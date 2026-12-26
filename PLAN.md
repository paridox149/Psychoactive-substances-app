# Plan: what will be built next

Decided on 25 December 2026: every idea below will be built, except those marked as not wanted. No more substances are planned. Mark an idea
as done here, with its version, in the same commit that adds it. How the site is organised, its rules and how to change it:
[NOTES.md](NOTES.md). Read that first.

Where things stand: version 6.8. The copy as a Claude artifact has everything except use without internet and the icon of its own, which work at
the public address only. Sizes: S small, M medium, L large.

## First task: a preview of the living backgrounds

A combined preview of ideas 1 to 5 was built on 25 December 2026. The owner's verdict on the same day: keep only the living backgrounds, with
more style but still professional, and the psychedelic ones more vivid, with changing shapes and eyes for example. The other four ideas are
not wanted.

The second version had only the backgrounds. The owner's verdict, also on 25 December 2026: the layout of the guide must stay as it is, there
were far too many eyes, the dose levels hardly differed, and it should be closer to real accounts of trips.

**The third version is the guide itself with one canvas behind the page**, so nothing moves or changes its size; only the surfaces of the cards
let some of it through. The owner tried it on 25 December 2026 and asked for a background of its own for every substance, for no trace of the
mouse in the art, and for a check of every single one by someone who did not draw it. **All 50 now have one**, each with three separate pictures
for low, medium and high, after the guide's own text for that dose and the studies and reports named at the top of its file in
`tools/preview/looks/`. `tools/preview/BRIEF.md` holds the rules they follow. The preview is a Claude artifact of its own, separate from the
guide's. `node tools/preview.mjs` puts it together from the guide's files and `tools/preview`; `node tools/preview-test.mjs` tests it, and
`node tools/look.mjs` shows and tests one background alone. The site was not changed. The separate check is done: every fault it found
is corrected, and on 26 December 2026 it found nothing more. Still to come: the owner's verdict.

## Ideas

### Visual

- [ ] 2. **Living backgrounds (M).** A moving background behind the page of a substance, without any change to the layout. It has its own
  picture for each dose level, makes way for the text and keeps its contrast, pauses under a panel, and stands still with Animations off or
  reduced motion. No spot gets lighter more than twice a second, as in `tools/opening.md`, and none turns to a saturated red. Built as a
  preview for all 50 substances. Only after the owner's yes does it enter the site.

Not wanted, decided by the owner on 25 December 2026 after seeing them: 1. substance galaxy, 3. brain animations, 4. combination map,
5. animated recovery position. Their code can still be found in pull request 1 (commit b0c67d0).

### Safety and function

- [ ] 6. **Guided emergency (M).** One large instruction per screen, with yes/no questions such as "Do they wake up?". The call button always
  stays in view, and the full list stays one tap away. Same steps as today, no new medical advice.
- [ ] 7. **Practice mode (M).** Short scenarios that train those steps. Clearly marked as practice, so nobody mistakes it for the real thing.
- [ ] 8. **My medicines (M).** Chosen once from the medicines the guide knows (`data/medicines.js`, plus those among the 50); every page then
  shows their warnings first. Kept on the device only, easy to remove, and mentioned in the note about what is stored.
- [x] 9. **Smarter search (M).** Done in 6.6. Before, it found nothing for: ketmine, coccaine, mdna, psylocybin, heroine; ritalin, vicodin, sertraline,
  ssri, antidepressant; alcohol xanax, weed and lsd; overdose, cant wake up, breathing, naloxone, bad trip, half-life. It forgives typing
  mistakes, opens Mix for two names, opens Emergency for words of danger, and finds the medicines and the parts of a page. It never guesses
  silently: it shows "Did you mean". A name the guide does not cover says so. How it works: "The search" in NOTES.md.
- [x] 10. **Offline app with its own icon (M).** Done in 6.7. How it works, and what to know when files are added or renamed: NOTES.md,
  "Without internet". Not tested on a real iPhone, only in Safari's engine on a computer.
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

- [x] 16. **Picture comparison (S).** A tool that compares pictures of every screen before and after a change, so that visual mistakes show up
  by themselves. Done on 25 December 2026: `node tools/pictures.mjs`, explained in [tools/README.md](tools/README.md). It is not part
  of the site, so it has no version.

## Order

1. The preview of the living backgrounds.
2. 10 and 9: they close real gaps. 16 with them, because the rest changes the look.
3. 2, then 12.
4. 6, 7, 8, 11, 13, 14, 15.

The order may change with what the owner says about the preview.

## Left out on purpose

Dose calculators and timers for taking more. The clinical layer in NOTES.md is a separate plan and has no date.
