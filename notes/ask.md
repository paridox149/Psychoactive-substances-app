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
  about an effect, every other "help" is a call for help (`ASK_HELP`).
- An answer: 60 to 110 words, no dose in figures, no advice on combining, never milder than the page. Compare it with the abstracts of its
  sources before it goes in. The fields are explained at the top of `js/ask.js`.

A new substance: `data/answers/<id>.js`, the names of its sources in `data/answers/sources.js`, a line in `index.html`, and its id in `ASK_HAS`
(`js/ask.js`), which puts the row on its page. The files load after the guide has started, before the backgrounds. One file is about 66 KB
(24 KB compressed), so 50 of them need another way of loading: decide that before the second one.

`node tools/ask.mjs` tests the answers and about 130 typed questions; `--ask psilocybin "does it raise blood pressure"` shows how a question is
read. When a question leads to the wrong answer, add it to the cases in that file first. `node tools/behave.mjs . ask` tests the box.
