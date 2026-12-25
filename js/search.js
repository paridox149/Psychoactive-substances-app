// Single source of truth for search + filter + sort: the list, the arrow keys and Enter all go through here.
// Accents and case are ignored, so "cocaina" finds "Cocaína". Each letter keeps its place, which lets the list mark the match.
function plain(t) {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
function bare(t) {
  return plain(t).replace(/[^a-z0-9]/g, "");
} // "2C-B" and "2cb" are the same thing
// 0 = no match. Higher = closer: the name itself, a street name, the class, then the mechanism.
function matchQ(s, q, lang) {
  if (!q) return 1;
  const at = (t, start, word, any) => {
    const p = plain(t),
      i = p.indexOf(q);
    return i < 0 ? 0 : i === 0 ? start : /[^a-z0-9]/.test(p[i - 1]) ? word : any;
  };
  let best = Math.max(at(s.name[lang], 100, 90, 70), at(s.name[lang === "en" ? "pt" : "en"], 95, 85, 65));
  (s.aka || []).forEach(a => {
    best = Math.max(best, plain(a) === q ? 92 : at(a, 80, 60, 50));
  });
  if (best || q.length < 2) return best;
  const b = bare(q);
  if (b.length > 1) {
    if ([s.name.en, s.name.pt].some(n => bare(n).indexOf(b) === 0)) return 88;
    if ([s.name.en, s.name.pt].concat(s.aka || []).some(n => bare(n).indexOf(b) >= 0)) return 48;
  }
  best = Math.max(
    at(catLbl(s.cat, lang), 40, 38, 30),
    s.meta.cls ? Math.max(at(s.meta.cls.en, 36, 35, 28), at(s.meta.cls.pt, 36, 35, 28)) : 0
  );
  if (best) return best;
  return s.meta.mechanism
    ? Math.max(at(s.meta.mechanism.en, 20, 20, q.length > 3 ? 15 : 0), at(s.meta.mechanism.pt, 20, 20, q.length > 3 ? 15 : 0))
    : 0;
}
const CAT_AT = {};
CATS.forEach((c, i) => {
  CAT_AT[c.id] = i;
});
function filterSort(query, cat, lang, sortBy, saved) {
  const q = plain((query || "").trim()),
    score = {};
  const out = SUBSTANCES.filter(
    s => (cat === "all" || (cat === "saved" ? (saved || []).indexOf(s.id) >= 0 : s.cat === cat)) && (score[s.id] = matchQ(s, q, lang)) > 0
  );
  if (sortBy === "name") out.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
  else if (sortBy === "dep") out.sort((a, b) => b.meta.dep - a.meta.dep);
  else if (sortBy === "dur") out.sort((a, b) => b.meta.durationMin - a.meta.durationMin);
  else out.sort((a, b) => (q ? score[b.id] - score[a.id] : 0) || CAT_AT[a.cat] - CAT_AT[b.cat]); // stable: keeps list order inside a category
  return out;
}
