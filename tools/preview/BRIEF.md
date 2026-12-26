# How to make a living background

Every one of the 50 substances gets an animation of its own behind its page, with one picture for a low, one for a medium and one for a high dose.
All 50 are done. The table at the end has the idea of 45 of them; LSD, psilocybin, DMT, cocaine and benzodiazepines were made before it.
This is a preview: nothing here is in the live guide.

## What the owner asked for

- Good-looking, vivid, stylish and professional, and it must make sense for the substance.
- Every substance distinct: another one with different colours does not count.
- The three doses clearly different from each other, and true to what people report at that dose.
- Nothing follows or answers the mouse or a finger: the owner found it ugly. There is no input for it in a look.
- The layout of the guide stays exactly as it is. No eyes: the one rare eye in LSD high is the only one.
- Doses, warnings, ratings and sources of the guide are not touched.

## The rules of the team

- One file per substance: `tools/preview/looks/<id>.js`. Change only the files of your own group. If the shared files (`looks.js`, `backdrop.js`,
  `backdrop.css`, `look.mjs`, `preview.mjs`, `preview-test.mjs`) lack something or have a fault, tell the overseer instead of changing them.
- Start from the branch `claude/project-thread-1kgbwv`, work on your own branch, commit after each finished substance and push.
- Do not publish an artifact, do not open a pull request and do not change `main`. The overseer reviews, merges and publishes the one preview.
- Nothing about people, no keys and no model names in the files: the repository is public.

## One file

```js
/* THC. Low: … Medium: … High: … (what the picture shows, and which reported effect it stands for)
   Sources: the guide's text for each dose; … (only what you really opened; say what is a choice of this guide) */
LOOKS.thc = { pace: 1, lift: 0.62, code: `
vec4 low(vec2 p) { … return vec4(colour, cover); }
vec4 mid(vec2 p) { … }
vec4 high(vec2 p) { … }
` };
```

- It is a fragment shader in WebGL 1 (GLSL ES 1.00): loops with a fixed number of rounds, no integer `%`, no arrays filled in place, every number
  with a point. Names of your own functions only have to be unique in your file.
- `p` is the place, y up, in units of about 2.5 cm (`U` pixels), from the middle of the art: the round photo of the substance, at the top right on
  a phone. A phone shows about 4 × 8 units, x from -3.4 to .6 and y from -5.4 to 2.4; a computer 10 × 6, with the middle at the left. `gl_FragCoord.xy/R` is the place on the
  screen from 0 to 1, for pictures that need a horizon or an edge. The middle never moves when the page scrolls, and nothing may depend on scrolling.
- `P` is the time in seconds, and runs for hours: use `mod` or `fract` before a time gets into `rand`, `hash` or a large product.
- `K` is the colour of the substance in the guide, `L` is 1 in the light theme and 0 in the dark one, `G` the colour of the page.
- `cover` is how much of the page the picture hides, 0 to 1. Over 1, up to 2, also asks for evenly bright colours in the light theme.
- `looks.js` has the tools: `rand hash noise fbm rot five dim ink line seg box smin sq TAU`. Read it and two finished looks before you start.
- `pace` slows everything down or speeds it up. `lift` is how light the shadows get in the light theme (.25 keeps more depth, .62 is the default).
- `LOOK_FOOT` limits the brightness and tames saturated red by itself, and blends one dose into the next.

## What makes a good one

1. **Start from the reported effect or the substance itself**, not from an effect of the trade: read `data/substances/<id>.js`, the three texts in
   `doses[].fx`, and look at how the guide draws it (`look.forms`). The high dose follows the guide's text: where that says overdose, the picture
   gets darker, slower, emptier or broken. It is sober and never attractive as a goal, and never gory.
2. **One motif, one kind of movement, one palette**, and all three belong to this substance alone. The three doses are three stages of the same
   idea, but different in form: other shapes, density, speed, depth and colours. Not one picture with a higher number in it.
3. **Large, clear shapes.** On a phone the art shows around the photo, between the cards and at the edges; the text stands on dark or light plates.
   Shapes from .4 to 3 units read well there. Fine noise and plain clouds look like dirt. Avoid a picture that is only `fbm` in two colours.
