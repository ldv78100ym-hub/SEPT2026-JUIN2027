/* QIZZ élève : network-first limité à la coquille et au dossier public */
var CACHE="qizz-eleves-app-v19";
var SHELL=["./","./index.html","./manifest.webmanifest","./icon.svg","../DOSSIER_PEDAGOGIQUE.html"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return k.indexOf("qizz-eleves-app-")===0&&k!==CACHE?caches.delete(k):null;}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET"){return;}
 var u=new URL(e.request.url);
 if(u.hostname==="api.github.com"||u.hostname==="raw.githubusercontent.com"||u.hostname==="cdn.jsdelivr.net"){return;}
 if(u.origin!==location.origin){return;}
 var dossier=/\/DOSSIER_PEDAGOGIQUE\.html$/.test(u.pathname);
 var shell=/\/QIZZ_ELEVES_APP\/(?:|index\.html|manifest\.webmanifest|icon\.svg)$/.test(u.pathname);
 if(!dossier&&!shell){return;}
 e.respondWith(fetch(e.request).then(function(r){
  if(r&&r.ok){var cp=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,cp);});}
  return r;
 }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||(shell?caches.match("./index.html"):new Response("Ressource publique indisponible hors ligne",{status:504}));});}));
});

