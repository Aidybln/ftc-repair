// Questions for everybody whose words do not name the fault clearly. A team that tested the site missed them (FEEDBACK.md).
// No AI here: a table of answers, and a rule that always asks what tells the remaining problems apart best.
import { rank } from './match.ts'
import { problem, PROBLEMS } from './problems.ts'
import { byTerms, halted } from './terms.ts'
import type { Text } from './t.ts'

/** How well an answer fits a problem: 3 typical, 2 usual, 1 possible. A problem that is not named here hardly ever gets this answer. */
type Fits = Partial<Record<string, 1 | 2 | 3>>
export type Question = { id: string; ask: Text; how?: Text; answers: [answer: Text, fits: Fits][] }

const IDS = PROBLEMS.map((p) => p.id).filter((id) => id !== 'other')
const all = (ids: string[], fit: 1 | 2 | 3): Fits => Object.fromEntries(ids.map((id) => [id, fit]))
/** Faults with a light of their own. With all others the hub is green. */
const LIT = ['no-power', 'solid-blue', 'blinking-blue', 'blinking-orange']
const MECHANICS = ['stuck', 'slips', 'falls', 'position', 'short', 'jam', 'leaks']
/** These do not come and go: they are there until somebody repairs them. */
const STAYS = ['no-power', 'no-motors', 'device-name', 'not-in-list', 'wrong-way', 'left-stick', 'solid-blue', 'blinking-blue', 'cannot-connect', 'moves-on-init', 'camera', 'sensor', 'one-motor', 'servo', 'driver-hub', 'red-error', 'expansion-hub', 'versions', 'blinking-orange', ...MECHANICS]

