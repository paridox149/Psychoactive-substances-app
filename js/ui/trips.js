/* ===== What the trip would look like =====
   The small button under the effects of a dose, and the text it opens. How the texts are written: notes/trips.md.

   The texts of a substance are loaded when the button is first pressed: for every substance together they would weigh as much as the rest
   of the guide. index.html names the files, which also lets sw.js keep them for use without internet. */
const TRIPS = {};
function trips(id, d) {
  TRIPS[id] = d;
}
const tripHas = id => !!TRIPS[id] || !!document.querySelector('link[rel="trips"][href$="/' + id + '.js"]');
const TRIP_PARTS = ["eyes", "move", "colour", "pattern", "size", "closed", "sound", "nose", "body", "mood", "time"],
  TRIP_WAYS = ["good", "mixed", "bad"];

// Open or not, which version, and whether the file is here. It stays while the reader changes the dose, and starts anew with the next substance.
function useTrip(id) {
  const [last, setLast] = useState({}),
    fresh = { id, open: false, way: TRIP_WAYS[0], load: "" },
    now = last.id === id ? last : fresh,
    set = x => setLast(o => ({ ...(o.id === id ? o : fresh), ...x }));
  const show = () => {
    if (TRIPS[id]) return set({ open: true, load: "" });
    set({ open: true, load: "wait" });
    const s = document.createElement("script"),
      end = () => setLast(o => (o.id === id ? { ...o, load: TRIPS[id] ? "" : "lost" } : o));
    s.src = "data/trips/" + id + ".js";
    s.onload = end;
    s.onerror = () => {
      s.remove(); // so that it can be tried again
      end();
    };
    document.head.append(s);
  };
  return { ...now, show, toggle: () => (now.open ? set({ open: false }) : show()), pick: way => set({ way }) };
}
function Trip({ sub, dose, trip, lang, u }) {
  return h(
    "div",
    { className: "trip" + (trip.open ? " is-open" : "") },
    h(
      "button",
      { type: "button", className: "btn-t", "aria-expanded": trip.open, onClick: trip.toggle },
      h(Icon, { n: "eye" }),
      h("span", null, u.tripB),
      h(Chevron)
    ),
    trip.open &&
      h(
        "div",
        { className: "trip-in" },
        trip.load === "wait"
          ? h("p", { className: "note", role: "status" }, u.tripWait)
          : trip.load
            ? h(
                "div",
                { role: "alert" },
                h("p", { className: "note" }, u.tripLost),
                h("button", { type: "button", className: "link", onClick: trip.show }, u.tripAgain)
              )
            : h(TripText, { d: TRIPS[sub.id], dose, trip, lang, u })
      )
  );
}
function TripText({ d, dose, trip, lang, u }) {
  const [from, setFrom] = useState(false),
    x = d.doses[dose],
    steps = x.story || x[trip.way],
    // These texts are long, so each of their parts marks its terms anew.
    part = () => {
      const seen = new Set();
      return y => marked(y[lang], lang, seen);
    },
    look = part(),
    tell = part(),
    note = part();
  return h(
    React.Fragment,
    null,
    h("div", null, h("h4", { className: "h3" }, u.tripScene), h("p", { className: "read" }, look(d.scene))),
    h(
      "div",
      null,
      h("h4", { className: "h3" }, u.tripWhat),
      h(
        "dl",
        { className: "trip-l" },
        TRIP_PARTS.filter(k => x.parts[k]).map(k =>
          h("div", { key: k }, h("dt", { className: "se-t" }, u["trip_" + k]), h("dd", { className: "read" }, look(x.parts[k])))
        )
      )
    ),
    h(
      "div",
      null,
      h("h4", { className: "h3" }, x.story ? u.tripOne : u.tripThree),
      !x.story &&
        h(Seg, {
          className: "seg-s",
          label: u.tripThree,
          value: trip.way,
          onChange: trip.pick,
          options: TRIP_WAYS.map(k => [k, u["trip_" + k]])
        }),
      h(
        "dl",
        { className: "trip-l" },
        steps.map((s, i) =>
          h("div", { key: trip.way + i }, h("dt", { className: "se-t" }, s.at[lang]), h("dd", { className: "read" }, tell(s)))
        )
      )
    ),
    h(
      "div",
      null,
      h("h4", { className: "h3" }, u.tripAll),
      h(
        "ul",
        { className: "trip-n" },
        d.notes.map((n, i) => h("li", { key: i, className: "read" }, note(n)))
      )
    ),
    h(
      Fold,
      { open: from, onToggle: () => setFrom(o => !o), title: u.tripFrom },
      h("div", { className: "trip-s" }, h("p", { className: "note" }, u.tripHow), h(SourceList, { list: d.sources, lang, mark: true }))
    )
  );
}
