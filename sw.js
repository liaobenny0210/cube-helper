/* Cube Helper PWA service worker: offline-first.
   Bump CACHE when shipping a new build. */
const CACHE = "cube-helper-pwa-v10";
const CORE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      await cache.addAll(CORE);
      // Precache all 119 case images listed in cases-manifest.json if present.
      try {
        const res = await fetch("./cases-manifest.json");
        if (res.ok) {
          const list = await res.json();
          await cache.addAll(list.map((n) => "./cases/" + n));
        }
      } catch (err) { /* runtime caching will fill in */ }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const network = fetch(e.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      // Stale-while-revalidate: instant offline, fresh next launch.
      return hit || network;
    })
  );
});
