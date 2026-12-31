# Ask the guide

A row under the Emergency button opens a box for questions about the substance on the page. Nothing is written by a machine while reading: the
box finds one of the prepared answers in `data/answers/<id>.js`, or says that there is none. It works without internet; only the links to
the sources and to PubMed need it.

What is shown, in this order (`js/ui/question.js`):

1. Emergency, when the question holds a word of danger. With words about suicide also the crisis line, and then nothing else.
2. The verdict of the mix, when the question names another substance or medicine.
3. The answers that fit, at most four. The first one is open when it fits well enough. An answer with `sos` has the way to Emergency in it.
4. Parts of the page the question asks for, and lines that hold its words.
5. When nothing fits: a sentence that says so, a search on PubMed, and all prepared questions.

Rules:

- What is typed is never stored or put in the address. PubMed gets the words shown on its row, and only on a tap. It reads English, so from the
  Portuguese guide only the name of the substance is sent.
- A slip that was put right is shown ("Read as"). A name that was not understood is named beside a mix.
- "Breathing" alone never leads to the answer about walls that seem to breathe (`ASK_BODY` in `js/ask.js`). "Does it help with …" is a question
  about an effect, every other "help" is a call for help (`helpsWith`). Another substance counts only when its whole name was typed
  (`askNamed`): "É perigoso?" is not ecstasy.
- The answers of a substance are loaded when its box is opened. The browser takes no notice of `<link rel="answers">` in `index.html`; `sw.js`
  does, so they are kept for use without internet, and so do the tools.

## Answers for another substance

1. Read the entry in `data/substances/<id>.js`. Choose 25 to 40 questions people really ask: effects, body, mind, difficult moments,
   dangers, driving, what is sold, afterwards, medicine. A group of `ASK_GROUPS` without a question is not shown; add one when none fits.
2. Search PubMed for each. Write 60 to 110 words with one tier, no dose in figures, no advice on combining, never milder than the page. Where
   the answer describes something that can become an emergency: `sos: true`.
3. Compare every sentence with the abstract of its source a second time. In every set so far this found errors, up to half of the drafts. Before
   writing that no harm is documented, search for the organ itself. What the page itself lacks or gets wrong goes to the owner, not into the page.
4. `data/answers/<id>.js` with its own `names`, and a line in `index.html`, which puts the row on the page. `data/answers/psilocybin.js` is the
   model; the fields are explained at the top of `js/ask.js`.
5. `tools/ask/<id>.txt`: at least 60 questions as people type them, in both languages, some of them not covered. Among them what a
   frightened friend types: collapsed, will not wake up, "não acorda", "desmaiou". Those once opened an answer about sleep.
6. `node tools/ask.mjs`, `node tools/check.mjs`, `node tools/spelling.mjs`. Then `node tools/ask.mjs --ask <id> "…"` for a few questions, also
   about danger, suicide and other substances, and read which lines of the page and which mixes it shows.

When a question leads to the wrong answer, add it to `tools/ask/<id>.txt` first. `node tools/behave.mjs . ask` tests the box.
