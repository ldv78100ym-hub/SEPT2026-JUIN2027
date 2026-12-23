/* Ondes Libres v1.2 · service worker
   Coquille en network-first (mises à jour automatiques au rechargement),
   repli cache hors connexion. Jamais de cache pour les API et les flux audio. */
var CACHE = "ondes-libres-v3";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) {
          return k !== CACHE && k.indexOf("ondes-libres-") === 0;
        }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);

  /* Réseau direct, jamais de cache : API Internet Archive, proxys, flux audio */
  if (url.hostname === "archive.org" ||
      url.hostname.indexOf("archive.org") >= 0 ||
      url.hostname === "api.allorigins.win" ||
      url.hostname === "corsproxy.io" ||
      url.hostname === "api.codetabs.com" ||
      url.hostname === "api.github.com") {
    return;
  }

  /* Coquille same-origin : network-first avec repli cache */
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () {
        return caches.match(e.request).then(function (r) {
          return r || caches.match("./index.html");
        });
      })
    );
  }
});
