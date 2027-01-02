/* Fermeture MEX 1.0 du 02/01/2027 : purge limitée aux caches MEX, réseau seul. */
self.addEventListener("install",function(e){self.skipWaiting();});
self.addEventListener("activate",function(e){
  e.waitUntil((async function(){
    var keys=await caches.keys();
    await Promise.all(keys.filter(function(k){return k==="mex-mobile-v1"||k.indexOf("mex-mobile-")===0;}).map(function(k){return caches.delete(k);}));
    await self.registration.unregister();
  })());
});
self.addEventListener("fetch",function(e){e.respondWith(fetch(e.request));});
