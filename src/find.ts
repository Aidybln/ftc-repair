import { plain } from './match.ts'
import { type Problem, PROBLEMS } from './problems.ts'
import { getLang, t, type Text } from './t.ts'

/** The texts of all checks in the letters of plain(), in English and in the language of the page. Made once for each language. */
const texts = new Map<string, { problem: Problem; step: number; text: string }[]>()
const all = () => {
  const lang = getLang()
  const known = texts.get(lang)
  if (known) return known
  const both = (parts: (Text | undefined)[]) => ` ${plain(parts.flatMap((p) => (p ? [p, t(p)] : [])).join(' ')).match(/[\p{L}\d]+/gu)?.join(' ')}`
  const made = PROBLEMS.flatMap((problem) => problem.checks.map((c, i) => ({ problem, step: i + 1, text: both([problem.title, c.do, c.why]) })))
  texts.set(lang, made)
  return made
}

/** Checks that contain all the words, one for each problem. For those who look for a word such as "mecanum": the AI understands sentences about a fault, not the name of a part. */
export function findChecks(query: string) {
  const words = plain(query).match(/[\p{L}\d]{3,}/gu) ?? []
  if (!words.length || words.length > 5) return []
  // Russian and Kazakh words change their endings.
  const roots = words.map((w) => (w.length > 5 ? w.slice(0, -2) : w))
  const hits = all().filter(({ text }) => roots.every((root) => text.includes(` ${root}`)))
  return hits.filter((hit, i) => hits.findIndex((other) => other.problem === hit.problem) === i)
}
