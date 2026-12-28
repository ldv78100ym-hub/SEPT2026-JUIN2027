/* Côte & Ciel - service worker v1.3 (28/12/2026)
   Coquille en cache-first ; les API ne sont pas interceptées (v1.1).
   v1.2 : ajout du dossier pédagogique.
   v1.3 : cache v4, installation en cache:'reload' (contourne le cache HTTP de
   GitHub Pages) et rechargement automatique des fenêtres à l'activation :
   récupère les appareils qui avaient mis en cache l'index.html tronqué de la v1.9. */
var CACHE = "cote-et-ciel-v4";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./DOSSIER_PEDAGOGIQUE.html"];
var API_HOSTS = ["api.open-meteo.com", "geocoding-api.open-meteo.com", "api-maree.fr", "api.bigdatacloud.net", "api.github.com"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (u) {
        return fetch(u, { cache: "reload" }).then(function (r) {
          if (!r.ok) { throw new Error("HTTP " + r.status + " sur " + u); }
          return c.put(u, r);
        });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { if (k !== CACHE) { return caches.delete(k); } }));
    }).then(function () { return self.clients.claim(); })
    .then(function () {
      return self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (cls) {
        cls.forEach(function (cl) { try { cl.navigate(cl.url); } catch (err) {} });
      });
    })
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
  /* les API partent directement au réseau : l'application reçoit les vrais statuts
     HTTP et les vraies erreurs (v1.1). */
  if (isApi(req.url)) { return; }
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
