import { type FormEvent, useState } from 'react'
import { ask } from './ask.ts'
import { told } from './Ask.tsx'
import { Gamepad } from './Gamepad.tsx'
import { Hub } from './Hub.tsx'
import { type Change, helped, lastTime, type Repair, today } from './log.ts'
import { onRobot, partOf } from './parts.ts'
import type { Practice } from './practice.ts'
import { type Check, ERASES, lightOf, type Problem, problem, TEST } from './problems.ts'
import { Robot } from './Robot.tsx'
import { go, leave, link } from './route.ts'
import { Lights } from './Start.tsx'
import { t, type Text } from './t.ts'
import { Button, ButtonLink, Evidence, Feedback, Mark, Rows, SourceLink, split, STAGE, Ways } from './ui.tsx'
import { wordsIn } from './words.ts'

type Result = 'no' | 'skipped' | 'done'
const RESULT: Record<Result, Text> = { no: 'did not help', skipped: 'skipped', done: 'done' }

/** Answers survive a reload: a phone in a pocket often drops the page. */
function useWork(id: string) {
  const key = `ftc-repair-now-${id}`
  const [work, setWork] = useState<{ start: number; results: Record<number, Result> }>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) ?? '')
      if (saved.start && saved.results) return saved
    } catch {
      // Nothing saved yet.
    }
    return { start: Date.now(), results: {} }
  })
  const set = (results: Record<number, Result>, start = work.start) => {
    setWork({ start, results })
    try {
      sessionStorage.setItem(key, JSON.stringify({ start, results }))
    } catch {
      // Without storage the answers live until the page closes.
    }
  }
  const clear = () => {
    try {
      sessionStorage.removeItem(key)
    } catch {
      // Nothing was stored.
    }
  }
  return { ...work, set, clear }
}

type Props = { p: Problem; step: number; fixed: boolean; log: Repair[]; save: (change: Change) => boolean; practice: Practice }

