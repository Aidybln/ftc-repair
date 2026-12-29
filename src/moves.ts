import type { PartId } from './robot.ts'

/** Colours of the status light on a hub. */
export const LAMPS: Record<string, string> = { green: '#1fdb74', blue: '#3b84ff', orange: '#ff9315', yellow: '#ffe94a', magenta: '#ff45e0' }

/** The robot at rest. Everything is a number, so that one pose can flow into the next. */
export const REST = {
  /** Wheels in turns a second: front left, front right, rear left, rear right, as the viewer sees them. */
  w1: 0,
  w2: 0,
  w3: 0,
  w4: 0,
  /** Speed over the field in cm a second, to the right and towards the viewer, and turning in radians a second. */
  goX: 0,
  goZ: 0,
  turn: 0,
  /** The arm of the stopper: 0 closes the way to the flywheel, 1 is open. */
  gate: 0,
  /** Flywheel of the shooter and rollers of the intake, in turns a second. */
  fly: 0,
  take: 0,
  /** How far the balls have moved on: at 1 the first one has been shot and the next one lies in its place, so 1 looks like 0. */
  balls: 0,
  /** 0: a ball flies away. 1: it falls down in front of the robot. */
  weak: 0,
  /** The ball in the intake has moved on alone, as a part of its way. */
  stuck: 0,
  /** 0 up, 1 down. */
  lift: 0,
  /** The main switch: 1 is on. */
  press: 1,
  /** Sticks of the gamepad from -1 to 1: the left one to the right and up, then the right one. */
  lx: 0,
  ly: 0,
  rx: 0,
  ry: 0,
  /** The camera looks aside, in radians. */
  look: 0,
  /** The whole robot: moved in cm, turned, nodding and leaning in radians. */
  x: 0,
  y: 0,
  z: 0,
  yaw: 0,
  nod: 0,
  lean: 0,
  /** How bright the light on the robot is. */
  power: 1,
  /** In cm: how far the light has spread from the hub, the current from the battery, the Wi-Fi from the Driver Hub and a discharge from the corner of the frame. */
  wave: 999,
  charge: 999,
  link: 999,
  spark: 0,
  /** Status lights of the Control Hub and of the Expansion Hub: 0 off, 1 on. */
  led: 1,
  led2: 1,
  /** The screen of the Driver Hub. It is red when it has lost the robot or the program has stopped with an error. */
  alarm: 0,
  /** Somebody presses INIT, START or STOP on it. */
  tap: 0,
  /** 0: it is dark. */
  screen: 1,
  /** 0: the last program is missing from its list. */
  row: 1,
  /** The voltage of the battery on it, from 0 to 1. */
  volt: 1,
  /** The text on it is a red error. */
  words: 0,
  /** The camera comes close to it. */
  near: 0,
  /** A line at the height where the lift shall stop. */
  goal: 0,
  /** How red the parts at fault are. */
  fault: 0,
}
export type Pose = Partial<typeof REST>
/** Places, not amounts: they follow a move at once and do not flow. */
export const PLACES: readonly string[] = ['wave', 'charge', 'link', 'spark', 'balls', 'weak']
/** `since`: seconds into the move. */
type Light = { color: string; blinks: boolean; since?: number }
export type Move = {
  /** Seconds. Nothing on the screen moves for longer than five seconds by itself. Only a status light goes on blinking: its rhythm is what the reader has to compare. */
  for: number
  at: (s: number) => Pose
  /** When the fault itself begins. The black box skips what comes before: its event has already happened. */
  begins?: number
  /** The robot stays as it is at the end: this fault is a state. The others end where they began. */
  stays?: boolean
  /** What is at fault and turns red: parts, or joints of scripts/robot.py. */
  bad?: (PartId | number)[]
  /** The status light for as long as the robot is like this, `light2` that of the Expansion Hub when it is another one. `lamp`: both, at every time. Without them the lights are those of healthy hubs. */
  light?: Light
  light2?: Light
  lamp?: (s: number) => string
  /** The camera stays close to the part in question. Otherwise it shows the whole robot and what the drivers hold: they belong to the story. */
  close?: true
}

