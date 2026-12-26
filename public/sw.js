const CACHE = 'campuseats-v1'
const APP_SHELL = [
    '/',
    '/index.html',
    '/manifest.webmanifest',
    '/favicon.svg',
    '/icons/pwa-192x192.png',
    '/icons/pwa-512x512.png',
    '/icons/maskable-512x512.png',
]

// 1. INSTALL: cache fail statik + fail hashed /assets/... dari index.html
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then(async (cache) => {
            await cache.addAll(APP_SHELL)
            try {
                const res = await fetch('/index.html', { cache: 'no-cache' })
                const html = await res.text()
                const assets = html.match(/\/assets\/[^"'\s>]+/g) ?? []
                await cache.addAll([...new Set(assets)])
            } catch (err) {
                console.warn('[SW] Gagal baca aset dari index.html:', err)
            }
        }),
    )
})

// 2. ACTIVATE: padam cache lama dan terus kawal halaman
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
            )
            .then(() => self.clients.claim()),
    )
})

// 3. FETCH: tapis request dan pilih strategi
self.addEventListener('fetch', (event) => {
    const { request } = event
    if (request.method !== 'GET') return

    const url = new URL(request.url)
    // Abaikan other-origin (Firebase) dan laluan //
    if (url.origin !== self.location.origin) return
    if (url.pathname.startsWith('//')) return

    // Halaman HTML (navigasi): network-first, fallback ke cached index.html
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone()
                    caches.open(CACHE).then((cache) => cache.put(request, copy))
                    return response
                })
                .catch(() => caches.match('/index.html', { ignoreVary: true })),
        )
        return
    }

    // Fail lain (JS, CSS, ikon, gambar): cache-first
    event.respondWith(
        caches.match(request, { ignoreVary: true }).then((cached) => {
            if (cached) return cached
            return fetch(request).then((response) => {
                const copy = response.clone()
                caches.open(CACHE).then((cache) => cache.put(request, copy))
                return response
            })
        }),
    )
})