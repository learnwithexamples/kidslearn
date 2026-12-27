/* Wireless Communications · Lesson 3: Antennas & How Radio Waves Travel */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, WL = CA.wl;
    const { INK, ACCENT, DARK, FILL } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const nf = (x, dp = 4) => {
        const r = CA.round(x, dp);
        let s = Math.abs(r).toFixed(dp);
        if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
        const [i, d] = s.split('.');
        return (r < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : '');
    };
    const tx = (x, dp) => nf(x, dp).replace(/,/g, '{,}').replace('−', '-');
    const r6 = x => CA.round(x, 6);
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    const tidy = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-6;
    const A = (v, unit) => {
        v = r6(v);
        if (isInt(v)) return CA.num(Math.round(v), unit, { show: m(tx(Math.round(v))) });
        return WL.ans(v, unit, Math.abs(v) < 1 ? 0.005 : 0.002, { show: m(tx(v)) });
    };
    const AR = (v, unit, dp) => { const s = CA.round(v, dp); return WL.ans(s, unit, 0.01, { show: m(tx(s, dp)) }); };
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const roundWords = dp => (dp === 0 ? 'to the nearest whole number' : dp === 1 ? 'to 1 decimal place' : `to ${dp} decimal places`);
    const C = 3e8, K = 4.12;   // radio horizon: d ≈ 4.12 √h km, h in meters
    const fUnit = { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9 };
    const fText = f => (f >= 1e9 ? `${nf(f / 1e9)} GHz` : f >= 1e6 ? `${nf(f / 1e6)} MHz` : `${nf(f / 1e3)} kHz`);

    // ── Figures ──────────────────────────────────────────────────────────
    const arrowHead = (x, y, deg, col = INK, s = 6) => {
        const [ax, ay] = F.polar(x, y, s, deg + 150), [bx, by] = F.polar(x, y, s, deg - 150);
        return F.poly([[ax, ay], [x, y], [bx, by]], { open: true, stroke: col, width: 1.4 });
    };

    /** A transmitting dipole on the left, ripples spreading, and a receiving dipole on the right. */
    function dipoleFig() {
        const w = 300, h = 150, cx = 52, cy = 75;
        let body = '';
        body += F.line(cx, 18, cx, 69, { stroke: DARK, width: 4 }) + F.line(cx, 81, cx, 132, { stroke: DARK, width: 4 });
        body += F.line(cx - 2, 69, 18, 69, { stroke: INK, width: 1 }) + F.line(cx - 2, 81, 18, 81, { stroke: INK, width: 1 });
        body += F.circle(14, 75, 9, { fill: '#fff' }) + F.text(14, 79, '~', { anchor: 'middle', size: 13, bold: true });
        body += F.line(cx - 12, 30, cx - 12, 58, { stroke: ACCENT, width: 1.3 }) + arrowHead(cx - 12, 30, 90, ACCENT) + arrowHead(cx - 12, 58, -90, ACCENT);
        body += F.text(cx + 8, 40, 'e⁻', { anchor: 'start', size: 10, fill: ACCENT });
        [28, 52, 76, 100, 124].forEach((r, i) => { body += F.arc(cx, cy, r + 10, -40, 40, { stroke: i % 2 ? '#a3bffa' : DARK, width: 1.4 }); });
        const rx = 262;
        body += F.line(rx, 45, rx, 72, { stroke: DARK, width: 3 }) + F.line(rx, 78, rx, 105, { stroke: DARK, width: 3 });
        body += F.line(rx + 2, 72, 284, 72, { stroke: INK, width: 1 }) + F.line(rx + 2, 78, 284, 78, { stroke: INK, width: 1 }) + F.rect(280, 66, 14, 18, { fill: '#fff', width: 1 });
        body += F.text(cx, 146, 'transmitter', { anchor: 'middle', size: 10 }) + F.text(rx + 6, 122, 'receiver', { anchor: 'middle', size: 10 });
        body += F.text(158, 12, 'radio wave spreads out at c', { anchor: 'middle', size: 10, fill: '#4a5568' });
        return F.svg(w, h, body, { label: 'dipole antennas sending and receiving' });
    }

    /** Antenna lengths: a half-wave dipole and a quarter-wave whip on a ground plane. */
    function lengthFig() {
        const w = 300, h = 150;
        let body = '';
        // dipole
        const x = 70;
        body += F.line(x, 18, x, 70, { stroke: DARK, width: 4 }) + F.line(x, 80, x, 132, { stroke: DARK, width: 4 }) + F.circle(x - 22, 75, 7, { fill: '#fff' }) + F.line(x - 15, 72, x - 2, 70, { width: 1 }) + F.line(x - 15, 78, x - 2, 80, { width: 1 });
        body += F.line(x + 18, 18, x + 18, 132, { stroke: ACCENT, width: 1.2 }) + arrowHead(x + 18, 18, 90, ACCENT) + arrowHead(x + 18, 132, -90, ACCENT);
        body += F.text(x + 24, 79, 'λ/2', { anchor: 'start', size: 12, fill: ACCENT, bold: true });
        body += F.text(x, 146, 'half-wave dipole', { anchor: 'middle', size: 10 });
        // whip
        const wx = 220;
        body += F.rect(wx - 45, 118, 90, 8, { fill: '#cbd5e0', width: 1 }) + F.line(wx, 66, wx, 118, { stroke: DARK, width: 4 });
        body += F.line(wx + 18, 66, wx + 18, 118, { stroke: ACCENT, width: 1.2 }) + arrowHead(wx + 18, 66, 90, ACCENT) + arrowHead(wx + 18, 118, -90, ACCENT);
        body += F.text(wx + 24, 96, 'λ/4', { anchor: 'start', size: 12, fill: ACCENT, bold: true });
        body += F.text(wx, 146, 'quarter-wave whip', { anchor: 'middle', size: 10 }) + F.text(wx - 52, 124, 'ground plane', { anchor: 'end', size: 8, fill: '#4a5568' });
        return F.svg(w, h, body, { label: 'antenna lengths' });
    }

    /** Top view of a radiation pattern: 'omni' (circle) or 'beam' (one main lobe). */
    function pattern(kind, label) {
        const w = 130, h = 120, cx = kind === 'beam' ? 34 : 65, cy = 56;
        let body = '';
        if (kind === 'omni') body += F.circle(cx, cy, 40, { fill: '#c3dafe', stroke: DARK, width: 1.5 });
        else {
            const pts = [];
            for (let a = -180; a <= 180; a += 3) {
                const t = a * Math.PI / 180, c = Math.cos(t);
                const r = c > 0 ? 88 * Math.pow(c, 4) : 14 * Math.pow(-c, 2);
                pts.push(F.polar(cx, cy, Math.max(r, 2), a));
            }
            body += F.poly(pts, { fill: '#c3dafe', stroke: DARK, width: 1.5 });
        }
        body += F.dot(cx, cy, { r: 4, fill: ACCENT });
        if (label) body += F.text(65, h - 4, label, { anchor: 'middle', size: 13, bold: true });
        return F.svg(w, h, body, { label: `${kind} radiation pattern` });
    }

    // The curved Earth seen from the side: center (cx, cy), radius ER.
    const E = { cx: 150, cy: 340, R: 260 };
    const onEarth = (deg, up = 0) => F.polar(E.cx, E.cy, E.R + up, deg);
    function earthBase(w, h, iono) {
        let body = '';
        if (iono) body += F.path(F.arcD(E.cx, E.cy, E.R + 60, 62, 118), { stroke: '#d6bcfa', width: 18, opacity: 0.6 })
            + F.text(w - 6, E.cy - E.R - 60 + 4 + 8, 'ionosphere', { anchor: 'end', size: 9, fill: '#6b46c1' });
        const [lx, ly] = onEarth(118), [rx, ry] = onEarth(62);
        body += F.path(`${F.arcD(E.cx, E.cy, E.R, 62, 118)}L${CA.round(lx, 2)} ${h}L${CA.round(rx, 2)} ${h}Z`, { fill: '#c6f6d5', stroke: '#2f855a', width: 1.5 });
        return body;
    }
    const tower = (deg, ht, col = INK) => {
        const [bx, by] = onEarth(deg), [tx2, ty] = onEarth(deg, ht), [l1x, l1y] = onEarth(deg + 1.2), [r1x, r1y] = onEarth(deg - 1.2);
        return F.line(bx, by, tx2, ty, { stroke: col, width: 2.5 }) + F.poly([[l1x, l1y], [tx2, ty], [r1x, r1y]], { open: true, stroke: col, width: 1 });
    };

    /** Propagation modes over a curved Earth: 'ground', 'sky' or 'los'. */
    function earthFig(mode) {
        const w = 300, h = 150;
        let body = earthBase(w, h, mode === 'sky');
        const t0 = 110;
        body += tower(t0, 16);
        if (mode === 'ground') {
            const pts = []; for (let a = t0 - 2; a >= 72; a -= 1) pts.push(onEarth(a, 5));
            body += F.poly(pts, { open: true, stroke: ACCENT, width: 2 });
            const [ex, ey] = pts[pts.length - 1];
            body += arrowHead(ex, ey, -18, ACCENT) + F.text(150, E.cy - E.R - 14, 'ground wave follows the curve', { anchor: 'middle', size: 10, fill: ACCENT });
            body += tower(70, 10, '#4a5568');
        } else if (mode === 'sky') {
            const top = onEarth(t0, 16), mid = onEarth(90, 52), down = onEarth(70, 0);
            body += F.line(top[0], top[1], mid[0], mid[1], { stroke: ACCENT, width: 2 }) + F.line(mid[0], mid[1], down[0], down[1], { stroke: ACCENT, width: 2 }) + arrowHead(down[0], down[1], Math.atan2(mid[1] - down[1], down[0] - mid[0]) * 180 / Math.PI, ACCENT);
            body += tower(70, 10, '#4a5568') + F.text(mid[0], mid[1] + 24, 'sky wave', { anchor: 'middle', size: 10, fill: ACCENT });
            const thru = onEarth(101, 82);
            body += F.line(top[0], top[1], thru[0], thru[1], { stroke: DARK, width: 1.5, dash: '4 3' }) + arrowHead(thru[0], thru[1], Math.atan2(top[1] - thru[1], thru[0] - top[0]) * 180 / Math.PI, DARK);
            body += F.text(thru[0] + 8, thru[1] + 10, 'VHF passes through', { anchor: 'start', size: 9, fill: DARK });
        } else {
            const ht = 16, d = Math.acos(E.R / (E.R + ht)) * 180 / Math.PI, hz = t0 - d;
            const top = onEarth(t0, ht), tan = onEarth(hz, 0);
            const ux = tan[0] - top[0], uy = tan[1] - top[1], L = Math.hypot(ux, uy), end = [top[0] + ux / L * 260, top[1] + uy / L * 260];
            body += F.line(top[0], top[1], end[0], end[1], { stroke: ACCENT, width: 2 }) + arrowHead(end[0], end[1], Math.atan2(-(end[1] - top[1]), end[0] - top[0]) * 180 / Math.PI, ACCENT);
            body += F.dot(tan[0], tan[1], { r: 3, fill: ACCENT }) + F.text(tan[0], tan[1] + 14, 'horizon', { anchor: 'middle', size: 9 });
            body += tower(hz + 8, 8, '#2f855a') + tower(hz - 22, 8, '#c53030');
            const okp = onEarth(hz + 8, 8), nop = onEarth(hz - 22, 8);
            body += F.text(okp[0], okp[1] - 6, '✓', { anchor: 'middle', size: 12, fill: '#2f855a', bold: true }) + F.text(nop[0] - 4, nop[1] + 24, '✗ blocked', { anchor: 'middle', size: 10, fill: '#c53030', bold: true });
        }
        if (mode === 'sky') return F.svg(w, h, body, { label: 'sky-wave propagation' });
        const cut = 40;   // no ionosphere: trim the empty sky
        return F.svg(w, h - cut, `<g transform="translate(0,-${cut})">${body}</g>`, { label: `${mode} propagation` });
    }

    // A smaller Earth for horizon problems, so two towers fit with a tangent line between them.
    const HZ = { cx: 150, cy: 360, R: 290 };
    const onH = (deg, up = 0) => F.polar(HZ.cx, HZ.cy, HZ.R + up, deg);
    /** Two antennas whose line of sight just grazes the Earth (heights exaggerated). labels: {h1, h2, d}. h2 null → one antenna and its horizon. */
    function horizonFig(lab) {
        const w = 300, h = 140;
        // Drawn heights only show which antenna is taller (not to scale).
        const a = lab.n2 == null || lab.n1 > lab.n2 ? 22 : lab.n1 === lab.n2 ? 17 : 12, b = lab.n2 == null ? 12 : lab.n1 > lab.n2 ? 12 : lab.n1 === lab.n2 ? 17 : 22;
        const d1 = Math.acos(HZ.R / (HZ.R + a)) * 180 / Math.PI, d2 = Math.acos(HZ.R / (HZ.R + b)) * 180 / Math.PI;
        const two = lab.h2 != null, t1 = two ? 90 + d1 : 90 + d1 / 2 + 6, t2 = 90 - d2, tg = two ? 90 : t1 - d1;
        const [lx] = onH(122), [rx] = onH(58);
        let body = F.path(`${F.arcD(HZ.cx, HZ.cy, HZ.R, 58, 122)}L${CA.round(lx, 2)} ${h}L${CA.round(rx, 2)} ${h}Z`, { fill: '#c6f6d5', stroke: '#2f855a', width: 1.5 });
        const tw = (deg, ht) => { const [bx, by] = onH(deg), [tx2, ty] = onH(deg, ht); return F.line(bx, by, tx2, ty, { stroke: INK, width: 2.5 }) + F.dot(tx2, ty, { r: 3, fill: ACCENT }); };
        body += tw(t1, a);
        const p1 = onH(t1, a), pt = onH(tg);
        if (two) {
            body += tw(t2, b);
            const p2 = onH(t2, b);
            body += F.line(p1[0], p1[1], p2[0], p2[1], { stroke: ACCENT, width: 1.6, dash: '5 3' });
            body += F.text(onH(t2, b)[0] + 6, onH(t2, b)[1] - 2, lab.h2, { anchor: 'start', size: 11 });
            body += F.path(F.arcD(HZ.cx, HZ.cy, HZ.R + 14, t2, t1), { stroke: DARK, width: 1, dash: '2 2' });
        } else {
            const ux = pt[0] - p1[0], uy = pt[1] - p1[1], L = Math.hypot(ux, uy);
            body += F.line(p1[0], p1[1], p1[0] + ux / L * (L + 60), p1[1] + uy / L * (L + 60), { stroke: ACCENT, width: 1.6, dash: '5 3' });
            body += F.path(F.arcD(HZ.cx, HZ.cy, HZ.R + 14, tg, t1), { stroke: DARK, width: 1, dash: '2 2' });
            body += F.text(pt[0], pt[1] + 14, 'horizon', { anchor: 'middle', size: 9 });
        }
        body += F.text(p1[0] - 6, p1[1] - 2, lab.h1, { anchor: 'end', size: 11 });
        const mid = onH(two ? (t1 + t2) / 2 : (t1 + tg) / 2, 24);
        body += F.text(mid[0], mid[1] - 4, lab.d, { anchor: 'middle', size: 11, fill: DARK, bold: true });
        body += F.text(w - 4, h - 4, 'heights not to scale', { anchor: 'end', size: 8, fill: '#4a5568' });
        return F.svg(w, h, body, { label: 'radio horizon' });
    }

    /** Flat-ground sky-wave model: up to a layer at height H, down to a receiver D away. */
    function skyGeom(lab) {
        const w = 290, h = 130, yg = 108, xm = 145, sc = Math.min(115 / lab.half, 82 / lab.Hn);
        const x0 = xm - lab.half * sc, x1 = xm + lab.half * sc, ya = yg - lab.Hn * sc;
        let body = F.rect(10, ya - 10, 270, 10, { fill: '#e9d8fd', stroke: 'none' }) + F.text(276, ya - 13, 'reflecting layer', { anchor: 'end', size: 9, fill: '#6b46c1' });
        body += F.line(10, yg, 280, yg, { stroke: '#2f855a', width: 2 });
        body += F.line(x0, yg, xm, ya, { stroke: ACCENT, width: 2 }) + F.line(xm, ya, x1, yg, { stroke: ACCENT, width: 2 });
        body += F.line(xm, ya, xm, yg, { stroke: DARK, width: 1, dash: '4 3' }) + F.rightAngle(xm, yg, -1, 0, 0, -1, 7);
        body += F.text(xm + 4, yg - ya < 40 ? ya - 13 : yg - 12, lab.H, { anchor: 'start', size: 11 });
        body += F.line(x0, yg + 10, x1, yg + 10, { stroke: INK, width: 1 }) + F.line(x0, yg + 6, x0, yg + 14, { width: 1 }) + F.line(x1, yg + 6, x1, yg + 14, { width: 1 });
        body += F.text(xm, yg + 21, lab.D, { anchor: 'middle', size: 11 });
        body += F.text(x0, yg - 6, 'T', { anchor: 'end', size: 11, bold: true }) + F.text(x1 + 2, yg - 6, 'R', { anchor: 'start', size: 11, bold: true });
        return F.svg(w, h, body, { label: 'sky-wave geometry' });
    }

    // Pythagorean triples (half-distance, height, slant) for sky-wave hops, in km.
    const HOPS = [];
    [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [9, 40, 41], [40, 9, 41], [12, 35, 37], [35, 12, 37]].forEach(([a, b, c]) => {
        for (let k = 1; k <= 200; k++) { const half = a * k, H = b * k; if (H >= 90 && H <= 400 && half >= 100 && half <= 1500 && (half * 2) % 10 === 0) HOPS.push([half, H, c * k]); }
    });


    /** Tag problems of multi-kind generators with their kind (the start of the question), so one sheet mixes the kinds. */
    const tagKinds = (gens, list) => gens.forEach(g => {
        if (!list.includes(g.id)) return;
        const inner = g.gen;
        g.gen = function (rng) { const p = inner.call(this, rng); const k = p.q.replace(/[\d,.]+/g, '#'); p.topic = g.id + ':' + k.slice(0, 26) + '…' + k.slice(-24); return p; };
    });

    const LESSON = {
        id: 3,

        tutorial: [
            {
                h: 'What an antenna does',
                html: R`
                <p>An <strong>antenna</strong> is the part of a radio that meets the outside world. It is just a piece of metal —
                   a rod, a wire, a dish, or a pattern printed inside your phone — but it does something wonderful: it turns an
                   electrical signal into a radio wave, and a radio wave back into an electrical signal.</p>
                ${F.row(dipoleFig())}
                <ul>
                    <li><strong>Sending.</strong> The transmitter pushes electrons up and down the antenna, back and forth, millions
                        of times per second — an FM antenna at 100 MHz swings them 100 million times every second. Moving charges
                        make changing electric and magnetic fields, and those changes spread outward as a radio wave at the speed
                        of light, like ripples from a hand jiggled in a pool.</li>
                    <li><strong>Receiving.</strong> When the wave reaches another antenna, its electric field pushes that antenna's
                        electrons back and forth at the same frequency, making a tiny alternating current — often far less than a
                        millionth of a watt. The receiver amplifies it.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> The electrons don't fly off the antenna — they only slosh back and
                   forth. What travels is the <em>wave</em> of electric and magnetic fields. And the same antenna works both ways:
                   a good sending antenna is also a good receiving antenna.</div>
                <div class="ca-tip">Think of a cork on a pond: a ripple from far away makes it bob up and down at the ripple's
                   frequency. A receiving antenna is the "cork" for radio waves.</div>`,
            },
            {
                h: 'How long should an antenna be?',
                html: R`
                <p>Push a child on a swing at just the right rhythm and each push adds up; push at the wrong rhythm and nothing much
                   happens. An antenna is similar: it works best (it is <strong>resonant</strong>) when its length fits the
                   wavelength. The two classic sizes are:</p>
                ${F.row(lengthFig())}
                <ul>
                    <li>A <strong>half-wave dipole</strong>: two rods end to end, fed in the middle, total length \(\frac{\lambda}{2}\).</li>
                    <li>A <strong>quarter-wave monopole</strong> or <strong>whip</strong>: one rod of length \(\frac{\lambda}{4}\) standing on a
                        metal "ground plane" (a car roof, a metal plate, or the Earth itself), which acts as the missing other half.</li>
                </ul>
                <div class="ca-formula">\[ L_{\text{dipole}} = \frac{\lambda}{2} = \frac{c}{2f} \qquad\qquad L_{\text{whip}} = \frac{\lambda}{4} = \frac{c}{4f} \]</div>
                <p><strong>Example.</strong> An FM station at 100 MHz has \(\lambda = \frac{300}{100} = 3\) m. A dipole for it is
                   \(1.5\) m long, and a whip is \(\frac{3}{4} = 0.75\) m = 75 cm — about the length of an old car radio antenna.</p>
                <div class="ca-tip">Real antennas are cut a few percent shorter than the ideal \(\frac{\lambda}{2}\) or \(\frac{\lambda}{4}\)
                   (about 95%), because waves travel a little slower along a thick metal rod. In this lesson we use the ideal
                   lengths unless a problem says otherwise.</div>`,
            },
            {
                h: 'Why phone antennas are tiny and AM towers are huge',
                html: R`
                <p>Higher frequency means shorter wavelength, which means a shorter antenna:</p>
                <table>
                    <tr><th>Signal</th><th>Frequency</th><th>\(\lambda\)</th><th>Quarter-wave \(\frac{\lambda}{4}\)</th></tr>
                    <tr><td>AM radio station</td><td>1,000 kHz</td><td>300 m</td><td>75 m — the tower itself is the antenna!</td></tr>
                    <tr><td>CB radio</td><td>27 MHz</td><td>about 11 m</td><td>about 2.8 m (a long car whip)</td></tr>
                    <tr><td>FM radio</td><td>100 MHz</td><td>3 m</td><td>75 cm</td></tr>
                    <tr><td>Cell phone (low band)</td><td>750 MHz</td><td>40 cm</td><td>10 cm</td></tr>
                    <tr><td>GPS</td><td>1,575.42 MHz</td><td>about 19 cm</td><td>about 4.8 cm</td></tr>
                    <tr><td>Wi-Fi / Bluetooth</td><td>2.4 GHz</td><td>12.5 cm</td><td>about 3.1 cm</td></tr>
                    <tr><td>Wi-Fi</td><td>5 GHz</td><td>6 cm</td><td>1.5 cm</td></tr>
                </table>
                <p>A modern phone hides several small antennas — for different cell bands, Wi-Fi, Bluetooth, GPS and NFC — often
                   using parts of its metal frame, folded or zig-zag shapes, and clever tricks to fit long-wavelength bands into a
                   small space. Using two or more antennas for the same signal also helps the phone pick out a clean signal.</p>
                <p>An AM radio cannot carry a 75 m antenna, so it uses a coil of wire wound on a ferrite rod inside the case. It
                   works, but it is far less efficient than a full-size antenna — fine for a receiver near a powerful station.</p>
                <div class="ca-warn"><strong>Divide by 2 or by 4, not both.</strong> First find \(\lambda = \frac{c}{f}\), then halve it
                   for a dipole or quarter it for a whip. And watch the units: a Wi-Fi antenna is centimeters, not meters.</div>`,
            },
            {
                h: 'Omnidirectional and directional antennas',
                html: R`
                <p>A bare light bulb lights a whole room; a flashlight puts the same light into a bright beam. Antennas come in both
                   kinds. Here they are seen from above:</p>
                ${F.row(F.cap(pattern('omni'), 'omnidirectional (vertical whip)'), F.cap(pattern('beam'), 'directional (Yagi or dish)'))}
                <ul>
                    <li><strong>Omnidirectional:</strong> a vertical whip or dipole sends equally in every horizontal direction (but
                        almost nothing straight up or down — its full 3-D pattern is shaped like a doughnut). Good for car radios,
                        phones, walkie-talkies and Wi-Fi routers, which do not know where the other end is.</li>
                    <li><strong>Directional:</strong> a <strong>Yagi</strong> (the rooftop TV antenna with many rods), a
                        <strong>dish</strong> (satellite TV, radio telescopes) or a <strong>sector</strong> panel (cell towers) focuses
                        the energy into a beam. Cell towers usually carry three sector antennas, each covering about 120°.</li>
                </ul>
                <div class="ca-key"><strong>Gain</strong> is how much stronger the signal is in the best direction compared with an
                   antenna that spreads it evenly. An antenna can't create energy: a beam is strong in one direction only because it
                   is weak everywhere else. A bigger dish makes a narrower beam with more gain — and must be pointed more
                   carefully.</div>`,
            },
            {
                h: 'Ground waves: hugging the Earth',
                html: R`
                <p>How a radio wave gets from A to B depends mostly on its frequency. There are three main routes.</p>
                ${F.row(earthFig('ground'))}
                <p><strong>Ground waves</strong> travel along the surface and follow the curve of the Earth. They work best at
                   <strong>low frequencies</strong> (LF and MF, which includes AM radio) and lose energy faster at higher frequencies.
                   They travel farthest over <strong>seawater</strong>, which conducts electricity well, and less far over dry land or
                   rock.</p>
                <p>That is how a powerful AM station covers a region of perhaps a couple of hundred kilometers <em>in the
                   daytime</em> — even behind hills, where an FM station would fade.</p>
                <div class="ca-tip">Submarines use very low frequencies (VLF, around 20 kHz) because seawater absorbs radio waves;
                   only very long waves get even a few tens of meters below the surface.</div>`,
            },
            {
                h: 'Sky waves: bouncing off the ionosphere',
                html: R`
                ${F.row(earthFig('sky'))}
                <p>High above the weather, from about 60 km to 1,000 km up, ultraviolet light and X-rays from the Sun knock electrons
                   off gas atoms. This electrically charged region is the <strong>ionosphere</strong>. For HF radio waves it acts like
                   a mirror in the sky: it bends (refracts) them back down to Earth, far from the transmitter. They can bounce off the
                   ground and up again, hopping thousands of kilometers. This is a <strong>sky wave</strong>.</p>
                <table>
                    <tr><th>Layer</th><th>Height</th><th>What it does</th></tr>
                    <tr><td>D</td><td>about 60–90 km</td><td>daytime only; <strong>absorbs</strong> MF (AM) and low HF waves</td></tr>
                    <tr><td>E</td><td>about 90–150 km</td><td>reflects some waves, strongest by day</td></tr>
                    <tr><td>F</td><td>about 150–500 km</td><td>the main "mirror" for HF; lasts through the night</td></tr>
                </table>
                <ul>
                    <li><strong>Shortwave (HF, 3–30 MHz)</strong> broadcasters and ham radio operators use sky waves to reach other
                        continents.</li>
                    <li><strong>Why AM travels farther at night:</strong> in daytime the D layer soaks up AM waves heading skyward, so
                        only the ground wave gets through. After sunset the D layer fades away, AM waves reach the higher layers and
                        come back down hundreds of kilometers away. That is why at night you can hear distant AM stations — and why
                        some AM stations must lower their power after sunset so they don't interfere with far-off stations on the
                        same frequency.</li>
                    <li><strong>VHF and higher</strong> (FM, TV, phones, Wi-Fi, GPS) normally pass straight through the ionosphere into
                        space. That is bad for long-distance broadcasting, but perfect for talking to satellites.</li>
                </ul>
                <div class="ca-warn">Between where the ground wave dies out and where the first sky wave comes down there can be a
                   <strong>skip zone</strong> where a shortwave station can't be heard — even though people much farther away hear it
                   well.</div>`,
            },
            {
                h: 'Line of sight and the radio horizon',
                html: R`
                ${F.row(earthFig('los'))}
                <p>VHF and higher frequencies travel in nearly straight lines, so the transmitter and receiver must "see" each other.
                   Because the Earth is round, the ground eventually bulges up and blocks the path: the <strong>horizon</strong>.
                   The air bends radio waves slightly around the curve, so the <strong>radio horizon</strong> is a little farther
                   than the horizon you see. For an antenna \(h\) meters high, we will use:</p>
                <div class="ca-formula">\[ d \approx 4.12\sqrt{h} \ \text{km} \qquad (h \text{ in meters}) \]
                   \[ \text{two antennas: } d \approx 4.12\left(\sqrt{h_1} + \sqrt{h_2}\right) \ \text{km} \]</div>
                ${F.row(horizonFig({ h1: 'h₁', h2: 'h₂', d: 'd', n1: 2, n2: 1 }))}
                <p><strong>Example.</strong> An FM antenna on a 100 m tower: \(d = 4.12\sqrt{100} = 41.2\) km to the radio horizon. A
                   car antenna about 1 m high adds \(4.12\sqrt1 = 4.12\) km, so they can reach each other up to about
                   \(4.12(10 + 1) = 45.3\) km apart (more with a very strong station). That is why FM and TV towers are tall and
                   are often built on hilltops.</p>
                <div class="ca-warn"><strong>Height grows slowly into range.</strong> Because of the square root, doubling the range
                   needs <strong>4 times</strong> the height. (The visible horizon uses 3.57 instead of 4.12; in this course we always
                   use 4.12 for radio.)</div>`,
            },
            {
                h: 'Walls, water, hills and buildings',
                html: R`
                <p>On the way, radio waves meet obstacles. Four things can happen:</p>
                <table>
                    <tr><th>Effect</th><th>What happens</th><th>Everyday example</th></tr>
                    <tr><td><strong>Absorption</strong></td><td>the material soaks up some energy</td><td>Wi-Fi weakens through concrete and brick walls, a fish tank, people and leafy trees (all contain water)</td></tr>
                    <tr><td><strong>Reflection</strong></td><td>the wave bounces off</td><td>metal and buildings reflect signals; a metal elevator blocks your phone</td></tr>
                    <tr><td><strong>Diffraction</strong></td><td>the wave bends around edges</td><td>AM radio is still heard behind a hill; long waves bend more</td></tr>
                    <tr><td><strong>Passing through</strong></td><td>the wave goes on, a bit weaker</td><td>radio goes through wooden walls, glass and drywall</td></tr>
                </table>
                <div class="ca-key"><strong>Rule of thumb.</strong> Lower frequencies (longer waves) bend around hills and buildings
                   better and pass through walls with less loss. Higher frequencies are blocked more easily, but they can carry
                   more data and need smaller antennas.</div>
                <ul>
                    <li>2.4 GHz Wi-Fi reaches farther through walls than 5 GHz or 6 GHz Wi-Fi.</li>
                    <li>Low-band cell signals (600–900 MHz) cover huge areas and reach inside buildings; 5G millimeter-wave signals
                        (24–47 GHz) can be blocked by a wall, a tree or even your hand, so they need many small cells.</li>
                    <li>Reflections mean a signal can arrive by several paths at once (<strong>multipath</strong>). The copies can add
                        up or cancel, which is why moving your phone a few centimeters can change the signal.</li>
                </ul>
                <div class="ca-warn"><strong>"Higher frequency travels farther" is false.</strong> All radio waves travel at the same
                   speed, and in everyday conditions higher frequencies usually reach <em>less</em> far because obstacles absorb them
                   more.</div>`,
            },
        ],

        summary: [
            { topic: 'Antennas', points: [
                'Electrons slosh back and forth → changing fields → a radio wave.',
                'A passing wave makes a tiny current in a receiving antenna. Same antenna sends and receives.',
            ] },
            { topic: 'Antenna length', points: [
                R`Dipole \(\frac{\lambda}{2}\); whip (monopole) \(\frac{\lambda}{4}\). Find \(\lambda = c/f\) first.`,
                'FM 100 MHz: dipole 1.5 m, whip 75 cm. Wi-Fi 2.4 GHz: whip ≈ 3.1 cm.',
                'Omnidirectional vs directional (Yagi, dish, sector). Gain = focusing, not extra energy.',
            ] },
            { topic: 'Three routes', points: [
                'Ground wave (LF/MF, AM by day). Sky wave off the ionosphere (HF; AM at night).',
                'Line of sight for VHF and up: radio horizon d ≈ 4.12√h km.',
                'Two antennas: d ≈ 4.12(√h₁ + √h₂) km. Double range needs 4 × height.',
            ] },
            { topic: 'Obstacles', points: [
                'Absorption (walls, water, bodies), reflection (metal), diffraction (bending around).',
                'Lower frequency: bends and penetrates better. Higher: blocked more, more data.',
            ] },
        ],

        examples: [
            {
                title: 'An FM whip antenna',
                q: R`What length should a quarter-wave whip antenna be for an FM station at 100 MHz?`,
                steps: [
                    R`\(\lambda = \frac{c}{f} = \frac{300{,}000{,}000}{100{,}000{,}000} = 3\) m.`,
                    R`A whip is a quarter wavelength: \(\frac{3}{4} = 0.75\) m = 75 cm.`,
                ],
                answer: R`75 cm`,
            },
            {
                title: 'A Wi-Fi dipole',
                q: R`Find the length of a half-wave dipole for 5 GHz Wi-Fi, in centimeters.`,
                steps: [
                    R`\(\lambda = \frac{3\times10^8}{5\times10^9} = 0.06\) m = 6 cm.`,
                    R`Half of that: \(\frac{6}{2} = 3\) cm. Tiny enough to hide inside a laptop lid.`,
                ],
                answer: R`3 cm`,
            },
            {
                title: 'Frequency from an antenna',
                q: R`An AM radio station's tower is a quarter-wave antenna 100 m tall. What frequency does the station use, in kHz?`,
                steps: [
                    R`The tower is \(\frac{\lambda}{4}\), so \(\lambda = 4 \times 100 = 400\) m.`,
                    R`\(f = \frac{c}{\lambda} = \frac{300{,}000{,}000}{400} = 750{,}000\) Hz \(= 750\) kHz.`,
                ],
                answer: R`750 kHz`,
            },
            {
                title: 'The radio horizon',
                q: R`A lifeguard's radio antenna is mounted 16 m above the sea. How far away is its radio horizon? Use \(d = 4.12\sqrt{h}\).`,
                fig: horizonFig({ h1: 'h = 16 m', d: 'd = ?' }),
                steps: [
                    R`\(\sqrt{16} = 4\).`,
                    R`\(d = 4.12 \times 4 = 16.48\) km.`,
                ],
                answer: R`16.48 km`,
            },
            {
                title: 'Two antennas',
                q: R`A TV tower is 225 m tall. A house has its antenna on the roof, 9 m up. What is the greatest distance at which the house can have a line-of-sight path to the tower?`,
                fig: horizonFig({ h1: '225 m', h2: '9 m', d: 'd = ?', n1: 225, n2: 9 }),
                steps: [
                    R`Each antenna has its own horizon distance; add them: \(d = 4.12(\sqrt{h_1} + \sqrt{h_2})\).`,
                    R`\(\sqrt{225} = 15\) and \(\sqrt9 = 3\).`,
                    R`\(d = 4.12 \times (15 + 3) = 4.12 \times 18 = 74.16\) km.`,
                ],
                answer: R`74.16 km`,
            },
            {
                title: 'A sky-wave hop',
                q: R`A shortwave signal goes up to a reflecting layer 400 km high and comes back down to a receiver 600 km from the transmitter. Treating the ground as flat and the reflection as happening halfway, how long is the signal's path, and how long does the trip take?`,
                fig: skyGeom({ H: '400 km', D: '600 km', half: 300, Hn: 400 }),
                steps: [
                    R`Each half is a right triangle with legs 300 km (half of 600) and 400 km.`,
                    R`Slant distance \(= \sqrt{300^2 + 400^2} = \sqrt{250{,}000} = 500\) km, so the path is \(2 \times 500 = 1{,}000\) km.`,
                    R`Time \(= \frac{1000}{300{,}000} \approx 0.00333\) s \(\approx 3.33\) ms.`,
                ],
                answer: R`1,000 km, about 3.33 ms`,
            },
        ],

        practice: [
            {
                id: 'antenna-basics', name: 'How antennas work', level: 1,
                gen(rng) {
                    const fm = rng.pick([88.5, 94.7, 100, 101.1, 104.3, 106.7]);
                    const bank = [
                        ['What happens inside a transmitting antenna?', 'Electrons are pushed back and forth at the radio frequency.', ['Electrons fly off the end of the antenna into the air.', 'The antenna vibrates like a loudspeaker.', 'A steady current flows one way only.']],
                        ['What does a receiving antenna produce when a radio wave passes it?', 'a tiny alternating current at the same frequency as the wave', ['a sound you can hear', 'a large steady current', 'a flash of light']],
                        [`An FM antenna sends a ${fm} MHz signal. How often do the electrons in it swing back and forth?`, `${nf(fm)} million times per second`, [`${nf(fm)} times per second`, 'once per second', '343 times per second']],
                        ['What actually travels from a transmitting antenna to your radio?', 'a wave of changing electric and magnetic fields', ['electrons from the antenna', 'air pushed by the antenna', 'sound from the antenna']],
                        ['Can the same antenna be used to send and to receive?', 'Yes — a good sending antenna is also a good receiving antenna.', ['No — sending and receiving need opposite designs.', 'Only if it is made of plastic.', 'Only at night.']],
                        ['The signal a phone antenna picks up from a tower a few kilometers away is usually…', 'far less than a millionth of a watt', ['about as strong as the tower sends', 'about 100 watts', 'stronger than the tower sends']],
                        ['Which material makes a good antenna?', 'a metal, such as copper or aluminum', ['plastic', 'glass', 'dry wood']],
                        ['What sets the frequency of the radio wave an antenna sends?', 'how many times per second the transmitter pushes the electrons back and forth', ['the color of the antenna', 'how tall the antenna is, and nothing else', 'how much power the transmitter uses']],
                        ['A transmitting antenna is most like…', 'a hand jiggling in a pool, making ripples spread out', ['a hose spraying water across a yard', 'a magnet attracting nails', 'a fan blowing air']],
                        ['Why are antennas usually made a particular length?', 'An antenna works best when its length matches the wavelength (such as λ/2 or λ/4).', ['Longer is always better.', 'Length doesn\u2019t matter at all.', 'Only to make them look tidy.']],
                        ['Which is a half-wave dipole?', 'two rods end to end, fed in the middle, λ/2 long in total', ['one rod λ/4 long standing on a metal plate', 'a curved metal dish', 'a coil of wire on a ferrite rod']],
                        ['What does a quarter-wave whip antenna need under it to work well?', 'a metal ground plane, such as a car roof', ['a plastic base', 'a battery', 'a loudspeaker']],
                        ['Why does a pocket AM radio use a coil of wire on a ferrite rod as its antenna?', 'A full-size antenna for AM\u2019s long waves would be far too big to carry.', ['It is the radio\u2019s speaker magnet.', 'It stores electricity like a battery.', 'It controls the volume.']],
                        ['The electrons in a transmitting antenna…', 'only move back and forth a tiny distance', ['travel to the receiver at the speed of light', 'leave the antenna and never come back', 'stay perfectly still']],
                    ];
                    const [qn, right, wrong] = rng.pick(bank);
                    return mk(qn, CA.mc(rng, right, wrong), R`${right[0].toUpperCase() + right.slice(1)}${/[.?!]$/.test(right) ? '' : '.'} Moving charges in an antenna launch the wave; the wave makes charges move in a receiving antenna.`, { right });
                },
            },
            {
                id: 'quarter-half', name: 'Antenna length from wavelength', level: 1,
                gen(rng) {
                    const unit = rng.pick(['m', 'm', 'cm']);
                    const lam = rng.pick(unit === 'm' ? [1, 1.2, 2, 2.4, 3, 4, 6, 8, 10, 11, 20, 40, 80, 200, 300] : [6, 8, 10, 12, 12.5, 16, 20, 24, 30, 36, 40, 50, 60]);
                    const dip = rng.bool(), L = lam / (dip ? 2 : 4);
                    if (!tidy(L, 3)) return this.gen(rng);
                    const what = dip ? 'a half-wave dipole' : 'a quarter-wave whip (monopole)';
                    return mk(R`A radio signal has a wavelength of ${nf(lam)} ${unit}. How long should ${what} for it be, in ${unit}?`, A(L, unit),
                        R`${dip ? 'A dipole is half a wavelength' : 'A whip is a quarter of a wavelength'}: \(\frac{${tx(lam)}}{${dip ? 2 : 4}} = ${tx(L)}\) ${unit}.`, { lam, div: dip ? 2 : 4 });
                },
            },
            {
                id: 'propagation-mode', name: 'Ground wave, sky wave or line of sight?', level: 1,
                gen(rng) {
                    const GW = 'ground wave', SW = 'sky wave (off the ionosphere)', LS = 'line of sight';
                    const choices = [GW, SW, LS];
                    const km = rng.pick([30, 50, 80, 100, 150]);
                    const far = rng.pick([800, 1000, 1200, 1500, 2000]);
                    const bank = [
                        [`At noon, you listen to an AM station ${km} km away, behind a range of low hills.`, GW],
                        [`At midnight, you pick up an AM station ${nf(far)} km away that you can never hear in the daytime.`, SW],
                        ['A shortwave (HF) broadcast from Europe is heard by a listener in the United States.', SW],
                        ['A ham radio operator in California talks to Australia on 14 MHz.', SW],
                        [`Your car radio plays an FM station whose tower is ${rng.pick([20, 25, 30, 40])} km away on a hilltop.`, LS],
                        ['Your phone gets signals from a GPS satellite overhead.', LS],
                        ['A satellite TV dish receives a signal from a satellite above the equator.', LS],
                        ['An airplane pilot talks to the control tower on 120 MHz.', LS],
                        ['Two friends use walkie-talkies at 462 MHz across a lake.', LS],
                        [`In the daytime, a ship ${rng.pick([150, 200, 250, 300])} km out to sea receives a 2 MHz radio message sent along the sea surface.`, GW],
                        ['Your phone connects to a cell tower 3 km away that you can see from your window.', LS],
                        ['Astronauts on the Moon talk to Earth by radio.', LS],
                        ['A powerful AM station covers its home region in the daytime, following the curve of the Earth.', GW],
                        ['An HF signal hops between the ionosphere and the ground to cross an ocean.', SW],
                        [`A racing drone ${rng.pick([300, 500, 800])} m away sends live video to its pilot at 5.8 GHz.`, LS],
                        ['A UHF TV station broadcasts to homes within about 60 km of its tall tower.', LS],
                        ['A weather satellite sends pictures down to a ground station.', LS],
                        [`At night, a listener in Canada hears a shortwave station in Brazil on ${rng.pick(['9.6', '11.8', '6.1'])} MHz.`, SW],
                        [`In the daytime, a farm ${rng.pick([90, 120, 160])} km from a powerful AM transmitter receives it steadily, even though the tower is far below the horizon.`, GW],
                        [`At night, a truck driver hears an AM station from a city ${rng.pick([700, 900, 1100])} km away in another state.`, SW],
                    ];
                    const [sit, right] = rng.pick(bank);
                    return mk(R`${sit} How does the signal mainly travel?`, CA.mc(rng, right, choices, { keepOrder: true }),
                        R`${right === GW ? 'Low-frequency (LF/MF) waves follow the curve of the Earth as ground waves, especially by day.' : right === SW ? 'HF waves (and AM waves at night) bounce off the ionosphere and come back down far away.' : 'VHF and higher frequencies travel in straight lines, so the two ends must "see" each other (or one is in space).'}`, { right });
                },
            },
            {
                id: 'antenna-pattern', name: 'Omnidirectional or directional?', level: 1,
                gen(rng) {
                    const OM = 'an omnidirectional antenna (such as a vertical whip)', DIR = 'a directional antenna (such as a dish or Yagi)';
                    const bank = [
                        ['A car radio must receive stations in every direction while the car turns corners. Which antenna suits it best?', OM, [DIR, 'no antenna at all', 'a dish pointed straight up']],
                        ['A house wants satellite TV from one satellite fixed in the sky. Which antenna suits it best?', DIR, [OM, 'a ferrite-rod coil', 'a short wire inside the TV']],
                        ['A family far from the city wants TV from a single distant tower to the north. Which antenna suits it best?', 'a Yagi on the roof, pointed north', ['an omnidirectional whip on the TV', 'a dish pointed straight up', 'a coil of wire on a ferrite rod']],
                        ['A Wi-Fi router in the middle of a home must reach every room. Which antenna suits it best?', OM, [DIR, 'a large dish', 'a Yagi pointed at the front door']],
                        ['Two office buildings 5 km apart want a fast fixed radio link between them. Which antennas suit them best?', 'directional dishes pointed at each other', ['omnidirectional whips', 'ferrite-rod coils', 'no antennas: radio can\u2019t do this']],
                        ['How does a vertical whip antenna send its signal?', 'equally in all horizontal directions, with almost nothing straight up', ['only straight up', 'in one narrow beam', 'only downward into the ground']],
                        ['What does it mean when a dish antenna has high gain?', 'It concentrates its power into a narrow beam in one direction.', ['It creates extra energy.', 'It makes the radio waves travel faster.', 'It sends equally in all directions.']],
                        ['Why must a satellite TV dish be pointed very carefully?', 'Its beam is very narrow, so a small error misses the satellite.', ['Otherwise the waves travel too slowly.', 'Dishes only work at night.', 'It must face the Sun to work.']],
                        ['A cell tower usually carries three panel (sector) antennas. About how much of the circle does each cover?', 'about 120°', ['about 360°', 'about 10°', 'about 180°']],
                        ['Compared with a small dish, a bigger dish at the same frequency makes…', 'a narrower beam with more gain', ['a wider beam with less gain', 'exactly the same beam', 'waves with a longer wavelength']],
                        ['A flashlight is to a bare light bulb as…', 'a directional antenna is to an omnidirectional antenna', ['an omnidirectional antenna is to a directional antenna', 'a receiver is to a transmitter', 'sound is to radio']],
                    ];
                    if (rng.bool(0.3)) {
                        const omniFirst = rng.bool(), want = rng.bool() ? 'omni' : 'dir';
                        const fig = F.row(pattern(omniFirst ? 'omni' : 'beam', 'A'), pattern(omniFirst ? 'beam' : 'omni', 'B'));
                        const letter = (want === 'omni') === omniFirst ? 'A' : 'B';
                        return mk(R`The diagrams show two antennas' radiation patterns seen from above (the dot is the antenna). Which one is the ${want === 'omni' ? 'omnidirectional antenna, like a vertical whip on a walkie-talkie' : 'directional antenna, like a Yagi or a dish'}?`,
                            CA.mc(rng, letter, ['A', 'B', 'both', 'neither'], { keepOrder: true }), R`An omnidirectional pattern is a circle around the antenna; a directional pattern is a long beam to one side. So the answer is ${letter}.`, { right: letter, omniFirst, want }, fig);
                    }
                    const [qn, right, wrong] = rng.pick(bank);
                    return mk(qn, CA.mc(rng, right, wrong), R`Omnidirectional antennas cover all horizontal directions; directional antennas (Yagi, dish, sector) focus energy into a beam. Answer: ${right}.`.replace('..', '.'), { right });
                },
            },
            {
                id: 'obstacles', name: 'Absorption, reflection and diffraction', level: 1,
                gen(rng) {
                    const AB = 'absorption', RF = 'reflection', DF = 'diffraction';
                    const id = [
                        ['A radio signal bends around the edge of a hill and is still heard in the valley behind it.', DF],
                        ['A cell signal bounces off the side of a tall metal-and-glass building.', RF],
                        ['Wi-Fi gets weaker after passing through a thick concrete wall.', AB],
                        ['Your Wi-Fi is weak in the room behind a large fish tank.', AB],
                        ['A crowd of people at a concert weakens everyone\u2019s phone signal.', AB],
                        ['A TV signal arrives at a house both directly and as an echo off a nearby hill.', RF],
                        ['An AM station can be heard behind a large building, even though there is no straight path.', DF],
                        ['A garden\u2019s leafy trees weaken a Wi-Fi signal more in summer than in winter.', AB],
                        ['A radar wave hits an airplane\u2019s metal body and comes back to the radar.', RF],
                    ];
                    const other = [
                        ['Which material blocks radio waves best?', 'metal', ['wood', 'glass', 'drywall']],
                        ['Why does your phone often lose signal inside a metal elevator?', 'The metal box reflects and blocks radio waves.', ['Elevators are too high up.', 'The elevator\u2019s lights absorb the signal.', 'Phones switch off when they move.']],
                        ['Which bends around hills and buildings better?', 'long waves (low frequency)', ['short waves (high frequency)', 'They bend exactly the same.', 'Neither: radio waves never bend.']],
                        ['Why can\u2019t a submarine deep underwater receive ordinary radio stations?', 'Seawater absorbs radio waves.', ['Radio waves are too slow underwater.', 'The submarine is too far from the tower.', 'Water reflects all sound.']],
                        ['A signal arrives at your phone by several paths at once after bouncing off buildings. This is called…', 'multipath', ['diffraction', 'the skip zone', 'a ground wave']],
                    ];
                    if (rng.bool(0.65)) {
                        const [sit, right] = rng.pick(id);
                        return mk(R`${sit} Which effect is this?`, CA.mc(rng, right, [AB, RF, DF, 'refraction'].filter(x => x !== right)),
                            R`${right === AB ? 'Absorption: the material soaks up some of the wave\u2019s energy (water, concrete and bodies are good absorbers).' : right === RF ? 'Reflection: the wave bounces off (metal and big buildings reflect well).' : 'Diffraction: the wave bends around an edge; long waves bend the most.'}`, { right });
                    }
                    const [qn, right, wrong] = rng.pick(other);
                    return mk(qn, CA.mc(rng, right, wrong), R`Answer: ${right}${/[.?!]$/.test(right) ? '' : '.'} Lower frequencies bend and pass through obstacles better; metal reflects; water absorbs.`, { right });
                },
            },
            {
                id: 'antenna-from-f', name: 'Antenna length from frequency', level: 2,
                gen(rng) {
                    const S = [
                        ['an FM station at 100 MHz', 100e6], ['an FM station at 96 MHz', 96e6], ['an FM station at 90 MHz', 90e6], ['an FM station at 88.5 MHz', 88.5e6], ['an FM station at 105.9 MHz', 105.9e6],
                        ['a CB radio at 27 MHz', 27e6], ['a ham radio on 146 MHz', 146e6], ['an airplane radio at 125 MHz', 125e6], ['a TV station at 600 MHz', 600e6], ['a TV station at 500 MHz', 500e6],
                        ['a cell phone band at 750 MHz', 750e6], ['a cell phone band at 850 MHz', 850e6], ['a cell phone band at 1,900 MHz', 1900e6], ['GPS at 1,575.42 MHz', 1575.42e6],
                        ['Wi-Fi at 2.4 GHz', 2.4e9], ['Wi-Fi at 5 GHz', 5e9], ['Wi-Fi at 6 GHz', 6e9], ['Bluetooth at 2.4 GHz', 2.4e9], ['a 5G signal at 3.75 GHz', 3.75e9],
                        ['an AM station at 1,000 kHz', 1e6], ['an AM station at 750 kHz', 750e3], ['an AM station at 1,500 kHz', 1.5e6], ['an AM station at 600 kHz', 600e3],
                    ];
                    const [d, f] = rng.pick(S), dip = rng.bool(), lam = C / f, L = lam / (dip ? 2 : 4);
                    const unit = L >= 2 ? 'm' : 'cm', val = unit === 'm' ? L : L * 100;
                    const clean = tidy(val, 2), dp = val >= 100 ? 0 : 1;
                    const what = dip ? 'half-wave dipole' : 'quarter-wave whip';
                    return mk(R`How long is an ideal ${what} for ${d}, in ${unit === 'm' ? 'meters' : 'centimeters'}${clean ? '' : `, ${roundWords(dp)}`}?`, clean ? A(val, unit) : AR(val, unit, dp),
                        R`\(\lambda = \frac{c}{f} = \frac{3\times10^8}{${tx(f)}} ${tidy(lam, 4) ? '=' : '\\approx'} ${tx(lam, 4)}\) m. ${dip ? 'Half' : 'A quarter'} of that: \(${tx(lam, 4)} \div ${dip ? 2 : 4} ${clean ? '=' : '\\approx'} ${tx(L, 4)}\) m${unit === 'cm' ? R` \(${clean ? '=' : '\\approx'} ${tx(clean ? val : CA.round(val, dp), clean ? 2 : dp)}\) cm` : ''}.`, { f, div: dip ? 2 : 4, unit });
                },
            },
            {
                id: 'f-from-antenna', name: 'Frequency from antenna length', level: 2,
                gen(rng) {
                    const dip = rng.bool(), div = dip ? 2 : 4;
                    const opts = [['m', [25, 50, 60, 75, 100, 125, 150], 'kHz'], ['m', [1.5, 2.5, 3, 5, 7.5], 'MHz'], ['cm', [25, 30, 37.5, 50, 60, 75, 100, 150], 'MHz'], ['cm', [1.25, 1.5, 2.5, 3, 3.125, 5, 6, 7.5, 10], 'GHz']];
                    const [u, Ls, fu] = rng.pick(opts), Lv = rng.pick(Ls), Lm = u === 'cm' ? Lv / 100 : Lv;
                    const lam = Lm * div, f = C / lam, fv = f / fUnit[fu];
                    if (!tidy(fv, 3) || fv < 0.1 || (fu === 'kHz' && fv < 100) || (fu === 'MHz' && fv >= 3000)) return this.gen(rng);
                    const thing = dip ? 'half-wave dipole' : (fu === 'kHz' ? 'quarter-wave antenna tower' : 'quarter-wave whip antenna');
                    return mk(R`A ${thing} is ${nf(Lv)} ${u} ${fu === 'kHz' && !dip ? 'tall' : 'long'}. What frequency is it designed for, in ${fu}?`, A(fv, fu),
                        R`\(\lambda = ${div} \times ${tx(Lm)} = ${tx(lam)}\) m, so \(f = \frac{c}{\lambda} = \frac{300{,}000{,}000}{${tx(lam)}} = ${tx(f)}\) Hz \(= ${tx(fv)}\) ${fu}.`, { L: Lm, div, fu });
                },
            },
            {
                id: 'horizon-one', name: 'The radio horizon: d = 4.12√h', level: 2,
                gen(rng) {
                    const ctx = [
                        ['A ship\u2019s radio antenna is mounted', [9, 16, 25, 36]], ['A lifeguard tower\u2019s antenna is', [4, 9, 16]],
                        ['An FM station\u2019s antenna is', [81, 100, 144, 196, 225, 256, 324, 400]], ['A drone carrying a radio hovers', [49, 64, 100, 121]],
                        ['A radio repeater on a mountaintop is', [400, 625, 900, 1600]], ['An airplane is flying', [3600, 6400, 8100, 10000]],
                        ['A ranger\u2019s antenna on a fire lookout tower is', [25, 36, 49]], ['A TV transmitter\u2019s antenna is', [169, 225, 289, 361, 484]],
                    ];
                    const [who, hs] = rng.pick(ctx), h = rng.pick(hs), s = Math.sqrt(h), d = K * s;
                    const above = who.includes('flying') || who.includes('hovers') ? `${nf(h)} m above the ground` : who.includes('mountaintop') ? `${nf(h)} m above the surrounding plain` : `${nf(h)} m above the ${who.includes('ship') || who.includes('lifeguard') ? 'sea' : 'ground'}`;
                    if (rng.bool(0.3)) {
                        return mk(R`${who} ${above}. How high would it have to be for its radio horizon to be ${nf(K * s * 2)} km away, in meters? Use \(d = 4.12\sqrt{h}\).`, A(4 * h, 'm'),
                            R`\(\sqrt{h} = \frac{${tx(K * s * 2)}}{4.12} = ${2 * s}\), so \(h = ${2 * s}^2 = ${tx(4 * h)}\) m. (Twice the range needs 4 times the height.)`, { d: K * s * 2, ask: 'h' }, horizonFig({ h1: 'h = ?', d: `${nf(K * s * 2)} km` }));
                    }
                    return mk(R`${who} ${above}. How far away is its radio horizon, in km? Use \(d = 4.12\sqrt{h}\).`, A(d, 'km'),
                        R`\(\sqrt{${tx(h)}} = ${s}\), so \(d = 4.12 \times ${s} = ${tx(d)}\) km.`, { h, ask: 'd' }, horizonFig({ h1: `${nf(h)} m`, d: 'd = ?' }));
                },
            },
            {
                id: 'horizon-two', name: 'Two antennas: d = 4.12(√h₁ + √h₂)', level: 2,
                gen(rng) {
                    const T = [['A TV tower', [100, 144, 196, 225, 256, 324, 400]], ['An FM tower', [64, 81, 100, 121, 144, 169]], ['A cell tower', [25, 36, 49, 64]], ['A ship\u2019s mast antenna', [16, 25, 36]], ['A coast guard antenna on a cliff', [49, 64, 81, 100]]];
                    const Rx = [['a car antenna', [1.44, 2.25]], ['a rooftop antenna', [4, 6.25, 9, 16]], ['a hiker\u2019s radio held up', [2.25]], ['a small boat\u2019s antenna', [2.25, 4, 6.25]], ['an antenna on a second ship', [9, 16, 25]]];
                    const [tn, th] = rng.pick(T), [rn, rh] = rng.pick(Rx), h1 = rng.pick(th), h2 = rng.pick(rh);
                    const a = Math.sqrt(h1), b = Math.sqrt(h2), d = K * (a + b);
                    const fig = horizonFig({ h1: `${nf(h1)} m`, h2: `${nf(h2)} m`, d: 'd = ?', n1: h1, n2: h2 });
                    if (rng.bool(0.35)) {
                        const D = rng.pick([Math.round(d * 0.8), Math.round(d * 0.9), Math.round(d * 1.1), Math.round(d * 1.25)]);
                        const ok = D < d;
                        return mk(R`${tn} has its antenna ${nf(h1)} m high. Can ${rn} ${nf(h2)} m high, ${D} km away, have a line-of-sight path to it? Use \(d = 4.12(\sqrt{h_1} + \sqrt{h_2})\).`,
                            CA.mc(rng, ok ? `Yes — the limit is about ${nf(d, 1)} km.` : `No — the limit is only about ${nf(d, 1)} km.`, [ok ? `No — the limit is only about ${nf(d, 1)} km.` : `Yes — the limit is about ${nf(d, 1)} km.`, `Yes — line of sight has no distance limit.`, `No — radio can\u2019t go farther than ${nf(K * a, 1)} km.`]),
                            R`\(d = 4.12(\sqrt{${tx(h1)}} + \sqrt{${tx(h2)}}) = 4.12(${tx(a)} + ${tx(b)}) = ${tx(d)}\) km, which is ${ok ? 'more' : 'less'} than ${D} km.`, { h1, h2, D, right: ok }, fig);
                    }
                    return mk(R`${tn} has its antenna ${nf(h1)} m high, and ${rn} is ${nf(h2)} m high. What is the greatest distance between them for a line-of-sight path, in km? Use \(d = 4.12(\sqrt{h_1} + \sqrt{h_2})\).`, A(d, 'km'),
                        R`\(\sqrt{${tx(h1)}} = ${tx(a)}\) and \(\sqrt{${tx(h2)}} = ${tx(b)}\), so \(d = 4.12 \times ${tx(a + b)} = ${tx(d)}\) km.`, { h1, h2 }, fig);
                },
            },
            {
                id: 'ionosphere', name: 'The ionosphere and sky waves', level: 2,
                gen(rng) {
                    const bank = [
                        ['What is the ionosphere?', 'a layer of the upper atmosphere where sunlight has knocked electrons off gas atoms', ['the ozone layer', 'a layer of clouds about 10 km up', 'the ring of satellites around Earth']],
                        ['What creates the ionosphere?', 'ultraviolet light and X-rays from the Sun', ['lightning', 'radio stations', 'the Moon\u2019s gravity']],
                        ['Why can you hear distant AM stations at night but not in the daytime?', 'The D layer, which absorbs AM waves by day, fades at night, so waves reach higher layers and bounce back down.', ['Cold night air carries sound farther.', 'Stations turn their power up at night.', 'The Earth spins faster at night.']],
                        ['Which band is best for bouncing signals off the ionosphere to reach other continents?', 'HF (shortwave)', ['VHF', 'UHF', 'SHF']],
                        ['What usually happens to FM (VHF) radio waves that travel up toward the ionosphere?', 'They pass straight through into space.', ['They bounce back down far away.', 'They are absorbed by clouds.', 'They turn into sound.']],
                        ['Why do GPS satellites use frequencies around 1.5 GHz instead of HF?', 'Higher frequencies pass through the ionosphere; HF would be bent back.', ['HF waves travel more slowly.', 'HF is not allowed in space.', 'HF antennas are too small.']],
                        ['When is the D layer of the ionosphere strongest?', 'in the daytime, around noon', ['around midnight', 'it never changes', 'only during storms']],
                        ['Why must some AM stations reduce their power after sunset?', 'Their sky waves travel hundreds of km at night and could interfere with distant stations on the same frequency.', ['To save electricity at night.', 'Because fewer people listen at night.', 'Because antennas overheat at night.']],
                        ['A ham radio operator in the US talks to Japan on 14 MHz. How does the signal get there?', 'It hops between the ionosphere and the Earth\u2019s surface (sky waves).', ['It travels in a straight line through the Earth.', 'It follows the ground the whole way.', 'It is carried by sound.']],
                        ['A shortwave station is heard well 2,000 km away but not at all 200 km away. Why?', 'The listener at 200 km is in the skip zone: past the ground wave but before the sky wave comes down.', ['The station only aims north.', 'Radio waves speed up with distance.', 'Nearby listeners have the wrong kind of radio.']],
                        ['About how high is the F layer, the main "mirror" for HF radio?', 'about 150–500 km', ['about 1 km', 'about 35,786 km', 'about 10 km']],
                        ['In the daytime, how does an AM station mainly reach its listeners?', 'by ground waves that follow the Earth\u2019s surface', ['by sky waves off the ionosphere', 'by satellites', 'by line of sight only']],
                        ['Ground waves travel farthest over…', 'seawater, which conducts electricity well', ['dry desert sand', 'rocky mountains', 'ice sheets']],
                        ['Which frequencies travel best as ground waves?', 'low frequencies (LF and MF)', ['VHF', 'UHF', 'SHF']],
                        ['When the Sun is very active, the ionosphere becomes more strongly charged. For HF radio, this usually means…', 'long-distance contacts become easier, even at higher frequencies', ['all radio stops working everywhere', 'FM radio starts reaching other continents every day', 'nothing at all changes']],
                        ['A big solar flare can cause…', 'an HF radio blackout on the sunlit side of the Earth', ['FM radio to get louder', 'Wi-Fi routers to switch off', 'radio waves to slow down']],
                        ['Does the ionosphere really act like a flat mirror?', 'Not exactly: it gradually bends (refracts) the waves until they head back down.', ['Yes, it is a layer of metal.', 'No, it absorbs every radio wave.', 'Yes, it is made of ice crystals.']],
                    ];
                    const [qn, right, wrong] = rng.pick(bank);
                    return mk(qn, CA.mc(rng, right, wrong), R`Answer: ${right}${/[.?!]$/.test(right) ? '' : '.'} The Sun charges the ionosphere; it bends HF back to Earth, the daytime D layer absorbs AM, and VHF and higher pass through.`, { right });
                },
            },
            {
                id: 'freq-tradeoffs', name: 'Low or high frequency?', level: 2,
                gen(rng) {
                    const bank = [
                        ['Which bends around hills and buildings better?', 'a lower frequency (longer wavelength)', ['a higher frequency (shorter wavelength)', 'They bend equally.', 'Whichever is more powerful, regardless of frequency']],
                        ['Which needs the shorter antenna?', 'a higher frequency', ['a lower frequency', 'They need the same length.', 'It depends only on the power.']],
                        ['Your router offers 2.4 GHz and 5 GHz Wi-Fi. Which usually reaches better through several walls?', '2.4 GHz', ['5 GHz', 'They are always identical.', 'Neither can pass through walls.']],
                        ['Which statement is true?', 'All radio waves travel at the same speed; lower frequencies usually get past obstacles better.', ['Higher frequencies travel faster.', 'Higher frequencies always travel farther.', 'Lower frequencies travel faster.']],
                        ['Why do 5G millimeter-wave (about 28 GHz) cells cover only small areas?', 'Such short waves are easily blocked by walls, trees and even hands.', ['They travel more slowly than other radio waves.', 'Their antennas are too big.', 'They bounce off the ionosphere.']],
                        ['Why can a 600 MHz low-band cell tower cover a much bigger area than a 3.7 GHz one?', 'Lower frequencies lose less energy to buildings and terrain and bend around them better.', ['600 MHz waves travel faster.', 'Higher frequencies bounce off the ionosphere.', 'Lower frequencies use smaller antennas.']],
                        ['Which radio needs a longer antenna?', 'an AM radio', ['a Wi-Fi router', 'a Bluetooth earbud', 'a GPS receiver']],
                        ['A town in a deep valley gets an AM station clearly but an FM station badly. Why?', 'AM\u2019s much longer waves bend around the hills and follow the ground.', ['FM travels more slowly.', 'AM waves are sound waves.', 'FM stations are always weaker.']],
                        ['Why do navies send messages to submarines at very low frequencies?', 'Only very long waves get any distance into seawater.', ['Low frequencies travel faster underwater.', 'Submarines have tiny antennas.', 'Sea water reflects high frequencies into space.']],
                        ['Higher frequencies are used for fast data even though they reach less far. Why?', 'There is much more room (bandwidth) at high frequencies to carry lots of data.', ['High frequencies travel faster.', 'High frequencies pass through walls better.', 'They need bigger antennas.']],
                        ['Which signal is most blocked by a person standing in the way?', 'a 60 GHz signal', ['a 1 MHz AM signal', 'a 100 MHz FM signal', 'a 60 kHz radio-clock signal']],
                        ['Which is the best reason phone makers like higher frequencies?', 'Smaller antennas fit inside the phone, and more data can be carried.', ['They travel faster than light.', 'They pass through mountains.', 'They never need a tower.']],
                        ['A message must reach a ship 3,000 km away with no satellites. Which band is the best choice?', 'HF (shortwave), using sky waves', ['UHF, using line of sight', 'SHF, using a dish aimed at the horizon', '60 GHz']],
                    ];
                    const [qn, right, wrong] = rng.pick(bank);
                    return mk(qn, CA.mc(rng, right, wrong), R`Answer: ${right}${/[.?!]$/.test(right) ? '' : '.'} Lower frequency: longer waves, bigger antennas, better bending and penetration. Higher frequency: smaller antennas, more data, blocked more easily.`, { right });
                },
            },
            {
                id: 'sky-hop', name: 'Sky-wave geometry', level: 3,
                gen(rng) {
                    const [half, H, slant] = rng.pick(HOPS), D = 2 * half, path = 2 * slant;
                    const fig = skyGeom({ H: `${nf(H)} km`, D: `${nf(D)} km`, half, Hn: H });
                    const lead = R`A radio signal goes up to a reflecting layer ${nf(H)} km high and comes back down to a receiver ${nf(D)} km away. Treat the ground as flat and the reflection as happening halfway.`;
                    const kind = rng.int(0, 2);
                    const geo = R`Each half is a right triangle with legs ${nf(half)} km and ${nf(H)} km: slant \(= \sqrt{${tx(half)}^2 + ${tx(H)}^2} = ${tx(slant)}\) km, so the path is \(2 \times ${tx(slant)} = ${tx(path)}\) km.`;
                    if (kind === 0) return mk(R`${lead} How long is the signal's path, in km?`, A(path, 'km'), geo, { half, H, ask: 'path' }, fig);
                    const t = path / 300000 * 1000;
                    if (kind === 1) return mk(R`${lead} How long does the signal take, in milliseconds${tidy(t, 2) ? '' : `, ${roundWords(2)}`}?`, tidy(t, 2) ? A(t, 'ms') : AR(t, 'ms', 2), R`${geo} Time \(= \frac{${tx(path)}}{300{,}000}\) s \(${tidy(t, 2) ? '=' : '\\approx'} ${tx(t, 2)}\) ms.`, { half, H, ask: 't' }, fig);
                    const extra = path - D, dt = extra / 300000 * 1000;
                    return mk(R`${lead} A second, direct signal travels straight along the ground. How many km longer is the sky-wave path than the direct path?`, A(extra, 'km'),
                        R`${geo} Extra distance \(= ${tx(path)} - ${tx(D)} = ${tx(extra)}\) km (so the sky wave arrives about ${nf(dt, 2)} ms later).`, { half, H, ask: 'extra' }, fig);
                },
            },
            {
                id: 'horizon-design', name: 'Designing for the horizon', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // receiver height needed
                        const a = rng.pick([5, 6, 8, 10, 12, 15]), k = rng.pick([2, 3, 4, 5]), D = K * (a + k);
                        return mk(R`A transmitter antenna is ${a * a} m high. A receiving antenna ${nf(D)} km away must have a line-of-sight path to it. How high must the receiving antenna be, at least, in meters? Use \(d = 4.12(\sqrt{h_1} + \sqrt{h_2})\).`, A(k * k, 'm'),
                            R`\(\frac{${tx(D)}}{4.12} = ${a + k} = \sqrt{${a * a}} + \sqrt{h_2} = ${a} + \sqrt{h_2}\), so \(\sqrt{h_2} = ${k}\) and \(h_2 = ${k * k}\) m.`, { h1: a * a, D, ask: 'h2' }, horizonFig({ h1: `${a * a} m`, h2: 'h₂ = ?', d: `${nf(D)} km`, n1: a * a, n2: k * k }));
                    }
                    if (kind === 1) {   // two identical towers
                        const s = rng.pick([5, 6, 7, 8, 9, 10, 12, 15]), h = s * s, d = 2 * K * s;
                        return mk(R`A company builds a chain of microwave relay towers across the country. Each tower's antenna is ${h} m high, and each tower must see the next one. What is the greatest spacing between neighboring towers, in km? Use \(d = 4.12(\sqrt{h_1} + \sqrt{h_2})\).`, A(d, 'km'),
                            R`Both heights are ${h} m: \(d = 4.12(${s} + ${s}) = 4.12 \times ${2 * s} = ${tx(d)}\) km.`, { h1: h, h2: h }, horizonFig({ h1: `${h} m`, h2: `${h} m`, d: 'd = ?', n1: h, n2: h }));
                    }
                    if (kind === 2) {   // airplane and tower
                        const alt = rng.pick([2500, 3600, 4900, 6400, 8100, 10000, 12100]), ht = rng.pick([16, 25, 36, 49, 64]);
                        const d = K * (Math.sqrt(alt) + Math.sqrt(ht));
                        return mk(R`An airplane flies at ${nf(alt)} m. The control tower's VHF antenna is ${ht} m high. What is the greatest distance at which the pilot can talk to the tower by line of sight, in km? Use \(d = 4.12(\sqrt{h_1} + \sqrt{h_2})\).`, A(d, 'km'),
                            R`\(\sqrt{${tx(alt)}} = ${Math.sqrt(alt)}\), \(\sqrt{${ht}} = ${Math.sqrt(ht)}\); \(d = 4.12 \times ${Math.sqrt(alt) + Math.sqrt(ht)} = ${tx(d)}\) km. Flying high is why pilots can talk to towers so far away.`, { h1: alt, h2: ht });
                    }
                    // scale the range
                    const h = rng.pick([9, 16, 25, 36, 49, 64, 100]), k = rng.pick([2, 3, 4]), d = K * Math.sqrt(h);
                    const word = { 2: 'double', 3: 'triple', 4: 'quadruple' }[k];
                    return mk(R`An antenna ${h} m high has a radio horizon of ${nf(d)} km. To ${word} the distance to the horizon (to ${nf(d * k)} km), how high must the antenna be, in meters?`, A(h * k * k, 'm'),
                        R`\(d\) is proportional to \(\sqrt{h}\), so ${k} times the distance needs \(${k}^2 = ${k * k}\) times the height: \(${h} \times ${k * k} = ${h * k * k}\) m. Check: \(4.12\sqrt{${h * k * k}} = 4.12 \times ${k * Math.sqrt(h)} = ${tx(d * k)}\) km.`, { d: d * k, ask: 'h' });
                },
            },
            {
                id: 'antenna-multi', name: 'Multi-step antenna problems', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // AM tower vs FM whip
                        const fa = rng.pick([540, 600, 640, 750, 800, 1000, 1200, 1500, 1600]), ff = rng.pick([88, 90, 92, 96, 100, 104]);
                        const La = 3e8 / (fa * 1e3) / 4, Lf = 3e8 / (ff * 1e6) / 4, r = La / Lf;
                        if (!tidy(r, 2)) return this.gen(rng);
                        return mk(R`An AM station at ${nf(fa)} kHz uses a quarter-wave tower. A car's FM whip for ${nf(ff)} MHz is also a quarter wave. How many times taller is the AM tower than the FM whip?`, A(r, ''),
                            R`AM: \(\lambda = \frac{3\times10^8}{${tx(fa * 1e3)}} = ${tx(4 * La)}\) m, tower \(= ${tx(La)}\) m. FM: \(\lambda = ${tx(4 * Lf, 4)}\) m, whip \(= ${tx(Lf, 4)}\) m. Ratio \(= \frac{${tx(La)}}{${tx(Lf, 4)}} = ${tx(r)}\) (the same as \(\frac{${tx(ff * 1e3)}}{${fa}}\), the ratio of the frequencies).`, { fa: fa * 1e3, ff: ff * 1e6 });
                    }
                    if (kind === 1) {   // difference between two whips in a phone
                        const pairs = [[750e6, 2.4e9], [600e6, 2.4e9], [750e6, 5e9], [1500e6, 6e9], [600e6, 1.5e9], [750e6, 3e9], [1000e6, 2.5e9], [850e6, 2.4e9], [700e6, 2.4e9], [1900e6, 5e9], [600e6, 5e9], [700e6, 1575.42e6], [850e6, 1900e6], [600e6, 3.75e9]];
                        const [f1, f2] = rng.pick(pairs), L1 = C / f1 / 4 * 100, L2 = C / f2 / 4 * 100, diff = L1 - L2;
                        const clean = tidy(diff, 2);
                        return mk(R`A gadget has a quarter-wave antenna for ${fText(f1)} and another for ${fText(f2)}. How much longer is the first antenna than the second, in centimeters${clean ? '' : `, ${roundWords(2)}`}?`, clean ? A(diff, 'cm') : AR(diff, 'cm', 2),
                            R`\(\frac{\lambda_1}{4} = \frac{300{,}000{,}000}{4 \times ${tx(f1)}} = ${tx(L1, 4)}\) cm and \(\frac{\lambda_2}{4} = ${tx(L2, 4)}\) cm. Difference \(${clean ? '=' : '\\approx'} ${tx(diff, 2)}\) cm.`, { f1, f2 });
                    }
                    if (kind === 2) {   // real 95% dipole
                        const S = [['146 MHz (the 2-meter ham band)', 146e6], ['98 MHz (the middle of the FM band)', 98e6], ['162.5 MHz (NOAA weather radio)', 162.5e6], ['27.2 MHz (CB radio)', 27.2e6], ['120 MHz (airplane radio)', 120e6], ['440 MHz (a ham band)', 440e6], ['7.15 MHz (the 40-meter ham band)', 7.15e6], ['14.2 MHz (the 20-meter ham band)', 14.2e6], ['88.1 MHz (the bottom of the FM band)', 88.1e6], ['107.9 MHz (the top of the FM band)', 107.9e6], ['50.1 MHz (the 6-meter ham band)', 50.1e6]];
                        const [d, f] = rng.pick(S), L = 0.95 * C / f / 2;
                        const unit = L >= 2 ? 'm' : 'cm', val = unit === 'm' ? L : L * 100, dp = unit === 'm' ? 2 : 1;
                        return mk(R`Real dipoles are cut to about 95% of the ideal half wavelength. How long should a real dipole for ${d} be, in ${unit === 'm' ? 'meters' : 'centimeters'}, ${roundWords(dp)}?`, AR(val, unit, dp),
                            R`\(\frac{\lambda}{2} = \frac{3\times10^8}{2 \times ${tx(f)}} \approx ${tx(C / f / 2, 4)}\) m; \(0.95 \times ${tx(C / f / 2, 4)} \approx ${tx(L, 4)}\) m${unit === 'cm' ? R` \(\approx ${tx(val, 1)}\) cm` : ''}.`, { f, real: true, unit });
                    }
                    // whip length → frequency → wavelength of a second harmonic? Keep: dipole length → frequency in MHz, then period
                    const Lcm = rng.pick([15, 25, 30, 50, 60, 75, 100, 150]), f = C / (2 * Lcm / 100), fm = f / 1e6, Tns = 1e9 / f;
                    if (!tidy(Tns, 3)) return this.gen(rng);
                    return mk(R`A half-wave dipole is ${Lcm} cm long. The radio wave it is designed for has what period, in nanoseconds? (1 ns = 0.000000001 s)`, A(Tns, 'ns'),
                        R`\(\lambda = 2 \times ${tx(Lcm / 100)} = ${tx(2 * Lcm / 100)}\) m, so \(f = \frac{3\times10^8}{${tx(2 * Lcm / 100)}} = ${tx(fm)}\) MHz and \(T = \frac{1}{f} = ${tx(Tns)}\) ns.`, { L: Lcm / 100, ask: 'T' });
                },
            },
        ],

        assignment: [
            ['antenna-basics', 3], ['quarter-half', 3], ['propagation-mode', 3], ['antenna-pattern', 3], ['obstacles', 3],
            ['antenna-from-f', 4], ['f-from-antenna', 4], ['horizon-one', 4], ['horizon-two', 4], ['ionosphere', 4], ['freq-tradeoffs', 3],
            ['sky-hop', 4], ['horizon-design', 4], ['antenna-multi', 4],
        ],
    };
    tagKinds(LESSON.practice, ['sky-hop', 'horizon-design', 'antenna-multi', 'horizon-one', 'horizon-two']);
    CA.register(LESSON);
})();
