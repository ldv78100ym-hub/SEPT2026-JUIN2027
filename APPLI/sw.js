/* Service worker du Hub Maths : coque applicative en cache, contenu toujours réseau d'abord.
   Stratégie : network-first partout ; le cache ne sert qu'en cas de perte de connexion.
   Les API de synchronisation ne sont jamais servies depuis le cache (jamais de liste périmée présentée comme à jour). */
var CACHE = "hub-maths-v6";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) {
        return k.indexOf("hub-maths-")===0 && k !== CACHE;
      }).map(function (k) {
        return caches["delete"](k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") { return; }
  var url = new URL(req.url);
  if (url.origin !== location.origin) { return; }
  var shell = /\/APPLI\/(?:|index\.html|manifest\.webmanifest|icon\.svg)$/.test(url.pathname);
  if (!shell) { return; }
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (m) {
        return m || caches.match("./index.html");
      });
    })
  );
});
