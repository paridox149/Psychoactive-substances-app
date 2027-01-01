// Runs the tests, one after the other, and says plainly what passed.
//   node tools/run.mjs              the quick round: after every change
//   node tools/run.mjs full         everything: after a change to the design, the layout or the opening
//   node tools/run.mjs outside      compares with lists on the internet: withdrawn studies, TripSit
//   node tools/run.mjs lint,axe     only these
import { spawn } from "child_process";
import path from "path";

const QUICK = "check changes combos search terms code spelling sideways behave behave2 keys plain short meds trips share site places offline".split(
    " "
  ),
  FULL = QUICK.concat("lint collide axe contrast backdrop webkit firefox opening".split(" ")),
  OUTSIDE = "sources tripsit".split(" "),
  ALL = FULL.concat(OUTSIDE);
const arg = process.argv[2] || "quick",
  list = arg === "quick" ? QUICK : arg === "full" ? FULL : arg === "outside" ? OUTSIDE : arg.split(",");
if (list.some(t => !ALL.includes(t))) {
  console.log("tests: " + ALL.join(", "));
  process.exit(2);
}
const run = t =>
  new Promise(done => {
    const engine = ["webkit", "firefox"].includes(t),
      file = path.join(import.meta.dirname, (engine ? "other" : t) + ".mjs"),
      // GitHub's machines have no graphics card: the living backgrounds move there only in the tests that are about movement (see lib.mjs)
      still = process.env.CI && !["backdrop", "opening"].includes(t) && !engine,
      p = spawn(process.execPath, engine ? [file, t] : [file], { env: still ? { ...process.env, STILL: "1" } : process.env });
    let text = "";
    p.stdout.on("data", d => (text += d));
    p.stderr.on("data", d => (text += d));
    p.on("close", code => done({ code, text }));
  });
// On GitHub everything is installed: a test that could not run there is a fault, not a machine without that browser.
const failed = [],
  missing = [],
  notRun = code => code === 3 && !process.env.CI;
// These two measure milliseconds, and GitHub's machines have moments when they are slow. There they get one second try, and the line says so.
const TIMED = process.env.CI ? ["opening", "offline"] : [];
for (const t of list) {
  const t0 = Date.now();
  let { code, text } = await run(t);
  if (code === 1 && TIMED.includes(t)) {
    console.log(
      `${t}: failed once, second try. The first one:\n${text
        .trim()
        .split("\n")
        .filter(l => /FAIL/.test(l))
        .join("\n")}`
    );
    ({ code, text } = await run(t));
  }
  const last = text.trim().split("\n").pop() || "",
    state = code === 0 ? "ok" : notRun(code) ? "NOT RUN" : "FAILED";
  console.log(`${state.padEnd(8)}${t.padEnd(10)}${(((Date.now() - t0) / 1000).toFixed(0) + " s").padStart(6)}   ${last}`);
  if (notRun(code)) missing.push(t);
  else if (code !== 0) {
    failed.push(t);
    console.log(
      text
        .trim()
        .split("\n")
        .slice(-40)
        .map(l => "        " + l)
        .join("\n")
    );
  }
}
console.log(
  "\n" +
    (failed.length ? "FAILED: " + failed.join(", ") : list.length - missing.length + " of " + list.length + " tests run, all passed") +
    (missing.length ? "; not run: " + missing.join(", ") : "")
);
process.exit(failed.length ? 1 : 0);
