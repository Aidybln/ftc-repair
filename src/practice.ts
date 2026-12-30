import { useState } from 'react'
import type { Text } from './t.ts'

/** Practice without a robot: ours breaks, and the reader finds out why. The first two teams that answered us had no robot at hand (FEEDBACK.md). `cause`: the check that finds the fault, `was`: what was wrong. It fits what the robot shows in moves.ts. The easiest lesson comes first. */
export const LESSONS: { problem: string; cause: Text; was: Text }[] = [
  { problem: 'one-motor', cause: 'Follow the cable of the motor and pull gently on each plug to find a loose one. Look for a wire caught between moving parts.', was: 'A plug of this motor was loose.' },
  { problem: 'blinking-orange', cause: 'With the robot on and no program running, wiggle each yellow power plug and watch the light. If it turns green or goes out while you wiggle, this plug has a bad contact.', was: 'A yellow power plug had a bad contact, so the hub got too little voltage.' },
  { problem: 'wrong-way', cause: 'Put the robot on blocks and push the left stick forward. Every wheel must turn forward. For each wheel that turns backward, find its setDirection() in the program and change FORWARD to REVERSE, or REVERSE to FORWARD.', was: 'The program turned this wheel the wrong way round.' },
  { problem: 'servo', cause: 'Take the arm off the servo, turn the robot on and try again. If the servo runs well now, the mechanism is too heavy or stuck.', was: 'The arm was stuck, and the servo could not move it.' },
  { problem: 'power-cut', cause: 'With the robot on and no program running, wiggle each yellow power plug. The light on the hub must stay on.', was: 'A yellow power plug was loose and lost its contact at every hit.' },
  { problem: 'left-stick', cause: 'Look for a green light next to the MODE button. If it is on, press MODE once.', was: 'The MODE button was on. It exchanges the left stick and the D-pad.' },
  { problem: 'expansion-hub', cause: 'Push in both ends of the thin cable with three wires between the two hubs. Its ports have the label RS485, and each hub has two of them. Then connect the two free ports with a second cable of this kind.', was: 'The data cable between the two hubs was loose.' },
  { problem: 'stuck', cause: 'Look for a caught wire at the place where the mechanism stops. Tie the wire so that it cannot get there again.', was: 'A wire was caught in the mechanism.' },
  { problem: 'drops-out', cause: 'Plug the camera and other USB devices into the blue USB 3.0 port, not into the USB 2.0 port.', was: 'The camera was plugged into the USB 2.0 port, which disturbs the Wi-Fi.' },
]

const KEY = 'ftc-repair-practice'

/** Where the reader is: the number of the lesson, from 1. Negative after the end, so that the next practice goes on with another fault. It survives a reload and is gone with the tab. */
export function usePractice() {
  const [n, set] = useState(() => {
    try {
      return Math.trunc(Number(sessionStorage.getItem(KEY))) || 0
    } catch {
      return 0
    }
  })
  const open = (to: number) => {
    set(to)
    try {
      sessionStorage.setItem(KEY, String(to))
    } catch {
      // Without storage the practice ends with a reload.
    }
  }
  const next = () => open((Math.abs(n) % LESSONS.length) + 1)
  return { lesson: LESSONS[n - 1] as (typeof LESSONS)[number] | undefined, start: () => void (n > 0 || next()), next, end: () => open(-Math.abs(n)) }
}
export type Practice = ReturnType<typeof usePractice>
