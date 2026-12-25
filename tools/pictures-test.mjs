// Does the picture comparison see what it should, and nothing else? Every case plants one change in a copy of the site and compares it with
// the site as it is.
//   node tools/pictures-test.mjs                  all cases, about a minute
//   node tools/pictures-test.mjs taller,sticky    only these
//   node tools/pictures-test.mjs same             two equal copies, every view and every screen: not one picture may differ (minutes)
import { execFile } from "child_process";
import fs from "fs";
import path from "path";
import { HERE, ROOT, copyOf, counter, out } from "./lib.mjs";

const { ok, end } = counter();
const edit = (d, file, from, to) => {
  const f = path.join(d, file),
    text = fs.readFileSync(f, "utf8");
  if (from && !text.includes(from)) throw new Error("the test is out of date: " + file + " no longer has " + from);
  fs.writeFileSync(f, from ? text.replace(from, to) : text + "\n" + to + "\n");
};
const css = rule => d => edit(d, "css/motion.css", "", rule);
// Runs the comparison and gives back what it printed and its result.
const compare = (name, before, after, ...more) =>
  new Promise(done => {
    const args = [path.join(HERE, "pictures.mjs"), before, after, "--out", "pictures-test/" + name, ...more].filter(Boolean);
    execFile(process.execPath, args, { maxBuffer: 1 << 28 }, (e, text, err) => {
      const f = out("pictures-test/" + name + "/result.json");
      done({ code: e ? e.code : 0, text: text + err, ...(fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : {}) });
    });
  });
const planted = async (name, change, views, screens) => {
  fs.rmSync(out("pictures-test/" + name), { recursive: true, force: true });
  return compare(name, ROOT, path.dirname(copyOf(ROOT, "pictures-" + name, change)), "--views", views, "--screens", screens);
};
const names = r => (r.pictures || []).filter(p => p.state !== "same").map(p => p.view + "/" + p.name);
const about = (r, word) => (r.groups || []).some(g => g.where.includes(word));

