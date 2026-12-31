/* ===== Without internet =====
   The page's side of sw.js, which keeps the guide on the device: starts it, tells the reader in Settings how things stand and how to put
   the guide on the home screen, and says when a new version has arrived. Only at the public address: elsewhere (one file, a Claude artifact,
   a folder) none of this happens and nothing is shown. */
const OFF_UI = {
  en: {
    t: "Without internet",
    busy: "The guide is being saved on this device. This takes a moment.",
    ready: "Saved on this device. The whole guide opens without internet, emergency steps included.",
    failed: "Not saved yet. The guide tries again the next time you open it with internet.",
    none: "This browser does not keep the guide for use without internet.",
    app: "Install app",
    ios: "For an app with its own icon: in Safari, tap Share (behind ••• on newer iPhones), then Add to Home Screen. Open it there once with internet. Safari can delete the saved guide after about a week without a visit; the app on the home screen keeps it.",
    menu: "For an app with its own icon, look in the browser's menu for Install, Add to Home screen or Add to Dock. Not every browser offers this.",
    newV: "Version {x} of the guide is ready.",
    newN: "A new version of the guide is ready.",
    full: "There is a newer version of the guide, but this device has no room to save it. Free some space and open the guide again.",
    open: "Update",
    later: "Later"
  },
  pt: {
    t: "Sem internet",
    busy: "O guia está sendo salvo neste aparelho. Leva um momento.",
    ready: "Salvo neste aparelho. O guia inteiro abre sem internet, inclusive os passos de emergência.",
    failed: "Ainda não foi salvo. O guia tenta de novo na próxima vez que você o abrir com internet.",
    none: "Este navegador não guarda o guia para uso sem internet.",
    app: "Instalar app",
    ios: "Para ter um app com ícone próprio: no Safari, toque em Compartilhar (em iPhones mais novos, dentro de •••) e em Adicionar à Tela de Início. Abra-o ali uma vez com internet. O Safari pode apagar o guia salvo após cerca de uma semana sem visita; o app na Tela de Início o mantém.",
    menu: "Para ter um app com ícone próprio, procure no menu do navegador por Instalar, Adicionar à tela inicial ou Adicionar ao Dock. Nem todo navegador oferece isso.",
    newV: "A versão {x} do guia está pronta.",
    newN: "Uma nova versão do guia está pronta.",
    full: "Há uma versão mais nova do guia, mas este aparelho não tem espaço para salvá-la. Libere espaço e abra o guia de novo.",
    open: "Atualizar",
    later: "Depois"
  }
};
// state: "" not offered here, "busy", "ready", "failed" or "none". install: the browser's own offer to install, once it has made one.
// link: the shared link the guide was opened with. look: asks the device itself whether a finished copy is there.
const OFFLINE = { state: "", install: null, link: "", look() {}, seen: new Set() };
(function () {
  let framed = true;
  try {
    framed = window.top !== window.self;
  } catch (e) {}
  if (framed || !/\.github\.io$/.test(location.hostname)) return;
  const sw = navigator.serviceWorker,
    tell = o => {
      Object.assign(OFFLINE, o);
      OFFLINE.seen.forEach(f => f({}));
    };
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); // no banner over the page: the button in Settings asks
    tell({ install: e });
  });
  addEventListener("appinstalled", () => tell({ install: null }));
  if (!sw) return tell({ state: "none" });
  tell({ state: sw.controller ? "ready" : "busy" });
  const HOME = new URL("./", location.href.split(/[?#]/)[0]).href;
  OFFLINE.look = () =>
    caches
      .match(HOME + "?whole")
      .then(r => tell({ state: r ? "ready" : "failed" }))
      .catch(() => tell({ state: "none" }));

  // A new version has been saved. While the opening still covers the page and nothing was touched, the page simply starts again with it.
  // Otherwise the reader decides; without an answer it is there the next time.
  const renew = ({ guide: version, full }) => {
    const eye = document.getElementById("opening");
    if (!full && eye && window.OPENING && OPENING.on && !eye.matches(".is-leaving,.is-quick")) {
      if (OFFLINE.link) history.replaceState(history.state, "", OFFLINE.link); // so that the newer version opens it too
      return location.reload();
    }
    const t = OFF_UI[document.documentElement.lang === "pt-BR" ? "pt" : "en"],
      box = document.getElementById("fresh") || document.createElement("div"),
      key = (name, f) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = name;
        b.onclick = f;
        return b;
      };
    box.id = "fresh";
    box.setAttribute("role", "status");
    document.body.append(box); // first the empty box, then its words: only then do screen readers read them out
    const words = document.createElement("span");
    words.textContent = full ? t.full : version !== VERSION ? put1(t.newV, version) : t.newN;
    box.replaceChildren(
      words,
      key(full ? UI[t === OFF_UI.pt ? "pt" : "en"].close : t.later, () => box.remove())
    );
    if (!full) box.append(key(t.open, () => location.reload()));
  };
  sw.addEventListener("message", e => {
    if (e.data && (e.data.guide || e.data.full)) renew(e.data);
  });

  addEventListener("load", () => {
    sw.register("sw.js").then(
      reg => {
        const first = !reg.active && (reg.installing || reg.waiting);
        if (first)
          first.addEventListener("statechange", () => {
            if (first.state === "redundant" && !reg.active) tell({ state: "failed" });
          });
        // Is there a newer sw.js? Chrome asks by itself only while the page has nothing to draw, and a living background always moves.
        else reg.update().catch(() => {});
        sw.ready.then(OFFLINE.look);
      },
      // Refused by the browser's settings, or only not reached this time?
      e => sw.controller || tell({ state: /^(Security|NotSupported)Error$/.test(e.name) ? "none" : "failed" })
    );
    // As an app: ask the device not to clear the copy when it runs out of room.
    if (IS_APP() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  });
  // An app or a tab can stay open for days without being opened anew. It asks when it is looked at again after an hour, or gets internet back.
  let last = Date.now();
  const again = () => {
    last = Date.now();
    if (sw.controller) sw.controller.postMessage("check");
  };
  addEventListener("online", again);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - last > 3600000) again();
  });
})();
// Opened from the home screen, or as a program of its own on a computer.
function IS_APP() {
  return !!navigator.standalone || !!(window.matchMedia && matchMedia("(display-mode: standalone)").matches);
}
// The row in Settings
function Offline({ lang }) {
  const [, redo] = useState(null),
    t = OFF_UI[lang],
    { state, install } = OFFLINE,
    ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/^Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  useEffect(() => {
    OFFLINE.seen.add(redo);
    if (OFFLINE.state === "ready") OFFLINE.look();
    return () => {
      OFFLINE.seen.delete(redo);
    };
  }, []);
  if (!state) return null;
  const ask = () => {
    install.prompt();
    install.userChoice.then(() => {
      OFFLINE.install = null; // an offer can be used once; the browser makes another when it wants to
      redo({});
    });
  };
  return h(
    "div",
    { className: "set" },
    h("span", { className: "set-l" }, t.t),
    h("p", { className: "note", role: "status" }, t[state]),
    !IS_APP() &&
      (install
        ? h("div", null, h("button", { type: "button", className: "btn-t", onClick: ask }, t.app))
        : h("p", { className: "note" }, ios ? t.ios : t.menu))
  );
}
