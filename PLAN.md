# Plan: what will be built next

Decided on 25 December 2026: every idea below will be built. No more substances are planned. Mark an idea as done here, with its version,
in the same commit that adds it. How the site is organised, its rules and how to change it: [NOTES.md](NOTES.md). Read that first.

Where things stand: version 6.5, tested and live. The copy as a Claude artifact is the same version; only this file and the line in
NOTES.md that points to it are missing there. Sizes: S small, M medium, L large.

## First task: a combined preview of the visual ideas

One page of its own that shows ideas 1 to 5 together, so the owner can judge the look before anything enters the site.

**Built on 25 December 2026; the owner's verdict on each look is still open.** It is a private Claude artifact, "Preview: five visual ideas".
Its source is in `tools/preview`; `node tools/preview.mjs` puts it together from the guide's own files and `node tools/preview-test.mjs`
tests it. The site was not changed, so ideas 1 to 5 below stay open. What it had to do:

- A Claude artifact, separate from the guide's own. Nothing in the live site changes.
- Made for an iPhone first, vertical, never moving sideways; it must also work on a computer.
- In the guide's own look (`css/base.css`, its two fonts, the drawings in `js/drawings.js`) and with its real data (`tools/load.mjs` reads
  all of it), not invented numbers.
- Each idea can be tried by hand, not only watched: drag and zoom the galaxy, change the dose level behind a living background, tap a pair.
- Two or three substances are enough for the living backgrounds and the brain animations.
- With reduced motion, everything stands still and stays readable. No flashing: at most two changes of brightness a second, as in
  `tools/opening.md`.
- Afterwards ask which look to keep or change, then build the ideas one by one.

## Ideas

### Visual

- [ ] 1. **Substance galaxy (L).** All 50 as stars that can be dragged and zoomed; a tap opens the substance. The more alike the effects, the
  closer the stars. Distance comes from the 21 metrics of the dose levels, with the same measure as "Profile similarity" in Compare
  (`js/ui/compare.js`). Say on screen that the ratings are estimates and that near does not mean equally safe. A list does the same for
  keyboard and screen readers.
- [ ] 2. **Living backgrounds (M).** Each group has its own slow motion behind the picture of the substance, for example patterns for
  psychedelics and waves for depressants. It follows the dose level chosen. It stays behind the text, keeps the contrast, stops when it is
  out of view, and is off with Animations off. The shader in `js/intro.js` is a starting point.
- [ ] 3. **Brain animations (L).** What a substance does between two nerve cells, as a short animation with captions in both languages,
  next to the technical name of its mechanism. One animation per kind of mechanism serves several substances. Each needs a source; where
  the mechanism is not known, say so.
- [ ] 4. **Combination map (M).** All 1,540 pairs in one coloured grid that can be zoomed; a tap shows the verdict and the reason. It only
  shows what `comboFor` already says. Colour is never the only sign: use the symbols of Mix as well.
- [ ] 5. **Animated recovery position (S).** A figure that carries out the five steps of `RECOVERY`, one at a time, with pause and step
  buttons. Today it is text only. The drawing must match the steps exactly and be checked against a first-aid source.

### Safety and function

- [ ] 6. **Guided emergency (M).** One large instruction per screen, with yes/no questions such as "Do they wake up?". The call button always
  stays in view, and the full list stays one tap away. Same steps as today, no new medical advice.
- [ ] 7. **Practice mode (M).** Short scenarios that train those steps. Clearly marked as practice, so nobody mistakes it for the real thing.
- [ ] 8. **My medicines (M).** Chosen once from the medicines the guide knows (`data/medicines.js`, plus those among the 50); every page then
  shows their warnings first. Kept on the device only, easy to remove, and mentioned in the note about what is stored.
- [ ] 9. **Smarter search (M).** Today it finds nothing for: ketmine, coccaine, mdna, psylocybin, heroine; ritalin, vicodin, sertraline,
  ssri, antidepressant; alcohol xanax, weed and lsd; overdose, cant wake up, breathing, naloxone, bad trip, half-life. It should forgive typing
  mistakes, open Mix for two names, open Emergency for words of danger, and find the medicines and the parts of a page. Never guess
  silently: show "Did you mean". A name the guide does not cover says so.
- [ ] 10. **Offline app with its own icon (M).** Service worker, manifest and icons, only for the GitHub address. A new version must reach
  readers without them clearing anything. Without internet the emergency part must work fully. The site is 478 KB compressed in 84 files;
  the first load took 3.5 s on simulated slow 4G and 7.2 s on 3G. Safari can erase what a site stored after a week of use without a visit;
  home-screen apps are exempt.
- [ ] 11. **Share button (S).** A link to one substance, mix or comparison, and a preview image for WhatsApp. The link is made only when Share
  is tapped: the address does not change while reading, because what is opened is never recorded.

### Reading and accessibility

- [ ] 12. **Short view (S).** A substance page is 6 to 8 phone screens long. This shows the essentials and folds the rest. Dangers, the
  emergency button and dangerous mixes are never folded.
- [ ] 13. **Read aloud (M).** In both languages, marking the line being read. Uses the device's own voice, nothing is sent anywhere.
- [ ] 14. **Plain words (M).** A tap on a technical term gives a simple explanation, in both languages.
- [ ] 15. **VoiceOver test (S).** The site has never been used with a real screen reader. Write a 5-minute test for the owner to do on an
  iPhone, then fix what it shows.

### Under the hood

- [ ] 16. **Picture comparison (S).** A tool that compares pictures of every screen before and after a change, so that visual mistakes show up
  by themselves.

## Order

1. The combined preview.
2. 10, 9 and 5: they close real gaps. 16 with them, because the rest changes the look.
3. 2, then 4 and 12.
4. 6, 7, 8, 11, 13, 14, 15.
5. 1 and 3, each as a project of its own.

The order may change with what the owner says about the preview.

## Left out on purpose

Dose calculators and timers for taking more. The clinical layer in NOTES.md is a separate plan and has no date.
