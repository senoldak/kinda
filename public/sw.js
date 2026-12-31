const CACHE_NAME = 'virdly-__BUILD_HASH__';
const OFFLINE_URL = '/offline.html';
// The build replaces this with every script and stylesheet, so unopened tabs work offline too.
const BUILD_ASSETS = /* __BUILD_ASSETS__ */ [];
const PRECACHE_URLS = [
  '/',
  OFFLINE_URL,
  '/offline.js',
  '/favicon.svg',
  '/icons/icon-192.png',
  ...BUILD_ASSETS,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      // All or nothing: a failed install keeps the previous version and is retried later.
      .then((cache) => cache.addAll(PRECACHE_URLS)),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  let reqUrl;
  try {
    reqUrl = new URL(event.request.url);
  } catch {
    return;
  }
  if (reqUrl.origin !== self.location.origin) return;

  // Network-first for HTML navigations with cached page / offline.html fallback
  if (
    event.request.mode === 'navigate' ||
    event.request.headers.get('accept')?.includes('text/html')
  ) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(event.request);
          if (cached) return cached;
          const rootCached = await caches.match('/');
          if (rootCached) return rootCached;
          const offline = await caches.match(OFFLINE_URL);
          return offline || new Response('Offline', { status: 503, statusText: 'Offline' });
        }),
    );
    return;
  }

  // Cache-first for same-origin hashed production assets & static PWA icons/screenshots
  if (
    reqUrl.pathname.startsWith('/_astro/') ||
    reqUrl.pathname.startsWith('/icons/') ||
    reqUrl.pathname === '/favicon.svg' ||
    reqUrl.pathname === '/offline.js'
  ) {
    event.respondWith(
      // Module requests carry an Origin header that precaching did not; the files never vary by it.
      caches.match(event.request, { ignoreVary: true }).then(
        (cached) =>
          cached ||
          fetch(event.request).then((res) => {
            if (res.ok && res.type === 'basic') {
              const copy = res.clone();
              event.waitUntil(
                caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)),
              );
            }
            return res;
          }),
      ),
    );
  }
});
