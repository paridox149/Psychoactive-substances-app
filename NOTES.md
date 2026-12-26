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
| words the search knows besides the names: everyday names, names without an entry, words of danger, parts of a page | `data/words.js` |
| settings, small helpers, movement | `js/ui/helpers.js` |
| icons, chips, folds, sections | `js/ui/parts.js` |
| charts | `js/ui/charts.js` |
| list with search and filters | `js/ui/finder.js` |
| what a search leads to besides an entry: Emergency, a mix, a part of a page | `js/ui/answers.js` |
| panels, settings, essentials, enlarged drawing | `js/ui/panels.js` |
| the page of one substance | `js/ui/explore.js` |
| the other tabs | `js/ui/compare.js`, `mix.js`, `durations.js`, `emergency.js` |
| what the app does: which tab is open, what the reader chose, the keyboard, the Back button | `js/ui/app.js` |
| the lists the app is built on, and the screen given when something breaks | `js/ui/shell.js` |
| where the reader is on the page: heights of the bars, the section being read, swiped pages | `js/ui/screen.js` |
| what the bars look like, the message at the foot, the button back to the top | `js/ui/chrome.js` |
| what puts the app on the page, and the notice naming a file that did not arrive | `js/ui/start.js` |
| the opening animation | `js/intro.js`, `css/intro.css` |
| the living background of one substance | `js/backgrounds/<id>.js`; what all share: `js/backgrounds/shared.js` |
| how the backgrounds are shown, and what lets them through | `js/ui/backdrop.js`, `css/backdrop.css` |
| use without internet, new versions, "Without internet" in Settings | `sw.js`, `js/ui/offline.js` (with its texts) |
| name and icon on the home screen | `manifest.webmanifest`, `manifest.pt.webmanifest`, `icons/` (drawn by `tools/icon.mjs`) |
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

## A substance

One file, one call: `substance({ ... })`. `node tools/new.mjs <id> <group> --after <id>` starts one: an empty file with every field and its
line in `index.html`. Without the tools, copy the file of a similar substance, change everything in it, and add the line. Search,
comparison, mixes, durations and emergency pick it up by themselves. Its verdicts come from the rules at first: read them one by one
(`node tools/changes.mjs` lists them) and give a pair its own entry where the rules say too little.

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

## The search

`readQuery(text, lang)` in `js/search.js` reads what was typed: names, the longest first; words of danger; parts of a page; names the guide
does not have; and what is left, as a typing mistake or as not recognised. Its words are in `data/words.js`. Three rules:

- Nothing is guessed silently. A guess stands under "Did you mean" and Enter does not open it. A word that was not understood is named, or a
  mix would look checked without one of its parts.
- A name without an entry is never replaced by a similar one: MDA is not MDMA. When a name leads to the wrong entry, add it to `absent`.
  Under `more` belongs only what is certainly the same substance or in the class the entry describes.
- Words about suicide or self-harm (`crisis`) show the crisis line of the reader's country at once, with Emergency. Nothing is asked back.

`node tools/search.mjs --ask "alcohol xanax"` shows how something is read. When a search fails, add it to the cases in that file first.

## The opening

