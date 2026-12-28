import { LAMPS } from './moves.ts'
import { t, type Text } from './t.ts'

type Port = { id: string; x: number; y: number; w: number; h: number; pins: number }

// Positions measured on the picture of the Control Hub in FTC Docs. Its front side is drawn as if folded up.
const row = (name: string, numbers: number[], first: Omit<Port, 'id'>, dx: number, dy: number): Port[] =>
  numbers.map((n, i) => ({ ...first, id: `${name} ${n}`, x: first.x + dx * i, y: first.y + dy * i }))

const PORTS: Port[] = [
  ...row('battery', [0, 1], { x: 15, y: 94, w: 15, h: 29, pins: 2 }, 18, 0),
  ...row('motor', [0, 1, 2, 3], { x: 8, y: 132, w: 24, h: 22, pins: 2 }, 0, 39),
  ...row('encoder', [0, 1, 2, 3], { x: 24, y: 156, w: 27, h: 11, pins: 4 }, 0, 38.7),
  ...row('servo', [0, 1, 2, 3, 4, 5], { x: 78, y: 299, w: 24, h: 11, pins: 3 }, 28, 0),
  ...row('5v', [0, 1], { x: 254, y: 299, w: 24, h: 11, pins: 3 }, 29, 0),
  ...row('uart', [0, 1], { x: 336, y: 86, w: 24, h: 12, pins: 3 }, 0, 14),
  ...row('rs485', [0, 1], { x: 336, y: 114, w: 24, h: 12, pins: 3 }, 0, 14),
  ...row('i2c', [3, 2, 1, 0], { x: 336, y: 144, w: 29, h: 12, pins: 4 }, 0, 14),
  ...row('digital', [6, 4, 2, 0], { x: 336, y: 203, w: 29, h: 12, pins: 4 }, 0, 14),
  ...row('analog', [2, 0], { x: 336, y: 262, w: 29, h: 12, pins: 4 }, 0, 14),
  { id: 'sd', x: 84, y: 20, w: 34, h: 4, pins: 0 },
  { id: 'hdmi', x: 134, y: 15, w: 34, h: 13, pins: 0 },
  { id: 'usbc', x: 187, y: 11, w: 20, h: 8, pins: 0 },
  { id: 'miniusb', x: 189, y: 25, w: 16, h: 9, pins: 0 },
  { id: 'usb3', x: 224, y: 14, w: 32, h: 15, pins: 0 },
  { id: 'usb2', x: 270, y: 14, w: 32, h: 15, pins: 0 },
]
const LIGHT = { id: 'light', x: 364, y: 94, w: 18, h: 18, pins: 0 }

/** Names that are printed on the hub stay in English. */
const NAMES: Record<string, Text | (string & {})> = {
  battery: 'Power XT30', motor: 'Motors', encoder: 'Encoders', servo: 'Servos', rs485: 'RS485', i2c: 'I2C', digital: 'Digital', analog: 'Analog',
  hdmi: 'HDMI', usbc: 'USB-C', usb3: 'USB 3.0', usb2: 'USB 2.0', light: 'Status light',
}

/** The Control Hub from above. `at` marks ports and dims the rest. `light`: the status light as it is now, otherwise that of a healthy hub. */
export function Hub({ at = [], light = { color: 'green', blinks: false }, className }: { at?: string[]; light?: { color: string; blinks: boolean }; className?: string }) {
  const marked = (id: string) => at.some((a) => a === id || a === id.split(' ')[0])
  const dim = (id: string) => (at.length && !marked(id) ? 0.3 : 1)
  // One label for all marked ports of a kind: "Servos 0, 2, 4".
  const labels = [...new Set(at.map((a) => a.split(' ')[0]))].map((kind) => {
    const ports = [...PORTS, LIGHT].filter((p) => p.id.split(' ')[0] === kind && marked(p.id))
    const name = [t(NAMES[kind] as Text), at.flatMap((a) => (a.startsWith(`${kind} `) ? a.split(' ')[1] : [])).join(', ')].join(' ').trim()
    const left = Math.min(...ports.map((p) => p.x))
    const right = Math.max(...ports.map((p) => p.x + p.w))
    const top = Math.min(...ports.map((p) => p.y))
    const bottom = Math.max(...ports.map((p) => p.y + p.h))
    const middle = (top + bottom) / 2 + 5
    if (top < 46) return { name, x: (left + right) / 2, y: 62, anchor: 'middle' as const }
    if (top > 290) return { name, x: (left + right) / 2, y: top - 9, anchor: 'middle' as const }
    return left < 100 ? { name, x: 62, y: middle, anchor: 'start' as const } : { name, x: 326, y: middle, anchor: 'end' as const }
  })
  return (
    <svg viewBox="0 0 394 330" className={className} role="img" aria-label={`Control Hub: ${labels.map((l) => l.name).join(', ')}`}>
      <rect y="46" width="394" height="284" rx="12" fill="#31363d" />
      <path d="M64 0h252v70l12 14v196l-22 22H86l-22-22z" fill="#434951" />
      {[[10, 58], [384, 58], [10, 318], [384, 318]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#f1f2f4" />
      ))}
      {PORTS.map((p) => (
        <g key={p.id} opacity={dim(p.id)}>
          <rect x={p.x} y={p.y} width={p.w} height={p.h} rx={p.id.startsWith('battery') ? 7 : 1.5} fill={p.id.startsWith('battery') ? '#ffc21a' : '#f6f7f8'} />
          {p.id === 'usb3' && <rect x={p.x + 3} y={p.y + 3} width={p.w - 6} height={p.h - 8} fill="#1f6fff" />}
          {p.id === 'usb2' && <rect x={p.x + 3} y={p.y + 3} width={p.w - 6} height={p.h - 8} fill="#17181a" />}
          {Array.from({ length: p.pins }, (_, i) => {
            const upright = p.h > p.w || p.id.startsWith('motor')
            const along = (i + 0.5) / p.pins
            return <circle key={i} cx={upright ? p.x + p.w / 2 : p.x + p.w * along} cy={upright ? p.y + p.h * along : p.y + p.h / 2} r={p.pins === 2 ? 2.6 : 1.4} fill="#17181a" />
          })}
        </g>
      ))}
      <g opacity={dim('button')}>
        <rect x="365" y="114" width="16" height="16" rx="2" fill="#f6f7f8" />
        <circle cx="373" cy="122" r="4" fill="none" stroke="#17181a" strokeWidth="1.5" />
      </g>
      {marked('light') && <circle cx="373" cy="103" r="11.5" fill="none" stroke="#f6f7f8" strokeWidth="2" />}
      <circle cx="373" cy="103" r={marked('light') ? 8 : 5} fill={(marked('light') && LAMPS[light.color]) || '#17181a'} className={marked('light') && light.blinks ? 'blink' : undefined} />
      {labels.map((l) => (
        <text key={l.name} x={l.x} y={l.y} textAnchor={l.anchor} fill="#ffffff" fontSize="16" fontWeight="600">
          {l.name}
        </text>
      ))}
    </svg>
  )
}
