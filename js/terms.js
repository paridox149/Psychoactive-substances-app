/* Finds the technical terms of data/terms.js in a text. Where a found term is shown and explained: js/ui/terms.js. */
const TERM_OF = { en: {}, pt: {} };
// One pattern per language, the longest spelling first, so that "partial agonist" is not read as "agonist". Made once, when first needed.
function termPattern(lang) {
  const of = TERM_OF[lang];
  if (of.pattern) return of.pattern;
  of.id = {};
  of.any = {};
  const add = (w, id) => {
    // Small letters match any case. A word written with a capital matches only as it is written.
    if (w === w.toLowerCase()) of.any[w] = id;
    else of.id[w] = id;
  };
  NOT_TERMS[lang].split("|").forEach(w => add(w, ""));
  TERMS.forEach(t => t.words[lang].split("|").forEach(w => add(w, t.id)));
  const letter = c => {
    const up = c.toUpperCase();
    return up !== c && up.length === 1 ? "[" + c + up + "]" : c;
  };
  const source = w => (w in of.any ? w.replace(/\p{L}/gu, letter) : w).replace(/ /g, "[ \u00a0]");
  of.pattern = Object.keys(of.any)
    .concat(Object.keys(of.id))
    .sort((a, b) => b.length - a.length)
    .map(source)
    .join("|");
  return of.pattern;
}
// The text in pieces: plain strings, and { id, text } for each term. seen: the terms already marked nearby; each is marked once and added.
function splitTerms(text, lang, seen) {
  const find = new RegExp("(?:" + termPattern(lang) + ")(?![\\p{L}\\p{N}])", "gu"),
    of = TERM_OF[lang],
    out = [];
  let from = 0,
    m;
  while ((m = find.exec(text))) {
    const word = m[0].replace(/\u00a0/g, " "),
      id = word in of.id ? of.id[word] : of.any[word.toLowerCase()];
    // Inside a longer word it is not the term: neither "tolerant" in "intolerant" nor "anaesthetic" in "sub-anaesthetic".
    if (/[\p{L}\p{N}]-?$/u.test(text.slice(Math.max(0, m.index - 3), m.index))) {
      find.lastIndex = m.index + 1;
      continue;
    }
    if (!id || (seen && seen.has(id))) continue;
    if (seen) seen.add(id);
    if (m.index > from) out.push(text.slice(from, m.index));
    out.push({ id, text: m[0] });
    from = m.index + m[0].length;
  }
  if (from < text.length || !out.length) out.push(text.slice(from));
  return out;
}
