/* Probability · Lesson 4: Independent Events: The AND Rule */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT, FILL, SHADE } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    /** \frac{n}{d}, followed by "= lowest terms" when it simplifies. */
    const fq = (n, d) => (CA.gcd(n, d) > 1 ? `\\frac{${n}}{${d}}=${fr(n, d)}` : fr(n, d));
    const sum = a => a.reduce((x, y) => x + y, 0);
    const prod = a => a.reduce((x, y) => x * y, 1);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
    const cap1 = s => s[0].toUpperCase() + s.slice(1);
    const list = parts => parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
    const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
    const TIMES = ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times', 'seven times', 'eight times'];

    /** "a 8-sided die" → "an 8-sided die". */
    const fixAn = s => s.replace(/\b([Aa]) (8|11|18|80)(?=[-\s×.,?)]|$)/g, (_, a, n) => `${a}n ${n}`);
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        q = fixAn(q); sol = fixAn(sol);
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** Product of fractions [[n,d],…] as [N, D] (not reduced). */
    const mul = fs => [prod(fs.map(f => f[0])), prod(fs.map(f => f[1]))];
    const texF = ([n, d]) => `\\frac{${n}}{${d}}`;
    const decStr = (n, d) => String(CA.round(n / d, 8));

    // ── Figures ──────────────────────────────────────────────────────────
    const FILLS = { red: '#f4a3a3', blue: '#a9c4f5', green: '#a8deb0', yellow: '#f7e48a', purple: '#cdb3ec', orange: '#f8c58f' };
    const LETTER = { red: 'R', blue: 'B', green: 'G', yellow: 'Y', purple: 'P', orange: 'O' };

    function spinBody(labels, cx, cy, r, arrow, tag) {
        const n = labels.length;
        let body = '';
        labels.forEach((lab, i) => {
            const a0 = 90 - (i + 1) * 360 / n, a1 = 90 - i * 360 / n;
            body += F.sector(cx, cy, r, a0, a1, { fill: FILLS[lab] || (i % 2 ? '#e3e9ff' : '#fdf2e9'), stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.66, (a0 + a1) / 2);
            body += F.text(tx, ty + 4.5, LETTER[lab] || String(lab), { size: 12.5, bold: true });
        });
        body += F.circle(cx, cy, r, { fill: 'none', width: 1.6 });
        const [px, py] = F.polar(cx, cy, r * 0.5, arrow);
        body += F.line(cx, cy, px, py, { stroke: ACCENT, width: 2.5 }) + F.dot(cx, cy, { r: 3.5, fill: ACCENT });
        if (tag) body += F.text(cx, cy + r + 15, tag, { size: 11, italic: true });
        return body;
    }
    /** Two spinners side by side, with a color key underneath. */
    function twoSpinners(A, B, a1 = 40, a2 = 220) {
        let body = spinBody(A, 70, 58, 52, a1, 'spinner 1') + spinBody(B, 210, 58, 52, a2, 'spinner 2');
        const cols = [...new Set([...A, ...B])].filter(c => LETTER[c]);
        if (cols.length) body += F.text(140, 148, cols.map(c => `${LETTER[c]} = ${c}`).join('   '), { size: 11 });
        return F.svg(280, cols.length ? 156 : 140, body, { label: 'two spinners' });
    }
    const oneSpinner = (A, a1 = 40) => {
        const cols = [...new Set(A)].filter(c => LETTER[c]);
        let body = spinBody(A, 64, 60, 54, a1);
        cols.forEach((c, i) => { body += F.text(132, 22 + i * 17, `${LETTER[c]} = ${c}`, { anchor: 'start', size: 11.5 }); });
        return F.svg(cols.length ? 210 : 128, 124, body, { label: 'spinner' });
    };

    /** The unit-square area model of P(A and B) = P(A) × P(B). */
    function areaModel(pA, pB, la, lb) {
        const x0 = 76, y0 = 22, W = 200, H = 130;
        let body = F.rect(x0, y0, W, H, { fill: '#ffffff' });
        body += F.rect(x0, y0, W * pA, H, { fill: FILL, width: 0 });
        body += F.rect(x0, y0, W * pA, H * pB, { fill: SHADE, width: 0 });
        body += F.rect(x0, y0, W, H, { fill: 'none' });
        body += F.line(x0 + W * pA, y0, x0 + W * pA, y0 + H, { dash: true, width: 1.2 }) + F.line(x0, y0 + H * pB, x0 + W, y0 + H * pB, { dash: true, width: 1.2 });
        body += F.text(x0 + W * pA / 2, y0 - 6, la, { size: 11.5 }) + F.text(x0 + W * pA + W * (1 - pA) / 2, y0 - 6, 'not', { size: 11 });
        body += F.text(x0 - 6, y0 + H * pB / 2 + 4, lb, { size: 11.5, anchor: 'end' }) + F.text(x0 - 6, y0 + H * pB + H * (1 - pB) / 2 + 4, 'not', { size: 11, anchor: 'end' });
        body += F.text(x0 + W * pA / 2, y0 + H * pB / 2 + 4, 'both', { size: 12, bold: true });
        body += F.text(x0 + W / 2, y0 + H + 16, 'whole square = 1', { size: 11, fill: ACCENT });
        return F.svg(290, 178, body, { label: 'area model' });
    }

    /** A two-stage probability tree. first/second: [[label, probText], [label, probText]]. */
    function probTree(first, second, opt = {}) {
        const x0 = 12, c1 = 92, c2 = 180, gap = opt.gap || 30, top = opt.heads ? 32 : 18;
        const ys = [0, 1, 2, 3].map(i => top + i * gap + (i > 1 ? 10 : 0));
        const ym = [(ys[0] + ys[1]) / 2, (ys[2] + ys[3]) / 2], yr = (ym[0] + ym[1]) / 2;
        let body = F.dot(x0, yr, { r: 3 });
        if (opt.heads) body += F.text(c1, 10, opt.heads[0], { size: 10.5, italic: true }) + F.text(c2, 10, opt.heads[1], { size: 10.5, italic: true });
        first.forEach(([lab, p], i) => {
            body += F.line(x0 + 3, yr, c1 - 16, ym[i] + 0, { width: 1.1 });
            body += F.text(c1, ym[i] + 4, lab, { size: 11.5, bold: true });
            body += F.text((x0 + c1 - 16) / 2 + 2, (yr + ym[i]) / 2 + (i ? 14 : -5), p, { size: 11, fill: ACCENT });
            second.forEach(([lab2, p2], j) => {
                const y = ys[2 * i + j];
                body += F.line(c1 + 18, ym[i], c2 - 16, y, { width: 1.1 });
                body += F.text(c2, y + 4, lab2, { size: 11.5, bold: true });
                body += F.text((c1 + c2) / 2 + 1, (ym[i] + y) / 2 + (j ? 13 : -4), p2, { size: 11, fill: ACCENT });
                if (opt.outcomes) body += F.text(c2 + 24, y + 4, `${lab}, ${lab2}`, { size: 10.5, anchor: 'start', fill: '#4a5568' });
            });
        });
        return F.svg(opt.outcomes ? 296 : 220, ys[3] + 14, body, { label: 'probability tree' });
    }

    // ── Single experiments for the AND rule ──────────────────────────────
    /** Returns { type, setup, ev, n, d } — an experiment and one event, P = n/d. `tag` names a die (red, blue). */
    function experiment(rng, type, tag) {
        if (type === 'coin') {
            const s = rng.pick(['heads', 'tails']);
            return { type, setup: 'a fair coin is tossed', ev: `the coin lands ${s}`, n: 1, d: 2 };
        }
        if (type === 'die') {
            const s = rng.pick([6, 6, 6, 4, 8, 10, 12]), k = rng.int(2, s - 1);
            const e = rng.pick([
                { w: 'an even number', t: x => x % 2 === 0 }, { w: 'an odd number', t: x => x % 2 === 1 },
                { w: `a ${k}`, t: x => x === k }, { w: `a number greater than ${k}`, t: x => x > k },
                { w: `a number less than ${k}`, t: x => x < k }, { w: 'a prime number', t: isPrime },
                { w: 'a multiple of 3', t: x => x % 3 === 0 }, { w: `a ${s}`, t: x => x === s },
            ]);
            const n = range(1, s).filter(e.t).length;
            const nm = tag ? `${tag} die` : 'die';
            return { type, setup: `a fair ${tag ? tag + ' ' : ''}${s === 6 ? 'six' : s}-sided ${tag ? 'die' : 'die'} is rolled`, ev: `the ${nm} shows ${e.w}`, n, d: s, why: `${n} of ${s} faces` };
        }
        if (type === 'spinner') {
            const N = rng.pick([4, 5, 6, 8, 10]), cols = rng.sample(COLORS, 3);
            const cnt = [rng.int(1, N - 2)]; cnt.push(rng.int(1, N - cnt[0] - 1)); cnt.push(N - cnt[0] - cnt[1]);
            const i = rng.int(0, 2);
            return { type, setup: `a spinner with ${N} equal sections (${cnt[0]} ${cols[0]}, ${cnt[1]} ${cols[1]}, ${cnt[2]} ${cols[2]}) is spun`, ev: `the spinner lands on ${cols[i]}`, n: cnt[i], d: N, why: `${cnt[i]} of ${N} sections` };
        }
        if (type === 'card') {
            const e = rng.pick([['a heart', 13], ['an ace', 4], ['a face card', 12], ['a red card', 26], ['a black king', 2], ['a club', 13], ['a number card from 2 to 10', 36], ['a red 7', 2]]);
            return { type, setup: 'a card is drawn from a standard 52-card deck', ev: `the card is ${e[0]}`, n: e[1], d: 52, why: `${e[1]} of 52 cards` };
        }
        const w = rng.pick(['MATH', 'BANANA', 'CHANCE', 'RANDOM', 'DICE', 'SPINNER', 'COINS', 'GUESS']);
        const vow = rng.bool();
        const n = w.split('').filter(c => 'AEIOU'.includes(c) === vow).length;
        return { type: 'tile', setup: `a tile is picked at random from ${w.length} tiles spelling ${w}`, ev: `the tile is a ${vow ? 'vowel' : 'consonant'}`, n, d: w.length, why: `${n} of ${w.length} tiles` };
    }

    CA.register({
        id: 4,

        tutorial: [
            {
                h: 'What does "independent" mean?',
                html: R`
                <p>Toss a coin and roll a die. Does the coin care what the die does? Of course not. Two events are
                   <strong>independent</strong> when the result of one does <em>not change the probability</em> of the other.</p>
                <table>
                    <tr><th>Independent</th><th>Not independent (dependent)</th></tr>
                    <tr><td>a coin toss and a die roll</td><td>drawing two cards <em>without</em> putting the first back</td></tr>
                    <tr><td>two spins of the same spinner</td><td>"it rains today" and "the ground is wet"</td></tr>
                    <tr><td>drawing a marble, <strong>putting it back</strong>, drawing again</td><td>drawing a marble, <strong>keeping it</strong>, drawing again</td></tr>
                    <tr><td>two different people each rolling a die</td><td>"the first die is 6" and "the sum of two dice is 12"</td></tr>
                </table>
                <p>Why is "without putting it back" dependent? A bag has 3 red and 2 blue marbles. If you take out a red one
                   and keep it, only 2 red of 4 remain: the chance of red on the second draw has <em>changed</em> from
                   \(\frac35\) to \(\frac24\). Lesson 7 deals with that. In this lesson every draw is put back (we say
                   <strong>with replacement</strong>), so each draw starts fresh.</p>
                <div class="ca-key"><strong>Key idea.</strong> Independent = no influence. Knowing how the first one turned
                   out tells you nothing new about the second.</div>`,
            },
            {
                h: 'The AND rule',
                html: R`
                <p>For independent events \(A\) and \(B\):</p>
                <div class="ca-formula">\[ P(A \text{ and } B) = P(A)\times P(B) \]</div>
                <p><strong>Why multiply?</strong> Toss a coin and roll a die. In Lesson 3 we listed the \(2\times6=12\) equally
                   likely outcomes. "Heads and a 5 or 6" is H5 and H6: \(\frac{2}{12}=\frac16\). And indeed
                   \(P(H)\times P(5\text{ or }6)=\frac12\times\frac26=\frac{2}{12}\). The counting principle multiplies the
                   <em>favorable</em> outcomes and the <em>total</em> outcomes, which is exactly multiplying the fractions.</p>
                <p>Another way to see it: draw a square of area 1. Mark \(P(A)\) across and \(P(B)\) down. "Both" is the
                   dark rectangle, of area \(P(A)\times P(B)\):</p>
                ${F.row(areaModel(0.5, 1 / 3, 'P(A) = ½', 'P(B) = ⅓'))}
                <p>Half of a third is a sixth: \(\frac12\times\frac13=\frac16\).</p>
                <div class="ca-warn"><strong>Don't add!</strong> "And" with independent events means multiply. The answer
                   should be <em>smaller</em> than each of the separate probabilities — needing two things to happen is
                   harder than needing one.</div>`,
            },
            {
                h: 'Coins, dice, spinners and bags',
                html: R`
                <p>Find each probability on its own first, then multiply.</p>
                <ul>
                    <li><strong>Two dice.</strong> \(P(\text{first is even and second is a }6)=\frac36\times\frac16=\frac{3}{36}=\frac{1}{12}\).</li>
                    <li><strong>Spinner and coin.</strong> A spinner is \(\frac25\) red. \(P(\text{red and tails})=\frac25\times\frac12=\frac15\).</li>
                    <li><strong>Bag with replacement.</strong> 3 red and 5 blue marbles; draw, replace, draw.
                        \(P(\text{red then blue})=\frac38\times\frac58=\frac{15}{64}\).</li>
                    <li><strong>Cards with replacement.</strong> \(P(\text{ace, then a heart})=\frac{4}{52}\times\frac{13}{52}=\frac1{13}\times\frac14=\frac1{52}\).</li>
                </ul>
                <div class="ca-tip"><strong>Simplify first.</strong> Reduce each fraction before you multiply, and cancel across:
                   \(\frac{4}{52}\times\frac{13}{52}\) becomes \(\frac1{13}\times\frac14\) — much smaller numbers.</div>
                <div class="ca-tip">Decimals and percents work too. A bus is late with probability 0.2 and, independently, it
                   rains with probability 0.3: \(P(\text{late and rain})=0.2\times0.3=0.06\), which is 6%.</div>
                <p>The rule extends to three or more independent events: \(P(A\text{ and }B\text{ and }C)=P(A)\times P(B)\times P(C)\).
                   A coin, a die and a 4-color spinner: \(P(H,\;6,\;\text{red})=\frac12\times\frac16\times\frac14=\frac{1}{48}\).</p>`,
            },
            {
                h: 'Tree diagrams with probabilities',
                html: R`
                <p>Write the probability of each branch on the branch. To find the probability of a whole path,
                   <strong>multiply along the path</strong>. Here a player scores a free throw with probability 0.7 and takes two shots:</p>
                ${F.row(probTree([['S', '0.7'], ['M', '0.3']], [['S', '0.7'], ['M', '0.3']], { heads: ['1st shot', '2nd shot'], outcomes: true }))}
                <ul>
                    <li>\(P(S, S)=0.7\times0.7=0.49\)</li>
                    <li>\(P(S, M)=0.7\times0.3=0.21\) and \(P(M, S)=0.3\times0.7=0.21\)</li>
                    <li>\(P(M, M)=0.3\times0.3=0.09\)</li>
                </ul>
                <p>The four paths add up to \(0.49+0.21+0.21+0.09=1\). ✓</p>
                <p>When an event is made of <em>several</em> paths, add the paths: \(P(\text{exactly one score})=0.21+0.21=0.42\).
                   That's fine because different paths can never happen at the same time.</p>
                <div class="ca-key"><strong>Key idea.</strong> Multiply <em>along</em> branches, add <em>between</em> whole paths.
                   The branches leaving any point always add to 1.</div>`,
            },
            {
                h: 'Repeated trials',
                html: R`
                <p>Doing the same independent experiment again and again means multiplying the same probability again and again — a power.</p>
                <ul>
                    <li>Heads on every one of 5 tosses: \(\left(\frac12\right)^5=\frac1{32}\).</li>
                    <li>A 6 on each of 3 rolls: \(\left(\frac16\right)^3=\frac1{216}\).</li>
                    <li>A player who scores 80% of free throws makes 3 in a row with probability \(0.8^3=0.512\), about 51%.</li>
                </ul>
                <table>
                    <tr><th>Tosses</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>10</td></tr>
                    <tr><th>P(all heads)</th><td>\(\frac12\)</td><td>\(\frac14\)</td><td>\(\frac18\)</td><td>\(\frac1{16}\)</td><td>\(\frac1{32}\)</td><td>\(\frac1{1024}\)</td></tr>
                </table>
                <div class="ca-tip">The chances shrink fast. Even a 90% event happens 10 times in a row only about 35% of the time (\(0.9^{10}\approx0.35\)).</div>`,
            },
            {
                h: 'AND with NOT: "neither" and "none"',
                html: R`
                <p>Combine the AND rule with the complement from Lesson 2. Roll a die twice. What is the probability of
                   <em>no</em> six on either roll?</p>
                <div class="ca-formula">\[ P(\text{no 6, no 6}) = \tfrac56\times\tfrac56=\tfrac{25}{36} \]</div>
                <p>Two archers hit the target with probabilities 0.6 and 0.75. The probability that <strong>both miss</strong> is
                   \(0.4\times0.25=0.1\).</p>
                <div class="ca-warn"><strong>"Not both" is not "neither".</strong> "Neither hits" means both miss:
                   \(0.4\times0.25\). "Not both hit" means anything except a double hit: \(1-0.6\times0.75=0.55\). Read carefully!</div>
                <p><strong>A preview.</strong> "At least one six in two rolls" is everything except "no sixes":
                   \(1-\frac{25}{36}=\frac{11}{36}\). Lesson 12 makes this trick a superpower.</p>`,
            },
            {
                h: 'Coins have no memory: the gambler\'s fallacy',
                html: R`
                <p>A fair coin lands heads 6 times in a row. Many people feel tails is now "due". It is not! The coin has no
                   memory; the next toss is independent of the last six, so \(P(\text{heads})\) is still \(\frac12\).</p>
                <p>This mistake is so common it has a name: the <strong>gambler's fallacy</strong>. Casinos love it.</p>
                <ul>
                    <li>Before any tosses, getting 7 heads in a row is unlikely: \(\left(\frac12\right)^7=\frac1{128}\).</li>
                    <li>But <em>after</em> 6 heads have already happened, the seventh is still a fresh 50–50 toss.</li>
                </ul>
                <div class="ca-key"><strong>Every particular sequence is equally likely.</strong> HHHHH and HTHTT both have
                   probability \(\left(\frac12\right)^5=\frac1{32}\). HTHTT only <em>looks</em> more random.</div>
                <div class="ca-warn">The long run evens out only in <em>proportion</em>, over thousands of tosses (Lesson 6) — not by
                   "correcting" the next few tosses.</div>`,
            },
        ],

        summary: [
            { topic: 'Independent', points: [
                'One result does not change the chance of the other.',
                'With replacement → independent. Without replacement → dependent (Lesson 7).',
            ] },
            { topic: 'AND rule', points: [
                R`\(P(A\text{ and }B)=P(A)\times P(B)\) — multiply, never add.`,
                'Works for 3 or more events, and with decimals and percents.',
            ] },
            { topic: 'Trees & repeats', points: [
                'Multiply along a path; add whole paths.',
                R`\(n\) heads in a row: \(\left(\frac12\right)^n\). Branches from a point add to 1.`,
            ] },
            { topic: 'Traps', points: [
                R`"Neither" = both fail = \(P(\text{not }A)\times P(\text{not }B)\); "not both" = \(1-P(A)P(B)\).`,
                'Coins have no memory: after HHHHHH, heads is still ½.',
            ] },
        ],

        examples: [
            {
                title: 'A coin and a die',
                q: R`A fair coin is tossed and a fair die is rolled. What is the probability of heads and a 6?`,
                steps: [
                    R`The coin and the die are independent.`,
                    R`\(P(H)=\frac12\) and \(P(6)=\frac16\).`,
                    R`\(P(H\text{ and }6)=\frac12\times\frac16=\frac1{12}\). (Check: 1 of the 12 outcomes in the coin–die table.)`,
                ],
                answer: R`\(\frac1{12}\)`,
            },
            {
                title: 'Two spinners',
                q: R`Spinner 1 has 5 equal sections, 2 of them red. Spinner 2 has 4 equal sections numbered 1 to 4. Both are spun. What is \(P(\text{red and an even number})\)?`,
                fig: twoSpinners(['red', 'blue', 'red', 'green', 'yellow'], [1, 2, 3, 4]),
                steps: [
                    R`\(P(\text{red})=\frac25\) and \(P(\text{even})=\frac24=\frac12\).`,
                    R`Multiply: \(\frac25\times\frac12=\frac{2}{10}=\frac15\).`,
                ],
                answer: R`\(\frac15\)`,
            },
            {
                title: 'With replacement',
                q: R`A bag has 3 red and 5 blue marbles. A marble is drawn, its color noted, and it is put back. Then a second marble is drawn. Find \(P(\text{red, then blue})\).`,
                steps: [
                    R`Because the marble goes back, the second draw is independent of the first.`,
                    R`\(P(\text{red})=\frac38\), \(P(\text{blue})=\frac58\).`,
                    R`\(P=\frac38\times\frac58=\frac{15}{64}\).`,
                ],
                answer: R`\(\frac{15}{64}\)`,
            },
            {
                title: 'Heads in a row',
                q: R`A fair coin is tossed 4 times. What is the probability that it lands heads every time? And if the first 3 tosses were heads, what is the probability that the 4th is heads?`,
                steps: [
                    R`Before tossing: \(\left(\frac12\right)^4=\frac1{16}\).`,
                    R`After 3 heads, the 4th toss is still independent: \(P(H)=\frac12\). The coin has no memory.`,
                ],
                answer: R`\(\frac1{16}\); then \(\frac12\)`,
            },
            {
                title: 'Exactly one on a tree',
                q: R`A player scores each free throw with probability 0.7, independently. She takes two shots. What is the probability that she scores exactly once?`,
                fig: probTree([['S', '0.7'], ['M', '0.3']], [['S', '0.7'], ['M', '0.3']], { heads: ['1st shot', '2nd shot'], outcomes: true }),
                steps: [
                    R`Two paths give exactly one score: (S, M) and (M, S).`,
                    R`\(P(S,M)=0.7\times0.3=0.21\) and \(P(M,S)=0.3\times0.7=0.21\).`,
                    R`Add the paths: \(0.21+0.21=0.42\).`,
                ],
                answer: R`\(0.42\)`,
            },
            {
                title: 'No sixes',
                q: R`A fair die is rolled three times. What is the probability of no 6 at all? What is the probability of at least one 6?`,
                steps: [
                    R`Each roll: \(P(\text{not }6)=\frac56\).`,
                    R`No 6 in three rolls: \(\frac56\times\frac56\times\frac56=\frac{125}{216}\).`,
                    R`At least one 6 is the complement: \(1-\frac{125}{216}=\frac{91}{216}\).`,
                ],
                answer: R`\(\frac{125}{216}\); \(\frac{91}{216}\)`,
            },
        ],

        practice: [
            {
                id: 'and-basic', name: 'The AND rule: two experiments', level: 1,
                gen(rng) {
                    const types = ['coin', 'die', 'spinner', 'card', 'tile'];
                    let t1 = rng.pick(types), t2 = rng.pick(types);
                    if (t1 === t2 && t1 !== 'die') return this.gen(rng);
                    const tags = t1 === 'die' && t2 === 'die' ? ['red', 'blue'] : [null, null];
                    const e1 = experiment(rng, t1, tags[0]), e2 = experiment(rng, t2, tags[1]);
                    if (e1.n === 0 || e2.n === 0 || e1.n === e1.d || e2.n === e2.d) return this.gen(rng);
                    const [N, D] = mul([[e1.n, e1.d], [e2.n, e2.d]]);
                    return mk(R`${cap1(e1.setup)}, and ${e2.setup}. What is the probability that ${e1.ev} and ${e2.ev}?`, CA.frac(N, D),
                        R`The two are independent. \(${fr(e1.n, e1.d)}\times${fr(e2.n, e2.d)}=${fr(N, D)}\).`,
                        { fs: [[e1.n, e1.d], [e2.n, e2.d]], evs: [e1, e2] });
                },
            },
            {
                id: 'independent-or-not', name: 'Independent or not?', level: 1,
                gen(rng) {
                    const [A, B] = rng.sample(NAMES, 2), r = rng.int(2, 9), b = rng.int(2, 9), s = rng.int(2, 6), k = rng.int(3, 9);
                    const [c1, c2] = rng.sample(COLORS, 2);
                    const IND = [
                        [`A coin is tossed and then a die is rolled. Event 1: the coin shows heads. Event 2: the die shows ${s}.`, 'The coin cannot affect the die.'],
                        [`A bag holds ${r} ${c1} and ${b} ${c2} marbles. A marble is drawn, put back, and a second marble is drawn. Event 1: the first is ${c1}. Event 2: the second is ${c1}.`, 'The first marble is put back, so the bag is the same for the second draw.'],
                        [`A red die and a blue die are rolled. Event 1: the red die is even. Event 2: the blue die shows ${s}.`, 'Two different dice do not affect each other.'],
                        [`A spinner with ${k} equal sections is spun twice. Event 1: the first spin lands on ${c1}. Event 2: the second spin lands on ${c2}.`, 'A spinner has no memory.'],
                        [`A coin is tossed ${k} times. Event 1: the first ${k - 1} tosses are all heads. Event 2: the last toss is heads.`, 'Earlier tosses do not change the next toss.'],
                        [`A card is drawn from a deck, put back, the deck is shuffled, and a second card is drawn. Event 1: the first card is an ace. Event 2: the second card is a ${s}.`, 'The first card is replaced, so the deck is full again.'],
                        [`${A} rolls a die in one city and ${B} tosses a coin in another city. Event 1: ${A} rolls a ${s}. Event 2: ${B} gets tails.`, 'Neither result can influence the other.'],
                        [`A die is rolled ${k} times. Event 1: no 6 appears in the first ${k - 1} rolls. Event 2: the last roll is a 6.`, 'Each roll is a fresh roll; the die has no memory.'],
                    ];
                    const DEP = [
                        [`A bag holds ${r} ${c1} and ${b} ${c2} marbles. A marble is drawn and <em>not</em> put back, then a second marble is drawn. Event 1: the first is ${c1}. Event 2: the second is ${c1}.`, `After a ${c1} marble is removed, fewer ${c1} marbles remain, so the chance changes.`],
                        [`Two cards are drawn from a deck, one after the other, without putting the first back. Event 1: the first card is a king. Event 2: the second card is a king.`, 'If the first is a king, only 3 kings remain among 51 cards.'],
                        [`Two dice are rolled. Event 1: the first die shows ${s}. Event 2: the sum of the two dice is ${s + 6 > 12 ? 12 : s + 6}.`, `If the first die is ${s}, the sum is much more (or less) likely to be ${s + 6 > 12 ? 12 : s + 6} than before.`],
                        [`${k} students' names are in a hat. Two names are drawn, and the first is not put back. Event 1: ${A} is drawn first. Event 2: ${A} is drawn second.`, `If ${A} is drawn first, ${A} cannot be drawn second.`],
                        [`A jar has ${r} chocolate and ${b} oatmeal cookies. ${A} takes one and eats it, then ${B} takes one. Event 1: ${A} gets chocolate. Event 2: ${B} gets chocolate.`, 'The eaten cookie is gone, so the jar has changed.'],
                        [`On a winter day, Event 1: it snows in the morning. Event 2: school opens late.`, 'Snow makes a late opening more likely.'],
                        [`A class of ${10 + k} chooses a captain and then a vice-captain (two different people). Event 1: ${A} is captain. Event 2: ${B} is vice-captain.`, `If ${A} is captain, ${B} is one of ${9 + k} remaining students instead of ${10 + k}.`],
                    ];
                    const ind = rng.bool();
                    const [txt, why] = rng.pick(ind ? IND : DEP);
                    const right = ind ? 'independent' : 'not independent';
                    return mk(R`${txt} Are the two events independent?`, CA.mc(rng, right, ['independent', 'not independent'], { keepOrder: true }),
                        R`${cap1(right)}: ${why}`, { ind });
                },
            },
            {
                id: 'no-memory', name: 'No memory: the next result', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3), name = rng.pick(NAMES), k = rng.int(3, 12);
                    let q, n, d, why;
                    if (kind === 0) {
                        const s = rng.pick(['heads', 'tails']), ask = rng.pick(['heads', 'tails']);
                        q = R`${name} tosses a fair coin and gets ${s} ${k} times in a row. What is the probability that the next toss is ${ask}?`;
                        n = 1; d = 2; why = 'A fair coin has no memory: each toss is independent.';
                    } else if (kind === 1) {
                        const sides = rng.pick([6, 6, 8, 10, 12, 20]), f = rng.int(1, sides);
                        const ev = rng.pick([[`a ${f}`, 1], [`an even number`, Math.floor(sides / 2)], [`a number greater than ${Math.min(f, sides - 1)}`, sides - Math.min(f, sides - 1)]]);
                        q = R`${name} has rolled a fair ${sides}-sided die ${k} times and has not rolled ${ev[0]} once. What is the probability that the next roll is ${ev[0]}?`;
                        n = ev[1]; d = sides; why = `The die has no memory, so the chance is still ${ev[1]} of ${sides}.`;
                    } else if (kind === 2) {
                        const N = rng.pick([4, 5, 6, 8, 10]), c = rng.int(1, N - 1), col = rng.pick(COLORS);
                        q = R`A spinner has ${N} equal sections, and ${c} of them ${c === 1 ? 'is' : 'are'} ${col}. It has landed on ${col} on each of the last ${k} spins. What is the probability that the next spin lands on ${col}?`;
                        n = c; d = N; why = 'The past spins do not change the spinner.';
                    } else {
                        const r = rng.int(1, 9), b = rng.int(1, 9), [c1, c2] = rng.sample(COLORS, 2);
                        q = R`A bag holds ${r} ${c1} and ${b} ${c2} marbles. ${name} draws a marble, notes its color, and puts it back. The last ${k} draws were all ${c2}. What is the probability that the next draw is ${c1}?`;
                        n = r; d = r + b; why = 'The marbles are put back, so the bag is always the same.';
                    }
                    return mk(q, CA.frac(n, d), R`${why} \(P=${fq(n, d)}\).`, { n, d });
                },
            },
            {
                id: 'repeat-basic', name: 'Again and again: powers', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let q, base, k, how;
                    if (kind === 0) { k = rng.int(2, 8); const s = rng.pick(['heads', 'tails']); base = [1, 2]; q = R`A fair coin is tossed ${k} times. What is the probability that it lands ${s} every time?`; how = `each toss has \\(P=\\frac12\\)`; }
                    else if (kind === 1) { k = rng.int(2, 3); const sides = rng.pick([4, 6, 8]), f = rng.int(1, sides); base = [1, sides]; q = R`A fair ${sides}-sided die is rolled ${k} times. What is the probability of rolling a ${f} every time?`; how = `each roll has \\(P=\\frac1{${sides}}\\)`; }
                    else if (kind === 2) { k = rng.int(2, 3); const N = rng.pick([3, 4, 5, 6, 8]), c = rng.int(1, N - 1), col = rng.pick(COLORS); base = [c, N]; q = R`A spinner has ${N} equal sections and ${c} ${c === 1 ? 'is' : 'are'} ${col}. It is spun ${k} times. What is the probability that it lands on ${col} every time?`; how = R`each spin has \(P=${fr(c, N)}\)`; }
                    else { k = rng.int(2, 3); const r = rng.int(1, 6), b = rng.int(1, 8), [c1, c2] = rng.sample(COLORS, 2); base = [r, r + b]; q = R`A bag has ${r} ${c1} and ${b} ${c2} marbles. A marble is drawn and put back, ${k} times in all. What is the probability that all ${k} draws are ${c1}?`; how = R`each draw has \(P=${fr(r, r + b)}\)`; }
                    const [bn, bd] = CA.reduce(...base);
                    const N = bn ** k, D = bd ** k;
                    return mk(q, CA.frac(N, D), R`The trials are independent and ${how}. \(\left(${fr(bn, bd)}\right)^{${k}}=${fr(N, D)}\).`, { base, k });
                },
            },
            {
                id: 'spinners-and', name: 'Two spinners', level: 2,
                gen(rng) {
                    const n1 = rng.pick([3, 4, 5, 6, 8]), n2 = rng.pick([3, 4, 5, 6]);
                    const cols = rng.sample(COLORS, 3);
                    const A = Array.from({ length: n1 }, () => rng.pick(cols));
                    const numbers = rng.bool(0.4);
                    const B = numbers ? range(1, n2) : Array.from({ length: n2 }, () => rng.pick(cols));
                    const x = rng.pick(A);
                    let y, yw, cnt2;
                    if (numbers) {
                        const e = rng.pick([['an even number', v => v % 2 === 0], ['an odd number', v => v % 2 === 1], ['a 1', v => v === 1], [`a number greater than 2`, v => v > 2]]);
                        yw = e[0]; cnt2 = B.filter(e[1]).length;
                    } else { y = rng.pick(B); yw = y; cnt2 = B.filter(v => v === y).length; }
                    const askNot = rng.bool(0.25);
                    const cnt1 = A.filter(v => v === x).length, c1 = askNot ? n1 - cnt1 : cnt1;
                    if (cnt2 === 0 || c1 === 0 || cnt2 === n2 || c1 === n1 || new Set(A).size < 2 || new Set(B).size < 2) return this.gen(rng);
                    const [N, D] = mul([[c1, n1], [cnt2, n2]]);
                    return mk(R`Both spinners have equal sections and are spun once. What is the probability that spinner 1 ${askNot ? '<em>does not</em> land' : 'lands'} on ${x} and spinner 2 lands on ${yw}?`,
                        CA.frac(N, D), R`\(P_1=${fq(c1, n1)}\), \(P_2=${fq(cnt2, n2)}\). Independent, so multiply: \(${fr(c1, n1)}\times${fr(cnt2, n2)}=${fr(N, D)}\).`,
                        { A, B, x, yw, askNot }, twoSpinners(A, B, rng.int(0, 359), rng.int(0, 359)));
                },
            },
            {
                id: 'bag-replace', name: 'Bags with replacement', level: 2,
                gen(rng) {
                    const three = rng.bool(0.4), cols = rng.sample(COLORS, three ? 3 : 2), cnt = cols.map(() => rng.int(1, 9)), T = sum(cnt);
                    const name = rng.pick(NAMES), item = rng.pick([['marble', 'bag'], ['counter', 'bag'], ['bead', 'box'], ['ball', 'basket'], ['card', 'hat']]);
                    const kind = rng.int(0, 3);
                    let seq, words;
                    if (kind === 0) { const [i, j] = rng.sample(range(0, cols.length - 1), 2); seq = [[cnt[i], T], [cnt[j], T]]; words = `${cols[i]} first and ${cols[j]} second`; }
                    else if (kind === 1) { const i = rng.int(0, cols.length - 1); seq = [[cnt[i], T], [cnt[i], T]]; words = `${cols[i]} both times`; }
                    else if (kind === 2) { const i = rng.int(0, cols.length - 1); seq = [[cnt[i], T], [T - cnt[i], T]]; words = `${cols[i]} first and <em>not</em> ${cols[i]} second`; }
                    else { const i = rng.int(0, cols.length - 1); seq = [[cnt[i], T], [cnt[i], T], [cnt[i], T]]; words = `${cols[i]} on all three draws`; }
                    if (seq.some(f => f[0] === 0)) return this.gen(rng);
                    const draws = seq.length;
                    const [N, D] = mul(seq);
                    const content = list(cols.map((c, i) => `${cnt[i]} ${c}`));
                    return mk(R`A ${item[1]} holds ${content} ${item[0]}s. ${name} draws one ${item[0]}, notes its color and puts it back, ${draws === 2 ? 'then draws again' : 'three times in all'}. What is the probability of ${words}?`,
                        CA.frac(N, D), R`With replacement, the draws are independent: \(${seq.map(texF).join(R`\times`)}=${fq(N, D)}\).`,
                        { seq });
                },
            },
            {
                id: 'everyday-and', name: 'Everyday events in decimals and percents', level: 2,
                gen(rng) {
                    const name = rng.pick(NAMES);
                    const ctx = rng.pick([
                        ['the school bus is late', 'it rains', 'the bus is on time', 'it does not rain'],
                        [`${name}'s phone battery dies before dinner`, `${name}'s team wins its game`, 'the battery lasts', 'the team does not win'],
                        ['a randomly chosen seed from packet A sprouts', 'a randomly chosen seed from packet B sprouts', 'the seed from A does not sprout', 'the seed from B does not sprout'],
                        [`${name} scores a penalty`, `the goalkeeper of the other team saves a penalty in another match`, `${name} misses`, 'the other goalkeeper does not save it'],
                        ['the morning train is late', 'the evening train is late', 'the morning train is on time', 'the evening train is on time'],
                        ['a light bulb from factory A is faulty', 'a light bulb from factory B is faulty', 'the bulb from A works', 'the bulb from B works'],
                    ]);
                    const form = rng.pick(['dec', 'pct']);
                    const a = form === 'dec' ? rng.int(1, 9) * 10 : rng.int(1, 19) * 5, b = form === 'dec' ? rng.pick([rng.int(1, 9) * 10, rng.int(1, 19) * 5]) : rng.int(1, 19) * 5;
                    const kind = rng.int(0, 2);
                    const shw = x => (form === 'dec' ? m(decStr(x, 100)) : `${x}%`);
                    let pa, pb, words;
                    if (kind === 0) { pa = a; pb = b; words = `${ctx[0]} and ${ctx[1]}`; }
                    else if (kind === 1) { pa = a; pb = 100 - b; words = `${ctx[0]} and ${ctx[3]}`; }
                    else { pa = 100 - a; pb = 100 - b; words = `${ctx[2]} and ${ctx[3]}`; }
                    const prodH = pa * pb; // in units of 1/10000
                    const ans = form === 'dec' ? CA.num(CA.round(prodH / 10000, 8)) : CA.num(CA.round(prodH / 100, 6), '%');
                    const res = form === 'dec' ? decStr(prodH, 10000) : `${CA.round(prodH / 100, 6)}\\%`;
                    return mk(R`The probability that ${ctx[0]} is ${shw(a)}. The probability that ${ctx[1]} is ${shw(b)}. These events are independent. What is the probability that ${words}? Give ${form === 'dec' ? 'a decimal' : 'a percent'}.`,
                        ans, R`\(${decStr(pa, 100)}\times${decStr(pb, 100)}=${decStr(prodH, 10000)}\)${form === 'pct' ? R`, which is \(${res}\)` : ''}.${kind ? ' (Use 1 − P for each "not".)' : ''}`,
                        { pa, pb, a, b, kind, form });
                },
            },
            {
                id: 'neither', name: 'Neither, none, no sixes', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3), [A, B] = rng.sample(NAMES, 2);
                    let q, fs;
                    if (kind === 0) { const s = rng.pick([4, 6, 8]), k = rng.int(2, 3), f = rng.int(1, s); fs = Array(k).fill([s - 1, s]); q = R`A fair ${s}-sided die is rolled ${k} times. What is the probability that it never shows a ${f}?`; }
                    else if (kind === 1) { const N = rng.pick([4, 5, 6, 8]), c = rng.int(1, N - 1), col = rng.pick(COLORS), k = rng.int(2, 3); fs = Array(k).fill([N - c, N]); q = R`A spinner has ${N} equal sections, ${c} of them ${col}. It is spun ${k} times. What is the probability that it never lands on ${col}?`; }
                    else if (kind === 2) {
                        let p1, p2; do { p1 = [rng.int(1, 9), rng.int(2, 10)]; p2 = [rng.int(1, 9), rng.int(2, 10)]; } while (p1[0] >= p1[1] || p2[0] >= p2[1]);
                        p1 = CA.reduce(...p1); p2 = CA.reduce(...p2);
                        fs = [[p1[1] - p1[0], p1[1]], [p2[1] - p2[0], p2[1]]];
                        q = R`${A} hits a target with probability \(${fr(...p1)}\) and ${B} hits it with probability \(${fr(...p2)}\), independently. Each takes one shot. What is the probability that <em>neither</em> hits the target?`;
                    } else { const k = rng.int(2, 4), sides = rng.pick([6, 8]), ev = rng.pick(['an odd number', 'an even number']); fs = Array(k).fill([sides / 2, sides]); q = R`A fair ${sides}-sided die is rolled ${k} times. What is the probability that it never shows ${ev}?`; }
                    const [N, D] = mul(fs);
                    return mk(q, CA.frac(N, D), R`Each trial "fails" with probability \(${fr(...fs[0])}\)${kind === 2 ? R` and \(${fr(...fs[1])}\)` : ''}. Multiply: \(${fs.map(f => fr(...f)).join(R`\times`)}=${fr(N, D)}\).`, { fs });
                },
            },
            {
                id: 'tree-branches', name: 'Probability trees', level: 2,
                gen(rng) {
                    const name = rng.pick(NAMES), useDec = rng.bool();
                    const ctx = rng.pick([
                        { two: false, heads: ['1st shot', '2nd shot'], s: 'S', f: 'M', intro: p => `${name} scores a free throw with probability ${p}, independently each time, and takes two shots.`, succ: 'scores', fail: 'misses' },
                        { two: false, heads: ['1st toss', '2nd toss'], s: 'H', f: 'T', intro: p => `A bent coin lands heads with probability ${p}. It is tossed twice.`, succ: 'lands heads', fail: 'lands tails' },
                        { two: true, heads: ['Saturday', 'Sunday'], s: 'R', f: 'D', intro: (p, q) => `The chance of rain is ${p} on Saturday and ${q} on Sunday, independently. (R = rain, D = dry.)`, succ: 'rains', fail: 'is dry' },
                        { two: true, heads: ['bus', 'train'], s: 'L', f: 'O', intro: (p, q) => `${name}'s bus is late with probability ${p}, and the train is late with probability ${q}, independently. (L = late, O = on time.)`, succ: 'is late', fail: 'is on time' },
                    ]);
                    let p, q2;
                    if (useDec) { p = [rng.int(1, 9), 10]; q2 = ctx.two ? [rng.int(1, 9), 10] : p; }
                    else { const d = rng.int(3, 6), d2 = rng.int(3, 6); p = [rng.int(1, d - 1), d]; q2 = ctx.two ? [rng.int(1, d2 - 1), d2] : p; }
                    const lab = f => (useDec ? decStr(...f) : `${CA.reduce(...f).join('/')}`);
                    const tex = f => (useDec ? decStr(...f) : fr(...f));
                    const pc = [p[1] - p[0], p[1]], qc = [q2[1] - q2[0], q2[1]];
                    const fig = probTree([[ctx.s, lab(p)], [ctx.f, lab(pc)]], [[ctx.s, lab(q2)], [ctx.f, lab(qc)]], { heads: ctx.heads, outcomes: true });
                    const kind = rng.int(0, 3);
                    const paths = { SS: [p, q2], SF: [p, qc], FS: [pc, q2], FF: [pc, qc] };
                    const use = [['SS'], ['FF'], ['SF'], ['SF', 'FS']][kind];
                    const WORDS = {
                        S: ['both shots score', 'both shots miss', 'the first shot scores and the second misses', 'exactly one of the two shots scores'],
                        H: ['it lands heads both times', 'it lands tails both times', 'heads on the first toss and tails on the second', 'exactly one of the two tosses is heads'],
                        R: ['it rains on both days', 'both days are dry', 'it rains on Saturday but Sunday is dry', 'it rains on exactly one of the two days'],
                        L: ['both are late', 'both are on time', 'the bus is late but the train is on time', 'exactly one of them is late'],
                    };
                    const words = WORDS[ctx.s][kind];
                    const pathVals = use.map(k2 => mul(paths[k2]));
                    const Dm = prod([p[1], q2[1]]), Nm = sum(pathVals.map(([n, d]) => n * Dm / d));
                    const ans = useDec ? CA.num(CA.round(Nm / Dm, 8)) : CA.frac(Nm, Dm);
                    const steps = use.map((k2, i) => R`${paths[k2].map(tex).join(R`\times`)}=${useDec ? decStr(...pathVals[i]) : fr(...pathVals[i])}`);
                    const intro = ctx.two ? ctx.intro(useDec ? m(decStr(...p)) : m(fr(...p)), useDec ? m(decStr(...q2)) : m(fr(...q2))) : ctx.intro(useDec ? m(decStr(...p)) : m(fr(...p)));
                    return mk(R`${intro} Use the tree to find the probability that ${words}.${useDec ? ' Give a decimal.' : ''}`, ans,
                        R`${use.length > 1 ? 'Two paths: ' : 'Multiply along the path: '}\(${steps.join(R`\quad`)}\)${use.length > 1 ? R`. Add: \(${useDec ? decStr(Nm, Dm) : fr(Nm, Dm)}\)` : ''}.`,
                        { p, q: q2, use }, fig);
                },
            },
            {
                id: 'three-events', name: 'Three at once', level: 2,
                gen(rng) {
                    const types = rng.sample(['coin', 'die', 'spinner', 'card', 'tile'], 3);
                    const es = types.map(t => experiment(rng, t));
                    if (es.some(e => e.n === 0 || e.n === e.d)) return this.gen(rng);
                    const fs = es.map(e => CA.reduce(e.n, e.d)), [N, D] = mul(fs);
                    const setups = es.map(e => e.setup);
                    return mk(R`${cap1(setups[0])}, ${setups[1]}, and ${setups[2]}. What is the probability that ${es[0].ev}, ${es[1].ev} and ${es[2].ev}?`,
                        CA.frac(N, D), R`All three are independent: \(${fs.map(f => fr(...f)).join(R`\times`)}=${fr(N, D)}\).`, { fs });
                },
            },
            {
                id: 'repeat-decimal', name: 'Streaks with decimals and percents', level: 2,
                gen(rng) {
                    const name = rng.pick(NAMES);
                    const ctx = rng.pick([
                        [`${name} makes a free throw`, k => `${name} takes ${k} shots.`, `${name} makes all of them`, `${name} misses all of them`],
                        ['a seed from this packet sprouts', k => `${cap1(NUMW[k])} seeds are planted.`, 'all of them sprout', 'none of them sprout'],
                        [`${name}'s alarm goes off on time on a school day`, k => `Think about the next ${k} school days.`, 'the alarm works on every one of them', 'the alarm fails on every one of them'],
                        ['the ferry leaves on time on any given day', k => `Think about the next ${k} days.`, 'it leaves on time every day', 'it is late every day'],
                        ['an archer hits the bullseye', k => `The archer shoots ${k} arrows.`, 'every arrow hits the bullseye', 'every arrow misses the bullseye'],
                    ]);
                    const form = rng.pick(['dec', 'pct']);
                    let pH, k;
                    if (form === 'dec') { pH = rng.int(1, 9) * 10; k = rng.int(2, 3); }
                    else if (rng.bool()) { pH = rng.int(1, 9) * 10; k = rng.int(2, 4); }
                    else { pH = rng.int(1, 19) * 5; k = 2; }
                    const fail = rng.bool(0.35), base = fail ? 100 - pH : pH;
                    const val = base ** k / 100 ** k; // exact up to float
                    const ans = form === 'dec' ? CA.num(CA.round(val, 8)) : CA.num(CA.round(val * 100, 6), '%');
                    const show = form === 'dec' ? m(decStr(pH, 100)) : `${pH}%`;
                    return mk(R`The probability that ${ctx[0]} is ${show}, independently each time. ${ctx[1](k)} What is the probability that ${fail ? ctx[3] : ctx[2]}? Give ${form === 'dec' ? 'a decimal' : 'a percent'}.`,
                        ans, R`${fail ? R`Each failure has probability \(1-${decStr(pH, 100)}=${decStr(base, 100)}\). ` : ''}\(${decStr(base, 100)}^{${k}}=${String(CA.round(val, 8))}\)${form === 'pct' ? R`, which is \(${CA.round(val * 100, 6)}\%\)` : ''}.`,
                        { pH, k, fail, form });
                },
            },
            {
                id: 'at-least-one', name: 'At least one (use the complement)', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3), name = rng.pick(NAMES);
                    let q, f, k, ansF, sol;
                    if (kind === 0) { k = rng.int(2, 7); f = [1, 2]; q = R`A fair coin is tossed ${k} times. What is the probability of getting at least one head?`; }
                    else if (kind === 1) { k = rng.int(2, 3); const s = rng.pick([4, 6, 8]), v = rng.int(1, s); f = [s - 1, s]; q = R`A fair ${s}-sided die is rolled ${k} times. What is the probability of rolling at least one ${v}?`; }
                    else if (kind === 2) { k = rng.int(2, 3); const N = rng.pick([3, 4, 5, 6]), c = rng.int(1, N - 1), col = rng.pick(COLORS); f = [N - c, N]; q = R`A spinner has ${N} equal sections, ${c} of them ${col}. It is spun ${k} times. What is the probability that it lands on ${col} at least once?`; }
                    else {
                        k = rng.int(2, 3); const pH = rng.int(1, 9) * 10; f = [100 - pH, 100];
                        const fail = (100 - pH) ** k / 100 ** k;
                        q = R`${name} hits a target with probability ${m(decStr(pH, 100))} on each shot, independently. ${name} takes ${k} shots. What is the probability that ${name} hits the target at least once? Give a decimal.`;
                        return mk(q, CA.num(CA.round(1 - fail, 8)), R`The only way to fail is to miss every shot: \(${decStr(100 - pH, 100)}^{${k}}=${CA.round(fail, 8)}\). So \(P(\text{at least one hit})=1-${CA.round(fail, 8)}=${CA.round(1 - fail, 8)}\).`, { f, k, dec: true });
                    }
                    const [rn, rd] = CA.reduce(...f), N = rn ** k, D = rd ** k;
                    ansF = [D - N, D];
                    sol = R`"At least one" is the complement of "none". \(P(\text{none})=\left(${fr(rn, rd)}\right)^{${k}}=${fr(N, D)}\), so \(P=1-${fr(N, D)}=${fr(...ansF)}\).`;
                    return mk(q, CA.frac(...ansF), sol, { f, k });
                },
            },
            {
                id: 'exactly-one', name: 'Exactly one: add the paths', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3), [A, B] = rng.sample(NAMES, 2);
                    if (kind === 0) {
                        let p1, p2; do { p1 = [rng.int(1, 5), rng.int(2, 6)]; p2 = [rng.int(1, 5), rng.int(2, 6)]; } while (p1[0] >= p1[1] || p2[0] >= p2[1]);
                        p1 = CA.reduce(...p1); p2 = CA.reduce(...p2);
                        const c1 = [p1[1] - p1[0], p1[1]], c2 = [p2[1] - p2[0], p2[1]];
                        const D = p1[1] * p2[1], N = p1[0] * c2[0] + c1[0] * p2[0];
                        return mk(R`${A} solves a puzzle with probability \(${fr(...p1)}\) and ${B} solves it with probability \(${fr(...p2)}\), working independently. What is the probability that exactly one of them solves it?`,
                            CA.frac(N, D), R`${A} only: \(${fr(...p1)}\times${fr(...c2)}=\frac{${p1[0] * c2[0]}}{${D}}\). ${B} only: \(${fr(...c1)}\times${fr(...p2)}=\frac{${c1[0] * p2[0]}}{${D}}\). Add: \(${fq(N, D)}\).`, { kind, p1, p2 });
                    }
                    if (kind === 1) {
                        const a = rng.int(1, 9), b = rng.int(1, 9), T = a + b, [c1, c2] = rng.sample(COLORS, 2);
                        const N = 2 * a * b, D = T * T;
                        return mk(R`A bag holds ${a} ${c1} and ${b} ${c2} marbles. A marble is drawn, put back, and a second is drawn. What is the probability of getting one marble of each color?`,
                            CA.frac(N, D), R`Two orders: ${c1} then ${c2}, \(\frac{${a}}{${T}}\times\frac{${b}}{${T}}=\frac{${a * b}}{${D}}\), and ${c2} then ${c1}, also \(\frac{${a * b}}{${D}}\). Add: \(${fq(N, D)}\).`, { kind, a, b });
                    }
                    if (kind === 2) {
                        const n = rng.int(2, 4), s = rng.pick([6, 8]), v = rng.int(1, s);
                        const N = n * (s - 1) ** (n - 1), D = s ** n;
                        return mk(R`A fair ${s}-sided die is rolled ${n} times. What is the probability of getting exactly one ${v}?`,
                            CA.frac(N, D), R`The single ${v} can be on any of the ${n} rolls. Each such path has probability \(\frac1{${s}}\times\left(\frac{${s - 1}}{${s}}\right)^{${n - 1}}=\frac{${(s - 1) ** (n - 1)}}{${D}}\). ${n} paths: \(${fq(N, D)}\).`, { kind, n, s });
                    }
                    const pH = rng.int(1, 9) * 10, qH = rng.int(1, 9) * 10;
                    const val = (pH * (100 - qH) + (100 - pH) * qH) / 10000;
                    return mk(R`The probability that ${A}'s train is late is ${m(decStr(pH, 100))}, and the probability that ${B}'s bus is late is ${m(decStr(qH, 100))}, independently. What is the probability that exactly one of them is late? Give a decimal.`,
                        CA.num(CA.round(val, 8)), R`Train late, bus on time: \(${decStr(pH, 100)}\times${decStr(100 - qH, 100)}=${decStr(pH * (100 - qH), 10000)}\). Train on time, bus late: \(${decStr(100 - pH, 100)}\times${decStr(qH, 100)}=${decStr((100 - pH) * qH, 10000)}\). Add: \(${CA.round(val, 8)}\).`, { kind, pH, qH });
                },
            },
            {
                id: 'work-backwards', name: 'Work backwards', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 4), name = rng.pick(NAMES);
                    if (kind === 0) {
                        let a, b; do { b = rng.int(2, 10); a = rng.int(1, b - 1); } while (CA.gcd(a, b) !== 1);
                        const col = rng.pick(COLORS);
                        return mk(R`A spinner is spun twice. The probability that it lands on ${col} both times is \(${fr(a * a, b * b)}\). What fraction of the spinner is ${col}?`,
                            CA.frac(a, b), R`If \(P(\text{${col}})=p\), then \(p\times p=${fr(a * a, b * b)}\). Since \(${a}\times${a}=${a * a}\) and \(${b}\times${b}=${b * b}\), \(p=${fr(a, b)}\).`, { kind, a, b });
                    }
                    if (kind === 1) {
                        const n = rng.int(3, 10), s = rng.pick(['heads', 'tails']);
                        return mk(R`A fair coin is tossed several times. The probability that every toss is ${s} is \(\frac{1}{${2 ** n}}\). How many times is the coin tossed?`,
                            CA.num(n), R`Each toss multiplies by \(\frac12\): \(2^{${n}}=${2 ** n}\), so ${n} tosses.`, { kind, n });
                    }
                    if (kind === 2) {
                        const T = rng.pick([8, 10, 12, 15, 16, 20, 24, 30, 36, 40]), r = rng.int(1, T - 1), col = rng.pick(COLORS);
                        const [N, D] = CA.reduce(r * r, T * T);
                        return mk(R`A bag holds ${T} marbles. A marble is drawn and put back, then another is drawn. The probability that both are ${col} is \(${fr(N, D)}\). How many ${col} marbles are in the bag?`,
                            CA.num(r), R`\(P(\text{${col}})^2=${fr(N, D)}\), so \(P(\text{${col}})=${fr(r, T)}\) (because \(${fr(r, T)}\times${fr(r, T)}=${fr(N, D)}\)). That is \(${fr(r, T)}\times${T}=${r}\) marbles.`, { kind, T, r });
                    }
                    if (kind === 3) {
                        let pa, pb; do { pa = [rng.int(1, 7), rng.int(2, 8)]; pb = [rng.int(1, 7), rng.int(2, 8)]; } while (pa[0] >= pa[1] || pb[0] >= pb[1]);
                        pa = CA.reduce(...pa); pb = CA.reduce(...pb);
                        const both = CA.reduce(pa[0] * pb[0], pa[1] * pb[1]);
                        const [e1, e2] = rng.pick([['the red light is on', 'the green light is on'], [`${name} wins the first game`, `${name} wins the second game`], ['the first machine works', 'the second machine works']]);
                        return mk(R`Two events are independent. The probability that ${e1} is \(${fr(...pa)}\), and the probability that both ${e1} and ${e2} is \(${fr(...both)}\). What is the probability that ${e2}?`,
                            CA.frac(...pb), R`\(P(A)\times P(B)=P(\text{both})\), so \(P(B)=${fr(...both)}\div${fr(...pa)}=${fr(...both)}\times${fr(pa[1], pa[0])}=${fr(...pb)}\).`, { kind, pa, pb });
                    }
                    const s = rng.pick([4, 6, 8]), n = rng.int(2, s === 4 ? 5 : s === 6 ? 4 : 3), v = rng.int(1, s);
                    return mk(R`A fair ${s}-sided die is rolled several times. The probability that it shows ${v} on every roll is \(\frac{1}{${s ** n}}\). How many times is it rolled?`,
                        CA.num(n), R`Each roll multiplies by \(\frac1{${s}}\): \(${s}^{${n}}=${s ** n}\), so ${n} rolls.`, { kind, s, n });
                },
            },
        ],

        assignment: [
            ['and-basic', 4], ['independent-or-not', 3], ['no-memory', 4], ['repeat-basic', 4],
            ['spinners-and', 4], ['bag-replace', 4], ['everyday-and', 3], ['neither', 3], ['tree-branches', 3], ['three-events', 3], ['repeat-decimal', 3],
            ['at-least-one', 4], ['exactly-one', 4], ['work-backwards', 4],
        ],
    });
})();
