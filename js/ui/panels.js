/* ===== Panels ===== */
// The element that would scroll if a finger moved up or down on t.
function scrollBox(t, stop) {
  for (let n = t; n && n.nodeType === 1; n = n.parentElement) {
    if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return n;
    if (n === stop) break;
  }
  return null;
}
const LOCK = { n: 0 };
// When the control just used is no longer on the page, focus goes to what took its place instead of falling back to the very top.
function rescue(sel) {
  requestAnimationFrame(() => {
    const a = document.activeElement;
    if (a && a !== document.body) return;
    const e = (sel && document.querySelector(sel)) || document.querySelector("main h1") || document.querySelector("main");
    if (!e) return;
    if (!/^(BUTTON|A|INPUT|SELECT)$/.test(e.tagName)) e.tabIndex = -1;
    e.focus({ preventScroll: true });
  });
}
// Holds the page still behind a panel, keeps Tab inside it and gives focus back afterwards.
function useModal(box) {
  useEffect(() => {
    const before = document.activeElement,
      c = document.documentElement.classList;
    if (box.current && !box.current.contains(before)) box.current.focus({ preventScroll: true });
    LOCK.n++;
    c.add("is-locked");
    return () => {
      if (--LOCK.n === 0) c.remove("is-locked");
      if (before && before !== document.body && before.isConnected && before.focus) before.focus({ preventScroll: true });
      rescue(".links-c button,.node-add");
    };
  }, []);
  useEffect(() => {
    const f = e => {
      const a = document.activeElement;
      if (e.key === "Tab" && box.current && (!a || a === document.body)) {
        e.preventDefault();
        box.current.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", f, true);
    return () => window.removeEventListener("keydown", f, true);
  }, []);
  return e => {
    if (e.key !== "Tab" || !box.current) return;
    const f = Array.from(box.current.querySelectorAll("button:not([tabindex='-1']):not(:disabled),select,input,a[href]")).filter(
      x => x.offsetParent !== null && getComputedStyle(x).visibility !== "hidden"
    );
    if (!f.length) return;
    const a = f[0],
      z = f[f.length - 1],
      at = document.activeElement;
    if (e.shiftKey && (at === a || at === box.current)) {
      e.preventDefault();
      z.focus();
    } else if (!e.shiftKey && at === z) {
      e.preventDefault();
      a.focus();
    }
  };
}
// Bottom sheet on phones: pull it down to close, by its header or by its content once that is at the top. Centred panel on wide screens.
function Sheet({ title, closeLabel, out, kind, onClose, children, action }) {
  const box = useRef(null),
    veil = useRef(null),
    body = useRef(null),
    drag = useRef(null),
    trap = useModal(box),
    shut = useFn(onClose);
  // Keep the sheet above the on-screen keyboard (phones shrink only the visual viewport).
  useEffect(() => {
    const v = window.visualViewport,
      el = box.current;
    if (!v || !el) return;
    const fit = () => {
      const wide = window.innerWidth >= 1000,
        kb = v.scale > 1.05 ? 0 : Math.max(0, window.innerHeight - v.height - v.offsetTop),
        up = kb > 80;
      el.classList.toggle("is-kb", up);
      el.style.bottom = up && !wide ? kb + "px" : "";
      el.style.top = up && wide ? v.offsetTop + v.height / 2 + "px" : "";
      el.style.height = up ? v.height - (wide ? 24 : 10) + "px" : "";
      el.style.maxHeight = up ? "none" : "";
    };
    v.addEventListener("resize", fit);
    v.addEventListener("scroll", fit);
    return () => {
      v.removeEventListener("resize", fit);
      v.removeEventListener("scroll", fit);
    };
  }, []);
  useLayoutEffect(() => {
    if (out)
      [box, veil].forEach(r => {
        if (r.current) r.current.style.animation = r.current.style.transition = "";
      });
  }, [out]);
  const from = (y, t) => {
    const el = box.current;
    el.style.animation = "none";
    el.style.transition = "none";
    veil.current.style.animation = "none";
    veil.current.style.transition = "none";
    drag.current = { y, d: 0, ly: y, lt: t, v: 0 };
  };
  const to = (y, t) => {
    const g = drag.current;
    if (!g) return;
    const dt = t - g.lt;
    if (dt > 0) {
      g.v = g.v * 0.5 + ((y - g.ly) / dt) * 0.5;
      g.ly = y;
      g.lt = t;
    }
    g.d = Math.max(0, y - g.y);
    box.current.style.transform = "translateY(" + g.d + "px)";
    veil.current.style.opacity = Math.max(0, 1 - (g.d / box.current.offsetHeight) * 0.9);
  };
  const let1 = (t, keep) => {
    const g = drag.current,
      el = box.current,
      v = veil.current;
    if (!g || !el) return;
    drag.current = null;
    if (t - g.lt > 90) g.v = 0;
    if (!keep && (g.d > el.offsetHeight * 0.32 || (g.v > 0.5 && g.d > 24))) {
      if (calm() || !el.animate) {
        shut(true);
        return;
      }
      const ms = Math.max(130, Math.min(260, (el.offsetHeight - g.d) / Math.max(g.v, 1.4)));
      v.animate([{ opacity: v.style.opacity || 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" });
      el.animate([{ transform: "translateY(" + g.d + "px)" }, { transform: "translateY(100%)" }], {
        duration: ms,
        easing: "cubic-bezier(.3,.3,.6,1)",
        fill: "forwards"
      }).onfinish = () => shut(true);
    } else {
      el.style.transition = "transform .4s cubic-bezier(.22,1.2,.36,1)";
      el.style.transform = "";
      v.style.transition = "opacity .3s";
      v.style.opacity = "";
    }
  };
  const down = e => {
    if (e.target.closest("button") || window.innerWidth >= 1000 || !e.isPrimary) return;
    from(e.clientY, e.timeStamp);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    let s = null;
    const a = e => {
      s =
        e.touches.length === 1 && window.innerWidth < 1000 && !e.target.closest("input[type=range]")
          ? { x: e.touches[0].clientX, y: e.touches[0].clientY, on: false, box: scrollBox(e.target, box.current) }
          : null;
    };
    const m = e => {
      if (!s) return;
      const t = e.touches[0],
        dx = t.clientX - s.x,
        dy = t.clientY - s.y;
      if (!s.on) {
        if (Math.abs(dy) < 3 && Math.abs(dx) < 3) return;
        if (dy <= 0 || Math.abs(dx) > dy || (s.box && s.box.scrollTop > 0) || !e.cancelable) {
          s = null;
          return;
        }
        s.on = true;
        from(t.clientY, e.timeStamp);
      }
      e.preventDefault();
      to(t.clientY, e.timeStamp);
    };
    const z = e => {
      if (s && s.on) let1(e.timeStamp, e.type === "touchcancel");
      s = null;
    };
    el.addEventListener("touchstart", a, { passive: true });
    el.addEventListener("touchmove", m, { passive: false });
    el.addEventListener("touchend", z);
    el.addEventListener("touchcancel", z);
    return () => {
      el.removeEventListener("touchstart", a);
      el.removeEventListener("touchmove", m);
      el.removeEventListener("touchend", z);
      el.removeEventListener("touchcancel", z);
    };
  }, []);
  return h(
    Frag,
    null,
    h("div", { className: "veil" + (out ? " is-out" : ""), ref: veil, onClick: () => onClose() }),
    h(
      "div",
      {
        className: "sheet sheet-" + kind + (out ? " is-out" : ""),
        role: "dialog",
        "aria-modal": true,
        "aria-label": title,
        tabIndex: -1,
        ref: box,
        onKeyDown: trap
      },
      h(
        "div",
        {
          className: "sheet-h",
          onPointerDown: down,
          onPointerMove: e => to(e.clientY, e.timeStamp),
          onPointerUp: e => let1(e.timeStamp),
          onPointerCancel: e => let1(e.timeStamp, true)
        },
        h("h2", { className: "h3" }, title),
        h(
          "span",
          { className: "sheet-a" },
          action,
          h("button", { type: "button", className: "sq", "aria-label": closeLabel, onClick: () => onClose() }, h(Icon, { n: "close" }))
        )
      ),
      h("div", { className: "sheet-b", ref: body }, children)
    )
  );
}
function Settings({ u, lang, prefs, set, wide, horiz, detail, clearSaved, askMeds, clearMeds, layouts }) {
  const row = (label, body, note, k) =>
    h(
      "div",
      { className: "set" + (k ? " " + k : "") },
      h("span", { className: "set-l" }, label),
      body,
      note && h("p", { className: "note" }, note)
    );
  const size = prefs.size,
    step = d => set({ size: Math.max(0, Math.min(SIZES.length - 1, size + d)) }),
    n = prefs.saved.length;
  const arrow = e => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].indexOf(e.key) < 0) return;
    e.preventDefault();
    const b = e.currentTarget.querySelectorAll("button")[horiz ? 0 : 1];
    b.click();
    b.focus();
  };
  return h(
    "div",
    { className: "sets-p" },
    row(
      u.sizeT,
      h(
        "div",
        { className: "size" },
        h(
          "button",
          { type: "button", className: "size-b", "aria-label": u.smaller, disabled: size === 0, onClick: () => step(-1) },
          h("span", { style: { fontSize: ".85em" } }, "A")
        ),
        h("input", {
          type: "range",
          min: 0,
          max: SIZES.length - 1,
          step: 1,
          value: size,
          "aria-label": u.sizeT,
          "aria-valuetext": Math.round(SIZES[size] * 100) + "%",
          style: { "--f": size / (SIZES.length - 1) },
          onChange: e => set({ size: +e.target.value })
        }),
        h(
          "button",
          { type: "button", className: "size-b", "aria-label": u.larger, disabled: size === SIZES.length - 1, onClick: () => step(1) },
          h("span", { style: { fontSize: "1.3em" } }, "A")
        )
      ),
      size === 2 ? u.sizeStd + ", 100%" : Math.round(SIZES[size] * 100) + "%",
      "set-size"
    ),
    layouts &&
      row(
        u.layT,
        h(
          "div",
          { className: "lays", role: "radiogroup", "aria-label": u.layT, onKeyDown: arrow },
          [
            ["v", u.vert, wide ? u.vertL : u.vertS],
            ["h", u.horiz, wide ? u.horizL : u.horizS]
          ].map(o => {
            const on = (o[0] === "h") === horiz;
            return h(
              "button",
              {
                key: o[0],
                type: "button",
                role: "radio",
                "aria-checked": on,
                tabIndex: on ? 0 : -1,
                className: "lay lay-" + o[0],
                onClick: () => {
                  if (!on) set(wide ? { layoutL: o[0] } : { layoutS: o[0] });
                }
              },
              h("i", { "aria-hidden": true }, h("b"), h("b"), h("b")),
              h("span", null, h("strong", null, o[1]), h("small", null, o[2]))
            );
          })
        )
      ),
    row(
      u.themeT,
      h(Seg, {
        className: "seg-s",
        label: u.themeT,
        value: prefs.theme,
        onChange: v => set({ theme: v }),
        options: [
          ["auto", u.auto],
          ["dark", u.dark],
          ["light", u.light]
        ]
      })
    ),
    h(
      "div",
      { className: "set-2" },
      row(
        u.motionT,
        h(Seg, {
          className: "seg-s",
          label: u.motionT,
          value: prefs.motion ? "on" : "off",
          onChange: v => set({ motion: v === "on" }),
          options: [
            ["on", u.on],
            ["off", u.off]
          ]
        })
      ),
      row(
        u.langT,
        h(Seg, {
          className: "seg-s",
          label: u.langT,
          value: lang,
          onChange: v => set({ lang: v }),
          options: [
            ["en", "English"],
            ["pt", "Português"]
          ]
        })
      )
    ),
    (wide || !horiz) &&
      row(
        u.viewT,
        h(Seg, {
          className: "seg-s",
          label: u.viewT,
          value: prefs.short ? "short" : "full",
          onChange: v => set({ short: v === "short" }),
          options: [
            ["short", u.viewShort],
            ["full", u.viewFull]
          ]
        }),
        u.viewNote
      ),
    row(
      u.detT,
      h(Seg, {
        className: "seg-s",
        label: u.detT,
        value: detail ? "all" : "tap",
        onChange: v => set({ detail: v }),
        options: [
          ["tap", u.detTap],
          ["all", u.detAll]
        ]
      })
    ),
    row(
      u.medsT,
      h(
        Frag,
        null,
        h("p", { className: prefs.meds.length ? null : "note" }, prefs.meds.map(id => short(entById(id), lang)).join(", ") || u.medsNone),
        h(
          "div",
          { className: "links" },
          h("button", { type: "button", className: "btn-t", onClick: askMeds }, prefs.meds.length ? u.medsChange : u.medsAdd),
          prefs.meds.length > 0 && h("button", { type: "button", className: "btn-t", onClick: clearMeds }, u.medsClear)
        )
      )
    ),
    row(
      u.savedT,
      n
        ? h(
            "div",
            { className: "set-row" },
            h("span", null, prefs.saved.map(id => short(byId(id), lang)).join(", ")),
            h("button", { type: "button", className: "btn-t", onClick: clearSaved }, u.savedClear)
          )
        : h("p", { className: "note" }, u.savedNone)
    ),
    h(Offline, { lang }),
    wide &&
      row(
        u.keysT,
        h(
          "dl",
          { className: "keys" },
          [
            [["/"], u.keyFind],
            [["←", "→"], u.keyStep],
            [["1", "4"], u.keyTabs],
            [["S"], u.keySave],
            [["E"], u.keyEmg],
            [["Esc"], u.keyEsc]
          ].map(k =>
            h(
              Frag,
              { key: k[1] },
              h(
                "dt",
                null,
                k[0].map((x, i) => h(Frag, { key: x }, i > 0 && k[0][0] === "1" && "–", h("kbd", null, x)))
              ),
              h("dd", null, k[1])
            )
          )
        )
      ),
    h("p", { className: "note" }, (KEEPS ? u.setNote : u.setNoteTmp) + " v" + VERSION)
  );
}
const Rules = React.memo(function Rules({ u, lang, open, onToggle }) {
  const seen = new Set();
  return h(
    "section",
    { className: "rules" + (open ? " is-open" : ""), "aria-label": u.hrTitle },
    h(
      "button",
      { type: "button", className: "rules-b", "aria-expanded": open, onClick: onToggle },
      h("span", { className: "rules-t" }, u.hrTitle),
      open ? h("span", { className: "btn-t" }, u.hrDismiss) : h(Chevron)
    ),
    h(
      "div",
      { className: "fold" },
      h(
        "div",
        null,
        h(
          "ul",
          null,
          [u.hr1, u.hr2, u.hr3, u.hr4, u.hr5].map((t, i) =>
            h("li", { key: i, style: { "--i": i } }, h(Icon, { n: "check" }), h("span", null, marked(t, lang, seen)))
          )
        )
      )
    )
  );
});

// One form, large. Arrow keys or the small dishes move between forms.
function Zoom({ sub, i, setI, lang, u, out, onClose }) {
  const box = useRef(null),
    trap = useModal(box),
    f = sub.look.forms[i],
    n = sub.look.forms.length;
  const key = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d && n > 1) {
      e.preventDefault();
      setI((i + d + n) % n);
    } else trap(e);
  };
  return h(
    "div",
    {
      className: "zoom" + (out ? " is-out" : ""),
      role: "dialog",
      "aria-modal": true,
      "aria-label": f[lang],
      tabIndex: -1,
      ref: box,
      onKeyDown: key,
      onClick: onClose
    },
    h(
      "div",
      { className: "zoom-in", onClick: e => e.stopPropagation() },
      h(Dish, { key: sub.id + i, form: f, live: true }),
      h("b", { className: "h3" }, f[lang]),
      n > 1 &&
        h(
          "div",
          { className: "zoom-n" },
          sub.look.forms.map((x, k) =>
            h(
              "button",
              { key: k, type: "button", "aria-label": x[lang], "aria-current": k === i ? "true" : undefined, onClick: () => setI(k) },
              h(Dish, { form: x, small: true })
            )
          )
        ),
      h("p", { className: "note" }, look1(sub.look.warn[lang])),
      h("button", { type: "button", className: "btn-t", onClick: onClose }, u.close)
    )
  );
}
function look1(t) {
  const m = /^.*?[.!?](?=\s|$)/.exec(t);
  return m ? m[0] : t;
} // first sentence
