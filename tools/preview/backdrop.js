/* ===== The living background =====
   One canvas behind the page of a substance. It takes no room and answers no touch, so the page stays exactly as it is. Which picture it
   shows depends on the substance and on the dose chosen under "Effects and side effects". The pictures are in backdrop-looks.js.
   Substances without a look keep the glow they have today, and so does everything when the browser has no WebGL. */
const BACKDROP = {}; // for the tests
const between = (a, b, k) => a + (b - a) * k;

// The painter: null when the browser has no WebGL. prepare() says whether a look is ready; draw() paints one picture.
function backdropPainter(canvas) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;
  const later = gl.getExtension("KHR_parallel_shader_compile"),
    made = {};
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]
  ].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const rgb = hex => rgbOf(hex).map(v => v / 255);
  return {
    // null: still being prepared; false: it does not work here
    prepare(look) {
      let l = made[look];
      if (!l) {
        const prog = gl.createProgram();
        [
          [gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }"],
          [
            gl.FRAGMENT_SHADER,
            LOOK_HEAD.trim() + LOOKS[look] + LOOK_FOOT.replace(/CAP/g, LOOK_CAP[look] || ".5").replace("LIFT", LOOK_LIFT[look] || ".62")
          ]
        ].forEach(([kind, text]) => {
          const s = gl.createShader(kind);
          gl.shaderSource(s, text);
          gl.compileShader(s);
          gl.attachShader(prog, s);
        });
        gl.bindAttribLocation(prog, 0, "a");
        gl.linkProgram(prog);
        l = made[look] = { prog, at: null };
      }
      if (l.at) return true;
      if (l.bad) return false;
      if (later && !gl.getProgramParameter(l.prog, later.COMPLETION_STATUS_KHR) && !gl.isContextLost()) return null;
      if (!gl.getProgramParameter(l.prog, gl.LINK_STATUS)) {
        if (!gl.isContextLost()) console.warn(look, gl.getAttachedShaders(l.prog).map(s => gl.getShaderInfoLog(s)).join("\n"));
        l.bad = true;
        return false;
      }
      l.at = {};
      ["R", "C", "U", "P", "L", "K", "G", "W", "D", "B", "F[0]"].forEach(n => (l.at[n] = gl.getUniformLocation(l.prog, n)));
      return true;
    },
    mask(picture) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, picture);
    },
    draw(o) {
      const { prog, at } = made[o.look],
        H = canvas.height;
      gl.useProgram(prog);
      gl.viewport(0, 0, canvas.width, H);
      gl.uniform2f(at.R, canvas.width, H);
      gl.uniform2f(at.C, o.x, H - o.y);
      gl.uniform1f(at.U, o.unit);
      gl.uniform1f(at.P, o.phase);
      gl.uniform1f(at.L, o.light ? 1 : 0);
      gl.uniform3fv(at.K, rgb(o.color));
      gl.uniform3fv(at.G, rgb(o.page));
      gl.uniform4f(at.W, o.wave[0], H - o.wave[1], o.wave[2], o.wave[3]);
      gl.uniform2f(at.D, o.to, o.from);
      gl.uniform1f(at.B, o.soft);
      gl.uniform3fv(at["F[0]"], o.trail);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}

// Where text and cards stand, measured once for each state of the page: [part of the page that scrolls, left, top, right, bottom, how much].
const BACKDROP_CARD = ".card,.glance,.act,.rules,.sos,.proof,.micro,.fold-w,.verdict,.sel,.btn-t,.pill,.side,.mix-b,.hazards";
function backdropPlaces() {
  const out = [];
  let from = null,
    base = null;
  const put = (r, much) => r.width > 1 && r.height > 1 && out.push([from, r.left - base.left, r.top - base.top, r.right - base.left, r.bottom - base.top, much]);
  const walk = e => {
    if (e.matches(".hero-d,.dish,.stain,.vh,canvas,.bar")) return;
    if (e.matches(BACKDROP_CARD)) return put(e.getBoundingClientRect(), e.matches(".side") ? 2 : e.matches(".pill,.rules,.sos,.btn-t") ? 1 : 0.72);
    const own = e.namespaceURI !== "http://www.w3.org/1999/xhtml" || [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim());
    if (!own) return [...e.children].forEach(walk);
    const r = document.createRange();
    r.selectNodeContents(e);
    const t = r.getBoundingClientRect(),
      b = e.getBoundingClientRect(); // a text that is cut off is no taller than its box
    put({ left: t.left, right: t.right, top: Math.max(t.top, b.top - 2), bottom: Math.min(t.bottom, b.bottom + 2), width: t.width, height: Math.min(t.height, b.height) }, 1);
  };
  document.querySelectorAll(".flow,.page-in,.main,.side").forEach(e => {
    from = e;
    base = e.getBoundingClientRect();
    e.matches(".side") ? walk(e) : [...e.children].forEach(walk);
  });
  return out;
}

