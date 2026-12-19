"use client";

import Image from "next/image";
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
    <div className={styles.logo}>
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
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(
    initialError === "unavailable" ? unavailable : initialError === "invalid" ? invalid : ""
  );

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
        window.location.replace("/pigment");
        return;
      }
      setError(response.status === 401 ? invalid : unavailable);
    } catch {
      setError("Connexion interrompue. Réessayez.");
    }
    setBusy(false);
    field.current?.focus();
    field.current?.select();
  }

  return (
    <main className={styles.welcome}>
      <Logo />
      <h1>
        Bienvenue{" "}
        <span>sur le site de Marvin Laurac</span>
      </h1>
      <form className={styles.form} action="/pigment" method="post" onSubmit={submit} aria-busy={busy}>
        <label className="sr-only" htmlFor="access">Code d’accès</label>
        <input
          id="access"
          name="code"
          type="password"
          placeholder="Saisissez votre code"
          autoComplete="current-password"
          required
          maxLength={128}
          ref={field}
          readOnly={busy}
          aria-invalid={Boolean(error)}
          aria-describedby="feedback"
          onChange={() => { if (error) setError(""); }}
        />
        <button type="submit" disabled={busy} aria-label="Continuer">
          <Image unoptimized src="/accueil/continuer.svg" width={20} height={20} alt="" />
        </button>
        <p id="feedback" role="alert">{error}</p>
      </form>
    </main>
  );
}
