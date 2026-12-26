/* ===== Where the page is =====
   Everything about the reader's place on the page, kept apart from what the app does: how tall the bars are, which section counts as the
   one being read, the bars tucking away while reading down, the pages swiped sideways, and holding the same lines on screen when the
   phone is turned or the text size changes.

   usePlace() holds all of it. It is one hook so that these parts keep running in the order they always have; App calls it once, in the
   place its first effect used to sit. Everything it needs is passed in `o`, and `o.bars` is the one thing it writes for others:
   the heights the rest of the app measures from.

   What the app does with a place — going to a section, opening a substance, remembering where each tab was — is in js/ui/app.js. */

// The height on the screen at which a section counts as the one being read: about where the eyes are, a quarter of the way down the free
// part of the screen. b is bars.current.
function readLine(b, wide, rem) {
  const from = wide ? b.top : b.nav + b.safe;
  return from + Math.max(rem * (wide ? 3 : 5), (window.innerHeight - from) * 0.24);
}

// Reading down tucks the bars away, scrolling up brings them back.
function glide(o, y, max) {
  y = Math.max(0, Math.min(y, max));
  const g = o.turn.current,
    d = y - g.y;
  if (!d) return;
  const dir = d > 0 ? 1 : -1;
  if (dir !== g.dir) {
    g.dir = dir;
    g.from = g.y;
  }
  g.y = y;
  if (o.hold.current > Date.now()) return;
  if (y <= o.bars.current.mast * 0.5) o.setTuck(0);
  else if (Math.abs(y - g.from) < (dir > 0 ? 16 : 34)) o.setTuck(t => t || 1);
  else o.setTuck(dir > 0 ? 2 : 1);
}

