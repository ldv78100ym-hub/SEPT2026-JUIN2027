/* Côte & Ciel - service worker v1.0 (23/12/2026)
   Coquille en cache-first ; les API (Open-Meteo, api-maree.fr, BigDataCloud, GitHub) restent en network-first. */
var CACHE = "cote-et-ciel-v1";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];
var API_HOSTS = ["api.open-meteo.com", "geocoding-api.open-meteo.com", "api-maree.fr", "api.bigdatacloud.net", "api.github.com"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) { return caches.delete(k); } }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isApi(url) {
  try {
    var h = new URL(url).hostname;
    for (var i = 0; i < API_HOSTS.length; i++) { if (h === API_HOSTS[i]) { return true; } }
  } catch (e) {}
  return false;
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") { return; }
  if (isApi(req.url)) {
    e.respondWith(
      fetch(req, { cache: "no-store" }).catch(function () {
        return new Response(JSON.stringify({ offline: true }), { status: 503, headers: { "Content-Type": "application/json" } });
      })
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) { return hit; }
      return fetch(req).then(function (resp) {
        if (resp && resp.ok && new URL(req.url).origin === location.origin) {
          var copy = resp.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return resp;
      }).catch(function () {
        if (req.mode === "navigate") { return caches.match("./index.html"); }
        return new Response("", { status: 504 });
      });
    })
  );
});
