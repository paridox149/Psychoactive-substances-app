/* ===== The living background =====
   One canvas behind the page of a substance. It takes no room and answers no touch, so the page stays exactly as it is. Which picture it
   shows depends on the substance and on the dose chosen under "Effects and side effects". The pictures are in js/backgrounds/.
   The shadows behind the text belong to the page (backdrop.css), not to the canvas: a phone scrolls the page ahead of every script, so
   nothing on the canvas may depend on where the page stands.
   A substance without a look keeps the still glow (.stain in css/base.css), and so does every one when the browser has no WebGL or the file
   of the look has not arrived. */
const BACKDROP = {}; // for the tests
const between = (a, b, k) => a + (b - a) * k;

// The last step for every picture: edges that would run in steps from pixel to pixel, and so seem to flicker while they move, are smoothed
// along their direction (FXAA by Timothy Lottes, the short form)
const SMOOTH = `
precision highp float;
uniform sampler2D T;
uniform vec2 R;
vec3 at(vec2 o) { return texture2D(T, (gl_FragCoord.xy + o)/R).rgb; }
float lum(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
void main() {
  vec3 m = at(vec2(0.));
  float a = lum(at(vec2(-1., 1.))), b = lum(at(vec2(1., 1.))), c = lum(at(vec2(-1., -1.))), d = lum(at(vec2(1., -1.))), e = lum(m),
    lo = min(e, min(min(a, b), min(c, d))), hi = max(e, max(max(a, b), max(c, d)));
  vec2 way = vec2(c + d - a - b, a + c - b - d);
  way = clamp(way/(min(abs(way.x), abs(way.y)) + max((a + b + c + d)*.03125, .0078)), -8., 8.);
  vec3 near = .5*(at(way*-.1667) + at(way*.1667)), wide = near*.5 + .25*(at(way*-.5) + at(way*.5));
  float w = lum(wide);
  gl_FragColor = vec4(w < lo || w > hi ? near : wide, 1.);
}`;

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
  const rgb = hex => rgbOf(hex).map(v => v / 255);
  const build = text => {
    const prog = gl.createProgram();
    [
      [gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }"],
      [gl.FRAGMENT_SHADER, text]
    ].forEach(([kind, text]) => {
      const s = gl.createShader(kind);
      gl.shaderSource(s, text);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    });
    gl.bindAttribLocation(prog, 0, "a");
    gl.linkProgram(prog);
    return prog;
  };
  // Each picture is painted on a sheet of its own first, and from there, smoothed, on the canvas
  const smooth = build(SMOOTH),
    sheet = gl.createFramebuffer(),
    paper = gl.createTexture(),
    size = gl.getUniformLocation(smooth, "R");
  let wide = 0,
    high = 0;
  gl.bindTexture(gl.TEXTURE_2D, paper);
  [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR]
  ].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
  return {
    // null: still being prepared; false: it does not work here
    prepare(look) {
      let l = made[look];
      if (!l) {
        const prog = build(LOOK_HEAD.trim() + LOOKS[look].code + LOOK_FOOT.replace("LIFT", (LOOKS[look].lift || 0.62).toFixed(3)));
        l = made[look] = { prog, at: null };
      }
      if (l.at) return true;
      if (l.bad) return false;
      if (later && !gl.getProgramParameter(l.prog, later.COMPLETION_STATUS_KHR) && !gl.isContextLost()) return null;
      const no = [l.prog, smooth].find(p => !gl.getProgramParameter(p, gl.LINK_STATUS));
      if (no) {
        if (!gl.isContextLost())
          console.warn(
            look,
            gl
              .getAttachedShaders(no)
              .map(s => gl.getShaderInfoLog(s))
              .join("\n")
          );
        l.bad = true;
        return false;
      }
      l.at = {};
      ["R", "C", "U", "P", "L", "K", "G", "W", "D"].forEach(n => (l.at[n] = gl.getUniformLocation(l.prog, n)));
      return true;
    },
    draw(o) {
      const { prog, at } = made[o.look],
        H = canvas.height;
      gl.bindFramebuffer(gl.FRAMEBUFFER, sheet);
      if (wide !== canvas.width || high !== H) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, (wide = canvas.width), (high = H), 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, paper, 0);
      }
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
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.useProgram(smooth);
      gl.uniform2f(size, canvas.width, H);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
}

