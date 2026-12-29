import type { Text } from './t.ts'

/** Words that a beginner may not know. A check that uses one explains it; `in` finds it in the English text. */
export const WORDS: { in: RegExp; name: Text; means: Text }[] = [
  { in: /Driver Station/, name: 'Driver Station', means: 'the app of the drivers on the Driver Hub' },
  { in: /configuration/, name: 'configuration', means: 'a list on the robot that says which device is plugged into which port' },
  { in: /encoder/, name: 'encoder', means: 'a counter in the motor that tells how far it has turned' },
  { in: /OpMode|@TeleOp/, name: 'OpMode', means: 'a program for the robot that you start on the Driver Station' },
  { in: /\bping\b/, name: 'ping', means: 'the time in which a signal gets to the robot and back' },
  { in: /I2C/, name: 'I2C', means: 'the ports with the label I2C on the hub, for color and distance sensors' },
  { in: /\bIMU\b/, name: 'IMU', means: 'the sensor in the hub that knows which way the robot has turned' },
  { in: /\bSDK\b/, name: 'SDK', means: 'the FTC software that your program is built on' },
  { in: /REV Hardware Client/, name: 'REV Hardware Client', means: 'a free program of REV that updates the hubs from a laptop' },
  { in: /\bFTA\b/, name: 'FTA', means: 'the volunteer at an event who looks after the robots and their Wi-Fi' },
  { in: /ferrite/, name: 'ferrite choke', means: 'a ring that snaps onto a cable and stops electrical noise' },
  { in: /mecanum/, name: 'mecanum wheels', means: 'wheels with slanted rollers that let the robot drive sideways' },
  { in: /LinearOpMode/, name: 'LinearOpMode', means: 'the usual kind of program: it runs from top to bottom in runOpMode()' },
  { in: /setPosition/, name: 'setPosition()', means: 'the command in your program that turns a servo' },
  { in: /telemetry/, name: 'telemetry', means: 'the lines of text that your program writes on the Driver Station' },
  { in: /PIDF/, name: 'PIDF', means: 'four numbers that tell the hub how to correct the speed of a motor' },
  { in: /multimeter/, name: 'multimeter', means: 'a device that measures voltage' },
]
export const wordsIn = (...texts: (string | undefined)[]) => WORDS.filter((w) => texts.some((text) => text && w.in.test(text)))
