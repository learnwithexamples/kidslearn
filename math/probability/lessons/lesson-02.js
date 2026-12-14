/* Probability · Lesson 2: Fractions, Decimals, Percents & the Complement */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT, FILL, SHADE } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
    const cap1 = s => s[0].toUpperCase() + s.slice(1);
    const list = parts => parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];

    /** "a 8-sided die" → "an 8-sided die". */
    const fixAn = s => s.replace(/\b([Aa]) (8|11|18|80)(?=[-\s×.,?)]|$)/g, (_, a, n) => `${a}n ${n}`);
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        q = fixAn(q); sol = fixAn(sol);
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── A probability n/d written three ways ─────────────────────────────
    /** Does n/d have a finite decimal (denominator made only of 2s and 5s)? */
    const terminates = (n, d) => { [n, d] = CA.reduce(n, d); while (d % 2 === 0) d /= 2; while (d % 5 === 0) d /= 5; return d === 1; };
    const decStr = (n, d) => String(CA.round(n / d, 6));
    const pctNum = (n, d) => CA.round(100 * n / d, 6);
    /** n/d as HTML in the given form: 'frac', 'dec' or 'pct'. */
    function show(n, d, form) {
        if (form === 'frac') return m(fr(n, d));
        if (form === 'dec') return m(decStr(n, d));
        return `${pctNum(n, d)}%`;
    }
    /** The same value inside TeX. */
    function showTex(n, d, form) {
        if (form === 'frac') return fr(n, d);
        if (form === 'dec') return decStr(n, d);
        return `${pctNum(n, d)}\\%`;
    }
    function ansIn(n, d, form) {
        if (form === 'frac') return CA.frac(n, d);
        if (form === 'dec') return CA.num(CA.round(n / d, 6));
        return CA.num(pctNum(n, d), '%');
    }
    const FORM_WORDS = { frac: 'a fraction in lowest terms', dec: 'a decimal', pct: 'a percent' };
    /** A random fraction n/d in lowest terms, 0 < n < d, with d from the list. */
    function randFrac(rng, dens) {
        for (;;) { const d = rng.pick(dens), n = rng.int(1, d - 1); if (CA.gcd(n, d) === 1) return [n, d]; }
    }

    // ── Contexts ─────────────────────────────────────────────────────────
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const EVENTS = [
        'it snows on the first day of winter', 'a randomly chosen student walks to school', 'a seed from this packet sprouts',
        'the school bus is late', 'a light bulb from this box is faulty', 'a spinner lands on blue', 'a random customer buys a drink',
        'a raffle ticket wins a prize', 'the ferry leaves on time', 'a random email is spam', 'a tossed thumbtack lands point up',
        'a randomly chosen book in the library is a mystery', 'a random apple from the crate is bruised', 'the cat sleeps on the sofa today',
    ];
    /** [event, its complement] — the complement is worded naturally. */
    const PAIRS = [
        ['it rains tomorrow', 'it does not rain tomorrow'],
        ['the home team wins its next game', 'the home team does not win its next game'],
        ['the bus is late', 'the bus is not late'],
        ['a randomly chosen phone has a cracked screen', 'a randomly chosen phone does not have a cracked screen'],
        ['a planted seed sprouts', 'a planted seed does not sprout'],
        ['NAME hits the target with one arrow', 'NAME misses the target'],
        ['a random student in the class has a pet', 'a random student in the class has no pet'],
        ['a spinner lands on red', 'the spinner does not land on red'],
        ['a box of cereal contains a prize', 'a box of cereal contains no prize'],
        ['a battery from the pack is faulty', 'a battery from the pack works'],
        ['the train arrives on time', 'the train does not arrive on time'],
        ['NAME scores a penalty kick', 'NAME does not score the penalty kick'],
        ['a random envelope holds a winning code', 'a random envelope does not hold a winning code'],
        ['a randomly chosen day in April is sunny', 'a randomly chosen day in April is not sunny'],
    ];

    // ── Figures ──────────────────────────────────────────────────────────
    const FILLS = { red: '#f4a3a3', blue: '#a9c4f5', green: '#a8deb0', yellow: '#f7e48a', purple: '#cdb3ec', orange: '#f8c58f' };
    const LETTER = { red: 'R', blue: 'B', green: 'G', yellow: 'Y', purple: 'P', orange: 'O' };

    /** A spinner with equal sections; `labels` are color names, clockwise from the top. */
    function spinner(labels, opt = {}) {
        const n = labels.length, cx = 80, cy = 80, r = 66;
        let body = '';
        labels.forEach((lab, i) => {
            const a0 = 90 - (i + 1) * 360 / n, a1 = 90 - i * 360 / n;
            body += F.sector(cx, cy, r, a0, a1, { fill: FILLS[lab] || '#f3f5ff', stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.66, (a0 + a1) / 2);
            body += F.text(tx, ty + 4, String(LETTER[lab] || lab), { anchor: 'middle', size: 13, bold: true });
        });
        body += F.circle(cx, cy, r, { fill: 'none', stroke: INK, width: 1.6 });
        const [px, py] = F.polar(cx, cy, r * 0.55, opt.arrow == null ? 62 : opt.arrow);
        body += F.line(cx, cy, px, py, { stroke: ACCENT, width: 2.5 }) + F.dot(cx, cy, { r: 4, fill: ACCENT });
        const key = [...new Set(labels)].filter(l => LETTER[l]);
        key.forEach((l, i) => { body += F.text(172, 24 + i * 18, `${LETTER[l]} = ${l}`, { anchor: 'start', size: 12 }); });
        return F.svg(key.length ? 250 : 160, 160, body, { label: 'spinner' });
    }

    /** A spinner with unequal sections. parts: [[color, percent or null]]; null is shown as "?". */
    function pieSpinner(parts, opt = {}) {
        const cx = 80, cy = 80, r = 68;
        let body = '', cum = 0;
        const known = sum(parts.filter(p => p[1] != null).map(p => p[1]));
        parts.forEach(([col, pct]) => {
            const share = pct == null ? 100 - known : pct;
            const a1 = 90 - cum * 3.6, a0 = a1 - share * 3.6;
            cum += share;
            body += F.sector(cx, cy, r, a0, a1, { fill: FILLS[col], stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.6, (a0 + a1) / 2);
            body += F.text(tx, ty - 2, LETTER[col], { size: 12, bold: true });
            body += F.text(tx, ty + 11, pct == null ? '?' : `${pct}%`, { size: 10.5, bold: pct == null, fill: pct == null ? ACCENT : INK });
        });
        body += F.circle(cx, cy, r, { fill: 'none', stroke: INK, width: 1.6 });
        const [px, py] = F.polar(cx, cy, r * 0.4, opt.arrow == null ? 200 : opt.arrow);
        body += F.line(cx, cy, px, py, { stroke: ACCENT, width: 2.5 }) + F.dot(cx, cy, { r: 4, fill: ACCENT });
        parts.forEach(([col], i) => { body += F.text(172, 24 + i * 18, `${LETTER[col]} = ${col}`, { anchor: 'start', size: 12 }); });
        return F.svg(250, 160, body, { label: 'spinner with unequal sections' });
    }

    /** A two-row table: outcomes on top, probabilities below ("?" is highlighted). */
    function probTable(heads, vals) {
        const c0 = 80, n = heads.length, cw = Math.min(58, Math.floor((298 - c0) / n)), rh = 26, x0 = 2, y0 = 2;
        let body = F.rect(x0, y0, c0, rh, { fill: '#f5f7ff', width: 1 }) + F.rect(x0, y0 + rh, c0, rh, { fill: '#f5f7ff', width: 1 });
        body += F.text(x0 + c0 / 2, y0 + 17, 'Outcome', { size: 12, bold: true }) + F.text(x0 + c0 / 2, y0 + rh + 17, 'Probability', { size: 12, bold: true });
        heads.forEach((h, i) => {
            const x = x0 + c0 + i * cw;
            body += F.rect(x, y0, cw, rh, { width: 1 }) + F.rect(x, y0 + rh, cw, rh, { width: 1 });
            body += F.text(x + cw / 2, y0 + 17, h, { size: n > 4 ? 10.5 : 12 });
            const v = vals[i];
            body += F.text(x + cw / 2, y0 + rh + 17, v, { size: 12, bold: v === '?', fill: v === '?' ? ACCENT : INK });
        });
        return F.svg(x0 + c0 + n * cw + 3, 2 * rh + 5, body, { label: 'probability table' });
    }

    /** A bar of length 1 split into A and not A. */
    function complementBar(p, labA, labNot) {
        const x0 = 10, w = 280, y = 26, h = 30, xa = x0 + w * p;
        let body = F.rect(x0, y, w * p, h, { fill: SHADE, width: 1.2 }) + F.rect(xa, y, w - w * p, h, { fill: FILL, width: 1.2 });
        body += F.text((x0 + xa) / 2, y + 20, 'A', { bold: true }) + F.text((xa + x0 + w) / 2, y + 20, 'not A', { bold: true });
        body += F.text((x0 + xa) / 2, y - 8, labA, { size: 12 }) + F.text((xa + x0 + w) / 2, y - 8, labNot, { size: 12 });
        body += F.text(x0, y + h + 16, '0', { size: 12 }) + F.text(x0 + w, y + h + 16, '1', { size: 12 });
        body += F.text(x0 + w / 2, y + h + 16, 'the whole bar = 1 (certain)', { size: 11, fill: ACCENT });
        return F.svg(300, 80, body, { label: 'complement bar' });
    }

    /** The probability scale from 0 to 1 with marked points [{x, label}]. */
    function scale(marks = []) {
        const x0 = 30, x1 = 290, y = 44, X = v => x0 + (x1 - x0) * v;
        let body = F.line(x0, y, x1, y, { stroke: INK, width: 2 });
        [[0, '0'], [0.25, '0.25'], [0.5, '0.5'], [0.75, '0.75'], [1, '1']].forEach(([v, t]) => {
            body += F.line(X(v), y - 6, X(v), y + 6, { stroke: INK, width: 1.5 }) + F.text(X(v), y + 20, t, { size: 11 });
        });
        [[0, '0%'], [0.25, '25%'], [0.5, '50%'], [0.75, '75%'], [1, '100%']].forEach(([v, t]) => { body += F.text(X(v), y + 34, t, { size: 11, fill: '#555' }); });
        marks.forEach((mk2, i) => { body += F.dot(X(mk2.x), y, { r: 5, fill: ACCENT }) + F.text(X(mk2.x), y - 12 - (i % 2) * 14, mk2.label, { size: 11, fill: ACCENT }); });
        return F.svg(320, 86, body, { label: 'probability scale' });
    }

    /** Split `total` into k whole parts, each at least lo and at most hi, step `step`. */
    function split(rng, total, k, lo, hi, step = 1) {
        for (let t = 0; t < 500; t++) {
            const parts = Array.from({ length: k - 1 }, () => step * rng.int(Math.ceil(lo / step), Math.floor(hi / step)));
            const last = total - sum(parts);
            if (last >= lo && last <= hi && last % step === 0) return rng.shuffle([...parts, last]);
        }
        return null;
    }

    const cx = c => (c === 1 ? 'x' : `${c}x`);
    /** \frac{n}{d}, followed by "= lowest terms" when it simplifies. */
    const fq = (n, d) => (CA.gcd(n, d) > 1 ? `\\frac{${n}}{${d}}=${fr(n, d)}` : fr(n, d));

    CA.register({
        id: 2,

        tutorial: [
            {
                h: 'One probability, three ways to write it',
                html: R`
                <p>In Lesson 1 every probability was a fraction. But weather apps say "a <strong>30%</strong> chance of rain",
                   and scientists write "\(p = 0.03\)". These are the same kind of number, just written differently.
                   A probability can be written as a <strong>fraction</strong>, a <strong>decimal</strong> or a <strong>percent</strong>:</p>
                <div class="ca-formula">\[ \frac{3}{4} \;=\; 0.75 \;=\; 75\% \]</div>
                <p>All three describe the same point on the probability scale:</p>
                ${F.row(scale([{ x: 0.3, label: '30% chance of rain' }, { x: 0.75, label: '¾ = 0.75 = 75%' }]))}
                <p>"Percent" means "out of 100". So 30% means 30 out of every 100 — the fraction \(\frac{30}{100}\).
                   On the percent scale, <strong>0% is impossible and 100% is certain</strong>.</p>
                <table>
                    <tr><th>Fraction</th><th>Decimal</th><th>Percent</th><th>In words</th></tr>
                    <tr><td>\(\frac12\)</td><td>0.5</td><td>50%</td><td>even chance</td></tr>
                    <tr><td>\(\frac14\)</td><td>0.25</td><td>25%</td><td>1 in 4</td></tr>
                    <tr><td>\(\frac34\)</td><td>0.75</td><td>75%</td><td>3 in 4</td></tr>
                    <tr><td>\(\frac15\)</td><td>0.2</td><td>20%</td><td>1 in 5</td></tr>
                    <tr><td>\(\frac18\)</td><td>0.125</td><td>12.5%</td><td>1 in 8</td></tr>
                    <tr><td>\(\frac{1}{10}\)</td><td>0.1</td><td>10%</td><td>1 in 10</td></tr>
                    <tr><td>\(\frac{1}{20}\)</td><td>0.05</td><td>5%</td><td>1 in 20</td></tr>
                    <tr><td>\(\frac13\)</td><td>0.333…</td><td>about 33.3%</td><td>1 in 3</td></tr>
                </table>
                <div class="ca-tip"><strong>Learn the table.</strong> These benchmark values come up again and again; knowing
                   them by heart makes converting and comparing much faster.</div>`,
            },
            {
                h: 'Converting between the forms',
                html: R`
                <p>Each conversion is one simple step. The key fact behind all of them is <strong>percent = out of 100</strong>.</p>
                <table>
                    <tr><th>From → to</th><th>How</th><th>Example</th></tr>
                    <tr><td>fraction → decimal</td><td>divide top by bottom (or make the bottom 100)</td><td>\(\frac{7}{20}=\frac{35}{100}=0.35\); \(\frac38=3\div8=0.375\)</td></tr>
                    <tr><td>decimal → percent</td><td>multiply by 100 (move the point 2 places right)</td><td>\(0.35\to35\%\); \(0.375\to37.5\%\)</td></tr>
                    <tr><td>percent → decimal</td><td>divide by 100 (move the point 2 places left)</td><td>\(8\%\to0.08\); \(45\%\to0.45\)</td></tr>
                    <tr><td>percent → fraction</td><td>write over 100, then simplify</td><td>\(45\%=\frac{45}{100}=\frac{9}{20}\)</td></tr>
                    <tr><td>decimal → fraction</td><td>read the place value, then simplify</td><td>\(0.125=\frac{125}{1000}=\frac18\)</td></tr>
                </table>
                <div class="ca-warn"><strong>Watch the zeros.</strong> \(0.07\) is \(7\%\), not \(70\%\). And \(0.5\) is
                   \(50\%\), not \(5\%\). A quick check: a probability below \(0.1\) is below \(10\%\).</div>
                <div class="ca-tip">Some fractions never end as decimals: \(\frac13=0.333\ldots\) and \(\frac{2}{7}=0.2857\ldots\)
                   For these, keep the fraction for exact answers; use a rounded decimal only to compare.</div>`,
            },
            {
                h: 'The complement: the chance it does NOT happen',
                html: R`
                <p>Every outcome of an experiment either belongs to event \(A\) or it doesn't. The event "\(A\) does not happen"
                   is called the <strong>complement</strong> of \(A\), written "not \(A\)" (some books write \(A'\) or \(\overline{A}\)).</p>
                <p>Between them, \(A\) and not \(A\) cover <em>every</em> outcome exactly once, so their probabilities add up
                   to 1:</p>
                ${F.row(complementBar(0.35, 'P(A) = 0.35', 'P(not A) = 0.65'))}
                <div class="ca-formula">\[ P(\text{not } A) = 1 - P(A) \]</div>
                <p>The rule works in every form:</p>
                <ul>
                    <li>Fractions: \(P(A)=\frac38\Rightarrow P(\text{not }A)=1-\frac38=\frac58\).</li>
                    <li>Decimals: \(P(A)=0.35\Rightarrow P(\text{not }A)=1-0.35=0.65\).</li>
                    <li>Percents: "1" is \(100\%\), so a 35% chance of rain means a \(100\%-35\%=65\%\) chance of no rain.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> \(P(A)+P(\text{not }A)=1\). If you know one, you know the other.</div>`,
            },
            {
                h: 'When "not" saves work',
                html: R`
                <p>Often the complement is much easier to count. Look for a short list hiding behind a long one.</p>
                <p><strong>A card is drawn from a standard deck. What is \(P(\text{not a king})\)?</strong> Counting the 48 cards
                   that are not kings is slow. Instead: \(P(\text{king})=\frac{4}{52}=\frac{1}{13}\), so
                   \(P(\text{not a king})=1-\frac1{13}=\frac{12}{13}\).</p>
                <p><strong>A number from 1 to 50 is chosen. What is \(P(\text{not a multiple of 7})\)?</strong> The multiples
                   of 7 are \(7,14,21,28,35,42,49\): just 7 numbers. So \(P=1-\frac{7}{50}=\frac{43}{50}\).</p>
                <div class="ca-warn"><strong>The complement is "everything else".</strong> A bag holds red, blue and green
                   marbles. The complement of "red" is "blue <em>or</em> green" — not just "blue". And the complement of
                   "prime" on a die is \(\{1,4,6\}\): 1 is not prime, so it belongs to "not prime".</div>
                <div class="ca-tip">Words that signal a complement: <strong>not</strong>, <strong>no</strong>, <strong>never</strong>,
                   <strong>misses</strong>, <strong>fails</strong>, <strong>does not</strong>.</div>`,
            },
            {
                h: 'Filling in a missing probability',
                html: R`
                <p>A spinner, a weather forecast or a biased die often comes with a <strong>table of probabilities</strong>.
                   Because <em>something</em> must happen, the probabilities of all the different outcomes add up to 1. So if
                   one is missing, subtract the others from 1.</p>
                ${F.row(probTable(['red', 'blue', 'green', 'yellow'], ['0.2', '0.35', '?', '0.15']))}
                <p>\(P(\text{green}) = 1-(0.2+0.35+0.15) = 1-0.7 = 0.3\).</p>
                <p>The same works with a spinner whose sections are <em>not</em> equal. Here the missing section is
                   \(100\%-(40\%+25\%)=35\%\):</p>
                ${F.row(pieSpinner([['blue', 40], ['green', null], ['orange', 25]]))}
                <div class="ca-tip"><strong>Mixed forms?</strong> If the table mixes fractions, decimals and percents, first
                   change them all into <em>one</em> form (decimals or percents are usually easiest), then add.</div>
                <div class="ca-warn">Add <strong>all</strong> the known probabilities before subtracting from 1. A common
                   slip is to subtract only one of them.</div>`,
            },
            {
                h: 'Unknowns: when one outcome is "twice as likely"',
                html: R`
                <p>Sometimes the table gives relationships instead of numbers. Use a letter for the unknown and the fact
                   that everything adds to 1.</p>
                <p><strong>Example.</strong> A spinner lands on red, blue or green. Blue is twice as likely as red, and green
                   is three times as likely as red. Let \(P(\text{red})=x\). Then \(P(\text{blue})=2x\) and \(P(\text{green})=3x\), so</p>
                <div class="ca-formula">\[ x+2x+3x=1 \;\Rightarrow\; 6x=1 \;\Rightarrow\; x=\tfrac16 . \]</div>
                <p>So \(P(\text{red})=\frac16\), \(P(\text{blue})=\frac26=\frac13\) and \(P(\text{green})=\frac36=\frac12\). Check: they add to 1.</p>
                <p><strong>A biased die.</strong> Each even number is twice as likely as each odd number. The odd faces get
                   \(x\) each and the even faces \(2x\) each: \(3x+3(2x)=9x=1\), so \(x=\frac19\) and \(P(6)=\frac29\).</p>
                <div class="ca-warn">"Twice as likely as each odd number" is per face. Don't write \(x+2x=1\) — there are
                   three odd faces and three even faces.</div>`,
            },
            {
                h: 'Comparing probabilities in different forms',
                html: R`
                <p>Which is more likely: an event with probability \(\frac58\), one with \(0.6\), or one with \(62\%\)? To compare,
                   put them all in the same form. Decimals are easiest:</p>
                <ul>
                    <li>\(\frac58=0.625\)</li>
                    <li>\(0.6=0.600\)</li>
                    <li>\(62\%=0.620\)</li>
                </ul>
                <p>So the order from least to most likely is \(0.6,\;62\%,\;\frac58\). Writing every decimal to the
                   same number of places (0.600, 0.620, 0.625) makes the comparison easy.</p>
                <div class="ca-warn"><strong>Longer is not bigger.</strong> \(0.6\) is greater than \(0.58\), even though
                   58 &gt; 6. Pad with zeros: \(0.60 &gt; 0.58\).</div>
                <div class="ca-tip"><strong>From a probability to a count.</strong> If a bag of 40 marbles gives
                   \(P(\text{red})=35\%\), then the number of red marbles is \(35\%\) of 40, which is \(0.35\times40=14\).</div>`,
            },
        ],

        summary: [
            { topic: 'Three forms', points: [
                R`\(\frac34=0.75=75\%\). Percent means "out of 100".`,
                R`Fraction → decimal: divide. Decimal → percent: \(\times100\). Percent → fraction: over 100, simplify.`,
            ] },
            { topic: 'Complement', points: [
                R`\(P(\text{not }A)=1-P(A)\), or \(100\%-P(A)\) in percents.`,
                'Use it when the "not" list is short or when the question says not / no / misses.',
            ] },
            { topic: 'Adds to 1', points: [
                'All outcomes together have probability 1: subtract the known ones to find a missing one.',
                R`With "twice as likely", call the smallest \(x\) and solve.`,
            ] },
            { topic: 'Traps', points: [
                R`\(0.07=7\%\), not 70%. \(0.6&gt;0.58\).`,
                'The complement of "red" is every other color, not one of them.',
                'Convert everything to one form before adding or comparing.',
            ] },
        ],

        examples: [
            {
                title: 'Converting a fraction',
                q: R`The probability that a seed sprouts is \(\frac38\). Write this as a decimal and as a percent.`,
                steps: [
                    R`Divide: \(3\div8=0.375\).`,
                    R`Multiply by 100 for the percent: \(0.375\times100=37.5\%\).`,
                ],
                answer: R`\(0.375\) and \(37.5\%\)`,
            },
            {
                title: 'The complement in percents',
                q: R`A weather app gives a 35% chance of rain tomorrow. What is the probability that it does <em>not</em> rain? Give it as a decimal.`,
                steps: [
                    R`"Rain" and "no rain" are complements, so they add to \(100\%\).`,
                    R`\(P(\text{no rain})=100\%-35\%=65\%\).`,
                    R`As a decimal: \(65\div100=0.65\).`,
                ],
                answer: R`\(0.65\)`,
            },
            {
                title: 'Not a face card',
                q: R`A card is drawn at random from a standard 52-card deck. What is the probability that it is <em>not</em> a face card?`,
                steps: [
                    R`There are 12 face cards (J, Q, K in four suits), so \(P(\text{face})=\frac{12}{52}=\frac{3}{13}\).`,
                    R`\(P(\text{not face})=1-\frac{3}{13}=\frac{10}{13}\).`,
                ],
                answer: R`\(\frac{10}{13}\)`,
            },
            {
                title: 'A missing probability',
                q: R`A biased spinner lands on red, blue, green or yellow with the probabilities in the table. Find \(P(\text{green})\).`,
                fig: probTable(['red', 'blue', 'green', 'yellow'], ['0.2', '0.35', '?', '0.15']),
                steps: [
                    R`The four probabilities must add up to 1.`,
                    R`Known: \(0.2+0.35+0.15=0.7\).`,
                    R`\(P(\text{green})=1-0.7=0.3\).`,
                ],
                answer: R`\(0.3\)`,
            },
            {
                title: 'Using an unknown',
                q: R`A spinner has only red, blue and green sections. \(P(\text{red})=0.4\), and blue is three times as likely as green. Find \(P(\text{blue})\).`,
                steps: [
                    R`Let \(P(\text{green})=x\); then \(P(\text{blue})=3x\).`,
                    R`\(0.4+3x+x=1\), so \(4x=0.6\) and \(x=0.15\).`,
                    R`\(P(\text{blue})=3\times0.15=0.45\).`,
                ],
                answer: R`\(0.45\)`,
            },
            {
                title: 'Ordering mixed forms',
                q: R`Four events have probabilities \(0.45\), \(\frac{7}{16}\), \(44\%\) and \(\frac49\). Which event is most likely?`,
                steps: [
                    R`Change each to a decimal with three places: \(0.450\), \(\frac{7}{16}=0.4375\), \(44\%=0.440\), \(\frac49=0.444\ldots\)`,
                    R`In order: \(0.4375 &lt; 0.440 &lt; 0.444\ldots &lt; 0.450\).`,
                    R`The largest is \(0.45\).`,
                ],
                answer: R`The event with probability \(0.45\)`,
            },
        ],

        practice: [
            {
                id: 'convert-forms', name: 'Fraction, decimal or percent?', level: 1,
                gen(rng) {
                    const ev = rng.pick(EVENTS), kind = rng.int(0, 3);
                    let n, d;
                    if (kind < 2 || rng.bool(0.4)) [n, d] = randFrac(rng, [2, 4, 5, 8, 10, 20, 25, 40, 50]);
                    else { n = rng.int(1, 99); d = 100; }
                    const [from, to] = [['frac', 'pct'], ['frac', 'dec'], ['dec', 'pct'], ['pct', 'dec']][kind];
                    const dv = decStr(n, d), pv = pctNum(n, d);
                    let sol;
                    if (from === 'frac') {
                        const [rn, rd] = CA.reduce(n, d);
                        const step = 100 % rd === 0 ? R`\(${fr(rn, rd)}=\frac{${rn * 100 / rd}}{100}=${dv}\)` : R`\(${rn}\div${rd}=${dv}\)`;
                        sol = to === 'dec' ? step + '.' : step + R`, and \(${dv}\times100=${pv}\), so ${pv}%.`;
                    } else if (from === 'dec') sol = R`Multiply by 100: \(${dv}\times100=${pv}\), so ${pv}%.`;
                    else sol = R`Divide by 100: \(${pv}\div100=${dv}\).`;
                    return mk(R`The probability that ${ev} is ${show(n, d, from)}. Write this probability as ${FORM_WORDS[to]}.`,
                        ansIn(n, d, to), sol, { v: [n, d] });
                },
            },
            {
                id: 'to-fraction', name: 'Percents and decimals as fractions', level: 1,
                gen(rng) {
                    const ev = rng.pick(EVENTS);
                    let n, d;
                    if (rng.bool(0.25)) { n = rng.pick([125, 375, 625, 875, 25, 75, 45, 15]); d = 1000; }
                    else { do { n = rng.int(2, 98); } while (CA.gcd(n, 100) === 1 || n % 10 === 0 && rng.bool(0.6)); d = 100; }
                    const form = rng.pick(['dec', 'pct']);
                    const [rn, rd] = CA.reduce(n, d);
                    const sol = form === 'pct'
                        ? (d === 100 ? R`\(${n}\%=\frac{${n}}{100}=${fr(rn, rd)}\).` : R`\(${pctNum(n, d)}\%=${decStr(n, d)}=\frac{${n}}{1000}=${fr(rn, rd)}\).`)
                        : R`\(${decStr(n, d)}=\frac{${n}}{${d}}=${fr(rn, rd)}\) (divide top and bottom by ${n / rn}).`;
                    return mk(R`The probability that ${ev} is ${show(n, d, form)}. Write it as a fraction in lowest terms.`,
                        CA.frac(n, d), sol, { v: [n, d] });
                },
            },
            {
                id: 'complement-basic', name: 'The complement: 1 − P(A)', level: 1,
                gen(rng) {
                    const [a, b] = rng.pick(PAIRS), name = rng.pick(NAMES), form = rng.pick(['frac', 'dec', 'pct']);
                    let n, d;
                    if (form === 'frac') [n, d] = randFrac(rng, range(3, 20));
                    else if (rng.bool(0.25)) { n = rng.int(1, 9); d = 10; }
                    else { n = rng.int(1, 99); d = 100; }
                    const A = a.replace('NAME', name), B = b.replace('NAME', name);
                    const sol = form === 'pct' ? R`The two events are complements: \(100\%-${pctNum(n, d)}\%=${pctNum(d - n, d)}\%\).`
                        : R`The two events are complements: \(1-${showTex(n, d, form)}=${showTex(d - n, d, form)}\).`;
                    return mk(R`The probability that ${A} is ${show(n, d, form)}. What is the probability that ${B}? Give ${FORM_WORDS[form]}.`,
                        ansIn(d - n, d, form), sol, { v: [n, d], comp: true });
                },
            },
            {
                id: 'not-event', name: 'Dice, cards and spinners: "not"', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    let q, fav, tot, fig, what;
                    if (kind === 0) {
                        const sides = rng.pick([6, 6, 8, 10, 12, 20]), k = rng.int(1, sides);
                        const ev = rng.pick([
                            { w: `a ${k}`, t: x => x === k },
                            { w: 'a multiple of 3', t: x => x % 3 === 0 },
                            { w: 'a multiple of 4', t: x => x % 4 === 0 },
                            { w: 'a prime number', t: isPrime },
                            { w: 'a perfect square', t: x => CA.isSquare(x) },
                            { w: `greater than ${Math.min(k, sides - 1)}`, t: x => x > Math.min(k, sides - 1) },
                        ]);
                        const w = ev.w.replace(/^a (8|11|18)\b/, 'an $1');
                        tot = sides; fav = range(1, sides).filter(x => !ev.t(x)).length; what = range(1, sides).filter(ev.t).length;
                        q = R`A fair die numbered 1 to ${sides} is rolled. What is the probability that it does <em>not</em> show ${w}?`;
                    } else if (kind === 1) {
                        const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], suits = ['hearts', 'diamonds', 'clubs', 'spades'];
                        const red = s => s === 'hearts' || s === 'diamonds', face = r => r === 'J' || r === 'Q' || r === 'K';
                        const deck = []; suits.forEach(s => ranks.forEach(r => deck.push({ r, s })));
                        const rk = rng.pick(['2', '3', '4', '5', '6', '7', '9', '10']), st = rng.pick(suits);
                        const ev = rng.pick([
                            { w: `one of the ${st}`, t: c => c.s === st },
                            { w: 'a king', t: c => c.r === 'K' },
                            { w: 'an ace', t: c => c.r === 'A' },
                            { w: 'a face card (jack, queen or king)', t: c => face(c.r) },
                            { w: `the queen of ${st}`, t: c => c.r === 'Q' && c.s === st },
                            { w: 'a black ace', t: c => c.r === 'A' && !red(c.s) },
                            { w: 'a red face card', t: c => face(c.r) && red(c.s) },
                            { w: `a ${rk}`, t: c => c.r === rk },
                            { w: `a ${rk} or a jack`, t: c => c.r === rk || c.r === 'J' },
                        ]);
                        tot = 52; fav = deck.filter(c => !ev.t(c)).length; what = 52 - fav;
                        q = R`A card is drawn at random from a standard 52-card deck. What is the probability that it is <em>not</em> ${ev.w}?`;
                    } else {
                        const n = rng.pick([5, 6, 8, 8, 10, 12]), cols = rng.sample(COLORS, rng.int(2, 4));
                        const labels = Array.from({ length: n }, () => rng.pick(cols)), col = rng.pick(cols);
                        what = labels.filter(l => l === col).length;
                        if (what === 0) return this.gen(rng);
                        tot = n; fav = n - what; fig = spinner(labels, { arrow: rng.int(0, 359) });
                        q = R`The spinner has ${n} equal sections. What is the probability that it does <em>not</em> land on ${col}?`;
                    }
                    if (fav === 0 || fav === tot) return this.gen(rng);
                    return mk(q, CA.frac(fav, tot),
                        R`\(P(\text{event})=\frac{${what}}{${tot}}\), so \(P(\text{not})=1-\frac{${what}}{${tot}}=${fq(fav, tot)}\).`,
                        { fav, tot }, fig);
                },
            },
            {
                id: 'which-valid', name: 'Could it be a probability?', level: 1,
                gen(rng) {
                    // three valid values and one impossible one, in mixed forms
                    const valid = [];
                    const addValid = () => {
                        const t = rng.int(0, 5);
                        if (t === 0) return rng.pick([[0, 1, 'dec'], [1, 1, 'dec'], [100, 100, 'pct'], [0, 1, 'pct']]);
                        if (t === 1) { const [n, d] = randFrac(rng, range(3, 15)); return [n, d, 'frac']; }
                        if (t === 2) return [rng.int(1, 99), 100, 'pct'];
                        if (t === 3) return [rng.int(90, 99), 100, 'dec'];
                        if (t === 4) return [rng.int(1, 9), 1000, 'dec'];
                        return [rng.int(1, 99), 100, 'dec'];
                    };
                    while (valid.length < 3) {
                        const v = addValid();
                        if (!valid.some(w => show(...w) === show(...v))) valid.push(v);
                    }
                    const it = rng.int(0, 4);
                    let bad, why;
                    if (it === 0) { bad = [rng.int(101, 150), 100, 'dec']; why = 'greater than 1'; }
                    else if (it === 1) { bad = [rng.int(101, 140), 100, 'pct']; why = 'more than 100%'; }
                    else if (it === 2) { const d = rng.int(3, 9); bad = [d + rng.int(1, d - 1), d, 'frac']; if (CA.gcd(bad[0], d) !== 1) return this.gen(rng); why = 'greater than 1 (the top is bigger than the bottom)'; }
                    else if (it === 3) { bad = [-rng.int(1, 9), 10, 'dec']; why = 'negative'; }
                    else { bad = [-1, rng.int(2, 9), 'frac']; why = 'negative'; }
                    const vals = rng.shuffle([...valid, bad]).map(v => show(...v));
                    const right = show(...bad);
                    const q = R`Four students each worked out the probability of an event. Their answers were ${list(vals)}. Which answer <em>must</em> be wrong?`;
                    return mk(q, CA.mc(rng, right, vals.filter(v => v !== right)),
                        R`Every probability is between 0 and 1 (0% to 100%), including the ends. ${right} is ${why}, so it cannot be a probability.`,
                        { bad, valid });
                },
            },
            {
                id: 'missing-table', name: 'Find the missing probability', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { heads: rng.sample(COLORS, rng.int(3, 5)), intro: 'A biased spinner lands on one of these colors. The table shows the probability of each.', yes: c => `that the spinner lands on ${c}`, no: c => `that the spinner does <em>not</em> land on ${c}` },
                        { heads: ['sunny', 'cloudy', 'rainy', 'snowy'], intro: 'The table shows the forecast probabilities for tomorrow\'s weather.', yes: c => `that tomorrow is ${c}`, no: c => `that tomorrow is <em>not</em> ${c}` },
                        { heads: ['win', 'draw', 'lose'], intro: 'The table shows the probabilities of the results of NAME\'s next chess game.', yes: c => `that NAME's game ends in a ${c}`.replace('in a lose', 'in a loss'), no: c => `that NAME does <em>not</em> ${c}` },
                        { heads: ['1', '2', '3', '4', '5', '6'], intro: 'A biased six-sided die has these probabilities.', yes: c => `of rolling a ${c}`, no: c => `of <em>not</em> rolling a ${c}` },
                        { heads: ['walk', 'bus', 'car', 'bike'], intro: 'The table shows the probabilities of how a randomly chosen student at a school travels there.', yes: c => `that the student's answer is "${c}"`, no: c => `that the student's answer is <em>not</em> "${c}"` },
                    ]);
                    const k = ctx.heads.length, name = rng.pick(NAMES), useFrac = rng.bool(0.35);
                    let nums, D;
                    if (useFrac) { D = rng.pick([8, 10, 12, 16, 20, 24]); nums = split(rng, D, k, 1, D); }
                    else { D = 100; nums = split(rng, 100, k, 4, 50, rng.bool() ? 5 : 1); }
                    if (!nums) return this.gen(rng);
                    const miss = rng.int(0, k - 1), askNot = rng.bool(0.3), other = rng.pick(range(0, k - 1).filter(i => i !== miss));
                    const cell = i => i === miss ? '?' : (useFrac ? (([a, b]) => b === 1 ? `${a}` : `${a}/${b}`)(CA.reduce(nums[i], D)) : decStr(nums[i], D));
                    const vals = ctx.heads.map((_, i) => cell(i));
                    const form = useFrac ? 'frac' : 'dec';
                    const known = nums.filter((_, i) => i !== miss), knownS = sum(known);
                    const T = (n2) => showTex(n2, D, form);
                    let q = R`${ctx.intro} `, ans, sol;
                    const knownSum = R`\(${known.map(x => T(x)).join('+')}=${T(knownS)}\)`;
                    if (!askNot) {
                        q += R`What is the probability ${ctx.yes(ctx.heads[miss])}? Give ${FORM_WORDS[form]}.`;
                        ans = ansIn(nums[miss], D, form);
                        sol = R`The probabilities add to 1. Known: ${knownSum}, so the missing one is \(1-${T(knownS)}=${T(nums[miss])}\).`;
                    } else {
                        q += R`What is the probability ${ctx.no(ctx.heads[other])}? Give ${FORM_WORDS[form]}.`;
                        ans = ansIn(D - nums[other], D, form);
                        sol = R`You do not even need the missing value: \(1-${T(nums[other])}=${T(D - nums[other])}\).`;
                    }
                    q = q.replace(/NAME/g, name);
                    const fig = probTable(ctx.heads, vals);
                    return mk(q, ans, sol, { nums, D, miss, askNot, other }, fig);
                },
            },
            {
                id: 'pie-missing', name: 'Spinners with unequal sections', level: 2,
                gen(rng) {
                    const k = rng.int(3, 5), cols = rng.sample(COLORS, k);
                    const pcts = split(rng, 100, k, 15, 50, 5);
                    if (!pcts) return this.gen(rng);
                    const miss = rng.int(0, k - 1), form = rng.pick(['pct', 'dec', 'frac']), askNot = rng.bool(0.35);
                    const fig = pieSpinner(cols.map((c, i) => [c, i === miss ? null : pcts[i]]), { arrow: rng.int(0, 359) });
                    const known = pcts.filter((_, i) => i !== miss);
                    let q, ans, sol;
                    if (!askNot) {
                        q = R`The spinner's sections are not equal. The chance of each color is shown, but one is missing. What is the probability of landing on ${cols[miss]}? Give ${FORM_WORDS[form]}.`;
                        ans = ansIn(pcts[miss], 100, form);
                        sol = R`\(100\%-(${known.join(R`\%+`)}\%)=${pcts[miss]}\%\)${form === 'pct' ? '' : R`, which is \(${showTex(pcts[miss], 100, form)}\)`}.`;
                    } else {
                        q = R`The spinner's sections are not equal. The chance of each color is shown, but one is missing. What is the probability that the spinner does <em>not</em> land on ${cols[miss]}? Give ${FORM_WORDS[form]}.`;
                        ans = ansIn(100 - pcts[miss], 100, form);
                        sol = R`"Not ${cols[miss]}" means one of the other colors: \(${known.join(R`\%+`)}\%=${100 - pcts[miss]}\%\)${form === 'pct' ? '' : R`, which is \(${showTex(100 - pcts[miss], 100, form)}\)`}.`;
                    }
                    return mk(q, ans, sol, { pcts, miss, askNot }, fig);
                },
            },
            {
                id: 'mixed-missing', name: 'Missing probability, mixed forms', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { opts: [['walk', 'walks'], ['bus', 'takes the bus'], ['car', 'comes by car'], ['bike', 'cycles']], intro: 'A randomly chosen student at a school travels there in one of these ways.', who: 'the student' },
                        { opts: [['pizza', 'chooses pizza'], ['pasta', 'chooses pasta'], ['salad', 'chooses salad'], ['soup', 'chooses soup']], intro: 'At a school lunch, every student chooses exactly one dish. For a randomly chosen student,', who: 'the student' },
                        { opts: [['red', 'lands on red'], ['blue', 'lands on blue'], ['green', 'lands on green'], ['yellow', 'lands on yellow']], intro: 'A biased spinner has only these colors.', who: 'the spinner' },
                        { opts: [['sunny', 'is sunny'], ['cloudy', 'is cloudy'], ['rainy', 'is rainy'], ['snowy', 'is snowy']], intro: 'Tomorrow\'s weather in a mountain town will be exactly one of these.', who: 'tomorrow' },
                        { opts: [['gold', 'wins gold'], ['silver', 'wins silver'], ['bronze', 'wins bronze'], ['nothing', 'wins nothing']], intro: 'In a prize draw, each ticket gets exactly one result.', who: 'a ticket' },
                    ]);
                    const k = rng.int(3, 4), opts = ctx.opts.slice(0, k);
                    const pcts = split(rng, 100, k, 5, 55, 5);
                    if (!pcts) return this.gen(rng);
                    const miss = rng.int(0, k - 1), forms = opts.map(() => rng.pick(['frac', 'dec', 'pct']));
                    if (new Set(forms.filter((_, i) => i !== miss)).size < 2) return this.gen(rng);
                    const want = rng.pick(['frac', 'dec', 'pct']);
                    const parts = opts.map((o, i) => i === miss ? null : R`\(P(\text{${o[0]}})=${showTex(pcts[i], 100, forms[i])}\)`).filter(Boolean);
                    const known = pcts.filter((_, i) => i !== miss);
                    const q = R`${ctx.intro} ${list(parts)}. The only other possibility is ${opts[miss][0]}. What is the probability that ${ctx.who} ${opts[miss][1]}? Give ${FORM_WORDS[want]}.`;
                    const conv = opts.map((o, i) => i === miss || forms[i] === 'pct' ? null : R`\(${showTex(pcts[i], 100, forms[i])}=${pcts[i]}\%\)`).filter(Boolean);
                    const sol = R`${conv.length ? `Change to percents: ${conv.join(', ')}. ` : ''}Missing: \(100\%-(${known.join(R`\%+`)}\%)=${pcts[miss]}\%\)${want === 'pct' ? '' : R` \(=${showTex(pcts[miss], 100, want)}\)`}.`;
                    return mk(q, ansIn(pcts[miss], 100, want), sol, { pcts, miss });
                },
            },
            {
                id: 'complement-forms', name: 'Complement in another form', level: 2,
                gen(rng) {
                    const [a, b] = rng.pick(PAIRS), name = rng.pick(NAMES);
                    const [from, to] = rng.pick([['frac', 'pct'], ['frac', 'dec'], ['dec', 'pct'], ['pct', 'dec'], ['pct', 'frac'], ['dec', 'frac']]);
                    let n, d;
                    if (from === 'frac') [n, d] = randFrac(rng, [4, 5, 8, 10, 20, 25, 40, 50]);
                    else if (rng.bool(0.2)) { n = rng.pick([125, 375, 625, 875, 25, 75]); d = 1000; }
                    else { n = rng.int(1, 99); d = 100; }
                    const A = a.replace('NAME', name), B = b.replace('NAME', name);
                    const sol = R`\(P(\text{not})=1-${showTex(n, d, from)}=${showTex(d - n, d, from)}\), which is \(${showTex(d - n, d, to)}\).`;
                    return mk(R`The probability that ${A} is ${show(n, d, from)}. Find the probability that ${B}, written as ${FORM_WORDS[to]}.`,
                        ansIn(d - n, d, to), sol, { v: [n, d], comp: true });
                },
            },
            {
                id: 'order-probs', name: 'Which is most (or least) likely?', level: 2,
                gen(rng) {
                    const c = rng.int(25, 75) / 100;
                    const vals = [];
                    for (let t = 0; t < 400 && vals.length < 4; t++) {
                        const d = rng.pick([3, 4, 5, 6, 7, 8, 9, 11, 12, 16, 20, 25, 40, 100]), n = Math.round(c * d) + rng.int(-1, 1);
                        if (n <= 0 || n >= d || Math.abs(n / d - c) > 0.07) continue;
                        if (vals.some(v => Math.abs(v[0] / v[1] - n / d) < 0.003)) continue;
                        const form = terminates(n, d) ? rng.pick(['frac', 'dec', 'pct']) : 'frac';
                        if (form === 'frac' && d === 100) continue;
                        vals.push([n, d, form]);
                    }
                    if (vals.length < 4 || new Set(vals.map(v => v[2])).size < 2) return this.gen(rng);
                    const most = rng.bool();
                    const sorted = vals.slice().sort((x, y) => x[0] / x[1] - y[0] / y[1]);
                    const best = most ? sorted[3] : sorted[0];
                    const shown = vals.map(v => show(...v)), right = show(...best);
                    const team = rng.pick(['Four friends each enter a different contest. Their chances of winning are', 'Four events have these probabilities:', 'A weather site gives the chance of rain in four towns as', 'Four basketball players make a free throw with these probabilities:']);
                    const q = R`${team} ${list(shown)}. Which probability is the ${most ? 'greatest' : 'smallest'}?`;
                    const dec = v => { const x = v[0] / v[1]; return terminates(v[0], v[1]) ? String(CA.round(x, 4)) : R`${CA.round(x, 3)}\ldots`; };
                    const sol = R`As decimals: ${vals.map(v => R`\(${showTex(...v)}${v[2] === 'dec' ? '' : `=${dec(v)}`}\)`).join(', ')}. The ${most ? 'greatest' : 'smallest'} is ${right}.`;
                    return mk(q, CA.mc(rng, right, shown.filter(s => s !== right)), sol, { vals, most, best });
                },
            },
            {
                id: 'not-count', name: 'Count the complement', level: 2,
                gen(rng) {
                    const N = rng.pick([20, 25, 30, 40, 50, 60, 80, 100]), k = rng.int(3, 12), dg = rng.int(1, 9);
                    const ev = rng.pick([
                        { w: `is not a multiple of ${k}`, t: x => x % k === 0, e: `multiples of ${k}` },
                        { w: 'is not a perfect square', t: x => CA.isSquare(x), e: 'perfect squares' },
                        { w: 'is not a prime number', t: isPrime, e: 'primes' },
                        { w: `does not contain the digit ${dg}`, t: x => String(x).includes(String(dg)), e: `numbers containing a ${dg}` },
                        { w: 'is not a factor of 60', t: x => 60 % x === 0, e: 'factors of 60' },
                        { w: 'is not a multiple of 10', t: x => x % 10 === 0, e: 'multiples of 10' },
                        { w: 'is not a perfect cube', t: x => Math.round(Math.cbrt(x)) ** 3 === x, e: 'perfect cubes' },
                    ]);
                    const evn = range(1, N).filter(ev.t);
                    if (evn.length < 2 || evn.length > N / 2) return this.gen(rng);
                    const fav = N - evn.length;
                    const how = rng.pick([`Cards numbered 1 to ${N} are shuffled and one is drawn.`, `A whole number from 1 to ${N} is chosen at random.`, `Raffle tickets numbered 1 to ${N} are in a hat and one is pulled out.`]);
                    const shownList = evn.length > 12 ? `${evn.slice(0, 5).join(', ')}, …, ${evn[evn.length - 1]}` : evn.join(', ');
                    return mk(R`${how} What is the probability that the number ${ev.w}?`, CA.frac(fav, N),
                        R`Count the ${ev.e} instead: ${shownList} — ${evn.length} of them. \(P=1-\frac{${evn.length}}{${N}}=${fr(fav, N)}\).`,
                        { N, cnt: evn.length });
                },
            },
            {
                id: 'prob-to-count', name: 'From a probability to a count', level: 2,
                gen(rng) {
                    const [n, d] = randFrac(rng, [4, 5, 8, 10, 20, 25, 50, 100]);
                    const kmax = Math.max(1, Math.floor(400 / d));
                    const N = d * rng.int(1, Math.min(kmax, d >= 50 ? 6 : 12));
                    if (N < 12) return this.gen(rng);
                    const ctx = rng.pick([
                        { set: `A bag holds ${N} marbles`, pick: 'One marble is picked at random', A: 'it is red', B: 'it is not red', yes: 'How many red marbles are in the bag?', no: 'How many marbles in the bag are <em>not</em> red?' },
                        { set: `A school has ${N} students`, pick: 'One student is chosen at random', A: 'the student plays an instrument', B: 'the student does not play an instrument', yes: 'How many students play an instrument?', no: 'How many students do <em>not</em> play an instrument?' },
                        { set: `A box holds ${N} light bulbs`, pick: 'One bulb is tested at random', A: 'it is faulty', B: 'it works', yes: 'How many bulbs in the box are faulty?', no: 'How many bulbs in the box work?' },
                        { set: `A jar holds ${N} jelly beans`, pick: 'One is taken at random', A: 'it is lemon', B: 'it is not lemon', yes: 'How many lemon jelly beans are in the jar?', no: 'How many jelly beans are <em>not</em> lemon?' },
                        { set: `A club has ${N} members`, pick: 'One member is chosen at random to win a prize', A: 'the winner is under 12', B: 'the winner is 12 or older', yes: 'How many members are under 12?', no: 'How many members are 12 or older?' },
                    ]);
                    const giveNot = rng.bool(0.4), form = terminates(n, d) ? rng.pick(['frac', 'dec', 'pct']) : 'frac';
                    const askNot = rng.bool(0.3);
                    const shownN = giveNot ? d - n : n, yes = N * n / d;
                    const count = askNot ? N - yes : yes;
                    const q = R`${ctx.set}. ${ctx.pick}. The probability that ${giveNot ? ctx.B : ctx.A} is ${show(shownN, d, form)}. ${askNot ? ctx.no : ctx.yes}`;
                    const p = giveNot ? R`The probability that ${ctx.A} is \(1-${showTex(shownN, d, form)}=${showTex(n, d, form)}\). ` : '';
                    const sol = R`${p}Count: \(${showTex(n, d, form === 'pct' ? 'frac' : form)}\times${N}=${yes}\)${askNot ? R`, so \(${N}-${yes}=${count}\) are not` : ''}.`;
                    return mk(q, CA.num(count), sol, { n, d, N, askNot });
                },
            },
            {
                id: 'x-unknown', name: 'Twice as likely: solve for x', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        // decimals: some outcomes are multiples of x, the others are known
                        const k = rng.int(3, 4), t = rng.int(2, Math.min(3, k - 1)), cols = rng.sample(COLORS, k);
                        const coef = rng.sample([1, 2, 3, 4], t); if (!coef.includes(1)) coef[0] = 1;
                        if (new Set(coef).size < t) return this.gen(rng);
                        const K = sum(coef), xh = rng.int(4, 20), rest = 100 - K * xh;
                        if (rest < 5 * (k - t)) return this.gen(rng);
                        const consts = split(rng, rest, k - t, 5, 60);
                        if (!consts) return this.gen(rng);
                        const rows = cols.map((c, i) => i < t ? { c, a: coef[i] } : { c, h: consts[i - t] });
                        const order = rng.shuffle(rows.slice());
                        const target = rng.pick(rows.filter(r => r.a)), askNot = rng.bool(0.35);
                        const val = target.a * xh, ansH = askNot ? 100 - val : val;
                        const desc = order.map(r => R`\(P(\text{${r.c}})=${r.a ? cx(r.a) : decStr(r.h, 100)}\)`);
                        const q = R`A biased spinner has only the colors ${list(order.map(r => r.c))}. ${list(desc)}. Find the probability that it ${askNot ? 'does <em>not</em> land' : 'lands'} on ${target.c}, as a decimal.`;
                        const sol = R`\(${K}x+${decStr(rest, 100)}=1\), so \(${K}x=${decStr(100 - rest, 100)}\) and \(x=${decStr(xh, 100)}\). \(P(\text{${target.c}})=${target.a === 1 ? '' : target.a + R`\times`}${decStr(xh, 100)}=${decStr(val, 100)}\)${askNot ? R`; not ${target.c}: \(1-${decStr(val, 100)}=${decStr(ansH, 100)}\)` : ''}.`;
                        return mk(q, CA.num(ansH / 100), sol, { kind, rows, target: target.c, askNot });
                    }
                    let w, intro, names;
                    if (kind === 1) {
                        const c = rng.int(2, 4), sub = rng.int(0, 2);
                        if (sub === 0) { w = range(1, 6).map(f => (f % 2 === 0 ? c : 1)); intro = `A biased die is made so that each even number is ${c === 2 ? 'twice' : c === 3 ? 'three times' : 'four times'} as likely as each odd number.`; }
                        else if (sub === 1) { const s = rng.int(1, 6); w = range(1, 6).map(f => (f === s ? c + 1 : 1)); intro = `A biased die is made so that a ${s} is ${c + 1} times as likely as each of the other numbers.`; }
                        else { w = range(1, 6); intro = 'A biased die is made so that the probability of rolling each number is proportional to the number (a 6 is six times as likely as a 1, a 2 twice as likely as a 1, and so on).'; }
                        names = range(1, 6).map(String);
                        const g = rng.int(2, 5);
                        const ev = rng.pick([
                            { w: `a ${g}`, t: f => f === g },
                            { w: 'an even number', t: f => f % 2 === 0 },
                            { w: 'an odd number', t: f => f % 2 === 1 },
                            { w: 'a prime number', t: isPrime },
                            { w: `a number greater than ${g}`, t: f => f > g },
                            { w: `a number that is not ${g}`, t: f => f !== g },
                            { w: 'a 6', t: f => f === 6 },
                        ]);
                        const W = sum(w), fv = sum(range(1, 6).filter(ev.t).map(f => w[f - 1]));
                        const sol = R`Give each face its weight: \(${w.join(', ')}\) times \(x\). Total \(${W}x=1\), so \(x=\frac{1}{${W}}\). ${cap1(ev.w)} gets \(${fq(fv, W)}\).`;
                        return mk(R`${intro} What is the probability of rolling ${ev.w}? Give a fraction in lowest terms.`, CA.frac(fv, W), sol, { kind, w, fav: range(1, 6).filter(ev.t) });
                    }
                    // kind 2: color ratios
                    const cols = rng.sample(COLORS, 3), a = rng.int(2, 4), b = rng.int(2, 5);
                    const chain = rng.bool();
                    w = chain ? [a * b, b, 1] : [a, b, 1];
                    if (!chain && a === b) return this.gen(rng);
                    intro = chain
                        ? R`A spinner has only ${cols[0]}, ${cols[1]} and ${cols[2]} sections. Landing on ${cols[0]} is ${a} times as likely as ${cols[1]}, and ${cols[1]} is ${b} times as likely as ${cols[2]}.`
                        : R`A spinner has only ${cols[0]}, ${cols[1]} and ${cols[2]} sections. Landing on ${cols[0]} is ${a} times as likely as ${cols[2]}, and ${cols[1]} is ${b} times as likely as ${cols[2]}.`;
                    const ti = rng.int(0, 2), askNot = rng.bool(0.4), W = sum(w), fv = askNot ? W - w[ti] : w[ti];
                    const sol = R`Let \(P(\text{${cols[2]}})=x\). Then the three are \(${w.map(cx).join(', ')}\), so \(${W}x=1\) and \(x=\frac1{${W}}\). ${askNot ? R`\(P(\text{not ${cols[ti]}})=1-\frac{${w[ti]}}{${W}}=${fq(fv, W)}\)` : R`\(P(\text{${cols[ti]}})=${fq(fv, W)}\)`}.`;
                    return mk(R`${intro} What is the probability that the spinner ${askNot ? 'does <em>not</em> land' : 'lands'} on ${cols[ti]}? Give a fraction in lowest terms.`, CA.frac(fv, W), sol, { kind, w, ti, askNot });
                },
            },
            {
                id: 'two-complements', name: 'Two complements, one bag', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2), cols = rng.sample(COLORS, 3);
                    if (kind === 1) {
                        const ph = split(rng, 100, 3, 10, 60, 5);
                        const fA = rng.pick(['dec', 'pct']), fB = rng.pick(['dec', 'pct', 'frac']), want = rng.pick(['dec', 'pct', 'frac']);
                        const q = R`A bag holds only ${cols[0]}, ${cols[1]} and ${cols[2]} counters. One counter is picked at random. \(P(\text{not ${cols[0]}})\) is ${show(100 - ph[0], 100, fA)} and \(P(\text{not ${cols[1]}})\) is ${show(100 - ph[1], 100, fB)}. What is the probability of picking ${cols[2]}? Give ${FORM_WORDS[want]}.`;
                        const sol = R`\(P(\text{${cols[0]}})=1-${showTex(100 - ph[0], 100, fA)}=${decStr(ph[0], 100)}\) and \(P(\text{${cols[1]}})=1-${showTex(100 - ph[1], 100, fB)}=${decStr(ph[1], 100)}\). So \(P(\text{${cols[2]}})=1-${decStr(ph[0], 100)}-${decStr(ph[1], 100)}=${decStr(ph[2], 100)}\)${want === 'dec' ? '' : R` \(=${showTex(ph[2], 100, want)}\)`}.`;
                        return mk(q, ansIn(ph[2], 100, want), sol, { kind, ph });
                    }
                    const N = rng.pick([12, 16, 18, 20, 24, 25, 28, 30, 32, 36, 40, 45, 48, 50, 60, 80, 100]);
                    const cnt = split(rng, N, 3, 2, N);
                    if (!cnt) return this.gen(rng);
                    const [r, b, g] = cnt;
                    const fmt = x => (terminates(N - x, N) && rng.bool(0.4) ? show(N - x, N, rng.pick(['dec', 'pct'])) : show(N - x, N, 'frac'));
                    const pR = fmt(r), pB = fmt(b);
                    if (kind === 0) {
                        const q = R`A bag holds ${N} counters: some ${cols[0]}, some ${cols[1]} and the rest ${cols[2]}. For one counter picked at random, \(P(\text{not ${cols[0]}})\) is ${pR} and \(P(\text{not ${cols[1]}})\) is ${pB}. How many ${cols[2]} counters are in the bag?`;
                        const sol = R`\(P(\text{${cols[0]}})=1-${fr(N - r, N)}=${fr(r, N)}\), so there are \(${fr(r, N)}\times${N}=${r}\) ${cols[0]}. Likewise \(${fr(b, N)}\times${N}=${b}\) ${cols[1]}. ${cap1(cols[2])}: \(${N}-${r}-${b}=${g}\).`;
                        return mk(q, CA.num(g), sol, { kind, N, cnt });
                    }
                    const q = R`A bag holds only ${cols[0]}, ${cols[1]} and ${cols[2]} counters, and ${g} of them are ${cols[2]}. For one counter picked at random, \(P(\text{not ${cols[0]}})\) is ${pR} and \(P(\text{not ${cols[1]}})\) is ${pB}. How many counters are in the bag?`;
                    const sol = R`\(P(\text{${cols[0]}})=${fr(r, N)}\) and \(P(\text{${cols[1]}})=${fr(b, N)}\), so \(P(\text{${cols[2]}})=1-${fr(r, N)}-${fr(b, N)}=${fr(g, N)}\). The ${g} ${cols[2]} counters are \(${fr(g, N)}\) of the bag, so there are \(${g}\div${fr(g, N)}=${N}\) counters.`;
                    return mk(q, CA.num(N), sol, { kind, N, cnt });
                },
            },
            {
                id: 'raffle', name: 'Raffles: work backwards from "not"', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2), [A, B] = rng.sample(NAMES, 2);
                    if (kind === 0) {
                        const N = rng.pick([40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500]), k = rng.int(1, Math.floor(N / 8));
                        const form = terminates(N - k, N) ? rng.pick(['pct', 'pct', 'dec', 'dec', 'frac']) : 'frac';
                        const q = R`In a raffle, one winning ticket is drawn at random from all the tickets sold. ${A} bought ${k} ticket${k > 1 ? 's' : ''}, and the probability that ${A} does <em>not</em> win is ${show(N - k, N, form)}. How many tickets were sold?`;
                        const sol = R`\(P(\text{${A} wins})=1-${showTex(N - k, N, form)}=${fr(k, N)}\). So ${k} ticket${k > 1 ? 's are' : ' is'} \(${fr(k, N)}\) of all tickets: \(${k}\div${fr(k, N)}=${N}\).`;
                        return mk(q, CA.num(N), sol, { kind, N, k });
                    }
                    if (kind === 1) {
                        const N = rng.pick([100, 200, 250, 300, 400, 500, 1000]), a = rng.int(2, N / 10), b = rng.int(2, N / 10);
                        if (a === b || !terminates(a, N) || !terminates(b, N) || (100 * a / N) % 0.5 || (100 * b / N) % 0.5) return this.gen(rng);
                        const fa = rng.pick(['pct', 'dec']), fb = rng.pick(['pct', 'dec']);
                        const q = R`One winning ticket is drawn from all the raffle tickets sold. The probability that ${A} does <em>not</em> win is ${show(N - a, N, fa)}, and the probability that ${B} does <em>not</em> win is ${show(N - b, N, fb)}. Together they bought ${a + b} tickets. How many tickets were sold?`;
                        const sol = R`${A} wins with probability \(${decStr(a, N)}\) and ${B} with \(${decStr(b, N)}\), so together they hold \(${decStr(a + b, N)}\) of all tickets. \(${a + b}\div${decStr(a + b, N)}=${N}\).`;
                        return mk(q, CA.num(N), sol, { kind, N, a, b });
                    }
                    for (;;) {
                        const N = rng.int(4, 40) * 5, k = rng.int(1, 10), d = rng.pick([4, 5, 8, 10, 20, 25]), n = rng.int(1, d - 1);
                        if (k / N >= n / d || CA.gcd(n, d) !== 1) continue;
                        const num = n * N - d * k;           // (k + y)/(N + y) = n/d  →  y(d − n) = nN − dk
                        if (num % (d - n)) continue;
                        const y = num / (d - n);
                        if (y < 1 || y > 60) continue;
                        const form = rng.pick(['pct', 'dec', 'frac']);
                        const q = R`${N} raffle tickets have been sold so far, and ${A} has ${k} of them. One winning ticket will be drawn. How many <em>more</em> tickets must ${A} buy so that the probability that ${A} does <em>not</em> win becomes ${show(d - n, d, form)}? (Nobody else buys any more.)`;
                        const sol = R`${A} needs \(P(\text{win})=${fr(n, d)}\). After buying \(y\) more: \(\frac{${k}+y}{${N}+y}=${fr(n, d)}\). With \(y=${y}\): \(\frac{${k + y}}{${N + y}}=${fr(k + y, N + y)}\). ✓ The total grows too!`;
                        return mk(q, CA.num(y), sol, { kind, N, k, n, d });
                    }
                },
            },
        ],

        assignment: [
            ['convert-forms', 3], ['to-fraction', 3], ['complement-basic', 3], ['not-event', 3], ['which-valid', 3],
            ['missing-table', 4], ['pie-missing', 3], ['mixed-missing', 3], ['complement-forms', 3], ['order-probs', 4], ['not-count', 3], ['prob-to-count', 3],
            ['x-unknown', 4], ['two-complements', 4], ['raffle', 4],
        ],
    });
})();
