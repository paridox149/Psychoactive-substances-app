# A substance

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
  `METRICS`. `name` and `tab` (optional) replace "Low dose", "Medium dose" and "High dose" where no amount deserves that name, as with
  fentanyl; `tab` is the short form for narrow buttons.
- `se`: side effects. `l` lists the dose levels where it applies (`"23"` = medium and high), `d: 1` marks a danger that needs help, then
  `[title, text]` in each language. An opioid sold on the street as powder or fake pills also gets `...hiddenSedatives("123")` here and
  `...SEDATIVE_SOURCES` in its sources (both in `data/shared.js`).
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

The short view folds a section by its heading. What stays: everything in Effects, Risk and Mixing, and of the folded sections `look.warn`, the
reagent tests, `meta.toxicity` and `meta.tolerance`. So a danger belongs in one of those, in `se` with `d: 1` or in `longTerm`, never only in the
description of the looks or in another fact. `tools/short.mjs` tests that they stay in sight for every substance.
