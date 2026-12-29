# What people told us, and what we changed

The site went online on 28 December 2026. Here stands every answer of a person who tried it, also the unpleasant ones, with what we did about it. Teams are named only when they said yes. The answers came in Russian, the translation is ours.

| When | Who | What they said | What we changed | Commit |
| --- | --- | --- | --- | --- |
| 29 December | Programmer of an FTC team, who would rather not be named | “I tried to write our old problems. It found them, and on the whole I think it would have helped.” “I asked 2 questions, in my opinion everything is right.” “Everything is clear.” Would you open it at a competition? “Not now, because the answers are very basic, honestly, many know this. But if I were only starting, it would really help me. The site is convenient.” | 20 deeper checks for 18 of our problems: current of each motor, loop time, traces in the log file and more, each with a quote from its page. “I know the basics” skips the simple ones, and all deep ones stand at [#/deep](https://aidybln.github.io/ftc-repair/#/deep) | [3a51b9b](https://github.com/Aidybln/ftc-repair/commit/3a51b9b) |
| 29 December | Member of another FTC team | “A very cool site. But unfortunately we have no robot yet. I think I can do the test in about 15 to 20 days. Otherwise we would gladly help you to test the site.” The programmer above had no robot at hand either. | A practice without a robot: our 3D robot breaks in nine ways, and one looks for the cause with the same steps as on a real one. It opens at [#/practice](https://aidybln.github.io/ftc-repair/#/practice) | [60c5c1b](https://github.com/Aidybln/ftc-repair/commit/60c5c1b) |
| 29 December | Leader of two FTC teams (we have not asked yet whether we may name them) | “Why do you have a claw and servo?” “In BIOBUZZ an intake and shooter are more relevant.” “A stopper would fit instead of the servo.” | We read the Competition Manual: in this season robots launch balls into the hive and put them into flowers, so the leader is right. Our 3D robot now has an intake, a shooter and a stopper instead of the claw, and the lift carries a chute for the flowers. The servo is still there, because it moves the stopper. Three new problems with 14 checks: balls fly too short, balls get stuck in the intake, the stopper lets a ball through too early | [80b2648](https://github.com/Aidybln/ftc-repair/commit/80b2648) |

**What we learned from the first answers.** Two of the three people could not try the site on a robot, because they had none at hand. So the practice is a way to test it without one: our 3D robot breaks, and one looks for the cause with the usual checks. It acts out nine prepared faults. It does not calculate physics, and it does not replace a trial on a real robot, which is still missing.

Do you want to be in this table? [Tell us](https://github.com/Aidybln/ftc-repair/issues/new?title=Feedback), in English, Russian or Kazakh.

## Reviews by AI

On the first day no person from FTC had seen the site yet, so AI reviewers with different tasks tried to break it: checking facts against the official pages, reading the Russian and Kazakh texts, using it on phone and laptop sizes, reading the code, judging the pictures. They found many things. The ones that mattered most:

| What they found | What we changed |
| --- | --- |
| The language model of 60 MB found the right problem in 75 of 85 questions, a plain search by letters in 74 | Our own small model of 270 KB took its place |
| The AI had looked better than it was: 89 percent on open questions, 69 on a sealed exam | It learned from 7 000 new sentences, now 85 percent on the sealed exam. The page "About" shows the weak results too |
| Unsafe steps, for example a charger plugged into the hub, or a fuse changed without looking for the cause | Every step was compared with its source again |
| Two meanings of the blue light were wrong | Corrected from the light codes of REV Robotics |
| Words about an injury were ignored while somebody was still typing | They come before the AI now. With 420 sentences that the list had never seen: 197 of 240 caught, 8 false alarms in 180. It has learned from the misses since. On 126 harder new sentences it caught 41 of 63, with 4 false alarms in 63 |
| The log reader did not know the messages of the current FTC software | Its texts now come from the source of versions 8.0 to 12.0 |
| On a phone the way to the red page lay below the screen | "SOS" stands at the top of every page |
| A guess of the AI looked like a fact | It says "A guess of our AI" |
| Words such as "mecanum" stood in the checks but could not be found | Search for words, and a page with all problems |
| Opening a second robot log left programs of the first one in the list, and lines that Android had written twice were counted twice | Repaired, a test holds it. One public log fell from 66 programs to 33 |
| 7 checks had no source at all, 12 only a forum | An AI researcher looked for official pages: 2 and 8 were left. The deeper checks of 29 December brought 4 more from the forum |

On 29 December three AI judges went through the whole project by the criteria of the hackathon: one as an FTC student with faults from public threads, one as an engineer, one as a busy member of the jury. What they found, repaired the same afternoon:

| What they found | What we changed |
| --- | --- |
| Ordinary mechanics was missing. "Chain came off", "belt slipping" and "lift falls down when power off" led nowhere, "odometry" and "ESD" found nothing | Three new problems with 18 checks: a chain, belt or string that slips, a lift that falls down, an autonomous that ends somewhere else every time. A list of words leads to them, because the AI has not learned them |
| 11 of 29 problems had no deeper check, among them the most frequent one, "One motor does not turn" | Deeper checks for ten of them. For the hub that keeps blinking blue nothing good enough was found |
| The black box put a line of the program under a lost connection, although the program was not at fault | Such a line now stands only under errors of the program. A test holds it |
| The history said "This helped" about checks that only find the cause | It now asks what the cause was, and reminds the team of it the next time |
