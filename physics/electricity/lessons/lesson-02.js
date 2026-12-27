/* Electricity · Lesson 2: Circuits, Symbols & Current */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const tn = CA.tex.num;
    const r4 = x => CA.round(x, 4);

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const SUB = ['₀', '₁', '₂', '₃', '₄', '₅'];
    const list = a => (a.length === 1 ? a[0] : a.length === 2 ? `${a[0]} and ${a[1]}` : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
    const isNice = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-9;

    /** Words for a set of lit bulbs, out of `all`. */
    function setWords(lit, all) {
        if (!lit.length) return 'No bulbs light.';
        if (lit.length === all.length) return all.length === 2 ? 'Both bulbs light.' : `All ${['', '', 'two', 'three', 'four'][all.length]} bulbs light.`;
        return `${list(lit)} only`;
    }
    /** Multiple choice for "which bulbs light", with wrong sets from real mistakes first. */
    function bulbChoice(rng, lit, all, mistakes) {
        const key = s => all.filter(b => s.includes(b));
        const right = setWords(key(lit), all);
        const wrong = [];
        const add = s => { const w = setWords(key(s), all); if (w !== right && !wrong.includes(w)) wrong.push(w); };
        mistakes.forEach(add);
        add(all); add([]); add(all.filter(b => !lit.includes(b)));
        for (let k = 0; wrong.length < 3 && k < 50; k++) add(all.filter(() => rng.bool()));
        return CA.mc(rng, right, wrong.slice(0, 3));
    }
    const SYMNAME = t => ({ switch: 'open switch', closed: 'closed switch' }[t] || EL.names[t]);
    const symFig = t => F.svg(110, 50, EL.part(t, 55, 25, 0), { label: 'circuit symbol' });

    // ── Context lists ────────────────────────────────────────────────────
    // Devices with a realistic range of current (A), so a toaster never draws 20 mA.
    const DEVS = [['a flashlight bulb', 0.2, 1], ['a toy car motor', 0.2, 2], ['an electric toothbrush', 0.1, 0.8], ['a bike light', 0.05, 0.6], ['a doorbell', 0.1, 1],
        ['a small fan', 0.1, 1], ['a radio', 0.05, 0.5], ['a string of fairy lights', 0.02, 0.5], ['an LED', 0.01, 0.03], ['a toaster', 5, 10], ['a hair dryer', 8, 15],
        ['a phone charger cable', 0.5, 3], ['a laptop charger cable', 1, 4], ['an electric kettle', 10, 13], ['a car headlight', 4, 6], ['a space heater', 8, 12.5],
        ['a game console', 1, 2], ['a toy train', 0.3, 1.5], ['a desk lamp', 0.3, 1], ['a microwave oven', 8, 12]];
    /** A device that really could draw current I (in A), or null. */
    const devFor = (rng, I) => { const ok = DEVS.filter(d => I >= d[1] && I <= d[2]); return ok.length ? rng.pick(ok)[0] : null; };
    const capW = w => w[0].toUpperCase() + w.slice(1);

    CA.register({
        id: 2,

        tutorial: [
            {
                h: 'A complete loop',
                html: R`
                <p>Connect a bulb to a battery with only one wire and nothing happens. Connect a second wire from the bulb back
                   to the battery and it lights at once. Electricity needs a <strong>complete path</strong> — a loop that
                   leaves the battery, goes through the bulb, and comes back to the battery's other end. Such a loop is a
                   <strong>circuit</strong> (the word comes from "circle").</p>
                ${F.row(F.cap(EL.loop({ top: [{ t: 'bulb', label: 'bulb' }], bottom: [{ t: 'battery', label: 'battery' }], right: [{ t: 'closed', label: 'closed' }] }, { w: 170 }), 'closed circuit: the bulb lights'),
                    F.cap(EL.loop({ top: [{ t: 'bulb', label: 'bulb' }], bottom: [{ t: 'battery', label: 'battery' }], right: [{ t: 'switch', label: 'open' }] }, { w: 170 }), 'open circuit: the bulb is off'))}
                <p>Think of a <strong>bicycle chain</strong>. The pedals (the battery) push the chain round, and the chain
                   turns the back wheel (the bulb). The chain is a loop: cut it anywhere and the wheel stops, even though
                   the pedals still turn. In a circuit, the "chain" is the charged particles that are <em>already in every
                   wire</em>. The battery pushes them all round at once, which is why the bulb lights the instant you flip
                   the switch, even though each electron creeps along slower than a snail.</p>
                <div class="ca-key"><strong>Key idea.</strong> A <strong>closed circuit</strong> is an unbroken loop and
                   current flows. An <strong>open circuit</strong> has a break somewhere — an open switch, a loose wire, a
                   broken filament — and no current flows anywhere in that loop.</div>
                <p>A <strong>switch</strong> is simply a way to make and break the loop on purpose. When you turn a light
                   "on", you <em>close</em> the switch; "off" means the switch is <em>open</em>. (Yes — "closed" means on!)</p>`,
            },
            {
                h: 'Circuit symbols',
                html: R`
                <p>Drawing real batteries and bulbs takes ages, so scientists and engineers everywhere use the same simple
                   <strong>circuit symbols</strong>. A <strong>circuit diagram</strong> uses straight lines for wires and
                   these symbols for the parts:</p>
                ${F.row(EL.legend(['cell', 'battery', 'bulb', 'switch', 'closed', 'resistor', 'ammeter', 'voltmeter', 'motor', 'fuse', 'led', 'variable']))}
                <ul>
                    <li>A <strong>cell</strong> is one long line and one short thick line. The <strong>long line is the +
                        terminal</strong>, the short line the − terminal.</li>
                    <li>A <strong>battery</strong> is two or more cells joined together. (In everyday speech an AA "battery" is
                        really a single cell.)</li>
                    <li>A <strong>lamp</strong> (bulb) is a circle with a cross. Meters are circles with a letter:
                        <strong>A</strong> for ammeter (measures current), <strong>V</strong> for voltmeter (measures voltage),
                        <strong>M</strong> for motor.</li>
                    <li>A <strong>dot</strong> where wires meet means they are joined (a junction).</li>
                </ul>
                <div class="ca-tip">A circuit diagram shows how parts are <em>connected</em>, not where they sit. You can
                   stretch, bend or rotate the wires; as long as the same parts connect to the same parts, it is the same
                   circuit.</div>`,
            },
            {
                h: 'Which bulbs light? Open and short circuits',
                html: R`
                <p>To decide whether a bulb lights, trace a path with your finger: start at the + terminal, go
                   <strong>through the bulb</strong>, and get back to the − terminal without crossing an open switch or a
                   gap. If you can, the bulb lights.</p>
                ${F.row(EL.ladder({ source: [{ t: 'battery', label: '' }], branches: [[{ t: 'bulb', label: 'L₁' }, { t: 'switch', label: 'S₁' }], [{ t: 'bulb', label: 'L₂' }, { t: 'closed', label: 'S₂' }]] }))}
                <p>Here the circuit splits into two <strong>branches</strong> (you'll study these in Lesson 6). S₁ is open,
                   so there is no complete path through L₁: L₁ is off. S₂ is closed, so L₂ lights. Each switch only controls
                   its own branch. A switch next to the battery, before the branches split, would control both bulbs.</p>
                <p>A <strong>short circuit</strong> is a path with (almost) nothing in it — just wire. Current always takes
                   the easy way, so it rushes through the bare wire and <strong>skips</strong> any bulb connected alongside:</p>
                ${F.row(EL.ladder({ source: [{ t: 'battery', label: '' }], branches: [[{ t: 'bulb', label: 'L' }], [{ t: 'wire', label: 'bare wire' }]] }))}
                <p>Bulb L does not light. Worse, the battery now drives a huge current through the wire: the wire gets hot,
                   the battery drains fast and can overheat, leak or even catch fire.</p>
                <div class="ca-warn"><strong>Safety.</strong> Never connect a wire straight across a battery, and never
                   push anything metal into an outlet. Shorts in house wiring are what fuses and circuit breakers are there
                   to stop (Lesson 9).</div>`,
            },
            {
                h: 'Current: a flow of charge',
                html: R`
                <p>In Lesson 1 you met electric charge. When charge <strong>flows</strong>, we have an electric
                   <strong>current</strong>. In a metal wire, the moving charges are the free electrons.</p>
                <p>Picture people walking through a doorway. The <em>current</em> is how many people pass through each
                   second. For electricity we count the charge, in coulombs, passing a point each second:</p>
                <div class="ca-formula">\[ I = \frac{Q}{t} \qquad \text{current} = \frac{\text{charge}}{\text{time}} \]</div>
                <p>Current is measured in <strong>amperes</strong> ("amps", <strong>A</strong>), named after André-Marie
                   Ampère. <strong>1 ampere = 1 coulomb per second.</strong> Small currents are given in
                   <strong>milliamperes</strong>: 1 mA = 0.001 A, so 1 A = 1000 mA.</p>
                <table>
                    <tr><th>Device</th><th>Typical current</th></tr>
                    <tr><td>LED indicator light</td><td>about 20 mA</td></tr>
                    <tr><td>flashlight bulb</td><td>about 0.3–0.5 A</td></tr>
                    <tr><td>phone charging</td><td>about 1–3 A</td></tr>
                    <tr><td>toaster</td><td>about 7–10 A</td></tr>
                    <tr><td>car starter motor</td><td>about 150 A</td></tr>
                    <tr><td>lightning bolt</td><td>about 30,000 A</td></tr>
                </table>
                <div class="ca-warn">Just 0.1 A through a person's chest can stop the heart. It is current through the body
                   that hurts you — and household voltage can easily drive that much.</div>`,
            },
            {
                h: 'Calculating with Q = It',
                html: R`
                <p>The same relationship can be written three ways. Cover the one you want:</p>
                <div class="ca-formula">\[ Q = I\,t \qquad I = \frac{Q}{t} \qquad t = \frac{Q}{I} \]</div>
                <p>with \(Q\) in coulombs (C), \(I\) in amperes (A) and \(t\) in seconds (s).</p>
                <ul>
                    <li>A bulb carries 0.5 A for 2 minutes. \(t=2\times60=120\) s, so \(Q=0.5\times120=60\) C.</li>
                    <li>90 C passes in 30 s: \(I=\frac{90}{30}=3\) A.</li>
                    <li>How long for 300 C at 250 mA? \(I=0.25\) A, so \(t=\frac{300}{0.25}=1200\) s \(=20\) minutes.</li>
                </ul>
                <div class="ca-warn"><strong>Convert first!</strong> Minutes → seconds (\(\times60\)), hours → seconds
                   (\(\times3600\)), mA → A (\(\div1000\)). Forgetting is the number-one mistake in this lesson.</div>
                <p><strong>Battery capacity in mAh.</strong> A phone battery labeled 3000 mAh (milliamp-hours) can supply
                   3000 mA for 1 hour, or 300 mA for 10 hours, or 1500 mA for 2 hours:</p>
                <div class="ca-formula">\[ \text{running time (h)} = \frac{\text{capacity (mAh)}}{\text{current (mA)}} \]</div>
                <p>A milliamp-hour is a unit of <em>charge</em>: \(1\ \text{mAh}=0.001\ \text{A}\times3600\ \text{s}=3.6\) C.
                   So a 3000 mAh battery holds \(3000\times3.6=10{,}800\) C of charge to send round a circuit.</p>`,
            },
            {
                h: 'Conventional current and electron flow',
                html: R`
                <p>Long before anyone knew about electrons, scientists agreed to draw current flowing out of the
                   <strong>+ terminal</strong>, round the circuit, and into the <strong>− terminal</strong>. This is
                   <strong>conventional current</strong>, and it is still used in every circuit diagram today.</p>
                ${F.row(EL.loop({ top: [{ t: 'bulb', label: 'bulb' }], bottom: [{ t: 'battery', label: '+ on the left' }] }, { current: 'I', w: 170 }))}
                <p>Later we learned that in metal wires the moving particles are electrons, which are negative. They are
                   pushed away from the − terminal and pulled toward the + terminal, so they really drift the
                   <strong>opposite way</strong>.</p>
                <table>
                    <tr><th></th><th>Direction outside the battery</th></tr>
                    <tr><td>conventional current</td><td>from + to −</td></tr>
                    <tr><td>electron flow</td><td>from − to +</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> Both describe the same current; a flow of negative charge
                   one way has the same effect as positive charge moving the other way. When a question says "current"
                   it means conventional current, + to −.</div>
                <p>In the diagram above the battery's long plate (+) is on the left, so conventional current goes up the left
                   wire, left to right through the bulb, and down the right wire. Electrons go round the other way.</p>`,
            },
            {
                h: 'Measuring current with an ammeter',
                html: R`
                <p>An <strong>ammeter</strong> measures the current flowing <em>through</em> it. To measure the current in a
                   part of a circuit, you must make that current flow through the meter: break the circuit and put the
                   ammeter <strong>in series</strong> — in the loop, one after the other.</p>
                ${F.row(EL.loop({ top: [{ t: 'bulb', label: 'L₁' }, { t: 'bulb', label: 'L₂' }], left: [{ t: 'ammeter', label: 'A₁' }], right: [{ t: 'ammeter', label: 'A₂' }], bottom: [{ t: 'battery', label: '' }, { t: 'ammeter', label: 'A₃' }] }, { w: 170 }))}
                <p>Here is a surprise for many people: <strong>all three ammeters show the same reading.</strong> The
                   current is not "used up" by the bulbs. The same charges that go into a bulb come out of it; what the
                   bulb uses is their <em>energy</em> (next lesson). Like cars on a one-lane loop road, the number passing
                   any point each second is the same everywhere.</p>
                <div class="ca-key"><strong>Key idea.</strong> In a single loop (a <strong>series</strong> circuit), the
                   current is the same at every point. (Lesson 5 explores series circuits in detail.)</div>
                <div class="ca-warn"><strong>Never connect an ammeter across (in parallel with) a part, or straight across a
                   battery.</strong> An ammeter lets current through very easily, so it would make a short circuit: a huge
                   current, a dead bulb and possibly a broken meter. If the needle swings below zero, the meter is
                   connected the wrong way round: its + terminal must face the + side of the battery.</div>`,
            },
        ],

        summary: [
            { topic: 'Circuits', points: [
                'A complete (closed) loop is needed for current to flow.',
                'Open circuit: a break, no current. Short circuit: a bare-wire path that skips parts; dangerous.',
                'Trace a path from + through the bulb back to − to see if it lights.',
            ] },
            { topic: 'Symbols', points: [
                'Cell: long line is +. Battery = several cells.',
                'Bulb ⊗, ammeter Ⓐ, voltmeter Ⓥ, motor Ⓜ; a dot joins wires.',
            ] },
            { topic: 'Current', points: [
                R`\(I=\frac{Q}{t}\): amperes = coulombs per second. 1 A = 1000 mA.`,
                R`\(Q=It\), \(t=\frac{Q}{I}\). Convert minutes, hours and mA first.`,
                R`Running time (h) = capacity (mAh) ÷ current (mA); 1 mAh = 3.6 C.`,
            ] },
            { topic: 'Direction & meters', points: [
                'Conventional current: + to −. Electrons: − to +.',
                'Ammeter in series. In a single loop the current is the same everywhere.',
            ] },
        ],

        examples: [
            {
                title: 'Which bulbs light?',
                q: R`In the circuit shown, switch S is closed, S₁ is open and S₂ is closed. Which bulbs light?`,
                fig: EL.ladder({ source: [{ t: 'battery', label: '' }, { t: 'closed', label: 'S' }], branches: [[{ t: 'bulb', label: 'L₁' }, { t: 'switch', label: 'S₁' }], [{ t: 'bulb', label: 'L₂' }, { t: 'closed', label: 'S₂' }], [{ t: 'bulb', label: 'L₃' }]] }, { gap: 70 }),
                steps: [
                    R`S is next to the battery, so it controls everything. It is closed, so current can leave the battery.`,
                    R`L₁'s branch has S₁ open: no complete path, so L₁ is off.`,
                    R`L₂'s branch has S₂ closed, and L₃'s branch has no switch: both have a complete path.`,
                ],
                answer: 'L₂ and L₃',
            },
            {
                title: 'Finding the current',
                q: R`A charge of 90 C flows through a toy motor in 30 seconds. What is the current?`,
                steps: [
                    R`\(I=\frac{Q}{t}\).`,
                    R`\(I=\frac{90\ \text{C}}{30\ \text{s}}=3\) A.`,
                ],
                answer: '3 A',
            },
            {
                title: 'Milliamps and minutes',
                q: R`An electric toothbrush draws 250 mA for 8 minutes. How much charge flows through it?`,
                steps: [
                    R`Convert: \(I=250\ \text{mA}=0.25\) A and \(t=8\times60=480\) s.`,
                    R`\(Q=It=0.25\times480=120\) C.`,
                ],
                answer: '120 C',
            },
            {
                title: 'How long will the battery last?',
                q: R`A 3000 mAh battery powers a game controller that draws 250 mA. How long can it run? How much charge does the full battery hold?`,
                steps: [
                    R`Running time \(=\frac{3000\ \text{mAh}}{250\ \text{mA}}=12\) hours.`,
                    R`Charge: \(1\ \text{mAh}=3.6\) C, so \(3000\times3.6=10{,}800\) C.`,
                    R`Check with \(Q=It\): \(0.25\ \text{A}\times(12\times3600\ \text{s})=10{,}800\) C. ✓`,
                ],
                answer: '12 hours; 10,800 C',
            },
            {
                title: 'Ammeters in a single loop',
                q: R`Ammeter A₁ reads 0.4 A. What do A₂ and A₃ read? How much charge passes through A₃ in 1 minute?`,
                fig: EL.loop({ top: [{ t: 'bulb', label: 'L₁' }, { t: 'bulb', label: 'L₂' }], left: [{ t: 'ammeter', label: 'A₁' }], right: [{ t: 'ammeter', label: 'A₂' }], bottom: [{ t: 'battery', label: '' }, { t: 'ammeter', label: 'A₃' }] }, { w: 170 }),
                steps: [
                    R`There is only one loop, so the current is the same at every point: A₂ and A₃ both read 0.4 A.`,
                    R`The bulbs do not use up current — they use energy.`,
                    R`\(Q=It=0.4\times60=24\) C.`,
                ],
                answer: '0.4 A each; 24 C',
            },
            {
                title: 'Counting electrons',
                q: R`A current of 0.8 A flows in a wire. How many electrons pass a point each second? (\(e=1.6\times10^{-19}\) C.)`,
                steps: [
                    R`0.8 A means 0.8 C passes each second.`,
                    R`Number of electrons \(=\frac{0.8}{1.6\times10^{-19}}=0.5\times10^{19}=5\times10^{18}\).`,
                    R`That's five billion billion electrons every second — and each one is still drifting slower than a snail!`,
                ],
                answer: R`\(5\times10^{18}\) electrons per second`,
            },
        ],

        practice: [
            {
                id: 'symbol-name', name: 'Circuit symbols', level: 1,
                gen(rng) {
                    const TYPES = ['cell', 'battery', 'bulb', 'switch', 'closed', 'resistor', 'ammeter', 'voltmeter', 'motor', 'fuse', 'led', 'variable'];
                    const CONF = { cell: ['battery', 'capacitor'], battery: ['cell', 'capacitor'], bulb: ['ammeter', 'motor'], switch: ['closed', 'fuse'], closed: ['switch', 'wire'],
                        resistor: ['variable', 'fuse'], ammeter: ['voltmeter', 'motor'], voltmeter: ['ammeter', 'motor'], motor: ['ammeter', 'voltmeter'], fuse: ['resistor', 'switch'],
                        led: ['diode', 'bulb'], variable: ['resistor', 'ldr'] };
                    const t = rng.pick(TYPES);
                    const wrongT = [...CONF[t], ...rng.shuffle(TYPES.filter(x => x !== t && !CONF[t].includes(x)))].slice(0, 3);
                    if (rng.bool(0.6)) {
                        return mk(R`What does this circuit symbol stand for?`, CA.mc(rng, SYMNAME(t), wrongT.map(SYMNAME)),
                            R`It is the symbol for ${an(SYMNAME(t))}.`, { type: 'sym', t, mode: 'name' }, symFig(t));
                    }
                    return mk(R`Which of these is the circuit symbol for ${an(SYMNAME(t))}?`, CA.mc(rng, symFig(t), wrongT.map(symFig)),
                        R`The ${SYMNAME(t)} is drawn as shown in the symbol chart.`, { type: 'sym', t, mode: 'pick' });
                },
            },
            {
                id: 'complete-circuit', name: 'Does the bulb light?', level: 1,
                gen(rng) {
                    const CH = ['Yes: the circuit is a complete loop.', 'No: the circuit is open (there is a break).', 'No: the bulb is short-circuited.'];
                    if (rng.bool(0.3)) {
                        const other = rng.pick(['wire', 'closed', 'switch']);
                        const lit = other === 'switch', right = lit ? CH[0] : CH[2];
                        const lab = { wire: 'wire', closed: 'S', switch: 'S' }[other];
                        const words = { wire: 'A bare wire is connected alongside the bulb.', closed: 'Switch S is closed.', switch: 'Switch S is open.' }[other];
                        return mk(R`Look at the circuit. ${words} Does bulb L light?`, CA.mc(rng, right, CH, { keepOrder: true }),
                            lit ? R`The open switch carries no current, so the only complete path goes through L: it lights.` : R`The ${other === 'wire' ? 'bare wire' : 'closed switch'} is an easy path with no bulb in it. The current takes it and skips L: L is short-circuited and stays off (and the battery is in danger).`,
                            { type: 'cc', mode: 'short', other }, EL.ladder({ source: [{ t: 'battery', label: '' }], branches: [[{ t: 'bulb', label: 'L' }], [{ t: other, label: lab }]] }));
                    }
                    const nb = rng.int(1, 2), ns = rng.int(nb === 2 ? 0 : 1, 3 - nb), gap = rng.bool(ns === 0 ? 0.7 : 0.2);
                    const parts = [];
                    for (let i = 1; i <= nb; i++) parts.push({ t: 'bulb', label: nb === 1 ? 'L' : `L${SUB[i]}` });
                    const sw = [];
                    for (let i = 1; i <= ns; i++) { const open = rng.bool(0.45); sw.push(open); parts.push({ t: open ? 'switch' : 'closed', label: ns === 1 ? 'S' : `S${SUB[i]}` }); }
                    const top = rng.shuffle(parts);
                    const lit = !gap && !sw.includes(true);
                    const fig = EL.loop({ top, bottom: [{ t: 'battery', label: '' }], right: gap ? [{ t: 'gap', label: 'gap' }] : [] }, { w: 200 });
                    const desc = [];
                    top.filter(p => p.t !== 'bulb').forEach(p => desc.push(`${p.label} is ${p.t === 'switch' ? 'open' : 'closed'}`));
                    const swText = desc.length ? ` Switch${desc.length > 1 ? 'es' : ''}: ${desc.join(', ')}.` : '';
                    const gapText = gap ? ' There is a gap between two terminals on the right.' : '';
                    const q = R`Look at the circuit.${swText}${gapText} ${nb === 1 ? 'Does the bulb light' : 'Do the bulbs light'}?`;
                    const why = lit ? 'Every switch is closed and there is no gap, so the loop is complete.'
                        : gap ? 'The gap breaks the loop, so no current flows anywhere.' : 'An open switch breaks the loop, so no current flows anywhere in it.';
                    return mk(q, CA.mc(rng, lit ? CH[0] : CH[1], CH, { keepOrder: true }), why, { type: 'cc', mode: 'loop', top, gap }, fig);
                },
            },
            {
                id: 'current-basic', name: 'Current from charge and time', level: 1,
                gen(rng) {
                    const I = rng.pick([0.2, 0.25, 0.4, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]);
                    const t = rng.pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120]);
                    const Q = r4(I * t);
                    const dev = devFor(rng, I);
                    if (!isNice(Q, 1) || !dev) return this.gen(rng);
                    const q = rng.bool() ? R`${Q} C of charge flows through ${dev} in ${t} seconds. What is the current?`
                        : R`In ${t} s, a charge of ${Q} C passes a point in the wire of ${dev}. Find the current.`;
                    return mk(q, CA.num(I, 'A'), R`\(I=\frac{Q}{t}=\frac{${Q}}{${t}}=${tn(I)}\) A.`, { type: 'I', Q, t });
                },
            },
            {
                id: 'charge-basic', name: 'Charge from current and time', level: 1,
                gen(rng) {
                    const I = rng.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 10]);
                    const t = rng.pick([5, 10, 15, 20, 25, 30, 40, 45, 50, 60, 75, 90, 100, 120, 150, 200]);
                    const Q = r4(I * t);
                    const dev = devFor(rng, I);
                    if (!dev) return this.gen(rng);
                    const q = rng.bool() ? R`A current of ${tn(I)} A flows through ${dev} for ${t} seconds. How much charge passes through it?`
                        : R`${dev[0].toUpperCase() + dev.slice(1)} draws ${tn(I)} A. How many coulombs flow through it in ${t} s?`;
                    return mk(q, CA.num(Q, 'C'), R`\(Q=It=${tn(I)}\times${t}=${tn(Q)}\) C.`, { type: 'Q', I, t });
                },
            },
            {
                id: 'current-facts', name: 'Current: words and facts', level: 1,
                gen(rng) {
                    const bank = [
                        ['What is the unit of electric current?', 'the ampere (A)', ['the volt (V)', 'the coulomb (C)', 'the watt (W)'], "Current is measured in amperes (amps), named after André-Marie Ampère."],
                        ['What is the unit of electric charge?', 'the coulomb (C)', ['the ampere (A)', 'the volt (V)', 'the second (s)'], "Charge is measured in coulombs."],
                        ['A current of 1 ampere means…', '1 coulomb of charge passes a point every second', ['1 electron passes a point every second', '1 coulomb of charge is stored in the battery', 'the battery lasts for 1 hour'], "I = Q/t, so 1 A = 1 C/s."],
                        ['In a metal wire carrying a current, which particles move along the wire?', 'electrons', ['protons', 'the metal atoms', 'neutrons'], "Metals conduct because their free electrons can drift along the wire."],
                        ['Outside the battery, which way does conventional current flow?', 'from the + terminal to the − terminal', ['from the − terminal to the + terminal', 'both ways at once', 'from the bulb to both terminals'], "By agreement, conventional current flows out of + and into −."],
                        ['Outside the battery, which way do the electrons in the wires drift?', 'from the − terminal to the + terminal', ['from the + terminal to the − terminal', 'they do not move', 'from the bulb to both terminals'], "Electrons are negative, so they are pulled toward the + terminal: the opposite way to conventional current."],
                        ['Which instrument measures electric current?', 'an ammeter', ['a voltmeter', 'a thermometer', 'a compass'], "An ammeter measures current; a voltmeter measures voltage."],
                        ['How must an ammeter be connected to measure the current through a bulb?', 'in series with the bulb (in the same loop)', ['in parallel across the bulb', 'touching only one end of the bulb', 'straight across the battery'], "The current must flow through the ammeter, so it goes in the same loop as the bulb."],
                        ['Current flows into a bulb. How does the current coming out of the bulb compare?', 'It is the same.', ['It is smaller: the bulb used some up.', 'It is zero: the bulb used it all.', 'It is bigger: the bulb adds current.'], "Charge is not used up in a bulb; its energy is. The same current flows in and out."],
                        ['Electrons drift through a wire very slowly. Why does a lamp light the instant you flip the switch?', 'The wires are already full of charges, which all start moving at once.', ['Electrons travel at the speed of light.', 'The switch stores charge until you need it.', 'The battery throws electrons through the air to the lamp.'], "The whole loop is already full of charges, so they all start to move together, like a bicycle chain."],
                        ['What does an open switch do in a circuit?', 'It breaks the loop, so no current flows.', ['It lets extra current flow.', 'It stores charge for later.', 'It makes a short circuit.'], "An open switch is a gap in the loop."],
                        ['How many milliamperes are in 1 ampere?', '1000', ['100', '10', '1,000,000'], "Milli means one thousandth, so 1 A = 1000 mA."],
                        ['What does a dot drawn where two wires meet in a circuit diagram mean?', 'The wires are joined there.', ['The wires cross without touching.', 'There is a bulb there.', 'There is a switch there.'], "A dot marks a junction where wires are connected."],
                        ['In a cell symbol, which line is the + terminal?', 'the long thin line', ['the short thick line', 'either line, it does not matter', 'the wire to the left'], "The long thin line is +, the short thick line is −."],
                    ];
                    const [q, right, wrong, why] = rng.pick(bank);
                    return mk(q, CA.mc(rng, right, wrong), why, { type: 'fact', q, right });
                },
            },
            {
                id: 'which-bulbs-light', name: 'Which bulbs light? (switches and branches)', level: 2,
                gen(rng) {
                    const nb = rng.int(2, 3);
                    const hasMain = rng.bool(0.5), mainOpen = hasMain && rng.bool(0.3);
                    const branches = [], open = [], swName = [];
                    for (let k = 1; k <= nb; k++) {
                        const b = [{ t: 'bulb', label: `L${SUB[k]}` }];
                        let o = false, has = false;
                        if (rng.bool(0.7)) { has = true; o = rng.bool(0.5); b.push({ t: o ? 'switch' : 'closed', label: `S${SUB[k]}` }); }
                        if (rng.bool()) b.reverse();
                        branches.push(b); open.push(o); swName.push(has ? `S${SUB[k]}` : null);
                    }
                    if (!swName.some(Boolean) && !hasMain) return this.gen(rng);
                    const all = branches.map((_, k) => `L${SUB[k + 1]}`);
                    const byBranch = all.filter((_, k) => !open[k]);
                    const lit = mainOpen ? [] : byBranch;
                    const source = [{ t: 'battery', label: '' }];
                    if (hasMain) source.push({ t: mainOpen ? 'switch' : 'closed', label: 'S' });
                    const states = [];
                    if (hasMain) states.push(`S is ${mainOpen ? 'open' : 'closed'}`);
                    swName.forEach((s, k) => { if (s) states.push(`${s} is ${open[k] ? 'open' : 'closed'}`); });
                    const fig = EL.ladder({ source, branches }, { gap: nb === 3 ? 70 : 92 });
                    const mistakes = [byBranch, all.filter((_, k) => !swName[k])];
                    return mk(R`In this circuit, ${list(states)}. Which bulbs light?`, bulbChoice(rng, lit, all, mistakes),
                        mainOpen ? R`S is next to the battery and it is open, so no current can flow anywhere: no bulbs light.`
                            : R`${hasMain ? 'S is closed, so current leaves the battery. ' : ''}A bulb lights when its own branch has no open switch: ${lit.length ? list(lit) : 'none'}.`,
                        { type: 'wbl', hasMain, mainOpen, branches, open }, fig);
                },
            },
            {
                id: 'current-direction', name: 'Which way does the current flow?', level: 2,
                gen(rng) {
                    const sides = ['top', 'right', 'bottom', 'left'];
                    const bs = rng.pick(sides), ls = rng.pick(sides.filter(s => s !== bs));
                    const swOpen = rng.bool(0.12), hasSw = swOpen || rng.bool(0.4);
                    const spec = { top: [], right: [], bottom: [], left: [] };
                    spec[bs].push({ t: 'battery', label: '' });
                    spec[ls].push({ t: 'bulb', label: 'L' });
                    if (hasSw) { const ss = rng.pick(sides.filter(s => s !== ls && s !== bs)); spec[ss].push({ t: swOpen ? 'switch' : 'closed', label: 'S' }); }
                    // Battery drawn horizontally has + on its left; vertically, + at its bottom.
                    const cw = bs === 'bottom' || bs === 'right';
                    const electrons = rng.bool(0.4);
                    const flowCW = electrons ? !cw : cw;
                    const horiz = ls === 'top' || ls === 'bottom';
                    const CWdir = { top: 'from left to right', bottom: 'from right to left', right: 'downward (top to bottom)', left: 'upward (bottom to top)' };
                    const opp = { 'from left to right': 'from right to left', 'from right to left': 'from left to right', 'downward (top to bottom)': 'upward (bottom to top)', 'upward (bottom to top)': 'downward (top to bottom)' };
                    const dir = flowCW ? CWdir[ls] : opp[CWdir[ls]];
                    const CH = horiz ? ['from left to right', 'from right to left', 'No current flows.', 'both ways at once'] : ['downward (top to bottom)', 'upward (bottom to top)', 'No current flows.', 'both ways at once'];
                    const right = swOpen ? 'No current flows.' : dir;
                    const fig = EL.loop(spec, { w: 170 });
                    return mk(R`In the circuit, the + terminal of the battery is the side with the long thin line (marked +).${hasSw ? ` Switch S is ${swOpen ? 'open' : 'closed'}.` : ''} Which way ${electrons ? 'do electrons move' : 'does conventional current flow'} through bulb L?`,
                        CA.mc(rng, right, CH, { keepOrder: true }),
                        swOpen ? R`The open switch breaks the loop, so there is no current at all.`
                            : (electrons ? R`Conventional current leaves the + terminal and goes round the loop to the − terminal; electrons drift the opposite way, so they pass through L ${dir}.` : R`Conventional current leaves the + terminal and goes round the loop to the − terminal, so it passes through L ${dir}.`),
                        { type: 'dir', bs, ls, swOpen, electrons }, fig);
                },
            },
            {
                id: 'ma-charge', name: 'Charge with mA, minutes and hours', level: 2,
                gen(rng) {
                    const mA = rng.pick([20, 40, 50, 80, 100, 120, 150, 200, 250, 300, 400, 450, 500, 600, 750, 800]);
                    const unit = rng.pick(['min', 'min', 's', 'h']);
                    const tv = unit === 'min' ? rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 45]) : unit === 's' ? rng.pick([30, 40, 50, 60, 80, 90, 120, 150, 200, 300]) : rng.pick([1, 2, 3, 4, 5, 6, 8]);
                    const ts = tv * { min: 60, s: 1, h: 3600 }[unit];
                    const Q = r4(mA / 1000 * ts);
                    const dev = devFor(rng, mA / 1000);
                    if (!isNice(Q, 2) || !dev) return this.gen(rng);
                    const tw = `${tv} ${{ min: tv === 1 ? 'minute' : 'minutes', s: 'seconds', h: tv === 1 ? 'hour' : 'hours' }[unit]}`;
                    return mk(R`${dev[0].toUpperCase() + dev.slice(1)} draws a current of ${mA} mA for ${tw}. How much charge flows through it, in coulombs?`,
                        CA.num(Q, 'C'), R`\(I=${mA}\ \text{mA}=${tn(mA / 1000)}\) A and \(t=${ts}\) s. \(Q=It=${tn(mA / 1000)}\times${ts}=${tn(Q)}\) C.`,
                        { type: 'Q', I: mA / 1000, t: ts });
                },
            },
            {
                id: 'rearrange-units', name: 'Rearranging Q = It with units', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // I in mA from Q and minutes
                        const mA = rng.pick([20, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800]), min = rng.pick([1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30]);
                        const Q = r4(mA / 1000 * min * 60), dev = devFor(rng, mA / 1000);
                        if (!isNice(Q, 2) || !dev) return this.gen(rng);
                        return mk(R`${Q} C of charge flows through ${dev} in ${min} minute${min > 1 ? 's' : ''}. What is the current, in mA?`, CA.num(mA, 'mA'),
                            R`\(t=${min}\times60=${min * 60}\) s. \(I=\frac{${Q}}{${min * 60}}=${tn(mA / 1000)}\) A \(=${mA}\) mA.`, { type: 'I', Q, t: min * 60, out: 'mA' });
                    }
                    if (kind === 1) {   // t in minutes from Q and mA
                        const mA = rng.pick([50, 100, 150, 200, 250, 300, 400, 500, 600, 750, 800]), min = rng.pick([2, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40]);
                        const Q = r4(mA / 1000 * min * 60), dev = devFor(rng, mA / 1000);
                        if (!isNice(Q, 2) || !dev) return this.gen(rng);
                        return mk(R`How long does it take for ${Q} C to flow through ${dev} that draws ${mA} mA? Give the time in minutes.`, CA.num(min, 'min'),
                            R`\(t=\frac{Q}{I}=\frac{${Q}}{${tn(mA / 1000)}}=${min * 60}\) s \(=${min}\) minutes.`, { type: 't', Q, I: mA / 1000, out: 'min' });
                    }
                    if (kind === 2) {   // t in seconds from Q and A
                        const I = rng.pick([0.2, 0.4, 0.5, 0.8, 1.5, 2, 2.5, 4, 5, 8]), t = rng.pick([15, 20, 25, 30, 40, 60, 75, 90, 120, 150, 180, 240]);
                        const Q = r4(I * t), dev = devFor(rng, I);
                        if (!isNice(Q, 1) || !dev) return this.gen(rng);
                        return mk(R`${capW(dev)} carries a current of ${tn(I)} A. How many seconds does it take for ${Q} C of charge to pass through it?`, CA.num(t, 's'),
                            R`\(t=\frac{Q}{I}=\frac{${Q}}{${tn(I)}}=${t}\) s.`, { type: 't', Q, I, out: 's' });
                    }
                    const mA = rng.pick([20, 50, 100, 150, 200, 250, 400, 500, 750, 1000, 1500, 2000]), h = rng.pick([1, 2, 3, 4, 5, 6]);
                    const Q = mA / 1000 * h * 3600, dev = devFor(rng, mA / 1000);
                    if (!dev) return this.gen(rng);
                    return mk(R`Over ${h} hour${h > 1 ? 's' : ''}, ${Q.toLocaleString('en-US')} C of charge flows through ${dev}. What is the current, in mA?`, CA.num(mA, 'mA'),
                        R`\(t=${h}\times3600=${h * 3600}\) s. \(I=\frac{${Q}}{${h * 3600}}=${tn(mA / 1000)}\) A \(=${mA}\) mA.`, { type: 'I', Q, t: h * 3600, out: 'mA' });
                },
            },
            {
                id: 'battery-mah', name: 'Battery capacity (mAh)', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const THINGS = [['a phone', 2500, 5000], ['a tablet', 5000, 10000], ['a game controller', 800, 2500], ['a wireless mouse', 300, 1500], ['a toy drone', 500, 2500],
                        ['a bike light', 500, 3000], ['a smartwatch', 200, 500], ['a handheld fan', 1000, 5000], ['a camera', 1000, 2500], ['an e-reader', 1000, 3000], ['a portable speaker', 1500, 5000], ['a robot vacuum', 2000, 5000]];
                    const thingFor = cap => { const ok = THINGS.filter(x => cap >= x[1] && cap <= x[2]); return ok.length ? rng.pick(ok)[0] : null; };
                    if (kind === 0 || kind === 1) {
                        let cap, mA, h;
                        do { h = rng.pick([2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40]); mA = rng.pick([20, 40, 50, 80, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 1000]); cap = mA * h; } while (cap < 200 || cap > 10000 || !Number.isInteger(cap) || !thingFor(cap));
                        const thing = thingFor(cap);
                        if (kind === 0) return mk(R`The battery in ${thing} has a capacity of ${cap.toLocaleString('en-US')} mAh. If it draws a steady ${mA} mA, how many hours will a full charge last?`, CA.num(h, 'h'),
                            R`Running time \(=\frac{${cap}\ \text{mAh}}{${mA}\ \text{mA}}=${tn(h)}\) hours.`, { type: 'mah', cap, mA, ask: 'h' });
                        return mk(R`A full ${cap.toLocaleString('en-US')} mAh battery runs ${thing} for ${tn(h)} hours. What average current does it draw, in mA?`, CA.num(mA, 'mA'),
                            R`Current \(=\frac{${cap}\ \text{mAh}}{${tn(h)}\ \text{h}}=${mA}\) mA.`, { type: 'mah', cap, h, ask: 'mA' });
                    }
                    if (kind === 2) {
                        const cap = rng.pick([300, 500, 1000, 1200, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 6000, 10000]), thing = thingFor(cap);
                        return mk(R`The battery of ${thing} is labeled ${cap.toLocaleString('en-US')} mAh. How many coulombs of charge does it hold? (1 mAh = 3.6 C)`, CA.num(r4(cap * 3.6), 'C'),
                            R`\(${cap}\times3.6=${tn(r4(cap * 3.6))}\) C. (1 mAh \(=0.001\ \text{A}\times3600\ \text{s}=3.6\) C.)`, { type: 'mah', cap, ask: 'C' });
                    }
                    const mA = rng.pick([50, 100, 150, 200, 250, 300, 400, 500, 600, 750, 800, 1000, 1500]), h = rng.pick([2, 3, 4, 5, 6, 8, 10]), thing = thingFor(mA * h);
                    if (!thing) return this.gen(rng);
                    return mk(R`${thing[0].toUpperCase() + thing.slice(1)} needs ${mA} mA for ${h} hours on one charge. What is the smallest battery capacity, in mAh, that will do it?`, CA.num(mA * h, 'mAh'),
                        R`Capacity \(=${mA}\ \text{mA}\times${h}\ \text{h}=${mA * h}\) mAh.`, { type: 'mah', mA, h, ask: 'cap' });
                },
            },
            {
                id: 'ammeter-reading', name: 'Ammeters in a single loop', level: 2,
                gen(rng) {
                    const names = ['A₁', 'A₂', 'A₃'];
                    const loads = rng.pick([['bulb', 'bulb'], ['bulb', 'motor'], ['resistor', 'bulb'], ['bulb', 'resistor'], ['motor', 'bulb']]);
                    const lab = { bulb: 'L', motor: 'M', resistor: 'R' };
                    const top = loads.map((t, i) => ({ t, label: loads[0] === loads[1] ? `${lab[t]}${SUB[i + 1]}` : lab[t] }));
                    const fig = EL.loop({ top, left: [{ t: 'ammeter', label: 'A₁' }], right: [{ t: 'ammeter', label: 'A₂' }], bottom: [{ t: 'battery', label: '' }, { t: 'ammeter', label: 'A₃' }] }, { w: 170 });
                    const [given, asked] = rng.sample(names, 2);
                    const kind = rng.int(0, 2);
                    const mA = rng.pick([50, 80, 100, 120, 150, 200, 250, 300, 350, 400, 450, 500, 600, 750, 800, 900]);
                    if (kind === 0) {
                        return mk(R`In this circuit, ammeter ${given} reads ${tn(mA / 1000)} A. What does ammeter ${asked} read, in A?`, CA.num(mA / 1000, 'A'),
                            R`There is only one loop, so the current is the same everywhere: ${asked} also reads ${tn(mA / 1000)} A. Nothing "uses up" current.`, { type: 'amm', I: mA / 1000, out: 'A' }, fig);
                    }
                    if (kind === 1) {
                        return mk(R`In this circuit, ammeter ${given} reads ${tn(mA / 1000)} A. What does ammeter ${asked} read, in mA?`, CA.num(mA, 'mA'),
                            R`Same loop, same current: ${tn(mA / 1000)} A \(=${mA}\) mA.`, { type: 'amm', I: mA / 1000, out: 'mA' }, fig);
                    }
                    const t = rng.pick([10, 20, 30, 40, 50, 60, 90, 120]);
                    const Q = r4(mA / 1000 * t);
                    return mk(R`In this circuit, ammeter ${given} reads ${mA} mA. How much charge passes through ammeter ${asked} in ${t} seconds?`, CA.num(Q, 'C'),
                        R`The current through ${asked} is also ${mA} mA \(=${tn(mA / 1000)}\) A. \(Q=It=${tn(mA / 1000)}\times${t}=${tn(Q)}\) C.`, { type: 'Q', I: mA / 1000, t }, fig);
                },
            },
            {
                id: 'meters-and-shorts', name: 'Using meters safely; short circuits', level: 2,
                gen(rng) {
                    const bank = [
                        ['A student connects an ammeter in parallel across a glowing bulb (instead of in series). What happens?', 'Most of the current goes through the ammeter, the bulb goes out, and the meter may be damaged.', ['The ammeter shows the bulb’s current correctly.', 'The bulb gets brighter.', 'Nothing changes at all.'], "An ammeter lets current through very easily, so connected across the bulb it short-circuits it."],
                        ['A wire is connected straight from one terminal of a battery to the other. What is this called?', 'a short circuit', ['an open circuit', 'a series circuit', 'a safe circuit'], "A bare wire across a battery is a short circuit."],
                        ['Why is a short circuit dangerous?', 'A very large current flows, so the wire and battery get hot.', ['No current can flow at all.', 'The bulbs become too bright.', 'The battery’s charge turns into protons.'], "With almost nothing in the path to limit it, the current becomes huge and heats things up."],
                        ['In a single-loop circuit with one bulb, where can you put a switch so that it controls the bulb?', 'anywhere in the loop', ['only right next to the + terminal', 'only after the bulb', 'across the bulb, in parallel'], "There is only one path, so a break anywhere stops the current everywhere."],
                        ['An ammeter’s needle swings to the left, below zero. What is the most likely reason?', 'It is connected the wrong way round.', ['The current is too small to measure.', 'The battery is completely full.', 'It is connected in series.'], "A reading below zero means current enters the meter's − terminal: swap its connections."],
                        ['What does a fuse do?', 'It melts and breaks the circuit if the current becomes too large.', ['It makes the current bigger.', 'It stores charge for later.', 'It measures the current.'], "A fuse is a thin wire that melts when the current is too big, protecting the circuit."],
                        ['In a circuit with two branches, how do you measure the current through bulb L₂ only?', 'Put the ammeter in L₂’s branch, in series with L₂.', ['Put the ammeter in the main wire next to the battery.', 'Connect the ammeter across L₂.', 'Put the ammeter in the other branch.'], "Only the current in L₂'s branch must flow through the meter."],
                        ['A switch in a single loop is opened. What happens to the current?', 'It stops everywhere in the loop.', ['It stops only after the switch.', 'It stops only before the switch.', 'It keeps flowing, but more slowly.'], "A single loop has only one path, so opening it anywhere stops all the current."],
                        ['A bulb has a bare wire connected across its two ends. What happens to the bulb?', 'It goes out, because current takes the bare wire instead.', ['It glows twice as brightly.', 'It glows normally.', 'It flashes on and off.'], "Current takes the easy path through the bare wire and skips the bulb."],
                        ['Before using an ammeter, you should first choose…', 'a range bigger than the current you expect', ['the smallest range it has', 'a voltmeter range', 'any range — it does not matter'], "Start on a large range so the meter is not overloaded, then switch down if needed."],
                        ['Why does a toy stop working when one wire comes loose from the battery?', 'The circuit is now open, so no current can flow.', ['The current leaks out of the loose end.', 'The battery has lost all its charge.', 'The toy has become short-circuited.'], "A loose wire is a break in the loop."],
                        ['A bulb’s thin filament breaks. What happens in its single-loop circuit?', 'The circuit is open, so no current flows anywhere in the loop.', ['Only the part of the circuit after the bulb goes dead.', 'The current gets larger.', 'The battery becomes short-circuited.'], "The broken filament is a gap, so the single loop is open everywhere."],
                    ];
                    const [q, right, wrong, why] = rng.pick(bank);
                    return mk(q, CA.mc(rng, right, wrong), why, { type: 'fact', q, right });
                },
            },
            {
                id: 'electrons-per-second', name: 'Counting electrons in a current', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const I = rng.pick([0.16, 0.32, 0.48, 0.64, 0.8, 1.6, 2.4, 3.2, 4.8, 8, 0.2, 0.4, 2, 4]);
                        const n = r4(I / 0.16);
                        return mk(R`A current of ${tn(I)} A flows in a wire. How many electrons pass a point each second? Each electron carries \(1.6\times10^{-19}\) C. Give your answer in units of \(10^{18}\) electrons (for example, 3 means \(3\times10^{18}\)).`,
                            CA.num(n, '× 10¹⁸'), R`\(\frac{${tn(I)}}{1.6\times10^{-19}}=${tn(r4(I / 1.6))}\times10^{19}=${tn(n)}\times10^{18}\) electrons per second.`,
                            { type: 'eps', I, out: 'n' });
                    }
                    if (kind === 1) {
                        const n = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12.5, 15, 20, 25, 50]);
                        const mA = r4(n * 160);
                        return mk(R`Every second, \(${tn(n)}\times10^{18}\) electrons flow past a point in a wire. Each electron carries \(1.6\times10^{-19}\) C. What is the current, in mA?`,
                            CA.num(mA, 'mA'), R`Charge per second \(=${tn(n)}\times10^{18}\times1.6\times10^{-19}=${tn(r4(n * 0.16))}\) C, so \(I=${tn(r4(n * 0.16))}\) A \(=${tn(mA)}\) mA.`, { type: 'eps', n, out: 'mA' });
                    }
                    const I = rng.pick([0.08, 0.16, 0.2, 0.32, 0.4, 0.8, 1.6]), t = rng.pick([5, 10, 20, 30, 60]);
                    const n = r4(I * t / 0.16);
                    return mk(R`A current of ${tn(I)} A flows for ${t} seconds. How many electrons pass through the wire in that time? (\(e=1.6\times10^{-19}\) C.) Give your answer in units of \(10^{18}\) electrons.`,
                        CA.num(n, '× 10¹⁸'), R`\(Q=It=${tn(I)}\times${t}=${tn(r4(I * t))}\) C. Number \(=\frac{${tn(r4(I * t))}}{1.6\times10^{-19}}=${tn(n)}\times10^{18}\) electrons.`, { type: 'eps', I, t, out: 'nt' });
                },
            },
            {
                id: 'mah-multi', name: 'Battery problems in several steps', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // runs at I1 for t1, then at I2: how much longer?
                        let cap, I1, t1, I2, left, h2;
                        do {
                            cap = rng.pick([1200, 1500, 2000, 2400, 2500, 3000, 3600, 4000, 4800, 5000]); I1 = rng.pick([100, 150, 200, 250, 300, 400, 500]);
                            t1 = rng.pick([1, 2, 3, 4, 5]); I2 = rng.pick([50, 100, 120, 150, 200, 250, 300]); left = cap - I1 * t1; h2 = left / I2;
                        } while (left <= 0 || !isNice(h2, 1) || h2 < 1 || I2 === I1);
                        const thing = rng.pick(['A toy robot', 'A tablet', 'A portable speaker', 'A camera', 'A remote-control car']);
                        return mk(R`${thing} has a fully charged ${cap.toLocaleString('en-US')} mAh battery. It runs at ${I1} mA for ${t1} hour${t1 > 1 ? 's' : ''}, then switches to a power-saving mode that draws ${I2} mA. How many more hours can it run?`,
                            CA.num(h2, 'h'), R`Used: \(${I1}\times${t1}=${I1 * t1}\) mAh, leaving \(${cap}-${I1 * t1}=${left}\) mAh. Time \(=\frac{${left}}{${I2}}=${tn(h2)}\) h.`, { type: 'mm', kind, cap, I1, t1, I2 });
                    }
                    if (kind === 1) {   // charging time from p% at I amps
                        let cap, p, A, min;
                        do { cap = rng.pick([2000, 2400, 3000, 3200, 4000, 4500, 5000, 6000]); p = rng.pick([0, 10, 20, 25, 40, 50, 60, 75]); A = rng.pick([0.5, 1, 1.5, 2, 2.5, 3]); min = cap * (100 - p) / 100 / (A * 1000) * 60; } while (!Number.isInteger(min) || min < 10);
                        return mk(R`A ${cap.toLocaleString('en-US')} mAh phone battery is ${p}% full. A charger pushes a steady ${tn(A)} A into it. Ignoring any losses, how many minutes does it take to fill the battery?`,
                            CA.num(min, 'min'), R`It needs \(${100 - p}\%\) of ${cap} \(=${cap * (100 - p) / 100}\) mAh. At \(${tn(A)}\ \text{A}=${A * 1000}\) mA: \(\frac{${cap * (100 - p) / 100}}{${A * 1000}}=${tn(min / 60)}\) h \(=${min}\) min.`, { type: 'mm', kind, cap, p, A });
                    }
                    if (kind === 2) {   // power bank full charges with a fraction usable
                        let bank, phone, f, n;
                        do { bank = rng.pick([5000, 10000, 12000, 15000, 20000]); phone = rng.pick([2000, 2500, 3000, 4000, 5000]); f = rng.pick([[3, 4], [4, 5], [2, 3], [1, 1]]); n = bank * f[0] / f[1] / phone; } while (!Number.isInteger(n) || n < 2);
                        const fw = f[0] === f[1] ? '' : ` Only ${f[0]}/${f[1]} of the power bank's charge actually reaches the phone.`;
                        return mk(R`A power bank holds ${bank.toLocaleString('en-US')} mAh. A phone battery holds ${phone.toLocaleString('en-US')} mAh.${fw} How many times can the power bank fully charge the empty phone?`,
                            CA.num(n), R`Usable charge \(=${bank}${f[0] === f[1] ? '' : R`\times\frac{${f[0]}}{${f[1]}}`}=${bank * f[0] / f[1]}\) mAh. \(\frac{${bank * f[0] / f[1]}}{${phone}}=${n}\) full charges.`, { type: 'mm', kind, bank, phone, f });
                    }
                    let cap, A, min;   // in coulombs and minutes
                    do { cap = rng.pick([500, 1000, 1500, 2000, 2500, 3000]); A = rng.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 1, 1.2, 1.5, 2]); min = cap * 3.6 / A / 60; } while (!isNice(min, 1) || min > 600);
                    return mk(R`A ${cap.toLocaleString('en-US')} mAh battery is fully charged. (1 mAh = 3.6 C.) How many coulombs does it hold, and how many minutes could it supply a current of ${tn(A)} A? Give the time in minutes.`,
                        CA.num(r4(min), 'min'), R`Charge \(=${cap}\times3.6=${tn(r4(cap * 3.6))}\) C. \(t=\frac{Q}{I}=\frac{${tn(r4(cap * 3.6))}}{${tn(A)}}=${tn(r4(cap * 3.6 / A))}\) s \(=${tn(r4(min))}\) min.`, { type: 'mm', kind, cap, A });
                },
            },
            {
                id: 'short-circuit-bulbs', name: 'Short circuits: which bulbs light?', level: 3,
                gen(rng) {
                    const OPTS = ['bulb', 'bulbSw', 'wire', 'closed', 'switch'];
                    let kinds; do { kinds = [rng.pick(OPTS), rng.pick(OPTS)]; } while (!kinds.some(k => k.startsWith('bulb')) || (!kinds.some(k => ['wire', 'closed'].includes(k)) && rng.bool(0.6)));
                    const hasMain = rng.bool(0.35), mainOpen = hasMain && rng.bool(0.3);
                    const branches = [], info = [];
                    let nextB = 2;
                    kinds.forEach((k, i) => {
                        if (k === 'bulb') { info.push({ bulb: `L${SUB[nextB]}`, conducts: true }); branches.push([{ t: 'bulb', label: `L${SUB[nextB++]}` }]); }
                        else if (k === 'bulbSw') { const o = rng.bool(); info.push({ bulb: `L${SUB[nextB]}`, conducts: !o, sw: `S${SUB[i + 1]}`, open: o }); branches.push([{ t: 'bulb', label: `L${SUB[nextB++]}` }, { t: o ? 'switch' : 'closed', label: `S${SUB[i + 1]}` }]); }
                        else if (k === 'wire') { info.push({ bulb: null, conducts: true }); branches.push([{ t: 'wire', label: '' }]); }
                        else { const o = k === 'switch'; info.push({ bulb: null, conducts: !o, sw: `S${SUB[i + 1]}`, open: o }); branches.push([{ t: k, label: `S${SUB[i + 1]}` }]); }
                    });
                    const all = ['L₁', ...info.filter(b => b.bulb).map(b => b.bulb)];
                    const shorted = info.some(b => !b.bulb && b.conducts), anyPath = info.some(b => b.conducts);
                    let lit;
                    if (mainOpen || !anyPath) lit = [];
                    else if (shorted) lit = ['L₁'];
                    else lit = ['L₁', ...info.filter(b => b.bulb && b.conducts).map(b => b.bulb)];
                    const source = [{ t: 'battery', label: '' }];
                    if (hasMain) source.push({ t: mainOpen ? 'switch' : 'closed', label: 'S' });
                    const states = [];
                    if (hasMain) states.push(`S is ${mainOpen ? 'open' : 'closed'}`);
                    info.forEach(b => { if (b.sw) states.push(`${b.sw} is ${b.open ? 'open' : 'closed'}`); });
                    const fig = EL.ladder({ source, main: [{ t: 'bulb', label: 'L₁' }], branches }, { gap: 72 });
                    const naive = mainOpen ? [] : ['L₁', ...info.filter(b => b.bulb && b.conducts).map(b => b.bulb)];
                    const q = R`Look at the circuit.${states.length ? ` ${list(states).replace(/^S/, 'S')}.` : ''} Which bulbs light?`;
                    const sol = mainOpen ? R`S is open next to the battery, so no current flows at all.`
                        : !anyPath ? R`Every branch is broken, so there is no complete loop and nothing lights.`
                            : shorted ? R`A branch with no bulb (a bare wire or closed switch) short-circuits every branch beside it: current skips those bulbs. All the current still flows through L₁ in the main wire, so only L₁ lights.`
                                : R`No branch is a bare short. L₁ carries the total current, and each branch bulb with a complete path lights: ${list(lit)}.`;
                    return mk(q, bulbChoice(rng, lit, all, [naive, all.filter(b => b !== 'L₁')]), sol, { type: 'scb', hasMain, mainOpen, info }, fig);
                },
            },
        ],

        assignment: [
            ['symbol-name', 3], ['complete-circuit', 3], ['current-basic', 3], ['charge-basic', 3], ['current-facts', 3],
            ['which-bulbs-light', 3], ['current-direction', 3], ['ma-charge', 3], ['rearrange-units', 4], ['battery-mah', 4], ['ammeter-reading', 3], ['meters-and-shorts', 3],
            ['electrons-per-second', 4], ['mah-multi', 4], ['short-circuit-bulbs', 4],
        ],
    });

    function an(w) { return (/^[aeiou]/i.test(w) || /^LED|^LDR/.test(w) ? 'an ' : 'a ') + w; }
})();
