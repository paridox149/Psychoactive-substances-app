/* ===== Idea 5: animated recovery position =====
   A figure in three dimensions, seen from where the helper kneels. The five movements are those of RECOVERY in data/emergency.js, whose
   words stand beside it. Checked against St John Ambulance (reviewed 28 April 2025) and the sequence of Resuscitation Council UK as given
   by GPnotebook: near arm out at a right angle, elbow bent, palm up; far arm across the chest, back of the hand on the near cheek; far
   knee up, foot on the floor; pull on that leg to roll the person towards you; hip and knee of the upper leg at right angles; head tilted
   back and facing down. Measures are in metres: x from head to feet, y towards the helper, z up. */
const FIRST_AID = [
  ["St John Ambulance", "https://www.sja.org.uk/get-advice/first-aid-advice/unresponsive-casualty/how-to-do-the-recovery-position"],
  ["GPnotebook (Resuscitation Council UK)", "https://gpnotebook.com/pages/general-practice/recovery-coma-position"]
];
const BODY = { arm: 0.29, fore: 0.27, thigh: 0.43, shin: 0.42, shoulder: 0.18, hip: 0.1, chest: 0.11 };
// Each pose: roll (0 on the back, 90 on the side), and for the near (N) and far (F) arm and leg where hand or ankle is and to which side
// elbow or knee points. "head" is how far it is tilted back and turned towards the floor, in degrees. "palmN" and "palmF": 0 = we look at the
// back of the hand, 1 = into the palm; the thumb changes sides with it.
const POSES = [
  // as found: on the back, legs a little bent
  { roll: 0, palmN: 0, palmF: 0, handN: [-0.02, 0.33, 0.05], elbN: [0, 1, 0.1], handF: [0.0, -0.35, 0.05], elbF: [0, -1, 0.1], ankN: [0.72, 0.17, 0.06], kneN: [0, 0.5, 1], ankF: [0.76, -0.2, 0.06], kneF: [0, -0.6, 1], head: [0, 0] },
  // 1 both legs straight
  { roll: 0, palmN: 0, palmF: 0, handN: [-0.02, 0.33, 0.05], elbN: [0, 1, 0.1], handF: [0.0, -0.35, 0.05], elbF: [0, -1, 0.1], ankN: [0.86, 0.09, 0.06], kneN: [0, 0, 1], ankF: [0.86, -0.09, 0.06], kneF: [0, 0, 1], head: [0, 0] },
  // 2 near arm out at a right angle, elbow bent, palm up
  { roll: 0, palmN: 1, palmF: 0, handN: [-0.77, 0.47, 0.04], elbN: [0.6, 1, 0], handF: [0.0, -0.35, 0.05], elbF: [0, -1, 0.1], ankN: [0.86, 0.09, 0.06], kneN: [0, 0, 1], ankF: [0.86, -0.09, 0.06], kneF: [0, 0, 1], head: [0, 0] },
  // 3 far arm across the chest, back of the hand on the cheek nearest the helper
  { roll: 0, palmN: 1, palmF: 1, handN: [-0.77, 0.47, 0.04], elbN: [0.6, 1, 0], handF: [-0.645, 0.09, 0.215], elbF: [0.75, 0.1, 0.8], ankN: [0.86, 0.09, 0.06], kneN: [0, 0, 1], ankF: [0.86, -0.09, 0.06], kneF: [0, 0, 1], head: [0, 14] },
  // 4 far knee up, foot on the floor (the first half of the step), then over onto the side, leg left bent
  { roll: 92, palmN: 1, palmF: 0, handN: [-0.77, 0.6, 0.04], elbN: [0.6, 1, 0], handF: [-0.67, 0.27, 0.05], elbF: [0.4, 1, 0.2], ankN: [0.86, 0.17, 0.06], kneN: [0, 1, 0.1], ankF: [0.41, 0.52, 0.06], kneF: [-0.7, 0.75, -0.55], head: [0, 10] },
  // 5 head tilted back, mouth open and pointing down
  { roll: 92, palmN: 1, palmF: 0, handN: [-0.77, 0.6, 0.04], elbN: [0.6, 1, 0], handF: [-0.65, 0.21, 0.05], elbF: [0.4, 1, 0.2], ankN: [0.86, 0.17, 0.06], kneN: [0, 1, 0.1], ankF: [0.41, 0.52, 0.06], kneF: [-0.7, 0.75, -0.55], head: [32, 24] }
];
const KNEE_UP = Object.assign({}, POSES[3], { ankF: [0.37, -0.12, 0.06], kneF: [0, -0.05, 1] });
// Where the helper's hands are: [head side, foot side] at the end of each step; null = not in the picture
const HELPER = [
  [null, null],
  [[0.5, 0.1, 0.14], [0.8, 0.0, 0.14]],
  [[-0.73, 0.47, 0.1], [-0.47, 0.5, 0.1]],
  [[-0.7, 0.19, 0.17], null],
  ["hand", "knee"],
  ["brow", "chin"]
];
// The label of each step: what it points to, and where it stands from there
const TAG_AT = [["kneF", 0.1, -0.36], ["handN", 0.2, 0.3], ["handF", 0.16, -0.46], ["kneF", 0.3, 0.24], ["top", 0.12, -0.3]];

