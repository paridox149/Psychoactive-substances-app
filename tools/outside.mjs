// Shared by the checks that compare the guide with something outside it: sources.mjs, tripsit.mjs, spelling.mjs. Needs no browser.
import fs from "fs";
import path from "path";

export const ROOT = path.resolve(import.meta.dirname, "..");

// The files the guide is written in, as [path inside the repository, text]. Not React.
export const siteFiles = (kinds, folders = ["data", "js"]) =>
  folders.flatMap(d =>
    fs
      .readdirSync(path.join(ROOT, d), { recursive: true })
      .map(f => path.join(d, f).replaceAll("\\", "/"))
      .filter(f => kinds.includes(path.extname(f)) && !f.startsWith("js/vendor/"))
      .sort()
      .map(f => [f, fs.readFileSync(path.join(ROOT, f), "utf8")])
  );
