/* Probability · Lesson 1: What Is Probability? Outcomes & the 0-to-1 Scale */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
    const digitSum = n => String(n).split('').reduce((s, c) => s + Number(c), 0);

    // ── Shared contexts ──────────────────────────────────────────────────
    const CONTAINERS = [
        { item: 'marbles', box: 'a bag', verb: 'picks one marble without looking' },
        { item: 'socks', box: 'a drawer', verb: 'grabs one sock in the dark' },
        { item: 'candies', box: 'a jar', verb: 'takes one candy without looking' },
        { item: 'tiles', box: 'a box', verb: 'draws one tile at random' },
        { item: 'pens', box: 'a cup', verb: 'pulls out one pen without looking' },
        { item: 'cubes', box: 'a bucket', verb: 'chooses one cube at random' },
        { item: 'buttons', box: 'a tin', verb: 'picks one button without looking' },
    ];
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'white', 'orange', 'black'];
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const list = parts => parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];

    // Properties of whole numbers, each with words and a test.
    const PROPS = [
        { w: 'an even number', t: n => n % 2 === 0 },
        { w: 'an odd number', t: n => n % 2 === 1 },
        { w: 'a prime number', t: isPrime },
        { w: 'a multiple of 3', t: n => n % 3 === 0 },
        { w: 'a multiple of 4', t: n => n % 4 === 0 },
        { w: 'a multiple of 5', t: n => n % 5 === 0 },
        { w: 'a perfect square', t: n => CA.isSquare(n) },
        { w: 'a factor of 24', t: n => 24 % n === 0 },
        { w: 'a factor of 36', t: n => 36 % n === 0 },
        { w: 'a factor of 60', t: n => 60 % n === 0 },
    ];
    const cmpProp = k => [
        { w: `greater than ${k}`, t: n => n > k },
        { w: `less than ${k}`, t: n => n < k },
        { w: `at least ${k}`, t: n => n >= k },
        { w: `at most ${k}`, t: n => n <= k },
    ];

    // ── Figures ──────────────────────────────────────────────────────────
    // Fills that print well in black and white too: every section also carries its letter.
    const FILLS = { red: '#f4a3a3', blue: '#a9c4f5', green: '#a8deb0', yellow: '#f7e48a', purple: '#cdb3ec', orange: '#f8c58f', white: '#ffffff', black: '#9a9a9a' };
    const LETTER = { red: 'R', blue: 'B', green: 'G', yellow: 'Y', purple: 'P', orange: 'O', white: 'W', black: 'K' };

    /** A spinner with equal sections; `labels` are color names or numbers, clockwise from the top. */
    function spinner(labels, opt = {}) {
        const n = labels.length, cx = 80, cy = 80, r = 66;
        let body = '';
        labels.forEach((lab, i) => {
            const a0 = 90 - (i + 1) * 360 / n, a1 = 90 - i * 360 / n;
            const fill = FILLS[lab] || '#f3f5ff';
            body += F.sector(cx, cy, r, a0, a1, { fill, stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.66, (a0 + a1) / 2);
            body += F.text(tx, ty + 4, String(LETTER[lab] || lab), { anchor: 'middle', size: n > 10 ? 10 : 13, bold: true });
        });
        body += F.circle(cx, cy, r, { fill: 'none', stroke: INK, width: 1.6 });
        const [px, py] = F.polar(cx, cy, r * 0.55, opt.arrow == null ? 62 : opt.arrow);
        body += F.line(cx, cy, px, py, { stroke: ACCENT, width: 2.5 }) + F.dot(cx, cy, { r: 4, fill: ACCENT });
        const key = labels.some(l => LETTER[l]) ? [...new Set(labels)].filter(l => LETTER[l]) : [];
        key.forEach((l, i) => { body += F.text(172, 24 + i * 18, `${LETTER[l]} = ${l}`, { size: 12 }); });
        return F.svg(key.length ? 255 : 160, 160, body, { label: 'spinner' });
    }

    /** The probability scale from 0 to 1 with optional marked points [{x, label}]. */
    function scale(marks = []) {
        const x0 = 40, x1 = 290, y = 40, X = v => x0 + (x1 - x0) * v;
        let body = F.line(x0, y, x1, y, { stroke: INK, width: 2 });
        [[0, '0'], [0.25, '¼'], [0.5, '½'], [0.75, '¾'], [1, '1']].forEach(([v, t]) => {
            body += F.line(X(v), y - 7, X(v), y + 7, { stroke: INK, width: 1.5 }) + F.text(X(v), y + 22, t, { anchor: 'middle', size: 12 });
        });
        [[0, 'impossible'], [0.5, 'even chance'], [1, 'certain']].forEach(([v, t]) => { body += F.text(X(v), y + 38, t, { anchor: 'middle', size: 11 }); });
        body += F.text(X(0.25), y - 14, 'unlikely', { anchor: 'middle', size: 11 }) + F.text(X(0.75), y - 14, 'likely', { anchor: 'middle', size: 11 });
        marks.forEach(mk => { body += F.dot(X(mk.x), y, { r: 5, fill: ACCENT }) + F.text(X(mk.x), y - 30, mk.label, { anchor: 'middle', size: 11, fill: ACCENT }); });
        return F.svg(320, 90, body, { label: 'probability scale' });
    }

    /** A bag of counted colors, e.g. [['red',3],['blue',5]], in random order for the question. */
    function bag(rng, k, lo = 1, hi = 9) {
        const cols = rng.sample(COLORS, k);
        return cols.map(c => [c, rng.int(lo, hi)]);
    }
    const bagText = b => list(b.map(([c, n]) => `${n} ${c}`));

    CA.register({
        id: 1,

        tutorial: [
            {
                h: 'How likely is it?',
                html: R`
                <p>Will it rain tomorrow? Will your team win? Will the next card be an ace? <strong>Probability</strong> is
                   the part of mathematics that measures <em>how likely</em> something is. We put every chance on a
                   scale from <strong>0</strong> to <strong>1</strong>:</p>
                ${F.row(scale())}
                <ul>
                    <li><strong>0 — impossible.</strong> Rolling a 7 on an ordinary die.</li>
                    <li><strong>Close to 0 — unlikely.</strong> Rolling a 6 is \(\frac16\): possible, but you usually won't.</li>
                    <li><strong>\(\frac12\) — even chance.</strong> A fair coin landing heads.</li>
                    <li><strong>Close to 1 — likely.</strong> Rolling a number greater than 1 is \(\frac56\).</li>
                    <li><strong>1 — certain.</strong> Rolling a number less than 7.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> A probability is never negative and never more than 1.
                   If you ever get \(\frac{7}{5}\) or \(-0.2\), something has gone wrong.</div>`,
            },
            {
                h: 'Experiments, outcomes, sample spaces and events',
                html: R`
                <p>Probability has its own small vocabulary. Learn these four words — every lesson uses them.</p>
                <table>
                    <tr><th>Word</th><th>Meaning</th><th>Example: rolling one die</th></tr>
                    <tr><td><strong>Experiment</strong></td><td>an action whose result is down to chance</td><td>roll the die</td></tr>
                    <tr><td><strong>Outcome</strong></td><td>one possible result</td><td>a 4</td></tr>
                    <tr><td><strong>Sample space</strong></td><td>the list of <em>all</em> possible outcomes</td><td>\(\{1, 2, 3, 4, 5, 6\}\)</td></tr>
                    <tr><td><strong>Event</strong></td><td>a group of outcomes we are interested in</td><td>"an even number" \(=\{2, 4, 6\}\)</td></tr>
                </table>
                <p>The outcomes in an event are called <strong>favorable</strong> outcomes. "Favorable" does not mean good —
                   if the event is "the bus is late", a late bus is the favorable outcome!</p>
                <p>More sample spaces:</p>
                <ul>
                    <li>Flip a coin: \(\{H, T\}\) — 2 outcomes.</li>
                    <li>Pick a letter from the word MATH: \(\{M, A, T, H\}\) — 4 outcomes.</li>
                    <li>Pick a whole number from 10 to 30: that's \(30-10+1=21\) outcomes (don't forget the \(+1\)!).</li>
                    <li>Draw a card from a standard deck: 52 outcomes.</li>
                </ul>
                <div class="ca-warn"><strong>Counting a range.</strong> The whole numbers from \(a\) to \(b\) (including both)
                   number \(b-a+1\), not \(b-a\). From 1 to 10 there are 10 numbers, and \(10-1+1=10\).</div>`,
            },
            {
                h: 'The probability formula',
                html: R`
                <p>When every outcome is <strong>equally likely</strong> — a fair coin, a fair die, a marble picked without
                   looking — the probability of an event is a simple fraction:</p>
                <div class="ca-formula">\[ P(\text{event}) = \frac{\text{number of favorable outcomes}}{\text{total number of possible outcomes}} \]</div>
                <p><strong>Example.</strong> A bag holds 4 red, 5 blue and 3 green marbles. One is picked at random.</p>
                <ul>
                    <li>Total outcomes: \(4+5+3=12\) marbles.</li>
                    <li>\(P(\text{red})=\frac{4}{12}=\frac13\), \(P(\text{blue})=\frac{5}{12}\), \(P(\text{green})=\frac{3}{12}=\frac14\).</li>
                    <li>Check: \(\frac{4}{12}+\frac{5}{12}+\frac{3}{12}=\frac{12}{12}=1\).</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> The probabilities of all the different outcomes of an
                   experiment always add up to exactly 1 — <em>something</em> has to happen.</div>
                <div class="ca-tip"><strong>Always simplify.</strong> Write \(\frac{4}{12}\) as \(\frac13\). Both are correct
                   values, but answers are expected in lowest terms.</div>`,
            },
            {
                h: 'Counting favorable outcomes carefully',
                html: R`
                <p>Most mistakes happen when counting the favorable outcomes. Write them out!</p>
                <p><strong>Cards numbered 1 to 20.</strong> One is drawn at random. What is \(P(\text{prime})\)?</p>
                <p>Primes up to 20: \(2, 3, 5, 7, 11, 13, 17, 19\) — that's 8. So \(P(\text{prime})=\frac{8}{20}=\frac25\).</p>
                <div class="ca-warn"><strong>1 is not prime</strong> (a prime has exactly two factors), but <strong>2 is
                   prime</strong>. These two slips cause more wrong answers than anything else.</div>
                <p><strong>Letters.</strong> A letter is picked at random from the word BANANA. The sample space has 6 letters
                   (count repeated letters every time they appear!). There are 3 A's, so \(P(A)=\frac36=\frac12\).</p>
                <div class="ca-tip">Useful lists: <strong>perfect squares</strong> 1, 4, 9, 16, 25, 36, 49, 64, 81, 100;
                   <strong>primes</strong> 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. "At least 4" means
                   4 or more; "at most 4" means 4 or fewer.</div>`,
            },
            {
                h: 'Equally likely — or not?',
                html: R`
                <p>The formula only works when the outcomes are <strong>equally likely</strong>. Look at these spinners:</p>
                ${F.row(F.cap(spinner(['red', 'blue', 'red', 'blue'], { arrow: 20 }), 'equal sections'), F.cap(spinner(['red', 'red', 'red', 'blue', 'green', 'red'], { arrow: 200 }), 'colors repeat'))}
                <p>The first spinner has 4 equal sections, 2 of them red: \(P(\text{red})=\frac24=\frac12\). The second has 6
                   equal sections and 4 of them are red, so \(P(\text{red})=\frac46=\frac23\), not \(\frac13\) — the
                   <em>sections</em> are equally likely, not the <em>colors</em>.</p>
                <div class="ca-warn"><strong>"Two possible outcomes" does not mean 50–50.</strong> Either you win the lottery
                   or you don't — but the chance is nowhere near \(\frac12\)! Only count outcomes that are equally likely.</div>
                <p>Rolling two dice and adding gives sums 2 to 12, but they are <em>not</em> equally likely: there are many
                   ways to make 7 and only one way to make 2. Lesson 3 shows how to count them properly.</p>`,
            },
            {
                h: 'A standard deck of cards',
                html: R`
                <p>Many problems use a standard deck of <strong>52 playing cards</strong>. It is worth knowing by heart:</p>
                <ul>
                    <li>4 <strong>suits</strong> of 13 cards: \(\heartsuit\) hearts and \(\diamondsuit\) diamonds are <strong>red</strong>;
                        \(\clubsuit\) clubs and \(\spadesuit\) spades are <strong>black</strong>. So 26 red, 26 black.</li>
                    <li>Each suit has <strong>A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K</strong> — so there are 4 of each rank.</li>
                    <li><strong>Face cards</strong> are J, Q and K: \(3\times4=12\) of them.</li>
                </ul>
                <p>\(P(\text{king})=\frac{4}{52}=\frac{1}{13}\), \(P(\text{heart})=\frac{13}{52}=\frac14\),
                   \(P(\text{red face card})=\frac{6}{52}=\frac{3}{26}\).</p>
                <div class="ca-tip">The 4 of each rank and 13 of each suit pattern means you rarely need to list cards:
                   multiply instead. "A black 5 or 6" is 2 ranks \(\times\) 2 black suits \(=4\) cards.</div>`,
            },
            {
                h: 'Working backwards from a probability',
                html: R`
                <p>Sometimes you know the probability and need a count.</p>
                <p><strong>Example.</strong> A jar has 12 red candies. The probability of picking red is \(\frac{3}{8}\). How
                   many candies are in the jar?</p>
                <p>\(\frac{12}{\text{total}}=\frac38\). Since \(12=3\times4\), the total is \(8\times4=32\) candies.</p>
                <p><strong>Changing the bag.</strong> A bag has 3 red and 5 blue marbles. How many red marbles must be added
                   so that \(P(\text{red})=\frac12\)? Red must equal blue, so add 2 red: \(\frac{5}{10}=\frac12\).</p>
                <div class="ca-warn">When you add marbles, the <strong>total changes too</strong>. Adding 2 red to 3 red and
                   5 blue gives 10 marbles, not 8.</div>`,
            },
        ],

        summary: [
            { topic: 'The scale', points: [
                R`Every probability is between 0 (impossible) and 1 (certain).`,
                R`\(\frac12\) is an even chance. The probabilities of all outcomes add to 1.`,
            ] },
            { topic: 'Words', points: [
                'Experiment → outcomes → sample space (all outcomes).',
                'An event is a set of outcomes; its outcomes are "favorable".',
            ] },
            { topic: 'The formula', points: [
                R`\(P=\frac{\text{favorable}}{\text{total}}\), only when outcomes are equally likely.`,
                R`Count a range with \(b-a+1\). List the favorable outcomes. Simplify.`,
            ] },
            { topic: 'Traps', points: [
                '1 is not prime; 2 is. Count repeated letters every time.',
                'Two outcomes ≠ 50–50 unless they are equally likely.',
                'Adding items changes the total.',
            ] },
        ],

        examples: [
            {
                title: 'A bag of marbles',
                q: R`A bag has 6 red, 4 blue and 2 yellow marbles. One marble is picked at random. Find \(P(\text{blue})\).`,
                steps: [
                    R`Total outcomes: \(6+4+2=12\) marbles, all equally likely.`,
                    R`Favorable outcomes: the 4 blue marbles.`,
                    R`\(P(\text{blue})=\frac{4}{12}=\frac13\).`,
                ],
                answer: R`\(\frac13\)`,
            },
            {
                title: 'Numbered cards',
                q: R`Cards numbered 1 to 30 are shuffled and one is drawn. What is the probability that it is a multiple of 4?`,
                steps: [
                    R`There are 30 equally likely cards.`,
                    R`Multiples of 4 up to 30: \(4, 8, 12, 16, 20, 24, 28\) — 7 cards.`,
                    R`\(P=\frac{7}{30}\), already in lowest terms.`,
                ],
                answer: R`\(\frac{7}{30}\)`,
            },
            {
                title: 'Letters in a word',
                q: R`A letter is chosen at random from the word PROBABILITY. What is the probability it is a B or an I?`,
                steps: [
                    R`PROBABILITY has 11 letters: P, R, O, B, A, B, I, L, I, T, Y.`,
                    R`B appears 2 times and I appears 2 times: 4 favorable letters.`,
                    R`\(P=\frac{4}{11}\).`,
                ],
                answer: R`\(\frac{4}{11}\)`,
            },
            {
                title: 'Spinner with repeated colors',
                q: R`The spinner has 8 equal sections. What is the probability of landing on green?`,
                fig: spinner(['green', 'red', 'blue', 'green', 'red', 'green', 'yellow', 'red']),
                steps: [
                    R`The 8 sections are equally likely.`,
                    R`Count the green sections: 3.`,
                    R`\(P(\text{green})=\frac38\).`,
                ],
                answer: R`\(\frac38\)`,
            },
            {
                title: 'Playing cards',
                q: R`A card is drawn from a standard 52-card deck. What is the probability it is a red card that is not a face card?`,
                steps: [
                    R`There are 26 red cards (hearts and diamonds).`,
                    R`Of these, 6 are face cards (J, Q, K in two suits), so \(26-6=20\) red cards are not face cards.`,
                    R`\(P=\frac{20}{52}=\frac{5}{13}\).`,
                ],
                answer: R`\(\frac{5}{13}\)`,
            },
            {
                title: 'Working backwards',
                q: R`A box has some tiles. 9 of them are blue, and the probability of drawing a blue tile is \(\frac{3}{10}\). How many tiles are <em>not</em> blue?`,
                steps: [
                    R`\(\frac{9}{\text{total}}=\frac{3}{10}\). Since \(9=3\times3\), the total is \(10\times3=30\).`,
                    R`Tiles that are not blue: \(30-9=21\).`,
                ],
                answer: '21',
            },
        ],

        practice: [
            {
                id: 'likelihood-words', name: 'Impossible, unlikely, even, likely or certain?', level: 1,
                gen(rng) {
                    const choices = ['impossible', 'unlikely', 'even chance', 'likely', 'certain'];
                    const kind = rng.int(0, 2);
                    let q, n, d, sol;
                    if (kind === 0) {
                        const c = rng.pick(CONTAINERS), [a, b] = rng.sample(COLORS, 2), x = rng.int(0, 12), y = rng.int(1, 12);
                        const target = rng.pick([a, b, rng.pick(COLORS.filter(z => z !== a && z !== b))]);
                        n = target === a ? x : target === b ? y : 0; d = x + y;
                        if (d === 0) return this.gen(rng);
                        q = R`${c.box[0].toUpperCase() + c.box.slice(1)} holds ${x} ${a} and ${y} ${b} ${c.item}. Someone ${c.verb}. How likely is it to be ${target}?`;
                        sol = R`\(P(\text{${target}})=${fr(n, d)}\).`;
                    } else if (kind === 1) {
                        const sides = rng.pick([6, 8, 10, 12]), k = rng.int(0, sides + 2), p = rng.pick(cmpProp(k));
                        n = range(1, sides).filter(p.t).length; d = sides;
                        q = R`A fair die with faces numbered 1 to ${sides} is rolled. How likely is a number ${p.w}?`;
                        sol = R`${n} of the ${sides} faces are ${p.w}, so \(P=${fr(n, d)}\).`;
                    } else {
                        const sides = rng.pick([6, 8, 10, 12, 20]), p = rng.pick(PROPS);
                        n = range(1, sides).filter(p.t).length; d = sides;
                        q = R`A fair die numbered 1 to ${sides} is rolled. How likely is it to show ${p.w}?`;
                        sol = R`${n} of the ${sides} faces work, so \(P=${fr(n, d)}\).`;
                    }
                    const v = n / d;
                    const right = v === 0 ? 'impossible' : v === 1 ? 'certain' : v === 0.5 ? 'even chance' : v < 0.5 ? 'unlikely' : 'likely';
                    const ans = CA.mc(rng, right, choices, { keepOrder: true });
                    return { q, ans, sol: sol + ` That is ${right}.` };
                },
            },
            {
                id: 'sample-space-size', name: 'How many outcomes?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind === 0) {
                        const a = rng.int(1, 60), b = a + rng.int(8, 90);
                        return { q: R`A whole number from ${a} to ${b} (including both) is chosen at random. How many outcomes are in the sample space?`, ans: CA.num(b - a + 1), sol: R`\(${b}-${a}+1=${b - a + 1}\). Remember the \(+1\).` };
                    }
                    if (kind === 1) {
                        const w = rng.pick(['MISSISSIPPI', 'BANANA', 'PROBABILITY', 'MATHEMATICS', 'ELEPHANT', 'COMMITTEE', 'BOOKKEEPER', 'TENNESSEE', 'STATISTICS', 'PARALLEL']);
                        return { q: R`Each letter of the word ${w} is written on its own card, and one card is picked. How many outcomes are in the sample space?`, ans: CA.num(w.length), sol: R`Count every letter, repeats included: ${w} has ${w.length} letters.` };
                    }
                    if (kind === 2) {
                        const b = bag(rng, rng.int(2, 4), 1, 15), c = rng.pick(CONTAINERS);
                        return { q: R`${c.box[0].toUpperCase() + c.box.slice(1)} holds ${bagText(b)} ${c.item}. One is picked at random. How many equally likely outcomes are there?`, ans: CA.num(sum(b.map(x => x[1]))), sol: R`Each ${c.item.slice(0, -1)} is one outcome: \(${b.map(x => x[1]).join('+')}=${sum(b.map(x => x[1]))}\).` };
                    }
                    if (kind === 3) {
                        const a = rng.pick([2, 3, 4, 5, 6, 7]) * rng.pick([1, 2, 5, 10]), step = rng.pick([2, 3, 5, 10]), cnt = rng.int(6, 25), b = a + step * (cnt - 1);
                        return { q: R`A ticket is drawn from tickets numbered ${a}, ${a + step}, ${a + 2 * step}, …, ${b} (counting up by ${step}). How many tickets are there?`, ans: CA.num(cnt), sol: R`\((${b}-${a})\div${step}+1=${cnt}\).` };
                    }
                    const sides = rng.pick([4, 6, 8, 10, 12, 20]);
                    return { q: R`A fair ${sides}-sided die is rolled once. How many outcomes are in the sample space?`, ans: CA.num(sides), sol: R`One outcome for each face: ${sides}.` };
                },
            },
            {
                id: 'bag-basic', name: 'One color from a bag', level: 1,
                gen(rng) {
                    const b = bag(rng, rng.int(2, 4), 1, 12), c = rng.pick(CONTAINERS), name = rng.pick(NAMES);
                    const [col, cnt] = rng.pick(b), tot = sum(b.map(x => x[1]));
                    return {
                        q: R`${c.box[0].toUpperCase() + c.box.slice(1)} holds ${bagText(b)} ${c.item}. ${name} ${c.verb}. What is the probability that it is ${col}? Give a fraction in lowest terms.`,
                        ans: CA.frac(cnt, tot),
                        sol: R`There are \(${b.map(x => x[1]).join('+')}=${tot}\) ${c.item}, and ${cnt} are ${col}: \(P=\frac{${cnt}}{${tot}}=${fr(cnt, tot)}\).`,
                    };
                },
            },
            {
                id: 'die-property', name: 'Rolling one die', level: 1,
                gen(rng) {
                    const sides = rng.pick([6, 6, 8, 10, 12, 20]);
                    const p = rng.bool(0.6) ? rng.pick(PROPS) : rng.pick(cmpProp(rng.int(2, sides - 1)));
                    const fav = range(1, sides).filter(p.t);
                    if (!fav.length || fav.length === sides) return this.gen(rng);
                    return {
                        q: R`A fair die numbered 1 to ${sides} is rolled. What is the probability of rolling ${p.w}?`,
                        ans: CA.frac(fav.length, sides),
                        sol: R`Favorable: \(${fav.join(', ')}\) — ${fav.length} of ${sides}. \(P=${fr(fav.length, sides)}\).`,
                    };
                },
            },
            {
                id: 'spinner-equal', name: 'Spinners with equal sections', level: 1,
                gen(rng) {
                    const n = rng.pick([4, 5, 6, 8, 8, 10, 12]), cols = rng.sample(COLORS.filter(c => c !== 'white' && c !== 'black'), rng.int(2, 4));
                    const labels = Array.from({ length: n }, () => rng.pick(cols));
                    const col = rng.pick(cols), k = labels.filter(l => l === col).length;
                    if (k === 0) return this.gen(rng);
                    return {
                        q: R`The spinner has ${n} equal sections. What is the probability that it lands on ${col}?`,
                        fig: spinner(labels, { arrow: rng.int(0, 359) }),
                        ans: CA.frac(k, n),
                        sol: R`${k} of the ${n} equal sections are ${col}: \(P=${fr(k, n)}\).`,
                    };
                },
            },
            {
                id: 'number-cards', name: 'Numbered cards', level: 2,
                gen(rng) {
                    const a = rng.pick([1, 1, 1, 10, 11, 20, 21, 30]), b = a + rng.int(11, 49);
                    const ds = rng.int(3, 11);
                    const p = rng.bool(0.75) ? rng.pick(PROPS) : { w: `a number whose digits add up to ${ds}`, t: x => digitSum(x) === ds };
                    const nums = range(a, b), fav = nums.filter(p.t);
                    if (fav.length < 2 || fav.length === nums.length) return this.gen(rng);
                    return {
                        q: R`Cards numbered ${a} to ${b} are shuffled and one is drawn at random. What is the probability that the number is ${p.w}?`,
                        ans: CA.frac(fav.length, nums.length),
                        sol: R`There are \(${b}-${a}+1=${nums.length}\) cards. Favorable: ${fav.length > 14 ? `${fav.slice(0, 6).join(', ')}, …, ${fav[fav.length - 1]}` : fav.join(', ')} — ${fav.length} cards. \(P=${fr(fav.length, nums.length)}\).`,
                    };
                },
            },
            {
                id: 'letters', name: 'Letters in a word', level: 2,
                gen(rng) {
                    const w = rng.pick(['MISSISSIPPI', 'BANANA', 'PROBABILITY', 'MATHEMATICS', 'ELEPHANT', 'COMMITTEE', 'BOOKKEEPER', 'TENNESSEE', 'STATISTICS', 'PARALLEL', 'ABRACADABRA', 'CALCULATOR', 'POSSIBILITY', 'INDEPENDENT', 'EXPERIMENT', 'ALGEBRA', 'GEOMETRY']);
                    const letters = w.split(''), kinds = [...new Set(letters)];
                    const kind = rng.int(0, 2);
                    let words, fav;
                    if (kind === 0) { const L = rng.pick(kinds); words = `the letter ${L}`; fav = letters.filter(x => x === L).length; }
                    else if (kind === 1) { const vow = rng.bool(); words = vow ? 'a vowel (A, E, I, O or U)' : 'a consonant (not A, E, I, O or U; Y counts as a consonant)'; fav = letters.filter(x => 'AEIOU'.includes(x) === vow).length; }
                    else { const [L1, L2] = rng.sample(kinds, 2); words = `an ${L1} or a ${L2}`.replace(/^an ([^AEFHILMNORSX])/, 'a $1').replace(/a ([AEFHILMNORSX])$/, 'an $1'); fav = letters.filter(x => x === L1 || x === L2).length; }
                    return {
                        q: R`Each letter of the word ${w} is written on a tile, and one tile is drawn at random. What is the probability that it shows ${words}?`,
                        ans: CA.frac(fav, letters.length),
                        sol: R`${w} has ${letters.length} letters, and ${fav} of them are favorable: \(P=${fr(fav, letters.length)}\).`,
                    };
                },
            },
            {
                id: 'deck', name: 'A standard deck of cards', level: 2,
                gen(rng) {
                    const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], suits = ['hearts', 'diamonds', 'clubs', 'spades'];
                    const red = s => s === 'hearts' || s === 'diamonds', face = r => 'JQK'.includes(r) && r.length === 1;
                    const an = w => (/^(8|ace|A|E|I|O|U)/i.test(w) && !/^one/.test(w) ? 'an ' : 'a ') + w;
                    const deck = []; suits.forEach(s => ranks.forEach(r => deck.push({ r, s })));
                    const rk = rng.pick(['2', '3', '4', '5', '6', '7', '8', '9', '10']), rk2 = rng.pick(['A', 'J', 'Q', 'K']), st = rng.pick(suits);
                    const rkName = { A: 'ace', J: 'jack', Q: 'queen', K: 'king' };
                    const ev = rng.pick([
                        { w: an(rkName[rk2]), t: c => c.r === rk2 },
                        { w: `a red ${rkName[rk2]}`, t: c => c.r === rk2 && red(c.s) },
                        { w: `one of the ${st}`, t: c => c.s === st },
                        { w: 'a face card (jack, queen or king)', t: c => face(c.r) },
                        { w: 'a black face card', t: c => face(c.r) && !red(c.s) },
                        { w: `${an(rk)} or ${an(rkName[rk2])}`, t: c => c.r === rk || c.r === rk2 },
                        { w: `a number card from 2 to ${rk === '2' ? '10' : rk}`, t: c => !face(c.r) && c.r !== 'A' && Number(c.r) <= Number(rk === '2' ? '10' : rk) },
                        { w: `a red card that is not a face card`, t: c => red(c.s) && !face(c.r) },
                        { w: `the ${rkName[rk2]} of ${st}`, t: c => c.r === rk2 && c.s === st },
                        { w: `${an(rk)} of a black suit`, t: c => c.r === rk && !red(c.s) },
                    ]);
                    const fav = deck.filter(ev.t).length;
                    return {
                        q: R`A card is drawn at random from a standard 52-card deck. What is the probability that it is ${ev.w}?`,
                        ans: CA.frac(fav, 52),
                        sol: R`Count the favorable cards: ${fav} of the 52. \(P=\frac{${fav}}{52}=${fr(fav, 52)}\).`,
                    };
                },
            },
            {
                id: 'bag-several', name: 'One of several colors', level: 2,
                gen(rng) {
                    const b = bag(rng, rng.int(3, 4), 2, 12), c = rng.pick(CONTAINERS), tot = sum(b.map(x => x[1]));
                    const pick = rng.sample(b, 2), fav = pick[0][1] + pick[1][1];
                    const style = rng.int(0, 1);
                    const others = b.filter(x => !pick.includes(x));
                    const words = style === 0 ? `${pick[0][0]} or ${pick[1][0]}` : `not ${list(others.map(x => x[0])).replace(' and ', ' or ')}`;
                    return {
                        q: R`${c.box[0].toUpperCase() + c.box.slice(1)} holds ${bagText(b)} ${c.item}. One is picked at random. What is the probability that it is ${words}?`,
                        ans: CA.frac(fav, tot),
                        sol: R`Favorable: \(${pick[0][1]}+${pick[1][1]}=${fav}\) ${pick[0][0]} or ${pick[1][0]} ${c.item} out of ${tot}. \(P=${fr(fav, tot)}\).`,
                    };
                },
            },
            {
                id: 'compare', name: 'Which is more likely?', level: 2,
                gen(rng) {
                    // Two bags: which gives the better chance of the same color?
                    const col = rng.pick(COLORS), other = rng.pick(COLORS.filter(x => x !== col));
                    let a1, b1, a2, b2;
                    do { a1 = rng.int(1, 12); b1 = rng.int(1, 12); a2 = rng.int(1, 12); b2 = rng.int(1, 12); } while (a1 * (a2 + b2) === a2 * (a1 + b1) || a1 === a2 || a1 + b1 === a2 + b2);
                    const p1 = a1 / (a1 + b1), p2 = a2 / (a2 + b2);
                    const [n1, n2] = rng.sample(NAMES, 2);
                    const right = p1 > p2 ? `${n1}'s bag` : `${n2}'s bag`;
                    const wrongMore = (a1 > a2) === (p1 > p2) ? 'They are equally likely' : (a1 > a2 ? `${n1}'s bag` : `${n2}'s bag`);
                    return {
                        q: R`${n1}'s bag has ${a1} ${col} and ${b1} ${other} marbles. ${n2}'s bag has ${a2} ${col} and ${b2} ${other} marbles. You pick one marble from one bag. Which bag gives the better chance of picking ${col}?`,
                        ans: CA.mc(rng, right, [right === `${n1}'s bag` ? `${n2}'s bag` : `${n1}'s bag`, 'They are equally likely', 'You cannot tell without trying it', wrongMore].filter(x => x !== right)),
                        sol: R`${n1}: \(${fr(a1, a1 + b1)}\approx${CA.round(p1, 3)}\). ${n2}: \(${fr(a2, a2 + b2)}\approx${CA.round(p2, 3)}\). Compare the fractions, not the number of ${col} marbles.`,
                    };
                },
            },
            {
                id: 'find-total', name: 'Work backwards: how many in all?', level: 3,
                gen(rng) {
                    let n, d; do { d = rng.int(3, 12); n = rng.int(1, d - 1); } while (CA.gcd(n, d) !== 1);
                    const k = rng.int(2, 8), have = n * k, tot = d * k, c = rng.pick(CONTAINERS), col = rng.pick(COLORS);
                    const askNot = rng.bool();
                    return {
                        q: R`${c.box[0].toUpperCase() + c.box.slice(1)} contains ${have} ${col} ${c.item} and some others. The probability of picking a ${col} one is \(${fr(n, d)}\). How many ${c.item} ${askNot ? `are <em>not</em> ${col}` : 'are there altogether'}?`,
                        ans: CA.num(askNot ? tot - have : tot),
                        sol: R`\(\frac{${have}}{\text{total}}=${fr(n, d)}\); since \(${have}=${n}\times${k}\), the total is \(${d}\times${k}=${tot}\).${askNot ? R` Not ${col}: \(${tot}-${have}=${tot - have}\).` : ''}`,
                    };
                },
            },
            {
                id: 'add-to-change', name: 'Change the bag to change the chance', level: 3,
                gen(rng) {
                    const [ca, cb] = rng.sample(COLORS, 2), c = rng.pick(CONTAINERS);
                    let a, b, n, d, x;
                    for (;;) {
                        a = rng.int(1, 10); b = rng.int(2, 14); d = rng.int(2, 6); n = rng.int(1, d - 1);
                        if (CA.gcd(n, d) !== 1) continue;
                        // add x of color a: (a+x)/(a+b+x) = n/d  →  x = (n(a+b) - d a)/(d - n)
                        const num = n * (a + b) - d * a;
                        if (num <= 0 || num % (d - n)) continue;
                        x = num / (d - n);
                        if (x >= 1 && x <= 30) break;
                    }
                    return {
                        q: R`${c.box[0].toUpperCase() + c.box.slice(1)} holds ${a} ${ca} and ${b} ${cb} ${c.item}. How many more ${ca} ${c.item} must be added so that the probability of picking ${ca} becomes \(${fr(n, d)}\)?`,
                        ans: CA.num(x),
                        sol: R`After adding \(x\): \(\frac{${a}+x}{${a + b}+x}=${fr(n, d)}\). Try \(x=${x}\): \(\frac{${a + x}}{${a + b + x}}=${fr(a + x, a + b + x)}\). ✓ (The ${b} ${cb} ${c.item} must be \(${fr(d - n, d)}\) of the new total ${a + b + x}.)`,
                    };
                },
            },
            {
                id: 'two-digit', name: 'Random whole numbers: count with care', level: 3,
                gen(rng) {
                    const [a, b] = rng.pick([[10, 99], [1, 100], [1, 50], [20, 80], [100, 199], [1, 60], [30, 90]]);
                    const t = rng.int(3, 9), d1 = rng.int(1, 9);
                    const ev = rng.pick([
                        { w: `has a ${d1} as one of its digits`, t: x => String(x).includes(String(d1)) },
                        { w: `has digits that add up to ${t}`, t: x => digitSum(x) === t },
                        { w: 'is a perfect square', t: x => CA.isSquare(x) },
                        { w: 'is a prime number', t: isPrime },
                        { w: `is a multiple of 6 or a multiple of 9`, t: x => x % 6 === 0 || x % 9 === 0 },
                        { w: `has two equal digits next to each other`, t: x => /(\d)\1/.test(String(x)) },
                        { w: `is divisible by both 4 and 6`, t: x => x % 12 === 0 },
                    ]);
                    const nums = range(a, b), fav = nums.filter(ev.t);
                    if (fav.length < 2) return this.gen(rng);
                    return {
                        q: R`A whole number from ${a} to ${b} (inclusive) is chosen at random. What is the probability that it ${ev.w}?`,
                        ans: CA.frac(fav.length, nums.length),
                        sol: R`There are ${nums.length} numbers. The favorable ones are ${fav.length > 12 ? `${fav.slice(0, 5).join(', ')}, …, ${fav[fav.length - 1]}` : fav.join(', ')}: ${fav.length} in all. \(P=${fr(fav.length, nums.length)}\).`,
                    };
                },
            },
        ],

        assignment: [
            ['likelihood-words', 3], ['sample-space-size', 3], ['bag-basic', 3], ['die-property', 3], ['spinner-equal', 3],
            ['number-cards', 5], ['letters', 5], ['deck', 5], ['bag-several', 4], ['compare', 4],
            ['find-total', 4], ['add-to-change', 4], ['two-digit', 4],
        ],
    });
})();
