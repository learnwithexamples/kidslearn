/* Probability · Lesson 8: Conditional Probability & Two-Way Tables */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT, FILL, SHADE } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const showList = (a, max = 12) => (a.length > max ? `${a.slice(0, 5).join(', ')}, …, ${a[a.length - 1]}` : a.join(', '));
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** P(A | B) in TeX with word labels. */
    const Pg = (a, b) => R`P(\text{${a}}\mid\text{${b}})`;
    /** n/d, then "= reduced" only when it reduces. */
    const frEq = (n, d) => { const [a, b] = CA.reduce(n, d); return a === n ? fr(n, d) : R`\frac{${n}}{${d}}=${fr(n, d)}`; };

    // ── Two-way tables ───────────────────────────────────────────────────
    // Each context has row categories and column categories.  `l` is the
    // short table header, `d` finishes "the chosen <who> …".
    const CONTEXTS = [
        { who: 'student', intro: 'students were asked how they get to school', unit: 'students',
            rows: [{ l: 'Grade 6', d: 'is in Grade 6' }, { l: 'Grade 7', d: 'is in Grade 7' }, { l: 'Grade 8', d: 'is in Grade 8' }],
            cols: [{ l: 'Walk', d: 'walks to school' }, { l: 'Bus', d: 'takes the bus' }, { l: 'Car', d: 'comes by car' }] },
        { who: 'student', intro: 'students were asked whether they play a musical instrument', unit: 'students',
            rows: [{ l: 'Boys', d: 'is a boy' }, { l: 'Girls', d: 'is a girl' }],
            cols: [{ l: 'Plays', d: 'plays an instrument' }, { l: 'Does not', d: 'does not play an instrument' }] },
        { who: 'person', intro: 'people were asked for their favorite pet', unit: 'people',
            rows: [{ l: 'Adult', d: 'is an adult' }, { l: 'Teen', d: 'is a teen' }, { l: 'Child', d: 'is a child' }],
            cols: [{ l: 'Cat', d: 'prefers cats' }, { l: 'Dog', d: 'prefers dogs' }, { l: 'Fish', d: 'prefers fish' }] },
        { who: 'customer', intro: 'lunch orders at a café were recorded', unit: 'customers',
            rows: [{ l: 'Drink', d: 'ordered a drink' }, { l: 'No drink', d: 'did not order a drink' }],
            cols: [{ l: 'Pizza', d: 'ordered pizza' }, { l: 'Burger', d: 'ordered a burger' }, { l: 'Salad', d: 'ordered a salad' }] },
        { who: 'student', intro: 'students named their favorite sport', unit: 'students',
            rows: [{ l: 'Soccer', d: 'chose soccer' }, { l: 'Basketball', d: 'chose basketball' }, { l: 'Tennis', d: 'chose tennis' }],
            cols: [{ l: 'Boy', d: 'is a boy' }, { l: 'Girl', d: 'is a girl' }] },
        { who: 'student', intro: 'students were asked whether they own a phone', unit: 'students',
            rows: [{ l: 'Phone', d: 'owns a phone' }, { l: 'No phone', d: 'does not own a phone' }],
            cols: [{ l: 'Grade 6', d: 'is in Grade 6' }, { l: 'Grade 7', d: 'is in Grade 7' }, { l: 'Grade 8', d: 'is in Grade 8' }] },
        { who: 'plant', intro: 'plants in an experiment were tracked', unit: 'plants',
            rows: [{ l: 'Fertilizer', d: 'was given fertilizer' }, { l: 'None', d: 'was not given fertilizer' }],
            cols: [{ l: 'Flowered', d: 'flowered' }, { l: 'Did not', d: 'did not flower' }] },
        { who: 'loan', intro: 'library loans were sorted by type and day', unit: 'loans',
            rows: [{ l: 'Fiction', d: 'was a fiction book' }, { l: 'Nonfiction', d: 'was a nonfiction book' }, { l: 'Comic', d: 'was a comic' }],
            cols: [{ l: 'Weekday', d: 'was made on a weekday' }, { l: 'Weekend', d: 'was made on a weekend' }] },
        { who: 'student', intro: 'students were asked about breakfast, and their quiz results were noted', unit: 'students',
            rows: [{ l: 'Breakfast', d: 'ate breakfast' }, { l: 'No breakfast', d: 'skipped breakfast' }],
            cols: [{ l: 'Passed', d: 'passed the quiz' }, { l: 'Failed', d: 'failed the quiz' }] },
        { who: 'person', intro: 'people at a meeting were asked two questions', unit: 'people',
            rows: [{ l: 'Glasses', d: 'wears glasses' }, { l: 'No glasses', d: 'does not wear glasses' }],
            cols: [{ l: 'Left-handed', d: 'is left-handed' }, { l: 'Right-handed', d: 'is right-handed' }] },
        { who: 'visitor', intro: 'visitors to a museum were counted', unit: 'visitors',
            rows: [{ l: 'Member', d: 'is a member' }, { l: 'Not member', d: 'is not a member' }],
            cols: [{ l: 'Morning', d: 'came in the morning' }, { l: 'Afternoon', d: 'came in the afternoon' }, { l: 'Evening', d: 'came in the evening' }] },
    ];

    /** A random table: { ctx, rs, cs, n[i][j] } with nr rows and nc columns. */
    function makeTable(rng, opt = {}) {
        const ctx = opt.ctx || rng.pick(CONTEXTS);
        const nr = Math.min(opt.rows || rng.int(2, 3), ctx.rows.length), nc = Math.min(opt.cols || rng.int(2, 3), ctx.cols.length);
        const rs = ctx.rows.length === nr ? ctx.rows : rng.sample(ctx.rows, nr).sort((a, b) => ctx.rows.indexOf(a) - ctx.rows.indexOf(b));
        const cs = ctx.cols.length === nc ? ctx.cols : rng.sample(ctx.cols, nc).sort((a, b) => ctx.cols.indexOf(a) - ctx.cols.indexOf(b));
        const lo = opt.lo || 3, hi = opt.hi || 30;
        const n = rs.map(() => cs.map(() => rng.int(lo, hi)));
        return { ctx, rs, cs, n };
    }
    const rowT = (T, i) => sum(T.n[i]);
    const colT = (T, j) => sum(T.n.map(r => r[j]));
    const grand = T => sum(T.n.map(r => sum(r)));

    const CELL = 'border:1px solid #718096;padding:3px 8px;text-align:center';
    const HEAD = CELL + ';background:#f5f7ff;font-weight:bold';
    /**
     * HTML table with inline styles (works in print).  opt.totals adds a Total row
     * and column; opt.show(i, j) → text overrides any cell (i or j = -1 for totals).
     */
    function tableHTML(T, opt = {}) {
        const tot = opt.totals !== false;
        const cell = (i, j, v) => (opt.show && opt.show(i, j) != null ? opt.show(i, j) : v);
        let h = `<table style="border-collapse:collapse;margin:6px 0;font-size:0.92em"><tr><th style="${HEAD}"></th>`;
        h += T.cs.map(c => `<th style="${HEAD}">${c.l}</th>`).join('') + (tot ? `<th style="${HEAD}">Total</th>` : '') + '</tr>';
        T.rs.forEach((r, i) => {
            h += `<tr><th style="${HEAD}">${r.l}</th>` + T.cs.map((c, j) => `<td style="${CELL}">${cell(i, j, T.n[i][j])}</td>`).join('');
            h += (tot ? `<td style="${CELL}">${cell(i, -1, rowT(T, i))}</td>` : '') + '</tr>';
        });
        if (tot) h += `<tr><th style="${HEAD}">Total</th>` + T.cs.map((c, j) => `<td style="${CELL}">${cell(-1, j, colT(T, j))}</td>`).join('') + `<td style="${CELL}">${cell(-1, -1, grand(T))}</td></tr>`;
        return h + '</table>';
    }
    const intro = T => `The table shows the results when ${T.ctx.intro}.`;

    // ── Dice & deck ──────────────────────────────────────────────────────
    const DICE = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) DICE.push([a, b]);
    const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], SUITS = ['hearts', 'diamonds', 'clubs', 'spades'];
    const DECK = []; SUITS.forEach(s => RANKS.forEach(r => DECK.push({ r, s })));
    const isRed = c => c.s === 'hearts' || c.s === 'diamonds', isFace = c => ['J', 'Q', 'K'].includes(c.r), isNum = c => /^\d+$/.test(c.r);

    /** 6×6 grid of two-dice outcomes; `inB(a,b)` cells shaded, `inA(a,b)` also marked with a dot. */
    function diceGrid(inB, inA) {
        const s = 22, x0 = 38, y0 = 30;
        let body = F.text(x0 + 3 * s, 12, 'blue die', { size: 11 }) + F.text(10, y0 + 3 * s, 'red', { size: 11, anchor: 'middle' });
        for (let a = 1; a <= 6; a++) {
            body += F.text(x0 - 9, y0 + (a - 0.5) * s + 4, String(a), { size: 11 });
            body += F.text(x0 + (a - 0.5) * s, y0 - 5, String(a), { size: 11 });
            for (let b = 1; b <= 6; b++) {
                const x = x0 + (b - 1) * s, y = y0 + (a - 1) * s;
                body += F.rect(x, y, s, s, { fill: inB(a, b) ? SHADE : '#fff', stroke: INK, width: 0.8 });
                body += F.text(x + s / 2, y + s / 2 + 4, String(a + b), { size: 10, fill: inB(a, b) ? INK : '#a0aec0' });
                if (inA && inA(a, b) && inB(a, b)) body += F.circle(x + s / 2, y + s / 2, 9, { stroke: ACCENT, width: 1.8 });
            }
        }
        return F.svg(x0 + 6 * s + 8, y0 + 6 * s + 6, body, { label: 'two dice outcomes' });
    }

    /**
     * Frequency tree: root count, two first-level branches, each with two leaves.
     * b = [{ name, pct, count }, …]; leaves = [[{name, pct, count}, {…}], […]].  count may be '?'.
     */
    function freqTree(root, b, leaves) {
        const W = 300, H = 186;
        const rx = 34, ry = 93, mx = 150, my = [48, 138], lx = 262, ly = [[22, 72], [114, 164]];
        let body = '';
        const box = (x, y, t1, t2, hot) => {
            const w = 70;
            return F.rect(x - w / 2, y - 16, w, 32, { fill: hot ? '#fff3e6' : FILL, stroke: INK, width: 1 }) +
                F.text(x, y - 3, t1, { size: 10.5 }) + F.text(x, y + 11, t2, { size: 11, bold: true, fill: hot ? ACCENT : INK });
        };
        // A branch with its label set off to the outer side (above a rising line, below a falling one).
        const branch = (x1, y1, x2, y2, label) => {
            const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), up = dy < 0;
            const nx = (up ? dy : -dy) / L, ny = (up ? -dx : dx) / L;
            const mxx = (x1 + x2) / 2 + nx * 11, myy = (y1 + y2) / 2 + ny * 11 + 4;
            return F.line(x1, y1, x2, y2, { width: 1.2 }) + F.text(mxx, myy, label, { size: 10, fill: ACCENT });
        };
        b.forEach((br, k) => {
            body += branch(rx + 30, ry, mx - 35, my[k], br.pct);
            leaves[k].forEach((lf, t) => { body += branch(mx + 35, my[k], lx - 35, ly[k][t], lf.pct); });
        });
        body += F.rect(rx - 30, ry - 16, 60, 32, { fill: '#fff', stroke: INK, width: 1 }) + F.text(rx, ry - 3, root.name, { size: 10.5 }) + F.text(rx, ry + 11, String(root.count), { size: 11, bold: true });
        b.forEach((br, k) => { body += box(mx, my[k], br.name, String(br.count), false); });
        leaves.forEach((pair, k) => pair.forEach((lf, t) => { body += box(lx, ly[k][t], lf.name, String(lf.count), lf.hot); }));
        return F.svg(W, H, body, { label: 'frequency tree' });
    }

    // ── Number properties for the one-die / numbered-card problems ───────
    const PROPS = [
        { w: 'even', t: n => n % 2 === 0 }, { w: 'odd', t: n => n % 2 === 1 },
        { w: 'a prime number', t: isPrime }, { w: 'a multiple of 3', t: n => n % 3 === 0 },
        { w: 'a multiple of 4', t: n => n % 4 === 0 }, { w: 'a multiple of 5', t: n => n % 5 === 0 },
        { w: 'a perfect square', t: n => CA.isSquare(n) }, { w: 'a factor of 24', t: n => 24 % n === 0 },
        { w: 'a factor of 36', t: n => 36 % n === 0 },
    ];
    const cmpProps = k => [{ w: `greater than ${k}`, t: n => n > k }, { w: `less than ${k}`, t: n => n < k }, { w: `at least ${k}`, t: n => n >= k }, { w: `at most ${k}`, t: n => n <= k }];

    // Conditions and events on two dice (red a, blue b).
    const diceConds = rng => {
        const s = rng.int(4, 10), t = rng.int(7, 10), k = rng.int(1, 6);
        return [
            { w: `the sum is ${s}`, t: (a, b) => a + b === s },
            { w: `the sum is at least ${t}`, t: (a, b) => a + b >= t },
            { w: `the sum is even`, t: (a, b) => (a + b) % 2 === 0 },
            { w: `at least one die shows a ${k}`, t: (a, b) => a === k || b === k },
            { w: `the two dice show different numbers`, t: (a, b) => a !== b },
            { w: `the red die shows a ${k}`, t: (a) => a === k },
            { w: `the product of the numbers is even`, t: (a, b) => (a * b) % 2 === 0 },
            { w: `both dice show numbers greater than 2`, t: (a, b) => a > 2 && b > 2 },
        ];
    };
    const diceEvents = rng => {
        const s = rng.int(5, 9), k = rng.int(1, 6);
        return [
            { w: `at least one die shows a ${k}`, t: (a, b) => a === k || b === k },
            { w: `the dice show a double`, t: (a, b) => a === b },
            { w: `the sum is ${s}`, t: (a, b) => a + b === s },
            { w: `the red die shows the larger number`, t: (a, b) => a > b },
            { w: `the blue die shows a ${k}`, t: (a, b) => b === k },
            { w: `the product is odd`, t: (a, b) => (a * b) % 2 === 1 },
            { w: `the sum is a prime number`, t: (a, b) => isPrime(a + b) },
            { w: `both dice are even`, t: (a, b) => a % 2 === 0 && b % 2 === 0 },
        ];
    };

    // Conditions and events on one card from a standard deck.
    const cardConds = [
        { w: 'red', p: 'red cards', t: isRed }, { w: 'black', p: 'black cards', t: c => !isRed(c) }, { w: 'a heart', p: 'hearts', t: c => c.s === 'hearts' },
        { w: 'a spade', p: 'spades', t: c => c.s === 'spades' }, { w: 'a face card (J, Q or K)', p: 'face cards', t: isFace },
        { w: 'a number card (2 to 10)', p: 'number cards', t: isNum }, { w: 'not a club', p: 'cards that are not clubs', t: c => c.s !== 'clubs' },
        { w: 'an ace or a king', p: 'aces and kings', t: c => c.r === 'A' || c.r === 'K' }, { w: 'a king, queen or jack of a red suit', p: 'red face cards', t: c => isFace(c) && isRed(c) },
        { w: 'a card from 2 to 5', p: 'cards from 2 to 5', t: c => ['2', '3', '4', '5'].includes(c.r) },
    ];
    const cardEvents = [
        { w: 'a king', p: 'kings', t: c => c.r === 'K' }, { w: 'a heart', p: 'hearts', t: c => c.s === 'hearts' }, { w: 'red', p: 'red', t: isRed },
        { w: 'a face card', p: 'face cards', t: isFace }, { w: 'an ace', p: 'aces', t: c => c.r === 'A' }, { w: 'an even number card', p: 'even number cards', t: c => isNum(c) && Number(c.r) % 2 === 0 },
        { w: 'a diamond', p: 'diamonds', t: c => c.s === 'diamonds' }, { w: 'a queen or a jack', p: 'queens or jacks', t: c => c.r === 'Q' || c.r === 'J' },
        { w: 'a 7, 8 or 9', p: '7s, 8s or 9s', t: c => ['7', '8', '9'].includes(c.r) }, { w: 'the king of hearts', p: 'the king of hearts', t: c => c.r === 'K' && c.s === 'hearts' },
        { w: 'a black card', p: 'black', t: c => !isRed(c) }, { w: 'a 2 or a 3', p: '2s or 3s', t: c => c.r === '2' || c.r === '3' },
    ];

    // ── Percent contexts for the formula ─────────────────────────────────
    const FORMULA = [
        { pop: 'students at a school', one: 'student', B: 'play a sport', A: 'are in the band', Bs: 'plays a sport', As: 'is in the band' },
        { pop: 'families in a town', one: 'family', B: 'own a dog', A: 'own a cat', Bs: 'owns a dog', As: 'owns a cat' },
        { pop: 'visitors to a museum', one: 'visitor', B: 'buy their ticket online', A: 'visit the gift shop', Bs: 'buys their ticket online', As: 'visits the gift shop' },
        { pop: 'campers at a summer camp', one: 'camper', B: 'can swim', A: 'can paddle a canoe', Bs: 'can swim', As: 'can paddle a canoe' },
        { pop: 'shoppers at a store', one: 'shopper', B: 'use a coupon', A: 'pay by card', Bs: 'uses a coupon', As: 'pays by card' },
        { pop: 'members of a gym', one: 'member', B: 'go to yoga class', A: 'lift weights', Bs: 'goes to yoga class', As: 'lifts weights' },
        { pop: 'students in a grade', one: 'student', B: 'take Spanish', A: 'take art', Bs: 'takes Spanish', As: 'takes art' },
        { pop: 'people at a concert', one: 'person', B: 'arrive by train', A: 'buy a T-shirt', Bs: 'arrives by train', As: 'buys a T-shirt' },
    ];

    // ── Natural-frequency contexts (tests and detectors) ─────────────────
    const TESTS = [
        { subj: 'the person', pop: 'people', has: 'have a certain illness', hasS: 'has the illness', noS: 'does not have the illness', test: 'a screening test', pos: 'tests positive', neg: 'tests negative', posP: 'test positive', negP: 'test negative', yes: 'illness', nope: 'healthy', plus: 'positive', minus: 'negative' },
        { subj: 'the bag', pop: 'bags at an airport', has: 'contain a forbidden item', hasS: 'contains a forbidden item', noS: 'does not contain a forbidden item', test: 'a scanner', pos: 'is flagged by the scanner', neg: 'is not flagged', posP: 'are flagged', negP: 'are not flagged', yes: 'forbidden', nope: 'clean', plus: 'flagged', minus: 'not flagged' },
        { subj: 'the email', pop: 'emails', has: 'are spam', hasS: 'is spam', noS: 'is not spam', test: 'a spam filter', pos: 'is sent to the spam folder', neg: 'reaches the inbox', posP: 'are sent to the spam folder', negP: 'reach the inbox', yes: 'spam', nope: 'not spam', plus: 'to spam', minus: 'inbox' },
        { subj: 'the phone', pop: 'phones made in a factory', has: 'are faulty', hasS: 'is faulty', noS: 'is not faulty', test: 'a quality check', pos: 'fails the check', neg: 'passes the check', posP: 'fail the check', negP: 'pass the check', yes: 'faulty', nope: 'fine', plus: 'fails', minus: 'passes' },
        { subj: 'the tree', pop: 'trees in a forest', has: 'have a beetle infestation', hasS: 'has the infestation', noS: 'does not have the infestation', test: 'a sniffer dog', pos: 'is picked out by the dog', neg: 'is not picked out', posP: 'are picked out by the dog', negP: 'are not picked out', yes: 'beetles', nope: 'healthy', plus: 'picked', minus: 'not picked' },
    ];

    const SOURCES = [
        { item: 'light bulbs', bad: 'defective', where: 'machines', names: ['Machine A', 'Machine B', 'Machine C'], verb: 'makes', from: 'was made by' },
        { item: 'packages', bad: 'delivered late', where: 'drivers', names: ['Driver A', 'Driver B', 'Driver C'], pron: 'their', verb: 'delivers', from: 'was delivered by' },
        { item: 'apples', bad: 'bruised', where: 'farms', names: ['Farm A', 'Farm B', 'Farm C'], verb: 'supplies', from: 'came from' },
        { item: 'phone cases', bad: 'scratched', where: 'factories', names: ['Factory A', 'Factory B', 'Factory C'], verb: 'makes', from: 'was made by' },
        { item: 'flights', bad: 'delayed', where: 'airlines', names: ['Airline A', 'Airline B', 'Airline C'], verb: 'flies', from: 'was flown by' },
    ];

    CA.register({
        id: 8,

        tutorial: [
            {
                h: '"Given that…" shrinks the sample space',
                html: R`
                <p>A friend rolls a fair die and hides it. What is the probability it shows a 6? Easy: \(\frac16\).</p>
                <p>Now the friend peeks and says, <em>"It's an even number."</em> Does that change your answer? Yes! The outcomes
                   1, 3 and 5 are now <strong>impossible</strong>. Only \(\{2, 4, 6\}\) are left, still equally likely, and one of
                   them is a 6. So the probability is now \(\frac13\).</p>
                <p>We write this as \(P(6\mid\text{even})=\frac13\) and read it "the probability of a 6 <strong>given</strong>
                   that the roll is even". The bar \(\mid\) means "given that".</p>
                <div class="ca-key"><strong>Key idea.</strong> A condition is <em>new information</em>. It throws away every
                   outcome that disagrees with it. The outcomes that survive become the new, smaller sample space — and you
                   count favorable outcomes <em>inside it</em>:
                   \[P(A\mid B)=\frac{\text{number of outcomes in both }A\text{ and }B}{\text{number of outcomes in }B}\]</div>
                <p><strong>Example.</strong> A card is drawn from cards numbered 1 to 20. Given that it is a multiple of 3, what is
                   the probability that it is even? Shrink: the multiples of 3 are 3, 6, 9, 12, 15, 18 — six cards. Even ones among
                   them: 6, 12, 18. So \(P(\text{even}\mid\text{multiple of }3)=\frac36=\frac12\).</p>
                <div class="ca-warn"><strong>Divide by the new total.</strong> The most common slip is to count the 3 good cards and
                   still divide by 20. Once you are told something, the old total is gone.</div>`,
            },
            {
                h: 'Two-way tables',
                html: R`
                <p>A <strong>two-way table</strong> sorts a group of people (or things) by <em>two</em> questions at once. Here
                   200 students were asked whether they play a sport and whether they play an instrument:</p>
                <table>
                    <tr><th></th><th>Instrument</th><th>No instrument</th><th>Total</th></tr>
                    <tr><th>Sport</th><td>36</td><td>84</td><td>120</td></tr>
                    <tr><th>No sport</th><td>24</td><td>56</td><td>80</td></tr>
                    <tr><th>Total</th><td>60</td><td>140</td><td>200</td></tr>
                </table>
                <p>Each inner cell counts students who belong to a row <em>and</em> a column. The totals are found by adding
                   across rows and down columns; the corner number, 200, is everybody.</p>
                <p>Pick one of the 200 students at random. Three different kinds of question can be asked:</p>
                <ul>
                    <li><strong>One feature</strong> (use a total): \(P(\text{sport})=\frac{120}{200}=\frac35\).</li>
                    <li><strong>Both features</strong> (use an inner cell): \(P(\text{sport and instrument})=\frac{36}{200}=\frac{9}{50}\).</li>
                    <li><strong>Given</strong> (stay in one row or column): \(P(\text{instrument}\mid\text{sport})=\frac{36}{120}=\frac{3}{10}\) —
                        only the 120 sporty students count, so you read along the Sport row.</li>
                </ul>
                <div class="ca-tip"><strong>Cover-up trick.</strong> For "given that the student plays a sport", cover every row
                   except <em>Sport</em> with your hand. What is left is the new sample space; its total is the denominator.</div>`,
            },
            {
                h: 'The formula P(A | B) = P(A and B) ÷ P(B)',
                html: R`
                <p>Counting in the table gave \(\frac{36}{120}\). Divide the top and bottom by the grand total, 200:</p>
                <div class="ca-formula">\[ P(A\mid B)=\frac{36}{120}=\frac{36/200}{120/200}=\frac{P(A\text{ and }B)}{P(B)} \]</div>
                <p>That is the general rule, and it works even when you only know probabilities or percents, not counts.</p>
                <p><strong>Example.</strong> On a school day the probability that it rains is 0.4, and the probability that it rains
                   <em>and</em> the bus is late is 0.1. Given that it rains, the probability the bus is late is
                   \(\frac{0.1}{0.4}=\frac14\).</p>
                <p>Turned around, the formula is the <strong>multiplication rule</strong> you used for dependent events:</p>
                <div class="ca-formula">\[ P(A\text{ and }B)=P(B)\times P(A\mid B) \]</div>
                <p>If 30% of students take Spanish and \(\frac23\) of those also take art, then
                   \(P(\text{Spanish and art})=0.3\times\frac23=0.2\), or 20%.</p>
                <div class="ca-warn">\(P(A\mid B)\) is never smaller than \(P(A\text{ and }B)\): you divide by \(P(B)\), which is at
                   most 1. If your "given" answer comes out smaller than the "and" answer, you divided the wrong way.</div>`,
            },
            {
                h: 'P(A | B) is not the same as P(B | A)',
                html: R`
                <p>The order matters enormously. Draw a card from a standard deck:</p>
                <ul>
                    <li>\(P(\text{red}\mid\text{heart})=1\) — every heart is red.</li>
                    <li>\(P(\text{heart}\mid\text{red})=\frac{13}{26}=\frac12\) — only half of the red cards are hearts.</li>
                </ul>
                <p>In the sport/instrument table: \(P(\text{instrument}\mid\text{sport})=\frac{36}{120}=\frac{3}{10}\) but
                   \(P(\text{sport}\mid\text{instrument})=\frac{36}{60}=\frac35\). The <strong>numerator is the same cell</strong>;
                   only the denominator — the condition — changes.</p>
                <div class="ca-key"><strong>Key idea.</strong> The thing <em>after</em> the bar is what you already know. Its total
                   goes on the bottom.</div>
                <div class="ca-warn"><strong>A famous mix-up.</strong> "Most people in hospital are ill" does <em>not</em> mean
                   "most ill people are in hospital". \(P(\text{ill}\mid\text{in hospital})\) is large, but
                   \(P(\text{in hospital}\mid\text{ill})\) is small — most colds are treated at home. Courts, doctors and
                   newspapers have all made this mistake.</div>`,
            },
            {
                h: 'Conditional probability with two dice',
                html: R`
                <p>Roll a red die and a blue die: 36 equally likely outcomes. You are told the <strong>sum is 8</strong>. What is the
                   probability that at least one die shows a 3?</p>
                ${F.row(F.cap(diceGrid((a, b) => a + b === 8, (a, b) => a === 3 || b === 3), 'shaded: sum is 8; circled: also a 3'))}
                <p>The condition leaves only the 5 shaded outcomes: (2,6), (3,5), (4,4), (5,3), (6,2). Two of them contain a 3. So
                   \(P(\text{a }3\mid\text{sum }8)=\frac25\).</p>
                <p>Compare: without the information, \(P(\text{a }3)=\frac{11}{36}\). Knowing the sum changed the chance.</p>
                <div class="ca-tip">With two dice, draw (or imagine) the 6 by 6 grid, shade the condition, then count the favorable
                   cells inside the shading. Coins work the same way: for three coins list all 8 outcomes, cross out the ones the
                   condition forbids, and count what is left.</div>
                <div class="ca-warn">Given "at least one head" with two coins, the outcomes left are HH, HT, TH — three of them, so
                   \(P(\text{two heads})=\frac13\), not \(\frac12\). HT and TH are different outcomes.</div>`,
            },
            {
                h: 'Testing for independence',
                html: R`
                <p>Two events are <strong>independent</strong> when knowing one happened does not change the chance of the other:</p>
                <div class="ca-formula">\[ A, B\text{ independent} \iff P(A\mid B)=P(A) \]
                   \[ \text{or, the same thing:}\quad P(A\text{ and }B)=P(A)\times P(B) \]</div>
                <p>In the sport/instrument table: \(P(\text{instrument})=\frac{60}{200}=\frac{3}{10}\) and
                   \(P(\text{instrument}\mid\text{sport})=\frac{36}{120}=\frac{3}{10}\). They are equal, so playing a sport and
                   playing an instrument are independent in this group — every row has the same <em>proportion</em> of
                   instrument players.</p>
                <p>Change one cell pair to 40 and 80 (sport row) and 20 and 60 (no-sport row): now
                   \(P(\text{instrument}\mid\text{sport})=\frac{40}{120}=\frac13\), which is not \(\frac{60}{200}=\frac{3}{10}\). Not independent.</p>
                <div class="ca-tip"><strong>Quick test for a 2-by-2 table.</strong> The events are independent exactly when the
                   "diagonal products" are equal: \(36\times56=84\times24\) (both 2016).</div>
                <div class="ca-warn"><strong>Independent is not the same as mutually exclusive.</strong> Mutually exclusive events
                   <em>cannot</em> happen together (an empty cell); then knowing one happened makes the other impossible, so they
                   are very much <em>dependent</em>.</div>`,
            },
            {
                h: 'Completing a two-way table',
                html: R`
                <p>Problems often give only some of the numbers. Every row and every column must add up, so each missing number
                   can be found by subtraction — one step at a time.</p>
                <table>
                    <tr><th></th><th>Cat</th><th>No cat</th><th>Total</th></tr>
                    <tr><th>Dog</th><td>12</td><td>?</td><td>30</td></tr>
                    <tr><th>No dog</th><td>?</td><td>?</td><td>?</td></tr>
                    <tr><th>Total</th><td>20</td><td>?</td><td>80</td></tr>
                </table>
                <p>Dog / no cat: \(30-12=18\). No dog total: \(80-30=50\). Cat / no dog: \(20-12=8\). No cat total: \(80-20=60\).
                   No dog / no cat: \(50-8=42\) (check: \(18+42=60\) ✓).</p>
                <p>Word problems become tables too: "In a class of 30, 18 have a dog, 12 have a cat and 5 have both" fills the
                   table with Dog/Cat = 5, Dog total = 18, Cat total = 12, grand total = 30. Then
                   \(P(\text{dog}\mid\text{cat})=\frac{5}{12}\).</p>
                <div class="ca-tip">Always fill the table completely and check that the four inner cells add to the grand total
                   before you answer the question.</div>`,
            },
            {
                h: 'Reading a tree backwards: natural frequencies',
                html: R`
                <p>A disease affects 2% of people. A test spots it in 90% of people who have it, but it also wrongly says
                   "positive" for 5% of healthy people. Someone tests positive. How likely is it that they have the disease?</p>
                <p>Most people guess about 90%. Let's <strong>imagine 1000 people</strong> and turn every percent into a count —
                   these are called <strong>natural frequencies</strong>:</p>
                ${F.row(freqTree({ name: 'people', count: 1000 }, [{ name: 'ill', pct: '2%', count: 20 }, { name: 'healthy', pct: '98%', count: 980 }],
                    [[{ name: 'positive', pct: '90%', count: 18, hot: true }, { name: 'negative', pct: '10%', count: 2 }], [{ name: 'positive', pct: '5%', count: 49, hot: true }, { name: 'negative', pct: '95%', count: 931 }]]))}
                <p>There are \(18+49=67\) positive tests, and only 18 of them come from ill people:</p>
                <div class="ca-formula">\[ P(\text{ill}\mid\text{positive})=\frac{18}{67}\approx 27\% \]</div>
                <div class="ca-key"><strong>Key idea.</strong> The tree is drawn forwards (illness first, then the test) but the
                   question goes <em>backwards</em> (we know the test, we want the illness). Collect every leaf that matches the
                   given information; those leaves are the new sample space.</div>
                <div class="ca-warn">The 90% is \(P(\text{positive}\mid\text{ill})\). The question asks for
                   \(P(\text{ill}\mid\text{positive})\). Because healthy people vastly outnumber ill ones, the few false alarms
                   among the many healthy people swamp the true positives.</div>`,
            },
        ],

        summary: [
            { topic: 'Given that', points: [
                R`A condition shrinks the sample space to the outcomes where it is true.`,
                R`\(P(A\mid B)=\frac{\#(A\text{ and }B)}{\#B}=\frac{P(A\text{ and }B)}{P(B)}\).`,
            ] },
            { topic: 'Two-way tables', points: [
                'Inner cell → "and". Total → one feature. Given → stay in one row or column.',
                'Fill in missing numbers by making every row and column add up.',
            ] },
            { topic: 'Order matters', points: [
                R`\(P(A\mid B)\ne P(B\mid A)\) in general: same numerator, different denominator.`,
                'The condition (after the bar) gives the denominator.',
            ] },
            { topic: 'Independence', points: [
                R`Independent when \(P(A\mid B)=P(A)\), i.e. \(P(A\text{ and }B)=P(A)P(B)\).`,
                'Mutually exclusive events are dependent (unless one is impossible).',
            ] },
            { topic: 'Trees backwards', points: [
                'Turn percents into counts out of 1000 (natural frequencies).',
                'Add up all leaves that match what you know; the favorable ones go on top.',
            ] },
        ],

        examples: [
            {
                title: 'Shrinking the sample space',
                q: R`A fair 12-sided die (faces 1 to 12) is rolled. You are told the number is greater than 4. What is the probability that it is a prime number?`,
                steps: [
                    R`The condition leaves 5, 6, 7, 8, 9, 10, 11, 12 — that is 8 equally likely outcomes.`,
                    R`The primes among them: 5, 7, 11 — 3 outcomes.`,
                    R`\(P(\text{prime}\mid\text{greater than }4)=\frac38\).`,
                ],
                answer: R`\(\frac38\)`,
            },
            {
                title: 'Reading a two-way table',
                q: R`The table shows how 150 students get to school.
                    <table><tr><th></th><th>Walk</th><th>Bus</th><th>Car</th><th>Total</th></tr>
                    <tr><th>Grade 7</th><td>24</td><td>30</td><td>16</td><td>70</td></tr>
                    <tr><th>Grade 8</th><td>16</td><td>50</td><td>14</td><td>80</td></tr>
                    <tr><th>Total</th><td>40</td><td>80</td><td>30</td><td>150</td></tr></table>
                    A student is chosen at random. Find (a) \(P(\text{Grade 8 and Bus})\) and (b) \(P(\text{Bus}\mid\text{Grade 8})\).`,
                steps: [
                    R`(a) "And" uses the inner cell out of everyone: \(\frac{50}{150}=\frac13\).`,
                    R`(b) "Given Grade 8" keeps only the Grade 8 row, whose total is 80.`,
                    R`Of those 80, 50 take the bus: \(\frac{50}{80}=\frac58\).`,
                ],
                answer: R`(a) \(\frac13\) (b) \(\frac58\)`,
            },
            {
                title: 'Two dice with information',
                q: R`Two fair dice are rolled. Given that the sum is at least 10, what is the probability that the dice show a double?`,
                steps: [
                    R`Outcomes with sum at least 10: sum 10 → (4,6), (5,5), (6,4); sum 11 → (5,6), (6,5); sum 12 → (6,6). That is 6 outcomes.`,
                    R`Doubles among them: (5,5) and (6,6) — 2 outcomes.`,
                    R`\(P(\text{double}\mid\text{sum}\ge10)=\frac26=\frac13\).`,
                ],
                answer: R`\(\frac13\)`,
            },
            {
                title: 'Which way round?',
                q: R`In a survey of 80 people, 25 are left-handed, 10 wear glasses, and 4 are left-handed and wear glasses. Find \(P(\text{glasses}\mid\text{left-handed})\) and \(P(\text{left-handed}\mid\text{glasses})\).`,
                steps: [
                    R`Both answers use the same "both" count: 4 people.`,
                    R`Given left-handed, the sample space is the 25 left-handers: \(\frac{4}{25}\).`,
                    R`Given glasses, the sample space is the 10 glasses-wearers: \(\frac{4}{10}=\frac25\). Very different!`,
                ],
                answer: R`\(\frac{4}{25}\) and \(\frac25\)`,
            },
            {
                title: 'Testing independence',
                q: R`Of 120 plants, 50 were given fertilizer. 30 of the fertilized plants flowered, and 42 of the other plants flowered. Are "given fertilizer" and "flowered" independent?`,
                steps: [
                    R`Plants that flowered: \(30+42=72\), so \(P(\text{flowered})=\frac{72}{120}=\frac35\).`,
                    R`\(P(\text{flowered}\mid\text{fertilizer})=\frac{30}{50}=\frac35\).`,
                    R`The two are equal, so the events are independent: the fertilizer made no difference to flowering here. (Check: the unfertilized plants flowered at \(\frac{42}{70}=\frac35\) too.)`,
                ],
                answer: 'Independent',
            },
            {
                title: 'A test read backwards',
                q: R`5% of phones from a factory are faulty. A quality check fails 80% of faulty phones, and also wrongly fails 10% of good phones. A phone fails the check. What is the probability that it is really faulty?`,
                steps: [
                    R`Imagine 1000 phones: 50 faulty and 950 good.`,
                    R`Faulty and fail: \(80\%\) of 50 \(=40\). Good but fail: \(10\%\) of 950 \(=95\).`,
                    R`Phones that fail: \(40+95=135\). Of these, 40 are faulty: \(\frac{40}{135}=\frac{8}{27}\approx 30\%\).`,
                ],
                answer: R`\(\frac{8}{27}\)`,
            },
        ],

        practice: [
            {
                id: 'shrink-die', name: 'Given that: shrink the sample space', level: 1,
                gen(rng) {
                    const dice = rng.bool(0.5), sides = dice ? rng.pick([6, 8, 10, 12, 20]) : rng.int(12, 30);
                    const pB = rng.bool(0.5) ? rng.pick(PROPS) : rng.pick(cmpProps(rng.int(2, sides - 2)));
                    const pA = rng.bool(0.6) ? rng.pick(PROPS) : rng.pick(cmpProps(rng.int(2, sides - 2)));
                    if (pA.w === pB.w) return this.gen(rng);
                    const B = range(1, sides).filter(pB.t), AB = B.filter(pA.t);
                    if (B.length < 3 || AB.length < 1 || AB.length === B.length) return this.gen(rng);
                    const what = dice ? `A fair die numbered 1 to ${sides} is rolled` : `Cards numbered 1 to ${sides} are shuffled and one is drawn`;
                    const nm = rng.pick(NAMES);
                    return mk(
                        R`${what}. ${nm} sees the result and says it is ${pB.w}. Given this, what is the probability that the number is ${pA.w}?`,
                        CA.frac(AB.length, B.length),
                        R`Only the numbers that are ${pB.w} remain: ${showList(B)} (${B.length} of them). Of these, the ones that are ${pA.w} are ${showList(AB)} (${AB.length}). \(P=${frEq(AB.length, B.length)}\).`,
                        { kind: 'die', sides, A: pA.w, B: pB.w });
                },
            },
            {
                id: 'table-read', name: 'Reading a two-way table', level: 1,
                gen(rng) {
                    const T = makeTable(rng, { lo: 4, hi: 40 }), N = grand(T);
                    const i = rng.int(0, T.rs.length - 1), j = rng.int(0, T.cs.length - 1);
                    const r = T.rs[i], c = T.cs[j], who = T.ctx.who;
                    const kind = rng.int(0, 3);
                    let ask, n, d, sol;
                    if (kind === 0) { ask = `the chosen ${who} ${r.d} <em>and</em> ${c.d}`; n = T.n[i][j]; d = N; sol = R`"And" is an inner cell: ${n} of the ${N} ${T.ctx.unit}.`; }
                    else if (kind === 1) { ask = `the chosen ${who} ${c.d}`; n = colT(T, j); d = N; sol = R`Use the column total: ${n} of the ${N} ${T.ctx.unit}.`; }
                    else if (kind === 2) { ask = `the chosen ${who} ${r.d}`; n = rowT(T, i); d = N; sol = R`Use the row total: ${n} of the ${N} ${T.ctx.unit}.`; }
                    else { ask = `the chosen ${who} ${c.d}, given that the ${who} ${r.d}`; n = T.n[i][j]; d = rowT(T, i); sol = R`Stay in the ${r.l} row (total ${d}); ${n} of them are in the ${c.l} column.`; }
                    return mk(
                        R`${intro(T)} One ${who} is chosen at random. What is the probability that ${ask}?${tableHTML(T)}`,
                        CA.frac(n, d),
                        sol + R` \(P=${fr(n, d)}\).`,
                        { kind: 'table', n: T.n, i, j, type: kind });
                },
            },
            {
                id: 'cards-given', name: 'A card, given a clue', level: 1,
                gen(rng) {
                    const B = rng.pick(cardConds), A = rng.pick(cardEvents);
                    const inB = DECK.filter(B.t), AB = inB.filter(A.t);
                    if (!AB.length || AB.length === inB.length || A.w === B.w) return this.gen(rng);
                    const nm = rng.pick(NAMES);
                    return mk(
                        R`${nm} draws a card from a standard 52-card deck and says, "It's ${B.w}." Given this, what is the probability that the card is ${A.w}?`,
                        CA.frac(AB.length, inB.length),
                        R`There are ${inB.length} ${B.p}. Of these, ${AB.length === 1 ? `1 is ${A.w}` : `${AB.length} are ${A.p}`}. \(P=${frEq(AB.length, inB.length)}\).`,
                        { kind: 'card', A: A.w, B: B.w });
                },
            },
            {
                id: 'formula', name: 'Use P(A | B) = P(A and B) ÷ P(B)', level: 1,
                gen(rng) {
                    const c = rng.pick(FORMULA);
                    const b = rng.pick([20, 25, 30, 40, 45, 50, 60, 70, 75, 80, 90]);
                    if (rng.bool(0.55)) {
                        const ab = rng.int(2, b - 2);
                        return mk(
                            R`Among the ${c.pop}, ${b}% ${c.B}, and ${ab}% ${c.B} <em>and</em> ${c.A}. A ${c.one} is chosen at random. Given that they ${c.B}, what is the probability that they ${c.A}?`,
                            CA.frac(ab, b),
                            R`\(P(A\mid B)=\frac{P(A\text{ and }B)}{P(B)}=\frac{${ab}\%}{${b}\%}=${fr(ab, b)}\).`,
                            { kind: 'div', ab, b });
                    }
                    let n, d; do { d = rng.pick([2, 3, 4, 5, 6, 8, 10]); n = rng.int(1, d - 1); } while (CA.gcd(n, d) !== 1 || (b * n) % d);
                    return mk(
                        R`Among the ${c.pop}, ${b}% ${c.B}. Of those who ${c.B}, \(${fr(n, d)}\) also ${c.A}. What is the probability that a randomly chosen ${c.one} ${c.Bs} <em>and</em> ${c.As}? Give a fraction.`,
                        CA.frac(b * n, 100 * d),
                        R`\(P(A\text{ and }B)=P(B)\times P(A\mid B)=${fr(b, 100)}\times${fr(n, d)}=${fr(b * n, 100 * d)}\).`,
                        { kind: 'mul', b, n, d });
                },
            },
            {
                id: 'table-given', name: 'Conditional probability from a table', level: 2,
                gen(rng) {
                    const T = makeTable(rng, { lo: 3, hi: 45 }), who = T.ctx.who;
                    const i = rng.int(0, T.rs.length - 1), j = rng.int(0, T.cs.length - 1), r = T.rs[i], c = T.cs[j];
                    const kind = rng.int(0, T.rs.length === 2 ? 2 : 1);
                    let q, n, d, sol;
                    if (kind === 0) { // row given column
                        n = T.n[i][j]; d = colT(T, j);
                        q = R`Given that the ${who} ${c.d}, what is the probability that the ${who} ${r.d}?`;
                        sol = R`Stay in the ${c.l} column: its total is \(${T.n.map(x => x[j]).join('+')}=${d}\), and ${n} of those are ${r.l}.`;
                    } else if (kind === 1) { // column given row
                        n = T.n[i][j]; d = rowT(T, i);
                        q = R`Given that the ${who} ${r.d}, what is the probability that the ${who} ${c.d}?`;
                        sol = R`Stay in the ${r.l} row: its total is \(${T.n[i].join('+')}=${d}\), and ${n} of those are ${c.l}.`;
                    } else { // column given NOT row (needs ≥2 rows; uses all other rows)
                        const others = T.rs.map((x, k) => k).filter(k => k !== i);
                        n = sum(others.map(k => T.n[k][j])); d = sum(others.map(k => rowT(T, k)));
                        const notD = T.rs[others[0]].d;
                        q = R`Given that the ${who} ${notD}, what is the probability that the ${who} ${c.d}?`;
                        sol = R`Keep the rows other than ${r.l}: \(${d}\) ${T.ctx.unit}, of whom \(${n}\) are ${c.l}.`;
                    }
                    if (n === d) return this.gen(rng);
                    return mk(
                        R`${intro(T)} One ${who} is chosen at random. ${q}${tableHTML(T, { totals: false })}`,
                        CA.frac(n, d),
                        sol + R` \(P=${fr(n, d)}\).`,
                        { kind: 'table', n: T.n, i, j, type: 10 + kind });
                },
            },
            {
                id: 'reverse', name: 'P(A | B) or P(B | A)?', level: 2,
                gen(rng) {
                    const T = makeTable(rng, { rows: 2, lo: 4, hi: 40 }), who = T.ctx.who, N = grand(T);
                    const i = rng.int(0, T.rs.length - 1), j = rng.int(0, T.cs.length - 1), r = T.rs[i], c = T.cs[j];
                    const x = T.n[i][j], ri = rowT(T, i), cj = colT(T, j);
                    const rowGiven = rng.bool();
                    const [n, d] = rowGiven ? [x, ri] : [x, cj];
                    const vals = [[x, ri], [x, cj], [x, N], rowGiven ? [cj, N] : [ri, N]];
                    const shown = vals.map(([p, q]) => m(fr(p, q)));
                    if (new Set(shown).size < 4) return this.gen(rng);
                    const ask = rowGiven ? R`\(${Pg(c.l, r.l)}\)` : R`\(${Pg(r.l, c.l)}\)`;
                    const words = rowGiven ? `the ${who} ${c.d}, given that the ${who} ${r.d}` : `the ${who} ${r.d}, given that the ${who} ${c.d}`;
                    return mk(
                        R`${intro(T)} A ${who} is chosen at random. Which is ${ask}, the probability that ${words}?${tableHTML(T)}`,
                        CA.mc(rng, m(fr(n, d)), shown.filter(s => s !== m(fr(n, d)))),
                        R`The condition after the bar is "${rowGiven ? r.l : c.l}", so divide by its total, ${d}: \(${fr(x, d)}\). Dividing by ${rowGiven ? cj : ri} would give the reverse probability, and dividing by ${N} gives "and".`,
                        { kind: 'table', n: T.n, i, j, type: rowGiven ? 21 : 20 });
                },
            },
            {
                id: 'dice-given', name: 'Two dice, given a clue', level: 2,
                gen(rng) {
                    const B = rng.pick(diceConds(rng)), A = rng.pick(diceEvents(rng));
                    const inB = DICE.filter(([a, b]) => B.t(a, b)), AB = inB.filter(([a, b]) => A.t(a, b));
                    if (AB.length === 0 || AB.length === inB.length || A.w === B.w || inB.length < 3) return this.gen(rng);
                    const list = inB.length <= 8 ? `: ${inB.map(o => `(${o.join(',')})`).join(', ')}` : '';
                    return mk(
                        R`A red die and a blue die are rolled. Given that ${B.w}, what is the probability that ${A.w}?`,
                        CA.frac(AB.length, inB.length),
                        R`Shade the outcomes (red, blue) where ${B.w}: there are ${inB.length}${list}. In ${AB.length} of them ${A.w}. \(P=${fr(AB.length, inB.length)}\).`,
                        { kind: 'dice', A: A.w, B: B.w });
                },
            },
            {
                id: 'coins-given', name: 'Coins and families', level: 2,
                gen(rng) {
                    const k = rng.int(2, 4), fam = rng.bool(0.45);
                    const H = fam ? 'G' : 'H', T2 = fam ? 'B' : 'T';
                    const unit = fam ? ['girl', 'girls', 'boy', 'boys'] : ['head', 'heads', 'tail', 'tails'];
                    const outs = []; for (let x = 0; x < (1 << k); x++) outs.push(Array.from({ length: k }, (_, b) => ((x >> (k - 1 - b)) & 1 ? T2 : H)).join(''));
                    const cnt = o => o.split('').filter(ch => ch === H).length;
                    const first = fam ? 'the oldest child is a girl' : 'the first coin shows heads';
                    const lastT = fam ? 'the youngest child is a boy' : 'the last coin shows tails';
                    const j = rng.int(1, k - 1);
                    const conds = [
                        { w: `at least one is ${fam ? 'a girl' : 'heads'}`, t: o => cnt(o) >= 1 },
                        { w: first, t: o => o[0] === H },
                        { w: `at least ${j} ${fam ? (j === 1 ? 'is a girl' : 'are girls') : (j === 1 ? 'shows heads' : 'show heads')}`, t: o => cnt(o) >= j },
                        { w: `not all ${fam ? 'children are the same sex' : 'the coins land the same way'}`, t: o => cnt(o) > 0 && cnt(o) < k },
                        { w: `exactly ${j} ${fam ? (j === 1 ? 'is a girl' : 'are girls') : (j === 1 ? 'shows heads' : 'show heads')}`, t: o => cnt(o) === j },
                    ];
                    const evs = [
                        { w: `all ${k} are ${unit[1]}`, t: o => cnt(o) === k },
                        { w: `exactly ${j} ${j === 1 ? `is ${fam ? 'a girl' : 'heads'}` : `are ${unit[1]}`}`, t: o => cnt(o) === j },
                        { w: lastT, t: o => o[k - 1] === T2 },
                        { w: `there are more ${unit[1]} than ${unit[3]}`, t: o => 2 * cnt(o) > k },
                        { w: first, t: o => o[0] === H },
                    ];
                    const B = rng.pick(conds), A = rng.pick(evs);
                    const inB = outs.filter(B.t), AB = inB.filter(A.t);
                    if (!AB.length || AB.length === inB.length || A.w === B.w) return this.gen(rng);
                    const q = fam
                        ? R`A family has ${k} children. Assume each child is equally likely to be a boy or a girl. Given that ${B.w}, what is the probability that ${A.w}?`
                        : R`${k} fair coins are tossed one after another. Given that ${B.w}, what is the probability that ${A.w}?`;
                    return mk(q, CA.frac(AB.length, inB.length),
                        R`List the ${outs.length} equally likely outcomes (${fam ? 'oldest first' : 'in order'}) and keep those where ${B.w}: ${inB.length <= 8 ? inB.join(', ') : `${inB.length} outcomes`}. In ${AB.length} of them ${A.w}: \(P=${fr(AB.length, inB.length)}\).`,
                        { kind: 'coins', k, fam, A: A.w, B: B.w });
                },
            },
            {
                id: 'independence', name: 'Independent or not? Use the table', level: 2,
                gen(rng) {
                    const ctx = rng.pick(CONTEXTS.filter(c => c.rows.length === 2 || c.cols.length === 2));
                    // Build an independent table: row sizes are multiples of the column-pattern total.
                    const nc = Math.min(ctx.cols.length, rng.int(2, 3));
                    const pat = Array.from({ length: nc }, () => rng.int(1, 5));
                    const mult = [rng.int(2, 9), rng.int(2, 9)];
                    if (mult[0] === mult[1]) mult[1]++;
                    const T = makeTable(rng, { ctx, rows: 2, cols: nc });
                    T.n = mult.map(k => pat.map(p => p * k));
                    const indep = rng.bool();
                    if (!indep) { // move some from one cell to its neighbor in row 0, and back in row 1: margins stay, independence breaks
                        const s = rng.int(1, Math.min(T.n[0][1], T.n[1][0]) - 1 || 1);
                        if (T.n[0][1] - s < 1 || T.n[1][0] - s < 1) return this.gen(rng);
                        T.n[0][0] += s; T.n[0][1] -= s; T.n[1][1] += s; T.n[1][0] -= s;
                    }
                    const r = T.rs[0], c = T.cs[0], who = T.ctx.who, N = grand(T);
                    const pA = [colT(T, 0), N], pAB = [T.n[0][0], rowT(T, 0)];
                    const same = pA[0] * pAB[1] === pAB[0] * pA[1];
                    const right = same ? 'Independent' : 'Not independent';
                    return mk(
                        R`${intro(T)} A ${who} is chosen at random. Are the events "the ${who} ${r.d}" and "the ${who} ${c.d}" independent?${tableHTML(T)}`,
                        CA.mc(rng, right, ['Independent', 'Not independent', 'Cannot tell without more information'], { keepOrder: true }),
                        R`\(P(\text{${c.l}})=${fr(pA[0], pA[1])}\) and \(${Pg(c.l, r.l)}=${frEq(pAB[0], pAB[1])}\). ${same ? 'They are equal, so the events are independent.' : 'They are different, so the events are not independent.'}`,
                        { kind: 'indep', n: T.n, same });
                },
            },
            {
                id: 'complete-table', name: 'Complete the two-way table', level: 2,
                gen(rng) {
                    const T = makeTable(rng, { rows: 2, cols: 2, lo: 3, hi: 40 }), who = T.ctx.who;
                    // the 9 numbers: cells (i,j), row totals (i,-1), column totals (-1,j), grand (-1,-1)
                    const all = [[0, 0], [0, 1], [1, 0], [1, 1], [0, -1], [1, -1], [-1, 0], [-1, 1], [-1, -1]];
                    const val = (i, j) => (i >= 0 && j >= 0 ? T.n[i][j] : i >= 0 ? rowT(T, i) : j >= 0 ? colT(T, j) : grand(T));
                    const known = rng.sample(all, 4);
                    // Solve by propagation: every line (a, b, total) with one unknown is filled.
                    const K = new Set(known.map(p => p.join(',')));
                    const lines = [[[0, 0], [0, 1], [0, -1]], [[1, 0], [1, 1], [1, -1]], [[0, 0], [1, 0], [-1, 0]], [[0, 1], [1, 1], [-1, 1]], [[0, -1], [1, -1], [-1, -1]], [[-1, 0], [-1, 1], [-1, -1]]];
                    let changed = true;
                    while (changed) { changed = false; for (const L of lines) { const miss = L.filter(p => !K.has(p.join(','))); if (miss.length === 1) { K.add(miss[0].join(',')); changed = true; } } }
                    if (K.size < 9) return this.gen(rng);
                    const hidden = all.filter(p => !known.some(k => k[0] === p[0] && k[1] === p[1]));
                    const kind = rng.int(0, 2);
                    let ask, ans, sol;
                    const filled = `Fill the table: ${hidden.map(([i, j]) => `${i < 0 ? 'Total' : T.rs[i].l} / ${j < 0 ? 'Total' : T.cs[j].l} = ${val(i, j)}`).join('; ')}.`;
                    const inner = hidden.filter(([i, j]) => i >= 0 && j >= 0);
                    if (kind === 0 && inner.length) {
                        const [i, j] = rng.pick(inner);
                        ask = R`How many ${T.ctx.unit} are in the ${T.rs[i].l} row and the ${T.cs[j].l} column?`;
                        ans = CA.num(T.n[i][j]); sol = filled;
                    } else {
                        const i = rng.int(0, 1), j = rng.int(0, 1);
                        if (kind === 1) {
                            ask = R`One ${who} is chosen at random. Given that the ${who} ${T.rs[i].d}, what is the probability that the ${who} ${T.cs[j].d}?`;
                            ans = CA.frac(T.n[i][j], rowT(T, i)); sol = filled + R` Then \(P=${frEq(T.n[i][j], rowT(T, i))}\).`;
                        } else {
                            ask = R`One ${who} is chosen at random. Given that the ${who} ${T.cs[j].d}, what is the probability that the ${who} ${T.rs[i].d}?`;
                            ans = CA.frac(T.n[i][j], colT(T, j)); sol = filled + R` Then \(P=${frEq(T.n[i][j], colT(T, j))}\).`;
                        }
                    }
                    return mk(
                        R`${intro(T)} Some numbers are missing. ${ask}${tableHTML(T, { show: (i, j) => (known.some(k => k[0] === i && k[1] === j) ? null : '?') })}`,
                        ans, sol, { kind: 'complete', n: T.n, known });
                },
            },
            {
                id: 'words-to-table', name: 'Build the table from the words', level: 3,
                gen(rng) {
                    if (rng.bool(0.5)) {
                        // Overlapping groups given as counts.
                        const S = rng.pick([
                            { pop: 'students in a class', X: 'have a dog', Y: 'have a cat', Xs: 'has a dog', Ys: 'has a cat', one: 'student' },
                            { pop: 'members of a club', X: 'play chess', Y: 'play the piano', Xs: 'plays chess', Ys: 'plays the piano', one: 'member' },
                            { pop: 'students in a grade', X: 'take French', Y: 'take music', Xs: 'takes French', Ys: 'takes music', one: 'student' },
                            { pop: 'people at a picnic', X: 'ate a sandwich', Y: 'ate fruit', Xs: 'ate a sandwich', Ys: 'ate fruit', one: 'person' },
                            { pop: 'campers', X: 'went hiking', Y: 'went swimming', Xs: 'went hiking', Ys: 'went swimming', one: 'camper' },
                        ]);
                        const both = rng.int(2, 12), xo = rng.int(2, 20), yo = rng.int(2, 20), none = rng.int(1, 15);
                        const N = both + xo + yo + none, X = both + xo, Y = both + yo;
                        const rev = rng.bool();
                        const style = rng.int(0, 1);
                        const info = style === 0 ? `${X} ${S.X}, ${Y} ${S.Y}, and ${none} do neither` : `${X} ${S.X}, ${Y} ${S.Y}, and ${both} do both`;
                        const [n, d] = rev ? [both, Y] : [both, X];
                        const step = style === 0 ? R`Both: \(${X}+${Y}+${none}-${N}=${both}\).` : '';
                        return mk(
                            R`There are ${N} ${S.pop}. ${cap(info)}. One is chosen at random. Given that the ${S.one} ${rev ? S.Ys : S.Xs}, what is the probability that they also ${rev ? S.X : S.Y}?`,
                            CA.frac(n, d),
                            R`${step} The condition leaves the ${d} who ${rev ? S.Y : S.X}; ${both} of them do both. \(P=${fr(n, d)}\).`,
                            { kind: 'venn', N, X, Y, both, rev });
                    }
                    // Percent of a split group, then a reverse question.
                    const S = rng.pick([
                        { pop: 'students', g: ['Grade 7', 'Grade 8'], gd: ['in Grade 7', 'in Grade 8'], f: 'have a pet', fs: 'has a pet' },
                        { pop: 'club members', g: ['juniors', 'seniors'], gd: ['a junior', 'a senior'], f: 'came to the trip', fs: 'came to the trip' },
                        { pop: 'customers', g: ['adults', 'children'], gd: ['an adult', 'a child'], f: 'bought ice cream', fs: 'bought ice cream' },
                        { pop: 'runners in a race', g: ['first-timers', 'regulars'], gd: ['a first-timer', 'a regular'], f: 'finished in under an hour', fs: 'finished in under an hour' },
                    ]);
                    const N = rng.pick([100, 200, 300, 400, 500]);
                    const pg = rng.pick([20, 30, 40, 50, 60, 70, 80]);
                    const g0 = N * pg / 100, g1 = N - g0;
                    const p0 = rng.pick([10, 20, 25, 30, 40, 50, 60, 75, 80]), p1 = rng.pick([10, 20, 25, 30, 40, 50, 60, 75, 80].filter(v => v !== p0));
                    if ((g0 * p0) % 100 || (g1 * p1) % 100) return this.gen(rng);
                    const f0 = g0 * p0 / 100, f1 = g1 * p1 / 100;
                    const which = rng.int(0, 1);
                    const fn = which ? f1 : f0;
                    return mk(
                        R`A group of ${N} ${S.pop} is made up of ${pg}% ${S.g[0]} and the rest ${S.g[1]}. ${p0}% of the ${S.g[0]} and ${p1}% of the ${S.g[1]} ${S.f}. One of the ${S.pop} is chosen at random, and this person ${S.fs}. What is the probability that the person is ${S.gd[which]}?`,
                        CA.frac(fn, f0 + f1),
                        R`${cap(S.g[0])}: ${g0}, of whom ${f0} ${S.f}. ${cap(S.g[1])}: ${g1}, of whom ${f1} ${S.f}. Only those who ${S.f} count, so the sample space is \(${f0}+${f1}=${f0 + f1}\) people: \(P=${fr(fn, f0 + f1)}\).`,
                        { kind: 'split', N, pg, p0, p1, which });
                },
            },
            {
                id: 'natural-freq', name: 'Tests and alarms: read the tree backwards', level: 3,
                gen(rng) {
                    const c = rng.pick(TESTS);
                    const N = rng.pick([1000, 1000, 2000, 10000]);
                    const prev = rng.pick([1, 2, 4, 5, 10, 20, 25]), sens = rng.pick([75, 80, 90, 95, 98]), fp = rng.pick([1, 2, 4, 5, 10, 15, 20]);
                    const D = N * prev / 100, H = N - D;
                    if (!Number.isInteger(D) || (D * sens) % 100 || (H * fp) % 100) return this.gen(rng);
                    const TP = D * sens / 100, FN = D - TP, FP = H * fp / 100, TN = H - FP;
                    const kind = rng.int(0, 2);
                    let ask, n, d, sol;
                    if (kind === 0) { ask = `it ${c.hasS}`; n = TP; d = TP + FP; sol = R`The ones that ${c.posP}: \(${TP}+${FP}=${d}\); of these ${TP} really ${c.has}.`; }
                    else if (kind === 1) { ask = `it ${c.noS}`; n = FP; d = TP + FP; sol = R`The ones that ${c.posP}: \(${TP}+${FP}=${d}\); of these ${FP} are false alarms.`; }
                    else { ask = `it ${c.hasS}`; n = FN; d = FN + TN; sol = R`The ones that ${c.negP}: \(${FN}+${TN}=${d}\); of these ${FN} were missed.`; }
                    const given = kind === 2 ? c.neg : c.pos;
                    const fig = freqTree({ name: c.pop.split(' ')[0], count: N }, [{ name: c.yes, pct: `${prev}%`, count: '?' }, { name: c.nope, pct: `${100 - prev}%`, count: '?' }],
                        [[{ name: c.plus, pct: `${sens}%`, count: '?' }, { name: c.minus, pct: `${100 - sens}%`, count: '?' }], [{ name: c.plus, pct: `${fp}%`, count: '?' }, { name: c.minus, pct: `${100 - fp}%`, count: '?' }]]);
                    return mk(
                        R`Out of ${N} ${c.pop}, ${prev}% ${c.has}. ${cap(c.test)} catches ${sens}% of those that ${c.has}, but it also wrongly catches ${fp}% of the others. One of the ${N} is chosen at random, and ${c.subj} ${given}. What is the probability that ${c.subj} ${ask.replace(/^it /, '')}?`,
                        CA.frac(n, d),
                        R`Counts: ${D} ${c.yes} (${TP} caught, ${FN} missed) and ${H} ${c.nope} (${FP} caught, ${TN} not). ${sol} \(P=${fr(n, d)}\).`,
                        { kind: 'test', N, prev, sens, fp, type: kind }, fig);
                },
            },
            {
                id: 'which-source', name: 'Where did it come from?', level: 3,
                gen(rng) {
                    const s = rng.pick(SOURCES), k = rng.int(2, 3);
                    const shares = k === 2 ? rng.pick([[60, 40], [70, 30], [75, 25], [80, 20], [55, 45], [65, 35], [50, 50]]) : rng.pick([[50, 30, 20], [40, 35, 25], [45, 35, 20], [60, 25, 15], [50, 25, 25], [40, 40, 20]]);
                    const rates = shares.map(() => rng.pick([1, 2, 3, 4, 5, 6, 8, 10]));
                    const N = rng.pick([1000, 2000, 10000]);
                    const made = shares.map(p => N * p / 100), bad = made.map((x, t) => x * rates[t] / 100);
                    if (bad.some(b => !Number.isInteger(b) || b === 0)) return this.gen(rng);
                    const t = rng.int(0, k - 1), B = sum(bad);
                    const desc = shares.map((p, u) => `${s.names[u]} ${s.verb} ${p}% of the ${s.item}, and ${rates[u]}% of ${s.pron || 'its'} ${s.item} are ${s.bad}`).join('; ');
                    return mk(
                        R`${cap(s.item)} come from ${k} ${s.where}. ${desc}. One of the ${s.item} is chosen at random and is ${s.bad}. What is the probability that it ${s.from} ${s.names[t]}?`,
                        CA.frac(bad[t], B),
                        R`Imagine ${N} ${s.item}: ${made.map((x, u) => `${s.names[u]} ${x}, of which ${bad[u]} ${s.bad}`).join('; ')}. ${cap(s.bad)} in all: \(${bad.join('+')}=${B}\). \(P=${fr(bad[t], B)}\).`,
                        { kind: 'source', shares, rates, t });
                },
            },
            {
                id: 'draws-given', name: 'Two draws, given a clue', level: 3,
                gen(rng) {
                    const [c1, c2] = rng.sample(['red', 'blue', 'green', 'yellow', 'white', 'black'], 2);
                    const a = rng.int(2, 7), b = rng.int(2, 7);
                    const bag = [...Array(a).fill(c1), ...Array(b).fill(c2)];
                    const pairs = []; bag.forEach((x, i) => bag.forEach((y, j) => { if (i !== j) pairs.push([x, y]); }));
                    const opts = [
                        { B: `at least one of them is ${c1}`, Bt: p => p.includes(c1), A: `both are ${c1}`, At: p => p[0] === c1 && p[1] === c1 },
                        { B: `the second marble is ${c1}`, Bt: p => p[1] === c1, A: `the first marble was ${c1} too`, At: p => p[0] === c1 },
                        { B: `the two marbles are the same color`, Bt: p => p[0] === p[1], A: `both are ${c1}`, At: p => p[0] === c1 },
                        { B: `at least one of them is ${c2}`, Bt: p => p.includes(c2), A: `one is ${c1} and one is ${c2}`, At: p => p[0] !== p[1] },
                        { B: `the two marbles are different colors`, Bt: p => p[0] !== p[1], A: `the first marble was ${c2}`, At: p => p[0] === c2 },
                    ];
                    const o = rng.pick(opts);
                    const inB = pairs.filter(o.Bt), AB = inB.filter(o.At);
                    if (!AB.length || AB.length === inB.length) return this.gen(rng);
                    return mk(
                        R`A bag has ${a} ${c1} and ${b} ${c2} marbles. Two marbles are taken out one after the other, without replacement. Given that ${o.B}, what is the probability that ${o.A}?`,
                        CA.frac(AB.length, inB.length),
                        R`Count ordered pairs of marbles: ${pairs.length} in all (\(${a + b}\times${a + b - 1}\)). Pairs where ${o.B}: ${inB.length}. In ${AB.length} of those, ${o.A}. \(P=${frEq(AB.length, inB.length)}\).`,
                        { kind: 'draws', a, b, opt: opts.indexOf(o) });
                },
            },
            {
                id: 'make-independent', name: 'Make the events independent', level: 3,
                gen(rng) {
                    const T = makeTable(rng, { rows: 2, cols: 2 });
                    const p = [rng.int(1, 6), rng.int(1, 6)], k = [rng.int(2, 8), rng.int(2, 8)];
                    if (p[0] === p[1] && k[0] === k[1]) return this.gen(rng);
                    T.n = k.map(x => p.map(y => x * y));
                    const i = rng.int(0, 1), j = rng.int(0, 1), x = T.n[i][j];
                    const o = [1 - i, 1 - j];
                    const who = T.ctx.who;
                    return mk(
                        R`${intro(T)} One number is unknown. For what value of \(x\) are the events "the ${who} ${T.rs[0].d}" and "the ${who} ${T.cs[0].d}" independent?${tableHTML(T, { totals: false, show: (a, b) => (a === i && b === j ? R`\(x\)` : null) })}`,
                        CA.num(x),
                        R`Independent means every row has the same proportions. The ${T.rs[o[0]].l} row has \(${T.n[o[0]][j]}:${T.n[o[0]][o[1]]}\), so the ${T.rs[i].l} row needs \(x:${T.n[i][o[1]]}\) equal to it: \(x=\frac{${T.n[o[0]][j]}\times${T.n[i][o[1]]}}{${T.n[o[0]][o[1]]}}=${x}\).`,
                        { kind: 'mkind', n: T.n, i, j });
                },
            },
        ],

        assignment: [
            ['shrink-die', 4], ['table-read', 4], ['cards-given', 4], ['formula', 3],
            ['table-given', 4], ['reverse', 4], ['dice-given', 4], ['coins-given', 3], ['independence', 4], ['complete-table', 4],
            ['words-to-table', 3], ['natural-freq', 3], ['which-source', 2], ['draws-given', 2], ['make-independent', 2],
        ],
    });
})();
