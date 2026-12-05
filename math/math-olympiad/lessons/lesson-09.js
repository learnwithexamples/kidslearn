/* Math Olympiad — Session 9: Divisibility Rules & Missing Digits */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT } = F.colors;

    // ── Helpers ──────────────────────────────────────────────────────────
    const sum = a => a.reduce((x, y) => x + y, 0);
    const com = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');        // 1234567 → 1,234,567
    const digitsOf = n => String(n).split('').map(Number);
    const dsum = n => sum(digitsOf(n));
    /** Alternating sum from the ones digit: ones − tens + hundreds − … */
    const altSum = n => sum(digitsOf(n).reverse().map((d, i) => (i % 2 ? -d : d)));
    const mod = (a, b) => ((a % b) + b) % b;
    /** A template like [5,2,'A',7]: the number with the letters filled in. */
    const fill = (t, v) => Number(t.map(x => (typeof x === 'string' ? v[x] : x)).join(''));
    const show = t => t.join('');
    const randDigits = (rng, k) => Array.from({ length: k }, (_, i) => rng.int(i ? 0 : 1, 9));
    const leadOK = (t, v) => typeof t[0] !== 'string' || v[t[0]] > 0;
    /** Why N leaves remainder N % k, using the divisibility test for k. */
    function whyRem(N, k) {
        const d = String(N).split('').map(Number), r = N % k;
        if (k === 3 || k === 9) { const ds = d.reduce((a, b) => a + b, 0); return `its digit sum is ${ds}, and ${ds} leaves ${ds % k}`; }
        if (k === 11) { const alt = d.slice().reverse().reduce((a, b, i) => a + (i % 2 ? -b : b), 0); return `its alternating digit sum (starting from the ones digit) is ${alt < 0 ? '−' + -alt : alt}, which is ${r} more than a multiple of 11`; }
        if (k === 4 || k === 25) return `its last two digits make ${N % 100}, which leaves ${r}`;
        if (k === 8) return `its last three digits make ${N % 1000}, which leaves ${r}`;
        if (k === 5) return `its last digit is ${N % 10}`;
        return `${com(N)} = ${k} × ${com(Math.floor(N / k))} + ${r}`;
    }
    const RULES = {
        2: 'its last digit is even', 3: 'its digit sum is a multiple of 3', 4: 'its last two digits make a multiple of 4',
        5: 'its last digit is 0 or 5', 6: 'it passes the tests for 2 and 3', 8: 'its last three digits make a multiple of 8',
        9: 'its digit sum is a multiple of 9', 10: 'its last digit is 0', 11: 'its alternating digit sum is a multiple of 11',
        12: 'it passes the tests for 3 and 4', 15: 'it passes the tests for 3 and 5', 18: 'it passes the tests for 2 and 9',
        20: 'it passes the tests for 4 and 5', 24: 'it passes the tests for 3 and 8', 36: 'it passes the tests for 4 and 9',
        44: 'it passes the tests for 4 and 11', 45: 'it passes the tests for 5 and 9', 55: 'it passes the tests for 5 and 11',
        66: 'it passes the tests for 2, 3 and 11', 72: 'it passes the tests for 8 and 9', 88: 'it passes the tests for 8 and 11',
        99: 'it passes the tests for 9 and 11', 33: 'it passes the tests for 3 and 11',
    };
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figure: the alternating-sum test for 11 ──────────────────────────
    function elevenFig(n) {
        const ds = digitsOf(n), w = 30, x0 = 10;
        let b = '';
        ds.forEach((d, i) => {
            const fromRight = ds.length - 1 - i, plus = fromRight % 2 === 0;
            b += F.rect(x0 + i * w, 10, w - 4, 28, { fill: plus ? FILL : SHADE });
            b += F.text(x0 + i * w + (w - 4) / 2, 30, String(d), { anchor: 'middle', bold: true });
            b += F.text(x0 + i * w + (w - 4) / 2, 56, plus ? '+' : '−', { anchor: 'middle', fill: ACCENT, bold: true });
        });
        return F.svg(x0 * 2 + ds.length * w, 64, b, { label: 'test for 11' });
    }

    const RULE_TABLE = R`
        <table>
            <tr><th>Divisible by</th><th>Test</th><th>Example</th></tr>
            <tr><td>2</td><td>last digit is even (0, 2, 4, 6, 8)</td><td>3,57<strong>4</strong></td></tr>
            <tr><td>5</td><td>last digit is 0 or 5</td><td>8,21<strong>5</strong></td></tr>
            <tr><td>10</td><td>last digit is 0</td><td>4,23<strong>0</strong></td></tr>
            <tr><td>4</td><td>the number made by the last <strong>two</strong> digits is a multiple of 4</td><td>7,3<strong>16</strong>: 16 = 4 × 4</td></tr>
            <tr><td>8</td><td>the number made by the last <strong>three</strong> digits is a multiple of 8</td><td>5,<strong>136</strong>: 136 = 8 × 17</td></tr>
            <tr><td>3</td><td>the digit sum is a multiple of 3</td><td>2,451: 2+4+5+1 = 12</td></tr>
            <tr><td>9</td><td>the digit sum is a multiple of 9</td><td>7,983: 7+9+8+3 = 27</td></tr>
            <tr><td>11</td><td>the alternating digit sum is a multiple of 11 (0 counts)</td><td>8,173: 3−7+1−8 = −11</td></tr>
        </table>`;

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'lcm-range': (p, t) => /\b200\b/.test(t) && /\b300\b/.test(t) && /\b3\b/.test(t) && /\b5\b/.test(t) && /\b7\b/.test(t),
        'repeated-letter': (p, t) => /2A5A0A2/.test(t),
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
        id: 9,

        tutorial: [
            {
                h: 'Last-digit tests: 2, 5, 10 — and 4 and 8',
                html: R`
                <p>A number is <strong>divisible</strong> by 4 if 4 goes into it with no remainder. You can often tell
                   without dividing at all.</p>
                <p>Every number is "some tens plus its last digit". Ten is a multiple of 2 and of 5, so only the
                   <strong>last digit</strong> decides divisibility by 2, 5 and 10.</p>
                <p>For 4: 100 is a multiple of 4, so all the hundreds, thousands, … don't matter — only the
                   <strong>last two digits</strong> do. For 8: 1000 is a multiple of 8, so look at the <strong>last three
                   digits</strong>.</p>
                <div class="ca-key"><strong>Key idea.</strong> 31,5<strong>76</strong> is divisible by 4 because 76 is
                   (\(76=4\times19\)). 92,<strong>648</strong> is divisible by 8 because 648 is (\(648=8\times81\)).</div>
                <div class="ca-warn"><strong>Common mistake:</strong> "the last digit is even, so it's divisible by 4". No:
                   26 ends in 6 but is not a multiple of 4. Always look at the last <em>two</em> digits.</div>`,
            },
            {
                h: 'Digit-sum tests: 3 and 9',
                html: R`
                <p>\(10=9+1\), \(100=99+1\), \(1000=999+1\). So 4,725 is
                   \(4\times(999+1)+7\times(99+1)+2\times(9+1)+5\), which is a multiple of 9 <em>plus</em> \(4+7+2+5\).</p>
                <div class="ca-key"><strong>Key idea.</strong> A number and its digit sum leave the <strong>same remainder</strong>
                   when divided by 9 (and by 3). So a number is divisible by 9 exactly when its digit sum is, and divisible
                   by 3 exactly when its digit sum is.</div>
                <p>4,725: \(4+7+2+5=18\), a multiple of 9 — so 4,725 is divisible by 9 (and by 3).
                   5,381: \(5+3+8+1=17\), and \(17\div9\) leaves 8, so 5,381 leaves remainder 8 when divided by 9.</p>
                <div class="ca-tip"><strong>Cast out nines.</strong> While adding the digits you can drop any 9s or groups
                   that make 9: in 9,452,718 cross out 9, then 4+5, 2+7, 1+8 — nothing is left, so the remainder is 0.</div>`,
            },
            {
                h: 'The test for 11',
                html: R`
                <p>Start at the ones digit and go left, <strong>adding and subtracting</strong> the digits in turn.</p>
                ${F.row(F.cap(elevenFig(82918), '8 2 9 1 8: 8 − 1 + 9 − 2 + 8 = 22'))}
                <div class="ca-key"><strong>Key idea.</strong> A number is divisible by 11 exactly when its alternating digit
                   sum is a multiple of 11 — and 0, −11, 22 all count. 82,918 gives 22, so it is divisible by 11
                   (\(82918=11\times7538\)).</div>
                <p>Why? \(10=11-1\), \(100=99+1\), \(1000=1001-1\), \(10000=9999+1\): the place values are alternately
                   "a multiple of 11 minus 1" and "a multiple of 11 plus 1".</p>
                <div class="ca-tip">Another way to say it: (sum of digits in odd places) − (sum of digits in even places)
                   must be 0 or a multiple of 11.</div>`,
            },
            {
                h: 'Combined tests: 6, 12, 15, 18, 36, 45, 72, 99',
                html: R`
                ${RULE_TABLE}
                <p>For a bigger divisor, split it into two numbers that share <strong>no common factor</strong> and use both
                   tests:</p>
                <ul>
                    <li>6 = 2 × 3, 12 = 3 × 4, 15 = 3 × 5, 18 = 2 × 9</li>
                    <li>36 = 4 × 9, 45 = 5 × 9, 72 = 8 × 9, 99 = 9 × 11</li>
                </ul>
                <div class="ca-warn"><strong>Trap:</strong> 24 is <em>not</em> "4 and 6" — 12 passes both tests but is not a
                   multiple of 24. The two parts must share no factor: 24 = 3 × 8.</div>`,
            },
            {
                h: 'Missing digits',
                html: R`
                <p>"The number 5A2A6 is divisible by 9. What is the digit A?" Each test turns into a small equation.</p>
                <ul>
                    <li>Digit sum: \(5+A+2+A+6=13+2A\) must be 18, 27, … (it is at most \(13+18=31\)).</li>
                    <li>\(13+2A=27\) gives \(A=7\). (\(13+2A=18\) gives no whole digit.) Check: 57,276 = 9 × 6,364. ✓</li>
                </ul>
                <div class="ca-key"><strong>Strategy.</strong> Use the <em>easiest</em> test first to narrow the choices — usually
                   the last-digit test — then use the digit-sum or 11 test on what is left. When two digits are missing,
                   find the last digit first.</div>
                <p><strong>Example:</strong> 3A7B is divisible by 45. Test for 5: B is 0 or 5. Test for 9: \(3+A+7+B\) is
                   a multiple of 9. B = 0 → \(A=8\); B = 5 → \(A=3\). Two numbers: 3,870 and 3,375.</p>
                <div class="ca-warn">Read what is asked: "the digit A", "the largest such number", "how many digits work" and
                   "the sum of all possible A" are different questions. And don't forget A can be 0 (unless it is the first digit).</div>`,
            },
            {
                h: 'Divisible by several numbers at once',
                html: R`
                <p>"What number between 400 and 500 is divisible by 4, by 5 and by 7?" A number divisible by all three
                   must be a multiple of their <strong>least common multiple</strong>. Here 4, 5, 7 share no factors, so the LCM is \(4\times5\times7=140\). Multiples: 140, 280, <strong>420</strong>, 560 — the answer is 420.</p>
                <div class="ca-warn">For 4, 6 and 9 the LCM is <em>not</em> \(4\times6\times9=216\) but 36: \(4=2\times2\),
                   \(6=2\times3\), \(9=3\times3\), so you need just \(2\times2\times3\times3\).</div>
                <div class="ca-tip"><strong>Remainders.</strong> The smallest number to <em>add</em> to 5,381 to make it
                   divisible by 9: its remainder is 8, so add \(9-8=1\). The smallest number to <em>subtract</em>: the
                   remainder itself, 8.</div>`,
            },
        ],

        summary: [
            { topic: 'Last digits', points: ['2, 5, 10: the last digit.', '4: the last two digits.', '8: the last three digits.'] },
            { topic: 'Digit sums', points: ['3 and 9: the digit sum (same remainder as the number).', '11: alternating sum from the right; 0 counts.'] },
            { topic: 'Combined and missing digits', points: [
                'Split the divisor into parts with no common factor: 36 = 4 × 9, 72 = 8 × 9, 99 = 9 × 11.',
                'Missing digits: the last-digit test first, then the digit sum or the 11 test.',
                'Divisible by several numbers: use their LCM.',
            ] },
        ],

        examples: [
            {
                title: 'A remainder without dividing',
                q: 'What is the remainder when 4,738,256 is divided by 9?',
                steps: [
                    R`Digit sum: \(4+7+3+8+2+5+6=35\).`,
                    R`\(35=3\times9+8\), so the remainder is 8 (the number and its digit sum leave the same remainder).`,
                ],
                answer: '8',
            },
            {
                title: 'One missing digit, test for 11',
                q: 'The number 6A893 is divisible by 11. What is the digit A?',
                fig: F.row(elevenFig(60893)),
                steps: [
                    R`Alternating sum from the right: \(3-9+8-A+6=8-A\).`,
                    R`\(8-A\) must be 0 or a multiple of 11; for a digit A only \(8-A=0\) works, so \(A=8\).`,
                    R`Check: \(68893=11\times6263\). ✓`,
                ],
                answer: 'A = 8',
            },
            {
                title: 'Two tests together',
                q: 'The number 52A4 is divisible by 12. What is the sum of all possible values of the digit A?',
                steps: [
                    R`12 = 3 × 4. Test for 4: the last two digits A4 must be a multiple of 4: 04, 24, 44, 64, 84 — A is 0, 2, 4, 6 or 8.`,
                    R`Test for 3: \(5+2+A+4=11+A\) must be a multiple of 3, so A is 1, 4 or 7.`,
                    R`Both tests: \(A=4\) only. Sum of all possible values: 4. (5,244 = 12 × 437 ✓)`,
                ],
                answer: '4',
            },
            {
                title: 'A repeated digit and 99',
                q: 'The number 1A4A9A4 is divisible by 99. Each A is the same digit. What is A?',
                steps: [
                    R`99 = 9 × 11, so the number must pass both tests.`,
                    R`Test for 9: \(1+4+9+4+3A=18+3A\) is a multiple of 9 when \(3A\) is 0, 9, 18 or 27: A is 0, 3, 6 or 9.`,
                    R`Test for 11, from the ones digit: \(4-A+9-A+4-A+1=18-3A\). This is 0 or a multiple of 11 only for \(A=6\) (it gives 0).`,
                    R`A = 6 passes both. Check: \(1646964=99\times16636\). ✓`,
                ],
                answer: 'A = 6',
            },
            {
                title: 'Divisible by three numbers',
                q: 'What is the smallest four-digit number divisible by 4, 6 and 15?',
                steps: [
                    R`\(4=2\times2\), \(6=2\times3\), \(15=3\times5\). LCM \(=2\times2\times3\times5=60\).`,
                    R`\(1000\div60=16\) remainder 40, so the multiples near 1000 are \(16\times60=960\) and \(17\times60=1020\).`,
                    R`The smallest four-digit one is 1,020.`,
                ],
                answer: '1,020',
            },
            {
                title: 'Two missing digits',
                q: 'The five-digit number 7A36B is divisible by 72. What is the largest such number?',
                steps: [
                    R`72 = 8 × 9. Test for 8: the last three digits 36B must be a multiple of 8: 360 = 8 × 45 and 368 = 8 × 46, so B is 0 or 8.`,
                    R`Test for 9: \(7+A+3+6+B=16+A+B\). B = 0: \(A=2\) (sum 18). B = 8: \(24+A\) → \(A=3\) (sum 27).`,
                    R`The numbers are 72,360 and 73,368. The largest is 73,368 \(=72\times1019\).`,
                ],
                answer: '73,368',
            },
        ],

        practice: [
            {
                id: 'rem-digit-sum', name: 'Remainder from the digit sum', level: 1,
                gen(rng) {
                    const N = Number(randDigits(rng, rng.int(5, 8)).join('')), k = rng.pick([9, 9, 3]);
                    const s = dsum(N), r = N % k;
                    return mk(`What is the remainder when ${com(N)} is divided by ${k}?`, CA.num(r),
                        R`Digit sum: \(${digitsOf(N).join('+')}=${s}\). \(${s}\) divided by ${k} leaves ${s % k}, so ${com(N)} does too.`,
                        { type: 'rem', N, k });
                },
            },
            {
                id: 'missing-digit-basic', name: 'One missing digit', level: 1,
                gen(rng) {
                    for (;;) {
                        const kind = rng.int(0, 3), len = rng.int(4, 6);
                        const t = randDigits(rng, len);
                        let pos, k, ask;
                        if (kind === 0) { k = 9; pos = rng.int(0, len - 1); ask = 'only'; }
                        else if (kind === 1) { k = 3; pos = rng.int(0, len - 1); ask = rng.pick(['largest', 'smallest']); }
                        else if (kind === 2) { k = 4; pos = len - 2; ask = rng.pick(['largest', 'smallest', 'count']); }
                        else { k = 8; pos = len - rng.int(2, 3); ask = rng.pick(['largest', 'smallest', 'count']); }
                        t[pos] = 'A';
                        const ok = []; for (let a = 0; a <= 9; a++) if (leadOK(t, { A: a }) && fill(t, { A: a }) % k === 0) ok.push(a);
                        if (!ok.length || (ask === 'only' && ok.length !== 1) || (ask === 'count' && ok.length < 2)) continue;
                        const ans = ask === 'largest' ? Math.max(...ok) : ask === 'smallest' ? Math.min(...ok) : ask === 'count' ? ok.length : ok[0];
                        const qq = ask === 'only' ? 'What is the digit A?' : ask === 'count' ? 'How many different digits could A be?' : `What is the ${ask} digit A could be?`;
                        return mk(`The number ${show(t)} is divisible by ${k}. ${qq}`, CA.num(ans),
                            `A number is divisible by ${k} when ${RULES[k]}. Trying the digits 0–9, A can be ${ok.join(', ')}` + (ask === 'only' ? '.' : `, so the answer is ${ans}.`),
                            { type: 'miss', t, k, ask });
                    }
                },
            },
            {
                id: 'add-to-divide', name: 'Make it divisible', level: 1,
                gen(rng) {
                    for (;;) {
                        const N = Number(randDigits(rng, rng.int(4, 6)).join('')), k = rng.pick([3, 4, 5, 6, 8, 9, 11, 25]), sub = rng.bool(0.4);
                        const r = N % k, ans = sub ? r : (k - r) % k;
                        if (!ans) continue;
                        return mk(`What is the smallest positive whole number you can ${sub ? 'subtract from' : 'add to'} ${com(N)} to get a multiple of ${k}?`, CA.num(ans),
                            `${com(N)} leaves remainder ${r} when divided by ${k}: ${whyRem(N, k)}. ` + (sub ? `Subtract the remainder: ${r}.` : `Add ${k} − ${r} = ${ans}.`),
                            { type: 'add', N, k, sub });
                    }
                },
            },
            {
                id: 'missing-digit-11', name: 'Missing digit: the test for 11', level: 2,
                gen(rng) {
                    for (;;) {
                        const len = rng.int(4, 7), t = randDigits(rng, len), pos = rng.int(0, len - 1);
                        t[pos] = 'A';
                        const ok = []; for (let a = 0; a <= 9; a++) if (leadOK(t, { A: a }) && fill(t, { A: a }) % 11 === 0) ok.push(a);
                        if (ok.length !== 1) continue;
                        const n = fill(t, { A: ok[0] });
                        const rev = t.slice().reverse();
                        const expr = rev.map((d, i) => (i ? (i % 2 ? '-' : '+') : '') + d).join('');
                        return mk(`The number ${show(t)} is divisible by 11. What is the digit A?`, CA.num(ok[0]),
                            R`Alternating sum from the ones digit: \(${expr}\). With \(A=${ok[0]}\) it is ${altSum(n)}, a multiple of 11 (no other digit works). ${com(n)} \(=11\times${n / 11}\).`,
                            { type: 'miss', t, k: 11, ask: 'only' });
                    }
                },
            },
            {
                id: 'missing-digit-combo', name: 'Missing digit: two tests', level: 2,
                gen(rng) {
                    for (;;) {
                        const k = rng.pick([6, 12, 15, 18, 36, 45, 24]), len = rng.int(4, 6), t = randDigits(rng, len), pos = rng.int(0, len - 1);
                        t[pos] = 'A';
                        const ok = []; for (let a = 0; a <= 9; a++) if (leadOK(t, { A: a }) && fill(t, { A: a }) % k === 0) ok.push(a);
                        if (!ok.length) continue;
                        const one = ok.length === 1;
                        return mk(`The number ${show(t)} is divisible by ${k}. ${one ? 'What is the digit A?' : 'What is the sum of all possible values of the digit A?'}`, CA.num(sum(ok)),
                            `Divisible by ${k} means ${RULES[k]}. Checking the digits, only A = ${ok.join(', ')} pass${ok.length > 1 ? '' : 'es'} both` + (one ? '.' : `, and ${ok.join(' + ')} = ${sum(ok)}.`),
                            { type: 'miss', t, k, ask: 'sum' });
                    }
                },
            },
            {
                id: 'lcm-range', name: 'Divisible by several numbers', level: 2,
                gen(rng) {
                    for (;;) {
                        const set = rng.pick([[3, 7, 10], [4, 6, 9], [2, 7, 9], [6, 8, 10], [4, 5, 6], [3, 8, 11], [5, 6, 7], [4, 9, 10], [6, 10, 15], [3, 4, 13], [2, 9, 11], [8, 12, 18]]);
                        const L = set.reduce(CA.lcm), kind = rng.int(0, 2);
                        if (kind === 0) {
                            const span = rng.pick([100, 100, 1000]), h = rng.int(1, span === 100 ? 9 : 5), lo = h * span, hi = lo + span;
                            const ms = []; for (let x = lo + 1; x < hi; x++) if (x % L === 0) ms.push(x);
                            if (ms.length !== 1) continue;
                            return mk(`What number between ${com(lo)} and ${com(hi)} is divisible by ${set[0]}, by ${set[1]} and by ${set[2]}?`, CA.num(ms[0]),
                                R`The number must be a multiple of the LCM of ${set.join(', ')}, which is ${L}. The only multiple of ${L} between ${com(lo)} and ${com(hi)} is \(${ms[0] / L}\times${L}=${ms[0]}\).`,
                                { type: 'lcm', set, kind, lo, hi });
                        }
                        const dg = rng.pick([3, 4]), lo = 10 ** (dg - 1), hi = 10 ** dg - 1, big = kind === 1;
                        const ans = big ? Math.floor(hi / L) * L : Math.ceil(lo / L) * L;
                        return mk(`What is the ${big ? 'largest' : 'smallest'} ${dg === 3 ? 'three' : 'four'}-digit number that is divisible by ${set[0]}, ${set[1]} and ${set[2]}?`, CA.num(ans),
                            R`It must be a multiple of the LCM, ${L}. ${big ? R`\(${com(hi)}\div${L}\) is ${Math.floor(hi / L)} remainder ${hi % L}` : R`\(${com(lo)}\div${L}\) is ${Math.floor(lo / L)} remainder ${lo % L}`}, so the answer is \(${ans / L}\times${L}=${ans}\).`,
                            { type: 'lcm', set, kind, dg });
                    }
                },
            },
            {
                id: 'how-many-divide', name: 'Which tests does it pass?', level: 2,
                gen(rng) {
                    const base = rng.pick([12, 18, 24, 36, 40, 44, 45, 66, 72, 88, 99, 120, 132, 180, 198, 264, 360]);
                    const N = base * rng.int(Math.ceil(1000 / base), Math.floor(99999 / base));
                    const list = [2, 3, 4, 5, 6, 8, 9, 10, 11], yes = list.filter(k => N % k === 0), kind = rng.int(0, 1);
                    if (kind === 0) return mk(`How many of the numbers 2, 3, 4, 5, 6, 8, 9, 10 and 11 divide ${com(N)} exactly?`, CA.num(yes.length),
                        `Use the tests (last digits, digit sum ${dsum(N)}, alternating sum ${altSum(N)}): ${com(N)} is divisible by ${yes.length ? yes.join(', ') : 'none of them'}. That is ${yes.length}.`,
                        { type: 'many', N, kind });
                    const no = list.filter(k => N % k);
                    if (!no.length) return this.gen(rng);
                    return mk(`What is the sum of all the numbers in the list 2, 3, 4, 5, 6, 8, 9, 10, 11 that do <strong>not</strong> divide ${com(N)}?`, CA.num(sum(no)),
                        `Digit sum ${dsum(N)}, alternating sum ${altSum(N)}, last three digits ${String(N).slice(-3)}. ${com(N)} is not divisible by ${no.join(', ')}: sum ${sum(no)}.`,
                        { type: 'many', N, kind });
                },
            },
            {
                id: 'count-two-digits', name: 'How many numbers of this form?', level: 2,
                gen(rng) {
                    for (;;) {
                        const k = rng.pick([6, 12, 15, 18, 20, 36, 45, 4, 9]), len = rng.int(4, 5), t = randDigits(rng, len);
                        const [p1, p2] = rng.sample([...Array(len).keys()], 2).sort((a, b) => a - b);
                        t[p1] = 'A'; t[p2] = 'B';
                        const sols = [];
                        for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) if (leadOK(t, { A: a, B: b }) && fill(t, { A: a, B: b }) % k === 0) sols.push(fill(t, { A: a, B: b }));
                        if (sols.length < 2 || sols.length > 22) continue;
                        return mk(`A and B are digits (they may be equal). How many numbers of the form ${show(t)} are divisible by ${k}?`, CA.num(sols.length),
                            `Divisible by ${k} means ${RULES[k] || 'the test for ' + k}. Go through the possible ${p2 === len - 1 ? 'last digits B' : 'digits'} first, then find the other digit: the numbers are ${sols.slice(0, 4).map(com).join(', ')}${sols.length > 4 ? ', …' : ''} — ${sols.length} in all.`,
                            { type: 'count', t, k });
                    }
                },
            },
            {
                id: 'reverse-digits', name: 'Reversing the digits', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const two = []; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) two.push([a, b]);
                    if (kind === 0) {
                        const k = rng.int(1, 8), D = 9 * k, list = two.filter(([a, b]) => a - b === k);
                        return mk(`A two-digit number with no zero digit, minus the number with its digits reversed, equals ${D}. How many two-digit numbers have this property?`, CA.num(list.length),
                            R`\((10a+b)-(10b+a)=9(a-b)=${D}\), so \(a-b=${k}\): ${list.map(([a, b]) => `${a}${b}`).join(', ')}. That is ${list.length}.`,
                            { type: 'rev', kind, D });
                    }
                    if (kind === 1) {
                        const s = rng.int(3, 17), S = 11 * s, list = two.filter(([a, b]) => a + b === s);
                        return mk(`A two-digit number with no zero digit, plus the number with its digits reversed, equals ${S}. How many two-digit numbers have this property?`, CA.num(list.length),
                            R`\((10a+b)+(10b+a)=11(a+b)=${S}\), so \(a+b=${s}\): ${list.map(([a, b]) => `${a}${b}`).join(', ')}. That is ${list.length}.`,
                            { type: 'rev', kind, S });
                    }
                    for (;;) {
                        const a = rng.int(2, 9), b = rng.int(1, a - 1);
                        if ((a + b) % 2 && rng.bool(0.5)) continue;
                        return mk(`The digits of a two-digit number add up to ${a + b}. When its digits are reversed, the new number is ${9 * (a - b)} less than the original. What is the original number?`, CA.num(10 * a + b),
                            R`The difference is \(9\times(a-b)\), so \(a-b=${a - b}\). With \(a+b=${a + b}\): \(a=${a}\), \(b=${b}\). The number is ${10 * a + b} (\(${10 * a + b}-${10 * b + a}=${9 * (a - b)}\)).`,
                            { type: 'rev', kind, s: a + b, D: 9 * (a - b) });
                    }
                },
            },
            {
                id: 'repeated-letter', name: 'A repeated missing digit', level: 3,
                gen(rng) {
                    for (;;) {
                        const k = rng.pick([99, 99, 33, 44, 66, 55]), len = rng.int(6, 8), t = randDigits(rng, len);
                        const reps = rng.int(2, 3), pos = rng.sample([...Array(len).keys()], reps);
                        pos.forEach(p => { t[p] = 'A'; });
                        const ok = []; for (let a = 0; a <= 9; a++) if (leadOK(t, { A: a }) && fill(t, { A: a }) % k === 0) ok.push(a);
                        if (ok.length !== 1) continue;
                        const n = fill(t, { A: ok[0] });
                        return mk(`The number ${show(t)} is divisible by ${k}. Each A stands for the same digit. What is A?`, CA.num(ok[0]),
                            `${k} = ${{ 99: '9 × 11', 33: '3 × 11', 44: '4 × 11', 66: '2 × 3 × 11', 55: '5 × 11' }[k]}, so ${RULES[k]}. With A = ${ok[0]}: digit sum ${dsum(n)}, alternating sum ${altSum(n)}${k === 44 ? `, last two digits ${String(n).slice(-2)}` : ''}. No other digit passes every test. (${com(n)} = ${k} × ${com(n / k)})`,
                            { type: 'miss', t, k, ask: 'only' });
                    }
                },
            },
            {
                id: 'two-missing-digits', name: 'Two missing digits', level: 3,
                gen(rng) {
                    for (;;) {
                        const k = rng.pick([36, 45, 72, 88, 99, 55, 44, 24]), len = rng.int(5, 6), t = randDigits(rng, len);
                        const p2 = rng.bool(0.7) ? len - 1 : rng.int(1, len - 1), p1 = rng.int(0, p2 - 1);
                        t[p1] = 'A'; t[p2] = 'B';
                        const sols = [];
                        for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) if (leadOK(t, { A: a, B: b }) && fill(t, { A: a, B: b }) % k === 0) sols.push([a, b, fill(t, { A: a, B: b })]);
                        if (!sols.length || sols.length > 4) continue;
                        const one = sols.length === 1, askSum = one && rng.bool();
                        const ans = askSum ? sols[0][0] + sols[0][1] : Math.max(...sols.map(s => s[2]));
                        const qq = one ? (askSum ? 'What is A + B?' : 'What is the number?') : 'What is the largest such number?';
                        return mk(`A and B are digits, and the number ${show(t)} is divisible by ${k}. ${qq}`, CA.num(ans),
                            `Divisible by ${k} means ${RULES[k]}. The pairs that work: ${sols.map(([a, b, n]) => `A = ${a}, B = ${b} (${com(n)})`).join('; ')}.` + (askSum ? ` A + B = ${ans}.` : one ? '' : ` The largest is ${com(ans)}.`),
                            { type: 'two', t, k, ask: askSum ? 'sum' : 'max' });
                    }
                },
            },
            {
                id: 'largest-distinct', name: 'Largest or smallest with all different digits', level: 3,
                gen(rng) {
                    for (;;) {
                        const k = rng.pick([12, 15, 18, 36, 45, 72, 44, 99, 55, 24, 88]), dg = rng.pick([3, 4, 4, 5]), big = rng.bool(), nz = rng.bool(0.35);
                        const lo = 10 ** (dg - 1), hi = 10 ** dg - 1;
                        const good = x => { const s = String(x); return new Set(s).size === s.length && (!nz || !s.includes('0')); };
                        let ans = null;
                        if (big) { for (let x = Math.floor(hi / k) * k; x >= lo; x -= k) if (good(x)) { ans = x; break; } }
                        else { for (let x = Math.ceil(lo / k) * k; x <= hi; x += k) if (good(x)) { ans = x; break; } }
                        if (ans == null) continue;
                        return mk(`What is the ${big ? 'largest' : 'smallest'} ${['', '', '', 'three', 'four', 'five'][dg]}-digit number that is divisible by ${k} and whose digits are all different${nz ? ', with no digit 0' : ''}?`, CA.num(ans),
                            `Divisible by ${k} means ${RULES[k]}. Start from the ${big ? 'largest' : 'smallest'} ${dg}-digit multiple of ${k} and move ${big ? 'down' : 'up'} by ${k}, skipping numbers with a repeated digit${nz ? ' or a 0' : ''}: the first that works is ${com(ans)} = ${k} × ${ans / k}.`,
                            { type: 'distinct', k, dg, big, nz });
                    }
                },
            },
        ],

        assignment: [
            ['rem-digit-sum', 5], ['missing-digit-basic', 5], ['add-to-divide', 5],
            ['missing-digit-11', 4], ['missing-digit-combo', 4], ['lcm-range', 4], ['how-many-divide', 4], ['count-two-digits', 4], ['reverse-digits', 3],
            ['repeated-letter', 4], ['two-missing-digits', 4], ['largest-distinct', 4],
        ],
    }));
})();
