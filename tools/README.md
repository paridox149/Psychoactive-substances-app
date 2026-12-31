# Tools

Tests and helpers for whoever changes the guide. The site does not use anything in this folder.

## Without a browser (only Node 20 or newer)

| Command | What it does |
| --- | --- |
| `node tools/check.mjs` | is every entry complete, in both languages, every file listed and kept for use without internet, the version and the count of substances the same everywhere? |
| `node tools/changes.mjs [commit or folder] [--all]` | what changed in amounts, texts, warnings, all pair verdicts and risk bars, compared with the last commit; an error if anything got milder |
| `node tools/combos.mjs` | does the combination checker ever call a pair low risk without a source, or give a verdict milder than one of its own rules? |
| `node tools/search.mjs` | does the search understand typing mistakes, medicines, two names, words of danger and names the guide lacks? `--ask "words"` shows how it reads something |
| `node tools/code.mjs` | mistakes in the code: a name no file defines, a function defined in two files, a key written twice (ESLint) |
| `node tools/spelling.mjs` | spelling of every text in both languages (CSpell); right words the dictionaries lack are in `spelling.txt` |
| `node tools/sources.mjs` | was a study the guide cites withdrawn or corrected? Compares with the Retraction Watch list; needs internet |
| `node tools/tripsit.mjs` | is a verdict milder than TripSit's? A second opinion that changes nothing; needs internet |
| `node tools/terms.mjs` | is every technical term explained in both languages and found where it should be? `--where <id> [pt]` shows every text in which it is found |
| `node tools/new.mjs <id> <group> --after <id>` | starts a new substance |
| `node tools/version.mjs 6.6 "What changed."` | sets the version and its line in the history |
| `node tools/single.mjs [file.html]` | the whole guide as one file that works without internet |

`code` and `spelling` need `cd tools && npm install` once. Without it they are listed as not run.

## By themselves on GitHub

