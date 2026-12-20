(() => {
  "use strict";
  const separatePage = document.documentElement.dataset.reseau === "page";
  const preview = location.pathname === "/hors-connexion.html";
  let panel, status, retry, release, pending = false;
  const explanation = "Vérifiez votre connexion pour reprendre la discussion.";

  // Le chat peut rester ouvert sous le message, y compris le brouillon en cours.
  // Le navigateur ne transmet aucun échange au service worker pour le conserver.
  function show() {
    if (panel?.open) return;
    if (!panel) {
      const host = document.createElement("div");
      host.id = "pigment-reseau";
      document.body.appendChild(host);
      const root = host.attachShadow({ mode: "open" });
      root.innerHTML = `<style>
        dialog {
          box-sizing: border-box; position: fixed; inset: 0; width: 100%; max-width: none;
          height: 100vh; height: 100dvh; max-height: none; padding: 0; border: 0; margin: 0;
          background: #f8f8f8; color: #121a28; font: 400 16px/1.5 "DM Sans", sans-serif;
          text-align: center; overflow: auto; overscroll-behavior: contain;
        }
        dialog::backdrop { background: #f8f8f8 }
        canvas { display: block; width: 100%; height: 55.8%; min-height: 124px }
        h1 { font-size: 30px; font-weight: 500; line-height: 39px; letter-spacing: -.035em; margin: 0; outline: none }
        p { color: #606d7f; letter-spacing: -.008em; margin: 8px auto 25px; padding: 0 18px }
        button {
          display: inline-flex; gap: 8px; align-items: center; justify-content: center;
          min-height: 44px; margin: 0 0 max(18px,env(safe-area-inset-bottom)); padding: 12px 21px 12px 19px;
          border: 0; border-radius: 9px; color: white; background: #0255f3; cursor: pointer;
          font: 500 15px/20px "DM Sans", sans-serif; letter-spacing: -.008em;
        }
        button:hover { background: #0048d5 }
        button:focus-visible { outline: 2px solid #14223a; outline-offset: 4px }
        button[aria-busy="true"] { cursor: progress }
        @media (max-width: 600px) {
          canvas { height: 48.5% }
          h1 { font-size: 25px; line-height: 32px }
          p { font-size: 15px; line-height: 21px; max-width: 252px; margin-bottom: 24px; text-wrap: balance }
        }
        @media (max-height: 490px) {
          canvas { height: calc(100% - 175px) }
          h1 { font-size: 23px; line-height: 30px }
          p { font-size: 14px; line-height: 20px; margin-bottom: 16px }
        }
      </style>
      <dialog aria-labelledby="titre-reseau" aria-describedby="etat-reseau">
        <canvas aria-hidden="true"></canvas>
        <h1 id="titre-reseau" tabindex="-1" autofocus>Vous êtes hors ligne</h1>
        <p id="etat-reseau" role="status"></p>
        <button type="button">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
          </svg>Réessayer
        </button>
      </dialog>`;
      panel = root.querySelector("dialog");
      status = root.querySelector("p");
      retry = root.querySelector("button");
      retry.addEventListener("click", verify);
      panel.addEventListener("cancel", e => {
        if (separatePage) e.preventDefault();
      });
      panel.addEventListener("close", () => { release?.(); release = undefined; });
    }
    status.textContent = explanation;
    panel.showModal();
    release = rain(panel.querySelector("canvas"));
  }

  // Un refus d’accès, une erreur HTTP ou une panne d’une source ne signifient
  // pas que le navigateur est hors ligne. Tester un fichier public indépendant.
  async function verify() {
    if (pending) return;
    pending = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    retry?.setAttribute("aria-busy", "true");
    if (panel?.open) status.textContent = "Vérification de la connexion…";
    try {
      await fetch("/robots.txt", { method: "HEAD", credentials: "omit", cache: "no-store",
        signal: controller.signal });
      if (!panel?.open) return;
      if (separatePage) {
        if (preview) location.replace("/");
        else location.reload();
      } else {
        panel.close();
        window.dispatchEvent(new Event("pigment:reconnected"));
      }
    } catch {
      if (!panel?.open) show();
      else status.textContent = "Toujours hors ligne. Réessayez dans un instant.";
    } finally {
      clearTimeout(timer);
      retry?.removeAttribute("aria-busy");
      pending = false;
    }
  }

  window.addEventListener("offline", show);
  window.addEventListener("online", () => { if (panel?.open) verify(); });
  window.addEventListener("pigment:network-error", () => {
    if (!panel?.open) verify();
  });
  window.addEventListener("pageshow", e => {
    if (!e.persisted) return;
    if (!navigator.onLine) show();
    else if (panel?.open && !preview) verify();
  });
  if (separatePage || !navigator.onLine) show();
  if ("serviceWorker" in navigator && navigator.onLine) {
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).catch(() => {
      // Si le stockage est bloqué, la page déjà ouverte fonctionne quand même.
    });
  }

  // Contour vectoriel de la marque, identique à celui de l’en-tête du chat.
  // Les caractères sont décoratifs et issus d'une graine fixe.
  function rain(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx || !window.Path2D) return;
    const mark = new Path2D("M129.75 0.17L122.75 1.84L114.75 5.88L110.69 9.2L105.57 15.2L102.49 21.2L100.38 28.2L100.06 35.2L100.42 40.2L102.42 47.2L105.62 53.2L109.83 58.2L114.75 62.4L119.75 65.35L125.75 67.58L132.75 68.59L139.75 68.36L144.75 67.33L151.75 64.38L157.58 60.2L162.14 55.2L164.07 52.2L167.07 45.2L168.32 38.2L168.4 32.2L167.75 30.82L135.75 30.82L135.12 32.2L135.48 41.2L154.75 41.54L155.51 42.2L155.2 44.2L152.81 49.2L149.75 52.65L146.75 54.87L143.75 56.43L139.75 57.56L134.75 57.84L129.75 57.34L124.75 55.47L120.75 52.77L116.37 48.2L114.69 45.2L112.32 37.2L112.34 31.2L113.52 26.2L116.53 20.2L118.2 18.2L120.75 15.85L125.75 12.75L131.75 11.02L136.75 10.81L141.75 11.65L145.75 13.19L150.75 16.3L153.75 19.18L154.75 19L162.08 12.2L161.92 11.2L160.01 9.2L155.75 5.79L147.75 1.87L143.75 0.67L138.75 0Z M0.75 0.77L0.09 1.2L0 2.2L0.07 67.2L0.75 67.66L10.75 67.66L11.8 67.2L11.91 66.2L11.91 42.2L13.75 41.56L35.75 41.42L39.75 40.54L44.75 38.32L49.75 34.05L53.19 28.2L54.03 23.2L53.93 18.2L53.11 14.2L51.15 10.2L49.5 8.2L44.75 4.14L39.75 1.93L32.75 0.72Z M70.75 0.73L69.92 1.2L69.83 2.2L70.04 67.2L70.75 67.62L80.75 67.61L81.91 67.2L81.99 66.2L81.86 1.2L80.75 0.72Z M186.75 0.73L185.84 1.2L185.75 2.2L185.96 67.2L188.75 67.62L195.75 67.61L196.66 67.2L196.82 20.2L196.95 18.2L197.75 17.62L220.75 62.41L242.47 20.2L243.75 17.94L244.4 18.2L244.87 67.2L245.75 67.62L255.75 67.37L255.75 1.06L241.75 0.72L240.27 1.2L220.75 39.58L201.5 1.2L200.75 0.73Z M277.75 0.76L277.14 2.2L277.29 67.2L278.75 67.61L291.75 67.66L326.75 67.61L327.75 67.25L327.95 58.2L326.75 57.04L291.75 57.08L289.75 56.97L289.16 55.2L289.17 40.2L289.75 39.08L312.75 39.01L313.75 38.89L314.2 37.2L314.19 30.2L313.75 28.97L289.75 28.8L289.11 27.2L289.17 12.2L289.75 11.45L291.75 11.34L326.75 11.37L327.34 10.2L327.29 1.2L325.75 0.72Z M344.75 0.98L344.5 67.2L348.75 67.66L354.75 67.6L355.3 67.2L355.75 20.6L358.28 23.2L391.41 67.2L392.75 67.66L401.75 67.58L402.19 66.2L402.17 1.2L401.75 0.76L395.75 0.72L391.75 0.78L391.18 1.2L390.75 46.08L389.46 45.2L356.2 1.2L354.75 0.72Z M418.75 0.78L418.16 1.2L418.07 8.2L418.08 10.2L418.75 11.5L439.75 11.58L440.95 12.2L441.18 67.2L441.75 67.59L451.75 67.62L452.45 67.2L452.59 66.2L452.7 12.2L453.75 11.57L474.75 11.52L475.6 10.2L475.51 1.2L474.75 0.77Z M12.75 11.4L11.96 12.2L11.94 16.2L12 30.2L12.75 31.49L32.75 31.51L36.75 30.4L39.5 28.2L41.03 26.2L42.19 23.2L42.14 19.2L40.26 15.2L37.75 13.05L34.75 11.76L31.75 11.42Z");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    let frame, scene;
    const clamp = t => Math.max(0, Math.min(1, t));
    const ease = t => 1 - (1 - clamp(t)) ** 2;
    const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };

    function layout() {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(3, devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const mobile = width <= 600;
      const size = Math.min(684, width * .846, height * 3.9);
      const left = (width - size) / 2;
      const top = height - size * 68.586 / 475.603 - Math.min(76, height * .15);
      const cols = mobile ? 60 : 80, rows = mobile ? 7 : 10;
      const split = mobile ? [8, 11, 21, 34, 42, 52, 60] : [11, 15, 30, 45, 57, 69, 80];
      const sky = [], drops = [];
      const palette = ["#06122e","#042356","#051f50","#0c2957","#214b89","#1751aa","#0b3fa7","#004fe5","#004fe5","#4679d8"];
      const air = ["#739acf","#0255f3","#6597f0","#8caade","#2061cc","#8a9aba","#88addf","#f0a84c","#f04e74"];
      let seed = 217;
      const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
      const pick = list => list[Math.floor(rand() * list.length)];
      const digit = () => pick("240758913601836+%35796427350128950761432");
      const bands = Math.max(8, Math.min(44, Math.round(width / (mobile ? 26 : 32))));
      for (let j = 0; j < bands; j++) {
        const x = (j + .55) * width / bands + (rand() - .5) * 11;
        const edge = Math.abs(width / 2 - x) / width;
        const end = (.14 + rand() * .74) * top + (edge > .42 ? 55 * rand() : 0);
        const count = 1 + Math.floor(rand() * 3);
        for (let i = 0; i < count; i++) {
          const y = end - 32 * i;
          if (y < 7 || y > height - 56) continue;
          sky.push({x, y, hue:pick(air), char:rand() < .17 ? pick("%+−×€") : digit(),
            size:Math.round((mobile ? 10 : 11) + rand() * (mobile ? 5 : 8)),
            alpha:(.19 + rand() * .35) * (.5 ** i), t:rand() + i * .12});
        }
      }
      // Échantillonnage du logo dans les mêmes grilles que les deux maquettes Figma.
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const u = (col + .5) / cols, v = (row + .5) / rows;
          if (!ctx.isPointInPath(mark, u * 475.603, v * 68.586, "evenodd")) continue;
          const letter = split.findIndex(right => col < right);
          const tone = Math.round(9 * clamp(.94 - .71 * v + (rand() - .5) * .67));
          const hue = rand();
          drops.push({
            x:left + u * size, y:top + v * size * 68.586 / 475.603, char:digit(),
            hue:hue < .032 ? "#f45477" : hue < .064 ? "#ee9f25" : palette[tone],
            t:.02 + letter * .081 + (1 - v) * .5 + rand() * .37,
            duration:.89 + rand() * .32, out:3.15 + .28 * u + rand() * .12,
            drift:(rand() - .5) * size * .24, from:-14 - 42 * rand()
          });
        }
      }
      scene = { width, height, size, left, top, drops, sky, dpr, mobile, cols };
      draw();
    }

    function draw() {
      cancelAnimationFrame(frame);
      if (!scene || !canvas.isConnected) return;
      const {width, height, size, left, top, drops, sky, dpr, mobile, cols} = scene;
      const t = reduced.matches ? 5.4 : (performance.now() - start) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const mono = 'px Menlo, Consolas, "Liberation Mono", monospace';
      for (const d of sky) {
        const age = t - d.t;
        if (age <= 0) continue;
        ctx.font = "400 " + d.size + mono;
        ctx.fillStyle = d.hue;
        ctx.globalAlpha = d.alpha * ease(age / .69) * (1 - .75 * smooth((t - 3.25) / 2.1));
        ctx.fillText(d.char, d.x, -30 + (d.y + 30) * ease(age / 2.7) + 22 * smooth((age - 2.7) / 2.7));
      }
      ctx.save();
      ctx.translate(left, top);
      ctx.scale(size / 475.603, size / 475.603);
      ctx.fillStyle = "#020d23";
      ctx.globalAlpha = .075 * ease((t - 1.84) / .66) + .925 * smooth((t - 3.14) / .78);
      ctx.fill(mark, "evenodd");
      ctx.restore();
      const fontSize = (mobile ? 1.52 : 1.39) * size / cols;
      ctx.font = "600 " + fontSize + mono;
      for (const d of drops) {
        const u = clamp((t - d.t) / d.duration);
        if (!u || t >= d.out + .43) continue;
        const progress = u < .58 ? .65 * (u / .58) ** 2 : .65 + .35 * ease((u - .58) / .42);
        const x = d.x + d.drift * (1 - smooth((u - .22) / .78));
        const y = d.from + (d.y - d.from) * progress;
        if (y < -12) continue;
        ctx.fillStyle = d.hue;
        ctx.globalAlpha = (.18 + .82 * u) * (1 - smooth((t - d.out) / .43));
        if (mobile) ctx.font = "600 " + (fontSize * (1 + .52 * (1 - u))).toFixed(1) + mono;
        ctx.fillText(d.char, x, y);
      }
      if (t < 5.4) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(layout);
    observer.observe(canvas);
    reduced.addEventListener("change", draw);
    layout();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", draw);
    };
  }
})();
