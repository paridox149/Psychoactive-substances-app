/* ===== Icons ===== */
const ICONS = {
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.3 15.3 20 20",
  close: "M6 6l12 12M18 6 6 18",
  down: "M6 9.5l6 6 6-6",
  left: "M14.5 6l-6 6 6 6",
  right: "M9.5 6l6 6-6 6",
  up: "M12 19V5M6 11l6-6 6 6",
  alert: "M12 4 2.8 19.5h18.4L12 4ZM12 10v4.4M12 17.2v.1",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 7.8v.1",
  check: "M5 12.5l4.5 4.5L19 7.5",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  sun: "M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",
  v: "M5.5 4.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1ZM5.5 13.5h13a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z",
  h: "M5.5 4.5h4a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1ZM14.5 4.5h4a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1Z",
  compare: "M12 4v16M8 20h8M4.5 7.5h15M5 7.5 2.6 13.4a2.7 2.7 0 0 0 4.8 0L5 7.5ZM19 7.5l-2.4 5.9a2.7 2.7 0 0 0 4.8 0L19 7.5Z",
  mix: "M9 17.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM15 17.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z",
  plus: "M12 5.5v13M5.5 12h13",
  play: "M8 5.6v12.8L18.4 12 8 5.6Z",
  pause: "M8.6 6v12M15.4 6v12",
  phone: "M7 3.8h2.7l1.5 4-1.9 1.5a11.5 11.5 0 0 0 5.4 5.4l1.5-1.9 4 1.5V17a3 3 0 0 1-3.2 3A16 16 0 0 1 4 7a3 3 0 0 1 3-3.2Z",
  heart: "M12 19.5S4 14.8 4 9.3A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.3c0 5.5-8 10.2-8 10.2Z",
  breath: "M3 9.5h10.5a2.6 2.6 0 1 0-2.4-3.6M3 13.5h14.4a2.8 2.8 0 1 1-2.6 3.9M3 17.5h6.2",
  sound: "M4 9.8v4.4h3.2l4.3 3.6V6.2L7.2 9.8H4ZM15 9.4a4 4 0 0 1 0 5.2M17.6 7a7.5 7.5 0 0 1 0 10",
  mute: "M4 9.8v4.4h3.2l4.3 3.6V6.2L7.2 9.8H4ZM15.5 9.8l4.5 4.5M20 9.8l-4.5 4.5",
  out: "M8 16 17 7M9.5 7H17v7.5",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c3 2.8 3.6 6 3.6 9s-.6 6.2-3.6 9c-3-2.8-3.6-6-3.6-9S9 5.8 12 3Z",
  save: "M7 4h10a1 1 0 0 1 1 1v15l-6-4.3L6 20V5a1 1 0 0 1 1-1Z",
  share: "M12 15V3.8M7.8 7.8 12 3.6l4.2 4.2M8 11H5.5v9.5h13V11H16",
  swap: "M4 8.5h14.5M15 5l3.5 3.5L15 12M20 15.5H5.5M9 12l-3.5 3.5L9 19",
  filter: "M4 6h16M7 12h10M10 18h4",
  sort: "M8 5v14M4.5 15.5 8 19l3.5-3.5M16 19V5M12.5 8.5 16 5l3.5 3.5",
  onset: "M3.5 18.5c5.2 0 5.3-12 10.4-12h6.6",
  peak: "M2.8 18.5c5 0 4.7-12.5 9.2-12.5s4.2 12.5 9.2 12.5",
  dur: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.4V12l3.2 2",
  loop: "M19 8.6A8 8 0 1 0 20 12M19.6 4.4v4.4h-4.4"
};
function Icon({ n }) {
  return h(
    "svg",
    {
      className: "ico",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      focusable: "false"
    },
    h("path", { d: ICONS[n] })
  );
}
// Icons of the tab bar, drawn in parts so that one part can move when the tab is chosen.
const TAB_ICON = {
  explore: [
    ["", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"],
    ["k-needle", "M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z"]
  ],
  compare: [
    ["", "M12 4v16M8 20h8"],
    ["k-pans", "M4.5 7.5h15M5 7.5 2.6 13.4a2.7 2.7 0 0 0 4.8 0L5 7.5ZM19 7.5l-2.4 5.9a2.7 2.7 0 0 0 4.8 0L19 7.5Z"]
  ],
  mix: [
    ["k-l", "M9 17.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z"],
    ["k-r", "M15 17.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Z"]
  ],
  durations: [
    ["", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"],
    ["k-hand", "M12 7.2V12l3.4 2.1"]
  ]
};
function TabIcon({ n }) {
  return h(
    "svg",
    {
      className: "ico",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      focusable: "false"
    },
    TAB_ICON[n].map((p, i) => h("path", { key: i, className: p[0] || undefined, d: p[1] }))
  );
}
// Combination levels: shape and word carry the meaning, colour only supports it.
const LEVEL_VAR = { dangerous: "--danger", unsafe: "--risky", caution: "--caution", lowrisk: "--ok", unknown: "--none" };
const LEVEL_SHAPE = {
  dangerous: "M8.2 2.5h7.6l5.7 5.7v7.6l-5.7 5.7H8.2l-5.7-5.7V8.2Z|M8.6 8.6l6.8 6.8M15.4 8.6l-6.8 6.8",
  unsafe: "M12 2.8 1.8 20.6h20.4Z|M12 9.6v4.6M12 17.2v.2",
  caution: "M12 1.8 22.2 12 12 22.2 1.8 12Z|M12 7.4v5.6M12 16.2v.2",
  lowrisk: "M12 21.5a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19Z|M7.8 12.4l2.9 2.9 5.6-6",
  unknown: "M12 21.5a9.5 9.5 0 1 0 0-19 9.5 9.5 0 0 0 0 19Z|M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.7.3-1 .8-1 1.6M12 16.4v.2"
};
function lvVar(l) {
  return "var(" + (LEVEL_VAR[l] || LEVEL_VAR.unknown) + ")";
}
function LevelIcon({ l }) {
  const p = (LEVEL_SHAPE[l] || LEVEL_SHAPE.unknown).split("|");
  return h(
    "svg",
    { className: "lv", viewBox: "0 0 24 24", "aria-hidden": true, focusable: "false" },
    h("path", { d: p[0], fill: "currentColor" }),
    h("path", { d: p[1], fill: "none", stroke: "var(--s1)", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" })
  );
}

/* ===== Shared parts ===== */
function Seg({ options, value, onChange, label, className }) {
  const i = Math.max(
      0,
      options.findIndex(o => o[0] === value)
    ),
    back = useBack(i);
  const key = e => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    e.stopPropagation();
    const n = (i + d + options.length) % options.length;
    onChange(options[n][0]);
    const b = e.currentTarget.querySelectorAll("button")[n];
    if (b) b.focus();
  };
  return h(
    "div",
    {
      className: "seg " + (className || ""),
      role: "radiogroup",
      "aria-label": label,
      style: {
        "--n": options.length,
        "--i": i,
        "--lw": Math.max.apply(
          null,
          options.map(o =>
            Math.max.apply(
              null,
              o[1].split(/\s/).map(w => w.length)
            )
          )
        )
      },
      onKeyDown: key
    },
    h("span", { className: "seg-thumb" + (back ? " back" : ""), "aria-hidden": true }),
    options.map(o =>
      h(
        "button",
        {
          key: o[0],
          type: "button",
          role: "radio",
          "aria-checked": o[0] === value,
          tabIndex: o[0] === value ? 0 : -1,
          className: "seg-btn",
          onClick: () => onChange(o[0])
        },
        o[1]
      )
    )
  );
}
function Dish({ form, ring, small, live }) {
  return h(
    "span",
    { className: "dish" + (small ? " dish-s" : ""), style: ring ? { "--ring": ring } : null },
    h(Specimen, { kind: form.k, colour: form.c, live: !!live })
  );
}
const MED_FORM = { k: "tablet", c: "#dfe3ee" };
function formOf(x) {
  return x.look ? x.look.forms[0] : MED_FORM;
}
function Steps({ v, color, label }) {
  return h(
    "span",
    { className: "steps", role: "img", "aria-label": label || v + "/5", style: color ? { "--mk": color } : null },
    [0, 1, 2, 3, 4].map(i => h("i", { key: i, className: i < v ? "on" : "", style: { "--k": i } }))
  );
}
function Chevron() {
  return h("span", { className: "chev" }, h(Icon, { n: "down" }));
}
function Fold({ open, onToggle, title, children }) {
  return h(
    "div",
    { className: "fold-w" + (open ? " is-open" : "") },
    h("button", { type: "button", className: "fold-b", "aria-expanded": open, onClick: onToggle }, h("span", null, title), h(Chevron)),
    h("div", { className: "fold" }, h("div", null, children))
  );
}
// With onFold(id, open) its heading folds it, as in the short view. The section itself decides what stays when it is folded.
function Section({ id, title, children, lead, folded, onFold }) {
  const [ref, seen] = useSeen();
  return h(
    "section",
    {
      id: "sec-" + id,
      ref,
      className: "sec" + (lead ? " sec-1" : seen ? " sec-g" : " sec-w") + (onFold ? " sec-f" : "") + (folded ? " is-shut" : ""),
      "aria-label": title
    },
    onFold
      ? h(
          "h2",
          { className: "fold-w" + (folded ? "" : " is-open") },
          h(
            "button",
            { type: "button", className: "fold-b", "aria-expanded": !folded, onClick: () => onFold(id, folded) },
            h("span", null, title),
            h(Chevron)
          )
        )
      : h(lead ? "h1" : "h2", { className: "h2" }, title),
    children
  );
}
// Long text folded to a few lines; the button only appears when something is hidden.
function Clamp({ text, lang, u }) {
  const ref = useRef(null),
    [over, setOver] = useState(false),
    [open, setOpen] = useState(false),
    box = useSmoothHeight(open + text, text);
  useLayoutEffect(() => {
    setOpen(false);
    const el = ref.current;
    if (!el) return;
    const f = () => {
      if (!el.classList.contains("is-open")) setOver(el.scrollHeight > el.clientHeight + 3);
    };
    f();
    if (!window.ResizeObserver) return;
    const ob = new ResizeObserver(f);
    ob.observe(el);
    return () => ob.disconnect();
  }, [text]);
  return h(
    "div",
    { className: "hero-desc" },
    h(
      "div",
      { ref: box },
      h("p", { ref, className: "clamp" + (open ? " is-open" : over ? "" : " is-whole") }, marked(text, lang, new Set(), over && !open))
    ),
    (over || open) &&
      h("button", { type: "button", className: "link", "aria-expanded": open, onClick: () => setOpen(o => !o) }, open ? u.less : u.more)
  );
}
// A list of sources: [{ref, url, desc}], desc is optional.
// mark: the technical terms of the descriptions are marked, as in the trip texts.
function SourceList({ list, lang, mark }) {
  const seen = new Set();
  return h(
    "ul",
    { className: "srcs" },
    list.map((s, i) => {
      const at = s.ref.lastIndexOf(" ") + 1;
      return h(
        "li",
        { key: i },
        h(
          "a",
          { href: s.url, target: "_blank", rel: "noopener noreferrer" },
          s.ref.slice(0, at),
          h("span", { style: s.ref.length - at < 14 ? { whiteSpace: "nowrap" } : null }, s.ref.slice(at), h(Icon, { n: "out" }))
        ),
        s.desc && h("p", null, mark ? marked(s.desc[lang], lang, seen) : s.desc[lang])
      );
    })
  );
}
function Select({ value, onChange, label, icon, children }) {
  return h(
    "span",
    { className: "sel" },
    icon && h(Icon, { n: icon }),
    h("select", { value, "aria-label": label, onChange: e => onChange(e.target.value) }, children),
    h(Icon, { n: "down" })
  );
}

// Dose ranges are stored once, in English. This only changes how they are shown (spacing, decimal comma, words); the numbers stay the same.
const RANGE_PT = [
  ["of a light dose", "de uma dose leve"],
  ["/10 dose", "/10 da dose"],
  ["Peyote", "Peiote"],
  ["dried", "seco"],
  ["seeds / tea", "sementes / chá"],
  ["A few seeds (unpredictable)", "Poucas sementes (imprevisível)"],
  ["Moderate (several", "Moderada (várias"],
  ["Large / whole plant (may be lethal)", "Grande / planta inteira (pode ser letal)"],
  ["seeds", "sementes"],
  ["1st plateau", "1º platô"],
  ["2nd–3rd plateau", "2º–3º platô"],
  ["4th plateau", "4º platô"],
  ["small amount", "pequena quantidade"],
  ["moderate amount", "quantidade moderada"],
  ["large amount", "grande quantidade"],
  ["overdose risk", "risco de overdose"],
  ["overdose threshold", "limiar de overdose"],
  [" syrup", " de xarope"],
  ['a "deuce" is', "um “deuce” são"],
  ["non-tolerant: far less", "sem tolerância: bem menos"],
  ["drinks", "doses-padrão"],
  ["a sniff", "uma inalada"],
  ["repeated inhalation", "inalação repetida"],
  ["heavy inhalation", "inalação intensa"],
  ["balloons", "balões"],
  ["Continuous / tank", "Contínuo / cilindro"],
  ["Small undercooked amount", "Pequena quantidade malcozida"],
  ["Moderate undercooked amount", "Quantidade moderada malcozida"],
  ["Large / raw amount", "Grande quantidade / cru"],
  ["set by medical staff", "definida por profissionais de saúde"],
  ["amount unknown", "quantidade desconhecida"],
  ["possible with any amount", "possível com qualquer quantidade"],
  ["1 cup (threshold)", "1 copo (limiar)"],
  ["cups", "copos"],
  ["ceremony", "cerimônia"],
  ["session", "sessão"],
  ["Many pedras / binge", "Muitas pedras / maratona"],
  [" root bark", " de casca da raiz"],
  ["1 light blow", "1 sopro leve"],
  ["full blows", "sopros cheios"],
  ["Multiple blows / strong blend", "Vários sopros / mistura forte"]
];
function rangeText(r, lang) {
  let t = r.replace(/(\d)-(\d)/g, "$1–$2").replace(/(\d)\s?(mg|µg|μg|mL|g)(?![A-Za-z])/g, "$1\u00a0$2");
  if (lang === "en") t = t.replace("mareação forte", "strong mareação");
  else {
    t = t.replace(/(\d)\.(\d)/g, "$1,$2");
    RANGE_PT.forEach(p => {
      t = t.split(p[0]).join(p[1]);
    });
  }
  return t;
}