4. **Depth and material**: light from one side, a bright rim, a soft shadow under what lies in front, a second layer behind that moves slower.
5. **Rich colours**: 3 to 5 clear hues, near `K` but not only `K`. Shadows keep their hue (`dim`), no grey mud. Quiet substances may be quiet in
   movement, but still have beautiful light. In the light theme it has to look intended too, not washed out.
6. **Movement that means something**: rising, sinking, drifting, snapping into line, falling asleep. It has to be visible within two seconds, and must
   never jump, except as a soft fade. No repeat that a person notices.
7. **Smooth edges**: `ink(d, 1./U)` or `fwidth`. No jagged lines, no shimmer in fine patterns.
8. Not allowed: eyes, faces, bodies, corpses, skulls, blood, syringes or people using anything, letters, numbers, logos, flags, religious or
   ceremonial objects and designs of indigenous peoples. Plants, animals, landscapes, light, liquids, minerals and buildings are fine.

## Limits that are tested

- **Flashing**: no spot gets lighter by a tenth of full brightness more than twice in a second, and none turns to a saturated red. The usual causes
  are stripes that pass a spot too fast (slow them down, use fewer or wider ones, or `pace`), sparks, and sine waves with a high number before `P`.
- **Speed**: at most 2.4 times the work of LSD high, measured while no other browser runs. Leave loops with `break` or skip with `continue` where nothing is seen; use few layers of
  `noise`; at most about 40 steps for a ray, and only cheap ones.
- **Flickering lines**: never take `fwidth` (or `line`, which uses it) of something that jumps: an angle from `atan`, `fract`, `floor`, `mod`, a cell number.
  Where it jumps, a thin line comes and goes. Work the width out instead: for an angle it is `1./(length(p)*U)` for one pixel.
- **Jumps**: when a value from `fract`, `floor` or `mod` of the time starts over, the picture has to be the same just before and just after. Let what
  ends fade out first, or let it leave the screen; `step` of a time is nearly always wrong. `check` looks through two minutes of each dose for this.
- **Seams**: `atan` starts over at the left of its middle. A cell number made from an angle needs `mod` with the number of cells before it goes into
  `rand` or `hash`, or the two sides of that line do not match. A cell number that is rounded must fall on whole numbers exactly, not on halves.
- **Glows and shadows** have to reach zero before the place where a `continue` or `break` leaves them out, or they end in a straight or round edge.
- **iPhones**: `pow(x, y)` with x below 0 is not defined and may give black or white spots there. Use `sq(x)` for a square and `pow(max(x, 0.), y)`
  for the rest. `smoothstep` needs two different limits.
- **Squares**: one layer of `noise` cut off by a hard limit looks like squares. Turn the layers against each other with `rot`, or bend the place first.
- **Contrast of the text** is taken care of by `backdrop.css` and the brightness limit. Nothing to do in a look.
- **Reduced motion**: the picture then stands still at whatever moment it is. Every moment has to look finished.

## How to test one

`cd tools && npm install` once. Then, for each substance:

| Command | For |
| --- | --- |
| `node tools/look.mjs sheet thc` | low, medium and high in six moments, dark. Open the picture and look at it, again and again while you work |
| `node tools/look.mjs sheet thc light` | the light theme |
| `node tools/look.mjs sheet thc dark 2` | one dose, ten moments half a second apart: is the movement smooth and does it mean something? |
| `SIZE=1440x900 node tools/look.mjs sheet thc` | a computer screen |
| `node tools/look.mjs page thc` | behind the real page, all doses, both themes |
| `node tools/look.mjs check thc` | compiles, moves, doses differ, no flickering lines, no jumps, no flashing, fast enough (about a minute). `QUICK=1` for a short one |
| `node tools/look.mjs all` | all finished ones side by side: is yours different from every other? |

Each browser takes one processor core, so run at most as many at once as there are cores. The pictures are in `tools/out/looks`.

A substance is done when `check` passes, and when you have looked at all these pictures yourself and would show them to a demanding designer:
the substance can be guessed from its movement and colours, the three doses cannot be mixed up, and no other look resembles it. If one is only
all right, do it again. Expect three to six rounds for each.

## What to hand back

The name of your branch and its last commit, and for each substance one line: what it shows at each dose, its sources, and the last line of `check`.
Say openly what is weak or untested.

## The idea of each look

