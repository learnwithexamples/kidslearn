/* Math Olympiad — Session 8: Clever Computation */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT } = F.colors;

    const X = R`\times`;
    const sum = a => a.reduce((x, y) => x + y, 0);
    /** Write a×b, sometimes as b×a, so the common factor is not always in the same place. */
    const prod = (a, b, flip) => (flip ? `${b}${X}${a}` : `${a}${X}${b}`);
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figure: a×k + b×k as two rectangles joined into one ──────────────
    function areaFig(a, b, k) {
        const s = 230 / (a + b), h = 54, x0 = 30, y0 = 16, wa = a * s, wb = b * s;
        let body = F.rect(x0, y0, wa, h, { fill: FILL }) + F.rect(x0 + wa, y0, wb, h, { fill: SHADE });
        body += F.text(x0 + wa / 2, y0 + h / 2 + 4, `${a} × ${k}`, { anchor: 'middle', size: 12 });
        body += F.text(x0 + wa + wb / 2, y0 + h / 2 + 4, `${b} × ${k}`, { anchor: 'middle', size: 12 });
        body += F.text(x0 - 6, y0 + h / 2 + 4, `${k}`, { anchor: 'end', size: 12 });
        body += F.text(x0 + wa / 2, y0 - 4, `${a}`, { anchor: 'middle', size: 12 }) + F.text(x0 + wa + wb / 2, y0 - 4, `${b}`, { anchor: 'middle', size: 12 });
        body += F.text(x0 + (wa + wb) / 2, y0 + h + 16, `${a + b} × ${k}`, { anchor: 'middle', size: 12, fill: ACCENT });
        return F.svg(x0 + wa + wb + 10, y0 + h + 24, body, { label: 'distributive property' });
    }

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'alternating-sum': (p, t) => /\b120-118\b/.test(t),
        'cancel-three': (p, t) => /\b22\b/.test(t) && /\b26\b/.test(t) && /\b11\b/.test(t) && /\b13\b/.test(t),
        'cancel-simple': (p, t) => /\b22\b/.test(t) && /\b26\b/.test(t) && /\b11\b/.test(t) && /\b13\b/.test(t),
        'four-term': (p, t) => /18×40/.test(t) && /12×40/.test(t),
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
        id: 8,

        tutorial: [
            {
                h: 'Look before you calculate',
                html: R`
                <p>Contest problems with big numbers are almost never meant to be done the long way. The numbers are
                   chosen so that a <strong>shortcut</strong> exists. Before you multiply anything, ask:</p>
                <ul>
                    <li>Is there a <strong>common factor</strong> I can pull out?</li>
                    <li>Can I <strong>cancel</strong> before I multiply?</li>
                    <li>Do the terms make nice <strong>pairs</strong> or <strong>groups</strong>?</li>
                    <li>Is a number close to a <strong>round number</strong> (99, 101, 998)?</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Spend ten seconds looking for structure. It saves minutes of
                   arithmetic — and arithmetic is where the mistakes happen.</div>`,
            },
            {
                h: 'The distributive property: pull out the common factor',
                html: R`
                <p>\(16\times30+14\times30\) is 16 thirties plus 14 thirties — that is 30 thirties:</p>
                ${F.row(areaFig(16, 14, 30))}
                <div class="ca-formula">\[ a\times k + b\times k = (a+b)\times k \qquad a\times k - b\times k=(a-b)\times k \]</div>
                <p>So \(16\times30+14\times30=30\times30=900\). With four products, look for <em>two</em> pairs:</p>
                \[ (16\times30)+(14\times30)+(25\times36)+(25\times14)=30\times30+25\times50=900+1250=2150 \]
                <div class="ca-tip"><strong>The factor can hide.</strong> In \(37\times48+74\times26\), write \(74\times26\) as
                   \(37\times2\times26=37\times52\). Now \(37\times(48+52)=37\times100=3700\).</div>
                <div class="ca-warn">The common factor may be written first in one product and last in the other:
                   \(45\times63+37\times45\) is still \(45\times(63+37)\).</div>`,
            },
            {
                h: 'Round numbers: 99, 101, 25 and 125',
                html: R`
                <p>A number close to a round number can be split into the round number and a small correction:</p>
                <ul>
                    <li>\(99\times47=(100-1)\times47=4700-47=4653\)</li>
                    <li>\(101\times47=4700+47=4747\)</li>
                    <li>\(999\times12=12000-12=11988\)</li>
                </ul>
                <p>Some pairs multiply to a round number. Learn them by heart:</p>
                <div class="ca-formula">\[ 2\times5=10\qquad 4\times25=100\qquad 8\times125=1000\qquad 16\times625=10000 \]</div>
                <p>So \(25\times36=25\times4\times9=900\), and \(125\times56=125\times8\times7=7000\).</p>
                <div class="ca-tip"><strong>Compensation for sums.</strong> \(298+397+496=(300+400+500)-(2+3+4)=1200-9=1191\).
                   And \(9+99+999+9999=(10+100+1000+10000)-4=11106\).</div>`,
            },
            {
                h: 'Cancel before you multiply',
                html: R`
                <p>\(\dfrac{26\times34}{13\times17}\): do <em>not</em> multiply out \(884\div221\). Match up factors instead:</p>
                \[ \frac{26\times34}{13\times17}=\frac{26}{13}\times\frac{34}{17}=2\times2=4 \]
                <div class="ca-key"><strong>Key idea.</strong> A fraction of products can be split into a product of small
                   fractions — and you may pair <em>any</em> top factor with <em>any</em> bottom factor.</div>
                \[ \frac{26\times34\times36}{18\times17\times13}=\frac{26}{13}\times\frac{34}{17}\times\frac{36}{18}=2\times2\times2=8 \]
                <div class="ca-tip">If a pair doesn't divide evenly, simplify it as a fraction and keep going:
                   \(\frac{18\times35}{12\times14}=\frac{18}{12}\times\frac{35}{14}=\frac{3}{2}\times\frac{5}{2}=\frac{15}{4}\).</div>
                <p>The same trick works when every term is a multiple of another: in
                   \(\frac{1\times2\times3+2\times4\times6}{1\times3\times5+2\times6\times10}\) each top term is \(\frac{6}{15}\) of the bottom term below it, so the answer is \(\frac{6}{15}=\frac{2}{5}\).</p>`,
            },
            {
                h: 'Pairing terms in long sums',
                html: R`
                <p>\(100-98+96-94+\cdots+4-2\) has 50 numbers. Group them in pairs from the left:</p>
                \[ (100-98)+(96-94)+\cdots+(4-2) \]
                <p>Every pair is 2, and there are \(50\div2=25\) pairs, so the total is \(25\times2=50\).</p>
                <div class="ca-key"><strong>Key idea.</strong> Find a group that always gives the <em>same</em> value. Then the
                   answer is (value of a group) \(\times\) (number of groups) — plus anything left over at the end.</div>
                <p><strong>How many numbers?</strong> From 100 down to 2 in steps of 2: \((100-2)\div2+1=50\).</p>
                <div class="ca-warn"><strong>Odd count?</strong> \(99-97+95-93+\cdots+3-1\)? Count first: 50 numbers, 25 pairs
                   of 2 = 50. But \(101-99+97-\cdots-3+1\) has 51 numbers: 25 pairs and a lonely \(+1\) at the end.</div>
                <p>Sometimes the group has <em>four</em> terms: \(1+2-3-4+5+6-7-8+\cdots\). Each group of four
                   \((n)+(n+1)-(n+2)-(n+3)=-4\). Or pair an even list with an odd list:
                   \((2+4+\cdots+100)-(1+3+\cdots+99)=(2-1)+(4-3)+\cdots=50\).</p>`,
            },
            {
                h: 'Gauss pairs and checking your answer',
                html: R`
                <p>To add a list that goes up by the same step, pair the first with the last:</p>
                \[ 3+7+11+\cdots+39:\quad 10 \text{ numbers},\ \ 5 \text{ pairs of } 3+39=42,\ \ 5\times42=210 \]
                <div class="ca-tip"><strong>Quick checks.</strong> The last digit of a product only depends on the last
                   digits: \(99\times47\) must end in 3, because \(9\times7=63\). An answer that ends in 4 is wrong.
                   And estimate: \(99\times47\) is a bit less than 4700.</div>
                <div class="ca-warn">In a sum with \(+\) and \(-\), never pull out brackets carelessly:
                   \(50-(8+2)=40\), but \(50-8+2=44\).</div>`,
            },
        ],

        summary: [
            { topic: 'Common factors', points: [
                R`\(a\times k+b\times k=(a+b)\times k\); look for sums like 100 or 1000.`,
                R`Hidden factors: \(74=37\times2\), so \(74\times26=37\times52\).`,
            ] },
            { topic: 'Round numbers', points: [
                R`\(99\times n=100n-n\), \(101\times n=100n+n\).`,
                R`\(4\times25=100\), \(8\times125=1000\).`,
                'Compensation: round every term, then fix the total.',
            ] },
            { topic: 'Cancel and pair', points: [
                'Split a fraction of products into small fractions and cancel.',
                'Long ± sums: find a group with a constant value; count the groups.',
                'Count the terms first: (last − first) ÷ step + 1.',
            ] },
        ],

        examples: [
            {
                title: 'Two common factors',
                q: R`Compute \((26\times35)+(35\times14)+(15\times48)+(52\times15)\).`,
                steps: [
                    R`The first two products share 35: \(35\times(26+14)=35\times40=1400\).`,
                    R`The last two share 15: \(15\times(48+52)=15\times100=1500\).`,
                    R`\(1400+1500=2900\).`,
                ],
                answer: '2900',
            },
            {
                title: 'Near a round number',
                q: R`Compute \(999\times36+36\).`,
                steps: [
                    R`\(36\) is \(1\times36\), so the sum is \(999\times36+1\times36\).`,
                    R`Pull out 36: \((999+1)\times36=1000\times36=36000\).`,
                ],
                answer: '36000',
            },
            {
                title: 'Cancel first',
                q: R`Compute \(\dfrac{24\times39\times35}{13\times14\times12}\).`,
                steps: [
                    R`Pair each top number with a bottom number it is a multiple of: \(\frac{24}{12}\times\frac{39}{13}\times\frac{35}{14}\).`,
                    R`\(\frac{24}{12}=2\), \(\frac{39}{13}=3\), \(\frac{35}{14}=\frac{5}{2}\).`,
                    R`\(2\times3\times\frac{5}{2}=15\).`,
                ],
                answer: '15',
            },
            {
                title: 'Pairs in a long sum',
                q: R`Compute \(150-147+144-141+\cdots+6-3\).`,
                steps: [
                    R`Count: from 150 down to 3 in steps of 3 there are \((150-3)\div3+1=50\) numbers.`,
                    R`Pair them: \((150-147)+(144-141)+\cdots+(6-3)\). There are 25 pairs, each equal to 3.`,
                    R`\(25\times3=75\).`,
                ],
                answer: '75',
            },
            {
                title: 'Groups of four',
                q: R`Compute \(100+99-98-97+96+95-94-93+\cdots+4+3-2-1\).`,
                steps: [
                    R`Group four at a time: \((100+99-98-97)+(96+95-94-93)+\cdots+(4+3-2-1)\).`,
                    R`Each group is \(n+(n-1)-(n-2)-(n-3)=4\).`,
                    R`There are \(100\div4=25\) groups: \(25\times4=100\).`,
                ],
                answer: '100',
            },
            {
                title: 'A hidden common factor',
                q: R`Compute \(43\times62+129\times46\).`,
                steps: [
                    R`\(129=43\times3\), so \(129\times46=43\times3\times46=43\times138\).`,
                    R`Now both products contain 43: \(43\times(62+138)=43\times200\).`,
                    R`\(43\times200=8600\).`,
                ],
                answer: '8600',
            },
        ],

        practice: [
            {
                id: 'common-factor', name: 'Pull out the common factor', level: 1,
                gen(rng) {
                    const k = rng.int(3, 99), target = rng.pick([20, 30, 50, 100, 100, 200, 1000]), minus = rng.bool(0.3);
                    let a, b;
                    if (minus) { b = rng.int(3, 89); a = b + rng.pick([10, 20, 100]); }
                    else { a = rng.int(Math.max(2, Math.floor(target * 0.15)), Math.floor(target * 0.85)); b = target - a; }
                    if (a === b || a === k || b === k) return this.gen(rng);
                    const s = minus ? a - b : a + b, ans = s * k;
                    return mk(R`Compute \(${prod(a, k, rng.bool())}${minus ? '-' : '+'}${prod(b, k, rng.bool())}\).`, CA.num(ans),
                        R`Both products contain ${k}: \((${a}${minus ? '-' : '+'}${b})\times${k}=${s}\times${k}=${ans}\).`,
                        { type: 'eval', v: minus ? a * k - b * k : a * k + b * k });
                },
            },
            {
                id: 'cancel-simple', name: 'Cancel before multiplying', level: 1,
                gen(rng) {
                    const c = rng.int(3, 19), d = rng.int(3, 19), x = rng.int(2, 6), y = rng.int(2, 6);
                    if (c === d) return this.gen(rng);
                    const top = rng.bool() ? [c * x, d * y] : [d * y, c * x], bot = rng.bool() ? [c, d] : [d, c];
                    return mk(R`Compute \(\dfrac{${top[0]}\times${top[1]}}{${bot[0]}\times${bot[1]}}\) without multiplying out.`, CA.num(x * y),
                        R`\(\frac{${c * x}}{${c}}\times\frac{${d * y}}{${d}}=${x}\times${y}=${x * y}\).`,
                        { type: 'eval', v: top[0] * top[1] / (bot[0] * bot[1]) });
                },
            },
            {
                id: 'pair-differences', name: 'Brackets that are all the same', level: 1,
                gen(rng) {
                    const d = rng.int(1, 5), c = rng.int(3, 7), gap = d + rng.int(1, 6), start = rng.int(c * gap + d + 1, c * gap + 60);
                    const pairs = Array.from({ length: c }, (_, i) => [start - i * gap, start - i * gap - d]);
                    if (pairs[c - 1][1] < 0) return this.gen(rng);
                    const txt = pairs.map(([p, q]) => `(${p}-${q})`).join('+');
                    return mk(R`Compute \(${txt}\).`, CA.num(c * d),
                        R`Every bracket equals ${d}, and there are ${c} brackets: \(${c}\times${d}=${c * d}\).`,
                        { type: 'eval', v: sum(pairs.map(([p, q]) => p - q)) });
                },
            },
            {
                id: 'near-round', name: 'Near a round number', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let a, b, sol;
                    if (kind === 0) { a = 99; b = rng.int(12, 89); sol = R`\((100-1)\times${b}=${100 * b}-${b}=${a * b}\).`; }
                    else if (kind === 1) { a = 101; b = rng.int(12, 99); sol = R`\((100+1)\times${b}=${100 * b}+${b}=${a * b}\).`; }
                    else if (kind === 2) { a = 999; b = rng.int(3, 49); sol = R`\((1000-1)\times${b}=${1000 * b}-${b}=${a * b}\).`; }
                    else if (kind === 3) { a = 25; b = 4 * rng.int(3, 39); sol = R`\(25\times${b}=25\times4\times${b / 4}=100\times${b / 4}=${a * b}\).`; }
                    else if (kind === 4) { a = 125; b = 8 * rng.int(2, 19); sol = R`\(125\times${b}=125\times8\times${b / 8}=1000\times${b / 8}=${a * b}\).`; }
                    else { a = 98; b = rng.int(12, 60); sol = R`\((100-2)\times${b}=${100 * b}-${2 * b}=${a * b}\).`; }
                    const flip = rng.bool();
                    return mk(R`Compute \(${flip ? prod(b, a) : prod(a, b)}\) in your head.`, CA.num(a * b), sol, { type: 'eval', v: a * b });
                },
            },
            {
                id: 'four-term', name: 'Four products, two common factors', level: 2,
                gen(rng) {
                    const pick = () => {
                        const k = rng.int(4, 60), t = rng.pick([20, 30, 40, 50, 60, 100]), a = rng.int(Math.ceil(t * 0.2), Math.floor(t * 0.8));
                        return { k, a, b: t - a, t };
                    };
                    const P = pick(), Q = pick();
                    if (P.k === Q.k || P.a === P.b || Q.a === Q.b) return this.gen(rng);
                    const terms = [prod(P.a, P.k, rng.bool()), prod(P.b, P.k, rng.bool()), prod(Q.a, Q.k, rng.bool()), prod(Q.b, Q.k, rng.bool())];
                    const v = (P.a + P.b) * P.k + (Q.a + Q.b) * Q.k;
                    return mk(R`Compute \(${terms.map(t => `(${t})`).join('+')}\).`, CA.num(v),
                        R`\(${P.k}\times(${P.a}+${P.b})=${P.k}\times${P.t}=${P.k * P.t}\) and \(${Q.k}\times(${Q.a}+${Q.b})=${Q.k}\times${Q.t}=${Q.k * Q.t}\). Total: \(${P.k * P.t}+${Q.k * Q.t}=${v}\).`,
                        { type: 'eval', v: P.a * P.k + P.b * P.k + Q.a * Q.k + Q.b * Q.k });
                },
            },
            {
                id: 'three-products', name: 'Three products, one factor', level: 2,
                gen(rng) {
                    const k = rng.int(11, 99), t = rng.pick([100, 100, 200, 1000]);
                    const c = rng.int(5, 60), a = rng.int(10, t - 10), b = t + c - a;
                    if (b <= 0 || a === b || b === c || a === c) return this.gen(rng);
                    const order = rng.int(0, 1);
                    const txt = order ? R`${prod(k, a, rng.bool())}-${prod(k, c, rng.bool())}+${prod(k, b, rng.bool())}` : R`${prod(k, a, rng.bool())}+${prod(k, b, rng.bool())}-${prod(k, c, rng.bool())}`;
                    return mk(R`Compute \(${txt}\).`, CA.num(k * t),
                        R`All three contain ${k}: \(${k}\times(${a}+${b}-${c})=${k}\times${t}=${k * t}\).`,
                        { type: 'eval', v: k * a + k * b - k * c });
                },
            },
            {
                id: 'cancel-three', name: 'Cancel a fraction of products', level: 2,
                gen(rng) {
                    for (;;) {
                        const ds = rng.sample([3, 4, 5, 6, 7, 9, 11, 12, 13, 14, 15, 17, 19], 3);
                        const xs = ds.map(() => rng.int(1, 4)), us = ds.map(() => rng.pick([1, 1, 1, 1, 2, 3]));
                        if (xs.every(x => x === 1)) continue;
                        const top = ds.map((d, i) => d * xs[i]), bot = ds.map((d, i) => d * us[i]);
                        if (top.some((t, i) => t === bot[i])) continue;
                        const N = top.reduce((a, b) => a * b), D = bot.reduce((a, b) => a * b);
                        const [p, q] = CA.reduce(N, D);
                        if (q > 12) continue;
                        const T = rng.shuffle(top), B = rng.shuffle(bot);
                        return mk(R`Compute \(\dfrac{${T.join(X)}}{${B.join(X)}}\).` + (q > 1 ? ' Write the answer as a common fraction.' : ''), CA.frac(p, q),
                            R`Pair them: \(${top.map((t, i) => `\\frac{${t}}{${bot[i]}}`).join(X)}=${top.map((t, i) => CA.tex.frac(t, bot[i])).join(X)}=${CA.tex.frac(p, q)}\).`,
                            { type: 'eval', v: N / D });
                    }
                },
            },
            {
                id: 'alternating-sum', name: 'Plus, minus, plus, minus…', level: 2,
                gen(rng) {
                    for (;;) {
                        const s = rng.int(1, 5), last = rng.int(1, 3) * s - (rng.bool(0.3) ? s - 1 : 0), t = rng.int(16, 70);
                        if (last <= 0) continue;
                        const first = last + (t - 1) * s, terms = Array.from({ length: t }, (_, i) => first - i * s);
                        const v = sum(terms.map((x, i) => (i % 2 ? -x : x)));
                        const sh = (i) => (i % 2 ? '-' : '+');
                        const txt = R`${terms[0]}-${terms[1]}+${terms[2]}-${terms[3]}+\cdots${sh(t - 2)}${terms[t - 2]}${sh(t - 1)}${terms[t - 1]}`;
                        const pairs = Math.floor(t / 2);
                        return mk(R`Compute \(${txt}\).`, CA.num(v),
                            R`There are \(${s === 1 ? `${first}-${last}+1` : `(${first}-${last})\\div${s}+1`}=${t}\) numbers. Pair them from the left: ${pairs} pairs, each equal to ${s}` + (t % 2 ? R`, plus the last number ${last}: \(${pairs}\times${s}+${last}=${v}\).` : R`: \(${pairs}\times${s}=${v}\).`),
                            { type: 'eval', v, first, last, s, t });
                    }
                },
            },
            {
                id: 'split-factor', name: 'Make 100s and 1000s', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let fs, sol;
                    if (kind === 0) { const a = rng.int(3, 29), b = rng.int(2, 9); fs = rng.shuffle([25, 4 * b, a]); sol = R`\(25\times4=100\): \(100\times${b}\times${a}=${100 * a * b}\).`; }
                    else if (kind === 1) { const a = rng.int(3, 23); fs = rng.shuffle([125, a, 8]); sol = R`\(125\times8=1000\): \(1000\times${a}=${1000 * a}\).`; }
                    else if (kind === 2) { const a = rng.int(2, 9), b = rng.int(2, 9); fs = rng.shuffle([125, 8 * a, 25, 4 * b]); sol = R`\(125\times8=1000\) and \(25\times4=100\): \(1000\times100\times${a}\times${b}=${100000 * a * b}\).`; }
                    else { const a = 2 * rng.int(1, 24) + 1, ev = 2 * rng.pick([2, 4, 8]); fs = rng.shuffle([5, a, ev]); sol = R`\(5\times${ev}=${5 * ev}\): \(${5 * ev}\times${a}=${5 * ev * a}\).`; }
                    const v = fs.reduce((x, y) => x * y);
                    return mk(R`Compute \(${fs.join(X)}\) without long multiplication.`, CA.num(v), sol, { type: 'eval', v });
                },
            },
            {
                id: 'compensation', name: 'Round and fix', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    let terms, sol;
                    if (kind === 0) {
                        const dgt = rng.int(1, 9), c = rng.int(3, 5);
                        terms = Array.from({ length: c }, (_, i) => (dgt + 1) * 10 ** (i + 1) - 1);
                        const rnd = terms.map(t => t + 1);
                        sol = R`Each number is 1 less than a round number: \(${rnd.join('+')}-${c}=${sum(rnd)}-${c}=${sum(terms)}\).`;
                    } else if (kind === 1) {
                        const c = rng.int(3, 4), base = rng.sample([100, 200, 300, 400, 500, 600, 700, 800, 900], c).sort((a, b) => a - b), cut = base.map(() => rng.int(1, 4));
                        terms = base.map((b, i) => b - cut[i]);
                        sol = R`Round up: \(${base.join('+')}=${sum(base)}\), then take away \(${cut.join('+')}=${sum(cut)}\): \(${sum(terms)}\).`;
                    } else {
                        const c = rng.int(3, 5), base = rng.int(2, 9) * 1000, cut = Array.from({ length: c }, () => rng.int(1, 3));
                        const mult = Array.from({ length: c }, (_, i) => i + 1);
                        terms = mult.map((k, i) => base * k / (base / 1000) - cut[i]);
                        sol = R`Round up: \(${terms.map((t, i) => t + cut[i]).join('+')}=${sum(terms) + sum(cut)}\), then take away \(${sum(cut)}\): \(${sum(terms)}\).`;
                    }
                    return mk(R`Compute \(${terms.join('+')}\).`, CA.num(sum(terms)), sol, { type: 'eval', v: sum(terms) });
                },
            },
            {
                id: 'groups-of-four', name: 'Groups of three or four', level: 3,
                gen(rng) {
                    for (;;) {
                        const pat = rng.pick([['+', '+', '-', '-'], ['+', '-', '-', '+'], ['+', '+', '-'], ['+', '-', '+', '-', '+', '-']].slice(0, 3));
                        const L = pat.length, down = rng.bool(), groups = rng.int(8, 30), n = L * groups;
                        const terms = down ? Array.from({ length: n }, (_, i) => n - i) : Array.from({ length: n }, (_, i) => i + 1);
                        const signs = terms.map((_, i) => pat[i % L]);
                        const v = sum(terms.map((t, i) => (signs[i] === '+' ? t : -t)));
                        if (v <= 0) continue;
                        const show = k => terms.slice(k, k + L).map((t, i) => (k + i === 0 ? '' : signs[k + i]) + t).join('');
                        const txt = R`${show(0)}${show(L)}${terms.length > 3 * L ? R`+\cdots` : ''}${show(n - L)}`;
                        const gv = Array.from({ length: groups }, (_, g) => sum(terms.slice(g * L, g * L + L).map((t, i) => (pat[i] === '+' ? t : -t))));
                        const const1 = gv.every(x => x === gv[0]);
                        const sol = const1 ? R`Group ${L} terms at a time: every group equals ${gv[0]}, and there are \(${n}\div${L}=${groups}\) groups: \(${groups}\times${gv[0]}=${v}\).`
                            : R`Group ${L} terms at a time. The groups are \(${gv.slice(0, 3).join(', ')},\ldots,${gv[groups - 1]}\): a list going ${gv[1] > gv[0] ? 'up' : 'down'} by ${Math.abs(gv[1] - gv[0])}. There are ${groups} groups, so the total is \(${groups}\times(${gv[0]}+${gv[groups - 1]})\div2=${v}\).`;
                        if (!const1 && gv.some((x, i) => i && x - gv[i - 1] !== gv[1] - gv[0])) continue;
                        return mk(R`Compute \(${txt}\).`, CA.num(v), sol, { type: 'eval', v, pat: pat.join(''), down, n });
                    }
                },
            },
            {
                id: 'factor-rewrite', name: 'A hidden common factor', level: 3,
                gen(rng) {
                    const a = rng.int(13, 49), k = rng.int(2, 5), t = rng.pick([100, 100, 200, 1000]);
                    const c = rng.int(5, Math.floor((t - 10) / k)), b = t - k * c;
                    if (b <= 0 || b === c) return this.gen(rng);
                    const minus = rng.bool(0.25);
                    let txt, val, sol;
                    if (!minus) {
                        txt = R`${prod(a, b, rng.bool())}+${prod(a * k, c, rng.bool())}`; val = a * t;
                        sol = R`\(${a * k}=${a}\times${k}\), so \(${a * k}\times${c}=${a}\times${k * c}\). Then \(${a}\times(${b}+${k * c})=${a}\times${t}=${val}\).`;
                    } else {
                        const b2 = t + k * c;
                        txt = R`${prod(a, b2, rng.bool())}-${prod(a * k, c, rng.bool())}`; val = a * t;
                        sol = R`\(${a * k}\times${c}=${a}\times${k * c}\). Then \(${a}\times(${b2}-${k * c})=${a}\times${t}=${val}\).`;
                    }
                    return mk(R`Compute \(${txt}\).`, CA.num(val), sol, { type: 'eval', v: val });
                },
            },
            {
                id: 'ratio-of-sums', name: 'A fraction of sums that cancels', level: 3,
                gen(rng) {
                    for (;;) {
                        const p = rng.sample([1, 2, 3, 4, 5, 6, 7], 3).sort((x, y) => x - y), q = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10], 3).sort((x, y) => x - y);
                        const [nn, dd] = CA.reduce(p[0] * p[1] * p[2], q[0] * q[1] * q[2]);
                        if (dd === 1 || nn === dd) continue;
                        const c = rng.int(3, 4), ks = Array.from({ length: c }, (_, i) => i + 1);
                        const tt = ks.map(k => p.map(x => x * k).join(X)), bb = ks.map(k => q.map(x => x * k).join(X));
                        const N = sum(ks.map(k => k ** 3 * p[0] * p[1] * p[2])), D = sum(ks.map(k => k ** 3 * q[0] * q[1] * q[2]));
                        return mk(R`Compute \(\dfrac{${tt.join('+')}}{${bb.join('+')}}\). Write the answer as a common fraction.`, CA.frac(N, D),
                            R`Every number in the second term is 2 times the matching number in the first term, so the product is \(2\times2\times2=8\) times as big; the third term is \(3\times3\times3=27\) times as big${c > 3 ? R`, the fourth 64 times` : ''}. The same happens on the bottom, so the fraction is \(\frac{${p.join(X)}\times(1+8${c > 2 ? '+27' : ''}${c > 3 ? '+64' : ''})}{${q.join(X)}\times(1+8${c > 2 ? '+27' : ''}${c > 3 ? '+64' : ''})}=\frac{${p[0] * p[1] * p[2]}}{${q[0] * q[1] * q[2]}}=${CA.tex.frac(N, D)}\).`,
                            { type: 'eval', v: N / D });
                    }
                },
            },
            {
                id: 'even-minus-odd', name: 'Evens minus odds', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const a = rng.int(1, 30), b = rng.int(a + 20, a + 300);
                        const E = [2 * a, 2 * b], O = [2 * a - 1, 2 * b - 1], cnt = b - a + 1;
                        return mk(R`Compute \((${E[0]}+${E[0] + 2}+${E[0] + 4}+\cdots+${E[1]})-(${O[0]}+${O[0] + 2}+${O[0] + 4}+\cdots+${O[1]})\).`, CA.num(cnt),
                            R`Both lists have \((${E[1]}-${E[0]})\div2+1=${cnt}\) numbers. Pair them: \((${E[0]}-${O[0]})+(${E[0] + 2}-${O[0] + 2})+\cdots\) gives ${cnt} ones: ${cnt}.`,
                            { type: 'eval', v: cnt, E, O });
                    }
                    if (kind === 1) {
                        const n = rng.int(20, 300);
                        return mk(R`What is the sum of all the odd numbers from 1 to ${2 * n + 1}, minus the sum of all the even numbers from 2 to ${2 * n}?`, CA.num(n + 1),
                            R`Write it as \(1+(3-2)+(5-4)+\cdots+(${2 * n + 1}-${2 * n})\). There are ${n} brackets, each 1, plus the first 1: \(${n}+1=${n + 1}\).`,
                            { type: 'eval', v: n + 1, E: [2, 2 * n], O: [1, 2 * n + 1] });
                    }
                    const dg = rng.pick([2, 3, 4]), lo = 10 ** (dg - 1), hi = 10 ** dg - 1, cnt = (hi - lo + 1) / 2, oddFirst = rng.bool();
                    return mk(`What is the sum of all ${dg}-digit ${oddFirst ? 'odd' : 'even'} numbers minus the sum of all ${dg}-digit ${oddFirst ? 'even' : 'odd'} numbers?` + (oddFirst ? '' : ' (The answer may be negative.)'),
                        CA.num(oddFirst ? cnt : -cnt),
                        R`Pair \(${lo + 1}\) with \(${lo}\), \(${lo + 3}\) with \(${lo + 2}\), …, \(${hi}\) with \(${hi - 1}\): ${cnt} pairs, and each odd number is 1 more than its even partner. ${oddFirst ? R`Answer: ${cnt}.` : R`Evens minus odds: \(-${cnt}\).`}`,
                        { type: 'eval', v: oddFirst ? cnt : -cnt, E: [lo, hi - 1], O: [lo + 1, hi], oddFirst });
                },
            },
        ],

        assignment: [
            ['common-factor', 4], ['cancel-simple', 4], ['pair-differences', 3], ['near-round', 4],
            ['four-term', 4], ['three-products', 4], ['cancel-three', 4], ['alternating-sum', 4], ['split-factor', 4], ['compensation', 3],
            ['groups-of-four', 3], ['factor-rewrite', 3], ['ratio-of-sums', 3], ['even-minus-odd', 3],
        ],
    }));
})();