const ramp = (s: number, from: number, to: number) => {
  const t = Math.min(1, Math.max(0, (s - from) / (to - from)))
  return t * t * (3 - 2 * t)
}
/** 0, then 1 between two times, then 0 again. */
const between = (s: number, from: number, to: number, soft = 0.2) => ramp(s, from, from + soft) - ramp(s, to - soft, to)
/** Mecanum wheels: how they turn says where the robot goes. The robot looks at the viewer. */
const roll = (w1: number, w2: number, w3: number, w4: number) => ({ w1, w2, w3, w4, goX: 7.6 * (w1 + w4 - w2 - w3), goZ: 7.6 * (w1 + w2 + w3 + w4), turn: 0.22 * (w1 + w3 - w2 - w4) })
const drive = (speed: number) => roll(speed, speed, speed, speed)
/** A sudden push that dies away. */
const push = (s: number, at: number) => (s < at ? 0 : Math.exp((at - s) * 6) * Math.min(1, (s - at) * 20))
/** The Driver Hub does not hear the robot. */
const ALONE = { alarm: 1, link: 0, volt: 0 }
/** The app on the hub starts again: dark, then a green light that spreads, as when the site opens. */
const wakes = (s: number, at: number): Pose => ({ power: s < at - 0.3 ? 0.12 : 1, wave: Math.max(0, s - at) * 190, ...(s < at + 0.5 && ALONE) })
/** The hub had no power, so the current comes back first. */
const powers = (s: number, at: number): Pose => ({ ...wakes(s, at), charge: Math.max(0, s - at + 1.6) * 110, led: +(s > at - 1.3), led2: +(s > at - 1) })
/** The flywheel runs, and at each of these times the stopper opens and a ball flies. The intake brings the next one. */
const shoots = (s: number, times: number[]): Pose => {
  const last = times.at(-1)!
  const shot = times.findLast((at) => s >= at) ?? Infinity
  return {
    fly: 3 * between(s, times[0] - 0.9, last + 0.8, 0.4),
    take: 1.4 * between(s, times[0] - 0.1, last + 0.7),
    gate: times.reduce((sum, at) => sum + between(s, at - 0.12, at + 0.3, 0.1), 0),
    balls: s < shot + 0.55 ? Math.max(0, s - shot) / 0.55 : 0,
  }
}
const falls = (s: number) => 1 - 0.85 * ramp(s, 0.2, 1.3)

