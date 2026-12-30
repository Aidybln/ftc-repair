import { type FormEvent, type ReactNode, useEffect, useState } from 'react'
import { Found } from './All.tsx'
import { ask } from './ask.ts'
import { heading, Questions, told } from './Ask.tsx'
import { danger } from './danger.ts'
import { findChecks } from './find.ts'
import { Hub } from './Hub.tsx'
import { lastTime, type Repair } from './log.ts'
import { inLog } from './log-reader.ts'
import { rank } from './match.ts'
import { onRobot, PARTS, partOf } from './parts.ts'
import type { Practice } from './practice.ts'
import { lightOf, LIGHTS, problem } from './problems.ts'
import { Robot } from './Robot.tsx'
import { PART_IDS, readyRobot, theRobot } from './robot.ts'
import { go, link } from './route.ts'
import { t, type Text } from './t.ts'
import { byTerms, halted } from './terms.ts'
import { Bulb, Button, ButtonLink, Evidence, Rows, STAGE, useMedia, Ways, WIDE } from './ui.tsx'

/** Under this the first guess of the AI was right in only half of the test questions, over it in nine of ten (npm run ai). So it says that it is not sure. */
const SURE = 0.7

/** The start page. The robot stays in place, and what the user picked opens beside it: a part, a light or an answer of the AI. */
export function Start({ view, id, answers, log, lesson }: { view: string; id: string; answers: string; log: Repair[]; lesson: Practice['lesson'] }) {
  const part = view === 'part' && Object.hasOwn(PARTS, id) ? (id as keyof typeof PARTS) : undefined
  const chosen = view === 'light' ? LIGHTS.find((l) => l.id === id) : undefined
  const query = view === 'find' ? id : ''
  // Some words name the fault by themselves. They come before the guess of the AI, and the page says that it was the words.
  const named = byTerms(query)
  // "It does not move after INIT" sounds to our AI like the opposite.
  const ranked = query ? rank(query).filter((m) => !named.includes(m.id) && !(named.includes('no-motors') && m.id === 'moves-on-init')).slice(0, 3 - named.length) : []
  const found = named.length && !(ranked[0]?.score >= SURE) ? [] : ranked
  // Words that do not name one fault: then the site asks, instead of guessing.
  const path = view === 'ask' ? answers.split(',').filter((step) => step.includes('.')) : []
  const talk = view === 'ask' ? ask(id, path) : query && (named.includes('cuts-out') || halted(query).length || (!named.length && !(ranked[0]?.score >= SURE))) ? ask(query, []) : undefined
  useEffect(() => {
    if (talk) Object.assign(told, { words: id, path })
  })
  const guesses: Text | undefined = !found.length ? undefined : found[0].score < SURE ? 'Cone 160K is not sure' : found.length > 1 ? 'Cone 160K thinks it is one of these' : 'Cone 160K thinks it is this'
  // Few words, or an AI that is not sure: somebody may look for a word and not for a fault.
  const inChecks = query && (query.trim().split(/\s+/).length < 4 || !(found[0]?.score >= SURE)) ? findChecks(query).filter((c) => !named.includes(c.problem.id) && !found.some((m) => m.id === c.problem.id)).slice(0, 5) : []
  const open = !!(part || chosen || query || talk)
  const beside = open ? 'hidden' : ''
  const wide = useMedia(WIDE)

  // The AI listens while the user writes. As soon as it is sure, the robot shows the fault.
  const [asked, setAsked] = useState(query)
  const [words, setWords] = useState(query)
  if (asked !== query) {
    setAsked(query)
    setWords(query)
  }
  const [heard, setHeard] = useState('')
  useEffect(() => {
    const pause = setTimeout(() => setHeard(words), 150)
    return () => clearTimeout(pause)
  }, [words])
  // Smoke or a caught hand comes before every guess: the robot goes dark, and only the way to the red page is left.
  const alarm = open ? undefined : danger(heard)
  const word = !open && !alarm ? byTerms(heard)[0] : undefined
  const guess = !open && !alarm && heard.trim() && !halted(heard).length ? rank(heard)[0] : undefined
  const fault = talk ? (talk.possible[0].p > 0.3 ? talk.possible[0].id : undefined) : open ? (named[0] ?? found[0]?.id) : (word ?? (guess && guess.score >= SURE ? guess.id : undefined))
  const light = chosen ?? (fault ? lightOf(fault) : undefined)
  // In the practice the robot stays broken in the same way, whatever the reader thinks of.
  const act = alarm ? 'off' : lesson ? lesson.problem : light ? light.fault : fault
  const home = fault ? partOf(fault) : undefined
  // A fault of the program shows on the part that its first check names, most often on the screen of the Driver Hub.
  const shown = alarm ? 'switch' : chosen ? 'hub' : part ? onRobot(part) : home === 'program' ? problem(fault!)!.checks[0].part : fault ? (home ?? 'hub') : undefined

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && go()
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [open])

  const search = <Search words={words} write={setWords} />
  return (
    <div className="flex flex-col lg:block">
      <div className="contents lg:relative lg:z-10 lg:ml-10 lg:flex lg:w-[29rem] lg:flex-col lg:gap-5 lg:pb-2">
        <div className={`px-4.5 pt-1 lg:px-0 lg:pt-5 ${beside}`}>
          <h1 tabIndex={-1} data-focus className="text-[2.5rem] leading-none tracking-tight outline-none lg:text-6xl">
            {t('What broke?')}
          </h1>
          {lesson ? (
            <p className="mt-2 text-lg text-soft lg:mt-3">{t('Watch our robot. Then tap the part, write what you see, or choose the light.')} <Seen problem={lesson.problem} /></p>
          ) : (
            <p className="mt-2 text-lg text-soft lg:mt-3">
              {t('Tap a part of the robot.')} <span className="max-lg:hidden">{t('You can also turn it.')}</span>{' '}
              <a href={link('practice')} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
                {t('No robot at hand? Practise on ours.')}
              </a>
              {/* Not on a laptop: there the page would get a scroll bar. */}
              <span className="mt-1 block text-base lg:hidden">{t('Open this page once at home. At the event it opens without internet.')}</span>
            </p>
          )}
        </div>
        {!open && (
          <div className="order-3 px-4.5 pt-4 lg:px-0 lg:pt-0">
            {search}
            <div aria-live="polite" className="mt-1 flex min-h-11 flex-wrap items-center gap-x-5 text-base leading-snug">
              {alarm ? (
                <a href={link('find', heard.trim())} className="py-2 text-2xl font-bold text-bad underline underline-offset-4">
                  {t(alarm === 'fire' ? 'Stop. Move away from the robot.' : 'Stop. Turn the robot off.')}
                </a>
              ) : fault && word !== 'cuts-out' ? (
                <a href={answer(fault).href} className="py-2 text-lg font-semibold text-go underline underline-offset-4">
                  <span className="mr-1.5 inline-block font-normal text-ink">{t(word ? 'Found by your words:' : 'A guess of our AI:')} </span>
                  {answer(fault).text}
                </a>
              ) : heard.trim().includes(' ') ? (
                <a href={link('ask', heard.trim())} className="py-2 text-lg font-semibold underline underline-offset-4">
                  {t('Not clear yet: answer a few questions')}
                </a>
              ) : (
                !words &&
                EXAMPLES.map((example) => (
                  <button key={example} type="button" onClick={() => {
                      setWords(t(example))
                      if (!wide) scrollTo({ top: 0, behavior: 'smooth' })
                    }} className="min-h-11 cursor-pointer text-soft underline decoration-line underline-offset-4 hover:text-ink">
                    {t(example)}
                  </button>
                ))
              )}
            </div>
          </div>
        )}
        <section className={`order-4 px-4.5 pt-5 lg:p-0 ${beside}`}>
          {!lesson && (
            <ButtonLink href={link('box')} className="mb-7 w-full lg:mb-5">
              {t('Black box: the log of the robot')}
            </ButtonLink>
          )}
          <Lights now={chosen?.id} top="h2" />
        </section>
        <section className={`order-5 px-4.5 pt-7 pb-10 lg:p-0 ${beside}`}>
          <Rows
            pairs
            rows={[
              { href: link('part', 'program'), text: t('A problem in the program') },
              { href: link('deep'), text: t('Deeper checks') },
              { href: link('all'), text: t('All problems') },
              { href: link('ask'), text: t('I do not know what it is') },
            ]}
          />
        </section>
      </div>

      <div className="order-2">
        <div className={STAGE}>
          <Robot links again={!alarm} show={shown} act={act} lamp={light} beside={open ? 0 : 31} panel={open ? 28 : 0} className={`relative lg:h-full ${open ? 'h-64' : 'h-[17.5rem] max-h-[70dvh] sm:h-[31rem] lg:max-h-none'}`} />
        </div>
        {!wide && !open && (
          <ul aria-label={t('Parts of the robot')} className="flex gap-2 overflow-x-auto px-4.5 py-1 [scrollbar-width:none]">
            {PART_IDS.map((id) => (
              <li key={id}>
                <a href={link('part', id)} className="flex min-h-11 items-center rounded bg-raise px-3.5 text-base font-semibold whitespace-nowrap">
                  {t(PARTS[id].name)}
                </a>
              </li>
            ))}
          </ul>
        )}
        {part && (
          <Sheet key={part} title={t(PARTS[part].name)}>
            <PartInfo id={part} log={log} rest={act} />
          </Sheet>
        )}
        {chosen && (
          <Sheet key={chosen.id} title={t(chosen.name)} icon={<Bulb light={chosen} className="size-10" />}>
            <p className="mt-4 mb-5">{t(chosen.means)}</p>
            <Ways ways={[...(chosen.fault ? [['Start the checks', `fix/${chosen.fault}`] as [Text, string]] : []), ...chosen.ways]} />
            <div className="mt-6">
              <Evidence of={chosen} />
            </div>
            <div className="mt-8">
              <Lights now={chosen.id} />
            </div>
          </Sheet>
        )}
        {talk && (
          <Sheet key={`${id} ${answers}`} title={heading(talk)}>
            <Questions talk={talk} words={id} path={path} />
            {inChecks.length > 0 && (
              <>
                <h3 className="mt-8 mb-2 text-lg text-soft">{t('These words stand in the checks')}</h3>
                <Found checks={inChecks} rest={act} />
              </>
            )}
            <div className="mt-8">{search}</div>
          </Sheet>
        )}
        {query && !talk && (
          <Sheet key={query} title={t(named.length ? 'Found by your words' : (guesses ?? (inChecks.length ? 'These words stand in the checks' : 'Nothing in our list is close to these words')))}>
            {named.length > 0 && (
              <div className="mt-5">
                <Rows rest={act} rows={named.map(answer)} />
                {guesses && <h3 className="mt-8 text-lg text-soft">{t(guesses)}</h3>}
              </div>
            )}
            {(found.length > 0 || !(inChecks.length || named.length)) && <p className="mt-3 text-soft">{t(found.length ? 'Cone 160K is our own AI. It guesses from your words, it does not diagnose.' : 'Try other words, or go through the general checks.')}</p>}
            <div className="mt-5">
              {found.length > 0 && <Rows rest={act} rows={found.map((m) => answer(m.id))} />}
              {(found.length > 0 || named.length > 0) && inChecks.length > 0 && <h3 className="mt-8 mb-2 text-lg text-soft">{t('These words stand in the checks')}</h3>}
              {inChecks.length > 0 && <Found checks={inChecks} rest={act} />}
              <div className="-mt-px">
                <Rows
                  rows={[
                    { href: link('ask', query), text: t('None of these: answer a few questions'), strong: false },
                    { href: link('all'), text: t('All problems'), strong: false },
                  ]}
                />
              </div>
            </div>
            <div className="mt-8">{search}</div>
          </Sheet>
        )}
      </div>
    </div>
  )
}