const Backdrop = React.memo(function Backdrop({ sub, dose, theme }) {
  const canvas = useRef(null),
    goal = useRef(null),
    api = useRef(null),
    look = LOOKS[sub.id] ? sub.id : null;
  goal.current = { look, dose, color: sub.color, theme };
  useEffect(() => {
    const c = canvas.current,
      art = backdropPainter(c),
      html = document.documentElement;
    if (!art) return void (c.style.display = "none");
    const N = { look: null, phase: 6, shown: 0, from: 0, to: 0, wave: 1, at: [0, 0], speed: 1, mid: null, row: Array.from({ length: 8 }, () => [0, 0, 0]) },
      small = document.createElement("canvas"),
      pen = small.getContext("2d"),
      SOFT = [[30, "#300000"], [23, "#600000"], [17, "#980000"], [11, "#ff0000"]]; // how the art gives way round a text: pixels, how much
    let due = 0,
      last = 0,
      places = null,
      drawn = "",
      stale = 0,
      scale = 1, // smaller when the device is slow
      waits = [],
      before = 0, // the pace before the last change of size
      settled = false,
      lost = false,
      touched = performance.now(), // the last sign of a reader
      hand = null,
      pace = 0,
      tops = new Map(),
      held = false,
      rowAt = 0;

    const measure = () => {
      places = backdropPlaces();
      N.page = getComputedStyle(html).getPropertyValue("--page").trim();
      drawn = "";
    };
    // The art grows out of the picture of the substance, where that stands before any scrolling. It is looked up once for each substance and
    // width of the screen and then stays: scrolling the page must not move the art. offsetTop knows nothing of scrolling or animations.
    const middle = (w, h) => {
      const d = document.querySelector(".hero-d");
      let x = d ? d.offsetWidth / 2 : w * 0.5,
        y = d ? d.offsetHeight / 2 : h * 0.34;
      for (let e = d; e; e = e.offsetParent) {
        x += e.offsetLeft;
        y += e.offsetTop;
      }
      N.mid = [Math.min(w * 0.9, Math.max(w * 0.1, x)), Math.min(h * 0.8, Math.max(h * 0.2, y)), w];
    };
    const veil = (w, h, still) => {
      const bases = new Map(),
        at = e => bases.get(e) || (bases.set(e, e.getBoundingClientRect()), bases.get(e));
      const key = [w, h, ...new Set(places.map(p => p[0]))].map(e => (e.getBoundingClientRect ? at(e).left.toFixed(1) + "," + at(e).top.toFixed(1) : e)).join();
      // On phones the page scrolls ahead of the script by a picture or two. While it moves, the room round a text grows by as much
      let far = 0;
      bases.forEach((b, e) => {
        far = Math.max(far, Math.abs(b.top - (tops.get(e) ?? b.top)));
        tops.set(e, b.top);
      });
      pace = still ? 0 : Math.max(Math.min(60, far * 1.5), pace * 0.85);
      if (pace < 1) pace = 0;
      if (key === drawn && !pace) return;
      drawn = pace ? "" : key;
      const k = 1 / 7,
        W = Math.ceil(w * k),
        H = Math.ceil(h * k);
      if (small.width !== W || small.height !== H) Object.assign(small, { width: W, height: H });
      pen.globalCompositeOperation = "source-over";
      pen.fillStyle = "#000";
      pen.fillRect(0, 0, W, H);
      pen.globalCompositeOperation = "lighten";
      const seen = [];
      places.forEach(p => {
        const b = at(p[0]),
          r = [p[1] + b.left, p[2] + b.top, p[3] + b.left, p[4] + b.top];
        if (r[3] > -30 && r[1] < h + 30 && r[2] > -30 && r[0] < w + 30) seen.push([r, p[5]]);
      });
      seen.forEach(([r, much]) => {
        // a card ends where it ends, so its light changes inside its edge; round a text it fades
        if (much > 1) {
          pen.fillStyle = "#ff0"; // the list beside the page: from the edge of the screen on, the art is only a hint
          pen.fillRect(0, r[1] * k, (r[2] + 8) * k, (r[3] - r[1]) * k);
        } else if (much < 1) {
          const v = Math.round(255 * much);
          pen.fillStyle = `rgb(${v},0,0)`;
          pen.fillRect(r[0] * k, r[1] * k, (r[2] - r[0]) * k, (r[3] - r[1]) * k);
        } else
          SOFT.forEach(([m, tone]) => {
            pen.fillStyle = tone;
            pen.fillRect((r[0] - m) * k, (r[1] - m * 0.8 - pace) * k, (r[2] - r[0] + 2 * m) * k, (r[3] - r[1] + 1.6 * m + 2 * pace) * k);
          });
      });
      art.mask(small);
    };
    const paint = dt => {
      const seen = () => (c.style.display = N.shown || goal.current.look ? "" : "none"); // without a look the canvas is not there at all
      seen();
      const w = c.clientWidth || innerWidth,
        h = c.clientHeight || innerHeight,
        G = goal.current,
        still = calm() || held;
      const k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt((w > 900 ? 1.3e6 : 9e5) / Math.max(1, w * h))) * scale,
        W = Math.max(1, Math.round(w * k)),
        H = Math.max(1, Math.round(h * k));
      if (c.width !== W || c.height !== H) Object.assign(c, { width: W, height: H });
      if (!places || (stale && performance.now() > stale)) {
        stale = 0;
        measure();
      }
      veil(w, h, still);
      if (!N.mid || N.mid[2] !== w) middle(w, h);
      // Another substance: the old art goes out, the new one comes up
      if (N.look !== G.look) {
        N.shown = still || !N.look ? 0 : Math.max(0, N.shown - dt * 4);
        const ready = G.look ? art.prepare(G.look) : true;
        if (ready === false) goal.current = G.look = null;
        if (!N.shown && ready) {
          Object.assign(N, { look: G.look, color: G.color, from: G.dose, to: G.dose, wave: 1 });
          middle(w, h);
        }
      } else if (N.look) {
        N.shown = still ? 1 : Math.min(1, N.shown + dt * 1.6);
        // Another dose: it spreads as a wave from the place that was tapped
        if (N.wave >= 1 && N.to !== G.dose) {
          Object.assign(N, { from: N.to, to: G.dose, wave: 0, at: hand ? [hand[0], hand[1]] : N.mid.slice(0, 2) });
        }
        if (N.wave < 1) N.wave = still ? 1 : Math.min(1, N.wave + dt / (N.to !== G.dose ? 0.5 : 1.5));
      }
      const alive = N.look && N.shown > 0 ? "" : undefined;
      if (html.dataset.alive !== alive) alive === undefined ? delete html.dataset.alive : (html.dataset.alive = "");
      c.style.opacity = N.shown;
      seen();
      if (!N.look) return;
      if (!still) N.phase += dt * N.speed * (LOOK_PACE[N.look] || 1);
      const [x, y] = N.mid,
        unit = Math.min(140, 76 + 0.05 * w),
        far = Math.hypot(Math.max(N.at[0], w - N.at[0]), Math.max(N.at[1], h - N.at[1])) + 2 * unit,
        go = N.wave * N.wave * (3 - 2 * N.wave) * 0.75 + N.wave * 0.25;
      // The trail: every 70 ms the last place of the hand moves one back
      if (!still && performance.now() - rowAt > 70) {
        rowAt = performance.now();
        const fresh = hand && hand[3] && performance.now() - hand[2] < 160 ? 1 : 0; // only for a mouse: a finger that moves is scrolling
        N.row = [[hand ? hand[0] : 0, hand ? hand[1] : 0, fresh], ...N.row.slice(0, 7).map(r => [r[0], r[1], r[2] * 0.8])];
      }
      art.draw({
        look: N.look, color: N.color, page: N.page, light: G.theme === "light", phase: N.phase, unit: unit * k, soft: 9 * k, x: x * k, y: y * k,
        wave: [N.at[0] * k, N.at[1] * k, N.wave >= 1 ? 1e5 : (go * far - unit) * k, unit * 0.6 * k], to: N.to, from: N.from,
        trail: new Float32Array(N.row.flatMap(r => [(r[0] - x) / unit, (y - r[1]) / unit, still ? 0 : r[2]]))
      });
    };
    const step = t => {
      due = 0;
      if (lost) return;
      const wait = last ? t - last : 0,
        G = goal.current;
      // Nobody has touched the page for two minutes: the art comes to rest, and the battery with it
      const rest = performance.now() - touched > 120000 && !held;
      N.speed = Math.min(1, Math.max(0, N.speed + ((rest ? -1 : 1) * Math.min(50, wait)) / 2500));
      last = t;
      paint(Math.min(50, wait) / 1000);
      if (wait && !settled && N.look && !calm()) waits.push(wait); // a picture that stands still can stay sharp
      if (waits.length > 24) {
        const mid = waits.sort((x, y) => x - y)[12];
        if (before && mid > before * 0.9) {
          // Smaller was not faster: the phone holds back all pages, as in low-power mode. Back to the sharp picture
          scale = Math.min(1, scale / 0.8);
          settled = true;
        } else if (mid > 24 && scale > 0.5) {
          before = mid;
          scale *= 0.8;
        } else before = 0;
        waits = [];
      }
      const busy = N.look !== G.look || (N.look && (N.shown < 1 || N.to !== G.dose || N.wave < 1)),
        covered = html.classList.contains("is-locked") && !busy; // a panel lies over the page
      if (!document.hidden && !held && (busy || stale || (N.look && !calm() && !covered && (N.speed > 0 || !rest)))) due = requestAnimationFrame(step);
      else last = 0;
    };
    const ask = () => {
      if (!due && !lost && !document.hidden) due = requestAnimationFrame(step);
    };
    api.current = () => {
      stale = stale || performance.now() + 120;
      ask();
    };
    Object.assign(BACKDROP, {
      now: N,
      hold(on) {
        held = on;
        if (!on) ask();
      },
      at(phase, o, bare) { // paints one picture, for the tests; bare: without making way for text
        Object.assign(N, { phase, look: goal.current.look, color: goal.current.color, shown: 1, wave: 1, from: goal.current.dose, to: goal.current.dose }, o);
        while (N.look && art.prepare(N.look) === null);
        held = true;
        measure();
        if (bare) places = [];
        paint(0);
      },
      get scale() { return scale; },
      get places() { return places; }
    });
    const fit = new ResizeObserver(api.current),
      sees = new MutationObserver(api.current),
      sign = () => {
        touched = performance.now();
        ask();
      },
      point = e => {
        const p = e.touches ? e.touches[0] : e;
        if (p) hand = [p.clientX, p.clientY, performance.now(), e.pointerType === "mouse"];
        sign();
      },
      gone = e => {
        e.preventDefault();
        lost = true;
        c.style.opacity = 0;
        delete html.dataset.alive;
      };
    const page = c.parentNode;
    fit.observe(c);
    fit.observe(page);
    sees.observe(page, { childList: true, subtree: true, characterData: true });
    sees.observe(html, { attributes: true, attributeFilter: ["class", "data-motion", "data-look", "style"] });
    const quiet = { passive: true, capture: true };
    [["pointerdown", point], ["pointermove", point], ["touchmove", point], ["scroll", sign], ["keydown", sign], ["visibilitychange", ask]].forEach(([k, f]) => document.addEventListener(k, f, quiet));
    c.addEventListener("webglcontextlost", gone);
    ask();
    return () => {
      cancelAnimationFrame(due);
      lost = true;
      fit.disconnect();
      sees.disconnect();
      [["pointerdown", point], ["pointermove", point], ["touchmove", point], ["scroll", sign], ["keydown", sign], ["visibilitychange", ask]].forEach(([k, f]) => document.removeEventListener(k, f, quiet));
      delete html.dataset.alive;
      const e = c.getContext("webgl").getExtension("WEBGL_lose_context");
      if (e) e.loseContext();
    };
  }, []);
  useEffect(() => {
    if (api.current) api.current();
  });
  return h("canvas", { ref: canvas, className: "alive", "aria-hidden": true });
});
