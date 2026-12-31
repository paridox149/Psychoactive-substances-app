# The opening: what it is, and what both sides rely on

The site opens with a short psychedelic animation. This is everything it promises; `opening.mjs` tests it, and calls this file the contract.

## Idea

An eye whose iris is made of the geometry people really report seeing under psychedelics: Heinrich Klüver's form constants
(tunnel, spiral, honeycomb lattice, cobweb). The title of the site stands in the dark pupil. Then the pupil dilates, which is what
psychedelics do to an eye, and the site appears through it.

## Files

- `js/intro.js`: one classic script, no dependencies, not minified, commented like the rest of the site. Loaded by index.html as the first
  thing in `<body>`, without defer. It builds its own elements; the page has no markup for it.
- `css/intro.css`: its styles. Loaded in `<head>` with the other stylesheets (so the fonts "Literata" and "Atkinson Hyperlegible Next" are there).

## When it plays

It plays when the page is opened. It does not play, and leaves nothing behind, when any of these holds:
`window.INTRO === false`; the system asks for reduced motion; `<html data-motion="off">` (the reader's own setting, set before the body);
the page was reloaded or returned to with Back/Forward (navigation type `reload` or `back_forward`); `location.hash === "#check"`;
`window.claude.hot.data` holds anything (the site was just updated while open).

## Interface

`window.OPENING` always exists after the script has run:

- `on`: true while it plays, false otherwise.
- `ready()`: the app calls this once it is on the page. The exit starts when `ready()` has been called AND 3200 ms have passed since the first
  drawn frame. Until then the opening simply goes on: it is also the loading screen.
- `skip()`: leaves within 350 ms, whether the app is ready or not. Safe to call twice.
- When it does not play: `{ on: false, ready() {}, skip() {} }`.

`<html>` has the class `is-opening` from the start until the exit BEGINS. The app's own entrance animations wait for that:
`css/intro.css` contains `.is-opening .app *, .is-opening .app *::before, .is-opening .app *::after { animation-play-state: paused !important; }`

The exit: 1000 ms. The dark of the pupil turns transparent and the pupil dilates past the corners, so the site is seen through it.
From the moment the exit begins the overlay has `pointer-events: none`. At the end the element is removed, the worker stopped, the WebGL
context released, listeners removed, `OPENING.on` is false and `window` gets the event `opening:end` (once, also after skip).

## Elements

`#opening` (fixed, covers the screen, z-index 1000, background #0f0b19 at the start) with
- the canvas (aria-hidden),
- `.op-title`: the title, EN "Psychoactive Substance Guide", PT "Guia de Substâncias Psicoativas" (PT when `<html lang>` starts with "pt"), and
  under it `.op-sub`: EN "Harm reduction and educational reference", PT "Referência de redução de danos e educação",
- `button.op-skip`: EN "Skip", PT "Pular",
- `button.op-sos`: EN "Emergency", PT "Emergência". Red like the site's (#ff8a88 on rgba(240,84,84,.14), border rgba(240,84,84,.36)). It sets
  `window.WANT_SOS = true`, sends the event `opening:sos` on `window` and then skips. Someone may open this site in an emergency: both buttons are
  there from the first 300 ms, at least 44 px high, and work before the app has loaded. If the app is not there yet, the loading screen shows
  911, 112 and 192 as links to call (192 first in Portuguese) until the app replaces it with its Emergency panel.

A tap or click anywhere, or any key, skips. The key that skips does nothing else (it does not reach the page), except Tab, which moves focus and does not skip.
The two buttons are real buttons with visible focus; everything else is decoration for a screen reader.

## Safety

- At any fixed point of the screen the brightness may rise and fall at most twice in any second (changes of 0.1 or more in relative
  luminance, WCAG 2.3.1 allows three). No red flashing. Neighbouring bands differ by hue more than by brightness.
- If anything fails (no WebGL, no worker, shader error), the opening still plays in a simpler form made of CSS gradients, or ends. It can never
  keep the site covered: a pure CSS rule hides `#opening` 20 s after it appears, even if the script has crashed.

## Smoothness

- Drawing happens in a worker (OffscreenCanvas, worker made from a blob URL) where that works, because the app is being loaded and mounted on the
  main thread at the same time. If the worker or WebGL in it is not available, a fresh canvas is drawn on the page.
- Text and buttons move only with transform and opacity.
- Drawn at a reduced resolution that adapts to the measured frame time, so a mid-range phone keeps 60 pictures a second.
- The clock starts with the first drawn frame and stands still while the tab is hidden. A long pause between two frames counts as at most 50 ms.

## For tests

`window.INTRO_STEP = true`, set before the script runs: no clock. `OPENING.frame(ms)` draws the picture as it is at that moment on the page's own
canvas (no worker) and sets text and buttons to that moment; `OPENING.frame(ms, exit)` with exit 0..1 draws the exit that far along.
