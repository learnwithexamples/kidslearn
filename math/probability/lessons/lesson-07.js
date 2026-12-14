/* Probability · Lesson 7: Dependent Events: Drawing Without Replacement */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const list = parts => parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** \frac{n}{d} unreduced, as written on a tree branch. */
    const raw = (n, d) => R`\frac{${n}}{${d}}`;
    /** A product of unreduced fractions, its unreduced result, and the lowest-terms form when different. */
    function prodTeX(pairs) {
        const N = pairs.reduce((p, [n]) => p * n, 1), D = pairs.reduce((p, [, d]) => p * d, 1);
        const red = CA.gcd(N, D) === 1 ? '' : `=${fr(N, D)}`;
        return { tex: pairs.map(([n, d]) => raw(n, d)).join(R`\times`) + `=${raw(N, D)}${red}`, N, D };
    }
    /** Sum of several products of fractions: returns numerator/denominator over a common product denominator. */
    const prodND = pairs => [pairs.reduce((p, [n]) => p * n, 1), pairs.reduce((p, [, d]) => p * d, 1)];

    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'white', 'orange', 'black'];
    const CONTAINERS = [
        { item: 'marbles', one: 'marble', box: 'a bag' }, { item: 'candies', one: 'candy', box: 'a jar' },
        { item: 'tiles', one: 'tile', box: 'a box' }, { item: 'pens', one: 'pen', box: 'a cup' },
        { item: 'cubes', one: 'cube', box: 'a bucket' }, { item: 'counters', one: 'counter', box: 'a bag' },
        { item: 'balls', one: 'ball', box: 'a box' }, { item: 'buttons', one: 'button', box: 'a tin' },
    ];
    const bagText = (cols, cnt) => list(cols.map((c, i) => `${cnt[i]} ${c}`));
    const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
    const ord = ['first', 'second', 'third', 'fourth', 'fifth'];

    // ── Tree diagram: two draws, two colors, without replacement ─────────
    /**
     * a of color A and b of color B. opt.hide: a branch key to show as "?"
     * ('A', 'B' for the first draw; 'AA', 'AB', 'BA', 'BB' for the second);
     * opt.leaves: write each path's product at its end.
     */
    function tree2(A, B, a, b, opt = {}) {
        const n = a + b, W = 300, H = 186;
        const LA = A[0].toUpperCase(), LB = B[0].toUpperCase() === LA ? B.slice(0, 2).toUpperCase() : B[0].toUpperCase();
        const root = [12, H / 2], l1 = { A: [104, 48], B: [104, H - 48] };
        const l2 = { AA: [196, 22], AB: [196, 72], BA: [196, H - 72], BB: [196, H - 22] };
        const lab = {
            A: `${a}/${n}`, B: `${b}/${n}`,
            AA: `${a - 1}/${n - 1}`, AB: `${b}/${n - 1}`, BA: `${a}/${n - 1}`, BB: `${b - 1}/${n - 1}`,
        };
        if (opt.hide) lab[opt.hide] = '?';
        const name = k => (k.endsWith('A') ? LA : LB);
        let body = F.dot(root[0], root[1], { r: 3 });
        const branch = (p, q, key, up) => {
            body += F.line(p[0] + 4, p[1], q[0] - 10, q[1], { stroke: INK, width: 1.3 });
            const mx = (p[0] + q[0]) / 2 - 10, my = (p[1] + q[1]) / 2 + (up ? -9 : 18);
            body += F.text(mx, my, lab[key], { size: 12, bold: lab[key] === '?', fill: lab[key] === '?' ? ACCENT : INK });
            body += F.text(q[0] - 3, q[1] + 4, name(key), { size: 13, bold: true });
        };
        branch(root, l1.A, 'A', true); branch(root, l1.B, 'B', false);
        branch([l1.A[0] + 6, l1.A[1]], l2.AA, 'AA', true); branch([l1.A[0] + 6, l1.A[1]], l2.AB, 'AB', false);
        branch([l1.B[0] + 6, l1.B[1]], l2.BA, 'BA', true); branch([l1.B[0] + 6, l1.B[1]], l2.BB, 'BB', false);
        if (opt.leaves) {
            const leaf = { AA: [a, a - 1], AB: [a, b], BA: [b, a], BB: [b, b - 1] };
            Object.entries(l2).forEach(([k, [x, y]]) => {
                const [p, q] = leaf[k];
                body += F.text(x + 10, y + 4, `${name(k[0])}${name(k[1])}: ${p * q}/${n * (n - 1)}`, { size: 11, anchor: 'start' });
            });
        }
        const key = `${LA} = ${A}, ${LB} = ${B}`;
        body += F.text(W - 4, H - 4, key, { size: 10, anchor: 'end', fill: '#666' });
        return F.svg(W, H, body, { label: 'tree diagram' });
    }

    CA.register({
        id: 7,

        tutorial: [
            {
                h: 'With or without replacement?',
                html: R`
                <p>A bag holds 5 red and 3 blue marbles. You take out a marble, then take out a second one. There are two
                   very different ways to do this:</p>
                <ul>
                    <li><strong>With replacement</strong>: the first marble is put back before the second draw. The bag is
                        the same both times, so the draws are <strong>independent</strong> (lesson 4).</li>
                    <li><strong>Without replacement</strong>: the first marble is kept out. Now the bag has
                        <strong>one fewer marble</strong>, and one fewer of whatever color was drawn. The second draw
                        <em>depends</em> on the first — the events are <strong>dependent</strong>.</li>
                </ul>
                <table>
                    <tr><th></th><th>red</th><th>blue</th><th>total</th><th>\(P(\text{red})\)</th></tr>
                    <tr><td>at the start</td><td>5</td><td>3</td><td>8</td><td>\(\frac58\)</td></tr>
                    <tr><td>after a <strong>red</strong> is taken out</td><td>4</td><td>3</td><td>7</td><td>\(\frac47\)</td></tr>
                    <tr><td>after a <strong>blue</strong> is taken out</td><td>5</td><td>2</td><td>7</td><td>\(\frac57\)</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> Without replacement, after each draw the total goes down by 1
                   and the count of the color you drew goes down by 1. Every other count stays the same.</div>
                <div class="ca-tip">Real life is usually "without replacement": dealing cards, picking people for a team,
                   taking candies from a jar (you eat them!), choosing a winner and then a runner-up.</div>`,
            },
            {
                h: 'Multiplying for dependent events',
                html: R`
                <p>What is the probability of drawing two reds in a row, without replacement, from 5 red and 3 blue?</p>
                <ul>
                    <li>First draw: \(P(\text{red})=\frac58\).</li>
                    <li>Second draw, <em>after a red is gone</em>: 4 red out of 7, so \(\frac47\).</li>
                </ul>
                <div class="ca-formula">\[ P(A\text{ then }B) = P(A)\times P(B\text{ after }A) \]</div>
                <p>So \(P(\text{red, red})=\frac58\times\frac47=\frac{20}{56}=\frac{5}{14}\).</p>
                <p><strong>Why multiply?</strong> Imagine doing the experiment many times. About \(\frac58\) of the time the first
                   marble is red, and in \(\frac47\) <em>of those</em> cases the second is red too. A fraction of a fraction
                   is a product.</p>
                <p><strong>Check by counting.</strong> Label the marbles so each is different. There are \(8\times7=56\) ordered
                   ways to draw two marbles (8 choices, then 7). Red-then-red: \(5\times4=20\) ways. \(\frac{20}{56}\) ✓.</p>
                <div class="ca-warn">The most common mistake is to forget to change the second fraction. With replacement the
                   answer would be \(\frac58\times\frac58=\frac{25}{64}\) — a different number. Always ask: "what is left in
                   the bag <em>now</em>?"</div>`,
            },
            {
                h: 'Tree diagrams with changing denominators',
                html: R`
                <p>A tree diagram shows every path. Without replacement, the second-stage fractions <strong>change</strong>
                   depending on which branch you are on:</p>
                ${F.row(tree2('red', 'blue', 5, 3, { leaves: true }))}
                <ul>
                    <li>Every second-stage denominator is \(7\), because one marble has gone.</li>
                    <li>After R, there are 4 red left (\(\frac47\)); after B, there are still 5 red (\(\frac57\)).</li>
                    <li>Multiply <strong>along</strong> a path to get the probability of that path.</li>
                </ul>
                <div class="ca-key"><strong>Two checks that catch mistakes.</strong> (1) The branches leaving any point add to 1:
                   \(\frac47+\frac37=1\). (2) All the path probabilities add to 1:
                   \(\frac{20}{56}+\frac{15}{56}+\frac{15}{56}+\frac{6}{56}=\frac{56}{56}\).</div>`,
            },
            {
                h: 'Both the same color',
                html: R`
                <p>"Both the same color" happens along <strong>more than one path</strong> — both red <em>or</em> both blue.
                   These paths are mutually exclusive, so <strong>multiply along each path, then add</strong> the paths
                   (lesson 5's "just add" rule).</p>
                <p>From 5 red and 3 blue: \(P(\text{same})=\frac58\times\frac47+\frac38\times\frac27=\frac{20}{56}+\frac{6}{56}=\frac{26}{56}=\frac{13}{28}\).</p>
                <div class="ca-tip"><strong>Multiply along, add across.</strong> "And then" (one draw after another) means
                   multiply. "Or" between whole paths means add.</div>`,
            },
            {
                h: 'One of each — don\'t forget the other order',
                html: R`
                <p>"One red and one blue" can happen in <strong>two orders</strong>: red then blue, or blue then red.</p>
                <p>\(P(\text{RB})=\frac58\times\frac37=\frac{15}{56}\) and \(P(\text{BR})=\frac38\times\frac57=\frac{15}{56}\).</p>
                <p>So \(P(\text{one of each})=\frac{15}{56}+\frac{15}{56}=\frac{30}{56}=\frac{15}{28}\).</p>
                <div class="ca-warn"><strong>The classic slip</strong> is to work out only red-then-blue and stop, getting
                   \(\frac{15}{56}\) — exactly half the right answer. Unless the question says "first … then …", list every order.</div>
                <p>Notice the two orders have the <em>same</em> probability (the numerators are the same numbers, multiplied in a
                   different order). So a shortcut is \(2\times\frac{15}{56}\).</p>
                <p>Check: same color \(+\) one of each \(=\frac{26}{56}+\frac{30}{56}=1\) ✓ — with two colors, two marbles
                   are either the same or different.</p>`,
            },
            {
                h: 'Three draws, and choosing people',
                html: R`
                <p>Keep going for more draws: each new fraction has a denominator one smaller.</p>
                <p><strong>Example.</strong> From 5 red and 3 blue, draw three. \(P(\text{all red})=\frac58\times\frac47\times\frac36=\frac{60}{336}=\frac{5}{28}\).</p>
                <p><strong>Exactly two red</strong> out of three draws: the blue can come 1st, 2nd or 3rd — three orders (BRR, RBR, RRB),
                   each with probability \(\frac{5\cdot4\cdot3}{8\cdot7\cdot6}=\frac{60}{336}\), so the total is \(3\times\frac{60}{336}=\frac{15}{28}\).</p>
                <p><strong>Choosing people</strong> is drawing without replacement — the same person can't be chosen twice.
                   A club has 6 girls and 4 boys. A president and then a vice-president are chosen at random.
                   \(P(\text{both girls})=\frac{6}{10}\times\frac59=\frac{30}{90}=\frac13\).</p>
                <div class="ca-tip">Later (lesson 9) you'll count such selections with combinations, \(\binom{n}{r}\). Multiplying
                   along the draws, as here, always gives the same answer and is often quicker.</div>`,
            },
            {
                h: '"At least one" and a surprising fact',
                html: R`
                <p><strong>At least one</strong> red in two draws is everything except "no red at all", so use the complement:</p>
                <p>From 5 red and 3 blue: \(P(\text{no red})=\frac38\times\frac27=\frac{6}{56}\), so \(P(\text{at least one red})=1-\frac{6}{56}=\frac{50}{56}=\frac{25}{28}\).</p>
                <p><strong>What is the chance the <em>second</em> marble is red</strong> (if you don't look at the first)? Add the
                   two paths that end in red:</p>
                <p>\(\frac58\times\frac47+\frac38\times\frac57=\frac{20}{56}+\frac{15}{56}=\frac{35}{56}=\frac58\).</p>
                <div class="ca-key"><strong>Surprise!</strong> It is \(\frac58\) — exactly the same as for the first draw. If you
                   know nothing about the earlier draws, every position is equally likely to be red. (Dealing a card to the
                   second player is just as fair as dealing to the first.)</div>`,
            },
            {
                h: 'Working backwards: how many were in the bag?',
                html: R`
                <p><strong>Example.</strong> A bag has some red marbles and 3 blue ones. Two are drawn without replacement, and
                   \(P(\text{both red})=\frac{5}{12}\). How many red marbles are there?</p>
                <p>With \(r\) red, \(P(\text{both red})=\frac{r}{r+3}\times\frac{r-1}{r+2}\). Try values:</p>
                <table>
                    <tr><th>\(r\)</th><th>\(\frac{r(r-1)}{(r+3)(r+2)}\)</th></tr>
                    <tr><td>5</td><td>\(\frac{20}{56}=\frac{5}{14}\)</td></tr>
                    <tr><td>6</td><td>\(\frac{30}{72}=\frac{5}{12}\) ✓</td></tr>
                    <tr><td>7</td><td>\(\frac{42}{90}=\frac{7}{15}\)</td></tr>
                </table>
                <p>So there are <strong>6 red marbles</strong>. As \(r\) grows the probability grows, so there is only one answer.</p>
                <div class="ca-tip">Organized trial and improvement is a perfectly good method here. Notice the pattern: the
                   numerator is two consecutive numbers multiplied, \(r(r-1)\), and so is the denominator.</div>`,
            },
        ],

        summary: [
            { topic: 'The bag changes', points: [
                'Without replacement: total −1, and that color −1, after each draw.',
                'With replacement: independent; without: dependent.',
            ] },
            { topic: 'Multiply along', points: [
                R`\(P(A\text{ then }B)=P(A)\times P(B\text{ after }A)\).`,
                'Tree: branches from a point add to 1; all paths add to 1.',
            ] },
            { topic: 'Add across', points: [
                'Same color: add the RR and BB paths.',
                'One of each: two orders, RB and BR.',
                R`Exactly two of three: three orders. At least one \(=1-P(\text{none})\).`,
            ] },
            { topic: 'Working back', points: [
                R`Write the product with an unknown, e.g. \(\frac{r}{n}\times\frac{r-1}{n-1}\), and try values.`,
            ] },
        ],

        examples: [
            {
                title: 'Two in a row',
                q: R`A jar has 7 cherry and 5 lemon candies. Two candies are taken at random, one after the other, and eaten. What is the probability that both are cherry?`,
                steps: [
                    R`First candy: \(P(\text{cherry})=\frac{7}{12}\).`,
                    R`It is eaten, so 6 cherry are left out of 11: \(\frac{6}{11}\).`,
                    R`\(\frac{7}{12}\times\frac{6}{11}=\frac{42}{132}=\frac{7}{22}\).`,
                ],
                answer: R`\(\frac{7}{22}\)`,
            },
            {
                title: 'With versus without replacement',
                q: R`A box has 4 green and 6 white tiles. Find the probability of drawing a white tile and then a green tile (a) with replacement, (b) without replacement.`,
                steps: [
                    R`(a) The box doesn't change: \(\frac{6}{10}\times\frac{4}{10}=\frac{24}{100}=\frac{6}{25}\).`,
                    R`(b) After a white is removed, 9 tiles are left and all 4 greens are still there: \(\frac{6}{10}\times\frac49=\frac{24}{90}=\frac{4}{15}\).`,
                    R`Without replacement is a little <em>more</em> likely here, because removing a white makes green a bigger share of the box.`,
                ],
                answer: R`(a) \(\frac{6}{25}\), (b) \(\frac{4}{15}\)`,
            },
            {
                title: 'Same color with a tree',
                q: R`A bag has 4 red and 6 blue marbles. Two are drawn without replacement. What is the probability that they are the same color?`,
                fig: tree2('red', 'blue', 4, 6, { leaves: true }),
                steps: [
                    R`RR: \(\frac{4}{10}\times\frac39=\frac{12}{90}\).`,
                    R`BB: \(\frac{6}{10}\times\frac59=\frac{30}{90}\).`,
                    R`Add the two paths: \(\frac{12+30}{90}=\frac{42}{90}=\frac{7}{15}\).`,
                ],
                answer: R`\(\frac{7}{15}\)`,
            },
            {
                title: 'One of each: two orders',
                q: R`A drawer holds 5 black socks and 7 gray socks. Two socks are pulled out in the dark. What is the probability of getting one black and one gray sock?`,
                steps: [
                    R`Black then gray: \(\frac{5}{12}\times\frac{7}{11}=\frac{35}{132}\).`,
                    R`Gray then black: \(\frac{7}{12}\times\frac{5}{11}=\frac{35}{132}\).`,
                    R`Total: \(\frac{70}{132}=\frac{35}{66}\).`,
                ],
                answer: R`\(\frac{35}{66}\)`,
            },
            {
                title: 'Choosing people for roles',
                q: R`A team has 5 seventh-graders and 4 sixth-graders. A captain, a vice-captain and a scorekeeper are chosen at random (three different people). What is the probability that all three are seventh-graders?`,
                steps: [
                    R`Captain: \(\frac59\). Then 4 seventh-graders of 8 people: \(\frac48\). Then 3 of 7: \(\frac37\).`,
                    R`\(\frac59\times\frac48\times\frac37=\frac{60}{504}=\frac{5}{42}\).`,
                ],
                answer: R`\(\frac{5}{42}\)`,
            },
            {
                title: 'Finding the unknown',
                q: R`A bag holds 10 marbles: some are red and the rest are white. Two are drawn without replacement, and the probability that both are red is \(\frac{1}{15}\). How many red marbles are there?`,
                steps: [
                    R`With \(r\) red: \(\frac{r}{10}\times\frac{r-1}{9}=\frac{r(r-1)}{90}\).`,
                    R`We need \(\frac{r(r-1)}{90}=\frac{1}{15}=\frac{6}{90}\), so \(r(r-1)=6\).`,
                    R`\(3\times2=6\), so \(r=3\).`,
                ],
                answer: '3 red marbles',
            },
        ],

        practice: [
            {
                id: 'next-draw', name: 'What is left in the bag?', level: 1,
                gen(rng) {
                    const k = rng.int(2, 4), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(2, 10)), c = rng.pick(CONTAINERS), who = rng.pick(NAMES);
                    const removed = rng.int(1, 2), out = range(1, removed).map(() => rng.int(0, k - 1));
                    const left = cnt.slice(); out.forEach(i => { left[i]--; });
                    if (left.some(x => x < 0)) return this.gen(rng);
                    const t = rng.int(0, k - 1), n = sum(left);
                    const took = removed === 1 ? `${an(cols[out[0]])} ${c.one}` : (out[0] === out[1] ? `two ${cols[out[0]]} ${c.item}` : `${an(cols[out[0]])} ${c.one} and ${an(cols[out[1]])} ${c.one}`);
                    return mk(R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. ${who} takes out ${took} and does not put ${removed === 1 ? 'it' : 'them'} back. What is the probability that the next ${c.one} ${who} takes is ${cols[t]}?`,
                        CA.frac(left[t], n),
                        R`Now there are \(${sum(cnt)}-${removed}=${n}\) ${c.item} left, and ${left[t]} of them are ${cols[t]}: \(${raw(left[t], n)}${CA.gcd(left[t], n) > 1 ? '=' + fr(left[t], n) : ''}\).`,
                        { bag: cols.map((x, i) => [x, cnt[i]]), out: out.map(i => cols[i]), target: cols[t] });
                },
            },
            {
                id: 'two-in-order', name: 'First this, then that', level: 1,
                gen(rng) {
                    const k = rng.int(2, 3), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(2, 9)), c = rng.pick(CONTAINERS);
                    const i = rng.int(0, k - 1), j = rng.int(0, k - 1), n = sum(cnt);
                    const second = j === i ? cnt[j] - 1 : cnt[j];
                    const pt = prodTeX([[cnt[i], n], [second, n - 1]]);
                    return mk(R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. Two are taken out, one after the other, without replacement. What is the probability that the first is ${cols[i]} and the second is ${cols[j]}?`,
                        CA.frac(pt.N, pt.D),
                        R`${j === i ? `After ${an(cols[i])} is gone, ${second} ${cols[j]} are left` : `All ${second} ${cols[j]} are still there`} out of ${n - 1}: \(${pt.tex}\).`,
                        { bag: cols.map((x, t) => [x, cnt[t]]), seq: [cols[i], cols[j]] });
                },
            },
            {
                id: 'with-vs-without', name: 'With or without replacement?', level: 1,
                gen(rng) {
                    const [A, B] = rng.sample(COLORS, 2), a = rng.int(2, 9), b = rng.int(2, 9), n = a + b, c = rng.pick(CONTAINERS);
                    const same = rng.bool();
                    const [x, y] = same ? [a, a - 1] : [a, b];
                    const withP = same ? a * a / (n * n) : a * b / (n * n), woP = x * y / (n * (n - 1));
                    const W = 'With replacement gives the greater probability', O = 'Without replacement gives the greater probability', E = 'Both ways give the same probability';
                    const right = withP > woP ? W : woP > withP ? O : E;
                    const ans = CA.mc(rng, right, [W, O, E].filter(z => z !== right), {});
                    const ev = same ? `two ${A} ${c.item}` : `${an(A)} ${c.one} first and then ${an(B)} ${c.one}`;
                    return mk(R`${cap(c.box)} holds ${a} ${A} and ${b} ${B} ${c.item}. Two are drawn. Compare the probability of getting ${ev} with replacement and without replacement.`,
                        ans,
                        R`With: \(${raw(a, n)}\times${raw(same ? a : b, n)}=${raw(same ? a * a : a * b, n * n)}\). Without: \(${raw(x, n)}\times${raw(y, n - 1)}=${raw(x * y, n * (n - 1))}\). ${same ? `Taking out ${an(A)} leaves fewer ${A} ${c.item}, so without replacement is smaller.` : `Taking out ${an(A)} makes ${B} a bigger share, so without replacement is larger.`}`,
                        { a, b, same, choices: ans.choices });
                },
            },
            {
                id: 'tree-read', name: 'Read and complete a tree', level: 1,
                gen(rng) {
                    const [A, B] = rng.sample(['red', 'blue', 'green', 'yellow', 'purple', 'white', 'orange'], 2), a = rng.int(2, 9), b = rng.int(2, 9), n = a + b;
                    if (A[0] === B[0]) return this.gen(rng);
                    const c = rng.pick(CONTAINERS);
                    if (rng.bool()) {
                        const hide = rng.pick(['AA', 'AB', 'BA', 'BB']);
                        const v = { AA: [a - 1, n - 1], AB: [b, n - 1], BA: [a, n - 1], BB: [b - 1, n - 1] }[hide];
                        const why = { AA: `after ${an(A)} is taken, ${a - 1} ${A} remain`, AB: `after ${an(A)} is taken, all ${b} ${B} remain`, BA: `after ${an(B)} is taken, all ${a} ${A} remain`, BB: `after ${an(B)} is taken, ${b - 1} ${B} remain` }[hide];
                        return mk(R`${cap(c.box)} holds ${a} ${A} and ${b} ${B} ${c.item}. Two are drawn without replacement. What probability belongs on the branch marked “?”`,
                            CA.frac(v[0], v[1]),
                            R`Out of ${n - 1} ${c.item} left, ${why}: \(${raw(v[0], v[1])}\).`,
                            { a, b, hide, kind: 'missing' }, tree2(A, B, a, b, { hide }));
                    }
                    const path = rng.pick(['AA', 'AB', 'BA', 'BB']);
                    const p1 = path[0] === 'A' ? a : b, p2 = { AA: a - 1, AB: b, BA: a, BB: b - 1 }[path];
                    const w = c => (c === 'A' ? A : B);
                    const pt = prodTeX([[p1, n], [p2, n - 1]]);
                    return mk(R`The tree shows two draws without replacement from ${c.box} of ${a} ${A} and ${b} ${B} ${c.item}. What is the probability that the first is ${w(path[0])} and the second is ${w(path[1])}?`,
                        CA.frac(pt.N, pt.D),
                        R`Multiply along the ${w(path[0])}–${w(path[1])} path: \(${pt.tex}\).`,
                        { a, b, path, kind: 'path' }, tree2(A, B, a, b));
                },
            },
            {
                id: 'same-color', name: 'Both the same color', level: 2,
                gen(rng) {
                    const k = rng.pick([2, 2, 3]), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(2, 8)), c = rng.pick(CONTAINERS);
                    const n = sum(cnt), D = n * (n - 1), N = sum(cnt.map(x => x * (x - 1)));
                    const terms = cols.map((x, i) => raw(cnt[i], n) + R`\times` + raw(cnt[i] - 1, n - 1));
                    const parts = cnt.map(x => x * (x - 1));
                    return mk(R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. Two are picked at random without replacement. What is the probability that both are the same color?`,
                        CA.frac(N, D),
                        R`Add one path per color: \(${terms.join('+')}=\frac{${parts.join('+')}}{${D}}=${fr(N, D)}\).`,
                        { bag: cols.map((x, i) => [x, cnt[i]]), ev: 'same' });
                },
            },
            {
                id: 'one-of-each', name: 'One of each (two orders)', level: 2,
                gen(rng) {
                    const k = rng.pick([2, 2, 3]), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(2, 9)), c = rng.pick(CONTAINERS);
                    const n = sum(cnt), [i, j] = rng.sample(range(0, k - 1), 2).sort();
                    const N = 2 * cnt[i] * cnt[j], D = n * (n - 1);
                    const who = rng.pick(NAMES);
                    const kind = rng.int(0, 1);
                    const q = kind === 0
                        ? R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. ${who} takes two at random without replacement. What is the probability of getting one ${cols[i]} and one ${cols[j]}?`
                        : R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. ${who} grabs two at once. What is the probability that one is ${cols[i]} and the other is ${cols[j]}?`;
                    return mk(q, CA.frac(N, D),
                        R`${kind ? 'Grabbing two at once is the same as drawing two without replacement. ' : ''}${cap(cols[i])} then ${cols[j]}: \(${raw(cnt[i], n)}\times${raw(cnt[j], n - 1)}\); ${cols[j]} then ${cols[i]}: \(${raw(cnt[j], n)}\times${raw(cnt[i], n - 1)}\). Total \(2\times${raw(cnt[i] * cnt[j], D)}=${fr(N, D)}\).`,
                        { bag: cols.map((x, t) => [x, cnt[t]]), ev: 'pair', pair: [cols[i], cols[j]] });
                },
            },
            {
                id: 'three-draws', name: 'Three draws in a row', level: 2,
                gen(rng) {
                    const k = rng.int(2, 3), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(3, 9)), c = rng.pick(CONTAINERS);
                    const n = sum(cnt), kind = rng.int(0, 2);
                    if (kind === 0) {
                        const i = rng.int(0, k - 1), x = cnt[i];
                        const pt = prodTeX([[x, n], [x - 1, n - 1], [x - 2, n - 2]]);
                        return mk(R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. Three are drawn without replacement. What is the probability that all three are ${cols[i]}?`,
                            CA.frac(pt.N, pt.D), R`Each draw has one fewer ${cols[i]} and one fewer ${c.one} in total: \(${pt.tex}\).`,
                            { bag: cols.map((y, t) => [y, cnt[t]]), seq: [cols[i], cols[i], cols[i]] });
                    }
                    if (kind === 1) {
                        const seq = range(1, 3).map(() => rng.int(0, k - 1));
                        if (new Set(seq).size === 1) return this.gen(rng);
                        const left = cnt.slice(), pairs = [];
                        seq.forEach((s, t) => { pairs.push([left[s], n - t]); left[s]--; });
                        const pt = prodTeX(pairs);
                        return mk(R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. Three are drawn one at a time without replacement. What is the probability of ${seq.map((s, t) => `${ord[t] === 'first' ? '' : 'then '}${cols[s]}`).join(', ')}, in that order?`,
                            CA.frac(pt.N, pt.D), R`Update the bag after each draw: \(${pt.tex}\).`,
                            { bag: cols.map((y, t) => [y, cnt[t]]), seq: seq.map(s => cols[s]) });
                    }
                    const N = sum(cnt.map(x => x * (x - 1) * (x - 2))), D = n * (n - 1) * (n - 2);
                    return mk(R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. Three are drawn without replacement. What is the probability that all three are the same color?`,
                        CA.frac(N, D),
                        R`One path per color: \(\frac{${cnt.map(x => R`${x}\cdot${x - 1}\cdot${x - 2}`).join('+')}}{${n}\cdot${n - 1}\cdot${n - 2}}=\frac{${N}}{${D}}=${fr(N, D)}\).`,
                        { bag: cols.map((y, t) => [y, cnt[t]]), ev: 'same', k: 3 });
                },
            },
            {
                id: 'roles', name: 'Choosing people for roles', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { grp: 'A club', A: 'girls', B: 'boys', a1: 'girl', b1: 'boy' },
                        { grp: 'A team', A: 'seventh-graders', B: 'sixth-graders', a1: 'seventh-grader', b1: 'sixth-grader' },
                        { grp: 'A committee', A: 'teachers', B: 'parents', a1: 'teacher', b1: 'parent' },
                        { grp: 'A band', A: 'drummers', B: 'singers', a1: 'drummer', b1: 'singer' },
                    ]);
                    const roles = rng.pick([['president', 'vice-president'], ['captain', 'vice-captain'], ['winner', 'runner-up'], ['leader', 'assistant']]);
                    const a = rng.int(2, 9), b = rng.int(2, 9), n = a + b;
                    const kind = rng.int(0, 3);
                    let q, N, D, sol, ev;
                    const head = R`${ctx.grp} has ${a} ${ctx.A} and ${b} ${ctx.B}. A ${roles[0]} and then a ${roles[1]} are chosen at random (two different people).`;
                    if (kind === 0) {
                        const pt = prodTeX([[a, n], [a - 1, n - 1]]); [N, D] = [pt.N, pt.D];
                        q = R`${head} What is the probability that both are ${ctx.A}?`; sol = R`\(${pt.tex}\).`; ev = ['A', 'A'];
                    } else if (kind === 1) {
                        const pt = prodTeX([[b, n], [a, n - 1]]); [N, D] = [pt.N, pt.D];
                        q = R`${head} What is the probability that the ${roles[0]} is a ${ctx.b1} and the ${roles[1]} is a ${ctx.a1}?`; sol = R`\(${pt.tex}\) — all ${a} ${ctx.A} are still available for the second role.`; ev = ['B', 'A'];
                    } else if (kind === 2) {
                        N = 2 * a * b; D = n * (n - 1);
                        q = R`${head} What is the probability that one is a ${ctx.a1} and the other is a ${ctx.b1}?`;
                        sol = R`Two orders: \(${raw(a, n)}\times${raw(b, n - 1)}+${raw(b, n)}\times${raw(a, n - 1)}=\frac{${2 * a * b}}{${D}}=${fr(N, D)}\).`; ev = 'pair';
                    } else {
                        const [p1, p2] = rng.sample(NAMES, 2);
                        N = 1; D = n * (n - 1);
                        q = R`${head} ${p1} and ${p2} are both in the group. What is the probability that ${p1} is ${roles[0]} and ${p2} is ${roles[1]}?`;
                        sol = R`${p1} first: \(\frac{1}{${n}}\); then ${p2} from the ${n - 1} left: \(\frac{1}{${n - 1}}\). Product \(${fr(1, D)}\).`; ev = 'named';
                    }
                    return mk(q, CA.frac(N, D), sol, { a, b, ev });
                },
            },
            {
                id: 'cards-two', name: 'Two cards from a deck', level: 2,
                gen(rng) {
                    const rk = rng.pick(['ace', 'king', 'queen', 'jack', '7', '10']), rk2 = rng.pick(['ace', 'king', 'queen', 'jack', '5', '9'].filter(x => x !== rk));
                    const suit = rng.pick(['hearts', 'spades', 'diamonds', 'clubs']);
                    const evs = [
                        { w: `both cards are ${rk}s`, p: [[4, 52], [3, 51]], id: ['rank2', rk] },
                        { w: `both cards are ${suit}`, p: [[13, 52], [12, 51]], id: ['suit2', suit] },
                        { w: `both cards are red`, p: [[26, 52], [25, 51]], id: ['red2'] },
                        { w: `both cards are face cards (J, Q or K)`, p: [[12, 52], [11, 51]], id: ['face2'] },
                        { w: `the first card is ${/^[a8]/.test(rk) ? 'an' : 'a'} ${rk} and the second is ${/^[a8]/.test(rk2) ? 'an' : 'a'} ${rk2}`, p: [[4, 52], [4, 51]], id: ['seq', rk, rk2] },
                        { w: `the first card is a heart and the second is a spade`, p: [[13, 52], [13, 51]], id: ['hs'] },
                        { w: `the second card has the same rank as the first (a pair)`, p: [[52, 52], [3, 51]], id: ['pair'] },
                        { w: `the second card is the same suit as the first`, p: [[52, 52], [12, 51]], id: ['samesuit'] },
                    ];
                    const ev = rng.pick(evs), pt = prodTeX(ev.p);
                    return mk(R`Two cards are dealt from a well-shuffled standard 52-card deck (the first is not put back). What is the probability that ${ev.w}?`,
                        CA.frac(pt.N, pt.D),
                        R`${ev.id[0] === 'pair' || ev.id[0] === 'samesuit' ? 'The first card can be anything; then count what is left that matches it. ' : ''}\(${pt.tex}\).`,
                        { id: ev.id });
                },
            },
            {
                id: 'socks', name: 'Socks in a drawer', level: 2,
                gen(rng) {
                    const k = rng.pick([2, 2, 3]), cols = rng.sample(['black', 'white', 'gray', 'blue', 'red', 'green'], k);
                    const pairs = cols.map(() => rng.int(1, 6)), cnt = pairs.map(x => 2 * x), n = sum(cnt);
                    const who = rng.pick(NAMES), desc = list(cols.map((x, i) => `${pairs[i]} pair${pairs[i] > 1 ? 's' : ''} of ${x}`));
                    const ask = rng.bool(0.65) ? 'match' : 'nomatch';
                    const same = sum(cnt.map(x => x * (x - 1))), D = n * (n - 1);
                    const N = ask === 'match' ? same : D - same;
                    return mk(R`${who}'s drawer holds ${desc} socks, all mixed up. ${who} pulls out two socks in the dark. What is the probability that they ${ask === 'match' ? 'are the same color' : 'do <em>not</em> match'}?`,
                        CA.frac(N, D),
                        R`There are ${n} socks (${list(cols.map((x, i) => `${cnt[i]} ${x}`))}). Same color: \(\frac{${cnt.map(x => R`${x}\cdot${x - 1}`).join('+')}}{${n}\cdot${n - 1}}=\frac{${same}}{${D}}${ask === 'nomatch' ? '' : '=' + fr(N, D)}\).${ask === 'nomatch' ? R` No match: \(1-\frac{${same}}{${D}}=${fr(N, D)}\).` : ''}`,
                        { bag: cols.map((x, i) => [x, cnt[i]]), ev: ask === 'match' ? 'same' : 'diff' });
                },
            },
            {
                id: 'at-least-one', name: 'At least one', level: 2,
                gen(rng) {
                    const [A, B] = rng.sample(COLORS, 2), a = rng.int(2, 8), b = rng.int(2, 9), n = a + b, c = rng.pick(CONTAINERS);
                    const draws = rng.pick([2, 2, 3]);
                    if (draws > b) return this.gen(rng);
                    const pairs = range(0, draws - 1).map(t => [b - t, n - t]);
                    const [pn, pd] = prodND(pairs);
                    return mk(R`${cap(c.box)} holds ${a} ${A} and ${b} ${B} ${c.item}. ${draws === 2 ? 'Two' : 'Three'} are drawn without replacement. What is the probability that at least one is ${A}?`,
                        CA.frac(pd - pn, pd),
                        R`The opposite is “no ${A} at all”: \(${pairs.map(([x, y]) => raw(x, y)).join(R`\times`)}=${raw(pn, pd)}\). So \(P=1-${raw(pn, pd)}=${fr(pd - pn, pd)}\).`,
                        { bag: [[A, a], [B, b]], k: draws, ev: 'atLeast', color: A });
                },
            },
            {
                id: 'unknown-count', name: 'Find the unknown number', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2), c = rng.pick(CONTAINERS), [A, B] = rng.sample(COLORS, 2);
                    // f(x) gives P for a candidate count x; the answer must be the only x from 1 to 60 that matches.
                    let f, x, q, sol, label;
                    if (kind === 0) {           // total known, red unknown, P(both red)
                        const n = rng.int(6, 16); x = rng.int(2, n - 1);
                        f = r => [r * (r - 1), n * (n - 1)];
                        label = R`\frac{r}{${n}}\times\frac{r-1}{${n - 1}}`;
                        const [pn, pd] = CA.reduce(...f(x));
                        q = R`${cap(c.box)} holds ${n} ${c.item}, some ${A} and the rest ${B}. Two are drawn without replacement. The probability that both are ${A} is \(${fr(pn, pd)}\). How many ${A} ${c.item} are there?`;
                        sol = R`\(${label}=${fr(pn, pd)}\) means \(r(r-1)=${x * (x - 1)}\), and \(${x}\times${x - 1}=${x * (x - 1)}\), so \(r=${x}\).`;
                    } else if (kind === 1) {    // b of B known, A unknown, P(both A)
                        const b = rng.int(1, 6); x = rng.int(2, 12);
                        f = r => [r * (r - 1), (r + b) * (r + b - 1)];
                        const [pn, pd] = CA.reduce(...f(x));
                        q = R`${cap(c.box)} holds some ${A} ${c.item} and ${b} ${B} ${c.item}. Two are drawn without replacement. The probability that both are ${A} is \(${fr(pn, pd)}\). How many ${A} ${c.item} are in the ${c.box.split(' ')[1]}?`;
                        sol = R`With \(r\) ${A}: \(\frac{r}{r+${b}}\times\frac{r-1}{r+${b - 1}}\). Trying values, \(r=${x}\) gives \(\frac{${x * (x - 1)}}{${(x + b) * (x + b - 1)}}=${fr(pn, pd)}\) ✓.`;
                    } else {                    // a of A known, B unknown, P(one of each)
                        const a = rng.int(2, 8); x = rng.int(2, 12);
                        f = r => [2 * a * r, (a + r) * (a + r - 1)];
                        const [pn, pd] = CA.reduce(...f(x));
                        q = R`${cap(c.box)} holds ${a} ${A} ${c.item} and some ${B} ones. Two are drawn without replacement. The probability of getting one of each color is \(${fr(pn, pd)}\). How many ${B} ${c.item} are there? (There are at most 20.)`;
                        sol = R`With \(r\) ${B}: \(2\times\frac{${a}}{${a}+r}\times\frac{r}{${a - 1}+r}\). Trying values, \(r=${x}\) gives \(\frac{${2 * a * x}}{${(a + x) * (a + x - 1)}}=${fr(pn, pd)}\) ✓.`;
                    }
                    const target = f(x), hits = range(1, kind === 2 ? 20 : 60).filter(r => { const [p, d] = f(r); return d > 0 && p * target[1] === target[0] * d; });
                    if (hits.length !== 1 || (kind === 0 && x * (x - 1) === 0)) return this.gen(rng);
                    return mk(q, CA.num(x), sol, { kind, x, q });
                },
            },
            {
                id: 'exactly-of-three', name: 'Three draws: count the orders', level: 3,
                gen(rng) {
                    const c = rng.pick(CONTAINERS);
                    if (rng.bool()) {
                        const [A, B] = rng.sample(COLORS, 2), a = rng.int(3, 9), b = rng.int(3, 9), n = a + b;
                        const two = rng.pick([A, B]), one = two === A ? B : A, t = two === A ? a : b, o = two === A ? b : a;
                        const each = t * (t - 1) * o, D = n * (n - 1) * (n - 2);
                        return mk(R`${cap(c.box)} holds ${a} ${A} and ${b} ${B} ${c.item}. Three are drawn without replacement. What is the probability of getting exactly two ${two} ${c.item}?`,
                            CA.frac(3 * each, D),
                            R`The ${one} one can be 1st, 2nd or 3rd: 3 orders, each \(\frac{${t}\cdot${t - 1}\cdot${o}}{${n}\cdot${n - 1}\cdot${n - 2}}=${raw(each, D)}\). Total \(3\times${raw(each, D)}=${fr(3 * each, D)}\).`,
                            { bag: [[A, a], [B, b]], k: 3, ev: 'count', color: two, eq: 2 });
                    }
                    const cols = rng.sample(COLORS, 3), cnt = cols.map(() => rng.int(2, 7)), n = sum(cnt);
                    const each = cnt[0] * cnt[1] * cnt[2], D = n * (n - 1) * (n - 2);
                    return mk(R`${cap(c.box)} holds ${bagText(cols, cnt)} ${c.item}. Three are drawn without replacement. What is the probability of getting one of each color?`,
                        CA.frac(6 * each, D),
                        R`There are \(3\times2\times1=6\) orders of the three colors, each \(\frac{${cnt.join(R`\cdot`)}}{${n}\cdot${n - 1}\cdot${n - 2}}=${raw(each, D)}\). Total \(6\times${raw(each, D)}=${fr(6 * each, D)}\).`,
                        { bag: cols.map((x, i) => [x, cnt[i]]), k: 3, ev: 'allDiff' });
                },
            },
            {
                id: 'first-success', name: 'Waiting for the first success', level: 3,
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const n = rng.int(4, 12), t = rng.int(2, Math.min(4, n)), who = rng.pick(NAMES);
                        const pairs = range(0, t - 2).map(s => [n - 1 - s, n - s]).concat([[1, n - t + 1]]);
                        const [pn, pd] = prodND(pairs);
                        return mk(R`${who} has ${n} similar keys and only one opens the door. ${who} tries them one at a time in random order, never trying the same key twice. What is the probability that the door opens on the ${ord[t - 1]} try?`,
                            CA.frac(pn, pd),
                            R`Wrong ${t - 1 === 1 ? 'key' : 'keys'} first, then the right one: \(${pairs.map(([x, y]) => raw(x, y)).join(R`\times`)}=${fr(pn, pd)}\). (Every position is equally likely!)`,
                            { keys: n, t });
                    }
                    const [A, B] = rng.sample(COLORS, 2), a = rng.int(1, 6), b = rng.int(2, 9), n = a + b, c = rng.pick(CONTAINERS);
                    const t = rng.int(2, Math.min(4, b + 1));
                    const pairs = range(0, t - 2).map(s => [b - s, n - s]).concat([[a, n - t + 1]]);
                    const [pn, pd] = prodND(pairs);
                    return mk(R`${cap(c.box)} holds ${a} ${A} and ${b} ${B} ${c.item}. ${c.item[0].toUpperCase() + c.item.slice(1)} are drawn one at a time without replacement until ${an(A)} one appears. What is the probability that the first ${A} ${c.one} is the ${ord[t - 1]} one drawn?`,
                        CA.frac(pn, pd),
                        R`${t - 1} ${B} first, then ${A}: \(${pairs.map(([x, y]) => raw(x, y)).join(R`\times`)}=${raw(pn, pd)}${CA.gcd(pn, pd) > 1 ? '=' + fr(pn, pd) : ''}\).`,
                        { bag: [[A, a], [B, b]], k: t, ev: 'firstAt', color: A });
                },
            },
            {
                id: 'second-draw', name: 'What about the second draw?', level: 3,
                gen(rng) {
                    const [A, B] = rng.sample(COLORS, 2), a = rng.int(2, 9), b = rng.int(2, 9), n = a + b, c = rng.pick(CONTAINERS), who = rng.pick(NAMES);
                    const kind = rng.int(0, 1);
                    if (kind === 0) {
                        const tgt = rng.pick([A, B]), x = tgt === A ? a : b, y = n - x;
                        const N = x * (x - 1) + y * x, D = n * (n - 1);
                        return mk(R`${cap(c.box)} holds ${a} ${A} and ${b} ${B} ${c.item}. ${who} takes one and hides it without looking, then takes a second ${c.one}. What is the probability that the <em>second</em> ${c.one} is ${tgt}?`,
                            CA.frac(N, D),
                            R`Two paths end in ${tgt}: \(${raw(x, n)}\times${raw(x - 1, n - 1)}+${raw(y, n)}\times${raw(x, n - 1)}=\frac{${x * (x - 1)}+${y * x}}{${D}}=${fr(N, D)}\) — the same as \(${raw(x, n)}\) for the first draw!`,
                            { bag: [[A, a], [B, b]], k: 2, ev: 'nth', color: tgt, pos: 2 });
                    }
                    // Different colors on draws 2 and 3? Keep it to: second and third both A.
                    const N = a * (a - 1), D = n * (n - 1);
                    return mk(R`${cap(c.box)} holds ${a} ${A} and ${b} ${B} ${c.item}. Three are drawn without replacement, but the first one is set aside without anyone seeing it. What is the probability that the second and third ${c.item} are both ${A}?`,
                        CA.frac(N, D),
                        R`Add the two cases for the hidden first ${c.one}: \(\frac{${a}\cdot${a - 1}\cdot${a - 2}+${b}\cdot${a}\cdot${a - 1}}{${n}\cdot${n - 1}\cdot${n - 2}}=${fr(N, D)}\), exactly the chance that the first two are both ${A}.`,
                        { bag: [[A, a], [B, b]], k: 3, ev: 'pos23', color: A });
                },
            },
        ],

        assignment: [
            ['next-draw', 4], ['two-in-order', 4], ['with-vs-without', 3], ['tree-read', 4],
            ['same-color', 4], ['one-of-each', 4], ['three-draws', 3], ['roles', 3], ['cards-two', 3], ['socks', 3], ['at-least-one', 3],
            ['unknown-count', 3], ['exactly-of-three', 3], ['first-success', 3], ['second-draw', 3],
        ],
    });
})();
