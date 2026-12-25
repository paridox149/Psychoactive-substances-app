// Puts the preview of the living backgrounds together: the guide's own files as they are, and those of tools/preview beside them.
//   node tools/preview.mjs   writes tools/out/preview, which can be opened with any small web server
import fs from "fs";
import path from "path";
const root = path.resolve(import.meta.dirname, ".."),
  own = path.join(import.meta.dirname, "preview"),
  out = path.join(import.meta.dirname, "out", "preview");
const guide = fs.readFileSync(path.join(root, "index.html"), "utf8"),
  styles = ["fonts", "base", "bars", "explore", "views"].map(f => `css/${f}.css`),
  // Everything up to the helpers, in the guide's own order. The views of the guide are not needed.
  scripts = [...guide.matchAll(/<script defer src="([^"]+)"/g)]
    .map(m => m[1])
    .filter(f => /^(js\/vendor|data)\//.test(f) || ["js/drawings.js", "js/text.js", "js/combinations.js", "js/ui/helpers.js", "js/ui/parts.js"].includes(f));
fs.rmSync(out, { recursive: true, force: true });
const put = (from, to) => {
  fs.mkdirSync(path.dirname(path.join(out, to)), { recursive: true });
  fs.copyFileSync(from, path.join(out, to));
};
[...styles, ...scripts].forEach(f => put(path.join(root, f), f));
fs.readdirSync(own)
  .filter(f => f !== "index.html")
  .forEach(f => put(path.join(own, f), "preview/" + f));
const page = fs
  .readFileSync(path.join(own, "index.html"), "utf8")
  .replace("<!-- GUIDE STYLES -->", styles.map(f => `<link rel="stylesheet" href="${f}">`).join("\n  "))
  .replace("<!-- GUIDE SCRIPTS -->", scripts.map(f => `<script defer src="${f}"></script>`).join("\n  "));
fs.writeFileSync(path.join(out, "index.html"), page);
console.log(`${out}: ${styles.length + scripts.length} files of the guide, ${fs.readdirSync(own).length} of the preview`);
