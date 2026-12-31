/* ===== The opening =====
   An eye whose iris is made of the shapes people see under psychedelics: Heinrich Klüver's form constants (tunnel, honeycomb, spiral,
   cobweb). The title stands in the pupil. Then the pupil dilates, as it does under these substances, and the site is seen through it.
   The app calls OPENING.ready() when it is on the page; until then the opening goes on. Styles: css/intro.css. */
(function () {
  const root = document.documentElement,
    hot = window.claude && window.claude.hot,
    nav = performance.getEntriesByType("navigation")[0] || {};
  window.OPENING = { on: false, ready() {}, skip() {} };
  if (
    window.INTRO === false ||
    root.dataset.motion === "off" || // the reader's own setting
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    /reload|back_forward/.test(nav.type) || // not opened, only returned to
    (hot && hot.data && Object.keys(hot.data).length > 0) || // the site was updated while it was open; {} means it was opened
    location.hash === "#check"
  )
    return;

  /* ===== The picture =====
     One shader draws it all, in the coordinates of the visual cortex: u, the logarithm of the distance from the middle, and v, the angle.
     There the form constants are plain waves (Bressloff, Cowan and others, 2001): along u a tunnel, along v rays, oblique a spiral, three
     together a honeycomb. Growing and shrinking waves turn one form into the next. Wave numbers along v must be whole, or a seam shows.
     The function is also sent to the worker as text, so it uses nothing from outside itself. */
  function eye(canvas, keep) {
    const CELLS = 18, // cells around the eye
      K = CELLS * 1.1547; // wave number that makes them regular hexagons
    const shader = `
precision highp float;
uniform sampler2D N;
uniform vec4 W[9]; // 0 to 3, rays, rings, spiral, counter-spiral: wave numbers along u and v, phase, strength
#define G W[4] // middle of the pupil and its radius at rest, in pixels; distance to the farthest corner, in radii
#define P W[5] // the pupil: radius now, darkness; how far the light has come; how much of the rim is lit
#define S W[6] // seconds, the colour that travels, sag of the threads, strength of the fine threads
#define L W[7] // lowest and highest point of the relief; how far the exit has come; brightness of the rim
#define C W[8] // strength of the threads, greatest brightness of the pattern
const float K = ${K.toFixed(4)};
float h; vec2 g, g2; vec3 H, H2; // height, slope and curvature of the relief, and of its octave

vec3 hue(float s) { // around the site's colours: 0 lavender, magenta, coral, gold, mint, cyan, 1 lavender
  return vec3(.69, .626, .693) + vec3(.265, .202, .303)*cos(6.2832*(s - vec3(.282, .732, -.004)));
}
vec4 noise(vec2 q) {
  vec2 i = floor(q), f = q - i;
  return texture2D(N, (i + .5 + f*f*(3. - 2.*f))/64.);
}
void wave(vec4 k, float f, vec2 bend) {
  vec2 q = k.xy/K, b = q + bend/K;
  float c = cos(f), s = sin(f);
  vec3 t = q.xxy*q.xyy*k.w;
  h += k.w*c; g -= k.w*s*b; H -= c*t;
  g2 -= k.w*s*c*b; H2 -= (2.*c*c - 1.)*t;
}
// Distance to the nearest thread. Threads run along the floor of the valleys, where the slope across is zero; red and blue a little apart.
vec3 thread(vec2 g, vec3 H, float split) {
  float a = .5*(H.x - H.z), q = length(vec2(a, H.y)) + 1e-4, l = .5*(H.x + H.z) + q;
  vec2 e = normalize(a > 0. ? vec2(q + a, H.y) : vec2(H.y, q - a));
  return abs(dot(g, e)/max(l, .1) + vec3(-split, 0., split)*e.x) + 3.*max(.5 - l, 0.);
}
void main() {
  vec2 p = gl_FragCoord.xy - G.xy, d = normalize(p), l = vec2(-.6, .8);
  float dist = length(p), r = dist/(G.z*P.x), u = log(max(r, .7)), v = atan(p.y, p.x), rush = L.z;

  // Living tissue: everything is a little bent and runs in fibres away from the pupil.
  vec4 n = noise(d*(1.6 + u) + vec2(.1, -.07)*S.x);
  float fib = noise(vec2(v*10.18592 + 2.*n.x, u*(1.5 - rush) - S.x*.2)).x;
  vec2 x = vec2(u, v) + .17*(1. - .8*rush)*(n.xy - .5);

  h = 0.; g = g2 = vec2(0.); H = H2 = vec3(0.);
  float f = dot(W[0].xy, x) + W[0].z, q = sqrt(.5 + .5*cos(f)) + .001;
  wave(W[0], f, vec2(0.));
  // rings hang between the rays like the threads of a cobweb
  wave(W[1], dot(W[1].xy, x) + W[1].z + S.z*(2.*q - 1.), -W[0].xy*S.z*sin(f)/(2.*q));
  wave(W[2], dot(W[2].xy, x) + W[2].z, vec2(0.));
  wave(W[3], dot(W[3].xy, x) + W[3].z, vec2(0.));

  float top = clamp((h - L.x)/(L.y - L.x), 0., 1.), split = .25*smoothstep(.2, 1.3, u), thin = .1 + .75*K/dist;
  vec3 a = thread(g, H, split), b = thread(g2, H2, split),
    line = exp(-a*a/(thin*thin)), fine = exp(-b*b/(thin*thin*.6))*S.w;
  // drops of light where threads meet
  float bead = exp(-3.*dot(g, g)/(1. + 9.*thin*thin))*smoothstep(.15, .6, .5*(H.x + H.z) - length(vec2(.5*(H.x - H.z), H.y)));

  // Relief under two lights, one from the pupil, one from above on the left. The colour shifts with the slope, like oil on water.
  vec3 m = normalize(vec3(-g*.8, 1.));
  float near = max(dot(m, vec3(-.85, 0., .53)), 0.), film = .5*(1. - m.z),
    high = max(dot(m, normalize(vec3(dot(l, d), dot(l, vec2(-d.y, d.x)), .8))), 0.);
  vec3 lav = hue(-.1 + film + .12*m.y + .1*(n.z - .5)),
    acc = hue(S.y - .15*u - film*.4 + .15*(n.w - .5)), white = vec3(.95, .92, 1.),
    skin = mix(lav*vec3(.42, .27, .52), acc*(acc + .7)*.27, .12 + .5*smoothstep(.45, .75, n.z));

  vec3 col = vec3(.045, .03, .085);
  col += skin*(.1 + .6*top*top)*(.5 + fib);
  col += acc*vec3(1., .82, .95)*near*near*(.4 + .8*fib)*(.35 + .65*exp(-.8*u));
  col += lav*pow(high, 5.)*.36;
  col *= .78 + .36*pow(.5 + .5*cos(top*21. - S.x*2.), 3.);
  col += acc*(exp(-1.5*a.y)*.2 + fib*fib*exp(-3.5*u)*.45);
  col += mix(acc, white, .2)*(line*C.x + fine*.28)*(.5 + .6*n.z + .4*pow(.5 + .5*cos(5.*u - 1.5*S.x + 9.*n.x), 4.)) + white*bead*.6;
  col += white*pow(high, 70.)*.55*smoothstep(.3, .7, n.w);
  col += mix(lav, acc, n.z)*fib*fib*fib*rush*.8;
  col = 1. - exp(-col*1.6);
  // The pattern lives by its colours; its brightness is held low, so that nothing flashes when it drifts.
  float bright = dot(col*col, vec3(.2126, .7152, .0722));
  col *= sqrt(C.y*(1. - exp(-bright/C.y))/(bright + 1e-4));
  col = max(mix(vec3(dot(col, vec3(.3, .59, .11))), col, 1.3), 0.);

  // Light falls off outwards and at the start spreads from the pupil.
  float reach = length(p*vec2(.8, 1.2))/G.z + (n.x + fib*.5 - .75)*.6;
  float lit = (1.05 - .9*smoothstep(1.1, G.w, dist/G.z))*smoothstep(P.z, P.z - .9, reach);
  col = mix(vec3(.059, .043, .098), col, lit);

  // The pupil and its rim of light
  float e = r - 1. - .007*(fib - .5), dark = smoothstep(.012, -.012, e), up = dot(d, l),
    rim = (exp(-e*e*7000.) + .28*exp(-abs(e)*14.))*(.6 + .45*up)*smoothstep(P.w, P.w + .4, up);
  float alpha = mix(1., P.y, dark);
  col = mix(col, vec3(.024, .018, .043), dark)*alpha + mix(acc, white, .6)*rim*L.w
    + (fract(52.9829*fract(dot(gl_FragCoord.xy, vec2(.0671106, .0058372)))) - .5)*.012*alpha;
  gl_FragColor = vec4(col, alpha);
}`;

    const gl = canvas.getContext("webgl", { depth: false, antialias: false, preserveDrawingBuffer: !!keep });
    if (!gl || gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT).precision < 20) return null;
    const prog = gl.createProgram();
    [
      [gl.VERTEX_SHADER, "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }"],
      [gl.FRAGMENT_SHADER, shader],
    ].forEach(([kind, text]) => {
      const s = gl.createShader(kind);
      gl.shaderSource(s, text);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    });
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // one triangle covers the screen
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    let seed = 11;
    const dots = Uint8Array.from({ length: 64 * 64 * 4 }, () => ((seed = (seed * 16807) % 2147483647) >> 9) & 255);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 64, 64, 0, gl.RGBA, gl.UNSIGNED_BYTE, dots);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const all = gl.getUniformLocation(prog, "W[0]");

    // The forms: from which second; strength of rays, rings, spiral, counter-spiral; twist, sag and fine threads
    const FORMS = [
      [0, 0, 1, 0, 0, 0, 0, 0], // tunnel
      [0.35, 0, 1, 0, 0, 0, 0, 0],
      [0.95, 0, 1, 1, 1, 0, 0, 0.2], // honeycomb
      [1.45, 0, 1, 1, 1, -0.1, 0, 0.3],
      [2, 0, 0.12, 1, 0.08, -0.4, 0, 0.6], // spiral
      [2.3, 0, 0.12, 1, 0.08, -0.4, 0, 0.6],
      [2.9, 1, 0.9, 0, 0, 0, 0.8, 0.8], // cobweb
      [4, 1, 0.9, 0, 0, 0, 0.8, 0.8],
      [5.05, 0, 1, 1, 1, 0, 0, 0.2], // and back to the honeycomb, for as long as the app needs
    ];
    const soft = (a, b, x) => {
      x = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return x * x * (3 - 2 * x);
    };
    let k, r, far, w, h, up, dim;
    return {
      // The drawing is never larger than the screen, nor longer than long.
      size(s, long) {
        k = Math.min(s.dpr, long / Math.max(s.w, s.h));
        w = canvas.width = Math.round(s.w * k);
        h = canvas.height = Math.round(s.h * k);
        r = s.r * k;
        far = s.far / s.r;
        up = 1 - s.mid;
        dim = Math.min(1, 142 / s.r) ** 0.4; // larger patches of light are less bright
        gl.viewport(0, 0, w, h);
      },
      // The picture at a moment (seconds); x: how far the exit has come, 0 to 1.
      draw(t, x) {
        const s = t < 5.05 ? t : 0.95 + ((t - 0.95) % 4.1);
        let i = 1;
        while (FORMS[i][0] < s) i++;
        const m = soft(FORMS[i - 1][0], FORMS[i][0], s);
        let [, rays, rings, spiral, counter, twist, sag, fine] = FORMS[i].map((v, j) => FORMS[i - 1][j] + (v - FORMS[i - 1][j]) * m);
        const go = soft(0, 0.28, x),
          open = Math.max(0, (x - 0.15) / 0.75),
          change = Math.sin(Math.PI * m); // calmer while one form turns into the next
        rays += (1.2 - rays) * go;
        [rings, spiral, counter] = [rings, spiral, counter].map(v => v * (1 - go));
        const flow = 0.13 * (t - x), // in the exit only the pupil moves
          turn = 0.06 * (t - x) - twist * 0.6;
        const wave = (a, b, phase, strength) => [a, b, phase % (2 * Math.PI), strength],
          pupil =
            (1 + 0.02 * Math.sin(t * 2.4)) *
            (0.86 + 0.14 * soft(0, 0.9, t)) *
            (1 - 0.08 * soft(0, 0.18, x) * (1 - soft(0.18, 0.5, x))) *
            Math.exp(Math.log(far * 1.15) * open ** 1.6);
        gl.uniform4fv(all, [
          ...wave(CELLS * twist, CELLS, CELLS * turn, rays),
          ...wave(K, 0, -K * flow, rings),
          ...wave(-K / 2 + CELLS * twist, CELLS, (K / 2) * flow + CELLS * turn, spiral),
          ...wave(-K / 2 - CELLS * twist, -CELLS, (K / 2) * flow - CELLS * turn, counter),
          ...[w / 2, h * up, r, far],
          ...[pupil, 1 - soft(0.2, 0.45, x), 0.8 + 5 * soft(0, 1.1, t) ** 1.2, 1 - 2.4 * soft(0, 0.45, t)],
          ...[t, 0.03 + 0.244 * t, sag * (1 - go), fine + (0.6 - fine) * go],
          ...[1.5 * Math.min(rings, spiral, counter) - rings - spiral - counter - rays, rays + rings + spiral + counter],
          ...[go, 1 - 0.75 * soft(0, 0.15, x) + 0.5 * soft(0.55, 0.75, x)],
          ...[0.8 - 0.5 * change, dim * (0.34 - 0.1 * change - 0.16 * go), 0, 0],
        ]);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      free() {
        const x = gl.getExtension("WEBGL_lose_context");
        if (x) x.loseContext();
      },
    };
  }

  /* ===== The clock =====
     Draws picture after picture, in the worker or on the page. A long pause between two pictures counts as 50 ms, and time stands still
     while the tab is hidden. Says "first" with the first picture, "time" when the opening has been long enough, "end" after the exit,
     "no" when the picture is lost. Like eye(), it uses nothing from outside. */
  function play(eye, canvas, size, t, say) {
    const pic = eye(canvas);
    if (!pic) throw new Error("no picture");
    const next = canvas && self.requestAnimationFrame ? f => requestAnimationFrame(f) : f => setTimeout(() => f(performance.now()), 16);
    let long = 900, // points along the longer side
      top = Math.min(1600, Math.max(long, size.w, size.h)),
      last = 0,
      out = 0, // the moment the exit began
      still = false,
      told = "",
      waits = [];
    const step = now => {
      if (still || told === "end") return;
      if (last) {
        const wait = now - last;
        t += Math.min(50, wait) / 1000;
        // Keep up with the screen: fewer points when pictures take too long, more while there is room. One late picture does not count.
        waits.push(wait);
        const sum = waits.reduce((a, b) => a + b);
        if (waits.length > 9 || (waits.length > 2 && sum > 160)) {
          const each = (sum - Math.max(...waits)) / (waits.length - 1);
          waits = [];
          if (each > 21) pic.size(size, (top = long = Math.max(320, long * Math.max(0.5, Math.sqrt(15 / each)))));
          else if (each < 17.5 && long < top && !out) pic.size(size, (long = Math.min(top, long * 1.25)));
        }
      }
      last = now;
      const x = out ? Math.min(1, t - out) : 0;
      pic.draw(t, x);
      if (!told) say((told = "first"));
      if (told === "first" && t >= 3.2) say((told = "time"));
      if (x === 1) say((told = "end"));
      else next(step);
    };
    if (canvas)
      canvas.addEventListener("webglcontextlost", () => {
        if (told !== "end") say("no", t);
        told = "end";
      });
    pic.size(size, long);
    next(step);
    return m => {
      if (m.size) pic.size((size = m.size), long);
      if (m.out) out = t;
      if (m.stop) {
        told = "end";
        pic.free();
      }
      if (m.still === !still) {
        still = m.still;
        last = 0;
        if (!still) next(step);
      }
    };
  }

  /* ===== The elements ===== */
  const pt = /^pt/i.test(root.lang),
    lines = pt ? ["Guia de", "Substâncias", "Psicoativas"] : ["Psychoactive", "Substance", "Guide"],
    box = document.createElement("div");
  let i = 0;
  const letters = line => `<span class="op-l">${line.replace(/\S/g, c => `<i style="--i:${i++}">${c}</i>`)}</span>`;
  box.id = "opening";
  box.innerHTML = `<canvas></canvas>
<div class="op-iris" aria-hidden="true"><div><i></i><i></i><i></i><i></i></div><b></b></div>
<div class="op-text"><div class="op-title" role="img" aria-label="${lines.join(" ")}">${lines.map(letters).join(" ")}</div>
<div class="op-sub">${pt ? "Referência de redução de danos e educação" : "Harm reduction and educational reference"}</div></div>
<div class="op-keys"><button type="button" class="op-skip">${pt ? "Pular" : "Skip"}</button>
<button type="button" class="op-sos">${pt ? "Emergência" : "Emergency"}</button></div>`;
  const [skipKey, sosKey] = box.querySelectorAll("button");

  // The pupil at rest: its radius, its middle (from the top), the way from there to the farthest corner. The styles use them too.
  const measure = () => {
    const w = box.clientWidth || innerWidth,
      h = box.clientHeight || innerHeight,
      s = Math.min(w, h),
      low = w > h && h < 480, // a phone on its side: the eye makes room for the buttons
      r = Math.min((low ? 0.345 : 0.37) * s, 64 + 0.2 * s),
      mid = low ? 0.42 : 0.46,
      far = Math.hypot(w / 2, h * (1 - mid)),
      rings = Array.from({ length: 18 }, (_, k) => `rgba(15,11,25,${k % 2 ? 0 : 0.88}) ${r * 1.3 ** (k / 2 - 1)}px`);
    box.style.cssText = `--r:${r}px;--mid:${mid};--far:${far}px;--zoom:${(far / r) * 1.2};--rings:radial-gradient(circle,${rings})`;
    return { w, h, r, mid, far, dpr: window.devicePixelRatio || 1 };
  };
  // A canvas once handed to a worker, or whose picture is lost, cannot be used again.
  const fresh = () => {
    const c = document.createElement("canvas");
    c.setAttribute("aria-hidden", "true");
    box.replaceChild(c, box.querySelector("canvas"));
    return c;
  };

  /* ===== Who draws =====
     Three ways, each the rescue of the one before: 0 in a worker, so that loading the app does not disturb it; 1 on the page; 2 CSS alone. */
  let way = -1,
    tell = () => {},
    stop = tell,
    ready,
    enough,
    watch,
    again, // starts the waiting for the worker anew
    rescue;
  const begin = t => {
    stop();
    const me = ++way,
      canvas = fresh(),
      size = measure();
    const say = (word, at = t) => {
      if (me !== way || !OPENING.on) return;
      if (word === "first") {
        box.classList.add("is-on");
        if (!me) patience(6500, 3.2);
      } else if (word === "time") {
        clearTimeout(watch);
        again = null;
        enough = true;
        if (ready) leave();
      } else if (word === "end") end();
      else if (box.matches(".is-leaving")) skip();
      else begin(at);
    };
    // A worker that says nothing for so long is given up. While the tab is hidden nobody waits.
    const patience = (ms, at) => {
      again = () => patience(ms, at);
      clearTimeout(watch);
      if (!document.hidden) watch = setTimeout(() => say("no", at), ms);
    };
    clearTimeout(watch);
    again = null;
    try {
      if (!me) {
        const code = `let tell; onmessage = ({ data: m }) => {
          try { if (tell) tell(m); else tell = (${play})(${eye}, m.canvas, m.size, m.t, (...a) => postMessage(a)); }
          catch (e) { postMessage(["no"]); } };`;
        const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" })),
          off = canvas.transferControlToOffscreen(),
          worker = new Worker(url);
        stop = () => {
          worker.terminate();
          URL.revokeObjectURL(url);
        };
        tell = m => worker.postMessage(m);
        worker.onmessage = e => say(...e.data);
        worker.onerror = e => {
          e.preventDefault();
          say("no");
        };
        worker.postMessage({ canvas: off, size, t }, [off]);
        patience(1200, t);
      } else {
        if (me > 1) box.classList.add("is-simple");
        tell = me > 1 ? play(() => ({ size() {}, draw() {}, free() {} }), null, size, t, say) : play(eye, canvas, size, t, say);
        stop = () => tell({ stop: true });
      }
    } catch (e) {
      if (me < 2) begin(t);
      else end();
    }
  };

  /* ===== The way out ===== */
  const gone = () => box.matches(".is-leaving, .is-quick");
  const leave = () => {
    if (!OPENING.on || gone()) return;
    root.classList.remove("is-opening");
    box.classList.add("is-leaving");
    tell({ out: true });
    rescue = setTimeout(end, 1500); // if the drawing does not say that it has ended
  };
  const skip = () => {
    if (!OPENING.on || box.matches(".is-quick")) return;
    root.classList.remove("is-opening");
    box.classList.add("is-quick");
    clearTimeout(rescue);
    rescue = setTimeout(end, 260);
  };
  const help = () => {
    if (gone()) return;
    window.WANT_SOS = true;
    dispatchEvent(new Event("opening:sos"));
    call();
    skip();
  };
  // The guide has not arrived yet: the numbers stand above "Loading…" until its Emergency panel takes their place.
  const call = () => {
    const boot = document.querySelector("#root .boot");
    if (!boot) return;
    const places = pt
      ? [
          ["192", "Brasil (SAMU)"],
          ["112", "Europa"],
          ["911", "EUA e Canadá"]
        ]
      : [
          ["911", "USA and Canada"],
          ["112", "Europe"],
          ["192", "Brazil"]
        ];
    boot.classList.add("is-sos");
    boot.innerHTML = `<strong class="boot-t">${pt ? "Emergência" : "Emergency"}</strong><span class="calls">${places
      .map(([n, place]) => `<a class="call" href="tel:${n}"><span><strong>${n}</strong><small>${place}</small></span></a>`)
      .join("")}</span>`;
    boot.querySelector("a").focus({ preventScroll: true });
  };
  const deaf = list => list.forEach(([on, ...a]) => on.removeEventListener(...a));
  const end = () => {
    if (!OPENING.on) return;
    OPENING.on = false;
    root.classList.remove("is-opening");
    clearTimeout(watch);
    clearTimeout(rescue);
    deaf(held ? heard.slice(3) : heard);
    stop();
    box.remove();
    dispatchEvent(new Event("opening:end"));
  };

  /* ===== What the reader does ===== */
  let used, // the key that skipped: the page does not get to see it, neither pressed nor let go
    held; // it is still down
  const key = e => {
    const at = document.activeElement;
    if (e.type === "keydown" && !used && e.key !== "Shift" && !gone()) {
      if (e.key === "Tab") (at === skipKey || (e.shiftKey && at !== sosKey) ? sosKey : skipKey).focus(); // the page behind cannot be seen yet
      else {
        used = e.code || e.key;
        held = true;
        if (at === sosKey && /^(Enter| )$/.test(e.key)) help();
        else skip();
      }
    } else if (!used || used !== (e.code || e.key)) return;
    if (e.type === "keyup") {
      held = false;
      if (!OPENING.on) deaf(heard.slice(0, 3));
    }
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  const click = e => {
    e.stopPropagation();
    if (sosKey.contains(e.target)) help();
    else skip();
  };
  // Opened in a tab behind, it waits until somebody looks; the 20 seconds of the rescue in the styles start then.
  const look = () => {
    box.classList.toggle("is-still", document.hidden);
    if (way >= 0) {
      if (again) again();
      return tell({ still: document.hidden });
    }
    box.classList.toggle("is-unseen", document.hidden);
    if (!document.hidden) begin(0);
  };
  const heard = [
    [window, "keydown", key, true],
    [window, "keypress", key, true],
    [window, "keyup", key, true],
    [window, "resize", () => tell({ size: measure() })],
    [document, "visibilitychange", look],
    [box, "click", click],
    [box, "wheel", e => e.preventDefault(), { passive: false }],
    [box, "animationend", e => e.animationName === "op-gone" && end()],
  ];

  window.OPENING = {
    on: true,
    ready() {
      ready = true;
      if (enough) leave();
    },
    skip,
  };
  root.classList.add("is-opening");
  document.body.prepend(box);
  heard.forEach(([on, ...a]) => on.addEventListener(...a));
  if (!window.INTRO_STEP) return look();

  /* ===== For tests: no clock, one picture at a time ===== */
  let pic;
  try {
    pic = eye(fresh(), true);
  } catch (e) {}
  box.classList.add("is-on");
  if (pic) stop = pic.free;
  else box.classList.add("is-simple");
  OPENING.frame = (ms, exit) => {
    const out = exit !== undefined,
      size = measure();
    root.classList.toggle("is-opening", !out);
    box.classList.toggle("is-leaving", out);
    if (pic) {
      pic.size(size, 900);
      pic.draw(ms / 1000, exit || 0);
    }
    box.getAnimations({ subtree: true }).forEach(a => {
      a.pause();
      a.currentTime = /^op-out/.test(a.animationName) ? exit * 1000 : ms;
    });
  };
  OPENING.frame(0);
})();
