/* ===== Where the page is =====
   Everything about the reader's place on the page: how tall the bars are, which section counts as the one being read, the bars tucking away
   while reading down, the pages swiped sideways, holding the same lines on screen when the phone is turned or the text size changes, going to
   a section, and remembering where each tab was being read.

   usePlace(o) owns all of it. It is one hook so that these parts keep running in the order they always have. App() tells it in `o` how the
   page is laid out and what is on it, and gets back what the page needs to draw itself and the few things that can be done to the place.
   App() itself neither scrolls the page nor measures the bars. */

// The height on the screen at which a section counts as the one being read: about where the eyes are, a quarter of the way down the free
// part of the screen. b is bars.current.
function readLine(b, wide, rem) {
  const from = wide ? b.top : b.nav + b.safe;
  return from + Math.max(rem * (wide ? 3 : 5), (window.innerHeight - from) * 0.24);
}

/* o: wide, pager (a phone with one page per section), rem, vw, lang, size, mode, ex (the tab Explore is open), selId, want (the substance chosen
   last, from useSubstance), root.

   What comes back. To draw: active (the section being read), tuck (how far the bars are away: 0 not, 1 the first row, 2 both), far (read a
   long way down), and the elements this file measures: top, chrome, nav, pages, hero.
   To do: goTo(section), up(), toTop(), leave() and resume(tab), turning(o), reshape(layout), setTuck(k), here(). */