| File | When | What |
| --- | --- | --- |
| `.github/workflows/checks.yml` | every pull request and every change of `main` | every test in the two tables except sources and tripsit: `changes` against the state before, and the browser tests in groups side by side |
| `.github/workflows/outside.yml` | Mondays, and by hand under Actions | sources, tripsit, and dead links with [Lychee](https://github.com/lycheeverse/lychee) |

A red `changes` in the first one means that a verdict, a danger or a risk bar got milder. That is allowed only when the owner asked for it and
a source supports it: the pull request then says so, and the mark stays red. It is never worked around. A test that could not run on GitHub
counts as failed there. `opening` and `offline` measure milliseconds, so there they get one second try; a real mistake fails twice.
Skipping the opening may also take 600 ms longer there; on a computer the strict limit holds.
GitHub's machines have no graphics card. The living backgrounds move there only in `backdrop`, `opening` and `webkit`, Firefox has no WebGL at
all, and the other tests see the still glow. The full round on a computer sees everything move.

A red mark on the second one says that something outside changed, not that the guide broke. Read what it names; a source or a verdict is
only changed when the owner asks for it. What Lychee does not see:
a page that turns programs away ("403", "429") or is too slow counts as alive, a DOI is only looked up in the registry, and the links to
fda.gov are left out, because that site answers programs with "404". Open those by hand now and then.
GitHub stops the Monday run when nothing in the repository has changed for 60 days; it can be switched on again under Actions.

## With a browser

Once: `cd tools && npm install`. Where no Chromium is installed yet, also `npx playwright install chromium`, and for the tests in Safari's
engine and Firefox `npx playwright install webkit firefox`. Where Playwright cannot find the browser, `CHROME=/path/to/chrome` names it, and
`GUIDE_BROWSERS=/path` names the folder with `webkit-…` and `firefox-…`.

| Command | What it does |
| --- | --- |
| `node tools/run.mjs` | the quick round: check, changes, search, terms, code, spelling, sideways, behave, behave2, keys, plain, short, meds, share, read, site, places, offline |
| `node tools/run.mjs full` | also lint, collide, axe, contrast, backdrop, webkit, firefox, opening |
| `node tools/run.mjs outside` | sources and tripsit |
| `node tools/run.mjs lint,axe` | only the ones named |
| `node tools/pictures.mjs` | compares pictures of every screen before and after a change: [below](#comparing-pictures) |
| `node tools/snap.mjs`, `node tools/tour.mjs` | pictures in `tools/out`: one state, or a walk through all screens |
| `node tools/look.mjs sheet\|page\|check\|all <substance>` | shows and tests one living background alone while it is being made: movement, flickering lines, jumps, flashing, speed; [backgrounds.md](backgrounds.md) says how to make one |
| `node tools/icon.mjs` | draws the icons again; only when the icon should look different |

| Test | What it looks at |
| --- | --- |
| sideways | the page never moves sideways: six phone sizes, normal and largest text, a finger really dragged across |
| behave, behave2 | tabs, arrows, panels, search, saved list, Back, compare, mix, pages, text size, emergency, quick taps, reading position |
| keys | keyboard only: every stop in view, with a whole ring, and the focus after actions |
| plain | a tap on a technical term opens its explanation beside it, inside the screen, and what closes it; every term of two whole pages |
| short | the short view keeps every danger of every substance in sight, in both languages, and what it folds opens and says the same as the full view |
| meds | every substance page begins with the verdict on each of the reader's medicines, the same as in Mix, the worst first; choosing, removing, undoing, and what is stored |
| share | a shared link opens the same substance, mix or comparison; one that is not whole is refused; the address stays clean, nothing is stored, nobody is said to have taken it; copying where there is no Share menu |
| read | "Read aloud" says every number and every warning of every page, in both languages; the mark is on the words spoken and in sight; only a voice of the device itself is used; what pauses and ends it. The voice is a stand-in: how a real one sounds has to be heard on a device |
| site | a missing or broken file is named, and one more substance needs one file and one line |
| places | the emergency numbers of each country, for every substance, in both languages |
| offline | everything opens without internet, the emergency part for every substance; a new version arrives by itself, and a failed one does no harm. Uses the small server in `serve.mjs`; groups can be named: `node tools/offline.mjs . without,update` |
| lint, collide | nothing cut off, outside its box or overlapping, on every substance page; lint also: no button on a phone too low for a finger |
| axe, contrast | accessibility rules (WCAG 2.2 AA) and the contrast of every text |
| backdrop | the living backgrounds behind the real page: every element where it is without them, the art unmoved by scrolling, standing still, flashing, contrast over the real pixels, touch and keyboard, a file that never arrives. Two substances, about six minutes; the top of the file says how to choose others |
| webkit, firefox | the same journey in the other two browser engines |
| opening | the opening animation against `opening.md`: timing, skipping, emergency button, failures, flashing |

Each test can run alone and takes another page as its first argument: `node tools/behave.mjs /path/to/site mix,compare`.
A test that was not run, for example because a browser is missing, is listed as not run and does not count as passed.

## Comparing pictures

`node tools/pictures.mjs` opens the guide before and after a change side by side, takes both through the same steps and compares about
1,700 pictures in two to three minutes: every screen, scrolled to its end, in nine views (phone, tablet, computer; both languages, themes
and layouts; smallest and largest text), and the pages of all substances in both languages. Without a change of any file it stops at once.

| Command | What it compares |
| --- | --- |
| `node tools/pictures.mjs` | this copy with the place where its branch left `main`; on `main`, with the last commit |
| `node tools/pictures.mjs b6ec827` | this copy with that commit, branch or folder |
| `node tools/pictures.mjs main ../other-copy` | any two versions |
| `... --views phone-en,computer --screens panels,heroin` | only a part, in seconds: good while working. The names are in `pictures.mjs` and `screens.mjs` |
| `... --out mine` | into `tools/out/mine`, when two comparisons run at the same time |

It ends with 0 if nothing differs, 1 if something does, 2 if a screen no longer opens or the page reports an error. A difference is not a
mistake yet: what was meant to change differs too. Read the list of places first. A place that has nothing to do with the change is the
mistake to look for. Each picture in `tools/out/pictures` shows before, after, and the changes in pink; `report.html` holds them in one
file that can be sent.

- What a change only pushed further down is not reported again. The list says how many pixels were added or removed, and between which texts.
- Only Chromium, and with reduced motion: movement, the opening and Safari's own mistakes are not seen. In content that was pushed up or
  down, an element that moved by a single pixel is not seen either.
- A new screen or state belongs in `screens.mjs`. `tour.mjs` takes its pictures from the same list.
- `node tools/pictures-test.mjs` tests the comparison itself with planted mistakes (a minute), `node tools/pictures-test.mjs same` with two
  equal copies, where not one picture may differ (three minutes). Both only after a change to these tools.
