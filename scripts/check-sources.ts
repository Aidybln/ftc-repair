// Opens every page we cite and looks for every quote on it. Run: npm run check-sources
import { ERASES, LIGHTS, PROBLEMS, proof, SOURCES } from '../src/problems.ts'

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', nbsp: ' ' }
const plain = (text: string) =>
  text
    .replace(/<(script|style)[\s\S]*?<\/\1>|<[^>]+>/g, '')
    .replace(/&#(x?)([\da-f]+);/gi, (_, hex, code) => String.fromCodePoint(parseInt(code, hex ? 16 : 10)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // Markdown links
    .replace(/[*`¶\\]/g, '')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')

const quotes = [
  ...PROBLEMS.flatMap((p) => p.checks.map((c) => ({ where: p.id, source: c.source, quote: c.quote }))),
  ...LIGHTS.map((l) => ({ where: `light ${l.id}`, source: l.source, quote: l.quote })),
  { where: 'warning', ...ERASES },
]

let bad = 0
await Promise.all(
  Object.entries(SOURCES).map(async ([key, source]) => {
    const used = quotes.filter((q) => q.source === key)
    if (!used.length) return void console.log(`UNUSED  ${key}`)
    const url = source.url.split('#')[0]
    // REV, the forum and GitHub build their pages in the browser, but they also give the plain text.
    const page = await fetch(url.includes('revrobotics') ? url + '.md' : url.includes('/t/') ? url + '.json' : url.includes('/blob/') ? url.replace('github.com', 'raw.githubusercontent.com').replace('/blob/', '/') : url)
    const body = page.ok ? await page.text() : ''
    const text = plain(url.includes('/t/') && body ? JSON.parse(body).post_stream.posts.map((p: { cooked: string }) => p.cooked).join(' ') : body)
    if (!page.ok) bad++
    const missing = 'byEye' in source ? [] : used.filter((q) => !q.quote || !text.includes(plain(q.quote)))
    bad += missing.length
    console.log(`${page.ok && !missing.length ? 'ok     ' : 'PROBLEM'} ${key}: ${'byEye' in source ? `${used.length} from a picture or a PDF, compared by eye` : `${used.length - missing.length} of ${used.length} quotes found`} (${page.status})`)
    for (const m of missing) console.log(`        ${m.where}: ${m.quote ?? 'no quote'}`)
  }),
)

const checks = [...new Map(PROBLEMS.flatMap((p) => p.checks).map((c) => [c.do, c])).values()]
const kinds = Object.groupBy(checks, proof)
console.log(`\n${PROBLEMS.length} problems, ${checks.length} different checks: ${Object.entries(kinds).map(([kind, list]) => `${list.length} ${kind}`).join(', ')}`)
process.exitCode = bad ? 1 : 0
