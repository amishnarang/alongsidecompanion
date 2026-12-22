/* Alongside Companion PWA service worker - network first, offline fallback. */
var CACHE = 'alongside-pwa-v7';
var APP_SHELL = ['/', '/index.html', '/about.html', '/styles.css?v=7', '/script.js?v=8', '/chat-widget.js?v=7', '/pwa.js?v=7', '/images/alongside-logo-final.jpg?v=7', '/privacy.html', '/terms.html'];
self.addEventListener('install', function (event) { event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(APP_SHELL); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (event) { event.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (key) { return key !== CACHE; }).map(function (key) { return caches.delete(key); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (event) { if (event.request.method !== 'GET') return; event.respondWith(fetch(event.request).then(function (response) { var copy = response.clone(); caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); }); return response; }).catch(function () { return caches.match(event.request); })); });
