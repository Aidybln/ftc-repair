// Keeps the whole site on the device, so that it opens without internet.
// The build writes the list of files into this file, see vite.config.ts.
const FILES = ["apple-touch-icon.png","assets/Commissioner-Cy67NIJy.woff2","assets/index-BYcSSH9r.js","assets/index-CLDVgE20.css","assets/robot-CQDLtop9.webp","assets/robot-DrOYjlXx.bin","assets/shadow-uEsqNZ5t.webp","favicon.svg","icon-192.png","icon-512.png","icon-mask.png","./","manifest.webmanifest"]
const CACHE = 'ftc-repair-app-38bc01d8a37f'

// A name in assets/ changes with its content. Of the other files the browser may keep an old copy, so ask for a new one.
addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => (file.startsWith('assets/') ? file : new Request(file, { cache: 'reload' }))))))
})

addEventListener('activate', (event) => {
  // Other sites on the same github.io address have their own caches. Only ours may go.
  const clean = async () => {
    for (const name of await caches.keys()) if (name.startsWith('ftc-repair-') && name !== CACHE) await caches.delete(name)
    await clients.claim()
  }
  event.waitUntil(clean())
})

// A new release waits until the reader asks for it (src/release.ts): a page must not change in the middle of a repair.
addEventListener('message', (event) => {
  if (event.data === 'start') skipWaiting()
})

// The saved copy always comes first, also with internet: Wi-Fi at an event can hang for a minute.
addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(registration.scope)) return
  // ignoreVary: a server that answers with "Vary: Origin" would make every saved script and style look like another file.
  const saved = caches.match(request.mode === 'navigate' ? './' : request, { cacheName: CACHE, ignoreSearch: true, ignoreVary: true })
  event.respondWith(saved.then((hit) => hit ?? fetch(request)))
})
