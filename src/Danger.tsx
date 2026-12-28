import { link } from './route.ts'
import { t, type Text } from './t.ts'
import { SourceLink } from './ui.tsx'

const SAFETY: Record<'fire' | 'hurt', { title: Text; steps: Text[]; quote: string }> = {
  fire: {
    title: 'Stop. Move away from the robot.',
    steps: [
      'Call an adult now.',
      'Turn off the main switch, but only if nothing burns and you do not have to touch anything hot.',
      'If there is fire or a lot of smoke, do not try to put it out and do not breathe the smoke. Everybody leaves the room. Call the fire service: in Kazakhstan 101 or 112.',
      'Do not touch a battery that is swollen, cracked, leaks or smells. Never use or charge it again.',
      'If liquid from a battery is on the skin, wash it off at once with a lot of water. Then see a doctor.',
    ],
    quote: 'Any battery that is visibly damaged in any way is dangerous and unusable. Do not take a chance - do not use it!',
  },
  hurt: {
    title: 'Stop. Turn the robot off.',
    steps: [
      'Hold a raised arm or lift so that it cannot drop. Turn off the main switch.',
      'Call an adult now.',
      'If a hand or hair is caught, do not pull. Unplug the battery. Then an adult moves the mechanism back slowly by hand. If it does not move easily, the adult takes it apart.',
      'After an electric shock from a charger or a socket, cut the power before you touch the person.',
      'If liquid from a battery is on the skin, wash it off at once with a lot of water. Then see a doctor.',
      'If the injury is serious, call an ambulance: in Kazakhstan 103 or 112.',
    ],
    quote: 'turn off the main power switch and unplug the battery',
  },
}

/** The whole screen is red and says only what to do now. `words` are what the reader typed: the list of words can be mistaken. */
export function Danger({ kind, words }: { kind: 'fire' | 'hurt'; words?: string }) {
  const { title, steps, quote } = SAFETY[kind]
  return (
    <div className="max-w-[46rem] px-4.5 pt-4 pb-16 lg:px-10 lg:pt-8">
      <title>{`${t(title)} - Solid Green`}</title>
      <h1 tabIndex={-1} data-focus className="text-[2.75rem] leading-none tracking-tight outline-none lg:text-7xl">
        {t(title)}
      </h1>
      <ol className="mt-7 space-y-4 text-2xl leading-snug font-semibold">
        {steps.map((step) => (
          <li key={step}>{t(step)}</li>
        ))}
      </ol>
      <p className="mt-8">{t('We wrote these steps ourselves, with the help of AI. Listen to the adults and keep to the safety rules of your event. About batteries and the main switch the FIRST Safety Manual says more.')}</p>
      <p className="mt-2">
        <SourceLink of={{ source: 'safety', quote }} />
      </p>
      <p className="mt-6 flex flex-wrap gap-x-8 border-t-2 border-line pt-4">
        {words && (
          <a href={link('find', words, 'all')} className="inline-flex min-h-11 items-center underline underline-offset-4">
            {t('It is not about danger: show the usual checks')}
          </a>
        )}
        {kind === 'fire' && (
          <a href="#/danger/hurt" className="inline-flex min-h-11 items-center underline underline-offset-4">
            {t('Somebody is hurt or caught')}
          </a>
        )}
        <a href="#/" className="inline-flex min-h-11 items-center underline underline-offset-4">
          {t('Back to the robot')}
        </a>
      </p>
    </div>
  )
}
