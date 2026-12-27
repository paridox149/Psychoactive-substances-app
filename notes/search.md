# The search

`readQuery(text, lang)` in `js/search.js` reads what was typed: names, the longest first; words of danger; parts of a page; names the guide
does not have; and what is left, as a typing mistake or as not recognised. Its words are in `data/words.js`. Three rules:

- Nothing is guessed silently. A guess stands under "Did you mean" and Enter does not open it. A word that was not understood is named, or a
  mix would look checked without one of its parts.
- A name without an entry is never replaced by a similar one: MDA is not MDMA. When a name leads to the wrong entry, add it to `absent`.
  Under `more` belongs only what is certainly the same substance or in the class the entry describes.
- Words about suicide or self-harm (`crisis`) show the crisis line of the reader's country at once, with Emergency. Nothing is asked back.

`node tools/search.mjs --ask "alcohol xanax"` shows how something is read. When a search fails, add it to the cases in that file first.
