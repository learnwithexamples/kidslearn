/* Electricity · Lesson 12: Electric Fields & Coulomb's Law */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, EL = CA.el;
    const { INK, ACCENT } = F.colors;
    const PCOL = '#f4a3a3', NCOL = '#a9c4f5', GREY = '#9aa3b5';
    const K9 = 9.0e9, K899 = 8.99e9, E = 1.6e-19, ME = 9.11e-31, MP = 1.67e-27, G = 6.67e-11, g = 9.8;
    const fmt = x => EL.fmt(CA.round(x, 6));
    const tn = x => fmt(x).replace(/,/g, '{,}');
    const sig = (x, n = 3) => Number(Number(x).toPrecision(n));
    const isRound = v => Math.abs(v - CA.round(v, 3)) < 1e-9;
    const val = (v, u) => { v = CA.round(v, 9); return Number.isInteger(v) ? CA.num(v, u) : isRound(v) ? EL.ans(v, u) : EL.ans(v, u, 0.01, { show: m(String(sig(v))) }); };
    const approx = (v, u, rel = 0.01) => EL.ans(v, u, rel, { show: m(String(sig(v))) });
    const SF = ' Give your answer to 3 significant figures.';
    /** x as TeX scientific notation with `d` significant figures: 8.2\times10^{-8}. */
    function sci(x, d = 2) {
        const [mant, ex] = Number(x).toExponential(d - 1).split('e');
        return `${mant}\\times10^{${Number(ex)}}`;
    }
    const sciU = (x, u, d = 2) => m(`${sci(x, d)}\\ \\text{${u}}`);
    const sciN = (x, d = 2) => m(sci(x, d));
    /** Unicode superscript for an exponent: sup(-19) → ⁻¹⁹. */
    const sup = n => String(n).split('').map(c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]).join('');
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
    /** A charge drawn as a circle with its sign ('+', '−' or '?'). */
    const charge = (x, y, sign, r = 12) => F.circle(x, y, r, { fill: sign === '+' ? PCOL : sign === '−' ? NCOL : '#fff', stroke: INK, width: 1.6 }) + T(x, y + 5, sign, { bold: true, size: 15 });

    // ── Figures ──────────────────────────────────────────────────────────
    /** Charges on a line. cs: [{ x (cm), sign, label }]; distances are marked between neighbours. */
    function lineFig(cs, opt = {}) {
        const xs = cs.map(c => c.x), lo = Math.min(...xs), hi = Math.max(...xs), W = 290, pad = 34;
        const X = v => pad + (W - 2 * pad) * (v - lo) / (hi - lo || 1);
        let body = F.line(10, 60, W - 10, 60, { stroke: GREY, width: 1 });
        cs.forEach(c => { body += charge(X(c.x), 60, c.sign) + T(X(c.x), 36, c.label, { size: 11 }); });
        const srt = cs.slice().sort((a, b) => a.x - b.x);
        for (let i = 0; i + 1 < srt.length; i++) {
            const a = X(srt[i].x), b = X(srt[i + 1].x);
            body += F.line(a, 84, b, 84, { stroke: INK, width: 1 }) + F.line(a, 79, a, 89, { width: 1 }) + F.line(b, 79, b, 89, { width: 1 }) + T((a + b) / 2, 100, `${fmt(srt[i + 1].x - srt[i].x)} cm`, { size: 11 });
        }
        if (opt.point) { const px = X(opt.point.x); body += F.dot(px, 60, { r: 3.5, fill: ACCENT }) + T(px, 48, opt.point.label, { bold: true, fill: ACCENT }); }
        return F.svg(W, 108, body, { label: 'charges on a line' });
    }

    /** A point charge with a point P at distance in direction pos ('right','left','up','down'). */
    function pointFig(sign, pos, label = 'P') {
        const cx = 100, cy = 70, d = 58, v = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] }[pos];
        let body = '';
        for (let a = 0; a < 360; a += 45) { const [x1, y1] = F.polar(cx, cy, 16, a), [x2, y2] = F.polar(cx, cy, 30, a); body += F.line(x1, y1, x2, y2, { stroke: GREY, width: 1, dash: '2 3' }); }
        body += charge(cx, cy, sign);
        const px = cx + v[0] * d, py = cy + v[1] * d;
        body += F.dot(px, py, { r: 3.5 }) + T(px + (v[0] ? 0 : 12), py + (v[1] < 0 ? -2 : v[1] > 0 ? 14 : -9), label, { bold: true, anchor: v[0] ? 'middle' : 'start' });
        return F.svg(200, 140, body, { label: 'point charge' });
    }

    /** Field-line patterns. kind 'single' | 'dipole' | 'like'. signs: e.g. ['+','−']; shown: the signs drawn (or '?'). */
    function patternFig(kind, signs, shown, opt = {}) {
        let body = '';
        const col = GREY, aw = 1.3;
        const dirOut = s => (s === '+' ? 1 : -1);
        if (kind === 'single') {
            const cx = 90, cy = 75;
            for (let a = 0; a < 360; a += 45) {
                const [x1, y1] = F.polar(cx, cy, 14, a), [x2, y2] = F.polar(cx, cy, 64, a), [xm, ym] = F.polar(cx, cy, 42 + 4 * dirOut(signs[0]), a);
                const ang = -a * Math.PI / 180 + (signs[0] === '+' ? 0 : Math.PI);
                body += F.line(x1, y1, x2, y2, { stroke: col, width: aw }) + head(xm, ym, ang, col, 4.5);
            }
            body += charge(cx, cy, shown[0]);
            return F.svg(180, 150, body, { label: 'field lines of a point charge' });
        }
        const A = [100, 85], B = [200, 85];
        if (kind === 'dipole') {
            const plusFirst = signs[0] === '+';
            for (const sgn of [-1, 1]) for (const [a, L] of [[25, 30], [55, 55], [90, 80], [125, 110]]) {
                const u = [Math.cos(a * Math.PI / 180), sgn * Math.sin(a * Math.PI / 180)];
                const S = [A[0] + 12 * u[0], A[1] - 12 * u[1]], En = [B[0] - 12 * u[0], B[1] - 12 * u[1]];
                const C1 = [A[0] + L * u[0], A[1] - L * u[1]], C2 = [B[0] - L * u[0], B[1] - L * u[1]];
                body += F.path(`M${S[0]} ${S[1]} C${C1[0]} ${C1[1]} ${C2[0]} ${C2[1]} ${En[0]} ${En[1]}`, { stroke: col, width: aw });
                const ymid = 0.125 * S[1] + 0.375 * C1[1] + 0.375 * C2[1] + 0.125 * En[1];
                body += head(150 + (plusFirst ? 4 : -4), ymid, plusFirst ? 0 : Math.PI, col, 4.5);
            }
            body += F.line(A[0] + 12, A[1], B[0] - 12, B[1], { stroke: col, width: aw }) + head(150 + (plusFirst ? 4 : -4), 85, plusFirst ? 0 : Math.PI, col, 4.5);
            body += F.line(A[0] - 12, A[1], 14, A[1], { stroke: col, width: aw }) + F.line(B[0] + 12, B[1], 286, B[1], { stroke: col, width: aw });
            body += head(plusFirst ? 40 : 52, 85, Math.PI * (plusFirst ? 1 : 0), col, 4.5) + head(plusFirst ? 248 : 260, 85, Math.PI * (plusFirst ? 1 : 0), col, 4.5);
        } else {
            const out = signs[0] === '+';
            for (const [C, side] of [[A, -1], [B, 1]]) {
                for (const a of [90, 135, 180, 225, 270]) {
                    const aa = side < 0 ? a : 180 - a;
                    const [x1, y1] = F.polar(C[0], C[1], 13, aa), [x2, y2] = F.polar(C[0], C[1], 62, aa), [xm, ym] = F.polar(C[0], C[1], 40 + (out ? 4 : -4), aa);
                    body += F.line(x1, y1, x2, y2, { stroke: col, width: aw }) + head(xm, ym, -aa * Math.PI / 180 + (out ? 0 : Math.PI), col, 4.5);
                }
                for (const sg of [1, -1]) {   // lines that start toward the other charge and bend away
                    const ax = C[0] - side * 9, ay = C[1] - sg * 9, ex = C[0] - side * 36, ey = C[1] - sg * 74;
                    body += F.path(`M${ax} ${ay} Q${C[0] - side * 44} ${C[1] - sg * 26} ${ex} ${ey}`, { stroke: col, width: aw });
                    const mx = 0.25 * ax + 0.5 * (C[0] - side * 44) + 0.25 * ex, my = 0.25 * ay + 0.5 * (C[1] - sg * 26) + 0.25 * ey;
                    const tx = ex - ax, ty = ey - ay, ang = Math.atan2(ty, tx) + (out ? 0 : Math.PI);
                    body += head(mx, my, ang, col, 4.5);
                }
            }
        }
        body += charge(A[0], A[1], shown[0]) + charge(B[0], B[1], shown[1]);
        body += T(A[0], A[1] + 30, 'A', { bold: true }) + T(B[0], B[1] + 30, 'B', { bold: true });
        (opt.points || []).forEach(p => { body += F.dot(p.x, p.y, { r: 3.5, fill: ACCENT }) + T(p.x + 7, p.y + (p.y > 60 ? 15 : -5), p.label, { bold: true, fill: ACCENT, anchor: 'start' }); });
        return F.svg(300, 170, body, { label: 'field-line pattern' });
    }

    /** Parallel plates, the top one `top` ('+' or '−'), with a particle in the middle. */
    function platesFig(top, particle, opt = {}) {
        const x0 = 30, x1 = 230, yT = 24, yB = 116;
        let body = F.rect(x0, yT - 8, x1 - x0, 8, { fill: top === '+' ? PCOL : NCOL }) + F.rect(x0, yB, x1 - x0, 8, { fill: top === '+' ? NCOL : PCOL });
        for (let i = 0; i < 9; i++) body += T(x0 + 12 + i * 22, yT - 12, top, { size: 12, bold: true }) + T(x0 + 12 + i * 22, yB + 22, top === '+' ? '−' : '+', { size: 12, bold: true });
        if (opt.lines !== false) for (const x of [50, 90, 170, 210]) {
            body += F.line(x, yT + 2, x, yB - 2, { stroke: GREY, width: 1.2 }) + head(x, top === '+' ? 76 : 64, top === '+' ? Math.PI / 2 : -Math.PI / 2, GREY, 4.5);
        }
        if (particle) body += F.circle(130, 70, 9, { fill: '#fff', stroke: ACCENT, width: 1.8 }) + T(130, 74, particle, { size: 10, bold: true, fill: ACCENT });
        if (opt.d) body += F.line(252, yT, 252, yB, { width: 1 }) + F.line(247, yT, 257, yT, { width: 1 }) + F.line(247, yB, 257, yB, { width: 1 }) + T(260, 74, opt.d, { size: 11, anchor: 'start' });
        if (opt.V) body += T(130, 150, opt.V, { size: 11 });
        return F.svg(318, opt.V ? 156 : 140, body, { label: 'parallel plates' });
    }

    // ── Shared data ──────────────────────────────────────────────────────
    const PARTICLES = [
        { n: 'an electron', q: -1, m: ME }, { n: 'a proton', q: 1, m: MP }, { n: 'an alpha particle (charge +2e)', q: 2, m: 4 * MP },
        { n: 'a doubly charged ion (charge −2e)', q: -2 }, { n: 'a singly charged positive ion', q: 1 },
    ];

    const LESSON = {
        id: 12,

        tutorial: [
            {
                h: "Coulomb's law: the force between two charges",
                html: R`
                <p>Back in lesson 1 you saw that like charges repel and unlike charges attract. In 1785 Charles-Augustin de
                   Coulomb measured <em>how strong</em> the force is, with a delicate twisting balance:</p>
                <div class="ca-formula">\[ F=\frac{k\,q_1q_2}{r^2},\qquad k=8.99\times10^{9}\ \text{N·m}^2/\text{C}^2\ (\approx9.0\times10^9) \]
                   \(q_1,q_2\) in coulombs, \(r\) the distance between their centers in meters, \(F\) in newtons.</div>
                <ul>
                    <li>Bigger charges → bigger force (proportional to each charge).</li>
                    <li>Farther apart → much weaker force (divided by \(r^2\)).</li>
                    <li>The force acts along the line joining the charges; each charge feels the same size of force
                        in opposite directions (Newton's third law).</li>
                </ul>
                <p>A coulomb is a <em>huge</em> charge, so we usually meet microcoulombs (1 µC = 10⁻⁶ C) and nanocoulombs
                   (1 nC = 10⁻⁹ C). Rubbing a balloon gives it a few hundred nC.</p>
                <p><strong>Example.</strong> Two small spheres each carry +2.0 µC, 30 cm apart:
                   \(F=\frac{8.99\times10^9\times(2.0\times10^{-6})^2}{0.30^2}=\frac{0.03596}{0.09}\approx0.40\ \text{N}\) (repulsion).</p>
                <div class="ca-warn"><strong>Three classic slips:</strong> forgetting to convert µC to C (×10⁻⁶) and cm to m;
                   forgetting to <em>square</em> \(r\); and putting the signs into the formula — use the sizes of the
                   charges for the size of \(F\), and decide attract/repel separately.</div>`,
            },
            {
                h: 'Inverse-square thinking',
                html: R`
                <p>Coulomb's law has the same shape as Newton's law of gravity: an <strong>inverse-square law</strong>. Often
                   you can answer without any big numbers, just with ratios:</p>
                <table>
                    <tr><th>Change</th><th>Force becomes</th></tr>
                    <tr><td>double the distance</td><td>\(\frac{1}{2^2}=\frac14\) of the force</td></tr>
                    <tr><td>triple the distance</td><td>\(\frac19\)</td></tr>
                    <tr><td>halve the distance</td><td>\(4\times\)</td></tr>
                    <tr><td>double one charge</td><td>\(2\times\)</td></tr>
                    <tr><td>double both charges</td><td>\(4\times\)</td></tr>
                    <tr><td>double both charges <em>and</em> the distance</td><td>\(\frac{2\times2}{2^2}=1\times\) (no change!)</td></tr>
                </table>
                <div class="ca-key"><strong>Recipe.</strong> New force = old force × (charge factors) ÷ (distance factor)².</div>
                <div class="ca-tip"><strong>Why the square?</strong> Imagine the influence of a charge spreading out over the
                   surface of a sphere. At twice the distance the sphere has 4 times the area, so the influence is spread
                   4 times thinner. Light from a bulb dims the same way.</div>
                <p><strong>Touching spheres.</strong> When two identical metal spheres touch, they share their total charge
                   equally. +6 µC and −2 µC touched together leave +2 µC on each: the force changes from an attraction to a repulsion.</p>`,
            },
            {
                h: 'More than two charges: superposition',
                html: R`
                <p>When several charges act on one charge, work out each force separately with Coulomb's law (ignoring the
                   others), then <strong>add them as vectors</strong>. For charges on a straight line this just means: pick a
                   positive direction (say, to the right), give each force a + or − sign, and add.</p>
                ${F.row(lineFig([{ x: 0, sign: '+', label: '+4 µC' }, { x: 10, sign: '−', label: '−1 µC' }, { x: 30, sign: '+', label: '+2 µC' }]))}
                <p>Force on the middle (−1 µC) charge, with \(k=9.0\times10^9\):</p>
                <ul>
                    <li>from +4 µC (10 cm to its left), an attraction to the <strong>left</strong>:
                        \(\frac{9\times10^9\times4\times10^{-6}\times1\times10^{-6}}{0.10^2}=3.6\ \text{N}\).</li>
                    <li>from +2 µC (20 cm to its right), an attraction to the <strong>right</strong>:
                        \(\frac{9\times10^9\times2\times10^{-6}\times1\times10^{-6}}{0.20^2}=0.45\ \text{N}\).</li>
                    <li>Net: \(-3.6+0.45=-3.15\ \text{N}\), so 3.15 N to the left.</li>
                </ul>
                <div class="ca-tip"><strong>Where is the force zero?</strong> Between two <em>like</em> charges there is a point
                   where their pushes on a test charge cancel. It is closer to the smaller charge. If one charge is 4 times the
                   other, the point is twice as far from the big one as from the small one (\(\sqrt4=2\)).</div>`,
            },
            {
                h: 'The electric field',
                html: R`
                <p>How does a charge "know" another charge is there? We say every charge fills the space around it with an
                   <strong>electric field</strong>, and any other charge placed in the field feels a force. To measure the field
                   at a point, imagine placing a small positive <strong>test charge</strong> \(q\) there:</p>
                <div class="ca-formula">\[ E=\frac{F}{q}\qquad\text{so}\qquad F=qE \]
                   \(E\) in newtons per coulomb (N/C). The field points the way a <strong>positive</strong> charge would be pushed.</div>
                <p>For a point charge \(Q\), put Coulomb's law into \(E=F/q\):</p>
                <div class="ca-formula">\[ E=\frac{kQ}{r^2} \]
                   The field points <strong>away from a positive</strong> charge and <strong>toward a negative</strong> one.</div>
                <p><strong>Example.</strong> 5.0 nC at 3.0 cm: \(E=\frac{8.99\times10^9\times5.0\times10^{-9}}{0.030^2}\approx5.0\times10^4\ \text{N/C}=50\ \text{kN/C}\).</p>
                <div class="ca-warn"><strong>Negative charges go against the field.</strong> An electron placed in a field
                   pointing right is pushed to the <em>left</em>. The force on a charge \(q\) is \(qE\), and a negative \(q\) flips the direction.</div>`,
            },
            {
                h: 'Field-line pictures',
                html: R`
                <p>Just like magnetic fields, electric fields are drawn with field lines:</p>
                <ul>
                    <li>Lines start on <strong>positive</strong> charges and end on <strong>negative</strong> charges (arrows point + → −).</li>
                    <li>They never cross. Closer lines mean a stronger field.</li>
                    <li>More charge → more lines.</li>
                </ul>
                ${F.row(F.cap(patternFig('single', ['+'], ['+']), 'a positive charge'), F.cap(patternFig('single', ['−'], ['−']), 'a negative charge'))}
                ${F.row(F.cap(patternFig('dipole', ['+', '−'], ['+', '−']), 'opposite charges (a dipole): lines join them'))}
                ${F.row(F.cap(patternFig('like', ['+', '+'], ['+', '+']), 'two positive charges: lines push apart; zero field at the middle'))}
                <div class="ca-tip">Reading a picture: if lines run from A to B, A is positive and B negative. If all the lines leave
                   both charges, both are positive; if all arrive, both are negative.</div>`,
            },
            {
                h: 'A uniform field between parallel plates',
                html: R`
                <p>Connect two flat metal plates to a battery: one becomes +, the other −. Between them the field lines are
                   straight, parallel and evenly spaced — a <strong>uniform field</strong>, the same everywhere in the gap.</p>
                ${F.row(platesFig('+', null, { d: 'd', V: 'voltage V across the plates' }))}
                <div class="ca-formula">\[ E=\frac{V}{d} \]
                   \(V\) the voltage between the plates, \(d\) their separation in meters. So 1 N/C = 1 V/m.</div>
                <p><strong>Example.</strong> 300 V across plates 1.5 cm apart: \(E=\frac{300}{0.015}=20{,}000\ \text{V/m}\). A
                   +2 nC dust grain there feels \(F=qE=2\times10^{-9}\times20{,}000=4\times10^{-5}\ \text{N}\), toward the − plate.</p>
                <div class="ca-key">In a uniform field, a charge feels the <strong>same force everywhere</strong>, like gravity near
                   the ground. Positive charges "fall" toward the − plate; electrons "fall" toward the + plate.</div>
                <p>Uses: inkjet printers steer charged ink drops; smokestack precipitators pull charged soot out of the air;
                   Millikan balanced charged oil drops between plates (\(qE=mg\)) and discovered that charge comes in whole
                   multiples of \(e=1.6\times10^{-19}\ \text{C}\).</p>`,
            },
            {
                h: 'Energy: work = qV and the electron-volt',
                html: R`
                <p>Voltage is energy per charge (lesson 3). So when a charge \(q\) moves through a potential difference \(V\), the
                   field does work</p>
                <div class="ca-formula">\[ W=qV \]</div>
                <p>An electron accelerated from rest through 1000 V gains \(1.6\times10^{-19}\times1000=1.6\times10^{-16}\ \text{J}\) of
                   kinetic energy. Joules are clumsy at this scale, so physicists use the <strong>electron-volt</strong>:</p>
                <div class="ca-formula">\[ 1\ \text{eV}=1.6\times10^{-19}\ \text{J} \]
                   the energy one electron (or proton) gains crossing 1 V.</div>
                <table>
                    <tr><th>Particle</th><th>Charge</th><th>Energy after crossing 500 V</th></tr>
                    <tr><td>electron or proton</td><td>\(\pm e\)</td><td>500 eV</td></tr>
                    <tr><td>alpha particle (He nucleus)</td><td>\(+2e\)</td><td>1000 eV = 1 keV</td></tr>
                </table>
                <p>1 keV = 1000 eV, 1 MeV = 10⁶ eV. Visible light photons carry 2–3 eV; old TV tubes gave electrons about 25 keV;
                   medical X-ray tubes 100 keV; particle accelerators reach TeV (\(10^{12}\) eV).</p>
                <div class="ca-tip"><strong>Speed.</strong> All the energy goes into motion: \(qV=\frac12mv^2\), so
                   \(v=\sqrt{\frac{2qV}{m}}\). An electron through 100 V reaches about \(5.9\times10^6\ \text{m/s}\)!</div>`,
            },
            {
                h: 'Electric versus gravitational force',
                html: R`
                <p>Both forces follow an inverse-square law, but their strengths are wildly different. For two protons:</p>
                <div class="ca-formula">\[ \frac{F_e}{F_g}=\frac{k e^2}{G m_p^2}=\frac{8.99\times10^9\times(1.6\times10^{-19})^2}{6.67\times10^{-11}\times(1.67\times10^{-27})^2}\approx1.2\times10^{36} \]</div>
                <p>The distance cancels, so this ratio is the same at any separation. Electric forces hold atoms, molecules and
                   your body together; gravity is a trillion trillion trillion times weaker.</p>
                <div class="ca-key"><strong>So why does gravity run the solar system?</strong> Because matter is almost exactly
                   neutral: positive and negative charges cancel, so big objects exert almost no net electric force. Mass is
                   always positive, so gravity always adds up.</div>
                <p>Inside a nucleus, protons only about \(2\times10^{-15}\ \text{m}\) apart repel with roughly 60 N each — enormous for
                   such tiny particles. A third force, the <em>strong nuclear force</em>, holds them together.</p>`,
            },
        ],

        summary: [
            { topic: "Coulomb's law", points: [R`\(F=\frac{kq_1q_2}{r^2}\), \(k=8.99\times10^9\).`, 'Convert µC, nC to C and cm to m. Square r.', 'Like repel, unlike attract.'] },
            { topic: 'Ratios', points: [R`New \(F\) = old \(F\) × charge factors ÷ (distance factor)².`, 'Superposition: add forces with signs (vectors).'] },
            { topic: 'Fields', points: [R`\(E=\frac{F}{q}\), \(E=\frac{kQ}{r^2}\): away from +, toward −.`, 'Lines + → −, never cross, dense = strong.', R`Plates: \(E=\frac{V}{d}\), uniform; \(F=qE\).`] },
            { topic: 'Energy', points: [R`\(W=qV\); 1 eV = 1.6 × 10⁻¹⁹ J.`, R`\(F_e/F_g\approx10^{36}\) for protons; matter is neutral, so gravity wins at large scales.`] },
        ],

        examples: [
            {
                title: 'Inverse-square ratio',
                q: R`Two charges attract with a force of 36 N. One charge is doubled and the distance between them is tripled. What is the new force?`,
                steps: [
                    R`Doubling one charge multiplies the force by 2.`,
                    R`Tripling the distance divides it by \(3^2=9\).`,
                    R`\(36\times\frac{2}{9}=8\ \text{N}\), still attractive.`,
                ],
                answer: '8 N',
            },
            {
                title: "Coulomb's law with units",
                q: R`A +3.0 µC charge and a −5.0 µC charge are 15 cm apart. Find the force between them (\(k=8.99\times10^9\ \text{N·m}^2/\text{C}^2\)).`,
                steps: [
                    R`Convert: \(q_1=3.0\times10^{-6}\ \text{C}\), \(q_2=5.0\times10^{-6}\ \text{C}\), \(r=0.15\ \text{m}\).`,
                    R`\(F=\frac{8.99\times10^9\times3.0\times10^{-6}\times5.0\times10^{-6}}{0.15^2}=\frac{0.13485}{0.0225}\).`,
                    R`\(F\approx5.99\ \text{N}\), attractive (opposite signs).`,
                ],
                answer: '≈ 5.99 N, attraction',
            },
            {
                title: 'Net force on a line',
                q: R`Charges +2 µC at 0 cm, +8 µC at 30 cm. Where between them would a third charge feel no net force?`,
                fig: lineFig([{ x: 0, sign: '+', label: '+2 µC' }, { x: 30, sign: '+', label: '+8 µC' }]),
                steps: [
                    R`At distance \(x\) from the +2 µC charge: \(\frac{k\,2}{x^2}=\frac{k\,8}{(30-x)^2}\).`,
                    R`\(\frac{(30-x)^2}{x^2}=4\Rightarrow\frac{30-x}{x}=2\Rightarrow x=10\ \text{cm}\).`,
                    R`10 cm from the +2 µC charge, closer to the smaller charge as expected.`,
                ],
                answer: '10 cm from the +2 µC charge',
            },
            {
                title: 'Field of a point charge',
                q: R`Find the electric field 20 cm from a −4.0 µC charge, and the force on a +3.0 nC charge placed there. Use \(k=9.0\times10^9\).`,
                fig: pointFig('−', 'right'),
                steps: [
                    R`\(E=\frac{kQ}{r^2}=\frac{9.0\times10^9\times4.0\times10^{-6}}{0.20^2}=9.0\times10^5\ \text{N/C}\), pointing toward the charge.`,
                    R`\(F=qE=3.0\times10^{-9}\times9.0\times10^5=2.7\times10^{-3}\ \text{N}=2.7\ \text{mN}\).`,
                    R`The + charge is pulled toward the − charge.`,
                ],
                answer: '900 kN/C; 2.7 mN',
            },
            {
                title: 'Between parallel plates',
                q: R`Plates 4.0 mm apart have 200 V across them. Find the field, and the force on an electron between them.`,
                fig: platesFig('+', 'e⁻', { d: '4.0 mm' }),
                steps: [
                    R`\(E=\frac{V}{d}=\frac{200}{0.004}=50{,}000\ \text{V/m}\), pointing from the + plate to the − plate (down).`,
                    R`\(F=eE=1.6\times10^{-19}\times5.0\times10^4=8.0\times10^{-15}\ \text{N}\).`,
                    R`The electron is negative, so it is pushed against the field: up, toward the + plate.`,
                ],
                answer: R`\(5.0\times10^4\ \text{V/m}\); \(8.0\times10^{-15}\ \text{N}\) up`,
            },
            {
                title: 'Electron-volts',
                q: R`An alpha particle (charge +2e) is accelerated from rest through 2.5 kV. Find its energy in keV and in joules.`,
                steps: [
                    R`\(W=qV=2e\times2500\ \text{V}=5000\ \text{eV}=5\ \text{keV}\).`,
                    R`In joules: \(5000\times1.6\times10^{-19}=8.0\times10^{-16}\ \text{J}\).`,
                ],
                answer: R`5 keV \(=8.0\times10^{-16}\ \text{J}\)`,
            },
        ],

        practice: [
            // ── Level 1 ───────────────────────────────────────────────
            {
                id: 'coulomb-ratio', name: 'Inverse-square ratios', level: 1,
                gen(rng) {
                    const ch = rng.pick([
                        { w: 'the distance between them is doubled', n: 1, d: 4 }, { w: 'the distance between them is tripled', n: 1, d: 9 },
                        { w: 'the distance between them is halved', n: 4, d: 1 }, { w: 'the distance between them is cut to one third', n: 9, d: 1 },
                        { w: 'the distance between them is made 4 times as large', n: 1, d: 16 }, { w: 'the distance between them is made 5 times as large', n: 1, d: 25 },
                        { w: 'one of the charges is doubled', n: 2, d: 1 }, { w: 'one of the charges is tripled', n: 3, d: 1 },
                        { w: 'both charges are doubled', n: 4, d: 1 }, { w: 'one charge is halved', n: 1, d: 2 },
                        { w: 'both charges are halved', n: 1, d: 4 }, { w: 'both charges and the distance are all doubled', n: 1, d: 1 },
                    ]);
                    const what = rng.pick(['Two small charged spheres', 'Two point charges', 'Two charged dust grains', 'Two charged balloons']);
                    const F0 = rng.pick([2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36, 45, 72, 100]) * (ch.d === 1 ? 1 : ch.d) / (ch.n === 1 ? 1 : 1);
                    const Fn = F0 * ch.n / ch.d;
                    const inmN = rng.bool(0.3);
                    const u = inmN ? 'mN' : 'N';
                    return mk(R`${what} ${rng.pick(['repel', 'attract'])} each other with a force of ${fmt(F0)} ${u}. Then ${ch.w}. What is the new force?`,
                        val(Fn, u), R`Force ∝ \(\frac{q_1q_2}{r^2}\), so it is multiplied by \(${CA.tex.frac(ch.n, ch.d)}\): \(${fmt(F0)}\times${CA.tex.frac(ch.n, ch.d)}=${fmt(Fn)}\ \text{${u}}\).`, { F0, n: ch.n, d: ch.d, w: ch.w });
                },
            },
            {
                id: 'field-direction', name: 'Which way is the field?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const AR = { left: '← to the left', right: '→ to the right', up: '↑ up the page', down: '↓ down the page' };
                    const OPP = { left: 'right', right: 'left', up: 'down', down: 'up' };
                    const all = ['left', 'right', 'up', 'down'].map(d => AR[d]);
                    if (kind === 0) {
                        const sign = rng.pick(['+', '−']), pos = rng.pick(['right', 'left', 'up', 'down']), lab = rng.pick(['P', 'X', 'A']);
                        const askE = rng.bool(0.6);
                        const fieldDir = sign === '+' ? pos : OPP[pos];   // away from +, toward −
                        const test = rng.pick([{ w: 'an electron', s: -1 }, { w: 'a proton', s: 1 }, { w: 'a small negative charge', s: -1 }, { w: 'a small positive charge', s: 1 }]);
                        const dir = askE ? fieldDir : (test.s > 0 ? fieldDir : OPP[fieldDir]);
                        const q = askE ? R`Point ${lab} is near a ${sign === '+' ? 'positive' : 'negative'} point charge, as shown. Which way does the electric field point at ${lab}?`
                            : R`${cap1(test.w)} is placed at point ${lab} near a ${sign === '+' ? 'positive' : 'negative'} point charge, as shown. Which way is the electric force on it?`;
                        const sol = R`The field points ${sign === '+' ? 'away from a positive' : 'toward a negative'} charge: at ${lab} that is ${AR[fieldDir].slice(2)}.${askE ? '' : test.s > 0 ? ' A positive charge is pushed along the field.' : ' A negative charge is pushed against the field: ' + AR[dir].slice(2) + '.'}`;
                        return mk(q, CA.mc(rng, AR[dir], all, { keepOrder: true }), sol, { kind, sign, pos, askE, s: askE ? 1 : test.s, dir }, pointFig(sign, pos, lab));
                    }
                    if (kind === 1) {
                        const top = rng.pick(['+', '−']), p = rng.pick([{ l: 'e⁻', w: 'an electron', s: -1 }, { l: 'p⁺', w: 'a proton', s: 1 }, { l: '+', w: 'a positive ion', s: 1 }, { l: '−', w: 'a negative ion', s: -1 }]);
                        const askE = rng.bool(0.35);
                        const fieldDir = top === '+' ? 'down' : 'up';
                        const dir = askE ? fieldDir : (p.s > 0 ? fieldDir : OPP[fieldDir]);
                        const q = askE ? R`Which way does the electric field point between these charged plates?` : R`${cap1(p.w)} is between the charged plates shown. Which way is the electric force on it?`;
                        return mk(q, CA.mc(rng, AR[dir], all, { keepOrder: true }), R`The field points from the + plate to the − plate (${AR[fieldDir].slice(2)}).${askE ? '' : p.s > 0 ? ' A positive charge is pushed along it.' : ' A negative charge is pushed the opposite way: ' + AR[dir].slice(2) + '.'}`,
                            { kind, top, askE, s: askE ? 1 : p.s, dir }, platesFig(top, askE ? null : p.l, { lines: false }));
                    }
                    const items = [
                        { q: 'The direction of an electric field at a point is defined as', right: 'the direction of the force on a small positive charge placed there', wrong: ['the direction of the force on an electron placed there', 'the direction electrons flow', 'always toward the nearest charge'] },
                        { q: 'What is the unit of electric field strength?', right: 'newtons per coulomb (N/C), the same as volts per meter', wrong: ['coulombs per newton (C/N)', 'newtons (N)', 'volts (V)'] },
                        { q: 'Why should a test charge be very small?', right: 'so that it does not disturb the charges that make the field', wrong: ['so that it moves faster', 'so that it can fit between atoms', 'because big charges have no field'] },
                        { q: 'An electron is placed in an electric field that points to the east. Which way is the force on it?', right: 'west', wrong: ['east', 'north', 'there is no force on an electron'] },
                        { q: 'A positive charge is released from rest in a uniform electric field. How does it move?', right: 'it speeds up along the direction of the field', wrong: ['it moves against the field', 'it moves at right angles to the field', 'it stays still'] },
                        { q: 'Where do electric field lines start and end?', right: 'they start on positive charges and end on negative charges', wrong: ['they start on negative charges and end on positive charges', 'they form closed loops with no ends', 'they start and end on the same charge'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q + (s.q.endsWith('?') ? '' : ':'), CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            {
                id: 'field-from-force', name: 'E = F/q', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const qv = rng.pick([1, 2, 4, 5, 8, 10, 20, 25, 50]), qu = rng.pick(['nC', 'µC']);
                    const q = qv * (qu === 'nC' ? 1e-9 : 1e-6);
                    const Ev = rng.pick([100, 200, 250, 400, 500, 1000, 2000, 5000, 8000, 10000, 20000, 50000]);
                    const Fv = q * Ev;          // N
                    const Fmn = Fv * 1000, Fun = Fv * 1e6;
                    const Fshow = Fmn >= 0.1 ? [Fmn, 'mN'] : [Fun, 'µN'];
                    if (kind === 0) return mk(R`${an(qv, 1)} ${qv} ${qu} test charge feels a force of ${fmt(Fshow[0])} ${Fshow[1]} at a point in an electric field. What is the field strength there, in N/C?`,
                        val(Ev, 'N/C'), R`\(E=\frac{F}{q}=\frac{${fmt(Fshow[0])}\times10^{${Fshow[1] === 'mN' ? -3 : -6}}}{${qv}\times10^{${qu === 'nC' ? -9 : -6}}}=${tn(Ev)}\ \text{N/C}\).`, { q, F: Fv, find: 'E' });
                    if (kind === 1) return mk(R`${an(qv, 1)} ${qv} ${qu} charge is placed in an electric field of ${fmt(Ev)} N/C. What force does it feel, in ${Fshow[1]}?`,
                        val(Fshow[0], Fshow[1]), R`\(F=qE=${qv}\times10^{${qu === 'nC' ? -9 : -6}}\times${tn(Ev)}=${fmt(Fshow[0])}\ \text{${Fshow[1]}}\).`, { q, E: Ev, find: 'F', unit: Fshow[1] });
                    return mk(R`In a field of ${fmt(Ev)} N/C, a small charged bead feels a force of ${fmt(Fshow[0])} ${Fshow[1]}. What is the size of its charge, in ${qu}?`,
                        val(qv, qu), R`\(q=\frac{F}{E}=\frac{${fmt(Fshow[0])}\times10^{${Fshow[1] === 'mN' ? -3 : -6}}}{${tn(Ev)}}=${qv}\ \text{${qu}}\).`, { F: Fv, E: Ev, find: 'q', unit: qu });
                },
            },
            {
                id: 'ev-convert', name: 'Electron-volts and joules', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const ev = rng.pick([2, 3, 5, 10, 12.5, 25, 50, 100, 2.5, 4]);
                        const J = ev * 1.6;    // units of 1e-19 J
                        return mk(R`A particle has ${fmt(ev)} eV of energy. How much is that in joules? Give the answer in units of \(10^{-19}\ \text{J}\). (1 eV = \(1.6\times10^{-19}\ \text{J}\).)`,
                            val(J, '× 10⁻¹⁹ J'), R`\(${fmt(ev)}\times1.6\times10^{-19}=${fmt(J)}\times10^{-19}\ \text{J}\).`, { ev, kind });
                    }
                    if (kind === 1) {
                        const ev = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 20, 50]), J = ev * 1.6;
                        return mk(R`A photon of light carries \(${fmt(J)}\times10^{-19}\ \text{J}\) of energy. How many electron-volts is that? (1 eV = \(1.6\times10^{-19}\ \text{J}\).)`,
                            val(ev, 'eV'), R`\(\frac{${fmt(J)}\times10^{-19}}{1.6\times10^{-19}}=${ev}\ \text{eV}\).`, { J: J * 1e-19, kind });
                    }
                    if (kind === 2) {
                        const p = rng.pick(PARTICLES), V = rng.pick([50, 100, 250, 500, 1000, 1500, 2000, 5000, 10000, 25000]);
                        const ev = Math.abs(p.q) * V, useK = ev >= 1000;
                        return mk(R`${cap1(p.n)} is accelerated from rest through a potential difference of ${fmt(V)} V. How much energy does it gain, in ${useK ? 'keV' : 'eV'}?`,
                            val(useK ? ev / 1000 : ev, useK ? 'keV' : 'eV'), R`\(W=qV\): charge ${Math.abs(p.q) === 1 ? 'e' : '2e'} × ${fmt(V)} V \(=${tn(ev)}\ \text{eV}\)${useK ? R`\(=${fmt(ev / 1000)}\ \text{keV}\)` : ''}.`, { q: Math.abs(p.q), V, kind, unit: useK ? 'keV' : 'eV' });
                    }
                    const a = rng.pick([0.5, 1.2, 2.5, 3, 4.5, 7, 12, 25, 0.25]), from = rng.pick(['keV', 'MeV']);
                    const to = from === 'MeV' ? rng.pick(['keV', 'eV']) : 'eV';
                    const f = { eV: 1, keV: 1e3, MeV: 1e6 };
                    const v = a * f[from] / f[to];
                    return mk(R`Convert ${fmt(a)} ${from} into ${to}.`, val(v, to), R`1 ${from} = ${tn(f[from] / f[to])} ${to}, so \(${fmt(a)}\ \text{${from}}=${tn(v)}\ \text{${to}}\).`, { a, from, to, kind });
                },
            },
            // ── Level 2 ───────────────────────────────────────────────
            {
                id: 'coulomb-calc', name: "Coulomb's law: find the force", level: 2,
                gen(rng) {
                    for (;;) {
                        const u = rng.pick(['µC', 'µC', 'nC']), f = u === 'µC' ? 1e-6 : 1e-9;
                        const q1 = rng.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), q2 = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 15, 20]);
                        const rcm = u === 'µC' ? rng.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]) : rng.pick([1, 1.5, 2, 2.5, 3, 4, 5]);
                        const s1 = rng.pick(['+', '−']), s2 = rng.pick(['+', '−']);
                        const k = rng.pick([K899, K9]);
                        const Fv = k * q1 * f * q2 * f / (rcm / 100) ** 2;
                        const inmN = Fv < 0.1;
                        const show = inmN ? Fv * 1000 : Fv;
                        if (show < 0.1 || show > 5000) continue;
                        const kt = k === K9 ? R`9.0\times10^9` : R`8.99\times10^9`;
                        const att = s1 !== s2;
                        return mk(R`A ${s1}${fmt(q1)} ${u} charge and a ${s2}${fmt(q2)} ${u} charge are ${fmt(rcm)} cm apart. Find the size of the force between them, in ${inmN ? 'mN' : 'newtons'}. Use \(k=${kt}\ \text{N·m}^2/\text{C}^2\).${SF}`,
                            approx(show, inmN ? 'mN' : 'N'), R`\(F=\frac{kq_1q_2}{r^2}=\frac{${kt}\times${fmt(q1)}\times10^{${u === 'µC' ? -6 : -9}}\times${fmt(q2)}\times10^{${u === 'µC' ? -6 : -9}}}{${fmt(rcm / 100)}^2}\approx${sig(show)}\ \text{${inmN ? 'mN' : 'N'}}\) (${att ? 'attraction' : 'repulsion'}).`,
                            { k, q1: q1 * f, q2: q2 * f, r: rcm / 100, unit: inmN ? 'mN' : 'N' });
                    }
                },
            },
            {
                id: 'coulomb-find', name: "Coulomb's law: find r or q", level: 2,
                gen(rng) {
                    for (;;) {
                        const q1 = rng.pick([1, 2, 3, 4, 5, 6, 8]), q2 = rng.pick([1, 2, 3, 4, 5, 6, 8, 9]), rcm = rng.pick([3, 5, 6, 10, 12, 15, 20, 30]);
                        const Fv = K9 * q1 * q2 * 1e-12 / (rcm / 100) ** 2;
                        if (!isRound(Fv) || Fv < 0.1 || Fv > 1000) continue;
                        if (rng.bool()) return mk(R`Two charges of ${q1} µC and ${q2} µC exert a force of ${fmt(Fv)} N on each other. How far apart are they, in cm? Use \(k=9.0\times10^9\ \text{N·m}^2/\text{C}^2\).`,
                            val(rcm, 'cm'), R`\(r=\sqrt{\frac{kq_1q_2}{F}}=\sqrt{\frac{9.0\times10^9\times${q1}\times10^{-6}\times${q2}\times10^{-6}}{${fmt(Fv)}}}=${fmt(rcm / 100)}\ \text{m}=${rcm}\ \text{cm}\).`, { F: Fv, q1: q1 * 1e-6, q2: q2 * 1e-6, find: 'r' });
                        const same = rng.bool(0.3) && q1 === q2;
                        if (same) return mk(R`Two identical small spheres carry equal charges and are ${rcm} cm apart. They repel with a force of ${fmt(Fv)} N. What is the charge on each, in µC? Use \(k=9.0\times10^9\ \text{N·m}^2/\text{C}^2\).`,
                            val(q1, 'µC'), R`\(q^2=\frac{Fr^2}{k}=\frac{${fmt(Fv)}\times${fmt(rcm / 100)}^2}{9.0\times10^9}\), so \(q=${q1}\times10^{-6}\ \text{C}=${q1}\ \mu\text{C}\).`, { F: Fv, r: rcm / 100, find: 'qq' });
                        return mk(R`${an(q1, 1)} ${q1} µC charge and an unknown charge are ${rcm} cm apart, and the force between them is ${fmt(Fv)} N. What is the size of the unknown charge, in µC? Use \(k=9.0\times10^9\ \text{N·m}^2/\text{C}^2\).`,
                            val(q2, 'µC'), R`\(q_2=\frac{Fr^2}{kq_1}=\frac{${fmt(Fv)}\times${fmt(rcm / 100)}^2}{9.0\times10^9\times${q1}\times10^{-6}}=${q2}\times10^{-6}\ \text{C}\).`, { F: Fv, r: rcm / 100, q1: q1 * 1e-6, find: 'q2' });
                    }
                },
            },
            {
                id: 'point-field', name: 'Field of a point charge', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const Q = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), u = rng.pick(['nC', 'nC', 'µC']), f = u === 'nC' ? 1e-9 : 1e-6;
                        const rcm = rng.pick([1, 2, 3, 4, 5, 6, 10, 15, 20, 30, 50]);
                        const k = rng.pick([K9, K899]), kt = k === K9 ? R`9.0\times10^9` : R`8.99\times10^9`;
                        const Ev = k * Q * f / (rcm / 100) ** 2;
                        if (kind === 0) {
                            const kN = Ev >= 10000;
                            const show = kN ? Ev / 1000 : Ev;
                            if (show > 50000) continue;
                            return mk(R`Find the strength of the electric field ${rcm} cm from a ${rng.pick(['+', '−'])}${Q} ${u} point charge, in ${kN ? 'kN/C' : 'N/C'}. Use \(k=${kt}\ \text{N·m}^2/\text{C}^2\).${isRound(show) ? '' : SF}`,
                                val(show, kN ? 'kN/C' : 'N/C'), R`\(E=\frac{kQ}{r^2}=\frac{${kt}\times${Q}\times10^{${u === 'nC' ? -9 : -6}}}{${fmt(rcm / 100)}^2}\approx${sig(Ev, 4) >= 1e4 ? tn(sig(Ev, 3)) : sig(Ev, 3)}\ \text{N/C}\).`, { k, Q: Q * f, r: rcm / 100, unit: kN ? 'kN/C' : 'N/C' });
                        }
                        if (kind === 1) {   // ratio of fields at two distances
                            const r2 = rcm * rng.pick([2, 3, 4, 0.5]);
                            const E1 = rng.pick([100, 200, 400, 800, 900, 1200, 3600, 1600]);
                            const E2 = E1 * (rcm / r2) ** 2;
                            if (!isRound(E2)) continue;
                            return mk(R`The electric field ${rcm} cm from a point charge is ${fmt(E1)} N/C. What is it ${fmt(r2)} cm from the same charge?`,
                                val(E2, 'N/C'), R`\(E\propto\frac{1}{r^2}\): \(${fmt(E1)}\times\left(\frac{${rcm}}{${fmt(r2)}}\right)^2=${fmt(E2)}\ \text{N/C}\).`, { E1, r1: rcm, r2, kind });
                        }
                        // find the charge
                        const Et = rng.pick([900, 1800, 3600, 4500, 9000, 18000, 36000, 90000]), rr = rng.pick([10, 20, 30, 50, 100]);
                        const Qn = Et * (rr / 100) ** 2 / K9 * 1e9;
                        if (!isRound(Qn) || Qn < 0.1) continue;
                        return mk(R`The electric field ${rr} cm from a small charged sphere is ${fmt(Et)} N/C. What is the charge on the sphere, in nC? Use \(k=9.0\times10^9\ \text{N·m}^2/\text{C}^2\).`,
                            val(Qn, 'nC'), R`\(Q=\frac{Er^2}{k}=\frac{${tn(Et)}\times${fmt(rr / 100)}^2}{9.0\times10^9}=${fmt(Qn)}\times10^{-9}\ \text{C}\).`, { E: Et, r: rr / 100, kind: 2 });
                    }
                },
            },
            {
                id: 'field-patterns', name: 'Reading field-line patterns', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 5);
                    if (kind === 4) {   // a single charge
                        const sg = rng.pick(['+', '−']);
                        return mk('The figure shows the electric field lines around a point charge. What is its sign?',
                            CA.mc(rng, sg === '+' ? 'positive' : 'negative', ['positive', 'negative', 'it could be either: field lines have no direction'], { keepOrder: true }), `The arrows point ${sg === '+' ? 'away from' : 'toward'} the charge, so it is ${sg === '+' ? 'positive' : 'negative'}.`, { kind, signs: [sg] }, patternFig('single', [sg], ['?']));
                    }
                    if (kind === 5) {   // where is the field zero between like charges?
                        const sg = rng.pick(['+', '−']), letters = rng.shuffle(['P', 'Q', 'R']);
                        const spots = [{ x: 150, y: 85 }, { x: 150, y: 22 }, { x: 24, y: 40 }];
                        const points = spots.map((p, i) => ({ ...p, label: letters[i] }));
                        return mk('Two equal charges A and B make the field shown. At which marked point is the electric field zero?',
                            CA.mc(rng, letters[0], ['P', 'Q', 'R', 'nowhere'], { keepOrder: true }), `Exactly halfway between two equal like charges their fields are equal and opposite, so they cancel: point ${letters[0]}. No field lines pass through it.`, { kind, signs: [sg, sg], zero: letters[0] }, patternFig('like', [sg, sg], [sg, sg], { points }));
                    }
                    if (kind === 0) {   // dipole: which is which
                        const signs = rng.pick([['+', '−'], ['−', '+']]);
                        const right = `A is ${signs[0] === '+' ? 'positive' : 'negative'}, B is ${signs[1] === '+' ? 'positive' : 'negative'}`;
                        return mk('The figure shows the field lines around two charges A and B. What are their signs?',
                            CA.mc(rng, right, ['A is positive, B is negative', 'A is negative, B is positive', 'both are positive', 'both are negative'], { keepOrder: true }), R`The lines run from ${signs[0] === '+' ? 'A to B' : 'B to A'}: field lines start on + and end on −.`, { kind, signs }, patternFig('dipole', signs, ['?', '?']));
                    }
                    if (kind === 1) {
                        const sg = rng.pick(['+', '−']), signs = [sg, sg];
                        const right = sg === '+' ? 'both are positive' : 'both are negative';
                        return mk('The figure shows the field lines around two charges A and B. What are their signs?',
                            CA.mc(rng, right, ['A is positive, B is negative', 'A is negative, B is positive', 'both are positive', 'both are negative'], { keepOrder: true }), R`All the lines ${sg === '+' ? 'leave' : 'arrive at'} both charges, and no lines join them: both are ${sg === '+' ? 'positive' : 'negative'}. Between them is a point of zero field.`, { kind, signs }, patternFig('like', signs, ['?', '?']));
                    }
                    if (kind === 2) {
                        const sg = rng.pick(['+', '−']);
                        const letters = rng.shuffle(['P', 'Q', 'R']), askStrong = rng.bool(0.6);
                        const points = [{ x: 150, y: 85 }, { x: 150, y: 22 }, { x: 276, y: 30 }].map((p, i) => ({ ...p, label: letters[i] }));
                        const strong = askStrong ? letters[0] : letters[2];
                        return mk(R`Two equal and opposite charges make the field shown. At which marked point is the electric field ${askStrong ? 'strongest' : 'weakest'}?`,
                            CA.mc(rng, `at ${strong}`, ['at P', 'at Q', 'at R', 'the same at all three'], { keepOrder: true }), R`The field lines are crowded together between the charges and spread out far from them: the field is ${askStrong ? 'strongest' : 'weakest'} at ${strong}.`, { kind, strong, askStrong }, patternFig('dipole', sg === '+' ? ['+', '−'] : ['−', '+'], sg === '+' ? ['+', '−'] : ['−', '+'], { points }));
                    }
                    const items = [
                        { q: 'Why can electric field lines never cross?', right: 'the field has only one direction at each point', wrong: ['the lines repel each other', 'they carry current', 'they are always straight'] },
                        { q: 'Two equal positive charges sit near each other. What is the field exactly halfway between them?', right: 'zero', wrong: ['twice the field of one charge', 'pointing toward one of the charges', 'it cannot be found'] },
                        { q: 'Charge A has 12 field lines leaving it and charge B has 4 lines leaving it. What can you say?', right: 'both are positive, and A has 3 times the charge of B', wrong: ['both are negative, and A has 3 times the charge', 'A is positive and B is negative', 'B has 3 times the charge of A'] },
                        { q: 'What do the field lines between two oppositely charged parallel plates look like?', right: 'straight, parallel and evenly spaced, from + to −', wrong: ['circles around the plates', 'curved, crowded in the middle', 'from − to +'] },
                        { q: 'At the surface of a metal conductor, electric field lines meet the surface', right: 'at right angles', wrong: ['at 45°', 'parallel to the surface', 'at any angle'] },
                        { q: 'Far away from a dipole (a + and a − charge close together), the field is', right: 'very weak, because the two charges nearly cancel', wrong: ['the same as from a single charge', 'uniform', 'stronger than near the charges'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q + (s.q.endsWith('?') ? '' : ':'), CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            {
                id: 'plates', name: 'Uniform field: E = V/d and F = qE', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const V = rng.pick([6, 12, 50, 100, 120, 200, 250, 300, 500, 1000, 1500, 2000, 5000]);
                        const dmm = rng.pick([1, 2, 2.5, 4, 5, 8, 10, 20, 25, 50]);
                        const Ev = V / (dmm / 1000);
                        const dTxt = dmm >= 10 ? `${fmt(dmm / 10)} cm` : `${fmt(dmm)} mm`;
                        if (kind === 0) {
                            const kV = Ev >= 10000;
                            const show = kV ? Ev / 1000 : Ev;
                            if (!isRound(show)) continue;
                            return mk(R`Two parallel plates ${dTxt} apart are connected to a ${fmt(V)} V supply. What is the electric field between them, in ${kV ? 'kV/m' : 'V/m'}?`,
                                val(show, kV ? 'kV/m' : 'V/m'), R`\(E=\frac{V}{d}=\frac{${tn(V)}}{${fmt(dmm / 1000)}}=${tn(Ev)}\ \text{V/m}\)${kV ? R`\(=${fmt(show)}\ \text{kV/m}\)` : ''}.`, { V, d: dmm / 1000, kind, unit: kV ? 'kV/m' : 'V/m' }, platesFig(rng.pick(['+', '−']), null, { d: dTxt }));
                        }
                        if (kind === 1) {
                            const qn = rng.pick([1, 2, 3, 4, 5, 8, 10]), u = rng.pick(['nC', 'µC']);
                            const Fv = qn * (u === 'nC' ? 1e-9 : 1e-6) * Ev;
                            const unit = Fv >= 0.1 ? 'N' : Fv >= 1e-4 ? 'mN' : 'µN';
                            const show = Fv * (unit === 'N' ? 1 : unit === 'mN' ? 1e3 : 1e6);
                            if (!isRound(show) || show < 0.1) continue;
                            return mk(R`A dust grain with charge ${qn} ${u} is between parallel plates ${dTxt} apart with ${fmt(V)} V across them. What force acts on it, in ${unit}?`,
                                val(show, unit), R`\(E=\frac{${tn(V)}}{${fmt(dmm / 1000)}}=${tn(Ev)}\ \text{V/m}\); \(F=qE=${qn}\times10^{${u === 'nC' ? -9 : -6}}\times${tn(Ev)}=${fmt(show)}\ \text{${unit}}\).`, { V, d: dmm / 1000, q: qn * (u === 'nC' ? 1e-9 : 1e-6), kind, unit });
                        }
                        // find V for a wanted field
                        const Ew = rng.pick([1000, 2000, 5000, 10000, 20000, 50000, 100000, 300000]);
                        const Vn = Ew * dmm / 1000;
                        if (!isRound(Vn) || Vn < 1 || Vn > 50000) continue;
                        return mk(R`What voltage must be put across two parallel plates ${dTxt} apart to make a uniform field of ${fmt(Ew)} V/m between them?`,
                            val(Vn, 'V'), R`\(V=Ed=${tn(Ew)}\times${fmt(dmm / 1000)}=${tn(Vn)}\ \text{V}\).`, { E: Ew, d: dmm / 1000, kind });
                    }
                },
            },
            {
                id: 'work-ev', name: 'Work, energy and voltage: W = qV', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const p = rng.pick(PARTICLES.slice(0, 3));
                        const V = rng.pick([100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000, 20000]);
                        const J = Math.abs(p.q) * E * V;
                        if (kind === 0) {
                            const ex = Math.floor(Math.log10(J)), mant = J / 10 ** ex;
                            return mk(R`${cap1(p.n)} is accelerated from rest through ${fmt(V)} V. How much kinetic energy does it gain in joules? Give the answer in units of \(10^{${ex}}\ \text{J}\). Use \(e=1.6\times10^{-19}\ \text{C}\).`,
                                val(mant, `× 10${sup(ex)} J`), R`\(W=qV=${Math.abs(p.q) === 1 ? '' : '2\\times'}1.6\times10^{-19}\times${tn(V)}=${sci(J, 3)}\ \text{J}\).`, { q: Math.abs(p.q), V, ex, kind });
                        }
                        if (kind === 1) {   // energy given in J, find V
                            const ex = Math.floor(Math.log10(J)), mant = CA.round(J / 10 ** ex, 6);
                            return mk(R`${cap1(p.n)} gains \(${tn(mant)}\times10^{${ex}}\ \text{J}\) of kinetic energy when it is accelerated from rest between two plates. What is the voltage between the plates? Use \(e=1.6\times10^{-19}\ \text{C}\).`,
                                val(V, 'V'), R`\(V=\frac{W}{q}=\frac{${tn(mant)}\times10^{${ex}}}{${Math.abs(p.q) === 1 ? '' : '2\\times'}1.6\times10^{-19}}=${tn(V)}\ \text{V}\).`, { J, q: Math.abs(p.q), kind });
                        }
                        // work done moving a charge between two points of a field / battery
                        const qn = rng.pick([2, 3, 4, 5, 10, 20, 50]), u = rng.pick(['µC', 'mC']), Vb = rng.pick([1.5, 6, 9, 12, 100, 240, 500]);
                        const W = qn * (u === 'µC' ? 1e-6 : 1e-3) * Vb, unit = W >= 0.1 ? 'J' : W >= 1e-4 ? 'mJ' : 'µJ';
                        const show = W * (unit === 'J' ? 1 : unit === 'mJ' ? 1e3 : 1e6);
                        if (!isRound(show)) continue;
                        return mk(R`How much work is done moving ${an(qn)} ${qn} ${u} charge through a potential difference of ${fmt(Vb)} V? Answer in ${unit}.`,
                            val(show, unit), R`\(W=qV=${qn}\times10^{${u === 'µC' ? -6 : -3}}\times${fmt(Vb)}=${fmt(show)}\ \text{${unit}}\).`, { q: qn * (u === 'µC' ? 1e-6 : 1e-3), V: Vb, kind, unit });
                    }
                },
            },
            {
                id: 'ratio-combined', name: 'Ratios and touching spheres', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 1);
                    if (kind === 0) {
                        for (;;) {
                            const a = rng.pick([1, 2, 3, 4, 0.5]), b = rng.pick([1, 2, 3, 0.5]), c = rng.pick([2, 3, 4, 0.5, 1.5]);
                            if (a === 1 && b === 1) continue;
                            const F0 = rng.pick([6, 9, 12, 18, 24, 36, 48, 72, 90, 120]);
                            const Fn = F0 * a * b / (c * c);
                            if (!isRound(Fn)) continue;
                            const w = x => (x === 0.5 ? 'halved' : x === 1.5 ? 'multiplied by 1.5' : x === 1 ? 'unchanged' : `multiplied by ${x}`);
                            return mk(R`The force between two point charges is ${F0} N. Charge 1 is ${w(a)}, charge 2 is ${w(b)}, and the distance between them is ${w(c)}. What is the new force?`,
                                val(Fn, 'N'), R`\(F_\text{new}=${F0}\times\frac{${fmt(a)}\times${fmt(b)}}{${fmt(c)}^2}=${fmt(Fn)}\ \text{N}\).`, { F0, a, b, c, kind });
                        }
                    }
                    for (;;) {
                        const q1 = rng.pick([2, 4, 6, 8, 10, 12, -2, -4]), q2 = rng.pick([-2, -4, -6, 2, 4, 6, 8, 0]);
                        const sh = (q1 + q2) / 2;
                        if (q1 * q2 === 0 || sh === 0 || !Number.isInteger(sh)) continue;
                        const before = Math.abs(q1 * q2), after = sh * sh;
                        const [n, d] = CA.reduce(after, before);
                        const s = x => (x > 0 ? `+${x}` : `−${-x}`);
                        const ans = CA.frac(n, d);
                        return mk(R`Two identical small metal spheres carry ${s(q1)} µC and ${s(q2)} µC. They are touched together and then put back at the same distance apart. The new force is what fraction (or multiple) of the old force? Give a fraction.`,
                            ans, R`After touching, each has \(\frac{${q1}+(${q2})}{2}=${sh}\ \mu\text{C}\). Force ∝ product of sizes: \(\frac{${sh}\times${sh}}{${Math.abs(q1)}\times${Math.abs(q2)}}=${CA.tex.frac(n, d)}\). ${q1 * q2 < 0 ? 'The attraction has become a repulsion.' : 'It is still a repulsion.'}`, { q1, q2, kind });
                    }
                },
            },
            // ── Level 3 ───────────────────────────────────────────────
            {
                id: 'superposition', name: 'Several charges on a line', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        if (kind === 0) {   // net force on one of three charges
                            const xs = [0, rng.pick([5, 10, 15, 20]), 0];
                            xs[2] = xs[1] + rng.pick([5, 10, 15, 20, 30]);
                            const qs = [rng.pick([1, 2, 3, 4, 5, 6, -1, -2, -3, -4]), rng.pick([1, 2, 3, -1, -2, -3]), rng.pick([1, 2, 4, 6, -2, -4, -6])];
                            const tgt = rng.int(0, 2);
                            let Fx = 0;
                            for (let i = 0; i < 3; i++) if (i !== tgt) {
                                const dx = (xs[tgt] - xs[i]) / 100, mag = K9 * Math.abs(qs[i] * qs[tgt]) * 1e-12 / dx ** 2;
                                Fx += mag * Math.sign(dx) * Math.sign(qs[i] * qs[tgt]);       // repulsion pushes away from i
                            }
                            if (Math.abs(Fx) < 0.1 || Math.abs(Fx) > 2000) continue;
                            const lab = (q, i) => `${q > 0 ? '+' : '−'}${Math.abs(q)} µC`;
                            const names = ['A', 'B', 'C'];
                            const q = R`Three charges lie on a straight line: A = ${lab(qs[0])} at 0 cm, B = ${lab(qs[1])} at ${xs[1]} cm and C = ${lab(qs[2])} at ${xs[2]} cm. Find the net electric force on ${names[tgt]}, in newtons, taking to the right as positive (a force to the left is negative). Use \(k=9.0\times10^9\ \text{N·m}^2/\text{C}^2\).${isRound(Fx) ? '' : SF}`;
                            const parts = [0, 1, 2].filter(i => i !== tgt).map(i => { const dx = (xs[tgt] - xs[i]) / 100, mag = K9 * Math.abs(qs[i] * qs[tgt]) * 1e-12 / dx ** 2, sgn = Math.sign(dx) * Math.sign(qs[i] * qs[tgt]); return `from ${names[i]}: ${sgn > 0 ? '+' : '−'}${sig(mag)} N`; });
                            return mk(q, val(Fx, 'N'), R`Find each force with \(F=\frac{kq_1q_2}{r^2}\) and give it a sign: ${parts.join('; ')}. Net: \(${sig(Fx)}\ \text{N}\) (${Fx > 0 ? 'to the right' : 'to the left'}).`,
                                { xs, qs, tgt, kind }, lineFig(xs.map((x, i) => ({ x, sign: qs[i] > 0 ? '+' : '−', label: `${names[i]}: ${lab(qs[i])}` }))));
                        }
                        if (kind === 1) {   // zero-force point between like charges
                            const r = rng.pick([1, 2, 3, 0.5]), q1 = rng.pick([1, 2, 3, 4]), q2 = q1 * r * r;
                            if (!Number.isInteger(q2) || q2 === q1) continue;
                            const d = rng.pick([12, 15, 18, 20, 24, 30, 36, 40, 60]), x = d / (1 + r);
                            if (!isRound(x)) continue;
                            const sg = rng.pick(['+', '−']);
                            return mk(R`A ${sg}${q1} µC charge is at 0 cm and a ${sg}${q2} µC charge is at ${d} cm. At what point between them (distance from the ${sg}${q1} µC charge, in cm) is the net force on a third charge zero?`,
                                val(x, 'cm'), R`\(\frac{k\,${q1}}{x^2}=\frac{k\,${q2}}{(${d}-x)^2}\Rightarrow\frac{${d}-x}{x}=\sqrt{${CA.tex.frac(q2, q1)}}=${fmt(r)}\Rightarrow x=\frac{${d}}{${fmt(1 + r)}}=${fmt(x)}\ \text{cm}\).`, { q1, q2, d, kind },
                                lineFig([{ x: 0, sign: sg, label: `${sg}${q1} µC` }, { x: d, sign: sg, label: `${sg}${q2} µC` }]));
                        }
                        // net field at the midpoint
                        const d = rng.pick([10, 20, 30, 40]), q1 = rng.pick([1, 2, 3, 4, 5]), q2 = rng.pick([1, 2, 3, 4, 5]), s1 = rng.pick([1, -1]), s2 = rng.pick([1, -1]);
                        const r = d / 200;
                        const E1 = K9 * q1 * 1e-9 / r ** 2 * s1, E2 = -K9 * q2 * 1e-9 / r ** 2 * s2;   // field at midpoint, + = right (charge 1 on the left)
                        const Ex = (E1 + E2) / 1000;   // kN/C
                        if (Math.abs(Ex) < 0.1) continue;
                        const lab = (q, s) => `${s > 0 ? '+' : '−'}${q} nC`;
                        return mk(R`A ${lab(q1, s1)} charge is at 0 cm and a ${lab(q2, s2)} charge is at ${d} cm. Find the electric field exactly halfway between them, in kN/C, taking to the right (toward the second charge) as positive. Use \(k=9.0\times10^9\ \text{N·m}^2/\text{C}^2\).${isRound(Ex) ? '' : SF}`,
                            val(Ex, 'kN/C'), R`Each charge is \(${fmt(r)}\ \text{m}\) away. First: \(${sig(Math.abs(E1) / 1000)}\ \text{kN/C}\) ${E1 > 0 ? 'to the right (away from +)' : 'to the left (toward −)'}; second: \(${sig(Math.abs(E2) / 1000)}\ \text{kN/C}\) ${E2 > 0 ? 'to the right (toward −)' : 'to the left (away from +)'}. Net \(${sig(Ex)}\ \text{kN/C}\).`,
                            { q1: q1 * s1, q2: q2 * s2, d, kind }, lineFig([{ x: 0, sign: s1 > 0 ? '+' : '−', label: lab(q1, s1) }, { x: d, sign: s2 > 0 ? '+' : '−', label: lab(q2, s2) }], { point: { x: d / 2, label: 'M' } }));
                    }
                },
            },
            {
                id: 'elec-vs-grav', name: 'Electric versus gravitational force', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const consts = R`Use \(k=8.99\times10^9\ \text{N·m}^2/\text{C}^2\), \(G=6.67\times10^{-11}\ \text{N·m}^2/\text{kg}^2\), \(e=1.6\times10^{-19}\ \text{C}\), \(m_p=1.67\times10^{-27}\ \text{kg}\), \(m_e=9.11\times10^{-31}\ \text{kg}\).`;
                    if (kind === 0) {   // ratio Fe/Fg
                        const pair = rng.pick([{ w: 'two protons', m1: MP, m2: MP }, { w: 'an electron and a proton', m1: ME, m2: MP }, { w: 'two electrons', m1: ME, m2: ME }]);
                        const ratio = K899 * E * E / (G * pair.m1 * pair.m2);
                        const fake = [1 / ratio, K899 * E / (G * pair.m1 * pair.m2), ratio * 1e3, ratio * 1e-3];   // upside down, e not squared, powers of ten slipped
                        const choices = fake.map(x => sciN(x));
                        const right = sciN(ratio);
                        return mk(R`How many times stronger is the electric force than the gravitational force between ${pair.w}? ${consts}`,
                            CA.mc(rng, right, choices), R`\(\frac{F_e}{F_g}=\frac{ke^2}{Gm_1m_2}\approx${sci(ratio)}\). The distance cancels, so the answer is the same at any separation.`, { kind, m1: pair.m1, m2: pair.m2 });
                    }
                    if (kind === 1) {   // force in a hydrogen atom or similar, sci-notation choices
                        const r = rng.pick([5.3e-11, 1.5e-10, 2.0e-10, 1.0e-10, 4.0e-11, 2.5e-10]);
                        const Fv = K899 * E * E / (r * r);
                        const choices = [K899 * E * E / r, Fv * 10, Fv / 10, K899 * E / (r * r)].map(x => sciU(x, 'N'));
                        return mk(R`An electron and a proton are \(${sci(r, 2)}\ \text{m}\) apart. What is the size of the electric force between them? Use \(k=8.99\times10^9\ \text{N·m}^2/\text{C}^2\) and \(e=1.6\times10^{-19}\ \text{C}\).`,
                            CA.mc(rng, sciU(Fv, 'N'), choices), R`\(F=\frac{ke^2}{r^2}=\frac{8.99\times10^9\times(1.6\times10^{-19})^2}{(${sci(r, 2)})^2}\approx${sci(Fv)}\ \text{N}\). (Forgetting to square \(r\) or \(e\) gives the wrong choices.)`, { kind, r });
                    }
                    if (kind === 2) {   // protons in a nucleus — friendly numbers in N
                        const rf = rng.pick([1.5, 2, 2.5, 3, 4, 5, 6]);   // femtometers
                        const Fv = K899 * E * E / (rf * 1e-15) ** 2;
                        return mk(R`Two protons in a nucleus are \(${fmt(rf)}\times10^{-15}\ \text{m}\) apart. Find the electric force each exerts on the other, in newtons. Use \(k=8.99\times10^9\ \text{N·m}^2/\text{C}^2\) and \(e=1.6\times10^{-19}\ \text{C}\).${SF}`,
                            approx(Fv, 'N'), R`\(F=\frac{ke^2}{r^2}=\frac{8.99\times10^9\times(1.6\times10^{-19})^2}{(${fmt(rf)}\times10^{-15})^2}\approx${sig(Fv)}\ \text{N}\) — a huge force on such a tiny particle; the strong nuclear force holds the nucleus together.`, { kind, r: rf * 1e-15 });
                    }
                    const items = [
                        { q: 'Electric forces are about 10³⁶ times stronger than gravity between protons. Why, then, does gravity control the motion of planets?', right: 'planets are electrically neutral overall, so their electric forces cancel; mass is always positive', wrong: ['electric forces stop working in space', 'gravity gets stronger with distance', 'planets are made of insulators'] },
                        { q: 'How does the ratio of the electric force to the gravitational force between two protons change if they move twice as far apart?', right: 'it stays the same — both forces fall to a quarter', wrong: ['it doubles', 'it halves', 'it becomes four times larger'] },
                        { q: 'Which statement about gravitational and electric forces is true?', right: 'both follow an inverse-square law, but gravity can only attract', wrong: ['both can attract and repel', 'gravity follows an inverse-square law but electric force does not', 'electric force can only repel'] },
                        { q: 'What holds the protons of a nucleus together despite their electric repulsion?', right: 'the strong nuclear force', wrong: ['gravity', 'the magnetic force', 'the electrons orbiting outside'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            {
                id: 'plates-advanced', name: 'Charged particles between plates', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    for (;;) {
                        if (kind === 0) {   // Millikan
                            const n = rng.int(1, 8), V = rng.pick([200, 250, 300, 400, 500, 600, 800, 1000]), dcm = rng.pick([0.5, 1, 1.5, 2]);
                            const Ef = V / (dcm / 100), mass = n * E * Ef / g;
                            const ex = Math.floor(Math.log10(mass)), mant = sig(mass / 10 ** ex, 3);
                            return mk(R`In a Millikan experiment, an oil drop of mass \(${mant}\times10^{${ex}}\ \text{kg}\) floats motionless between horizontal plates ${fmt(dcm)} cm apart with ${V} V across them. How many extra electrons does it carry? Use \(g=9.8\ \text{m/s}^2\) and \(e=1.6\times10^{-19}\ \text{C}\).`,
                                CA.num(n), R`Balanced: \(qE=mg\), with \(E=\frac{${V}}{${fmt(dcm / 100)}}=${tn(Ef)}\ \text{V/m}\). \(q=\frac{mg}{E}=\frac{${mant}\times10^{${ex}}\times9.8}{${tn(Ef)}}\approx${sci(mass * g / Ef, 3)}\ \text{C}\) \(=${n}e\).`, { kind, m: mant * 10 ** ex, V, d: dcm / 100 }, platesFig('+', '−', { d: `${fmt(dcm)} cm` }));
                        }
                        if (kind === 1) {   // speed of an electron
                            const V = rng.pick([10, 20, 50, 100, 150, 200, 300, 500, 1000]);
                            const v = Math.sqrt(2 * E * V / ME) / 1e6;
                            return mk(R`An electron starts from rest and is accelerated through ${V} V. How fast is it moving at the end? Give the speed in units of \(10^6\ \text{m/s}\). Use \(e=1.6\times10^{-19}\ \text{C}\) and \(m_e=9.11\times10^{-31}\ \text{kg}\).${SF}`,
                                approx(v, '× 10⁶ m/s'), R`\(eV=\frac12mv^2\Rightarrow v=\sqrt{\frac{2eV}{m}}=\sqrt{\frac{2\times1.6\times10^{-19}\times${V}}{9.11\times10^{-31}}}\approx${sig(v)}\times10^6\ \text{m/s}\).`, { kind, V });
                        }
                        if (kind === 2) {   // acceleration of an electron
                            const V = rng.pick([50, 100, 200, 300, 500]), dcm = rng.pick([1, 2, 2.5, 4, 5]);
                            const a = E * V / (dcm / 100) / ME, ex = Math.floor(Math.log10(a));
                            return mk(R`An electron is between parallel plates ${fmt(dcm)} cm apart with ${V} V across them. Find its acceleration, in units of \(10^{${ex}}\ \text{m/s}^2\). Use \(e=1.6\times10^{-19}\ \text{C}\) and \(m_e=9.11\times10^{-31}\ \text{kg}\).${SF}`,
                                approx(a / 10 ** ex, `× 10${sup(ex)} m/s²`), R`\(E=\frac{${V}}{${fmt(dcm / 100)}}=${tn(V / (dcm / 100))}\ \text{V/m}\); \(a=\frac{eE}{m}=\frac{1.6\times10^{-19}\times${tn(V / (dcm / 100))}}{9.11\times10^{-31}}\approx${sci(a, 3)}\ \text{m/s}^2\).`, { kind, V, d: dcm / 100, ex });
                        }
                        // energy gained part way across
                        const V = rng.pick([100, 200, 400, 500, 800, 1000, 1200, 2000]), dmm = rng.pick([10, 20, 40, 50]), xmm = dmm * rng.pick([0.25, 0.5, 0.75, 0.2, 0.4, 0.6]);
                        const p = rng.pick([{ n: 'A proton', q: 1, from: 'positive' }, { n: 'An alpha particle (charge +2e)', q: 2, from: 'positive' }, { n: 'An electron', q: 1, from: 'negative' }]);
                        const ev = p.q * V * xmm / dmm;
                        if (!isRound(ev)) continue;
                        return mk(R`${p.n} starts at rest at the ${p.from} plate of a pair of parallel plates ${dmm} mm apart, with ${V} V between them. How much kinetic energy, in eV, has it gained after moving ${fmt(xmm)} mm toward the other plate?`,
                            val(ev, 'eV'), R`The field is uniform, so the voltage crossed is \(${V}\times\frac{${fmt(xmm)}}{${dmm}}=${fmt(V * xmm / dmm)}\ \text{V}\). Energy \(=qV=${p.q === 2 ? '2e' : 'e'}\times${fmt(V * xmm / dmm)}\ \text{V}=${fmt(ev)}\ \text{eV}\).`, { kind, V, d: dmm, x: xmm, q: p.q });
                    }
                },
            },
        ],

        assignment: [
            ['coulomb-ratio', 4], ['field-direction', 4], ['field-from-force', 4], ['ev-convert', 3],
            ['coulomb-calc', 4], ['coulomb-find', 3], ['point-field', 3], ['field-patterns', 4], ['plates', 3], ['work-ev', 3], ['ratio-combined', 3],
            ['superposition', 4], ['elec-vs-grav', 4], ['plates-advanced', 4],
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
