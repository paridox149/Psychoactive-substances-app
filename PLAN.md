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
- [x] 8. **My medicines (M).** Done. Chosen once, in Settings or under Mixing, from the 5 groups of medicines the guide knows and the 17
  substances of the guide that are also medicines. Every substance page then shows what the guide says about each of them, under the emergency
  button, the worst first and never folded. A pair without data reads "Unresearched", and a medicine the guide does not have is named as
  missing. Kept on the device only. Mix, Compare and Durations do not use the list.
- [x] 9. **Smarter search (M).** Done in 6.6. Before, it found nothing for: ketmine, coccaine, mdna, psylocybin, heroine; ritalin, vicodin, sertraline,
  ssri, antidepressant; alcohol xanax, weed and lsd; overdose, cant wake up, breathing, naloxone, bad trip, half-life. It forgives typing
  mistakes, opens Mix for two names, opens Emergency for words of danger, and finds the medicines and the parts of a page. It never guesses
  silently: it shows "Did you mean". A name the guide does not cover says so. How it works: "The search" in NOTES.md.
- [x] 10. **Offline app with its own icon (M).** Done in 6.7. How it works, and what to know when files are added or renamed: NOTES.md,
  "Without internet". Not tested on a real iPhone, only in Safari's engine on a computer.
- [x] 11. **Share button (S).** Done. On every substance page, in Mix and in Compare: phones open their own Share menu, computers copy the link. The
  link is made only when Share is tapped, and leaves the address as soon as it is opened, because what is opened is never recorded. WhatsApp
  shows one picture for every link, not one for each substance: what is shared stays between the two people.

### Reading and accessibility

- [x] 12. **Short view (S).** Done. A switch under the emergency button, and in Settings, folds the pictures, charts, pharmacology, metrics and
  sources: on a phone 5 screens instead of 7 (median of all substances). Dangers, the emergency button and dangerous mixes are never folded.
  The full view stays the one a new reader sees. What must stay in sight: [notes/substance.md](notes/substance.md).
- [ ] 13. **Read aloud (M).** In both languages, marking the line being read. Uses the device's own voice, nothing is sent anywhere.
- [x] 14. **Plain words (M).** Done, for 230 terms in both languages and 578 uncommon ordinary words in Portuguese. A tap on one
  gives a simple explanation, also in the trip texts and in Emergency. How it works: [notes/plain-words.md](notes/plain-words.md).
- [ ] 15. **VoiceOver test (S).** The site has never been used with a real screen reader. Write a 5-minute test for the owner to do on an
  iPhone, then fix what it shows.
- [x] 17. **Search field on phones (S).** Done in 6.12: its text is at least 16px on phones and tablets, at every text size. iPhones already
  had this through an older rule in `css/wide.css`; the 14px were measured in Chromium, which that rule leaves out.
- [x] 18. **Larger buttons and tabs on phones (S).** Done in 6.12: at least 44px high on phones and tablets, also with the smallest text
  (`--tap` in `css/base.css`; `tools/lint.mjs` tests it). Left small on purpose: the signs between the names in the web of a mix, which would
  cover each other (the list below it has the same pairs), and links inside the lists of sources.

- [x] 19. **What the trip would look like (L).** A small button under the effects of a dose opens a detailed description of the experience: what
  moves and how, colours, patterns, sound, body, time; a good, a mixed and a bad version, or one for stimulants and depressants. Done for all
  50 substances on 1 January 2027, waits for the combined release. How they are written: [notes/trips.md](notes/trips.md).

### Under the hood

- [x] 16. **Picture comparison (S).** A tool that compares pictures of every screen before and after a change, so that visual mistakes show up
  by themselves. Done on 25 December 2026: `node tools/pictures.mjs`, explained in [tools/README.md](tools/README.md). It is not part
  of the site, so it has no version.

## Order

1. Done: the living backgrounds (2), smarter search (9), use without internet (10), picture comparison (16), the two phone fixes (17, 18), plain
   words (14), the short view (12), my medicines (8), what the trip would look like (19).
2. 6, 7, 11, 13, 15.

The order may change with what the owner says.

## Left out on purpose

Dose calculators and timers for taking more. The clinical layer in NOTES.md is a separate plan and has no date.
