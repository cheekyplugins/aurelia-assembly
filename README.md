# The Assembly of the Coast

A timed crisis game for the F2i Great Game of Aurelia (Inholland, Business Innovation). One main screen on the projector, one laptop per Cabinet. Four crises, two hours, scored automatically.

## Running a lesson

1. **Main screen:** open the site, choose *Main screen*, then *Start a new game*. The projector shows the web address and a four-letter game code.
2. **Teacher controls** (bottom right): *Show PINs* and hand each Cabinet its four-number PIN. Don't do this on the projector.
3. **Each Cabinet:** open the site on one laptop, choose *Join as a Cabinet*, and enter the game code, its nation and its PIN. Its tile lights up on the main screen.
4. Press **Start the Assembly now**. Nothing pauses the clock, but the teacher controls can add a minute, take one away, or skip to the next stage.

**Each crisis (25 minutes):** 2 minutes of breaking news, 15 in Cabinet (a twist lands at minute 8), 4 to submit answers, then a 4-minute reveal. Each Cabinet answers five questions: the joint motion, its first move, who it turns to, its own dilemma, and its solution in one sentence. The main screen scores everything and shows the results; the next crisis opens with what the last vote changed.

**Preview:** *Preview at 20×* runs the whole two hours in six minutes, to check the setup.

## Changing the game

- `data.js`: all the text, crises, questions, and what each answer does to the stats. Effects are written like `"well:2 pros:-1"`.
- `sim.js`: the scoring rules (a motion passes with five votes; mutual picks make a pact; an empty chair costs Prestige and Wellbeing).
- `game.js`: the screens and the live link. `style.css`: the look.
- Starting stats are the results of the last Assembly (1 Dec). They can also be edited on the main screen before you start.

## Firebase

The live link is a free Firebase Realtime Database (project `aurelia-assembly`). Paste `database.rules.json` into *Realtime Database → Rules* and publish. Without it, test mode switches off after 30 days and the game stops working. The rules stop one Cabinet answering for another. They don't stop a determined student with developer tools: it's a classroom game, not a bank.
