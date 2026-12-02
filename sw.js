const CACHE = 'milhoremote-076-pathfix-1';
const FILES = ['./', './index.html', './app.js', './style.css', './manifest.json', './icon.png', './jsQR.js'].map(p => new URL(p, self.registration.scope).href);
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('milhoremote-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && e.request.url.startsWith(self.registration.scope)) e.respondWith(fetch(e.request).catch(async () => (await caches.open(CACHE)).match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? caches.match(FILES[0]) : Response.error())))); });
