/* Service worker: la app abre aunque no haya internet, pero SIEMPRE intenta primero
   traer la versión más nueva. Así tus cambios (textos, precios, diseño) se ven en cuanto
   publicas, sin que el visitante tenga que limpiar nada.
   Si cambias la lista SHELL o quieres limpiar copias viejas, sube el número de VERSION. */
const VERSION = 'vd-v14';
const SHELL = ['./', 'index.html', 'css/styles.css', 'js/app.js', 'js/navidad.js', 'js/musica.js', 'js/santa.js', 'img/testimonio-referencia.svg', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Red primero (sin usar la copia temporal del navegador); caché solo si no hay conexión.
  e.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then((m) => m || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
