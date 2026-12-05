/* Math Olympiad — Session 16: Logic & Number Puzzles */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const sum = a => a.reduce((x, y) => x + y, 0);
    const prod = a => a.reduce((x, y) => x * y, 1);
    const NAMES = ['Mia', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha', 'Alpha', 'Beta', 'Gamma', 'Delta'];
    const ord = k => `${k}${k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th'}`;
    const TIMES = ['', 'once', 'twice'];

    /** Every arrangement (permutation) of an array. */
    function perms(arr) {
        if (arr.length <= 1) return [arr.slice()];
        const out = [];
        arr.forEach((x, i) => { for (const p of perms(arr.slice(0, i).concat(arr.slice(i + 1)))) out.push([x, ...p]); });
        return out;
    }
    /** Every multiset of size k from 1..maxFace, as non-decreasing arrays. */
    function multisets(k, maxFace, lo = 1) {
        if (k === 0) return [[]];
        const out = [];
        for (let v = lo; v <= maxFace; v++) for (const rest of multisets(k - 1, maxFace, v)) out.push([v, ...rest]);
        return out;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** Number boxes: each box has three numbers on top and one below. */
    function numberBoxes(boxes) {
        const cw = 20, ch = 22, gap = 9, bw = 3 * cw;
        const W = boxes.length * (bw + gap) - gap + 4, H = 2 * ch + 4;
        let b = '';
        boxes.forEach((bx, i) => {
            const x = 2 + i * (bw + gap), y = 2;
            b += F.rect(x, y, bw, 2 * ch, { fill: '#fff' });
            b += F.line(x, y + ch, x + bw, y + ch);
            for (let k = 1; k < 3; k++) b += F.line(x + k * cw, y, x + k * cw, y + ch);
            bx.top.forEach((v, k) => { b += F.text(x + k * cw + cw / 2, y + ch / 2 + 4.5, v); });
            const hid = !/^\d+$/.test(String(bx.bottom));
            b += F.text(x + bw / 2, y + ch * 1.5 + 4.5, bx.bottom, { italic: hid, bold: hid, fill: hid ? ACCENT : INK });
        });
        return F.svg(W, H, b, { label: 'number boxes' });
    }

    // Magic triangles. Circles: corners first (top, bottom-left, bottom-right), then the
    // in-between circles of side top–left, side left–right, side right–top.
    const SIDES = { 3: [[0, 3, 1], [1, 4, 2], [2, 5, 0]], 4: [[0, 3, 4, 1], [1, 5, 6, 2], [2, 7, 8, 0]] };
    function triFig(labels, perSide = 3) {
        const A = [95, 20], B = [20, 150], C = [170, 150], r = 13;
        const along = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
        const pts = [A, B, C];
        const ts = perSide === 3 ? [1 / 2] : [1 / 3, 2 / 3];
        for (const [P, Q] of [[A, B], [B, C], [C, A]]) for (const t of ts) pts.push(along(P, Q, t));
        let b = F.poly([A, B, C]);
        pts.forEach((p, i) => {
            const v = labels[i] == null ? '' : String(labels[i]);
            b += F.circle(p[0], p[1], r, { fill: v === '?' ? '#ffe8d9' : v ? FILL : '#fff' });
            if (v) b += F.text(p[0], p[1] + 4.5, v, { bold: true, fill: v === '?' ? ACCENT : INK });
        });
        return F.svg(190, 170, b, { label: 'magic triangle' });
    }
    const triCache = {};
    /** All arrangements of `set` on a triangle, grouped by side sum. For 9 circles only sums and counts. */
    function triangleSums(set, perSide) {
        const key = set.join(',') + '/' + perSide;
        if (triCache[key]) return triCache[key];
        const sides = SIDES[perSide], by = {};
        for (const p of perms(set)) {
            const s = sides.map(sd => sum(sd.map(i => p[i])));
            if (s[0] !== s[1] || s[1] !== s[2]) continue;
            (by[s[0]] = by[s[0]] || []).push(perSide === 3 ? p : null);
        }
        return (triCache[key] = by);
    }

    /** Side sums that work for `set` on a triangle with k circles per side: { sum: one arrangement }.
     *  Arrangement order: corners (top, bottom-left, bottom-right), then the middles of sides top–left, left–right, right–top. */
    function triangleWays(set, k) {
        const key = set.join(',') + '#' + k;
        if (triCache[key]) return triCache[key];
        const combos = (a, n, s = 0) => (n ? a.slice(s).flatMap((x, i) => combos(a, n - 1, s + i + 1).map(r => [x, ...r])) : [[]]);
        const tot = sum(set), out = {};
        for (const c of combos(set, 3)) {
            if ((tot + sum(c)) % 3) continue;
            const S = (tot + sum(c)) / 3, rest = set.filter(x => !c.includes(x));
            for (const [A, B, C] of [[c[0], c[1], c[2]], [c[0], c[2], c[1]], [c[1], c[0], c[2]]]) {
                const need = [S - A - B, S - B - C, S - C - A];
                if (k === 3) {
                    if (need.slice().sort((x, y) => x - y).join() === rest.slice().sort((x, y) => x - y).join()) out[S] = out[S] || [A, B, C, ...need];
                    continue;
                }
                for (const p of combos(rest, 2)) if (sum(p) === need[0]) {
                    const r2 = rest.filter(x => !p.includes(x));
                    for (const q of combos(r2, 2)) if (sum(q) === need[1]) out[S] = out[S] || [A, B, C, ...p, ...q, ...r2.filter(x => !q.includes(x))];
                }
            }
        }
        return (triCache[key] = out);
    }

    /** A pyramid of bricks: rows top first, each a list of labels ('' = empty). */
    function pyramid(rows) {
        const w = 40, h = 24, n = rows.length, W = n * w + 4, H = n * h + 4;
        let b = '';
        rows.forEach((row, i) => {
            const x0 = 2 + (n - row.length) * w / 2;
            row.forEach((v, k) => {
                const s = String(v);
                b += F.rect(x0 + k * w, 2 + i * h, w, h, { fill: s === '?' ? '#ffe8d9' : s ? FILL : '#fff' });
                if (s) b += F.text(x0 + k * w + w / 2, 2 + i * h + h / 2 + 4.5, s, { bold: true, fill: s === '?' ? ACCENT : INK });
            });
        });
        return F.svg(W, H, b, { label: 'number pyramid' });
    }
    /** Build every row of an addition pyramid from the bottom row. Returns rows top first. */
    function pyrRows(bottom) {
        const rows = [bottom];
        while (rows[0].length > 1) rows.unshift(rows[0].slice(1).map((v, i) => v + rows[0][i]));
        return rows;
    }

    /** A 3×3 grid of labels. */
    function square3(cells) {
        const s = 34, b = cells.map((v, i) => {
            const x = 2 + (i % 3) * s, y = 2 + Math.floor(i / 3) * s, t = v == null ? '' : String(v);
            return F.rect(x, y, s, s, { fill: t === '?' ? '#ffe8d9' : t ? FILL : '#fff' }) +
                (t ? F.text(x + s / 2, y + s / 2 + 5, t, { bold: true, size: 15, fill: t === '?' ? ACCENT : INK }) : '');
        }).join('');
        return F.svg(3 * s + 4, 3 * s + 4, b, { label: 'magic square' });
    }
    // A magic square from its centre c and two shifts x, y. COEF[i] = [c, x, y] multipliers of cell i.
    const COEF = [[1, 0, -1], [1, 1, 1], [1, -1, 0], [1, -1, 1], [1, 0, 0], [1, 1, -1], [1, 1, 0], [1, -1, -1], [1, 0, 1]];
    const magic = (c, x, y) => COEF.map(([a, p, q]) => a * c + p * x + q * y);
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    const CELLNAME = ['top-left', 'top-middle', 'top-right', 'middle-left', 'center', 'middle-right', 'bottom-left', 'bottom-middle', 'bottom-right'];

    /** Column addition, subtraction or multiplication with some digits hidden in boxes. */
    function columnFig(rows, op) {
        // rows: [top, second, result] as arrays of chars ('□' for a box), right-aligned
        const cw = 20, ch = 26, cols = Math.max(...rows.map(r => r.length)) + 1;
        const W = cols * cw + 8, H = 3 * ch + 10;
        let b = '';
        rows.forEach((row, r) => {
            const y = 4 + r * ch + (r === 2 ? 6 : 0);
            row.forEach((d, k) => {
                const x = 4 + (cols - row.length + k) * cw;
                if (d === '□') b += F.rect(x + 2, y + 2, cw - 4, ch - 4, { fill: '#ffe8d9', stroke: ACCENT });
                else b += F.text(x + cw / 2, y + ch / 2 + 6, d, { size: 17 });
            });
        });
        b += F.text(4 + cw / 2, 4 + ch + ch / 2 + 6, op, { size: 17 });
        b += F.line(4, 4 + 2 * ch + 3, W - 4, 4 + 2 * ch + 3, { width: 2 });
        return F.svg(W, H, b, { label: 'calculation with missing digits' });
    }

    // ── Number-box rules ─────────────────────────────────────────────────
    const RULES = [
        { f: (a, b, c) => a * b + c, t: (a, b, c) => R`${a}\times${b}+${c}`, d: 'first × second + third' },
        { f: (a, b, c) => a * b - c, t: (a, b, c) => R`${a}\times${b}-${c}`, d: 'first × second − third' },
        { f: (a, b, c) => a + b * c, t: (a, b, c) => R`${a}+${b}\times${c}`, d: 'first + second × third' },
        { f: (a, b, c) => a * c + b, t: (a, b, c) => R`${a}\times${c}+${b}`, d: 'first × third + second' },
        { f: (a, b, c) => a * c - b, t: (a, b, c) => R`${a}\times${c}-${b}`, d: 'first × third − second' },
        { f: (a, b, c) => b * c - a, t: (a, b, c) => R`${b}\times${c}-${a}`, d: 'second × third − first' },
        { f: (a, b, c) => (a + b) * c, t: (a, b, c) => R`(${a}+${b})\times${c}`, d: '(first + second) × third' },
        { f: (a, b, c) => a * (b + c), t: (a, b, c) => R`${a}\times(${b}+${c})`, d: 'first × (second + third)' },
        { f: (a, b, c) => (a - b) * c, t: (a, b, c) => R`(${a}-${b})\times${c}`, d: '(first − second) × third' },
    ];
    // Rules a solver might also try: if one of these fits the three boxes too, the puzzle is ambiguous.
    const TRY = RULES.concat([
        { f: (a, b, c) => a + b + c }, { f: (a, b, c) => a + b - c }, { f: (a, b, c) => a * b * c },
        { f: (a, b, c) => a - b + c }, { f: (a, b, c) => b * c + a - 0 }, { f: (a, b, c) => 10 * a + b - c }, { f: (a, b, c) => a * b + b * c },
    ]);
    // …and every rule a student could build from the three numbers in any order with two of +, −, × (and brackets).
    {
        const OPS = [(x, y) => x + y, (x, y) => x - y, (x, y) => x * y], ORD = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
        for (const [i, j, k] of ORD) for (const p of OPS) for (const q of OPS) {
            TRY.push({ f: (...v) => q(p(v[i], v[j]), v[k]) }, { f: (...v) => p(v[i], q(v[j], v[k])) });
        }
    }

    const SAMPLE_BOXES = ['2,4,3', '3,2,7', '5,5,1', '7,2,3'];

    // ── Fewest rolls with a product ──────────────────────────────────────
    function fewest(P, maxFace) {
        const memo = {};
        const go = p => {
            if (p === 1) return [];
            if (memo[p] !== undefined) return memo[p];
            let best = null;
            for (let f = maxFace; f >= 2; f--) if (p % f === 0) {
                const r = go(p / f);
                if (r && (!best || r.length + 1 < best.length)) best = [f, ...r];
            }
            return (memo[p] = best);
        };
        return go(P);
    }
    const primeFactors = n => { const out = []; for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; } return out; };

    // ── Tutorial examples, computed ──────────────────────────────────────
    const T6 = triangleSums([2, 3, 4, 5, 6, 7], 3);
    const tri9 = T6[12][0], tri12 = T6[15][0];
    const EXB = [{ top: [3, 1, 4], r: 7 }, { top: [2, 5, 3], r: 13 }, { top: [6, 2, 5], r: 17 }, { top: [4, 3, 6] }];
    if (EXB.slice(0, 3).some(b => b.top[0] * b.top[1] + b.top[2] !== b.r)) throw new Error('Lesson 16: tutorial number boxes are wrong');
    const EX4 = [[1, 3, 2], [2, 2, 5], [4, 1, 3], [3, 2, 4]];
    const ambiguous = (rule, bx) => TRY.some(r => bx.slice(0, 3).every(t => r.f(...t) === rule.f(...t)) && r.f(...bx[3]) !== rule.f(...bx[3]));
    if (ambiguous(RULES[6], EX4) || ambiguous(RULES[0], EXB.map(b => b.top))) throw new Error('Lesson 16: example boxes fit two rules');
    const PYR = pyrRows([3, 5, 2, 6]);
    const MS = magic(8, 3, -2);          // centre 8

    CA.register({
        id: 16,

        tutorial: [
            {
                h: 'How to attack a puzzle',
                html: R`
                <p>Logic and number puzzles look different every time, but good puzzle solvers use the same few moves:</p>
                <ul>
                    <li><strong>Write down every fact.</strong> Put the clues in a list or a table, so none is forgotten.</li>
                    <li><strong>Start where there is the least choice.</strong> A clue like "the product is 75" allows only a few
                        possibilities, so begin there, not with "the sum is 13" (which allows many).</li>
                    <li><strong>Guess and check — then learn from the check.</strong> A wrong guess still tells you whether to go
                        bigger or smaller.</li>
                    <li><strong>List systematically.</strong> When the possibilities are few, write <em>all</em> of them in order
                        (smallest first) and cross out the ones that break a rule.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> A puzzle answer must fit <em>every</em> clue. Finding something that
                    fits one clue is not enough: always check the answer against all of them.</div>`,
            },
            {
                h: 'Magic triangles: the corners are counted twice',
                html: R`
                <p>Put the numbers 2 to 7 in the circles so that each side of the triangle adds up to the same number.
                   Try it before reading on!</p>
                ${F.row(F.cap(triFig(tri9), 'Each side adds to 12'), F.cap(triFig(tri12), 'Each side adds to 15'))}
                <p>Here is the trick. Add up all three sides. Every number is used once, except the three <strong>corner</strong>
                   numbers, which sit on two sides each and are counted twice:</p>
                <div class="ca-formula">\[ 3 \times \text{side sum} = 27 + \text{corners} \]</div>
                <p>(27 is \(2+3+4+5+6+7\), the total of all six numbers.)</p>
                <ul>
                    <li>Side sum 12: \(36 = 27 + \text{corners}\), so the corners add to 9 — they must be 2, 3, 4.</li>
                    <li>Side sum 15: \(45 = 27 + \text{corners}\), so the corners add to 18 — they must be 5, 6, 7.</li>
                    <li>Smallest corners \(2+3+4=9\) give the smallest side sum 12; largest corners \(5+6+7=18\) give the largest, 15.
                        Sums 13 and 14 work too, so there are 4 possible side sums.</li>
                </ul>
                <div class="ca-tip"><strong>Then fill the middles.</strong> Once you know the corners, each middle circle is
                   "side sum minus its two corners". For side sum 12 with corners 2, 3, 4, the middle between 2 and 3 is
                   \(12-2-3=7\).</div>
                <p>The same trick works with 9 circles (four on each side). With 1 to 9: \(3\times\text{side sum} = 45 + \text{corners}\).</p>`,
            },
            {
                h: 'Number cubes: products and sums',
                html: R`
                <p>A number cube shows 1, 2, 3, 4, 5 or 6. Contest puzzles tell you the <strong>product</strong> of some rolls
                   and ask what was rolled. Start with the product, because it allows very few choices.</p>
                <p><em>Four rolls, all different, product 120, sum 14.</em> Break 120 into prime factors:
                   \(120 = 2\times2\times2\times3\times5\). The 5 must be a roll by itself (no face is 10 or more). The other
                   three <em>different</em> faces multiply to 24 (1 is allowed: it does not change the product):</p>
                <table>
                    <tr><th>Four different faces</th><th>Product</th><th>Sum</th></tr>
                    <tr><td>1, 4, 5, 6</td><td>120</td><td>16 ✗</td></tr>
                    <tr><td>2, 3, 4, 5</td><td>120</td><td>14 ✓</td></tr>
                    <tr><td>2, 2, 5, 6</td><td>120</td><td>not different ✗</td></tr>
                </table>
                <p>So the rolls were 2, 3, 4 and 5. The product alone left two choices; the sum picked one.</p>
                <div class="ca-key"><strong>Fewest rolls for a product.</strong> Use the biggest faces you can: each roll should
                   "eat" as much of the product as possible. \(100 = 5\times 5\times 4\) needs only 3 rolls; 2 rolls are not
                   enough because \(6\times6=36<100\).</div>
                <div class="ca-warn"><strong>Trap.</strong> A 7 or a 9 can never be rolled. If the product has a prime factor
                   bigger than 5 (like 7 or 11), it is impossible. And 1s can be added to any list without changing the
                   product — read carefully whether the numbers must be different.</div>`,
            },
            {
                h: 'Hidden rules in number boxes',
                html: R`
                <p>In each box the three numbers on top make the number below by the same rule. Find the rule, then use it.</p>
                ${F.row(numberBoxes(EXB.map(b => ({ top: b.top, bottom: b.r === undefined ? 'N' : b.r }))))}
                <ol>
                    <li><strong>Try adding first.</strong> \(3+1+4=8\ne7\) and \(6+2+5=13\ne17\), so the rule is not "add them all".</li>
                    <li><strong>Look at the size.</strong> 17 from 6, 2, 5 is a bit bigger than the sum, so there is probably one
                        multiplication. \(6\times2=12\), and \(12+5=17\). Guess: <strong>first × second + third</strong>.</li>
                    <li><strong>Test the guess on every box.</strong> \(3\times1+4=7\) ✓, \(2\times5+3=13\) ✓, \(6\times2+5=17\) ✓.</li>
                    <li><strong>Use it.</strong> \(N=4\times3+6=18\).</li>
                </ol>
                <div class="ca-warn"><strong>Trap.</strong> The rule <em>first + second × third</em> also fits the first box
                   (\(3+1\times4=7\)) but not the second (\(2+5\times3=17\ne13\)). One box proves nothing: test every box.</div>
                <div class="ca-tip"><strong>A tidy method.</strong> Make a short list of rules (\(a\times b+c\), \(a\times b-c\),
                    \(a+b\times c\), \((a+b)\times c\), \(a\times c+b\), …) and test each one on the <em>first</em> box only. Only
                    the survivors get tested on the second box, and so on.</div>`,
            },
            {
                h: 'Number pyramids and magic squares',
                html: R`
                <p>In an <strong>addition pyramid</strong> each brick is the sum of the two bricks under it.</p>
                ${F.row(F.cap(pyramid(PYR), 'Each brick = the two below added'))}
                <p>Look at how often each bottom number reaches the top: \(${PYR[0][0]} = ${PYR[3][0]} + 3\times${PYR[3][1]} + 3\times${PYR[3][2]} + ${PYR[3][3]}\).
                   The bottom numbers are counted <strong>1, 3, 3, 1</strong> times (with five on the bottom: 1, 4, 6, 4, 1).
                   This lets you find a missing bottom number straight from the top.</p>
                <p>In a <strong>magic square</strong> every row, column and diagonal has the same sum, the <em>magic sum</em>.</p>
                ${F.row(F.cap(square3(MS), 'Magic sum ' + 3 * MS[4]))}
                <div class="ca-key"><strong>Two facts about 3×3 magic squares.</strong>
                    <ul>
                        <li>Magic sum \(= 3 \times\) the center number. (Here \(3\times${MS[4]}=${3 * MS[4]}\).)</li>
                        <li>Two numbers opposite each other through the center add up to \(2\times\) the center. (Here
                            \(${MS[0]}+${MS[8]}=${MS[0] + MS[8]}\).)</li>
                    </ul></div>`,
            },
            {
                h: 'Clue puzzles: who, which, what number',
                html: R`
                <p>"I am a 3-digit number. My digits add to 12. My hundreds digit is twice my ones digit. I am odd…" — and
                   "Five runners finished a race. Ann finished ahead of Ben…" Both kinds are solved the same way.</p>
                <ul>
                    <li><strong>Use the strongest clue first</strong> to make a short list. "Hundreds digit is twice the ones digit"
                        leaves only ones digits 1 to 4 (hundreds 2, 4, 6, 8).</li>
                    <li><strong>Cross out</strong> with each other clue. "I am odd" leaves ones digits 1 and 3 → 2_1 and 6_3. Digits
                        add to 12: \(2+t+1=12\) gives \(t=9\) (291); \(6+t+3=12\) gives \(t=3\) (633).</li>
                    <li>Still two left? There must be another clue! A good puzzle has exactly one answer.</li>
                </ul>
                <div class="ca-tip"><strong>Order puzzles:</strong> draw five blanks <code>_ _ _ _ _</code> from 1st to 5th. Place
                   anybody whose position is given first; then "right after" clues glue two people together, and "ahead of"
                   clues only say left or right.</div>
                <div class="ca-warn"><strong>Number cube fact.</strong> On a standard number cube the opposite faces add up to 7
                   (1–6, 2–5, 3–4). In a stack of cubes, every cube's top and bottom together make 7.</div>`,
            },
        ],

        summary: [
            { topic: 'Puzzle habits', points: [
                'List every clue; begin with the one that allows the fewest choices.',
                'Guess, check, and use what the check tells you.',
                'An answer must fit every clue — check it at the end.',
            ] },
            { topic: 'Magic shapes', points: [
                R`Triangle with 6 circles: \(3\times\text{side} = \text{total} + \text{corners}\).`,
                R`Magic square: magic sum \(=3\times\) center; opposite numbers add to \(2\times\) center.`,
                'Addition pyramid: bottom numbers count 1, 3, 3, 1 (or 1, 4, 6, 4, 1) times in the top.',
            ] },
            { topic: 'Number cubes', points: [
                'Factor the product into primes; share the factors among the rolls.',
                'Fewest rolls: use the biggest faces (6, 5, 4, …). Opposite faces add to 7.',
            ] },
            { topic: 'Hidden rules', points: [
                'Adding does not fit? Try a multiplication plus or minus the third number.',
                'Test each rule on the first box, then the survivors on the next.',
            ] },
        ],

        examples: [
            {
                title: 'A magic triangle',
                q: 'Place the numbers 2 to 7 in the circles so that each side adds up to 13. What do the three corner numbers add up to?',
                fig: triFig(['', '', '', '', '', '']),
                steps: [
                    R`Adding the three sides counts each corner twice: \(3\times13 = 27 + \text{corners}\).`,
                    R`So the corners add up to \(39-27=12\).`,
                    R`One way to finish: corners ${T6[13][0].slice(0, 3).join(', ')} (top, bottom-left, bottom-right); then each middle is 13 minus its two corners: ${T6[13][0].slice(3).join(', ')} (left side, bottom, right side).`,
                ],
                answer: '12',
            },
            {
                title: 'Rolls with a given product and sum',
                q: 'Gamma rolled a number cube 3 times and got three different numbers. Their product was 60 and their sum was 13. What was the largest number rolled?',
                steps: [
                    R`\(60 = 2\times2\times3\times5\). No face is 10 or more, so 5 must be one roll by itself.`,
                    R`The other two different rolls multiply to \(60\div5=12\): either 2 and 6, or 3 and 4.`,
                    R`Sums: \(5+2+6=13\) ✓ and \(5+3+4=12\) ✗. The rolls were 2, 5 and 6.`,
                ],
                answer: '6',
            },
            {
                title: 'Fewest rolls',
                q: 'Delta rolled a number cube several times. The product of her numbers was 150. What is the least number of times she could have rolled?',
                steps: [
                    R`Two rolls give at most \(6\times6=36<150\), so 2 rolls are not enough.`,
                    R`Use big faces: \(150 = 6\times5\times5\). That is 3 rolls.`,
                ],
                answer: '3 rolls',
            },
            {
                title: 'Number boxes',
                q: 'In each box the three numbers on top give the number below by the same rule. Find N.',
                fig: numberBoxes(EX4.map((t, i) => ({ top: t, bottom: i === 3 ? 'N' : RULES[6].f(...t) }))),
                steps: [
                    R`Adding: \(${EX4[0].join('+')}=${sum(EX4[0])}\ne${RULES[6].f(...EX4[0])}\). Not the rule.`,
                    R`First × second + third: \(${RULES[0].t(...EX4[0])}=${RULES[0].f(...EX4[0])}\ne${RULES[6].f(...EX4[0])}\) ✗. First + second × third: \(${RULES[2].t(...EX4[0])}=${RULES[2].f(...EX4[0])}\) ✗.`,
                    R`(First + second) × third: \(${RULES[6].t(...EX4[0])}=${RULES[6].f(...EX4[0])}\) ✓, \(${RULES[6].t(...EX4[1])}=${RULES[6].f(...EX4[1])}\) ✓, \(${RULES[6].t(...EX4[2])}=${RULES[6].f(...EX4[2])}\) ✓.`,
                    R`So \(N=${RULES[6].t(...EX4[3])}=${RULES[6].f(...EX4[3])}\).`,
                ],
                answer: String(RULES[6].f(...EX4[3])),
            },
            {
                title: 'A magic square',
                q: 'In this magic square every row, column and diagonal has the same sum. What number goes in the shaded square?',
                fig: square3([MS[0], '', MS[2], '', MS[4], '', '', '', '?']),
                steps: [
                    R`The center is ${MS[4]}. Opposite numbers through the center add to \(2\times${MS[4]}=${2 * MS[4]}\).`,
                    R`The shaded square is opposite ${MS[0]}: \(${2 * MS[4]}-${MS[0]}=${MS[8]}\).`,
                    R`Check: the magic sum is \(3\times${MS[4]}=${3 * MS[4]}\), and the diagonal \(${MS[0]}+${MS[4]}+${MS[8]}=${MS[0] + MS[4] + MS[8]}\) ✓.`,
                ],
                answer: String(MS[8]),
            },
            {
                title: 'A missing number in a pyramid',
                q: 'Each brick is the sum of the two bricks below it. Find the missing bottom number.',
                fig: pyramid([[PYR[0][0]], ['', ''], ['', '', ''], [PYR[3][0], '?', PYR[3][2], PYR[3][3]]]),
                steps: [
                    R`The bottom numbers reach the top 1, 3, 3, 1 times: \(\text{top} = a + 3b + 3c + d\).`,
                    R`\(${PYR[0][0]} = ${PYR[3][0]} + 3x + 3\times${PYR[3][2]} + ${PYR[3][3]} = 3x + ${PYR[3][0] + 3 * PYR[3][2] + PYR[3][3]}\).`,
                    R`\(3x = ${PYR[0][0] - PYR[3][0] - 3 * PYR[3][2] - PYR[3][3]}\), so \(x=${PYR[3][1]}\).`,
                ],
                answer: String(PYR[3][1]),
            },
        ],

        practice: [
            {
                id: 'sum-product-pair', name: 'Two numbers from sum and product', level: 1,
                gen(rng) {
                    for (;;) {
                        const a = rng.int(2, 25), b = rng.int(2, 25);
                        if (a === b) continue;
                        const big = Math.max(a, b), small = Math.min(a, b);
                        const v = rng.int(0, 3);
                        if (v === 0) return {
                            q: `Two whole numbers add up to ${a + b} and multiply to ${a * b}. What is the larger number?`,
                            ans: CA.num(big),
                            sol: R`Try pairs that add to ${a + b} until the product is ${a * b}: \(${small}\times${big}=${a * b}\). The larger is ${big}.`,
                        };
                        if (v === 1) return {
                            q: `Two whole numbers have a sum of ${a + b} and a product of ${a * b}. What is their difference?`,
                            ans: CA.num(big - small),
                            sol: R`The numbers are ${small} and ${big} (\(${small}+${big}=${a + b}\), \(${small}\times${big}=${a * b}\)). Difference \(${big}-${small}=${big - small}\).`,
                        };
                        if (v === 2) return {
                            q: `The product of two whole numbers is ${a * b} and one is ${big - small} more than the other. What is their sum?`,
                            ans: CA.num(a + b),
                            sol: R`List factor pairs of ${a * b} and find the pair ${big - small} apart: ${small} and ${big}. Sum \(${a + b}\).`,
                        };
                        const nm = rng.pick(NAMES);
                        return {
                            q: `${nm} thinks of two whole numbers. Their sum is ${a + b} and their product is ${a * b}. What is the smaller number?`,
                            ans: CA.num(small),
                            sol: R`\(${small}+${big}=${a + b}\) and \(${small}\times${big}=${a * b}\). The smaller is ${small}.`,
                        };
                    }
                },
            },
            {
                id: 'balance-swap', name: 'Balance scales', level: 1,
                gen(rng) {
                    const sets = [[['apple', 'apples'], ['pear', 'pears'], ['grape', 'grapes']], [['cup', 'cups'], ['jug', 'jugs'], ['spoon', 'spoons']],
                        [['brick', 'bricks'], ['block', 'blocks'], ['marble', 'marbles']], [['book', 'books'], ['box', 'boxes'], ['pencil', 'pencils']],
                        [['melon', 'melons'], ['orange', 'oranges'], ['plum', 'plums']], [['triangle', 'triangles'], ['circle', 'circles'], ['square', 'squares']]];
                    const w1 = (k, nm) => `${k} ${k === 1 ? nm[0] : nm[1]}`;
                    for (;;) {
                        const [X, Y, Z] = rng.pick(sets);
                        const u = rng.int(2, 9), w = rng.int(2, 9);            // one X weighs u Z, one Y weighs w Z
                        if (u === w) continue;
                        const g = CA.gcd(u, w), cx = w / g, cy = u / g;         // cx X balance cy Y
                        if (cx > 5 || cy > 5) continue;
                        const k = rng.int(2, 6);
                        if (rng.bool(0.25)) {
                            // the other way round: how many X balance some Z?
                            const nz = k * u;
                            return {
                                q: `On a balance, ${w1(cx, X)} balance${cx === 1 ? 's' : ''} ${w1(cy, Y)}, and 1 ${Y[0]} balances ${w1(w, Z)}. How many ${X[1]} balance ${nz} ${Z[1]}?`,
                                ans: CA.num(k),
                                sol: R`${w1(cx, X)} = ${w1(cy, Y)} = \(${cy}\times${w}=${cy * w}\) ${Z[1]}, so 1 ${X[0]} = \(${cy * w}\div${cx}=${u}\) ${Z[1]}. Then \(${nz}\div${u}=${k}\) ${X[1]}.`,
                            };
                        }
                        return {
                            q: `On a balance, ${w1(cx, X)} balance${cx === 1 ? 's' : ''} ${w1(cy, Y)}, and 1 ${Y[0]} balances ${w1(w, Z)}. How many ${Z[1]} balance ${k} ${X[1]}?`,
                            ans: CA.num(k * u),
                            sol: R`${w1(cx, X)} = ${w1(cy, Y)} = \(${cy}\times${w}=${cy * w}\) ${Z[1]}, so 1 ${X[0]} = \(${cy * w}\div${cx}=${u}\) ${Z[1]}. Then ${k} ${X[1]} = \(${k}\times${u}=${k * u}\) ${Z[1]}.`,
                        };
                    }
                },
            },
            {
                id: 'dice-hidden', name: 'Hidden faces of number cubes', level: 1,
                gen(rng) {
                    const k = rng.int(2, 6), t = rng.int(1, 6), v = rng.int(0, 2);
                    if (v === 0) return {
                        q: `${k} standard number cubes (opposite faces add up to 7) are stacked in a tower on a table. The top face shows ${t}. What is the sum of all the faces that cannot be seen — the faces touching each other and the bottom face on the table?`,
                        ans: CA.num(7 * k - t),
                        sol: R`Each cube's top and bottom add to 7, so all tops and bottoms make \(7\times${k}=${7 * k}\). Only the top ${t} is visible: \(${7 * k}-${t}=${7 * k - t}\).`,
                    };
                    if (v === 1) return {
                        q: `A tower of ${k} standard number cubes (opposite faces add up to 7) stands on a table; the top face shows ${t}. You walk all the way around it. What is the sum of all the numbers you can see (the four sides of every cube and the top)?`,
                        ans: CA.num(14 * k + t),
                        sol: R`Each cube has \(1+2+\dots+6=21\) dots; its top and bottom make 7, so its four sides make 14. Sides: \(14\times${k}=${14 * k}\), plus the top ${t}: \(${14 * k + t}\).`,
                    };
                    const b = rng.int(1, 6);
                    return {
                        q: `Two standard number cubes (opposite faces add up to 7) are glued face to face to make a 1-by-2 block. The two outer end faces show ${b} and ${t}. What is the total of all the numbers you can still see on the block (it is held in the air, so every outside face counts)?`,
                        ans: CA.num(42 - (7 - b) - (7 - t)),
                        sol: R`The glued faces are opposite the end faces: \(7-${b}=${7 - b}\) and \(7-${t}=${7 - t}\). All faces make \(2\times21=42\), so you see \(42-${7 - b}-${7 - t}=${42 - (7 - b) - (7 - t)}\).`,
                    };
                },
            },
            {
                id: 'pyramid-top', name: 'Addition pyramid: the top brick', level: 1,
                gen(rng) {
                    const n = rng.pick([3, 4, 4, 5]);
                    const bottom = Array.from({ length: n }, () => rng.int(1, n === 5 ? 9 : 15));
                    const rows = pyrRows(bottom);
                    const labels = rows.map((r, i) => (i === 0 ? ['?'] : i === n - 1 ? r : r.map(() => '')));
                    return {
                        q: 'In this pyramid each brick is the sum of the two bricks directly below it. What number goes in the top brick?',
                        fig: pyramid(labels),
                        ans: CA.num(rows[0][0]),
                        sol: 'Work up row by row: ' + rows.slice(1, -1).reverse().map(r => r.join(', ')).join(', then ') + `, then ${rows[0][0]} at the top.`,
                    };
                },
            },
            {
                id: 'number-box-rule', name: 'Hidden rule in number boxes', level: 2,
                gen(rng) {
                    for (;;) {
                        const rule = rng.pick(RULES);
                        const boxes = Array.from({ length: 4 }, () => [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)]);
                        const vals = boxes.map(t => rule.f(...t));
                        if (vals.some(v => v < 0 || v > 99)) continue;
                        if (boxes.some(t => SAMPLE_BOXES.includes(t.join()))) continue;   // AVOID: the class sample boxes
                        const fits = TRY.filter(r => boxes.slice(0, 3).every((t, i) => r.f(...t) === vals[i]));
                        if (fits.some(r => r.f(...boxes[3]) !== vals[3])) continue;
                        return {
                            q: 'In each box, the three numbers on the top row are used to get the number in the bottom row. The same rule is used in every box. What is the value of <em>N</em>?',
                            fig: numberBoxes(boxes.map((t, i) => ({ top: t, bottom: i === 3 ? 'N' : vals[i] }))),
                            ans: CA.num(vals[3]),
                            sol: R`The rule is ${rule.d}: ` + boxes.slice(0, 3).map((t, i) => m(`${rule.t(...t)}=${vals[i]}`)).join(', ') + R`. So \(N=${rule.t(...boxes[3])}=${vals[3]}\).`,
                        };
                    }
                },
            },
            {
                id: 'triangle-sides', name: 'Magic triangle: corners and gaps', level: 2,
                gen(rng) {
                    const sets = [[1, 2, 3, 4, 5, 6], [2, 3, 4, 5, 6, 7], [3, 4, 5, 6, 7, 8], [2, 4, 6, 8, 10, 12], [1, 3, 5, 7, 9, 11], [4, 5, 6, 7, 8, 9], [5, 6, 7, 8, 9, 10]];
                    const set = rng.pick(sets), by = triangleSums(set, 3), sums = Object.keys(by).map(Number);
                    const S = rng.pick(sums), tot = sum(set);
                    const desc = set[1] - set[0] === 1 ? `the numbers ${set[0]} to ${set[5]}` : `the numbers ${set.join(', ')}`;
                    if (rng.bool(0.45)) return {
                        q: `Place ${desc} in the six circles (one in each) so that the numbers along each side of the triangle add up to ${S}. What is the sum of the three numbers in the corner circles?`,
                        fig: triFig(['', '', '', '', '', '']),
                        ans: CA.num(3 * S - tot),
                        sol: R`Adding the three sides counts the corners twice: \(3\times${S} = ${tot} + \text{corners}\), so the corners add to \(${3 * S}-${tot}=${3 * S - tot}\).`,
                    };
                    for (;;) {
                        const arr = rng.pick(by[S]);
                        const shown = rng.sample([0, 1, 2, 3, 4, 5], 3);
                        const ask = rng.pick([0, 1, 2, 3, 4, 5].filter(i => !shown.includes(i)));
                        // every arrangement with these shown numbers must agree on the asked circle
                        const ok = by[S].filter(p => shown.every(i => p[i] === arr[i]));
                        if (ok.some(p => p[ask] !== arr[ask])) continue;
                        const labels = arr.map((v, i) => (shown.includes(i) ? v : i === ask ? '?' : ''));
                        return {
                            q: `Each of ${desc} goes in one circle so that every side of the triangle adds up to ${S}. Three numbers are already placed. Which number goes in the circle marked ?`,
                            fig: triFig(labels),
                            ans: CA.num(arr[ask]),
                            sol: R`The corners add to \(3\times${S}-${tot}=${3 * S - tot}\) (corners are counted twice). Fill any side missing one number, and use the corner total. One way to finish: corners ${arr.slice(0, 3).join(', ')} and middles ${arr.slice(3).join(', ')}; every side adds to ${S}, and the ? is ${arr[ask]}.`,
                        };
                    }
                },
            },
            {
                id: 'cube-product-sum', name: 'Rolls from a product and a sum', level: 2,
                gen(rng) {
                    for (;;) {
                        const faces = rng.pick([6, 6, 6, 8]), k = rng.pick([3, 3, 4]), diff = rng.bool(0.6);
                        const all = multisets(k, faces).filter(s => !diff || new Set(s).size === k);
                        const pick = rng.pick(all), P = prod(pick), S = sum(pick);
                        if (P < 12 || (P === 48 && S === 13)) continue;   // AVOID: a class sample problem
                        const match = all.filter(s => prod(s) === P && sum(s) === S);
                        if (match.length !== 1) continue;
                        const sameP = all.filter(s => prod(s) === P);
                        if (sameP.length < 2) continue;
                        const ask = rng.pick(['largest', 'smallest', 'even']);
                        const value = ask === 'largest' ? pick[k - 1] : ask === 'smallest' ? pick[0] : pick.filter(x => x % 2 === 0).length;
                        const nm = rng.pick(NAMES);
                        const die = faces === 6 ? 'a number cube (numbers 1 through 6)' : 'an eight-sided die (numbers 1 through 8)';
                        return {
                            q: `${nm} rolled ${die} ${k} times${diff ? ' and got a different number each time' : ' (numbers may repeat)'}. The product of the numbers rolled was ${P} and their sum was ${S}. ` +
                                (ask === 'even' ? 'How many of the rolls were even numbers?' : `What was the ${ask} number rolled?`),
                            ans: CA.num(value),
                            sol: R`List the ways to make ${P} with ${k} rolls: ` + sameP.slice(0, 6).map(s => `${s.join(', ')} (sum ${sum(s)})`).join('; ') + (sameP.length > 6 ? '; …' : '') + `. Only ${pick.join(', ')} has sum ${S}, so the answer is ${value}.`,
                        };
                    }
                },
            },
            {
                id: 'fewest-rolls', name: 'Fewest (or most) rolls for a product', level: 2,
                gen(rng) {
                    for (;;) {
                        const faces = rng.pick([6, 6, 8]);
                        const P = prod(Array.from({ length: rng.int(3, 5) }, () => rng.int(2, faces)));
                        if (P < 30 || P > 5000 || P === 48) continue;   // AVOID: 48 is a class sample problem
                        const best = fewest(P, faces), pf = primeFactors(P);
                        const die = faces === 6 ? 'a number cube (1 through 6)' : 'an eight-sided die (1 through 8)';
                        const nm = rng.pick(NAMES);
                        if (rng.bool(0.3) && pf.length > best.length) return {
                            q: `${nm} rolled ${die} several times and never rolled a 1. The product of the numbers was ${P}. What is the greatest number of times ${nm} could have rolled?`,
                            ans: CA.num(pf.length),
                            sol: R`To get the most rolls, split ${P} into the smallest possible pieces — its prime factors: \(${P}=${pf.join(R`\times`)}\). That is ${pf.length} rolls.`,
                        };
                        return {
                            q: `${nm} rolled ${die} some number of times, and the product of the numbers was ${P}. What is the least number of times ${nm} could have rolled?`,
                            ans: CA.num(best.length),
                            sol: R`Use the biggest faces possible: \(${P}=${best.join(R`\times`)}\), which is ${best.length} rolls. ${best.length - 1} rolls give at most \(${faces}^{${best.length - 1}}=${faces ** (best.length - 1)}\)` + (faces ** (best.length - 1) >= P ? R`, but no ${best.length - 1} faces multiply to exactly ${P}.` : R`\(<${P}\), so fewer is impossible.`),
                        };
                    }
                },
            },
            {
                id: 'digit-clues', name: 'Who am I? Digit clues', level: 2,
                gen(rng) {
                    const clueList = n => {
                        const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10, ds = h + t + o, cs = [];
                        const add = (text, test) => cs.push({ text, test });
                        const dg = x => [Math.floor(x / 100), Math.floor(x / 10) % 10, x % 10];
                        add(`The sum of my digits is ${ds}.`, x => sum(dg(x)) === ds);
                        add(`I am ${n % 2 ? 'odd' : 'even'}.`, x => x % 2 === n % 2);
                        for (const d of [3, 4, 5, 9]) if (n % d === 0) add(`I am a multiple of ${d}.`, x => x % d === 0);
                        if (n % 5) add('I am not a multiple of 5.', x => x % 5 !== 0);
                        if (h === 2 * o) add('My hundreds digit is twice my ones digit.', x => dg(x)[0] === 2 * dg(x)[2]);
                        if (o === 2 * h) add('My ones digit is twice my hundreds digit.', x => dg(x)[2] === 2 * dg(x)[0]);
                        if (t === 2 * o && o) add('My tens digit is twice my ones digit.', x => dg(x)[1] === 2 * dg(x)[2]);
                        if (h === t + o) add('My hundreds digit is the sum of my other two digits.', x => dg(x)[0] === dg(x)[1] + dg(x)[2]);
                        if (o === h + t) add('My ones digit is the sum of my other two digits.', x => dg(x)[2] === dg(x)[0] + dg(x)[1]);
                        if (h < t && t < o) add('My digits get bigger from left to right.', x => { const g = dg(x); return g[0] < g[1] && g[1] < g[2]; });
                        if (h > t && t > o) add('My digits get smaller from left to right.', x => { const g = dg(x); return g[0] > g[1] && g[1] > g[2]; });
                        if (new Set([h, t, o]).size === 3) add('All my digits are different.', x => new Set(dg(x)).size === 3);
                        if (h === o) add('My first and last digits are the same.', x => dg(x)[0] === dg(x)[2]);
                        if (h * t * o) add(`The product of my digits is ${h * t * o}.`, x => prod(dg(x)) === h * t * o);
                        const span = rng.int(2, 4), lo = Math.max(100, Math.floor(n / 100) * 100 - 100 * rng.int(0, span - 1)), hi = Math.min(999, lo + 100 * span - 1);   // always contains n
                        add(`I am between ${lo} and ${hi + 1}.`, x => x > lo && x < hi + 1);
                        add(`My tens digit is ${t % 2 ? 'odd' : 'even'}.`, x => dg(x)[1] % 2 === t % 2);
                        return cs;
                    };
                    for (;;) {
                        const n = rng.int(102, 987);
                        if (n % 100 === 0) continue;
                        const cs = rng.shuffle(clueList(n));
                        let cand = Array.from({ length: 900 }, (_, i) => i + 100), used = [], counts = [900], before = [];
                        for (const c of cs) {
                            const next = cand.filter(c.test);
                            if (next.length === cand.length) continue;
                            before = cand; cand = next; used.push(c); counts.push(cand.length);
                            if (cand.length === 1) break;
                        }
                        if (cand.length !== 1 || used.length < 3 || used.length > 5) continue;
                        return {
                            q: 'I am a 3-digit number. ' + used.map(c => c.text).join(' ') + ' What number am I?',
                            ans: CA.num(n),
                            sol: `Cross out numbers clue by clue: the 3-digit numbers left go ${counts.join(' → ')}.` + (before.length <= 8 ? ` Before the last clue only ${before.join(', ')} remain; the last clue leaves ${n}.` : ` Only ${n} fits every clue.`),
                        };
                    }
                },
            },
            {
                id: 'line-order', name: 'Order puzzles', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { set: 'Five friends ran a race.', ahead: 'finished ahead of', after: 'finished right after', place: k => `finished ${ord(k)}`, q: x => `In what place did ${x} finish?`, mid: 'finished neither first nor last', one: 'runner', names: ['Ann', 'Ben', 'Cal', 'Dee', 'Eva', 'Finn', 'Gus', 'Hana'] },
                        { set: 'Five students stood in a line for lunch (1st is the front).', ahead: 'stood ahead of', after: 'stood right behind', place: k => `was ${ord(k)} in line`, q: x => `What place in line was ${x}?`, mid: 'was neither first nor last', one: 'student', names: ['Ivy', 'Jack', 'Kim', 'Luis', 'Maya', 'Nico', 'Olga', 'Pete'] },
                        { set: 'Five teams — named by colors — finished a quiz contest with different scores (1st = highest score).', ahead: 'scored higher than', after: 'came right after', place: k => `came ${ord(k)}`, q: x => `In what place did ${x} come?`, mid: 'came neither first nor last', one: 'team', names: ['Red', 'Blue', 'Green', 'Gold', 'Gray', 'Pink', 'Teal', 'Navy'] },
                    ]);
                    for (;;) {
                        const who = rng.sample(ctx.names, 5);
                        const order = rng.shuffle(who), pos = x => order.indexOf(x) + 1;
                        const pool = [];
                        for (const x of who) for (const y of who) if (x !== y) {
                            if (pos(x) < pos(y)) pool.push({ text: `${x} ${ctx.ahead} ${y}.`, test: o => o.indexOf(x) < o.indexOf(y), names: [x, y] });
                            if (pos(x) === pos(y) + 1) pool.push({ text: `${x} ${ctx.after} ${y}.`, test: o => o.indexOf(x) === o.indexOf(y) + 1, names: [x, y] });
                            if (x < y && Math.abs(pos(x) - pos(y)) === 2) pool.push({ text: `Exactly one ${ctx.one} was between ${x} and ${y}.`, test: o => Math.abs(o.indexOf(x) - o.indexOf(y)) === 2, names: [x, y] });
                        }
                        for (const x of who) {
                            pool.push({ text: `${x} ${ctx.place(pos(x))}.`, test: o => o.indexOf(x) === pos(x) - 1, names: [x], fixes: x });
                            if (pos(x) > 1 && pos(x) < 5) pool.push({ text: `${x} ${ctx.mid}.`, test: o => o.indexOf(x) > 0 && o.indexOf(x) < 4, names: [x] });
                        }
                        let cand = perms(who), used = [];
                        for (const c of rng.shuffle(pool)) {
                            if (c.fixes && used.some(u => u.fixes)) continue;
                            const next = cand.filter(c.test);
                            if (next.length === cand.length) continue;
                            cand = next; used.push(c);
                            if (cand.length === 1) break;
                        }
                        if (cand.length !== 1 || used.length < 3 || used.length > 6) continue;
                        const target = rng.pick(who.filter(x => !used.some(u => u.fixes === x)));
                        return {
                            q: `${ctx.set} They are ${who.slice(0, 4).join(', ')} and ${who[4]}. ${used.map(c => c.text).join(' ')} ${ctx.q(target)}`,
                            ans: CA.num(pos(target)),
                            sol: `Draw five places and fit the clues together. The only order that works is ${order.join(', ')}, so ${target} is ${ord(pos(target))}.`,
                        };
                    }
                },
            },
            {
                id: 'magic-square', name: 'Magic squares', level: 2,
                gen(rng) {
                    for (;;) {
                        const c = rng.int(5, 20), x = rng.int(-6, 6), y = rng.int(-6, 6);
                        const sq = magic(c, x, y);
                        if (sq.some(v => v < 1) || new Set(sq).size !== 9) continue;
                        if (rng.bool()) {
                            // centre shown: the ? is opposite a shown corner or edge
                            const a = rng.pick([0, 1, 2, 3]), extra = rng.sample([0, 1, 2, 3, 5, 6, 7, 8].filter(i => i !== a && i !== 8 - a), 2);
                            const labels = sq.map((v, i) => (i === 4 || i === a || extra.includes(i) ? v : i === 8 - a ? '?' : ''));
                            return {
                                q: 'In this magic square every row, every column and both diagonals have the same sum. What number belongs in the shaded square?',
                                fig: square3(labels),
                                ans: CA.num(sq[8 - a]),
                                sol: R`The magic sum is \(3\times${c}=${3 * c}\). The line through the ${CELLNAME[a]} square, the center and the shaded square gives \(${3 * c}-${sq[a]}-${c}=${sq[8 - a]}\).`,
                            };
                        }
                        // a full outside line shown, centre hidden
                        const line = rng.pick([[0, 1, 2], [6, 7, 8], [0, 3, 6], [2, 5, 8]]);
                        const other = rng.pick([0, 1, 2, 3, 5, 6, 7, 8].filter(i => !line.includes(i) && !line.includes(8 - i)));
                        const labels = sq.map((v, i) => (line.includes(i) || i === other ? v : i === 8 - other ? '?' : ''));
                        return {
                            q: 'This is a magic square: every row, every column and both diagonals have the same sum. What number belongs in the shaded square?',
                            fig: square3(labels),
                            ans: CA.num(sq[8 - other]),
                            sol: R`The full line gives the magic sum \(${line.map(i => sq[i]).join('+')}=${3 * c}\), so the center is \(${3 * c}\div3=${c}\). The shaded square is opposite ${sq[other]} through the center: \(2\times${c}-${sq[other]}=${sq[8 - other]}\).`,
                        };
                    }
                },
            },
            {
                id: 'triangle-extreme', name: 'Magic triangle: largest and smallest sums', level: 3,
                gen(rng) {
                    const r = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
                    const sets = [
                        r(1, 6), r(2, 7), r(3, 8), r(4, 9), r(5, 10), [1, 3, 5, 7, 9, 11], [2, 4, 6, 8, 10, 12],
                        [1, 2, 3, 4, 5, 7], [1, 2, 3, 4, 6, 7], [1, 2, 3, 5, 6, 7], [1, 2, 4, 5, 6, 7], [1, 3, 4, 5, 6, 7],
                        [2, 3, 4, 5, 6, 8], [1, 2, 3, 4, 6, 8], [3, 4, 5, 6, 7, 9], [2, 3, 4, 6, 7, 8],
                        r(1, 9), r(2, 10), r(3, 11), [1, 3, 5, 7, 9, 11, 13, 15, 17], [1, 2, 3, 4, 5, 6, 7, 8, 10], [1, 2, 3, 4, 5, 6, 7, 9, 10],
                    ];
                    const set = rng.pick(sets), n = set.length, k = n === 6 ? 3 : 4, tot = sum(set);
                    const by = triangleWays(set, k), sums = Object.keys(by).map(Number).sort((a, b) => a - b);
                    const ask = rng.pick(['largest', 'smallest', 'how many', 'corners-largest', 'corners-smallest']);
                    const step = set.every((v, i) => !i || v - set[i - 1] === set[1] - set[0]) && set[1] - set[0] === 1;
                    const desc = step ? `the numbers ${set[0]} to ${set[n - 1]}` : `the numbers ${set.slice(0, -1).join(', ')} and ${set[n - 1]}`;
                    const q = `Each of ${desc} is placed in one of the ${n} circles (one number in each) so that the ${k} numbers along each side of the triangle have the same sum. `;
                    const fig = triFig(Array(n).fill(''), k);
                    const why = R`Adding the three sides counts each corner twice: \(3\times\text{side} = ${tot} + \text{corners}\).`;
                    const show = S => { const a = by[S], mids = a.slice(3); const per = k === 3 ? [[mids[0]], [mids[1]], [mids[2]]] : [mids.slice(0, 2), mids.slice(2, 4), mids.slice(4, 6)];
                        return `corners ${a[0]}, ${a[1]}, ${a[2]}; sides ` + [[a[0], ...per[0], a[1]], [a[1], ...per[1], a[2]], [a[2], ...per[2], a[0]]].map(sd => sd.join(' + ')).join(', ') + ` (each ${S})`; };
                    if (ask === 'how many') return {
                        q: q + 'How many different values can that side sum have?',
                        fig, ans: CA.num(sums.length), topic: 'tri-extreme:' + set.join(),
                        sol: why + ` So the corner total decides the side sum. Trying each choice of corners (the total ${tot} + corners must be a multiple of 3, and the middles must fit) leaves side sums ${sums.join(', ')}: ${sums.length} values. For example: ` + sums.map(S => `${S} — ${show(S)}`).join('; ') + '.',
                    };
                    const big = /largest/.test(ask), S = big ? sums[sums.length - 1] : sums[0], C = 3 * S - tot;
                    const sorted = set.slice().sort((a, b) => a - b), ext = big ? sum(sorted.slice(-3)) : sum(sorted.slice(0, 3));
                    const reason = ext === C ? `The ${big ? 'three largest' : 'three smallest'} numbers as corners add to ${C}, the ${big ? 'most' : 'least'} possible.`
                        : `The ${big ? 'three largest' : 'three smallest'} numbers as corners would add to ${ext}, but ${Math.abs(ext - C) === 1 ? `a corner total of ${ext} would` : `corner totals ${big ? 'from ' + ext + ' down to ' + (C + 1) : 'from ' + ext + ' up to ' + (C - 1)} either`} make ${tot} + corners not a multiple of 3 or leave middle numbers that cannot fit. The ${big ? 'largest' : 'smallest'} corner total that works is ${C}.`;
                    if (/corners/.test(ask)) return {
                        q: q + `The side sum is made as ${big ? 'large' : 'small'} as possible. What is the sum of the three corner numbers?`,
                        fig, ans: CA.num(C), topic: 'tri-extreme:' + set.join(),
                        sol: why + ' ' + reason + ` It gives side \\(${S}\\): ${show(S)}.`,
                    };
                    return {
                        q: q + `What is the ${ask} possible side sum?`,
                        fig, ans: CA.num(S), topic: 'tri-extreme:' + set.join(),
                        sol: why + ' ' + reason + R` Then \(\text{side} = (${tot}+${C})\div3=${S}\), and it can be done: ${show(S)}.`,
                    };
                },
            },
            {
                id: 'rolls-sum-extreme', name: 'Rolls with a product: biggest or smallest sum', level: 3,
                gen(rng) {
                    for (;;) {
                        const k = rng.int(3, 5);
                        const P = prod(Array.from({ length: k }, () => rng.int(1, 6)));
                        const ways = multisets(k, 6).filter(s => prod(s) === P);
                        if (ways.length < 3 || P < 12 || P === 48) continue;   // 48 is a class sample product
                        const sums = ways.map(sum), big = rng.bool();
                        const target = big ? Math.max(...sums) : Math.min(...sums);
                        const best = ways[sums.indexOf(target)];
                        const nm = rng.pick(NAMES);
                        return {
                            q: `${nm} rolled a number cube (numbers 1 through 6) exactly ${k} times. The product of the ${k} numbers was ${P}. What is the ${big ? 'greatest' : 'least'} possible sum of the ${k} numbers?`,
                            ans: CA.num(target),
                            sol: `All the ways (in order from smallest roll): ` + ways.map(s => `${s.join(', ')} → ${sum(s)}`).join('; ') + `. The ${big ? 'greatest' : 'least'} sum is ${target} (${best.join(' + ')}).`,
                        };
                    }
                },
            },
            {
                id: 'pyramid-missing', name: 'Addition pyramid: missing bottom numbers', level: 3,
                gen(rng) {
                    const v = rng.int(0, 1);
                    if (v === 0) {
                        // five on the bottom: [a, x, b, y, c]; show the top and the brick above b and y
                        const bot = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)], rows = pyrRows(bot);
                        const labels = rows.map((r, i) => r.map(() => ''));
                        labels[0][0] = rows[0][0]; labels[3][2] = rows[3][2];
                        labels[4] = [bot[0], '?', bot[2], '', bot[4]];
                        const y = rows[3][2] - bot[2];
                        return {
                            q: 'Each brick is the sum of the two bricks directly below it. What number goes in the brick marked ?',
                            fig: pyramid(labels),
                            ans: CA.num(bot[1]),
                            sol: R`The empty bottom brick is \(${rows[3][2]}-${bot[2]}=${y}\). The bottom numbers count 1, 4, 6, 4, 1 times in the top: \(${rows[0][0]}=${bot[0]}+4x+6\times${bot[2]}+4\times${y}+${bot[4]}\), so \(4x=${4 * bot[1]}\) and \(x=${bot[1]}\).`,
                        };
                    }
                    // four on the bottom: [x, a, y, b]; show the top and the left brick of row 3
                    const bot = [rng.int(1, 12), rng.int(1, 12), rng.int(1, 12), rng.int(1, 12)], rows = pyrRows(bot);
                    const askLeft = rng.bool();
                    const labels = [[rows[0][0]], [rows[1][0], ''], ['', '', ''], [askLeft ? '?' : '', bot[1], askLeft ? '' : '?', bot[3]]];
                    return {
                        q: 'Each brick is the sum of the two bricks directly below it. What number goes in the brick marked ?',
                        fig: pyramid(labels),
                        ans: CA.num(askLeft ? bot[0] : bot[2]),
                        sol: R`Call the bottom \(x, ${bot[1]}, y, ${bot[3]}\). The right brick of the second row is \(${rows[0][0]}-${rows[1][0]}=${rows[1][1]}\), and it equals \(${bot[1]}+2y+${bot[3]}\), so \(y=${bot[2]}\). The left one is \(x+2\times${bot[1]}+y=${rows[1][0]}\), so \(x=${bot[0]}\).`,
                    };
                },
            },
            {
                id: 'missing-digits', name: 'Missing digits', level: 3,
                gen(rng) {
                    for (;;) {
                        const op = rng.pick(['+', '+', '−', '×']);
                        let A, B, C;
                        if (op === '+') { A = rng.int(100, 999); B = rng.int(100, 999); C = A + B; }
                        else if (op === '−') { C = rng.int(100, 899); B = rng.int(100, 999 - C); A = B + C; }
                        else { A = rng.int(12, 999); B = rng.int(3, 9); C = A * B; if (C > 9999) continue; }
                        const rows = [String(A).split(''), String(B).split(''), String(C).split('')];
                        const cells = [];
                        rows.forEach((r, i) => r.forEach((_, k) => cells.push([i, k])));
                        const h = rng.int(3, 4);
                        const hide = rng.sample(cells, h);
                        if (op === '×' && hide.some(([i]) => i === 1)) continue;
                        // brute force: every way to fill the boxes
                        const sols = [];
                        for (let code = 0; code < 10 ** h; code++) {
                            const r2 = rows.map(r => r.slice());
                            hide.forEach(([i, k], j) => { r2[i][k] = String(Math.floor(code / 10 ** j) % 10); });
                            if (r2.some(r => r.length > 1 && r[0] === '0')) continue;
                            const [a, b, c] = r2.map(r => Number(r.join('')));
                            if (op === '+' ? a + b === c : op === '−' ? a - b === c : a * b === c) sols.push(code);
                            if (sols.length > 1) break;
                        }
                        if (sols.length !== 1) continue;
                        const shown = rows.map((r, i) => r.map((d, k) => (hide.some(([a, b]) => a === i && b === k) ? '□' : d)));
                        const hidSum = sum(hide.map(([i, k]) => Number(rows[i][k])));
                        return {
                            q: `Each box hides one digit (boxes may hide the same digit, and no number starts with 0). What is the sum of the ${h} hidden digits?`,
                            fig: columnFig(shown, op),
                            ans: CA.num(hidSum),
                            topic: 'missing-digits:' + op,
                            sol: (op === '+' ? 'Work from the ones column to the left: each column adds to the digit below, plus 10 if 1 is carried to the next column.'
                                : op === '−' ? 'Turn it into an addition: the answer plus the number taken away gives the top number. Work from the ones column, carrying as you go.'
                                    : 'Work from the ones digit: the ones digit of the top number times the one-digit number gives the ones digit of the answer (plus a carry for the next place).')
                                + ` The finished calculation is ${A} ${op} ${B} = ${C}, so the boxes hide ${hide.map(([i, k]) => rows[i][k]).join(', ')}: ${hide.map(([i, k]) => rows[i][k]).join(' + ')} = ${hidSum}.`,
                        };
                    }
                },
            },
        ],

        assignment: [
            ['sum-product-pair', 4], ['balance-swap', 4], ['dice-hidden', 3], ['pyramid-top', 4],
            ['number-box-rule', 4], ['triangle-sides', 4], ['cube-product-sum', 3], ['fewest-rolls', 3], ['digit-clues', 3], ['line-order', 3], ['magic-square', 3],
            ['triangle-extreme', 3], ['rolls-sum-extreme', 3], ['pyramid-missing', 3], ['missing-digits', 3],
        ],
    });
})();
