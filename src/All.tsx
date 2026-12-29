import { useState } from 'react'
import { findChecks } from './find.ts'
import { PARTS } from './parts.ts'
import { problem, PROBLEMS } from './problems.ts'
import { Robot } from './Robot.tsx'
import { link } from './route.ts'
import { t } from './t.ts'
import { Rows, split, STAGE } from './ui.tsx'

/** Every problem that we have, by the part that it belongs to, and a search for words in the checks. */
export function All() {
  const [words, setWords] = useState('')
  const found = findChecks(words)
  return (
    <div className="flex flex-col lg:block">
      <title>{`${t('All problems')} - Solid Green`}</title>
      <div className="px-4.5 pt-4 pb-14 lg:relative lg:z-10 lg:ml-10 lg:w-[38rem] lg:px-0 lg:pt-6">
        <h1 tabIndex={-1} data-focus className="text-[2.5rem] leading-none tracking-tight outline-none lg:text-6xl">
          {t('All problems')}
        </h1>
        <label className="mt-6 block">
          <span className="font-semibold">{t('Find a word in the checks')}</span>
          <input value={words} onChange={(e) => setWords(e.target.value)} type="search" autoComplete="off" className="mt-2 block h-14 w-full rounded border-2 border-edge bg-sheet px-4" />
        </label>
        <p role="status" className="mt-2 min-h-7 font-semibold">
          {words.trim().length > 2 && (found.length ? t('Problems with these words: {n}', { n: found.length }) : t('Nothing was found.'))}
        </p>
        {found.length > 0 ? (
          <Found checks={found} />
        ) : (
          Object.entries(PARTS).map(([id, part]) => (
            <section key={id} className="mt-7">
              <h2 className="mb-2 text-xl text-soft">{t(part.name)}</h2>
              <Rows rows={part.problems.map((p) => ({ href: link('fix', p), text: t(problem(p)!.title), act: p }))} />
            </section>
          ))
        )}
      </div>
      <div className={`max-lg:-order-1 ${STAGE}`}>
        <Robot beside={42} className="relative h-64 lg:h-full" />
      </div>
    </div>
  )
}

/** The deeper checks on one page. A programmer of a team had found our answers too basic (FEEDBACK.md). */
export function Deep() {
  const rows = PROBLEMS.flatMap((p) => p.checks.flatMap((c, i) => (c.deep ? [{ href: link('fix', p.id, i + 1), text: split(t(c.do))[0], hint: t(p.title), act: p.id }] : [])))
  return (
    <div className="flex flex-col lg:block">
      <title>{`${t('For experienced teams')} - Solid Green`}</title>
      <div className="px-4.5 pt-4 pb-14 lg:relative lg:z-10 lg:ml-10 lg:w-[38rem] lg:px-0 lg:pt-6">
        <h1 tabIndex={-1} data-focus className="text-[2.5rem] leading-none tracking-tight outline-none lg:text-6xl">
          {t('For experienced teams')}
        </h1>
        <p className="mt-4 mb-6">{t('These checks go deeper. Do the simple ones first if you have not.')}</p>
        <Rows rows={rows} />
      </div>
      <div className={`max-lg:-order-1 ${STAGE}`}>
        <Robot beside={42} className="relative h-64 lg:h-full" />
      </div>
    </div>
  )
}

/** The checks that contain the words, each with its problem. */
export const Found = ({ checks, rest }: { checks: ReturnType<typeof findChecks>; rest?: string }) => (
  <Rows rest={rest} rows={checks.map(({ problem: p, step }) => ({ href: link('fix', p.id, step), text: t(p.title), hint: t(p.checks[step - 1].do), act: p.id }))} />
)
