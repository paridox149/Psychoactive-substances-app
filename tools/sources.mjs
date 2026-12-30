// Was a study the guide cites withdrawn, corrected or called into doubt? Compares the DOI and PubMed links in data/ and js/ with the
// Retraction Watch list, kept by Crossref (updated every working day): https://gitlab.com/crossref/retraction-watch-data
//   node tools/sources.mjs               downloads the list (about 70 MB) and compares; needs internet
//   node tools/sources.mjs list.csv      with a list that is already here
//   node tools/sources.mjs --links       only writes the links of the guide, one per line, for Lychee. A DOI is asked for at the DOI registry
//                                        itself, because many publishers turn programs away
// Ends with 1 if a source is on the list, 3 if the list could not be read. Web pages are not on that list: Lychee looks at those links.
import fs from "fs";
import path from "path";
import { siteFiles } from "./outside.mjs";

const LIST = "https://gitlab.com/crossref/retraction-watch-data/-/raw/main/retraction_watch.csv";

// One record at a time, so that the whole list never has to be understood at once. Quotes may hold commas, line breaks and "".
export function* records(text) {
  let row = [],
    from = 0,
    i = 0;
  const cell = to => {
    const s = text.slice(from, to);
    row.push(s.startsWith('"') ? s.slice(1, s.lastIndexOf('"')).replaceAll('""', '"') : s);
  };
  for (let quoted = false; i < text.length; i++) {
    const c = text[i];
    if (c === '"') quoted = !quoted;
    else if (quoted) continue;
    else if (c === ",") (cell(i), (from = i + 1));
    else if (c === "\n") {
      cell(text[i - 1] === "\r" ? i - 1 : i);
      from = i + 1;
      yield row;
      row = [];
    }
  }
  if (from < text.length) (cell(i), yield row);
}

const cited = new Map(),
  links = new Set(),
  note = (key, file) => cited.set(key, (cited.get(key) || new Set()).add(file));
for (const [file, text] of siteFiles([".js"]))
  for (const [url] of text.matchAll(/https?:\/\/[^"'\s<>\\]+/g)) {
    if (!url.startsWith("http://www.w3.org/")) links.add(url); // those only name a format, such as SVG
    const doi = decodeURIComponent(url).match(/doi\.org\/(10\.\d{4,}\/.+)$/i),
      pm = url.match(/pubmed\.ncbi\.nlm\.nih\.gov\/(\d+)/) || url.match(/ncbi\.nlm\.nih\.gov\/pubmed\/(\d+)/);
    if (doi) note("doi " + doi[1].toLowerCase(), file);
    if (pm) note("pubmed " + pm[1], file);
  }
if (process.argv[2] === "--links") {
  console.log(
    [...links]
      .map(u => u.replace(/^https?:\/\/(dx\.)?doi\.org\/(?=10\.)/, "https://doi.org/api/handles/"))
      .sort()
      .join("\n")
  );
  process.exit(0);
}

let text;
try {
  if (process.argv[2]) text = fs.readFileSync(path.resolve(process.argv[2]), "utf8");
  else {
    const r = await fetch(LIST);
    if (!r.ok) throw new Error("answer " + r.status);
    text = await r.text();
  }
} catch (e) {
  console.log("not run: the Retraction Watch list could not be read (" + (e.cause?.message || e.message) + ")");
  process.exit(3);
}
const all = records(text),
  head = all.next().value.map(x => x.replace(/^\uFEFF/, "")),
  at = Object.fromEntries(head.map((x, i) => [x, i])),
  need = ["OriginalPaperDOI", "OriginalPaperPubMedID", "RetractionNature", "RetractionDate", "Title", "Reason"];
if (need.some(n => at[n] === undefined)) {
  console.log("not run: the list has other columns than expected: " + head.join(", "));
  process.exit(3);
}
let n = 0,
  found = 0;
for (const r of all) {
  n++;
  const files =
    cited.get("doi " + (r[at.OriginalPaperDOI] || "").trim().toLowerCase()) || cited.get("pubmed " + r[at.OriginalPaperPubMedID]);
  if (!files) continue;
  found++;
  console.log(
    `${r[at.RetractionNature].toUpperCase()} ${r[at.RetractionDate].split(" ")[0]}  ${r[at.Title]}\n  ${[...files].join(", ")}\n  ${r[at.Reason]}`
  );
}
// A list that is much too short was cut off on the way and proves nothing.
if (n < 50000 && !process.argv[2]) {
  console.log(`not run: only ${n} records arrived`);
  process.exit(3);
}
console.log(`${cited.size} studies compared with ${n} records in ${path.basename(process.argv[2] || LIST)}: ${found} on the list`);
process.exit(found ? 1 : 0);
