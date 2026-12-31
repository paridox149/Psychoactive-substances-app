/* ===== The app =====
   App() is the guide itself: it brings the parts together, says what happens when the reader chooses something, and draws the result.

   It remembers only which tab is open. Everything else has one owner, which alone changes it: the settings, the message, the finders,
   what is open over the page, the substance, Compare and Mix in js/ui/state.js; where the reader is on the page in js/ui/screen.js. What
   touches several of them at once, such as opening a substance, is a function in here that asks each of them.

   The lists the app is built on, and the screen the reader is given when something breaks, are in js/ui/shell.js. What the bars look like
   is in js/ui/chrome.js. */
function App() {
  const { prefs, theme, put, keep } = usePrefs(),
    { toast, say, hush } = useToast(),
    lang = prefs.lang,
    u = UI[lang],
    vw = useViewport(),
    wide = vw >= 1000;
  const horiz = (wide ? prefs.layoutL : prefs.layoutS) === "h",
    pager = !wide && horiz,
    brief = !usePaper() && prefs.short && !pager, // swiped pages show one section each, and paper shows everything
    detail = prefs.detail ? prefs.detail === "all" : wide && !brief,
    rem = SIZES[prefs.size] * (wide ? Math.max(14.5, Math.min(18, vw * 0.004 + 9.2)) : 14);
  // On wide screens room is counted in the reader's own text size, as a zoomed browser would: two columns, words in the header, a side-by-side heading.
  const room = vw / rem,
    split = vw >= 1200 && room >= 75,
    roomy = split && horiz,
    words = wide && room >= 81,
    mainW = wide ? Math.min(room - 1, 94) - 6.6 - Math.min(19.5, room * 0.27) : 0,
    tight = wide && mainW < 40;
  const [mode, setMode] = useState(PLACE.mode || "explore"),
    ex = mode === "explore",
    it = useSubstance(),
    { id: selId, recent, dose, riskDose, mixWith, showMech, radarDose, mind, place, opened } = it.at,
    pair = useCompare(),
    cmp = pair.cmp,
    mix = useMix(),
    mixIds = mix.ids,
    find = useSearch(),
    ask = useSearch();
  // On a phone the search is over when its panel closes; on a wide screen the list stays where it is.
  const clean = () => {
      if (!wide) find.forget();
    },
    { panel, zoom, show, hide, drop, about, enlarge, unzoom } = useLayers(clean);
  const sub = byId(selId),
    tn = React.useMemo(() => tone(sub.color, theme), [selId, theme]),
    glow = rgbOf(sub.color).join(","),
    root = document.documentElement,
    saved = prefs.saved.indexOf(selId) >= 0;

  useLayoutEffect(() => {
    const f = () => root.classList.toggle("is-short", window.innerHeight / rem < 30);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, [rem]); // a phone on its side, or very large text
  // Where the reader is on the page, and everything that scrolls it: js/ui/screen.js.
  const spot = usePlace({ wide, pager, rem, vw, lang, size: prefs.size, mode, ex, selId, want: it.want, root });

  // The page read aloud: js/ui/read.js.
  const reader = useReader({
    lang,
    u,
    say,
    goTo: id => spot.goTo(id),
    at: [mode, selId, lang].join(),
    over: !!(panel || zoom)
  });

  const setLayout = v => {
    morph(
      () => put(wide ? { layoutL: v } : { layoutS: v }),
      () => spot.reshape(v)
    );
    const t = v === "h" ? u.horiz + ". " + (wide ? u.horizL : u.horizS) : u.vert + ". " + (wide ? u.vertL : u.vertS);
    say(!wide && !ex ? u.explore + ": " + t.charAt(0).toLowerCase() + t.slice(1) : t);
  };
  const set = useFn(p => {
    if ("layoutS" in p || "layoutL" in p) setLayout(p.layoutS || p.layoutL);
    else if ("theme" in p) morph(() => put(p), null, "theme");
    else if ("lang" in p) morph(() => put(p));
    else if ("short" in p)
      morph(
        () => put(p),
        () => ex && spot.active !== "look" && spot.goTo(spot.active, true)
      );
    else put(p);
  });
  const flip = useFn(id => {
    id = id || selId;
    const on = prefs.saved.indexOf(id) >= 0;
    keep(id, !on);
    if (on) say(u.savedOff, u.undo, () => keep(id, true));
    else say(KEEPS ? u.savedOn : u.savedTmp);
  });
  const clearSaved = () => {
    const was = prefs.saved;
    put({ saved: [] });
    if (find.f.cat === "saved") find.set({ cat: "all" });
    say(u.savedGone, u.undo, () => put({ saved: was }));
  };

  const clearMeds = () => {
    const was = prefs.meds;
    put({ meds: [] });
    say(u.medsGone, u.undo, () => put({ meds: was }));
  };
  // At once: two medicines typed together are picked one right after the other, and each change starts from what is stored.
  const pickMed = useFn(id => ReactDOM.flushSync(() => keep(id, prefs.meds.indexOf(id) < 0, "meds")));

  /* What opens over the page. */
  // Emergency assumes the substance on screen only if the reader chose it. Before that nobody has said what was taken.
  const help = useFn(() => {
    show("emg", { about: ex && it.chose.current ? selId : "" });
  });
  // From the search: about names the substance typed with a word of danger, "" means something else, null nothing.
  const helpWith = useFn(id => (id === null ? help() : show("emg", { about: id })));
  // Opens the finder for something other than opening a substance: a or b (compare), with (a pair).
  const askFor = useFn(to => {
    ask.begin();
    show("ask", { for: to });
  });
  const askMeds = useFn(() => {
    ask.begin();
    show("meds");
  });
  const browse = useFn(cat => {
    find.begin({ cat });
    if (wide) {
      const l = document.querySelector(".side .list");
      if (l) l.scrollTop = 0;
    } else show("find");
  });

  /* Moving around */
  // Opens a substance. keep (arrows) stays at the section being read, so entries can be flipped through; to names a section; otherwise its
  // name is shown.
  const open = useFn((id, o) => {
    o = o || {};
    if (!byId(id)) return;
    const land = spot.turning(o),
      d = o.el && o.el.querySelector(".dish"),
      turnTo = it.choose(id);
    if (d && !calm() && document.startViewTransition) {
      root.classList.add("vt-old");
      d.style.viewTransitionName = "specimen";
    }
    morph(
      () => {
        turnTo();
        if (o.to) it.setOpened(o.to, true);
        setMode("explore");
        drop();
        clean();
      },
      () => {
        if (d) d.style.viewTransitionName = "";
        land();
        if (!ex) rescue();
      },
      d ? "pick" : o.dir ? "plain" : ex ? "step" : "mode"
    );
  });
  // A tap on the name of a section opens it, if the short view has folded it: first, so that the page is long enough to go there.
  // While the page is read aloud, the voice goes there too.
  const toSection = useFn(id => {
    if (brief) ReactDOM.flushSync(() => it.setOpened(id, true));
    spot.goTo(id);
    reader.from(id);
  });
  const openId = useFn(id => open(id)),
    flip1 = useFn(() => flip());
  // The arrows walk the list as filtered; if that leaves nowhere to go, they walk the whole list.
  const step = useFn(d => {
    const cur = it.want.current,
      vis = filterSort(find.f.query, find.f.cat, lang, find.f.sort, prefs.saved),
      list = vis.length > 1 && vis.some(s => s.id === cur) ? vis : filterSort("", "all", lang, find.f.sort),
      i = list.findIndex(s => s.id === cur);
    open(list[(i + d + list.length) % list.length].id, { keep: true, dir: d });
  });
  // Each tab remembers where it was being read; choosing it again goes to the top. Anything open over the page closes with it.
  // before() changes the state together with the tab, after() runs when the movement is over.
  const go = useFn((m, before, after) => {
    if (zoom) unzoom(true);
    if (m === mode) {
      if (before) before();
      if (panel) hide(true);
      spot.up();
      if (after) after();
      return;
    }
    const a = MODES.findIndex(x => x[0] === mode),
      b = MODES.findIndex(x => x[0] === m);
    spot.leave();
    morph(
      () => {
        if (before) before();
        else if (m === "compare") pair.follow(selId);
        setMode(m);
        drop();
      },
      () => {
        if (before) spot.toTop();
        else spot.resume(m);
        rescue();
      },
      !wide && horiz ? (b > a ? "next" : "prev") : "mode"
    ).then(() => {
      if (after) after();
    });
  });

  // The opening (js/intro.js) waits for the app and then makes way. Its Emergency button may be pressed before the app is there.
  useEffect(() => {
    const sos = () => {
      window.WANT_SOS = false;
      help();
    };
    if (window.WANT_SOS) sos();
    window.addEventListener("opening:sos", sos);
    if (window.OPENING) window.OPENING.ready();
    return () => window.removeEventListener("opening:sos", sos);
  }, []);
  useEffect(() => {
    PLACE.now = () =>
      Object.assign(
        { mode, selId, mixIds, cmp: { a: cmp.a, b: cmp.b, dose: cmp.dose, own: cmp.own }, chose: it.chose.current },
        spot.here()
      );
  });

  /* Compare */
  const toCompare = useFn(() =>
    go(
      "compare",
      () => pair.against(selId),
      () => askFor("b")
    )
  );
  const answer = useFn(id => {
    const k = panel && panel.for;
    if (k === "with") it.setMixWith(id);
    else if (k) pair.setSide(k, id);
    hide();
  });

  /* Mix check */
  const toggleMix = useFn(id => {
    if (mix.fits(id)) mix.toggle(id);
    else say(u.mixFull);
  });
  const addMix = useFn(() => {
    ask.begin();
    show("pick");
  });
  const undoMix = (was, all) => () => mix.back(was, all);
  const dropMix = useFn(id => {
    const was = mixIds;
    mix.drop(id);
    say(put1(u.mixOff, short(entById(id), lang)), u.undo, undoMix(was));
    rescue(".node:nth-of-type(" + Math.max(1, Math.min(was.indexOf(id) + 1, was.length - 1)) + ") .node-x,.node-x,.node-add");
  });
  const clearMix = useFn(() => {
    const was = mixIds;
    mix.put([]);
    say(u.mixGone, u.undo, undoMix(was));
    rescue(".node-add");
  });
  const third = useFn(ids => {
    const was = mixIds;
    go(
      "mix",
      () => mix.put(ids),
      () => {
        addMix();
        if (was.some(x => ids.indexOf(x) < 0)) say(u.mixNew, u.undo, undoMix(was, true));
      }
    );
  });
  const joinMix = useFn(id => {
    const full = !mix.fits(id),
      l = full || mix.has(id) ? mixIds : mixIds.concat(id);
    go(
      "mix",
      () => {
        mix.put(l);
        clean();
      },
      full ? () => say(u.mixFull) : l.length < 2 ? addMix : null
    );
  });
  const toMix = useFn(() => joinMix(selId));
  // A mix typed into the search takes the place of the one before it.
  const showMix = useFn(ids => {
    const was = mixIds;
    go(
      "mix",
      () => {
        mix.put(ids);
        clean();
      },
      () => {
        if (was.some(x => ids.indexOf(x) < 0)) say(u.mixNew, u.undo, undoMix(was, true));
      }
    );
  });

  // A link to what this tab shows: js/ui/share.js.
  const share = useFn(() => {
    const ids = ex ? [selId] : mode === "mix" ? mixIds : [cmp.a, cmp.b];
    shareLink(
      linkTo(mode, ids),
      ids.map(id => short(entById(id), lang)).join(mode === "compare" ? " vs. " : " + ") + ": " + u.title,
      done => say(done ? u.shareOk : u.shareNo)
    );
  });

  const drawHero = useFn(() => put(o => ({ rules: !o.rules }))),
    setAll = useFn(v => put({ detail: v ? "all" : "tap" })),
    askWith = useFn(() => askFor("with"));

  useEffect(() => {
    const f = e => {
      if (!/^(Shift|Control|Alt|Meta)$/.test(e.key)) root.dataset.by = "key";
      const el = e.target,
        t = (el.tagName || "").toLowerCase(),
        typing = t === "input" || t === "textarea" || t === "select";
      if (e.key === "Escape") {
        if (zoom) unzoom();
        else if (panel && !panel.out) hide();
        else if (typing && find.f.query) find.forget();
        else if (typing) el.blur();
        return;
      }
      if (typing || panel || zoom || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (ex && !e.shiftKey && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !el.closest("[role=radiogroup]")) {
        e.preventDefault();
        step(e.key === "ArrowRight" ? 1 : -1);
        return;
      }
      if (!wide) return;
      if (e.key === "/") {
        e.preventDefault();
        const at = () => {
          const x = document.querySelector(".side .find-q input");
          if (x) {
            x.focus();
            x.select();
          }
        };
        if (ex) at();
        else go("explore", null, at);
      } else if (/^[1-4]$/.test(e.key)) go(MODES[e.key - 1][0]);
      else if (e.key === "e" || e.key === "E") help();
      else if ((e.key === "s" || e.key === "S") && ex) flip();
    };
    const p = e => {
      root.dataset.by = "touch";
      cutShort();
      root.style.setProperty("--vx", e.clientX + "px");
      root.style.setProperty("--vy", e.clientY + "px");
    }; // the theme change opens from where it was tapped
    window.addEventListener("keydown", f);
    window.addEventListener("pointerdown", p, true);
    return () => {
      window.removeEventListener("keydown", f);
      window.removeEventListener("pointerdown", p, true);
    };
  });
  useEffect(() => {
    if (wide && panel && panel.id === "find") drop();
  }, [wide]);
  useEffect(() => {
    const f = () => {};
    document.addEventListener("touchstart", f, { passive: true });
    return () => document.removeEventListener("touchstart", f);
  }, []); // lets iOS show pressed states

  useBackKey((zoom && !zoom.out ? 1 : 0) + (panel && !panel.out ? 1 : 0) + (ex ? 0 : 1), () => {
    if (zoom && !zoom.out) unzoom();
    else if (panel && !panel.out) hide();
    else if (!ex) go("explore");
    else return false;
  });

  /* Pieces */
  const [main] = splitName(sub.name[lang]),
    len = Math.max.apply(
      null,
      main.split(/\s/).map(w => w.length * (/^[A-Z]{2,}$/.test(w) ? 1.3 : 1)) // capitals are wider: MDMA
    ),
    snug = !wide && room < 28 && ((room - 11) * 1.72) / len < 1.45,
    shared = { sub, lang, u }, // snug: the name would not fit beside the specimen
    fold = id => (brief ? { folded: !opened[id], onFold: it.setOpened } : null);
  const pickItem = useFn((id, el) => open(id, { el })),
    toPart = useFn((id, to) => open(id || selId, { to })),
    act = { emg: helpWith, mix: showMix, med: joinMix, part: toPart },
    actEmg = { emg: helpWith };
  const finder = x =>
    h(
      Finder,
      Object.assign({ u, lang, theme, sel: [selId], f: find.f, setF: find.set, saved: prefs.saved, recent, act, onPick: pickItem }, x)
    );
  const tools = h(Tools, {
    u,
    wide,
    split,
    horiz,
    words,
    theme,
    lang,
    onEmergency: help,
    onLayout: setLayout,
    onSettings: () => show("set"),
    onTheme: t => set({ theme: t }),
    onLang: l => set({ lang: l })
  });
  const picker = h(Picker, { u, sub, id: selId, lang, main, ring: tn.c, onOpen: () => show("find") });
  const arrows = h(Arrows, { u, onStep: step });
  const tabs = h(SectionTabs, { u, inner: spot.nav, label: main, active: spot.active, onGo: toSection });
  const part = {
    look: () =>
      h(
        Frag,
        null,
        h(Rules, { u, lang, open: prefs.rules, onToggle: drawHero }),
        h(
          "header",
          { className: "hero", ref: spot.hero, style: { "--len": len } },
          h("div", { className: "stain", key: selId, "aria-hidden": true }),
          h(
            Hero,
            Object.assign(
              { saved, onSave: flip1, onCompare: toCompare, onMix: toMix, onShare: share, onBrowse: browse, onZoom: enlarge },
              { reading: !!reader.on, onRead: reader.start, onQuiet: reader.stop },
              shared
            )
          )
        ),
        h(
          "button",
          { type: "button", className: "sos", onClick: help },
          h(Icon, { n: "alert" }),
          h("span", null, u.emgTitle),
          h("i", { className: "chev-r" }, h(Icon, { n: "right" }))
        ),
        prefs.meds.length > 0 && h(Medicines, Object.assign({ meds: prefs.meds, onChange: askMeds }, shared)),
        !pager &&
          h(Seg, {
            className: "seg-s view",
            label: u.viewT,
            value: prefs.short ? "short" : "full",
            onChange: v => set({ short: v === "short" }),
            options: [
              ["short", u.viewShort],
              ["full", u.viewFull]
            ]
          }),
        h(Appearance, Object.assign({ onZoom: enlarge }, shared, fold("look")))
      ),
    fx: () => h(Effects, Object.assign({ dose, setDose: it.setDose, detail, setDetail: setAll }, shared)),
    risk: () => h(Risk, Object.assign({ riskDose, setRiskDose: it.setRiskDose }, shared)),
    mix: () =>
      h(
        Mixing,
        Object.assign(
          {
            mixWith,
            setMixWith: it.setMixWith,
            showMech,
            setShowMech: it.setShowMech,
            open: openId,
            third,
            ask: askWith,
            onMeds: prefs.meds.length ? null : askMeds
          },
          shared
        )
      ),
    time: () =>
      h(
        OverTime,
        Object.assign(
          { color: tn.c, rem, roomy, radarDose, setRadarDose: it.setRadarDose, mind, setMind: it.setMind, place, setPlace: it.setPlace },
          shared,
          fold("time")
        )
      ),
    pharma: () => h(Pharmacology, Object.assign({}, shared, fold("pharma"))),
    met: () => h(Metrics, Object.assign({}, shared, fold("met"))),
    src: () => h(Frag, null, h(Sources, Object.assign({}, shared, fold("src"))), h("p", { className: "foot" }, u.disc))
  };
  const other = () =>
    h(
      Frag,
      null,
      mode === "compare"
        ? h(CompareView, {
            lang,
            theme,
            u,
            roomy,
            rem,
            a: cmp.a,
            b: cmp.b,
            dose: cmp.dose,
            turns: cmp.turns,
            setDose: pair.setDose,
            ask: askFor,
            swap: pair.swap,
            share
          })
        : mode === "mix"
          ? h(MixView, { u, lang, theme, rem, big: wide, ids: mixIds, add: addMix, drop: dropMix, clear: clearMix, share, open: openId })
          : h(DurationsView, { lang, theme, u, now: selId, cols: wide ? (roomy ? 2 : 1) : vw >= 640 ? 2 : 1, open: openId }),
      h("p", { className: "foot" }, u.disc)
    );
  const safe = x => h(Safety, { on: mode + selId + cmp.a + cmp.b + mixIds.join() + lang }, x);
  const at = MODES.findIndex(m => m[0] === mode),
    backw = useBack(at),
    forT =
      panel && panel.id === "ask"
        ? panel.for === "a"
          ? u.askA
          : panel.for === "b"
            ? put1(u.askB, short(byId(cmp.a), lang))
            : put1(u.askW, main)
        : "";

  return h(
    "div",
    {
      className:
        "app " +
        (wide ? "is-wide" : "is-phone") +
        (horiz ? " is-horz" : " is-vert") +
        (roomy ? " wide" : " slim") +
        (tight ? " tight" : "") +
        (snug ? " snug" : "") +
        (pager && ex ? " pager" : "") +
        (ex ? " stained" : " bare") +
        (spot.tuck && !wide ? " tuck-" + spot.tuck : ""),
      style: {
        "--main": mainW.toFixed(1) + "rem",
        "--c": tn.c,
        "--c-ink": tn.ink,
        "--c-on": tn.on,
        "--c-soft": "rgba(" + glow + (theme === "dark" ? ",.16)" : ",.2)"),
        "--c-glow": ex ? "rgba(" + glow + (theme === "dark" ? ",.3)" : ",.34)") : "var(--acc-soft)"
      }
    },
    h(
      "a",
      {
        className: "skip",
        href: "#main",
        onClick: e => {
          e.preventDefault();
          const m = document.querySelector("main");
          m.tabIndex = -1;
          m.focus({ preventScroll: true });
        }
      },
      u.skip
    ),
    h("p", { className: "vh", role: "status" }, ex ? sub.name[lang] : ""),
    h(TermCard, { lang, u, at: [mode, selId, lang, prefs.size, wide, pager, panel && panel.id].join() }),
    h(SpecimenDefs),
    ex && h(Backdrop, { sub, dose, theme }),
    !ex && h("div", { className: "stain stain-app", "aria-hidden": true }),
    wide
      ? h(
          Frag,
          null,
          h(
            "header",
            { className: "top", ref: spot.top },
            h(
              "div",
              { className: "top-in" },
              h("div", { style: { minWidth: 0 } }, h("p", { className: "brand" }, u.title), h("p", { className: "brand-s" }, u.sub)),
              h(Seg, { label: u.title, value: mode, onChange: m => go(m), options: MODES.map(m => [m[0], u[m[1]]]) }),
              tools
            )
          ),
          h(
            "div",
            { className: "wrap" },
            ex
              ? h(
                  "div",
                  { className: "layout" },
                  h("aside", { className: "side", "aria-label": u.choose }, finder({ side: true })),
                  h(
                    "main",
                    { id: "main", className: "main" },
                    h("div", { className: "bar" }, tabs, arrows),
                    safe(NAV.map(n => h(Frag, { key: n[0] }, part[n[0]]())))
                  )
                )
              : h("main", { id: "main", className: "solo", key: mode }, safe(other()))
          )
        )
      : h(
          Frag,
          null,
          h(
            "header",
            {
              className: "chrome",
              ref: spot.chrome,
              onFocus: e => {
                if (spot.tuck && e.target.matches && e.target.matches(":focus-visible") && !e.target.closest(".nav"))
                  spot.setTuck(e.target.closest(".mast") ? 0 : 1);
              }
            },
            h("div", { className: "mast" }, h("p", { className: "brand" }, u.title), tools),
            ex && h("div", { className: "bar-row" }, picker, arrows),
            ex && h("div", { className: "nav-w" }, tabs)
          ),
          pager && ex
            ? h(
                "main",
                { id: "main", className: "pages", ref: spot.pages, key: "pages" },
                NAV.map(n => h("div", { key: n[0], className: "page" }, h("div", { className: "page-in" }, safe(part[n[0]]()))))
              )
            : h(
                "main",
                { id: "main", className: "flow", key: ex ? "ex" : mode },
                safe(ex ? NAV.map(n => h(Frag, { key: n[0] }, part[n[0]]())) : other())
              ),
          h(ModeTabs, { u, mode, at, backw, onGo: go, onEmergency: help })
        ),
    panel &&
      panel.id === "find" &&
      !wide &&
      h(Sheet, { key: "find", kind: "find", title: u.choose, closeLabel: u.close, out: panel.out, onClose: hide }, finder()),
    panel &&
      panel.id === "ask" &&
      h(
        Sheet,
        { key: "ask", kind: "find", title: forT, closeLabel: u.close, out: panel.out, onClose: hide },
        h(Finder, {
          u,
          lang,
          theme,
          f: ask.f,
          setF: ask.set,
          saved: prefs.saved,
          recent:
            panel.for === "with"
              ? null
              : [selId]
                  .concat(recent)
                  .filter(id => id !== (panel.for === "b" ? cmp.a : cmp.b))
                  .slice(0, 6),
          sel: panel.for === "with" ? [mixWith] : [cmp[panel.for]],
          skip: panel.for === "with" ? selId : panel.for === "b" ? cmp.a : null,
          meds: panel.for === "with",
          act: actEmg,
          onPick: answer
        })
      ),
    panel &&
      panel.id === "pick" &&
      h(
        Sheet,
        {
          key: "pick",
          kind: "find",
          title: u.mixPick,
          closeLabel: u.close,
          out: panel.out,
          onClose: hide,
          action: h(
            "button",
            { type: "button", className: "btn-t btn-p", onClick: () => hide() },
            u.mixDone + (mixIds.length ? " (" + mixIds.length + ")" : "")
          )
        },
        h(Finder, {
          u,
          lang,
          theme,
          multi: true,
          meds: true,
          saved: prefs.saved,
          sel: mixIds,
          f: ask.f,
          setF: ask.set,
          act: actEmg,
          onPick: toggleMix
        })
      ),
    panel &&
      panel.id === "meds" &&
      h(
        Sheet,
        {
          key: "meds",
          kind: "find",
          title: u.medsT,
          closeLabel: u.close,
          out: panel.out,
          onClose: hide,
          action: h(
            "button",
            {
              type: "button",
              className: "btn-t btn-p",
              onClick: () => {
                hide();
                if (prefs.meds.length) say(u.medsOn);
              }
            },
            u.mixDone
          )
        },
        h(Finder, {
          u,
          lang,
          theme,
          multi: true,
          meds: true,
          only: MY_MEDICINES,
          sel: prefs.meds,
          f: ask.f,
          setF: ask.set,
          act: actEmg,
          onPick: pickMed
        })
      ),
    panel &&
      panel.id === "set" &&
      h(
        Sheet,
        { key: "set", kind: "set", title: u.setT, closeLabel: u.close, out: panel.out, onClose: hide },
        h(Settings, { u, lang, prefs, set, wide, horiz, detail, clearSaved, askMeds, clearMeds, layouts: !wide || split })
      ),
    panel &&
      panel.id === "emg" &&
      h(
        Sheet,
        {
          key: "emg",
          kind: "emg",
          title: u.emgBtn,
          action: h("span", { className: "emg-w" }, PLACES[countries(lang)[0]][lang]),
          closeLabel: u.close,
          out: panel.out,
          onClose: hide
        },
        h(EmergencyBody, { lang, u, id: panel.about, setId: about })
      ),
    zoom && h(Zoom, { sub, i: zoom.i, setI: enlarge, lang, u, out: zoom.out, onClose: unzoom }),
    reader.on && h(ReadBar, { u, on: reader.on, hold: reader.hold, stop: reader.stop }),
    h(Toast, { toast, onDone: hush }),
    spot.far && wide && ex && !panel && h(UpButton, { u })
  );
}