const Backdrop = React.memo(function Backdrop({ sub, dose, theme }) {
  const canvas = useRef(null),
    goal = useRef(null),
    api = useRef(null);
  const here = id => (LOOKS[id] ? id : null); // the files of the looks arrive after the guide has opened
  goal.current = { id: sub.id, look: here(sub.id), dose, color: sub.color, theme };
  useEffect(() => {
    const c = canvas.current,
      art = backdropPainter(c),
      html = document.documentElement;
    if (!art) return void (c.style.display = "none");
    const N = { look: null, phase: 6, shown: 0, from: 0, to: 0, wave: 1, at: [0, 0], speed: 1, mid: null, page: "" };
    let due = 0,
      last = 0,
      scale = 1, // smaller when the device is slow
      waits = [],
      before = 0, // the pace before the last change of size
      settled = false,
      lost = false,
      touched = performance.now(), // the last sign of a reader
      slid = -1e4, // when the page last moved
      aim = null, // the look that is wanted, and since when
      since = 0,
      hand = null, // where the page was last pressed: a new dose spreads from there. The art does not follow the mouse
      held = false;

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
    const under = () => html.classList.contains("is-opening"); // the opening lies over the page: one picture is made, and that waits
    const paint = dt => {
      goal.current.look = here(goal.current.id);
      const seen = () => (c.style.display = N.shown || goal.current.look ? "" : "none"); // without a look the canvas is not there at all
      seen();
      const w = c.clientWidth || innerWidth,
        h = c.clientHeight || innerHeight,
        G = goal.current,
        still = calm() || held || under(),
        now = performance.now();
      if (aim !== G.look) [aim, since] = [G.look, now];
      const k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt((w > 900 ? 1.3e6 : 9e5) / Math.max(1, w * h))) * scale,
        W = Math.max(1, Math.round(w * k)),
        H = Math.max(1, Math.round(h * k));
      if (c.width !== W || c.height !== H) Object.assign(c, { width: W, height: H });
      if (!N.mid || N.mid[2] !== w) middle(w, h);
      // Another substance: the old art goes out, the new one comes up
      if (N.look !== G.look) {
        N.shown = still || !N.look ? 0 : Math.max(0, N.shown - dt * 4);
        // Preparing a new look can hold the page up for a moment. So it waits until the page has stopped sliding, but not for long
        const ready = now - slid < 200 && now - since < 1500 ? null : G.look ? art.prepare(G.look) : true;
        if (ready === false) G.look = null; // the still glow
        if (!N.shown && ready) {
          Object.assign(N, { look: G.look, color: G.color, from: G.dose, to: G.dose, wave: 1 });
          middle(w, h);
        }
      } else if (N.look) {
        N.shown = still ? 1 : Math.min(1, N.shown + dt * 1.6);
        // Another dose: it spreads as a wave from the place that was tapped
        if (N.wave >= 1 && N.to !== G.dose) {
          Object.assign(N, { from: N.to, to: G.dose, wave: 0, at: hand || N.mid.slice(0, 2) });
        }
        if (N.wave < 1) N.wave = still ? 1 : Math.min(1, N.wave + dt / (N.to !== G.dose ? 0.5 : 1.5));
      }
      const alive = N.look && N.shown > 0 ? "" : undefined;
      if (html.dataset.alive !== alive) alive === undefined ? delete html.dataset.alive : (html.dataset.alive = "");
      c.style.opacity = N.shown;
      seen();
      if (!N.look) return;
      if (!still) N.phase += dt * N.speed * (LOOKS[N.look].pace || 1);
      const [x, y] = N.mid,
        unit = Math.min(140, 76 + 0.05 * w),
        far = Math.hypot(Math.max(N.at[0], w - N.at[0]), Math.max(N.at[1], h - N.at[1])) + 2 * unit,
        go = N.wave * N.wave * (3 - 2 * N.wave) * 0.75 + N.wave * 0.25;
      art.draw({
        look: N.look,
        color: N.color,
        page: N.page || (N.page = getComputedStyle(html).getPropertyValue("--page").trim()),
        light: G.theme === "light",
        phase: N.phase,
        unit: unit * k,
        x: x * k,
        y: y * k,
        wave: [N.at[0] * k, N.at[1] * k, N.wave >= 1 ? 1e5 : (go * far - unit) * k, unit * 0.6 * k],
        to: N.to,
        from: N.from
      });
    };
    const busy = () => N.look !== goal.current.look || !!(N.look && (N.shown < 1 || N.to !== goal.current.dose || N.wave < 1)); // a change is under way
    const step = t => {
      due = 0;
      if (lost) return;
      const wait = last ? t - last : 0;
      // Nobody has touched the page for two minutes: the art comes to rest, and the battery with it
      const rest = performance.now() - touched > 120000 && !held;
      N.speed = Math.min(1, Math.max(0, N.speed + ((rest ? -1 : 1) * Math.min(50, wait)) / 2500));
      last = t;
      paint(Math.min(50, wait) / 1000);
      if (wait && !settled && N.look && !calm() && !document.getElementById("opening")) waits.push(wait); // a picture that stands still can stay sharp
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
      const covered = (html.classList.contains("is-locked") || under()) && !busy(); // a panel lies over the page, or the opening
      if (!document.hidden && (busy() || (N.look && !held && !calm() && !covered && (N.speed > 0 || !rest))))
        due = requestAnimationFrame(step);
      else last = 0;
    };
    const ask = () => {
      if (!due && !lost && !document.hidden) due = requestAnimationFrame(step);
    };
    api.current = ask;
    const forTests = {
      now: N,
      hold(on) {
        held = on;
        if (!on) ask();
      },
      at(phase, o) {
        // paints one picture, for the tests
        Object.assign(
          N,
          { phase, look: goal.current.look, color: goal.current.color, shown: 1, wave: 1, from: goal.current.dose, to: goal.current.dose },
          o
        );
        while (N.look && art.prepare(N.look) === null);
        held = true;
        paint(0);
      },
      get scale() {
        return scale;
      },
      get busy() {
        return !lost && busy();
      }
    };
    Object.defineProperties(BACKDROP, Object.getOwnPropertyDescriptors(forTests)); // so that scale and busy are asked anew each time
    const fit = new ResizeObserver(ask),
      sees = new MutationObserver(() => {
        N.page = "";
        ask();
      }),
      sign = () => {
        touched = performance.now();
        ask();
      },
      slide = () => {
        slid = performance.now();
        sign();
      },
      press = e => {
        hand = [e.clientX, e.clientY];
        sign();
      },
      gone = e => {
        e.preventDefault();
        lost = true;
        c.style.opacity = 0;
        delete html.dataset.alive;
      };
    fit.observe(c);
    sees.observe(html, { attributes: true, attributeFilter: ["class", "data-motion", "data-look", "style"] });
    const quiet = { passive: true, capture: true },
      hears = [
        ["pointerdown", press],
        ["pointermove", sign],
        ["touchmove", sign],
        ["scroll", slide],
        ["keydown", sign],
        ["visibilitychange", ask],
        ["load", ask], // the file of a look has arrived
        ["DOMContentLoaded", ask]
      ];
    hears.forEach(([k, f]) => document.addEventListener(k, f, quiet));
    c.addEventListener("webglcontextlost", gone);
    ask();
    return () => {
      cancelAnimationFrame(due);
      lost = true;
      fit.disconnect();
      sees.disconnect();
      hears.forEach(([k, f]) => document.removeEventListener(k, f, quiet));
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
