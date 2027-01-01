# What the trip would look like

A small button under the effects of a dose. It opens a text that lets a reader picture the experience without taking anything. It is a
description, not a story with effects in it: every effect says what it looks, sounds or feels like, where it starts, how fast it is and when
it stops. Written so far: psilocybin and cocaine.

## Where it is

| What | Where |
| --- | --- |
| the texts of one substance | `data/trips/<id>.js`, with a line `<link rel="trips" …>` in `index.html`, which also puts the button on the page |
| button, loading, layout | `js/ui/trips.js`, `Effects` in `js/ui/explore.js`, `.trip` in `css/explore.css` |
| headings of the parts | `trip_…` in `js/text.js` |
| tests | `node tools/check.mjs` (complete, both languages, no amounts), `node tools/trips.mjs` (in the browser) |

A file is loaded when its button is pressed. All 50 together would weigh about a megabyte.

## The fields

- `scene`: the place and the things in it. The same for every substance of a class, so that a reader can compare.
- `doses`: one for each dose of the substance, in the same order.
  - `parts`: what changes, whatever the mood. Any of `TRIP_PARTS` in `js/ui/trips.js`. Leave out what the substance does not change, or say
    plainly that nothing changes, as for the eyes with cocaine.
  - `good`, `mixed` and `bad`, or only `story`. Three versions for psychedelics, cannabinoids and other substances whose course depends on mood
    and place; one for stimulants and depressants. Each is a list of steps with a time (`at`) that fits the timeline of the page.
- `notes`: what is true for every dose, above all when to call an ambulance.
- `sources`: studies first, then personal accounts. Say in `desc` when something is not a study.

## Rules

- Each effect comes from the page of the substance, a study or a published account. The scene and the friend are invented, no effect is.
- Concrete: "the pattern rises and sinks like a chest that breathes", not "the rug moves". A comparison with something everyday helps most.
- No amounts, nothing about how to take it, no advice on how to make it better. `check.mjs` finds amounts.
- The person is "the person", the present tense, plain words. No "you".
- The good version hides nothing: nausea and fear belong to it, and at a high dose it says that nobody can look after themselves.
- Signs that the page calls an emergency lead to an ambulance in the text too.
