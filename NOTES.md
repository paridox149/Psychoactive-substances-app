# Notes for whoever changes this site next

A bilingual (English and Portuguese) harm-reduction reference on 50 psychoactive substances. Plain files, no build step: what is
published is what is written here. React 18 is used through `h(tag, properties, children)`, without JSX.

What will be built next, and in which order: `PLAN.md` in the repository. `CLAUDE.md` is the short briefing a session reads first;
it points back here.

## Rules

- Doses, verdicts, risk scores, warnings, emergency steps and sources change only when the owner asks for that change and a source
  supports it. Nothing is weakened by accident: a new rule may raise a verdict, never lower one.
- No dosing schedules, no advice on how to combine, no dose timers or calculators.
- Every text exists in both languages, `{ en, pt }`. Portuguese is Brazilian.
- "Nothing found" and "nobody has looked" are different claims and stay apart (kind `none` and `unknown`).
- The version goes up with every round of changes: `node tools/version.mjs 6.6 "What changed."` writes it everywhere in the files. The title
  of the Claude artifact is set when it is updated.
- Nothing the reader looks up is stored. Only settings and what is saved on purpose (substances, "My medicines") stay, on the device, under the key
  `psychoactive-guide`. Keep that key and its field names, or readers lose their settings.
- A shared link never says who made it or what they take, leaves the address once it is read, and is refused if one name in it is unknown: a mix
  with one missing would look safer than it is.
- "Read aloud" uses only voices with `localService`: others send every sentence to a company. It speaks what stands on the page, and never changes a number.
- In the vertical layout the page never moves sideways. Nothing may be wider than the screen.

## Where things are

| To change | File |
| --- | --- |
| one substance: texts, doses, side effects, timeline, sources, reagent tests, long-term harm | `data/substances/<id>.js` |
| metrics, groups, cross-tolerance | `data/shared.js` |
| prescription medicines (only for mixes); what can go on the list "My medicines" (`MY_MEDICINES`) | `data/medicines.js` |
| emergency signs, steps, numbers, recovery position | `data/emergency.js` |
| words of the interface | `js/text.js` (`UI.en`, `UI.pt`) |
| verdicts of combinations | `js/combinations.js` |
| the four risk bars | `js/risk.js` |
| drawings of the specimens | `js/drawings.js` (`SPECIMEN`) |
| search and order of the list | `js/search.js` |
| words the search knows besides the names: everyday names, names without an entry, words of danger, parts of a page | `data/words.js` |
| technical terms and their explanations | `data/terms.js` |
| how a term is found in a text; the card that explains it | `js/terms.js`; `js/ui/terms.js`, `css/terms.css` |
| settings, small helpers, movement | `js/ui/helpers.js` |
| icons, chips, folds, sections | `js/ui/parts.js` |
| charts | `js/ui/charts.js` |
| list with search and filters | `js/ui/finder.js` |
| what a search leads to besides an entry: Emergency, a mix, a part of a page | `js/ui/answers.js` |
| panels, settings, essentials, enlarged drawing | `js/ui/panels.js` |
| the page of one substance | `js/ui/explore.js` |
| "My medicines": the warnings at the top of every substance page, with the sources of its one sentence of advice | `Medicines` in `js/ui/explore.js`; the panel to choose them: `"meds"` in `js/ui/app.js` |
| the short view: which sections fold, and what of them stays | `fold()` in `js/ui/app.js`; `folded` in `js/ui/explore.js` |
| the other tabs | `js/ui/compare.js`, `mix.js`, `durations.js`, `emergency.js` |
| what the app does when the reader chooses something, the keyboard, and how the parts are put together | `js/ui/app.js` |
| what the app remembers: settings, saved substances and medicines, message, finders, open panel, Back button, substance, Compare, Mix | `js/ui/state.js` |
| the lists the app is built on, and the screen given when something breaks | `js/ui/shell.js` |
| where the reader is on the page: heights of the bars, the section being read, swiped pages, going to a place and back | `js/ui/screen.js` |
| what the bars look like, the message at the foot, the button back to the top | `js/ui/chrome.js` |
| what puts the app on the page, and the notice naming a file that did not arrive | `js/ui/start.js` |
| the opening animation | `js/intro.js`, `css/intro.css` |
| the living background of one substance | `js/backgrounds/<id>.js`; what all share: `js/backgrounds/shared.js` |
| how the backgrounds are shown, and what lets them through | `js/ui/backdrop.js`, `css/backdrop.css` |
| use without internet, new versions, "Without internet" in Settings | `sw.js`, `js/ui/offline.js` (with its texts) |
| name and icon on the home screen | `manifest.webmanifest`, `manifest.pt.webmanifest`, `icons/` (drawn by `tools/icon.mjs`) |
| Share: the link to a substance, mix or comparison, and what opens it | `js/ui/share.js`; read by `js/ui/start.js` |
| "Read aloud": which voice, what is read and in which words, the mark, the bar at the foot | `js/ui/read.js`, `css/read.css` |
| what a messenger shows with a link: picture and words | `icons/share.jpg` (`node tools/icon.mjs share`); `og:` in `index.html` |
| colours, page, pressed states | `css/base.css` |
| bars | `css/bars.css` |
| sections of Explore | `css/explore.css` |
| list, panels, settings, emergency | `css/panels.css` |
| Compare, Durations | `css/views.css` |
| tablets, landscape, computers | `css/wide.css` |
| movement, high contrast, printing | `css/motion.css` |
| the two embedded fonts | `css/fonts.css` |
| tests and helpers (not part of the site) | `tools/`, explained in `tools/README.md` |

