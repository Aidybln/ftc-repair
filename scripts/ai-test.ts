// Asks the AI questions that it has not learned and shows every mistake. Part of npm run ai.
// questions.json: "tester 1" and "tester 2" are questions of two reviewers who had not seen our phrases, "FTC forum" are titles of topics there, "author" are our own.
import { readFile } from 'node:fs/promises'
import { rank } from '../src/match.ts'
import { LANGS, type Lang } from '../src/t.ts'
import { FRAMES, sentences } from './frames.ts'
import { NOT_ROBOTS, PHRASES } from './phrases.ts'

const voices: Record<string, Partial<Record<Lang, string[]>>> = JSON.parse(await readFile('scripts/sentences.json', 'utf8'))

const langs = Object.keys(LANGS) as Lang[]
const questions: { lang: string; text: string; right: string[]; by: string }[] = JSON.parse(await readFile('scripts/questions.json', 'utf8'))
const taught = new Set([...NOT_ROBOTS, ...Object.values(voices).flatMap((by) => Object.values(by).flat()), ...Object.values(PHRASES).flatMap((by) => langs.flatMap((l) => by[l])), ...Object.values(FRAMES).flatMap((by) => langs.flatMap((l) => by[l].flatMap((f) => sentences(f))))].map((t) => t.toLowerCase()))
const fresh = questions.filter((q) => !taught.has(q.text.toLowerCase()))
console.log(`${questions.length - fresh.length} questions left out, because the AI has learned the same words`)

type Score = { of: number; first: number; three: number; nothing: number }
const table: Record<string, Score> = {}
for (const q of fresh.filter((x) => x.right.length)) {
  const found = rank(q.text).slice(0, 3)
  const score = (table[`${q.by}, ${q.lang}`] ??= { of: 0, first: 0, three: 0, nothing: 0 })
  score.of++
  if (!found.length) score.nothing++
  if (found[0] && q.right.includes(found[0].id)) score.first++
  if (found.some((m) => q.right.includes(m.id))) score.three++
  else console.log(`   missed (${q.by}) "${q.text}", right is ${q.right}: ${found.map((m) => `${m.id} ${m.score.toFixed(2)}`).join(', ') || 'nothing'}`)
}
console.table(table)
const strange = fresh.filter((q) => !q.right.length)
const passed = strange.filter((q) => rank(q.text).length)
console.log(`not in our list: ${strange.length - passed.length} of ${strange.length} turned away. Answered all the same: ${passed.map((q) => `${q.text} (${rank(q.text)[0].id} ${rank(q.text)[0].score.toFixed(2)})`).join('; ')}`)
const total = (by: RegExp) => {
  const rows = Object.entries(table).flatMap(([name, score]) => (by.test(name) ? [score] : []))
  return { of: rows.reduce((n, r) => n + r.of, 0), first: rows.reduce((n, r) => n + r.first, 0), three: rows.reduce((n, r) => n + r.three, 0) }
}
const result = { reviewers: total(/^tester/), forum: total(/^FTC forum/) }
console.log('questions of others:', result)

// Where the page should say "not sure": how often the first guess is right, by its score.
for (const [from, to] of [[0, 0.2], [0.2, 0.3], [0.3, 0.35], [0.35, 0.4], [0.4, 0.5], [0.5, 0.7], [0.7, 1.01]]) {
  const here = fresh.filter((q) => !q.by.startsWith('author')).map((q) => ({ q, best: rank(q.text)[0] })).filter(({ best }) => best && best.score >= from && best.score < to)
  console.log(`score ${from} to ${to}: ${here.length} questions, first guess right in ${here.filter(({ q, best }) => q.right.includes(best.id)).length}`)
}
