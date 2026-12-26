/* ===== What the bars look like =====
   The pieces of the top and bottom bars, and the two small things that float over everything: the row of small buttons, the substance
   picker, the arrows beside it, the row of section names, the row of mode tabs at the foot of a phone, the message that slides in and the
   button back to the top.

   Each one is given everything it shows and a function for each thing it can do, so none of them knows how the app works. What they do
   is in js/ui/app.js. */

const tool = (k, label, fn, body) =>
  h("button", { key: k, type: "button", className: "tool tool-" + k, "aria-label": label, title: label, onClick: fn }, body);

// The small buttons: emergency (wide screens), the layout, the text size, the theme and the language.
function Tools(p) {
  const u = p.u;
  return h(
    "div",
    { className: "tools" },
    p.wide && tool("emg", u.emgBtn, p.onEmergency, h(Frag, null, h(Icon, { n: "alert" }), p.words && u.emgBtn)),
    (!p.wide || p.split) &&
      tool(
        "lay",
        p.horiz ? u.toV : u.toH,
        () => p.onLayout(p.horiz ? "v" : "h"),
        h("span", { className: "turn", key: p.horiz }, h(Icon, { n: p.horiz ? "h" : "v" }))
      ),
    tool(
      "set",
      u.setT + ": " + u.sizeT.toLowerCase(),
      p.onSettings,
      h("span", { className: "aa", "aria-hidden": true }, "A", h("small", null, "A"))
    ),
    tool(
      "theme",
      p.theme === "dark" ? u.toLight : u.toDark,
      () => p.onTheme(p.theme === "dark" ? "light" : "dark"),
      h("span", { className: "turn", key: p.theme }, h(Icon, { n: p.theme === "dark" ? "sun" : "moon" }))
    ),
    tool(
      "lang",
      p.words ? u.langName : (p.lang === "en" ? "PT" : "EN") + ": " + u.langName,
      () => p.onLang(p.lang === "en" ? "pt" : "en"),
      p.words ? h(Frag, null, h(Icon, { n: "globe" }), u.langBtn) : h("b", null, p.lang === "en" ? "PT" : "EN")
    )
  );
}

// The button that names the substance being read and opens the finder. main is the name without its bracket, ring its colour.
function Picker(p) {
  return h(
    "button",
    {
      type: "button",
      className: "pick",
      style: { "--pl": p.main.length },
      "aria-haspopup": "dialog",
      "aria-label": p.u.choose + ": " + p.sub.name[p.lang],
      onClick: p.onOpen
    },
    h(Dish, { form: p.sub.look.forms[0], ring: p.ring, small: true }),
    h("span", { className: "pick-n" }, h("span", { key: p.id }, p.main)),
    h(Icon, { n: "search" })
  );
}

// The two arrows that step to the substance before or after this one.
function Arrows(p) {
  return h(
    Frag,
    null,
    [-1, 1].map(d =>
      h(
        "button",
        {
          key: d,
          type: "button",
          className: "sq sq-step",
          "aria-label": d < 0 ? p.u.prev : p.u.next,
          title: d < 0 ? p.u.prev : p.u.next,
          onClick: () => p.onStep(d)
        },
        h(Icon, { n: d < 0 ? "left" : "right" })
      )
    )
  );
}

// The row of section names, with the marker that js/ui/screen.js moves. inner is the element itself, which the app measures.
function SectionTabs(p) {
  return h(
    "nav",
    { className: "nav slides", ref: p.inner, "aria-label": p.label },
    NAV.map(n =>
      h(
        "button",
        {
          key: n[0],
          type: "button",
          className: "nav-b",
          "aria-current": p.active === n[0] ? "true" : undefined,
          onClick: () => p.onGo(n[0])
        },
        p.u[n[1]]
      )
    ),
    h("i", { className: "ink", "aria-hidden": true })
  );
}

// The four modes and the emergency button, at the foot of a phone. at is the mode's place in the row, backw whether it moved backwards.
function ModeTabs(p) {
  const u = p.u;
  return h(
    "nav",
    { className: "tabs", "aria-label": u.title, style: { "--i": p.at } },
    h("i", { className: "tabs-i" + (p.backw ? " back" : ""), "aria-hidden": true }),
    MODES.map(m =>
      h(
        "button",
        {
          key: m[0],
          type: "button",
          className: "tab",
          "aria-current": p.mode === m[0] ? "page" : undefined,
          onClick: () => p.onGo(m[0])
        },
        h("i", null, h(TabIcon, { n: m[0] })),
        h("span", null, u[m[1]])
      )
    ),
    h(
      "button",
      { type: "button", className: "tab tab-emg", onClick: p.onEmergency },
      h("i", null, h(Icon, { n: "alert" })),
      h("span", null, u.emgBtn)
    )
  );
}

// The short message that slides in at the foot, sometimes with one thing to do about it.
function Toast(p) {
  const t = p.toast;
  return h(
    "div",
    { className: "toast" + (t.on ? " is-on" : ""), role: "status" },
    t.t,
    t.a &&
      h(
        "button",
        {
          type: "button",
          tabIndex: t.on ? 0 : -1,
          onClick: () => {
            const f = t.fn;
            p.setToast(x => Object.assign({}, x, { on: false }));
            if (f) f();
          }
        },
        t.a
      )
  );
}

// Back to the top, on a wide screen that has been read a long way down.
function UpButton(p) {
  return h(
    "button",
    {
      type: "button",
      className: "up",
      "aria-label": p.u.top,
      title: p.u.top,
      onClick: () => window.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" })
    },
    h(Icon, { n: "up" })
  );
}
