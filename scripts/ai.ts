// Teaches the AI of the site: npm run ai. Run it after every change of phrases, patterns or problems.
// It learns from the titles of the problems, from phrases (phrases.ts), from about 7000 sentences in the voices of different people (sentences.json) and, with less weight,
// from sentences made out of patterns (frames.ts), in three languages.
// Writes src/trained.json. Then scripts/ai-test.ts measures how often it is right.
import { readFile, writeFile } from 'node:fs/promises'
import { pieces } from '../src/match.ts'
import { PROBLEMS } from '../src/problems.ts'
import { LANGS, type Lang, say } from '../src/t.ts'
import { FRAMES, sentences } from './frames.ts'
import { NOT_ROBOTS, PHRASES } from './phrases.ts'

const langs = Object.keys(LANGS) as Lang[]
type Row = { id: string; text: string; weight: number }
const voices: Record<string, Partial<Record<Lang, string[]>>> = JSON.parse(await readFile('scripts/sentences.json', 'utf8'))
const rows: Row[] = [
  ...PROBLEMS.flatMap((p) => (p.id in PHRASES ? langs.flatMap((l) => [say(p.title, l), ...PHRASES[p.id][l]].map((text) => ({ id: p.id, text, weight: 3 }))) : [])),
  ...NOT_ROBOTS.map((text) => ({ id: '', text, weight: 3 })),
  ...Object.entries(voices).flatMap(([id, by]) => langs.flatMap((l) => (by[l] ?? []).map((text) => ({ id, text, weight: 3 })))),
  ...Object.entries(FRAMES).flatMap(([id, by]) => langs.flatMap((l) => by[l].flatMap((frame) => sentences(frame).map((text) => ({ id, text, weight: 0.3 }))))),
]
const ids = [...new Set(rows.map((r) => r.id))]
const label = rows.map((r) => ids.indexOf(r.id))
// A problem with few sentences must not lose to one with many.
const share = ids.map((_, c) => rows.reduce((sum, r, i) => sum + (label[i] === c ? r.weight : 0), 0))
const mean = share.reduce((a, b) => a + b) / ids.length
const weight = rows.map((r, i) => r.weight * Math.sqrt(mean / share[label[i]]))

function learn(vocabulary: string[], rarity: number[], turns: number) {
  const place = new Map(vocabulary.map((p, i) => [p, i]))
  const X = rows.map((r) => {
    const known = [...pieces(r.text)].flatMap(([p, n]) => (place.has(p) ? [[place.get(p)!, (1 + Math.log(n)) * rarity[place.get(p)!]] as const] : []))
    const length = Math.hypot(...known.map(([, w]) => w)) || 1
    return { at: Int32Array.from(known, ([i]) => i), w: Float64Array.from(known, ([, w]) => w / length) }
  })
  const [n, c] = [vocabulary.length, ids.length]
  const strength = 3
  // Multinomial logistic regression by Nesterov's method. The largest eigenvalue of the data gives the largest safe step.
  let e = new Float64Array(n + 1).fill(1 / Math.sqrt(n + 1))
  let top = 1
  for (let turn = 0; turn < 25; turn++) {
    const next = new Float64Array(n + 1)
    X.forEach((x, i) => {
      let dot = e[n]
      for (let k = 0; k < x.at.length; k++) dot += x.w[k] * e[x.at[k]]
      for (let k = 0; k < x.at.length; k++) next[x.at[k]] += weight[i] * dot * x.w[k]
      next[n] += weight[i] * dot
    })
    top = Math.hypot(...next)
    e = next.map((v) => v / top)
  }
  const curve = 1 + (strength * top) / 2
  const push = (Math.sqrt(curve) - 1) / (Math.sqrt(curve) + 1)
  let W = new Float64Array((n + 1) * c) // The last row is the bias.
  let before = W
  for (let turn = 0; turn < turns; turn++) {
    const y = new Float64Array(W.length)
    for (let i = 0; i < y.length; i++) y[i] = W[i] + push * (W[i] - before[i])
    const slope = new Float64Array(W.length)
    X.forEach((x, i) => {
      const sums = y.slice(n * c)
      for (let k = 0; k < x.at.length; k++) for (let j = 0; j < c; j++) sums[j] += x.w[k] * y[x.at[k] * c + j]
      let max = -Infinity
      for (const s of sums) if (s > max) max = s
      let total = 0
      for (let j = 0; j < c; j++) total += sums[j] = Math.exp(sums[j] - max)
      for (let j = 0; j < c; j++) sums[j] = strength * weight[i] * (sums[j] / total - (label[i] === j ? 1 : 0))
      for (let k = 0; k < x.at.length; k++) for (let j = 0; j < c; j++) slope[x.at[k] * c + j] += x.w[k] * sums[j]
      for (let j = 0; j < c; j++) slope[n * c + j] += sums[j]
    })
    const next = new Float64Array(W.length)
    for (let i = 0; i < next.length; i++) next[i] = y[i] - ((i < n * c ? y[i] : 0) + slope[i]) / curve
    before = W
    W = next
  }
  return W
}

// How many sentences hold each piece. A piece that occurs once teaches nothing.
const seen = new Map<string, number>()
for (const r of rows) for (const p of pieces(r.text).keys()) seen.set(p, (seen.get(p) ?? 0) + 1)
let vocabulary = [...seen].filter(([, n]) => n > 1).map(([p]) => p).sort()
const rare = (p: string) => Math.round((1 + Math.log((1 + rows.length) / (1 + seen.get(p)!))) * 100) / 100
let W = learn(vocabulary, vocabulary.map(rare), 120)
// Keep the pieces that decide something, then learn once more with these alone.
const says = (i: number) => Math.hypot(...W.subarray(i * ids.length, (i + 1) * ids.length))
const KEEP = 5000
const kept = vocabulary.map((p, i) => [p, says(i)] as const).sort((a, b) => b[1] - a[1]).slice(0, KEEP).map(([p]) => p).sort()
W = learn(kept, kept.map(rare), 300)
vocabulary = kept
const inner = W.subarray(0, vocabulary.length * ids.length)
const scale = inner.reduce((m, v) => Math.max(m, Math.abs(v)), 0) / 127
await writeFile(
  'src/trained.json',
  JSON.stringify({
    sentences: rows.length,
    ids,
    bias: [...W.subarray(vocabulary.length * ids.length)].map((b) => Math.round(b * 1e4) / 1e4),
    scale,
    pieces: vocabulary.join('|'),
    rarity: vocabulary.map(rare),
    weights: Buffer.from(Int8Array.from(inner, (v) => Math.round(v / scale)).buffer).toString('base64'),
  }) + '\n',
)
