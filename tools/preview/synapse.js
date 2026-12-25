/* ===== Idea 3: brain animations =====
   One drawing of two nerve cells, three mechanisms, three steps each. Everything that moves follows a plan worked out beforehand, so a
   step looks the same every time, can be stopped anywhere, and stands still on a telling moment when animations are off.
   Technical names come from the guide (meta.mechanism). What the captions add to them is in the sources of each mechanism. */
const BRAIN = {
  lsd: {
    nt: { en: "Serotonin", pt: "Serotonina" },
    part: "rec",
    also: ["psilocybin", "mescaline", "sanpedro", "mal", "lsa", "dmt", "cb2"],
    steps: [
      {
        en: ["Normally", "The upper cell releases serotonin. It fits into receptors of the lower cell (5-HT2A), switches them on for a moment and lets go. A transporter takes it back."],
        pt: ["Normalmente", "A célula de cima libera serotonina. Ela se encaixa em receptores da célula de baixo (5-HT2A), ativa-os por um momento e se solta. Um transportador a recolhe."]
      },
      {
        en: ["LSD arrives", "LSD fits into the same receptors and switches them on itself, without any serotonin. “Partial agonist” means that it does so less than fully."],
        pt: ["O LSD chega", "O LSD se encaixa nos mesmos receptores e os ativa sozinho, sem serotonina. “Agonista parcial” quer dizer que não os ativa por completo."]
      },
      {
        en: ["LSD stays", "LSD lets go of these receptors exceptionally slowly, so they keep sending. When they are blocked with another drug first, the effects of LSD hardly appear."],
        pt: ["O LSD fica", "O LSD se solta desses receptores com lentidão excepcional, e eles continuam enviando sinal. Quando são bloqueados antes por outro medicamento, os efeitos do LSD quase não aparecem."]
      }
    ],
    sources: [
      ["Wacker et al. (2017) — Cell", "https://doi.org/10.1016/j.cell.2016.12.033", { en: "how LSD sits in serotonin receptors, and how slowly it leaves 5-HT2A", pt: "como o LSD se encaixa em receptores de serotonina e com que lentidão sai do 5-HT2A" }],
      ["Holze et al. (2021) — Neuropsychopharmacology", "https://doi.org/10.1038/s41386-020-00883-6", { en: "blocking 5-HT2A prevented the response to LSD in people", pt: "bloquear o 5-HT2A impediu a resposta ao LSD em pessoas" }]
    ]
  },
  cocaine: {
    nt: { en: "Dopamine", pt: "Dopamina" },
    part: "rec",
    also: ["crack"],
    steps: [
      {
        en: ["Normally", "The upper cell releases dopamine. It switches on receptors of the lower cell. Then transporters pump it back up, and the signal ends."],
        pt: ["Normalmente", "A célula de cima libera dopamina. Ela ativa receptores da célula de baixo. Depois, transportadores a bombeiam de volta, e o sinal termina."]
      },
      {
        en: ["Cocaine arrives", "Cocaine sits in the transporters and blocks them. In a brain-scan study, doses commonly used, given into a vein, blocked 60 to 77% of them. Here it is two of three."],
        pt: ["A cocaína chega", "A cocaína ocupa os transportadores e os bloqueia. Em um estudo com imagens do cérebro, doses de uso comum, injetadas na veia, bloquearam de 60 a 77% deles. Aqui são dois de três."]
      },
      {
        en: ["Dopamine piles up", "Dopamine can hardly get back, so it stays in the gap and keeps switching on the receptors. Cocaine does the same with noradrenaline and serotonin."],
        pt: ["A dopamina se acumula", "A dopamina quase não consegue voltar, então fica no espaço entre as células e continua ativando os receptores. A cocaína faz o mesmo com noradrenalina e serotonina."]
      }
    ],
    sources: [
      ["Volkow et al. (1997) — Nature", "https://doi.org/10.1038/386827a0", { en: "share of blocked dopamine transporters in people, and how it follows the high", pt: "parcela de transportadores de dopamina bloqueados em pessoas e sua relação com o efeito" }],
      ["Wang et al. (2015) — Nature", "https://doi.org/10.1038/nature14431", { en: "where dopamine and cocaine sit in the transporter (of the fruit fly)", pt: "onde a dopamina e a cocaína se encaixam no transportador (da mosca-das-frutas)" }]
    ]
  },
  benzodiazepines: {
    nt: { en: "GABA", pt: "GABA" },
    part: "chan",
    also: ["clonazepam", "flunitrazepam", "zolpidem"],
    steps: [
      {
        en: ["Normally", "GABA is the brain’s main brake. It fits into a channel (GABA-A) and opens it for short moments. Chloride flows in, and the lower cell sends less."],
        pt: ["Normalmente", "O GABA é o principal freio do cérebro. Ele se encaixa em um canal (GABA-A) e o abre por instantes. O cloreto entra, e a célula de baixo envia menos sinal."]
      },
      {
        en: ["A benzodiazepine arrives", "It fits into the same channel at a place of its own, beside that of GABA. It strengthens what GABA does. Without GABA it hardly opens the channel."],
        pt: ["Um benzodiazepínico chega", "Ele se encaixa no mesmo canal, em um lugar próprio, ao lado do lugar do GABA. Ele reforça o que o GABA faz. Sem GABA, quase não abre o canal."]
      },
      {
        en: ["The brake grips harder", "With both in place the channel opens more often. More chloride flows in, and the lower cell becomes quieter still."],
        pt: ["O freio aperta mais", "Com os dois no lugar, o canal abre mais vezes. Entra mais cloreto, e a célula de baixo fica ainda mais quieta."]
      }
    ],
    sources: [
      ["Study & Barker (1981) — PNAS", "https://doi.org/10.1073/pnas.78.11.7180", { en: "diazepam makes the channel open more often, not wider", pt: "o diazepam faz o canal abrir mais vezes, não mais largo" }],
      ["Zhu et al. (2018) — Nature", "https://doi.org/10.1038/s41586-018-0255-3", { en: "the human receptor, with the separate places for GABA and for benzodiazepines", pt: "o receptor humano, com os lugares separados do GABA e dos benzodiazepínicos" }],
      ["Campo-Soria et al. (2006) — British Journal of Pharmacology", "https://doi.org/10.1038/sj.bjp.0706796", { en: "diazepam without GABA: a current only in cells with extremely many receptors", pt: "diazepam sem GABA: corrente só em células com um número extremo de receptores" }]
    ]
  },
  lanmaoa: { unknown: true }
};
const BEAT = 0.55; // seconds between two signals of a receptor: no point of the picture may light up more than twice in a second
const CHLORIDE = { en: "Chloride", pt: "Cloreto" };

