// Service worker do Painel do Atendimento (Coren-GO).
// Página e planilha: busca primeiro na internet (dados sempre novos); sem internet, usa a última cópia guardada.
const CACHE = 'atendimento-coren-go-v1';
const BASE = ['./', './index.html', './manifest.json', './BASE_ATENDIMENTO.xlsx'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(BASE.map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('atendimento-coren-go-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.pathname.endsWith('.xlsx') || u.pathname.endsWith('.html') || u.pathname.endsWith('/')) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
  } else {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { if (u.origin === location.origin || u.hostname === 'cdn.jsdelivr.net') { const c = n.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return n; })));
  }
});
