/* Math Olympiad — Session 18: Contest Practice: Mixed Review
 * Self-contained: every generator is defined here (it does not load other lessons). */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, T = CA.tex;
    const { FILL, ACCENT, INK } = F.colors;

    // ── Helpers ──────────────────────────────────────────────────────────
    const sum = a => a.reduce((x, y) => x + y, 0);
    const prod = a => a.reduce((x, y) => x * y, 1);
    const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
    const NAMES = ['Mia', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha', 'Alpha', 'Beta', 'Gamma', 'Delta'];
    const ord = k => `${k}${k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th'}`;
    const money = c => (c % 100 ? `$${(c / 100).toFixed(2)}` : `$${c / 100}`);
    const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const digits = n => String(n).split('').map(Number);
    const FRAC = 'Express your answer as a common fraction.';
    const pFrac = (f, t) => { const [a] = CA.reduce(f, t); return a === f ? T.frac(f, t) : R`\frac{${f}}{${t}}=${T.frac(f, t)}`; };
    const clockStr = mins => { const t = ((mins % 720) + 720) % 720, h = Math.floor(t / 60) || 12; return `${h}:${String(t % 60).padStart(2, '0')}`; };
    const clockAns = s => CA.text(s, [s, s.padStart(5, '0')]);
    function multisets(k, maxFace, lo = 1) {
        if (k === 0) return [[]];
        const out = [];
        for (let v = lo; v <= maxFace; v++) for (const rest of multisets(k - 1, maxFace, v)) out.push([v, ...rest]);
        return out;
    }
    function fewestRolls(P, maxFace) {
        const memo = {};
        const go = p => {
            if (p === 1) return [];
            if (memo[p] !== undefined) return memo[p];
            let best = null;
            for (let f = maxFace; f >= 2; f--) if (p % f === 0) { const r = go(p / f); if (r && (!best || r.length + 1 < best.length)) best = [f, ...r]; }
            return (memo[p] = best);
        };
        return go(P);
    }
    const cap = s => s.replace(/^./, ch => ch.toUpperCase());
    const an = n => (/^(8|11|18)(\D|$)/.test(String(n)) ? `an ${n}` : `a ${n}`);
    const co = (c, v) => (c === 1 ? v : `${c}${v}`);                 // 1g → g
    const rolls2 = () => range(1, 6).flatMap(a => range(1, 6).map(b => [a, b]));
    function permsOf(arr) { return arr.length <= 1 ? [arr.slice()] : arr.flatMap((x, i) => permsOf(arr.slice(0, i).concat(arr.slice(i + 1))).map(p => [x, ...p])); }

    // ── Figures ──────────────────────────────────────────────────────────
    /** An n×m grid of unit squares. */
    function gridFig(rows, cols) {
        const s = Math.min(24, 170 / Math.max(rows, cols)), W = cols * s + 4, H = rows * s + 4;
        let b = '';
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) b += F.rect(2 + c * s, 2 + r * s, s, s, { fill: '#fff', width: 1.2 });
        return F.svg(W, H, b, { label: 'grid' });
    }
    /** An H: a W×H rectangle with an a-wide, b-deep notch cut from the middle of the top and of the bottom. */
    function hFig(W, H, a, b) {
        const k = Math.min(200 / W, 130 / H), x0 = 24, y0 = 8, X = u => x0 + u * k, Y = v => y0 + v * k;
        const l = (W - a) / 2;
        const pts = [[0, 0], [l, 0], [l, b], [l + a, b], [l + a, 0], [W, 0], [W, H], [l + a, H], [l + a, H - b], [l, H - b], [l, H], [0, H]];
        let s = F.poly(pts.map(([u, v]) => [X(u), Y(v)]), { fill: FILL });
        s += F.text(X(W / 2), Y(H) + 16, `${W}`, { size: 12 }) + F.text(X(0) - 6, Y(H / 2) + 4, `${H}`, { size: 12, anchor: 'end' });
        s += F.text(X(W / 2), Y(b) + 14, `${a}`, { size: 12 }) + F.text(X(l) - 5, Y(b / 2) + 4, `${b}`, { size: 12, anchor: 'end' });
        return F.svg(X(W) + 10, Y(H) + 22, s, { label: 'H-shaped floor' });
    }
    /** A W×H rectangle with an a×b piece cut from its top-right corner. */
    function lFig(W, H, a, b) {
        const k = Math.min(190 / W, 130 / H), x0 = 24, y0 = 8, X = u => x0 + u * k, Y = v => y0 + v * k;
        const pts = [[0, 0], [W - a, 0], [W - a, b], [W, b], [W, H], [0, H]];
        let s = F.poly(pts.map(([u, v]) => [X(u), Y(v)]), { fill: FILL });
        s += F.text(X(W / 2), Y(H) + 16, `${W}`, { size: 12 }) + F.text(X(0) - 6, Y(H / 2) + 4, `${H}`, { size: 12, anchor: 'end' });
        s += F.text(X(W - a / 2), Y(b) - 5, `${a}`, { size: 12 }) + F.text(X(W - a) + 5, Y(b / 2) + 4, `${b}`, { size: 12, anchor: 'start' });
        return F.svg(X(W) + 12, Y(H) + 22, s, { label: 'L-shaped figure' });
    }
    /** Number boxes: three numbers on top, the result below. */
    function numberBoxes(boxes) {
        const cw = 20, ch = 22, gap = 9, bw = 3 * cw, W = boxes.length * (bw + gap) - gap + 4;
        let b = '';
        boxes.forEach((bx, i) => {
            const x = 2 + i * (bw + gap), y = 2;
            b += F.rect(x, y, bw, 2 * ch, { fill: '#fff' }) + F.line(x, y + ch, x + bw, y + ch);
            for (let k = 1; k < 3; k++) b += F.line(x + k * cw, y, x + k * cw, y + ch);
            bx.top.forEach((v, k) => { b += F.text(x + k * cw + cw / 2, y + ch / 2 + 4.5, v); });
            const hid = bx.bottom === 'N';
            b += F.text(x + bw / 2, y + ch * 1.5 + 4.5, bx.bottom, { italic: hid, bold: hid, fill: hid ? ACCENT : INK });
        });
        return F.svg(W, 2 * ch + 4, b, { label: 'number boxes' });
    }
    const RULES = [
        { f: (a, b, c) => a * b + c, t: (a, b, c) => R`${a}\times${b}+${c}`, d: 'first × second + third' },
        { f: (a, b, c) => a * b - c, t: (a, b, c) => R`${a}\times${b}-${c}`, d: 'first × second − third' },
        { f: (a, b, c) => a + b * c, t: (a, b, c) => R`${a}+${b}\times${c}`, d: 'first + second × third' },
        { f: (a, b, c) => (a + b) * c, t: (a, b, c) => R`(${a}+${b})\times${c}`, d: '(first + second) × third' },
        { f: (a, b, c) => a * c - b, t: (a, b, c) => R`${a}\times${c}-${b}`, d: 'first × third − second' },
    ];
    const TRY = RULES.concat([{ f: (a, b, c) => a + b + c }, { f: (a, b, c) => a * b * c }, { f: (a, b, c) => a * c + b }, { f: (a, b, c) => a * (b + c) }, { f: (a, b, c) => b * c - a }]);
    // …plus every rule from the three numbers in any order with two of +, −, × (and brackets): N must not depend on which one a solver finds.
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) for (const p of [(x, y) => x + y, (x, y) => x - y, (x, y) => x * y]) for (const q of [(x, y) => x + y, (x, y) => x - y, (x, y) => x * y]) {
        TRY.push({ f: (...v) => q(p(v[i], v[j]), v[k]) }, { f: (...v) => p(v[i], q(v[j], v[k])) });
    }
    /** A magic triangle with 6 circles; labels: corners (top, left, right) then middles (left side, bottom, right side). */
    function triFig(labels) {
        const A = [80, 18], B = [18, 128], C = [142, 128], mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
        const pts = [A, B, C, mid(A, B), mid(B, C), mid(C, A)];
        let b = F.poly([A, B, C]);
        pts.forEach((p, i) => { b += F.circle(p[0], p[1], 12, { fill: '#fff' }); if (labels[i]) b += F.text(p[0], p[1] + 4.5, labels[i], { bold: true }); });
        return F.svg(160, 146, b, { label: 'magic triangle' });
    }

    // Tutorial / example numbers
    const EXS = { a: 37, b: 59 };                    // odd numbers 37..59
    EXS.n = (EXS.b - EXS.a) / 2 + 1; EXS.s = EXS.n * (EXS.a + EXS.b) / 2;
    const snail = { h: 20, u: 5, s: 2 };
    snail.days = Math.ceil((snail.h - snail.u) / (snail.u - snail.s)) + 1;
    const pyr = [7, 5, 3, 1];

    CA.register({
        id: 18,

        tutorial: [
            {
                h: 'What a contest looks like',
                html: R`
                <p>A math olympiad contest is a short set of problems — often five problems in 30 minutes, or a longer sheet
                   like a homework set. The problems are <strong>mixed</strong>: a sum, then a clock, then a probability, then a
                   puzzle. They usually get <strong>harder as you go</strong>. No calculator, and every answer is one number.</p>
                <div class="ca-key"><strong>The rules of the answer.</strong> If an answer is not a whole number, write it as a
                   <em>common fraction in simplest form</em> (\(\frac{5}{12}\), not 0.4166… and not \(\frac{15}{36}\)). Give the
                   unit the question asks for (minutes, not hours, if it says minutes).</div>
                <p>In every earlier session you learned one strategy at a time. In a contest nobody tells you which strategy to
                   use. This session is about <strong>choosing the right tool</strong> — and about the habits that stop you
                   losing points on problems you can do.</p>`,
            },
            {
                h: 'Choosing a strategy: listen to the clue words',
                html: R`
                <p>Most problems "announce" their strategy. Read the question and look for these signals:</p>
                <table>
                    <tr><th>If the problem says…</th><th>Try…</th></tr>
                    <tr><td>"the sum of every odd number from … to …", a long list growing by the same step</td><td>Pair the numbers (Gauss), \(n\)th term \(=\) first \(+ (n-1)\times\)step</td></tr>
                    <tr><td>two kinds of things, a total and a difference (boys/girls, nickels/dimes, legs/heads)</td><td>Guess and check, or take the difference away first</td></tr>
                    <tr><td>"at the end she had…", things given away step by step</td><td>Work backwards, undoing each step</td></tr>
                    <tr><td>"how many squares / handshakes / ways"</td><td>Count systematically: by size, by first choice</td></tr>
                    <tr><td>speeds, robots, a snail that slips</td><td>Rates: distance \(=\) speed \(\times\) time; work per minute</td></tr>
                    <tr><td>"\(\frac13\) of \(\frac24\) of …", "twice as many as"</td><td>Fractions and parts (units)</td></tr>
                    <tr><td>long products and quotients like \(\frac{34\times21}{17\times7}\)</td><td>Clever computation: cancel, regroup, distribute</td></tr>
                    <tr><td>"divisible by", a missing digit</td><td>Divisibility rules (3, 9: digit sum; 11: alternating sum)</td></tr>
                    <tr><td>"what time / day will it be"</td><td>Remainders: divide by 12 hours or 7 days</td></tr>
                    <tr><td>"digits", "pages", "3-digit numbers with…"</td><td>Place value; count by hundreds, tens, ones</td></tr>
                    <tr><td>"average", "consecutive"</td><td>Total \(=\) average \(\times\) count; the middle number</td></tr>
                    <tr><td>a shape, tiles, boxes of tiles</td><td>Area by adding/subtracting rectangles; round <em>up</em> for boxes</td></tr>
                    <tr><td>stacks of cubes, painted</td><td>Look from each direction; count faces by type</td></tr>
                    <tr><td>a number cube, a product, a magic figure</td><td>Factor first; logic and a careful list</td></tr>
                    <tr><td>"probability"</td><td>favorable ÷ possible; a table of outcomes</td></tr>
                </table>
                <div class="ca-tip"><strong>Stuck?</strong> Try a smaller version of the same problem (3 rows instead of 20), make a
                   table, or just guess a number and check it — a wrong guess still teaches you something.</div>`,
            },
            {
                h: 'One problem, several roads',
                html: R`
                <p><em>There are 71 students in a school choir. There are 9 more girls than boys. How many boys are there?</em></p>
                <ul>
                    <li><strong>Guess and check.</strong> Try 35 boys → 44 girls → 79. Too many by 8, so take 4 off each: 31 boys,
                        40 girls, 71 ✓.</li>
                    <li><strong>Take the difference away.</strong> Remove the 9 extra girls: \(71-9=62\) students in two equal groups,
                        so \(62\div2=31\) boys.</li>
                    <li><strong>Bar model.</strong> Boys: one bar. Girls: one bar \(+9\). Two bars \(+9=71\), one bar \(=31\).</li>
                </ul>
                <div class="ca-key"><strong>Why know more than one way?</strong> Solve with one method and <em>check</em> with
                   another. If both give 31, you can be sure. Contest papers often remind you: "There are often multiple ways to
                   solve contest problems."</div>`,
            },
            {
                h: 'The traps that cost points',
                html: R`
                <ul>
                    <li><strong>Fence posts.</strong> From 47 to 56 there are \(56-47+1=10\) numbers, not 9. The odd numbers from 37
                        to 59 are \((59-37)\div2+1=12\) numbers.</li>
                    <li><strong>Round the right way.</strong> 53 tiles in boxes of 6 needs <em>9</em> boxes (you cannot buy
                        \(8\frac56\) boxes). But "how many full bags can she fill" rounds <em>down</em>.</li>
                    <li><strong>The snail's last day.</strong> On the day it reaches the top it does not slip back. A snail climbing
                        ${snail.u} m a day and slipping ${snail.s} m a night out of a ${snail.h} m well takes ${snail.days} days, not
                        \(${snail.h}\div${snail.u - snail.s}\).</li>
                    <li><strong>Equally likely outcomes.</strong> With two coins, "one head and one tail" has probability
                        \(\frac24\), not \(\frac13\).</li>
                    <li><strong>Read what is asked.</strong> The question may want the boys, not the girls; the least of the seven
                        numbers, not the middle one; the time, not the number of hours.</li>
                    <li><strong>Simplest form.</strong> \(\frac{15}{36}\) loses the point; \(\frac{5}{12}\) gets it.</li>
                </ul>`,
            },
            {
                h: 'Contest habits',
                html: R`
                <ol>
                    <li><strong>Read the question twice.</strong> Underline the numbers and circle what is asked.</li>
                    <li><strong>Estimate first.</strong> \(1+3+\dots+239\) has 120 terms with average 120, so about 14,400 — if you
                        get 2,400, something is wrong.</li>
                    <li><strong>Write your work neatly.</strong> A small table or list prevents most counting mistakes.</li>
                    <li><strong>Check by putting the answer back.</strong> 31 boys and 40 girls: is the total 71 and the
                        difference 9? Yes.</li>
                    <li><strong>Do not get stuck.</strong> If a problem takes too long, mark it, move on, and come back. Easy points
                        later in the paper are worth the same.</li>
                    <li><strong>Use earlier parts.</strong> "Using the rules in #9…" means the work you just did is half of the next
                        answer.</li>
                </ol>
                <div class="ca-tip"><strong>Practice like a contest.</strong> Time yourself on five problems, then check. Look at
                   the ones you missed: was it the strategy, or a careless slip? Fix the habit, not just the answer.</div>`,
            },
            {
                h: 'A quick tour of the strategies',
                html: R`
                <ul>
                    <li><strong>Sums:</strong> \(\text{sum} = \text{count} \times \frac{\text{first} + \text{last}}{2}\). The first \(n\) odd
                        numbers add to \(n^2\).</li>
                    <li><strong>Clever computation:</strong> \(17\times25+13\times25 = 30\times25\); \(\frac{34\times21}{17\times7}=2\times3\).</li>
                    <li><strong>Fractions of fractions:</strong> multiply, and cancel: \(\frac12\times\frac23\times\frac34\times\frac45=\frac{1}{5}\).</li>
                    <li><strong>Clocks:</strong> 21 hours later \(=\) 3 hours earlier on a 12-hour clock; days repeat every 7.</li>
                    <li><strong>Divisibility:</strong> 9 — digit sum; 11 — alternating sum; 99 — pairs of digits from the right.</li>
                    <li><strong>Averages:</strong> total \(=\) average \(\times\) count; consecutive numbers center on the average.</li>
                    <li><strong>Counting squares:</strong> an \(n\times n\) grid has \(1^2+2^2+\dots+n^2\) squares.</li>
                    <li><strong>Painted pyramids:</strong> the tops add up to the bottom layer; the sides are 4 × the sum of the edges.</li>
                    <li><strong>Probability:</strong> two cubes — 36 outcomes; equal \(\frac16\), first greater \(\frac{5}{12}\).</li>
                </ul>`,
            },
        ],

        summary: [
            { topic: 'Choose the tool', points: [
                'Lists and sums → pair numbers; two kinds → guess and check; "at the end" → work backwards.',
                'Clock/calendar → remainders; divisible/missing digit → rules; shapes → add and subtract rectangles.',
                'Cubes → count faces by direction; puzzles → factor and list; probability → favorable ÷ possible.',
            ] },
            { topic: 'Traps', points: [
                'Fence posts: last − first + 1.',
                'Boxes of tiles: round up. Snail: no slip on the last day.',
                'Simplest form; answer exactly what is asked.',
            ] },
            { topic: 'Habits', points: [
                'Read twice, estimate, solve, check by putting the answer back.',
                'Skip and return; use earlier parts.',
            ] },
        ],

        examples: [
            {
                title: 'Sum of odd numbers (sums)',
                q: `What is the sum of every odd number from ${EXS.a} to ${EXS.b}?`,
                steps: [
                    R`Count them: \((${EXS.b}-${EXS.a})\div2+1=${EXS.n}\) numbers.`,
                    R`Pair first and last: \(${EXS.a}+${EXS.b}=${EXS.a + EXS.b}\); there are \(${EXS.n / 2}\) such pairs.`,
                    R`\(${EXS.n / 2}\times${EXS.a + EXS.b}=${EXS.s}\).`,
                ],
                answer: String(EXS.s),
            },
            {
                title: 'Clock (remainders)',
                q: 'A 12-hour clock shows 7:20. What time will it show 175 hours later?',
                steps: [
                    R`Every 12 hours the clock shows the same time. \(175=14\times12+7\).`,
                    R`So 175 hours later looks like 7 hours later: 7:20 + 7 h = ${clockStr(7 * 60 + 20 + 7 * 60)}.`,
                ],
                answer: clockStr(7 * 60 + 20 + 175 * 60),
            },
            {
                title: 'The snail (rates — the last-day trap)',
                q: `A snail at the bottom of a ${snail.h}-meter well climbs ${snail.u} meters each day and slides back ${snail.s} meters each night. On which day does it reach the top?`,
                steps: [
                    R`Each full day-and-night it gains \(${snail.u}-${snail.s}=${snail.u - snail.s}\) m.`,
                    R`On the last day it climbs ${snail.u} m and does not slide, so before that day it must be within ${snail.u} m of the top: at least \(${snail.h - snail.u}\) m.`,
                    R`\(${snail.h - snail.u}\div${snail.u - snail.s}\) rounded up is ${snail.days - 1} nights. Then 1 more day: day ${snail.days}.`,
                ],
                answer: `day ${snail.days}`,
            },
            {
                title: 'A missing digit (divisibility)',
                q: 'The 7-digit number 4A1A6A7 is divisible by 99. What digit is A?',
                steps: [
                    R`A number is divisible by 99 when the sum of its two-digit blocks from the right is divisible by 99.`,
                    R`Blocks: 4 | A1 | A6 | A7. Sum \(=4+(10A+1)+(10A+6)+(10A+7)=30A+18\).`,
                    R`\(30A+18\) is between 18 and 288, so it must be 99 or 198. \(30A+18=99\) gives no whole number; \(30A+18=198\) gives \(A=6\).`,
                    R`Check: 4616667 \(=99\times${4616667 / 99}\). ✓`,
                ],
                answer: '6',
            },
            {
                title: 'Painted pyramid (cubes)',
                q: `A pyramid is made of 1-cm cubes in layers of ${pyr.map(s => `${s}×${s}`).join(', ')}, centered on each other, standing on the floor. Every face that is not on the floor is painted. What is the painted area?`,
                steps: [
                    R`Look from above: the tops you see cover exactly the bottom layer, \(${pyr[0]}\times${pyr[0]}=${pyr[0] ** 2}\) cm².`,
                    R`Each side of each layer: a layer \(s\times s\) is 1 cm tall, so its four sides have area \(4s\).`,
                    R`Sides: \(4\times(${pyr.join('+')})=${4 * sum(pyr)}\) cm².`,
                    R`Total: \(${pyr[0] ** 2}+${4 * sum(pyr)}=${pyr[0] ** 2 + 4 * sum(pyr)}\) cm².`,
                ],
                answer: `${pyr[0] ** 2 + 4 * sum(pyr)} cm²`,
            },
            {
                title: 'Two dice (probability)',
                q: `Alpha and Beta each roll a fair ten-sided die (1 to 10) once. What is the probability that Alpha's roll is greater than Beta's? ${FRAC}`,
                steps: [
                    R`\(10\times10=100\) equal outcomes; 10 of them are ties.`,
                    R`By symmetry the other 90 split evenly: 45 with Alpha greater.`,
                    R`\(\frac{45}{100}=\frac{9}{20}\).`,
                ],
                answer: R`\(\frac{9}{20}\)`,
            },
        ],

        practice: [
            {
                id: 'seq-sums', name: 'Sums and sequences', level: 1,
                gen(rng) {
                    const v = rng.int(0, 4);
                    if (v === 0) {
                        const a = rng.int(2, 15), d = rng.int(3, 12), n = rng.int(10, 60), t = a + (n - 1) * d;
                        const show = [0, 1, 2].map(i => a + i * d).join(', ');
                        return {
                            q: `The sequence ${show}, … keeps adding the same amount. What is its ${ord(n)} term?`,
                            ans: CA.num(t),
                            sol: R`The step is ${d}. The ${ord(n)} term is the first plus \(${n - 1}\) steps: \(${a}+${n - 1}\times${d}=${t}\).`,
                        };
                    }
                    if (v === 1) {
                        const a = 2 * rng.int(5, 40) + 1, b = a + 2 * rng.int(4, 30), n = (b - a) / 2 + 1;
                        return {
                            q: `What is the sum of every odd number from ${a} to ${b}?`,
                            ans: CA.num(n * (a + b) / 2),
                            sol: R`There are \((${b}-${a})\div2+1=${n}\) odd numbers. Sum \(=${n}\times\frac{${a}+${b}}{2}=${n}\times${(a + b) / 2}=${n * (a + b) / 2}\).`,
                        };
                    }
                    if (v === 2) {
                        const n = rng.int(12, 200);
                        return {
                            q: `What is the sum of the first ${n} odd numbers, \\(1+3+5+\\dots\\)?`,
                            ans: CA.num(n * n),
                            sol: R`The first \(n\) odd numbers add to \(n^2\): \(${n}^2=${n * n}\). (The last one is \(2\times${n}-1=${2 * n - 1}\); average \(${n}\), times ${n} numbers.)`,
                        };
                    }
                    if (v === 3) {
                        const a = rng.int(5, 20), d = rng.int(2, 6), r = rng.int(8, 25), last = a + (r - 1) * d, tot = r * (a + last) / 2;
                        const nm = rng.pick(NAMES), what = rng.pick(['tiles', 'cans', 'blocks', 'chairs']);
                        return {
                            q: `${nm} builds a display of ${what} in ${r} rows. The first row has ${a} ${what}, and each row has ${d} more than the row before it. How many ${what} are used in all?`,
                            ans: CA.num(tot),
                            sol: R`The last row has \(${a}+${r - 1}\times${d}=${last}\). Total \(=${r}\times\frac{${a}+${last}}{2}=${tot}\).`,
                        };
                    }
                    const lo = rng.int(1, 20), hi = lo + rng.int(10, 60), a = 2 * lo, b = 2 * hi, n = hi - lo + 1;
                    return {
                        q: `What is the sum of all the even numbers from ${a} to ${b}?`,
                        ans: CA.num(n * (a + b) / 2),
                        sol: R`There are \((${b}-${a})\div2+1=${n}\) even numbers, average \(\frac{${a}+${b}}{2}=${(a + b) / 2}\). Sum \(=${n}\times${(a + b) / 2}=${n * (a + b) / 2}\).`,
                    };
                },
            },
            {
                id: 'clever-comp', name: 'Clever computation', level: 1,
                gen(rng) {
                    const v = rng.int(0, 4);
                    if (v === 0) {
                        for (;;) {
                            const k = rng.pick([20, 25, 30, 40, 50]), mm = rng.pick([12, 15, 20, 25, 40]);
                            const s1 = rng.pick([10, 20, 30, 40]), a = rng.int(3, s1 - 3), b = s1 - a;
                            const s2 = rng.pick([10, 20, 30, 40, 50]), c = rng.int(3, s2 - 3), d = s2 - c;
                            if (k === mm) continue;
                            return {
                                q: R`What is the value of \((${a}\times${k})+(${b}\times${k})+(${c}\times${mm})+(${d}\times${mm})\)?`,
                                ans: CA.num(s1 * k + s2 * mm),
                                sol: R`Group the same factors: \((${a}+${b})\times${k}+(${c}+${d})\times${mm}\) \(=${s1}\times${k}+${s2}\times${mm}\) \(=${s1 * k}+${s2 * mm}=${s1 * k + s2 * mm}\).`,
                            };
                        }
                    }
                    if (v === 1) {
                        const k = rng.int(2, 3), base = rng.sample([7, 11, 13, 17, 19, 23, 9, 15], k), mult = base.map(() => rng.int(2, 4));
                        const num = base.map((x, i) => x * mult[i]), den = rng.shuffle(base);
                        return {
                            q: R`What is the value of \(\dfrac{${num.join(R`\times`)}}{${den.join(R`\times`)}}\)?`,
                            ans: CA.num(prod(mult)),
                            sol: R`Cancel before multiplying: ${num.map((x, i) => R`\(${x}\div${base[i]}=${mult[i]}\)`).join(', ')}. So the value is \(${mult.join(R`\times`)}=${prod(mult)}\).`,
                        };
                    }
                    if (v === 2) {
                        const odd = rng.bool(), N = odd ? 4 * rng.int(10, 40) + 3 : 4 * rng.int(10, 40);
                        const low = odd ? 1 : 2, pairs = odd ? (N + 1) / 4 : N / 4;
                        return {
                            q: R`What is the value of \(${N}-${N - 2}+${N - 4}-${N - 6}+\dots+${low + 2}-${low}\)?`,
                            ans: CA.num(2 * pairs),
                            sol: R`Pair the terms: \((${N}-${N - 2})+(${N - 4}-${N - 6})+\dots+(${low + 2}-${low})\). There are \(${(N - low) / 2 + 1}\) terms, so ${pairs} pairs, each equal to 2: \(${pairs}\times2=${2 * pairs}\).`,
                        };
                    }
                    if (v === 3) {
                        const a = rng.int(13, 89), k = rng.pick([99, 999, 101, 1001]);
                        const near = k === 99 ? 100 : k === 999 ? 1000 : k === 101 ? 100 : 1000, diff = k - near;
                        return {
                            q: R`What is the value of \(${a}\times${k}\)?`,
                            ans: CA.num(a * k),
                            sol: R`\(${a}\times${k}=${a}\times${near}${diff < 0 ? '-' : '+'}${a}=${a * near}${diff < 0 ? '-' : '+'}${a}=${a * k}\).`,
                        };
                    }
                    const a = rng.int(3, 49), p = rng.pick([[25, 4], [125, 8], [5, 20], [50, 2], [20, 5]]);
                    const order = rng.shuffle([a, p[0], p[1]]);
                    return {
                        q: R`What is the value of \(${order.join(R`\times`)}\)?`,
                        ans: CA.num(a * p[0] * p[1]),
                        sol: R`Multiply the friendly pair first: \(${p[0]}\times${p[1]}=${p[0] * p[1]}\), then \(${a}\times${p[0] * p[1]}=${a * p[0] * p[1]}\).`,
                    };
                },
            },
            {
                id: 'fractions-of', name: 'Fractions and parts', level: 1,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const n = rng.int(2, 5), step = rng.pick([1, 2]);
                        const fr = range(1, n + 1).map(i => [i, i + step]);
                        const [pn, pd] = CA.reduce(prod(fr.map(f => f[0])), prod(fr.map(f => f[1])));
                        const N = pd * rng.int(2, 30);
                        return {
                            q: R`What is ${fr.map(([a, b]) => R`\(\frac{${a}}{${b}}\)`).join(' of ')} of ${N}?`,
                            ans: CA.num(N * pn / pd),
                            sol: R`Multiply and cancel: \(${fr.map(([a, b]) => R`\frac{${a}}{${b}}`).join(R`\times`)}=${T.frac(pn, pd)}\). Then \(${T.frac(pn, pd)}\times${N}=${N * pn / pd}\).`,
                        };
                    }
                    if (v === 1) {
                        const [a, b] = rng.pick([[2, 5], [3, 5], [3, 4], [2, 3], [5, 8], [4, 7]]), [c, d] = rng.pick([[1, 3], [1, 4], [2, 3], [3, 4], [1, 2]]);
                        const N = b * d * rng.int(2, 12), g = N * a / b, x = g * c / d;
                        const who = rng.pick([['students in a school', 'girls', 'wear glasses'], ['books on a shelf', 'mysteries', 'are hardcover'], ['fans at a game', 'adults', 'wear hats']]);
                        return {
                            q: R`There are ${N} ${who[0]}. \(\frac{${a}}{${b}}\) of them are ${who[1]}, and \(\frac{${c}}{${d}}\) of the ${who[1]} ${who[2]}. How many ${who[1]} ${who[2]}?`,
                            ans: CA.num(x),
                            sol: R`${cap(who[1])}: \(\frac{${a}}{${b}}\times${N}=${g}\). Of those, \(\frac{${c}}{${d}}\times${g}=${x}\).`,
                        };
                    }
                    if (v === 2) {
                        const s = rng.int(2, 9), p = rng.int(2, 4), q = rng.int(2, 5), tot = s * (1 + p + q);
                        if (p === q) return this.gen(rng);
                        const [A, B, C] = rng.pick([['puzzles', 'board games', 'kites'], ['red', 'blue', 'green'].map(c => `${c} balloons`), ['yo-yos', 'marbles', 'stickers'], ['pens', 'pencils', 'markers']]);
                        const ask = rng.pick([0, 1, 2]), val = [s, p * s, q * s][ask];
                        return {
                            q: `A store has ${tot} items: ${A}, ${B} and ${C}. There are ${p} times as many ${B} as ${A}, and ${q} times as many ${C} as ${A}. How many ${[A, B, C][ask]} are there?`,
                            ans: CA.num(val),
                            sol: R`Count in units of ${A}: \(1+${p}+${q}=${1 + p + q}\) units \(=${tot}\), so one unit is ${s}. ${cap([A, B, C][ask])}: ${val}.`,
                        };
                    }
                    for (;;) {
                        const g = rng.int(6, 20), a = rng.int(4, 8), b = rng.int(2, a - 1), c = rng.int(2, 6), r = b * (g + c) - a * g;
                        if (r < 1 || r >= a) continue;
                        const [kid, adult, item] = rng.pick([['girl', 'coaches', 'strawberries'], ['player', 'coaches', 'oranges'], ['camper', 'counselors', 'cookies'], ['student', 'teachers', 'stickers']]);
                        return {
                            q: `When each ${kid} gets ${a} ${item}, there ${r === 1 ? 'is' : 'are'} ${r} left over. When the same ${item} are shared among the ${kid}s and ${c} ${adult} so that everyone gets ${b}, none are left. How many ${kid}s are there?`,
                            ans: CA.num(g),
                            sol: R`With \(g\) ${kid}s: \(${a}g+${r}=${b}(g+${c})\), so \(${co(a - b, 'g')}=${b * c}-${r}=${b * c - r}\) and \(g=${g}\). Check: \(${a}\times${g}+${r}=${a * g + r}=${b}\times${g + c}\).`,
                        };
                    }
                },
            },
            {
                id: 'averages', name: 'Averages and consecutive numbers', level: 1,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const k = rng.int(4, 7), avg = rng.int(40, 95), xs = Array.from({ length: k - 1 }, () => avg + rng.int(-15, 15));
                        const last = k * avg - sum(xs);
                        if (last < 0 || last > 100) return this.gen(rng);
                        const all = rng.shuffle([...xs, last]);
                        return { q: `What is the average of ${all.join(', ')}?`, ans: CA.num(avg), sol: R`Total \(=${all.join('+')}=${k * avg}\). Divide by ${k}: \(${k * avg}\div${k}=${avg}\).` };
                    }
                    if (v === 1) {
                        const k = rng.pick([3, 5, 7, 9]), least = 2 * rng.int(3, 60) + 1, mid = least + (k - 1), S = k * mid;
                        return {
                            q: `The sum of ${k} consecutive odd numbers is ${S}. What is the least of them?`,
                            ans: CA.num(least),
                            sol: R`The middle number is the average: \(${S}\div${k}=${mid}\). Go down \(${(k - 1) / 2}\) step${k === 3 ? '' : 's'} of 2: \(${mid}-${k - 1}=${least}\).`,
                        };
                    }
                    if (v === 2) {
                        const n = rng.int(3, 6), A = rng.int(70, 88), B = A + rng.int(1, 3), need = (n + 1) * B - n * A;
                        if (need > 100) return this.gen(rng);
                        const nm = rng.pick(NAMES);
                        return {
                            q: `${nm}'s average on ${n} tests is ${A}. What score on the next test would raise the average of all ${n + 1} tests to ${B}?`,
                            ans: CA.num(need),
                            sol: R`Totals: now \(${n}\times${A}=${n * A}\); needed \(${n + 1}\times${B}=${(n + 1) * B}\). Score \(=${(n + 1) * B}-${n * A}=${need}\).`,
                        };
                    }
                    const k = rng.int(4, 8), first = rng.int(10, 120), S = k * first + k * (k - 1) / 2;
                    return {
                        q: `${k} consecutive whole numbers add up to ${S}. What is the largest of them?`,
                        ans: CA.num(first + k - 1),
                        sol: R`Average \(=${S}\div${k}=${T.num(S / k)}\), the middle of the list. The numbers are ${range(first, first + k - 1).join(', ')}; the largest is ${first + k - 1}.`,
                    };
                },
            },
            {
                id: 'clock-cal', name: 'Clocks and calendars', level: 1,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const start = rng.int(1, 12) * 60 + 5 * rng.int(0, 11), H = rng.int(13, 300), end = clockStr(start + H * 60);
                        return {
                            q: `A 12-hour clock shows ${clockStr(start)}. What time will it show ${H} hours later? (Write the time as h:mm.)`,
                            ans: clockAns(end),
                            sol: R`The clock repeats every 12 hours. \(${H}=${Math.floor(H / 12)}\times12+${H % 12}\), so it looks like ${H % 12} hour${H % 12 === 1 ? '' : 's'} later: ${end}.`,
                        };
                    }
                    if (v === 1) {
                        const d = rng.int(0, 6), N = rng.int(20, 400), e = DAYS[(d + N) % 7];
                        return {
                            q: `Today is ${DAYS[d]}. What day of the week will it be ${N} days from today?`,
                            ans: CA.mc(rng, e, rng.sample(DAYS.filter(x => x !== e), 3)),
                            sol: R`Weeks repeat every 7 days: \(${N}=${Math.floor(N / 7)}\times7+${N % 7}\). ${N % 7} day${N % 7 === 1 ? '' : 's'} after ${DAYS[d]} is ${e}.`,
                        };
                    }
                    if (v === 2) {
                        const N = rng.int(9, 100), most = rng.bool(), day = rng.pick(DAYS);
                        const val = most ? Math.ceil(N / 7) : Math.floor(N / 7);
                        return {
                            q: `What is the ${most ? 'greatest' : 'least'} number of ${day}s that can occur in ${N} consecutive days?`,
                            ans: CA.num(val),
                            sol: R`\(${N}=${Math.floor(N / 7)}\times7+${N % 7}\). Every full week has one ${day}` + (N % 7 === 0 ? ', and there are no extra days.' : most ? `; the ${N % 7} extra day${N % 7 === 1 ? '' : 's'} can include one more.` : `; the ${N % 7} extra day${N % 7 === 1 ? '' : 's'} can avoid it.`) + ` Answer: ${val}.`,
                        };
                    }
                    const start = rng.int(1, 11) * 60 + 5 * rng.int(0, 11), dur = rng.int(70, 400), end = clockStr(start + dur);
                    const what = rng.pick(['A movie', 'A soccer tournament', 'A train trip', 'A math contest']);
                    return {
                        q: `${what} starts at ${clockStr(start)} and lasts ${dur} minutes. At what time does it end? (Write the time as h:mm on a 12-hour clock.)`,
                        ans: clockAns(end),
                        sol: R`\(${dur}\) min \(=${Math.floor(dur / 60)}\) h ${dur % 60} min. ${clockStr(start)} + ${Math.floor(dur / 60)} h = ${clockStr(start + 60 * Math.floor(dur / 60))}, + ${dur % 60} min = ${end}.`,
                    };
                },
            },
            {
                id: 'guess-check', name: 'Guess and check: two kinds', level: 2,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const g = rng.int(15, 120), d = rng.int(3, 25), N = 2 * g + d;
                        const [A, B] = rng.pick([['boys', 'girls'], ['adults', 'children'], ['cats', 'dogs']]);
                        const askB = rng.bool();
                        return {
                            q: `There are ${N} ${A} and ${B} at a parade. There are ${d} more ${A} than ${B}. How many ${askB ? B : A} are there?`,
                            ans: CA.num(askB ? g : g + d),
                            sol: R`Take away the ${d} extra ${A}: \(${N}-${d}=${2 * g}\), split equally: ${g} ${B}` + (askB ? '.' : R` and \(${g}+${d}=${g + d}\) ${A}.`),
                        };
                    }
                    if (v === 1) {
                        const [c1, c2, n1, n2] = rng.pick([[5, 10, 'nickels', 'dimes'], [10, 25, 'dimes', 'quarters'], [5, 25, 'nickels', 'quarters']]);
                        const x = rng.int(2, 15), d = rng.int(1, 8), y = x + d, tot = c1 * x + c2 * y;
                        return {
                            q: `${rng.pick(NAMES)} has only ${n1} and ${n2}, with ${d} more ${n2} than ${n1}. The coins are worth ${money(tot)}. How many ${n1} are there?`,
                            ans: CA.num(x),
                            sol: R`Set aside the ${d} extra ${n2}: \(${tot}-${d}\times${c2}=${tot - d * c2}\) cents. Each ${n1.replace(/s$/, '')}–${n2.replace(/s$/, '')} pair is worth ${c1 + c2} cents: \(${tot - d * c2}\div${c1 + c2}=${x}\).`,
                        };
                    }
                    if (v === 2) {
                        const a = rng.pick([8, 10, 12, 15]), b = rng.pick([2, 3, 4, 5]), n = rng.int(5, 25), t = rng.int(1, n - 1), H = t * a + (n - t) * b;
                        const askThin = rng.bool();
                        return {
                            q: `Thick books are ${a} cm wide and thin books are ${b} cm wide. A shelf holds ${n} of these books, taking up ${H} cm. How many ${askThin ? 'thin' : 'thick'} books are there?`,
                            ans: CA.num(askThin ? n - t : t),
                            sol: R`If all ${n} were thin: \(${n}\times${b}=${n * b}\) cm, which is \(${H - n * b}\) cm short. Each swap to a thick book adds \(${a - b}\) cm: \(${H - n * b}\div${a - b}=${t}\) thick` + (askThin ? R`, so \(${n}-${t}=${n - t}\) thin.` : '.'),
                        };
                    }
                    const c = rng.int(3, 30), k = rng.int(3, 30), [A, la, B, lb, place, part] = rng.pick([['chickens', 2, 'cows', 4, 'A farm has', 'legs'], ['ducks', 2, 'goats', 4, 'A petting zoo has', 'legs'], ['bicycles', 2, 'tricycles', 3, 'A bike rack holds', 'wheels'], ['tricycles', 3, 'toy cars', 4, 'A toy shop has', 'wheels']]);
                    return {
                        q: `${place} only ${A} and ${B}: ${c + k} in all, with ${c * la + k * lb} ${part} altogether. How many ${B} are there?`,
                        ans: CA.num(k),
                        sol: R`If all were ${A}: \(${c + k}\times${la}=${(c + k) * la}\). The extra \(${c * la + k * lb - (c + k) * la}\) come from ${B}, each adding \(${lb - la}\): \(${k * (lb - la)}\div${lb - la}=${k}\).`,
                    };
                },
            },
            {
                id: 'work-backwards', name: 'Working backwards', level: 2,
                gen(rng) {
                    const v = rng.int(0, 2);
                    if (v === 0) {
                        const mlt = rng.pick([2, 3, 5]), k = mlt === 5 ? 2 * rng.int(2, 12) : rng.int(3, 20), x = k * (mlt + 1) / (mlt - 1);
                        const [A, B] = rng.sample(NAMES, 2);
                        return {
                            q: `${A} and ${B} have the same number of cards. After ${A} gives ${k} cards to ${B}, ${B} has ${mlt === 2 ? 'twice' : `${mlt} times`} as many cards as ${A}. How many cards did ${A} have at the start?`,
                            ans: CA.num(x),
                            sol: R`The total \(2x\) does not change. After: ${A} has \(x-${k}\), ${B} has \(x+${k}=${mlt}(x-${k})\). So \(${co(mlt - 1, 'x')}=${k * (mlt + 1)}\), \(x=${x}\). Check: ${x - k} and ${x + k}.`,
                        };
                    }
                    if (v === 1) {
                        const start = rng.int(3, 40), a = rng.int(2, 6), b = rng.int(1, 30), c = rng.pick([2, 3, 4, 5]), d = rng.int(1, 20);
                        if ((start * a + b) % c) return this.gen(rng);
                        const res = (start * a + b) / c - d;
                        if (res < 1) return this.gen(rng);
                        return {
                            q: `I think of a number. I multiply it by ${a}, add ${b}, divide by ${c}, and then subtract ${d}. The result is ${res}. What number did I think of?`,
                            ans: CA.num(start),
                            sol: R`Undo the steps from the end: \(${res}+${d}=${res + d}\), \(${res + d}\times${c}=${(res + d) * c}\), \(${(res + d) * c}-${b}=${(res + d) * c - b}\), \(${(res + d) * c - b}\div${a}=${start}\).`,
                        };
                    }
                    for (;;) {
                        const end = rng.int(2, 30), y = rng.int(1, 10), x = rng.int(1, 10);
                        const before2 = 2 * (end + y), start = 2 * (before2 + x);
                        const nm = rng.pick(NAMES);
                        return {
                            q: `${nm} had some money. ${nm} spent half of it on a book and then $${x} on lunch, then half of what was left on a game and $${y} on a snack. Now ${nm} has $${end} left. How many dollars did ${nm} start with?`,
                            ans: CA.num(start, '$'),
                            sol: R`Backwards: \(${end}+${y}=${end + y}\), doubled \(=${before2}\); \(${before2}+${x}=${before2 + x}\), doubled \(=${start}\). Start: $${start}.`,
                        };
                    }
                },
            },
            {
                id: 'counting', name: 'Counting systematically', level: 2,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const n = rng.pick([4, 5, 6, 7, 9]), sq = range(1, n).map(k => k * k);
                        return {
                            q: `How many squares of any size are in this ${n}×${n} grid?`,
                            fig: gridFig(n, n),
                            ans: CA.num(sum(sq)),
                            sol: R`Count by size: 1×1: ${n * n}, 2×2: ${(n - 1) ** 2}, …, ${n}×${n}: 1. \(${[...sq].reverse().join('+')}=${sum(sq)}\).`,
                        };
                    }
                    if (v === 1) {
                        const r = rng.int(2, 5), c = rng.int(r + 1, 8), terms = range(1, r).map(k => (r - k + 1) * (c - k + 1));
                        return {
                            q: `How many squares of any size are in this ${r}×${c} grid of unit squares?`,
                            fig: gridFig(r, c),
                            ans: CA.num(sum(terms)),
                            sol: R`Count by size: ` + terms.map((t, i) => `${i + 1}×${i + 1}: \\(${r - i}\\times${c - i}=${t}\\)`).join(', ') + R`. Total \(${sum(terms)}\).`,
                        };
                    }
                    if (v === 2) {
                        const n = rng.int(5, 30), ctx = rng.pick([`Each of ${n} people at a party shakes hands once with every other person. How many handshakes are there?`, `In a chess club of ${n} players, every player plays every other player once. How many games are played?`, `${n} points are drawn on a circle. How many segments join two of the points?`]);
                        return { q: ctx, ans: CA.num(n * (n - 1) / 2), sol: R`Each of ${n} makes a pair with ${n - 1} others, but each pair is counted twice: \(${n}\times${n - 1}\div2=${n * (n - 1) / 2}\).` };
                    }
                    const n = rng.int(4, 10);
                    return {
                        q: `A strip is divided into ${n} equal squares in a row. How many rectangles of any size (made of whole squares, including the squares themselves) are in the strip?`,
                        fig: gridFig(1, n),
                        ans: CA.num(n * (n + 1) / 2),
                        sol: R`Lengths 1, 2, …, ${n} fit ${n}, ${n - 1}, …, 1 times: \(${range(1, n).reverse().join('+')}=${n * (n + 1) / 2}\).`,
                    };
                },
            },
            {
                id: 'rates', name: 'Rates, distance and work', level: 2,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const a = 5 * rng.int(6, 16), b = 5 * rng.int(6, 16), t = rng.int(2, 6), stop = rng.pick([0, 12, 15, 30, 20, 36]);
                        const lost = a * stop / 60;
                        if (!Number.isInteger(lost)) return this.gen(rng);
                        const d = (a + b) * t - lost;
                        return {
                            q: `Two trains leave the same station at the same time, going in opposite directions. One travels at ${a} mph and the other at ${b} mph.` + (stop ? ` The ${a}-mph train stops for ${stop} minutes along the way.` : '') + ` How many miles apart are they after ${t} hours?`,
                            ans: CA.num(d, 'miles'),
                            sol: R`Moving apart at \(${a}+${b}=${a + b}\) mph for ${t} h: \(${(a + b) * t}\) miles.` + (stop ? R` The stop loses \(${a}\times\frac{${stop}}{60}=${lost}\) miles: \(${(a + b) * t}-${lost}=${d}\).` : ''),
                        };
                    }
                    if (v === 1) {
                        for (;;) {
                            const r = rng.int(2, 6), o = rng.int(2, 10) * r, t = rng.pick([5, 10, 12, 15, 20]), R2 = rng.int(2, 12), T2 = rng.pick([30, 60, 60, 90, 120]);
                            const per = o / (r * t), out = per * R2 * T2;
                            if (!Number.isInteger(out) || R2 === r) continue;
                            const [w, j, vb] = rng.pick([['robots', 'orders', 'fill'], ['printers', 'posters', 'print'], ['bakers', 'pies', 'bake'], ['machines', 'boxes', 'pack']]);
                            return {
                                q: `${r} ${w} ${vb} ${o} ${j} in ${t} minutes. Working at the same rate, how many ${j} can ${R2} ${w} ${vb} in ${T2 === 60 ? 'an hour' : `${T2} minutes`}?`,
                                ans: CA.num(out),
                                sol: R`One ${w.replace(/s$/, '')} does \(${o}\div(${r}\times${t})=${T.frac(o, r * t)}\) ${j} per minute. \(${T.frac(o, r * t)}\times${R2}\times${T2}=${out}\).`,
                            };
                        }
                    }
                    if (v === 2) {
                        const u = rng.int(3, 12), s = rng.int(1, u - 1), h = rng.int(u + 5, 60), days = Math.ceil((h - u) / (u - s)) + 1;
                        const ctx = rng.pick([
                            `A snail is at the bottom of ${an(h)}-foot well. Each day it climbs ${u} feet and each night it slides back ${s} ${s === 1 ? 'foot' : 'feet'}. On which day does it first reach the top?`,
                            `${rng.pick(NAMES)} wants to learn ${h} new words. Each day ${u} new words are learned, but each night ${s} of them ${s === 1 ? 'is' : 'are'} forgotten. After how many days are ${h} words known for the first time?`,
                        ]);
                        return {
                            q: ctx,
                            ans: CA.num(days),
                            sol: R`Net gain per day-and-night: \(${u - s}\). On the last day there is no slide, so first reach \(${h}-${u}=${h - u}\): that takes \(\lceil ${h - u}\div${u - s}\rceil=${days - 1}\) full days. Then 1 more: day ${days}.`,
                        };
                    }
                    const a = rng.int(30, 70), b = a + rng.int(5, 25), lead = (b - a) * rng.int(1, 6);
                    return {
                        q: `A truck leaves a town driving at ${a} mph. Later a car follows on the same road at ${b} mph. When the car starts, the truck is ${lead} miles ahead. How many hours does the car take to catch up?`,
                        ans: CA.num(lead / (b - a), 'hours'),
                        sol: R`The car closes the gap at \(${b}-${a}=${b - a}\) mph: \(${lead}\div${b - a}=${lead / (b - a)}\) hours.`,
                    };
                },
            },
            {
                id: 'number-theory', name: 'Divisibility and factors', level: 2,
                gen(rng) {
                    const v = rng.int(0, 4);
                    if (v === 0) {
                        for (;;) {
                            const ds = rng.sample([2, 3, 4, 5, 6, 7, 8, 9], 3), L = ds.reduce(CA.lcm);
                            if (L < 30 || L > 400) continue;
                            const k = rng.int(1, Math.floor(900 / L)), lo = L * k - rng.int(1, L - 1), hi = lo + L;
                            const inRange = range(lo + 1, hi - 1).filter(x => ds.every(d => x % d === 0));
                            if (inRange.length !== 1 || lo < 10) continue;
                            return {
                                q: `What number between ${lo} and ${hi} is divisible by ${ds[0]}, ${ds[1]} and ${ds[2]}?`,
                                ans: CA.num(inRange[0]),
                                sol: R`It must be a multiple of the LCM of ${ds.join(', ')}, which is ${L}. The only multiple of ${L} between ${lo} and ${hi} is ${inRange[0]}.`,
                            };
                        }
                    }
                    if (v === 1) {
                        const rules = { 9: 'digit sum is a multiple of 9', 11: 'alternating digit sum is a multiple of 11', 99: 'two-digit blocks from the right add to a multiple of 99', 36: 'last two digits form a multiple of 4 and the digit sum is a multiple of 9', 45: 'last digit is 0 or 5 and the digit sum is a multiple of 9', 12: 'last two digits form a multiple of 4 and the digit sum is a multiple of 3', 33: 'digit sum is a multiple of 3 and the alternating sum a multiple of 11' };
                        for (;;) {
                            const d = Number(rng.pick(Object.keys(rules))), len = rng.int(4, 7), na = rng.int(1, 3);
                            const pat = Array.from({ length: len }, () => String(rng.int(0, 9)));
                            if (pat[0] === '0') pat[0] = String(rng.int(1, 9));
                            for (const i of rng.sample(range(0, len - 1), na)) pat[i] = 'A';
                            const ok = range(0, 9).filter(A => !(pat[0] === 'A' && A === 0) && Number(pat.join('').replace(/A/g, A)) % d === 0);
                            if (ok.length !== 1) continue;
                            const str = pat.join('');
                            return {
                                q: `The ${len}-digit number ${str} is divisible by ${d}. What digit does A stand for? (Each A is the same digit.)`,
                                ans: CA.num(ok[0]),
                                sol: `A number is divisible by ${d} when its ${rules[d]}. Testing A = 0 to 9, only A = ${ok[0]} works: ${str.replace(/A/g, ok[0])} = ${d} × ${Number(str.replace(/A/g, ok[0])) / d}.`,
                            };
                        }
                    }
                    if (v === 2) {
                        const N = rng.int(12, 300), fs = range(1, N).filter(x => N % x === 0);
                        if (fs.length < 6) return this.gen(rng);
                        return {
                            q: `How many positive whole-number factors does ${N} have?`,
                            ans: CA.num(fs.length),
                            sol: `List the factor pairs: ${fs.slice(0, Math.ceil(fs.length / 2)).map(f => `${f}×${N / f}`).join(', ')}. That is ${fs.length} factors.`,
                        };
                    }
                    if (v === 3) {
                        const a = rng.int(2, 9), b = rng.int(2, 11), N = rng.int(40, 300);
                        if (a === b || a % b === 0 || b % a === 0) return this.gen(rng);
                        const L = CA.lcm(a, b), cnt = Math.floor(N / a) + Math.floor(N / b) - Math.floor(N / L);
                        return {
                            q: `How many of the whole numbers from 1 to ${N} are multiples of ${a} or of ${b} (or both)?`,
                            ans: CA.num(cnt),
                            sol: R`Multiples of ${a}: ${Math.floor(N / a)}. Of ${b}: ${Math.floor(N / b)}. Both (multiples of ${L}) were counted twice: ${Math.floor(N / L)}. \(${Math.floor(N / a)}+${Math.floor(N / b)}-${Math.floor(N / L)}=${cnt}\).`,
                        };
                    }
                    const a = rng.int(4, 20), b = rng.int(4, 25);
                    if (a === b) return this.gen(rng);
                    const L = CA.lcm(a, b);
                    if (L > 300) return this.gen(rng);
                    return {
                        q: `One bell rings every ${a} minutes and another every ${b} minutes. They just rang together. How many minutes from now will they next ring together?`,
                        ans: CA.num(L, 'minutes'),
                        sol: R`The next time is the least common multiple of ${a} and ${b}: ${L} minutes.`,
                    };
                },
            },
            {
                id: 'digits', name: 'Digits and place value', level: 2,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const s = rng.int(3, 26), nd = rng.pick([2, 3, 3]);
                        const lo = nd === 2 ? 10 : 100, hi = nd === 2 ? 99 : 999;
                        const list = range(lo, hi).filter(x => sum(digits(x)) === s);
                        if (list.length < 3 || list.length > 45) return this.gen(rng);
                        return {
                            q: `How many ${nd}-digit numbers have digits that add up to ${s}?`,
                            ans: CA.num(list.length),
                            sol: `Count by the first digit: ` + range(1, 9).map(h => list.filter(x => digits(x)[0] === h).length).filter(c => c).join(' + ') + ` = ${list.length}.` + (list.length <= 12 ? ` (They are ${list.join(', ')}.)` : ''),
                        };
                    }
                    if (v === 1) {
                        const P = rng.int(40, 400), d = sum(range(1, P).map(x => String(x).length));
                        return {
                            q: `A book has ${P} pages, numbered 1 to ${P}. How many digits are printed to number all the pages?`,
                            ans: CA.num(d),
                            sol: R`Pages 1–9: 9 digits. Pages 10–${Math.min(P, 99)}: \(${Math.min(P, 99) - 9}\times2=${2 * (Math.min(P, 99) - 9)}\).` + (P > 99 ? R` Pages 100–${P}: \(${P - 99}\times3=${3 * (P - 99)}\).` : '') + ` Total ${d}.`,
                        };
                    }
                    if (v === 2) {
                        const dg = rng.int(1, 9), N = rng.int(30, 200), cnt = sum(range(1, N).map(x => String(x).split('').filter(c => c === String(dg)).length));
                        return {
                            q: `All the whole numbers from 1 to ${N} are written down. How many times is the digit ${dg} written?`,
                            ans: CA.num(cnt),
                            sol: `Count ones digits and tens digits (and hundreds) separately. Ones place: ${range(1, N).filter(x => x % 10 === dg).length}. Tens place: ${range(1, N).filter(x => Math.floor(x / 10) % 10 === dg).length}.` + (N >= 100 && dg === 1 ? ` Hundreds place: ${range(1, N).filter(x => Math.floor(x / 100) === 1).length}.` : '') + ` Total ${cnt}.`,
                        };
                    }
                    for (;;) {
                        const first = 100 + rng.int(0, 4), step = 10, last = rng.int(15, 50) * 10 + first % 10;
                        const list = []; for (let x = first; x < last; x += step) list.push(x);
                        const both = rng.bool();
                        const s = sum(list) + (both ? sum(list) + list.length : 0);
                        return {
                            q: `The houses on one side of a street are numbered ${list.slice(0, 3).join(', ')}, … (each 10 more than the last), all less than ${last}.` + (both ? ` Across the street, each house number is 1 more than the house opposite it. What is the sum of the house numbers on both sides?` : ' What is the sum of these house numbers?'),
                            ans: CA.num(s),
                            sol: R`There are \(${list.length}\) houses (${list[0]} to ${list[list.length - 1]}). Sum \(=${list.length}\times\frac{${list[0]}+${list[list.length - 1]}}{2}=${sum(list)}\).` + (both ? R` The other side adds 1 per house: \(${sum(list)}+${list.length}=${sum(list) + list.length}\). Both: \(${s}\).` : ''),
                        };
                    }
                },
            },
            {
                id: 'area-tiling', name: 'Area, perimeter and tiling', level: 2,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        for (;;) {
                            const W = rng.int(6, 14), H = rng.int(6, 12), a = rng.int(2, W - 4), b = rng.int(1, Math.floor((H - 2) / 2));
                            if ((W - a) % 2) continue;
                            const area = W * H - 2 * a * b, box = rng.pick([4, 5, 6, 8, 10]), boxes = Math.ceil(area / box);
                            if (area % box === 0) continue;
                            return {
                                q: `An H-shaped floor is made by cutting two ${a}×${b} rectangles out of ${an(W)}×${H} rectangle, as shown (lengths in feet). It is covered with 1×1 square tiles, sold in boxes of ${box}. What is the fewest number of boxes needed?`,
                                fig: hFig(W, H, a, b),
                                ans: CA.num(boxes, 'boxes'),
                                sol: R`Area \(=${W}\times${H}-2\times${a}\times${b}=${area}\) tiles. \(${area}\div${box}=${Math.floor(area / box)}\) R ${area % box}, so round up: ${boxes} boxes.`,
                            };
                        }
                    }
                    if (v === 1) {
                        const W = rng.int(8, 16), H = rng.int(6, 12), a = rng.int(2, W - 3), b = rng.int(2, H - 2), per = rng.bool();
                        return {
                            q: `${cap(an(a))}×${b} rectangle is cut from a corner of ${an(W)}×${H} rectangle (lengths in cm), as shown. What is the ${per ? 'perimeter' : 'area'} of the shape that is left?`,
                            fig: lFig(W, H, a, b),
                            ans: per ? CA.num(2 * (W + H), 'cm') : CA.num(W * H - a * b, 'cm²'),
                            sol: per ? R`Push the two inner edges out to the corner: the perimeter is the same as the full rectangle's, \(2\times(${W}+${H})=${2 * (W + H)}\) cm.`
                                : R`\(${W}\times${H}-${a}\times${b}=${W * H}-${a * b}=${W * H - a * b}\) cm².`,
                        };
                    }
                    if (v === 2) {
                        const s = rng.int(3, 25), back = rng.bool();
                        return back
                            ? { q: `A square has an area of ${s * s} square inches. What is its perimeter in inches?`, ans: CA.num(4 * s, 'in'), sol: R`Side \(=\sqrt{${s * s}}=${s}\), perimeter \(4\times${s}=${4 * s}\).` }
                            : { q: `A square has a perimeter of ${4 * s} cm. What is its area in square centimeters?`, ans: CA.num(s * s, 'cm²'), sol: R`Side \(=${4 * s}\div4=${s}\), area \(${s}\times${s}=${s * s}\).` };
                    }
                    const a = rng.int(5, 20), b = rng.int(4, 15), w = rng.int(1, 3);
                    const path = (a + 2 * w) * (b + 2 * w) - a * b;
                    return {
                        q: `A rectangular garden is ${a} m by ${b} m. A path ${w} m wide runs all the way around the outside of it. What is the area of the path?`,
                        ans: CA.num(path, 'm²'),
                        sol: R`Garden plus path: \(${a + 2 * w}\times${b + 2 * w}=${(a + 2 * w) * (b + 2 * w)}\). Subtract the garden \(${a * b}\): \(${path}\) m².`,
                    };
                },
            },
            {
                id: 'cubes-painted', name: 'Cubes and painted surfaces', level: 3,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        const step = rng.pick([1, 2]), top = rng.int(1, 2), k = rng.int(3, 6), layers = range(0, k - 1).map(i => top + i * step).reverse();
                        const area = layers[0] ** 2 + 4 * sum(layers);
                        return {
                            q: `A ${step === 2 ? 'pyramid' : 'tower'} of 1-cm cubes has square layers ${layers.map(s => `${s}×${s}`).join(', ')} from the bottom up, ${step === 2 ? 'each centered on the one below' : 'each pushed into the same back-left corner of the one below'}. It stands on the floor, and every face not touching the floor is painted. What is the painted area?`,
                            ans: CA.num(area, 'cm²'),
                            sol: R`From above the tops cover the bottom layer: \(${layers[0]}^2=${layers[0] ** 2}\). The sides of each layer: \(4\times(${layers.join('+')})=${4 * sum(layers)}\). Total \(${area}\) cm².`,
                        };
                    }
                    if (v === 1) {
                        const n = rng.int(3, 8), f = rng.int(0, 3);
                        const cnt = [(n - 2) ** 3, 6 * (n - 2) ** 2, 12 * (n - 2), 8][f];
                        const why = ['the inside cube', 'the middle of each face', 'the edges (not corners)', 'the corners'][f];
                        return {
                            q: `${cap(an(n))}×${n}×${n} cube is painted on all six faces and then cut into ${n ** 3} small cubes. How many small cubes have ${f === 0 ? 'no paint at all' : `paint on exactly ${['', 'one', 'two', 'three'][f]} face${f === 1 ? '' : 's'}`}?`,
                            ans: CA.num(cnt),
                            sol: [R`Unpainted cubes form ${why}: \((${n}-2)^3=${cnt}\).`, R`They sit in ${why}: \(6\times(${n}-2)^2=${cnt}\).`, R`They sit along ${why}: \(12\times(${n}-2)=${cnt}\).`, R`Only ${why}: 8.`][f],
                        };
                    }
                    if (v === 2) {
                        const none = rng.bool(), [a, b, c] = [rng.int(3, 8), rng.int(3, 7), rng.int(none ? 3 : 2, 6)];
                        const cnt = none ? (a - 2) * (b - 2) * Math.max(0, c - 2) : 4 * ((a - 2) + (b - 2) + (c - 2));
                        return {
                            q: `${cap(an(a))}×${b}×${c} box is built from 1-cm cubes. The outside of the box is painted all over. How many of the small cubes have ${none ? 'no paint at all' : 'paint on exactly two faces'}?`,
                            ans: CA.num(cnt),
                            sol: none ? R`Peel off one layer on every side: \((${a}-2)\times(${b}-2)\times(${c}-2)=${cnt}\).` : R`Edge cubes without the corners: each of the 12 edges loses its 2 corners. \(4\times(${a - 2}+${b - 2}+${c - 2})=${cnt}\).`,
                        };
                    }
                    const k = rng.int(3, 12), e = rng.pick([1, 2, 3]);
                    return {
                        q: `${k} cubes with ${e}-cm edges are glued face to face in a straight row. What is the surface area of the rod?`,
                        ans: CA.num((4 * k + 2) * e * e, 'cm²'),
                        sol: R`The rod has \(4\times${k}\) long-side squares and 2 ends: \(${4 * k + 2}\) faces, each \(${e * e}\) cm². \(${4 * k + 2}\times${e * e}=${(4 * k + 2) * e * e}\).`,
                    };
                },
            },
            {
                id: 'logic-puzzles', name: 'Logic and number cubes', level: 3,
                gen(rng) {
                    const v = rng.int(0, 3);
                    if (v === 0) {
                        for (;;) {
                            const k = rng.pick([3, 4]), faces = rng.pick([6, 6, 8]), all = multisets(k, faces).filter(s => new Set(s).size === k), pick = rng.pick(all);
                            const P = prod(pick), S = sum(pick), sameP = all.filter(s => prod(s) === P);
                            if (sameP.length < 2 || all.filter(s => prod(s) === P && sum(s) === S).length !== 1) continue;
                            const ask = rng.pick(['largest', 'smallest', 'two']);
                            const die = faces === 6 ? 'a number cube (1 to 6)' : 'an eight-sided die (1 to 8)';
                            return {
                                q: `${rng.pick(NAMES)} rolled ${die} ${k} times and got a different number each time. The product was ${P} and the sum was ${S}. ` + (ask === 'two' ? 'What is the product of the two largest numbers rolled?' : `What was the ${ask} number rolled?`),
                                ans: CA.num(ask === 'largest' ? pick[k - 1] : ask === 'smallest' ? pick[0] : pick[k - 1] * pick[k - 2]),
                                sol: `Ways to make ${P} with ${k} different faces: ${sameP.map(s => `${s.join(', ')} (sum ${sum(s)})`).join('; ')}. Only ${pick.join(', ')} has sum ${S}.`,
                            };
                        }
                    }
                    if (v === 1) {
                        for (;;) {
                            const P = prod(Array.from({ length: rng.int(3, 5) }, () => rng.int(2, 6)));
                            if (P < 40 || P > 3000) continue;
                            const best = fewestRolls(P, 6);
                            return {
                                q: `${rng.pick(NAMES)} rolled a number cube (1 to 6) some number of times. The product of the numbers rolled was ${P}. What is the least number of times the cube could have been rolled?`,
                                ans: CA.num(best.length),
                                sol: R`Use big faces: \(${P}=${best.join(R`\times`)}\) — ${best.length} rolls. With ${best.length - 1} rolls the most is \(6^{${best.length - 1}}=${6 ** (best.length - 1)}\)` + (6 ** (best.length - 1) < P ? R`\(<${P}\).` : `, and no ${best.length - 1} faces multiply to exactly ${P}.`),
                            };
                        }
                    }
                    if (v === 2) {
                        for (;;) {
                            const rule = rng.pick(RULES), boxes = Array.from({ length: 4 }, () => [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)]), vals = boxes.map(t => rule.f(...t));
                            if (vals.some(x => x < 0 || x > 99)) continue;
                            const fits = TRY.filter(r => boxes.slice(0, 3).every((t, i) => r.f(...t) === vals[i]));
                            if (fits.some(r => r.f(...boxes[3]) !== vals[3])) continue;
                            return {
                                q: 'In each box, the three numbers on the top row give the number in the bottom row by the same rule. What is the value of <em>N</em>?',
                                fig: numberBoxes(boxes.map((t, i) => ({ top: t, bottom: i === 3 ? 'N' : vals[i] }))),
                                ans: CA.num(vals[3]),
                                sol: R`The rule is ${rule.d}: ` + boxes.slice(0, 3).map((t, i) => m(`${rule.t(...t)}=${vals[i]}`)).join(', ') + R`. So \(N=${rule.t(...boxes[3])}=${vals[3]}\).`,
                            };
                        }
                    }
                    const a = rng.int(1, 6), set = range(a, a + 5), tot = sum(set), sums = [];
                    for (const p of permsOf(set)) { const s = [p[0] + p[3] + p[1], p[1] + p[4] + p[2], p[2] + p[5] + p[0]]; if (s[0] === s[1] && s[1] === s[2] && !sums.includes(s[0])) sums.push(s[0]); }
                    sums.sort((x, y) => x - y);
                    const ask = rng.pick(['largest', 'smallest', 'corners']);
                    if (ask === 'corners') {
                        const S = rng.pick(sums);
                        return {
                            q: `The numbers ${a} to ${a + 5} are placed in the six circles so that each side of the triangle adds up to ${S}. What is the sum of the three corner numbers?`,
                            fig: triFig([]), ans: CA.num(3 * S - tot),
                            sol: R`Adding the three sides counts each corner twice: \(3\times${S}=${tot}+\text{corners}\), so the corners add to \(${3 * S - tot}\).`,
                        };
                    }
                    const S = ask === 'largest' ? sums[sums.length - 1] : sums[0];
                    return {
                        q: `The numbers ${a} to ${a + 5} are placed in the six circles so that the three sides of the triangle all have the same sum. What is the ${ask} possible side sum?`,
                        fig: triFig([]), ans: CA.num(S),
                        sol: R`\(3\times\text{side}=${tot}+\text{corners}\). The ${ask} corners, adding to ${3 * S - tot}, give \(\text{side}=(${tot}+${3 * S - tot})\div3=${S}\), and the middles can be filled in.`,
                    };
                },
            },
            {
                id: 'probability', name: 'Probability', level: 3,
                gen(rng) {
                    const v = rng.int(0, 7), [A, B] = rng.pick([['Alpha', 'Beta'], ['Gamma', 'Delta'], ['Mia', 'Leo'], ['Ava', 'Sam']]);
                    if (v === 4) {
                        const r = rng.int(2, 6), b = rng.int(2, 6), t = r + b, [c1, c2] = rng.sample(['red', 'blue', 'green', 'yellow'], 2), same = rng.bool();
                        const f = same ? r * (r - 1) + b * (b - 1) : r * (r - 1), tot = t * (t - 1);
                        return {
                            q: `A bag has ${r} ${c1} and ${b} ${c2} marbles. Two marbles are drawn, one after the other, without putting the first back. What is the probability that ${same ? 'both are the same color' : `both are ${c1}`}? ${FRAC}`,
                            ans: CA.frac(f, tot),
                            sol: R`Ordered pairs: \(${t}\times${t - 1}=${tot}\). Favorable: ` + (same ? R`\(${r}\times${r - 1}+${b}\times${b - 1}=${f}\)` : R`\(${r}\times${r - 1}=${f}\)`) + R`. \(P=${pFrac(f, tot)}\).`,
                        };
                    }
                    if (v === 5) {
                        const n = rng.int(5, 12), ev = rng.pick([['their sum is even', (a, b) => (a + b) % 2 === 0], ['their product is even', (a, b) => a * b % 2 === 0], ['their sum is odd', (a, b) => (a + b) % 2 === 1], ['they differ by 1', (a, b) => b - a === 1]]);
                        const pairs = []; for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) pairs.push([a, b]);
                        const f = pairs.filter(([a, b]) => ev[1](a, b)).length;
                        return {
                            q: `Two different whole numbers are chosen at random from 1 to ${n}. What is the probability that ${ev[0]}? ${FRAC}`,
                            ans: CA.frac(f, pairs.length),
                            sol: R`There are \(${n}\times${n - 1}\div2=${pairs.length}\) pairs. ` + (() => {
                                const o = Math.ceil(n / 2), e = Math.floor(n / 2);
                                if (/sum is even/.test(ev[0])) return R`Both odd: \(${o}\times${o - 1}\div2=${o * (o - 1) / 2}\); both even: \(${e}\times${e - 1}\div2=${e * (e - 1) / 2}\); together ${f}.`;
                                if (/sum is odd/.test(ev[0])) return R`One odd and one even: \(${o}\times${e}=${f}\).`;
                                if (/product is even/.test(ev[0])) return R`Only two odds give an odd product: \(${o}\times${o - 1}\div2=${o * (o - 1) / 2}\), so \(${pairs.length}-${o * (o - 1) / 2}=${f}\) pairs.`;
                                return `The pairs 1–2, 2–3, …, ${n - 1}–${n}: ${f} pairs.`;
                            })() + R` \(P=${pFrac(f, pairs.length)}\).`,
                        };
                    }
                    if (v === 6) {
                        const n = rng.int(3, 6), k = rng.int(1, n - 1), atl = rng.bool(), row = range(0, n).map(j => CA.nCr(n, j)), tot = 2 ** n;
                        const f = atl ? sum(row.slice(k)) : row[k];
                        return {
                            q: `A fair coin is flipped ${n} times. What is the probability of getting ${atl ? 'at least' : 'exactly'} ${k} head${k === 1 ? '' : 's'}? ${FRAC}`,
                            ans: CA.frac(f, tot),
                            sol: R`Pascal's row for ${n} coins: ${row.join(', ')} (total ${tot}).` + (atl ? R` At least ${k}: \(${row.slice(k).join('+')}=${f}\).` : ` Exactly ${k}: ${f}.`) + R` \(P=${pFrac(f, tot)}\).`,
                        };
                    }
                    if (v === 7) {
                        const k = rng.pick([3, 4, 5, 6]), ev = rng.pick([['the product is even', (a, b) => a * b % 2 === 0], ['the product is odd', (a, b) => a * b % 2 === 1], [`the product is a multiple of ${k}`, (a, b) => a * b % k === 0], ['the product is a perfect square', (a, b) => Number.isInteger(Math.sqrt(a * b))]]);
                        const f = rolls2().filter(([a, b]) => ev[1](a, b)).length;
                        return {
                            q: `Two number cubes are rolled and the two numbers are multiplied. What is the probability that ${ev[0]}? ${FRAC}`,
                            ans: CA.frac(f, 36),
                            sol: R`Use the 6 × 6 table of products. Counting by the first cube (1 to 6): ${range(1, 6).map(a => range(1, 6).filter(b => ev[1](a, b)).length).join(' + ')} = ${f} of the 36 squares. \(P=${pFrac(f, 36)}\).`,
                        };
                    }
                    if (v === 0) {
                        const n = rng.pick([4, 5, 8, 10, 12, 20]), gt = n * (n - 1) / 2, eq = rng.bool(0.3);
                        return {
                            q: `${A} and ${B} each roll a fair die numbered 1 to ${n} once. What is the probability that ${eq ? `${A}'s roll is the same as ${B}'s` : `${A}'s roll is greater than ${B}'s`}? ${FRAC}`,
                            ans: eq ? CA.frac(1, n) : CA.frac(gt, n * n),
                            sol: eq ? R`${n} of the \(${n * n}\) outcomes match: \(${pFrac(n, n * n)}\).` : R`\(${n * n}\) outcomes, ${n} ties; the other \(${n * n - n}\) split evenly: \(${gt}\). \(P=${pFrac(gt, n * n)}\).`,
                        };
                    }
                    if (v === 1) {
                        const n = rng.pick([2, 4, 5]), row = range(0, n).map(k => CA.nCr(n, k)), same = sum(row.map(x => x * x)), tot = 4 ** n;
                        return {
                            q: `${A} and ${B} each flip a coin ${n} times. What is the probability that ${A} gets the same number of heads as ${B}? ${FRAC}`,
                            ans: CA.frac(same, tot),
                            sol: R`Ways to get 0, 1, …, ${n} heads: ${row.join(', ')}. Same count: \(${row.map(x => `${x}^2`).join('+')}=${same}\) of \(${2 ** n}\times${2 ** n}=${tot}\). \(P=${pFrac(same, tot)}\).`,
                        };
                    }
                    if (v === 2) {
                        const s = rng.int(3, 11), atLeast = rng.bool(), cnt = rolls2().filter(([a, b]) => (atLeast ? a + b >= s : a + b === s)).length;
                        return {
                            q: `Two number cubes are rolled. What is the probability that the sum is ${atLeast ? `${s} or more` : s}? ${FRAC}`,
                            ans: CA.frac(cnt, 36),
                            sol: R`Count by the first cube (1 to 6): ${range(1, 6).map(a => range(1, 6).filter(b => (atLeast ? a + b >= s : a + b === s)).length).join(' + ')} = ${cnt} of the 36 outcomes have a sum ${atLeast ? `of ${s} or more` : `of ${s}`}. \(P=${pFrac(cnt, 36)}\).`,
                        };
                    }
                    const k = rng.int(2, 3), side = rng.int(1, 6), none = 5 ** k, tot = 6 ** k;
                    return {
                        q: `A number cube is rolled ${k === 2 ? 'twice' : '3 times'}. What is the probability that at least one roll is a ${side}? ${FRAC}`,
                        ans: CA.frac(tot - none, tot),
                        sol: R`No ${side} at all: \(5^{${k}}=${none}\) of \(6^{${k}}=${tot}\). \(P=1-\frac{${none}}{${tot}}=${pFrac(tot - none, tot)}\).`,
                    };
                },
            },
        ],

        assignment: [
            ['seq-sums', 3], ['clever-comp', 3], ['fractions-of', 3], ['averages', 3], ['clock-cal', 3],
            ['guess-check', 4], ['work-backwards', 3], ['counting', 3], ['rates', 3], ['number-theory', 4], ['digits', 3], ['area-tiling', 3],
            ['cubes-painted', 4], ['logic-puzzles', 4], ['probability', 4],
        ],
    });
    // Each generator mixes several kinds of contest problem. Tag every problem with its kind
    // (the wording without names and numbers), so one sheet shows as many kinds as it can
    // instead of three versions of the same puzzle.
    // AVOID: never reproduce one of the class's own sample problems (same numbers) — draw again instead.
    const SAMPLE = [
        /sequence 5, 13, 21,/, /odd number from 31 to (39|41)\?/, /first 150 odd/, /in (10|20) rows\. The first row has 12 \w+, and each row has 3 more/,
        /\(18\\times40\)\+\(12\\times40\)/, /\\\(120-118\+/, /\\\(12-10\+/,
        /When each girl gets 5 strawberries, there are 3 left over\..* and 4 coaches so that everyone gets 4,/,
        /sum of 7 consecutive odd numbers is 217\./, /shows 10:45\. What time will it show (22|222) hours/, /number of Mondays that can occur in (10|45) consecutive/,
        /There are (63 \w+ and \w+ at a parade\. There are 5 more|163 \w+ and \w+ at a parade\. There are 19 more)/,
        /nickels and dimes, with 5 more dimes than nickels\. The coins are worth \$1\.40/,
        /Thick books are 10 cm wide and thin books are 2 cm wide\. A shelf holds (6 of these books, taking up 28|22 of these books, taking up 140) cm/,
        /After \w+ gives 12 cards to \w+, \w+ has twice as many/,
        /travels at (50 mph and the other at 60|60 mph and the other at 50) mph\.[^?]*after [45] hours/, /^5 robots fill 20 orders in 10 minutes/,
        /(30-foot well\. Each day it climbs 9 feet and each night it slides back 2|learn 30 new words\. Each day 9 new words are learned, but each night 2 )/,
        /divisible by (3, 5 and 7|3, 7 and 5|5, 3 and 7|5, 7 and 3|7, 3 and 5|7, 5 and 3)\?/, /2A5A0A2/, /How many 3-digit numbers have digits that add up to 24\?/,
        /numbered 101, 111, 121, … \(each 10 more than the last\), all less than 20[01]\./,
        /two 2×4 rectangles out of a 6×10 rectangle.*boxes of 6\./, /layers 9×9, 7×7, 5×5, 3×3, 1×1 from the bottom up, each centered/,
        /\(1 to 6\) 4 times and got a different number each time\. The product was 48 and the sum was 13\./, /The product of the numbers rolled was 48\./,
    ];
    const SAMPLE_BOXES = ['2,4,3', '3,2,7', '5,5,1', '7,2,3'];
    function isSample(p) {
        if (SAMPLE.some(re => re.test(p.q))) return true;
        const fr = String(p.q).match(/\\dfrac\{([\d\\times]+)\}\{([\d\\times]+)\}/);
        if (fr) {
            const nums = x => x.split('\\times').map(Number).sort((a, b) => a - b).join();
            if ((nums(fr[1]) === '22,26' && nums(fr[2]) === '11,13') || (nums(fr[1]) === '22,26,30' && nums(fr[2]) === '11,13,15')) return true;
        }
        if (p.fig && /number boxes/.test(p.fig)) {
            const t = [...p.fig.matchAll(/>([^<]+)<\/text>/g)].map(x => x[1]), k = t.length / 4, top = t.filter((_, i) => i % 4 !== 3);
            for (let b = 0; b < k; b++) if (SAMPLE_BOXES.includes(top.slice(3 * b, 3 * b + 3).join())) return true;
        }
        return false;
    }
    CA.lessons[18].practice.forEach(g => {
        const gen = g.gen;
        g.gen = function (rng) {
            let p = gen.call(g, rng);
            while (isSample(p)) p = gen.call(g, rng);
            if (!p.topic) {
                const kind = String(p.q).replace(/<[^>]*>|\$[^$]*\$|\\\(.*?\\\)/g, ' ').replace(/\b[A-Z][a-z]+\b/g, 'X').replace(/[\d.,]+/g, '#').replace(/\s+/g, ' ').trim().slice(0, 60);
                p.topic = g.id + ':' + kind;
            }
            return p;
        };
    });
})();
