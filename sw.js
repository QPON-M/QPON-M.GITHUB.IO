const CACHE_NAME = 'qpon-m-v9';
const CORE_ASSETS = ['./', './index.html', './manifest.json', './icon.jpg'];

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) =>
            Promise.allSettled(CORE_ASSETS.map((u) => cache.add(new Request(u, { cache: 'no-cache' }))))
        )
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

// Stale-While-Revalidate לקבצי האתר: נפתח תוך 0ms מהמטמון ומעדכן ברקע אוטומטית
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== self.location.origin || url.pathname.startsWith('/__/')) return;

    event.respondWith(
        caches.open(CACHE_NAME).then(async (cache) => {
            const cached = await cache.match(event.request);
            const networkPromise = fetch(new Request(event.request, { cache: 'no-cache' }))
                .then((res) => {
                    if (res && res.status === 200) cache.put(event.request, res.clone());
                    return res;
                })
                .catch(() => null);

            if (cached) {
                event.waitUntil(networkPromise);
                return cached;
            }
            const netRes = await networkPromise;
            if (netRes) return netRes;
            if (event.request.mode === 'navigate') return cache.match('./index.html');
            return Response.error();
        })
    );
});
