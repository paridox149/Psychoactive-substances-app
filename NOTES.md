# Notes for whoever changes this site next

A bilingual (English and Portuguese) harm-reduction reference on 50 psychoactive substances. Plain files, no build step: what is
published is what is written here. React 18 is used through `h(tag, properties, children)`, without JSX.

## Rules

- Doses, verdicts, risk scores, warnings, emergency steps and sources change only when the owner asks for that change and a source
  supports it. Nothing is weakened by accident: a new rule may raise a verdict, never lower one.
- No dosing schedules, no advice on how to combine, no dose timers or calculators.
- Every text exists in both languages, `{ en, pt }`. Portuguese is Brazilian.
- "Nothing found" and "nobody has looked" are different claims and stay apart (kind `none` and `unknown`).
- The version goes up with every round of changes, in three places: `VERSION` in `js/ui/helpers.js`, the title in `index.html`, and the
  title of the artifact.
- Nothing the reader looks up is stored. Only settings and what is saved on purpose stay, on the device, under the key
  `psychoactive-guide`. Keep that key and its field names, or readers lose their settings.
- In the vertical layout the page never moves sideways. Nothing may be wider than the screen.

## Where things are

| To change | File |
| --- | --- |
| one substance: texts, doses, side effects, timeline, sources, reagent tests, long-term harm | `data/substances/<id>.js` |
| metrics, groups, cross-tolerance | `data/shared.js` |
| prescription medicines (only for mixes) | `data/medicines.js` |
| emergency signs, steps, numbers, recovery position | `data/emergency.js` |
| words of the interface | `js/text.js` (`UI.en`, `UI.pt`) |
| verdicts of combinations | `js/combinations.js` |
| the four risk bars | `js/risk.js` |
| drawings of the specimens | `js/drawings.js` (`SPECIMEN`) |
| search and order of the list | `js/search.js` |
| settings, small helpers, movement | `js/ui/helpers.js` |
| icons, chips, folds, sections | `js/ui/parts.js` |
| charts | `js/ui/charts.js` |
| list with search and filters | `js/ui/finder.js` |
| panels, settings, essentials, enlarged drawing | `js/ui/panels.js` |
| the page of one substance | `js/ui/explore.js` |
| the other tabs | `js/ui/compare.js`, `mix.js`, `durations.js`, `emergency.js` |
| bars, tabs, layouts, keyboard, Back button | `js/ui/app.js` |
| the opening animation | `js/intro.js`, `css/intro.css` |
| colours, page, pressed states | `css/base.css` |
| bars | `css/bars.css` |
| sections of Explore | `css/explore.css` |
| list, panels, settings, emergency | `css/panels.css` |
| Compare, Durations | `css/views.css` |
| tablets, landscape, computers | `css/wide.css` |
| movement, high contrast, printing | `css/motion.css` |

The files share one global scope and load in the order of `index.html`; so do the styles, where later files adjust earlier ones.

## A substance

One file, one call: `substance({ ... })`. To add one, copy the file of a similar substance, change everything in it, and add a line for
it in `index.html` where it should appear in the list. Nothing else is needed: search, comparison, mixes, durations and emergency pick
it up by themselves.

- `id`: small letters, digits, `_`. Never changes afterwards; saved lists and pairs refer to it. `cat`: a group from `CATS`.
- `color`: one hex colour. Readable shades for both themes are worked out from it.
- `name`: a part in brackets is shown smaller. `aka`: other names, for the search. `unit`: shown under each dose range.
- `look`: `forms` (`k` is a drawing from `SPECIMEN`, `c` its colour, or two as `#aaaaaa|#bbbbbb`, and a label), a description, and
  `warn`: why looks prove nothing.
- `doses`: `low`, `med`, `high`, each with `range`, `fx` (what it feels like) and `m`: 21 whole numbers from 0 to 5, in the order of
  `METRICS`.
- `se`: side effects. `l` lists the dose levels where it applies (`"23"` = medium and high), `d: 1` marks a danger that needs help, then
  `[title, text]` in each language.
- `timeline`: strength from 0 to 100 at each time, for the three levels. `timeUnit` is the unit of times written without one.
- `meta`: the facts table. `dep` and `toxScore` from 0 to 5. `durationMin` is the upper end of the main duration range in minutes,
  leaving out special cases in brackets such as "12 h (ER)"; it orders the Durations tab, so every entry follows the same rule.
- `micro` (optional): what is known about very small amounts. It describes evidence, never a schedule.
- `emgKey` (optional): the emergency steps to show, if not those of its group.
- `reagents` (optional): reagent tests, `c` is roughly the colour the reagent turns.
- `mixing`: what it does that matters in a mix. The words are explained in `PROP_LABELS` and used by `COMBO_RULES`.
- `longTerm`: physical harm of long use. `sev` 0 none documented, 1 mild or reversible, 2 serious, 3 disabling or irreversible.
- `lasting`: psychological effects that outlast the drug, `sev` 0 to 5; `kind` picks the sentence in `LASTING_REASON`, `txt` replaces it.
- `sources`: `ref`, `url` and what it supports.