The files share one global scope and load in the order of `index.html`; so do the styles, where later files adjust earlier ones.

Two helpers used all over the app do not sit where their name would suggest. `byId(id)`, in `js/text.js`, finds a substance, and only
a substance: for anything that can appear in a mix, medicines included, use `entById(id)` and `allEntities()` from `data/shared.js`,
or a medicine is silently not found. `tone(colour, theme)`, in `js/drawings.js`, turns a substance's one colour into the shades that
stay readable in that theme.

## How a verdict is reached

`comboFor(a, b)`: a pair with its own entry (`COMBO_OVERRIDE_RAW`) keeps its wording, but the rules (`COMBO_RULES`, by properties) can
raise it. Then `COMBO_FLOOR` (minimum for anything mixed with a very dangerous substance) and `PAIR_FLOOR_RAW` (pairs checked against
TripSit's chart) can raise it again. `REDOSE` covers taking more of the same. Every step only raises.

A pair no rule matches is `unknown`, never `lowrisk`: a missing rule says nothing about the pair. `lowrisk` needs an entry of its own with the
study in `src`. `tools/combos.mjs` tests this for every pair.

## More, only when the task needs it

This file is the part every change needs. The rest is in `notes/`, one subject per file. Open only the one the task is about.

| Subject | File | Read it |
| --- | --- | --- |
| A substance | [notes/substance.md](notes/substance.md) | before adding or editing the entry of a substance |
| The search | [notes/search.md](notes/search.md) | before changing the search, or when it reads something wrongly |
| Technical terms in plain words | [notes/plain-words.md](notes/plain-words.md) | before adding or changing the explanation of a term, or where terms are marked |
| The opening | [notes/opening.md](notes/opening.md) | before changing the opening animation |
| The living backgrounds | [notes/backgrounds.md](notes/backgrounds.md) | before changing a moving background or how it is shown |
| Without internet | [notes/offline.md](notes/offline.md) | before changing `sw.js`, or when files are loaded in a new way; how to end it |
| Changing it from a chat | [notes/publishing.md](notes/publishing.md) | before testing, publishing or updating the artifact |
| What is sold: lab results to compare with | [notes/street-supply.md](notes/street-supply.md) | before writing about adulterants |
| Planned: clinical layer (for mental-health professionals) | [notes/clinical.md](notes/clinical.md) | only when the clinical layer is worked on |
| History | [notes/history.md](notes/history.md) | only to look up what an earlier version changed; `tools/version.mjs` writes it |
