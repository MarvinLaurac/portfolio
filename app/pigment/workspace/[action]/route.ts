import { activeTrial, getTrial, saveTrial } from "@/lib/pigment-session";

export const dynamic = "force-dynamic";
export const maxDuration = 120;
const actions = new Set(["ask", "upload", "status", "availability", "resource"]);
const trialSources = new Set(["sales", "budget", "marche"]);
const headers = { "Cache-Control": "private, no-store" };
const error = (status: number, detail: string) => Response.json({ detail }, { status, headers });

function validationMessage(detail: unknown) {
  const field = Array.isArray(detail) ? detail[0]?.loc?.[1] : undefined;
  switch (field) {
    case "text": return "La question doit contenir entre 1 et 2 000 caractères.";
    case "sources": return "Sélectionnez une source disponible pour ce dossier.";
    case "periode":
    case "year":
    case "months": return "Choisissez une période disponible dans le dossier.";
    case "scenario":
    case "portefeuille":
    case "state": return "Vérifiez les valeurs du scénario avant de le recalculer.";
    case "transport_pct": return "Indiquez une baisse du transport entre 0 et 50 %.";
    default: return "Je n’ai pas pu traiter cette question. Votre texte est conservé, vous pouvez le préciser.";
  }
}

export async function POST(request: Request, { params }: { params: { action: string } }) {
  const trial = await getTrial().catch(() => null);
  if (trial === null) return error(503, "Mon acolyte est temporairement indisponible.");
  if (!trial) return error(401, "Session expirée.");
  const validatedAt = Date.now();
  const revision = trial.revision;
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).protocol + "//" + request.headers.get("host")) {
    return error(403, "Origine refusée.");
  }
  if (!actions.has(params.action)) return error(404, "Action inconnue.");
  const base = process.env.NEXUS_API_URL;
  const token = process.env.NEXUS_SERVICE_TOKEN;
  if (!base || !token) return error(503, "La connexion à Mon acolyte est indisponible.");

  const upload = params.action === "upload";
  const stream = params.action === "ask" && request.headers.get("accept") === "application/x-ndjson";
  const type = request.headers.get("content-type") ?? "";
  if (!(upload ? /^multipart\/form-data;\s*boundary=/i : /^application\/json\b/i).test(type)) {
    return error(415, "Format incompatible.");
  }
  const max = upload ? 10_032_768 : 16_384;
  const length = Number(request.headers.get("content-length"));
  if (!length || length > max) return error(413, "Taille de la requête incorrecte.");
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength > max) return error(413, "Requête trop volumineuse.");
  let body: BodyInit = bytes;
  if (!upload) {
    let payload;
    try { payload = JSON.parse(new TextDecoder().decode(bytes)); }
    catch { return error(400, "JSON invalide."); }
    if (!payload || Array.isArray(payload) || typeof payload !== "object") return error(400, "Demande invalide.");
    if (params.action === "availability") {
      if (!trialSources.has(payload.source) || typeof payload.paused !== "boolean") {
        return error(422, "Choisissez une source de la démonstration.");
      }
      if (payload.paused) trial.paused.add(payload.source);
      else trial.paused.delete(payload.source);
      trial.revision++;
      saveTrial(trial);
      return Response.json({ paused: Array.from(trial.paused), revision: trial.revision }, { headers });
    }
    if (params.action === "ask") {
      // Les onglets déjà ouverts transmettaient le nom du type de réponse au lieu du contexte métier.
      if (payload.last === "agent") {
        payload.last = payload.dossier === "market" ? "market" : payload.dossier === "transport" ? "transport" :
          payload.dossier === "commercial" ? "sales" : "other";
      }
      const selected = Array.isArray(payload.sources) ? payload.sources : Array.from(trialSources);
      payload.sources = selected.filter((id: string) => trialSources.has(id) && !trial.paused.has(id));
      body = JSON.stringify(payload);
    }
  }
  try {
    const upstream = await fetch(base.replace(/\/$/, "") + "/workspace/" + params.action, {
      method: "POST",
      headers: { "Content-Type": type, Authorization: "Bearer " + token,
        Accept: stream ? "application/x-ndjson" : "application/json" },
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(95000)]),
    });
    if (upstream.status === 401) return error(502, "Mon acolyte ne peut pas accéder aux sources.");
    if (upstream.status === 404) return error(502, "Cette fonction est temporairement indisponible.");
    if (stream && upstream.ok && upstream.body && upstream.headers.get("content-type")?.startsWith("application/x-ndjson")) {
      // La session vient d’être validée par getTrial. Éviter un aller-retour sur le premier fragment.
      let checkedAt = validatedAt;
      const guard = new TransformStream<Uint8Array, Uint8Array>({
        async transform(bytes, controller) {
          // Revalider les longues réponses sans ajouter un appel réseau pour chaque ligne.
          if (trial.expires <= Date.now() || Date.now() - checkedAt > 1500 || !process.env.NEXUS_TRIAL_CODE) {
            if (!(await activeTrial(trial))) {
              controller.enqueue(new TextEncoder().encode(JSON.stringify({
                type: "answer", status: 401, data: { detail: "Essai terminé." },
              }) + "\n"));
              controller.terminate();
              return;
            }
            checkedAt = Date.now();
          }
          if (revision !== trial.revision) {
            const event = { type: "answer", status: 409,
              data: { detail: "Sources modifiées. Relancez le calcul." } };
            controller.enqueue(new TextEncoder().encode(JSON.stringify(event) + "\n"));
            controller.terminate();
            return;
          }
          controller.enqueue(bytes);
        },
      });
      return new Response(upstream.body.pipeThrough(guard), {
        headers: { "Content-Type": "application/x-ndjson; charset=utf-8",
          "Cache-Control": "private, no-store, no-transform", "X-Accel-Buffering": "no" },
      });
    }
    const data = await upstream.json();
    if (!await activeTrial(trial)) return error(401, "Essai terminé.");
    if (revision !== trial.revision && params.action === "ask") return error(409, "Sources modifiées. Relancez le calcul.");
    if (!upstream.ok) {
      const detail = typeof data.detail === "string" ? data.detail : validationMessage(data.detail);
      return Response.json({detail, missing: data.missing, calls: data.calls}, {status:upstream.status, headers});
    }
    if (params.action === "status") {
      return Response.json({ actuals:data.actuals, resources:data.resources, dossiers:data.dossiers,
        paused: Array.from(trial.paused),
        revision: trial.revision, expires: trial.expires }, {headers});
    }
    return Response.json(data, { headers });
  } catch {
    return error(502, "Mon acolyte ne répond pas. Réessayez dans un instant.");
  }
}
