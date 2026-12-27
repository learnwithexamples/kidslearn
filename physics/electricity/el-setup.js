/* Electricity course — reuses the Challenge Academy engine (../../math/challenge-academy/ca-core.js)
 * with its own catalog, and adds circuit-diagram helpers (CA.el) shared by every lesson.
 * Load this right after ca-core.js. Must not touch the DOM (it also runs in Node). */
(function (root) {
    'use strict';
    const CA = root.CA;
    CA.SERIES = 'Electricity';
    CA.catalog = [
        { id: 1, book: 'A', slug: 'charge-static', icon: '⚡', title: 'Electric Charge & Static Electricity', blurb: 'Atoms, protons and electrons, charging by rubbing, attraction and repulsion, conductors, insulators and lightning.' },
        { id: 2, book: 'A', slug: 'circuits-current', icon: '🔌', title: 'Circuits, Symbols & Current', blurb: 'Complete circuits, circuit symbols and diagrams, current as flowing charge, Q = It, and using an ammeter.' },
        { id: 3, book: 'A', slug: 'voltage-energy', icon: '🔋', title: 'Voltage, Cells & Energy', blurb: 'Voltage as energy per charge, cells and batteries, E = QV, and using a voltmeter.' },
        { id: 4, book: 'A', slug: 'resistance-ohms-law', icon: '🚧', title: "Resistance & Ohm's Law", blurb: 'V = IR, I–V graphs, what changes resistance, resistivity, and why a bulb is not ohmic.' },
        { id: 5, book: 'A', slug: 'series-circuits', icon: '➡️', title: 'Series Circuits', blurb: 'One path: the same current everywhere, voltages that add up, and resistances that add up.' },
        { id: 6, book: 'A', slug: 'parallel-circuits', icon: '🔀', title: 'Parallel Circuits', blurb: 'Several paths: the same voltage on each branch, currents that add up, and the reciprocal rule.' },
        { id: 7, book: 'B', slug: 'power-energy', icon: '💡', title: 'Electrical Power, Energy & Cost', blurb: 'P = IV = I²R = V²/R, energy in joules and kilowatt-hours, electricity bills and efficiency.' },
        { id: 8, book: 'B', slug: 'combination-circuits', icon: '🧩', title: "Combination Circuits & Kirchhoff's Laws", blurb: 'Series-parallel networks step by step, the junction and loop rules, and voltage dividers.' },
        { id: 9, book: 'B', slug: 'mains-safety', icon: '🏠', title: 'Mains Electricity, AC & Safety', blurb: 'AC and DC, frequency and peak voltage, live, neutral and ground wires, fuses, breakers and the power grid.' },
        { id: 10, book: 'B', slug: 'magnetism-electromagnets', icon: '🧲', title: 'Magnetism, Electromagnets & Motors', blurb: 'Magnetic fields, the field of a current, solenoids and electromagnets, F = BIL and the electric motor.' },
        { id: 11, book: 'B', slug: 'induction-transformers', icon: '⚙️', title: 'Induction, Generators & Transformers', blurb: "Faraday's law, generators, the transformer equation, and why power lines use high voltage." },
        { id: 12, book: 'C', slug: 'electric-fields', icon: '🌩️', title: "Electric Fields & Coulomb's Law", blurb: 'F = kq₁q₂/r², field lines, field strength E = F/q, uniform fields between plates and electron-volts.' },
        { id: 13, book: 'C', slug: 'capacitors', icon: '🪫', title: 'Capacitors & RC Circuits', blurb: 'Q = CV, stored energy, capacitors in series and parallel, and charging and discharging with time constant RC.' },
        { id: 14, book: 'C', slug: 'emf-internal-resistance', icon: '📏', title: 'EMF, Internal Resistance & Measurement', blurb: 'ε = I(R + r), terminal voltage, maximum power transfer, meters, potentiometers and the Wheatstone bridge.' },
        { id: 15, book: 'C', slug: 'electronics', icon: '🤖', title: 'Semiconductors, Sensors & Logic', blurb: 'Diodes and LEDs, sensor circuits with LDRs and thermistors, transistors as switches, and logic gates.' },
    ];
    CA.AVAILABLE = 15;
    CA.STRICT_REPEATS = true;
    CA.SHEET_NOTE = 'Show your working in the space under each problem. Write the formula, substitute with units, and give units with every answer. Round only at the end, as the problem asks.';

    // ── Circuit diagrams ─────────────────────────────────────────────────
    // Every symbol is drawn centered on (0, 0) along the x-axis, from x = −20 to x = 20,
    // then moved and rotated into place. Text inside a symbol is kept upright.
    const F = CA.fig, INK = F.colors.INK, ACCENT = F.colors.ACCENT;
    const EL = CA.el = {};
    const r2 = x => Math.round(x * 100) / 100;
    const ln = (x1, y1, x2, y2, o) => F.line(x1, y1, x2, y2, o);
    const up = (ang, s) => `<g transform="rotate(${ang})">${s}</g>`;   // undo the rotation for text
    const letter = (ang, ch, size = 12) => up(ang, `<text x="0" y="${size / 3 + 0.5}" text-anchor="middle" font-size="${size}" font-weight="bold" fill="${INK}" stroke="none">${ch}</text>`);
    const arrowHead = (x, y, deg, s = 5) => {
        const a = deg * Math.PI / 180, p = (k, d) => [x - s * Math.cos(a + k) * d, y + s * Math.sin(a + k) * d];
        const [ax, ay] = p(0.45, 1.6), [bx, by] = p(-0.45, 1.6);
        return F.poly([[x, y], [ax, ay], [bx, by]], { fill: INK, stroke: INK, width: 1 });
    };
    const meter = ch => ang => ln(-20, 0, -10, 0) + ln(10, 0, 20, 0) + F.circle(0, 0, 10, { fill: '#fff' }) + letter(ang, ch);

    EL.symbols = {
        wire: () => ln(-20, 0, 20, 0),
        resistor: () => {
            const pts = [[-20, 0], [-12, 0]];
            for (let i = 0; i < 6; i++) pts.push([-10 + i * 4, i % 2 ? 6 : -6]);
            pts.push([12, 0], [20, 0]);
            return F.poly(pts, { open: true });
        },
        variable: () => EL.symbols.resistor() + ln(-12, 10, 10, -9) + arrowHead(12, -10.5, 40),
        bulb: () => ln(-20, 0, -10, 0) + ln(10, 0, 20, 0) + F.circle(0, 0, 10, { fill: '#fff' }) + ln(-7, -7, 7, 7) + ln(-7, 7, 7, -7),
        cell: ang => ln(-20, 0, -3, 0) + ln(3, 0, 20, 0) + ln(-3, -12, -3, 12, { width: 1.6 }) + ln(3, -6, 3, 6, { width: 4 }) +
            `<g transform="translate(-9 -12)">${up(ang, `<text x="0" y="3" text-anchor="middle" font-size="10" fill="${INK}" stroke="none">+</text>`)}</g>`,
        battery: ang => ln(-20, 0, -8, 0) + ln(-3, 0, 3, 0, { dash: '2 2' }) + ln(8, 0, 20, 0) +
            ln(-8, -12, -8, 12, { width: 1.6 }) + ln(-3, -6, -3, 6, { width: 4 }) + ln(3, -12, 3, 12, { width: 1.6 }) + ln(8, -6, 8, 6, { width: 4 }) +
            `<g transform="translate(-14 -12)">${up(ang, `<text x="0" y="3" text-anchor="middle" font-size="10" fill="${INK}" stroke="none">+</text>`)}</g>`,
        ac: ang => ln(-20, 0, -10, 0) + ln(10, 0, 20, 0) + F.circle(0, 0, 10, { fill: '#fff' }) + up(ang, F.path('M-6 0 C-4 -6 -1 -6 0 0 C1 6 4 6 6 0')),
        switch: () => ln(-20, 0, -10, 0) + ln(10, 0, 20, 0) + F.dot(-10, 0) + F.dot(10, 0) + ln(-10, 0, 8, -10),
        closed: () => ln(-20, 0, -10, 0) + ln(10, 0, 20, 0) + F.dot(-10, 0) + F.dot(10, 0) + ln(-10, 0, 10, -1.5),
        ammeter: meter('A'),
        voltmeter: meter('V'),
        motor: meter('M'),
        galvanometer: meter('G'),
        fuse: () => ln(-20, 0, 20, 0) + F.rect(-11, -5, 22, 10, { fill: '#fff' }) + ln(-11, 0, 11, 0),
        capacitor: () => ln(-20, 0, -3, 0) + ln(3, 0, 20, 0) + ln(-3, -11, -3, 11, { width: 2 }) + ln(3, -11, 3, 11, { width: 2 }),
        diode: () => ln(-20, 0, -7, 0) + ln(7, 0, 20, 0) + F.poly([[-7, -8], [-7, 8], [7, 0]], { fill: '#fff' }) + ln(7, -8, 7, 8, { width: 2 }),
        led: () => EL.symbols.diode() + ln(2, -10, 9, -17) + arrowHead(10.5, -18.5, 45, 4) + ln(7, -7, 14, -14) + arrowHead(15.5, -15.5, 45, 4),
        ldr: () => ln(-20, 0, -10, 0) + ln(10, 0, 20, 0) + F.circle(0, 0, 14, { fill: '#fff' }) + F.rect(-10, -4.5, 20, 9, { fill: '#fff' }) +
            ln(-17, -19, -9, -11) + arrowHead(-7.5, -9.5, -45, 4) + ln(-11, -21, -3, -13) + arrowHead(-1.5, -11.5, -45, 4),
        thermistor: () => ln(-20, 0, -11, 0) + ln(11, 0, 20, 0) + F.rect(-11, -5, 22, 10, { fill: '#fff' }) + F.poly([[-17, 10], [-12, 10], [12, -10]], { open: true }),
        gap: () => ln(-20, 0, -6, 0) + ln(6, 0, 20, 0) + F.circle(-6, 0, 2.2, { fill: '#fff' }) + F.circle(6, 0, 2.2, { fill: '#fff' }),
    };

    /** One component at (x, y) rotated `ang` degrees (0 = horizontal, 90 = vertical). */
    EL.part = (type, x, y, ang = 0) => {
        const f = EL.symbols[type];
        if (!f) throw new Error(`CA.el: unknown component "${type}"`);
        return `<g transform="translate(${r2(x)} ${r2(y)}) rotate(${-ang})">${f(ang)}</g>`;
    };
    const norm = it => (typeof it === 'string' ? { t: it } : it);
    // Unicode subscripts (₁₂₃) are tiny in most SVG fonts: draw them as lowered, slightly smaller digits instead.
    const SUB = '₀₁₂₃₄₅₆₇₈₉';
    const subs = t => String(t).replace(/[₀-₉]+/g, run => `<tspan font-size="9" dy="3">${[...run].map(c => SUB.indexOf(c)).join('')}</tspan><tspan dy="-3">\u200b</tspan>`);
    EL.subs = subs;
    // Apply it to every SVG label in this series (lessons call F.text with "R₁" etc. directly).
    // This file is loaded only by Electricity pages and tools, so other courses are unaffected.
    if (!F.text.elSubs) { const baseText = F.text; F.text = (x, y, s, opt) => baseText(x, y, subs(s), opt); F.text.elSubs = true; }
    const lab = (x, y, s, anchor, color) => (s == null || s === '' ? '' : F.text(x, y, subs(s), { anchor, size: 12, fill: color || INK }));
    /** Short wire pieces along a line, leaving 40-px gaps for the parts at positions `ps`. */
    function wires(a, b, ps, horiz, fixed) {
        let out = '', cur = a;
        for (const p of ps) {
            if (p - 20 > cur) out += horiz ? ln(cur, fixed, p - 20, fixed) : ln(fixed, cur, fixed, p - 20);
            cur = p + 20;
        }
        if (b > cur) out += horiz ? ln(cur, fixed, b, fixed) : ln(fixed, cur, fixed, b);
        return out;
    }
    const spread = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + 1) / (n + 1));

    /**
     * A single loop (series circuit). sides: { top, right, bottom, left }: arrays of parts,
     * each 'resistor' or { t: 'resistor', label: '4 Ω', across: 'V₁' } — `across` (top side only) hangs
     * a voltmeter over that part. Parts go left→right on top/bottom and top→bottom on the sides.
     * opt: { w, h, current: 'I = 2 A' } — current puts an arrow on the top wire (clockwise).
     */
    EL.loop = function (sides, opt = {}) {
        const top = (sides.top || []).map(norm), bot = (sides.bottom || []).map(norm),
            lef = (sides.left || []).map(norm), rig = (sides.right || []).map(norm);
        const hasAcross = top.some(p => p.across != null);
        const w = opt.w || Math.max(180, 70 * Math.max(top.length, bot.length) + 60);
        const h = opt.h || Math.max(110, 60 * Math.max(lef.length, rig.length) + 50);
        const padL = lef.length || opt.current ? 70 : 16, padR = rig.length ? 58 : 16, padT = hasAcross ? 64 : (top.some(p => p.label) ? 28 : 16), padB = bot.some(p => p.label) ? 30 : 16;
        const x0 = padL, x1 = padL + w, y0 = padT, y1 = padT + h;
        let body = '';
        const tp = spread(x0, x1, top.length), bp = spread(x0, x1, bot.length), lp = spread(y0, y1, lef.length), rp = spread(y0, y1, rig.length);
        body += wires(x0, x1, tp, true, y0) + wires(x0, x1, bp, true, y1) + wires(y0, y1, lp, false, x0) + wires(y0, y1, rp, false, x1);
        top.forEach((p, i) => {
            body += EL.part(p.t, tp[i], y0, 0);
            if (p.across != null) {
                const a = tp[i] - 27, b = tp[i] + 27, yv = y0 - 38;
                body += F.poly([[a, y0], [a, yv], [tp[i] - 20, yv]], { open: true }) + F.poly([[b, y0], [b, yv], [tp[i] + 20, yv]], { open: true });
                body += EL.part('voltmeter', tp[i], yv, 0) + F.dot(a, y0) + F.dot(b, y0) + lab(tp[i] + 16, yv - 12, p.across, 'start');
                body += lab(tp[i], y0 + 26, p.label, 'middle');
            } else body += lab(tp[i], y0 - 15, p.label, 'middle');
        });
        bot.forEach((p, i) => { body += EL.part(p.t, bp[i], y1, 0) + lab(bp[i], y1 + 26, p.label, 'middle'); });
        lef.forEach((p, i) => { body += EL.part(p.t, x0, lp[i], 90) + lab(x0 - 17, lp[i] + 4, p.label, 'end'); });
        rig.forEach((p, i) => { body += EL.part(p.t, x1, rp[i], 90) + lab(x1 + 17, rp[i] + 4, p.label, 'start'); });
        if (opt.current) {   // conventional current, clockwise: up the left wire
            const ya = lef.length ? (y0 + lp[0]) / 2 - 4 : (y0 + y1) / 2;
            body += arrowHead(x0, ya - 6, 90, 6).replace(new RegExp(INK, 'g'), ACCENT) + lab(x0 - 9, ya + 4, opt.current, 'end', ACCENT);
        }
        return F.svg(x1 + padR, y1 + padB, body, { label: opt.label || 'circuit diagram' });
    };

    /**
     * A parallel ("ladder") circuit: the source on the left rail, then vertical branches.
     * spec: { source: [parts on the left rail], main: [parts on the top wire before the first branch],
     *         branches: [[parts…], [parts…], …], labels on parts as in EL.loop } ; opt: { h, gap }.
     */
    EL.ladder = function (spec, opt = {}) {
        const src = (spec.source || ['battery']).map(norm), main = (spec.main || []).map(norm), br = spec.branches.map(b => b.map(norm));
        const maxN = Math.max(src.length, ...br.map(b => b.length));
        const h = opt.h || Math.max(110, 62 * maxN + 40), gap = opt.gap || 92;
        const padL = 58, padT = main.some(p => p.label) ? 28 : 16;
        const x0 = padL, y0 = padT, y1 = padT + h;
        const mainW = main.length ? 70 * main.length + 20 : 0;
        const bx = br.map((_, k) => x0 + mainW + gap * (k + 1) - (main.length ? 20 : 0));
        const xEnd = bx[bx.length - 1];
        let body = '';
        const mp = spread(x0, x0 + mainW, main.length), sp = spread(y0, y1, src.length);
        body += wires(x0, xEnd, mp, true, y0) + ln(x0, y1, xEnd, y1) + wires(y0, y1, sp, false, x0);
        main.forEach((p, i) => { body += EL.part(p.t, mp[i], y0, 0) + lab(mp[i], y0 - 15, p.label, 'middle'); });
        src.forEach((p, i) => { body += EL.part(p.t, x0, sp[i], 90) + lab(x0 - 17, sp[i] + 4, p.label, 'end'); });
        br.forEach((b, k) => {
            const ps = spread(y0, y1, b.length);
            body += wires(y0, y1, ps, false, bx[k]);
            b.forEach((p, i) => { body += EL.part(p.t, bx[k], ps[i], 90) + lab(bx[k] + 17, ps[i] + 4, p.label, 'start'); });
            if (k < br.length - 1) body += F.dot(bx[k], y0) + F.dot(bx[k], y1);
        });
        const widest = Math.max(0, ...br[br.length - 1].map(p => String(p.label || '').length));
        return F.svg(xEnd + 22 + widest * 7, y1 + 16, body, { label: opt.label || 'parallel circuit diagram' });
    };

    /** A legend of symbols with their names, for tutorials: EL.legend(['cell', 'bulb', …]). */
    EL.names = { wire: 'wire', resistor: 'resistor', variable: 'variable resistor', bulb: 'lamp (bulb)', cell: 'cell', battery: 'battery',
        ac: 'AC supply', switch: 'switch (open)', closed: 'switch (closed)', ammeter: 'ammeter', voltmeter: 'voltmeter', motor: 'motor',
        galvanometer: 'galvanometer', fuse: 'fuse', capacitor: 'capacitor', diode: 'diode', led: 'LED', ldr: 'LDR (light sensor)',
        thermistor: 'thermistor', gap: 'terminals' };
    EL.legend = function (types, cols = 3) {
        const cw = 100, rh = 64;
        let body = '';
        types.forEach((t, i) => {
            const cx = (i % cols) * cw + cw / 2, cy = Math.floor(i / cols) * rh + 26;
            body += EL.part(t, cx, cy, 0) + F.text(cx, cy + 32, EL.names[t] || t, { anchor: 'middle', size: 11 });
        });
        return F.svg(cols * cw, Math.ceil(types.length / cols) * rh + 4, body, { label: 'circuit symbols' });
    };

    /** Engineering-style number for text: EL.fmt(0.0045) → "0.0045", EL.fmt(12000) → "12,000". */
    EL.fmt = x => (Math.abs(x) >= 1e4 ? x.toLocaleString('en-US', { maximumFractionDigits: 3 }) : String(CA.round(x, 6)));
    /** Answer with a relative tolerance (default 1%), for values that are not round: EL.ans(0.0123, 'A'). */
    EL.ans = (value, unit = '', rel = 0.01, opts = {}) => CA.num(value, unit, { tol: Math.max(Math.abs(value) * rel, 1e-12), ...opts });
})(typeof window !== 'undefined' ? window : globalThis);
