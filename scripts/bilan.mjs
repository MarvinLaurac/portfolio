// Depuis le dossier lié à Vercel : vercel env run -e production -- npm run bilan
import { list } from "@vercel/blob";
import { dayInParis, prefix, readDay, start } from "../lib/entries.mjs";

async function report() {
  const today = dayInParis();
  const totals = new Map();
  let cursor;
  do {
    const page = await list({ prefix, cursor });
    for (const { pathname } of page.blobs) {
      const day = /^entrees\/(\d{4}-\d{2}-\d{2})\.txt$/.exec(pathname)?.[1];
      if (!day || day < start || day > today) continue;
      const { count } = await readDay(pathname);
      totals.set(day, count);
    }
    cursor = page.cursor;
  } while (cursor);
  if (process.argv[2] === "--sync") {
    const { synchroniser } = await import("../lib/entries-supabase.mjs");
    const debut = new Date(today + "T00:00:00Z");
    debut.setUTCDate(debut.getUTCDate() - 29);
    for (const [jour, total] of totals) {
      if (jour >= debut.toISOString().slice(0, 10) && total > 0) await synchroniser(jour, total);
    }
    console.log("Compteurs disponibles synchronisés avec Supabase.");
  }
  console.log("Entrées par code · Heure de Paris");
  if (today < start) {
    console.log("Le comptage débutera le 21 décembre 2026 à 00 h 00.");
    return;
  }
  for (const [day, count] of [...totals].sort()) console.log(day, count);
  console.log("Total des entrées disponibles", [...totals.values()].reduce((a,b) => a+b, 0));
  console.log("Chaque validation compte, y compris les retours. Conservation de 30 jours.");
}

report().catch(() => {
  console.error("Bilan indisponible. Vérifiez le lien Vercel et les droits du stockage privé.");
  process.exitCode = 1;
});
