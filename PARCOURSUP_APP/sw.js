/* Service worker Parcoursup Orientation v1 */
'use strict';
var CACHE = 'parcoursup-app-v1';
var COQUILLE = ['./', './index.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(COQUILLE);
  }).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () {
    return self.clients.claim();
  }));
});

self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  /* Les API de synchronisation ne sont jamais mises en cache */
  if (u.hostname === 'api.github.com' || u.hostname === 'data.jsdelivr.com') return;
  /* Hors du site de l'application : le navigateur gère directement */
  if (u.origin !== self.location.origin) return;
  /* Stratégie network-first avec repli sur le cache */
  e.respondWith(fetch(e.request).then(function (rep) {
    if (rep && rep.ok) {
      var copie = rep.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copie); });
    }
    return rep;
  }).catch(function () {
    return caches.match(e.request).then(function (m) {
      return m || caches.match('./index.html');
    });
  }));
});
