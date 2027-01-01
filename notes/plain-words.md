# Plain words

A technical term in a text has a dotted line, and a tap opens a small card that says what it means. `marked(text, lang, seen)` in
`js/ui/terms.js` gives a text with its terms marked; `seen` is one `new Set()` per section, so that a term is marked where it is first met.

- An explanation says what a word means. It gives no dose and no advice on mixing, and it needs no other term of the list.
- No terms inside a button or a link, none in the list of sources, where they would stand too close to the links (a finger needs 24px), except in
  the descriptions under the trip texts (`mark` of `SourceList`). Metrics have definitions of their own.
- What a reader opened is never stored.
- A new text needs nothing: known terms are found by themselves. A new term is one entry in `data/terms.js`. Then
  `node tools/terms.mjs --where <id> [pt]` shows where it is found; a phrase in which the word means something else goes to `NOT_TERMS`.
- Words that are not technical, only little known, stand at the end of `data/terms.js` with `termPt(heading, spellings, explanation)`. They belong
  to the Portuguese texts alone: the English text says the same with a common word. About 580, collected on 2027-01-01 by reading every
  Portuguese text as a reader with little schooling would; a word-frequency list alone had missed many. Drugs named in a text without being
  explained (tramadol, GHB, DXM) are among them. The texts of the pages keep their wording, warnings above all: there a word is explained, not
  replaced. In `data/trips/` one word may be replaced by one everyday word that means exactly the same, never by a phrase: a word that needs a
  phrase stays and is explained (owner, 2027-01-01).
- In Emergency the terms of the steps, signs and dangers are marked, the numbers and buttons never. The card opens inside the panel
  (`.sheet-b` scrolls by itself), and Escape closes the card first.
- The trip texts are long, so each of their three parts marks its terms anew (`part()` in `js/ui/trips.js`).
- Inside a flex or grid parent, marked text must stand in a span of its own, or each piece becomes an item.
- Terms have no `aria-expanded`: `tools/screens.mjs` clicks everything that has it closed.
