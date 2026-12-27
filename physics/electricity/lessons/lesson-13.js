/* Electricity · Lesson 13: Capacitors & RC Circuits */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, EL = CA.el;
    const { INK, ACCENT, FILL } = F.colors;
    const GRID = '#cbd5e0';
    /** Lowered digits instead of tiny Unicode subscripts in SVG text (uses the shared helper when present). */
    const SB = s => (EL.subs ? EL.subs(s) : s);

    // ── Numbers ──────────────────────────────────────────────────────────
    const sf = (x, n = 3) => Number(Number(x).toPrecision(n));
    /** Plain-text number: 12000 → "12,000", 0.1 + 0.2 → "0.3". */
    const nf = x => { const v = CA.round(x, 6); return Math.abs(v) >= 10000 ? v.toLocaleString('en-US', { maximumFractionDigits: 6 }) : String(v); };
    /** The same number for TeX. */
    const tn = x => nf(x).replace(/,/g, '{,}');
    /** A unit for TeX. */
    const U = s => {
        if (s === 'Ω') return R`\ \Omega`;
        if (/^[kM]Ω$/.test(s)) return R`\ \text{${s[0]}}\Omega`;
        if (s[0] === 'µ') return R`\ \mu\text{${s.slice(1)}}`;
        if (s === '%') return R`\%`;
        return R`\ \text{${s}}`;
    };
    /** Answer for a value that may not be round: exact if it has ≤ 4 significant figures, else 3 s.f. */
    function res(v, unit, rel = 0.01) {
        const r = CA.round(v, 9);
        const clean = Math.abs(r - Number(r.toPrecision(4))) <= 1e-9 * Math.abs(r) && Math.abs(r - CA.round(r, 3)) < 1e-9;
        if (clean) return { ans: EL.ans(CA.round(r, 4), unit, rel), t: tn(r), eq: '=', note: '' };
        const s = sf(r), st = Math.abs(s) >= 1000 ? tn(s) : s.toPrecision(3);   // keep trailing zeros: 1.90
        return { ans: EL.ans(s, unit, rel, { show: m(st) }), t: st, eq: R`\approx`, note: ' Give your answer to 3 significant figures.' };
    }
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap1 = s => s[0].toUpperCase() + s.slice(1);

    // Capacitance is kept in µF, resistance in kΩ, time in ms (kΩ × µF = ms).
    const capStr = cu => (cu >= 1 ? `${nf(cu)} µF` : cu >= 0.001 ? `${nf(cu * 1000)} nF` : `${nf(cu * 1e6)} pF`);
    const capT = cu => (cu >= 1 ? tn(cu) + U('µF') : cu >= 0.001 ? tn(cu * 1000) + U('nF') : tn(cu * 1e6) + U('pF'));
    const resStr = rk => (rk >= 1000 ? `${nf(rk / 1000)} MΩ` : rk >= 1 ? `${nf(rk)} kΩ` : `${nf(rk * 1000)} Ω`);
    const resT = rk => (rk >= 1000 ? tn(rk / 1000) + U('MΩ') : rk >= 1 ? tn(rk) + U('kΩ') : tn(rk * 1000) + U('Ω'));
    /** A time in ms → [value, unit] in s when ≥ 1000 ms. */
    const tUnit = ms => (ms >= 1000 ? [CA.round(ms / 1000, 9), 's'] : [CA.round(ms, 9), 'ms']);
    const timeStr = ms => { const [v, u] = tUnit(ms); return `${nf(v)} ${u}`; };
    const timeT = ms => { const [v, u] = tUnit(ms); return tn(v) + U(u); };
    /** Charge in µC → text, in mC when ≥ 1000 µC. */
    const qStr = qu => (qu >= 1000 ? `${nf(qu / 1000)} mC` : `${nf(qu)} µC`);
    const qT = qu => (qu >= 1000 ? tn(qu / 1000) + U('mC') : tn(qu) + U('µC'));
    /** Energy in µJ → [value, unit] in a friendly unit. */
    const eUnit = uj => (uj >= 1e6 ? [uj / 1e6, 'J'] : uj >= 1000 ? [uj / 1000, 'mJ'] : [uj, 'µJ']);

    const R_LIST = [0.1, 0.22, 0.47, 1, 2.2, 3.3, 4.7, 10, 15, 22, 33, 47, 68, 100, 220, 470, 1000, 2200];
    const C_LIST = [0.1, 0.22, 0.47, 1, 2.2, 3.3, 4.7, 10, 22, 33, 47, 68, 100, 220, 470, 1000, 2200];

    // ── Figures ──────────────────────────────────────────────────────────
    /** Two plates with a dielectric between them, charged by a battery. */
    function platesFig() {
        let b = '';
        b += F.rect(112, 22, 7, 84, { fill: '#f4a3a3' }) + F.rect(171, 22, 7, 84, { fill: '#a9c4f5' });
        b += F.rect(119, 22, 52, 84, { fill: '#fff6d6', stroke: 'none' });
        for (let i = 0; i < 5; i++) {
            const y = 30 + i * 17;
            b += F.text(104, y + 4, '+', { size: 13, bold: true, fill: '#c0392b' }) + F.text(186, y + 4, '−', { size: 15, bold: true, fill: '#2b59c3' });
        }
        [40, 64, 88].forEach(y => { b += F.line(125, y, 163, y, { stroke: ACCENT, width: 1.2 }) + F.poly([[166, y], [159, y - 3.5], [159, y + 3.5]], { fill: ACCENT, stroke: ACCENT, width: 1 }); });
        b += F.text(145, 120, 'insulator', { size: 11 }) + F.text(145, 132, '(dielectric)', { size: 11 });
        b += F.text(115, 15, '+Q', { size: 12, bold: true }) + F.text(175, 15, '−Q', { size: 12, bold: true });
        b += F.poly([[112, 64], [50, 64], [50, 160], [130, 160]], { open: true }) + F.poly([[178, 64], [240, 64], [240, 160], [170, 160]], { open: true });
        b += EL.part('battery', 150, 160, 0);
        b += F.text(145, 55, 'E field', { size: 10, fill: ACCENT, anchor: 'middle' });
        b += F.text(44, 112, 'plate', { size: 10, anchor: 'end' }) + F.text(44, 124, 'loses', { size: 10, anchor: 'end' }) + F.text(44, 136, 'electrons', { size: 10, anchor: 'end' });
        b += F.text(246, 112, 'plate', { size: 10, anchor: 'start' }) + F.text(246, 124, 'gains', { size: 10, anchor: 'start' }) + F.text(246, 136, 'electrons', { size: 10, anchor: 'start' });
        return F.svg(300, 182, b, { label: 'parallel plate capacitor' });
    }

    /** Q against V: a straight line; the area under it is the stored energy. */
    function qvFig() {
        const x0 = 40, y1 = 150, x1 = 250, y0 = 22;
        let b = F.poly([[x0, y1], [220, 40], [220, y1]], { fill: FILL, stroke: 'none' });
        b += F.line(x0, y1, x1, y1) + F.line(x0, y1, x0, y0 - 6) + F.line(x0, y1, 236, 31, { stroke: ACCENT, width: 2 });
        b += F.line(220, 40, 220, y1, { dash: '4 3', width: 1 }) + F.line(x0, 40, 220, 40, { dash: '4 3', width: 1 });
        b += F.text(220, y1 + 15, 'V', { size: 12 }) + F.text(x0 - 6, 44, 'Q', { size: 12, anchor: 'end' });
        b += F.text(x1, y1 + 28, 'voltage V', { size: 11, anchor: 'end' }) + F.text(x0, 12, 'charge Q', { size: 11, anchor: 'start' });
        b += F.text(160, 120, 'area = ½QV', { size: 12, bold: true }) + F.text(160, 135, '= energy stored', { size: 11 });
        b += F.text(118, 76, 'slope = C', { size: 12, fill: ACCENT, anchor: 'end' });
        return F.svg(270, 184, b, { label: 'charge against voltage graph' });
    }

    /** Capacitors in a row between terminals A and B. */
    function chain(labels) {
        const sp = 74, x0 = 18, y = 36;
        const xs = labels.map((_, i) => x0 + 40 + i * sp);
        let b = '', cur = x0;
        xs.forEach(x => { b += F.line(cur, y, x - 20, y); cur = x + 20; });
        const xe = cur + 20;
        b += F.line(cur, y, xe, y);
        xs.forEach((x, i) => { b += EL.part('capacitor', x, y, 0) + F.text(x, y - 17, SB(labels[i]), { size: 12 }); });
        b += F.circle(x0, y, 3.2, { fill: '#fff' }) + F.circle(xe, y, 3.2, { fill: '#fff' });
        b += F.text(x0, y + 20, 'A', { size: 12, bold: true }) + F.text(xe, y + 20, 'B', { size: 12, bold: true });
        return F.svg(xe + 16, 64, b, { label: 'capacitors in series' });
    }
    /** Capacitors side by side (parallel) between terminals A and B. */
    function bank(labels) {
        const xl = 46, xr = 156, xc = 101, y0 = 30, gap = 46;
        const ys = labels.map((_, i) => y0 + i * gap), ym = (ys[0] + ys[ys.length - 1]) / 2;
        let b = F.line(xl, ys[0], xl, ys[ys.length - 1]) + F.line(xr, ys[0], xr, ys[ys.length - 1]);
        ys.forEach((y, i) => {
            b += F.line(xl, y, xc - 20, y) + EL.part('capacitor', xc, y, 0) + F.line(xc + 20, y, xr, y) + F.text(xc, y - 15, SB(labels[i]), { size: 12 });
        });
        b += F.line(14, ym, xl, ym) + F.line(xr, ym, xr + 34, ym) + F.dot(xl, ym) + F.dot(xr, ym);
        b += F.circle(14, ym, 3.2, { fill: '#fff' }) + F.circle(xr + 34, ym, 3.2, { fill: '#fff' });
        b += F.text(14, ym + 20, 'A', { size: 12, bold: true }) + F.text(xr + 34, ym + 20, 'B', { size: 12, bold: true });
        return F.svg(xr + 50, ys[ys.length - 1] + 22, b, { label: 'capacitors in parallel' });
    }

    /** Exponential charge / discharge graph. */
    function expGraph(o) {
        const { kind = 'discharge', V0, tau, tmax, tstep, vmax = V0, vstep, tunit = 's', ylab = 'V (volts)', guide = false, w = 300, h = 196 } = o;
        const x0 = 40, x1 = w - 18, y0 = 26, y1 = h - 36;
        const X = t => x0 + (x1 - x0) * t / tmax, Y = v => y1 - (y1 - y0) * v / vmax;
        let b = '';
        const nT = Math.round(tmax / tstep), nV = Math.round(vmax / vstep);
        for (let i = 0; i <= nT; i++) {
            const t = i * tstep;
            b += F.line(X(t), y0, X(t), y1, { stroke: GRID, width: 0.7 });
            if (nT <= 10 || i % 2 === 0) b += F.text(X(t), y1 + 14, nf(t), { size: 10 });
        }
        for (let i = 0; i <= nV; i++) {
            const v = i * vstep;
            b += F.line(x0, Y(v), x1, Y(v), { stroke: GRID, width: 0.7 });
            if (nV <= 12 || i % 2 === 0) b += F.text(x0 - 5, Y(v) + 3.5, nf(v), { size: 10, anchor: 'end' });
        }
        b += F.line(x0, y1, x1 + 6, y1) + F.line(x0, y1, x0, y0 - 8);
        const fn = t => (kind === 'discharge' ? V0 * Math.exp(-t / tau) : V0 * (1 - Math.exp(-t / tau)));
        const pts = [];
        for (let i = 0; i <= 90; i++) { const t = tmax * i / 90; pts.push([X(t), Y(fn(t))]); }
        b += F.poly(pts, { open: true, stroke: ACCENT, width: 2.2 });
        if (guide) {
            const vt = fn(tau);
            b += F.line(X(tau), Y(vt), X(tau), y1, { dash: '4 3', width: 1.1 }) + F.line(x0, Y(vt), X(tau), Y(vt), { dash: '4 3', width: 1.1 }) + F.dot(X(tau), Y(vt), { r: 3.5, fill: INK });
            b += kind === 'discharge' ? F.text(X(tau) + 6, Y(vt) - 6, SB('37% of V₀ at t = τ'), { size: 11, anchor: 'start', bold: true })
                : F.text(X(tau) + 8, Y(vt) + 16, SB('63% of V₀ at t = τ'), { size: 11, anchor: 'start', bold: true });
        }
        b += F.text(x1 + 6, y1 + 30, `time (${tunit})`, { size: 11, anchor: 'end' }) + F.text(x0 - 4, 13, ylab, { size: 11, anchor: 'start' });
        return F.svg(w, h, b, { label: kind === 'discharge' ? 'discharging graph' : 'charging graph' });
    }

    const rcCircuit = (rl, cl, vl) => EL.loop({ top: [{ t: 'resistor', label: rl }, { t: 'capacitor', label: cl }], bottom: [{ t: 'battery', label: vl }], left: ['switch'] }, { w: 200 });
    const disCircuit = (rl, cl) => EL.loop({ top: [{ t: 'capacitor', label: cl }], bottom: [{ t: 'resistor', label: rl }], left: ['switch'] }, { w: 180 });

    // ── Conceptual question pool ─────────────────────────────────────────
    const CONCEPTS = [
        { q: 'What is between the two plates of a capacitor?', a: 'An insulator (a dielectric), such as air, plastic or ceramic', w: ['A good conductor joining the plates', 'A small battery', 'A resistor that lets charge cross slowly'] },
        { q: 'A battery charges a capacitor. What charges end up on the two plates?', a: 'Equal and opposite charges, +Q and −Q', w: ['Equal positive charges on both plates', 'Charge only on the positive plate', 'More charge on the plate nearer the + terminal of the battery and none on the other'] },
        { q: 'The voltage across a capacitor is doubled. What happens to the charge it stores?', a: 'It doubles', w: ['It halves', 'It stays the same, because C is fixed', 'It becomes four times as big'] },
        { q: 'The voltage across a capacitor is doubled. What happens to the energy it stores?', a: 'It becomes four times as big', w: ['It doubles', 'It stays the same', 'It halves'] },
        { q: 'A capacitor has been connected to a DC battery for a long time. What current flows in the circuit now?', a: 'None: the current stops once the capacitor is fully charged', w: ['A steady current flows straight across the gap', 'The current keeps growing', 'The same current as at the moment it was switched on'] },
        { q: 'Two capacitors are connected in parallel. How does the total capacitance compare with each one?', a: 'It is bigger than either: the capacitances add', w: ['It is smaller than either', 'It is the average of the two', 'It is the product of the two'] },
        { q: 'Two capacitors are connected in series. How does the total capacitance compare with each one?', a: 'It is smaller than the smallest one', w: ['It is the sum of the two', 'It is bigger than the larger one', 'It is the average of the two'] },
        { q: 'Which change makes the time constant of an RC circuit longer?', a: 'Using a bigger resistor or a bigger capacitor', w: ['Using a higher battery voltage', 'Using a smaller resistor', 'Using a lower battery voltage'] },
        { q: 'A charged capacitor discharges through a resistor. After one time constant, its voltage is about…', a: '37% of the starting voltage', w: ['63% of the starting voltage', '50% of the starting voltage', 'zero'] },
        { q: 'A capacitor charges through a resistor from a battery. When is the charging current largest?', a: 'At the very start, when the capacitor is empty', w: ['At the end, when the capacitor is full', 'It is the same all the time', 'Exactly one time constant after switching on'] },
        { q: 'The plates of a capacitor are pulled farther apart (nothing else changes). What happens to its capacitance?', a: 'It decreases', w: ['It increases', 'It stays the same', 'It increases only if the voltage is high'] },
        { q: 'A sheet of plastic (a dielectric) is slid between the plates of a capacitor connected to a battery. What happens?', a: 'The capacitance rises, so it stores more charge', w: ['The capacitance falls', 'Nothing changes', 'The plates are short-circuited'] },
        { q: 'One farad is the same as…', a: 'one coulomb per volt', w: ['one volt per coulomb', 'one joule per coulomb', 'one coulomb times one volt'] },
        { q: 'A capacitor is charged to 12 V and then disconnected. Why can it still give you a shock or a spark?', a: 'It still holds its charge, and the charge can flow out quickly', w: ['Capacitors make new charge while they rest', 'It is still connected to the battery through the air', 'Its voltage grows after it is disconnected'] },
        { q: 'In which job is a capacitor NOT the main part doing the work?', a: 'Turning electrical energy into light in a bulb filament', w: ['Storing energy for a camera flash', 'Setting the delay in a timer circuit', 'Smoothing the bumpy output of a rectifier'] },
        { q: 'How long does a discharging capacitor take to lose practically all its charge?', a: 'About 5 time constants', w: ['Exactly 1 time constant', 'About 0.5 time constants', 'It never loses any charge through a resistor'] },
    ];

    CA.register({
        id: 13,

        tutorial: [
            {
                h: 'What is a capacitor?',
                html: R`
                <p>A battery stores energy in chemicals. A <strong>capacitor</strong> stores energy in a much simpler way: as
                   <strong>separated charge</strong>. The basic design is two metal plates facing each other with an
                   <strong>insulator</strong> (called the <strong>dielectric</strong>) between them — air, plastic, ceramic or paper.</p>
                ${F.row(platesFig())}
                <p>Connect it to a battery and electrons are pulled off the plate joined to the + terminal and pushed onto the
                   plate joined to the − terminal. No charge ever crosses the gap — it is an insulator! One plate ends up with
                   charge \(+Q\), the other with \(-Q\), and an electric field (lesson 12) appears between them. Charging stops
                   when the capacitor's voltage equals the battery's voltage.</p>
                <div class="ca-key"><strong>Key idea.</strong> "The charge on a capacitor" means \(Q\), the charge on <em>one</em>
                   plate. The total charge is actually zero (\(+Q\) and \(-Q\)): the capacitor stores <em>separation</em> of charge,
                   and with it energy.</div>
                <p><strong>Water analogy.</strong> Picture a pipe blocked by a stretchy rubber sheet. A pump pushes water in on one
                   side; the sheet bulges, and water comes out of the other side, so for a while it looks as if water flows
                   "through". But the more the sheet stretches, the harder it pushes back, until the flow stops. Let go of the pump
                   and the sheet pushes the water back out. That is charging and discharging.</p>
                ${F.row(EL.legend(['capacitor', 'resistor', 'battery'], 3))}
                <div class="ca-tip">The circuit symbol — two parallel lines — is a picture of the two plates. Some capacitors
                   (electrolytic ones) have a + and − side and must be connected the right way round.</div>`,
            },
            {
                h: 'Capacitance: Q = CV',
                html: R`
                <p>Double the voltage and the capacitor holds double the charge: \(Q\) is proportional to \(V\). The constant of
                   proportionality is the <strong>capacitance</strong> \(C\), measured in <strong>farads</strong> (F):</p>
                <div class="ca-formula">\[ Q = CV \qquad C = \frac{Q}{V} \qquad 1\ \text{F} = 1\ \text{C/V} \]</div>
                <p>Capacitance tells you <em>how much charge the capacitor stores per volt</em>. A 1-farad capacitor would hold
                   1 coulomb for every volt — that is huge, so real capacitors are usually measured in small units:</p>
                <table>
                    <tr><th>Unit</th><th>Value</th><th>Where you meet it</th></tr>
                    <tr><td>microfarad, µF</td><td>\(10^{-6}\) F</td><td>power supplies, camera flashes, timers</td></tr>
                    <tr><td>nanofarad, nF</td><td>\(10^{-9}\) F</td><td>filters, radio circuits</td></tr>
                    <tr><td>picofarad, pF</td><td>\(10^{-12}\) F</td><td>touch screens, tuning circuits</td></tr>
                </table>
                <p>So 1 µF = 1000 nF = 1,000,000 pF. <strong>Supercapacitors</strong> can reach thousands of farads, at a few volts.</p>
                <p><strong>Example.</strong> A 470 µF capacitor is charged to 9 V. \(Q = CV = 470\ \mu\text{F}\times 9\ \text{V} = 4230\ \mu\text{C} = 4.23\ \text{mC}\).</p>
                <div class="ca-tip"><strong>Unit shortcut.</strong> µF × V = µC, and nF × V = nC. Keep the prefix and you never have
                   to write powers of ten.</div>
                <div class="ca-warn"><strong>C does not depend on V.</strong> Charging a capacitor to a higher voltage stores more
                   charge, but \(C\) stays the same — it is set by the plates and the dielectric. (Above its rated voltage, though,
                   the dielectric can break down and the capacitor is destroyed.)</div>`,
            },
            {
                h: 'Energy stored: ½QV = ½CV²',
                html: R`
                <p>The first bit of charge is easy to move — the capacitor is empty and pushes back with 0 V. The last bit has to
                   be pushed on against the full voltage \(V\). On average each coulomb is moved through \(\tfrac12V\), so the energy
                   stored is half of \(QV\). On the graph of \(Q\) against \(V\), the energy is the area of the triangle:</p>
                ${F.row(qvFig())}
                <div class="ca-formula">\[ W = \tfrac12 QV = \tfrac12 CV^2 = \frac{Q^2}{2C} \]</div>
                <p>Use whichever form matches what you know. (The three are the same thing, using \(Q = CV\).)</p>
                <ul>
                    <li><strong>Camera flash:</strong> 150 µF charged to 300 V stores \(\tfrac12\times150\times10^{-6}\times300^2 = 6.75\) J, then
                        dumps it into the flash tube in about a millisecond — a power of thousands of watts from a small battery.</li>
                    <li><strong>Defibrillator:</strong> about 32 µF at 5000 V stores \(\tfrac12\times32\times10^{-6}\times5000^2 = 400\) J,
                        delivered in a few milliseconds to restart a heart's rhythm.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Energy goes with \(V^2\): double the voltage and the energy is
                   multiplied by 4. That is why flash and defibrillator capacitors are charged to such high voltages.</div>
                <div class="ca-warn"><strong>Where did the other half go?</strong> The battery moved charge \(Q\) through voltage \(V\),
                   so it gave out \(QV\). Only \(\tfrac12QV\) is stored; the other half becomes heat in the wires and resistor
                   while charging — whatever the resistance.</div>`,
            },
            {
                h: 'What sets the capacitance: C = ε₀εᵣA/d',
                html: R`
                <p>For two flat plates of area \(A\) a small distance \(d\) apart:</p>
                <div class="ca-formula">\[ C = \frac{\varepsilon_0\,\varepsilon_r\,A}{d}, \qquad \varepsilon_0 = 8.85\times10^{-12}\ \text{F/m} \]</div>
                <ul>
                    <li><strong>Bigger area \(A\)</strong> → more room for charge → bigger \(C\).</li>
                    <li><strong>Smaller gap \(d\)</strong> → the + and − charges attract each other more strongly, so more charge
                        can be packed on at the same voltage → bigger \(C\).</li>
                    <li><strong>A dielectric</strong> with relative permittivity \(\varepsilon_r\) multiplies \(C\) by \(\varepsilon_r\): its
                        molecules line up in the field and partly cancel it, so the same voltage holds more charge.</li>
                </ul>
                <table>
                    <tr><th>Dielectric</th><th>\(\varepsilon_r\) (about)</th></tr>
                    <tr><td>vacuum / air</td><td>1</td></tr>
                    <tr><td>polyethylene plastic</td><td>2.3</td></tr>
                    <tr><td>paper</td><td>3.5</td></tr>
                    <tr><td>glass</td><td>5–7</td></tr>
                    <tr><td>water</td><td>80</td></tr>
                    <tr><td>barium titanate ceramic</td><td>over 1000</td></tr>
                </table>
                <p><strong>Example.</strong> Square plates 10 cm × 10 cm (\(A = 0.01\ \text{m}^2\)), 1 mm apart in air:
                   \(C = \dfrac{8.85\times10^{-12}\times1\times0.01}{0.001} = 8.85\times10^{-11}\ \text{F} = 88.5\ \text{pF}\). Tiny! To get
                   microfarads, real capacitors roll up long strips of foil with a very thin dielectric.</p>
                <div class="ca-tip"><strong>Touch screens and keyboards</strong> use this formula: your finger (or a pressed key)
                   changes the capacitance between electrodes, and a chip measures the change.</div>
                <div class="ca-warn">Convert to SI before using the formula: cm² → m² (divide by 10,000) and mm → m (divide by 1000).
                   The answer comes out in farads; then convert to pF (multiply by \(10^{12}\)).</div>`,
            },
            {
                h: 'Capacitors in parallel and in series',
                html: R`
                ${F.row(F.cap(bank(['C₁', 'C₂']), 'parallel'), F.cap(chain(['C₁', 'C₂']), 'series'))}
                <p><strong>Parallel:</strong> both capacitors get the same voltage \(V\), and each stores its own charge. It is like
                   one capacitor with bigger plates, so capacitances <strong>add</strong>:</p>
                <div class="ca-formula">\[ C_{\text{parallel}} = C_1 + C_2 + C_3 + \cdots \]</div>
                <p><strong>Series:</strong> the inner plates are only connected to each other, so whatever charge leaves one turns up
                   on the other: every capacitor carries the <strong>same charge \(Q\)</strong>. The voltages add up to the supply,
                   \(V = \frac{Q}{C_1} + \frac{Q}{C_2}\), which gives the reciprocal rule:</p>
                <div class="ca-formula">\[ \frac{1}{C_{\text{series}}} = \frac{1}{C_1} + \frac{1}{C_2} + \cdots \qquad \text{two only: } C = \frac{C_1C_2}{C_1+C_2} \]</div>
                <table>
                    <tr><th></th><th>Resistors</th><th>Capacitors</th></tr>
                    <tr><td>Series</td><td>add: \(R_1+R_2\)</td><td>reciprocals: \(\frac{C_1C_2}{C_1+C_2}\)</td></tr>
                    <tr><td>Parallel</td><td>reciprocals: \(\frac{R_1R_2}{R_1+R_2}\)</td><td>add: \(C_1+C_2\)</td></tr>
                </table>
                <div class="ca-warn"><strong>It is the opposite of resistors!</strong> Series capacitors give a total <em>smaller</em>
                   than the smallest one (it is like a wider gap). Parallel capacitors add.</div>
                <p><strong>Example.</strong> 3 µF and 6 µF in series across 12 V: \(C = \frac{3\times6}{3+6} = 2\ \mu\text{F}\), so
                   \(Q = 2\times12 = 24\ \mu\text{C}\) on <em>each</em>. Then \(V_1 = \frac{24}{3} = 8\) V and \(V_2 = \frac{24}{6} = 4\) V
                   — the <strong>smaller</strong> capacitor takes the <strong>bigger</strong> share of the voltage.</p>`,
            },
            {
                h: 'Charging and discharging through a resistor',
                html: R`
                ${F.row(rcCircuit('R', 'C', 'V₀'))}
                <p><strong>Discharging.</strong> Join a charged capacitor across a resistor. At first the voltage is \(V_0\), so the
                   current \(V_0/R\) is large and charge drains away fast. But as charge leaves, the voltage falls, so the current
                   falls, so charge leaves more slowly… Every second it loses the <em>same fraction</em> of what is left. That is
                   <strong>exponential decay</strong> — the curve never quite reaches zero.</p>
                <p><strong>Charging.</strong> Through a resistor from a battery, the current is largest at the start (the empty
                   capacitor pushes back with 0 V) and falls as the capacitor's voltage rises towards the battery's. The capacitor
                   voltage climbs quickly, then more and more slowly.</p>
                ${F.row(F.cap(expGraph({ kind: 'discharge', V0: 10, tau: 2, tmax: 10, tstep: 1, vstep: 2, guide: true, w: 290 }), 'discharging: V falls'), F.cap(expGraph({ kind: 'charge', V0: 10, tau: 2, tmax: 10, tstep: 1, vstep: 2, guide: true, w: 290 }), 'charging: V rises'))}
                <table>
                    <tr><th></th><th>Capacitor voltage \(V_C\)</th><th>Current \(I\)</th><th>Charge \(Q\)</th></tr>
                    <tr><td>Discharging</td><td>falls exponentially</td><td>falls exponentially</td><td>falls exponentially</td></tr>
                    <tr><td>Charging</td><td>rises towards \(V_0\)</td><td><strong>falls</strong> exponentially</td><td>rises towards \(CV_0\)</td></tr>
                </table>
                <div class="ca-warn">While <em>charging</em>, the current still <strong>falls</strong>. The resistor's voltage is
                   \(V_R = V_0 - V_C\): it starts at \(V_0\) and falls as the capacitor fills.</div>`,
            },
            {
                h: 'The time constant τ = RC',
                html: R`
                <p>How fast this happens is set by one number, the <strong>time constant</strong>:</p>
                <div class="ca-formula">\[ \tau = RC \qquad (\Omega\times\text{F} = \text{s}) \]</div>
                <p>A big resistor lets charge through slowly; a big capacitor has lots of charge to move. Either way, a longer wait.</p>
                <table>
                    <tr><th>Time</th><th>Discharging: \(V\) left</th><th>Charging: \(V\) reached</th></tr>
                    <tr><td>\(1\tau\)</td><td>37%</td><td>63%</td></tr>
                    <tr><td>\(2\tau\)</td><td>13.5%</td><td>86.5%</td></tr>
                    <tr><td>\(3\tau\)</td><td>5.0%</td><td>95.0%</td></tr>
                    <tr><td>\(5\tau\)</td><td>0.7%</td><td>99.3%</td></tr>
                </table>
                <div class="ca-key"><strong>The 63% / 37% rule.</strong> In one time constant a discharging capacitor falls to
                   37% of its starting value (\(e^{-1}\approx0.37\)); a charging one rises to 63% of the way to the supply voltage.
                   After about \(5\tau\) it is, for practical purposes, finished.</div>
                <div class="ca-tip"><strong>Unit shortcut.</strong> kΩ × µF = ms, and MΩ × µF = s. For example 10 kΩ × 47 µF = 470 ms,
                   and 2 MΩ × 10 µF = 20 s.</div>
                <p>A handy related number: the voltage halves every \(t_{1/2} = RC\ln 2 \approx 0.69\,RC\) — like radioactive half-life.</p>`,
            },
            {
                h: 'The equations, logarithms and uses',
                html: R`
                <div class="ca-formula">\[ \text{Discharging: } V = V_0\,e^{-t/RC},\quad I = \frac{V_0}{R}e^{-t/RC},\quad Q = Q_0\,e^{-t/RC} \]
                   \[ \text{Charging: } V_C = V_0\left(1 - e^{-t/RC}\right),\quad I = \frac{V_0}{R}e^{-t/RC} \]</div>
                <p><strong>Finding a voltage.</strong> 100 µF charged to 12 V discharges through 50 kΩ: \(\tau = 50\times100 = 5000\) ms \(=5\) s.
                   After 3 s, \(V = 12e^{-3/5} = 12\times0.549 = 6.59\) V.</p>
                <p><strong>Finding a time.</strong> Take natural logs (ln) to undo the \(e\):</p>
                <div class="ca-formula">\[ \text{Discharging to } V:\ t = RC\ln\frac{V_0}{V} \qquad \text{Charging to } V_C:\ t = -RC\ln\!\left(1-\frac{V_C}{V_0}\right) = RC\ln\frac{V_0}{V_0 - V_C} \]</div>
                <p>For the capacitor above to fall from 12 V to 3 V: \(t = 5\ln\frac{12}{3} = 5\ln 4 = 6.93\) s.</p>
                <div class="ca-warn">Use <strong>ln</strong> (natural log, base \(e\)), not log₁₀. And check the exponent's units:
                   \(t\) and \(RC\) must both be in seconds (or both in ms) so that \(t/RC\) has no unit.</div>
                <p><strong>Where RC circuits work for us:</strong></p>
                <ul>
                    <li><strong>Timers:</strong> a capacitor charges through a resistor until it reaches a trigger voltage — the delay on
                        hallway lights, windshield wipers, blinking LEDs and the famous 555 timer chip. Change \(R\) to change the delay.</li>
                    <li><strong>Smoothing:</strong> in a power supply, a big capacitor fills up on each peak of a bumpy (rectified)
                        voltage and tops up the output between peaks (lesson 15).</li>
                    <li><strong>Quick bursts of energy:</strong> camera flashes, defibrillators, and the regenerative braking in some buses
                        (supercapacitors).</li>
                    <li><strong>Memory and sensing:</strong> each bit of a computer's DRAM is a tiny charged or uncharged capacitor;
                        touch screens sense capacitance.</li>
                </ul>`,
            },
        ],

        summary: [
            { topic: 'Capacitance', points: [
                R`Two plates, insulator between; plates hold \(+Q\) and \(-Q\).`,
                R`\(Q = CV\); 1 F = 1 C/V; µF × V = µC.`,
                R`\(C = \varepsilon_0\varepsilon_rA/d\): bigger plates, smaller gap, dielectric → bigger C.`,
            ] },
            { topic: 'Energy', points: [
                R`\(W = \tfrac12QV = \tfrac12CV^2 = Q^2/2C\) (area under the Q–V line).`,
                'Double V → four times the energy. The battery gives QV; half is lost as heat.',
            ] },
            { topic: 'Combining', points: [
                R`Parallel: \(C = C_1 + C_2\), same V.`,
                R`Series: \(1/C = 1/C_1 + 1/C_2\), same Q; smaller C takes more V.`,
                'Opposite of the resistor rules.',
            ] },
            { topic: 'RC circuits', points: [
                R`\(\tau = RC\); kΩ × µF = ms.`,
                R`Discharge \(V = V_0e^{-t/RC}\); charge \(V = V_0(1-e^{-t/RC})\).`,
                '1τ: 37% left / 63% reached; ~5τ: done. Use ln to find a time.',
            ] },
        ],

        examples: [
            {
                title: 'Charge on a capacitor',
                q: R`A 470 µF capacitor is charged to 9.0 V. How much charge is stored on its plates? Give the answer in µC and in mC.`,
                fig: EL.loop({ top: [{ t: 'capacitor', label: '470 µF' }], bottom: [{ t: 'battery', label: '9.0 V' }] }),
                steps: [
                    R`Use \(Q = CV\). µF × V gives µC directly.`,
                    R`\(Q = 470\ \mu\text{F}\times9.0\ \text{V} = 4230\ \mu\text{C}\).`,
                    R`Divide by 1000 for millicoulombs: \(4.23\ \text{mC}\). (One plate holds \(+4.23\) mC, the other \(-4.23\) mC.)`,
                ],
                answer: R`\(4230\ \mu\text{C} = 4.23\ \text{mC}\)`,
            },
            {
                title: 'Energy in a camera flash',
                q: R`A camera flash capacitor of 150 µF is charged to 300 V. (a) How much energy does it store? (b) If the flash lasts 1.5 ms, what is the average power?`,
                steps: [
                    R`Convert: \(C = 150\ \mu\text{F} = 150\times10^{-6}\ \text{F}\).`,
                    R`\(W = \tfrac12CV^2 = \tfrac12\times150\times10^{-6}\times300^2 = \tfrac12\times150\times10^{-6}\times90{,}000 = 6.75\ \text{J}\).`,
                    R`\(P = \dfrac{W}{t} = \dfrac{6.75\ \text{J}}{0.0015\ \text{s}} = 4500\ \text{W}\) — far more than the camera's battery could supply directly.`,
                ],
                answer: R`(a) 6.75 J (b) 4500 W`,
            },
            {
                title: 'A capacitor network',
                q: R`A 4 µF and a 12 µF capacitor are joined in series, and a 2 µF capacitor is connected in parallel with the pair. Find the total capacitance, and the charge on the 4 µF capacitor when 24 V is applied across the whole network.`,
                fig: EL.ladder({ source: [{ t: 'battery', label: '24 V' }], branches: [[{ t: 'capacitor', label: '4 µF' }, { t: 'capacitor', label: '12 µF' }], [{ t: 'capacitor', label: '2 µF' }]] }),
                steps: [
                    R`Series pair: \(C = \dfrac{4\times12}{4+12} = \dfrac{48}{16} = 3\ \mu\text{F}\).`,
                    R`Add the parallel 2 µF: \(C_{\text{total}} = 3 + 2 = 5\ \mu\text{F}\).`,
                    R`The series branch has 24 V across it and \(C = 3\ \mu\text{F}\), so it holds \(Q = 3\times24 = 72\ \mu\text{C}\). In series, each capacitor carries the same charge: 72 µC on the 4 µF capacitor.`,
                    R`(Check: \(V_4 = 72/4 = 18\) V and \(V_{12} = 72/12 = 6\) V, which add to 24 V.)`,
                ],
                answer: R`\(5\ \mu\text{F}\); 72 µC`,
            },
            {
                title: 'Time constant and the 37% rule',
                q: R`A 200 µF capacitor charged to 12 V discharges through a 50 kΩ resistor. Find the time constant, and the voltage after one time constant.`,
                fig: expGraph({ kind: 'discharge', V0: 12, tau: 10, tmax: 50, tstep: 5, vstep: 2, guide: true }),
                steps: [
                    R`\(\tau = RC = 50\ \text{k}\Omega\times200\ \mu\text{F} = 10{,}000\ \text{ms} = 10\ \text{s}\).`,
                    R`After one time constant, \(V = V_0e^{-1} = 12\times0.368 = 4.41\ \text{V}\) — about 37% of 12 V.`,
                    R`After about \(5\tau = 50\) s the capacitor is practically empty, as the graph shows.`,
                ],
                answer: R`10 s; about 4.41 V`,
            },
            {
                title: 'Voltage part-way through charging',
                q: R`A 47 µF capacitor, initially uncharged, is charged from a 9.0 V battery through a 100 kΩ resistor. What is its voltage 3.0 s after the switch is closed? What current flows then?`,
                fig: rcCircuit('100 kΩ', '47 µF', '9.0 V'),
                steps: [
                    R`\(\tau = 100\ \text{k}\Omega\times47\ \mu\text{F} = 4700\ \text{ms} = 4.7\ \text{s}\).`,
                    R`\(V_C = 9.0\left(1 - e^{-3.0/4.7}\right) = 9.0(1 - 0.528) = 4.25\ \text{V}\).`,
                    R`The resistor has the rest: \(V_R = 9.0 - 4.25 = 4.75\ \text{V}\), so \(I = \dfrac{4.75\ \text{V}}{100\ \text{k}\Omega} = 0.0475\ \text{mA} = 47.5\ \mu\text{A}\).`,
                ],
                answer: R`\(V_C \approx 4.25\ \text{V}\), \(I \approx 47.5\ \mu\text{A}\)`,
            },
            {
                title: 'How long? Using ln',
                q: R`A timer circuit charges a 100 µF capacitor through 10 kΩ from a 12 V supply. A switch triggers when the capacitor reaches 9.0 V. How long after switching on does that happen?`,
                steps: [
                    R`\(\tau = 10\ \text{k}\Omega\times100\ \mu\text{F} = 1000\ \text{ms} = 1.0\ \text{s}\).`,
                    R`Charging: \(9.0 = 12\left(1 - e^{-t/1.0}\right)\) so \(e^{-t} = 1 - \tfrac{9}{12} = 0.25\).`,
                    R`Take ln: \(-t = \ln 0.25\), so \(t = \ln 4 = 1.39\ \text{s}\).`,
                    R`To make the delay longer, use a bigger resistor: doubling \(R\) doubles the time.`,
                ],
                answer: R`about 1.39 s`,
            },
        ],

        practice: [
            {
                id: 'q-cv', name: 'Q = CV', level: 1,
                gen(rng) {
                    const ctx = rng.pick(['in a camera flash', 'in a phone charger', 'in a power supply', 'in a timer circuit', 'in an audio amplifier', 'on a circuit board', 'in a solar garden light', 'in a radio']);
                    const nano = rng.bool(0.2);
                    const cu = nano ? rng.pick([10, 22, 33, 47, 100, 220, 470]) / 1000 : rng.pick([1, 2, 2.2, 3.3, 4.7, 5, 10, 22, 33, 47, 68, 100, 220, 330, 470, 1000]);
                    const V = rng.pick([1.5, 3, 4.5, 5, 6, 9, 12, 16, 24, 25, 50]);
                    const Q = CA.round(cu * V, 6);                     // µC
                    const mode = rng.int(0, 2);
                    const qShow = nano ? `${nf(Q * 1000)} nC` : qStr(Q), qTex = nano ? tn(Q * 1000) + U('nC') : qT(Q);
                    if (mode === 0) {
                        const [val, unit] = nano ? [Q * 1000, 'nC'] : Q >= 1000 ? [Q / 1000, 'mC'] : [Q, 'µC'];
                        return mk(R`A ${capStr(cu)} capacitor ${ctx} is charged to ${V} V. How much charge does it store, in ${unit}?`,
                            EL.ans(CA.round(val, 6), unit),
                            R`\(Q = CV = ${capT(cu)}\times${V}\ \text{V} = ${qTex}\).`, { type: 'Q', cu, V, unit });
                    }
                    if (mode === 1) {
                        const unit = nano ? 'nF' : 'µF', val = nano ? cu * 1000 : cu;
                        return mk(R`A capacitor ${ctx} stores ${qShow} of charge when the voltage across it is ${V} V. What is its capacitance, in ${unit}?`,
                            EL.ans(CA.round(val, 6), unit),
                            R`\(C = \dfrac{Q}{V} = \dfrac{${qTex}}{${V}\ \text{V}} = ${capT(cu)}\).`, { type: 'C', Q, V, unit });
                    }
                    return mk(R`A ${capStr(cu)} capacitor ${ctx} holds ${qShow} of charge. What is the voltage across it?`,
                        EL.ans(V, 'V'),
                        R`\(V = \dfrac{Q}{C} = \dfrac{${qTex}}{${capT(cu)}} = ${V}\ \text{V}\).`, { type: 'V', Q, cu });
                },
            },
            {
                id: 'cap-concepts', name: 'How capacitors behave', level: 1,
                gen(rng) {
                    const c = rng.pick(CONCEPTS);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `${c.a}.`, { type: 'concept', a: c.a });
                },
            },
            {
                id: 'time-constant', name: 'Time constant τ = RC', level: 1,
                gen(rng) {
                    let rk, cu, ms;
                    do { rk = rng.pick(R_LIST); cu = rng.pick(C_LIST); ms = CA.round(rk * cu, 9); } while (ms < 1 || ms > 200000);
                    const mode = rng.int(0, 3);
                    const [tv, tu] = tUnit(ms);
                    const use = rng.pick(['in a delay circuit for a hallway light', 'in a blinking-LED circuit', 'in a camera flash charger', 'on a circuit board', 'in a windshield-wiper delay', 'in a smoke-alarm test circuit']);
                    if (mode <= 1) {
                        return mk(R`A ${resStr(rk)} resistor and a ${capStr(cu)} capacitor are used together ${use}. What is the time constant, in ${tu}?`,
                            EL.ans(CA.round(tv, 6), tu),
                            R`\(\tau = RC = ${resT(rk)}\times${capT(cu)} = ${tn(ms)}\ \text{ms}${tu === 's' ? R` = ${tn(tv)}\ \text{s}` : ''}\) (kΩ × µF = ms).`, { type: 'tau', rk, cu, unit: tu });
                    }
                    if (mode === 2) {
                        const unit = cu >= 1 ? 'µF' : 'nF', val = cu >= 1 ? cu : cu * 1000;
                        return mk(R`An RC circuit ${use} has a time constant of ${timeStr(ms)}. The resistor is ${resStr(rk)}. What is the capacitance, in ${unit}?`,
                            EL.ans(CA.round(val, 6), unit),
                            R`\(C = \dfrac{\tau}{R} = \dfrac{${tn(ms)}\ \text{ms}}{${resT(rk)}} = ${capT(cu)}\) (ms ÷ kΩ = µF).`, { type: 'C', ms, rk, unit });
                    }
                    const unit = rk >= 1000 ? 'MΩ' : rk >= 1 ? 'kΩ' : 'Ω', val = rk >= 1000 ? rk / 1000 : rk >= 1 ? rk : rk * 1000;
                    return mk(R`An RC circuit ${use} has a time constant of ${timeStr(ms)}, using a ${capStr(cu)} capacitor. What resistance is needed, in ${unit}?`,
                        EL.ans(CA.round(val, 6), unit),
                        R`\(R = \dfrac{\tau}{C} = \dfrac{${tn(ms)}\ \text{ms}}{${capT(cu)}} = ${rk >= 1 && rk < 1000 ? resT(rk) : R`${tn(rk)}\ \text{k}\Omega = ${resT(rk)}`}\) (ms ÷ µF = kΩ).`, { type: 'R', ms, cu, unit });
                },
            },
            {
                id: 'energy-basic', name: 'Energy stored: ½CV²', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let cu, V, ctx;
                    if (kind === 0) { cu = rng.pick([100, 120, 150, 200, 220, 330]); V = rng.pick([200, 250, 300, 330, 350, 400]); ctx = 'camera flash'; }
                    else if (kind === 1) { cu = rng.pick([20, 25, 30, 32, 40, 50]); V = rng.pick([1000, 1500, 2000, 3000, 4000, 5000]); ctx = 'defibrillator'; }
                    else if (kind === 2) { cu = rng.pick([10, 22, 47, 100, 220, 470, 1000, 2200]); V = rng.pick([5, 6, 9, 10, 12, 16, 20]); ctx = 'power-supply'; }
                    else { cu = rng.pick([1, 2, 5, 10, 50, 100]) * 1e6; V = rng.pick([2.5, 2.7, 3, 5]); ctx = 'supercapacitor'; }
                    const uj = 0.5 * cu * V * V;
                    const [ev, eu] = eUnit(uj), r = res(ev, eu);
                    const cs = cu >= 1e6 ? `${nf(cu / 1e6)} F` : capStr(cu), ct = cu >= 1e6 ? tn(cu / 1e6) + U('F') : R`${tn(cu)}\times10^{-6}\ \text{F}`;
                    return mk(R`A ${cs} ${ctx} capacitor is charged to ${nf(V)} V. How much energy does it store, in ${eu}?${r.note}`,
                        r.ans,
                        R`\(W = \tfrac12CV^2 = \tfrac12\times${ct}\times${tn(V)}^2 ${r.eq} ${r.t}${U(eu)}\).`, { type: 'W', cu, V, unit: eu });
                },
            },
            {
                id: 'energy-forms', name: 'Energy: choose the right formula', level: 2,
                gen(rng) {
                    const mode = rng.int(0, 3);
                    if (mode === 0) {   // ½QV
                        const cu = rng.pick([2.2, 4.7, 10, 22, 47, 100, 220, 470, 1000]), V = rng.pick([6, 9, 12, 15, 24, 50, 100, 200]);
                        const Q = CA.round(cu * V, 6), [ev, eu] = eUnit(Q * V / 2), r = res(ev, eu);
                        return mk(R`A capacitor holds ${qStr(Q)} of charge at a voltage of ${V} V. How much energy is stored, in ${eu}?${r.note}`,
                            r.ans, R`\(W = \tfrac12QV = \tfrac12\times${qT(Q)}\times${V}\ \text{V} ${r.eq} ${r.t}${U(eu)}\).`, { type: 'W-QV', Q, V, unit: eu });
                    }
                    if (mode === 1) {   // Q²/2C
                        const cu = rng.pick([2, 4, 5, 10, 20, 25, 50, 100, 200, 500]), V = rng.pick([4, 6, 8, 10, 12, 20, 30, 40, 60, 100]);
                        const Q = CA.round(cu * V, 6), [ev, eu] = eUnit(Q * Q / (2 * cu)), r = res(ev, eu);
                        return mk(R`A ${capStr(cu)} capacitor carries a charge of ${qStr(Q)}. How much energy is stored, in ${eu}?${r.note}`,
                            r.ans, R`\(W = \dfrac{Q^2}{2C} = \dfrac{(${tn(Q)}\times10^{-6})^2}{2\times${tn(cu)}\times10^{-6}} ${r.eq} ${r.t}${U(eu)}\). (Or find \(V = Q/C = ${tn(V)}\) V first.)`, { type: 'W-QC', Q, cu, unit: eu });
                    }
                    // Work backwards: choose C and V, so W is clean.
                    const cu = rng.pick([10, 20, 25, 40, 50, 100, 200, 400, 500]), V = rng.pick([100, 200, 300, 400, 500, 1000, 2000]);
                    const W = CA.round(0.5 * cu * 1e-6 * V * V, 9);
                    if (W < 0.1 || W > 2000) return this.gen(rng);
                    const ctx = rng.pick(['A defibrillator', 'A camera flash', 'A pulsed laser', 'A spot welder', 'An electric fence']);
                    if (mode === 2) {
                        return mk(R`${ctx} uses a ${capStr(cu)} capacitor. To what voltage must it be charged to store ${nf(W)} J?`,
                            EL.ans(V, 'V'), R`\(W = \tfrac12CV^2\Rightarrow V = \sqrt{\dfrac{2W}{C}} = \sqrt{\dfrac{2\times${tn(W)}}{${tn(cu)}\times10^{-6}}} = ${tn(V)}\ \text{V}\).`, { type: 'V-WC', W, cu });
                    }
                    return mk(R`${ctx} must store ${nf(W)} J in a capacitor charged to ${nf(V)} V. What capacitance is needed, in µF?`,
                        EL.ans(cu, 'µF'), R`\(C = \dfrac{2W}{V^2} = \dfrac{2\times${tn(W)}}{${tn(V)}^2} = ${tn(cu)}\times10^{-6}\ \text{F} = ${tn(cu)}\ \mu\text{F}\).`, { type: 'C-WV', W, V });
                },
            },
            {
                id: 'combine', name: 'Capacitors in series and parallel', level: 2,
                gen(rng) {
                    const mode = rng.int(0, 4);
                    const L = a => `${a} µF`;
                    if (mode === 0) {   // two in series
                        let a, b; do { a = rng.int(1, 40); b = rng.int(1, 60); } while (a === b && rng.bool(0.7) || (a * b) % (a + b) !== 0);
                        const c = a * b / (a + b);
                        return mk(R`Capacitors of ${a} µF and ${b} µF are connected in series between A and B. What is the total capacitance?`,
                            EL.ans(c, 'µF'), R`\(C = \dfrac{C_1C_2}{C_1+C_2} = \dfrac{${a}\times${b}}{${a}+${b}} = \dfrac{${a * b}}{${a + b}} = ${c}\ \mu\text{F}\) — smaller than either.`, { type: 'series', cs: [a, b] }, chain([L(a), L(b)]));
                    }
                    if (mode === 1) {   // two or three in parallel
                        const n = rng.int(2, 3), cs = Array.from({ length: n }, () => rng.pick([0.47, 1, 2.2, 3.3, 4.7, 10, 15, 22, 33, 47, 68, 100]));
                        const c = CA.round(cs.reduce((x, y) => x + y, 0), 6);
                        return mk(R`${n === 2 ? 'Two' : 'Three'} capacitors, ${cs.map(L).join(', ').replace(/, ([^,]*)$/, ' and $1')}, are connected in parallel between A and B. What is the total capacitance?`,
                            EL.ans(c, 'µF'), R`Parallel capacitances add: \(${cs.map(tn).join('+')} = ${tn(c)}\ \mu\text{F}\).`, { type: 'parallel', cs }, bank(cs.map(L)));
                    }
                    if (mode === 2) {   // three in series
                        let cs, c; do { cs = [rng.int(2, 30), rng.int(2, 30), rng.int(2, 60)]; c = 1 / (1 / cs[0] + 1 / cs[1] + 1 / cs[2]); } while (Math.abs(c - Math.round(c)) > 1e-9);
                        c = Math.round(c);
                        return mk(R`Three capacitors of ${cs[0]} µF, ${cs[1]} µF and ${cs[2]} µF are connected in series between A and B. What is the total capacitance?`,
                            EL.ans(c, 'µF'), R`\(\dfrac1C = \dfrac1{${cs[0]}}+\dfrac1{${cs[1]}}+\dfrac1{${cs[2]}} = \dfrac1{${c}}\), so \(C = ${c}\ \mu\text{F}\).`, { type: 'series', cs }, chain(cs.map(L)));
                    }
                    if (mode === 3) {   // what to add in series
                        let a, x, c; do { a = rng.int(3, 60); x = rng.int(2, 60); c = a * x / (a + x); } while (!Number.isInteger(c) || x === a);
                        return mk(R`You have a ${a} µF capacitor but need exactly ${c} µF. What capacitor should you connect <em>in series</em> with it?`,
                            EL.ans(x, 'µF'), R`\(\dfrac1{${c}} = \dfrac1{${a}}+\dfrac1{x}\Rightarrow\dfrac1x = \dfrac1{${c}}-\dfrac1{${a}} = \dfrac{${a - c}}{${a * c}}\), so \(x = ${x}\ \mu\text{F}\). (In series the total drops, so you need series to go <em>down</em>.)`, { type: 'add-series', a, c });
                    }
                    const a = rng.pick([1, 2.2, 4.7, 10, 22, 47]), x = rng.pick([1, 2.2, 3.3, 4.7, 10, 22, 33, 47, 100]), c = CA.round(a + x, 6);
                    return mk(R`You have a ${a} µF capacitor but need ${nf(c)} µF. What capacitor should you connect <em>in parallel</em> with it?`,
                        EL.ans(x, 'µF'), R`In parallel capacitances add, so \(x = ${tn(c)} - ${tn(a)} = ${tn(x)}\ \mu\text{F}\).`, { type: 'add-parallel', a, c });
                },
            },
            {
                id: 'series-share', name: 'Charge and voltage in series and parallel', level: 2,
                gen(rng) {
                    const par = rng.bool(0.3);
                    if (par) {
                        const a = rng.pick([1, 2, 4.7, 10, 22, 47, 100]), b = rng.pick([2, 3.3, 5, 10, 15, 33, 68, 220]), V = rng.pick([3, 5, 6, 9, 12, 24]);
                        if (a === b) return this.gen(rng);
                        const ask = rng.int(0, 1), which = rng.int(0, 1), cx = which ? b : a;
                        const fig = EL.ladder({ source: [{ t: 'battery', label: `${V} V` }], branches: [[{ t: 'capacitor', label: `C₁ = ${a} µF` }], [{ t: 'capacitor', label: `C₂ = ${b} µF` }]] });
                        if (ask === 0) {
                            const q = CA.round(cx * V, 6);
                            return mk(R`C₁ and C₂ are connected in parallel to a ${V} V battery, as shown. What charge is stored on C${which ? '₂' : '₁'}, in µC?`,
                                EL.ans(q, 'µC'), R`In parallel each capacitor has the full ${V} V: \(Q = ${tn(cx)}\times${V} = ${tn(q)}\ \mu\text{C}\).`, { type: 'par-q', cx, V }, fig);
                        }
                        const q = CA.round((a + b) * V, 6);
                        return mk(R`C₁ and C₂ are connected in parallel to a ${V} V battery, as shown. What is the total charge drawn from the battery, in µC?`,
                            EL.ans(q, 'µC'), R`\(C = ${tn(a)} + ${tn(b)} = ${tn(a + b)}\ \mu\text{F}\); \(Q = ${tn(a + b)}\times${V} = ${tn(q)}\ \mu\text{C}\).`, { type: 'par-qt', cs: [a, b], V }, fig);
                    }
                    let a, b, V; do { a = rng.int(1, 30); b = rng.int(1, 40); V = rng.pick([6, 9, 10, 12, 15, 18, 20, 24, 30, 36, 48]); } while (a === b || (a * b) % (a + b) || (V * b) % (a + b));
                    const c = a * b / (a + b), Q = c * V, V1 = Q / a, V2 = Q / b;
                    const fig = EL.loop({ top: [{ t: 'capacitor', label: `C₁ = ${a} µF` }, { t: 'capacitor', label: `C₂ = ${b} µF` }], bottom: [{ t: 'battery', label: `${V} V` }] }, { w: 230 });
                    const ask = rng.int(0, 3);
                    if (ask === 0) return mk(R`C₁ and C₂ are connected in series to a ${V} V battery, as shown. What charge is stored on each capacitor, in µC?`,
                        EL.ans(Q, 'µC'), R`\(C = \dfrac{${a}\times${b}}{${a}+${b}} = ${tn(c)}\ \mu\text{F}\), so \(Q = ${tn(c)}\times${V} = ${tn(Q)}\ \mu\text{C}\) — the same on both.`, { type: 'ser-q', a, b, V }, fig);
                    if (ask === 3) {
                        const big = V1 > V2 ? 'C₁' : 'C₂', small = V1 > V2 ? 'C₂' : 'C₁';
                        return mk(R`C₁ and C₂ are connected in series to a ${V} V battery, as shown. Which statement is true?`,
                            CA.mc(rng, `${big} has the larger voltage across it, because it has the smaller capacitance`, [`${small} has the larger voltage across it, because it has the larger capacitance`, `Both have ${V / 2} V across them`, `Both have ${V} V across them`, `${big} has the larger charge`]),
                            R`Same charge \(Q = ${tn(Q)}\ \mu\text{C}\) on both; \(V = Q/C\), so \(V_1 = ${tn(V1)}\) V and \(V_2 = ${tn(V2)}\) V. The smaller capacitor takes more voltage.`, { type: 'ser-which', a, b, V, big }, fig);
                    }
                    const which = ask === 1 ? 1 : 2, Vx = which === 1 ? V1 : V2;
                    return mk(R`C₁ and C₂ are connected in series to a ${V} V battery, as shown. What is the voltage across C${which === 1 ? '₁' : '₂'}?`,
                        EL.ans(CA.round(Vx, 6), 'V'), R`\(C = ${tn(c)}\ \mu\text{F}\), \(Q = ${tn(Q)}\ \mu\text{C}\) on each. \(V_${which} = \dfrac{Q}{C_${which}} = \dfrac{${tn(Q)}}{${which === 1 ? a : b}} = ${tn(Vx)}\ \text{V}\).`, { type: 'ser-v', a, b, V, which }, fig);
                },
            },
            {
                id: 'tau-rule', name: 'The 63% / 37% rule and multiples of τ', level: 2,
                gen(rng) {
                    const mode = rng.int(0, 3);
                    let rk, cu, ms; do { rk = rng.pick(R_LIST.slice(3)); cu = rng.pick(C_LIST.slice(3)); ms = CA.round(rk * cu, 9); } while (ms < 10 || ms > 100000);
                    if (mode <= 1) {
                        const n = rng.int(1, 3), V0 = rng.pick([5, 6, 9, 10, 12, 15, 20, 24]);
                        const dis = mode === 0, v = dis ? V0 * Math.exp(-n) : V0 * (1 - Math.exp(-n)), r = res(v, 'V');
                        return mk(dis ? R`A ${capStr(cu)} capacitor charged to ${V0} V discharges through a ${resStr(rk)} resistor. What is its voltage ${timeStr(n * ms)} later?${r.note}`
                            : R`An empty ${capStr(cu)} capacitor is charged from a ${V0} V battery through a ${resStr(rk)} resistor. What is the capacitor's voltage ${timeStr(n * ms)} after the switch is closed?${r.note}`,
                        r.ans, R`\(\tau = ${resT(rk)}\times${capT(cu)} = ${timeT(ms)}\), so the time is \(${n}\tau\). \(V = ${dis ? R`${V0}e^{-${n}}` : R`${V0}(1-e^{-${n}})`} ${r.eq} ${r.t}\ \text{V}\).`, { type: dis ? 'dis-n' : 'chg-n', V0, n, rk, cu, t: n * ms }, dis ? disCircuit(resStr(rk), capStr(cu)) : rcCircuit(resStr(rk), capStr(cu), `${V0} V`));
                    }
                    if (mode === 2) {
                        const [tv, tu] = tUnit(5 * ms), r = res(tv, tu);
                        return mk(R`A ${capStr(cu)} capacitor is charged through a ${resStr(rk)} resistor. Engineers treat it as fully charged after 5 time constants. How long is that, in ${tu}?${r.note}`,
                            r.ans, R`\(\tau = ${timeT(ms)}\); \(5\tau = ${timeT(5 * ms)}\) (by then it is 99.3% charged).`, { type: '5tau', rk, cu, unit: tu });
                    }
                    // Read τ from a 63% or 37% statement, then find R.
                    const dis = rng.bool(), V0 = rng.pick([10, 12, 20, 9, 6]);
                    const level = dis ? sf(V0 * Math.exp(-1)) : sf(V0 * (1 - Math.exp(-1)));
                    const unit = rk >= 1000 ? 'MΩ' : 'kΩ', val = rk >= 1000 ? rk / 1000 : rk;
                    return mk(dis ? R`A ${capStr(cu)} capacitor discharges from ${V0} V through a resistor. Its voltage falls to ${level} V (37% of ${V0} V) after ${timeStr(ms)}. What is the resistance, in ${unit}?`
                        : R`An empty ${capStr(cu)} capacitor charges from a ${V0} V supply through a resistor. Its voltage reaches ${level} V (63% of ${V0} V) after ${timeStr(ms)}. What is the resistance, in ${unit}?`,
                    EL.ans(CA.round(val, 6), unit), R`${dis ? '37% left' : '63% reached'} means \(t = \tau = ${timeT(ms)}\). \(R = \dfrac{\tau}{C} = \dfrac{${tn(ms)}\ \text{ms}}{${capT(cu)}} = ${resT(rk)}\).`, { type: 'R-from-tau', ms, cu, unit });
                },
            },
            {
                id: 'discharge', name: 'Discharging: V = V₀e^(−t/RC)', level: 2,
                gen(rng) {
                    let rk, cu, ms; do { rk = rng.pick(R_LIST.slice(3)); cu = rng.pick(C_LIST.slice(3)); ms = CA.round(rk * cu, 9); } while (ms < 20 || ms > 100000);
                    const [tauV, tu] = tUnit(ms);
                    const t = sf(tauV * rng.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.2, 1.5, 1.8, 2.5, 3]), 2);   // in the same unit as τ
                    const V0 = rng.pick([5, 6, 9, 10, 12, 15, 20, 24, 50, 100]);
                    const x = t / tauV, V = V0 * Math.exp(-x);
                    const ask = rng.int(0, 2);
                    const fig = disCircuit(resStr(rk), capStr(cu));
                    if (ask === 0) {
                        const r = res(V, 'V');
                        return mk(R`A ${capStr(cu)} capacitor charged to ${V0} V is disconnected from its battery and discharged through a ${resStr(rk)} resistor. What is its voltage after ${nf(t)} ${tu}?${r.note}`,
                            r.ans, R`\(\tau = ${timeT(ms)}\). \(V = ${V0}e^{-${tn(t)}/${tn(tauV)}} = ${V0}\times${tn(sf(Math.exp(-x), 4))} ${r.eq} ${r.t}\ \text{V}\).`, { type: 'dis-V', V0, rk, cu, t, tu }, fig);
                    }
                    if (ask === 1) {
                        const I = V / rk, iu = I < 1 ? 'µA' : 'mA', k = iu === 'µA' ? 1000 : 1, r = res(I * k, iu);      // V / kΩ = mA
                        return mk(R`A ${capStr(cu)} capacitor charged to ${V0} V discharges through a ${resStr(rk)} resistor. What current flows ${nf(t)} ${tu} after the discharge starts, in ${iu}?${r.note}`,
                            r.ans, R`\(I_0 = \dfrac{${V0}\ \text{V}}{${resT(rk)}} = ${tn(sf(V0 / rk * k, 4))}${U(iu)}\) (V ÷ kΩ = mA); \(\tau = ${timeT(ms)}\). \(I = I_0e^{-${tn(t)}/${tn(tauV)}} ${r.eq} ${r.t}${U(iu)}\).`, { type: 'dis-I', V0, rk, cu, t, tu, iu }, fig);
                    }
                    const Q0 = cu * V0, Q = Q0 * Math.exp(-x), qu = Q0 >= 1000 ? 'mC' : 'µC', r = res(qu === 'mC' ? Q / 1000 : Q, qu);
                    return mk(R`A ${capStr(cu)} capacitor charged to ${V0} V discharges through a ${resStr(rk)} resistor. How much charge is left on it after ${nf(t)} ${tu}, in ${qu}?${r.note}`,
                        r.ans, R`\(Q_0 = CV_0 = ${qT(Q0)}\); \(\tau = ${timeT(ms)}\). \(Q = Q_0e^{-${tn(t)}/${tn(tauV)}} ${r.eq} ${r.t}${U(qu)}\).`, { type: 'dis-Q', V0, rk, cu, t, tu, qu }, fig);
                },
            },
            {
                id: 'charging', name: 'Charging: V = V₀(1 − e^(−t/RC))', level: 2,
                gen(rng) {
                    let rk, cu, ms; do { rk = rng.pick(R_LIST.slice(3)); cu = rng.pick(C_LIST.slice(3)); ms = CA.round(rk * cu, 9); } while (ms < 20 || ms > 100000);
                    const [tauV, tu] = tUnit(ms);
                    const t = sf(tauV * rng.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1.2, 1.5, 1.8, 2.5]), 2);
                    const V0 = rng.pick([3, 4.5, 5, 6, 9, 12, 15, 20, 24]);
                    const e = Math.exp(-t / tauV), Vc = V0 * (1 - e), VR = V0 * e;
                    const ask = rng.int(0, 2);
                    const fig = rcCircuit(resStr(rk), capStr(cu), `${V0} V`);
                    const intro = R`An uncharged ${capStr(cu)} capacitor is connected in series with a ${resStr(rk)} resistor and a ${V0} V battery, as shown. The switch is closed at \(t = 0\).`;
                    if (ask === 0) {
                        const r = res(Vc, 'V');
                        return mk(R`${intro} What is the voltage across the capacitor after ${nf(t)} ${tu}?${r.note}`, r.ans,
                            R`\(\tau = ${timeT(ms)}\). \(V_C = ${V0}(1-e^{-${tn(t)}/${tn(tauV)}}) = ${V0}(1-${tn(sf(e, 4))}) ${r.eq} ${r.t}\ \text{V}\).`, { type: 'chg-V', V0, rk, cu, t, tu }, fig);
                    }
                    if (ask === 1) {
                        const r = res(VR, 'V');
                        return mk(R`${intro} What is the voltage across the <em>resistor</em> after ${nf(t)} ${tu}?${r.note}`, r.ans,
                            R`\(V_R = V_0 - V_C = ${V0}e^{-${tn(t)}/${tn(tauV)}} ${r.eq} ${r.t}\ \text{V}\) (it falls as the capacitor fills).`, { type: 'chg-VR', V0, rk, cu, t, tu }, fig);
                    }
                    const I = VR / rk, iu = I < 1 ? 'µA' : 'mA', k = iu === 'µA' ? 1000 : 1, r = res(I * k, iu);
                    return mk(R`${intro} What current flows after ${nf(t)} ${tu}, in ${iu}?${r.note}`, r.ans,
                        R`\(I = \dfrac{V_0}{R}e^{-t/RC} = \dfrac{${V0}\ \text{V}}{${resT(rk)}}e^{-${tn(t)}/${tn(tauV)}} ${r.eq} ${r.t}${U(iu)}\) (V ÷ kΩ = mA${iu === 'µA' ? '; × 1000 for µA' : ''}).`, { type: 'chg-I', V0, rk, cu, t, tu, iu }, fig);
                },
            },
            {
                id: 'graph-read', name: 'Reading a charging or discharging graph', level: 2,
                gen(rng) {
                    const kind = rng.bool() ? 'discharge' : 'charge';
                    const [V0, vstep] = rng.pick([[6, 1], [8, 1], [10, 1], [10, 2], [12, 2], [20, 2], [9, 1]]);
                    const step = rng.pick([1, 2, 5, 10, 20, 50]), tu = rng.pick(['ms', 's']), n = rng.int(2, 4);
                    const tau = n * step, tmax = 10 * step;
                    const ms = tu === 's' ? tau * 1000 : tau;
                    const fig = expGraph({ kind, V0, tau, tmax, tstep: step, vstep, tunit: tu });
                    const what = kind === 'discharge' ? 'discharging through a resistor' : 'charging through a resistor from a battery';
                    const hint = kind === 'discharge' ? R`On a discharge curve, \(t = \tau\) where \(V\) has fallen to 37% of \(V_0\): \(0.37\times${V0} = ${tn(CA.round(0.37 * V0, 2))}\) V` : R`On a charging curve, \(t = \tau\) where \(V\) has reached 63% of the final ${V0} V: \(0.63\times${V0} = ${tn(CA.round(0.63 * V0, 2))}\) V`;
                    const mode = rng.int(0, 2);
                    if (mode === 0) return mk(R`The graph shows the voltage across a capacitor ${what}. Use it to find the time constant, in ${tu}.`,
                        EL.ans(tau, tu, 0.02), R`${hint}, which the curve reaches at \(t = ${tau}\ \text{${tu}}\). So \(\tau = ${tau}\) ${tu}.`, { type: 'g-tau', kind, V0, tau, tmax, tu }, fig);
                    let cu, rk; for (let i = 0; i < 50; i++) { cu = rng.pick([1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]); rk = CA.round(ms / cu, 9); if (rk >= 0.1 && Math.abs(rk - sf(rk, 2)) < 1e-9) break; }
                    if (!(rk >= 0.1 && Math.abs(rk - sf(rk, 2)) < 1e-9)) return this.gen(rng);
                    if (mode === 1) {
                        const unit = rk >= 1000 ? 'MΩ' : rk >= 1 ? 'kΩ' : 'Ω', val = rk >= 1000 ? rk / 1000 : rk >= 1 ? rk : rk * 1000;
                        return mk(R`The graph shows the voltage across a ${capStr(cu)} capacitor ${what}. Find the time constant from the graph, then the resistance, in ${unit}.`,
                            EL.ans(CA.round(val, 6), unit, 0.02), R`${hint}, at \(t = \tau = ${tau}\ \text{${tu}}\). \(R = \dfrac{\tau}{C} = \dfrac{${tn(ms)}\ \text{ms}}{${capT(cu)}} = ${resT(rk)}\).`, { type: 'g-R', kind, V0, tau, tu, cu, unit }, fig);
                    }
                    const unit = cu >= 1 ? 'µF' : 'nF', val = cu >= 1 ? cu : cu * 1000;
                    return mk(R`The graph shows the voltage across a capacitor ${what} with a ${resStr(rk)} resistor. Find the time constant from the graph, then the capacitance, in ${unit}.`,
                        EL.ans(val, unit, 0.02), R`${hint}, at \(t = \tau = ${tau}\ \text{${tu}}\). \(C = \dfrac{\tau}{R} = \dfrac{${tn(ms)}\ \text{ms}}{${resT(rk)}} = ${capT(cu)}\).`, { type: 'g-C', kind, V0, tau, tu, rk, unit }, fig);
                },
            },
            {
                id: 'time-to-reach', name: 'How long? Solving with ln', level: 3,
                gen(rng) {
                    let rk, cu, ms; do { rk = rng.pick(R_LIST.slice(3)); cu = rng.pick(C_LIST.slice(3)); ms = CA.round(rk * cu, 9); } while (ms < 20 || ms > 100000);
                    const [tauV, tu] = tUnit(ms);
                    const mode = rng.int(0, 4);
                    if (mode === 0) {   // discharge to V
                        const V0 = rng.pick([6, 9, 10, 12, 15, 20, 24, 50]), V = sf(V0 * rng.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), 2);
                        const t = tauV * Math.log(V0 / V), r = res(t, tu);
                        return mk(R`A ${capStr(cu)} capacitor charged to ${V0} V discharges through a ${resStr(rk)} resistor. How long does it take for its voltage to fall to ${nf(V)} V, in ${tu}?${r.note}`,
                            r.ans, R`\(\tau = ${timeT(ms)}\). \(t = RC\ln\dfrac{V_0}{V} = ${tn(tauV)}\ln\dfrac{${V0}}{${tn(V)}} ${r.eq} ${r.t}\ \text{${tu}}\).`, { type: 'dis-t', V0, V, rk, cu, tu });
                    }
                    if (mode === 1) {   // charge to Vc
                        const V0 = rng.pick([5, 6, 9, 10, 12, 15, 20, 24]), V = sf(V0 * rng.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9, 0.95]), 2);
                        const t = tauV * Math.log(V0 / (V0 - V)), r = res(t, tu);
                        return mk(R`An empty ${capStr(cu)} capacitor is charged from a ${V0} V supply through a ${resStr(rk)} resistor. How long does it take to reach ${nf(V)} V, in ${tu}?${r.note}`,
                            r.ans, R`\(\tau = ${timeT(ms)}\). \(t = RC\ln\dfrac{V_0}{V_0 - V_C} = ${tn(tauV)}\ln\dfrac{${V0}}{${tn(CA.round(V0 - V, 6))}} ${r.eq} ${r.t}\ \text{${tu}}\).`, { type: 'chg-t', V0, V, rk, cu, tu });
                    }
                    if (mode === 2) {   // half-life
                        const t = tauV * Math.LN2, r = res(t, tu), what = rng.pick(['voltage', 'charge']);
                        return mk(R`A charged ${capStr(cu)} capacitor discharges through a ${resStr(rk)} resistor. How long does it take for its ${what} to halve, in ${tu}?${r.note}`,
                            r.ans, R`\(\tfrac12 = e^{-t/RC}\Rightarrow t = RC\ln2 = ${tn(tauV)}\times0.693 ${r.eq} ${r.t}\ \text{${tu}}\). The ${what} halves again every ${r.t} ${tu}.`, { type: 'half', rk, cu, tu });
                    }
                    if (mode === 3) {   // design R for a delay
                        const Vs = rng.pick([5, 6, 9, 12]), frac = rng.pick([[2, 3], [1, 2], [3, 4], [4, 5]]), Vt = CA.round(Vs * frac[0] / frac[1], 6);
                        const T = rng.pick([0.5, 1, 2, 3, 5, 8, 10, 15, 20, 30]), c2 = rng.pick([10, 22, 47, 100, 220, 470]);
                        const Rk = T * 1000 / (c2 * Math.log(Vs / (Vs - Vt))), r = res(Rk, 'kΩ');
                        return mk(R`A delay timer charges a ${c2} µF capacitor from a ${Vs} V supply through a resistor. The light switches off when the capacitor reaches ${nf(Vt)} V, which must happen ${nf(T)} s after it starts charging. What resistance is needed, in kΩ?${r.note}`,
                            r.ans, R`\(T = RC\ln\dfrac{V_s}{V_s - V_t}\Rightarrow R = \dfrac{${tn(T)}}{${c2}\times10^{-6}\times\ln\frac{${Vs}}{${tn(CA.round(Vs - Vt, 6))}}} ${r.eq} ${r.t}\ \text{k}\Omega\).`, { type: 'design-R', Vs, Vt, T, cu: c2 });
                    }
                    const pct = rng.pick([90, 95, 99, 75, 80, 50]), t = tauV * Math.log(100 / (100 - pct)), r = res(t, tu);
                    return mk(R`An empty ${capStr(cu)} capacitor is charged through a ${resStr(rk)} resistor. How long does it take to reach ${pct}% of the supply voltage, in ${tu}?${r.note}`,
                        r.ans, R`\(${pct / 100} = 1 - e^{-t/RC}\Rightarrow t = RC\ln\dfrac{1}{${tn(CA.round(1 - pct / 100, 4))}} = ${tn(tauV)}\times${tn(sf(Math.log(100 / (100 - pct)), 4))} ${r.eq} ${r.t}\ \text{${tu}}\).`, { type: 'pct-t', pct, rk, cu, tu });
                },
            },
            {
                id: 'parallel-plate', name: 'Parallel plates: C = ε₀εᵣA/d', level: 3,
                gen(rng) {
                    const E0 = 8.85e-12;
                    const mats = [['air', 1], ['polyethylene (εᵣ = 2.3)', 2.3], ['paper (εᵣ = 3.5)', 3.5], ['glass (εᵣ = 6.0)', 6], ['mica (εᵣ = 5.4)', 5.4], ['nylon (εᵣ = 3.4)', 3.4]];
                    const mode = rng.int(0, 3);
                    const side = rng.pick([5, 8, 10, 12, 15, 20, 25, 30]), Acm = side * side, A = Acm / 1e4;   // m²
                    const dmm = rng.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]), d = dmm / 1000;
                    const [mat, er] = rng.pick(mats);
                    const CpF = E0 * er * A / d * 1e12;
                    const k0 = R`(ε₀ = 8.85 × 10⁻¹² F/m)`;
                    if (mode === 0) {
                        const r = res(CpF, 'pF');
                        return mk(R`A capacitor is made of two square metal plates ${side} cm by ${side} cm, ${nf(dmm)} mm apart, with ${mat} between them. What is its capacitance, in pF? ${k0}${r.note}`,
                            r.ans, R`\(A = ${tn(Acm)}\ \text{cm}^2 = ${tn(A)}\ \text{m}^2\), \(d = ${tn(d)}\) m. \(C = \dfrac{\varepsilon_0\varepsilon_rA}{d} = \dfrac{8.85\times10^{-12}\times${er}\times${tn(A)}}{${tn(d)}} ${r.eq} ${r.t}\ \text{pF}\).`, { type: 'pp-C', side, dmm, er });
                    }
                    if (mode === 1) {   // charge at a voltage, in nC
                        const V = rng.pick([6, 9, 12, 50, 100, 200]), Q = CpF * V / 1000, r = res(Q, 'nC');
                        return mk(R`Two square plates ${side} cm by ${side} cm are ${nf(dmm)} mm apart, with ${mat} between them, and connected to a ${V} V supply. How much charge is on each plate, in nC? ${k0}${r.note}`,
                            r.ans, R`\(C = \dfrac{8.85\times10^{-12}\times${er}\times${tn(A)}}{${tn(d)}} = ${tn(sf(CpF, 4))}\ \text{pF}\). \(Q = CV = ${tn(sf(CpF, 4))}\ \text{pF}\times${V}\ \text{V} ${r.eq} ${r.t}\ \text{nC}\).`, { type: 'pp-Q', side, dmm, er, V });
                    }
                    if (mode === 2) {   // scaling
                        const C0 = rng.pick([20, 40, 50, 60, 80, 100, 120, 150, 200]);
                        const ka = rng.pick([1, 2, 3, 4]), kd = rng.pick([1, 2, 3, 4, 0.5]), ins = rng.pick(mats.slice(1));
                        const C = C0 * ka * ins[1] / kd, r = res(C, 'pF');
                        const ch = [];
                        if (ka !== 1) ch.push(`the plate area is made ${ka} times larger`);
                        if (kd !== 1) ch.push(kd > 1 ? `the gap is made ${kd} times wider` : 'the gap is halved');
                        ch.push(`the air gap is filled with ${ins[0]}`);
                        return mk(R`An air-filled parallel-plate capacitor has a capacitance of ${C0} pF. Then ${ch.join(', ').replace(/, ([^,]*)$/, ' and $1')}. What is the new capacitance, in pF?${r.note}`,
                            r.ans, R`\(C\propto\dfrac{\varepsilon_rA}{d}\): \(C = ${C0}\times\dfrac{${ins[1]}\times${ka}}{${kd}} ${r.eq} ${r.t}\ \text{pF}\).`, { type: 'pp-scale', C0, ka, kd, er: ins[1] });
                    }
                    // gap needed for a target capacitance
                    const target = rng.pick([50, 100, 150, 200, 250, 500, 1000]), dneed = E0 * er * A / (target * 1e-12) * 1000, r = res(dneed, 'mm');
                    if (dneed < 0.005 || dneed > 50) return this.gen(rng);
                    return mk(R`Two square plates ${side} cm by ${side} cm have ${mat} between them. How far apart must they be, in mm, for a capacitance of ${target} pF? ${k0}${r.note}`,
                        r.ans, R`\(d = \dfrac{\varepsilon_0\varepsilon_rA}{C} = \dfrac{8.85\times10^{-12}\times${er}\times${tn(A)}}{${target}\times10^{-12}} = ${tn(sf(dneed / 1000, 4))}\ \text{m} ${r.eq} ${r.t}\ \text{mm}\).`, { type: 'pp-d', side, er, target });
                },
            },
            {
                id: 'network', name: 'Capacitor networks: charge, voltage and energy', level: 3,
                gen(rng) {
                    const topo = rng.int(0, 1);
                    if (topo === 0) {   // C1 in series with (C2 ∥ C3)
                        let c1, c2, c3, V, P, Ct; do {
                            c1 = rng.int(1, 30); c2 = rng.int(1, 20); c3 = rng.int(1, 20); P = c2 + c3; Ct = c1 * P / (c1 + P); V = rng.pick([6, 9, 10, 12, 15, 18, 20, 24, 30, 36, 48, 60]);
                        } while (!Number.isInteger(Ct) || !Number.isInteger(Ct * V / c1 * 2) || c2 === c3);
                        const Q = Ct * V, V1 = Q / c1, Vp = V - V1;
                        const fig = EL.ladder({ source: [{ t: 'battery', label: `${V} V` }], main: [{ t: 'capacitor', label: `C₁ = ${c1} µF` }], branches: [[{ t: 'capacitor', label: `C₂ = ${c2} µF` }], [{ t: 'capacitor', label: `C₃ = ${c3} µF` }]] });
                        const ask = rng.int(0, 3);
                        const base = R`C₂ and C₃ are in parallel: \(${c2}+${c3} = ${P}\ \mu\text{F}\). In series with C₁: \(C = \dfrac{${c1}\times${P}}{${c1}+${P}} = ${Ct}\ \mu\text{F}\). \(Q = ${Ct}\times${V} = ${Q}\ \mu\text{C}\).`;
                        if (ask === 0) return mk(R`For the network shown, what is the total charge drawn from the ${V} V battery, in µC?`, EL.ans(Q, 'µC'), base, { type: 'n0-Q', c1, c2, c3, V }, fig);
                        if (ask === 1) return mk(R`For the network shown, what is the voltage across C₁?`, EL.ans(CA.round(V1, 6), 'V'), base + R` \(V_1 = \dfrac{${Q}}{${c1}} = ${tn(V1)}\ \text{V}\).`, { type: 'n0-V1', c1, c2, c3, V }, fig);
                        if (ask === 2) { const q2 = CA.round(c2 * Vp, 6); return mk(R`For the network shown, what charge is stored on C₂, in µC?`, EL.ans(q2, 'µC'), base + R` \(V_1 = ${tn(V1)}\) V, so the parallel pair has \(${V}-${tn(V1)} = ${tn(Vp)}\) V. \(Q_2 = ${c2}\times${tn(Vp)} = ${tn(q2)}\ \mu\text{C}\).`, { type: 'n0-Q2', c1, c2, c3, V }, fig); }
                        const [ev, eu] = eUnit(0.5 * Ct * V * V), r = res(ev, eu);
                        return mk(R`For the network shown, what is the total energy stored, in ${eu}?${r.note}`, r.ans, base + R` \(W = \tfrac12CV^2 = \tfrac12\times${Ct}\times10^{-6}\times${V}^2 ${r.eq} ${r.t}${U(eu)}\).`, { type: 'n0-W', c1, c2, c3, V, unit: eu }, fig);
                    }
                    // (C1 series C2) ∥ C3
                    let c1, c2, c3, V, s; do { c1 = rng.int(1, 30); c2 = rng.int(1, 40); c3 = rng.int(1, 25); s = c1 * c2 / (c1 + c2); V = rng.pick([6, 9, 10, 12, 15, 18, 20, 24, 30, 36]); } while (!Number.isInteger(s) || c1 === c2 || !Number.isInteger(s * V / c1 * 2));
                    const Ct = s + c3, q1 = s * V, V1 = q1 / c1;
                    const fig = EL.ladder({ source: [{ t: 'battery', label: `${V} V` }], branches: [[{ t: 'capacitor', label: `C₁ = ${c1} µF` }, { t: 'capacitor', label: `C₂ = ${c2} µF` }], [{ t: 'capacitor', label: `C₃ = ${c3} µF` }]] });
                    const base = R`C₁ and C₂ in series: \(\dfrac{${c1}\times${c2}}{${c1}+${c2}} = ${s}\ \mu\text{F}\).`;
                    const ask = rng.int(0, 3);
                    if (ask === 0) return mk(R`For the network shown, what is the total capacitance?`, EL.ans(Ct, 'µF'), base + R` Add C₃ in parallel: \(${s}+${c3} = ${Ct}\ \mu\text{F}\).`, { type: 'n1-C', c1, c2, c3, V }, fig);
                    if (ask === 1) return mk(R`For the network shown, what charge is stored on C₁, in µC?`, EL.ans(q1, 'µC'), base + R` That branch has the full ${V} V: \(Q = ${s}\times${V} = ${q1}\ \mu\text{C}\), the same on C₁ and C₂.`, { type: 'n1-Q1', c1, c2, c3, V }, fig);
                    if (ask === 2) return mk(R`For the network shown, what is the voltage across C₁?`, EL.ans(CA.round(V1, 6), 'V'), base + R` \(Q = ${s}\times${V} = ${q1}\ \mu\text{C}\); \(V_1 = \dfrac{${q1}}{${c1}} = ${tn(V1)}\ \text{V}\).`, { type: 'n1-V1', c1, c2, c3, V }, fig);
                    const [ev, eu] = eUnit(0.5 * Ct * V * V), r = res(ev, eu);
                    return mk(R`For the network shown, what is the total energy stored, in ${eu}?${r.note}`, r.ans, base + R` Total \(C = ${s}+${c3} = ${Ct}\ \mu\text{F}\). \(W = \tfrac12\times${Ct}\times10^{-6}\times${V}^2 ${r.eq} ${r.t}${U(eu)}\).`, { type: 'n1-W', c1, c2, c3, V, unit: eu }, fig);
                },
            },
            {
                id: 'share-charge', name: 'Sharing charge between capacitors', level: 3,
                gen(rng) {
                    let c1, c2, V0; do { c1 = rng.int(1, 50); c2 = rng.int(1, 50); V0 = rng.pick([6, 9, 10, 12, 15, 20, 24, 30, 50, 60, 100]); } while (c1 === c2 || (c1 * V0) % (c1 + c2));
                    const Q0 = c1 * V0, Vf = Q0 / (c1 + c2), q2 = c2 * Vf;
                    const W0 = 0.5 * c1 * V0 * V0, Wf = 0.5 * (c1 + c2) * Vf * Vf;
                    const intro = R`A ${c1} µF capacitor is charged to ${V0} V and disconnected from the battery. It is then connected across an uncharged ${c2} µF capacitor (positive plate to positive plate).`;
                    const ask = rng.int(0, 3);
                    const base = R`Charge is conserved: \(Q = ${c1}\times${V0} = ${Q0}\ \mu\text{C}\) is shared by \(${c1}+${c2} = ${c1 + c2}\ \mu\text{F}\) in parallel, so \(V = \dfrac{${Q0}}{${c1 + c2}} = ${tn(Vf)}\ \text{V}\).`;
                    if (ask === 0) return mk(R`${intro} What is the final common voltage?`, EL.ans(CA.round(Vf, 6), 'V'), base, { type: 'sh-V', c1, c2, V0 });
                    if (ask === 1) return mk(R`${intro} How much charge ends up on the ${c2} µF capacitor, in µC?`, EL.ans(CA.round(q2, 6), 'µC'), base + R` \(Q_2 = ${c2}\times${tn(Vf)} = ${tn(q2)}\ \mu\text{C}\).`, { type: 'sh-Q2', c1, c2, V0 });
                    if (ask === 2) {
                        const [ev, eu] = eUnit(W0 - Wf), r = res(ev, eu);
                        return mk(R`${intro} How much energy is lost (as heat and radio waves) in the process, in ${eu}?${r.note}`, r.ans,
                            base + R` Before: \(\tfrac12\times${c1}\times${V0}^2 = ${tn(W0)}\ \mu\text{J}\). After: \(\tfrac12\times${c1 + c2}\times${tn(Vf)}^2 = ${tn(CA.round(Wf, 4))}\ \mu\text{J}\). Lost: \(${r.t}${U(eu)}\).`, { type: 'sh-loss', c1, c2, V0, unit: eu });
                    }
                    const pct = 100 * c2 / (c1 + c2), r = res(pct, '%');
                    return mk(R`${intro} What percentage of the original stored energy is lost?${r.note}`, r.ans,
                        base + R` Energy after ÷ before \(= \dfrac{${c1 + c2}\times${tn(Vf)}^2}{${c1}\times${V0}^2} = \dfrac{${c1}}{${c1 + c2}}\), so the fraction lost is \(\dfrac{${c2}}{${c1 + c2}} ${r.eq} ${r.t}\%\) — even though no charge was lost!`, { type: 'sh-pct', c1, c2, V0 });
                },
            },
        ],

        assignment: [
            ['q-cv', 4], ['cap-concepts', 3], ['time-constant', 4], ['energy-basic', 4],
            ['energy-forms', 4], ['combine', 4], ['series-share', 3], ['tau-rule', 3], ['discharge', 3], ['charging', 3], ['graph-read', 3],
            ['time-to-reach', 3], ['parallel-plate', 3], ['network', 3], ['share-charge', 3],
        ],
    });
})();
