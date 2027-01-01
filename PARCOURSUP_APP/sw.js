/* Service worker Parcoursup Orientation v1.3 : cache limité à une allowlist publique */
'use strict';
var CACHE = 'parcoursup-app-v4-public';
var PREFIXE_CACHE = 'parcoursup-app-';
var COQUILLE = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
var HORS_LIGNE = [
  './DOCS/CALENDRIER_PARCOURSUP.html',
  './DOCS/REUSSIR_MES_VOEUX.html',
  './DOCS/LIENS_ORIENTATION.html',
  './DOCS/DOSSIER_PEDAGOGIQUE.html'
];
var AUTORISEES = COQUILLE.concat(HORS_LIGNE).map(function (u) {
  return new URL(u, self.registration.scope).href;
});

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(
      COQUILLE.map(function (u) { return c.add(u); }).concat(
        HORS_LIGNE.map(function (u) { return c.add(u).catch(function () {}); })
      )
    );
  }).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (cles) {
    return Promise.all(cles.filter(function (k) {
      return k.indexOf(PREFIXE_CACHE) === 0 && k !== CACHE;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () {
    return self.clients.claim();
  }));
});

self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  /* Seules les ressources explicitement autorisées sont interceptées. */
  if (u.origin !== self.location.origin || AUTORISEES.indexOf(u.href) === -1) return;
  /* Network-first, puis repli sur le cache pour cette ressource seulement. */
  e.respondWith(fetch(e.request).then(function (rep) {
    if (rep && rep.ok) {
      return caches.open(CACHE).then(function (c) {
        return c.put(e.request, rep.clone());
      }).then(function () { return rep; });
    }
    return rep;
  }).catch(function () {
    return caches.match(e.request).then(function (m) {
      if (m) return m;
      if (e.request.mode === 'navigate') return caches.match('./index.html');
      return Response.error();
    });
  }));
});
