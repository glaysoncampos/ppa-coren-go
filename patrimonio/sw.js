// Guarda o sistema no celular para abrir mesmo sem sinal. Mude o número ao publicar versão nova.
const C = 'transf-patrimonio-8';
const LIBS = ['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(async c => { await c.add('./'); await Promise.all(LIBS.map(u => fetch(u, {mode:'no-cors'}).then(r => c.put(u, r)).catch(() => {}))) })) });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('transf-patrimonio-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = e.request.url; if (e.request.method !== 'GET') return;
  if (LIBS.includes(u)) return e.respondWith(caches.match(u).then(r => r || fetch(e.request)));
  if (u.startsWith(registration.scope)) e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)) } return r }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(r => r || caches.match('./')))) });
