/* Probability · Lesson 9: Counting with Permutations & Combinations */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT, FILL, SHADE } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    /** n/d, then "= reduced" only when it reduces. */
    const frEq = (n, d) => { const [a] = CA.reduce(n, d); return a === n ? fr(n, d) : R`\frac{${n}}{${d}}=${fr(n, d)}`; };
    const C = (n, r) => (r < 0 || r > n ? 0 : CA.nCr(n, r)), P = (n, r) => CA.nPr(n, r), fact = CA.fact;
    const B = (n, r) => R`\binom{${n}}{${r}}`;
    const sum = a => a.reduce((x, y) => x + y, 0);
    const prod = a => a.reduce((x, y) => x * y, 1);
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const pl = (k, one, many) => `${k} ${k === 1 ? one : many}`;
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const WORDNUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const letterCounts = w => { const c = {}; for (const ch of w) c[ch] = (c[ch] || 0) + 1; return c; };

    // ── Figure: a row of seats, some people glued into a block ─────────
    function rowFig(labels, glue = []) {
        const s = 34, x0 = 10, y0 = 14, n = labels.length;
        let body = '';
        labels.forEach((t, i) => {
            const hot = glue.includes(i);
            body += F.rect(x0 + i * (s + 4), y0, s, s, { fill: hot ? '#fff3e6' : FILL, stroke: INK, width: 1.2 });
            body += F.text(x0 + i * (s + 4) + s / 2, y0 + s / 2 + 5, t, { size: 14, bold: true, fill: hot ? ACCENT : INK });
        });
        if (glue.length) {
            const a = Math.min(...glue), b = Math.max(...glue);
            body += F.rect(x0 + a * (s + 4) - 4, y0 - 5, (b - a + 1) * (s + 4) + 4, s + 10, { stroke: ACCENT, width: 2, dash: '5 3' });
        }
        return F.svg(x0 * 2 + n * (s + 4), y0 + s + 14, body, { label: 'a row of seats' });
    }

    // ── Contexts ─────────────────────────────────────────────────────────
    const GROUPS = [
        { what: 'A committee of', from: 'students', a: ['girl', 'girls'], b: ['boy', 'boys'] },
        { what: 'A team of', from: 'players', a: ['senior', 'seniors'], b: ['junior', 'juniors'] },
        { what: 'A panel of', from: 'people', a: ['teacher', 'teachers'], b: ['parent', 'parents'] },
        { what: 'A handful of', from: 'marbles', a: ['red marble', 'red marbles'], b: ['blue marble', 'blue marbles'], bag: true },
        { what: 'A playlist shuffle picks', from: 'songs', a: ['pop song', 'pop songs'], b: ['rock song', 'rock songs'], songs: true },
        { what: 'An inspector tests', from: 'light bulbs', a: ['broken bulb', 'broken bulbs'], b: ['working bulb', 'working bulbs'], bulbs: true },
    ];
    /** "A committee of 4 is chosen at random from 5 girls and 6 boys." in each context's words. */
    function groupIntro(g, na, nb, r) {
        if (g.bag) return `A bag holds ${na} ${g.a[1]} and ${nb} ${g.b[1]}. ${cap(WORDNUM[r] || String(r))} marbles are taken out together at random.`;
        if (g.songs) return `A playlist has ${na} ${g.a[1]} and ${nb} ${g.b[1]}. A shuffle picks ${r} different songs at random.`;
        if (g.bulbs) return `A box holds ${na} ${g.a[1]} and ${nb} ${g.b[1]}. An inspector picks ${r} bulbs at random to test.`;
        return `${g.what} ${r} is chosen at random from ${na} ${g.a[1]} and ${nb} ${g.b[1]}.`;
    }

    const LINE = [
        { set: 'friends line up in a row for a photo', who: 'friends', thing: 'person' },
        { set: 'runners are given lanes 1 to N at random', who: 'runners', thing: 'runner', lanes: true },
        { set: 'different books are put on a shelf in a random order', who: 'books', thing: 'book', books: true },
        { set: 'students sit in a row of N chairs at random', who: 'students', thing: 'student', chairs: true },
        { set: 'cars park in a row of N spaces at random', who: 'cars', thing: 'car', cars: true },
    ];
    const BOOKS = ['the atlas', 'the cookbook', 'the dictionary', 'the novel', 'the comic', 'the diary', 'the poetry book', 'the guidebook'];
    const CARS = ['the red car', 'the blue car', 'the white car', 'the black car', 'the green car', 'the silver car'];
    function lineIntro(L, n) { return `${n} ${L.set.replace('N', n)}.`; }
    function lineNames(rng, L, k) {
        if (L.books) return rng.sample(BOOKS, k);
        if (L.cars) return rng.sample(CARS, k);
        return rng.sample(NAMES, k);
    }

    const WORDS1 = ['PLANET', 'GARDEN', 'MONKEY', 'CASTLE', 'DOLPHIN', 'PENCIL', 'ORANGE', 'TIGER', 'MUSIC', 'NUMBERS', 'EQUATION', 'TRIANGLE', 'PUZZLE', 'BALLOON', 'ACADEMY', 'FRACTION', 'SQUARE', 'HISTORY', 'JOURNEY', 'AVOCADO'];
    const WORDS2 = ['BANANA', 'LETTER', 'PEPPER', 'BALLOON', 'COFFEE', 'SEESAW', 'MAMMAL', 'CHEESE', 'ADDED', 'RABBIT', 'TOMATO', 'GOOGLE', 'APPLE', 'LLAMA', 'PAPAYA', 'COOKBOOK', 'TATTOO', 'BOOKS', 'SUCCESS', 'ACCESS', 'GIGGLE', 'PUPPY'];
    const isVowel = ch => 'AEIOU'.includes(ch);

    CA.register({
        id: 9,

        tutorial: [
            {
                h: 'When listing gets too long, count',
                html: R`
                <p>Every probability in this course comes back to one rule — when all outcomes are equally likely,</p>
                <div class="ca-formula">\[ P(\text{event})=\frac{\text{number of favorable outcomes}}{\text{total number of outcomes}} \]</div>
                <p>For one die you can list the outcomes. But how many 5-card hands can be dealt from a deck? (2,598,960.) How many
                   ways can 8 runners finish a race? (40,320.) Nobody lists those. Instead we <strong>count</strong> them with
                   three tools: the counting principle, permutations and combinations.</p>
                <p><strong>A small case you can list.</strong> Two of the five students A, B, C, D, E are picked at random to
                   run an errand. The possible pairs are</p>
                <p style="text-align:center">AB, AC, AD, AE, BC, BD, BE, CD, CE, DE — 10 pairs.</p>
                <p>A is in 4 of them, so \(P(\text{A is picked})=\frac{4}{10}=\frac25\). In this lesson you will get the "10" and
                   the "4" without writing the list.</p>
                <div class="ca-key"><strong>Key idea.</strong> Count the favorable outcomes and the total <em>the same way</em>.
                   If the total counts unordered groups, the favorable count must count unordered groups too.</div>`,
            },
            {
                h: 'Factorials and permutations (order matters)',
                html: R`
                <p><strong>Counting principle:</strong> if one choice can be made in \(a\) ways and then another in \(b\) ways, the
                   two together can be made in \(a\times b\) ways.</p>
                <p>Arrange 5 different books on a shelf: 5 choices for the first spot, then 4, 3, 2, 1. That is
                   \(5\times4\times3\times2\times1=120\) arrangements, written \(5!\) ("5 factorial").</p>
                <table>
                    <tr><th>\(n\)</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr>
                    <tr><th>\(n!\)</th><td>1</td><td>1</td><td>2</td><td>6</td><td>24</td><td>120</td><td>720</td><td>5040</td><td>40320</td></tr>
                </table>
                <p>If only \(r\) of the \(n\) things are placed in order — gold, silver and bronze among 8 runners — stop
                   multiplying after \(r\) factors: \(8\times7\times6=336\). This is a <strong>permutation</strong>:</p>
                <div class="ca-formula">\[ {}_nP_r=n\times(n-1)\times\cdots\times(n-r+1)=\frac{n!}{(n-r)!} \]</div>
                <div class="ca-tip">\(0!=1\) by agreement, so that \({}_nP_n=\frac{n!}{0!}=n!\) works. And \(\frac{9!}{7!}=9\times8=72\) —
                   cancel; never multiply out big factorials.</div>`,
            },
            {
                h: 'Combinations (order does not matter)',
                html: R`
                <p>Choosing a <em>team</em> of 3 from 8 is different from awarding 3 medals: the team {Ana, Ben, Cal} is the same
                   team in any order. Each team of 3 was counted \(3!=6\) times among the 336 ordered lists, so there are
                   \(\frac{336}{6}=56\) teams. This is a <strong>combination</strong>:</p>
                <div class="ca-formula">\[ \binom{n}{r}={}_nC_r=\frac{{}_nP_r}{r!}=\frac{n!}{r!\,(n-r)!} \]</div>
                <table>
                    <tr><th>Situation</th><th>Order matters?</th><th>Count</th></tr>
                    <tr><td>president, secretary, treasurer from 10</td><td>yes (different jobs)</td><td>\({}_{10}P_3=720\)</td></tr>
                    <tr><td>a committee of 3 from 10</td><td>no</td><td>\(\binom{10}{3}=120\)</td></tr>
                    <tr><td>a 3-digit code, digits may repeat</td><td>yes</td><td>\(10^3=1000\)</td></tr>
                    <tr><td>a hand of 2 cards from 52</td><td>no</td><td>\(\binom{52}{2}=1326\)</td></tr>
                </table>
                <div class="ca-tip"><strong>Handy facts.</strong> \(\binom{n}{1}=n\), \(\binom{n}{2}=\frac{n(n-1)}{2}\), and
                   \(\binom{n}{r}=\binom{n}{n-r}\) — choosing 3 to go is the same as choosing 7 to stay.</div>
                <div class="ca-warn">Ask "if I swap two of the chosen things, is it a different outcome?" Yes → permutation.
                   No → combination.</div>`,
            },
            {
                h: 'Committees with conditions',
                html: R`
                <p>A committee of 4 is chosen at random from 6 girls and 5 boys. What is the probability it has <strong>exactly 2
                   girls</strong>?</p>
                <ul>
                    <li>Total: any 4 of the 11 students, \(\binom{11}{4}=330\).</li>
                    <li>Favorable: choose the 2 girls <em>and</em> the 2 boys: \(\binom62\times\binom52=15\times10=150\).</li>
                    <li>\(P=\frac{150}{330}=\frac{5}{11}\).</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Split the condition into independent jobs (pick the girls, pick the
                   boys) and <strong>multiply</strong> the counts. Use addition only for separate cases: "at least 3 girls" = (3
                   girls) + (4 girls).</div>
                <p><strong>Particular people.</strong> What is the probability that both Ana and Ben are on a random committee
                   of 4 from 11? Put them on, then choose the other 2 from the remaining 9:
                   \(\frac{\binom92}{\binom{11}{4}}=\frac{36}{330}=\frac{6}{55}\).</p>
                <div class="ca-tip"><strong>Check.</strong> The counts for 0, 1, 2, 3, 4 girls must add up to the total:
                   \(5+60+150+100+15=330\) ✓.</div>`,
            },
            {
                h: 'Hands of cards and lotteries',
                html: R`
                <p>A hand is an unordered group, so use combinations. Two cards are dealt from a standard deck.</p>
                <ul>
                    <li>Total hands: \(\binom{52}{2}=\frac{52\times51}{2}=1326\).</li>
                    <li>Both hearts: \(\binom{13}{2}=78\), so \(P=\frac{78}{1326}=\frac{1}{17}\).</li>
                    <li>A pair (same rank): 13 ranks, \(\binom42=6\) pairs each: \(\frac{78}{1326}=\frac1{17}\).</li>
                </ul>
                <p>The same answer comes from Lesson 7's method: \(\frac{13}{52}\times\frac{12}{51}=\frac{1}{17}\). Two
                   methods, one answer — a great check.</p>
                <p><strong>Lotteries.</strong> A game draws 3 numbers from 1 to 10 and you choose 3. There are
                   \(\binom{10}{3}=120\) possible draws, so matching all three has probability \(\frac{1}{120}\). Matching
                   <em>exactly 2</em>: choose 2 of your 3 numbers and 1 of the 7 others:
                   \(\frac{\binom32\binom71}{120}=\frac{21}{120}=\frac{7}{40}\).</p>
                <div class="ca-warn">Do not mix ordered and unordered counting. \(\frac{4\times3}{\binom{52}{2}}\) is wrong — the
                   top counts ordered pairs of aces, the bottom unordered hands. Either \(\frac{\binom42}{\binom{52}2}\) or
                   \(\frac{4\times3}{52\times51}\).</div>`,
            },
            {
                h: 'Random line-ups',
                html: R`
                <p>Six friends, including Ana and Ben, line up in a random order. There are \(6!=720\) equally likely line-ups.
                   What is \(P(\text{Ana and Ben stand next to each other})\)?</p>
                ${F.row(rowFig(['C', 'A', 'B', 'D', 'E', 'F'], [1, 2]))}
                <p><strong>Glue them together.</strong> Treat "AB" as one block: now 5 things to arrange, \(5!=120\) ways, and the
                   block can be AB or BA: \(2\times120=240\). So \(P=\frac{240}{720}=\frac13\).</p>
                <p><strong>Symmetry</strong> often skips the counting entirely:</p>
                <ul>
                    <li>Ana is equally likely to be in any of the 6 places: \(P(\text{Ana is first})=\frac16\).</li>
                    <li>Ana is left of Ben in exactly half of the line-ups: \(P=\frac12\).</li>
                    <li>A random arrangement of PLANET starts with a vowel with probability \(\frac26=\frac13\) — only the first
                        letter matters.</li>
                </ul>
                <div class="ca-warn">After gluing, don't forget the \(\times2\) for the order <em>inside</em> the block (or
                   \(\times k!\) for a block of \(k\) people).</div>`,
            },
            {
                h: 'Codes and passwords',
                html: R`
                <p>A random 3-digit code uses digits 0–9, and digits may repeat. Total codes: \(10\times10\times10=1000\).</p>
                <ul>
                    <li>All digits different: \(10\times9\times8=720\), so \(P=\frac{720}{1000}=\frac{18}{25}\).</li>
                    <li>No zero anywhere: \(9^3=729\), so \(P=\frac{729}{1000}\).</li>
                    <li>Digits in increasing order (like 2, 5, 9): pick any 3 different digits — there is just one increasing
                        order — \(\binom{10}{3}=120\), so \(P=\frac{120}{1000}=\frac{3}{25}\).</li>
                </ul>
                <div class="ca-key"><strong>With or without repetition?</strong> With repetition, each place has all \(n\)
                   choices: \(n^k\). Without repetition, the choices drop: \({}_nP_k\). Read the problem carefully — it decides
                   both the total <em>and</em> the favorable count.</div>
                <div class="ca-tip">"At least one repeated digit" is easiest through the complement:
                   \(1-\frac{720}{1000}=\frac{7}{25}\).</div>`,
            },
            {
                h: 'Arrangements with repeated letters',
                html: R`
                <p>How many different arrangements does BANANA have? If the letters were all different, \(6!=720\). But the three
                   A's can swap among themselves (\(3!\) ways) and the two N's too (\(2!\)) without changing the word, so</p>
                <div class="ca-formula">\[ \frac{6!}{3!\,2!}=\frac{720}{12}=60\text{ different arrangements.} \]</div>
                <p>The six tiles of BANANA are shuffled and put in a row. Every <em>different</em> arrangement is equally
                   likely (each one comes from the same \(3!\,2!=12\) orders of the tiles), so:</p>
                <ul>
                    <li>\(P(\text{it spells BANANA})=\frac{1}{60}\).</li>
                    <li>\(P(\text{the two N's are together})\): glue NN into one tile, leaving B, A, A, A, NN —
                        \(\frac{5!}{3!}=20\) arrangements. \(P=\frac{20}{60}=\frac13\).</li>
                    <li>\(P(\text{it starts with A})=\frac36=\frac12\) by symmetry: 3 of the 6 tiles are A's.</li>
                </ul>
                <div class="ca-warn">When you glue identical letters into a block there is no "\(\times2\)": NN in either order is
                   the same.</div>`,
            },
        ],

        summary: [
            { topic: 'Counting tools', points: [
                R`\(n!\) arranges \(n\) things; \({}_nP_r=\frac{n!}{(n-r)!}\) when order matters.`,
                R`\(\binom nr=\frac{n!}{r!(n-r)!}\) when order does not matter.`,
            ] },
            { topic: 'Probability', points: [
                R`\(P=\frac{\text{favorable count}}{\text{total count}}\) — counted the same way.`,
                'Conditions: split into jobs and multiply; separate cases are added.',
            ] },
            { topic: 'Line-ups', points: [
                'Glue people who must be together; multiply by the orders inside the block.',
                'Symmetry: each person is equally likely to be anywhere.',
            ] },
            { topic: 'Codes & letters', points: [
                R`With repetition \(n^k\), without \({}_nP_k\).`,
                R`Repeated letters: divide by the factorial of each repeat count.`,
                '"At least one": use the complement.',
            ] },
        ],

        examples: [
            {
                title: 'A committee with exactly 2 girls',
                q: R`A committee of 3 is chosen at random from 5 girls and 4 boys. What is the probability that it has exactly 2 girls?`,
                steps: [
                    R`Total committees: \(\binom93=84\).`,
                    R`Favorable: 2 of the 5 girls and 1 of the 4 boys: \(\binom52\times\binom41=10\times4=40\).`,
                    R`\(P=\frac{40}{84}=\frac{10}{21}\).`,
                ],
                answer: R`\(\frac{10}{21}\)`,
            },
            {
                title: 'Matching two lottery numbers',
                q: R`A game draws 3 different numbers from 1 to 10. You pick 3 different numbers. What is the probability that exactly 2 of your numbers are drawn?`,
                steps: [
                    R`Possible draws: \(\binom{10}{3}=120\).`,
                    R`Good draws contain 2 of your 3 numbers and 1 of the other 7: \(\binom32\times\binom71=3\times7=21\).`,
                    R`\(P=\frac{21}{120}=\frac{7}{40}\).`,
                ],
                answer: R`\(\frac{7}{40}\)`,
            },
            {
                title: 'Three cards',
                q: R`Three cards are dealt from a standard 52-card deck. What is the probability that all three are face cards (J, Q, K)?`,
                steps: [
                    R`Total hands: \(\binom{52}{3}=\frac{52\times51\times50}{6}=22100\).`,
                    R`There are 12 face cards, so favorable hands: \(\binom{12}{3}=220\).`,
                    R`\(P=\frac{220}{22100}=\frac{11}{1105}\). (Check: \(\frac{12}{52}\cdot\frac{11}{51}\cdot\frac{10}{50}=\frac{11}{1105}\) ✓)`,
                ],
                answer: R`\(\frac{11}{1105}\)`,
            },
            {
                title: 'Standing together',
                q: R`Seven friends, including Mia and Leo, line up in a random order. What is the probability that Mia and Leo are <em>not</em> next to each other?`,
                steps: [
                    R`Total line-ups: \(7!=5040\).`,
                    R`Together: glue Mia+Leo into one block → \(6!=720\) arrangements, times 2 orders inside the block: 1440.`,
                    R`\(P(\text{together})=\frac{1440}{5040}=\frac27\), so \(P(\text{not together})=1-\frac27=\frac57\).`,
                ],
                answer: R`\(\frac57\)`,
            },
            {
                title: 'A random PIN',
                q: R`A 4-digit PIN is made of random digits 0–9 (repeats allowed). What is the probability that all four digits are different?`,
                steps: [
                    R`Total PINs: \(10^4=10000\).`,
                    R`All different: \(10\times9\times8\times7=5040\).`,
                    R`\(P=\frac{5040}{10000}=\frac{63}{125}\).`,
                ],
                answer: R`\(\frac{63}{125}\)`,
            },
            {
                title: 'Repeated letters',
                q: R`The letters of LETTER are written on tiles, shuffled and placed in a row. What is the probability that the two T's end up next to each other?`,
                steps: [
                    R`LETTER has 6 letters with E twice and T twice: \(\frac{6!}{2!\,2!}=180\) different arrangements, all equally likely.`,
                    R`Glue TT into one tile: arrange L, E, E, R, TT → \(\frac{5!}{2!}=60\).`,
                    R`\(P=\frac{60}{180}=\frac13\).`,
                ],
                answer: R`\(\frac13\)`,
            },
        ],

        practice: [
            {
                id: 'count-basics', name: 'Factorials, nPr and nCr', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind === 0) { const n = rng.int(4, 8); return mk(R`Evaluate \(${n}!\).`, CA.num(fact(n)), R`\(${n}!=${Array.from({ length: n }, (_, i) => n - i).join(R`\times`)}=${fact(n)}\).`, { t: 'fact', n }); }
                    if (kind === 1) { const n = rng.int(6, 14), r = rng.int(2, 4); return mk(R`Evaluate \({}_{${n}}P_{${r}}\).`, CA.num(P(n, r)), R`Multiply ${r} factors down from ${n}: \(${Array.from({ length: r }, (_, i) => n - i).join(R`\times`)}=${P(n, r)}\).`, { t: 'P', n, r }); }
                    if (kind === 2) { const n = rng.int(6, 16), r = rng.pick([2, 3, 4, n - 2, n - 3]); return mk(R`Evaluate \(\binom{${n}}{${r}}\).`, CA.num(C(n, r)), R`\(\binom{${n}}{${r}}=\binom{${n}}{${Math.min(r, n - r)}}=\frac{${P(n, Math.min(r, n - r))}}{${fact(Math.min(r, n - r))}}=${C(n, r)}\).`, { t: 'C', n, r }); }
                    if (kind === 3) { const n = rng.int(7, 12), k = rng.int(2, 3), d = n - k; return mk(R`Evaluate \(\dfrac{${n}!}{${d}!}\) without a calculator.`, CA.num(fact(n) / fact(d)), R`Everything up to \(${d}!\) cancels: \(${Array.from({ length: k }, (_, i) => n - i).join(R`\times`)}=${fact(n) / fact(d)}\).`, { t: 'ratio', n, d }); }
                    const n = rng.int(5, 12), r = rng.int(2, 3), G = rng.pick(['students', 'players', 'club members', 'friends']);
                    const job = rng.bool();
                    return job
                        ? mk(R`In how many ways can ${n} ${G} fill ${r} different jobs (${r === 2 ? 'captain and vice-captain' : 'president, secretary and treasurer'}), one person per job?`, CA.num(P(n, r)), R`Order matters: \({}_{${n}}P_{${r}}=${P(n, r)}\).`, { t: 'P', n, r })
                        : mk(R`In how many ways can a group of ${r} be chosen from ${n} ${G}?`, CA.num(C(n, r)), R`Order does not matter: \(\binom{${n}}{${r}}=\frac{${P(n, r)}}{${fact(r)}}=${C(n, r)}\).`, { t: 'C', n, r });
                },
            },
            {
                id: 'order-matters', name: 'Order matters or not? Pick the count', level: 1,
                gen(rng) {
                    const n = rng.int(6, 12), r = rng.int(2, Math.min(4, n - 2));
                    const S = rng.pick([
                        { t: 'P', w: `A club of ${n} members elects a president, a vice-president${r === 3 ? ' and a secretary' : ''}${r === 4 ? ', a secretary and a treasurer' : ''}. How many results are possible?`, rr: r === 2 ? 2 : r },
                        { t: 'P', w: `${n} runners race. In how many ways can the first ${r} places be filled?` },
                        { t: 'C', w: `A pizza shop offers ${n} toppings. How many different pizzas with exactly ${r} different toppings are there?` },
                        { t: 'C', w: `How many different teams of ${r} can be picked from ${n} players?` },
                        { t: 'C', w: `How many different hands of ${r} cards can be dealt from ${n} different cards?` },
                        { t: 'pow', w: `A lock code has ${r} places, each a digit from 1 to ${n}, and digits may repeat. How many codes are possible?` },
                        { t: 'P', w: `A code is made of ${r} <em>different</em> digits from 1 to ${n}. How many codes are possible?` },
                        { t: 'P', w: `${r} of ${n} different books are placed in a row on a shelf. How many different rows are possible?` },
                        { t: 'C', w: `${r} of ${n} different books are packed into a bag for a trip. How many different selections are possible?` },
                        { t: 'pow', w: `A quiz has ${r} questions, each with ${n} possible answers. In how many ways can the whole quiz be answered?` },
                    ]);
                    const vals = { P: [R`{}_{${n}}P_{${r}}=${P(n, r)}`, P(n, r)], C: [R`\binom{${n}}{${r}}=${C(n, r)}`, C(n, r)], pow: [R`${n}^{${r}}=${n ** r}`, n ** r], fact: [R`${n}!=${fact(n)}`, fact(n)] };
                    const nums = Object.values(vals).map(v => v[1]);
                    if (new Set(nums).size < 4) return this.gen(rng);
                    const right = m(vals[S.t][0]);
                    const why = S.t === 'P' ? 'Order matters and nothing repeats: a permutation.' : S.t === 'C' ? 'Only which ones are chosen matters, not their order: a combination.' : `Each of the ${r} places has all ${n} choices: \\(${n}^{${r}}\\).`;
                    return mk(S.w, CA.mc(rng, right, Object.keys(vals).filter(k => k !== S.t).map(k => m(vals[k][0]))), `${why} The count is ${vals[S.t][1]}.`, { t: S.t, n, r });
                },
            },
            {
                id: 'one-position', name: 'One place in a random order (symmetry)', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const w = rng.pick(WORDS1), L = w.split(''), n = L.length;
                        const v = L.filter(isVowel).length, pos = rng.pick(['first', 'last']), want = rng.bool(0.6);
                        const k = want ? v : n - v;
                        return mk(R`The ${n} letters of ${w} are written on tiles, shuffled and laid in a row. What is the probability that the ${pos} tile is ${want ? 'a vowel' : 'a consonant'}? (A, E, I, O, U are vowels.)`,
                            CA.frac(k, n), R`Every tile is equally likely to land ${pos}. ${k} of the ${n} tiles are ${want ? 'vowels' : 'consonants'}: \(P=${frEq(k, n)}\).`, { t: 'word', w, pos, want });
                    }
                    if (kind === 1) {
                        const n = rng.int(5, 12), nm = rng.pick(NAMES), ev = rng.int(0, 3);
                        if (ev === 2 && n % 2 === 0) return this.gen(rng);
                        const [w, k] = [[`is first in line`, 1], [`is at one of the two ends of the line`, 2], [`is exactly in the middle of the line`, 1], [`is not at either end of the line`, n - 2]][ev];
                        return mk(R`${n} students, including ${nm}, line up in a random order. What is the probability that ${nm} ${w}?`,
                            CA.frac(k, n), R`${nm} is equally likely to be in each of the ${n} places, and ${k} ${k === 1 ? 'place works' : 'places work'}: \(P=${frEq(k, n)}\).`, { t: 'line', n, ev });
                    }
                    const n = rng.int(4, 7), digits = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], n).sort((a, b) => a - b);
                    const ev = rng.int(0, 2), t = rng.int(3, 7);
                    const opts = [
                        { w: 'is even', k: digits.filter(d => d % 2 === 0).length, why: 'the last digit is even' },
                        { w: 'is a multiple of 5', k: digits.filter(d => d === 5).length, why: 'the last digit is 5' },
                        { w: `is greater than ${t}${'0'.repeat(n - 1)}`, k: digits.filter(d => d >= t).length, why: `the first digit is at least ${t}` },
                    ];
                    const o = opts[ev];
                    if (o.k === 0 || o.k === n) return this.gen(rng);
                    return mk(R`The digits ${digits.join(', ')} are arranged in a random order to make a ${n}-digit number. What is the probability that the number ${o.w}?`,
                        CA.frac(o.k, n), R`This happens exactly when ${o.why}. Each digit is equally likely to be in that place, and ${o.k} of the ${n} ${o.k === 1 ? 'works' : 'work'}: \(P=${frEq(o.k, n)}\).`, { t: 'digits', digits, ev, tt: t });
                },
            },
            {
                id: 'lottery-basic', name: 'Lotteries and raffles', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.int(8, 30), k = rng.int(2, n > 20 ? 3 : 4);
                        return mk(R`A game draws ${k} different numbers from 1 to ${n}. You choose ${k} different numbers. What is the probability that your numbers are exactly the ones drawn?`,
                            CA.frac(1, C(n, k)), R`Order does not matter: there are \(\binom{${n}}{${k}}=${C(n, k)}\) possible draws and only one matches. \(P=${fr(1, C(n, k))}\).`, { t: 'all', n, k });
                    }
                    if (kind === 1) {
                        const n = rng.int(10, 49), k = rng.int(2, 7), lucky = rng.int(1, n);
                        return mk(R`A machine draws ${k} different numbers from 1 to ${n}. What is the probability that ${lucky} is one of them?`,
                            CA.frac(k, n), R`Draws containing ${lucky}: \(\binom{${n - 1}}{${k - 1}}\); all draws: \(\binom{${n}}{${k}}\). Their ratio is \(\frac{${k}}{${n}}\) — by symmetry each number has the same chance. \(P=${frEq(k, n)}\).`, { t: 'one', n, k });
                    }
                    const n = rng.pick([20, 25, 30, 40, 50, 60, 80, 100]), k = rng.int(2, 6), nm = rng.pick(NAMES);
                    return mk(R`${n} raffle tickets are sold and ${nm} buys one. ${cap(WORDNUM[k])} different winning tickets are drawn at random. What is the probability that ${nm} wins a prize?`,
                        CA.frac(k, n), R`Each ticket is equally likely to be among the ${k} winners: \(P=\frac{\binom{${n - 1}}{${k - 1}}}{\binom{${n}}{${k}}}=${frEq(k, n)}\).`, { t: 'raffle', n, k });
                },
            },
            {
                id: 'committee-exact', name: 'Committees: exactly k of a kind', level: 2,
                gen(rng) {
                    const g = rng.pick(GROUPS), na = rng.int(3, 8), nb = rng.int(3, 8), r = rng.int(3, 5);
                    if (r > na + nb - 2) return this.gen(rng);
                    const k = rng.int(Math.max(1, r - nb), Math.min(r - 1, na));
                    const fav = C(na, k) * C(nb, r - k), tot = C(na + nb, r);
                    if (!fav) return this.gen(rng);
                    return mk(R`${groupIntro(g, na, nb, r)} What is the probability that exactly ${pl(k, g.a[0], g.a[1])} ${k === 1 ? 'is' : 'are'} chosen?`,
                        CA.frac(fav, tot),
                        R`Total: \(${B(na + nb, r)}=${tot}\). Favorable: \(${B(na, k)}\times${B(nb, r - k)}=${C(na, k)}\times${C(nb, r - k)}=${fav}\). \(P=${frEq(fav, tot)}\).`,
                        { t: 'exact', na, nb, r, k });
                },
            },
            {
                id: 'committee-includes', name: 'Is a particular person chosen?', level: 2,
                gen(rng) {
                    const n = rng.int(6, 12), r = rng.int(2, Math.min(5, n - 2)), [a, b] = rng.sample(NAMES, 2);
                    const G = rng.pick([['class', 'students', 'A group of'], ['club', 'members', 'A team of'], ['choir', 'singers', 'A group of'], ['class', 'students', 'A project group of']]);
                    const what = G[2];
                    const kind = rng.int(0, 3);
                    const tot = C(n, r);
                    const opts = [
                        { w: `both ${a} and ${b} are chosen`, f: C(n - 2, r - 2), s: R`Put both in, then choose the other ${r - 2} from the remaining ${n - 2}: \(${B(n - 2, r - 2)}=${C(n - 2, r - 2)}\).` },
                        { w: `${a} is chosen but ${b} is not`, f: C(n - 2, r - 1), s: R`Put ${a} in, leave ${b} out, choose ${r - 1} more from the other ${n - 2}: \(${B(n - 2, r - 1)}=${C(n - 2, r - 1)}\).` },
                        { w: `neither ${a} nor ${b} is chosen`, f: C(n - 2, r), s: R`Choose all ${r} from the other ${n - 2}: \(${B(n - 2, r)}=${C(n - 2, r)}\).` },
                        { w: `exactly one of ${a} and ${b} is chosen`, f: 2 * C(n - 2, r - 1), s: R`Pick which one (2 ways), then ${r - 1} more from the other ${n - 2}: \(2\times${B(n - 2, r - 1)}=${2 * C(n - 2, r - 1)}\).` },
                    ];
                    const o = opts[kind];
                    if (!o.f) return this.gen(rng);
                    return mk(R`${what} ${r} is chosen at random from the ${n} ${G[1]} in a ${G[0]}, including ${a} and ${b}. What is the probability that ${o.w}?`,
                        CA.frac(o.f, tot), R`Total: \(${B(n, r)}=${tot}\). ${o.s} \(P=${frEq(o.f, tot)}\).`, { t: 'inc', n, r, kind });
                },
            },
            {
                id: 'hands', name: 'Hands of cards', level: 2,
                gen(rng) {
                    if (rng.bool(0.55)) {
                        const k = rng.bool(0.6) ? 2 : 3, tot = C(52, k);
                        const ev = rng.pick(k === 2 ? [
                            { w: 'both cards are aces', f: C(4, 2), s: R`\(${B(4, 2)}=6\) pairs of aces` },
                            { w: 'both cards are hearts', f: C(13, 2), s: R`\(${B(13, 2)}=78\) pairs of hearts` },
                            { w: 'both cards are red', f: C(26, 2), s: R`\(${B(26, 2)}=325\) red pairs` },
                            { w: 'the two cards have the same rank (a pair)', f: 13 * C(4, 2), s: R`13 ranks \(\times${B(4, 2)}=78\) pairs` },
                            { w: 'the two cards are of the same suit', f: 4 * C(13, 2), s: R`4 suits \(\times${B(13, 2)}=312\)` },
                            { w: 'one card is a heart and the other is a spade', f: 13 * 13, s: R`\(13\times13=169\)` },
                            { w: 'both cards are face cards (J, Q, K)', f: C(12, 2), s: R`\(${B(12, 2)}=66\)` },
                            { w: 'one card is an ace and the other is a king', f: 16, s: R`\(4\times4=16\)` },
                            { w: 'neither card is a face card', f: C(40, 2), s: R`\(${B(40, 2)}=780\) from the 40 non-face cards` },
                            { w: 'one card is red and the other is black', f: 26 * 26, s: R`\(26\times26=676\)` },
                        ] : [
                            { w: 'all three cards are hearts', f: C(13, 3), s: R`\(${B(13, 3)}=286\)` },
                            { w: 'all three cards are red', f: C(26, 3), s: R`\(${B(26, 3)}=2600\)` },
                            { w: 'all three cards have the same rank', f: 13 * C(4, 3), s: R`13 ranks \(\times${B(4, 3)}=52\)` },
                            { w: 'all three are face cards', f: C(12, 3), s: R`\(${B(12, 3)}=220\)` },
                            { w: 'all three cards are of the same suit', f: 4 * C(13, 3), s: R`4 suits \(\times${B(13, 3)}=1144\)` },
                            { w: 'the hand has one heart, one club and one spade', f: 13 ** 3, s: R`\(13\times13\times13=2197\)` },
                            { w: 'the hand is exactly two aces and one king', f: C(4, 2) * 4, s: R`\(${B(4, 2)}\times4=24\)` },
                        ]);
                        return mk(R`${k === 2 ? 'Two' : 'Three'} cards are dealt at random from a standard 52-card deck. What is the probability that ${ev.w}?`,
                            CA.frac(ev.f, tot), R`Total hands: \(${B(52, k)}=${tot}\). Favorable: ${ev.s}. \(P=${frEq(ev.f, tot)}\).`, { t: 'deck', k, w: ev.w });
                    }
                    // A small deck numbered 1..n
                    const n = rng.int(6, 12), k = rng.int(2, 3), t = rng.int(3, n - 2);
                    const hands = []; const pick = (st, cur) => { if (cur.length === k) { hands.push(cur.slice()); return; } for (let v = st; v <= n; v++) { cur.push(v); pick(v + 1, cur); cur.pop(); } }; pick(1, []);
                    const ev = rng.pick([
                        { w: 'all of them are even', t: h => h.every(v => v % 2 === 0) },
                        { w: `all of them are greater than ${t}`, t: h => h.every(v => v > t) },
                        { w: 'their sum is even', t: h => sum(h) % 2 === 0 },
                        { w: `the card ${n} is one of them`, t: h => h.includes(n) },
                        { w: `the largest card is ${t + 1}`, t: h => Math.max(...h) === t + 1 },
                        { w: 'no two of them are consecutive numbers', t: h => h.every((v, i) => i === 0 || v - h[i - 1] > 1) },
                    ]);
                    const f = hands.filter(ev.t).length;
                    if (!f || f === hands.length) return this.gen(rng);
                    return mk(R`Cards numbered 1 to ${n} are shuffled and ${k} are dealt. What is the probability that ${ev.w}?`,
                        CA.frac(f, hands.length), R`There are \(${B(n, k)}=${hands.length}\) possible hands; ${f} of them work. \(P=${frEq(f, hands.length)}\).`, { t: 'small', n, k, w: ev.w });
                },
            },
            {
                id: 'lottery-match', name: 'Lotteries: match exactly some numbers', level: 2,
                gen(rng) {
                    const n = rng.int(8, 20), k = rng.int(3, Math.min(5, Math.floor(n / 2))), mm = rng.int(0, k);
                    const s = rng.bool(0.65) ? k : rng.int(2, Math.min(6, n - k));
                    const f = C(s, mm) * C(n - s, k - mm), tot = C(n, k);
                    if (!f) return this.gen(rng);
                    const q = s === k
                        ? R`A game draws ${k} different numbers from 1 to ${n}. You chose ${k} different numbers. What is the probability that ${mm === 0 ? 'none of your numbers is drawn' : mm === k ? `all ${k} of your numbers are drawn` : `exactly ${mm} of your numbers ${mm === 1 ? 'is' : 'are'} drawn`}?`
                        : R`${n} houses on a street enter a contest, and ${k} different houses are picked at random to win a prize. ${s} of the houses are painted yellow. What is the probability that ${mm === 0 ? 'none of the winners is a yellow house' : `exactly ${mm} of the winners ${mm === 1 ? 'is a yellow house' : 'are yellow houses'}`}?`;
                    return mk(q, CA.frac(f, tot),
                        R`Total: \(${B(n, k)}=${tot}\). Favorable: ${mm} of the ${s} ${s === k ? 'numbers you chose' : 'yellow houses'} and ${k - mm} of the other ${n - s}: \(${B(s, mm)}\times${B(n - s, k - mm)}=${f}\). \(P=${frEq(f, tot)}\).`,
                        { t: 'match', n, k, s, mm });
                },
            },
            {
                id: 'codes', name: 'Codes and passwords', level: 2,
                gen(rng) {
                    const rep = rng.bool(0.7);
                    const sym = rng.pick([{ w: 'digits 0–9', n: 10, kind: 'digit' }, { w: 'digits 1–9', n: 9, kind: 'digit' }, { w: 'letters A to F', n: 6, kind: 'letter' }, { w: 'digits 1–6', n: 6, kind: 'digit' }, { w: 'letters A to H', n: 8, kind: 'letter' }]);
                    const L = rng.int(2, 4), n = sym.n, tot = rep ? n ** L : P(n, L);
                    const item = sym.kind === 'digit' ? 'digit' : 'letter';
                    const one = sym.kind === 'digit' ? (n === 10 ? 7 : rng.int(1, n)) : 'A';
                    let ev;
                    if (rep) {
                        ev = rng.pick([
                            { w: L === 2 ? `the two ${item}s are different` : `all ${L} ${item}s are different`, f: P(n, L), s: R`\({}_{${n}}P_{${L}}=${P(n, L)}\)` },
                            { w: L === 2 ? `the two ${item}s are the same` : `all ${L} ${item}s are the same`, f: n, s: R`${n} codes (one for each ${item})` },
                            { w: `the ${item}s are in strictly increasing order${sym.kind === 'letter' ? ' (alphabetical)' : ''}`, f: C(n, L), s: R`choose ${L} different ${item}s, \(${B(n, L)}=${C(n, L)}\), one order each` },
                            { w: `the code does not contain ${sym.kind === 'digit' ? `the digit ${one}` : 'the letter A'}`, f: (n - 1) ** L, s: R`\(${n - 1}^{${L}}=${(n - 1) ** L}\)` },
                            { w: `exactly one ${item} is ${sym.kind === 'digit' ? (one === 8 ? 'an 8' : `a ${one}`) : 'an A'}`, f: L * (n - 1) ** (L - 1), s: R`choose its place (${L} ways), the others avoid it: \(${L}\times${n - 1}^{${L - 1}}=${L * (n - 1) ** (L - 1)}\)` },
                            { w: 'the code reads the same forwards and backwards', f: n ** Math.ceil(L / 2), s: R`only the first ${Math.ceil(L / 2)} places are free: \(${n}^{${Math.ceil(L / 2)}}=${n ** Math.ceil(L / 2)}\)` },
                        ]);
                    } else {
                        const odd = sym.kind === 'digit' ? Array.from({ length: n }, (_, i) => (n === 10 ? i : i + 1)).filter(d => d % 2 === 1).length : 0;
                        ev = rng.pick([
                            { w: `the ${item}s are in increasing order${sym.kind === 'letter' ? ' (alphabetical)' : ''}`, f: C(n, L), s: R`one increasing order for each set of ${L}: \(${B(n, L)}=${C(n, L)}\)` },
                            { w: `the code contains ${sym.kind === 'digit' ? `the digit ${one}` : 'the letter A'}`, f: P(n, L) - P(n - 1, L), s: R`all codes minus those without it: \(${P(n, L)}-${P(n - 1, L)}=${P(n, L) - P(n - 1, L)}\)` },
                            sym.kind === 'digit' && odd >= L
                                ? { w: 'every digit is odd', f: P(odd, L), s: R`${odd} odd digits: \({}_{${odd}}P_{${L}}=${P(odd, L)}\)` }
                                : { w: `the first ${item} is ${sym.kind === 'digit' ? (one === 8 ? 'an 8' : `a ${one}`) : 'an A'}`, f: P(n - 1, L - 1), s: R`fix the first, fill the rest: \({}_{${n - 1}}P_{${L - 1}}=${P(n - 1, L - 1)}\)` },
                        ]);
                    }
                    const how = rep ? `each place is any of the ${sym.w} (repeats allowed)` : `it uses ${L} <em>different</em> ${item}s from the ${sym.w}`;
                    return mk(R`A random ${L}-${item} code is made, where ${how}. What is the probability that ${ev.w}?`,
                        CA.frac(ev.f, tot), R`Total codes: \(${rep ? `${n}^{${L}}` : `{}_{${n}}P_{${L}}`}=${tot}\). Favorable: ${ev.s}. \(P=${frEq(ev.f, tot)}\).`,
                        { t: 'code', n, L, rep, w: ev.w, first: sym.w.includes('0') ? 0 : 1, one, letter: sym.kind === 'letter' });
                },
            },
            {
                id: 'next-to', name: 'Line-ups: together, apart, at the ends', level: 2,
                gen(rng) {
                    const Lc = rng.pick(LINE), n = rng.int(4, 9), [a, b] = lineNames(rng, Lc, 2);
                    const tot = fact(n);
                    const pos = Lc.lanes ? ['in lanes next to each other', 'in the two outside lanes (1 and N)', 'in lane 1'] : Lc.cars ? ['in neighboring spaces', 'in the two end spaces', 'in the first space'] : ['next to each other', 'at the two ends of the row', 'first'];
                    const opts = [
                        { w: `${a} and ${b} are ${pos[0]}`, f: 2 * fact(n - 1), s: R`glue them: \(2\times${n - 1}!=${2 * fact(n - 1)}\)` },
                        { w: `${a} and ${b} are <em>not</em> ${pos[0]}`, f: tot - 2 * fact(n - 1), s: R`together is \(2\times${n - 1}!=${2 * fact(n - 1)}\), so apart is \(${tot}-${2 * fact(n - 1)}=${tot - 2 * fact(n - 1)}\)` },
                        { w: `${a} and ${b} are ${pos[1].replace('N', n)}`, f: 2 * fact(n - 2), s: R`2 ways to place them, \(${n - 2}!\) for the rest: \(${2 * fact(n - 2)}\)` },
                        { w: `there is exactly one ${Lc.thing} between ${a} and ${b}`, f: 2 * (n - 2) * fact(n - 2), s: R`the pair of places can start at ${n - 2} spots, ${a}/${b} in 2 orders, the rest in \(${n - 2}!\): \(${2 * (n - 2) * fact(n - 2)}\)` },
                        { w: `${a} is ${pos[2]} and ${b} is last`, f: fact(n - 2), s: R`fix both, arrange the rest: \(${n - 2}!=${fact(n - 2)}\)` },
                        { w: `${a} is somewhere ${Lc.lanes ? 'in a lower-numbered lane than' : 'to the left of'} ${b}`, f: tot / 2, s: R`by symmetry, exactly half: \(${tot / 2}\)` },
                    ];
                    const ix = rng.int(0, opts.length - 1), o = opts[ix];
                    if (ix === 4 && Lc.lanes) return this.gen(rng);
                    return mk(R`${lineIntro(Lc, n)} What is the probability that ${o.w}?`,
                        CA.frac(o.f, tot), R`Total orders: \(${n}!=${tot}\). Favorable: ${o.s}. \(P=${frEq(o.f, tot)}\).`, { t: 'line', n, ix });
                },
            },
            {
                id: 'identical-letters', name: 'Arrangements with repeated letters', level: 3,
                gen(rng) {
                    const w = rng.pick(WORDS2), n = w.length, cnt = letterCounts(w);
                    const den = prod(Object.values(cnt).map(fact)), tot = fact(n) / den;
                    const reps = Object.keys(cnt).filter(c => cnt[c] >= 2), X = rng.pick(reps), cx = cnt[X];
                    const denTex = Object.keys(cnt).filter(c => cnt[c] > 1).map(c => `${cnt[c]}!`).join(R`\,`);
                    const kind = rng.int(0, 3);
                    let q, f, s;
                    if (kind === 0) {
                        q = `What is the probability that the tiles spell ${w}?`; f = 1;
                        s = R`Different arrangements: \(\frac{${n}!}{${denTex}}=${tot}\); only one spells ${w}.`;
                    } else if (kind === 1) {
                        const block = fact(n - cx + 1) / prod(Object.keys(cnt).filter(c => c !== X).map(c => fact(cnt[c])));
                        const other = Object.keys(cnt).filter(c => c !== X && cnt[c] > 1).map(c => `${cnt[c]}!`).join(R`\,`) || '1';
                        q = `What is the probability that all ${cx === 2 ? 'both' : `the ${cx}`} ${X}'s are next to each other${cx === 2 ? '' : ' in one block'}?`; f = block;
                        s = R`Arrangements: \(\frac{${n}!}{${denTex}}=${tot}\). Glue the ${X}'s into one tile: \(\frac{${n - cx + 1}!}{${other}}=${block}\).`;
                    } else if (kind === 2) {
                        const same = sum(Object.values(cnt).map(c => c * (c - 1)));
                        q = 'What is the probability that the first and last tiles show the same letter?'; f = same * tot / (n * (n - 1));
                        s = R`Look only at the first and last tiles: \(${n}\times${n - 1}=${n * (n - 1)}\) equally likely ordered pairs of tiles. Same letter: ${Object.keys(cnt).filter(c => cnt[c] > 1).map(c => `${c}: \\(${cnt[c]}\\times${cnt[c] - 1}\\)`).join(', ')} — ${same} pairs. So \(P=${frEq(same, n * (n - 1))}\).`;
                        return mk(R`The letters of ${w} are written on ${n} tiles, shuffled and laid in a row. ${q}`, CA.frac(same, n * (n - 1)), s, { t: 'ends', w });
                    } else {
                        const Y = rng.pick(Object.keys(cnt)), cy = cnt[Y];
                        const Z = rng.pick(Object.keys(cnt).filter(c => c !== Y));
                        f = cy * cnt[Z] * tot / (n * (n - 1));
                        q = `What is the probability that the arrangement starts with ${Y} and ends with ${Z}?`;
                        s = R`First tile ${Y}: \(\frac{${cy}}{${n}}\); then last tile ${Z}: \(\frac{${cnt[Z]}}{${n - 1}}\). \(P=\frac{${cy}\times${cnt[Z]}}{${n}\times${n - 1}}=${fr(cy * cnt[Z], n * (n - 1))}\).`;
                        return mk(R`The letters of ${w} are written on ${n} tiles, shuffled and laid in a row. ${q}`, CA.frac(cy * cnt[Z], n * (n - 1)), s, { t: 'startend', w, Y, Z });
                    }
                    return mk(R`The letters of ${w} are written on ${n} tiles, shuffled and laid in a row. ${q}`, CA.frac(f, tot), s + R` \(P=${frEq(f, tot)}\).`, { t: kind === 0 ? 'spell' : 'block', w, X });
                },
            },
            {
                id: 'at-least', name: 'At least one: count the complement', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind === 0) {
                        const g = rng.pick(GROUPS), na = rng.int(2, 7), nb = rng.int(3, 8), r = rng.int(2, Math.min(5, nb));
                        const tot = C(na + nb, r), none = C(nb, r);
                        return mk(R`${groupIntro(g, na, nb, r)} What is the probability that at least one ${g.a[0]} is chosen?`, CA.frac(tot - none, tot),
                            R`None: \(${B(nb, r)}=${none}\) of the \(${B(na + nb, r)}=${tot}\) choices. \(P=1-${fr(none, tot)}=${fr(tot - none, tot)}\).`, { t: 'grp', na, nb, r });
                    }
                    if (kind === 1) {
                        const g = rng.pick(GROUPS.filter(x => !x.bag)), na = rng.int(3, 7), nb = rng.int(3, 7), r = rng.int(3, 5);
                        if (r > nb || r > na) return this.gen(rng);
                        const tot = C(na + nb, r), p0 = C(nb, r), p1 = na * C(nb, r - 1);
                        return mk(R`${groupIntro(g, na, nb, r)} What is the probability that at least two ${g.a[1]} are chosen?`, CA.frac(tot - p0 - p1, tot),
                            R`Complement: 0 ${g.a[1]} (\(${B(nb, r)}=${p0}\)) or exactly 1 (\(${na}\times${B(nb, r - 1)}=${p1}\)). Total \(${B(na + nb, r)}=${tot}\). \(P=\frac{${tot}-${p0}-${p1}}{${tot}}=${fr(tot - p0 - p1, tot)}\).`, { t: 'grp2', na, nb, r });
                    }
                    if (kind === 2) {
                        const n = rng.int(7, 12), k = rng.int(2, 4), odd = Math.ceil(n / 2), ev = rng.bool();
                        const bad = ev ? C(odd, k) : C(n - odd, k), tot = C(n, k);
                        if (!bad) return this.gen(rng);
                        return mk(R`Cards numbered 1 to ${n} are shuffled and ${k} are dealt. What is the probability that at least one of them is ${ev ? 'even' : 'odd'}?`, CA.frac(tot - bad, tot),
                            R`Complement: all ${k} ${ev ? 'odd' : 'even'}, \(${B(ev ? odd : n - odd, k)}=${bad}\) of \(${B(n, k)}=${tot}\) hands. \(P=1-${fr(bad, tot)}=${fr(tot - bad, tot)}\).`, { t: 'cards', n, k, ev });
                    }
                    if (kind === 3) {
                        const L = rng.int(2, 4), n = rng.pick([6, 8, 9, 10]), ev = rng.bool();
                        const tot = n ** L, bad = ev ? P(n, L) : (n - 1) ** L;
                        const sym = n === 10 ? 'digits 0–9' : `digits 1–${n}`, z = n === 10 ? 0 : 1;
                        return mk(R`A ${L}-digit code is made from random ${sym}, repeats allowed. What is the probability that ${ev ? 'at least one digit is repeated' : `at least one digit is a ${z}`}?`, CA.frac(tot - bad, tot),
                            R`Complement: ${ev ? R`all different, \({}_{${n}}P_{${L}}=${bad}\)` : R`no ${z} at all, \(${n - 1}^{${L}}=${bad}\)`} of \(${n}^{${L}}=${tot}\). \(P=1-${fr(bad, tot)}=${fr(tot - bad, tot)}\).`, { t: 'code', L, n, ev });
                    }
                    const ev = rng.pick([{ w: 'an ace', k: 4 }, { w: 'a heart', k: 13 }, { w: 'a face card', k: 12 }, { w: 'a king or a queen', k: 8 }]);
                    const tot = C(52, 2), bad = C(52 - ev.k, 2);
                    return mk(R`Two cards are dealt from a standard 52-card deck. What is the probability that at least one of them is ${ev.w}?`, CA.frac(tot - bad, tot),
                        R`Complement: neither is ${ev.w}, \(${B(52 - ev.k, 2)}=${bad}\) of \(${B(52, 2)}=${tot}\) hands. \(P=\frac{${tot - bad}}{${tot}}=${fr(tot - bad, tot)}\).`, { t: 'deck', k: ev.k });
                },
            },
            {
                id: 'seating', name: 'Harder line-ups', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const b = rng.int(2, 5), g = b - rng.int(0, 1), n = b + g;
                        const f = (b === g ? 2 : 1) * fact(b) * fact(g);
                        const [x, y] = rng.bool() ? ['boys', 'girls'] : ['girls', 'boys'];
                        return mk(R`${b} ${x} and ${g} ${y} sit in a row of ${n} chairs in a random order. What is the probability that ${x} and ${y} alternate (no two ${x} together and no two ${y} together)?`, CA.frac(f, fact(n)),
                            R`${b === g ? `The pattern can start with either group (2 ways)` : `The pattern must be ${x[0].toUpperCase()}${y[0].toUpperCase()}${x[0].toUpperCase()}… (1 way)`}; then \(${b}!\times${g}!\). Favorable \(${f}\) of \(${n}!=${fact(n)}\). \(P=${frEq(f, fact(n))}\).`, { t: 'alt', b, g });
                    }
                    if (kind === 1) {
                        const n = rng.int(5, 9), k = rng.int(3, 4), who = rng.sample(NAMES, k);
                        const f = fact(k) * fact(n - k + 1);
                        return mk(R`${n} friends, including ${who.slice(0, -1).join(', ')} and ${who[k - 1]}, stand in a line in a random order. What is the probability that these ${k} stand together (next to each other in some order)?`, CA.frac(f, fact(n)),
                            R`Glue the ${k} into one block: \(${n - k + 1}!\) arrangements, times \(${k}!\) orders inside: \(${f}\). Total \(${n}!=${fact(n)}\). \(P=${frEq(f, fact(n))}\).`, { t: 'block', n, k });
                    }
                    if (kind === 2) {
                        const n = rng.int(5, 9), [a, b, c] = rng.sample(NAMES, 3);
                        const f = 2 * fact(n - 2);
                        return mk(R`${n} people, including ${a}, ${b} and ${c}, line up at random. What is the probability that ${a} stands directly between ${b} and ${c} (with ${b} on one side and ${c} on the other)?`, CA.frac(f, fact(n)),
                            R`The block is ${b}–${a}–${c} or ${c}–${a}–${b} (2 ways); with the other ${n - 3} people that is \(${n - 2}!\) arrangements each: \(${f}\). \(P=\frac{${f}}{${fact(n)}}=${fr(f, fact(n))}\).`, { t: 'between', n });
                    }
                    const b = rng.int(3, 6), g = rng.int(2, Math.min(4, b + 1)), n = b + g;
                    const f = fact(b) * P(b + 1, g);
                    return mk(R`${b} boys and ${g} girls line up in a random order. What is the probability that no two girls stand next to each other?`, CA.frac(f, fact(n)),
                        R`Line up the boys (\(${b}!\)); there are ${b + 1} gaps around them for the girls, one girl per gap: \({}_{${b + 1}}P_{${g}}=${P(b + 1, g)}\). Favorable \(${f}\) of \(${n}!=${fact(n)}\). \(P=${frEq(f, fact(n))}\).`, { t: 'gaps', b, g });
                },
            },
            {
                id: 'multi-group', name: 'Choosing from three groups', level: 3,
                gen(rng) {
                    const cols = rng.sample(['red', 'blue', 'green', 'yellow', 'white', 'black'], 3), cnt = cols.map(() => rng.int(2, 7)), N = sum(cnt);
                    const k = rng.int(3, 4), tot = C(N, k);
                    const [i, j] = rng.sample([0, 1, 2], 2);
                    const opts = k === 3 ? [
                        { w: 'one of each color', f: prod(cnt), s: R`\(${cnt.join(R`\times`)}=${prod(cnt)}\)` },
                        { w: `two ${cols[i]} and one ${cols[j]}`, f: C(cnt[i], 2) * cnt[j], s: R`\(${B(cnt[i], 2)}\times${cnt[j]}=${C(cnt[i], 2) * cnt[j]}\)` },
                        { w: 'all three the same color', f: sum(cnt.map(c => C(c, 3))), s: R`\(${cnt.map(c => B(c, 3)).join('+')}=${sum(cnt.map(c => C(c, 3)))}\)` },
                        { w: `no ${cols[i]} marbles`, f: C(N - cnt[i], 3), s: R`\(${B(N - cnt[i], 3)}=${C(N - cnt[i], 3)}\)` },
                    ] : [
                        { w: `two ${cols[i]} and two ${cols[j]}`, f: C(cnt[i], 2) * C(cnt[j], 2), s: R`\(${B(cnt[i], 2)}\times${B(cnt[j], 2)}=${C(cnt[i], 2) * C(cnt[j], 2)}\)` },
                        { w: `exactly two ${cols[i]}`, f: C(cnt[i], 2) * C(N - cnt[i], 2), s: R`\(${B(cnt[i], 2)}\times${B(N - cnt[i], 2)}=${C(cnt[i], 2) * C(N - cnt[i], 2)}\)` },
                        { w: `at least one marble of each color`, f: sum([0, 1, 2].map(t => C(cnt[t], 2) * prod(cnt.filter((_, u) => u !== t)))), s: R`one color appears twice: \(${[0, 1, 2].map(t => R`${B(cnt[t], 2)}\cdot${cnt.filter((_, u) => u !== t).join(R`\cdot`)}`).join('+')}=${sum([0, 1, 2].map(t => C(cnt[t], 2) * prod(cnt.filter((_, u) => u !== t))))}\)` },
                    ];
                    const o = rng.pick(opts);
                    if (!o.f) return this.gen(rng);
                    return mk(R`A bag holds ${cnt[0]} ${cols[0]}, ${cnt[1]} ${cols[1]} and ${cnt[2]} ${cols[2]} marbles. ${cap(WORDNUM[k])} marbles are taken out at random, all at once. What is the probability of getting ${o.w}?`,
                        CA.frac(o.f, tot), R`Total: \(${B(N, k)}=${tot}\). Favorable: ${o.s}. \(P=${frEq(o.f, tot)}\).`, { t: 'multi', cnt, k, w: o.w, i, j });
                },
            },
        ],

        assignment: [
            ['count-basics', 3], ['order-matters', 4], ['one-position', 4], ['lottery-basic', 4],
            ['committee-exact', 4], ['committee-includes', 4], ['hands', 4], ['lottery-match', 4], ['codes', 4], ['next-to', 3],
            ['identical-letters', 3], ['at-least', 3], ['seating', 3], ['multi-group', 3],
        ],
    });
})();
