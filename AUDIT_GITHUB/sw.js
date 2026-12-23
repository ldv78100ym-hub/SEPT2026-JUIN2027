/* Service worker Audit GitHub — cache-first pour la coquille, réseau direct pour les API */
var CACHE = "audit-github-v2";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg"];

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
  // API GitHub, raw, jsDelivr : JAMAIS de cache (toujours frais)
  if(url.hostname === "api.github.com" || url.hostname === "raw.githubusercontent.com" || url.hostname === "cdn.jsdelivr.net"){
    e.respondWith(fetch(e.request).catch(function(){
      return new Response(JSON.stringify({offline:true}), {headers:{"Content-Type":"application/json"}});
    }));
    return;
  }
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