const CASES = {
  // Nothing changed: said at once, without a browser.
  async nothing() {
    const r = await compare("nothing", ROOT, path.dirname(copyOf(ROOT, "pictures-nothing", () => {})));
    ok(r.code === 0 && /same files/.test(r.text), "nothing: equal copies are named as such", r.text);
  },
  async commit() {
    const r = await compare("commit", "no-such-version", "");
    ok(
      r.code === 2 && /no-such-version/.test(r.text) && !/at .*\.mjs/.test(r.text),
      "commit: an unknown version is named, without a stack",
      r.text
    );
  },
  // One button in another colour: only the pictures that show it, and the button is named.
  async colour() {
    const r = await planted("colour", css(".hero .sos,.sos{background:#1d6b3a!important}"), "phone-en", "explore,durations");
    ok(r.code === 1, "colour: exit code 1", r.code);
    ok(about(r, "sos"), "colour: the button is named", r.groups);
    ok(names(r).length >= 1 && names(r).length <= 2, "colour: only where the button is", names(r));
    ok(!names(r).some(n => n.includes("dur")), "colour: Durations is the same", names(r));
  },
  // Something taller pushes the rest down: what is below only moved, so it is not reported again.
  async taller() {
    const r = await planted("taller", css(".rules{padding-bottom:3.5rem!important}"), "phone-en", "explore");
    ok(names(r).length >= 1 && names(r).length <= 2, "taller: what only moved is not a difference", names(r));
    ok(
      (r.moves || []).some(m => m.by > 20 && m.by < 80),
      "taller: says how much and where",
      r.moves
    );
  },
  // A new part longer than the screen is photographed whole.
  async longer() {
    const r = await planted(
      "longer",
      css("#sec-risk::before{content:'';display:block;height:2600px;background:#345}"),
      "phone-en",
      "explore"
    );
    ok((r.pictures || []).filter(p => p.state === "new").length >= 2, "longer: the new part has its own pictures", names(r));
    ok((r.pictures || []).filter(p => p.state === "same").length >= 6, "longer: the rest is the same", names(r));
  },
  // The same the other way round: a long part that is no longer there.
  async shorter() {
    const long = path.dirname(
        copyOf(ROOT, "pictures-long", css("#sec-risk::before{content:'';display:block;height:2600px;background:#345}"))
      ),
      r = await compare("shorter", long, "", "--views", "phone-en", "--screens", "explore");
    ok((r.pictures || []).filter(p => p.state === "gone").length >= 2, "shorter: what went has its own pictures", names(r));
    ok((r.pictures || []).filter(p => p.state === "same").length >= 6, "shorter: the rest is the same", names(r));
  },
  // Pushed down and wrong as well: the second is still seen.
  async both() {
    const r = await planted("both", css(".rules{padding-bottom:50.3px!important} .srcs a{color:#2c8!important}"), "phone-en", "explore");
    ok(
      about(r, "sec-src") && names(r).length <= 4,
      "both: a change below one that pushed it down",
      names(r).concat(r.groups.map(g => g.where))
    );
  },
  async language() {
    const r = await planted("language", d => edit(d, "js/text.js", "Salvar", "Salvar isto"), "phone-en,phone-pt", "explore");
    ok(names(r).length >= 1 && names(r).every(n => n.startsWith("phone-pt/")), "language: only the Portuguese pictures", names(r));
  },
  // Wrong only while the page is scrolled.
  async sticky() {
    const r = await planted("sticky", css(".cmp-bar.is-stuck{transform:translateX(9px)}"), "phone-en", "compare");
    ok(names(r).length >= 3 && !names(r).includes("phone-en/compare-0"), "sticky: seen once the page is scrolled", names(r));
  },
  async folded() {
    const r = await planted("folded", css(".se-d{color:#e33!important}"), "phone-en", "explore,open");
    ok(names(r).length >= 1 && names(r).every(n => n.includes("open")), "folded: text inside folds is looked at", names(r));
  },
  async sideways() {
    const r = await planted("sideways", css(".pages .page:nth-child(5) .card{border-radius:0!important}"), "phone-pages", "explore");
    ok(names(r).length >= 1 && names(r).every(n => n.includes("page4")), "sideways: the page it is on", names(r));
  },
  async emergency() {
    const r = await planted("emergency", css(".rec{outline:3px solid #0f0}"), "phone-en", "panels");
    ok(names(r).length >= 1 && names(r).every(n => n.includes("emg")), "emergency: down to the end of the panel", names(r));
  },
  // Every screen stands still, the rhythm guide too: only then can two pictures of it be compared.
  async still() {
    const r = await planted("still", css(".sheet-b{border-left:5px solid #0f0}"), "phone-en", "panels"),
      seen = (r.pictures || []).filter(p => p.state === "differs");
    ok(seen.some(p => p.name === "emg-cpr") && seen.some(p => p.name === "emg-breath"), "still: the rhythm guide is among them", names(r));
    ok(
      seen.every(p => p.steady),
      "still: nothing moves",
      seen.filter(p => !p.steady).map(p => p.name)
    );
  },
  // A substance whose file changed is looked at without being named.
  async substance() {
    const at = d => edit(d, "data/substances/nitrous.js", "color:", 'color: "#00ff66", was:');
    const r = await planted("substance", at, "phone-pt", "changed");
    ok(names(r).length >= 1 && names(r).every(n => n.includes("nitrous")), "substance: found by its file", names(r));
  },
  async unreachable() {
    const r = await planted("unreachable", d => edit(d, "js/ui/mix.js", '"node node-add"', '"node node-plus"'), "phone-en", "mix");
    ok(
      r.code === 2 && (r.trouble || []).some(t => t.includes("pick")),
      "unreachable: a screen that no longer opens is an error",
      r.trouble
    );
  },
  async broken() {
    const r = await planted(
      "broken",
      d => edit(d, "js/ui/start.js", "", 'setTimeout(() => { throw new Error("planted"); }, 50);'),
      "phone-en",
      "durations"
    );
    ok(r.code === 2 && (r.trouble || []).some(t => t.includes("planted")), "broken: an error in the page is an error", r.trouble);
  },
  // A guide that does not open at all: said once, without trying every screen.
  async dead() {
    const t0 = Date.now(),
      r = await planted(
        "dead",
        d => edit(d, "js/ui/app.js", "function", "functoin"),
        "phone-en,phone-pt,computer",
        "explore,open,mix,panels"
      );
    ok(r.code === 2 && (r.trouble || []).some(t => t.includes("does not open")), "dead: a guide that does not open is an error", r.trouble);
    ok(Date.now() - t0 < 50000, "dead: and it stops there", Date.now() - t0);
  },
  async empty() {
    const r = await planted("empty", css(".x{color:red}"), "phone-en", "changed");
    ok(r.code === 2 && /nothing to look at/.test(r.text), "empty: no pictures is not a pass", r.text);
  },
  // A real one from the history: at the largest text size the name MDMA touched its picture until version 6.5.
  async history() {
    const r = await compare("history", "b6ec827", "", "--views", "phone-large", "--screens", "mdma");
    ok(names(r).length >= 1 && about(r, "hero"), "history: the name and its picture in 6.4", names(r));
  }
};
const arg = process.argv[2];
if (arg === "same") {
  const r = await compare("same", ROOT, path.dirname(copyOf(ROOT, "pictures-same", () => {})), "--anyway");
  ok(r.code === 0 && !names(r).length && !r.trouble.length, "same: not one picture differs", names(r).concat(r.trouble));
  ok(r.pictures.length > 300, "same: every view and screen", r.pictures.length);
  console.log(r.pictures.length + " pictures");
} else {
  const list = arg ? arg.split(",") : Object.keys(CASES);
  // Two at a time: each comparison already uses several browsers.
  const run = async () => {
    for (let n; (n = list.shift());) await CASES[n]();
  };
  await Promise.all([run(), run()]);
}
end();
