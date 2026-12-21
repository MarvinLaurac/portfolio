import "server-only";
import { waitUntil } from "@vercel/functions";
import { dayInParis, start } from "./entries.mjs";
import { enregistrer } from "./entries-supabase.mjs";

// Ne jamais retarder ou refuser une session si le stockage est indisponible.
export function recordEntry() {
  if (process.env.VERCEL_ENV !== "production") return;
  const day = dayInParis();
  if (day < start) return;
  waitUntil(enregistrer(day).catch(() => {
    console.warn("Comptage des entrées indisponible.");
  }));
}
