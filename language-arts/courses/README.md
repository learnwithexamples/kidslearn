# Writing a Language Arts Academy lesson

Four courses (reading, writing, spelling, grammar), each a path of 12 steps for grades 3–6.
One file per lesson: `courses/<course>/lesson-NN.js`, calling `LA.register({...})` once.
The same file drives the lesson page (`lesson.html?c=grammar&n=3`: Tutorial, Examples,
Practice, Assignments tabs) and the six printable assignments (`assignment.html?c=grammar&n=3&s=1…6`,
printed to `assignments/<course>/*.pdf`).

**Read `courses/spelling/lesson-06.js` first** — it is the reference lesson. Then `la-core.js`
for the helpers. Titles, grades and blurbs of every lesson are already in `LA.courses` in
`la-core.js`; your lesson must teach exactly what its catalog entry promises.

**Do not edit `la-core.js`, `la-lesson.js`, `la-assignment.js`, `la.css` or any other shared
file** — other authors are working in parallel. Need a helper? Define it inside your lesson file.

## Shape

```js
(function () {
    'use strict';
    LA.register({
        course: 'grammar', id: 3,
        goals: ['…', …],                                   // 3–5 "In this lesson you will…" bullets
        reminder: '…',                                     // one or two lines printed at the top of every assignment
        tutorial: [ { h: 'Section heading', html: `<p>…</p>` }, … ],   // 5–8 sections
        summary:  [ { topic: 'Topic', points: ['…', …] }, … ],        // 3–4 rows: the "Remember" map
        examples: [ { title, q, passage?, steps: ['…', …], answer: '…' }, … ],  // 5–7 worked examples
        practice: [ { id: 'kebab-id', name: 'Shown to students', level: 1|2|3,
                      directions: 'Printed once above this group on the PDF.',
                      gen(rng) { return item; } }, … ],    // 8–14 generators
        assignment: [ ['kebab-id', 4], … ],                // how many items each generator puts on a sheet
    });
})();
```

### Tutorial (the teaching — make it excellent)
Teach a grade 3–6 child from scratch, in short sentences and kid-friendly words. Use the rule,
*why* it works, a memorable trick or mnemonic, plenty of examples, and the classic mistakes.
Boxes: `<div class="la-key">` key idea, `la-tip`, `la-warn` (common mistake), `la-rule` (the rule
in one line), `la-model` (a model paragraph/letter, serif font). Also `<table>`, `<ul>`, `<ol>`,
`<div class="la-chips"><span>…</span></div>` (word chips), `<div class="la-cols"><div><h4>…</h4>…</div>…</div>`
(side-by-side boxes), and highlight classes `<span class="hl1">` (green) `hl2` (orange) `hl3` (blue) `hl4`
(purple) to colour-code parts of a sentence (subject/predicate, cause/effect, …). End with a
short "putting it together" checklist or strategy section.

### Examples
Solved step by step (the page reveals one step at a time). Cover every main item type of the
practice, easiest first. `passage` (HTML) is optional for reading/writing examples.

### Items (what `gen` returns)
```js
{ q: 'HTML question', ans: <answer>, hint: 'a clue that does NOT give the answer away',
  sol: '1–2 sentences explaining WHY (shown after answering and in the answer key)',
  say: 'optional text read aloud by the 🔊 Listen button (screen only — leave such generators out of `assignment`)' }
// optional: topic: 'apples-oranges' (or an array) — the sheet builder avoids putting two items
// with the same topic on one sheet, across ALL generators. Tag items that share a bank entry.
```
**Every item needs a `hint` and a `sol`.** A hint points to the rule or to where to look
("Look at the letter before the y.", "Reread paragraph 2."). The sol explains the reason,
not only the answer.

A **passage generator** returns a group instead (reading/writing):
```js
{ title: 'The Lost Kite', passage: '<p>…</p><p>…</p>', items: [ item, item, … ] }   // 4–7 items
```
In `assignment`, a passage generator's count is the number of passages. Mark the generator
with `passage: true` too (the debug view uses it). Number paragraphs if questions refer to them:
`<p><span class="pn">1</span> …</p>`.