/** What the robot shows in the practice, in words: for a screen reader, and for everybody where the 3D picture is missing. */
function Seen({ problem: id }: { problem: string }) {
  const [none, setNone] = useState(false)
  useEffect(() => void theRobot().then((robot) => setNone(!robot), () => setNone(true)), [])
  return <span className={none ? 'font-semibold text-ink' : 'sr-only'}>{t(problem(id)!.title)}.</span>
}

/** What a user can write. The robot shows each of these faults. */
const EXAMPLES: Text[] = ['the stopper shakes', 'a wheel turns backwards', 'the robot loses connection']

/** What the AI names is a problem or a color of the light. */
const answer = (id: string) => {
  const light = LIGHTS.find((l) => id === `light/${l.id}`)
  return light ? { href: link('light', light.id), text: t(light.name), act: light.fault } : { href: link('fix', id), text: t(problem(id)!.title), act: id, note: inLog(id) ? t('The log of the robot speaks for this too.') : undefined }
}

const Sheet = ({ title, icon, children }: { title: string; icon?: ReactNode; children: ReactNode }) => (
  <section className="relative bg-sheet px-4.5 pt-6 pb-10 sheet lg:fixed lg:top-(--top) lg:right-8 lg:z-10 lg:max-h-[calc(100dvh-var(--top)-2rem)] lg:w-[26rem] lg:overflow-y-auto lg:rounded lg:px-8 lg:py-8">
    <title>{`${title} - Solid Green`}</title>
    <a href="#/" aria-label={t('Close')} className="absolute top-3 right-3 grid size-12 place-items-center rounded text-4xl leading-none hover:bg-raise">
      ×
    </a>
    <h2 tabIndex={-1} data-focus className={`mr-12 flex items-center gap-4 leading-tight outline-none ${icon ? 'text-2xl max-[22rem]:text-xl' : 'text-[1.75rem] lg:text-[2rem]'}`}>
      {icon}
      {title}
    </h2>
    {children}
  </section>
)

