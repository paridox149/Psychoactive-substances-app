# Preview of a new look

A redesign of the guide, to be judged before anything enters the site. Nothing in this folder is used by the site.

- `node tools/design.mjs` copies the guide to `tools/out/design`, puts the files of this folder in it and makes the few changes listed in
  `tools/design.mjs`. Each change must fit exactly once; when the guide changes, the script names every line that no longer fits.
- `node tools/design-test.mjs` tests what is new, in groups that can be run alone: `colours` (contrast of every colour pair), `ground` (the page
  is photographed without its text and every text is held against the light or picture behind it), `names` (all 50 openings and cards at every width
  and text size), `start` (the way from the start page to a substance and back).
- For the guide's own tests: `node tools/design.mjs explore`, then for example `node tools/behave.mjs tools/out/design-explore`. That copy opens on
  a substance, as they expect. See the end of this page for what they report on purpose.

| File | What it holds |
| --- | --- |
| `design.css` | the whole look; loaded after the guide's styles and before `css/motion.css` |
| `design.js` | colours (OKLCH), the pictures (`Dish`), lettering that fits its line, the start page (`Wall`), the opening of a substance (`Hero`) with the curve (`Ridge`) |
| `img/` | `<id>-<number of the form>.webp`, 760 pixels, and the same with `s`, 144 pixels, for small places; the number follows the order of the forms in `data/substances` |
| `render/` | the models of those pictures and the scripts that make them; `render/render.py` says how |
| `monasans.woff2` | Mona Sans, weight 400 to 800, width 75 to 125, Latin letters only; SIL Open Font License 1.1 |

## The rules of the look

- Each substance stands in a light of its own colour: behind its picture, on its bars, in its curve and on its card. The app itself is black and white.
- Text stands on quiet, rounded panes. What floats above the page (tab bar, top bar) is glass.
- Risk keeps the guide's four colours, and red as a surface belongs to Emergency alone.
- Mona Sans for names, headings and numbers that stand alone. Reading text, doses and warnings stay in Atkinson Hyperlegible Next.
- The curve at the opening of a substance is its own curve of effect at the three doses, the same numbers as the chart in "Over time".
- The pictures are computer models, made after the guide's own drawings and the names of the forms. They are not photographs of real samples and
  nothing can be identified by them; the guide's text about look and tests stays beside them.
- A form without a picture keeps its drawing, so a new form never leaves a hole.

## What is arranged differently from the site

- A start page: the title under five of the objects, the search, then a shelf of cards for each category. The Explore tab leads to it. Its search is the guide's own (`Finder`): while something is typed, the answers and results take the place of the shelves.
- A substance opens with its picture, category, name, description and buttons, then one pane with the curve, onset, peak, duration and dependence
  (beside the picture on wide screens).
- The harm-reduction principles stand below the emergency bar instead of above the name.
- On a phone's substance page, theme, language and layout are in the settings (Aa) instead of the bar.
- The tab bar of a phone floats above the lower edge instead of touching it.

Everything else keeps its place and order. Doses, warnings, ratings, sources and texts come from the guide's own files, unchanged.

## To put it in the site

The changes in `tools/design.mjs` become edits of the files they name, `Hero`, `Dish` and `tone` replace the originals, and the old rules that
`design.css` overrides are removed. `img/` has to join the files that `sw.js` keeps for use without internet: at about 8 MB it should be fetched
when a picture is first shown, not all at once. The living backgrounds of `tools/preview` go in the place of `.poster > .field`.

## What the guide's tests report on purpose

- `check`: the version is not in the title.
- `lint`: the name stands under the picture.
- `behave`: language and layout are not in the bar on a phone's substance page; the tab bar does not touch the lower edge; on a phone the name of the
  next substance is below its picture.
- `keys`: in the horizontal layout the section Pharmacology is longer than the screen, so the browser lets the keyboard scroll it and stops there.
