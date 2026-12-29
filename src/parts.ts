import type { PartId } from './robot.ts'
import type { Text } from './t.ts'

export type Part = {
  name: Text
  /** What it is for, in one or two sentences. */
  does: Text
  /** Ports on the drawing of the Control Hub. */
  at?: string[]
  /** What stops working when this part fails. */
  stops: PartId[]
  /** Ids of problems, the most common first. */
  problems: string[]
}

const ROBOT: PartId[] = ['hub', 'expansion', 'motor', 'servo', 'lift', 'shooter', 'intake', 'camera', 'sensor']

export const PARTS: Record<PartId | 'program', Part> = {
  battery: { name: 'Battery', does: 'Gives power to the whole robot: 12 volts.', at: ['battery'], stops: ROBOT, problems: ['no-power', 'power-cut', 'brown-out', 'blinking-orange'] },
  switch: { name: 'Main switch', does: 'Turns the whole robot on and off.', stops: ROBOT, problems: ['no-power', 'power-cut'] },
  hub: { name: 'Control Hub', does: 'The brain of the robot. It runs your program and controls the motors, servos and sensors.', stops: ROBOT.slice(1), problems: ['solid-blue', 'blinking-blue', 'blinking-orange', 'cannot-connect', 'imu', 'static'] },
  expansion: { name: 'Expansion Hub', does: 'Adds more ports when the Control Hub has no free ones.', at: ['rs485', 'battery'], stops: ['lift', 'shooter', 'intake'], problems: ['expansion-hub', 'static', 'blinking-orange'] },
  motor: { name: 'Motor and wheel', does: 'Turns a wheel or a mechanism. Its encoder counts how far it has turned.', at: ['motor', 'encoder'], stops: [], problems: ['one-motor', 'cuts-out', 'wrong-way', 'position', 'no-motors', 'slips', 'brown-out', 'drives-alone'] },
  servo: { name: 'Stopper and servo', does: 'A servo turns to an exact angle. Here it moves the stopper, an arm that holds the next ball until the shooter is ready.', at: ['servo'], stops: [], problems: ['servo', 'leaks', 'stuck'] },
  lift: { name: 'Lift', does: 'Raises a tray with a ball. A motor pulls it up on slides. Teams use a lift to reach a high place, for example a flower in the season BIOBUZZ. Ours is drawn lower than that. It is plugged into the Expansion Hub.', stops: [], problems: ['stuck', 'slips', 'falls', 'position', 'brown-out'] },
  shooter: { name: 'Shooter', does: 'Throws the balls. A motor spins the flywheel, and the bent plate behind it leads the ball upwards.', at: ['motor', 'encoder'], stops: [], problems: ['short', 'leaks', 'one-motor', 'brown-out'] },
  intake: { name: 'Intake', does: 'Collects balls from the floor. Its rollers pull them in and up to the stopper.', at: ['motor'], stops: [], problems: ['jam', 'stuck', 'slips', 'one-motor'] },
  camera: { name: 'Camera', does: 'Lets the program see the field, for example AprilTag signs.', at: ['usb3'], stops: [], problems: ['camera'] },
  sensor: { name: 'Sensor', does: 'Tells the program what is near: a color, a distance or a touch.', at: ['i2c', 'digital', 'analog'], stops: [], problems: ['sensor'] },
  driver: { name: 'Driver Hub', does: 'The tablet of the drivers with the Driver Station app. It starts the program and sends commands over Wi-Fi.', stops: ['motor', 'servo', 'lift', 'shooter', 'intake'], problems: ['cannot-connect', 'drops-out', 'driver-hub', 'versions', 'late', 'not-in-list'] },
  gamepad: { name: 'Gamepad', does: 'Drives the robot. It is plugged into the Driver Hub.', stops: [], problems: ['gamepad', 'cuts-out', 'left-stick', 'drives-alone', 'late'] },
  frame: { name: 'Frame', does: 'Holds all parts together. Its metal can collect static electricity.', stops: [], problems: ['static', 'stuck'] },
  program: { name: 'Program', does: 'The code of your team. It runs on the Control Hub.', stops: ['motor', 'servo', 'lift', 'shooter', 'intake'], problems: ['red-error', 'device-name', 'not-in-list', 'no-motors', 'versions', 'moves-on-init', 'wont-stop', 'drifts', 'wrong-way', 'drives-alone', 'late'] },
}

/** The part that a problem belongs to: the one that names it first. */
export const partOf = (problem: string) => {
  const place = (p: Part) => (p.problems.includes(problem) ? p.problems.indexOf(problem) : 99)
  const [id, part] = Object.entries(PARTS).reduce((best, next) => (place(next[1]) < place(best[1]) ? next : best))
  return place(part) < 99 ? (id as keyof typeof PARTS) : undefined
}

/** The program has no body, so the hub that runs it stands for it. */
export const onRobot = (part?: keyof typeof PARTS): PartId | undefined => (part === 'program' ? 'hub' : part)
