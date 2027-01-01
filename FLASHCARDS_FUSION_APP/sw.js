/* Flashcards Fusion 1.23-reconstruction.1 : réseau seul, aucun cache applicatif. */
var PREFIX="flashcards-fusion-app-";
self.addEventListener("install",function(e){e.waitUntil(self.skipWaiting());});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.map(function(k){return k.indexOf(PREFIX)===0?caches.delete(k):null;}));
 }).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
 var url=new URL(e.request.url);
 if(url.origin===self.location.origin){e.respondWith(fetch(e.request));}
});