const V3 = {
  add: (a, b) => a.map((v, i) => v + b[i]),
  sub: (a, b) => a.map((v, i) => v - b[i]),
  mul: (a, k) => a.map(v => v * k),
  dot: (a, b) => a.reduce((s, v, i) => s + v * b[i], 0),
  len: a => Math.hypot(...a),
  mix: (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
};
V3.unit = a => V3.mul(a, 1 / (V3.len(a) || 1));
// The joint between two bones of fixed length: from a to b, bending towards side
function joint(a, b, l1, l2, side) {
  const d = V3.sub(b, a),
    far = Math.min(V3.len(d), l1 + l2 - 0.001),
    u = V3.unit(d),
    s = V3.unit(V3.sub(side, V3.mul(u, V3.dot(side, u)))),
    x = (far * far + l1 * l1 - l2 * l2) / (2 * far),
    h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return [V3.add(a, V3.add(V3.mul(u, x), V3.mul(s, h))), V3.add(a, V3.mul(u, far))];
}
// The pose at a moment: step 1 to 5 and how far it has come, 0 to 1
function poseAt(step, t) {
  const go = (a, b, e) => {
    const p = {};
    for (const k in a) p[k] = Array.isArray(a[k]) ? V3.mix(a[k], b[k], e) : lerp(a[k], b[k], e);
    return p;
  };
  if (step === 4) return t < 0.42 ? go(POSES[3], KNEE_UP, ease(t / 0.42)) : go(KNEE_UP, POSES[4], ease((t - 0.42) / 0.58));
  const p = go(POSES[step - 1], POSES[step], ease(t));
  if (step === 2) p.elbN = V3.add(p.elbN, [0, 0, 1.2 * Math.sin(Math.PI * ease(t))]); // the elbow passes above the floor
  if (step === 2) p.handN = V3.add(p.handN, [0, 0.12 * Math.sin(Math.PI * ease(t)), 0.1 * Math.sin(Math.PI * ease(t))]);
  if (step === 3) p.handF = V3.add(p.handF, [0, 0, 0.24 * Math.sin(Math.PI * ease(t))]); // over the chest, not through it
  return p;
}
// All joints of a pose, in metres
function figure(p) {
  const a = (p.roll * Math.PI) / 180,
    co = Math.cos(a),
    si = Math.sin(a),
    high = BODY.chest + (BODY.shoulder - 0.02) * si, // on the side the body stands on its lower shoulder
    mid = 0.19 * (1 - co);
  // from the body's own directions (towards its near side, towards its front) to the room
  const put = (x, y, z) => [x, mid + y * co + z * si, high - y * si + z * co];
  const J = {
    shN: put(-0.5, BODY.shoulder, 0), shF: put(-0.5, -BODY.shoulder, 0),
    hiN: put(0, BODY.hip, 0), hiF: put(0, -BODY.hip, 0),
    neck: put(-0.56, 0, 0)
  };
  // The head: up = towards its top, face = where it looks
  const back = (p.head[0] * Math.PI) / 180,
    down = (p.head[1] * Math.PI) / 180;
  let face = [0, si, co],
    up = [-1, 0, 0];
  const f0 = face;
  face = V3.add(V3.mul(f0, Math.cos(back)), V3.mul(up, Math.sin(back)));
  up = V3.add(V3.mul(up, Math.cos(back)), V3.mul(f0, -Math.sin(back)));
  // turned about its own axis towards the helper (on the back) or the floor (on the side)
  const tilt = v => [v[0], v[1] * Math.cos(down) + v[2] * Math.sin(down), v[2] * Math.cos(down) - v[1] * Math.sin(down)];
  face = tilt(face);
  up = tilt(up);
  J.head = V3.add(J.neck, V3.add(V3.mul(up, 0.155), [0, 0, 0.012 - 0.105 * si])); // on the side the head sinks onto the hand
  J.top = V3.add(J.head, [0, -0.05, 0.1]);
  J.face = face;
  J.up = up;
  J.brow = V3.add(J.head, V3.add(V3.mul(face, 0.1), V3.mul(up, 0.07)));
  J.chin = V3.add(J.head, V3.add(V3.mul(face, 0.09), V3.mul(up, -0.1)));
  [J.elbN, J.handN] = joint(J.shN, p.handN, BODY.arm, BODY.fore, p.elbN);
  [J.elbF, J.handF] = joint(J.shF, p.handF, BODY.arm, BODY.fore, p.elbF);
  [J.kneN, J.ankN] = joint(J.hiN, p.ankN, BODY.thigh, BODY.shin, p.kneN);
  [J.kneF, J.ankF] = joint(J.hiF, p.ankF, BODY.thigh, BODY.shin, p.kneF);
  // Feet point away from the front of the knee
  const foot = (kn, an, front) => V3.add(an, V3.mul(V3.unit(V3.add(front, [0.35, 0, 0])), 0.13));
  const front = [0, si, co],
    bentF = V3.len(V3.sub(J.hiF, J.ankF)) < 0.7;
  J.toeN = foot(J.kneN, J.ankN, front);
  J.toeF = bentF && si < 0.5 ? V3.add(J.ankF, [0.13, 0, -0.02]) : bentF ? V3.add(J.ankF, [0.05, 0.12, 0]) : foot(J.kneF, J.ankF, front);
  return J;
}

function paintRecovery(ctx, W_, H_, o) {
  // o: step 1 to 5, t 0 to 1, clock (seconds), theme, lang
  const c = PAINT[o.theme],
    dark = o.theme === "dark",
    tilt = (54 * Math.PI) / 180, // how steeply we look down
    sy = Math.sin(tilt),
    sz = Math.cos(tilt),
    k = Math.min(W_ / 2.14, H_ / 1.52),
    at = p => [W_ / 2 + (p[0] - 0.02) * k, H_ * 0.4 + (p[1] * sy - p[2] * sz) * k],
    near = p => p[1] * sz + p[2] * sy; // larger = closer to us
  const now = poseAt(o.step, o.t),
    J = figure(now);
  ctx.clearRect(0, 0, W_, H_);
  const tone_ = dark
    ? { top: "#8d79cf", low: "#5b4c91", skin: "#e4dbf7", hair: "#3b2f61", edge: "#120e1e", help: "#f5f2fb" }
    : { top: "#8a74cf", low: "#4b3c82", skin: "#f1e9ff", hair: "#33285a", edge: "#241b40", help: "#5d3fc0" };
  // Floor
  const f = at([0.02, 0.18, 0]);
  ctx.fillStyle = dark ? "rgba(176,154,250,.07)" : "rgba(93,63,192,.07)";
  ctx.beginPath();
  ctx.ellipse(f[0], f[1], k * 1.03, k * 0.56, 0, 0, 6.2832);
  ctx.fill();
  const path = pts => {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
  };
  ctx.lineCap = ctx.lineJoin = "round";
  // Shadows show how high a hand or a knee is
  const down = p => at([p[0] + 0.02, p[1] - p[2] * 0.12, 0]);
  ctx.strokeStyle = dark ? "rgba(4,2,10,.42)" : "rgba(36,27,64,.16)";
  [[0.13, "shN", "elbN", "handN"], [0.13, "shF", "elbF", "handF"], [0.16, "hiN", "kneN", "ankN"], [0.16, "hiF", "kneF", "ankF"], [0.27, "neck", "hiN"], [0.24, "neck", "head"]].forEach(l => {
    path(l.slice(1).map(n => down(J[n])));
    ctx.lineWidth = l[0] * k;
    ctx.stroke();
  });

  const parts = [],
    active = { 1: ["legN", "legF"], 2: ["armN"], 3: ["armF"], 4: ["legF"], 5: ["head"] }[o.step];
  const limb = (id, pts, wide, color, tip) =>
    parts.push({
      id,
      z: pts.reduce((s, p) => s + near(p), 0) / pts.length,
      draw() {
        const q = pts.map(at);
        path(q);
        ctx.strokeStyle = active.includes(id) ? c.acc : tone_.edge;
        ctx.lineWidth = wide * k + (active.includes(id) ? 6.5 : 3.6);
        ctx.stroke();
        if (tip) tip(true);
        path(q);
        ctx.strokeStyle = tone_.edge;
        ctx.lineWidth = wide * k + 2.4;
        ctx.stroke();
        path(q);
        ctx.strokeStyle = color;
        ctx.lineWidth = wide * k;
        ctx.stroke();
        if (tip) tip(false);
      }
    });
  const blob = (p, r, color, on, line) => {
    ctx.beginPath();
    ctx.arc(p[0], p[1], r * k + (on ? 3.2 : 0), 0, 6.2832);
    ctx.fillStyle = color;
    ctx.fill();
    if (line) {
      ctx.strokeStyle = tone_.edge;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  };
  // Arms: sleeve to the elbow, bare forearm, hand. A palm that faces up shows its lines.
  const arm = (id, sh, el, ha, palm) => {
    const on = active.includes(id),
      straight = V3.unit(V3.sub(ha, el)),
      dir = V3.unit([straight[0], straight[1], Math.max(straight[2], (0.035 - ha[2]) / 0.115)]), // a hand lies on the floor, not in it
      mid = V3.add(ha, V3.mul(dir, 0.045)),
      tips = V3.add(ha, V3.mul(dir, 0.115));
    const z = (near(sh) + near(el) + near(ha)) / 3;
    parts.push({
      id,
      z,
      draw() {
        const line = (pts, w, col) => {
          path(pts.map(at));
          ctx.strokeStyle = col;
          ctx.lineWidth = w;
          ctx.stroke();
        };
        if (on) (line([sh, el, ha], 0.1 * k + 6.5, c.acc), line([ha, tips], 0.078 * k + 6.5, c.acc));
        line([sh, el], 0.105 * k + 2.4, tone_.edge);
        line([el, ha], 0.08 * k + 2.4, tone_.edge);
        line([ha, tips], 0.078 * k + 2.4, tone_.edge);
        line([el, ha], 0.08 * k, tone_.skin);
        line([ha, tips], 0.078 * k, tone_.skin);
        line([sh, el], 0.105 * k, tone_.top);
        const m = at(mid),
          a = at(ha),
          b = at(tips),
          n = V3.unit([b[1] - a[1], a[0] - b[0]]),
          thumb = (id === "armN" ? 1 : -1) * Math.cos(Math.PI * palm);
        ctx.strokeStyle = tone_.edge;
        ctx.lineWidth = 0.042 * k + 2;
        const th = [m[0] + n[0] * thumb * 0.03 * k, m[1] + n[1] * thumb * 0.03 * k],
          te = [m[0] + n[0] * thumb * 0.068 * k + (b[0] - a[0]) * 0.25, m[1] + n[1] * thumb * 0.068 * k + (b[1] - a[1]) * 0.25];
        path([th, te]);
        ctx.stroke();
        ctx.strokeStyle = tone_.skin;
        ctx.lineWidth = 0.042 * k;
        path([th, te]);
        ctx.stroke();
        if (palm > 0.5) {
          ctx.globalAlpha = (palm - 0.5) * 2;
          ctx.strokeStyle = tone_.low;
          ctx.lineWidth = 1.2;
          [-0.3, 0.45].forEach(q => {
            const s = [lerp(a[0], b[0], 0.35 + q * 0.4), lerp(a[1], b[1], 0.35 + q * 0.4)];
            ctx.beginPath();
            ctx.moveTo(s[0] - n[0] * 0.026 * k, s[1] - n[1] * 0.026 * k);
            ctx.quadraticCurveTo(s[0] + (b[0] - a[0]) * 0.16, s[1] + (b[1] - a[1]) * 0.16, s[0] + n[0] * 0.026 * k, s[1] + n[1] * 0.026 * k);
            ctx.stroke();
          });
          ctx.globalAlpha = 1;
        }
      }
    });
  };
  arm("armN", J.shN, J.elbN, J.handN, now.palmN);
  arm("armF", J.shF, J.elbF, J.handF, now.palmF);
  [["legN", "N"], ["legF", "F"]].forEach(([id, s]) =>
    limb(id, [J["hi" + s], J["kne" + s], J["ank" + s]], 0.135, tone_.low, first => {
      const a = at(J["ank" + s]),
        b = at(J["toe" + s]);
      path([a, b]);
      ctx.strokeStyle = first ? (active.includes(id) ? c.acc : tone_.edge) : tone_.edge;
      ctx.lineWidth = 0.085 * k + (first ? (active.includes(id) ? 6.5 : 3.6) : 2.4);
      ctx.stroke();
      if (!first) {
        path([a, b]);
        ctx.strokeStyle = tone_.hair;
        ctx.lineWidth = 0.085 * k;
        ctx.stroke();
      }
    })
  );
  // Trunk: shoulders and hips in one shape. It breathes.
  const breath = 1 + 0.018 * Math.sin((o.clock * 6.2832) / 4),
    trunk = ["shN", "shF", "hiF", "hiN"].map(n => J[n]);
  parts.push({
    id: "trunk",
    z: trunk.reduce((s, p) => s + near(p), 0) / 4,
    draw() {
      const q = trunk.map(at),
        shape = (w, col) => {
          path(q);
          ctx.closePath();
          ctx.strokeStyle = ctx.fillStyle = col;
          ctx.lineWidth = w;
          ctx.stroke();
          ctx.fill();
        };
      const wide = 0.17 * k * breath;
      shape(wide + 2.6, tone_.edge);
      shape(wide, tone_.top);
      const a = at(V3.mix(J.shN, J.shF, 0.5)),
        n = at(J.neck);
      path([a, n]);
      ctx.strokeStyle = tone_.skin;
      ctx.lineWidth = 0.1 * k;
      ctx.stroke();
    }
  });
  // Head: a ball with hair at the back; eyes, nose and mouth sit where the face points
  parts.push({
    id: "head",
    z: near(J.head) + 0.02,
    draw() {
      const m = at(J.head),
        r = 0.108 * k,
        side = [J.up[1] * J.face[2] - J.up[2] * J.face[1], J.up[2] * J.face[0] - J.up[0] * J.face[2], J.up[0] * J.face[1] - J.up[1] * J.face[0]],
        spot = (f0, u0, s0) => {
          const d = V3.unit(V3.add(V3.mul(J.face, f0), V3.add(V3.mul(J.up, u0), V3.mul(side, s0))));
          return { p: at(V3.add(J.head, V3.mul(d, 0.108))), seen: d[1] * sz + d[2] * sy };
        };
      path([at(J.neck), m]);
      ctx.strokeStyle = tone_.edge;
      ctx.lineWidth = 0.095 * k + 2.4;
      ctx.stroke();
      ctx.strokeStyle = tone_.skin;
      ctx.lineWidth = 0.095 * k;
      ctx.stroke();
      if (active.includes("head")) blob(m, 0.108, c.acc, true);
      blob(m, 0.108, tone_.skin, false, true);
      // hair: everything whose direction is more "back and top" than "face"
      ctx.save();
      ctx.beginPath();
      ctx.arc(m[0], m[1], r, 0, 6.2832);
      ctx.clip();
      const h0 = V3.unit(V3.add(V3.mul(J.face, -1), V3.mul(J.up, 0.75))),
        hp = at(V3.add(J.head, V3.mul(h0, 0.075)));
      ctx.beginPath();
      ctx.arc(hp[0], hp[1], r * 0.98, 0, 6.2832);
      ctx.fillStyle = tone_.hair;
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = tone_.edge;
      ctx.lineWidth = 1.6;
      [-0.4, 0.4].forEach(s => {
        const a = spot(1, 0.16, s - 0.13),
          b = spot(1, 0.1, s),
          e = spot(1, 0.16, s + 0.13);
        if (b.seen < 0.05) return;
        ctx.beginPath();
        ctx.moveTo(...a.p);
        ctx.quadraticCurveTo(...b.p, ...e.p);
        ctx.stroke();
      });
      const n1 = spot(1, 0.02, 0.1),
        n2 = spot(1, -0.2, 0.06),
        n3 = spot(1, -0.22, -0.08);
      if (n2.seen > 0.05) {
        path([n1.p, n2.p, n3.p]);
        ctx.stroke();
      }
      const mo = spot(1, -0.52, 0),
        open = o.step === 5 ? ease(o.t) : 0;
      if (mo.seen > -0.1) {
        const l = spot(1, -0.52, -0.22).p,
          q = spot(1, -0.52, 0.22).p;
        path([l, q]);
        ctx.strokeStyle = "#7c2b4a";
        ctx.lineWidth = lerp(2, 0.05 * k, open);
        ctx.stroke();
      }
    }
  });
  // Arms and legs that lie on top of the trunk must be drawn after it
  const trunkZ = parts.find(p => p.id === "trunk"),
    rolled = J.shF[2] - J.shN[2] > 0.15;
  parts.forEach(p => {
    if (p.id === "armF" && o.step >= 3) p.z = trunkZ.z + 0.3;
    if (p.id === "armN" && rolled) p.z = trunkZ.z + 0.12;
    if (p.id === "legF" && (o.step > 4 || (o.step === 4 && o.t > 0.1))) p.z = trunkZ.z + 0.2;
    if (p.id === "legN" && rolled) p.z = trunkZ.z - 0.2;
    if (p.id === "head" && o.step >= 3) p.z = trunkZ.z + (rolled ? 0.35 : 0.25); // first the hand lies on the cheek, then the cheek on the hand
  });
  parts.sort((a, b) => a.z - b.z).forEach(p => p.draw());

  // The helper: two hands that come in from below, where you kneel
  const grip = { hand: V3.add(J.handF, [0, 0.08, 0.05]), knee: V3.add(J.kneF, [0.02, 0.06, 0.06]), brow: V3.add(J.brow, [-0.02, 0.05, 0]), chin: V3.add(J.chin, [0.03, 0.06, 0]) },
    hands = s => HELPER[s].map(p => (typeof p === "string" ? grip[p] : p)),
    was = hands(o.step - 1),
    is = hands(o.step),
    come = ease(o.t * 2.2);
  const rest = i => [i ? 0.45 : -0.42, 1.3, 0.2];
  is.forEach((p, i) => {
    let q;
    // A hand that holds something moves with it once it is there
    const hold = (thing, from, a, b) => V3.mix(from, thing, ease(part(o.t, a, b)));
    if (o.step === 1) q = V3.add(V3.mix(rest(i), p, come), [0.1 * (ease(o.t) - 1), 0, 0]);
    else if (o.step === 2) q = i ? hold(p, rest(1), 0.55, 0.85) : hold(V3.add(J.handN, [0.02, 0.05, 0.06]), was[0], 0, 0.2);
    else if (o.step === 3 && !i) q = hold(V3.add(J.handF, [0, 0.07, 0.05]), was[0], 0, 0.2);
    else if (o.step === 4) q = i ? hold(p, rest(1), 0, 0.12) : p;
    else if (o.step === 5) q = V3.mix(hold(p, was[i], 0, 0.25), rest(i), ease(part(o.t, 0.78, 1))); // done: the hands leave, the position stays
    else q = V3.mix(was[i] || rest(i), p || rest(i), come);
    if (o.step === 5 && o.t >= 1) return;
    if (!p && come >= 1) return;
    const a = at(q),
      side = i ? 1 : -1,
      from = [W_ / 2 + side * Math.max(0.3 * k, side * (lerp(a[0], W_ / 2 + side * 0.34 * k, 0.6) - W_ / 2)), H_ + 12],
      u = V3.unit([a[0] - from[0], a[1] - from[1]]),
      n = [-u[1], u[0]],
      w = 0.075 * k;
    const g = ctx.createLinearGradient(0, a[1], 0, H_);
    g.addColorStop(0, fade(tone_.help, dark ? 0.3 : 0.26));
    g.addColorStop(1, fade(tone_.help, 0.05));
    const e = ctx.createLinearGradient(0, a[1], 0, H_);
    e.addColorStop(0, tone_.help);
    e.addColorStop(1, fade(tone_.help, 0.25));
    // forearm, palm and four fingers in one outline
    ctx.beginPath();
    ctx.moveTo(from[0] - n[0] * w * 0.8, from[1] - n[1] * w * 0.8);
    ctx.lineTo(a[0] - u[0] * 0.1 * k - n[0] * w * 0.42, a[1] - u[1] * 0.1 * k - n[1] * w * 0.42);
    let F = [[-0.66, -0.1], [-1.12, 0.42], [-1.0, 0.62], [-0.62, 0.3], [-0.6, 0.72], [-0.32, 0.92], [0, 1], [0.32, 0.92], [0.6, 0.72], [0.62, -0.05]]; // the right hand
    if (!i) F = F.map(([a2, b2]) => [-a2, b2]).reverse();
    F.forEach(([s, l]) => ctx.lineTo(a[0] + n[0] * s * w + u[0] * l * 0.085 * k, a[1] + n[1] * s * w + u[1] * l * 0.085 * k));
    ctx.lineTo(a[0] - u[0] * 0.1 * k + n[0] * w * 0.42, a[1] - u[1] * 0.1 * k + n[1] * w * 0.42);
    ctx.lineTo(from[0] + n[0] * w * 0.8, from[1] + n[1] * w * 0.8);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = e;
    ctx.lineWidth = 2;
    ctx.stroke();
    [-0.3, 0, 0.3].forEach(s => {
      path([[a[0] + n[0] * s * w + u[0] * 0.03 * k, a[1] + n[1] * s * w + u[1] * 0.03 * k], [a[0] + n[0] * s * w + u[0] * 0.075 * k, a[1] + n[1] * s * w + u[1] * 0.075 * k]]);
      ctx.lineWidth = 1.2;
      ctx.stroke();
    });
  });

  // One label at what this step is about
  const show = part(o.t, 0.72, 0.95);
  if (show > 0) {
    const [n, dx, dy] = TAG_AT[o.step - 1],
      p = at(J[n]),
      text = W[o.lang].r.tags[o.step - 1],
      fs = clamp(k * 0.074, 13, 17);
    ctx.font = "700 " + fs + "px " + FONT;
    const m = ctx.measureText(text).width / 2 + 9,
      x = clamp(p[0] + dx * k, m + 4, W_ - m - 4),
      y = clamp(p[1] + dy * k, fs, H_ - fs - 4);
    ctx.globalAlpha = show;
    path([[x, y], p]);
    ctx.strokeStyle = c.acc;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p[0], p[1], 4, 0, 6.2832);
    ctx.fillStyle = c.acc;
    ctx.fill();
    roundRect(ctx, x - m, y - fs * 0.85, 2 * m, fs * 1.7, fs * 0.85);
    ctx.fill();
    ctx.fillStyle = dark ? "#140e26" : "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + 0.5);
    ctx.globalAlpha = 1;
  }
  ctx.font = "600 13px " + FONT;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = c.t2;
  ctx.fillText(W[o.lang].r.you, W_ / 2, H_ - 8);
  return J;
}

const MOVE = [1.6, 2, 2.2, 3.6, 1.8], // seconds each movement takes
  READ = 3.6; // and how long its end stands still
const Recovery = React.memo(function Recovery({ lang, theme }) {
  const g = W[lang].r,
    w = W[lang],
    [step, setStep] = useState(1),
    [play, setPlay] = useState(true),
    clock = useRef(0),
    due = useRef(false), // the next step is asked for once
    next = useFn(() => {
      due.current = false;
      clock.current = 0;
      setStep(s => (s % 5) + 1);
    });
  const paint = (ctx, W_, H_, t, dt) => {
    if (!calm() && play) clock.current += dt;
    else if (!calm()) clock.current = Math.min(MOVE[step - 1], clock.current + dt); // stopped: the movement is still finished
    const long = MOVE[step - 1];
    if (!calm() && play && !due.current && clock.current > long + READ) {
      due.current = true;
      setTimeout(next);
    }
    paintRecovery(ctx, W_, H_, { step, t: calm() ? 1 : clamp(clock.current / long, 0, 1), clock: t, theme, lang });
    return false;
  };
  const [ref, stage] = useStage("recovery", paint, true);
  STAGES.recoveryAt = (s, t, W2 = 720, H2 = 512) => {
    const x = document.createElement("canvas");
    x.width = W2;
    x.height = H2;
    x.joints = paintRecovery(x.getContext("2d"), W2, H2, { step: s, t, clock: 0, theme, lang });
    return x;
  };
  const go = n => {
    clock.current = 0;
    setStep(n);
    stage.ask();
  };
  return h(
    "section",
    { id: "recovery", className: "pv-sec", "aria-labelledby": "h-recovery" },
    h("div", { className: "pv-head" }, h("h2", { className: "h2", id: "h-recovery" }, g.h), h("p", { className: "read" }, g.p)),
    h("p", { className: "pv-real" }, h(Icon, { n: "alert" }), g.real),
    h(
      "div",
      { className: "pv-two" },
      h(
        "div",
        { className: "card pv-rec" },
        h("canvas", { ref, role: "img", "aria-label": g.fig + step + ": " + RECOVERY[lang][step - 1] }),
        h(
          "div",
          { className: "pv-play" },
          h(Tool, { icon: "left", label: w.prev, onClick: () => go(((step + 3) % 5) + 1) }),
          h(Tool, { icon: play ? "pause" : "play", label: play ? w.pause : w.play, onClick: () => setPlay(!play) }),
          h(Tool, { icon: "right", label: w.next, onClick: () => go((step % 5) + 1) })
        )
      ),
      h(
        "div",
        null,
        h(
          "ol",
          { className: "pv-steps" },
          RECOVERY[lang].map((s, i) =>
            h(
              "li",
              { key: i },
              h("button", { type: "button", "aria-current": i + 1 === step ? "step" : undefined, onClick: () => go(i + 1) }, h("b", null, i + 1), h("span", null, s))
            )
          )
        ),
        h(
          "p",
          { className: "note note-top" },
          g.checked + " ",
          FIRST_AID.map((s, i) => h(Frag, { key: s[0] }, i > 0 && ", ", h("a", { href: s[1], target: "_blank", rel: "noopener" }, s[0]))),
          "."
        ),
        h(Later, { u: w, text: g.place })
      )
    )
  );
});
