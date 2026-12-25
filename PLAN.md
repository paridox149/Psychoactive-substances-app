# Plan: what will be built next

Decided on 25 December 2026: every idea below will be built, except those marked as not wanted. No more substances are planned. Mark an idea
as done here, with its version, in the same commit that adds it. How the site is organised, its rules and how to change it:
[NOTES.md](NOTES.md). Read that first.

Where things stand: version 6.5, tested and live. The copy as a Claude artifact is the same version; only this file and the line in
NOTES.md that points to it are missing there. Sizes: S small, M medium, L large.

## First task: a preview of the living backgrounds

A combined preview of ideas 1 to 5 was built on 25 December 2026. The owner's verdict on the same day: keep only the living backgrounds, with
more style but still professional, and the psychedelic ones more vivid, with changing shapes and eyes for example. The other four ideas are
not wanted.

**The second version, with the backgrounds only, is built; the owner's verdict on it is still open.** It is a private Claude artifact,
separate from the guide's own. Its source is in `tools/preview`; `node tools/preview.mjs` puts it together from the guide's own files and
`node tools/preview-test.mjs` tests it. The site was not changed. It shows LSD, psilocybin and DMT, each with a background of its own, and one
background each for stimulants and depressants.

## Ideas

### Visual

- [ ] 2. **Living backgrounds (M).** Each group has its own motion behind the picture of the substance. It follows the dose level chosen,
  makes way for the text and keeps its contrast, stops when it is out of view, and stands still with Animations off or reduced motion. No
  spot gets lighter more than twice a second, as in `tools/opening.md`. Built as a preview for three groups; six are missing (empathogens,
  cannabinoids, dissociatives, deliriants, inhalants, opioids). Only after the owner's yes does it enter the site.

Not wanted, decided by the owner on 25 December 2026 after seeing them: 1. substance galaxy, 3. brain animations, 4. combination map,
5. animated recovery position. Their code can still be found in pull request 1 (commit b0c67d0).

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
