// Draws the pictures in icons/ from the eye of the opening (js/intro.js), with fewer and larger cells so that it stays clear when small.
//   node tools/icon.mjs            only needed when the icon should look different
//   node tools/icon.mjs share      only icons/share.jpg, the picture a messenger shows with a link to the guide
import { launch, need, ROOT } from "./lib.mjs";
import fs from "fs";
import path from "path";
const sharp = need("sharp"),
  N = 1024,
  PUPIL = 0.205, // its radius, as a share of the picture. Phones may cut the picture to a circle of 0.4: the rim and the first cells stay inside
  SECOND = 1.1, // the moment of the opening: the honeycomb
  intro = fs.readFileSync(path.join(ROOT, "js/intro.js"), "utf8"),
  eye = /function eye\(canvas, keep\) \{[^]*?\n  \}\n/.exec(intro)?.[0] || "",
  code = eye.replace("CELLS = 18", "CELLS = 9").replace("142 / s.r", "1");
if (!code.includes("CELLS = 9,") || !code.includes("Math.min(1, 1)"))
  throw new Error("js/intro.js has changed: this tool no longer finds the eye in it");

if (process.argv[2] === "share") {
  // The opening as it is, with the title in both languages in the pupil. Messengers may cut it to a square: everything stays in the middle.
  const W = 1200,
    H = 630,
    R = 236,
    b = await launch(),
    page = await b.newPage({ viewport: { width: W, height: H } });
  await page.setContent(`<style>${fs.readFileSync(path.join(ROOT, "css/fonts.css"), "utf8")}
    body{margin:0;background:#0f0b19} canvas{position:absolute;width:${W}px;height:${H}px;filter:brightness(1.25) saturate(1.25)}
    div{position:absolute;inset:0;display:grid;place-content:center;gap:26px;text-align:center;color:#f5f2fb;font:650 47px/1.12 Literata,Georgia,serif}
    i{justify-self:center;width:90px;height:3px;border-radius:2px;background:#b79bf0} span{font-size:38px;color:#d9cff0}</style>
    <canvas></canvas><div>Psychoactive<br>Substance Guide<i></i><span>Guia de Substâncias<br>Psicoativas</span></div>`);
  await page.evaluate(
    ([code, w, h, r, t]) => {
      const pic = new Function("return " + code)()(document.querySelector("canvas"), true);
      pic.size({ w, h, r, mid: 0.5, far: Math.hypot(w, h) / 2, dpr: 1 }, w);
      pic.draw(t, 0);
      return document.fonts.ready;
    },
    [eye, W, H, R, SECOND]
  );
  const file = path.join(ROOT, "icons/share.jpg");
  await sharp(await page.screenshot())
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(file);
  await b.close();
  console.log("share.jpg", (fs.statSync(file).size / 1024).toFixed(1) + " KB");
  process.exit();
}

const b = await launch(),
  page = await b.newPage();
const url = await page.evaluate(
  ({ code, N, PUPIL, SECOND }) => {
    const c = document.createElement("canvas"),
      pic = new Function("return " + code)()(c, true);
    pic.size({ w: N, h: N, r: PUPIL * N, mid: 0.5, far: N * 0.95, dpr: 1 }, N);
    pic.draw(SECOND, 0);
    return c.toDataURL("image/png");
  },
  { code, N, PUPIL, SECOND }
);
await b.close();
// The opening keeps its light low so that nothing flashes; a small picture that stands still can be brighter.
const full = await sharp(Buffer.from(url.split(",")[1], "base64"))
    .modulate({ brightness: 1.22, saturation: 1.3 })
    .png()
    .toBuffer(),
  corners = n => Buffer.from(`<svg width="${n}" height="${n}"><rect width="${n}" height="${n}" rx="${n * 0.22}"/></svg>`);
fs.mkdirSync(path.join(ROOT, "icons"), { recursive: true });
for (const [name, n, round] of [
  ["icon-512", 512, true],
  ["icon-192", 192, true],
  ["full-512", 512, false], // Android cuts it to the shape of the phone's other icons
  ["touch-180", 180, false], // so does the iPhone
  ["small-48", 48, true] // the browser's tab
]) {
  let s = sharp(full).resize(n, n, { kernel: "lanczos3" });
  if (round) s = sharp(await s.png().toBuffer()).composite([{ input: corners(n), blend: "dest-in" }]);
  else s = s.flatten({ background: "#0f0b19" });
  const file = path.join(ROOT, "icons", name + ".png");
  await s.png({ palette: true, colours: 256, quality: 90, effort: 10 }).toFile(file);
  console.log(name + ".png", (fs.statSync(file).size / 1024).toFixed(1) + " KB");
}
