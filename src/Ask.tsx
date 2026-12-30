import { type ask, MOST, UNKNOWN } from './ask.ts'
import { LIGHTS, problem } from './problems.ts'
import { link } from './route.ts'
import { t } from './t.ts'
import { ButtonLink, Rows } from './ui.tsx'

type Talk = ReturnType<typeof ask>
/** The last answers, for the page "None of the checks helped": it goes on with the next cause that fits them. They live until the page closes. */
export const told: { words: string; path: string[] } = { words: '', path: [] }

/** So likely that the site names one fault and says why. The checks for motors that stop now and then go through all causes by themselves. */
const clearly = (possible: Talk['possible']) => possible[0].p >= 0.35 || possible[0].id === 'cuts-out' || possible.length === 1
const title = ({ id }: { id: string }) => t(problem(id)!.title)
/** The question, or after the last answer the fault. */
export const heading = ({ done, next, possible }: Talk) => (!done && next ? t(next.ask) : clearly(possible) ? title(possible[0]) : t('It can be one of these'))

/** The question that helps most now, and what is still possible. After the last answer: what fits best, and why. */
export function Questions({ talk, words, path }: { talk: Talk; words: string; path: string[] }) {
  const { next, done, possible, why, asked, many } = talk
  const [best] = possible
  const row = (x: { id: string }) => ({ href: link('fix', x.id), text: title(x), act: x.id })
  const answer = (a: number | string) => link('ask', words, [...path.filter(Boolean), `${next!.id}.${a}`].join(','))
  if (!done && next)
    return (
      <>
        {next.how && <p className="mt-3">{t(next.how)}</p>}
        <p className="mt-3 mb-4 text-base text-soft">
          {words && !asked && `${t(many ? 'This can have many causes, so the site asks.' : 'Our AI is not sure about these words, so the site asks.')} `}
          {t('Question {n}, at most {all}.', { n: asked + 1, all: MOST })} {possible.length <= 12 && t('Still possible: {n}.', { n: possible.length })}
        </p>
        <Rows rows={[...next.answers.map(([text], a) => ({ href: answer(a), text: t(text), light: LIGHTS.find((l) => l.name === text) })), { href: answer(UNKNOWN), text: t('I do not know'), strong: false }]} />
        {possible.length <= 12 && (
          <>
            <h3 className="mt-7 text-lg text-soft">{t('Most likely so far')}</h3>
            <ul>
              {possible.slice(0, 4).map((x) => (
                <li key={x.id}>
                  <a href={row(x).href} className="flex min-h-11 items-center text-base leading-snug underline decoration-line underline-offset-4 hover:text-go">
                    {title(x)}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </>
    )
  const clear = clearly(possible)
  const others = possible.slice(clear ? 1 : 3, 4).map(row)
  return (
    <>
      {!clear ? (
        <div className="mt-5">
          <Rows rest={best.id} rows={possible.slice(0, 3).map(row)} />
        </div>
      ) : (
        <>
          {best.id === 'cuts-out' ? (
            <p className="mt-4">{t('Your answers do not point to one cause. These checks go through all of them, the quick ones first.')}</p>
          ) : (
            <h3 className="mt-4 text-lg text-soft">{t(why.length || !words ? 'This fits your answers best' : 'This fits your words best')}</h3>
          )}
          <dl className="mt-2 space-y-2">
            {why.map((w) => (
              <div key={w.ask}>
                <dt className="text-base text-soft">{t(w.ask)}</dt>
                <dd className="font-semibold">{t(w.answer)}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink look="main" href={link('fix', best.id)} className="mt-5 w-full">
            {t('Start the checks')}
          </ButtonLink>
        </>
      )}
      {others.length > 0 && (
        <>
          <h3 className="mt-7 mb-2 text-lg text-soft">{t('Also possible')}</h3>
          <Rows rest={best.id} rows={others.map((r) => ({ ...r, strong: false }))} />
        </>
      )}
      <div className="mt-7">
        <Rows
          rows={[
            { href: link('ask'), text: t('Ask me from the beginning'), strong: false },
            { href: link('fix', 'other'), text: t('None of these: general checks'), strong: false },
          ]}
        />
      </div>
    </>
  )
}
