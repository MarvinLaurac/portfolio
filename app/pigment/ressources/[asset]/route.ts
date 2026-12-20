import { hasSessionCookie } from "@/lib/pigment-session";
import css from "../ui-css.chat";
import js from "../ui-js.chat";

export const dynamic = "force-dynamic";

export function GET(_: Request, { params }: { params: { asset: string } }) {
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Robots-Tag": "noindex",
    Link: '</accueil/licences.txt>; rel="license"',
  };
  if (!hasSessionCookie() || !["ui.css", "ui.js"].includes(params.asset)) {
    return new Response(null, { status: 404, headers });
  }
  const styles = params.asset === "ui.css";
  return new Response(styles ? css : js, {
    headers: { ...headers, "Content-Type": (styles ? "text/css" : "text/javascript") + "; charset=utf-8" },
  });
}
