// The version, in all the places that name it.   node tools/version.mjs 6.5 "What changed, in a sentence or two."
import fs from "fs";
import path from "path";
const root = path.resolve(import.meta.dirname, ".."),
  [v, what] = process.argv.slice(2);
if (!/^\d+\.\d+(\.\d+)?$/.test(v || "") || !what) {
  console.log('node tools/version.mjs 6.5 "What changed, in a sentence or two."');
  process.exit(1);
}
const month = new Date().toLocaleString("en", { month: "long", year: "numeric" }),
  jobs = [
    ["js/ui/helpers.js", /(const VERSION = ")[\d.]+(")/, `$1${v}$2`],
    ["index.html", /(<title>.* v)[\d.]+(<\/title>)/, `$1${v}$2`],
    ["notes/history.md", /(# History\n\n)/, (m, a) => `${a}- ${v}, ${month}. ${what}\n`]
  ];
const texts = jobs.map(([f, find]) => {
  const t = fs.readFileSync(path.join(root, f), "utf8");
  if (!find.test(t)) {
    console.log("not found in " + f + ": " + find);
    process.exit(1);
  }
  return t;
});
jobs.forEach(([f, find, put], i) => fs.writeFileSync(path.join(root, f), texts[i].replace(find, put)));
console.log("version " + v + " in " + jobs.map(j => j[0]).join(", ") + ". The title of the Claude artifact is set when it is updated.");
