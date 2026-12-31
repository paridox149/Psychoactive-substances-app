# The opening

An eye whose iris is made of the patterns people report under psychedelics (Klüver's form constants). The pupil dilates and the guide
appears through it. It plays when the page is opened, not on reload or Back, and never with reduced motion or with Animations off in
Settings. It covers the loading time: the app calls `OPENING.ready()` once it is on the page. Any tap or key skips it, and its Emergency
button goes straight to the emergency steps, or, while the guide is still arriving, to the numbers 911, 112 and 192 on the loading screen
(`call()` in `js/intro.js`; keep them equal to `CALLS` in `data/emergency.js`). Keep three things when changing it: brightness at any point rises and falls at most twice a
second (people with photosensitive epilepsy), the site is never covered for long if something fails, and nothing but its own files is needed.
`window.INTRO = false`, set before it runs, leaves it out in tests. Everything it promises is written in `tools/opening.md`.
