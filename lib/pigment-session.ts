import "server-only";
import { createCipheriv, createDecipheriv, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const sessionName = "ml_pigment";
const duration = 2 * 60 * 60;
const shared = Boolean(process.env.NEXUS_TRIAL_CODE || process.env.VERCEL);
type Trial = {
  id: string;
  expires: number;
  paused: Set<string>;
  revision: number;
};

// En local, l'essai reste en mémoire. Sur Vercel, Nexus le valide et le révoque
// pour toutes les instances. Le cookie ne contient ni échanges ni documents.
const runtime = globalThis as typeof globalThis & { pigmentTrials?: Map<string, Trial> };
const trials = runtime.pigmentTrials ??= new Map<string, Trial>();
const options = {
  path: "/",
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};

function key() {
  const secret = process.env.PIGMENT_SESSION_SECRET;
  const code = process.env.PIGMENT_ACCESS_CODE;
  if (!secret || !code) return;
  return createHmac("sha256", secret).update("ml_pigment:v1:" + code).digest();
}

export function saveTrial(trial: Trial) {
  const secret = key();
  if (!secret) throw Error("Session non configurée.");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", secret, iv);
  const data = JSON.stringify({ ...trial, paused: Array.from(trial.paused) });
  const token = Buffer.concat([iv, cipher.update(data), cipher.final(), cipher.getAuthTag()]);
  cookies().set(sessionName, token.toString("base64url"), options);
}

function readTrial(): Trial | undefined {
  const value = cookies().get(sessionName)?.value;
  const secret = key();
  if (!value || !secret) return;
  try {
    const bytes = Buffer.from(value, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", secret, bytes.subarray(0, 12));
    decipher.setAuthTag(bytes.subarray(-16));
    const data = Buffer.concat([decipher.update(bytes.subarray(12, -16)), decipher.final()]);
    const trial = JSON.parse(data.toString("utf8"));
    if (!/^[\w-]{43}$/.test(trial.id) || trial.expires <= Date.now()) return;
    return shared ? { ...trial, paused: new Set<string>(trial.paused) } : trials.get(trial.id);
  } catch {
    return;
  }
}

async function nexus(method: "POST" | "GET" | "DELETE", id?: string) {
  const base = process.env.NEXUS_API_URL;
  const code = process.env.NEXUS_TRIAL_CODE;
  if (!base || !code) throw Error("Session Nexus non configurée.");
  const response = await fetch(new URL("/api/essai", base), {
    method,
    headers: id ? { Cookie: "nexus_essai=" + id } : { "Content-Type": "application/json" },
    body: method === "POST" ? JSON.stringify({ code }) : undefined,
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(75000),
  });
  if (!response.ok) throw Error("Session Nexus indisponible.");
  return response;
}

// Réservé au code de l’interface, sans données. Toute requête métier reste
// soumise à une vérification de session auprès du service.
export function hasSessionCookie() {
  return Boolean(readTrial());
}

export async function activeTrial(trial: Trial) {
  if (trial.expires <= Date.now()) return false;
  if (!shared) return trials.get(trial.id) === trial;
  const response = await nexus("GET", trial.id);
  return (await response.json()).actif === true;
}

export async function getTrial() {
  const trial = readTrial();
  if (trial && await activeTrial(trial)) return trial;
}

export async function hasSession() {
  return Boolean(await getTrial());
}

async function revoke() {
  const trial = readTrial();
  if (!trial) return;
  if (shared) await nexus("DELETE", trial.id);
  else trials.delete(trial.id);
}

export async function startSession(value: FormDataEntryValue | null) {
  const code = process.env.PIGMENT_ACCESS_CODE;
  if (!code || !key()) return "unavailable";
  if (typeof value !== "string" || value.length > 128 ||
      Buffer.byteLength(value) !== Buffer.byteLength(code) ||
      !timingSafeEqual(Buffer.from(value), Buffer.from(code))) return "invalid";
  try {
    await revoke();
    let id: string;
    if (shared) {
      const session = await nexus("POST");
      const match = /(?:^|,\s*)nexus_essai=([\w-]{43})(?:;|$)/.exec(session.headers.get("set-cookie") ?? "");
      if (!match) return "unavailable";
      id = match[1];
    } else {
      for (const [k, t] of Array.from(trials)) {
        if (t.expires <= Date.now()) trials.delete(k);
      }
      id = randomBytes(32).toString("base64url");
    }
    const trial = { id, expires: Date.now() + duration * 1000, paused: new Set<string>(), revision: 0 };
    if (!shared) trials.set(id, trial);
    saveTrial(trial);
    return "success";
  } catch {
    return "unavailable";
  }
}

export async function endSession() {
  await revoke();
  cookies().set(sessionName, "", { ...options, maxAge: 0 });
}
