'use strict'
// Only the public application files can enter this cache. Customer data uses POST.
const root = self.registration.scope
const prefix = 'sealtech-roller-public:'
const version = '8'
const bucket = prefix + version
const files = [
  './',
  'logo.svg',
  'harbor.svg',
  'style.css?v=' + version,
  'catalog.js?v=' + version,
  'secure.js?v=' + version,
  'app.js?v=' + version,
  'team.js?v=' + version,
  'images/roller.jpg',
  'images/roller140.jpg',
  'images/roller165.jpg',
].map((path) => new URL(path, root).href)
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(bucket)
      await cache.addAll(
        files.map((item) => new Request(item, { cache: 'reload', credentials: 'omit', redirect: 'error' })),
      )
      await self.skipWaiting()
    })(),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys()
      await Promise.all(
        names.filter((k) => k.startsWith(prefix) && k !== bucket).map((k) => caches.delete(k)),
      )
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || request.headers.has('authorization')) return
  const url = new URL(request.url)
  const isHome =
    request.mode === 'navigate' &&
    (url.href.split('?')[0] === root || url.href.split('?')[0] === root + 'index.html')
  const target = isHome ? root : url.href
  if (!files.includes(target)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(bucket)
      const saved = await cache.match(target)
      if (!isHome && saved) return saved
      if (!saved) return fetch(request)
      const ctrl = new AbortController()
      const timer = setTimeout(() => ctrl.abort(), 4000)
      try {
        const fresh = await fetch(request, { signal: ctrl.signal, cache: 'no-cache' })
        return fresh.ok && !fresh.redirected && fresh.headers.get('content-type')?.includes('text/html')
          ? fresh
          : saved
      } catch {
        return saved
      } finally {
        clearTimeout(timer)
      }
    })(),
  )
})
