import { type DragEvent, useEffect, useRef, useState } from 'react'
import { type Event, KINDS, opened, readLog, shows } from './log-reader.ts'
import { MOVES } from './moves.ts'
import { Robot } from './Robot.tsx'
import { link } from './route.ts'
import { t } from './t.ts'
import { Button, STAGE, toHeading } from './ui.tsx'

/** Made up by us with the messages of the FTC software 12.0, for those who have no log at hand. */
const EXAMPLE = `11-08 15:00:01.000  2471  2855 V Robocol : received command: CMD_INIT_OP_MODE(7) TeleOp Drive
11-08 15:00:06.000  2471  2855 V Robocol : received command: CMD_RUN_OP_MODE(8) TeleOp Drive
11-08 15:00:52.000  2471  2855 W RobotCore: Expansion Hub 2 currently has a battery too low to run motors and servos.
11-08 15:01:09.000  2471  2855 W RobotCore: Expansion Hub 2 is currently unresponsive.
11-08 15:01:31.000  2471  2855 I EventLoopManager: Lost connection while running OpMode: TeleOp Drive
11-08 15:01:44.000  2471  2855 I RobotCore: Attempting to switch to OpMode $Stop$Robot$`

const clock = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`
const day = (at: number) => new Date(at).toISOString().slice(11, 19)
const say = (e: Event) => t(KINDS[e.kind].title, { name: e.name || t('A hub') })

/** The black box: shows a log second by second on the robot. */
export function Box() {
  const [log, setLog] = useState(opened.log)
  const [wrong, setWrong] = useState(false)
  const bad = log?.runs.filter((r) => r.events.length) ?? []
  const [chosen, choose] = useState(opened.log?.chosen ?? 0)
  const run = bad[chosen]
  const length = run ? Math.max(1000, run.end - run.init) : 1
  const [now, setNow] = useState(0)
  // The event that is shown, -1 before the first. Several can have the same time, so the time alone does not name it.
  const [step, setStep] = useState(-1)
  const [playing, play] = useState(false)
  const [picked, setPicked] = useState(0)

  const show = (file: string, text: string, example = false) => {
    const read = readLog(text)
    const fits = /^\d\d-\d\d \d\d:\d\d:\d\d\.\d{3} /m.test(text)
    setWrong(!fits)
    if (!fits) return
    opened.log = { file, example, ...read }
    setLog(opened.log)
    choose(0)
    setNow(0)
    setStep(-1)
    play(read.runs.some((r) => r.events.length))
  }
  const take = async (file?: File) => file && show(file.name, await file.text())

  const since = (e: Event) => e.at - run!.init
  const current = run?.events[step]
  const next = run?.events[step + 1]
  const seen = current && shows(current)
  const running = playing && (now < length || !!next)
  const shown = useRef<Event>(undefined)
  // The clock runs quickly through the time without events, 7 seconds for a whole start. At each event it waits until the robot has shown it.
  useEffect(() => {
    if (!running) return
    const move = current && current !== shown.current ? MOVES[shows(current).act] : undefined
    const goal = next ? next.at - run!.init : length
    const timer = setTimeout(
      () => {
        shown.current = current
        if (next && now >= goal) setStep(step + 1)
        else setNow(Math.min(goal, now + Math.max(50, length / 140)))
      },
      move ? (move.for - (move.begins ?? 0)) * 1000 + 600 : 50,
    )
    return () => clearTimeout(timer)
  }, [running, run, length, current, next, now, step])

  const drop = (event: DragEvent) => {
    event.preventDefault()
    void take(event.dataTransfer.files[0])
  }
  return (
    <div className="flex flex-col lg:block" onDragOver={(e) => e.preventDefault()} onDrop={drop}>
      <title>{`${t('Black box')} - Solid Green`}</title>
      <div className="order-2 px-4.5 pt-4 pb-14 lg:relative lg:z-10 lg:ml-10 lg:w-[38rem] lg:px-0 lg:pt-6">
        <h1 tabIndex={-1} data-focus className="text-[2.5rem] leading-none tracking-tight outline-none lg:text-6xl">
          {t('Black box')}
        </h1>
        {log?.example && <p className="mt-3 font-semibold text-warn">{t('This is an example that we made up.')}</p>}
        {!log && <p className="mt-5 text-xl">{t('Give the site the log file of your robot. It shows second by second what happened, and which checks help.')}</p>}
        {run && (
          <>
            {bad.length > 1 && (
              <label className="mt-5 block">
                <span className="text-soft">{t('Programs in the log: {all}, with faults: {bad}', { all: log!.runs.length, bad: bad.length })}</span>
                <select
                  value={chosen}
                  onChange={(e) => {
                    choose((opened.log!.chosen = +e.target.value))
                    setNow(0)
                    setStep(-1)
                    play(true)
                  }}
                  className="mt-2 h-14 w-full rounded border-2 border-edge bg-sheet px-3 font-semibold"
                >
                  {bad.map((r, i) => (
                    <option key={i} value={i}>
                      {`${day(r.init)}  ${r.name}, ${t('faults: {n}', { n: r.events.length })}`}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div className="mt-4 flex items-center gap-4">
              <Button look="main" onClick={() => {
                  if (!running && now >= length) {
                    setNow(0)
                    setStep(-1)
                  }
                  play(!running)
                }} className="min-w-28">
                {t(running ? 'Pause' : 'Play')}
              </Button>
              <div className="relative grow">
                {run.events.map((e, i) => (
                  <i key={i} aria-hidden className="pointer-events-none absolute top-0 h-3.5 w-1 -translate-x-1/2 rounded bg-warn" style={{ left: `${(since(e) / length) * 100}%` }} />
                ))}
                <input type="range" aria-label={t('Time since INIT')} aria-valuetext={clock(now)} min={0} max={length} step={100} value={now} onChange={(e) => {
                    // The slider moves in steps of 100 ms and stops just before the end, where a dying robot leaves its last message.
                    const to = +e.target.value > length - 100 ? length : +e.target.value
                    play(false)
                    setNow(to)
                    setStep(run.events.findLastIndex((x) => since(x) <= to))
                  }} className="h-11 w-full cursor-pointer accent-go" />
              </div>
              <output className="w-12 text-right text-xl font-bold tabular-nums">{clock(now)}</output>
            </div>
            {/* On a phone the list of events lies under the edge of the screen while the robot plays. */}
            <p className="mt-1 min-h-14 text-xl leading-snug font-semibold lg:hidden">{current ? say(current) : `${run.name}, ${day(run.init)}`}</p>
            <p className="mt-4 font-semibold">{t('Begin with the first event. The later ones can be its consequences.')}</p>
            <Events
              list={run.events}
              from={run.init}
              step={step}
              pick={(e, i) => {
                play(false)
                setNow(since(e))
                setStep(i)
                setPicked(picked + 1)
              }}
            />
            <p className="mt-4 text-base text-soft">{t('The log says what happened. It does not say why: the checks help to find that.')} {t('Nothing at the second when it happened? Then look at the motor, its plug and the loops of the program: the robot does not write these down.')}</p>
          </>
        )}
        {log && !run && !log.between.length && <p className="mt-5 text-xl">{t('We know none of the messages in this log. That does not mean that all is well.')}</p>}
        {log && log.between.length > 0 && (
          <>
            <h2 className="mt-9 text-xl">{t('Outside of the programs')}</h2>
            <Events list={log.between.slice(-6)} />
          </>
        )}
        {wrong && (
          <p role="alert" className="mt-5 font-semibold text-bad">
            {t('This is not a log of a robot. Choose the file robotControllerLog.txt.')}
          </p>
        )}
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
          <label className={`inline-flex min-h-14 cursor-pointer items-center rounded px-6 font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 ${log ? 'border-2 border-edge hover:border-ink' : 'bg-go text-on-go hover:brightness-110'}`}>
            {t(log ? 'Another file' : 'Choose the log file')}
            <input
              type="file"
              accept=".txt,.log,text/plain"
              onChange={(e) => {
                void take(e.target.files?.[0])
                e.target.value = ''
              }}
              className="sr-only"
            />
          </label>
          {!log && (
            <Button look="text" onClick={() => {
                show('example', EXAMPLE, true)
                toHeading()
              }}>
              {t('Show an example')}
            </Button>
          )}
        </div>
        <p className="mt-5 text-base text-soft">{t('Where the file is: join the Wi-Fi of the robot with a laptop and open http://192.168.43.1:8080, then press Manage and Download Logs. The file stays on your device.')}</p>
      </div>
      <div className={`order-1 ${STAGE}`}>
        <Robot show={seen?.part} act={seen?.act} from={seen && MOVES[seen.act].begins} turn={current && step + picked * 1000} beside={42} className="relative h-64 lg:h-full" />
      </div>
    </div>
  )
}

/** Without `from` the events belong to no program and show the time of the day. */
const Events = ({ list, from, step = 0, pick }: { list: Event[]; from?: number; step?: number; pick?: (e: Event, index: number) => void }) => (
  <ol className="mt-3 divide-y divide-line border-y border-line">
    {list.map((e, i) => (
      <li key={`${i} ${e.at}`} className="py-3.5">
        <button
          type="button"
          disabled={!pick}
          onClick={() => pick?.(e, i)}
          className={`flex min-h-11 w-full items-baseline gap-4 text-left text-xl leading-snug font-semibold ${pick ? 'cursor-pointer hover:text-go' : ''} ${!from || i < step ? '' : i === step ? 'text-go' : 'text-soft'}`}
        >
          <span className="tabular-nums">{from ? clock(e.at - from) : day(e.at)}</span>
          <span className="min-w-0 wrap-anywhere">{say(e)}</span>
        </button>
        <p className="flex flex-wrap items-center gap-x-5 text-base">
          <a href={link('fix', shows(e).open)} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {t('Start the checks')}
          </a>
          {e.where && <span>{t('Line of your program: {where}', { where: e.where })}</span>}
          {e.times > 1 && <span className="text-soft">{t('repeated: {n}', { n: e.times })}</span>}
        </p>
        <details className="text-base text-soft">
          <summary className="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-4">{t('Words of the robot')}</summary>
          <p lang="en" className="break-all">
            {e.line}
          </p>
        </details>
      </li>
    ))}
  </ol>
)
