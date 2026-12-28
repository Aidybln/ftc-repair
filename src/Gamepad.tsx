import { t, type Text } from './t.ts'

// The layout of the Logitech F310, the gamepad that the official docs describe.
const PARTS: Record<string, { name: Text | (string & {}); x: number; y: number; label: [number, number, 'start' | 'middle' | 'end'] }> = {
  'd-pad': { name: 'D-pad', x: 92, y: 98, label: [92, 50, 'middle'] },
  back: { name: 'BACK', x: 162, y: 74, label: [162, 56, 'middle'] },
  start: { name: 'START', x: 240, y: 74, label: [240, 56, 'middle'] },
  mode: { name: 'MODE', x: 168, y: 108, label: [190, 113, 'start'] },
  'left-stick': { name: 'Left stick', x: 146, y: 166, label: [108, 171, 'end'] },
  'right-stick': { name: 'Right stick', x: 256, y: 166, label: [294, 171, 'start'] },
  y: { name: 'Y', x: 308, y: 70, label: [308, 75, 'middle'] },
  x: { name: 'X', x: 280, y: 98, label: [280, 103, 'middle'] },
  b: { name: 'B', x: 336, y: 98, label: [336, 103, 'middle'] },
  a: { name: 'A', x: 308, y: 126, label: [308, 131, 'middle'] },
}
const LETTER: Record<string, string> = { a: '#12b35a', b: '#e0342b' }

/** A gamepad from above. `at` marks its buttons and sticks. */
export function Gamepad({ at, className }: { at: string[]; className?: string }) {
  const on = (id: string) => at.includes(id)
  const name = (id: string) => t(PARTS[id].name as Text)
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-label={`${t('Gamepad')}: ${at.map((a) => name(a)).join(', ')}`}>
      <path d="M96 26c30-6 44 10 60 12h88c16-2 30-18 60-12 46 8 62 60 74 122 9 48 12 98-20 104-26 5-44-32-66-44-10-5-24-3-34-3H142c-10 0-24-2-34 3-22 12-40 49-66 44-32-6-29-56-20-104C34 86 50 34 96 26z" fill="#31363d" />
      {['left-stick', 'right-stick'].map((id) => (
        <g key={id} opacity={on(id) ? 1 : 0.35}>
          <circle cx={PARTS[id].x} cy={PARTS[id].y} r="32" fill="#1d2024" />
          <circle cx={PARTS[id].x} cy={PARTS[id].y} r="22" fill={on(id) ? '#f6f7f8' : '#5a5e65'} />
        </g>
      ))}
      <path d="M82 72h20v16h16v20h-16v16H82v-16H66V88h16z" fill={on('d-pad') ? '#f6f7f8' : '#5a5e65'} opacity={on('d-pad') ? 1 : 0.5} />
      {['back', 'start', 'mode'].map((id) => (
        <rect key={id} x={PARTS[id].x - 12} y={PARTS[id].y - 6} width="24" height="12" rx="4" fill={on(id) ? '#f6f7f8' : '#5a5e65'} opacity={on(id) ? 1 : 0.5} />
      ))}
      {on('mode') && <circle cx="250" cy="108" r="5" fill="#12b35a" />}
      {['y', 'x', 'b', 'a'].map((id) => (
        <circle key={id} cx={PARTS[id].x} cy={PARTS[id].y} r="15" fill={on(id) ? LETTER[id] : '#5a5e65'} opacity={on(id) ? 1 : 0.5} />
      ))}
      {at.map((id) => (
        <text key={id} x={PARTS[id].label[0]} y={PARTS[id].label[1]} textAnchor={PARTS[id].label[2]} fill="#ffffff" fontSize="15.5" fontWeight="600">
          {name(id)}
        </text>
      ))}
    </svg>
  )
}
