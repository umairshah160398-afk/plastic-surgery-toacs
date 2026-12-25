const CACHE_NAME = 'plastic-toacs-v1';
const APP_SHELL = [
  '/',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/favicon.png',
  '/diagrams/burn_lund_browder.jpg',
  '/diagrams/hand_flexor_zones.jpg',
  '/diagrams/nasal_subunits.jpg',
  '/diagrams/facial_nerve.jpg',
  '/diagrams/cleft_lip_millard.jpg',
  '/diagrams/extensor_zones.svg',
  '/diagrams/z_plasty_geometry.svg',
  '/diagrams/melanoma_margins.svg',
  '/diagrams/allen_fingertip.svg',
  '/diagrams/palmar_arches.svg',
  '/diagrams/flap_monitoring.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.pathname.startsWith('/api/')) {
    return;
  }
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached || caches.match('/'));
      return cached || networkFetch;
    })
  );
});