The idea and its three stages are decided, so that no two look alike. How it is drawn is up to you. If an idea does not work, choose another one
that no other row uses and say so.

### Group 1: psychedelics

| id | Low | Medium | High |
| --- | --- | --- | --- |
| `5meo_dmt` | rings of sound vibrate outward from the middle, soft peach light, hardly any pattern | the outline of a drop of light loses its edge and flows into white gold around it | nearly nothing but light: a bright, endless field where the last grains dissolve. No geometry at any dose |
| `ayahuasca` | two vines twine slowly around each other, brown and ochre, small leaves open | thick scaled serpents glide through each other in waves, turquoise and ochre scales | a jungle of serpents and leaves in many depths, wave after wave, glowing from inside |
| `mescaline` | cut-gem facets that shimmer slightly, gold and rose | Klüver's honeycomb and lattice, jewel colours, breathing | cobweb, tunnel and spiral lattices stacked in depth, crimson, cobalt, emerald, gold |
| `sanpedro` | the ribbed star of a cut cactus column, green at dawn, slowly turning | stars of ribs with large white night flowers opening between them | a mountain landscape under a sky of cactus stars, everything pulsing slowly like one body |
| `cb2` | pearly soap-film discs of light, pink and mint, drifting | glossy sweets-coloured blobs that melt into each other and change shape | the blobs swell and shrink out of proportion, crowd the view, and a heavy pulse runs through them |
| `mal` | a few thin neon threads wake up and tremble | neon star polygons, teal, magenta, amber, folding like a kaleidoscope | too many neon layers over each other, all driving, no free space left |
| `lsa` | dusk: large soft petals of morning glory, violet and blue, hardly moving | trumpet flowers and buds that unroll in spirals, as in a daydream | cold and dark: the vines tighten, flowers close, blue-black with pale edges |
| `ibogaine` | golden rings hum around a root, thin root hairs | a strip of film passes slowly, each frame a small waking-dream landscape | roots fill the night, and one golden heart line runs through them and stumbles |
| `jurema` | woven bark fibres, red and purple, a warm light behind | thorn branches in moonlight with round puffs of mimosa flowers | thorn trees that branch without end, small lights far inside, deep violet |
| `lanmaoa` | a few tiny people walk along the lines of the mushroom's pores | crowds of tiny people march and climb over red caps and yellow pores | swarms on many layers, and the blue bruise of the mushroom spreads over everything |

### Group 2: dissociatives, deliriants and cannabinoids

| id | Low | Medium | High |
| --- | --- | --- | --- |
| `ketamine` | contour lines of a soft landscape float up and down, ice blue | an enormous room of grid lines recedes and bends like rubber | a vast dark space with one far, small light. Very little moves |
| `pcp` | stiff plates of brushed metal slide past each other | plates of wrong size and distance, interference patterns between them | the plates jam and break, violet with hot orange edges |
| `dxm` | round syrup bubbles bounce softly, red and blue-green | everything moves in steps like a robot: cubes that climb plateaus | stairs of cubes without up or down, over an empty space |
| `nitrous` | bubbles rise and ring, thin silver ripples | echo rings from several places cross and repeat in a loop | the rings slow down, colour drains to blue-grey, darkness closes in |
| `salvinorin` | stripes tilt and are all pulled to one side | the world opens like a zipper, like pages of a book | everything is part of a great turning wheel of ribbons |
| `datura` | dry cracked ground, blurred like tired sight, heat above it | pale moonlight with trees, posts and curtains that look real and are not there | feverish glow in the cracks, everything sways and tumbles, dark |
| `diphenhydramine` | heavy fog, dull pink and green | small shadows like insects scurry at the edge and stop when seen | webs and crawling insects over everything, bitter green |
| `thc` | loose curls of smoke, warm green and gold, in no hurry | long stretched ribbons with echoes of a serrated leaf in them | a picture inside the same picture, turning, again and again; the colours go pale |
| `spice` | thin sharp chemical smoke, acid yellow | shards that freeze, wait and move on, never in time | a jagged broken lattice, everything overcharged and cracking |

### Group 3: depressants, empathogens and the inhalant

