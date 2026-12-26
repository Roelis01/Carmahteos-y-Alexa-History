// Cambia VERSION en cada actualización para que todos reciban el juego nuevo.
const VERSION = 'beta-0.7.2.1';
const ARCHIVOS = ["./", "Jersey15.ttf", "alexa.png", "carmahteos.png", "icono192.png", "icono512.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.js", "juego.bin", "manifest.json", "motor0.bin", "motor1.bin", "pasto_flores.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('beta-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/descargas/')) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
