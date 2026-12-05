/* Math Olympiad — Session 3: Guess & Check: Sum-and-Difference and Two-Kind Problems */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const cm = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const NAMES = ['Mia', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha'];
    const money = c => (c % 100 ? `$${(c / 100).toFixed(2)}` : `$${c / 100}`);           // cents → "$1.40"
    const usd = c => CA.num(c / 100, '$');
    const TIMES = ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times', 'seven times'];
    const COIN = { 1: ['penny', 'pennies'], 5: ['nickel', 'nickels'], 10: ['dime', 'dimes'], 25: ['quarter', 'quarters'] };

    /** A problem.  `chk` holds the givens for the independent checker outside the repo; it never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** Bar model: rows of [label, units, extra] — `units` equal boxes plus an `extra` piece. */
    function barFig(rows, opt = {}) {
        const u = opt.unit || 34, ex = opt.extra || 24;
        let b = '', y = 8;
        for (const [label, units, extra, exLabel] of rows) {
            b += F.text(52, y + 15, label, { size: 12, anchor: 'end' });
            for (let i = 0; i < units; i++) b += F.rect(58 + i * u, y, u, 22, { fill: FILL });
            if (extra) {
                b += F.rect(58 + units * u, y, ex, 22, { fill: SHADE });
                if (exLabel) b += F.text(58 + units * u + ex / 2, y + 15, exLabel, { size: 11 });
            }
            y += 30;
        }
        if (opt.brace) {
            const w = Math.max(...rows.map(r => r[1] * u + (r[2] ? ex : 0)));
            b += F.path(`M${58 + w + 6} 8 Q${58 + w + 14} 8 ${58 + w + 14} ${8 + (y - 14) / 2} Q${58 + w + 14} ${y - 8} ${58 + w + 6} ${y - 8}`, { stroke: ACCENT, width: 1.3 });
            b += F.text(58 + w + 20, 8 + (y - 8) / 2 + 4, opt.brace, { size: 12, anchor: 'start', fill: ACCENT });
            return F.svg(Math.min(300, 58 + w + 24 + opt.brace.length * 7), y, b, { label: 'bar model' });
        }
        return F.svg(60 + Math.max(...rows.map(r => r[1] * u + (r[2] ? ex : 0))) + 6, y, b, { label: 'bar model' });
    }

    // ── Values used by the tutorial and examples ─────────────────────────
    const X1 = { T: 48, D: 6 };                               // students, 6 more girls
    const X3 = { H: 20, L: 56, a: 2, b: 4 };                  // chickens and goats
    const X3goats = (X3.L - X3.a * X3.H) / (X3.b - X3.a);
    const X4 = { more: 4, V: 130 };                           // nickels and dimes, 4 more dimes, $1.30
    const X4n = (X4.V - 10 * X4.more) / 15;
    const X5 = { N: 25, p: 4, q: 1, S: 70 };
    const X5w = (X5.p * X5.N - X5.S) / (X5.p + X5.q);
    const X6 = { p: 3, q: 5, T: 62, T2: 50 };                 // pens $3, notebooks $5
    const X6sum = (X6.T + X6.T2) / (X6.p + X6.q), X6diff = (X6.T - X6.T2) / (X6.q - X6.p);
    const X6pens = (X6sum - X6diff) / 2;

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'sum-diff': p => (p.chk.T === 63 && p.chk.D === 5) || (p.chk.T === 163 && p.chk.D === 19),
        'coins-more': (p, t) => /nickels/.test(t) && /\$1\.40/.test(t) && /\b5 more dimes/.test(t),
        'thick-thin': (p, t) => /\b10 cm\b/.test(t) && /\b2 cm\b/.test(t) && /\b(6|22) of them\b/.test(t) && /\b(28|140) cm\b/.test(t),
        'three-groups': (p, t) => /\b24\b/.test(t) && /twice as many/.test(t) && /three times as many/.test(t),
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
        id: 3,

        tutorial: [
            {
                h: 'Guess, check, adjust',
                html: R`
                <p><strong>Guess and check</strong> is a real problem-solving strategy, not cheating — as long as
                   your guesses get <em>smarter</em> each time. The plan:</p>
                <ol>
                    <li><strong>Guess</strong> a reasonable answer.</li>
                    <li><strong>Check</strong> it against every condition in the problem.</li>
                    <li><strong>Adjust</strong>: was the guess too big or too small, and by how much? Use that to make
                        a better guess.</li>
                </ol>
                <p><em>A class has 31 students. There are 5 more girls than boys. How many boys?</em></p>
                <table>
                    <tr><th>Boys (guess)</th><th>Girls (5 more)</th><th>Total</th><th>Check</th></tr>
                    <tr><td>10</td><td>15</td><td>25</td><td>6 too few</td></tr>
                    <tr><td>15</td><td>20</td><td>35</td><td>4 too many</td></tr>
                    <tr><td>13</td><td>18</td><td>31</td><td>✓</td></tr>
                </table>
                <p>Notice: one more boy adds <strong>2</strong> to the total (one boy and one girl). The first guess
                   was 6 short, so we needed \(6\div2=3\) more boys: \(10+3=13\). The table taught us the shortcut.</p>
                <div class="ca-key"><strong>Key idea.</strong> Keep your guesses in a table. Watch how much the
                   result changes each time you change the guess by 1 — then you can jump straight to the answer.</div>`,
            },
            {
                h: 'Sum and difference',
                html: R`
                <p>Whenever you know the <strong>total</strong> of two amounts and their <strong>difference</strong>,
                   draw two bars:</p>
                ${F.row(barFig([['boys', 3, 0], ['girls', 3, 1, '+5']], { brace: '31 in all' }))}
                <p>Take the extra 5 away and the two bars are equal: \(31-5=26\), so each short bar is
                   \(26\div2=13\). That is the number of boys, and the girls are \(13+5=18\).</p>
                <div class="ca-formula">\[ \text{smaller} = (\text{sum}-\text{difference})\div2 \] \[ \text{larger} = (\text{sum}+\text{difference})\div2 \]</div>
                <div class="ca-warn"><strong>Classic mistake:</strong> halving first. \(31\div2=15.5\), then "girls are
                   \(15.5+5\)" gives a total of 36, not 31. Remove the difference <em>before</em> you halve.
                   Always check: \(13+18=31\) ✓ and \(18-13=5\) ✓.</div>`,
            },
            {
                h: '"Times as many": count the parts',
                html: R`
                <p><em>A toy box holds 42 toys. There are twice as many cars as dolls and four times as many
                   blocks as dolls. How many dolls?</em> Let one doll-bar be one <strong>part</strong>:</p>
                ${F.row(barFig([['dolls', 1, 0], ['cars', 2, 0], ['blocks', 4, 0]], { unit: 28, brace: '42' }))}
                <p>Altogether there are \(1+2+4=7\) equal parts, so one part is \(42\div7=6\) dolls. Then there are
                   12 cars and 24 blocks. Check: \(6+12+24=42\) ✓.</p>
                <div class="ca-tip">If a group is "3 times as many <em>and 2 more</em>", take the 2 extra away from
                   the total first, then divide by the number of parts — just like the difference in the last
                   section.</div>`,
            },
            {
                h: 'Two kinds: heads and legs',
                html: R`
                <p><em>A farm has chickens and goats: 20 heads and 56 legs. How many goats?</em></p>
                <p><strong>Guess and check:</strong></p>
                <table>
                    <tr><th>Goats</th><th>Chickens</th><th>Legs</th><th>Check</th></tr>
                    <tr><td>5</td><td>15</td><td>\(20+30=50\)</td><td>6 too few</td></tr>
                    <tr><td>6</td><td>14</td><td>\(24+28=52\)</td><td>4 too few</td></tr>
                    <tr><td>8</td><td>12</td><td>\(32+24=56\)</td><td>✓</td></tr>
                </table>
                <p>Each goat that replaces a chicken adds \(4-2=2\) legs. That gives a faster method:</p>
                <div class="ca-key"><strong>Pretend they are all one kind.</strong> If all 20 were chickens there
                   would be \(20\times2=40\) legs. We have \(56-40=16\) extra legs. Each swap (chicken → goat) adds 2
                   legs, so there are \(16\div2=8\) goats and 12 chickens.</div>
                <p>The same idea works for bicycles and tricycles (wheels), spiders and beetles (8 and 6 legs),
                   adult and child tickets (prices), thick and thin books (thickness), and points on a test.</p>
                <div class="ca-warn">After pretending "all chickens", the number you get is the number of the
                   <em>other</em> kind (goats). Many students give the wrong one — reread the question.</div>`,
            },
            {
                h: 'Coins',
                html: R`
                <p>Coins are a two-kind problem where "legs" are cents. Work in cents to avoid decimals.</p>
                <p><strong>Equal numbers.</strong> Lin has the same number of nickels and dimes, worth $1.80. Bundle
                   one nickel with one dime: each bundle is worth 15¢. \(180\div15=12\) bundles, so 12 nickels and
                   12 dimes.</p>
                <p><strong>"More of one kind".</strong> Raj has 4 more dimes than nickels, worth $1.30 in all. Put
                   the 4 extra dimes aside: they are worth 40¢. The rest, 90¢, is made of equal numbers of nickels and
                   dimes: \(90\div15=6\) bundles. So 6 nickels and \(6+4=10\) dimes. Check:
                   \(30+100=130\)¢ ✓.</p>
                <div class="ca-tip"><strong>Set the extra aside first</strong>, then the rest is "equal numbers".
                   This is the sum-and-difference idea again.</div>`,
            },
            {
                h: 'Smarter checking: scores and swaps',
                html: R`
                <p><strong>Tests with a penalty.</strong> A quiz has 25 questions: +4 for a right answer, −1 for a
                   wrong one. Ana answered all of them and scored 70. If all 25 were right she'd have 100. Each wrong
                   answer loses the 4 points <em>and</em> costs 1 more: \(4+1=5\) points. She lost \(100-70=30\), so
                   \(30\div5=6\) were wrong and 19 right. Check: \(19\times4-6=70\) ✓.</p>
                <p><strong>Swapped amounts.</strong> Pens cost $3 and notebooks $5. Joe paid $62. Had he swapped the
                   numbers of pens and notebooks he would have paid $50. Add the two bills: every pen and notebook was
                   bought once at $3 and once at $5, so \((\text{pens}+\text{notebooks})\times8=112\): 14 items.
                   Subtract the bills: \((\text{notebooks}-\text{pens})\times2=12\), so 6 more notebooks than pens.
                   Sum 14, difference 6: \((14-6)\div2=4\) pens and 10 notebooks.</p>
                <div class="ca-key">Turn a hard problem into a <strong>sum and a difference</strong> — then the bar
                   model finishes it.</div>`,
            },
            {
                h: 'Checklist and classic traps',
                html: R`
                <ul>
                    <li>Make a table of guesses; notice how much one step changes the result.</li>
                    <li>Sum and difference: smaller \(=(\text{sum}-\text{difference})\div2\).</li>
                    <li>"Times as many": count equal parts; take away any "and 3 more" first.</li>
                    <li>Two kinds: pretend all are one kind, find the shortfall, divide by the difference per item.</li>
                    <li>Coins: work in cents; set extra coins aside; bundle equal numbers.</li>
                    <li>Answer the question asked — the right kind (goats, not chickens), the right unit.</li>
                    <li>Always check your answer in <em>every</em> condition of the problem.</li>
                </ul>`,
            },
        ],

        summary: [
            { topic: 'Guess and check', points: [
                'Guess, check against every condition, adjust.',
                'Keep a table; see how much the result moves per step.',
            ] },
            { topic: 'Sum and difference', points: [
                R`Smaller \(=(\text{sum}-\text{difference})\div2\), larger \(=(\text{sum}+\text{difference})\div2\).`,
                'Times as many: total ÷ number of equal parts.',
            ] },
            { topic: 'Two-kind problems', points: [
                'Heads and legs, wheels, tickets, coins, thick and thin, test scores.',
                'Pretend all are one kind; extra ÷ difference per item = number of the other kind.',
                'Coins: set the extra coins aside, then bundle.',
            ] },
        ],

        examples: [
            {
                title: 'Sum and difference',
                q: `A school club has ${X1.T} members. There are ${X1.D} more girls than boys. How many boys are in the club?`,
                fig: barFig([['boys', 3, 0], ['girls', 3, 1, `+${X1.D}`]], { brace: `${X1.T} in all` }),
                steps: [
                    R`Take the extra ${X1.D} girls away: \(${X1.T}-${X1.D}=${X1.T - X1.D}\). Now boys and girls are equal.`,
                    R`Boys \(=${X1.T - X1.D}\div2=${(X1.T - X1.D) / 2}\), girls \(=${(X1.T - X1.D) / 2}+${X1.D}=${(X1.T + X1.D) / 2}\).`,
                    R`Check: \(${(X1.T - X1.D) / 2}+${(X1.T + X1.D) / 2}=${X1.T}\) ✓, difference ${X1.D} ✓.`,
                ],
                answer: R`${(X1.T - X1.D) / 2} boys`,
            },
            {
                title: 'Times as many',
                q: 'A pet shop has 45 fish, hamsters and rabbits. There are 3 times as many fish as rabbits, and 5 more hamsters than rabbits. How many rabbits are there?',
                fig: barFig([['rabbits', 1, 0], ['hamsters', 1, 1, '+5'], ['fish', 3, 0]], { unit: 30, brace: '45' }),
                steps: [
                    R`Let one rabbit-bar be one part. Fish are 3 parts, hamsters are 1 part and 5 more.`,
                    R`Take the 5 extra hamsters away: \(45-5=40\) is \(1+1+3=5\) equal parts.`,
                    R`One part \(=40\div5=8\). Check: 8 rabbits, 13 hamsters, 24 fish: \(8+13+24=45\) ✓.`,
                ],
                answer: R`8 rabbits`,
            },
            {
                title: 'Heads and legs',
                q: `A farmer has chickens and goats. Together they have ${X3.H} heads and ${X3.L} legs. How many goats are there?`,
                steps: [
                    R`Pretend all ${X3.H} are chickens: \(${X3.H}\times${X3.a}=${X3.H * X3.a}\) legs.`,
                    R`That is \(${X3.L}-${X3.H * X3.a}=${X3.L - X3.H * X3.a}\) legs too few. Each goat instead of a chicken adds \(${X3.b}-${X3.a}=${X3.b - X3.a}\) legs.`,
                    R`Goats \(=${X3.L - X3.H * X3.a}\div${X3.b - X3.a}=${X3goats}\), chickens \(=${X3.H - X3goats}\). Check: \(${X3goats}\times4+${X3.H - X3goats}\times2=${X3.L}\) ✓.`,
                ],
                answer: R`${X3goats} goats`,
            },
            {
                title: 'Nickels and dimes',
                q: `Raj has nickels and dimes worth ${money(X4.V)} in all. He has ${X4.more} more dimes than nickels. How many nickels does he have?`,
                steps: [
                    R`Work in cents: ${X4.V}¢. Set the ${X4.more} extra dimes aside: \(${X4.more}\times10=${X4.more * 10}\)¢.`,
                    R`The remaining \(${X4.V}-${X4.more * 10}=${X4.V - 10 * X4.more}\)¢ is made of equal numbers of nickels and dimes: bundles of \(5+10=15\)¢.`,
                    R`\(${X4.V - 10 * X4.more}\div15=${X4n}\) bundles, so ${X4n} nickels and \(${X4n}+${X4.more}=${X4n + X4.more}\) dimes. Check: \(${5 * X4n}+${10 * (X4n + X4.more)}=${X4.V}\)¢ ✓.`,
                ],
                answer: R`${X4n} nickels`,
            },
            {
                title: 'A test with a penalty',
                q: `A quiz has ${X5.N} questions. Each right answer scores ${X5.p} points and each wrong answer loses ${X5.q} point. Ana answered every question and scored ${X5.S}. How many did she get right?`,
                steps: [
                    R`If all were right: \(${X5.N}\times${X5.p}=${X5.N * X5.p}\) points. She is \(${X5.N * X5.p}-${X5.S}=${X5.N * X5.p - X5.S}\) points short.`,
                    R`Each wrong answer costs the ${X5.p} points she missed plus the ${X5.q} she lost: ${X5.p + X5.q} points.`,
                    R`Wrong \(=${X5.N * X5.p - X5.S}\div${X5.p + X5.q}=${X5w}\), right \(=${X5.N}-${X5w}=${X5.N - X5w}\). Check: \(${X5.N - X5w}\times${X5.p}-${X5w}=${X5.S}\) ✓.`,
                ],
                answer: R`${X5.N - X5w} right`,
            },
            {
                title: 'Swapped by mistake',
                q: `Pens cost $${X6.p} each and notebooks cost $${X6.q} each. Joe bought some of each and paid $${X6.T}. If he had swapped the numbers of pens and notebooks, he would have paid $${X6.T2}. How many pens did he buy?`,
                steps: [
                    R`Add both bills: each item is paid once at $${X6.p} and once at $${X6.q}, so \((\text{pens}+\text{notebooks})\times${X6.p + X6.q}=${X6.T + X6.T2}\): ${X6sum} items.`,
                    R`Subtract the bills: \((\text{notebooks}-\text{pens})\times${X6.q - X6.p}=${X6.T - X6.T2}\), so there are ${X6diff} more notebooks.`,
                    R`Sum ${X6sum}, difference ${X6diff}: pens \(=(${X6sum}-${X6diff})\div2=${X6pens}\), notebooks ${X6sum - X6pens}. Check: \(${X6pens}\times${X6.p}+${X6sum - X6pens}\times${X6.q}=${X6.T}\) ✓.`,
                ],
                answer: R`${X6pens} pens`,
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'sum-diff', name: 'Sum and difference', level: 1,
                gen(rng) {
                    const small = rng.int(6, 120), D = rng.int(2, 30), T = 2 * small + D, ctx = rng.int(0, 4), askBig = rng.bool();
                    const C = [
                        ['boys', 'girls', `There are ${T} students in a school band. There are ${D} more girls than boys.`],
                        ['red marbles', 'blue marbles', `A jar holds ${T} red and blue marbles. There are ${D} more blue marbles than red ones.`],
                        ['cats', 'dogs', `An animal shelter has ${T} cats and dogs. There are ${D} more dogs than cats.`],
                        ['the smaller number', 'the larger number', `Two whole numbers add up to ${T}. One is ${D} more than the other.`],
                        ['pages on Monday', 'pages on Tuesday', `${rng.pick(NAMES)} read ${T} pages on Monday and Tuesday together, ${D} more pages on Tuesday than on Monday.`],
                    ][ctx];
                    const want = askBig ? C[1] : C[0];
                    const q = ctx === 3 ? `${C[2]} What is ${want}?` : ctx === 4 ? `${C[2]} How many pages were read on ${askBig ? 'Tuesday' : 'Monday'}?` : `${C[2]} How many ${want} are there?`;
                    return mk(q, CA.num(askBig ? small + D : small),
                        R`Take away the difference: \(${T}-${D}=${T - D}\), half is \(${small}\) (the smaller amount). ` + (askBig ? R`The larger is \(${small}+${D}=${small + D}\).` : R`Check: \(${small}+${small + D}=${T}\).`),
                        { type: 'sd', T, D, big: askBig });
                },
            },
            {
                id: 'times-as-many', name: 'Times as many', level: 1,
                gen(rng) {
                    const k = rng.int(2, 7), x = rng.int(4, 40), T = (k + 1) * x, ctx = rng.int(0, 3), askBig = rng.bool(0.4);
                    const [n1, n2] = rng.sample(NAMES, 2);
                    const C = [
                        ['stickers', `${n1} and ${n2} have ${T} stickers together`, n2, n1],
                        ['books', `A shelf holds ${T} fiction and science books`, 'science books', 'fiction books'],
                        ['cars', `A parking lot has ${T} red and white cars`, 'red cars', 'white cars'],
                        ['apples', `A basket has ${T} green and red apples`, 'green apples', 'red apples'],
                    ][ctx];
                    if (ctx === 0) {
                        return mk(`${C[1]}. ${n1} has ${TIMES[k]} as many as ${n2}. How many stickers does ${askBig ? n1 : n2} have?`, CA.num(askBig ? k * x : x),
                            R`${n2} has 1 part and ${n1} has ${k} parts: \(${k + 1}\) parts \(=${T}\), one part \(=${T}\div${k + 1}=${x}\).` + (askBig ? R` ${n1}: \(${k}\times${x}=${k * x}\).` : ''),
                            { type: 'times', T, k, big: askBig });
                    }
                    return mk(`${C[1]}. There are ${TIMES[k]} as many ${C[3]} as ${C[2]}. How many ${askBig ? C[3] : C[2]} are there?`, CA.num(askBig ? k * x : x),
                        R`${C[2][0].toUpperCase() + C[2].slice(1)}: 1 part; ${C[3]}: ${k} parts. \(${k + 1}\) parts \(=${T}\), so one part \(=${x}\).` + (askBig ? R` ${C[3][0].toUpperCase() + C[3].slice(1)}: \(${k}\times${x}=${k * x}\).` : ''),
                        { type: 'times', T, k, big: askBig });
                },
            },
            {
                id: 'equal-coins', name: 'Equal numbers of two coins', level: 1,
                gen(rng) {
                    const [c1, c2] = rng.pick([[1, 5], [1, 10], [5, 10], [5, 25], [10, 25], [1, 25]]), n = rng.int(3, 24), who = rng.pick(NAMES);
                    const V = n * (c1 + c2), askTotal = rng.bool(0.35);
                    return mk(`${who} has the same number of ${COIN[c1][1]} and ${COIN[c2][1]}. They are worth ${money(V)} in all. How many ${askTotal ? 'coins does ' + who + ' have altogether' : COIN[c2][1] + ' does ' + who + ' have'}?`,
                        CA.num(askTotal ? 2 * n : n),
                        R`One ${COIN[c1][0]} and one ${COIN[c2][0]} make \(${c1}+${c2}=${c1 + c2}\)¢. \(${V}\div${c1 + c2}=${n}\) pairs.` + (askTotal ? R` That is \(2\times${n}=${2 * n}\) coins.` : ''),
                        { type: 'coins', c1, c2, V, more: 0, ask: askTotal ? 'total' : 'c2' });
                },
            },

            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'coins-more', name: 'Coins: some more of one kind', level: 2,
                gen(rng) {
                    const [c1, c2] = rng.pick([[5, 10], [5, 10], [10, 25], [5, 25], [1, 10], [1, 5]]), n = rng.int(3, 20), more = rng.int(2, 9), who = rng.pick(NAMES);
                    const V = n * c1 + (n + more) * c2, ask = rng.pick(['c1', 'c2', 'total']);
                    const q = `${who} has some ${COIN[c1][1]} and some ${COIN[c2][1]}, worth ${money(V)} in all. There are ${more} more ${COIN[c2][1]} than ${COIN[c1][1]}. How many ${ask === 'total' ? 'coins are there altogether' : COIN[ask === 'c1' ? c1 : c2][1] + ' are there'}?`;
                    const ans = ask === 'c1' ? n : ask === 'c2' ? n + more : 2 * n + more;
                    return mk(q, CA.num(ans),
                        R`Set aside the ${more} extra ${COIN[c2][1]}: \(${more}\times${c2}=${more * c2}\)¢. The other \(${V}-${more * c2}=${V - more * c2}\)¢ is pairs worth \(${c1 + c2}\)¢: \(${V - more * c2}\div${c1 + c2}=${n}\). So ${n} ${COIN[c1][1]} and ${n + more} ${COIN[c2][1]}.`,
                        { type: 'coins', c1, c2, V, more, ask });
                },
            },
            {
                id: 'heads-legs', name: 'Heads and legs (two kinds)', level: 2,
                gen(rng) {
                    const C = rng.pick([
                        ['chickens', 'cows', 2, 4, 'heads', 'legs'], ['ducks', 'pigs', 2, 4, 'heads', 'legs'],
                        ['bicycles', 'tricycles', 2, 3, 'vehicles', 'wheels'], ['cars', 'motorcycles', 4, 2, 'vehicles', 'wheels'],
                        ['beetles', 'spiders', 6, 8, 'creatures', 'legs'], ['stools', 'tables', 3, 4, 'pieces of furniture', 'legs'],
                        ['ants', 'spiders', 6, 8, 'creatures', 'legs'], ['tricycles', 'wagons', 3, 4, 'toys', 'wheels'],
                    ]);
                    const [A, B, la, lb, what, parts] = C;
                    const x = rng.int(3, 30), y = rng.int(3, 30), H = x + y, Lg = x * la + y * lb, askA = rng.bool();
                    const lo = Math.min(la, lb), allName = la < lb ? A : B, other = la < lb ? B : A, nOther = la < lb ? y : x;
                    return mk(`There are ${H} ${what} — some ${A} and some ${B} — with ${Lg} ${parts} in all. How many ${askA ? A : B} are there?`,
                        CA.num(askA ? x : y),
                        R`Pretend all ${H} are ${allName}: \(${H}\times${lo}=${H * lo}\) ${parts}. The extra \(${Lg}-${H * lo}=${Lg - H * lo}\) ${parts} come from ${other}, each with \(${Math.abs(lb - la)}\) more: \(${Lg - H * lo}\div${Math.abs(lb - la)}=${nOther}\) ${other}` + (askA === (other === A) ? '.' : R`, so \(${H}-${nOther}=${H - nOther}\) ${askA ? A : B}.`),
                        { type: 'two', H, L: Lg, la, lb, askA });
                },
            },
            {
                id: 'two-price', name: 'Two prices', level: 2,
                gen(rng) {
                    const C = rng.pick([['adult', 'child', 'tickets', 'A museum sold'], ['large', 'small', 'pizzas', 'A pizza shop sold'], ['hardcover', 'paperback', 'books', 'A book fair sold'], ['senior', 'student', 'tickets', 'A play sold']]);
                    const pa = rng.int(6, 20), pc = rng.int(2, pa - 2), x = rng.int(4, 40), y = rng.int(4, 40), N = x + y, V = x * pa + y * pc, askA = rng.bool();
                    return mk(`${C[3]} ${N} ${C[2]} for $${cm(V)}. Each ${C[0]} ${C[2].replace(/s$/, '')} costs $${pa} and each ${C[1]} ${C[2].replace(/s$/, '')} costs $${pc}. How many ${askA ? C[0] : C[1]} ${C[2]} were sold?`,
                        CA.num(askA ? x : y),
                        R`If all ${N} were ${C[1]}: \(${N}\times${pc}=${N * pc}\) dollars. Extra: \(${V}-${N * pc}=${V - N * pc}\). Each ${C[0]} one adds \(${pa}-${pc}=${pa - pc}\): \(${V - N * pc}\div${pa - pc}=${x}\) ${C[0]}` + (askA ? '.' : R`, so \(${N}-${x}=${y}\) ${C[1]}.`),
                        { type: 'two', H: N, L: V, la: pa, lb: pc, askA: askA });
                },
            },
            {
                id: 'thick-thin', name: 'Thick and thin', level: 2,
                gen(rng) {
                    const C = rng.pick([['candy bars', 'thick', 'thin', 'cm', 'stack'], ['books', 'thick', 'thin', 'cm', 'pile'], ['blocks', 'tall', 'short', 'cm', 'tower'], ['boards', 'wide', 'narrow', 'inches', 'row']]);
                    const t1 = rng.int(4, 12), t2 = rng.int(1, t1 - 2), x = rng.int(2, 25), y = rng.int(2, 25), N = x + y, Hh = x * t1 + y * t2, askA = rng.bool(0.6);
                    const measure = C[4] === 'row' ? 'wide' : 'high';
                    return mk(`Some ${C[1]} ${C[0]} measure ${t1} ${C[3]} each and some ${C[2]} ones measure ${t2} ${C[3]} each. A ${C[4]} of ${N} of them is ${Hh} ${C[3]} ${measure}. How many ${askA ? C[1] : C[2]} ${C[0]} are in the ${C[4]}?`,
                        CA.num(askA ? x : y),
                        R`If all ${N} were ${C[2]}: \(${N}\times${t2}=${N * t2}\) ${C[3]}. Extra: \(${Hh}-${N * t2}=${Hh - N * t2}\). Each ${C[1]} one adds \(${t1 - t2}\): \(${Hh - N * t2}\div${t1 - t2}=${x}\) ${C[1]}` + (askA ? '.' : R`, so \(${N}-${x}=${y}\) ${C[2]}.`),
                        { type: 'two', H: N, L: Hh, la: t1, lb: t2, askA });
                },
            },
            {
                id: 'test-score', name: 'Points with a penalty', level: 2,
                gen(rng) {
                    const N = rng.pick([10, 12, 15, 20, 20, 25, 30, 40]), p = rng.int(3, 10), q = rng.int(1, p - 1), r = rng.int(Math.ceil(N / 2), N - 1), w = N - r;
                    const S = r * p - w * q, who = rng.pick(NAMES), ctx = rng.int(0, 1);
                    const qText = ctx === 0
                        ? `A contest has ${N} questions. A right answer scores ${p} points and a wrong answer loses ${q} point${q > 1 ? 's' : ''}. ${who} answered every question and scored ${S} points. How many questions did ${who} get right?`
                        : `In a ring-toss game, ${who} gets ${p} points for every ring that lands on a peg and loses ${q} point${q > 1 ? 's' : ''} for every miss. ${who} threw ${N} rings and ended with ${S} points. How many rings landed on a peg?`;
                    return mk(qText, CA.num(r),
                        R`All ${N} right would give \(${N * p}\). Short by \(${N * p}-${S}=${N * p - S}\). Each miss costs \(${p}+${q}=${p + q}\): \(${N * p - S}\div${p + q}=${w}\) ${w === 1 ? 'miss' : 'misses'}, so \(${N}-${w}=${r}\).`,
                        { type: 'score', N, p, q, S });
                },
            },
            {
                id: 'three-groups', name: 'Three groups in parts', level: 2,
                gen(rng) {
                    const k1 = rng.int(2, 4), x = rng.int(3, 20), kind = rng.int(0, 1);
                    const C = rng.pick([['superheroes', 'pirates', 'ghosts', 'costumes'], ['rabbits', 'hamsters', 'fish', 'pets'], ['trucks', 'buses', 'cars', 'toy vehicles'], ['lemons', 'limes', 'oranges', 'pieces of fruit']]);
                    let k2, e = 0, third, desc;
                    if (kind === 0) { do { k2 = rng.int(2, 5); } while (k2 === k1); third = k2 * x; desc = `${TIMES[k2]} as many ${C[2]} as ${C[0]}`; }
                    else { e = rng.int(2, 12); third = x + e; desc = `${e} more ${C[2]} than ${C[0]}`; }
                    const T = x + k1 * x + third, ask = rng.int(0, 2);
                    const ansv = [x, k1 * x, third][ask];
                    const parts = 1 + k1 + (kind === 0 ? k2 : 1);
                    return mk(`There are ${T} ${C[3]}: ${C[0]}, ${C[1]} and ${C[2]}. There are ${TIMES[k1]} as many ${C[1]} as ${C[0]}, and ${desc}. How many ${C[ask]} are there?`,
                        CA.num(ansv),
                        (e ? R`Take away the ${e} extra ${C[2]}: \(${T}-${e}=${T - e}\). ` : '') + R`${C[0][0].toUpperCase() + C[0].slice(1)} are 1 part, so there are \(${parts}\) equal parts: one part \(=${T - e}\div${parts}=${x}\). ${C[1][0].toUpperCase() + C[1].slice(1)}: ${k1 * x}; ${C[2]}: ${third}.`,
                        { type: 'three', T, k1, k2: kind === 0 ? k2 : null, e, ask });
                },
            },

            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'swap-mistake', name: 'Swapped quantities', level: 3,
                gen(rng) {
                    for (;;) {
                        const p = rng.int(2, 9), q = rng.int(p + 1, 15), x = rng.int(2, 15), y = rng.int(2, 15);
                        if (x === y) continue;
                        const T = x * p + y * q, T2 = x * q + y * p, who = rng.pick(NAMES);
                        const C = rng.pick([['pens', 'notebooks'], ['muffins', 'sandwiches'], ['stamps', 'postcards'], ['juice boxes', 'salads']]), askX = rng.bool();
                        const sum = x + y, diff = Math.abs(x - y);
                        return mk(`${C[0][0].toUpperCase() + C[0].slice(1)} cost $${p} each and ${C[1]} cost $${q} each. ${who} bought some of each and paid $${T}. If ${who} had swapped the numbers of ${C[0]} and ${C[1]}, the bill would have been $${T2}. How many ${askX ? C[0] : C[1]} did ${who} buy?`,
                            CA.num(askX ? x : y),
                            R`Add the bills: every item was paid once at $${p} and once at $${q}, so \(\text{items}\times${p + q}=${T + T2}\): ${sum} items. Subtract the bills: \(${Math.abs(T - T2)}\div(${q}-${p})=${diff}\), so there are ${diff} more ${y > x ? C[1] : C[0]} (the real bill is ${T > T2 ? 'larger, so more of the more expensive item' : 'smaller, so more of the cheaper item'}). Sum ${sum}, difference ${diff}: ${C[0]} \(=${x}\), ${C[1]} \(=${y}\). Check: \(${x}\times${p}+${y}\times${q}=${T}\).`,
                            { type: 'swap', p, q, T, T2, askX });
                    }
                },
            },
            {
                id: 'three-kinds', name: 'Three kinds with a link', level: 3,
                gen(rng) {
                    for (;;) {
                        const C = rng.pick([
                            ['bicycles', 'tricycles', 'cars', 2, 3, 4, 'vehicles', 'wheels'],
                            ['chickens', 'spiders', 'cows', 2, 8, 4, 'animals', 'legs'],
                            ['stools', 'tables', 'benches', 3, 4, 6, 'pieces of furniture', 'legs'],
                            ['ducks', 'beetles', 'dogs', 2, 6, 4, 'creatures', 'legs'],
                        ]);
                        const [A, B, Cc, la, lb, lc, what, parts] = C;
                        const k = rng.int(2, 4);
                        if (lb * (k + 1) === k * la + lc) continue;            // must have one answer
                        const g = rng.int(2, 10), t = rng.int(2, 15);
                        const V = (k + 1) * g + t, W = g * (k * la + lc) + t * lb, ask = rng.int(0, 2);
                        const ansv = [k * g, t, g][ask];
                        const gl = k * la + lc;
                        return mk(`A group of ${V} ${what} — ${A}, ${B} and ${Cc} — has ${W} ${parts} in all. There are ${TIMES[k]} as many ${A} as ${Cc}. How many ${[A, B, Cc][ask]} are there?`,
                            CA.num(ansv),
                            R`Bundle ${k} ${A} with 1 of the ${Cc}: a bundle is ${k + 1} ${what} with \(${k}\times${la}+${lc}=${gl}\) ${parts}. Guess and check bundles \(g\) and ${B} \(t\): \(${k + 1}g+t=${V}\) and \(${gl}g+${lb}t=${W}\). Try \(g=${g}\): \(t=${V}-${(k + 1) * g}=${t}\), ${parts} \(=${gl * g}+${lb * t}=${W}\) ✓. So ${k * g} ${A}, ${t} ${B}, ${g} ${Cc}.`,
                            { type: 'three3', V, W, k, la, lb, lc, ask });
                    }
                },
            },
            {
                id: 'consec-product', name: 'Consecutive numbers from a product', level: 3,
                gen(rng) {
                    const kind = rng.pick(['whole', 'even', 'odd']), step = kind === 'whole' ? 1 : 2;
                    let a = rng.int(12, 60);
                    if (kind === 'even' && a % 2) a++;
                    if (kind === 'odd' && a % 2 === 0) a++;
                    const P = a * (a + step), ask = rng.int(0, 1);
                    const words = kind === 'whole' ? 'two consecutive whole numbers' : `two consecutive ${kind} numbers`;
                    const r = Math.round(Math.sqrt(P));
                    return mk(`The product of ${words} is ${cm(P)}. What is ${ask ? 'their sum' : 'the larger number'}?`, CA.num(ask ? 2 * a + step : a + step),
                        R`The two numbers are close together, so each is close to the number whose square is nearest ${cm(P)}, which is ${r} (\(${r}\times${r}=${r * r}\)). Check nearby: \(${a}\times${a + step}=${P}\) ✓. ` + (ask ? R`Sum \(=${a}+${a + step}=${2 * a + step}\).` : R`The larger is ${a + step}.`),
                        { type: 'prod', P, step, kind, ask });
                },
            },
            {
                id: 'pair-sums', name: 'Weighed in pairs', level: 3,
                gen(rng) {
                    for (;;) {
                        const a = rng.int(3, 30), b = rng.int(3, 30), c = rng.int(3, 30);
                        if (new Set([a, b, c]).size < 3) continue;
                        const C = rng.pick([['Max', 'Bella', 'Coco', 'cats', 'pounds', 'weigh'], ['Ann', 'Ben', 'Cal', 'children', 'stickers', 'have'], ['Box A', 'Box B', 'Box C', 'boxes', 'kilograms', 'weigh']]);
                        const ask = rng.pick(['a', 'b', 'c', 'max', 'total']);
                        const val = { a, b, c, max: Math.max(a, b, c), total: a + b + c }[ask];
                        const askText = { a: `${C[0]} alone`, b: `${C[1]} alone`, c: `${C[2]} alone`, max: `the ${C[5] === 'have' ? 'one with the most' : 'heaviest one'}`, total: 'all three together' }[ask];
                        const verb = C[5];
                        const q = `${C[0]} and ${C[1]} together ${verb} ${a + b} ${C[4]}. ${C[1]} and ${C[2]} together ${verb} ${b + c} ${C[4]}. ${C[0]} and ${C[2]} together ${verb} ${a + c} ${C[4]}. How many ${C[4]} ${ask === 'total' ? 'do' : 'does'} ${askText} ${verb}?`;
                        return mk(q, CA.num(val),
                            R`Adding all three pairs counts each one twice: \(${a + b}+${b + c}+${a + c}=${2 * (a + b + c)}\), so all three together are \(${2 * (a + b + c)}\div2=${a + b + c}\). Then ${C[0]} \(=${a + b + c}-${b + c}=${a}\), ${C[1]} \(=${a + b + c}-${a + c}=${b}\), ${C[2]} \(=${a + b + c}-${a + b}=${c}\).`,
                            { type: 'pairs', ab: a + b, bc: b + c, ac: a + c, ask });
                    }
                },
            },
        ],

        assignment: [
            ['sum-diff', 5], ['times-as-many', 5], ['equal-coins', 5],
            ['coins-more', 4], ['heads-legs', 4], ['two-price', 4], ['thick-thin', 4], ['test-score', 3], ['three-groups', 4],
            ['swap-mistake', 3], ['three-kinds', 3], ['consec-product', 3], ['pair-sums', 3],
        ],
    }));
})();
