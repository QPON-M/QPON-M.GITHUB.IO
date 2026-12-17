const scope = self.registration.scope;
const prefix = `qpon-m-shell:${scope}:`;
const cacheName = `${prefix}13`;
const assets = new Set(['./', './index.html', './manifest.json', './live-editor.js', './live-editor.css', './modal-copy.js', './dialog-copy.json', './icon-192.png', './icon-512.png'].map(p => new URL(p, scope).href));
self.addEventListener('install', event => {
    event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...assets].map(url => new Request(url, {cache: 'reload'})))));
});
self.addEventListener('activate', event => {
    event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheName).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);
    url.search = '';
    if (!assets.has(url.href)) return;
    if (req.cache === 'no-store') return; // Publishing checks must never read an offline copy.
    event.respondWith((async () => {
        const cache = await caches.open(cacheName);
        try {
            const response = await fetch(req);
            if (response.ok && !response.redirected && !new URL(req.url).search) await cache.put(url.href, response.clone());
            return response;
        } catch (err) {
            return await cache.match(url.href) || Response.error();
        }
    })());
});
