/* Service Worker — Mon Chef Maison (App Shell léger + cache runtime) */
const SHELL_CACHE = 'mcm-shell-v2';
const IMAGE_CACHE = 'mcm-images-v1';
const VALID_CACHES = [SHELL_CACHE, IMAGE_CACHE];

const APP_SHELL = [
  './',
  './index.html',
  './recettes.html',
  './listes/liste-epicerie.html',
  './listes/inventaire.html',
  './listes/plan-prep.html',
  './listes/banque-recettes.html',
  './styles/app.css',
  './styles/recette.css',
  './scripts/pwa.js',
  './scripts/recettes-catalogue.js',
  './scripts/inventaire-data.js',
  './scripts/recette-app.js',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) =>
      Promise.allSettled(
        APP_SHELL.map((url) =>
          fetch(url, { cache: 'reload' }).then((res) => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !VALID_CACHES.includes(key))
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

function networkFirstWithTimeout(request, cacheName, timeoutMs) {
  return new Promise((resolve) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        caches.match(request).then((cached) => {
          if (cached && !settled) {
            settled = true;
            resolve(cached);
          }
        });
      }
    }, timeoutMs);

    fetch(request)
      .then((response) => {
        clearTimeout(timer);
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(cacheName).then((cache) => cache.put(request, copy));
        }
        if (!settled) {
          settled = true;
          resolve(response);
        }
      })
      .catch(() => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          caches.match(request).then((cached) => {
            resolve(cached || new Response('Hors-ligne — cette page n\'est pas encore en cache.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            }));
          });
        }
      });
  });
}

function staleWhileRevalidate(request, cacheName) {
  return caches.open(cacheName).then((cache) =>
    cache.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            cache.put(request, response.clone());
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
}

function cacheFirst(request, cacheName) {
  return caches.open(cacheName).then((cache) =>
    cache.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      });
    })
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Exclure explicitement les PDF de circulaires et l'inventaire JSON
  if (url.pathname.includes('/data/circulaires/') || url.pathname.endsWith('/data/inventaire.json')) {
    return;
  }

  const isHtml =
    request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/');

  if (isHtml) {
    event.respondWith(networkFirstWithTimeout(request, SHELL_CACHE, 2500));
    return;
  }

  if (/\.(css|js)$/i.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request, SHELL_CACHE));
    return;
  }

  if (/\.(jpg|jpeg|png|webp|svg|ico)$/i.test(url.pathname)) {
    event.respondWith(cacheFirst(request, IMAGE_CACHE));
    return;
  }
});

// Préchargement optionnel de toutes les fiches et illustrations à la demande
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'CACHE_URLS') return;
  const urls = Array.isArray(event.data.urls) ? event.data.urls : [];
  event.waitUntil(
    Promise.all([caches.open(SHELL_CACHE), caches.open(IMAGE_CACHE)]).then(([shellCache, imgCache]) =>
      Promise.allSettled(
        urls.map((u) =>
          fetch(u).then((res) => {
            if (!res || !res.ok) return;
            const target = /\.(jpg|jpeg|png|webp|svg)$/i.test(u) ? imgCache : shellCache;
            return target.put(u, res);
          })
        )
      )
    ).then(() => {
      if (event.source) {
        event.source.postMessage({ type: 'CACHE_URLS_DONE', count: urls.length });
      }
    })
  );
});
