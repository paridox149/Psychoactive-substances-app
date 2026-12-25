// Loads the guide's scripts the way a browser does (order of index.html, one shared scope) without drawing anything. Needs only Node.
import fs from "fs";
import path from "path";
import vm from "vm";

export function load(dir) {
  const html = fs.readFileSync(path.join(dir, "index.html"), "utf8"),
    files = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map(m => m[1]);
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
