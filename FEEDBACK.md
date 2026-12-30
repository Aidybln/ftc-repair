# What people told us, and what we changed

Four people from FTC teams answered on 29 December 2026, the first day after the site went online. After every answer the site changed on the same day, and the commits show the times. Here stands everything they said, also the unpleasant things. The answers came in Russian, the translation is ours. Teams are named only when they said yes to it.

| Who | What they said | What we changed | Commit |
| --- | --- | --- | --- |
| Programmer of an FTC team, who would rather not be named | “I tried to write our old problems. It found them, and on the whole I think it would have helped.” “Everything is clear.” Would you open it at a competition? “Not now, because the answers are very basic, honestly, many know this. But if I were only starting, it would really help me. The site is convenient.” | Deeper checks for those who know the basics: 20 on the same day, 43 by now. Current of each motor, loop time, traces in the log file, each with a quote from its page. “I know the basics” leads straight to them, and all of them stand at [#/deep](https://aidybln.github.io/ftc-repair/#/deep) | [3a51b9b](https://github.com/Aidybln/ftc-repair/commit/3a51b9b) |
| Member of another FTC team | “A very cool site. But unfortunately we have no robot yet. I think I can do the test in about 15 to 20 days. Otherwise we would gladly help you to test the site.” | A practice without a robot: our 3D robot breaks in nine ways, and one looks for the cause with the same steps as on a real one, at [#/practice](https://aidybln.github.io/ftc-repair/#/practice) | [60c5c1b](https://github.com/Aidybln/ftc-repair/commit/60c5c1b) |
| Leader of two FTC teams | “Why do you have a claw and servo?” “In BIOBUZZ an intake and shooter are more relevant.” “A stopper would fit instead of the servo.” | The Competition Manual says the same: this season robots launch balls. Our 3D robot has an intake, a shooter and a stopper now, and the site three new problems with 15 checks: balls fly too short, balls get stuck, the stopper lets a ball through | [80b2648](https://github.com/Aidybln/ftc-repair/commit/80b2648) |
| A team that tested the site | “The site does not ask enough clarifying questions and goes over to general advice rather quickly. Some instructions are not quite clear, above all for beginners. Not all sources fully confirm the recommendations.” “On the whole the site is useful, the idea is good.” | Questions that narrow the fault down, 75 steps in clearer words, better sources, two new problems. The story is below | [f2475e3](https://github.com/Aidybln/ftc-repair/commit/f2475e3) [2dba762](https://github.com/Aidybln/ftc-repair/commit/2dba762) |

![The robot before and after the words of a team leader: a claw, then intake and shooter](docs/intake.jpg)

## One test, step by step

To test the site, the fourth team described this fault: *during a match the motors of the robot sometimes stop working, although the Driver Hub stays connected.* The site found the group “Motor and wheel”, but no cause. It offered four general checks: restart, another battery, unplug everything, update. The team did all four, none helped, and at the end the site sent it to the volunteers of the event. It liked that the site is simple, goes step by step, has pictures, asks after every check whether it helped, and keeps a history that can be saved to a file.

![The same sentence before and after: a guess that sounds sure, then a question that narrows the fault down](docs/questions.jpg)

| What the team missed | What the site does now |
| --- | --- |
| Clarifying questions | When the words do not name one fault, the site asks: what happened just before, what made the robot work again, what the Driver Station says. At most five questions. As soon as twelve or fewer faults are possible, their number stands above the question. It can rise again when an answer contradicts the ones before. At the end the site names the fault and repeats the answers that speak for it |
| The exact cause | “Motors stop now and then, but the robot stays connected” is a problem of its own with eight checks: a gamepad that lost its contact, the message on the Driver Station, voltage, cables between the hubs, a loose motor plug, heat, the log file, a loop that waits. When no check helped, the page goes on with the next cause that fits the answers |
| Instructions that a beginner understands | An AI read all 187 steps as a beginner would and found 85 unclear. 75 steps have new words now: where to tap, how to see that it worked, and what to do if it did not. “No motor turns” begins with INIT and the start button, because that is the most ordinary cause |
| Sources that prove the advice | The example of the team was right: “charge batteries before a match” does not say why a new battery should help now. The same audit compared every step with its quote: 76 quotes did not prove their step completely. 69 quotes are new, and 30 more steps got a better reason or source. Where the page only speaks about the subject, the step is marked as our conclusion: 84 are marked so, 69 before |

An AI reviewer then played 53 cases of teams with these questions and answered as such a team would. The right fault came first in 37 of them. After its corrections it is 44. These are played cases, not measurements on robots, and the team has not tried its fault again yet.

**Two of the four people had no robot at hand.** That is why the practice exists. It acts out nine prepared faults. It does not calculate physics, and it does not replace a trial on a robot, which is still missing.

Do you want to be in this table? [Tell us](https://github.com/Aidybln/ftc-repair/issues/new?title=Feedback), in English, Russian or Kazakh.

## Tests by AI

The reviewers here were new sessions of Claude, the same AI that wrote the checks. They did not know our conversation, but they can share its blind spots. So we count this as testing, not as feedback.

<details>
<summary>What they found, and what we repaired</summary>

**28 December, before anybody from FTC had seen the site.** Reviewers compared facts with the official pages, read the Russian and Kazakh texts, used the site on phone and laptop sizes, read the code and judged the pictures.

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
| Opening a second robot log left programs of the first one in the list, and lines that Android had written twice were counted twice | Repaired, a test holds it. One public log fell from 66 programs to 33 |

**29 December, afternoon.** Three AI judges went through the project by the criteria of the hackathon.

| What they found | What we changed |
| --- | --- |
| Ordinary mechanics was missing. "Chain came off", "belt slipping" and "lift falls down when power off" led nowhere | Three new problems with 18 checks: a chain, belt or string that slips, a lift that falls down, an autonomous that ends somewhere else every time |
| 11 of 29 problems had no deeper check, among them "One motor does not turn" | Deeper checks for ten of them |
| The black box put a line of the program under a lost connection, although the program was not at fault | Such a line now stands only under errors of the program. A test holds it |
| The history said "This helped" about checks that only find the cause | It now asks what the cause was, and reminds the team of it the next time |

**29 December, evening: intake, shooter and stopper.** Six reviewers in two rounds found 65 things.

| What they found | What we changed |
| --- | --- |
| Flywheel and rollers on the screen turned backwards, and a ball that fell short dropped through the intake | They turn the way that the ball goes. Two tests hold it |
| The checks knew one kind of ball. BIOBUZZ has two, pollen with 7.1 cm and nectar with 9.1 cm | The checks for intake and shooter name both |
| A flywheel goes on turning when the power is gone, and the checks did not say so | "Wait until the flywheel stands still" and "Nobody may stand in front of the robot" |

**29 December, night: questions and clearer steps.** One critic used the published site like a team, two reviewers checked the questions, the facts and the translations.

| What they found | What we changed |
| --- | --- |
| "We press INIT but the robot does not move" got a sure answer that says the opposite: "The robot moves as soon as you press INIT" | A word rule leads to "No motor turns". The first check there is the start button |
| "Brownout" and "app is obsolete" found nothing | Both words are known, and an obsolete app is a problem of its own |
| On a phone the picture stood between the instruction and its explanation: on 91 of 197 check pages not one line of the explanation was visible | The text comes first now, the picture after it |
| The questions took a weak battery for something else as soon as the team saw no message | New weights and four new answers, for example "Another battery" |
| One Kazakh answer had said the opposite of the English one | Corrected, with 22 more Kazakh and 9 Russian sentences |

**30 December, morning: a full run.** Four testers and a script went through every page, the ways of a user, the code and the texts, also in the engines of Safari and Firefox. They found 34 bugs, none of them broke the site, and all are repaired.

| What they found | What we changed |
| --- | --- |
| "Show the next cause that fits" could lead back to the fault whose checks had just failed | A fault that was ruled out stays away. A test holds it for all 37 |
| "The fire button does not work" opened the page for a fire, and "got a shock from the charger" opened nothing | Both corrected. All other sentences about danger give the same answer as before |
| Three steps with hands in the robot did not say that it must be off, 13 steps in the code did not name the laptop | They do now |
| In three lessons of the practice the cause did not fit what the robot had shown | It fits, and a lesson ends with the cause in one sentence |

</details>
