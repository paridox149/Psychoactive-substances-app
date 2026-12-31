# Plain words

A technical term in a text has a dotted line, and a tap opens a small card that says what it means. `marked(text, lang, seen)` in
`js/ui/terms.js` gives a text with its terms marked; `seen` is one `new Set()` per section, so that a term is marked where it is first met.

- An explanation says what a word means. It gives no dose and no advice on mixing, and it needs no other term of the list.
- No terms inside a button or a link, none in the list of sources, where they would stand too close to the links (a finger needs 24px), and none
  in Emergency, where nothing may distract. Metrics have definitions of their own.
- What a reader opened is never stored.
- A new text needs nothing: known terms are found by themselves. A new term is one entry in `data/terms.js`. Then
  `node tools/terms.mjs --where <id> [pt]` shows where it is found; a phrase in which the word means something else goes to `NOT_TERMS`.
- Inside a flex or grid parent, marked text must stand in a span of its own, or each piece becomes an item.
- Terms have no `aria-expanded`: `tools/screens.mjs` clicks everything that has it closed.
