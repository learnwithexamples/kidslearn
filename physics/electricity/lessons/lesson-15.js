/* Electricity · Lesson 15: Semiconductors, Sensors & Logic */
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
    function res(v, unit, rel = 0.01) {
        const r = CA.round(v, 9);
        const clean = Math.abs(r - Number(r.toPrecision(4))) <= 1e-9 * Math.abs(r) && isClean(r);
        if (clean) return { ans: EL.ans(CA.round(r, 3), unit, rel), t: tn(r), eq: '=', note: '' };
        const s = sf(r), st = Math.abs(s) >= 1000 ? tn(s) : s.toPrecision(3);
        return { ans: EL.ans(s, unit, rel, { show: m(st) }), t: st, eq: R`\approx`, note: ' Give your answer to 3 significant figures.' };
    }
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const list = parts => (parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1]);
    const bit = b => CA.mc(null, String(b), ['0', '1'], { keepOrder: true });

    // ── Logic ────────────────────────────────────────────────────────────
    const GATES = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b };
    const G2 = Object.keys(GATES);
    const DESC = {
        AND: 'the output is 1 only when both inputs are 1',
        OR: 'the output is 1 when at least one input is 1',
        NAND: 'the output is 0 only when both inputs are 1',
        NOR: 'the output is 1 only when both inputs are 0',
        XOR: 'the output is 1 when the inputs are different',
        NOT: 'the output is always the opposite of the single input',
    };
    /** Evaluate the two-gate network Q = [NOT] g2( g1(A, B), [NOT] C ). */
    const evalNet = (n, A, B, C) => { const p = GATES[n.g1](A, B), c = n.notC ? 1 - C : C, q = GATES[n.g2](p, c); return n.notQ ? 1 - q : q; };
    const netExpr = n => `${n.notQ ? 'NOT ( ' : ''}(A ${n.g1} B) ${n.g2} ${n.notC ? 'NOT C' : 'C'}${n.notQ ? ' )' : ''}`;
    const ROWS3 = [[0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1], [1, 0, 0], [1, 0, 1], [1, 1, 0], [1, 1, 1]];
    const column = n => ROWS3.map(([a, b, c]) => evalNet(n, a, b, c)).join(' ');

    // ── Figures: logic gates ─────────────────────────────────────────────
    /** One gate drawn with its left edge at x, centered on y. Returns the SVG, input points and output point. */
    function gateAt(type, x, y) {
        if (type === 'NOT') {
            return { s: F.poly([[x, y - 13], [x, y + 13], [x + 26, y]], { fill: '#fff' }) + F.circle(x + 30, y, 4, { fill: '#fff' }), ins: [[x, y]], out: [x + 34, y] };
        }
        let s, ox, ins;
        if (type === 'AND' || type === 'NAND') {
            s = F.path(`M${x} ${y - 18} H${x + 22} A18 18 0 0 1 ${x + 22} ${y + 18} H${x} Z`, { fill: '#fff' });
            ox = x + 40; ins = [[x, y - 9], [x, y + 9]];
        } else {
            s = F.path(`M${x} ${y - 18} Q${x + 12} ${y} ${x} ${y + 18} Q${x + 30} ${y + 18} ${x + 44} ${y} Q${x + 30} ${y - 18} ${x} ${y - 18} Z`, { fill: '#fff' });
            ox = x + 44; ins = [[x + 4.5, y - 9], [x + 4.5, y + 9]];
            if (type === 'XOR') { s += F.path(`M${x - 6} ${y - 18} Q${x + 6} ${y} ${x - 6} ${y + 18}`); ins = [[x - 1.5, y - 9], [x - 1.5, y + 9]]; }
        }
        if (type === 'NAND' || type === 'NOR') { s += F.circle(ox + 4, y, 4, { fill: '#fff' }); ox += 8; }
        return { s, ins, out: [ox, y] };
    }
    /** A single gate with labelled inputs (values optional) and output Q. */
    function gateFig(type, vals, opt = {}) {
        const g = gateAt(type, 70, 40), names = type === 'NOT' ? ['A'] : ['A', 'B'];
        let b = g.s;
        g.ins.forEach(([x, y], i) => { b += F.line(36, y, x, y) + F.text(32, y + 4, vals ? `${names[i]} = ${vals[i]}` : names[i], { size: 12, anchor: 'end' }); });
        b += F.line(g.out[0], 40, g.out[0] + 22, 40) + F.text(g.out[0] + 26, 44, opt.q || 'Q', { size: 12, anchor: 'start', bold: true });
        if (opt.name) b += F.text(90, 74, opt.name, { size: 11 });
        return F.svg(g.out[0] + 60, opt.name ? 82 : 72, b, { label: `${type} gate` });
    }
    /** The network Q = [NOT] g2( g1(A, B), [NOT] C ), with input values shown if given. */
    function netFig(n, vals) {
        const lab = (k, i) => (vals ? `${k} = ${vals[i]}` : k);
        const g1 = gateAt(n.g1, 80, 30), g2 = gateAt(n.g2, 185, 62);
        let b = g1.s + g2.s;
        b += F.line(44, g1.ins[0][1], g1.ins[0][0], g1.ins[0][1]) + F.line(44, g1.ins[1][1], g1.ins[1][0], g1.ins[1][1]);
        b += F.text(6, g1.ins[0][1] + 4, lab('A', 0), { size: 12, anchor: 'start' }) + F.text(6, g1.ins[1][1] + 4, lab('B', 1), { size: 12, anchor: 'start' }) + F.text(6, 88, lab('C', 2), { size: 12, anchor: 'start' });
        b += F.poly([[g1.out[0], 30], [150, 30], [150, g2.ins[0][1]], [g2.ins[0][0], g2.ins[0][1]]], { open: true });
        if (n.notC) { const nt = gateAt('NOT', 92, 84); b += nt.s + F.line(44, 84, 92, 84) + F.poly([[nt.out[0], 84], [162, 84], [162, g2.ins[1][1]], [g2.ins[1][0], g2.ins[1][1]]], { open: true }); }
        else b += F.poly([[44, 84], [162, 84], [162, g2.ins[1][1]], [g2.ins[1][0], g2.ins[1][1]]], { open: true });
        let end = g2.out[0];
        if (n.notQ) { const nt = gateAt('NOT', end + 8, 62); b += F.line(end, 62, end + 8, 62) + nt.s; end = nt.out[0]; }
        b += F.line(end, 62, end + 12, 62) + F.text(end + 15, 66, 'Q', { size: 12, anchor: 'start', bold: true });
        return F.svg(end + 30, 104, b, { label: 'logic network' });
    }
    /** A truth table drawn as SVG (prints reliably). cols: header names; rows: arrays. */
    function ttFig(cols, rows, hl = -1) {
        const cw = 34, rh = 19, w = cw * cols.length + 2, h = rh * (rows.length + 1) + 2;
        let b = F.rect(1, 1, w - 2, rh, { fill: '#e3e9ff', stroke: 'none' });
        cols.forEach((c, i) => { b += F.text(1 + cw * i + cw / 2, 14, c, { size: 12, bold: true, fill: i === hl ? ACCENT : INK }); });
        rows.forEach((r, j) => r.forEach((v, i) => { b += F.text(1 + cw * i + cw / 2, rh * (j + 1) + 14, String(v), { size: 12, fill: i === hl ? ACCENT : INK }); }));
        for (let j = 0; j <= rows.length + 1; j++) b += F.line(1, 1 + rh * j, w - 1, 1 + rh * j, { width: j === 1 ? 1.4 : 0.6 });
        for (let i = 0; i <= cols.length; i++) b += F.line(1 + cw * i, 1, 1 + cw * i, h - 1, { width: i === cols.length - 1 ? 1.4 : 0.6 });
        return F.svg(w, h, b, { label: 'truth table' });
    }

    // ── Figures: circuits ────────────────────────────────────────────────
    /**
     * A battery with parallel branches holding bulbs, diodes and LEDs, drawn with any diode direction.
     * o: { up: + terminal at top?, main: optional diode on the top wire { dir: 'right'|'left' },
     *      branches: [[{ t: 'bulb'|'diode'|'led', lab, dir: 'up'|'down' }]] }.
     */
    function diodeLadder(o) {
        const x0 = 50, yt = 24, yb = 166, mainW = o.main ? 80 : 0, gap = o.branches.length >= 3 ? 76 : 84;
        const bx = o.branches.map((_, k) => x0 + mainW + gap * (k + 1) - (o.main ? 10 : 20));
        const xEnd = bx[bx.length - 1];
        let b = '';
        b += F.line(x0, yt, x0, 75) + EL.part('battery', x0, 95, o.up ? -90 : 90) + F.line(x0, 115, x0, yb) + F.line(x0, yb, xEnd, yb);
        if (o.main) { const xm = x0 + 50; b += F.line(x0, yt, xm - 20, yt) + EL.part('diode', xm, yt, o.main.dir === 'right' ? 0 : 180) + F.line(xm + 20, yt, xEnd, yt) + F.text(xm, yt - 14, o.main.lab || 'D', { size: 11 }); }
        else b += F.line(x0, yt, xEnd, yt);
        o.branches.forEach((br, k) => {
            const n = br.length, ps = br.map((_, i) => yt + (yb - yt) * (i + 1) / (n + 1));
            let cur = yt;
            br.forEach((p, i) => {
                b += F.line(bx[k], cur, bx[k], ps[i] - 20); cur = ps[i] + 20;
                const ang = p.t === 'bulb' ? 90 : p.dir === 'up' ? 90 : -90;
                b += EL.part(p.t, bx[k], ps[i], ang) + F.text(bx[k] + 17, ps[i] + 4, SB(p.lab || ''), { size: 11, anchor: 'start' });
            });
            b += F.line(bx[k], cur, bx[k], yb);
            if (k < o.branches.length - 1) b += F.dot(bx[k], yt) + F.dot(bx[k], yb);
        });
        if (o.vlabel) b += F.text(x0 - 17, 99, o.vlabel, { size: 11, anchor: 'end' });
        return F.svg(xEnd + 46, yb + 12, b, { label: 'diode circuit' });
    }
    /** Which parts light? Pure rule: conventional current leaves +; a diode/LED conducts only along its arrow. */
    function litSet(o) {
        // + at top: current runs right along the top wire and DOWN the branches. + at bottom: UP the branches, then left along the top.
        const branchDir = o.up ? 'down' : 'up';
        const mainOK = !o.main || o.main.dir === (o.up ? 'right' : 'left');
        const lit = [];
        if (!mainOK) return lit;
        o.branches.forEach(br => {
            const ok = br.every(p => p.t === 'bulb' || p.dir === branchDir);
            if (ok) br.forEach(p => { if (p.t === 'bulb' || p.t === 'led') lit.push(p.lab); });
        });
        return lit;
    }
    /** A vertical voltage divider between a supply rail and 0 V; output taken across the bottom part. */
    function divider(o) {
        const { top, bottom, topLab, botLab, vin = '+V', out = 'V_out' } = o;
        const x = 100, yt = 18, yb = 190, y1 = 62, y2 = 146, ym = 104;
        let b = F.line(44, yt, 150, yt, { width: 2 }) + F.line(44, yb, 220, yb, { width: 2 });
        b += F.text(6, yt + 4, vin, { size: 12, anchor: 'start', bold: true }) + F.text(6, yb + 4, '0 V', { size: 12, anchor: 'start', bold: true });
        b += F.line(x, yt, x, y1 - 20) + EL.part(top, x, y1, 90) + F.line(x, y1 + 20, x, y2 - 20) + EL.part(bottom, x, y2, 90) + F.line(x, y2 + 20, x, yb);
        b += F.text(x + 22, y1 + 4, topLab, { size: 11, anchor: 'start' }) + F.text(x + 22, y2 + 4, botLab, { size: 11, anchor: 'start' });
        b += F.dot(x, ym) + F.line(x, ym, 220, ym) + F.circle(220, ym, 3.2, { fill: '#fff' }) + F.circle(220, yb, 3.2, { fill: '#fff' }) + F.dot(x, yt) + F.dot(x, yb);
        b += F.text(226, (ym + yb) / 2 + 4, out.replace('V_out', 'Vout'), { size: 12, anchor: 'start', bold: true, fill: ACCENT });
        b += F.line(220, ym + 10, 220, yb - 10, { stroke: ACCENT, width: 1, dash: '3 3' });
        return F.svg(270, yb + 10, b, { label: 'voltage divider' });
    }
    /** An NPN transistor symbol centered at (cx, cy); base lead to the left, collector up, emitter down. */
    function npn(cx, cy) {
        let b = F.circle(cx, cy, 18, { fill: '#fff' });
        b += F.line(cx - 30, cy, cx - 7, cy) + F.line(cx - 7, cy - 11, cx - 7, cy + 11, { width: 2.4 });
        b += F.line(cx - 7, cy - 5, cx + 8, cy - 14) + F.line(cx + 8, cy - 14, cx + 8, cy - 30);
        b += F.line(cx - 7, cy + 5, cx + 8, cy + 14) + F.line(cx + 8, cy + 14, cx + 8, cy + 30);
        b += F.poly([[cx + 8, cy + 14], [cx + 0.5, cy + 13.5], [cx + 4, cy + 8]], { fill: INK, width: 1 });
        return b;
    }
    function transistorFig() {
        const cx = 190, cy = 150, yb = 214, sub = (a, b) => `${a}<tspan font-size="8" dy="3">${b}</tspan>`;
        let b = F.line(30, 18, 270, 18, { width: 2 }) + F.line(30, yb, 270, yb, { width: 2 });
        b += F.text(34, 12, '+9 V', { size: 11, anchor: 'start', bold: true }) + F.text(34, yb + 14, '0 V', { size: 11, anchor: 'start', bold: true });
        b += npn(cx, cy);
        b += F.line(cx + 8, 18, cx + 8, 30) + EL.part('led', cx + 8, 50, -90) + F.line(cx + 8, 70, cx + 8, 76) + EL.part('resistor', cx + 8, 96, 90) + F.line(cx + 8, 116, cx + 8, cy - 30);
        b += F.line(cx + 8, cy + 30, cx + 8, yb);
        b += F.line(cx - 30, cy, cx - 38, cy) + EL.part('resistor', cx - 58, cy, 0) + F.line(cx - 78, cy, 70, cy) + F.circle(66, cy, 3.2, { fill: '#fff' });
        b += F.text(66, cy - 10, 'input', { size: 11 }) + F.text(cx - 58, cy + 22, sub('R', 'B'), { size: 11 });
        b += F.text(cx - 34, cy + 16, 'B', { size: 11, bold: true }) + F.text(cx + 14, cy - 22, 'C', { size: 11, bold: true, anchor: 'start' }) + F.text(cx + 14, cy + 30, 'E', { size: 11, bold: true, anchor: 'start' });
        b += F.text(cx + 26, 54, 'LED', { size: 11, anchor: 'start' }) + F.text(cx + 26, 100, '330 Ω', { size: 11, anchor: 'start' });
        b += F.text(cx - 58, cy - 30, 'small base', { size: 10, fill: ACCENT }) + F.text(cx - 58, cy - 18, `current ${sub('I', 'B')}`, { size: 10, fill: ACCENT });
        b += F.text(cx + 32, cy + 4, 'large collector', { size: 10, fill: ACCENT, anchor: 'start' }) + F.text(cx + 32, cy + 16, `current ${sub('I', 'C')}`, { size: 10, fill: ACCENT, anchor: 'start' });
        return F.svg(300, yb + 22, b, { label: 'transistor switch' });
    }
    /** A half-wave rectifier: AC supply, diode on the top wire, load resistor; diode points right unless rev. */
    function rectFig(rev) {
        const xl = 62, xr = 212, yt = 26, yb = 136;
        let b = F.line(xl, yt, xl, 61) + EL.part('ac', xl, 81, 90) + F.line(xl, 101, xl, yb) + F.line(xl, yb, xr, yb);
        b += F.line(xl, yt, 117, yt) + EL.part('diode', 137, yt, rev ? 180 : 0) + F.line(157, yt, xr, yt);
        b += F.line(xr, yt, xr, 61) + EL.part('resistor', xr, 81, 90) + F.line(xr, 101, xr, yb) + F.text(xr - 14, 85, 'R', { size: 12, anchor: 'end' });
        b += F.line(xr, yt, 252, yt) + F.line(xr, yb, 252, yb) + F.circle(252, yt, 3.2, { fill: '#fff' }) + F.circle(252, yb, 3.2, { fill: '#fff' }) + F.dot(xr, yt) + F.dot(xr, yb);
        b += F.text(256, 85, 'Vout', { size: 12, anchor: 'start', bold: true, fill: ACCENT });
        b += F.text(xl - 14, 64, 'top', { size: 10, anchor: 'end' }) + F.text(xl - 14, 108, 'bottom', { size: 10, anchor: 'end' });
        return F.svg(296, 148, b, { label: 'rectifier circuit' });
    }
    /** Small voltage–time sketch: 'ac', 'pos' (half-wave +), 'neg' (half-wave −), 'full' (full-wave), 'dc'. */
    function wave(kind, opt = {}) {
        const w = opt.w || 132, h = 64, x0 = 8, x1 = w - 6, y0 = h / 2;
        let b = F.line(x0, y0, x1, y0, { stroke: GRID, width: 1 }) + F.line(x0, 6, x0, h - 6, { width: 1 });
        const pts = [];
        for (let i = 0; i <= 120; i++) {
            const t = i / 120, s = Math.sin(4 * Math.PI * t);
            const v = kind === 'ac' ? s : kind === 'pos' ? Math.max(0, s) : kind === 'neg' ? Math.min(0, s) : kind === 'full' ? Math.abs(s) : 0.75;
            pts.push([x0 + (x1 - x0) * t, y0 - 22 * v]);
        }
        b += F.poly(pts, { open: true, stroke: ACCENT, width: 2 });
        b += F.text(x1, h - 2, 't', { size: 10, anchor: 'end', italic: true }) + F.text(x0 + 4, 12, 'V', { size: 10, anchor: 'start', italic: true });
        if (opt.label) b += F.text((x0 + x1) / 2, 10, opt.label, { size: 10 });
        return F.svg(w, h, b, { label: 'voltage against time' });
    }
    /** Diode I–V characteristic. */
    function diodeIV() {
        const x0 = 150, y0 = 140, X = v => x0 + v * 100, Y = i => y0 - i * 4.2;
        let b = F.line(20, y0, 290, y0) + F.line(x0, 160, x0, 14);
        const pts = [];
        for (let v = -1.2; v <= 0.86; v += 0.01) { const i = v < 0.55 ? 0 : 1.2 * Math.exp((v - 0.55) * 11) - 1.2; pts.push([X(v), Y(Math.min(i, 30))]); }
        b += F.poly(pts.filter(p => p[1] >= 14), { open: true, stroke: ACCENT, width: 2.2 });
        b += F.line(X(0.7), y0 - 4, X(0.7), y0 + 4) + F.text(X(0.7), y0 + 16, '0.7 V', { size: 10 });
        b += F.text(285, y0 + 16, 'V', { size: 11, anchor: 'end', italic: true }) + F.text(x0 + 5, 22, 'I', { size: 11, anchor: 'start', italic: true });
        b += F.text(75, y0 - 10, 'reverse: no current', { size: 10 }) + F.text(214, 50, 'forward:', { size: 10, anchor: 'end' }) + F.text(214, 62, 'conducts', { size: 10, anchor: 'end' });
        return F.svg(300, 170, b, { label: 'diode characteristic' });
    }

    // ── Pools ────────────────────────────────────────────────────────────
    const CONCEPTS = [
        { q: 'What makes silicon a semiconductor rather than a conductor or an insulator?', a: 'It has only a few free charge carriers, and the number rises when it is heated or lit', w: ['It has more free electrons than copper', 'It has no free charge carriers at all', 'It only conducts AC, never DC'] },
        { q: 'What happens to the resistance of a semiconductor as it gets hotter?', a: 'It falls, because more charge carriers are freed', w: ['It rises, just like a metal', 'It stays exactly the same', 'It becomes infinite'] },
        { q: 'Silicon is "doped" with a little phosphorus, which gives extra free electrons. What type of semiconductor is this?', a: 'n-type', w: ['p-type', 'an insulator', 'a superconductor'] },
        { q: 'In a p-type semiconductor, the main charge carriers are…', a: 'holes (missing electrons) that behave like positive charges', w: ['extra free electrons', 'protons that move through the crystal', 'ions in a liquid'] },
        { q: 'What does a diode do?', a: 'It lets current flow easily in one direction only', w: ['It stores charge like a capacitor', 'It increases the voltage of a battery', 'It lets current flow equally in both directions'] },
        { q: 'A silicon diode is forward biased. About how much voltage is needed across it before it conducts well?', a: 'About 0.7 V', w: ['About 7 V', 'Exactly 0 V', 'About 120 V'] },
        { q: 'In the diode symbol, which way does the arrow (triangle) point?', a: 'In the direction conventional current can flow', w: ['In the direction electrons flow through it', 'Towards the negative terminal of the battery, always', 'It has no meaning'] },
        { q: 'Why must an LED almost always have a resistor in series with it?', a: 'To limit the current; without it the current would be too large and destroy the LED', w: ['To make the LED glow a different color', 'To change AC into DC', 'To store energy for when the battery runs out'] },
        { q: 'How does the resistance of an LDR (light-dependent resistor) change as the light gets brighter?', a: 'It falls', w: ['It rises', 'It stays the same', 'It becomes zero only in darkness'] },
        { q: 'How does the resistance of an NTC thermistor change as it gets hotter?', a: 'It falls', w: ['It rises', 'It stays the same', 'It first rises, then falls'] },
        { q: 'What is the main job of a transistor in a sensor circuit?', a: 'A small base current switches on a much larger collector current', w: ['It makes current flow in one direction only', 'It stores energy like a battery', 'It measures the temperature'] },
        { q: 'What does "rectification" mean?', a: 'Changing AC into DC (current in one direction only)', w: ['Changing DC into AC', 'Raising the voltage of AC', 'Removing all resistance from a circuit'] },
        { q: 'In digital electronics, what do the numbers 1 and 0 stand for?', a: 'A high voltage (on) and a low voltage (off)', w: ['One ampere and zero amperes, exactly', 'Positive and negative charges', 'Conductor and insulator'] },
        { q: 'A computer chip contains billions of tiny…', a: 'transistors, used as switches to build logic gates', w: ['batteries', 'light bulbs', 'transformers'] },
        { q: 'A diode is connected in reverse bias in a series circuit with a bulb. What happens?', a: 'Almost no current flows, so the bulb stays off', w: ['The bulb is brighter than normal', 'The diode lets a large current flow backwards', 'The bulb flashes on and off'] },
        { q: 'Which device changes its resistance when the temperature changes?', a: 'A thermistor', w: ['An LDR', 'A diode', 'A fuse'] },
        { q: 'What is the difference between an LED and an ordinary diode?', a: 'An LED gives out light when current flows forward through it', w: ['An LED conducts in both directions', 'An LED has no forward voltage', 'An LED only works on AC'] },
        { q: 'In a voltage divider made of a fixed resistor and a sensor, the output voltage is shared…', a: 'in proportion to the two resistances: the bigger resistance gets the bigger share', w: ['equally, whatever the resistances', 'so that the smaller resistance gets the bigger share', 'only when the sensor is at room temperature'] },
    ];
    const LEDS = [['red', 2.0], ['red', 1.8], ['yellow', 2.1], ['green', 2.2], ['blue', 3.2], ['white', 3.2], ['orange', 2.0], ['infrared', 1.2]];
    const E12 = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
    const anC = w => (/^[aeiou]/i.test(w) ? 'An ' : 'A ') + w;
    const ohm = x => (x >= 1000 ? `${nf(x / 1000)} kΩ` : `${nf(x)} Ω`);

    CA.register({
        id: 15,

        tutorial: [
            {
                h: 'Conductors, insulators and semiconductors',
                html: R`
                <p>A material conducts when it has <strong>free charge carriers</strong> that can drift through it. Metals have huge
                   numbers of free electrons; insulators like plastic have almost none. In between are the <strong>semiconductors</strong>,
                   such as <strong>silicon</strong> and germanium — the materials every phone, computer and solar panel is built from.</p>
                <table>
                    <tr><th></th><th>Free carriers</th><th>When heated…</th><th>Examples</th></tr>
                    <tr><td>Conductor</td><td>very many</td><td>resistance <strong>rises</strong> (atoms vibrate more and get in the way)</td><td>copper, aluminum</td></tr>
                    <tr><td>Semiconductor</td><td>a few</td><td>resistance <strong>falls</strong> (heat frees more carriers)</td><td>silicon, germanium</td></tr>
                    <tr><td>Insulator</td><td>almost none</td><td>still very high</td><td>plastic, glass, rubber</td></tr>
                </table>
                <p>Light can free carriers too — that is how an <strong>LDR</strong> and a solar cell work.</p>
                <p><strong>Doping.</strong> Pure silicon is a poor conductor, so engineers add a tiny trace of another element:</p>
                <ul>
                    <li><strong>n-type</strong> (negative): add phosphorus, whose atoms each bring one <em>extra free electron</em>.</li>
                    <li><strong>p-type</strong> (positive): add boron, whose atoms are one electron short, leaving <strong>holes</strong>. A neighboring
                        electron can hop into a hole, which moves the hole the other way — so holes behave like moving positive charges.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> The magic happens where p-type meets n-type: a <strong>p–n junction</strong>. It
                   conducts one way but not the other. Diodes, LEDs, solar cells and transistors are all made of p–n junctions.</div>`,
            },
            {
                h: 'The diode: a one-way valve for current',
                html: R`
                <p>A <strong>diode</strong> is a single p–n junction. Like a one-way valve in a water pipe, or a turnstile that only turns one
                   way, it lets current through in one direction and blocks it in the other.</p>
                ${F.row(F.cap(EL.legend(['diode', 'led'], 2), 'arrow = direction of conventional current'), F.cap(diodeIV(), 'current–voltage graph of a silicon diode'))}
                <ul>
                    <li><strong>Forward bias</strong> (current along the arrow): once the voltage across it reaches about
                        <strong>0.7 V</strong> for silicon (0.3 V for germanium), the diode conducts easily. Above that, it keeps a nearly constant
                        0.7 V across itself, however much current flows.</li>
                    <li><strong>Reverse bias</strong> (against the arrow): practically no current at all — a very high resistance.</li>
                </ul>
                <p>In a series circuit with a diode, the rest of the circuit gets what is left:</p>
                <div class="ca-formula">\[ I = \frac{V_{\text{supply}} - 0.7\ \text{V}}{R} \]</div>
                <p><strong>Example.</strong> A 6.0 V battery, a silicon diode (forward) and a 100 Ω resistor: \(I = \frac{6.0 - 0.7}{100} = 0.053\ \text{A} = 53\ \text{mA}\).</p>
                <div class="ca-tip">Diodes protect circuits: a diode in series stops damage if someone puts the batteries in backwards; a diode
                   across a relay coil stops a voltage spike when it switches off.</div>`,
            },
            {
                h: 'Which bulbs light? Tracing current through diodes',
                html: R`
                <p>To decide what happens in a circuit with diodes:</p>
                <ol>
                    <li>Start at the <strong>+ terminal</strong> of the battery (the long plate). Conventional current leaves from there.</li>
                    <li>Follow each possible path back to the − terminal.</li>
                    <li>A diode or LED on the path conducts only if its arrow points <strong>the same way</strong> as the current. If it points
                        against the current, that whole path is blocked.</li>
                </ol>
                ${F.row(diodeLadder({ up: true, branches: [[{ t: 'diode', dir: 'down', lab: 'D₁' }, { t: 'bulb', lab: 'L₁' }], [{ t: 'diode', dir: 'up', lab: 'D₂' }, { t: 'bulb', lab: 'L₂' }], [{ t: 'bulb', lab: 'L₃' }]] }))}
                <p>Here the + terminal is at the top, so current runs along the top wire and <strong>down</strong> each branch. D₁ points down:
                   L₁ lights. D₂ points up, against the current: L₂ stays off. L₃ has no diode: it lights. Turn the battery round and the answer
                   swaps: L₂ and L₃ light, L₁ does not.</p>
                <div class="ca-warn">Electrons really move the other way (− to +), but diode arrows are drawn for <strong>conventional current</strong>,
                   from + to −. Always trace from the + terminal.</div>
                <div class="ca-tip">A diode in the <em>main</em> wire that points the wrong way blocks <em>everything</em> — no branch gets any
                   current.</div>`,
            },
            {
                h: 'LEDs and rectifiers',
                html: R`
                <p>A <strong>light-emitting diode (LED)</strong> is a diode that gives out light when current flows forward through it. It needs a
                   bigger forward voltage than a silicon diode, depending on the color, and a small current, typically 10–20 mA.</p>
                <table>
                    <tr><th>LED color</th><th>infrared</th><th>red</th><th>yellow</th><th>green</th><th>blue / white</th></tr>
                    <tr><td>Forward voltage (about)</td><td>1.2 V</td><td>1.8–2.0 V</td><td>2.1 V</td><td>2.2 V</td><td>3.2 V</td></tr>
                </table>
                <p>An LED's resistance drops almost to nothing once it conducts, so it must have a <strong>series resistor</strong> to limit
                   the current. The resistor takes the leftover voltage:</p>
                <div class="ca-formula">\[ R = \frac{V_{\text{supply}} - V_{\text{LED}}}{I} \]</div>
                <p><strong>Example.</strong> A red LED (2.0 V) at 20 mA from a 9 V battery: \(R = \frac{9 - 2.0}{0.020} = 350\ \Omega\). The resistor
                   wastes \(P = 7.0\times0.020 = 0.14\) W. Three red LEDs <em>in series</em> need \(R = \frac{9 - 3\times2.0}{0.020} = 150\ \Omega\).</p>
                <p><strong>Rectification</strong> turns AC into DC. One diode in series with a load passes only the half-cycles in which its arrow
                   matches the current — a <strong>half-wave rectifier</strong>. Four diodes in a "bridge" flip the negative halves over so both
                   halves are used — <strong>full-wave</strong>. A big capacitor (lesson 13) then smooths the bumps into nearly steady DC: that is
                   what is inside every phone charger.</p>
                ${F.row(F.cap(wave('ac'), 'AC supply'), F.cap(wave('pos'), 'half-wave'), F.cap(wave('full'), 'full-wave'))}
                <div class="ca-warn">LEDs are not light bulbs: connected straight to a battery with no resistor they burn out instantly, and
                   connected backwards they simply stay dark (and can be damaged by large reverse voltages).</div>`,
            },
            {
                h: 'Sensors in voltage dividers: LDRs and thermistors',
                html: R`
                <p>Two sensors change resistance with their surroundings:</p>
                <ul>
                    <li><strong>LDR</strong> (light-dependent resistor): resistance <strong>falls in light</strong> — perhaps 100 kΩ in the dark,
                        1 kΩ in bright light.</li>
                    <li><strong>NTC thermistor</strong>: resistance <strong>falls when hot</strong> — perhaps 20 kΩ at 0 °C, 1 kΩ at 100 °C.</li>
                </ul>
                <p>A changing resistance is turned into a changing <em>voltage</em> with a <strong>voltage divider</strong> (lesson 8): a sensor and a
                   fixed resistor in series across the supply. The output is the voltage across the bottom part:</p>
                <div class="ca-formula">\[ V_{\text{out}} = V_{\text{in}}\times\frac{R_{\text{bottom}}}{R_{\text{top}} + R_{\text{bottom}}} \]</div>
                ${F.row(divider({ top: 'resistor', bottom: 'ldr', topLab: '10 kΩ', botLab: 'LDR', vin: '+9 V' }))}
                <p><strong>Night light.</strong> With the LDR at the <em>bottom</em>: in the dark the LDR is 90 kΩ, so
                   \(V_{\text{out}} = 9\times\frac{90}{10+90} = 8.1\) V (high). In daylight it is 1 kΩ: \(V_{\text{out}} = 9\times\frac{1}{11} = 0.82\) V (low).
                   So \(V_{\text{out}}\) is high when it is dark — perfect to switch on a lamp.</p>
                <div class="ca-key"><strong>Key idea.</strong> The bigger resistance gets the bigger share of the voltage. Swap the sensor and the fixed
                   resistor and the circuit does the opposite. A thermistor at the <em>top</em> makes \(V_{\text{out}}\) <em>rise</em> when it is hot: a fire alarm.</div>`,
            },
            {
                h: 'Transistors: electronic switches',
                html: R`
                <p>A sensor divider cannot drive a lamp or motor by itself — it would be loaded down. A <strong>transistor</strong> solves this.
                   An NPN transistor has three legs: <strong>base</strong> (B), <strong>collector</strong> (C) and <strong>emitter</strong> (E).</p>
                ${F.row(transistorFig())}
                <ul>
                    <li>When the base is below about 0.7 V, no base current flows and the transistor is <strong>off</strong>: no collector current.</li>
                    <li>When the base voltage rises above about 0.7 V, a <strong>small base current</strong> \(I_B\) flows and switches on a much
                        <strong>larger collector current</strong> \(I_C\) through the LED (or a relay, motor, buzzer).</li>
                </ul>
                <div class="ca-formula">\[ h_{FE} = \frac{I_C}{I_B} \qquad I_E = I_B + I_C \]</div>
                <p>The <strong>current gain</strong> \(h_{FE}\) is often 100–300. With \(h_{FE} = 100\), a base current of 0.2 mA allows a collector current of
                   up to 20 mA. The base resistor sets the base current: \(R_B = \frac{V_{\text{in}} - 0.7}{I_B}\).</p>
                <div class="ca-tip">Sensor + divider + transistor = an automatic switch: an LDR divider on the base turns a street light on at dusk; a
                   thermistor divider turns on a fan or an alarm. A relay lets the small transistor circuit switch a big mains device safely.</div>`,
            },
            {
                h: 'Logic gates',
                html: R`
                <p>Digital circuits use only two voltage levels: <strong>high = 1</strong> (on, true) and <strong>low = 0</strong> (off, false). A
                   <strong>logic gate</strong> — built from a few transistors — takes 1s and 0s in and gives a 1 or 0 out. A <strong>truth table</strong>
                   lists the output for every possible input.</p>
                ${F.row(F.cap(gateFig('NOT'), 'NOT'), F.cap(gateFig('AND'), 'AND'), F.cap(gateFig('OR'), 'OR'))}
                ${F.row(F.cap(gateFig('NAND'), 'NAND'), F.cap(gateFig('NOR'), 'NOR'), F.cap(gateFig('XOR'), 'XOR'))}
                <table>
                    <tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>NAND</th><th>NOR</th><th>XOR</th></tr>
                    ${[[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td>${G2.map(g => `<td>${GATES[g](a, b)}</td>`).join('')}</tr>`).join('')}
                </table>
                <ul>
                    <li><strong>NOT</strong> (inverter): one input; output is the opposite. NOT 1 = 0.</li>
                    <li><strong>AND</strong>: 1 only if A <em>and</em> B are both 1 (like two switches in series).</li>
                    <li><strong>OR</strong>: 1 if A <em>or</em> B (or both) is 1 (like two switches in parallel).</li>
                    <li><strong>NAND</strong> = NOT AND, <strong>NOR</strong> = NOT OR: the opposite outputs; the little circle means "invert".</li>
                    <li><strong>XOR</strong> (exclusive OR): 1 when the inputs are <em>different</em> — like a hallway light with a switch at each end.</li>
                </ul>
                <div class="ca-warn">OR includes the case where both inputs are 1. "One or the other but not both" is XOR.</div>`,
            },
            {
                h: 'Combining gates, and why computers use binary',
                html: R`
                <p>Gates feed into each other. To find the output, work from the inputs towards the output, writing the value on every wire.</p>
                ${F.row(netFig({ g1: 'AND', g2: 'OR', notC: true, notQ: false }, [1, 0, 1]))}
                <p>Here A = 1, B = 0, C = 1. The AND gate gives \(1\ \text{AND}\ 0 = 0\). The NOT gate turns C = 1 into 0. The OR gate gives
                   \(0\ \text{OR}\ 0 = 0\). So Q = 0. With 3 inputs there are \(2^3 = 8\) input combinations, so the full truth table has 8 rows:</p>
                ${F.row(ttFig(['A', 'B', 'C', 'Q'], ROWS3.map(([a, b, c]) => [a, b, c, evalNet({ g1: 'AND', g2: 'OR', notC: true }, a, b, c)]), 3))}
                <div class="ca-tip">List inputs in binary counting order (000, 001, 010, … 111) so you never miss a row. With \(n\) inputs there are
                   \(2^n\) rows.</div>
                <p><strong>Why binary?</strong> A transistor is either on or off, so two levels are easy to tell apart even with noise — much more
                   reliable than trying to read ten different voltage levels. Each 1-or-0 is a <strong>bit</strong>; 8 bits make a <strong>byte</strong>,
                   which can hold \(2^8 = 256\) different values. Binary numbers use place values 1, 2, 4, 8, 16…: \(1011_2 = 8 + 2 + 1 = 11\).</p>
                <p>Adding two binary digits needs an XOR gate (the sum digit) and an AND gate (the carry) — a "half adder". Chain enough of those, add
                   memory made of more gates, and you have a computer: a modern processor has billions of transistors switching billions of
                   times a second.</p>
                <div class="ca-key"><strong>Key idea.</strong> NAND gates alone can build every other gate (NOT A = A NAND A), so a whole computer could be
                   made from one kind of gate.</div>`,
            },
        ],

        summary: [
            { topic: 'Semiconductors', points: [
                'A few free carriers; resistance falls when heated or lit.',
                'Doping: n-type (extra electrons), p-type (holes). p–n junction = diode.',
            ] },
            { topic: 'Diodes & LEDs', points: [
                'Conduct along the arrow (conventional current) above about 0.7 V; block in reverse.',
                R`LED resistor: \(R = (V_s - V_{\text{LED}})/I\). Rectifier: AC → DC.`,
                'Trace current from the + terminal to see which bulbs light.',
            ] },
            { topic: 'Sensors & transistors', points: [
                'LDR: R falls in light. NTC thermistor: R falls when hot.',
                R`\(V_{\text{out}} = V_{\text{in}}R_{\text{bottom}}/(R_{\text{top}} + R_{\text{bottom}})\); swap parts to reverse the action.`,
                R`Transistor switch: \(I_C = h_{FE}I_B\), on above about 0.7 V at the base.`,
            ] },
            { topic: 'Logic', points: [
                'NOT, AND, OR, NAND, NOR, XOR; 1 = high, 0 = low.',
                R`Work from inputs to output; \(n\) inputs → \(2^n\) rows.`,
                'Bits and bytes: 8 bits → 256 values.',
            ] },
        ],

        examples: [
            {
                title: 'Which bulbs light?',
                q: R`In the circuit shown, which lamps light?`,
                fig: diodeLadder({ up: false, branches: [[{ t: 'bulb', lab: 'L₁' }, { t: 'diode', dir: 'down', lab: 'D₁' }], [{ t: 'diode', dir: 'up', lab: 'D₂' }, { t: 'bulb', lab: 'L₂' }], [{ t: 'led', dir: 'up', lab: 'LED' }]] }),
                steps: [
                    R`The long plate (+) of the battery is at the bottom, so conventional current runs along the bottom wire and <strong>up</strong> each branch.`,
                    R`D₁ points down, against the current: L₁ is off. D₂ points up, with the current: L₂ lights.`,
                    R`The LED points up: it conducts and glows.`,
                ],
                answer: R`L₂ and the LED`,
            },
            {
                title: 'Choosing an LED resistor',
                q: R`A green LED (forward voltage 2.2 V) should carry 15 mA from a 5.0 V USB supply. What series resistor is needed, and how much power does it waste?`,
                steps: [
                    R`The resistor takes the rest of the voltage: \(5.0 - 2.2 = 2.8\ \text{V}\).`,
                    R`\(R = \dfrac{2.8\ \text{V}}{0.015\ \text{A}} = 187\ \Omega\). The nearest standard value at least that big is 220 Ω (a little dimmer, but safe).`,
                    R`Power: \(P = VI = 2.8\times0.015 = 0.042\ \text{W} = 42\ \text{mW}\) — a tiny ¼-watt resistor is plenty.`,
                ],
                answer: R`about 187 Ω (use 220 Ω); 42 mW`,
            },
            {
                title: 'A diode in series',
                q: R`A 9.0 V battery is connected in series with a silicon diode (forward biased) and a 470 Ω resistor. Find the current. What would the current be with the diode turned round?`,
                steps: [
                    R`Forward biased, the diode keeps about 0.7 V: the resistor has \(9.0 - 0.7 = 8.3\ \text{V}\).`,
                    R`\(I = \dfrac{8.3}{470} = 0.0177\ \text{A} \approx 17.7\ \text{mA}\).`,
                    R`Reversed, the diode blocks: the current is (practically) 0.`,
                ],
                answer: R`about 17.7 mA; zero when reversed`,
            },
            {
                title: 'An LDR night light',
                q: R`An LDR and a 10 kΩ resistor form a divider across 9.0 V, with the LDR at the bottom. The LDR is 1.0 kΩ in daylight and 90 kΩ at night. Find \(V_{\text{out}}\) in each case and explain how it can switch on a lamp at night.`,
                fig: divider({ top: 'resistor', bottom: 'ldr', topLab: '10 kΩ', botLab: 'LDR', vin: '+9.0 V' }),
                steps: [
                    R`Daylight: \(V_{\text{out}} = 9.0\times\dfrac{1.0}{10 + 1.0} = 0.82\ \text{V}\).`,
                    R`Night: \(V_{\text{out}} = 9.0\times\dfrac{90}{10 + 90} = 8.1\ \text{V}\).`,
                    R`Connect \(V_{\text{out}}\) to the base of a transistor (through a base resistor). At night it is well above 0.7 V, so the transistor switches on and lights the lamp; in daylight it is close to 0.7 V or below and the transistor stays off (a variable resistor in place of the 10 kΩ fine-tunes the switching point).`,
                ],
                answer: R`0.82 V by day, 8.1 V at night`,
            },
            {
                title: 'Transistor gain',
                q: R`A transistor has a current gain \(h_{FE} = 150\). A relay coil needs 60 mA. What base current is needed? If the input is 5.0 V, what base resistor gives that base current?`,
                steps: [
                    R`\(I_B = \dfrac{I_C}{h_{FE}} = \dfrac{60\ \text{mA}}{150} = 0.40\ \text{mA}\).`,
                    R`The base–emitter junction takes about 0.7 V, so \(R_B = \dfrac{5.0 - 0.7}{0.40\ \text{mA}} = \dfrac{4.3\ \text{V}}{0.40\ \text{mA}} = 10.75\ \text{k}\Omega\).`,
                    R`In practice, choose a slightly smaller base resistor (such as 8.2 kΩ) so that the transistor is switched fully on.`,
                ],
                answer: R`0.40 mA; about 10.8 kΩ`,
            },
            {
                title: 'A two-gate network',
                q: R`For the network shown, find Q for every input combination, and say for how many combinations Q = 1.`,
                fig: netFig({ g1: 'NAND', g2: 'XOR', notC: false, notQ: false }),
                steps: [
                    R`Let \(P = A\ \text{NAND}\ B\): \(P = 0\) only when A = B = 1.`,
                    R`\(Q = P\ \text{XOR}\ C\): Q is 1 when P and C are different.`,
                    R`Rows ABC = 000, 001, 010, 011, 100, 101, 110, 111 give P = 1, 1, 1, 1, 1, 1, 0, 0, so Q = ${column({ g1: 'NAND', g2: 'XOR' }).replace(/ /g, ', ')}.`,
                    R`Q = 1 in ${column({ g1: 'NAND', g2: 'XOR' }).split(' ').filter(x => x === '1').length} of the 8 rows.`,
                ],
                answer: R`Q = ${column({ g1: 'NAND', g2: 'XOR' }).replace(/ /g, ', ')}; Q = 1 in ${column({ g1: 'NAND', g2: 'XOR' }).split(' ').filter(x => x === '1').length} rows`,
            },
        ],

        practice: [
            {
                id: 'semi-concepts', name: 'Semiconductors, diodes and sensors', level: 1,
                gen(rng) {
                    const c = rng.pick(CONCEPTS);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `${c.a}.`, { type: 'concept', a: c.a });
                },
            },
            {
                id: 'gate-basic', name: 'Single logic gates', level: 1,
                gen(rng) {
                    const mode = rng.int(0, 3);
                    if (mode <= 1) {
                        const g = rng.pick([...G2, 'NOT']);
                        const vals = g === 'NOT' ? [rng.int(0, 1)] : [rng.int(0, 1), rng.int(0, 1)];
                        const q = g === 'NOT' ? 1 - vals[0] : GATES[g](vals[0], vals[1]);
                        return mk(R`The inputs of this ${g} gate are ${g === 'NOT' ? `A = ${vals[0]}` : `A = ${vals[0]} and B = ${vals[1]}`}. What is the output Q?`, bit(q),
                            R`${g === 'NOT' ? `NOT ${vals[0]} = ${q}` : `${vals[0]} ${g} ${vals[1]} = ${q}`}: ${DESC[g]}.`, { type: 'one', g, vals }, gateFig(g, vals));
                    }
                    if (mode === 2) {
                        const g = rng.pick(G2), rows = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [a, b, GATES[g](a, b)]);
                        return mk(R`Which logic gate has this truth table?`, CA.mc(rng, g, G2.filter(x => x !== g)),
                            R`Its output pattern is ${rows.map(r => r[2]).join(', ')}: ${DESC[g]} — that is ${g}.`, { type: 'table', g, out: rows.map(r => r[2]) }, ttFig(['A', 'B', 'Q'], rows, 2));
                    }
                    const g = rng.pick([...G2, 'NOT']);
                    if (rng.bool()) return mk(R`Which gate is this?`, CA.mc(rng, g, [...G2, 'NOT'].filter(x => x !== g)), R`It is the ${g} gate: ${DESC[g]}.`, { type: 'symbol', g }, gateFig(g));
                    return mk(R`Which gate fits this description: "${DESC[g]}"?`, CA.mc(rng, g, [...G2, 'NOT'].filter(x => x !== g)), R`${g}.`, { type: 'desc', g });
                },
            },
            {
                id: 'led-resistor', name: 'The LED series resistor', level: 1,
                gen(rng) {
                    const [col, Vl] = rng.pick(LEDS), Vs = rng.pick([3.3, 5, 6, 9, 12]), I = rng.pick([5, 10, 15, 20, 25, 30]);
                    if (Vs - Vl < 0.8) return this.gen(rng);
                    const Rr = (Vs - Vl) / (I / 1000), ctx = rng.pick(['an indicator light', 'a model railway signal', 'a bicycle light', 'a power-on light', 'a toy', 'a remote control']);
                    const mode = rng.int(0, 2);
                    if (mode === 0) {
                        const p = res(Rr, 'Ω');
                        return mk(R`${anC(col)} LED in ${ctx} has a forward voltage of ${Vl} V and should carry ${I} mA from a ${Vs} V supply. What series resistor is needed?${p.note}`, p.ans,
                            R`\(R = \dfrac{V_s - V_{\text{LED}}}{I} = \dfrac{${Vs} - ${Vl}}{${tn(I / 1000)}} ${p.eq} ${p.t}\ \Omega\).`, { type: 'R', Vs, Vl, I });
                    }
                    const Rs = rng.pick([100, 150, 220, 330, 470, 680, 1000]), Ia = (Vs - Vl) / Rs * 1000;
                    if (mode === 1) {
                        const p = res(Ia, 'mA');
                        return mk(R`${anC(col)} LED (forward voltage ${Vl} V) is connected in series with a ${Rs} Ω resistor to a ${Vs} V supply. What current flows, in mA?${p.note}`, p.ans,
                            R`The resistor has \(${Vs} - ${Vl} = ${tn(Vs - Vl)}\) V, so \(I = \dfrac{${tn(Vs - Vl)}}{${Rs}} ${p.eq} ${p.t}\ \text{mA}\).`, { type: 'I', Vs, Vl, R: Rs });
                    }
                    const p = res((Vs - Vl) * I, 'mW');
                    return mk(R`${anC(col)} LED (forward voltage ${Vl} V) carries ${I} mA from a ${Vs} V supply through a series resistor. How much power does the resistor waste, in mW?${p.note}`, p.ans,
                        R`The resistor has \(${Vs} - ${Vl} = ${tn(Vs - Vl)}\) V across it: \(P = VI = ${tn(Vs - Vl)}\times${I}\ \text{mA} ${p.eq} ${p.t}\ \text{mW}\).`, { type: 'P', Vs, Vl, I });
                },
            },
            {
                id: 'diode-drop', name: 'A diode in series', level: 1,
                gen(rng) {
                    const kind = rng.pick(['si', 'si', 'si', 'ge', 'two', 'rev']);
                    const Vd = kind === 'ge' ? 0.3 : kind === 'two' ? 1.4 : 0.7;
                    const Vs = rng.pick([1.5, 3, 4.5, 5, 6, 9, 12]), Rr = rng.pick([47, 100, 150, 220, 330, 470, 1000, 2200]);
                    if (Vs <= Vd + 0.5) return this.gen(rng);
                    const desc = kind === 'ge' ? 'a germanium diode (forward voltage 0.3 V), connected so that it conducts,' : kind === 'two' ? 'two silicon diodes (0.7 V each), both pointing the way the current flows,' : kind === 'rev' ? 'a silicon diode connected the wrong way round (reverse biased)' : 'a silicon diode (forward voltage 0.7 V), connected so that it conducts,';
                    if (kind === 'rev') { const p = mk(R`A ${Vs} V battery, ${desc} and a ${Rr} Ω resistor are connected in series. What current flows, in mA?`,
                        CA.num(0, 'mA'), R`A reverse-biased diode blocks the current: \(I = 0\) (practically).`, { type: 'rev' }); p.topic = 'reverse-diode'; return p; }
                    const ask = rng.int(0, 1);
                    if (ask === 0) {
                        const p = res((Vs - Vd) / Rr * 1000, 'mA');
                        return mk(R`A ${Vs} V battery, ${desc} and a ${Rr} Ω resistor are connected in series. What current flows, in mA?${p.note}`, p.ans,
                            R`\(I = \dfrac{${Vs} - ${Vd}}{${Rr}} = \dfrac{${tn(Vs - Vd)}}{${Rr}}\ \text{A} ${p.eq} ${p.t}\ \text{mA}\).`, { type: 'I', Vs, Vd, R: Rr });
                    }
                    const pv = mk(R`A ${Vs} V battery, ${desc} and a ${Rr} Ω resistor are connected in series. What is the voltage across the resistor?`, EL.ans(CA.round(Vs - Vd, 6), 'V'),
                        R`The diode keeps ${Vd} V, so the resistor gets \(${Vs} - ${Vd} = ${tn(Vs - Vd)}\ \text{V}\).`, { type: 'VR', Vs, Vd });
                    pv.topic = 'diode-VR';
                    return pv;
                },
            },
            {
                id: 'which-bulbs', name: 'Diode circuits: which lamps light?', level: 2,
                gen(rng) {
                    const nb = rng.int(2, 3), up = rng.bool();
                    let li = 1;
                    const branches = [];
                    for (let k = 0; k < nb; k++) {
                        const r = rng.next();
                        if (r < 0.2) branches.push([{ t: 'led', dir: rng.pick(['up', 'down']), lab: `LED${nb > 1 ? li : ''}`, isLed: true }]);
                        else if (r < 0.35) branches.push([{ t: 'bulb', lab: `L${li}` }]);
                        else { const d = { t: 'diode', dir: rng.pick(['up', 'down']), lab: `D${li}` }, bl = { t: 'bulb', lab: `L${li}` }; branches.push(rng.bool() ? [d, bl] : [bl, d]); }
                        li++;
                    }
                    const main = nb === 2 && rng.bool(0.3) ? { dir: rng.pick(['right', 'left']), lab: 'D' } : null;
                    // Subscript digits in labels for the figure.
                    const sub = s => s.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
                    branches.forEach(br => br.forEach(p => { p.lab = sub(p.lab); }));
                    const V = rng.pick([3, 4.5, 6, 9, 12]);
                    const o = { up, main, branches, vlabel: `${V} V` };
                    const lamps = branches.flat().filter(p => p.t !== 'diode').map(p => p.lab);
                    const lit = litSet(o);
                    const say = s => (s.length === 0 ? 'None of them' : s.length === lamps.length ? `All of them (${list(s)})` : `${list(s)} only`);
                    const opts = [lit, lamps.filter(x => !lit.includes(x)), lamps, [], ...lamps.map(x => [x])].map(say);
                    const right = say(lit);
                    const ds = [...new Set(opts.filter(x => x !== right))];
                    if (ds.length < 2) return this.gen(rng);
                    const dir = up ? 'down' : 'up';
                    const prob = mk(R`In the circuit shown, a ${V} V battery feeds ${branches.length} branches. Which of ${list(lamps)} light up?`, CA.mc(rng, right, rng.shuffle(ds)),
                        R`The + terminal (long plate) is at the ${up ? 'top' : 'bottom'}, so conventional current flows ${up ? 'right along the top wire and down' : 'right along the bottom wire and up'} each branch. ${main ? (litSet({ up, main, branches: [[{ t: 'bulb', lab: 'x' }]] }).length ? 'The diode D in the main wire points with the current, so it conducts. ' : 'The diode D in the main wire points against the current and blocks everything. ') : ''}A branch conducts only if its diode or LED points ${dir}. Lit: ${lit.length ? list(lit) : 'none'}.`, { type: 'bulbs', o: JSON.parse(JSON.stringify(o)), right }, diodeLadder(o));
                    if (!lit.length) prob.topic = 'no-lamps';
                    return prob;
                },
            },
            {
                id: 'led-design', name: 'LED circuits: series strings and standard resistors', level: 2,
                gen(rng) {
                    const mode = rng.int(0, 2);
                    const [col, Vl] = rng.pick(LEDS.slice(0, 7));
                    if (mode === 0) {   // n LEDs in series
                        const n = rng.int(2, 4), Vs = rng.pick([5, 6, 9, 12, 15, 24]), I = rng.pick([10, 15, 20, 25]);
                        if (Vs - n * Vl < 0.8) return this.gen(rng);
                        const p = res((Vs - n * Vl) / I * 1000, 'Ω');
                        return mk(R`${['', '', 'Two', 'Three', 'Four'][n]} identical ${col} LEDs (forward voltage ${Vl} V each) are connected in series with one resistor to a ${Vs} V supply. What resistor gives a current of ${I} mA?${p.note}`, p.ans,
                            R`The LEDs take \(${n}\times${Vl} = ${tn(n * Vl)}\) V, leaving \(${Vs} - ${tn(n * Vl)} = ${tn(Vs - n * Vl)}\) V for the resistor. \(R = \dfrac{${tn(Vs - n * Vl)}}{${tn(I / 1000)}} ${p.eq} ${p.t}\ \Omega\).`, { type: 'series', n, Vs, Vl, I });
                    }
                    if (mode === 1) {   // max LEDs in series
                        const Vs = rng.pick([5, 6, 9, 12, 15, 24]);
                        const n = Math.floor((Vs - 0.5) / Vl);
                        if (n < 1) return this.gen(rng);
                        return mk(R`${col[0].toUpperCase() + col.slice(1)} LEDs have a forward voltage of ${Vl} V. What is the largest number that can be lit in one series string from a ${Vs} V supply, if the series resistor must be left with at least 0.5 V?`, CA.num(n),
                            R`Each LED takes ${Vl} V: \(${n}\times${Vl} = ${tn(n * Vl)}\) V leaves \(${tn(Vs - n * Vl)}\) V (enough), but ${n + 1} LEDs would need \(${n + 1}\times${Vl} = ${tn((n + 1) * Vl)}\) V, leaving less than 0.5 V. So ${n}.`, { type: 'max', Vs, Vl });
                    }
                    // choose the smallest standard E12 resistor that keeps I at or below the limit
                    const Vs = rng.pick([5, 6, 9, 12]), I = rng.pick([10, 15, 20, 25, 30]);
                    if (Vs - Vl < 1) return this.gen(rng);
                    const need = (Vs - Vl) / I * 1000;
                    const all = []; [1, 10, 100, 1000].forEach(k => E12.forEach(v => all.push(CA.round(v * k, 6))));
                    const idx = all.findIndex(v => v >= need - 1e-9), pick = all[idx];
                    if (Math.abs(pick - need) < 1e-6) return this.gen(rng);
                    const right = ohm(pick), wrong = [ohm(all[idx - 1]), ohm(all[idx + 1]), ohm(all[idx + 2]), ohm(all[idx - 2])];
                    return mk(R`${anC(col)} LED (forward voltage ${Vl} V) must not carry more than ${I} mA from a ${Vs} V supply. Resistors come in the standard values 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 (and these times 10 or 100). Which is the smallest standard resistor that is safe?`,
                        CA.mc(rng, right, wrong), R`Needed: \(R \ge \dfrac{${Vs} - ${Vl}}{${tn(I / 1000)}} = ${tn(sf(need, 4))}\ \Omega\). The next standard value up is ${right}; a smaller one would let more than ${I} mA flow.`, { type: 'e12', need, pick: right });
                },
            },
            {
                id: 'rectifier', name: 'Rectifiers and waveforms', level: 2,
                gen(rng) {
                    const mode = rng.int(0, 2);
                    if (mode === 0) {
                        const rev = rng.bool();
                        const kinds = ['pos', 'neg', 'full', 'ac'], right = rev ? 'neg' : 'pos';
                        const labels = { pos: 'only the positive halves', neg: 'only the negative halves', full: 'every half turned positive', ac: 'the same as the supply' };
                        const ans = CA.mc(rng, wave(right), kinds.filter(k => k !== right).map(k => wave(k)));
                        const Vp = rng.pick([5, 6, 9, 12, 15, 24]), fq = rng.pick([50, 60]);
                        return mk(R`An AC supply (peak ${Vp} V, ${fq} Hz) makes its top terminal alternately positive and negative. The diode is ideal. Which graph shows Vout, the voltage of the top of R compared with the bottom?`, ans,
                            R`The diode only conducts when current can follow its arrow. It points ${rev ? 'left' : 'right'}, so current flows ${rev ? 'only when the bottom terminal is positive: up through R, giving a negative Vout' : 'only when the top terminal is positive: down through R, giving a positive Vout'}. Vout shows ${labels[right]} (half-wave rectification).`, { type: 'wave', rev, right }, rectFig(rev));
                    }
                    if (mode === 1) {
                        const Vp = rng.pick([5, 6, 9, 12, 15, 17, 24, 34]), two = rng.bool(0.4);
                        const Vo = CA.round(Vp - (two ? 1.4 : 0.7), 6);
                        return mk(two ? R`A bridge (full-wave) rectifier made of silicon diodes is fed with AC of peak voltage ${Vp} V. In a bridge the current passes through two diodes on each half-cycle. What is the peak output voltage?`
                            : R`A half-wave rectifier uses one silicon diode on an AC supply of peak voltage ${Vp} V. What is the peak voltage across the load?`,
                        EL.ans(Vo, 'V'), R`Each conducting silicon diode takes about 0.7 V: \(${Vp} - ${two ? '2\\times0.7' : '0.7'} = ${tn(Vo)}\ \text{V}\).`, { type: 'peak', Vp, two });
                    }
                    const f = rng.pick([50, 60, 400, 1000]), full = rng.bool();
                    return mk(R`An AC supply of frequency ${f} Hz is ${full ? 'full-wave rectified by a bridge of four diodes' : 'half-wave rectified by a single diode'}. How many pulses of current pass through the load each second?`,
                        CA.num(full ? 2 * f : f), R`${full ? `Full-wave: both halves of every cycle give a pulse, so \\(2\\times${f} = ${2 * f}\\).` : `Half-wave: one pulse per cycle, so ${f}.`}`, { type: 'pulses', f, full });
                },
            },
            {
                id: 'sensor-divider', name: 'Sensor voltage dividers: find Vout', level: 2,
                gen(rng) {
                    const ldr = rng.bool();
                    const conds = ldr ? [['in darkness', [50, 80, 100, 150, 200]], ['at dusk', [10, 15, 20, 30]], ['in bright sunlight', [0.5, 1, 2]], ['in a lit room', [3, 5, 8]]]
                        : [['at 0 °C', [20, 25, 30, 33]], ['at 25 °C', [10, 12, 15]], ['at 60 °C', [3, 4, 5]], ['at 100 °C', [0.5, 1, 1.5]]];
                    const [cond, list_] = rng.pick(conds), Rs = rng.pick(list_);
                    const Rf = rng.pick([1, 2.2, 4.7, 10, 15, 22, 47]), Vin = rng.pick([5, 6, 9, 12]), sensorTop = rng.bool();
                    const name = ldr ? 'LDR' : 'thermistor', sym = ldr ? 'ldr' : 'thermistor';
                    const fig = divider({ top: sensorTop ? sym : 'resistor', bottom: sensorTop ? 'resistor' : sym, topLab: sensorTop ? name : `${Rf} kΩ`, botLab: sensorTop ? `${Rf} kΩ` : name, vin: `+${Vin} V` });
                    const Rb = sensorTop ? Rf : Rs, Rt = sensorTop ? Rs : Rf, p = res(Vin * Rb / (Rt + Rb), 'V');
                    if (Vin * Rb / (Rt + Rb) < 0.1) return this.gen(rng);
                    return mk(R`In the divider shown, the ${name} has a resistance of ${nf(Rs)} kΩ ${cond}. What is Vout ${cond}?${p.note}`, p.ans,
                        R`\(V_{\text{out}} = V_{\text{in}}\dfrac{R_{\text{bottom}}}{R_{\text{top}} + R_{\text{bottom}}} = ${Vin}\times\dfrac{${nf(Rb)}}{${nf(Rt)} + ${nf(Rb)}} ${p.eq} ${p.t}\ \text{V}\).`, { type: 'vout', Vin, Rt, Rb, top: sensorTop ? name : 'R', Rs, Rf }, fig);
                },
            },
            {
                id: 'sensor-logic', name: 'Sensor circuits: what happens to Vout?', level: 2,
                gen(rng) {
                    const ldr = rng.bool(), sensorTop = rng.bool(), more = rng.bool();
                    const name = ldr ? 'LDR' : 'thermistor', sym = ldr ? 'ldr' : 'thermistor';
                    const change = ldr ? (more ? 'gets brighter' : 'gets darker') : (more ? 'gets hotter' : 'gets colder');
                    const sensorFalls = more;   // brighter / hotter → R falls
                    // Vout across the bottom: rises when the bottom share grows.
                    const voutRises = sensorTop ? sensorFalls : !sensorFalls;
                    const fig = divider({ top: sensorTop ? sym : 'resistor', bottom: sensorTop ? 'resistor' : sym, topLab: sensorTop ? name : '10 kΩ', botLab: sensorTop ? '10 kΩ' : name, vin: '+6 V' });
                    const ask = rng.int(0, 1);
                    if (ask === 0) {
                        const right = voutRises ? 'Vout rises' : 'Vout falls';
                        return mk(R`In the divider shown, it ${change} around the ${name}. What happens to Vout, the voltage across the ${sensorTop ? 'fixed resistor' : name}?`, CA.mc(rng, right, [voutRises ? 'Vout falls' : 'Vout rises', 'Vout stays the same', 'Vout becomes exactly 6 V at once']),
                            R`The ${name}'s resistance ${sensorFalls ? 'falls' : 'rises'}. It is the ${sensorTop ? 'top' : 'bottom'} part, so the bottom's share of the voltage ${voutRises ? 'grows' : 'shrinks'}, so ${right}.`, { type: 'dir', ldr, sensorTop, more, right }, fig);
                    }
                    const job = ldr ? ['a lamp that switches on when it gets dark', 'a burglar alarm that sounds when a flashlight shines on it'][more ? 1 : 0] : ['a fan that switches on when it gets hot', 'a frost alarm that sounds when it gets cold'][more ? 0 : 1];
                    const right = voutRises ? 'Yes: Vout rises in that situation, so it can switch the transistor on' : 'No: Vout falls in that situation; the sensor and resistor should be swapped';
                    return mk(R`Vout of the divider shown goes to a transistor that switches on when Vout is high. Could this circuit work as ${job}?`, CA.mc(rng, right, [voutRises ? 'No: Vout falls in that situation; the sensor and resistor should be swapped' : 'Yes: Vout rises in that situation, so it can switch the transistor on', 'No: a sensor can never switch a transistor', 'Only if the supply is AC']),
                        R`When it ${change}, the ${name}'s resistance ${sensorFalls ? 'falls' : 'rises'}. With the ${name} at the ${sensorTop ? 'top' : 'bottom'}, Vout ${voutRises ? 'rises' : 'falls'}.`, { type: 'job', ldr, sensorTop, more, right }, fig);
                },
            },
            {
                id: 'transistor', name: 'Transistor switches and current gain', level: 2,
                gen(rng) {
                    const h = rng.pick([50, 80, 100, 120, 150, 200, 250, 300]), Ib = rng.pick([10, 20, 25, 40, 50, 80, 100, 200, 250, 400]);   // µA
                    const Ic = h * Ib / 1000;   // mA
                    if (Ic > 600 || Ic < 1) return this.gen(rng);
                    const load = rng.pick(['an LED', 'a relay coil', 'a buzzer', 'a small motor', 'a lamp']);
                    const mode = rng.int(0, 4);
                    if (mode === 0) return mk(R`A transistor with current gain \(h_{FE} = ${h}\) has a base current of ${Ib} µA. What collector current flows through ${load}, in mA?`, EL.ans(CA.round(Ic, 6), 'mA'),
                        R`\(I_C = h_{FE}I_B = ${h}\times${Ib}\ \mu\text{A} = ${tn(h * Ib)}\ \mu\text{A} = ${tn(Ic)}\ \text{mA}\).`, { type: 'Ic', h, Ib });
                    if (mode === 1) return mk(R`${load[0].toUpperCase() + load.slice(1)} needs ${nf(Ic)} mA. It is switched by a transistor with \(h_{FE} = ${h}\). What base current is needed, in µA?`, EL.ans(Ib, 'µA'),
                        R`\(I_B = \dfrac{I_C}{h_{FE}} = \dfrac{${tn(Ic)}\ \text{mA}}{${h}} = ${tn(Ib / 1000)}\ \text{mA} = ${Ib}\ \mu\text{A}\).`, { type: 'Ib', h, Ic });
                    if (mode === 2) return mk(R`A base current of ${Ib} µA switches on a collector current of ${nf(Ic)} mA. What is the current gain \(h_{FE}\) of the transistor?`, CA.num(h),
                        R`\(h_{FE} = \dfrac{I_C}{I_B} = \dfrac{${tn(Ic * 1000)}\ \mu\text{A}}{${Ib}\ \mu\text{A}} = ${h}\) (no unit).`, { type: 'h', Ic, Ib });
                    if (mode === 3) return mk(R`In a transistor switch, the base current is ${Ib} µA and the collector current is ${nf(Ic)} mA. What is the emitter current, in mA?`, EL.ans(CA.round(Ic + Ib / 1000, 6), 'mA'),
                        R`All the current leaves through the emitter: \(I_E = I_B + I_C = ${tn(Ib / 1000)} + ${tn(Ic)} = ${tn(Ic + Ib / 1000)}\ \text{mA}\).`, { type: 'Ie', Ic, Ib });
                    const Vin = rng.pick([3.3, 5, 6, 9, 12]), p = res((Vin - 0.7) / (Ib / 1000), 'kΩ');   // V / mA = kΩ
                    return mk(R`A transistor needs a base current of ${Ib} µA to switch ${load} on. The input voltage is ${Vin} V and the base–emitter junction takes 0.7 V. What base resistor is needed, in kΩ?${p.note}`, p.ans,
                        R`\(R_B = \dfrac{V_{\text{in}} - 0.7}{I_B} = \dfrac{${tn(Vin - 0.7)}\ \text{V}}{${tn(Ib / 1000)}\ \text{mA}} ${p.eq} ${p.t}\ \text{k}\Omega\) (V ÷ mA = kΩ).`, { type: 'Rb', Vin, Ib });
                },
            },
            {
                id: 'gate-combo', name: 'Combining two or three gates', level: 2,
                gen(rng) {
                    const n = { g1: rng.pick(G2), g2: rng.pick(G2), notC: rng.bool(0.4), notQ: rng.bool(0.25) };
                    const vals = [rng.int(0, 1), rng.int(0, 1), rng.int(0, 1)];
                    const [A, B, C] = vals, P = GATES[n.g1](A, B), Cc = n.notC ? 1 - C : C, q2 = GATES[n.g2](P, Cc), Q = n.notQ ? 1 - q2 : q2;
                    return mk(R`The network shown has inputs A = ${A}, B = ${B} and C = ${C}. ${rng.pick(['What is the output Q?', 'Is the output Q a 0 or a 1?', 'Work through the gates: what is Q?'])}`, bit(Q),
                        R`${n.g1}: ${A} ${n.g1} ${B} = ${P}. ${n.notC ? `NOT C = ${Cc}. ` : ''}${n.g2}: ${P} ${n.g2} ${Cc} = ${q2}.${n.notQ ? ` Final NOT: Q = ${Q}.` : ` So Q = ${Q}.`}`, { type: 'net', n, vals }, netFig(n, vals));
                },
            },
            {
                id: 'truth-table', name: 'Complete the truth table', level: 3,
                gen(rng) {
                    const n = { g1: rng.pick(G2), g2: rng.pick(G2), notC: rng.bool(0.4), notQ: rng.bool(0.25) };
                    const col = column(n), ones = col.split(' ').filter(x => x === '1').length;
                    const mode = rng.int(0, 2);
                    if (mode === 0) {
                        const inv = { AND: 'NAND', NAND: 'AND', OR: 'NOR', NOR: 'OR', XOR: 'OR' };
                        const wrongs = [{ ...n, g1: inv[n.g1] }, { ...n, g2: inv[n.g2] }, { ...n, notC: !n.notC }, { ...n, notQ: !n.notQ }, { ...n, g1: n.g2, g2: n.g1 }].map(column).filter(c => c !== col);
                        if (new Set(wrongs).size < 2) return this.gen(rng);
                        return mk(R`The network shown computes Q = ${netExpr(n)}. Which list gives Q for the inputs ABC = 000, 001, 010, 011, 100, 101, 110, 111, in that order?`, CA.mc(rng, col, rng.shuffle([...new Set(wrongs)])),
                            R`Work row by row: P = A ${n.g1} B is ${ROWS3.map(([a, b]) => GATES[n.g1](a, b)).join(' ')}; then ${n.notC ? 'NOT C, then ' : ''}${n.g2}${n.notQ ? ', then NOT' : ''}: Q = ${col}.`, { type: 'col', n, right: col }, netFig(n));
                    }
                    if (mode === 1) return mk(R`The network shown computes Q = ${netExpr(n)}. For how many of the 8 possible combinations of inputs A, B and C is the output Q = 1?`, CA.num(ones),
                        R`The full column (ABC = 000 … 111) is Q = ${col}, which has ${ones} ones.`, { type: 'count', n }, netFig(n));
                    // which input row gives Q = 1 (when unique) or Q = 0 (when unique)
                    const target = ones === 1 ? 1 : ones === 7 ? 0 : null;
                    if (target === null) {
                        const rows = ROWS3.filter(([a, b, c]) => evalNet(n, a, b, c) === 1).map(r => r.join(''));
                        const others = ROWS3.map(r => r.join('')).filter(r => !rows.includes(r));
                        if (!others.length || !rows.length) return this.gen(rng);
                        const right = rng.pick(rows), wrong = rng.sample(others, Math.min(3, others.length));
                        if (wrong.length < 2) return this.gen(rng);
                        return mk(R`The network shown computes Q = ${netExpr(n)}. Which of these input combinations (written ABC) gives Q = 1?`, CA.mc(rng, `ABC = ${right}`, wrong.map(w => `ABC = ${w}`)),
                            R`Q = ${col} for ABC = 000 … 111, so Q = 1 for ${rows.join(', ')}. Of the choices, only ${right} works.`, { type: 'row', n, right: `ABC = ${right}` }, netFig(n));
                    }
                    const row = ROWS3.find(([a, b, c]) => evalNet(n, a, b, c) === target).join('');
                    return mk(R`The network shown computes Q = ${netExpr(n)}. Only one combination of inputs gives Q = ${target}. Which is it (written ABC)?`, CA.mc(rng, `ABC = ${row}`, rng.sample(ROWS3.map(r => r.join('')).filter(r => r !== row), 3).map(w => `ABC = ${w}`)),
                        R`Q = ${col} for ABC = 000 … 111; the odd one out is ${row}.`, { type: 'row', n, right: `ABC = ${row}` }, netFig(n));
                },
            },
            {
                id: 'sensor-design', name: 'Designing a sensor circuit', level: 3,
                gen(rng) {
                    const mode = rng.int(0, 1);
                    const ldr = rng.bool(), name = ldr ? 'LDR' : 'thermistor', sym = ldr ? 'ldr' : 'thermistor';
                    const Vin = rng.pick([5, 6, 9, 12]), Vt = rng.pick([1.5, 2, 2.5, 3, 4, 4.5].filter(v => v < Vin - 0.5));
                    if (mode === 0) {
                        const sensorTop = rng.bool(), Rs = ldr ? rng.pick([4, 5, 8, 10, 12, 20, 25, 40]) : rng.pick([1.5, 2, 3, 4, 5, 6, 8]);
                        const cond = ldr ? 'at dusk, when it should switch' : 'at the temperature where it should switch';
                        // Vt = Vin * Rb / (Rt + Rb)
                        const Rf = sensorTop ? Rs * Vt / (Vin - Vt) : Rs * (Vin - Vt) / Vt, p = res(Rf, 'kΩ');
                        const fig = divider({ top: sensorTop ? sym : 'resistor', bottom: sensorTop ? 'resistor' : sym, topLab: sensorTop ? name : 'R = ?', botLab: sensorTop ? 'R = ?' : name, vin: `+${Vin} V` });
                        return mk(R`In the circuit shown, a transistor switches when Vout reaches ${Vt} V. The ${name} has a resistance of ${nf(Rs)} kΩ ${cond}. What value of the fixed resistor R makes Vout exactly ${Vt} V then, in kΩ?${p.note}`, p.ans,
                            R`The ${sensorTop ? 'sensor (top)' : 'resistor (top)'} gets \(${Vin} - ${Vt} = ${tn(Vin - Vt)}\) V and the bottom gets ${Vt} V. In series the voltages are in the ratio of the resistances: \(\dfrac{R_{\text{top}}}{R_{\text{bottom}}} = \dfrac{${tn(Vin - Vt)}}{${Vt}}\), so \(R = ${sensorTop ? R`${nf(Rs)}\times\dfrac{${Vt}}{${tn(Vin - Vt)}}` : R`${nf(Rs)}\times\dfrac{${tn(Vin - Vt)}}{${Vt}}`} ${p.eq} ${p.t}\ \text{k}\Omega\).`, { type: 'R', Vin, Vt, Rs, sensorTop }, fig);
                    }
                    // thermistor table → temperature at which an alarm triggers
                    const temps = [0, 10, 20, 30, 40, 50, 60, 70, 80], rs = [32, 20, 12.5, 8, 5.3, 3.6, 2.5, 1.8, 1.3];
                    const k = rng.int(2, 8), Rt = rs[k], Rf = rng.pick([2, 2.5, 4, 5, 8, 10]), Vin2 = rng.pick([6, 9, 12]);
                    const Vtrig = CA.round(Vin2 * Rf / (Rt + Rf), 6);   // thermistor on top, fixed at bottom
                    if (!isClean(Vtrig, 2)) return this.gen(rng);
                    const fig = divider({ top: 'thermistor', bottom: 'resistor', topLab: 'thermistor', botLab: `${Rf} kΩ`, vin: `+${Vin2} V` });
                    const right = `${temps[k]} °C`, wrong = rng.sample(temps.filter((_, i) => i !== k).map(t => `${t} °C`), 3);
                    return mk(R`A fire alarm uses the divider shown. The alarm sounds when Vout reaches ${nf(Vtrig)} V. The thermistor's resistance is: ${temps.map((t, i) => `${t} °C: ${rs[i]} kΩ`).join('; ')}. At what temperature does the alarm sound?`, CA.mc(rng, right, wrong),
                        R`At the trigger, the ${Rf} kΩ resistor has ${nf(Vtrig)} V and the thermistor has \(${Vin2} - ${nf(Vtrig)} = ${tn(Vin2 - Vtrig)}\) V. Ratio: \(R_{\text{th}} = ${Rf}\times\dfrac{${tn(Vin2 - Vtrig)}}{${nf(Vtrig)}} = ${tn(Rt)}\ \text{k}\Omega\), which the table gives at ${right}.`, { type: 'table', Vin: Vin2, Rf, Vtrig, temps, rs, right }, fig);
                },
            },
            {
                id: 'logic-design', name: 'Logic in the real world and binary', level: 3,
                gen(rng) {
                    const mode = rng.int(0, 3);
                    if (mode === 0) {
                        const S = rng.pick([
                            { s: 'A car buzzer sounds (Q = 1) when the key is in the ignition (A = 1) and the driver\'s door is open (B = 1).', a: 'Q = A AND B', w: ['Q = A OR B', 'Q = A XOR B', 'Q = A NAND B'] },
                            { s: 'A hallway light has a switch at each end (A and B). Flipping either switch changes whether the light (Q) is on.', a: 'Q = A XOR B', w: ['Q = A AND B', 'Q = A OR B', 'Q = A NOR B'] },
                            { s: 'A doorbell rings (Q = 1) if the front button (A) or the back button (B) is pressed.', a: 'Q = A OR B', w: ['Q = A AND B', 'Q = A XOR B', 'Q = A NOR B'] },
                            { s: 'A greenhouse fan turns on (Q = 1) when it is hot (A = 1) and the window is NOT open (W = 0).', a: 'Q = A AND (NOT W)', w: ['Q = A AND W', 'Q = A OR (NOT W)', 'Q = NOT (A AND W)'] },
                            { s: 'A burglar alarm sounds (Q = 1) when it is switched on (S = 1) and either the door (D = 1) or the window (W = 1) is opened.', a: 'Q = S AND (D OR W)', w: ['Q = (S AND D) OR W', 'Q = S OR (D AND W)', 'Q = S AND D AND W'] },
                            { s: 'A machine runs (Q = 1) only when neither safety guard sensor (A, B) detects a hand (sensor = 1 means a hand is detected).', a: 'Q = A NOR B', w: ['Q = A OR B', 'Q = A NAND B', 'Q = A AND B'] },
                            { s: 'A warning light (Q) stays on unless both pumps (A and B) are working (1 = working).', a: 'Q = A NAND B', w: ['Q = A NOR B', 'Q = A AND B', 'Q = A XOR B'] },
                            { s: 'A street light (Q = 1) comes on when it is dark (D = 1) or when someone presses the test button (T = 1), but only if the main power switch is on (P = 1).', a: 'Q = P AND (D OR T)', w: ['Q = (P AND D) OR T', 'Q = P OR D OR T', 'Q = P AND D AND T'] },
                            { s: 'A two-person safety system lets a door open (Q = 1) only when both guards turn their keys (A = 1 and B = 1), or when the emergency override (E = 1) is used.', a: 'Q = (A AND B) OR E', w: ['Q = A AND (B OR E)', 'Q = A AND B AND E', 'Q = (A OR B) AND E'] },
                        ]);
                        return mk(`${S.s} Which expression gives Q?`, CA.mc(rng, S.a, S.w), `${S.a}.`, { type: 'word', a: S.a });
                    }
                    if (mode === 1) {   // binary to decimal
                        const nb = rng.int(4, 8), val = rng.int(2 ** (nb - 1), 2 ** nb - 1), bin = val.toString(2);
                        const parts = bin.split('').map((d, i) => (d === '1' ? 2 ** (nb - 1 - i) : 0)).filter(x => x);
                        return mk(R`Inside a computer, a group of switches holds the binary number ${bin}. What is this number in ordinary (decimal) form?`, CA.num(val),
                            R`Place values from the right are 1, 2, 4, 8, …: \(${parts.join(' + ')} = ${val}\).`, { type: 'bin', bin });
                    }
                    if (mode === 2) {   // number of rows / values
                        const kind = rng.int(0, 1), nb = rng.int(2, 10);
                        if (kind === 0) return mk(R`A logic circuit has ${nb} inputs. How many rows does its full truth table have?`, CA.num(2 ** nb),
                            R`Each input can be 0 or 1, so there are \(2^{${nb}} = ${2 ** nb}\) combinations.`, { type: 'rows', nb });
                        return mk(R`How many different values can be stored in ${nb} bits?`, CA.num(2 ** nb), R`Each bit doubles the number of patterns: \(2^{${nb}} = ${2 ** nb}\) (from 0 to ${2 ** nb - 1}).`, { type: 'rows', nb });
                    }
                    // decimal to binary (mc)
                    const val = rng.int(5, 60), right = val.toString(2);
                    const flips = [];
                    for (let i = 0; i < right.length; i++) flips.push(right.slice(0, i) + (right[i] === '1' ? '0' : '1') + right.slice(i + 1));
                    const wrong = [...new Set([right.split('').reverse().join(''), (val + 1).toString(2), (val - 1).toString(2), ...flips])].filter(w => w !== right && !/^0/.test(w));
                    if (wrong.length < 3) return this.gen(rng);
                    return mk(R`Which binary number is equal to ${val}?`, CA.mc(rng, right, rng.sample(wrong, 3)),
                        R`Take out powers of two: ${val} = ${right.split('').map((d, i) => (d === '1' ? 2 ** (right.length - 1 - i) : 0)).filter(x => x).join(' + ')}, so ${val} = ${right} in binary.`, { type: 'tobin', val, right });
                },
            },
        ],

        assignment: [
            ['semi-concepts', 3], ['gate-basic', 4], ['led-resistor', 4], ['diode-drop', 4],
            ['which-bulbs', 4], ['led-design', 3], ['rectifier', 3], ['sensor-divider', 3], ['sensor-logic', 3], ['transistor', 4], ['gate-combo', 3],
            ['truth-table', 4], ['sensor-design', 4], ['logic-design', 4],
        ],
    });
})();
