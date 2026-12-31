/* ===== Start ===== */
(function () {
  let on = false,
    link = null;
  const hot = window.claude && window.claude.hot;
  const start = d => {
    if (on) return;
    on = true;
    // A shared link (js/ui/share.js) leads to its page once, and leaves the address.
    link = linked();
    comeBack(Object.assign({}, link, d));
    if (link !== null) {
      OFFLINE.link = location.hash;
      try {
        history.replaceState(history.state, "", location.pathname + location.search);
      } catch (e) {}
    }
    addEventListener("hashchange", () => linked() !== null && location.reload());
    ReactDOM.createRoot(document.getElementById("root")).render(h(Safety, null, h(App)));
    setTimeout(look, 1500);
    setTimeout(() => document.documentElement.classList.remove("is-opening"), 20000); // in case the opening broke off
  };
  // What the reader should know: files that did not arrive (LOST, from index.html), entries with a typing mistake, or, with #check in
  // the address, the result of the check.
  const look = () => {
    const box = document.getElementById("err"),
      lines = [];
    const files = Array.from(document.scripts, s => /data\/substances\/([^/?#]+)\.js/.exec(s.src))
      .filter(Boolean)
      .map(m => m[1]);
    // A background that did not arrive takes nothing from the guide: that substance keeps its still glow, and nobody is alarmed.
    const gone = (window.LOST || [])
      .filter(f => /\.(js|css)$/.test(f) && !/(substances|backgrounds)\//.test(f))
      .concat(files.filter(id => !byId(id)));
    if (gone.length)
      lines.push(
        put1(
          PREFS.lang === "pt"
            ? "Não carregou: {x}. Verifique a internet e recarregue."
            : "Not loaded: {x}. Check the connection and reload.",
          gone.join(", ")
        )
      );
    if (link === false) lines.push(UI[document.documentElement.lang === "pt-BR" ? "pt" : "en"].linkBad);
    const whole = location.hash === "#check";
    let bad = [];
    try {
      bad = checkData(whole);
    } catch (e) {
      bad = ["the check itself stopped: " + e.message];
    }
    if (bad.length) console.warn("[data] " + bad.length + " problem(s)", bad);
    if (whole)
      lines.push(
        `${SUBSTANCES.length} substances, ${MEDS.length} medicines, ${bad.pairs || 0} pairs: ` +
          (bad.length ? bad.length + " problem(s)\n" + bad.join("\n") : "everything is complete.")
      );
    if (!box || !lines.length) return;
    box.textContent = lines.join("\n");
    box.className = "is-note";
    box.style.display = "block";
    box.onclick = () => (box.style.display = "none");
  };
  if (hot && hot.snapshot) {
    try {
      hot.snapshot(() => (PLACE.now ? PLACE.now() : {}));
    } catch (e) {}
  }
  if (hot && hot.ready) {
    try {
      hot.ready(start);
    } catch (e) {
      start();
    }
    setTimeout(() => start(), 1500);
  } else start(hot && hot.data);
})();
