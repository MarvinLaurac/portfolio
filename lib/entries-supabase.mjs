import postgres from "postgres";
import { ca } from "./supabase-ca.mjs";
import { dayInParis, increment } from "./entries.mjs";

// Le site peut transmettre un total journalier, sans droit de lecture sur la table.
export async function synchroniser(jour, validations) {
  const url = process.env.ML_ENTREES_URL;
  if (!url) throw new Error("Compteur Supabase non configuré.");
  const sql = postgres(url, {
    ssl: { ca, servername: new URL(url).hostname, rejectUnauthorized: true }, prepare: false, max: 1,
    connect_timeout: 5, idle_timeout: 5, onnotice: () => {},
  });
  try {
    await sql`select site_prive.synchroniser_entrees(${jour}::date, ${validations}::integer)`;
  } finally {
    await sql.end({ timeout: 1 });
  }
}

// Une validation incrémente Blob une fois. Toute reprise renvoie le même total.
export async function enregistrer(jour = dayInParis(), ajouter = increment, envoyer = synchroniser) {
  const total = await ajouter(jour);
  if (!total) return;
  try {
    await envoyer(jour, total);
  } catch {
    await envoyer(jour, total);
  }
}
