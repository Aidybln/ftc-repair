// The sealed exam: npm run exam. Its questions were collected and written by an examiner who did not teach the AI, and nobody who did has read them.
// So it prints totals only, and it is no tool for repairs: for those there are the open questions of scripts/ai-test.ts.
// exam.json: "forum" and "github" are real titles of FTC teams, "written" are questions in the voices of different people. `right` lists all answers that help, [] means none in our list.
import { readFile, writeFile } from 'node:fs/promises'
import { rank } from '../src/match.ts'

const exam: { part: string; lang: string; text: string; right: string[] }[] = JSON.parse(await readFile('scripts/exam.json', 'utf8'))
const score = (questions: typeof exam) => {
  const answers = questions.map((q) => ({ q, found: rank(q.text).slice(0, 3) }))
  const right = (of: typeof answers, most: number) => of.filter(({ q, found }) => found.slice(0, most).some((m) => q.right.includes(m.id))).length
  const sure = answers.filter(({ found }) => found[0]?.score >= 0.7)
  return { of: questions.length, first: right(answers, 1), three: right(answers, 3), sure: sure.length, sureRight: right(sure, 1) }
}
const known = exam.filter((q) => q.right.length)
const others = score(exam.filter((q) => !q.right.length))
const result = {
  all: score(known),
  real: score(known.filter((q) => q.part !== 'written')),
  ...Object.fromEntries(['en', 'ru', 'kk'].map((lang) => [lang, score(known.filter((q) => q.lang === lang))])),
  /** Faults that are not in our list: how many there were, and how often the AI was wrongly sure. */
  others: { of: others.of, sure: others.sure },
}
console.table(result)
await writeFile('src/ai-exam.json', JSON.stringify(result) + '\n')
