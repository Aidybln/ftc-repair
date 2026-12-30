import { type ComponentProps, useEffect, useSyncExternalStore } from 'react'
import { LAMPS } from './moves.ts'
import { type Check, proof, sourceOf } from './problems.ts'
import { readyRobot } from './robot.ts'
import { link } from './route.ts'
import { getLang, t, type Text } from './t.ts'

const LOOK = {
  main: 'px-6 bg-go text-on-go hover:brightness-110',
  other: 'px-6 border-2 border-edge hover:border-ink',
  text: 'underline underline-offset-4 hover:decoration-2',
}
/** The button under the keyboard is gone after an answer, so the reader goes on from the heading. */
export const toHeading = () => document.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true })
/** Place of the robot on a wide screen: under the header, behind the text. */
export const STAGE = 'lg:fixed lg:inset-x-0 lg:top-(--top) lg:bottom-0'
export const WIDE = '(min-width: 64rem)'
const SHAPE = 'inline-flex min-h-14 cursor-pointer items-center justify-center rounded text-center font-semibold active:translate-y-px'

export const Button = ({ look = 'other', className = '', ...props }: ComponentProps<'button'> & { look?: keyof typeof LOOK }) => (
  <button type="button" className={`${SHAPE} ${LOOK[look]} ${className}`} {...props} />
)
export const ButtonLink = ({ look = 'other', className = '', ...props }: ComponentProps<'a'> & { look?: keyof typeof LOOK }) => (
  <a className={`${SHAPE} ${LOOK[look]} ${className}`} {...props} />
)

/** A list of big links under each other. While one with `act` is pointed at, the robot shows this fault, then `rest` again. `pairs`: on a wide screen two stand side by side. */
export const Rows = ({ rows, rest, pairs }: { rows: { href: string; text: string; strong?: boolean; note?: string; hint?: string; act?: string; light?: Parameters<typeof Bulb>[0]['light'] }[]; rest?: string; pairs?: boolean }) => {
  const acts = rows.some((r) => r.act)
  // A row that vanishes under the mouse does not say that the mouse has left.
  useEffect(() => (acts ? () => readyRobot()?.play(rest) : undefined), [acts, rest])
  const show = (act?: string) => act && { onPointerEnter: () => readyRobot()?.play(act), onFocus: () => readyRobot()?.play(act), onPointerLeave: () => readyRobot()?.play(rest), onBlur: () => readyRobot()?.play(rest) }
  return (
  <ul className={`divide-y divide-line border-y border-line ${pairs ? 'lg:grid lg:grid-cols-2 lg:gap-x-5 lg:divide-y-0 lg:[&_a]:text-lg lg:[&_a]:leading-snug lg:[&>li]:border-line lg:[&>li:nth-child(n+3)]:border-t' : ''}`}>
    {rows.map((r) => (
      <li key={r.text}>
        <a href={r.href} {...show(r.act)} className={`flex min-h-14 flex-col justify-center py-3.5 text-xl leading-snug hover:text-go ${r.strong === false ? '' : 'font-semibold'}`}>
          {r.light ? (
            <span className="flex items-center gap-3">
              <Bulb light={r.light} className="size-8" />
              {r.text}
            </span>
          ) : (
            r.text
          )}
          {r.note && <span className="text-base font-normal text-warn">{r.note}</span>}
          {r.hint && <span className="text-base font-normal text-soft">{r.hint}</span>}
        </a>
      </li>
    ))}
  </ul>
  )
}
/** Where to go on from an answer. The addresses are parts of a path: 'fix/stuck'. */
export const Ways = ({ ways }: { ways: [Text, string][] }) => <Rows rows={ways.map(([text, to]) => ({ text: t(text), href: link(...to.split('/')) }))} />

