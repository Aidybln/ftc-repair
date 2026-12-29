# Solid Green

**Open it: https://aidybln.github.io/ftc-repair/**

[Short product description](PRODUCT.md) | [What people told us, and what we changed](FEEDBACK.md)

A website that helps teams of the FIRST Tech Challenge to find out what is wrong with their robot. Tap a part of the 3D robot, choose a color of the status light, describe the fault in your own words or give the site the log file of the robot, and get checks one by one: what to do, where to look, and which official page says so. English, Russian and Kazakh. It works on a phone and, after the first visit, without internet, because teams may not bring their own Wi-Fi to an event.

Made for challenge 1 (robot repair assistant) of the 4TUNA Hackathon, December 2026, by team ClaudeRunners: a student together with the AI assistant Claude.

**No robot at hand?** https://aidybln.github.io/ftc-repair/#/practice breaks ours. Find out why, with the same steps as on a real one.

## How it is built

React, TypeScript, Vite and Tailwind. There is no server: the build is a folder of files that any web host can show. GitHub Pages shows the branch `gh-pages`, which holds nothing but this folder.

| Where | What |
| --- | --- |
| `src/problems.ts` | The knowledge base: problems, checks, lights, their sources and quotes |
| `src/parts.ts`, `src/words.ts` | Parts of the robot, words that the checks explain |
| `src/text/ru.ts`, `src/text/kk.ts` | Translations. The English sentence is the key, so a missing one is a type error |
| `src/match.ts`, `src/trained.json` | The AI that turns a description into problems |
| `src/terms.ts` | Words that name one fault by themselves, such as chain, ESD or odometry. They come before the guess of the AI, which does not know the six newest problems |
| `src/find.ts`, `src/All.tsx` | Search for a word in the checks, the list of all problems, and the page with the deeper checks |
| `src/log-reader.ts`, `src/Box.tsx` | The black box: reads robotControllerLog.txt or driverStationLog.txt in the browser and plays it on the 3D robot |
| `src/danger.ts` | Words about smoke, fire and injuries. They come before the AI, also while somebody is still typing, and lead to a safety page |
| `src/Robot.tsx`, `src/robot.ts`, `src/robot/` | The 3D robot and the code that draws it |
| `src/moves.ts` | How the robot shows each problem |
| `src/practice.ts` | The practice without a robot: which fault our robot has, and which check finds its cause |
| `src/log.ts`, `src/Log.tsx` | History of repairs, stored on the device, with warnings about parts that keep breaking |
| `src/sw.js`, `src/release.ts` | Work without internet and updates |
| `scripts/` | Training and test of the AI, check of the sources, the Blender scripts of the robot, the font |

## Run it

Node 24 or newer.

```
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm test` | Tests |
| `npm run build` | Type check and build into `dist` |
| `npm run check-sources` | Opens every page that we cite and looks for every quote on it |
| `npm run ai` | Teaches the AI again and tests it on the open questions. Needed after every change of problems or phrases, takes one or two minutes |
| `npm run exam` | The sealed exam of the AI. Prints totals only |

## Where the advice comes from

The AI assistant Claude wrote the checks from the pages of FIRST and REV Robotics and from threads of the FTC forum. A script opens every page and looks for every quote on it (`npm run check-sources`). No FTC mentor has checked the advice yet. Every check carries one of four marks:

- **Official**: the documentation of FIRST or REV Robotics says it. The check shows the quote and the link.
- **Our conclusion from an official page**: the page speaks about this, but it does not name the step. The AI suggests it.
- **Not verified, from the FTC forum**: a tip from a conversation, with the quote and the link.
- **Not verified, suggested by AI**: we found no page about it.

Checks with `deep: true` go deeper. They stand after the simple ones, the button “I know the basics” leads to them, and all of them are on one page: https://aidybln.github.io/ftc-repair/#/deep. The first 20 came on 29 December in the morning: two AI researchers had proposed 28, a third one tried to refute each. In the afternoon the same way brought 32 more checks, simple and deep ones, out of 38: a chain, belt or string that slips, a lift that falls down, an autonomous that ends somewhere else every time, and deeper checks for ten problems that had none. In the evening a team leader told us that this season needs an intake and a shooter, and 15 checks for them followed. The assistant wrote them, the script compared their quotes, and two AI reviewers tried to refute them.

Quotes in pictures and PDF files cannot be read by the script. They are marked `byEye` in `src/problems.ts` and were compared by eye.

## The AI: Cone 160K

A small text classifier of our own with 160 thousand parameters, trained from zero. It is not a chatbot. It cuts words into pieces of three and four letters, so endings and typing mistakes matter little, and has learned how much every piece speaks for every problem (multinomial logistic regression, `scripts/ai.ts`). It learned from the titles of the problems and from about 15 000 sentences in three languages: 7 000 written in the voices of different people (`scripts/sentences.json`), the rest made out of phrases and patterns (`scripts/phrases.ts`, `scripts/frames.ts`). The sentences were written with AI help, not collected from people. The trained model has 160 000 numbers, 5000 pieces for 32 answers, and weighs about 270 KB.

