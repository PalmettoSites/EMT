// EMT Prep service worker — cache-first so the app works fully offline once visited.
// IMPORTANT: bump this version string with EVERY app update, or browsers keep serving the old cached files.
var CACHE = "emtprep-v2";
var ASSETS = [
  "./", "./index.html", "./manifest.json",
  "./css/styles.css",
  "./js/engine.js", "./js/app.js",
  "./data/chapters.js",
  "./data/notes1.js", "./data/notes2.js", "./data/notes3.js", "./data/notes4.js",
  "./data/questions1.js", "./data/questions2.js", "./data/questions3.js", "./data/questions4.js", "./data/questions5.js",
  "./data/questions6.js", "./data/questions7.js",
  "./data/cards1.js", "./data/cards2.js",
  "./icons/icon-192.png", "./icons/icon-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      });
    })
  );
});
