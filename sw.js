const CACHE = "grile-legislatie-v1";
const FILES = [
  "./", "./index.html", "./manifest.json",
  "./date/legislatie1.js",
  "./date/legislatie2.js",
  "./date/legislatie3.js",
  "./date/legislatie4.js",
  "./date/legislatie5.js",
  "./date/legislatie6.js",
  "./date/legislatie7.js",
  "./date/legislatie8.js",
  "./date/legislatie9.js"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});