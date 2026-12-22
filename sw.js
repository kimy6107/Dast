/* ==========================================================================
   DAST 67109 — Offline-First Service Worker for iPadOS / Mobile / Desktop PWA
   Precaches 100% of app shell, data, visualizers, exams & STIX math fonts.
   ========================================================================== */

const CACHE_NAME = 'dast-67109-pwa-v1';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './app/css/styles.css',
  './app/js/math-render.js',
  './app/js/state.js',
  './app/js/visualizers.js',
  './app/js/exam-engine.js',
  './app/js/app.js',
  './app/data/roadmap-and-formulas.js',
  './app/data/modules-part1.js',
  './app/data/modules-part2.js',
  './app/data/modules-part3.js',
  './app/data/flashcards.js',
  './app/data/exams-past.js',
  './app/data/exams-mock.js',
  './app/fonts/STIXGeneral.ttf',
  './app/fonts/STIXGeneralItalic.ttf',
  './app/fonts/STIXGeneralBol.ttf',
  './app/fonts/STIXGeneralBolIta.ttf',
  './app/icons/apple-touch-icon.png',
  './app/icons/icon-192.png',
  './app/icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
