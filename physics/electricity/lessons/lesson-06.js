/* Electricity · Lesson 6: Parallel Circuits */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const { INK, ACCENT } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const f = x => String(CA.round(x, 6));
    const nice = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
    const sum = a => a.reduce((x, y) => x + y, 0);
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const num = (v, u) => (Number.isInteger(v) || Math.abs(v) >= 1 ? CA.num(v, u) : EL.ans(v, u, 0.01));
    const Ω = R`\ \Omega`, kΩ = R`\text{ k}\Omega`, uV = R`\text{ V}`, uA = R`\text{ A}`;
    const SUB = ['₁', '₂', '₃', '₄', '₅', '₆'];
    const plus = a => a.map(f).join(' + ');
    const words = n => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] || String(n);
    const ord = ['first', 'second', 'third', 'fourth'];
    /** Total of resistors in parallel. */
    const par = Rs => 1 / sum(Rs.map(r => 1 / r));
    const articles = s => s.replace(/\b([Aa]) (?=(?:8\d*|11|18)(?:\.\d+)?(?![\d.]))/g, '$1n ');
    function mk(q, ans, sol, chk, fig) {
        const subs = t => t.replace(/([A-Za-z])([₁-₆])/g, (m, a, d) => `${a}<sub>${'₁₂₃₄₅₆'.indexOf(d) + 1}</sub>`);
        q = subs(articles(q)); sol = subs(articles(sol));
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    function until(rng, make) { for (let i = 0; i < 5000; i++) { const v = make(rng); if (v) return v; } throw new Error('until: no value'); }
    /** SVG text cannot show ₁ ₂ … clearly at small sizes: turn "R₁" into R with a real subscript. */
    const svgSub = svg => svg.replace(/([A-Za-z])([₁-₆])/g, (m, a, d) => `${a}<tspan baseline-shift="sub" font-size="9">${'₁₂₃₄₅₆'.indexOf(d) + 1}</tspan>`);
    const ladder = (spec, opt) => svgSub(EL.ladder(spec, opt));
    const loop = (sides, opt) => svgSub(EL.loop(sides, opt));
    const bat = V => ({ t: 'battery', label: V == null ? '' : `${f(V)} V` });
    const res = label => ({ t: 'resistor', label });
    /** Parallel resistors on a battery; `extra` adds parts per branch (e.g. an ammeter); `main` is a label for an ammeter on the battery rail. */
    function parFig(labels, V, opt = {}) {
        const source = [bat(V)];
        if (opt.main !== undefined) source.push({ t: 'ammeter', label: opt.main });
        const branches = labels.map((l, i) => {
            const b = [{ t: opt.types ? opt.types[i] : 'resistor', label: l }];
            if (opt.amm && opt.amm[i] !== undefined && opt.amm[i] !== null) b.push({ t: 'ammeter', label: opt.amm[i] });
            return b;
        });
        if (opt.voltmeter !== undefined) branches.push([{ t: 'voltmeter', label: opt.voltmeter }]);
        return ladder({ source, branches }, { gap: labels.length >= 3 ? 84 : 92 });
    }

    const RS = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 30, 36, 40, 45, 48, 60, 72, 90, 120];
    /** Resistors and a supply such that every branch current is tidy. */
    function circuit(rng, n, { supplies = [3, 4.5, 6, 9, 12, 18, 24, 36], dp = 2, distinct = true, minI = 0.1 } = {}) {
        return until(rng, r => {
            const Rs = distinct ? r.sample(RS, n) : Array.from({ length: n }, () => r.pick(RS));
            const V = r.pick(supplies), Is = Rs.map(x => V / x);
            if (!Is.every(i => nice(i, dp) && i >= minI && i <= 5)) return null;
            return { Rs, V, Is: Is.map(i => CA.round(i, 6)), I: CA.round(sum(Is), 6) };
        });
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** One junction: current I comes in from the left and splits into two. */
    function junction(I, a, b) {
        const arrow = (x, y, ang) => { const t = ang * Math.PI / 180, s = 7; return F.poly([[x, y], [x - s * Math.cos(t - 0.4), y + s * Math.sin(t - 0.4)], [x - s * Math.cos(t + 0.4), y + s * Math.sin(t + 0.4)]], { fill: ACCENT, stroke: ACCENT }); };
        let s = F.line(20, 70, 120, 70, { width: 2.5 }) + F.line(120, 70, 220, 20, { width: 2.5 }) + F.line(120, 70, 220, 120, { width: 2.5 }) + F.dot(120, 70, { r: 4 });
        s += arrow(75, 70, 0) + arrow(178, 41, 26.6) + arrow(178, 99, -26.6);
        s += F.text(65, 58, I, { size: 13, fill: ACCENT, bold: true }) + F.text(175, 24, a, { size: 13, fill: ACCENT, bold: true }) + F.text(175, 128, b, { size: 13, fill: ACCENT, bold: true });
        return F.svg(240, 140, s, { label: 'junction' });
    }

    const CONCEPTS = [
        { q: 'In a parallel circuit, how does the voltage across each branch compare with the supply voltage?', a: 'Each branch has the full supply voltage.', w: ['The supply voltage is shared between the branches.', 'Each branch gets half the supply voltage.', 'The branch with the biggest resistance gets the most voltage.'] },
        { q: 'In a parallel circuit, the current from the battery is…', a: 'the sum of the branch currents.', w: ['the same as the current in each branch.', 'smaller than the current in any branch.', 'the average of the branch currents.'] },
        { q: 'Three bulbs are connected in parallel. One bulb breaks. What happens to the other two?', a: 'They stay lit, just as bright as before.', w: ['They both go out.', 'They get brighter.', 'They get dimmer.'] },
        { q: 'A 6 Ω resistor and a 12 Ω resistor are in parallel. What can you say about the total resistance?', a: 'It is less than 6 Ω.', w: ['It is 18 Ω.', 'It is between 6 Ω and 12 Ω.', 'It is 9 Ω, the average.'] },
        { q: 'Another resistor is added in parallel to a circuit. What happens to the total resistance?', a: 'It goes down.', w: ['It goes up.', 'It stays the same.', 'It doubles.'] },
        { q: 'Why are the outlets and lights in a house wired in parallel?', a: 'Each one gets the full mains voltage and can be switched on and off by itself.', w: ['So the voltage is shared fairly between all the appliances.', 'So that the current is the same in every appliance.', 'So that one switch turns off everything at once.'] },
        { q: 'In a parallel circuit with two different resistors, which branch carries the bigger current?', a: 'the branch with the smaller resistance', w: ['the branch with the bigger resistance', 'Both carry the same current.', 'the branch nearer to the battery'] },
        { q: 'A current of 5 A flows into a junction. 2 A leaves along one wire. How much leaves along the only other wire?', a: '3 A', w: ['5 A', '7 A', '2 A'] },
        { q: 'What does a junction (a point where wires meet) do to the current?', a: 'The current splits up, and the parts add up to the current coming in.', w: ['It uses up some of the current.', 'It doubles the current.', 'It changes the voltage but not the current.'] },
        { q: 'More identical bulbs are added in parallel to a battery. What happens to the brightness of each bulb?', a: 'It stays the same.', w: ['Each bulb gets dimmer.', 'Each bulb gets brighter.', 'Only the newest bulb is bright.'] },
        { q: 'More identical bulbs are added in parallel to a battery. What happens to the current from the battery?', a: 'It increases.', w: ['It decreases.', 'It stays the same.', 'It drops to zero.'] },
        { q: 'Two identical resistors are in parallel. Their total resistance is…', a: 'half of one resistor.', w: ['double one resistor.', 'the same as one resistor.', 'a quarter of one resistor.'] },
        { q: 'What is a short circuit?', a: 'A path with almost no resistance, so a dangerously large current flows.', w: ['A circuit with very short wires.', 'A circuit with a switch that is open.', 'A circuit that has only one bulb.'] },
        { q: 'Which circuit drains a battery faster: two identical bulbs in parallel, or the same two bulbs in series?', a: 'parallel, because it draws more current', w: ['series, because the bulbs are in a line', 'They drain it at the same rate.', 'series, because it has more resistance'] },
        { q: 'A voltmeter is connected across one branch of a parallel circuit with a 9 V battery. What does it read?', a: '9 V', w: ['Less than 9 V, because the voltage is shared', 'It depends on how many branches there are.', '0 V'] },
        { q: 'In a parallel circuit, which rule gives the total resistance of two resistors?', a: R`\(\frac{1}{R}=\frac{1}{R_1}+\frac{1}{R_2}\)`, w: [R`\(R=R_1+R_2\)`, R`\(R=\frac{R_1+R_2}{2}\)`, R`\(R=\frac{1}{R_1}+\frac{1}{R_2}\)`] },
    ];

    CA.register({
        id: 6,

        tutorial: [
            {
                h: 'Several paths',
                html: R`
                <p>In a <strong>parallel circuit</strong> the current has a choice of paths. The wire from the battery
                   <strong>splits</strong> at a junction into several <strong>branches</strong>, and the branches join up again before
                   going back to the battery. Think of a river that splits around islands and joins again downstream, or a highway that
                   opens into several toll lanes.</p>
                ${F.row(F.cap(parFig(['L₁', 'L₂', 'L₃'], 6, { types: ['bulb', 'bulb', 'bulb'] }), 'three bulbs in parallel'))}
                <p>Each bulb sits on its own branch, connected <em>directly</em> across the battery. The dots mark the
                   <strong>junctions</strong>, where the current splits up or joins together.</p>
                <div class="ca-tip"><strong>Spot it fast.</strong> Start at the battery's + terminal and trace the wire. If you reach a
                   point where you could go two different ways, and each way leads back to the battery, the parts on those ways are in
                   parallel.</div>`,
            },
            {
                h: 'The same voltage on every branch',
                html: R`
                <p>Each branch connects straight to both ends of the battery. A coulomb of charge goes through <em>one</em> branch only, and
                   on the way it gives up <em>all</em> the energy the battery gave it. So every branch gets the full battery voltage.</p>
                ${F.row(F.cap(ladder({ source: [bat(9)], branches: [[res('6 Ω')], [res('18 Ω')], [{ t: 'voltmeter', label: '9 V' }]] }), 'the voltmeter reads 9 V across both resistors'))}
                <div class="ca-key"><strong>Key idea.</strong> Components in parallel always have the <strong>same voltage</strong>
                   across them: \(V = V_1 = V_2 = V_3 = \dots\) — the supply voltage, if nothing else is in the way.</div>
                <p>Back to the hill picture from lesson 5: the battery lifts every coulomb 9 V up a hill. In parallel there are several
                   slides down the other side, side by side. Whichever slide a coulomb takes, it drops the full 9 V.</p>
                <div class="ca-warn"><strong>Common mistake:</strong> sharing the voltage between parallel branches. That is a series idea!
                   In parallel, the voltage is the same; it is the <em>current</em> that is shared.</div>`,
            },
            {
                h: 'Currents add up: the junction rule',
                html: R`
                <p>Charge cannot pile up at a junction or vanish there. So whatever current flows in must flow out — just as the number of
                   cars arriving at a fork each minute equals the number leaving along both roads together.</p>
                ${F.row(F.cap(junction('3 A', '1 A', '2 A'), '3 A in = 1 A + 2 A out'))}
                <div class="ca-formula">\[ I_{\text{total}} = I_1 + I_2 + I_3 + \dots \]</div>
                ${F.row(F.cap(parFig(['12 Ω', '6 Ω'], 12, { main: '3 A', amm: ['A₁ 1 A', 'A₂ 2 A'] }), 'the main ammeter reads the sum of the branch ammeters'))}
                <div class="ca-key"><strong>Key idea.</strong> This is <strong>Kirchhoff's junction rule</strong>: the total current
                   into a junction equals the total current out. The current from the battery is the sum of the branch currents.</div>`,
            },
            {
                h: 'Each branch on its own',
                html: R`
                <p>Because every branch has the full voltage, you can treat each branch as its own little Ohm's-law problem:</p>
                <div class="ca-formula">\[ I_1=\frac{V}{R_1} \qquad I_2=\frac{V}{R_2} \qquad I_3=\frac{V}{R_3} \]</div>
                <p><strong>Example.</strong> A 12 V battery with branches of 4 Ω, 6 Ω and 12 Ω:</p>
                <table>
                    <tr><th>Branch</th><th>Current</th></tr>
                    <tr><td>4 Ω</td><td>\(\frac{12}{4}=3\) A</td></tr>
                    <tr><td>6 Ω</td><td>\(\frac{12}{6}=2\) A</td></tr>
                    <tr><td>12 Ω</td><td>\(\frac{12}{12}=1\) A</td></tr>
                    <tr><td><strong>Total</strong></td><td>\(3+2+1=6\) A</td></tr>
                </table>
                <p>Notice: the <strong>smallest resistance carries the biggest current</strong> — most of the traffic takes the easiest
                   road. Double the resistance, half the current.</p>
                <div class="ca-tip">Working backwards: if you know a branch current and the voltage, the branch resistance is
                   \(R=\frac{V}{I}\). If you only know the total current, first subtract the currents in the branches you know.</div>`,
            },
            {
                h: 'Total resistance goes DOWN',
                html: R`
                <p>Here is the surprise of parallel circuits: <strong>adding a resistor in parallel makes the total resistance smaller</strong>.
                   Opening a second checkout lane does not slow the shop down — it lets more customers through each minute. Every new branch
                   is an extra path, so more current flows for the same voltage, which means less total resistance.</p>
                <p>From the example above: 12 V drives 6 A in total, so the whole circuit acts like one resistor of
                   \(\frac{12}{6}=2\ \Omega\) — smaller than even the smallest branch (4 Ω).</p>
                <div class="ca-formula">\[ \frac{1}{R_{\text{total}}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \dots \]</div>
                <p><strong>Why?</strong> \(I = I_1 + I_2 + I_3\) and every branch has voltage \(V\), so
                   \(\frac{V}{R}=\frac{V}{R_1}+\frac{V}{R_2}+\frac{V}{R_3}\). Divide by \(V\). Check: \(\frac14+\frac16+\frac1{12}=\frac{3+2+1}{12}=\frac12\), so \(R=2\ \Omega\). ✓</p>
                <table>
                    <tr><th>Shortcut</th><th>Formula</th><th>Example</th></tr>
                    <tr><td>two resistors: "product over sum"</td><td>\(R=\frac{R_1R_2}{R_1+R_2}\)</td><td>\(\frac{6\times3}{6+3}=\frac{18}{9}=2\ \Omega\)</td></tr>
                    <tr><td>\(n\) identical resistors</td><td>\(R=\frac{R_1}{n}\)</td><td>four 20 Ω in parallel: 5 Ω</td></tr>
                </table>
                <div class="ca-warn"><strong>Don't forget to flip!</strong> \(\frac1R=\frac12\) means \(R=2\ \Omega\), not
                   \(\frac12\ \Omega\). And the product-over-sum shortcut works for <em>two</em> resistors at a time only.</div>
                <div class="ca-key"><strong>Sense check.</strong> The total resistance in parallel is always <strong>less than the
                   smallest</strong> branch. If your answer is bigger, something has gone wrong.</div>`,
            },
            {
                h: 'Bulbs in parallel',
                html: R`
                <p>Put two identical bulbs in parallel on a battery: each one has the full battery voltage, so each glows <strong>just as
                   brightly as a single bulb alone</strong>. Compare that with series, where two bulbs share the voltage and both glow
                   dimly.</p>
                ${F.row(F.cap(loop({ top: [{ t: 'bulb', label: 'L₁' }, { t: 'bulb', label: 'L₂' }], bottom: [bat(6)] }), 'series: 3 V each, dim'), F.cap(parFig(['L₁', 'L₂'], 6, { types: ['bulb', 'bulb'] }), 'parallel: 6 V each, bright'))}
                <table>
                    <tr><th></th><th>Series</th><th>Parallel</th></tr>
                    <tr><td>Current</td><td>same everywhere</td><td>splits: \(I=I_1+I_2+\dots\)</td></tr>
                    <tr><td>Voltage</td><td>shared: \(V=V_1+V_2+\dots\)</td><td>same on every branch</td></tr>
                    <tr><td>Total resistance</td><td>\(R_1+R_2+\dots\) (bigger)</td><td>\(\frac1R=\frac1{R_1}+\frac1{R_2}+\dots\) (smaller)</td></tr>
                    <tr><td>One bulb breaks</td><td>all go out</td><td>the others stay lit</td></tr>
                    <tr><td>Adding bulbs</td><td>all get dimmer</td><td>brightness unchanged</td></tr>
                    <tr><td>Battery life</td><td>longer (small current)</td><td>shorter (big current)</td></tr>
                </table>
                <div class="ca-tip">There is no free lunch: two bright bulbs in parallel draw twice the current of one, so the battery runs
                   flat twice as fast.</div>`,
            },
            {
                h: 'Home wiring is parallel',
                html: R`
                <p>Every outlet and light in a house is connected in <strong>parallel</strong> to the mains supply (120 V in the US,
                   230 V in most other countries). That is exactly what we want:</p>
                ${F.row(ladder({ source: [{ t: 'ac', label: '120 V' }, { t: 'fuse', label: 'breaker' }], branches: [[{ t: 'bulb', label: 'lamp' }, { t: 'closed' }], [{ t: 'resistor', label: 'toaster' }, { t: 'switch' }], [{ t: 'motor', label: 'fan' }, { t: 'closed' }]] }, { gap: 88 }))}
                <ul>
                    <li>Every appliance gets the <strong>full 120 V</strong> it was designed for.</li>
                    <li>Each one has its <strong>own switch</strong> and works whether the others are on or off.</li>
                    <li>If one appliance breaks, the rest keep working.</li>
                </ul>
                <p>But the currents <strong>add up</strong> in the wire from the breaker. A toaster (7.5 A), a microwave (10 A) and a
                   kettle (12.5 A) on one kitchen circuit draw \(7.5+10+12.5=30\) A — far more than a 20 A circuit breaker allows. The
                   breaker trips and cuts the power before the wires in the walls overheat. (Lesson 9 is all about mains safety.)</p>
                <div class="ca-warn"><strong>Overloading.</strong> Plugging many appliances into one outlet with adapters and power strips
                   puts many branches in parallel: the total current can get dangerously large even though each appliance is fine on its own.</div>`,
            },
            {
                h: 'Solving parallel circuits, and short circuits',
                html: R`
                <p><strong>The plan.</strong></p>
                <ol>
                    <li>Every branch has the supply voltage \(V\).</li>
                    <li>Branch currents: \(I_1=\frac{V}{R_1}\), \(I_2=\frac{V}{R_2}\), …</li>
                    <li>Total current: add them. Total resistance: \(R=\frac{V}{I_{\text{total}}}\), or use the reciprocal rule —
                        and check both ways agree.</li>
                </ol>
                <p><strong>Finding a missing resistor.</strong> 9 V battery, total current 2.5 A, one branch is 6 Ω. That branch carries
                   \(\frac96=1.5\) A, so the other carries \(2.5-1.5=1\) A and its resistance is \(\frac91=9\ \Omega\).</p>
                <p><strong>Short circuits.</strong> A plain wire has almost zero resistance. Put one across a battery as a "branch" and
                   \(I=\frac{V}{R}\) becomes enormous: the wire gets hot, the battery is ruined, and with mains it can start a fire. Nearly
                   all the current takes the easy path, so the other branches get almost nothing.</p>
                <div class="ca-warn">Never connect a wire straight across the terminals of a battery or an outlet. Fuses and breakers exist
                   to cut off the huge current of a short circuit.</div>
                <div class="ca-tip">Real circuits mix the two kinds: some parts in series, some in parallel. Lesson 8 shows how to break
                   such circuits into simple pieces using exactly the rules of lessons 5 and 6.</div>`,
            },
        ],

        summary: [
            { topic: 'Several paths', points: [
                'The current splits at junctions into branches.',
                'Each branch works on its own; one break leaves the others on.',
            ] },
            { topic: 'Voltage & current', points: [
                'Every branch has the same (supply) voltage.',
                R`Currents add: \(I=I_1+I_2+\dots\) (junction rule).`,
                R`Branch current \(I_1=\frac{V}{R_1}\): smaller R, bigger current.`,
            ] },
            { topic: 'Resistance', points: [
                R`\(\frac1R=\frac1{R_1}+\frac1{R_2}+\dots\); two: \(\frac{R_1R_2}{R_1+R_2}\); n identical: \(\frac{R}{n}\).`,
                'Total is less than the smallest branch. Adding a branch lowers it.',
            ] },
            { topic: 'In real life', points: [
                'Bulbs in parallel stay bright but drain the battery faster.',
                'Homes are wired in parallel; currents add up, breakers stop overloads.',
                'A short circuit is a near-zero-resistance path: huge current.',
            ] },
        ],

        examples: [
            {
                title: 'Branch currents and total current',
                q: R`A 6 Ω resistor and a 3 Ω resistor are connected in parallel to a 12 V battery. Find the current in each branch and the total current.`,
                fig: parFig(['6 Ω', '3 Ω'], 12, { main: '?' }),
                steps: [
                    R`Each branch has the full 12 V.`,
                    R`\(I_1=\frac{12}{6}=2\text{ A}\) and \(I_2=\frac{12}{3}=4\text{ A}\).`,
                    R`Total: \(I=2+4=6\text{ A}\).`,
                ],
                answer: '2 A, 4 A; total 6 A',
            },
            {
                title: 'Product over sum',
                q: R`Find the total resistance of the 6 Ω and 3 Ω resistors in Example 1. Check it with the total current.`,
                steps: [
                    R`\(R=\frac{R_1R_2}{R_1+R_2}=\frac{6\times3}{6+3}=\frac{18}{9}=2\ \Omega\).`,
                    R`Check: \(\frac{V}{R}=\frac{12}{2}=6\text{ A}\), the total current we found. ✓`,
                    R`2 Ω is less than the smallest branch (3 Ω), as it must be.`,
                ],
                answer: '2 Ω',
            },
            {
                title: 'Three resistors in parallel',
                q: R`Find the total resistance of 4 Ω, 6 Ω and 12 Ω in parallel.`,
                steps: [
                    R`\(\frac1R=\frac14+\frac16+\frac1{12}\). Use the common denominator 12: \(\frac{3}{12}+\frac{2}{12}+\frac{1}{12}=\frac{6}{12}=\frac12\).`,
                    R`Flip it: \(R=2\ \Omega\).`,
                ],
                answer: '2 Ω',
            },
            {
                title: 'The junction rule',
                q: R`In the circuit, the main ammeter A reads 1.5 A. Ammeters A₁ and A₂ read 0.4 A and 0.6 A. What does A₃ read?`,
                fig: parFig(['L₁', 'L₂', 'L₃'], null, { types: ['bulb', 'bulb', 'bulb'], main: 'A', amm: ['A₁', 'A₂', 'A₃'] }),
                steps: [
                    R`The branch currents add up to the main current: \(0.4+0.6+I_3=1.5\).`,
                    R`\(I_3=1.5-1.0=0.5\text{ A}\).`,
                ],
                answer: '0.5 A',
            },
            {
                title: 'A missing branch resistor',
                q: R`A 9 V battery supplies a total current of 2.5 A to two resistors in parallel. One is 6 Ω. Find the other.`,
                fig: parFig(['6 Ω', 'R = ?'], 9, { main: '2.5 A' }),
                steps: [
                    R`The 6 Ω branch has 9 V across it: \(I_1=\frac96=1.5\text{ A}\).`,
                    R`The other branch carries \(2.5-1.5=1\text{ A}\).`,
                    R`\(R=\frac{9}{1}=9\ \Omega\).`,
                ],
                answer: '9 Ω',
            },
            {
                title: 'Reaching a target resistance',
                q: R`You have a 12 Ω resistor but need 4 Ω. What resistor should you connect in parallel with it?`,
                steps: [
                    R`\(\frac14=\frac1{12}+\frac1R\), so \(\frac1R=\frac14-\frac1{12}=\frac{3}{12}-\frac{1}{12}=\frac{2}{12}=\frac16\).`,
                    R`\(R=6\ \Omega\). Check: \(\frac{12\times6}{12+6}=\frac{72}{18}=4\ \Omega\). ✓`,
                ],
                answer: '6 Ω',
            },
        ],

        practice: [
            // ── Level 1 ──
            {
                id: 'par-voltage-same', name: 'The same voltage on every branch', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const n = kind === 0 ? rng.int(2, 3) : 2, V = rng.pick([1.5, 3, 4.5, 6, 9, 12, 24]), Rs = rng.sample(RS, n);
                    const lab = Rs.map(r => `${f(r)} Ω`), j = rng.int(0, n - 1);
                    if (kind === 0) return mk(R`Resistors of ${lab.slice(0, -1).join(', ')} and ${lab[n - 1]} are connected in parallel to a ${f(V)} V battery. What is the voltage across the ${lab[j]} resistor?`,
                        num(V, 'V'), R`In parallel every branch has the full supply voltage: ${f(V)} V. (The resistance does not matter.)`, { V, ask: 'V' }, parFig(lab, V));
                    if (kind === 1) return mk(R`The voltmeter in this parallel circuit reads ${f(V)} V. What is the voltage of the battery?`, num(V, 'V'),
                        R`The voltmeter is connected across the branches, which are connected straight across the battery: ${f(V)} V.`, { V, ask: 'V' }, parFig(lab, null, { voltmeter: `${f(V)} V` }));
                    return mk(R`What does the voltmeter read in the parallel circuit shown?`, num(V, 'V'),
                        R`The voltmeter is in parallel with the battery and with every branch, so it reads the supply voltage: ${f(V)} V.`, { V, ask: 'V' }, parFig(lab, V, { voltmeter: '?' }));
                },
            },
            {
                id: 'junction-rule', name: 'Currents add up at junctions', level: 1,
                gen(rng) {
                    const n = rng.int(2, 3), mA = rng.bool(0.25);
                    const Is = Array.from({ length: n }, () => (mA ? rng.int(2, 30) * 10 : rng.int(1, 30) / 20));
                    const u = mA ? 'mA' : 'A', T = CA.round(sum(Is), 6);
                    const types = Array.from({ length: n }, () => rng.pick(['bulb', 'resistor']));
                    const names = types.map((t, i) => `${t === 'bulb' ? 'L' : 'R'}${SUB[i]}`);
                    const askTotal = rng.bool(0.35), j = rng.int(0, n - 1);
                    if (askTotal) return mk(R`In this parallel circuit, ${Is.map((x, i) => `A${SUB[i]} reads ${f(x)} ${u}`).join(n === 2 ? ' and ' : ', ').replace(/, (A[^,]*)$/, ' and $1')}. What does the main ammeter A read?`,
                        num(T, u), R`The branch currents add up: \(${plus(Is)}=${f(T)}\) ${u}.`, { Is, ask: 'T' },
                        parFig(names, null, { types, main: 'A', amm: Is.map((x, i) => `A${SUB[i]}`) }));
                    const known = Is.filter((_, i) => i !== j);
                    const others = Is.map((x, i) => [x, i]).filter(([, i]) => i !== j).map(([x, i]) => `A${SUB[i]} reads ${f(x)} ${u}`);
                    return mk(R`In this parallel circuit, the main ammeter A reads ${f(T)} ${u} and ${others.join(' and ')}. What does ammeter A${SUB[j]} read?`,
                        num(Is[j], u), R`Junction rule: \(${f(T)}-${known.length > 1 ? `(${plus(known)})` : f(known[0])}=${f(Is[j])}\) ${u}.`, { T, known, ask: 'miss' },
                        parFig(names, null, { types, main: 'A', amm: Is.map((x, i) => `A${SUB[i]}`) }));
                },
            },
            {
                id: 'par-identical', name: 'Identical resistors in parallel', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const { n, R0 } = until(rng, r => { const n = r.int(2, 6), R0 = r.pick([2, 3, 4, 6, 8, 10, 12, 15, 20, 24, 30, 40, 60, 100, 120]); return nice(R0 / n, 2) ? { n, R0 } : null; });
                    const Rt = CA.round(R0 / n, 6);
                    if (kind === 0) return mk(R`${cap(words(n))} identical ${f(R0)} Ω resistors are connected in parallel. What is their total resistance?`, num(Rt, 'Ω'),
                        R`\(n\) identical resistors in parallel: \(\frac{R}{n}=\frac{${f(R0)}}{${n}}=${f(Rt)}${Ω}\).`, { n, R0, ask: 'Rt' }, n <= 4 ? parFig(Array(n).fill(`${f(R0)} Ω`), null) : undefined);
                    if (kind === 1) return mk(R`How many identical ${f(R0)} Ω resistors must be connected in parallel to give a total resistance of ${f(Rt)} Ω?`, CA.num(n),
                        R`\(\frac{${f(R0)}}{n}=${f(Rt)}\), so \(n=${f(R0)}\div${f(Rt)}=${n}\).`, { n, R0, Rt, ask: 'n' });
                    return mk(R`${cap(words(n))} identical resistors in parallel have a total resistance of ${f(Rt)} Ω. What is the resistance of each one?`, num(R0, 'Ω'),
                        R`\(\frac{R}{${n}}=${f(Rt)}\), so \(R=${n}\times${f(Rt)}=${f(R0)}${Ω}\).`, { n, Rt, ask: 'R0' });
                },
            },
            {
                id: 'par-concepts', name: 'Parallel circuit ideas', level: 1,
                gen(rng) { const k = rng.pick(CONCEPTS); return mk(k.q, CA.mc(rng, k.a, k.w), k.a, { mc: true }); },
            },
            // ── Level 2 ──
            {
                id: 'par-branch-current', name: 'Current in one branch', level: 2,
                gen(rng) {
                    const n = rng.int(2, 3), c = circuit(rng, n), j = rng.int(0, n - 1);
                    const lab = c.Rs.map(r => `${f(r)} Ω`);
                    const amm = Array(n).fill(null); amm[j] = '?';
                    return mk(R`Resistors of ${lab.slice(0, -1).join(', ')} and ${lab[n - 1]} are in parallel with a ${f(c.V)} V battery. What current flows through the ${lab[j]} resistor?`,
                        num(c.Is[j], 'A'), R`That branch has the full ${f(c.V)} V: \(I=\frac{${f(c.V)}}{${f(c.Rs[j])}}=${f(c.Is[j])}${uA}\).`, { V: c.V, Rs: c.Rs, j, ask: 'Ij' },
                        parFig(lab, c.V, { amm }));
                },
            },
            {
                id: 'par-total-current', name: 'Total current from the battery', level: 2,
                gen(rng) {
                    const n = rng.int(2, 3), c = circuit(rng, n);
                    const lab = c.Rs.map(r => `${f(r)} Ω`);
                    return mk(rng.bool() ? R`Resistors of ${lab.slice(0, -1).join(', ')} and ${lab[n - 1]} are connected in parallel to a ${f(c.V)} V battery. What is the total current from the battery?`
                        : R`What does the ammeter next to the battery read in the parallel circuit shown?`,
                        num(c.I, 'A'), R`Branch currents: ${c.Rs.map((r, i) => R`\(\frac{${f(c.V)}}{${f(r)}}=${f(c.Is[i])}\)`).join(', ')} A. Total: \(${plus(c.Is)}=${f(c.I)}${uA}\).`,
                        { V: c.V, Rs: c.Rs, ask: 'I' }, parFig(lab, c.V, { main: '?' }));
                },
            },
            {
                id: 'par-two-r', name: 'Two resistors: product over sum', level: 2,
                gen(rng) {
                    const k = rng.bool(0.3), u = k ? 'kΩ' : 'Ω';
                    const { a, b, Rt } = until(rng, r => {
                        const [a, b] = r.sample([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 18, 20, 24, 28, 30, 36, 40, 45, 60, 72, 90], 2);
                        const Rt = a * b / (a + b);
                        return nice(Rt, 1) ? { a, b, Rt: CA.round(Rt, 6) } : null;
                    });
                    return mk(R`A ${f(a)} ${u} resistor and a ${f(b)} ${u} resistor are connected in parallel. What is their total resistance${k ? ', in kΩ' : ''}?`, num(Rt, u),
                        R`\(R=\frac{R_1R_2}{R_1+R_2}=\frac{${f(a)}\times${f(b)}}{${f(a)}+${f(b)}}=\frac{${f(a * b)}}{${f(a + b)}}=${f(Rt)}${k ? kΩ : Ω}\) — less than ${f(Math.min(a, b))} ${u}, as it should be.`,
                        { Rs: [a, b], ask: 'Rt' }, parFig([`${f(a)} ${u}`, `${f(b)} ${u}`], null));
                },
            },
            {
                id: 'par-three-r', name: 'Three resistors: the reciprocal rule', level: 2,
                gen(rng) {
                    const { Rs, Rt } = until(rng, r => {
                        const Rs = r.sample([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 60], 3).sort((x, y) => x - y);
                        const Rt = par(Rs);
                        return nice(Rt, 1) ? { Rs, Rt: CA.round(Rt, 6) } : null;
                    });
                    const L = Rs.reduce((x, y) => CA.lcm(x, y));
                    const parts = Rs.map(r => L / r);
                    return mk(R`Find the total resistance of ${f(Rs[0])} Ω, ${f(Rs[1])} Ω and ${f(Rs[2])} Ω connected in parallel.`, num(Rt, 'Ω'),
                        R`\(\frac1R=\frac1{${Rs[0]}}+\frac1{${Rs[1]}}+\frac1{${Rs[2]}}=\frac{${parts.join('+')}}{${L}}=${CA.tex.frac(sum(parts), L)}\), so \(R=${CA.tex.frac(L, sum(parts))}=${f(Rt)}${Ω}\).`,
                        { Rs, ask: 'Rt' }, parFig(Rs.map(r => `${f(r)} Ω`), null));
                },
            },
            {
                id: 'par-missing-r', name: 'Find a missing branch resistor', level: 2,
                gen(rng) {
                    const n = rng.int(2, 3), c = circuit(rng, n, { dp: 2 }), j = rng.int(0, n - 1);
                    const lab = c.Rs.map((r, i) => (i === j ? 'R = ?' : `${f(r)} Ω`));
                    const others = c.Rs.filter((_, i) => i !== j), oI = c.Is.filter((_, i) => i !== j);
                    const kind = rng.int(0, 1);
                    if (kind === 0) return mk(R`In the parallel circuit shown, the battery is ${f(c.V)} V and the main ammeter reads ${f(c.I)} A. Find \(R\).`, num(c.Rs[j], 'Ω'),
                        R`Known branch${others.length > 1 ? 'es' : ''}: ${others.map((r, i) => R`\(\frac{${f(c.V)}}{${f(r)}}=${f(oI[i])}\)`).join(', ')} A. So \(R\) carries \(${f(c.I)}-${oI.length > 1 ? `(${plus(oI)})` : f(oI[0])}=${f(c.Is[j])}${uA}\) and \(R=\frac{${f(c.V)}}{${f(c.Is[j])}}=${f(c.Rs[j])}${Ω}\).`,
                        { V: c.V, I: c.I, others, ask: 'Rmiss' }, parFig(lab, c.V, { main: `${f(c.I)} A` }));
                    const amm = Array(n).fill(null); amm[j] = `${f(c.Is[j])} A`;
                    return mk(R`In the parallel circuit shown, the battery is ${f(c.V)} V and the ammeter in the branch with \(R\) reads ${f(c.Is[j])} A. Find \(R\).`, num(c.Rs[j], 'Ω'),
                        R`That branch has the full ${f(c.V)} V: \(R=\frac{${f(c.V)}}{${f(c.Is[j])}}=${f(c.Rs[j])}${Ω}\).`, { V: c.V, I: c.Is[j], others: [], ask: 'Rbranch' }, parFig(lab, c.V, { amm }));
                },
            },
            {
                id: 'par-bulbs', name: 'Bulbs in parallel', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.int(2, 6), I1 = rng.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75]), V = rng.pick([3, 4.5, 6, 9, 12]);
                        const T = CA.round(n * I1, 6);
                        return mk(R`${cap(words(n))} identical bulbs are connected in parallel to a ${f(V)} V battery. Each bulb draws ${f(I1)} A. What current does the battery supply?`, num(T, 'A'),
                            R`Each branch draws ${f(I1)} A, and the currents add: \(${n}\times${f(I1)}=${f(T)}${uA}\).`, { n, I1, ask: 'T' },
                            n <= 4 ? parFig(Array.from({ length: n }, (_, i) => `L${SUB[i]}`), V, { types: Array(n).fill('bulb') }) : undefined);
                    }
                    if (kind === 1) {
                        const { n, Rb, V } = until(rng, r => { const n = r.int(2, 4), Rb = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), V = r.pick([3, 4.5, 6, 9, 12]); return nice(V / Rb, 3) && V / Rb >= 0.1 ? { n, Rb, V } : null; });
                        const k = rng.int(1, n - 1), I = CA.round((n - k) * V / Rb, 6);
                        return mk(R`${cap(words(n))} identical ${f(Rb)} Ω bulbs are in parallel with a ${f(V)} V battery. ${cap(words(k))} of them ${k === 1 ? 'is' : 'are'} unscrewed. What current does the battery supply now?`, num(I, 'A'),
                            R`The remaining bulbs each still have ${f(V)} V and draw \(\frac{${f(V)}}{${f(Rb)}}=${f(V / Rb)}${uA}\). Total: \(${n - k}\times${f(V / Rb)}=${f(I)}${uA}\).`, { n: n - k, I1: V / Rb, ask: 'T' });
                    }
                    const T = rng.pick([
                        { q: 'Two identical bulbs are in parallel with a battery. One bulb is unscrewed. What happens to the other bulb?', a: 'It stays exactly as bright.', w: ['It goes out.', 'It gets brighter.', 'It gets dimmer.'] },
                        { q: 'Two identical bulbs are in parallel with a battery. One bulb is unscrewed. What happens to the current from the battery?', a: 'It halves.', w: ['It doubles.', 'It stays the same.', 'It drops to zero.'] },
                        { q: 'A bulb is connected to a battery. A second identical bulb is connected in parallel with it. How bright is the first bulb now?', a: 'just as bright as before', w: ['half as bright as before', 'brighter than before', 'It goes out.'] },
                        { q: 'A switch is placed in one branch of a parallel circuit with three bulbs, one bulb per branch. The switch is opened. What happens?', a: 'Only the bulb in that branch goes out.', w: ['All three bulbs go out.', 'The other two bulbs get dimmer.', 'Nothing happens to any bulb.'] },
                        { q: 'A switch is placed in the main wire next to the battery of a parallel circuit with three bulbs. The switch is opened. What happens?', a: 'All three bulbs go out.', w: ['Only one bulb goes out.', 'The bulbs get dimmer.', 'Nothing changes.'] },
                    ]);
                    return mk(T.q, CA.mc(rng, T.a, T.w), T.a, { mc: true });
                },
            },
            {
                id: 'home-wiring', name: 'Home circuits and breakers', level: 2,
                gen(rng) {
                    const APP = [['a toaster', 7.5], ['a microwave', 10], ['a kettle', 12.5], ['a lamp', 0.5], ['a TV', 1.5], ['a laptop charger', 0.75], ['a hair dryer', 12], ['a vacuum cleaner', 6], ['a fridge', 3], ['a blender', 4], ['a coffee maker', 8], ['a game console', 1.25], ['a space heater', 12.5], ['an air fryer', 11]];
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.int(2, 4), apps = rng.sample(APP, n), T = CA.round(sum(apps.map(a => a[1])), 6);
                        return mk(R`${cap(apps.slice(0, -1).map(a => `${a[0]} (${f(a[1])} A)`).join(', '))} and ${apps[n - 1][0]} (${f(apps[n - 1][1])} A) are all switched on, plugged into the same 120 V household circuit. What is the total current in the circuit's main wire?`,
                            num(T, 'A'), R`Household outlets are in parallel, so the currents add: \(${plus(apps.map(a => a[1]))}=${f(T)}${uA}\).`, { Is: apps.map(a => a[1]), ask: 'T' });
                    }
                    if (kind === 1) {
                        const brk = rng.pick([15, 20]);
                        const { apps, T } = until(rng, r => { const apps = r.sample(APP, r.int(2, 3)), T = CA.round(sum(apps.map(a => a[1])), 6); return T !== brk ? { apps, T } : null; });
                        const trips = T > brk;
                        return mk(R`A ${brk} A circuit breaker protects a kitchen circuit. ${cap(apps.map(a => `${a[0]} (${f(a[1])} A)`).join(apps.length === 2 ? ' and ' : ', ').replace(/, ([^,]*)$/, ' and $1'))} are switched on at the same time. What happens?`,
                            CA.mc(rng, trips ? `The breaker trips: ${f(T)} A is more than ${brk} A.` : `Nothing: ${f(T)} A is within the ${brk} A limit.`,
                                [trips ? `Nothing: each appliance draws less than ${brk} A.` : `The breaker trips: there is more than one appliance on.`, trips ? `Nothing: the voltage is shared, so the current stays small.` : `The breaker trips: ${f(T)} A is more than ${brk} A.`, 'The appliances all run at half power.']),
                            R`In parallel the currents add: \(${plus(apps.map(a => a[1]))}=${f(T)}\) A, which is ${trips ? 'more' : 'less'} than ${brk} A.`, { mc: true });
                    }
                    const brk = rng.pick([15, 20]), [nm, Ia] = rng.pick(APP.filter(a => a[1] >= 1 && a[1] < brk - 2)), lamp = rng.pick([0.5, 0.75, 1, 1.25]);
                    const k = Math.floor((brk - Ia) / lamp + 1e-9);
                    return mk(R`A ${brk} A breaker protects a circuit. ${cap(nm)} drawing ${f(Ia)} A is already on. What is the greatest number of ${f(lamp)} A lamps that can also be switched on without the total going over ${brk} A?`,
                        CA.num(k), R`Current left: \(${brk}-${f(Ia)}=${f(brk - Ia)}\) A. \(${f(brk - Ia)}\div${f(lamp)}=${f((brk - Ia) / lamp)}\), so at most ${k} lamps.`, { brk, Ia, lamp, ask: 'k' });
                },
            },
            // ── Level 3 ──
            {
                id: 'par-target', name: 'Add a resistor to hit a target', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const { R1, Rt, R2 } = until(rng, r => {
                        const R1 = r.pick([6, 8, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 90, 120]), Rt = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
                        if (Rt >= R1) return null;
                        const R2 = R1 * Rt / (R1 - Rt);
                        return nice(R2, 1) && R2 <= 500 ? { R1, Rt, R2: CA.round(R2, 6) } : null;
                    });
                    if (kind === 0) return mk(R`You have a ${f(R1)} Ω resistor, but your circuit needs ${f(Rt)} Ω. What resistance must you connect in parallel with it?`, num(R2, 'Ω'),
                        R`\(\frac1{R}=\frac1{${f(Rt)}}-\frac1{${f(R1)}}\), so \(R=\frac{${f(R1)}\times${f(Rt)}}{${f(R1)}-${f(Rt)}}=${f(R2)}${Ω}\). Check: \(\frac{${f(R1)}\times${f(R2)}}{${f(R1)}+${f(R2)}}=${f(Rt)}\). ✓`, { R1, Rt, ask: 'R2' },
                        parFig([`${f(R1)} Ω`, 'R = ?'], null));
                    if (kind === 1) {
                        const V = rng.pick([6, 12, 24, 36, 60, 120].filter(v => nice(v / Rt, 2) && nice(v / R1, 2)));
                        if (!V) return this.gen(rng);
                        const It = V / Rt;
                        return mk(R`A ${f(R1)} Ω heater element is connected to a ${f(V)} V supply. A second element is connected in parallel so that the total current becomes ${f(It)} A. What is the resistance of the second element?`, num(R2, 'Ω'),
                            R`The first element draws \(\frac{${f(V)}}{${f(R1)}}=${f(V / R1)}\) A, so the second draws \(${f(It)}-${f(V / R1)}=${f(It - V / R1)}\) A. \(R=\frac{${f(V)}}{${f(It - V / R1)}}=${f(R2)}${Ω}\).`,
                            { V, R1, It, ask: 'R2I' }, parFig([`${f(R1)} Ω`, 'R = ?'], V, { main: `${f(It)} A` }));
                    }
                    // two already in parallel, add a third
                    const { A, B, T3, C } = until(rng, r => {
                        const [A, B] = r.sample([6, 10, 12, 15, 20, 30, 60], 2), P = A * B / (A + B), T3 = r.pick([2, 3, 4, 5, 6]);
                        if (T3 >= P) return null;
                        const C = 1 / (1 / T3 - 1 / P);
                        return nice(C, 1) && C <= 200 ? { A, B, T3, C: CA.round(C, 6) } : null;
                    });
                    return mk(R`Resistors of ${f(A)} Ω and ${f(B)} Ω are in parallel. What third resistor must be added in parallel to make the total resistance ${f(T3)} Ω?`, num(C, 'Ω'),
                        R`\(\frac1R=\frac1{${f(T3)}}-\frac1{${f(A)}}-\frac1{${f(B)}}=\frac{1}{${f(C)}}\), so \(R=${f(C)}${Ω}\).`, { Rs: [A, B], Rt: T3, ask: 'R3' }, parFig([`${f(A)} Ω`, `${f(B)} Ω`, 'R = ?'], null));
                },
            },
            {
                id: 'series-vs-parallel', name: 'Series or parallel?', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const { n, Rb, V } = until(rng, r => { const n = r.int(2, 4), Rb = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30]), V = r.pick([3, 6, 9, 12, 24]); return nice(V / (n * Rb), 3) && nice(V / Rb, 2) && V / (n * Rb) >= 0.05 ? { n, Rb, V } : null; });
                    const Is = V / (n * Rb), Ip = n * V / Rb;
                    if (kind === 0) return mk(R`${cap(words(n))} identical ${f(Rb)} Ω bulbs are connected to a ${f(V)} V battery, first all in series and then all in parallel. How many times bigger is the current from the battery in parallel than in series?`,
                        CA.num(n * n), R`Series: \(I=\frac{${f(V)}}{${f(n * Rb)}}=${f(Is)}\) A. Parallel: \(R=\frac{${f(Rb)}}{${n}}\), \(I=${f(Ip)}\) A. Ratio \(\frac{${f(Ip)}}{${f(Is)}}=${n * n}=${n}^2\).`, { n, ask: 'n2' });
                    if (kind === 1) {
                        const ser = rng.bool();
                        return mk(R`${cap(words(n))} identical ${f(Rb)} Ω bulbs are connected ${ser ? 'in series' : 'in parallel'} to a ${f(V)} V battery. What current flows through each bulb?`,
                            num(CA.round(ser ? Is : V / Rb, 6), 'A'), ser ? R`Series: \(R=${n}\times${f(Rb)}=${f(n * Rb)}${Ω}\), and the same current \(\frac{${f(V)}}{${f(n * Rb)}}=${f(Is)}${uA}\) flows through each.`
                                : R`Parallel: each bulb has the full ${f(V)} V, so \(I=\frac{${f(V)}}{${f(Rb)}}=${f(V / Rb)}${uA}\).`,
                            { n, Rb, V, ser, ask: 'each' }, ser ? loop({ top: Array.from({ length: n }, () => ({ t: 'bulb', label: `${f(Rb)} Ω` })).slice(0, 3), right: n > 3 ? [{ t: 'bulb', label: `${f(Rb)} Ω` }] : [], bottom: [bat(V)] })
                                : n <= 3 ? parFig(Array(n).fill(`${f(Rb)} Ω`), V, { types: Array(n).fill('bulb') }) : undefined);
                    }
                    if (kind === 2) {
                        return mk(R`Two identical bulbs can be connected to the same battery either in series or in parallel. In which arrangement does each bulb glow more brightly, and why?`,
                            CA.mc(rng, 'Parallel: each bulb gets the full battery voltage.', ['Series: the current goes through both bulbs, so it is used twice.', 'Series: the bulbs share a bigger voltage.', 'They are equally bright in both arrangements.']),
                            R`In series each bulb gets only half the voltage (and the current is halved); in parallel each gets the full voltage, so it is as bright as one bulb alone.`, { mc: true });
                    }
                    // compare total resistances
                    const Rser = n * Rb, Rpar = CA.round(Rb / n, 6);
                    return mk(R`${cap(words(n))} identical ${f(Rb)} Ω resistors are connected first in series and then in parallel. What is the total resistance in series divided by the total resistance in parallel?`,
                        CA.num(n * n), R`Series: \(${n}\times${f(Rb)}=${f(Rser)}${Ω}\). Parallel: \(\frac{${f(Rb)}}{${n}}=${f(Rpar)}${Ω}\). \(\frac{${f(Rser)}}{${f(Rpar)}}=${n * n}\).`, { n, ask: 'n2' });
                },
            },
            {
                id: 'par-puzzles', name: 'Parallel puzzles', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {   // R1 carries k times the current of R2; total resistance T
                        const k = rng.pick([2, 3, 4, 5]), T = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]);
                        // R2 = k R1;  R1·kR1/(R1+kR1) = kR1/(k+1) = T  →  R1 = T(k+1)/k
                        const R1 = T * (k + 1) / k;
                        if (!nice(R1, 1)) return this.gen(rng);
                        return mk(R`Two resistors are connected in parallel. \(R_1\) carries ${k === 2 ? 'twice' : `${words(k)} times`} the current of \(R_2\). Their total resistance is ${f(T)} Ω. Find \(R_1\).`, num(CA.round(R1, 6), 'Ω'),
                            R`Same voltage, so \(R_2=${k}R_1\). Then \(\frac{R_1\cdot${k}R_1}{R_1+${k}R_1}=\frac{${k}R_1}{${k + 1}}=${f(T)}\), so \(R_1=${f(R1)}${Ω}\) (and \(R_2=${f(k * R1)}${Ω}\)).`, { k, T, ask: 'R1k' });
                    }
                    if (kind === 1) {   // total current, voltage, and R1 = m R2
                        const m = rng.pick([2, 3, 4]), V = rng.pick([6, 9, 12, 18, 24, 36]), R2 = rng.pick([2, 3, 4, 6, 8, 9, 12, 18, 24]);
                        const R1 = m * R2, I = V / R1 + V / R2;
                        if (!nice(I, 2)) return this.gen(rng);
                        return mk(R`Two resistors in parallel are connected to a ${f(V)} V battery, which supplies ${f(CA.round(I, 6))} A in total. One resistor is ${m === 2 ? 'twice' : `${words(m)} times`} the other. Find the smaller resistance.`, num(R2, 'Ω'),
                            R`Total resistance \(\frac{${f(V)}}{${f(I)}}=${f(V / I)}${Ω}\). With \(R\) and \(${m}R\): \(\frac{${m}R^2}{${m + 1}R}=\frac{${m}R}{${m + 1}}=${f(V / I)}\), so \(R=${f(R2)}${Ω}\).`,
                            { V, I, m, ask: 'Rsmall' }, parFig(['R', `${m}R`], V, { main: `${f(I)} A` }));
                    }
                    // equal-current check: which resistor added in parallel doubles the current
                    const R1 = rng.pick([4, 5, 6, 8, 10, 12, 15, 20, 24]), V = rng.pick([6, 12, 24].filter(v => nice(v / R1, 2)));
                    if (!V) return this.gen(rng);
                    const mult = rng.pick([2, 3, 4]);
                    const R2 = R1 / (mult - 1);
                    if (!nice(R2, 2)) return this.gen(rng);
                    return mk(R`A ${f(R1)} Ω resistor is connected to a ${f(V)} V battery. What resistor, connected in parallel with it, would make the current from the battery ${mult === 2 ? 'twice' : `${words(mult)} times`} as big?`, num(CA.round(R2, 6), 'Ω'),
                        R`Now \(I=\frac{${f(V)}}{${f(R1)}}=${f(V / R1)}\) A. The new branch must add \(${f((mult - 1) * V / R1)}\) A, so \(R=\frac{${f(V)}}{${f((mult - 1) * V / R1)}}=${f(R2)}${Ω}\).`, { R1, mult, ask: 'Rmult' });
                },
            },
            {
                id: 'mixed-preview', name: 'Preview: a series-parallel circuit', level: 3,
                gen(rng) {
                    const { Rs, Rp, V } = until(rng, r => {
                        const Rs = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), Rp = r.pick([2, 4, 6, 8, 10, 12, 16, 20, 24]), V = r.pick([6, 9, 12, 18, 24]);
                        const I = V / (Rs + Rp / 2);
                        return nice(I, 2) && I <= 6 ? { Rs, Rp, V } : null;
                    });
                    const Rt = Rs + Rp / 2, I = CA.round(V / Rt, 6);
                    const ask = rng.pick(['Rt', 'I', 'Ib']);
                    const fig = ladder({ source: [bat(V)], main: [res(`${f(Rs)} Ω`)], branches: [[res(`${f(Rp)} Ω`)], [res(`${f(Rp)} Ω`)]] });
                    const base = R`A ${f(Rs)} Ω resistor is connected in series with two ${f(Rp)} Ω resistors that are in parallel with each other, as shown, on a ${f(V)} V battery.`;
                    if (ask === 'Rt') return mk(R`${base} What is the total resistance of the circuit?`, num(Rt, 'Ω'),
                        R`The parallel pair is \(\frac{${f(Rp)}}{2}=${f(Rp / 2)}${Ω}\). It is in series with ${f(Rs)} Ω: \(${f(Rs)}+${f(Rp / 2)}=${f(Rt)}${Ω}\).`, { Rs, Rp, V, ask: 'Rt' }, fig);
                    if (ask === 'I') return mk(R`${base} What current flows from the battery?`, num(I, 'A'),
                        R`Total resistance \(${f(Rs)}+\frac{${f(Rp)}}{2}=${f(Rt)}${Ω}\). \(I=\frac{${f(V)}}{${f(Rt)}}=${f(I)}${uA}\).`, { Rs, Rp, V, ask: 'I' }, fig);
                    return mk(R`${base} What current flows through each of the ${f(Rp)} Ω resistors?`, num(CA.round(I / 2, 6), 'A'),
                        R`\(I=\frac{${f(V)}}{${f(Rs)}+${f(Rp / 2)}}=${f(I)}${uA}\) from the battery; it splits equally between the identical branches: \(${f(I / 2)}${uA}\) each.`, { Rs, Rp, V, ask: 'Ib' }, fig);
                },
            },
        ],

        assignment: [
            ['par-voltage-same', 4], ['junction-rule', 4], ['par-identical', 4], ['par-concepts', 3],
            ['par-branch-current', 4], ['par-total-current', 4], ['par-two-r', 3], ['par-three-r', 3], ['par-missing-r', 3], ['par-bulbs', 3], ['home-wiring', 3],
            ['par-target', 3], ['series-vs-parallel', 3], ['par-puzzles', 3], ['mixed-preview', 3],
        ],
    });
})();
