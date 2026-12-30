import { type CSSProperties, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LAMPS, MOVES } from './moves.ts'
import { PARTS } from './parts.ts'
import { PART_IDS, type PartId, readyRobot, theRobot, WIRES } from './robot.ts'
import { go, link } from './route.ts'
import { t } from './t.ts'
import { WIDE } from './ui.tsx'

/** Where the name of a part stands: a point on the part, then how far beside it, in pixels. A thin line joins them. */
const NAMES: Record<PartId, [x: number, y: number, z: number, right: number, down: number]> = {
  battery: [10.6, 7.6, 9.6, 96, 30],
  switch: [0, 11.6, 8.6, -205, -52],
  hub: [11, 11.4, -3, 92, -16],
  expansion: [6, 23.6, -8, 104, -22],
  motor: [21.4, 4.8, 14.5, 40, 58],
  servo: [-1.8, 13.4, 5, 70, -60],
  lift: [11.6, 31, -10, 62, -10],
  camera: [7.6, 13.4, 20.4, 60, 96],
  sensor: [0, 13.7, 17.6, 0, 96],
  shooter: [-8, 23, 2, -84, -40],
  intake: [-6.4, 9.8, 23.6, -110, -10],
  driver: [18, 8.6, 41, 58, 34],
  gamepad: [-12, 10, 34, -16, -52],
  frame: [16.7, 7.2, -13, 120, 34],
}
/** The status light on the Control Hub. */
const LAMP = [3.4, 10.5, -6.9] as const
const POINTS = { ...(Object.fromEntries(PART_IDS.map((id) => [id, NAMES[id].slice(0, 3)])) as Record<string, [number, number, number]>), lamp: LAMP }

const joined = (id: PartId) => [...new Set(WIRES.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : [])))]
/** The robot is turned on once, when the site opens on its first page. */
let asleep = true

type Props = {
  /** The part in question. Its wires light up, the rest of the robot fades. */
  show?: PartId
  /** The problem that the robot plays: an id from moves.ts. `from`: after how many seconds of the move to begin. `again`: with a button that plays it once more. */
  act?: string
  from?: number
  again?: boolean
  /** Another number lets the same move begin again. */
  turn?: number
  /** The status light, when it is in question. */
  lamp?: { color: string; blinks: boolean }
  /** How often each part broke. Then the names are not links. */
  counts?: Partial<Record<PartId, number>>
  /** Names lead to the parts, and a tap on the robot too. */
  links?: boolean
  /** On a wide screen the picture lies under the text at the left and under the panel at the right: so many rem wide. */
  beside?: number
  panel?: number
  className?: string
}

