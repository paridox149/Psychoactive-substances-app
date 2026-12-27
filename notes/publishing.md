# Changing it from a chat

The site is kept in two places with the same files: the public one, https://paridox149.github.io/Psychoactive-substances-app/, which GitHub
Pages serves from the `main` branch of `paridox149/Psychoactive-substances-app`, and a Claude artifact with the same title. The
repository is the original; the folders `tools/` and `notes/`, `CLAUDE.md`, `.prettierrc`, `.prettierignore`, `.gitignore` and
`.nojekyll` are only there.

1. Clone the repository. Read only the files the table in NOTES.md names, change those, and leave all others alone.
2. `node tools/check.mjs`: complete and in its place? `node tools/changes.mjs`: what did it do to amounts, warnings and verdicts? Both take
   a second and need nothing but Node.
3. `node tools/run.mjs`, about six minutes, and `node tools/run.mjs full` after a change to the design, the layout or the opening. They
   need a browser: [tools/README.md](../tools/README.md).
4. `node tools/pictures.mjs`, about three minutes: compares pictures of every screen before and after the change, on phone, tablet and
   computer, in both languages, themes and layouts, with the smallest and the largest text. Look at every place it lists; whatever has
   nothing to do with the change is a mistake. `node tools/snap.mjs` and `node tools/tour.mjs` take single pictures.
5. `node tools/version.mjs`, commit, push to `main`. GitHub Pages needs a minute or two. A device that has the guide saved shows the old
   version once more and then offers the new one ([offline.md](offline.md)).
6. Update the artifact with the files that changed. An open artifact page reloads by itself and returns to the same place. Both links stay
   the same and the versions before are kept.
7. Open the public page with `#check` at the end of the address, twice if this browser has been there before: it shows the version's own
   check of the data.

The public page asks search engines not to list it (`robots` in `index.html`). The code is public: no names, notes about people or keys in it.

A verdict, a danger or a risk bar that got milder makes `changes.mjs` end with an error. That is on purpose: only what the owner asked for
and a source supports may do that.

A test that is wrong because the site changed on purpose is changed together with the site. When a mistake slips through all of them, add a
test or a rule in `js/check.js` that would have found it.

A file that does not load is named at the bottom of the screen, except a background; if the guide cannot open at all, the page says so and
shows the emergency numbers.

For a copy that works without internet, in one file: `node tools/single.mjs`.
