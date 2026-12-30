import type { PartId } from './robot.ts'
import type { Text } from './t.ts'

/**
 * What the robot writes into its log when something goes wrong. `has` is a quick test, `find` takes the name out of the text after the time and the writer: the first group that fits, '' when it names nothing.
 * Compared with the source of the FTC software 8.0 to 12.0 (LynxModuleWarningManager, OpModeManagerImpl, EventLoopManager and its texts) and checked on 37 logs that teams have attached to public questions (scripts/logs.txt).
 */
export const KINDS = {
  device: { has: ['Unable to find a hardware device'], find: /Unable to find a hardware device with (?:the )?name "([^"]+)"/, title: 'The program asked for "{name}", but the configuration has no such device', part: 'hub', open: 'device-name' },
  error: { has: ['uncaught exception'], find: /User code threw an uncaught exception: (\w+)/, title: 'The program stopped with the error {name}', part: 'hub', open: 'red-error' },
  stuck: { has: ['stuck in'], find: /OpMode (?:'[^']+' )?stuck in (\w+)/, title: 'The program did not answer in {name}(), so the app started again', part: 'hub', open: 'wont-stop' },
  pad: { has: ['synthetic gamepad received'], find: /synthetic gamepad received: id=-2 user=(ONE|TWO)/, title: 'Gamepad {name} was lost or chosen again', part: 'gamepad', open: 'cuts-out' },
  link: { has: ['Lost connection while running'], find: /Lost connection while running op ?mode: (?!\$)(.+)/i, title: 'The robot lost the Driver Station while the program was running', part: 'driver', open: 'drops-out' },
  hub: {
    has: ['Expansion Hub', 'is currently unresponsive', 'was missing at startup', 'responding to commands'],
    find: /((?:REV Robotics USB )?Expansion Hub(?: Portal)?(?: \d+)?)"?(?: \[\w+\])?"? (?:is missing|detached)|unable to open (REV Robotics USB Expansion Hub Portal)|^(.+?) is currently unresponsive|(?:msg="|; |^)([^";]+?) (?:was missing at startup|not currently responding to commands|temporarily stopped responding to commands)/,
    title: 'The app lost the hub "{name}"',
    part: 'expansion',
    open: 'expansion-hub',
  },
  camera: { has: ['ebcam'], find: /"?([Ww]ebcam[^"\][;]*?)"?(?: \[\w+\])?"? (?:is missing|detached|not attached)|[Uu]nable to find webcam "([^"]+)"/, title: 'The camera "{name}" was missing', part: 'camera', open: 'camera' },
  sensor: { has: ['roblem with ', 'I2C device(s)'], find: /problem with "([^"]+)"|(?:msg="|; |^)Problem with "?([^".;]+)|I2C device\(s\) +'([^']+)'/, title: 'The device "{name}" gave no proper answer', part: 'sensor', open: 'sensor' },
  battery: {
    has: ['alerts=', 'attery'],
    find: /alerts=[^)\n]*?Battery()|^(.+?) currently has a battery too low|(?:msg="|; |\. |^)([^";.]+?) (?:temporarily )?reported that the battery (?:is|was) (?:currently )?too low/,
    title: '{name}: too little voltage',
    part: 'battery',
    open: 'brown-out',
  },
  reset: {
    has: ['alerts=', 'complete power loss'],
    find: /alerts=[^)\n]*?Reset()|^(.+?) regained power after a complete power loss\. A user|(?:msg="|; |\. |^)([^";.]+?) reported a temporary complete power loss/,
    title: '{name}: lost its power or started again',
    part: 'switch',
    open: 'power-cut',
  },
  crash: { has: ['FATAL EXCEPTION'], find: /FATAL EXCEPTION()/, title: 'The app on the robot crashed', part: 'hub', open: 'red-error' },
  restart: { has: [], find: /^$/, title: 'The log breaks off in the middle of the program: the app or the hub started again', part: 'switch', open: 'power-cut' },
} satisfies Record<string, { has: string[]; find: RegExp; title: Text; part: PartId; open: string }>

/** `at`: when it was first written, `seen`: when it was last written. */
export type Event = { kind: keyof typeof KINDS; name: string; at: number; seen: number; times: number; line: string; where?: string }
/** One start of a program: from INIT to its end. Times are in milliseconds. */
export type Run = { name: string; init: number; start?: number; end: number; events: Event[] }

/** What the robot on the screen shows for an event: a part, a move from moves.ts and the checks that fit. It must not show more than the log says. */
export function shows({ kind, name }: Pick<Event, 'kind' | 'name'>): { part: PartId; act: string; open: string } {
  const { part, open } = KINDS[kind]
  const [first, second] = [/control.?hub/i.test(name), /expansion.?hub/i.test(name)]
  if (kind === 'battery') return { part, open, act: first ? 'blinking-orange' : second ? 'low-expansion' : 'low' }
  if (kind === 'hub' && first) return { part: 'hub', open: 'blinking-blue', act: 'blinking-blue' }
  // Teams give their hubs names of their own. Then it is not known which one it was.
  if (kind === 'hub' && !second) return { part: 'hub', open, act: 'lost-hub' }
  if (kind === 'reset') return { part, open, act: 'reset' }
  if (kind === 'stuck' || kind === 'crash' || kind === 'restart') return { part, open, act: 'restart' }
  return { part, open, act: open }
}

