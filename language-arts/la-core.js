/* Language Arts Academy — shared core.
 *
 * Runs in the browser (hub, course, lesson and assignment pages) and in Node
 * (tools/validate.mjs and tools/build-assignments.mjs), so nothing here may touch
 * the DOM.  Lesson files call LA.register({...}); see courses/README.md.
 */
(function (root) {
    'use strict';

    const LA = { lessons: {} };

    // ── Catalog ──────────────────────────────────────────────────────────
    // The hub and course pages need titles without loading every lesson file.
    LA.courses = {
        reading: {
            icon: '📖', title: 'Reading Comprehension', color: '#2b8a3e', soft: '#ebfbee',
            blurb: 'Read like a detective: find the main idea, make inferences, use context clues, and back every answer with evidence from the text.',
            lessons: [
                { slug: 'active-reading', icon: '🔍', grade: '3–4', title: 'Be an Active Reader: Preview, Predict, Question', blurb: 'Use titles, headings and pictures to predict, ask 5W+H questions, and look back in the text for answers.' },
                { slug: 'main-idea', icon: '🎯', grade: '3–5', title: 'Main Idea & Supporting Details', blurb: 'Tell what a paragraph is mostly about — not too narrow, not too broad — and which details prove it.' },
                { slug: 'context-clues', icon: '🧩', grade: '3–6', title: 'Word Detective: Context Clues & Word Parts', blurb: 'Work out new words from clues nearby and from prefixes, suffixes and roots.' },
                { slug: 'sequence', icon: '🔢', grade: '3–4', title: 'Sequence & Signal Words', blurb: 'Put events and steps in order using time-order signal words — even when the story jumps around.' },
                { slug: 'cause-effect', icon: '💥', grade: '3–5', title: 'Cause & Effect', blurb: 'Find why something happened and what happened because of it, including cause-and-effect chains.' },
                { slug: 'compare-contrast', icon: '⚖️', grade: '4–6', title: 'Compare & Contrast', blurb: 'Find how two things, characters or passages are alike and how they are different.' },
                { slug: 'inference', icon: '🕵️', grade: '3–6', title: 'Inferences & Drawing Conclusions', blurb: 'Clues in the text + what you already know = a smart inference. Always show your clue.' },
                { slug: 'story-elements', icon: '🎭', grade: '3–5', title: 'Story Elements: Character, Setting & Plot', blurb: 'Character traits and feelings, setting, and the plot from problem to solution.' },
                { slug: 'summarize-theme', icon: '🌟', grade: '4–6', title: 'Summarizing & Theme', blurb: 'Retell only the most important ideas, then state the lesson a story teaches as a full sentence.' },
                { slug: 'purpose-fact-opinion', icon: '🥧', grade: '3–6', title: "Author's Purpose, Fact & Opinion", blurb: 'Persuade, inform or entertain? And which statements can be proved?' },
                { slug: 'figurative-language', icon: '🌈', grade: '4–6', title: 'Figurative Language', blurb: 'Similes, metaphors, idioms, personification and hyperbole — and what they really mean.' },
                { slug: 'point-of-view', icon: '👁️', grade: '5–6', title: 'Point of View & Putting It All Together', blurb: 'First or third person, the author\u2019s attitude, and a mixed test-style review of every skill.' },
            ],
        },
        writing: {
            icon: '✏️', title: 'Writing', color: '#d9480f', soft: '#fff4e6',
            blurb: 'Build strong sentences, organized paragraphs and complete pieces — stories, descriptions, reports, opinions and letters.',
            lessons: [
                { slug: 'complete-sentences', icon: '🧱', grade: '3–4', title: 'Complete Sentences: Fragments & Run-ons', blurb: 'Every sentence needs a subject, a predicate and a complete thought. Find and fix fragments and run-ons.' },
                { slug: 'combining-sentences', icon: '🔗', grade: '3–5', title: 'Combine & Stretch Sentences', blurb: 'Join choppy sentences with and, but, so, because, when — and stretch bare sentences with details.' },
                { slug: 'sentence-variety', icon: '🎢', grade: '4–6', title: 'Sentence Variety & Saying It Clearly', blurb: 'Vary how sentences begin and how long they are, flip clauses with the right comma, and cut extra words.' },
                { slug: 'word-choice', icon: '💎', grade: '3–6', title: 'Word Choice & Sensory Details', blurb: 'Vivid verbs, precise nouns, fresh adjectives and the five senses — show, don\u2019t tell.' },
                { slug: 'paragraphs', icon: '🍔', grade: '3–4', title: 'Build a Paragraph', blurb: 'A topic sentence, at least three supporting sentences, and a closing sentence that says it a new way.' },
                { slug: 'order-transitions', icon: '🌉', grade: '3–5', title: 'Stay on Topic & Put It in Order', blurb: 'Cut sentences that don\u2019t belong, order details by time, space or importance, and link them with transitions.' },
                { slug: 'writing-process', icon: '🔄', grade: '3–6', title: 'The Writing Process & Editing Marks', blurb: 'Prewrite, draft, revise, proofread, publish — with ARMS, CUPS and proofreading marks.' },
                { slug: 'descriptive', icon: '🎨', grade: '3–5', title: 'Descriptive Writing', blurb: 'Describe a person, place or thing with sensory details, figurative language and spatial order.' },
                { slug: 'narrative', icon: '📚', grade: '3–6', title: 'Narrative Writing: Stories & Personal Narratives', blurb: 'Hook the reader, build a problem, write dialogue correctly, and end with a satisfying solution.' },
                { slug: 'informative', icon: '🔬', grade: '3–6', title: 'Explain & Inform: How-to, Reports & Summaries', blurb: 'Clear ordered steps, fact paragraphs, and summaries in your own words.' },
                { slug: 'compare-cause', icon: '🪞', grade: '4–6', title: 'Compare & Contrast, Cause & Effect', blurb: 'Venn diagrams, whole-to-whole vs. part-to-part, and the signal words that link ideas.' },
                { slug: 'opinion-letters', icon: '📣', grade: '3–6', title: 'Opinion, Persuasion & Letters', blurb: 'State an opinion, back it with reasons and facts, end with a call to action — and format friendly and business letters.' },
            ],
        },
        spelling: {
            icon: '🔤', title: 'Spelling', color: '#1971c2', soft: '#e7f5ff',
            blurb: 'Learn the patterns and rules behind English spelling — and the tricky words that break them.',
            lessons: [
                { slug: 'long-vowels', icon: '🅰️', grade: '3', title: 'Long Vowels: Silent e & Vowel Teams', blurb: 'a_e, ai/ay, ee/ea, igh/y/ie, oa/ow/oe, ue/ew — and where in a word each one goes.' },
                { slug: 'r-controlled', icon: '🦜', grade: '3', title: 'R-Controlled Vowels & Diphthongs', blurb: 'ar, or/ore/oar, er/ir/ur, air/are/ear — plus oi/oy and ou/ow.' },
                { slug: 'consonant-choices', icon: '🧷', grade: '3', title: 'Consonant Choices: ck/k, tch/ch, dge/ge', blurb: 'Listen to the sound just before the ending to choose the right letters.' },
                { slug: 'silent-ie-ei', icon: '🤫', grade: '3–4', title: 'Silent Letters & ie/ei', blurb: 'kn, wr, gn, mb, silent t and h — and i before e except after c.' },
                { slug: 'plurals', icon: '👥', grade: '3–4', title: 'Plurals', blurb: '-s, -es, -ies, -ves, -o words, and the irregular plurals you just have to know.' },
                { slug: 'ed-ing', icon: '🏃', grade: '3–5', title: 'Adding -ed and -ing', blurb: 'Double the consonant, drop the e, or change y to i — and listen for stress in longer words.' },
                { slug: 'compounds-contractions', icon: '🧩', grade: '3–4', title: 'Compound Words, Contractions & Possessives', blurb: 'Join words whole, and put the apostrophe exactly where it belongs.' },
                { slug: 'prefixes', icon: '🚪', grade: '4', title: 'Prefixes', blurb: 'un-, re-, dis-, mis-, pre-, in-/im-/il-/ir- — the base word never changes.' },
                { slug: 'consonant-suffixes', icon: '🔧', grade: '4', title: 'Suffixes: -ful, -less, -ness, -ly, -ment, -er, -est', blurb: 'Keep the e, change y to i, and remember -ful has only one l.' },
                { slug: 'homophones', icon: '👂', grade: '4–5', title: 'Homophones & Confused Words', blurb: 'their/there/they\u2019re, its/it\u2019s, your/you\u2019re and many more — spell by meaning.' },
                { slug: 'tricky-endings', icon: '🎩', grade: '5–6', title: 'Tricky Endings: -tion/-sion/-cian, -ous, -able/-ible', blurb: 'Use the base word to choose the ending.' },
                { slug: 'schwa-roots', icon: '🌳', grade: '5–6', title: 'Schwa, Greek & Latin Roots, and Tricky Words', blurb: 'Spell unclear vowels through related words, build words from roots, and master the most-misspelled list.' },
            ],
        },
        grammar: {
            icon: '📐', title: 'Grammar & Punctuation', color: '#7048e8', soft: '#f3f0ff',
            blurb: 'Parts of speech, sentence building, usage and punctuation — the rules that make writing clear.',
            lessons: [
                { slug: 'sentence-types', icon: '💬', grade: '3', title: 'Sentences & the Four Types', blurb: 'Statements, questions, commands and exclamations — and the right end mark for each.' },
                { slug: 'subjects-predicates', icon: '🧱', grade: '3–4', title: 'Subjects, Predicates & Fragments', blurb: 'Find who or what and what it does; fix fragments; join compound subjects and predicates.' },
                { slug: 'nouns', icon: '🏷️', grade: '3', title: 'Nouns: Common, Proper & Plural', blurb: 'Naming words, when to capitalize them, and regular and irregular plurals.' },
                { slug: 'possessives-contractions', icon: '🔑', grade: '3–4', title: 'Possessives & Contractions', blurb: 'Put the apostrophe in the right place for owners and for missing letters.' },
                { slug: 'pronouns', icon: '🙋', grade: '3–5', title: 'Pronouns', blurb: 'Subject, object, possessive and reflexive pronouns — and making them agree.' },
                { slug: 'verbs-agreement', icon: '⚡', grade: '3–4', title: 'Verbs & Subject–Verb Agreement', blurb: 'Action, linking and helping verbs, simple tenses, and verbs that agree with their subjects.' },
                { slug: 'irregular-perfect', icon: '⏰', grade: '4–6', title: 'Irregular Verbs & Perfect Tenses', blurb: 'Past and past-participle forms, has/have/had + participle, lie/lay and sit/set.' },
                { slug: 'adjectives', icon: '🎨', grade: '3–5', title: 'Adjectives, Articles & Comparing', blurb: 'What kind, how many, which one; a or an; -er/-est, more/most and irregular comparisons.' },
                { slug: 'adverbs-prepositions', icon: '🧭', grade: '4–5', title: 'Adverbs, Negatives & Prepositions', blurb: 'Adjective or adverb? good or well? No double negatives, and prepositional phrases.' },
                { slug: 'compound-complex', icon: '🔗', grade: '4–6', title: 'Conjunctions: Compound & Complex Sentences', blurb: 'FANBOYS, subordinating conjunctions, and fixing run-ons and comma splices.' },
                { slug: 'capitals-commas', icon: '🔠', grade: '3–6', title: 'Capitalization, Commas & Titles', blurb: 'Proper nouns and titles; commas in series, dates, addresses, introductions and direct address.' },
                { slug: 'dialogue-usage', icon: '✒️', grade: '4–6', title: 'Dialogue, Colons, Semicolons & Confused Words', blurb: 'Punctuate quotations, use colons and semicolons, and choose between look-alike words.' },
            ],
        },
    };
    LA.courseIds = Object.keys(LA.courses);
    LA.course = c => LA.courses[c] || null;
    LA.info = (c, n) => {
        const C = LA.courses[c];
        if (!C) return null;
        const L = C.lessons[Number(n) - 1];
        return L ? { course: c, id: Number(n), ...L } : null;
    };
    LA.pad2 = n => String(n).padStart(2, '0');
    LA.key = (c, n) => `${c}-${LA.pad2(n)}`;
    LA.lessonFile = (c, n) => `courses/${c}/lesson-${LA.pad2(n)}.js`;
    LA.pdfFile = (c, n, set = 1) => `assignments/${c}/${c}-${LA.pad2(n)}-${LA.info(c, n).slug}-assignment-${set}.pdf`;
    LA.ASSIGNMENT_SETS = 6;
    LA.levelNames = { 1: 'Part A — Warm-up', 2: 'Part B — Core practice', 3: 'Part C — Challenge' };

    LA.register = function (lesson) {
        if (!lesson.course || !lesson.id) throw new Error('LA.register: a lesson needs course and id');
        LA.lessons[LA.key(lesson.course, lesson.id)] = lesson;
        if (typeof LA.onregister === 'function') LA.onregister(lesson);
    };
    LA.get = (c, n) => LA.lessons[LA.key(c, n)];

    // ── Seeded random numbers (mulberry32) ───────────────────────────────
    LA.rng = function (seed) {
        let a = seed >>> 0;
        const next = () => {
            a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        const r = {
            next,
            int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
            pick: arr => arr[Math.floor(next() * arr.length)],
            bool: (p = 0.5) => next() < p,
            shuffle(arr) {
                const s = arr.slice();
                for (let i = s.length - 1; i > 0; i--) {
                    const j = Math.floor(next() * (i + 1));
                    [s[i], s[j]] = [s[j], s[i]];
                }
                return s;
            },
            sample: (arr, k) => r.shuffle(arr).slice(0, k),
        };
        return r;
    };

    // ── Text helpers ─────────────────────────────────────────────────────
    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    LA.esc = esc;
    /** Straighten curly quotes, unify dashes, collapse spaces. */
    const tidy = s => String(s == null ? '' : s)
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
        .replace(/[‘’ʼ`´]/g, "'").replace(/[“”]/g, '"')
        .replace(/[–—]/g, '-').replace(/…/g, '...')
        .replace(/\s+/g, ' ').trim();
    /** Loose comparison: no case, no punctuation, single spaces (for single words and short phrases). */
    const loose = s => tidy(s).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/'/g, "'").replace(/\s+/g, ' ').trim();
    /** Exact comparison: case and punctuation count, but spacing and quote shapes do not. */
    const exact = s => tidy(s).replace(/\s+([,.;:!?])/g, '$1');
    LA.tidy = tidy; LA.loose = loose; LA.exact = exact;
    /** Capitalize the first letter. */
    LA.cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    /** "a" or "an" before a word (good enough for school words). */
    LA.an = w => (/^(hour|honest|honor|heir)/i.test(w) ? 'an' : /^(uni|use|eu|one|once|ewe)/i.test(w) ? 'a' : /^[aeiou]/i.test(w) ? 'an' : 'a');
    /** Underline / bold helpers for questions (work on screen and in print). */
    LA.u = s => `<u>${s}</u>`;
    LA.b = s => `<b>${s}</b>`;
    LA.blank = '<span class="la-blank">________</span>';

    // ── Answers ──────────────────────────────────────────────────────────
    // Every item carries one of these.  It knows how to show itself in an answer
    // key and how to check what a student typed.

    /**
     * A typed answer.  `display` is what the key shows; `accept` lists every answer
     * that counts (defaults to [display]).  opts.exact: case and punctuation count
     * (for "rewrite the sentence correctly" items); otherwise comparison ignores
     * case and punctuation.  opts.lines: writing lines in the PDF (default 1).
     */
    LA.text = (display, accept, opts = {}) => {
        const list = (accept && accept.length ? accept : [display]).map(String);
        const norm = opts.exact ? exact : loose;
        return { kind: 'text', exact: !!opts.exact, accept: list.map(norm), html: esc(display), canon: norm(list[0]), lines: opts.lines || (opts.exact ? 2 : 1), wide: !!opts.exact || !!opts.wide };
    };
    /** Rewrite-the-sentence answer: exact comparison, two writing lines. */
    LA.rewrite = (display, accept, opts = {}) => LA.text(display, accept, { exact: true, lines: 2, ...opts });
    /** Several words in any order, e.g. "Write the three nouns": LA.set(['dog','park','ball']). */
    LA.set = (items, opts = {}) => ({
        kind: 'set', items: items.map(loose), html: esc(items.join(', ')), canon: items.map(loose).sort().join('|'),
        lines: opts.lines || 1, wide: true, ordered: !!opts.ordered,
    });
    /** Words or letters in a set order, e.g. a sequence "3, 1, 4, 2". */
    LA.seq = (items, opts = {}) => ({ ...LA.set(items, opts), kind: 'seq', ordered: true, canon: items.map(loose).join('|') });
    /**
     * Multiple choice. `correct` and `wrong` are HTML strings.  Shuffled with the
     * item's rng unless opts.keepOrder (then pass the full list as `wrong`).
     * opts.exact: choices may differ only in punctuation or capitals ("Which is punctuated correctly?").
     */
    LA.mc = (rng, correct, wrong, opts = {}) => {
        let choices;
        if (opts.keepOrder) choices = wrong.slice();
        else {
            const uniq = [...new Set(wrong.filter(w => w !== correct))];
            if (uniq.length < 1) throw new Error(`LA.mc: needs at least one wrong choice (correct: ${correct})`);
            choices = rng.shuffle([correct, ...uniq]);
        }
        const index = choices.indexOf(correct);
        if (index < 0) throw new Error(`LA.mc: correct answer "${correct}" is not among the choices`);
        const letter = 'ABCDEFGH'[index];
        return { kind: 'mc', choices, index, html: `(${letter}) ${correct}`, canon: correct, exact: !!opts.exact, inline: !!opts.inline || choices.every(c => tidy(c).length <= 18) };
    };
    /** Yes/No, True/False and similar two-way choices, kept in the given order. */
    LA.choice2 = (correct, options) => LA.mc(null, correct, options, { keepOrder: true, inline: true });
    /**
     * Open-ended writing: no single right answer.  `sample` is a model answer (HTML);
     * `checklist` lists what a good answer has.  Online the student compares their
     * answer with the sample and ticks the checklist; in the PDF it gets `lines` lines.
     */
    LA.open = (sample, checklist = [], opts = {}) => ({
        kind: 'open', html: sample, checklist, canon: tidy(sample).slice(0, 80), lines: opts.lines == null ? 4 : opts.lines, wide: true,
        organizer: opts.organizer || null,
    });

    /** Is `input` right?  `input` is a string, or a choice index for 'mc'. 'open' is never auto-checked. */
    LA.check = function (ans, input) {
        switch (ans.kind) {
            case 'text': return ans.accept.includes(ans.exact ? exact(input) : loose(input));
            case 'set':
            case 'seq': {
                // "and" separates items too, unless an expected item contains it ("Mia and I").
                const andInItems = ans.items.some(x => /\band\b/.test(x));
                let got = String(input).split(andInItems ? /[,;\n]/ : /[,;\n]|\band\b/).map(loose).filter(Boolean);
                // Single letters or digits may be typed without commas: "BDAC", "B D A C", "3 1 4 2".
                if (got.length === 1 && ans.items.every(x => x.length === 1)) got = got[0].replace(/\s+/g, '').split('');
                else if (got.length < ans.items.length && ans.items.every(x => /^\w+$/.test(x))) got = got.flatMap(g => g.split(' '));
                if (ans.kind === 'seq') return got.join('|') === ans.items.join('|');
                return got.length === ans.items.length && got.slice().sort().join('|') === ans.items.slice().sort().join('|');
            }
            case 'mc': return Number(input) === ans.index;
        }
        return false;
    };

    /**
     * A friendlier "not quite" message for typed answers: catches the near misses
     * students make (right words but wrong capitals or punctuation, one letter off).
     */
    LA.nearMiss = function (ans, input) {
        if (ans.kind !== 'text') return '';
        if (ans.exact) {
            if (ans.accept.some(a => loose(a).replace(/'/g, '') === loose(input).replace(/'/g, ''))) return 'Your words are right — check your capital letters and punctuation (including apostrophes).';
            return '';
        }
        const got = loose(input);
        if (ans.accept.some(a => a !== got && a.replace(/'/g, '') === got.replace(/'/g, ''))) return 'Almost — check your apostrophe.';
        for (const a of ans.accept) {
            if (Math.abs(a.length - got.length) <= 1 && editDistance(a, got) === 1) return 'So close — one letter is off.';
        }
        return '';
    };
    function editDistance(a, b) {
        const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
        for (let j = 1; j <= b.length; j++) d[0][j] = j;
        for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        return d[a.length][b.length];
    }
    LA.editDistance = editDistance;

    // ── Item banks ───────────────────────────────────────────────────────
    /**
     * Turn a hand-written bank into a generator: LA.fromBank(bank, make) returns
     * gen(rng) that picks a bank entry and calls make(entry, rng) to build the item.
     * Use when items cannot be built from rules.
     */
    LA.fromBank = (bank, make) => {
        if (!bank.length) throw new Error('LA.fromBank: empty bank');
        return rng => make(rng.pick(bank), rng);
    };

    // ── Assignments ──────────────────────────────────────────────────────
    /**
     * How many items each generator contributes: lesson.assignment is a list of
     * [generatorId, count].  A passage generator's count is a number of passages.
     */
    LA.assignmentPlan = function (lesson) {
        const gens = lesson.practice;
        const plan = (lesson.assignment || gens.map(g => [g.id, 3])).map(([id, count]) => {
            const g = gens.find(x => x.id === id);
            if (!g) throw new Error(`${LA.key(lesson.course, lesson.id)}: assignment names unknown generator "${id}"`);
            return { g, count };
        });
        return plan.slice().sort((a, b) => (a.g.level || 2) - (b.g.level || 2));
    };

    // A repeat is the same question (or passage) again.
    const repeatKey = p => p.passage ? 'P|' + (p.title || '') + '|' + tidy(p.passage).slice(0, 120) : 'Q|' + tidy(p.q) + '|' + (p.ans ? JSON.stringify(p.ans.canon) : '');

    /**
     * The items of assignment sheet `set` (1 … ASSIGNMENT_SETS).  Deterministic: the
     * same lesson file always gives the same sheets, so the PDFs and their keys
     * cannot drift.  Later sets steer clear of items used by earlier sets; when a
     * generator runs out of fresh items a repeat from an earlier set is allowed,
     * but never a repeat within one sheet.
     */
    LA.buildAssignment = function (lesson, set = 1) {
        const used = new Set();
        let sheet;
        for (let s = 1; s <= set; s++) {
            sheet = buildSet(lesson, s, used);
            for (const p of sheet) used.add(repeatKey(p));
        }
        return sheet;
    };

    function buildSet(lesson, set, used) {
        const key = LA.key(lesson.course, lesson.id);
        const seed = [...key].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % 1000003;
        const rng = LA.rng(20261203 + seed + (set - 1) * 7340033);
        const seen = new Set();
        const topics = new Set();   // optional item.topic tags already on this sheet (any generator)
        const topicsOf = c => [].concat(c.topic || [], ...(c.items || []).map(it => it.topic || []));
        const out = [];
        let n = 0;
        for (const { g, count } of LA.assignmentPlan(lesson)) {
            for (let i = 0; i < count; i++) {
                // Best: new to every sheet and no topic clash; then new but clashing; then a repeat from an earlier sheet.
                let p = null, clash = null, fallback = null, copy = null;
                for (let tries = 0; tries < 600; tries++) {
                    const cand = g.gen(rng);
                    const k = repeatKey(cand);
                    if (seen.has(k)) continue;
                    if (LA.copiesExample(lesson, cand)) { copy = copy || cand; continue; }
                    if (used.has(k)) { fallback = fallback || cand; continue; }
                    if (topicsOf(cand).some(t => topics.has(t))) { clash = clash || cand; continue; }
                    p = cand;
                    break;
                }
                p = p || clash || fallback || copy;
                if (!p) throw new Error(`${key}: generator "${g.id}" cannot make ${count} different items`);
                seen.add(repeatKey(p));
                topicsOf(p).forEach(t => topics.add(t));
                if (p.passage) {
                    const items = p.items.map(it => ({ ...it, n: ++n }));
                    out.push({ level: g.level || 2, skill: g.id, ...p, items });
                } else {
                    out.push({ level: g.level || 2, skill: g.id, ...p, n: ++n });
                }
            }
        }
        return out;
    }
    /**
     * Does this practice item (or a question in this passage group) repeat one of the lesson's
     * worked examples — same question AND same answer?  Such items would hand the student an
     * answer they have just seen solved, so sheets and practice skip them.
     */
    const plain = x => String(x == null ? '' : x).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ')
        .replace(/[^a-z0-9 ]/gi, ' ').toLowerCase().replace(/\s+/g, ' ').trim();
    LA.copiesExample = function (lesson, p) {
        if (!lesson._ex) lesson._ex = (lesson.examples || []).map(e => ({
            q: plain(e.q) + ' ' + plain(e.passage), a: plain([e.answer, ...(e.steps || [])].join(' ')),
        }));
        const items = p.passage ? p.items : [p];
        return items.some(it => {
            const q = plain(it.q), a = plain(it.ans && (it.ans.kind === 'mc' ? it.ans.canon : it.ans.html));
            if (q.length < 20 || !a) return false;
            return lesson._ex.some(e => e.q.includes(q) && (` ${e.a} `).includes(` ${a} `));
        });
    };

    /** Number of answerable items on a sheet (passages count their questions). */
    LA.countItems = sheet => sheet.reduce((s, p) => s + (p.passage ? p.items.length : 1), 0);

    // ── Progress (browser only) ──────────────────────────────────────────
    const store = (() => { try { return root.localStorage; } catch (e) { return null; } })();
    const PKEY = 'la-progress-v1';
    LA.progress = {
        all() { try { return JSON.parse((store && store.getItem(PKEY)) || '{}'); } catch (e) { return {}; } },
        get(c, n) { return this.all()[LA.key(c, n)] || {}; },
        set(c, n, patch) {
            if (!store) return;
            const all = this.all();
            all[LA.key(c, n)] = { ...(all[LA.key(c, n)] || {}), ...patch };
            try { store.setItem(PKEY, JSON.stringify(all)); } catch (e) { /* storage full or blocked */ }
        },
    };

    if (typeof module !== 'undefined' && module.exports) module.exports = LA;
    else root.LA = LA;
})(typeof window !== 'undefined' ? window : globalThis);
