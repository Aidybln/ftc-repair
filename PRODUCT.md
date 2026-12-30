# Solid Green: short product description

**Site:** https://aidybln.github.io/ftc-repair/

**Code:** https://github.com/Aidybln/ftc-repair

**Challenge:** 01, robot repair assistant

**Purpose.** Between two matches an FTC team can have five minutes to find out why its robot does not work. The answers are scattered over dozens of pages and forum threads. Solid Green brings them together: it helps the team to find the cause step by step and remembers what helped last time.

**Main features**

- Describe the fault in your own words, tap a part of the 3D robot, or choose the color of the status light. The robot on the screen acts the fault out, so that a beginner can compare it with the robot on the table.
- When the words do not name one fault, the site asks up to five questions, for example what happened just before. Every answer changes what is still possible, and at the end it says which fault fits best and why.
- 201 checks, one at a time, for 37 problems and for the case that none of them fits: what to do, where to look, and which page says so. Every check is marked as official, a conclusion, a tip from the forum or a suggestion of an AI. 43 of them go deeper, for teams that know the basics.
- A history of repairs: what broke, what the cause was, what helped, how long it took, and which part keeps breaking.
- The black box reads the log file of the robot in the browser and plays it on the 3D robot.
- No robot at hand? In the practice our 3D robot breaks in nine ways: https://aidybln.github.io/ftc-repair/#/practice
- Words about smoke, fire or an injury open a red page with the first steps.
- English, Russian and Kazakh. Works on phones and, after the first visit, without internet.

**The AI.** Cone 160K is a small model of our own, trained from zero. It chooses problems from our list and never writes advice. It knows 29 of the 37 problems, a list of words finds the other eight. On a sealed exam of 285 questions the right problem came first in 85 percent, on questions from the FTC forum and GitHub in 76 percent.

**Tested and changed.** The site went online on 28 December. Four people from FTC teams have answered so far, and the site changed after every answer: deeper checks, a practice without a robot, a robot with intake, shooter and stopper, questions that narrow the fault down and clearer steps with better sources. Every answer and every change: https://github.com/Aidybln/ftc-repair/blob/main/FEEDBACK.md

**Known limitations**

- No FTC mentor has checked the advice yet, and nobody has repaired a robot with it. The AI assistant Claude wrote the checks from official pages and threads of the FTC forum. A script looks for the quotes on these pages; a few from PDF files and pictures were compared by eye.
- It does not see the robot and cannot confirm a cause.
- It is written for the REV Control Hub, Expansion Hub and Driver Hub.
- The list of danger words does not know every sentence. "SOS" at the top of every page opens the red page too.
- The history stays on one device until it is saved to a file.

Made by team ClaudeRunners, a student together with the AI assistant Claude, for the 4TUNA Hackathon, December 2026. FIRST, REV Robotics and Anthropic did not make or approve this site.