function usePlace(o) {
  /* Heights of the bars, so the page starts below them and headings stop under them. */
  useLayoutEffect(() => {
    const c = o.wide ? o.top.current : o.chrome.current,
      s = o.root.style;
    if (!c) return;
    const hOf = q => {
      const e = c.querySelector(q);
      return e ? e.offsetHeight : 0;
    };
    const f = () => {
      if (o.wide) {
        const bar = document.querySelector(".bar");
        o.bars.current = { mast: 0, pick: 0, nav: 0, safe: 0, head: c.offsetHeight, top: c.offsetHeight + (bar ? bar.offsetHeight : 0) };
        s.setProperty("--foot", "0px");
        s.setProperty("--toph", c.offsetHeight + "px");
        s.setProperty("--clear", o.bars.current.top + "px");
        return;
      }
      const row = c.querySelector(".bar-row"),
        nv = c.querySelector(".nav-w"),
        side = row && nv && row.offsetTop < nv.offsetTop + nv.offsetHeight && nv.offsetTop < row.offsetTop + row.offsetHeight,
        safe = parseFloat(getComputedStyle(c).paddingTop) || 0;
      o.bars.current = {
        mast: side ? 0 : hOf(".mast"),
        pick: side ? 0 : hOf(".bar-row"),
        nav: side ? Math.max(hOf(".nav-w"), hOf(".bar-row")) : hOf(".nav-w"),
        safe,
        top: 0
      };
      const tb = document.querySelector(".tabs");
      s.setProperty("--foot", (tb && tb.offsetWidth > tb.offsetHeight ? tb.offsetHeight : 0) + "px");
      s.setProperty("--chrome", c.offsetHeight + "px");
      s.setProperty("--mast", o.bars.current.mast + "px");
      s.setProperty("--pick", o.bars.current.pick + "px");
      s.setProperty("--clear", o.bars.current.pick + o.bars.current.nav + safe + "px");
    };
    f();
    if (!window.ResizeObserver) return;
    const ob = new ResizeObserver(f);
    ob.observe(c);
    return () => ob.disconnect();
  }, [o.wide, o.mode]);

  /* Scrolling down the one long page: the bars tuck away, and the section being read is tracked. */
  useEffect(() => {
    if (o.pager && o.ex) return;
    let due = 0,
      last = window.scrollY;
    const run = () => {
      due = 0;
      const y = window.scrollY,
        max = o.root.scrollHeight - window.innerHeight;
      if (o.wide) {
        if (Math.abs(y - last) > 6) {
          o.setFar(y > 900 && y < last);
          last = y;
        }
      } else glide(o, y, max);
      if (!o.ex || o.hold.current > Date.now()) return;
      const line = readLine(o.bars.current, o.wide, o.rem);
      let cur = NAV[0][0],
        r = null;
      NAV.forEach(n => {
        const el = document.getElementById("sec-" + n[0]),
          b = el && el.getBoundingClientRect();
        if (b && b.top < line) {
          cur = n[0];
          r = b;
        }
      });
      o.reading.current = r ? { id: cur, f: (line - r.top) / r.height } : { id: "", f: 0 };
      // At the very end several short sections share the screen: the one asked for wins, otherwise the last.
      if (max > 0 && y >= max - 4) {
        const el = o.asked.current && document.getElementById("sec-" + o.asked.current);
        cur =
          el &&
          el.getBoundingClientRect().top < window.innerHeight * 0.8 &&
          NAV.findIndex(n => n[0] === o.asked.current) >= NAV.findIndex(n => n[0] === cur)
            ? o.asked.current
            : "src";
      } else o.asked.current = "";
      o.setActive(cur);
    };
    const f = () => {
      if (!due) due = requestAnimationFrame(run);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("scrollend", f);
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("scrollend", f);
      cancelAnimationFrame(due);
    };
  }, [o.mode, o.selId, o.pager, o.wide, o.rem]);

  /* The pages swiped sideways: the marker follows the finger, and a page lands squarely however it was let go. */
  useEffect(() => {
    const box = o.pages.current;
    if (!o.pager || !o.ex || !box) return;
    let due = 0,
      idle = 0,
      finger = false,
      cur = box.clientWidth ? Math.round(box.scrollLeft / box.clientWidth) : 0;
    o.setActive((NAV[cur] || NAV[0])[0]);
    o.jump.current = -1;
    const land = () => {
      if (!box.clientWidth || finger) return;
      const pos = box.scrollLeft / box.clientWidth,
        k = o.jump.current >= 0 ? o.jump.current : Math.round(pos);
      o.jump.current = -1;
      if (Math.abs(pos - k) > 0.01) box.scrollTo({ left: k * box.clientWidth, behavior: calm() ? "instant" : "smooth" });
    };
    const swipe = () => {
      due = 0;
      if (!box.clientWidth) return;
      const pos = box.scrollLeft / box.clientWidth,
        k = Math.round(pos),
        far = o.jump.current;
      if (far < 0) moveInk(o.nav.current, pos, true);
      else if (Math.abs(pos - far) < 0.02) o.jump.current = -1;
      if (k !== cur && NAV[k]) {
        cur = k;
        if (far < 0) o.setActive(NAV[k][0]);
        const y = box.children[k].scrollTop;
        o.turn.current = { y, from: y, dir: 0 };
        o.setTuck(t => (y <= o.bars.current.mast * 0.5 ? 0 : t || 1));
      }
    };
    const f = e => {
      const t = e.target;
      if (t === box) {
        if (!due) due = requestAnimationFrame(swipe);
        clearTimeout(idle);
        idle = setTimeout(land, 160);
      } else if (t.classList && t.classList.contains("page") && t === box.children[cur]) {
        glide(o, t.scrollTop, t.scrollHeight - t.clientHeight);
        o.reading.current = { id: NAV[cur][0], f: t.scrollTop / t.scrollHeight };
      }
    };
    const down = () => {
        finger = true;
        o.jump.current = -1;
      },
      up = e => {
        finger = e.touches.length > 0;
        clearTimeout(idle);
        idle = setTimeout(land, 260);
      };
    box.addEventListener("scroll", f, { capture: true, passive: true });
    box.addEventListener("touchstart", down, { passive: true });
    box.addEventListener("touchend", up, { passive: true });
    box.addEventListener("touchcancel", up, { passive: true });
    return () => {
      box.removeEventListener("scroll", f, true);
      box.removeEventListener("touchstart", down);
      box.removeEventListener("touchend", up);
      box.removeEventListener("touchcancel", up);
      clearTimeout(idle);
      cancelAnimationFrame(due);
    };
  }, [o.pager, o.mode]);

  // Turning the phone, or changing the text size or the language, keeps the same lines on screen.
  const shape = useRef(""),
    form = [o.vw, o.size, o.lang].join("|");
  useLayoutEffect(() => {
    const was = shape.current;
    if (was === form) return;
    shape.current = form;
    if (!was || !o.ex) return;
    o.hold.current = Date.now() + 250;
    const g = o.reading.current;
    if (o.pager) {
      const b = o.pages.current,
        k = NAV.findIndex(n => n[0] === o.active),
        p = b && b.children[k];
      if (!p) return;
      b.scrollTo({ left: k * b.clientWidth, behavior: "instant" });
      if (g.id === o.active && was.split("|")[0] === form.split("|")[0]) p.scrollTop = g.f * p.scrollHeight;
      return;
    }
    const el = g.id && document.getElementById("sec-" + g.id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, window.scrollY + r.top + Math.max(0, Math.min(1, g.f)) * r.height - readLine(o.bars.current, o.wide, o.rem)),
      behavior: "instant"
    });
  }, [form]);

  // The marker under the section tabs. It slides, except where it would be the only thing that moved.
  const [fonts, setFonts] = useState(false),
    inked = useRef("");
  useEffect(() => {
    let on = true;
    if (document.fonts && document.fonts.ready)
      document.fonts.ready.then(() => {
        if (on) setFonts(true);
      });
    return () => {
      on = false;
    };
  }, []);
  useLayoutEffect(() => {
    if (!o.ex) {
      inked.current = "";
      return;
    }
    const k = [o.lang, o.mode, o.pager, o.vw, o.size, fonts].join();
    moveInk(
      o.nav.current,
      NAV.findIndex(n => n[0] === o.active),
      (o.pager && o.jump.current < 0) || inked.current !== k
    );
    inked.current = k;
  }, [o.active, o.lang, o.mode, o.pager, o.vw, o.size, fonts]);
  useEdges(o.nav, o.lang + o.mode + o.wide);
}
