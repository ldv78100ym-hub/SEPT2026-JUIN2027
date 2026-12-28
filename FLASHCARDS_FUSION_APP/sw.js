/* Fermeture temporaire pour confidentialite : reseau seul et suppression des anciens caches. */
var PREFIX="flashcards-fusion-app-";
self.addEventListener("install",function(e){e.waitUntil(self.skipWaiting());});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(keys){
  return Promise.all(keys.map(function(k){return k.indexOf(PREFIX)===0?caches.delete(k):null;}));
 }).then(function(){return self.registration.unregister();}).then(function(){return self.clients.claim();}));
});