/* The plans. Coordinates of a drawing 360 wide and 372 high; TOP and LOW are the two membranes. A molecule is { k, way, born, dies }:
   way lists [second, x, y]; k is "nt" (the brain's own messenger), "drug" or "cl" (chloride). A vesicle holds five, and those five come out.
   The times are spread, and the starting number is chosen, so that no patch of the picture gets lighter more than twice in any second
   (tools/preview-test.mjs, flash). */
const TOP = 146,
  LOW = 238,
  GAP = 190,
  DOTS = [[-5, -4], [5, -5], [0, 3], [-6, 5], [6, 5]], // places of the five in a vesicle
  OUT = TOP - 12; // height of the vesicle when it opens
const PLANS = (function () {
  const r = rnd(12),
    any = (a, b) => a + r() * (b - a),
    spot = () => [any(58, 302), any(172, 210)];
  const out = {};
  // One of the five (n) from the vesicle at x into the gap, perhaps to a receptor (dock, from a to b), at "up" through the transporter
  const fan = [-62, 62, 0, -118, 118];
  const visit = (open, x, n, o) => {
    const go = open + 0.05 + [0.1, 0.2, 0, 0.32, 0.42][n],
      home = [x + DOTS[n][0], OUT + DOTS[n][1]],
      way = [[open, ...home], [go, ...home], [go + 0.7, clamp(x + fan[n] + any(-10, 10), 56, 304), o.high ? any(168, 174) : any(176, 206)]];
    if (o.dock) way.push([o.a, ...o.dock], [o.b, ...o.dock], [o.b + 0.7, ...spot()]);
    if (o.way) way.push(...o.way);
    while (o.up && o.up - way[way.length - 1][0] > 2.2) way.push([way[way.length - 1][0] + 1.1, any(58, 302), o.high ? any(168, 176) : any(172, 210)]);
    if (o.up) way.push([o.up - 0.6, clamp(o.pump + [-40, 34, 0, -64, 58][n], 50, 316), o.high ? 174 : 192], [o.up, o.pump, TOP + 16], [o.up + 0.45, o.pump, TOP - 26]);
    return { k: "nt", way, born: open, dies: o.up ? o.up + 0.45 : o.end, small: open };
  };
  // What is still on its way when the step begins again goes on at its beginning
  const round = (m, L) => [m, Object.assign({}, m, { way: m.way.map(p => [p[0] - L, p[1], p[2]]), born: m.born - L, dies: m.dies - L, small: m.small - L, late: L })];
  const enter = (t0, t1, side, dock, end) => ({
    k: "drug",
    way: [[t0, side < 0 ? 6 : 354, GAP + any(-8, 8)], [t0 + (t1 - t0) * 0.6, lerp(side < 0 ? 6 : 354, dock[0], 0.7), GAP + any(-8, 8)], [t1, ...dock], [end, ...dock]],
    born: t0,
    dies: end
  });
  const stay = dock => ({ k: "drug", way: [[0, ...dock]], born: -9, dies: 99 });
  const seat = x => [x, LOW - 13];

  const R = [84, 148, 212, 276], // LSD
    p1 = 306;
  out.lsd = {
    rec: R,
    pumps: [p1],
    from: 184,
    steps: [
      {
        L: 6.6, still: 2.75, out: [0.6],
        mol: [
          visit(0.6, 184, 0, { dock: seat(R[1]), a: 2, b: 3.1, pump: p1, up: 4.3 }), visit(0.6, 184, 1, { dock: seat(R[2]), a: 2.25, b: 3.35, pump: p1, up: 4.95 }),
          visit(0.6, 184, 3, { dock: seat(R[0]), a: 2.5, b: 3.5, pump: p1, up: 5.6 }), visit(0.6, 184, 2, { pump: p1, up: 3.6 }), visit(0.6, 184, 4, { pump: p1, up: 2.9 })
        ],
        on: [[[2.5, 3.5]], [[2, 3.1]], [[2.25, 3.35]], []]
      },
      {
        L: 7, still: 4.6, out: [],
        mol: [enter(0.2, 1.9, -1, seat(R[0]), 6.9), enter(1.1, 3.1, -1, seat(R[1]), 6.9), enter(0.5, 2.3, 1, seat(R[3]), 6.9)],
        on: [[[1.9, 6.9]], [[3.1, 6.9]], [], [[2.3, 6.9]]]
      },
      {
        L: 13 * BEAT, still: 3.1, out: [0.6], // whole signals, so that the round closes without a jump
        mol: [
          stay(seat(R[0])), stay(seat(R[1])), stay(seat(R[3])),
          visit(0.6, 184, 1, { dock: seat(R[2]), a: 2.1, b: 3.2, pump: p1, up: 4.4 }),
          // two come to a taken place and have to leave again
          visit(0.6, 184, 0, { way: [[2.5, R[1] - 6, LOW - 34], [3.3, 104, 186]], pump: p1, up: 5.7 }),
          visit(0.6, 184, 4, { way: [[2.8, R[3] + 5, LOW - 34], [3.6, 236, 186]], pump: p1, up: 5.05 }),
          visit(0.6, 184, 2, { pump: p1, up: 3.7 }), visit(0.6, 184, 3, { pump: p1, up: 6.35 })
        ],
        on: [[[-9, 99]], [[-9, 99]], [[2.1, 3.2]], [[-9, 99]]]
      }
    ]
  };

  const D = [104, 180, 256], // cocaine
    P = [66, 238, 300],
    X = 152;
  out.cocaine = {
    rec: D,
    pumps: P,
    from: X,
    steps: [
      {
        L: 6.4, still: 2.6, out: [0.6],
        mol: [
          visit(0.6, X, 0, { dock: seat(D[0]), a: 1.9, b: 2.9, pump: P[0], up: 4.3 }), visit(0.6, X, 2, { dock: seat(D[1]), a: 2.1, b: 3.1, pump: P[1], up: 4.5 }),
          visit(0.6, X, 1, { dock: seat(D[2]), a: 2.3, b: 3.2, pump: P[2], up: 4.7 }), visit(0.6, X, 3, { pump: P[0], up: 2.8 }), visit(0.6, X, 4, { pump: P[2], up: 3.2 })
        ],
        on: [[[1.9, 2.9]], [[2.1, 3.1]], [[2.3, 3.2]]], shut: [0, 0, 0]
      },
      {
        L: 7.8, still: 5.3, out: [2.9],
        mol: [
          enter(0.2, 1.8, -1, [P[0], TOP + 5], 7.7), enter(0.6, 2.4, 1, [P[2], TOP + 5], 7.7),
          visit(2.9, X, 3, { way: [[5, P[0] + 3, TOP + 30], [6.1, 92, 198], [7.7, 128, 184]], end: 7.7 }),
          visit(2.9, X, 4, { way: [[5.3, P[2] - 3, TOP + 30], [6.4, 276, 200], [7.7, 246, 186]], end: 7.7 }),
          visit(2.9, X, 2, { dock: seat(D[1]), a: 5, b: 6.2, way: [[7.7, 200, 182]], end: 7.7 }),
          visit(2.9, X, 1, { pump: P[1], up: 5.6 }),
          visit(2.9, X, 0, { way: [[6, 150, 206], [7.7, 170, 176]], end: 7.7 })
        ],
        on: [[], [[5, 6.2]], []], shut: [[1.8, 7.7], 0, [2.4, 7.7]]
      },
      {
        L: 8, still: 3, out: [0.8, 4.8],
        mol: [stay([P[0], TOP + 5]), stay([P[2], TOP + 5])]
          .concat(
            D.flatMap((x, i) =>
              [0.25, 2.2, 4.15, 6.1].map((a, j) => {
                const s = a + i * 0.13, e = s + 1.55, home = [x + [-22, 24, -36, 38][j] + any(-4, 4), 188 + 5 * j], way = [[s, ...seat(x)], [e, ...seat(x)]];
                // a round trip: where it ends is where it began
                if (s > 1) way.unshift([0, ...home], [s - 0.7, home[0], home[1] + any(-5, 5)]);
                else way.unshift([0, x + any(-9, 9), LOW - 26]);
                if (e < 7) way.push([e + 0.7, home[0], home[1] + any(-5, 5)], [8, ...home]);
                else way.push([8, x + any(-9, 9), LOW - 30]);
                return { k: "nt", way, born: s > 1 ? -9 : 0, dies: e < 7 ? 99 : 8 };
              })
            )
          )
          // The open transporter keeps working, but five are gone just before five new ones come
          .concat([0.8, 4.8].flatMap(a => [2, 1, 0, 4, 3].flatMap((n, q) => round(visit(a, X, n, { pump: P[1], up: a + 1.7 + q * 0.8, high: true }), 8)))),
        on: D.map((x, i) => [0.25, 2.2, 4.15, 6.1].map(a => [a + i * 0.13, a + i * 0.13 + 1.55])), shut: [[-9, 99], 0, [-9, 99]]
      }
    ]
  };

  const N = [116, 236], // benzodiazepines
    own = x => [x - 25, LOW - 17],
    side = x => [x + 25, LOW - 17],
    OPEN = 0.34; // every opening lasts the same; with the drug there are more of them
  const gaba = () => [
    visit(0.6, 184, 0, { dock: own(N[0]), a: 1.7, b: 6.6, pump: p1, up: 7.9 }), visit(0.6, 184, 1, { dock: own(N[1]), a: 2, b: 6.9, pump: p1, up: 8.5 }),
    visit(0.6, 184, 2, { pump: p1, up: 3.6 }), visit(0.6, 184, 3, { pump: p1, up: 4.3 }), visit(0.6, 184, 4, { pump: p1, up: 2.9 })
  ];
  // Two ions close behind each other pass through an open channel and part below it
  const flow = open =>
    open.flatMap((list, i) =>
      list.flatMap(([a], x) =>
        [0, 2].map(q => ({ k: "cl", born: a - 0.3, dies: a + 1.4, way: [[a - 0.3, N[i] + (q - 1) * (x % 2 ? 30 : 13), LOW - 46 - q * 2], [a + 0.02, N[i], LOW - 26 - q * 5], [a + 0.3, N[i], LOW + 30 - q * 5], [a + 1.4, N[i] + (q - 1) * 26 + any(-6, 6), LOW + 74 + any(-8, 12)]] }))
      )
    );
  const few = [[2.1, 4.7], [2.9, 5.5]].map(l => l.map(a => [a, a + OPEN])),
    many = [[1.95, 2.85, 3.75, 4.65, 5.55], [2.3, 3.2, 4.1, 5, 5.9]].map(l => l.map(a => [a, a + OPEN])),
    both = [stay(side(N[0])), stay(side(N[1]))];
  out.benzodiazepines = {
    chan: N,
    pumps: [p1],
    from: 184,
    steps: [
      { L: 9.2, still: 2.24, out: [0.6], mol: gaba().concat(flow(few)), open: few },
      { L: 6, still: 4, out: [], mol: [enter(0.2, 1.9, -1, side(N[0]), 5.9), enter(0.6, 2.4, 1, side(N[1]), 5.9)], open: [[], []] },
      { L: 9.2, still: 3.34, out: [0.6], mol: both.concat(gaba(), flow(many)), open: many }
    ]
  };
  return out;
})();
const within = (list, t) => list.some(p => t >= p[0] && t <= p[1]);
// Where a molecule is at a moment, with a little trembling while it floats
function whereIs(m, t, i) {
  const w = m.way,
    T = t + (m.late || 0);
  let a = w[0],
    b = w[0];
  for (let q = 0; q < w.length; q++) {
    if (w[q][0] <= t) a = b = w[q];
    else {
      b = w[q];
      break;
    }
  }
  const e = b === a ? 0 : ease(part(t, a[0], b[0])),
    fixed = b === a || (a[1] === b[1] && a[2] === b[2]) ? 0 : Math.sin(Math.PI * e);
  return [lerp(a[1], b[1], e) + fixed * 5 * Math.sin(T * 2.6 + i * 2.1), lerp(a[2], b[2], e) + fixed * 4 * Math.sin(T * 2.1 + i * 1.3)];
}

