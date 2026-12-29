import { useState } from 'react'
import type { Text } from './t.ts'

/** Practice without a robot: ours breaks, and the reader finds out why. The first two teams that answered us had no robot at hand (FEEDBACK.md). `cause`: the check that finds the fault. The easiest lesson comes first. */
export const LESSONS: { problem: string; cause: Text }[] = [
  { problem: 'one-motor', cause: 'Follow the cable of the motor and pull gently on each plug to find a loose one. Look for a wire caught between moving parts.' },
  { problem: 'blinking-orange', cause: 'With the robot on and no program running, wiggle each yellow power plug and watch the light. If it turns green or goes out while you wiggle, this plug has a bad contact.' },
  { problem: 'wrong-way', cause: 'Start the motors one by one with the program Test Hardware. The wheel that turns must be the one that its name says. If another one turns, exchange the two plugs or the two names in the configuration.' },
  { problem: 'servo', cause: 'Check that the black, red and white wires match the symbols on the hub. Check the extension cables too.' },
  { problem: 'power-cut', cause: 'Look at the main switch. Is it still on after the hit? Another robot or a game piece must not be able to knock it. If it can, move it further into the robot, or put a plate with a small hole for your finger in front of it.' },
  { problem: 'left-stick', cause: 'Look for a green light next to the MODE button. If it is on, press MODE once.' },
  { problem: 'expansion-hub', cause: 'Push in both ends of the thin cable with three wires between the two hubs. Its ports have the label RS485, and each hub has two of them. Then connect the two free ports with a second cable of this kind.' },
  { problem: 'stuck', cause: 'Look for a caught wire at the place where the mechanism stops. Tie the wire so that it cannot get there again.' },
  { problem: 'drops-out', cause: 'Plug the camera and other USB devices into the blue USB 3.0 port, not into the USB 2.0 port.' },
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
