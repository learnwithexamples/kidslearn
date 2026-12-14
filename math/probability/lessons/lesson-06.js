/* Probability · Lesson 6: Experiments, Simulations & Predictions */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT, DARK } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    /** \frac{k}{n}, followed by the lowest-terms form when that is different. */
    const pf = (k, n) => (CA.gcd(k, n) === 1 ? R`\frac{${k}}{${n}}` : R`\frac{${k}}{${n}}=${fr(k, n)}`);
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
    const cap = s => s[0].toUpperCase() + s.slice(1);
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

    // ── A results table that prints well (inline styles: the assignment sheet has no table CSS) ──
    const TS = 'border-collapse:collapse;margin:6px 0;font-size:0.92em;line-height:1.3';
    const CS = 'border:1px solid #888;padding:2px 7px;text-align:center';
    const HS = CS + ';background:#f0f0f0;font-weight:bold';
    /** Rows of cells; the first cell of each row is a header. */
    function table(rows) {
        return `<table style="${TS}">` + rows.map(r => '<tr>' + r.map((c, i) => `<td style="${i === 0 ? HS : CS}">${c}</td>`).join('') + '</tr>').join('') + '</table>';
    }
    /** Column-style table: a header row, then data rows. */
    function ctable(head, rows) {
        return `<table style="${TS}"><tr>${head.map(h => `<td style="${HS}">${h}</td>`).join('')}</tr>` +
            rows.map(r => '<tr>' + r.map(c => `<td style="${CS}">${c}</td>`).join('') + '</tr>').join('') + '</table>';
    }
    /** Random digits shown in blocks of `g`. */
    const digitBlock = (digits, g = 5) => {
        const parts = []; for (let i = 0; i < digits.length; i += g) parts.push(digits.slice(i, i + g).join(''));
        return `<p style="font-family:'Courier New',monospace;font-size:1.05em;letter-spacing:1px;word-spacing:6px;margin:6px 0">${parts.join(' ')}</p>`;
    };
    /** Split `total` into `k` counts near `total/k` (each within ±spread of it). */
    function nearEven(rng, total, k, spread) {
        const e = total / k;
        for (;;) {
            const c = range(1, k - 1).map(() => Math.round(e + rng.int(-spread, spread)));
            const last = total - sum(c);
            if (Math.abs(last - e) <= spread && c.every(x => x > 0)) return [...c, last];
        }
    }
    /** Random counts summing to `total`, each at least `lo`. */
    function randomSplit(rng, total, k, lo = 1) {
        for (;;) {
            const c = range(1, k - 1).map(() => rng.int(lo, Math.floor(total / (k - 1))));
            const last = total - sum(c);
            if (last >= lo) return rng.shuffle([...c, last]);
        }
    }

    // ── Figures ──────────────────────────────────────────────────────────
    const FILLS = { red: '#f4a3a3', blue: '#a9c4f5', green: '#a8deb0', yellow: '#f7e48a', purple: '#cdb3ec', orange: '#f8c58f' };
    const LETTER = { red: 'R', blue: 'B', green: 'G', yellow: 'Y', purple: 'P', orange: 'O' };
    /** A spinner with equal sections, labels clockwise from the top. */
    function spinner(labels, opt = {}) {
        const n = labels.length, cx = 70, cy = 70, r = 58;
        let body = '';
        labels.forEach((lab, i) => {
            const a0 = 90 - (i + 1) * 360 / n, a1 = 90 - i * 360 / n;
            body += F.sector(cx, cy, r, a0, a1, { fill: FILLS[lab] || '#f3f5ff', stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.66, (a0 + a1) / 2);
            body += F.text(tx, ty + 4, String(LETTER[lab] || lab), { size: 12, bold: true });
        });
        body += F.circle(cx, cy, r, { stroke: INK, width: 1.6 });
        const [px, py] = F.polar(cx, cy, r * 0.5, opt.arrow == null ? 62 : opt.arrow);
        body += F.line(cx, cy, px, py, { stroke: ACCENT, width: 2.5 }) + F.dot(cx, cy, { r: 4, fill: ACCENT });
        const key = [...new Set(labels)].filter(l => LETTER[l]);
        key.forEach((l, i) => { body += F.text(152, 22 + i * 17, `${LETTER[l]} = ${l}`, { size: 12, anchor: 'start' }); });
        return F.svg(key.length ? 230 : 140, 140, body, { label: 'spinner' });
    }
    /** Running proportion of heads in 200 simulated flips: it wobbles, then settles near ½. */
    function lawFigure() {
        const rng = CA.rng(1914), N = 200, x0 = 42, x1 = 290, y0 = 150, y1 = 18;
        const X = i => x0 + (x1 - x0) * i / N, Y = v => y0 - (y0 - y1) * v;
        let h = 0; const pts = [];
        for (let i = 1; i <= N; i++) { h += rng.bool() ? 1 : 0; pts.push([X(i), Y(h / i)]); }
        let b = F.line(x0, y0, x1, y0, { width: 1.2 }) + F.line(x0, y0, x0, y1, { width: 1.2 });
        b += F.line(x0, Y(0.5), x1, Y(0.5), { stroke: ACCENT, dash: true, width: 1.2 });
        [0, 0.5, 1].forEach(v => { b += F.text(x0 - 6, Y(v) + 4, String(v), { size: 11, anchor: 'end' }); });
        [0, 50, 100, 150, 200].forEach(v => { b += F.line(X(v), y0, X(v), y0 + 4, { width: 1 }) + F.text(X(v), y0 + 16, String(v), { size: 10 }); });
        b += F.poly(pts, { open: true, stroke: DARK, width: 1.6 });
        b += F.text((x0 + x1) / 2, y0 + 30, 'number of flips', { size: 11 });
        b += F.text(x1, Y(0.5) + 14, 'theoretical ½', { size: 10, anchor: 'end', fill: ACCENT });
        b += F.text(x0 + 4, y1 - 4, 'fraction of flips that were heads', { size: 10, anchor: 'start' });
        return F.svg(300, 188, b, { label: 'relative frequency settling down' });
    }

    // Experiments with several outcomes, for tables of results.
    const EXPERIMENTS = [
        { what: 'A spinner is spun', times: n => `A spinner is spun ${n} times`, unit: 'spins', head: 'Color', outs: () => ['red', 'blue', 'green', 'yellow'] },
        { what: 'A six-sided die is rolled', times: n => `A six-sided die is rolled ${n} times`, unit: 'rolls', head: 'Number', outs: () => ['1', '2', '3', '4', '5', '6'] },
        { what: 'Marbles are drawn from a bag one at a time and put back each time', times: n => `A marble is drawn from a bag and put back, ${n} times in all`, unit: 'draws', head: 'Color', outs: () => ['red', 'blue', 'green'] },
        { what: 'A paper cup is tossed', times: n => `A paper cup is tossed ${n} times`, unit: 'tosses', head: 'Lands', outs: () => ['upright', 'upside down', 'on its side'] },
        { what: 'The colors of cars passing a school are recorded', times: n => `The colors of ${n} cars passing a school are recorded`, unit: 'cars', head: 'Color', outs: () => ['white', 'black', 'silver', 'red', 'blue'] },
        { what: 'A thumbtack is dropped', times: n => `A thumbtack is dropped ${n} times`, unit: 'drops', head: 'Lands', outs: () => ['point up', 'point down'] },
        { what: 'A water bottle is flipped', times: n => `A water bottle is flipped ${n} times`, unit: 'flips', head: 'Lands', outs: () => ['standing', 'falls over'] },
        { what: 'Students arriving at school are asked how they came', times: n => `${n} students arriving at school are asked how they came`, unit: 'students', head: 'Way', outs: () => ['walk', 'bus', 'car', 'bike'] },
    ];

    CA.register({
        id: 6,

        tutorial: [
            {
                h: 'Two kinds of probability',
                html: R`
                <p>So far we have <em>worked out</em> probabilities by counting equally likely outcomes. A fair die has 6 faces,
                   so \(P(6)=\frac16\). This is <strong>theoretical probability</strong>: what <em>should</em> happen, worked
                   out by reasoning.</p>
                <p>But what is the probability that a thumbtack lands point up? Or that a basketball player makes a free
                   throw? There are no "equally likely outcomes" to count. Instead we <strong>do an experiment</strong> and
                   look at what actually happened. This is <strong>experimental probability</strong>, also called
                   <strong>relative frequency</strong>:</p>
                <div class="ca-formula">\[ \text{experimental probability} = \frac{\text{number of times the event happened}}{\text{number of trials}} \]</div>
                <p>Each repeat of the experiment is called a <strong>trial</strong>. If a thumbtack is dropped 50 times and
                   lands point up 32 times, the experimental probability of point up is \(\frac{32}{50}=\frac{16}{25}=0.64\).</p>
                <table>
                    <tr><th></th><th>Theoretical</th><th>Experimental</th></tr>
                    <tr><td>Comes from</td><td>reasoning about equally likely outcomes</td><td>results of real trials</td></tr>
                    <tr><td>Formula</td><td>\(\frac{\text{favorable outcomes}}{\text{all outcomes}}\)</td><td>\(\frac{\text{times it happened}}{\text{trials}}\)</td></tr>
                    <tr><td>Changes?</td><td>no — it is fixed</td><td>yes — every new experiment gives a slightly different answer</td></tr>
                </table>`,
            },
            {
                h: 'Relative frequency from a table',
                html: R`
                <p>Results are usually collected in a <strong>frequency table</strong>. A spinner was spun 80 times:</p>
                ${table([['Color', 'red', 'blue', 'green', 'yellow'], ['Frequency', 26, 18, 21, 15]])}
                <ul>
                    <li>Number of trials: \(26+18+21+15=80\). Always add the row to find it!</li>
                    <li>\(P(\text{red})\approx\frac{26}{80}=\frac{13}{40}\), &nbsp; \(P(\text{yellow})\approx\frac{15}{80}=\frac{3}{16}\).</li>
                    <li>\(P(\text{blue or green})\approx\frac{18+21}{80}=\frac{39}{80}\).</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Just like theoretical probabilities, the relative frequencies of
                   all the outcomes add up to 1: \(\frac{26+18+21+15}{80}=1\). If a table of relative frequencies has a gap,
                   the missing value is 1 minus the others.</div>
                <div class="ca-warn">The denominator is the <strong>number of trials</strong>, not the number of different
                   outcomes. Red came up 26 times in 80 spins, so it is \(\frac{26}{80}\), not \(\frac{26}{4}\) or \(\frac14\).</div>`,
            },
            {
                h: 'Expected counts: probability × trials',
                html: R`
                <p>If you know (or estimate) a probability, you can predict how often an event should happen:</p>
                <div class="ca-formula">\[ \text{expected number} = P(\text{event}) \times \text{number of trials} \]</div>
                <ul>
                    <li>A fair die is rolled 300 times. Expected number of 6s: \(\frac16\times300=50\).</li>
                    <li>Two coins are tossed 200 times. \(P(\text{two heads})=\frac14\), so expect \(\frac14\times200=50\) times.</li>
                    <li>A player made 18 of her last 24 free throws. In her next 40 shots, she can expect to make about
                        \(\frac{18}{24}\times40=30\).</li>
                </ul>
                <div class="ca-warn"><strong>Expected does not mean guaranteed.</strong> Roll a die 300 times and you will
                   probably <em>not</em> get exactly 50 sixes — maybe 46, maybe 55. The expected number is the best single
                   prediction, the value results cluster around.</div>`,
            },
            {
                h: 'The law of large numbers',
                html: R`
                <p>Flip a coin 10 times and you might easily get 7 heads (70%). Flip it 1000 times and getting 700 heads
                   would be astonishing — you will almost surely be close to 500. The graph tracks the fraction of heads
                   as one coin is flipped again and again:</p>
                ${F.row(lawFigure())}
                <p>At first the line jumps around wildly. As the number of flips grows it settles down, closer and closer
                   to the theoretical \(\frac12\).</p>
                <div class="ca-key"><strong>Law of large numbers.</strong> The more trials you do, the closer the experimental
                   probability tends to get to the true probability. So an experiment with more trials gives a more reliable
                   estimate.</div>
                <div class="ca-warn"><strong>The coin has no memory.</strong> After 5 heads in a row, the chance of heads on
                   the next flip is still \(\frac12\). Tails is not "due". The law of large numbers works because the early
                   streaks get <em>swamped</em> by the huge number of later flips — not because the coin corrects itself.
                   Believing otherwise is called the <em>gambler's fallacy</em>.</div>`,
            },
            {
                h: 'Is it fair?',
                html: R`
                <p>To test a die, roll it many times and compare each count with its expected count.</p>
                ${ctable(['Number', '1', '2', '3', '4', '5', '6'], [['Expected', 100, 100, 100, 100, 100, 100], ['Die A', 96, 108, 93, 104, 99, 100], ['Die B', 71, 83, 90, 88, 85, 183]])}
                <p>Both dice were rolled 600 times, so each number is expected \(\frac16\times600=100\) times.</p>
                <ul>
                    <li><strong>Die A</strong> is never far from 100. Small wobbles like these are normal: <strong>probably fair</strong>.</li>
                    <li><strong>Die B</strong> rolled 183 sixes — almost double the expected 100. Over 600 rolls that is far
                        too many to be luck: <strong>probably biased toward 6</strong>.</li>
                </ul>
                <div class="ca-tip"><strong>How many trials?</strong> With only 12 rolls, getting four 6s instead of the
                   expected two means very little. You need lots of trials before you can call a die unfair. And even then
                   you can only say "probably" — experiments give evidence, not proof.</div>`,
            },
            {
                h: 'Making the best estimate',
                html: R`
                <p>Four groups each spun the same spinner and counted how often it landed on blue:</p>
                ${ctable(['Group', 'Spins', 'Blue'], [['A', 20, 9], ['B', 50, 16], ['C', 100, 31], ['D', 30, 10]])}
                <p>Group A's estimate is \(\frac{9}{20}=0.45\), group C's is \(\frac{31}{100}=0.31\). Which is best? By the law of
                   large numbers, the more spins the better — and the <em>best</em> estimate uses <strong>all</strong> the data:</p>
                <p>\(\frac{9+16+31+10}{20+50+100+30}=\frac{66}{200}=0.33\).</p>
                <div class="ca-warn">Do not average the four fractions \(0.45, 0.32, 0.31, 0.33\)! That gives group A's 20
                   spins the same weight as group C's 100 spins. Add the successes and add the trials instead.</div>`,
            },
            {
                h: 'Simulations with random digits',
                html: R`
                <p>A <strong>simulation</strong> uses something random and easy — coins, dice, or random digits — to imitate
                   a real situation that is hard to repeat. Each random digit 0–9 is equally likely, so each has probability
                   \(\frac{1}{10}\).</p>
                <p><strong>Example.</strong> The chance of rain on any day is 30%. Let the digits <strong>0, 1, 2</strong>
                   mean "rain" (3 digits out of 10 = 30%) and 3–9 mean "dry". Each digit simulates one day:</p>
                ${digitBlock('83021 47719 20563 98104'.replace(/ /g, '').split(''))}
                <p>The digits 0, 1, 2 appear 8 times in these 20 digits, so the simulation estimates
                   \(P(\text{rain})\approx\frac{8}{20}=\frac25\). That is not exactly 30% — a short simulation, like any
                   small experiment, gives only a rough estimate.</p>
                <p><strong>Groups of digits.</strong> To simulate a <em>weekend</em> (2 days), read the digits in pairs:
                   83, 02, 14, 77, 19, 20, 56, 39, 81, 04. A weekend with at least one rainy day has at least one 0, 1 or 2 in
                   its pair: 02, 14, 19, 20, 81, 04 — that's 6 of the 10 weekends, so \(P(\text{rain at least once})\approx\frac{6}{10}\).</p>
                <div class="ca-warn">Use exactly the right number of digits. For 30%, use 3 digits (e.g. 0–2), not 0–3,
                   which is 4 digits = 40%. "0 to 3" contains four digits!</div>`,
            },
            {
                h: 'Estimating what you cannot count',
                html: R`
                <p>How many fish live in a lake? You can't count them — but you can use proportions.</p>
                <p><strong>Capture–recapture.</strong> Catch 40 fish, tag them, and release them. Later, catch 50 fish: 8 of
                   them carry tags. If the second catch is typical of the lake, then the tagged fraction in the catch matches
                   the tagged fraction in the lake:</p>
                <div class="ca-formula">\[ \frac{8}{50}=\frac{40}{N} \quad\Longrightarrow\quad N=\frac{40\times50}{8}=250 \text{ fish} \]</div>
                <p><strong>Bags.</strong> A bag holds 30 marbles of unknown colors. You draw a marble, note its color,
                   <em>put it back</em>, and repeat 60 times. Red appears 18 times, so about \(\frac{18}{60}=\frac{3}{10}\) of
                   the marbles are red: \(\frac{3}{10}\times30=9\) red marbles (approximately).</p>
                <div class="ca-tip">These are <strong>estimates</strong>, not exact answers. Scientists use exactly this method
                   to estimate animal populations.</div>`,
            },
        ],

        summary: [
            { topic: 'Two kinds', points: [
                'Theoretical: count equally likely outcomes.',
                R`Experimental (relative frequency) \(=\frac{\text{times it happened}}{\text{trials}}\).`,
            ] },
            { topic: 'Predicting', points: [
                R`Expected number \(=P\times\text{trials}\) — a prediction, not a promise.`,
                'Best estimate: add all successes, add all trials.',
            ] },
            { topic: 'Large numbers', points: [
                'More trials → experimental probability closer to the true one.',
                'Coins and dice have no memory: tails is never "due".',
                'Fair? Compare counts with expected counts, over many trials.',
            ] },
            { topic: 'Simulating & estimating', points: [
                'Random digits: give the event the right share of the 10 digits.',
                R`Capture–recapture: \(\frac{\text{tagged in sample}}{\text{sample}}=\frac{\text{tagged}}{\text{total}}\).`,
            ] },
        ],

        examples: [
            {
                title: 'Relative frequency from a table',
                q: R`A paper cup was tossed and the way it landed was recorded. Find the experimental probability that it lands on its side.`,
                fig: table([['Lands', 'upright', 'upside down', 'on its side'], ['Frequency', 14, 23, 43]]),
                steps: [
                    R`Number of trials: \(14+23+43=80\).`,
                    R`On its side: 43 times.`,
                    R`\(P(\text{side})\approx\frac{43}{80}\).`,
                ],
                answer: R`\(\frac{43}{80}\)`,
            },
            {
                title: 'Expected count',
                q: R`Two fair dice are rolled 180 times. How many times would you expect a sum of 7?`,
                steps: [
                    R`Out of 36 equally likely outcomes, 6 give a sum of 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). So \(P(7)=\frac{6}{36}=\frac16\).`,
                    R`Expected number \(=\frac16\times180=30\).`,
                ],
                answer: '30 times',
            },
            {
                title: 'Predicting from experimental data',
                q: R`A water bottle was flipped 40 times and landed standing up 14 times. If it is flipped 300 more times, about how many times should it land standing up?`,
                steps: [
                    R`Experimental probability: \(\frac{14}{40}=\frac{7}{20}\).`,
                    R`Expected: \(\frac{7}{20}\times300=105\).`,
                ],
                answer: 'about 105 times',
            },
            {
                title: 'Is the spinner fair?',
                q: R`A spinner with four equal sections (red, blue, green, yellow) was spun 400 times: red 162, blue 79, green 83, yellow 76. What is the best conclusion?`,
                steps: [
                    R`If fair, each color is expected \(\frac14\times400=100\) times.`,
                    R`Blue, green and yellow are a little under 100, but red is 162 — 62 more than expected.`,
                    R`With 400 spins, a difference that large is very unlikely to be luck. The spinner is probably biased toward red.`,
                ],
                answer: 'Probably biased toward red',
            },
            {
                title: 'A simulation with random digits',
                q: R`A basketball player makes 60% of her free throws. To simulate shots, the digits 0–5 mean "make" and 6–9 mean "miss". Use the 20 digits below (one digit per shot) to estimate the probability that she makes a shot.`,
                fig: digitBlock('73950 21648 80357 19462'.replace(/ /g, '').split('')),
                steps: [
                    R`0–5 is six digits out of ten, which matches 60%.`,
                    R`Count the digits 0–5: 3, 5, 0, 2, 1, 4, 0, 3, 5, 1, 4, 2 — 12 of the 20.`,
                    R`Estimate: \(\frac{12}{20}=\frac35\). (Close to the true 0.6 — but a different set of digits could give a different estimate.)`,
                ],
                answer: R`\(\frac35\)`,
            },
            {
                title: 'Capture–recapture',
                q: R`Rangers tag 60 rabbits and release them. A month later they catch 45 rabbits, and 9 of them are tagged. Estimate the number of rabbits in the area.`,
                steps: [
                    R`In the sample, \(\frac{9}{45}=\frac15\) of the rabbits are tagged.`,
                    R`Assume \(\frac15\) of all the rabbits are tagged: \(\frac{60}{N}=\frac15\).`,
                    R`\(N=60\times5=300\) rabbits.`,
                ],
                answer: 'about 300 rabbits',
            },
        ],

        practice: [
            {
                id: 'rel-freq', name: 'Relative frequency from a table', level: 1,
                gen(rng) {
                    const ex = rng.pick(EXPERIMENTS), outs = ex.outs(), n = rng.pick([20, 25, 40, 50, 60, 80, 100, 120, 200]);
                    if (n < outs.length * 4) return this.gen(rng);
                    const cnt = randomSplit(rng, n, outs.length, 2);
                    const mode = rng.int(0, 2);
                    let i = rng.int(0, outs.length - 1), j = (i + 1 + rng.int(0, outs.length - 2)) % outs.length;
                    let w, k;
                    if (mode === 0 || outs.length < 3) { w = `“${outs[i]}”`; k = cnt[i]; }
                    else if (mode === 1) { w = `“${outs[i]}” or “${outs[j]}”`; k = cnt[i] + cnt[j]; }
                    else { w = `<em>not</em> “${outs[i]}”`; k = n - cnt[i]; }
                    return mk(R`${ex.what}. The table shows the results. What is the experimental probability of ${w}?` + table([[ex.head, ...outs], ['Frequency', ...cnt]]),
                        CA.frac(k, n),
                        R`Trials: \(${cnt.join('+')}=${n}\). Favorable: ${k}. Experimental probability \(=${pf(k, n)}\).`,
                        { cnt, outs, mode: mode === 0 || outs.length < 3 ? 0 : mode, i, j });
                },
            },
            {
                id: 'expected-count', name: 'Expected count = P × trials', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let q, n, d, trials, how;
                    if (kind === 0) {
                        const ev = rng.pick([['an even number', x => x % 2 === 0], ['a prime number', isPrime], ['a multiple of 3', x => x % 3 === 0], ['a number greater than 4', x => x > 4], ['a 6', x => x === 6], ['a number less than 3', x => x < 3]]);
                        n = range(1, 6).filter(ev[1]).length; d = 6; trials = 6 * rng.int(5, 50);
                        q = R`A fair six-sided die is rolled ${trials} times. How many times would you expect to roll ${ev[0]}?`; how = R`${n} of the 6 faces work`;
                    } else if (kind === 1) {
                        const t = rng.pick([['two heads', 1, 4], ['exactly one head', 2, 4], ['two tails', 1, 4]]);
                        [n, d] = [t[1], t[2]]; trials = 4 * rng.int(10, 60);
                        q = R`Two fair coins are tossed together ${trials} times. How many times would you expect ${t[0]}?`; how = R`the outcomes are HH, HT, TH, TT`;
                    } else if (kind === 2) {
                        const sec = rng.pick([5, 6, 8, 10, 12]), c = rng.int(1, sec - 1), col = rng.pick(COLORS);
                        n = c; d = sec; trials = sec * rng.int(5, 30);
                        q = R`A spinner has ${sec} equal sections, and ${c} of them are ${col}. It is spun ${trials} times. How many times would you expect it to land on ${col}?`; how = R`${c} of ${sec} sections`;
                    } else if (kind === 3) {
                        const [c1, c2] = rng.sample(COLORS, 2), a = rng.int(1, 9), b = rng.int(1, 9);
                        const [rn, rd] = CA.reduce(a, a + b);
                        n = a; d = a + b; trials = rd * rng.int(4, 30);
                        q = R`A bag has ${a} ${c1} and ${b} ${c2} counters. A counter is drawn and put back, ${trials} times. How many ${c1} counters would you expect to draw?`; how = R`${a} of ${a + b} counters`;
                        void rn;
                    } else if (kind === 4) {
                        const t = rng.pick([['a sum of 7', 6], ['a double', 6], ['a sum of 10 or more', 6], ['a sum of 2', 1], ['a sum of 6', 5], ['a sum of 4', 3]]);
                        n = t[1]; d = 36; trials = 36 / CA.gcd(n, 36) * rng.int(4, 30);
                        q = R`Two fair dice are rolled ${trials} times. How many times would you expect ${t[0]}?`; how = R`${n} of the 36 outcomes work`;
                    } else {
                        const t = rng.pick([['a heart', 13], ['an ace', 4], ['a face card', 12], ['a red card', 26], ['a black king', 2]]);
                        n = t[1]; d = 52; trials = 52 / CA.gcd(n, 52) * rng.int(5, 40);
                        q = R`A card is drawn from a full 52-card deck and put back, ${trials} times. How many times would you expect to draw ${t[0]}?`; how = R`${n} of the 52 cards work`;
                    }
                    const e = n * trials / d;
                    return mk(q, CA.num(e), R`\(P=${fr(n, d)}\) (${how}). Expected \(=${fr(n, d)}\times${trials}=${e}\).`, { kind, n, d, trials, q });
                },
            },
            {
                id: 'concepts', name: 'Ideas: experiments and chance', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const k = rng.int(3, 9), side = rng.pick(['heads', 'tails']), other = side === 'heads' ? 'tails' : 'heads';
                        const correct = R`\(\frac12\)`;
                        const ans = CA.mc(rng, correct, [`less than \\(\\frac12\\), because ${other} is “due”`, `more than \\(\\frac12\\), because ${side} is on a streak`, R`\(${fr(1, 2 ** (k + 1))}\)`]);
                        return mk(R`A fair coin has just landed ${side} ${k} times in a row. What is the probability that it lands ${side} on the next flip?`, ans,
                            R`The coin has no memory: each flip is \(\frac12\) whatever happened before. (\(${fr(1, 2 ** (k + 1))}\) is the chance of ${k + 1} ${side} in a row <em>before</em> any flips.)`, { kind });
                    }
                    if (kind === 1) {
                        const names = rng.sample(NAMES, 4), trials = rng.sample([10, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 250, 300, 500], 4);
                        const best = names[trials.indexOf(Math.max(...trials))];
                        const what = rng.pick(['how often a thumbtack lands point up', 'the probability that a paper cup lands upright', 'how often a bottle flip lands standing', 'the chance that a toast lands butter-side down']);
                        const tbl = ctable(['Student', 'Trials'], names.map((x, i) => [x, trials[i]]));
                        const ans = CA.mc(rng, best, names.filter(x => x !== best), {});
                        return mk(R`Four students each did an experiment to estimate ${what}. Whose estimate is likely to be the most reliable?` + tbl, ans,
                            R`By the law of large numbers, more trials usually give an estimate closer to the true probability: ${best} did the most (${Math.max(...trials)}).`, { kind, trials, names, best });
                    }
                    if (kind === 2) {
                        const N = rng.pick([30, 40, 50, 60, 80, 100, 120]); let k;
                        do { k = rng.int(3, Math.floor(N / 3)); } while (k * 6 === N);
                        const opts = [R`\(${fr(k, N)}\)`, R`\(\frac16\)`, R`\(${fr(N - k, N)}\)`, R`\(${fr(1, k)}\)`];
                        if (new Set(opts).size < 4) return this.gen(rng);
                        const ans = CA.mc(rng, opts[0], opts.slice(1));
                        return mk(R`A die is rolled ${N} times and lands on 6 exactly ${k} times. What is the <em>experimental</em> probability of rolling a 6?`, ans,
                            R`Experimental probability \(=\frac{\text{times}}{\text{trials}}=${pf(k, N)}\). (\(\frac16\) is the theoretical probability.)`, { kind, N, k });
                    }
                    const ns = rng.sample([10, 20, 50, 100, 200, 500, 1000, 2000, 5000], 3).sort((a, b) => a - b);
                    const thing = rng.pick([['a fair coin is flipped', 'heads', '\\frac12'], ['a fair die is rolled', 'sixes', '\\frac16'], ['a spinner with 4 equal colors is spun', 'reds', '\\frac14']]);
                    const correct = `${ns[2]} times`;
                    const ans = CA.mc(rng, correct, [`${ns[0]} times`, `${ns[1]} times`, 'It makes no difference']);
                    return mk(R`Suppose ${thing[0]} several times and you work out the fraction of ${thing[1]}. With which number of trials is that fraction most likely to be very close to \(${thing[2]}\)?`, ans,
                        R`The law of large numbers: the more trials, the closer the relative frequency tends to be to the theoretical probability \(${thing[2]}\).`, { kind, ns });
                },
            },
            {
                id: 'missing-value', name: 'Fill the gap in a frequency table', level: 1,
                gen(rng) {
                    const ex = rng.pick(EXPERIMENTS.filter(e => e.outs().length >= 3)), outs = ex.outs();
                    const kind = rng.int(0, 1);
                    if (kind === 0) {
                        // Relative frequencies as decimals; one missing.
                        const parts = randomSplit(rng, 20, outs.length, 1).map(x => x * 5); // percents, multiples of 5
                        const miss = rng.int(0, outs.length - 1);
                        const row = parts.map((p, i) => (i === miss ? '?' : String(p / 100)));
                        return mk(R`${ex.what}. The table shows the relative frequency of each result. What is the missing relative frequency? Give a decimal.` + table([[ex.head, ...outs], ['Relative frequency', ...row]]),
                            CA.num(parts[miss] / 100),
                            R`Relative frequencies add to 1: \(1-(${parts.filter((_, i) => i !== miss).map(p => p / 100).join('+')})=${parts[miss] / 100}\).`,
                            { known: parts.filter((_, i) => i !== miss).map(p => p / 100) });
                    }
                    const n = rng.pick([30, 40, 50, 60, 80, 100, 120, 150]);
                    const cnt = randomSplit(rng, n, outs.length, 2), miss = rng.int(0, outs.length - 1);
                    const row = cnt.map((c, i) => (i === miss ? '?' : c));
                    return mk(R`${ex.times(n)}, but one count in the table was smudged. What is the experimental probability of “${outs[miss]}”?` + table([[ex.head, ...outs], ['Frequency', ...row]]),
                        CA.frac(cnt[miss], n),
                        R`Missing count: \(${n}-${sum(cnt) - cnt[miss]}=${cnt[miss]}\). So \(P\approx${pf(cnt[miss], n)}\).`,
                        { n, known: cnt.filter((_, i) => i !== miss) });
                },
            },
            {
                id: 'predict', name: 'Predict from experimental results', level: 2,
                gen(rng) {
                    const ex = rng.pick(EXPERIMENTS), outs = ex.outs();
                    const n = rng.pick([20, 25, 30, 40, 50, 60, 80, 100]);
                    if (n < outs.length * 4) return this.gen(rng);
                    const cnt = randomSplit(rng, n, outs.length, 2), i = rng.int(0, outs.length - 1);
                    const [a, b] = CA.reduce(cnt[i], n);
                    const M = b * rng.int(2, Math.max(3, Math.floor(1200 / b))) ;
                    if (M <= n || M > 3000) return this.gen(rng);
                    const e = a * M / b;
                    return mk(R`${ex.times(n)}, with the results shown. Based on this, about how many times would you expect “${outs[i]}” ${ex.unit === 'cars' || ex.unit === 'students' ? 'among' : 'in'} ${M} ${ex.unit}?` + table([[ex.head, ...outs], ['Frequency', ...cnt]]),
                        CA.num(e),
                        R`Experimental probability: \(${pf(cnt[i], n)}\). Expected: \(${fr(cnt[i], n)}\times${M}=${e}\).`,
                        { cnt, i, M });
                },
            },
            {
                id: 'vs-expected', name: 'Compare with the expected count', level: 2,
                gen(rng) {
                    const die = rng.bool();
                    let outs, probs, labels, fig = null, n, what;
                    if (die) {
                        outs = ['1', '2', '3', '4', '5', '6']; probs = outs.map(() => [1, 6]); n = 6 * rng.int(5, 40); what = `A die is rolled ${n} times.`;
                    } else {
                        const sec = rng.pick([4, 5, 6, 8]), cols = rng.sample(COLORS, 3);
                        labels = range(1, sec).map(() => rng.pick(cols));
                        outs = cols.filter(c => labels.includes(c));
                        if (outs.length < 2) return this.gen(rng);
                        probs = outs.map(c => [labels.filter(l => l === c).length, sec]);
                        n = sec * rng.int(5, 30); what = `The spinner is spun ${n} times.`;
                        fig = spinner(labels, { arrow: rng.int(0, 359) });
                    }
                    const exp = probs.map(([a, b]) => a * n / b);
                    let cnt;
                    for (;;) {
                        cnt = exp.slice(0, -1).map(e => Math.max(0, e + rng.int(-Math.ceil(e / 3), Math.ceil(e / 3))));
                        const last = n - sum(cnt);
                        if (last >= 0) { cnt.push(last); break; }
                    }
                    const i = rng.int(0, outs.length - 1), diff = cnt[i] - exp[i];
                    if (diff === 0) return this.gen(rng);
                    const askProb = rng.bool(0.4);
                    if (askProb) {
                        const [pa, pb] = probs[i];
                        const dn = Math.abs(cnt[i] * pb - pa * n), dd = n * pb;
                        return mk(R`${what} The results are shown. By how much does the experimental probability of “${outs[i]}” differ from its theoretical probability? Give a fraction.` + table([[die ? 'Number' : 'Color', ...outs], ['Frequency', ...cnt]]),
                            CA.frac(dn, dd),
                            R`Experimental \(\frac{${cnt[i]}}{${n}}\); theoretical \(${fr(pa, pb)}=\frac{${pa * n / pb}}{${n}}\). Difference \(=${pf(Math.abs(diff), n)}\).`,
                            { probs, cnt, i, n, askProb }, fig);
                    }
                    const word = diff > 0 ? 'more' : 'fewer';
                    return mk(R`${what} The results are shown. How many ${word} times did “${outs[i]}” come up than expected?` + table([[die ? 'Number' : 'Color', ...outs], ['Frequency', ...cnt]]),
                        CA.num(Math.abs(diff)),
                        R`Expected: \(${fr(probs[i][0], probs[i][1])}\times${n}=${exp[i]}\). Observed ${cnt[i]}, which is ${Math.abs(diff)} ${word}.`,
                        { probs, cnt, i, n, askProb, word }, fig);
                },
            },
            {
                id: 'fair-or-not', name: 'Fair or biased?', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { thing: 'a six-sided die', verb: 'rolled', outs: ['1', '2', '3', '4', '5', '6'], head: 'Number', big: [300, 600, 900, 1200], small: [12, 18] },
                        { thing: 'a spinner with four equal sections', verb: 'spun', outs: ['red', 'blue', 'green', 'yellow'], head: 'Color', big: [400, 800, 1000], small: [8, 12] },
                        { thing: 'a coin', verb: 'flipped', outs: ['heads', 'tails'], head: 'Side', big: [500, 1000, 2000], small: [6, 10] },
                        { thing: 'a four-sided die', verb: 'rolled', outs: ['1', '2', '3', '4'], head: 'Number', big: [400, 800, 1200], small: [8, 12] },
                    ]);
                    const k = ctx.outs.length, scen = rng.pick(['fair', 'biased', 'biased', 'few']);
                    let n, cnt;
                    if (scen === 'few') { n = rng.pick(ctx.small); cnt = randomSplit(rng, n, k, 0); }
                    else {
                        n = rng.pick(ctx.big); const e = n / k;
                        if (scen === 'fair') cnt = nearEven(rng, n, k, Math.floor(e * 0.08));
                        else {
                            const x = rng.int(0, k - 1), cx = Math.round(e * (1.5 + rng.int(0, 5) / 10));
                            const rest = nearEven(rng, n - cx, k - 1, Math.floor(e * 0.06));
                            cnt = rest.slice(0, x).concat([cx], rest.slice(x));
                        }
                    }
                    const mx = Math.max(...cnt), mn = Math.min(...cnt);
                    if (cnt.filter(c => c === mx).length > 1 || cnt.filter(c => c === mn).length > 1) return this.gen(rng);
                    const top = ctx.outs[cnt.indexOf(mx)], low = ctx.outs[cnt.indexOf(mn)];
                    const FAIR = 'Probably fair: every count is close to the expected count', FEW = 'Too few trials to tell';
                    const BT = `Probably biased toward ${top}`, BL = `Probably biased toward ${low}`;
                    const correct = scen === 'few' ? FEW : scen === 'fair' ? FAIR : BT;
                    const ans = CA.mc(rng, correct, [FAIR, FEW, BT, BL].filter(x => x !== correct));
                    const e = n / k;
                    const sol = scen === 'few' ? R`With only ${n} trials, each result is expected just \(${CA.tex.num(e)}\) times; counts this small vary a lot by chance, so they prove nothing.`
                        : scen === 'fair' ? R`Each result is expected \(\frac{1}{${k}}\times${n}=${e}\) times. All counts are within a few percent of ${e} — normal random variation.`
                            : R`Each result is expected \(\frac{1}{${k}}\times${n}=${e}\) times, but ${top} came up ${mx} times. Over ${n} trials that is far too many to be chance.`;
                    return mk(R`To test ${ctx.thing}, it was ${ctx.verb} ${n} times. What is the best conclusion?` + table([[ctx.head, ...ctx.outs], ['Frequency', ...cnt]]),
                        ans, sol, { cnt, n, k, choices: ans.choices, top, low });
                },
            },
            {
                id: 'pool', name: 'Best estimate from several experiments', level: 2,
                gen(rng) {
                    const g = rng.int(3, 4), names = rng.sample(NAMES, g);
                    const trials = names.map(() => rng.pick([10, 20, 25, 30, 40, 50, 60, 75, 80, 100]));
                    const T = sum(trials);
                    const p = rng.int(15, 75) / 100;
                    const hits = trials.map(t => Math.max(0, Math.min(t, Math.round(t * p + rng.int(-3, 3)))));
                    const H = sum(hits);
                    const ctx = rng.pick([['dropped a thumbtack', 'point up'], ['spun the same spinner', 'blue'], ['flipped a bottle', 'standing'], ['tossed a paper cup', 'upright'], ['took free throws with the same ball', 'baskets']]);
                    const askCount = rng.bool(0.35);
                    const tbl = ctable(['Student', 'Trials', cap(ctx[1])], names.map((x, i) => [x, trials[i], hits[i]]));
                    if (askCount) {
                        const [a, b] = CA.reduce(H, T); const M = b * rng.int(1, Math.max(1, Math.floor(1000 / b)));
                        if (M < 50 || M > 5000) return this.gen(rng);
                        return mk(R`Some students each ${ctx[0]} and counted “${ctx[1]}”. Use <em>all</em> the results to predict how many “${ctx[1]}” to expect in ${M} more trials.` + tbl,
                            CA.num(a * M / b),
                            R`Best estimate: \(\frac{${hits.join('+')}}{${trials.join('+')}}=${pf(H, T)}\). Expected: \(${fr(H, T)}\times${M}=${a * M / b}\).`,
                            { trials, hits, M });
                    }
                    return mk(R`Some students each ${ctx[0]} and counted “${ctx[1]}”. Using <em>all</em> the results, what is the best estimate of the probability of “${ctx[1]}”?` + tbl,
                        CA.frac(H, T),
                        R`Add the successes and the trials: \(\frac{${hits.join('+')}}{${trials.join('+')}}=${pf(H, T)}\). Don't average the separate fractions.`,
                        { trials, hits });
                },
            },
            {
                id: 'sim-digits', name: 'Simulate with random digits', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { s: (p) => `The chance of rain on any day is ${p}%.`, yes: 'rain', unit: 'day' },
                        { s: (p) => `A basketball player makes ${p}% of her free throws.`, yes: 'make', unit: 'shot' },
                        { s: (p) => `A seed sprouts with probability ${p / 100}.`, yes: 'sprouts', unit: 'seed' },
                        { s: (p) => `The school bus is late ${p}% of the time.`, yes: 'late', unit: 'day' },
                        { s: (p) => `A cereal box contains a prize ${p}% of the time.`, yes: 'prize', unit: 'box' },
                    ]);
                    const k = rng.int(2, 8), p = k * 10;
                    if (rng.bool(0.3)) {
                        const right = `0 to ${k - 1} mean “${ctx.yes}”`;
                        const ans = CA.mc(rng, right, [`0 to ${k} mean “${ctx.yes}”`, `1 to ${k - 1} mean “${ctx.yes}”`, `only the digit ${k} means “${ctx.yes}”`]);
                        return mk(R`${ctx.s(p)} You want to simulate this with random digits 0–9, one digit per ${ctx.unit}. Which rule is correct?`, ans,
                            R`${p}% is ${k} out of 10 digits. “0 to ${k - 1}” is exactly ${k} digits; “0 to ${k}” would be ${k + 1} digits = ${p + 10}%.`, { k, mcq: true });
                    }
                    const L = rng.pick([20, 25, 30, 40]), digits = range(1, L).map(() => rng.int(0, 9));
                    const hits = digits.filter(x => x < k).length;
                    return mk(R`${ctx.s(p)} In a simulation, the digits 0 to ${k - 1} mean “${ctx.yes}” and ${k} to 9 mean “not ${ctx.yes}”. Each digit below is one ${ctx.unit}. What is the experimental probability of “${ctx.yes}” from this simulation?` + digitBlock(digits),
                        CA.frac(hits, L),
                        R`Count the digits 0–${k - 1}: ${hits} of the ${L} digits. Estimate \(=${pf(hits, L)}\).`,
                        { k, L });
                },
            },
            {
                id: 'exp-vs-theory', name: 'Experimental versus theoretical', level: 2,
                gen(rng) {
                    const ev = rng.pick([
                        { w: 'Two coins are tossed together', e: 'two heads', n: 1, d: 4 },
                        { w: 'Two coins are tossed together', e: 'one head and one tail', n: 2, d: 4 },
                        { w: 'Two dice are rolled', e: 'a sum of 7', n: 6, d: 36 },
                        { w: 'Two dice are rolled', e: 'a double', n: 6, d: 36 },
                        { w: 'Two dice are rolled', e: 'a sum of 8', n: 5, d: 36 },
                        { w: 'Three coins are tossed together', e: 'three heads', n: 1, d: 8 },
                        { w: 'Three coins are tossed together', e: 'exactly two heads', n: 3, d: 8 },
                        { w: 'A coin is tossed and a die is rolled', e: 'heads and a 6', n: 1, d: 12 },
                    ]);
                    const [a, b] = CA.reduce(ev.n, ev.d);
                    const T = b * rng.int(Math.ceil(40 / b), Math.ceil(400 / b)), E = a * T / b;
                    let k; do { k = E + rng.int(-Math.ceil(E / 3) - 1, Math.ceil(E / 3) + 1); } while (k === E || k < 0 || k > T);
                    if (rng.bool()) {
                        return mk(R`${ev.w} ${T} times. The result “${ev.e}” happens ${k} times. What is the difference between the experimental and the theoretical probability of ${ev.e}?`,
                            CA.frac(Math.abs(k - E), T),
                            R`Theoretical: \(${fr(ev.n, ev.d)}=\frac{${E}}{${T}}\). Experimental: \(\frac{${k}}{${T}}\). Difference: \(${fr(Math.abs(k - E), T)}\).`,
                            { n: ev.n, d: ev.d, T, k, diff: true });
                    }
                    return mk(R`${ev.w} ${T} times. The result “${ev.e}” happens ${k} times. How many ${k > E ? 'more' : 'fewer'} times is that than the theoretical probability predicts?`,
                        CA.num(Math.abs(k - E)),
                        R`Theoretical \(P=${fr(ev.n, ev.d)}\), so expect \(${fr(ev.n, ev.d)}\times${T}=${E}\). \(|${k}-${E}|=${Math.abs(k - E)}\).`,
                        { n: ev.n, d: ev.d, T, k, diff: false });
                },
            },
            {
                id: 'capture', name: 'Capture–recapture', level: 3,
                gen(rng) {
                    const ctx = rng.pick([
                        { a: 'fish', place: 'in a lake', mark: 'tag', marked: 'tagged' },
                        { a: 'rabbits', place: 'in a field', mark: 'tag', marked: 'tagged' },
                        { a: 'birds', place: 'on an island', mark: 'put leg rings on', marked: 'ringed' },
                        { a: 'ladybugs', place: 'in a garden', mark: 'put a dot of paint on', marked: 'marked' },
                        { a: 'frogs', place: 'in a pond', mark: 'mark', marked: 'marked' },
                        { a: 'turtles', place: 'in a river', mark: 'tag', marked: 'tagged' },
                    ]);
                    let T, S, k, N;
                    for (;;) {
                        k = rng.int(3, 15); const f = rng.int(3, 12); S = k * f; N = T = 0;
                        T = rng.int(2, 12) * 10; N = T * f;
                        if (N <= 3000 && S >= 20 && S <= 150 && T < N) break;
                    }
                    const ask = rng.pick(['total', 'total', 'unmarked']);
                    const v = ask === 'total' ? N : N - T;
                    return mk(R`Scientists ${ctx.mark} ${T} ${ctx.a} ${ctx.place} and release them. Later they catch ${S} ${ctx.a}, and ${k} of these are ${ctx.marked}. Estimate ${ask === 'total' ? `the number of ${ctx.a} ${ctx.place}` : `how many ${ctx.a} ${ctx.place} are <em>not</em> ${ctx.marked}`}.`,
                        CA.num(v),
                        R`\(\frac{${k}}{${S}}=\frac{${T}}{N}\), so \(N=\frac{${T}\times${S}}{${k}}=${N}\).${ask === 'unmarked' ? R` Not ${ctx.marked}: \(${N}-${T}=${N - T}\).` : ''}`,
                        { T, S, k, ask });
                },
            },
            {
                id: 'bag-estimate', name: 'Estimate what is in the bag', level: 3,
                gen(rng) {
                    const [c1] = rng.sample(COLORS, 1), who = rng.pick(NAMES);
                    const box = rng.pick([['bag', 'marbles'], ['jar', 'candies'], ['box', 'tiles'], ['bag', 'counters']]);
                    if (rng.bool()) {
                        // Known total: estimate how many are c1.
                        let N, n, k, x;
                        for (;;) { N = rng.pick([20, 24, 25, 30, 36, 40, 48, 50, 60]); n = rng.pick([40, 50, 60, 80, 100, 120]); x = rng.int(2, N - 2); k = x * n / N; if (Number.isInteger(k)) break; }
                        return mk(R`A ${box[0]} holds ${N} ${box[1]}. ${who} draws one at random, notes its color and puts it back, ${n} times in all. ${cap(c1)} comes up ${k} times. Estimate the number of ${c1} ${box[1]} in the ${box[0]}.`,
                            CA.num(x),
                            R`About \(${pf(k, n)}\) of the ${box[1]} are ${c1}: \(${fr(k, n)}\times${N}=${x}\).`, { N, n, k, kind: 'x' });
                    }
                    let r, n, k, N;
                    for (;;) { r = rng.int(3, 15); n = rng.pick([30, 40, 50, 60, 80, 100]); k = rng.int(3, Math.floor(n / 2)); N = r * n / k; if (Number.isInteger(N) && N > r && N <= 200) break; }
                    const askOthers = rng.bool();
                    return mk(R`A ${box[0]} has ${r} ${c1} ${box[1]} and some others. ${who} draws one at random, notes its color and puts it back, ${n} times. ${cap(c1)} comes up ${k} times. Estimate ${askOthers ? `how many ${box[1]} in the ${box[0]} are not ${c1}` : `the total number of ${box[1]} in the ${box[0]}`}.`,
                        CA.num(askOthers ? N - r : N),
                        R`\(\frac{${r}}{N}\approx\frac{${k}}{${n}}\), so \(N\approx\frac{${r}\times${n}}{${k}}=${N}\).${askOthers ? R` Not ${c1}: \(${N}-${r}=${N - r}\).` : ''}`,
                        { r, n, k, kind: askOthers ? 'others' : 'N' });
                },
            },
            {
                id: 'sim-groups', name: 'Simulations with groups of digits', level: 3,
                gen(rng) {
                    const ctx = rng.pick([
                        { s: p => `The chance of rain on any day is ${p}%.`, yes: 'rain', g: 2, unit: 'weekend (2 days)', each: 'day' },
                        { s: p => `A player makes ${p}% of her free throws.`, yes: 'make', g: 2, unit: 'pair of shots', each: 'shot' },
                        { s: p => `A quiz guesser gets each question right with probability ${p / 100}.`, yes: 'right', g: 3, unit: 'three-question quiz', each: 'question' },
                        { s: p => `${p}% of the eggs in a farm's cartons are brown.`, yes: 'brown', g: 3, unit: 'set of 3 eggs', each: 'egg' },
                        { s: p => `A traffic light is green ${p}% of the time when you reach it.`, yes: 'green', g: 2, unit: 'trip through 2 lights', each: 'light' },
                    ]);
                    const k = rng.int(2, 7), p = k * 10, G = ctx.g;
                    const nG = rng.pick(G === 2 ? [15, 20, 25] : [10, 12, 15]);
                    const digits = range(1, nG * G).map(() => rng.int(0, 9));
                    const groups = range(0, nG - 1).map(i => digits.slice(i * G, i * G + G));
                    const evs = [
                        { w: `at least one “${ctx.yes}”`, t: g => g.some(x => x < k) },
                        { w: `“${ctx.yes}” every time`, t: g => g.every(x => x < k) },
                        { w: `exactly one “${ctx.yes}”`, t: g => g.filter(x => x < k).length === 1 },
                        { w: `no “${ctx.yes}” at all`, t: g => g.every(x => x >= k) },
                    ];
                    const ei = rng.int(0, 3), hits = groups.filter(evs[ei].t).length;
                    if (hits === 0) return this.gen(rng);
                    return mk(R`${ctx.s(p)} Digits 0 to ${k - 1} stand for “${ctx.yes}” and ${k} to 9 for “not ${ctx.yes}”, one digit per ${ctx.each}. Each group of ${G} digits below simulates one ${ctx.unit}. Estimate the probability of ${evs[ei].w} in a ${ctx.unit.replace(/ \(.*\)/, '')}.` + digitBlock(digits, G),
                        CA.frac(hits, nG),
                        R`Check each of the ${nG} groups for ${evs[ei].w} (a digit 0–${k - 1} counts as “${ctx.yes}”): ${hits} groups qualify. Estimate \(=${pf(hits, nG)}\).`,
                        { G, ei });
                },
            },
            {
                id: 'running-total', name: 'Relative frequency that changes', level: 3,
                gen(rng) {
                    const ctx = rng.pick([
                        { who: rng.pick(NAMES), act: 'shoots free throws', t: 'shots', s: 'baskets', one: 'scoring', ok: 'goes in' },
                        { who: 'A class', act: 'spins a spinner', t: 'spins', s: 'reds', one: 'red', ok: 'lands on red' },
                        { who: rng.pick(NAMES), act: 'flips a bottle', t: 'flips', s: 'landings standing up', one: 'landing standing up', ok: 'lands standing up' },
                        { who: 'A team', act: 'takes penalty kicks', t: 'kicks', s: 'goals', one: 'a goal', ok: 'is a goal' },
                    ]);
                    if (rng.bool()) {
                        // n1 trials at p1 %, then n2 more: overall p2 %. Successes in the second batch?
                        let n1, n2, p1, p2, s1, s2;
                        for (;;) {
                            n1 = rng.pick([20, 25, 40, 50, 60, 80]); n2 = rng.pick([20, 25, 40, 50, 60, 80]);
                            p1 = rng.int(2, 16) * 5; p2 = rng.int(2, 16) * 5;
                            s1 = n1 * p1 / 100; const tot = (n1 + n2) * p2 / 100;
                            if (!Number.isInteger(s1) || !Number.isInteger(tot) || p1 === p2) continue;
                            s2 = tot - s1; if (s2 >= 0 && s2 <= n2) break;
                        }
                        return mk(R`${ctx.who} ${ctx.act}. After ${n1} ${ctx.t}, the experimental probability of ${ctx.one} is ${p1}%. After ${n2} more ${ctx.t}, the experimental probability for <em>all</em> ${n1 + n2} ${ctx.t} is ${p2}%. How many ${ctx.s} were there in the last ${n2} ${ctx.t}?`,
                            CA.num(s2),
                            R`First ${n1}: \(${p1}\%\times${n1}=${s1}\). All ${n1 + n2}: \(${p2}\%\times${n1 + n2}=${s1 + s2}\). Last ${n2}: \(${s1 + s2}-${s1}=${s2}\).`,
                            { kind: 0, n1, n2, p1, p2 });
                    }
                    let n, s, a, b, x;
                    for (;;) {
                        n = rng.pick([10, 12, 15, 20, 24, 25, 30, 40]); s = rng.int(1, n - 2);
                        b = rng.int(2, 6); a = rng.int(1, b - 1);
                        if (CA.gcd(a, b) !== 1 || a * n <= b * s) continue;
                        const num = a * n - b * s; if (num % (b - a)) continue;
                        x = num / (b - a); if (x >= 1 && x <= 60) break;
                    }
                    return mk(R`${ctx.who} ${ctx.act} and gets ${s} ${ctx.s} in the first ${n} ${ctx.t}. If every one of the next ${ctx.t} ${ctx.ok}, how many more ${ctx.t} are needed to make the experimental probability of ${ctx.one} exactly \(${fr(a, b)}\)?`,
                        CA.num(x),
                        R`After \(x\) more successes: \(\frac{${s}+x}{${n}+x}=${fr(a, b)}\). Check \(x=${x}\): \(${pf(s + x, n + x)}\). ✓`,
                        { kind: 1, n, s, a, b });
                },
            },
        ],

        assignment: [
            ['rel-freq', 4], ['expected-count', 4], ['concepts', 4], ['missing-value', 3],
            ['predict', 4], ['vs-expected', 4], ['fair-or-not', 4], ['pool', 4], ['sim-digits', 4], ['exp-vs-theory', 3],
            ['capture', 3], ['bag-estimate', 3], ['sim-groups', 3], ['running-total', 3],
        ],
    });
})();
