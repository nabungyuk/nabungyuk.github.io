/* NabungYuk service worker */
var VERSI = "1.0.0";
var CACHE = "nabungyuk-" + VERSI;
var ASSETS = [
  "./", "index.html", "style.css", "calc.js", "illus.js", "app.js", "manifest.json",
  "assets/favicon.png", "assets/apple-touch-icon.png", "assets/icon-192.png", "assets/icon-512.png",
  "assets/icon-maskable-192.png", "assets/icon-maskable-512.png", "assets/logo-symbol.svg",
  "assets/fonts/nunito-latin-400-normal.woff2", "assets/fonts/nunito-latin-800-normal.woff2"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("nabungyuk-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("message", function (e) {
  if (e.data === "skipWaiting") self.skipWaiting();
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(caches.match("index.html").then(function (r) { return r || fetch(req); }));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (r) {
    return r || fetch(req).then(function (res) {
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      return res;
    });
  }));
});
