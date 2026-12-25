// Puts the preview of the living backgrounds together: the whole guide as it is, with the backgrounds of tools/preview behind the page of a substance.
//   node tools/preview.mjs             writes tools/out/preview, which can be opened like the guide itself
//   node tools/preview.mjs mescaline   the same, opening on the substance the guide opens on: for the guide's own tests
// Only the changes listed here are made. Each must fit exactly once, otherwise nothing is written.
import fs from "fs";
import path from "path";
const root = path.resolve(import.meta.dirname, ".."),
  own = path.join(import.meta.dirname, "preview"),
  out = path.join(import.meta.dirname, "out", "preview"),
  first = process.argv[2] || "lsd";
const change = {
  "index.html": [
    [/<title>[^<]*<\/title>/, "<title>Preview: living backgrounds</title>"],
    ['<link rel="stylesheet" href="css/intro.css">', '$&\n  <link rel="stylesheet" href="css/backdrop.css">'],
    ['<script defer src="js/ui/app.js"></script>', '<script defer src="js/ui/backdrop-looks.js"></script>\n  <script defer src="js/ui/backdrop.js"></script>\n  $&']
  ],
  "js/ui/app.js": [
    ["h(SpecimenDefs),", "$&\n    ex && h(Backdrop, { sub, dose, theme }),"],
    ['useState(PLACE.selId || "mescaline")', `useState(PLACE.selId || "${first}")`] // the preview opens on a substance that has a background
  ]
};
const page = fs.readFileSync(path.join(root, "index.html"), "utf8"),
  css = f => [...fs.readFileSync(path.join(root, f), "utf8").matchAll(/url\(["']?(?!data:)([^"')]+)/g)].map(m => path.posix.join(path.posix.dirname(f), m[1])),
  named = [...page.matchAll(/(?:src|href)="((?:js|css|data|fonts|icons)\/[^"]+)"/g)].map(m => m[1]),
  files = [...new Set(["index.html", ...named, ...named.filter(f => f.endsWith(".css")).flatMap(css)])];
const done = files.map(f => {
  let text = fs.readFileSync(path.join(root, f));
  (change[f] || []).forEach(([a, b]) => {
    text = text.toString();
    const n = typeof a === "string" ? text.split(a).length - 1 : (text.match(new RegExp(a, "g")) || []).length;
    if (n !== 1) throw new Error(`${f}: "${a}" is there ${n} times, not once`);
    text = text.replace(a, b);
  });
  return [f, text];
});
const read = f => fs.readFileSync(path.join(own, f), "utf8"),
  looks = fs.readdirSync(path.join(own, "looks")).filter(f => f.endsWith(".js")).sort();
done.push(["css/backdrop.css", read("backdrop.css")], ["js/ui/backdrop.js", read("backdrop.js")]);
done.push(["js/ui/backdrop-looks.js", [read("looks.js"), ...looks.map(f => read("looks/" + f))].join("\n")]);
fs.rmSync(out, { recursive: true, force: true });
done.forEach(([f, text]) => {
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.writeFileSync(path.join(out, f), text);
});
console.log(`${out}: ${files.length} files of the guide, ${Object.keys(change).length} of them changed, and 3 of the preview with ${looks.length} backgrounds`);
