const CACHE_NAME = 'mi-pwa-cache-v1';

const urlsToCache = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon/icon-192.png',
  './icon/icon-512.png'
];

// Instalar: precache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

// Activar: limpiar caches antiguas
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Interceptar peticiones: intentar red, si falla -> cache, sino -> offline.html
self.addEventListener('fetch', (event) => {
  // Manejo especial para navegaciones (HTML)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Para recursos estáticos, intenta cache primero, luego red
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          // guardar en cache para futuras visitas
          const rClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, rClone));
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});