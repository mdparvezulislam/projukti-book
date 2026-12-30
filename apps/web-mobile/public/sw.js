/* Web/PWA-only Service Worker. Never registered inside Capacitor native builds.
 * Strategy: Network-First for HTML/navigation (never traps users on stale builds!),
 * Stale-While-Revalidate / Cache-First for immutable hashed assets & PDFs.
 */
const CACHE_NAME = "bd-pdf-shell-v3";
const CORE_ASSETS = ["/manifest.webmanifest", "/icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  const isHtmlNav =
    req.mode === "navigate" ||
    url.pathname === "/" ||
    url.pathname.endsWith(".html") ||
    (req.headers.get("accept") || "").includes("text/html");

  if (isHtmlNav) {
    // Always fetch fresh index.html first so updates show immediately!
    event.respondWith(
      fetch(req, { cache: "no-store" })
        .then((resp) => {
          if (resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("/", copy));
          }
          return resp;
        })
        .catch(() => caches.match("/") || Response.error())
    );
    return;
  }

  // Immutable hashed assets (/assets/index-HASH.js) & fonts/PDFs
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((resp) => {
          if (resp.ok && resp.type === "basic") {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        })
        .catch(() => Response.error());
    })
  );
});
