# What people told us, and what we changed

The site went online on 28 December 2026. Here stands every answer of a person who tried it, also the unpleasant ones, with what we did about it. Teams are named only when they said yes.

| When | Who | What they said | What we changed | Commit |
| --- | --- | --- | --- | --- |
| | | *No answer yet.* | | |

Do you want to be in this table? [Tell us](https://github.com/Aidybln/ftc-repair/issues/new?title=Feedback), in English, Russian or Kazakh.

## Before that: reviews by AI

No person from FTC had seen the site yet, so AI reviewers with different tasks tried to break it: checking facts against the official pages, reading the Russian and Kazakh texts, using it on phone and laptop sizes, reading the code, judging the pictures. They found many things. The ones that mattered most:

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
| 7 checks had no source at all, 12 only a forum | An AI researcher looked for official pages: now 2 and 8 |
