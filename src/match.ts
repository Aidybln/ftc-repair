import trained from './trained.json' with { type: 'json' }

export type Match = { id: string; score: number }

/** Letters that people mix up or do not have on their keyboard. For the search they are the same. */
const SAME: Record<string, string> = { ә: 'а', ғ: 'г', қ: 'к', ң: 'н', ө: 'о', ұ: 'у', ү: 'у', һ: 'х', і: 'и', ё: 'е', й: 'и' }

export const plain = (text: string) => text.toLowerCase().replace(/[’'`]/g, '').replace(/[әғқңөұүһіёй]/g, (letter) => SAME[letter])

/** Pieces of 3 and 4 letters of every word, and how often each occurs. Words change their endings and are typed with mistakes, but most pieces stay. */
export function pieces(text: string) {
  const found = new Map<string, number>()
  const words = plain(text).match(/[\p{L}\d]+/gu) ?? []
  for (const word of words) for (const size of [3, 4]) for (let w = ` ${word} `, i = 0; i + size <= w.length; i++) found.set(w.slice(i, i + size), (found.get(w.slice(i, i + size)) ?? 0) + 1)
  return found
}

const bytes = (data: string) => new Int8Array(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer)
const { ids, bias, rarity } = trained
const PLACE = new Map(trained.pieces.split('|').map((piece, i) => [piece, i]))
const WEIGHTS = bytes(trained.weights)

/**
 * Our own small AI. It has learned from thousands of sentences how much every piece of a word speaks for every problem (scripts/ai.ts).
 * It gives the problems that fit the words, the best first, or nothing when the words are not about a broken robot.
 */
export function rank(query: string): Match[] {
  const all = [...pieces(query)]
  const known = all.flatMap(([piece, n]) => (PLACE.has(piece) ? [{ at: PLACE.get(piece)!, w: (1 + Math.log(n)) * rarity[PLACE.get(piece)!] }] : []))
  if (known.length < all.length * 0.4 || !known.length) return []
  const length = Math.hypot(...known.map((k) => k.w))
  const sums = ids.map((_, c) => bias[c] + known.reduce((sum, k) => sum + (k.w / length) * WEIGHTS[k.at * ids.length + c] * trained.scale, 0))
  const top = Math.max(...sums)
  const powers = sums.map((s) => Math.exp(s - top))
  const total = powers.reduce((a, b) => a + b)
  const chance = (c: number) => powers[c] / total
  // '' stands for "not about a fault in our list". When it is likely, a guess would only confuse.
  if (chance(ids.indexOf('')) > 0.6) return []
  const matches = ids.map((id, c) => ({ id, score: chance(c) })).filter((m) => m.id).sort((a, b) => b.score - a.score)
  // Three lights are no fault at all. Such an answer helps only when it is certain.
  const useful = matches.filter((m) => m.score > 0.5 || !/^light\/(?:green|blink-yellow|blink-magenta)$/.test(m.id))
  return useful.filter((m, i) => i === 0 || m.score > 0.04)
}
