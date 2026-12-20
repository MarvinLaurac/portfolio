import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { endSession, hasSession, startSession } from "@/lib/pigment-session";

export const dynamic = "force-dynamic";
export const maxDuration = 120;
const noCache = { "Cache-Control": "private, no-store" };
let lastPreparation = 0;

function go(location: string) {
  return new Response(null, {
    status: 303,
    headers: { ...noCache, Location: location },
  });
}

export async function GET() {
  try {
    if (!await hasSession()) return go("/");
  } catch {
    return go("/?erreur=unavailable");
  }

  // La conversation est servie uniquement après validation de la session.
  const source = path.join(process.cwd(), "app", "pigment");
  const [html, css, replies, visuals, dashboards, script] = await Promise.all([
    readFile(path.join(source, "conversation.html"), "utf8"),
    readFile(path.join(source, "conversation.css"), "utf8"),
    readFile(path.join(source, "replies.js"), "utf8"),
    readFile(path.join(source, "visuals.js"), "utf8"),
    readFile(path.join(source, "dashboards.js"), "utf8"),
    readFile(path.join(source, "conversation.js"), "utf8"),
  ]);
  const nonce = randomBytes(18).toString("base64");
  const body = html
    .replace("__nonce__", nonce)
    .replace("/* styles */", () => css)
    .replace("/* interaction */", () => [replies, visuals, dashboards, script].join("\n"));
  return new Response(body, {
    headers: {
      ...noCache,
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Content-Security-Policy": `default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; worker-src 'self'; script-src 'self' 'nonce-${nonce}'; frame-ancestors 'none'; form-action 'self'; base-uri 'none'`,
    },
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).protocol + "//" + request.headers.get("host")) {
    return new Response(null, { status: 403, headers: noCache });
  }
  if (origin && request.headers.get("x-prepare-chat") === "1") {
    const base = process.env.NEXUS_API_URL;
    const now = Date.now();
    if (base && now - lastPreparation >= 60_000) {
      lastPreparation = now;
      try {
        await fetch(new URL("/sante", base), {
          cache: "no-store", redirect: "error", signal: AbortSignal.timeout(65_000),
        });
      } catch {
        // Le formulaire valide la session indépendamment de ce réveil facultatif.
      }
    }
    return new Response(null, { status: 204, headers: noCache });
  }
  const form = await request.formData().catch(() => null);
  if (!form) return new Response(null, { status: 400, headers: noCache });
  if (form.get("action") === "logout") {
    try { await endSession(); }
    catch { return new Response(null, { status: 503, headers: noCache }); }
    return request.headers.get("accept") === "application/json"
      ? new Response(null, { status: 204, headers: noCache })
      : go("/");
  }
  const result = await startSession(form.get("code"));
  if (request.headers.get("accept") === "application/json") {
    const status = result === "success" ? 204 : result === "invalid" ? 401 : 503;
    return new Response(null, { status, headers: noCache });
  }
  return go(result === "success" ? "/pigment" : "/?erreur=" + result);
}