## The opening

An eye whose iris is made of the patterns people report under psychedelics (Klüver's form constants). The pupil dilates and the guide
appears through it. It plays when the page is opened, not on reload or Back, and never with reduced motion or with Animations off in
Settings. It covers the loading time: the app calls `OPENING.ready()` once it is on the page. Any tap or key skips it, and its Emergency
button goes straight to the emergency steps. Keep three things when changing it: brightness at any point rises and falls at most twice a
second (people with photosensitive epilepsy), the site is never covered for long if something fails, and nothing but its own files is needed.
`window.INTRO = false`, set before it runs, leaves it out in tests.

## How a verdict is reached

`comboFor(a, b)`: a pair with its own entry (`COMBO_OVERRIDE_RAW`) keeps its wording, but the rules (`COMBO_RULES`, by properties) can
raise it. Then `COMBO_FLOOR` (minimum for anything mixed with a very dangerous substance) and `PAIR_FLOOR_RAW` (pairs checked against
TripSit's chart) can raise it again. `REDOSE` covers taking more of the same. Every step only raises.

## Changing it from a chat

The site is kept in two places with the same files: the public one, https://paridox149.github.io/Psychoactive-substances-app/, which GitHub
Pages serves from the `main` branch of `paridox149/Psychoactive-substances-app`, and a private Claude artifact with the same title. A change
goes to both. Read only the files the table above names, change those, and leave all others alone: both links stay the same and the versions
before are kept. GitHub Pages needs a minute or two, and browsers may keep the old files for about ten minutes. An open artifact page
reloads by itself and returns to the same place.

The public page asks search engines not to list it (`robots` in `index.html`). The code is public: no names, notes about people or keys in it.

## After a change

1. Open the site with `#check` at the end of the address. It checks that every entry is complete, in both languages, with known drawings,
   properties and ids, and that all pairs have a verdict. The same function can be run without a browser: `checkData(true)`.
2. Look at the page at 390 px and at 1280 px, in both languages and themes, vertical and horizontal, at 80% and 160% text size.
3. A changed verdict: compare all pairs before and after. Only the intended ones may differ, and none may be lower.

A file that does not load is named at the bottom of the screen; if the guide cannot open at all, the page says so and shows the
emergency numbers.

For a copy that works without internet, put all files into one HTML page in the order of `index.html`.

## Planned: clinical layer (for mental-health professionals)

The steps are independent. Rules for each: additive only; never weakens an existing warning or verdict; every clinical claim carries its
evidence tier, [established], [mixed] or [thin]; the scope limit is shown in the app (reference material, not a diagnostic instrument;
detox and medication decisions need a physician); both languages.

1. Withdrawal and detox safety. Per substance: onset, peak and duration of withdrawal, symptoms, and a danger class: life-threatening
   (alcohol, benzodiazepines, z-drugs, GHB), medically serious, distressing but not dangerous (opioids, stimulants), minimal. Must
   include the risk of overdose from lost tolerance after any break from opioids. Sources: ASAM, WHO, Cochrane.
2. Substance-induced psychiatric presentation. Which syndromes each one induces or mimics, the usual time course, and what separates it
   from a primary disorder, including symptoms that persist past about a month of abstinence. Source: DSM-5-TR.
3. Psychiatric medication interactions. Beyond SSRI, SNRI, MAOI, lithium and stimulants: tricyclics, valproate, lamotrigine,
   antipsychotics (QT), bupropion (seizures), naltrexone, buprenorphine, disulfiram, trazodone, mirtazapine, quetiapine, prescribed
   benzodiazepines. Through the existing properties and `COMBO_RULES`.
4. Function of use and clinical context. What people commonly report it doing for them, documented comorbidity, and what makes stopping
   hard. Reported patterns, never a diagnosis.
5. Recovery after stopping. What improves and when: sleep, mood, thinking, pleasure.
6. Clinician mode and screening reference. A switch that shows these layers, off by default, and a reference of validated instruments
   (ASSIST, AUDIT-C, DAST-10, SDS, CIWA-Ar, COWS): what each measures and its limits. The app never scores anyone.

Also open: checking the doses and durations of all 50 against the literature. They agree with each other, but an error shared by all
would not show. Opioids and benzodiazepines matter most.

## History

- 6.4, December 2026. Opening animation.
- 6.3, December 2026. Vertical layout locked (a glow behind the specimen had made the page wider than the phone). New look, bars, search,
  saved list, Mix check with undo, kept reading place, landscape rail, larger-text support, keyboard and screen readers. Reasons in the
  risk card are no longer cut off. In Portuguese, the emergency steps name the local number outside Brazil. Turned from one file into
  this site. Doses, verdicts, risk scores, warnings and sources are those of 6.2, compared by script.
- 6.2. Texts, sources and verdicts checked against the literature: 66 links replaced, 99 verdicts raised, none lowered, about 40 facts
  corrected, emergency steps rewritten one action per line.
- 6.1. New interface, effects per dose level, side effects one by one, what each substance looks like.
