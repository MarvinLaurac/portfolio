// Seule la maquette publique est disponible hors ligne.
// Changer la version si un des fichiers de secours évolue.
const version = "pigment-hors-ligne-2";
const fallback = "/hors-connexion.html";
const resources = [fallback, "/ml.svg", "/accueil/reseau.js", "/accueil/dm-sans.woff2"];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(resources.map(path => new Request(path, {
      cache: "reload", credentials: "omit", redirect: "error"
    })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("pigment-hors-ligne-") && k !== version)
      .map(k => caches.delete(k)));
    if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate" && ["/", "/pigment", fallback].includes(url.pathname)) {
    event.respondWith((async () => {
      try {
        return (await event.preloadResponse) || (await fetch(request));
      } catch (error) {
        // Aucune page authentifiée ne passe par le cache, même après une déconnexion.
        const page = await caches.match(fallback, {cacheName: version});
        if (!page) throw error;
        return page;
      }
    })());
  } else if (resources.includes(url.pathname) && !url.search) {
    event.respondWith(caches.match(url.pathname, {cacheName: version}).then(hit => hit || fetch(request)));
  }
});
