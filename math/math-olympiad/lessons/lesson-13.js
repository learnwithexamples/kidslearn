/* Math Olympiad — Session 13: Consecutive Numbers & Averages */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const NAMES = ['Ava', 'Ben', 'Chloe', 'Diego', 'Emma', 'Felix', 'Grace', 'Hiro', 'Isla', 'Jamal', 'Kai', 'Lena', 'Maya', 'Noah', 'Omar', 'Priya', 'Quinn', 'Ravi', 'Sofia', 'Theo'];
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (a, n, step = 1) => Array.from({ length: n }, (_, i) => a + i * step);
    const FR = R`If the answer is not a whole number, write it as a common fraction in simplest form.`;
    /** TeX for a fraction that may be whole. */
    const fr = (n, d) => { const [a, b] = CA.reduce(n, d); return b === 1 ? `${a}` : CA.tex.frac(a, b); };
    const plus = x => (x < 0 ? `${x}` : `+${x}`);
    const ordinal = k => ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'][k - 1];

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** Bars for a list of values with a dashed line at their average ("leveling off"). */
    function barsFig(vals, opt = {}) {
        const avg = sum(vals) / vals.length, top = Math.max(...vals);
        const w = 30, gap = 10, H = 110, k = H / top, pad = 16;
        const W = pad * 2 + vals.length * (w + gap) - gap + (opt.label ? 60 : 0);
        let b = '';
        vals.forEach((v, i) => {
            const x = pad + i * (w + gap);
            b += F.rect(x, 24 + H - v * k, w, v * k, { fill: v > avg ? SHADE : FILL });
            b += F.text(x + w / 2, 24 + H - v * k - 4, v, { size: 12, bold: true });
        });
        const y = 24 + H - avg * k;
        b += F.line(pad - 6, y, pad + vals.length * (w + gap) - gap + 6, y, { stroke: ACCENT, dash: true, width: 2 });
        if (opt.label) b += F.text(pad + vals.length * (w + gap) + 2, y + 4, opt.label, { anchor: 'start', size: 12, fill: ACCENT });
        b += F.line(pad - 8, 24 + H, pad + vals.length * (w + gap), 24 + H, { width: 1 });
        return F.svg(W, H + 34, b, { label: 'bar chart with average line' });
    }
    /** Consecutive numbers as a row of boxes with the middle one highlighted. */
    function rowFig(nums, opt = {}) {
        const w = 36, pad = 6, W = pad * 2 + nums.length * w;
        let b = '';
        const mid = (nums.length - 1) / 2;
        nums.forEach((v, i) => {
            const hl = Number.isInteger(mid) ? i === mid : (i === Math.floor(mid) || i === Math.ceil(mid));
            b += F.rect(pad + i * w, 8, w, 28, { fill: hl ? SHADE : FILL });
            b += F.text(pad + i * w + w / 2, 27, v, { bold: hl });
        });
        if (opt.pairs) {
            const n = nums.length;
            for (let i = 0; i < Math.floor(n / 2); i++) {
                const x1 = pad + i * w + w / 2, x2 = pad + (n - 1 - i) * w + w / 2, d = 10 + i * 9;
                b += F.path(`M${x1} 38Q${(x1 + x2) / 2} ${38 + d * 2} ${x2} 38`, { stroke: ACCENT, width: 1.2 });
            }
        }
        return F.svg(W, opt.pairs ? 46 + 9 * Math.floor(nums.length / 2) * 2 + 8 : 44, b, { label: 'consecutive numbers' });
    }

    // Examples (fixed numbers, all shown work derived from these)
    const E1 = { n: 7, s: 245 };                                  // 7 consecutive, sum 245
    const E2 = { n: 6, s: 237 };                                  // 6 consecutive, sum 237
    const E3 = { n: 4, a: 86, b: 88 };                            // 4 tests avg 86, want avg 88
    const E4 = { n1: 12, a1: 85, n2: 8, a2: 90 };
    const E5 = { k: 6, s: 180 };                                  // 6 consecutive odd, sum 180
    const E6 = 45;                                                // ways to write 45

    const waysList = n => {
        const out = [];
        for (let a = 1; a < n; a++) { let s = 0; for (let b = a; s < n; b++) { s += b; if (s === n && b > a) out.push([a, b]); } }
        return out;
    };

    /** Generators may return null to ask for fresh numbers. */
    const retrying = gens => gens.map(g => ({ ...g, gen(rng) { for (;;) { const p = g.gen(rng); if (p) return p; } } }));

    CA.register({
        id: 13,
        assignmentNote: 'Show your work. If an answer is not an integer, write it as a common fraction in simplest form.',

        tutorial: [
            {
                h: 'Consecutive numbers and the middle-number trick',
                html: R`
                <p><strong>Consecutive</strong> whole numbers come one right after another, like 17, 18, 19, 20, 21.
                   Each is 1 more than the one before.</p>
                <p>Suppose the sum of five consecutive numbers is 95. Which are they? You could guess and check, but
                   there is a much faster way. Look at five consecutive numbers around a middle number:</p>
                ${F.row(rowFig([17, 18, 19, 20, 21], { pairs: true }))}
                <p>The number just left of the middle is 1 <em>less</em> than the middle, the one just right is 1
                   <em>more</em>. The outside pair is 2 less and 2 more. The "less" and the "more" cancel, so the five
                   numbers add up to exactly <strong>five copies of the middle number</strong>:
                   ${m(R`17+18+19+20+21 = 5\times19 = 95`)}.</p>
                <div class="ca-key"><strong>The middle-number trick.</strong> For an odd count of consecutive numbers,
                   \[\text{middle number} = \text{sum} \div \text{how many}.\]
                   Then count down to the smallest or up to the largest.</div>
                <p>So for "five consecutive numbers add up to 95": the middle is \(95\div5=19\), the numbers are 17, 18,
                   19, 20, 21, and the largest is 21.</p>
                <div class="ca-tip"><strong>Another way: the algebra way.</strong> Call the smallest number \(n\). The
                   five numbers are \(n, n+1, n+2, n+3, n+4\), and their sum is \(5n+10=95\), so \(5n=85\) and
                   \(n=17\). Both ways must agree — use one to check the other.</div>`,
            },
            {
                h: 'What an average really is',
                html: R`
                <p>The <strong>average</strong> (also called the mean) of some numbers is what each would be if we
                   <em>leveled them off</em> so that they were all equal, without changing the total.</p>
                ${F.row(barsFig([7, 3, 9, 5], { label: 'average 6' }))}
                <p>The tall bars give some of their extra to the short bars until every bar is 6. The total is still
                   ${m('7+3+9+5=24=4\\times6')}.</p>
                <div class="ca-formula">\[\text{average}=\frac{\text{sum}}{\text{how many}}\] \[\text{sum}=\text{average}\times\text{how many}\]</div>
                <div class="ca-key"><strong>Think in totals.</strong> Almost every average problem becomes easy when
                   you turn each average back into a <strong>sum</strong> first: "4 tests with an average of 86" means
                   the 4 tests add up to \(4\times86=344\) points. Work with sums, and only divide at the very end.</div>
                <p>The middle-number trick is the same idea: for consecutive numbers the middle number <em>is</em> the
                   average, because the numbers are perfectly balanced around it.</p>`,
            },
            {
                h: 'An even count, and odd or even numbers',
                html: R`
                <p>With an <strong>even</strong> count of consecutive numbers there is no single middle number — the
                   middle falls <em>between</em> two of them. The average is then a "half" number.</p>
                ${F.row(rowFig([36, 37, 38, 39, 40, 41]))}
                <p>Six consecutive numbers with sum 231: the average is \(231\div6=38\tfrac12\), which lies between 38
                   and 39. So the numbers are 36, 37, 38, 39, 40, 41.</p>
                <div class="ca-tip"><strong>Pairing works too.</strong> In 36 + 37 + 38 + 39 + 40 + 41, pair the first
                   with the last, the second with the second-last…: each pair adds to 77, and there are 3 pairs:
                   \(3\times77=231\). So for an even count, "sum ÷ number of pairs" gives the sum of the two middle
                   numbers.</div>
                <p><strong>Consecutive odd numbers</strong> (like 23, 25, 27, 29) and <strong>consecutive even
                   numbers</strong> (like 40, 42, 44) go up by 2 each time. The middle-number trick still works — just
                   step by 2 when you count down or up.</p>
                <div class="ca-warn"><strong>Classic trap.</strong> "Seven consecutive odd integers add up to 217."
                   The middle is \(217\div7=31\), and the smallest is <em>three steps of 2</em> below it:
                   \(31-6=25\), not \(31-3=28\). (28 is not even odd!)</div>`,
            },
            {
                h: 'Adding up a long run quickly',
                html: R`
                <p>To add a long list of numbers that go up by the same step, use the same balance idea:</p>
                <div class="ca-formula">\[\text{sum}=\frac{\text{first}+\text{last}}{2}\times\text{how many}\]</div>
                <p>The average of an evenly spaced list is the average of its first and last numbers. For example,
                   the even numbers from 40 to 80:</p>
                <ul>
                    <li>How many? \((80-40)\div2+1=21\). Don't forget the <strong>+1</strong> — count both ends!</li>
                    <li>Average: \((40+80)\div2=60\).</li>
                    <li>Sum: \(60\times21=1260\).</li>
                </ul>
                <div class="ca-warn"><strong>Fence-post trap.</strong> From 40 to 80 there are 40 steps of 1, but
                   41 numbers. With a step of 2 there are 20 steps but 21 numbers. Always: number of terms =
                   (last − first) ÷ step + 1.</div>
                <p>A handy fact: the first \(n\) odd numbers \(1+3+5+\dots\) have average \(n\), so they add up to
                   \(n\times n\). The first 120 odd numbers add up to \(120\times120=14400\).</p>`,
            },
            {
                h: 'When a score is added or taken away',
                html: R`
                <p>Contest problems love to change a list of scores. Always compare <strong>totals</strong>.</p>
                <p><strong>Example.</strong> Lena's average on 4 tests is 86. What must she score on the fifth test to
                   raise her average to 88?</p>
                <ul>
                    <li>Total now: \(4\times86=344\).</li>
                    <li>Total needed after 5 tests: \(5\times88=440\).</li>
                    <li>The fifth test must make up the difference: \(440-344=96\).</li>
                </ul>
                <div class="ca-tip"><strong>A shortcut way to see it.</strong> The new score must cover the new
                   average 88 <em>and</em> lift each of the 4 old tests by 2: \(88+4\times2=96\).</div>
                <p><strong>Taking a score away</strong> works the same way: the removed number is
                   (old total) − (new total). If 6 numbers average 20 (total 120) and after one is removed the other 5
                   average 18 (total 90), the removed number is \(120-90=30\).</p>
                <div class="ca-warn"><strong>Common mistake.</strong> Do not just subtract the averages. Going from an
                   average of 86 to 88 does <em>not</em> mean "score 2 more" — the new score must make up 2 points for
                   <em>every</em> test.</div>`,
            },
            {
                h: 'Combining groups — and fixing mistakes',
                html: R`
                <p>Class A has 12 students with an average of 85; class B has 8 students with an average of 90. The
                   average of all 20 students is <em>not</em> \((85+90)\div2\), because the classes have different
                   sizes. Use totals:</p>
                <div class="ca-formula">\[\frac{12\times85+8\times90}{12+8}=\frac{1020+720}{20}=\frac{1740}{20}=87.\]</div>
                <div class="ca-key"><strong>Averages do not add.</strong> Sums add, counts add, and then you divide.
                   The combined average is always between the two group averages, closer to the bigger group.</div>
                <p><strong>Fixing a mistake.</strong> If one score among \(n\) was written down wrong — say 58 instead
                   of 85 — the total was 27 too small, so the average was \(\frac{27}{n}\) too small. Fix the total, then
                   divide again.</p>
                <div class="ca-tip"><strong>Pairs of averages.</strong> If the average of \(a\) and \(b\) is 10, of
                   \(b\) and \(c\) is 13 and of \(a\) and \(c\) is 15, add all three sums:
                   \((a+b)+(b+c)+(a+c)=20+26+30=76\), which counts every letter twice. So \(a+b+c=38\).</div>`,
            },
            {
                h: 'Challenge ideas',
                html: R`
                <p><strong>Sums of consecutive numbers.</strong> 15 can be written as a sum of two or more
                   consecutive positive numbers in 3 ways: \(7+8\), \(4+5+6\) and \(1+2+3+4+5\). Use the middle-number
                   trick: 3 numbers need a middle of \(15\div3=5\); 2 numbers need two middles adding to 15; 5 numbers
                   need a middle of 3. Try each count in turn, and stop when the smallest number would drop below 1.</p>
                <p><strong>Greatest and least.</strong> "Five different positive whole numbers have an average of 20.
                   How large can the largest be?" The total is 100. To make one number big, make the others as
                   <em>small</em> as possible: 1, 2, 3, 4. The largest is \(100-10=90\).</p>
                <p><strong>The next block.</strong> If 8 consecutive numbers add up to S, the next 8 consecutive
                   numbers are each 8 more, so they add up to \(S+8\times8\).</p>
                <div class="ca-key"><strong>Strategy.</strong> Change every average into a total, use the middle
                   number for consecutive numbers, and check your answer by building the actual list.</div>`,
            },
        ],

        summary: [
            { topic: 'Consecutive numbers', points: [
                'Odd count: middle number = sum ÷ how many.',
                'Even count: sum ÷ how many lands halfway between the two middle numbers.',
                'Consecutive odd or even numbers: same trick, but step by 2.',
            ] },
            { topic: 'Averages', points: [
                'average = sum ÷ how many; sum = average × how many.',
                'Turn every average into a total first; divide only at the end.',
                'Sum of an evenly spaced list = (first + last) ÷ 2 × how many.',
            ] },
            { topic: 'Changing scores and groups', points: [
                'New score = new total − old total.',
                'Removed number = old total − new total.',
                'Combined average = (total of all) ÷ (count of all), not the average of the averages.',
            ] },
        ],

        examples: [
            (() => {
                const mid = E1.s / E1.n, h = (E1.n - 1) / 2;
                return {
                    title: 'The middle-number trick',
                    q: `The sum of ${E1.n} consecutive whole numbers is ${E1.s}. What is the largest of these numbers?`,
                    steps: [
                        R`An odd count, so the middle number is the average: \(${E1.s}\div${E1.n}=${mid}\).`,
                        R`There are ${h} numbers above the middle, so the largest is \(${mid}+${h}=${mid + h}\).`,
                        R`Check: the numbers are ${range(mid - h, E1.n).join(', ')}, and ${m(`${E1.n}\\times${mid}=${E1.s}`)}.`,
                    ],
                    answer: R`${mid + h}`,
                };
            })(),
            (() => {
                const avg2 = 2 * E2.s / E2.n, lo = (avg2 - (E2.n - 1)) / 2;
                return {
                    title: 'An even number of consecutive numbers',
                    q: `The sum of ${E2.n} consecutive whole numbers is ${E2.s}. What is the smallest of them?`,
                    steps: [
                        R`The average is \(${E2.s}\div${E2.n}=${CA.tex.mixed(2 * E2.s / CA.gcd(2 * E2.s, 2 * E2.n), 2 * E2.n / CA.gcd(2 * E2.s, 2 * E2.n))}\), halfway between the two middle numbers ${(avg2 - 1) / 2} and ${(avg2 + 1) / 2}.`,
                        R`From ${(avg2 - 1) / 2}, count down ${E2.n / 2 - 1} more: the numbers are ${range(lo, E2.n).join(', ')}.`,
                        R`Check by pairs: ${E2.n / 2} pairs, each adding to ${2 * lo + E2.n - 1}: \(${E2.n / 2}\times${2 * lo + E2.n - 1}=${E2.s}\).`,
                    ],
                    answer: R`${lo}`,
                };
            })(),
            (() => {
                const t0 = E3.n * E3.a, t1 = (E3.n + 1) * E3.b;
                return {
                    title: 'The score needed',
                    q: `Lena's average on ${E3.n} tests is ${E3.a}. What must she score on the next test to raise her average to ${E3.b}?`,
                    fig: F.row(barsFig([84, 90, 82, 88, t1 - t0], { label: `avg ${E3.b}` })),
                    steps: [
                        R`Total so far: \(${E3.n}\times${E3.a}=${t0}\).`,
                        R`Total needed after ${E3.n + 1} tests: \(${E3.n + 1}\times${E3.b}=${t1}\).`,
                        R`The next test must be \(${t1}-${t0}=${t1 - t0}\). (Shortcut: \(${E3.b}+${E3.n}\times${E3.b - E3.a}=${t1 - t0}\).) The picture shows one set of scores that works.`,
                    ],
                    answer: R`${t1 - t0}`,
                };
            })(),
            (() => {
                const t1 = E4.n1 * E4.a1, t2 = E4.n2 * E4.a2, N = E4.n1 + E4.n2;
                return {
                    title: 'Combining two groups',
                    q: `The ${E4.n1} students in one class have an average score of ${E4.a1}. The ${E4.n2} students in another class have an average of ${E4.a2}. What is the average score of all ${N} students?`,
                    steps: [
                        R`Turn averages into totals: \(${E4.n1}\times${E4.a1}=${t1}\) and \(${E4.n2}\times${E4.a2}=${t2}\).`,
                        R`All together: \(${t1}+${t2}=${t1 + t2}\) points for ${N} students.`,
                        R`Average: \(${t1 + t2}\div${N}=${fr(t1 + t2, N)}\). (Not \(${fr(E4.a1 + E4.a2, 2)}\) — the bigger class counts more.)`,
                    ],
                    answer: R`\(${fr(t1 + t2, N)}\)`,
                };
            })(),
            (() => {
                const avg = E5.s / E5.k, lo = avg - (E5.k - 1);
                return {
                    title: 'Consecutive odd numbers',
                    q: `The sum of ${E5.k} consecutive odd numbers is ${E5.s}. What is the greatest of them?`,
                    steps: [
                        R`The average is \(${E5.s}\div${E5.k}=${avg}\). With an even count of odd numbers, the average is the even number halfway between the two middle odd numbers, ${avg - 1} and ${avg + 1}.`,
                        R`Step by 2: the numbers are ${range(lo, E5.k, 2).join(', ')}.`,
                        R`Check: \(${range(lo, E5.k, 2).join('+')}=${sum(range(lo, E5.k, 2))}\).`,
                    ],
                    answer: R`${lo + 2 * (E5.k - 1)}`,
                };
            })(),
            (() => {
                const w = waysList(E6);
                return {
                    title: 'How many ways?',
                    q: `In how many ways can ${E6} be written as the sum of two or more consecutive positive whole numbers?`,
                    steps: [
                        R`Try each count. An odd count \(k\) needs a whole-number middle \(${E6}\div k\); an even count needs \(${E6}\div k\) to end in \(\tfrac12\).`,
                        R`Counts that work (smallest number still at least 1): ${w.map(([a, b]) => `${b - a + 1} numbers: ${a} + … + ${b}`).join('; ')}.`,
                        R`A count of ${w.length ? Math.max(...w.map(([a, b]) => b - a + 1)) + 1 : 2} or more would need numbers below 1, so we can stop.`,
                    ],
                    answer: R`${w.length}`,
                };
            })(),
        ],

        practice: retrying([
            {
                id: 'middle-trick', name: 'The middle-number trick', level: 1,
                gen(rng) {
                    const n = rng.pick([3, 5, 7, 9]), mid = rng.int(12, 95), h = (n - 1) / 2, S = n * mid;
                    const ask = rng.pick(['smallest', 'largest', 'middle']);
                    const val = ask === 'smallest' ? mid - h : ask === 'largest' ? mid + h : mid;
                    const ctx = rng.int(0, 2);
                    const nm = rng.pick(NAMES);
                    const q = ctx === 0 ? `The sum of ${n} consecutive whole numbers is ${S}. What is the ${ask === 'middle' ? 'middle one' : ask} of these numbers?`
                        : ctx === 1 ? `${nm} read a book for ${n} days in a row, reading 1 page more each day than the day before, and ${S} pages in all. How many pages did ${nm} read on the ${ask === 'smallest' ? 'first' : ask === 'largest' ? 'last' : 'middle'} day?`
                            : `${n} houses in a row have consecutive house numbers that add up to ${S}. What is the ${ask} house number?`;
                    return mk(q, CA.num(val),
                        R`The middle number is \(${S}\div${n}=${mid}\). The numbers are ${mid - h} to ${mid + h}, so the ${ask} is ${val}.`,
                        { kind: 'consec', n, S, step: 1, ask });
                },
            },
            {
                id: 'average-basics', name: 'Average, sum and a missing number', level: 1,
                gen(rng) {
                    const v = rng.int(0, 2), n = rng.int(4, 6), A = rng.int(12, 90);
                    const thing = rng.pick([
                        { all: k => `${k} quiz scores have an average of`, unit: '', some: k => `${k} of the scores are`, ask: 'What is the missing score?', max: 100 },
                        { all: k => `${k} bowling scores have an average of`, unit: '', some: k => `${k} of the scores are`, ask: 'What is the other score?', max: 300 },
                        { all: k => `${k} pumpkins have an average weight of`, unit: ' pounds', some: k => `${k} of them weigh`, ask: 'How many pounds does the last pumpkin weigh?', max: 999 },
                        { all: k => `In ${k} basketball games, a team scored an average of`, unit: ' points', some: () => 'In all but one game it scored', ask: 'How many points did it score in the remaining game?', max: 999 },
                    ]);
                    const wsum = `What is the total of all ${n}${thing.unit ? `, in${thing.unit}` : ''}?`;
                    for (;;) {
                        const vals = range(0, n).map(() => A + rng.int(-9, 9));
                        const fix = n * A - sum(vals.slice(0, n - 1));
                        if (fix < A - 12 || fix > A + 12 || fix <= 0 || Math.max(...vals.slice(0, n - 1), fix) > thing.max) continue;
                        vals[n - 1] = fix;
                        if (v === 0) return mk(`What is the average of ${vals.join(', ')}?`, CA.num(A),
                            R`Sum: \(${vals.join('+')}=${n * A}\). Average: \(${n * A}\div${n}=${A}\).`, { kind: 'avg', vals });
                        if (v === 1) return mk(`${thing.all(n)} ${A}${thing.unit}. ${wsum}`, CA.num(n * A),
                            R`Sum = average × how many \(=${A}\times${n}=${n * A}\).`, { kind: 'sum', n, A });
                        return mk(`${thing.all(n)} ${A}${thing.unit}. ${thing.some(n - 1)} ${vals.slice(0, n - 2).join(', ')} and ${vals[n - 2]}${thing.unit}. ${thing.ask}`, CA.num(fix),
                            R`All ${n} add up to \(${n}\times${A}=${n * A}\). The ${n - 1} given add up to ${sum(vals.slice(0, n - 1))}. Missing: \(${n * A}-${sum(vals.slice(0, n - 1))}=${fix}\).`,
                            { kind: 'missing', n, A, given: vals.slice(0, n - 1) });
                    }
                },
            },
            {
                id: 'sum-of-run', name: 'Add a long run', level: 1,
                gen(rng) {
                    const kind = rng.pick(['all', 'even', 'odd', 'five']);
                    const step = kind === 'all' ? 1 : kind === 'five' ? 5 : 2;
                    let a = rng.int(10, 60), cnt = rng.int(kind === 'all' ? 15 : 10, 40);
                    if (kind === 'even' && a % 2) a++;
                    if (kind === 'odd' && a % 2 === 0) a++;
                    if (kind === 'five') a = 5 * rng.int(2, 20);
                    const b = a + (cnt - 1) * step, S = (a + b) * cnt / 2;
                    const what = { all: 'whole number', even: 'even number', odd: 'odd number', five: 'multiple of 5' }[kind];
                    return mk(`What is the sum of every ${what} from ${a} to ${b}, including both?`, CA.num(S),
                        R`How many: \((${b}-${a})\div${step}+1=${cnt}\). Average: \((${a}+${b})\div2=${fr(a + b, 2)}\). Sum: \(${fr(a + b, 2)}\times${cnt}=${S}\).`,
                        { kind: 'run', a, b, step });
                },
            },
            {
                id: 'average-of-run', name: 'Average of a run', level: 1,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const a = rng.int(5, 60), b = a + rng.int(8, 60);
                        return mk(`What is the average of all the whole numbers from ${a} to ${b}, including both? ${FR}`, CA.frac(a + b, 2),
                            R`The numbers are evenly spaced, so the average is the average of the first and last: \((${a}+${b})\div2=${fr(a + b, 2)}\).`,
                            { kind: 'runavg', a, b, step: 1 });
                    }
                    if (v === 1) {
                        const a = 2 * rng.int(3, 30), b = a + 2 * rng.int(5, 30);
                        return mk(`What is the average of all the even numbers from ${a} to ${b}, including both?`, CA.num((a + b) / 2),
                            R`Evenly spaced, so the average is \((${a}+${b})\div2=${(a + b) / 2}\).`, { kind: 'runavg', a, b, step: 2 });
                    }
                    if (v === 2) {
                        const n = rng.int(12, 200);
                        if (n === 150) return this.gen(rng);   // AVOID: the class asked for the first 150 odd numbers
                        return mk(`What is the average of the first ${n} odd numbers, ${R`\(1, 3, 5, \dots\)`}?`, CA.num(n),
                            R`The ${n}th odd number is \(2\times${n}-1=${2 * n - 1}\). The average is \((1+${2 * n - 1})\div2=${n}\).`,
                            { kind: 'runavg', a: 1, b: 2 * n - 1, step: 2 });
                    }
                    const n = rng.int(10, 99);
                    return mk(`What is the average of the whole numbers 1, 2, 3, …, ${n}? ${FR}`, CA.frac(n + 1, 2),
                        R`Average of first and last: \((1+${n})\div2=${fr(n + 1, 2)}\).`, { kind: 'runavg', a: 1, b: n, step: 1 });
                },
            },
            {
                id: 'odd-even-run', name: 'Consecutive odd or even numbers', level: 2,
                gen(rng) {
                    const odd = rng.bool(), k = rng.int(3, 8);
                    let a = rng.int(5, 80);
                    if ((a % 2 === 1) !== odd) a++;
                    const nums = range(a, k, 2), S = sum(nums), ask = rng.pick(['least', 'greatest']);
                    if (odd && k === 7 && S === 217) return this.gen(rng);   // AVOID: a class sample problem
                    const val = ask === 'least' ? a : a + 2 * (k - 1);
                    const avg = S / k;
                    const t = odd ? 'odd' : 'even';
                    const avgTxt = Number.isInteger(avg) ? `${avg}` : fr(S, k);
                    return mk(`The sum of ${k} consecutive ${t} numbers is ${S}. What is the ${ask} of them?`, CA.num(val),
                        R`The average is \(${S}\div${k}=${avgTxt}\), the middle of the list. Stepping by 2 the numbers are ${nums.join(', ')}, so the ${ask} is ${val}.`,
                        { kind: 'consec', n: k, S, step: 2, parity: odd ? 1 : 0, ask });
                },
            },
            {
                id: 'even-count-run', name: 'An even count of consecutive numbers', level: 2,
                gen(rng) {
                    const n = rng.pick([4, 6, 8, 10]), a = rng.int(8, 120), nums = range(a, n), S = sum(nums);
                    const ask = rng.pick(['smallest', 'largest']), val = ask === 'smallest' ? a : a + n - 1;
                    const ctx = rng.int(0, 2);
                    const q = ctx === 0 ? `The sum of ${n} consecutive whole numbers is ${S}. What is the ${ask} of them?`
                        : ctx === 1 ? `${rng.pick(NAMES)} adds up the page numbers of ${n} pages in a row of a thick book and gets ${S}. What is the ${ask} of these page numbers?`
                            : `A row of ${n} lockers has consecutive locker numbers. The locker numbers add up to ${S}. What is the ${ask} locker number?`;
                    return mk(q, CA.num(val),
                        R`There are ${n / 2} pairs (first + last, …), each adding to \(${S}\div${n / 2}=${2 * a + n - 1}\). The two middle numbers are ${a + n / 2 - 1} and ${a + n / 2}, so the numbers are ${a} to ${a + n - 1}.`,
                        { kind: 'consec', n, S, step: 1, ask });
                },
            },
            {
                id: 'score-needed', name: 'The score needed', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { who: 'tests', max: 100, lo: 60, hi: 92, verb: 'score on' },
                        { who: 'quizzes', max: 100, lo: 55, hi: 92, verb: 'score on' },
                        { who: 'bowling games', max: 300, lo: 90, hi: 190, verb: 'bowl in' },
                        { who: 'spelling tests', max: 50, lo: 25, hi: 42, verb: 'score on' },
                    ]);
                    const name = rng.pick(NAMES);
                    for (;;) {
                        const n = rng.int(3, 7), A = rng.int(ctx.lo, ctx.hi), d = rng.int(1, 4), B = A + d;
                        const two = rng.bool(0.35);
                        const extra = two ? 2 : 1;
                        const need = (B * (n + extra) - n * A);
                        if (need % extra) continue;
                        const x = need / extra;
                        if (x > ctx.max) continue;
                        const q = two
                            ? `${name}'s average on ${n} ${ctx.who} is ${A}. ${name} gets the same score on each of the next two. What must that score be to raise the average of all of them to ${B}? (Each is out of ${ctx.max}.)`
                            : `${name}'s average on ${n} ${ctx.who} is ${A}. What must ${name} ${ctx.verb} the next one to raise the average to exactly ${B}? (Each is out of ${ctx.max}.)`;
                        return mk(q, CA.num(x),
                            R`Total now: \(${n}\times${A}=${n * A}\). Total needed: \(${n + extra}\times${B}=${B * (n + extra)}\). ${two ? R`The two new scores add up to \(${B * (n + extra)}-${n * A}=${need}\), so each is \(${need}\div2=${x}\).` : R`The next one: \(${B * (n + extra)}-${n * A}=${x}\).`}`,
                            { kind: 'need', n, A, B, extra });
                    }
                },
            },
            {
                id: 'average-change', name: 'Adding a number changes the average', level: 2,
                gen(rng) {
                    const v = rng.int(0, 2), n = rng.int(4, 11);
                    const grp = rng.pick([['teachers', 'age', 'years', 26, 50, 22, 65], ['sunflowers', 'height', 'cm', 40, 150, 20, 250], ['suitcases', 'weight', 'kg', 10, 25, 4, 32], ['students', 'score', 'points', 55, 85, 20, 100], ['puppies', 'weight', 'pounds', 8, 30, 3, 45]]);
                    const A = rng.int(grp[3], grp[4]);
                    if (v < 2) {
                        const d = rng.int(1, 3) * (v === 0 ? 1 : -1), x = A + (n + 1) * d;
                        if (x < grp[5] || x > grp[6]) return null;
                        const q = `The average ${grp[1]} of ${n} ${grp[0]} is ${A} ${grp[2]}. When one more is added to the group, the average ${grp[1]} ${d > 0 ? 'goes up' : 'goes down'} by ${Math.abs(d)}. What is the ${grp[1]} of the new one, in ${grp[2]}?`;
                        return mk(q, CA.num(x),
                            R`Old total: \(${n}\times${A}=${n * A}\). New total: \(${n + 1}\times${A + d}=${(n + 1) * (A + d)}\). The new one: \(${(n + 1) * (A + d)}-${n * A}=${x}\).`,
                            { kind: 'need', n, A, B: A + d, extra: 1 });
                    }
                    for (;;) {
                        const B = A + rng.int(-4, 4), x = B * (n + 1) - n * A;
                        if (B === A || x < grp[5] || x > grp[6]) continue;
                        const q = `The average ${grp[1]} of ${n} ${grp[0]} is ${A} ${grp[2]}. One more, with a ${grp[1]} of ${x} ${grp[2]}, is added to the group. What is the new average ${grp[1]}, in ${grp[2]}?`;
                        return mk(q, CA.num(B),
                            R`New total: \(${n}\times${A}+${x}=${n * A + x}\). New average: \(${n * A + x}\div${n + 1}=${B}\).`,
                            { kind: 'newavg', n, A, x });
                    }
                },
            },
            {
                id: 'remove-one', name: 'Taking a number away', level: 2,
                gen(rng) {
                    const ctx = rng.int(0, 2);
                    for (;;) {
                        const n = rng.int(4, 10), A = rng.int(20, 90), B = A + rng.int(-5, 5);
                        const x = n * A - (n - 1) * B;
                        if (B === A || x <= 0) continue;
                        if (ctx === 0 && (x > 100 || B < A)) continue;
                        const q = ctx === 0
                            ? `${rng.pick(NAMES)} took ${n} quizzes and averaged ${A}. The teacher drops the lowest quiz score, and the average of the other ${n - 1} is ${B}. What was the dropped score?`
                            : ctx === 1 ? `The average of ${n} numbers is ${A}. One number is removed and the average of the remaining numbers is ${B}. What number was removed?`
                                : `${n} friends have an average of ${A} stickers each. One friend goes home, and the average of the others is ${B} stickers. How many stickers does the friend who went home have?`;
                        return mk(q, CA.num(x),
                            R`Total before: \(${n}\times${A}=${n * A}\). Total after: \(${n - 1}\times${B}=${(n - 1) * B}\). Removed: \(${n * A}-${(n - 1) * B}=${x}\).`,
                            { kind: 'remove', n, A, B });
                    }
                },
            },
            {
                id: 'combined-average', name: 'Combining two groups', level: 2,
                gen(rng) {
                    const v = rng.int(0, 1);
                    const g = rng.pick([
                        { a: 'boys', b: 'girls', lo: 50, hi: 98, has: x => `have an average test score of ${x}`, ask: 'what is the average test score' },
                        { a: 'students in the morning class', b: 'students in the afternoon class', lo: 50, hi: 98, has: x => `have an average quiz score of ${x}`, ask: 'what is the average quiz score' },
                        { a: 'adults', b: 'children', lo: 5, hi: 45, has: x => `read an average of ${x} books this year`, ask: 'how many books did they read this year, on average' },
                        { a: 'players on the red team', b: 'players on the blue team', lo: 4, hi: 30, has: x => `scored an average of ${x} points each`, ask: 'how many points did they score each, on average' },
                    ]);
                    const cap = t => t[0].toUpperCase() + t.slice(1);
                    for (;;) {
                        const n1 = rng.int(3, 15), n2 = rng.int(3, 15), a1 = rng.int(g.lo, g.hi), a2 = rng.int(g.lo, g.hi);
                        if (n1 === n2 || Math.abs(a1 - a2) < 2) continue;
                        const T = n1 * a1 + n2 * a2, N = n1 + n2;
                        if (v === 0) {
                            if (CA.reduce(T, N)[1] > 12) continue;
                            return mk(`In a club, the ${n1} ${g.a} ${g.has(a1)}, and the ${n2} ${g.b} ${g.has(a2)}. For all ${N} of them together, ${g.ask}? ${FR}`,
                                CA.frac(T, N),
                                R`Turn the averages into totals: \(${n1}\times${a1}=${n1 * a1}\) and \(${n2}\times${a2}=${n2 * a2}\). Together \(${T}\) for ${N} people, so the average is \(${T}\div${N}=${fr(T, N)}\). (Not the average of ${a1} and ${a2} — the groups have different sizes.)`,
                                { kind: 'combine', n1, a1, n2, a2 });
                        }
                        if (T % N) continue;
                        return mk(`In a club there are ${n1} ${g.a} and ${n2} ${g.b}. All ${N} of them together ${g.has(T / N)}. The ${g.a} alone ${g.has(a1)}. For the ${g.b}, ${g.ask}?`,
                            CA.num(a2),
                            R`Total of all: \(${N}\times${T / N}=${T}\). ${cap(g.a)}: \(${n1}\times${a1}=${n1 * a1}\). So the ${n2} ${g.b} have \(${T}-${n1 * a1}=${T - n1 * a1}\), and their average is \(${T - n1 * a1}\div${n2}=${a2}\).`,
                            { kind: 'other', N, avg: T / N, n1, a1, n2 });
                    }
                },
            },
            {
                id: 'ends-and-sums', name: 'First, last and the sum', level: 2,
                gen(rng) {
                    const v = rng.int(0, 2), n = rng.int(5, 15), a = rng.int(10, 90), last = a + n - 1, S = n * (a + last) / 2;
                    if (v === 0) {
                        if ((n * (a + last)) % 2) return null;
                        return mk(`The smallest and the largest of ${n} consecutive whole numbers add up to ${a + last}. What is the sum of all ${n} numbers?`, CA.num(S),
                            R`The average of the list is the average of its ends, \(${a + last}\div2\). Sum \(=\frac{${a + last}}{2}\times${n}=${S}\).`,
                            { kind: 'endsum', n, T: a + last });
                    }
                    if (v === 1) return mk(`The sum of ${n} consecutive whole numbers is ${S}. What is the sum of the smallest and the largest of them?`, CA.num(a + last),
                        R`Average \(=${S}\div${n}=${fr(S, n)}\), and the smallest + largest is twice the average: \(${a + last}\).`,
                        { kind: 'sumends', n, S });
                    return mk(R`The average of ${n} consecutive whole numbers is \(${CA.tex.mixed(a + last, 2)}\). What is the largest of them?`, CA.num(last),
                        R`The average is the middle of the list. There are ${n} numbers, so the largest is \(${CA.tex.mixed(n - 1, 2)}\) above the average: \(${CA.tex.mixed(a + last, 2)}+${CA.tex.mixed(n - 1, 2)}=${last}\).`,
                        { kind: 'avglast', n, a });
                },
            },
            {
                id: 'how-many-ways', name: 'Sums of consecutive numbers', level: 3,
                gen(rng) {
                    for (;;) {
                        const N = rng.int(20, 160), w = waysList(N);
                        if (!w.length) continue;
                        if (rng.bool(0.5)) {
                            return mk(`In how many different ways can ${N} be written as the sum of two or more consecutive positive whole numbers?`, CA.num(w.length),
                                R`Try each count with the middle-number trick and keep those whose numbers stay positive: ${w.map(([a, b]) => `${a}+…+${b}`).join('; ')}. That is ${w.length}.`,
                                { kind: 'ways', N });
                        }
                        const best = w.reduce((p, q) => (q[1] - q[0] > p[1] - p[0] ? q : p));
                        return mk(`${N} is written as the sum of as many consecutive positive whole numbers as possible. How many numbers are in the sum?`, CA.num(best[1] - best[0] + 1),
                            R`The more numbers in the run, the smaller they are, so try the largest counts first (the run must still start at 1 or more). The longest run that works is \(${best[0]}+\dots+${best[1]}\), with ${best[1] - best[0] + 1} numbers (its middle is \(${N}\div${best[1] - best[0] + 1}=${fr(N, best[1] - best[0] + 1)}\)).`,
                            { kind: 'longest', N });
                    }
                },
            },
            {
                id: 'extreme-average', name: 'Greatest and least with an average', level: 3,
                gen(rng) {
                    const v = rng.int(0, 2), n = rng.int(4, 7), A = rng.int(8, 40);
                    if (v === 0) {
                        const small = range(1, n - 1), x = n * A - sum(small);
                        return mk(`${n} different positive whole numbers have an average of ${A}. What is the greatest possible value of the largest of them?`, CA.num(x),
                            R`Their total is \(${n}\times${A}=${n * A}\). Make the other ${n - 1} as small as possible: \(${small.join('+')}=${sum(small)}\). Largest: \(${n * A}-${sum(small)}=${x}\).`,
                            { kind: 'maxlargest', n, A });
                    }
                    if (v === 1) {
                        const M = rng.int(5, A - 1), x = 5 * A - (1 + 2 + M + M + 1);
                        if (x < M + 2) return null;
                        return mk(`Five different positive whole numbers have an average of ${A}, and the middle one (in order of size) is ${M}. What is the greatest possible value of the largest number?`, CA.num(x),
                            R`Total \(=5\times${A}=${5 * A}\). Keep the others small: 1, 2 below the middle, then ${M}, then ${M + 1}. Largest: \(${5 * A}-(1+2+${M}+${M + 1})=${x}\).`,
                            { kind: 'maxmedian', A, M });
                    }
                    const L = Math.ceil(A + (n - 1) / 2), nums = range(L - n + 1, n);
                    nums[0] -= sum(nums) - n * A;
                    return mk(`${n} different whole numbers have an average of ${A}. What is the smallest possible value of the largest of them?`, CA.num(L),
                        R`The total is \(${n}\times${A}=${n * A}\). If the largest is \(L\), the others are at most \(L-1, L-2, \dots\), so the total is at most \(${n}L-${n * (n - 1) / 2}\). That must reach ${n * A}, so \(L\ge${fr(n * A + n * (n - 1) / 2, n)}\), giving \(L=${L}\). Example: ${nums.join(', ')}.`,
                        { kind: 'minlargest', n, A });
                },
            },
            {
                id: 'next-block', name: 'The next block of numbers', level: 3,
                gen(rng) {
                    const v = rng.int(0, 2), k = rng.int(4, 12), a = rng.int(5, 70);
                    if (v === 2) {
                        let b = a % 2 ? a : a + 1;
                        const S = sum(range(b, k, 2));
                        return mk(`The sum of ${k} consecutive odd numbers is ${S}. What is the sum of the next ${k} consecutive odd numbers?`, CA.num(S + 2 * k * k),
                            R`Each of the next ${k} odd numbers is \(2\times${k}=${2 * k}\) more than the one ${k} places before it. So the sum grows by \(${k}\times${2 * k}=${2 * k * k}\): \(${S}+${2 * k * k}=${S + 2 * k * k}\).`,
                            { kind: 'nextodd', k, S });
                    }
                    const S = sum(range(a, k)), dir = v === 0 ? 1 : -1;
                    if (dir < 0 && a <= k) return null;
                    return mk(`The sum of ${k} consecutive whole numbers is ${S}. What is the sum of the ${k} consecutive whole numbers that come ${dir > 0 ? 'right after' : 'right before'} them?`, CA.num(S + dir * k * k),
                        R`Each number in the ${dir > 0 ? 'next' : 'earlier'} block is ${k} ${dir > 0 ? 'more' : 'less'} than its partner, so the sum changes by \(${k}\times${k}=${k * k}\): \(${S}${plus(dir * k * k)}=${S + dir * k * k}\).`,
                        { kind: 'next', k, S, dir });
                },
            },
            {
                id: 'average-twists', name: 'Fixing mistakes and pairs of averages', level: 3,
                gen(rng) {
                    const v = rng.int(0, 2);
                    if (v === 0) {
                        for (;;) {
                            const n = rng.int(5, 25), A = rng.int(60, 92), y = rng.int(40, 99);
                            const x = Number(String(y).split('').reverse().join(''));
                            if (x === y || x < 10) continue;
                            const nm = n * A - x + y;
                            return mk(`The average of ${n} test scores was worked out to be ${A}. Then the teacher saw that a score of ${y} had been written down as ${x}. What is the correct average? ${FR}`, CA.frac(nm, n),
                                R`Wrong total: \(${n}\times${A}=${n * A}\). Correct total: \(${n * A}-${x}+${y}=${nm}\). Correct average: \(${nm}\div${n}=${fr(nm, n)}\).`,
                                { kind: 'fix', n, A, x, y });
                        }
                    }
                    for (;;) {
                        const a = rng.int(4, 60), b = rng.int(4, 60), c = rng.int(4, 60);
                        if ((a + b) % 2 || (b + c) % 2 || (a + c) % 2 || new Set([a, b, c]).size < 3) continue;
                        const X = (a + b) / 2, Y = (b + c) / 2, Z = (a + c) / 2;
                        if (v === 1) {
                            return mk(R`The average of \(a\) and \(b\) is ${X}, the average of \(b\) and \(c\) is ${Y}, and the average of \(a\) and \(c\) is ${Z}. What is the average of \(a\), \(b\) and \(c\)? ${FR}`, CA.frac(a + b + c, 3),
                                R`\((a+b)+(b+c)+(a+c)=${2 * X}+${2 * Y}+${2 * Z}=${2 * (a + b + c)}\) counts each letter twice, so \(a+b+c=${a + b + c}\) and the average is \(${fr(a + b + c, 3)}\).`,
                                { kind: 'pairs3', X, Y, Z, ask: 'avg' });
                        }
                        return mk(R`The average of \(a\) and \(b\) is ${X}, the average of \(b\) and \(c\) is ${Y}, and the average of \(a\) and \(c\) is ${Z}. What is \(b\)?`, CA.num(b),
                            R`Add the three sums: \(${2 * X}+${2 * Y}+${2 * Z}=${2 * (a + b + c)}\), so \(a+b+c=${a + b + c}\). Since \(a+c=${2 * Z}\), \(b=${a + b + c}-${2 * Z}=${b}\).`,
                            { kind: 'pairs3', X, Y, Z, ask: 'b' });
                    }
                },
            },
        ]),

        assignment: [
            ['middle-trick', 4], ['average-basics', 4], ['sum-of-run', 4], ['average-of-run', 3],
            ['odd-even-run', 4], ['even-count-run', 3], ['score-needed', 4], ['average-change', 3],
            ['remove-one', 3], ['combined-average', 3], ['ends-and-sums', 3],
            ['how-many-ways', 3], ['extreme-average', 3], ['next-block', 3], ['average-twists', 3],
        ],
    });
})();
