// FloraLab – Offline-Start der Web-App. Greift nie auf die Nutzerdaten (localStorage) zu.
// Die Seite kommt online immer frisch aus dem Netz. CACHE nur umbenennen, wenn sich Manifest oder Symbole ändern.
const CACHE_PREFIX = 'floralab-app-'; // andere Projekte unter derselben Adresse teilen sich den Cache-Speicher
const CACHE = `${CACHE_PREFIX}v1`;
const NETWORK_TIMEOUT_MS = 3000;

const PAGE_URL = new URL('./', self.location).href;
const INDEX_URL = new URL('./index.html', self.location).href;
const ASSET_URLS = [
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
].map(path => new URL(path, self.location).href);

async function fromCache(url) {
  const cache = await caches.open(CACHE);
  return cache.match(url);
}

async function fetchPage() {
  const response = await fetch(PAGE_URL, { cache: 'no-cache' });
  if (!response.ok || response.redirected) throw new Error(`Seite nicht verfügbar (${response.status})`);
  return response;
}

async function storePage(response) {
  const cache = await caches.open(CACHE);
  await cache.put(PAGE_URL, response);
}

// Netz zuerst; bei Fehler oder nach NETWORK_TIMEOUT_MS die gespeicherte Fassung
function respondWithPage(event) {
  const network = fetchPage();
  // Auch eine zu späte Antwort noch speichern, damit der nächste Start aktuell ist
  const copy = network.then(response => response.clone());
  event.waitUntil(copy.then(storePage).catch(() => {}));

  const lateCache = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS))
    .then(() => fromCache(PAGE_URL))
    .then(cached => cached || network);

  return Promise.race([network, lateCache]).catch(async (err) => {
    const cached = await fromCache(PAGE_URL);
    if (cached) return cached;
    throw err;
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([PAGE_URL, ...ASSET_URLS].map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = request.url.split(/[?#]/)[0];
  if (request.mode === 'navigate' && (url === PAGE_URL || url === INDEX_URL)) {
    event.respondWith(respondWithPage(event));
  } else if (ASSET_URLS.includes(url)) {
    event.respondWith(fromCache(url).then(cached => cached || fetch(request)));
  }
});
