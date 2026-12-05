/* Math Olympiad — Session 4: Work Backwards & Before-and-After */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, T = CA.tex;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const NAMES = ['Ava', 'Ben', 'Chloe', 'Diego', 'Emma', 'Felix', 'Grace', 'Hiro', 'Isla', 'Jamal', 'Kai', 'Lena',
        'Maya', 'Noah', 'Omar', 'Priya', 'Quinn', 'Rosa', 'Sam', 'Tara', 'Uma', 'Victor', 'Wen', 'Zoe'];
    const cap = s => s.replace(/^./, ch => ch.toUpperCase());
    const fr = (n, d) => m(T.frac(n, d));
    const times = k => (k === 2 ? 'twice' : k === 3 ? 'three times' : k === 4 ? 'four times' : k === 5 ? 'five times' : `${k} times`);
    const clock = mins => `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}`;
    const hm = mins => { const h = Math.floor(mins / 60), mm = mins % 60; return h ? (mm ? `${h} h ${mm} min` : `${h} h`) : `${mm} min`; };
    /** A problem; `chk` keeps the givens for an outside checker and never reaches a page. */
    const tag = (o, topic) => { o.topic = topic; return o; };   // keeps one sheet from repeating a story
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Operations and their opposites ───────────────────────────────────
    // An op is [kind, k]; kind is '+', '-', '*', '/'.
    const apply = ([o, k], x) => (o === '+' ? x + k : o === '-' ? x - k : o === '*' ? x * k : x / k);
    const undo = ([o, k], y) => (o === '+' ? y - k : o === '-' ? y + k : o === '*' ? y / k : y * k);
    const opWords = ([o, k]) => (o === '+' ? `add ${k}` : o === '-' ? `subtract ${k}` : o === '*' ? (k === 2 ? 'double it' : `multiply by ${k}`) : (k === 2 ? 'halve it' : `divide by ${k}`));
    const undoTex = ([o, k]) => (o === '+' ? `-${k}` : o === '-' ? `+${k}` : o === '*' ? R`\div ${k}` : R`\times ${k}`);
    /** A chain of n operations starting from a whole number, all values whole and positive. */
    function chain(rng, n, lo = 2, hi = 25) {
        for (;;) {
            const start = rng.int(lo, hi);
            const ops = [];
            let x = start, ok = true;
            for (let i = 0; i < n; i++) {
                const fam = k => (k === '+' || k === '-' ? 'add' : 'mul');
                const kinds = ['+', '-', '*', '/'].filter(k => !ops.length || fam(ops[ops.length - 1][0]) !== fam(k));
                const kind = rng.pick(kinds);
                let k;
                if (kind === '+') k = rng.int(3, 30);
                else if (kind === '-') k = rng.int(2, Math.min(30, x - 1));
                else if (kind === '*') k = rng.int(2, x > 40 ? 3 : 6);
                else { const ds = [2, 3, 4, 5, 6].filter(d => x % d === 0); if (!ds.length) { ok = false; break; } k = rng.pick(ds); }
                if (kind === '-' && x <= 3) { ok = false; break; }
                ops.push([kind, k]);
                x = apply([kind, k], x);
                if (x <= 0 || x > 400 || !Number.isInteger(x)) { ok = false; break; }
            }
            if (ok && ops.some(o => o[0] === '*' || o[0] === '/')) return { start, ops, end: x };
        }
    }
    /** "52 → 45 → 15" written backwards as a line of maths. */
    function backLine(ops, end) {
        let y = end, s = `${end}`;
        for (let i = ops.length - 1; i >= 0; i--) { y = undo(ops[i], y); s += R`\xrightarrow{${undoTex(ops[i])}}${y}`; }
        return m(s);
    }

    // ── Three friends who double each other ─────────────────────────────
    /** Turn order: each giver doubles everyone else. Returns the amounts before the turn. */
    function undoTurn(a, giver) {
        const b = a.slice();
        let back = 0;
        for (let i = 0; i < b.length; i++) if (i !== giver) { b[i] = a[i] / 2; back += b[i]; }
        b[giver] = a[giver] + back;
        return b;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** A row of boxes: start → op → op → result, with the backwards arrows underneath. */
    function flowFig(ops, start, end, opt = {}) {
        const n = ops.length, bw = 40, gap = n > 3 ? 20 : 30, ow = n > 3 ? 44 : 50;
        const W = 8 + bw + n * (gap + ow + gap + bw) - (n ? 0 : 0) + 8;
        const H = opt.back ? 92 : 56;
        let b = '', x = 8;
        const box = (x0, txt, accent) => F.rect(x0, 14, bw, 28, { fill: accent ? '#fff3e8' : FILL }) + F.text(x0 + bw / 2, 33, txt, { bold: true });
        b += box(x, start == null ? '?' : start, start == null);
        let y = start;
        for (let i = 0; i < n; i++) {
            const x1 = x + bw + gap;
            b += F.line(x + bw, 28, x1, 28) + F.poly([[x1, 28], [x1 - 6, 24], [x1 - 6, 32]], { fill: INK });
            const lbl = ops[i][0] === '*' ? `× ${ops[i][1]}` : ops[i][0] === '/' ? `÷ ${ops[i][1]}` : `${ops[i][0] === '+' ? '+' : '−'} ${ops[i][1]}`;
            b += F.rect(x1, 16, ow, 24, { fill: '#ffffff' }) + F.text(x1 + ow / 2, 32, lbl, { size: 12 });
            const x2 = x1 + ow + gap;
            b += F.line(x1 + ow, 28, x2, 28) + F.poly([[x2, 28], [x2 - 6, 24], [x2 - 6, 32]], { fill: INK });
            if (start != null) y = apply(ops[i], y);
            b += box(x2, i === n - 1 ? end : (start == null ? '' : y), false);
            if (opt.back) {
                const ul = ops[i][0] === '*' ? `÷ ${ops[i][1]}` : ops[i][0] === '/' ? `× ${ops[i][1]}` : `${ops[i][0] === '+' ? '−' : '+'} ${ops[i][1]}`;
                b += F.path(`M${x2 + bw / 2} 46 Q${(x + x2 + bw) / 2} 82 ${x + bw / 2} 46`, { stroke: ACCENT, width: 1.3 });
                b += F.poly([[x + bw / 2, 46], [x + bw / 2 - 2, 54], [x + bw / 2 + 5, 51]], { fill: ACCENT, stroke: ACCENT });
                b += F.text((x + x2 + bw) / 2, 78, ul, { size: 11, fill: ACCENT });
            }
            x = x2;
        }
        return F.svg(W, H, b, { label: 'number machine' });
    }
    /** Four steps in a snake: two left → right on top, two right → left underneath. Fits a 300 px column. */
    function snakeFig(ops, end) {
        const bw = 38, ow = 46, gap = 14, W = 8 + bw + 2 * (2 * gap + ow + bw) + 8;
        const lbl = o => (o[0] === '*' ? `× ${o[1]}` : o[0] === '/' ? `÷ ${o[1]}` : `${o[0] === '+' ? '+' : '−'} ${o[1]}`);
        const arrow = (x0, x1, y) => F.line(x0, y, x1, y) + F.poly(x1 > x0 ? [[x1, y], [x1 - 6, y - 4], [x1 - 6, y + 4]] : [[x1, y], [x1 + 6, y - 4], [x1 + 6, y + 4]], { fill: INK });
        const box = (x, y, t, fill) => F.rect(x, y - 14, bw, 28, { fill }) + F.text(x + bw / 2, y + 5, t, { bold: true });
        const opBox = (x, y, o) => F.rect(x, y - 12, ow, 24, { fill: '#ffffff' }) + F.text(x + ow / 2, y + 4, lbl(o), { size: 12 });
        let b = '';
        const y1 = 22, y2 = 84;
        let x = 8;
        b += box(x, y1, '?', '#fff3e8');
        for (let i = 0; i < 2; i++) {
            b += arrow(x + bw, x + bw + gap, y1) + opBox(x + bw + gap, y1, ops[i]) + arrow(x + bw + gap + ow, x + bw + 2 * gap + ow, y1);
            x += bw + 2 * gap + ow;
            b += box(x, y1, '', FILL);
        }
        const cx = x + bw / 2;
        b += F.line(cx, y1 + 14, cx, y2 - 14) + F.poly([[cx, y2 - 14], [cx - 4, y2 - 20], [cx + 4, y2 - 20]], { fill: INK });
        b += box(x, y2, '', FILL);
        for (let i = 2; i < 4; i++) {
            const xo = x - gap - ow;
            b += arrow(x, x - gap, y2) + opBox(xo, y2, ops[i]) + arrow(xo, xo - gap, y2);
            x = xo - gap - bw;
            b += box(x, y2, i === 3 ? end : '', FILL);
        }
        return F.svg(W, 104, b, { label: 'number machine' });
    }
    /** Two bars before and after a transfer. */
    function transferFig() {
        const u = 8;
        let b = '';
        const bar = (y, len, lab, fill) => F.rect(60, y, len * u, 18, { fill }) + F.text(54, y + 13, lab, { anchor: 'end', size: 12 });
        b += F.text(8, 12, 'Before', { anchor: 'start', bold: true, size: 12 });
        b += bar(18, 20, 'Ann', FILL) + bar(40, 20, 'Ben', FILL);
        b += F.text(8, 80, 'After', { anchor: 'start', bold: true, size: 12 });
        b += bar(86, 10, 'Ann', FILL) + bar(108, 30, 'Ben', FILL);
        b += F.rect(60 + 20 * u, 108, 10 * u, 18, { fill: '#fff3e8', stroke: ACCENT });
        b += F.text(60 + 25 * u, 121, '+10', { size: 11, fill: ACCENT });
        b += F.rect(60 + 10 * u, 86, 10 * u, 18, { stroke: ACCENT, dash: '4 3' });
        b += F.text(60 + 15 * u, 99, '−10', { size: 11, fill: ACCENT });
        return F.svg(60 + 30 * u + 10, 134, b, { label: 'before and after bars' });
    }

    // Tutorial numbers, computed so the text cannot drift.
    const TUT_OPS = [['*', 3], ['+', 7], ['/', 2]];
    const TUT_END = 20, TUT_START = TUT_OPS.slice().reverse().reduce((y, op) => undo(op, y), TUT_END);
    const EGG = (() => { const left = 3; const before2 = 2 * (left + 1); const before1 = 2 * (before2 + 2); return { left, before2, before1 }; })();
    const DBL = (() => { let a = [24, 24, 24]; const hist = [a]; for (let g = 2; g >= 0; g--) { a = undoTurn(a, g); hist.unshift(a); } return hist; })();

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'transfer-times': p => p.chk.x !== undefined && p.chk.k === 12 && p.chk.mult === 2,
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
        id: 4,

        tutorial: [
            {
                h: 'Start at the end',
                html: R`
                <p>Some problems tell you everything that happened — <em>except how it started</em>. "I think of a
                   number, multiply it by 3, add 7 and halve it. I get 20. What was my number?"</p>
                <p>Going forwards you would have to guess. Going <strong>backwards</strong> there is nothing to guess:
                   you know the end, and every step can be <strong>undone</strong>.</p>
                ${F.row(flowFig(TUT_OPS, null, TUT_END, { back: true }))}
                <div class="ca-key"><strong>Key idea.</strong> Start from the result. Undo the <em>last</em> step
                   first, then the one before it, and so on, until you reach the start. Each step is undone by its
                   <strong>opposite</strong> operation.</div>
                <table>
                    <tr><th>The step was…</th><th>Undo it by…</th></tr>
                    <tr><td>add 7</td><td>subtract 7</td></tr>
                    <tr><td>subtract 7</td><td>add 7</td></tr>
                    <tr><td>multiply by 3</td><td>divide by 3</td></tr>
                    <tr><td>halve (divide by 2)</td><td>double (multiply by 2)</td></tr>
                </table>
                <p>Here: ${backLine(TUT_OPS, TUT_END)}. The number was ${TUT_START}.
                   <strong>Check forwards:</strong> ${m(`${TUT_START}\\times3=${TUT_START * 3}`)}, ${m(`${TUT_START * 3}+7=${TUT_START * 3 + 7}`)},
                   ${m(`${TUT_START * 3 + 7}\\div2=${TUT_END}`)}. ✓</p>
                <div class="ca-warn"><strong>Two classic traps.</strong> (1) Undoing in the forward order instead of
                   the reverse order. Getting dressed is socks then shoes; getting undressed is shoes <em>first</em>.
                   (2) Doing the same operation instead of the opposite one ("he added 7, so I add 7").</div>`,
            },
            {
                h: 'Money, marbles and minutes',
                html: R`
                <p>Story problems hide the same chain. "Spent", "gave away", "lost" and "ate" are subtractions;
                   "earned", "found", "was given" are additions. Undo them in reverse order.</p>
                <p><em>Lena spent $8 on a book, then earned $15 walking dogs, then spent $6 on lunch. She had $21 left.
                   How much did she start with?</em></p>
                <ul>
                    <li>Undo "spent $6": ${m('21+6=27')}.</li>
                    <li>Undo "earned $15": ${m('27-15=12')}.</li>
                    <li>Undo "spent $8": ${m('12+8=20')}. She started with $20.</li>
                </ul>
                <div class="ca-tip"><strong>Additions and subtractions alone?</strong> Then the order does not matter,
                   and you can lump them: she spent ${m('8+6=14')} and earned 15, a net gain of 1, so she started with
                   ${m('21-1=20')}. As soon as a "half" or a "times" appears, the order matters again.</div>
                <p><strong>Clock problems</strong> work the same way. "Ella finished at 4:10 after 35 minutes of
                   piano and then 1 h 20 min of homework." Undo the homework: 4:10 → 2:50. Undo piano: 2:50 → 2:15.
                   Count back to the full hour first: 4:10 minus 10 min is 4:00, minus 1 h 10 min more is 2:50.</p>`,
            },
            {
                h: '"Half of the rest" — fractions backwards',
                html: R`
                <p>"Spent ${fr(1, 3)} of her money, then ${fr(1, 2)} of <em>what was left</em>" is the most common
                   working-backwards problem in contests. The trap is that the fractions are of
                   <strong>different wholes</strong>.</p>
                <p><em>Omar spent ${fr(1, 3)} of his money on a game and then ${fr(1, 2)} of the rest on a shirt. He had
                   $14 left. How much did he have at first?</em></p>
                <ul>
                    <li>After the game, he spent half of the rest and kept half. Half is $14, so before the shirt he had
                        ${m('14\\times2=28')}.</li>
                    <li>Spending ${fr(1, 3)} leaves ${fr(2, 3)}. So ${fr(2, 3)} of his money is $28; ${fr(1, 3)} is $14
                        and all of it is ${m('14\\times3=42')}.</li>
                </ul>
                <div class="ca-key"><strong>Think about what is left.</strong> If ${fr(1, 3)} is spent, ${fr(2, 3)} is
                   left; undo by dividing by 2 and multiplying by 3. In general, if \(\frac{a}{b}\) is spent, the part
                   left is ${m(R`\frac{b-a}{b}`)}, so divide by \(b-a\) and multiply by \(b\).</div>
                <div class="ca-warn"><strong>Not ${m(R`\frac13+\frac12`)}!</strong> Adding the fractions says he spent
                   ${fr(5, 6)} of his money — wrong, because the half was half of the <em>rest</em>, not of the whole.
                   He really spent ${m(R`\frac13+\frac12\times\frac23=\frac23`)}.</div>
                <p><strong>"Half plus one more."</strong> <em>A farmer sold half of her eggs plus 2 more to the first
                   customer, then half of the remaining eggs plus 1 more to the second. ${EGG.left} eggs were left.</em>
                   Undo "plus 1 more" first, then "half": ${m(`(${EGG.left}+1)\\times2=${EGG.before2}`)}. Then
                   ${m(`(${EGG.before2}+2)\\times2=${EGG.before1}`)}. She had ${EGG.before1} eggs.</p>`,
            },
            {
                h: 'Before and after: what stays the same?',
                html: R`
                <p>When two people swap things, draw the situation <strong>before</strong> and <strong>after</strong>,
                   and ask what did <em>not</em> change.</p>
                <ul>
                    <li>When one person gives to another, the <strong>total</strong> stays the same.</li>
                    <li>When one gives \(k\) to the other, the <strong>difference</strong> changes by \(2k\): one loses
                        \(k\) and the other gains \(k\).</li>
                    <li>As time passes, the <strong>difference between two ages</strong> never changes.</li>
                </ul>
                <p><em>Ann and Ben have the same number of cards. Ann gives Ben 10 cards, and now Ben has three times as many
                   as Ann. How many did Ann have at the start?</em></p>
                ${F.row(transferFig())}
                <p>After the gift, Ben has ${m('10+10=20')} more than Ann (she lost 10 and he gained 10). Ben also has three
                   "Anns", so the difference is two "Anns": ${m('20\\div2=10')}. Ann now has 10, and she started with
                   ${m('10+10=20')}. (Check: Ann 10 and Ben 30. ✓)</p>
                <div class="ca-tip"><strong>To make two piles equal</strong>, the bigger one gives away
                   <em>half</em> the difference. Ann 50, Ben 30: the difference is 20, so Ann gives 10 (not 20!) and
                   both have 40.</div>`,
            },
            {
                h: 'Ages: the gap never changes',
                html: R`
                <p><em>Dad is 38 and his son is 8. In how many years will Dad be three times as old as his son?</em></p>
                <p>Dad is always ${m('38-8=30')} years older. When Dad is three times the son's age, the gap is
                   <em>two</em> sons' ages: ${m(R`3s-s=2s=30`)}, so the son will be 15. That is ${m('15-8=7')} years
                   from now (Dad 45, son 15 ✓).</p>
                <div class="ca-key"><strong>Recipe.</strong> If one age is \(k\) times the other, the gap is \(k-1\)
                   times the younger age. Younger age then \(=\) gap \(\div (k-1)\). Then go forwards or backwards in
                   time to today.</div>
                <div class="ca-warn">"How many years ago" problems are the same, except the younger age then is
                   <em>less</em> than now. Always check that nobody has a negative age!</div>`,
            },
            {
                h: 'Undo a whole round: a table works best',
                html: R`
                <p>Contest favourite: <em>Three friends play a game. In each round one player gives each of the other
                   two as many coins as they already have (doubling their money). X goes first, then Y, then Z. At the
                   end each has 24 coins. How many did each start with?</em></p>
                <p>Make a table and fill it from the <strong>bottom up</strong>. To undo a round, the two players who
                   were doubled get halved, and the giver takes back what they lost.</p>
                <table>
                    <tr><th></th><th>X</th><th>Y</th><th>Z</th></tr>
                    <tr><td>Start</td><td>${DBL[0][0]}</td><td>${DBL[0][1]}</td><td>${DBL[0][2]}</td></tr>
                    <tr><td>After X gives</td><td>${DBL[1][0]}</td><td>${DBL[1][1]}</td><td>${DBL[1][2]}</td></tr>
                    <tr><td>After Y gives</td><td>${DBL[2][0]}</td><td>${DBL[2][1]}</td><td>${DBL[2][2]}</td></tr>
                    <tr><td>After Z gives (end)</td><td>${DBL[3][0]}</td><td>${DBL[3][1]}</td><td>${DBL[3][2]}</td></tr>
                </table>
                <p>Bottom row to the row above: Z doubled X and Y, so before that X and Y had ${DBL[2][0]} and
                   ${DBL[2][1]}; Z gave away ${DBL[2][0] + DBL[2][1]}, so Z had ${m(`24+${DBL[2][0] + DBL[2][1]}=${DBL[2][2]}`)}.
                   Keep going up. The total, ${3 * 24}, is the same in every row — a great check.</p>
                <div class="ca-tip"><strong>Which strategy?</strong> Work backwards when you know the <em>end</em>
                   and every step. Use before-and-after bars when two amounts change and you know how they compare.
                   Either way, always check by running the story forwards.</div>`,
            },
        ],

        summary: [
            { topic: 'Working backwards', points: [
                'Start from the end; undo the last step first.',
                'Use the opposite operation: + ↔ −, × ↔ ÷.',
                R`"Spent \(\frac{a}{b}\)" leaves \(\frac{b-a}{b}\): divide by \(b-a\), multiply by \(b\).`,
                '"Half plus 2 more": undo the "plus 2" first, then double.',
            ] },
            { topic: 'Before and after', points: [
                'Giving keeps the total the same.',
                'Giving k changes the difference by 2k; to make piles equal, give half the difference.',
                'Ages: the difference never changes. If one is k times the other, the gap is (k − 1) times the younger.',
            ] },
            { topic: 'Always', points: [
                'Make a table for several rounds; fill it from the bottom up.',
                'Check by running the story forwards.',
            ] },
        ],

        examples: [
            {
                title: 'A number machine',
                q: 'Kai thinks of a number. He subtracts 4, multiplies by 5, then adds 12. The result is 77. What was his number?',
                fig: F.row(flowFig([['-', 4], ['*', 5], ['+', 12]], null, 77)),
                steps: [
                    R`Undo the last step, "add 12": ${m('77-12=65')}.`,
                    R`Undo "multiply by 5": ${m('65\\div5=13')}.`,
                    R`Undo "subtract 4": ${m('13+4=17')}.`,
                    R`Check forwards: ${m('17-4=13')}, ${m('13\\times5=65')}, ${m('65+12=77')}. ✓`,
                ],
                answer: '17',
            },
            {
                title: 'Fractions of the rest',
                q: R`Priya spent \(\frac14\) of her savings on a jacket and then \(\frac25\) of what was left on shoes. She had $54 left. How much did she save?`,
                steps: [
                    R`After the shoes, \(1-\frac25=\frac35\) of the remainder was left: \(\frac35\) is $54, so \(\frac15\) is $18 and the remainder was \(18\times5=90\).`,
                    R`After the jacket, \(\frac34\) of her savings was left: \(\frac34\) is $90, so \(\frac14\) is $30 and her savings were \(30\times4=120\).`,
                    R`Check: \(\frac14\) of 120 is 30, leaving 90; \(\frac25\) of 90 is 36, leaving 54. ✓`,
                ],
                answer: '$120',
            },
            {
                title: 'Half plus more',
                q: 'A baker sold half of her muffins plus 3 more before noon, and half of the remaining muffins plus 2 more after noon. She had 6 muffins left. How many did she bake?',
                steps: [
                    R`Undo the afternoon: "plus 2 more" first, ${m('6+2=8')}; then "half", ${m('8\\times2=16')} muffins at noon.`,
                    R`Undo the morning: ${m('16+3=19')}, then ${m('19\\times2=38')}.`,
                    R`Check: half of 38 is 19, plus 3 is 22 sold, leaving 16. Half of 16 is 8, plus 2 is 10 sold, leaving 6. ✓`,
                ],
                answer: '38 muffins',
            },
            {
                title: 'Giving stickers away',
                q: 'Theo and Rosa have the same number of stickers. Theo gives Rosa 15 stickers. Now Rosa has 4 times as many as Theo. How many stickers did each have at the start?',
                steps: [
                    R`After the gift Rosa has ${m('15+15=30')} more than Theo (he lost 15, she gained 15).`,
                    R`Rosa has 4 Theos, so the difference is 3 Theos: ${m('3\\times\\text{Theo}=30')}, Theo has 10.`,
                    R`Theo started with ${m('10+15=25')}, and so did Rosa. Check: 10 and 40. ✓`,
                ],
                answer: '25 stickers each',
            },
            {
                title: 'Ages',
                q: 'Mom is 41 and her daughter is 9. How many years ago was Mom five times as old as her daughter?',
                steps: [
                    R`The gap is always ${m('41-9=32')} years.`,
                    R`At five times, the gap is 4 daughters' ages: ${m('32\\div4=8')}. The daughter was 8 and Mom was 40.`,
                    R`That was ${m('9-8=1')} year ago.`,
                ],
                answer: '1 year ago',
            },
            {
                title: 'Three friends double each other',
                q: 'X, Y and Z play a game. In turn (X, then Y, then Z) each player gives each of the other two as many coins as they already have. At the end each player has 24 coins. How many coins did X have at the start?',
                steps: [
                    R`The total never changes: ${m('3\\times24=72')} coins.`,
                    R`Undo Z's turn: X and Y are halved to ${DBL[2][0]} and ${DBL[2][1]}; Z gets back ${DBL[2][0] + DBL[2][1]}, so Z had ${DBL[2][2]}.`,
                    R`Undo Y's turn: X and Z are halved to ${DBL[1][0]} and ${DBL[1][2]}; Y had ${DBL[1][1]}.`,
                    R`Undo X's turn: Y and Z are halved to ${DBL[0][1]} and ${DBL[0][2]}; X had ${DBL[0][0]}. Total ${DBL[0].join('+')}=72 ✓.`,
                ],
                answer: `${DBL[0][0]} coins (Y ${DBL[0][1]}, Z ${DBL[0][2]})`,
            },
        ],

        practice: [
            {
                id: 'undo-steps', name: 'Think of a number', level: 1,
                gen(rng) {
                    const { start, ops, end } = chain(rng, 2, 2, 30);
                    const who = rng.pick(NAMES);
                    const steps = ops.map(opWords);
                    const q = rng.pick([
                        `${who} thinks of a number. Step 1: ${cap(steps[0])}. Step 2: ${cap(steps[1])}. The result is ${end}. What number did ${who} think of?`,
                        `Think of a number, ${steps[0]}, and then ${steps[1]}. ${who} did this and got ${end}. What was ${who}'s number?`,
                        `A number machine has two steps: first ${steps[0]}, then ${steps[1]}. It prints ${end}. Which number went in?`,
                    ]);
                    return mk(q, CA.num(start), R`Work backwards: ${backLine(ops, end)}.`, { start, ops, end });
                },
            },
            {
                id: 'money-back', name: 'Spent, earned, given away', level: 1,
                gen(rng) {
                    const who = rng.pick(NAMES);
                    const kind = rng.pick(['money', 'marbles', 'stickers', 'cards']);
                    const evs = kind === 'money'
                        ? [['spent', 'on a book', -1], ['spent', 'on a snack', -1], ['earned', 'for washing the car', 1], ['got', 'from Grandma', 1], ['spent', 'on a movie ticket', -1], ['earned', 'selling lemonade', 1], ['lost', 'on the bus', -1]]
                        : [['gave', 'to a friend', -1], ['won', 'in a game', 1], ['lost', 'in a game', -1], ['was given', 'by a cousin', 1], ['traded away', 'for a poster', -1], ['bought', 'at the store', 1]];
                    const n = rng.pick([3, 3, 4]);
                    const ev = rng.sample(evs, n).map(e => [e[0], e[1], e[2], rng.int(3, kind === 'money' ? 25 : 30)]);
                    let x = rng.int(20, 80), start = x, ok = true;
                    for (const e of ev) { x += e[2] * e[3]; if (x < 1) ok = false; }
                    if (!ok) return this.gen(rng);
                    const amt = k => (kind === 'money' ? `$${k}` : `${k} ${kind}`);
                    const story = ev.map(e => `${e[0]} ${amt(e[3])} ${e[1]}`).join(', then ');
                    const sol = R`Undo in reverse: ` + ev.slice().reverse().reduce((acc, e) => {
                        const y = acc.y - e[2] * e[3];
                        acc.s.push(`undo "${e[0]} ${e[3]}": ${m(`${acc.y}${e[2] > 0 ? '-' : '+'}${e[3]}=${y}`)}`);
                        return { y, s: acc.s };
                    }, { y: x, s: [] }).s.join('; ') + '.';
                    return mk(`${who} had some ${kind}. ${who} ${story}. Now ${who} has ${amt(x)}. How ${kind === 'money' ? 'much money' : `many ${kind}`} did ${who} have at the start?`,
                        kind === 'money' ? CA.num(start, '$') : CA.num(start, kind), sol, { start, ev, x });
                },
            },
            {
                id: 'equalize', name: 'Make them equal', level: 1,
                gen(rng) {
                    const [a, b] = rng.pick([['Ava', 'Ben'], ['Maya', 'Noah'], ['Lena', 'Omar'], ['Hiro', 'Isla'], ['Rosa', 'Sam']]);
                    const thing = rng.pick(['marbles', 'stickers', 'pencils', 'baseball cards', 'shells']);
                    const variant = rng.pick(['equal', 'equal', 'more']);
                    const k = variant === 'more' ? rng.pick([2, 4, 6, 8, 10]) : 0;
                    const give = rng.int(3, 25), y = rng.int(5, 40);
                    const B = y, A = y + 2 * give + k;
                    if (variant === 'equal') {
                        return mk(`${a} has ${A} ${thing} and ${b} has ${B}. How many ${thing} must ${a} give ${b} so that they have the same number?`,
                            CA.num(give, thing), R`The difference is ${m(`${A}-${B}=${A - B}`)}. Giving \(k\) closes the gap by \(2k\), so give half of it: ${m(`${A - B}\\div2=${give}`)}. Both then have ${A - give}.`, { A, B, k });
                    }
                    return mk(`${a} has ${A} ${thing} and ${b} has ${B}. How many ${thing} must ${a} give ${b} so that ${a} has exactly ${k} more than ${b}?`,
                        CA.num(give, thing), R`The gap must shrink from ${m(`${A}-${B}=${A - B}`)} to ${k}, by ${A - B - k}. Each ${thing.replace(/s$/, '')} given shrinks it by 2: ${m(`${A - B - k}\\div2=${give}`)}. (Check: ${A - give} and ${B + give}.)`, { A, B, k });
                },
            },
            {
                id: 'time-back', name: 'What time did it start?', level: 1,
                gen(rng) {
                    const acts = rng.sample([['soccer practice', 15], ['piano practice', 5], ['homework', 5], ['cycling', 5], ['reading', 5], ['chores', 5], ['drawing', 5], ['swimming', 5], ['baking', 5], ['chess club', 15]], rng.pick([2, 3]));
                    for (;;) {
                        const durs = acts.map(a => rng.int(3, 18) * a[1]).map(d => Math.max(10, Math.min(d, 150)));
                        const tot = durs.reduce((s, d) => s + d, 0);
                        const end = rng.int(13, 23) * 30 + rng.pick([0, 5, 10, 20, 25]) - 360;   // between 1:00 and 6:00
                        const start = end - tot;
                        if (start < 60 || end > 11 * 60 + 55) continue;
                        const who = rng.pick(NAMES);
                        const list = acts.map((a, i) => `${hm(durs[i])} of ${a[0]}`).join(', then ');
                        const t = clock(start);
                        return mk(`One afternoon ${who} did ${list}, with no breaks in between. ${who} finished at ${clock(end)}. At what time did ${who} start? (Write it like 2:35.)`,
                            CA.text(t, [t, `0${t}`, `${t} pm`, `${t}pm`]),
                            `Count back the total time: ${durs.map(hm).join(' + ')} = ${hm(tot)}. ${clock(end)} minus ${hm(tot)} is ${t}.`, { start, end, durs });
                    }
                },
            },
            {
                id: 'number-machine', name: 'Longer number chains', level: 2,
                gen(rng) {
                    const { start, ops, end } = chain(rng, 4, 2, 20);
                    const who = rng.pick(NAMES);
                    const q = rng.pick([
                        `${who} picks a number and follows four steps: ${ops.map((o, i) => `(${i + 1}) ${opWords(o)}`).join(', ')}. The final result is ${end}. What number did ${who} pick?`,
                        `A number goes through the machine below and ${end} comes out. What number went in?`,
                    ]);
                    return mk(q, CA.num(start), R`Undo from the end, last step first: ${backLine(ops, end)}.`, { start, ops, end }, /machine below/.test(q) ? snakeFig(ops, end) : undefined);
                },
            },
            {
                id: 'fraction-spend', name: 'Fractions of what is left', level: 2,
                gen(rng) {
                    const fracs = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [3, 8]];
                    const [p1, q1] = rng.pick(fracs), [p2, q2] = rng.pick(fracs);
                    const k = rng.int(1, 6);
                    const S = q1 * q2 * k * rng.pick([1, 2]);
                    const s1 = S * p1 / q1, r1 = S - s1, s2 = r1 * p2 / q2, L = r1 - s2;
                    if (!Number.isInteger(s2) || L <= 0 || S > 600 || S < 20) return this.gen(rng);
                    const who = rng.pick(NAMES);
                    const [x1, x2] = rng.pick([['a video game', 'a pair of shoes'], ['books', 'a gift for Mom'], ['a bike helmet', 'snacks'], ['a concert ticket', 'a T-shirt'], ['art supplies', 'a puzzle']]);
                    const kind = rng.pick(['money', 'money', 'books', 'water', 'stickers']);
                    const q = {
                        money: R`${who} spent ${fr(p1, q1)} of the money in a piggy bank on ${x1}, then ${fr(p2, q2)} of the remaining money on ${x2}. $${L} was left. How much money was in the piggy bank at first?`,
                        books: R`A library box held some books. On Monday ${fr(p1, q1)} of the books were lent out, and on Tuesday ${fr(p2, q2)} of the remaining books were lent out. ${L} books were still in the box. How many books were in the box at first?`,
                        water: R`A water tank was full. In the morning ${fr(p1, q1)} of the water was used, and in the afternoon ${fr(p2, q2)} of the remaining water was used. ${L} liters were left. How many liters does the full tank hold?`,
                        stickers: R`${who} gave ${fr(p1, q1)} of a sticker collection to a cousin, then ${fr(p2, q2)} of the remaining stickers to a friend, and kept the other ${L}. How many stickers were in the collection at first?`,
                    }[kind];
                    const what = { money: ['money', 'is'], books: ['books', 'are'], water: ['water', 'is'], stickers: ['stickers', 'are'] }[kind];
                    return tag(mk(q, CA.num(S, { money: '$', books: 'books', water: 'L', stickers: 'stickers' }[kind]),
                        R`After the second step ${fr(q2 - p2, q2)} of the remainder is left: ${fr(q2 - p2, q2)} is ${L}, so the remainder was ${m(`${q2 - p2 === 1 ? '' : `${L}\\div${q2 - p2}=${L / (q2 - p2)},\\ `}${L / (q2 - p2)}\\times${q2}=${r1}`)}. After the first step ${fr(q1 - p1, q1)} of the ${what[0]} ${what[1]} left, so at first there ${what[1] === 'is' ? 'was' : 'were'} ${m(`${q1 - p1 === 1 ? '' : `${r1}\\div${q1 - p1}=${r1 / (q1 - p1)},\\ `}${r1 / (q1 - p1)}\\times${q1}=${S}`)}.`,
                        { S, p1, q1, p2, q2, L }), 'fs-' + kind);
                },
            },
            {
                id: 'half-plus', name: 'Half plus more', level: 2,
                gen(rng) {
                    const L = rng.int(0, 12), a = rng.int(1, 6), b = rng.int(1, 6);
                    const mid = 2 * (L + b), S = 2 * (mid + a);
                    const ctx = rng.pick([
                        ['A farmer took eggs to market. She sold', 'eggs', 'to the first customer', 'to the second customer'],
                        ['A baker made muffins. He sold', 'muffins', 'in the morning', 'in the afternoon'],
                        ['Gina had a bag of candies. She gave', 'candies', 'to her brother', 'to her sister'],
                        ['A gardener grew tomato plants. She planted', 'plants', 'in the front garden', 'in the back garden'],
                        ['A class had a box of pencils. The teacher handed out', 'pencils', 'on Monday', 'on Tuesday'],
                    ]);
                    const q = `${ctx[0]} half of the ${ctx[1]} plus ${a} more ${ctx[2]}, then half of the remaining ${ctx[1]} plus ${b} more ${ctx[3]}. ${L === 0 ? `No ${ctx[1]} were` : `${L} ${L === 1 ? ctx[1].replace(/s$/, '') + ' was' : ctx[1] + ' were'}`} left. How many ${ctx[1]} were there at the start?`;
                    return tag(mk(q, CA.num(S, ctx[1]),
                        R`Undo the second step: add back ${b}, then double: ${m(`(${L}+${b})\\times2=${mid}`)}. Undo the first: ${m(`(${mid}+${a})\\times2=${S}`)}.`, { S, a, b, L }), 'hp-' + ctx[1]);
                },
            },
            {
                id: 'transfer-times', name: 'Before and after a gift', level: 2,
                gen(rng) {
                    const [a, b] = rng.sample(NAMES, 2);
                    const thing = rng.pick(['cards', 'marbles', 'stamps', 'stickers', 'beads']);
                    const mult = rng.pick([2, 3, 4, 5, 6, 7]);
                    if (rng.bool()) {
                        // equal at the start
                        for (;;) {
                            const k = rng.int(3, 45);
                            if ((k * (mult + 1)) % (mult - 1)) continue;
                            const x = k * (mult + 1) / (mult - 1);
                            return mk(`${a} and ${b} have the same number of ${thing}. ${a} gives ${b} ${k} ${thing}. Now ${b} has ${times(mult)} as many as ${a}. How many ${thing} did ${a} have at the start?`,
                                CA.num(x, thing), R`After the gift ${b} has ${m(`2\\times${k}=${2 * k}`)} more than ${a}. ${mult === 2 ? `Twice as many means that gap equals what ${a} has now, so ${a} has ${2 * k}` : `${b} has ${mult} parts and ${a} has 1 part, so that gap is ${mult - 1} parts: one part is ${m(`${2 * k}\\div${mult - 1}=${x - k}`)}, which is what ${a} has now`}. ${a} started with ${m(`${x - k}+${k}=${x}`)}.`, { x, k, mult });
                        }
                    }
                    // a known total
                    const after = rng.int(4, 20), k = rng.int(3, 20), T = after * (mult + 1);
                    const askA = rng.bool();
                    const A0 = after + k, B0 = T - A0;
                    if (B0 <= 0) return this.gen(rng);
                    return mk(`${a} and ${b} have ${T} ${thing} altogether. After ${a} gives ${b} ${k} ${thing}, ${b} has ${times(mult)} as many as ${a}. How many ${thing} did ${askA ? a : b} have at first?`,
                        CA.num(askA ? A0 : B0, thing), R`The total stays ${T}. Afterwards it is ${mult + 1} equal parts: ${a} has ${m(`${T}\\div${mult + 1}=${after}`)} and ${b} has ${T - after}. Before the gift ${a} had ${m(`${after}+${k}=${A0}`)}${askA ? '' : ` and ${b} had ${m(`${T - after}-${k}=${B0}`)}`}.`, { T, k, mult });
                },
            },
            {
                id: 'age-gap', name: 'Ages: the gap stays the same', level: 2,
                gen(rng) {
                    for (;;) {
                        const mult = rng.pick([2, 3, 3, 4, 5]);
                        const young = rng.int(3, 16);                 // the younger age at the special moment
                        const gap = young * (mult - 1);
                        const future = rng.bool();
                        const yrs = rng.int(1, 12);
                        const nowY = future ? young - yrs : young + yrs;
                        if (nowY < 2 || gap < 18 || gap > 45) continue;
                        const [p, c] = rng.pick([['Mom', 'her son'], ['Dad', 'his daughter'], ['Grandpa', 'his grandson'], ['Aunt Rita', 'her niece'], ['Mr. Lee', 'his son']]);
                        const nowO = nowY + gap;
                        return mk(future
                            ? `${p} is ${nowO} years old and ${c} is ${nowY}. In how many years will ${p} be ${times(mult)} as old as ${c}?`
                            : `${p} is ${nowO} years old and ${c} is ${nowY}. How many years ago was ${p} ${times(mult)} as old as ${c}?`,
                        CA.num(yrs, 'years'),
                        R`The gap is always ${m(`${nowO}-${nowY}=${gap}`)}. At ${times(mult)}, the gap is ${mult - 1} times the younger age: ${m(`${gap}\\div${mult - 1}=${young}`)}. The younger age goes from ${nowY} to ${young}: ${yrs} ${yrs === 1 ? 'year' : 'years'} ${future ? 'from now' : 'ago'} (${young * mult} and ${young}).`,
                        { nowO, nowY, mult, future });
                    }
                },
            },
            {
                id: 'bus-stops', name: 'On and off the bus', level: 2,
                gen(rng) {
                    for (;;) {
                        const n = rng.pick([3, 3, 4]);
                        let x = rng.int(10, 40);
                        const start = x;
                        const stops = [];
                        let ok = true;
                        for (let i = 0; i < n; i++) {
                            const half = i > 0 && x % 2 === 0 && !stops.some(s => s.half) && rng.bool(0.6);
                            const off = half ? x / 2 : rng.int(1, Math.min(12, x - 1));
                            const on = rng.int(0, 10);
                            stops.push({ off, on, half });
                            x = x - off + on;
                            if (x < 2) ok = false;
                        }
                        if (!ok || !stops.some(s => s.half)) continue;
                        const ord = ['first', 'second', 'third', 'fourth'];
                        const words = stops.map((s, i) => `At the ${ord[i]} stop ${s.half ? 'half of the passengers' : s.off === 1 ? '1 passenger' : `${s.off} passengers`} got off${s.on ? ` and ${s.on} got on` : ''}.`).join(' ');
                        let y = x;
                        const back = [];
                        for (let i = n - 1; i >= 0; i--) {
                            const s = stops[i];
                            const z = y - s.on;
                            const w = s.half ? 2 * z : z + s.off;
                            const minusOn = s.on ? `-${s.on}` : '';
                            back.push(s.half ? `stop ${i + 1}: ${m(s.on ? `(${y}${minusOn})\\times2=${w}` : `${y}\\times2=${w}`)}` : `stop ${i + 1}: ${m(`${y}${minusOn}+${s.off}=${w}`)}`);
                            y = w;
                        }
                        return mk(`A bus left the station with some passengers. ${words} Then ${x} passengers were on the bus. How many passengers were on the bus when it left the station?`,
                            CA.num(start, 'passengers'), `Undo the stops from the last one back: ${back.join('; ')}.`, { start, stops, x });
                    }
                },
            },
            {
                id: 'double-rounds', name: 'Doubling games', level: 3,
                gen(rng) {
                    const three = rng.bool(0.65);
                    const names = rng.sample(NAMES, three ? 3 : 2);
                    for (;;) {
                        let end;
                        if (three) end = rng.bool(0.5) ? Array(3).fill(rng.pick([8, 16, 24, 32, 40, 48])) : [0, 0, 0].map(() => 8 * rng.int(1, 7));
                        else end = rng.bool(0.5) ? Array(2).fill(8 * rng.int(1, 8)) : [0, 0].map(() => 8 * rng.int(1, 8));
                        const order = three ? [0, 1, 2] : [0, 1, 0];
                        let a = end.slice();
                        const rows = [a];
                        for (let i = order.length - 1; i >= 0; i--) { a = undoTurn(a, order[i]); rows.unshift(a); }
                        if (a.some(v => v <= 0 || !Number.isInteger(v))) continue;
                        if (rows.some(r => r.some(v => v <= 0))) continue;
                        const ask = rng.int(0, names.length - 1);
                        const same = end.every(v => v === end[0]);
                        const endText = same ? `each of them has ${end[0]} coins` : `${names.map((nm, i) => `${nm} has ${end[i]}`).join(', ').replace(/, ([^,]*)$/, ' and $1')} coins`;
                        const q = three
                            ? `${names.join(', ').replace(/, ([^,]*)$/, ' and $1')} play a game with coins. In each round one player gives each of the other two as many coins as that player already has. ${names[0]} gives first, then ${names[1]}, then ${names[2]}. At the end ${endText}. How many coins did ${names[ask]} have at the start?`
                            : `${names[0]} and ${names[1]} play a game. In each round one player gives the other as many coins as the other already has. ${names[0]} gives first, then ${names[1]}, then ${names[0]} again. At the end ${endText}. How many coins did ${names[ask]} have at the start?`;
                        const sol = `Undo the rounds from the last one (the doubled player is halved, the giver gets that back). From the end back to the start: ${rows.slice().reverse().map(r => `(${r.join(', ')})`).join(' → ')}. ${names[ask]} started with ${a[ask]}. The total ${end.reduce((s, v) => s + v, 0)} never changes.`;
                        return mk(q, CA.num(a[ask], 'coins'), sol, { start: a, end, order });
                    }
                },
            },
            {
                id: 'bridge-toll', name: 'The magic bridge', level: 3,
                gen(rng) {
                    for (;;) {
                        const n = rng.pick([3, 3, 4]);
                        const toll = rng.int(6, 40);
                        const s = rng.int(Math.ceil(toll / 2), toll - 1);
                        let x = s;
                        const hist = [x];
                        for (let i = 0; i < n; i++) { x = 2 * x - toll; hist.push(x); }
                        if (x < 0 || hist.some(v => v < 0)) continue;
                        const ctx = rng.pick([
                            [`Every time Jack crosses the magic bridge his money doubles, and after each crossing he pays a toll of $${toll}.`, '$', 'money did Jack have before the first crossing'],
                            [`A wizard's potion doubles the number of gold coins in a bag; after each potion the wizard takes ${toll} coins as payment.`, 'coins', 'coins were in the bag at the start'],
                            [`A strange plant doubles its number of leaves every week, and then a rabbit eats ${toll} leaves.`, 'leaves', 'leaves did the plant have at the start'],
                        ]);
                        const endText = ctx[1] === '$' ? `$${x}` : `${x} ${ctx[1]}`;
                        const unitWord = { $: 'crossings', coins: 'potions', leaves: 'weeks' }[ctx[1]];
                        const q = `${ctx[0]} After ${n} ${unitWord} there ${ctx[1] === '$' ? 'is' : 'are'} ${x === 0 ? (ctx[1] === '$' ? 'no money left' : `no ${ctx[1]} left`) : `exactly ${endText}`}. How ${ctx[1] === '$' ? 'much' : 'many'} ${ctx[2]}?`;
                        return mk(q.replace(/there is exactly/, 'he has exactly').replace(/there is no money left/, 'he has no money left'),
                            CA.num(s, ctx[1] === '$' ? '$' : ctx[1]),
                            R`Each step back: add ${toll}, then halve. ${hist.slice().reverse().join(' → ')}. Start: ${s}.`, { s, toll, n, x });
                    }
                },
            },
            {
                id: 'part-plus-rounds', name: 'Rounds of "a part plus more"', level: 3,
                gen(rng) {
                    for (;;) {
                        const days = rng.pick([3, 3, 4]);
                        const [p, q] = rng.pick([[1, 2], [1, 2], [1, 3], [2, 3], [1, 4]]);
                        const plus = rng.int(1, 4);
                        const left = rng.int(1, 8);
                        let y = left, ok = true;
                        const hist = [y];
                        for (let i = 0; i < days; i++) {
                            const v = (y + plus) * q / (q - p);
                            if (!Number.isInteger(v) || (v * p) % q) { ok = false; break; }
                            y = v; hist.push(y);
                        }
                        if (!ok || y > 2000) continue;
                        const ctx = rng.pick([['A monkey had a pile of peaches. Each day it ate', 'peaches', 'day', 'it'], ['A squirrel stored acorns. Each week it ate', 'acorns', 'week', 'it'], ['A pirate had a chest of coins. Each night he spent', 'coins', 'night', 'he']]);
                        const qq = R`${ctx[0]} ${p === 1 && q === 2 ? 'half' : fr(p, q)} of the ${ctx[1]} ${ctx[3]} had plus ${plus} more. After ${days} ${ctx[2]}s, ${left} ${left === 1 ? ctx[1].replace(/e?s$/, '') : ctx[1]} ${left === 1 ? 'was' : 'were'} left. How many ${ctx[1]} were there at the start?`;
                        return mk(qq, CA.num(y, ctx[1]),
                            R`Each ${ctx[2]} leaves ${fr(q - p, q)} minus ${plus}. Undo: add ${plus}, then ${q - p === 1 ? `multiply by ${q}` : R`divide by ${q - p} and multiply by ${q}`}. ${hist.join(' → ')}.`, { start: y, p, q, plus, days, left });
                    }
                },
            },
            {
                id: 'age-two-times', name: 'Ages at two different times', level: 3,
                gen(rng) {
                    for (;;) {
                        const k1 = rng.pick([2, 3]);                     // k1 times as old in y1 years
                        const k2 = rng.pick([3, 4, 5, 6, 7]);             // k2 times as old y2 years ago
                        if (k2 <= k1) continue;
                        const y1 = rng.int(2, 15), y2 = rng.int(1, 10);
                        // D + y1 = k1 (s + y1); D - y2 = k2 (s - y2)  →  s (k2 - k1) = y1 (k1 - 1) + y2 (k2 - 1)
                        const num = y1 * (k1 - 1) + y2 * (k2 - 1), den = k2 - k1;
                        if (num % den) continue;
                        const s = num / den, D = k1 * (s + y1) - y1;
                        if (s - y2 < 1 || D > 80 || D - s < 18) continue;
                        const [p, c] = rng.pick([['a father', 'his son'], ['a mother', 'her daughter'], ['an uncle', 'his nephew'], ['a teacher', 'her student']]);
                        const askOld = rng.bool(0.4);
                        const g = D - s, Lc = CA.lcm(k1 - 1, k2 - 1), d0 = Lc / (k1 - 1) - Lc / (k2 - 1), t = (y1 + y2) / d0;
                        const per = (x, k) => (k === 2 ? `${x}` : m(`${x}\\div${k - 1}=${x / (k - 1)}`));
                        const ageSol = () => R`The age gap \(g\) never changes. In ${y1} years the younger will be ${k1 === 2 ? R`\(g\)` : m(`g\\div${k1 - 1}`)}, and ${y2} ${y2 === 1 ? 'year' : 'years'} ago the younger was ${m(`g\\div${k2 - 1}`)}. Those two ages are \(${y1}+${y2}=${y1 + y2}\) years apart. `
                            + R`Try \(g=${Lc}\): the ages would be ${per(Lc, k1)} and ${per(Lc, k2)}, only ${d0} apart. `
                            + (t === 1 ? R`That is exactly right, so \(g=${g}\). ` : R`We need ${t} times as much, so \(g=${t}\times${Lc}=${g}\): ${per(g, k1)} and ${per(g, k2)} are ${y1 + y2} apart ✓. `)
                            + R`So now the younger is ${m(`${g / (k1 - 1)}-${y1}=${s}`)} and the older is ${m(`${s}+${g}=${D}`)}.`;
                        return mk(`In ${y1} years, ${p} will be ${times(k1)} as old as ${c}. ${y2} ${y2 === 1 ? 'year' : 'years'} ago, ${p.replace(/^an? /, 'the ')} was ${times(k2)} as old as ${c}. How old is ${askOld ? p.replace(/^an? /, 'the ') : c.replace(/^(his|her) /, 'the ')} now?`,
                            CA.num(askOld ? D : s, 'years'),
                            ageSol(),
                            { s, D, y1, y2, k1, k2 });
                    }
                },
            },
        ],

        assignment: [
            ['undo-steps', 4], ['money-back', 4], ['equalize', 4], ['time-back', 3],
            ['number-machine', 4], ['fraction-spend', 4], ['half-plus', 4], ['transfer-times', 4], ['age-gap', 4], ['bus-stops', 3],
            ['double-rounds', 3], ['bridge-toll', 3], ['part-plus-rounds', 3], ['age-two-times', 3],
        ],
    }));
})();
