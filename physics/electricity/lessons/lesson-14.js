/* Electricity · Lesson 14: EMF, Internal Resistance & Measurement */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, EL = CA.el;
    const { INK, ACCENT } = F.colors;
    const GRID = '#cbd5e0';
    /** Lowered digits instead of tiny Unicode subscripts in SVG text (uses the shared helper when present). */
    const SB = s => (EL.subs ? EL.subs(s) : s);

    // ── Numbers ──────────────────────────────────────────────────────────
    const sf = (x, n = 3) => Number(Number(x).toPrecision(n));
    const nf = x => { const v = CA.round(x, 6); return Math.abs(v) >= 10000 ? v.toLocaleString('en-US', { maximumFractionDigits: 6 }) : String(v); };
    const tn = x => nf(x).replace(/,/g, '{,}');
    const isClean = (x, dp = 3) => Math.abs(x - CA.round(x, dp)) < 1e-9;
    /** Answer: exact if it has ≤ 4 significant figures and ≤ 3 decimals, else 3 s.f. */
    function res(v, unit, rel = 0.01) {
        const r = CA.round(v, 9);
        const clean = Math.abs(r - Number(r.toPrecision(4))) <= 1e-9 * Math.abs(r) && isClean(r);
        if (clean) return { ans: EL.ans(CA.round(r, 3), unit, rel), t: tn(r), eq: '=', note: '' };
        const s = sf(r), st = Math.abs(s) >= 1000 ? tn(s) : s.toPrecision(3);   // keep trailing zeros: 1.90
        return { ans: EL.ans(s, unit, rel, { show: m(st) }), t: st, eq: R`\approx`, note: ' Give your answer to 3 significant figures.' };
    }
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** Small values in milli-units: small(0.05, 'W') → [50, 'mW']. */
    const small = (v, u) => (v < 0.1 ? [v * 1000, 'm' + u] : [v, u]);
    const O = R`\ \Omega`, Vt = R`\ \text{V}`, At = R`\ \text{A}`, Wt = R`\ \text{W}`;

    // ── Figures ──────────────────────────────────────────────────────────
    /** A real cell (dashed box: ideal emf + internal r) driving an external part, with optional meters. */
    function realCell(o = {}) {
        const { load = 'resistor', loadLabel = 'R', eps = 'ε', r = 'r', ammeter = true, voltmeter = true, aLabel = '', vLabel = '' } = o;
        const xl = 30, xr = 262, yt = 40, yb = 140;
        let b = '';
        b += F.line(xl, yb, xl, yt) + F.line(xl, yt, 130, yt) + EL.part(load, 150, yt, 0) + F.line(170, yt, xr, yt);
        if (ammeter) b += F.line(xr, yt, xr, 70) + EL.part('ammeter', xr, 90, 90) + F.line(xr, 110, xr, yb) + (aLabel ? F.text(xr + 15, 94, aLabel, { size: 11, anchor: 'start' }) : '');
        else b += F.line(xr, yt, xr, yb);
        b += F.line(xr, yb, 200, yb) + EL.part('resistor', 180, yb, 0) + F.line(140, yb, 160, yb) + EL.part('cell', 120, yb, 0) + F.line(100, yb, xl, yb);
        b += F.rect(84, 112, 132, 46, { dash: '5 4', width: 1.1 });
        b += F.text(120, 175, eps, { size: 12 }) + F.text(180, 175, r, { size: 12 }) + F.text(150, 192, 'real cell', { size: 10, italic: true });
        b += F.text(150, yt - 16, loadLabel, { size: 12 });
        if (voltmeter) {
            b += F.poly([[70, yb], [70, 90], [130, 90]], { open: true }) + EL.part('voltmeter', 150, 90, 0) + F.poly([[170, 90], [232, 90], [232, yb]], { open: true });
            b += F.dot(70, yb) + F.dot(232, yb) + (vLabel ? F.text(150, 74, vLabel, { size: 11 }) : '');
        }
        return F.svg(300, 198, b, { label: 'cell with internal resistance' });
    }

    /** Terminal voltage against current for a real cell: V = ε − rI. */
    function ivGraph(o) {
        const { eps, r, imax, istep, vmax, vstep, pts = [], w = 290, h = 196, extend = false } = o;
        const x0 = 40, x1 = w - 20, y0 = 24, y1 = h - 36;
        const X = i => x0 + (x1 - x0) * i / imax, Y = v => y1 - (y1 - y0) * v / vmax;
        let b = '';
        const nI = Math.round(imax / istep), nV = Math.round(vmax / vstep);
        for (let k = 0; k <= nI; k++) { const i = k * istep; b += F.line(X(i), y0, X(i), y1, { stroke: GRID, width: 0.7 }) + (nI <= 10 || k % 2 === 0 ? F.text(X(i), y1 + 14, nf(i), { size: 10 }) : ''); }
        for (let k = 0; k <= nV; k++) { const v = k * vstep; b += F.line(x0, Y(v), x1, Y(v), { stroke: GRID, width: 0.7 }) + (nV <= 12 || k % 2 === 0 ? F.text(x0 - 5, Y(v) + 3.5, nf(v), { size: 10, anchor: 'end' }) : ''); }
        b += F.line(x0, y1, x1 + 6, y1) + F.line(x0, y1, x0, y0 - 8);
        const iEnd = extend ? Math.min(imax, eps / r) : Math.min(imax, eps / r);
        b += F.line(X(0), Y(eps), X(iEnd), Y(eps - r * iEnd), { stroke: ACCENT, width: 2.2 });
        pts.forEach(i => { b += F.dot(X(i), Y(eps - r * i), { r: 3.2, fill: INK }); });
        b += F.text(x1 + 6, y1 + 30, 'current I (A)', { size: 11, anchor: 'end' }) + F.text(x0 - 4, 12, 'terminal voltage V (V)', { size: 11, anchor: 'start' });
        return F.svg(w, h, b, { label: 'terminal voltage against current' });
    }

    /** Power in the load against load resistance, peaking at R = r. */
    function powerGraph(eps, r) {
        const x0 = 40, x1 = 270, y0 = 26, y1 = 150, Rmax = 5 * r, Pmax = eps * eps / (4 * r);
        const X = R_ => x0 + (x1 - x0) * R_ / Rmax, Y = P => y1 - (y1 - y0) * P / (Pmax * 1.15);
        let b = F.line(x0, y1, x1 + 6, y1) + F.line(x0, y1, x0, y0 - 8);
        const pts = [];
        for (let i = 0; i <= 100; i++) { const R_ = Rmax * i / 100; pts.push([X(R_), Y(eps * eps * R_ / (R_ + r) ** 2)]); }
        b += F.poly(pts, { open: true, stroke: ACCENT, width: 2.2 });
        b += F.line(X(r), Y(Pmax), X(r), y1, { dash: '4 3', width: 1 }) + F.line(x0, Y(Pmax), X(r), Y(Pmax), { dash: '4 3', width: 1 }) + F.dot(X(r), Y(Pmax), { r: 3.5 });
        b += F.text(X(r), y1 + 14, `R = r = ${r} Ω`, { size: 10 }) + F.text(x0 - 4, Y(Pmax) + 4, `${nf(Pmax)}`, { size: 10, anchor: 'end' });
        b += F.text(X(r) + 8, Y(Pmax) - 6, 'maximum power', { size: 11, anchor: 'start', bold: true });
        for (let k = 1; k <= 5; k++) if (k !== 1) b += F.text(X(k * r), y1 + 14, `${k * r}`, { size: 10 });
        b += F.text(x1 + 6, y1 + 30, 'load resistance R (Ω)', { size: 11, anchor: 'end' }) + F.text(x0 - 4, 12, 'power in load P (W)', { size: 11, anchor: 'start' });
        return F.svg(300, 186, b, { label: 'power against load resistance' });
    }

    /** Wheatstone bridge: labels for R1 (left–top), R2 (top–right), R3 (left–bottom), R4 (bottom–right). */
    function bridge(labels, opt = {}) {
        const A = [40, 104], T = [150, 34], B = [260, 104], D = [150, 174], C = [150, 104];
        let b = '';
        const arm = (P, Q, lab) => {
            const dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
            const M = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2], ang = Math.atan2(-dy, dx) * 180 / Math.PI;
            b += F.line(P[0], P[1], M[0] - 20 * ux, M[1] - 20 * uy) + F.line(M[0] + 20 * ux, M[1] + 20 * uy, Q[0], Q[1]) + EL.part('resistor', M[0], M[1], ang);
            const ox = M[0] - C[0], oy = M[1] - C[1], ol = Math.hypot(ox, oy);
            b += (oy < 0 ? F.text(M[0] + ox / ol * 38, M[1] + oy / ol * 30 + 4, SB(lab), { size: 12 }) : F.text(M[0] + ox / ol * 6, M[1] + 30, SB(lab), { size: 12 }));
        };
        arm(A, T, labels[0]); arm(T, B, labels[1]); arm(A, D, labels[2]); arm(D, B, labels[3]);
        b += F.line(T[0], T[1], 150, 84) + EL.part('galvanometer', 150, 104, 90) + F.line(150, 124, D[0], D[1]);
        b += F.poly([[A[0], A[1]], [A[0], 212], [130, 212]], { open: true }) + EL.part(opt.source || 'battery', 150, 212, 0) + F.poly([[170, 212], [B[0], 212], [B[0], B[1]]], { open: true });
        [A, T, B, D].forEach(p => { b += F.dot(p[0], p[1], { r: 3 }); });
        return F.svg(300, 228, b, { label: 'Wheatstone bridge' });
    }

    /** Potentiometer: driver cell across a 100 cm wire; test cell and galvanometer to a sliding contact. */
    function potFig(o) {
        const { frac, lab = 'l', test = 'cell under test', drv = 'driver cell' } = o;
        const xa = 40, xb = 270, yw = 100, xj = xa + (xb - xa) * frac;
        let b = F.line(xa, yw, xb, yw, { width: 3.2 });
        for (let k = 0; k <= 10; k++) b += F.line(xa + (xb - xa) * k / 10, yw + 3, xa + (xb - xa) * k / 10, yw + (k % 5 ? 7 : 10), { width: 1 });
        b += F.text(xa - 2, yw - 8, 'A', { size: 12, bold: true, anchor: 'end' }) + F.text(xb + 4, yw - 8, 'B', { size: 12, bold: true, anchor: 'start' });
        b += F.poly([[xa, yw], [xa, 40], [135, 40]], { open: true }) + EL.part('cell', 155, 40, 0) + F.poly([[175, 40], [xb, 40], [xb, yw]], { open: true }) + F.text(155, 22, drv, { size: 11 });
        b += F.poly([[xa, yw], [xa, 168], [65, 168]], { open: true }) + EL.part('cell', 85, 168, 0) + F.poly([[105, 168], [xj, 168], [xj, 155]], { open: true }) + F.text(85, 192, test, { size: 11 });
        b += EL.part('galvanometer', xj, 135, 90) + F.line(xj, 115, xj, yw + 4) + F.poly([[xj, yw + 1], [xj - 4, yw + 9], [xj + 4, yw + 9]], { fill: INK, width: 1 });
        b += F.line(xa, yw - 14, xj, yw - 14, { stroke: ACCENT, width: 1.2 }) + F.line(xa, yw - 19, xa, yw - 9, { stroke: ACCENT, width: 1.2 }) + F.line(xj, yw - 19, xj, yw - 9, { stroke: ACCENT, width: 1.2 });
        b += F.text((xa + xj) / 2, yw - 20, lab, { size: 12, fill: ACCENT, bold: true });
        b += F.text(xa + 4, yw + 24, '100 cm wire', { size: 10, anchor: 'start' });
        return F.svg(300, 200, b, { label: 'potentiometer' });
    }

    // ── Conceptual question pool ─────────────────────────────────────────
    const CONCEPTS = [
        { q: 'What does the emf of a battery measure?', a: 'The energy it gives each coulomb of charge that passes through it', w: ['The force it puts on each electron', 'The current it always supplies', 'The total charge stored inside it'] },
        { q: 'A battery is connected to a lamp. Why is the voltage across its terminals less than its emf?', a: 'Some energy per coulomb is used up driving current through its internal resistance', w: ['The lamp sends some voltage back to the battery', 'Emf is always measured in a different unit', 'The electrons slow down in the wires and lose charge'] },
        { q: 'A good voltmeter is connected across a battery with nothing else connected. What does it read?', a: 'The emf (almost exactly), because almost no current flows', w: ['Zero, because no current flows', 'Half the emf', 'The lost volts'] },
        { q: 'What are the "lost volts" of a cell?', a: 'The voltage Ir used inside the cell by its internal resistance', w: ['The voltage lost in the connecting wires', 'The voltage the cell loses as it ages, even when unused', 'The difference between the emf and zero'] },
        { q: 'What should the resistance of an ideal ammeter be?', a: 'Zero (very low), so it does not reduce the current it measures', w: ['Very high, so no current flows through it', 'Equal to the resistance in the circuit', 'Exactly 1 Ω'] },
        { q: 'What should the resistance of an ideal voltmeter be?', a: 'Infinite (very high), so it draws almost no current', w: ['Zero, so voltage passes through it easily', 'Equal to the resistor it is across', 'Exactly 1 Ω'] },
        { q: 'Why is it dangerous to short-circuit a car battery with a wrench?', a: 'Its internal resistance is tiny, so a huge current flows and the wrench can melt or spark', w: ['Its emf jumps to thousands of volts', 'Its internal resistance becomes very large', 'The battery stores the charge and explodes later'] },
        { q: 'A car\'s headlights dim while the starter motor is running. Why?', a: 'The motor draws a large current, so the lost volts Ir are large and the terminal voltage falls', w: ['The battery\'s emf drops to zero', 'The headlights\' resistance suddenly rises', 'The motor sends current backwards through the headlights'] },
        { q: 'For which load resistance R does a cell of internal resistance r deliver the most power to the load?', a: 'R = r', w: ['R = 0', 'As large as possible', 'R = 2r'] },
        { q: 'When a cell delivers maximum power to its load, what is the efficiency?', a: '50%: as much power is wasted inside the cell as is delivered', w: ['100%', '25%', 'It depends on the emf'] },
        { q: 'A potentiometer is balanced (the galvanometer reads zero). What current flows through the cell being tested?', a: 'None, so its full emf is measured', w: ['The largest possible current', 'The same current as the driver cell', 'Half the driver cell\'s current'] },
        { q: 'A Wheatstone bridge is balanced. What does that mean?', a: 'No current flows through the galvanometer, because both ends are at the same potential', w: ['All four resistors are equal', 'The battery supplies no current', 'The galvanometer shows its largest reading'] },
        { q: 'As a battery gets old, its internal resistance usually…', a: 'rises, so its terminal voltage drops more under load', w: ['falls to zero', 'stays exactly the same', 'turns negative'] },
        { q: 'Two identical cells are connected in parallel. Compared with one cell, the pair has…', a: 'the same emf and half the internal resistance', w: ['double the emf and double the internal resistance', 'double the emf and the same internal resistance', 'half the emf and half the internal resistance'] },
        { q: 'Two identical cells are connected in series (+ to −). Compared with one cell, the pair has…', a: 'double the emf and double the internal resistance', w: ['the same emf and half the internal resistance', 'double the emf and the same internal resistance', 'the same emf and double the internal resistance'] },
        { q: 'On a graph of terminal voltage V against current I for a real cell, what does the intercept on the V axis give?', a: 'The emf ε', w: ['The internal resistance r', 'The short-circuit current', 'The external resistance'] },
        { q: 'On a graph of terminal voltage V against current I for a real cell, what does the gradient give?', a: 'Minus the internal resistance, −r', w: ['The emf', 'The external resistance R', 'The power'] },
        { q: 'A voltmeter whose resistance is similar to the resistor it measures will…', a: 'read too low, because it takes current and lowers the resistance of that part of the circuit', w: ['read exactly right', 'read too high', 'read the emf of the supply'] },
    ];
    const BATTS = [
        { name: 'AA cell', e: [1.5], r: [0.1, 0.2, 0.25, 0.3, 0.5] },
        { name: 'rechargeable AA cell', e: [1.2], r: [0.02, 0.05, 0.1] },
        { name: '9 V battery', e: [9], r: [1, 1.5, 2, 3] },
        { name: 'car battery', e: [12], r: [0.01, 0.02, 0.025, 0.04, 0.05] },
        { name: 'phone battery', e: [3.7], r: [0.05, 0.1, 0.2] },
        { name: 'lantern battery', e: [6], r: [0.5, 1, 1.5] },
        { name: 'lab power pack', e: [4.5, 6, 12], r: [0.5, 1, 2] },
    ];

    CA.register({
        id: 14,

        tutorial: [
            {
                h: 'EMF: the energy a source gives each coulomb',
                html: R`
                <p>In lesson 3 we called a battery's voltage "energy per coulomb". Now we need to be more careful, because there are
                   two different voltages to think about. The <strong>electromotive force</strong>, or <strong>emf</strong>
                   (symbol \(\varepsilon\)), is the energy the source gives each coulomb that passes through it:</p>
                <div class="ca-formula">\[ \varepsilon = \frac{E}{Q} \qquad (1\ \text{V} = 1\ \text{J/C}) \]</div>
                <p>Despite its name, emf is <em>not a force</em> — it is measured in volts. A 1.5 V AA cell gives 1.5 J to every coulomb
                   pushed round the circuit by its chemical reactions.</p>
                <p>But every real source has some <strong>internal resistance</strong> \(r\): the chemicals and electrolyte inside a
                   battery, or the coils of a generator, resist the current too. So we model a real cell as an
                   <strong>ideal emf in series with a small resistor \(r\)</strong>, both hidden inside the battery's case:</p>
                ${F.row(realCell({ eps: 'ε', r: 'r', loadLabel: 'external R', ammeter: false, voltmeter: true, vLabel: 'terminal voltage V' }))}
                <div class="ca-key"><strong>Key idea.</strong> You can never get at the "ideal cell" alone — the terminals are outside
                   the dashed box. The <strong>terminal voltage</strong> \(V\) you measure includes the effect of \(r\).</div>
                <p><strong>Water analogy.</strong> A pump (emf) lifts water, but the pipe inside the pump itself is narrow, so some of
                   the lift is used up just pushing water through the pump. The harder you make it work (more flow), the more is wasted.</p>`,
            },
            {
                h: 'ε = I(R + r) and the "lost volts"',
                html: R`
                <p>Apply the loop rule (lesson 8) to the circuit above. The emf supplies \(\varepsilon\) joules per coulomb; the
                   charge spends \(IR\) in the external resistor and \(Ir\) inside the cell:</p>
                <div class="ca-formula">\[ \varepsilon = IR + Ir = I(R + r) \qquad\Longrightarrow\qquad I = \frac{\varepsilon}{R + r} \]</div>
                <p>The terminal voltage is what is left for the outside circuit:</p>
                <div class="ca-formula">\[ V = IR = \varepsilon - Ir \]</div>
                <p>The amount \(Ir\) is called the <strong>lost volts</strong> — energy per coulomb turned into heat inside the cell
                   (which is why batteries get warm when they work hard).</p>
                <p><strong>Example.</strong> \(\varepsilon = 6.0\) V, \(r = 0.5\ \Omega\), \(R = 5.5\ \Omega\). Then \(I = \frac{6.0}{5.5+0.5} = 1.0\) A,
                   the lost volts are \(1.0\times0.5 = 0.5\) V and the terminal voltage is \(6.0 - 0.5 = 5.5\) V.</p>
                <table>
                    <tr><th>Situation</th><th>Current</th><th>Terminal voltage</th></tr>
                    <tr><td>Open circuit (nothing connected)</td><td>\(I = 0\)</td><td>\(V = \varepsilon\)</td></tr>
                    <tr><td>Large \(R\) (light load)</td><td>small</td><td>close to \(\varepsilon\)</td></tr>
                    <tr><td>Small \(R\) (heavy load)</td><td>large</td><td>well below \(\varepsilon\)</td></tr>
                    <tr><td>Short circuit (\(R = 0\))</td><td>\(I = \varepsilon/r\), the maximum</td><td>\(V = 0\)</td></tr>
                </table>
                <div class="ca-warn"><strong>Short circuits.</strong> A car battery has \(r\approx0.02\ \Omega\), so a short circuit could
                   draw \(12/0.02 = 600\) A — enough to melt a wrench. An AA cell (\(r\approx0.3\ \Omega\)) gives only about 5 A, which is
                   why it is safe to handle. Small \(r\) is good for starting engines but makes short circuits dangerous.</div>
                <div class="ca-tip">This is why a car's headlights dim when the starter motor turns: the motor draws over 100 A,
                   so \(Ir\) becomes several volts and the terminal voltage sags.</div>`,
            },
            {
                h: 'Measuring ε and r: the V–I graph',
                html: R`
                <p>Connect a cell to a variable resistor with an ammeter in series and a voltmeter across the terminals. Change the
                   resistance, and record \(V\) and \(I\) each time. Rearranging \(V = \varepsilon - rI\) gives a straight line:</p>
                <div class="ca-formula">\[ V = -r\,I + \varepsilon \qquad (\text{compare } y = mx + c) \]</div>
                ${F.row(ivGraph({ eps: 6, r: 1.5, imax: 4, istep: 0.5, vmax: 7, vstep: 1, pts: [0.5, 1, 1.5, 2, 2.5, 3, 3.5] }))}
                <ul>
                    <li>The <strong>intercept</strong> on the V axis (where \(I = 0\)) is the <strong>emf</strong>: here 6.0 V.</li>
                    <li>The <strong>gradient</strong> is \(-r\): the line falls from 6.0 V to 0 V over 4.0 A, gradient \(-1.5\), so \(r = 1.5\ \Omega\).</li>
                    <li>The intercept on the I axis is the <strong>short-circuit current</strong> \(\varepsilon/r = 4.0\) A.</li>
                </ul>
                <p><strong>From just two readings.</strong> If \(V_1\) at \(I_1\) and \(V_2\) at \(I_2\), then subtracting the two equations
                   \(V_1 = \varepsilon - rI_1\) and \(V_2 = \varepsilon - rI_2\) gets rid of \(\varepsilon\):</p>
                <div class="ca-formula">\[ r = \frac{V_1 - V_2}{I_2 - I_1}, \qquad \varepsilon = V_1 + rI_1 \]</div>
                <div class="ca-tip">The more current, the lower the terminal voltage — the line always slopes <em>down</em>. A
                   steeper line means a bigger internal resistance.</div>`,
            },
            {
                h: 'Cells in series and in parallel',
                html: R`
                <table>
                    <tr><th>\(n\) identical cells (each \(\varepsilon\), \(r\))</th><th>Total emf</th><th>Total internal resistance</th><th>Why use it</th></tr>
                    <tr><td>in series</td><td>\(n\varepsilon\)</td><td>\(nr\)</td><td>higher voltage (a 9 V battery is six 1.5 V cells)</td></tr>
                    <tr><td>in parallel</td><td>\(\varepsilon\)</td><td>\(r/n\)</td><td>more current, lasts longer, smaller lost volts</td></tr>
                </table>
                <p>In series, emfs add (if all point the same way) and so do the internal resistances, like any series resistors.
                   In parallel, identical cells share the current: the emf stays the same but the internal resistances combine like
                   parallel resistors.</p>
                <div class="ca-warn">A cell put in <strong>backwards</strong> in a series string <em>subtracts</em> its emf but still
                   <em>adds</em> its internal resistance. Four cells with one reversed give \(2\varepsilon\), not \(3\varepsilon\), with resistance \(4r\).</div>
                <p><strong>Example.</strong> Four 1.5 V cells, each \(r = 0.25\ \Omega\), in series with a 5 Ω lamp: \(\varepsilon = 6.0\) V,
                   \(r = 1.0\ \Omega\), so \(I = \frac{6.0}{5+1} = 1.0\) A.</p>`,
            },
            {
                h: 'Maximum power transfer',
                html: R`
                <p>How much power reaches the load? \(P = I^2R = \dfrac{\varepsilon^2R}{(R + r)^2}\). If \(R\) is tiny, the current is big
                   but almost no voltage is left across the load. If \(R\) is huge, the voltage is nearly \(\varepsilon\) but hardly any current
                   flows. In between there is a best value:</p>
                ${F.row(powerGraph(12, 2))}
                <div class="ca-formula">\[ \text{Maximum power when } R = r, \qquad P_{\max} = \frac{\varepsilon^2}{4r} \]</div>
                <p>Above: \(\varepsilon = 12\) V, \(r = 2\ \Omega\). With \(R = 2\ \Omega\), \(I = 3\) A and \(P = 3^2\times2 = 18\) W \(= \frac{144}{8}\).</p>
                <p><strong>Efficiency</strong> is the fraction of the total power that reaches the load:</p>
                <div class="ca-formula">\[ \eta = \frac{I^2R}{I^2(R + r)} = \frac{R}{R + r} \]</div>
                <div class="ca-key"><strong>Key idea.</strong> At maximum power, \(R = r\), so the efficiency is only
                   <strong>50%</strong> — half the power heats the source. Audio amplifiers and radio antennas are "matched" for maximum
                   power, but power stations deliberately are not: they want high efficiency, so the load resistance is far bigger than
                   the source's.</div>
                <div class="ca-tip">Every power below the maximum can be reached with <em>two</em> different loads, one smaller and one
                   larger than \(r\) — and the two resistances always multiply to \(r^2\).</div>`,
            },
            {
                h: 'Real meters and the loading effect',
                html: R`
                <p>Meters are part of the circuit, so they change it a little:</p>
                <ul>
                    <li>An <strong>ammeter</strong> goes <em>in series</em>, so all the current passes through it. To change the current as
                        little as possible it must have a <strong>very low resistance</strong> (ideal: 0 Ω).</li>
                    <li>A <strong>voltmeter</strong> goes <em>in parallel</em>. To steal as little current as possible it must have a
                        <strong>very high resistance</strong> (ideal: infinite). Digital meters are about 10 MΩ.</li>
                </ul>
                ${F.row(EL.loop({ top: [{ t: 'resistor', label: '100 kΩ' }, { t: 'resistor', label: '100 kΩ', across: 'V (1 MΩ)' }], bottom: [{ t: 'battery', label: '12 V' }] }, { w: 220 }))}
                <p><strong>The loading effect.</strong> Two 100 kΩ resistors share 12 V, so each should have 6.0 V. Connect a voltmeter
                   of resistance 1 MΩ across one of them: that resistor and the meter in parallel make
                   \(\frac{100\times1000}{100+1000} = 90.9\ \text{k}\Omega\). Now the voltmeter reads
                   \(12\times\frac{90.9}{100+90.9} = 5.71\ \text{V}\), not 6.0 V — about 5% low.</p>
                <div class="ca-warn">A voltmeter is only "good" if its resistance is much larger than the resistance it is across. In
                   high-resistance circuits even a decent meter can read noticeably low.</div>
                <p>A <strong>galvanometer</strong> (symbol G) is a very sensitive current meter with its zero in the middle of the
                   scale, so it shows tiny currents either way. It is used to find a <em>null</em> (zero-current) point, as in the next two
                   methods — and a null reading needs no correction for meter resistance at all.</p>`,
            },
            {
                h: 'The potentiometer: comparing emfs with a wire',
                html: R`
                <p>A long uniform wire carries a steady current from a <strong>driver cell</strong>, so the voltage along it rises
                   evenly: the potential difference between A and any point is proportional to the length. A test cell, connected
                   with + facing the same end as the driver's +, opposes the wire's voltage. Slide the contact (the "jockey") until the
                   galvanometer reads zero: the <strong>balance point</strong>.</p>
                ${F.row(potFig({ frac: 0.62, lab: 'balance length l' }))}
                <div class="ca-formula">\[ \varepsilon \propto l \qquad\Longrightarrow\qquad \frac{\varepsilon_1}{\varepsilon_2} = \frac{l_1}{l_2} \]</div>
                <p>If the wire has a <strong>potential gradient</strong> \(k\) volts per cm, then \(\varepsilon = k\,l\). For example, 2.0 V across
                   a 100 cm wire gives \(k = 0.020\) V/cm, so a cell balancing at 74.0 cm has emf \(0.020\times74.0 = 1.48\) V.</p>
                <div class="ca-key"><strong>Why bother?</strong> At balance <strong>no current flows through the test cell</strong>, so there
                   are no lost volts: the potentiometer measures the true emf, which an ordinary voltmeter cannot quite do.</div>
                <p>To compare cells, balance a known standard cell (say 1.018 V at 50.9 cm), then the unknown (at 74.0 cm):
                   \(\varepsilon = 1.018\times\frac{74.0}{50.9} = 1.48\) V.</p>`,
            },
            {
                h: 'The Wheatstone bridge',
                html: R`
                <p>Four resistors in a diamond, with a galvanometer across the middle. Each side is a voltage divider (lesson 8). When
                   the two dividers split the voltage in the <em>same ratio</em>, the top and bottom points are at the same potential,
                   so no current flows through G — the bridge is <strong>balanced</strong>.</p>
                ${F.row(bridge(['R₁', 'R₂', 'R₃', 'R₄']))}
                <div class="ca-formula">\[ \text{Balanced when}\quad \frac{R_1}{R_2} = \frac{R_3}{R_4} \]</div>
                <p><strong>Example.</strong> \(R_1 = 100\ \Omega\), \(R_2 = 150\ \Omega\), \(R_3 = 40\ \Omega\), and \(R_4\) is unknown. At balance
                   \(\frac{100}{150} = \frac{40}{R_4}\), so \(R_4 = 60\ \Omega\).</p>
                <p>A <strong>metre bridge</strong> replaces \(R_3\) and \(R_4\) with a 100 cm wire: if the balance point is \(l\) cm from the
                   end next to the unknown \(X\), with a known \(R\) on the other side, then \(\frac{X}{R} = \frac{l}{100 - l}\).</p>
                <div class="ca-tip">Bridges detect <em>tiny changes</em> in resistance: strain gauges in bathroom scales and bridges, and
                   thermistor thermometers, are wired into Wheatstone bridges so that a small change unbalances G.</div>
                <div class="ca-warn">Match the ratio to the picture: compare the two resistors on the <em>same side of the galvanometer</em>
                   going round (top-left to top-right equals bottom-left to bottom-right) — not across the diagonal.</div>`,
            },
        ],

        summary: [
            { topic: 'EMF and r', points: [
                R`Emf \(\varepsilon\) = energy per coulomb from the source (volts).`,
                R`Real cell = ideal emf + internal resistance \(r\) in series.`,
                R`\(\varepsilon = I(R + r)\); \(V = \varepsilon - Ir\); lost volts \(= Ir\).`,
            ] },
            { topic: 'Measuring', points: [
                R`V–I line: intercept \(\varepsilon\), gradient \(-r\); short circuit \(I = \varepsilon/r\).`,
                R`Two readings: \(r = \frac{V_1 - V_2}{I_2 - I_1}\).`,
                'Ammeter: very low R, in series. Voltmeter: very high R, in parallel (loading effect).',
            ] },
            { topic: 'Combining & power', points: [
                R`Series cells: \(n\varepsilon\), \(nr\). Parallel: \(\varepsilon\), \(r/n\).`,
                R`Max power at \(R = r\): \(P_{\max} = \varepsilon^2/4r\), efficiency 50%.`,
                R`Efficiency \(= R/(R + r)\).`,
            ] },
            { topic: 'Null methods', points: [
                R`Potentiometer: \(\varepsilon_1/\varepsilon_2 = l_1/l_2\); no current from the test cell.`,
                R`Wheatstone bridge balanced: \(R_1/R_2 = R_3/R_4\), no current in G.`,
            ] },
        ],

        examples: [
            {
                title: 'Current, terminal voltage and lost volts',
                q: R`A battery of emf 6.0 V and internal resistance 0.50 Ω is connected to a 5.5 Ω resistor. Find the current, the lost volts and the terminal voltage.`,
                fig: realCell({ loadLabel: '5.5 Ω', eps: 'ε = 6.0 V', r: 'r = 0.50 Ω' }),
                steps: [
                    R`Total resistance \(R + r = 5.5 + 0.50 = 6.0\ \Omega\), so \(I = \dfrac{6.0}{6.0} = 1.0\ \text{A}\).`,
                    R`Lost volts \(= Ir = 1.0\times0.50 = 0.50\ \text{V}\).`,
                    R`Terminal voltage \(V = \varepsilon - Ir = 6.0 - 0.50 = 5.5\ \text{V}\). (Check: \(IR = 1.0\times5.5 = 5.5\) V. ✓)`,
                ],
                answer: R`1.0 A; 0.50 V; 5.5 V`,
            },
            {
                title: 'Emf and r from two readings',
                q: R`When a cell supplies 0.20 A its terminal voltage is 1.40 V. When it supplies 0.80 A, the terminal voltage is 1.10 V. Find the internal resistance and the emf.`,
                steps: [
                    R`\(1.40 = \varepsilon - 0.20r\) and \(1.10 = \varepsilon - 0.80r\).`,
                    R`Subtract: \(0.30 = 0.60r\), so \(r = 0.50\ \Omega\).`,
                    R`Then \(\varepsilon = 1.40 + 0.20\times0.50 = 1.50\ \text{V}\).`,
                ],
                answer: R`\(r = 0.50\ \Omega\), \(\varepsilon = 1.50\ \text{V}\)`,
            },
            {
                title: 'Reading a V–I graph',
                q: R`The graph shows terminal voltage against current for a battery. Find its emf, its internal resistance, and the current if its terminals were short-circuited.`,
                fig: ivGraph({ eps: 9, r: 2, imax: 3, istep: 0.5, vmax: 10, vstep: 1, pts: [0.5, 1, 1.5, 2, 2.5, 3] }),
                steps: [
                    R`At \(I = 0\) the line meets the V axis at 9.0 V: \(\varepsilon = 9.0\ \text{V}\).`,
                    R`At \(I = 3.0\) A the voltage is 3.0 V. Gradient \(= \dfrac{3.0 - 9.0}{3.0 - 0} = -2.0\ \text{V/A}\), so \(r = 2.0\ \Omega\).`,
                    R`Short circuit: \(I = \dfrac{\varepsilon}{r} = \dfrac{9.0}{2.0} = 4.5\ \text{A}\) (extend the line to \(V = 0\)).`,
                ],
                answer: R`9.0 V; 2.0 Ω; 4.5 A`,
            },
            {
                title: 'Maximum power transfer',
                q: R`A source has emf 12 V and internal resistance 2.0 Ω. What load resistance takes the most power, what is that power, and what is the efficiency? Compare with a 6.0 Ω load.`,
                steps: [
                    R`Maximum power when \(R = r = 2.0\ \Omega\): \(P_{\max} = \dfrac{\varepsilon^2}{4r} = \dfrac{144}{8.0} = 18\ \text{W}\).`,
                    R`Efficiency \(= \dfrac{R}{R + r} = \dfrac{2.0}{4.0} = 50\%\).`,
                    R`With 6.0 Ω: \(I = \dfrac{12}{8.0} = 1.5\) A, \(P = 1.5^2\times6.0 = 13.5\) W — less power, but efficiency \(\frac{6.0}{8.0} = 75\%\).`,
                ],
                answer: R`2.0 Ω; 18 W at 50%`,
            },
            {
                title: 'The loading effect of a voltmeter',
                q: R`Two 200 kΩ resistors are in series across a 9.0 V battery (no internal resistance). A voltmeter of resistance 1.0 MΩ is connected across one resistor. What does it read? What should it read?`,
                fig: EL.loop({ top: [{ t: 'resistor', label: '200 kΩ' }, { t: 'resistor', label: '200 kΩ', across: 'V (1.0 MΩ)' }], bottom: [{ t: 'battery', label: '9.0 V' }] }, { w: 220 }),
                steps: [
                    R`Without the meter the two equal resistors share 9.0 V equally: 4.5 V each.`,
                    R`With it: \(200\ \text{k}\Omega\parallel1000\ \text{k}\Omega = \dfrac{200\times1000}{1200} = 166.7\ \text{k}\Omega\).`,
                    R`Divider: \(V = 9.0\times\dfrac{166.7}{200 + 166.7} = 4.09\ \text{V}\) — about 9% too low.`,
                ],
                answer: R`reads about 4.09 V instead of 4.5 V`,
            },
            {
                title: 'Wheatstone bridge and potentiometer',
                q: R`(a) The bridge is balanced with \(R_1 = 100\ \Omega\), \(R_2 = 150\ \Omega\) and \(R_3 = 40\ \Omega\). Find \(R_4\). (b) On a potentiometer, a 1.02 V standard cell balances at 51.0 cm and another cell balances at 74.0 cm. Find the second emf.`,
                fig: bridge(['R₁ = 100 Ω', 'R₂ = 150 Ω', 'R₃ = 40 Ω', 'R₄ = ?']),
                steps: [
                    R`(a) Balanced: \(\dfrac{R_1}{R_2} = \dfrac{R_3}{R_4}\Rightarrow\dfrac{100}{150} = \dfrac{40}{R_4}\), so \(R_4 = \dfrac{40\times150}{100} = 60\ \Omega\).`,
                    R`(b) Emf is proportional to balance length: \(\varepsilon = 1.02\times\dfrac{74.0}{51.0} = 1.48\ \text{V}\).`,
                ],
                answer: R`(a) 60 Ω (b) 1.48 V`,
            },
        ],

        practice: [
            {
                id: 'emf-concepts', name: 'EMF, internal resistance and meters', level: 1,
                gen(rng) {
                    const c = rng.pick(CONCEPTS);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `${c.a}.`, { type: 'concept', a: c.a });
                },
            },
            {
                id: 'lost-volts', name: 'Terminal voltage and lost volts', level: 1,
                gen(rng) {
                    let e, r, I; do { e = rng.pick([1.5, 3, 4.5, 6, 9, 12, 24]); r = rng.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1, 1.5, 2]); I = rng.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4]); } while (I * r > 0.6 * e || I * r < 0.05);
                    const lost = CA.round(I * r, 6), V = CA.round(e - lost, 6);
                    const mode = rng.int(0, 3);
                    if (mode === 0) return mk(R`A battery of emf ${e} V and internal resistance ${r} Ω supplies a current of ${I} A. What is its terminal voltage?`,
                        EL.ans(V, 'V'), R`\(V = \varepsilon - Ir = ${e} - ${I}\times${r} = ${e} - ${tn(lost)} = ${tn(V)}\ \text{V}\).`, { type: 'V', e, r, I });
                    if (mode === 1) return mk(R`A battery has emf ${e} V. While it supplies ${I} A, its terminal voltage is ${nf(V)} V. How many volts are "lost" inside it?`,
                        EL.ans(lost, 'V'), R`Lost volts \(= \varepsilon - V = ${e} - ${tn(V)} = ${tn(lost)}\ \text{V}\).`, { type: 'lost', e, V });
                    if (mode === 2) return mk(R`A battery has emf ${e} V. While it supplies ${I} A, its terminal voltage is ${nf(V)} V. What is its internal resistance?`,
                        EL.ans(r, 'Ω'), R`Lost volts \(= ${e} - ${tn(V)} = ${tn(lost)}\) V, and \(r = \dfrac{${tn(lost)}}{${I}} = ${r}\ \Omega\).`, { type: 'r', e, V, I });
                    return mk(R`A battery with internal resistance ${r} Ω has a terminal voltage of ${nf(V)} V while supplying ${I} A. What is its emf?`,
                        EL.ans(e, 'V'), R`\(\varepsilon = V + Ir = ${tn(V)} + ${I}\times${r} = ${e}\ \text{V}\).`, { type: 'e', V, I, r });
                },
            },
            {
                id: 'emf-current', name: 'Current: I = ε/(R + r)', level: 1,
                gen(rng) {
                    let e, r, Rl, I; do { e = rng.pick([1.5, 3, 4.5, 6, 9, 12]); r = rng.pick([0.1, 0.2, 0.25, 0.5, 1, 1.5, 2]); Rl = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 5.5, 6, 8, 10, 11.5, 12, 15, 20]); I = e / (Rl + r); } while (!isClean(I, 3) || r >= Rl);
                    I = CA.round(I, 6);
                    const what = rng.pick(['a lamp', 'a resistor', 'a small heater', 'a motor coil', 'a buzzer']);
                    if (rng.bool(0.65)) return mk(R`A battery of emf ${e} V and internal resistance ${r} Ω is connected to ${what} of resistance ${Rl} Ω. What current flows?`,
                        EL.ans(I, 'A'), R`\(I = \dfrac{\varepsilon}{R + r} = \dfrac{${e}}{${Rl} + ${r}} = \dfrac{${e}}{${tn(Rl + r)}} = ${tn(I)}\ \text{A}\).`, { type: 'I', e, r, R: Rl });
                    return mk(R`A battery of emf ${e} V and internal resistance ${r} Ω must drive a current of ${nf(I)} A through ${what}. What resistance must it have?`,
                        EL.ans(Rl, 'Ω'), R`\(R + r = \dfrac{\varepsilon}{I} = \dfrac{${e}}{${tn(I)}} = ${tn(Rl + r)}\ \Omega\), so \(R = ${tn(Rl + r)} - ${r} = ${Rl}\ \Omega\).`, { type: 'R', e, r, I });
                },
            },
            {
                id: 'short-circuit', name: 'Short-circuit current ε/r', level: 1,
                gen(rng) {
                    const B = rng.pick(BATTS), e = rng.pick(B.e), r = rng.pick(B.r), Isc = CA.round(e / r, 6);
                    if (!isClean(Isc, 2)) return this.gen(rng);
                    if (rng.bool(0.6)) return mk(R`A ${B.name} has emf ${e} V and internal resistance ${r} Ω. What current would flow if its terminals were joined by a thick wire of (almost) zero resistance?`,
                        EL.ans(Isc, 'A'), R`Short circuit: \(R = 0\), so \(I = \dfrac{\varepsilon}{r} = \dfrac{${e}}{${r}} = ${tn(Isc)}\ \text{A}\).`, { type: 'Isc', e, r });
                    return mk(R`A ${B.name} of emf ${e} V can drive a maximum (short-circuit) current of ${nf(Isc)} A. What is its internal resistance?`,
                        EL.ans(r, 'Ω'), R`\(r = \dfrac{\varepsilon}{I_{\text{sc}}} = \dfrac{${e}}{${tn(Isc)}} = ${r}\ \Omega\).`, { type: 'r', e, Isc });
                },
            },
            {
                id: 'terminal-v', name: 'Meter readings and power in a real-cell circuit', level: 2,
                gen(rng) {
                    let e, r, Rl, I; do { e = rng.pick([3, 4.5, 6, 9, 12, 24]); r = rng.pick([0.2, 0.5, 1, 1.5, 2, 3]); Rl = rng.pick([1, 2, 2.5, 3, 4, 5, 6, 7, 8, 10, 11, 12, 14, 15, 20, 22]); I = e / (Rl + r); } while (!isClean(I, 2) || Rl < r);
                    I = CA.round(I, 6);
                    const load = rng.pick(['resistor', 'bulb']);
                    const fig = realCell({ load, loadLabel: `${Rl} Ω`, eps: `ε = ${e} V`, r: `r = ${r} Ω` });
                    const mode = rng.int(0, 4);
                    const base = R`\(I = \dfrac{${e}}{${Rl} + ${r}} = ${tn(I)}\ \text{A}\).`;
                    if (mode === 0) return mk(R`What does the voltmeter read in the circuit shown?`, EL.ans(CA.round(I * Rl, 6), 'V'), base + R` The voltmeter reads the terminal voltage \(IR = ${tn(I)}\times${Rl} = ${tn(I * Rl)}\ \text{V}\).`, { type: 'V', e, r, R: Rl }, fig);
                    if (mode === 1) return mk(R`What does the ammeter read in the circuit shown?`, EL.ans(I, 'A'), base, { type: 'I', e, r, R: Rl }, fig);
                    if (mode === 2) { const [pv, pu] = small(I * I * Rl, 'W'), p = res(pv, pu); return mk(R`What power is delivered to the ${Rl} Ω ${load === 'bulb' ? 'lamp' : 'resistor'} in the circuit shown, in ${pu}?${p.note}`, p.ans, base + R` \(P = I^2R = ${tn(I)}^2\times${Rl} ${p.eq} ${p.t}\ \text{${pu}}\).`, { type: 'P', e, r, R: Rl, unit: pu }, fig); }
                    if (mode === 3) { const [pv, pu] = small(I * I * r, 'W'), p = res(pv, pu); return mk(R`How much power is wasted as heat inside the battery in the circuit shown, in ${pu}?${p.note}`, p.ans, base + R` \(P = I^2r = ${tn(I)}^2\times${r} ${p.eq} ${p.t}\ \text{${pu}}\).`, { type: 'Pr', e, r, R: Rl, unit: pu }, fig); }
                    const p = res(100 * Rl / (Rl + r), '%');
                    return mk(R`What is the efficiency of the battery in the circuit shown (the percentage of its power that reaches the ${load === 'bulb' ? 'lamp' : 'resistor'})?${p.note}`, p.ans, R`\(\eta = \dfrac{R}{R + r} = \dfrac{${Rl}}{${tn(Rl + r)}} ${p.eq} ${p.t}\%\) (the same current flows through both).`, { type: 'eff', e, r, R: Rl }, fig);
                },
            },
            {
                id: 'find-r', name: 'Finding internal resistance from a voltmeter', level: 2,
                gen(rng) {
                    let r, Rl, I; do { r = rng.pick([0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]); Rl = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24]); I = rng.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 1, 1.2, 1.5, 2]); } while (I * (Rl + r) > 25 || I * r < 0.1 || !isClean(I * (Rl + r), 2));
                    const e = CA.round(I * (Rl + r), 6), V = CA.round(I * Rl, 6);
                    const B = rng.pick(['battery', 'cell', 'power pack', 'solar panel']);
                    const intro = R`A high-resistance voltmeter connected across a ${B} on its own reads ${nf(e)} V. When a ${Rl} Ω resistor is connected across the ${B}, the voltmeter reading drops to ${nf(V)} V.`;
                    const mode = rng.int(0, 2);
                    if (mode === 0) return mk(R`${intro} What is the internal resistance of the ${B}?`, EL.ans(r, 'Ω'),
                        R`On its own, the meter reads the emf: \(\varepsilon = ${tn(e)}\) V. With the resistor, \(I = \dfrac{V}{R} = \dfrac{${tn(V)}}{${Rl}} = ${tn(I)}\) A. Lost volts \(= ${tn(e)} - ${tn(V)} = ${tn(e - V)}\) V, so \(r = \dfrac{${tn(e - V)}}{${tn(I)}} = ${r}\ \Omega\).`, { type: 'r', e, V, R: Rl });
                    if (mode === 1) return mk(R`${intro} What current flows through the resistor?`, EL.ans(I, 'A'),
                        R`\(I = \dfrac{V}{R} = \dfrac{${tn(V)}}{${Rl}} = ${tn(I)}\ \text{A}\).`, { type: 'I', V, R: Rl });
                    return mk(R`${intro} What current would flow if the ${B} were short-circuited?${res(e / r, 'A').note}`, res(e / r, 'A').ans,
                        R`\(I = ${tn(I)}\) A and lost volts \(${tn(e - V)}\) V give \(r = ${r}\ \Omega\). Short circuit: \(\dfrac{\varepsilon}{r} = \dfrac{${tn(e)}}{${r}} ${res(e / r, 'A').eq} ${res(e / r, 'A').t}\ \text{A}\).`, { type: 'Isc', e, V, R: Rl });
                },
            },
            {
                id: 'two-readings', name: 'Emf and r from two readings', level: 2,
                gen(rng) {
                    let e, r, I1, I2; do { e = rng.pick([1.5, 1.6, 3, 4.5, 6, 9, 12]); r = rng.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]); I1 = rng.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 1]); I2 = I1 + rng.pick([0.2, 0.3, 0.4, 0.5, 0.6, 1, 1.5, 2]); } while (r * I2 > 0.7 * e || r * (I2 - I1) < 0.05);
                    const V1 = CA.round(e - r * I1, 6), V2 = CA.round(e - r * I2, 6);
                    const askR = rng.bool();
                    const ctx = rng.pick(['A student connects a battery to a variable resistor and records', 'A lab group tests a cell and finds', 'An engineer testing a battery pack measures', 'A data logger connected to a battery records']);
                    return mk(R`${ctx}: terminal voltage ${nf(V1)} V when the current is ${I1} A, and ${nf(V2)} V when the current is ${nf(I2)} A. What is the ${askR ? 'internal resistance' : 'emf'}?`,
                        askR ? EL.ans(r, 'Ω') : EL.ans(e, 'V'),
                        R`\(r = \dfrac{V_1 - V_2}{I_2 - I_1} = \dfrac{${tn(V1)} - ${tn(V2)}}{${tn(I2)} - ${I1}} = \dfrac{${tn(V1 - V2)}}{${tn(I2 - I1)}} = ${r}\ \Omega\).${askR ? '' : R` Then \(\varepsilon = V_1 + rI_1 = ${tn(V1)} + ${r}\times${I1} = ${e}\ \text{V}\).`}`, { type: askR ? 'r' : 'e', V1, I1, V2, I2 });
                },
            },
            {
                id: 'iv-graph', name: 'Reading the V–I graph of a cell', level: 2,
                gen(rng) {
                    const [e, vmax, vstep] = rng.pick([[1.5, 1.6, 0.2], [3, 3.5, 0.5], [4.5, 5, 0.5], [6, 7, 1], [9, 10, 1], [12, 14, 2], [6, 6, 0.5], [9, 9, 1]]);
                    const [imax, istep] = rng.pick([[0.5, 0.1], [1, 0.1], [1, 0.2], [2, 0.25], [2, 0.5], [3, 0.5], [4, 0.5], [5, 1]]);
                    const ends = []; for (let v = 0; v < e - 1e-9; v = CA.round(v + vstep, 6)) if (v >= e * 0.15) ends.push(v);
                    if (!ends.length) return this.gen(rng);
                    const vEnd = rng.pick(ends), r = CA.round((e - vEnd) / imax, 9);
                    if (!isClean(r, 2)) return this.gen(rng);
                    const fig = ivGraph({ eps: e, r, imax, istep, vmax, vstep, pts: [0.2, 0.4, 0.6, 0.8, 1].map(f => CA.round(f * imax, 6)) });
                    const mode = rng.int(0, 3);
                    if (mode === 0) return mk(R`The graph shows terminal voltage against current for a cell. What is its emf?`, EL.ans(e, 'V'), R`The emf is the intercept on the V axis (zero current): \(\varepsilon = ${e}\ \text{V}\).`, { type: 'e', e, r }, fig);
                    if (mode === 1) return mk(R`The graph shows terminal voltage against current for a cell. What is its internal resistance?`, EL.ans(r, 'Ω'),
                        R`Gradient \(= \dfrac{${tn(vEnd)} - ${e}}{${imax} - 0} = -${tn(r)}\ \text{V/A}\), so \(r = ${tn(r)}\ \Omega\).`, { type: 'r', e, r }, fig);
                    if (mode === 2) { const p = res(e / r, 'A'); return mk(R`The graph shows terminal voltage against current for a cell. What would the short-circuit current be?${p.note}`, p.ans,
                        R`\(\varepsilon = ${e}\) V (intercept) and \(r = ${tn(r)}\ \Omega\) (from the gradient). \(I_{\text{sc}} = \dfrac{${e}}{${tn(r)}} ${p.eq} ${p.t}\ \text{A}\) — where the line would hit \(V = 0\).`, { type: 'Isc', e, r }, fig); }
                    let Rl, I; for (let k = 0; k < 40; k++) { I = CA.round(rng.int(1, 9) * imax / 10, 6); Rl = (e - r * I) / I; if (isClean(Rl, 2)) break; }
                    if (!isClean(Rl, 2)) return this.gen(rng);
                    Rl = CA.round(Rl, 6);
                    return mk(R`The graph shows terminal voltage against current for a cell. What resistor would you connect to the cell to draw ${nf(I)} A?`, EL.ans(Rl, 'Ω'),
                        R`At ${nf(I)} A the graph gives \(V = ${e} - ${tn(r)}\times${nf(I)} = ${tn(e - r * I)}\ \text{V}\). \(R = \dfrac{V}{I} = \dfrac{${tn(e - r * I)}}{${nf(I)}} = ${tn(Rl)}\ \Omega\).`, { type: 'R', e, r, I }, fig);
                },
            },
            {
                id: 'cells-combo', name: 'Cells in series and parallel', level: 2,
                gen(rng) {
                    const e0 = rng.pick([1.2, 1.5, 2]), r0 = rng.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 1]), n = rng.int(2, 6);
                    const arr = rng.pick(['series', 'series', 'parallel', 'reversed']);
                    if (arr === 'reversed' && n < 3) return this.gen(rng);
                    const E = arr === 'parallel' ? e0 : arr === 'series' ? n * e0 : (n - 2) * e0, rr = arr === 'parallel' ? r0 / n : n * r0;
                    if (rr < 0.1 || !isClean(rr, 2) && arr === 'parallel' && rng.bool(0.7)) return this.gen(rng);
                    const Rl = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]);
                    const N = ['', '', 'Two', 'Three', 'Four', 'Five', 'Six'][n];
                    const desc = arr === 'parallel' ? `${N} identical cells, each of emf ${e0} V and internal resistance ${r0} Ω, are connected in parallel`
                        : arr === 'series' ? `${N} identical cells, each of emf ${e0} V and internal resistance ${r0} Ω, are connected in series`
                            : `${N} identical cells, each of emf ${e0} V and internal resistance ${r0} Ω, are connected in series, but one of them has been put in backwards`;
                    const why = arr === 'parallel' ? R`Parallel: \(\varepsilon = ${e0}\) V, \(r = \dfrac{${r0}}{${n}} = ${tn(sf(rr, 4))}\ \Omega\).` : arr === 'series' ? R`Series: \(\varepsilon = ${n}\times${e0} = ${tn(E)}\) V, \(r = ${n}\times${r0} = ${tn(rr)}\ \Omega\).`
                        : R`The reversed cell cancels one forward cell: \(\varepsilon = (${n} - 2)\times${e0} = ${tn(E)}\) V, but all ${n} internal resistances add: \(r = ${tn(rr)}\ \Omega\).`;
                    const mode = rng.int(0, 2);
                    if (mode === 0) return mk(R`${desc}. What is the total emf of the combination?`, EL.ans(CA.round(E, 6), 'V'), why, { type: 'E', e0, r0, n, arr }, arr === 'parallel' ? undefined : EL.loop({ top: [{ t: 'resistor', label: 'R' }], bottom: Array.from({ length: n }, () => 'cell') }));
                    if (mode === 1) { const p = res(rr, 'Ω'); return mk(R`${desc}. What is the total internal resistance of the combination?${p.note}`, p.ans, why, { type: 'r', e0, r0, n, arr }); }
                    const [iv, iu] = small(E / (Rl + rr), 'A'), p = res(iv, iu);
                    return mk(R`${desc} to a ${Rl} Ω resistor. What current flows through the resistor, in ${iu}?${p.note}`, p.ans, why + R` \(I = \dfrac{${tn(E)}}{${Rl} + ${tn(sf(rr, 4))}} ${p.eq} ${p.t}\ \text{${iu}}\).`, { type: 'I', e0, r0, n, arr, R: Rl, unit: iu });
                },
            },
            {
                id: 'max-power', name: 'Maximum power and efficiency', level: 2,
                gen(rng) {
                    const e = rng.pick([1.5, 3, 4.5, 6, 9, 12, 20, 24]), r = rng.pick([0.5, 1, 1.5, 2, 3, 4, 5, 8]);
                    const src = rng.pick(['battery', 'solar cell', 'signal generator', 'power supply', 'car battery charger']);
                    const mode = rng.int(0, 4);
                    if (mode === 0) return mk(R`A ${src} has emf ${e} V and internal resistance ${r} Ω. What load resistance will take the greatest possible power from it?`,
                        EL.ans(r, 'Ω'), R`Maximum power transfer happens when the load matches the source: \(R = r = ${r}\ \Omega\).`, { type: 'Rbest', r });
                    if (mode === 1) { const [pv, pu] = small(e * e / (4 * r), 'W'), p = res(pv, pu); return mk(R`A ${src} has emf ${e} V and internal resistance ${r} Ω. What is the greatest power it can deliver to a load, in ${pu}?${p.note}`,
                        p.ans, R`At \(R = r\): \(P_{\max} = \dfrac{\varepsilon^2}{4r} = \dfrac{${e}^2}{4\times${r}} ${p.eq} ${p.t}\ \text{${pu}}\).`, { type: 'Pmax', e, r, unit: pu }); }
                    const Rl = rng.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].filter(x => x !== r));
                    if (mode === 2) { const [pv, pu] = small(e * e * Rl / (Rl + r) ** 2, 'W'), p = res(pv, pu); return mk(R`A ${src} has emf ${e} V and internal resistance ${r} Ω. What power does it deliver to a ${Rl} Ω load, in ${pu}?${p.note}`,
                        p.ans, R`\(I = \dfrac{${e}}{${Rl} + ${r}}\), \(P = I^2R = \dfrac{${e}^2\times${Rl}}{(${tn(Rl + r)})^2} ${p.eq} ${p.t}\ \text{${pu}}\).`, { type: 'P', e, r, R: Rl, unit: pu }); }
                    if (mode === 3) { const p = res(100 * Rl / (Rl + r), '%'); return mk(R`A ${src} with internal resistance ${r} Ω drives a ${Rl} Ω load. What is the efficiency (the percentage of the total power that reaches the load)?${p.note}`,
                        p.ans, R`\(\eta = \dfrac{R}{R + r} = \dfrac{${Rl}}{${tn(Rl + r)}} ${p.eq} ${p.t}\%\).`, { type: 'eff', r, R: Rl }); }
                    const Pm = CA.round(e * e / (4 * r), 6);
                    if (!isClean(Pm, 3)) return this.gen(rng);
                    return mk(R`A ${src} with internal resistance ${r} Ω can deliver at most ${nf(Pm)} W to a load. What is its emf?`,
                        EL.ans(e, 'V'), R`\(P_{\max} = \dfrac{\varepsilon^2}{4r}\Rightarrow\varepsilon = \sqrt{4rP_{\max}} = \sqrt{4\times${r}\times${tn(Pm)}} = ${e}\ \text{V}\).`, { type: 'e', r, Pm });
                },
            },
            {
                id: 'potentiometer', name: 'The potentiometer', level: 2,
                gen(rng) {
                    const mode = rng.int(0, 2);
                    if (mode === 0) {
                        const es = rng.pick([1.018, 1.02, 1.08, 1.1, 1.5]), ls = rng.pick([40, 42.5, 45, 48, 50, 51, 55, 60, 64, 68.8, 72, 75]);
                        const lx = CA.round(rng.int(36, 95) + rng.pick([0, 0.5]), 6);
                        if (Math.abs(lx - ls) < 4) return this.gen(rng);
                        const p = res(es * lx / ls, 'V');
                        return mk(R`On a potentiometer, a standard cell of emf ${es} V balances at ${nf(ls)} cm. The cell under test balances at ${nf(lx)} cm, as shown. What is the emf of the cell under test?${p.note}`,
                            p.ans, R`Emf is proportional to balance length: \(\varepsilon = ${es}\times\dfrac{${nf(lx)}}{${nf(ls)}} ${p.eq} ${p.t}\ \text{V}\).`, { type: 'ratio', es, ls, lx }, potFig({ frac: lx / 100, lab: `${nf(lx)} cm` }));
                    }
                    const Vw = rng.pick([1.5, 2, 2.5, 3, 4]), k = Vw / 100;
                    if (mode === 1) {
                        const l = CA.round(rng.int(36, 95) + rng.pick([0, 0.5]), 6), p = res(k * l, 'V');
                        return mk(R`The driver cell keeps a steady ${Vw} V across the 100 cm potentiometer wire. A cell balances at ${nf(l)} cm, as shown. What is its emf?${p.note}`,
                            p.ans, R`Potential gradient \(k = \dfrac{${Vw}\ \text{V}}{100\ \text{cm}} = ${tn(k)}\ \text{V/cm}\). \(\varepsilon = kl = ${tn(k)}\times${nf(l)} ${p.eq} ${p.t}\ \text{V}\).`, { type: 'grad', Vw, l }, potFig({ frac: l / 100, lab: `${nf(l)} cm` }));
                    }
                    const ex = rng.pick([1.1, 1.2, 1.25, 1.3, 1.4, 1.45, 1.5, 1.6, 1.8, 2]), l = ex / k;
                    if (l < 36 || l > 96) return this.gen(rng);
                    const p = res(l, 'cm');
                    return mk(R`The driver cell keeps a steady ${Vw} V across the 100 cm potentiometer wire. At what length from A will a cell of emf ${ex} V balance?${p.note}`,
                        p.ans, R`\(k = \dfrac{${Vw}}{100} = ${tn(k)}\ \text{V/cm}\), so \(l = \dfrac{\varepsilon}{k} = \dfrac{${ex}}{${tn(k)}} ${p.eq} ${p.t}\ \text{cm}\).`, { type: 'len', Vw, ex }, potFig({ frac: l / 100, lab: 'l = ?' }));
                },
            },
            {
                id: 'wheatstone', name: 'The Wheatstone bridge', level: 2,
                gen(rng) {
                    if (rng.bool(0.25)) {   // metre bridge
                        const Rk = rng.pick([2, 4, 5, 10, 12, 15, 20, 50]), l = rng.pick([20, 25, 30, 36, 40, 45, 55, 60, 64, 70, 75, 80]);
                        const p = res(Rk * l / (100 - l), 'Ω');
                        return mk(R`In a metre bridge, an unknown resistor X and a known ${Rk} Ω resistor are in the two gaps. The galvanometer reads zero when the contact is ${l} cm from the end next to X. What is X?${p.note}`,
                            p.ans, R`\(\dfrac{X}{R} = \dfrac{l}{100 - l}\Rightarrow X = ${Rk}\times\dfrac{${l}}{${100 - l}} ${p.eq} ${p.t}\ \Omega\).`, { type: 'metre', R: Rk, l });
                    }
                    let r1, r2, r3, r4; do { r1 = rng.pick([10, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 220, 300, 400, 500]); r2 = rng.pick([10, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]); r3 = rng.pick([5, 6, 8, 10, 12, 15, 18, 20, 24, 30, 40, 45, 60, 75, 90]); r4 = r2 * r3 / r1; } while (!Number.isInteger(r4) || r1 === r2 || r4 > 2000);
                    const vals = [r1, r2, r3, r4], k = rng.int(0, 3);
                    const labs = vals.map((v, i) => (i === k ? `R${'₁₂₃₄'[i]} = ?` : `R${'₁₂₃₄'[i]} = ${v} Ω`));
                    const eq = [R`R_1 = \dfrac{R_2R_3}{R_4} = \dfrac{${r2}\times${r3}}{${r4}}`, R`R_2 = \dfrac{R_1R_4}{R_3} = \dfrac{${r1}\times${r4}}{${r3}}`, R`R_3 = \dfrac{R_1R_4}{R_2} = \dfrac{${r1}\times${r4}}{${r2}}`, R`R_4 = \dfrac{R_2R_3}{R_1} = \dfrac{${r2}\times${r3}}{${r1}}`][k];
                    return mk(R`The Wheatstone bridge shown is balanced: the galvanometer reads zero. Find the unknown resistance R${'₁₂₃₄'[k]}.`,
                        EL.ans(vals[k], 'Ω'), R`Balanced: \(\dfrac{R_1}{R_2} = \dfrac{R_3}{R_4}\). So \(${eq} = ${vals[k]}\ \Omega\).`, { type: 'bridge', vals, k }, bridge(labs));
                },
            },
            {
                id: 'meter-loading', name: 'Real meters: the loading effect', level: 3,
                gen(rng) {
                    const mode = rng.int(0, 3);
                    if (mode <= 1) {   // voltmeter across R2 in a divider
                        const unit = rng.pick(['kΩ', 'kΩ', 'Ω']);
                        const r1 = rng.pick(unit === 'kΩ' ? [10, 22, 47, 100, 220, 470] : [100, 220, 470, 1000]), r2 = rng.pick(unit === 'kΩ' ? [10, 22, 47, 100, 220, 470] : [100, 220, 470, 1000]);
                        const rvk = rng.pick(unit === 'kΩ' ? [100, 200, 500, 1000, 10000] : [1000, 2000, 5000, 10000]);   // in the same unit
                        const Vs = rng.pick([6, 9, 10, 12, 15, 20, 24]);
                        const par = r2 * rvk / (r2 + rvk), read = Vs * par / (r1 + par), ideal = Vs * r2 / (r1 + r2);
                        if ((ideal - read) / ideal < 0.005) return this.gen(rng);
                        const rvS = unit === 'kΩ' ? (rvk >= 1000 ? `${nf(rvk / 1000)} MΩ` : `${rvk} kΩ`) : (rvk >= 1000 ? `${nf(rvk / 1000)} kΩ` : `${rvk} Ω`);
                        const fig = EL.loop({ top: [{ t: 'resistor', label: `R₁ = ${r1} ${unit}` }, { t: 'resistor', label: `R₂ = ${r2} ${unit}`, across: `V (${rvS})` }], bottom: [{ t: 'battery', label: `${Vs} V` }] }, { w: 240 });
                        const base = R`Meter and \(R_2\) in parallel: \(\dfrac{${r2}\times${rvk}}{${r2}+${rvk}} = ${tn(sf(par, 4))}\ \text{${unit === 'kΩ' ? 'k' : ''}}\Omega\).`;
                        if (mode === 0) { const p = res(read, 'V'); return mk(R`A voltmeter of resistance ${rvS} is connected across R₂, as shown (the battery has no internal resistance). What does it read?${p.note}`, p.ans,
                            base + R` Reading \(= ${Vs}\times\dfrac{${tn(sf(par, 4))}}{${r1} + ${tn(sf(par, 4))}} ${p.eq} ${p.t}\ \text{V}\) (an ideal meter would read \(${tn(sf(ideal, 4))}\) V).`, { type: 'read', r1, r2, rv: rvk, Vs }, fig); }
                        const p = res(100 * (ideal - read) / ideal, '%');
                        return mk(R`A voltmeter of resistance ${rvS} is connected across R₂, as shown (the battery has no internal resistance). By what percentage is its reading lower than the true voltage across R₂ without the meter?${p.note}`, p.ans,
                            base + R` Reading \(= ${tn(sf(read, 4))}\) V; true value \(= ${Vs}\times\dfrac{${r2}}{${r1 + r2}} = ${tn(sf(ideal, 4))}\) V. Error \(= \dfrac{${tn(sf(ideal, 4))} - ${tn(sf(read, 4))}}{${tn(sf(ideal, 4))}}\times100 ${p.eq} ${p.t}\%\).`, { type: 'err', r1, r2, rv: rvk, Vs }, fig);
                    }
                    if (mode === 2) {   // ammeter resistance
                        const e = rng.pick([1.5, 3, 4.5, 6, 9]), r = rng.pick([0, 0.2, 0.5, 1]), Rl = rng.pick([1, 2, 4, 5, 10, 20]), ra = rng.pick([0.1, 0.2, 0.5, 1, 2]);
                        const [iv, iu] = small(e / (Rl + r + ra), 'A'), p = res(iv, iu);
                        return mk(R`A cell of emf ${e} V${r ? ` and internal resistance ${r} Ω` : ' (no internal resistance)'} is connected to a ${Rl} Ω resistor through an ammeter of resistance ${ra} Ω. What does the ammeter read, in ${iu}?${p.note}`,
                            p.ans, R`The ammeter adds its own resistance in series: \(I = \dfrac{${e}}{${Rl}${r ? ` + ${r}` : ''} + ${ra}} ${p.eq} ${p.t}\ \text{${iu}}\), instead of \(${tn(sf(e / (Rl + r), 4))}\) A without it.`, { type: 'amm', e, r, R: Rl, ra, unit: iu });
                    }
                    const rx = rng.pick([1, 4.7, 10, 47, 100, 470]);   // kΩ
                    const good = `a ${nf(rx * 100 >= 1000 ? rx * 100 / 1000 : rx * 100)} ${rx * 100 >= 1000 ? 'MΩ' : 'kΩ'} voltmeter`;
                    return mk(R`You want to measure the voltage across a ${rx} kΩ resistor in a circuit with as little loading error as possible. Which meter should you choose?`,
                        CA.mc(rng, good, [`a ${rx} kΩ voltmeter`, `a ${nf(rx / 10 >= 1 ? rx / 10 : rx * 100)} ${rx / 10 >= 1 ? 'kΩ' : 'Ω'} voltmeter`, 'an ammeter with almost zero resistance', 'It does not matter: all voltmeters read the same']),
                        R`A voltmeter should have a resistance much larger than the part it is across (here 100 times bigger), so it draws very little current.`, { type: 'choose', a: good });
                },
            },
            {
                id: 'power-adv', name: 'Power transfer problems', level: 3,
                gen(rng) {
                    const mode = rng.int(0, 2);
                    if (mode === 0) {   // other load with the same power: R1 R2 = r²
                        let r, R1, R2; do { r = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]); R1 = rng.pick([0.5, 1, 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 32, 36]); R2 = r * r / R1; } while (R1 === r || !isClean(R2, 2) || R2 > 200 || R2 < 0.25);
                        const e = rng.pick([6, 9, 12, 18, 24]), P = e * e * R1 / (R1 + r) ** 2, pp = res(P, 'W');
                        return mk(R`A supply of emf ${e} V and internal resistance ${r} Ω delivers ${pp.t.replace(/\{,\}/g, ',')} W to a ${R1} Ω load. A different load resistor would take exactly the same power. What is its resistance?`,
                            EL.ans(CA.round(R2, 6), 'Ω'), R`\(P = \dfrac{\varepsilon^2R}{(R + r)^2}\) gives a quadratic in \(R\) whose two roots multiply to \(r^2\). So \(R_2 = \dfrac{r^2}{R_1} = \dfrac{${r}^2}{${R1}} = ${tn(R2)}\ \Omega\). Check: \(\dfrac{${e}^2\times${tn(R2)}}{(${tn(R2 + r)})^2} \approx ${tn(sf(e * e * R2 / (R2 + r) ** 2, 4))}\) W. ✓`, { type: 'other', r, R1 }, null);
                    }
                    if (mode === 1) {   // two loads same power → r
                        let r, R1, R2; do { r = rng.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]); R1 = rng.pick([0.25, 0.5, 1, 2, 3, 4, 8]); R2 = r * r / R1; } while (R1 >= r || !isClean(R2, 2));
                        return mk(R`A battery delivers exactly the same power to a ${R1} Ω resistor as to a ${nf(R2)} Ω resistor (connected one at a time). What is its internal resistance?`,
                            EL.ans(r, 'Ω'), R`Equal powers: \(\dfrac{R_1}{(R_1 + r)^2} = \dfrac{R_2}{(R_2 + r)^2}\), which simplifies to \(r^2 = R_1R_2\). So \(r = \sqrt{${R1}\times${nf(R2)}} = ${r}\ \Omega\).`, { type: 'rgeo', R1, R2 });
                    }
                    // fraction of maximum power
                    const r = rng.pick([1, 2, 3, 4, 5, 6, 8, 10]), k = rng.pick([0.25, 0.5, 2, 3, 4, 1 / 3]), Rl = CA.round(k * r, 6);
                    if (!isClean(Rl, 2)) return this.gen(rng);
                    const p = res(100 * 4 * Rl * r / (Rl + r) ** 2, '%');
                    return mk(R`A source has internal resistance ${r} Ω. A ${nf(Rl)} Ω load is connected. What percentage of the maximum possible power does the load receive?${p.note}`, p.ans,
                        R`\(\dfrac{P}{P_{\max}} = \dfrac{\varepsilon^2R/(R+r)^2}{\varepsilon^2/4r} = \dfrac{4Rr}{(R + r)^2} = \dfrac{4\times${nf(Rl)}\times${r}}{(${tn(Rl + r)})^2} ${p.eq} ${p.t}\%\) — the emf cancels.`, { type: 'frac', r, R: Rl });
                },
            },
            {
                id: 'internal-adv', name: 'Internal resistance: harder problems', level: 3,
                gen(rng) {
                    const mode = rng.int(0, 2);
                    if (mode === 0) {   // two loads, two currents → ε and r
                        let e, r, R1, R2, I1, I2; do { e = rng.pick([1.5, 3, 4.5, 6, 9, 12]); r = rng.pick([0.25, 0.5, 1, 1.5, 2, 3]); R1 = rng.pick([1, 2, 3, 4, 5, 6, 8, 10]); R2 = rng.pick([2, 4, 5, 6, 8, 10, 12, 15, 20]); I1 = e / (R1 + r); I2 = e / (R2 + r); } while (R1 >= R2 || !isClean(I1, 3) || !isClean(I2, 3));
                        const askR = rng.bool();
                        return mk(R`A battery drives ${nf(I1)} A through a ${R1} Ω resistor, and ${nf(I2)} A through a ${R2} Ω resistor. What is ${askR ? 'its internal resistance' : 'its emf'}?`,
                            askR ? EL.ans(r, 'Ω') : EL.ans(e, 'V'),
                            R`\(\varepsilon = ${nf(I1)}(${R1} + r) = ${nf(I2)}(${R2} + r)\). So \(${tn(I1 * R1)} + ${nf(I1)}r = ${tn(CA.round(I2 * R2, 6))} + ${nf(I2)}r\), giving \(r = \dfrac{${tn(CA.round(I2 * R2, 6))} - ${tn(CA.round(I1 * R1, 6))}}{${nf(I1)} - ${nf(I2)}} = ${r}\ \Omega\)${askR ? '' : R` and \(\varepsilon = ${nf(I1)}\times${tn(R1 + r)} = ${e}\ \text{V}\)`}.`, { type: askR ? 'r2' : 'e2', R1, I1, R2, I2 });
                    }
                    if (mode === 1) {   // rated bulb
                        const Vb = rng.pick([2.5, 3, 4.5, 6, 12]), I = rng.pick([0.2, 0.25, 0.3, 0.5, 1, 1.5, 2]), r = rng.pick([0.2, 0.5, 1, 1.5, 2]);
                        const e = CA.round(Vb + I * r, 6), P = CA.round(Vb * I, 6);
                        return mk(R`A lamp rated "${Vb} V, ${nf(P)} W" lights at exactly its rated power when connected to a battery of emf ${nf(e)} V. What is the battery's internal resistance?`,
                            EL.ans(r, 'Ω'), R`At rated power the lamp has \(V = ${Vb}\) V and \(I = \dfrac{P}{V} = \dfrac{${nf(P)}}{${Vb}} = ${I}\) A. Lost volts \(= ${nf(e)} - ${Vb} = ${tn(e - Vb)}\) V, so \(r = \dfrac{${tn(e - Vb)}}{${I}} = ${r}\ \Omega\).`, { type: 'bulb', Vb, P, e });
                    }
                    // two cells in parallel: identical ⇒ same emf; current from each
                    const e = rng.pick([1.5, 2, 6, 12]), r = rng.pick([0.2, 0.4, 0.5, 1, 2]), Rl = rng.pick([0.9, 1, 1.9, 2, 2.4, 3, 4, 5]);
                    const Itot = e / (Rl + r / 2), p = res(Itot / 2, 'A');
                    return mk(R`Two identical batteries, each of emf ${e} V and internal resistance ${r} Ω, are connected in parallel to a ${Rl} Ω resistor. How much current does <em>each</em> battery supply?${p.note}`, p.ans,
                        R`The pair acts as \(\varepsilon = ${e}\) V with \(r = \dfrac{${r}}{2} = ${tn(r / 2)}\ \Omega\). \(I = \dfrac{${e}}{${Rl} + ${tn(r / 2)}} = ${tn(sf(Itot, 4))}\) A in total, shared equally: \(${p.t}\) A each.`, { type: 'par2', e, r, R: Rl });
                },
            },
        ],

        assignment: [
            ['emf-concepts', 3], ['lost-volts', 4], ['emf-current', 4], ['short-circuit', 4],
            ['terminal-v', 3], ['find-r', 3], ['two-readings', 3], ['iv-graph', 3], ['cells-combo', 3], ['max-power', 3], ['potentiometer', 3], ['wheatstone', 2],
            ['meter-loading', 4], ['power-adv', 4], ['internal-adv', 4],
        ],
    });
})();
