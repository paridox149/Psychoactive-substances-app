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
const split1 = t => (t || "").split("|").filter(Boolean);
// Names from data/words.js that the entry covers without being called so: beer for alcohol.
const MORE = {};
Object.keys(WORDS.more).forEach(id => {
  MORE[id] = split1(WORDS.more[id]);
});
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
  (MORE[s.id] || []).forEach(a => {
    best = Math.max(best, plain(a) === q ? 91 : q.length > 1 ? at(a, 78, 58, 0) : 0);
  });
  if (best || q.length < 2) return best;
  const b = bare(q);
  if (b.length > 1) {
    if ([s.name.en, s.name.pt].some(n => bare(n).indexOf(b) === 0)) return 88;
    if ([s.name.en, s.name.pt].concat(s.aka || []).some(n => bare(n).indexOf(b) >= 0)) return 48;
  }
  const mid = q.length > 3 ? 28 : 0; // three letters inside a word say little: MDA is not in "NMDA antagonist"
  best = Math.max(
    at(catLbl(s.cat, lang), 40, 38, mid),
    s.meta.cls ? Math.max(at(s.meta.cls.en, 36, 35, mid), at(s.meta.cls.pt, 36, 35, mid)) : 0
  );
  if (best) return best;
  return s.meta.mechanism
    ? Math.max(at(s.meta.mechanism.en, 20, 20, q.length > 3 ? 15 : 0), at(s.meta.mechanism.pt, 20, 20, q.length > 3 ? 15 : 0))
    : 0;
}

/* ===== Reading what was typed =====
   Beyond a plain match, a search can hold two names, a word of danger, a part of a page, a name the guide does not cover, or a typing
   mistake. readQuery says which. Nothing is ever guessed silently: what rests on a guess is marked as one, and what was not understood is
   named. Its words are in data/words.js. */
const letters = t => plain(t).replace(/[^\p{L}\p{N}]/gu, ""); // like bare, but keeps every script: one alias is Chinese
// A phrase as separate words, without apostrophes: "can’t wake up" is cant wake up.
const wordsOf = t =>
  plain(t)
    .replace(/['’‘`´]/g, "")
    .replace(/\bcan ?not\b/g, "cant")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
// How a word sounds, roughly, in both languages: "quetamina" and "ketamina", "extasy" and "ecstasy" come out the same.
const sound = w =>
  w
    .replace(/ph/g, "f")
    .replace(/qu(?=[ei])/g, "k")
    .replace(/ch(?=[rl])/g, "k")
    .replace(/ck|q/g, "k")
    .replace(/^x/, "z")
    .replace(/x|cs/g, "ks")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/c(?!h)/g, "k")
    .replace(/y/g, "i")
    .replace(/z/g, "s")
    .replace(/([tkgr])h/g, "$1")
    .replace(/^h/, "")
    .replace(/(.)\1+/g, "$1")
    .replace(/(..)e$/, "$1");
// Typing mistakes between a and b: a letter wrong, missing, too many, or two swapped. Second number: the same against the best
// beginning of b, for a word still being typed.
function slips(a, b) {
  let before = [],
    last = [],
    row = [];
  for (let j = 0; j <= b.length; j++) last[j] = j;
  for (let i = 1; i <= a.length; i++) {
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      let c = last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      if (last[j] + 1 < c) c = last[j] + 1;
      if (row[j - 1] + 1 < c) c = row[j - 1] + 1;
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && before[j - 2] + 1 < c) c = before[j - 2] + 1;
      row[j] = c;
    }
    [before, last, row] = [last, row, before];
  }
  return [last[b.length], Math.min.apply(null, last)];
}
// How many mistakes a word of this length may hold before it could be anything.
const mayMiss = w => (w.length < 4 ? 0 : w.length < 7 ? 1 : 2);

