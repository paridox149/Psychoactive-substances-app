// Draws the pictures in icons/ from the eye of the opening (js/intro.js), with fewer and larger cells so that it stays clear when small.
//   node tools/icon.mjs            only needed when the icon should look different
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
