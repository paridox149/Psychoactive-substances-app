// Shared by all tools: finds Playwright and the browsers, opens the guide with chosen settings, and ends with a clear result.
import { createRequire } from "module";
import { execSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";

export const HERE = import.meta.dirname,
  ROOT = path.resolve(HERE, "..");

// A package from a place where this machine already has it (Claude's workspace has Playwright there, matching its browser), otherwise
// from tools/node_modules.
const places = [process.env.NPM_TOOLS, "/opt/npm-tools", HERE].filter(Boolean);
let globals = null;
export function need(name) {
  for (const p of places) {
    try {
      return createRequire(path.join(p, "x.js"))(name);
    } catch (e) {
      if (e.code !== "MODULE_NOT_FOUND") throw e;
    }
  }
  if (globals === null) {
    globals = "";
    try {
      globals = execSync("npm root -g", { stdio: ["ignore", "pipe", "ignore"] })
        .toString()
        .trim();
      places.push(path.dirname(globals));
      return need(name);
    } catch (e) {}
  }
  throw new Error(`"${name}" is not installed. In the folder tools: npm install`);
}
export const pw = need("playwright"),
  chromium = pw.chromium;
export const axeSource = () => need("axe-core").source;

// The page to test: a file, a folder with an index.html, or nothing for this copy of the site.
export const target = arg => {
  const f = path.resolve(arg || ROOT);
  return fs.statSync(f).isDirectory() ? path.join(f, "index.html") : f;
};
// Pictures go to tools/out, which is not uploaded.
export const out = name => {
  const f = path.join(HERE, "out", name);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  return f;
};
// A changed copy of the site in a temporary folder.
export const copyOf = (dir, name, change) => {
  const d = path.join(os.tmpdir(), "guide-" + name);
  fs.rmSync(d, { recursive: true, force: true });
  fs.cpSync(dir, d, { recursive: true, filter: f => !/[\\/](tools|\.git)$/.test(f) });
  change(d);
  return path.join(d, "index.html");
};

const ARGS = ["--no-sandbox", "--disable-dev-shm-usage"];
export const launch = () => chromium.launch({ executablePath: process.env.CHROME || undefined, args: ARGS });
// The whole browser instead of the smaller one Playwright prefers for tests: only that one can install apps and be told which addresses to trust.
export const launchWhole = more =>
  chromium.launch(
    Object.assign({ args: ARGS.concat(more) }, process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: "chromium" })
  );

// Firefox and WebKit: the path of the program, or null when it is not installed.
export function engine(name) {
  const file = { webkit: "pw_run.sh", firefox: "firefox/firefox" }[name];
  const dirs = [process.env.GUIDE_BROWSERS, path.join(HERE, ".browsers"), process.env.PLAYWRIGHT_BROWSERS_PATH];
  for (const d of dirs.concat(path.join(os.homedir(), ".cache/ms-playwright"))) {
    if (!d || !fs.existsSync(d)) continue;
    const at = fs.readdirSync(d).find(x => x.startsWith(name + "-") && fs.existsSync(path.join(d, x, file)));
    if (at) return path.join(d, at, file);
  }
  return null;
}

// Settings as the app stores them.
export const PREF = o =>
  Object.assign(
    { lang: "en", theme: "dark", size: 2, layoutS: "v", layoutL: "h", detail: "", short: false, motion: true, rules: true, meds: [] },
    o
  );
// "My medicines" as a reader could have them: long names, every kind of verdict, one with a page of its own.
export const MINE = ["med_ssri", "med_lithium", "med_stim", "benzodiazepines"];
const KEY = "psychoactive-guide";

// Before the page's own scripts: settings, and no opening animation (it has its own test, opening.mjs).
export async function prepare(ctx, prefs) {
  if (prefs)
    await ctx.addInitScript(
      ([k, p]) => {
        try {
          if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(p));
        } catch (e) {}
      },
      [KEY, prefs]
    );
  await ctx.addInitScript(() => {
    window.INTRO = false;
  });
  // STILL=1: as in a browser without WebGL, so the page keeps its still glow. run.mjs sets it on GitHub, whose machines draw the living
  // backgrounds with the processor and get too slow for everything else.
  if (process.env.STILL)
    await ctx.addInitScript(() => {
      const old = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (k, ...a) {
        return /webgl/.test(k) ? null : old.call(this, k, ...a);
      };
    });
}
const listen = page => {
  page.errs = [];
  page.on("pageerror", e => page.errs.push("pageerror: " + e.message));
  // On a computer without a graphics card Chromium remarks on the speed of WebGL, and Firefox has no driver to draw with; the page then keeps
  // its still glow. That says nothing about the page.
  const machine = /GL Driver Message|FEATURE_FAILURE_WEBGL_EXHAUSTED_DRIVERS/;
  page.on("console", m => ["error", "warning"].includes(m.type()) && !machine.test(m.text()) && page.errs.push(m.type() + ": " + m.text()));
};
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36";

export async function phone(browser, { w = 390, h = 844, dpr = 2, prefs, file, mobile = true, reduced = false } = {}) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: dpr,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: reduced ? "reduce" : "no-preference",
    userAgent: mobile ? ANDROID : undefined
  });
  await prepare(ctx, prefs);
  const page = await ctx.newPage();
  listen(page);
  await page.goto(/^https?:/.test(file) ? file : "file://" + file);
  await page.waitForSelector(".app");
  return { ctx, page };
}

// The same in WebKit (Safari's engine) or Firefox.
export async function other(name, { w = 390, h = 844, dpr = 2, file, prefs, mobile = true } = {}) {
  const b = await pw[name].launch({ executablePath: engine(name) }),
    o = { viewport: { width: w, height: h }, deviceScaleFactor: dpr };
  if (mobile) o.hasTouch = true;
  if (mobile && name === "webkit") Object.assign(o, { isMobile: true, userAgent: pw.devices["iPhone 15"].userAgent });
  const ctx = await b.newContext(o);
  await prepare(ctx, prefs);
  const page = await ctx.newPage();
  listen(page);
  await page.goto("file://" + file);
  await page.waitForSelector(".app");
  return { b, ctx, page };
}

// Opens "What the trip would look like" with its sources, where the page has it.
export const openTrip = page =>
  page.evaluate(async () => {
    const b = document.querySelector('.trip .btn-t[aria-expanded="false"]'),
      wait = ms => new Promise(f => setTimeout(f, ms));
    if (!b) return false;
    b.click();
    for (let i = 0; i < 100 && !document.querySelector(".trip-l"); i++) await wait(20);
    document.querySelector(".trip .fold-b").click();
    await wait(80);
    return true;
  });

// Counts passes and failures; end() prints the result and sets the exit code, which run.mjs reads.
export function counter() {
  let pass = 0,
    fail = 0;
  const ok = (c, text, seen) => {
    if (c) pass++;
    else {
      fail++;
      console.log("  FAIL", text, seen === undefined ? "" : JSON.stringify(seen));
    }
    return !!c;
  };
  const end = () => {
    console.log(`${pass} passed, ${fail} failed`);
    process.exit(fail || !pass ? 1 : 0);
  };
  return { ok, end };
}
