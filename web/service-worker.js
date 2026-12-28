/**
 * Keeps a copy of the whole app on the phone so that it opens without a connection.
 * scripts/finishWebBuild.mjs fills in the two placeholders.
 */
const CACHE = 'bozjacamp-__VERSION__';
const FILES = __FILES__;
const APP_PAGE = '/BozjaCamp/index.html';

self.addEventListener('install', (event) => {
  const fresh = FILES.map((file) => new Request(file, { cache: 'reload' }));
  // A new version waits until the app is closed, so files never change under an open screen.
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(fresh)));
});

self.addEventListener('activate', (event) => {
  // Other sites can share this address, so only this app's old copies are removed.
  const isOldCopy = (name) => name.startsWith('bozjacamp-') && name !== CACHE;
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter(isOldCopy).map((name) => caches.delete(name))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const wanted = event.request.mode === 'navigate' ? APP_PAGE : event.request;
  event.respondWith(caches.match(wanted).then((saved) => saved ?? fetch(event.request)));
});
