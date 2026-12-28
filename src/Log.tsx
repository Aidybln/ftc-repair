import { type ChangeEvent, useState } from 'react'
import { type Change, findRepairs, health, mergeLogs, parseLog, type Repair, showDate, today, tr } from './log.ts'
import { onRobot, PARTS } from './parts.ts'
import { Robot } from './Robot.tsx'
import type { PartId } from './robot.ts'
import { link } from './route.ts'
import { t } from './t.ts'
import { Button, STAGE } from './ui.tsx'

/** The button under the keyboard is gone after an answer, so the reader goes on from the heading. */
const toHeading = () => document.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true })

/** The medical card of the robot: what broke, how often, and what helped. */
export function Log({ log, save }: { log: Repair[]; save: (change: Change) => boolean }) {
  const [query, setQuery] = useState('')
  const [message, setMessage] = useState('')
  const [asked, setAsked] = useState('')
  const shown = query.trim() ? findRepairs(log, query.trim()) : log
  const { counts, again, fixed, open, minutes, days } = health(log)
  // Faults of the program belong to no part that you can touch.
  const onParts = Object.fromEntries(Object.entries(counts).filter(([part]) => onRobot(part as keyof typeof PARTS) === part)) as Partial<Record<PartId, number>>

  const exportLog = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(log, null, 1)], { type: 'application/json' }))
    Object.assign(document.createElement('a'), { href: url, download: `robot-history-${today()}.json` }).click()
    setTimeout(() => URL.revokeObjectURL(url), 60_000) // Safari reads the file only after its question to the user.
  }
  const importLog = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    try {
      const theirs = parseLog(await file.text())
      const n = mergeLogs(log, theirs).length - log.length
      setMessage(save((all) => mergeLogs(all, theirs)) ? t('Entries added: {n}.', { n }) : t('This browser does not let the site store anything. Turn off private mode and try again.'))
    } catch {
      setMessage(t('This file is not a robot history. Choose a file that this site saved.'))
    }
    input.value = ''
  }

  return (
    <div className="flex flex-col lg:block">
      <title>{`${t('Robot history')} - Solid Green`}</title>
      <div className="px-4.5 pt-4 pb-14 lg:relative lg:z-10 lg:ml-10 lg:w-[38rem] lg:px-0 lg:pt-6">
        <h1 tabIndex={-1} data-focus className="text-[2.5rem] leading-none tracking-tight outline-none lg:text-6xl">
          {t('Robot history')}
        </h1>
        {log.length ? (
          <>
            <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-soft">
              {[[t('Fixed'), fixed], open ? [t('Not fixed'), open] : [], minutes ? [t('Average time'), t('{n} min', { n: minutes })] : []].map(
                ([name, value]) =>
                  value !== undefined && (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd className="text-4xl font-bold text-ink">{value}</dd>
                    </div>
                  ),
              )}
            </dl>
            {again.map(([part, n]) => (
              <p key={part} role="note" className="mt-6 rounded bg-warn px-5 py-4 text-on-warn">
                <strong className="block text-xl">{t('{part}: broke {n} times in {days} days', { part: t(PARTS[part].name), n, days })}</strong>
                {t('It keeps coming back. Look for the cause before the next match.')}
                <a href={link('part', part)} className="flex min-h-11 w-fit items-center font-semibold underline underline-offset-4">
                  {t('Check this part')}
                </a>
              </p>
            ))}
          </>
        ) : (
          <p className="mt-5 text-xl">{t('Nothing here yet. When a check helps, save it: the site will remember what breaks most and what helped.')}</p>
        )}
        <div className="mt-8 flex flex-wrap items-end gap-2">
          {log.length > 0 && (
            <>
              <label className="w-full">
                <span className="font-semibold">{t('Search the history')}</span>
                <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" className="mt-2 block h-14 w-full rounded border-2 border-edge bg-sheet px-4" />
              </label>
              <Button onClick={exportLog}>{t('Save to a file')}</Button>
            </>
          )}
          <label className="inline-flex min-h-14 cursor-pointer items-center rounded border-2 border-edge px-6 font-semibold hover:border-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-2">
            {t('Open a file')}
            <input type="file" accept="application/json,.json" onChange={importLog} className="sr-only" />
          </label>
        </div>
        <p role="status" className="mt-2 min-h-7 font-semibold">
          {message}
        </p>
        <p className="mb-6 text-base text-soft">{t('The history is stored only on this device. Save it to a file to share it with your team.')}</p>
        {shown.length > 0 ? (
          <ul className="divide-y divide-line border-y border-line">
            {shown.map((r) => (
              <li key={r.id} className="py-5">
                <p className="text-soft">
                  <time dateTime={r.date}>{showDate(r.date)}</time>
                  {r.minutes && <span className="ml-5">{t('{n} min', { n: r.minutes })}</span>}
                </p>
                <a href={link('fix', r.problem)} className="flex min-h-11 items-center text-xl leading-snug font-semibold hover:text-go">
                  {tr(r.title)}
                </a>
                <p>{r.fix ? t('This helped: {fix}', { fix: tr(r.fix) }) : t('Not fixed')}</p>
                {r.note && <p className="mt-1 break-words text-soft">{r.note}</p>}
                {asked === r.id ? (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button
                      autoFocus
                      onClick={() => {
                        save((all) => all.filter((o) => o.id !== r.id))
                        toHeading()
                      }}
                      className="text-bad"
                    >
                      {t('Delete this entry')}
                    </Button>
                    <Button
                      look="text"
                      onClick={() => {
                        setAsked('')
                        toHeading()
                      }}
                    >
                      {t('Keep it')}
                    </Button>
                  </div>
                ) : (
                  <button type="button" onClick={() => setAsked(r.id)} className="min-h-11 cursor-pointer text-soft underline underline-offset-4 hover:text-ink">
                    {t('Delete')}
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          log.length > 0 && <p>{t('Nothing was found.')}</p>
        )}
      </div>
      <div className={`max-lg:-order-1 ${STAGE}`}>
        <Robot counts={onParts} beside={42} className="relative h-64 lg:h-full" />
      </div>
    </div>
  )
}
