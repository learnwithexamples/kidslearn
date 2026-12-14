/* Probability · Lesson 11: Expected Value, Odds & Fair Games */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'white', 'orange', 'black'];
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const byNum = (a, b) => a - b;

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Money, always kept in whole cents so there is no rounding ────────
    const amt = (c, sep = ',') => { const a = Math.abs(c), w = String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+$)/g, sep); return a % 100 === 0 ? w : `${w}.${String(a % 100).padStart(2, '0')}`; };
    const dol = c => (c < 0 ? '−' : '') + '$' + amt(c);                 // plain text
    const tdol = c => (c < 0 ? '-' : '') + R`\$` + amt(c, '{,}');        // inside TeX
    /** The answer for an amount of money in cents; a loss shows as −$0.50 and is typed as -0.50. */
    const money = c => (c >= 0 ? CA.num(c / 100, '$', { show: m(amt(c, '{,}')) }) : CA.num(c / 100, '', { show: m(tdol(c)) }));
    /** A long sum as separate pieces of maths, so it can wrap: chain('E=', ['a','b','c'], '=7'). */
    const chain = (pre, terms, post) => R`\(${pre}${terms[0]}\)` + terms.slice(1).map(t => R` \(+\,${t}\)`).join('') + R` \(${post}\)`;
    const signed = x => (x < 0 ? '−' + -x : String(x));
    const LOSS = ' (Give a negative number for an expected loss.)';
    /** Hundredths as a decimal: 25 → 0.25. */
    const dec = h => String(h / 100);

    // ── A probability-distribution table (inline styles so it prints anywhere) ──
    const TD = 'border:1px solid #718096;padding:3px 10px;text-align:center';
    function distTable(xs, ps, head = ['\\(x\\)', '\\(P(x)\\)']) {
        const row = (h, cells) => `<tr><th style="${TD};background:#eef2ff">${h}</th>${cells.map(c => `<td style="${TD}">${c}</td>`).join('')}</tr>`;
        return `<table style="border-collapse:collapse;margin:8px auto">${row(head[0], xs)}${row(head[1], ps)}</table>`;
    }
    /** k positive multiples of `step` that add up to `total`, in random order. */
    function parts(rng, k, total, step) {
        const units = total / step, cuts = rng.sample(range(1, units - 1), k - 1).sort(byNum);
        const b = [0, ...cuts, units];
        return range(1, k).map(i => (b[i] - b[i - 1]) * step);
    }

    // ── Spinner with equal sections, labelled with numbers or prizes ─────
    const PAL = ['#f7e48a', '#a9c4f5', '#a8deb0', '#f4a3a3', '#cdb3ec', '#f8c58f'];
    function spinner(labels, opt = {}) {
        const n = labels.length, cx = 80, cy = 80, r = 66, kinds = [...new Set(labels)];
        let body = '';
        labels.forEach((lab, i) => {
            const a0 = 90 - (i + 1) * 360 / n, a1 = 90 - i * 360 / n;
            body += F.sector(cx, cy, r, a0, a1, { fill: PAL[kinds.indexOf(lab) % PAL.length], stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.66, (a0 + a1) / 2);
            body += F.text(tx, ty + 4, String(lab), { anchor: 'middle', size: n > 8 ? 11 : 13, bold: true });
        });
        body += F.circle(cx, cy, r, { fill: 'none', stroke: INK, width: 1.6 });
        const [px, py] = F.polar(cx, cy, r * 0.5, opt.arrow == null ? 62 : opt.arrow);
        body += F.line(cx, cy, px, py, { stroke: ACCENT, width: 2.5 }) + F.dot(cx, cy, { r: 4, fill: ACCENT });
        return F.svg(160, 160, body, { label: 'spinner' });
    }

    // ── Games of chance: an experiment with (up to) two prize levels ─────
    const faceWords = f => (f.length === 1 ? `a ${f[0]}` : f.length === 2 ? `a ${f[0]} or a ${f[1]}` : `a ${f.slice(0, -1).join(', ')} or ${f[f.length - 1]}`);
    const DICE_EVENTS = {
        doubles: { w: 'doubles (both dice the same)', t: (a, b) => a === b },
        s7: { w: 'a sum of 7', t: (a, b) => a + b === 7 },
        s12: { w: 'a sum of 12', t: (a, b) => a + b === 12 },
        s2or12: { w: 'a sum of 2 or 12', t: (a, b) => a + b === 2 || a + b === 12 },
        s11: { w: 'a sum of 11', t: (a, b) => a + b === 11 },
        s11up: { w: 'a sum of 11 or more', t: (a, b) => a + b >= 11 },
        s10up: { w: 'a sum of 10 or more', t: (a, b) => a + b >= 10 },
        s3down: { w: 'a sum of 3 or less', t: (a, b) => a + b <= 3 },
        bothodd: { w: 'two odd numbers', t: (a, b) => a % 2 && b % 2 },
    };
    const DICE_PAIRS = [['doubles', 's7'], ['s12', 's7'], ['s2or12', 's7'], ['doubles', 's11'], ['s11up', 's7'], ['s2or12', 's11'], ['s3down', 's10up'], ['s12', 'bothodd'], ['s11', 'doubles'], ['s3down', 's7']];
    const countDice = t => { let k = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (t(a, b)) k++; return k; };

    /**
     * A random experiment with a top prize and a second prize.
     * Returns { kind, N, ks: [k1, k2], text(labels), fig(labels)?, spec } — k1 of the N equally
     * likely outcomes pay the top prize, k2 pay the second prize, the rest pay nothing.
     * `labels` are the two prizes as display strings ("$12" or "$\(x\)").
     */
    function experiment(rng, kinds) {
        const kind = rng.pick(kinds);
        if (kind === 'die') {
            const faces = rng.shuffle(range(1, 6)), k1 = rng.int(1, 2), k2 = rng.int(1, 2);
            const f1 = faces.slice(0, k1).sort(byNum), f2 = faces.slice(k1, k1 + k2).sort(byNum);
            return { kind, N: 6, ks: [k1, k2], spec: { f1, f2 }, text: ([a, b]) => `Roll a fair six-sided die. Rolling ${faceWords(f1)} wins ${a}, rolling ${faceWords(f2)} wins ${b}, and any other roll wins nothing.` };
        }
        if (kind === 'spinner') {
            const N = rng.pick([4, 5, 6, 8]), k1 = rng.int(1, 2), k2 = rng.int(1, N - k1 - 1), slots = rng.shuffle(range(0, N - 1));
            const lab = i => (slots.indexOf(i) < k1 ? 0 : slots.indexOf(i) < k1 + k2 ? 1 : 2);
            const arrow = rng.int(0, 359);
            return {
                kind, N, ks: [k1, k2], spec: { N, slots: range(0, N - 1).map(lab) },
                text: () => `Spin the spinner below. Its ${N} sections are equal, and you win the amount shown.`,
                fig: ([a, b]) => spinner(range(0, N - 1).map(i => [a, b, '$0'][lab(i)]), { arrow }),
            };
        }
        if (kind === 'bag') {
            const N = rng.pick([10, 12, 20, 20, 25, 50]), g = rng.int(1, 3), s = rng.int(2, Math.min(8, N - g - 1)), w = N - g - s;
            return { kind, N, ks: [g, s], spec: { g, s, w }, text: ([a, b]) => `A bag holds ${g} gold, ${s} silver and ${w} white balls. You pick one at random: gold wins ${a}, silver wins ${b} and white wins nothing.` };
        }
        if (kind === 'coins2') return { kind, N: 4, ks: [1, 2], spec: {}, text: ([a, b]) => `Flip two fair coins. Two heads win ${a}, exactly one head wins ${b}, and two tails win nothing.` };
        if (kind === 'coins3') return { kind, N: 8, ks: [1, 3], spec: {}, text: ([a, b]) => `Flip three fair coins. Three heads win ${a}, exactly two heads win ${b}, and anything else wins nothing.` };
        if (kind === 'cards') return { kind, N: 52, ks: [4, 12], spec: {}, text: ([a, b]) => `Draw one card from a standard 52-card deck. An ace wins ${a}, a face card (jack, queen or king) wins ${b}, and any other card wins nothing.` };
        // two dice
        const [e1, e2] = rng.pick(DICE_PAIRS);
        return { kind: 'dice2', N: 36, ks: [countDice(DICE_EVENTS[e1].t), countDice(DICE_EVENTS[e2].t)], spec: { e1, e2 }, text: ([a, b]) => `Roll two fair dice. ${cap(DICE_EVENTS[e1].w)} wins ${a}, ${DICE_EVENTS[e2].w} wins ${b}, and anything else wins nothing.` };
    }
    const ALL_KINDS = ['die', 'spinner', 'bag', 'coins2', 'coins3', 'cards', 'dice2'];
    /** Whole-dollar prizes [A1 > A2] (in cents) that make the expected prize a whole number of cents. */
    function prizes(rng, ex) {
        const hi = ex.N >= 36 ? 60 : ex.N >= 20 ? 40 : 20;
        for (;;) {
            const a1 = rng.int(3, hi), a2 = rng.int(1, Math.max(1, Math.floor(a1 / 2)));
            const tot = (ex.ks[0] * a1 + ex.ks[1] * a2) * 100;
            if (a2 < a1 && tot % ex.N === 0) return [a1 * 100, a2 * 100];
        }
    }
    const expPrize = (ex, p) => (ex.ks[0] * p[0] + ex.ks[1] * p[1]) / ex.N;
    const evLine = (ex, p) => R`\frac{${ex.ks[0]}}{${ex.N}}(${tdol(p[0])})+\frac{${ex.ks[1]}}{${ex.N}}(${tdol(p[1])})=${tdol(expPrize(ex, p))}`;
    /** A cost to play, near the expected prize; usually a little more (the house wins). */
    function costFor(rng, e) {
        for (;;) {
            const c = e + rng.pick([-75, -50, -25, 25, 50, 75, 100, 125, 150, 200, 25, 50]) + (e % 25 ? 25 - (e % 25) : 0);
            if (c > 0 && c !== e) return c;
        }
    }

    CA.register({
        id: 11,

        tutorial: [
            {
                h: 'What should you expect “on average”?',
                html: R`
                <p>Roll a fair die many times and write down the numbers. The average of your list will settle down close to</p>
                <div class="ca-formula">\[ \frac{1+2+3+4+5+6}{6} = 3.5 \]</div>
                <p>This long-run average is called the <strong>expected value</strong>. Notice that you can never actually roll
                   a 3.5! The expected value is not "the most likely result" or "what will happen next time" — it is what the
                   results <em>average out to</em> over a very large number of tries.</p>
                <p>Why does it work? In 600 rolls you expect about 100 of each face. The total is about
                   \(100(1)+100(2)+\dots+100(6)=2100\), and \(2100\div600=3.5\). Dividing every count by 600 turns the
                   counts into probabilities: \(\frac16(1)+\frac16(2)+\dots+\frac16(6)=3.5\).</p>
                <div class="ca-key"><strong>Key idea.</strong> The expected value is a <em>weighted average</em>: every possible
                   value is weighted by how likely it is. Casinos, insurance companies and game designers live by it.</div>`,
            },
            {
                h: 'The formula and the probability table',
                html: R`
                <p>List every value \(x\) that can happen together with its probability. This list is a
                   <strong>probability distribution</strong>. Then multiply each value by its probability and add:</p>
                <div class="ca-formula">\[ E(x) = x_1 P(x_1) + x_2 P(x_2) + \dots + x_n P(x_n) \]</div>
                <p><strong>Example.</strong> \(x\) is the number of goals a team scores in a game:</p>
                ${distTable(['0', '1', '2', '3'], ['0.2', '0.4', '0.3', '0.1'])}
                <p>\(E(x)=0(0.2)+1(0.4)+2(0.3)+3(0.1)=0+0.4+0.6+0.3=1.3\) goals per game. Over 10 games you would expect
                   about 13 goals.</p>
                <div class="ca-tip"><strong>Check first.</strong> The probabilities in a distribution must add up to 1
                   (here \(0.2+0.4+0.3+0.1=1\)). If one is missing, it is 1 minus the others.</div>
                <div class="ca-warn"><strong>Don't just average the values.</strong> \(\frac{0+1+2+3}{4}=1.5\) is wrong here,
                   because the values are not equally likely. Only when all outcomes are equally likely (a fair die, a spinner
                   with equal sections) is the expected value the plain average.</div>`,
            },
            {
                h: 'Expected number of successes: n × p',
                html: R`
                <p>If something has probability \(p\) of happening on each try, then in \(n\) tries you expect it to happen</p>
                <div class="ca-formula">\[ \text{expected number} = n \times p \]</div>
                <ul>
                    <li>Roll a die 240 times: expect \(240\times\frac16=40\) sixes.</li>
                    <li>A player makes 80% of free throws. In 35 attempts expect \(35\times0.8=28\) baskets.</li>
                    <li>2% of light bulbs are faulty. In a crate of 450 bulbs expect \(450\times0.02=9\) faulty ones.</li>
                </ul>
                <p>This is really an expected value too: on each try you score 1 (success) with probability \(p\) or 0 with
                   probability \(1-p\), so each try is worth \(p\) on average, and \(n\) tries are worth \(np\).</p>
                <div class="ca-key"><strong>Expected values add.</strong> The expected total of several games is the sum of
                   their expected values. Play a game worth \(-\$0.25\) on average 40 times and you expect to be down
                   \(40\times\$0.25=\$10\).</div>`,
            },
            {
                h: 'Games of chance: prizes, cost and net winnings',
                html: R`
                <p>A fair-ground game costs <strong>$2</strong> to play. You roll a die: a 6 wins a <strong>$9</strong> prize,
                   a 4 or a 5 wins <strong>$1.50</strong>, anything else wins nothing. Is it worth playing?</p>
                <table>
                    <tr><th>Roll</th><th>Prize</th><th>Net gain (prize − $2)</th><th>Probability</th></tr>
                    <tr><td>6</td><td>$9</td><td>$7</td><td>\(\frac16\)</td></tr>
                    <tr><td>4 or 5</td><td>$1.50</td><td>−$0.50</td><td>\(\frac26\)</td></tr>
                    <tr><td>1, 2 or 3</td><td>$0</td><td>−$2</td><td>\(\frac36\)</td></tr>
                </table>
                <p><strong>Method 1 (net column):</strong> \(\frac16(7)+\frac26(-0.5)+\frac36(-2)=\frac{7-1-6}{6}=0\).</p>
                <p><strong>Method 2 (prizes, then subtract the cost):</strong> expected prize
                   \(=\frac16(9)+\frac26(1.5)=1.5+0.5=\$2\); expected net gain \(=\$2-\$2=\$0\).</p>
                <p>Both methods always agree — Method 2 is usually quicker. Here the game is exactly <em>fair</em>.</p>
                <div class="ca-warn"><strong>Prize or net?</strong> Read carefully. "Win $9" usually means you are handed
                   $9 — but you already paid $2, so you are only $7 better off. Never forget the cost of playing, and
                   remember that the cost is paid on <em>every</em> game, including the ones you lose.</div>
                <div class="ca-tip">A negative expected value means you lose money in the long run. Over 100 games of a
                   −$0.30 game you should expect to be about $30 poorer.</div>`,
            },
            {
                h: 'Fair games, fair prices and unknown prizes',
                html: R`
                <div class="ca-key"><strong>Fair game.</strong> A game is <strong>fair</strong> when the expected net gain
                   is exactly \(0\): in the long run neither the player nor the person running the game makes money.
                   So the <strong>fair price</strong> to play equals the <strong>expected prize</strong>.</div>
                <p><strong>Finding a fair price.</strong> Flip two coins: two heads win $8, one head wins $2. Expected prize
                   \(=\frac14(8)+\frac24(2)=2+1=\$3\). A fair price to play is $3.</p>
                <p><strong>Finding an unknown prize.</strong> It costs $3 to play. Rolling a 6 wins \(\$x\), rolling a 5 wins $6,
                   anything else wins nothing. For a fair game the expected prize must be $3:</p>
                <div class="ca-formula">\[ \tfrac16 x + \tfrac16(6) = 3 \;\Rightarrow\; x + 6 = 18 \;\Rightarrow\; x = 12 \]</div>
                <div class="ca-tip"><strong>Clear the fractions.</strong> Multiply the whole equation by the number of equally
                   likely outcomes (here 6). "Total prizes paid over 6 typical games = total money taken in over 6 games."</div>
                <p><strong>Win-or-lose games.</strong> A bag has 3 red and some blue marbles. Red: you win $5. Blue: you lose $1.
                   Over a full bag's worth of draws you win \(3\times5=15\) dollars, so for fairness you must lose 15 dollars too:
                   15 blue marbles.</p>`,
            },
            {
                h: 'Raffles and insurance: why the house wins',
                html: R`
                <p><strong>Raffle.</strong> 500 tickets are sold at $2 each. Prizes: one $300 prize and four $50 prizes.
                   The prizes total \(300+200=\$500\), shared over 500 tickets, so one ticket is worth \(\frac{500}{500}=\$1\) in
                   prizes on average. Your expected net gain is \(\$1-\$2=-\$1\) per ticket. The organizer collects $1000
                   and pays out $500.</p>
                <p><strong>Insurance.</strong> A company charges $90 a year to insure a phone. Each year there is a
                   \(\frac{1}{40}\) chance of a claim of $800 and a \(\frac{1}{20}\) chance of a claim of $200.</p>
                <p>Expected payout per policy \(=\frac{800}{40}+\frac{200}{20}=20+10=\$30\). Expected profit per policy
                   \(=\$90-\$30=\$60\). With 10,000 customers the company expects about $600,000.</p>
                <div class="ca-key"><strong>Why buy insurance at all?</strong> The customer's expected value is negative
                   (−$60 here), but insurance swaps a small, certain cost for protection against a big, rare loss.
                   Expected value tells you the long-run average; it doesn't measure how much a single bad outcome would hurt.</div>
                <div class="ca-warn">Expected value is about the <strong>long run</strong>. One raffle ticket either wins or it
                   doesn't — you will never "win $1". The $1 is the average over all the tickets.</div>`,
            },
            {
                h: 'Odds for and odds against',
                html: R`
                <p>Odds compare the outcomes <em>against each other</em> instead of against the total:</p>
                <div class="ca-formula">\[ \text{odds in favor} = \text{favorable} : \text{unfavorable}
                   \qquad \text{odds against} = \text{unfavorable} : \text{favorable} \]</div>
                <p>A bag has 3 red and 5 blue marbles. \(P(\text{red})=\frac38\), but the odds in favor of red are
                   \(3:5\) and the odds against red are \(5:3\).</p>
                <table>
                    <tr><th>Given</th><th>Convert to</th><th>How</th><th>Example</th></tr>
                    <tr><td>odds in favor \(a:b\)</td><td>probability</td><td>\(\frac{a}{a+b}\)</td><td>\(2:7\to\frac29\)</td></tr>
                    <tr><td>odds against \(a:b\)</td><td>probability</td><td>\(\frac{b}{a+b}\)</td><td>\(4:1\to\frac15\)</td></tr>
                    <tr><td>probability \(\frac{n}{d}\)</td><td>odds in favor</td><td>\(n:(d-n)\)</td><td>\(\frac{3}{10}\to3:7\)</td></tr>
                    <tr><td>probability \(\frac{n}{d}\)</td><td>odds against</td><td>\((d-n):n\)</td><td>\(\frac{3}{10}\to7:3\)</td></tr>
                </table>
                <div class="ca-warn"><strong>Odds are not probabilities.</strong> Odds of \(1:3\) mean a probability of
                   \(\frac14\), <em>not</em> \(\frac13\). The two numbers of the odds add up to the total.</div>
                <p><strong>Payouts.</strong> A bet that "pays 5 to 1" gives you $5 profit for every $1 bet if you win (and you
                   keep your $1); if you lose, you lose the $1. The bet is <strong>fair</strong> exactly when the payout equals
                   the true odds against. Rolling a sum of 7 with two dice has probability \(\frac{6}{36}\), odds against
                   \(30:6=5:1\), so 5 to 1 is fair. A casino that pays only 4 to 1 expects to win
                   \(\frac{30-4\times6}{36}=\frac16\) of a dollar on every $1 bet.</p>`,
            },
        ],

        summary: [
            { topic: 'Expected value', points: [
                R`\(E=\sum x\,P(x)\): a weighted average, the long-run mean.`,
                R`Probabilities in a table add to 1. \(n\) tries: expect \(np\) successes.`,
            ] },
            { topic: 'Games', points: [
                'Expected net gain = expected prize − cost to play.',
                'Fair game: expected net gain is 0, so fair price = expected prize.',
                'Unknown prize: set the expected prize equal to the cost and solve.',
            ] },
            { topic: 'Raffles & insurance', points: [
                'Value of a ticket = total prizes ÷ tickets sold, minus the price.',
                'Company profit per policy = premium − expected payout.',
            ] },
            { topic: 'Odds', points: [
                R`In favor = favorable : unfavorable; against = unfavorable : favorable.`,
                R`Odds \(a:b\) in favor → \(P=\frac{a}{a+b}\). A fair payout equals the odds against.`,
            ] },
        ],

        examples: [
            {
                title: 'Expected value from a table',
                q: R`The number of pets \(x\) owned by a randomly chosen student has this distribution. Find \(E(x)\).${distTable(['0', '1', '2', '3', '4'], ['0.3', '0.35', '0.2', '0.1', '0.05'])}`,
                steps: [
                    R`Check: \(0.3+0.35+0.2+0.1+0.05=1\). ✓`,
                    R`Multiply each value by its probability: \(0(0.3)+1(0.35)+2(0.2)+3(0.1)+4(0.05)\).`,
                    R`\(=0+0.35+0.4+0.3+0.2=1.25\) pets.`,
                ],
                answer: R`\(1.25\)`,
            },
            {
                title: 'A carnival dice game',
                q: R`It costs $3 to play. You roll a fair die: a 6 wins $12, a 5 wins $3, anything else wins nothing. What is your expected net gain per game?`,
                steps: [
                    R`Expected prize: \(\frac16(12)+\frac16(3)=\frac{15}{6}=\$2.50\).`,
                    R`Expected net gain \(=\$2.50-\$3=-\$0.50\).`,
                    R`On average you lose 50 cents per game, so the game is unfair to the player (it makes money for whoever runs it).`,
                ],
                answer: R`\(-\$0.50\)`,
            },
            {
                title: 'Expected number of successes',
                q: R`A spinner has 8 equal sections, 3 of them blue. It is spun 200 times. How many blues do you expect?`,
                steps: [
                    R`\(P(\text{blue})=\frac38\).`,
                    R`Expected number \(=np=200\times\frac38=75\).`,
                ],
                answer: '75',
            },
            {
                title: 'A raffle ticket',
                q: R`A school sells 400 raffle tickets at $5 each. There is one $500 prize, two $100 prizes and ten $20 prizes. What is the expected net gain of one ticket?`,
                steps: [
                    R`Total prize money: \(500+2(100)+10(20)=\$900\).`,
                    R`Expected prize per ticket: \(\frac{900}{400}=\$2.25\).`,
                    R`Expected net gain: \(\$2.25-\$5=-\$2.75\).`,
                ],
                answer: R`\(-\$2.75\)`,
            },
            {
                title: 'Odds and probability',
                q: R`The odds against a horse winning a race are \(7:2\). What is the probability that it wins? What are the odds in favor of rolling a number greater than 4 on a die?`,
                steps: [
                    R`Odds against \(7:2\): 7 "parts" lose and 2 "parts" win, out of \(7+2=9\). \(P(\text{win})=\frac29\).`,
                    R`Greater than 4: \(\{5,6\}\), 2 favorable, 4 unfavorable.`,
                    R`Odds in favor \(=2:4=1:2\).`,
                ],
                answer: R`\(\frac29\); \(1:2\)`,
            },
            {
                title: 'Making a game fair',
                q: R`It costs $4 to play. Roll two dice: doubles win \(\$x\), a sum of 7 wins $6, anything else wins nothing. What must \(x\) be for the game to be fair?`,
                steps: [
                    R`Doubles: 6 of the 36 outcomes. Sum of 7: also 6 of 36. (They never happen together.)`,
                    R`Fair means expected prize = cost: \(\frac{6}{36}x+\frac{6}{36}(6)=4\).`,
                    R`Multiply by 36: \(6x+36=144\), so \(6x=108\) and \(x=18\).`,
                ],
                answer: R`\(\$18\)`,
            },
        ],

        practice: [
            {
                id: 'ev-table', name: 'Expected value from a table', level: 1,
                gen(rng) {
                    const ctx = rng.pick([
                        { w: 'the number of goals a soccer team scores in a game', v: 'cons', s: [0] },
                        { w: 'the number of pets owned by a randomly chosen student', v: 'cons', s: [0] },
                        { w: 'the number of calls a help desk receives in one minute', v: 'cons', s: [0, 1] },
                        { w: 'the number of eggs a hen lays in a week', v: 'cons', s: [2, 3, 4] },
                        { w: 'the number of points scored on one turn of a board game', v: 'pick', pool: [0, 1, 2, 3, 5, 10, 20] },
                        { w: 'the number of siblings of a randomly chosen student', v: 'cons', s: [0] },
                        { w: 'the change in a player’s score on one turn of a game', v: 'pick', pool: [-5, -3, -2, -1, 0, 1, 2, 4, 6, 10] },
                        { w: 'the number of customers in line when the bank opens', v: 'cons', s: [0, 1, 2] },
                    ]);
                    const k = rng.int(4, 5);
                    const s0 = ctx.v === 'cons' ? rng.pick(ctx.s) : 0;
                    const xs = ctx.v === 'cons' ? range(s0, s0 + k - 1) : rng.sample(ctx.pool, k).sort(byNum);
                    const ps = parts(rng, k, 100, 5);
                    const ev = sum(xs.map((x, i) => x * ps[i]));
                    const p = x => (x < 0 ? `(${x})` : x);
                    return mk(
                        R`Let \(x\) be ${ctx.w}. Its probability distribution is shown. What is the expected value of \(x\)?${distTable(xs.map(signed), ps.map(dec))}`,
                        CA.num(ev / 100),
                        chain('E(x)=', xs.map((x, i) => `${p(x)}(${dec(ps[i])})`), `=${CA.tex.num(ev / 100)}`) + '.',
                        { t: 'table', xs, ps, den: 100, ev: [ev, 100] });
                },
            },
            {
                id: 'ev-fair', name: 'Expected value of a fair die, spinner or card', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let vals, q, fig;
                    if (kind === 0) {
                        const n = rng.pick([4, 5, 6, 8]);
                        vals = range(1, n).map(() => rng.int(1, 12));
                        q = R`The spinner has ${n} equal sections. You score the number it lands on. What is the expected score?`;
                        fig = spinner(vals, { arrow: rng.int(0, 359) });
                    } else if (kind === 1) {
                        vals = range(1, 6).map(() => rng.int(0, 10)).sort(byNum);
                        q = R`A special fair six-sided die has faces ${vals.slice(0, -1).join(', ')} and ${vals[5]}. What is the expected value of one roll?`;
                    } else if (kind === 2) {
                        const n = rng.int(4, 7);
                        vals = range(1, n).map(() => rng.int(1, 20)).sort(byNum);
                        q = R`${n} cards show the numbers ${vals.slice(0, -1).join(', ')} and ${vals[n - 1]}. One card is drawn at random. What is the expected value of the number drawn?`;
                    } else {
                        const n = rng.pick([4, 6, 8, 10, 12, 20]), off = rng.pick([0, 0, 5, 10]);
                        vals = range(1 + off, n + off);
                        q = off ? R`A fair ${n}-sided die has faces numbered ${1 + off} to ${n + off}. What is the expected value of one roll?`
                            : R`A fair ${n}-sided die has faces numbered 1 to ${n}. What is the expected value of one roll?`;
                    }
                    const s = sum(vals), n = vals.length;
                    return mk(q + ' Give a fraction or a decimal.', CA.frac(s, n, '', { mixed: true }),
                        R`All ${n} outcomes are equally likely, so \(E=\frac{${vals.length > 8 ? `${vals[0]}+\dots+${vals[n - 1]}` : vals.join('+')}}{${n}}=\frac{${s}}{${n}}=${CA.tex.mixed(s, n)}\).`,
                        { t: 'fair', vals }, fig);
                },
            },
            {
                id: 'expected-count', name: 'Expected number of successes', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let q, n, pn, pd, words;
                    if (kind === 0) {
                        const ev = rng.pick([{ w: 'a 6', k: 1 }, { w: 'an even number', k: 3 }, { w: 'a number greater than 4', k: 2 }, { w: 'a 1 or a 2', k: 2 }, { w: 'a prime number', k: 3 }, { w: 'a number less than 6', k: 5 }, { w: 'a multiple of 3', k: 2 }]);
                        pn = ev.k; pd = 6; n = (6 / CA.gcd(ev.k, 6)) * rng.int(5, 60);
                        q = R`A fair die is rolled ${n} times. How many times would you expect to roll ${ev.w}?`; words = ev.w;
                    } else if (kind === 1) {
                        const c = rng.pick([['two coins are tossed together', 'both land heads', 1, 4], ['two coins are tossed together', 'exactly one lands heads', 2, 4], ['three coins are tossed together', 'all three match', 2, 8], ['a coin is tossed', 'it lands tails', 1, 2]]);
                        pn = c[2]; pd = c[3]; n = (pd / CA.gcd(pn, pd)) * rng.int(6, 50);
                        q = R`${cap(c[0])} ${n} times. In how many of those would you expect that ${c[1]}?`; words = c[1];
                    } else if (kind === 2) {
                        const pct = rng.pick([60, 65, 70, 75, 80, 85, 90]), name = rng.pick(NAMES);
                        pn = pct; pd = 100; n = (100 / CA.gcd(pct, 100)) * rng.int(1, 6);
                        q = R`${name} makes ${pct}% of free throws. How many baskets would you expect from ${n} free throws?`;
                    } else if (kind === 3) {
                        const pct = rng.pick([1, 2, 3, 4, 5, 6, 8]), item = rng.pick(['light bulbs', 'eggs', 'phone screens', 'apples', 'batteries']);
                        pn = pct; pd = 100; n = (100 / CA.gcd(pct, 100)) * rng.int(2, 12);
                        q = R`On average ${pct}% of ${item} from a factory are faulty. How many faulty ${item} would you expect in a batch of ${n}?`;
                    } else if (kind === 4) {
                        const N = rng.pick([5, 8, 10, 12]), k = rng.int(1, N - 1), col = rng.pick(COLORS);
                        pn = k; pd = N; n = (N / CA.gcd(k, N)) * rng.int(4, 30);
                        q = R`A spinner has ${N} equal sections and ${k} of them are ${col}. It is spun ${n} times. How many times would you expect it to land on ${col}?`;
                    } else {
                        const m2 = rng.pick([10, 20, 25]), ev = rng.pick([{ w: 'a prime number', t: x => x > 1 && range(2, x - 1).every(d => x % d) }, { w: 'a multiple of 5', t: x => x % 5 === 0 }, { w: 'a perfect square', t: x => CA.isSquare(x) }, { w: 'an odd number', t: x => x % 2 === 1 }]);
                        pn = range(1, m2).filter(ev.t).length; pd = m2; n = (m2 / CA.gcd(pn, m2)) * rng.int(3, 15);
                        q = R`Each of ${n} students picks a whole number from 1 to ${m2} at random. How many students would you expect to pick ${ev.w}?`;
                    }
                    return mk(q, CA.num(n * pn / pd), R`Expected number \(=np=${n}\times${fr(pn, pd)}=${n * pn / pd}\).`, { t: 'np', n, pn, pd, words });
                },
            },
            {
                id: 'odds-convert', name: 'Odds and probability', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 5);
                    const event = rng.pick(['their team wins the match', 'it rains tomorrow', 'the horse wins the race', 'a ticket wins a prize', 'the bus is late', 'the coin-op machine pays out']);
                    let a, b; do { a = rng.int(1, 12); b = rng.int(1, 12); } while (CA.gcd(a, b) !== 1 || a === b);
                    if (kind === 0) return mk(R`The odds in favor of the event "${event}" are \(${a}:${b}\). What is the probability of the event?`, CA.frac(a, a + b), R`In favor \(${a}:${b}\) means ${a} favorable to ${b} unfavorable, out of ${a + b}: \(P=${fr(a, a + b)}\).`, { t: 'oddsFor', a, b });
                    if (kind === 1) return mk(R`The odds against the event "${event}" are \(${a}:${b}\). What is the probability that it happens?`, CA.frac(b, a + b), R`Against \(${a}:${b}\) means ${a} unfavorable to ${b} favorable, out of ${a + b}: \(P=${fr(b, a + b)}\).`, { t: 'oddsAg', a, b });
                    if (kind === 2 || kind === 3) {
                        const n = a, d = a + b, favor = kind === 2;
                        return mk(R`The probability that ${event} is \(${fr(n, d)}\). What are the odds ${favor ? 'in favor of' : 'against'} it? Write them as a ratio in simplest form.`,
                            CA.ratio(favor ? [n, d - n] : [d - n, n]),
                            R`Out of ${d}, ${n} are favorable and ${d - n} are not, so the odds ${favor ? 'in favor' : 'against'} are \(${favor ? `${n}:${d - n}` : `${d - n}:${n}`}\).`, { t: 'p2odds', n, d, favor });
                    }
                    if (kind === 4) {
                        const pct = rng.pick([5, 10, 20, 25, 30, 40, 60, 75, 80, 90]), favor = rng.bool();
                        return mk(R`The weather forecast gives a ${pct}% chance that ${rng.pick(['it snows tomorrow', 'there is a thunderstorm on Saturday', 'it rains during the game'])}. What are the odds ${favor ? 'in favor of' : 'against'} this? Write them as a ratio in simplest form.`,
                            CA.ratio(favor ? [pct, 100 - pct] : [100 - pct, pct]),
                            R`${pct}% means ${pct} out of 100, so the odds ${favor ? 'in favor' : 'against'} are \(${favor ? `${pct}:${100 - pct}` : `${100 - pct}:${pct}`}\), simplified to \(${CA.ratio(favor ? [pct, 100 - pct] : [100 - pct, pct]).canon.replace(':', ' : ')}\).`, { t: 'p2odds', n: pct, d: 100, favor });
                    }
                    // a situation
                    const favor = rng.bool(), sit = rng.pick(['bag', 'die', 'deck']);
                    let w, f, tot;
                    if (sit === 'bag') { const [c1, c2] = rng.sample(COLORS, 2), x = rng.int(1, 12), y = rng.int(1, 12); w = R`A bag has ${x} ${c1} and ${y} ${c2} marbles. What are the odds ${favor ? 'in favor of' : 'against'} picking ${c1}?`; f = x; tot = x + y; }
                    else if (sit === 'die') { const s = rng.pick([6, 8, 10, 12, 20]), k = rng.int(1, s - 1); w = R`A fair ${s}-sided die is numbered 1 to ${s}. What are the odds ${favor ? 'in favor of' : 'against'} rolling a number greater than ${s - k}?`; f = k; tot = s; }
                    else { const ev = rng.pick([['a heart', 13], ['an ace', 4], ['a face card', 12], ['a red card', 26], ['a black king', 2], ['a club or a spade', 26], ['a number card from 2 to 10', 36]]); w = R`A card is drawn from a standard 52-card deck. What are the odds ${favor ? 'in favor of' : 'against'} drawing ${ev[0]}?`; f = ev[1]; tot = 52; }
                    return mk(w + ' Write them as a ratio in simplest form.', CA.ratio(favor ? [f, tot - f] : [tot - f, f]),
                        R`${f} favorable and ${tot - f} unfavorable outcomes: odds ${favor ? 'in favor' : 'against'} \(=${favor ? `${f}:${tot - f}` : `${tot - f}:${f}`}\), in simplest form \(${CA.ratio(favor ? [f, tot - f] : [tot - f, f]).canon.replace(':', ' : ')}\).`, { t: 'sitOdds', f, tot, favor });
                },
            },
            {
                id: 'game-winnings', name: 'Expected net gain of a game', level: 2,
                gen(rng) {
                    const ex = experiment(rng, ALL_KINDS), p = prizes(rng, ex), e = expPrize(ex, p), c = costFor(rng, e);
                    const lab = p.map(dol);
                    return mk(R`It costs ${dol(c)} to play a game. ${ex.text(lab)} What is your expected net gain per game?${LOSS}`,
                        money(e - c),
                        R`Expected prize \(=${evLine(ex, p)}\). Net gain \(=${tdol(e)}-${tdol(c)}=${tdol(e - c)}\) per game.`,
                        { t: 'game', kind: ex.kind, spec: ex.spec, prizes: p, cost: c, want: 'net' }, ex.fig && ex.fig(lab));
                },
            },
            {
                id: 'missing-prob', name: 'Fill in the table, then find E(x)', level: 2,
                gen(rng) {
                    const k = rng.int(4, 5), useFrac = rng.bool(0.45);
                    const D = useFrac ? rng.pick([8, 10, 12, 20]) : 100;
                    const ps = useFrac ? parts(rng, k, D, 1) : parts(rng, k, 100, 5);
                    if (useFrac && ps.some(x => x === 0)) return this.gen(rng);
                    const start = rng.pick([0, 0, 1, 2, 5, 10]), step = rng.pick([1, 1, 1, 2, 5]);
                    const xs = range(0, k - 1).map(i => start + i * step);
                    const miss = rng.int(0, k - 1);
                    const show = i => (i === miss ? '?' : useFrac ? m(fr(ps[i], D)) : dec(ps[i]));
                    const ev = sum(xs.map((x, i) => x * ps[i]));
                    const others = range(0, k - 1).filter(i => i !== miss);
                    const ctx = rng.pick(['the number of points scored on one spin of a prize wheel', 'the number of books a randomly chosen student borrows in a week', 'the number of red lights a bus meets on its route', 'the score on one throw at a target', 'the number of text messages a student gets in an hour']);
                    const pTex = i => (useFrac ? fr(ps[i], D) : dec(ps[i]));
                    return mk(
                        R`Let \(x\) be ${ctx}. One probability in the table is missing. Find the expected value of \(x\).${distTable(xs.map(String), range(0, k - 1).map(show))}`,
                        useFrac ? CA.frac(ev, D, '', { mixed: true }) : CA.num(ev / 100),
                        R`Missing probability \(=1-(${others.map(pTex).join('+')})=${pTex(miss)}\). Then ${chain('E(x)=', xs.map((x, i) => `${x}(${pTex(i)})`), `=${useFrac ? CA.tex.mixed(ev, D) : CA.tex.num(ev / 100)}`)}.`,
                        { t: 'table', xs, ps, den: D, ev: [ev, D] });
                },
            },
            {
                id: 'raffle', name: 'Raffle tickets', level: 2,
                gen(rng) {
                    for (;;) {
                        const N = rng.pick([100, 200, 250, 300, 400, 500, 800, 1000, 2000]), t = rng.pick([1, 2, 2, 5, 5, 10, 20]);
                        const G = rng.pick([50, 100, 150, 200, 250, 300, 500, 750, 1000, 2000]);
                        const n2 = rng.int(0, 4), S = rng.pick([10, 20, 25, 40, 50, 100]), n3 = rng.int(0, 10), T = rng.pick([5, 10, 15, 20]);
                        if (S >= G || T >= S) continue;
                        const tot = G + n2 * S + n3 * T;
                        if ((tot * 100) % N || tot >= N * t || tot * 5 < N * t) continue;
                        const e = tot * 100 / N, net = e - t * 100, kind = rng.int(0, 2), k = rng.int(2, 10);
                        const prizeList = [`one $${G} prize`, n2 ? `${n2 === 1 ? 'one' : n2} $${S} prize${n2 > 1 ? 's' : ''}` : '', n3 ? `${n3} $${T} prize${n3 > 1 ? 's' : ''}` : ''].filter(Boolean);
                        const prizeTxt = prizeList.length === 1 ? prizeList[0] : prizeList.slice(0, -1).join(', ') + ' and ' + prizeList[prizeList.length - 1];
                        const who = rng.pick(['A school club', 'A soccer team', 'A charity', 'The drama group', 'A animal shelter']).replace('A animal', 'An animal');
                        const intro = R`${who} sells ${N} raffle tickets at $${t} each, and all of them are sold. The prizes are ${prizeTxt}.`;
                        const totTex = [String(G), n2 ? `${n2}(${S})` : '', n3 ? `${n3}(${T})` : ''].filter(Boolean).join('+');
                        const base = R`Prize money \(=${totTex}=${tdol(tot * 100)}\); per ticket \(\frac{${tot}}{${N}}=${tdol(e)}\).`;
                        const chk = { t: 'raffle', N, t$: t, G, n2, S, n3, T, kind, k };
                        if (kind === 0) return mk(intro + R` What is the expected value of the prize money won by one ticket (ignoring its price)?`, money(e), base, chk);
                        if (kind === 1) return mk(intro + R` What is the expected net gain of buying one ticket?${LOSS}`, money(net), base + R` Net: \(${tdol(e)}-\$${t}=${tdol(net)}\).`, chk);
                        return mk(intro + R` You buy ${k} tickets. What is your expected net gain?${LOSS}`, money(k * net), base + R` Net per ticket \(${tdol(net)}\); for ${k} tickets \(${k}\times(${tdol(net)})=${tdol(k * net)}\).`, chk);
                    }
                },
            },
            {
                id: 'insurance', name: 'Insurance and warranties', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { plan: 'phone insurance', big: 'the phone is lost or destroyed', small: 'the screen needs repairing' },
                        { plan: 'bicycle theft insurance', big: 'the bike is stolen', small: 'the bike is damaged in a crash' },
                        { plan: 'a laptop warranty', big: 'the laptop must be replaced', small: 'the laptop needs a repair' },
                        { plan: 'travel insurance', big: 'the trip is cancelled', small: 'luggage is lost' },
                        { plan: 'concert ticket insurance', big: 'the customer cannot attend', small: 'the customer arrives late and gets a part refund' },
                    ]);
                    for (;;) {
                        const a = rng.pick([20, 25, 40, 50, 100, 200, 250, 400, 500]), A = rng.pick([100, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000]);
                        const two = rng.bool(0.5), pb = rng.int(1, 9), B = rng.pick([40, 50, 60, 80, 100, 120, 150, 200]);
                        if ((A * 100) % a || (two && B >= A)) continue;
                        const e = A * 100 / a + (two ? B * pb : 0);   // B × pb% in cents is B·pb
                        const P = Math.ceil(e / 100) + rng.int(3, 60);
                        const profit = P * 100 - e, kind = rng.int(0, 2), n = rng.pick([100, 200, 500, 1000, 2000, 5000]);
                        const claims = R`There is a 1 in ${a} chance that ${ctx.big}, and then the company pays $${A}` + (two ? R`; there is a ${pb}% chance that ${ctx.small}, and then it pays $${B}` : '') + '.';
                        const q0 = R`A company sells ${ctx.plan} for $${P} a year. ${claims} `;
                        const sol0 = R`Expected payout \(=\frac{${A}}{${a}}${two ? R`+${B}(0.0${pb})` : ''}=${tdol(e)}\) per policy.`;
                        const chk = { t: 'ins', a, A, two, pb, B, P, kind, n };
                        if (kind === 0) return mk(q0 + 'What is the company’s expected profit per policy?', money(profit), sol0 + R` Profit \(=\$${P}-${tdol(e)}=${tdol(profit)}\).`, chk);
                        if (kind === 1) return mk(q0 + `If it sells ${n} policies, what total profit should it expect?`, money(n * profit), sol0 + R` Profit per policy \(${tdol(profit)}\); \(${n}\times${tdol(profit)}=${tdol(n * profit)}\).`, chk);
                        return mk(q0 + `What is the customer’s expected net gain from buying one policy?${LOSS}`, money(-profit), sol0 + R` The customer pays $${P}, so expects \(${tdol(e)}-\$${P}=${tdol(-profit)}\).`, chk);
                    }
                },
            },
            {
                id: 'fair-price', name: 'What is a fair price to play?', level: 2,
                gen(rng) {
                    const ex = experiment(rng, ALL_KINDS), p = prizes(rng, ex), e = expPrize(ex, p), lab = p.map(dol);
                    const who = rng.pick(['A school fair', 'A carnival booth', 'A game at a fundraiser', 'An arcade']);
                    return mk(R`${who} runs this game: ${ex.text(lab)} What should it cost to play for the game to be fair?`,
                        money(e),
                        R`Fair price = expected prize \(=${evLine(ex, p)}\).`,
                        { t: 'game', kind: ex.kind, spec: ex.spec, prizes: p, cost: 0, want: 'prize' }, ex.fig && ex.fig(lab));
                },
            },
            {
                id: 'compare-games', name: 'Which game is better?', level: 2,
                gen(rng) {
                    for (;;) {
                        const [k1, k2] = rng.sample(ALL_KINDS.filter(k => k !== 'spinner'), 2);
                        const A = experiment(rng, [k1]), B = experiment(rng, [k2]);
                        const pA = prizes(rng, A), pB = prizes(rng, B), eA = expPrize(A, pA), eB = expPrize(B, pB);
                        const cA = costFor(rng, eA), cB = costFor(rng, eB), nA = eA - cA, nB = eB - cB;
                        if (Math.abs(nA - nB) < 10) continue;
                        const better = nA > nB ? 'Game A' : 'Game B';
                        const q = R`<strong>Game A</strong> costs ${dol(cA)} to play. ${A.text(pA.map(dol))}<br><strong>Game B</strong> costs ${dol(cB)} to play. ${B.text(pB.map(dol))}<br>`;
                        const sol = R`Game A: \(${evLine(A, pA)}\), net \(${tdol(nA)}\). Game B: \(${evLine(B, pB)}\), net \(${tdol(nB)}\).`;
                        const chk = { t: 'cmp', A: { kind: A.kind, spec: A.spec, prizes: pA, cost: cA }, B: { kind: B.kind, spec: B.spec, prizes: pB, cost: cB } };
                        if (rng.bool(0.55)) {
                            return mk(q + 'In the long run, which game is better for the player?',
                                CA.mc(rng, better, [better === 'Game A' ? 'Game B' : 'Game A', 'Both games are equally good in the long run', 'You cannot tell without playing many times']),
                                sol + ` ${better} has the higher expected net gain.`, { ...chk, want: 'which' });
                        }
                        return mk(q + 'By how much per game is the expected net gain of the better game higher?',
                            money(Math.abs(nA - nB)), sol + R` Difference \(=${tdol(Math.abs(nA - nB))}\).`, { ...chk, want: 'diff' });
                    }
                },
            },
            {
                id: 'expected-total', name: 'Expected totals over many tries', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const ex = experiment(rng, ALL_KINDS), p = prizes(rng, ex), e = expPrize(ex, p), c = costFor(rng, e), n = rng.pick([10, 20, 30, 40, 50, 60, 100]);
                        const lab = p.map(dol);
                        return mk(R`It costs ${dol(c)} to play a game. ${ex.text(lab)} If you play ${n} times, what total net gain should you expect?${LOSS}`,
                            money(n * (e - c)),
                            R`Expected prize \(=${evLine(ex, p)}\), so the net per game is \(${tdol(e)}-${tdol(c)}=${tdol(e - c)}\). Over ${n} games: \(${tdol(n * (e - c))}\).`,
                            { t: 'game', kind: ex.kind, spec: ex.spec, prizes: p, cost: c, want: 'net', times: n }, ex.fig && ex.fig(lab));
                    }
                    if (kind === 1) {
                        const c = rng.pick([3, 4, 5]), a = rng.int(1, 5), b = rng.int(0, 2), n = c * rng.int(2, 10);
                        if (b === 0 && a === 1) return this.gen(rng);
                        const tot = n * (a - b * (c - 1)) / c;
                        return mk(R`A quiz has multiple-choice questions with ${c} choices each. A correct answer scores ${a} point${a > 1 ? 's' : ''}${b ? ` and a wrong answer loses ${b} point${b > 1 ? 's' : ''}` : ' and a wrong answer scores 0'}. A student guesses at random on ${n} questions. What is the expected total score from these guesses?`,
                            CA.num(tot),
                            R`Per question: \(\frac{1}{${c}}(${a})+\frac{${c - 1}}{${c}}(${-b})=${fr(a - b * (c - 1), c)}\). For ${n} questions: \(${n}\times${fr(a - b * (c - 1), c)}=${tot}\).`,
                            { t: 'quiz', c, a, b, n });
                    }
                    const n2 = rng.int(8, 30), p2 = rng.pick([40, 45, 50, 55, 60]), n3 = rng.int(4, 20), p3 = rng.pick([25, 30, 35, 40]);
                    const tot = 2 * n2 * p2 + 3 * n3 * p3, name = rng.pick(NAMES);
                    return mk(R`${name} makes ${p2}% of two-point shots and ${p3}% of three-point shots. In a season ${name} attempts ${n2} two-point shots and ${n3} three-point shots. How many points should ${name} expect to score from these shots?`,
                        CA.num(tot / 100),
                        R`Two-pointers: \(${n2}\times${dec(p2)}\times2=${CA.tex.num(2 * n2 * p2 / 100)}\). Three-pointers: \(${n3}\times${dec(p3)}\times3=${CA.tex.num(3 * n3 * p3 / 100)}\). Total \(${CA.tex.num(tot / 100)}\).`,
                        { t: 'hoops', n2, p2, n3, p3 });
                },
            },
            {
                id: 'fair-prize', name: 'Find the prize that makes a game fair', level: 3,
                gen(rng) {
                    for (;;) {
                        const ex = experiment(rng, ['die', 'bag', 'coins2', 'coins3', 'cards', 'dice2', 'dice2']);
                        const [k1, k2] = ex.ks, N = ex.N;
                        const x = rng.int(4, ex.N >= 36 ? 60 : 30) * 100, B = rng.int(1, 8) * 100;
                        if (B >= x) continue;
                        const tot = k1 * x + k2 * B;                     // cents over N games
                        if (tot % N || (tot / N) % 25) continue;
                        const c = tot / N;
                        return mk(R`It costs ${dol(c)} to play a game. ${ex.text([R`$\(x\)`, dol(B)])} What value of \(x\) makes the game fair?`,
                            money(x),
                            R`Fair: expected prize = cost, so \(\frac{${k1}}{${N}}x+\frac{${k2}}{${N}}(${tdol(B)})=${tdol(c)}\). Multiply by ${N}: \(${k1}x+${k2 * B / 100}=${N * c / 100}\), so \(x=${tdol(x)}\).`,
                            { t: 'fairPrize', kind: ex.kind, spec: ex.spec, B, cost: c });
                    }
                },
            },
            {
                id: 'ev-enumerate', name: 'Expected value by listing outcomes', level: 3,
                gen(rng) {
                    if (rng.bool(0.2)) {
                        const n = rng.int(3, 5), f = rng.pick([
                            { w: 'the number of heads multiplied by the number of tails', t: h => h * (n - h) },
                            { w: 'the square of the number of heads', t: h => h * h },
                            { w: '2 points for each head, minus 1 point for each tail', t: h => 2 * h - (n - h) },
                        ]);
                        let s = 0; for (let mask = 0; mask < 2 ** n; mask++) { let h = 0; for (let i = 0; i < n; i++) if (mask >> i & 1) h++; s += f.t(h); }
                        return mk(R`${n} fair coins are tossed. Your score is ${f.w}. What is the expected score? Give a fraction or a decimal.`,
                            CA.frac(s, 2 ** n, '', { mixed: true }),
                            R`List the ${2 ** n} equally likely results by number of heads (\(h\) heads happens \(\binom{${n}}{h}\) ways), add up the scores to get ${s}, and divide: \(\frac{${s}}{${2 ** n}}=${CA.tex.mixed(s, 2 ** n)}\).`,
                            { t: 'coins', n, f: f.w });
                    }
                    const [s1, s2] = rng.pick([[6, 6], [6, 6], [4, 6], [6, 8], [4, 4], [8, 8], [4, 8], [6, 10]]);
                    const f = rng.pick([
                        { id: 'max', w: 'the larger of the two numbers (if they are equal, that number)', t: (a, b) => Math.max(a, b) },
                        { id: 'min', w: 'the smaller of the two numbers (if they are equal, that number)', t: (a, b) => Math.min(a, b) },
                        { id: 'diff', w: 'the positive difference between the two numbers (0 if they are equal)', t: (a, b) => Math.abs(a - b) },
                        { id: 'prod', w: 'the product of the two numbers', t: (a, b) => a * b },
                        { id: 'sum0', w: 'the sum of the two numbers, except that doubles score 0', t: (a, b) => (a === b ? 0 : a + b) },
                        { id: 'even', w: 'the number of even numbers showing', t: (a, b) => (a % 2 === 0) + (b % 2 === 0) },
                        { id: 'bonus', w: 'the sum of the two numbers, plus a 10-point bonus for doubles', t: (a, b) => a + b + (a === b ? 10 : 0) },
                    ]);
                    let s = 0; for (let a = 1; a <= s1; a++) for (let b = 1; b <= s2; b++) s += f.t(a, b);
                    const dice = s1 === s2 ? `two fair ${s1}-sided dice (numbered 1 to ${s1})` : `a fair ${s1}-sided die (1 to ${s1}) and a fair ${s2}-sided die (1 to ${s2})`;
                    return mk(R`You roll ${dice}. Your score is ${f.w}. What is the expected score? Give a fraction or a decimal.`,
                        CA.frac(s, s1 * s2, '', { mixed: true }),
                        R`Make a ${s1}-by-${s2} table of the ${s1 * s2} equally likely outcomes and write the score in each cell. The scores add up to ${s}, so \(E=\frac{${s}}{${s1 * s2}}=${CA.tex.mixed(s, s1 * s2)}\).`,
                        { t: 'dice', s1, s2, f: f.id });
                },
            },
            {
                id: 'odds-payout', name: 'Payouts, odds and fair bets', level: 3,
                gen(rng) {
                    const EVENTS = [
                        ...range(2, 12).map(s => ({ w: `a sum of ${s} with two dice`, f: 6 - Math.abs(s - 7), N: 36 })),
                        { w: 'doubles with two dice', f: 6, N: 36 }, { w: 'a sum of 10 or more with two dice', f: 6, N: 36 },
                        { w: 'a 6 on one die', f: 1, N: 6 }, { w: 'a 1 or a 2 on one die', f: 2, N: 6 },
                        { w: 'an ace from a standard deck', f: 4, N: 52 }, { w: 'a heart from a standard deck', f: 13, N: 52 }, { w: 'a face card from a standard deck', f: 12, N: 52 },
                        { w: 'one chosen number on a wheel with 38 equal slots', f: 1, N: 38 }, { w: 'one of 4 chosen numbers on a wheel with 38 equal slots', f: 4, N: 38 },
                        { w: 'one chosen number on a wheel with 37 equal slots', f: 1, N: 37 }, { w: 'one of 6 chosen numbers on a wheel with 37 equal slots', f: 6, N: 37 },
                        { w: 'one chosen number on a wheel with 20 equal slots', f: 1, N: 20 }, { w: 'one of 3 chosen numbers on a wheel with 20 equal slots', f: 3, N: 20 },
                    ];
                    const ev = rng.pick(EVENTS), { f, N } = ev;
                    if (rng.bool(0.4)) {
                        if ((N - f) % f) return this.gen(rng);
                        const X = (N - f) / f;
                        return mk(R`A game pays "\(X\) to 1" on a bet on ${ev.w}: if you win, you get \(X\) times your bet as profit (and keep your bet); if you lose, you lose your bet. What value of \(X\) makes the bet fair?`,
                            CA.num(X),
                            R`\(P(\text{win})=${fr(f, N)}\), so the odds against are \(${N - f}:${f}=${X}:1\). A fair payout equals the odds against: \(X=${X}\).`,
                            { t: 'fairPay', f, N });
                    }
                    for (;;) {
                        const fair = (N - f) / f, X = Math.max(1, Math.floor(fair * rng.pick([0.5, 0.6, 0.7, 0.8, 0.9, 0.95])) - (rng.bool(0.3) ? 1 : 0));
                        const bet = rng.pick([1, 2, 4, 5, 10, 12, 18, 20, 36, 38, 37, 52, 26, 100]);
                        const num = 100 * bet * (X * f - (N - f));
                        if (num % N || X >= fair) continue;
                        const e = num / N;
                        return mk(R`A game pays ${X} to 1 on a bet on ${ev.w}: a win gives you ${X} times your bet as profit (you keep your bet), a loss loses your bet. You bet $${bet}. What is your expected net gain?${LOSS}`,
                            money(e),
                            R`\(P(\text{win})=${fr(f, N)}\). \(E=${fr(f, N)}(${X}\times${bet})-${fr(N - f, N)}(${bet})=${tdol(e)}\).`,
                            { t: 'payout', f, N, X, bet });
                    }
                },
            },
            {
                id: 'fair-bag', name: 'How many marbles make it fair?', level: 3,
                gen(rng) {
                    const [c1, c2] = rng.sample(COLORS, 2), kind = rng.int(0, 2), name = rng.pick(NAMES);
                    for (;;) {
                        if (kind === 0) {
                            const r = rng.int(2, 12), a = rng.int(1, 10), b = rng.int(1, 6);
                            if ((r * a) % b || a === b) continue;
                            const B = r * a / b;
                            return mk(R`A bag has ${r} ${c1} marbles and some ${c2} marbles. ${name} draws one at random: ${c1} wins $${a}, ${c2} loses $${b}. How many ${c2} marbles must be in the bag for the game to be fair?`,
                                CA.num(B), R`Fair: \(\frac{${r}}{${r}+n}(${a})-\frac{n}{${r}+n}(${b})=0\), so \(${r * a}=${b}n\) and \(n=${B}\).`, { t: 'bagWL', r, a, b, unknown: 'other' });
                        }
                        if (kind === 1) {
                            const Bc = rng.int(3, 20), a = rng.int(1, 10), b = rng.int(1, 5);
                            if ((Bc * b) % a || a === b) continue;
                            const r = Bc * b / a;
                            return mk(R`A bag has ${Bc} ${c2} marbles and some ${c1} marbles. ${name} draws one at random: ${c1} wins $${a}, ${c2} loses $${b}. How many ${c1} marbles must be in the bag for the game to be fair?`,
                                CA.num(r), R`Fair: the winnings balance the losses over a whole bag: \(${a}n=${b}\times${Bc}\), so \(n=${r}\).`, { t: 'bagWL', r, a, b, B: Bc, unknown: 'win' });
                        }
                        const r = rng.int(1, 8), c = rng.pick([1, 2, 3, 4, 5]), W = c + rng.int(1, 12);
                        if ((r * (W - c)) % c) continue;
                        const B = r * (W - c) / c;
                        return mk(R`It costs $${c} to play. A bag has ${r} ${c1} marble${r > 1 ? 's' : ''} and some ${c2} marbles. Draw one at random: if it is ${c1} you are handed a prize of $${W}; if it is ${c2} you get nothing. How many ${c2} marbles make the game fair?`,
                            CA.num(B), R`Fair: expected prize = cost, \(\frac{${r}}{${r}+n}\times${W}=${c}\), so \(${r * W}=${c}(${r}+n)\), giving \(n=${B}\).`, { t: 'bagCost', r, c, W });
                    }
                },
            },
        ],

        assignment: [
            ['ev-table', 4], ['ev-fair', 4], ['expected-count', 4], ['odds-convert', 3],
            ['game-winnings', 5], ['missing-prob', 3], ['raffle', 3], ['insurance', 3], ['fair-price', 3], ['compare-games', 3], ['expected-total', 3],
            ['fair-prize', 3], ['ev-enumerate', 3], ['odds-payout', 3], ['fair-bag', 3],
        ],
    });
})();