export function Guide({ p, step, fixed, log, save, practice }: Props) {
  const { lesson } = practice
  const work = useWork(lesson ? `practice-${p.id}` : p.id)
  const check = p.checks[step - 1]
  /** The first check for those who know the basics. 0: this problem has none. */
  const deep = p.checks.findIndex((c) => c.deep) + 1
  const right = lesson?.problem === p.id
  const answer = (result: Result) => {
    work.set({ ...work.results, [step]: result })
    go('fix', p.id, step + 1)
  }
  const add = (fix: string, note: string) => {
    const minutes = Math.max(1, Math.round((Date.now() - work.start) / 60_000))
    // A page that stayed open overnight says nothing about the repair.
    const done = save((all) => [{ id: `${Date.now()}-${Math.random()}`, date: today(), problem: p.id, title: p.title, fix, note, ...(minutes <= 180 && { minutes }) }, ...all])
    if (done) {
      work.clear()
      leave('log')
    }
    return done
  }
  const before = log.find((r) => r.problem === p.id && r.fix)
  const home = partOf(p.id)

  if (fixed && check) return <Fixed id={p.id} check={check} add={add} finish={work.clear} practice={lesson && practice} />
  const [action, details] = check ? split(t(check.do)) : ['', '']
  // Where to look: ports on the hub or buttons on the gamepad. The first check begins with the robot that shows the fault, so there the drawing stands under the text.
  const drawing = (check?.pad || check?.at) && <Drawing check={check} light={lightOf(p.id)} />
  const picture = (
    // On a phone the text comes first: the picture had pushed it under the buttons.
    <div className={`max-lg:-mx-4.5 lg:-z-1 ${step > 1 ? 'max-lg:order-1' : ''} ${STAGE}`}>
      {drawing && step > 1 ? (
        <div className="px-4.5 pt-6 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pt-5 lg:pr-10 lg:pb-5 lg:pl-[45rem]">{drawing}</div>
      ) : (
        <Robot again show={check?.part ?? (home && onRobot(home))} act={p.id} from={step > 1 ? Infinity : undefined} lamp={lightOf(p.id)} beside={42} className="relative mt-4 h-48 lg:mt-0 lg:h-full" />
      )}
    </div>
  )
  return (
    <div className="px-4.5 pb-12 docked:pb-32 lg:relative lg:z-10 lg:ml-10 lg:w-[38rem] lg:px-0 lg:pt-4">
      <title>{`${t(p.title)} - Solid Green`}</title>
      <a href={home ? link('part', home) : '#/'} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2">
        {t('Back to the robot')}
      </a>
      <h1 className="text-xl leading-snug font-semibold text-soft lg:text-2xl">{t(p.title)}</h1>
      {check ? (
        <>
          {lesson && (!right || step === 1 || work.results[step - 1] === 'no') && (
            <p role="status" className="mt-3 rounded bg-raise px-4 py-3">
              {t(!right ? 'Our robot shows something else. Compare once more.' : step === 1 ? 'Right, this is the fault. Now do the checks to find its cause.' : 'After check {n} the fault is still there. Go on.', { n: step - 1 })}
            </p>
          )}
          <div aria-hidden className="mt-3 flex gap-1.5 lg:mt-5">
            {p.checks.map((c, i) => (
              <span key={c.do} className={`h-2 flex-1 rounded ${i < step ? 'bg-go' : 'bg-line'} ${i && i === deep - 1 ? 'ml-2.5' : ''}`} />
            ))}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-4 text-base leading-snug">
            <span className="font-semibold">{t('Check {n} of {all}', { n: step, all: p.checks.length })}</span>
            {check.deep && <span className="font-semibold text-go">{t('Deeper check')}</span>}
            <Mark of={check} />
          </p>
          {deep > 0 && !lesson && step <= deep && (
            <a href={link('fix', p.id, step < deep ? deep : 1)} className="inline-flex min-h-11 items-center text-base underline underline-offset-4 hover:decoration-2">
              {t(step < deep ? 'I know the basics' : 'Back to the simple checks')}
            </a>
          )}
          {check.laptop && <p className="mt-2 text-base font-semibold text-warn">{t('You need a laptop for this, so do not start it between two matches.')}</p>}
          {check.off && <p className="mt-2 font-semibold text-warn">{t('First turn the robot off and unplug the battery.')}</p>}
          <h2 tabIndex={-1} data-focus className={`mt-3 leading-[1.15] tracking-tight outline-none lg:mt-4 ${action.length > 90 ? 'text-2xl lg:text-[2rem]' : 'text-[1.75rem] max-[24rem]:text-2xl lg:text-[2.5rem]'}`}>
            {action.replaceAll('Wi-Fi', 'Wi\u2060-\u2060Fi')}
          </h2>
          <div className="flex flex-col">
          {picture}
          {details && <p className="mt-3 text-xl leading-normal">{details}</p>}
          {check.test && (
            <ol className="mt-3 list-decimal space-y-1 pl-6">
              {TEST[check.test].map((step) => (
                <li key={step}>{t(step)}</li>
              ))}
            </ol>
          )}
          {check.why && <p className={`mt-3 leading-normal ${details || check.test ? 'text-soft' : 'text-xl'}`}>{t(check.why)}</p>}
          </div>
          {check.erases && (
            <p role="note" className="mt-4 rounded bg-warn px-4 py-3 text-on-warn">
              <strong className="block">{t('Is your program made in Android Studio? This step erases it from the robot.')}</strong>
              {t('Update the app only from Android Studio then. Programs made in Blocks or OnBot Java stay.')} <SourceLink of={ERASES} />
            </p>
          )}
          {before && <p className="mt-4 font-semibold">{lastTime(before)}</p>}
          {check.ways && (
            <div className="mt-5">
              <Ways ways={check.ways} />
            </div>
          )}
          {check.lights && (
            <div className="mt-6">
              <Lights />
            </div>
          )}
          <div className="mt-8 flex flex-wrap gap-2 docked:fixed docked:inset-x-0 docked:bottom-0 docked:z-10 docked:border-t docked:border-line docked:bg-ground docked:px-4.5 docked:pt-2.5 docked:pb-[max(0.625rem,env(safe-area-inset-bottom))] docked:[&>*]:px-1.5 docked:[&>*]:text-base">
            {lesson ? (
              right ? (
                <Button look="main" onClick={() => (check.do === lesson.cause ? go('fix', p.id, step, 'fixed') : answer(check.note ? 'done' : 'no'))} className="docked:flex-1">
                  {t('Do this check on our robot')}
                </Button>
              ) : (
                <ButtonLink href="#/" look="main" className="docked:flex-1">
                  {t('Look at our robot again')}
                </ButtonLink>
              )
            ) : check.note ? (
              <Button look="main" onClick={() => answer('done')} className="docked:flex-1">
                {t('Done, next check')}
              </Button>
            ) : (
              <>
                <ButtonLink href={link('fix', p.id, step, 'fixed')} look="main" className="docked:flex-1">
                  {t('It works now')}
                </ButtonLink>
                <Button onClick={() => answer('no')} className="docked:flex-1">
                  {t('Not yet')}
                </Button>
                <Button look="text" onClick={() => answer('skipped')} className="sm:ml-4">
                  {t('Skip')}
                </Button>
              </>
            )}
          </div>
          {drawing && step === 1 && <div className="mt-8">{drawing}</div>}
          <div className="pt-6 lg:pt-8">
            <Words check={check} />
            <Evidence of={check} />
            <details className="mt-6">
              <summary className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">{t('All checks')}</summary>
              <Checks p={p} step={step} results={work.results} />
            </details>
            <Feedback about={`${p.id}, check ${step}`} className="mt-6" />
          </div>
        </>
      ) : (
        <>
          <NothingHelped p={p} results={work.results} add={add} practice={!!lesson} />
          {picture}
        </>
      )}
    </div>
  )
}

