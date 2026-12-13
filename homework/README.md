# KidsLearn Homework

Printable homework for the tutorial pages that have no built-in worksheets
(grammar, logic, python, history, science, spelling…). Every page gets **five
sheets of exactly 50 questions**, each with an answer key at the end.

```
hw-core.js             engine: item types, answer checking, deterministic sheet builder (browser + Node)
assignment.html        the printable sheet: assignment.html?p=grammar/nouns&s=2
hw-assignment.js       renders a sheet
hw.css                 sheet styles (print and screen)
hw-links.css           the "📝 Homework" box added to tutorial pages
banks/<subject>/<slug>.js   one bank per tutorial page — HW.register({...})
pdf/<subject>/<slug>-homework-N.pdf   the built PDFs (N = 1…5)
tools/validate.mjs     checks banks (structure, answers, variety, 5 sheets × 50)
tools/build.mjs        prints the PDFs with headless Chrome; --check scans them
tools/link-pages.mjs   adds the Homework box with the 5 links to every tutorial page
```

Math and physics pages keep their own worksheets (`<subject>/worksheets/topics/*.js`
on the Challenge Academy engine); `link-pages.mjs` links those too.

## Writing a bank

```js
/* Homework: Nouns — grammar/parts-of-speech/nouns.html */
(function () {
    'use strict';
    HW.register({
        id: 'grammar/nouns',                      // "<subject folder>/<slug>" — the file is banks/grammar/nouns.js
        subject: 'Grammar', icon: '📦', title: 'Nouns',
        page: 'grammar/parts-of-speech/nouns.html',   // the tutorial page, relative to the repo root
        color: '#7048e8',                         // optional accent
        note: 'Optional instructions printed under the sheet header.',
        reminder: 'Optional one-line rule box ("Remember: …").',
        practice: [
            { id: 'find-nouns', name: 'Find the nouns', level: 1,
              directions: 'Write every noun in the sentence.',
              gen(rng) { return { q: '…', ans: HW.set(['dog', 'park']), sol: '…why…' }; } },
            …
        ],
        assignment: [['find-nouns', 8], …],       // [generator id, items per sheet] — counts add up to exactly 50
    });
})();
```

A generator's `gen(rng)` returns `{ q, ans, sol?, topic? }` or, for a reading
passage with several questions, `{ title?, passage, items: [{ q, ans, sol? }, …] }`
(the plan count is then passages, each item counts toward the 50).

### Answers
| helper | use for |
|---|---|
| `HW.text(display, [accepted…], {exact, lines})` | one word or phrase; `exact` when capitals/punctuation matter. A display with `\n` is program output. |
| `HW.rewrite(sentence)` | rewrite the sentence correctly (exact, 2 lines) |
| `HW.set([a, b, c])` / `HW.seq([…])` | several answers in any / a set order |
| `HW.mc(rng, correct, [wrong…], {exact, inline, keepOrder})` | multiple choice (choices are shuffled) |
| `HW.choice2('Yes', ['Yes', 'No'])`, `HW.tf(true)` | two-way choices |
| `HW.open(sampleHtml, [checklist…], {lines, grid})` | writing or code with no single answer; `grid` draws a code box |

Helpers: `HW.c('code')` inline code, `HW.code(src)` a code block, `HW.u()`, `HW.b()`,
`HW.blank`, `HW.cap()`, `HW.an()`, `HW.fromBank(list, make)`, `rng.int/pick/bool/shuffle/sample`.

### Rules
- **Levels.** Use levels 1 (warm-up), 2 (core) and 3 (challenge); roughly 15 / 25 / 10 of the 50.
- **Variety.** Each generator must make at least **twice** as many genuinely
  different items as its five sheets need (`count × 5 × 2`). Build items from
  banks × templates × numbers; never by changing only a name. Items can carry
  `topic: 'key'` so two items on the same fact never share a sheet.
- **One right answer.** Every question has exactly one defensible answer; typed
  answers list every reasonable phrasing in `accept`. Wrong multiple-choice
  options must be really wrong (and never a real word when asking for a misspelling).
- **Determinism.** Use only the `rng` passed in — never `Math.random()`.
- **Sheet text.** `q` is HTML. Code goes in `HW.code()`; keep programs short (≤ 12 lines).
- **Kid-appropriate**, original, and no mention of other courses or school names.
- Every `sol` explains *why* in one short sentence, so the key teaches.

```sh
node homework/tools/validate.mjs grammar/nouns --verbose
node homework/tools/build.mjs grammar/nouns --set 1 --no-pdf --preview /tmp/preview   # PNGs to look at
node homework/tools/build.mjs grammar/nouns                                           # the 5 PDFs
node homework/tools/link-pages.mjs                                                    # add the Homework box to pages
```
