/* Math Olympiad — Session 1: Solve a Simpler Problem: Sums & Patterns */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const cm = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ',');          // 247050 → "247,050" (plain text)
    const tn = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '{,}');        // the same inside TeX
    const T = n => n * (n + 1) / 2;
    const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');                                            // 1 + 2 + … + n
    const NAMES = ['Mia', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha'];
    /** The arithmetic list first, first+step, … , last: count and sum. */
    const list = (first, step, last) => { const n = (last - first) / step + 1; return { n, s: (first + last) * n / 2 }; };
    /** "(first + last) × count ÷ 2 = sum" as TeX. */
    const pairTex = (f, l, n) => R`(${tn(f)}+${tn(l)})\times ${n}\div 2=${tn((f + l) * n / 2)}`;
    const countTex = (f, l, d) => R`(${tn(l)}-${tn(f)})\div ${d}+1=${(l - f) / d + 1}`;

    /** A problem.  `chk` holds the givens for the independent checker outside the repo; it never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** Two staircases 1..n fit together into an n by (n+1) rectangle. */
    function stairFig(n, s = 22) {
        let b = '';
        for (let r = 0; r < n; r++) for (let c = 0; c <= n; c++) {
            const mine = c <= r;   // staircase A: row r has r+1 squares
            b += F.rect(6 + c * s, 6 + r * s, s, s, { fill: mine ? SHADE : FILL, width: 1 });
        }
        b += F.text(6 + (n + 1) * s / 2, 6 + n * s + 16, `${n} rows × ${n + 1} columns`, { size: 12 });
        return F.svg(12 + (n + 1) * s, 30 + n * s, b, { label: 'two staircases make a rectangle' });
    }
    /** An n by n square split into L-shaped layers of 1, 3, 5, … squares. */
    function oddSquareFig(n, s = 22) {
        let b = '';
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
            const layer = Math.max(r, c);
            b += F.rect(6 + c * s, 6 + r * s, s, s, { fill: layer % 2 ? FILL : SHADE, width: 1 });
        }
        for (let k = 0; k < n; k++) b += F.text(6 + n * s + 14, 6 + k * s + s / 2 + 4, `${2 * k + 1}`, { size: 11, fill: ACCENT });
        return F.svg(36 + n * s, 12 + n * s, b, { label: 'odd numbers make a square' });
    }
    /** Rows of consecutive odd (or even) numbers: row k holds k numbers. */
    function triangleFig(rows, even) {
        let b = '', v = even ? 2 : 1;
        const w = 34, h = 24;
        for (let r = 1; r <= rows; r++) {
            const x0 = 120 - (r * w) / 2;
            b += F.text(14, 8 + r * h, `row ${r}`, { size: 11, anchor: 'start', fill: ACCENT });
            for (let k = 0; k < r; k++) { b += F.text(x0 + k * w + w / 2 + 20, 8 + r * h, `${v}`, { size: 13 }); v += 2; }
        }
        b += F.text(140, 8 + (rows + 1) * h - 6, '⋮', { size: 14 });
        return F.svg(250, 14 + (rows + 1) * h, b, { label: 'triangle of numbers' });
    }

    // ── Values used by the tutorial and examples ─────────────────────────
    const E1 = { n: 100 };
    const E2 = { a: 41, b: 60 };                     // odd numbers from 41 to 60
    const E2l = list(41, 2, 59);
    const E3 = list(10, 2, 98);                      // every 2-digit even number
    const E5 = { s: 203, d: 10, L: 300 };            // addresses 203, 213, …, 293
    const E5last = E5.s + Math.floor((E5.L - 1 - E5.s) / E5.d) * E5.d;
    const E5l = list(E5.s, E5.d, E5last);

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'odd-range': p => p.chk.lo === 31 && p.chk.hi === 40,
        'digit-class': (p, t) => /three-digit even number/.test(t),
        'address-sum': p => p.chk.s === 101 && p.chk.d === 10 && p.chk.L === 200,
        'both-sides': p => p.chk.s === 101 && p.chk.d === 10 && p.chk.L === 200,
        'alt-sum': p => p.chk.top === 120 && p.chk.s === 2,
    };
    function avoidCopies(lesson) {
        for (const g of lesson.practice) {
            const bad = AVOID[g.id];
            if (!bad) continue;
            const gen = g.gen;
            g.gen = function (rng) { for (;;) { const p = gen.call(this, rng); if (!bad(p, plain(p.q))) return p; } };
        }
        return lesson;
    }

    CA.register(avoidCopies({
        id: 1,

        tutorial: [
            {
                h: 'The strategy: make it smaller first',
                html: R`
                <p>Some contest problems look huge: "add up every even number with three digits", "what is the
                   100th row of this pattern?". Nobody wants to add 450 numbers by hand. The trick that strong
                   problem solvers use is to <strong>solve a simpler problem first</strong>.</p>
                <ol>
                    <li>Make the problem <strong>small</strong>: 5 numbers instead of 500, row 3 instead of row 100.</li>
                    <li>Solve a few small cases carefully and <strong>write the answers in a table</strong>.</li>
                    <li>Look for a <strong>pattern</strong> or a shortcut that works every time.</li>
                    <li>Use the shortcut on the big problem — and check it once more on a small case.</li>
                </ol>
                <table>
                    <tr><th>Add the first … odd numbers</th><th>Sum</th></tr>
                    <tr><td>1</td><td>1</td></tr>
                    <tr><td>1 + 3</td><td>4</td></tr>
                    <tr><td>1 + 3 + 5</td><td>9</td></tr>
                    <tr><td>1 + 3 + 5 + 7</td><td>16</td></tr>
                </table>
                <p>The sums are 1, 4, 9, 16 — the square numbers! So the first 50 odd numbers should add up to
                   \(50\times50=2500\). Small cases turned a long job into one multiplication.</p>
                <div class="ca-key"><strong>Key idea.</strong> When a problem is too big to do directly, shrink it,
                   solve the small versions, and let the pattern tell you the answer.</div>`,
            },
            {
                h: 'Pairing like Gauss',
                html: R`
                <p>A famous story says that when Carl Friedrich Gauss was a schoolboy, his teacher asked the class
                   to add \(1+2+3+\dots+100\). Gauss answered in moments. He paired the numbers from the two ends:</p>
                <div class="ca-formula">\[ 1+100=101,\quad 2+99=101,\quad 3+98=101,\quad \dots,\quad 50+51=101 \]</div>
                <p>There are 50 pairs, each worth 101, so the sum is \(50\times101=5050\).</p>
                <p>Here is a picture of the same idea for \(1+2+3+4+5\). Two copies of the staircase fit together
                   into a rectangle, so one staircase is <em>half</em> the rectangle:</p>
                ${F.row(F.cap(stairFig(5), 'dark: 1+2+3+4+5, light: 5+4+3+2+1'))}
                <p>\(1+2+3+4+5 = 5\times6\div2 = 15\).</p>
                <div class="ca-formula">\[ \text{Sum} = (\text{first} + \text{last}) \times \text{number of terms} \div 2 \]</div>
                <p>This works for <strong>any list that goes up by the same step</strong>: \(1+2+\dots+n\),
                   \(53+55+\dots+69\), \(203+213+\dots+293\). Pairing the ends always gives equal pairs, because
                   when the first number goes up by a step, the last one goes down by the same step.</p>
                <div class="ca-tip"><strong>Odd number of terms?</strong> Then one number is left in the middle with
                   no partner. The formula still works (try \(1+2+3+4+5\)), or you can say: sum = middle number
                   × number of terms, because the middle number is the average.</div>`,
            },
            {
                h: 'Counting the terms — the fence-post trap',
                html: R`
                <p>The formula needs the <strong>number of terms</strong>, and that is where most mistakes happen.
                   How many numbers are in \(4, 7, 10, \dots, 61\)? It is <em>not</em> \(61-4=57\), and it is not
                   \(57\div3=19\) either.</p>
                <div class="ca-formula">\[ \text{number of terms} = (\text{last} - \text{first}) \div \text{step} + 1 \]</div>
                <p>So there are \((61-4)\div3+1=20\) terms. Check with a simpler problem: \(4, 7, 10\) has
                   \((10-4)\div3+1=3\) terms. ✓ The "+1" is there for the same reason a fence 10 m long with a
                   post every metre has 11 posts: you count the first post too.</p>
                <div class="ca-warn"><strong>Find the real first and last number.</strong> "Every odd number from
                   52 to 70" starts at <strong>53</strong> and ends at <strong>69</strong>. "Every three-digit multiple of 4"
                   runs from 100 to <strong>996</strong>. Always write down the actual first and last terms before
                   using any formula.</div>
                <table>
                    <tr><th>List</th><th>First</th><th>Last</th><th>Step</th><th>Terms</th></tr>
                    <tr><td>odd numbers from 52 to 70</td><td>53</td><td>69</td><td>2</td><td>\((69-53)\div2+1=9\)</td></tr>
                    <tr><td>two-digit even numbers</td><td>10</td><td>98</td><td>2</td><td>\((98-10)\div2+1=45\)</td></tr>
                    <tr><td>three-digit multiples of 5</td><td>100</td><td>995</td><td>5</td><td>\((995-100)\div5+1=180\)</td></tr>
                </table>`,
            },
            {
                h: 'Odd and even numbers from 1',
                html: R`
                <p>Two shortcuts are worth knowing by heart. The first one we found from small cases:</p>
                <div class="ca-formula">\[ 1+3+5+\dots+(2n-1) = n\times n \quad\text{(the first } n \text{ odd numbers)} \]</div>
                ${F.row(F.cap(oddSquareFig(5), 'each L-shaped layer adds the next odd number'))}
                <p>The picture shows why: each new L-shaped layer of 3, 5, 7, … squares turns an \(n\times n\)
                   square into an \((n+1)\times(n+1)\) square.</p>
                <p>Every even number is one more than an odd number, so the first \(n\) even numbers add up to
                   \(n\) more:</p>
                <div class="ca-formula">\[ 2+4+6+\dots+2n = n\times n + n = n\times(n+1) \]</div>
                <p>Example: \(2+4+\dots+40\) has 20 terms, so it is \(20\times21=420\).</p>
                <div class="ca-warn"><strong>Which odd number is the \(n\)th?</strong> The 1st is 1, the 2nd is 3,
                   the 10th is 19 — the \(n\)th odd number is \(2n-1\). So \(1+3+\dots+59\) has
                   \((59+1)\div2=30\) terms and equals \(30\times30=900\), not \(59\times59\).</div>`,
            },
            {
                h: 'Minus signs: pair them up',
                html: R`
                <p>A long sum with plus and minus signs usually hides tiny pairs. Look at
                   \(100-98+96-94+\dots+4-2\). Group the terms two at a time:</p>
                <div class="ca-formula">\[ (100-98)+(96-94)+\dots+(4-2) = 2+2+\dots+2 \]</div>
                <p>How many pairs? The numbers \(2, 4, \dots, 100\) are 50 numbers, so 25 pairs. The answer is
                   \(25\times2=50\).</p>
                <p>The same idea compares two sums without working either of them out:</p>
                <div class="ca-formula">\[ (2+4+\dots+100)-(1+3+\dots+99) \] \[ = (2-1)+(4-3)+\dots+(100-99) = 50 \]</div>
                <div class="ca-tip"><strong>Two ways, one answer.</strong> You could also use the shortcuts:
                   \(50\times51-50\times50=2550-2500=50\). Contest problems often have several good methods —
                   use one to solve and the other to check.</div>`,
            },
            {
                h: 'Finding a pattern in small cases',
                html: R`
                <p>Sometimes the question is about a pattern that keeps going. Write the odd numbers in rows:</p>
                ${F.row(triangleFig(4, false))}
                <p>What is the sum of row 20? Don't build 20 rows — solve the simpler problems first:</p>
                <table>
                    <tr><th>Row</th><th>Numbers</th><th>Sum</th></tr>
                    <tr><td>1</td><td>1</td><td>1</td></tr>
                    <tr><td>2</td><td>3 + 5</td><td>8</td></tr>
                    <tr><td>3</td><td>7 + 9 + 11</td><td>27</td></tr>
                    <tr><td>4</td><td>13 + 15 + 17 + 19</td><td>64</td></tr>
                </table>
                <p>1, 8, 27, 64 are \(1\times1\times1\), \(2\times2\times2\), \(3\times3\times3\), \(4\times4\times4\).
                   So row 20 adds up to \(20\times20\times20=8000\).</p>
                <p>You can also <em>explain</em> it: rows 1 to 4 use the first \(1+2+3+4=10\) odd numbers. The first
                   number of row \(n\) is \(n\times n-n+1\) (row 4 starts at \(16-4+1=13\)), and the middle of row
                   \(n\) is \(n\times n\), so the row sum is \(n\times n\times n\).</p>
                <div class="ca-key"><strong>Make a table.</strong> Rows of the table: the case number. Columns: what
                   you are asked for. Three or four rows are usually enough to spot the rule — then test the rule
                   on one more case before trusting it.</div>`,
            },
            {
                h: 'Checklist and classic traps',
                html: R`
                <ul>
                    <li><strong>Write the real first and last terms</strong> (odd numbers "from 52 to 70" → 53 to 69).</li>
                    <li><strong>Count with</strong> \((\text{last}-\text{first})\div\text{step}+1\) — don't forget the +1.</li>
                    <li><strong>Sum</strong> = (first + last) × number of terms ÷ 2. Divide by 2 at the easiest moment:
                        \((10+98)\times45\div2 = 54\times45\).</li>
                    <li>"Between 10 and 50" usually means 10 and 50 are <em>not</em> included; "from 10 to 50
                        inclusive" means they are. Read carefully.</li>
                    <li>"Below 200" or "before 200" means 200 itself is not allowed — find the largest term that
                        really is below.</li>
                    <li>With minus signs, pair the terms and count the pairs.</li>
                    <li>Stuck? Try the problem with tiny numbers, make a table, find the pattern.</li>
                </ul>`,
            },
        ],

        summary: [
            { topic: 'Solve a simpler problem', points: [
                'Shrink the problem, solve small cases, put them in a table.',
                'Spot the pattern, test it on one more case, then use it on the big problem.',
            ] },
            { topic: 'Sums of lists that go up by a step', points: [
                R`Number of terms \(=(\text{last}-\text{first})\div\text{step}+1\)`,
                R`Sum \(=(\text{first}+\text{last})\times\text{number of terms}\div2\)`,
                R`\(1+2+\dots+n=n(n+1)\div2\)`,
            ] },
            { topic: 'Odd and even numbers', points: [
                R`First \(n\) odd numbers: \(1+3+\dots+(2n-1)=n\times n\)`,
                R`First \(n\) even numbers: \(2+4+\dots+2n=n\times(n+1)\)`,
                'Find the real first and last odd/even number in the range.',
            ] },
            { topic: 'Pairing tricks', points: [
                R`Minus signs: \((100-98)+(96-94)+\dots\) — count the pairs.`,
                'Difference of two sums: subtract term by term.',
            ] },
        ],

        examples: [
            {
                title: 'Gauss pairing',
                q: R`What is \(1+2+3+\dots+${E1.n}\)?`,
                steps: [
                    R`Pair the ends: \(1+${E1.n}=${E1.n + 1}\), \(2+${E1.n - 1}=${E1.n + 1}\), and so on.`,
                    R`${E1.n} numbers make \(${E1.n}\div2=${E1.n / 2}\) pairs, each worth ${E1.n + 1}.`,
                    R`\(${E1.n / 2}\times${E1.n + 1}=${tn(T(E1.n))}\).`,
                ],
                answer: R`\(${tn(T(E1.n))}\)`,
            },
            {
                title: 'Odd numbers in a range',
                q: R`What is the sum of every odd number from ${E2.a} to ${E2.b} inclusive?`,
                steps: [
                    R`Real first and last terms: ${E2.a} and \(${E2.b - 1}\) (${E2.b} is even, so it is not in the list).`,
                    R`Number of terms: \(${countTex(41, 59, 2)}\).`,
                    R`Sum: \(${pairTex(41, 59, E2l.n)}\).`,
                    R`Check another way: the middle term is \((41+59)\div2=50\), and \(50\times${E2l.n}=${E2l.s}\). ✓`,
                ],
                answer: R`\(${E2l.s}\)`,
            },
            {
                title: 'Every two-digit even number',
                q: 'What is the sum of every two-digit even number?',
                steps: [
                    R`The list is \(10, 12, 14, \dots, 98\).`,
                    R`Number of terms: \(${countTex(10, 98, 2)}\).`,
                    R`Sum: \(${pairTex(10, 98, E3.n)}\). Easier: \(108\div2=54\), and \(54\times45=${tn(E3.s)}\).`,
                ],
                answer: R`\(${tn(E3.s)}\)`,
            },
            {
                title: 'Plus and minus',
                q: R`What is \(80-77+74-71+\dots+8-5\)?`,
                steps: [
                    R`Pair the terms: \((80-77)+(74-71)+\dots+(8-5)\). Every pair is worth 3.`,
                    R`The pairs start at 80, 74, 68, …, 8: that is \((80-8)\div6+1=13\) pairs.`,
                    R`\(13\times3=39\).`,
                ],
                answer: R`\(39\)`,
            },
            {
                title: 'House numbers on both sides',
                q: `One side of a street has houses numbered ${E5.s}, ${E5.s + E5.d}, ${E5.s + 2 * E5.d}, … counting up by ${E5.d}s, up to the highest number below ${E5.L}. Across the street, every house number is one more than the house facing it. What is the sum of all the house numbers on both sides?`,
                steps: [
                    R`First side: the last number below ${E5.L} is ${E5last}. Terms: \(${countTex(E5.s, E5last, E5.d)}\).`,
                    R`Sum of the first side: \(${pairTex(E5.s, E5last, E5l.n)}\).`,
                    R`The other side has the same ${E5l.n} houses, each 1 more: \(${tn(E5l.s)}+${E5l.n}\times1=${tn(E5l.s + E5l.n)}\).`,
                    R`Both sides: \(${tn(E5l.s)}+${tn(E5l.s + E5l.n)}=${tn(2 * E5l.s + E5l.n)}\).`,
                ],
                answer: R`\(${tn(2 * E5l.s + E5l.n)}\)`,
            },
            {
                title: 'A pattern from small cases',
                q: 'The odd numbers are written in rows: row 1 is 1; row 2 is 3, 5; row 3 is 7, 9, 11; and so on, each row one number longer. What is the first number in row 12, and what is the sum of row 12?',
                fig: triangleFig(4, false),
                steps: [
                    R`Small cases: rows 1–4 start with 1, 3, 7, 13 and add up to 1, 8, 27, 64.`,
                    R`Rows 1 to 11 use \(1+2+\dots+11=66\) odd numbers, so row 12 starts with the 67th odd number, \(2\times67-1=133\). (The rule \(n\times n-n+1\) agrees: \(144-12+1=133\).)`,
                    R`The sums are \(1\times1\times1, 2\times2\times2, \dots\), so row 12 adds up to \(12\times12\times12=1728\).`,
                    R`Check: row 12 is \(133, 135, \dots, 155\); the middle is 144, and \(144\times12=1728\). ✓`,
                ],
                answer: R`first number 133, sum \(1728\)`,
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'sum-1-to-n', name: 'Gauss sums: 1 + 2 + … + n', level: 1,
                gen(rng) {
                    const n = rng.int(15, 200), who = rng.pick(NAMES), ctx = rng.int(0, 3);
                    const sol = n % 2 === 0
                        ? R`Pair the ends: \(1+${n}=${n + 1}\), \(2+${n - 1}=${n + 1}\), … There are \(${n}\div2=${n / 2}\) pairs, so the total is \(${n / 2}\times${n + 1}=${tn(T(n))}\).`
                        : R`Two copies of the sum pair up into ${n} pairs worth \(1+${n}=${n + 1}\) each, so one copy is \(${n}\times${n + 1}\div2=${tn(T(n))}\).`;
                    const q = [
                        R`What is \(1+2+3+\dots+${n}\)?`,
                        `${who} saves $1 on day 1, $2 on day 2, $3 on day 3, and so on, always $1 more than the day before. How many dollars has ${who} saved after ${n} days?`,
                        `A pile of logs has ${n} logs in the bottom row, one fewer log in each row above it, and 1 log in the top row. How many logs are in the pile?`,
                        `A stack of cans in a shop window has 1 can in the top row, 2 cans in the next row, 3 in the next, and so on, with ${n} cans in the bottom row. How many cans are in the stack?`,
                    ][ctx];
                    return mk(q, ctx === 1 ? CA.num(T(n), '$') : CA.num(T(n)), sol, { type: 'range', a: 1, b: n, step: 1 });
                },
            },
            {
                id: 'first-n-odd', name: 'First n odd numbers', level: 1,
                gen(rng) {
                    const n = rng.int(8, 75), ctx = rng.int(0, 2);
                    const q = [
                        `What is the sum of the first ${n} odd numbers?`,
                        R`What is \(1+3+5+\dots+${2 * n - 1}\)?`,
                        `What is the sum of all the odd whole numbers less than ${2 * n}?`,
                    ][ctx];
                    const sol = (ctx === 0 ? '' : R`The odd numbers are \(1, 3, \dots, ${2 * n - 1}\): \((${2 * n - 1}+1)\div2=${n}\) of them. `)
                        + R`The first \(n\) odd numbers add up to \(n\times n\): \(${n}\times${n}=${tn(n * n)}\).`;
                    return mk(q, CA.num(n * n), sol, { type: 'range', a: 1, b: 2 * n - 1, step: 2 });
                },
            },
            {
                id: 'first-n-even', name: 'First n even numbers', level: 1,
                gen(rng) {
                    const n = rng.int(8, 75), ctx = rng.int(0, 2);
                    const q = [
                        `What is the sum of the first ${n} even numbers (2, 4, 6, …)?`,
                        R`What is \(2+4+6+\dots+${2 * n}\)?`,
                        `What is the sum of all the even numbers from 2 to ${2 * n} inclusive?`,
                    ][ctx];
                    const sol = (ctx === 0 ? '' : R`There are \(${2 * n}\div2=${n}\) even numbers. `)
                        + R`The first \(n\) even numbers add up to \(n\times(n+1)\): \(${n}\times${n + 1}=${tn(n * (n + 1))}\).`;
                    return mk(q, CA.num(n * (n + 1)), sol, { type: 'range', a: 2, b: 2 * n, step: 2 });
                },
            },
            {
                id: 'sum-range', name: 'Sum of consecutive numbers', level: 1,
                gen(rng) {
                    const a = rng.int(11, 95), b = a + rng.int(9, 60), ctx = rng.int(0, 2);
                    const n = b - a + 1;
                    const q = [
                        `What is the sum of every whole number from ${a} to ${b} inclusive?`,
                        R`What is \(${a}+${a + 1}+${a + 2}+\dots+${b}\)?`,
                        `The seats in a row are numbered ${a}, ${a + 1}, ${a + 2}, … up to ${b}. What is the sum of all the seat numbers in the row?`,
                    ][ctx];
                    return mk(q, CA.num((a + b) * n / 2),
                        R`There are \(${b}-${a}+1=${n}\) numbers. Sum \(=${pairTex(a, b, n)}\).`,
                        { type: 'range', a, b, step: 1 });
                },
            },

            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'odd-range', name: 'Odd numbers in a range', level: 2,
                gen(rng) {
                    const a = rng.int(10, 160), b = a + rng.int(9, 80), strict = rng.bool(0.3);
                    const lo = strict ? a + 1 : a, hi = strict ? b - 1 : b;
                    const f = lo % 2 ? lo : lo + 1, l = hi % 2 ? hi : hi - 1, { n, s } = list(f, 2, l);
                    const q = strict ? `What is the sum of every odd number greater than ${a} and less than ${b}?`
                        : `What is the sum of every odd number from ${a} to ${b} inclusive?`;
                    return mk(q, CA.num(s),
                        R`The list is \(${f}, ${f + 2}, \dots, ${l}\). Terms: \(${countTex(f, l, 2)}\). Sum \(=${pairTex(f, l, n)}\).`,
                        { type: 'filter', lo, hi, mod: 2, r: 1 });
                },
            },
            {
                id: 'even-range', name: 'Even numbers in a range', level: 2,
                gen(rng) {
                    const a = rng.int(10, 160), b = a + rng.int(9, 80), strict = rng.bool(0.3);
                    const lo = strict ? a + 1 : a, hi = strict ? b - 1 : b;
                    const f = lo % 2 ? lo + 1 : lo, l = hi % 2 ? hi - 1 : hi, { n, s } = list(f, 2, l);
                    const q = strict ? `What is the sum of every even number greater than ${a} and less than ${b}?`
                        : `What is the sum of every even number from ${a} to ${b} inclusive?`;
                    return mk(q, CA.num(s),
                        R`The list is \(${f}, ${f + 2}, \dots, ${l}\). Terms: \(${countTex(f, l, 2)}\). Sum \(=${pairTex(f, l, n)}\).`,
                        { type: 'filter', lo, hi, mod: 2, r: 0 });
                },
            },
            {
                id: 'digit-class', name: 'Every two- or three-digit number of a kind', level: 2,
                gen(rng) {
                    const digits = rng.pick([2, 3, 3]);
                    const lo = digits === 2 ? 10 : 100, hi = digits === 2 ? 99 : 999;
                    // [description, step, remainder]: "multiple of k", odd/even, or "ending in digit d"
                    const mult = digits === 2 ? [3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15]
                        : [3, 4, 5, 6, 7, 8, 9, 11, 12, 15, 20, 25, 50];
                    const kinds = [['odd number', 2, 1], ['even number', 2, 0]]
                        .concat(mult.map(k => [`multiple of ${k}`, k, 0]))
                        .concat([1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => [`number whose ones digit is ${d}`, 10, d]));
                    const [name, k, r] = rng.pick(kinds);
                    let f = lo; while (f % k !== r) f++;
                    let l = hi; while (l % k !== r) l--;
                    const { n, s } = list(f, k, l);
                    const word = digits === 2 ? 'two-digit' : 'three-digit';
                    return mk(`What is the sum of every ${word} ${name}?`, CA.num(s),
                        R`The list is \(${tn(f)}, ${tn(f + k)}, \dots, ${tn(l)}\) (the first and last ${word} ones). Terms: \(${countTex(f, l, k)}\). Sum \(=${pairTex(f, l, n)}\).`,
                        { type: 'filter', lo, hi, mod: k, r });
                },
            },
            {
                id: 'address-sum', name: 'Counting by steps: house numbers', level: 2,
                gen(rng) {
                    for (;;) {
                        const base = rng.pick([0, 100, 200, 300, 400, 500, 1000]), d = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]);
                        const s = base + rng.int(1, Math.min(9, d + 3)), L = base + rng.pick([60, 80, 100, 100, 100]);
                        let l = s; while (l + d < L) l += d;
                        const { n, s: sum } = list(s, d, l);
                        if (n < 6 || n > 30) continue;
                        const ctx = rng.int(0, 2);
                        const q = [
                            `One side of a street has addresses starting at ${s}, counting up by ${d}s, and ending at the highest address possible below ${L}. What is the sum of all the addresses on that side of the street?`,
                            `The lockers in a hallway are numbered ${s}, ${s + d}, ${s + 2 * d}, … counting up by ${d}, and the last locker has the largest such number less than ${L}. What is the sum of all the locker numbers?`,
                            `A runner passes markers numbered ${s}, ${s + d}, ${s + 2 * d}, … (each ${d} more than the one before) and stops at the last marker below ${L}. What is the sum of the numbers on all the markers she passed?`,
                        ][ctx];
                        return mk(q, CA.num(sum),
                            R`The last number below ${L} is ${l}. Terms: \(${countTex(s, l, d)}\). Sum \(=${pairTex(s, l, n)}\).`,
                            { type: 'step', s, d, L, k: 0, both: false });
                    }
                },
            },
            {
                id: 'alt-sum', name: 'Plus and minus: pair them up', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {           // top − (top−s) + (top−2s) − … + 2s − s
                        const s = rng.pick([1, 2, 3, 4, 5]), p = rng.int(12, 60), top = 2 * s * p;
                        const terms = s === 1 ? R`${top}-${top - 1}+${top - 2}-${top - 3}+\dots+2-1` : R`${top}-${top - s}+${top - 2 * s}-${top - 3 * s}+\dots+${2 * s}-${s}`;
                        return mk(R`What is \(${terms}\)?`, CA.num(s * p),
                            R`Pair the terms: \((${top}-${top - s})+(${top - 2 * s}-${top - 3 * s})+\dots\) Each pair is ${s}. There are \(${2 * p}\) numbers, so ${p} pairs: \(${p}\times${s}=${s * p}\).`,
                            { type: 'alt', top, s, extra: 0 });
                    }
                    if (kind === 1) {           // 1 − 2 + 3 − 4 + … − 2k + (2k+1)
                        const k = rng.int(20, 120);
                        return mk(R`What is \(1-2+3-4+5-6+\dots-${2 * k}+${2 * k + 1}\)?`, CA.num(k + 1),
                            R`Keep 1 by itself and pair the rest: \(1+(3-2)+(5-4)+\dots+(${2 * k + 1}-${2 * k})\). That is 1 plus ${k} pairs worth 1: \(1+${k}=${k + 1}\).`,
                            { type: 'alt1', k });
                    }
                    // (a − b) + (c − d) + … style, written with brackets, step s between terms
                    const s = rng.pick([2, 3, 4, 5, 10]), p = rng.int(5, 25), top = 2 * s * p + rng.pick([0, s]);
                    const low = top - (2 * p - 1) * s;
                    const pairs = R`(${top}-${top - s})+(${top - 2 * s}-${top - 3 * s})+(${top - 4 * s}-${top - 5 * s})+\dots+(${low + s}-${low})`;
                    return mk(R`What is \(${pairs}\)?`, CA.num(s * p),
                        R`Every bracket is worth ${s}. The brackets start at \(${top}, ${top - 2 * s}, \dots, ${low + s}\): \((${top}-${low + s})\div${2 * s}+1=${p}\) brackets. \(${p}\times${s}=${s * p}\).`,
                        { type: 'alt', top, s, extra: 0, low });
                },
            },
            {
                id: 'sum-difference', name: 'Difference of two sums', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.int(20, 200);
                        return mk(R`What is \((2+4+6+\dots+${2 * n})-(1+3+5+\dots+${2 * n - 1})\)?`, CA.num(n),
                            R`Subtract term by term: \((2-1)+(4-3)+\dots+(${2 * n}-${2 * n - 1})\). That is ${n} ones, so the answer is ${n}.`,
                            { type: 'diff', a: [2, 2 * n, 2], b: [1, 2 * n - 1, 2] });
                    }
                    if (kind === 1) {
                        const n = rng.int(10, 60), k = rng.pick([10, 20, 50, 100, 100, 200]);
                        return mk(R`What is \((${k + 1}+${k + 2}+\dots+${k + n})-(1+2+\dots+${n})\)?`, CA.num(n * k),
                            R`Match them up: \((${k + 1}-1)+(${k + 2}-2)+\dots+(${k + n}-${n})\). Each difference is ${k}, and there are ${n} of them: \(${n}\times${k}=${tn(n * k)}\).`,
                            { type: 'diff', a: [k + 1, k + n, 1], b: [1, n, 1] });
                    }
                    const n = rng.int(15, 80);
                    return mk(`The sum of all the even numbers from 1 to ${2 * n} is E. The sum of all the odd numbers from 1 to ${2 * n} is O. What is E − O?`, CA.num(n),
                        R`Pair each even number with the odd number just before it: \((2-1)+(4-3)+\dots+(${2 * n}-${2 * n - 1})\) — that is ${n} pairs worth 1 each, so \(E-O=${n}\).`,
                        { type: 'diff', a: [2, 2 * n, 2], b: [1, 2 * n - 1, 2] });
                },
            },
            {
                id: 'clock-chimes', name: 'Chiming clocks', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const a = rng.int(1, 6), b = rng.int(a + 4, 12), half = rng.bool();
                        const n = b - a + 1, hours = (a + b) * n / 2, extra = half ? b - a : 0;
                        const q = `A clock strikes once at 1 o'clock, twice at 2 o'clock, and so on, up to 12 times at 12 o'clock.${half ? ' It also strikes once at every half hour (1:30, 2:30, …).' : ''} How many times does it strike from ${a} o'clock to ${b} o'clock, including both of those hours?`;
                        return mk(q, CA.num(hours + extra),
                            R`On the hours: \(${a}+${a + 1}+\dots+${b}=${pairTex(a, b, n)}\).` + (half ? R` Half hours between ${a}:00 and ${b}:00: ${extra}. Total \(${hours}+${extra}=${hours + extra}\).` : ''),
                            { type: 'clock', a, b, half, days: 0 });
                    }
                    const days = rng.pick([1, 2, 3, 7]), half = rng.bool(), byk = rng.pick([1, 1, 2, 3]);
                    const per12 = T(12) * byk + (half ? 12 : 0), total = per12 * 2 * days;
                    const when = days === 1 ? 'a whole day (24 hours)' : days === 7 ? 'a whole week' : `${days} whole days`;
                    const strike = byk === 1 ? 'once at 1 o\'clock, twice at 2 o\'clock, and so on up to 12 times at 12 o\'clock' : `${byk === 2 ? 'twice' : 'three times'} for every hour shown: ${byk} times at 1 o'clock, ${2 * byk} times at 2 o'clock, and so on up to ${12 * byk} times at 12 o'clock`;
                    const q = `A cuckoo clock calls ${strike}, both day and night.${half ? ' It also calls once at every half hour.' : ''} How many calls does it make in ${when}?`;
                    return mk(q, CA.num(total),
                        R`In 12 hours: \(${byk === 1 ? '' : byk + R`\times`}(1+2+\dots+12)${half ? '+12' : ''}=${byk === 1 ? '' : byk + R`\times`}78${half ? '+12' : ''}=${per12}\). A day has two 12-hour rounds: \(${per12}\times2${days > 1 ? R`\times${days}` : ''}=${tn(total)}\).`,
                        { type: 'clockDay', days, half, byk });
                },
            },

            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'both-sides', name: 'House numbers on both sides', level: 3,
                gen(rng) {
                    for (;;) {
                        const base = rng.pick([100, 200, 300, 400, 500, 600]), d = rng.pick([4, 5, 6, 8, 10, 10, 12]);
                        const s = base + rng.int(1, 9), L = base + 100, k = rng.pick([1, 1, 2, 3]);
                        let l = s; while (l + d < L) l += d;
                        const { n, s: sum } = list(s, d, l);
                        if (n < 7) continue;
                        const kWord = k === 1 ? 'one' : k === 2 ? 'two' : 'three';
                        const ask = rng.int(0, 2);
                        if (ask === 2) {
                            return mk(`One side of a street has addresses starting at ${s}, counting up by ${d}s, and ending at the highest address possible below ${L}. Each house on the other side has an address ${kWord} higher than the house facing it. How much greater is the sum of the addresses on the other side than the sum on the first side?`,
                                CA.num(k * n),
                                R`Each of the ${n} houses (\(${countTex(s, l, d)}\)) adds ${k} more, so the difference is \(${n}\times${k}=${k * n}\) — no need to add up either side!`,
                                { type: 'step', s, d, L, k, both: 'diff' });
                        }
                        return mk(`One side of a street has addresses starting at ${s}, counting up by ${d}s, and ending at the highest address possible below ${L}. Each house on the other side has an address ${kWord} higher than the house facing it. What is the sum of all the addresses on both sides of the street?`,
                            CA.num(2 * sum + k * n),
                            R`First side: last address ${l}, \(${countTex(s, l, d)}\) houses, sum \(${pairTex(s, l, n)}\). Other side: \(${tn(sum)}+${n}\times${k}=${tn(sum + k * n)}\). Both: \(${tn(2 * sum + k * n)}\).`,
                            { type: 'step', s, d, L, k, both: true });
                    }
                },
            },
            {
                id: 'page-twice', name: 'The page added twice (or missed)', level: 3,
                gen(rng) {
                    const n = rng.int(20, 90), twice = rng.bool(0.6), who = rng.pick(NAMES);
                    const x = twice ? rng.int(2, n) : rng.int(2, n - 1);
                    const S = twice ? T(n) + x : T(n) - x;
                    const q = twice
                        ? `The pages of a book are numbered 1, 2, 3, … up to the last page. ${who} added up all the page numbers but added one page number twice by mistake, and got ${cm(S)}. Which page number was added twice?`
                        : `The pages of a book are numbered 1, 2, 3, … up to the last page. ${who} added up all the page numbers but missed one page (not the last page) and got ${cm(S)}. Which page number was missed?`;
                    const sol = twice
                        ? R`Find the triangle number just below ${cm(S)}: \(1+2+\dots+${n}=${n}\times${n + 1}\div2=${tn(T(n))}\), while \(1+\dots+${n + 1}=${tn(T(n + 1))}\) is too big. So the book has ${n} pages and the extra is \(${tn(S)}-${tn(T(n))}=${x}\).`
                        : R`The true sum must be a bit more than ${cm(S)}: \(1+2+\dots+${n}=${tn(T(n))}\) (and \(1+\dots+${n - 1}=${tn(T(n - 1))}\) is too small). So the book has ${n} pages and the missing page is \(${tn(T(n))}-${tn(S)}=${x}\).`;
                    return mk(q, CA.num(x), sol, { type: 'page', S, twice });
                },
            },
            {
                id: 'number-triangle', name: 'Rows of odd or even numbers', level: 3,
                gen(rng) {
                    const even = rng.bool(0.35), n = rng.int(7, 25), ask = rng.int(0, 2);
                    const first = even ? n * n - n + 2 : n * n - n + 1, last = first + 2 * (n - 1);
                    const sum = (first + last) * n / 2;
                    const kind = even ? 'even' : 'odd';
                    const intro = even ? 'The even numbers are written in rows: row 1 is 2; row 2 is 4, 6; row 3 is 8, 10, 12; and so on, each row one number longer than the row before.'
                        : 'The odd numbers are written in rows: row 1 is 1; row 2 is 3, 5; row 3 is 7, 9, 11; and so on, each row one number longer than the row before.';
                    const before = T(n - 1);
                    const firstSol = R`Rows 1 to ${n - 1} use \(1+2+\dots+${n - 1}=${before}\) ${kind} numbers, so row ${n} starts with the ${ord(before + 1)} ${kind} number, \(${even ? R`2\times${before + 1}` : R`2\times${before + 1}-1`}=${first}\).`;
                    if (ask === 0) return mk(`${intro} What is the first number in row ${n}?`, CA.num(first), firstSol, { type: 'tri', even, n, ask }, triangleFig(4, even));
                    if (ask === 1) return mk(`${intro} What is the last number in row ${n}?`, CA.num(last),
                        firstSol + R` Row ${n} has ${n} numbers, so it ends at \(${first}+2\times${n - 1}=${last}\).`, { type: 'tri', even, n, ask }, triangleFig(4, even));
                    return mk(`${intro} What is the sum of the numbers in row ${n}?`, CA.num(sum),
                        firstSol + R` It ends at \(${last}\). Sum \(=${pairTex(first, last, n)}\).` + (even ? '' : R` (Pattern: row \(n\) adds up to \(n\times n\times n\).)`),
                        { type: 'tri', even, n, ask }, triangleFig(4, even));
                },
            },
            {
                id: 'odd-reverse', name: 'Odd sums backwards', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2), who = rng.pick(NAMES);
                    if (kind === 0) {
                        const n = rng.int(12, 70);
                        return mk(R`\(1+3+5+\dots+N=${tn(n * n)}\), where \(N\) is odd. What is \(N\)?`, CA.num(2 * n - 1),
                            R`The first \(n\) odd numbers add up to \(n\times n\), and \(${n}\times${n}=${tn(n * n)}\), so there are ${n} terms. The ${ord(n)} odd number is \(2\times${n}-1=${2 * n - 1}\).`,
                            { type: 'oddN', S: n * n });
                    }
                    if (kind === 1) {
                        let K; do { K = rng.int(150, 4000); } while (CA.isSquare(K));
                        const n = Math.floor(Math.sqrt(K)) + 1;
                        return mk(`${who} adds the odd numbers in order, 1 + 3 + 5 + 7 + …, and stops as soon as the total is more than ${cm(K)}. How many odd numbers did ${who} add?`, CA.num(n),
                            R`After \(n\) odd numbers the total is \(n\times n\). \(${n - 1}\times${n - 1}=${tn((n - 1) * (n - 1))}\) is not more than ${cm(K)}, but \(${n}\times${n}=${tn(n * n)}\) is. So ${n} numbers.`,
                            { type: 'oddStop', K });
                    }
                    // a square of tiles grows by L-shaped layers
                    const big = rng.int(10, 40), small = rng.int(3, big - 4);
                    return mk(`A square made of ${small} × ${small} tiles is turned into a ${big} × ${big} square by adding L-shaped layers around two sides: the first new layer has ${2 * small + 1} tiles, the next has ${2 * small + 3}, and so on. How many tiles are added in all?`,
                        CA.num(big * big - small * small),
                        R`Each layer is the next odd number, so the layers are \(${2 * small + 1}+${2 * small + 3}+\dots+${2 * big - 1}\) (the last one has ${2 * big - 1} tiles). That is \(1+3+\dots+${2 * big - 1}\) minus \(1+3+\dots+${2 * small - 1}\): \(${big}\times${big}-${small}\times${small}=${big * big - small * small}\).`,
                        { type: 'oddLayers', big, small });
                },
            },
        ],

        assignment: [
            ['sum-1-to-n', 4], ['first-n-odd', 4], ['first-n-even', 3], ['sum-range', 4],
            ['odd-range', 3], ['even-range', 3], ['digit-class', 4], ['address-sum', 3], ['alt-sum', 4], ['sum-difference', 3], ['clock-chimes', 3],
            ['both-sides', 3], ['page-twice', 3], ['number-triangle', 3], ['odd-reverse', 3],
        ],
    }));
})();
