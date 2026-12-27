/* Electricity · Lesson 11: Induction, Generators & Transformers */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, EL = CA.el;
    const { INK, ACCENT } = F.colors;
    const NCOL = '#f4a3a3', SCOL = '#a9c4f5', GREY = '#9aa3b5', IRON = '#c9ccd3';
    const fmt = x => EL.fmt(CA.round(x, 6));
    const tn = x => fmt(x).replace(/,/g, '{,}');          // a number inside TeX
    const sig = (x, n = 3) => Number(Number(x).toPrecision(n));
    const isRound = v => Math.abs(v - CA.round(v, 3)) < 1e-9;
    /** Exact answer when the value is short; otherwise shown to 3 s.f. and accepted within 1%. */
    const val = (v, u) => { v = CA.round(v, 9); return Number.isInteger(v) ? CA.num(v, u) : isRound(v) ? EL.ans(v, u) : EL.ans(v, u, 0.01, { show: m(String(sig(v))) }); };
    /** Rounding instruction for answers that are not short decimals. */
    const sf = v => (isRound(CA.round(v, 9)) ? '' : ' Give your answer to 3 significant figures.');
    const approx = (v, u, rel = 0.01) => EL.ans(v, u, rel, { show: m(String(sig(v))) });
    /** 'a' or 'an' before a number: an 8, an 80, an 11, a 12. */
    const an = (x, cap) => { const w = /^(8|11(?!\d)|18(?!\d))/.test(String(x)) ? 'an' : 'a'; return cap ? w[0].toUpperCase() + w.slice(1) : w; };
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap1 = s => s[0].toUpperCase() + s.slice(1);
    const T = (x, y, s, o = {}) => F.text(x, y, s, { size: 12, ...o });
    function head(x, y, ang, color = INK, s = 6) {
        const p = k => [x - s * 1.5 * Math.cos(ang + k), y - s * 1.5 * Math.sin(ang + k)];
        return F.poly([[x, y], p(0.42), p(-0.42)], { fill: color, stroke: color, width: 1 });
    }
    function arrow(x1, y1, x2, y2, o = {}) {
        const c = o.color || INK, a = Math.atan2(y2 - y1, x2 - x1);
        return F.line(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), { stroke: c, width: o.width || 1.8 }) + head(x2, y2, a, c, o.s || 6);
    }
    const other = p => (p === 'N' ? 'S' : 'N');

    // ── Figures ──────────────────────────────────────────────────────────
    /** A bar magnet moving toward / away from a coil wired to a galvanometer. o: { face, motion: 'in'|'out'|'still', end, induced } */
    function coilMagnetFig(o) {
        const cy = 66, r = 24, x0 = 166, n = 5, s = 20;
        let body = '';
        for (let i = 0; i < n; i++) body += F.line(x0 + i * s + s / 2, cy - r, x0 + (i + 1) * s, cy + r, { stroke: GREY, width: 1.3, dash: '3 3' });
        for (let i = 0; i < n; i++) body += F.line(x0 + i * s, cy + r, x0 + i * s + s / 2, cy - r, { stroke: INK, width: 2.2 });
        const x1 = x0 + n * s;
        body += F.poly([[x0, cy + r], [x0, 120], [196, 120]], { open: true }) + F.poly([[236, 120], [x1, 120], [x1, cy + r]], { open: true }) + EL.part('galvanometer', 216, 120, 0);
        // magnet
        const mx = 22, mw = 100;
        body += F.rect(mx, cy - 12, mw / 2, 24, { fill: other(o.face) === 'N' ? NCOL : SCOL }) + F.rect(mx + mw / 2, cy - 12, mw / 2, 24, { fill: o.face === 'N' ? NCOL : SCOL });
        body += T(mx + mw / 4, cy + 5, other(o.face), { bold: true, size: 14 }) + T(mx + 3 * mw / 4, cy + 5, o.face, { bold: true, size: 14 });
        if (o.motion === 'in') body += arrow(46, 32, 106, 32, { width: 2.2, color: ACCENT }) + T(76, 22, 'moving toward the coil', { size: 10, fill: ACCENT });
        else if (o.motion === 'out') body += arrow(106, 32, 46, 32, { width: 2.2, color: ACCENT }) + T(76, 22, 'moving away', { size: 10, fill: ACCENT });
        else if (o.motion === 'still') body += T(72, 30, 'held still', { size: 10, fill: ACCENT });
        if (o.end) body += T(x0 - 6, cy - r - 8, o.end, { bold: true, size: 13 });
        if (o.induced) body += T(x0 - 18, cy + 5, o.induced, { bold: true, size: 15, fill: ACCENT });
        return F.svg(290, 140, body, { label: 'magnet and coil' });
    }

    /** A transformer on a square iron core. o: { p: [lines under primary], s: [lines under secondary], np, ns } (np, ns = drawn loops) */
    function transformerFig(o) {
        const cx0 = 108, cx1 = 232, cy0 = 22, cy1 = 128, t = 22;
        let body = F.rect(cx0, cy0, cx1 - cx0, cy1 - cy0, { fill: IRON, stroke: GREY }) + F.rect(cx0 + t, cy0 + t, cx1 - cx0 - 2 * t, cy1 - cy0 - 2 * t, { fill: '#fff', stroke: GREY });
        const coil = (xl, n, color) => {
            let s = '';
            const top = 40, bot = 110, step = (bot - top) / n;
            for (let i = 0; i < n; i++) { const y = top + i * step + step / 2; s += F.path(`M${xl - 5} ${y - 3} Q${xl + t / 2} ${y + 5} ${xl + t + 5} ${y - 3}`, { stroke: color, width: 1.8 }); }
            return s;
        };
        const np = o.np || 6, ns = o.ns || 10;
        body += coil(cx0, np, '#2b6cb0') + coil(cx1 - t, ns, ACCENT);
        // primary circuit
        body += F.poly([[cx0 - 5, 44], [62, 44], [62, 55]], { open: true, stroke: '#2b6cb0' }) + F.poly([[62, 95], [62, 106], [cx0 - 5, 106]], { open: true, stroke: '#2b6cb0' }) + EL.part('ac', 62, 75, 90);
        // secondary circuit
        body += F.poly([[cx1 + 5, 44], [270, 44], [270, 55]], { open: true, stroke: ACCENT }) + F.poly([[270, 95], [270, 106], [cx1 + 5, 106]], { open: true, stroke: ACCENT }) + EL.part(o.load || 'bulb', 270, 75, 90);
        (o.p || []).forEach((l, i) => { body += T(80, 146 + i * 15, l, { size: 11 }); });
        (o.s || []).forEach((l, i) => { body += T(250, 146 + i * 15, l, { size: 11 }); });
        const lines = Math.max((o.p || []).length, (o.s || []).length);
        return F.svg(300, 136 + lines * 15, body, { label: 'transformer' });
    }

    /** A sine wave on axes. amp in "units" (1 = 16 px), cycles across the window. */
    function sineFig(amp, cycles, o = {}) {
        const w = o.w || 150, h = o.h || 96, x0 = 16, x1 = w - (o.labels ? 30 : 6), y0 = h / 2, A = amp * (o.unit || 16);
        let d = '';
        for (let i = 0; i <= 120; i++) { const x = x0 + (x1 - x0) * i / 120, y = y0 - A * Math.sin(2 * Math.PI * cycles * i / 120); d += (i ? 'L' : 'M') + CA.round(x, 2) + ' ' + CA.round(y, 2); }
        let body = `<!--amp ${amp} cyc ${cycles}-->` + F.line(x0, 4, x0, h - 4, { stroke: GREY, width: 1 }) + F.line(x0, y0, x1 + 2, y0, { stroke: GREY, width: 1 });
        for (const k of [-2, -1, 1, 2]) body += F.line(x0 - 3, y0 - k * (o.unit || 16), x0 + 3, y0 - k * (o.unit || 16), { stroke: GREY, width: 1 });
        body += F.path(d, { stroke: ACCENT, width: 2 });
        if (o.labels) body += T(x0 + 4, 12, 'voltage', { size: 10, anchor: 'start' }) + T(x1 + 5, y0 + 4, 'time', { size: 10, anchor: 'start' });
        return F.svg(w, h, body, { label: 'output voltage graph' });
    }

    /** The original output graph on top, and four labeled options A–D below. opts: [[amp, cycles], …] in panel order. */
    function graphChoiceFig(a0, c0, opts) {
        const U = 11, pw = 146, ph = 64, top = 78;
        const panel = (x, y, amp, cyc, label) => {
            const x0 = x + 18, x1 = x + pw - 8, y0 = y + ph / 2;
            let d = '';
            for (let i = 0; i <= 100; i++) { const xx = x0 + (x1 - x0) * i / 100, yy = y0 - amp * U * Math.sin(2 * Math.PI * cyc * i / 100); d += (i ? 'L' : 'M') + CA.round(xx, 2) + ' ' + CA.round(yy, 2); }
            let b = F.line(x0, y + 4, x0, y + ph - 4, { stroke: GREY, width: 1 }) + F.line(x0, y0, x1 + 2, y0, { stroke: GREY, width: 1 });
            for (const k of [-2, -1, 1, 2]) b += F.line(x0 - 3, y0 - k * U, x0 + 3, y0 - k * U, { stroke: GREY, width: 1 });
            return b + F.path(d, { stroke: ACCENT, width: 1.8 }) + T(x + 6, y + 14, label, { bold: true, anchor: 'start' });
        };
        let body = panel(70, 0, a0, c0, '') + T(66, 36, 'before:', { anchor: 'end', size: 11 });
        opts.forEach((o, i) => { body += `<!--panel ${'ABCD'[i]} amp ${o[0]} cyc ${o[1]}-->` + panel((i % 2) * (pw + 6), top + Math.floor(i / 2) * (ph + 6), o[0], o[1], 'ABCD'[i]); });
        return F.svg(2 * pw + 6, top + 2 * ph + 8, body, { label: 'output graphs' });
    }

    /** A simple AC generator: coil between poles, axle, slip rings and brushes to a lamp. */
    function generatorFig() {
        let body = F.rect(8, 28, 40, 84, { fill: NCOL }) + T(28, 75, 'N', { bold: true, size: 15 }) + F.rect(232, 28, 40, 84, { fill: SCOL }) + T(252, 75, 'S', { bold: true, size: 15 });
        body += F.poly([[132, 104], [84, 104], [84, 36], [196, 36], [196, 104], [148, 104]], { open: true, stroke: ACCENT, width: 2.4 });
        body += F.line(140, 12, 140, 36, { stroke: INK, width: 2 }) + F.line(140, 104, 140, 152, { stroke: INK, width: 2 });
        body += F.path('M120 16 A20 6 0 0 0 160 16', { stroke: INK, width: 1.4 }) + head(161, 15, -0.4, INK, 5) + T(170, 16, 'turned', { size: 10, anchor: 'start' });
        body += F.line(132, 104, 132, 124, { stroke: ACCENT, width: 1.4 }) + F.line(148, 104, 148, 140, { stroke: ACCENT, width: 1.4 });
        body += F.ellipse(140, 128, 16, 5, { stroke: INK, width: 2, fill: '#fff' }) + F.ellipse(140, 144, 16, 5, { stroke: INK, width: 2, fill: '#fff' });
        body += F.rect(110, 123, 12, 10, { fill: IRON }) + F.rect(158, 139, 12, 10, { fill: IRON });
        body += F.poly([[110, 128], [70, 128], [70, 172], [180, 172]], { open: true }) + F.poly([[170, 144], [232, 144], [232, 172], [220, 172]], { open: true });
        body += EL.part('bulb', 200, 172, 0);
        body += T(40, 146, 'slip rings', { size: 10 }) + T(200, 138, 'brushes', { size: 10 }) + T(140, 60, 'coil', { size: 11, fill: ACCENT });
        return F.svg(280, 186, body, { label: 'AC generator' });
    }

    /** The grid: power station → step-up → lines → step-down → homes. */
    function gridFig() {
        const box = (x, y, w, h, l1, l2) => F.rect(x, y, w, h, { fill: '#f3f5ff', stroke: GREY }) + T(x + w / 2, y + h / 2 - 1, l1, { size: 10 }) + T(x + w / 2, y + h / 2 + 11, l2, { size: 10 });
        let body = box(4, 30, 62, 34, 'power', 'station') + box(84, 30, 52, 34, 'step-up', '↑ volts') + box(214, 30, 52, 34, 'step-down', '↓ volts');
        body += F.line(66, 47, 84, 47) + F.line(136, 47, 214, 47, { stroke: ACCENT, width: 2.4 }) + F.line(266, 47, 286, 47) + F.poly([[286, 40], [296, 32], [306, 40], [306, 56], [286, 56]], { fill: '#fff' });
        body += T(35, 82, '25 kV', { size: 10 }) + T(175, 40, '345 kV, small I', { size: 10, fill: ACCENT }) + T(175, 82, 'long transmission lines', { size: 10 }) + T(296, 74, '120 V', { size: 10 });
        return F.svg(310, 92, body, { label: 'power grid' });
    }

    // ── Shared data ──────────────────────────────────────────────────────
    const UP_DOWN = (np, ns) => (ns > np ? 'step-up' : ns < np ? 'step-down' : 'neither (1 : 1)');
    const DEVICES = [
        { name: 'phone charger', vs: 5 }, { name: 'doorbell transformer', vs: 24 }, { name: 'laptop adapter', vs: 20 }, { name: 'model train set', vs: 12 },
        { name: 'halogen lamp transformer', vs: 12 }, { name: 'thermostat transformer', vs: 24 }, { name: 'LED strip adapter', vs: 12 }, { name: 'radio adapter', vs: 6 },
    ];

    const LESSON = {
        id: 11,

        tutorial: [
            {
                h: 'Making electricity from magnetism',
                html: R`
                <p>Lesson 10 showed that a current makes a magnetic field. In 1831 Michael Faraday found the reverse: a
                   <strong>changing</strong> magnetic field makes a voltage. This is <strong>electromagnetic induction</strong>,
                   and it produces almost all of the world's electricity.</p>
                ${F.row(coilMagnetFig({ face: 'N', motion: 'in' }))}
                <p>Push a magnet into a coil connected to a sensitive meter (a galvanometer) and the needle flicks. Then:</p>
                <table>
                    <tr><th>What you do</th><th>What the meter shows</th></tr>
                    <tr><td>push the N pole in</td><td>flick one way, say right</td></tr>
                    <tr><td>hold the magnet still inside the coil</td><td><strong>zero</strong> — nothing is changing</td></tr>
                    <tr><td>pull the N pole out</td><td>flick the <strong>other</strong> way (left)</td></tr>
                    <tr><td>push the S pole in</td><td>left (the opposite of N going in)</td></tr>
                    <tr><td>push the N pole in faster</td><td>a bigger flick to the right</td></tr>
                    <tr><td>hold the magnet still and move the coil onto it</td><td>right, just like pushing the N pole in</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> A voltage is induced only while the magnetic field through the
                   coil is <strong>changing</strong>. Only <em>relative</em> motion matters; a magnet sitting still in a coil
                   gives nothing.</div>
                <p>A straight wire moved across a magnetic field (cutting the field lines) also has a voltage induced in it.
                   Moving it <em>along</em> the field lines does nothing.</p>`,
            },
            {
                h: 'What makes the induced voltage bigger?',
                html: R`
                <table>
                    <tr><th>Bigger induced voltage</th><th>Why</th></tr>
                    <tr><td>move the magnet (or coil) <strong>faster</strong></td><td>the field changes in less time</td></tr>
                    <tr><td>use a <strong>stronger magnet</strong></td><td>a bigger change of field</td></tr>
                    <tr><td>use <strong>more turns</strong> on the coil</td><td>every turn adds its own voltage, like cells in series</td></tr>
                    <tr><td>use a coil with a <strong>bigger area</strong> or an <strong>iron core</strong></td><td>more field passes through the coil</td></tr>
                </table>
                <div class="ca-warn"><strong>Reversing is not "more".</strong> Pulling the magnet out instead of pushing it in, or
                   using the other pole, changes the <em>direction</em> of the voltage, not its size.</div>
                <p>If the coil is part of a complete circuit, the induced voltage drives an <strong>induced current</strong>
                   (\(I=\varepsilon/R\), where \(\varepsilon\), "epsilon", is the induced voltage or <em>emf</em>).
                   With no complete circuit there is still a voltage but no current.</p>`,
            },
            {
                h: "Magnetic flux and Faraday's law",
                html: R`
                <p>To measure "how much field passes through a coil" we use <strong>magnetic flux</strong> \(\Phi\) (phi):</p>
                <div class="ca-formula">\[ \Phi = B\,A \]
                   \(B\) in tesla, \(A\) the area the field passes through at right angles (m²), \(\Phi\) in <strong>webers (Wb)</strong>.</div>
                <p>Think of field lines as rain and the coil as a bucket: the flux is how much rain the bucket catches. A
                   10 cm × 10 cm loop (0.01 m²) in a 0.3 T field has \(\Phi=0.3\times0.01=0.003\ \text{Wb}=3\ \text{mWb}\).</p>
                <p><strong>Faraday's law</strong> says the induced voltage equals the number of turns times how fast the flux changes:</p>
                <div class="ca-formula">\[ \varepsilon = N\,\frac{\Delta\Phi}{\Delta t} \]</div>
                <p><strong>Example.</strong> A 200-turn coil of area 40 cm² sits in a field that rises from 0 to 0.5 T in 0.1 s.
                   \(A=40\ \text{cm}^2=0.004\ \text{m}^2\), \(\Delta\Phi=0.5\times0.004=0.002\ \text{Wb}\), so
                   \(\varepsilon=200\times\frac{0.002}{0.1}=4\ \text{V}\).</p>
                <div class="ca-warn"><strong>Convert cm² to m²:</strong> 1 m² = 10,000 cm², so divide by 10,000 (not by 100).
                   And if a coil is flipped over in a field, the flux goes from \(+BA\) to \(-BA\): the change is \(2BA\).</div>
                <div class="ca-tip"><strong>Moving rod.</strong> A rod of length \(L\) moving at speed \(v\) across a field
                   sweeps out area \(Lv\) each second, so \(\varepsilon=BLv\). A 0.5 m rod at 4 m/s in 0.2 T: \(\varepsilon=0.4\ \text{V}\).</div>`,
            },
            {
                h: "Lenz's law: nature pushes back",
                html: R`
                <p>Which way does the induced current flow? <strong>Lenz's law:</strong> the induced current always flows
                   in the direction that <strong>opposes the change</strong> that made it.</p>
                ${F.row(F.cap(coilMagnetFig({ face: 'N', motion: 'in', induced: 'N' }), 'N approaching: the near end becomes N and repels it'))}
                <ul>
                    <li>Push an N pole toward a coil: the near end of the coil becomes an <strong>N</strong> pole, pushing the magnet back.</li>
                    <li>Pull the N pole away: the near end becomes an <strong>S</strong> pole, pulling it back.</li>
                    <li>Either way, <em>you</em> have to do work against the coil — and that work becomes electrical energy.</li>
                </ul>
                <div class="ca-key"><strong>Why it must be so.</strong> If the coil attracted an approaching magnet, the magnet would
                   speed up, make more current, speed up more… free energy forever. That breaks conservation of energy.</div>
                <p>To find the current direction, use the pole: seen from the magnet's side, a <strong>counterclockwise</strong>
                   current makes an N pole and a clockwise current makes an S pole (lesson 10).</p>
                <div class="ca-tip"><strong>Lenz in action.</strong> A magnet dropped down a copper pipe falls slowly — induced
                   (eddy) currents in the pipe oppose its motion. Trains and roller coasters use the same idea for
                   <strong>magnetic braking</strong>, with no parts touching.</div>`,
            },
            {
                h: 'Generators, alternators and dynamos',
                html: R`
                <p>A <strong>generator</strong> keeps the flux changing by spinning a coil in a magnetic field (or spinning a
                   magnet inside coils). As the coil turns, the flux through it rises and falls, so the induced voltage goes
                   positive, then negative: <strong>alternating current</strong>.</p>
                ${F.row(F.cap(generatorFig(), 'AC generator with slip rings'), F.cap(sineFig(1.6, 2, { labels: true, w: 170, h: 100 }), 'output: a sine wave'))}
                <ul>
                    <li><strong>Slip rings</strong> (two full rings) and brushes take the current out without twisting the wires.
                        The output stays AC: an <strong>alternator</strong>.</li>
                    <li>The voltage is biggest when the coil's sides cut straight across the field lines (coil plane
                        <em>parallel</em> to the field) and zero when the coil faces the field (sides moving along the lines).</li>
                    <li>Replace the slip rings with a split-ring commutator and the output becomes a bumpy one-way voltage:
                        a DC generator or <strong>dynamo</strong>.</li>
                </ul>
                <div class="ca-key"><strong>Spin it faster</strong> and you get <em>both</em> a higher peak voltage
                   (the flux changes faster) and a higher frequency (more turns each second). One turn = one cycle, so a coil
                   spinning at 3600 revolutions per minute = 60 rev/s gives 60 Hz, the US mains frequency.</div>
                <p>In power stations, steam, water or wind turns a turbine that spins the generator. A bicycle dynamo
                   and a hand-crank flashlight are tiny generators.</p>`,
            },
            {
                h: 'Transformers',
                html: R`
                <p>A <strong>transformer</strong> changes the size of an AC voltage. It is two coils wound on the same iron core.</p>
                ${F.row(transformerFig({ p: ['primary', 'Nₚ turns, Vₚ'], s: ['secondary', 'Nₛ turns, Vₛ'] }))}
                <p>The AC in the <strong>primary</strong> coil makes a magnetic field that keeps changing. The iron core carries
                   this changing flux through the <strong>secondary</strong> coil, which therefore has a voltage induced in it.
                   The coils are not connected by any wire!</p>
                <div class="ca-formula">\[ \frac{V_s}{V_p}=\frac{N_s}{N_p} \]
                   The voltage per turn is the same in both coils.</div>
                <ul>
                    <li><strong>Step-up</strong>: more turns on the secondary (\(N_s\gt N_p\)), so \(V_s\gt V_p\).</li>
                    <li><strong>Step-down</strong>: fewer turns on the secondary, so \(V_s\lt V_p\). A doorbell transformer takes 120 V
                        down to about 24 V.</li>
                </ul>
                <p>Example: 120 V across 600 primary turns; 50 secondary turns give \(V_s=120\times\frac{50}{600}=10\ \text{V}\).</p>
                <div class="ca-warn"><strong>Transformers need AC.</strong> A steady DC current makes a steady field: no change,
                   no induced voltage. (There is a brief blip only at the moment DC is switched on or off.)</div>`,
            },
            {
                h: 'Power in a transformer and efficiency',
                html: R`
                <p>A transformer cannot create energy. In an <strong>ideal</strong> (100% efficient) transformer the power in equals
                   the power out:</p>
                <div class="ca-formula">\[ V_p I_p = V_s I_s \]</div>
                <p>So stepping the voltage <em>up</em> steps the current <em>down</em> by the same factor, and vice versa. A
                   1 : 20 step-up transformer that turns 120 V into 2400 V cuts the current to \(\frac{1}{20}\).</p>
                <p>Real transformers lose a little energy as heat: in the resistance of the copper coils, and in
                   <strong>eddy currents</strong> induced in the iron core (cores are built from thin insulated sheets,
                   <em>laminations</em>, to block them). Large transformers are often 98–99% efficient.</p>
                <div class="ca-formula">\[ \text{efficiency}=\frac{P_\text{out}}{P_\text{in}}\times100\%=\frac{V_sI_s}{V_pI_p}\times100\% \]</div>
                <p>Example: input 120 V × 0.5 A = 60 W; output 12 V × 4.5 A = 54 W; efficiency \(=\frac{54}{60}=90\%\).</p>`,
            },
            {
                h: 'Why power lines use high voltage',
                html: R`
                <p>Long transmission lines have resistance, and the current heats them: power lost \(=I^2R\). For the same
                   power \(P=VI\), a higher voltage means a smaller current:</p>
                ${F.row(gridFig())}
                <p><strong>Example.</strong> A station sends 50 kW through lines of total resistance 2 Ω.</p>
                <table>
                    <tr><th>Sent at</th><th>Current \(I=P/V\)</th><th>Loss \(I^2R\)</th><th>Share lost</th></tr>
                    <tr><td>500 V</td><td>100 A</td><td>\(100^2\times2=20{,}000\ \text{W}\)</td><td>40%</td></tr>
                    <tr><td>5000 V</td><td>10 A</td><td>\(10^2\times2=200\ \text{W}\)</td><td>0.4%</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> Raising the voltage \(k\) times cuts the current \(k\) times and the
                   \(I^2R\) loss \(k^2\) times. Ten times the voltage: one hundredth of the loss.</div>
                <p>That is why the grid needs AC: transformers step the generator's ~25 kV up to 115–765 kV for the long lines,
                   substations step it down to about 13.8 kV for local lines, and a transformer on a pole or a green box steps
                   it down to the 120/240 V in your home. Your phone charger finishes the job: a small step-down transformer
                   (or a high-frequency electronic version) plus a rectifier that turns AC into 5 V DC.</p>
                <div class="ca-warn">Use \(I^2R\) with the current in the <em>line</em> and the resistance of the <em>line</em>.
                   Do not use \(V^2/R\) with the station voltage — most of that voltage is across the town, not the wires.</div>`,
            },
        ],

        summary: [
            { topic: 'Induction', points: ['A changing field through a coil induces a voltage; no change, no voltage.', 'Bigger: faster, stronger magnet, more turns, bigger area / iron core.'] },
            { topic: "Faraday & Lenz", points: [R`\(\Phi=BA\) (Wb); \(\varepsilon=N\frac{\Delta\Phi}{\Delta t}\); rod: \(\varepsilon=BLv\).`, 'The induced current opposes the change that caused it.'] },
            { topic: 'Generators', points: ['Spinning coil → AC (slip rings); commutator → DC dynamo.', 'Faster: higher peak and higher frequency.'] },
            { topic: 'Transformers', points: [R`\(\frac{V_s}{V_p}=\frac{N_s}{N_p}\); ideal \(V_pI_p=V_sI_s\).`, R`Efficiency \(=\frac{P_\text{out}}{P_\text{in}}\). AC only.`] },
            { topic: 'Transmission', points: [R`Loss \(=I^2R\) with \(I=P/V\).`, R`\(k\times\) the voltage → \(\frac{1}{k^2}\) of the loss.`] },
        ],

        examples: [
            {
                title: 'Reading the galvanometer',
                q: R`Pushing the N pole of a magnet into a coil makes the meter flick to the right. What does the meter do when (a) the S pole is pulled out of the coil, (b) the magnet rests inside the coil?`,
                fig: coilMagnetFig({ face: 'N', motion: 'in' }),
                steps: [
                    R`Using the other pole reverses the reading, and so does pulling out instead of pushing in.`,
                    R`(a) S pole + pulling out = two reversals = the same as N going in: a flick to the right.`,
                    R`(b) Nothing is changing, so nothing is induced: the meter reads zero.`,
                ],
                answer: '(a) right, (b) zero',
            },
            {
                title: "Faraday's law",
                q: R`A 500-turn coil of area 20 cm² is in a magnetic field at right angles to it. The field falls from 0.6 T to 0.2 T in 0.05 s. Find the average induced voltage.`,
                steps: [
                    R`\(A=20\ \text{cm}^2=20\div10{,}000=0.002\ \text{m}^2\).`,
                    R`\(\Delta\Phi=\Delta B\times A=(0.6-0.2)\times0.002=0.0008\ \text{Wb}\).`,
                    R`\(\varepsilon=N\frac{\Delta\Phi}{\Delta t}=500\times\frac{0.0008}{0.05}=8\ \text{V}\).`,
                ],
                answer: '8 V',
            },
            {
                title: "Lenz's law",
                q: R`The S pole of a magnet is pulled away from end X of a coil. What pole appears at X, and does the coil attract or repel the magnet?`,
                fig: coilMagnetFig({ face: 'S', motion: 'out', end: 'X' }),
                steps: [
                    R`The coil opposes the change: the magnet is leaving, so the coil tries to hold on to it — it attracts.`,
                    R`To attract an S pole, X must be an N pole.`,
                    R`(Seen from the magnet, the current at X therefore flows counterclockwise.)`,
                ],
                answer: 'X is N; it attracts the magnet',
            },
            {
                title: 'Transformer turns',
                q: R`A doorbell transformer steps 120 V down to 24 V. Its primary coil has 1500 turns. How many turns does the secondary have, and what is the turns ratio?`,
                fig: transformerFig({ p: ['Nₚ = 1500', 'Vₚ = 120 V'], s: ['Nₛ = ?', 'Vₛ = 24 V'], np: 8, ns: 3 }),
                steps: [
                    R`\(\frac{N_s}{N_p}=\frac{V_s}{V_p}=\frac{24}{120}=\frac15\).`,
                    R`\(N_s=1500\times\frac15=300\) turns. The turns ratio \(N_p:N_s\) is \(5:1\), a step-down transformer.`,
                ],
                answer: '300 turns (5 : 1)',
            },
            {
                title: 'Currents and efficiency',
                q: R`A laptop adapter takes 0.6 A from 120 V mains and gives 20 V at 3.0 A. Find its efficiency. What current would an ideal transformer draw from the mains for the same output?`,
                steps: [
                    R`\(P_\text{in}=120\times0.6=72\ \text{W}\); \(P_\text{out}=20\times3.0=60\ \text{W}\).`,
                    R`Efficiency \(=\frac{60}{72}\times100\%\approx83.3\%\).`,
                    R`Ideal: \(V_pI_p=V_sI_s\Rightarrow I_p=\frac{60}{120}=0.5\ \text{A}\).`,
                ],
                answer: '≈ 83.3%; 0.5 A',
            },
            {
                title: 'Transmission losses',
                q: R`A wind farm sends 2 MW to a town through lines with total resistance 5 Ω. Find the power lost in the lines if it is sent at 20 kV, and if it is sent at 100 kV.`,
                steps: [
                    R`At 20 kV: \(I=\frac{2{,}000{,}000}{20{,}000}=100\ \text{A}\); loss \(=100^2\times5=50{,}000\ \text{W}=50\ \text{kW}\) (2.5%).`,
                    R`At 100 kV: \(I=20\ \text{A}\); loss \(=20^2\times5=2000\ \text{W}=2\ \text{kW}\) (0.1%).`,
                    R`5 times the voltage gave \(5^2=25\) times less loss.`,
                ],
                answer: '50 kW and 2 kW',
            },
        ],

        practice: [
            // ── Level 1 ───────────────────────────────────────────────
            {
                id: 'galvanometer', name: 'When is a voltage induced?', level: 1,
                gen(rng) {
                    const sides = rng.pick([['right', 'left'], ['left', 'right']]);
                    const basePole = rng.pick(['N', 'S']), baseIn = rng.bool(0.75);
                    const base = `${baseIn ? 'Pushing' : 'Pulling'} the ${basePole} pole of a magnet ${baseIn ? 'into' : 'out of'} a coil makes the meter flick to the ${sides[0]}.`;
                    const sc = rng.pick([
                        { w: 'the N pole is pushed in', pole: 'N', move: 1, big: 0 }, { w: 'the N pole is pulled out', pole: 'N', move: -1, big: 0 },
                        { w: 'the S pole is pushed in', pole: 'S', move: 1, big: 0 }, { w: 'the S pole is pulled out', pole: 'S', move: -1, big: 0 },
                        { w: 'the magnet is held still inside the coil', zero: true }, { w: 'the magnet and the coil move together at the same speed', zero: true },
                        { w: 'the N pole is pushed in much faster', pole: 'N', move: 1, big: 1 }, { w: 'the S pole is pulled out much faster', pole: 'S', move: -1, big: 1 },
                        { w: 'the N pole is held still and the coil is moved onto it', pole: 'N', move: 1, big: 0 }, { w: 'the S pole is held still and the coil is pulled away from it', pole: 'S', move: -1, big: 0 },
                        { w: 'the N pole is pushed in with a coil of twice as many turns', pole: 'N', move: 1, big: 1 }, { w: 'the S pole is pushed in using a much stronger magnet', pole: 'S', move: 1, big: 1 },
                    ]);
                    if (sc.w.includes(`${basePole} pole is ${baseIn ? 'pushed in' : 'pulled out'}`) && !sc.big && !sc.w.includes('coil')) return this.gen(rng);
                    let right, sol;
                    const choices = [`flicks to the ${sides[0]}`, `flicks to the ${sides[1]}`, 'stays at zero', `flicks further to the ${sides[0]}`, `flicks further to the ${sides[1]}`];
                    let side = null;
                    if (sc.zero) { right = 'stays at zero'; sol = 'There is no relative motion, so the field through the coil does not change: nothing is induced.'; }
                    else {
                        const sgn = (sc.pole === basePole ? 1 : -1) * (sc.move === (baseIn ? 1 : -1) ? 1 : -1);
                        side = sgn > 0 ? sides[0] : sides[1];
                        right = sc.big ? `flicks further to the ${side}` : `flicks to the ${side}`;
                        sol = `Changing the pole reverses the flick; so does changing push ↔ pull. ${sc.pole === basePole ? 'Same pole' : 'Other pole'}, ${sc.move === (baseIn ? 1 : -1) ? 'same motion' : 'opposite motion'}: to the ${side}${sc.big ? ', and bigger because the change is bigger or faster (or there are more turns)' : ''}.`;
                    }
                    const fig = sc.zero || sc.w.includes('coil') ? undefined : coilMagnetFig({ face: sc.pole, motion: sc.move > 0 ? 'in' : 'out' });
                    return mk(R`${base} What does the meter do when ${sc.w}?`, CA.mc(rng, right, choices.filter(c => c !== right).slice(0, 4)), sol, { basePole, baseIn, sides, sc }, fig);
                },
            },
            {
                id: 'induced-bigger', name: 'What changes the induced voltage?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const UP = ['move the magnet faster', 'use a stronger magnet', 'use a coil with more turns', 'put an iron core in the coil', 'use a coil with a bigger area'];
                    const NOT = ['move the magnet more slowly', 'use a coil with fewer turns', 'turn the magnet around and use the other pole', 'pull the magnet out instead of pushing it in', 'hold the magnet still inside the coil', 'use a weaker magnet'];
                    if (kind === 0) {
                        const right = rng.pick(UP);
                        return mk('Which change makes the voltage induced in a coil bigger?', CA.mc(rng, right, rng.sample(NOT, 3)), 'Faster change, a stronger field, more turns, a bigger area or an iron core all give a bigger induced voltage. Reversing the pole or the motion only reverses its direction.', { kind });
                    }
                    if (kind === 1) {   // coils compared
                        for (;;) {
                            const ds = Array.from({ length: 4 }, () => ({ n: rng.pick([50, 100, 150, 200, 300, 400]), v: rng.pick([0.5, 1, 1.5, 2, 3, 4]) }));
                            const p = ds.map(d => d.n * d.v), mx = Math.max(...p);
                            if (p.filter(x => x === mx).length !== 1 || new Set(p).size < 4) continue;
                            const lab = ['A', 'B', 'C', 'D'];
                            return mk(R`The same magnet is pushed into four coils of the same size. ${ds.map((d, j) => `${lab[j]}: ${d.n} turns, magnet moving at ${fmt(d.v)} m/s`).join('; ')}. Which coil has the biggest induced voltage?`,
                                CA.mc(rng, lab[p.indexOf(mx)], lab, { keepOrder: true }), R`The voltage is proportional to (turns × speed): ${ds.map((d, j) => `${lab[j]} ${fmt(p[j])}`).join(', ')}.`, { kind, ds });
                        }
                    }
                    const items = [
                        { q: 'A wire is moved straight along (parallel to) the field lines between two magnet poles. What voltage is induced?', right: 'none — it is not cutting any field lines', wrong: ['a large voltage', 'a voltage that depends only on the wire\'s length', 'a voltage only if the wire is copper'] },
                        { q: 'A coil is connected to a meter but the circuit is broken by an open switch. A magnet is pushed in. What happens?', right: 'a voltage is induced, but no current flows', wrong: ['a current flows, but no voltage is induced', 'nothing at all is induced', 'the magnet is strongly repelled'] },
                        { q: 'Who discovered electromagnetic induction in 1831?', right: 'Michael Faraday', wrong: ['Isaac Newton', 'Hans Christian Oersted', 'Benjamin Franklin'] },
                        { q: 'A magnet is pushed into a coil at a steady speed and then stopped inside it. What does the meter show after the magnet stops?', right: 'zero', wrong: ['a steady reading', 'a reading that grows', 'the same reading as while moving'] },
                        { q: 'Why does a coil with more turns give a bigger induced voltage?', right: 'each turn has its own voltage induced, and they add up in series', wrong: ['the wire is longer, so it has less resistance', 'more turns make the magnet stronger', 'it does not: the turns cancel'] },
                        { q: 'Which of these would NOT induce a voltage in a coil?', right: 'a steady DC current in a nearby coil', wrong: ['switching a nearby electromagnet on', 'spinning a magnet next to the coil', 'an AC current in a nearby coil'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind });
                },
            },
            {
                id: 'transformer-type', name: 'Step-up or step-down?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const np = rng.pick([100, 200, 250, 400, 500, 600, 800, 1000, 1200, 2000]), k = rng.pick([2, 3, 4, 5, 10, 20, 0.5, 0.25, 0.1, 0.2]);
                        const ns = Math.round(np * k);
                        const right = UP_DOWN(np, ns);
                        return mk(R`A transformer has ${np} turns on its primary coil and ${ns} turns on its secondary coil. What kind of transformer is it?`,
                            CA.mc(rng, right, ['step-up', 'step-down', 'neither (1 : 1)'], { keepOrder: true }), R`${ns > np ? 'More' : 'Fewer'} turns on the secondary than the primary: ${right}; the voltage is multiplied by \(\frac{${ns}}{${np}}=${fmt(ns / np)}\).`, { np, ns }, transformerFig({ p: [`Nₚ = ${np}`], s: [`Nₛ = ${ns}`], np: Math.max(2, Math.min(12, Math.round(6 / Math.sqrt(k)))), ns: Math.max(2, Math.min(12, Math.round(6 * Math.sqrt(k)))) }));
                    }
                    if (kind === 1) {
                        const k = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), up = rng.bool();
                        const vp = up ? rng.pick([6, 10, 12, 20, 24, 50, 120]) : rng.pick([120, 240, 480, 600, 1200, 2400]);
                        const vs = up ? vp * k : vp / k;
                        if (!up && !isRound(vs)) return this.gen(rng);
                        const np = up ? rng.pick([50, 100, 200, 250]) : rng.pick([200, 400, 500, 1000]) * k / CA.gcd(k, 10), ns = up ? np * k : np / k;
                        if (!Number.isInteger(ns)) return this.gen(rng);
                        return mk(R`A transformer with ${np} primary turns and ${ns} secondary turns is connected to a ${vp} V AC supply. What is the secondary voltage?`,
                            val(vs, 'V'), R`\(V_s=V_p\times\frac{N_s}{N_p}=${vp}\times\frac{${ns}}{${np}}=${fmt(vs)}\ \text{V}\).`, { np, ns, vp });
                    }
                    const items = [
                        { q: 'Why will a transformer not work with a battery (DC)?', right: 'a steady current makes a steady field, so nothing is induced in the secondary', wrong: ['the battery voltage is too low', 'DC flows too fast through the coils', 'the iron core blocks DC'] },
                        { q: 'What is the iron core of a transformer for?', right: 'it carries the changing magnetic flux from the primary to the secondary', wrong: ['it carries the current from one coil to the other', 'it stores electric charge', 'it makes the transformer heavier so it does not vibrate'] },
                        { q: 'How is electrical energy passed from the primary coil to the secondary coil?', right: 'by a changing magnetic field in the core', wrong: ['through a wire joining the coils', 'by sparks across a gap', 'by heat flowing through the core'] },
                        { q: 'A step-up transformer increases the voltage. What happens to the current in the secondary compared with the primary?', right: 'it is smaller', wrong: ['it is bigger', 'it is the same', 'it becomes DC'] },
                        { q: 'Why is a transformer core made of thin insulated iron sheets (laminations)?', right: 'to reduce energy wasted by eddy currents in the core', wrong: ['to make the transformer step up more', 'so that DC can pass through', 'to make the coils lighter'] },
                        { q: 'What kind of transformer is on a utility pole outside a house?', right: 'step-down (about 7,200 V to 120/240 V)', wrong: ['step-up (120 V to 7,200 V)', 'neither: it only changes AC to DC', 'step-up (to 345 kV)'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind });
                },
            },
            {
                id: 'flux-basic', name: 'Magnetic flux Φ = BA', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const B = rng.pick([0.05, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2]);
                    if (kind === 0) {
                        const a = rng.pick([2, 4, 5, 8, 10, 12, 15, 20]), b = rng.pick([2, 3, 4, 5, 6, 10]);
                        const A = a * b / 1e4, Phi = B * A * 1000;   // mWb
                        return mk(R`A rectangular loop measuring ${a} cm by ${b} cm is held at right angles to a ${fmt(B)} T magnetic field. What is the magnetic flux through it, in milliwebers (mWb)?`,
                            val(Phi, 'mWb'), R`\(A=${a}\times${b}=${a * b}\ \text{cm}^2=${fmt(A)}\ \text{m}^2\). \(\Phi=BA=${fmt(B)}\times${fmt(A)}\) \(=${fmt(Phi / 1000)}\ \text{Wb}=${fmt(Phi)}\ \text{mWb}\).`, { B, A, kind, unit: 'mWb' });
                    }
                    if (kind === 1) {
                        const A = rng.pick([0.01, 0.02, 0.04, 0.05, 0.1, 0.2, 0.25, 0.5]), Phi = B * A;
                        const inmWb = Phi < 0.1;
                        return mk(R`A coil of area ${fmt(A)} m² faces a ${fmt(B)} T magnetic field (the field is at right angles to the coil). Find the flux through it, in ${inmWb ? 'mWb' : 'Wb'}.`,
                            val(inmWb ? Phi * 1000 : Phi, inmWb ? 'mWb' : 'Wb'), R`\(\Phi=BA=${fmt(B)}\times${fmt(A)}=${fmt(Phi)}\ \text{Wb}\)${inmWb ? R`\(=${fmt(Phi * 1000)}\ \text{mWb}\)` : ''}.`, { B, A, kind, unit: inmWb ? 'mWb' : 'Wb' });
                    }
                    const Acm = rng.pick([10, 20, 25, 40, 50, 100, 200]), A = Acm / 1e4, Phi = B * A * 1000;
                    return mk(R`The flux through a loop of area ${Acm} cm² at right angles to a uniform field is ${fmt(Phi)} mWb. What is the field strength, in tesla?`,
                        val(B, 'T'), R`\(B=\frac{\Phi}{A}=\frac{${fmt(Phi / 1000)}}{${fmt(A)}}=${fmt(B)}\ \text{T}\) (remember \(${Acm}\ \text{cm}^2=${fmt(A)}\ \text{m}^2\)).`, { Phi: Phi / 1000, A, kind, find: 'B' });
                },
            },
            // ── Level 2 ───────────────────────────────────────────────
            {
                id: 'faraday-emf', name: "Faraday's law", level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const N = rng.pick([50, 100, 150, 200, 250, 400, 500, 1000]);
                    const t = rng.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 2]);
                    const ttxt = t < 0.1 ? `${fmt(t * 1000)} ms` : `${fmt(t)} s`;
                    if (kind === 0) {
                        const Acm = rng.pick([10, 20, 25, 40, 50, 80, 100]), A = Acm / 1e4;
                        const B1 = rng.pick([0, 0.1, 0.2, 0.3, 0.5]), B2 = B1 + rng.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6]);
                        const rise = rng.bool();
                        const emf = N * (B2 - B1) * A / t;
                        if (emf < 0.05 || emf > 500) return this.gen(rng);
                        const inmV = emf < 1;
                        return mk(R`A ${N}-turn coil of area ${Acm} cm² sits at right angles to a magnetic field. The field ${rise ? `rises from ${fmt(B1)} T to ${fmt(B2)} T` : `falls from ${fmt(B2)} T to ${fmt(B1)} T`} in ${ttxt}. Find the average induced voltage, in ${inmV ? 'millivolts (mV)' : 'volts'}.${sf(inmV ? emf * 1000 : emf)}`,
                            val(inmV ? emf * 1000 : emf, inmV ? 'mV' : 'V'), R`\(\Delta\Phi=${fmt(B2 - B1)}\times${fmt(A)}=${fmt((B2 - B1) * A)}\ \text{Wb}\); \(\varepsilon=N\frac{\Delta\Phi}{\Delta t}=${N}\times\frac{${fmt((B2 - B1) * A)}}{${fmt(t)}}=${fmt(emf)}\ \text{V}\).`, { N, A, dB: B2 - B1, t, unit: inmV ? 'mV' : 'V' });
                    }
                    if (kind === 1) {
                        const dPhi = rng.pick([0.5, 1, 2, 3, 4, 5, 8, 10]);   // mWb
                        const emf = N * dPhi / 1000 / t;
                        if (emf < 0.1 || emf > 500) return this.gen(rng);
                        return mk(R`The magnetic flux through each turn of a ${N}-turn coil changes by ${fmt(dPhi)} mWb in ${ttxt}. What average voltage is induced?${sf(emf)}`,
                            val(emf, 'V'), R`\(\varepsilon=N\frac{\Delta\Phi}{\Delta t}=${N}\times\frac{${fmt(dPhi / 1000)}}{${fmt(t)}}=${fmt(emf)}\ \text{V}\).`, { N, dPhi: dPhi / 1000, t });
                    }
                    // find N or time
                    const dPhi = rng.pick([1, 2, 4, 5, 10]), emf = N * dPhi / 1000 / t;
                    if (emf < 0.5 || emf > 500 || !isRound(emf)) return this.gen(rng);
                    if (rng.bool()) return mk(R`A flux change of ${dPhi} mWb in ${ttxt} induces an average of ${fmt(emf)} V in a coil. How many turns does the coil have?`,
                        CA.num(N), R`\(N=\frac{\varepsilon\,\Delta t}{\Delta\Phi}=\frac{${fmt(emf)}\times${fmt(t)}}{${fmt(dPhi / 1000)}}=${N}\).`, { emf, dPhi: dPhi / 1000, t, find: 'N' });
                    return mk(R`The flux through a ${N}-turn coil changes by ${dPhi} mWb, inducing an average of ${fmt(emf)} V. How long did the change take, in ${t < 0.1 ? 'milliseconds' : 'seconds'}?`,
                        val(t < 0.1 ? t * 1000 : t, t < 0.1 ? 'ms' : 's'), R`\(\Delta t=\frac{N\,\Delta\Phi}{\varepsilon}=\frac{${N}\times${fmt(dPhi / 1000)}}{${fmt(emf)}}=${fmt(t)}\ \text{s}\).`, { emf, dPhi: dPhi / 1000, N, find: 't', unit: t < 0.1 ? 'ms' : 's' });
                },
            },
            {
                id: 'lenz', name: "Lenz's law", level: 2,
                gen(rng) {
                    if (rng.bool(0.75)) {
                        const face = rng.pick(['N', 'S']), motion = rng.pick(['in', 'out']), end = rng.pick(['X', 'P', 'A', 'Q']);
                        const atX = motion === 'in' ? face : other(face);     // the induced pole opposes the change
                        const ask = rng.pick(['pole', 'force', 'current']);
                        const mv = motion === 'in' ? 'pushed toward' : 'pulled away from';
                        const fig = coilMagnetFig({ face, motion, end });
                        const why = motion === 'in' ? `The coil opposes the approach, so end ${end} repels the magnet: it becomes ${atX}, the same as the approaching ${face} pole.`
                            : `The coil opposes the magnet leaving, so end ${end} attracts it: it becomes ${atX}, the opposite of the departing ${face} pole.`;
                        if (ask === 'pole') return mk(R`The ${face} pole of a magnet is ${mv} end ${end} of a coil. What magnetic pole is induced at end ${end}?`,
                            CA.mc(rng, `${atX === 'N' ? 'a north' : 'a south'} pole`, ['a north pole', 'a south pole', 'no pole, because the coil is not a magnet'], { keepOrder: true }), why, { face, motion, ask, atX }, fig);
                        if (ask === 'force') {
                            const right = motion === 'in' ? 'it repels the magnet (pushes it back)' : 'it attracts the magnet (pulls it back)';
                            return mk(R`The ${face} pole of a magnet is ${mv} end ${end} of a coil connected to a meter. What force does the coil exert on the magnet?`,
                                CA.mc(rng, right, ['it repels the magnet (pushes it back)', 'it attracts the magnet (pulls it back)', 'no force: copper is not magnetic'], { keepOrder: true }), why, { face, motion, ask }, fig);
                        }
                        const right = atX === 'N' ? 'counterclockwise' : 'clockwise';
                        return mk(R`The ${face} pole of a magnet is ${mv} end ${end} of a coil. Looking at end ${end} from the magnet's side, which way does the induced current flow around the coil?`,
                            CA.mc(rng, right, ['clockwise', 'counterclockwise', 'no current flows'], { keepOrder: true }), why + ` Counterclockwise current (seen from that end) makes a north pole, clockwise a south pole: ${right}.`, { face, motion, ask, atX }, fig);
                    }
                    const items = [
                        { q: 'A strong magnet is dropped down a vertical copper pipe. What happens?', right: 'it falls much more slowly than outside the pipe', wrong: ['it sticks to the pipe', 'it falls faster than outside the pipe', 'it falls exactly as outside the pipe, because copper is not magnetic'] },
                        { q: "Lenz's law is a consequence of which principle?", right: 'conservation of energy', wrong: ['conservation of charge only', "Newton's law of gravity", "Ohm's law"] },
                        { q: 'Why is it harder to turn a generator when a lamp is connected to it than when nothing is connected?', right: 'the induced current produces a force that opposes the motion', wrong: ['the lamp makes the magnet heavier', 'the wires get stiffer', 'it is not harder'] },
                        { q: 'Some roller coasters stop using magnets and metal fins, with no parts touching. How does this braking work?', right: 'eddy currents induced in the fins oppose their motion', wrong: ['the magnets are glued to the fins', 'static electricity holds the cars', 'air pressure builds up between the magnets'] },
                        { q: "An aluminum ring sits on top of an electromagnet's iron core. When the current is switched on, the ring jumps up. Why?", right: 'the induced current in the ring makes it repel the growing field', wrong: ['aluminum is attracted to magnets', 'the ring gets hot and expands', 'the iron core pushes it with static charge'] },
                        { q: 'A coil is cut so that it no longer forms a complete loop. A magnet is pushed toward it. Is there a force opposing the magnet?', right: 'no — a voltage is induced but no current flows, so there is no opposing field', wrong: ['yes, exactly the same as before', 'yes, but it attracts instead', 'the magnet is pulled in faster'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            {
                id: 'transformer-equation', name: 'The transformer equation', level: 2,
                gen(rng) {
                    for (;;) {
                        const np = rng.pick([100, 120, 150, 200, 240, 250, 300, 400, 500, 600, 800, 1000, 1200, 1500, 2000, 2400, 3000]);
                        const ns = rng.pick([20, 25, 40, 50, 60, 75, 100, 150, 200, 250, 500, 1000, 2000, 4000, 5000, 6000]);
                        if (ns === np) continue;
                        const vp = rng.pick([6, 12, 24, 120, 120, 240, 480, 2400]);
                        const vs = vp * ns / np;
                        if (!isRound(vs) || vs < 1 || vs > 50000) continue;
                        const find = rng.pick(['vs', 'vp', 'ns', 'np']);
                        const dev = rng.pick(['A transformer', 'A transformer in a lab', 'A transformer in a power adapter', 'A transformer used in a science fair project', 'An ideal transformer']);
                        const r = R`\(\frac{V_s}{V_p}=\frac{N_s}{N_p}\)`;
                        const fig = transformerFig({ p: [`Nₚ = ${find === 'np' ? '?' : fmt(np)}`, `Vₚ = ${find === 'vp' ? '?' : fmt(vp) + ' V'}`], s: [`Nₛ = ${find === 'ns' ? '?' : fmt(ns)}`, `Vₛ = ${find === 'vs' ? '?' : fmt(vs) + ' V'}`], np: ns > np ? 4 : 9, ns: ns > np ? 9 : 4 });
                        if (find === 'vs') return mk(R`${dev} has ${fmt(np)} turns on the primary and ${fmt(ns)} on the secondary. The primary is connected to ${fmt(vp)} V AC. Find the secondary voltage.`, val(vs, 'V'), R`${r}: \(V_s=${tn(vp)}\times\frac{${tn(ns)}}{${tn(np)}}=${tn(vs)}\ \text{V}\).`, { np, ns, vp, find }, fig);
                        if (find === 'vp') return mk(R`${dev} gives ${fmt(vs)} V across its ${fmt(ns)}-turn secondary. Its primary has ${fmt(np)} turns. What is the primary voltage?`, val(vp, 'V'), R`${r}: \(V_p=${tn(vs)}\times\frac{${tn(np)}}{${tn(ns)}}=${tn(vp)}\ \text{V}\).`, { np, ns, vs, find }, fig);
                        if (find === 'ns') return mk(R`${dev} changes ${fmt(vp)} V into ${fmt(vs)} V. Its primary has ${fmt(np)} turns. How many turns are on the secondary?`, CA.num(ns), R`${r}: \(N_s=${tn(np)}\times\frac{${tn(vs)}}{${tn(vp)}}=${tn(ns)}\) turns.`, { np, vp, vs, find }, fig);
                        return mk(R`${dev} changes ${fmt(vp)} V into ${fmt(vs)} V. Its secondary has ${fmt(ns)} turns. How many turns are on the primary?`, CA.num(np), R`${r}: \(N_p=${tn(ns)}\times\frac{${tn(vp)}}{${tn(vs)}}=${tn(np)}\) turns.`, { ns, vp, vs, find }, fig);
                    }
                },
            },
            {
                id: 'transformer-power', name: 'Ideal transformer: currents', level: 2,
                gen(rng) {
                    for (;;) {
                        const vp = rng.pick([120, 240, 480, 2400, 12]), k = rng.pick([2, 4, 5, 10, 20, 24, 40, 0.5, 0.1, 0.05]);
                        const vs = vp * k;
                        if (!isRound(vs) || vs < 3) continue;
                        const Is = rng.pick([0.2, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 10]);
                        const P = vs * Is, Ip = P / vp;
                        if (!isRound(Ip) || Ip < 0.01) continue;
                        const kind = rng.int(0, 2);
                        if (kind === 0) return mk(R`An ideal transformer has ${fmt(vp)} V across its primary and ${fmt(vs)} V across its secondary. The secondary current is ${fmt(Is)} A. Find the primary current.`,
                            val(Ip, 'A'), R`\(V_pI_p=V_sI_s\Rightarrow I_p=\frac{${tn(vs)}\times${fmt(Is)}}{${tn(vp)}}=${fmt(Ip)}\ \text{A}\).`, { vp, vs, Is, find: 'Ip' });
                        if (kind === 1) return mk(R`An ideal transformer draws ${fmt(Ip)} A from a ${fmt(vp)} V supply and gives ${fmt(vs)} V at its secondary. What current flows in the secondary?`,
                            val(Is, 'A'), R`\(I_s=\frac{V_pI_p}{V_s}=\frac{${tn(vp)}\times${fmt(Ip)}}{${tn(vs)}}=${fmt(Is)}\ \text{A}\).`, { vp, vs, Ip, find: 'Is' });
                        const dev = rng.pick(DEVICES);
                        const vs2 = dev.vs, Is2 = rng.pick([0.5, 1, 2, 2.5, 3, 4, 5]), P2 = vs2 * Is2, Ip2 = P2 / 120;
                        if (!isRound(Ip2 * 10)) continue;
                        return mk(R`A ${dev.name} (an ideal transformer) is plugged into 120 V mains and supplies ${vs2} V at ${fmt(Is2)} A. What current does it draw from the mains, in milliamps?`,
                            val(Ip2 * 1000, 'mA'), R`\(P=${vs2}\times${fmt(Is2)}=${fmt(P2)}\ \text{W}\), so \(I_p=\frac{${fmt(P2)}}{120}=${fmt(Ip2)}\ \text{A}=${fmt(Ip2 * 1000)}\ \text{mA}\).`, { vp: 120, vs: vs2, Is: Is2, find: 'Ip-mA' });
                    }
                },
            },
            {
                id: 'efficiency', name: 'Transformer efficiency', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const eff = rng.pick([75, 80, 85, 88, 90, 92, 94, 95, 96, 98]);
                        if (kind === 0) {
                            const vp = rng.pick([120, 240, 480]), Ip = rng.pick([0.25, 0.5, 1, 2, 2.5, 4, 5, 10]);
                            const Pin = vp * Ip, Pout = Pin * eff / 100;
                            const vs = rng.pick([6, 9, 12, 20, 24, 48]), Is = Pout / vs;
                            if (!Number.isInteger(CA.round(Is * 10, 6)) || Is <= 0) continue;
                            return mk(R`A transformer takes ${fmt(Ip)} A from a ${vp} V supply. Its secondary delivers ${fmt(Is)} A at ${vs} V. What is its efficiency, in percent?`,
                                CA.num(eff, '%'), R`\(P_\text{in}=${vp}\times${fmt(Ip)}=${fmt(Pin)}\ \text{W}\), \(P_\text{out}=${vs}\times${fmt(Is)}=${fmt(Pout)}\ \text{W}\); efficiency \(=\frac{${fmt(Pout)}}{${fmt(Pin)}}\times100\%=${eff}\%\).`, { vp, Ip, vs, Is, kind });
                        }
                        if (kind === 1) {
                            const Pin = rng.pick([50, 60, 80, 100, 200, 250, 400, 500, 1000, 2000]), Pout = Pin * eff / 100;
                            if (!isRound(Pout)) continue;
                            const askLoss = rng.bool();
                            return mk(R`A transformer is ${eff}% efficient and takes in ${fmt(Pin)} W. ${askLoss ? 'How much power is wasted as heat' : 'How much power does it deliver'}, in watts?`,
                                val(askLoss ? Pin - Pout : Pout, 'W'), R`\(P_\text{out}=${eff}\%\times${fmt(Pin)}=${fmt(Pout)}\ \text{W}\)${askLoss ? R`; wasted \(=${fmt(Pin)}-${fmt(Pout)}=${fmt(Pin - Pout)}\ \text{W}\)` : ''}.`, { Pin, eff, askLoss, kind });
                        }
                        const vs = rng.pick([6, 12, 24, 48]), Is = rng.pick([1, 2, 2.5, 3, 4, 5, 10]), vp = rng.pick([120, 240]);
                        const Pout = vs * Is, Pin = Pout * 100 / eff, Ip = Pin / vp;
                        if (!isRound(Ip)) continue;
                        return mk(R`${an(eff, 1)} ${eff}% efficient transformer supplies ${vs} V at ${fmt(Is)} A to a load. It is connected to ${vp} V mains. What current does it draw from the mains?`,
                            val(Ip, 'A'), R`\(P_\text{out}=${vs}\times${fmt(Is)}=${fmt(Pout)}\ \text{W}\); \(P_\text{in}=\frac{${fmt(Pout)}}{${fmt(eff / 100)}}=${fmt(Pin)}\ \text{W}\); \(I_p=\frac{${fmt(Pin)}}{${vp}}=${fmt(Ip)}\ \text{A}\).`, { vs, Is, vp, eff, kind });
                    }
                },
            },
            {
                id: 'generator-ac', name: 'Generators and AC output', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {   // pick the new graph
                        const ch = rng.pick([
                            { w: 'spun twice as fast', a: 2, f: 2 }, { w: 'spun half as fast', a: 0.5, f: 0.5 },
                            { w: 'rewound with twice as many turns (same speed)', a: 2, f: 1 }, { w: 'used with magnets twice as strong (same speed)', a: 2, f: 1 },
                            { w: 'rewound with half as many turns (same speed)', a: 0.5, f: 1 },
                        ]);
                        const a0 = 1, c0 = ch.f === 0.5 ? 2 : rng.pick([1, 1.5]);
                        const k = ch.f !== 1 ? ch.f : (ch.a > 1 ? 2 : 0.5);   // the factor the wrong options play with
                        const right = [ch.a, ch.f];
                        const wrong = [[1, k], [k, 1], [1 / k, k], [k, 1 / k], [1, 1 / k], [ch.a, 1 / k]].filter((o, i, all) => !(o[0] === right[0] && o[1] === right[1]) && all.findIndex(p => p[0] === o[0] && p[1] === o[1]) === i);
                        const picks = rng.shuffle([right, ...rng.sample(wrong, 3)]);
                        const L = 'ABCD'[picks.indexOf(right)];
                        return mk(R`The top graph shows the output voltage of a simple AC generator. The generator is then ${ch.w}. Which graph (same scales) shows the new output?`,
                            CA.mc(rng, L, ['A', 'B', 'C', 'D'], { keepOrder: true }), R`${ch.f !== 1 ? `Spinning ${ch.f > 1 ? 'faster' : 'slower'} changes both the frequency (×${fmt(ch.f)}) and the peak voltage (×${fmt(ch.a)}), because the flux changes ${ch.f > 1 ? 'faster' : 'more slowly'}.` : `At the same speed the frequency is unchanged; the peak voltage is multiplied by ${fmt(ch.a)}.`} That is graph ${L}.`,
                            { kind, ch, a0, c0 }, graphChoiceFig(a0 * 1, c0, picks.map(o => [a0 * o[0], c0 * o[1]])));
                    }
                    if (kind === 1) {
                        const rpm = rng.pick([600, 1200, 1500, 1800, 2400, 3000, 3600, 4800, 7200]), poles = rng.pick([1, 1, 1, 2]);
                        const f = rpm / 60 * poles;
                        return mk(R`The coil of a simple ${poles === 1 ? 'AC generator' : 'generator whose coil passes two pairs of poles each turn (two cycles per turn)'} spins at ${fmt(rpm)} revolutions per minute. What is the frequency of its output?`,
                            val(f, 'Hz'), R`\(${fmt(rpm)}\div60=${fmt(rpm / 60)}\) revolutions per second${poles === 2 ? ', and 2 cycles per revolution' : ', and one cycle per revolution'}: \(${fmt(f)}\ \text{Hz}\).`, { rpm, poles, kind });
                    }
                    const items = [
                        { q: 'What is the difference between slip rings and a split-ring commutator on a generator?', right: 'slip rings give AC output; a commutator gives one-way (DC) output', wrong: ['slip rings give DC; a commutator gives AC', 'there is no difference', 'slip rings make the coil spin faster'] },
                        { q: 'When is the voltage from a spinning generator coil biggest?', right: 'when the coil sides move straight across the field lines (coil plane parallel to the field)', wrong: ['when the coil faces the poles (coil plane at right angles to the field)', 'when the coil is stopped', 'it is the same at every position'] },
                        { q: 'When is the voltage from a spinning generator coil zero?', right: 'when the coil faces the poles and its sides move along the field lines', wrong: ['when the coil plane is parallel to the field', 'never', 'when it spins fastest'] },
                        { q: 'What does a power station turbine do?', right: 'it spins the generator, using steam, water or wind', wrong: ['it stores electricity', 'it steps up the voltage', 'it changes AC into DC'] },
                        { q: 'Which energy change happens in a generator?', right: 'kinetic (movement) energy → electrical energy', wrong: ['electrical energy → kinetic energy', 'chemical energy → electrical energy', 'light → electrical energy'] },
                        { q: 'A bicycle dynamo lights a lamp. What happens when the cyclist rides faster?', right: 'the lamp gets brighter', wrong: ['the lamp gets dimmer', 'nothing changes', 'the lamp goes out'] },
                        { q: 'A generator and a motor are built in almost the same way. What is the main difference?', right: 'a motor turns electricity into motion; a generator turns motion into electricity', wrong: ['a generator has no magnet', 'a motor has no coil', 'there is no difference at all'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            {
                id: 'transmission-loss', name: 'Power lost in transmission lines', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const P = rng.pick([10, 20, 40, 50, 100, 200, 500]) * 1000;            // W
                        const Rl = rng.pick([0.5, 1, 2, 4, 5, 8, 10]);
                        const V1 = rng.pick([500, 1000, 2000, 2500, 5000, 10000]);
                        const I1 = P / V1, L1 = I1 * I1 * Rl;
                        if (!isRound(I1)) continue;
                        if (kind === 0) {
                            if (L1 >= P) continue;
                            const kW = L1 >= 1000;
                            return mk(R`A generator sends ${fmt(P / 1000)} kW at ${fmt(V1)} V along lines with a total resistance of ${fmt(Rl)} Ω. How much power is lost in the lines, in ${kW ? 'kW' : 'W'}?`,
                                val(kW ? L1 / 1000 : L1, kW ? 'kW' : 'W'), R`\(I=\frac{P}{V}=\frac{${tn(P)}}{${tn(V1)}}=${fmt(I1)}\ \text{A}\); loss \(=I^2R=${fmt(I1)}^2\times${fmt(Rl)}=${tn(L1)}\ \text{W}\).`, { P, V: V1, R: Rl, kind, unit: kW ? 'kW' : 'W' });
                        }
                        if (kind === 1) {
                            const k = rng.pick([2, 4, 5, 10, 20]);
                            return mk(R`A power line's voltage is raised from ${fmt(V1)} V to ${fmt(V1 * k)} V, sending the same power through the same wires. By what factor is the power lost in the wires divided?`,
                                CA.num(k * k), R`The current falls ${k} times, and the loss \(I^2R\) falls \(${k}^2=${k * k}\) times.`, { k, kind });
                        }
                        const V2 = V1 * rng.pick([2, 5, 10]), I2 = P / V2, L2 = I2 * I2 * Rl;
                        if (L1 >= P || !isRound(L1 - L2)) continue;
                        return mk(R`${fmt(P / 1000)} kW is sent through lines of total resistance ${fmt(Rl)} Ω. How many watts of loss are saved by sending it at ${fmt(V2)} V instead of ${fmt(V1)} V?`,
                            val(L1 - L2, 'W'), R`At ${fmt(V1)} V: \(I=${fmt(I1)}\ \text{A}\), loss \(=${tn(L1)}\ \text{W}\). At ${fmt(V2)} V: \(I=${fmt(I2)}\ \text{A}\), loss \(=${tn(L2)}\ \text{W}\). Saved: \(${tn(L1 - L2)}\ \text{W}\).`, { P, V1, V2, R: Rl, kind });
                    }
                },
            },
            // ── Level 3 ───────────────────────────────────────────────
            {
                id: 'transmission-multi', name: 'Transmission problems, several steps', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    for (;;) {
                        const PMW = rng.pick([1, 2, 4, 5, 10, 20, 50]), P = PMW * 1e6;
                        const VkV = rng.pick([10, 20, 25, 50, 100, 110, 200, 250, 400]), V = VkV * 1000;
                        const Rl = rng.pick([1, 2, 4, 5, 8, 10, 20]);
                        const I = P / V, loss = I * I * Rl, pct = loss / P * 100;
                        if (!isRound(I) || pct > 30 || pct < 0.1 || !isRound(pct) || !isRound((P - loss) / 1e6) || !isRound(loss / 1000)) continue;
                        const who = rng.pick(['A power station', 'A wind farm', 'A hydroelectric dam', 'A solar farm', 'A gas-fired plant']);
                        if (kind === 0) return mk(R`${who} sends ${PMW} MW at ${VkV} kV through transmission lines with a total resistance of ${Rl} Ω. What percentage of the power is lost in the lines?`,
                            val(pct, '%'), R`\(I=\frac{${tn(P)}}{${tn(V)}}=${fmt(I)}\ \text{A}\); loss \(=${fmt(I)}^2\times${Rl}=${tn(loss)}\ \text{W}\); \(\frac{${tn(loss)}}{${tn(P)}}\times100\%=${fmt(sig(pct, 4))}\%\).`, { P, V, R: Rl, kind });
                        if (kind === 1) return mk(R`${who} sends ${PMW} MW at ${VkV} kV through lines with total resistance ${Rl} Ω. How much power reaches the far end, in MW?`,
                            val((P - loss) / 1e6, 'MW'), R`\(I=${fmt(I)}\ \text{A}\); loss \(=${fmt(I)}^2\times${Rl}=${tn(loss)}\ \text{W}=${fmt(loss / 1e6)}\ \text{MW}\); delivered \(=${PMW}-${fmt(loss / 1e6)}=${fmt((P - loss) / 1e6)}\ \text{MW}\).`, { P, V, R: Rl, kind });
                        if (kind === 2) {
                            const drop = I * Rl;
                            return mk(R`${who} sends ${PMW} MW at ${VkV} kV through lines with total resistance ${Rl} Ω. What is the voltage at the far end of the lines, in kV?`,
                                val((V - drop) / 1000, 'kV'), R`\(I=${fmt(I)}\ \text{A}\); the lines take \(IR=${fmt(I)}\times${Rl}=${tn(drop)}\ \text{V}\); the far end gets \(${tn(V)}-${tn(drop)}=${tn(V - drop)}\ \text{V}=${fmt((V - drop) / 1000)}\ \text{kV}\).`, { P, V, R: Rl, kind });
                        }
                        // generator voltage stepped up: find turns ratio and line current
                        const Vg = rng.pick([10, 20, 25]) * 1000;
                        if (V <= Vg || !Number.isInteger(V / Vg * 10)) continue;
                        const ratio = V / Vg;
                        return mk(R`${who} generates ${PMW} MW at ${fmt(Vg / 1000)} kV. A step-up transformer raises this to ${VkV} kV for lines of total resistance ${Rl} Ω. Assuming an ideal transformer, find the power lost in the lines, in kW.`,
                            val(loss / 1000, 'kW'), R`Line current \(I=\frac{${tn(P)}}{${tn(V)}}=${fmt(I)}\ \text{A}\) (it would be \(${tn(P / Vg)}\ \text{A}\) without the transformer, which steps up ×${fmt(ratio)}). Loss \(=${fmt(I)}^2\times${Rl}=${tn(loss)}\ \text{W}=${fmt(loss / 1000)}\ \text{kW}\).`, { P, V, R: Rl, kind });
                    }
                },
            },
            {
                id: 'turns-needed', name: 'Designing a transformer', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    for (;;) {
                        if (kind === 0) {
                            const dev = rng.pick(DEVICES), np = rng.pick([480, 600, 720, 960, 1200, 1440, 1800, 2400, 3000, 3600]);
                            const ns = np * dev.vs / 120;
                            if (!Number.isInteger(ns)) continue;
                            return mk(R`A ${dev.name} must give ${dev.vs} V from 120 V mains. Its primary coil has ${fmt(np)} turns. How many turns are needed on the secondary?`,
                                CA.num(ns), R`\(N_s=N_p\times\frac{V_s}{V_p}=${tn(np)}\times\frac{${dev.vs}}{120}=${ns}\) turns.`, { np, vs: dev.vs, vp: 120, kind });
                        }
                        if (kind === 1) {   // pole transformer
                            const vp = rng.pick([7200, 12000, 13800, 4800, 2400]), ns = rng.pick([20, 25, 30, 40, 50, 60, 100]);
                            const np = ns * vp / 240;
                            if (!Number.isInteger(np)) continue;
                            return mk(R`A pole transformer steps ${fmt(vp)} V down to 240 V for a group of houses. Its secondary has ${ns} turns. How many turns does the primary have?`,
                                CA.num(np), R`\(N_p=N_s\times\frac{V_p}{V_s}=${ns}\times\frac{${tn(vp)}}{240}=${tn(np)}\) turns.`, { ns, vp, vs: 240, kind });
                        }
                        if (kind === 2) {   // turns + current, ideal
                            const vp = 120, vs = rng.pick([6, 12, 24, 30, 40]), np = rng.pick([600, 900, 1200, 1500, 2400]), P = rng.pick([12, 24, 36, 48, 60, 72, 120]);
                            const ns = np * vs / vp, Is = P / vs, Ip = P / vp;
                            if (!Number.isInteger(ns) || !isRound(Is)) continue;
                            const askIs = rng.bool();
                            return mk(R`An ideal transformer with ${np} primary turns and ${ns} secondary turns is connected to 120 V mains and powers a ${P} W device. Find the current in the ${askIs ? 'secondary' : 'primary'} coil.`,
                                val(askIs ? Is : Ip, 'A'), R`\(V_s=120\times\frac{${ns}}{${np}}=${fmt(vs)}\ \text{V}\). ${askIs ? R`\(I_s=\frac{P}{V_s}=\frac{${P}}{${fmt(vs)}}=${fmt(Is)}\ \text{A}\).` : R`\(I_p=\frac{P}{V_p}=\frac{${P}}{120}=${fmt(Ip)}\ \text{A}\) (the same power flows in as out).`}`, { np, ns, vp, P, askIs, kind });
                        }
                        // two stages
                        const v1 = rng.pick([24000, 25000, 20000]), r1 = rng.pick([10, 16, 20]), r2 = rng.pick([20, 25, 40, 50, 100]);
                        const v2 = v1 * r1, v3 = v2 / r2;
                        if (!isRound(v3)) continue;
                        return mk(R`A generator's ${fmt(v1)} V output goes through a step-up transformer with turns ratio 1 : ${r1}, along the lines, then through a step-down transformer with turns ratio ${r2} : 1. Ignoring losses, what is the final voltage, in kV?`,
                            val(v3 / 1000, 'kV'), R`After step-up: \(${tn(v1)}\times${r1}=${tn(v2)}\ \text{V}\). After step-down: \(${tn(v2)}\div${r2}=${tn(v3)}\ \text{V}=${fmt(v3 / 1000)}\ \text{kV}\).`, { v1, r1, r2, kind });
                    }
                },
            },
            {
                id: 'faraday-advanced', name: 'Induction: harder problems', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    for (;;) {
                        if (kind === 0) {   // flipped coil
                            const N = rng.pick([50, 100, 200, 250, 400, 500]), Acm = rng.pick([20, 25, 40, 50, 100]), B = rng.pick([0.05, 0.1, 0.2, 0.4, 0.5]), t = rng.pick([0.05, 0.1, 0.2, 0.25, 0.5]);
                            const emf = N * 2 * B * Acm / 1e4 / t;
                            if (emf < 0.1 || emf > 200) continue;
                            return mk(R`A ${N}-turn coil of area ${Acm} cm² faces a uniform ${fmt(B)} T field (the field is at right angles to the coil). It is flipped over (turned through 180°) in ${fmt(t)} s. Find the average induced voltage.${sf(emf)}`,
                                val(emf, 'V'), R`The flux goes from \(+BA\) to \(-BA\): \(\Delta\Phi=2BA=2\times${fmt(B)}\times${fmt(Acm / 1e4)}=${fmt(2 * B * Acm / 1e4)}\ \text{Wb}\). \(\varepsilon=${N}\times\frac{${fmt(2 * B * Acm / 1e4)}}{${fmt(t)}}=${fmt(emf)}\ \text{V}\).`, { N, A: Acm / 1e4, B, t, kind });
                        }
                        if (kind === 1) {   // induced current
                            const N = rng.pick([100, 200, 250, 500]), dPhi = rng.pick([1, 2, 3, 4, 6]) / 1000, t = rng.pick([0.1, 0.2, 0.25, 0.5]), Rc = rng.pick([2, 4, 5, 8, 10, 20, 25]);
                            const emf = N * dPhi / t, I = emf / Rc * 1000;
                            if (!isRound(I) || I < 10) continue;
                            return mk(R`The flux through a ${N}-turn coil changes steadily by ${fmt(dPhi * 1000)} mWb in ${fmt(t)} s. The coil is part of a circuit with total resistance ${Rc} Ω. What current flows, in mA?`,
                                val(I, 'mA'), R`\(\varepsilon=${N}\times\frac{${fmt(dPhi)}}{${fmt(t)}}=${fmt(emf)}\ \text{V}\); \(I=\frac{\varepsilon}{R}=\frac{${fmt(emf)}}{${Rc}}=${fmt(I / 1000)}\ \text{A}=${fmt(I)}\ \text{mA}\).`, { N, dPhi, t, R: Rc, kind });
                        }
                        if (kind === 2) {   // moving rod
                            const B = rng.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8]), Lcm = rng.pick([10, 20, 25, 40, 50, 80, 100]), v = rng.pick([2, 3, 4, 5, 6, 8, 10]);
                            const emf = B * Lcm / 100 * v, Rr = rng.pick([0.5, 1, 2, 4, 5]);
                            const askI = rng.bool();
                            const val0 = askI ? emf / Rr : emf;
                            if (!isRound(val0)) continue;
                            return mk(R`A metal rod ${Lcm} cm long slides at ${v} m/s along two rails, cutting at right angles across a ${fmt(B)} T field. ${askI ? `The rails are joined by a ${fmt(Rr)} Ω resistor. What current flows?` : 'What voltage is induced across the rod?'}`,
                                askI ? val(val0, 'A') : val(val0, 'V'), R`\(\varepsilon=BLv=${fmt(B)}\times${fmt(Lcm / 100)}\times${v}=${fmt(emf)}\ \text{V}\)${askI ? R`; \(I=\frac{${fmt(emf)}}{${fmt(Rr)}}=${fmt(val0)}\ \text{A}\)` : ''}.`, { B, L: Lcm / 100, v, R: Rr, askI, kind });
                        }
                        // field changing at a steady rate
                        const N = rng.pick([20, 50, 100, 200]), side = rng.pick([5, 10, 20, 25, 30]), rate = rng.pick([0.02, 0.05, 0.1, 0.2, 0.5]);
                        const emf = N * rate * side * side / 1e4;
                        const inmV = emf < 1;
                        return mk(R`A square coil of ${N} turns, ${side} cm on each side, sits at right angles to a magnetic field that is increasing steadily at ${fmt(rate)} T/s. What voltage is induced, in ${inmV ? 'mV' : 'V'}?${sf(inmV ? emf * 1000 : emf)}`,
                            val(inmV ? emf * 1000 : emf, inmV ? 'mV' : 'V'), R`\(A=${fmt(side / 100)}^2=${fmt(side * side / 1e4)}\ \text{m}^2\); \(\varepsilon=NA\frac{\Delta B}{\Delta t}=${N}\times${fmt(side * side / 1e4)}\times${fmt(rate)}=${fmt(emf)}\ \text{V}\).`, { N, A: side * side / 1e4, rate, kind, unit: inmV ? 'mV' : 'V' });
                    }
                },
            },
        ],

        assignment: [
            ['galvanometer', 4], ['induced-bigger', 4], ['transformer-type', 4], ['flux-basic', 3],
            ['faraday-emf', 4], ['lenz', 4], ['transformer-equation', 3], ['transformer-power', 3], ['efficiency', 3], ['generator-ac', 3], ['transmission-loss', 3],
            ['transmission-multi', 4], ['turns-needed', 4], ['faraday-advanced', 4],
        ],
    };

    // Tag each problem with its sub-type so one sheet mixes the kinds of a generator instead of repeating one.
    LESSON.practice.forEach(g => {
        const gen = g.gen;
        g.gen = function (rng) {
            const p = gen.call(this, rng);
            if (p.chk && p.chk.kind != null && p.topic == null) p.topic = `${g.id}:${p.chk.kind}`;
            return p;
        };
    });
    CA.register(LESSON);
})();
