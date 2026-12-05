/* Math Olympiad — Session 10: Factors, Multiples, GCF & LCM */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Number helpers ───────────────────────────────────────────────────
    const divisors = n => { const d = []; for (let i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d; };
    const tau = n => divisors(n).length;
    function factorize(n) {
        const out = [];
        for (let p = 2; p * p <= n; p++) {
            let e = 0;
            while (n % p === 0) { n /= p; e++; }
            if (e) out.push([p, e]);
        }
        if (n > 1) out.push([n, 1]);
        return out;
    }
    const isPrime = n => n > 1 && factorize(n).length === 1 && factorize(n)[0][1] === 1;
    const ftex = n => factorize(n).map(([p, e]) => (e > 1 ? `${p}^{${e}}` : `${p}`)).join(R`\times `);
    const lcmAll = a => a.reduce((x, y) => CA.lcm(x, y));
    const gcdAll = a => a.reduce((x, y) => CA.gcd(x, y));
    const pairs = n => divisors(n).filter(d => d * d <= n).map(d => m(R`${d}\times${n / d}`)).join(', ');
    const list = a => (a.length === 2 ? `${a[0]} and ${a[1]}` : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
    const orList = a => (a.length === 2 ? `${a[0]} or ${a[1]}` : `${a.slice(0, -1).join(', ')} or ${a[a.length - 1]}`);
    const countMult = (k, A, B) => Math.floor(B / k) - Math.floor((A - 1) / k);
    const cap = s => s.replace(/^./, ch => ch.toUpperCase());
    const NAMES = ['Maya', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha'];

    /** A problem; `chk` holds the givens for the independent brute-force checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        if (chk && chk.topic) o.topic = chk.topic;     // the sheet builder keeps two of the same story apart
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** A factor rainbow: the factors of n in a row, each factor pair joined by an arch. */
    function rainbow(n) {
        const d = divisors(n), gap = Math.min(30, 280 / d.length), W = d.length * gap + 10, H = 0.75 * gap * (d.length - 1) / 2 + 30;
        const x = i => 5 + gap * (i + 0.5), base = H - 10;
        let b = '';
        for (let i = 0; i < Math.floor(d.length / 2); i++) {
            const j = d.length - 1 - i, x1 = x(i), x2 = x(j), h = (x2 - x1) / 2;
            b += F.path(`M${x1} ${base - 14}C${x1} ${base - 14 - h} ${x2} ${base - 14 - h} ${x2} ${base - 14}`, { stroke: i % 2 ? SHADE : ACCENT, width: 1.6 });
        }
        d.forEach((v, i) => { b += F.text(x(i), base, String(v), { bold: d.length % 2 === 1 && i === (d.length - 1) / 2 }); });
        return F.svg(W, H, b, { label: `factor rainbow of ${n}` });
    }
    /** Venn diagram of the multiples of a and b from 1 to N (N small). */
    function venn(a, b, N) {
        const W = 300, H = 150, cx1 = 110, cx2 = 190, cy = 78, r = 66;
        let s = F.circle(cx1, cy, r, { fill: FILL, opacity: 0.7 }) + F.circle(cx2, cy, r, { fill: SHADE, opacity: 0.45 })
            + F.circle(cx1, cy, r) + F.circle(cx2, cy, r);
        s += F.text(cx1 - 40, 14, `multiples of ${a}`, { size: 11, bold: true }) + F.text(cx2 + 40, 14, `multiples of ${b}`, { size: 11, bold: true });
        const onlyA = [], onlyB = [], both = [];
        for (let k = 1; k <= N; k++) {
            if (k % a === 0 && k % b === 0) both.push(k); else if (k % a === 0) onlyA.push(k); else if (k % b === 0) onlyB.push(k);
        }
        const place = (arr, x0, cols) => arr.forEach((v, i) => { s += F.text(x0 + (i % cols) * 22, 52 + Math.floor(i / cols) * 20, String(v), { size: 12 }); });
        place(onlyA, 62, 3); place(both, 150, 1); place(onlyB, 216, 3);
        return F.svg(W, H, s, { label: 'Venn diagram' });
    }

    CA.register({
        id: 10,

        tutorial: [
            {
                h: 'Factors and multiples',
                html: R`
                <p>When one whole number divides another exactly (no remainder), we say:</p>
                <ul>
                    <li>\(6\) is a <strong>factor</strong> of \(24\), because \(24\div6=4\) exactly.</li>
                    <li>\(24\) is a <strong>multiple</strong> of \(6\), because \(24=6\times4\).</li>
                </ul>
                <p>Factors come in <strong>pairs</strong> that multiply to the number. To find every factor of 36 without
                   missing one, start at 1 and work upward, writing each partner:</p>
                <p style="text-align:center">\(1\times36,\ 2\times18,\ 3\times12,\ 4\times9,\ 6\times6\)</p>
                <p>Stop when the two partners meet. Drawing the pairs as arches gives a <strong>factor rainbow</strong>:</p>
                ${F.row(rainbow(36))}
                <div class="ca-key"><strong>Perfect squares are special.</strong> In \(6\times6\) the partner is the same
                   number, so it is counted once. That is why a perfect square (1, 4, 9, 16, 25, 36, …) has an
                   <em>odd</em> number of factors, and every other number has an <em>even</em> number.</div>
                <div class="ca-warn"><strong>Don't forget the ends.</strong> 1 and the number itself are always factors.
                   And every number is a multiple of itself: the multiples of 6 are 6, 12, 18, … (6 is the first one).</div>`,
            },
            {
                h: 'Prime factorization and counting factors',
                html: R`
                <p>A <strong>prime</strong> has exactly two factors, 1 and itself: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, …
                   (1 is <em>not</em> prime.) Every whole number above 1 can be broken into primes with a factor tree:
                   \(72 = 8\times9 = 2\times2\times2\times3\times3 = 2^{3}\times3^{2}\).</p>
                <p>Every factor of 72 is made from <em>some</em> of those primes: it has 0, 1, 2 or 3 twos (4 choices)
                   and 0, 1 or 2 threes (3 choices). That gives \(4\times3=12\) factors.</p>
                <div class="ca-formula">If \(n = p^{a}\times q^{b}\times r^{c}\), the number of factors of \(n\) is \((a+1)(b+1)(c+1)\).</div>
                <p>Check by listing pairs: \(1\times72,\ 2\times36,\ 3\times24,\ 4\times18,\ 6\times12,\ 8\times9\) — 12 factors.</p>
                <div class="ca-tip"><strong>Odd factors only?</strong> An odd factor uses no 2s. For \(72=2^3\times3^2\)
                   the odd factors are the factors of \(3^2\): just \(2+1=3\) of them (1, 3, 9). The other
                   \(12-3=9\) factors are even.</div>
                <div class="ca-warn">Add 1 to each exponent <em>before</em> multiplying. \(2^3\times3^2\) does not have
                   \(3\times2=6\) factors.</div>`,
            },
            {
                h: 'Greatest common factor (GCF)',
                html: R`
                <p>The <strong>GCF</strong> of two numbers is the largest number that divides both. Three ways to find it:</p>
                <ol>
                    <li><strong>List</strong> the factors of each and pick the largest shared one. Fine for small numbers.</li>
                    <li><strong>Prime factorizations</strong>: take each prime they share, with the <em>smaller</em> power.
                        \(84=2^2\times3\times7\) and \(126=2\times3^2\times7\), so GCF \(=2\times3\times7=42\).</li>
                    <li><strong>Divide out</strong> common factors step by step: 84 and 126 → (÷2) 42 and 63 → (÷3) 14 and 21
                        → (÷7) 2 and 3. Nothing more in common, so GCF \(=2\times3\times7=42\).</li>
                </ol>
                <div class="ca-key"><strong>When is a word problem about the GCF?</strong> When things are split into
                   <em>equal groups with nothing left over</em>, and you want the groups (or pieces, or tiles) as
                   <strong>large</strong> as possible — or as many identical bags as possible.</div>
                <p>Example: 84 cm and 126 cm of ribbon are cut into equal pieces, as long as possible, with no waste.
                   Each piece is 42 cm long, and there are \(84\div42+126\div42=2+3=5\) pieces.</p>`,
            },
            {
                h: 'Least common multiple (LCM)',
                html: R`
                <p>The <strong>LCM</strong> is the smallest number that is a multiple of both. Two ways:</p>
                <ol>
                    <li><strong>List multiples of the larger number</strong> until one is divisible by the smaller.
                        LCM of 8 and 12: 12 (no), 24 (yes) → 24.</li>
                    <li><strong>Prime factorizations</strong>: take every prime that appears, with the <em>larger</em> power.
                        \(8=2^3\), \(12=2^2\times3\), so LCM \(=2^3\times3=24\).</li>
                </ol>
                <div class="ca-key"><strong>When is a word problem about the LCM?</strong> When things repeat on different
                   cycles and you want them to happen <em>together again</em>, or you want the <strong>smallest</strong>
                   number that can be split evenly in several ways.</div>
                <div class="ca-formula">For two numbers: \(\text{GCF}\times\text{LCM} = a\times b\). &nbsp;
                   (\(4\times24 = 8\times12 = 96\))</div>
                <div class="ca-warn">This product rule works for <strong>two</strong> numbers only. For three numbers, find
                   the LCM step by step: \(\text{LCM}(4,6,10)=\text{LCM}(12,10)=60\), not \(4\times6\times10\).</div>`,
            },
            {
                h: 'Counting multiples in a range',
                html: R`
                <p>How many multiples of 7 are there from 1 to 200? They are \(7\times1, 7\times2, \dots, 7\times28\)
                   (since \(7\times28=196\) and \(7\times29=203\) is too big). So there are \(200\div7=28\) remainder 4 → <strong>28</strong>.</p>
                <div class="ca-formula">Multiples of \(k\) from 1 to \(N\): the whole-number part of \(N\div k\).<br>
                   Multiples of \(k\) from \(A\) to \(B\): (multiples up to \(B\)) − (multiples up to \(A-1\)).</div>
                <p>From 50 to 200: \(28 - 7 = 21\) multiples of 7 (there are 7 multiples of 7 up to 49).</p>
                <p><strong>Multiples of 3 <em>and</em> 5</strong> are exactly the multiples of their LCM, 15.
                   <strong>Multiples of 3 <em>or</em> 5</strong>: add the two counts, then subtract the ones counted twice:</p>
                ${F.row(venn(3, 5, 30))}
                <p>From 1 to 30: \(10 + 6 - 2 = 14\) numbers are multiples of 3 or 5, so \(30-14=16\) are multiples of neither.</p>
                <div class="ca-warn"><strong>Use the LCM, not the product.</strong> Numbers divisible by both 4 and 6 are the
                   multiples of 12 — not of 24. (12 itself is divisible by 4 and by 6!)</div>`,
            },
            {
                h: 'Remainder puzzles',
                html: R`
                <p><strong>Divisible by several numbers.</strong> A number divisible by 3, 4 and 7 is a multiple of
                   \(\text{LCM}(3,4,7)=84\): 84, 168, 252, 336, 420, … The one between 300 and 400 is 336.</p>
                <p><strong>Same remainder.</strong> Eggs are packed in boxes of 2, 3, 4, 5 or 6, and every time exactly 1 egg
                   is left over. Take that 1 egg away: the rest is a multiple of 2, 3, 4, 5 and 6, so a multiple of
                   their LCM, 60. The fewest eggs (more than 1) is \(60+1=61\).</p>
                <div class="ca-key">Same remainder \(r\) for every divisor → the number is \(\text{LCM}+r\)
                   (or \(2\times\text{LCM}+r\), \(3\times\text{LCM}+r\), …).</div>
                <p><strong>Always one short.</strong> Divided by 3 leaves 2, by 4 leaves 3, by 5 leaves 4. Add 1 and every
                   division comes out exact! So the number is \(\text{LCM}(3,4,5)-1=59\).</p>
                <p><strong>Different remainders.</strong> Leaves 1 when divided by 4 and 2 when divided by 5? List the
                   numbers that work for the <em>bigger</em> divisor — 2, 7, 12, 17, 22, … — and test each with the other:
                   17 = 4×4+1 works. The next ones are 20 apart (the LCM): 37, 57, 77, …</p>
                <div class="ca-tip">After you find one answer, every other answer differs from it by a multiple of the LCM.
                   Use that to find answers in a given range.</div>`,
            },
        ],

        summary: [
            { topic: 'Factors', points: [
                'List factor pairs from 1 upward; stop when the partners meet.',
                R`\(n=p^a q^b r^c\) has \((a+1)(b+1)(c+1)\) factors.`,
                'Only perfect squares have an odd number of factors.',
            ] },
            { topic: 'GCF and LCM', points: [
                'GCF: shared primes, smaller powers. Equal groups, largest pieces, no leftovers.',
                'LCM: all primes, larger powers. Together again, smallest number that…',
                R`Two numbers: \(\text{GCF}\times\text{LCM}=a\times b\).`,
            ] },
            { topic: 'Counting and remainders', points: [
                R`Multiples of \(k\) up to \(N\): whole part of \(N\div k\).`,
                'Both a and b → multiples of LCM; a or b → add, subtract both.',
                'Same remainder r → LCM + r; always one short → LCM − 1.',
            ] },
        ],

        examples: [
            {
                title: 'How many factors?',
                q: 'How many positive factors does 72 have?',
                steps: [
                    R`List the pairs: \(1\times72,\ 2\times36,\ 3\times24,\ 4\times18,\ 6\times12,\ 8\times9\).`,
                    R`The next number to try, 9, is already in a pair, so we are done: \(6\times2=12\) factors.`,
                    R`Check with primes: \(72=2^3\times3^2\), so \((3+1)(2+1)=12\).`,
                ],
                answer: '12',
            },
            {
                title: 'Equal pieces, as long as possible',
                q: 'A red ribbon is 84 cm long and a blue ribbon is 126 cm long. Both are cut into pieces that are all the same length, as long as possible, with nothing left over. How many pieces are there in all?',
                steps: [
                    R`The piece length must divide 84 and 126, and be as large as possible: it is the GCF.`,
                    R`\(84=2^2\times3\times7\), \(126=2\times3^2\times7\). GCF \(=2\times3\times7=42\) cm.`,
                    R`Pieces: \(84\div42+126\div42=2+3=5\).`,
                ],
                answer: '5 pieces',
            },
            {
                title: 'Blinking together',
                q: 'One light blinks every 8 seconds and another every 12 seconds. They blink together right now. How many more times will they blink together in the next 3 minutes?',
                steps: [
                    R`They blink together every LCM(8, 12) = 24 seconds.`,
                    R`3 minutes = 180 seconds. \(180\div24=7\) remainder 12.`,
                    R`So they blink together at 24, 48, …, 168 seconds: 7 more times.`,
                ],
                answer: '7',
            },
            {
                title: 'Multiples of 4 or 6',
                q: 'How many whole numbers from 1 to 200 are divisible by 4 or by 6 (or both)?',
                steps: [
                    R`Multiples of 4: \(200\div4=50\). Multiples of 6: \(200\div6=33\) remainder 2 → 33.`,
                    R`Both 4 and 6 means a multiple of LCM(4, 6) = 12: \(200\div12=16\) remainder 8 → 16.`,
                    R`These 16 were counted twice: \(50+33-16=67\).`,
                ],
                answer: '67',
            },
            {
                title: 'Always one left over',
                q: 'When the students in a club line up in rows of 2, 3, 4, 5 or 6, there is always exactly 1 student left over. There are fewer than 100 students and more than 1. How many are there?',
                steps: [
                    R`Without the extra student, the number is a multiple of 2, 3, 4, 5 and 6.`,
                    R`LCM(2, 3, 4, 5, 6): \(4=2^2\), \(3\), \(5\) → \(2^2\times3\times5=60\).`,
                    R`So the club has \(60k+1\) students: 61, 121, … Only 61 is under 100.`,
                ],
                answer: '61',
            },
            {
                title: 'Different remainders',
                q: 'A number between 100 and 130 leaves a remainder of 1 when divided by 4 and a remainder of 2 when divided by 5. What is it?',
                steps: [
                    R`Remainder 2 when divided by 5: 2, 7, 12, 17, …`,
                    R`Test with 4: 2 (rem 2), 7 (rem 3), 12 (rem 0), 17 (rem 1) ✓. So 17 works.`,
                    R`The answers repeat every LCM(4, 5) = 20: 17, 37, 57, 77, 97, 117, …`,
                    R`The one between 100 and 130 is 117. Check: \(117=4\times29+1=5\times23+2\).`,
                ],
                answer: '117',
            },
        ],

        practice: [
            {
                id: 'count-factors', name: 'How many factors?', level: 1,
                gen(rng) {
                    let n;
                    do n = rng.int(12, 100); while (tau(n) < 4);
                    const d = tau(n);
                    const [q, unit] = rng.pick([
                        [`How many positive factors does ${n} have?`, 'factors'],
                        [`How many different whole numbers divide ${n} with no remainder?`, ''],
                        [`${n} chairs are set out in equal rows (one row of ${n} chairs counts, and so do ${n} rows of one chair). How many different numbers of rows are possible?`, ''],
                        [`${rng.pick(NAMES)} has ${n} stickers and wants to share all of them equally among some friends, with none left over. Counting "1 friend" and "${n} friends", how many different numbers of friends could share them?`, ''],
                        [`How many different rectangles with whole-number sides and area ${n} square units can be drawn? (A 2 by 3 and a 3 by 2 rectangle count as the same.)`, 'rectangles'],
                    ]);
                    const rect = unit === 'rectangles';
                    const ans = rect ? Math.ceil(d / 2) : d;
                    return mk(q, CA.num(ans, unit), rect
                        ? R`Each rectangle is a factor pair: ${pairs(n)} — ${ans} rectangles.`
                        : R`Factor pairs: ${pairs(n)}. That is ${d} factors${CA.isSquare(n) ? ' (the square pair is counted once)' : ''}.`,
                    { type: rect ? 'rect' : 'tau', n });
                },
            },
            {
                id: 'gcf-basic', name: 'Greatest common factor', level: 1,
                gen(rng) {
                    let g, x, y;
                    do { g = rng.int(2, 18); x = rng.int(2, 9); y = rng.int(2, 11); } while (x === y || CA.gcd(x, y) !== 1 || g * Math.max(x, y) > 150);
                    const a = g * x, b = g * y;
                    const q = rng.pick([
                        `What is the greatest common factor of ${a} and ${b}?`,
                        `What is the largest whole number that divides both ${a} and ${b} with no remainder?`,
                        `What is the GCF of ${a} and ${b}?`,
                    ]);
                    return mk(q, CA.num(g),
                        R`\(${a}=${ftex(a)}\) and \(${b}=${ftex(b)}\). Shared primes, smaller powers: GCF \(=${g}\). Check: \(${a}\div${g}=${x}\), \(${b}\div${g}=${y}\), and ${x} and ${y} share no factor.`,
                        { type: 'gcf', nums: [a, b] });
                },
            },
            {
                id: 'lcm-basic', name: 'Least common multiple', level: 1,
                gen(rng) {
                    const three = rng.bool(0.4);
                    let nums;
                    do {
                        nums = three ? [rng.int(2, 12), rng.int(3, 15), rng.int(4, 18)] : [rng.int(3, 16), rng.int(4, 24)];
                    } while (new Set(nums).size < nums.length || lcmAll(nums) > 360 || lcmAll(nums) === Math.max(...nums) || lcmAll(nums) === nums.reduce((s, v) => s * v, 1) && !three && rng.bool(0.5));
                    nums.sort((a, b) => a - b);
                    const L = lcmAll(nums);
                    const q = rng.pick([
                        `What is the least common multiple of ${list(nums)}?`,
                        `What is the smallest positive whole number that is a multiple of ${list(nums)}?`,
                        `What is the LCM of ${list(nums)}?`,
                    ]);
                    return mk(q, CA.num(L),
                        R`Prime factors: ${nums.map(v => R`\(${v}=${ftex(v)}\)`).join(', ')}. Take every prime with its largest power: LCM \(=${ftex(L)}=${L}\).`,
                        { type: 'lcm', nums });
                },
            },
            {
                id: 'multiples-in-range', name: 'Multiples in a range', level: 1,
                gen(rng) {
                    const k = rng.int(3, 15), A = rng.int(10, 120), B = rng.int(A + 80, 600);
                    const n = countMult(k, A, B), up = Math.floor(B / k), low = Math.floor((A - 1) / k);
                    const q = rng.pick([
                        `How many multiples of ${k} are there from ${A} to ${B}, inclusive?`,
                        `How many whole numbers from ${A} to ${B} (including both) are divisible by ${k}?`,
                        `Tickets are numbered ${A} to ${B}. Every ticket whose number is a multiple of ${k} wins a prize. How many tickets win?`,
                        `A road has mile markers numbered ${A} through ${B}. There is a rest stop at every marker that is a multiple of ${k}. How many rest stops are there?`,
                    ]);
                    return mk(q, CA.num(n),
                        R`Multiples of ${k} up to ${B}: \(${B}\div${k}\) → ${up}. Up to ${A - 1}: \(${A - 1}\div${k}\) → ${low}. So \(${up}-${low}=${n}\).`,
                        { type: 'range', k, A, B });
                },
            },
            {
                id: 'divisible-by-all', name: 'Divisible by all of them', level: 1,
                gen(rng) {
                    for (;;) {
                        const nums = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 12], 3).sort((a, b) => a - b);
                        const L = lcmAll(nums);
                        if (L < 30 || L > 420 || L === nums[2]) continue;
                        const kind = rng.int(0, 2);
                        if (kind === 0) {
                            const lo = rng.pick([100, 200, 300, 400, 500, 600, 700, 800]), hi = lo + 100;
                            const hits = []; for (let v = lo + 1; v < hi; v++) if (v % L === 0) hits.push(v);
                            if (hits.length !== 1) continue;
                            if (L === 105 && lo === 200) continue;   // AVOID: a class sample problem (3, 5, 7 between 200 and 300)
                            return mk(`What number between ${lo} and ${hi} is divisible by ${list(nums)}?`, CA.num(hits[0]),
                                R`It must be a multiple of LCM\((${nums.join(', ')})=${L}\). Multiples near there: ${[-1, 0, 1].map(t => hits[0] + t * L).filter(v => v > 0).join(', ')}. Only ${hits[0]} is between ${lo} and ${hi}.`,
                                { type: 'allInRange', nums, lo, hi });
                        }
                        const X = rng.int(50, 600);
                        const ans = (Math.floor(X / L) + 1) * L;
                        if (kind === 1) return mk(`What is the smallest number greater than ${X} that is divisible by ${list(nums)}?`, CA.num(ans),
                            R`It is a multiple of LCM\((${nums.join(', ')})=${L}\). \(${X}\div${L}\) → ${Math.floor(X / L)}, so the next multiple is \(${L}\times${ans / L}=${ans}\).`,
                            { type: 'allAbove', nums, X });
                        const top = rng.pick([100, 200, 500, 1000]);
                        if (top < L) continue;
                        const big = Math.floor((top - 1) / L) * L;
                        if (big <= 0) continue;
                        return mk(`What is the largest number less than ${top} that is divisible by ${list(nums)}?`, CA.num(big),
                            R`It is a multiple of LCM\((${nums.join(', ')})=${L}\). The largest multiple of ${L} below ${top} is \(${L}\times${big / L}=${big}\).`,
                            { type: 'allBelow', nums, top });
                    }
                },
            },
            {
                id: 'count-factors-big', name: 'Counting factors with primes', level: 2,
                gen(rng) {
                    for (;;) {
                        const n = rng.int(100, 1000), f = factorize(n), d = tau(n);
                        if (d < 10 || f.length < 2) continue;
                        const kind = rng.pick(['all', 'all', 'odd', 'even']);
                        const exps = f.map(([, e]) => `(${e}+1)`).join(R`\times`);
                        if (kind === 'all') return mk(`How many positive factors does ${n} have?`, CA.num(d),
                            R`\(${n}=${ftex(n)}\), so it has \(${exps}=${d}\) factors.`, { type: 'tau', n });
                        if (n % 2) continue;
                        let odd = n; while (odd % 2 === 0) odd /= 2;
                        const dOdd = tau(odd);
                        if (dOdd < 2) continue;
                        if (kind === 'odd') return mk(`How many of the positive factors of ${n} are odd?`, CA.num(dOdd),
                            R`\(${n}=${ftex(n)}\). An odd factor uses no 2s, so it is a factor of \(${odd}${odd > 1 && ftex(odd) !== String(odd) ? `=${ftex(odd)}` : ''}\), which has ${dOdd} factors.`, { type: 'odd', n });
                        return mk(`How many of the positive factors of ${n} are even?`, CA.num(d - dOdd),
                            R`\(${n}=${ftex(n)}\) has \(${exps}=${d}\) factors. The odd ones are the factors of ${odd}: ${dOdd} of them. Even: \(${d}-${dOdd}=${d - dOdd}\).`, { type: 'even', n });
                    }
                },
            },
            {
                id: 'gcf-word', name: 'GCF word problems', level: 2,
                gen(rng) {
                    let g, x, y;
                    do { g = rng.int(3, 24); x = rng.int(2, 7); y = rng.int(3, 9); } while (x === y || CA.gcd(x, y) !== 1 || g * y > 200);
                    const a = g * x, b = g * y, who = rng.pick(NAMES);
                    const kind = rng.int(0, 4);
                    const why = R`GCF(${a}, ${b}): \(${a}=${ftex(a)}\), \(${b}=${ftex(b)}\) → ${g}.`;
                    if (kind === 0) {
                        const [p, q2] = rng.pick([['red beads', 'blue beads'], ['pencils', 'erasers'], ['apples', 'oranges'], ['granola bars', 'juice boxes']]);
                        return mk(`${who} has ${a} ${p} and ${b} ${q2}. ${who} puts them into identical gift bags so that every bag has the same number of ${p} and the same number of ${q2}, with nothing left over. What is the greatest number of bags ${who} can make?`,
                            CA.num(g, 'bags'), `${why} So ${g} bags, each with ${x} ${p} and ${y} ${q2}.`, { type: 'gcf', nums: [a, b], topic: 'gw0' });
                    }
                    if (kind === 1) {
                        const [p, q2] = rng.pick([['boys', 'girls'], ['fourth graders', 'fifth graders'], ['violinists', 'drummers']]);
                        return mk(`A coach splits ${a} ${p} and ${b} ${q2} into teams. Every team has the same number of ${p} and the same number of ${q2}, and everyone is on a team. If the coach makes as many teams as possible, how many players are on each team?`,
                            CA.num(x + y, 'players'), R`${why} So ${g} teams, each with ${x} ${p} and ${y} ${q2}: \(${x}+${y}=${x + y}\) players.`, { type: 'gcfSum', nums: [a, b], topic: 'gw1' });
                    }
                    if (kind === 2) {
                        const u = rng.pick(['cm', 'inches', 'feet']);
                        return mk(`Two ropes are ${a} ${u} and ${b} ${u} long. Both are cut into pieces that are all the same length, as long as possible, with nothing wasted. How many pieces are there in all?`,
                            CA.num(x + y, 'pieces'), R`${why} Each piece is ${g} ${u}: \(${a}\div${g}+${b}\div${g}=${x}+${y}=${x + y}\) pieces.`, { type: 'gcfSum', nums: [a, b], topic: 'gw2' });
                    }
                    if (kind === 3) {
                        return mk(`A rectangular floor is ${a} feet by ${b} feet. It is covered exactly with identical square tiles, as large as possible (whole number of feet on each side). How many tiles are needed?`,
                            CA.num(x * y, 'tiles'), R`${why} The tiles are ${g} ft by ${g} ft: \(${x}\times${y}=${x * y}\) tiles.`, { type: 'gcfProd', nums: [a, b], topic: 'gw3' });
                    }
                    const zs = [5, 7, 11, 13].filter(z => z !== x && z !== y && g * z <= 300);
                    if (!zs.length) return this.gen(rng);
                    const c = g * rng.pick(zs), nums = [a, b, c];
                    return mk(`A baker has ${a} chocolate, ${b} vanilla and ${c} lemon cupcakes. She packs them into boxes so that every box has the same mix and every cupcake is used. What is the greatest number of boxes she can fill?`,
                        CA.num(gcdAll(nums), 'boxes'), R`GCF of ${a}, ${b} and ${c}: \(${a}=${ftex(a)}\), \(${b}=${ftex(b)}\), \(${c}=${ftex(c)}\) → ${gcdAll(nums)} boxes.`, { type: 'gcf', nums, topic: 'gw4' });
                },
            },
            {
                id: 'lcm-word', name: 'LCM word problems', level: 2,
                gen(rng) {
                    let a, b;
                    do { a = rng.int(4, 18); b = rng.int(a + 1, 25); } while (CA.lcm(a, b) === b || CA.lcm(a, b) > 180 || CA.gcd(a, b) === 1 && rng.bool(0.5));
                    const L = CA.lcm(a, b), why = R`LCM(${a}, ${b}): \(${a}=${ftex(a)}\), \(${b}=${ftex(b)}\) → ${L}.`;
                    const kind = rng.int(0, 4);
                    if (kind === 0) {
                        const T = L * rng.int(3, 9) + rng.int(1, L - 1), Tm = T;
                        return mk(`A red light flashes every ${a} seconds and a green light every ${b} seconds. They flash together at the start. How many more times will they flash together in the next ${Tm} seconds?`,
                            CA.num(Math.floor(T / L)), `${why} They flash together every ${L} s. \\(${T}\\div${L}\\) → ${Math.floor(T / L)} more times.`, { type: 'lcmCount', nums: [a, b], T, topic: 'lw0' });
                    }
                    if (kind === 1) {
                        return mk(`Two buses leave the same stop together at 7:00 A.M. One returns to the stop every ${a} minutes, the other every ${b} minutes. How many minutes after 7:00 A.M. will they next be at the stop together?`,
                            CA.num(L, 'minutes'), why, { type: 'lcm', nums: [a, b], topic: 'lw1' });
                    }
                    if (kind === 2) {
                        const [x, y, z] = rng.pick([['Hot dogs', 'buns'], ['Plates', 'cups'], ['Forks', 'spoons']].map(t => [...t, t[0].toLowerCase()]));
                        return mk(`${x} come in packs of ${a} and ${y} in packs of ${b}. What is the fewest packs of ${z} you must buy to have exactly the same number of ${z} and ${y}?`,
                            CA.num(L / a, 'packs'), `${why} You need ${L} of each: \\(${L}\\div${a}=${L / a}\\) packs of ${z}.`, { type: 'lcmDiv', nums: [a, b], topic: 'lw2' });
                    }
                    if (kind === 3) {
                        const [p, q2] = rng.sample(NAMES, 2);
                        return mk(`${p} walks once around a park trail in ${a} minutes and ${q2} in ${b} minutes. They start together at the gate and keep walking around. When they are first back at the gate together, how many times around has ${p} walked?`,
                            CA.num(L / a, 'times'), `${why} After ${L} minutes: ${p} has walked around \\(${L}\\div${a}=${L / a}\\) times.`, { type: 'lcmDiv', nums: [a, b], topic: 'lw3' });
                    }
                    let nums;
                    do nums = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15], 3).sort((u, v) => u - v); while (lcmAll(nums) < 24 || lcmAll(nums) > 360 || lcmAll(nums) === nums[2]);
                    const L3 = lcmAll(nums);
                    return mk(`What is the smallest number of marbles that could be shared equally, with none left over, among ${nums.slice(0, -1).map(v => `${v} children`).join(', ')} or ${nums[nums.length - 1]} children?`,
                        CA.num(L3, 'marbles'), R`LCM of ${nums.join(', ')}: ${nums.map(v => R`\(${v}=${ftex(v)}\)`).join(', ')} → \(${ftex(L3)}=${L3}\).`, { type: 'lcm', nums, topic: 'lw4' });
                },
            },
            {
                id: 'or-and-neither', name: 'Both, either or neither', level: 2,
                gen(rng) {
                    let a, b;
                    do { a = rng.int(2, 9); b = rng.int(a + 1, 12); } while (b % a === 0);
                    const N = rng.int(5, 30) * 10 + rng.pick([0, 0, 3, 7]);
                    const L = CA.lcm(a, b), na = Math.floor(N / a), nb = Math.floor(N / b), nl = Math.floor(N / L);
                    const kind = rng.pick(['or', 'and', 'neither', 'only']);
                    const base = R`Up to ${N}: multiples of ${a}: ${na}; of ${b}: ${nb}; of both (multiples of LCM ${L}): ${nl}.`;
                    if (kind === 'or') return mk(`How many whole numbers from 1 to ${N} are divisible by ${a} or by ${b} (or both)?`, CA.num(na + nb - nl),
                        `${base} \\(${na}+${nb}-${nl}=${na + nb - nl}\\).`, { type: 'or', a, b, N });
                    if (kind === 'and') return mk(`How many whole numbers from 1 to ${N} are divisible by both ${a} and ${b}?`, CA.num(nl),
                        R`Divisible by both means a multiple of LCM(${a}, ${b}) = ${L}. \(${N}\div${L}\) → ${nl}.`, { type: 'and', a, b, N });
                    if (kind === 'neither') return mk(`How many whole numbers from 1 to ${N} are divisible by neither ${a} nor ${b}?`, CA.num(N - (na + nb - nl)),
                        `${base} Divisible by at least one: \\(${na}+${nb}-${nl}=${na + nb - nl}\\). Neither: \\(${N}-${na + nb - nl}=${N - na - nb + nl}\\).`, { type: 'neither', a, b, N });
                    return mk(`How many whole numbers from 1 to ${N} are divisible by ${a} but not by ${b}?`, CA.num(na - nl),
                        `${base} Remove the ones also divisible by ${b}: \\(${na}-${nl}=${na - nl}\\).`, { type: 'only', a, b, N });
                },
            },
            {
                id: 'same-remainder', name: 'Same remainder every time', level: 2,
                gen(rng) {
                    for (;;) {
                        const nums = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 12], rng.pick([2, 3, 3])).sort((a, b) => a - b);
                        const L = lcmAll(nums), r = rng.int(1, nums[0] - 1 || 1);
                        if (r >= nums[0] || L < 12 || L > 360) continue;
                        const thing = rng.pick([['eggs', 'boxes of'], ['students', 'rows of'], ['cards', 'piles of'], ['stamps', 'pages of']]);
                        const story = `When some ${thing[0]} are put into ${thing[1]} ${orList(nums)}, there ${r === 1 ? 'is' : 'are'} always exactly ${r} ${r === 1 ? thing[0].replace(/s$/, '') : thing[0]} left over.`;
                        if (rng.bool()) {
                            return mk(`${story} What is the smallest possible number of ${thing[0]} (more than ${r})?`, CA.num(L + r),
                                R`Take away the ${r} left over: the rest is a multiple of LCM(${nums.join(', ')}) = ${L}. Smallest: \(${L}+${r}=${L + r}\).`,
                                { type: 'sameRem', nums, r, lo: r + 1, hi: L + r, topic: `lcm${L}` });
                        }
                        const k = rng.int(2, 6), lo = k * L + r - rng.int(1, L - 2), hi = lo + L - 1;
                        if (lo <= r) continue;
                        return mk(`${story} There are between ${lo} and ${hi} ${thing[0]}. How many are there?`, CA.num(k * L + r),
                            R`The number is a multiple of LCM(${nums.join(', ')}) = ${L}, plus ${r}: ${L + r}, ${2 * L + r}, ${3 * L + r}, … The one between ${lo} and ${hi} is \(${k}\times${L}+${r}=${k * L + r}\).`,
                            { type: 'sameRem', nums, r, lo, hi, topic: `lcm${L}` });
                    }
                },
            },
            {
                id: 'gcf-lcm-product', name: 'GCF × LCM = product', level: 2,
                gen(rng) {
                    let g, x, y;
                    do { g = rng.int(2, 15); x = rng.int(2, 9); y = rng.int(2, 11); } while (x === y || CA.gcd(x, y) !== 1);
                    const a = g * x, b = g * y, L = g * x * y;
                    const kind = rng.int(0, 2);
                    if (kind === 0) return mk(`The greatest common factor of two numbers is ${g} and their least common multiple is ${L}. One of the numbers is ${a}. What is the other number?`,
                        CA.num(b), R`GCF × LCM = product of the two numbers: \(${g}\times${L}=${g * L}\). Other number: \(${g * L}\div${a}=${b}\).`, { type: 'other', g, L, a, b });
                    if (kind === 1) return mk(`Two numbers have a product of ${a * b} and a greatest common factor of ${g}. What is their least common multiple?`,
                        CA.num(L), R`GCF × LCM = product, so LCM \(=${a * b}\div${g}=${L}\).`, { type: 'lcmFromProd', g, L, a, b });
                    return mk(`Two numbers have a product of ${a * b} and a least common multiple of ${L}. What is their greatest common factor?`,
                        CA.num(g), R`GCF × LCM = product, so GCF \(=${a * b}\div${L}=${g}\).`, { type: 'gcfFromProd', g, L, a, b });
                },
            },
            {
                id: 'one-short', name: 'Always one short', level: 3,
                gen(rng) {
                    for (;;) {
                        const nums = rng.sample([3, 4, 5, 6, 7, 8, 9, 10, 12], rng.pick([3, 3, 4])).sort((a, b) => a - b);
                        const L = lcmAll(nums), d = rng.pick([1, 1, 1, 2]);
                        if (L < 30 || L > 840 || d >= nums[0]) continue;
                        const conds = nums.map(v => `by ${v} the remainder is ${v - d}`).join(', ');
                        const kind = rng.int(0, 2);
                        if (kind === 0) return mk(`When a whole number is divided ${conds.replace(/, ([^,]*)$/, ' and $1')}. What is the smallest such number?`,
                            CA.num(L - d), R`Add ${d} and every division is exact, so the number + ${d} is a multiple of LCM(${nums.join(', ')}) = ${L}. Smallest: \(${L}-${d}=${L - d}\).`,
                            { type: 'short', nums, d, mode: 'min', topic: `lcm${L}` });
                        if (kind === 1) {
                            const top = rng.pick([1000, 2000, 5000]);
                            if (top / L < 2) continue;
                            const cnt = Math.floor((top + d) / L);
                            const cntBelow = Array.from({ length: cnt + 1 }, (_, i) => (i + 1) * L - d).filter(v => v < top).length;
                            return mk(`How many whole numbers less than ${top} leave a remainder of ${nums.map(v => v - d).join(', ')} when divided by ${nums.join(', ')} respectively?`,
                                CA.num(cntBelow), R`Each such number is ${d} less than a multiple of LCM(${nums.join(', ')}) = ${L}: ${L - d}, ${2 * L - d}, … The largest below ${top} is \(${cntBelow}\times${L}-${d}=${cntBelow * L - d}\), so there are ${cntBelow}.`,
                                { type: 'short', nums, d, mode: 'count', top, topic: `lcm${L}` });
                        }
                        const big = Math.floor((1000 + d - 1) / L) * L - d;
                        if (big < 100) continue;
                        return mk(`What is the largest three-digit number that leaves a remainder of ${nums.map(v => v - d).join(', ')} when divided by ${nums.join(', ')} respectively?`,
                            CA.num(big), R`The number + ${d} is a multiple of LCM(${nums.join(', ')}) = ${L}. The largest multiple of ${L} not above ${999 + d} is ${big + d}, so the number is \(${big + d}-${d}=${big}\).`,
                            { type: 'short', nums, d, mode: 'max3', topic: `lcm${L}` });
                    }
                },
            },
            {
                id: 'mixed-remainders', name: 'Different remainders', level: 3,
                gen(rng) {
                    for (;;) {
                        const a = rng.int(3, 9), b = rng.int(a + 1, 13);
                        if (CA.gcd(a, b) !== 1) continue;
                        const r1 = rng.int(1, a - 1), r2 = rng.int(1, b - 1);
                        if (a - r1 === b - r2 || r1 === r2) continue;     // those are the easier "same" types
                        const L = a * b;
                        let first = r2; while (first % a !== r1) first += b;
                        const seq = []; for (let v = r2; v <= first; v += b) seq.push(v);
                        const kind = rng.int(0, 2);
                        const base = R`Numbers with remainder ${r2} when divided by ${b}: ${seq.join(', ')}. The first with remainder ${r1} when divided by ${a} is ${first}. Answers repeat every LCM = ${L}`;
                        if (kind === 0 && first === r2) continue;     // too easy: the first candidate already works
                        if (kind === 0) return mk(`What is the smallest positive whole number that leaves a remainder of ${r1} when divided by ${a} and a remainder of ${r2} when divided by ${b}?`,
                            CA.num(first), base + '.', { type: 'crt', a, r1, b, r2, mode: 'min' });
                        if (kind === 1) {
                            const lo = rng.pick([100, 200, 300, 500]), hi = lo + L - 1;
                            const v = first + Math.ceil((lo - first) / L) * L;
                            return mk(`A number between ${lo} and ${hi} leaves a remainder of ${r1} when divided by ${a} and a remainder of ${r2} when divided by ${b}. What is the number?`,
                                CA.num(v), base + R`: ${first}, ${first + L}, ${first + 2 * L}, … The one between ${lo} and ${hi} is ${v}.`, { type: 'crt', a, r1, b, r2, mode: 'range', lo, hi });
                        }
                        const N = rng.pick([100, 150, 200, 250, 300]);
                        const cnt = first <= N ? Math.floor((N - first) / L) + 1 : 0;
                        if (cnt < 2) continue;
                        const story = rng.pick([
                            `How many whole numbers from 1 to ${N} leave a remainder of ${r1} when divided by ${a} and a remainder of ${r2} when divided by ${b}?`,
                            `A pile has at most ${N} coins. Sharing them among ${a} people leaves ${r1} over; sharing them among ${b} people leaves ${r2} over. How many different sizes could the pile be?`,
                        ]);
                        return mk(story, CA.num(cnt), base + R`: ${first}, ${first + L}, …, up to \(${first}+${cnt - 1}\times${L}=${first + (cnt - 1) * L}\). That is ${cnt} numbers.`,
                            { type: 'crt', a, r1, b, r2, mode: 'count', N });
                    }
                },
            },
            {
                id: 'odd-factor-count', name: 'Squares, lockers and special factor counts', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const N = rng.int(30, 600), s = Math.floor(Math.sqrt(N));
                        return mk(`How many whole numbers from 1 to ${N} have an odd number of factors?`, CA.num(s),
                            R`Only perfect squares have an odd number of factors. The squares up to ${N} are \(1^2, 2^2, \dots, ${s}^2=${s * s}\): ${s} of them.`, { type: 'oddTau', N });
                    }
                    if (kind === 1) {
                        const N = rng.int(30, 400), s = Math.floor(Math.sqrt(N));
                        return mk(`A school has ${N} closed lockers numbered 1 to ${N}, and ${N} students. Student 1 opens every locker. Student 2 changes every 2nd locker (closes it if open, opens it if closed), student 3 changes every 3rd locker, and so on, up to student ${N}. How many lockers are open at the end?`,
                            CA.num(s, 'lockers'), R`Locker \(n\) is changed once for each factor of \(n\). It ends open when that is odd — when \(n\) is a perfect square. Squares up to ${N}: ${s}.`, { type: 'oddTau', N });
                    }
                    if (kind === 2) {
                        const N = rng.int(60, 999);
                        const ps = []; for (let p = 2; p * p <= N; p++) if (isPrime(p)) ps.push(p);
                        return mk(`How many whole numbers from 1 to ${N} have exactly 3 factors?`, CA.num(ps.length),
                            R`A number with exactly 3 factors is the square of a prime (\(p^2\) has factors \(1, p, p^2\)). Primes with \(p^2\le${N}\): ${ps.join(', ')} — that is ${ps.length}.`, { type: 'tau3', N });
                    }
                    const k = rng.pick([4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18]), odd = rng.bool(0.3) && [4, 6, 8, 9].includes(k);
                    let n = 1; while (tau(n) !== k || (odd && n % 2 === 0)) n++;
                    return mk(`What is the smallest ${odd ? 'odd ' : ''}whole number that has exactly ${k} positive factors?`, CA.num(n),
                        R`\(${n}=${ftex(n)}\) has ${factorize(n).map(([, e]) => `(${e}+1)`).join(R`\(\times\)`)} = ${k} factors. To be small, give the biggest exponents to the smallest ${odd ? 'odd ' : ''}primes; every smaller ${odd ? 'odd ' : ''}number has a different count.`,
                        { type: 'smallestTau', k, odd });
                },
            },
        ],

        assignment: [
            ['count-factors', 3], ['gcf-basic', 3], ['lcm-basic', 3], ['multiples-in-range', 3], ['divisible-by-all', 3],
            ['count-factors-big', 4], ['gcf-word', 4], ['lcm-word', 4], ['or-and-neither', 4], ['same-remainder', 4], ['gcf-lcm-product', 3],
            ['one-short', 4], ['mixed-remainders', 4], ['odd-factor-count', 4],
        ],
    });
})();
