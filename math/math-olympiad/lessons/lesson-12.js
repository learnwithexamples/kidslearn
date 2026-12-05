/* Math Olympiad — Session 12: Digits & Place Value */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Digit helpers ────────────────────────────────────────────────────
    const digs = n => String(n).split('').map(Number);
    const dsum = n => digs(n).reduce((a, b) => a + b, 0);
    const rev = n => Number(String(n).split('').reverse().join(''));
    const isPal = n => String(n) === String(n).split('').reverse().join('');
    const comma = n => (n >= 10000 ? n.toLocaleString('en-US') : String(n));
    const range = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(i); return o; };
    /** Digits used to write every whole number from 1 to N. */
    const digitsTo = N => { let s = 0; for (let k = 1, p = 1; p <= N; k++, p *= 10) s += k * (Math.min(N, p * 10 - 1) - p + 1); return s; };
    /** "9 + 180 + 3 × 51" style breakdown for pages 1..N. */
    function pageSteps(N) {
        const parts = [], txt = [];
        if (N >= 1) { const c = Math.min(N, 9); parts.push(c); txt.push(`pages 1–${Math.min(N, 9)}: ${c} × 1 = ${c}`); }
        if (N >= 10) { const c = Math.min(N, 99) - 9; parts.push(2 * c); txt.push(`pages 10–${Math.min(N, 99)}: ${c} × 2 = ${2 * c}`); }
        if (N >= 100) { const c = Math.min(N, 999) - 99; parts.push(3 * c); txt.push(`pages 100–${Math.min(N, 999)}: ${c} × 3 = ${3 * c}`); }
        return { txt: txt.join('; '), sum: parts.join(' + ') };
    }
    /** All arrangements of the digit array (as numbers, no leading zero) of length k. */
    function arrangements(ds, k) {
        const out = [];
        const go = (pre, rest) => {
            if (pre.length === k) { if (pre[0] !== 0) out.push(Number(pre.join(''))); return; }
            rest.forEach((d, i) => go([...pre, d], rest.filter((_, j) => j !== i)));
        };
        go([], ds);
        return [...new Set(out)];
    }
    const cards = ds => ds.join(', ');
    const NAMES = ['Maya', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha'];
    const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
    const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten-thousands', 'hundred-thousands', 'millions'];

    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        if (chk && chk.topic) o.topic = chk.topic;     // the sheet builder keeps two of the same story apart
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** A row of digit cards. */
    function cardsFig(ds) {
        const w = 30, g = 8, W = ds.length * (w + g) + g;
        let b = '';
        ds.forEach((d, i) => {
            const x = g + i * (w + g);
            b += F.rect(x, 6, w, 38, { fill: FILL, width: 1.5 }) + F.text(x + w / 2, 32, String(d), { size: 20, bold: true });
        });
        return F.svg(W, 50, b, { label: `digit cards ${ds.join(' ')}` });
    }
    /** Place-value chart of a number. */
    function placeFig(n) {
        const ds = digs(n), k = ds.length, w = Math.min(44, 290 / k), W = k * w + 4;
        const names = ['ones', 'tens', 'hund.', 'thous.', '10 th.', '100 th.', 'mill.'];
        let b = '';
        ds.forEach((d, i) => {
            const x = 2 + i * w;
            b += F.rect(x, 4, w, 22, { fill: SHADE, width: 1 }) + F.text(x + w / 2, 19, names[k - 1 - i], { size: 10 })
                + F.rect(x, 26, w, 30, { fill: '#ffffff', width: 1 }) + F.text(x + w / 2, 47, String(d), { size: 18, bold: true });
        });
        return F.svg(W, 60, b, { label: `place value chart of ${n}` });
    }

    CA.register({
        id: 12,

        tutorial: [
            {
                h: 'Place value: what a digit is worth',
                html: R`
                <p>In our number system each place is worth <strong>10 times</strong> the place to its right. In 47,385 the
                   digit 7 is in the thousands place, so it is worth 7,000.</p>
                ${F.row(placeFig(47385))}
                <p>Writing a number by its places is called <strong>expanded form</strong>:
                   \(47385=4\times10000+7\times1000+3\times100+8\times10+5\).</p>
                <div class="ca-key"><strong>Two-digit numbers in algebra.</strong> A two-digit number with tens digit \(a\)
                   and units digit \(b\) is \(10a+b\) — not \(a+b\), and not \(ab\). Reversing the digits gives \(10b+a\).
                   <ul>
                       <li>Difference: \((10b+a)-(10a+b)=9(b-a)\). Reversing a 2-digit number changes it by a multiple of 9.</li>
                       <li>Sum: \((10a+b)+(10b+a)=11(a+b)\). A number plus its reversal is a multiple of 11.</li>
                   </ul></div>
                <div class="ca-warn"><strong>Regrouping.</strong> "3 thousands, 14 hundreds, 5 tens and 12 ones" is
                   \(3000+1400+50+12=4462\), not 314512. Change each part to a number first, then add.</div>`,
            },
            {
                h: 'Digit sums: count in an organized list',
                html: R`
                <p>The digits of 789 add up to 24. <strong>How many 3-digit numbers have digit sum 24?</strong> Guessing
                   misses some. Instead, fix the hundreds digit and count what the other two digits can be:</p>
                <table>
                    <tr><th>Hundreds digit</th><th>Tens + units must be</th><th>Numbers</th><th>Count</th></tr>
                    <tr><td>9</td><td>15</td><td>969, 978, 987, 996</td><td>4</td></tr>
                    <tr><td>8</td><td>16</td><td>879, 888, 897</td><td>3</td></tr>
                    <tr><td>7</td><td>17</td><td>789, 798</td><td>2</td></tr>
                    <tr><td>6</td><td>18</td><td>699</td><td>1</td></tr>
                </table>
                <p>A hundreds digit of 5 or less is too small (two digits add to at most 18). Total: \(4+3+2+1=10\).</p>
                <div class="ca-tip"><strong>How many pairs of digits add to \(s\)?</strong> For \(s\) from 0 to 9 there are
                   \(s+1\) pairs (0 + s, 1 + (s−1), …). For \(s\) from 10 to 18 there are \(19-s\). The <em>units and tens</em>
                   may be 0; the <em>leading</em> digit may not.</div>`,
            },
            {
                h: 'How many digits to number the pages?',
                html: R`
                <p>Group the pages by how many digits their numbers have:</p>
                <table>
                    <tr><th>Pages</th><th>How many pages</th><th>Digits each</th><th>Digits used</th></tr>
                    <tr><td>1–9</td><td>9</td><td>1</td><td>9</td></tr>
                    <tr><td>10–99</td><td>90</td><td>2</td><td>180</td></tr>
                    <tr><td>100–999</td><td>900</td><td>3</td><td>2700</td></tr>
                </table>
                <p><strong>A book has 150 pages.</strong> Pages 1–9 use 9 digits, pages 10–99 use 180, and pages 100–150 are
                   \(150-99=51\) pages using \(51\times3=153\). Total: \(9+180+153=342\) digits.</p>
                <div class="ca-warn"><strong>Counting from 10 to 99.</strong> That is \(99-10+1=90\) numbers, not 89. To count
                   the whole numbers from \(a\) to \(b\), use \(b-a+1\).</div>
                <p><strong>Backwards:</strong> a book used 1,002 digits. The first 99 pages used \(9+180=189\). That leaves
                   \(1002-189=813\) digits for 3-digit pages: \(813\div3=271\) pages. So the book has \(99+271=370\) pages.</p>`,
            },
            {
                h: 'How many times is a digit written?',
                html: R`
                <p><strong>How many times is the digit 7 written from 1 to 100?</strong> Count <em>one place at a time</em>:</p>
                <ul>
                    <li>7 in the ones place: 7, 17, 27, …, 97 — 10 times.</li>
                    <li>7 in the tens place: 70, 71, …, 79 — 10 times.</li>
                </ul>
                <p>Total <strong>20</strong>. The number 77 has two 7s, and it is counted once in each list — which is right,
                   because the question counts digits written.</p>
                <div class="ca-warn">"How many 7s are written?" (20) is a different question from "how many numbers
                   <em>contain</em> a 7?" (19, because 77 is only one number).</div>
                <p>For bigger ranges, each place has a pattern: from 1 to 999, every nonzero digit appears 100 times in the
                   ones place, 100 times in the tens place and 100 times in the hundreds place — 300 times in all.</p>`,
            },
            {
                h: 'Building the largest or smallest number',
                html: R`
                <p>Using each of these cards once:</p>
                ${F.row(cardsFig([3, 0, 7, 4, 8]))}
                <ul>
                    <li><strong>Largest:</strong> biggest digits first: 87,430.</li>
                    <li><strong>Smallest:</strong> smallest digits first — but a number cannot start with 0. Put the smallest
                        <em>nonzero</em> digit first, then the 0: 30,478.</li>
                    <li><strong>Smallest odd:</strong> the last digit must be 3 or 7. If 3 goes last, the number starts with 4:
                        40,783. If 7 goes last, 3 can lead: 30,487. The smallest odd number is <strong>30,487</strong>.</li>
                </ul>
                <div class="ca-key">The leftmost places matter most. First decide the <strong>last digit</strong> (even, odd,
                   multiple of 5), keeping the best digits for the front, then fill the front greedily.</div>`,
            },
            {
                h: 'Palindromes, different digits and the long digit string',
                html: R`
                <p>A <strong>palindrome</strong> reads the same both ways: 7, 44, 383, 1221. A 3-digit palindrome is
                   \(\overline{aba}\): 9 choices for \(a\) (not 0) and 10 for \(b\), so there are \(9\times10=90\) of them.</p>
                <p><strong>All digits different.</strong> A 3-digit number with no repeated digit: 9 choices for the
                   hundreds digit (not 0), then 9 for the tens (anything but the hundreds digit, 0 allowed), then 8 for the
                   units: \(9\times9\times8=648\).</p>
                <div class="ca-tip">Fill the place with the <strong>most restrictions first</strong> (the leading digit, or
                   the last digit when the number must be even or odd).</div>
                <p><strong>The digit string.</strong> Write the counting numbers in a row: 123456789101112131415…
                   What is the 100th digit? The first 9 digits are 1–9. That leaves 91 digits, and 2-digit numbers use 2
                   each: \(91=2\times45+1\). After 45 two-digit numbers (10 to 54) we need 1 more digit — the first digit of
                   55. So the 100th digit is <strong>5</strong>.</p>`,
            },
        ],

        summary: [
            { topic: 'Place value', points: [
                R`Two-digit number \(=10a+b\).`,
                R`Reverse: difference \(9(a-b)\), sum \(11(a+b)\).`,
                'Regroup: change every part to a number, then add.',
            ] },
            { topic: 'Counting digits', points: [
                'Pages 1–9: 9 digits; 10–99: 180; 100–999: 2700.',
                'Count a digit one place at a time.',
                'Digit sums: fix the leading digit, count the rest.',
            ] },
            { topic: 'Building numbers', points: [
                'Largest: biggest digits first. Smallest: no leading 0.',
                'Even/odd/multiple of 5: choose the last digit first.',
                R`All different digits: \(9\times9\times8=648\) three-digit numbers.`,
            ] },
        ],

        examples: [
            {
                title: 'Digit sum 24',
                q: 'The digits of 789 add up to 24. How many 3-digit numbers (including 789) have digits that add up to 24?',
                steps: [
                    'Fix the hundreds digit. The other two digits add to at most 9 + 9 = 18, so the hundreds digit is at least 6.',
                    'Hundreds 9: the rest add to 15 → 69, 78, 87, 96 (4). Hundreds 8: rest 16 → 79, 88, 97 (3).',
                    'Hundreds 7: rest 17 → 89, 98 (2). Hundreds 6: rest 18 → 99 (1).',
                    R`\(4+3+2+1=10\).`,
                ],
                answer: '10',
            },
            {
                title: 'Numbering 150 pages',
                q: 'How many digits are needed to number the pages of a 150-page book?',
                steps: [
                    'Pages 1–9: 9 pages × 1 digit = 9.',
                    'Pages 10–99: 90 pages × 2 digits = 180.',
                    R`Pages 100–150: \(150-99=51\) pages × 3 digits = 153.`,
                    R`\(9+180+153=342\).`,
                ],
                answer: '342 digits',
            },
            {
                title: 'Pages from digits',
                q: 'The pages of a book are numbered 1, 2, 3, … and 1,002 digits are used in all. How many pages does the book have?',
                steps: [
                    R`Pages 1–99 use \(9+180=189\) digits.`,
                    R`Digits left: \(1002-189=813\). Each page from 100 on uses 3: \(813\div3=271\) pages.`,
                    R`Pages: \(99+271=370\). Check: \(9+180+3\times271=1002\).`,
                ],
                answer: '370 pages',
            },
            {
                title: 'Counting 7s',
                q: 'How many times is the digit 7 written when the numbers 1 to 100 are written down?',
                steps: [
                    'Ones place: 7, 17, 27, …, 97 → 10 times.',
                    'Tens place: 70 to 79 → 10 times.',
                    R`\(10+10=20\) (77 has two 7s and is counted in both lists).`,
                ],
                answer: '20',
            },
            {
                title: 'The smallest odd number',
                q: 'Using each of the cards 3, 0, 7, 4, 8 exactly once, what is the smallest odd 5-digit number you can make?',
                fig: F.row(cardsFig([3, 0, 7, 4, 8])),
                steps: [
                    'An odd number ends in 3 or 7.',
                    'Ending in 3: the smallest number from 0, 4, 7, 8 not starting with 0 is 4078 → 40,783.',
                    'Ending in 7: from 0, 3, 4, 8 → 3048 → 30,487.',
                    'Using the larger odd digit at the end keeps 3 for the front: 30,487 is smaller.',
                ],
                answer: '30,487',
            },
            {
                title: 'Reversed digits',
                q: 'The digits of a two-digit number add up to 11. When the digits are reversed, the number increases by 27. What is the number?',
                steps: [
                    R`Write the number as \(10a+b\). Reversed: \(10b+a\). The increase is \(9(b-a)=27\), so \(b-a=3\).`,
                    R`\(a+b=11\) and \(b-a=3\): \(b=7\), \(a=4\).`,
                    R`The number is 47. Check: \(74-47=27\) ✓.`,
                ],
                answer: '47',
            },
        ],

        practice: [
            {
                id: 'digit-value', name: 'What is the digit worth?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        for (;;) {
                            const n = rng.int(100000, 9999999), ds = digs(n), i = rng.int(0, ds.length - 2), d = ds[i];
                            if (d === 0 || ds.filter(x => x === d).length !== 1) continue;
                            const p = ds.length - 1 - i, v = d * 10 ** p;
                            return mk(`What is the value of the digit ${d} in ${comma(n)}?`, CA.num(v),
                                `The ${d} is in the ${PLACE[p]} place, so it is worth ${d} × ${comma(10 ** p)} = ${comma(v)}.`, { type: 'value', n, d });
                        }
                    }
                    if (kind === 1) {
                        for (;;) {
                            const n = rng.int(10000, 999999), ds = digs(n), d = rng.int(1, 9);
                            const pos = ds.map((x, i) => (x === d ? i : -1)).filter(i => i >= 0);
                            if (pos.length !== 2 || pos[1] - pos[0] < 2) continue;
                            const p1 = ds.length - 1 - pos[0], p2 = ds.length - 1 - pos[1], v1 = d * 10 ** p1, v2 = d * 10 ** p2;
                            if (rng.bool()) return mk(`In ${comma(n)}, the value of the left ${d} is how many times the value of the right ${d}?`, CA.num(v1 / v2),
                                `The left ${d} is worth ${comma(v1)} and the right ${d} is worth ${comma(v2)}: ${comma(v1)} ÷ ${comma(v2)} = ${comma(v1 / v2)}. Each place to the left is 10 times more.`, { type: 'ratio', n, d });
                            return mk(`In ${comma(n)}, how much greater is the value of the left ${d} than the value of the right ${d}?`, CA.num(v1 - v2),
                                `The left ${d} is worth ${comma(v1)}, the right ${d} is worth ${comma(v2)}: ${comma(v1)} − ${comma(v2)} = ${comma(v1 - v2)}.`, { type: 'diff', n, d });
                        }
                    }
                    const th = rng.int(1, 9), hu = rng.int(10, 25), te = rng.int(10, 30), on = rng.int(10, 40);
                    const n = th * 1000 + hu * 100 + te * 10 + on;
                    return mk(`What number is ${th} thousand${th > 1 ? 's' : ''}, ${hu} hundreds, ${te} tens and ${on} ones?`, CA.num(n),
                        R`\(${th * 1000}+${hu * 100}+${te * 10}+${on}=${n}\).`, { type: 'regroup', parts: [th, hu, te, on] });
                },
            },
            {
                id: 'largest-smallest', name: 'Largest and smallest numbers', level: 1,
                gen(rng) {
                    const k = rng.int(4, 6), ds = rng.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], k);
                    if (!ds.includes(0) && rng.bool(0.6)) ds[rng.int(0, k - 1)] = 0;
                    const all = arrangements(ds, k), big = Math.max(...all), small = Math.min(...all);
                    const kind = rng.pick(['largest', 'smallest', 'smallest', 'difference']);
                    const intro = `Use each of the digit cards ${cards(ds)} exactly once to make a ${k}-digit number.`;
                    if (kind === 'largest') return mk(`${intro} What is the largest number you can make?`, CA.num(big),
                        `Put the biggest digits in the highest places: ${comma(big)}.`, { type: 'ext', ds, want: 'max', topic: 'ext-max' }, cardsFig(ds));
                    if (kind === 'smallest') return mk(`${intro} What is the smallest number you can make?`, CA.num(small),
                        ds.includes(0) ? `A number cannot start with 0, so start with the smallest nonzero digit, then the rest from smallest up: ${comma(small)}.` : `Smallest digits in the highest places: ${comma(small)}.`,
                        { type: 'ext', ds, want: 'min', topic: 'ext-min' }, cardsFig(ds));
                    return mk(`${intro} What is the difference between the largest and the smallest number you can make?`, CA.num(big - small),
                        `Largest ${comma(big)}, smallest ${comma(small)}${ds.includes(0) ? ' (no leading 0)' : ''}: ${comma(big)} − ${comma(small)} = ${comma(big - small)}.`,
                        { type: 'ext', ds, want: 'diff', topic: 'ext-diff' }, cardsFig(ds));
                },
            },
            {
                id: 'pages-small', name: 'Numbering pages', level: 1,
                gen(rng) {
                    const N = rng.int(15, 180), d = digitsTo(N), st = pageSteps(N);
                    const q = rng.pick([
                        `How many digits are needed to number the pages of a ${N}-page book, starting at page 1?`,
                        `The houses on a street are numbered 1 to ${N}. Each digit on the house signs is a separate brass digit. How many brass digits are needed?`,
                        `Raffle tickets are numbered 1 to ${N}. How many digits are printed in all?`,
                        `${rng.pick(NAMES)} writes all the whole numbers from 1 to ${N}. How many digits are written in all?`,
                    ]);
                    return mk(q, CA.num(d, 'digits'), `${st.txt}. Total ${st.sum} = ${d}.`, { type: 'digitsTo', N, topic: q.slice(0, 14) });
                },
            },
            {
                id: 'two-digit-count', name: 'Two-digit numbers with a rule', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 5);
                    const nums = range(10, 99);
                    const tens = n => Math.floor(n / 10), ones = n => n % 10;
                    if (kind === 3) {
                        const k = rng.int(1, 7), hit = nums.filter(n => Math.abs(tens(n) - ones(n)) === k);
                        return mk(`How many two-digit numbers have digits that differ by ${k}?`, CA.num(hit.length),
                            `Tens digit bigger: the units digit can be 0 to ${9 - k} (${10 - k} numbers). Units digit bigger: the tens digit can be 1 to ${9 - k} (${9 - k} numbers). They are ${hit.join(', ')}. That is ${hit.length}.`,
                            { type: 'pred2', rule: 'diff', v: k });
                    }
                    if (kind === 4) {
                        const even = rng.bool(), S = rng.int(3, 17), hit = nums.filter(n => dsum(n) === S && n % 2 === (even ? 0 : 1));
                        if (hit.length < 2) return this.gen(rng);
                        const allS = nums.filter(n => dsum(n) === S);
                        return mk(`How many ${even ? 'even' : 'odd'} two-digit numbers have digits that add up to ${S}?`, CA.num(hit.length),
                            `The two-digit numbers with digit sum ${S} are ${allS.join(', ')}. The ${even ? 'even' : 'odd'} ones end in ${even ? '0, 2, 4, 6 or 8' : '1, 3, 5, 7 or 9'}: ${hit.join(', ')}. That is ${hit.length}.`,
                            { type: 'pred2', rule: even ? 'sumEven' : 'sumOdd', v: S });
                    }
                    if (kind === 5) {
                        const [rule, txt, v, why] = rng.pick([
                            ['bothOdd', 'have two odd digits', 0, 'Tens: 1, 3, 5, 7 or 9 (5 choices). Units: 5 choices. \\(5\\times5=25\\).'],
                            ['bothEven', 'have two even digits', 0, 'Tens: 2, 4, 6 or 8 (not 0), 4 choices. Units: 0, 2, 4, 6 or 8, 5 choices. \\(4\\times5=20\\).'],
                            ['mixed', 'have one odd digit and one even digit', 0, 'All 90 two-digit numbers, minus the 25 with two odd digits and the 20 with two even digits: \\(90-25-20=45\\).'],
                            ...[2, 3, 4, 5, 6, 7, 8].map(k => ['maxDigit', `have no digit greater than ${k}`, k, `Tens: 1 to ${k} (${k} choices). Units: 0 to ${k} (${k + 1} choices). \\(${k}\\times${k + 1}=${k * (k + 1)}\\).`]),
                            ...[1, 2, 3, 4, 5, 6, 7].map(k => ['minDigit', `have both digits greater than ${k}`, k, `Each digit is ${k + 1} to 9: ${9 - k} choices for each. \\(${9 - k}\\times${9 - k}=${(9 - k) ** 2}\\).`]),
                        ]);
                        const f = { bothOdd: n => tens(n) % 2 && ones(n) % 2, bothEven: n => tens(n) % 2 === 0 && ones(n) % 2 === 0, mixed: n => (tens(n) + ones(n)) % 2 === 1,
                            maxDigit: n => tens(n) <= v && ones(n) <= v, minDigit: n => tens(n) > v && ones(n) > v }[rule];
                        return mk(`How many two-digit numbers ${txt}?`, CA.num(nums.filter(f).length), why, { type: 'pred2', rule, v });
                    }
                    if (kind === 0) {
                        const S = rng.int(2, 17), hit = nums.filter(n => dsum(n) === S);
                        return mk(`How many two-digit numbers have digits that add up to ${S}?`, CA.num(hit.length),
                            `List them by tens digit: ${hit.join(', ')}. That is ${hit.length}.`, { type: 'pred2', rule: 'sum', v: S });
                    }
                    if (kind === 1) {
                        const k = rng.int(1, 8), hit = nums.filter(n => Math.floor(n / 10) - n % 10 === k);
                        return mk(`How many two-digit numbers have a tens digit that is ${k} more than the units digit?`, CA.num(hit.length),
                            `The units digit can be 0 to ${9 - k}: ${hit.join(', ')}. That is ${hit.length}.`, { type: 'pred2', rule: 'tensMore', v: k });
                    }
                    const P = rng.pick([6, 8, 12, 16, 18, 24, 36, 0, 4, 9, 10, 20, 30]), hit = nums.filter(n => Math.floor(n / 10) * (n % 10) === P);
                    return mk(`How many two-digit numbers have digits whose product is ${P}?`, CA.num(hit.length),
                        P === 0 ? `The units digit must be 0 (the tens digit cannot be 0): ${hit.join(', ')}. That is ${hit.length}.`
                            : `Pairs of digits with product ${P}, in either order: ${hit.join(', ')}. That is ${hit.length}.`, { type: 'pred2', rule: 'prod', v: P });
                },
            },
            {
                id: 'count-digit-small', name: 'How many times is the digit written?', level: 1,
                gen(rng) {
                    const N = rng.int(30, 130), d = rng.int(1, 9);
                    const ones = range(1, N).filter(n => n % 10 === d).length, tens = range(1, N).filter(n => Math.floor(n / 10) % 10 === d).length, hund = range(1, N).filter(n => n >= 100 && Math.floor(n / 100) === d).length;
                    if (ones + tens < 4) return this.gen(rng);
                    const contain = range(1, N).filter(n => String(n).includes(String(d))).length, both = ones + tens + hund - contain;
                    const place = `Ones place: ${ones}. Tens place: ${tens}.${hund ? ` Hundreds place: ${hund}.` : ''}`;
                    if (rng.bool(0.6)) return mk(`The whole numbers from 1 to ${N} are written down. How many times is the digit ${d} written?`, CA.num(ones + tens + hund),
                        `${place} Total ${ones + tens + hund}.`, { type: 'digitCount', N, d });
                    return mk(`How many of the whole numbers from 1 to ${N} have at least one digit ${d}?`, CA.num(contain),
                        `${place} That is ${ones + tens + hund} digits, but a number with more than one ${d} (like ${d}${d}) was counted more than once: remove ${both} extra count${both === 1 ? '' : 's'}: ${ones + tens + hund} − ${both} = ${contain}.`,
                        { type: 'contain', N, d });
                },
            },
            {
                id: 'digit-sum-count', name: 'Digit sums of 3-digit numbers', level: 2,
                gen(rng) {
                    const kind = rng.pick(['all', 'all', 'even', 'odd', 'distinct', 'below', 'mult5']);
                    const S = kind === 'all' ? rng.int(3, 26) : rng.int(4, 24), H = rng.int(3, 9);
                    const ok = n => dsum(n) === S && ({ all: true, even: n % 2 === 0, odd: n % 2 === 1, distinct: new Set(String(n)).size === 3, below: n < H * 100, mult5: n % 5 === 0 })[kind];
                    const hit = range(100, 999).filter(ok);
                    if (hit.length < 3 || hit.length > 45) return this.gen(rng);
                    if (kind === 'all' && S === 24) return this.gen(rng);   // AVOID: a class sample problem
                    const by = range(1, 9).map(h => [h, hit.filter(n => Math.floor(n / 100) === h).length]).filter(([, c]) => c);
                    const q = {
                        all: `How many 3-digit numbers have digits that add up to ${S}?`,
                        even: `How many even 3-digit numbers have digits that add up to ${S}?`,
                        odd: `How many odd 3-digit numbers have digits that add up to ${S}?`,
                        distinct: `How many 3-digit numbers have three different digits that add up to ${S}?`,
                        below: `How many 3-digit numbers less than ${H * 100} have digits that add up to ${S}?`,
                        mult5: `How many 3-digit multiples of 5 have digits that add up to ${S}?`,
                    }[kind];
                    const rule = { all: '', even: ' The units digit must be even.', odd: ' The units digit must be odd.', distinct: ' Skip any with a repeated digit.', below: ` The hundreds digit is at most ${H - 1}.`, mult5: ' The units digit must be 0 or 5.' }[kind];
                    return mk(q, CA.num(hit.length),
                        `Fix the hundreds digit and count the rest.${rule} ${by.map(([h, c]) => `${h}__: ${c}`).join(', ')}. Total ${hit.length}.`,
                        { type: 'pred3', S, kind, H });
                },
            },
            {
                id: 'pages-big', name: 'Digits for a big book', level: 2,
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const N = rng.int(120, 999), st = pageSteps(N);
                        const q = rng.pick([
                            `How many digits are needed to number the pages of a ${N}-page book?`,
                            `A printer stamps page numbers 1 to ${N} in a book. How many digits does the printer stamp?`,
                            `Lockers in a school are numbered 1 to ${N}. How many digits are painted on the lockers?`,
                        ]);
                        return mk(q, CA.num(digitsTo(N), 'digits'), `${st.txt}. Total ${st.sum} = ${digitsTo(N)}.`, { type: 'digitsTo', N, topic: q.slice(0, 14) });
                    }
                    const A = rng.int(5, 80), B = rng.int(150, 700), d = digitsTo(B) - digitsTo(A - 1);
                    return mk(`A story starts on page ${A} and ends on page ${B}. How many digits are used to number the pages of the story?`, CA.num(d, 'digits'),
                        `Pages 1 to ${B} use ${digitsTo(B)} digits; pages 1 to ${A - 1} use ${digitsTo(A - 1)}. Difference: ${digitsTo(B)} − ${digitsTo(A - 1)} = ${d}.`,
                        { type: 'digitsAB', A, B });
                },
            },
            {
                id: 'pages-reverse', name: 'Pages from the digit count', level: 2,
                gen(rng) {
                    const N = rng.pick([rng.int(20, 99), rng.int(100, 999), rng.int(100, 999)]), D = digitsTo(N);
                    const q = rng.pick([
                        `The pages of a book are numbered 1, 2, 3, …, and ${comma(D)} digits are used in all. How many pages does the book have?`,
                        `A typesetter used ${comma(D)} digits to number the pages of a book, starting at page 1. How many pages are in the book?`,
                        `${rng.pick(NAMES)} wrote the whole numbers 1, 2, 3, … in order and used exactly ${comma(D)} digits. What was the last number written?`,
                    ]);
                    const sol = N < 100
                        ? R`Pages 1–9 use 9 digits. The other \(${D}-9=${D - 9}\) digits are on 2-digit pages: \(${D - 9}\div2=${(D - 9) / 2}\) pages. \(9+${(D - 9) / 2}=${N}\).`
                        : R`Pages 1–99 use \(9+180=189\) digits. Left: \(${D}-189=${D - 189}\), and \(${D - 189}\div3=${(D - 189) / 3}\) three-digit pages. \(99+${(D - 189) / 3}=${N}\).`;
                    return mk(q, CA.num(N), sol, { type: 'pagesFrom', D, topic: q.slice(0, 14) });
                },
            },
            {
                id: 'build-number', name: 'Build an even, odd or multiple of 5', level: 2,
                gen(rng) {
                    for (;;) {
                        const k = rng.int(4, 5), ds = rng.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], k);
                        const all = arrangements(ds, k);
                        const opts = [
                            ['largest even', n => n % 2 === 0, Math.max, 'even'], ['smallest even', n => n % 2 === 0, Math.min, 'even'],
                            ['largest odd', n => n % 2 === 1, Math.max, 'odd'], ['smallest odd', n => n % 2 === 1, Math.min, 'odd'],
                            ['largest multiple of 5', n => n % 5 === 0, Math.max, 'a multiple of 5'], ['smallest multiple of 5', n => n % 5 === 0, Math.min, 'a multiple of 5'],
                        ];
                        const [name, pred, f, prop] = rng.pick(opts), ok = all.filter(pred);
                        if (ok.length < 2) continue;
                        const v = f(...ok);
                        const ends = [...new Set(ok.map(n => n % 10))].sort((a, b) => a - b).map(e => `ending in ${e}: ${comma(f(...ok.filter(n => n % 10 === e)))}`);
                        return mk(`Use each of the digit cards ${cards(ds)} exactly once to make a ${k}-digit number. What is the ${name.split(' ')[0]} number you can make that is ${prop}?`, CA.num(v),
                            `Choose the last digit first, then arrange the other cards ${name.startsWith('largest') ? 'from largest down' : 'from smallest up (no leading 0)'}. Best for each allowed last digit — ${ends.join('; ')}. The ${name.split(' ')[0]} is ${comma(v)}.`,
                            { type: 'build', ds, name, topic: `build-${name}` }, cardsFig(ds));
                    }
                },
            },
            {
                id: 'reverse-digits', name: 'Reversing the digits', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3), two = range(10, 99);
                    if (kind === 0) {
                        for (;;) {
                            const n = rng.int(12, 98), a = Math.floor(n / 10), b = n % 10;
                            if (b === 0 || a === b) continue;
                            const up = b > a, dd = Math.abs(rev(n) - n), S = a + b;
                            if (two.filter(x => x % 10 && dsum(x) === S && rev(x) - x === rev(n) - n).length !== 1) continue;
                            return mk(`The digits of a two-digit number add up to ${S}. When the digits are reversed, the number ${up ? 'increases' : 'decreases'} by ${dd}. What is the number?`, CA.num(n),
                                R`Reversing changes \(10a+b\) by \(9(b-a)\): \(${dd}\div9=${dd / 9}\), so the digits differ by ${dd / 9}, and the units digit is the ${up ? 'larger' : 'smaller'} one. Digits adding to ${S} and differing by ${dd / 9}: ${Math.min(a, b)} and ${Math.max(a, b)}. The number is ${n}.`,
                                { type: 'revFind', S, change: rev(n) - n });
                        }
                    }
                    if (kind === 1) {
                        const k = rng.int(1, 8), hit = two.filter(n => rev(n) - n === 9 * k);
                        return mk(`How many two-digit numbers increase by ${9 * k} when their digits are reversed?`, CA.num(hit.length),
                            R`The increase is \(9(b-a)=${9 * k}\), so the units digit is ${k} more than the tens digit: ${hit.join(', ')} — ${hit.length} numbers.`,
                            { type: 'revCount', k });
                    }
                    if (kind === 2) {
                        const s = rng.int(4, 16), T = 11 * s, hit = two.filter(n => n + rev(n) === T && n % 10 !== 0);
                        return mk(`A two-digit number with no zero digit is added to the number formed by reversing its digits. The sum is ${T}. How many such two-digit numbers are there?`, CA.num(hit.length),
                            R`\((10a+b)+(10b+a)=11(a+b)=${T}\), so \(a+b=${s}\): ${hit.join(', ')} — ${hit.length} numbers.`,
                            { type: 'revSum', T });
                    }
                    const n = rng.int(10, 99), r = rev(n);
                    if (n % 10 === 0 || n === r) return this.gen(rng);
                    return mk(`${rng.pick(NAMES)} reversed the digits of a two-digit number. The two numbers add up to ${n + r} and differ by ${Math.abs(n - r)}. What is the larger of the two numbers?`, CA.num(Math.max(n, r)),
                        R`The sum is \(11(a+b)=${n + r}\), so \(a+b=${(n + r) / 11}\); the difference is \(9(a-b)=${Math.abs(n - r)}\), so the digits differ by ${Math.abs(n - r) / 9}. The digits are ${Math.max(...digs(n))} and ${Math.min(...digs(n))}: the larger number is ${Math.max(n, r)}. (Or: sum + difference = twice the larger.)`,
                        { type: 'revBig', sum: n + r, diff: Math.abs(n - r) });
                },
            },
            {
                id: 'palindromes', name: 'Palindromes', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const A = rng.int(1, 40) * 25 + rng.int(0, 24), B = A + rng.int(150, 900);
                        const c = range(A, B).filter(isPal).length;
                        return mk(`A palindrome reads the same forwards and backwards, like 343. How many palindromes are there from ${A} to ${B}, inclusive?`, CA.num(c),
                            `Count by length and first digit. From ${A} to ${B}: ${range(A, B).filter(isPal).slice(0, 4).join(', ')}, …, ${range(A, B).filter(isPal).slice(-1)[0]}. That is ${c}.`,
                            { type: 'palRange', A, B });
                    }
                    if (kind === 1) {
                        const [name, pred, why] = rng.pick([
                            ['are even', n => n % 2 === 0, 'the first digit (= last digit) is even: 2, 4, 6 or 8 (4 choices), middle 10 choices'],
                            ['are odd', n => n % 2 === 1, 'the first digit (= last digit) is 1, 3, 5, 7 or 9 (5 choices), middle 10 choices'],
                            ['are multiples of 5', n => n % 5 === 0, 'the last digit must be 5 (it cannot be 0, the first digit), middle 10 choices'],
                            ['are greater than 500', n => n > 500, 'the first digit is 5, 6, 7, 8 or 9 (even 505 is above 500), so 5 choices, and 10 for the middle'],
                            ['have a digit sum less than 10', n => dsum(n) < 10, 'a + b + a < 10: count the middle digits for each first digit'],
                            ['are divisible by 3', n => n % 3 === 0, 'the digit sum 2a + b must be a multiple of 3: count for each first digit'],
                        ]);
                        const hit = range(100, 999).filter(n => isPal(n) && pred(n));
                        return mk(`How many 3-digit palindromes ${name}?`, CA.num(hit.length), `A 3-digit palindrome is aba. ${cap(why)}. Total ${hit.length}.`,
                            { type: 'pal3', name });
                    }
                    if (kind === 2) {
                        for (;;) {
                            const x = rng.int(1000, 98999);
                            if (!isPal(x)) continue;
                            let y = x + 1; while (!isPal(y)) y++;
                            return mk(`A car's odometer shows ${x} miles, a palindrome. What is the fewest number of miles the car must travel before the odometer shows another palindrome?`, CA.num(y - x, 'miles'),
                                `The next palindrome after ${x} is ${y}: ${y} − ${x} = ${y - x}.`, { type: 'nextPal', x });
                        }
                    }
                    const len = rng.pick([4, 5]), cnt = len === 4 ? 90 : 900;
                    const extra = rng.bool();
                    if (extra) {
                        const hit = range(10 ** (len - 1), 10 ** len - 1).filter(n => isPal(n) && n % 2 === 0).length;
                        return mk(`How many ${len}-digit palindromes are even?`, CA.num(hit),
                            len === 4 ? R`\(\overline{abba}\): \(a\) is 2, 4, 6 or 8 (4 choices), \(b\) any digit (10): \(4\times10=${hit}\).` : R`\(\overline{abcba}\): \(a\) is 2, 4, 6 or 8 (4), \(b\) and \(c\) 10 each: \(4\times10\times10=${hit}\).`,
                            { type: 'palEven', len });
                    }
                    return mk(`How many ${len}-digit palindromes are there?`, CA.num(cnt),
                        len === 4 ? R`\(\overline{abba}\): 9 choices for \(a\), 10 for \(b\): \(9\times10=90\).` : R`\(\overline{abcba}\): \(9\times10\times10=900\).`, { type: 'palAll', len });
                },
            },
            {
                id: 'digit-count-big', name: 'Counting one digit up to 999', level: 3,
                gen(rng) {
                    const N = rng.int(150, 999), d = rng.int(0, 9);
                    const places = [0, 1, 2].map(p => range(1, N).filter(n => n >= 10 ** p && Math.floor(n / 10 ** p) % 10 === d).length);
                    const tot = places[0] + places[1] + places[2];
                    const q = rng.pick([
                        `The pages of a ${N}-page book are numbered from 1. How many times is the digit ${d} printed?`,
                        `When the whole numbers from 1 to ${N} are written, how many times is the digit ${d} written?`,
                    ]);
                    return mk(q, CA.num(tot), `Count one place at a time. Ones place: ${places[0]}. Tens place: ${places[1]}. Hundreds place: ${places[2]}.${d === 0 ? ' (A 0 is never a leading digit.)' : ''} Total ${tot}.`,
                        { type: 'digitCount', N, d });
                },
            },
            {
                id: 'digit-sum-extreme', name: 'Smallest or largest with a digit sum', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const S = rng.int(19, 60), k = Math.ceil(S / 9), first = S - 9 * (k - 1), n = String(first) + '9'.repeat(k - 1);
                        return mk(`What is the smallest whole number whose digits add up to ${S}?`, CA.num(Number(n)),
                            R`Fewest digits first: each digit is at most 9, so we need \(\lceil ${S}\div9\rceil=${k}\) digits. Make the first digit as small as possible and the rest 9s: \(${first}+9\times${k - 1}=${S}\) → ${comma(Number(n))}.`,
                            { type: 'minSum', S });
                    }
                    // subsets of different digits
                    const subsets = [];
                    for (let mask = 1; mask < 1024; mask++) subsets.push(range(0, 9).filter(i => mask & (1 << i)));
                    if (kind === 1) {
                        const S = rng.int(18, 44);
                        const best = Math.min(...subsets.filter(s => s.reduce((a, b) => a + b, 0) === S).map(s => {
                            const t = s.slice().sort((a, b) => a - b); if (t[0] === 0) { const i = t.findIndex(x => x > 0); [t[0], t[i]] = [t[i], t[0]]; } return Number(t.join(''));
                        }).filter(n => String(n).length === Math.min(...subsets.filter(s => s.reduce((a, b) => a + b, 0) === S).map(s => s.length))));
                        return mk(`What is the smallest whole number whose digits are all different and add up to ${S}?`, CA.num(best),
                            `Use as few digits as possible, so use big digits: ${String(best).length} digits are needed (${String(best).length - 1} digits add up to at most ${[9, 8, 7, 6, 5, 4].slice(0, String(best).length - 1).reduce((a, b) => a + b, 0)}). Then put them in increasing order: ${comma(best)}.`,
                            { type: 'minDistinct', S });
                    }
                    if (kind === 2) {
                        const S = rng.int(8, 40);
                        const valid = subsets.filter(s => s.reduce((a, b) => a + b, 0) === S), maxLen = Math.max(...valid.map(s => s.length));
                        const best = Math.max(...valid.filter(s => s.length === maxLen).map(s => Number(s.slice().sort((a, b) => b - a).join(''))));
                        return mk(`What is the largest whole number whose digits are all different and add up to ${S}?`, CA.num(best),
                            `More digits make a bigger number, so use as many digits as possible — the small ones, 0, 1, 2, …: at most ${maxLen} digits. Then choose the biggest leading digits and write them in decreasing order: ${comma(best)}.`,
                            { type: 'maxDistinct', S });
                    }
                    const len = rng.pick([3, 4, 4, 5]), mx = rng.bool();
                    const S = rng.int(len === 3 ? 8 : 12, len === 3 ? 22 : len === 4 ? 28 : 32);
                    const ok = range(10 ** (len - 1), 10 ** len - 1).filter(n => dsum(n) === S && new Set(String(n)).size === len);
                    if (!ok.length) return this.gen(rng);
                    const v = mx ? Math.max(...ok) : Math.min(...ok);
                    return mk(`What is the ${mx ? 'largest' : 'smallest'} ${len}-digit number whose digits are all different and add up to ${S}?`, CA.num(v),
                        mx ? R`Make each digit from the left as big as possible while the remaining places can still be filled with different, smaller digits that make up the rest of the sum: ${comma(v)} (\(${digs(v).join('+')}=${S}\)).`
                            : R`Make each digit from the left as small as possible (the first at least 1) while the remaining places can still reach the sum with different digits — big digits go on the right: ${comma(v)} (\(${digs(v).join('+')}=${S}\)).`,
                        { type: 'lenSum', len, S, mx });
                },
            },
            {
                id: 'different-digits', name: 'Numbers with different digits', level: 3,
                gen(rng) {
                    if (rng.bool(0.4)) {
                        const [name, pred, why] = rng.pick([
                            ['have all different digits', n => new Set(String(n)).size === 3, R`Hundreds: 9 choices (not 0). Tens: 9 (any digit except the hundreds digit; 0 is allowed). Units: 8. \(9\times9\times8=648\).`],
                            ['are even and have all different digits', n => new Set(String(n)).size === 3 && n % 2 === 0, R`Fill the units digit first. Ending in 0: hundreds 9 choices, tens 8: \(9\times8=72\). Ending in 2, 4, 6 or 8: hundreds 8 choices (not 0, not the units digit), tens 8: \(4\times8\times8=256\). Total \(72+256=328\).`],
                            ['are odd and have all different digits', n => new Set(String(n)).size === 3 && n % 2 === 1, R`Units first: 5 choices (1, 3, 5, 7, 9). Hundreds: 8 (not 0, not the units digit). Tens: 8 (any digit except those two). \(5\times8\times8=320\).`],
                            ['have digits in increasing order from left to right (like 258)', n => { const d = digs(n); return d[0] < d[1] && d[1] < d[2]; }, R`Every set of 3 different digits can be written in increasing order in exactly one way. 0 cannot be used (it would have to come first), so choose 3 of the digits 1–9: \(9\times8\times7=504\) ordered choices, and each set is counted \(3\times2\times1=6\) times: \(504\div6=84\).`],
                            ['have digits in decreasing order from left to right (like 852)', n => { const d = digs(n); return d[0] > d[1] && d[1] > d[2]; }, R`Every set of 3 different digits can be written in decreasing order in exactly one way, and 0 is allowed (it goes last, as in 520). Choose 3 of the 10 digits: \(10\times9\times8=720\) ordered choices, each set counted 6 times: \(720\div6=120\).`],
                            ['have exactly two digits that are the same', n => new Set(String(n)).size === 2, R`There are 900 three-digit numbers. 648 have all different digits (\(9\times9\times8\)) and 9 have all three the same (111, 222, …, 999). The rest: \(900-648-9=243\).`],
                            ['have at least one repeated digit', n => new Set(String(n)).size < 3, R`Count the opposite: \(9\times9\times8=648\) three-digit numbers have all different digits. So \(900-648=252\) have a repeated digit.`],
                        ]);
                        const c = range(100, 999).filter(pred).length;
                        return mk(`How many 3-digit numbers ${name}?`, CA.num(c), why, { type: 'pred3g', name, topic: name.endsWith('all different digits') ? 'three-different' : name });
                    }
                    const k = rng.int(4, 6), ds = rng.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], k).sort((a, b) => a - b);
                    const all = arrangements(ds, 3);
                    const lim = rng.int(2, 7) * 100;
                    const [name, pred] = rng.pick([['', () => true], ['even ', n => n % 2 === 0], ['odd ', n => n % 2 === 1], [`greater than ${lim} `, n => n > lim]]);
                    const c = all.filter(pred).length;
                    if (c < 4) return this.gen(rng);
                    const lead = ds.filter(x => x).length;
                    return mk(`How many ${name.startsWith('greater') ? `3-digit numbers ${name}` : `${name}3-digit numbers `}can be made from the cards ${cards(ds)} if each card is used at most once?`, CA.num(c),
                        name === '' ? R`Hundreds: ${lead} choices${ds.includes(0) ? ' (not 0)' : ''}; tens: ${k - 1} left; units: ${k - 2} left. \(${lead}\times${k - 1}\times${k - 2}=${c}\).`
                            : name.startsWith('greater') ? R`The hundreds digit must be ${lim / 100} or more: ${ds.filter(x => x >= lim / 100).join(', ')} (${ds.filter(x => x >= lim / 100).length} choices). Then ${k - 1} and ${k - 2} choices: \(${ds.filter(x => x >= lim / 100).length}\times${k - 1}\times${k - 2}=${c}\).`
                            : `Fill the units digit first, then the hundreds (not 0, not the units card), then the tens. ` + ds.filter(u => u % 2 === (name === 'even ' ? 0 : 1)).map(u => { const h = ds.filter(x => x && x !== u).length; return `Units ${u}: ${h} × ${k - 2} = ${h * (k - 2)}`; }).join('; ') + `. Total ${c}.`,
                        { type: 'cards3', ds, name }, cardsFig(ds));
                },
            },
            {
                id: 'digit-string', name: 'The long string of digits', level: 3,
                gen(rng) {
                    const N = rng.int(15, 2500);
                    let s = '', n = 0;
                    while (s.length < N) s += String(++n);
                    const dig = Number(s[N - 1]), num = n;
                    const before = N <= 9 ? 0 : N <= 189 ? 9 : 189, len = N <= 9 ? 1 : N <= 189 ? 2 : 3, start = N <= 9 ? 1 : N <= 189 ? 10 : 100;
                    const k = N - before, q = Math.floor((k - 1) / len), r = (k - 1) % len;
                    const sol = R`Digits 1–${before} come from ${before === 9 ? '1–9' : '1–99'}. That leaves \(${N}-${before}=${k}\) digits from ${len}-digit numbers: \(${k}=${len}\times${q}+${r + 1}\). After ${q} numbers (${start} to ${start + q - 1}) we need digit ${r + 1} of ${start + q}`;
                    if (rng.bool(0.65)) return mk(`The counting numbers are written in a row without spaces: 123456789101112131415… What is the ${ord(N)} digit?`, CA.num(dig),
                        `${sol}, which is ${dig}.`, { type: 'nthDigit', N });
                    return mk(`The counting numbers are written in a row without spaces: 123456789101112131415… The ${ord(N)} digit is part of which number?`, CA.num(num),
                        `${sol}: the number ${num}.`, { type: 'nthNum', N });
                },
            },
        ],

        assignment: [
            ['digit-value', 3], ['largest-smallest', 3], ['pages-small', 3], ['two-digit-count', 3], ['count-digit-small', 3],
            ['digit-sum-count', 4], ['pages-big', 4], ['pages-reverse', 4], ['build-number', 4], ['reverse-digits', 4], ['palindromes', 3],
            ['digit-count-big', 3], ['digit-sum-extreme', 3], ['different-digits', 3], ['digit-string', 3],
        ],
    });

    function cap(s) { return s.replace(/^./, ch => ch.toUpperCase()); }
})();
