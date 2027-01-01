# What the trip would look like

A small button under the effects of a dose. It opens a text that lets a reader picture the experience without taking anything. It is a
description, not a story with effects in it: every effect says what it looks, sounds or feels like, where it starts, how fast it is and when
it stops. Every substance has one.

## Where it is

| What | Where |
| --- | --- |
| the texts of one substance | `data/trips/<id>.js`, with a line `<link rel="trips" …>` in `index.html`, which also puts the button on the page |
| button, loading, layout | `js/ui/trips.js`, `Effects` in `js/ui/explore.js`, `.trip` in `css/explore.css` |
| headings of the parts | `trip_…` in `js/text.js` |
| tests | `node tools/check.mjs` (complete, both languages, no amounts), `node tools/trips.mjs` (in the browser) |

A file is loaded when its button is pressed. All 50 together weigh about 1.3 MB, 0.4 MB of it on the way to the reader, against 0.6 MB for the
whole rest of the guide: that is why they wait for the button.

## The fields

- `scene`: the place and the things in it. The same for every substance of a class, so that a reader can compare, with one thing that comes
  back in every text: the rug for psychedelics, the person’s own hand for dissociatives, the film for cannabinoids, the crowd for MDMA, the
  clock for stimulants, the armchair for opioids, the steps for depressants, the empty chair for deliriants. Only the time of day and what
  the substance needs (a bucket, a desk) differ. A sober friend who laughs and a glass of water are in all of them.
- `doses`: one for each dose of the substance, in the same order.
  - `parts`: what changes, whatever the mood. Any of `TRIP_PARTS` in `js/ui/trips.js`. Leave out what the substance does not change, or say
    plainly that nothing changes, as for the eyes with cocaine.
  - `good`, `mixed` and `bad`, or only `story`. Three versions for psychedelics, cannabinoids and other substances whose course depends on mood
    and place; one for stimulants, opioids, depressants and deliriants. One as well for a single dose that is a poisoning or a danger to life
    for nearly everybody, such as the high dose of ibogaine: a good version of it would be false, and the text says so. Each is a list of
    steps with a time (`at`) that fits the timeline of the page.
- `notes`: what is true for every dose, above all when to call an ambulance.
- `sources`: studies first, then personal accounts. Say in `desc` when something is not a study.

## Rules

- Each effect comes from the page of the substance, a study or a published account. The scene and the friend are invented, no effect is.
- Concrete: "the pattern rises and sinks like a chest that breathes", not "the rug moves". A comparison with something everyday helps most.
- No amounts, nothing about how to take it, no advice on how to make it better. `check.mjs` finds amounts.
- The person is "the person", the present tense, plain words. No "you".
- Portuguese in everyday words a Brazilian teenager knows: "sonha acordado", not "devaneios"; "barulho de líquido na garganta", not
  "gorgolejo"; "fica duro", not "enrijece". The owner asked for this.
- The good version hides nothing: nausea and fear belong to it, and at a high dose it says that nobody can look after themselves.
- Signs that the page calls an emergency lead to an ambulance in the text too, with the first steps of `data/emergency.js`. Somebody who cannot
  be woken is an emergency in every version, however peaceful it is inside; with DMT and 5-MeO-DMT, once their usual minutes are over.
- Where a study and the page differ, the text follows the page and a note names the difference.
- The experience reports of Erowid are not a source: the site asks that AI systems do not read them.
- Whoever writes a text does not check it alone: a second reader compares every sentence with the page and the sources.
