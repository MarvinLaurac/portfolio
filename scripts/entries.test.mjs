import assert from "node:assert/strict";
import test from "node:test";
import { BlobPreconditionFailedError } from "@vercel/blob";
import { dayInParis, increment, readDay, start } from "../lib/entries.mjs";

test("Paris · passage à minuit le 21 décembre", async () => {
  const prior = dayInParis(new Date("2026-12-20T22:59:59Z"));
  assert.equal(prior, "2026-12-20");
  assert.equal(dayInParis(new Date("2026-12-20T23:00:00Z")), start);
  assert.equal(dayInParis(new Date("2027-07-12T22:00:00Z")), "2027-07-13");
  await increment(prior, () => assert.fail("avant la date"), () => assert.fail("avant la date"));
});

test("stockage privé · entrées simultanées et aucun détail personnel", async () => {
  let total = 0;
  const read = async (name, opts) => {
    assert.equal(name, "entrees/2026-12-21.txt");
    assert.deepEqual(opts, { access: "private", useCache: false });
    return total ? { statusCode: 200, stream: new Response(String(total)).body, blob: { etag: String(total) } } : null;
  };
  const write = async (name, body, opts) => {
    assert.equal(name, "entrees/2026-12-21.txt");
    assert.equal(opts.access, "private");
    assert.equal(opts.ttlDays, 30);
    if (total && !opts.allowOverwrite) throw Error("Blob already exists");
    if (total && opts.ifMatch !== String(total)) throw new BlobPreconditionFailedError();
    assert.equal(body, String(++total));
  };
  await Promise.all([increment(start,read,write), increment(start,read,write)]);
  await Promise.all([increment(start,read,write), increment(start,read,write)]);
  assert.equal(total, 4);
});

test("une erreur de lecture ne remet jamais le compteur à zéro", async () => {
  await assert.rejects(readDay("test", async () => ({ statusCode: 304 })));
  await assert.rejects(increment(start, async () => { throw Error("Indisponible"); }, () => assert.fail()));
});

test("seuls le jour et le total sont transmis, sans recompter lors d’une reprise", async () => {
  const { enregistrer } = await import("../lib/entries-supabase.mjs");
  const transmissions = [];
  let compteur = 0;
  await enregistrer(start, async () => ++compteur, async (...args) => {
    transmissions.push(args);
    if (transmissions.length === 1) throw Error("Interruption");
  });
  assert.equal(compteur, 1);
  assert.deepEqual(transmissions, [[start, 1], [start, 1]]);
});

test("une écriture privée en échec ne transmet jamais de faux total", async () => {
  const { enregistrer } = await import("../lib/entries-supabase.mjs");
  let transmis = false;
  await assert.rejects(enregistrer(start, async () => { throw Error("Indisponible"); }, async () => { transmis = true; }));
  assert.equal(transmis, false);
});
