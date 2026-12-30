import { Component, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { About } from './About.tsx'
import { All, Deep } from './All.tsx'
import { Box } from './Box.tsx'
import { danger } from './danger.ts'
import { Danger } from './Danger.tsx'
import { Guide } from './Guide.tsx'
import { Log } from './Log.tsx'
import { useLog } from './log.ts'
import { usePractice } from './practice.ts'
import { problem } from './problems.ts'
import { start, useRelease } from './release.ts'
import { flushSync } from 'react-dom'
import { readyRobot } from './robot.ts'
import { leave, link, onRoute, useRoute } from './route.ts'
import { Start } from './Start.tsx'
import { firstLang, LANGS, type Lang, setLang, t, type Text } from './t.ts'
import { toHeading } from './ui.tsx'

const KEY = 'ftc-repair-lang'
/** The pages in the header. On a phone there is no room for the black box, but it has a button on the start page too. */
const PAGES: Record<string, Text> = { box: 'Black box', log: 'History', about: 'About' }
const stored = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

/** The robot works again: its green light floods the whole screen. */
const flood = onRoute((change) => {
  const page = document.documentElement
  if (!location.hash.endsWith('/fixed') || !document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  const lamp = readyRobot()
  const [x, y] = lamp?.canvas.isConnected ? lamp.lamp() : [innerWidth / 2, innerHeight]
  page.style.setProperty('--lamp', `${x}px ${y}px`)
  page.classList.add('flood')
  const flow = document.startViewTransition(() => flushSync(change))
  // A second one that begins meanwhile ends the first: that is no error.
  flow.ready.catch(() => {})
  void flow.finished.finally(() => page.classList.remove('flood'))
})

/** One mistake of ours must not leave a black page between two matches. Another address is a new try. */
class Guard extends Component<{ children: ReactNode }, { broken: string }> {
  state = { broken: '' }
  static getDerivedStateFromError = () => ({ broken: location.hash || '#' })
  render() {
    if (this.state.broken !== (location.hash || '#')) return this.props.children
    return (
      <div className="px-4.5 pt-4 lg:px-10 lg:pt-8">
        <h1 className="text-3xl">{t('This page does not work')}</h1>
        <p className="mt-4 flex flex-wrap gap-x-8">
          <a href="#/" className="inline-flex min-h-11 items-center underline underline-offset-4">
            {t('Back to the robot')}
          </a>
          <button type="button" onClick={() => location.reload()} className="min-h-11 cursor-pointer underline underline-offset-4">
            {t('Load the site again')}
          </button>
        </p>
      </div>
    )
  }
}

export default function App() {
  const [page, id = '', step = '1', end] = useRoute(flood)
  const [lang, change] = useState(() => firstLang([stored() ?? '', ...navigator.languages]))
  setLang(lang) // Before the children are drawn: they read it.
  const { log, save } = useLog()
  const release = useRelease()
  const practice = usePractice()
  const { lesson } = practice
  const p = page === 'fix' ? problem(id) : undefined
  const fixed = !!p?.checks[Math.max(1, Math.trunc(Number(step)) || 1) - 1] && end === 'fixed'
  // Smoke or an injury comes before every search result. "all" in the address: the reader said that it is not about danger.
  const alarm = page === 'danger' ? (id === 'hurt' ? 'hurt' : 'fire') : page === 'find' && step !== 'all' ? danger(id) : undefined

  // The address of the practice can be sent to somebody: it begins at once, on the start page.
  useEffect(() => {
    if (page !== 'practice') return
    practice.start()
    leave()
  }, [page, practice])

  const first = useRef(true)
  useEffect(() => {
    scrollTo(0, 0)
    // The keyboard and the screen reader go on from the heading of the new page. Not at the start: nobody has chosen anything yet.
    if (!first.current) [...document.querySelectorAll<HTMLElement>('[data-focus]')].findLast((e) => e.offsetParent)?.focus({ preventScroll: true })
    first.current = false
  }, [page, id, step, end])
  useLayoutEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('solid-green', fixed)
    document.documentElement.classList.toggle('danger', !!alarm)
    document.documentElement.classList.toggle('news', lesson ? !fixed : release === 'new')
  }, [fixed, alarm, release, lesson])

  const choose = (next: Lang) => {
    change(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // The choice lives until the page closes.
    }
  }

  return (
    <>
      {lesson && !fixed ? (
        <p role="status" className="flex min-h-11 flex-wrap items-center gap-x-5 bg-raise px-4.5 text-base lg:px-10">
          {t('Practice: our robot is broken.')}
          <button
            type="button"
            onClick={() => {
              practice.end()
              leave()
              toHeading()
            }}
            className="min-h-11 cursor-pointer font-semibold underline underline-offset-4"
          >
            {t('End the practice')}
          </button>
        </p>
      ) : release === 'new' && !lesson && (
        <p role="status" className="flex flex-wrap items-center gap-x-5 bg-raise px-4.5 text-base lg:px-10">
          {t('A new version of the site is ready.')}
          <button type="button" onClick={start} className="min-h-11 cursor-pointer font-semibold underline underline-offset-4">
            {t('Open it')}
          </button>
        </p>
      )}
      <header className="flex min-h-16 flex-wrap items-center gap-x-1 px-4.5 max-lg:text-base lg:min-h-22 lg:gap-x-3 lg:px-10">
        <a href="#/" className="mr-auto flex min-h-11 min-w-11 items-center gap-3 text-xl font-bold">
          <svg viewBox="0 0 24 24" className="size-8 shrink-0" aria-hidden>
            <rect width="24" height="24" rx="4" fill="#2a2e34" />
            <circle cx="12" cy="12" r="6" fill="#1fdb74" />
          </svg>
          <span className="max-sm:sr-only">Solid Green</span>
        </a>
        <a href={link('danger', 'fire')} aria-current={alarm && 'page'} className="flex min-h-11 items-center px-3 font-semibold whitespace-nowrap text-bad underline-offset-8 hover:underline aria-[current]:underline max-lg:hidden">
          {t('Smoke, fire or an injury')}
        </a>
        <a href={link('danger', 'fire')} aria-label={t('Smoke, fire or an injury')} aria-current={alarm && 'page'} className="flex min-h-11 items-center rounded border-2 border-bad px-2 font-bold text-bad lg:hidden">
          SOS
        </a>
        {Object.entries(PAGES).map(([to, name]) => (
          <a key={to} href={`#/${to}`} aria-current={page === to ? 'page' : undefined} className={`flex min-h-11 items-center px-1 whitespace-nowrap underline-offset-8 min-[24rem]:px-2 hover:underline aria-[current]:underline lg:px-3 ${to === 'box' ? 'max-lg:hidden' : ''}`}>
            {t(name)}
          </a>
        ))}
        <select aria-label={t('Language')} value={lang} onChange={(e) => choose(e.target.value as Lang)} className="h-11 rounded border-2 border-edge bg-ground px-2 font-semibold max-lg:w-13 max-lg:appearance-none max-lg:text-center lg:ml-1 lg:min-w-20">
          {Object.entries(LANGS).map(([code, name]) => (
            <option key={code} value={code} lang={code}>
              {name}
            </option>
          ))}
        </select>
      </header>
      <main>
        <Guard>
        {alarm ? (
          <Danger kind={alarm} words={page === 'find' ? id : undefined} />
        ) : p ? (
          <Guide key={`${p.id} ${!!lesson}`} p={p} step={Math.max(1, Math.trunc(Number(step)) || 1)} fixed={fixed} log={log} save={save} practice={practice} />
        ) : page === 'log' ? (
          <Log log={log} save={save} />
        ) : page === 'box' ? (
          <Box />
        ) : page === 'all' ? (
          <All />
        ) : page === 'deep' ? (
          <Deep />
        ) : page === 'about' ? (
          <About />
        ) : (
          <Start view={page} id={id} answers={step} log={log} lesson={lesson} />
        )}
        </Guard>
      </main>
    </>
  )
}
