// Service worker do painel do PPA Coren-GO (versão 2).
// Página e planilha: busca primeiro na internet (dados sempre novos);
// sem internet, usa a última cópia guardada no aparelho.
const CACHE_NAME = "ppa-coren-go-v2";
const CORE_ASSETS = ["./", "./index.html", "./BASE_PPA.xlsx", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png"];
const LEITOR = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled([cache.addAll(CORE_ASSETS), cache.add(new Request(LEITOR, { mode: "cors" }))]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  if (url.href === LEITOR) {
    event.respondWith(
      caches.match(LEITOR).then((cached) => cached || fetch(event.request).then((res) => {
        const copia = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(LEITOR, copia));
        return res;
      }))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;
  const chave = url.origin + url.pathname;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res.ok) { const copia = res.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(chave, copia)); }
        return res;
      })
      .catch(() => caches.match(chave).then((c) => c || caches.match("./index.html")))
  );
});
