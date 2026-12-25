# Tools

Tests and helpers for whoever changes the guide. The site does not use anything in this folder.

## Without a browser (only Node 20 or newer)

| Command | What it does |
| --- | --- |
| `node tools/check.mjs` | is every entry complete, in both languages, every file listed and kept for use without internet, the version and the count of substances the same everywhere? |
| `node tools/changes.mjs [commit or folder] [--all]` | what changed in amounts, texts, warnings, all pair verdicts and risk bars, compared with the last commit; an error if anything got milder |
| `node tools/search.mjs` | does the search understand typing mistakes, medicines, two names, words of danger and names the guide lacks? `--ask "words"` shows how it reads something |
| `node tools/new.mjs <id> <group> --after <id>` | starts a new substance |
| `node tools/version.mjs 6.6 "What changed."` | sets the version and its line in the history |
| `node tools/single.mjs [file.html]` | the whole guide as one file that works without internet |

## With a browser

Once: `cd tools && npm install`. Where no Chromium is installed yet, also `npx playwright install chromium`, and for the tests in Safari's
engine and Firefox `npx playwright install webkit firefox`. Where Playwright cannot find the browser, `CHROME=/path/to/chrome` names it, and
`GUIDE_BROWSERS=/path` names the folder with `webkit-…` and `firefox-…`.

| Command | What it does |
| --- | --- |
| `node tools/run.mjs` | the quick round: check, changes, search, sideways, behave, behave2, keys, site, places, offline |
| `node tools/run.mjs full` | also lint, collide, axe, contrast, webkit, firefox, opening |
| `node tools/run.mjs lint,axe` | only the ones named |
| `node tools/snap.mjs`, `node tools/tour.mjs` | pictures in `tools/out`: one state, or a walk through all screens |
| `node tools/icon.mjs` | draws the icons again; only when the icon should look different |

| Test | What it looks at |
| --- | --- |
| sideways | the page never moves sideways: six phone sizes, normal and largest text, a finger really dragged across |
| behave, behave2 | tabs, arrows, panels, search, saved list, Back, compare, mix, pages, text size, emergency, quick taps, reading position |
| keys | keyboard only: every stop in view, with a whole ring, and the focus after actions |
| site | a missing or broken file is named, and one more substance needs one file and one line |
| places | the emergency numbers of each country, for every substance, in both languages |
| offline | everything opens without internet, the emergency part for every substance; a new version arrives by itself, and a failed one does no harm. Uses the small server in `serve.mjs`; groups can be named: `node tools/offline.mjs . without,update` |
| lint, collide | nothing cut off, outside its box or overlapping, on every substance page |
| axe, contrast | accessibility rules (WCAG 2.2 AA) and the contrast of every text |
| webkit, firefox | the same journey in the other two browser engines |
| opening | the opening animation against `opening.md`: timing, skipping, emergency button, failures, flashing |

Each test can run alone and takes another page as its first argument: `node tools/behave.mjs /path/to/site mix,compare`.
A test that was not run, for example because a browser is missing, is listed as not run and does not count as passed.
