import { useSyncExternalStore } from 'react'

/** `show` may dress the change of a page, see `flood` in App.tsx. */
export const onRoute = (show: (change: () => void) => void) => (change: () => void) => {
  const moved = () => show(change)
  addEventListener('hashchange', moved)
  return () => removeEventListener('hashchange', moved)
}

/** The address after #, split at slashes: #/fix/servo/2 gives ['fix', 'servo', '2']. The Back button and links work with it. */
export const useRoute = (subscribe: ReturnType<typeof onRoute>) =>
  useSyncExternalStore(subscribe, () => location.hash)
    .replace(/^#?\/?/, '')
    .split('/')
    .map(decode)

const decode = (part: string) => {
  try {
    return decodeURIComponent(part)
  } catch {
    return part
  }
}

export const link = (...parts: (string | number)[]) => `#/${parts.map(encodeURIComponent).join('/')}`
export const go = (...parts: (string | number)[]) => {
  location.hash = link(...parts)
}
/** Like `go`, but the Back button does not return to this page: its form is done. */
export const leave = (...parts: (string | number)[]) => location.replace(link(...parts))
