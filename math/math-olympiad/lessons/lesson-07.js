/* Math Olympiad — Session 7: Fractions of Quantities & Parts */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const fr = (n, d) => R`\frac{${n}}{${d}}`;              // as written (not reduced)
    const rf = (n, d) => CA.tex.frac(n, d);                  // reduced
    const eqr = (n, d) => (CA.gcd(n, d) === 1 ? fr(n, d) : `${fr(n, d)}=${rf(n, d)}`);   // n/d, then reduced if it can be
    const NAMES = ['Ava', 'Ben', 'Chloe', 'Diego', 'Emma', 'Felix', 'Grace', 'Hiro', 'Isla', 'Jamal', 'Kira', 'Leo', 'Maya', 'Noah', 'Priya', 'Ravi', 'Sofia', 'Theo', 'Zara', 'Omar'];
    const TIMES = { 2: 'twice', 3: 'three times', 4: 'four times', 5: 'five times', 6: 'six times' };
    /** A proper fraction n/d in lowest terms with d from the list. */
    const proper = (rng, dens) => { for (;;) { const d = rng.pick(dens), n = rng.int(1, d - 1); if (CA.gcd(n, d) === 1) return [n, d]; } };
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** Bar model: rows of equal unit boxes. rows = [{ label, units, note, fill }]. */
    function bars(rows, o = {}) {
        const u = o.u || 26, lw = o.lw || 78, h = 22, gap = 9;
        const maxU = Math.max(...rows.map(r => r.units));
        const W = lw + maxU * u + (o.right || 60), H = rows.length * (h + gap) + gap;
        let b = '';
        rows.forEach((r, i) => {
            const y = gap + i * (h + gap);
            b += F.text(lw - 6, y + h / 2 + 4, r.label, { anchor: 'end', size: 12 });
            for (let k = 0; k < r.units; k++) b += F.rect(lw + k * u, y, u, h, { fill: r.fill || FILL });
            if (r.note) b += F.text(lw + r.units * u + 6, y + h / 2 + 4, r.note, { size: 12, fill: ACCENT });
        });
        return F.svg(W, H, b, { label: 'bar model' });
    }
    /** One bar cut into d equal parts, the first `shade` of them shaded. */
    function fracBar(d, shade, o = {}) {
        const W = o.w || 240, h = 26, x0 = 10, y0 = o.top ? 22 : 6, u = W / d;
        let b = '';
        for (let k = 0; k < d; k++) b += F.rect(x0 + k * u, y0, u, h, { fill: k < shade ? SHADE : FILL });
        if (o.top) b += F.text(x0 + W / 2, 15, o.top, { anchor: 'middle', size: 12 });
        if (o.under) b += F.text(x0 + (o.underAt != null ? o.underAt : shade / 2) * u, y0 + h + 16, o.under, { anchor: 'middle', size: 12, fill: ACCENT });
        return F.svg(W + 20, y0 + h + (o.under ? 24 : 8), b, { label: 'fraction bar' });
    }

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'chain-of': (p, t) => /1\/3 of 2\/4 of 3\/5 of 4\/6/.test(t),
        'times-as-many': (p, t) => /\b24\b/.test(t) && /twice as many/.test(t) && /three times as many/.test(t),
        'share-leftover': p => p.chk.a === 5 && p.chk.r === 3 && p.chk.b === 4 && p.chk.c === 4 && p.chk.e === 0,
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
        id: 7,

        tutorial: [
            {
                h: 'A fraction of a quantity',
                html: R`
                <p>"\(\frac{3}{5}\) of 40" means: cut 40 into 5 equal parts, then take 3 of those parts.</p>
                ${F.row(fracBar(5, 3, { top: '40 cut into 5 equal parts of 8', under: '3 parts = 24' }))}
                <div class="ca-key"><strong>Key idea.</strong> To find \(\frac{n}{d}\) of a number, <strong>divide by the
                   bottom</strong> (that gives one part) and <strong>multiply by the top</strong> (that many parts):
                   \[ \tfrac{3}{5} \text{ of } 40 = 40 \div 5 \times 3 = 8 \times 3 = 24. \]</div>
                <p>Divide first, then multiply: the numbers stay small. The word <strong>"of" means multiply</strong>, so
                   \(\frac{3}{5}\) of 40 is the same as \(\frac{3}{5}\times 40\).</p>
                <div class="ca-warn"><strong>Read the question to the end.</strong> "\(\frac{3}{5}\) of the 40 students
                   walk to school. How many do <em>not</em> walk?" The answer is the other \(\frac{2}{5}\): 16, not 24.</div>`,
            },
            {
                h: 'Fractions of fractions: multiply and cancel',
                html: R`
                <p>"\(\frac{1}{2}\) of \(\frac{2}{3}\) of 90" means: first take \(\frac{2}{3}\) of 90 (that is 60), then take
                   half of that (30). Because "of" means multiply, you can do it all at once:</p>
                <div class="ca-formula">\[ \tfrac{1}{2}\times\tfrac{2}{3}\times 90=\frac{1\times 2}{2\times 3}\times 90=\frac{2}{6}\times 90 = \frac{1}{3}\times 90=30 \]</div>
                <p>Long chains look scary but usually <strong>cancel</strong>. Multiply all the tops and all the bottoms,
                   then cross out equal factors <em>before</em> you multiply anything big:</p>
                \[ \tfrac{2}{3}\text{ of }\tfrac{3}{4}\text{ of }\tfrac{4}{5}\text{ of }\tfrac{5}{6}\text{ of } 1200
                   =\frac{2\times\not3\times\not4\times\not5}{\not3\times\not4\times\not5\times 6}\times1200=\frac{2}{6}\times 1200=400 \]
                <div class="ca-tip"><strong>A telescoping chain.</strong> When each top equals the bottom before it, almost
                   everything cancels: only the <em>first top</em> and the <em>last bottom</em> survive.
                   \(\frac{1}{2}\times\frac{2}{3}\times\frac{3}{4}\times\cdots\times\frac{9}{10}=\frac{1}{10}\).</div>
                <p>The same trick works for \(\left(1-\frac{1}{2}\right)\left(1-\frac{1}{3}\right)\left(1-\frac{1}{4}\right)\cdots\):
                   rewrite each bracket as one fraction, \(\frac{1}{2}\times\frac{2}{3}\times\frac{3}{4}\times\cdots\), and cancel.</p>`,
            },
            {
                h: 'Going backwards: find the whole from a part',
                html: R`
                <p>"\(\frac{3}{8}\) of a number is 27. What is the number?" Draw the whole as 8 equal parts; 3 of them
                   make 27.</p>
                ${F.row(fracBar(8, 3, { top: 'the whole = 8 parts', under: '3 parts = 27' }))}
                <div class="ca-key"><strong>Key idea.</strong> Part \(\div\) top = one part. One part \(\times\) bottom = the whole.
                   \[ 27\div 3 = 9,\qquad 9\times 8=72. \]</div>
                <p><strong>Check:</strong> \(\frac{3}{8}\) of 72 is \(72\div8\times3=27\). ✓ Always check — it takes ten seconds.</p>
                <div class="ca-warn"><strong>Which fraction goes with the number?</strong> "After spending \(\frac{2}{5}\) of
                   her money, Mia has $30 <em>left</em>." The $30 is the <em>other</em> \(\frac{3}{5}\), so one fifth is $10
                   and she started with $50 — not $75.</div>`,
            },
            {
                h: 'Fractions of what is left',
                html: R`
                <p>"Ben spent \(\frac{1}{3}\) of his money on a game, then \(\frac{1}{4}\) of <em>the rest</em> on a snack."
                   The second fraction is a fraction of <strong>what was left</strong>, not of the start.</p>
                <ul>
                    <li>After the game, \(1-\frac{1}{3}=\frac{2}{3}\) of the money is left.</li>
                    <li>After the snack, \(1-\frac{1}{4}=\frac{3}{4}\) <em>of that</em> is left: \(\frac{3}{4}\times\frac{2}{3}=\frac{1}{2}\) of the start.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Multiply the "left over" fractions. If Ben has $18 at the end,
                   $18 is \(\frac{1}{2}\) of the start, so he started with $36.</div>
                <div class="ca-warn"><strong>Classic trap:</strong> adding \(\frac{1}{3}+\frac{1}{4}=\frac{7}{12}\) and saying
                   \(\frac{5}{12}\) is left. That would only be right if both fractions were of the <em>starting</em> amount.</div>
                <p><strong>Plus a few more?</strong> "She read \(\frac{1}{3}\) of the book plus 4 pages" — work backwards from the
                   end: add the 4 back first, then undo the fraction.</p>`,
            },
            {
                h: '"Times as many": count in units',
                html: R`
                <p>A toy box holds 36 toys. There are twice as many cars as kites and three times as many balls
                   as kites. How many of each?</p>
                ${F.row(bars([{ label: 'kites', units: 1 }, { label: 'cars', units: 2 }, { label: 'balls', units: 3 }], { lw: 84 }))}
                <div class="ca-key"><strong>Key idea.</strong> Let the smallest group be <strong>1 unit</strong>. Then every
                   group is a number of units. Here \(1+2+3=6\) units are 36 toys, so 1 unit \(=36\div6=6\):
                   6 kites, 12 cars, 18 balls.</div>
                <p>When one group is described from <em>another</em> group ("three times as many balls as cars"), work
                   in order: kites 1 unit, cars 2 units, balls \(3\times2=6\) units.</p>
                <div class="ca-tip"><strong>A fraction is also a unit count.</strong> "\(\frac{3}{7}\) of the class are boys
                   and there are 8 more girls than boys": the class is 7 units, boys 3, girls 4. The difference is 1 unit,
                   so 1 unit is 8 and the class has 56 students.</div>
                <p>The same idea solves "\(\frac{2}{3}\) of the boys equals \(\frac{3}{4}\) of the girls": the boys must be
                   \(\frac{3}{4}\div\frac{2}{3}=\frac{9}{8}\) of the girls, so boys : girls \(=9:8\) — 17 units in all.</p>`,
            },
            {
                h: 'Sharing with something left over',
                html: R`
                <p>"If each girl gets 6 strawberries, 2 are left over. If the strawberries are shared among the girls
                   <em>and</em> 3 coaches, everyone gets 5 and none are left." How many girls?</p>
                <p><strong>Method 1 — compare the two sharings.</strong> Going from 6 each to 5 each frees 1 strawberry
                   per girl. Those, plus the 2 extra, must feed the 3 coaches \(3\times5=15\) strawberries. So each girl
                   frees 1, and \(15-2=13\) girls are needed.</p>
                <p><strong>Method 2 — guess and check</strong> a table: 10 girls → \(6\times10+2=62\) vs \(5\times13=65\); 13
                   girls → 80 vs 80 ✓.</p>
                <div class="ca-key"><strong>Surplus and shortage.</strong> "If each child gets 3 pencils, 8 are left. If each
                   gets 5, we are 6 short." Giving 2 more pencils to every child uses up the 8 extra <em>and</em> the 6
                   missing: \(8+6=14\) pencils, so there are \(14\div2=7\) children (and \(3\times7+8=29\) pencils).</div>
                <div class="ca-warn">Both "left over" → <em>subtract</em> the leftovers; one "left over" and one "short" →
                   <em>add</em> them. Then divide by the change per person.</div>`,
            },
        ],

        summary: [
            { topic: 'Fraction of a quantity', points: [
                R`\(\frac{n}{d}\) of \(N\): divide by \(d\), multiply by \(n\).`,
                '"Of" means multiply. Cancel long chains before multiplying.',
                'Telescoping chains: only the first top and the last bottom survive.',
            ] },
            { topic: 'Backwards', points: [
                'Part ÷ top = one part; one part × bottom = the whole.',
                'Make sure the number goes with the right fraction ("left" means the other part).',
                'Fractions of "the rest": multiply the leftover fractions; add back extra amounts first.',
            ] },
            { topic: 'Units and sharing', points: [
                '"Times as many": the smallest group is 1 unit; total ÷ units = 1 unit.',
                R`"\(\frac{a}{b}\) of X equals \(\frac{c}{d}\) of Y": find the ratio X : Y first.`,
                'Sharing two ways: the extra per person must cover the leftovers and shortages.',
            ] },
        ],

        examples: [
            {
                title: 'A chain of fractions',
                q: R`What is \(\frac{3}{4}\) of \(\frac{2}{5}\) of \(\frac{3}{7}\) of 1400?`,
                steps: [
                    R`"Of" means multiply: \(\frac{3\times2\times3}{4\times5\times7}\times1400=\frac{18}{140}\times1400\).`,
                    R`Cancel before multiplying: \(1400\div140=10\).`,
                    R`\(18\times10=180\).`,
                ],
                answer: '180',
            },
            {
                title: 'The whole from a part',
                q: R`Leo spent \(\frac{3}{8}\) of his savings on a game that cost $27. How much were his savings?`,
                fig: F.row(fracBar(8, 3, { top: 'savings = 8 parts', under: '$27' })),
                steps: [
                    R`3 parts are $27, so 1 part is \(27\div3=9\) dollars.`,
                    R`The savings are 8 parts: \(8\times9=72\) dollars.`,
                    R`Check: \(\frac{3}{8}\) of 72 is \(72\div8\times3=27\). ✓`,
                ],
                answer: R`$72`,
            },
            {
                title: 'Times as many',
                q: 'A pet show has 42 animals: cats, dogs and rabbits. There are twice as many dogs as cats and four times as many rabbits as cats. How many rabbits are there?',
                fig: F.row(bars([{ label: 'cats', units: 1 }, { label: 'dogs', units: 2 }, { label: 'rabbits', units: 4 }], { right: 20 })),
                steps: [
                    R`Cats are 1 unit, dogs 2 units, rabbits 4 units: \(1+2+4=7\) units.`,
                    R`7 units are 42 animals, so 1 unit is \(42\div7=6\).`,
                    R`Rabbits: \(4\times6=24\). Check: \(6+12+24=42\). ✓`,
                ],
                answer: '24 rabbits',
            },
            {
                title: 'A fraction of what is left',
                q: R`Maya spent \(\frac{1}{3}\) of her money on a book and then \(\frac{3}{4}\) of the money that was left on lunch. She had $10 left. How much money did she start with?`,
                steps: [
                    R`After the book, \(\frac{2}{3}\) of her money was left. After lunch, \(\frac{1}{4}\) of that was left.`,
                    R`\(\frac{1}{4}\times\frac{2}{3}=\frac{2}{12}=\frac{1}{6}\) of the start is $10.`,
                    R`So she started with \(6\times10=60\) dollars. Check: book $20, $40 left, lunch $30, $10 left. ✓`,
                ],
                answer: R`$60`,
            },
            {
                title: 'Sharing two ways',
                q: 'If each scout gets 6 cookies, there are 4 cookies left over. If the cookies are shared among the scouts and their 3 leaders, everyone gets 5 and there is 1 cookie left over. How many scouts are there?',
                steps: [
                    R`Changing from 6 each to 5 each frees 1 cookie per scout.`,
                    R`The 3 leaders need \(3\times5=15\) cookies. The 4 left over turn into 1 left over, so they give \(4-1=3\) of those cookies.`,
                    R`The scouts must free \(15-3=12\) cookies, 1 each: 12 scouts. Check: \(6\times12+4=76\) and \(5\times15+1=76\). ✓`,
                ],
                answer: '12 scouts',
            },
            {
                title: 'Equal fractions of two groups',
                q: R`In a school club, \(\frac{2}{3}\) of the boys and \(\frac{4}{5}\) of the girls went on a trip, and the same number of boys and girls went. The club has 44 members. How many boys are in the club?`,
                steps: [
                    R`\(\frac{2}{3}\) of the boys \(=\frac{4}{5}\) of the girls. Make the tops equal: \(\frac{4}{6}\) of the boys \(=\frac{4}{5}\) of the girls.`,
                    R`4 "sixths" of the boys equal 4 "fifths" of the girls, so one sixth of the boys equals one fifth of the girls: boys : girls \(=6:5\).`,
                    R`\(6+5=11\) units are 44 members, so 1 unit is 4 and there are \(6\times4=24\) boys. Check: \(\frac{2}{3}\times24=16=\frac{4}{5}\times20\). ✓`,
                ],
                answer: '24 boys',
            },
        ],

        practice: [
            {
                id: 'frac-of-number', name: 'A fraction of a number', level: 1,
                gen(rng) {
                    const [n, d] = proper(rng, [3, 4, 5, 6, 7, 8, 9, 10, 12]);
                    const k = rng.int(3, 24), N = d * k, part = n * k, rest = (d - n) * k, who = rng.pick(NAMES);
                    const f = m(fr(n, d));
                    const c = rng.pick([
                        { q: R`What is ${f} of ${N}?`, rest: false, u: '' },
                        { q: R`A farm has ${N} animals, and ${f} of them are chickens. How many of the animals are <strong>not</strong> chickens?`, rest: true, u: 'animals' },
                        { q: R`A book has ${N} pages. ${who} has read ${f} of it. How many pages has ${who} read?`, rest: false, u: 'pages' },
                        { q: R`${who} had $${N} and spent ${f} of it. How many dollars does ${who} have left?`, rest: true, u: '$' },
                        { q: R`There are ${N} students in the school band, and ${f} of them play a brass instrument. How many students play a brass instrument?`, rest: false, u: 'students' },
                        { q: R`A tank holds ${N} liters of water when full. It is ${f} full. How many more liters are needed to fill it?`, rest: true, u: 'L' },
                        { q: R`A ribbon is ${N} cm long. ${who} cuts off ${f} of it. How long is the piece that was cut off?`, rest: false, u: 'cm' },
                    ]);
                    const a = c.rest ? rest : part;
                    return mk(c.q, CA.num(a, c.u),
                        R`One part is \(${N}\div${d}=${k}\). ` + (c.rest ? R`The rest is \(${d}-${n}=${d - n}\) parts: \(${d - n}\times${k}=${a}\).` : (n === 1 ? R`Take 1 part: ${a}.` : R`Take ${n} parts: \(${n}\times${k}=${a}\).`)),
                        { type: 'of', n, d, N, rest: c.rest });
                },
            },
            {
                id: 'whole-from-part', name: 'The whole from a part', level: 1,
                gen(rng) {
                    const [n, d] = proper(rng, [3, 4, 5, 6, 7, 8, 9, 10, 12]);
                    const k = rng.int(2, 15), W = d * k, who = rng.pick(NAMES), f = m(fr(n, d));
                    const c = rng.pick([
                        { q: R`${f} of a number is ${n * k}. What is the number?`, left: false, u: '' },
                        { q: R`${who} has read ${n * k} pages, which is ${f} of the book. How many pages are in the book?`, left: false, u: 'pages' },
                        { q: R`After spending ${f} of the money in a piggy bank, ${who} has $${(d - n) * k} left. How many dollars were in the piggy bank at first?`, left: true, u: '$' },
                        { q: R`A runner has finished ${f} of a race and still has ${(d - n) * k} meters to go. How long is the race?`, left: true, u: 'm' },
                        { q: R`In a jar, ${f} of the marbles are red. There are ${n * k} red marbles. How many marbles are in the jar?`, left: false, u: 'marbles' },
                        { q: R`${f} of the seats in a theater are taken, and ${(d - n) * k} seats are empty. How many seats does the theater have?`, left: true, u: 'seats' },
                    ]);
                    const parts = c.left ? d - n : n, given = parts * k;
                    return mk(c.q, CA.num(W, c.u),
                        (c.left ? R`The ${given} is the other \(${fr(d - n, d)}\), so ` : '') + (parts === 1 ? R`${c.left ? "one" : "One"} part is ${given}. The whole` : R`${parts} parts are ${given}, so one part is \(${given}\div${parts}=${k}\). The whole`) + R` is ${d} parts: \(${d}\times${k}=${W}\).`,
                        { type: 'whole', n, d, given, left: c.left });
                },
            },
            {
                id: 'fraction-of-group', name: 'What fraction is it?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let q, num, den, sol, u = '';
                    if (kind === 0) {
                        const [r, b, g] = [rng.int(2, 15), rng.int(2, 15), rng.int(2, 15)], col = rng.pick(['red', 'blue', 'green']), not = rng.bool();
                        const x = { red: r, blue: b, green: g }[col];
                        den = r + b + g; num = not ? den - x : x;
                        q = `A bag holds ${r} red, ${b} blue and ${g} green marbles. What fraction of the marbles are ${not ? 'not ' : ''}${col}?`;
                        sol = R`There are \(${r}+${b}+${g}=${den}\) marbles and ${num} of them are ${not ? 'not ' : ''}${col}: \(${eqr(num, den)}\).`;
                    } else if (kind === 1) {
                        const mins = rng.pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55]);
                        num = mins; den = 60;
                        q = `What fraction of an hour is ${mins} minutes?`;
                        sol = R`An hour has 60 minutes: \(${eqr(mins, 60)}\).`;
                    } else if (kind === 2) {
                        const h = rng.pick([2, 3, 4, 6, 8, 9, 10, 14, 15, 16, 18, 20, 21]);
                        num = h; den = 24;
                        q = `What fraction of a day is ${h} hours?`;
                        sol = R`A day has 24 hours: \(${eqr(h, 24)}\).`;
                    } else if (kind === 3) {
                        let qs, ds, ns;
                        do { qs = rng.int(0, 3); ds = rng.int(0, 4); ns = rng.int(0, 3); } while (25 * qs + 10 * ds + 5 * ns >= 100 || 25 * qs + 10 * ds + 5 * ns === 0 || qs + ds + ns < 2);
                        num = 25 * qs + 10 * ds + 5 * ns; den = 100;
                        const parts = [[qs, 'quarter'], [ds, 'dime'], [ns, 'nickel']].filter(p => p[0]).map(([c, w]) => `${c} ${w}${c > 1 ? 's' : ''}`);
                        q = `What fraction of a dollar is ${parts.join(' and ')}?`;
                        sol = R`That is \(${num}\) cents out of 100: \(${eqr(num, 100)}\).`;
                    } else if (kind === 4) {
                        const b = rng.int(8, 20), g = rng.int(8, 20), ask = rng.pick(['boys', 'girls']);
                        den = b + g; num = ask === 'boys' ? b : g;
                        q = `A class has ${b} boys and ${g} girls. What fraction of the class are ${ask}?`;
                        sol = R`The class has \(${b}+${g}=${den}\) students: \(${eqr(num, den)}\).`;
                    } else {
                        const N = rng.pick([20, 24, 30, 36, 40, 48, 50, 60, 72, 80, 90, 100]), k = rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 12].filter(x => x < N / 2));
                        num = Math.floor(N / k); den = N;
                        q = `What fraction of the whole numbers from 1 to ${N} are multiples of ${k}?`;
                        sol = R`The multiples are \(${k},${2 * k},\ldots,${num * k}\): that is ${num} numbers out of ${N}. \(${eqr(num, N)}\).`;
                    }
                    if (num % den === 0) return this.gen(rng);
                    return mk(q + ' Write it in simplest form.', CA.frac(num, den, u), sol, { type: 'frac', num, den });
                },
            },
            {
                id: 'chain-of', name: 'Fractions of fractions', level: 2,
                gen(rng) {
                    for (;;) {
                        let fs, story = false;
                        if (rng.bool(0.5)) {
                            const s = rng.int(1, 4), g = rng.int(1, 2), c = rng.int(3, 5);
                            fs = Array.from({ length: c }, (_, i) => [s + i, s + i + g]);
                        } else {
                            fs = Array.from({ length: rng.int(2, 3) }, () => proper(rng, [2, 3, 4, 5, 6, 7, 8, 9]));
                            story = fs.length === 3 && rng.bool(0.6);
                        }
                        let P = 1, Q = 1;
                        fs.forEach(([a, b]) => { P *= a; Q *= b; });
                        const [p, q] = CA.reduce(P, Q);
                        if (q < 3 || q > 150 || p === q) continue;
                        const mult = rng.int(2, Math.max(3, Math.floor(5000 / q))), N = q * mult, ans = p * mult;
                        if (N < 60) continue;
                        let text;
                        if (story) {
                            const [f1, f2, f3] = fs.map(([a, b]) => m(fr(a, b)));
                            text = rng.pick([
                                R`A school has ${N} students. ${f1} of them ride a bus to school, ${f2} of the bus riders sit near the front, and ${f3} of those are reading. How many students are reading on a bus near the front?`,
                                R`A library has ${N} books. ${f1} of the books are fiction, ${f2} of the fiction books are mysteries, and ${f3} of the mysteries are checked out. How many mysteries are checked out?`,
                                R`An orchard has ${N} trees. ${f1} of them are apple trees, ${f2} of the apple trees are in bloom, and ${f3} of the blooming apple trees are on the hill. How many blooming apple trees are on the hill?`,
                            ]);
                        } else text = R`What is ${fs.map(([a, b]) => m(fr(a, b))).join(' of ')} of ${N}?`;
                        return mk(text, CA.num(ans),
                            R`"Of" means multiply: \(\frac{${fs.map(f => f[0]).join(R`\times`)}}{${fs.map(f => f[1]).join(R`\times`)}}=${eqr(P, Q)}\). Then \(${N}\div${q}=${mult}\) and \(${mult}\times${p}=${ans}\).`,
                            { type: 'chain', fs, N });
                    }
                },
            },
            {
                id: 'times-as-many', name: '"Times as many" groups', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        ['costumes in a store', ['pirate', 'robot', 'dragon'], 'costumes'],
                        ['stickers in an album', ['star', 'heart', 'animal'], 'stickers'],
                        ['marbles in a box', ['red', 'blue', 'green'], 'marbles'],
                        ['books on a shelf', ['poetry', 'science', 'adventure'], 'books'],
                        ['flowers in a garden', ['tulip', 'daisy', 'rose'], 'flowers'],
                        ['coins in a jar', ['quarter', 'dime', 'penny'], 'coins'],
                    ]);
                    const [A, B, C] = ctx[1], noun = ctx[2];
                    const p = rng.int(2, 5), q = rng.int(2, 5), chained = rng.bool(0.4), k = rng.int(2, 14);
                    const uB = p, uC = chained ? p * q : q, units = 1 + uB + uC, T = units * k;
                    const ask = rng.int(0, 2), name = [A, B, C][ask], val = [1, uB, uC][ask] * k;
                    const q2 = chained ? `${TIMES[q]} as many ${C} ${noun} as ${B} ${noun}` : `${TIMES[q]} as many ${C} ${noun} as ${A} ${noun}`;
                    return mk(`There are ${T} ${ctx[0]}: ${A}, ${B} and ${C} ${noun}. There are ${TIMES[p]} as many ${B} ${noun} as ${A} ${noun}, and ${q2}. How many ${name} ${noun} are there?`,
                        CA.num(val, noun),
                        R`Let the ${A} ${noun} be 1 unit. ${B[0].toUpperCase() + B.slice(1)}: ${uB} units; ${C}: ${chained ? R`\(${q}\times${p}=${uC}\)` : uC} units. Total \(1+${uB}+${uC}=${units}\) units \(=${T}\), so 1 unit \(=${k}\). ${name[0].toUpperCase() + name.slice(1)}: \(${[1, uB, uC][ask]}\times${k}=${val}\).`,
                        { type: 'times', p, q, chained, T, ask });
                },
            },
            {
                id: 'remaining-fraction', name: 'A fraction of what is left', level: 2,
                gen(rng) {
                    const [a, b] = proper(rng, [2, 3, 4, 5, 6]), [c, d] = proper(rng, [2, 3, 4, 5]);
                    const k = rng.int(1, 8), S = b * d * k * rng.pick([1, 1, 2]);
                    const r1 = S - S * a / b, s2 = r1 * c / d, left = r1 - s2, who = rng.pick(NAMES);
                    const F1 = m(fr(a, b)), F2 = m(fr(c, d)), mode = rng.int(0, 2);
                    const ctx = rng.pick([
                        { pre: `${who} spent ${F1} of a sum of money on a jacket, then spent ${F2} of the money that was left on shoes.`, start: 'How many dollars did ' + who + ' have at first?', u: '$', leftT: `${who} had $${left} left.`, startT: `${who} started with $${S}.`, end: `How many dollars did ${who} have left?`, mid: 'How many dollars did the shoes cost?' },
                        { pre: `A tank was full of water. On Monday ${F1} of the water was used, and on Tuesday ${F2} of the remaining water was used.`, start: 'How many liters does the full tank hold?', u: 'L', leftT: `Now ${left} liters are left.`, startT: `The full tank held ${S} liters.`, end: 'How many liters are left?', mid: 'How many liters were used on Tuesday?' },
                        { pre: `On Saturday ${who} read ${F1} of a book. On Sunday ${who} read ${F2} of the pages that were left.`, start: 'How many pages does the book have?', u: 'pages', leftT: `${left} pages are still unread.`, startT: `The book has ${S} pages.`, end: 'How many pages are still unread?', mid: 'How many pages were read on Sunday?' },
                        { pre: `${who} gave ${F1} of a bag of marbles to a brother, then gave ${F2} of the marbles that were left to a friend.`, start: 'How many marbles were in the bag at first?', u: 'marbles', leftT: `${who} has ${left} marbles left.`, startT: `The bag had ${S} marbles.`, end: `How many marbles does ${who} have left?`, mid: 'How many marbles did the friend get?' },
                    ]);
                    const fl = R`\(\frac{${d - c}}{${d}}\times\frac{${b - a}}{${b}}=${rf((d - c) * (b - a), d * b)}\)`;
                    let q, ans, sol;
                    if (mode === 0) {
                        q = `${ctx.pre} ${ctx.leftT} ${ctx.start}`; ans = S;
                        sol = R`Left after the first step: \(${fr(b - a, b)}\); after the second: ${fl} of the start. So ${left} is \(${rf((d - c) * (b - a), d * b)}\) of the start: \(${left}\div${rf((d - c) * (b - a), d * b)}=${S}\).`;
                    } else if (mode === 1) {
                        q = `${ctx.pre} ${ctx.startT} ${ctx.end}`; ans = left;
                        sol = R`First step leaves \(${S}-${S * a / b}=${r1}\). Second step uses \(${r1}\div${d}\times${c}=${s2}\), leaving \(${r1}-${s2}=${left}\).`;
                    } else {
                        q = `${ctx.pre} ${ctx.startT} ${ctx.mid}`; ans = s2;
                        sol = R`First step uses \(${S}\div${b}\times${a}=${S * a / b}\), leaving ${r1}. Then \(${fr(c, d)}\) of ${r1} is \(${r1}\div${d}\times${c}=${s2}\).`;
                    }
                    return mk(q, CA.num(ans, ctx.u), sol, { type: 'rem', a, b, c, d, S, left, mode });
                },
            },
            {
                id: 'share-leftover', name: 'Sharing with leftovers', level: 2,
                gen(rng) {
                    for (;;) {
                        const a = rng.int(4, 9), b = rng.int(2, a - 1), c = rng.int(2, 5), g = rng.int(6, 20), e = rng.bool(0.6) ? 0 : rng.int(1, b - 1);
                        const r = b * (g + c) + e - a * g;
                        if (r < 0 || r >= a) continue;
                        const X = a * g + r;
                        const ctx = rng.pick([
                            ['strawberries', 'girl', 'girls on a team', 'coaches'],
                            ['stickers', 'child', 'children in a class', 'teachers'],
                            ['cookies', 'scout', 'scouts in a troop', 'leaders'],
                            ['pencils', 'student', 'students in a club', 'tutors'],
                            ['tickets', 'player', 'players on a team', 'parents'],
                        ]);
                        const [item, one, many, adults] = ctx, askItems = rng.bool(0.35);
                        const lo = x => (x === 0 ? 'none are left over' : x === 1 ? '1 is left over' : `${x} are left over`);
                        const q = `If each ${one} gets ${a} ${item}, ${lo(r)}. If instead the ${item} are shared equally among the ${many.split(' ')[0]} and ${c} ${adults}, everyone gets ${b} and ${lo(e)}. How many ${askItems ? item : many.split(' on ')[0].split(' in ')[0]} are there?`;
                        const need = b * c + e - r;
                        return mk(q, CA.num(askItems ? X : g, askItems ? item : many.split(' ')[0]),
                            R`Going from ${a} to ${b} each frees ${a - b} per ${one}. The ${c} ${adults} need \(${c}\times${b}=${b * c}\)` + (e || r ? R`, and the leftovers change from ${r} to ${e}, so the ${many.split(' ')[0]} must free \(${b * c}+${e}-${r}=${need}\)` : '') + R`. \(${need}\div${a - b}=${g}\) ${many.split(' ')[0]}` + (askItems ? R`, so there are \(${a}\times${g}+${r}=${X}\) ${item}.` : R`. Check: \(${a}\times${g}+${r}=${X}=${b}\times${g + c}+${e}\).`),
                            { type: 'share', a, r, b, c, e, askItems });
                    }
                },
            },
            {
                id: 'surplus-shortage', name: 'Too many or too few', level: 2,
                gen(rng) {
                    for (;;) {
                        const n = rng.int(5, 30), a = rng.int(2, 8), b = a + rng.int(1, 3), kind = rng.int(0, 2);
                        let X, r1, r2;
                        if (kind === 0) { r1 = rng.int(1, 3 * n); X = a * n + r1; r2 = b * n - X; if (r2 <= 0) continue; }        // surplus, shortage
                        else if (kind === 1) { r2 = rng.int(1, n); X = b * n + r2; r1 = X - a * n; }                          // surplus, smaller surplus
                        else { X = a * n - rng.int(1, n); r1 = a * n - X; r2 = b * n - X; if (X <= 0) continue; }               // shortage, bigger shortage
                        const ctx = rng.pick([['pencils', 'child', 'children'], ['stickers', 'camper', 'campers'], ['cards', 'player', 'players'], ['apples', 'horse', 'horses'], ['balloons', 'guest', 'guests']]);
                        const [item, one, many] = ctx, askItems = rng.bool(0.4);
                        const say = (each, x, short) => `If each ${one} gets ${each} ${item}, ${short ? `there are ${x} too few` : `${x} ${x === 1 ? 'is' : 'are'} left over`}.`;
                        const t1 = kind === 2 ? say(a, r1, true) : say(a, r1, false), t2 = kind === 0 || kind === 2 ? say(b, r2, true) : say(b, r2, false);
                        const gap = kind === 0 ? r1 + r2 : kind === 1 ? r1 - r2 : r2 - r1;
                        const how = kind === 0 ? R`\(${r1}+${r2}=${gap}\)` : kind === 1 ? R`\(${r1}-${r2}=${gap}\)` : R`\(${r2}-${r1}=${gap}\)`;
                        return mk(`${t1} ${t2} How many ${askItems ? item : many} are there?`, CA.num(askItems ? X : n, askItems ? item : many),
                            R`Giving ${b - a} more to each ${one} changes the total needed by ${how}. So there are \(${gap}\div${b - a}=${n}\) ${many}` + (askItems ? R` and \(${a}\times${n}${kind === 2 ? '-' : '+'}${r1}=${X}\) ${item}.` : '.'),
                            { type: 'surplus', a, b, r1, r2, kind, askItems });
                    }
                },
            },
            {
                id: 'part-whole-difference', name: 'Parts and a difference', level: 2,
                gen(rng) {
                    for (;;) {
                        const [n, d] = proper(rng, [3, 4, 5, 7, 8, 9, 10, 11, 12]);
                        if (2 * n >= d) continue;
                        const k = rng.int(2, 12), X = n * k, Y = (d - n) * k, D = Y - X;
                        const ctx = rng.pick([
                            ['students in a club', 'boys', 'girls', 'students'],
                            ['fruits in a basket', 'apples', 'pears', 'fruits'],
                            ['animals at a shelter', 'cats', 'dogs', 'animals'],
                            ['cars in a parking lot', 'red cars', 'other cars', 'cars'],
                        ]);
                        const ask = rng.int(0, 2);
                        const qq = [`How many ${ctx[3]} are there in all?`, `How many ${ctx[1]} are there?`, `How many ${ctx[2]} are there?`][ask];
                        const ans = [d * k, X, Y][ask];
                        return mk(R`Of the ${ctx[0]}, \(${fr(n, d)}\) are ${ctx[1]} and the rest are ${ctx[2]}. There are ${D} more ${ctx[2]} than ${ctx[1]}. ${qq}`,
                            CA.num(ans, ask === 0 ? ctx[3] : ''),
                            R`Think of ${d} units: ${ctx[1]} ${n}, ${ctx[2]} ${d - n}. The difference is \(${d - n}-${n}=${d - 2 * n}\) units \(=${D}\), so 1 unit \(=${k}\). Answer: \(${[d, n, d - n][ask]}\times${k}=${ans}\).`,
                            { type: 'pwd', n, d, D, ask });
                    }
                },
            },
            {
                id: 'telescoping', name: 'Telescoping products', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const a = rng.int(2, 6), b = rng.int(a + 6, 60);
                        const t = k => R`\left(1-\frac{1}{${k}}\right)`;
                        return mk(R`What is the value of \(${t(a)}${t(a + 1)}${t(a + 2)}\cdots${t(b)}\)? Write it as a common fraction.`,
                            CA.frac(a - 1, b),
                            R`Each bracket is \(\frac{k-1}{k}\): \(\frac{${a - 1}}{${a}}\times\frac{${a}}{${a + 1}}\times\cdots\times\frac{${b - 1}}{${b}}\). Everything cancels except the first top and the last bottom: \(${rf(a - 1, b)}\).`,
                            { type: 'tele', kind, a, b });
                    }
                    if (kind === 1) {
                        const a = rng.int(2, 6), b = rng.int(a + 6, 60);
                        const t = k => R`\left(1+\frac{1}{${k}}\right)`;
                        return mk(R`What is the value of \(${t(a)}${t(a + 1)}${t(a + 2)}\cdots${t(b)}\)? If it is not a whole number, write it as a common fraction.`,
                            CA.frac(b + 1, a),
                            R`Each bracket is \(\frac{k+1}{k}\): \(\frac{${a + 1}}{${a}}\times\frac{${a + 2}}{${a + 1}}\times\cdots\times\frac{${b + 1}}{${b}}\). Only the last top and the first bottom survive: \(${eqr(b + 1, a)}\).`,
                            { type: 'tele', kind, a, b });
                    }
                    if (kind === 2) {
                        const n = rng.int(6, 40);
                        const t = k => R`\left(1-\frac{1}{${k * k}}\right)`;
                        return mk(R`What is the value of \(${t(2)}${t(3)}${t(4)}\cdots${t(n)}\)? Write it as a common fraction.`,
                            CA.frac(n + 1, 2 * n),
                            R`\(1-\frac{1}{k^2}=\frac{(k-1)(k+1)}{k\times k}=\frac{k-1}{k}\times\frac{k+1}{k}\). The first factors give \(\frac{1}{2}\times\frac{2}{3}\times\cdots\times\frac{${n - 1}}{${n}}=\frac{1}{${n}}\); the second give \(\frac{3}{2}\times\frac{4}{3}\times\cdots\times\frac{${n + 1}}{${n}}=\frac{${n + 1}}{2}\). Product: \(${eqr(n + 1, 2 * n)}\).`,
                            { type: 'tele', kind, n });
                    }
                    const a = rng.int(1, 4), b = rng.int(a + 5, 30), mult = rng.int(2, Math.floor(3000 / b)), N = b * mult, g = CA.gcd(a, b);
                    return mk(R`What is \(\frac{${a}}{${a + 1}}\) of \(\frac{${a + 1}}{${a + 2}}\) of \(\frac{${a + 2}}{${a + 3}}\) of … of \(\frac{${b - 1}}{${b}}\) of ${N}?`,
                        CA.num(a * N / b),
                        R`Each top cancels the bottom before it, leaving \(\frac{${a}}{${b}}\). \(${N}\div${b}\times${a}=${a * N / b}\).` + (g > 1 ? '' : ''),
                        { type: 'tele', kind, a, b, N });
                },
            },
            {
                id: 'stages-backwards', name: 'A fraction plus a few more', level: 3,
                gen(rng) {
                    for (;;) {
                        const [a, b] = proper(rng, [2, 3, 4, 5]), [c, d] = proper(rng, [2, 3, 4]);
                        const e1 = rng.int(1, 8), e2 = rng.int(1, 8), S = b * rng.int(3, 30);
                        const t1 = S * a / b + e1, r1 = S - t1;
                        if (r1 <= 0 || r1 % d) continue;
                        const t2 = r1 * c / d + e2, r2 = r1 - t2;
                        if (r2 <= 0) continue;
                        const who = rng.pick(NAMES), F1 = m(fr(a, b)), F2 = m(fr(c, d));
                        const ctx = rng.pick([
                            { s: `On Monday ${who} read ${F1} of a book plus ${e1} more pages. On Tuesday ${who} read ${F2} of the remaining pages plus ${e2} more pages. Then ${r2} pages were left.`, q: 'How many pages does the book have?', u: 'pages' },
                            { s: `${who} spent ${F1} of a sum of money plus $${e1} on a game, then ${F2} of the remaining money plus $${e2} on lunch. Then ${who} had $${r2} left.`, q: `How many dollars did ${who} start with?`, u: '$' },
                            { s: `${who} gave away ${F1} of a box of cards plus ${e1} more cards to one friend, then ${F2} of the remaining cards plus ${e2} more to another friend. ${who} had ${r2} cards left.`, q: 'How many cards were in the box?', u: 'cards' },
                            { s: `A family ate ${F1} of a batch of cookies plus ${e1} more on Friday, and ${F2} of the remaining cookies plus ${e2} more on Saturday. ${r2} cookies were left.`, q: 'How many cookies were in the batch?', u: 'cookies' },
                        ]);
                        return mk(`${ctx.s} ${ctx.q}`, CA.num(S, ctx.u),
                            R`Work backwards. Before the extra ${e2}: \(${r2}+${e2}=${r2 + e2}\), which is \(${fr(d - c, d)}\) of the first remainder, so that remainder was \(${d - c === 1 ? '' : `${r2 + e2}\\div${d - c}=${(r2 + e2) / (d - c)},\\ `}${(r2 + e2) / (d - c)}\times${d}=${r1}\). Before the extra ${e1}: \(${r1}+${e1}=${r1 + e1}\), which is \(${fr(b - a, b)}\) of the start: \(${b - a === 1 ? '' : `${r1 + e1}\\div${b - a}=${(r1 + e1) / (b - a)},\\ `}${(r1 + e1) / (b - a)}\times${b}=${S}\).`,
                            { type: 'stages', a, b, c, d, e1, e2, r2 });
                    }
                },
            },
            {
                id: 'equal-fractions', name: 'Equal fractions of two groups', level: 3,
                gen(rng) {
                    for (;;) {
                        const [a, b] = proper(rng, [2, 3, 4, 5, 6, 7]), [c, d] = proper(rng, [2, 3, 4, 5, 6, 7]);
                        if (a * d === b * c) continue;
                        const [p, q] = CA.reduce(c * b, a * d);           // X : Y
                        if (p + q > 25) continue;
                        const k = rng.int(1, Math.floor(150 / (p + q))), X = p * k, Y = q * k;
                        if ((a * X) % b || (c * Y) % d || X === Y) continue;
                        const ctx = rng.pick([
                            ['students in a school band', 'boys', 'girls', 'went on a band trip'],
                            ['marbles in a bag', 'red marbles', 'blue marbles', 'are striped'],
                            ['animals at a shelter', 'cats', 'dogs', 'were adopted this month'],
                            ['trees in a park', 'oak trees', 'maple trees', 'are taller than the fence'],
                        ]);
                        const ask = rng.int(0, 2), ans = [X, Y, Math.abs(X - Y)][ask];
                        const qq = [`How many ${ctx[1]} are there?`, `How many ${ctx[2]} are there?`, `What is the difference between the number of ${ctx[1]} and the number of ${ctx[2]}?`][ask];
                        return mk(R`There are ${X + Y} ${ctx[0]}, all ${ctx[1]} or ${ctx[2]}. Exactly \(${fr(a, b)}\) of the ${ctx[1]} and \(${fr(c, d)}\) of the ${ctx[2]} ${ctx[3]}, and these two numbers are equal. ${qq}`,
                            CA.num(ans),
                            R`\(${fr(a, b)}\) of the ${ctx[1]} \(=${fr(c, d)}\) of the ${ctx[2]}, so the ${ctx[1]} are \(${fr(c, d)}\div${fr(a, b)}=${rf(c * b, a * d)}\) of the ${ctx[2]}: ratio \(${p}:${q}\). \(${p + q}\) units \(=${X + Y}\), so 1 unit \(=${k}\): ${X} ${ctx[1]}, ${Y} ${ctx[2]}${ask === 2 ? R`, and the difference is \(${Math.max(X, Y)}-${Math.min(X, Y)}=${Math.abs(X - Y)}\)` : ''}.`,
                            { type: 'eqfr', a, b, c, d, T: X + Y, ask });
                    }
                },
            },
        ],

        assignment: [
            ['frac-of-number', 5], ['whole-from-part', 5], ['fraction-of-group', 5],
            ['chain-of', 4], ['times-as-many', 4], ['remaining-fraction', 4], ['share-leftover', 4], ['surplus-shortage', 4], ['part-whole-difference', 3],
            ['telescoping', 4], ['stages-backwards', 4], ['equal-fractions', 4],
        ],
    }));
})();
