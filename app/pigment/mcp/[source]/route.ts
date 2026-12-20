import { activeTrial, getTrial } from "@/lib/pigment-session";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

// Sources que l'interface Finance peut interroger. Tout le reste est refusé ici.
const sources = new Set(["sales", "budget", "marche"]);
const noCache = { "Cache-Control": "private, no-store" };

// Relaie les messages MCP (JSON-RPC) du navigateur vers les vrais serveurs MCP de Nexus.
// Le jeton reste côté serveur : le navigateur ne le voit jamais.
export async function POST(request: Request, { params }: { params: { source: string } }) {
  const trial = await getTrial().catch(() => null);
  if (trial === null) return new Response(null, { status: 503, headers: noCache });
  if (!trial) return new Response(null, { status: 401, headers: noCache });
  if (trial.paused.has(params.source)) return Response.json(
    {jsonrpc:"2.0",id:null,error:{code:-32603,message:"Panne simulée dans cet essai."}},
    {status:503,headers:noCache});
  const revision = trial.revision;
  if (!sources.has(params.source)) return new Response(null, { status: 404, headers: noCache });

  const base = process.env.NEXUS_API_URL;
  const token = process.env.NEXUS_SERVICE_TOKEN;
  if (!base || !token) {
    return Response.json(
      { jsonrpc: "2.0", id: null, error: { code: -32603, message: "Connexion aux sources non configurée" } },
      { status: 503, headers: noCache },
    );
  }

  const body = await request.text();
  if (body.length > 10_000) return new Response(null, { status: 413, headers: noCache });

  try {
    const upstream = await fetch(`${base.replace(/\/$/, "")}/mcp/${params.source}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body,
      cache: "no-store",
      redirect: "error",
      // Le service gratuit Render peut mettre ~50 s à sortir de veille.
      signal: AbortSignal.timeout(60_000),
    });
    if (!await activeTrial(trial) || revision !== trial.revision) return new Response(null, {status:409,headers:noCache});
    return new Response(upstream.status === 202 ? null : await upstream.text(), {
      status: upstream.status,
      headers: { ...noCache, "Content-Type": upstream.headers.get("content-type") ?? "application/json" },
    });
  } catch {
    return Response.json(
      { jsonrpc: "2.0", id: null, error: { code: -32603, message: "Source injoignable" } },
      { status: 502, headers: noCache },
    );
  }
}