/** Opens the page of the source and, in most browsers, scrolls to the words we quote. */
export function SourceLink({ of }: { of: Pick<Check, 'source' | 'quote'> }) {
  const source = sourceOf(of)
  if (!source) return null
  const words = of.quote?.split(' ').slice(0, 7).join(' ')
  return (
    <a
      href={source.url.includes('#') || source.byEye || !words ? source.url : `${source.url}#:~:text=${encodeURIComponent(words)}`}
      target="_blank"
      rel="noreferrer"
      hrefLang="en"
      lang="en"
      className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2"
    >
      {source.name}
    </a>
  )
}

/** How sure a check is, in a few words. What is not verified is yellow and says so. */
const MARK: Record<ReturnType<typeof proof>, { name: Text; about?: Text }> = {
  official: { name: 'Official' },
  based: { name: 'Our conclusion from an official page', about: 'The page speaks about this, but it does not name this step. The AI that helped to write this site suggests it.' },
  forum: { name: 'Not verified, from the FTC forum', about: 'This is a tip from a conversation on the forum, not from the documentation.' },
  own: { name: 'Not verified, suggested by AI', about: 'We found no official page about this step. Ask a mentor if you are not sure.' },
}
export const Mark = ({ of }: { of: Pick<Check, 'source' | 'ours'> }) => {
  const sure = proof(of)
  return <span className={sure === 'official' ? 'text-ink' : sure === 'based' ? 'text-soft' : 'text-warn'}>{t(MARK[sure].name)}</span>
}

/** Where a check comes from. The quote stays in English: it is what the page says. */
export function Evidence({ of }: { of: Pick<Check, 'source' | 'quote' | 'ours'> }) {
  const { about } = MARK[proof(of)]
  return (
    <div className={`rounded border-2 border-edge px-4 py-3 text-base ${proof(of) === 'official' ? '' : 'border-dashed'}`}>
      <p className="text-lg font-semibold">
        <Mark of={of} />
      </p>
      {about && <p className="mt-1 text-soft">{t(about)}</p>}
      {of.quote && (
        <blockquote lang="en" className="mt-1 text-soft">
          “{of.quote}”
        </blockquote>
      )}
      <SourceLink of={of} />
      {of.quote && getLang() !== 'en' && <p className="text-soft">{t('The quote and the page are in English.')}</p>}
    </div>
  )
}

/** The way to tell us what is wrong. `about`: the page that it is about, in English. The questions are in English too, answers can be in any language. */
export const Feedback = ({ about, className = '' }: { about: string; className?: string }) => (
  <p className={`text-base text-soft ${className}`}>
    <a
      href={`${CODE}/issues/new?title=${encodeURIComponent(`Feedback: ${about}`)}&body=${encodeURIComponent('Our robot: \nWhat we typed or opened: \nWhat the site said: \nWhat is wrong, missing or unclear: \n\nMay we quote you with the number of your team? ')}`}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4"
    >
      {t('Is something wrong or missing here? Tell us')}
    </a>
    <br />
    {t('This opens GitHub. Without an account, write to the person who sent you this site.')}
  </p>
)
export const CODE = 'https://github.com/Aidybln/ftc-repair'

/** A status light. A blinking one blinks once a second, or is half full when the user asked for less motion. */
export const Bulb = ({ light, className = '' }: { light: { color: string; blinks: boolean }; className?: string }) => (
  <i aria-hidden className={`grid shrink-0 place-items-center rounded-full border-3 border-edge bg-[#2b2f35] ${className}`}>
    {light.color && <i className={`size-full rounded-full ${light.blinks ? 'blink' : ''}`} style={{ background: LAMPS[light.color] }} />}
  </i>
)

/** The first sentence says what to do, the rest what to look for. A short first one takes the next with it. */
export const split = (text: string) => /^(.{20,}?[.!?])\s+(.+)$/s.exec(text)?.slice(1) ?? [text, '']

export const useMedia = (query: string) =>
  useSyncExternalStore(
    (change) => {
      const media = matchMedia(query)
      media.addEventListener('change', change)
      return () => media.removeEventListener('change', change)
    },
    () => matchMedia(query).matches,
  )
