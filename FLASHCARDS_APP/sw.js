/* Service worker Flashcards Maths App — cache-first pour la coquille, network-first pour la synchro */
var CACHE = "flashcards-app-v6";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "../DOSSIER_PEDAGOGIQUE.html"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k !== CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener("fetch", function(e){
  var url = new URL(e.request.url);
  // Les appels API GitHub / raw ne passent JAMAIS par le cache (toujours frais)
  if(url.hostname === "api.github.com" || url.hostname === "raw.githubusercontent.com"){
    e.respondWith(fetch(e.request).catch(function(){
      return new Response(JSON.stringify({offline:true}), {headers:{"Content-Type":"application/json"}});
    }));
    return;
  }
  // Le dossier pédagogique reste réseau d'abord pour recevoir ses mises à jour, avec repli hors ligne
  if(url.pathname.endsWith("/DOSSIER_PEDAGOGIQUE.html")){
    e.respondWith(fetch(e.request).then(function(resp){
      if(resp.ok && e.request.method === "GET"){
        var copy = resp.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
      }
      return resp;
    }).catch(function(){
      return caches.match(e.request).then(function(hit){
        return hit || new Response("Dossier indisponible hors ligne", {status:504, headers:{"Content-Type":"text/plain; charset=utf-8"}});
      });
    }));
    return;
  }
  // Le reste : cache-first, repli réseau, repli sur index.html pour la navigation
  e.respondWith(
    caches.match(e.request).then(function(hit){
      return hit || fetch(e.request).then(function(resp){
        if(resp.ok && e.request.method === "GET" && url.origin === location.origin){
          var copy = resp.clone();
          caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
        }
        return resp;
      }).catch(function(){
        if(e.request.mode === "navigate") return caches.match("./index.html");
        return new Response("", {status: 504});
      });
    })
  );
});