export function Robot({ show, act, from, again, turn, lamp, counts, links, beside = 0, panel = 0, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const edge = useRef<SVGPathElement>(null)
  const thin = useRef<SVGPathElement>(null)
  const ends = useRef<SVGPathElement>(null)
  const [robot, setRobot] = useState(readyRobot)
  const [none, setNone] = useState(false)
  const [wakes, setWakes] = useState(asleep && !!links && !show)
  if (wakes && (show || act)) setWakes(false) // The reader has already chosen something: no time for a beginning.

  useEffect(() => {
    if (robot) return
    let gone = false
    theRobot().then(
      (made) => !gone && (made ? setRobot(made) : setNone(true)),
      // Without the picture the names still work. On a phone they stand in a row of their own, so no empty place is left.
      (error) => {
        console.error(error)
        if (!gone) setNone(true)
      },
    )
    return () => {
      gone = true
    }
  }, [robot])

  // Before the browser paints: the robot must not be missing for a moment when the page changes.
  useLayoutEffect(() => {
    if (!robot) return
    const place = box.current!
    const tag = (name: string) => place.querySelector<HTMLElement>(`[data-name=${name}]`)
    const media = matchMedia(WIDE)
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    robot.enter(
      {
        box: place,
        covered: () => (media.matches ? [beside * rem, panel * rem] : [0, 0]),
        narrow: () => !media.matches,
        pick: links ? (id) => (id ? go('part', id) : go()) : undefined,
        hover: (id) => {
          for (const el of place.querySelectorAll('[data-under]')) el.removeAttribute('data-under')
          if (id) tag(id)?.setAttribute('data-under', '')
        },
        placed(places, shines) {
          const { clientWidth, clientHeight: height } = place
          const [left, right] = media.matches ? [beside * rem, panel * rem] : [0, 0]
          const width = clientWidth - right
          const small = width - left <= 560 || height < 400
          const end = panel ? (document.querySelector<HTMLElement>('.sheet')?.offsetHeight ?? 0) - 40 : 0
          place.toggleAttribute('data-small', small)
          const taken: { x: number; y: number; w: number }[] = []
          const button = place.querySelector('button')
          if (button) taken.push({ x: button.offsetLeft + button.offsetWidth / 2, y: button.offsetTop + button.offsetHeight / 2, w: button.offsetWidth })
          // The lamp first: it belongs on the hub, and the names go around it.
          const lampFirst = (name: string) => (name === 'lamp' ? 0 : 1)
          let path: [number, number, number, number] | undefined
          let lines = ''
          let dots = ''
          for (const [name, [x, y]] of Object.entries(places).sort((a, b) => lampFirst(a[0]) - lampFirst(b[0]) || a[1][1] - b[1][1])) {
            const el = tag(name)
            if (!el) continue
            if (name === 'lamp') el.style.opacity = shines ? '1' : '0.25'
            // A name whose part is out of the picture, or has faded behind the text, would hang on nothing.
            else el.style.visibility = 'on' in el.dataset || (x > left + 12 && x < width && y > 0 && y < height) ? '' : 'hidden'
            if (el.style.visibility) continue
            const dot = small && name !== 'lamp' && !('on' in el.dataset)
            const aside = NAMES[name as PartId]?.slice(3)
            const [dx, dy] = name === 'lamp' || dot ? [0, 0] : small ? [0, aside[1] > 0 ? 28 : -30] : aside
            const w = el.offsetWidth
            // On a small picture the name of the part in question stands in the corner: it would cover what the robot shows.
            const corner = small && el.dataset.on === ''
            const at = corner ? { x: left + w / 2 + 12, y: 24, w } : { x: Math.max(left + w / 2, Math.min(width - w / 2, x + dx)), y: y + dy, w }
            if (name !== 'lamp' && !dot && !corner) {
              // Names must not cover each other, however the robot turns: take the nearest free row, on a small picture also at its sides.
              const free = (row: number) => row > 18 && row < height - 18 && !taken.some((t) => Math.abs(t.x - at.x) < (t.w + w) / 2 + 4 && Math.abs(t.y - row) < 38)
              const rows = [0, -1, 1, -2, 2, -3, 3, -4, -5].flatMap((n) => [at.y + n * 38, at.y + n * 38 - 16])
              const home = at.x
              let row: number | undefined
              for (const side of [home, left + w / 2 + 4, width - w / 2 - 4]) {
                at.x = side
                row = rows.find(free)
                if (row !== undefined) break
              }
              if (row === undefined) at.x = home
              at.y = row ?? Math.min(at.y, height - 18)
            }
            if (!dot) taken.push(at)
            el.style.transform = `translate(${at.x}px, ${at.y}px) translate(-50%, -50%)`
            if (!small && name !== 'lamp') {
              lines += `M${x},${y}L${at.x},${at.y}`
              dots += `M${x},${y}h0`
            }
            // A line leads from the name of the part to its text in the panel.
            const to = Math.min(at.y, end)
            if (right && 'on' in el.dataset) path = [at.x + w / 2, at.y, width, to]
          }
          for (const path of [edge, thin]) path.current?.setAttribute('d', lines)
          ends.current?.setAttribute('d', dots)
          return path
        },
      },
      POINTS,
    )
    const lost = () => {
      place.removeAttribute('data-small')
      setRobot(null)
    }
    robot.canvas.addEventListener('lost', lost)
    return () => robot.canvas.removeEventListener('lost', lost)
  }, [robot, links, beside, panel])

  useEffect(() => {
    // Beside the text there is less room to come closer.
    robot?.show(show ?? null, show && joined(show), links && beside ? 1.15 : 1.35)
  }, [robot, show, links, beside])
  useEffect(() => {
    robot?.shine(lamp)
  }, [robot, lamp])
  useEffect(() => {
    if (!wakes) return
    const awake = () => setWakes(false)
    if (robot) {
      asleep = false
      robot.play('boot', undefined, undefined, awake)
    }
    // Whoever is in a hurry does not have to watch it, also while it is still loading.
    for (const type of ['pointerdown', 'keydown'] as const) addEventListener(type, awake)
    return () => {
      for (const type of ['pointerdown', 'keydown'] as const) removeEventListener(type, awake)
    }
  }, [robot, wakes])
  useEffect(() => {
    asleep &&= wakes
    if (!wakes) robot?.play(act, from, turn)
  }, [robot, act, from, turn, wakes])

  return (
    <div ref={box} data-wakes={wakes || undefined} className={`overflow-hidden ${none ? 'max-lg:hidden' : ''} ${className}`}>
      {robot && (
        <svg aria-hidden className="lines pointer-events-none absolute inset-0 size-full fill-none stroke-soft">
          {/* A dark edge, so that a line can be followed over a bright part. */}
          <path ref={edge} strokeWidth="4" className="stroke-ground" />
          <path ref={thin} strokeWidth="1.25" className="stroke-ink" />
          <path ref={ends} strokeWidth="6" strokeLinecap="round" />
        </svg>
      )}
      <nav aria-label={t('Parts of the robot')} style={{ '--beside': `${beside || 1}rem`, '--panel': `${panel ? panel + 4 : 1}rem` } as CSSProperties}
        className={robot ? '' : `late relative flex-wrap gap-2 p-4 lg:flex lg:pl-(--beside) lg:pr-(--panel) [&_.tag]:static [&_.tag]:transform-none! ${links ? 'hidden' : 'flex'}`}>
        {PART_IDS.map((id, i) => {
          const name = t(PARTS[id].name)
          // Hidden until the first picture has given it its place: otherwise it would flash in the corner.
          const tag = { 'data-name': id, className: 'tag', style: { '--i': i, visibility: robot ? 'hidden' : undefined } as CSSProperties }
          if (counts) return counts[id] ? <span key={id} {...tag} data-on="count">{`${name}: ${counts[id]}`}</span> : null
          if (links)
            return (
              <a key={id} {...tag} data-on={id === show ? '' : undefined} aria-current={id === show || undefined} href={link('part', id)} onPointerEnter={() => robot?.point(id)} onPointerLeave={() => robot?.point(null)}>
                {name}
              </a>
            )
          return id === show ? <span key={id} {...tag} data-on="">{name}</span> : null
        })}
      </nav>
      {robot && again && act && Object.hasOwn(MOVES, act) && (
        <button
          type="button"
          onClick={() => robot.again(act)}
          style={{ '--panel': `${panel}rem` } as CSSProperties}
          className="absolute right-3 bottom-3 flex size-11 cursor-pointer items-center justify-center gap-2.5 rounded bg-raise text-base font-semibold hover:bg-line lg:right-[calc(var(--panel)+2.5rem)] lg:bottom-8 xl:w-auto xl:px-4"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-[2.5]">
            <path d="M5 7.5a8.5 8.5 0 1 1-1.4 6.2M5 2.5v5.2h5.2" />
          </svg>
          <span className="max-xl:sr-only">{t('Show the fault')}</span>
        </button>
      )}
      {robot && lamp && <i data-name="lamp" className="absolute top-0 left-0 size-7 rounded-full border-4 border-ink" style={{ background: LAMPS[lamp.color] ?? '#3f444b' }} />}
    </div>
  )
}
