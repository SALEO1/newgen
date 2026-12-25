// Garde le menu Lhajla dans le téléphone : après une 1re visite, il s'ouvre même sans connexion.
const CACHE='hajla-menu-a1346929';
const BASE=["./", "img/d-burger.webp", "img/d-chawarma2.webp", "img/d-pates.webp", "img/d-tacos.webp", "img/h-crepe.webp", "img/h-jus.webp", "img/h-mqila.webp", "img/h-the.webp", "img/hajla-mini.webp", "img/hajla.webp", "img/jus-avocat-oreo.webp", "img/jus-avocat.webp", "img/jus-banane.webp", "img/jus-fraise.webp", "img/jus-kiwi.webp", "img/jus-mangue.webp", "img/jus-orange.webp", "img/m-avocat-oreo.webp", "img/m-avocat.webp", "img/m-banane.webp", "img/m-fraise.webp", "img/m-kiwi.webp", "img/m-mangue.webp", "img/m-orange.webp", "img/mqila.webp", "img/oeuf-entier.webp", "img/oeuf.webp", "img/pizza.webp", "img/r-crepe.webp", "img/r-frites.webp", "img/r-the.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("hajla-menu")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){
  // la page : réseau d'abord (3 s max), sinon la copie gardée
  e.respondWith((async()=>{const c=await caches.open(CACHE);
   try{const net=await Promise.race([fetch(r),new Promise((_,ko)=>setTimeout(ko,3000))]);if(net.ok)c.put('./',net.clone());return net}
   catch{return (await c.match('./'))||Response.error()}})());return}
 // photos et polices : la copie gardée d'abord, sinon le réseau (et on garde)
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;
  const net=await fetch(r);if(net.ok||net.type==='opaque')c.put(r,net.clone());return net}));
});
