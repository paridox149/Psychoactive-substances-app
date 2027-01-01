/* Finds the technical terms of data/terms.js in a text. How a found term is shown and explained: js/ui/terms.js. */
const TERM_BY = {};
// Every spelling under its first word, the longest first, so that "partial agonist" is not read as "agonist". Made once per language.
function termIndex(lang) {
  if (TERM_BY[lang]) return TERM_BY[lang];
  const by = (TERM_BY[lang] = new Map());
  const add = (w, id) => {
    const k = /[\p{L}\p{N}]+/u.exec(w)[0].toLowerCase();
    if (!by.has(k)) by.set(k, []);
    // Small letters match any case. A word written with a capital matches only as it is written.
    by.get(k).push({ w, id, any: w === w.toLowerCase() });
  };
  NOT_TERMS[lang].split("|").forEach(w => add(w, ""));
  TERMS.filter(t => t.words[lang]).forEach(t => t.words[lang].split("|").forEach(w => add(w, t.id)));
  by.forEach(l => l.sort((a, b) => b.w.length - a.w.length));
  return by;
}
// The text in pieces: plain strings, and { id, text } for each term. seen: the terms already marked nearby; each is marked once and added.
function splitTerms(text, lang, seen) {
  const by = termIndex(lang),
    word = /[\p{L}\p{N}]+/gu,
    flat = text.replace(/\u00a0/g, " "),
    out = [];
  let from = 0,
    m;
  while ((m = word.exec(flat))) {
    // Behind a hyphen it is another word: "anaesthetic" in "sub-anaesthetic".
    const near = by.get(m[0].toLowerCase());
    if (!near || /[\p{L}\p{N}]-$/u.test(flat.slice(Math.max(0, m.index - 3), m.index))) continue;
    const hit = near.find(s => {
      const end = m.index + s.w.length,
        here = flat.slice(m.index, end);
      return (s.any ? here.toLowerCase() : here) === s.w && !/^[\p{L}\p{N}]/u.test(flat.slice(end, end + 2));
    });
    if (!hit) continue;
    word.lastIndex = m.index + hit.w.length;
    if (!hit.id || (seen && seen.has(hit.id))) continue;
    if (seen) seen.add(hit.id);
    if (m.index > from) out.push(text.slice(from, m.index));
    from = m.index + hit.w.length;
    out.push({ id: hit.id, text: text.slice(m.index, from) });
  }
  if (from < text.length || !out.length) out.push(text.slice(from));
  return out;
}
