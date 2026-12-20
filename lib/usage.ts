import "server-only";
import { waitUntil } from "@vercel/functions";
import { dayInParis, increment, start } from "./entries.mjs";

// Ne jamais retarder ou refuser une session si le stockage est indisponible.
export function recordEntry() {
  if (process.env.VERCEL_ENV !== "production") return;
  const day = dayInParis();
  if (day < start) return;
  waitUntil(increment(day).catch(() => {
    console.warn("Comptage des entrées indisponible.");
  }));
}
