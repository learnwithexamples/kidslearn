/* Math Olympiad — Session 2: Counting by Steps: Arithmetic Sequences */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const cm = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ',');          // plain text 12,345
    const tn = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '{,}');        // TeX 12{,}345
    const NAMES = ['Mia', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha'];
    const ord = k => k + (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th');
    const WORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'];
    const term = (a, d, k) => a + (k - 1) * d;
    /** "a, a+d, a+2d, a+3d, …" as TeX. */
    const seqTex = (a, d, k = 4) => Array.from({ length: k }, (_, i) => tn(a + i * d)).join(', ') + R`, \dots`;
    const seqText = (a, d, k = 4) => Array.from({ length: k }, (_, i) => cm(a + i * d)).join(', ') + ', …';
    const sgn = d => (d < 0 ? R`-${-d}` : R`+${d}`);
    /** "a + (k−1)×d = t" as TeX, also for negative steps. */
    const nthTex = (a, d, k) => R`${tn(a)}+(${k}-1)\times${d < 0 ? `(${d})` : d}=${tn(a)}${sgn((k - 1) * d)}=${tn(term(a, d, k))}`;
    const countTex = (f, l, d) => R`(${tn(l)}-${tn(f)})\div ${d}+1=${(l - f) / d + 1}`;
    const pairTex = (f, l, n) => R`(${tn(f)}+${tn(l)})\times ${n}\div 2=${tn((f + l) * n / 2)}`;

    /** A problem.  `chk` holds the givens for the independent checker outside the repo; it never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** The first `rows` rows of a tile pattern: row 1 has a tiles, each row d more. */
    function tileRowsFig(a, d, rows = 3) {
        const most = a + (rows - 1) * d, s = Math.min(14, Math.floor(230 / most));
        let b = '';
        for (let r = 0; r < rows; r++) {
            const k = a + r * d, x0 = 58 + (most - k) * s / 2;
            b += F.text(6, 16 + r * (s + 8) + s / 2, `row ${r + 1}`, { size: 11, anchor: 'start', fill: ACCENT });
            for (let i = 0; i < k; i++) b += F.rect(x0 + i * s, 10 + r * (s + 8), s, s, { fill: i < a ? FILL : SHADE, width: 1 });
        }
        return F.svg(66 + most * s, 16 + rows * (s + 8), b, { label: 'rows of tiles' });
    }
    /** Toothpick figures 1, 2, 3 of a row of squares, triangles or hexagons. */
    const SHAPES = {
        square: { a: 4, d: 3, name: 'squares', one: 'square' },
        triangle: { a: 3, d: 2, name: 'triangles', one: 'triangle' },
        hexagon: { a: 6, d: 5, name: 'hexagons', one: 'hexagon' },
    };
    function toothFig(shape) {
        const s = 18;
        let b = '', x = 26;
        const stick = (x1, y1, x2, y2) => F.line(x1, y1, x2, y2, { stroke: '#b7791f', width: 3 });
        for (let fig = 1; fig <= 3; fig++) {
            let w = 0;
            if (shape === 'square') {
                for (let i = 0; i < fig; i++) {
                    const X = x + i * s;
                    b += stick(X, 20, X + s, 20) + stick(X, 20 + s, X + s, 20 + s) + stick(X, 20, X, 20 + s) + stick(X + s, 20, X + s, 20 + s);
                }
                w = fig * s;
            } else if (shape === 'triangle') {
                // alternating up/down triangles: fig k uses k triangles
                for (let i = 0; i < fig; i++) {
                    const X = x + i * s / 2, up = i % 2 === 0, h = s * 0.87;
                    if (up) b += stick(X, 20 + h, X + s / 2, 20) + stick(X + s / 2, 20, X + s, 20 + h) + stick(X, 20 + h, X + s, 20 + h);
                    else b += stick(X, 20, X + s, 20) + stick(X + s / 2, 20 + h, X + s, 20);
                }
                w = (fig + 1) * s / 2;
            } else {
                const r = 10, hw = r * 0.87;
                for (let i = 0; i < fig; i++) {
                    const cx = x + hw + i * 2 * hw, cy = 29;
                    const p = [0, 1, 2, 3, 4, 5].map(k => F.polar(cx, cy, r, 90 + 60 * k));
                    for (let k = 0; k < 6; k++) b += stick(p[k][0], p[k][1], p[(k + 1) % 6][0], p[(k + 1) % 6][1]);
                }
                w = fig * 2 * hw;
            }
            b += F.text(x + w / 2, 62, `Figure ${fig}`, { size: 11 });
            x += Math.max(w, 30) + 30;
        }
        return F.svg(x - 4, 70, b, { label: 'toothpick figures' });
    }

    // ── Values used by the tutorial and examples ─────────────────────────
    const X1 = { a: 7, d: 5 };
    const X2 = { a: 8, d: 7, l: 393 };
    const X3 = { a: 10, d: 4, n: 15 };
    const X3l = term(X3.a, X3.d, X3.n);
    const X4 = { i: 5, ti: 31, j: 12, tj: 73, k: 30 };
    const X4d = (X4.tj - X4.ti) / (X4.j - X4.i), X4a = X4.ti - (X4.i - 1) * X4d;
    const X5 = { n: 25, N: 100 };                   // squares in a row: figure n uses 3n+1
    const X6 = { a: 2, d: 3, b: 3, e: 5, top: 200 };  // 2, 5, 8, … and 3, 8, 13, …

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'nth-term-small': (p, t) => /\b5, 13, 21\b/.test(t),
        'nth-term-big': (p, t) => /\b5, 13, 21\b/.test(t),
        'tile-total': (p, t) => /\b12 tiles\b/.test(t) && /\b3 more tiles\b/.test(t) && /\b(10|20) rows\b/.test(t),
    };
    // Topics keep one sheet from asking the same question type three times in a row.
    const TOPIC = { 'two-terms': p => 'two-' + p.chk.ask, 'insert-terms': p => 'ins-' + p.chk.ask };
    function avoidCopies(lesson) {
        for (const g of lesson.practice) {
            const bad = AVOID[g.id] || (() => false), topic = TOPIC[g.id];
            if (!AVOID[g.id] && !topic) continue;
            const gen = g.gen;
            g.gen = function (rng) {
                for (;;) {
                    const p = gen.call(this, rng);
                    if (bad(p, plain(p.q))) continue;
                    if (topic) p.topic = topic(p);
                    return p;
                }
            };
        }
        return lesson;
    }

    CA.register(avoidCopies({
        id: 2,

        tutorial: [
            {
                h: 'Lists that grow by the same step',
                html: R`
                <p>Look at these lists of numbers:</p>
                <ul>
                    <li>\(5, 8, 11, 14, 17, \dots\) — each number is <strong>3 more</strong> than the one before.</li>
                    <li>\(100, 93, 86, 79, \dots\) — each number is <strong>7 less</strong> than the one before.</li>
                    <li>\(1, 3, 5, 7, \dots\) — the odd numbers: always 2 more.</li>
                </ul>
                <p>A list where you always add (or always subtract) the <strong>same amount</strong> is called an
                   <strong>arithmetic sequence</strong>. The numbers in it are its <strong>terms</strong>, and the
                   fixed amount is the <strong>common difference</strong> (the step).</p>
                ${F.row(F.cap(tileRowsFig(5, 3, 3), 'row 1: 5 tiles, then 3 more tiles in every row'))}
                <p>Arithmetic sequences hide everywhere in contest problems: rows of tiles or seats, money saved
                   every week, house numbers counting by 10s, figures made of toothpicks, a train leaving every
                   15 minutes.</p>
                <div class="ca-key"><strong>Key idea.</strong> To know an arithmetic sequence completely you need only
                   two things: the <strong>first term</strong> and the <strong>step</strong>.</div>`,
            },
            {
                h: 'Jumping to the Nth term',
                html: R`
                <p>What is the 26th term of \(5, 8, 11, 14, \dots\)? You could write out 26 numbers — or think about
                   how many steps you take. Make it simpler first:</p>
                <table>
                    <tr><th>Term</th><th>Value</th><th>Steps of 3 added to 5</th></tr>
                    <tr><td>1st</td><td>5</td><td>0</td></tr>
                    <tr><td>2nd</td><td>8</td><td>1</td></tr>
                    <tr><td>3rd</td><td>11</td><td>2</td></tr>
                    <tr><td>10th</td><td>32</td><td>9</td></tr>
                </table>
                <p>To reach the \(N\)th term you take <strong>one step fewer</strong> than \(N\):</p>
                <div class="ca-formula">\[ N\text{th term} = \text{first term} + (N-1)\times\text{step} \]</div>
                <p>So the 26th term is \(5+25\times3=80\).</p>
                <div class="ca-warn"><strong>The off-by-one trap.</strong> \(5+26\times3=83\) is the <em>27th</em>
                   term. Think of a staircase: to stand on the 26th stair from the 1st, you climb 25 times.</div>
                <p>For a <strong>decreasing</strong> sequence the step is subtracted: the 12th term of
                   \(100, 93, 86, \dots\) is \(100-11\times7=23\).</p>`,
            },
            {
                h: 'How many terms? Which term?',
                html: R`
                <p>Turn the formula around. In \(5, 8, 11, \dots, 203\) the distance from first to last is
                   \(203-5=198\), which is \(198\div3=66\) steps. 66 steps join 67 terms (like 66 gaps between 67
                   fence posts).</p>
                <div class="ca-formula">\[ \text{number of terms} = (\text{last}-\text{first})\div\text{step}+1 \]</div>
                <p>The same thinking answers "<strong>which term is 203?</strong>" — it is the 67th term.</p>
                <div class="ca-tip"><strong>Is a number in the list at all?</strong> 100 is in \(5, 8, 11, \dots\)
                   only if \(100-5=95\) is a multiple of 3. It isn't, so 100 is not a term. Every term leaves
                   the same remainder when divided by the step (here remainder 2).</div>
                <p>Counting multiples is the same problem: the multiples of 7 from 100 to 300 are
                   \(105, 112, \dots, 294\), so there are \((294-105)\div7+1=28\) of them. Another way:
                   \(300\div7\) gives 42 multiples up to 300, \(99\div7\) gives 14 below 100, and \(42-14=28\).</p>`,
            },
            {
                h: 'Adding up an arithmetic sequence',
                html: R`
                <p>Pair the first and last terms, the second and second-last, and so on. Every pair has the same
                   total, so:</p>
                <div class="ca-formula">\[ \text{Sum} = (\text{first}+\text{last})\times\text{number of terms}\div2 \]</div>
                <p><strong>Tile rows.</strong> The first row of a patio has 9 tiles, and every row has 4 more than
                   the row before. How many tiles are in the first 12 rows?</p>
                <ol>
                    <li>Last row: \(9+11\times4=53\) tiles.</li>
                    <li>Sum: \((9+53)\times12\div2=372\) tiles.</li>
                </ol>
                <div class="ca-tip"><strong>Another way to see it.</strong> The average row has
                   \((9+53)\div2=31\) tiles, and there are 12 rows: \(31\times12=372\). The average of an
                   arithmetic sequence is always the average of its first and last terms.</div>
                <div class="ca-warn">Don't confuse "how many tiles are in row 12" (one term: 53) with "how many tiles
                   are in 12 rows" (the sum: 372). Underline what the question asks for.</div>`,
            },
            {
                h: 'Finding the step from two terms',
                html: R`
                <p>Sometimes you are not told the first term or the step. Suppose the 4th term is 23 and the 10th
                   term is 53. From the 4th term to the 10th term is \(10-4=6\) steps, and the value grew by
                   \(53-23=30\). So:</p>
                <div class="ca-formula">\[ \text{step} = \frac{53-23}{10-4} = \frac{30}{6} = 5 \]</div>
                <p>Walk back 3 steps to the first term: \(23-3\times5=8\). Now any term is easy: the 25th term is
                   \(8+24\times5=128\).</p>
                <p><strong>Filling in a gap.</strong> Five numbers are placed between 8 and 44 so that all seven
                   numbers form an arithmetic sequence. Seven terms have 6 steps, so each step is
                   \((44-8)\div6=6\): the list is \(8, 14, 20, 26, 32, 38, 44\).</p>
                <div class="ca-warn">Five numbers <em>between</em> two others make 7 terms and 6 gaps — not 5 gaps.
                   Draw the gaps if you are not sure.</div>`,
            },
            {
                h: 'Patterns in pictures',
                html: R`
                <p>Many contest sequences come from pictures. Here a row of squares is made of toothpicks:</p>
                ${F.row(toothFig('square'))}
                <table>
                    <tr><th>Figure</th><th>1</th><th>2</th><th>3</th><th>4</th><th>\(n\)</th></tr>
                    <tr><td>Toothpicks</td><td>4</td><td>7</td><td>10</td><td>13</td><td>\(4+(n-1)\times3=3n+1\)</td></tr>
                </table>
                <p>Each new square shares one side with the square before it, so it needs only 3 new toothpicks.
                   That is the step. Figure 50 uses \(3\times50+1=151\) toothpicks.</p>
                <p>Going backwards: with 100 toothpicks, \(3n+1\le100\) gives \(n\le33\), so the largest figure is
                   figure 33 (it uses 100 toothpicks exactly).</p>
                <div class="ca-key"><strong>Look for what is added each time.</strong> If the same amount is added at
                   every stage, it's an arithmetic sequence — find the first term and the step, then use the formulas.</div>`,
            },
            {
                h: 'Checklist and classic traps',
                html: R`
                <ul>
                    <li>\(N\)th term \(=\) first \(+(N-1)\times\) step. One step fewer than the term number!</li>
                    <li>Number of terms \(=(\text{last}-\text{first})\div\text{step}+1\).</li>
                    <li>Sum \(=(\text{first}+\text{last})\times\text{number of terms}\div2\).</li>
                    <li>Step from two terms: difference of values ÷ difference of positions.</li>
                    <li>"\(k\) numbers between \(A\) and \(B\)": \(k+2\) terms, \(k+1\) steps.</li>
                    <li>Numbers in two sequences at once: the common terms form a new sequence whose step is the
                        least common multiple of the two steps.</li>
                    <li>Always check your rule with the 1st and 2nd terms before using it for the 100th.</li>
                </ul>`,
            },
        ],

        summary: [
            { topic: 'Arithmetic sequence', points: [
                'Each term is the one before plus a fixed step (the common difference).',
                'First term and step describe the whole sequence.',
            ] },
            { topic: 'Formulas', points: [
                R`\(N\)th term \(=\) first \(+(N-1)\times\) step`,
                R`Number of terms \(=(\text{last}-\text{first})\div\text{step}+1\)`,
                R`Sum \(=(\text{first}+\text{last})\times\text{number of terms}\div2\)`,
            ] },
            { topic: 'Working backwards', points: [
                'Which term is X? Count the steps from the first term, then add 1.',
                'Step from two terms: change in value ÷ change in position.',
                R`\(k\) numbers inserted between two numbers: \(k+1\) steps.`,
            ] },
            { topic: 'Disguises', points: [
                'Rows of tiles or seats, savings, house numbers, toothpick figures.',
                'Multiples in a range; numbers with a given remainder; terms common to two lists.',
            ] },
        ],

        examples: [
            {
                title: 'The 6th and the 26th term',
                q: R`In the sequence \(${seqTex(X1.a, X1.d)}\), what are the 6th term and the 26th term?`,
                steps: [
                    R`First term ${X1.a}, step \(${X1.a + X1.d}-${X1.a}=${X1.d}\).`,
                    R`6th term: 5 steps after the first: \(${nthTex(X1.a, X1.d, 6)}\). (Check by counting: ${Array.from({ length: 6 }, (_, i) => X1.a + i * X1.d).join(', ')}. ✓)`,
                    R`26th term: 25 steps: \(${nthTex(X1.a, X1.d, 26)}\).`,
                ],
                answer: R`${term(X1.a, X1.d, 6)} and ${term(X1.a, X1.d, 26)}`,
            },
            {
                title: 'How many terms?',
                q: R`How many numbers are in the list \(${seqTex(X2.a, X2.d, 3)}, ${X2.l}\)?`,
                steps: [
                    R`Step: \(${X2.a + X2.d}-${X2.a}=${X2.d}\). From ${X2.a} to ${X2.l} is \(${X2.l}-${X2.a}=${X2.l - X2.a}\).`,
                    R`That is \(${X2.l - X2.a}\div${X2.d}=${(X2.l - X2.a) / X2.d}\) steps.`,
                    R`${(X2.l - X2.a) / X2.d} steps join \(${(X2.l - X2.a) / X2.d}+1=${(X2.l - X2.a) / X2.d + 1}\) numbers.`,
                ],
                answer: R`${(X2.l - X2.a) / X2.d + 1}`,
            },
            {
                title: 'Tiles in many rows',
                q: `The first row of a mosaic has ${X3.a} tiles, and each row has ${X3.d} more tiles than the row before. How many tiles are in the first ${X3.n} rows altogether?`,
                fig: tileRowsFig(X3.a, X3.d, 3),
                steps: [
                    R`Row ${X3.n}: \(${nthTex(X3.a, X3.d, X3.n)}\) tiles.`,
                    R`Sum of the rows: \(${pairTex(X3.a, X3l, X3.n)}\).`,
                    R`Check: the average row has \((${X3.a}+${X3l})\div2=${(X3.a + X3l) / 2}\) tiles; \(${(X3.a + X3l) / 2}\times${X3.n}=${(X3.a + X3l) * X3.n / 2}\). ✓`,
                ],
                answer: R`${(X3.a + X3l) * X3.n / 2} tiles`,
            },
            {
                title: 'Two terms given',
                q: `In an arithmetic sequence, the ${ord(X4.i)} term is ${X4.ti} and the ${ord(X4.j)} term is ${X4.tj}. What is the ${ord(X4.k)} term?`,
                steps: [
                    R`From the ${ord(X4.i)} to the ${ord(X4.j)} term: \(${X4.j}-${X4.i}=${X4.j - X4.i}\) steps, and the value grows by \(${X4.tj}-${X4.ti}=${X4.tj - X4.ti}\).`,
                    R`Step \(=${X4.tj - X4.ti}\div${X4.j - X4.i}=${X4d}\).`,
                    R`From the ${ord(X4.j)} term to the ${ord(X4.k)} term: \(${X4.k - X4.j}\) more steps: \(${X4.tj}+${X4.k - X4.j}\times${X4d}=${X4.tj + (X4.k - X4.j) * X4d}\).`,
                    R`Check with the first term: \(${X4.ti}-${X4.i - 1}\times${X4d}=${X4a}\), and \(${nthTex(X4a, X4d, X4.k)}\). ✓`,
                ],
                answer: R`${term(X4a, X4d, X4.k)}`,
            },
            {
                title: 'Toothpick squares',
                q: `Rows of squares are made from toothpicks, as shown. How many toothpicks are needed for Figure ${X5.n}? What is the largest figure that can be made with ${X5.N} toothpicks?`,
                fig: toothFig('square'),
                steps: [
                    R`Figure 1 uses 4 toothpicks, and each new square adds 3: the sequence is \(4, 7, 10, \dots\).`,
                    R`Figure ${X5.n}: \(${nthTex(4, 3, X5.n)}\) toothpicks.`,
                    R`Figure \(n\) uses \(3n+1\). With ${X5.N}: \(3n+1\le${X5.N}\), so \(n\le${Math.floor((X5.N - 1) / 3)}\) (Figure ${Math.floor((X5.N - 1) / 3)} uses ${3 * Math.floor((X5.N - 1) / 3) + 1}; Figure ${Math.floor((X5.N - 1) / 3) + 1} would need ${3 * Math.floor((X5.N - 1) / 3) + 4}).`,
                ],
                answer: R`${3 * X5.n + 1} toothpicks; Figure ${Math.floor((X5.N - 1) / 3)}`,
            },
            {
                title: 'Numbers in both lists',
                q: R`How many numbers less than ${X6.top} appear in both \(${seqTex(X6.a, X6.d)}\) and \(${seqTex(X6.b, X6.e)}\)?`,
                steps: [
                    R`Write a few terms: \(2, 5, \mathbf{8}, 11, 14, 17, 20, \mathbf{23}, \dots\) and \(3, \mathbf{8}, 13, 18, \mathbf{23}, \dots\) The first common number is 8.`,
                    R`Common numbers repeat every \(\text{LCM}(3, 5)=15\): \(8, 23, 38, \dots\)`,
                    R`The largest one below ${X6.top} is \(8+12\times15=188\) (the next, 203, is too big).`,
                    R`Count: \(${countTex(8, 188, 15)}\).`,
                ],
                answer: R`13`,
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'nth-term-small', name: 'Find a term', level: 1,
                gen(rng) {
                    const down = rng.bool(0.3), k = rng.int(6, 16);
                    const d = down ? -rng.int(2, 9) : rng.int(2, 12);
                    const a = down ? rng.int(-d * k + 3, -d * k + 60) : rng.int(1, 40);
                    const t = term(a, d, k), ctx = rng.int(0, 2), who = rng.pick(NAMES);
                    if (ctx === 2 && !down) {
                        return mk(`On day 1 ${who} reads ${a} pages, and every day after that ${who} reads ${d} pages more than the day before. How many pages does ${who} read on day ${k}?`,
                            CA.num(t, 'pages'), R`Day ${k} is ${k - 1} steps after day 1: \(${nthTex(a, d, k)}\).`, { type: 'term', a, d, k });
                    }
                    return mk(R`What is the ${ord(k)} term of the sequence \(${seqTex(a, d)}\)?`, CA.num(t),
                        R`Step \(${d}\). The ${ord(k)} term is ${k - 1} steps after the first: \(${nthTex(a, d, k)}\).`, { type: 'term', a, d, k });
                },
            },
            {
                id: 'how-many-terms', name: 'How many terms?', level: 1,
                gen(rng) {
                    const d = rng.int(2, 13), a = rng.int(1, 30), n = rng.int(12, 90), l = term(a, d, n), ctx = rng.int(0, 2);
                    const q = [
                        R`How many numbers are in the list \(${seqTex(a, d, 3)}, ${tn(l)}\)?`,
                        `A frog starts at the ${a} m mark and hops forward exactly ${d} m at a time. It lands on the ${cm(l)} m mark and stops. How many marks has it stood on, counting the start and the finish?`,
                        `Seats in a long hall are numbered ${a}, ${a + d}, ${a + 2 * d}, … up to ${cm(l)}, counting up by ${d}. How many seats are there?`,
                    ][ctx];
                    return mk(q, CA.num(n), R`\(${countTex(a, l, d)}\). (Steps between, plus 1 for the first.)`, { type: 'count', a, d, l });
                },
            },
            {
                id: 'tile-row', name: 'Rows that grow', level: 1,
                gen(rng) {
                    const a = rng.int(3, 15), d = rng.int(2, 6), k = rng.int(7, 30), t = term(a, d, k);
                    const ask = rng.int(0, 2), ctx = rng.pick([['tiles', 'A tiled path'], ['seats', 'A theater'], ['chairs', 'A garden concert']]);
                    if (ask === 2) {
                        return mk(`${ctx[1]} has ${a} ${ctx[0]} in row 1, and every row has ${d} more ${ctx[0]} than the row before. Which row has exactly ${t} ${ctx[0]}?`, CA.num(k),
                            R`Steps from ${a} to ${t}: \((${t}-${a})\div${d}=${k - 1}\). So it is row \(${k - 1}+1=${k}\).`, { type: 'pos', a, d, t }, a + 2 * d <= 18 ? tileRowsFig(a, d, 3) : undefined);
                    }
                    return mk(`${ctx[1]} has ${a} ${ctx[0]} in row 1, and every row has ${d} more ${ctx[0]} than the row before. How many ${ctx[0]} are in row ${k}?`, CA.num(t, ctx[0]),
                        R`Row ${k} is ${k - 1} steps after row 1: \(${nthTex(a, d, k)}\).`, { type: 'term', a, d, k }, a + 2 * d <= 18 ? tileRowsFig(a, d, 3) : undefined);
                },
            },

            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'nth-term-big', name: 'Far-away terms', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const d = rng.int(3, 15), a = rng.int(1, 30), k = rng.pick([25, 30, 40, 50, 60, 75, 99, 100, 101, 150, 200]);
                        return mk(R`What is the ${ord(k)} term of \(${seqTex(a, d)}\)?`, CA.num(term(a, d, k)),
                            R`\(${nthTex(a, d, k)}\).`, { type: 'term', a, d, k });
                    }
                    if (kind === 1) {
                        const mm = rng.int(3, 12), r = rng.int(1, mm - 1), k = rng.int(20, 120);
                        return mk(`List the positive whole numbers that leave a remainder of ${r} when divided by ${mm}, from smallest to largest. What is the ${ord(k)} number in the list?`, CA.num(term(r, mm, k)),
                            R`The list is \(${seqTex(r, mm)}\) — first term ${r}, step ${mm}. \(${nthTex(r, mm, k)}\).`, { type: 'rem', mm, r, k });
                    }
                    const d = -rng.int(3, 11), k = rng.int(20, 60), a = -d * k + rng.int(5, 200);
                    return mk(R`The sequence \(${seqTex(a, d)}\) counts down. What is its ${ord(k)} term?`, CA.num(term(a, d, k)),
                        R`Step \(${d}\). \(${nthTex(a, d, k)}\).`, { type: 'term', a, d, k });
                },
            },
            {
                id: 'ap-sum', name: 'Add up the sequence', level: 2,
                gen(rng) {
                    const d = rng.int(2, 11), a = rng.int(1, 40), n = rng.int(10, 50), l = term(a, d, n);
                    return mk(R`What is \(${[0, 1, 2].map(i => tn(a + i * d)).join('+')}+\dots+${tn(l)}\)?`, CA.num((a + l) * n / 2),
                        R`Step ${d}. Terms: \(${countTex(a, l, d)}\). Sum \(=${pairTex(a, l, n)}\).`, { type: 'sum', a, d, l });
                },
            },
            {
                id: 'tile-total', name: 'Totals over many rows or days', level: 2,
                gen(rng) {
                    const a = rng.int(4, 25), d = rng.int(2, 7), n = rng.int(8, 30), l = term(a, d, n), who = rng.pick(NAMES), ctx = rng.int(0, 3);
                    const q = [
                        `The first row of a tiled floor has ${a} tiles, and each row has ${d} more tiles than the row before. How many tiles are in the first ${n} rows altogether?`,
                        `A stadium section has ${a} seats in the front row, and each row behind it has ${d} more seats. The section has ${n} rows. How many seats does it have?`,
                        `${who} practices piano for ${a} minutes on day 1 and then ${d} minutes more each day than the day before. How many minutes does ${who} practice in the first ${n} days altogether?`,
                        `${who} puts $${a} in a jar in week 1 and each week puts in $${d} more than the week before. How much money is in the jar after ${n} weeks?`,
                    ][ctx];
                    const unit = ['tiles', 'seats', 'minutes', '$'][ctx];
                    return mk(q, CA.num((a + l) * n / 2, unit),
                        R`The last one is \(${nthTex(a, d, n)}\). Total \(=${pairTex(a, l, n)}\).`, { type: 'sum', a, d, l });
                },
            },
            {
                id: 'count-multiples', name: 'Counting multiples in a range', level: 2,
                gen(rng) {
                    const k = rng.int(3, 19), A = rng.int(20, 400), B = A + rng.int(100, 900), kind = rng.int(0, 1);
                    if (kind === 0) {
                        const f = Math.ceil(A / k) * k, l = Math.floor(B / k) * k;
                        return mk(`How many multiples of ${k} are there from ${A} to ${cm(B)} inclusive?`, CA.num((l - f) / k + 1),
                            R`The first is ${f} and the last is ${cm(l)}. \(${countTex(f, l, k)}\).`, { type: 'mult', A, B, k, r: 0 });
                    }
                    const r = rng.int(1, k - 1);
                    let f = A; while (f % k !== r) f++;
                    let l = B; while (l % k !== r) l--;
                    return mk(`How many whole numbers from ${A} to ${cm(B)} inclusive leave a remainder of ${r} when divided by ${k}?`, CA.num((l - f) / k + 1),
                        R`They form a list with step ${k}: the first is ${f} and the last is ${cm(l)}. \(${countTex(f, l, k)}\).`, { type: 'mult', A, B, k, r });
                },
            },
            {
                id: 'term-position', name: 'Which term is it?', level: 2,
                gen(rng) {
                    const down = rng.bool(0.3), k = rng.int(15, 120);
                    const d = down ? -rng.int(2, 9) : rng.int(3, 14);
                    const a = down ? -d * k + rng.int(1, 50) : rng.int(1, 30);
                    const t = term(a, d, k);
                    return mk(R`In the sequence \(${seqTex(a, d)}\), which term is ${tn(t)}? (For example, answer 7 if it is the 7th term.)`, CA.num(k),
                        R`Steps from ${a} to ${t}: \((${t}-${a})\div${d < 0 ? `(${d})` : d}=${k - 1}\). So it is term number \(${k - 1}+1=${k}\).`, { type: 'pos', a, d, t });
                },
            },
            {
                id: 'two-terms', name: 'Two terms given', level: 2,
                gen(rng) {
                    for (;;) {
                        const d = rng.int(2, 12), a = rng.int(-5, 30), i = rng.int(2, 8), j = i + rng.int(3, 10), k = rng.int(j + 3, 60), ask = rng.int(0, 2);
                        const ti = term(a, d, i), tj = term(a, d, j);
                        if (ti <= 0 || (ask === 1 && a <= 0)) continue;
                        const intro = `In an arithmetic sequence, the ${ord(i)} term is ${ti} and the ${ord(j)} term is ${tj}.`;
                        const stepSol = R`From term ${i} to term ${j} is ${j - i} steps; the value grows \(${tj}-${ti}=${tj - ti}\), so the step is \(${tj - ti}\div${j - i}=${d}\).`;
                        if (ask === 0) return mk(`${intro} What is the ${ord(k)} term?`, CA.num(term(a, d, k)),
                            stepSol + R` Then the ${ord(k)} term is \(${tj}+${k - j}\times${d}=${term(a, d, k)}\).`, { type: 'two', i, ti, j, tj, ask, k });
                        if (ask === 1) return mk(`${intro} What is the first term?`, CA.num(a),
                            stepSol + R` Go back ${i - 1} steps from term ${i}: \(${ti}-${i - 1}\times${d}=${a}\).`, { type: 'two', i, ti, j, tj, ask });
                        return mk(`${intro} What is the common difference (the step)?`, CA.num(d), stepSol, { type: 'two', i, ti, j, tj, ask });
                    }
                },
            },
            {
                id: 'insert-terms', name: 'Numbers placed between', level: 2,
                gen(rng) {
                    const k = rng.int(3, 9), d = rng.int(2, 15), A = rng.int(1, 60), B = A + (k + 1) * d, ask = rng.int(0, 2);
                    const intro = `${k} numbers are placed between ${A} and ${B} so that all ${k + 2} numbers, in order, form an arithmetic sequence.`;
                    const stepSol = R`${k + 2} terms have ${k + 1} steps, so each step is \((${B}-${A})\div${k + 1}=${d}\).`;
                    if (ask === 0) return mk(`${intro} What is the step?`, CA.num(d), stepSol, { type: 'ins', A, B, k, ask });
                    if (ask === 1) {
                        const j = rng.int(1, k);
                        return mk(`${intro} Counting from the ${A} end, what is the ${WORD[j]} number placed between them?`, CA.num(A + j * d),
                            stepSol + R` The ${WORD[j]} inserted number is \(${A}+${j}\times${d}=${A + j * d}\).`, { type: 'ins', A, B, k, ask, j });
                    }
                    return mk(`${intro} What is the sum of the ${k} numbers placed between them?`, CA.num((A + B) * k / 2),
                        stepSol + R` The inserted numbers run from ${A + d} to ${B - d}: sum \(=${pairTex(A + d, B - d, k)}\).`, { type: 'ins', A, B, k, ask });
                },
            },

            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'common-terms', name: 'Numbers in both lists', level: 3,
                gen(rng) {
                    for (;;) {
                        const d = rng.int(2, 7), e = rng.int(3, 9);
                        if (d === e || CA.gcd(d, e) !== 1) continue;
                        const a = rng.int(1, d + 4), b = rng.int(1, e + 4), top = rng.pick([100, 150, 200, 250, 300, 400, 500]);
                        let c = Math.max(a, b);                     // first common term
                        while (!((c - a) % d === 0 && (c - b) % e === 0)) c++;
                        const L = d * e;
                        if (c >= top) continue;
                        const last = c + Math.floor((top - 1 - c) / L) * L, n = (last - c) / L + 1;
                        return mk(R`How many numbers less than ${top} appear in both \(${seqTex(a, d)}\) and \(${seqTex(b, e)}\)?`, CA.num(n),
                            R`The first number in both lists is ${c}. Common numbers repeat every \(\text{LCM}(${d}, ${e})=${L}\): \(${c}, ${c + L}, \dots, ${last}\). Count: \(${countTex(c, last, L)}\).`,
                            { type: 'common', a, d, b, e, top });
                    }
                },
            },
            {
                id: 'toothpicks', name: 'Toothpick patterns', level: 3,
                gen(rng) {
                    const shape = rng.pick(['square', 'triangle', 'hexagon']), S = SHAPES[shape], ask = rng.int(0, 1);
                    const rule = R`Figure 1 uses ${S.a} toothpicks and each new ${S.one} adds ${S.d}, so Figure \(n\) uses \(${S.a}+(n-1)\times${S.d}\).`;
                    if (ask === 0) {
                        const N = rng.int(60, 400), n = Math.floor((N - S.a) / S.d) + 1, used = term(S.a, S.d, n);
                        return mk(`Rows of ${S.name} are made from toothpicks, as shown, each figure one ${S.one} longer than the one before. What is the number of the largest figure that can be made with ${N} toothpicks?`, CA.num(n),
                            rule + R` Figure ${n} uses ${used} toothpicks, and Figure ${n + 1} would need ${used + S.d}, more than ${N}.`, { type: 'tooth', a: S.a, d: S.d, N, ask }, toothFig(shape));
                    }
                    const n = rng.int(6, 20), l = term(S.a, S.d, n);
                    return mk(`Rows of ${S.name} are made from toothpicks, as shown. ${rng.pick(NAMES)} builds Figure 1, Figure 2, …, up to Figure ${n}, each one separately. How many toothpicks are used in all?`, CA.num((S.a + l) * n / 2),
                        rule + R` Figure ${n} uses ${l}. Total \(=${pairTex(S.a, l, n)}\).`, { type: 'tooth', a: S.a, d: S.d, n, ask }, toothFig(shape));
                },
            },
            {
                id: 'sum-backwards', name: 'From the sum back to a term', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 1);
                    if (kind === 0) {
                        const k = rng.pick([5, 6, 7, 8, 9, 10, 12, 15]), d = rng.int(2, 9), a = rng.int(3, 80);
                        const S = k * a + d * k * (k - 1) / 2;
                        return mk(`${k} numbers in an arithmetic sequence with step ${d} add up to ${cm(S)}. What is the smallest of the ${k} numbers?`, CA.num(a),
                            R`If the smallest is \(x\), the numbers are \(x, x+${d}, \dots, x+${(k - 1) * d}\). The extra parts add to \(${d}\times(0+1+\dots+${k - 1})=${d * k * (k - 1) / 2}\). So \(${k}x=${S}-${d * k * (k - 1) / 2}=${k * a}\) and \(x=${a}\).`,
                            { type: 'sumBack', k, d, S, kind });
                    }
                    const n = rng.int(8, 30), d = rng.int(2, 9), a = rng.int(2, 40), l = term(a, d, n), S = (a + l) * n / 2;
                    return mk(`An arithmetic sequence starts at ${a} and has ${n} terms. Its terms add up to ${cm(S)}. What is its last term?`, CA.num(l),
                        R`Sum \(=(\text{first}+\text{last})\times${n}\div2\), so \(${a}+\text{last}=${tn(S)}\times2\div${n}=${a + l}\). Last term \(=${a + l}-${a}=${l}\).`,
                        { type: 'sumBack', a, n, S, kind });
                },
            },
            {
                id: 'rows-for-total', name: 'How many rows for the total?', level: 3,
                gen(rng) {
                    const a = rng.int(5, 30), d = rng.int(1, 5), n = rng.int(6, 24), S = n * a + d * n * (n - 1) / 2, ctx = rng.int(0, 2), who = rng.pick(NAMES);
                    const q = [
                        `A theater has ${a} seats in the first row, and each row has ${d} more seat${d > 1 ? 's' : ''} than the row before. There are ${cm(S)} seats in all. How many rows are there?`,
                        `${who} stacks cans in rows for a display: ${a} cans in the top row and ${d} more can${d > 1 ? 's' : ''} in each row below it. ${who} uses exactly ${cm(S)} cans. How many rows does the display have?`,
                        `${who} runs ${a} laps on day 1 and ${d} more lap${d > 1 ? 's' : ''} each day than the day before. After how many days has ${who} run exactly ${cm(S)} laps in total?`,
                    ][ctx];
                    const half = n - 1;
                    return mk(q, CA.num(n),
                        R`Guess and check with Sum \(=(\text{first}+\text{last})\times n\div2\). Try \(n=${half}\): last \(=${term(a, d, half)}\), sum \(=${pairTex(a, term(a, d, half), half)}\) — too small. Try \(n=${n}\): last \(=${term(a, d, n)}\), sum \(=${pairTex(a, term(a, d, n), n)}\). ✓ (Each extra row adds more, so no other \(n\) works.)`,
                        { type: 'rows', a, d, S });
                },
            },
        ],

        assignment: [
            ['nth-term-small', 5], ['how-many-terms', 5], ['tile-row', 5],
            ['nth-term-big', 4], ['ap-sum', 4], ['tile-total', 4], ['count-multiples', 3], ['term-position', 3], ['two-terms', 3], ['insert-terms', 2],
            ['common-terms', 3], ['toothpicks', 3], ['sum-backwards', 3], ['rows-for-total', 3],
        ],
    }));
})();