/** What the words of the check mean, for those who meet them for the first time. */
function Words({ check }: { check: Check }) {
  const words = wordsIn(check.do, check.why)
  if (!words.length) return null
  return (
    <dl className="mb-6 space-y-1.5 text-base text-soft">
      {words.map((w) => (
        <div key={w.name}>
          <dt className="inline font-semibold text-ink">{t(w.name)}</dt>
          <dd className="inline">{`: ${t(w.means)}`}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Where to look: buttons on the gamepad or ports on the hub. */
const Drawing = ({ check, light }: { check: Check; light?: Parameters<typeof Hub>[0]['light'] }) => (
  <figure>
    {check.pad ? <Gamepad at={check.pad} className="mx-auto max-h-56 w-full lg:max-h-[60vh]" /> : <Hub at={check.at} light={light} className="mx-auto max-h-64 w-full lg:max-h-[65vh]" />}
    <figcaption className="mt-3 text-base text-soft">
      {t(check.pad ? 'Logitech F310. On other gamepads the buttons are in similar places.' : 'Control Hub from above. Its front side with the USB ports is drawn as if folded up.')}
    </figcaption>
  </figure>
)

const Checks = ({ p, step, results }: { p: Problem; step?: number; results: Record<number, Result> }) => (
  <ol className="mt-2 divide-y divide-line border-y border-line">
    {p.checks.map((c, i) => (
      <li key={c.do}>
        <a href={link('fix', p.id, i + 1)} aria-current={step === i + 1 ? 'step' : undefined} className="block py-3 leading-snug hover:text-go aria-[current]:font-semibold">
          {t(c.do)}
          {results[i + 1] && <span className="text-soft"> ({t(RESULT[results[i + 1]])})</span>}
        </a>
      </li>
    ))}
  </ol>
)

/** The robot works again, so the whole screen is as green as its light. */
function Fixed({ id, check, add, finish, practice }: { id: string; check: Check; add: (fix: string, note: string) => boolean; finish: () => void; practice?: Practice }) {
  const [note, setNote] = useState('')
  const [failed, setFailed] = useState(false)
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setFailed(!add(check.do, note.trim()))
  }
  return (
    <div className="flex flex-col lg:block">
      <form onSubmit={submit} className="contents lg:relative lg:z-10 lg:ml-10 lg:block lg:w-[36rem] lg:pt-8">
        <title>{`${t('Fixed!')} - Solid Green`}</title>
        <h1 tabIndex={-1} data-focus className="order-1 px-4.5 text-[3.25rem] leading-[0.95] tracking-tight outline-none lg:px-0 lg:text-[5.5rem]">
          {t('Fixed!')}
        </h1>
        <div className="order-3 px-4.5 pb-12 lg:px-0">
        <p className="mt-6 text-xl font-semibold">{practice ? t('The cause is found. {fix}', { fix: t(practice.lesson?.cause === check.do ? practice.lesson.was : check.do) }) : helped({ fix: check.do })}</p>
        {practice ? (
          <>
            <p className="mt-4">{t('With your own robot you save here what helped, and the next time the site reminds you of it.')}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {(['next', 'end'] as const).map((then) => (
                <Button
                  key={then}
                  look={then === 'next' ? 'main' : 'text'}
                  onClick={() => {
                    finish()
                    practice[then]()
                    leave()
                  }}
                >
                  {t(then === 'next' ? 'Another fault' : 'End the practice')}
                </Button>
              ))}
            </div>
          </>
        ) : (
        <>
        <label className="mt-8 block">
          <span className="block">{t(check.looks ? 'What was the cause, and what did you do? Next time the site reminds you of it.' : 'A note for the team, for example which cable it was. You can leave it empty.')}</span>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={500} className="mt-2.5 w-full rounded bg-sheet px-4 py-3" />
        </label>
        {failed && <NoStorage />}
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <Button type="submit" look="main">
            {t('Save to the history')}
          </Button>
          <Button
            look="text"
            onClick={() => {
              finish()
              leave()
            }}
          >
            {t('Finish without saving')}
          </Button>
        </div>
        </>
        )}
        <Feedback about={`${id}, fixed`} className="mt-8" />
        </div>
      </form>
      <div className={`order-2 ${STAGE}`}>
        <Robot key="fixed" act="fixed" beside={40} className="relative h-72 lg:h-full" />
      </div>
    </div>
  )
}

const NoStorage = () => (
  <p role="alert" className="mt-3 font-semibold text-bad">
    {t('This browser does not let the site store anything. Turn off private mode and try again.')}
  </p>
)

function NothingHelped({ p, results, add, practice }: { p: Problem; results: Record<number, Result>; add: (fix: string, note: string) => boolean; practice: boolean }) {
  const [copied, setCopied] = useState<'yes' | 'no'>()
  const [failed, setFailed] = useState(false)
  // In the practice the fault is always among the checks, and it does not belong into the history.
  const tried = !practice && Object.values(results).includes('no')
  const all = tried && p.checks.every((_, i) => results[i + 1] && results[i + 1] !== 'skipped')
  // The answers from before go on here, if they had led to this problem.
  const { words, path } = told.path.some(Boolean) && ask(told.words, told.path).possible.some((x) => x.id === p.id) ? told : { words: '', path: [] }
  const report = (say: (text: Text) => string) => [say(p.title), '', say('What we tried:'), ...p.checks.map((c, i) => `- ${say(c.do)} (${say(results[i + 1] ? RESULT[results[i + 1]] : 'not done')})`)].join('\n')
  // The support of REV reads English.
  const english = report((text) => text)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(report(t))
      setCopied('yes')
    } catch {
      setCopied('no')
    }
  }
  return (
    <div>
      <h2 tabIndex={-1} data-focus className="mt-6 text-[1.875rem] leading-tight outline-none lg:text-[2.5rem]">
        {t(all ? 'None of the checks helped' : 'Some checks are still open')}
      </h2>
      <p className="mt-4">{t(all ? 'Then it is probably another fault. Answer a few questions, or open the log file of the robot.' : 'Go back to the ones that you can do, or show the list to a mentor.')}</p>
      {tried && (
        <div className="mt-5 mb-10 flex flex-wrap gap-2">
          <ButtonLink look="main" href={link('ask', words, [...path, `not.${p.id}`].join(','))}>{t(path.length ? 'Show the next cause that fits' : 'Answer a few questions')}</ButtonLink>
          <ButtonLink href={link('box')}>{t('Black box: the log of the robot')}</ButtonLink>
        </div>
      )}
      {tried && <h2 className="text-xl">{t('What you have tried')}</h2>}
      <Checks p={p} results={results} />
      {tried && <p className="mt-4">{t('Show this list to the FTA or CSA, the volunteers who help with robots at an event. After the event, send it to REV support.')}</p>}
      {failed && <NoStorage />}
      {!practice && (
      <div className="mt-5 flex flex-wrap gap-2">
        <Button look={tried ? 'other' : 'main'} onClick={copy}>
          {t(copied === 'yes' ? 'The list is copied' : 'Copy the list')}
        </Button>
        <ButtonLink href={`mailto:support@revrobotics.com?subject=${encodeURIComponent(p.title)}&body=${encodeURIComponent(english)}`}>{t('Write to REV support')}</ButtonLink>
        <Button look="text" onClick={() => setFailed(!add('', ''))}>
          {t('Save as not fixed')}
        </Button>
      </div>
      )}
      <p role="status" className="mt-3 font-semibold text-bad empty:hidden">
        {copied === 'no' && t('The browser does not allow copying. Select the list with your finger and copy it.')}
      </p>
      <Feedback about={`${p.id}, nothing helped`} className="mt-6" />
      <h2 className="mt-10 mb-3 text-xl">{t('Problems that look similar')}</h2>
      <Rows rows={[...(p.related ?? []), ...(p.id === 'other' ? [] : ['other'])].map((id) => ({ href: link('fix', id), text: t(problem(id)!.title) }))} />
    </div>
  )
}
