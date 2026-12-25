/* QIZZ service worker : network-first sur l'app, jamais de cache pour GitHub */
var CACHE="qizz-eleves-app-v11";
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(["./","./manifest.webmanifest","./icon.svg","../DOSSIER_PEDAGOGIQUE.html"]);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return k!==CACHE?caches.delete(k):null;}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
 var u=e.request.url;
 if(e.request.method!=="GET"){return;}
 if(u.indexOf("api.github.com")>=0||u.indexOf("raw.githubusercontent.com")>=0||u.indexOf("jsdelivr.net")>=0){return;}
 if(u.indexOf(self.location.origin)!==0){return;}
 e.respondWith(fetch(e.request).then(function(r){
  if(r&&r.ok&&r.type==="basic"){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);});}
  return r;
 }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match("./");});}));
});

