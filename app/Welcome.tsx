"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./welcome.module.css";

const invalid = "Code incorrect. Réessayez.";
const unavailable = "L’accès est indisponible pour le moment.";

function Logo() {
  const film = useRef<HTMLVideoElement>(null);
  const [unavailable, setUnavailable] = useState(false);

  function play(video: HTMLVideoElement) {
    video.muted = true;
    video.play().catch((error: DOMException) => {
      // Si la lecture automatique est bloquée, le logo reste visible et cliquable.
      if (error.name !== "AbortError" && error.name !== "NotAllowedError") setUnavailable(true);
    });
  }

  function replay() {
    const video = film.current;
    if (!video) return;
    video.currentTime = 0;
    play(video);
  }

  useEffect(() => {
    const video = film.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const start = () => {
      if (reduced.matches || document.hidden || video.ended) {
        video.pause();
        return;
      }
      play(video);
    };
    const delay = window.setTimeout(start, 120);
    reduced.addEventListener("change", start);
    document.addEventListener("visibilitychange", start);
    return () => {
      window.clearTimeout(delay);
      reduced.removeEventListener("change", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <div className={styles.logo} data-cinema>
      {!unavailable && (
        <video
          ref={film}
          aria-hidden="true"
          poster="/accueil/cinema.png"
          width="248"
          height="248"
          muted
          playsInline
          disablePictureInPicture
          preload="auto"
          onError={() => setUnavailable(true)}
        >
          <source src="/accueil/cinema.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
        </video>
      )}
      {!unavailable && (
        <button className={styles.replay} type="button" onClick={replay} aria-label="Rejouer l’animation du logo" />
      )}
    </div>
  );
}

export function Welcome({ initialError }: { initialError?: string }) {
  const field = useRef<HTMLInputElement>(null);
  const prepared = useRef(false);
  const [busy, setBusy] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [slow, setSlow] = useState(false);
  const [error, setError] = useState(
    initialError === "unavailable" ? unavailable : initialError === "invalid" ? invalid : ""
  );

  function prepare() {
    if (prepared.current || busy) return;
    prepared.current = true;
    // Un seul réveil à la première interaction, sans envoyer le code ni le cookie.
    void fetch("/pigment", {
      method: "POST",
      headers: { "X-Prepare-Chat": "1" },
      credentials: "omit",
      cache: "no-store",
    }).catch(() => {});
  }

  // Le serveur Nexus s'endort après 15 minutes sans visite : on le réveille dès l'arrivée sur la page.
  useEffect(prepare, []);

  // Si la réponse tarde, on explique pourquoi au lieu de laisser croire à un blocage.
  useEffect(() => {
    if (!busy) { setSlow(false); return; }
    const timer = window.setTimeout(() => setSlow(true), 2500);
    return () => window.clearTimeout(timer);
  }, [busy]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setError("");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (response.status === 204) {
        setAccepted(true);
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          if (window.matchMedia("(pointer: coarse)").matches && !document.hidden) {
            try { navigator.vibrate?.(16); } catch { /* Le retour tactile est facultatif. */ }
          }
          const paper = form.querySelector("label");
          const { left, top, width, height } = (paper || form).getBoundingClientRect();
          // La validation est terminée. Seule la position du billet passe au chat.
          try {
            sessionStorage.setItem("pigment-entry", JSON.stringify({ left, top, width, height, at: Date.now() }));
          } catch { /* Navigation normale si le stockage est bloqué. */ }
          await new Promise(resolve => window.setTimeout(resolve, 275));
        }
        window.location.replace("/pigment");
        return;
      }
      setError(response.status === 401 ? invalid : unavailable);
    } catch {
      window.dispatchEvent(new Event("pigment:network-error"));
      setError("Connexion interrompue. Réessayez.");
    }
    setBusy(false);
    field.current?.focus();
    field.current?.select();
  }

  return (
    <main className={styles.welcome} data-accepted={accepted}>
      <Script src="/accueil/reseau.js" strategy="afterInteractive" />
      <Logo />
      <h1>
        Bienvenue{" "}
        <span>sur le site de Marvin Laurac</span>
      </h1>
      <form className={styles.form} action="/pigment" method="post" onSubmit={submit} aria-busy={busy}>
        <label className={styles.ticket} htmlFor="access">
          <span className="sr-only">Code d’accès</span>
          <input
            id="access"
            name="code"
            type="password"
            placeholder="Saisissez votre code"
            autoComplete="current-password"
            required
            maxLength={128}
            ref={field}
            onFocus={prepare}
            readOnly={busy}
            aria-invalid={Boolean(error)}
            aria-describedby="feedback"
            onChange={() => { if (error) setError(""); }}
          />
          {accepted && <span className={styles.graph} aria-hidden="true">
            {[8, 13, 11, 17, 14, 20, 24].map((height, index) => (
              <i key={height} style={{ height, animationDelay: index * 14 + "ms" }} />
            ))}
          </span>}
        </label>
        <button type="submit" disabled={busy} aria-label="Continuer">
          <Image unoptimized src="/accueil/continuer.svg" width={22} height={22} alt="" />
        </button>
        <p id="feedback" role="status" data-error={Boolean(error)}>
          {error || (accepted ? <span className="sr-only">Code validé</span> : slow ? "Ouverture de votre espace en cours…" : "")}
        </p>
      </form>
    </main>
  );
}
