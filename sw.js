// Change VERSION whenever any file changes, so phones pick up the new game.
const VERSION = 'mashtruesi-6';
const FILES = [
  './', 'index.html', 'style.css', 'ui.js', 'game.js', 'words.js', 'manifest.webmanifest',
  'fonts/archivo-wide.woff2', 'fonts/archivo-text.woff2', 'icon-180.png', 'icon-192.png', 'icon-512.png',
];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('mashtruesi-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c =>
    (await c.match(e.request, { ignoreSearch: true })) ||
    (e.request.mode === 'navigate' && (await c.match('./'))) ||
    fetch(e.request)));
});
