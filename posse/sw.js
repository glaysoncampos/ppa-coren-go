// Guarda o app no celular para abrir sem internet.
const VERSAO='posse-v39';
const ARQUIVOS=['./','index.html','app.js','modelos.js','decisao-570.pdf','decisao-576.pdf','pdf.js','logo.js','jspdf.umd.min.js','config.js','visor.js','roteiro.js','qrcode.js','convite.js','cartaz.jpg','visor-lib.js','visor-motor.js','manifest.json','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('posse-')&&x!==VERSAO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // tenta a internet por 3 segundos; se não vier, usa o que está guardado
  e.respondWith((async()=>{
    const c=await caches.open(VERSAO), guardado=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./'):null);
    const rede=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r;});
    if(!guardado)return rede;
    rede.catch(()=>{});
    return Promise.race([rede.then(r=>r.ok?r:guardado).catch(()=>guardado),new Promise(s=>setTimeout(()=>s(guardado),3000))]);
  })());
});
