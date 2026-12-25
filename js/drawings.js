/* Short names for React, used from here on: h(tag, properties, children) draws an element. There is no build step and no JSX. */
var h = React.createElement,
  Frag = React.Fragment,
  useState = React.useState,
  useEffect = React.useEffect,
  useLayoutEffect = React.useLayoutEffect,
  useRef = React.useRef;

/* ===== Colour helpers ===== */
function rgbOf(hex) {
  var n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hexOf(a) {
  return (
    "#" +
    a
      .map(function (v) {
        v = Math.max(0, Math.min(255, Math.round(v)));
        return (v < 16 ? "0" : "") + v.toString(16);
      })
      .join("")
  );
}
function mix(a, b, t) {
  var A = rgbOf(a),
    B = rgbOf(b);
  return hexOf(
    A.map(function (v, i) {
      return v + (B[i] - v) * t;
    })
  );
}
function lum(hex) {
  var c = rgbOf(hex).map(function (v) {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  var x = lum(a),
    y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
// Nudge a colour towards white (dark theme) or black (light theme) until it is readable on bg.
function inkOn(hex, bg, min) {
  var to = lum(bg) < 0.25 ? "#ffffff" : "#000000",
    c = hex;
  for (var i = 0; i < 24 && contrast(c, bg) < min; i++) c = mix(c, to, 0.07);
  return c;
}
var SURFACE = { dark: "#1a1529", light: "#ffffff" };
// c = marks and fills (3:1 or better), ink = text (at least 4.5:1, also on tinted backgrounds), on = text on top of c.
// Same hue for a substance everywhere in the app.
function tone(hex, theme) {
  var bg = SURFACE[theme],
    c = inkOn(hex, bg, 3);
  return { c: c, ink: inkOn(hex, bg, 5.6), on: contrast(c, "#060310") >= contrast(c, "#ffffff") ? "#060310" : "#ffffff" };
}

/* ===== Specimens: small drawings of what each form of a substance looks like =====
   SPECIMEN[kind](colour, colour2) returns SVG nodes in a 100x100 box. Colours come from
   SUBSTANCES[].look.forms, so adding a form is a data change, not a drawing change. */
function rnd(seed) {
  var s = seed;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
function sP(d, f, o) {
  return h("path", Object.assign({ d: d, fill: f }, o));
}
function sE(x, y, a, b, f, o) {
  return h("ellipse", Object.assign({ cx: x, cy: y, rx: a, ry: b, fill: f }, o));
}
function sC(x, y, r, f, o) {
  return h("circle", Object.assign({ cx: x, cy: y, r: r, fill: f }, o));
}
function sR(x, y, w, t, r, f, o) {
  return h("rect", Object.assign({ x: x, y: y, width: w, height: t, rx: r, fill: f }, o));
}
function sL(d, c, w, o) {
  return h("path", Object.assign({ d: d, fill: "none", stroke: c, strokeWidth: w, strokeLinecap: "round", strokeLinejoin: "round" }, o));
}
function sG(tf, kids) {
  return h.apply(null, ["g", { transform: tf }].concat(kids));
}
function sV(d, f, ov) {
  return [sP(d, f), sP(d, "url(#sp-" + ov + ")")];
} // flat shape + light and shade
function sVR(x, y, w, t, r, f, ov) {
  return [sR(x, y, w, t, r, f), sR(x, y, w, t, r, "url(#sp-" + ov + ")")];
}
function sShadow(x, y, a, b) {
  return sE(x, y, a, b, "#000", { opacity: 0.2 });
}
var SP_GLASS = "rgba(255,255,255,0.16)",
  SP_EDGE = "rgba(255,255,255,0.62)",
  SP_STEEL = "#b9c0ca";
function spPill(x, y, r, rot, c) {
  return sG("translate(" + x + " " + y + ") rotate(" + rot + ")", [
    sE(0, r * 0.26, r, r * 0.68, mix(c, "#000000", 0.34)),
    sE(0, 0, r, r * 0.68, c),
    sE(0, 0, r, r * 0.68, "url(#sp-top)"),
    sE(0, 0, r * 0.8, r * 0.5, "none", { stroke: mix(c, "#ffffff", 0.45), strokeWidth: 0.8, opacity: 0.7 }),
    sL("M0 " + -r * 0.5 + " L0 " + r * 0.5, mix(c, "#000000", 0.32), 1.3)
  ]);
}
function spCaplet(x, y, rot, c, score) {
  return sG("translate(" + x + " " + y + ") rotate(" + rot + ")", [
    sR(-23, -7, 46, 19, 9.5, mix(c, "#000000", 0.34)),
    sR(-23, -10, 46, 19, 9.5, c),
    sR(-23, -10, 46, 19, 9.5, "url(#sp-top)"),
    score ? sL("M0 -8 L0 7", mix(c, "#000000", 0.3), 1.3) : null
  ]);
}
function spCapsule(x, y, rot, a, b) {
  return sG("translate(" + x + " " + y + ") rotate(" + rot + ")", [
    sE(0, 13, 24, 4, "#000", { opacity: 0.18 }),
    sP("M1 -10 L-15 -10 A10 10 0 0 0 -15 10 L1 10 Z", a),
    sP("M-1 -9 L15 -9 A9 9 0 0 1 15 9 L-1 9 Z", b),
    sP("M1 -10 L-15 -10 A10 10 0 0 0 -15 10 L1 10 Z", a),
    sR(-25, -10, 50, 20, 10, "url(#sp-top)"),
    sL("M1 -10 L1 10", mix(a, "#000000", 0.35), 0.9),
    sL("M-17 -5.5 L15 -5", "#fff", 1.8, { opacity: 0.55 })
  ]);
}
function spLeafBit(x, y, s, rot, c) {
  return sG("translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s + ")", [
    sP("M0 -9 Q7 -3 0 10 Q-7 -3 0 -9Z", c),
    sL("M0 -7 L0 8", mix(c, "#000000", 0.28), 0.8)
  ]);
}
function spMush(x, y, s, rot, cap, stem, bruise) {
  return sG("translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s + ")", [
    sL("M0 0 Q3 16 -1 34", stem, 6),
    sL("M-1 0 Q1 16 -2.4 34", "#fff", 1.4, { opacity: 0.35 }),
    bruise ? sL("M0.6 22 Q1 28 -1 34", "#5f86bd", 5, { opacity: 0.55 }) : null,
    sP("M-16 4 Q-15 -14 0 -17 Q15 -14 16 4 Q0 9 -16 4Z", cap),
    sP("M-16 4 Q-15 -14 0 -17 Q15 -14 16 4 Q0 9 -16 4Z", "url(#sp-ball)")
  ]);
}
var SPECIMEN = {
  powder: function (c) {
    var r = rnd(41),
      o = [sShadow(50, 74, 37, 7)],
      d = "M12 72 C22 70 27 62 33 53 C39 43 44 36 52 36 C60 36 64 45 70 54 C75 62 80 70 89 72 C80 78 66 80 50 80 C34 80 21 78 12 72Z",
      i,
      x,
      y,
      t;
    o = o.concat(sV(d, c, "top"));
    for (i = 0; i < 34; i++) {
      t = r();
      x = 24 + r() * 52;
      y = 76 - t * (38 - Math.abs(x - 51) * 1.05);
      o.push(sC(x, y, 0.5 + r() * 0.8, r() > 0.5 ? "#fff" : mix(c, "#000000", 0.35), { opacity: 0.45 }));
    }
    for (i = 0; i < 20; i++) {
      x = 12 + r() * 76;
      y = 77 + r() * 8;
      o.push(sC(x, y, 0.5 + r() * 0.9, c, { opacity: 0.9 }));
    }
    return o;
  },
  crystal: function (c) {
    var o = [sShadow(50, 72, 33, 8)];
    [
      [33, 63, 34, 11, -62],
      [66, 65, 32, 10, 58],
      [50, 69, 38, 11, 84],
      [40, 50, 36, 12, -24],
      [61, 48, 38, 12, 20],
      [52, 58, 30, 11, -6],
      [74, 52, 17, 7, -38],
      [25, 48, 15, 6, 30]
    ].forEach(function (q) {
      var L = q[2] / 2,
        w = q[3] / 2;
      o.push(
        sG("translate(" + q[0] + " " + q[1] + ") rotate(" + q[4] + ")", [
          h("polygon", {
            points:
              "0," +
              -L +
              " " +
              w +
              "," +
              (-L + w * 1.4) +
              " " +
              w +
              "," +
              (L - w) +
              " 0," +
              L +
              " " +
              -w +
              "," +
              (L - w * 1.3) +
              " " +
              -w +
              "," +
              (-L + w),
            fill: c,
            opacity: 0.93,
            stroke: mix(c, "#000000", 0.25),
            strokeWidth: 0.6
          }),
          h("polygon", {
            points: "0," + -L + " " + w + "," + (-L + w * 1.4) + " " + w + "," + (L - w) + " 0," + L,
            fill: mix(c, "#24304a", 0.3),
            opacity: 0.75
          }),
          sL("M" + -w * 0.45 + " " + (-L + w * 1.6) + " L" + -w * 0.45 + " " + (L - w * 1.8), "#fff", 1.1, { opacity: 0.9 })
        ])
      );
    });
    return o;
  },
  rock: function (c) {
    var o = [sShadow(50, 74, 36, 7)];
    [
      [40, 58, 1.25, 0],
      [68, 64, 0.86, 40],
      [24, 69, 0.5, 80]
    ].forEach(function (q) {
      o.push(
        sG("translate(" + q[0] + " " + q[1] + ") scale(" + q[2] + ") rotate(" + q[3] + ")", [
          h("polygon", { points: "-17,4 -12,-11 2,-16 15,-8 18,5 7,15 -9,14", fill: c }),
          h("polygon", { points: "-17,4 -12,-11 2,-16 -2,-3", fill: mix(c, "#ffffff", 0.5) }),
          h("polygon", { points: "2,-16 15,-8 18,5 -2,-3", fill: mix(c, "#ffffff", 0.22) }),
          h("polygon", { points: "-2,-3 18,5 7,15 -9,14", fill: mix(c, "#000000", 0.2) }),
          h("polygon", { points: "-17,4 -2,-3 -9,14", fill: mix(c, "#000000", 0.08) })
        ])
      );
    });
    return o;
  },
  tablet: function (c) {
    return [sShadow(50, 74, 36, 7), spPill(36, 60, 19, -10, c), spPill(66, 62, 17, 14, c), spPill(52, 37, 17, 4, c)];
  },
  bar: function (c) {
    return [
      sShadow(50, 72, 36, 7),
      sG("translate(50 48) rotate(-20)", [
        sR(-35, -6, 70, 19, 4, mix(c, "#000000", 0.34)),
        sR(-35, -10, 70, 19, 4, c),
        sR(-35, -10, 70, 19, 4, "url(#sp-top)"),
        sL("M-17.5 -9 L-17.5 8 M0 -9 L0 8 M17.5 -9 L17.5 8", mix(c, "#000000", 0.32), 1.4)
      ]),
      sG("translate(68 74) rotate(12)", [
        sR(-9, -5, 18, 16, 4, mix(c, "#000000", 0.34)),
        sR(-9, -8, 18, 16, 4, c),
        sR(-9, -8, 18, 16, 4, "url(#sp-top)")
      ])
    ];
  },
  oblong: function (c) {
    return [sShadow(50, 72, 35, 7), spCaplet(42, 60, -22, c, 1), spCaplet(62, 42, 14, c, 1)];
  },
  oblong_core: function (a, b) {
    var r = rnd(9),
      o = [sShadow(50, 72, 35, 7), spCaplet(40, 40, -20, a, 0)],
      k = [],
      i;
    for (i = 0; i < 9; i++) k.push(sC(-3 + r() * 6, -6 + r() * 12, 0.7, "#fff", { opacity: 0.5 }));
    o.push(
      sG(
        "translate(62 64) rotate(10)",
        [
          sP("M-2 -10 L13 -10 A9.5 9.5 0 0 1 13 9 L-2 9 Z", mix(a, "#000000", 0.3), { transform: "translate(0 3)" }),
          sP("M-2 -10 L13 -10 A9.5 9.5 0 0 1 13 9 L-2 9 Z", a),
          sP("M-2 -10 L13 -10 A9.5 9.5 0 0 1 13 9 L-2 9 Z", "url(#sp-top)"),
          sE(-2, -0.5, 6, 9.5, a),
          sE(-2, -0.5, 4.8, 7.6, b)
        ].concat(k)
      )
    );
    return o;
  },
  capsule: function (a, b) {
    return [spCapsule(42, 62, -24, a, b || mix(a, "#ffffff", 0.5)), spCapsule(60, 38, 16, a, b || mix(a, "#ffffff", 0.5))];
  },
  softgel: function (c) {
    var one = function (x, y, r) {
      return sG("translate(" + x + " " + y + ") rotate(" + r + ")", [
        sE(0, 10, 21, 4, "#000", { opacity: 0.18 }),
        sE(0, 0, 23, 12.5, c, { opacity: 0.92 }),
        sE(0, 0, 23, 12.5, "url(#sp-ball)"),
        sE(-7, -5, 9, 2.6, "#fff", { opacity: 0.7 })
      ]);
    };
    return [one(42, 61, -18), one(61, 39, 14)];
  },
  vial: function (c) {
    return [sShadow(50, 84, 24, 5)].concat(sVR(39, 13, 22, 12, 2.5, SP_STEEL, "side"), [
      sR(43, 25, 14, 8, 1, SP_GLASS, { stroke: SP_EDGE, strokeWidth: 1 }),
      sR(30, 32, 40, 51, 9, SP_GLASS, { stroke: SP_EDGE, strokeWidth: 1.3 }),
      sP("M32 50 L68 50 L68 74 Q68 81 61 81 L39 81 Q32 81 32 74 Z", c, { opacity: 0.86 }),
      sE(50, 50, 18, 3.4, mix(c, "#ffffff", 0.45)),
      sL("M36 40 L36 72", "#fff", 2.4, { opacity: 0.55 })
    ]);
  },
  dropper: function (c) {
    return [sShadow(50, 86, 22, 5)].concat(sVR(44, 8, 12, 17, 6, "#54505f", "side"), sVR(40, 24, 20, 9, 2, "#d9d5e2", "side"), [
      sR(32, 33, 36, 51, 8, SP_GLASS, { stroke: SP_EDGE, strokeWidth: 1.3 }),
      sP("M34 48 L66 48 L66 76 Q66 82 60 82 L40 82 Q34 82 34 76 Z", c, { opacity: 0.9 }),
      sL("M50 33 L50 70", "#fff", 3, { opacity: 0.5 }),
      sR(38, 56, 24, 18, 2, "#fff", { opacity: 0.75 }),
      sL("M42 62 L58 62 M42 67 L53 67", "#8a84a0", 1.3)
    ]);
  },
  ampoule: function (c) {
    var one = function (x, rot, s) {
      return sG("translate(" + x + " 50) rotate(" + rot + ") scale(" + s + ")", [
        sP("M0 -40 L4 -22 Q4 -17 9 -13 L9 28 Q9 35 0 35 Q-9 35 -9 28 L-9 -13 Q-4 -17 -4 -22 Z", SP_GLASS, {
          stroke: SP_EDGE,
          strokeWidth: 1.2
        }),
        sP("M-8 -4 L8 -4 L8 27 Q8 34 0 34 Q-8 34 -8 27 Z", c, { opacity: 0.85 }),
        sL("M-4.6 -9 L-4.6 26", "#fff", 1.8, { opacity: 0.65 }),
        sL("M-4 -20 L4 -20", "#6fa0d8", 1.6)
      ]);
    };
    return [sShadow(50, 86, 26, 5), one(37, -10, 0.98), one(62, 12, 0.98)];
  },
  syrup: function (c) {
    return [sShadow(50, 86, 24, 5)].concat(sVR(40, 11, 20, 13, 2.5, "#f1eef6", "side"), [
      sP("M43 24 L57 24 L57 30 Q70 33 70 44 L70 78 Q70 84 64 84 L36 84 Q30 84 30 78 L30 44 Q30 33 43 30 Z", c),
      sP("M43 24 L57 24 L57 30 Q70 33 70 44 L70 78 Q70 84 64 84 L36 84 Q30 84 30 78 L30 44 Q30 33 43 30 Z", "url(#sp-side)"),
      sR(33, 49, 34, 23, 2, "#fff", { opacity: 0.88 }),
      sL("M38 56 L62 56 M38 61 L58 61 M38 66 L52 66", mix(c, "#3a3450", 0.55), 1.6),
      sL("M35 40 L35 46", "#fff", 2, { opacity: 0.6 })
    ]);
  },
  cup: function (c) {
    return [
      sShadow(50, 86, 22, 5),
      sP("M27 29 L73 29 L67 82 Q50 88 33 82 Z", "#efebe4"),
      sP("M27 29 L73 29 L67 82 Q50 88 33 82 Z", "url(#sp-side)"),
      sE(50, 29, 23, 6.4, "#fbf9f4"),
      sE(50, 30, 20, 5, c),
      sE(44, 29, 8, 1.6, "#fff", { opacity: 0.28 })
    ];
  },
  can: function (c) {
    return [sShadow(50, 86, 20, 5)].concat(sVR(33, 20, 34, 63, 4, c, "side"), [
      sP("M33 58 L48 40 L46 52 L67 38 L67 46 L52 64 L54 52 L33 67 Z", "#fff", { opacity: 0.75 }),
      sE(50, 20, 17, 4.4, "#dfe3ea"),
      sE(50, 20, 13, 3, "#b4bac6"),
      sE(50, 83, 17, 3.4, mix(c, "#000000", 0.3))
    ]);
  },
  glass: function (c) {
    return [
      sShadow(50, 86, 20, 5),
      sP("M31 24 L69 24 L64 82 Q50 86 36 82 Z", SP_GLASS, { stroke: SP_EDGE, strokeWidth: 1.2 }),
      sP("M32.6 36 L67.4 36 L63 81 Q50 84.6 37 81 Z", c, { opacity: 0.94 }),
      sP("M32.6 36 L67.4 36 L63 81 Q50 84.6 37 81 Z", "url(#sp-side)"),
      sC(38, 33, 6, "#fdfaf1"),
      sC(47, 31, 7, "#fffdf6"),
      sC(57, 32, 6.6, "#fdfaf1"),
      sC(64, 34, 4.4, "#fffdf6"),
      sC(45, 58, 1.2, "#fff", { opacity: 0.7 }),
      sC(54, 66, 1, "#fff", { opacity: 0.7 }),
      sC(50, 50, 0.9, "#fff", { opacity: 0.7 })
    ];
  },
  wine: function (c) {
    return [
      sShadow(50, 87, 18, 4),
      sP("M34 16 L66 16 Q70 46 50 50 Q30 46 34 16 Z", SP_GLASS, { stroke: SP_EDGE, strokeWidth: 1.2 }),
      sP("M34 29 L66.4 29 Q66 46 50 48.6 Q34 46 34 29 Z", c),
      sE(50, 29, 16.2, 2.8, mix(c, "#ffffff", 0.25)),
      sL("M50 50 L50 82", SP_EDGE, 2.4),
      sE(50, 84, 15, 3.4, SP_GLASS, { stroke: SP_EDGE, strokeWidth: 1.2 }),
      sL("M39 21 Q37 34 42 42", "#fff", 1.8, { opacity: 0.6 })
    ];
  },
  bottle: function (c) {
    return [sShadow(50, 88, 20, 4)].concat(sVR(44, 8, 12, 9, 2, "#6b5a3a", "side"), [
      sP("M45 17 L55 17 L55 32 Q67 37 67 47 L67 80 Q67 86 61 86 L39 86 Q33 86 33 80 L33 47 Q33 37 45 32 Z", SP_GLASS, {
        stroke: SP_EDGE,
        strokeWidth: 1.3
      }),
      sP("M34.6 48 L65.4 48 L65.4 79 Q65.4 84.4 60 84.4 L40 84.4 Q34.6 84.4 34.6 79 Z", c, { opacity: 0.72 }),
      sR(37, 55, 26, 20, 1.5, "#fff", { opacity: 0.85 }),
      sL("M41 61 L59 61 M43 66 L57 66 M46 70 L54 70", "#8d86a6", 1.4),
      sL("M38 46 L38 52", "#fff", 2, { opacity: 0.6 })
    ]);
  },
  brew: function (c) {
    return [
      sShadow(50, 82, 28, 6),
      sP("M20 45 Q22 80 50 82 Q78 80 80 45 Z", "#8a6248"),
      sP("M20 45 Q22 80 50 82 Q78 80 80 45 Z", "url(#sp-side)"),
      sE(50, 45, 30, 9.4, "#a87c5e"),
      sE(50, 46, 26, 7.2, c),
      sE(42, 44.6, 10, 2, "#fff", { opacity: 0.22 }),
      sL("M27 61 Q50 72 73 61", "#6d4a35", 1.4, { opacity: 0.7 })
    ];
  },
  leaf: function (c) {
    var r = rnd(17),
      o = [sShadow(50, 74, 36, 7)],
      i,
      a,
      d;
    for (i = 0; i < 30; i++) {
      a = r() * 6.28;
      d = Math.sqrt(r());
      o.push(
        spLeafBit(
          50 + Math.cos(a) * d * 29,
          60 + Math.sin(a) * d * 15 - (1 - d) * 9,
          0.62 + r() * 0.5,
          r() * 360,
          mix(c, r() > 0.5 ? "#ffffff" : "#000000", r() * 0.24)
        )
      );
    }
    return o;
  },
  bud: function (c) {
    var r = rnd(23),
      o = [sShadow(50, 84, 20, 5), sL("M50 84 L50 74", mix(c, "#000000", 0.3), 3.4)],
      i,
      y,
      w,
      x;
    for (i = 0; i < 46; i++) {
      y = 78 - i * 1.35;
      w = 20 * Math.sin(Math.PI * (0.14 + 0.86 * (1 - i / 46)) * 0.92) + 2;
      x = 50 + (r() - 0.5) * 2 * w;
      o.push(
        sE(x, y, 5 + r() * 3, 4 + r() * 2.4, mix(c, r() > 0.45 ? "#ffffff" : "#1c2b12", r() * 0.3), {
          transform: "rotate(" + (r() * 70 - 35) + " " + x + " " + y + ")"
        })
      );
    }
    for (i = 0; i < 16; i++) {
      y = 24 + r() * 48;
      x = 50 + (r() - 0.5) * 30;
      o.push(sL("M" + x + " " + y + " q" + (r() * 6 - 3) + " -3 " + (r() * 8 - 4) + " -6", "#d6863a", 1.1));
    }
    for (i = 0; i < 46; i++) o.push(sC(50 + (r() - 0.5) * 34, 20 + r() * 58, 0.55, "#fff", { opacity: 0.85 }));
    return o;
  },
  brick: function (c) {
    var r = rnd(5),
      o = [
        sShadow(50, 78, 36, 7),
        h("polygon", { points: "14,46 50,32 88,44 52,60", fill: mix(c, "#ffffff", 0.18) }),
        h("polygon", { points: "14,46 52,60 52,80 14,65", fill: c }),
        h("polygon", { points: "52,60 88,44 88,62 52,80", fill: mix(c, "#000000", 0.24) })
      ],
      i,
      x,
      y;
    for (i = 0; i < 38; i++) {
      x = 17 + r() * 66;
      y = 45 + r() * 28;
      o.push(
        sL(
          "M" + x + " " + y + " l" + (r() * 5 - 2.5) + " " + (r() * 3 - 1.5),
          r() > 0.5 ? mix(c, "#d9c79a", 0.6) : mix(c, "#000000", 0.45),
          0.9,
          { opacity: 0.75 }
        )
      );
    }
    return o;
  },
  resin: function (c) {
    var d = "M20 60 Q18 42 36 37 Q50 27 66 37 Q84 42 81 58 Q80 74 60 76 Q38 81 26 73 Q20 69 20 60Z";
    return [sShadow(50, 78, 34, 6)].concat(sV(d, c, "ball"), [
      sP("M32 47 Q42 37 55 38 Q44 43 36 53 Q31 54 32 47Z", "#fff", { opacity: 0.42 }),
      sE(64, 56, 7, 3, "#fff", { opacity: 0.12 }),
      sE(84, 77, 6, 4, c),
      sE(83, 75.6, 2.6, 1, "#fff", { opacity: 0.4 })
    ]);
  },
  wax: function (c) {
    return [
      sShadow(50, 74, 36, 7),
      h("polygon", { points: "16,56 30,36 58,32 82,44 78,66 48,74 24,70", fill: c, opacity: 0.92 }),
      h("polygon", { points: "16,56 30,36 58,32 52,52", fill: "#fff", opacity: 0.34 }),
      h("polygon", { points: "52,52 82,44 78,66 48,74", fill: mix(c, "#5a2c00", 0.45), opacity: 0.4 }),
      sL("M31 38 L56 34", "#fff", 1.8, { opacity: 0.85 }),
      sC(44, 60, 2.4, "#fff", { opacity: 0.35 }),
      sC(62, 56, 1.6, "#fff", { opacity: 0.35 })
    ];
  },
  edible: function (c) {
    var r = rnd(3),
      cube = function (x, y, k, rot) {
        var o = [sR(-14, -10, 28, 27, 6, mix(k, "#000000", 0.32)), sR(-14, -14, 28, 27, 6, k), sR(-14, -14, 28, 27, 6, "url(#sp-ball)")],
          i;
        for (i = 0; i < 16; i++) o.push(sR(-12 + r() * 23, -12 + r() * 22, 1.5, 1.5, 0.3, "#fff", { opacity: 0.7 }));
        return sG("translate(" + x + " " + y + ") rotate(" + rot + ")", o);
      };
    return [sShadow(50, 76, 34, 6), cube(34, 56, c, -8), cube(66, 58, mix(c, "#ffffff", 0.22), 10)];
  },
  mushroom: function (a, b) {
    return [
      sShadow(50, 83, 28, 5),
      spMush(31, 46, 0.92, -10, a, b, 1),
      spMush(68, 50, 0.84, 12, mix(a, "#000000", 0.1), b, 1),
      spMush(50, 39, 1.18, 2, a, b, 1)
    ];
  },
  dried_mushroom: function (a, b) {
    var one = function (x, y, s, rot) {
      return sG("translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s + ")", [
        sL("M0 0 Q6 10 -1 20 Q-6 28 2 38", b, 4.4),
        sL("M2 24 Q-3 30 2 38", "#5b7ba8", 3.2, { opacity: 0.6 }),
        sP("M-11 3 Q-13 -8 -4 -10 Q2 -15 8 -8 Q14 -4 10 4 Q3 1 -2 5 Q-7 1 -11 3Z", a),
        sP("M-11 3 Q-13 -8 -4 -10 Q2 -15 8 -8 Q14 -4 10 4 Q3 1 -2 5 Q-7 1 -11 3Z", "url(#sp-ball)"),
        sL("M-6 -5 Q0 -9 6 -4 M-7 -1 Q0 -4 8 0", mix(a, "#000000", 0.4), 0.8)
      ]);
    };
    return [sShadow(50, 80, 32, 6), one(30, 38, 1, -34), one(52, 33, 1.1, 8), one(72, 42, 0.94, 40)];
  },
  amanita: function (a, b) {
    var o = [
      sShadow(50, 88, 20, 4),
      sP("M43 46 L57 46 L59 78 Q62 86 50 87 Q38 86 41 78 Z", b),
      sP("M43 46 L57 46 L59 78 Q62 86 50 87 Q38 86 41 78 Z", "url(#sp-side)"),
      sP("M40 58 Q50 63 60 58 L61 64 Q50 69 39 64 Z", mix(b, "#d8cdb4", 0.4)),
      sP("M14 47 Q17 17 50 15 Q83 17 86 47 Q50 58 14 47Z", a),
      sP("M14 47 Q17 17 50 15 Q83 17 86 47 Q50 58 14 47Z", "url(#sp-ball)")
    ];
    [
      [30, 33, 4],
      [44, 24, 3.4],
      [59, 27, 4.4],
      [72, 38, 3.6],
      [49, 39, 4.2],
      [37, 44, 2.8],
      [62, 45, 3],
      [22, 42, 2.4],
      [78, 46, 2]
    ].forEach(function (q) {
      o.push(sE(q[0], q[1], q[2], q[2] * 0.72, "#fff", { opacity: 0.95 }));
    });
    return o;
  },
  dried_cap: function (c) {
    var one = function (x, y, s, rot, k) {
      return sG("translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s + ")", [
        sP("M-22 0 Q-24 -10 -10 -12 Q0 -17 12 -12 Q25 -8 22 2 Q18 12 4 11 Q-8 15 -16 9 Q-22 7 -22 0Z", mix(k, "#000000", 0.3), {
          transform: "translate(0 3)"
        }),
        sP("M-22 0 Q-24 -10 -10 -12 Q0 -17 12 -12 Q25 -8 22 2 Q18 12 4 11 Q-8 15 -16 9 Q-22 7 -22 0Z", k),
        sP("M-22 0 Q-24 -10 -10 -12 Q0 -17 12 -12 Q25 -8 22 2 Q18 12 4 11 Q-8 15 -16 9 Q-22 7 -22 0Z", "url(#sp-ball)"),
        sL("M-14 -2 Q0 -8 15 -2 M-12 5 Q2 0 14 5", mix(k, "#000000", 0.35), 0.9),
        sE(-6, -7, 2.4, 1.6, "#f3e6cd"),
        sE(7, -7, 2, 1.4, "#f3e6cd"),
        sE(1, 2, 2.2, 1.5, "#f3e6cd")
      ]);
    };
    return [sShadow(50, 77, 34, 6), one(38, 60, 1, -8, c), one(62, 41, 0.92, 14, mix(c, "#ffffff", 0.12))];
  },
  bolete: function (a, b) {
    return [
      sShadow(50, 88, 22, 4),
      sP("M39 48 L61 48 Q63 66 66 80 Q58 88 50 88 Q42 88 34 80 Q37 66 39 48Z", b),
      sP("M37.4 62 L62.6 62 Q63.6 71 66 80 Q58 88 50 88 Q42 88 34 80 Q36.4 71 37.4 62Z", "#8c2f45", { opacity: 0.72 }),
      sP("M39 48 L61 48 Q63 66 66 80 Q58 88 50 88 Q42 88 34 80 Q37 66 39 48Z", "url(#sp-side)"),
      sP("M16 44 Q50 60 84 44 Q80 53 50 55 Q20 53 16 44Z", b),
      sP("M13 45 Q15 18 50 16 Q85 18 87 45 Q50 55 13 45Z", a),
      sP("M13 45 Q15 18 50 16 Q85 18 87 45 Q50 55 13 45Z", "url(#sp-ball)")
    ];
  },
  bolete_cut: function (a, b) {
    var d = "M14 46 Q18 20 50 19 Q82 20 86 46 Q74 54 60 52 Q60 70 64 82 Q50 88 36 82 Q40 70 40 52 Q26 54 14 46Z";
    return [
      sShadow(50, 86, 20, 4),
      sP(d, mix(a, "#ffffff", 0.3), { stroke: "#a8432f", strokeWidth: 2.4 }),
      sP("M20 46 Q34 38 50 40 Q66 38 80 46 Q70 51 60 50 L40 50 Q30 51 20 46Z", b, { opacity: 0.62 }),
      sP("M43 52 L57 52 Q56 66 59 78 Q50 82 41 78 Q44 66 43 52Z", b, { opacity: 0.42 }),
      sL("M27 43 Q50 36 73 43", mix(b, "#000000", 0.2), 1.2, { opacity: 0.6 })
    ];
  },
  cactus: function (c) {
    var o = [sShadow(46, 87, 24, 5)].concat(sVR(29, 11, 31, 76, 15.5, c, "side"), [
        sL("M37 16 L37 84 M44.5 12 L44.5 86 M52 16 L52 84", mix(c, "#000000", 0.32), 1.7)
      ]),
      y;
    for (y = 20; y < 82; y += 10) {
      [37, 44.5, 52].forEach(function (x, i) {
        o.push(
          sL(
            "M" + x + " " + (y + i * 3) + " l-3 -3 M" + x + " " + (y + i * 3) + " l3 -3 M" + x + " " + (y + i * 3) + " l0 -4",
            "#f4ecd2",
            0.8
          )
        );
      });
    }
    var k = [],
      i,
      a,
      b;
    for (i = 0; i < 14; i++) {
      a = (i * Math.PI) / 7 - 1.57;
      b = i % 2 ? 7.6 : 13.4;
      k.push(74 + Math.cos(a) * b + "," + (70 + Math.sin(a) * b));
    }
    o.push(
      h("polygon", { points: k.join(" "), fill: mix(c, "#f2f4c8", 0.55), stroke: c, strokeWidth: 2.4, strokeLinejoin: "round" }),
      sC(74, 70, 2.6, mix(c, "#ffffff", 0.75))
    );
    return o;
  },
  peyote: function (c) {
    var o = [sShadow(50, 80, 32, 6), sE(50, 58, 34, 24, mix(c, "#000000", 0.3))],
      i,
      a,
      x,
      y;
    for (i = 0; i < 9; i++) {
      a = (i * 6.283) / 9;
      x = 50 + Math.cos(a) * 19;
      y = 53 + Math.sin(a) * 13.4;
      o.push(sE(x, y, 12.6, 9.6, mix(c, "#ffffff", i % 2 ? 0.1 : 0)), sE(x, y, 12.6, 9.6, "url(#sp-ball)"));
    }
    o.push(sE(50, 52, 12, 8.6, mix(c, "#ffffff", 0.16)));
    for (i = 0; i < 9; i++) {
      a = (i * 6.283) / 9;
      o.push(
        sC(50 + Math.cos(a) * 22, 51 + Math.sin(a) * 15, 2.5, "#fbf9ef"),
        sC(50 + Math.cos(a + 0.35) * 13, 51 + Math.sin(a + 0.35) * 9, 1.7, "#fbf9ef")
      );
    }
    o.push(sC(50, 51, 4, "#fbf9ef"));
    return o;
  },
  seeds: function (c) {
    var r = rnd(12),
      o = [sShadow(50, 74, 34, 7)];
    [
      [30, 60],
      [46, 66],
      [63, 63],
      [74, 54],
      [38, 47],
      [55, 49],
      [48, 34],
      [66, 38]
    ].forEach(function (q) {
      o.push(
        sG("translate(" + q[0] + " " + q[1] + ") rotate(" + r() * 360 + ") scale(1.12)", [
          sP("M-8 1 C-9 -7 4 -9 8 -3 C10 1 5 2 4 4 C2 9 -7 9 -8 1Z", mix(c, "#000000", r() * 0.2)),
          sP("M-8 1 C-9 -7 4 -9 8 -3 C10 1 5 2 4 4 C2 9 -7 9 -8 1Z", "url(#sp-ball)"),
          sL("M-4 -2 Q0 -5 4 -3", "#fff", 0.9, { opacity: 0.45 })
        ])
      );
    });
    return o;
  },
  seeds_small: function (c) {
    var r = rnd(77),
      o = [sShadow(50, 72, 34, 8)],
      i,
      a,
      d;
    for (i = 0; i < 22; i++) {
      a = r() * 6.28;
      d = Math.sqrt(r());
      o.push(
        sG("translate(" + (50 + Math.cos(a) * d * 29) + " " + (57 + Math.sin(a) * d * 17) + ") rotate(" + r() * 360 + ")", [
          sP("M0 -6 Q5 -2 4.6 4 Q0 7 -4.6 4 Q-5 -2 0 -6Z", mix(c, "#6b5a4a", r() * 0.45)),
          sL("M0 -4 L0 4", "#fff", 0.7, { opacity: 0.35 })
        ])
      );
    }
    return o;
  },
  flower: function (c) {
    return [
      sShadow(50, 88, 12, 3),
      sP("M50 88 L45.6 62 Q42 42 18 27 Q30 26 36 18 Q44 24 50 15 Q56 24 64 18 Q70 26 82 27 Q58 42 54.4 62 Z", c),
      sP("M50 88 L45.6 62 Q42 42 18 27 Q30 26 36 18 Q44 24 50 15 Q56 24 64 18 Q70 26 82 27 Q58 42 54.4 62 Z", "url(#sp-side)"),
      sP("M50 58 Q46 38 34 27 Q50 33 66 27 Q54 38 50 58Z", "#7a4f9c", { opacity: 0.36 }),
      sL("M36 20 Q46 34 50 58 M64 20 Q54 34 50 58 M50 17 L50 58", mix(c, "#7a4f9c", 0.5), 0.8, { opacity: 0.7 }),
      sP("M44.6 64 Q50 60 55.4 64 L52.6 89 Q50 91 47.4 89 Z", "#5f7d48"),
      sP("M44.6 64 Q50 60 55.4 64 L52.6 89 Q50 91 47.4 89 Z", "url(#sp-side)")
    ];
  },
  pod: function (c) {
    var o = [sShadow(50, 86, 20, 5), sL("M50 80 Q52 88 60 92", mix(c, "#000000", 0.25), 3.4)],
      i,
      a,
      x,
      y,
      k;
    for (i = 0; i < 26; i++) {
      a = (i * 6.283) / 26;
      x = 50 + Math.cos(a) * 22;
      y = 50 + Math.sin(a) * 29;
      o.push(sL("M" + x + " " + y + " L" + (50 + Math.cos(a) * 30) + " " + (50 + Math.sin(a) * 38), mix(c, "#ffffff", 0.28), 2.2));
    }
    o.push(sE(50, 50, 23, 30, c), sE(50, 50, 23, 30, "url(#sp-ball)"), sL("M50 20 L50 80", mix(c, "#000000", 0.35), 1.2));
    k = rnd(31);
    for (i = 0; i < 22; i++) {
      x = 33 + k() * 34;
      y = 27 + k() * 46;
      o.push(sL("M" + x + " " + y + " l" + (x < 50 ? -3 : 3) + " -4", mix(c, "#ffffff", 0.5), 1.5));
    }
    return o;
  },
  paper: function (c) {
    var o = [],
      i,
      j,
      g = [];
    for (i = 0; i < 5; i++)
      for (j = 0; j < 5; j++) {
        g.push(
          sC(-20.8 + i * 10.4, -20.8 + j * 10.4, 3, ["#8f6fe0", "#e07a9a", "#5fb0c8", "#e0b45a"][(i + 2 * j) % 4], { opacity: 0.85 }),
          sC(-20.8 + i * 10.4, -20.8 + j * 10.4, 1.2, "#fff", { opacity: 0.9 })
        );
      }
    for (i = 1; i < 5; i++)
      g.push(
        sL(
          "M" + (-26 + i * 10.4) + " -26 L" + (-26 + i * 10.4) + " 26 M-26 " + (-26 + i * 10.4) + " L26 " + (-26 + i * 10.4),
          mix(c, "#4a3f66", 0.55),
          0.8,
          { strokeDasharray: "1.4 1.8" }
        )
      );
    o.push(
      sG("translate(47 48) rotate(-9)", [sR(-24, -22, 52, 52, 1.5, "#000", { opacity: 0.2 }), sR(-26, -26, 52, 52, 1.5, c)].concat(g)),
      sG("translate(80 78) rotate(14)", [
        sR(-5, -4, 10.4, 10.4, 0.8, "#000", { opacity: 0.2 }),
        sR(-5.2, -5.2, 10.4, 10.4, 0.8, c),
        sC(0, 0, 3, "#8f6fe0", { opacity: 0.85 }),
        sC(0, 0, 1.2, "#fff", { opacity: 0.9 })
      ])
    );
    return o;
  },
  sheet: function (c) {
    return [
      sG("translate(50 51) rotate(-7)", [
        sR(-24, -31, 52, 66, 1.5, "#000", { opacity: 0.2 }),
        sR(-26, -34, 52, 66, 1.5, c),
        sP("M-26 -34 H26 V-1 L-26 4Z", "#fff", { opacity: 0.3 }),
        sL("M-18 -24 L16 -24 M-18 -17 L18 -17 M-18 -10 L9 -10 M-18 12 L17 12 M-18 19 L12 19", mix(c, "#4a3f66", 0.45), 1.4, {
          opacity: 0.6
        }),
        sP("M-6 -4 Q14 -14 20 4 Q24 20 6 22 Q-14 24 -14 9 Q-13 0 -6 -4Z", "#c79a3c", { opacity: 0.32 }),
        sL("M-26 2 L26 -2", mix(c, "#000000", 0.25), 0.8)
      ])
    ];
  },
  micro: function (c) {
    var o = [sShadow(50, 70, 32, 8)];
    [
      [30, 58],
      [44, 66],
      [60, 62],
      [72, 52],
      [52, 48],
      [38, 42],
      [62, 36]
    ].forEach(function (q) {
      o.push(
        sR(q[0] - 5, q[1] - 1, 10, 6, 3, mix(c, "#000000", 0.35)),
        sE(q[0], q[1] - 1, 5, 3, c),
        sE(q[0] - 1, q[1] - 1.8, 2.4, 1, "#fff", { opacity: 0.5 })
      );
    });
    return o;
  },
  gel: function (c) {
    var o = [sShadow(50, 76, 30, 6)];
    [
      [36, 38],
      [62, 36],
      [38, 64],
      [64, 62]
    ].forEach(function (q, i) {
      o.push(
        sG("translate(" + q[0] + " " + q[1] + ") rotate(" + [-6, 8, 5, -9][i] + ")", [
          sR(-11, -11, 22, 22, 2.4, c, { opacity: 0.82 }),
          h("polygon", { points: "-11,-11 11,-11 0,0", fill: "#fff", opacity: 0.42 }),
          h("polygon", { points: "11,-11 11,11 0,0", fill: "#fff", opacity: 0.14 }),
          h("polygon", { points: "-11,11 11,11 0,0", fill: "#000", opacity: 0.16 })
        ])
      );
    });
    return o;
  },
  cigarette: function (c) {
    var r = rnd(8),
      o = [sShadow(50, 70, 36, 6)],
      i,
      k = [sR(-36, -6, 72, 12, 3, "#f8f6f1"), sR(-36, -6, 20, 12, 3, "#d89a55"), sR(-36, -6, 72, 12, 3, "url(#sp-top)")];
    for (i = 0; i < 14; i++)
      k.push(
        sL("M" + (33 + r() * 2) + " " + (-4 + r() * 8) + " l" + (2 + r() * 4) + " " + (r() * 3 - 1.5), mix(c, "#000000", r() * 0.35), 1.1)
      );
    o.push(sG("translate(50 42) rotate(-16)", k));
    for (i = 0; i < 34; i++)
      o.push(
        sL(
          "M" +
            (28 + r() * 46) +
            " " +
            (66 + r() * 13) +
            " q" +
            (r() * 6 - 3) +
            " " +
            (r() * 4 - 2) +
            " " +
            (r() * 10 - 5) +
            " " +
            (r() * 4 - 2),
          mix(c, r() > 0.5 ? "#ffffff" : "#000000", r() * 0.28),
          1.3
        )
      );
    return o;
  },
  vape: function (c) {
    return [sShadow(50, 87, 18, 4)].concat(sVR(46.4, 8, 7.2, 15, 3, "#e9e5f1", "side"), sVR(41, 22, 18, 9, 2, "#3f3a50", "side"), [
      sP("M41 31 L59 31 Q66 34 66 42 L66 79 Q66 85 60 85 L40 85 Q34 85 34 79 L34 42 Q34 34 41 31Z", SP_GLASS, {
        stroke: SP_EDGE,
        strokeWidth: 1.2
      }),
      sP("M35.4 46 L64.6 46 L64.6 78 Q64.6 83.6 59 83.6 L41 83.6 Q35.4 83.6 35.4 78Z", c, { opacity: 0.9 }),
      sR(37, 54, 26, 18, 2, "#fff", { opacity: 0.82 }),
      sL("M41 60 L59 60 M41 65 L53 65", "#8d86a6", 1.4),
      sL("M38.6 38 L38.6 50", "#fff", 2, { opacity: 0.6 })
    ]);
  },
  pouch: function (c) {
    var one = function (x, y, r) {
      return sG("translate(" + x + " " + y + ") rotate(" + r + ")", [
        sP("M-17 -8 Q0 -11 17 -8 Q19 0 17 8 Q0 11 -17 8 Q-19 0 -17 -8Z", mix(c, "#000000", 0.25), { transform: "translate(0 3)" }),
        sP("M-17 -8 Q0 -11 17 -8 Q19 0 17 8 Q0 11 -17 8 Q-19 0 -17 -8Z", c),
        sP("M-17 -8 Q0 -11 17 -8 Q19 0 17 8 Q0 11 -17 8 Q-19 0 -17 -8Z", "url(#sp-ball)"),
        sL("M-14 -7 L-14 7 M14 -7 L14 7", mix(c, "#000000", 0.2), 0.9, { strokeDasharray: "1.2 1.6" })
      ]);
    };
    return [sShadow(50, 74, 34, 6), one(38, 62, -14), one(63, 54, 12), one(46, 36, 6)];
  },
  patch: function (c) {
    return [
      sG("translate(50 51) rotate(-10)", [
        sR(-28, -24, 60, 54, 10, "#000", { opacity: 0.2 }),
        sR(-30, -28, 60, 54, 10, c),
        sR(-30, -28, 60, 54, 10, "url(#sp-top)"),
        sR(-19, -18, 38, 34, 6, mix(c, "#ffffff", 0.4)),
        sL("M-11 -7 L11 -7 M-11 0 L5 0", mix(c, "#000000", 0.35), 1.6),
        sP("M30 8 L30 16 Q30 26 20 26 L12 26 Q24 22 30 8Z", mix(c, "#ffffff", 0.7))
      ])
    ];
  },
  spray: function (c) {
    return [sShadow(48, 88, 17, 4)].concat(
      sVR(44, 10, 8, 7, 1.5, "#f0edf5", "side"),
      [sP("M40 17 L56 17 L58 26 L38 26 Z", "#d9d5e2")],
      sVR(36, 26, 24, 59, 5, c, "side"),
      [
        sR(36, 42, 24, 20, 0, "#fff", { opacity: 0.72 }),
        sL("M40 49 L56 49 M40 55 L51 55", mix(c, "#2c2440", 0.5), 1.6),
        sC(66, 13, 1.8, "#dfeaf4"),
        sC(72, 10, 1.4, "#dfeaf4"),
        sC(73, 17, 1.6, "#dfeaf4"),
        sC(80, 13, 1.2, "#dfeaf4"),
        sC(79, 21, 1.2, "#dfeaf4")
      ]
    );
  },
  flakes: function (c) {
    var r = rnd(19),
      o = [sShadow(50, 74, 34, 7)],
      i,
      a,
      d,
      x,
      y,
      s;
    for (i = 0; i < 17; i++) {
      a = r() * 6.28;
      d = Math.sqrt(r());
      x = 50 + Math.cos(a) * d * 28;
      y = 58 + Math.sin(a) * d * 16;
      s = 4 + r() * 5;
      o.push(
        sG("translate(" + x + " " + y + ") rotate(" + r() * 360 + ")", [
          h("polygon", {
            points:
              -s +
              ",0 " +
              -s * 0.4 +
              "," +
              -s * 0.8 +
              " " +
              s * 0.7 +
              "," +
              -s * 0.6 +
              " " +
              s +
              "," +
              s * 0.3 +
              " " +
              s * 0.1 +
              "," +
              s * 0.8,
            fill: mix(c, r() > 0.5 ? "#ffffff" : "#3a2008", r() * 0.35)
          }),
          sL("M" + -s * 0.6 + " " + -s * 0.2 + " L" + s * 0.5 + " " + -s * 0.3, "#fff", 0.8, { opacity: 0.45 })
        ])
      );
    }
    return o;
  },
  whippet: function (c) {
    var one = function (x, y, r) {
      return sG(
        "translate(" + x + " " + y + ") rotate(" + r + ")",
        [].concat(sVR(-23, -7.5, 36, 15, 7.5, c, "top"), sVR(12, -3.4, 10, 6.8, 2, mix(c, "#000000", 0.1), "top"), [
          sL("M-16 -3.6 L8 -3.6", "#fff", 1.8, { opacity: 0.7 })
        ])
      );
    };
    return [sShadow(50, 76, 34, 6), one(45, 64, -6), one(58, 48, 14), one(44, 34, -18)];
  },
  tank: function (c) {
    return [sShadow(50, 88, 20, 4)].concat(
      sVR(44, 9, 12, 10, 2, SP_STEEL, "side"),
      [sR(38, 13, 24, 3.6, 1.6, "#8f97a4")],
      [
        sP("M34 34 Q34 20 50 20 Q66 20 66 34 L66 80 Q66 86 60 86 L40 86 Q34 86 34 80Z", c),
        sP("M34 34 Q34 20 50 20 Q66 20 66 34 L66 80 Q66 86 60 86 L40 86 Q34 86 34 80Z", "url(#sp-side)"),
        sR(34, 46, 32, 18, 0, "#fff", { opacity: 0.75 }),
        sL("M39 52 L60 52 M39 58 L53 58", mix(c, "#2c2440", 0.55), 1.7)
      ]
    );
  },
  balloon: function (c) {
    return [
      sL("M50 70 Q44 78 51 84 Q57 89 50 95", "#cfc8dd", 1.2),
      sP("M50 12 Q75 12 75 39 Q75 59 52 68 L55 73 L45 73 L48 68 Q25 59 25 39 Q25 12 50 12Z", c),
      sP("M50 12 Q75 12 75 39 Q75 59 52 68 L55 73 L45 73 L48 68 Q25 59 25 39 Q25 12 50 12Z", "url(#sp-ball)"),
      sE(39, 28, 5, 9, "#fff", { opacity: 0.5, transform: "rotate(24 39 28)" })
    ];
  },
  bark: function (c) {
    var o = [sShadow(50, 76, 36, 7)];
    [
      [-14, 40, 58, 1],
      [8, 52, 62, 0.94],
      [-4, 64, 56, 1],
      [16, 34, 50, 0.82],
      [-22, 54, 40, 0.8]
    ].forEach(function (q, i) {
      var k = mix(c, i % 2 ? "#ffffff" : "#000000", 0.12),
        x = 50 - q[2] / 2;
      o.push(
        sG("rotate(" + q[0] + " 50 " + q[1] + ")", [
          sP(
            "M" +
              x +
              " " +
              q[1] +
              " q" +
              q[2] * 0.25 +
              " -9 " +
              q[2] * 0.5 +
              " -4 t" +
              q[2] * 0.5 +
              " -1 l-3 9 q" +
              -q[2] * 0.25 +
              " 6 " +
              -q[2] * 0.47 +
              " 2 t" +
              -q[2] * 0.46 +
              " 2 Z",
            k
          ),
          sL(
            "M" + (x + 5) + " " + (q[1] + 0.5) + " q" + q[2] * 0.25 + " -6 " + q[2] * 0.44 + " -2 t" + q[2] * 0.36 + " 0",
            mix(k, "#ffffff", 0.35),
            0.9,
            { opacity: 0.7 }
          ),
          sL("M" + (x + 8) + " " + (q[1] + 4) + " q" + q[2] * 0.25 + " -3 " + q[2] * 0.7 + " -1", mix(k, "#000000", 0.4), 0.9, {
            opacity: 0.7
          })
        ])
      );
    });
    return o;
  },
  vine: function (c) {
    var o = [sShadow(50, 80, 34, 6)];
    [
      ["M18 74 Q34 58 44 46 T82 22", 11],
      ["M20 44 Q42 46 54 62 T84 76", 9]
    ].forEach(function (q) {
      o.push(
        sL(q[0], mix(c, "#000000", 0.3), q[1] + 2),
        sL(q[0], c, q[1]),
        sL(q[0], mix(c, "#ffffff", 0.35), q[1] * 0.26, { strokeDasharray: "9 5" })
      );
    });
    o.push(
      sG("translate(18 74) rotate(-48)", [
        sE(0, 0, 4, 7.4, mix(c, "#f0d9b4", 0.6), { stroke: mix(c, "#000000", 0.3), strokeWidth: 1 }),
        sE(0, 0, 1.6, 3, mix(c, "#000000", 0.1))
      ])
    );
    return o;
  },
  jar: function (c) {
    return [sShadow(50, 85, 22, 5)].concat(sVR(37, 14, 26, 13, 3, "#b98a5a", "side"), [
      sP("M36 27 L64 27 L64 33 Q72 36 72 44 L72 76 Q72 83 65 83 L35 83 Q28 83 28 76 L28 44 Q28 36 36 33Z", SP_GLASS, {
        stroke: SP_EDGE,
        strokeWidth: 1.3
      }),
      sP("M30 54 Q40 49 50 53 T70 52 L70 75 Q70 81 64 81 L36 81 Q30 81 30 75Z", c),
      sP("M30 54 Q40 49 50 53 T70 52 L70 75 Q70 81 64 81 L36 81 Q30 81 30 75Z", "url(#sp-side)"),
      sL("M33.6 42 L33.6 70", "#fff", 2.4, { opacity: 0.5 })
    ]);
  },
  paste: function (c) {
    var d = "M17 63 Q15 50 30 48 Q32 36 46 38 Q56 30 66 40 Q82 41 82 55 Q88 68 72 72 Q58 80 42 74 Q22 76 17 63Z";
    return [sShadow(50, 76, 36, 6)].concat(sV(d, c, "ball"), [
      sL("M28 58 Q42 48 54 56 T76 54 M32 67 Q46 60 58 66 T74 64", mix(c, "#000000", 0.24), 1.5),
      sL("M33 52 Q44 44 56 48", "#fff", 1.8, { opacity: 0.55 })
    ]);
  }
};
// Shared light-and-shade gradients. Rendered once; every specimen refers to them by id.
function SpecimenDefs() {
  var st = function (o, c, a) {
    return h("stop", { key: o + c + a, offset: o, stopColor: c, stopOpacity: a });
  };
  return h(
    "svg",
    { width: 0, height: 0, "aria-hidden": true, focusable: "false", style: { position: "absolute" } },
    h(
      "defs",
      null,
      h("linearGradient", { id: "sp-top", x1: 0, y1: 0, x2: 0, y2: 1 }, st("0", "#fff", 0.5), st("0.45", "#fff", 0), st("1", "#000", 0.3)),
      h(
        "linearGradient",
        { id: "sp-side", x1: 0, y1: 0, x2: 1, y2: 0 },
        st("0", "#fff", 0.42),
        st("0.35", "#fff", 0.05),
        st("1", "#000", 0.32)
      ),
      h(
        "radialGradient",
        { id: "sp-ball", cx: 0.34, cy: 0.26, r: 0.85 },
        st("0", "#fff", 0.55),
        st("0.42", "#fff", 0.02),
        st("1", "#000", 0.34)
      )
    )
  );
}
// How the pieces of a live specimen arrive: they pour, grow out of the base, are set down as one object, or drop in one by one (default).
var SP_MOTION = { powder: "pour", paste: "pour", resin: "pour", crystal: "grow", mushroom: "grow", dried_mushroom: "grow" };
["cactus", "peyote", "flower", "pod", "bud", "amanita", "bolete", "bolete_cut", "vine"].forEach(function (k) {
  SP_MOTION[k] = "rise";
});
[
  "vial",
  "dropper",
  "ampoule",
  "syrup",
  "cup",
  "can",
  "glass",
  "wine",
  "bottle",
  "brew",
  "vape",
  "spray",
  "tank",
  "jar",
  "brick",
  "micro",
  "wax",
  "sheet",
  "cigarette",
  "patch"
].forEach(function (k) {
  SP_MOTION[k] = "set";
});
SP_MOTION.balloon = "float";
var Specimen = React.memo(function Specimen(props) {
  var c = props.colour.split("|"),
    draw = SPECIMEN[props.kind] || SPECIMEN.powder,
    nodes = draw(c[0], c[1]),
    mo = SP_MOTION[props.kind] || "drop";
  if (props.live)
    nodes = nodes.map(function (n, i) {
      var step = mo === "drop" || mo === "grow" ? Math.min(i, 16) * 42 : mo === "pour" && i > 2 ? 180 + ((i * 37) % 16) * 26 : 0;
      return h(
        "g",
        {
          key: i,
          className: i === 0 && mo !== "float" && props.kind !== "sheet" && props.kind !== "patch" ? "sp-sh" : "sp",
          style: { "--d": step + "ms" }
        },
        n
      );
    });
  return h.apply(
    null,
    [
      "svg",
      { viewBox: "0 0 100 100", className: "specimen" + (props.live ? " live mo-" + mo : ""), "aria-hidden": true, focusable: "false" }
    ].concat(nodes)
  );
});
