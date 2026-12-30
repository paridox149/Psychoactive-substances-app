// Mistakes in the code that never show until someone reaches that spot: a name no file defines, the same function defined in two files,
// a key written twice, a line that is never reached. Nothing about style: Prettier does that. Uses ESLint, needs no browser.
//   node tools/code.mjs
// The site's files share one scope, so each uses names of the others. They are therefore read together, in the order of index.html.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { ROOT, siteFiles } from "./outside.mjs";

let Linter, globals;
try {
  const from = createRequire(import.meta.url);
  ({ Linter } = from("eslint"));
  globals = from("globals");
} catch (e) {
  console.log("not run: ESLint is not installed. In the folder tools: npm install");
  process.exit(3);
}

const RULES = Object.fromEntries(
  (
    "for-direction getter-return no-compare-neg-zero no-const-assign no-constant-condition no-dupe-args no-dupe-class-members " +
    "no-dupe-else-if no-dupe-keys no-duplicate-case no-fallthrough no-func-assign no-loss-of-precision no-obj-calls no-self-assign " +
    "no-self-compare no-sparse-arrays no-this-before-super no-undef no-unreachable no-unsafe-finally no-unsafe-negation use-isnan valid-typeof"
  )
    .split(" ")
    .map(r => [r, "error"])
);
RULES["no-redeclare"] = ["error", { builtinGlobals: false }];
// React comes from js/vendor; js/intro.js puts OPENING on the window.
const SITE = { ...globals.browser, React: "readonly", ReactDOM: "readonly", OPENING: "readonly" };

const linter = new Linter(),
  bad = [];
const look = (parts, languageOptions, rules = RULES) => {
  const starts = [];
  let line = 1;
  for (const [f, t] of parts) {
    starts.push([line, f]);
    line += t.split("\n").length;
  }
  for (const m of linter.verify(parts.map(p => p[1]).join("\n"), [{ languageOptions, rules }])) {
    const [from, f] = starts.findLast(s => s[0] <= (m.line || 1));
    bad.push(`${f}:${(m.line || 1) - from + 1}  ${m.message}`);
  }
};

const read = f => [f, fs.readFileSync(path.join(ROOT, f), "utf8")],
  listed = [...read("index.html")[1].matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map(m => m[1]).filter(f => !f.startsWith("js/vendor/")),
  site = listed.map(read),
  rest = siteFiles([".js"]).filter(([f]) => !listed.includes(f)),
  tools = siteFiles([".mjs"], ["tools"]).filter(([f]) => !/^tools\/(node_modules|out|\.browsers)\//.test(f));
look(site, { sourceType: "script", ecmaVersion: 2022, globals: SITE });
// A file that index.html does not load by itself knows everything the others define.
if (rest.length) look(site.concat(rest), { sourceType: "script", ecmaVersion: 2022, globals: SITE });
look([read("sw.js")], { sourceType: "script", ecmaVersion: 2022, globals: globals.serviceworker });
// Parts of the tools run inside the page and use its names, so unknown names say nothing there.
for (const t of tools) look([t], { sourceType: "module", ecmaVersion: 2024 }, { ...RULES, "no-undef": "off" });

[...new Set(bad)].forEach(x => console.log("  " + x));
console.log(`${site.length + rest.length + 1} files of the site and ${tools.length} tools read: ${new Set(bad).size} mistakes`);
process.exit(bad.length ? 1 : 0);
