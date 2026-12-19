// Service worker do Sniff3r: permite instalar como app.
// Só apaga caches do próprio Sniff3r 1 (o Sniff3r 2 fica no mesmo domínio).
// Sempre busca a versão nova na internet; o cache só entra se estiver sem conexão.
const CACHE = 'sniff3r1-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'img/icones/icone-192.png'])).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sniff3r1-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;   // Firebase, Google etc. passam direto
  e.respondWith(
    fetch(r).then(resp => {
      if (resp.ok && (r.mode === 'navigate' || /\.(js|css|png|webp|jpg|woff2?)(\?|$)/.test(r.url))) { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return resp;
    }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
