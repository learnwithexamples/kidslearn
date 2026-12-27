/* Electricity · Lesson 5: Series Circuits */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const { INK, ACCENT, FILL } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const f = x => String(CA.round(x, 6));
    const nice = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
    const sum = a => a.reduce((x, y) => x + y, 0);
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const num = (v, u) => (Number.isInteger(v) || Math.abs(v) >= 1 ? CA.num(v, u) : EL.ans(v, u, 0.01));
    const Ω = R`\ \Omega`, kΩ = R`\text{ k}\Omega`, uV = R`\text{ V}`, uA = R`\text{ A}`, umA = R`\text{ mA}`;
    const SUB = ['₁', '₂', '₃', '₄', '₅', '₆'];
    const TSUB = i => `_${i + 1}`;                       // TeX subscript
    const plus = a => a.map(f).join(' + ');
    /** "a 8 V battery" → "an 8 V battery" (also 11, 18, 80…). */
    const articles = s => s.replace(/\b([Aa]) (?=(?:8\d*|11|18)(?:\.\d+)?(?![\d.]))/g, '$1n ');
    function mk(q, ans, sol, chk, fig) {
        const subs = t => t.replace(/([A-Za-z])([₁-₆])/g, (m, a, d) => `${a}<sub>${'₁₂₃₄₅₆'.indexOf(d) + 1}</sub>`);
        q = subs(articles(q)); sol = subs(articles(sol));
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** SVG text cannot show ₁ ₂ … clearly at small sizes: turn "R₁" into R with a real subscript. */
    const svgSub = svg => svg.replace(/([A-Za-z])([₁-₆])/g, (m, a, d) => `${a}<tspan baseline-shift="sub" font-size="9">${'₁₂₃₄₅₆'.indexOf(d) + 1}</tspan>`);
    const loop = (sides, opt) => svgSub(EL.loop(sides, opt));
    function until(rng, make) { for (let i = 0; i < 5000; i++) { const v = make(rng); if (v) return v; } throw new Error('until: no value'); }
    const words = n => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] || String(n);

    // Resistances that make friendly sums, and supplies.
    const RS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 18, 20, 24, 25, 30, 40, 50, 60, 80, 100];
    const SUPPLY = [1.5, 3, 4.5, 6, 9, 12, 18, 24, 36, 48];
    /** Pick resistors and a supply so that the current is a tidy number. */
    function circuit(rng, n, { supplies = SUPPLY, rs = RS, minI = 0.05, idp = 3, distinct = false } = {}) {
        return until(rng, r => {
            const Rs = distinct ? r.sample(rs, n) : Array.from({ length: n }, () => r.pick(rs));
            const V = r.pick(supplies), Rt = sum(Rs), I = V / Rt;
            if (!nice(I, idp) || I < minI) return null;
            const Vs = Rs.map(x => CA.round(I * x, 6));
            if (!Vs.every(v => nice(v, 2))) return null;
            return { Rs, V, Rt, I: CA.round(I, 6), Vs };
        });
    }

    /** A series loop: battery at the bottom, parts on the top (and right, if many), optional ammeter on the right. */
    function seriesFig(parts, src, opt = {}) {
        const top = parts.slice(0, 3), rest = parts.slice(3);
        const right = rest.concat(opt.ammeter === undefined ? [] : [{ t: 'ammeter', label: opt.ammeter }]);
        const sides = { top, bottom: [src], right };
        if (opt.left) sides.left = opt.left;
        return loop(sides, opt.w ? { w: opt.w } : {});
    }
    const res = (label, across) => (across == null ? { t: 'resistor', label } : { t: 'resistor', label, across });
    const bat = V => ({ t: 'battery', label: V == null ? '' : `${f(V)} V` });

    /** The "energy hill": the battery lifts the charge, each part lets it down a step. */
    function hill(V, drops, names) {
        const w = 300, h = 170, x0 = 40, base = 140, top = 24, sc = (base - top) / V;
        let b = F.line(x0, base, w - 10, base, { width: 1 }) + F.text(x0 - 6, base + 4, '0 V', { anchor: 'end', size: 11 }) + F.text(x0 - 6, top + 4, `${f(V)} V`, { anchor: 'end', size: 11 });
        const step = (w - x0 - 30) / (drops.length + 1);
        let x = x0, y = base;
        b += F.line(x, y, x + 14, top, { stroke: ACCENT, width: 3 }) + F.text(x + 16, (top + base) / 2 + 20, 'battery', { anchor: 'start', size: 11, fill: ACCENT });
        x += 14; y = top;
        drops.forEach((d, i) => {
            b += F.line(x, y, x + step, y, { stroke: INK, width: 2.5 });
            x += step;
            const y2 = y + d * sc;
            b += F.line(x, y, x, y2, { stroke: '#3182ce', width: 3 }) + F.text(x + 5, (y + y2) / 2 + 4, `${names[i]}: ${f(d)} V`, { anchor: 'start', size: 11, fill: '#3182ce' });
            y = y2;
        });
        b += F.line(x, y, w - 10, y, { stroke: INK, width: 2.5 });
        return svgSub(F.svg(w, h, b, { label: 'energy hill' }));
    }

    /** A row of cells joined in series; flip[i] turns cell i around. */
    function cellRow(n, flip, lab) {
        const gap = 48, x0 = 24, y = 34, w = x0 * 2 + gap * (n - 1) + 20;
        let b = F.line(4, y, x0 - 20, y);
        for (let i = 0; i < n; i++) {
            const x = x0 + i * gap;
            b += EL.part('cell', x, y, flip[i] ? 180 : 0);
            if (i < n - 1) b += F.line(x + 20, y, x + gap - 20, y);
            b += F.text(x, y + 32, lab, { size: 11 });
        }
        b += F.line(x0 + (n - 1) * gap + 20, y, w - 4, y) + F.circle(4, y, 2.5, { fill: '#fff' }) + F.circle(w - 4, y, 2.5, { fill: '#fff' });
        return F.svg(w, 72, b, { label: 'cells in series' });
    }

    const CONCEPTS = [
        { q: 'In a series circuit, how is the current at different points in the loop?', a: 'It is the same everywhere in the loop.', w: ['It is largest next to the battery.', 'It gets smaller after each component.', 'It is largest after the last component.'] },
        { q: 'Three bulbs are in series. One bulb breaks. What happens to the other two?', a: 'They both go out.', w: ['They get brighter.', 'They stay exactly as bright.', 'Only the bulb next to the broken one goes out.'] },
        { q: 'A second identical bulb is added in series with a bulb and a battery. What happens to the brightness of the first bulb?', a: 'It gets dimmer.', w: ['It gets brighter.', 'It stays the same.', 'It goes out.'] },
        { q: 'In a series circuit, the voltages across the components…', a: 'add up to the supply voltage.', w: ['are each equal to the supply voltage.', 'add up to more than the supply voltage.', 'are always equal to each other.'] },
        { q: 'Resistors of 4 Ω and 6 Ω are in series. Which is true about the total resistance?', a: 'It is 10 Ω, more than either resistor.', w: ['It is 2.4 Ω, less than either resistor.', 'It is 5 Ω, the average.', 'It is 6 Ω, the larger one.'] },
        { q: 'In a series circuit with two different resistors, which resistor has the bigger voltage across it?', a: 'the one with the bigger resistance', w: ['the one with the smaller resistance', 'the one nearer the + side of the battery', 'They always have the same voltage.'] },
        { q: 'Where in a series circuit can you put the switch to turn everything off?', a: 'anywhere in the loop', w: ['only next to the + terminal of the battery', 'only next to the − terminal of the battery', 'only between two bulbs'] },
        { q: 'Why is a series circuit called "series"?', a: 'The parts are connected one after another in a single loop.', w: ['The parts are each connected straight across the battery.', 'It has more than one battery.', 'The current splits up into several paths.'] },
        { q: 'Two identical bulbs are in series with a 6 V battery. What is the voltage across each bulb?', a: '3 V', w: ['6 V', '12 V', '1.5 V'] },
        { q: 'Charges flow around a series circuit. What do they lose as they pass through a resistor?', a: 'energy', w: ['charge', 'current', 'speed of flow around the rest of the loop'] },
        { q: 'You swap the order of a bulb and a resistor in a series circuit. What happens to the brightness of the bulb?', a: 'Nothing changes.', w: ['The bulb gets brighter.', 'The bulb gets dimmer.', 'The bulb goes out.'] },
        { q: 'An extra cell is added in series, facing the same way as the others. What happens to the current?', a: 'It increases.', w: ['It decreases.', 'It stays the same.', 'It becomes zero.'] },
        { q: 'One cell in a battery of several cells is put in backwards. What happens to the total voltage?', a: 'It goes down: that cell subtracts instead of adding.', w: ['It goes up.', 'It stays the same.', 'It becomes exactly zero.'] },
        { q: 'In a series circuit, the total resistance is…', a: 'the sum of all the resistances.', w: ['smaller than the smallest resistance.', 'equal to the largest resistance.', 'the average of the resistances.'] },
        { q: 'Two ammeters are placed in a series circuit, one before a bulb and one after it. How do their readings compare?', a: 'They read the same.', w: ['The one before the bulb reads more.', 'The one after the bulb reads more.', 'The one after the bulb reads zero.'] },
        { q: 'Old holiday light strings were wired in series. What was the big problem?', a: 'If one bulb failed, the whole string went dark.', w: ['Each bulb needed its own battery.', 'The bulbs at the end were always brighter.', 'The current was too large in the last bulb.'] },
    ];

    CA.register({
        id: 5,

        tutorial: [
            {
                h: 'One path only',
                html: R`
                <p>In a <strong>series circuit</strong> the components are joined <em>one after another</em> in a single loop, like beads
                   on a necklace or cars in a train. There is only <strong>one path</strong> for the charge to take: out of the battery,
                   through every component in turn, and back.</p>
                ${F.row(F.cap(seriesFig([{ t: 'bulb', label: 'L₁' }, { t: 'resistor', label: 'R' }, { t: 'bulb', label: 'L₂' }], bat(6), { left: [{ t: 'closed', label: 'S' }] }), 'a bulb, a resistor and another bulb in series'))}
                <ul>
                    <li>A single switch <strong>anywhere</strong> in the loop turns everything on or off — open the loop at any point and the
                        flow stops everywhere.</li>
                    <li>If one part breaks (a bulb filament snaps), the loop is broken and <strong>everything stops</strong>.</li>
                </ul>
                <div class="ca-tip"><strong>Spot it fast.</strong> Put your finger on the battery's + terminal and trace the wire. If you
                   can only ever go one way, and you pass through every component before you get back, the circuit is series.</div>`,
            },
            {
                h: 'The current is the same everywhere',
                html: R`
                <p>Think of a single-lane road around a racetrack with no exits. However many speed bumps there are, the number of cars
                   passing any point each minute must be the same — cars cannot pile up or vanish. Charge behaves the same way in a series
                   loop.</p>
                ${F.row(F.cap(loop({ top: [{ t: 'bulb', label: 'L₁' }, { t: 'bulb', label: 'L₂' }], bottom: [bat(4.5)], left: [{ t: 'ammeter', label: 'A₁ 0.3 A' }], right: [{ t: 'ammeter', label: 'A₂ 0.3 A' }] }), 'both ammeters read the same'))}
                <div class="ca-key"><strong>Key idea.</strong> In a series circuit the current is the <strong>same at every point</strong>:
                   \(I = I_1 = I_2 = I_3 = \dots\) An ammeter reads the same wherever you put it in the loop.</div>
                <div class="ca-warn"><strong>Common mistake:</strong> thinking the first bulb "uses up" some current so less reaches the
                   second bulb. Current is never used up! What the bulbs use is <em>energy</em> carried by the charge.</div>`,
            },
            {
                h: 'Voltages share out the energy',
                html: R`
                <p>Remember: voltage is <strong>energy per coulomb</strong>. A 12 V battery gives every coulomb 12 J of energy. On the way
                   round the loop, each coulomb hands over all of that energy to the components, a share to each one. So the
                   voltages across the components add up to the supply voltage.</p>
                ${F.row(F.cap(hill(12, [4, 8], ['R₁', 'R₂']), 'the "energy hill": up 12 V, down 4 V then 8 V'))}
                <p>Picture walking up a hill (the battery lifts you up 12 V) and coming down by two staircases, one 4 V high and one
                   8 V high. However you come down, you lose all the height you gained: \(4 + 8 = 12\).</p>
                <div class="ca-formula">\[ V_{\text{supply}} = V_1 + V_2 + V_3 + \dots \]</div>
                ${F.row(seriesFig([res('R₁', '4 V'), res('R₂', '8 V')], bat(12)))}
                <div class="ca-key"><strong>Key idea.</strong> In series the current is <em>not</em> shared — it is the same everywhere — but the
                   <strong>voltage is shared</strong> out. This rule — the voltages around a loop add up to the supply — is called
                   <strong>Kirchhoff's loop rule</strong>; you'll meet it again in lesson 8.</div>`,
            },
            {
                h: 'Resistances add up',
                html: R`
                <p>Each resistor is another obstacle on the single path, like adding extra speed bumps to the one road. The charge has to
                   get through <em>all</em> of them, so the total resistance is just the sum:</p>
                <div class="ca-formula">\[ R_{\text{total}} = R_1 + R_2 + R_3 + \dots \]</div>
                <p><strong>Why?</strong> The same current \(I\) flows through each resistor, so \(V_1=IR_1\), \(V_2=IR_2\). Adding,
                   \(V=V_1+V_2=I(R_1+R_2)\). So the pair acts like one resistor of \(R_1+R_2\).</p>
                <p>Resistors of 5 Ω, 10 Ω and 15 Ω in series act like one 30 Ω resistor. The total is always <strong>bigger than the
                   biggest</strong> resistor in the chain.</p>
                <div class="ca-tip">Adding a resistor in series always <em>increases</em> the total resistance, so the current from the
                   battery always <em>decreases</em>.</div>`,
            },
            {
                h: 'Solving a series circuit, step by step',
                html: R`
                <p>Almost every series problem uses the same three steps:</p>
                <ol>
                    <li><strong>Total resistance:</strong> \(R_{\text{total}}=R_1+R_2+\dots\)</li>
                    <li><strong>Current:</strong> \(I=\frac{V_{\text{supply}}}{R_{\text{total}}}\) — the same everywhere.</li>
                    <li><strong>Each voltage:</strong> \(V_1=IR_1\), \(V_2=IR_2\), … and <em>check</em> they add up to the supply.</li>
                </ol>
                ${F.row(seriesFig([res('2 Ω'), res('4 Ω'), res('6 Ω')], bat(24), { ammeter: '' }))}
                <table>
                    <tr><th>Step</th><th>Working</th></tr>
                    <tr><td>Total resistance</td><td>\(2+4+6=12\ \Omega\)</td></tr>
                    <tr><td>Current</td><td>\(I=\frac{24}{12}=2\) A (the ammeter reads 2 A)</td></tr>
                    <tr><td>Voltages</td><td>\(2\times2=4\) V, \(2\times4=8\) V, \(2\times6=12\) V</td></tr>
                    <tr><td>Check</td><td>\(4+8+12=24\) V ✓</td></tr>
                </table>
                <div class="ca-tip"><strong>Working backwards</strong> is just as easy. If you know the supply and the current, the total
                   resistance is \(\frac{V}{I}\); subtract the resistors you know to find the missing one.</div>
                <div class="ca-warn">Use \(V=IR\) with matching numbers: the voltage <em>across one resistor</em> goes with <em>that</em>
                   resistor. Don't divide the supply voltage by one resistor — that resistor does not have the whole supply across it.</div>`,
            },
            {
                h: 'Bigger resistor, bigger share',
                html: R`
                <p>Since the current is the same in every resistor and \(V=IR\), each resistor's voltage is <strong>proportional to its
                   resistance</strong>. A resistor twice as big gets twice the voltage.</p>
                <div class="ca-formula">\[ \frac{V_1}{V_2}=\frac{R_1}{R_2} \qquad\qquad V_1 = V_{\text{supply}}\times\frac{R_1}{R_{\text{total}}} \]</div>
                <p><strong>Example.</strong> 2 kΩ and 6 kΩ in series on 24 V. The total is 8 kΩ; the 2 kΩ resistor gets \(\frac{2}{8}\)
                   of the voltage: \(\frac{2}{8}\times24=6\) V. The 6 kΩ resistor gets \(\frac68\times24=18\) V. No need to find the current
                   at all!</p>
                <div class="ca-key"><strong>Key idea.</strong> Sharing voltage in proportion to resistance is how a <strong>volume
                   control</strong> or a <strong>sensor circuit</strong> picks out just the voltage it wants. This arrangement is called a
                   <em>voltage divider</em> (lesson 8 and lesson 15 build on it).</div>
                <div class="ca-tip">Ratios work in any unit: 2 kΩ : 6 kΩ is the same ratio as 2 Ω : 6 Ω, namely 1 : 3. So the
                   voltage splits 1 : 3 — a quarter and three quarters.</div>`,
            },
            {
                h: 'Bulbs and cells in series',
                html: R`
                <p><strong>More bulbs, dimmer bulbs.</strong> Add a second identical bulb in series: the total resistance doubles, so the
                   current halves, and each bulb gets only half the voltage. Both bulbs glow much more dimly than one bulb alone. With three
                   bulbs on a 6 V battery, each gets just 2 V.</p>
                <p><strong>One fails, all fail.</strong> Old holiday light strings were wired in series: one dead bulb and the whole string
                   went dark, and you had to test every bulb to find the culprit.</p>
                <p><strong>Cells in series</strong> add their voltages — if they all face the same way (+ to −). Four 1.5 V cells in a
                   flashlight give 6 V. A cell put in backwards <em>subtracts</em>: it cancels one of the others.</p>
                ${F.row(F.cap(cellRow(4, [false, false, false, false], '1.5 V'), '1.5 + 1.5 + 1.5 + 1.5 = 6 V'), F.cap(cellRow(4, [false, false, true, false], '1.5 V'), 'one reversed: 1.5 + 1.5 − 1.5 + 1.5 = 3 V'))}
                <table>
                    <tr><th></th><th>Series</th></tr>
                    <tr><td>Current</td><td>the same everywhere</td></tr>
                    <tr><td>Voltage</td><td>shared: \(V=V_1+V_2+\dots\)</td></tr>
                    <tr><td>Resistance</td><td>adds: \(R=R_1+R_2+\dots\)</td></tr>
                    <tr><td>One part breaks</td><td>everything stops</td></tr>
                    <tr><td>More bulbs</td><td>each one dimmer</td></tr>
                </table>
                <div class="ca-warn">A 9 V battery is itself six small 1.5 V cells in series inside one case. Strictly, "cell" means one
                   unit and "battery" means several cells joined together.</div>`,
            },
            {
                h: 'Designing with a series resistor',
                html: R`
                <p>Engineers often add a resistor in series on purpose, to <strong>drop</strong> some of the voltage so a part gets only
                   what it needs.</p>
                <p><strong>Example: protecting an LED.</strong> A red LED needs 2 V and a current of 20 mA. You only have a 9 V battery.
                   Connected straight to 9 V, the LED would burn out in a flash. Put a resistor in series:</p>
                ${F.row(loop({ top: [{ t: 'resistor', label: 'R = ?' }], bottom: [{ t: 'led', label: 'LED: 2 V, 20 mA' }], left: [bat(9)] }))}
                <ul>
                    <li>The resistor must take the rest of the voltage: \(9-2=7\) V.</li>
                    <li>It carries the same current as the LED (series!): 20 mA = 0.02 A.</li>
                    <li>\(R=\frac{V}{I}=\frac{7}{0.02}=350\ \Omega\). (In practice you buy the next standard size up, 390 Ω.)</li>
                </ul>
                <div class="ca-key"><strong>The recipe.</strong> Voltage for the resistor = supply − voltage the part needs.
                   Current = the part's current. Then \(R=\frac{V}{I}\).</div>
                <div class="ca-tip">The same idea runs the old-style dimmer and fan-speed controls: a variable resistor in series takes a
                   bigger or smaller share of the voltage, leaving less or more for the lamp or motor.</div>`,
            },
        ],

        summary: [
            { topic: 'One path', points: [
                'Components one after another in a single loop.',
                'One switch anywhere controls everything; one break stops everything.',
            ] },
            { topic: 'Current & voltage', points: [
                'Current is the same at every point.',
                R`Voltages add to the supply: \(V=V_1+V_2+\dots\)`,
                R`Bigger resistor, bigger share: \(\frac{V_1}{V_2}=\frac{R_1}{R_2}\).`,
            ] },
            { topic: 'Resistance', points: [
                R`\(R_{\text{total}}=R_1+R_2+\dots\), bigger than the biggest.`,
                R`Steps: \(R_{\text{total}}\) → \(I=\frac{V}{R_{\text{total}}}\) → each \(V=IR\) → check.`,
            ] },
            { topic: 'Bulbs, cells, design', points: [
                'More bulbs in series → each dimmer.',
                'Cells add their voltages; a reversed cell subtracts.',
                'Series resistor: R = (supply − part voltage) ÷ current.',
            ] },
        ],

        examples: [
            {
                title: 'Total resistance and current',
                q: R`A 4 Ω resistor and an 8 Ω resistor are connected in series to a 12 V battery. Find the total resistance and the current.`,
                fig: seriesFig([res('4 Ω'), res('8 Ω')], bat(12), { ammeter: '?' }),
                steps: [
                    R`Series resistances add: \(R=4+8=12\ \Omega\).`,
                    R`\(I=\frac{V}{R}=\frac{12}{12}=1\text{ A}\), the same everywhere in the loop.`,
                ],
                answer: '12 Ω and 1 A',
            },
            {
                title: 'The voltage across each resistor',
                q: R`Resistors of 10 Ω and 20 Ω are in series with a 6 V battery. Find the voltage across each.`,
                fig: seriesFig([res('10 Ω', 'V₁'), res('20 Ω', 'V₂')], bat(6)),
                steps: [
                    R`Total resistance \(10+20=30\ \Omega\), so \(I=\frac{6}{30}=0.2\text{ A}\).`,
                    R`\(V_1=IR_1=0.2\times10=2\text{ V}\) and \(V_2=0.2\times20=4\text{ V}\).`,
                    R`Check: \(2+4=6\) V ✓. The bigger resistor has the bigger share.`,
                ],
                answer: '2 V and 4 V',
            },
            {
                title: 'A missing voltmeter reading',
                q: R`A 9 V battery is connected to a bulb and a resistor in series. A voltmeter across the bulb reads 3.5 V. What does a voltmeter across the resistor read?`,
                fig: loop({ top: [{ t: 'bulb', label: 'L', across: '3.5 V' }, { t: 'resistor', label: 'R', across: '?' }], bottom: [bat(9)] }),
                steps: [
                    R`In series, the voltages add up to the supply: \(V_L+V_R=9\).`,
                    R`\(V_R=9-3.5=5.5\text{ V}\).`,
                ],
                answer: '5.5 V',
            },
            {
                title: 'Finding a missing resistor',
                q: R`A 12 V battery drives a current of 0.5 A through a 10 Ω resistor and an unknown resistor \(R\) in series. Find \(R\).`,
                fig: seriesFig([res('10 Ω'), res('R = ?')], bat(12), { ammeter: '0.5 A' }),
                steps: [
                    R`Total resistance: \(R_{\text{total}}=\frac{V}{I}=\frac{12}{0.5}=24\ \Omega\).`,
                    R`\(R=24-10=14\ \Omega\).`,
                ],
                answer: '14 Ω',
            },
            {
                title: 'Sharing in proportion',
                q: R`A 2 kΩ and a 6 kΩ resistor are in series with a 24 V supply. Find the voltage across each without working out the current.`,
                steps: [
                    R`The voltage splits in the ratio of the resistances, \(2:6=1:3\). The total is 8 kΩ.`,
                    R`\(V_1=\frac{2}{8}\times24=6\text{ V}\), \(V_2=\frac{6}{8}\times24=18\text{ V}\).`,
                    R`Check: \(6+18=24\) ✓.`,
                ],
                answer: '6 V and 18 V',
            },
            {
                title: 'Choosing a resistor for an LED',
                q: R`An LED needs 2.0 V and 20 mA. What resistor must be put in series with it to run it from a 9 V battery?`,
                steps: [
                    R`The resistor takes the rest of the voltage: \(9-2=7\text{ V}\).`,
                    R`It carries the LED's current: \(20\text{ mA}=0.02\text{ A}\).`,
                    R`\(R=\frac{7}{0.02}=350\ \Omega\).`,
                ],
                answer: '350 Ω',
            },
        ],

        practice: [
            // ── Level 1 ──
            {
                id: 'series-total-r', name: 'Adding resistances in series', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 3) {
                        const n = rng.int(3, 6), Rb = rng.pick([2, 3, 4, 5, 6, 8, 12, 15, 20, 40]);
                        return mk(R`A string of ${words(n)} identical decorative bulbs is wired in series. Each bulb has a resistance of ${f(Rb)} Ω. What is the total resistance of the string?`,
                            CA.num(n * Rb, 'Ω'), R`In series resistances add: \(${n}\times${f(Rb)}=${f(n * Rb)}${Ω}\).`, { Rs: Array(n).fill(Rb), ask: 'Rt' });
                    }
                    const k = kind === 2;
                    const n = rng.int(2, 4);
                    const pool = k ? [0.5, 1, 1.2, 1.5, 2.2, 3.3, 4.7, 5.6, 6.8, 10, 22] : RS;
                    const Rs = rng.sample(pool, n), u = k ? 'kΩ' : 'Ω', Rt = CA.round(sum(Rs), 6);
                    const q = rng.bool() ? R`Resistors of ${Rs.slice(0, -1).map(x => `${f(x)} ${u}`).join(', ')} and ${f(Rs[n - 1])} ${u} are connected in series. What is their total resistance${k ? ', in kΩ' : ''}?`
                        : R`What is the total resistance of the ${words(n)} resistors in series shown${k ? ', in kΩ' : ''}?`;
                    return mk(q, num(Rt, u), R`Series resistances add: \(${plus(Rs)}=${f(Rt)}${k ? kΩ : Ω}\).`, { Rs, ask: 'Rt', labels: Rs.map(x => `${f(x)} ${u}`) },
                        seriesFig(Rs.map(x => res(`${f(x)} ${u}`)), bat(null)));
                },
            },
            {
                id: 'series-current-same', name: 'The same current everywhere', level: 1,
                gen(rng) {
                    const mA = rng.bool(0.3);
                    const I = mA ? rng.pick([20, 25, 30, 40, 50, 60, 75, 80, 120, 150, 250]) : rng.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.45, 0.5, 0.6, 0.75, 0.8, 1.2, 1.5, 2]);
                    const u = mA ? 'mA' : 'A';
                    const n = rng.int(2, 3), kinds = Array.from({ length: n }, () => rng.pick(['bulb', 'resistor', 'bulb']));
                    const V = rng.pick([3, 4.5, 6, 9, 12]);
                    const parts = kinds.map((t, i) => ({ t, label: t === 'bulb' ? `L${SUB[i]}` : `R${SUB[i]}` }));
                    const style = rng.int(0, 2);
                    if (style === 0) {
                        const fig = loop({ top: parts, bottom: [bat(V)], left: [{ t: 'ammeter', label: `A₁ ${f(I)} ${u}` }], right: [{ t: 'ammeter', label: 'A₂ ?' }] });
                        return mk(R`In the series circuit shown, ammeter A₁ reads ${f(I)} ${u}. What does ammeter A₂ read?`, CA.num(I, u),
                            R`There is only one path, so the current is the same everywhere: ${f(I)} ${u}.`, { I, ask: 'I' }, fig);
                    }
                    const j = rng.int(0, n - 1), name = parts[j].label;
                    const fig = loop({ top: parts, bottom: [bat(V)], right: [{ t: 'ammeter', label: `${f(I)} ${u}` }] });
                    if (style === 1) return mk(R`The ammeter in this series circuit reads ${f(I)} ${u}. What is the current through ${parts[j].t === 'bulb' ? 'bulb' : 'resistor'} ${name}?`, CA.num(I, u),
                        R`Series: the same current, ${f(I)} ${u}, flows through every component.`, { I, ask: 'I' }, fig);
                    const k = (j + 1) % n;
                    return mk(R`${parts[j].label} and ${parts[k].label} are part of the series circuit shown. A current of ${f(I)} ${u} flows into ${parts[j].label}. What current flows out of ${parts[k].label}?`, CA.num(I, u),
                        R`Current is not used up, and in series it is the same at every point: ${f(I)} ${u}.`, { I, ask: 'I' }, loop({ top: parts, bottom: [bat(V)] }));
                },
            },
            {
                id: 'series-voltage-sum', name: 'Voltages add up to the supply', level: 1,
                gen(rng) {
                    const n = rng.int(2, 3);
                    const { V, Vs } = until(rng, r => {
                        const V = r.pick([4.5, 6, 9, 12, 18, 24]);
                        const cuts = Array.from({ length: n - 1 }, () => r.int(1, V * 2 - 1) / 2).sort((a, b) => a - b);
                        const pts = [0, ...cuts, V], Vs = pts.slice(1).map((p, i) => CA.round(p - pts[i], 6));
                        return Vs.every(v => v >= 0.5) && new Set(cuts).size === cuts.length ? { V, Vs } : null;
                    });
                    const miss = rng.int(0, n - 1), askSupply = rng.bool(0.25);
                    const parts = Vs.map((v, i) => ({ t: rng.pick(['bulb', 'resistor']), label: `${['P', 'Q', 'R'][i]}`, across: askSupply ? `${f(v)} V` : i === miss ? '?' : `${f(v)} V` }));
                    if (askSupply) return mk(R`Voltmeters are connected across each part of this series circuit. Their readings are shown. What is the voltage of the battery?`,
                        num(V, 'V'), R`The voltages add up to the supply: \(${plus(Vs)}=${f(V)}${uV}\).`, { Vs, ask: 'V' }, loop({ top: parts, bottom: [bat(null)] }));
                    const known = Vs.filter((_, i) => i !== miss);
                    return mk(R`The battery in this series circuit provides ${f(V)} V. The voltmeter readings across the other parts are shown. What is the voltage across ${parts[miss].label}?`,
                        num(Vs[miss], 'V'), R`The voltages add up to the supply, so \(V_${parts[miss].label}=${f(V)}-${known.length > 1 ? `(${plus(known)})` : f(known[0])}=${f(Vs[miss])}${uV}\).`,
                        { V, known, ask: 'Vmiss' }, loop({ top: parts, bottom: [bat(V)] }));
                },
            },
            {
                id: 'series-concepts', name: 'Series circuit ideas', level: 1,
                gen(rng) { const k = rng.pick(CONCEPTS); return mk(k.q, CA.mc(rng, k.a, k.w), k.a, { mc: true }); },
            },
            {
                id: 'cells-in-series', name: 'Cells in series', level: 1,
                gen(rng) {
                    const cell = rng.pick([[1.5, 'AA cells (1.5 V each)'], [1.2, 'rechargeable cells (1.2 V each)'], [2, 'lead-acid cells (2 V each)'], [1.5, 'D cells (1.5 V each)'], [3, 'lithium coin cells (3 V each)']]);
                    const kind = rng.int(0, 2), n = rng.int(2, 6);
                    if (kind === 0) {
                        const Vt = CA.round(n * cell[0], 6);
                        return mk(R`${cap(words(n))} ${cell[1]} are connected in series, all facing the same way. What is the total voltage?`, num(Vt, 'V'),
                            R`Voltages of cells in series add: \(${n}\times${f(cell[0])}=${f(Vt)}${uV}\).`, { n, v: cell[0], rev: 0, ask: 'V' }, cellRow(n, Array(n).fill(false), `${f(cell[0])} V`));
                    }
                    if (kind === 1) {
                        const m = Math.max(3, n), j = rng.int(0, m - 1), flip = Array.from({ length: m }, (_, i) => i === j);
                        const Vt = CA.round((m - 2) * cell[0], 6);
                        return mk(R`${cap(words(m))} cells of ${f(cell[0])} V each are connected in series, but one has been put in backwards, as shown. What is the total voltage?`, num(Vt, 'V'),
                            R`The reversed cell cancels one of the others: \(${m - 1}\times${f(cell[0])}-${f(cell[0])}=${f(Vt)}${uV}\).`, { n: m, v: cell[0], rev: 1, ask: 'V' }, cellRow(m, flip, `${f(cell[0])} V`));
                    }
                    const target = rng.pick([3, 4.5, 6, 9, 12, 7.5, 6, 2.4, 4.8, 3.6]);
                    const c2 = rng.pick([[1.5, '1.5 V'], [1.2, '1.2 V']].filter(c => nice(target / c[0], 6) && Number.isInteger(CA.round(target / c[0], 6))));
                    if (!c2) return this.gen(rng);
                    const k = CA.round(target / c2[0], 6);
                    return mk(R`A toy needs a ${f(target)} V supply. How many ${c2[1]} cells must be connected in series to provide it?`, CA.num(k),
                        R`\(${f(target)}\div${f(c2[0])}=${k}\) cells.`, { n: k, v: c2[0], target, ask: 'n' });
                },
            },
            // ── Level 2 ──
            {
                id: 'series-current', name: 'Find the current', level: 2,
                gen(rng) {
                    const n = rng.int(2, 3), c = circuit(rng, n);
                    const lab = c.Rs.map(x => `${f(x)} Ω`);
                    const q = rng.bool() ? R`Resistors of ${lab.slice(0, -1).join(', ')} and ${lab[n - 1]} are connected in series to a ${f(c.V)} V battery. What current flows?`
                        : R`What does the ammeter read in the series circuit shown?`;
                    return mk(q, num(c.I, 'A'), R`\(R_{\text{total}}=${plus(c.Rs)}=${f(c.Rt)}${Ω}\), so \(I=\frac{${f(c.V)}}{${f(c.Rt)}}=${f(c.I)}${uA}\).`,
                        { V: c.V, Rs: c.Rs, ask: 'I', labels: lab }, seriesFig(lab.map(l => res(l)), bat(c.V), { ammeter: '?' }));
                },
            },
            {
                id: 'series-each-voltage', name: 'The voltage across one resistor', level: 2,
                gen(rng) {
                    const n = rng.int(2, 3), c = circuit(rng, n, { distinct: true }), j = rng.int(0, n - 1);
                    const lab = c.Rs.map(x => `${f(x)} Ω`);
                    const which = n === 2 ? (j === 0 ? 'first' : 'second') : ['first', 'second', 'third'][j];
                    const fig = seriesFig(lab.map((l, i) => res(l, i === j ? 'V = ?' : null)), bat(c.V));
                    return mk(R`A ${f(c.V)} V battery is connected to resistors of ${lab.slice(0, -1).join(', ')} and ${lab[n - 1]} in series. What is the voltage across the ${lab[j]} resistor?`,
                        num(c.Vs[j], 'V'), R`\(I=\frac{${f(c.V)}}{${plus(c.Rs)}}=\frac{${f(c.V)}}{${f(c.Rt)}}=${f(c.I)}${uA}\), so \(V=IR=${f(c.I)}\times${f(c.Rs[j])}=${f(c.Vs[j])}${uV}\).`,
                        { V: c.V, Rs: c.Rs, j, ask: 'Vj', which }, fig);
                },
            },
            {
                id: 'series-missing-r', name: 'Find a missing resistor', level: 2,
                gen(rng) {
                    const n = rng.int(2, 3), c = circuit(rng, n, { idp: 2, minI: 0.1 }), j = rng.int(0, n - 1);
                    const known = c.Rs.filter((_, i) => i !== j);
                    const lab = c.Rs.map((x, i) => (i === j ? 'R = ?' : `${f(x)} Ω`));
                    return mk(R`In the series circuit shown, the battery is ${f(c.V)} V and the ammeter reads ${f(c.I)} A. Find the resistance \(R\).`, num(c.Rs[j], 'Ω'),
                        R`\(R_{\text{total}}=\frac{V}{I}=\frac{${f(c.V)}}{${f(c.I)}}=${f(c.Rt)}${Ω}\). So \(R=${f(c.Rt)}-${known.length > 1 ? `(${plus(known)})` : f(known[0])}=${f(c.Rs[j])}${Ω}\).`,
                        { V: c.V, I: c.I, known, ask: 'Rx', labels: lab }, seriesFig(lab.map(l => res(l)), bat(c.V), { ammeter: `${f(c.I)} A` }));
                },
            },
            {
                id: 'series-meters', name: 'Using meter readings', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const c = circuit(rng, 2, { idp: 2, minI: 0.1, supplies: [3, 4.5, 6, 9, 12, 18, 24] });
                    const [R1, R2] = c.Rs, [V1, V2] = c.Vs;
                    if (kind === 0) {   // voltmeter across R1, find the current
                        return mk(R`A voltmeter across the ${f(R1)} Ω resistor reads ${f(V1)} V. What does the ammeter read?`, num(c.I, 'A'),
                            R`For that resistor: \(I=\frac{V_1}{R_1}=\frac{${f(V1)}}{${f(R1)}}=${f(c.I)}${uA}\) — and it is the same current everywhere in series.`,
                            { V1, R1, ask: 'I' }, seriesFig([res(`${f(R1)} Ω`, `${f(V1)} V`), res(`${f(R2)} Ω`)], bat(c.V), { ammeter: '?' }));
                    }
                    if (kind === 1) {   // supply and V1 known, R1 known, find R2
                        return mk(R`The battery is ${f(c.V)} V. A voltmeter across the ${f(R1)} Ω resistor reads ${f(V1)} V. Find the resistance \(R\).`, num(R2, 'Ω'),
                            R`\(I=\frac{${f(V1)}}{${f(R1)}}=${f(c.I)}${uA}\). The other resistor has \(${f(c.V)}-${f(V1)}=${f(V2)}${uV}\), so \(R=\frac{${f(V2)}}{${f(c.I)}}=${f(R2)}${Ω}\).`,
                            { V: c.V, V1, R1, ask: 'R2' }, seriesFig([res(`${f(R1)} Ω`, `${f(V1)} V`), res('R = ?')], bat(c.V)));
                    }
                    if (kind === 2) {   // ammeter and voltmeter across a bulb: bulb resistance
                        return mk(R`The ammeter reads ${f(c.I)} A and the voltmeter across the bulb reads ${f(V2)} V. What is the resistance of the bulb?`, num(R2, 'Ω'),
                            R`The bulb carries the series current ${f(c.I)} A with ${f(V2)} V across it: \(R=\frac{${f(V2)}}{${f(c.I)}}=${f(R2)}${Ω}\).`,
                            { V: V2, I: c.I, ask: 'R' }, loop({ top: [{ t: 'resistor', label: `${f(R1)} Ω` }, { t: 'bulb', label: 'L', across: `${f(V2)} V` }], bottom: [bat(c.V)], right: [{ t: 'ammeter', label: `${f(c.I)} A` }] }));
                    }
                    // ammeter known: the voltmeter across R2
                    return mk(R`The ammeter reads ${f(c.I)} A. What does the voltmeter across the ${f(R2)} Ω resistor read?`, num(V2, 'V'),
                        R`\(V=IR=${f(c.I)}\times${f(R2)}=${f(V2)}${uV}\).`, { I: c.I, R: R2, ask: 'V' },
                        seriesFig([res(`${f(R1)} Ω`), res(`${f(R2)} Ω`, 'V = ?')], bat(c.V), { ammeter: `${f(c.I)} A` }));
                },
            },
            {
                id: 'series-proportion', name: 'Voltage shares in proportion', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const { R1, R2, V } = until(rng, r => {
                        const R1 = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), R2 = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), V = r.pick([5, 6, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
                        return R1 !== R2 && nice(V * R1 / (R1 + R2), 2) ? { R1, R2, V } : null;
                    });
                    const u = rng.pick(['kΩ', 'Ω', 'kΩ']), V1 = CA.round(V * R1 / (R1 + R2), 6), V2 = CA.round(V - V1, 6);
                    if (kind === 2) return mk(R`Resistors of ${f(R1)} ${u} and ${f(R2)} ${u} are connected in series to a battery. Find the ratio of the voltage across the ${f(R1)} ${u} resistor to the voltage across the ${f(R2)} ${u} resistor, in simplest form.`,
                        CA.ratio([R1, R2]), R`The same current flows through both, so the voltages are in the ratio of the resistances: \(${f(R1)}:${f(R2)}\).`, { R1, R2, ask: 'ratio' },
                        seriesFig([res(`${f(R1)} ${u}`, 'V₁'), res(`${f(R2)} ${u}`, 'V₂')], bat(null)));
                    const askFirst = kind === 0;
                    return mk(R`A ${f(R1)} ${u} resistor and a ${f(R2)} ${u} resistor are connected in series to a ${f(V)} V supply. What is the voltage across the ${f(askFirst ? R1 : R2)} ${u} resistor?`,
                        num(askFirst ? V1 : V2, 'V'), R`It gets \(\frac{${f(askFirst ? R1 : R2)}}{${f(R1 + R2)}}\) of the supply: \(\frac{${f(askFirst ? R1 : R2)}}{${f(R1 + R2)}}\times${f(V)}=${f(askFirst ? V1 : V2)}${uV}\).`,
                        { V, Rs: [R1, R2], j: askFirst ? 0 : 1, ask: 'Vj' }, seriesFig([res(`${f(R1)} ${u}`, askFirst ? '?' : null), res(`${f(R2)} ${u}`, askFirst ? null : '?')], bat(V)));
                },
            },
            {
                id: 'series-bulbs', name: 'Bulbs in series', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const { n, V } = until(rng, r => { const n = r.int(2, 6), V = r.pick([3, 4.5, 6, 9, 12, 18, 24, 120]); return nice(V / n, 2) ? { n, V } : null; });
                        const what = V === 120 ? 'identical mini lights are wired in series and plugged into a 120 V outlet' : `identical bulbs are wired in series to a ${f(V)} V battery`;
                        return mk(R`${cap(words(n))} ${what}. What is the voltage across each bulb?`, num(CA.round(V / n, 6), 'V'),
                            R`Identical bulbs share the voltage equally: \(${f(V)}\div${n}=${f(V / n)}${uV}\).`, { V, n, ask: 'Veach' },
                            loop({ top: Array.from({ length: Math.min(n, 3) }, (_, i) => ({ t: 'bulb', label: `L${SUB[i]}` })), right: n > 3 ? Array.from({ length: n - 3 }, (_, i) => ({ t: 'bulb', label: `L${SUB[i + 3]}` })) : [], bottom: [V === 120 ? { t: 'ac', label: '120 V' } : bat(V)] }));
                    }
                    if (kind === 1) {
                        const { n, Rb, V, I } = until(rng, r => { const n = r.int(2, 4), Rb = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), V = r.pick([3, 4.5, 6, 9, 12]); const I = V / (n * Rb); return nice(I, 3) && I >= 0.05 ? { n, Rb, V, I: CA.round(I, 6) } : null; });
                        return mk(R`${cap(words(n))} identical bulbs, each of resistance ${f(Rb)} Ω, are connected in series to a ${f(V)} V battery. What current flows?`, num(I, 'A'),
                            R`\(R_{\text{total}}=${n}\times${f(Rb)}=${f(n * Rb)}${Ω}\), so \(I=\frac{${f(V)}}{${f(n * Rb)}}=${f(I)}${uA}\).`, { V, Rs: Array(n).fill(Rb), ask: 'I' },
                            loop({ top: Array.from({ length: n === 4 ? 3 : n }, (_, i) => ({ t: 'bulb', label: `${f(Rb)} Ω` })), right: n === 4 ? [{ t: 'bulb', label: `${f(Rb)} Ω` }] : [], bottom: [bat(V)] }));
                    }
                    if (kind === 2) {
                        const { Rb, V } = until(rng, r => { const Rb = r.pick([3, 4, 5, 6, 8, 10, 12]), V = r.pick([3, 6, 12]); return nice(V / Rb, 3) && nice(V / (2 * Rb), 3) ? { Rb, V } : null; });
                        const I1 = V / Rb, I2 = V / (2 * Rb);
                        return mk(R`A ${f(Rb)} Ω bulb is connected to a ${f(V)} V battery. A second identical bulb is then added in series. What is the new current?`, num(CA.round(I2, 6), 'A'),
                            R`Before: \(\frac{${f(V)}}{${f(Rb)}}=${f(I1)}${uA}\). After: \(R=${f(2 * Rb)}${Ω}\), \(I=\frac{${f(V)}}{${f(2 * Rb)}}=${f(I2)}${uA}\) — half as much, so both bulbs are dimmer.`,
                            { V, Rs: [Rb, Rb], ask: 'I' });
                    }
                    const T = rng.pick([
                        { q: 'Two identical bulbs are in series with a battery. A third identical bulb is added in series. What happens to the current from the battery?', a: 'It decreases to two-thirds of what it was.', w: ['It increases by half.', 'It stays the same.', 'It decreases to one-third of what it was.'] },
                        { q: 'Three bulbs are in series. Bulb 2 is unscrewed from its holder. What happens?', a: 'All three bulbs go out.', w: ['Bulbs 1 and 3 get brighter.', 'Only bulb 2 goes out.', 'Bulb 1 stays lit but bulb 3 goes out.'] },
                        { q: 'A bulb is in series with a variable resistor. The resistance of the variable resistor is increased. What happens to the bulb?', a: 'It gets dimmer, because the current falls.', w: ['It gets brighter, because more voltage is made.', 'It stays the same, because the battery has not changed.', 'It gets brighter, because the resistor takes less voltage.'] },
                        { q: 'Two bulbs are in series: a large-resistance bulb and a small-resistance bulb. Which bulb has the bigger voltage across it?', a: 'the large-resistance bulb', w: ['the small-resistance bulb', 'They have the same voltage.', 'the bulb nearer the battery'] },
                        { q: 'A wire is connected directly across one of two identical bulbs in series (a short circuit across that bulb). What happens to the other bulb?', a: 'It gets brighter: it now has the whole supply voltage.', w: ['It goes out too.', 'It stays the same brightness.', 'It gets dimmer.'] },
                    ]);
                    return mk(T.q, CA.mc(rng, T.a, T.w), T.a, { mc: true });
                },
            },
            // ── Level 3 ──
            {
                id: 'series-design', name: 'Design a series resistor', level: 3,
                gen(rng) {
                    const dev = rng.pick([
                        { n: 'a red LED', t: 'led', V: [1.8, 2, 2.2], I: [10, 15, 20, 25], mA: true },
                        { n: 'a white LED', t: 'led', V: [3, 3.2, 3.4], I: [10, 15, 20, 30], mA: true },
                        { n: 'a green LED', t: 'led', V: [2, 2.2, 2.4], I: [10, 20], mA: true },
                        { n: 'a small lamp', t: 'bulb', V: [2.5, 3, 6], I: [0.2, 0.25, 0.3, 0.5], mA: false },
                        { n: 'a toy motor', t: 'motor', V: [3, 4.5, 6], I: [0.25, 0.3, 0.5, 0.6], mA: false },
                    ]);
                    const { Vd, Id, Vs, Rr } = until(rng, r => {
                        const Vd = r.pick(dev.V), Id = r.pick(dev.I), Vs = r.pick([5, 6, 9, 12, 24].filter(x => x > Vd + 0.5));
                        const Rr = (Vs - Vd) / (dev.mA ? Id / 1000 : Id);
                        return nice(Rr, 1) ? { Vd, Id, Vs, Rr: CA.round(Rr, 6) } : null;
                    });
                    const Itxt = dev.mA ? `${f(Id)} mA` : `${f(Id)} A`, IA = dev.mA ? Id / 1000 : Id;
                    return mk(R`${cap(dev.n)} works properly with ${f(Vd)} V across it and a current of ${Itxt}. What resistance must be connected in series with it to run it from a ${f(Vs)} V supply?`,
                        num(Rr, 'Ω'), R`The resistor takes \(${f(Vs)}-${f(Vd)}=${f(Vs - Vd)}${uV}\) and carries the same ${Itxt}${dev.mA ? R` \(=${f(IA)}${uA}\)` : ''}. \(R=\frac{${f(Vs - Vd)}}{${f(IA)}}=${f(Rr)}${Ω}\).`,
                        { Vs, Vd, I: IA, ask: 'R' }, loop({ top: [{ t: 'resistor', label: 'R = ?' }], bottom: [{ t: dev.t, label: `${f(Vd)} V, ${Itxt}` }], left: [bat(Vs)] }));
                },
            },
            {
                id: 'series-ratio', name: 'Ratio puzzles', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const k = rng.pick([2, 3, 4, 5]), x = rng.pick([1.5, 2, 2.5, 3, 4, 4.5, 6]), d = CA.round((k - 1) * x, 6), V = CA.round((k + 1) * x, 6);
                        const kw = { 2: 'twice', 3: 'three times', 4: 'four times', 5: 'five times' }[k];
                        return mk(R`Two resistors are in series with a battery. The resistance of \(R_2\) is ${kw} the resistance of \(R_1\). The voltage across \(R_2\) is ${f(d)} V more than the voltage across \(R_1\). What is the battery voltage?`,
                            num(V, 'V'), R`Same current, so \(V_2=${k}V_1\). Then \(${k}V_1-V_1=${f(d)}\), so \(V_1=${f(x)}\) V and \(V_2=${f(k * x)}\) V. Supply \(=${f(x)}+${f(k * x)}=${f(V)}${uV}\).`,
                            { k, d, ask: 'Vk' }, seriesFig([res('R₁', 'V₁'), res('R₂', 'V₂')], bat(null)));
                    }
                    if (kind === 1) {
                        const { a, b, R1 } = until(rng, r => { const a = r.int(1, 5), b = r.int(1, 7), R1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]); return a !== b && CA.gcd(a, b) === 1 && nice(R1 * b / a, 2) ? { a, b, R1 } : null; });
                        const V = rng.pick([6, 9, 12, 24]);
                        return mk(R`A ${f(R1)} Ω resistor and an unknown resistor \(R\) are in series with a ${f(V)} V battery. The voltages across them are in the ratio \(${a}:${b}\) (the ${f(R1)} Ω resistor first). Find \(R\).`,
                            num(CA.round(R1 * b / a, 6), 'Ω'), R`Voltages share in the ratio of resistances: \(\frac{R}{${f(R1)}}=\frac{${b}}{${a}}\), so \(R=${f(R1)}\times\frac{${b}}{${a}}=${f(R1 * b / a)}${Ω}\). (The battery voltage is not needed.)`,
                            { R1, a, b, ask: 'Rratio' }, seriesFig([res(`${f(R1)} Ω`), res('R = ?')], bat(V)));
                    }
                    const { V, Rt, m } = until(rng, r => { const V = r.pick([6, 9, 12, 18, 24, 30, 36]), Rt = r.pick([10, 12, 15, 20, 24, 30, 40, 60, 100]), m = r.pick([2, 3, 4, 5]); return nice(Rt * m / (m + 1), 2) && nice(V / (m + 1), 2) ? { V, Rt, m } : null; });
                    const R1 = CA.round(Rt * m / (m + 1), 6);
                    return mk(R`Two resistors in series have a total resistance of ${f(Rt)} Ω and are connected to a ${f(V)} V supply. The voltage across \(R_1\) is ${m} times the voltage across \(R_2\). Find \(R_1\).`,
                        num(R1, 'Ω'), R`\(R_1=${m}R_2\) and \(R_1+R_2=${f(Rt)}\), so \(${m + 1}R_2=${f(Rt)}\), \(R_2=${f(Rt / (m + 1))}${Ω}\), \(R_1=${f(R1)}${Ω}\).`,
                        { Rt, m, ask: 'R1m' }, seriesFig([res('R₁'), res('R₂')], bat(V)));
                },
            },
            {
                id: 'series-add-resistor', name: 'Adding a resistor changes the current', level: 3,
                gen(rng) {
                    const { R0, Rx, V } = until(rng, r => {
                        const R0 = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 20]), Rx = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), V = r.pick([3, 4.5, 6, 9, 12, 18, 24, 36]);
                        return nice(V / R0, 2) && nice(V / (R0 + Rx), 2) && V / R0 <= 4 ? { R0, Rx, V } : null;
                    });
                    const I1 = CA.round(V / R0, 6), I2 = CA.round(V / (R0 + Rx), 6);
                    const kind = rng.int(0, 2);
                    if (kind === 0) return mk(R`A resistor is connected to a ${f(V)} V battery and the current is ${f(I1)} A. When a second resistor is added in series, the current falls to ${f(I2)} A. What is the resistance of the second resistor?`,
                        num(Rx, 'Ω'), R`First \(R=\frac{${f(V)}}{${f(I1)}}=${f(R0)}${Ω}\). Then \(R_{\text{total}}=\frac{${f(V)}}{${f(I2)}}=${f(R0 + Rx)}${Ω}\). Added: \(${f(R0 + Rx)}-${f(R0)}=${f(Rx)}${Ω}\).`,
                        { V, I1, I2, ask: 'RxI' });
                    if (kind === 1) return mk(R`The current through a resistor connected to a battery is ${f(I1)} A. When a ${f(Rx)} Ω resistor is added in series, the current falls to ${f(I2)} A. What is the battery voltage?`,
                        num(V, 'V'), R`\(V=${f(I1)}R\) and \(V=${f(I2)}(R+${f(Rx)})\). So \(${f(I1)}R-${f(I2)}R=${f(CA.round(I2 * Rx, 6))}\), giving \(R=${f(R0)}${Ω}\) and \(V=${f(I1)}\times${f(R0)}=${f(V)}${uV}\).`,
                        { I1, I2, Rx, ask: 'Vsolve' });
                    return mk(R`A ${f(R0)} Ω resistor is connected to a ${f(V)} V battery. What resistance must be added in series to reduce the current to ${f(I2)} A?`,
                        num(Rx, 'Ω'), R`Needed total: \(\frac{${f(V)}}{${f(I2)}}=${f(R0 + Rx)}${Ω}\). Add \(${f(R0 + Rx)}-${f(R0)}=${f(Rx)}${Ω}\).`,
                        { V, I2, R0, ask: 'Radd' }, seriesFig([res(`${f(R0)} Ω`), res('?')], bat(V), { ammeter: `${f(I2)} A` }));
                },
            },
            {
                id: 'series-what-if', name: 'What if something changes?', level: 3,
                gen(rng) {
                    const c = circuit(rng, 3, { idp: 3, supplies: [6, 9, 12, 18, 24, 36], distinct: true });
                    const lab = c.Rs.map(x => `${f(x)} Ω`);
                    const kind = rng.int(0, 2), j = rng.int(0, 2), k = (j + 1 + rng.int(0, 1)) % 3;
                    const fig = seriesFig(lab.map(l => res(l)), bat(c.V), { ammeter: '' });
                    if (kind === 0) {   // a wire across resistor j
                        const Rt = c.Rt - c.Rs[j], I = c.V / Rt, Vk = I * c.Rs[k];
                        if (!nice(Vk, 2)) return this.gen(rng);
                        return mk(R`In the circuit shown, a wire is connected straight across the ${lab[j]} resistor, so that the current bypasses it (a short circuit). What is the new voltage across the ${lab[k]} resistor?`,
                            num(CA.round(Vk, 6), 'V'), R`The shorted resistor drops out: \(R_{\text{total}}=${f(Rt)}${Ω}\), \(I=\frac{${f(c.V)}}{${f(Rt)}}=${f(I)}${uA}\), so \(V=${f(I)}\times${f(c.Rs[k])}=${f(Vk)}${uV}\) (it was ${f(c.Vs[k])} V).`,
                            { V: c.V, Rs: c.Rs, short: j, j: k, ask: 'Vshort' }, fig);
                    }
                    if (kind === 1) {   // replace resistor j by a new value; new current
                        const Rn = rng.pick(RS.filter(x => x !== c.Rs[j])), Rt = c.Rt - c.Rs[j] + Rn, I = c.V / Rt;
                        if (!nice(I, 3) || I < 0.05) return this.gen(rng);
                        const Rs2 = c.Rs.map((x, i) => (i === j ? Rn : x));
                        return mk(R`In the circuit shown, the ${lab[j]} resistor is replaced by a ${f(Rn)} Ω resistor. What does the ammeter read now?`,
                            num(CA.round(I, 6), 'A'), R`New total: \(${plus(Rs2)}=${f(Rt)}${Ω}\). \(I=\frac{${f(c.V)}}{${f(Rt)}}=${f(I)}${uA}\) (it was ${f(c.I)} A).`,
                            { V: c.V, Rs: Rs2, ask: 'I' }, fig);
                    }
                    // add cells: supply multiplied, new voltage across k
                    const m = rng.pick([2, 3, 1.5]), Vn = c.V * m, Vk = c.Vs[k] * m;
                    if (!nice(Vn, 1) || !nice(Vk, 2)) return this.gen(rng);
                    return mk(R`In the circuit shown, the ${f(c.V)} V battery is replaced by a ${f(Vn)} V battery. What is the new voltage across the ${lab[k]} resistor?`,
                        num(CA.round(Vk, 6), 'V'), R`\(I=\frac{${f(Vn)}}{${f(c.Rt)}}=${f(Vn / c.Rt)}${uA}\), so \(V=${f(Vn / c.Rt)}\times${f(c.Rs[k])}=${f(Vk)}${uV}\). (Its share of the supply, \(\frac{${f(c.Rs[k])}}{${f(c.Rt)}}\), is unchanged.)`,
                        { V: Vn, Rs: c.Rs, j: k, ask: 'Vj' }, fig);
                },
            },
        ],

        assignment: [
            ['series-total-r', 3], ['series-current-same', 3], ['series-voltage-sum', 3], ['series-concepts', 3], ['cells-in-series', 3],
            ['series-current', 4], ['series-each-voltage', 4], ['series-missing-r', 4], ['series-meters', 4], ['series-proportion', 4], ['series-bulbs', 3],
            ['series-design', 3], ['series-ratio', 3], ['series-add-resistor', 3], ['series-what-if', 3],
        ],
    });
})();