export const QUESTIONS: Question[] = [
  {
    id: 'what',
    ask: 'What is wrong?',
    answers: [
      ['The robot is dark, or a light on it looks strange', { ...all(LIT, 3), 'power-cut': 1, 'expansion-hub': 1 }],
      ['It does not connect, or the connection breaks', { 'cannot-connect': 3, 'drops-out': 3, 'driver-hub': 2, 'solid-blue': 1, 'blinking-blue': 1, static: 1, 'power-cut': 1 }],
      ['It is connected, but it does not drive, gets weak or stops', { 'cuts-out': 3, 'no-motors': 3, 'brown-out': 3, gamepad: 3, 'one-motor': 2, 'expansion-hub': 2, 'left-stick': 2, static: 1, 'red-error': 1, late: 1 }],
      ['It drives, but not as I want', { 'wrong-way': 3, 'drives-alone': 3, late: 3, imu: 2, drifts: 2, 'left-stick': 1, slips: 1, position: 1 }],
      ['An arm, a lift, a servo, the intake or the shooter', { ...all(MECHANICS, 3), servo: 3, 'one-motor': 1 }],
      ['A camera or a sensor', { camera: 3, sensor: 3, imu: 3, drifts: 1 }],
      ['The program: an error, it is missing, or it does something strange', { 'device-name': 3, 'not-in-list': 3, 'red-error': 3, 'moves-on-init': 3, 'wont-stop': 3, versions: 3, drifts: 1, late: 1 }],
    ],
  },
  {
    id: 'stopped',
    ask: 'What stopped, or does not move?',
    how: 'Remember the moment, or watch a video of the match.',
    answers: [
      ['Everything, also the arm and the servos', { ...all(['gamepad', 'brown-out', 'no-motors'], 3), ...all(['red-error', 'drops-out', 'power-cut', 'static', 'blinking-orange', 'cuts-out', 'late', 'expansion-hub'], 2), ...all(['no-power', 'cannot-connect', 'driver-hub', 'solid-blue', 'blinking-blue'], 1) }],
      ['Several motors, the others go on', { 'expansion-hub': 3, gamepad: 2, 'left-stick': 2, ...all(['brown-out', 'power-cut', 'cuts-out'], 1) }],
      ['Only one motor or one wheel', { 'one-motor': 3 }],
      ['The motor turns, but the wheel or arm does not', { slips: 3 }],
      ['Only a servo', { servo: 3, leaks: 2 }],
    ],
  },
  {
    id: 'again',
    ask: 'What made the robot work again?',
    how: 'Ask the drivers what they pressed in that moment.',
    answers: [
      ['Nothing, it came back by itself after some seconds', { 'brown-out': 3, ...all(['expansion-hub', 'power-cut', 'gamepad', 'late', 'drops-out'], 2), ...all(['one-motor', 'cuts-out', 'static', 'blinking-orange'], 1) }],
      ['START and A, or plugging the gamepad in again', { gamepad: 3, 'drives-alone': 2 }],
      ['INIT and START again', { 'red-error': 3, ...all(['cuts-out', 'late', 'drops-out', 'wont-stop'], 1) }],
      ['Turning the robot off and on, or moving a cable', { 'power-cut': 3, static: 3, 'expansion-hub': 2, 'one-motor': 2, 'wont-stop': 2, 'cuts-out': 1, imu: 1, camera: 1, sensor: 1 }],
      ['A pause of some minutes', { 'one-motor': 2, servo: 2, stuck: 1, 'brown-out': 1, 'cuts-out': 1 }],
      ['Another battery', { 'brown-out': 3, 'blinking-orange': 3, 'no-power': 2, 'cuts-out': 1 }],
      ['Nothing, it still does not work', all(STAYS, 3)],
    ],
  },
  {
    id: 'message',
    ask: 'What does the Driver Station say?',
    how: 'Look before you turn the robot off. A message can still stand there after the match.',
    answers: [
      ['The battery is too low, or the voltage is 9 V or less', { 'brown-out': 3, 'blinking-orange': 3 }],
      ['A hub is not responding', { 'expansion-hub': 3, 'blinking-blue': 1, static: 1 }],
      ['Power loss', { 'power-cut': 3 }],
      ['Red text or a window with an error', { 'red-error': 3, 'device-name': 3, versions: 3, camera: 1, sensor: 1, 'wont-stop': 1 }],
      ['It is disconnected from the robot', { 'drops-out': 3, 'cannot-connect': 3, ...all(['power-cut', 'static'], 2), ...all(['solid-blue', 'blinking-blue', 'no-power', 'driver-hub', 'brown-out'], 1) }],
      ['No message, and it is connected', { ...all(['gamepad', 'left-stick', 'one-motor', 'slips', 'wrong-way'], 3), ...all(['late', 'cuts-out', 'brown-out', 'no-motors', 'servo', 'drives-alone', 'imu', 'drifts', 'moves-on-init', 'not-in-list', ...MECHANICS], 2), ...all(['expansion-hub', 'power-cut', 'static'], 1) }],
    ],
  },
  {
    id: 'before',
    ask: 'What happened just before?',
    how: 'Think of the last two or three times. The same moment every time is a strong clue.',
    answers: [
      ['The robot hit or touched something', { 'power-cut': 3, static: 3, ...all(['expansion-hub', 'one-motor'], 2), ...all(['drops-out', 'slips'], 1) }],
      ['It drove fast, turned, pushed or lifted', { 'brown-out': 3, slips: 2, ...all(['drops-out', 'drifts', 'one-motor', 'stuck', 'falls'], 1) }],
      ['Somebody changed the program, the configuration or a cable', { ...all(['device-name', 'not-in-list', 'wrong-way', 'moves-on-init'], 3), ...all(['red-error', 'wont-stop', 'no-motors', 'position'], 2), ...all(['left-stick', 'expansion-hub', 'cannot-connect', 'imu', 'camera', 'sensor'], 1) }],
      ['The Driver Hub was asleep, or a gamepad was unplugged', { gamepad: 3, 'driver-hub': 2, 'drives-alone': 2, 'cannot-connect': 1 }],
      ['A driver pressed one certain button, or the arm or lift started', { 'red-error': 3, 'cuts-out': 2, late: 2, 'brown-out': 1, stuck: 1 }],
    ],
  },
  {
    id: 'light',
    ask: 'Which light is on the Control Hub?',
    how: 'It is on the right side of the hub, above the small button. Watch it for 10 seconds: green with a short blue blink every 5 seconds counts as solid green.',
    answers: [
      ['No light', { 'no-power': 3, 'power-cut': 1 }],
      ['Solid green', all(IDS.filter((id) => !LIT.includes(id)), 3)],
      ['Solid blue', { 'solid-blue': 3, 'power-cut': 1, 'cannot-connect': 1 }],
      ['Blinking blue', { 'blinking-blue': 3 }],
      ['Blinking orange', { 'blinking-orange': 3, 'brown-out': 1 }],
    ],
  },
  {
    id: 'drive',
    ask: 'How does the robot drive now?',
    how: 'Put it on blocks for this test, so that the wheels hang free.',
    answers: [
      ['Not at all', { gamepad: 3, 'no-motors': 3, ...all(['no-power', 'solid-blue', 'blinking-blue', 'cannot-connect'], 2), ...all(['driver-hub', 'expansion-hub', 'cuts-out'], 1) }],
      ['Only with one of the two sticks', { 'left-stick': 3 }],
      ['In a wrong direction', { 'wrong-way': 3, imu: 3 }],
      ['It reacts late', { late: 3 }],
      ['By itself, although nobody touches the sticks', { 'drives-alone': 3, 'wont-stop': 1, 'moves-on-init': 1 }],
      ['Weakly, or one wheel stands still', { 'one-motor': 3, 'brown-out': 2, slips: 1 }],
      ['Well, only autonomous ends in another place every time', { drifts: 3 }],
      ['Well, the fault is somewhere else or comes only now and then', all(['cuts-out', 'brown-out', 'gamepad', 'power-cut', 'static', 'drops-out', 'red-error', 'expansion-hub', 'servo', 'camera', 'sensor', 'one-motor', ...MECHANICS], 1)],
    ],
  },
  {
    id: 'mechanism',
    ask: 'What does the mechanism do?',
    answers: [
      ['It does not move, or it stops halfway', { stuck: 3, servo: 2, 'one-motor': 2, 'expansion-hub': 1 }],
      ['It falls down or does not stay up', { falls: 3 }],
      ['It goes too far, or each time to another place', { position: 3 }],
      ['The motor turns, but the mechanism does not follow', { slips: 3 }],
      ['It shakes or gets hot', { servo: 3, stuck: 1 }],
      ['It has trouble with the balls', { jam: 3, short: 3, leaks: 3 }],
    ],
  },
  {
    id: 'balls',
    ask: 'What do the balls do?',
    answers: [
      ['They get stuck or do not come in', { jam: 3 }],
      ['They fly too short, or differently each time', { short: 3 }],
      ['They slip through too early, or the stopper does not open', { leaks: 3 }],
    ],
  },
  {
    id: 'senses',
    ask: 'What does the robot see or measure wrongly?',
    answers: [
      ['The camera is missing or sees nothing', { camera: 3 }],
      ['A color, distance or touch sensor is wrong', { sensor: 3 }],
      ['The robot does not know where its front is', { imu: 3 }],
      ['Autonomous ends in another place every time', { drifts: 3 }],
    ],
  },
  {
    id: 'program',
    ask: 'What does the program do?',
    answers: [
      ['It shows an error with the name of a device', { 'device-name': 3 }],
      ['It stops with another red error', { 'red-error': 3 }],
      ['It is not in the list', { 'not-in-list': 3 }],
      ['The Driver Station says that an app or a version is too old', { versions: 3 }],
      ['The robot moves as soon as you press INIT', { 'moves-on-init': 3 }],
      ['The robot goes on after STOP', { 'wont-stop': 3 }],
      ['It hangs or reacts late', { late: 3 }],
    ],
  },
  {
    id: 'link',
    ask: 'When does the connection fail?',
    answers: [
      ['It has not worked at all today', { 'cannot-connect': 3, 'solid-blue': 2, 'blinking-blue': 2, 'no-power': 1 }],
      ['It breaks while the robot drives, and comes back', { 'drops-out': 3, 'power-cut': 1, 'brown-out': 1 }],
      ['It breaks when something hits the robot', { 'power-cut': 3, static: 3 }],
      ['The Driver Hub itself turns off or hangs', { 'driver-hub': 3 }],
    ],
  },
]