/** What the robot does: when it is turned on, when it is fixed, and how each problem looks. The names are ids of problems. */
export const MOVES: Record<string, Move> = {
  boot: {
    for: 2.8,
    // As on a healthy hub: blue while the app starts, then green.
    lamp: (s) => (s < 1.45 ? 'blue' : 'green'),
    at: (s) => ({
      press: +(s > 0.25),
      charge: Math.max(0, s - 0.3) * 110,
      led: +(s > 0.62),
      led2: +(s > 0.95),
      wave: Math.max(0, s - 1.45) * 150,
      lift: 1 - ramp(s, 1.5, 2.2),
      gate: between(s, 1.6, 2.5),
      take: 0.8 * between(s, 1.5, 2.7),
      fly: 1.5 * between(s, 1.5, 2.7),
      look: 0.5 * Math.sin(ramp(s, 1.6, 2.6) * Math.PI * 2),
      ly: between(s, 1.9, 2.5),
    }),
  },
  fixed: {
    for: 3.6,
    at: (s) => {
      const spin = 1.6 * between(s, 0.5, 2.1)
      return {
        yaw: ramp(s, 0.5, 2.1) * Math.PI * 2,
        w1: spin,
        w3: spin,
        w2: -spin,
        w4: -spin,
        lift: 0.9 * between(s, 0, 2.3, 0.5),
        ...shoots(s, [2.2, 2.75]),
        y: 1.6 * Math.abs(Math.sin((s - 2.2) * 7.5)) * between(s, 2.2, 3.5),
        look: 0.5 * Math.sin(s * 5) * between(s, 2, 3.6),
      }
    },
  },
  // For the black box. The app started again; a hub was without power; a hub does not answer; a hub had too little voltage. For the last two it is not known which one it was, `low-expansion` is the second one.
  restart: { for: 4, begins: 0.25, lamp: (s) => (s > 0.3 && s < 3 ? 'blue' : 'green'), at: (s) => (s < 0.3 ? {} : wakes(s, 3)) },
  reset: { for: 4, begins: 0.25, lamp: (s) => (s > 0.3 && s < 3 ? 'blue' : 'green'), at: (s) => (s < 0.3 ? {} : powers(s, 3)) },
  'lost-hub': { for: 1.4, stays: true, at: (s) => ({ power: 1 - 0.55 * ramp(s, 0.1, 0.6), words: +(s > 0.6) }) },
  low: { for: 1.4, stays: true, at: (s) => ({ volt: falls(s) }) },
  'low-expansion': { for: 1.4, stays: true, light2: { color: 'orange', blinks: true }, at: (s) => ({ volt: falls(s) }) },
  // While somebody types about smoke or an injury: the robot is off.
  off: { for: 0.3, stays: true, light: { color: '', blinks: false }, at: () => ({ press: 0, power: 0.15, led: 0, led2: 0, link: 0, volt: 0 }) },

  // Power
  'no-power': {
    for: 2.6,
    stays: true,
    light: { color: '', blinks: false },
    // The switch goes off and on again, twice, and nothing lights up.
    at: (s) => ({ ...ALONE, power: 0.3, led: 0, led2: 0, press: +!((s > 0.6 && s < 1.1) || (s > 1.7 && s < 2.2)) }),
  },
  'brown-out': {
    for: 4.6,
    stays: true,
    // It drives and lifts, and the battery cannot keep up: the voltage falls to about 9 V, the light fades, the wheels slow down. Then the link breaks and the lift sinks.
    at: (s) => {
      const weak = between(s, 1, 3.7, 0.7)
      return {
        ...drive(between(s, 0.2, 3.4, 0.3) * (1.1 - 0.85 * weak)),
        ly: between(s, 0.1, 4.4),
        lift: s < 1 ? ramp(s, 0, 0.8) : 1 - 0.5 * ramp(s, 1, 2.8) + 0.5 * ramp(s, 3.4, 4.3),
        power: 1 - 0.5 * weak,
        volt: 1 - 0.6 * weak,
        ...(s > 3.3 && ALONE),
      }
    },
  },
  'blinking-orange': {
    for: 1.4,
    stays: true,
    light: { color: 'orange', blinks: true },
    at: (s) => ({ power: 1 - 0.55 * ramp(s, 0.2, 1.3), volt: falls(s) }),
  },
  'power-cut': {
    for: 4.9,
    lamp: (s) => (s > 1.3 && s < 3.85 ? 'blue' : 'green'),
    // Something hits it from the side, all goes dark, and the hub starts from the beginning.
    at: (s) => ({
      ...drive(between(s, 0.15, 1.6, 0.25)),
      ly: between(s, 0.1, 1.9),
      x: 3.5 * push(s, 1.25),
      lean: -0.08 * push(s, 1.25) * Math.cos((s - 1.25) * 14),
      ...(s > 1.3 && powers(s, 3.85)),
    }),
  },
  'solid-blue': {
    for: 2.6,
    stays: true,
    light: { color: 'blue', blinks: false },
    // It is turned on as when the site opens, but the green light never comes.
    at: (s) => ({ ...ALONE, power: 0.25, press: +(s > 0.7), led: +(s > 1.1), led2: +(s > 1.4), charge: Math.max(0, s - 0.8) * 110 }),
  },
  'blinking-blue': {
    for: 2.8,
    stays: true,
    light: { color: 'blue', blinks: true },
    // Nobody inside the hub listens to the sticks.
    at: (s) => ({ ...ALONE, power: 0.4, ly: between(s, 0.5, 1.4), rx: between(s, 1.7, 2.6) }),
  },

  // Connection
  'cannot-connect': {
    for: 4.65,
    stays: true,
    // The Driver Hub calls three times and gets no answer.
    at: (s) => ({ ...ALONE, link: s % 1.55 < 1.2 && s < 4.65 ? 30 * ramp(s % 1.55, 0.1, 0.9) : 0 }),
  },
  'drops-out': {
    for: 3.6,
    begins: 1.6,
    stays: true,
    // It drives, the Wi-Fi breaks and does not reach the robot any more, the wheels stop although the stick is still pushed.
    at: (s) => ({ ...drive(0.9 * between(s, 0.2, 2, 0.3)), ly: between(s, 0.1, 3.5), ...(s > 1.7 && { ...ALONE, link: Math.max(11, 45 - (s - 1.7) * 150) }) }),
  },
  static: {
    for: 2.8,
    stays: true,
    // It touches something, the charge runs over the frame into the hub, the wheels jerk and the robot is gone.
    at: (s) => {
      const [go, jerk] = [between(s, 0.15, 1.3, 0.2), between(s, 1.6, 2.1, 0.06)]
      return { ...roll(go + 0.9 * jerk, go - 0.7 * jerk, go - 0.5 * jerk, go + 0.9 * jerk), ly: go, x: 2 * push(s, 1.2), spark: s > 1.2 && s < 1.7 ? (s - 1.2) * 100 : 0, power: s > 1.6 ? 0.55 : 1, ...(s > 2.1 && ALONE) }
    },
  },
  late: {
    for: 4.9,
    // The wheels do what the stick did almost a second ago.
    at: (s) => {
      const stick = (at: number) => between(at, 0.2, 1.5, 0.12) + between(at, 2.6, 3.7, 0.12)
      return { ly: stick(s), ...drive(0.9 * stick(s - 0.95)) }
    },
  },

  // Gamepad and Driver Hub
  gamepad: {
    for: 3.4,
    stays: true,
    bad: ['gamepad'],
    at: (s) => {
      const on = between(s, 0.2, 3.2)
      return { lx: on * Math.sin(s * 5), ly: on * Math.cos(s * 5), rx: on * Math.cos(s * 4), ry: on * Math.sin(s * 4) }
    },
  },
  'left-stick': {
    for: 4.7,
    stays: true,
    bad: [10],
    // The left stick, then the right one, then the left one again. Only the right one moves the robot.
    at: (s) => {
      const right = between(s, 1.9, 3.3, 0.25)
      return { ly: between(s, 0.2, 1.5) + between(s, 3.6, 4.6), rx: right, ...roll(-0.7 * right, 0.7 * right, -0.7 * right, 0.7 * right) }
    },
  },
  'drives-alone': {
    for: 4.8,
    // The sticks stand still.
    at: (s) => {
      const on = between(s, 0.4, 4.6, 0.5)
      return roll(0.6 * on, 0.4 * on, 0.6 * on, 0.4 * on)
    },
  },
  'driver-hub': {
    for: 2.6,
    stays: true,
    at: (s) => ({ ...drive(0.9 * between(s, 0.2, 1.6, 0.3)), ly: between(s, 0.1, 2.3), near: 0.7 * ramp(s, 1.6, 2.4), ...(s > 1.3 && { screen: 0, link: 0 }) }),
  },

  // Motors, servos, mechanisms
  'one-motor': {
    for: 4.8,
    stays: true, // The wheel stays red, or nobody would know later which one it was.
    bad: [2],
    at: (s) => {
      const on = between(s, 0.2, 4.6, 0.4)
      return { ...roll(0.9 * on, 0, 0.9 * on, 0.9 * on), ly: on, yaw: 0.3 * on }
    },
  },
  'cuts-out': {
    for: 4.9,
    stays: true,
    bad: [1, 2, 3, 4],
    // The stick is pushed all the time and every light is fine, but the wheels stop for a moment, go on, and stop again.
    at: (s) => {
      const on = between(s, 0.2, 1.5, 0.12) + between(s, 2.5, 3.5, 0.12)
      return { ...drive(0.95 * on), ly: between(s, 0.1, 4.8), fault: +((s > 1.45 && s < 2.5) || s > 3.45) }
    },
  },
  'no-motors': {
    for: 4,
    stays: true,
    bad: [1, 2, 3, 4],
    at: (s) => ({ ly: between(s, 0.2, 1.3) - between(s, 1.6, 2.5), rx: between(s, 2.8, 3.8) }),
  },
  'wrong-way': {
    for: 4.8,
    stays: true,
    bad: [2],
    at: (s) => {
      const on = between(s, 0.2, 4.6, 0.4)
      return { ...roll(0.9 * on, -1.2 * on, 0.9 * on, 0.9 * on), ly: on, yaw: 0.35 * on }
    },
  },
  position: {
    for: 4.9,
    // The lift shall stop at the green line, but it goes too far, comes back, and goes too far again.
    at: (s) => ({ lift: s < 0.9 ? ramp(s, 0, 0.7) : (0.45 + 0.55 * Math.exp((0.9 - s) * 0.55) * Math.cos((s - 0.9) * 5.2)) * (1 - ramp(s, 4.3, 4.8)), goal: between(s, 0.4, 4.85) }),
  },
  servo: {
    for: 4.8,
    stays: true,
    close: true,
    bad: ['servo'],
    // The arm tries to open, shakes under the load, falls back and gets hotter each time.
    at: (s) => {
      const t = s % 1.6
      return { gate: s < 4.8 ? 0.45 * between(t, 0.1, 1.3, 0.15) + 0.16 * Math.sin(s * 58) * between(t, 0.3, 1.25, 0.05) : 0, fault: ramp(s, 0.6, 4) }
    },
  },
  stuck: {
    for: 4.6,
    close: true,
    stays: true,
    bad: [9],
    // Three times the motor pulls, the lift trembles at the same place and falls back.
    at: (s) => {
      const t = s < 0.8 ? 0 : (s - 0.8) % 1.25
      const pull = between(t, 0.05, 1.1, 0.2)
      return { lift: ramp(s, 0, 0.7) - 0.22 * pull + 0.012 * Math.sin(s * 75) * pull, power: 1 - 0.2 * pull, fault: ramp(s, 1, 1.3) }
    },
  },
  slips: {
    for: 4.8,
    stays: true,
    bad: [9],
    // The motor winds and winds. The lift climbs a little, the chain jumps over the teeth, and it drops back.
    at: (s) => {
      const t = s < 0.7 ? 0 : (s - 0.7) % 1.35
      const climb = ramp(t, 0.05, 0.95) - ramp(t, 0.97, 1.07)
      return { lift: ramp(s, 0, 0.6) - 0.34 * climb + 0.05 * push(t, 1.07) * Math.cos(t * 40), fault: ramp(s, 1.5, 1.8) }
    },
  },
  // Intake and shooter
  short: {
    for: 4.9,
    close: true,
    stays: true,
    bad: [5],
    // Both balls leave the robot too slowly and fall down in front of it.
    at: (s) => {
      const second = s > 2.6
      const t = second ? s - 2.45 : s
      const shot = 1.1
      return {
        fly: 0.9 * between(s, 0.1, 4.7, 0.5),
        take: 0.8 * between(t, 1.1, 2.1),
        gate: between(t, 0.98, 1.6, 0.1),
        balls: t > shot && t < 2.4 ? Math.min(1, (t - shot) / 1.1) : 0,
        weak: +(t > shot && t < 2.4),
        fault: ramp(s, 1.2, 1.5),
      }
    },
  },
  jam: {
    for: 4.8,
    close: true,
    stays: true,
    bad: ['intake'],
    // The rollers pull, the ball moves up a little, is squeezed and slides back. The rollers stop each time.
    at: (s) => {
      const t = s % 1.6
      const pull = s < 4.8 ? between(t, 0.1, 1.35, 0.25) : 0
      return { take: 1.3 * (between(t, 0.05, 0.5) + 0.12 * pull) * +(s < 4.8), stuck: 0.3 * pull + 0.02 * Math.sin(s * 70) * pull, fault: ramp(s, 0.6, 1.6) }
    },
  },
  leaks: {
    for: 4.6,
    close: true,
    stays: true,
    bad: [7],
    // The stopper stands still, too far aside. A ball slips past it before the flywheel is fast.
    at: (s) => ({ gate: 0.95 * ramp(s, 0.2, 0.5), take: 0.9 * between(s, 0.4, 3.6), fly: 0.7 * between(s, 0.3, 4.4, 0.8), balls: s > 1.3 && s < 2.4 ? Math.min(1, (s - 1.3) / 1.05) : 0, weak: +(s > 1.3 && s < 2.4), fault: ramp(s, 0.8, 1.1) }),
  },
  falls: {
    for: 4.6,
    close: true,
    stays: true,
    bad: [9],
    // It stands at the top, sinks slowly and then falls. A bounce at the bottom.
    at: (s) => {
      const down = 0.3 * ramp(s, 0.8, 2.4) + 0.7 * Math.min(1, Math.max(0, s - 2.3) / 0.35) ** 2
      return { lift: down - 0.1 * push(s, 2.65) * Math.abs(Math.cos((s - 2.65) * 14)), fault: ramp(s, 0.9, 1.4) }
    },
  },
  'expansion-hub': {
    for: 2.9,
    begins: 0.2,
    close: true,
    stays: true,
    // Without the data cable the hub still has power, and its light blinks blue.
    light2: { color: 'blue', blinks: true, since: 0.85 },
    bad: ['expansion'],
    // The lift hangs on this hub and stops halfway. The wheels hang on the other one and still turn.
    at: (s) => ({ lift: Math.min(0.55, 1.1 * ramp(s, 0.2, 1.4)), fault: +(s > 0.85), ...drive(0.6 * between(s, 1.4, 2.7)), ly: between(s, 1.3, 2.7) }),
  },

  // Camera and sensors
  camera: {
    for: 1.8,
    close: true,
    begins: 1.1,
    stays: true,
    bad: [12],
    at: (s) => ({ look: 0.5 * Math.sin(s * 5) * (1 - ramp(s, 1, 1.25)), fault: +(s > 1.2) }),
  },
  imu: {
    for: 4.9,
    // The stick says straight on, but the robot does not know where that is and sways from side to side.
    at: (s) => {
      const [on, sway] = [between(s, 0.2, 4.7, 0.3), between(s, 0.9, 4.6, 0.6)]
      const turning = Math.cos((s - 0.9) * 2) * sway
      return { ...roll(on + turning, on - turning, on + turning, on - turning), turn: 0, yaw: 0.5 * Math.sin((s - 0.9) * 2) * sway, ly: on }
    },
  },
  drifts: {
    for: 5,
    // The same program twice: once it ends too far to the left and turned, once too far to the right.
    at: (s) => {
      const [first, second] = [ramp(s, 0.3, 1.5) - ramp(s, 2, 2.4), ramp(s, 2.7, 3.9) - ramp(s, 4.4, 4.9)]
      const rolls = 1.1 * (between(s, 0.3, 1.5, 0.3) + between(s, 2.7, 3.9, 0.3))
      return { z: 5 * (first + second), x: -10 * first + 11 * second, yaw: -0.28 * first + 0.2 * second, w1: rolls, w2: rolls, w3: rolls, w4: rolls }
    },
  },
  sensor: {
    for: 3.7,
    close: true,
    begins: 0.8,
    stays: true,
    bad: ['sensor'],
    // It reports something that is not there, and the program stops the robot each time.
    at: (s) => {
      const lies = between(s, 0.9, 1.5, 0.06) + between(s, 2.1, 2.7, 0.06) + ramp(s, 3.4, 3.46)
      return { ...drive(0.8 * between(s, 0.15, 3.5) * (1 - lies)), nod: 0.03 * (push(s, 0.9) + push(s, 2.1) + push(s, 3.4)), fault: lies }
    },
  },

  // Program
  'device-name': {
    for: 2.2,
    begins: 1.2,
    stays: true,
    bad: [2],
    // INIT is pressed, and at once there is an error: the program cannot find one of the motors.
    at: (s) => ({ near: ramp(s, 0, 0.6), tap: between(s, 0.7, 1.1, 0.1), alarm: +(s > 1.3), words: +(s > 1.3), fault: +(s > 1.3) }),
  },
  versions: {
    for: 1.9,
    stays: true,
    // The screen comes nearer and shows a message, nothing else happens.
    at: (s) => ({ near: ramp(s, 0, 0.6), alarm: +(s > 0.8), words: +(s > 0.8) }),
  },
  'not-in-list': {
    for: 2.2,
    stays: true,
    // The last line vanishes twice, and an empty place stays.
    at: (s) => ({ near: ramp(s, 0, 0.6), row: 1 - between(s, 0.8, 1.2, 0.12) - ramp(s, 1.6, 1.75) }),
  },
  'red-error': {
    for: 2.8,
    begins: 1.4,
    stays: true,
    // It drives, stops all at once, and the screen is full of red text.
    at: (s) => ({ ...drive(between(s, 0.15, 1.5, 0.08)), ly: between(s, 0.1, 2.4), nod: 0.07 * push(s, 1.45), alarm: +(s > 1.5), words: +(s > 1.5), near: ramp(s, 1.7, 2.5) }),
  },
  'moves-on-init': {
    for: 4.6,
    // INIT is pressed twice, and each time the robot jumps although nobody touches the sticks.
    at: (s) => {
      const [first, second] = [between(s, 1, 1.9, 0.08), between(s, 3, 3.9, 0.08)]
      return { tap: between(s, 0.6, 1, 0.1) + between(s, 2.6, 3, 0.1), ...drive(0.9 * (first - second)), lift: ramp(s, 0, 0.5) - ramp(s, 1, 1.35), gate: first + second }
    },
  },
  'wont-stop': {
    for: 4.6,
    stays: true,
    bad: [1, 2, 3, 4],
    // STOP is pressed, the wheels turn on. Only the main switch helps.
    at: (s) => ({
      ...drive(0.9 * between(s, 0.15, 4.2, 0.15)),
      ly: between(s, 0.1, 1),
      tap: between(s, 1.3, 1.7, 0.1),
      fault: between(s, 1.7, 4.2, 0.1),
      ...(s > 4 && { ...ALONE, press: 0, power: 0.3, led: 0, led2: 0 }),
    }),
  },
}

