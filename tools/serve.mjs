// A small web server that answers the way GitHub Pages does: marks (ETag) made of time and size, "304 not changed", kept for ten minutes.
// For offline.mjs, which can also make it fail, hang, answer something else or go away.
import http from "http";
import fs from "fs";
import path from "path";
const TYPES = {
  html: "text/html; charset=utf-8",
  js: "application/javascript; charset=utf-8",
  css: "text/css; charset=utf-8",
  png: "image/png",
  webmanifest: "application/manifest+json; charset=utf-8",
  md: "text/markdown; charset=utf-8"
};
export async function serve(dir, port = 0) {
  const s = { dir, base: "/app/", asked: [], stamp: 1, time: Date.now() - 86400000, trouble: null, marks: true };
  const open = new Set();
  const server = http.createServer(async (q, a) => {
    const url = decodeURIComponent(q.url.split("?")[0]),
      rel = url.startsWith(s.base) ? url.slice(s.base.length) || "index.html" : "",
      file = path.join(s.dir, rel);
    s.asked.push(rel || url);
    const t = s.trouble && (await s.trouble(rel, a));
    if (t === "hang") return;
    if (t === "cut") {
      a.writeHead(200, { "content-type": TYPES.js, "content-length": 5000 });
      a.write("half of a file");
      return setTimeout(() => a.destroy(), 20);
    }
    if (t && t.body !== undefined) {
      a.writeHead(200, t.head);
      return a.end(t.body);
    }
    if (typeof t === "number") {
      a.writeHead(t);
      return a.end();
    }
    if (!rel || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      a.writeHead(404, { "content-type": TYPES.html });
      return a.end("<!DOCTYPE html><title>Not found</title>There isn't a GitHub Pages site here.");
    }
    const body = fs.readFileSync(file),
      head = { "content-type": TYPES[file.split(".").pop()] || "application/octet-stream", "cache-control": "max-age=600" };
    if (s.marks) head["last-modified"] = new Date(s.time).toUTCString();
    if (s.marks) head.etag = `W/"${s.stamp.toString(16)}-${body.length.toString(16)}"`; // a new stamp with every publication
    if (s.marks && q.headers["if-none-match"] === head.etag) {
      a.writeHead(304, head);
      return a.end();
    }
    a.writeHead(200, Object.assign(head, { "content-length": body.length }));
    a.end(body);
  });
  server.on("connection", c => {
    open.add(c);
    c.on("close", () => open.delete(c));
  });
  const listen = p => new Promise((yes, no) => server.once("error", no).listen(p, "127.0.0.1", yes));
  await listen(port);
  s.port = server.address().port;
  // No internet: nothing answers at the address any more.
  s.off = () =>
    new Promise(done => {
      server.close(done);
      open.forEach(c => c.destroy());
    });
  s.on = () => listen(s.port);
  s.publish = d => {
    if (d) s.dir = d;
    s.stamp++;
    s.time = Date.now();
  };
  return s;
}
