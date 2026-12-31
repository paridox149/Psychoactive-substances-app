/* ===== A link to what is on the page =====
   One substance, one mix or one comparison: https://…/#explore=mdma, #mix=mdma+med_ssri, #compare=mdma+cocaine. What follows the # stays in
   the browser: no server is told it. The link is made only when Share is tapped, holds nothing about the reader, and js/ui/start.js
   takes it out of the address as soon as it has been read, so the address never says what is being looked up.
   The picture and the words a messenger shows with every link are in index.html (og:); the picture is drawn by tools/icon.mjs. */
const SITE = "https://paridox149.github.io/Psychoactive-substances-app/"; // always the public address: a copy of the guide may stand where nobody else can open it
const linkTo = (mode, ids) => SITE + "#" + mode + "=" + ids.join("+");
// What the address asks for, in the form comeBack() takes. null: nothing. false: something that cannot be shown whole. A mix with one
// name unknown must not open without it: it would look safer than it is.
function linked() {
  const m = /^#(explore|mix|compare)=(.*)/.exec(location.hash);
  if (!m) return null;
  const mode = m[1],
    ids = m[2].split(/%2B|%20|\W/i).filter(Boolean),
    n = ids.length,
    [a, b] = ids;
  if (new Set(ids).size < n || !ids.every(mode === "mix" ? entById : byId)) return false;
  if (mode === "explore") return n === 1 && { mode, selId: a };
  if (mode === "mix") return n > 1 && n <= MIX_MAX && { mode, mixIds: ids };
  return n === 2 && { mode, cmp: { a, b, dose: "med", own: true } };
}
// Resolves to whether it worked. The second way is for frames, where the first one is often refused.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {}
  const was = document.activeElement,
    box = document.createElement("textarea");
  box.value = text;
  box.readOnly = true;
  box.style.cssText = "position:fixed;top:0;opacity:0;font-size:16px";
  document.body.append(box);
  box.select();
  let done = false;
  try {
    done = document.execCommand("copy");
  } catch (e) {}
  box.remove();
  if (was) was.focus({ preventScroll: true });
  return done;
}
// Phones and tablets open their own Share menu; a computer copies the link. told(done) runs after copying.
function shareLink(url, text, told) {
  const copy = () => copyText(url).then(told);
  if (navigator.share && matchMedia("(pointer: coarse)").matches)
    navigator.share({ title: text, text, url }).catch(e => e.name === "AbortError" || copy()); // AbortError: the reader closed the menu
  else copy();
}