function PartInfo({ id, log, rest }: { id: keyof typeof PARTS; log: Repair[]; rest?: string }) {
  const part = PARTS[id]
  const repairs = log.filter((r) => partOf(r.problem) === id)
  const helped = repairs.find((r) => r.fix)
  return (
    <>
      <p className="mt-4">{t(part.does)}</p>
      {repairs.length > 0 && (
        <p className="mt-4 font-semibold">
          {t('Entries about this in your history: {n}.', { n: repairs.length })} {helped && lastTime(helped)}
        </p>
      )}
      <h3 className="mt-7 mb-2 text-lg text-soft">{t('What happened?')}</h3>
      <Rows rest={rest} rows={part.problems.map((p) => ({ href: link('fix', p), text: t(problem(p)!.title), act: p }))} />
      {id === 'hub' && (
        <div className="mt-8">
          <Lights />
        </div>
      )}
      {part.stops.length > 0 && <p className="mt-7">{t('If this fails, these stop working: {parts}.', { parts: part.stops.map((s) => t(PARTS[s].name)).join(', ') })}</p>}
      {part.at && (
        <>
          <h3 className="mt-8 mb-3 text-lg">{t('Where it plugs into the hub')}</h3>
          <Hub at={part.at} className="w-full" />
        </>
      )}
    </>
  )
}