/** An answer in the address: the question and the number of the answer, 'stopped.0', or 'stopped.x' for "I do not know". 'not.servo': the checks of this problem have not helped. */
export const UNKNOWN = 'x'
export const MOST = 5
/** So sure is sure enough to stop asking. */
const ENOUGH = 0.72
/** Even an answer that does not fit is possible: people remember wrongly. */
const STRAY = 0.04

/** Motors that stop now and then have many causes, the most frequent ones first. The checks of "cuts-out" are for those who cannot answer the questions. */
const CUTS_OUT = ['cuts-out', 'gamepad', 'brown-out', 'expansion-hub', 'one-motor', 'red-error', 'late', 'static', 'power-cut', 'drops-out', 'slips']
/** Then only the moment itself tells the causes apart. */
const MOMENT = ['stopped', 'again', 'message', 'before']

/** How often a problem goes with an answer. One that fits a little leaves room for "I do not know". */
const chance = (q: Question, a: number, id: string) => {
  const sum = q.answers.reduce((s, [, fits]) => s + (fits[id] ?? 0), 0)
  return STRAY + (0.8 * (q.answers[a][1][id] ?? 0)) / Math.max(3, sum)
}
const share = (belief: number[]) => {
  const sum = belief.reduce((a, b) => a + b)
  return belief.map((b) => b / sum)
}
const doubt = (belief: number[]) => -belief.reduce((sum, b) => sum + (b ? b * Math.log2(b) : 0), 0)

