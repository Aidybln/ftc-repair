import exam from './ai-exam.json'
import { MOST } from './ask.ts'
import { PROBLEMS, proof } from './problems.ts'
import { useRelease } from './release.ts'
import { Robot } from './Robot.tsx'
import { t } from './t.ts'
import trained from './trained.json'
import { CODE, Feedback, STAGE } from './ui.tsx'

// Some checks stand in several problems. Here each counts once.
const checks = [...new Map(PROBLEMS.flatMap((p) => p.checks).map((c) => [c.do, c])).values()]
const percent = (part: number, all: number) => Math.round((100 * part) / all)
const kind = (sure: ReturnType<typeof proof>) => checks.filter((c) => proof(c) === sure).length

export function About() {
  const saved = useRelease() !== 'saving'
  return (
    <div className="flex flex-col lg:block">
      <div className="space-y-11 px-4.5 pb-16 lg:relative lg:z-10 lg:ml-10 lg:w-[42rem] lg:px-0 lg:pt-6 [&_h2]:text-2xl [&_p]:mt-3">
        <title>{`${t('About')} - Solid Green`}</title>
        <section>
          <h1 tabIndex={-1} data-focus className="text-[2.5rem] leading-none tracking-tight outline-none lg:text-6xl">
            Solid Green
          </h1>
          <p className="!mt-6 text-xl">{t('A healthy Control Hub shows a solid green light. This site helps an FTC team to get back to it.')}</p>
          {saved && <p>{t('The site is saved on this device and opens without internet.')}</p>}
        </section>
        <section>
          <h2>{t('Where the checks come from')}</h2>
          <p>
            {t(
              'There are {all} different checks. {official} come straight from the documentation of FIRST and REV Robotics, {based} are conclusions from official pages, {forum} are tips from the FTC forum and {own} are suggestions of an AI without a source. Every check says which kind it is. Only the first kind is verified.',
              { all: checks.length, official: kind('official'), based: kind('based'), forum: kind('forum'), own: kind('own') },
            )}
          </p>
          <p>{t('The AI assistant Claude has written the checks, most of them from these pages. It can be wrong like any AI, so every check shows its source or says that it has none.')}</p>
          <p>{t('A script opens every page and looks for every quote on it. A few quotes stand in pictures and PDF files, so we compared them by eye.')}</p>
        </section>
        <section>
          <h2>{t('Cone 160K, our AI')}</h2>
          <p>{t('It reads your words and chooses up to three problems from our list. It never writes advice, so it cannot invent any. It can still choose the wrong problem, so the last word is yours.')} {t('It does not know the {n} newest problems of our list yet, for example a falling lift, balls that fall short or motors that stop now and then. A list of words finds them.', { n: PROBLEMS.filter((p) => p.id !== 'other' && !trained.ids.includes(p.id)).length })}</p>
          <p>{t('When it is not sure, the site asks up to {n} questions. No AI chooses them: a table that we wrote says how well each answer fits each fault, and the site asks what tells the remaining ones apart best. The last answer names the fault and says why.', { n: MOST })}</p>
          <p>{t('Cone 160K is not a chatbot but a small model of our own, trained from zero. It has 160 thousand numbers inside and has learned from {n} sentences in three languages. It works in your browser, also without internet, and your words are not sent anywhere.', { n: trained.sentences })}</p>
          <p>
            {t(
              'It passed a sealed exam of {of} questions that nobody who taught it has read: {real} are from the FTC forum and GitHub, the others were written by an AI examiner. The right problem came first in {first} percent and was among the three in {three} percent. In Kazakh it is weaker: first in {kk} percent.',
              { of: exam.all.of, real: exam.real.of, first: percent(exam.all.first, exam.all.of), three: percent(exam.all.three, exam.all.of), kk: percent(exam.kk.first, exam.kk.of) },
            )}
          </p>
          <p>
            {t(
              'When it says that it is not sure, believe it. When it was sure, it was right in {right} of {sure} questions. With the questions that people had asked on the forum and on GitHub it is weaker: first in {first} percent, and right in {forumRight} of {forumSure} when it was sure. If your fault is not in our list, it can still name a wrong one: it was sure in {wrong} of {others} such questions.',
              { right: exam.all.sureRight, sure: exam.all.sure, first: percent(exam.real.first, exam.real.of), forumRight: exam.real.sureRight, forumSure: exam.real.sure, wrong: exam.others.sure, others: exam.others.of },
            )}
          </p>
          <p>{t('A plain list of words looks for smoke, fire and injuries before the AI does, and opens a page with the first steps. In our last test it missed about every third unusual sentence, so the red link at the top of every page opens it too.')}</p>
        </section>
        <section>
          <h2>{t('What the site cannot do')}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>{t('It does not see your robot. It cannot confirm a cause, only help you to look for it.')}</li>
            <li>{t('No FTC mentor has checked its advice yet.')}</li>
            <li>{t('The robot on the screen is a typical one. Your parts stand in other places.')}</li>
            <li>{t('The checks are for the REV Control Hub, Expansion Hub and Driver Hub.')}</li>
            <li>{t('The history stays on one device until you save it to a file. Safari can delete it when nobody opens the site for a week.')}</li>
            <li>{t('The rules change every season. The Competition Manual always comes first.')}</li>
          </ul>
        </section>
        <section>
          <h2>{t('Tell us')}</h2>
          <Feedback about="the site" />
          <p>
            <a href={CODE} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4">
              {t('Code and documentation')}
            </a>
          </p>
        </section>
        <p className="text-base text-soft">{t('Team ClaudeRunners, a student and the AI assistant Claude, made this site for the 4TUNA Hackathon. FIRST, REV Robotics and Anthropic did not make or approve it. It uses React and the font Commissioner, both free and open.')}</p>
      </div>
      <div className={`max-lg:-order-1 ${STAGE}`}>
        <Robot beside={46} className="relative h-64 lg:h-full" />
      </div>
    </div>
  )
}
