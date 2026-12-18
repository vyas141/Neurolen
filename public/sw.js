const C = 'neurolen-v7';
const F = ['./', 'index.html', 'brain.js', 'data.js', 'data3.js', 'p4syn.js', 'p4data.js', 'p4tr.js', 'p5tests.js', 'p5drugs.js', 'i18n.js', 'lang.js', 'app.js', 'p4.js', 'p5.js', 'p6.js', 'p56tr.js', 'whoami.js', 'icons.js', 'shell.js', 'logo.png', 'favicon.png', 'icon-192.png', 'icon-512.png', 'manifest.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).catch(() => {}).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
/* network first (so new versions show at once), cache as offline fallback; never cache the AI endpoint */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(e.request).then(res => { if (res.ok && u.origin === location.origin) { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)).catch(() => {}); } return res; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