/** The question about the status light, with a link for every color. */
export const Lights = ({ now, top: Top = 'h3' }: { now?: string; top?: 'h2' | 'h3' }) => (
  <div className="@container">
    <Top className="text-xl">{t('Which light is on the Control Hub?')}</Top>
    <p className="mt-1 text-base text-soft">{t('It is on the right side of the hub, above the small button.')}</p>
    <ul className="mt-2 grid grid-cols-[repeat(auto-fill,minmax(10.4rem,1fr))] gap-x-3 @min-[26rem]:grid-cols-[repeat(auto-fill,minmax(12.4rem,1fr))]">
      {LIGHTS.map((l) => (
        <li key={l.id}>
          <a
            href={link('light', l.id)}
            aria-current={l.id === now || undefined}
            onPointerEnter={() => readyRobot()?.shine(l)}
            onPointerLeave={() => readyRobot()?.shine(LIGHTS.find((x) => x.id === now))}
            className="flex min-h-12 items-center gap-2.5 text-base leading-tight hover:text-go aria-[current]:font-bold @min-[26rem]:gap-3 @min-[26rem]:text-lg @min-[26rem]:leading-tight"
          >
            <Bulb light={l} className="size-8" />
            {t(l.name)}
          </a>
        </li>
      ))}
    </ul>
  </div>
)

function Search({ words, write }: { words: string; write: (words: string) => void }) {
  const find = (event: FormEvent) => {
    event.preventDefault()
    if (words.trim()) go('find', words.trim())
  }
  return (
    <form onSubmit={find}>
      <label htmlFor="words" className="font-semibold">
        {t('Or describe it in your own words')}
      </label>
      <div className="mt-2 flex gap-2">
        <input id="words" value={words} onChange={(e) => write(e.target.value)} enterKeyHint="search" autoComplete="off" className="h-14 w-full min-w-0 rounded border-2 border-edge bg-sheet px-4" />
        <Button type="submit" look="main">
          {t('Find')}
        </Button>
      </div>
    </form>
  )
}
