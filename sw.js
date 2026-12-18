/* Spencer's Timetable: offline support
   Saves the app on the phone so it opens with no signal.
   When you upload a changed file to GitHub, change VERSION below (e.g. v2)
   so phones throw away the old copy. */
const VERSION = "v1";
const CACHE = `spencer-timetable-${VERSION}`;
const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
];

/* Install: save the app files */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

/* Activate: delete copies from older versions */
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("spencer-timetable-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Fetch: show the saved copy straight away, and quietly update it from GitHub in the background */
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE).then(async cache => {
      const saved = await cache.match(req, { ignoreSearch: true });
      const fresh = fetch(req)
        .then(res => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);

      if (saved) return saved;
      const res = await fresh;
      if (res) return res;
      // No signal and nothing saved: fall back to the main page for page loads
      if (req.mode === "navigate") {
        const page = await cache.match("./index.html");
        if (page) return page;
      }
      return new Response("Offline", { status: 503, statusText: "Offline" });
    })
  );
});
