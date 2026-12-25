# Preview of a new look

A redesign of the guide, to be judged before anything enters the site. Nothing in this folder is used by the site.

- `node tools/design.mjs` copies the guide to `tools/out/design`, puts the files of this folder in it and makes the few changes listed in
  `tools/design.mjs`. Each change must fit exactly once; when the guide changes, the script names every line that no longer fits.
- `node tools/design-test.mjs` tests what is new: contrast of every colour pair, all 50 posters and plates at every width and text size, the way
  from the start page to a substance and back. For the guide's own tests: `node tools/design.mjs explore`, then for example
  `node tools/behave.mjs tools/out/design-explore`. That copy opens on a substance, as they expect.

| File | What it holds |
| --- | --- |
| `design.css` | the whole look; loaded after the guide's styles and before `css/motion.css` |
| `design.js` | colours (OKLCH), lettering that fits its line, the start page (`Wall`), the poster (`Hero`), the curve in it (`Ridge`) |
| `archivo.woff2` | Archivo, weight 500 to 850, width 62 to 125, Latin letters only; SIL Open Font License 1.1 |

## The rules of the look

- Colour means a substance or a risk. The app itself is black and white.
- Plates and fields are square and flat; whatever can be pressed is a capsule. No frames, shadows or glows.
- Archivo for names, headings and numbers that stand alone. Reading text, doses and warnings stay in Atkinson Hyperlegible Next.
- The horizon of a poster is the substance's own curve of effect at the three doses, the same numbers as the chart in "Over time".

## What is arranged differently from the site

- A start page: a plate for each of the 50 substances, by category. The Explore tab leads to it. Its search is the guide's own (`Finder`): while something is typed, the answers and results take the place of the plates.
- A substance opens with its poster: picture, name, curve, onset, peak and duration. Description, dependence and buttons follow (beside the
  picture on wide screens).
- The harm-reduction principles stand below the emergency bar instead of above the name.
- On a phone's substance page, theme, language and layout are in the settings (Aa) instead of the bar.

Everything else keeps its place and order. Doses, warnings, ratings, sources and texts come from the guide's own files, unchanged.

## To put it in the site

The changes in `tools/design.mjs` become edits of the files they name, `Hero` and `tone` replace the originals, and the old rules that
`design.css` overrides are removed. The living backgrounds of `tools/preview` go behind the text below the poster.