/** How many joints the robot has. */
export const JOINTS = 27

// Small matrices, written by columns as the graphics card wants them.
const shift = (x: number, y: number, z: number) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]
const times = (a: number[], b: number[]) => b.map((_, i) => [0, 1, 2, 3].reduce((sum, k) => sum + a[k * 4 + (i % 4)] * b[i - (i % 4) + k], 0))
/** A turn around a line through a point, along the axis 0, 1 or 2. */
function spin(axis: number, angle: number, [x, y, z]: readonly number[]) {
  const m = shift(0, 0, 0)
  const [i, j] = [(axis + 1) % 3, (axis + 2) % 3]
  m[i * 5] = m[j * 5] = Math.cos(angle)
  m[i * 4 + j] = Math.sin(angle)
  m[j * 4 + i] = -Math.sin(angle)
  return times(times(shift(x, y, z), m), shift(-x, -y, -z))
}

/** Makes something `size` times as large, around a point, and moves the point elsewhere. */
const place = ([x, y, z]: readonly number[], to: readonly number[], size: number) => [size, 0, 0, 0, 0, size, 0, 0, 0, 0, size, 0, to[0] - size * x, to[1] - size * y, to[2] - size * z, 1]
/** Where the balls lie in scripts/robot.py, and where the first two lie at rest: at the stopper and in the intake. */
const BALLS = [[-55, 3.55, -47], [55, 3.55, -47], [45, 3.55, -47]] as const
const [STOPPED, TAKEN] = [[-7.2, 12.75, 9.05], [-7.2, 6.7, 16.94]] as const
/** The way of a ball: 0 on the floor in front of the robot, 1 in the intake, 2 at the stopper, 3 gone. Gives its place and its size. */
export function ballAt(way: number, weak: number): [number[], number] {
  const x = -7.2
  /** On a circle around a roller or the flywheel. */
  const round = (y: number, z: number, r: number, angle: number) => [x, y + r * Math.sin(angle), z - r * Math.cos(angle)]
  const line = (a: readonly number[], b: readonly number[], k: number) => a.map((v, i) => v + (b[i] - v) * k)
  if (way < 0.6) return [line([x, 3.55, 32], [x, 3.35, 21.9], way / 0.6), Math.min(1, way * 8)]
  if (way < 1) return [round(8.7, 21.9, 5.35, -Math.PI / 2 + ((way - 0.6) / 0.4) * 1.187), 1]
  if (way < 2) {
    // Up between the ramp and the upper roller, then level to the stopper.
    const k = way - 1
    const [a, b, c] = [TAKEN, [x, 12, 14], STOPPED]
    return [line(line(a, b, k), line(b, c, k), k), 1]
  }
  const k = way - 2
  // Under the flywheel, up behind it and out over it.
  if (k < 0.15) return [line(STOPPED, [x, 12.75, 5], k / 0.15), 1]
  if (k < 0.4) return [round(20, 5, 7.25, -Math.PI / 2 + ((k - 0.15) / 0.25) * 2.356), 1]
  const f = (k - 0.4) / 0.6
  const [oy, oz] = [25.13, -0.13]
  if (!weak) return [[x, oy + 95 * f - 14 * f * f, oz + 105 * f], f > 0.9 ? Math.max(0, (1 - f) * 10) : 1]
  // It flies over the intake, drops, bounces a little and lies still. There it fits under what the drivers hold.
  const [fall, hop] = [Math.min(1, f / 0.6), Math.max(0, Math.min(1, (f - 0.6) / 0.25))]
  return [[x, f < 0.6 ? oy + 30 * fall - 51.58 * fall * fall : 3.55 + 2.4 * hop * (1 - hop), oz + 32 * fall], f > 0.94 ? Math.max(0, (1 - f) / 0.06) : 1]
}

