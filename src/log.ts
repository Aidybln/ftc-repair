import { useEffect, useState } from 'react'
import { PARTS, partOf } from './parts.ts'
import { PROBLEMS } from './problems.ts'
import { getLang, t, TABLES, type Text } from './t.ts'

export type Repair = {
  id: string
  /** Day in the form 2026-12-28. */
  date: string
  problem: string
  /** In English, like `fix`. The page translates both. */
  title: string
  /** The check that fixed the robot. Empty when nothing did. */
  fix: string
  note: string
  /** From the first check to the fix. */
  minutes?: number
}

const KEY = 'ftc-repair-log' // Other sites on the same github.io address share the storage, so the name must be ours.
const FIELDS = ['id', 'date', 'problem', 'title', 'fix', 'note'] as const

/** Takes only well-formed repairs. The file can come from anywhere. */
export function parseLog(text: string): Repair[] {
  const data: unknown = JSON.parse(text)
  if (!Array.isArray(data)) throw new Error('not a list')
  const repairs = data
    .filter((r) => r && typeof r === 'object' && FIELDS.every((f) => typeof r[f] === 'string') && /^\d{4}-\d\d-\d\d$/.test(r.date) && !Number.isNaN(Date.parse(r.date)))
    .map((r) => ({ ...Object.fromEntries(FIELDS.map((f) => [f, r[f]])), ...(r.minutes > 0 && r.minutes <= 180 && { minutes: Math.round(r.minutes) }) }) as Repair)
  if (data.length && !repairs.length) throw new Error('no repairs in it')
  return repairs
}

/** Repairs of another device join ours. The same repair is not added twice. Newest first. */
export const mergeLogs = (ours: Repair[], theirs: Repair[]) =>
  [...new Map([...theirs, ...ours].map((r) => [r.id, r])).values()].sort((a, b) => b.date.localeCompare(a.date))

export const findRepairs = (log: Repair[], query: string) => {
  const words = query.toLowerCase().split(/\s+/)
  return log.filter((r) => words.every((w) => `${r.date} ${showDate(r.date)} ${tr(r.title)} ${tr(r.fix)} ${r.note}`.toLowerCase().includes(w)))
}

const read = () => {
  try {
    return parseLog(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export type Change = (log: Repair[]) => Repair[]

export function useLog() {
  const [log, setLog] = useState(read)
  useEffect(() => {
    const other = (e: StorageEvent) => e.key === KEY && setLog(read())
    addEventListener('storage', other)
    return () => removeEventListener('storage', other)
  }, [])
  /** Starts from what is stored now: another tab may have saved a repair. False when the browser refuses to store: private mode or no space. */
  const save = (change: Change) => {
    const next = change(read())
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      return false
    }
    setLog(next)
    return true
  }
  return { log, save }
}

/** Local day, not UTC: a repair at 1 a.m. in Almaty belongs to that day. */
export const today = (now = new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
/** Chrome does not know the Kazakh months and writes "2026 M12 28", so in Kazakh the date stands in numbers. */
export const showDate = (date: string) => (getLang() === 'kk' ? date.split('-').reverse().join('.') : new Date(`${date}T12:00`).toLocaleDateString(getLang() === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }))

/** A stored English sentence in the language of the page. A log of another version can hold sentences that we do not know. */
export const tr = (text: string) => (Object.hasOwn(TABLES.ru, text) ? t(text as Text) : text)

/** Some checks only find the cause. Then the note of the team says what really helped. */
const finds = (fix: string) => PROBLEMS.some((p) => p.checks.some((c) => c.looks && c.do === fix))
export const helped = (r: Pick<Repair, 'fix'>) => t(finds(r.fix) ? 'This check found it: {fix}' : 'This helped: {fix}', { fix: tr(r.fix) })
/** The reminder on the pages of the problem and of the part. */
export const lastTime = (r: Repair) => [t(finds(r.fix) ? 'Last time this check found it ({date}): {fix}' : 'Last time this helped ({date}): {fix}', { date: showDate(r.date), fix: tr(r.fix) }), r.note].filter(Boolean).join(' ')

const DAYS = 14
/** Below 0: a device with a wrong clock, or one day ahead of us in another time zone. */
const age = (date: string, now: string) => (Date.parse(now) - Date.parse(date)) / 86_400_000

/** What the history says: how often each part broke, what keeps breaking, and how long a repair takes. Plain counting, no AI. */
export function health(log: Repair[], now = today()) {
  type Part = keyof typeof PARTS
  const count = (repairs: Repair[]) => {
    const counts: Partial<Record<Part, number>> = {}
    for (const r of repairs) {
      const part = partOf(r.problem)
      if (part) counts[part] = (counts[part] ?? 0) + 1
    }
    return counts
  }
  const again = Object.entries(count(log.filter((r) => age(r.date, now) <= DAYS && age(r.date, now) >= -1))).filter(([, n]) => n >= 3) as [Part, number][]
  const fixed = log.filter((r) => r.fix)
  const times = fixed.flatMap((r) => r.minutes ?? [])
  return {
    counts: count(log),
    again: again.sort((a, b) => b[1] - a[1]),
    fixed: fixed.length,
    open: log.length - fixed.length,
    minutes: times.length ? Math.round(times.reduce((a, b) => a + b) / times.length) : undefined,
    days: DAYS,
  }
}
