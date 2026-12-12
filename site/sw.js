/* Service worker: la app abre rápido y se actualiza sola.
   Cambia VERSION cuando modifiques css/js/html para forzar refresco. El contenido
   (data/content.json) siempre se pide primero a internet, así tus cambios se ven al instante. */
const VERSION = 'vd-v2';
const SHELL = ['./', 'index.html', 'css/styles.css', 'js/app.js', 'js/navidad.js', 'img/testimonio-referencia.svg', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url);
  const networkFirst = req.mode === 'navigate' || url.pathname.endsWith('content.json');
  if (networkFirst) {
    e.respondWith(fetch(req).then((r) => { const cp = r.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); return r; })
      .catch(() => caches.match(req).then((m) => m || caches.match('index.html'))));
  } else {
    e.respondWith(caches.match(req).then((m) => {
      const net = fetch(req).then((r) => { const cp = r.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); return r; }).catch(() => m);
      return m || net;
    }));
  }
});
