// The whole guide in one HTML file that works without internet.   node tools/single.mjs [file.html]
import fs from "fs";
import path from "path";
import { load } from "./load.mjs";
const root = path.resolve(import.meta.dirname, ".."),
  v = load(root).get("VERSION"),
  file = path.resolve(process.argv[2] || path.join(import.meta.dirname, "out", `psychoactive_v${v}.html`)),
  read = f => fs.readFileSync(path.join(root, f), "utf8");
// Text inside a script must not contain what would end the script, nor open a comment in HTML
const code = f =>
  read(f)
    .replace(/<\/(script)/gi, "<\\/$1")
    .replace(/<!--/g, "<\\!--");
let html = read("index.html");
const later = [];
html = html.replace(
  /[ \t]*<link rel="stylesheet" href="([^"]+)">\n?/g,
  (m, f) => `<style>/* ${f} */\n${read(f).replace(/<\/(style)/gi, "<\\/$1")}</style>\n`
);
// These wait for the page, so they go to its end; so do the answers, which otherwise wait for their box.
html = html.replace(/[ \t]*<(?:script defer src|link rel="answers" href)="([^"]+)">(?:<\/script>)?\n?/g, (m, f) => (later.push(f), ""));
html = html.replace(/<script src="([^"]+)"><\/script>/g, (m, f) => `<script>/* ${f} */\n${code(f)}</script>`);
html = html.replace("</body>", () => later.map(f => `<script>/* ${f} */\n${code(f)}</script>\n`).join("") + "</body>");
// The picture in the browser's tab comes along; what only the home screen needs does not.
html = html.replace(
  /href="(icons\/small-48\.png)"/,
  (m, f) => `href="data:image/png;base64,${fs.readFileSync(path.join(root, f)).toString("base64")}"`
);
html = html.replace(/[ \t]*<link rel="apple-touch-icon"[^>]*>\n?/, "");
const left = html.match(/<(?:script|link)[^>]*\s(?:src|href)="(?!data:)[^"]+"/g);
if (left) {
  console.log("still refers to other files: " + left.join(" "));
  process.exit(1);
}
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, html);
console.log(`${file} (${(html.length / 1048576).toFixed(1)} MB)`);
