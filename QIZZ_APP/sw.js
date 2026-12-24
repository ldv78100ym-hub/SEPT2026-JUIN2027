/* Console enseignante neutralisée : seul l'avis public est disponible. */
var CACHE="qizz-app-disabled-v1";
var PREFIX="qizz-app-";
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return c.add("./index.html");}).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.map(function(k){return k.indexOf(PREFIX)===0&&k!==CACHE?caches.delete(k):null;}));
 }).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET"||e.request.mode!=="navigate")return;
 var u=new URL(e.request.url);
 if(u.origin!==self.location.origin)return;
 e.respondWith(fetch(e.request).catch(function(){return caches.match("./index.html");}));
});
