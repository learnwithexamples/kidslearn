/* Electricity · Lesson 4: Resistance & Ohm's Law */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const { INK, ACCENT, FILL, SHADE } = F.colors;
    const GRID = '#cbd5e0';

    // ── Small helpers ────────────────────────────────────────────────────
    const f = x => String(CA.round(x, 6));                         // a clean number for text
    const sf = (x, n = 3) => Number(x.toPrecision(n));              // significant figures
    const nice = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
    /** Answer: exact-ish for values ≥ 1, 1% relative tolerance for small decimals. */
    const num = (v, u) => (Number.isInteger(v) || Math.abs(v) >= 1 ? CA.num(v, u) : EL.ans(v, u, 0.01));
    /** A rounded answer shown to n significant figures, accepted within `rel`. */
    const approx = (v, u, rel = 0.01, n = 3) => EL.ans(v, u, rel, { show: CA.m(String(sf(v, n))) });
    const an = w => (/^([aeiou]|8|11(?![\d.])|18(?![\d.]))/i.test(w) ? 'an ' : 'a ') + w;
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const Ω = R`\ \Omega`, kΩ = R`\text{ k}\Omega`, uV = R`\text{ V}`, uA = R`\text{ A}`, umA = R`\text{ mA}`;
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    /** "a 8 V battery" → "an 8 V battery" (also 11, 18, 80…). */
    const articles = s => s.replace(/\b([Aa]) (?=(?:8\d*|11|18)(?:\.\d+)?(?![\d.]))/g, '$1n ');
    function mk(q, ans, sol, chk, fig) {
        q = articles(q); sol = articles(sol);
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** Keep drawing until `make` returns something (not null). */
    function until(rng, make) { for (let i = 0; i < 5000; i++) { const v = make(rng); if (v) return v; } throw new Error('until: no value'); }

    // ── Contexts for Ohm's law: each makes a realistic {V, I, R} with clean numbers ──
    const LAB_R = [2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40, 48, 50, 60, 80, 100, 120, 150];
    const LAB_I = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.5, 2, 2.5, 3];
    const CTX = [
        { w: 'a resistor', t: 'resistor', src: 'battery', make: rng => { const R0 = rng.pick(LAB_R), I = rng.pick(LAB_I), V = R0 * I; return V <= 60 && V >= 1 && nice(V, 1) ? { V: CA.round(V, 6), I, R: R0 } : null; } },
        { w: 'a resistor on a circuit board', t: 'resistor', src: 'battery', make: rng => { const V = rng.pick([1.5, 3, 4.5, 5, 6, 9, 12]), R0 = rng.pick(LAB_R), I = V / R0; return nice(I, 3) && I >= 0.05 ? { V, I: CA.round(I, 6), R: R0 } : null; } },
        { w: 'a car headlight bulb', t: 'bulb', src: 'battery', make: rng => { const I = rng.pick([2, 2.5, 3, 4, 4.8, 5, 6]); return { V: 12, I, R: CA.round(12 / I, 6) }; } },
        { w: 'the heating element of a toaster', t: 'resistor', src: 'ac', make: rng => { const R0 = rng.pick([12, 15, 16, 20, 24, 30]); return { V: 120, I: 120 / R0, R: R0 }; } },
        { w: 'the element of an electric kettle', t: 'resistor', src: 'ac', make: rng => { const R0 = rng.pick([8, 9.6, 10, 12]); return { V: 120, I: CA.round(120 / R0, 6), R: R0 }; } },
        { w: 'a flashlight bulb', t: 'bulb', src: 'battery', make: rng => { const V = rng.pick([3, 4.5, 6]), I = rng.pick([0.15, 0.2, 0.25, 0.3, 0.5, 0.6, 0.75]), R0 = V / I; return nice(R0, 1) ? { V, I, R: CA.round(R0, 6) } : null; } },
        { w: 'the heating coil of a hair dryer', t: 'resistor', src: 'ac', make: rng => { const I = rng.pick([8, 10, 12, 12.5]); return { V: 120, I, R: CA.round(120 / I, 6) }; } },
        { w: 'the wire inside an electric blanket', t: 'resistor', src: 'ac', make: rng => { const R0 = rng.pick([120, 150, 200, 240, 300, 400]); return { V: 120, I: 120 / R0, R: R0 }; } },
        { w: 'an aquarium heater', t: 'resistor', src: 'ac', make: rng => { const R0 = rng.pick([60, 96, 120, 240, 480]); return { V: 120, I: 120 / R0, R: R0 }; } },
        { w: 'a bulb in a model railway', t: 'bulb', src: 'battery', make: rng => { const V = rng.pick([6, 9, 12, 16]), I = rng.pick([0.1, 0.2, 0.25, 0.4, 0.5]), R0 = V / I; return nice(R0, 1) ? { V, I, R: CA.round(R0, 6) } : null; } },
        { w: 'a length of resistance wire', t: 'resistor', src: 'battery', make: rng => { const V = rng.pick([1.5, 2, 3, 4.5, 6]), R0 = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 7.5]), I = V / R0; return nice(I, 2) ? { V, I: CA.round(I, 6), R: R0 } : null; } },
    ];
    const srcWord = c => (c.src === 'ac' ? '120 V wall outlet' : 'battery');
    /** A one-loop Ohm's-law diagram. */
    function ohmFig(c, labs) {
        const top = { t: c.t, label: labs.R };
        if (labs.across != null) top.across = labs.across;
        return EL.loop({ top: [top], bottom: [{ t: c.src, label: labs.V }], right: [{ t: 'ammeter', label: labs.A }] });
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** A graph on a grid. o: { xmax, xstep, ymax, ystep, xlab, ylab, curves: [{ pts, label }] }. */
    function graph(o) {
        const w = o.w || 270, h = o.h || 200, x0 = 46, y0 = h - 34, pw = w - x0 - 28, ph = y0 - 22;
        const X = x => x0 + x / o.xmax * pw, Y = y => y0 - y / o.ymax * ph;
        let b = '';
        const nx = Math.round(o.xmax / o.xstep), ny = Math.round(o.ymax / o.ystep);
        for (let k = 1; k <= nx; k++) { const x = k * o.xstep; b += F.line(X(x), y0, X(x), Y(o.ymax), { stroke: GRID, width: 1 }) + F.text(X(x), y0 + 14, f(x), { size: 10 }); }
        for (let k = 1; k <= ny; k++) { const y = k * o.ystep; b += F.line(x0, Y(y), X(o.xmax), Y(y), { stroke: GRID, width: 1 }) + F.text(x0 - 5, Y(y) + 4, f(y), { anchor: 'end', size: 10 }); }
        b += F.line(x0, y0, X(o.xmax) + 8, y0, { width: 1.6 }) + F.line(x0, y0, x0, Y(o.ymax) - 8, { width: 1.6 }) + F.text(x0 - 5, y0 + 13, '0', { anchor: 'end', size: 10 });
        b += F.text(x0 + pw / 2, h - 3, o.xlab, { size: 12 }) + F.text(x0, Y(o.ymax) - 11, o.ylab, { size: 12 });
        (o.curves || []).forEach(c => {
            b += F.poly(c.pts.map(([x, y]) => [X(x), Y(y)]), { open: true, stroke: c.color || ACCENT, width: 2.2 });
            if (c.label) { const [lx, ly] = c.pts[c.pts.length - 1]; b += F.text(X(lx) + 7, Y(ly) + 4, c.label, { anchor: 'start', size: 12, bold: true, fill: c.color || ACCENT }); }
        });
        (o.dots || []).forEach(([x, y]) => { b += F.dot(X(x), Y(y), { r: 3.5, fill: INK }); });
        return F.svg(w, h, b, { label: 'graph' });
    }
    /** A straight line through the origin, clipped to the plotting box. */
    function lineTo(slope, xmax, ymax) {
        const x = Math.min(xmax, ymax / slope);
        return [[0, 0], [x, x * slope]];
    }

    /** The shape of an I–V graph in all four quadrants: 'resistor', 'filament' or 'diode'. */
    function shape(kind, k = 1) {
        const cx = 70, cy = 62, sx = 54, sy = 48;
        let b = F.line(cx - sx - 6, cy, cx + sx + 6, cy, { width: 1.4 }) + F.line(cx, cy + sy + 6, cx, cy - sy - 6, { width: 1.4 });
        b += F.text(cx + sx + 8, cy + 4, 'V', { anchor: 'start', size: 12, italic: true }) + F.text(cx + 6, cy - sy - 2, 'I', { anchor: 'start', size: 12, italic: true });
        const pts = [];
        for (let i = -40; i <= 40; i++) {
            const v = i / 40;
            let y;
            if (kind === 'resistor') y = v * 0.8 * k;
            else if (kind === 'filament') y = Math.sign(v) * Math.pow(Math.abs(v), 0.45) * 0.85 * k;
            else y = v < 0.45 ? 0 : ((v - 0.45) / (0.32 / k)) ** 2;
            if (Math.abs(y) <= 1.0001) pts.push([cx + v * sx, cy - y * sy]);
        }
        b += F.poly(pts, { open: true, stroke: ACCENT, width: 2.4 });
        return F.svg(150, 126, b, { label: 'I–V graph shape' });
    }

    /** A small table drawn in SVG (prints the same everywhere). */
    function svgTable(head, rows, colW = 64) {
        const rh = 20, w = colW * head.length + 2, h = rh * (rows.length + 1) + 2;
        let b = F.rect(1, 1, w - 2, rh, { fill: FILL, stroke: 'none' });
        [head, ...rows].forEach((r, i) => r.forEach((c, j) => { b += F.text(1 + colW * j + colW / 2, 1 + rh * i + 14, String(c), { size: 12, bold: i === 0 }); }));
        for (let i = 0; i <= rows.length + 1; i++) b += F.line(1, 1 + rh * i, w - 1, 1 + rh * i, { width: 1 });
        for (let j = 0; j <= head.length; j++) b += F.line(1 + colW * j, 1, 1 + colW * j, h - 1, { width: 1 });
        return F.svg(w, h, b, { label: 'table of readings' });
    }

    /** Ohm's-law triangle. */
    function triangle() {
        let b = F.poly([[80, 8], [150, 118], [10, 118]], { fill: '#fffaf0', stroke: INK, width: 2 });
        b += F.line(38, 74, 122, 74, { width: 2 }) + F.line(80, 74, 80, 118, { width: 2 });
        b += F.text(80, 60, 'V', { size: 24, bold: true }) + F.text(57, 106, 'I', { size: 22, bold: true }) + F.text(103, 106, 'R', { size: 22, bold: true });
        return F.svg(160, 126, b, { label: "Ohm's law triangle" });
    }

    /** Wires of different length and thickness, drawn as rods. */
    function rod(len, thick, label) {
        const x0 = 10, y = 26, w = len, h = thick;
        let b = F.rect(x0, y - h / 2, w, h, { fill: '#f6ad55', stroke: INK, width: 1.2 }) + F.ellipse(x0 + w, y, Math.max(2, h / 4), h / 2, { fill: '#dd6b20', stroke: INK, width: 1.2 });
        b += F.text(x0 + w / 2, y + h / 2 + 16, label, { size: 11 });
        return F.svg(Math.max(len + 30, 130), 60 + Math.max(0, thick - 20), b, { label: 'wire' });
    }

    // ── Conceptual question bank ─────────────────────────────────────────
    const CONCEPTS = [
        { q: 'What is the unit of resistance?', a: 'the ohm (Ω)', w: ['the volt (V)', 'the ampere (A)', 'the coulomb (C)'] },
        { q: 'The voltage across a resistor stays the same, but its resistance is made larger. What happens to the current?', a: 'It gets smaller.', w: ['It gets larger.', 'It stays the same.', 'It drops to exactly zero.'] },
        { q: 'Why does a wire get warm when a current flows through it?', a: 'Moving electrons bump into the vibrating atoms of the metal and give them energy.', w: ['Some of the electrons are used up and turn into heat.', 'The voltage leaks out through the insulation.', 'The plastic coating rubs against the metal.'] },
        { q: 'Two copper wires have the same length. One is thicker. Which has less resistance?', a: 'the thicker wire', w: ['the thinner wire', 'They have the same resistance.', 'It depends on the voltage.'] },
        { q: 'Two copper wires have the same thickness. One is longer. Which has more resistance?', a: 'the longer wire', w: ['the shorter wire', 'They have the same resistance.', 'It depends on the current.'] },
        { q: 'A metal wire is heated. What usually happens to its resistance?', a: 'It increases.', w: ['It decreases.', 'It stays exactly the same.', 'It becomes zero.'] },
        { q: "Ohm's law says that for a resistor kept at a constant temperature…", a: 'the current is directly proportional to the voltage.', w: ['the current is inversely proportional to the voltage.', 'the current is always equal to the voltage.', 'the resistance is proportional to the current.'] },
        { q: 'How many ohms are in 1 kΩ?', a: '1000 Ω', w: ['100 Ω', '0.001 Ω', '1,000,000 Ω'] },
        { q: 'A resistor has a resistance of 1 Ω. What does that mean?', a: 'A voltage of 1 V drives a current of 1 A through it.', w: ['1 C of charge passes through it every second.', 'It gives each coulomb 1 J of energy.', 'It allows exactly 1 A to flow, whatever the voltage.'] },
        { q: 'Which part is used to change the resistance in a circuit, as in a light dimmer or a volume knob?', a: 'a variable resistor', w: ['a fuse', 'an ammeter', 'a cell'] },
        { q: 'The voltage across a fixed resistor is doubled. What happens to the current?', a: 'It doubles.', w: ['It halves.', 'It stays the same.', 'It becomes four times as big.'] },
        { q: 'A current of 2 A flows into a resistor. What current flows out of the other end?', a: '2 A — the current is the same on both sides.', w: ['Less than 2 A — the resistor uses some of the current up.', 'More than 2 A — the resistor speeds the charges up.', '0 A — the resistor stops the current.'] },
        { q: 'Which of these is NOT something that changes the resistance of a metal wire?', a: 'the color of its plastic coating', w: ['its length', 'its thickness', 'its temperature'] },
        { q: 'Why are the wires in a house made of copper?', a: 'Copper has a very low resistance, so little energy is wasted as heat.', w: ['Copper has a high resistance, which keeps the current safe.', 'Copper is an insulator, so it cannot shock you.', 'Copper stores charge for later.'] },
        { q: 'Which of these has the highest resistance?', a: 'a rubber band', w: ['a copper wire', 'a steel nail', 'an aluminum foil strip'] },
        { q: 'A good electrical conductor has…', a: 'a low resistance.', w: ['a high resistance.', 'no electrons at all.', 'no voltage across it ever.'] },
        { q: 'Which formula is the same as Ohm’s law V = IR?', a: 'I = V ÷ R', w: ['I = R ÷ V', 'R = I ÷ V', 'V = I ÷ R'] },
        { q: 'A diode is connected the "wrong way round" (reverse direction) to a small battery. What current flows?', a: 'almost none', w: ['a very large current', 'the same current as the forward direction', 'half the forward current'] },
    ];

    CA.register({
        id: 4,

        tutorial: [
            {
                h: 'What is resistance?',
                html: R`
                <p>Push water through a wide garden hose and it gushes out. Push it through a thin drinking straw and only a trickle gets
                   through, even if you push just as hard. The straw <em>resists</em> the flow. Wires and gadgets do the same thing to
                   electric current. <strong>Resistance</strong> is how strongly something opposes (fights against) the flow of charge.</p>
                <p><strong>Why does anything resist?</strong> A metal is made of atoms packed in a regular pattern, with free electrons
                   drifting between them. When a voltage pushes the electrons along, they keep crashing into the atoms, which are always
                   jiggling. Each crash slows the electrons and hands energy to the atoms, which jiggle harder — so the wire
                   <strong>heats up</strong>. Think of running down a crowded school hallway: the more people (and the more they wander
                   about), the harder it is to get through.</p>
                <p>Resistance is measured in <strong>ohms</strong>, symbol \(\Omega\) (the Greek letter omega), named after the German
                   teacher Georg Ohm, who measured it carefully in the 1820s.</p>
                <table>
                    <tr><th>Object</th><th>Typical resistance</th></tr>
                    <tr><td>1 m of copper house wire</td><td>about 0.01 Ω</td></tr>
                    <tr><td>kettle heating element</td><td>about 10 Ω</td></tr>
                    <tr><td>toaster element</td><td>about 15–20 Ω</td></tr>
                    <tr><td>glowing 60 W light bulb filament</td><td>about 240 Ω</td></tr>
                    <tr><td>human body, dry skin, hand to hand</td><td>about 100,000 Ω (100 kΩ)</td></tr>
                    <tr><td>a rubber glove</td><td>more than 1,000,000,000,000 Ω</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> A big resistance means only a small current flows for a given voltage.
                   Resistance does <em>not</em> use up current: the same current comes out of a resistor as goes in. What the
                   resistor takes is <em>energy</em>, which it turns into heat (and sometimes light).</div>`,
            },
            {
                h: "Ohm's law: V = IR",
                html: R`
                <p>Georg Ohm discovered that for a metal wire kept at the same temperature, if you double the voltage, the current
                   doubles; triple the voltage and the current triples. The current is <strong>directly proportional</strong> to the
                   voltage. The resistance is the number that links them:</p>
                <div class="ca-formula">\[ V = I\,R \qquad\quad I = \frac{V}{R} \qquad\quad R = \frac{V}{I} \]</div>
                <p>with \(V\) in volts (V), \(I\) in amperes (A) and \(R\) in ohms (\(\Omega\)). The middle form says it all:
                   <em>more push (voltage) → more current; more resistance → less current</em>.</p>
                ${F.row(F.cap(triangle(), 'cover the one you want'))}
                <p><strong>The triangle trick.</strong> Cover the quantity you want with your finger. Cover \(V\): you see \(I\) next to
                   \(R\), so \(V=IR\). Cover \(I\): you see \(V\) over \(R\), so \(I=\frac{V}{R}\). Cover \(R\): \(R=\frac{V}{I}\).</p>
                <table>
                    <tr><th>Want</th><th>Know</th><th>Example</th></tr>
                    <tr><td>current \(I\)</td><td>\(V\), \(R\)</td><td>12 V across 4 Ω: \(I=\frac{12}{4}=3\) A</td></tr>
                    <tr><td>voltage \(V\)</td><td>\(I\), \(R\)</td><td>0.5 A through 20 Ω: \(V=0.5\times20=10\) V</td></tr>
                    <tr><td>resistance \(R\)</td><td>\(V\), \(I\)</td><td>6 V drives 0.25 A: \(R=\frac{6}{0.25}=24\ \Omega\)</td></tr>
                </table>
                <div class="ca-tip"><strong>One ohm</strong> is the resistance that lets a voltage of 1 V drive a current of 1 A.
                   So you can read \(R\) as "how many volts it takes to push each amp through".</div>
                <div class="ca-warn"><strong>Common mistake:</strong> writing \(I = \frac{R}{V}\). Sense-check: a bigger resistance must
                   give a <em>smaller</em> current, so \(R\) belongs on the bottom.</div>`,
            },
            {
                h: 'Milli and kilo: units that fit',
                html: R`
                <p>Electronics uses tiny currents and big resistances, so we use prefixes, just like millimeters and kilometers:</p>
                <table>
                    <tr><th>Prefix</th><th>Means</th><th>Example</th></tr>
                    <tr><td>milli (m)</td><td>\(\div 1000\)</td><td>25 mA = 0.025 A</td></tr>
                    <tr><td>micro (µ)</td><td>\(\div 1{,}000{,}000\)</td><td>40 µA = 0.000 04 A</td></tr>
                    <tr><td>kilo (k)</td><td>\(\times 1000\)</td><td>4.7 kΩ = 4700 Ω</td></tr>
                    <tr><td>mega (M)</td><td>\(\times 1{,}000{,}000\)</td><td>2 MΩ = 2,000,000 Ω</td></tr>
                </table>
                <p><strong>Example.</strong> A 2.2 kΩ resistor carries 5 mA. Convert first: \(R=2200\ \Omega\), \(I=0.005\) A. Then
                   \(V=IR=0.005\times2200=11\) V.</p>
                <div class="ca-tip"><strong>A handy shortcut.</strong> milliamps \(\times\) kilohms gives volts straight away, because
                   the "thousandth" and the "thousand" cancel: \(5\text{ mA}\times2.2\text{ k}\Omega=11\) V. In the same way
                   volts \(\div\) kilohms gives milliamps: \(9\text{ V}\div 3\text{ k}\Omega = 3\) mA.</div>
                <div class="ca-warn"><strong>Mixing units</strong> is the number-one source of silly answers. 9 V across a 3 kΩ
                   resistor is <em>not</em> 3 A — that would melt it! It is 3 <em>milli</em>amps.</div>`,
            },
            {
                h: 'Measuring resistance in the lab',
                html: R`
                <p>You cannot see resistance, but you can find it with two meters you already know:</p>
                ${F.row(F.cap(EL.loop({ top: [{ t: 'resistor', label: 'R', across: 'V' }], bottom: [{ t: 'battery' }], right: ['ammeter'], left: [{ t: 'variable', label: '' }] }), 'ammeter in series, voltmeter across R'))}
                <ul>
                    <li>The <strong>ammeter</strong> goes <em>in series</em> (in the loop) to measure the current through the resistor.</li>
                    <li>The <strong>voltmeter</strong> goes <em>across</em> (in parallel with) the resistor to measure the voltage across it.</li>
                    <li>The <strong>variable resistor</strong> lets you change the current, so you can take several readings.</li>
                </ul>
                <p>Then \(R=\frac{V}{I}\) for each pair of readings. For a fixed resistor every row gives the same answer:</p>
                <table>
                    <tr><th>V (V)</th><th>1.0</th><th>2.0</th><th>3.0</th><th>4.0</th></tr>
                    <tr><td>I (A)</td><td>0.05</td><td>0.10</td><td>0.15</td><td>0.20</td></tr>
                    <tr><td>R = V ÷ I (Ω)</td><td>20</td><td>20</td><td>20</td><td>20</td></tr>
                </table>
                <div class="ca-tip">A real experiment gives slightly different values in each row, so scientists take the
                   <strong>average</strong>, or better, plot a graph (next section). Switch off between readings so the resistor
                   does not heat up — heating changes the resistance.</div>`,
            },
            {
                h: 'I–V graphs: the fingerprint of a component',
                html: R`
                <p>Plot current \(I\) (up) against voltage \(V\) (across) and you get a component's <strong>I–V graph</strong>.
                   The shape tells you how it behaves.</p>
                ${F.row(F.cap(graph({ xmax: 6, xstep: 1, ymax: 0.6, ystep: 0.1, xlab: 'V (V)', ylab: 'I (A)', curves: [{ pts: lineTo(0.1, 6, 0.6), label: 'A' }, { pts: lineTo(0.05, 6, 0.6), label: 'B', color: '#3182ce' }] }), 'two resistors'))}
                <p>For a <strong>fixed resistor</strong> the graph is a <strong>straight line through the origin</strong>: \(I\) is
                   proportional to \(V\). Any point gives \(R\). Line A passes through (4 V, 0.4 A), so \(R_A=\frac{4}{0.4}=10\ \Omega\).
                   Line B passes through (4 V, 0.2 A), so \(R_B=20\ \Omega\).</p>
                <div class="ca-key"><strong>Key idea.</strong> On an \(I\)-against-\(V\) graph, a <strong>steeper</strong> line means
                   more current for each volt — a <strong>smaller</strong> resistance. (The slope is \(\frac{I}{V}=\frac{1}{R}\).)
                   If the axes are swapped (\(V\) up, \(I\) across), it is the other way round: steeper means bigger resistance.
                   Always read the axis labels first!</div>
                <p>Not every component is so simple. Components that obey Ohm's law (straight line through the origin) are called
                   <strong>ohmic</strong>; the others are <strong>non-ohmic</strong>:</p>
                ${F.row(F.cap(shape('resistor'), 'fixed resistor'), F.cap(shape('filament'), 'filament lamp'), F.cap(shape('diode'), 'diode'))}
                <ul>
                    <li><strong>Filament lamp:</strong> the curve bends over. As the current grows the thin tungsten wire gets
                        white hot, its atoms vibrate harder, and its resistance <em>rises</em>. It works the same in both directions.</li>
                    <li><strong>Diode:</strong> almost no current until about 0.6 V, then the current shoots up. Turn it round and
                        (almost) no current flows at all — a diode is a one-way valve for current. LEDs are diodes that glow.</li>
                </ul>
                <div class="ca-warn">For a non-ohmic part you can still find the resistance <em>at a point</em> with \(R=\frac{V}{I}\),
                   but the answer is different at different points. Don't use the slope of a curve as the resistance.</div>`,
            },
            {
                h: 'What decides the resistance of a wire?',
                html: R`
                <p>Four things decide how much a wire resists. The water-pipe picture explains each one.</p>
                ${F.row(F.cap(rod(70, 22, 'short and thick'), 'low resistance'), F.cap(rod(200, 8, 'long and thin'), 'high resistance'))}
                <table>
                    <tr><th>Factor</th><th>Effect</th><th>Why</th></tr>
                    <tr><td><strong>Length</strong> \(L\)</td><td>longer → more resistance (\(R\propto L\))</td><td>more atoms to crash into on the way; twice the length, twice the obstacles</td></tr>
                    <tr><td><strong>Thickness</strong> (cross-sectional area \(A\))</td><td>thicker → less resistance (\(R\propto\frac1A\))</td><td>a wider "road" lets more electrons through side by side</td></tr>
                    <tr><td><strong>Material</strong></td><td>copper, silver: low; nichrome: high</td><td>some metals have more free electrons and fewer obstacles</td></tr>
                    <tr><td><strong>Temperature</strong></td><td>hotter metal → more resistance</td><td>hot atoms jiggle harder and get in the way more</td></tr>
                </table>
                <p><strong>Proportional reasoning.</strong> A wire has resistance 6 Ω.</p>
                <ul>
                    <li>Same wire, 3 times as long: \(3\times6=18\ \Omega\).</li>
                    <li>Same length, twice the cross-sectional area: \(6\div2=3\ \Omega\).</li>
                    <li>Same length, twice the <em>diameter</em>: the area of a circle grows with the <em>square</em> of the diameter,
                        so the area is \(2^2=4\) times bigger and \(R=6\div4=1.5\ \Omega\).</li>
                </ul>
                <div class="ca-warn"><strong>Diameter is not area.</strong> Doubling the diameter (or radius) multiplies the area by 4,
                   not 2. Tripling it multiplies the area by 9.</div>
                <div class="ca-tip">To combine changes, multiply the factors: twice as long <em>and</em> twice as thick across (diameter)
                   gives \(R\times2\div4=\frac{R}{2}\).</div>`,
            },
            {
                h: 'Resistivity: R = ρL/A',
                html: R`
                <p>Length and area are about the <em>shape</em> of a wire. The <strong>material</strong> is described by one number, its
                   <strong>resistivity</strong> \(\rho\) (the Greek letter rho). Putting all three together:</p>
                <div class="ca-formula">\[ R = \frac{\rho\,L}{A} \]</div>
                <p>In science units \(L\) is in meters, \(A\) in square meters and \(\rho\) in ohm-meters (\(\Omega\cdot\text{m}\)).
                   Real wires are thin, so their areas are tiny in m². A friendlier choice is to measure \(A\) in mm² and \(\rho\) in
                   \(\Omega\cdot\text{mm}^2/\text{m}\) — then \(L\) stays in meters and the numbers are pleasant. Because
                   \(1\text{ mm}^2 = 10^{-6}\text{ m}^2\), a resistivity of \(1.7\times10^{-8}\ \Omega\cdot\text{m}\) is the same as
                   \(0.017\ \Omega\cdot\text{mm}^2/\text{m}\).</p>
                <table>
                    <tr><th>Material</th><th>\(\rho\) in \(\Omega\cdot\text{m}\)</th><th>\(\rho\) in \(\Omega\cdot\text{mm}^2/\text{m}\)</th><th>Used for</th></tr>
                    <tr><td>silver</td><td>\(1.6\times10^{-8}\)</td><td>0.016</td><td>best conductor, too expensive for wiring</td></tr>
                    <tr><td>copper</td><td>\(1.7\times10^{-8}\)</td><td>0.017</td><td>house wiring, cables</td></tr>
                    <tr><td>aluminum</td><td>\(2.8\times10^{-8}\)</td><td>0.028</td><td>overhead power lines (light!)</td></tr>
                    <tr><td>tungsten</td><td>\(5.6\times10^{-8}\)</td><td>0.056</td><td>bulb filaments (melts at 3400 °C)</td></tr>
                    <tr><td>nichrome</td><td>\(1.1\times10^{-6}\)</td><td>1.1</td><td>heating elements in toasters and hair dryers</td></tr>
                </table>
                <p><strong>Example.</strong> 2 m of nichrome wire with cross-sectional area 0.5 mm²:
                   \(R=\frac{1.1\times2}{0.5}=4.4\ \Omega\). The same piece in copper: \(R=\frac{0.017\times2}{0.5}=0.068\ \Omega\) —
                   about 65 times less. That is why heaters use nichrome and the cord that feeds them uses copper: the element gets
                   red hot while the cord stays cool.</p>
                <div class="ca-tip">Rearrange like any formula: \(L=\frac{RA}{\rho}\) and \(A=\frac{\rho L}{R}\). If you are given a
                   diameter \(d\), find the area first: \(A=\frac{\pi d^2}{4}\).</div>`,
            },
            {
                h: 'Variable resistors, conductors and insulators',
                html: R`
                <p>A <strong>variable resistor</strong> (rheostat) has a sliding contact on a coil of resistance wire. Sliding it changes
                   the length of wire the current must pass through — and so the resistance (longer path → more resistance → less current).
                   Volume knobs, light dimmers, the speed trigger of a power drill and the throttle of an electric scooter all work this way.</p>
                ${F.row(EL.legend(['resistor', 'variable', 'bulb', 'diode', 'ammeter', 'voltmeter']))}
                <p>Resistance also explains <strong>conductors and insulators</strong> from lesson 1. They are the two ends of one scale:</p>
                <table>
                    <tr><th>Very low resistance</th><th>In between</th><th>Enormous resistance</th></tr>
                    <tr><td>conductors: silver, copper, aluminum</td><td>graphite (pencil "lead"), nichrome, salty water, the human body</td><td>insulators: rubber, plastic, glass, dry air</td></tr>
                </table>
                <div class="ca-warn"><strong>Safety.</strong> Your body's resistance falls a lot when your skin is wet, so the same
                   voltage drives a much bigger, more dangerous current (\(I=\frac{V}{R}\)). Never touch switches with wet hands.</div>
                <div class="ca-tip"><strong>Did you know?</strong> Some materials cooled to very low temperatures (around −270 °C for many
                   metals) lose <em>all</em> their resistance and become <strong>superconductors</strong>. MRI scanners in hospitals
                   use superconducting coils to make huge magnetic fields without wasting energy as heat.</div>`,
            },
        ],

        summary: [
            { topic: 'Resistance', points: [
                'Opposition to current; measured in ohms (Ω).',
                'Electrons collide with vibrating atoms → the wire heats up.',
                'A resistor takes energy, not current: the same current goes in and out.',
            ] },
            { topic: "Ohm's law", points: [
                R`\(V=IR\), \(I=\frac{V}{R}\), \(R=\frac{V}{I}\).`,
                'Convert mA → A and kΩ → Ω first, or use mA × kΩ = V.',
                'Measure with an ammeter in series and a voltmeter across.',
            ] },
            { topic: 'I–V graphs', points: [
                'Fixed resistor: straight line through the origin (ohmic).',
                R`\(I\) against \(V\): steeper line = smaller resistance.`,
                'Filament lamp: curve bends — resistance rises as it heats. Diode: one way only.',
            ] },
            { topic: 'What changes R', points: [
                R`Longer → more; thicker → less; \(R=\frac{\rho L}{A}\).`,
                'Double diameter → 4× area → ¼ of the resistance.',
                'Hotter metal → more resistance. Variable resistors change the length used.',
            ] },
        ],

        examples: [
            {
                title: 'Finding the current',
                q: R`A toaster element has a resistance of 16 Ω and is plugged into a 120 V outlet. What current flows through it?`,
                fig: ohmFig(CTX[3], { R: '16 Ω', V: '120 V', A: '?' }),
                steps: [
                    R`We want \(I\) and know \(V\) and \(R\), so use \(I=\frac{V}{R}\).`,
                    R`\(I=\frac{120\text{ V}}{16\ \Omega}=7.5\text{ A}\).`,
                    R`Sense-check: a toaster on a 15 A household circuit drawing 7.5 A is reasonable.`,
                ],
                answer: '7.5 A',
            },
            {
                title: 'Milliamps and kilohms',
                q: R`A current of 25 mA flows through a 2.2 kΩ resistor. What is the voltage across the resistor?`,
                steps: [
                    R`Convert: \(I=25\text{ mA}=0.025\text{ A}\) and \(R=2.2\text{ k}\Omega=2200\ \Omega\).`,
                    R`\(V=IR=0.025\times2200=55\text{ V}\).`,
                    R`Shortcut check: \(25\text{ mA}\times2.2\text{ k}\Omega=55\text{ V}\). ✓`,
                ],
                answer: '55 V',
            },
            {
                title: 'Resistance from meter readings',
                q: R`In the circuit, the voltmeter reads 4.5 V and the ammeter reads 0.15 A. Find the resistance of the bulb.`,
                fig: EL.loop({ top: [{ t: 'bulb', label: 'L', across: '4.5 V' }], bottom: [{ t: 'battery' }], right: [{ t: 'ammeter', label: '0.15 A' }] }),
                steps: [
                    R`The voltmeter is across the bulb, so the voltage across the bulb is 4.5 V. The ammeter is in series, so the current through the bulb is 0.15 A.`,
                    R`\(R=\frac{V}{I}=\frac{4.5}{0.15}=30\ \Omega\).`,
                ],
                answer: '30 Ω',
            },
            {
                title: 'Reading an I–V graph',
                q: R`The graph shows the I–V lines for two resistors, P and Q. Find the resistance of each, and say which line belongs to the bigger resistance.`,
                fig: graph({ xmax: 10, xstep: 2, ymax: 0.5, ystep: 0.1, xlab: 'V (V)', ylab: 'I (A)', curves: [{ pts: lineTo(0.05, 10, 0.5), label: 'P' }, { pts: lineTo(0.02, 10, 0.5), label: 'Q', color: '#3182ce' }] }),
                steps: [
                    R`Choose points where each line crosses grid lines exactly. P passes through (6 V, 0.3 A); Q passes through (10 V, 0.2 A).`,
                    R`\(R_P=\frac{6}{0.3}=20\ \Omega\) and \(R_Q=\frac{10}{0.2}=50\ \Omega\).`,
                    R`Q is the less steep line and has the bigger resistance: with \(I\) up and \(V\) across, less steep means less current per volt.`,
                ],
                answer: R`\(R_P=20\ \Omega\), \(R_Q=50\ \Omega\); Q is bigger.`,
            },
            {
                title: 'Changing length and thickness',
                q: R`A copper wire has a resistance of 12 Ω. A second copper wire is 3 times as long and has twice the diameter. What is its resistance?`,
                steps: [
                    R`Three times as long: resistance \(\times3\).`,
                    R`Twice the diameter: the area is \(2^2=4\) times as big, so resistance \(\div4\).`,
                    R`\(R=12\times\frac{3}{4}=9\ \Omega\).`,
                ],
                answer: '9 Ω',
            },
            {
                title: 'Designing a heating element',
                q: R`A heater needs an element of resistance 11 Ω. It is made from nichrome wire (\(\rho=1.1\ \Omega\cdot\text{mm}^2/\text{m}\)) with a cross-sectional area of 0.2 mm². What length of wire is needed? What current will it draw from a 120 V outlet?`,
                steps: [
                    R`Rearrange \(R=\frac{\rho L}{A}\): \(L=\frac{RA}{\rho}\).`,
                    R`\(L=\frac{11\times0.2}{1.1}=2\text{ m}\).`,
                    R`\(I=\frac{V}{R}=\frac{120}{11}\approx10.9\text{ A}\).`,
                ],
                answer: '2 m of wire; about 10.9 A',
            },
        ],

        practice: [
            // ── Level 1 ──
            {
                id: 'ohm-find-i', name: "Ohm's law: find the current", level: 1,
                gen(rng) {
                    const c = rng.pick(CTX), { V, I, R: Rr } = until(rng, c.make);
                    const t = rng.int(0, 2);
                    const q = t === 0 ? R`${cap(c.w)} has a resistance of ${f(Rr)} Ω. It is connected to a ${c.src === 'ac' ? '120 V wall outlet' : `${f(V)} V battery`}. What current flows through it?`
                        : t === 1 ? R`A voltage of ${f(V)} V is applied across ${c.w} with resistance ${f(Rr)} Ω. Find the current.`
                            : R`What does the ammeter read when ${c.w} of resistance ${f(Rr)} Ω is connected to ${c.src === 'ac' ? 'the 120 V outlet' : `the ${f(V)} V battery`} as shown?`;
                    return mk(q, num(I, 'A'), R`\(I=\frac{V}{R}=\frac{${f(V)}${uV}}{${f(Rr)}${Ω}}=${f(I)}${uA}\).`,
                        { V, R: Rr, ask: 'I', labels: [`${f(V)} V`, `${f(Rr)} Ω`] }, ohmFig(c, { R: `${f(Rr)} Ω`, V: `${f(V)} V`, A: '?' }));
                },
            },
            {
                id: 'ohm-find-v', name: "Ohm's law: find the voltage", level: 1,
                gen(rng) {
                    const c = rng.pick(CTX.filter(x => x.src === 'battery')), { V, I, R: Rr } = until(rng, c.make);
                    const t = rng.int(0, 2);
                    const q = t === 0 ? R`A current of ${f(I)} A flows through ${c.w} with a resistance of ${f(Rr)} Ω. What is the voltage across it?`
                        : t === 1 ? R`${cap(c.w)} has resistance ${f(Rr)} Ω. What voltage is needed to drive a current of ${f(I)} A through it?`
                            : R`The ammeter reads ${f(I)} A and the resistance of ${c.w.replace(/^an? /, 'the ')} is ${f(Rr)} Ω. What does the voltmeter read?`;
                    return mk(q, num(V, 'V'), R`\(V=IR=${f(I)}\times${f(Rr)}=${f(V)}${uV}\).`,
                        { I, R: Rr, ask: 'V', labels: [`${f(I)} A`, `${f(Rr)} Ω`] }, ohmFig(c, { R: `${f(Rr)} Ω`, V: '', A: `${f(I)} A`, across: 'V = ?' }));
                },
            },
            {
                id: 'ohm-find-r', name: "Ohm's law: find the resistance", level: 1,
                gen(rng) {
                    const c = rng.pick(CTX), { V, I, R: Rr } = until(rng, c.make);
                    const t = rng.int(0, 2);
                    const q = t === 0 ? R`${cap(c.w)} draws a current of ${f(I)} A from a ${f(V)} V supply. What is its resistance?`
                        : t === 1 ? R`When ${c.w} is connected to ${c.src === 'ac' ? 'a 120 V outlet' : `a ${f(V)} V battery`}, the ammeter reads ${f(I)} A. Find the resistance.`
                            : R`A current of ${f(I)} A flows when ${f(V)} V is across ${c.w}. What is its resistance?`;
                    return mk(q, num(Rr, 'Ω'), R`\(R=\frac{V}{I}=\frac{${f(V)}}{${f(I)}}=${f(Rr)}${Ω}\).`,
                        { V, I, ask: 'R', labels: [`${f(V)} V`, `${f(I)} A`] }, ohmFig(c, { R: 'R = ?', V: `${f(V)} V`, A: `${f(I)} A` }));
                },
            },
            {
                id: 'resistance-concepts', name: 'Resistance ideas', level: 1,
                gen(rng) {
                    const k = rng.pick(CONCEPTS);
                    return mk(k.q, CA.mc(rng, k.a, k.w), R`${k.a}`, { mc: true });
                },
            },
            // ── Level 2 ──
            {
                id: 'ohm-prefixes', name: "Ohm's law with mA and kΩ", level: 2,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind <= 2) {
                        const { Rk, ImA, V } = until(rng, r => {
                            const Rk = r.pick([1, 1.5, 2, 2.2, 2.5, 3, 3.3, 4, 4.7, 5, 6, 6.8, 8, 10, 12, 15, 20, 22, 33, 47]), ImA = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 20]);
                            const V = CA.round(Rk * ImA, 6);
                            return V >= 1 && V <= 60 && nice(V, 2) ? { Rk, ImA, V } : null;
                        });
                        const part = rng.pick(['resistor', 'resistor in a radio', 'resistor in a game controller', 'resistor on a breadboard', 'sensor resistor']);
                        if (kind === 0) return mk(R`A ${part} of ${f(Rk)} kΩ has ${f(V)} V across it. What current flows through it, in mA?`, num(ImA, 'mA'),
                            R`\(I=\frac{V}{R}=\frac{${f(V)}}{${f(Rk * 1000)}}=${f(ImA / 1000)}${uA}=${f(ImA)}${umA}\) (or volts ÷ kilohms = milliamps).`, { V, Rk, ask: 'ImA' });
                        if (kind === 1) return mk(R`A current of ${f(ImA)} mA flows through a ${f(Rk)} kΩ ${part}. What is the voltage across it?`, num(V, 'V'),
                            R`\(V=IR=${f(ImA / 1000)}\times${f(Rk * 1000)}=${f(V)}${uV}\) (mA × kΩ = V).`, { ImA, Rk, ask: 'V' });
                        const inOhm = rng.bool();
                        return mk(R`A ${part} carries ${f(ImA)} mA when the voltage across it is ${f(V)} V. What is its resistance, in ${inOhm ? 'ohms (Ω)' : 'kilohms (kΩ)'}?`,
                            num(inOhm ? Rk * 1000 : Rk, inOhm ? 'Ω' : 'kΩ'),
                            R`\(R=\frac{V}{I}=\frac{${f(V)}}{${f(ImA / 1000)}}=${f(Rk * 1000)}${Ω}=${f(Rk)}${kΩ}\).`, { V, ImA, ask: inOhm ? 'R' : 'Rk' });
                    }
                    if (kind === 3) {
                        const { Ro, V, ImA } = until(rng, r => {
                            const Ro = r.pick([100, 150, 200, 220, 250, 300, 330, 400, 470, 500, 600, 680, 750, 1200]), V = r.pick([1.5, 3, 4.5, 5, 6, 9, 12]);
                            const ImA = V / Ro * 1000;
                            return nice(ImA, 2) ? { Ro, V, ImA: CA.round(ImA, 6) } : null;
                        });
                        return mk(R`A ${f(V)} V battery is connected across a ${f(Ro)} Ω resistor. What current flows, in milliamps (mA)?`, num(ImA, 'mA'),
                            R`\(I=\frac{${f(V)}}{${f(Ro)}}=${f(ImA / 1000)}${uA}=${f(ImA)}${umA}\).`, { V, R: Ro, ask: 'ImA' });
                    }
                    const Rk = rng.pick([100, 120, 150, 200, 240, 300, 400, 500, 600]);
                    const ImA = 120 / Rk;
                    return mk(R`The resistance of a person's dry skin, hand to hand, can be about ${f(Rk)} kΩ. What current would flow through them if they touched 120 V? Answer in mA.`,
                        num(ImA, 'mA'), R`\(I=\frac{120\text{ V}}{${f(Rk)}${kΩ}}=${f(ImA)}${umA}\). (Wet skin has far less resistance, which is why water and electricity are so dangerous.)`, { V: 120, Rk, ask: 'ImA' });
                },
            },
            {
                id: 'meter-readings', name: 'Reading the meters', level: 2,
                gen(rng) {
                    const comp = rng.pick([{ t: 'resistor', n: 'the resistor', l: 'R' }, { t: 'bulb', n: 'the bulb', l: 'L' }, { t: 'resistor', n: 'component X', l: 'X' }, { t: 'bulb', n: 'the lamp', l: 'lamp' }]);
                    const useMA = rng.bool(0.35);
                    const { V, I, Rr } = until(rng, r => {
                        const Rr = useMA ? r.pick([50, 60, 75, 100, 120, 150, 200, 250, 300, 400, 500]) : r.pick(LAB_R.filter(x => x <= 60));
                        const I = useMA ? r.pick([0.01, 0.02, 0.025, 0.03, 0.04, 0.05, 0.06, 0.08]) : r.pick(LAB_I);
                        const V = CA.round(Rr * I, 6);
                        return V >= 0.5 && V <= 24 && nice(V, 2) ? { V, I, Rr } : null;
                    });
                    const Itxt = useMA ? `${f(I * 1000)} mA` : `${f(I)} A`;
                    const ask = rng.pick(['R', 'R', 'I', 'V']);
                    const labs = { R: ask === 'R' ? `${comp.l}` : `${comp.l} = ${f(Rr)} Ω`, A: ask === 'I' ? '?' : Itxt, V: ask === 'V' ? '?' : `${f(V)} V` };
                    const fig = EL.loop({ top: [{ t: comp.t, label: labs.R, across: labs.V }], bottom: [{ t: 'battery' }], right: [{ t: 'ammeter', label: labs.A }] });
                    if (ask === 'R') return mk(R`In the circuit shown, the voltmeter reads ${f(V)} V and the ammeter reads ${Itxt}. What is the resistance of ${comp.n}?`, num(Rr, 'Ω'),
                        R`${useMA ? R`Convert: ${Itxt} \(=${f(I)}${uA}\). ` : ''}\(R=\frac{V}{I}=\frac{${f(V)}}{${f(I)}}=${f(Rr)}${Ω}\).`, { V, I, ask: 'R', labels: [`${f(V)} V`, Itxt] }, fig);
                    if (ask === 'I') return mk(R`${cap(comp.n)} has a resistance of ${f(Rr)} Ω and the voltmeter reads ${f(V)} V. What does the ammeter read, in ${useMA ? 'mA' : 'A'}?`,
                        num(useMA ? I * 1000 : I, useMA ? 'mA' : 'A'), R`\(I=\frac{V}{R}=\frac{${f(V)}}{${f(Rr)}}=${f(I)}${uA}\)${useMA ? R`\(=${f(I * 1000)}${umA}\)` : ''}.`, { V, R: Rr, ask: useMA ? 'ImA' : 'I', labels: [`${f(V)} V`, `${f(Rr)} Ω`] }, fig);
                    return mk(R`${cap(comp.n)} has a resistance of ${f(Rr)} Ω and the ammeter reads ${Itxt}. What does the voltmeter read?`, num(V, 'V'),
                        R`\(V=IR=${f(I)}\times${f(Rr)}=${f(V)}${uV}\).`, { I, R: Rr, ask: 'V', labels: [Itxt, `${f(Rr)} Ω`] }, fig);
                },
            },
            {
                id: 'iv-graph-read', name: 'Reading an I–V graph', level: 2,
                gen(rng) {
                    const mA = rng.bool(0.35);
                    const g = until(rng, r => {
                        const xstep = r.pick([1, 2, 5, 0.5]), nx = r.pick([5, 6]), ny = r.pick([5, 6]);
                        const ystep = mA ? r.pick([5, 10, 20, 50]) : r.pick([0.1, 0.2, 0.5, 0.05, 1]);
                        const a = r.int(2, nx), b = r.int(1, ny);
                        const Rr = (a * xstep) / (b * ystep / (mA ? 1000 : 1));
                        if (!nice(Rr, 2) || Rr < 1) return null;
                        if (CA.gcd(a, b) > 1 && r.bool(0.5)) return null;
                        if (2 * b * nx < a * ny) return null;   // the line should reach at least half-way up
                        return { xstep, nx, ystep, ny, a, b, Rr: CA.round(Rr, 6) };
                    });
                    const xmax = g.xstep * g.nx, ymax = g.ystep * g.ny, slope = (g.b * g.ystep) / (g.a * g.xstep);   // graph units
                    const curve = { pts: lineTo(slope, xmax, ymax) };
                    const ylab = mA ? 'I (mA)' : 'I (A)';
                    const kind = rng.int(0, 2);
                    const fig0 = graph({ xmax, xstep: g.xstep, ymax, ystep: g.ystep, xlab: 'V (V)', ylab, curves: [curve] });
                    const Ru = mA && g.Rr >= 1000 ? 'kΩ' : 'Ω', Rshow = Ru === 'kΩ' ? g.Rr / 1000 : g.Rr;
                    const pV = g.a * g.xstep, pI = g.b * g.ystep, pIA = mA ? pI / 1000 : pI;
                    if (kind === 0) return mk(R`The graph shows how the current through a resistor depends on the voltage across it. Find the resistance${Ru === 'kΩ' ? ', in kΩ' : ''}.`,
                        num(Rshow, Ru), R`The line passes through (${f(pV)} V, ${f(pI)} ${mA ? 'mA' : 'A'}). \(R=\frac{V}{I}=\frac{${f(pV)}}{${f(pIA)}}=${f(g.Rr)}${Ω}\)${Ru === 'kΩ' ? R`\(=${f(Rshow)}${kΩ}\)` : ''}.`,
                        { kind: 'R', slopeIperV: slope / (mA ? 1000 : 1), ans: g.Rr * (Ru === 'kΩ' ? 1e-3 : 1) }, fig0);
                    if (kind === 1) {
                        const Vq = until(rng, r => { const v = r.int(2, 4) * xmax / r.pick([1, 2]); const i = v / g.Rr * (mA ? 1000 : 1); return v > xmax && nice(i, 2) ? v : null; });
                        const Iq = CA.round(Vq / g.Rr * (mA ? 1000 : 1), 6);
                        return mk(R`The graph is for a resistor kept at a constant temperature. What current would flow if the voltage across it were raised to ${f(Vq)} V? Answer in ${mA ? 'mA' : 'A'}.`,
                            num(Iq, mA ? 'mA' : 'A'), R`From the point (${f(pV)} V, ${f(pI)} ${mA ? 'mA' : 'A'}): \(R=${f(g.Rr)}${Ω}\). The line is straight, so \(I=\frac{${f(Vq)}}{${f(g.Rr)}}=${f(Iq)}\) ${mA ? 'mA' : 'A'}.`,
                            { kind: 'I', slopeIperV: slope / (mA ? 1000 : 1), V: Vq, ans: mA ? Iq / 1000 : Iq }, fig0);
                    }
                    // two lines: the second one has a different whole-grid point
                    const g2 = until(rng, r => {
                        const a = r.int(2, g.nx), b = r.int(1, g.ny);
                        if (a * g.b === b * g.a) return null;
                        const Rr = (a * g.xstep) / (b * g.ystep / (mA ? 1000 : 1));
                        return nice(Rr, 2) && Rr >= 1 ? { a, b, Rr: CA.round(Rr, 6) } : null;
                    });
                    const slope2 = (g2.b * g.ystep) / (g2.a * g.xstep);
                    const [n1, n2] = rng.pick([['A', 'B'], ['P', 'Q'], ['X', 'Y']]);
                    const askFirst = rng.bool();
                    const fig = graph({ xmax, xstep: g.xstep, ymax, ystep: g.ystep, xlab: 'V (V)', ylab, curves: [{ pts: lineTo(slope, xmax, ymax), label: n1 }, { pts: lineTo(slope2, xmax, ymax), label: n2, color: '#3182ce' }] });
                    const G = askFirst ? g : g2, name = askFirst ? n1 : n2, sl = askFirst ? slope : slope2;
                    const Ru2 = mA && G.Rr >= 1000 ? 'kΩ' : 'Ω', Rs2 = Ru2 === 'kΩ' ? G.Rr / 1000 : G.Rr;
                    return mk(R`The graph shows I–V lines for two resistors, ${n1} and ${n2}. Find the resistance of ${name}${Ru2 === 'kΩ' ? ', in kΩ' : ''}.`, num(Rs2, Ru2),
                        R`Line ${name} passes through (${f(G.a * g.xstep)} V, ${f(G.b * g.ystep)} ${mA ? 'mA' : 'A'}). \(R=\frac{${f(G.a * g.xstep)}}{${f(mA ? G.b * g.ystep / 1000 : G.b * g.ystep)}}=${f(G.Rr)}${Ω}\).`,
                        { kind: 'R', slopeIperV: sl / (mA ? 1000 : 1), ans: G.Rr * (Ru2 === 'kΩ' ? 1e-3 : 1) }, fig);
                },
            },
            {
                id: 'iv-shapes', name: 'I–V graph shapes', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const which = rng.pick(['resistor', 'filament', 'diode']);
                        const names = { resistor: 'a fixed resistor at constant temperature', filament: 'a filament lamp', diode: 'a diode' };
                        const wrong = Object.keys(names).filter(k => k !== which).map(k => names[k]).concat(['an open switch']);
                        const why = { resistor: 'a straight line through the origin: current proportional to voltage', filament: 'a curve that bends over in both directions: the resistance rises as the filament heats up', diode: 'no current in reverse and almost none until about 0.6 V forward, then a steep rise' };
                        return mk('Which component has this I–V graph?', CA.mc(rng, names[which], wrong), `It is ${why[which]}.`, { mc: true }, shape(which, rng.pick([0.85, 1, 1.12])));
                    }
                    if (kind <= 2) {
                        // two straight lines; axes may be swapped
                        const swap = kind === 2;
                        const s1 = rng.pick([0.2, 0.3, 0.4, 0.5, 0.6]), s2 = rng.pick([0.7, 0.8, 1, 1.25, 1.5].filter(x => x !== s1));
                        const steepFirst = rng.bool(), [n1, n2] = rng.pick([['A', 'B'], ['P', 'Q'], ['X', 'Y']]);
                        const slopes = steepFirst ? [s2, s1] : [s1, s2];
                        const fig = graph({ xmax: 5, xstep: 1, ymax: 5, ystep: 1, xlab: swap ? 'I (A)' : 'V (V)', ylab: swap ? 'V (V)' : 'I (A)', w: 240, h: 190,
                            curves: [{ pts: lineTo(slopes[0], 5, 5), label: n1 }, { pts: lineTo(slopes[1], 5, 5), label: n2, color: '#3182ce' }] });
                        const steep = steepFirst ? n1 : n2, shallow = steepFirst ? n2 : n1;
                        const askBig = rng.bool();
                        // I–V (I up): steep = small R.  V–I (V up): steep = big R.
                        const big = swap ? steep : shallow, small = swap ? shallow : steep;
                        const right = askBig ? big : small;
                        return mk(R`The graph shows lines for two resistors, ${n1} and ${n2}. Look carefully at the axes. Which resistor has the ${askBig ? 'greater' : 'smaller'} resistance?`,
                            CA.mc(rng, `${right}`, [`${right === n1 ? n2 : n1}`, 'They have the same resistance.', 'You cannot tell without more information.']),
                            swap ? R`Here \(V\) is up and \(I\) across, so the slope is \(\frac{V}{I}=R\): the steeper line, ${steep}, has the greater resistance.`
                                : R`Here \(I\) is up and \(V\) across, so the slope is \(\frac{I}{V}=\frac1R\): the steeper line, ${steep}, has the smaller resistance.`,
                            { mc: true }, fig);
                    }
                    const T = rng.pick([
                        { q: 'As the voltage across a filament lamp is increased, what happens to its resistance?', a: 'It increases, because the filament gets hotter.', w: ['It decreases, because more current flows.', 'It stays the same, because it is made of metal.', 'It increases, because the current is used up.'] },
                        { q: 'The I–V graph of a component is a straight line through the origin. What does this tell you?', a: 'The current is proportional to the voltage, so the resistance is constant.', w: ['The resistance increases as the voltage increases.', 'The current is the same at every voltage.', 'The component only lets current flow one way.'] },
                        { q: 'On a graph of current (up) against voltage (across) for a resistor, what does the slope (gradient) equal?', a: R`\(\frac{1}{R}\)`, w: [R`\(R\)`, R`\(V\times I\)`, R`\(V - I\)`] },
                        { q: 'A diode conducts well when connected one way. What happens when it is turned around?', a: 'Almost no current flows.', w: ['The same current flows the other way.', 'A much larger current flows.', 'The diode lights up brighter.'] },
                        { q: 'Why is the I–V graph of a filament lamp NOT a straight line?', a: 'Its temperature, and so its resistance, rises as the current increases.', w: ['The voltmeter is not accurate at high voltages.', 'The current gets used up in the filament.', 'Lamps only work in one direction.'] },
                        { q: 'Which of these components is ohmic (obeys Ohm’s law)?', a: 'a resistor kept at a constant temperature', w: ['a filament lamp', 'a diode', 'an LED'] },
                    ]);
                    return mk(T.q, CA.mc(rng, T.a, T.w), T.a, { mc: true });
                },
            },
            {
                id: 'length-area', name: 'Length and thickness', level: 2,
                gen(rng) {
                    const mat = rng.pick(['copper', 'nichrome', 'aluminum', 'iron', 'constantan', 'tungsten']);
                    const kind = rng.int(0, 3);
                    if (kind <= 1) {
                        const LEN = [[2, 'twice as long'], [3, 'three times as long'], [4, 'four times as long'], [0.5, 'half as long'], [1.5, '1.5 times as long'], [1, 'the same length']];
                        const TH = kind === 0
                            ? [[1, 'the same cross-sectional area', 1], [2, 'twice the cross-sectional area', 2], [3, 'three times the cross-sectional area', 3], [0.5, 'half the cross-sectional area', 0.5], [4, 'four times the cross-sectional area', 4]]
                            : [[2, 'twice the diameter', 4], [3, 'three times the diameter', 9], [0.5, 'half the diameter', 0.25], [1, 'the same diameter', 1]];
                        const { L, T, R0, R1 } = until(rng, r => {
                            const L = r.pick(LEN), T = r.pick(TH);
                            if (L[0] === 1 && T[2] === 1) return null;
                            const R0 = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 27, 30, 36, 40]), R1 = R0 * L[0] / T[2];
                            return nice(R1, 2) ? { L, T, R0, R1: CA.round(R1, 6) } : null;
                        });
                        return mk(R`${cap(an(mat))} wire has a resistance of ${f(R0)} Ω. A second ${mat} wire is ${L[1]} and has ${T[1]}. What is the resistance of the second wire?`, num(R1, 'Ω'),
                            R`Length \(\times${f(L[0])}\) multiplies \(R\) by ${f(L[0])}; ${kind === 1 ? R`diameter \(\times${f(T[0])}\) multiplies the area by \(${f(T[0])}^2=${f(T[2])}\), which divides \(R\) by ${f(T[2])}` : R`area \(\times${f(T[0])}\) divides \(R\) by ${f(T[0])}`}. \(R=${f(R0)}\times\frac{${f(L[0])}}{${f(T[2])}}=${f(R1)}${Ω}\).`,
                            { R0, lf: L[0], af: T[2], ask: 'R' });
                    }
                    if (kind === 2) {
                        const { L0, R0, L1, R1 } = until(rng, r => {
                            const L0 = r.pick([2, 4, 5, 10, 20, 25, 50, 100]), R0 = r.pick([1, 2, 4, 5, 6, 8, 10, 12, 20]), L1 = r.pick([0.5, 1, 1.5, 2, 3, 5, 8, 12, 15, 30, 40, 60, 75]);
                            if (L1 === L0) return null;
                            const R1 = R0 * L1 / L0;
                            return nice(R1, 2) && R1 >= 0.1 ? { L0, R0, L1, R1: CA.round(R1, 6) } : null;
                        });
                        return mk(R`${cap(an(f(L0)))} m length of ${mat} wire has a resistance of ${f(R0)} Ω. What is the resistance of ${f(L1)} m of the same wire?`, num(R1, 'Ω'),
                            R`Resistance is proportional to length: \(${f(R0)}\div${f(L0)}=${f(R0 / L0)}\ \Omega\) per meter, so \(${f(L1)}\times${f(R0 / L0)}=${f(R1)}${Ω}\).`, { R0, lf: L1 / L0, af: 1, ask: 'R' });
                    }
                    const { L0, R0, Rt, Lt } = until(rng, r => {
                        const L0 = r.pick([10, 20, 25, 50, 100]), R0 = r.pick([2, 4, 5, 8, 10, 20, 25, 40, 50]), Rt = r.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6, 10]);
                        const Lt = Rt * L0 / R0;
                        return Rt < R0 && nice(Lt, 2) ? { L0, R0, Rt, Lt: CA.round(Lt, 6) } : null;
                    });
                    return mk(R`A reel holds ${f(L0)} m of ${mat} wire with a total resistance of ${f(R0)} Ω. What length of this wire should be cut off to make a ${f(Rt)} Ω resistor?`, num(Lt, 'm'),
                        R`\(R\propto L\): each meter has \(\frac{${f(R0)}}{${f(L0)}}=${f(R0 / L0)}\ \Omega\), so \(L=\frac{${f(Rt)}}{${f(R0 / L0)}}=${f(Lt)}\) m.`, { R0, L0, Rt, ask: 'L' });
                },
            },
            {
                id: 'ohm-proportional', name: 'Same resistor, new voltage', level: 2,
                gen(rng) {
                    const { Rr, V1, V2, I1, I2 } = until(rng, r => {
                        const Rr = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40, 50]);
                        const I1 = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 1]), V1 = CA.round(I1 * Rr, 6);
                        const k = r.pick([1.5, 2, 3, 0.5, 2.5, 4, 1.25]), V2 = CA.round(V1 * k, 6), I2 = CA.round(I1 * k, 6);
                        return nice(V1, 1) && nice(V2, 1) && nice(I2, 3) && V2 <= 60 ? { Rr, V1, V2, I1, I2 } : null;
                    });
                    const what = rng.pick(['a resistor', 'a coil of nichrome wire kept cool in water', 'a carbon resistor', 'a metal-film resistor']);
                    if (rng.bool()) return mk(R`When ${f(V1)} V is applied across ${what}, a current of ${f(I1)} A flows. What current flows when the voltage is changed to ${f(V2)} V? (The temperature stays the same.)`,
                        num(I2, 'A'), R`\(R=\frac{${f(V1)}}{${f(I1)}}=${f(Rr)}${Ω}\), so \(I=\frac{${f(V2)}}{${f(Rr)}}=${f(I2)}${uA}\). (Or: the voltage is \(\times${f(V2 / V1)}\), so the current is too.)`,
                        { V1, I1, V2, ask: 'I2' });
                    return mk(R`A current of ${f(I1)} A flows through ${what} when the voltage across it is ${f(V1)} V. What voltage is needed to make ${f(I2)} A flow? (The temperature stays the same.)`,
                        num(V2, 'V'), R`\(R=\frac{${f(V1)}}{${f(I1)}}=${f(Rr)}${Ω}\), so \(V=IR=${f(I2)}\times${f(Rr)}=${f(V2)}${uV}\).`, { V1, I1, I2, ask: 'V2' });
                },
            },
            {
                id: 'variable-resistor', name: 'Turning a variable resistor', level: 2,
                gen(rng) {
                    const V = rng.pick([3, 4.5, 6, 9, 12, 24]);
                    const kind = rng.int(0, 2);
                    const fig = lab => EL.loop({ top: [{ t: 'ammeter' }], left: [{ t: 'battery', label: `${f(V)} V` }], bottom: [{ t: 'variable', label: lab }] });
                    if (kind === 0) {
                        const { R1, R2, I1, I2 } = until(rng, r => {
                            const [R1, R2] = r.sample([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40, 50, 60], 2), I1 = V / R1, I2 = V / R2;
                            return nice(I1, 3) && nice(I2, 3) && Math.abs(I1 - I2) >= 0.1 ? { R1, R2, I1: CA.round(I1, 6), I2: CA.round(I2, 6) } : null;
                        });
                        const d = CA.round(Math.abs(I2 - I1), 6), up = I2 > I1;
                        return mk(R`A variable resistor is connected to a ${f(V)} V battery and an ammeter. Its resistance is changed from ${f(R1)} Ω to ${f(R2)} Ω. By how much does the current ${up ? 'increase' : 'decrease'}?`,
                            num(d, 'A'), R`Before: \(\frac{${f(V)}}{${f(R1)}}=${f(I1)}${uA}\). After: \(\frac{${f(V)}}{${f(R2)}}=${f(I2)}${uA}\). Change: \(${f(d)}${uA}\).`, { V, R1, R2, ask: 'dI' }, fig(`${f(R1)} Ω → ${f(R2)} Ω`));
                    }
                    if (kind === 1) {
                        const { Rt, It } = until(rng, r => { const Rt = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 30, 40, 48, 60]), It = V / Rt; return nice(It, 3) && Rt <= 60 ? { Rt, It: CA.round(It, 6) } : null; });
                        return mk(R`A variable resistor (0–60 Ω) is connected to a ${f(V)} V battery. To what resistance must it be set so that the ammeter reads ${f(It)} A?`, num(Rt, 'Ω'),
                            R`\(R=\frac{V}{I}=\frac{${f(V)}}{${f(It)}}=${f(Rt)}${Ω}\).`, { V, I: It, ask: 'R' }, fig('0–60 Ω'));
                    }
                    const { lo, hi } = until(rng, r => { const lo = r.pick([1, 2, 3, 4, 5, 6, 10]), hi = r.pick([20, 30, 40, 50, 60, 100]); return nice(V / lo, 3) && nice(V / hi, 3) && V / hi >= 0.1 ? { lo, hi } : null; });
                    const askMax = rng.bool();
                    return mk(R`A rheostat can be set anywhere from ${f(lo)} Ω to ${f(hi)} Ω. It is connected to a ${f(V)} V battery. What is the ${askMax ? 'largest' : 'smallest'} current it can let through?`,
                        num(CA.round(V / (askMax ? lo : hi), 6), 'A'), R`The ${askMax ? 'largest current needs the smallest' : 'smallest current needs the largest'} resistance: \(I=\frac{${f(V)}}{${f(askMax ? lo : hi)}}=${f(V / (askMax ? lo : hi))}${uA}\).`,
                        { V, R: askMax ? lo : hi, ask: 'I' }, fig(`${f(lo)}–${f(hi)} Ω`));
                },
            },
            // ── Level 3 ──
            {
                id: 'resistivity', name: 'Resistivity: R = ρL/A', level: 3,
                gen(rng) {
                    const M = rng.pick([
                        { n: 'copper', r: 0.017, e: '1.7', p: -8 }, { n: 'aluminum', r: 0.028, e: '2.8', p: -8 },
                        { n: 'nichrome', r: 1.1, e: '1.1', p: -6 }, { n: 'tungsten', r: 0.056, e: '5.6', p: -8 }, { n: 'constantan', r: 0.49, e: '4.9', p: -7 },
                    ]);
                    const si = rng.bool(0.5);
                    const rhoTxt = si ? R`\(\rho=${M.e}\times10^{${M.p}}\ \Omega\cdot\text{m}\)` : R`\(\rho=${f(M.r)}\ \Omega\cdot\text{mm}^2/\text{m}\)`;
                    const conv = si ? R`In friendly units \(\rho=${M.e}\times10^{${M.p}}\ \Omega\cdot\text{m}=${f(M.r)}\ \Omega\cdot\text{mm}^2/\text{m}\) (because \(1\text{ mm}^2=10^{-6}\text{ m}^2\)). ` : '';
                    const kind = rng.int(0, 2);
                    const big = M.r < 0.1;   // good conductors: long wires
                    const L = big ? rng.pick([10, 20, 25, 50, 100, 150, 200, 500, 1000]) : rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
                    const A = rng.pick(big ? [0.5, 0.75, 1, 1.5, 2.5, 4] : [0.1, 0.2, 0.25, 0.5, 1]);
                    const Rv = M.r * L / A;
                    if (kind === 0 && Rv < 0.1) return this.gen(rng);
                    if (kind === 0) {
                        const exact = nice(Rv, 3);
                        return mk(R`${cap(an(M.n))} wire is ${f(L)} m long and has a cross-sectional area of ${f(A)} mm². Find its resistance${exact ? '' : ' to 3 significant figures'}. Use ${rhoTxt}.`,
                            approx(Rv, 'Ω'), R`${conv}\(R=\frac{\rho L}{A}=\frac{${f(M.r)}\times${f(L)}}{${f(A)}}${exact ? '=' : R`\approx`}${exact ? f(Rv) : sf(Rv)}${Ω}\).`,
                            { rho: M.r, L, A, ask: 'R' });
                    }
                    // kinds 1 and 2: choose L and A so that the resistance given in the question is a tidy number
                    const g = until(rng, r => {
                        const L2 = big ? r.pick([5, 10, 20, 25, 30, 40, 50, 60, 80, 100, 200, 250, 500]) : r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]);
                        const A2 = r.pick(big ? [0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 4] : [0.1, 0.2, 0.25, 0.4, 0.5, 1, 1.25]);
                        const R2 = M.r * L2 / A2;
                        return nice(R2, 3) && R2 >= 0.05 && R2 <= 200 ? { L2, A2, R2: CA.round(R2, 6) } : null;
                    });
                    if (kind === 1) return mk(R`What length of ${M.n} wire with a cross-sectional area of ${f(g.A2)} mm² has a resistance of ${f(g.R2)} Ω? Use ${rhoTxt}.`, num(g.L2, 'm'),
                        R`${conv}\(L=\frac{RA}{\rho}=\frac{${f(g.R2)}\times${f(g.A2)}}{${f(M.r)}}=${f(g.L2)}\) m.`, { rho: M.r, R: g.R2, A: g.A2, ask: 'L' });
                    return mk(R`${cap(an(f(g.L2)))} m length of ${M.n} wire must have a resistance of ${f(g.R2)} Ω. What cross-sectional area must it have, in mm²? Use ${rhoTxt}.`, num(g.A2, 'mm²'),
                        R`${conv}\(A=\frac{\rho L}{R}=\frac{${f(M.r)}\times${f(g.L2)}}{${f(g.R2)}}=${f(g.A2)}\text{ mm}^2\).`, { rho: M.r, L: g.L2, R: g.R2, ask: 'A' });
                },
            },
            {
                id: 'filament-table', name: 'A filament lamp’s readings', level: 3,
                gen(rng) {
                    // I = k·V^0.6 (rounded), a realistic lamp curve
                    const k = rng.pick([0.1, 0.12, 0.15, 0.18, 0.2, 0.25]), step = rng.pick([1, 2]), n = 5;
                    const Vs = Array.from({ length: n }, (_, i) => (i + 1) * step);
                    const Is = Vs.map(v => CA.round(k * Math.pow(v, 0.6), 2));
                    if (new Set(Is).size !== n) return this.gen(rng);
                    const tbl = svgTable(['V (V)', ...Vs.map(f)], [['I (A)', ...Is.map(v => v.toFixed(2))]], 46);
                    const kind = rng.int(0, 2);
                    const [i, j] = (() => { const a = rng.int(0, n - 2), b = rng.int(a + 1, n - 1); return [a, b]; })();
                    const Ri = Vs[i] / Is[i], Rj = Vs[j] / Is[j];
                    if (kind === 0) return mk(R`The table gives readings for a filament lamp. What is its resistance when the voltage across it is ${f(Vs[j])} V? Give your answer to 3 significant figures.`,
                        approx(Rj, 'Ω'), R`\(R=\frac{V}{I}=\frac{${f(Vs[j])}}{${Is[j].toFixed(2)}}\approx${sf(Rj)}${Ω}\).`, { V: Vs[j], I: Is[j], ask: 'R' }, tbl);
                    if (kind === 1) return mk(R`The table gives readings for a filament lamp. By how many ohms does its resistance increase between ${f(Vs[i])} V and ${f(Vs[j])} V? Give your answer to 3 significant figures.`,
                        CA.num(Rj - Ri, 'Ω', { tol: Math.max(0.03 * (Rj - Ri), 0.06), show: CA.m(String(sf(Rj - Ri))) }), R`At ${f(Vs[i])} V: \(R=\frac{${f(Vs[i])}}{${Is[i].toFixed(2)}}\approx${sf(Ri)}${Ω}\). At ${f(Vs[j])} V: \(R\approx${sf(Rj)}${Ω}\). Increase \(\approx${sf(Rj - Ri)}${Ω}\) — the hotter filament resists more.`,
                        { V1: Vs[i], I1: Is[i], V2: Vs[j], I2: Is[j], ask: 'dR' }, tbl);
                    return mk(R`The table gives readings for a component. Doubling the voltage from ${f(Vs[0])} V to ${f(2 * Vs[0])} V does not double the current. Which statement is correct?`,
                        CA.mc(rng, 'It is non-ohmic: its resistance increases as the voltage increases, like a filament lamp.', [
                            'It is ohmic: its resistance stays constant.',
                            'It is non-ohmic: its resistance decreases as the voltage increases.',
                            'The readings must be wrong, because current is always proportional to voltage.',
                        ]), R`\(R\) at ${f(Vs[0])} V is \(\approx${sf(Vs[0] / Is[0])}\ \Omega\) but at ${f(Vs[n - 1])} V it is \(\approx${sf(Vs[n - 1] / Is[n - 1])}\ \Omega\): the resistance rises, as in a hot filament.`, { mc: true }, tbl);
                },
            },
            {
                id: 'heater-design', name: 'Design a heating element', level: 3,
                gen(rng) {
                    const app = rng.pick([
                        { n: 'a toaster', V: 120, Is: [5, 6, 7.5, 8, 10] }, { n: 'a hair dryer', V: 120, Is: [8, 10, 12] }, { n: 'a space heater', V: 120, Is: [10, 12, 12.5] },
                        { n: 'a 12 V car seat warmer', V: 12, Is: [2, 3, 4, 5, 6] }, { n: 'a 24 V soldering iron', V: 24, Is: [1, 1.5, 2, 2.5, 3] }, { n: 'a 230 V kettle in Europe', V: 230, Is: [5, 10, 11.5] },
                    ]);
                    const kind = rng.int(0, 2);
                    const { I, Rr, A, L } = until(rng, r => {
                        const I = r.pick(app.Is), Rr = app.V / I, A = r.pick([0.1, 0.11, 0.2, 0.22, 0.25, 0.5, 0.55, 1]), L = Rr * A / 1.1;
                        return nice(Rr, 2) && nice(L, 2) && L >= 0.2 && L <= 30 ? { I, Rr: CA.round(Rr, 6), A, L: CA.round(L, 6) } : null;
                    });
                    if (kind <= 1) return mk(R`The heating element of ${app.n} must draw ${f(I)} A from a ${f(app.V)} V supply. It is made of nichrome wire (\(\rho=1.1\ \Omega\cdot\text{mm}^2/\text{m}\)) with cross-sectional area ${f(A)} mm². What length of wire is needed?`,
                        num(L, 'm'), R`Resistance needed: \(R=\frac{V}{I}=\frac{${f(app.V)}}{${f(I)}}=${f(Rr)}${Ω}\). Length: \(L=\frac{RA}{\rho}=\frac{${f(Rr)}\times${f(A)}}{1.1}=${f(L)}\) m.`, { V: app.V, I, A, rho: 1.1, ask: 'L' });
                    return mk(R`The heating element of ${app.n} is ${f(L)} m of nichrome wire (\(\rho=1.1\ \Omega\cdot\text{mm}^2/\text{m}\)) with cross-sectional area ${f(A)} mm². What current does it draw from its ${f(app.V)} V supply?`,
                        num(I, 'A'), R`\(R=\frac{\rho L}{A}=\frac{1.1\times${f(L)}}{${f(A)}}=${f(Rr)}${Ω}\), so \(I=\frac{V}{R}=\frac{${f(app.V)}}{${f(Rr)}}=${f(I)}${uA}\).`, { V: app.V, L, A, rho: 1.1, ask: 'I' });
                },
            },
            {
                id: 'wire-puzzles', name: 'Stretch, fold and compare wires', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const R0 = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24]);
                    if (kind === 0) {
                        const k = rng.pick([2, 3, 4]);
                        return mk(R`A wire of resistance ${f(R0)} Ω is stretched evenly until it is ${k === 2 ? 'twice' : k === 3 ? 'three times' : 'four times'} as long. Its volume does not change. What is its new resistance?`,
                            num(R0 * k * k, 'Ω'), R`Length \(\times${k}\); same volume, so the area \(\div${k}\). Both multiply \(R\) by ${k}: \(R=${f(R0)}\times${k}\times${k}=${f(R0 * k * k)}${Ω}\).`, { R0, lf: k, af: 1 / k, ask: 'R' });
                    }
                    if (kind === 1) {
                        const n = rng.pick([2, 3, 4]);
                        const R1 = R0 / (n * n);
                        if (!nice(R1, 2)) return this.gen(rng);
                        return mk(R`A wire of resistance ${f(R0)} Ω is folded into ${n} equal lengths lying side by side and twisted together into one thicker, shorter wire. What is the resistance of the new wire?`,
                            num(CA.round(R1, 6), 'Ω'), R`Length \(\div${n}\) and area \(\times${n}\): \(R=${f(R0)}\div${n}\div${n}=${f(R1)}${Ω}\).`, { R0, lf: 1 / n, af: n, ask: 'R' });
                    }
                    if (kind === 2) {
                        const n = rng.pick([2, 4, 5, 8]);
                        const R1 = R0 / n;
                        if (!nice(R1, 2)) return this.gen(rng);
                        return mk(R`A uniform wire of resistance ${f(R0)} Ω is cut into ${n} equal pieces. What is the resistance of one piece?`, num(CA.round(R1, 6), 'Ω'),
                            R`Each piece is \(\frac1${n}\) of the length: \(${f(R0)}\div${n}=${f(R1)}${Ω}\).`, { R0, lf: 1 / n, af: 1, ask: 'R' });
                    }
                    // compare currents through two wires of the same material at the same voltage
                    const [a, aw] = rng.pick([[2, 'twice as long'], [3, 'three times as long'], [0.5, 'half as long'], [1, 'the same length'], [4, 'four times as long']]);
                    const [d, dw] = rng.pick([[2, 'twice the diameter'], [3, 'three times the diameter'], [0.5, 'half the diameter'], [1, 'the same diameter']]);
                    if (a === 1 && d === 1) return this.gen(rng);
                    // I_B / I_A = R_A / R_B = d² / a
                    const nn = d * d * 4, den = a * 4;   // d², a are multiples of 1/4 at worst
                    return mk(R`Wires A and B are made of the same metal. Wire B is ${aw} as A and has ${d === 1 ? 'the same diameter as A' : `${dw} of A`}. Each wire is connected on its own to the same battery. Find \(\frac{I_B}{I_A}\), the current in B divided by the current in A, as a fraction or whole number.`,
                        CA.frac(Math.round(nn), Math.round(den)), R`\(R_B=R_A\times\frac{${f(a)}}{${f(d)}^2}\). Same voltage, so \(\frac{I_B}{I_A}=\frac{R_A}{R_B}=\frac{${f(d * d)}}{${f(a)}}=${CA.tex.frac(Math.round(nn), Math.round(den))}\).`,
                        { lf: a, df: d, ask: 'ratio' });
                },
            },
        ],

        assignment: [
            ['ohm-find-i', 4], ['ohm-find-v', 4], ['ohm-find-r', 4], ['resistance-concepts', 3],
            ['ohm-prefixes', 4], ['meter-readings', 4], ['iv-graph-read', 4], ['iv-shapes', 3], ['length-area', 4], ['ohm-proportional', 2], ['variable-resistor', 2],
            ['resistivity', 3], ['filament-table', 3], ['heater-design', 3], ['wire-puzzles', 3],
        ],
    });
})();
