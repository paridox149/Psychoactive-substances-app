// Loads the guide's scripts the way a browser does (order of index.html, one shared scope) without drawing anything. Needs only Node.
import fs from "fs";
import path from "path";
import vm from "vm";

// more: files to load as well, for something that index.html does not have yet.
export function load(dir, more = []) {
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8"),
    files = [...html.matchAll(/<(?:script[^>]*\ssrc|link rel="answers" href)="([^"]+)"/g)].map(m => m[1]);
  files.push(...more.filter(f => !files.includes(f)));
  const noop = () => {},
    el = () => ({
      style: { setProperty: noop },
      classList: { add: noop, remove: noop, toggle: noop },
      dataset: {},
      setAttribute: noop,
      getContext: () => null,
      appendChild: noop
    });
  const doc = {
    documentElement: Object.assign(el(), { lang: "en" }),
    getElementById: el,
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener: noop,
    createElement: el,
    body: el()
  };
  const box = {
    console,
    Intl,
    setTimeout: noop,
    clearTimeout: noop,
    requestAnimationFrame: noop,
    document: doc,
    navigator: { language: "en" },
    location: { hash: "", href: "" },
    localStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    addEventListener: noop,
    removeEventListener: noop,
    matchMedia: () => ({ matches: true, addEventListener: noop })
  };
  box.window = box.self = box.top = box.globalThis = box;
  vm.createContext(box);
  for (const f of files) {
    if (/js\/(ui\/start|intro)\.js$/.test(f)) continue; // these two draw
    vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), box, { filename: f });
  }
  // get("...") gives the value of an expression in the guide's scope, copied out of it
  return {
    files,
    get: x => {
      const s = vm.runInContext("JSON.stringify(" + x + ")", box);
      return s === undefined ? undefined : JSON.parse(s);
    }
  };
}

// The files sw.js would keep for use without internet, found by its own rules, as paths inside the folder.
export function kept(dir) {
  const home = "https://guide.test/",
    box = { URL, self: { registration: { scope: home }, addEventListener: () => {} } };
  vm.createContext(box);
  vm.runInContext(fs.readFileSync(path.join(dir, "sw.js"), "utf8"), box, { filename: "sw.js" });
  const { inPage, inStyle } = vm.runInContext("({ inPage, inStyle })", box),
    read = f => fs.readFileSync(path.join(dir, f), "utf8"),
    all = new Set(["index.html"]);
  for (let next = inPage(read("index.html")); next.length;) {
    const now = [...new Set(next.map(u => u.slice(home.length).split("?")[0]))].filter(f => !all.has(f));
    now.forEach(f => all.add(f));
    next = now.filter(f => /\.css$/.test(f) && fs.existsSync(path.join(dir, f))).flatMap(f => inStyle(read(f), home + f));
  }
  return [...all];
}