/** The matrices of all joints of scripts/robot.py for a pose. `wheels` are angles: the four wheels, the flywheel and the rollers. */
export function skeleton(pose: typeof REST, wheels: number[]) {
  const still = shift(0, 0, 0)
  const lift = shift(0, -8 * pose.lift, 0)
  const origin = [0, 0, 0] as const
  const body = times(shift(pose.x, pose.y, pose.z), times(spin(1, pose.yaw, origin), times(spin(0, pose.nod, origin), spin(2, pose.lean, origin))))
  /** The first ball starts at the stopper, the second in the intake, the third on the floor. */
  const ball = (i: number) => {
    const [at, size] = ballAt(Math.min(3, 2 - i + pose.balls + (i === 1 ? pose.stuck : 0)), pose.weak)
    return place(BALLS[i], at, size)
  }
  const stick = (x: number, y: number, at: number[]) => times(spin(2, -0.36 * x, at), spin(0, -0.36 * y, at))
  const robot = [
    still,
    ...([[-19.4, 14.5], [19.4, 14.5], [-19.4, -14.5], [19.4, -14.5]] as const).map(([x, z], i) => spin(0, wheels[i], [x, 4.85, z])),
    spin(0, wheels[4], [0, 20, 5]),
    spin(0, wheels[5], [0, 8.7, 21.9]),
    spin(1, -1.5 * pose.gate, [-1.75, 0, 5]),
    ball(0),
    lift,
  ].map((m) => times(body, m))
  const camera = times(body, spin(1, pose.look, [7.6, 13.6, 18.6]))
  const rocker = times(body, spin(0, 0.3 * (1 - pose.press), [0, 10.7, 8.2]))
  /** Makes something shorter along itself, towards one end. Both lie on the tilted screen of the Driver Hub. */
  const along = [0.9925, 0, 0.1219]
  const shorter = (part: number, end: number[]) => {
    const [less, far] = [part - 1, along[0] * end[0] + along[1] * end[1] + along[2] * end[2]]
    return still.map((v, i) => (i < 12 && i % 4 < 3 ? v + less * along[i >> 2] * along[i % 4] : i > 11 && i < 15 ? -less * along[i - 12] * far : v))
  }
  return [...robot, stick(pose.lx, pose.ly, [-13.96, 9.1, 38]), stick(pose.rx, pose.ry, [-8.64, 9.1, 37]), camera, body, body, still, rocker, still, still, shorter(pose.row, [4.58, 9.66, 37.34]), still, shorter(pose.volt, [3.32, 8.84, 39.45]), still, still, times(body, ball(1)), times(body, ball(2)), times(body, spin(0, wheels[5], [0, 14.1, 16.4]))]
}
