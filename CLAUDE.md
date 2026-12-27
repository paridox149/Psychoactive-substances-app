# Briefing for whoever changes this repository

A bilingual (English and Portuguese) harm-reduction reference on 50 psychoactive substances. Plain HTML, CSS and JavaScript, no
build step: what is published is what is written here. React 18 is used through `h(tag, properties, children)`, without JSX.

**Read [NOTES.md](NOTES.md) before changing anything.** It holds the table of which file to change for what, how a verdict is
reached, and an index of `notes/`: one short file per subject (a substance entry, the search, publishing and so on). Open only the one
the task is about. [PLAN.md](PLAN.md) says what is built next and what is already done; read it when choosing or finishing an idea, and
mark the idea there, with its version, in the commit that finishes it.

## What must not be weakened

- Doses, verdicts, risk scores, warnings, emergency steps and sources change only when the owner asks for that change and a
  source supports it. A new rule may raise a verdict, never lower one.
- `node tools/changes.mjs` ends with an error when a verdict, a danger or a risk bar got milder. That error is the point. Find
  what caused it; never work around it.
- No dosing schedules, no advice on how to combine, no dose timers or calculators.
- Every text exists in both languages, `{ en, pt }`. Portuguese is Brazilian.
- Keep the storage key `psychoactive-guide` and its field names, or readers lose their settings. Nothing a reader looks up is
  ever stored.
- In the vertical layout the page never moves sideways. Nothing may be wider than the screen.

## Before pushing

1. `node tools/check.mjs` and `node tools/changes.mjs`. Both take a second and need nothing but Node.
2. `node tools/run.mjs`, and `node tools/run.mjs full` after a change to the design, the layout or the opening. These need a
   browser: see [tools/README.md](tools/README.md).
3. `node tools/version.mjs <version> "What changed."` when a file the site serves has changed.

## Style

Prettier with the settings in `.prettierrc`: 140 columns, no parentheses around a single arrow argument, no trailing commas.
Not every file matches it exactly: `data/substances/` and the CSS are wrapped by hand, and `.prettierignore` keeps the
formatter away from the CSS, `js/backgrounds/` and `js/vendor/`. Format only what you touch. Never run a formatter over the whole
repository: it would rewrite files nobody changed and bury the real change.
