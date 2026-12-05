/* Math Olympiad — Session 17: Probability & Counting Outcomes */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, T = CA.tex;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Helpers ──────────────────────────────────────────────────────────
    const sum = a => a.reduce((x, y) => x + y, 0);
    const prod = a => a.reduce((x, y) => x * y, 1);
    const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
    const NAMES = ['Mia', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha'];
    const PAIRS = [['Alpha', 'Beta'], ['Gamma', 'Delta'], ['Mia', 'Leo'], ['Ava', 'Sam'], ['Zara', 'Ken'], ['Priya', 'Omar']];
    const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const isSq = n => Number.isInteger(Math.sqrt(n));
    const FRAC = 'Express your answer as a common fraction.';
    /** All ordered outcomes of rolling dice with the given numbers of faces. */
    const rolls = sizes => sizes.reduce((acc, n) => acc.flatMap(a => range(1, n).map(v => [...a, v])), [[]]);
    /** Probability as TeX "fav/total = reduced". */
    /** TeX for fav/total, then the reduced fraction if it is different: \frac{6}{36}=\frac{1}{6}. */
    const pFrac = (f, t) => { const [a] = CA.reduce(f, t); return a === f ? T.frac(f, t) : R`\frac{${f}}{${t}}=${T.frac(f, t)}`; };
    const cap = s => s.replace(/^./, ch => ch.toUpperCase());
    const an = n => (n === 8 || n === 11 || n === 18 ? `an ${n}` : `a ${n}`);
    /** Every ordering of an array. */
    const permsOf = arr => (arr.length <= 1 ? [arr.slice()] : arr.flatMap((x, i) => permsOf(arr.slice(0, i).concat(arr.slice(i + 1))).map(p => [x, ...p])));
    const die = n => (n === 6 ? 'a fair six-sided number cube (1 to 6)' : `a fair ${n}-sided die numbered 1 to ${n}`);
    const dieShort = n => (n === 6 ? 'a number cube' : `a ${n}-sided die`);
    /** Events on one number; each {t: text, f: test}. */
    const numEvents = (n, rng) => {
        const k = rng.int(2, Math.max(2, n - 2)), d = rng.pick([3, 4, 5]);
        return [
            { t: 'an even number', f: x => x % 2 === 0 }, { t: 'an odd number', f: x => x % 2 === 1 },
            { t: 'a prime number', f: isPrime }, { t: `a multiple of ${d}`, f: x => x % d === 0 },
            { t: `a number greater than ${k}`, f: x => x > k }, { t: `a number less than ${k}`, f: x => x < k },
            { t: `a factor of ${n}`, f: x => n % x === 0 }, { t: 'a perfect square', f: isSq },
            { t: `a number that is at least ${k}`, f: x => x >= k },
        ];
    };
    const COLORS = ['red', 'blue', 'green', 'yellow', 'white', 'purple'];

    // ── Figures ──────────────────────────────────────────────────────────
    /** The 6×6 table of two dice; cells for which hl(a, b) is true are shaded. show(a, b) is the cell text. */
    function diceTable(show, hl, opt = {}) {
        const s = opt.cell || 24, N = 6, W = (N + 1) * s + 4;
        let b = '';
        for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
            const x = 2 + j * s, y = 2 + i * s;
            if (i === 0 && j === 0) { b += F.text(x + s / 2, y + s / 2 + 4, opt.corner == null ? '+' : opt.corner, { bold: true }); continue; }
            if (i === 0 || j === 0) { b += F.rect(x, y, s, s, { fill: SHADE }); b += F.text(x + s / 2, y + s / 2 + 4.5, i === 0 ? j : i, { bold: true }); continue; }
            b += F.rect(x, y, s, s, { fill: hl(i, j) ? '#ffd8bf' : '#fff', width: 1 });
            b += F.text(x + s / 2, y + s / 2 + 4.5, show(i, j), { size: 12 });
        }
        return F.svg(W, W, b, { label: 'table of two number cubes' });
    }
    /** A spinner with equal sections. */
    function spinner(labels) {
        const cx = 70, cy = 70, r = 62, n = labels.length;
        const tints = ['#e3e9ff', '#fff3d6', '#dff5e3', '#ffe3e3', '#efe3ff', '#e0f4f7', '#fde8d0', '#eceff4'];
        let b = '';
        labels.forEach((l, i) => {
            const a0 = 90 - (360 / n) * (i + 1), a1 = 90 - (360 / n) * i;
            b += F.sector(cx, cy, r, a0, a1, { fill: tints[i % tints.length] });
            const [tx, ty] = F.polar(cx, cy, r * 0.65, (a0 + a1) / 2);
            b += F.text(tx, ty + 5, l, { bold: true, size: 15 });
        });
        b += F.line(cx, cy, cx, cy - 30, { width: 3, stroke: ACCENT }) + F.poly([[cx - 5, cy - 26], [cx + 5, cy - 26], [cx, cy - 36]], { fill: ACCENT, stroke: ACCENT }) + F.circle(cx, cy, 4, { fill: INK });
        return F.svg(140, 140, b, { label: 'spinner' });
    }
    /** Pascal's triangle, rows 0..n. */
    function pascal(n) {
        const w = 32, h = 22, W = (n + 1) * w + 60, H = (n + 1) * h + 6;
        let b = '';
        for (let r = 0; r <= n; r++) {
            b += F.text(4, 4 + r * h + 15, `${r} coin${r === 1 ? '' : 's'}`, { anchor: 'start', size: 11, fill: '#718096' });
            for (let k = 0; k <= r; k++) b += F.text(60 + (n - r) * w / 2 + k * w + w / 2, 4 + r * h + 15, CA.nCr(r, k), { bold: true });
        }
        return F.svg(W, H, b, { label: "Pascal's triangle" });
    }

    // Tutorial numbers
    const eqHeads = n => range(0, n).reduce((s, k) => s + CA.nCr(n, k) ** 2, 0);
    const eqHeads2 = eqHeads(2), eqHeads4 = eqHeads(4);
    const gt8 = rolls([8, 8]).filter(([a, b]) => a > b).length;

    CA.register({
        id: 17,

        tutorial: [
            {
                h: 'What probability means',
                html: R`
                <p>When every outcome is <strong>equally likely</strong>, the probability of an event is</p>
                <div class="ca-formula">\[ P(\text{event}) = \frac{\text{number of favorable outcomes}}{\text{number of possible outcomes}} \]</div>
                <p>Roll a number cube. There are 6 equally likely outcomes. "Even" happens for 2, 4, 6, so
                   \(P(\text{even}) = \frac{3}{6} = \frac{1}{2}\).</p>
                <ul>
                    <li>A probability is always between 0 (impossible: rolling a 7) and 1 (certain: rolling less than 7).</li>
                    <li>\(P(\text{not } A) = 1 - P(A)\). The chance of <em>not</em> rolling a 6 is \(1-\frac16=\frac56\).</li>
                </ul>
                <div class="ca-key"><strong>Contest form.</strong> Write the answer as a common fraction in simplest form:
                   \(\frac{6}{36}\) must become \(\frac{1}{6}\).</div>`,
            },
            {
                h: 'List the outcomes — carefully',
                html: R`
                <p>Two coins are flipped. A list (or a tree) shows the outcomes:</p>
                <table>
                    <tr><th>First coin</th><th>Second coin</th><th>Outcome</th></tr>
                    <tr><td>H</td><td>H</td><td>HH</td></tr>
                    <tr><td>H</td><td>T</td><td>HT</td></tr>
                    <tr><td>T</td><td>H</td><td>TH</td></tr>
                    <tr><td>T</td><td>T</td><td>TT</td></tr>
                </table>
                <p>So \(P(\text{the coins match}) = \frac{2}{4} = \frac12\) (HH or TT), and \(P(\text{one head and one tail}) = \frac24=\frac12\).</p>
                <div class="ca-warn"><strong>The classic trap.</strong> "There are three results: two heads, two tails, or one of
                   each — so each has probability \(\frac13\)." Wrong! Those three results are <em>not</em> equally likely: "one of
                   each" happens in two ways, HT and TH. Always count outcomes that are equally likely — treat the two coins (or
                   dice) as different colors.</div>
                <div class="ca-tip"><strong>Multiply to count.</strong> If one thing has \(a\) outcomes and another has \(b\),
                   together they have \(a\times b\). Three coins: \(2\times2\times2=8\). Two number cubes: \(6\times6=36\).
                   A coin and a cube: \(2\times6=12\).</div>`,
            },
            {
                h: 'Two number cubes: the 6 × 6 table',
                html: R`
                <p>For two cubes, draw the table: rows for the first cube, columns for the second. Each of the 36 squares is one
                   equally likely outcome. Here each square shows the sum, and the sums of 7 are shaded:</p>
                ${F.row(F.cap(diceTable((a, b) => a + b, (a, b) => a + b === 7), 'Sum of 7: 6 squares'))}
                <ul>
                    <li>\(P(\text{sum}=7)=\frac{6}{36}=\frac16\). Sum 7 is the most likely sum; 2 and 12 are the least likely (1 way each).</li>
                    <li>Both cubes the same: the diagonal, 6 squares, so \(\frac{6}{36}=\frac16\).</li>
                    <li>First cube greater: everything above or below the diagonal is split evenly. \(36-6=30\) squares are off the
                        diagonal, half of them, 15, have the first cube bigger: \(\frac{15}{36}=\frac{5}{12}\).</li>
                </ul>
                <div class="ca-key"><strong>Symmetry saves work.</strong> "Alpha's roll is greater than Beta's" and "Beta's roll is
                   greater than Alpha's" are equally likely, so each is \(\frac{1 - P(\text{equal})}{2}\).</div>`,
            },
            {
                h: '"At least one": use the complement',
                html: R`
                <p>What is the probability of rolling <em>at least one</em> 6 in two rolls? Counting the squares with a 6 works
                   (11 of them), but there is a faster way: find the chance of <strong>no 6 at all</strong> and subtract from 1.</p>
                <div class="ca-formula">\[ P(\text{at least one}) = 1 - P(\text{none}) \]</div>
                <p>No 6 in two rolls: \(5\times5=25\) of the 36 outcomes. So \(P(\text{at least one 6}) = 1-\frac{25}{36}=\frac{11}{36}\).</p>
                <p>At least one head in 4 coin flips: only TTTT has no head, so \(1-\frac{1}{16}=\frac{15}{16}\).</p>
                <div class="ca-warn"><strong>Trap.</strong> \(\frac16+\frac16=\frac13\) is <em>not</em> the chance of at least one 6
                   in two rolls — it counts the outcome (6, 6) twice.</div>`,
            },
            {
                h: "Many coins: Pascal's triangle",
                html: R`
                <p>How many ways can 3 coins show exactly 2 heads? HHT, HTH, THH: 3 ways out of 8. The numbers of ways for each
                   count of heads form <strong>Pascal's triangle</strong> — each number is the sum of the two above it:</p>
                ${F.row(pascal(5))}
                <p>With 4 coins, the row is 1, 4, 6, 4, 1 (total 16). So \(P(\text{exactly 2 heads}) = \frac{6}{16} = \frac38\).</p>
                <p><strong>Contest classic.</strong> Two players each flip 2 coins. What is the probability that they get the same
                   number of heads? Match the rows: both 0 heads (\(1\times1\)), both 1 (\(2\times2\)), both 2 (\(1\times1\)).
                   That is \(${eqHeads2}\) of the \(4\times4=16\) outcomes: \(\frac{${eqHeads2}}{16}=${T.frac(eqHeads2, 16)}\).</p>`,
            },
            {
                h: 'Drawing from a bag',
                html: R`
                <p>A bag has 3 red and 2 blue marbles. One is drawn: \(P(\text{red})=\frac35\).</p>
                <p>Now draw <strong>two</strong>. It matters whether the first marble is put back.</p>
                <ul>
                    <li><strong>With replacement</strong> (put it back): \(5\times5=25\) equally likely pairs. Both red: \(3\times3=9\),
                        so \(\frac{9}{25}\).</li>
                    <li><strong>Without replacement</strong> (keep it out): \(5\times4=20\) ordered pairs. Both red: \(3\times2=6\),
                        so \(\frac{6}{20}=\frac{3}{10}\).</li>
                </ul>
                <div class="ca-tip"><strong>Think of the marbles as numbered</strong> (R1, R2, R3, B1, B2). Then every pair is
                   equally likely and you can simply count.</div>`,
            },
        ],

        summary: [
            { topic: 'The basic rule', points: [
                R`\(P = \frac{\text{favorable}}{\text{possible}}\) when outcomes are equally likely.`,
                R`\(P(\text{not }A) = 1 - P(A)\); always simplify the fraction.`,
            ] },
            { topic: 'Counting outcomes', points: [
                R`Multiply: \(n\) coins give \(2^n\); \(k\) cubes give \(6^k\).`,
                'Treat coins and dice as different colors — HT and TH are different outcomes.',
                "Pascal's triangle gives the number of ways to get each number of heads.",
            ] },
            { topic: 'Two number cubes', points: [
                'Draw the 6 × 6 table: 36 squares.',
                R`Equal rolls: \(\frac16\). First greater: \(\frac{5}{12}\). Sum 7: \(\frac16\).`,
            ] },
            { topic: 'Shortcuts', points: [
                R`At least one: \(1 - P(\text{none})\).`,
                'Symmetry: "A beats B" and "B beats A" have the same probability.',
                'Bags: with replacement multiply the same totals; without, the second total is one less.',
            ] },
        ],

        examples: [
            {
                title: 'Three coins all match',
                q: `Alpha, Beta and Gamma each flip a coin once. What is the probability that all three coins land the same way? ${FRAC}`,
                steps: [
                    R`Each coin has 2 outcomes, so there are \(2\times2\times2=8\) equally likely outcomes (HHH, HHT, …, TTT).`,
                    R`All the same: HHH or TTT — 2 outcomes. \(P=\frac28=\frac14\).`,
                    R`Quicker: whatever Alpha gets, Beta must match it (\(\frac12\)) and Gamma must match it (\(\frac12\)): \(\frac12\times\frac12=\frac14\).`,
                ],
                answer: R`\(\frac14\)`,
            },
            {
                title: 'Same number on two different dice',
                q: `Alpha rolls a number cube (1 to 6) and Beta rolls an eight-sided die (1 to 8). What is the probability that they roll the same number? ${FRAC}`,
                steps: [
                    R`There are \(6\times8=48\) equally likely outcomes.`,
                    R`Same number: (1,1), (2,2), …, (6,6) — 6 outcomes. Beta's 7 and 8 can never be matched.`,
                    R`\(P=\frac{6}{48}=\frac18\).`,
                ],
                answer: R`\(\frac18\)`,
            },
            {
                title: "Alpha's roll is greater",
                q: `Alpha and Beta each roll a fair eight-sided die (1 to 8) once. What is the probability that Alpha's roll is greater than Beta's? ${FRAC}`,
                steps: [
                    R`There are \(8\times8=64\) outcomes. Count by Alpha's roll: Alpha 1 → 0 ways, Alpha 2 → 1 way (Beta 1), … Alpha 8 → 7 ways.`,
                    R`\(0+1+2+\dots+7=${gt8}\) favorable outcomes.`,
                    R`\(P=\frac{${gt8}}{64}=${T.frac(gt8, 64)}\). (Check by symmetry: 8 ties, and the other 56 split evenly, \(56\div2=28\).)`,
                ],
                answer: R`\(${T.frac(gt8, 64)}\)`,
            },
            {
                title: 'Sum of two cubes',
                q: `Two number cubes are rolled. What is the probability that the sum is 9 or more? ${FRAC}`,
                fig: diceTable((a, b) => a + b, (a, b) => a + b >= 9),
                steps: [
                    'Sum 9: (3,6), (4,5), (5,4), (6,3) — 4 ways. Sum 10: 3 ways. Sum 11: 2 ways. Sum 12: 1 way.',
                    R`\(4+3+2+1=10\) favorable outcomes. \(P=\frac{10}{36}=\frac{5}{18}\).`,
                ],
                answer: R`\(\frac{5}{18}\)`,
            },
            {
                title: 'Same number of heads',
                q: `Alpha and Beta each flip a coin four times. What is the probability that Alpha gets the same number of heads as Beta? ${FRAC}`,
                steps: [
                    R`Each person has \(2^4=16\) outcomes; the row of Pascal's triangle for 4 coins is 1, 4, 6, 4, 1 (for 0, 1, 2, 3, 4 heads).`,
                    R`Both get the same count: \(1\times1+4\times4+6\times6+4\times4+1\times1=${eqHeads4}\) of the \(16\times16=256\) outcomes.`,
                    R`\(P=\frac{${eqHeads4}}{256}=${T.frac(eqHeads4, 256)}\).`,
                ],
                answer: R`\(${T.frac(eqHeads4, 256)}\)`,
            },
            {
                title: 'Two marbles without replacement',
                q: `A bag has 4 red and 3 blue marbles. Two marbles are drawn without putting the first one back. What is the probability that both are the same color? ${FRAC}`,
                steps: [
                    R`Ordered pairs: \(7\times6=42\).`,
                    R`Both red: \(4\times3=12\). Both blue: \(3\times2=6\).`,
                    R`\(P=\frac{12+6}{42}=\frac{18}{42}=\frac37\).`,
                ],
                answer: R`\(\frac37\)`,
            },
        ],

        practice: [
            {
                id: 'one-die', name: 'One roll of a die', level: 1,
                gen(rng) {
                    for (;;) {
                        const n = rng.pick([6, 6, 8, 10, 12, 20]), ev = rng.pick(numEvents(n, rng));
                        const fav = range(1, n).filter(ev.f);
                        if (!fav.length || fav.length === n) continue;
                        const not = rng.bool(0.25);
                        const f = not ? n - fav.length : fav.length;
                        return {
                            q: `${rng.pick(NAMES)} rolls ${die(n)}. What is the probability that the result is ${not ? '<strong>not</strong> ' : ''}${ev.t}? ${FRAC}`,
                            ans: CA.frac(f, n),
                            sol: R`${cap(ev.t)}: ${fav.join(', ')} — ${fav.length} of the ${n} numbers.` + (not ? R` Not: \(${n}-${fav.length}=${f}\).` : '') + R` \(P=${pFrac(f, n)}\).`,
                        };
                    }
                },
            },
            {
                id: 'bag-one', name: 'One marble from a bag', level: 1,
                gen(rng) {
                    const k = rng.int(2, 4), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(1, 9)), tot = sum(cnt);
                    const thing = rng.pick([['marbles', 'bag'], ['socks', 'drawer'], ['jelly beans', 'jar'], ['tickets', 'hat']]);
                    const list = cols.map((c, i) => `${cnt[i]} ${c}`).join(', ').replace(/, ([^,]*)$/, ' and $1');
                    const v = rng.int(0, 2), i = rng.int(0, k - 1);
                    let f, what, how;
                    if (v === 0) { f = cnt[i]; what = cols[i]; how = `${cnt[i]} are ${cols[i]}`; }
                    else if (v === 1) { f = tot - cnt[i]; what = `not ${cols[i]}`; how = R`\(${tot}-${cnt[i]}=${tot - cnt[i]}\) are not ${cols[i]}`; }
                    else { const j = (i + 1) % k; f = cnt[i] + cnt[j]; what = `${cols[i]} or ${cols[j]}`; how = R`\(${cnt[i]}+${cnt[j]}=${f}\) are ${cols[i]} or ${cols[j]}`; }
                    return {
                        q: `A ${thing[1]} holds ${list} ${thing[0]}. One is picked without looking. What is the probability that it is ${what}? ${FRAC}`,
                        ans: CA.frac(f, tot),
                        sol: R`There are \(${cnt.join('+')}=${tot}\) in all, and ${how}. \(P=${pFrac(f, tot)}\).`,
                    };
                },
            },
            {
                id: 'count-outcomes', name: 'How many outcomes?', level: 1,
                gen(rng) {
                    const v = rng.int(0, 6);
                    if (v === 4) {
                        const sh = rng.int(2, 6), pa = rng.int(2, 5), ex = rng.pick([['pairs of shoes', 2, 4], ['hats', 2, 4], ['jackets', 2, 3]]), e = rng.int(ex[1], ex[2]);
                        return { q: `${rng.pick(NAMES)} has ${sh} shirts, ${pa} pairs of pants and ${e} ${ex[0]}. An outfit is one shirt, one pair of pants and one of the ${ex[0]}. How many different outfits are possible?`, ans: CA.num(sh * pa * e), sol: R`Each choice can go with every other: \(${sh}\times${pa}\times${e}=${sh * pa * e}\).` };
                    }
                    if (v === 5) {
                        const P = rng.pick([4, 6, 8, 12, 18, 24]), ways = rolls([6, 6]).filter(r => r[0] * r[1] === P);
                        return { q: `A red and a blue number cube are rolled. In how many of the 36 outcomes is the product of the two numbers ${P}?`, ans: CA.num(ways.length), sol: `List them (red, blue): ${ways.map(r => `(${r.join(', ')})`).join(', ')} — ${ways.length} outcomes.` };
                    }
                    if (v === 6) {
                        const n = rng.int(3, 6), k = rng.int(1, n - 1);
                        return { q: `A coin is flipped ${n} times and the sequence of heads and tails is written down. How many of the possible sequences have exactly ${k} head${k === 1 ? '' : 's'}?`, ans: CA.num(CA.nCr(n, k)), sol: R`Choose which ${k} of the ${n} flips are heads; Pascal's row for ${n} coins is ${range(0, n).map(j => CA.nCr(n, j)).join(', ')}, so the answer is ${CA.nCr(n, k)}.` };
                    }
                    if (v === 0) {
                        const n = rng.int(3, 7);
                        return { q: `${rng.pick(NAMES)} flips a coin ${n} times and writes down the sequence of heads and tails (like HTH…). How many different sequences are possible?`, ans: CA.num(2 ** n), sol: R`Each flip has 2 outcomes: \(2^{${n}}=${2 ** n}\).` };
                    }
                    if (v === 1) {
                        const k = rng.int(2, 4), n = rng.pick([4, 6, 6, 8]);
                        return { q: `${k} different-colored ${n === 6 ? 'number cubes (1 to 6)' : `${n}-sided dice`} are rolled together. How many different outcomes are possible (the color of each die matters)?`, ans: CA.num(n ** k), sol: R`Multiply: \(${Array(k).fill(n).join(R`\times`)}=${n ** k}\).` };
                    }
                    if (v === 2) {
                        const s = rng.int(3, 8), c = rng.int(1, 3);
                        return { q: `${rng.pick(NAMES)} flips ${c === 1 ? 'a coin' : `${c} coins`}, rolls a number cube and spins a spinner with ${s} equal sections. How many different outcomes are possible?`, ans: CA.num(2 ** c * 6 * s), sol: R`Multiply: \(${Array(c).fill(2).join(R`\times`)}\times6\times${s}=${2 ** c * 6 * s}\).` };
                    }
                    const s = rng.int(3, 11), ways = rolls([6, 6]).filter(r => sum(r) === s);
                    return { q: `A red and a blue number cube are rolled. In how many of the 36 outcomes is the sum ${s}?`, ans: CA.num(ways.length), sol: `List them (red, blue): ${ways.map(r => `(${r.join(', ')})`).join(', ')} — ${ways.length} outcomes.` };
                },
            },
            {
                id: 'number-cards', name: 'Pick a numbered card', level: 1,
                gen(rng) {
                    for (;;) {
                        const N = rng.pick([10, 12, 15, 20, 24, 25, 30, 40, 50]);
                        const a = rng.int(2, 6), b = rng.int(3, 9), d = rng.int(1, 9), s = rng.int(4, 9);
                        const ev = rng.pick([
                            { t: `a multiple of ${a}`, f: x => x % a === 0 },
                            { t: `a multiple of ${a} or of ${b}`, f: x => x % a === 0 || x % b === 0, ok: a !== b && b % a && a % b },
                            { t: 'a prime number', f: isPrime },
                            { t: 'a perfect square', f: isSq },
                            { t: `a number containing the digit ${d}`, f: x => String(x).includes(String(d)) },
                            { t: `a number whose digits add up to ${s}`, f: x => sum(String(x).split('').map(Number)) === s },
                            { t: `a factor of ${N}`, f: x => N % x === 0 },
                        ]);
                        if (ev.ok === false || ev.ok === 0) continue;
                        const fav = range(1, N).filter(ev.f);
                        if (fav.length < 2 || fav.length === N) continue;
                        return {
                            q: `Cards numbered 1 to ${N} are shuffled and one card is drawn. What is the probability that the card shows ${ev.t}? ${FRAC}`,
                            ans: CA.frac(fav.length, N),
                            sol: R`Favorable cards: ${fav.join(', ')} — ${fav.length} of ${N}. \(P=${pFrac(fav.length, N)}\).`,
                        };
                    }
                },
            },
            {
                id: 'two-dice-sum', name: 'Sum of two dice', level: 2,
                gen(rng) {
                    for (;;) {
                        const n1 = rng.pick([6, 6, 6, 4, 8]), n2 = rng.pick([6, 6, 4, 8]), all = rolls([n1, n2]);
                        const s = rng.int(4, n1 + n2 - 1), k = rng.pick([3, 4, 5]);
                        const ev = rng.pick([
                            { t: `the sum is ${s}`, f: r => sum(r) === s },
                            { t: `the sum is at least ${s}`, f: r => sum(r) >= s },
                            { t: `the sum is less than ${s}`, f: r => sum(r) < s },
                            { t: 'the sum is a prime number', f: r => isPrime(sum(r)) },
                            { t: `the sum is a multiple of ${k}`, f: r => sum(r) % k === 0 },
                            { t: 'the sum is odd', f: r => sum(r) % 2 === 1 },
                        ]);
                        const fav = all.filter(ev.f).length;
                        if (!fav || fav === all.length) continue;
                        const dice = n1 === 6 && n2 === 6 ? 'Two number cubes (1 to 6) are rolled' : n1 === n2 ? `Two ${n1}-sided dice (numbered 1 to ${n1}) are rolled` : `${cap(an(n1))}-sided die (1 to ${n1}) and ${an(n2)}-sided die (1 to ${n2}) are rolled`;
                        return {
                            q: `${dice}. What is the probability that ${ev.t}? ${FRAC}`,
                            ans: CA.frac(fav, all.length),
                            sol: R`There are \(${n1}\times${n2}=${all.length}\) outcomes. Count by the first die (1, 2, …, ${n1}): ` + range(1, n1).map(a => all.filter(r => r[0] === a && ev.f(r)).length).join(' + ') + R` \(=${fav}\). \(P=${pFrac(fav, all.length)}\).`,
                        };
                    }
                },
            },
            {
                id: 'two-dice-compare', name: 'Two players roll', level: 2,
                gen(rng) {
                    for (;;) {
                        const [A, B] = rng.pick(PAIRS), na = rng.pick([6, 6, 4, 8]), nb = rng.pick([6, 6, 4, 8]), all = rolls([na, nb]);
                        const d = rng.int(1, 3), k = rng.int(6, 20);
                        const ev = rng.pick([
                            { t: `${A}'s roll is greater than ${B}'s`, f: ([a, b]) => a > b },
                            { t: `${A}'s roll is less than ${B}'s`, f: ([a, b]) => a < b },
                            { t: `${A} and ${B} roll the same number`, f: ([a, b]) => a === b },
                            { t: `the two rolls differ by exactly ${d}`, f: ([a, b]) => Math.abs(a - b) === d },
                            { t: 'the product of the two rolls is even', f: ([a, b]) => a * b % 2 === 0 },
                            { t: `the product of the two rolls is greater than ${k}`, f: ([a, b]) => a * b > k },
                            { t: `${A}'s roll is at least twice ${B}'s`, f: ([a, b]) => a >= 2 * b },
                        ]);
                        const fav = all.filter(ev.f).length;
                        if (!fav || fav === all.length) continue;
                        if (na === 6 && nb === 6 && /greater than|less than|same number/.test(ev.t) && !/product/.test(ev.t)) continue;   // AVOID: class sample problems
                        const what = na === nb ? `each roll ${na === 6 ? 'a number cube (1 to 6)' : `${an(na)}-sided die (1 to ${na})`} once` : `roll once: ${A} rolls ${an(na)}-sided die (1 to ${na}) and ${B} rolls ${an(nb)}-sided die (1 to ${nb})`;
                        return {
                            q: `${A} and ${B} ${what}. What is the probability that ${ev.t}? ${FRAC}`,
                            ans: CA.frac(fav, all.length),
                            sol: R`There are \(${na}\times${nb}=${all.length}\) equally likely pairs. Count by ${A}'s roll: ` +
                                range(1, na).map(a => all.filter(r => r[0] === a && ev.f(r)).length).join(' + ') + R` \(=${fav}\). \(P=${pFrac(fav, all.length)}\).`,
                        };
                    }
                },
            },
            {
                id: 'coins-heads', name: 'Heads and tails', level: 2,
                gen(rng) {
                    for (;;) {
                        const n = rng.int(2, 6), k = rng.int(1, n - 1), tot = 2 ** n;
                        const outs = rolls(Array(n).fill(2)).map(r => r.filter(x => x === 1).length);   // number of heads
                        const ev = rng.pick([
                            { t: `exactly ${k} head${k === 1 ? '' : 's'}`, f: h => h === k, how: `Pascal's row for ${n} coins gives the number of ways to get ${k}` },
                            { t: `at least ${k} head${k === 1 ? '' : 's'}`, f: h => h >= k, how: R`Add Pascal's numbers for ${k} to ${n} heads: \(${range(k, n).map(j => CA.nCr(n, j)).join('+')}\)` },
                            { t: 'at least one head', f: h => h >= 1, how: R`Every outcome except all tails works: \(${tot}-1\)` },
                            { t: 'all heads or all tails', f: h => h === 0 || h === n, how: 'Only all heads and all tails work' },
                            { t: 'more heads than tails', f: h => 2 * h > n, how: R`Add Pascal's numbers for ${Math.floor(n / 2) + 1} to ${n} heads: \(${range(Math.floor(n / 2) + 1, n).map(j => CA.nCr(n, j)).join('+')}\)` },
                        ]);
                        const fav = outs.filter(ev.f).length;
                        return {
                            q: `${rng.pick(NAMES)} flips a fair coin ${n} times. What is the probability of getting ${ev.t}? ${FRAC}`,
                            ans: CA.frac(fav, tot),
                            sol: R`There are \(2^{${n}}=${tot}\) outcomes. ${ev.how}: ${fav} favorable. \(P=${pFrac(fav, tot)}\).`,
                        };
                    }
                },
            },
            {
                id: 'spinner-two', name: 'Spinners', level: 2,
                gen(rng) {
                    for (;;) {
                        const n = rng.pick([3, 4, 4, 5, 6]);
                        const labels = Array.from({ length: n }, () => rng.int(1, 6));
                        if (new Set(labels).size < 2) continue;
                        const all = rolls([n, n]).map(([i, j]) => [labels[i - 1], labels[j - 1]]);
                        const s = rng.pick(all.map(sum)), k = rng.int(6, 20);
                        const ev = rng.pick([
                            { t: `the sum of the two numbers is ${s}`, f: r => sum(r) === s },
                            { t: 'both spins land on the same number', f: r => r[0] === r[1] },
                            { t: 'the product of the two numbers is even', f: r => r[0] * r[1] % 2 === 0 },
                            { t: 'the sum of the two numbers is odd', f: r => sum(r) % 2 === 1 },
                            { t: `the product of the two numbers is at least ${k}`, f: r => r[0] * r[1] >= k },
                        ]);
                        const fav = all.filter(ev.f).length;
                        if (!fav || fav === all.length) continue;
                        return {
                            q: `The spinner has ${n} equal sections. It is spun twice. What is the probability that ${ev.t}? ${FRAC}`,
                            fig: spinner(labels),
                            ans: CA.frac(fav, n * n),
                            sol: R`Treat the ${n} sections as different (even when two show the same number): \(${n}\times${n}=${n * n}\) outcomes. In ${fav} of them, ${ev.t}. \(P=${pFrac(fav, n * n)}\).`,
                        };
                    }
                },
            },
            {
                id: 'complement', name: 'At least one', level: 2,
                gen(rng) {
                    const v = rng.pick(['event', 'event', 'event', 'coin', 'notsame', 'repeat', 'bag']);
                    if (v === 'event') {
                        // at least one success in k tries with a die of n faces, m of them successes
                        const n = rng.pick([4, 6, 6, 6, 8, 10]), k = n === 10 ? 2 : rng.int(2, 3);
                        const evs = [
                            { t: m => `a ${m}`, test: x => x === n },
                            { t: () => 'an even number', test: x => x % 2 === 0 },
                            { t: () => 'a prime number', test: isPrime },
                            { t: () => 'a 1 or a 2', test: x => x <= 2 },
                            { t: () => `a multiple of 3`, test: x => x % 3 === 0 },
                            { t: () => `greater than ${n - 2}`, test: x => x > n - 2 },
                            { t: () => 'a perfect square', test: isSq },
                        ];
                        const e = rng.pick(evs), good = range(1, n).filter(e.test), m = good.length, tot = n ** k, none = (n - m) ** k;
                        if (m === 0 || m === n) return this.gen(rng);
                        const what = e.t === evs[0].t ? `a ${n}` : e.t();
                        const thing = n === 6 ? 'A number cube (1 to 6)' : `A fair ${n}-sided die (1 to ${n})`;
                        return {
                            q: `${thing} is rolled ${k === 2 ? 'twice' : `${k} times`}. What is the probability that at least one roll is ${what}? ${FRAC}`,
                            ans: CA.frac(tot - none, tot),
                            sol: R`Use the complement. ${cap(what)}: ${good.join(', ')} — ${m} of ${n} faces, so ${n - m} faces miss. No success at all: \(${n - m}^{${k}}=${none}\) of \(${n}^{${k}}=${tot}\) outcomes. \(P=1-\frac{${none}}{${tot}}=${pFrac(tot - none, tot)}\).`,
                        };
                    }
                    if (v === 'coin') {
                        const n = rng.int(3, 7), tot = 2 ** n, side = rng.pick(['head', 'tail']);
                        return {
                            q: `A fair coin is flipped ${n} times. What is the probability of getting at least one ${side}? ${FRAC}`,
                            ans: CA.frac(tot - 1, tot),
                            sol: R`Only one of the \(2^{${n}}=${tot}\) outcomes has no ${side} (all ${side === 'head' ? 'tails' : 'heads'}). \(P=1-\frac{1}{${tot}}=${pFrac(tot - 1, tot)}\).`,
                        };
                    }
                    if (v === 'notsame') {
                        const k = rng.int(2, 3), n = rng.pick([4, 6, 8, 10]), tot = n ** k;
                        return {
                            q: `${k === 2 ? 'Two' : 'Three'} ${n === 6 ? 'number cubes (1 to 6)' : `fair ${n}-sided dice (1 to ${n})`} are rolled. What is the probability that ${k === 2 ? 'the two numbers are different' : 'the numbers are not all the same'}? ${FRAC}`,
                            ans: CA.frac(tot - n, tot),
                            sol: R`Complement: all the same happens in ${n} of the \(${n}^{${k}}=${tot}\) outcomes (all 1s, all 2s, …). \(P=1-\frac{${n}}{${tot}}=${pFrac(tot - n, tot)}\).`,
                        };
                    }
                    if (v === 'repeat') {
                        const n = rng.pick([4, 6, 8, 10]), k = 3, tot = n ** k, diff = n * (n - 1) * (n - 2);
                        return {
                            q: `Three ${n === 6 ? 'number cubes (1 to 6)' : `fair ${n}-sided dice (1 to ${n})`} are rolled. What is the probability that at least two of them show the same number? ${FRAC}`,
                            ans: CA.frac(tot - diff, tot),
                            sol: R`Complement: all three different. First die anything (${n}), second different (${n - 1}), third different from both (${n - 2}): \(${n}\times${n - 1}\times${n - 2}=${diff}\) of \(${tot}\). \(P=1-\frac{${diff}}{${tot}}=${pFrac(tot - diff, tot)}\).`,
                        };
                    }
                    const r = rng.int(1, 5), b = rng.int(2, 7), k = rng.int(2, 3), t = r + b, [c1, c2] = rng.sample(COLORS, 2), tot = t ** k, none = b ** k;
                    return {
                        q: `A bag has ${r} ${c1} and ${b} ${c2} marbles. A marble is drawn, its color is noted, and it is put back. This is done ${k === 2 ? 'twice' : '3 times'} in all. What is the probability that at least one ${c1} marble is drawn? ${FRAC}`,
                        ans: CA.frac(tot - none, tot),
                        sol: R`Complement: every draw is ${c2}. That happens in \(${b}^{${k}}=${none}\) of the \(${t}^{${k}}=${tot}\) equally likely ordered draws. \(P=1-\frac{${none}}{${tot}}=${pFrac(tot - none, tot)}\).`,
                    };
                },
            },
            {
                id: 'make-number', name: 'Number from shuffled cards', level: 2,
                gen(rng) {
                    for (;;) {
                        const k = rng.pick([3, 3, 4]);
                        const digits = rng.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], k);
                        const nums = [...new Set(permsOf(digits).filter(p => p[0] !== 0).map(p => Number(p.join(''))))];
                        const X = rng.pick(nums), e = rng.pick([3, 4, 5, 6]);
                        const ev = rng.pick([
                            { t: 'even', f: x => x % 2 === 0 },
                            { t: 'odd', f: x => x % 2 === 1 },
                            { t: `greater than ${X}`, f: x => x > X },
                            { t: `a multiple of 4`, f: x => x % 4 === 0 },
                            { t: `a multiple of 5`, f: x => x % 5 === 0 },
                            { t: `a multiple of ${e}`, f: x => x % e === 0 },
                        ]);
                        const fav = nums.filter(ev.f);
                        if (!fav.length || fav.length === nums.length) continue;
                        return {
                            q: `The cards ${digits.join(', ')} are arranged in a random order to make a ${k}-digit number` + (digits.includes(0) ? ' (an arrangement starting with 0 is not allowed, and every allowed arrangement is equally likely)' : '') + `. What is the probability that the number is ${ev.t}? ${FRAC}`,
                            ans: CA.frac(fav.length, nums.length),
                            sol: R`There are ${nums.length} possible numbers` + (digits.includes(0) ? ' (0 cannot go first)' : '') + `. ${fav.length <= 8 ? `Favorable: ${fav.join(', ')}` : `${fav.length} of them are ${ev.t}`}. ` + R`\(P=${pFrac(fav.length, nums.length)}\).`,
                        };
                    }
                },
            },
            {
                id: 'bag-replace', name: 'Two draws, with replacement', level: 2,
                gen(rng) {
                    const r = rng.int(1, 7), b = rng.int(1, 7), t = r + b;
                    const [c1, c2] = rng.sample(COLORS, 2);
                    const v = rng.int(0, 2);
                    const [f, what, how] = v === 0 ? [r * r, `both are ${c1}`, R`\(${r}\times${r}=${r * r}\)`]
                        : v === 1 ? [r * r + b * b, 'both are the same color', R`\(${r}\times${r}+${b}\times${b}=${r * r + b * b}\)`]
                            : [2 * r * b, 'one is ' + c1 + ' and one is ' + c2, R`\(${r}\times${b}+${b}\times${r}=${2 * r * b}\)`];
                    return {
                        q: `A bag has ${r} ${c1} and ${b} ${c2} marbles. A marble is drawn, its color is noted, and it is put back. Then a second marble is drawn. What is the probability that ${what}? ${FRAC}`,
                        ans: CA.frac(f, t * t),
                        sol: R`With replacement there are \(${t}\times${t}=${t * t}\) equally likely ordered pairs. Favorable: ${how}. \(P=${pFrac(f, t * t)}\).`,
                    };
                },
            },
            {
                id: 'equal-heads', name: 'Two players flip coins', level: 3,
                gen(rng) {
                    const [A, B] = rng.pick(PAIRS), v = rng.pick(['same', 'more', 'atleast', 'extra', 'diff1', 'mixed', 'mixed']);
                    let na, nb;
                    if (v === 'same') na = nb = rng.pick([2, 4, 5]);          // 1 and 3 flips each are class sample problems
                    else if (v === 'diff1') na = nb = rng.int(2, 5);
                    else if (v === 'extra') { na = rng.int(1, 5); nb = na + 1; }
                    else if (v === 'mixed') { na = rng.int(1, 5); nb = rng.pick([1, 2, 3, 4, 5].filter(x => x !== na)); }
                    else na = nb = rng.int(1, 5);
                    const ev = v === 'mixed' ? rng.pick(['same', 'more', 'less']) : v;
                    const test = { same: (a, b) => a === b, more: (a, b) => a > b, less: (a, b) => b > a, extra: (a, b) => b > a, atleast: (a, b) => a >= b, diff1: (a, b) => Math.abs(a - b) === 1 }[ev];
                    const rowA = range(0, na).map(k => CA.nCr(na, k)), rowB = range(0, nb).map(k => CA.nCr(nb, k));
                    const tot = 2 ** (na + nb), terms = [];
                    for (let a = 0; a <= na; a++) for (let b = 0; b <= nb; b++) if (test(a, b)) terms.push([a, b, rowA[a] * rowB[b]]);
                    const fav = sum(terms.map(t => t[2]));
                    const want = { same: `${A} and ${B} get the same number of heads`, more: `${A} gets more heads than ${B}`, less: `${B} gets more heads than ${A}`, extra: `${B} gets more heads than ${A}`, atleast: `${A} gets at least as many heads as ${B}`, diff1: `their numbers of heads differ by exactly 1` }[ev];
                    const times = n => `${n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`}`;
                    const q = na === nb
                        ? `${A} and ${B} each flip a fair coin ${times(na)}. What is the probability that ${want}? ${FRAC}`
                        : `${A} flips a fair coin ${times(na)} and ${B} flips a fair coin ${times(nb)}. What is the probability that ${want}? ${FRAC}`;
                    const rows = na === nb ? R`Pascal's row for ${na} coin${na === 1 ? '' : 's'}: ${rowA.join(', ')} (ways to get 0, 1, 2, … heads).`
                        : R`Pascal's rows: ${A} (${na} coin${na === 1 ? '' : 's'}) ${rowA.join(', ')}; ${B} (${nb} coin${nb === 1 ? '' : 's'}) ${rowB.join(', ')}.`;
                    const all = R`There are \(2^{${na}}\times2^{${nb}}=${tot}\) equally likely outcomes.`;
                    const sameCnt = na === nb ? sum(rowA.map(x => x * x)) : 0;
                    let how;
                    if (ev === 'extra') {
                        if (fav * 2 !== tot) throw new Error('equal-heads: symmetry check failed');
                        how = `Pair ${A}'s ${na} flip${na === 1 ? '' : 's'} with ${na} of ${B}'s; ${B} has one extra flip. Either ${B} has more heads or more tails than ${A}, never both and never neither — and by symmetry these two are equally likely. So the answer is one half: ${fav} of ${tot}.`;
                    } else if (na === nb && (ev === 'more' || ev === 'atleast')) {
                        const half = (tot - sameCnt) / 2;
                        how = R`Same count: \(${rowA.map(x => `${x}^2`).join('+')}=${sameCnt}\). The other \(${tot}-${sameCnt}=${tot - sameCnt}\) outcomes split evenly by symmetry: ${half} with ${A} ahead.` + (ev === 'atleast' ? R` At least as many: \(${half}+${sameCnt}=${fav}\).` : '');
                    } else {
                        // group by ${A}'s number of heads: ways for ${A} × ways for ${B} that fit
                        const parts = range(0, na).map(x => [rowA[x], terms.filter(t => t[0] === x).map(t => rowB[t[1]])]).filter(([, l]) => l.length);
                        how = R`For each number of heads ${A} can get, multiply ${A}'s ways by ${B}'s ways that fit: \(${parts.map(([w, l]) => R`${w}\times${l.length > 1 ? `(${l.join('+')})` : l[0]}`).join('+')}=${fav}\).`;
                    }
                    return { q, ans: CA.frac(fav, tot), topic: 'eqheads:' + (fav * 2 === tot ? 'half' : ev), sol: `${all} ${rows} ${how} ` + R`\(P=${pFrac(fav, tot)}\).` };
                },
            },
            {
                id: 'three-dice', name: 'Three number cubes', level: 3,
                gen(rng) {
                    for (;;) {
                        const all = rolls([6, 6, 6]), s = rng.int(4, 17), k = rng.int(10, 60);
                        const ev = rng.pick([
                            { t: `the sum is ${s}`, f: r => sum(r) === s },
                            { t: 'all three numbers are different', f: r => new Set(r).size === 3 },
                            { t: 'exactly two of the numbers are the same', f: r => new Set(r).size === 2 },
                            { t: 'the product is even', f: r => prod(r) % 2 === 0 },
                            { t: 'the product is odd', f: r => prod(r) % 2 === 1 },
                            { t: `the sum is at least ${s}`, f: r => sum(r) >= s },
                            { t: 'the numbers are three consecutive numbers (in any order)', f: r => { const q = r.slice().sort((a, b) => a - b); return q[1] === q[0] + 1 && q[2] === q[1] + 1; } },
                            { t: `the product is greater than ${k}`, f: r => prod(r) > k },
                        ]);
                        const fav = all.filter(ev.f).length;
                        if (!fav || fav === 216) continue;
                        const hint = /different/.test(ev.t) ? R`\(6\times5\times4=${fav}\)` : /exactly two/.test(ev.t) ? R`choose the odd one out's position (3), the pair's number (6) and the other number (5): \(3\times6\times5=${fav}\)`
                            : /odd/.test(ev.t) ? R`all three odd: \(3\times3\times3=${fav}\)` : /even/.test(ev.t) ? R`all outcomes minus "all odd": \(216-27=${fav}\)` : /consecutive/.test(ev.t) ? R`4 sets (123, 234, 345, 456), each in \(3\times2\times1=6\) orders: ${fav}` : `count by the first cube (1 to 6): ` + range(1, 6).map(a => all.filter(r => r[0] === a && ev.f(r)).length).join(' + ') + ` = ${fav}`;
                        return {
                            q: `Three number cubes are rolled. What is the probability that ${ev.t}? ${FRAC}`,
                            ans: CA.frac(fav, 216),
                            sol: R`There are \(6\times6\times6=216\) outcomes. Favorable: ${hint}. \(P=${pFrac(fav, 216)}\).`,
                        };
                    }
                },
            },
            {
                id: 'choose-two', name: 'Two different numbers', level: 3,
                gen(rng) {
                    for (;;) {
                        const n = rng.int(5, 12), pairs = [];
                        for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) pairs.push([a, b]);
                        const k = rng.pick([3, 4, 6]), d = rng.int(2, 4), s = rng.int(6, 2 * n - 3);
                        const ev = rng.pick([
                            { t: 'their sum is even', f: ([a, b]) => (a + b) % 2 === 0 },
                            { t: 'their product is even', f: ([a, b]) => a * b % 2 === 0 },
                            { t: `their product is a multiple of ${k}`, f: ([a, b]) => a * b % k === 0 },
                            { t: `they differ by at least ${d}`, f: ([a, b]) => b - a >= d },
                            { t: `their sum is ${s}`, f: ([a, b]) => a + b === s },
                            { t: 'one of them is a multiple of the other', f: ([a, b]) => b % a === 0 },
                        ]);
                        const fav = pairs.filter(ev.f);
                        if (fav.length < 2 || fav.length === pairs.length) continue;
                        return {
                            q: `Two different numbers are chosen at random from the whole numbers 1 to ${n}. What is the probability that ${ev.t}? ${FRAC}`,
                            ans: CA.frac(fav.length, pairs.length),
                            sol: R`There are \(${n}\times${n - 1}\div2=${pairs.length}\) pairs. ` + (fav.length <= 10 ? `Favorable: ${fav.map(p => `{${p.join(', ')}}`).join(', ')} — ${fav.length}.` : `Count by the smaller number (1, 2, …): ` + range(1, n - 1).map(a => fav.filter(p => p[0] === a).length).join(' + ') + ` = ${fav.length}.`) + R` \(P=${pFrac(fav.length, pairs.length)}\).`,
                        };
                    }
                },
            },
            {
                id: 'bag-no-replace', name: 'Two draws, no replacement', level: 3,
                gen(rng) {
                    const k = rng.pick([2, 2, 3]), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(1, 6)), t = sum(cnt);
                    if (t < 4) cnt[0] += 4 - t;
                    const tot = sum(cnt), pairs = tot * (tot - 1);
                    const v = rng.int(0, 2), i = rng.int(0, k - 1);
                    const same = sum(cnt.map(c => c * (c - 1)));
                    let f, what, how;
                    if (v === 0) { f = cnt[i] * (cnt[i] - 1); what = `both are ${cols[i]}`; how = R`\(${cnt[i]}\times${cnt[i] - 1}=${f}\)`; }
                    else if (v === 1) { f = same; what = 'both are the same color'; how = R`\(${cnt.map(c => R`${c}\times${c - 1}`).join('+')}=${f}\)`; }
                    else { f = pairs - same; what = 'they are different colors'; how = R`all pairs minus same-color pairs: \(${pairs}-${same}=${f}\)`; }
                    if (f === 0) return this.gen(rng);
                    const list = cols.map((c, j) => `${cnt[j]} ${c}`).join(', ').replace(/, ([^,]*)$/, ' and $1');
                    const thing = rng.pick(['marbles', 'socks', 'pens', 'counters']);
                    return {
                        q: `A box holds ${list} ${thing}. Two are taken out at random, one after the other, without putting the first back. What is the probability that ${what}? ${FRAC}`,
                        ans: CA.frac(f, pairs),
                        sol: R`Ordered pairs: \(${tot}\times${tot - 1}=${pairs}\). Favorable: ${how}. \(P=${pFrac(f, pairs)}\).`,
                    };
                },
            },
        ],

        assignment: [
            ['one-die', 4], ['bag-one', 4], ['count-outcomes', 3], ['number-cards', 4],
            ['two-dice-sum', 4], ['two-dice-compare', 4], ['coins-heads', 3], ['spinner-two', 3], ['complement', 3], ['make-number', 3], ['bag-replace', 3],
            ['equal-heads', 3], ['three-dice', 3], ['choose-two', 3], ['bag-no-replace', 3],
        ],
    });
})();
