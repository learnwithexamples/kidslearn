/* Probability · Lesson 3: Listing Outcomes: Tables, Trees & the Counting Principle */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT, SHADE } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    /** \frac{n}{d}, followed by "= lowest terms" when it simplifies. */
    const fq = (n, d) => (CA.gcd(n, d) > 1 ? `\\frac{${n}}{${d}}=${fr(n, d)}` : fr(n, d));
    const sum = a => a.reduce((x, y) => x + y, 0);
    const prod = a => a.reduce((x, y) => x * y, 1);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
    const list = parts => parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
    const an = w => (/^(8|11|18|[aeiou])/i.test(String(w)) ? 'an ' : 'a ') + w;
    const CW = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];

    /** Every ordered tuple from the given lists (the sample space of a multi-stage experiment). */
    function cartesian(lists) {
        return lists.reduce((acc, l) => acc.flatMap(t => l.map(x => [...t, x])), [[]]);
    }
    /** "a 8-sided die" → "an 8-sided die". */
    const fixAn = s => s.replace(/\b([Aa]) (8|11|18|80)(?=[-\s×.,?)]|$)/g, (_, a, n) => `${a}n ${n}`);
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        q = fixAn(q); sol = fixAn(sol);
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const short = (arr, k = 10) => (arr.length > k ? `${arr.slice(0, k - 2).join(', ')}, …, ${arr[arr.length - 1]}` : arr.join(', '));

    // ── Figures ──────────────────────────────────────────────────────────
    /** A table for two dice (or any two number lists): f(a, b) in each cell; hi(a, b) shades a cell. */
    function grid(rows, cols, f, opt = {}) {
        const s = opt.cell || (cols.length > 6 ? 22 : 25), x0 = 44, y0 = 32, W = x0 + s * (cols.length + 1) + 4, H = y0 + s * (rows.length + 1) + 4;
        let body = F.text(x0 + s + s * cols.length / 2, 12, opt.top || 'second die', { size: 11, italic: true });
        body += `<text x="12" y="${y0 + s + s * rows.length / 2}" transform="rotate(-90 12 ${y0 + s + s * rows.length / 2})" text-anchor="middle" font-size="11" font-style="italic" fill="${INK}" stroke="none">${opt.left || 'first die'}</text>`;
        body += F.rect(x0, y0, s, s, { fill: '#eef1fb', width: 1 }) + F.text(x0 + s / 2, y0 + s / 2 + 4.5, opt.op || '+', { size: 13, bold: true, fill: ACCENT });
        cols.forEach((c, j) => { body += F.rect(x0 + s * (j + 1), y0, s, s, { fill: '#eef1fb', width: 1 }) + F.text(x0 + s * (j + 1.5), y0 + s / 2 + 4.5, String(c), { size: 12, bold: true }); });
        rows.forEach((r, i) => {
            const y = y0 + s * (i + 1);
            body += F.rect(x0, y, s, s, { fill: '#eef1fb', width: 1 }) + F.text(x0 + s / 2, y + s / 2 + 4.5, String(r), { size: 12, bold: true });
            cols.forEach((c, j) => {
                const on = opt.hi && opt.hi(r, c);
                body += F.rect(x0 + s * (j + 1), y, s, s, { fill: on ? SHADE : '#ffffff', width: 1 });
                body += F.text(x0 + s * (j + 1.5), y + s / 2 + 4.5, String(f(r, c)), { size: String(f(r, c)).length > 1 ? 11 : 12 });
            });
        });
        return F.svg(W, H, body, { label: 'table of outcomes' });
    }

    /** A tree diagram drawn left to right. levels: [['H','T'], ['1','2',…]]. opt.heads labels each column. */
    function tree(levels, opt = {}) {
        const leaves = prod(levels.map(l => l.length)), gap = opt.gap || (leaves > 12 ? 11.5 : leaves > 8 ? 14 : 18);
        const x0 = 10, top = opt.heads ? 26 : 12;
        const fs0 = leaves > 12 ? 10 : 11.5;
        const hw = [3, ...levels.map(l => Math.max(...l.map(t => String(t).length)) * fs0 * 0.3 + 4)];   // half-width of each column's labels
        const X = [x0];
        for (let k = 1; k <= levels.length; k++) X.push(X[k - 1] + Math.max(opt.colW || 48, hw[k - 1] + hw[k] + 30));
        const H = top + gap * (leaves - 1) + 14, outX = X[levels.length] + hw[levels.length] + 8;
        let body = '';
        if (opt.heads) opt.heads.forEach((h, k) => { body += F.text(X[k + 1], 12, h, { size: 10.5, italic: true }); });
        if (opt.outcomes !== false) body += F.text(outX + 4, opt.heads ? 12 : 0, opt.heads ? 'outcome' : '', { size: 10.5, italic: true, anchor: 'start' });
        const fs = leaves > 12 ? 10 : 11.5;
        // node(k, idx): level k (1-based), index among nodes of that level
        const span = k => prod(levels.slice(k).map(l => l.length));          // leaves under a node at level k
        const yOf = (k, idx) => top + gap * (idx * span(k) + (span(k) - 1) / 2);
        body += F.dot(x0, yOf(0, 0), { r: 3 });
        for (let k = 1; k <= levels.length; k++) {
            const count = prod(levels.slice(0, k).map(l => l.length));
            for (let idx = 0; idx < count; idx++) {
                const lab = levels[k - 1][idx % levels[k - 1].length], parent = Math.floor(idx / levels[k - 1].length);
                const xp = X[k - 1] + hw[k - 1] + (k === 1 ? 0 : 2), yp = yOf(k - 1, parent), xc = X[k] - hw[k] - 2, yc = yOf(k, idx);
                body += F.line(xp, yp, xc, yc, { width: 1 });
                body += F.text(X[k], yc + 4, lab, { size: fs });
                if (opt.probs && opt.probs[k - 1]) {
                    const pl = opt.probs[k - 1][idx % levels[k - 1].length];
                    body += F.text((xp + xc) / 2, (yp + yc) / 2 - 3, pl, { size: 9.5, fill: ACCENT });
                }
                if (k === levels.length && opt.outcomes !== false) {
                    const path = []; let id = idx;
                    for (let j = levels.length - 1; j >= 0; j--) { path.unshift(levels[j][id % levels[j].length]); id = Math.floor(id / levels[j].length); }
                    body += F.text(outX + 4, yc + 4, path.join(opt.sep == null ? '' : opt.sep), { size: fs, anchor: 'start', fill: '#4a5568' });
                }
            }
        }
        const longest = Math.max(...cartesian(levels).map(o => o.join(opt.sep == null ? '' : opt.sep).length));
        const W = opt.outcomes === false ? X[levels.length] + hw[levels.length] + 6 : outX + 4 + Math.max(48, longest * 7) + 6;
        return F.svg(W, H, body, { label: 'tree diagram' });
    }

    /** Spinner bodies numbered with `labels` (equal sections), centerd at (cx, cy). */
    function spinBody(labels, cx, cy, arrow, tag) {
        const n = labels.length, r = 52;
        let body = '';
        labels.forEach((lab, i) => {
            const a0 = 90 - (i + 1) * 360 / n, a1 = 90 - i * 360 / n;
            body += F.sector(cx, cy, r, a0, a1, { fill: i % 2 ? '#e3e9ff' : '#fdf2e9', stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.66, (a0 + a1) / 2);
            body += F.text(tx, ty + 4.5, String(lab), { size: 13, bold: true });
        });
        body += F.circle(cx, cy, r, { fill: 'none', width: 1.6 });
        const [px, py] = F.polar(cx, cy, r * 0.4, arrow);
        body += F.line(cx, cy, px, py, { stroke: ACCENT, width: 2.5 }) + F.dot(cx, cy, { r: 3.5, fill: ACCENT });
        if (tag) body += F.text(cx, cy + r + 16, tag, { size: 11, italic: true });
        return body;
    }
    const numSpinner = (labels, arrow = 60) => F.svg(124, 124, spinBody(labels, 62, 62, arrow), { label: 'spinner' });
    const twoSpinners = (A, B, a1, a2) => F.svg(260, 140, spinBody(A, 64, 60, a1, 'first') + spinBody(B, 194, 60, a2, 'second'), { label: 'two spinners' });

    // ── Dice events ──────────────────────────────────────────────────────
    const D6 = range(1, 6);
    const PAIRS36 = cartesian([D6, D6]);
    const countPairs = (t, A = D6, B = D6) => cartesian([A, B]).filter(([a, b]) => t(a, b)).length;

    // ── Counting-principle situations ────────────────────────────────────
    const MENUS = [
        { lo: [3, 2, 2], hi: [9, 6, 4], q: (a, b, c) => `${NAME} has ${a} T-shirts, ${b} pairs of pants${c ? ` and ${c} pairs of shoes` : ''}. An outfit is one T-shirt, one pair of pants${c ? ' and one pair of shoes' : ''}. How many different outfits can ${NAME} make?` },
        { lo: [3, 2, 2], hi: [9, 6, 5], q: (a, b, c) => `A café sells ${a} kinds of sandwich, ${b} drinks${c ? ` and ${c} desserts` : ''}. A lunch deal is one sandwich and one drink${c ? ' and one dessert' : ''}. How many different lunch deals are possible?` },
        { lo: [4, 2, 2], hi: [12, 3, 6], q: (a, b, c) => `An ice cream stand has ${a} flavors and ${b} kinds of cone${c ? `, plus ${c} toppings` : ''}. A customer chooses one flavor and one cone${c ? ' and one topping' : ''}. How many different orders are there?` },
        { lo: [2, 2, 2], hi: [5, 5, 5], q: (a, b, c) => `There are ${a} roads from Town A to Town B and ${b} roads from Town B to Town C${c ? `, and ${c} roads from Town C to Town D` : ''}. How many different routes go from Town A to Town ${c ? 'D' : 'C'} through ${c ? 'B and C' : 'Town B'}?` },
        { lo: [2, 3, 2], hi: [4, 8, 4], q: (a, b, c) => `A pizza shop offers ${a} crusts and ${b} toppings${c ? ` and ${c} sizes` : ''}. A pizza has one crust and one topping${c ? ' and comes in one size' : ''}. How many different pizzas can be ordered?` },
        { lo: [3, 2, 2], hi: [8, 6, 4], q: (a, b, c) => `A school club picks a project. Students choose one of ${a} art activities and one of ${b} sports${c ? `, and one of ${c} languages` : ''}. How many different schedules are possible?` },
        { lo: [3, 3, 2], hi: [10, 8, 3], q: (a, b, c) => `A new bike comes in ${a} colors with ${b} styles of seat${c ? ` and ${c} sizes of wheel` : ''}. How many different bikes can be ordered?` },
        { lo: [2, 3, 2], hi: [6, 9, 5], q: (a, b, c) => `A video game lets you choose one of ${a} characters and one of ${b} worlds${c ? `, then one of ${c} difficulty levels` : ''}. How many different ways are there to start a game?` },
    ];
    let NAME = 'Maya';

    CA.register({
        id: 3,

        tutorial: [
            {
                h: 'Why we list outcomes carefully',
                html: R`
                <p>The formula \(P=\frac{\text{favorable}}{\text{total}}\) only works when you know <em>all</em> the equally
                   likely outcomes. For one coin or one die that is easy. When two or more things happen together — two
                   coins, a coin and a die, three children in a family — the outcomes multiply fast, and guessing goes wrong.</p>
                <p><strong>A famous mistake.</strong> Toss two coins. How likely is "one head and one tail"? A clever
                   18th-century mathematician argued: there are three results — two heads, two tails, or one of each — so the
                   answer is \(\frac13\). He was wrong! List the outcomes <em>in order</em> (first coin, then second coin):</p>
                <div class="ca-formula">\[ HH,\quad HT,\quad TH,\quad TT \]</div>
                <p>These four outcomes <em>are</em> equally likely. "One of each" happens in two of them (HT and TH), so
                   \(P=\frac24=\frac12\).</p>
                <div class="ca-key"><strong>Key idea.</strong> Treat the coins (or dice) as different — a first and a second,
                   or a red one and a blue one. Then every ordered outcome is equally likely, and HT and TH count separately.</div>
                <div class="ca-tip"><strong>Organized lists.</strong> Fix the first item and run through every choice for the
                   second, then move on: H1, H2, …, H6, then T1, T2, …, T6. A system means nothing is missed and nothing is
                   counted twice.</div>`,
            },
            {
                h: 'The two-dice table',
                html: R`
                <p>Roll two dice. Each die has 6 faces, so there are \(6\times6=36\) equally likely ordered outcomes. A table
                   shows them all at once. In each cell we write the <strong>sum</strong>; the cells with sum 7 are shaded:</p>
                ${F.row(grid(D6, D6, (a, b) => a + b, { hi: (a, b) => a + b === 7 }))}
                <p>Counting cells for each sum gives the famous pattern:</p>
                <table>
                    <tr><th>Sum</th><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td></tr>
                    <tr><th>Ways</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>5</td><td>4</td><td>3</td><td>2</td><td>1</td></tr>
                </table>
                <p>So \(P(\text{sum}=7)=\frac{6}{36}=\frac16\), the most likely sum, while \(P(\text{sum}=2)=\frac1{36}\).
                   The ways go up by one to 7 and back down — and they add up to 36.</p>
                <div class="ca-warn"><strong>The 11 sums are not equally likely.</strong> \(P(\text{sum}=12)\) is not
                   \(\frac1{11}\). Always count cells out of 36.</div>
                <div class="ca-tip">The shaded 7s lie on a diagonal. Every diagonal running the same way holds one sum, which
                   is why the counts rise and fall by one.</div>`,
            },
            {
                h: 'Other tables: differences, products, biggest number',
                html: R`
                <p>The same 36 cells can hold any rule you like. Here is the <strong>product</strong> table, with the even
                   products shaded:</p>
                ${F.row(grid(D6, D6, (a, b) => a * b, { op: '×', hi: (a, b) => (a * b) % 2 === 0 }))}
                <p>27 of the 36 products are even, so \(P(\text{product is even})=\frac{27}{36}=\frac34\). (A product is odd only
                   when <em>both</em> dice are odd: \(3\times3=9\) cells.)</p>
                <ul>
                    <li><strong>Difference</strong> (larger − smaller): 0 happens 6 times (doubles), 1 happens 10 times, 2 happens 8
                        times, 3 → 6, 4 → 4, 5 → 2.</li>
                    <li><strong>Largest number</strong>: the larger number is 6 in 11 cells (the last row and column, sharing one corner).</li>
                    <li><strong>Doubles</strong>: 6 cells on the main diagonal, \(P=\frac{6}{36}=\frac16\).</li>
                </ul>
                <p>Tables work for any two-stage experiment: a 4-sided die and a 6-sided die make a \(4\times6\) table with 24 cells;
                   a coin and a die make a \(2\times6\) table with 12.</p>
                <div class="ca-warn">The table has 36 cells even when two cells show the same number. "3 and 4" and "4 and 3"
                   are different cells — just like HT and TH.</div>`,
            },
            {
                h: 'Tree diagrams',
                html: R`
                <p>A <strong>tree diagram</strong> shows a multi-stage experiment one stage at a time. Each branch is one choice;
                   each path from the root to the end of a branch is one outcome. Here is a coin followed by a die:</p>
                ${F.row(tree([['H', 'T'], ['1', '2', '3', '4', '5', '6']], { heads: ['coin', 'die'] }))}
                <p>2 branches, each splitting into 6, gives \(2\times6=12\) outcomes. \(P(\text{heads and an even number})\): the
                   paths H2, H4, H6 — so \(\frac{3}{12}=\frac14\).</p>
                <p>Trees shine when there are three or more stages. Three coins:</p>
                ${F.row(tree([['H', 'T'], ['H', 'T'], ['H', 'T']], { heads: ['1st', '2nd', '3rd'] }))}
                <p>There are \(2\times2\times2=8\) outcomes. Exactly two heads: HHT, HTH, THH, so \(P=\frac38\).</p>
                <div class="ca-tip">Read the outcome column, not the branches: each line at the right end is one equally likely
                   outcome.</div>`,
            },
            {
                h: 'The Fundamental Counting Principle',
                html: R`
                <p>Look at the trees again: the number of outcomes is always a product. That is no accident.</p>
                <div class="ca-formula">If one choice can be made in \(m\) ways and, for each of those, a second choice can be made in
                   \(n\) ways, then the two choices together can be made in \(m\times n\) ways.</div>
                <p>It extends to any number of stages: multiply the number of options at every stage.</p>
                <ul>
                    <li><strong>Outfits.</strong> 5 shirts, 3 pairs of pants and 2 pairs of shoes give \(5\times3\times2=30\) outfits.</li>
                    <li><strong>Codes.</strong> A lock code of 3 digits (0–9, repeats allowed) has \(10\times10\times10=1000\) codes.</li>
                    <li><strong>Number plates.</strong> 2 letters then 3 digits: \(26\times26\times10\times10\times10=676\,000\).</li>
                    <li><strong>Coins.</strong> \(n\) coins have \(2^n\) outcomes; \(n\) dice have \(6^n\).</li>
                </ul>
                <div class="ca-warn"><strong>Multiply, don't add.</strong> With 5 shirts and 3 pants, there are 15 outfits, not 8.
                   You add only when choosing <em>one</em> thing from either group (one shirt <em>or</em> one pair of pants).</div>
                <div class="ca-tip"><strong>Restrictions.</strong> Count the choices for the most restricted place first. Three-digit
                   numbers (100–999) whose digits are all odd: 5 choices for each place, so \(5\times5\times5=125\). Even
                   three-digit numbers: 9 choices for the first digit (not 0), 10 for the middle, 5 for the last: \(9\times10\times5=450\).</div>`,
            },
            {
                h: 'Probability from a counted sample space',
                html: R`
                <p>Once you can count the outcomes, probability is one division — as long as every outcome is equally likely.</p>
                <p><strong>Example.</strong> Maya picks an outfit at random from 4 T-shirts (one of them red), 3 pairs of pants
                   (two of them jeans) and 2 pairs of shoes. What is \(P(\text{red T-shirt with jeans})\)?</p>
                <ul>
                    <li>Total outfits: \(4\times3\times2=24\).</li>
                    <li>Favorable: \(1\times2\times2=4\) (1 red shirt, 2 jeans, either pair of shoes).</li>
                    <li>\(P=\frac{4}{24}=\frac16\).</li>
                </ul>
                <p>The counting principle works for the favorable outcomes too: multiply the allowed choices at each stage.</p>
                <p><strong>Example.</strong> A 3-digit number from 100 to 999 is chosen at random. What is \(P(\text{all digits odd})\)?
                   Favorable \(5\times5\times5=125\); total \(900\); \(P=\frac{125}{900}=\frac{5}{36}\).</p>
                <div class="ca-key"><strong>Key idea.</strong> Count favorable and total the same way — both ordered, or both from
                   the same table — and the fraction is right.</div>`,
            },
            {
                h: 'Checklist and common traps',
                html: R`
                <ul>
                    <li><strong>Is order built in?</strong> Two dice, two coins, three children: always count ordered outcomes
                        (first, second, …). "A 2 and a 5" covers two cells: (2, 5) and (5, 2).</li>
                    <li><strong>Doubles count once.</strong> "Both dice show 4" is one cell, (4, 4).</li>
                    <li><strong>Check the total.</strong> A table of a 6-sided and an 8-sided die has 48 cells, not 36.</li>
                    <li><strong>"At least" and "at most"</strong> include the boundary: "sum at least 10" means 10, 11 or 12, which is
                        \(3+2+1=6\) cells.</li>
                    <li><strong>Long lists?</strong> Use the counting principle instead of drawing a huge tree, and draw only a
                        small part of the tree to see the pattern.</li>
                </ul>
                <div class="ca-warn">Families: boys and girls are treated like heads and tails. "Two boys and one girl" in a
                   family of three is BBG, BGB or GBB — 3 of the 8 outcomes, not 1 of 4.</div>`,
            },
        ],

        summary: [
            { topic: 'List in order', points: [
                'Treat coins and dice as first, second, …: HT and TH are different outcomes.',
                'Organized lists: fix the first choice, run through the second.',
            ] },
            { topic: 'Tables', points: [
                R`Two dice: 36 cells. Sum 7 is most likely (\(\frac16\)).`,
                'Any rule fits in the cells: sums, differences, products, the larger number.',
            ] },
            { topic: 'Trees & counting', points: [
                'Each path through a tree is one outcome.',
                R`Counting principle: multiply the choices, \(m\times n\times\cdots\). \(n\) coins → \(2^n\).`,
            ] },
            { topic: 'Probability', points: [
                R`\(P=\frac{\text{favorable}}{\text{total}}\), both counted the same way.`,
                'Multiply the allowed choices to count favorable outcomes too.',
            ] },
        ],

        examples: [
            {
                title: 'Two coins',
                q: R`Two fair coins are tossed. What is the probability of getting one head and one tail?`,
                steps: [
                    R`List ordered outcomes: HH, HT, TH, TT — 4 equally likely outcomes.`,
                    R`One head and one tail: HT and TH, 2 outcomes.`,
                    R`\(P=\frac24=\frac12\) (not \(\frac13\)!).`,
                ],
                answer: R`\(\frac12\)`,
            },
            {
                title: 'Sum of two dice',
                q: R`Two fair dice are rolled. What is the probability that the sum is 8?`,
                fig: grid(D6, D6, (a, b) => a + b, { hi: (a, b) => a + b === 8 }),
                steps: [
                    R`There are \(6\times6=36\) equally likely outcomes.`,
                    R`Sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 cells.`,
                    R`\(P=\frac{5}{36}\).`,
                ],
                answer: R`\(\frac{5}{36}\)`,
            },
            {
                title: 'Difference of two dice',
                q: R`Two dice are rolled and the smaller number is subtracted from the larger. What is the probability that the difference is 2?`,
                steps: [
                    R`Pairs with difference 2: (1,3), (2,4), (3,5), (4,6) and their reverses.`,
                    R`That is \(4\times2=8\) cells out of 36.`,
                    R`\(P=\frac{8}{36}=\frac29\).`,
                ],
                answer: R`\(\frac29\)`,
            },
            {
                title: 'A coin and a die',
                q: R`A coin is tossed and a die is rolled. What is the probability of tails and a number greater than 4?`,
                fig: tree([['H', 'T'], ['1', '2', '3', '4', '5', '6']], { heads: ['coin', 'die'] }),
                steps: [
                    R`The tree has \(2\times6=12\) equally likely outcomes.`,
                    R`Favorable paths: T5 and T6.`,
                    R`\(P=\frac{2}{12}=\frac16\).`,
                ],
                answer: R`\(\frac16\)`,
            },
            {
                title: 'Outfits',
                q: R`Leo has 4 shirts (one is green), 3 pairs of pants and 2 pairs of shoes. How many outfits can he make, and what is the probability that a randomly chosen outfit uses the green shirt?`,
                steps: [
                    R`Counting principle: \(4\times3\times2=24\) outfits.`,
                    R`With the green shirt: \(1\times3\times2=6\) outfits.`,
                    R`\(P=\frac{6}{24}=\frac14\) — the same as \(P(\text{green shirt})\) alone.`,
                ],
                answer: R`24 outfits; \(P=\frac14\)`,
            },
            {
                title: 'Three coins',
                q: R`Three fair coins are tossed. What is the probability of at least two heads?`,
                fig: tree([['H', 'T'], ['H', 'T'], ['H', 'T']], { heads: ['1st', '2nd', '3rd'] }),
                steps: [
                    R`There are \(2^3=8\) outcomes.`,
                    R`At least two heads: HHH, HHT, HTH, THH — 4 outcomes.`,
                    R`\(P=\frac48=\frac12\).`,
                ],
                answer: R`\(\frac12\)`,
            },
        ],

        practice: [
            {
                id: 'counting-principle', name: 'Multiply the choices', level: 1,
                gen(rng) {
                    const t = rng.pick(MENUS); NAME = rng.pick(NAMES);
                    const three = rng.bool(0.5);
                    const v = [0, 1, 2].map(i => rng.int(t.lo[i], t.hi[i]));
                    const ch = three ? v : [v[0], v[1]];
                    return mk(t.q(ch[0], ch[1], three ? ch[2] : 0), CA.num(prod(ch)),
                        R`Counting principle: \(${ch.join(R`\times`)}=${prod(ch)}\).`, { ch });
                },
            },
            {
                id: 'sample-space', name: 'How many outcomes?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 6);
                    let q, parts, why;
                    if (kind === 0) { const n = rng.int(2, 7); parts = Array(n).fill(2); q = `${CW[n]} coins are tossed.`; why = `each coin has 2 outcomes`; }
                    else if (kind === 1) { const s = rng.pick([4, 6, 8, 10, 12, 20]); parts = [2, s]; q = `A coin is tossed and a ${s}-sided die is rolled.`; why = 'coin × die'; }
                    else if (kind === 2) { const [a, b] = [rng.pick([4, 6, 8, 10, 12]), rng.pick([4, 6, 8, 10, 12, 20])]; parts = [a, b]; q = a === b ? `Two ${a}-sided dice are rolled.` : `A ${a}-sided die and a ${b}-sided die are rolled.`; why = 'first die × second die'; }
                    else if (kind === 3) { const s = rng.pick([6, 8, 12]), k = rng.int(3, 10); parts = [s, k]; q = `A ${s}-sided die is rolled and a spinner with ${k} equal sections is spun.`; why = 'die × spinner'; }
                    else if (kind === 4) { const n = rng.int(2, 4); parts = Array(n).fill(6); q = `${['', '', 'Two', 'Three', 'Four'][n]} ordinary dice are rolled.`; why = 'each die has 6 outcomes'; }
                    else if (kind === 5) { const k = rng.int(3, 8), s = rng.pick([6, 8, 10]); parts = [2, s, k]; q = `A coin is tossed, a ${s}-sided die is rolled and a spinner with ${k} equal sections is spun.`; why = 'coin × die × spinner'; }
                    else { const n = rng.int(2, 5); parts = Array(n).fill(2); q = `A family has ${n} children, and each child is equally likely to be a boy or a girl. The outcomes are listed in birth order (for example, ${'BG'.repeat(3).slice(0, n)}).`; why = 'each child is B or G'; }
                    return mk(`${q} How many outcomes are in the sample space?`, CA.num(prod(parts)),
                        R`Counting principle (${why}): \(${parts.join(R`\times`)}=${prod(parts)}\).`, { parts });
                },
            },
            {
                id: 'read-table', name: 'Read the two-dice table', level: 1,
                gen(rng) {
                    const kind = rng.pick([
                        { name: 'sum', op: '+', f: (a, b) => a + b, w: 'the sum of the two numbers' },
                        { name: 'product', op: '×', f: (a, b) => a * b, w: 'the product of the two numbers' },
                        { name: 'difference', op: '−', f: (a, b) => Math.abs(a - b), w: 'the difference (larger minus smaller)' },
                        { name: 'larger number', op: 'max', f: (a, b) => Math.max(a, b), w: 'the larger of the two numbers (or the number, for a double)' },
                    ]);
                    const vals = [...new Set(PAIRS36.map(([a, b]) => kind.f(a, b)))].sort((x, y) => x - y);
                    const v = rng.pick(vals), rel = rng.pick(['=', '>', '<', '≥', '≤']);
                    const test = { '=': x => x === v, '>': x => x > v, '<': x => x < v, '≥': x => x >= v, '≤': x => x <= v }[rel];
                    const words = { '=': `${v}`, '>': `greater than ${v}`, '<': `less than ${v}`, '≥': `at least ${v}`, '≤': `at most ${v}` }[rel];
                    const fav = PAIRS36.filter(([a, b]) => test(kind.f(a, b))).length;
                    if (fav === 0 || fav === 36) return this.gen(rng);
                    return mk(R`Two fair dice are rolled. The table shows ${kind.w} for every outcome. What is the probability that the ${kind.name} is ${words}?`,
                        CA.frac(fav, 36), R`Count the cells whose ${kind.name} is ${words}: ${fav} of the 36. \(P=${fq(fav, 36)}\).`,
                        { kind: kind.name, v, rel }, grid(D6, D6, kind.f, { op: kind.op }));
                },
            },
            {
                id: 'coin-and-die', name: 'A coin and a die (or spinner)', level: 1,
                gen(rng) {
                    const s = rng.pick([4, 6, 6, 8, 10]), side = rng.pick(['heads', 'tails']), k = rng.int(2, s - 1);
                    const ev = rng.pick([
                        { w: 'an even number', t: x => x % 2 === 0 },
                        { w: 'an odd number', t: x => x % 2 === 1 },
                        { w: `a number greater than ${k}`, t: x => x > k },
                        { w: `a number less than ${k}`, t: x => x < k },
                        { w: an(k), t: x => x === k },
                        { w: 'a prime number', t: isPrime },
                        { w: 'a multiple of 3', t: x => x % 3 === 0 },
                    ]);
                    const dev = rng.bool(0.7) ? `a ${s}-sided die is rolled` : `a spinner numbered 1 to ${s} (equal sections) is spun`;
                    const nums = range(1, s).filter(ev.t);
                    if (!nums.length) return this.gen(rng);
                    const L = side[0].toUpperCase();
                    return mk(R`A fair coin is tossed and ${dev}. What is the probability of getting ${side} and ${ev.w}?`,
                        CA.frac(nums.length, 2 * s),
                        R`There are \(2\times${s}=${2 * s}\) outcomes. Favorable: ${nums.map(x => L + x).join(', ')} — ${nums.length}. \(P=${fq(nums.length, 2 * s)}\).`,
                        { s, side, nums }, s <= 6 && rng.bool(0.5) ? tree([['H', 'T'], range(1, s).map(String)], { heads: ['coin', s === 6 ? 'die' : 'number'] }) : undefined);
                },
            },
            {
                id: 'dice-sum', name: 'Sums of two dice', level: 2,
                gen(rng) {
                    const s1 = rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 11]), s2 = rng.pick([3, 4, 5, 6, 8, 9, 10, 11, 12].filter(x => x !== s1)), a = rng.int(3, 8), b = a + rng.int(1, 4), k = rng.pick([3, 4, 5]);
                    const ev = rng.pick([
                        { w: 'a prime number', t: isPrime },
                        { w: `a multiple of ${k}`, t: x => x % k === 0 },
                        { w: 'even', t: x => x % 2 === 0 },
                        { w: 'odd', t: x => x % 2 === 1 },
                        { w: `${s1} or ${s2}`, t: x => x === s1 || x === s2 },
                        { w: `between ${a} and ${b} (including both)`, t: x => x >= a && x <= b },
                        { w: 'not 7', t: x => x !== 7 },
                        { w: 'a perfect square', t: x => CA.isSquare(x) },
                        { w: 'a factor of 12', t: x => 12 % x === 0 },
                        { w: `at least ${b}`, t: x => x >= b },
                        { w: `more than ${a} but less than ${b + 1}`, t: x => x > a && x < b + 1 },
                    ]);
                    const favs = PAIRS36.filter(([x, y]) => ev.t(x + y));
                    const sums = [...new Set(favs.map(([x, y]) => x + y))].sort((p, q) => p - q);
                    const ways = s => 6 - Math.abs(s - 7);
                    return mk(R`Two fair dice are rolled. What is the probability that the sum is ${ev.w}?`, CA.frac(favs.length, 36),
                        R`Favorable sums: ${short(sums, 12)}, with \(${sums.map(ways).join('+')}=${favs.length}\) ways out of 36. \(P=${fq(favs.length, 36)}\).`,
                        { sums });
                },
            },
            {
                id: 'dice-other', name: 'Two dice: differences, products and more', level: 2,
                gen(rng) {
                    const big = rng.pick([6, 6, 6, 4, 8]), A = range(1, big), B = D6;
                    const k = rng.int(2, 5), v = rng.int(2, 5), p = rng.pick([3, 4, 5, 6]);
                    const ev = rng.pick([
                        { w: `the difference between the two numbers is ${v - 1}`, t: (a, b) => Math.abs(a - b) === v - 1 },
                        { w: `the difference between the two numbers is at least ${v}`, t: (a, b) => Math.abs(a - b) >= v },
                        { w: `the difference between the two numbers is at most 1`, t: (a, b) => Math.abs(a - b) <= 1 },
                        { w: 'the product is even', t: (a, b) => (a * b) % 2 === 0 },
                        { w: 'the product is odd', t: (a, b) => (a * b) % 2 === 1 },
                        { w: `the product is a multiple of ${p}`, t: (a, b) => (a * b) % p === 0 },
                        { w: `the product is greater than ${4 * v + 2}`, t: (a, b) => a * b > 4 * v + 2 },
                        { w: 'the product is a perfect square', t: (a, b) => CA.isSquare(a * b) },
                        { w: `the larger number is ${k + 1}`, t: (a, b) => Math.max(a, b) === k + 1 },
                        { w: `the smaller number is ${k}`, t: (a, b) => Math.min(a, b) === k },
                        { w: 'both dice show the same number', t: (a, b) => a === b },
                        { w: 'the first die shows a larger number than the second', t: (a, b) => a > b },
                        { w: 'both numbers are even', t: (a, b) => a % 2 === 0 && b % 2 === 0 },
                        { w: 'at least one die shows a 6', t: (a, b) => a === 6 || b === 6 },
                        { w: 'one number is exactly double the other', t: (a, b) => a === 2 * b || b === 2 * a },
                    ]);
                    const fav = countPairs(ev.t, A, B), tot = A.length * B.length;
                    if (fav === 0 || fav === tot) return this.gen(rng);
                    const dice = big === 6 ? 'Two fair six-sided dice are rolled' : `A fair ${big}-sided die (numbered 1 to ${big}) is rolled first, then a fair six-sided die`;
                    return mk(R`${dice}. What is the probability that ${ev.w}?`, CA.frac(fav, tot),
                        R`Make a ${big} × 6 table: ${tot} equally likely cells. In ${fav} of them, ${ev.w}. \(P=${fq(fav, tot)}\).`,
                        { big, w: ev.w, k, v, p });
                },
            },
            {
                id: 'coins', name: 'Three or four coins (or children)', level: 2,
                gen(rng) {
                    const n = rng.pick([3, 3, 4, 4, 5]), fam = rng.bool(0.3), k = rng.int(1, n - 1);
                    const [X, Y, xw, yw] = fam ? ['B', 'G', 'boys', 'girls'] : ['H', 'T', 'heads', 'tails'];
                    const one = fam ? { boys: 'boy', girls: 'girl' } : { heads: 'head', tails: 'tail' };
                    const cnt = o => o.filter(c => c === X).length;
                    const ev = rng.pick([
                        { w: `exactly ${k} ${k === 1 ? one[xw] : xw}`, t: o => cnt(o) === k },
                        { w: `at least ${k} ${k === 1 ? one[xw] : xw}`, t: o => cnt(o) >= k },
                        { w: `at most ${k} ${k === 1 ? one[xw] : xw}`, t: o => cnt(o) <= k },
                        { w: `more ${xw} than ${yw}`, t: o => cnt(o) > n - cnt(o) },
                        { w: fam ? `all ${n} children the same sex` : `all ${n} coins landing the same way up`, t: o => o.every(c => c === o[0]) },
                        { w: fam ? 'the oldest and youngest the same sex' : 'the first and last coins landing the same way up', t: o => o[0] === o[n - 1] },
                        { w: `an even number of ${xw} (0 counts as even)`, t: o => cnt(o) % 2 === 0 },
                        { w: fam ? 'no two girls born one after the other' : 'no two tails in a row', t: o => !o.join('').includes(Y + Y) },
                    ]);
                    const all = cartesian(Array(n).fill([X, Y])), favs = all.filter(ev.t);
                    const q = fam ? R`A family has ${n} children. Each child is equally likely to be a boy (B) or a girl (G). What is the probability that the family has ${ev.w}?`
                        : R`${CW[n]} fair coins are tossed one after another. What is the probability of ${ev.w}?`;
                    const lst = favs.length <= 8 ? `: ${favs.map(o => o.join('')).join(', ')}` : '';
                    return mk(q, CA.frac(favs.length, all.length),
                        R`There are \(2^{${n}}=${all.length}\) ordered outcomes. ${favs.length} are favorable${lst}. \(P=${fq(favs.length, all.length)}\).`,
                        { n, w: ev.w, fam });
                },
            },
            {
                id: 'outfit-prob', name: 'Random outfits and meals', level: 2,
                gen(rng) {
                    const sets = rng.pick([
                        { who: 'NAME picks an outfit at random', cats: [['T-shirt', ['red', 'blue', 'green', 'white', 'black', 'yellow', 'striped', 'gray']], ['pair of pants', ['jeans', 'shorts', 'khakis', 'joggers', 'cargo pants']], ['pair of shoes', ['sneakers', 'sandals', 'boots', 'loafers']]] },
                        { who: 'A lunch deal is chosen at random', cats: [['sandwich', ['ham', 'tuna', 'egg', 'cheese', 'turkey', 'veggie', 'chicken']], ['drink', ['milk', 'juice', 'water', 'lemonade', 'tea']], ['fruit', ['apple', 'banana', 'orange', 'pear']]] },
                        { who: 'An ice cream order is picked at random', cats: [['flavor', ['vanilla', 'chocolate', 'mint', 'mango', 'strawberry', 'coffee', 'lemon', 'cherry']], ['holder', ['cone', 'cup', 'waffle cone']], ['topping', ['sprinkles', 'nuts', 'sauce', 'cookie bits', 'no topping']]] },
                    ]);
                    const name = rng.pick(NAMES), three = rng.bool(0.6);
                    const cats = sets.cats.slice(0, three ? 3 : 2).map(([noun, items]) => [noun, rng.sample(items, rng.int(2, Math.min(items.length, 6)))]);
                    // event: one chosen item in the first category, and one or two allowed items in the second
                    const i1 = rng.int(0, cats[0][1].length - 1), c2 = cats[1][1], m2 = rng.int(1, Math.max(1, c2.length - 1)), allowed = rng.sample(c2, m2);
                    const notMode = rng.bool(0.25) && c2.length > 2;
                    const allowedSet = notMode ? c2.filter(x => x !== allowed[0]) : allowed;
                    const all = cartesian(cats.map(c => c[1].map((_, j) => j)));
                    const fav = all.filter(o => o[0] === i1 && allowedSet.includes(c2[o[1]])).length;
                    const PL = { 'pair of pants': 'pairs of pants', 'pair of shoes': 'pairs of shoes', sandwich: 'sandwiches', 'T-shirt': 'T-shirts' };
                    const desc = cats.map(([noun, items]) => `${items.length} ${PL[noun] || noun + 's'} (${list(items)})`);
                    const words2 = notMode ? `anything except ${allowed[0]}` : allowed.length === 1 ? allowed[0] : `${allowed.slice(0, -1).join(', ')} or ${allowed[allowed.length - 1]}`;
                    const q = R`The choices are ${list(desc)}. ${sets.who.replace('NAME', name)}, one of each, with every combination equally likely. What is the probability of getting ${cats[0][1][i1]} with ${words2}?`;
                    const tot = all.length, sizes = cats.map(c => c[1].length);
                    const favParts = [1, allowedSet.length, ...sizes.slice(2)];
                    return mk(q, CA.frac(fav, tot),
                        R`Total: \(${sizes.join(R`\times`)}=${tot}\). Favorable: \(${favParts.join(R`\times`)}=${fav}\). \(P=${fq(fav, tot)}\).`,
                        { sizes, a: allowedSet.length });
                },
            },
            {
                id: 'two-spinners', name: 'Two spinners (or a spinner and a die)', level: 2,
                gen(rng) {
                    const k1 = rng.int(3, 5), useDie = rng.bool(0.35), k2 = useDie ? 6 : rng.int(3, 6);
                    const A = range(1, k1), B = useDie ? D6 : rng.bool(0.5) ? range(1, k2) : range(0, k2 - 1).map(x => x * 2 + 1).slice(0, k2);
                    const t = rng.int(4, 8), p = rng.pick([2, 3, 4, 5]);
                    const ev = rng.pick([
                        { w: 'the sum is even', t: (a, b) => (a + b) % 2 === 0 },
                        { w: `the sum is ${t}`, t: (a, b) => a + b === t },
                        { w: `the sum is greater than ${t}`, t: (a, b) => a + b > t },
                        { w: 'the product is even', t: (a, b) => (a * b) % 2 === 0 },
                        { w: `the product is a multiple of ${p}`, t: (a, b) => (a * b) % p === 0 },
                        { w: 'the sum is a prime number', t: (a, b) => isPrime(a + b) },
                        { w: 'the two numbers are equal', t: (a, b) => a === b },
                        { w: 'the first number is larger than the second', t: (a, b) => a > b },
                    ]);
                    const fav = countPairs(ev.t, A, B), tot = A.length * B.length;
                    if (fav === 0 || fav === tot) return this.gen(rng);
                    const fig = useDie ? numSpinner(A, rng.int(0, 359)) : twoSpinners(A, B, rng.int(0, 359), rng.int(0, 359));
                    const q = useDie ? R`The spinner (equal sections) is spun and a fair six-sided die is rolled. What is the probability that ${ev.w}?`
                        : R`Both spinners have equal sections. The first spinner is spun, then the second. What is the probability that ${ev.w}?`;
                    return mk(q, CA.frac(fav, tot),
                        R`A ${A.length} × ${B.length} table gives ${tot} equally likely outcomes. In ${fav} of them, ${ev.w}. \(P=${fq(fav, tot)}\).`,
                        { A, B, w: ev.w }, fig);
                },
            },
            {
                id: 'codes', name: 'Codes and numbers', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 6);
                    let q, parts, sol;
                    if (kind === 0) { const L = rng.int(1, 2), D = rng.int(1, 3); parts = [...Array(L).fill(26), ...Array(D).fill(10)]; q = `A locker code is ${L === 1 ? 'one letter' : `${L} letters`} (A–Z) followed by ${D === 1 ? 'one digit' : `${D} digits`} (0–9). Repeats are allowed. How many different codes are there?`; }
                    else if (kind === 1) { const d = rng.int(3, 7), n = rng.int(2, 4); parts = Array(n).fill(d); q = `A ${n}-digit code uses only the digits 1 to ${d}, and digits may repeat. How many codes are possible?`; }
                    else if (kind === 2) { const n = rng.int(3, 4); parts = [9, ...Array(n - 1).fill(10)]; q = `A ${n}-digit PIN uses the digits 0–9 with repeats allowed, but it cannot start with 0. How many PINs are possible?`; }
                    else if (kind === 3) { const par = rng.pick(['odd', 'even']); parts = [9, 10, 5]; q = `How many three-digit numbers (100 to 999) are ${par}?`; sol = R`First digit: 9 choices (1–9); middle: 10; last: 5 ${par} digits. \(9\times10\times5=450\).`; }
                    else if (kind === 4) { const par = rng.pick(['odd', 'even']), n = rng.int(2, 4); parts = par === 'odd' ? Array(n).fill(5) : [4, ...Array(n - 1).fill(5)]; q = `How many ${['', '', 'two', 'three', 'four'][n]}-digit numbers have only ${par} digits?`; sol = par === 'odd' ? R`Each place has 5 odd digits (1, 3, 5, 7, 9): \(${parts.join(R`\times`)}=${prod(parts)}\).` : R`The first digit cannot be 0, so it has 4 choices (2, 4, 6, 8); the others have 5 (0, 2, 4, 6, 8): \(${parts.join(R`\times`)}=${prod(parts)}\).`; }
                    else if (kind === 5) { const L = rng.int(3, 6), n = rng.int(2, 4); const letters = 'ABCDEF'.slice(0, L).split(''); parts = Array(n).fill(L); q = `How many ${n}-letter "words" (any arrangement, sense not needed, letters may repeat) can be made from the letters ${list(letters)}?`; }
                    else { const n = rng.int(3, 5); parts = [...Array(n).fill(2)]; q = `A quiz has ${n} true-or-false questions. In how many different ways can all ${n} questions be answered?`; }
                    const tot = prod(parts);
                    return mk(q, CA.num(tot), sol || R`Multiply the choices for each place: \(${parts.join(R`\times`)}=${tot}\).`, { parts });
                },
            },
            {
                id: 'tree-read', name: 'Read a tree diagram', level: 2,
                gen(rng) {
                    const sets = rng.pick([
                        { heads: ['drink', 'snack'], pools: [['milk', 'juice', 'water'], ['apple', 'pear', 'grapes', 'muffin']], who: 'NAME chooses a drink and then a snack at random' },
                        { heads: ['bread', 'filling'], pools: [['white', 'brown', 'rye'], ['ham', 'egg', 'cheese', 'tuna']], who: 'A sandwich shop picks a bread and then a filling at random for its "mystery sandwich"' },
                        { heads: ['color', 'size'], pools: [['red', 'blue', 'black', 'white'], ['S', 'M', 'L']], who: 'A T-shirt is chosen at random: first a color, then a size' },
                        { heads: ['day', 'time', 'room'], pools: [['Mon', 'Wed', 'Fri'], ['am', 'pm'], ['A', 'B']], who: 'A club meeting is set at random: a day, then a time, then a room' },
                        { heads: ['coin', 'coin', 'coin'], pools: [['H', 'T'], ['H', 'T'], ['H', 'T']], who: 'Three coins are tossed', coins: true },
                        { heads: ['main', 'side', 'drink'], pools: [['pasta', 'rice'], ['salad', 'soup', 'fries'], ['tea', 'milk']], who: 'NAME picks a main, a side and a drink at random' },
                    ]);
                    const name = rng.pick(NAMES);
                    const levels = sets.pools.map(p => (sets.coins ? p : p.slice(0, rng.int(2, p.length))));
                    if (prod(levels.map(l => l.length)) > 12) return this.gen(rng);
                    const all = cartesian(levels), tot = all.length;
                    let w, t;
                    if (sets.coins) {
                        const k = rng.int(0, 3);
                        [w, t] = rng.pick([[k === 0 ? 'no heads' : `exactly ${k} head${k > 1 ? 's' : ''}`, o => o.filter(c => c === 'H').length === k], [`at least ${Math.max(1, k)} tails`, o => o.filter(c => c === 'T').length >= Math.max(1, k)], ['the same result on the first and third coin', o => o[0] === o[2]]]);
                    } else {
                        const a = rng.pick(levels[0]), b = rng.pick(levels[1]), bNot = rng.bool(0.4);
                        if (levels.length === 2 || rng.bool(0.5)) [w, t] = bNot ? [`${a} but not ${b}`, o => o[0] === a && o[1] !== b] : [`${a} and ${b}`, o => o[0] === a && o[1] === b];
                        else { const c = rng.pick(levels[2]); [w, t] = [`${b} and ${c}`, o => o[1] === b && o[2] === c]; }
                    }
                    const fav = all.filter(t).length;
                    if (fav === 0) return this.gen(rng);
                    const fig = tree(levels, { heads: sets.heads, sep: sets.coins ? '' : ' ', colW: 44, outcomes: sets.coins || levels.length < 3 });
                    return mk(R`${sets.who.replace('NAME', name)}. The tree diagram shows every outcome, all equally likely. What is the probability of ${w}?`,
                        CA.frac(fav, tot), R`The tree has ${tot} end points (outcomes). ${fav} of them ${fav === 1 ? 'is' : 'are'} ${w}. \(P=${fq(fav, tot)}\).`,
                        { levels, w }, fig);
                },
            },
            {
                id: 'dice-tricky', name: 'Two dice: think harder', level: 3,
                gen(rng) {
                    const k = rng.pick([3, 4, 6, 7, 8, 9]), c = rng.int(2, 3), S = rng.pick([6, 6, 8]);
                    const ev = rng.pick([
                        { w: 'the sum is greater than the product', t: (a, b) => a + b > a * b },
                        { w: 'one number is a multiple of the other', t: (a, b) => a % b === 0 || b % a === 0 },
                        { w: 'the two-digit number made with the first die as the tens digit and the second die as the ones digit is prime', t: (a, b) => isPrime(10 * a + b) },
                        { w: `the two-digit number made with the first die as the tens digit and the second die as the ones digit is a multiple of ${k}`, t: (a, b) => (10 * a + b) % k === 0 },
                        { w: 'the difference of the two numbers is a prime number', t: (a, b) => isPrime(Math.abs(a - b)) },
                        { w: `the larger number is at least ${c === 2 ? 'twice' : 'three times'} the smaller`, t: (a, b) => Math.max(a, b) >= c * Math.min(a, b) },
                        { w: 'the sum is a factor of the product', t: (a, b) => (a * b) % (a + b) === 0 },
                        { w: `the product is greater than ${c === 2 ? 'twice' : 'three times'} the sum`, t: (a, b) => a * b > c * (a + b) },
                        { w: 'the sum and the product are both even', t: (a, b) => (a + b) % 2 === 0 && (a * b) % 2 === 0 },
                        { w: `the sum is odd and the product is a multiple of ${c + 1}`, t: (a, b) => (a + b) % 2 === 1 && (a * b) % (c + 1) === 0 },
                        { w: `the numbers differ by exactly ${c}`, t: (a, b) => Math.abs(a - b) === c },
                        { w: 'the product is a perfect square or a prime', t: (a, b) => CA.isSquare(a * b) || isPrime(a * b) },
                        { w: 'the product ends in the digit 0 or 5', t: (a, b) => (a * b) % 5 === 0 },
                        { w: 'the first number divided by the second is a whole number', t: (a, b) => a % b === 0 },
                        { w: `the sum is a multiple of ${k > 6 ? 5 : k}`, t: (a, b) => (a + b) % (k > 6 ? 5 : k) === 0 },
                    ]);
                    const DS = range(1, S), all = cartesian([DS, DS]), tot = S * S;
                    const favs = all.filter(([a, b]) => ev.t(a, b));
                    if (!favs.length) return this.gen(rng);
                    const rows = DS.map(a => favs.filter(f => f[0] === a).length);
                    const show = favs.length <= 14 ? `: ${favs.map(([a, b]) => `(${a},${b})`).join(' ')}` : R` (row by row, first die 1 to ${S}: \(${rows.join('+')}\))`;
                    const dice = S === 6 ? 'Two fair six-sided dice, a first and a second, are rolled' : 'Two fair 8-sided dice (numbered 1 to 8), a first and a second, are rolled';
                    return mk(R`${dice}. What is the probability that ${ev.w}?`, CA.frac(favs.length, tot),
                        R`Check all ${tot} cells of the ${S} × ${S} table. ${favs.length} work${show}. \(P=${fq(favs.length, tot)}\).`, { w: ev.w, S, k, c });
                },
            },
            {
                id: 'count-restrict', name: 'Counting with a twist', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 4), name = rng.pick(NAMES);
                    if (kind === 0) {
                        const a = rng.int(3, 8), b = rng.int(2, 6), c = rng.int(2, 4);
                        const q = R`${name} has ${a} shirts, ${b} pairs of pants and ${c} pairs of shoes. One shirt is orange and one pair of pants is purple, and ${name} refuses to wear the orange shirt with the purple pants. How many outfits (shirt, pants, shoes) can ${name} wear?`;
                        return mk(q, CA.num(a * b * c - c), R`All outfits: \(${a}\times${b}\times${c}=${a * b * c}\). Banned: orange with purple, with any of ${c} pairs of shoes: ${c}. \(${a * b * c}-${c}=${a * b * c - c}\).`, { kind, a, b, c });
                    }
                    if (kind === 1) {
                        const L = rng.int(3, 6), n = rng.int(2, 4), letters = 'ABCDEF'.slice(0, L);
                        const all = L ** n, none = (L - 1) ** n;
                        const q = R`Codes of ${n} letters are made from ${list(letters.split(''))}, with repeats allowed. How many codes contain at least one A?`;
                        return mk(q, CA.num(all - none), R`All codes: \(${L}^{${n}}=${all}\). Codes with no A: \(${L - 1}^{${n}}=${none}\). With at least one A: \(${all}-${none}=${all - none}\).`, { kind, L, n });
                    }
                    if (kind === 2) {
                        const ev = rng.pick([
                            { w: 'all three digits are odd', t: x => /^[13579]{3}$/.test(String(x)), how: R`5 odd digits in each place: \(5\times5\times5=125\)` },
                            { w: 'all three digits are even', t: x => /^[02468]{3}$/.test(String(x)), how: R`the first digit is 2, 4, 6 or 8 and the others any of 0, 2, 4, 6, 8: \(4\times5\times5=100\)` },
                            { w: 'all three digits are the same', t: x => /^(\d)\1\1$/.test(String(x)), how: R`111, 222, …, 999: 9 numbers` },
                            { w: 'it reads the same forwards and backwards (like 373)', t: x => String(x)[0] === String(x)[2], how: R`choose the first digit (9 ways) and the middle (10 ways); the last must copy the first: \(9\times10=90\)` },
                            { w: 'it has no digit 0 and no digit 9', t: x => !/[09]/.test(String(x)), how: R`8 choices (1–8) in each place: \(8\times8\times8=512\)` },
                            { w: 'its last digit is 5 and its first digit is odd', t: x => x % 10 === 5 && Number(String(x)[0]) % 2 === 1, how: R`\(5\times10\times1=50\)` },
                        ]);
                        const fav = range(100, 999).filter(ev.t).length;
                        return mk(R`A three-digit number (100 to 999) is chosen at random. What is the probability that ${ev.w}?`, CA.frac(fav, 900),
                            R`There are 900 three-digit numbers. Favorable, place by place: ${ev.how}. \(P=${fq(fav, 900)}\).`, { kind, w: ev.w });
                    }
                    if (kind === 3) {
                        const p = rng.int(2, 5), s = rng.int(2, 4), N = rng.int(20, 90);
                        const need = Math.ceil(N / (p * s));
                        const q = R`${name} has ${p} pairs of pants and ${s} pairs of shoes. What is the smallest number of shirts ${name} needs to be able to make at least ${N} different outfits (shirt, pants, shoes)?`;
                        return mk(q, CA.num(need), R`Each shirt gives \(${p}\times${s}=${p * s}\) outfits. \(${N}\div${p * s}${N % (p * s) ? R`\approx` : '='}${CA.round(N / (p * s), 2)}\), so ${need} shirts (\(${need * p * s}\) outfits) are needed.`, { kind, p, s, N });
                    }
                    const n = rng.int(3, 4), k = rng.int(1, n - 1), s = rng.pick([6, 8]), par = rng.pick(['even', 'odd', 'prime']);
                    const all = cartesian(Array(n).fill(['H', 'T'])).filter(o => o.filter(c => c === 'H').length === k).length;
                    const dn = range(1, s).filter(par === 'prime' ? isPrime : x => (x % 2 === 0) === (par === 'even')).length;
                    const q = R`${CW[n]} coins are tossed and a ${s}-sided die is rolled. How many of the outcomes have exactly ${k} head${k > 1 ? 's' : ''} and ${par === 'prime' ? 'a' : 'an'} ${par} number?`;
                    return mk(q, CA.num(all * dn), R`Coin patterns with exactly ${k} head${k > 1 ? 's' : ''}: ${all}. ${par[0].toUpperCase() + par.slice(1)} numbers on the die: ${dn}. Together: \(${all}\times${dn}=${all * dn}\).`, { kind, n, k, s, par });
                },
            },
            {
                id: 'three-dice', name: 'Three dice', level: 3,
                gen(rng) {
                    const t = rng.int(3, 18), rel = rng.pick(['=', '=', '≤', '≥']);
                    const ev = rng.pick([
                        { w: `the sum is ${rel === '=' ? t : rel === '≤' ? `at most ${t}` : `at least ${t}`}`, t: o => (rel === '=' ? sum(o) === t : rel === '≤' ? sum(o) <= t : sum(o) >= t), max: 60 },
                        { w: 'all three dice show the same number', t: o => o[0] === o[1] && o[1] === o[2] },
                        { w: 'all three numbers are different', t: o => new Set(o).size === 3 },
                        { w: 'exactly two of the dice show the same number', t: o => new Set(o).size === 2 },
                        { w: 'the product is odd', t: o => prod(o) % 2 === 1 },
                        { w: 'all three numbers are greater than 4', t: o => o.every(x => x > 4) },
                        { w: 'the numbers are in increasing order from first to third (each larger than the one before)', t: o => o[0] < o[1] && o[1] < o[2] },
                        { w: 'the sum is even', t: o => sum(o) % 2 === 0 },
                        { w: 'the three numbers can be arranged to make 1, 2, 3', t: o => o.slice().sort().join('') === '123' },
                        { w: `the largest of the three numbers is ${Math.min(6, Math.max(2, t % 6 + 1))}`, t: o => Math.max(...o) === Math.min(6, Math.max(2, t % 6 + 1)) },
                        { w: `the smallest of the three numbers is ${Math.min(5, t % 6 + 1)}`, t: o => Math.min(...o) === Math.min(5, t % 6 + 1) },
                        { w: `the sum is a multiple of ${t % 3 + 3}`, t: o => sum(o) % (t % 3 + 3) === 0 },
                    ]);
                    const all = cartesian([D6, D6, D6]), fav = all.filter(ev.t).length;
                    if (fav === 0 || fav === 216 || (ev.max && fav > ev.max)) return this.gen(rng);
                    const groups = {};
                    all.filter(ev.t).forEach(o => { const key = o.slice().sort().join(''); groups[key] = (groups[key] || 0) + 1; });
                    const keys = Object.keys(groups);
                    const how = keys.length <= 7 ? ` Sorted by the numbers rolled: ${keys.map(kk => `${kk.split('').join('-')} (${groups[kk]} order${groups[kk] > 1 ? 's' : ''})`).join(', ')}.` : '';
                    return mk(R`Three fair dice (red, green and blue) are rolled. What is the probability that ${ev.w}?`, CA.frac(fav, 216),
                        R`There are \(6^3=216\) ordered outcomes, and ${fav} are favorable.${how} \(P=${fq(fav, 216)}\).`, { w: ev.w, t, rel });
                },
            },
        ],

        assignment: [
            ['counting-principle', 4], ['sample-space', 3], ['read-table', 4], ['coin-and-die', 4],
            ['dice-sum', 4], ['dice-other', 4], ['coins', 3], ['outfit-prob', 3], ['two-spinners', 3], ['codes', 3], ['tree-read', 3],
            ['dice-tricky', 4], ['count-restrict', 4], ['three-dice', 4],
        ],
    });
})();