// Every name the search knows, by its letters: {t: as written, ids: what it stands for, no: the entry in WORDS.absent}.
let KNOWN = null;
function known() {
  if (KNOWN) return KNOWN;
  KNOWN = new Map();
  const add = (t, id, no) => {
    const k = letters(t);
    if (!k) return;
    const o = KNOWN.get(k) || { k, t, s: sound(k), many: / /.test(t.trim()), ids: [], no: null };
    if (id && o.ids.indexOf(id) < 0) o.ids.push(id);
    if (no) o.no = no;
    KNOWN.set(k, o);
  };
  // "LSA (Woodrose / Morning Glory)" is four names: the whole, LSA, Woodrose, Morning Glory
  const parts = n => [n].concat(n.split(/[()/]/).map(x => x.trim()));
  SUBSTANCES.concat(MEDS).forEach(s =>
    parts(s.name.en)
      .concat(parts(s.name.pt), s.aka || [], MORE[s.id] || [])
      .forEach(t => add(t, s.id))
  );
  WORDS.absent.forEach(a => {
    const no = { en: a[0], pt: a[1], cat: a[3] };
    parts(a[0])
      .concat(parts(a[1]), split1(a[2]))
      .forEach(t => add(t, "", no));
  });
  // The plural of a name is the same name.
  Array.from(KNOWN.values()).forEach(o => {
    const k = /s$/.test(o.k) ? o.k.slice(0, -1) : o.k + "s";
    if (o.k.length > 3 && /[a-z]$/.test(o.k) && !/ss$/.test(o.k) && !KNOWN.has(k)) KNOWN.set(k, Object.assign({}, o, { k, twin: true }));
  });
  return KNOWN;
}
// The ids a name stands for, none if the guide does not have it.
const readKnown = t => (known().get(letters(t)) || { ids: [] }).ids;
// Finds the phrases of a list ("chest pain|breath*") among the words; returns the places they take up. The last word may still be unfinished.
function phraseAt(list, words) {
  const at = [];
  list.forEach(p => {
    for (let i = 0; i + p.length <= words.length; i++)
      if (
        p.every((x, j) => {
          const w = words[i + j],
            stem = x.replace("*", "");
          return x !== stem ? w.indexOf(stem) === 0 || (i + j === words.length - 1 && w.length > 4 && stem.indexOf(w) === 0) : w === x;
        })
      )
        at.push([i, p.length]);
  });
  return at;
}
const phrases = t => split1(t).map(p => p.split(" "));
const CRISIS = phrases(WORDS.crisis),
  DANGER = phrases(WORDS.danger).concat(CRISIS),
  DANGER_FULL = split1(WORDS.dangerFull),
  PARTS = WORDS.parts.map(p => ({ to: p.to, label: p.label, w: phrases(p.w) })),
  SKIP = new Set(split1(WORDS.skip)),
  GROUP = {};
CATS.forEach(c =>
  [c.en, c.pt].forEach(t => {
    GROUP[letters(t)] = GROUP[letters(t) + "s"] = c.id;
    GROUP[letters(t).replace(/r$/, "res")] = c.id;
  })
);
// What a mistyped word may have been: the closest names, best first. until: the word may still be unfinished. many: only names of several words.
function nearest(w, until, many) {
  const max = mayMiss(w),
    ws = sound(w),
    out = [];
  if (!max || ws.length < 3) return out;
  const end = w.length + max + 1; // beyond this a name is too long to be meant whole
  known().forEach(o => {
    if (o.twin || (many && !o.many) || o.k.length < 4 || o.k.length < w.length - max || (!until && o.k.length >= end)) return;
    const a = slips(w, o.k.slice(0, end)),
      b = slips(ws, o.s.slice(0, end)),
      first = ws[0] === o.s[0] ? 0 : 0.5;
    let c = Math.min(a[0], ws === o.s ? 0.5 : b[0] + 0.5);
    const whole = Math.floor(c) <= max;
    if (!whole && until) c = Math.min(a[1], b[1] + 0.5) + 0.5;
    // A short word with another first letter is another word: vape is not a slip for rapé.
    if (Math.floor(c) <= max && c < w.length / 3 && (max > 1 || !first)) out.push({ o, whole, c: c + first });
  });
  out.sort((x, y) => x.c - y.c);
  const full = out.filter(x => x.whole), // a name meant whole goes before the beginning of a longer one
    from = full.length ? full : out;
  return from.filter(x => x.c <= from[0].c + 0.5).map(x => x.o);
}
let READ = { key: null };
/* {q, score, guess, why, danger, crisis, about, mixes, parts, absent, unknown}
   score: {id: closeness} of everything to list; guess: ids that rest on a guess; why: {id: the name that led there}
   danger: a word of danger was typed; about: the one substance it was typed with, "" for something else, null for nothing
   crisis: the words were about suicide or self-harm, or asked for a crisis line; danger is then true as well,
   and there are no guesses, mixes or parts of a page
   mixes: [{ids, guess}], the most dangerous first; parts: [{id or null, to, label, guess}]
   absent: [{en, pt, t, cat, guess}], names without an entry, t as it was typed; unknown: words nobody could place */
