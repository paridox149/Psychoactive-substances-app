/* ===== Small things the preview needs beside the guide's own ===== */
const STAGES = {}; // for the tests: STAGES.living.at(2.5) paints that moment
const lerp = (a, b, t) => a + (b - a) * t;
// The colour of the page as the canvas needs it (css/base.css)
const PAINT = { dark: { page: "#0f0b19" }, light: { page: "#f5f3fa" } };
// A square button with an icon, as in the bars of the guide
function Tool({ icon, label, onClick }) {
  return h("button", { type: "button", className: "tool", "aria-label": label, title: label, onClick }, h(Icon, { n: icon }));
}
