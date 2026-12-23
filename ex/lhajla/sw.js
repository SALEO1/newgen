// Garde le menu Lhajla dans le téléphone : après une 1re visite, il s'ouvre même sans connexion.
const CACHE='hajla-menu-v2';
const BASE=['./','photos/omelette.webp','photos/pizza.webp','photos/tacos.webp','photos/burger.webp','photos/jus.webp','photos/hajla.webp','photos/mqila.webp','photos/oeuf.webp','photos/oeuf-entier.webp','photos/jus-orange.webp','photos/jus-fraise.webp','photos/jus-avocat.webp','photos/jus-mangue.webp','photos/jus-banane.webp','photos/jus-kiwi.webp','photos/jus-avocat-oreo.webp','photos/omelette-mini.webp','photos/pizza-mini.webp','photos/tacos-mini.webp','photos/burger-mini.webp','photos/jus-mini.webp','photos/hajla-mini.webp'];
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