### Answers (`ans`)
| Call | Use for | Checking |
|---|---|---|
| `LA.mc(rng, correct, [wrong…])` | multiple choice; choices shuffled; 2–3 wrong ones built from real mistakes | click |
| `LA.mc(rng, correct, wrong, {exact:true})` | choices that differ only in punctuation or capitals ("Which sentence is punctuated correctly?") | click |
| `LA.mc(null, correct, allChoicesInOrder, {keepOrder:true})` | fixed choice lists (noun/verb/adjective; True/False/Doesn't say) | click |
| `LA.text('cried')` / `LA.text('their', ['their'])` | one word or short phrase; ignores case and punctuation | typed |
| `LA.text('Monday', ['Monday', 'monday'])` | list every acceptable answer | typed |
| `LA.rewrite('Where is my sock?', [variants…])` | rewrite-the-sentence items where capitals and punctuation matter (exact, ignores extra spaces and curly vs straight quotes) | typed |
| `LA.set(['dog', 'park'])` | "write all the nouns" — any order, comma-separated | typed |
| `LA.seq(['3', '1', '2'])` | an order: "number the events" / "write both forms" | typed |
| `LA.open(sampleHTML, ['checklist item', …], {lines: 6, organizer: html})` | open writing — no single answer: the student compares with a sample and ticks the checklist; the PDF gets `lines` lines and the key shows the sample | self-check |

Choose the kind that makes checking FAIR. If more than a handful of answers would be right, use
`LA.mc` or `LA.open` — never a `LA.text`/`LA.rewrite` that would mark a correct answer wrong.
For `LA.rewrite`, the question must pin the answer down ("Rewrite with correct capitals and end
punctuation", "Combine using **because**, putting the because-part second") and you should list
the variants you'd accept (e.g., with/without the serial comma if the lesson does not teach it).

Organizers for the PDF (e.g. a story map or Venn chart) are HTML tables with class `la-organizer`:
`<table class="la-organizer"><tr><th>Beginning</th><th>Middle</th><th>End</th></tr><tr><td></td><td></td><td></td></tr></table>`.

## Variety and volume — the assignments need LOTS of different items
Each lesson has **6 assignment sheets** of roughly **40–50 answerable items** each (passages count
their questions), and a sheet never repeats an item; later sheets avoid items used on earlier ones.
So a generator that puts 5 items on a sheet needs **at least 30 genuinely different items**
(the validator warns if fewer). Ways to get there:
- **Rule-based** generators (spelling forms, plurals, verb forms, agreement) built from big,
  carefully checked word lists — see the reference lesson.
- **Template sentences × word banks** (e.g. sentence frames with slots for subjects and verbs that
  agree), as long as every combination is natural and correct.
- **Hand-written banks**: write them big (40–80 entries). Use `rng.pick(bank)`.
- Reading: write **12–18 original passages per passage generator** (grade-appropriate length, see
  below), each with 4–7 questions. A reading lesson typically has 2–3 passage generators
  (e.g. fiction / nonfiction / short paragraphs) plus several sentence-level skill drills.

Levels: 1 = warm-up (recognize), 2 = core (apply), 3 = challenge (produce, multi-step, proofread a
paragraph, mixed review). Every level must appear. Aim for ~30% / 45% / 25% of a sheet.

## Content rules
1. **Accuracy first.** Every answer must be truly right and every wrong choice truly wrong. No
   arguable items. Double-check word lists (each word must follow its rule; mark exceptions).
2. **US spelling and US punctuation** (periods/commas inside quotation marks, double quotes).
   Serial comma: teach and require it in grammar, but accept both in items that are not about commas.
   Possessive of names ending in s: accept both James's and James'.
3. **Original content only.** Learn from the source workbooks; do not copy their passages or items.
4. **Kid-appropriate, inclusive, varied** names, places and topics (animals, science, sports,
   history, friendship, family, school, nature, inventions, food, space). Nothing scary or mature.
5. **Unambiguous wording.** Say exactly what to write ("Write the plural.", "Circle the letter.").
   `directions` is printed once above a group on the PDF, so it must make sense for every item.
6. Grade band from the catalog. Passage lengths: grade 3 ≈ 150–250 words, grade 4 ≈ 200–350,
   grade 5–6 ≈ 250–450. Plain HTML only (no external images; emoji are fine sparingly).
7. Inside `q`, use `LA.blank` for a fill-in blank, `<b>`/`<u>`/`<i>` to mark words. Do not use
   `${...}` inside plain (non-template) strings, and escape nothing else — the validator flags
   `undefined`, `NaN`, `${` and `[object Object]` in items.

## Check your work
```sh
node language-arts/tools/validate.mjs grammar 3 --verbose     # structure, 300 runs of every generator, all 6 sheets
node language-arts/tools/build-assignments.mjs grammar 3 --set 1 --no-pdf --preview /some/scratch/dir
```
The second writes PNGs of assignment sheet 1 and its key. **Look at them** and read a sample
of items and answers critically, as a teacher would. Fix everything the validator reports (warnings
too, if you can). Do not build the real PDFs; that is done at the end.
