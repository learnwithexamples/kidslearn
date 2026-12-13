/* KidsLearn Homework — shared core for the printable homework sheets of the
 * tutorial pages (grammar, logic, python, history, science, spelling …).
 *
 * Runs in the browser (assignment.html) and in Node (tools/validate.mjs,
 * tools/build.mjs), so nothing here may touch the DOM.  Bank files call
 * HW.register({...}); see README.md.
 */
(function (root) {
    'use strict';

    const HW = { banks: {} };

    HW.SETS = 5;            // homework sheets per tutorial page
    HW.SIZE = 50;           // questions per sheet (exactly)
    HW.levelNames = { 1: 'Part A — Warm-up', 2: 'Part B — Core practice', 3: 'Part C — Challenge' };

    /** id is "<subject-folder>/<slug>", e.g. "grammar/nouns"; the bank file is banks/<id>.js. */
    HW.bankFile = id => `banks/${id}.js`;
    HW.pdfFile = (id, set = 1) => `pdf/${id}-homework-${set}.pdf`;
    HW.validId = id => /^[a-z0-9-]+\/[a-z0-9-]+$/.test(String(id));

    HW.register = function (bank) {
        if (!HW.validId(bank.id)) throw new Error(`HW.register: id must look like "subject/slug" (got "${bank.id}")`);
        if (!bank.title || !bank.page || !bank.subject) throw new Error(`HW.register ${bank.id}: needs title, subject and page`);
        HW.banks[bank.id] = bank;
        if (typeof HW.onregister === 'function') HW.onregister(bank);
    };
    HW.get = id => HW.banks[id];

    // ── Seeded random numbers (mulberry32) ───────────────────────────────
    HW.rng = function (seed) {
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
    HW.esc = esc;
    /** Straighten curly quotes, unify dashes, collapse spaces, drop tags. */
    const tidy = s => String(s == null ? '' : s)
        .replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
        .replace(/[‘’ʼ`´]/g, "'").replace(/[“”]/g, '"')
        .replace(/[–—]/g, '-').replace(/…/g, '...')
        .replace(/\s+/g, ' ').trim();
    /** Loose comparison: no case, no punctuation, single spaces (single words and short phrases). */
    const loose = s => tidy(s).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
    /** Exact comparison: case and punctuation count, but spacing and quote shapes do not. */
    const exact = s => tidy(s).replace(/\s+([,.;:!?])/g, '$1');
    HW.tidy = tidy; HW.loose = loose; HW.exact = exact;
    HW.cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    HW.an = w => (/^(hour|honest|honor|heir)/i.test(w) ? 'an' : /^(uni|use|eu|one|once|ewe)/i.test(w) ? 'a' : /^[aeiou]/i.test(w) ? 'an' : 'a');
    HW.u = s => `<u>${s}</u>`;
    HW.b = s => `<b>${s}</b>`;
    HW.blank = '<span class="hw-blank">________</span>';
    /** Inline code and a code block (source is escaped; keep the indentation). */
    HW.c = s => `<code>${esc(s)}</code>`;
    HW.code = src => `<pre class="hw-code">${esc(String(src).replace(/^\n+|\n+$/g, ''))}</pre>`;

    // ── Answers ──────────────────────────────────────────────────────────
    /**
     * A typed answer.  `display` is what the key shows; `accept` lists every answer
     * that counts (defaults to [display]).  opts.exact: case and punctuation count;
     * otherwise comparison ignores case and punctuation.  opts.lines: writing lines
     * on the sheet (default 1; 2 when exact).  A display with line breaks (program
     * output) is shown as a code block in the key.
     */
    HW.text = (display, accept, opts = {}) => {
        const list = (accept && accept.length ? accept : [display]).map(String);
        const norm = opts.exact ? exact : loose;
        const multi = /\n/.test(String(display));
        return {
            kind: 'text', exact: !!opts.exact, accept: list.map(norm),
            html: multi ? `<pre class="hw-code">${esc(String(display).replace(/^\n+|\n+$/g, ''))}</pre>` : esc(display),
            canon: norm(list[0]), lines: opts.lines || (multi ? Math.min(6, display.split('\n').length) : opts.exact ? 2 : 1),
            wide: !!opts.exact || !!opts.wide || multi,
        };
    };
    /** Rewrite-the-sentence answer: exact comparison, two writing lines. */
    HW.rewrite = (display, accept, opts = {}) => HW.text(display, accept, { exact: true, lines: 2, ...opts });
    /** Several words in any order: HW.set(['dog', 'park', 'ball']). */
    HW.set = (items, opts = {}) => ({
        kind: 'set', items: items.map(loose), html: esc(items.join(', ')), canon: items.map(loose).sort().join('|'),
        lines: opts.lines || 1, wide: true, ordered: false,
    });
    /** Items in a set order, e.g. "3, 1, 4, 2". */
    HW.seq = (items, opts = {}) => ({ ...HW.set(items, opts), kind: 'seq', ordered: true, canon: items.map(loose).join('|') });
    /**
     * Multiple choice. `correct` and `wrong` are HTML strings; shuffled with the item's
     * rng unless opts.keepOrder (then `wrong` is the full ordered list).  opts.exact:
     * choices may differ only in punctuation or capitals.
     */
    HW.mc = (rng, correct, wrong, opts = {}) => {
        let choices;
        if (opts.keepOrder) choices = wrong.slice();
        else {
            const uniq = [...new Set(wrong.filter(w => w !== correct))];
            if (uniq.length < 1) throw new Error(`HW.mc: needs at least one wrong choice (correct: ${correct})`);
            choices = rng.shuffle([correct, ...uniq]);
        }
        const index = choices.indexOf(correct);
        if (index < 0) throw new Error(`HW.mc: correct answer "${correct}" is not among the choices`);
        return { kind: 'mc', choices, index, html: `(${'ABCDEFGH'[index]}) ${correct}`, canon: correct, exact: !!opts.exact, inline: !!opts.inline || choices.every(c => tidy(c).length <= 18) };
    };
    /** Yes/No, True/False and similar two-way choices, kept in the given order. */
    HW.choice2 = (correct, options) => HW.mc(null, correct, options, { keepOrder: true, inline: true });
    HW.tf = correct => HW.choice2(correct ? 'True' : 'False', ['True', 'False']);
    /**
     * Open-ended writing or code: no single right answer.  `sample` is a model answer
     * (HTML; use HW.code for programs); `checklist` lists what a good answer has.
     * opts.lines: writing lines (default 4).  opts.grid: draw a code box instead of lines.
     */
    HW.open = (sample, checklist = [], opts = {}) => ({
        kind: 'open', html: sample, checklist, canon: tidy(sample).slice(0, 80), lines: opts.lines == null ? 4 : opts.lines, wide: true,
        organizer: opts.organizer || null, grid: !!opts.grid,
    });

    /** Is `input` right?  `input` is a string, or a choice index for 'mc'. 'open' is never auto-checked. */
    HW.check = function (ans, input) {
        switch (ans.kind) {
            case 'text': return ans.accept.includes(ans.exact ? exact(input) : loose(input));
            case 'set':
            case 'seq': {
                const andInItems = ans.items.some(x => /\band\b/.test(x));
                let got = String(input).split(andInItems ? /[,;\n]/ : /[,;\n]|\band\b/).map(loose).filter(Boolean);
                if (got.length === 1 && ans.items.every(x => x.length === 1)) got = got[0].replace(/\s+/g, '').split('');
                else if (got.length < ans.items.length && ans.items.every(x => /^\w+$/.test(x))) got = got.flatMap(g => g.split(' '));
                if (ans.kind === 'seq') return got.join('|') === ans.items.join('|');
                return got.length === ans.items.length && got.slice().sort().join('|') === ans.items.slice().sort().join('|');
            }
            case 'mc': return Number(input) === ans.index;
        }
        return false;
    };

    /** Turn a hand-written bank into a generator: gen(rng) picks an entry and calls make(entry, rng). */
    HW.fromBank = (bank, make) => {
        if (!bank.length) throw new Error('HW.fromBank: empty bank');
        return rng => make(rng.pick(bank), rng);
    };

    // ── Sheets ───────────────────────────────────────────────────────────
    /** bank.assignment is a list of [generatorId, count]; a passage generator's count is passages. */
    HW.plan = function (bank) {
        const gens = bank.practice;
        if (!bank.assignment) throw new Error(`${bank.id}: needs an assignment plan`);
        const plan = bank.assignment.map(([id, count]) => {
            const g = gens.find(x => x.id === id);
            if (!g) throw new Error(`${bank.id}: assignment names unknown generator "${id}"`);
            return { g, count };
        });
        return plan.slice().sort((a, b) => (a.g.level || 2) - (b.g.level || 2));
    };

    // A repeat is the same question (or passage) again; so is the same question with the same answer.
    const repeatKey = p => p.passage ? 'P|' + (p.title || '') + '|' + tidy(p.passage).slice(0, 120) : 'Q|' + tidy(p.q) + '|' + (p.ans ? JSON.stringify(p.ans.canon) : '');
    HW.repeatKey = repeatKey;

    /**
     * The items of sheet `set` (1 … SETS).  Deterministic: the same bank file always
     * gives the same sheets, so the PDFs and their keys cannot drift.  Later sets steer
     * clear of items used by earlier sets; when a generator runs out of fresh items a
     * repeat from an earlier set is allowed, but never a repeat within one sheet.
     */
    HW.build = function (bank, set = 1) {
        const used = new Set();
        let sheet;
        for (let s = 1; s <= set; s++) {
            sheet = buildSet(bank, s, used);
            for (const p of sheet) used.add(repeatKey(p));
        }
        return sheet;
    };

    function buildSet(bank, set, used) {
        const seed = [...bank.id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7) % 1000003;
        const rng = HW.rng(20261210 + seed + (set - 1) * 7340033);
        const seen = new Set();
        const topics = new Set();   // optional item.topic tags already on this sheet (any generator)
        const topicsOf = c => [].concat(c.topic || [], ...(c.items || []).map(it => it.topic || []));
        const out = [];
        let n = 0;
        for (const { g, count } of HW.plan(bank)) {
            for (let i = 0; i < count; i++) {
                let p = null, clash = null, fallback = null;
                for (let tries = 0; tries < 600; tries++) {
                    const cand = g.gen(rng);
                    const k = repeatKey(cand);
                    if (seen.has(k)) continue;
                    if (used.has(k)) { fallback = fallback || cand; continue; }
                    if (topicsOf(cand).some(t => topics.has(t))) { clash = clash || cand; continue; }
                    p = cand;
                    break;
                }
                p = p || clash || fallback;
                if (!p) throw new Error(`${bank.id}: generator "${g.id}" cannot make ${count} different items`);
                seen.add(repeatKey(p));
                topicsOf(p).forEach(t => topics.add(t));
                if (p.passage) out.push({ level: g.level || 2, skill: g.id, ...p, items: p.items.map(it => ({ ...it, n: ++n })) });
                else out.push({ level: g.level || 2, skill: g.id, ...p, n: ++n });
            }
        }
        return out;
    }

    /** Number of answerable items on a sheet (passages count their questions). */
    HW.countItems = sheet => sheet.reduce((s, p) => s + (p.passage ? p.items.length : 1), 0);

    if (typeof module !== 'undefined' && module.exports) module.exports = HW;
    else root.HW = HW;
})(typeof window !== 'undefined' ? window : globalThis);
