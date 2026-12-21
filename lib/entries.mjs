import { get, put, BlobPreconditionFailedError } from "@vercel/blob";

export const start = "2026-12-21";
export const prefix = "entrees/";
const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
export const dayInParis = (date = new Date()) => calendar.format(date);

// Un fichier privé par jour. Il ne contient qu'un entier.
export async function readDay(key, read = get) {
  const blob = await read(key, { access: "private", useCache: false });
  if (!blob) return { count: 0 };
  if (blob.statusCode !== 200 || !blob.blob.etag) throw new Error("Lecture incomplète");
  const count = Number(await new Response(blob.stream).text());
  if (!Number.isSafeInteger(count) || count < 0) throw new Error("Compteur illisible");
  return { count, etag: blob.blob.etag };
}

export async function increment(day, read = get, write = put) {
  if (day < start) return;
  const key = prefix + day + ".txt";
  // Réessayer si deux validations se croisent, sans écraser un compteur plus récent.
  for (let attempt = 0; attempt < 6; attempt++) {
    const { count, etag } = await readDay(key, read);
    try {
      await write(key, String(count + 1), {
        access: "private", ttlDays: 30,
        ...(etag ? { ifMatch: etag, allowOverwrite: true } : { allowOverwrite: false }),
      });
      return count + 1;
    } catch (error) {
      const conflict = error instanceof BlobPreconditionFailedError ||
        (!etag && /already exists/i.test(String(error)));
      if (!conflict || attempt === 5) throw error;
      await new Promise(resolve => setTimeout(resolve, 20 * (attempt + 1) + Math.random() * 45));
    }
  }
}