**How we test it.** There are two sets of questions that it has not learned. The open one (`scripts/questions.json`, `npm run ai`) shows every mistake, so we use it for repairs. The sealed one (`scripts/exam.json`, `npm run exam`) was made by a separate AI examiner: 100 real titles from the FTC forum and from GitHub, the others written in three languages. It prints totals only, and nobody who taught the model has read it. That mattered: the open questions had promised 89 percent, the first exam showed 69. After more teaching the exam gives 85 percent for the first answer and 94 percent for the first three (285 questions). It is weaker on the 59 real titles about problems in our list (76 percent first) and in Kazakh (78 percent). The other 95 questions, 41 of them real titles, are about faults that are not in our list: there it was wrongly sure 12 times. The results are in `src/ai-exam.json` and on the page "About".

The model only chooses from our list. It never writes advice. When it is not sure, the page says so.

An earlier version used a 60 MB language model in the browser. An AI reviewer found it hardly better than a plain search by letters: the right problem came first in 75 against 74 of 85 questions. So it is gone.

## Smoke, fire and injuries

These words come before the AI, also while somebody is still typing: the robot goes dark, and the only link leads to a red page with the first steps. It is a plain list of rules in `src/danger.ts`, so that everybody can read and check it: a part of a person near a word of harm, a battery near a word of heat, and so on. "The finger of the claw is bent" and "no smoke" are no danger.

We measured it with 420 sentences that a separate AI writer made without seeing the list: it caught 197 of 240 about danger (82 percent), with 8 false alarms among 180 harmless ones. Then it learned from the misses. A second AI writer made harder ones, and the list learned again. At the end it got 126 sentences that it had never seen: it caught 41 of 63 about danger (65 percent), with 4 false alarms among 63. So about every third unusual sentence is still missed. All sentences in `scripts/danger.json` are right, and `npm test` keeps it so, but sentences with new words will still be missed. That is why the way to the red page stands at the top of every page, on a phone as "SOS".

## The robot shows the fault

Not everybody knows the right word for a fault. So the robot on the screen acts it out: a wheel turns backwards, the stopper shakes, the Driver Hub goes dark. The reader compares it with the robot on the table and sees at once whether the problem is the right one. Each problem has a move in `src/moves.ts`, and a test fails when a new problem has none.

- Red is what is at fault, green is where to look next. A dark robot has no power, or the app on its hub does not run.
- A fault that is a state, such as a missing camera, stays until the reader says that the robot works. Everything else ends after at most five seconds. The button "Show the fault" plays it again.
- Who has asked the device for less motion sees only how the fault ends, unless they press the button.

The moves are drawings, not measurements. They show what a fault looks like, not what caused it.

## The black box

It knows eleven kinds of messages that the FTC software writes when something goes wrong: a device that is not in the configuration, an error of the program, a program that hangs, a lost Driver Station, a lost Expansion Hub, a missing camera, a device that gives no answer, low voltage, a hub that started again, a crash of the app and a log that breaks off. It cuts the log into starts of programs and plays each of them on the robot. Their wording comes from the source of the FTC software, versions 8.0 to 12.0 (a test holds the literal texts), and from logs that teams have attached to public questions on GitHub: `scripts/logs.txt` lists 37 of them, and in 30 the reader finds something. We have not had a log of the current season in our hands yet. It says what happened, not why, and it shows the robot's own words under every event. The picture must not claim more than the log: when a line does not say which hub had too little voltage, no light turns orange.

## How we test it

- `npm test`: the links between problems, parts and pages, the translations, the literal messages of the FTC software, more than 1800 sentences about danger and without it, the history, the moves of the robot.
- Scripts open the site in Chrome in three languages and ten sizes from 320 to 1440 pixels and look for text that sticks out, names that cover each other and buttons that are too small. Others switch off the internet, the 3D graphics, the storage or the motion.
- The way from the description of a fault to the saved repair also runs in the engines of Safari (WebKit) and Firefox.
- AI reviewers with different tasks, see [FEEDBACK.md](FEEDBACK.md).
- Not tested yet: a phone in the hand (so far only windows of the same size), and the advice on a Control Hub in the hands of a team.

## What it cannot do

- It does not see the robot and cannot confirm a cause.
- No FTC mentor has checked the advice yet.
- It is written for the REV Control Hub, Expansion Hub and Driver Hub.
- The rules change every season. The Competition Manual always comes first.

## Credits

The font Commissioner is under the SIL Open Font License (`src/fonts/Commissioner-OFL.txt`). Quotes belong to FIRST, REV Robotics and the members of the FTC forum. FIRST, REV Robotics and Anthropic did not make or approve this site.
