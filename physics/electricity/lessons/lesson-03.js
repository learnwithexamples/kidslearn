/* Electricity · Lesson 3: Voltage, Cells & Energy */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const { INK, ACCENT } = F.colors;
    const tn = CA.tex.num;
    const r4 = x => CA.round(x, 4);
    const isNice = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-9;
    const fmt = x => (Math.abs(x) >= 10000 ? x.toLocaleString('en-US') : String(r4(x)));
    const capW = w => w[0].toUpperCase() + w.slice(1);
    const sig3 = x => Number(x.toPrecision(3));

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        if (chk && chk.topic) o.topic = chk.topic;
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /**
     * A row of cells joined end to end. cells: [{ v, rev }]; a reversed cell has its + on the right.
     * opt.ends: letters for the two end terminals; opt.points: letters for every junction (ends included).
     */
    function cellRow(cells, opt = {}) {
        const n = cells.length, sp = 50, xL = 18, y = 42;
        const cx = i => xL + 34 + i * sp, xR = cx(n - 1) + 34;
        let body = F.line(xL, y, cx(0) - 20, y) + F.line(cx(n - 1) + 20, y, xR, y);
        cells.forEach((c, i) => {
            body += EL.part('cell', cx(i), y, c.rev ? 180 : 0);
            if (i < n - 1) body += F.line(cx(i) + 20, y, cx(i + 1) - 20, y);
            body += F.text(cx(i), y + 34, `${tn(c.v)} V`, { size: 11 });
        });
        body += F.circle(xL, y, 3, { fill: '#fff' }) + F.circle(xR, y, 3, { fill: '#fff' });
        if (opt.points) {
            const xs = [xL, ...cells.slice(0, -1).map((_, i) => cx(i) + sp / 2), xR];
            xs.forEach((x, i) => { if (i > 0 && i < xs.length - 1) body += F.dot(x, y); body += F.text(x, y - 18, opt.points[i], { size: 12, bold: true, fill: ACCENT }); });
        } else if (opt.ends) {
            body += F.text(xL, y - 14, opt.ends[0], { size: 13, bold: true }) + F.text(xR, y + 4, '', {}) + F.text(xR, y - 14, opt.ends[1], { size: 13, bold: true });
        }
        return F.svg(xR + 16, y + 44, body, { label: 'a row of cells' });
    }
    /** Identical rows of k series cells, `rows` rows in parallel, driving a bulb. */
    function parallelCells(rows, k, v) {
        // With three rows there is room for labels only beside the last row (the question states the voltage).
        const br = Array.from({ length: rows }, (_, r) => Array.from({ length: k }, () => ({ t: 'cell', label: rows < 3 || r === rows - 1 ? `${tn(v)} V` : '' })));
        return EL.ladder({ source: [{ t: 'bulb', label: 'L' }], branches: br }, { gap: rows >= 3 ? 62 : 84, h: Math.max(110, 46 * k + 24) });
    }
    /** "Electrical height" around a loop: up at the battery, flat along wires, down at the loads. */
    function heightFig(V, drops, names) {
        const W = 290, H = 150, x0 = 40, y0 = 120, sc = 80 / V;
        let body = F.line(x0, y0, W - 10, y0, { stroke: '#a0aec0', width: 1 }) + F.line(x0, y0, x0, 20, { stroke: '#a0aec0', width: 1 });
        body += F.text(x0 - 6, y0 + 4, '0 V', { anchor: 'end', size: 10 }) + F.text(x0 - 6, y0 - V * sc + 4, `${V} V`, { anchor: 'end', size: 10 });
        const pts = [[x0, y0], [x0 + 30, y0 - V * sc]];
        let h = V, x = x0 + 30;
        drops.forEach(d => { x += 40; pts.push([x, y0 - h * sc]); x += 30; h -= d; pts.push([x, y0 - h * sc]); });
        pts.push([W - 14, y0]);
        body += F.poly(pts, { open: true, stroke: ACCENT, width: 2.5 });
        body += F.text(x0 + 15, y0 + 16, 'battery', { size: 10 });
        let xx = x0 + 30;
        drops.forEach((d, i) => { xx += 40; body += F.text(xx + 15, y0 + 16, names[i], { size: 10 }); body += F.text(xx + 22, y0 - (V - drops.slice(0, i).reduce((a, b) => a + b, 0) - d / 2) * sc, `−${d} V`, { anchor: 'start', size: 10 }); xx += 30; });
        body += F.text(x0 + 22, y0 - V * sc / 2, `+${V} V`, { anchor: 'start', size: 10 });
        return F.svg(W, H, body, { label: 'energy per coulomb around a circuit' });
    }
    const vLoop = (top, bottom, right, opt = {}) => EL.loop({ top, bottom, right }, { w: 180, ...opt });

    // ── Data ─────────────────────────────────────────────────────────────
    const SOURCES = [['an AA cell', 1.5], ['a AAA cell', 1.5], ['a D cell', 1.5], ['a watch coin cell', 3], ['a rectangular “9-volt” battery', 9], ['a phone’s lithium-ion battery', 3.7],
        ['a USB phone charger', 5], ['a car battery', 12], ['a wall outlet in the United States', 120], ['a wall outlet in Europe', 230]];
    const VALS = [1.5, 3, 3.7, 5, 9, 12, 120, 230];
    const LOADS = [['bulb', 'bulb', 'L'], ['motor', 'motor', 'M'], ['resistor', 'heater', 'R']];

    CA.register({
        id: 3,

        tutorial: [
            {
                h: 'What does a battery actually do?',
                html: R`
                <p>In Lesson 2 you saw that the charges in a circuit are already in the wires, and that the current is the
                   same all the way round. Nothing gets "used up" — so what does the battery give, and what does the bulb
                   take? The answer is <strong>energy</strong>.</p>
                <p>Imagine a circular conveyor belt of delivery trucks. At the warehouse (the battery) each truck is loaded
                   with packages of energy. The trucks drive round to a house (the bulb), unload the energy, and drive back
                   empty to be loaded again. The trucks are never used up; the <em>packages</em> are delivered.</p>
                <p>In a circuit the trucks are the charges. As each coulomb of charge passes through the battery, the battery
                   gives it some energy (from chemical reactions inside). In the bulb, that energy is changed into light and
                   heat. How much energy each coulomb picks up is the battery's <strong>voltage</strong>.</p>
                <div class="ca-key"><strong>Key idea.</strong> <strong>Voltage is energy per unit charge.</strong> A 9 V
                   battery gives every coulomb of charge that passes through it 9 joules of energy.
                   \[ 1\ \text{volt} = 1\ \text{joule per coulomb} \qquad (1\ \text{V}=1\ \text{J/C}) \]</div>
                <p>The unit is named after Alessandro Volta, who built the first battery in 1800 from a stack of zinc and
                   copper discs separated by cardboard soaked in salt water. Voltage is also called
                   <strong>potential difference</strong> (p.d.).</p>`,
            },
            {
                h: 'V = E/Q and E = QV',
                html: R`
                <p>Write the definition as a formula. If charge \(Q\) (coulombs) gains or loses energy \(E\) (joules) between
                   two points, the voltage between those points is</p>
                <div class="ca-formula">\[ V = \frac{E}{Q} \qquad E = QV \qquad Q = \frac{E}{V} \]</div>
                <ul>
                    <li>A 12 V car battery moves 50 C of charge: \(E=QV=50\times12=600\) J.</li>
                    <li>A cell gives 30 J to 20 C: \(V=\frac{30}{20}=1.5\) V. (An AA cell!)</li>
                    <li>How much charge must flow through a 6 V battery to deliver 1.8 kJ? \(Q=\frac{1800}{6}=300\) C.</li>
                </ul>
                <div class="ca-warn"><strong>kJ and kC.</strong> 1 kJ = 1000 J and 1 kC = 1000 C. Convert before you
                   substitute, or keep track of the "kilo" carefully: \(5\ \text{kC}\times12\ \text{V}=60\ \text{kJ}\).</div>
                <p><strong>A height picture.</strong> Think of voltage as "electrical height". The battery is like a pump
                   or a ski lift that raises each coulomb up a hill; the charge then runs downhill through the bulb, giving
                   up its energy. Wires are flat — almost no height is lost along them.</p>
                ${F.row(F.cap(heightFig(6, [6], ['bulb']), 'a 6 V battery and one bulb'), F.cap(heightFig(6, [4, 2], ['bulb 1', 'bulb 2']), 'two bulbs share the 6 V'))}
                <p>Whatever height the battery gives, the loads use up on the way back down: up 6 V, down 6 V. With two
                   bulbs one after the other, they share the drop (Lesson 5 explains how).</p>`,
            },
            {
                h: 'Cells, batteries and everyday voltages',
                html: R`
                <p>A <strong>cell</strong> is a single unit that turns chemical energy into electrical energy. A
                   <strong>battery</strong>, strictly speaking, is two or more cells joined together — although we call an
                   AA cell a "battery" in everyday speech.</p>
                ${F.row(EL.legend(['cell', 'battery'], 2))}
                <table>
                    <tr><th>Source</th><th>Voltage</th></tr>
                    <tr><td>AA, AAA, C or D cell</td><td>1.5 V (the size changes how long it lasts, not the voltage)</td></tr>
                    <tr><td>watch coin cell</td><td>3 V</td></tr>
                    <tr><td>phone's lithium-ion battery</td><td>3.7 V</td></tr>
                    <tr><td>USB charger</td><td>5 V</td></tr>
                    <tr><td>rectangular "9-volt" battery</td><td>9 V (six small 1.5 V cells inside)</td></tr>
                    <tr><td>car battery</td><td>12 V (six 2 V cells)</td></tr>
                    <tr><td>wall outlet in the US</td><td>120 V (230 V in Europe and much of the world)</td></tr>
                    <tr><td>long-distance power lines</td><td>hundreds of thousands of volts</td></tr>
                </table>
                <div class="ca-warn"><strong>Safety.</strong> The voltages of small batteries are too low to push a
                   dangerous current through your skin, so you can touch their terminals. Outlet voltage (120 V) <em>can</em>
                   drive a deadly current through your body. Never poke anything into an outlet, never open a plugged-in
                   device, and keep electrical things away from water. Even a small battery can get very hot if its
                   terminals are short-circuited — never carry loose batteries with coins or keys.</div>`,
            },
            {
                h: 'Cells in series: voltages add',
                html: R`
                <p>Put cells end to end, the + of one touching the − of the next, and each one lifts the charge a bit higher.
                   The voltages <strong>add up</strong>:</p>
                ${F.row(F.cap(cellRow([{ v: 1.5 }, { v: 1.5 }, { v: 1.5 }], { ends: ['X', 'Y'] }), '1.5 + 1.5 + 1.5 = 4.5 V'))}
                <p>That's why a flashlight that needs 3 V takes two AA cells, and a toy that needs 6 V takes four. A 12 V car
                   battery is six 2 V cells in series.</p>
                <p><strong>A cell put in backwards</strong> pushes against the others. Instead of adding its voltage, it
                   <strong>subtracts</strong> it:</p>
                ${F.row(F.cap(cellRow([{ v: 1.5 }, { v: 1.5, rev: true }, { v: 1.5 }, { v: 1.5 }], { ends: ['X', 'Y'] }), '1.5 − 1.5 + 1.5 + 1.5 = 3 V'))}
                <div class="ca-formula">\[ V_{\text{total}} = V_{\text{one way}} - V_{\text{other way}} \]</div>
                <p>Add up the cells that face one way, add up the cells that face the other way, and subtract.</p>
                <div class="ca-warn"><strong>A reversed cell costs twice.</strong> Four 1.5 V cells should give 6 V. With one
                   backwards you get 3 V, not 4.5 V: you lose the reversed cell's 1.5 V <em>and</em> it cancels another
                   1.5 V. This is why devices show which way round the cells go.</div>`,
            },
            {
                h: 'Cells in parallel: same voltage, longer life',
                html: R`
                <p>Now connect identical cells side by side, all the + terminals joined together and all the − terminals
                   joined together. This is a <strong>parallel</strong> connection.</p>
                ${F.row(F.cap(parallelCells(3, 1, 1.5), 'three 1.5 V cells in parallel: 1.5 V'))}
                <p>Each coulomb passes through only <em>one</em> of the cells, so it gets only 1.5 V of energy: the voltage
                   is the same as for a single cell. But the cells share the work, each supplying a third of the current, so
                   the battery lasts about three times as long.</p>
                <table>
                    <tr><th>Identical cells</th><th>Voltage</th><th>How long it lasts</th></tr>
                    <tr><td>\(n\) in series</td><td>\(n\) times one cell</td><td>about the same as one cell</td></tr>
                    <tr><td>\(n\) in parallel</td><td>same as one cell</td><td>about \(n\) times as long</td></tr>
                </table>
                <p>You can also combine both. Two parallel rows, each with two 1.5 V cells in series, give \(1.5+1.5=3\) V
                   (go through one row) and last about twice as long as a single row.</p>
                <div class="ca-warn">Only put <strong>identical</strong> cells in parallel. If a 9 V battery and a 1.5 V cell
                   are joined in parallel, the bigger one drives a large current backwards through the smaller one — a short
                   circuit that wastes energy and can make the cells hot.</div>`,
            },
            {
                h: 'Measuring voltage with a voltmeter',
                html: R`
                <p>Voltage is a difference in energy per coulomb <em>between two points</em>, so a <strong>voltmeter</strong>
                   is connected to two points: across the two ends of the part you are measuring. We say it goes
                   <strong>in parallel</strong>, or <strong>across</strong> the component.</p>
                ${F.row(F.cap(vLoop([{ t: 'bulb', label: 'L', across: 'V' }], [{ t: 'battery', label: '6 V' }], [{ t: 'closed', label: 'S' }]), 'across the bulb: 6 V'),
                    F.cap(vLoop([{ t: 'switch', label: 'S', across: 'V' }], [{ t: 'battery', label: '6 V' }], [{ t: 'bulb', label: 'L' }]), 'across an open switch: 6 V'))}
                <div class="ca-key"><strong>Remember:</strong> current flows <strong>through</strong> a component (ammeter
                   in series); voltage is <strong>across</strong> a component (voltmeter in parallel). A voltmeter takes
                   almost no current, so connecting it does not change the circuit.</div>
                <p>Some readings that surprise people (ideal battery and wires):</p>
                <table>
                    <tr><th>Voltmeter across…</th><th>Reading</th><th>Why</th></tr>
                    <tr><td>the battery</td><td>battery voltage, switch open or closed</td><td>the battery always lifts charge by its voltage</td></tr>
                    <tr><td>the only bulb, switch closed</td><td>battery voltage</td><td>all the energy is given up in the bulb</td></tr>
                    <tr><td>the bulb, switch open</td><td>0 V</td><td>no current, so no energy is delivered to the bulb</td></tr>
                    <tr><td>an open switch</td><td>battery voltage</td><td>the whole "height" difference sits across the gap</td></tr>
                    <tr><td>a closed switch or a wire</td><td>0 V (almost)</td><td>no energy is used along a wire</td></tr>
                </table>
                <div class="ca-tip">The open-switch reading is why electricians treat a switched-off circuit with care: the
                   full voltage is still waiting across the switch's gap.</div>`,
            },
            {
                h: 'Energy every second: a first look at power',
                html: R`
                <p>Put Lessons 2 and 3 together. A current \(I\) means \(I\) coulombs pass each second, and each coulomb
                   carries \(V\) joules. So the energy delivered each second is</p>
                <div class="ca-formula">\[ \text{energy per second} = V\times I \qquad\text{and in time } t:\quad E = Q\,V = V\,I\,t \]</div>
                <p><strong>Example.</strong> A 12 V car headlight carries 5 A. Each second, 5 C pass through it, each giving
                   12 J: that's \(12\times5=60\) J every second. In 10 minutes (600 s) it uses \(60\times600=36{,}000\) J
                   \(=36\) kJ.</p>
                <p>"Joules per second" has its own name, the <strong>watt</strong> — the 60 W on a light bulb. You will
                   meet power properly in Lesson 7.</p>
                <div class="ca-tip"><strong>Units check.</strong> volts × amps × seconds \(=\frac{\text{J}}{\text{C}}\times\frac{\text{C}}{\text{s}}\times\text{s}=\text{J}\).
                   Always use amps (not mA) and seconds (not minutes).</div>`,
            },
        ],

        summary: [
            { topic: 'Voltage', points: [
                'Voltage = energy given to (or used by) each coulomb of charge.',
                R`\(V=\frac{E}{Q}\), \(E=QV\), \(Q=\frac{E}{V}\). 1 V = 1 J/C.`,
                'Battery: lifts charge up; loads: charge comes down. Wires: no drop.',
            ] },
            { topic: 'Cells', points: [
                'Battery = two or more cells. AA 1.5 V, USB 5 V, car 12 V, US outlet 120 V.',
                'Series: voltages add; a reversed cell subtracts.',
                'Identical cells in parallel: same voltage, last longer.',
            ] },
            { topic: 'Voltmeter', points: [
                'Connect across (in parallel with) the part.',
                'Open switch: full voltage across it, 0 V across the bulb.',
                'Wire or closed switch: 0 V.',
            ] },
            { topic: 'Energy over time', points: [
                R`\(E=VIt\): energy per second is \(VI\) (watts, Lesson 7).`,
                'Use amps and seconds; 1 kJ = 1000 J.',
            ] },
        ],

        examples: [
            {
                title: 'Energy from charge and voltage',
                q: R`A 9 V battery pushes 20 C of charge around a circuit. How much energy does it transfer?`,
                steps: [
                    R`\(E=QV\).`,
                    R`\(E=20\times9=180\) J. Each of the 20 coulombs carries 9 J.`,
                ],
                answer: '180 J',
            },
            {
                title: 'Finding a voltage',
                q: R`A motor receives 36 J of energy when 3 C of charge pass through it. What is the voltage across the motor?`,
                steps: [
                    R`\(V=\frac{E}{Q}\).`,
                    R`\(V=\frac{36}{3}=12\) V.`,
                ],
                answer: '12 V',
            },
            {
                title: 'One cell in backwards',
                q: R`Four 1.5 V cells are joined in a row, but one is reversed, as shown. What is the voltage between X and Y?`,
                fig: cellRow([{ v: 1.5 }, { v: 1.5 }, { v: 1.5, rev: true }, { v: 1.5 }], { ends: ['X', 'Y'] }),
                steps: [
                    R`Three cells face one way: \(3\times1.5=4.5\) V.`,
                    R`One faces the other way and subtracts: \(4.5-1.5=3\) V.`,
                ],
                answer: '3 V',
            },
            {
                title: 'Cells in parallel',
                q: R`Three identical 1.5 V cells are connected in parallel to a bulb. What is the voltage across the bulb? One cell alone would light the bulb for 10 hours; about how long do the three last?`,
                fig: parallelCells(3, 1, 1.5),
                steps: [
                    R`Each coulomb passes through only one cell, so the voltage is 1.5 V — the same as one cell.`,
                    R`The three cells share the current, so they last about \(3\times10=30\) hours.`,
                ],
                answer: '1.5 V; about 30 hours',
            },
            {
                title: 'Voltmeter readings with a switch',
                q: R`A 6 V battery, a bulb and a switch are connected in a loop. The switch is open. What does a voltmeter read across the bulb? Across the switch?`,
                fig: vLoop([{ t: 'switch', label: 'S', across: 'V' }], [{ t: 'battery', label: '6 V' }], [{ t: 'bulb', label: 'L' }]),
                steps: [
                    R`The switch is open, so no current flows and the bulb gets no energy: 0 V across the bulb.`,
                    R`The whole 6 V "height difference" is across the gap in the switch: the voltmeter shown reads 6 V.`,
                ],
                answer: 'bulb 0 V; switch 6 V',
            },
            {
                title: 'Energy over time',
                q: R`A 12 V car headlight draws 5 A for 10 minutes. How much energy does it use, in kJ?`,
                steps: [
                    R`Convert the time: \(t=10\times60=600\) s.`,
                    R`Charge: \(Q=It=5\times600=3000\) C.`,
                    R`Energy: \(E=QV=3000\times12=36{,}000\) J \(=36\) kJ.`,
                ],
                answer: '36 kJ',
            },
        ],

        practice: [
            {
                id: 'everyday-voltage', name: 'Everyday voltages', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const [w, v] = rng.pick(SOURCES);
                        const wrong = rng.sample(VALS.filter(x => x !== v), 3).map(x => `${tn(x)} V`);
                        return mk(R`What is the usual voltage of ${w}?`, CA.mc(rng, `${tn(v)} V`, wrong), R`${capW(w)} gives about ${tn(v)} V.`, { type: 'ev', v, kind });
                    }
                    let four; do { four = rng.sample(SOURCES, 4); } while (new Set(four.map(s => s[1])).size < 4);
                    const best = four.reduce((a, b) => (b[1] > a[1] ? b : a));
                    if (kind === 1) return mk(R`Which of these has the highest voltage?`, CA.mc(rng, best[0], four.filter(s => s !== best).map(s => s[0])),
                        R`${four.map(s => `${s[0]}: ${tn(s[1])} V`).join('; ')}.`, { type: 'ev', kind, four, ansv: best[1] });
                    const low = four.reduce((a, b) => (b[1] < a[1] ? b : a));
                    return mk(R`Which of these has the lowest voltage?`, CA.mc(rng, low[0], four.filter(s => s !== low).map(s => s[0])),
                        R`${four.map(s => `${s[0]}: ${tn(s[1])} V`).join('; ')}.`, { type: 'ev', kind, four, ansv: low[1] });
                },
            },
            {
                id: 'energy-basic', name: 'Energy from charge and voltage (E = QV)', level: 1,
                gen(rng) {
                    const V = rng.pick([1.5, 3, 4.5, 5, 6, 9, 12, 24]), Q = rng.pick([2, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 100]);
                    const E = r4(Q * V);
                    const src = { 1.5: 'an AA cell', 3: 'a watch battery', 4.5: 'a flashlight battery', 5: 'a USB charger', 6: 'a lantern battery', 9: 'a smoke-alarm battery', 12: 'a car battery', 24: 'a truck battery' }[V];
                    const q = rng.bool() ? R`${capW(src)} (${tn(V)} V) moves ${Q} C of charge round a circuit. How much energy does it give the charge?`
                        : R`${Q} C of charge flows through ${src}, which has a voltage of ${tn(V)} V. How many joules of energy are transferred?`;
                    return mk(q, CA.num(E, 'J'), R`\(E=QV=${Q}\times${tn(V)}=${tn(E)}\) J.`, { type: 'E', Q, V });
                },
            },
            {
                id: 'voltage-basic', name: 'Voltage from energy and charge (V = E/Q)', level: 1,
                gen(rng) {
                    const V = rng.pick([1.5, 2, 3, 4.5, 5, 6, 9, 12, 24, 120]), Q = rng.pick([2, 4, 5, 6, 8, 10, 12, 20, 25, 40, 50]);
                    const E = r4(Q * V);
                    const where = rng.pick(['a bulb', 'a motor', 'a heater', 'a buzzer', 'a battery', 'a cell', 'a fan', 'a lamp']);
                    const q = rng.pick([R`${capW(where)} transfers ${E} J of energy when ${Q} C of charge pass through it. What is the voltage across it?`,
                        R`When ${Q} C of charge flows through ${where}, ${E} J of energy is transferred. Find the voltage.`]);
                    return mk(q, CA.num(V, 'V'), R`\(V=\frac{E}{Q}=\frac{${E}}{${Q}}=${tn(V)}\) V.`, { type: 'V', E, Q });
                },
            },
            {
                id: 'series-cells-basic', name: 'Cells in series', level: 1,
                gen(rng) {
                    const v = rng.pick([1.5, 1.5, 1.5, 2, 1.2, 3]), kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.int(2, 5);
                        return mk(R`${n} cells of ${tn(v)} V each are joined in series, all facing the same way, as shown. What is the voltage between X and Y?`, CA.num(r4(n * v), 'V'),
                            R`In series, voltages add: \(${n}\times${tn(v)}=${tn(r4(n * v))}\) V.`, { type: 'row', cells: Array(n).fill(v), rev: [] }, cellRow(Array.from({ length: n }, () => ({ v })), { ends: ['X', 'Y'] }));
                    }
                    if (kind === 1) {
                        const n = rng.int(2, 10), dev = rng.pick(['flashlight', 'toy robot', 'radio', 'remote-control car', 'clock', 'lantern', 'game controller']);
                        return mk(R`A ${dev} needs ${tn(r4(n * v))} V. How many ${tn(v)} V cells must be connected in series to supply it?`, CA.num(n),
                            R`\(${tn(r4(n * v))}\div${tn(v)}=${n}\) cells.`, { type: 'ncell', V: r4(n * v), v });
                    }
                    const n = rng.int(2, 6), dev = rng.pick(['flashlight', 'toy', 'torch', 'smoke alarm', 'bike light']);
                    return mk(R`A ${dev} holds ${n} cells of ${tn(v)} V in series. What total voltage does it get when they are all put in the right way round?`, CA.num(r4(n * v), 'V'),
                        R`\(${n}\times${tn(v)}=${tn(r4(n * v))}\) V.`, { type: 'row', cells: Array(n).fill(v), rev: [] });
                },
            },
            {
                id: 'voltage-facts', name: 'Voltage: words and facts', level: 1,
                gen(rng) {
                    const V = rng.pick([1.5, 3, 5, 6, 9, 12]);
                    const bank = [
                        ['What is the unit of voltage?', 'the volt (V)', ['the ampere (A)', 'the coulomb (C)', 'the joule (J)'], 'Voltage is measured in volts, after Alessandro Volta.'],
                        ['A voltage of 1 volt means…', '1 joule of energy for each coulomb of charge', ['1 coulomb of charge each second', '1 joule of energy each second', '1 ampere for each coulomb'], 'V = E/Q, so 1 V = 1 J/C.'],
                        [`A ${tn(V)} V battery gives each coulomb of charge that passes through it…`, `${tn(V)} J of energy`, [`${tn(V)} C of charge`, `${tn(V)} A of current`, `${tn(r4(1 / V))} J of energy`], `Voltage is energy per coulomb: ${tn(V)} V = ${tn(V)} J/C.`],
                        ['How should a voltmeter be connected to measure the voltage across a bulb?', 'in parallel, across the two ends of the bulb', ['in series with the bulb', 'to one end of the bulb only', 'in series with the battery'], 'Voltage is measured between two points, so the meter goes across the part.'],
                        ['Complete the sentence: we measure the current ___ a bulb and the voltage ___ it.', 'through … across', ['across … through', 'into … out of', 'around … under'], 'Current flows through a part; voltage is across it.'],
                        ['What is the difference between a cell and a battery?', 'A battery is two or more cells joined together.', ['A cell is bigger than a battery.', 'A battery makes current; a cell makes voltage.', 'There is no difference.'], 'A battery is a group of cells.'],
                        ['When a battery “goes flat”, what has it run out of?', 'its stored chemical energy', ['electrons', 'charge', 'current'], 'The charges are still in the circuit; what is used up is the chemical energy that lifts them.'],
                        ['What happens to the energy carried by the charges as they pass through a glowing bulb?', 'It is changed into light and heat.', ['It is destroyed.', 'It goes back into the battery.', 'It is changed into extra charge.'], 'Energy is never destroyed; the bulb converts it to light and heat.'],
                        ['Which instrument measures voltage?', 'a voltmeter', ['an ammeter', 'a thermometer', 'a compass'], 'A voltmeter measures voltage; an ammeter measures current.'],
                        ['What is another name for voltage?', 'potential difference', ['current', 'charge', 'capacity'], 'Voltage is also called potential difference (p.d.).'],
                        ['Why is a 120 V wall outlet dangerous when a 9 V battery is safe to touch?', 'A higher voltage can push a dangerous current through your body.', ['The outlet has more electrons in it.', 'The battery’s current is magnetic.', 'Wall outlets are made of a more dangerous metal.'], 'Higher voltage gives a bigger push, enough to drive a harmful current through skin.'],
                        ['An AA cell and a much bigger D cell are both 1.5 V. What is the main advantage of the D cell?', 'It stores more energy, so it lasts longer.', ['It has a higher voltage.', 'It gives each coulomb more energy.', 'It works when put in backwards.'], 'Size changes how much energy is stored, not the energy per coulomb.'],
                        ['In a circuit, where is energy given TO the charges?', 'in the battery', ['in the bulb', 'in the wires', 'in the switch'], 'The battery lifts each coulomb’s energy; the loads take it away.'],
                    ];
                    const [q, right, wrong, why] = rng.pick(bank);
                    return mk(q, CA.mc(rng, right, wrong), why, { type: 'fact', q, right });
                },
            },
            {
                id: 'charge-from-energy', name: 'Charge from energy and voltage', level: 2,
                gen(rng) {
                    const V = rng.pick([1.5, 3, 5, 6, 9, 12, 24, 120]), Q = rng.pick([4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 400, 500]);
                    const E = r4(Q * V), kJ = E >= 1000 && rng.bool(0.7);
                    const where = rng.pick(['a lamp', 'a motor', 'a toy', 'a heater', 'a speaker', 'a radio']);
                    const Etxt = kJ ? `${tn(E / 1000)} kJ` : `${fmt(E)} J`;
                    return mk(R`A ${tn(V)} V supply transfers ${Etxt} of energy to ${where}. How much charge flows through it, in coulombs?`, CA.num(Q, 'C'),
                        R`${kJ ? R`\(E=${tn(E / 1000)}\ \text{kJ}=${E}\) J. ` : ''}\(Q=\frac{E}{V}=\frac{${E}}{${tn(V)}}=${Q}\) C.`, { type: 'Q', E, V });
                },
            },
            {
                id: 'cells-mixed', name: 'Cells facing both ways', level: 2,
                gen(rng) {
                    const n = rng.int(3, 5), v = rng.pick([1.5, 1.5, 1.5, 2, 1.2]);
                    const nr = rng.int(1, Math.floor((n - 1) / 2) || 1);
                    const revIdx = rng.sample([...Array(n).keys()], nr);
                    const cells = Array.from({ length: n }, (_, i) => ({ v, rev: revIdx.includes(i) }));
                    const tot = r4((n - 2 * nr) * v);
                    return mk(R`${n} cells of ${tn(v)} V each are joined in a row, but ${nr === 1 ? 'one of them is' : `${nr} of them are`} the wrong way round, as shown. What is the voltage between X and Y?`, CA.num(tot, 'V'),
                        R`${n - nr} cells face one way: \(${n - nr}\times${tn(v)}=${tn(r4((n - nr) * v))}\) V. ${nr} face the other way and subtract \(${tn(r4(nr * v))}\) V: \(${tn(r4((n - nr) * v))}-${tn(r4(nr * v))}=${tn(tot)}\) V.`,
                        { type: 'row', cells: cells.map(c => c.v), rev: cells.map(c => c.rev) }, cellRow(cells, { ends: ['X', 'Y'] }));
                },
            },
            {
                id: 'parallel-cells', name: 'Cells in parallel', level: 2,
                gen(rng) {
                    const v = rng.pick([1.5, 1.5, 2, 1.2, 3]), kind = rng.int(0, 2);
                    if (kind === 0) {
                        const rows = rng.int(2, 3);
                        return mk(R`${rows} identical ${tn(v)} V cells are connected in parallel to a bulb L, as shown. What is the voltage across the bulb?`, CA.num(v, 'V'),
                            R`In parallel, each coulomb passes through only one cell, so the voltage is the same as one cell: ${tn(v)} V (not \(${rows}\times${tn(v)}\)).`, { type: 'par', rows, k: 1, v }, parallelCells(rows, 1, v));
                    }
                    if (kind === 1) {
                        const rows = rng.int(2, 3), k = rng.int(2, 3);
                        return mk(R`${rows} identical rows are connected in parallel to bulb L. Each row has ${k} cells of ${tn(v)} V in series, as shown. What is the voltage across the bulb?`, CA.num(r4(k * v), 'V'),
                            R`Go through one row: \(${k}\times${tn(v)}=${tn(r4(k * v))}\) V. Rows in parallel do not add their voltages.`, { type: 'par', rows, k, v }, parallelCells(rows, k, v));
                    }
                    const rows = rng.int(2, 5), T = rng.pick([4, 5, 6, 8, 10, 12, 15, 20]);
                    const thing = rng.pick(['a small lamp', 'a toy', 'a clock', 'an LED lantern', 'a radio']);
                    return mk(R`One ${tn(v)} V cell runs ${thing} for about ${T} hours. If ${rows} identical cells are connected in parallel instead, about how many hours will they run it?`, CA.num(rows * T, 'h'),
                        R`The voltage stays ${tn(v)} V, but the ${rows} cells share the current, so they last about \(${rows}\times${T}=${rows * T}\) hours.`, { type: 'life', rows, T });
                },
            },
            {
                id: 'voltmeter-readings', name: 'What does the voltmeter read?', level: 2,
                gen(rng) {
                    const V = rng.pick([1.5, 3, 4.5, 6, 9, 12]), [lt, lw, ll] = rng.pick(LOADS);
                    const bat = { t: 'battery', label: `${tn(V)} V` };
                    const kind = rng.int(0, 5);
                    let top, bottom, right, read, why, desc;
                    const sw = o => ({ t: o ? 'switch' : 'closed', label: 'S' });
                    if (kind === 0 || kind === 1) {
                        const open = kind === 1;
                        top = [{ t: lt, label: ll, across: 'V' }]; bottom = [bat]; right = [sw(open)];
                        read = open ? 0 : V; desc = `Switch S is ${open ? 'open' : 'closed'}. The voltmeter is connected across the ${lw}.`;
                        why = open ? R`No current flows, so the ${lw} receives no energy: 0 V.` : R`All the energy each coulomb gets from the battery is given up in the ${lw}: ${tn(V)} V.`;
                    } else if (kind === 2 || kind === 3) {
                        const open = kind === 2;
                        top = rng.bool() ? [{ ...sw(open), across: 'V' }, { t: lt, label: ll }] : [{ t: lt, label: ll }, { ...sw(open), across: 'V' }]; bottom = [bat]; right = [];
                        read = open ? V : 0; desc = `Switch S is ${open ? 'open' : 'closed'}. The voltmeter is connected across the switch.`;
                        why = open ? R`With the switch open, the whole ${tn(V)} V difference sits across the gap.` : R`A closed switch is just a piece of wire, so no energy is used across it: 0 V.`;
                    } else if (kind === 4) {
                        top = [{ t: 'wire', label: '', across: 'V' }, { t: lt, label: ll }]; bottom = [bat]; right = [sw(false)];
                        read = 0; desc = 'Switch S is closed. The voltmeter is connected across a piece of plain wire.';
                        why = R`Almost no energy is used along a wire, so the reading is 0 V.`;
                    } else {
                        const open = rng.bool();
                        top = [{ ...bat, across: 'V' }]; bottom = [{ t: lt, label: ll }]; right = [sw(open)];
                        read = V; desc = `Switch S is ${open ? 'open' : 'closed'}. The voltmeter is connected across the battery. (Treat the battery as ideal.)`;
                        why = R`The battery always lifts each coulomb by ${tn(V)} V, whether or not current is flowing.`;
                    }
                    return mk(R`The battery is ${tn(V)} V. ${desc} What does the voltmeter read?`, CA.num(read, 'V'), why,
                        { type: 'vm', kind, V, top, bottom, right }, vLoop(top, bottom, right));
                },
            },
            {
                id: 'energy-units', name: 'E = QV with kJ, kC and mC', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const kC = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]), V = rng.pick([6, 9, 12, 24]);
                        const E = r4(kC * V);
                        return mk(R`A ${V} V battery moves ${tn(kC)} kC of charge. How much energy does it transfer, in kJ?`, CA.num(E, 'kJ'),
                            R`\(E=QV=${tn(kC * 1000)}\times${V}=${fmt(E * 1000)}\) J \(=${tn(E)}\) kJ.`, { type: 'Eu', Q: kC * 1000, V, out: 'kJ', topic: 'eu0' });
                    }
                    if (kind === 1) {
                        const E = rng.pick([1.2, 1.8, 2.4, 3, 3.6, 4.8, 6, 7.2, 9, 12, 18, 24, 36]), V = rng.pick([3, 6, 9, 12]);
                        const Q = r4(E * 1000 / V);
                        if (!Number.isInteger(Q)) return this.gen(rng);
                        return mk(R`A ${V} V battery delivers ${tn(E)} kJ of energy. How much charge, in coulombs, passed through it?`, CA.num(Q, 'C'),
                            R`\(E=${tn(E)}\ \text{kJ}=${fmt(E * 1000)}\) J. \(Q=\frac{E}{V}=\frac{${E * 1000}}{${V}}=${fmt(Q)}\) C.`, { type: 'Q', E: E * 1000, V, topic: 'eu1' });
                    }
                    if (kind === 2) {
                        const mC = rng.pick([50, 100, 200, 250, 300, 400, 500, 600, 800]), V = rng.pick([1.5, 3, 5, 6, 9]);
                        const E = r4(mC / 1000 * V);
                        return mk(R`A ${tn(V)} V ${V <= 3 ? 'cell' : 'battery'} pushes ${mC} mC of charge through a buzzer. How much energy is transferred, in joules? (1 mC = 0.001 C)`, CA.num(E, 'J'),
                            R`\(Q=${mC}\ \text{mC}=${tn(mC / 1000)}\) C. \(E=QV=${tn(mC / 1000)}\times${tn(V)}=${tn(E)}\) J.`, { type: 'Eu', Q: mC / 1000, V, out: 'J', topic: 'eu2' });
                    }
                    const V = rng.pick([3, 4.5, 6, 9, 12, 24]), Q = rng.pick([100, 200, 250, 400, 500, 600, 800, 1000, 1500, 2000]);
                    const E = r4(Q * V / 1000);
                    if (!isNice(E, 2)) return this.gen(rng);
                    return mk(R`${Q} C of charge flows through a ${tn(V)} V lamp. How much energy does the lamp receive, in kJ?`, CA.num(E, 'kJ'),
                        R`\(E=QV=${Q}\times${tn(V)}=${fmt(r4(Q * V))}\) J \(=${tn(E)}\) kJ.`, { type: 'Eu', Q, V, out: 'kJ', topic: 'eu3' });
                },
            },
            {
                id: 'cells-for-energy', name: 'How many cells? Energy per coulomb', level: 2,
                gen(rng) {
                    const v = rng.pick([1.5, 1.5, 2, 1.2]), n = rng.int(2, 8), Q = rng.pick([2, 4, 5, 10, 20, 25, 40, 50]);
                    const V = r4(n * v), E = r4(Q * V), kind = rng.int(0, 1);
                    if (kind === 0) return mk(R`A battery is made of identical ${tn(v)} V cells in series. It gives ${tn(E)} J of energy to ${Q} C of charge. How many cells does it have?`, CA.num(n),
                        R`Voltage \(=\frac{${tn(E)}}{${Q}}=${tn(V)}\) V. Cells \(=${tn(V)}\div${tn(v)}=${n}\).`, { type: 'cfe', E, Q, v });
                    return mk(R`A battery of ${n} cells in series gives ${tn(E)} J of energy to every ${Q} C of charge. What is the voltage of each cell?`, CA.num(v, 'V'),
                        R`Battery voltage \(=\frac{${tn(E)}}{${Q}}=${tn(V)}\) V, so each cell is \(${tn(V)}\div${n}=${tn(v)}\) V.`, { type: 'cfe2', E, Q, n });
                },
            },
            {
                id: 'energy-vit', name: 'Energy over time (E = VIt)', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const devs = [['a bike light', 6, [0.2, 0.5]], ['a car headlight', 12, [4, 5]], ['a toy motor', 3, [0.4, 0.8]], ['a phone charging from USB', 5, [1, 2]], ['a flashlight', 4.5, [0.2, 0.4]], ['a 12 V fan', 12, [0.5, 1.5]], ['a radio', 9, [0.1, 0.2]], ['a doorbell', 9, [0.2, 0.5]]];
                    const [w, V, [lo, hi]] = rng.pick(devs);
                    if (kind === 0) {   // mA and minutes → J
                        const mA = rng.pick([100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1500, 2000, 4000, 5000]), min = rng.pick([1, 2, 3, 4, 5, 10, 15, 20, 30]);
                        if (mA / 1000 < lo || mA / 1000 > hi) return this.gen(rng);
                        const E = r4(V * mA / 1000 * min * 60);
                        return mk(R`${capW(w)} runs at ${tn(V)} V and draws ${mA} mA. How much energy does it use in ${min} minute${min > 1 ? 's' : ''}, in joules?`, CA.num(E, 'J'),
                            R`\(I=${tn(mA / 1000)}\) A, \(t=${min * 60}\) s. \(Q=It=${tn(r4(mA / 1000 * min * 60))}\) C, so \(E=QV=${tn(r4(mA / 1000 * min * 60))}\times${tn(V)}=${fmt(E)}\) J.`,
                            { type: 'vit', V, I: mA / 1000, t: min * 60, out: 'J', topic: 'vit:' + w });
                    }
                    if (kind === 1) {   // A and hours → kJ
                        const I = rng.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2, 4, 5]), h = rng.pick([0.5, 1, 1.5, 2, 3, 4]);
                        if (I < lo || I > hi) return this.gen(rng);
                        const E = r4(V * I * h * 3600 / 1000);
                        if (!isNice(E, 2)) return this.gen(rng);
                        return mk(R`${capW(w)} runs at ${tn(V)} V and draws ${tn(I)} A for ${tn(h)} hour${h === 1 ? '' : 's'}. How much energy does it use, in kJ?`, CA.num(E, 'kJ'),
                            R`\(t=${tn(h)}\times3600=${fmt(h * 3600)}\) s. \(E=VIt=${tn(V)}\times${tn(I)}\times${fmt(h * 3600)}=${fmt(r4(E * 1000))}\) J \(=${tn(E)}\) kJ.`,
                            { type: 'vit', V, I, t: h * 3600, out: 'kJ', topic: 'vit:' + w });
                    }
                    const I = rng.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2, 4, 5]), min = rng.pick([1, 2, 5, 10, 20, 30]);   // find current
                    if (I < lo || I > hi) return this.gen(rng);
                    const E = r4(V * I * min * 60);
                    return mk(R`${capW(w)} runs at ${tn(V)} V and uses ${fmt(E)} J of energy in ${min} minute${min > 1 ? 's' : ''}. What current does it draw, in A?`, CA.num(I, 'A'),
                        R`\(Q=\frac{E}{V}=\frac{${E}}{${tn(V)}}=${tn(r4(E / V))}\) C in \(${min * 60}\) s, so \(I=\frac{${tn(r4(E / V))}}{${min * 60}}=${tn(I)}\) A.`, { type: 'vit-i', V, E, t: min * 60, topic: 'vit:' + w });
                },
            },
            {
                id: 'battery-energy', name: 'Energy stored in a battery', level: 3,
                gen(rng) {
                    const packs = [['a phone battery', 3.7, [2500, 3000, 3500, 4000, 4500, 5000]], ['a power bank', 5, [5000, 10000, 15000, 20000]], ['an AA cell', 1.5, [2000, 2500, 2800]],
                        ['a drone battery', 11.1, [2000, 3000, 4000]], ['a laptop battery', 11.1, [4000, 5000, 6000]], ['a smoke-alarm battery', 9, [400, 500, 600]], ['a tablet battery', 3.7, [6000, 7000, 8000]], ['a car battery', 12, [40000, 50000, 60000]]];
                    const kind = rng.int(0, 2);
                    const [w, V, caps] = rng.pick(packs);
                    const cap = rng.pick(caps), Q = cap * 3.6, EkJ = V * Q / 1000;
                    if (kind === 0) {
                        const show = sig3(EkJ);
                        return mk(R`${capW(w)} is rated ${tn(V)} V and ${cap.toLocaleString('en-US')} mAh. How much energy does it store, in kJ? (1 mAh = 3.6 C.) Give your answer to 3 significant figures.`,
                            EL.ans(EkJ, 'kJ', 0.005, { show: CA.m(tn(show)) }),
                            R`\(Q=${cap}\times3.6=${fmt(Q)}\) C. \(E=QV=${fmt(Q)}\times${tn(V)}=${fmt(r4(EkJ * 1000))}\) J \(\approx${tn(show)}\) kJ.`, { type: 'be', V, cap, out: 'kJ', topic: 'be:' + w });
                    }
                    const mA = rng.pick([100, 200, 250, 400, 500, 1000, 2000]), life = cap / mA;
                    const hrs = rng.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 20]);
                    if (hrs >= life || life > 300) return this.gen(rng);
                    if (kind === 1) {
                        const E = r4(V * mA / 1000 * hrs * 3600 / 1000);
                        if (!isNice(E, 2)) return this.gen(rng);
                        return mk(R`${capW(w)} is rated ${tn(V)} V and ${cap.toLocaleString('en-US')} mAh. It powers a device drawing ${mA} mA for ${tn(hrs)} hour${hrs === 1 ? '' : 's'}. How much energy does it deliver, in kJ?`,
                            CA.num(E, 'kJ'), R`\(Q=It=${tn(mA / 1000)}\times${fmt(hrs * 3600)}=${fmt(r4(mA / 1000 * hrs * 3600))}\) C (well within its ${cap} mAh). \(E=QV=${fmt(r4(mA / 1000 * hrs * 3600))}\times${tn(V)}=${fmt(r4(E * 1000))}\) J \(=${tn(E)}\) kJ.`,
                            { type: 'be2', V, mA, t: hrs * 3600, topic: 'be:' + w });
                    }
                    const pct = r4(mA * hrs / cap * 100);
                    if (!isNice(pct, 1)) return this.gen(rng);
                    return mk(R`${capW(w)} is rated ${tn(V)} V and ${cap.toLocaleString('en-US')} mAh, and it starts fully charged. A device draws ${mA} mA from it for ${tn(hrs)} hour${hrs === 1 ? '' : 's'}. What percentage of the stored energy has been used?`,
                        CA.num(pct, '%'), R`Charge used: \(${mA}\times${tn(hrs)}=${fmt(r4(mA * hrs))}\) mAh out of ${cap} mAh. The voltage is the same for every coulomb, so the energy used is the same fraction: \(\frac{${fmt(r4(mA * hrs))}}{${cap}}\times100=${tn(pct)}\%\).`,
                        { type: 'be3', mA, hrs, cap, topic: 'be:' + w });
                },
            },
            {
                id: 'cells-combo', name: 'Cell puzzles', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const v = rng.pick([1.5, 1.5, 2]);
                    if (kind === 0) {   // voltage between two lettered points on a row
                        const n = rng.int(4, 5), revIdx = rng.sample([...Array(n).keys()], rng.int(0, 2));
                        const cells = Array.from({ length: n }, (_, i) => ({ v, rev: revIdx.includes(i) }));
                        const pts = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, n + 1);
                        let a, b; do { [a, b] = rng.sample([...Array(n + 1).keys()], 2).sort((x, y) => x - y); } while (b - a < 2);
                        const net = cells.slice(a, b).reduce((s, c) => s + (c.rev ? -1 : 1), 0);
                        const val = r4(Math.abs(net) * v);
                        const fw = cells.slice(a, b).filter(c => !c.rev).length, bw = b - a - fw;
                        return mk(R`Cells of ${tn(v)} V are joined in a row as shown. A voltmeter is connected between points ${pts[a]} and ${pts[b]}. What does it read? (Give the size of the voltage.)`, CA.num(val, 'V'),
                            R`Between ${pts[a]} and ${pts[b]} there are ${b - a} cells: ${fw} facing one way and ${bw} the other. \(|${fw}-${bw}|\times${tn(v)}=${tn(val)}\) V.`,
                            { type: 'pts', cells: cells.map(c => c.rev), a, b, v }, cellRow(cells, { points: pts }));
                    }
                    if (kind === 1) {   // row with reversed cells, energy for Q
                        const n = rng.int(3, 5), nr = rng.int(1, Math.floor((n - 1) / 2) || 1), Q = rng.pick([5, 10, 12, 20, 25, 30, 40, 50, 60]);
                        const revIdx = rng.sample([...Array(n).keys()], nr);
                        const cells = Array.from({ length: n }, (_, i) => ({ v, rev: revIdx.includes(i) }));
                        const Vt = r4((n - 2 * nr) * v), E = r4(Q * Vt);
                        return mk(R`The row of ${tn(v)} V cells shown is connected to a lamp, and ${Q} C of charge flows through it. How much energy does the lamp receive?`, CA.num(E, 'J'),
                            R`Total voltage \(=(${n - nr}-${nr})\times${tn(v)}=${tn(Vt)}\) V. \(E=QV=${Q}\times${tn(Vt)}=${tn(E)}\) J.`,
                            { type: 'rowE', rev: cells.map(c => c.rev), v, Q }, cellRow(cells, { ends: ['X', 'Y'] }));
                    }
                    const rows = rng.int(2, 3), k = rng.int(2, 3), Q = rng.pick([10, 15, 20, 30, 40, 60]);   // parallel rows + energy
                    const Vb = r4(k * v), E = r4(Vb * Q);
                    return mk(R`The cells shown (each ${tn(v)} V) light bulb L. How much energy does the bulb receive when ${Q} C of charge flows through it?`, CA.num(E, 'J'),
                        R`One row has \(${k}\times${tn(v)}=${tn(Vb)}\) V, and parallel rows do not add. \(E=QV=${Q}\times${tn(Vb)}=${tn(E)}\) J.`, { type: 'parE', rows, k, v, Q }, parallelCells(rows, k, v));
                },
            },
        ],

        assignment: [
            ['everyday-voltage', 3], ['energy-basic', 3], ['voltage-basic', 3], ['series-cells-basic', 3], ['voltage-facts', 3],
            ['charge-from-energy', 4], ['cells-mixed', 4], ['parallel-cells', 4], ['voltmeter-readings', 4], ['energy-units', 4], ['cells-for-energy', 3],
            ['energy-vit', 4], ['battery-energy', 4], ['cells-combo', 4],
        ],
    });
})();