function paintBrain(ctx, W_, H_, o) {
  // o: id, step, t, theme, lang, color
  const plan = PLANS[o.id],
    c = PAINT[o.theme],
    dark = o.theme === "dark",
    k = Math.min(W_ / 360, H_ / 372),
    u = W[o.lang].s;
  ctx.clearRect(0, 0, W_, H_);
  ctx.save();
  ctx.translate((W_ - 360 * k) / 2, (H_ - 372 * k) / 2);
  ctx.scale(k, k);
  const body = dark ? "#2a2142" : "#ddd5ee",
    inner = dark ? "#1f1833" : "#ece6f7",
    skin = dark ? "#5a4c85" : "#a497c9",
    own = dark ? "#cdbcff" : "#5d3fc0", // the brain's own messenger
    st = plan ? plan.steps[o.step] : null,
    t = st ? o.t % st.L : 0;

  // The two cells
  const cell = (path, y0, y1) => {
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, body);
    g.addColorStop(1, inner);
    ctx.beginPath();
    path();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = skin;
    ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = inner;
    ctx.stroke();
  };
  cell(
    () => {
      ctx.moveTo(140, -12);
      ctx.bezierCurveTo(140, 34, 28, 22, 28, 96);
      ctx.bezierCurveTo(28, 134, 44, TOP, 78, TOP);
      ctx.lineTo(282, TOP);
      ctx.bezierCurveTo(316, TOP, 332, 134, 332, 96);
      ctx.bezierCurveTo(332, 22, 220, 34, 220, -12);
    },
    TOP, 0
  );
  cell(
    () => {
      ctx.moveTo(128, 390);
      ctx.bezierCurveTo(128, 326, 22, 336, 22, 280);
      ctx.bezierCurveTo(22, 250, 38, LOW, 66, LOW);
      ctx.lineTo(294, LOW);
      ctx.bezierCurveTo(322, LOW, 338, 250, 338, 280);
      ctx.bezierCurveTo(338, 336, 232, 326, 232, 390);
    },
    LOW, 372
  );
  const say = (text, x, y, color, size, align) => {
    ctx.font = "600 " + (size || 12) + "px " + FONT;
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color || c.t2;
    ctx.fillText(text, x, y);
  };
  const cells = () => {
    say(u.up, 180, 34);
    ctx.font = "600 12px " + FONT;
    ctx.lineWidth = 5;
    ctx.lineJoin = "round";
    ctx.strokeStyle = body;
    ctx.strokeText(u.down, 180, 344); // the lights pass behind the words
    say(u.down, 180, 344);
  };
  if (!plan) {
    ctx.font = "600 64px " + SERIF;
    ctx.textAlign = "center";
    ctx.fillStyle = c.t3;
    ctx.fillText("?", 180, (TOP + LOW) / 2 + 4);
    cells();
    ctx.restore();
    return;
  }

  // Signals: lights that run down the lower cell
  const light = (x, a, much) => {
    const p = (t - a) / 1.15;
    if (p < 0 || p > 1 || much < 0.04) return;
    const e = p * p * 0.5 + p * 0.5,
      X = lerp(x, 180 + (x - 180) * 0.24, ease(p)),
      Y = lerp(LOW + 18, 366, e);
    ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, p * 1.02)) * much;
    ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
    const R = 11;
    ctx.drawImage(glow(dark ? "#f5f2fb" : "#5d3fc0"), X - R, Y - R, 2 * R, 2 * R);
    ctx.globalCompositeOperation = "source-over";
    ctx.beginPath();
    ctx.arc(X, Y, 2.6, 0, 6.2832);
    ctx.fillStyle = dark ? "#ffffff" : "#3d2596";
    ctx.fill();
    ctx.globalAlpha = 1;
  };
  if (plan.rec)
    plan.rec.forEach((x, i) =>
      st.on[i].forEach(([a, b]) => {
        const first = a < -5 ? Math.floor((t - 1.3) / BEAT) * BEAT : a + 0.1;
        for (let q = first; q < Math.min(b, t + 0.01); q += BEAT) light(x, q + (a < -5 ? i * 0.11 : 0), 0.95);
      })
    );
  else {
    // The cell is busy by itself; every opening of a channel quietens it for a while
    const hush = a => Math.min(1, st.open.flat().reduce((s, [b]) => s + (a > b ? 0.36 * Math.exp((b - a) / 1.3) : 0), 0));
    for (let q = Math.floor((t - 1.2) / 0.32); q <= t / 0.32; q++) {
      const a = q * 0.32;
      light([64, 296, 176, 82, 278][((q % 5) + 5) % 5], a, clamp(1 - 1.25 * hush(a < 0 ? a + st.L : a), 0, 1));
    }
  }

  cells();

  // Vesicles: stores of the messenger. One moves to the membrane and opens when it is released.
  const store = (x, y, a, full) => {
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(x, y, 14, 0, 6.2832);
    ctx.fillStyle = inner;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = skin;
    ctx.stroke();
    if (full)
      DOTS.forEach(p => {
        ctx.beginPath();
        ctx.arc(x + p[0], y + p[1], 2.7, 0, 6.2832);
        ctx.fillStyle = own;
        ctx.fill();
      });
    ctx.globalAlpha = 1;
  };
  [[86, 86], [128, 70], [222, 66], [262, 92]].forEach(p => store(p[0], p[1], 0.85, true));
  const nextOut = st.out.find(a => t < a + 1.4);
  if (nextOut === undefined) store(plan.from, TOP - 46, 1, true);
  else {
    const go = ease(part(t, nextOut - 0.6, nextOut)),
      open = part(t, nextOut, nextOut + 0.7);
    if (open < 1) store(plan.from, lerp(TOP - 46, OUT, go), 1 - open, open === 0);
  }

  // Transporters
  plan.pumps.forEach((x, i) => {
    const shut = st.shut && st.shut[i] && t >= st.shut[i][0] && t <= st.shut[i][1];
    [-1, 1].forEach(s => {
      ctx.save();
      ctx.translate(x + s * 8.5, TOP);
      ctx.rotate(s * (shut ? 0.02 : 0.2));
      roundRect(ctx, -4.5, -17, 9, 34, 4.5);
      ctx.fillStyle = dark ? "#8f80c4" : "#7d6cb4";
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = dark ? "#0f0b19" : "#ffffff";
      ctx.stroke();
      ctx.restore();
    });
  });
  const lastPump = plan.pumps[plan.pumps.length - 1];
  say(u.pump, Math.min(lastPump, 281), TOP - 30, c.t2, 11.5);

  // Receptors that switch on when something sits in them
  if (plan.rec) {
    plan.rec.forEach((x, i) => {
      const on = within(st.on[i], t);
      if (on) {
        ctx.globalAlpha = 0.75;
        ctx.drawImage(glow(own), x - 30, LOW - 30, 60, 60);
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.moveTo(x - 13, LOW - 17);
      ctx.bezierCurveTo(x - 12, LOW - 3, x - 5, LOW - 4, x - 5, LOW + 16);
      ctx.lineTo(x + 5, LOW + 16);
      ctx.bezierCurveTo(x + 5, LOW - 4, x + 12, LOW - 3, x + 13, LOW - 17);
      ctx.lineTo(x + 7.5, LOW - 17);
      ctx.arc(x, LOW - 13.5, 7.5, 0, Math.PI);
      ctx.closePath();
      ctx.fillStyle = on ? (dark ? "#efe9ff" : "#4a2fa8") : dark ? "#8f80c4" : "#8a7abb";
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = dark ? "#0f0b19" : "#ffffff";
      ctx.stroke();
    });
    say(u.rec, 56, LOW + 30, c.t2, 11.5);
  }
  // Channels: two halves that move apart
  if (plan.chan) {
    plan.chan.forEach((x, i) => {
      const o2 = st.open[i].reduce((s, [a, b]) => Math.max(s, Math.min(part(t, a - 0.08, a), 1 - part(t, b, b + 0.08))), 0),
        w = 2.5 + 5 * o2;
      if (o2 > 0) {
        ctx.globalAlpha = 0.7 * o2;
        ctx.drawImage(glow(own), x - 34, LOW - 34, 68, 68);
        ctx.globalAlpha = 1;
      }
      [-1, 1].forEach(s => {
        ctx.beginPath();
        ctx.moveTo(x + s * w, LOW - 24);
        ctx.lineTo(x + s * (w + 7), LOW - 26);
        ctx.arc(x + s * 25, LOW - 18, 8.5, s > 0 ? Math.PI * 1.25 : -Math.PI * 0.25, s > 0 ? Math.PI * 0.35 : Math.PI * 0.65, s > 0);
        ctx.bezierCurveTo(x + s * 22, LOW, x + s * 17, LOW + 14, x + s * 14, LOW + 21);
        ctx.lineTo(x + s * w, LOW + 21);
        ctx.closePath();
        ctx.fillStyle = dark ? mix("#8f80c4", "#efe9ff", o2) : mix("#8a7abb", "#4a2fa8", o2);
        ctx.fill();
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = dark ? "#0f0b19" : "#ffffff";
        ctx.stroke();
      });
    });
    say(u.chan, 56, LOW + 30, c.t2, 11.5);
    // Chloride waiting in the gap
    for (let i = 0; i < 11; i++) ion(46 + i * 26.5 + 5 * Math.sin(o.t * 0.7 + i * 2), 170 + ((i * 37) % 15) + 4 * Math.sin(o.t * 0.9 + i), 0.75);
  }
  function ion(x, y, a) {
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(x, y, 3.7, 0, 6.2832);
    ctx.fillStyle = c.s1;
    ctx.fill();
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = c.t2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 1.8, y);
    ctx.lineTo(x + 1.8, y);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Molecules
  st.mol.forEach((m, i) => {
    if (t < m.born || t > m.dies) return;
    const p = whereIs(m, t, m.late ? i - 1 : i), // the second of a pair from round() trembles like the first
      size = m.small === undefined ? 5 : lerp(2.7, 5, ease(part(t, m.small, m.small + 0.4))),
      a = Math.min(m.born < -5 || m.small !== undefined ? 1 : part(t, m.born, m.born + 0.25), m.dies > 90 ? 1 : 1 - part(t, m.dies - 0.3, m.dies));
    if (m.k === "cl") return ion(p[0], p[1], a);
    ctx.globalAlpha = a;
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = dark ? "#0f0b19" : "#ffffff";
    ctx.beginPath();
    if (m.k === "nt") ctx.arc(p[0], p[1], size, 0, 6.2832);
    else {
      for (let q = 0; q < 6; q++) ctx.lineTo(p[0] + 8.2 * Math.cos((q * Math.PI) / 3 + Math.PI / 6), p[1] + 8.2 * Math.sin((q * Math.PI) / 3 + Math.PI / 6));
      ctx.closePath();
    }
    ctx.fillStyle = m.k === "nt" ? own : o.color;
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
  ctx.restore();
}

const Brain = React.memo(function Brain({ lang, theme }) {
  const g = W[lang].s,
    w = W[lang],
    [id, setId] = useState("lsd"),
    [step, setStep] = useState(0),
    [play, setPlay] = useState(true),
    s = byId(id),
    b = BRAIN[id],
    tn = tone(s.color, theme),
    clock = useRef(0),
    moving = play && !b.unknown,
    due = useRef(false), // the next step is asked for once, however many pictures are painted until it comes
    next = useFn(() => {
      due.current = false;
      clock.current = 0;
      setStep(x => (x + 1) % 3);
    });
  const paint = (ctx, W_, H_, t, dt) => {
    const st = b.unknown ? null : PLANS[id].steps[step];
    if (moving && !calm()) clock.current += dt;
    // The first step is shown once, the others twice
    if (st && moving && !calm() && !due.current && clock.current > st.L * (step ? 2 : 1) - 0.05) {
      due.current = true;
      setTimeout(next);
    }
    paintBrain(ctx, W_, H_, { id, step, theme, lang, color: tn.c, t: calm() && st ? st.still : clock.current });
    return false;
  };
  const [ref, stage] = useStage("brain", paint, moving);
  STAGES.brainAt = (i, n, t) => {
    const x = document.createElement("canvas");
    x.width = 360;
    x.height = 372;
    paintBrain(x.getContext("2d"), 360, 372, { id: i, step: n, theme, lang, color: tone(byId(i).color, theme).c, t });
    return x;
  };
  const go = n => {
      clock.current = 0;
      setStep(n);
      stage.ask();
    },
    cap = b.unknown ? null : b.steps[step][lang];
  return h(
    "section",
    { id: "brain", className: "pv-sec", "aria-labelledby": "h-brain", style: { "--sel": tn.c, "--sel-on": tn.on } },
    h("div", { className: "pv-head" }, h("h2", { className: "h2", id: "h-brain" }, g.h), h("p", { className: "read" }, g.p)),
    h(
      "div",
      { className: "chips", role: "group", "aria-label": g.who },
      Object.keys(BRAIN).map(k =>
        h(
          "button",
          {
            key: k,
            type: "button",
            className: "pv-chip",
            "aria-pressed": k === id,
            onClick: () => {
              setId(k);
              go(0);
            }
          },
          short(byId(k), lang)
        )
      )
    ),
    h(
      "div",
      { className: "pv-two" },
      h(
        "div",
        { className: "card pv-brain" },
        h("canvas", { ref, role: "img", "aria-label": g.stage + (cap ? cap[0] + ". " + cap[1] : g.unknownH) }),
        !b.unknown &&
          h(
            "ul",
            { className: "pv-key", "aria-hidden": true },
            h("li", null, h("i", { className: "k-nt" }), b.nt[lang]),
            h("li", null, h("i", { className: "k-drug", style: { background: tn.c } }), short(s, lang)),
            b.part === "chan" && h("li", null, h("i", { className: "k-cl" }), CHLORIDE[lang]),
            h("li", null, h("i", { className: "k-sig" }), g.signal)
          )
      ),
      h(
        "div",
        { className: "pv-say" },
        b.unknown
          ? h("div", { className: "pv-cap" }, h("h3", { className: "h3" }, g.unknownH), h("p", { className: "read read-1" }, g.unknown))
          : h(
              Frag,
              null,
              h(
                "div",
                { className: "pv-play" },
                h(Tool, { icon: moving ? "pause" : "play", label: moving ? w.pause : w.play, onClick: () => setPlay(!play) }),
                [0, 1, 2].map(n =>
                  h(
                    "button",
                    { key: n, type: "button", className: "pv-step", "aria-current": n === step ? "step" : undefined, "aria-label": g.sees + " " + (n + 1) + ": " + b.steps[n][lang][0], onClick: () => go(n) },
                    n + 1
                  )
                )
              ),
              h(
                "div",
                { className: "pv-stack" },
                b.steps.map((x, n) =>
                  h(
                    "div",
                    { key: id + n, className: "pv-cap" + (n === step ? " is-on" : ""), "aria-hidden": n !== step },
                    h("h3", { className: "h3" }, x[lang][0]),
                    h("p", { className: "read read-1" }, x[lang][1])
                  )
                )
              )
            ),
        h("p", { className: "pv-tech" }, h("small", null, g.tech), h("strong", null, s.meta.mechanism[lang])),
        !b.unknown &&
          h("p", { className: "note" }, g.same + ": " + b.also.map(x => short(byId(x), lang)).join(", ") + "."),
        !b.unknown && h("p", { className: "note" }, g.simple),
        h(
          "ul",
          { className: "pv-src" },
          (b.unknown ? s.sources.map(x => [x.ref, x.url, x.desc]) : b.sources).map(x =>
            h("li", { key: x[1] }, h("a", { href: x[1], target: "_blank", rel: "noopener" }, x[0]), h("span", null, x[2][lang]))
          )
        )
      )
    ),
    h(Later, { u: w, text: g.place })
  );
});