const LINE = /^(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d)\.(\d{3})\s+\d+\s+\d+ [VDIWEF] /
const HALF_YEAR = 183 * 86_400_000
const STOPPED = '$Stop$Robot$'
const SAME = 10_000 // The robot repeats a message again and again. Within ten seconds it is one event.
/** Here the line of the team's own program that follows says where to look. After a lost link it only says what the program was doing when it was stopped. */
const IN_PROGRAM: Event['kind'][] = ['device', 'error', 'stuck', 'crash']

/** The last log that was read, and the program that the reader has chosen in it. They stay while the reader goes to the checks and back. `example`: we made it up. */
export const opened: { log?: ReturnType<typeof readLog> & { file: string; example: boolean; chosen?: number } } = {}
/** Does the log speak for this problem too? Our own example says nothing about the robot of the reader. */
export const inLog = (problem: string) => !!opened.log && !opened.log.example && [...opened.log.runs.flatMap((r) => r.events), ...opened.log.between].some((e) => shows(e).open === problem)

/** Reads robotControllerLog.txt or driverStationLog.txt. Everything stays on the device. */
export function readLog(text: string): { runs: Run[]; between: Event[] } {
  const runs: Run[] = []
  const between: Event[] = []
  const read = new Set<string>()
  let run: Run | undefined
  let now = 0
  let last: Event | undefined
  let thrown = -Infinity
  let year = 2000 // The lines name no year.
  const close = () => (run = undefined)
  const add = (kind: Event['kind'], whole: string, line: string) => {
    const name = whole.slice(0, 80)
    const list = run?.events ?? between
    const same = list.findLast((e) => e.kind === kind && e.name === name)
    if (same && now - same.seen < SAME) {
      same.times++
      same.seen = now
    } else list.push((last = { kind, name, at: now, seen: now, times: 1, line: line.trim().slice(0, 300) }))
  }
  for (const line of text.split('\n')) {
    if (line.startsWith('--------- beginning of')) {
      if (run && line.includes('main')) add('restart', '', line)
      if (line.includes('main')) close()
      continue
    }
    const m = LINE.exec(line)
    // A warning can have several paragraphs. The later ones have no time of their own, or their text begins right after the name of the writer.
    if (!m && !now) continue
    if (m) {
      // After a restart Android writes what it had in memory once more.
      if (read.has(line)) continue
      read.add(line)
      const time = () => Date.UTC(year, +m[1] - 1, +m[2], +m[3], +m[4], +m[5], +m[6])
      if (now - time() > HALF_YEAR) year++
      // A clock can be set back in the middle of a program. An event never lies before INIT.
      now = run ? Math.max(now, time()) : time()
    }
    // What a team lets its own program print is no message of the FTC software. In a match its lines begin with {number of the match, seconds}.
    const words = m ? (/^(?:RobotCore|HubPowerCycle|DriverStation)\s*: (?:\{[^}]*\} )?(.*)$/.exec(line.slice(m[0].length).trimEnd())?.[1] ?? line) : line.trim()
    if (run) run.end = now
    if (last && !last.where && IN_PROGRAM.includes(last.kind) && now - last.at < 1000 && line.includes('at org.firstinspires.ftc.teamcode')) last.where = /\(([\w$]+\.(?:java|kt):\d+)\)/.exec(line)?.[1]
    const command = line.includes('OP_MODE(') ? /CMD_(?:NOTIFY_)?(INIT|RUN)_OP_MODE\(\d+\) (.+)$/.exec(line.trim()) : line.includes('ing to switch to ') ? /switch to op ?mode (.+)$/i.exec(line.trim()) : null
    if (command) {
      const name = command.at(-1)!.trim()
      if (name === STOPPED) close()
      else if (command[1] === 'RUN' && run?.name === name) run.start ??= now
      else if (run?.name !== name || (run.start && command[1] !== 'RUN' && now - run.start > 2000)) runs.push((run = { name, init: now, end: now, events: [] }))
      continue
    }
    // Newer software writes the kind of the error into the line after the message.
    const error = now - thrown < 1000 ? /: (?:[\w$]+\.)+([A-Z][\w$]*)(?::|$)/.exec(line.trim())?.[1] : undefined
    if (/uncaught exception\s*$/.test(line)) thrown = now
    let found = false
    for (const [kind, k] of Object.entries(KINDS)) {
      if (!k.has.some((h) => line.includes(h))) continue
      const names = k.find.exec(words) ?? k.find.exec(line)
      if (!names) continue
      let name = names.slice(1).find((n) => n !== undefined) ?? ''
      if (kind === 'pad') name = name === 'ONE' ? '1' : '2'
      // Every hub reports a reset when the robot is switched on. Only in a running program it means trouble.
      if (kind === 'reset' && !name && !(run && now - run.init > 3000)) continue
      // Before START somebody chooses the gamepads, and the line stands there too.
      if (kind === 'pad' && !run?.start) continue
      // One warning can speak about several hubs: "Control Hub, Expansion Hub 2 reported that ...".
      const hubs = kind === 'hub' || kind === 'battery' || kind === 'reset' ? name.split(', ') : [name]
      for (const hub of hubs) add(kind as Event['kind'], hub.trim().replace('REV Robotics USB ', ''), line)
      found = true
      if (kind === 'device') break // The same line also names the exception, which says less.
    }
    if (error && !found) add('error', error, line)
    if (error) thrown = -Infinity
  }
  return { runs, between }
}
