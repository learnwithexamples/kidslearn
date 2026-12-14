/* Probability · Lesson 5: Either-Or: The Addition Rule & Venn Diagrams */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const sum = a => a.reduce((x, y) => x + y, 0);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const lc = w => (/^(Paris|London|Spanish|French)$/.test(w) ? w : w.toLowerCase());
    const list = parts => parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
    const short = arr => (arr.length > 14 ? `${arr.slice(0, 6).join(', ')}, …, ${arr[arr.length - 1]}` : arr.join(', '));
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'white', 'orange', 'black'];
    const CONTAINERS = [
        { item: 'marbles', box: 'a bag' }, { item: 'socks', box: 'a drawer' }, { item: 'candies', box: 'a jar' },
        { item: 'tiles', box: 'a box' }, { item: 'pens', box: 'a cup' }, { item: 'cubes', box: 'a bucket' },
    ];

    // ── Events on whole numbers, described by a spec so a checker can redo them ──
    function numEv(s) {
        switch (s.t) {
            case 'even': return { w: 'an even number', t: n => n % 2 === 0 };
            case 'odd': return { w: 'an odd number', t: n => n % 2 === 1 };
            case 'prime': return { w: 'a prime number', t: isPrime };
            case 'square': return { w: 'a perfect square', t: n => CA.isSquare(n) };
            case 'mult': return { w: `a multiple of ${s.v}`, t: n => n % s.v === 0 };
            case 'gt': return { w: `a number greater than ${s.v}`, t: n => n > s.v };
            case 'lt': return { w: `a number less than ${s.v}`, t: n => n < s.v };
            case 'factor': return { w: `a factor of ${s.v}`, t: n => s.v % n === 0 };
        }
        throw new Error('bad spec ' + s.t);
    }
    function randNumSpec(rng, n) {
        const t = rng.pick(['even', 'odd', 'prime', 'square', 'mult', 'mult', 'gt', 'lt', 'factor']);
        if (t === 'mult') return { t, v: rng.int(3, Math.min(7, n - 1)) };
        if (t === 'gt') return { t, v: rng.int(Math.ceil(n / 2), n - 2) };
        if (t === 'lt') return { t, v: rng.int(3, Math.ceil(n / 2)) };
        if (t === 'factor') return { t, v: rng.pick([12, 18, 20, 24, 30, 36]) };
        return { t };
    }
    const sameSpec = (a, b) => a.t === b.t && a.v === b.v;

    // ── Cards ──
    const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const SUITS = ['hearts', 'diamonds', 'clubs', 'spades'];
    const RNAME = { A: 'ace', J: 'jack', Q: 'queen', K: 'king' };
    const DECK = []; SUITS.forEach(s => RANKS.forEach(r => DECK.push({ r, s })));
    const isRed = c => c.s === 'hearts' || c.s === 'diamonds';
    const isFace = c => c.r === 'J' || c.r === 'Q' || c.r === 'K';
    const an = w => (/^(8|ace|A |E|I|O|U|e|i|o|u)/.test(w) ? 'an ' : 'a ') + w;
    const plural = r => (RNAME[r] ? RNAME[r] + 's' : r + 's');
    function cardEv(s) {
        switch (s.t) {
            case 'rank': return { w: an(RNAME[s.v] || s.v), p: plural(s.v), t: c => c.r === s.v };
            case 'suit': return { w: an(s.v.slice(0, -1)), p: s.v, t: c => c.s === s.v };
            case 'color': return { w: `a ${s.v} card`, p: `${s.v} cards`, t: c => isRed(c) === (s.v === 'red') };
            case 'face': return { w: 'a face card (J, Q or K)', p: 'face cards', t: isFace };
            case 'numLe': return { w: `a number card from 2 to ${s.v}`, p: `number cards from 2 to ${s.v}`, t: c => /^\d+$/.test(c.r) && Number(c.r) <= s.v };
            case 'evenNum': return { w: 'an even number card (2, 4, 6, 8 or 10)', p: 'even number cards', t: c => /^\d+$/.test(c.r) && Number(c.r) % 2 === 0 };
        }
        throw new Error('bad card spec');
    }

    // ── Two dice ──
    const DICE = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) DICE.push([a, b]);
    function diceEv(s) {
        switch (s.t) {
            case 'sum': return { w: `a sum of ${s.v}`, t: ([a, b]) => a + b === s.v };
            case 'sumGe': return { w: `a sum of ${s.v} or more`, t: ([a, b]) => a + b >= s.v };
            case 'double': return { w: 'a double (both dice the same)', t: ([a, b]) => a === b };
            case 'some': return { w: `at least one ${s.v}`, t: ([a, b]) => a === s.v || b === s.v };
            case 'bothEven': return { w: 'both dice even', t: ([a, b]) => a % 2 === 0 && b % 2 === 0 };
            case 'first': return { w: `a ${s.v} on the red die`, t: ([a]) => a === s.v };
            case 'diff': return { w: `a difference of ${s.v} between the dice`, t: ([a, b]) => Math.abs(a - b) === s.v };
        }
        throw new Error('bad dice spec');
    }

    // ── Venn diagrams ────────────────────────────────────────────────────
    const FA = '#a9c4f5', FB = '#f7c59f', FC = '#a8deb0';
    const show = v => (v == null ? '' : String(v));
    /** Two-circle Venn diagram. o = { A, B, a (only A), b (only B), ab (both), n (neither), size } */
    function venn2(o) {
        const W = 272, H = 170, cy = 92, r = 58, xa = 106, xb = 166, sz = o.size || 16;
        let b = F.rect(4, 4, W - 8, H - 8, { fill: '#ffffff', stroke: INK, width: 1.2 });
        b += F.circle(xa, cy, r, { fill: FA, stroke: 'none', opacity: 0.6 }) + F.circle(xb, cy, r, { fill: FB, stroke: 'none', opacity: 0.6 });
        b += F.circle(xa, cy, r, { stroke: INK, width: 1.6 }) + F.circle(xb, cy, r, { stroke: INK, width: 1.6 });
        b += F.text(xa - 30, 26, o.A, { size: 12, bold: true }) + F.text(xb + 30, 26, o.B, { size: 12, bold: true });
        const t = (x, v) => F.text(x, cy + 5, show(v), { size: sz, bold: true });
        b += t(xa - 30, o.a) + t((xa + xb) / 2, o.ab) + t(xb + 30, o.b);
        b += F.text(W - 14, H - 14, show(o.n), { size: sz, bold: true, anchor: 'end' });
        return F.svg(W, H, b, { label: 'Venn diagram' });
    }
    /** Three-circle Venn diagram. g = { a, b, c, ab, ac, bc, abc, n } (each region alone). */
    function venn3(L, g) {
        const W = 280, H = 206, r = 52;
        const A = [112, 82], B = [168, 82], C = [140, 130];
        let b = F.rect(4, 4, W - 8, H - 8, { fill: '#ffffff', stroke: INK, width: 1.2 });
        [[A, FA], [B, FB], [C, FC]].forEach(([p, f]) => { b += F.circle(p[0], p[1], r, { fill: f, stroke: 'none', opacity: 0.5 }); });
        [A, B, C].forEach(p => { b += F.circle(p[0], p[1], r, { stroke: INK, width: 1.5 }); });
        b += F.text(62, 22, L[0], { size: 12, bold: true }) + F.text(218, 22, L[1], { size: 12, bold: true }) + F.text(86, 194, L[2], { size: 12, bold: true, anchor: 'end' });
        const t = (x, y, v) => F.text(x, y, show(v), { size: 14, bold: true });
        b += t(88, 72, g.a) + t(192, 72, g.b) + t(140, 166, g.c) + t(140, 64, g.ab) + t(112, 118, g.ac) + t(168, 118, g.bc) + t(140, 100, g.abc);
        b += F.text(W - 12, H - 12, show(g.n), { size: 14, bold: true, anchor: 'end' });
        return F.svg(W, H, b, { label: 'three-circle Venn diagram' });
    }

    // Survey contexts: two groups that can overlap.
    const SURVEYS = [
        { who: 'students', A: 'play soccer', B: 'play basketball', la: 'Soccer', lb: 'Basketball' },
        { who: 'families', A: 'own a cat', B: 'own a dog', la: 'Cat', lb: 'Dog' },
        { who: 'students', A: 'like pizza', B: 'like tacos', la: 'Pizza', lb: 'Tacos' },
        { who: 'students', A: 'take art', B: 'take music', la: 'Art', lb: 'Music' },
        { who: 'campers', A: 'can swim', B: 'can ride a bike', la: 'Swim', lb: 'Bike' },
        { who: 'readers', A: 'read comics', B: 'read mysteries', la: 'Comics', lb: 'Mysteries' },
        { who: 'children', A: 'have a brother', B: 'have a sister', la: 'Brother', lb: 'Sister' },
        { who: 'travelers', A: 'have visited Paris', B: 'have visited London', la: 'Paris', lb: 'London' },
        { who: 'club members', A: 'play chess', B: 'play the piano', la: 'Chess', lb: 'Piano' },
        { who: 'students', A: 'speak Spanish', B: 'speak French', la: 'Spanish', lb: 'French' },
    ];
    // Phrases about one or both groups: "play soccer and basketball", "can neither swim nor ride a bike".
    // Shared leading words: "have visited Paris" / "have visited London" share "have visited".
    function split2(s) {
        const A = s.A.split(' '), B = s.B.split(' ');
        let k = 0; while (k < A.length - 1 && k < B.length - 1 && A[k] === B[k] && !['a', 'an', 'the'].includes(A[k])) k++;
        return { pre: A.slice(0, k).join(' '), a: A.slice(k).join(' '), b: B.slice(k).join(' ') };
    }
    const restB = s => { const t = split2(s); return t.pre ? t.b : s.B; };
    const restA = s => { const t = split2(s); return t.pre ? t.a : s.A; };
    const bothW = s => { const t = split2(s); return t.pre ? `${t.pre} both ${t.a} and ${t.b}` : `both ${s.A} and ${s.B}`; };
    const neitherW = s => { const t = split2(s); return t.pre ? `${t.pre} neither ${t.a} nor ${t.b}` : `neither ${s.A} nor ${s.B}`; };
    /** \frac{k}{n}, followed by the lowest-terms form when that is different. */
    const pf = (k, n) => (CA.gcd(k, n) === 1 ? R`\frac{${k}}{${n}}` : R`\frac{${k}}{${n}}=${fr(k, n)}`);
    function asks(s) {
        return {
            onlyA: { w: `${s.A} but not ${restB(s)}`, f: g => g.a },
            onlyB: { w: `${s.B} but not ${restA(s)}`, f: g => g.b },
            both: { w: bothW(s), f: g => g.ab },
            or: { w: `${s.A} or ${restB(s)} (or both)`, f: g => g.a + g.b + g.ab },
            exactlyOne: { w: `${s.A} or ${restB(s)}, but not both`, f: g => g.a + g.b },
            neither: { w: neitherW(s), f: g => g.n },
        };
    }

    CA.register({
        id: 5,

        tutorial: [
            {
                h: 'What does "or" mean in probability?',
                html: R`
                <p>Roll a die. What is the probability of rolling <em>an even number <strong>or</strong> a number greater than 4</em>?
                   In probability, <strong>"A or B" means A happens, or B happens, or both happen</strong> — at least one of them.</p>
                <ul>
                    <li>Even numbers: \(\{2, 4, 6\}\)</li>
                    <li>Greater than 4: \(\{5, 6\}\)</li>
                    <li>Even <em>or</em> greater than 4: \(\{2, 4, 5, 6\}\) — four outcomes, so \(P=\frac46=\frac23\).</li>
                </ul>
                <p>Notice that 6 is in <em>both</em> lists, but it is still only <strong>one</strong> outcome of the die. We
                   count it once.</p>
                <div class="ca-key"><strong>Key idea.</strong> The outcomes of "A or B" are all the outcomes that are in A,
                   in B, or in both — each counted <strong>once</strong>. Mathematicians call this the <em>union</em> of A and B.</div>
                <div class="ca-tip">In everyday English, "soup or salad" often means <em>one but not both</em>. In maths,
                   "or" includes "both" unless the problem says "but not both" or "exactly one".</div>`,
            },
            {
                h: 'Mutually exclusive events: just add',
                html: R`
                <p>Two events are <strong>mutually exclusive</strong> if they <strong>cannot happen at the same time</strong> —
                   they share no outcomes. A marble cannot be red and blue at once; one die cannot show a 2 and a 5.</p>
                <p>When events are mutually exclusive, nothing is counted twice, so the probabilities simply add:</p>
                <div class="ca-formula">\[ P(A \text{ or } B) = P(A) + P(B) \quad\text{(only if A and B are mutually exclusive)} \]</div>
                <p><strong>Example.</strong> A bag has 5 red, 3 blue and 4 green marbles. \(P(\text{red or green})=\frac{5}{12}+\frac{4}{12}=\frac{9}{12}=\frac34\).</p>
                <p><strong>Example.</strong> A spinner lands on red with probability \(\frac14\) and on blue with probability \(\frac13\).
                   Since it cannot land on both, \(P(\text{red or blue})=\frac14+\frac13=\frac{3}{12}+\frac{4}{12}=\frac{7}{12}\).</p>
                <table>
                    <tr><th>Events</th><th>Can both happen?</th><th>Mutually exclusive?</th></tr>
                    <tr><td>roll a 2; roll a 5 (one die)</td><td>no</td><td>yes</td></tr>
                    <tr><td>roll an even number; roll a prime</td><td>yes — a 2</td><td>no</td></tr>
                    <tr><td>draw a king; draw a queen</td><td>no</td><td>yes</td></tr>
                    <tr><td>draw a king; draw a heart</td><td>yes — the king of hearts</td><td>no</td></tr>
                    <tr><td>a number is odd; a number is a multiple of 4</td><td>no</td><td>yes</td></tr>
                </table>
                <div class="ca-warn"><strong>Mutually exclusive is not the same as "different".</strong> "Even" and "prime"
                   sound different, but 2 is both. Always look for a shared outcome before you add.</div>`,
            },
            {
                h: 'Overlapping events: subtract the double count',
                html: R`
                <p>Draw one card from a standard deck. What is \(P(\text{king or heart})\)? There are 4 kings and 13 hearts.
                   If you just add, \(4+13=17\) — but the <strong>king of hearts</strong> was counted in <em>both</em>
                   groups. It is one card, so take it away once: \(4+13-1=16\) cards.</p>
                <p>\(P(\text{king or heart})=\frac{16}{52}=\frac{4}{13}\).</p>
                <p>The same thing works with probabilities instead of counts. This is the <strong>addition rule</strong>:</p>
                <div class="ca-formula">\[ P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B) \]</div>
                <p><strong>Why it works.</strong> Adding \(P(A)+P(B)\) counts every outcome in the overlap <em>twice</em> —
                   once as part of A and once as part of B. Subtracting \(P(A \text{ and } B)\) removes one of those copies,
                   so each outcome is counted exactly once.</p>
                <p>For mutually exclusive events \(P(A \text{ and } B)=0\), and the rule becomes the simple "just add" rule —
                   so the addition rule <em>always</em> works.</p>
                <div class="ca-warn"><strong>The classic mistake</strong> is to add and forget to subtract. A quick warning
                   sign: if your answer for \(P(A\text{ or }B)\) is more than 1, you have certainly double-counted. (But a
                   double-counted answer can also be less than 1, so don't rely on that check alone.)</div>`,
            },
            {
                h: 'Venn diagrams',
                html: R`
                <p>A <strong>Venn diagram</strong> shows two events as overlapping circles inside a rectangle. The rectangle is
                   the whole sample space. The two circles cut it into <strong>four regions</strong>:</p>
                ${F.row(venn2({ A: 'A', B: 'B', a: 'only A', ab: 'both', b: 'only B', n: 'neither', size: 12 }))}
                <table>
                    <tr><th>Region</th><th>Meaning</th></tr>
                    <tr><td>only A</td><td>in A but not in B</td></tr>
                    <tr><td>both</td><td>in A and in B (the overlap)</td></tr>
                    <tr><td>only B</td><td>in B but not in A</td></tr>
                    <tr><td>neither</td><td>outside both circles</td></tr>
                </table>
                <p>The number written in each region counts the outcomes (or people) in that region <em>only</em>. So:</p>
                <ul>
                    <li>Total in A \(=\) only A \(+\) both. &nbsp; Total in B \(=\) only B \(+\) both.</li>
                    <li>A or B \(=\) only A \(+\) both \(+\) only B — the three regions inside the circles.</li>
                    <li>Exactly one of them \(=\) only A \(+\) only B.</li>
                    <li>Grand total \(=\) all four regions added.</li>
                </ul>
                <p><strong>Example.</strong> In the diagram, 30 students were asked about soccer and basketball.</p>
                ${F.row(venn2({ A: 'Soccer', B: 'Basketball', a: 13, ab: 5, b: 7, n: 5 }))}
                <p>\(P(\text{plays soccer})=\frac{13+5}{30}=\frac{18}{30}=\frac35\), &nbsp; \(P(\text{soccer or basketball})=\frac{13+5+7}{30}=\frac{25}{30}=\frac56\),
                   &nbsp; \(P(\text{neither})=\frac{5}{30}=\frac16\).</p>
                <div class="ca-warn">"18 play soccer" means the <em>whole</em> soccer circle is 18 — not the "only soccer"
                   region. This is the number-one Venn diagram trap.</div>`,
            },
            {
                h: 'Filling in a Venn diagram: start in the middle',
                html: R`
                <p>Survey problems usually tell you the circle totals and the overlap. Fill the diagram <strong>from the
                   middle outwards</strong>:</p>
                <p><strong>Example.</strong> 40 families were asked about pets. 22 own a cat, 15 own a dog, and 6 own both.</p>
                <ol>
                    <li>Overlap first: <strong>6</strong> own both.</li>
                    <li>Only cat: \(22-6=16\). &nbsp; Only dog: \(15-6=9\).</li>
                    <li>Neither: \(40-(16+6+9)=40-31=9\).</li>
                </ol>
                ${F.row(venn2({ A: 'Cat', B: 'Dog', a: 16, ab: 6, b: 9, n: 9 }))}
                <p>Now any probability can be read off. \(P(\text{exactly one kind of pet})=\frac{16+9}{40}=\frac{25}{40}=\frac58\).</p>
                <p>Check with the addition rule: \(P(\text{cat or dog})=\frac{22}{40}+\frac{15}{40}-\frac{6}{40}=\frac{31}{40}\),
                   and \(P(\text{neither})=1-\frac{31}{40}=\frac{9}{40}\). ✓</p>
                <div class="ca-tip"><strong>"Neither" is the complement of "or".</strong> \(P(\text{neither A nor B})=1-P(A\text{ or }B)\).
                   This is often the quickest route to a "neither" question.</div>`,
            },
            {
                h: 'Numbers: "a multiple of 3 or a multiple of 5"',
                html: R`
                <p>A whole number from 1 to 60 is picked at random. What is \(P(\text{multiple of 4 or multiple of 6})\)?</p>
                <ul>
                    <li>Multiples of 4 up to 60: \(60\div4=15\).</li>
                    <li>Multiples of 6 up to 60: \(60\div6=10\).</li>
                    <li>Multiples of <strong>both</strong>: these are the multiples of the <strong>LCM</strong>, 12: \(60\div12=5\).</li>
                    <li>Either one: \(15+10-5=20\), so \(P=\frac{20}{60}=\frac13\).</li>
                </ul>
                <div class="ca-warn"><strong>The overlap is the LCM, not the product.</strong> A number that is a multiple of 4
                   and of 6 is a multiple of 12, not just of 24. (For 3 and 5 the LCM is 15, which does equal \(3\times5\).)</div>
                <div class="ca-tip">To count the multiples of \(k\) from 1 to \(N\), divide and round down: there are
                   \(\lfloor N\div k\rfloor\) of them. From 1 to 50 there are \(\lfloor 50\div 7\rfloor=7\) multiples of 7.</div>`,
            },
            {
                h: 'Working backwards with the addition rule',
                html: R`
                <p>The addition rule links four quantities: \(P(A)\), \(P(B)\), \(P(A\text{ and }B)\) and \(P(A\text{ or }B)\).
                   Know any three and you can find the fourth.</p>
                <p><strong>Example.</strong> \(P(A)=0.5\), \(P(B)=0.4\) and \(P(A\text{ or }B)=0.7\). Find \(P(A\text{ and }B)\).</p>
                <p>\(0.7=0.5+0.4-P(A\text{ and }B)\), so \(P(A\text{ and }B)=0.9-0.7=0.2\).</p>
                <p><strong>Survey version.</strong> In a class of 32, 20 like math, 18 like science and 4 like neither. How many like both?</p>
                <p>\(32-4=28\) like at least one. But \(20+18=38\), which is 10 too many — those 10 were counted twice.
                   So <strong>10 like both</strong>.</p>
                <div class="ca-key"><strong>Key idea.</strong> Both \(= P(A)+P(B)-P(A\text{ or }B)\). The overlap is exactly
                   the amount by which the two circles "overflow" the space they cover together.</div>`,
            },
            {
                h: 'Challenge: three circles',
                html: R`
                <p>With three events, a Venn diagram has 8 regions: 7 inside the circles plus "none of them".</p>
                ${F.row(venn3(['French', 'Spanish', 'German'], { a: 9, b: 7, c: 5, ab: 4, ac: 2, bc: 3, abc: 1, n: 9 }))}
                <p>This diagram shows 40 students and the languages they study. Read carefully:</p>
                <ul>
                    <li>Exactly two languages: \(4+2+3=9\) students, so \(P=\frac{9}{40}\).</li>
                    <li>At least two languages: \(9+1=10\), so \(P=\frac{10}{40}=\frac14\).</li>
                    <li>French total: \(9+4+2+1=16\) — every region inside the French circle.</li>
                </ul>
                <div class="ca-tip">With three circles, always fill in the <strong>center first</strong> (all three), then the
                   three "exactly two" regions, then the "only" regions, then the outside.</div>`,
            },
        ],

        summary: [
            { topic: '"Or"', points: [
                R`"A or B" means A, B or both — every outcome counted once.`,
                R`"Exactly one" and "but not both" leave out the overlap.`,
            ] },
            { topic: 'Mutually exclusive', points: [
                'Cannot happen together; no shared outcomes.',
                R`Then just add: \(P(A\text{ or }B)=P(A)+P(B)\).`,
            ] },
            { topic: 'Addition rule', points: [
                R`\(P(A\text{ or }B)=P(A)+P(B)-P(A\text{ and }B)\).`,
                'Subtract the overlap because it was counted twice.',
                R`Overlap of multiples: use the LCM. Neither \(=1-P(A\text{ or }B)\).`,
            ] },
            { topic: 'Venn diagrams', points: [
                'Fill from the middle outward.',
                'A circle total = only + both. Grand total = all regions.',
            ] },
        ],

        examples: [
            {
                title: 'Mutually exclusive: just add',
                q: R`A bag has 7 red, 5 blue, 6 green and 2 yellow marbles. One is picked at random. Find \(P(\text{red or yellow})\).`,
                steps: [
                    R`A marble cannot be red and yellow at the same time, so the events are mutually exclusive.`,
                    R`\(P(\text{red})=\frac{7}{20}\) and \(P(\text{yellow})=\frac{2}{20}\).`,
                    R`\(P(\text{red or yellow})=\frac{7}{20}+\frac{2}{20}=\frac{9}{20}\).`,
                ],
                answer: R`\(\frac{9}{20}\)`,
            },
            {
                title: 'A king or a heart',
                q: R`A card is drawn from a standard 52-card deck. What is the probability it is a face card or a heart?`,
                steps: [
                    R`Face cards: J, Q, K in 4 suits, so 12. Hearts: 13.`,
                    R`Overlap: the face cards that are hearts — J♥, Q♥, K♥ — 3 cards, counted in both groups.`,
                    R`\(P=\frac{12}{52}+\frac{13}{52}-\frac{3}{52}=\frac{22}{52}=\frac{11}{26}\).`,
                ],
                answer: R`\(\frac{11}{26}\)`,
            },
            {
                title: 'Multiples: use the LCM for the overlap',
                q: R`A whole number from 1 to 50 is chosen at random. What is the probability that it is a multiple of 3 or a multiple of 5?`,
                steps: [
                    R`Multiples of 3: \(\lfloor 50\div3\rfloor=16\). Multiples of 5: \(50\div5=10\).`,
                    R`Multiples of both are multiples of \(\text{LCM}(3,5)=15\): 15, 30, 45 — 3 numbers.`,
                    R`\(16+10-3=23\) numbers, so \(P=\frac{23}{50}\).`,
                ],
                answer: R`\(\frac{23}{50}\)`,
            },
            {
                title: 'A survey Venn diagram',
                q: R`In a group of 36 campers, 20 can swim, 17 can ride a bike and 8 can do both. A camper is picked at random. Find the probability that the camper can swim but cannot ride a bike, and the probability that the camper can do neither.`,
                steps: [
                    R`Start in the middle: 8 can do both.`,
                    R`Only swim: \(20-8=12\). Only bike: \(17-8=9\).`,
                    R`Neither: \(36-(12+8+9)=7\).`,
                    R`\(P(\text{swim, not bike})=\frac{12}{36}=\frac13\); \(P(\text{neither})=\frac{7}{36}\).`,
                ],
                fig: venn2({ A: 'Swim', B: 'Bike', a: 12, ab: 8, b: 9, n: 7 }),
                answer: R`\(\frac13\) and \(\frac{7}{36}\)`,
            },
            {
                title: 'Working back to the overlap',
                q: R`For two events, \(P(A)=0.45\), \(P(B)=0.3\) and \(P(\text{neither }A\text{ nor }B)=0.4\). Find \(P(A\text{ and }B)\).`,
                steps: [
                    R`Neither is the complement of "or": \(P(A\text{ or }B)=1-0.4=0.6\).`,
                    R`Addition rule: \(0.6=0.45+0.3-P(A\text{ and }B)\).`,
                    R`\(P(A\text{ and }B)=0.75-0.6=0.15\).`,
                ],
                answer: R`\(0.15\)`,
            },
            {
                title: 'Three circles',
                q: R`The Venn diagram shows the 40 students studying French, Spanish and German. A student is picked at random. What is the probability that the student studies French or Spanish but not German?`,
                fig: venn3(['French', 'Spanish', 'German'], { a: 9, b: 7, c: 5, ab: 4, ac: 2, bc: 3, abc: 1, n: 9 }),
                steps: [
                    R`Inside the French or Spanish circles but outside the German circle: only French (9), only Spanish (7), and French-and-Spanish-only (4).`,
                    R`\(9+7+4=20\) students.`,
                    R`\(P=\frac{20}{40}=\frac12\).`,
                ],
                answer: R`\(\frac12\)`,
            },
        ],

        practice: [
            {
                id: 'exclusive-add', name: 'Mutually exclusive: just add', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const k = rng.int(3, 4), cols = rng.sample(COLORS, k), cnt = cols.map(() => rng.int(1, 12)), c = rng.pick(CONTAINERS);
                        const [i, j] = rng.sample(range(0, k - 1), 2), tot = sum(cnt);
                        return mk(R`${cap(c.box)} holds ${list(cols.map((x, t) => `${cnt[t]} ${x}`))} ${c.item}. One is picked at random. What is the probability that it is ${cols[i]} or ${cols[j]}?`,
                            CA.frac(cnt[i] + cnt[j], tot),
                            R`The events cannot happen together, so add: \(\frac{${cnt[i]}}{${tot}}+\frac{${cnt[j]}}{${tot}}=${fr(cnt[i] + cnt[j], tot)}\).`,
                            { parts: [[cnt[i], tot], [cnt[j], tot]] });
                    }
                    if (kind === 1) {
                        // Given probabilities of outcomes that cannot happen together, as fractions with different denominators.
                        const who = rng.pick(NAMES);
                        const ctx = rng.pick([
                            { lead: 'A spinner has red, blue, green and yellow sections of different sizes.', opts: ['red', 'blue', 'green', 'yellow'], ev: x => `it lands on ${x}` },
                            { lead: `${who} gets to school in exactly one way each day.`, opts: ['walks', 'cycles', 'takes the bus', 'gets a ride'], ev: x => `${who} ${x}` },
                            { lead: 'Each raffle ticket wins exactly one prize, or nothing.', opts: ['a book', 'a game', 'a ball', 'a puzzle'], ev: x => `a ticket wins ${x}` },
                            { lead: 'A weather forecast lists the chance of each kind of day.', opts: ['sunny', 'cloudy', 'rainy', 'snowy'], ev: x => `tomorrow is ${x}` },
                        ]);
                        let d1, d2, n1, n2;
                        do { d1 = rng.pick([3, 4, 5, 6, 8, 10, 12]); d2 = rng.pick([3, 4, 5, 6, 8, 10, 12]); n1 = rng.int(1, d1 - 1); n2 = rng.int(1, d2 - 1); }
                        while (d1 === d2 || CA.gcd(n1, d1) !== 1 || CA.gcd(n2, d2) !== 1 || n1 / d1 + n2 / d2 >= 0.95);
                        const [x, y] = rng.sample(ctx.opts, 2);
                        const L = CA.lcm(d1, d2);
                        return mk(R`${ctx.lead} The probability that ${ctx.ev(x)} is \(${fr(n1, d1)}\), and the probability that ${ctx.ev(y)} is \(${fr(n2, d2)}\). What is the probability that one or the other happens?`,
                            CA.frac(n1 * d2 + n2 * d1, d1 * d2),
                            R`The two cannot both happen, so add: \(\frac{${n1 * L / d1}}{${L}}+\frac{${n2 * L / d2}}{${L}}=${fr(n1 * d2 + n2 * d1, d1 * d2)}\).`,
                            { parts: [[n1, d1], [n2, d2]] });
                    }
                    const aNum = k => ([8, 11, 18].includes(k) ? `an ${k}` : `a ${k}`);
                    const sides = rng.pick([6, 8, 10, 12, 20]), [u, v] = rng.sample(range(1, sides), 2).sort((p, q) => p - q);
                    const lowRun = rng.bool();
                    const cntA = lowRun ? u : 1;
                    if (lowRun && v === u + 1) return this.gen(rng);
                    const w = lowRun ? `a number less than ${u + 1} or ${aNum(v)}` : `${aNum(u)} or ${aNum(v)}`;
                    return mk(R`A fair die numbered 1 to ${sides} is rolled once. What is the probability of rolling ${w}?`,
                        CA.frac(cntA + 1, sides),
                        R`These cannot happen together, so add: \(\frac{${cntA}}{${sides}}+\frac{1}{${sides}}=${fr(cntA + 1, sides)}\).`,
                        { sides, A: lowRun ? range(1, u) : [u], B: [v] });
                },
            },
            {
                id: 'which-exclusive', name: 'Which events are mutually exclusive?', level: 1,
                gen(rng) {
                    // A universe of equally likely outcomes, a way to make random events on it, and a way to name an outcome.
                    const u = rng.int(0, 2);
                    let U, spec, ev, name, lead;
                    if (u < 2) {
                        const n = u === 0 ? rng.pick([6, 8, 10, 12, 20]) : rng.int(10, 30);
                        U = range(1, n); spec = () => randNumSpec(rng, n); ev = numEv; name = x => String(x);
                        lead = u === 0 ? `A die numbered 1 to ${n} is rolled once.` : `One card is drawn from cards numbered 1 to ${n}.`;
                    } else {
                        U = DECK; ev = cardEv; name = c => `${RNAME[c.r] ? RNAME[c.r] : c.r} of ${c.s}`;
                        spec = () => rng.pick([{ t: 'rank', v: rng.pick(RANKS) }, { t: 'suit', v: rng.pick(SUITS) }, { t: 'color', v: rng.pick(['red', 'black']) }, { t: 'face' }, { t: 'numLe', v: rng.int(3, 9) }, { t: 'evenNum' }]);
                        lead = 'One card is drawn from a standard 52-card deck.';
                    }
                    const want = rng.bool(0.65);       // true: find the exclusive pair; false: find the pair that is NOT exclusive
                    const sets = s => U.filter(ev(s).t);
                    const ok = s => { const k = sets(s).length; return k > 0 && k < U.length; };
                    let good = null; const bad = [], seen = new Set();
                    for (let tries = 0; tries < 600 && (!good || bad.length < 3); tries++) {
                        const a = spec(), b = spec();
                        const key = [ev(a).w, ev(b).w].sort().join('|');
                        if (sameSpec(a, b) || ev(a).w === ev(b).w || !ok(a) || !ok(b) || seen.has(key)) continue;
                        const excl = sets(a).filter(ev(b).t).length === 0;
                        const txt = `“${ev(a).w}” and “${ev(b).w}”`;
                        if (excl === want && !good) { good = { txt, a, b }; seen.add(key); }
                        else if (excl !== want && bad.length < 3) { bad.push({ txt, a, b }); seen.add(key); }
                    }
                    if (!good || bad.length < 3) return this.gen(rng);
                    const ans = CA.mc(rng, good.txt, bad.map(x => x.txt));
                    const shared = x => { const s0 = sets(x.a).filter(ev(x.b).t); return `${ev(x.a).w} and ${ev(x.b).w} can both happen (e.g. ${name(s0[0])})`; };
                    const sol = want
                        ? R`${cap(ev(good.a).w)} and ${ev(good.b).w} have no outcome in common, so they cannot happen together. In the others, ${bad.map(shared).join('; ')}.`
                        : R`${cap(shared(good))}, so they are not mutually exclusive. Each of the other pairs has no outcome in common.`;
                    return mk(R`${lead} Which pair of events is ${want ? '' : '<strong>not</strong> '}mutually exclusive?`, ans, sol,
                        { u, U, want, good: [good.a, good.b], bad: bad.map(x => [x.a, x.b]), choices: ans.choices });
                },
            },
            {
                id: 'venn-read', name: 'Read a Venn diagram', level: 1,
                gen(rng) {
                    const s = rng.pick(SURVEYS), g = { a: rng.int(2, 18), b: rng.int(2, 18), ab: rng.int(1, 10), n: rng.int(0, 12) };
                    const T = g.a + g.b + g.ab + g.n;
                    const A = asks(s), key = rng.pick(['onlyA', 'onlyB', 'both', 'or', 'neither', 'exactlyOne', 'totalA']);
                    let w, k;
                    if (key === 'totalA') { w = s.A; k = g.a + g.ab; } else { w = A[key].w; k = A[key].f(g); }
                    if (k === 0) return this.gen(rng);
                    const prob = rng.bool(0.6);
                    const q = prob ? R`The Venn diagram shows ${T} ${s.who}. One of them is picked at random. What is the probability that they ${w}?`
                        : R`The Venn diagram shows ${T} ${s.who}. How many of them ${w}?`;
                    const how = { onlyA: 'the "only" region of the first circle', onlyB: 'the "only" region of the second circle', both: 'the overlap', or: 'all three regions inside the circles', neither: 'the region outside both circles', exactlyOne: 'the two "only" regions', totalA: 'the whole first circle (only + both)' }[key];
                    return mk(q, prob ? CA.frac(k, T) : CA.num(k),
                        R`Use ${how}: ${k}.${prob ? R` Total ${g.a}+${g.ab}+${g.b}+${g.n} = ${T}, so \(P=${fr(k, T)}\).` : ''}`,
                        { g, key, prob }, venn2({ A: s.la, B: s.lb, ...g }));
                },
            },
            {
                id: 'or-one-die', name: 'Either-or on one die', level: 1,
                gen(rng) {
                    const n = rng.pick([6, 8, 10, 12, 20]), T = range(1, n);
                    const a = randNumSpec(rng, n), b = randNumSpec(rng, n);
                    const EA = numEv(a), EB = numEv(b);
                    if (sameSpec(a, b) || EA.w === EB.w) return this.gen(rng);
                    const sA = T.filter(EA.t), sB = T.filter(EB.t), both = sA.filter(EB.t), or = T.filter(x => EA.t(x) || EB.t(x));
                    if (!sA.length || !sB.length || !both.length || or.length === n) return this.gen(rng);
                    return mk(R`A fair die numbered 1 to ${n} is rolled. What is the probability of rolling ${EA.w} or ${EB.w}?`,
                        CA.frac(or.length, n),
                        R`${cap(EA.w)}: ${sA.join(', ')}. ${cap(EB.w)}: ${sB.join(', ')}. Together, counting ${both.join(', ')} once: ${or.length} numbers. \(${sA.length}+${sB.length}-${both.length}=${or.length}\), so \(P=${fr(or.length, n)}\).`,
                        { n, a, b });
                },
            },
            {
                id: 'cards-or', name: 'Cards: a king or a heart', level: 2,
                gen(rng) {
                    const pool = () => rng.pick([
                        { t: 'rank', v: rng.pick(RANKS) }, { t: 'rank', v: rng.pick(['A', 'J', 'Q', 'K']) },
                        { t: 'suit', v: rng.pick(SUITS) }, { t: 'suit', v: rng.pick(SUITS) },
                        { t: 'color', v: rng.pick(['red', 'black']) }, { t: 'face' },
                        { t: 'numLe', v: rng.int(3, 9) }, { t: 'evenNum' },
                    ]);
                    const a = pool(), b = pool();
                    if (a.t === b.t) return this.gen(rng);
                    if ((a.t === 'face' && b.t === 'rank' && 'JQK'.includes(b.v)) || (b.t === 'face' && a.t === 'rank' && 'JQK'.includes(a.v))) return this.gen(rng);
                    const EA = cardEv(a), EB = cardEv(b);
                    const nA = DECK.filter(EA.t).length, nB = DECK.filter(EB.t).length, nAB = DECK.filter(c => EA.t(c) && EB.t(c)).length;
                    const nOr = nA + nB - nAB;
                    return mk(R`A card is drawn at random from a standard 52-card deck. What is the probability that it is ${EA.w} or ${EB.w}?`,
                        CA.frac(nOr, 52),
                        R`There are ${nA} ${EA.p} and ${nB} ${EB.p}; ${nAB} card${nAB === 1 ? ' is' : 's are'} both${nAB ? ' (counted twice)' : ''}. \(\frac{${nA}+${nB}-${nAB}}{52}=${pf(nOr, 52)}\).`,
                        { a, b });
                },
            },
            {
                id: 'multiples-or', name: 'Multiples of 3 or of 5', level: 2,
                gen(rng) {
                    const N = rng.pick([20, 24, 30, 36, 40, 48, 50, 60, 72, 80, 90, 100]);
                    let a, b; do { a = rng.int(2, 9); b = rng.int(2, 9); } while (a >= b);
                    const L = CA.lcm(a, b), na = Math.floor(N / a), nb = Math.floor(N / b), nl = Math.floor(N / L), or = na + nb - nl;
                    const ask = rng.pick(['or', 'or', 'neither', 'butNot']);
                    let w, k, tail;
                    if (ask === 'or') { w = `a multiple of ${a} or a multiple of ${b}`; k = or; tail = R`\(${na}+${nb}-${nl}=${or}\)`; }
                    else if (ask === 'neither') { w = `neither a multiple of ${a} nor a multiple of ${b}`; k = N - or; tail = R`\(${N}-(${na}+${nb}-${nl})=${N - or}\)`; }
                    else { w = `a multiple of ${a} but not a multiple of ${b}`; k = na - nl; tail = R`\(${na}-${nl}=${na - nl}\)`; }
                    return mk(R`A whole number from 1 to ${N} is chosen at random. What is the probability that it is ${w}?`,
                        CA.frac(k, N),
                        R`Multiples of ${a}: ${na}. Multiples of ${b}: ${nb}. Multiples of both (that is, of the LCM ${L}): ${nl}. Favorable: ${tail}, so \(P=${pf(k, N)}\).`,
                        { N, a, b, ask });
                },
            },
            {
                id: 'rule-formula', name: 'Use the addition rule', level: 2,
                gen(rng) {
                    const dec = rng.bool();
                    const d = dec ? rng.pick([10, 20, 100]) : rng.pick([12, 15, 18, 24, 30, 36]);
                    let a, b, ab;
                    do { a = rng.int(2, d - 2); b = rng.int(2, d - 2); ab = rng.int(1, Math.min(a, b) - 1); } while (a + b - ab > d - 1 || (d === 100 && (a % 5 || b % 5 || ab % 5)));
                    const or = a + b - ab, nei = d - or;
                    const v = x => (dec ? String(x / d) : fr(x, d));
                    const P = s => R`P(${s})`;
                    const ask = rng.pick(['or', 'and', 'B', 'neither', 'andFromNeither']);
                    let q, k, sol;
                    if (ask === 'or') { q = R`\(${P('A')}=${v(a)}\), \(${P('B')}=${v(b)}\) and \(${P(R`A\text{ and }B`)}=${v(ab)}\). Find \(${P(R`A\text{ or }B`)}\).`; k = or; sol = R`\(${v(a)}+${v(b)}-${v(ab)}=${v(or)}\).`; }
                    else if (ask === 'and') { q = R`\(${P('A')}=${v(a)}\), \(${P('B')}=${v(b)}\) and \(${P(R`A\text{ or }B`)}=${v(or)}\). Find \(${P(R`A\text{ and }B`)}\).`; k = ab; sol = R`\(${P(R`A\text{ and }B`)}=${v(a)}+${v(b)}-${v(or)}=${v(ab)}\).`; }
                    else if (ask === 'B') { q = R`\(${P('A')}=${v(a)}\), \(${P(R`A\text{ and }B`)}=${v(ab)}\) and \(${P(R`A\text{ or }B`)}=${v(or)}\). Find \(${P('B')}\).`; k = b; sol = R`\(${v(or)}=${v(a)}+${P('B')}-${v(ab)}\), so \(${P('B')}=${v(or)}-${v(a)}+${v(ab)}=${v(b)}\).`; }
                    else if (ask === 'neither') { q = R`\(${P('A')}=${v(a)}\), \(${P('B')}=${v(b)}\) and \(${P(R`A\text{ and }B`)}=${v(ab)}\). Find the probability that neither A nor B happens.`; k = nei; sol = R`\(${P(R`A\text{ or }B`)}=${v(a)}+${v(b)}-${v(ab)}=${v(or)}\), so neither is \(1-${v(or)}=${v(nei)}\).`; }
                    else { q = R`\(${P('A')}=${v(a)}\), \(${P('B')}=${v(b)}\), and the probability that neither A nor B happens is \(${v(nei)}\). Find \(${P(R`A\text{ and }B`)}\).`; k = ab; sol = R`\(${P(R`A\text{ or }B`)}=1-${v(nei)}=${v(or)}\); then \(${P(R`A\text{ and }B`)}=${v(a)}+${v(b)}-${v(or)}=${v(ab)}\).`; }
                    return mk('For two events A and B, ' + q + (dec ? ' Give a decimal.' : ' Give a fraction in lowest terms.'),
                        dec ? CA.num(k / d) : CA.frac(k, d), sol, { d, a, b, ab, ask });
                },
            },
            {
                id: 'survey', name: 'Survey problems: draw the Venn diagram', level: 2,
                gen(rng) {
                    const s = rng.pick(SURVEYS);
                    const g = { a: rng.int(3, 20), b: rng.int(3, 20), ab: rng.int(1, 12), n: rng.int(1, 12) };
                    const T = g.a + g.b + g.ab + g.n, nA = g.a + g.ab, nB = g.b + g.ab;
                    const A = asks(s), key = rng.pick(['onlyA', 'onlyB', 'neither', 'exactlyOne', 'or']);
                    const k = A[key].f(g);
                    return mk(R`In a survey of ${T} ${s.who}, ${nA} ${s.A}, ${nB} ${s.B}, and ${g.ab} ${g.ab === 1 ? 'does' : 'do'} both. One of the ${s.who} is chosen at random. What is the probability that they ${A[key].w}?`,
                        CA.frac(k, T),
                        R`Fill from the middle: both ${g.ab}; only ${lc(s.la)} \(${nA}-${g.ab}=${g.a}\); only ${lc(s.lb)} \(${nB}-${g.ab}=${g.b}\); neither \(${T}-${g.a + g.ab + g.b}=${g.n}\). So \(P=${pf(k, T)}\).`,
                        { T, nA, nB, ab: g.ab, key });
                },
            },
            {
                id: 'venn-missing', name: 'Venn diagram with a missing number', level: 2,
                gen(rng) {
                    const s = rng.pick(SURVEYS);
                    const g = { a: rng.int(2, 18), b: rng.int(2, 18), ab: rng.int(1, 10), n: rng.int(1, 12) };
                    const T = g.a + g.b + g.ab + g.n, nA = g.a + g.ab, nB = g.b + g.ab;
                    const hide = rng.pick(['n', 'a', 'b', 'ab']);
                    const shown = { ...g, [hide]: '?' };
                    let clue;
                    if (hide === 'n') clue = `There are ${T} ${s.who} in all.`;
                    else if (hide === 'a') clue = `Altogether ${nA} ${s.who} ${s.A}.`;
                    else if (hide === 'b') clue = `Altogether ${nB} ${s.who} ${s.B}.`;
                    else clue = `There are ${T} ${s.who} in all.`;
                    const A = asks(s);
                    const key = rng.pick(['onlyA', 'onlyB', 'both', 'neither', 'or', 'exactlyOne']);
                    const k = A[key].f(g);
                    const found = { n: R`missing number is \(${T}-(${g.a}+${g.ab}+${g.b})=${g.n}\)`, a: R`missing number is \(${nA}-${g.ab}=${g.a}\)`, b: R`missing number is \(${nB}-${g.ab}=${g.b}\)`, ab: R`missing number is \(${T}-(${g.a}+${g.b}+${g.n})=${g.ab}\)` }[hide];
                    return mk(R`${clue} One of the ${s.who} in the Venn diagram is picked at random. What is the probability that they ${A[key].w}?`,
                        CA.frac(k, T),
                        R`First the ${found}. ${hide === 'a' || hide === 'b' ? `Total: ${T}. ` : ''}Favorable: ${k}, so \(P=${fr(k, T)}\).`,
                        { g, hide, key, T }, venn2({ A: s.la, B: s.lb, ...shown }));
                },
            },
            {
                id: 'two-dice-or', name: 'Two dice: either-or', level: 2,
                gen(rng) {
                    const pool = () => rng.pick([
                        { t: 'sum', v: rng.int(4, 10) }, { t: 'sumGe', v: rng.int(9, 11) }, { t: 'double' },
                        { t: 'some', v: rng.int(1, 6) }, { t: 'bothEven' }, { t: 'first', v: rng.int(1, 6) }, { t: 'diff', v: rng.int(1, 3) },
                    ]);
                    const a = pool(), b = pool();
                    if (a.t === b.t) return this.gen(rng);
                    const EA = diceEv(a), EB = diceEv(b);
                    const nA = DICE.filter(EA.t).length, nB = DICE.filter(EB.t).length, nAB = DICE.filter(x => EA.t(x) && EB.t(x)).length;
                    const both = DICE.filter(x => EA.t(x) && EB.t(x)).map(([p, q]) => `(${p}, ${q})`);
                    const or = nA + nB - nAB;
                    return mk(R`A red die and a blue die are rolled. What is the probability of getting ${EA.w} or ${EB.w}?`,
                        CA.frac(or, 36),
                        R`Out of 36 outcomes: ${nA} give ${EA.w}, ${nB} give ${EB.w}, and ${nAB} ${nAB === 1 ? 'gives' : 'give'} both${nAB ? `: ${both.join(', ')}` : ''}. \(\frac{${nA}+${nB}-${nAB}}{36}=${fr(or, 36)}\).`,
                        { a, b });
                },
            },
            {
                id: 'find-overlap', name: 'Work back to the overlap', level: 3,
                gen(rng) {
                    const s = rng.pick(SURVEYS);
                    const g = { a: rng.int(2, 16), b: rng.int(2, 16), ab: rng.int(2, 12), n: rng.int(1, 10) };
                    const T = g.a + g.b + g.ab + g.n, nA = g.a + g.ab, nB = g.b + g.ab;
                    const A = asks(s), key = rng.pick(['both', 'onlyA', 'onlyB', 'exactlyOne']);
                    const k = A[key].f(g);
                    const style = rng.int(0, 1);
                    const q = style === 0
                        ? R`There are ${T} ${s.who}. ${nA} ${s.A}, ${nB} ${s.B}, and ${g.n} ${s.A.startsWith('can') ? 'can do' : g.n === 1 ? 'does' : 'do'} neither. One is picked at random. What is the probability that they ${A[key].w}?`
                        : R`Each of ${T} ${s.who} was asked two questions. ${nA} said they ${s.A}; ${nB} said they ${s.B}; ${T - g.n} said yes to at least one. One is picked at random. Find the probability that they ${A[key].w}.`;
                    return mk(q, CA.frac(k, T),
                        R`At least one: ${T - g.n}. Both \(=${nA}+${nB}-${T - g.n}=${g.ab}\) (the amount counted twice). Only ${lc(s.la)} ${g.a}, only ${lc(s.lb)} ${g.b}. Favorable: ${k}, so \(P=${fr(k, T)}\).`,
                        { T, nA, nB, atLeast: T - g.n, key });
                },
            },
            {
                id: 'least-most', name: 'Least and greatest possible overlap', level: 3,
                gen(rng) {
                    const s = rng.pick(SURVEYS);
                    const T = rng.pick([20, 24, 25, 30, 32, 35, 40, 45, 50]);
                    const nA = rng.int(Math.ceil(T * 0.4), T - 2), nB = rng.int(Math.ceil(T * 0.4), T - 2);
                    const ask = rng.pick(['minBoth', 'maxBoth', 'maxNeither', 'minNeither']);
                    if (ask === 'minNeither' && nA + nB >= T) return this.gen(rng);
                    if (ask === 'minBoth' && nA + nB <= T) return this.gen(rng);
                    const v = { minBoth: nA + nB - T, maxBoth: Math.min(nA, nB), maxNeither: T - Math.max(nA, nB), minNeither: T - nA - nB }[ask];
                    const w = { minBoth: `the <strong>least</strong> possible number who ${bothW(s)}`,
                        maxBoth: `the <strong>greatest</strong> possible number who ${bothW(s)}`,
                        maxNeither: `the <strong>greatest</strong> possible number who do neither`,
                        minNeither: `the <strong>least</strong> possible number who do neither` }[ask];
                    const sol = {
                        minBoth: R`The two groups total \(${nA}+${nB}=${nA + nB}\), but there are only ${T} ${s.who}, so at least \(${nA + nB}-${T}=${v}\) must be in both.`,
                        maxBoth: R`The overlap cannot be bigger than the smaller group, ${Math.min(nA, nB)}; that happens when the smaller group sits inside the larger one.`,
                        maxNeither: R`Neither is largest when the overlap is largest, i.e. one group lies inside the other: \(${T}-${Math.max(nA, nB)}=${v}\).`,
                        minNeither: R`Neither is smallest when there is no overlap: \(${T}-${nA}-${nB}=${v}\).`,
                    }[ask];
                    return mk(R`Of ${T} ${s.who}, ${nA} ${s.A} and ${nB} ${s.B}. What is ${w}?`, CA.num(v), sol, { T, nA, nB, ask });
                },
            },
            {
                id: 'venn-three', name: 'Three-circle Venn diagrams', level: 3,
                gen(rng) {
                    const ctx = rng.pick([
                        { who: 'students', L: ['French', 'Spanish', 'German'], verb: 'study', keep: true },
                        { who: 'students', L: ['Soccer', 'Tennis', 'Chess'], verb: 'play' },
                        { who: 'musicians', L: ['Piano', 'Guitar', 'Drums'], verb: 'play' },
                        { who: 'people', L: ['Tea', 'Coffee', 'Juice'], verb: 'drink' },
                        { who: 'students', L: ['Art', 'Music', 'Drama'], verb: 'take' },
                        { who: 'shoppers', L: ['Apples', 'Bananas', 'Grapes'], verb: 'bought' },
                    ]);
                    const g = { a: rng.int(1, 12), b: rng.int(1, 12), c: rng.int(1, 12), ab: rng.int(0, 6), ac: rng.int(0, 6), bc: rng.int(0, 6), abc: rng.int(1, 5), n: rng.int(0, 10) };
                    const T = sum(Object.values(g));
                    const [A, B, C] = ctx.L.map(x => (ctx.keep ? x : x.toLowerCase()));
                    const asks3 = [
                        { w: 'exactly one of the three', k: g.a + g.b + g.c, s: 'the three "only" regions' },
                        { w: 'exactly two of the three', k: g.ab + g.ac + g.bc, s: 'the three regions where exactly two circles overlap' },
                        { w: 'at least two of the three', k: g.ab + g.ac + g.bc + g.abc, s: 'the "exactly two" regions plus the center' },
                        { w: `${A} or ${B} (or both)`, k: g.a + g.b + g.ab + g.ac + g.bc + g.abc, s: `every region inside the ${A} or ${B} circle` },
                        { w: `${A} but not ${C}`, k: g.a + g.ab, s: `the ${A} circle outside the ${C} circle` },
                        { w: `${B} and ${C}`, k: g.bc + g.abc, s: `the overlap of ${B} and ${C}, including the center` },
                        { w: 'none of the three', k: g.n, s: 'the region outside all circles' },
                        { w: `${C} only`, k: g.c, s: `the "only ${C}" region` },
                    ];
                    const pickI = rng.int(0, asks3.length - 1), ask = asks3[pickI];
                    if (ask.k === 0) return this.gen(rng);
                    return mk(R`The Venn diagram shows what ${T} ${ctx.who} ${ctx.verb}. One of them is picked at random. What is the probability that they ${ctx.verb} ${ask.w}?`,
                        CA.frac(ask.k, T),
                        R`Add ${ask.s}: ${ask.k}. Total ${T}, so \(P=${fr(ask.k, T)}\).`,
                        { g, pickI }, venn3(ctx.L, g));
                },
            },
        ],

        assignment: [
            ['exclusive-add', 4], ['which-exclusive', 3], ['venn-read', 4], ['or-one-die', 4],
            ['cards-or', 5], ['multiples-or', 4], ['rule-formula', 4], ['survey', 4], ['venn-missing', 3], ['two-dice-or', 3],
            ['find-overlap', 4], ['least-most', 4], ['venn-three', 4],
        ],
    });
})();
