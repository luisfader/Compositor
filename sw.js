'use strict';
/* =========================================================
   Service worker: permite instalar el sitio como app y usarlo
   sin conexión.
   - Páginas (HTML): primero la red (siempre lo último), si no hay
     conexión, la copia guardada.
   - JS/CSS: se usa la copia guardada y se actualiza por detrás.
   - Sonidos (samples/) e imágenes: se guardan la primera vez que
     se usan; después funcionan sin internet.
   Al cambiar archivos importantes, subí VERSION.
   ========================================================= */
const VERSION='gc-20261220ar';
const SHELL='shell-'+VERSION, RUNTIME='runtime-'+VERSION, MEDIA='media-v1';
const PRECACHE=[
  './','index.html','argentino.html','jam.html','melodico.html','voz.html','box.html','caja.html','piano.html',
  'styles.css','argentino.css','jam.css','melodico.css','voz.css','box.css','caja.css','piano.css',
  'menu.js','app.js','argentino.js','arranger.js','draw.js','engine.js','data.js','variants.js','jamthemes.js',
  'jam.js','melodico.js','voz.js','box.js','caja.js','piano.js',
  'samples/bank.js','samples/xg/bank.js','vendor/lame.min.js',
  'manifest.webmanifest','assets/logo-compositor.png','assets/app/icon-192.png','assets/app/icon-512.png'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SHELL).then(c=>Promise.all(PRECACHE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==RUNTIME&&k!==MEDIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

const isMedia=p=>/\/samples\/.+\.(mp3|ogg|wav)$/i.test(p)||/\.(png|jpe?g|webp|gif|svg|woff2?|ttf)$/i.test(p);

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;

  if(req.mode==='navigate'||req.destination==='document'){
    e.respondWith(fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(RUNTIME).then(c=>c.put(req,cp));}return r;})
      .catch(()=>caches.match(req).then(r=>r||caches.match(req,{ignoreSearch:true})).then(r=>r||caches.match('index.html'))));
    return;
  }
  if(isMedia(url.pathname)){
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(MEDIA).then(c=>c.put(req,cp));}return r;})));
    return;
  }
  /* js, css, datos: copia guardada al instante + actualización por detrás */
  e.respondWith(caches.match(req).then(hit=>{
    const net=fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(RUNTIME).then(c=>c.put(req,cp));}return r;});
    if(hit){net.catch(()=>{});return hit;}
    return net.catch(()=>caches.match(req,{ignoreSearch:true}));
  }));
});