function readQuery(query, lang) {
  const q = plain((query || "").trim()),
    key = lang + "|" + q;
  if (READ.key === key) return READ;
  const r = {
    key,
    q,
    score: {},
    guess: [],
    why: {},
    danger: false,
    crisis: false,
    about: null,
    mixes: [],
    parts: [],
    absent: [],
    unknown: []
  };
  READ = r;
  if (!q) return r;
  const all = SUBSTANCES.concat(MEDS),
    names = known(),
    words = wordsOf(q),
    n = words.length,
    used = words.map(() => ""), // what each word was: name, danger, part, skip
    slots = [];
  all.forEach(s => {
    const m = matchQ(s, q, lang);
    if (m) r.score[s.id] = m;
  });
  const direct = Object.keys(r.score).length > 0;

  // 1. Names, the longest first: "liquid ecstasy" is GHB, not MDMA.
  const take = (o, i, len) => {
    for (let j = i; j < i + len; j++) used[j] = "name";
    if (o.ids.length) slots.push({ i, len, ids: o.ids, t: o.t, guess: false });
    if (o.no && !r.absent.some(a => a.en === o.no.en)) r.absent.push(Object.assign({ guess: false, t: o.t }, o.no));
  };
  // Phrases that contain a name by chance go first: "passando mal" is no question about MAL
  const free = () => words.map((w, i) => (used[i] ? "\n" : w)),
    danger = list =>
      phraseAt(list, free()).forEach(([i, len]) => {
        r.danger = true;
        for (let j = i; j < i + len; j++) used[j] = "danger";
      }),
    parts = [],
    part = few =>
      PARTS.map(p => ({ p, at: phraseAt(few ? p.w.filter(x => x.length > 1) : p.w, free()) }))
        .filter(x => x.at.length)
        .sort((a, b) => b.at[0][1] - a.at[0][1])
        .forEach(x => {
          const mine = x.at.filter(([i, len]) => used.slice(i, i + len).every(z => !z));
          if (!mine.length) return;
          mine.forEach(([i, len]) => {
            for (let j = i; j < i + len; j++) used[j] = "part";
          });
          if (parts.indexOf(x.p) < 0) parts.push(x.p);
        });
  r.crisis = phraseAt(CRISIS, words).length > 0;
  danger(DANGER.filter(p => p.length > 1));
  part(true);

  const joins = i => /^(and|e|with|com|plus|mais|ou|or)$/.test(words[i] || "") || /[+&/,]\s*\S$/.test(q);
  for (let i = 0; i < n; i++)
    for (let len = Math.min(7, n - i); len > 0; len--) {
      const k = letters(words.slice(i, i + len).join("")),
        o = names.get(k);
      if (!o || used.slice(i, i + len).some(Boolean)) continue;
      // One letter can be a street name (K, G, X), the start of the next word, or the Portuguese "and".
      if (k.length === 1 && n > 1 && ((k === "e" && i > 0) || k === "a" || k === "o" || (i === n - 1 && !joins(i - 1)))) continue;
      take(o, i, len);
      i += len - 1;
      break;
    }

  // 2. Words of danger, also inside a longer sentence
  danger(DANGER);
  if (!r.danger)
    words.forEach((w, i) => {
      if (used[i] || w.length < 6 || SKIP.has(w)) return;
      const near = DANGER_FULL.find(d => slips(w, d)[0] <= (w.length > 8 && d.length > 8 ? 2 : 1));
      if (near && !nearest(w).some(o => slips(w, o.k)[0] < 2)) {
        r.danger = true;
        r.crisis = r.crisis || phraseAt(CRISIS, [near]).length > 0;
        used[i] = "danger";
      }
    });

  // 3. Parts of a page
  part();

  // 4. What is left: a group, the start of a name, a typing mistake, or something unknown
  const groups = [];
  words.forEach((w, i) => {
    if (used[i]) return;
    if (SKIP.has(w) || /^\d+[a-z]{0,3}$/.test(w)) used[i] = "skip";
    else if (GROUP[w]) {
      used[i] = "name";
      groups.push(GROUP[w]);
    }
  });
  // Nobody in a crisis is asked back, or told which of their words were not understood.
  if (!direct && !r.crisis)
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      // With its neighbours it may be one name of several words: "magic mushrums", "synthetc weed"
      let whole = false;
      for (let len = Math.min(4, n); len > 1 && !whole; len--)
        for (let from = Math.max(0, i - len + 1); from <= i && from + len <= n && !whole; from++) {
          if (used.slice(from, from + len).some(z => z && z !== "name" && z !== "skip")) continue;
          const near = nearest(words.slice(from, from + len).join(""), false, true);
          if (!near.length) continue;
          for (let k = slots.length - 1; k >= 0; k--) if (slots[k].i < from + len && slots[k].i + slots[k].len > from) slots.splice(k, 1);
          takeNear(near, from, len);
          whole = true;
        }
      if (whole) continue;
      const w = words[i],
        rest = i === n - 1 && n > 1 && w.length > 2 ? Array.from(names.values()).filter(o => o.k.indexOf(w) === 0 && o.ids.length) : [];
      if (rest.length) {
        used[i] = "name";
        const ids = Array.from(new Set(rest.flatMap(o => o.ids)));
        slots.push({ i, len: 1, ids, t: ids.length === 1 ? rest[0].t : "", guess: false });
      } else {
        const near = nearest(w, n === 1);
        if (near.length) takeNear(near, i, 1);
        else if (w.length > 2) r.unknown.push(w);
      }
    }
  function takeNear(near, i, len) {
    for (let j = i; j < i + len; j++) used[j] = "name";
    const ids = Array.from(new Set(near.flatMap(o => o.ids))).slice(0, 5);
    if (ids.length) slots.push({ i, len, ids, t: "", guess: true });
    near.forEach(o => {
      if (o.no && !r.absent.some(a => a.en === o.no.en)) r.absent.push(Object.assign({ guess: true, t: o.t }, o.no));
    });
  }

  slots.sort((a, b) => a.i - b.i);

  // What to list
  slots.forEach((s, at) =>
    s.ids.forEach((id, k) => {
      const had = r.score[id];
      r.score[id] = Math.max(had || 0, (s.guess ? 60 - k / 10 : 95) - at);
      if (s.guess && !had) r.guess.push(id);
      if (!s.guess) {
        r.guess = r.guess.filter(x => x !== id);
        if (!direct && s.t) r.why[id] = s.t;
      }
    })
  );
  groups.forEach(g =>
    SUBSTANCES.filter(s => s.cat === g).forEach(s => {
      r.score[s.id] = Math.max(r.score[s.id] || 0, 40);
    })
  );

  // Several names: every reading of them, at most six
  const own = slots.filter((s, i) => !slots.slice(0, i).some(z => z.ids.join() === s.ids.join()));
  if (!r.crisis && own.length > 1 && own.every(s => s.ids.length < 5)) {
    let sets = [[]];
    own.slice(0, 6).forEach(s => (sets = sets.flatMap(x => s.ids.map(id => (x.indexOf(id) < 0 ? x.concat(id) : x)))));
    const seen = {};
    r.mixes = sets
      .filter(x => {
        const k = x.slice().sort().join();
        return x.length > 1 && !seen[k] && (seen[k] = true);
      })
      .map(ids => ({ ids, guess: own.some(s => s.guess) }))
      .map(m => Object.assign(m, { lvl: worstOf(m.ids) }))
      .sort((a, b) => COMBO_RANK[b.lvl] - COMBO_RANK[a.lvl])
      .slice(0, 6);
  }
  const one = own.length === 1 ? own[0] : null,
    pages = one ? one.ids.filter(id => byId(id)) : [];
  if (r.danger)
    r.about =
      one && !one.guess && pages.length === 1 && one.ids.length === 1 && !r.absent.length && !r.unknown.length
        ? pages[0]
        : slots.length || r.absent.length || groups.length
          ? ""
          : null;
  if (parts.length && !r.crisis && (one ? pages.length : !own.length && !r.absent.length && !groups.length && !r.unknown.length))
    r.parts = (one ? pages.slice(0, 3) : [null]).flatMap(id =>
      parts.slice(0, 2).map(p => ({ id, to: p.to, label: p.label, guess: !!one && one.guess }))
    );
  return r;
}
// The verdict of the most dangerous pair in a mix.
function worstOf(ids) {
  const pool = allEntities();
  let worst = "";
  ids.forEach((a, i) =>
    ids.slice(i + 1).forEach(b => {
      const l = comboFor(a, b, pool).lvl;
      if (!worst || COMBO_RANK[l] > COMBO_RANK[worst]) worst = l;
    })
  );
  return worst;
}
const CAT_AT = {};
CATS.forEach((c, i) => {
  CAT_AT[c.id] = i;
});
function filterSort(query, cat, lang, sortBy, saved) {
  const { q, score } = readQuery(query, lang);
  const out = SUBSTANCES.filter(
    s => (cat === "all" || (cat === "saved" ? (saved || []).indexOf(s.id) >= 0 : s.cat === cat)) && (!q || score[s.id] > 0)
  );
  if (sortBy === "name") out.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
  else if (sortBy === "dep") out.sort((a, b) => b.meta.dep - a.meta.dep);
  else if (sortBy === "dur") out.sort((a, b) => b.meta.durationMin - a.meta.durationMin);
  else out.sort((a, b) => (q ? score[b.id] - score[a.id] : 0) || CAT_AT[a.cat] - CAT_AT[b.cat]); // stable: keeps list order inside a category
  return out;
}