An eye whose iris is made of the patterns people report under psychedelics (Klüver's form constants). The pupil dilates and the guide
appears through it. It plays when the page is opened, not on reload or Back, and never with reduced motion or with Animations off in
Settings. It covers the loading time: the app calls `OPENING.ready()` once it is on the page. Any tap or key skips it, and its Emergency
button goes straight to the emergency steps. Keep three things when changing it: brightness at any point rises and falls at most twice a
second (people with photosensitive epilepsy), the site is never covered for long if something fails, and nothing but its own files is needed.
`window.INTRO = false`, set before it runs, leaves it out in tests. Everything it promises is written in `tools/opening.md`.

## The living backgrounds

Behind the page of a substance one canvas (WebGL) draws a moving picture that stands for what people report at the chosen dose: one file per
substance in `js/backgrounds/`, with `low`, `mid` and `high`. `tools/backgrounds.md` says how to make or change one and lists every trap met
so far; `node tools/look.mjs check <id>` tests one alone, `node tools/backdrop.mjs` tests them behind the real page. Keep these when
changing them:

- They take no room. Nothing in `css/backdrop.css` may give anything a size, a margin or a place. They do not follow the mouse or a finger,
  and nothing on the canvas depends on where the page stands: a phone scrolls the page ahead of every script.
- No spot gets lighter by a tenth of full brightness more than twice a second, and none turns to a saturated red (photosensitive epilepsy).
- Every text keeps its contrast. With Animations off or reduced motion they stand still; under a panel, after two minutes without a touch
  and in a hidden tab they rest. A slow device gets a coarser picture by itself.
- The guide never waits for them: their files come last in `index.html`. Without WebGL, or when a file does not arrive, the substance keeps
  the still glow it had before 6.9, without a message. A new substance has that glow until it gets a file of its own and a line there.
- A high dose is never made attractive as a goal. Where the guide's text says overdose, the picture gets darker, slower or emptier.

## Without internet

At the public address the guide keeps itself on the reader's device. It then opens without internet, and with a poor connection it does not
wait. The Claude artifact and the single file do none of this. `sw.js` does the work, `js/ui/offline.js` starts it and talks to the reader.

- There is no list of files to maintain. The copy holds `index.html` and everything that `index.html` and the styles name, so a file that is
  added, renamed or split is included by itself. A file loaded in another way (by a script, on demand) would be missing without internet.
  `node tools/check.mjs` reports such a file, and what `index.html` or a style loads from another address; `node tools/offline.mjs` opens
  every page without internet and would find the rest.
- A new version: at each opening the guide appears from the copy, and `sw.js` asks in the background whether `index.html` changed on the
  server. If it did, all files are fetched and compared. A new copy replaces the old one only when it is complete. The reader then sees a
  message with the button Update; without a tap the next opening shows the new version. During the opening animation it takes over by itself.
  Even a change without a new version number arrives this way.
- One file that cannot be fetched stops the whole update, and readers keep the version they have. The same happens when a network answers with
  a page of its own, or when GitHub still hands out some old files in the first minutes after a publication. The next opening tries again.
  After publishing, open the public page twice: the second time it must show the new version.
- `index.html` must keep its title with ` v` and the number: a page without it is not taken for the guide.
- The copy is the same for everyone and says nothing about what was opened. The storage is shared with the other sites of
  `paridox149.github.io`; `sw.js` touches only its own part.
- On an iPhone the app on the home screen has a storage of its own, so it must be opened once with internet. Safari can delete what a site
  stored after about a week of use without a visit; Apple exempts the home screen.
- Do not simply delete `sw.js`: it would stay on the readers' devices. To end this, publish the following as `sw.js`, and take
  `js/ui/offline.js`, its line in `index.html` and `h(Offline, …)` in `js/ui/panels.js` out:

```js
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e =>
  e.waitUntil(
    caches
      .keys()
      .then(all => Promise.all(all.filter(n => n.startsWith("guide " + self.registration.scope + " ")).map(n => caches.delete(n))))
      .then(() => self.registration.unregister())
  )
);
```

## How a verdict is reached

`comboFor(a, b)`: a pair with its own entry (`COMBO_OVERRIDE_RAW`) keeps its wording, but the rules (`COMBO_RULES`, by properties) can
raise it. Then `COMBO_FLOOR` (minimum for anything mixed with a very dangerous substance) and `PAIR_FLOOR_RAW` (pairs checked against
TripSit's chart) can raise it again. `REDOSE` covers taking more of the same. Every step only raises.

## Changing it from a chat

The site is kept in two places with the same files: the public one, https://paridox149.github.io/Psychoactive-substances-app/, which GitHub
Pages serves from the `main` branch of `paridox149/Psychoactive-substances-app`, and a Claude artifact with the same title. The
repository is the original; the folder `tools/`, `CLAUDE.md`, `.prettierrc`, `.prettierignore`, `.gitignore` and `.nojekyll` are only
there.

1. Clone the repository. Read only the files the table above names, change those, and leave all others alone.
2. `node tools/check.mjs`: complete and in its place? `node tools/changes.mjs`: what did it do to amounts, warnings and verdicts? Both take
   a second and need nothing but Node.
3. `node tools/run.mjs`, about six minutes, and `node tools/run.mjs full` after a change to the design, the layout or the opening. They
   need a browser: [tools/README.md](tools/README.md).
4. `node tools/pictures.mjs`, about three minutes: compares pictures of every screen before and after the change, on phone, tablet and
   computer, in both languages, themes and layouts, with the smallest and the largest text. Look at every place it lists; whatever has
   nothing to do with the change is a mistake. `node tools/snap.mjs` and `node tools/tour.mjs` take single pictures.
5. `node tools/version.mjs`, commit, push to `main`. GitHub Pages needs a minute or two. A device that has the guide saved shows the old
   version once more and then offers the new one ("Without internet", above).
6. Update the artifact with the files that changed. An open artifact page reloads by itself and returns to the same place. Both links stay
   the same and the versions before are kept.
7. Open the public page with `#check` at the end of the address, twice if this browser has been there before: it shows the version's own
   check of the data.

The public page asks search engines not to list it (`robots` in `index.html`). The code is public: no names, notes about people or keys in it.

A verdict, a danger or a risk bar that got milder makes `changes.mjs` end with an error. That is on purpose: only what the owner asked for
and a source supports may do that.

A test that is wrong because the site changed on purpose is changed together with the site. When a mistake slips through all of them, add a
test or a rule in `js/check.js` that would have found it.

A file that does not load is named at the bottom of the screen, except a background; if the guide cannot open at all, the page says so and
shows the emergency numbers.

For a copy that works without internet, in one file: `node tools/single.mjs`.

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

- 6.9, December 2026. Living backgrounds. Every substance has a moving picture of its own behind its page, another one for each dose level.
  They stand still with Animations off or reduced motion, and nothing on the page moved to make room for them. No dose, warning, verdict or
  source changed.
- 6.8, December 2026. Emergency names the crisis lines (188 in Brazil, 988 in the USA and Canada, 1411 in Portugal, 116 123 in the UK and
  Ireland) and the police in Brazil, 190. Searching for words about suicide shows the crisis line at once.
- 6.7, December 2026. The guide works without internet after the first visit, emergency steps included, and can be put on the home screen with
  its own icon. A new version arrives by itself. No dose, warning, verdict or source changed.
- 6.6, December 2026. Smarter search. It forgives typing mistakes and asks "Did you mean", finds medicines and everyday names, opens Mix for
  two names, Emergency for words of danger, and parts of a page, and says when a name is not in the guide. No dose, warning, verdict or
  source changed.
- 6.5, December 2026. The name MDMA no longer touches its picture at the largest text size. Tests and helpers added in `tools/`.
- 6.4, December 2026. Opening animation.
- 6.3, December 2026. Vertical layout locked (a glow behind the specimen had made the page wider than the phone). New look, bars, search,
  saved list, Mix check with undo, kept reading place, landscape rail, larger-text support, keyboard and screen readers. Reasons in the
  risk card are no longer cut off. In Portuguese, the emergency steps name the local number outside Brazil. Turned from one file into
  this site. Doses, verdicts, risk scores, warnings and sources are those of 6.2, compared by script.
- 6.2. Texts, sources and verdicts checked against the literature: 66 links replaced, 99 verdicts raised, none lowered, about 40 facts
  corrected, emergency steps rewritten one action per line.
- 6.1. New interface, effects per dose level, side effects one by one, what each substance looks like.
