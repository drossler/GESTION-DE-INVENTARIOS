// Inventory Account — Service Worker
// Versión: incrementar este número cada vez que actualices la app
const CACHE_VERSION = 'inv-account-v1';
const ASSETS = [
  '/',
  '/index.html'
];

// Instalación: guarda el shell de la app en caché
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activación: limpia versiones antiguas del caché
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_VERSION)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch: Network-first para Firebase (datos en tiempo real),
//        Cache-first para el shell de la app
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Firebase y CDN externos: siempre red (nunca cachear datos en tiempo real)
  if (
    url.hostname.includes('firebaseio.com') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('gstatic.com') ||
    url.hostname.includes('cdnjs.cloudflare.com') ||
    event.request.method !== 'GET'
  ) {
    return; // deja que el navegador lo maneje directamente
  }

  // Shell de la app: Cache-first con fallback a red
  event.respondWith(
    caches.match(event.request)
      .then(cached => {
        if (cached) return cached;
        return fetch(event.request)
          .then(response => {
            // Solo cachear respuestas válidas del mismo origen
            if (
              response.ok &&
              response.type === 'basic'
            ) {
              const clone = response.clone();
              caches.open(CACHE_VERSION)
                .then(cache => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => {
            // Si no hay red ni caché, devuelve el index.html (funciona para SPAs)
            return caches.match('/index.html');
          });
      })
  );
});
