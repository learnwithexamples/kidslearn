/* Probability · Lesson 12: Challenge Problems — "At Least One" & Clever Tricks */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'white', 'orange', 'black'];
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const C = CA.nCr;
    const ORD = k => k + (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th');
    const times = n => (n === 2 ? 'twice' : `${n} times`);
    const WORD = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** Every arrangement of 0 … n-1. */
    function perms(n) {
        const out = [], a = range(0, n - 1);
        const go = k => { if (k === n) { out.push(a.slice()); return; } for (let i = k; i < n; i++) { [a[k], a[i]] = [a[i], a[k]]; go(k + 1); [a[k], a[i]] = [a[i], a[k]]; } };
        go(0);
        return out;
    }
    /** Every sequence of n values, each from 1 … s. */
    function seqs(n, s) {
        const out = [];
        const go = (pre) => { if (pre.length === n) { out.push(pre); return; } for (let v = 1; v <= s; v++) go([...pre, v]); };
        go([]);
        return out;
    }
    const pow = (b, e) => b ** e;

    // ── Figures ──────────────────────────────────────────────────────────
    /** n game-show doors, `pick` is yours, `opened` show goats. */
    function doors(n, pick, opened) {
        const w = Math.min(40, Math.floor(240 / n)), gap = 8, x0 = 10, W = x0 * 2 + n * w + (n - 1) * gap;
        let body = '';
        for (let i = 0; i < n; i++) {
            const x = x0 + i * (w + gap);
            if (opened.includes(i)) body += F.rect(x, 22, w, 64, { fill: '#eeeeee', dash: true }) + F.text(x + w / 2, 58, 'goat', { size: 10 });
            else body += F.rect(x, 22, w, 64, { fill: i === pick ? '#f7e48a' : '#a9c4f5' }) + F.dot(x + w - 7, 56, { r: 2.5 });
            body += F.text(x + w / 2, 15, String(i + 1), { size: 12, bold: true });
        }
        const px = x0 + pick * (w + gap) + w / 2;
        body += F.text(px, 102, 'your pick', { size: 10, fill: ACCENT });
        return F.svg(Math.max(W, 90), 110, body, { label: 'doors' });
    }
    /** A regular polygon with its vertices marked. */
    function polygon(n) {
        const cx = 70, cy = 70, r = 58, pts = range(0, n - 1).map(i => F.polar(cx, cy, r, 90 + i * 360 / n));
        return F.svg(140, 140, F.poly(pts, { fill: '#f3f5ff' }) + pts.map(([x, y]) => F.dot(x, y, { r: 3.5, fill: ACCENT })).join(''), { label: 'regular polygon' });
    }

    CA.register({
        id: 12,

        tutorial: [
            {
                h: '“At least one”: count what you don’t want',
                html: R`
                <p>What is the probability of getting <em>at least one</em> head when you toss 3 coins? You could list all the
                   ways: exactly 1 head, exactly 2, exactly 3… That is slow. The opposite of "at least one head" is
                   "<strong>no heads at all</strong>" — and that is just one outcome, TTT.</p>
                <div class="ca-formula">\[ P(\text{at least one}) = 1 - P(\text{none}) \]</div>
                <p>So \(P(\text{at least one head})=1-\left(\tfrac12\right)^3=1-\tfrac18=\tfrac78\).</p>
                <p><strong>A famous one.</strong> Roll a die 4 times. Is "at least one 6" more likely than not?
                   \(P(\text{no 6})=\left(\tfrac56\right)^4=\tfrac{625}{1296}\), so
                   \(P(\text{at least one 6})=\tfrac{671}{1296}\approx0.518\) — just better than even. Gamblers in 17th-century
                   France bet on exactly this, and their questions helped start probability theory.</p>
                <div class="ca-warn"><strong>Don't add!</strong> \(\tfrac16+\tfrac16+\tfrac16+\tfrac16=\tfrac46\) is wrong — it counts
                   rolls with two or more sixes several times. With 7 rolls, adding would give \(\tfrac76\), more than 1!</div>
                <div class="ca-key"><strong>Key idea.</strong> Whenever you see "at least one", "at least once" or "not all",
                   think <em>complement</em>: work out the opposite and subtract from 1.</div>`,
            },
            {
                h: 'Different chances, and drawing without replacement',
                html: R`
                <p><strong>Different probabilities.</strong> The chance of rain is 30% on Saturday and 60% on Sunday (independent).
                   What is the chance it rains on at least one day? "None" means dry both days:</p>
                <div class="ca-formula">\[ 1-(0.7)(0.4)=1-0.28=0.72 \]</div>
                <p><strong>Without replacement.</strong> A committee of 3 is chosen at random from 5 boys and 4 girls. P(at least one
                   girl)? The opposite is "all boys":</p>
                <ul>
                    <li>Tree method: \(P(\text{all boys})=\tfrac59\cdot\tfrac48\cdot\tfrac37=\tfrac{60}{504}=\tfrac{5}{42}\).</li>
                    <li>Counting method: \(\dfrac{\binom53}{\binom93}=\dfrac{10}{84}=\dfrac{5}{42}\). Same answer.</li>
                </ul>
                <p>So \(P(\text{at least one girl})=1-\tfrac{5}{42}=\tfrac{37}{42}\).</p>
                <p><strong>At least two.</strong> The opposite of "at least two" is "zero or one":
                   \(P(\ge2)=1-P(0)-P(1)\). For 4 coins: \(P(\text{at least 2 heads})=1-\tfrac1{16}-\tfrac4{16}=\tfrac{11}{16}\).</p>
                <div class="ca-warn">The opposite of "at least two" is <em>not</em> "none". Write the opposite out in words before you calculate.</div>`,
            },
            {
                h: 'Complementary counting',
                html: R`
                <p>The same trick works for counting. <strong>How many 3-digit codes</strong> (000 to 999) contain at least one 7?</p>
                <table>
                    <tr><th></th><th>Count</th></tr>
                    <tr><td>all codes</td><td>\(10\times10\times10=1000\)</td></tr>
                    <tr><td>codes with <em>no</em> 7</td><td>\(9\times9\times9=729\)</td></tr>
                    <tr><td>codes with at least one 7</td><td>\(1000-729=271\)</td></tr>
                </table>
                <p><strong>At least one repeated digit?</strong> Codes with all digits different: \(10\times9\times8=720\). So
                   \(1000-720=280\) codes repeat a digit, and \(P(\text{a repeat})=\tfrac{280}{1000}=\tfrac{7}{25}\).</p>
                <div class="ca-tip">"Total minus the ones you don't want" is often one line, while counting directly means
                   splitting into many cases (exactly one 7, exactly two 7s, three 7s…) and risking double counting.</div>`,
            },
            {
                h: 'The birthday surprise',
                html: R`
                <p>How many people do you need in a room for it to be more likely than not that two of them share a birthday?
                   Most people guess about 180. The real answer is <strong>23</strong>.</p>
                <p><strong>A small version.</strong> 4 friends each roll a die. What is the chance that at least two get the same number?
                   The opposite is "all different": the first can roll anything, the second must avoid 1 number, the third 2, the fourth 3:</p>
                <div class="ca-formula">\[ P(\text{all different})=\frac{6}{6}\cdot\frac{5}{6}\cdot\frac{4}{6}\cdot\frac{3}{6}=\frac{360}{1296}=\frac{5}{18},
                   \qquad P(\text{a match})=\frac{13}{18} \]</div>
                <p>With 365 days the same calculation gives:</p>
                <table>
                    <tr><th>People</th><td>10</td><td>20</td><td>23</td><td>30</td><td>40</td><td>50</td><td>70</td></tr>
                    <tr><th>P(a shared birthday)</th><td>11.7%</td><td>41.1%</td><td>50.7%</td><td>70.6%</td><td>89.1%</td><td>97.0%</td><td>99.9%</td></tr>
                </table>
                <div class="ca-key"><strong>Why so few?</strong> We are not asking for someone to match <em>you</em>. With 23
                   people there are \(\binom{23}{2}=253\) <em>pairs</em>, and any of the 253 pairs could match.</div>`,
            },
            {
                h: 'Symmetry: let the problem do the work',
                html: R`
                <p><strong>Any position is like the first.</strong> A bag has 3 red and 5 blue marbles. They are drawn out one at a time
                   without replacement. What is the probability the <em>6th</em> marble drawn is red? Imagine laying all 8 marbles in a
                   random row: every marble is equally likely to be in position 6, so the answer is the same as for the first:
                   \(\tfrac38\). Same for the last marble.</p>
                <p><strong>Who comes first?</strong> Roll a die again and again. What is the probability that a 1 appears before any
                   5 or 6? Rolls of 2, 3, 4 change nothing — just ignore them. The roll that decides is equally likely to be any of
                   1, 5, 6, so the answer is \(\tfrac13\). In general:</p>
                <div class="ca-formula">\[ P(A \text{ happens before } B) = \frac{P(A)}{P(A)+P(B)} \]</div>
                <p><strong>Mirror images.</strong> For two dice, sums above 7 and sums below 7 mirror each other (swap every face \(x\)
                   for \(7-x\)). So \(P(\text{sum}>7)=P(\text{sum}<7)=\tfrac12\left(1-\tfrac{6}{36}\right)=\tfrac{5}{12}\).
                   Similarly \(P(\text{first die}>\text{second die})=\tfrac12\left(1-\tfrac16\right)=\tfrac{5}{12}\).</p>
                <div class="ca-tip">Before calculating, ask: "Is there a reason two answers must be equal?" Contest problems love this.</div>`,
            },
            {
                h: 'The Monty Hall problem',
                html: R`
                <p>A game show has 3 doors: a car behind one, goats behind the other two. You pick door 1. The host, <strong>who knows
                   where the car is</strong>, always opens another door that hides a goat — say door 3 — and asks: "Do you want to
                   switch to door 2?"</p>
                ${F.row(doors(3, 0, [2]))}
                <p>Most people say "two doors left, so it's 50–50". It isn't. Look at where the car could be:</p>
                <table>
                    <tr><th>Car behind</th><th>Probability</th><th>Host opens</th><th>Stay wins?</th><th>Switch wins?</th></tr>
                    <tr><td>door 1</td><td>\(\frac13\)</td><td>2 or 3</td><td>yes</td><td>no</td></tr>
                    <tr><td>door 2</td><td>\(\frac13\)</td><td>3 (forced)</td><td>no</td><td>yes</td></tr>
                    <tr><td>door 3</td><td>\(\frac13\)</td><td>2 (forced)</td><td>no</td><td>yes</td></tr>
                </table>
                <p>Switching wins \(\tfrac23\) of the time. Your first pick was right only \(\tfrac13\) of the time, and the host's
                   choice can't change that; the other \(\tfrac23\) all moves onto the one door he leaves closed.</p>
                <div class="ca-tip"><strong>Picture 100 doors.</strong> You pick one; the host opens 98 goat doors and leaves one
                   closed. Would you switch now? Your door is right \(\tfrac{1}{100}\) of the time; switching wins \(\tfrac{99}{100}\).</div>
                <div class="ca-warn"><strong>The host's knowledge matters.</strong> If the host does <em>not</em> know and opens a door
                   at random that just happens to show a goat, then staying and switching are each \(\tfrac12\). (A random host would
                   sometimes reveal the car, and those cases are thrown away.)</div>`,
            },
            {
                h: 'Line-ups and seating',
                html: R`
                <p>\(n\) people stand in a random line. Some quick answers, each from a short argument rather than listing \(n!\) orders:</p>
                <ul>
                    <li><strong>Ana ahead of Ben:</strong> \(\tfrac12\). Swapping the two of them pairs every order with one where it's reversed.</li>
                    <li><strong>Ana, Ben, Cal in that order</strong> (not necessarily together): \(\tfrac16\), since all \(3!=6\) orders of the three are equally likely.</li>
                    <li><strong>Ana at one end:</strong> \(\tfrac2n\) — she is equally likely to be in any of the \(n\) places.</li>
                    <li><strong>Ana next to Ben:</strong> glue them into one block: \(2\times(n-1)!\) orders out of \(n!\), so \(\tfrac{2}{n}\).</li>
                    <li><strong>Around a round table</strong> with \(n\) seats: Ben is equally likely to be in any of the \(n-1\) seats other than Ana's, and 2 of them are next to her: \(\tfrac{2}{n-1}\).</li>
                </ul>
                <div class="ca-tip"><strong>Fix one person.</strong> Many seating problems become easy if you put one person down first and
                   ask where the other one can be.</div>`,
            },
            {
                h: 'Taking turns: who wins first?',
                html: R`
                <p>Ann and Bo take turns rolling a die, Ann first. The first to roll a 6 wins. Ann can win on roll 1, roll 3, roll 5, …
                   Each "round" of two misses has probability \(\left(\tfrac56\right)^2=\tfrac{25}{36}\):</p>
                <div class="ca-formula">\[ P(\text{Ann}) = \tfrac16 + \tfrac{25}{36}\cdot\tfrac16 + \left(\tfrac{25}{36}\right)^2\tfrac16 + \dots
                   = \frac{\tfrac16}{1-\tfrac{25}{36}} = \frac{6}{11} \]</div>
                <p><strong>Shortcut without the series.</strong> Let \(a=P(\text{Ann wins})\). Either Ann wins at once
                   (\(\tfrac16\)), or both miss (\(\tfrac{25}{36}\)) and the game starts over: \(a=\tfrac16+\tfrac{25}{36}a\), so
                   \(\tfrac{11}{36}a=\tfrac16\) and \(a=\tfrac{6}{11}\). Bo wins with \(\tfrac{5}{11}\): going first helps.</p>
                <div class="ca-key"><strong>In general</strong>, if each turn succeeds with probability \(p\) (and fails with \(q=1-p\)),
                   the first player wins with probability \(\dfrac{p}{1-q^2}\). With different chances \(p_A\) and \(p_B\):
                   \(\dfrac{p_A}{1-q_Aq_B}\).</div>`,
            },
        ],

        summary: [
            { topic: 'At least one', points: [
                R`\(P(\text{at least one})=1-P(\text{none})\). Never add the single chances.`,
                R`At least two: \(1-P(0)-P(1)\). Works with or without replacement.`,
            ] },
            { topic: 'Counting', points: [
                'Complementary counting: total − the ones you don’t want.',
                'Birthday problem: P(all different) = product of shrinking fractions.',
            ] },
            { topic: 'Symmetry', points: [
                R`The \(k\)th draw is like the first. \(P(A\text{ before }B)=\frac{P(A)}{P(A)+P(B)}\).`,
                'Mirror images: sums of dice, A ahead of B in a line.',
            ] },
            { topic: 'Famous puzzles', points: [
                R`Monty Hall: switching wins \(\frac23\) (the host knows!).`,
                R`Taking turns: first player wins \(\frac{p}{1-q^2}\).`,
            ] },
        ],

        examples: [
            {
                title: 'At least one six',
                q: R`A fair die is rolled 3 times. What is the probability of rolling at least one 6?`,
                steps: [
                    R`Opposite: no 6 in any roll. Each roll avoids 6 with probability \(\frac56\).`,
                    R`\(P(\text{no 6})=\left(\frac56\right)^3=\frac{125}{216}\).`,
                    R`\(P(\text{at least one 6})=1-\frac{125}{216}=\frac{91}{216}\).`,
                ],
                answer: R`\(\frac{91}{216}\)`,
            },
            {
                title: 'At least one girl',
                q: R`Two students are chosen at random from a group of 6 boys and 4 girls. What is the probability that at least one girl is chosen?`,
                steps: [
                    R`Opposite: both are boys. \(P=\frac{6}{10}\cdot\frac59=\frac{30}{90}=\frac13\) (or \(\binom62\big/\binom{10}2=\frac{15}{45}\)).`,
                    R`\(P(\text{at least one girl})=1-\frac13=\frac23\).`,
                ],
                answer: R`\(\frac23\)`,
            },
            {
                title: 'A mini birthday problem',
                q: R`Three friends each pick a whole number from 1 to 10 at random. What is the probability that at least two of them pick the same number?`,
                steps: [
                    R`Opposite: all three numbers different. \(P=\frac{10}{10}\cdot\frac{9}{10}\cdot\frac{8}{10}=\frac{720}{1000}=\frac{18}{25}\).`,
                    R`\(P(\text{a match})=1-\frac{18}{25}=\frac{7}{25}\).`,
                ],
                answer: R`\(\frac{7}{25}\)`,
            },
            {
                title: 'Symmetry in a bag',
                q: R`A bag has 4 red, 3 green and 5 blue marbles. All 12 are drawn out one at a time without replacement. What is the probability that the 9th marble drawn is green?`,
                steps: [
                    R`Think of the 12 marbles laid out in a random order. Each marble is equally likely to land in position 9.`,
                    R`So the 9th marble is green with the same probability as the first: \(\frac{3}{12}=\frac14\).`,
                ],
                answer: R`\(\frac14\)`,
            },
            {
                title: 'Monty Hall with 5 doors',
                q: R`There are 5 doors, one hiding a car. You pick door 1. The host, who knows where the car is, opens 3 of the other doors, all showing goats, and leaves one other door closed. What is the probability you win if you switch to it?`,
                fig: doors(5, 0, [1, 3, 4]),
                steps: [
                    R`Your first pick is right with probability \(\frac15\); nothing the host does changes this.`,
                    R`If your pick is wrong (probability \(\frac45\)), the host must leave the car's door closed, so switching wins.`,
                    R`\(P(\text{switch wins})=\frac45\).`,
                ],
                answer: R`\(\frac45\)`,
            },
            {
                title: 'First to toss heads',
                q: R`Kai and Mo take turns tossing a coin, Kai first. The first to toss heads wins. What is the probability that Kai wins?`,
                steps: [
                    R`Let \(k=P(\text{Kai wins})\). Kai wins at once with \(\frac12\); with \(\frac12\cdot\frac12=\frac14\) both miss and it starts again.`,
                    R`\(k=\frac12+\frac14k\), so \(\frac34k=\frac12\) and \(k=\frac23\).`,
                ],
                answer: R`\(\frac23\)`,
            },
        ],

        practice: [
            {
                id: 'atleast-repeat', name: 'At least once in repeated tries', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.int(2, 7), side = rng.pick(['head', 'tail']);
                        const how = rng.bool() ? `A fair coin is tossed ${times(n)}.` : `${cap(WORD[n])} fair coins are tossed.`;
                        return mk(R`${how} What is the probability of getting at least one ${side}?`, CA.frac(2 ** n - 1, 2 ** n),
                            R`\(P(\text{no ${side}s})=\left(\frac12\right)^{${n}}=\frac{1}{${2 ** n}}\), so \(P=1-\frac{1}{${2 ** n}}=${fr(2 ** n - 1, 2 ** n)}\).`,
                            { t: 'rep', s: 2, fav: [1], n });
                    }
                    let s, fav, w, how, n;
                    if (kind === 1) {
                        s = rng.pick([4, 6, 6, 6, 8, 10]); n = rng.int(2, s <= 6 ? 4 : 3);
                        const ev = rng.pick([
                            { w: `a ${s}`, f: [s] }, { w: 'a 1', f: [1] }, { w: `a number greater than ${s - 2}`, f: [s - 1, s] },
                            { w: 'an even number', f: range(1, s).filter(x => x % 2 === 0) }, { w: 'a multiple of 3', f: range(1, s).filter(x => x % 3 === 0) },
                            { w: 'a 1 or a 2', f: [1, 2] },
                        ]);
                        fav = ev.f; w = ev.w;
                        how = s === 6 ? `A fair die is rolled ${times(n)}.` : `A fair ${s}-sided die (numbered 1 to ${s}) is rolled ${times(n)}.`;
                    } else {
                        s = rng.pick([3, 4, 5, 8, 10]); n = rng.int(2, s <= 5 ? 4 : 3);
                        const k = rng.int(1, s - 1), col = rng.pick(COLORS);
                        fav = range(1, k); w = col;
                        how = `A spinner has ${s} equal sections, and ${k} of them ${k === 1 ? 'is' : 'are'} ${col}. It is spun ${times(n)}.`;
                    }
                    const k = fav.length, none = pow(s - k, n), tot = pow(s, n);
                    return mk(R`${how} What is the probability of getting ${w} at least once?`, CA.frac(tot - none, tot),
                        R`On one try, \(P(\text{not ${w}})=${fr(s - k, s)}\). \(P(\text{never})=\left(${fr(s - k, s)}\right)^{${n}}=${fr(none, tot)}\), so \(P(\text{at least once})=1-${fr(none, tot)}=${fr(tot - none, tot)}\).`,
                        { t: 'rep', s, fav, n });
                },
            },
            {
                id: 'atleast-days', name: 'At least one day, different chances', level: 1,
                gen(rng) {
                    const ctx = rng.pick([
                        { ev: 'it rains', each: n => `On each of ${n} days`, prep: 'on', items: ['Friday', 'Saturday', 'Sunday'], yes: 'it rains on at least one of the days', no: 'at least one of the days stays dry', allYes: 'rain on every day', allNo: 'no rain on any day' },
                        { ev: 'the school bus is late', each: n => `On each of ${n} school days`, prep: 'on', items: ['Monday', 'Tuesday', 'Wednesday'], yes: 'the bus is late on at least one of the days', no: 'the bus is on time on at least one of the days', allYes: 'the bus late every day', allNo: 'the bus on time every day' },
                        { ev: 'it snows', each: n => `On each of ${n} days`, prep: 'on', items: ['Thursday', 'Friday', 'Saturday'], yes: 'it snows on at least one of the days', no: 'at least one of the days has no snow', allYes: 'snow on every day', allNo: 'no snow on any day' },
                        { ev: 'the team wins', each: n => `In each of its next ${n} matches`, prep: 'in', items: ['the first match', 'the second match', 'the third match'], yes: 'the team wins at least one of the matches', no: 'the team fails to win at least one of the matches', allYes: 'winning every match', allNo: 'winning none of the matches' },
                        { ev: 'the light is red', each: n => `At each of the ${n} traffic lights on the way to school`, prep: 'at', items: ['the first light', 'the second light', 'the third light'], yes: 'at least one of the lights is red', no: 'at least one of the lights is not red', allYes: 'every light red', allNo: 'no red light at all' },
                    ]);
                    const n = rng.int(2, 3), want = rng.bool(0.75) ? 'ev' : 'no';
                    const ask = want === 'ev' ? ctx.yes : ctx.no, opposite = want === 'ev' ? ctx.allNo : ctx.allYes;
                    if (rng.bool(0.45)) {
                        // the same fractional chance each time
                        let a, b; do { b = rng.pick([2, 3, 4, 5, 6, 10]); a = rng.int(1, b - 1); } while (CA.gcd(a, b) !== 1);
                        const pa = want === 'ev' ? b - a : a;          // chance of the opposite of what is asked, per time
                        const none = pow(pa, n), tot = pow(b, n);
                        return mk(R`${ctx.each(n)}, the probability that ${ctx.ev} is \(${fr(a, b)}\), independently of the others. What is the probability that ${ask}?`,
                            CA.frac(tot - none, tot),
                            R`The opposite is ${opposite}: \(\left(${fr(pa, b)}\right)^{${n}}=${fr(none, tot)}\). So \(P=1-${fr(none, tot)}=${fr(tot - none, tot)}\).`,
                            { t: 'days', ps: range(1, n).map(() => [a, b]), want });
                    }
                    const pcts = range(1, n).map(() => rng.pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]));
                    const opp = pcts.map(p => (want === 'ev' ? 100 - p : p));
                    const none = opp.reduce((x, y) => x * y, 1), tot = pow(100, n);
                    const list = pcts.map((p, i) => `${p}% ${ctx.prep} ${ctx.items[i]}`);
                    return mk(R`The chance that ${ctx.ev} is ${list.slice(0, -1).join(', ')} and ${list[n - 1]}, independently. What is the probability that ${ask}? Give a fraction or a decimal.`,
                        CA.frac(tot - none, tot),
                        R`The opposite is ${opposite}: \(${opp.map(p => String(p / 100)).join(R`\times`)}=${String(none / tot)}\). So \(P=1-${String(none / tot)}=${String(CA.round(1 - none / tot, 6))}\).`,
                        { t: 'days', ps: pcts.map(p => [p, 100]), want });
                },
            },
            {
                id: 'symmetry-draw', name: 'Symmetry: the kth draw', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const cols = rng.sample(COLORS, rng.int(2, 3)), cnt = cols.map(() => rng.int(2, 9)), N = cnt.reduce((a, b) => a + b, 0);
                        const i = rng.int(0, cols.length - 1), k = rng.int(2, N), last = k === N && rng.bool(0.7);
                        const desc = cols.map((c, j) => `${cnt[j]} ${c}`);
                        return mk(R`A bag holds ${desc.slice(0, -1).join(', ')} and ${desc[desc.length - 1]} marbles. They are drawn out one at a time, at random, without replacement. What is the probability that the ${last ? 'last' : ORD(k)} marble drawn is ${cols[i]}?`,
                            CA.frac(cnt[i], N), R`Every marble is equally likely to be in any position, so this is the same as for the first draw: \(\frac{${cnt[i]}}{${N}}=${fr(cnt[i], N)}\).`,
                            { t: 'pos', target: cnt[i], others: N - cnt[i], k });
                    }
                    if (kind === 1) {
                        const ev = rng.pick([['an ace', 4], ['a heart', 13], ['a face card (jack, queen or king)', 12], ['a red card', 26], ['the queen of spades', 1], ['a black ace', 2], ['a 7, 8 or 9', 12]]);
                        const k = rng.int(2, 52), w = k === 52 ? 'the bottom (last) card' : `the ${ORD(k)} card dealt`;
                        return mk(R`A standard 52-card deck is shuffled and the cards are dealt one at a time. What is the probability that ${w} is ${ev[0]}?`,
                            CA.frac(ev[1], 52), R`By symmetry each card is equally likely to be in any position: \(\frac{${ev[1]}}{52}=${fr(ev[1], 52)}\).`,
                            { t: 'pos', target: ev[1], others: 52 - ev[1], k });
                    }
                    if (kind === 2) {
                        const N = rng.int(5, 12), s = rng.int(1, 3), k = rng.int(2, N);
                        return mk(R`${N} friends draw straws one at a time from a cup of ${N} straws. ${cap(WORD[s])} of the straws ${s === 1 ? 'is' : 'are'} short. What is the probability that the ${ORD(k)} friend to draw gets a short straw?`,
                            CA.frac(s, N), R`Before anyone draws, each friend is equally likely to end up with any straw, so it doesn't matter when you draw: \(${fr(s, N)}\).`,
                            { t: 'pos', target: s, others: N - s, k });
                    }
                    const N = rng.pick([10, 12, 15, 20, 25, 30]), w = rng.int(1, 5), k = rng.int(2, Math.min(N, 12));
                    return mk(R`A box has ${N} raffle tickets, and ${w} of them ${w === 1 ? 'is a winner' : 'are winners'}. Students take turns drawing one ticket each without replacement. What is the probability that the ${ORD(k)} student draws a winning ticket?`,
                        CA.frac(w, N), R`Drawing later doesn't help or hurt: by symmetry the ${ORD(k)} ticket is a winner with probability \(${fr(w, N)}\).`,
                        { t: 'pos', target: w, others: N - w, k });
                },
            },
            {
                id: 'complement-count', name: 'Complementary counting', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind === 0) {
                        const [A, set, sym] = rng.pick([[10, 'the digits 0–9', () => String(rng.int(0, 9))], [6, 'the digits 1–6', () => String(rng.int(1, 6))], [5, 'the letters A, B, C, D, E', () => rng.pick(['A', 'B', 'C', 'D', 'E'])], [8, 'the digits 1–8', () => String(rng.int(1, 8))], [4, 'the letters W, X, Y, Z', () => rng.pick(['W', 'X', 'Y', 'Z'])]]);
                        const L = rng.int(2, 4), d = sym();
                        return mk(R`A code is ${L} symbols long, and each symbol is one of ${set} (repeats allowed). How many codes contain at least one ${d}?`,
                            CA.num(pow(A, L) - pow(A - 1, L)), R`All codes: \(${A}^{${L}}=${pow(A, L)}\). With no ${d}: \(${A - 1}^{${L}}=${pow(A - 1, L)}\). At least one ${d}: \(${pow(A, L) - pow(A - 1, L)}\).`,
                            { t: 'codesHas', A, L });
                    }
                    if (kind === 1) {
                        const A = rng.int(4, 10), L = rng.int(2, Math.min(4, A - 1));
                        return mk(R`A ${L}-symbol code uses the digits 1 to ${A}, and repeats are allowed. How many codes have at least one digit repeated?`,
                            CA.num(pow(A, L) - CA.nPr(A, L)), R`All codes: \(${A}^{${L}}=${pow(A, L)}\). All different: \(${range(0, L - 1).map(i => A - i).join(R`\times`)}=${CA.nPr(A, L)}\). With a repeat: \(${pow(A, L) - CA.nPr(A, L)}\).`,
                            { t: 'codesRep', A, L });
                    }
                    if (kind === 2) {
                        const b = rng.int(3, 8), g = rng.int(2, 7), k = rng.int(2, Math.min(4, b));
                        const who = rng.pick([['boys', 'girls', 'girl'], ['seventh-graders', 'eighth-graders', 'eighth-grader'], ['teachers', 'parents', 'parent']]);
                        return mk(R`A team of ${k} is chosen from ${b} ${who[0]} and ${g} ${who[1]}. How many different teams include at least one ${who[2]}?`,
                            CA.num(C(b + g, k) - C(b, k)), R`All teams: \(\binom{${b + g}}{${k}}=${C(b + g, k)}\). Teams with no ${who[2]}: \(\binom{${b}}{${k}}=${C(b, k)}\). Answer: \(${C(b + g, k) - C(b, k)}\).`,
                            { t: 'team', b, g, k });
                    }
                    if (kind === 3) {
                        const dg = rng.int(1, 9), k = rng.int(2, 3), top = pow(10, k) - 1;
                        return mk(R`How many of the whole numbers from 1 to ${top} have at least one digit equal to ${dg}?`,
                            CA.num(top - (pow(9, k) - 1)), R`Write each number with ${k} digits using leading zeros (so 7 is ${'0'.repeat(k - 1)}7). Strings with no ${dg}: \(9^{${k}}=${pow(9, k)}\), but one of them is all zeros, so ${pow(9, k) - 1} of our numbers have no ${dg}. Answer: \(${top}-${pow(9, k) - 1}=${top - pow(9, k) + 1}\).`,
                            { t: 'digits', dg, top });
                    }
                    const vowels = rng.pick([['A', 'B', 'C', 'D', 'E'], ['A', 'B', 'C', 'D', 'E', 'F'], ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], ['A', 'E', 'R', 'S', 'T']]), L = rng.int(2, 3);
                    const nv = vowels.filter(x => 'AEIOU'.includes(x)).length, A = vowels.length;
                    return mk(R`A "word" of ${L} letters is made from the letters ${vowels.join(', ')} (repeats allowed; it doesn't have to be a real word). How many such words contain at least one vowel?`,
                        CA.num(pow(A, L) - pow(A - nv, L)), R`All words: \(${A}^{${L}}=${pow(A, L)}\). Using only the ${A - nv} consonants: \(${A - nv}^{${L}}=${pow(A - nv, L)}\). Answer: \(${pow(A, L) - pow(A - nv, L)}\).`,
                        { t: 'vowel', letters: vowels, L });
                },
            },
            {
                id: 'atleast-norepl', name: 'At least one, without replacement', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { set: (r, o) => `A bag has ${r} red and ${o} blue marbles.`, act: k => `${cap(WORD[k])} marbles are drawn at random without replacement.`, ev: 'at least one is red' },
                        { set: (r, o) => `A club has ${o} boys and ${r} girls.`, act: k => `A committee of ${k} is chosen at random.`, ev: 'there is at least one girl on the committee' },
                        { set: (r, o) => `A box of ${r + o} light bulbs contains ${r} faulty ones.`, act: k => `${cap(WORD[k])} bulbs are taken out at random.`, ev: 'at least one of them is faulty' },
                        { set: (r, o) => `A drawer has ${r} black socks and ${o} white socks.`, act: k => `${cap(WORD[k])} socks are pulled out at random.`, ev: 'at least one is black' },
                        { set: (r, o) => `A team has ${r} left-handed and ${o} right-handed players.`, act: k => `The coach picks ${k} players at random.`, ev: 'at least one left-handed player is picked' },
                    ]);
                    const k = rng.int(2, 3), r = rng.int(1, 6), o = rng.int(k + 1, 10), N = r + o;
                    const none = C(o, k), tot = C(N, k);
                    const tree = range(0, k - 1).map(i => R`\frac{${o - i}}{${N - i}}`).join(R`\cdot`);
                    return mk(R`${ctx.set(r, o)} ${ctx.act(k)} What is the probability that ${ctx.ev}?`, CA.frac(tot - none, tot),
                        R`Opposite: none of them. \(P(\text{none})=${tree}=${fr(none, tot)}\). So \(P=1-${fr(none, tot)}=${fr(tot - none, tot)}\).`,
                        { t: 'norepl', r, o, k });
                },
            },
            {
                id: 'complement-prob', name: 'Probability by complement', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const n = rng.int(2, 4), f = rng.pick([{ k: 2, w: 'even', bad: [1, 3, 5] }, { k: 3, w: 'a multiple of 3', bad: [1, 2, 4, 5] }, { k: 5, w: 'a multiple of 5', bad: [1, 2, 3, 4, 6] }, { k: 4, w: 'a multiple of 4', bad: null }]);
                        let good = 0; const all = seqs(n, 6);
                        all.forEach(sq => { if (sq.reduce((a, b) => a * b, 1) % f.k === 0) good++; });
                        const sol = f.bad ? R`The product fails only if every die avoids ${f.k === 2 ? 'even numbers' : `multiples of ${f.k}`}: \(\left(${fr(f.bad.length, 6)}\right)^{${n}}=${fr(all.length - good, all.length)}\). So \(P=${fr(good, all.length)}\).`
                            : R`Not a multiple of 4 means: all dice odd, or exactly one die is 2 or 6 and the rest odd. Counting these gives ${all.length - good} of ${all.length}, so \(P=${fr(good, all.length)}\).`;
                        return mk(R`${cap(WORD[n])} fair dice are rolled and the numbers are multiplied. What is the probability that the product is ${f.w}?`, CA.frac(good, all.length), sol, { t: 'prod', n, k: f.k });
                    }
                    if (kind === 1) {
                        const n = rng.int(2, 4);
                        const diff = CA.nPr(6, n), tot = pow(6, n);
                        return mk(R`${cap(WORD[n])} fair dice are rolled. What is the probability that at least two of them show the same number?`, CA.frac(tot - diff, tot),
                            R`All different: \(${range(0, n - 1).map(i => 6 - i).join(R`\cdot`)}=${diff}\) of the \(${tot}\) outcomes. So \(P=1-${fr(diff, tot)}=${fr(tot - diff, tot)}\).`, { t: 'birthday', n, m: 6 });
                    }
                    if (kind === 2) {
                        const [lo, hi] = rng.pick([[10, 99], [100, 999], [10, 99]]), ev = rng.pick([
                            { w: 'at least one digit is odd', bad: d => d % 2 === 0, badw: 'every digit is even' },
                            { w: 'at least one digit is even', bad: d => d % 2 === 1, badw: 'every digit is odd' },
                            { w: 'at least one digit is 0', bad: d => d !== 0, badw: 'no digit is 0' },
                            { w: 'at least one digit is 7 or more', bad: d => d < 7, badw: 'every digit is 6 or less' },
                            { w: 'at least one digit is a 1', bad: d => d !== 1, badw: 'no digit is a 1' },
                        ]);
                        const nums = range(lo, hi), badN = nums.filter(x => String(x).split('').every(c => ev.bad(Number(c)))).length;
                        return mk(R`A whole number from ${lo} to ${hi} is chosen at random. What is the probability that ${ev.w}?`, CA.frac(nums.length - badN, nums.length),
                            R`Count the opposite, "${ev.badw}": ${badN} numbers (choose each digit from the allowed ones, remembering the first digit can't be 0). So \(P=1-\frac{${badN}}{${nums.length}}=${fr(nums.length - badN, nums.length)}\).`, { t: 'digitsP', lo, hi, w: ev.w });
                    }
                    const L = rng.int(3, 4), A = rng.pick([5, 6, 8, 10]);
                    return mk(R`A ${L}-digit PIN is made by choosing each digit at random from ${A === 10 ? '0 to 9' : `1 to ${A}`} (repeats allowed). What is the probability that some digit appears more than once?`,
                        CA.frac(pow(A, L) - CA.nPr(A, L), pow(A, L)), R`All different: \(${range(0, L - 1).map(i => A - i).join(R`\cdot`)}=${CA.nPr(A, L)}\) of \(${pow(A, L)}\). So \(P=1-${fr(CA.nPr(A, L), pow(A, L))}=${fr(pow(A, L) - CA.nPr(A, L), pow(A, L))}\).`, { t: 'birthday', n: L, m: A });
                },
            },
            {
                id: 'birthday', name: 'Birthday-style matches', level: 2,
                gen(rng) {
                    const ctx = rng.pick([
                        { m: 12, set: 'Each person’s birth month is equally likely to be any of the 12 months.', who: 'people', ev: 'share a birth month' },
                        { m: 7, set: 'Each person is equally likely to have been born on any day of the week.', who: 'people', ev: 'were born on the same day of the week' },
                        { m: 6, set: 'Each one rolls a fair die.', who: 'friends', ev: 'roll the same number' },
                        { m: 10, set: 'Each one picks a whole number from 1 to 10 at random.', who: 'students', ev: 'pick the same number' },
                        { m: 8, set: 'Each one is randomly given one of 8 colors of T-shirt.', who: 'campers', ev: 'get the same color' },
                        { m: 5, set: 'Each one is randomly assigned to one of 5 buses.', who: 'students', ev: 'are on the same bus' },
                        { m: 4, set: 'Each one picks one of the 4 suits of a deck at random.', who: 'players', ev: 'pick the same suit' },
                    ]);
                    const n = rng.int(2, Math.min(5, ctx.m)), asks = rng.bool(0.75) ? 'match' : 'diff';
                    if (n === 2 && rng.bool(0.6)) return this.gen(rng);
                    const diff = CA.nPr(ctx.m, n), tot = pow(ctx.m, n);
                    return mk(R`There are ${n} ${ctx.who}. ${ctx.set} What is the probability that ${asks === 'match' ? `at least two of them ${ctx.ev}` : `no two of them ${ctx.ev}`}?`,
                        asks === 'match' ? CA.frac(tot - diff, tot) : CA.frac(diff, tot),
                        R`All different: \(${range(0, n - 1).map(i => R`\frac{${ctx.m - i}}{${ctx.m}}`).join(R`\cdot`)}=${fr(diff, tot)}\).${asks === 'match' ? R` A match is the opposite: \(1-${fr(diff, tot)}=${fr(tot - diff, tot)}\).` : ''}`,
                        { t: 'birthday', n, m: ctx.m, asks });
                },
            },
            {
                id: 'before', name: 'Which happens first?', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const faces = rng.shuffle(range(1, 6)), a = rng.int(1, 2), b = rng.int(1, 3);
                        const A = faces.slice(0, a).sort((x, y) => x - y), B = faces.slice(a, a + b).sort((x, y) => x - y);
                        const w = f => (f.length === 1 ? `a ${f[0]}` : f.length === 2 ? `a ${f[0]} or a ${f[1]}` : `a ${f[0]}, ${f[1]} or ${f[2]}`);
                        return mk(R`A fair die is rolled again and again. What is the probability that ${w(A)} appears before ${w(B)}?`, CA.frac(a, a + b),
                            R`Ignore every roll that is neither. The deciding roll is equally likely to be any of the ${a + b} faces ${[...A, ...B].sort((x, y) => x - y).join(', ')}, so \(P=${fr(a, a + b)}\).`,
                            { t: 'before', A, B });
                    }
                    if (kind === 1) {
                        const ways = s => 6 - Math.abs(s - 7);
                        const [x, y] = rng.sample(range(2, 12), 2);
                        return mk(R`Two fair dice are rolled again and again, and each time the numbers are added. What is the probability that a sum of ${x} turns up before a sum of ${y}?`, CA.frac(ways(x), ways(x) + ways(y)),
                            R`A sum of ${x} has ${ways(x)} ways and a sum of ${y} has ${ways(y)} ways out of 36. Only those rolls matter: \(P=\frac{${ways(x)}}{${ways(x)}+${ways(y)}}=${fr(ways(x), ways(x) + ways(y))}\).`,
                            { t: 'beforeSum', x, y });
                    }
                    const [c1, c2, c3] = rng.sample(COLORS, 3), r = rng.int(1, 8), b = rng.int(1, 8), g = rng.int(1, 9);
                    return mk(R`A bag has ${r} ${c1}, ${b} ${c2} and ${g} ${c3} marbles. Marbles are drawn one at a time without replacement. What is the probability that a ${c1} marble is drawn before any ${c2} marble?`, CA.frac(r, r + b),
                        R`The ${c3} marbles don't matter. Among the ${r + b} ${c1} and ${c2} marbles, each is equally likely to come first, so \(P=${fr(r, r + b)}\).`,
                        { t: 'beforeBag', r, b, g });
                },
            },
            {
                id: 'monty', name: 'The Monty Hall problem', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3), act = rng.bool() ? 'switch' : 'stay';
                    const setup = n => R`A game show has ${n} closed doors. A car is behind one of them and goats are behind the others. You pick a door.`;
                    if (kind === 0) {
                        const n = rng.int(3, 10), host = n === 3 ? 'opens one of the other two doors' : `opens ${n - 2} of the other doors`;
                        const ans = act === 'switch' ? CA.frac(n - 1, n) : CA.frac(1, n);
                        const opened = range(1, n - 1).filter(i => i !== 1 + ((n * 7) % (n - 1)));
                        return mk(R`${setup(n)} The host, who knows where the car is, ${host}, all showing goats, leaving just one other door closed. You decide to ${act}. What is the probability that you win the car?`,
                            ans, R`Your first pick wins with probability \(\frac{1}{${n}}\), whatever the host does. If it was wrong (\(${fr(n - 1, n)}\)), the closed door must hide the car. So staying wins \(${fr(1, n)}\) and switching wins \(${fr(n - 1, n)}\).`,
                            { t: 'montyAll', n, act }, n <= 6 ? doors(n, 0, opened) : null);
                    }
                    if (kind === 1) {
                        const n = rng.int(4, 8);
                        const ans = act === 'switch' ? CA.frac(n - 1, n * (n - 2)) : CA.frac(1, n);
                        return mk(R`${setup(n)} The host, who knows where the car is, opens just one of the other doors to show a goat. You ${act === 'switch' ? `switch to one of the ${n - 2} other closed doors, chosen at random` : 'stay with your door'}. What is the probability that you win the car?`,
                            ans, act === 'switch' ? R`Your door hides the car with probability \(\frac1{${n}}\), so the car is behind one of the ${n - 2} other closed doors with probability \(${fr(n - 1, n)}\). You pick one of those ${n - 2} at random: \(${fr(n - 1, n)}\times\frac1{${n - 2}}=${fr(n - 1, n * (n - 2))}\).`
                                : R`The host's door gives no information about <em>your</em> door: it still wins with probability \(\frac1{${n}}\).`,
                            { t: 'montyOne', n, act }, n <= 6 ? doors(n, 0, [n - 1]) : null);
                    }
                    const tf = (a, b) => m(fr(a, b));
                    const sp = t => `<span>${t}</span>`;
                    if (kind === 2) {
                        const right = sp(`Switch: switching wins with probability ${tf(2, 3)}`);
                        return mk(R`${setup(3)} The host, who knows where the car is, always opens another door with a goat and offers you a switch. What should you do?`,
                            CA.mc(rng, right, [`It makes no difference: each closed door wins with probability ${tf(1, 2)}`, `Stay: your first choice wins with probability ${tf(2, 3)}`, `Switch: switching wins with probability ${tf(1, 2)}`].map(sp)),
                            R`Your first pick is right only \(\frac13\) of the time. In the other \(\frac23\) the host is forced to leave the car's door closed, so switching wins \(\frac23\).`,
                            { t: 'montyMC', variant: 'knows' }, doors(3, 0, [2]));
                    }
                    const n = rng.int(3, 5);
                    const right = sp(`It makes no difference: each closed door wins with probability ${tf(1, 2)}`);
                    return mk(R`${setup(n)} This time the host does <em>not</em> know where the car is. He opens ${n === 3 ? 'one of the other doors' : `${n - 2} of the other doors`} at random, and it just happens that ${n === 3 ? 'it shows a goat' : 'they all show goats'}. One other door is still closed. What is true now?`,
                        CA.mc(rng, right, [`Switch: switching wins with probability ${tf(n - 1, n)}`, `Stay: your door wins with probability ${tf(n - 1, n)}`, `Switch: switching wins with probability ${tf(2, 3)}`, `Stay: your door wins with probability ${tf(1, n)}, switching ${tf(n - 2, n)}`].map(sp)),
                        R`Your door hides the car with probability \(\frac1{${n}}\). The other closed door hides it with probability \(${fr(n - 1, n)}\times\frac1{${n - 1}}=\frac1{${n}}\) (the random host had to miss the car). Given that only goats were shown, the two are equally likely: \(\frac12\) each.`,
                        { t: 'montyMC', variant: 'random', n });
                },
            },
            {
                id: 'order-tricks', name: 'Line-ups and seating', level: 2,
                gen(rng) {
                    const n = rng.int(4, 7), [X, Y, Z] = rng.sample(NAMES, 3);
                    const pos = (p, who) => p.indexOf(who);
                    const ev = rng.pick([
                        { id: 'ahead', w: `${X} stands somewhere in front of ${Y}`, t: p => pos(p, 0) < pos(p, 1), why: `Swapping ${X} and ${Y} pairs up the orders, so it is exactly half.` },
                        { id: 'adj', w: `${X} and ${Y} stand next to each other`, t: p => Math.abs(pos(p, 0) - pos(p, 1)) === 1, why: `Glue ${X} and ${Y} into a block: \\(2\\times${n - 1}!\\) of the \\(${n}!\\) orders.` },
                        { id: 'end', w: `${X} stands at one of the two ends`, t: p => pos(p, 0) === 0 || pos(p, 0) === n - 1, why: `${X} is equally likely to be in each of the ${n} places, and 2 of them are ends.` },
                        { id: 'order3', w: `${X}, ${Y} and ${Z} stand in that order from front to back (not necessarily next to each other)`, t: p => pos(p, 0) < pos(p, 1) && pos(p, 1) < pos(p, 2), why: `All \\(3!=6\\) orders of these three are equally likely, and only one is right.` },
                        { id: 'imm', w: `${X} is directly in front of ${Y}`, t: p => pos(p, 1) - pos(p, 0) === 1, why: `Glue "${X}${Y}" as one block (in that order): \\(${n - 1}!\\) of the \\(${n}!\\) orders.` },
                        { id: 'ends', w: `${X} and ${Y} are the two people at the ends of the line`, t: p => (pos(p, 0) === 0 && pos(p, 1) === n - 1) || (pos(p, 1) === 0 && pos(p, 0) === n - 1), why: `The ends can be ${X}…${Y} or ${Y}…${X}, with the other ${n - 2} people in any order: \\(2\\times${n - 2}!\\) of \\(${n}!\\).` },
                        { id: 'notadj', w: `${X} and ${Y} do not stand next to each other`, t: p => Math.abs(pos(p, 0) - pos(p, 1)) !== 1, why: `Next to each other has probability \\(\\frac{2}{${n}}\\) (glue them into a block); take the complement.` },
                        { id: 'gap1', w: `there is exactly one person standing between ${X} and ${Y}`, t: p => Math.abs(pos(p, 0) - pos(p, 1)) === 2, why: `${X} and ${Y} must fill places \\(i\\) and \\(i+2\\): ${n - 2} choices of \\(i\\), 2 ways round, out of \\(${n}\\times${n - 1}\\) equally likely pairs of places.` },
                        { id: 'between', w: `${X} stands somewhere between ${Y} and ${Z}`, t: p => (pos(p, 1) < pos(p, 0) && pos(p, 0) < pos(p, 2)) || (pos(p, 2) < pos(p, 0) && pos(p, 0) < pos(p, 1)), why: `Of the 6 equally likely orders of ${X}, ${Y} and ${Z}, ${X} is in the middle in 2.` },
                        { id: 'firstlast', w: `${X} is first in line and ${Y} is last`, t: p => pos(p, 0) === 0 && pos(p, 1) === n - 1, why: `${X} is first with probability \\(\\frac1{${n}}\\); then ${Y} is last with probability \\(\\frac1{${n - 1}}\\).` },
                        { id: 'front3', w: `${X} is one of the first three people in line`, t: p => pos(p, 0) < 3, why: `${X} is equally likely to be in any of the ${n} places, and 3 of them count.` },
                        { id: 'opp', w: `${X} sits directly opposite ${Y}`, round: true, even: true, t: p => Math.abs(pos(p, 0) - pos(p, 1)) === n / 2, why: `Seat ${X} first. ${Y} is equally likely to be in any of the other ${n - 1} seats, and exactly one is opposite.` },
                        { id: 'round', w: `${X} and ${Y} sit next to each other`, round: true, t: p => { const d = Math.abs(pos(p, 0) - pos(p, 1)); return d === 1 || d === n - 1; }, why: `Seat ${X} first. ${Y} is equally likely to be in any of the other ${n - 1} seats, and 2 of them are next to ${X}.` },
                    ]);
                    if (ev.even && n % 2) return this.gen(rng);
                    const all = perms(n), good = all.filter(ev.t).length;
                    const q = ev.round ? R`${cap(WORD[n])} people, including ${X} and ${Y}, sit at random around a round table with ${n} seats. What is the probability that ${ev.w}?`
                        : R`${cap(WORD[n])} people, including ${X}${ev.id === 'order3' || ev.id === 'between' ? `, ${Y} and ${Z}` : ` and ${Y}`}, line up in a random order. What is the probability that ${ev.w}?`;
                    return mk(q, CA.frac(good, all.length), R`${ev.why} \(P=${fr(good, all.length)}\).`, { t: 'order', n, id: ev.id });
                },
            },
            {
                id: 'symmetry-dice', name: 'Symmetry with dice and coins', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const s = rng.pick([4, 6, 8, 10, 12, 20]), who = rng.sample(NAMES, 2), dir = rng.int(0, 2);
                        const w = [`${who[0]}'s number is greater than ${who[1]}'s`, `${who[0]}'s number is less than ${who[1]}'s`, `${who[0]}'s number is at least as big as ${who[1]}'s`][dir];
                        return mk(R`${who[0]} and ${who[1]} each roll a fair ${s}-sided die (numbered 1 to ${s}). What is the probability that ${w}?`,
                            dir < 2 ? CA.frac(s - 1, 2 * s) : CA.frac(s + 1, 2 * s),
                            R`A tie has probability \(\frac{1}{${s}}\). By symmetry the rest splits equally: \(\frac12\left(1-\frac{1}{${s}}\right)=${fr(s - 1, 2 * s)}\).${dir === 2 ? R` "At least as big" adds the tie: \(${fr(s - 1, 2 * s)}+\frac1{${s}}=${fr(s + 1, 2 * s)}\).` : ''}`,
                            { t: 'greater', s, dir });
                    }
                    if (kind === 1) {
                        const s = rng.pick([4, 6, 6, 8]), n = rng.int(2, s === 8 ? 3 : 4), mid = n * (s + 1) / 2, all = seqs(n, s);
                        const t = rng.pick([Math.floor(mid), Math.ceil(mid), Math.floor(mid) - 1, Math.ceil(mid) + 1].filter(x => x >= n && x <= n * s));
                        const dir = rng.pick(['greater than', 'less than']);
                        const good = all.filter(sq => { const z = sq.reduce((a, b) => a + b, 0); return dir === 'greater than' ? z > t : z < t; }).length;
                        const tie = all.filter(sq => sq.reduce((a, b) => a + b, 0) === mid).length;
                        return mk(R`${cap(WORD[n])} fair ${s === 6 ? 'dice' : `${s}-sided dice (numbered 1 to ${s})`} are rolled. What is the probability that the sum is ${dir} ${t}?`, CA.frac(good, all.length),
                            R`Replacing every face \(x\) by \(${s + 1}-x\) turns a sum \(S\) into \(${(s + 1) * n}-S\), so sums are symmetric about ${CA.tex.num(mid)}.${Number.isInteger(mid) ? ` A sum of exactly ${mid} has ${tie} of the ${all.length} outcomes.` : ''} Counting the outcomes ${dir} ${t} gives ${good} of ${all.length}: \(${fr(good, all.length)}\).`,
                            { t: 'diceSum', n, s, tt: t, dir });
                    }
                    if (kind === 2) {
                        const n = rng.int(3, 7), more = rng.pick(['heads', 'tails']);
                        let good = 0; for (let mask = 0; mask < 2 ** n; mask++) { let h = 0; for (let i = 0; i < n; i++) h += (mask >> i) & 1; if (more === 'heads' ? h > n - h : h < n - h) good++; }
                        return mk(R`${cap(WORD[n])} fair coins are tossed. What is the probability that there are more ${more} than ${more === 'heads' ? 'tails' : 'heads'}?`, CA.frac(good, 2 ** n),
                            n % 2 ? R`With an odd number of coins there can't be a tie, and heads/tails are symmetric, so \(P=\frac12\).`
                                : R`A tie (${n / 2} each) has probability \(\frac{${C(n, n / 2)}}{${2 ** n}}\). The rest splits equally: \(\frac12\left(1-\frac{${C(n, n / 2)}}{${2 ** n}}\right)=${fr(good, 2 ** n)}\).`,
                            { t: 'moreHeads', n });
                    }
                    const k = rng.int(1, 4), [A, B] = rng.sample(NAMES, 2);
                    return mk(R`${A} tosses ${k + 1} fair coins and ${B} tosses ${k}. What is the probability that ${A} gets more heads than ${B}?`, CA.frac(1, 2),
                        R`${A} has one more coin, so either ${A} has more heads than ${B} or ${A} has more tails than ${B} — exactly one of these, never both or neither. Swapping heads and tails turns one into the other, so they are equally likely: \(P=\frac12\).`,
                        { t: 'extraCoin', k });
                },
            },
            {
                id: 'first-to-win', name: 'Taking turns: who wins?', level: 3,
                gen(rng) {
                    const ctx = rng.pick([
                        { w: 'roll a fair die; the first to roll a 6 wins', a: 1, b: 6 },
                        { w: 'roll a fair die; the first to roll a 5 or a 6 wins', a: 1, b: 3 },
                        { w: 'toss a fair coin; the first to toss heads wins', a: 1, b: 2 },
                        { w: 'draw a card from a standard deck (putting it back each time); the first to draw an ace wins', a: 1, b: 13 },
                        { w: 'draw a card from a standard deck (putting it back each time); the first to draw a heart wins', a: 1, b: 4 },
                        { w: 'spin a spinner with 5 equal sections, 2 of them red; the first to land on red wins', a: 2, b: 5 },
                        { w: 'roll two dice; the first to roll doubles wins', a: 1, b: 6 },
                        { w: 'roll a fair 4-sided die; the first to roll a 4 wins', a: 1, b: 4 },
                    ]);
                    const [A, B, Cn] = rng.sample(NAMES, 3), kind = rng.int(0, 3);
                    const { a, b } = ctx;
                    if (kind <= 1) {
                        const second = kind === 1, num = a * b, den = b * b - (b - a) ** 2;     // P(first) = p/(1-q²)
                        const ans = second ? CA.frac(den - num, den) : CA.frac(num, den);
                        return mk(R`${A} and ${B} take turns, ${A} first. On each turn they ${ctx.w}. What is the probability that ${second ? B : A} wins?`, ans,
                            R`\(p=${fr(a, b)}\), \(q=${fr(b - a, b)}\). ${A} wins with \(\frac{p}{1-q^2}=\frac{${fr(a, b)}}{1-${fr((b - a) ** 2, b * b)}}=${fr(num, den)}\).${second ? R` So ${B} wins with \(1-${fr(num, den)}=${fr(den - num, den)}\).` : ''}`,
                            { t: 'turns', ps: [[a, b], [a, b]], who: second ? 1 : 0 });
                    }
                    if (kind === 2) {
                        const num = a * b * b, den = b ** 3 - (b - a) ** 3, who = rng.int(0, 2);
                        const res = [num, num * (b - a) / b, num * (b - a) ** 2 / (b * b)][who];
                        return mk(R`${A}, ${B} and ${Cn} take turns in that order. On each turn they ${ctx.w}. What is the probability that ${[A, B, Cn][who]} wins?`, CA.frac(res, den),
                            R`\(p=${fr(a, b)}\), \(q=${fr(b - a, b)}\). One full round of misses has probability \(q^3\), so the first player wins with \(\frac{p}{1-q^3}=${fr(num, den)}\); each later player has an extra factor \(q\): \(${fr(res, den)}\).`,
                            { t: 'turns', ps: [[a, b], [a, b], [a, b]], who });
                    }
                    // different skills
                    const sk = rng.pick([[1, 2, 1, 3], [1, 3, 1, 2], [1, 4, 1, 3], [2, 5, 1, 3], [1, 2, 2, 3], [1, 3, 1, 4], [3, 5, 1, 2], [1, 5, 1, 4], [2, 3, 1, 2], [1, 4, 1, 2]]);
                    const [a1, b1, a2, b2] = sk, num = a1 * b2, den = b1 * b2 - (b1 - a1) * (b2 - a2), second = rng.bool(0.4);
                    const game = rng.pick(['shoot a basket from half court', 'throw a dart at the bullseye', 'try to hit a target with an arrow', 'kick a penalty past the goalkeeper']);
                    return mk(R`${A} and ${B} take turns trying to ${game}, ${A} first; the first to succeed wins. ${A} succeeds with probability \(${fr(a1, b1)}\) on each try and ${B} with probability \(${fr(a2, b2)}\). What is the probability that ${second ? B : A} wins?`,
                        second ? CA.frac(den - num, den) : CA.frac(num, den),
                        R`A round where both miss has probability \(${fr(b1 - a1, b1)}\cdot${fr(b2 - a2, b2)}=${fr((b1 - a1) * (b2 - a2), b1 * b2)}\). ${A} wins with \(\frac{${fr(a1, b1)}}{1-${fr((b1 - a1) * (b2 - a2), b1 * b2)}}=${fr(num, den)}\).${second ? R` ${B}: \(1-${fr(num, den)}=${fr(den - num, den)}\).` : ''}`,
                        { t: 'turns', ps: [[a1, b1], [a2, b2]], who: second ? 1 : 0 });
                },
            },
            {
                id: 'contest-mix', name: 'Contest-style mixed problems', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 6);
                    if (kind === 0) {
                        const n = rng.int(3, 6), v = 2 * n, tot = C(v, 3), good = n * (v - 2);
                        const shape = { 6: 'hexagon', 8: 'octagon', 10: 'decagon', 12: 'dodecagon' }[v];
                        return mk(R`Three different vertices of a regular ${shape} (${v} sides) are chosen at random. What is the probability that they form a right triangle?`, CA.frac(good, tot),
                            R`The vertices lie on a circle, so a triangle is right exactly when one side is a diameter. There are ${n} diameters, and each goes with any of the other ${v - 2} vertices: ${good} right triangles out of \(\binom{${v}}{3}=${tot}\). \(P=${fr(good, tot)}\).`,
                            { t: 'polyRight', v }, polygon(v));
                    }
                    if (kind === 1) {
                        const ev = rng.pick([['are the two ends of an edge of the cube', 12], ['are on the same face but not on a common edge', 12], ['are opposite corners of the cube (the ends of a diagonal through its center)', 4], ['are not on a common face', 4], ['are on a common face', 24]]);
                        return mk(R`Two different corners (vertices) of a cube are chosen at random. What is the probability that they ${ev[0]}?`, CA.frac(ev[1], 28),
                            R`There are \(\binom82=28\) pairs of corners: 12 edges, 12 face diagonals (2 on each of 6 faces) and 4 space diagonals. Favorable: ${ev[1]}, so \(P=${fr(ev[1], 28)}\).`,
                            { t: 'cube', w: ev[0] });
                    }
                    if (kind === 2) {
                        const k = rng.int(3, 6), sq = k * k, tot = C(sq, 2), good = 2 * k * (k - 1);
                        return mk(R`Two different squares of a ${k}-by-${k} grid are chosen at random. What is the probability that they share a side?`, CA.frac(good, tot),
                            R`Count neighboring pairs: each of the ${k} rows has ${k - 1} side-by-side pairs, and each of the ${k} columns has ${k - 1}: \(2\times${k}\times${k - 1}=${good}\). Total pairs \(\binom{${sq}}{2}=${tot}\). \(P=${fr(good, tot)}\).`,
                            { t: 'grid', k });
                    }
                    if (kind === 3) {
                        const k = rng.int(2, 6), n = rng.int(2, 3), w = rng.bool() ? 'largest' : 'smallest';
                        const good = pow(k, n) - pow(k - 1, n), tot = pow(6, n);
                        const val = w === 'largest' ? k : 7 - k;
                        return mk(R`${cap(WORD[n])} fair dice are rolled. What is the probability that the ${w} number showing is exactly ${val}?`, CA.frac(good, tot),
                            w === 'largest' ? R`"Largest is exactly ${k}" = "all at most ${k}" minus "all at most ${k - 1}": \(\frac{${k}^{${n}}-${k - 1}^{${n}}}{6^{${n}}}=${fr(good, tot)}\).`
                                : R`"Smallest is exactly ${val}" = "all at least ${val}" minus "all at least ${val + 1}": \(\frac{${k}^{${n}}-${k - 1}^{${n}}}{6^{${n}}}=${fr(good, tot)}\).`,
                            { t: 'extreme', n, w, val });
                    }
                    if (kind === 4) {
                        const N = rng.int(5, 12), ev = rng.pick([
                            { w: 'their sum is even', t: (x, y) => (x + y) % 2 === 0 },
                            { w: 'their product is even', t: (x, y) => (x * y) % 2 === 0 },
                            { w: 'one of them divides the other', t: (x, y) => y % x === 0 || x % y === 0 },
                            { w: 'they differ by at least 3', t: (x, y) => Math.abs(x - y) >= 3 },
                            { w: 'their sum is a multiple of 3', t: (x, y) => (x + y) % 3 === 0 },
                        ]);
                        let good = 0; for (let x = 1; x <= N; x++) for (let y = x + 1; y <= N; y++) if (ev.t(x, y)) good++;
                        return mk(R`Two different whole numbers are chosen at random from 1 to ${N}. What is the probability that ${ev.w}?`, CA.frac(good, C(N, 2)),
                            R`There are \(\binom{${N}}{2}=${C(N, 2)}\) pairs. Listing (or counting by cases) gives ${good} pairs where ${ev.w}. \(P=${fr(good, C(N, 2))}\).`,
                            { t: 'pairs', N, w: ev.w });
                    }
                    if (kind === 5) {
                        const n = rng.int(2, 5); let good = 0;
                        for (let mask = 0; mask < 2 ** n; mask++) { let h = 0; for (let i = 0; i < n; i++) h += (mask >> i) & 1; if (h >= 1 && h <= 6) good++; }
                        return mk(R`${cap(WORD[n])} fair coins are tossed and a fair die is rolled. What is the probability that the number on the die equals the number of heads?`, CA.frac(good, 6 * 2 ** n),
                            R`Whatever the coins show, the die matches with probability \(\frac16\) — unless there are 0 heads, which the die can't match. \(P(\text{at least one head})=${fr(2 ** n - 1, 2 ** n)}\), so \(P=\frac16\cdot${fr(2 ** n - 1, 2 ** n)}=${fr(good, 6 * 2 ** n)}\).`,
                            { t: 'coinDie', n });
                    }
                    const sd = rng.pick([4, 5, 6, 6, 8, 10]), tot = pow(sd, 3);
                    let good = 0;
                    seqs(3, sd).forEach(sq => { const t = sq.slice().sort((x, y) => x - y); if (t[1] === t[0] + 1 && t[2] === t[1] + 1) good++; });
                    return mk(R`Three fair ${sd === 6 ? 'dice' : `${sd}-sided dice (numbered 1 to ${sd})`} are rolled. What is the probability that the three numbers can be arranged to make three consecutive whole numbers (like 2, 3, 4)?`, CA.frac(good, tot),
                        R`There are ${sd - 2} possible runs (1–3 up to ${sd - 2}–${sd}), and each can come up in \(3!=6\) orders: \(${6 * (sd - 2)}\) of the \(${tot}\) outcomes. \(P=${fr(good, tot)}\).`, { t: 'run', s: sd });
                },
            },
            {
                id: 'atleast-target', name: 'How many tries are needed?', level: 3,
                gen(rng) {
                    const ctx = rng.pick([
                        { w: 'a fair coin is tossed', ev: 'heads', a: 1, b: 2 },
                        { w: 'a fair die is rolled', ev: 'a 6', a: 1, b: 6 },
                        { w: 'a fair die is rolled', ev: 'a 5 or a 6', a: 1, b: 3 },
                        { w: 'a spinner with 4 equal sections, one of them red, is spun', ev: 'red', a: 1, b: 4 },
                        { w: 'a spinner with 5 equal sections, two of them red, is spun', ev: 'red', a: 2, b: 5 },
                        { w: 'a card is drawn from a standard deck and put back', ev: 'a heart', a: 1, b: 4 },
                        { w: 'a fair 10-sided die is rolled', ev: 'a 10', a: 1, b: 10 },
                        { w: 'a player takes a penalty kick', ev: 'a goal', a: 3, b: 10 },
                    ]);
                    const T = rng.pick([[1, 2, '1/2'], [3, 4, '3/4'], [9, 10, '0.9'], [19, 20, '0.95'], [99, 100, '0.99'], [2, 3, '2/3']]);
                    const [tn, td] = T, tTex = T[2].includes('/') ? fr(tn, td) : T[2];
                    const { a, b } = ctx;
                    // smallest n with 1 - ((b-a)/b)^n > tn/td   ⇔   (b-a)^n · td < (td - tn) · b^n   (exact, with BigInt)
                    let n = 1;
                    while (!(BigInt(b - a) ** BigInt(n) * BigInt(td) < BigInt(td - tn) * BigInt(b) ** BigInt(n))) n++;
                    const tie = BigInt(b - a) ** BigInt(n - 1) * BigInt(td) === BigInt(td - tn) * BigInt(b) ** BigInt(n - 1);   // exactly equal at n-1: avoid
                    if (n > 25 || n < 2 || tie) return this.gen(rng);
                    const q = (b - a) / b, before = 1 - q ** (n - 1), after = 1 - q ** n;
                    return mk(R`Each time ${ctx.w}, the chance of ${ctx.ev} is \(${fr(a, b)}\). What is the smallest number of tries that makes the probability of getting ${ctx.ev} at least once greater than \(${tTex}\)?`,
                        CA.num(n),
                        R`\(P(\text{at least once in } n)=1-\left(${fr(b - a, b)}\right)^n\). For \(n=${n - 1}\): \(\approx${CA.round(before, 4)}\), not enough; for \(n=${n}\): \(\approx${CA.round(after, 4)}\), which is greater than \(${tTex}\).`,
                        { t: 'target', a, b, tn, td });
                },
            },
            {
                id: 'atleast-two', name: 'At least two', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.int(3, 7), side = rng.pick(['heads', 'tails']);
                        const good = 2 ** n - 1 - n;
                        return mk(R`${cap(WORD[n])} fair coins are tossed. What is the probability of getting at least two ${side}?`, CA.frac(good, 2 ** n),
                            R`Opposite: 0 or 1 ${side}, which is \(1+${n}=${n + 1}\) of the \(${2 ** n}\) outcomes. \(P=1-\frac{${n + 1}}{${2 ** n}}=${fr(good, 2 ** n)}\).`,
                            { t: 'two', s: 2, fav: 1, n });
                    }
                    if (kind === 1) {
                        const n = rng.int(3, 4), f = rng.pick([1, 2, 3]), s = 6;
                        const w = f === 1 ? 'a 6' : f === 2 ? 'a 5 or a 6' : 'an even number';
                        const p0 = pow(s - f, n), p1 = n * f * pow(s - f, n - 1), tot = pow(s, n);
                        return mk(R`A fair die is rolled ${n} times. What is the probability of getting ${w} at least twice?`, CA.frac(tot - p0 - p1, tot),
                            R`Opposite: 0 times (\(${s - f}^{${n}}=${p0}\) outcomes) or exactly once (\(${n}\times${f}\times${s - f}^{${n - 1}}=${p1}\) outcomes) out of \(${tot}\). \(P=1-\frac{${p0 + p1}}{${tot}}=${fr(tot - p0 - p1, tot)}\).`,
                            { t: 'two', s, fav: f, n });
                    }
                    const r = rng.int(2, 6), o = rng.int(3, 8), k = rng.int(3, 4), N = r + o;
                    if (o < k - 1) return this.gen(rng);
                    const p0 = C(o, k), p1 = r * C(o, k - 1), tot = C(N, k);
                    const [c1, c2] = rng.sample(COLORS, 2);
                    return mk(R`A bag has ${r} ${c1} and ${o} ${c2} marbles. ${cap(WORD[k])} marbles are drawn at random without replacement. What is the probability that at least two of them are ${c1}?`, CA.frac(tot - p0 - p1, tot),
                        R`Total: \(\binom{${N}}{${k}}=${tot}\). No ${c1}: \(\binom{${o}}{${k}}=${p0}\). Exactly one: \(${r}\times\binom{${o}}{${k - 1}}=${p1}\). \(P=1-\frac{${p0 + p1}}{${tot}}=${fr(tot - p0 - p1, tot)}\).`,
                        { t: 'twoBag', r, o, k });
                },
            },
        ],

        assignment: [
            ['atleast-repeat', 4], ['atleast-days', 4], ['symmetry-draw', 4], ['complement-count', 3],
            ['atleast-norepl', 4], ['complement-prob', 3], ['birthday', 3], ['before', 3], ['monty', 2], ['order-tricks', 4], ['symmetry-dice', 4],
            ['first-to-win', 3], ['contest-mix', 3], ['atleast-target', 3], ['atleast-two', 3],
        ],
    });
})();