function usePlace(o) {
  const { wide, pager, rem, vw, lang, size, mode, ex, selId, want, root } = o;
  const [active, setActive] = useState("look"),
    [tuck, setTuck] = useState(0),
    [far, setFar] = useState(false);
  const nav = useRef(null),
    hero = useRef(null),
    pages = useRef(null),
    chrome = useRef(null),
    top = useRef(null);
  const bars = useRef({ mast: 0, pick: 0, nav: 0 }), // their heights
    turn = useRef({ y: 0, from: 0, dir: 0 }), // the scrolling so far: where it is, where it last changed direction, and which that is
    hold = useRef(0), // until then scrolling is the app's own and says nothing about the reader
    late = useRef(0), // the timer that looks again after that
    asked = useRef(""), // the section asked for
    jump = useRef(-1), // the page a swipe is on its way to, or -1
    reading = useRef({ id: "", f: 0 }), // the section being read, and how far down in it
    spots = useRef({}); // where each tab was left

  // Reading down tucks the bars away, scrolling up brings them back.
  const glide = (y, max) => {
    y = Math.max(0, Math.min(y, max));
    const g = turn.current,
      d = y - g.y;
    if (!d) return;
    const dir = d > 0 ? 1 : -1;
    if (dir !== g.dir) {
      g.dir = dir;
      g.from = g.y;
    }
    g.y = y;
    if (hold.current > Date.now()) return;
    if (y <= bars.current.mast * 0.5) setTuck(0);
    else if (Math.abs(y - g.from) < (dir > 0 ? 16 : 34)) setTuck(t => t || 1);
    else setTuck(dir > 0 ? 2 : 1);
  };

  /* Moving around */
  const settle = k => {
    turn.current.dir = 0;
    setTuck(k);
  };
  const wait = ms => {
    const look = t => {
      clearTimeout(late.current);
      late.current = setTimeout(() => window.dispatchEvent(new Event("scroll")), t);
    };
    hold.current = Date.now() + ms;
    look(ms + 20);
    window.addEventListener(
      "scrollend",
      () => {
        hold.current = Math.min(hold.current, Date.now() + 60);
        look(80);
      },
      { once: true }
    );
  };
  const goTo = (id, now, flat, bar) => {
    const still = now || calm(),
      move = still ? "instant" : "smooth";
    asked.current = id;
    if (pager && !flat) {
      const b = pages.current,
        k = NAV.findIndex(n => n[0] === id);
      if (!b) return;
      const here = Math.abs(b.scrollLeft - k * b.clientWidth) < 2;
      setActive(id);
      if (here) {
        if (!now) b.children[k].scrollTo({ top: 0, behavior: move });
        return;
      }
      jump.current = still ? -1 : k;
      b.scrollTo({ left: k * b.clientWidth, behavior: move });
      return;
    }
    const el = document.getElementById("sec-" + id);
    if (!el) return;
    setActive(id);
    wait(still ? 200 : 1300);
    if (wide) {
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - bars.current.head - rem), behavior: move });
      return;
    }
    settle(bar ? 1 : 2);
    window.scrollTo({
      top: Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - (bar ? bars.current.pick : 0) - bars.current.nav - bars.current.safe + rem * 0.9
      ),
      behavior: move
    });
  };
  // Puts the name of the substance at the top of the page.
  const showHero = () => {
    const el = hero.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top;
    if (wide) {
      if (y < bars.current.top || y > window.innerHeight * 0.6)
        window.scrollTo({ top: Math.max(0, y + window.scrollY - bars.current.top - rem * 4), behavior: "instant" });
      return;
    }
    wait(300);
    const b = bars.current,
      seen = b.pick + b.nav + b.safe,
      p = pager && pages.current && pages.current.children[0],
      at = Math.max(0, p ? y - p.getBoundingClientRect().top + p.scrollTop - seen : y + window.scrollY - seen),
      far1 = at > b.mast * 0.5;
    if (p) {
      pages.current.scrollTo({ left: 0, behavior: "instant" });
      p.scrollTop = far1 ? at : 0;
    } else window.scrollTo({ top: far1 ? at : 0, behavior: "instant" });
    settle(far1 ? 1 : 0);
  };
  // Another substance comes up. Asked before the page changes; the function it returns runs once the new one is there. to names a section to go
  // to; keep stays at the section being read, unless the name of the substance is still in view; dir is the direction of the arrow.
  const turning = ({ to, keep, dir }) => {
    const r = hero.current && hero.current.getBoundingClientRect(),
      gone = !r || r.bottom < (wide ? bars.current.top : 70) || r.left >= vw || r.right <= 0,
      at = to ? to : keep && ex && gone ? (jump.current >= 0 ? NAV[jump.current][0] : active) : "";
    return () => {
      if (pager && pages.current)
        Array.from(pages.current.children).forEach((p, i) => {
          if (i || !keep || gone) p.scrollTop = dir ? Math.min(p.scrollTop, bars.current.mast) : 0;
        });
      if (at) goTo(at, true, false, !!dir);
      else if (!keep || gone || !ex) showHero();
      if (dir) freshen(dir);
    };
  };
  // Flipping through substances: the new page comes up under the bars at once, without holding back the next tap.
  const freshen = dir => {
    if (calm()) return;
    const w = wide
      ? document.querySelectorAll(".main>:not(.bar)")
      : pager && pages.current
        ? [pages.current.children[Math.round(pages.current.scrollLeft / pages.current.clientWidth)].firstChild]
        : document.querySelectorAll(".flow");
    Array.from(w).forEach(x => {
      if (x && x.animate)
        x.animate(
          [
            { opacity: 0.15, transform: pager ? "translateX(" + dir * 22 + "px)" : "translateY(8px)" },
            { opacity: 1, transform: "none" }
          ],
          { duration: 300, easing: "cubic-bezier(.22,.8,.28,1)" }
        );
    });
  };

  /* Each tab remembers where it was being read: leave() notes it, resume() goes back there. */
  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    settle(0);
  };
  const leave = () => {
    const b = pages.current;
    spots.current[mode] = {
      id: selId,
      y: window.scrollY,
      left: b ? b.scrollLeft / b.clientWidth : -1,
      tops: b ? Array.from(b.children).map(p => p.scrollTop) : null,
      at: Object.assign({}, reading.current)
    };
  };
  const resume = m => {
    const g = spots.current[m],
      b = m === "explore" && pages.current;
    if (!g || (m === "explore" && g.id !== want.current) || !!b !== !!g.tops) {
      toTop();
      return;
    }
    wait(250);
    if (b) {
      b.scrollTo({ left: Math.round(g.left) * b.clientWidth, behavior: "instant" });
      Array.from(b.children).forEach((p, i) => {
        p.scrollTop = g.tops[i];
      });
      settle(g.tops[Math.round(g.left)] > bars.current.mast * 0.5 ? 1 : 0);
    } else {
      const s = m === "explore" && g.at.id && document.getElementById("sec-" + g.at.id),
        r = s && s.getBoundingClientRect(),
        y = r && g.y > 0 ? Math.max(0, window.scrollY + r.top + g.at.f * r.height - readLine(bars.current, wide, rem)) : g.y;
      window.scrollTo({ top: y, behavior: "instant" });
      settle(y > bars.current.mast * 0.5 ? 1 : 0);
    }
  };
  // The open tab was tapped again.
  const up = () => {
    window.scrollTo({ top: 0, behavior: calm() ? "instant" : "smooth" });
    if (pager && ex && pages.current) {
      goTo("look", true);
      const p = pages.current.children[0];
      p.scrollTo({ top: 0, behavior: calm() ? "instant" : "smooth" });
    }
  };
  // After the layout of a phone changed, v being the new one: the same section again.
  const reshape = v => {
    if (wide || !ex) return;
    hold.current = Date.now() + 400;
    if (v === "h") {
      window.scrollTo(0, 0);
      const b = pages.current;
      if (b) b.scrollTo({ left: NAV.findIndex(n => n[0] === active) * b.clientWidth, behavior: "instant" });
      settle(0);
    } else if (active !== "look") goTo(active, true, true);
    else toTop();
  };
  // What is carried over when the page reloads itself, and going back there. This has to run before the effects below look at the page.
  const here = () => ({ y: pager && ex ? 1 : window.scrollY, at: Object.assign({}, reading.current) });
  useEffect(() => {
    const b = PLACE.back;
    if (!b) return;
    PLACE.back = null;
    if (pager && ex) goTo(NAV.some(n => n[0] === b.at.id) ? b.at.id : "look", true);
    else {
      spots.current[mode] = { id: selId, y: b.y, left: -1, tops: null, at: b.at };
      resume(mode);
    }
  }, []);
  useEffect(() => settle(0), [wide]);

  /* Heights of the bars, so the page starts below them and headings stop under them. */
  useLayoutEffect(() => {
    const c = wide ? top.current : chrome.current,
      s = root.style;
    if (!c) return;
    const hOf = q => {
      const e = c.querySelector(q);
      return e ? e.offsetHeight : 0;
    };
    const f = () => {
      if (wide) {
        const bar = document.querySelector(".bar");
        bars.current = { mast: 0, pick: 0, nav: 0, safe: 0, head: c.offsetHeight, top: c.offsetHeight + (bar ? bar.offsetHeight : 0) };
        s.setProperty("--foot", "0px");
        s.setProperty("--toph", c.offsetHeight + "px");
        s.setProperty("--clear", bars.current.top + "px");
        return;
      }
      const row = c.querySelector(".bar-row"),
        nv = c.querySelector(".nav-w"),
        side = row && nv && row.offsetTop < nv.offsetTop + nv.offsetHeight && nv.offsetTop < row.offsetTop + row.offsetHeight,
        safe = parseFloat(getComputedStyle(c).paddingTop) || 0;
      bars.current = {
        mast: side ? 0 : hOf(".mast"),
        pick: side ? 0 : hOf(".bar-row"),
        nav: side ? Math.max(hOf(".nav-w"), hOf(".bar-row")) : hOf(".nav-w"),
        safe,
        top: 0
      };
      const tb = document.querySelector(".tabs");
      s.setProperty("--foot", (tb && tb.offsetWidth > tb.offsetHeight ? tb.offsetHeight : 0) + "px");
      s.setProperty("--chrome", c.offsetHeight + "px");
      s.setProperty("--mast", bars.current.mast + "px");
      s.setProperty("--pick", bars.current.pick + "px");
      s.setProperty("--clear", bars.current.pick + bars.current.nav + safe + "px");
    };
    f();
    if (!window.ResizeObserver) return;
    const ob = new ResizeObserver(f);
    ob.observe(c);
    return () => ob.disconnect();
  }, [wide, mode]);

  /* Scrolling down the one long page: the bars tuck away, and the section being read is tracked. */
  useEffect(() => {
    if (pager && ex) return;
    let due = 0,
      last = window.scrollY;
    const run = () => {
      due = 0;
      const y = window.scrollY,
        max = root.scrollHeight - window.innerHeight;
      if (wide) {
        if (Math.abs(y - last) > 6) {
          setFar(y > 900 && y < last);
          last = y;
        }
      } else glide(y, max);
      if (!ex || hold.current > Date.now()) return;
      const line = readLine(bars.current, wide, rem);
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
      reading.current = r ? { id: cur, f: (line - r.top) / r.height } : { id: "", f: 0 };
      // At the very end several short sections share the screen: the one asked for wins, otherwise the last.
      if (max > 0 && y >= max - 4) {
        const el = asked.current && document.getElementById("sec-" + asked.current);
        cur =
          el &&
          el.getBoundingClientRect().top < window.innerHeight * 0.8 &&
          NAV.findIndex(n => n[0] === asked.current) >= NAV.findIndex(n => n[0] === cur)
            ? asked.current
            : "src";
      } else asked.current = "";
      setActive(cur);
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
  }, [mode, selId, pager, wide, rem]);

  /* The pages swiped sideways: the marker follows the finger, and a page lands squarely however it was let go. */
  useEffect(() => {
    const box = pages.current;
    if (!pager || !ex || !box) return;
    let due = 0,
      idle = 0,
      finger = false,
      cur = box.clientWidth ? Math.round(box.scrollLeft / box.clientWidth) : 0;
    setActive((NAV[cur] || NAV[0])[0]);
    jump.current = -1;
    const land = () => {
      if (!box.clientWidth || finger) return;
      const pos = box.scrollLeft / box.clientWidth,
        k = jump.current >= 0 ? jump.current : Math.round(pos);
      jump.current = -1;
      if (Math.abs(pos - k) > 0.01) box.scrollTo({ left: k * box.clientWidth, behavior: calm() ? "instant" : "smooth" });
    };
    const swipe = () => {
      due = 0;
      if (!box.clientWidth) return;
      const pos = box.scrollLeft / box.clientWidth,
        k = Math.round(pos),
        far = jump.current;
      if (far < 0) moveInk(nav.current, pos, true);
      else if (Math.abs(pos - far) < 0.02) jump.current = -1;
      if (k !== cur && NAV[k]) {
        cur = k;
        if (far < 0) setActive(NAV[k][0]);
        const y = box.children[k].scrollTop;
        turn.current = { y, from: y, dir: 0 };
        setTuck(t => (y <= bars.current.mast * 0.5 ? 0 : t || 1));
      }
    };
    const f = e => {
      const t = e.target;
      if (t === box) {
        if (!due) due = requestAnimationFrame(swipe);
        clearTimeout(idle);
        idle = setTimeout(land, 160);
      } else if (t.classList && t.classList.contains("page") && t === box.children[cur]) {
        glide(t.scrollTop, t.scrollHeight - t.clientHeight);
        reading.current = { id: NAV[cur][0], f: t.scrollTop / t.scrollHeight };
      }
    };
    const down = () => {
        finger = true;
        jump.current = -1;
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
  }, [pager, mode]);

  // Turning the phone, or changing the text size or the language, keeps the same lines on screen.
  const shape = useRef(""),
    form = [vw, size, lang].join("|");
  useLayoutEffect(() => {
    const was = shape.current;
    if (was === form) return;
    shape.current = form;
    if (!was || !ex) return;
    hold.current = Date.now() + 250;
    const g = reading.current;
    if (pager) {
      const b = pages.current,
        k = NAV.findIndex(n => n[0] === active),
        p = b && b.children[k];
      if (!p) return;
      b.scrollTo({ left: k * b.clientWidth, behavior: "instant" });
      if (g.id === active && was.split("|")[0] === form.split("|")[0]) p.scrollTop = g.f * p.scrollHeight;
      return;
    }
    const el = g.id && document.getElementById("sec-" + g.id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    window.scrollTo({
      top: Math.max(0, window.scrollY + r.top + Math.max(0, Math.min(1, g.f)) * r.height - readLine(bars.current, wide, rem)),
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
    if (!ex) {
      inked.current = "";
      return;
    }
    const k = [lang, mode, pager, vw, size, fonts].join();
    moveInk(
      nav.current,
      NAV.findIndex(n => n[0] === active),
      (pager && jump.current < 0) || inked.current !== k
    );
    inked.current = k;
  }, [active, lang, mode, pager, vw, size, fonts]);
  useEdges(nav, lang + mode + wide);

  return { active, tuck, far, top, chrome, nav, pages, hero, goTo, up, toTop, leave, resume, turning, reshape, setTuck, here };
}
