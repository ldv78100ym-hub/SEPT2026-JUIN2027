/* Service worker Flashcards Maths App : coquille et dossier public uniquement */
var CACHE = "flashcards-app-v12";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "../DOSSIER_PEDAGOGIQUE.html"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k.indexOf("flashcards-app-")===0 && k!==CACHE){ return caches.delete(k); } return null; }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  if(e.request.method!=="GET"){ return; }
  var url=new URL(e.request.url);
  if(url.hostname==="api.github.com"||url.hostname==="raw.githubusercontent.com"||url.hostname==="cdn.jsdelivr.net"){ return; }
  if(url.origin!==location.origin){ return; }
  var dossier=/\/DOSSIER_PEDAGOGIQUE\.html$/.test(url.pathname);
  var shell=/\/FLASHCARDS_APP\/(?:|index\.html|manifest\.webmanifest|icon\.svg)$/.test(url.pathname);
  if(!dossier&&!shell){ return; }
  e.respondWith(fetch(e.request).then(function(resp){
    if(resp&&resp.ok){ var copy=resp.clone(); caches.open(CACHE).then(function(c){ c.put(e.request,copy); }); }
    return resp;
  }).catch(function(){
    return caches.match(e.request).then(function(hit){
      if(hit){ return hit; }
      if(shell&&e.request.mode==="navigate"){ return caches.match("./index.html"); }
      return new Response("Ressource publique indisponible hors ligne",{status:504,headers:{"Content-Type":"text/plain; charset=utf-8"}});
    });
  }));
});

