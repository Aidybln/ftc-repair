import { useSyncExternalStore } from 'react'

/** 'saved': the site opens without internet. 'new': a newer version is saved and waits for `start`. */
type State = 'saving' | 'saved' | 'new'
let state: State = 'saving'
let next: ServiceWorker | null = null
const readers = new Set<() => void>()
const tell = (to: State) => {
  state = to
  for (const read of readers) read()
}

export const useRelease = () =>
  useSyncExternalStore(
    (read) => {
      readers.add(read)
      return () => readers.delete(read)
    },
    () => state,
  )

/** Starts the new version and loads the page again. */
export const start = () => {
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true })
  next?.postMessage('start')
}

/** Saves the site on the device. */
export async function saveSite() {
  if (!import.meta.env.PROD || !navigator.serviceWorker) return
  // A page must not change in the middle of a repair. But as long as nobody has touched it, a new version takes its place at once.
  let used = false
  for (const event of ['pointerdown', 'keydown', 'wheel']) addEventListener(event, () => (used = true), { once: true, passive: true, capture: true })
  const site = await navigator.serviceWorker.register('./sw.js')
  const look = () => {
    if (site.waiting && site.active) {
      next = site.waiting
      tell('new')
      if (!used) start()
    } else if (site.active) tell('saved')
  }
  const watch = () => site.installing?.addEventListener('statechange', look)
  site.addEventListener('updatefound', watch)
  watch()
  look()
  await navigator.serviceWorker.ready
  look()
}
