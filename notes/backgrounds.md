# The living backgrounds

Behind the page of a substance one canvas (WebGL) draws a moving picture that stands for what people report at the chosen dose: one file per
substance in `js/backgrounds/`, with `low`, `mid` and `high`. `tools/backgrounds.md` says how to make or change one and lists every trap met
so far; `node tools/look.mjs check <id>` tests one alone, `node tools/backdrop.mjs` tests them behind the real page. Keep these when
changing them:

- They take no room. Nothing in `css/backdrop.css` may give anything a size, a margin or a place. They do not follow the mouse or a finger,
  and nothing on the canvas depends on where the page stands: a phone scrolls the page ahead of every script.
- No spot gets lighter by a tenth of full brightness more than twice a second, and none turns to a saturated red (photosensitive epilepsy).
- Every text keeps its contrast. With Animations off or reduced motion they stand still; under a panel, after two minutes without a touch
  and in a hidden tab they rest. A slow device gets a coarser picture by itself.
- The guide never waits for them: their files come last in `index.html`. Without WebGL, or when a file does not arrive, the substance keeps
  the still glow it had before 6.9, without a message. A new substance has that glow until it gets a file of its own and a line there.
- A high dose is never made attractive as a goal. Where the guide's text says overdose, the picture gets darker, slower or emptier.
