# Plan: what will be built next

Decided on 25 December 2026: every idea below will be built, except those marked as not wanted. No more substances are planned. Mark an idea
as done here, with its version, in the same commit that adds it. How the site is organised, its rules and how to change it:
[NOTES.md](NOTES.md). Read that first.

Where things stand: version 6.9. The copy as a Claude artifact has everything except use without internet and the icon of its own, which
work at the public address only. Sizes: S small, M medium, L large.

## The living backgrounds: how they came about

Several previews were made on 25 and 26 December 2026, none of them in the site. What the owner decided, so that nothing is built twice:

- From the first, a combined preview of ideas 1 to 5: keep only the living backgrounds. The other four ideas are not wanted.
- From the second: the layout of the guide stays as it is, hardly any eyes, clear differences between the doses, closer to real accounts.
- From the third, the guide itself with one canvas behind the page: a background of its own for every substance, no trace of the mouse in
  the art, and a check of every single one by someone who did not draw it. That check found faults three times; all were corrected.
- **Approved on 26 December 2026**, with a few calm eyes for psilocybin. In the site since 6.9. How they work: NOTES.md, "The living
  backgrounds"; how to make one: [tools/backgrounds.md](tools/backgrounds.md).
- A separate preview of a new design for the whole site was **not approved** on the same day: the current design stays.

## Ideas

### Visual

- [x] 2. **Living backgrounds (M).** Done in 6.9, for all 50 substances. A moving background behind the page of a substance, without any
  change to the layout. It has its own picture for each dose level, makes way for the text and keeps its contrast, pauses under a panel, and
  stands still with Animations off or reduced motion. No spot gets lighter more than twice a second, as in `tools/opening.md`, and none
  turns to a saturated red. Not tested on a real iPhone, only in Safari's engine on a computer.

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

- [ ] 19. **Ask the guide (L).** A question box on the page of a substance. It shows answers that were prepared beforehand, each with its sources
  and how well it is supported, and says so when there is none. The box and 39 answers for psilocybin are built and approved by the
  owner on 31 December 2026, together with answers for the other 49 substances. Written so far:
  MDMA (40) and cocaine (38). How it works: [notes/ask.md](notes/ask.md).

### Reading and accessibility

- [ ] 12. **Short view (S).** A substance page is 6 to 8 phone screens long. This shows the essentials and folds the rest. Dangers, the
  emergency button and dangerous mixes are never folded.
- [ ] 13. **Read aloud (M).** In both languages, marking the line being read. Uses the device's own voice, nothing is sent anywhere.
- [ ] 14. **Plain words (M).** A tap on a technical term gives a simple explanation, in both languages.
- [ ] 15. **VoiceOver test (S).** The site has never been used with a real screen reader. Write a 5-minute test for the owner to do on an
  iPhone, then fix what it shows.
- [x] 17. **Search field on phones (S).** Done in 6.12: its text is at least 16px on phones and tablets, at every text size. iPhones already
  had this through an older rule in `css/wide.css`; the 14px were measured in Chromium, which that rule leaves out.
- [x] 18. **Larger buttons and tabs on phones (S).** Done in 6.12: at least 44px high on phones and tablets, also with the smallest text
  (`--tap` in `css/base.css`; `tools/lint.mjs` tests it). Left small on purpose: the signs between the names in the web of a mix, which would
  cover each other (the list below it has the same pairs), and links inside the lists of sources.

### Under the hood

- [x] 16. **Picture comparison (S).** A tool that compares pictures of every screen before and after a change, so that visual mistakes show up
  by themselves. Done on 25 December 2026: `node tools/pictures.mjs`, explained in [tools/README.md](tools/README.md). It is not part
  of the site, so it has no version.

## Order

1. Done: the living backgrounds (2), smarter search (9), use without internet (10), picture comparison (16), the two phone fixes (17, 18).
2. 12, the short view.
3. 6, 7, 8, 11, 13, 14, 15.

The order may change with what the owner says.

## Left out on purpose

Dose calculators and timers for taking more. The clinical layer in NOTES.md is a separate plan and has no date.