/** Where we are after some answers: what is still possible, the best first, and the question that helps most now. */
export function ask(words: string, path: string[]) {
  const without = path.flatMap((step) => (step.startsWith('not.') ? [step.slice(4)] : []))
  const named = [...byTerms(words), ...halted(words)]
  const nowAndThen = byTerms(words).includes('cuts-out')
  const guesses = nowAndThen
    ? CUTS_OUT.map((id, i) => ({ id, score: 1 - i * 0.08 }))
    : named.length
      ? named.map((id) => ({ id, score: 1 }))
      : words
        ? rank(words)
        : without.flatMap((id) => problem(id)?.related ?? []).map((id) => ({ id, score: 1 }))
  // What the words and our AI say before the first question, and a little of everything, because both can be wrong.
  const sum = guesses.reduce((s, g) => s + g.score, 0)
  let belief = share(IDS.map((id) => (without.includes(id) ? 1e-9 : 1) * (0.35 / IDS.length + (sum ? (0.65 * (guesses.find((g) => g.id === id)?.score ?? 0)) / sum : 0))))
  const given: { q: Question; a: number }[] = []
  const asked = new Set<string>()
  for (const step of path) {
    const [id, a] = step.split('.')
    const q = QUESTIONS.find((x) => x.id === id)
    if (!q || asked.has(id)) continue
    asked.add(id)
    if (!a || !q.answers[+a]) continue
    given.push({ q, a: +a })
    belief = share(belief.map((b, i) => b * chance(q, +a, IDS[i])))
  }
  // Who has described the fault does not want to hear "What is wrong?".
  const open = QUESTIONS.filter((q) => !asked.has(q.id) && (nowAndThen ? MOMENT.includes(q.id) : q.id !== 'what' || !guesses.length))
  const now = doubt(belief)
  const gain = (q: Question) =>
    q.answers.reduce((all, _, a) => {
      const after = belief.map((b, i) => b * chance(q, a, IDS[i]))
      return all + after.reduce((x, y) => x + y) * (now - doubt(share(after)))
    }, 0)
  // A look at the light takes a second, for the drive the robot has to stand on blocks. Who has not spoken of the connection may not know when it fails.
  const quick = { light: 1.4, drive: 0.8, link: 0.6 } as Record<string, number>
  const [best] = open.map((q) => ({ q, gain: gain(q) * (quick[q.id] ?? 1) })).sort((x, y) => y.gain - x.gain)
  const next = best?.gain > 0.1 ? best.q : undefined
  const possible = IDS.map((id, i) => ({ id, p: belief[i] })).sort((x, y) => y.p - x.p)
  return {
    next,
    asked: asked.size,
    /** The words can stand for many faults. */
    many: named.length > 0,
    done: !next || asked.size >= MOST || (asked.size > 0 && possible[0].p >= ENOUGH),
    /** What still fits, the best first. */
    possible: possible.filter((x) => x.p >= possible[0].p * 0.12),
    /** The answers that speak for the best one. */
    why: given.filter(({ q, a }) => (q.answers[a][1][possible[0].id] ?? 0) >= 2).map(({ q, a }) => ({ ask: q.ask, answer: q.answers[a][0] })),
  }
}
