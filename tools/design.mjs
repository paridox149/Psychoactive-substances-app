// Puts the preview of the new look together: the whole guide as it is, with the start page, the poster of each substance and the styles of tools/design.
//   node tools/design.mjs             writes tools/out/design, which can be opened like the guide itself
//   node tools/design.mjs explore     writes tools/out/design-explore, which opens on a substance instead of the start page: for the guide's own tests
// Only the changes listed here are made. Each must fit exactly once, otherwise nothing is written.
import fs from "fs";
import path from "path";
const root = path.resolve(import.meta.dirname, ".."),
  own = path.join(import.meta.dirname, "design"),
  first = process.argv[2] === "explore" ? "explore" : "home",
  out = path.join(import.meta.dirname, "out", first === "home" ? "design" : "design-explore");
const change = {
  "index.html": [
    [/<title>[^<]*<\/title>/, "<title>Preview: new design</title>"],
    [/<meta name="claude:search" content="[^"]*">/, '<meta name="claude:search" content="Preview of a new look for a bilingual (English and Portuguese) harm-reduction reference on 50 psychoactive substances. Photorealistic 3D objects, each in a light of its own colour, with effect curves, risks, combinations, durations and emergency steps. Glass bars, rounded panes, dark and light. Also known as drug guide, substance encyclopedia, design mock-up.">'],
    ['<link rel="stylesheet" href="css/motion.css">', '<link rel="stylesheet" href="css/design.css">\n  $&'],
    ['<script defer src="js/ui/app.js"></script>', '<script defer src="js/ui/design.js"></script>\n  $&'],
    [":where(html){background:#0f0b19;", ":where(html){background:#08080b;"],
    ['html[data-look="light"]){background:#f5f3fa;', 'html[data-look="light"]){background:#f4f4f7;'],
    ['<meta name="theme-color" content="#0f0b19">', '<meta name="theme-color" content="#08080b">'],
    ['.content="#f5f3fa"; }', '.content="#f4f4f7"; }']
  ],
  // The parts that design.js replaces have to be open to replacement
  "js/ui/explore.js": [["const Hero = React.memo(", "let Hero = React.memo("]],
  // The substance's full colour where there is a surface to fill
  "js/ui/compare.js": [['          "--k": t.c,\n', '$&          "--plate": DESIGN.lights(t.hex, theme)[0],\n          "--deep": DESIGN.lights(t.hex, theme)[1],\n']],
  "js/ui/durations.js": [['"--k": tone(s.color, theme).c', '"--k": DESIGN.plate(s.color, theme)']],
  "js/ui/finder.js": [
    ["      },\n      h(Dish, { form: formOf(s), ring: tone(s.color, theme).c,", "      },\n      h(Dish, { form: formOf(s), ring: DESIGN.plate(s.color, theme),"],
    ["e.currentTarget) },\n        h(Dish, { form: formOf(s), ring: tone(s.color, theme).c,", "e.currentTarget) },\n        h(Dish, { form: formOf(s), ring: DESIGN.plate(s.color, theme),"]
  ],
  "js/ui/mix.js": [["ring: tone(x.color, theme).c", "ring: DESIGN.plate(x.color, theme)"]],
  "js/ui/app.js": [
    // The start page is a view of its own, "home"; the Explore tab leads to it, and back to the substance that was open
    ['useState(PLACE.mode || "explore")', `useState(PLACE.mode || "${first}")`],
    ["if (MODES.some(m => m[0] === at.mode)) PLACE.mode = at.mode;", 'if (at.mode === "home" || MODES.some(m => m[0] === at.mode)) PLACE.mode = at.mode;'],
    ["  MOTION.off = !prefs.motion;\n", '$&  const base = useRef("home");\n  if (ex || mode === "home") base.current = mode;\n  const tab = m => go(m !== "explore" ? m : ex || mode === "home" ? "home" : base.current);\n'],
    ["  useEffect(() => {\n    if (prefs !== PREFS) savePrefs(prefs);", "  useLayoutEffect(() => {\n    DESIGN.paint(sub, theme, ex);\n  });\n$&"],
    ['if (m) m.content = theme === "dark" ? "#0f0b19" : "#f5f3fa";', ""],
    ["    want.current = id;\n    chose.current = true;\n", '    want.current = id;\n    const had = chose.current;\n    chose.current = true;\n    if (mode === "home") leave();\n'],
    ["setRecent(l => [was].concat(", "setRecent(l => (had || ex ? [was] : []).concat("],
    ['      d.style.viewTransitionName = "specimen";\n', '$&      if (o.el.classList.contains("plate")) o.el.style.viewTransitionName = "field";\n'],
    ['        if (d) d.style.viewTransitionName = "";\n', '        if (d) d.style.viewTransitionName = o.el.style.viewTransitionName = "";\n'],
    ["(panel && !panel.out ? 1 : 0) + (ex ? 0 : 1);", '(panel && !panel.out ? 1 : 0) + (mode === "home" ? 0 : ex || base.current === "home" ? 1 : 2);'],
    ['    else if (!ex) go("explore");\n', '    else if (mode !== "home") go(ex ? "home" : base.current);\n'],
    ['document.querySelector(".side .find-q input")', 'document.querySelector(".side .find-q input, .wall .find-q input")'],
    ["        if (ex) at();\n", '        if (ex || mode === "home") at();\n'],
    ["go(MODES[e.key - 1][0])", "tab(MODES[e.key - 1][0])"],
    // The page of a substance: the poster first, then the way to help, then the essentials
    ['        h(Rules, { u, open: prefs.rules, onToggle: drawHero }),\n', ""],
    ['          { className: "hero", ref: hero,', '          { className: "hero poster", ref: hero,'],
    ["onBrowse: browse, onZoom: enlarge }, shared))", "onBrowse: browse, onZoom: enlarge, onSet: () => show(\"set\"), onTime: () => goTo(\"time\"), theme, wide }, shared))"],
    ["        h(Appearance, Object.assign({ onZoom: enlarge }, shared))", "        h(Rules, { u, open: prefs.rules, onToggle: drawHero }),\n$&"],
    ['      mode === "compare"\n', '      mode === "home"\n        ? h(Wall, { u, lang, theme, wide, saved: prefs.saved, sel: selId, open, act })\n        : mode === "compare"\n'],
    ["const at = MODES.findIndex(m => m[0] === mode),\n    backw", 'const at = Math.max(0, MODES.findIndex(m => m[0] === mode)),\n    backw'],
    ["h(Seg, { label: u.title, value: mode, onChange: m => go(m),", 'h(Seg, { label: u.title, value: mode === "home" ? "explore" : mode, onChange: tab,'],
    ['h("div", { style: { minWidth: 0 } }, h("p", { className: "brand" }, u.title), h("p", { className: "brand-s" }, u.sub))', 'h(Brand, { u, home: mode === "home", go: () => go("home") })'],
    ['            h("div", { className: "mast" }, h("p", { className: "brand" }, u.title), tools),\n', '            !ex && h("div", { className: "mast" }, h(Brand, { u, home: mode === "home", go: () => go("home") }), tools),\n'],
    ['ex && h("div", { className: "bar-row" }, picker, arrows),', 'ex && h("div", { className: "bar-row" }, h(HomeButton, { u, go: () => go("home") }), picker, arrows),'],
    ['"aria-current": mode === m[0] ? "page" : undefined,\n                  onClick: () => go(m[0])', '"aria-current": mode === m[0] || (mode === "home" && m[0] === "explore") ? "page" : undefined,\n                  onClick: () => tab(m[0])'],
    ['(ex ? " stained" : " bare") +', '(ex ? " stained" : " bare") +\n        (mode === "home" ? " home" : "") +']
  ]
};
const page = fs.readFileSync(path.join(root, "index.html"), "utf8"),
  css = f => [...fs.readFileSync(path.join(root, f), "utf8").matchAll(/url\(["']?(?!data:)([^"')]+)/g)].map(m => path.posix.join(path.posix.dirname(f), m[1])),
  named = [...page.matchAll(/(?:src|href)="((?:js|css|data|fonts|icons)\/[^"]+)"/g)].map(m => m[1]),
  files = [...new Set(["index.html", ...named, ...named.filter(f => f.endsWith(".css")).flatMap(css)])];
const wrong = [];
const done = files.map(f => {
  let text = fs.readFileSync(path.join(root, f));
  (change[f] || []).forEach(([a, b]) => {
    text = text.toString();
    const n = typeof a === "string" ? text.split(a).length - 1 : (text.match(new RegExp(a, "g")) || []).length;
    if (n !== 1) wrong.push(`${f}: "${a}" is there ${n} times, not once`);
    else text = text.replace(a, b);
  });
  return [f, text];
});
if (wrong.length) throw new Error("\n" + wrong.join("\n"));
[["css/design.css"], ["js/ui/design.js"], ["css/monasans.woff2"]].forEach(([f]) => done.push([f, fs.readFileSync(path.join(own, path.basename(f)))]));
// The photographs: PICTURES says how many forms of a substance have one
const count = {},
  pics = fs.readdirSync(path.join(own, "img")).filter(f => f.endsWith(".webp"));
pics.forEach(f => {
  done.push(["img/" + f, fs.readFileSync(path.join(own, "img", f))]);
  const m = f.match(/^(.+)-(\d+)\.webp$/);
  if (m) count[m[1]] = Math.max(count[m[1]] || 0, +m[2] + 1);
});
for (const id in count) for (let i = 0; i < count[id]; i++) for (const size of ["", "s"]) if (!pics.includes(`${id}-${i}${size}.webp`)) throw new Error(`tools/design/img/${id}-${i}${size}.webp is missing`);
const look = done.find(d => d[0] === "js/ui/design.js");
look[1] = `const PICTURES = ${JSON.stringify(count)};\n` + look[1];
fs.rmSync(out, { recursive: true, force: true });
done.forEach(([f, text]) => {
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.writeFileSync(path.join(out, f), text);
});
console.log(`${out}: ${files.length} files of the guide, ${Object.keys(change).length} of them changed, 3 files and ${pics.length / 2} pictures of the new look`);