| id | Low | Medium | High |
| --- | --- | --- | --- |
| `alcohol` | golden bubbles rise through amber | the liquid sloshes in the whole screen, and everything is seen double | the room spins into a dark sea, with pieces missing |
| `clonazepam` | a nervous jagged line runs in at one side and calms into a flat, wide one | very long, slow tides of blue, layer over layer | the waves lie under fog, and strips of them are missing |
| `flunitrazepam` | one thread of blue dye sinks into clear liquid (the dye the maker added as a warning) | clouds of the dye unroll and cover what was clear | opaque midnight blue, hardly any light left |
| `ghb` | nets of sunlight on the floor of clear water | the light nets get brighter, warmer and wilder | sinking: the surface goes away above, and the light goes out within seconds, then slowly returns |
| `zolpidem` | pillows of cloud in moonlight | the pattern of a wallpaper starts to wander by itself | steps, doors and corridors in the dark, walked as if asleep, with parts missing |
| `muscimol` | the red cap with white dots swells and sinks slowly | caps far too big next to caps far too small, changing places | the caps repeat in a spiral like a dream that starts over, dim |
| `mdma` | soft balls of light move towards each other, coral and gold | waves of warm light in one rhythm join them all | the light jitters and doubles in shimmering heat |
| `kanna` | tight succulent leaves loosen one after the other | a flower with very many thin petals opens to pink and gold | the leaves hang low at dusk, heavy and slow |
| `lanca` | confetti and a cold fine spray, bright Carnival colours | streamers stagger and swing, with echo rings through them | the colours drain into frost, and the beat becomes uneven and stops now and then |

### Group 4: opioids

| id | Low | Medium | High |
| --- | --- | --- | --- |
| `morphine` | large poppy petals, thin as paper, lit from behind | the petals fold inward slowly | closed: rows of small lights that breathe ever slower, some stay dark |
| `heroin` | one slow wave of warm embers | the embers sink, catch themselves, and sink again, like nodding off | the glow goes grey-blue and out, almost without movement |
| `fentanyl` | rows of calm breathing curves, one behind the other, with a warm edge | the curves get flatter and further apart | flat lines, blue-grey, and very rarely one small rise |
| `codeine` | amber dunes with fine ripples of wind | restless fine dots run over the dunes, like itching | channels flood unevenly: one stays dry, the next overflows |
| `oxycodone` | sunlight through slats, warm stripes over a wall | thick honey-coloured light runs down between the slats | the slats close one after the other |
| `methadone` | one even, calm layer of colour with a fine grain | each day a new layer is laid on the last, which has not gone | the layers have filled the screen, and an uneven pulse runs through them |
| `tramadol` | two currents side by side, one warm and slow, one bright and quick | bright sparks inside the warm current | branching discharges spread slowly through the dark, always without warning |
| `kratom` | a green leaf from close up, light runs through its veins | the light turns amber and slows down | the leaf is seen two and three times, wobbling |
| `lean` | folds of violet syrup | long threads of it hang and drip very slowly | nearly black violet, thick, with bubbles that got stuck |

### Group 5: stimulants

| id | Low | Medium | High |
| --- | --- | --- | --- |
| `amphetamine` | scattered short strokes turn until all point the same way, blue and orange | fast parallel lanes of beads | the lanes tangle and cross, too many at once |
| `caffeine` | steam over a slow swirl of crema | the spiral of crema turns quickly and evenly | the surface of the cup trembles in standing ripples |
| `crack` | one flare of embers rises and is gone, then waits | steep columns of fire and just as steep drops | ash with glowing cracks, and the flame gets smaller each time |
| `methamphetamine` | crystals of ice grow from the edges, clear and cold | crystals cover everything, with hard glints | splinters sorted into rows over and over again, shadows moving behind them |
| `nicotine` | tangled thin smoke lines straighten out | the smoke rolls into rings and coils | a cold, sickly green whirl |
| `oxi` | patches of rust bloom under a film of oil in rainbow colours | with each rush the rust eats further into the metal | pitted black metal, little left of it |
| `rape_snuff` | a puff of powder bursts and settles into stillness | a strong burst, and bands of earth colours pushed outward by it | a cold dizzy whirl of ash and sweat-like drops |
| `vyvanse` | beads leave a capsule-shaped store in an even stream at sunrise | the sun moves along one long, even arc | a hard noon that does not end, long shadows that do not move on |
