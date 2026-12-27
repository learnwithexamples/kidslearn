/* Electricity · Lesson 10: Magnetism, Electromagnets & Motors */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, EL = CA.el;
    const { INK, ACCENT, FILL } = F.colors;
    const NCOL = '#f4a3a3', SCOL = '#a9c4f5', GREY = '#9aa3b5', IRON = '#c9ccd3';
    const fmt = x => EL.fmt(CA.round(x, 6));
    /** Answer: exact for integers, 1% relative tolerance otherwise. */
    const val = (v, u) => (Number.isInteger(CA.round(v, 9)) ? CA.num(CA.round(v, 9), u) : EL.ans(CA.round(v, 9), u));
    const sig = (x, n = 3) => Number(Number(x).toPrecision(n));
    /** Answer for a value that is not round: shown to 3 significant figures, accepted within `rel`. */
    const approx = (v, u, rel = 0.01) => EL.ans(v, u, rel, { show: m(String(sig(v))) });
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    /** 'a' or 'an' before a number: an 8, an 80, an 11, a 12. */
    const an = (x, cap) => { const w = /^(8|11(?!\d)|18(?!\d))/.test(String(x)) ? 'an' : 'a'; return cap ? w[0].toUpperCase() + w.slice(1) : w; };
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap1 = s => s[0].toUpperCase() + s.slice(1);

    // ── Directions: x = right, y = up the page, z = out of the page ─────
    const V = { right: [1, 0, 0], left: [-1, 0, 0], up: [0, 1, 0], down: [0, -1, 0], out: [0, 0, 1], in: [0, 0, -1] };
    const DN = { right: 'to the right', left: 'to the left', up: 'up the page', down: 'down the page', out: 'out of the page (⊙)', in: 'into the page (⊗)' };
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const dirOf = v => Object.keys(V).find(k => V[k].every((c, i) => c === v[i]));
    const opp = { right: 'left', left: 'right', up: 'down', down: 'up', out: 'in', in: 'out' };
    const perp = d => Object.keys(V).filter(k => k !== d && k !== opp[d]);
    const inPlane = d => d !== 'in' && d !== 'out';

    // ── Figure helpers ───────────────────────────────────────────────────
    const T = (x, y, s, o = {}) => F.text(x, y, s, { size: 12, ...o });
    function head(x, y, ang, color = INK, s = 6) {   // arrowhead with its tip at (x, y), pointing at angle ang (radians, screen coords)
        const p = k => [x - s * 1.5 * Math.cos(ang + k), y - s * 1.5 * Math.sin(ang + k)];
        return F.poly([[x, y], p(0.42), p(-0.42)], { fill: color, stroke: color, width: 1 });
    }
    function arrow(x1, y1, x2, y2, o = {}) {
        const c = o.color || INK, a = Math.atan2(y2 - y1, x2 - x1);
        return F.line(x1, y1, x2 - 5 * Math.cos(a), y2 - 5 * Math.sin(a), { stroke: c, width: o.width || 1.8 }) + head(x2, y2, a, c, o.s || 6);
    }
    /** Arrowhead in the middle of a segment. */
    const midHead = (x1, y1, x2, y2, color = INK, s = 5) => head((x1 + x2) / 2 + 4 * Math.cos(Math.atan2(y2 - y1, x2 - x1)), (y1 + y2) / 2 + 4 * Math.sin(Math.atan2(y2 - y1, x2 - x1)), Math.atan2(y2 - y1, x2 - x1), color, s);
    const dotOut = (x, y, r = 10, c = INK) => F.circle(x, y, r, { fill: '#fff', stroke: c, width: 1.8 }) + F.dot(x, y, { r: r * 0.28, fill: c });
    const crossIn = (x, y, r = 10, c = INK) => { const k = r * 0.62; return F.circle(x, y, r, { fill: '#fff', stroke: c, width: 1.8 }) + F.line(x - k, y - k, x + k, y + k, { stroke: c, width: 1.8 }) + F.line(x - k, y + k, x + k, y - k, { stroke: c, width: 1.8 }); };
    const endOn = (d, x, y, r = 10, c = INK) => (d === 'out' ? dotOut(x, y, r, c) : crossIn(x, y, r, c));
    /** A bar magnet, horizontal; `left` is the pole on the left. */
    function magnet(x, y, w, h, left = 'N', sz = 14) {
        const right = left === 'N' ? 'S' : 'N', col = p => (p === 'N' ? NCOL : SCOL);
        return F.rect(x, y, w / 2, h, { fill: col(left) }) + F.rect(x + w / 2, y, w / 2, h, { fill: col(right) }) +
            T(x + w / 4, y + h / 2 + sz / 3, left, { size: sz, bold: true }) + T(x + 3 * w / 4, y + h / 2 + sz / 3, right, { size: sz, bold: true });
    }
    /** A single pole block (for the gap between two poles). */
    const pole = (x, y, w, h, p) => F.rect(x, y, w, h, { fill: p === 'N' ? NCOL : SCOL }) + T(x + w / 2, y + h / 2 + 5, p, { size: 15, bold: true });

    /** Bar magnet with field lines. opt: { left, arrows, points: [{x, y, label}] }. Magnet at (95–185, 72–98). */
    function barField(opt = {}) {
        const left = opt.left || 'N', x0 = 95, x1 = 185, y0 = 72, y1 = 98, cy = 85, cx = 140;
        let body = '';
        const toRight = left === 'N';          // outside the magnet, lines run N → S
        for (let k = 1; k <= 3; k++) {
            body += F.path(`M${x0 + 8} ${y0} C${x0 - 30 * k} ${y0 - 28 * k} ${x1 + 30 * k} ${y0 - 28 * k} ${x1 - 8} ${y0}`, { stroke: GREY, width: 1.2 });
            body += F.path(`M${x0 + 8} ${y1} C${x0 - 30 * k} ${y1 + 28 * k} ${x1 + 30 * k} ${y1 + 28 * k} ${x1 - 8} ${y1}`, { stroke: GREY, width: 1.2 });
            if (opt.arrows) {
                body += head(cx + (toRight ? 4 : -4), y0 - 21 * k, toRight ? 0 : Math.PI, GREY, 4.5);
                body += head(cx + (toRight ? 4 : -4), y1 + 21 * k, toRight ? 0 : Math.PI, GREY, 4.5);
            }
        }
        body += F.line(8, cy, x0, cy, { stroke: GREY, width: 1.2 }) + F.line(x1, cy, 272, cy, { stroke: GREY, width: 1.2 });
        if (opt.arrows) {   // on the axis the field points away from N and toward S: the same way on both sides
            const a = toRight ? Math.PI : 0;
            body += head(toRight ? 36 : 52, cy, a, GREY, 4.5) + head(toRight ? 236 : 252, cy, a, GREY, 4.5);
        }
        body += magnet(x0, y0, x1 - x0, y1 - y0, left);
        (opt.points || []).forEach(p => { body += F.dot(p.x, p.y, { r: 3.5, fill: ACCENT }) + T(p.x + (p.dx || 0), p.y + (p.dy || -8), p.label, { bold: true, fill: ACCENT }); });
        return F.svg(280, 170, body, { label: 'field lines of a bar magnet' });
    }

    /** Two bar magnets end to end (or a magnet and another object). */
    function pairFig(l1, l2, other) {
        let body = magnet(10, 30, 110, 30, l1);
        if (other) body += F.rect(160, 33, 110, 24, { fill: other.fill }) + T(215, 49, other.label, { size: 10 });
        else body += magnet(160, 30, 110, 30, l2);
        body += F.line(125, 45, 155, 45, { stroke: GREY, dash: '3 3', width: 1 });
        return F.svg(280, 90, body, { label: 'two magnets' });
    }

    /**
     * A wire carrying current I in a magnetic field B. o: { B, I, F, ask } — ask 'F' (force unknown, current shown)
     * or 'I' (current direction unknown, force shown). The B in the page plane is drawn with two pole blocks.
     */
    function forceFig(o) {
        const W = 240, H = 176, cx = 120, cy = 82;
        let body = '';
        const B = o.B, I = o.I, Fd = o.F, askI = o.ask === 'I';
        if (inPlane(B)) {
            const horiz = B === 'right' || B === 'left';
            const nFirst = B === 'right' || B === 'down';   // N on the left (B right) or on top (B down)
            if (horiz) {
                body += pole(8, 30, 40, 104, nFirst ? 'N' : 'S') + pole(192, 30, 40, 104, nFirst ? 'S' : 'N');
                for (const y of [44, 63, 101, 120]) body += F.line(50, y, 190, y, { stroke: GREY, width: 1, dash: '4 4' });
            } else {
                body += pole(50, 6, 140, 28, nFirst ? 'N' : 'S') + pole(50, 130, 140, 28, nFirst ? 'S' : 'N');
                for (const x of [66, 88, 152, 174]) body += F.line(x, 36, x, 128, { stroke: GREY, width: 1, dash: '4 4' });
            }
        } else {
            for (let x = 24; x <= 216; x += 32) for (let y = 18; y <= 146; y += 32) {
                if (Math.abs(x - cx) < 14 || Math.abs(y - cy) < 14) continue;
                body += B === 'in' ? F.line(x - 4, y - 4, x + 4, y + 4, { stroke: GREY, width: 1.4 }) + F.line(x - 4, y + 4, x + 4, y - 4, { stroke: GREY, width: 1.4 })
                    : F.dot(x, y, { r: 2.6, fill: GREY });
            }
            body += T(cx, 170, `magnetic field B ${B === 'in' ? 'into the page (×)' : 'out of the page (•)'}`, { size: 11 });
        }
        // the wire
        const wireDir = askI ? null : I;
        const axis = inPlane(I) ? (I === 'right' || I === 'left' ? 'h' : 'v') : 'end';
        if (axis === 'end') {
            if (askI) body += F.circle(cx, cy, 11, { fill: '#fff', stroke: ACCENT, width: 2 }) + T(cx, cy + 4, '?', { bold: true, fill: ACCENT });
            else body += endOn(I, cx, cy, 11, ACCENT);
            body += T(cx + 13, cy - 13, askI ? 'wire' : 'I', { anchor: 'start', bold: !askI, fill: ACCENT });
        } else if (axis === 'h') {
            body += F.line(28, cy, 212, cy, { stroke: ACCENT, width: 3 });
            if (wireDir) body += head(wireDir === 'right' ? 176 : 64, cy, wireDir === 'right' ? 0 : Math.PI, ACCENT, 7);
            body += T(wireDir === 'left' ? 64 : 176, cy - 12, askI ? 'wire' : 'I', { bold: !askI, fill: ACCENT });
        } else {
            body += F.line(cx, 16, cx, 148, { stroke: ACCENT, width: 3 });
            if (wireDir) body += head(cx, wireDir === 'up' ? 40 : 124, wireDir === 'up' ? -Math.PI / 2 : Math.PI / 2, ACCENT, 7);
            body += T(cx + 10, wireDir === 'down' ? 124 : 44, askI ? 'wire' : 'I', { anchor: 'start', bold: !askI, fill: ACCENT });
        }
        if (askI) {   // show the force
            if (inPlane(Fd)) {
                const v = V[Fd], L = 42, sx = cx + v[0] * 14, sy = cy - v[1] * 14;
                body += arrow(sx, sy, sx + v[0] * L, sy - v[1] * L, { color: INK, width: 2.2 });
                const ex = sx + v[0] * L, ey = sy - v[1] * L;
                body += T(ex + (v[0] === 0 ? 12 : v[0] * 10), ey + 4 + (v[1] === 0 ? -10 : -v[1] * 6), 'F', { bold: true });
            } else {
                const fx = cx + 32, fy = cy - 30;
                body += endOn(Fd, fx, fy, 8, INK) + T(fx + 12, fy + 5, 'F', { anchor: 'start', bold: true });
            }
        }
        return F.svg(W, H, body, { label: 'wire in a magnetic field' });
    }

    /** A straight wire and the field around it. o: { I: 'out'|'in'|'up'|..., circles, arrows, point: {pos, label} } */
    function wireFig(o) {
        const W = 200, H = 160, cx = 100, cy = 80;
        let body = '';
        if (!inPlane(o.I)) {
            if (o.circles) for (const r of [30, 52]) {
                body += F.circle(cx, cy, r, { stroke: GREY, width: 1.2 });
                if (o.arrows) {   // out of page → anticlockwise
                    const acw = o.I === 'out';
                    body += head(cx + 4 * (acw ? -1 : 1), cy - r, acw ? Math.PI : 0, GREY, 4.5) + head(cx - 4 * (acw ? -1 : 1), cy + r, acw ? 0 : Math.PI, GREY, 4.5);
                }
            }
            body += endOn(o.I, cx, cy, 11, ACCENT) + T(cx + 14, cy - 12, 'I', { anchor: 'start', bold: true, fill: ACCENT });
            if (o.point) {
                const d = 52, v = V[o.point.pos], px = cx + v[0] * d, py = cy - v[1] * d;
                body += F.dot(px, py, { r: 3.5 }) + T(px + (v[0] ? 0 : 12), py + (v[1] ? (v[1] > 0 ? -7 : 16) : -8), o.point.label, { bold: true, anchor: v[0] ? 'middle' : 'start' });
            }
        } else {
            const horiz = o.I === 'right' || o.I === 'left';
            if (horiz) {
                body += F.line(14, cy, 186, cy, { stroke: ACCENT, width: 3 }) + head(o.I === 'right' ? 150 : 50, cy, o.I === 'right' ? 0 : Math.PI, ACCENT, 7);
                body += T(o.I === 'right' ? 150 : 50, cy + 22, 'I', { bold: true, fill: ACCENT });
            } else {
                body += F.line(cx, 10, cx, 150, { stroke: ACCENT, width: 3 }) + head(cx, o.I === 'up' ? 40 : 120, o.I === 'up' ? -Math.PI / 2 : Math.PI / 2, ACCENT, 7);
                body += T(cx - 12, o.I === 'up' ? 44 : 124, 'I', { bold: true, fill: ACCENT, anchor: 'end' });
            }
            if (o.point) {
                const d = 44, v = V[o.point.pos], px = cx + v[0] * d, py = cy - v[1] * d;
                body += F.dot(px, py, { r: 3.5 }) + T(px + 10, py - 6, o.point.label, { bold: true, anchor: 'start' });
            }
        }
        return F.svg(W, H, body, { label: 'magnetic field of a straight wire' });
    }

    /** A solenoid drawn side-on. dirFront: 'up' or 'down' = the current direction in the front (solid) part of each turn. */
    function solenoidFig(o) {
        const n = o.turns || 5, s = 30, x0 = 140 - n * s / 2, cy = 70, r = 30;
        let body = '';
        if (o.core) body += F.rect(x0 - 14, cy - 12, n * s + 28, 24, { fill: IRON, stroke: GREY, width: 1 }) + T(140, cy + r + 22, 'iron core', { size: 10, fill: INK });
        for (let i = 0; i < n; i++) {
            const xa = x0 + i * s;
            body += F.line(xa + s / 2, cy - r, xa + s, cy + r, { stroke: GREY, width: 1.4, dash: '3 3' });       // back half
        }
        for (let i = 0; i < n; i++) {
            const xa = x0 + i * s;
            body += F.line(xa, cy + r, xa + s / 2, cy - r, { stroke: INK, width: 2.2 });                        // front half
            if (o.arrows !== false) {
                const up = o.front === 'up', ax = xa + s / 4, ay = cy;
                const ang = Math.atan2(-2 * r, s / 2) + (up ? 0 : Math.PI);
                body += head(ax + 5 * Math.cos(ang), ay + 5 * Math.sin(ang), ang, ACCENT, 5);
            }
        }
        body += F.line(x0, cy + r, x0 - 16, cy + r + 18) + F.line(x0 + n * s, cy + r, x0 + n * s + 16, cy + r + 18);
        body += T(x0 - 32, cy + 5, o.labels ? o.labels[0] : 'A', { bold: true, size: 15 }) + T(x0 + n * s + 32, cy + 5, o.labels ? o.labels[1] : 'B', { bold: true, size: 15 });
        return F.svg(280, o.core ? 128 : 124, body, { label: 'solenoid' });
    }
    /** A solenoid seen end-on: a circle with the current going clockwise or anticlockwise. */
    function coilEndFig(cw, label) {
        const cx = 70, cy = 66, r = 42;
        let body = F.circle(cx, cy, r, { stroke: INK, width: 2.4 }) + F.circle(cx, cy, r - 7, { stroke: GREY, width: 1, dash: '3 3' });
        for (const a of [90, 210, 330]) {
            const [x, y] = F.polar(cx, cy, r, a), t = (a + (cw ? -90 : 90)) * Math.PI / 180;
            body += head(x + 5 * Math.cos(t), y - 5 * Math.sin(t), -t, ACCENT, 6);
        }
        body += T(cx, cy + 5, label, { size: 12, bold: true });
        body += T(cx + r + 8, cy - 20, 'I', { anchor: 'start', bold: true, fill: ACCENT });
        return F.svg(150, 130, body, { label: 'coil seen end-on' });
    }

    /** End view of a motor coil between two poles: left side carries current `lc`, right side the opposite. */
    function motorFig(lc, showF, left = 'N') {
        const cx = 140, cy = 80;
        let body = pole(8, 22, 44, 116, left) + pole(228, 22, 44, 116, left === 'N' ? 'S' : 'N');
        body += F.line(92, cy, 188, cy, { stroke: GREY, width: 1.2, dash: '4 3' }) + F.circle(cx, cy, 48, { stroke: GREY, width: 1, dash: '2 4' });
        body += endOn(lc, 92, cy, 11, ACCENT) + endOn(opp[lc], 188, cy, 11, ACCENT);
        const B = left === 'N' ? 'right' : 'left';
        const f1 = dirOf(cross(V[lc], V[B])), f2 = opp[f1];
        const ly = f => (showF && f === 'down' ? cy - 18 : cy + 28);
        body += T(92, ly(f1), 'side 1', { size: 11 }) + T(188, ly(f2), 'side 2', { size: 11 });
        if (showF) {
            body += arrow(92, cy + (f1 === 'up' ? -14 : 14), 92, cy + (f1 === 'up' ? -50 : 50), { width: 2.2 }) + arrow(188, cy + (f2 === 'up' ? -14 : 14), 188, cy + (f2 === 'up' ? -50 : 50), { width: 2.2 });
            body += T(102, cy + (f1 === 'up' ? -40 : 48), 'F', { anchor: 'start', bold: true }) + T(178, cy + (f2 === 'up' ? -40 : 48), 'F', { anchor: 'end', bold: true });
        }
        return F.svg(280, 160, body, { label: 'motor coil between magnet poles' });
    }
    /** Split-ring commutator and brushes. */
    function commutatorFig() {
        const cx = 120, cy = 60, r = 26;
        let body = F.path(`M${cx - 4} ${cy - r} A${r} ${r} 0 0 0 ${cx - 4} ${cy + r}`, { stroke: INK, width: 6 }) + F.path(`M${cx + 4} ${cy - r} A${r} ${r} 0 0 1 ${cx + 4} ${cy + r}`, { stroke: '#7c93e8', width: 6 });
        body += F.rect(cx - r - 26, cy - 7, 20, 14, { fill: IRON }) + F.rect(cx + r + 6, cy - 7, 20, 14, { fill: IRON });
        body += F.line(cx - r - 26, cy, cx - r - 50, cy) + F.line(cx + r + 26, cy, cx + r + 50, cy);
        body += T(cx - r - 56, cy + 4, '+', { anchor: 'end', size: 16, bold: true }) + T(cx + r + 56, cy + 4, '−', { anchor: 'start', size: 16, bold: true });
        body += T(cx - r - 16, cy + 26, 'brush', { size: 10 }) + T(cx + r + 16, cy + 26, 'brush', { size: 10 });
        body += T(cx, cy + r + 24, 'split ring (gaps at top and bottom)', { size: 10 });
        body += F.line(cx - 6, cy - r - 14, cx - 6, cy - r + 2, { stroke: INK }) + F.line(cx + 6, cy - r - 14, cx + 6, cy - r + 2, { stroke: '#7c93e8' }) + T(cx, cy - r - 18, 'to coil', { size: 10 });
        return F.svg(240, 124, body, { label: 'split-ring commutator' });
    }

    /** Earth as a magnet: geographic north at the top has a magnetic SOUTH pole. */
    function earthFig() {
        const cx = 90, cy = 80, r = 56;
        let body = F.circle(cx, cy, r, { fill: '#dff1e1', stroke: INK });
        for (const k of [1, 2]) {
            body += F.path(`M${cx - 4} ${cy - 28} C${cx - 52 * k} ${cy - 62 * k} ${cx - 52 * k} ${cy + 62 * k} ${cx - 4} ${cy + 28}`, { stroke: GREY, width: 1.1 });
            body += F.path(`M${cx + 4} ${cy - 28} C${cx + 52 * k} ${cy - 62 * k} ${cx + 52 * k} ${cy + 62 * k} ${cx + 4} ${cy + 28}`, { stroke: GREY, width: 1.1 });
        }
        body += `<g transform="rotate(-11 ${cx} ${cy})">` + F.rect(cx - 9, cy - 30, 18, 30, { fill: SCOL }) + F.rect(cx - 9, cy, 18, 30, { fill: NCOL }) +
            T(cx, cy - 11, 'S', { bold: true }) + T(cx, cy + 20, 'N', { bold: true }) + '</g>';
        body += T(cx, cy - r - 8, 'geographic North Pole', { size: 11 }) + T(cx, cy + r + 16, 'geographic South Pole', { size: 11 });
        return F.svg(180, 160, body, { label: 'Earth as a magnet' });
    }
    /** Right-hand rule axes: fingers → B, thumb → I, palm → F (into the page here). */
    function rhrFig() {
        const ox = 70, oy = 90;
        let body = arrow(ox, oy, ox + 90, oy, { width: 2.4, color: '#2b6cb0' }) + T(ox + 96, oy + 4, 'B (fingers)', { anchor: 'start', fill: '#2b6cb0' });
        body += arrow(ox, oy, ox, oy - 70, { width: 2.4, color: ACCENT }) + T(ox, oy - 78, 'I (thumb)', { fill: ACCENT });
        body += crossIn(ox, oy, 9) + T(ox - 14, oy + 26, 'F into the page (palm pushes)', { anchor: 'start', size: 11 });
        return F.svg(250, 126, body, { label: 'right-hand rule' });
    }
    /** A relay: a small switch circuit energizes a coil that pulls a contact closed in a big circuit. */
    function relayFig() {
        let body = '';
        // switch circuit: cell on the left, coil around an iron core
        body += F.rect(52, 50, 14, 56, { fill: IRON, stroke: GREY, width: 1 });
        for (let y = 54; y <= 100; y += 7) body += F.path(`M48 ${y} Q59 ${y + 5} 70 ${y}`, { stroke: ACCENT, width: 1.6 });
        body += F.poly([[48, 54], [20, 54], [20, 58]], { open: true }) + F.poly([[20, 98], [20, 102], [48, 102]], { open: true }) + EL.part('cell', 20, 78, 90);
        body += T(40, 124, 'small current', { size: 10 });
        // iron armature on a pivot, pulled down onto the core
        body += F.line(44, 40, 140, 40, { stroke: INK, width: 4 }) + F.circle(44, 40, 3.5, { fill: '#fff' }) + T(92, 32, 'iron armature', { size: 10 });
        body += T(76, 82, 'coil', { size: 10, anchor: 'start' });
        // contacts and the high-current circuit
        body += F.dot(140, 44) + F.dot(140, 54);
        body += F.poly([[140, 40], [140, 20], [250, 20], [250, 132], [140, 132], [140, 54]], { open: true });
        body += F.rect(170, 10, 50, 20, { fill: '#fff', stroke: 'none' }) + EL.part('bulb', 195, 20, 0);
        body += F.rect(240, 56, 20, 40, { fill: '#fff', stroke: 'none' }) + EL.part('ac', 250, 76, 90);
        body += T(195, 124, 'big current', { size: 10 });
        return F.svg(270, 140, body, { label: 'relay' });
    }

    // ── Shared data ──────────────────────────────────────────────────────
    const MAGNETIC = ['an iron nail', 'a steel paper clip', 'a nickel strip', 'a cobalt disk', 'a steel spoon', 'an iron filing', 'a steel can'];
    const NONMAG = ['a copper wire', 'an aluminum can', 'a brass key', 'a gold ring', 'a silver spoon', 'a plastic ruler', 'a wooden pencil', 'a glass marble', 'a rubber band', 'a lead fishing weight', 'a zinc washer', 'a paper cup'];
    const TURN_WORDS = ['turns', 'loops'];

    const LESSON = {
        id: 10,

        tutorial: [
            {
                h: 'Magnets, poles and magnetic materials',
                html: R`
                <p>Every magnet has two ends where its pull is strongest: a <strong>north pole (N)</strong> and a
                   <strong>south pole (S)</strong>. Hang a bar magnet from a thread and it swings round until its N pole points
                   roughly north — that is where the names come from.</p>
                ${F.row(F.cap(pairFig('N', 'N'), 'S facing N: attract'), F.cap(pairFig('N', 'S'), 'S facing S: repel'))}
                <div class="ca-key"><strong>Key idea.</strong> <strong>Like poles repel</strong> (N–N, S–S);
                   <strong>unlike poles attract</strong> (N–S). The forces get weaker quickly as the magnets move apart.</div>
                <p>You can never get a lone N or a lone S pole. Snap a bar magnet in half and you get two smaller magnets, each
                   with its own N and S.</p>
                <div class="ca-tip"><strong>Where poles are.</strong> On a bar magnet the poles are at the ends. Iron filings
                   cluster there; hardly any stick to the middle.</div>
                <h4>Magnetic materials</h4>
                <p>Only a few materials are attracted by a magnet. They are called <strong>magnetic materials</strong>
                   (or ferromagnetic):</p>
                <table>
                    <tr><th>Magnetic</th><th>Not magnetic</th></tr>
                    <tr><td>iron, steel (mostly iron), nickel, cobalt, and alloys made from them</td>
                        <td>copper, aluminum, brass, gold, silver, lead, zinc; plastic, wood, glass, rubber, paper</td></tr>
                </table>
                <p>A magnet attracts a nail because it <strong>induces</strong> magnetism in it: the nail briefly becomes a
                   magnet itself, with its nearest end the opposite pole. That is why a chain of paper clips can hang from a
                   magnet — each clip magnetizes the next.</p>
                <ul>
                    <li><strong>Soft iron</strong> magnetizes easily and loses its magnetism as soon as the magnet is taken away.
                        Perfect for electromagnet cores.</li>
                    <li><strong>Steel</strong> is harder to magnetize but keeps its magnetism: it makes <strong>permanent
                        magnets</strong>.</li>
                </ul>
                <div class="ca-warn"><strong>Attraction is not proof of a magnet.</strong> A magnet attracts plain iron
                   too, from either end. Only <strong>repulsion</strong> proves that an object is a magnet: you need like
                   poles for a push. Also: not all metals are magnetic — an aluminum can or a copper coin is ignored by a magnet.</div>`,
            },
            {
                h: 'Magnetic fields and field lines',
                html: R`
                <p>A magnet affects the space around it: we say it has a <strong>magnetic field</strong>. We draw the field
                   with <strong>field lines</strong>, which show the way a small compass needle's N end would point.</p>
                ${F.row(F.cap(barField({ arrows: true }), 'field of a bar magnet'))}
                <div class="ca-formula"><strong>Rules for field lines</strong>
                <ul>
                    <li>Outside a magnet they go <strong>from N to S</strong> (arrows point away from N, toward S).</li>
                    <li>They <strong>never cross</strong> (the field has only one direction at each point).</li>
                    <li>Where lines are <strong>close together</strong>, the field is <strong>strong</strong>; where they spread
                        out, it is weak. So the field is strongest near the poles.</li>
                </ul></div>
                <p>Between a flat N pole and a flat S pole facing each other, the lines are straight, parallel and equally
                   spaced: a <strong>uniform field</strong>, the same strength and direction everywhere in the gap. Motors use
                   this arrangement.</p>
                <p>Field strength is measured in <strong>tesla (T)</strong>. A fridge magnet is about 0.005 T (5 mT), a strong
                   lab magnet 0.1–1 T, an MRI scanner 1.5–3 T, and Earth's field only about 50 µT (0.00005 T).</p>
                <div class="ca-tip">You can map a field with iron filings sprinkled on paper over a magnet, or by moving a
                   small plotting compass and marking where its needle points, dot by dot.</div>`,
            },
            {
                h: "Earth's magnetic field and the compass",
                html: R`
                <p>Earth behaves like a giant bar magnet (the field comes from currents of molten iron in its outer core).
                   A <strong>compass</strong> is a tiny magnet on a pivot that lines up with Earth's field.</p>
                ${F.row(earthFig())}
                <p>The N end of a compass points toward Earth's <em>geographic</em> North Pole. But N is attracted to S — so
                   the magnetic pole up in the Arctic is really a magnetic <strong>south</strong> pole!</p>
                <div class="ca-key"><strong>Key idea.</strong> A compass needle's N end always points along the field
                   line, toward the S pole of whatever magnet is nearby. Near a bar magnet, the bar magnet wins over Earth's weak field.</div>
                <p>Earth's field also shields us from charged particles from the Sun. Near the poles some get through and make
                   the air glow: the <strong>aurora</strong> (northern and southern lights).</p>`,
            },
            {
                h: 'Electricity makes magnetism: the field around a wire',
                html: R`
                <p>In 1820 Hans Christian Oersted noticed that a compass needle twitched whenever he switched on a current
                   nearby. <strong>Every electric current makes a magnetic field.</strong></p>
                <p>Around a long straight wire the field lines are <strong>circles</strong> centered on the wire. To draw a
                   wire pointing straight at you or away from you we use: \(\odot\) = current <strong>out of the page</strong>
                   (the point of an arrow coming at you) and \(\otimes\) = current <strong>into the page</strong> (the
                   feathers of an arrow flying away).</p>
                ${F.row(F.cap(wireFig({ I: 'out', circles: true, arrows: true }), 'current out: counterclockwise'), F.cap(wireFig({ I: 'in', circles: true, arrows: true }), 'current in: clockwise'))}
                <div class="ca-key"><strong>Right-hand grip rule.</strong> Grip the wire with your right hand, thumb pointing
                   along the (conventional) current. Your fingers curl the way the field lines go.</div>
                <p>The field is stronger for a bigger current and weaker farther from the wire. For a long straight wire:</p>
                <div class="ca-formula">\[ B=\frac{\mu_0 I}{2\pi r},\qquad \mu_0=4\pi\times10^{-7}\ \text{T·m/A} \]
                   So \(\frac{\mu_0}{2\pi}=2\times10^{-7}\) and \(B=2\times10^{-7}\,\frac{I}{r}\) tesla.</div>
                <p>Example: 10 A at 5 cm gives \(B=2\times10^{-7}\times\frac{10}{0.05}=4\times10^{-5}\ \text{T}=40\ \mu\text{T}\) —
                   about as strong as Earth's field, enough to swing a compass.</p>
                <div class="ca-tip"><strong>Working in µT.</strong> Since 1 µT = 10⁻⁶ T, \(B\) in µT \(=0.2\times\frac{I}{r}\)
                   with \(I\) in amperes and \(r\) in meters. Twice as far away means half the field.</div>`,
            },
            {
                h: 'Solenoids and electromagnets',
                html: R`
                <p>Wind the wire into a long coil — a <strong>solenoid</strong> — and the fields of all the turns add up. Inside
                   the coil the field is strong and nearly uniform; outside, it looks just like the field of a bar magnet.</p>
                ${F.row(F.cap(solenoidFig({ front: 'up', turns: 6, labels: ['N', 'S'] }), 'current up the front of each turn: the left end is N'))}
                <p><strong>Which end is N?</strong> Grip the coil with your right hand with your fingers curling the way the
                   current flows around the turns; your thumb points to the <strong>N</strong> end. Or look at an end: if the
                   current goes <strong>counterclockwise</strong> it is a <strong>N</strong> pole, clockwise a S pole (draw an
                   N and an S with arrows on their tips: the N's strokes run counterclockwise).</p>
                ${F.row(F.cap(coilEndFig(false, 'N'), 'counterclockwise: N'), F.cap(coilEndFig(true, 'S'), 'clockwise: S'))}
                <p>Put a <strong>soft iron core</strong> inside and you have an <strong>electromagnet</strong>: the iron becomes
                   magnetized and multiplies the field hundreds of times.</p>
                <table>
                    <tr><th>To make an electromagnet stronger</th><th>Does not make it stronger</th></tr>
                    <tr><td>more current<br>more turns of wire (on the same length)<br>a soft iron core</td>
                        <td>reversing the current (that only swaps N and S)<br>a copper, aluminum or wooden core<br>using thicker insulation</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> An electromagnet's big advantage: it can be <strong>switched
                   off</strong>, and its strength and poles can be controlled by the current.</div>`,
            },
            {
                h: 'Electromagnets at work',
                html: R`
                <ul>
                    <li><strong>Scrapyard crane</strong>: switch on to lift a car, switch off to drop it.</li>
                    <li><strong>Relay</strong>: a small, safe current in one circuit magnetizes a coil, which pulls an iron
                        armature and closes a switch in a second circuit carrying a big current (a car's starter motor,
                        a furnace, a heater).</li>
                    <li><strong>Electric door lock and doorbell</strong>: the electromagnet pulls a bolt or a hammer. In a bell the
                        moving hammer breaks the circuit, springs back and remakes it, many times a second.</li>
                    <li><strong>Loudspeaker</strong>: a changing current in a coil makes it push and pull against a permanent
                        magnet, moving the cone to make sound.</li>
                    <li><strong>MRI scanners</strong> and <strong>maglev trains</strong> use huge electromagnets, often with
                        superconducting coils.</li>
                </ul>
                ${F.row(F.cap(relayFig(), 'a relay: the small circuit switches the big one'))}
                <div class="ca-tip">Why a relay? The switch you touch carries only a tiny current at low voltage, which is safer,
                   and thin wires can run to it. The heavy current stays in short, thick wires.</div>`,
            },
            {
                h: 'The motor effect: F = BIL',
                html: R`
                <p>A current makes a magnetic field — so a current-carrying wire placed in <em>another</em> magnetic field
                   feels a <strong>force</strong>. This is the <strong>motor effect</strong>. The force is biggest when the wire
                   is at 90° to the field:</p>
                <div class="ca-formula">\[ F = B\,I\,L \]
                   \(F\) force (N), \(B\) field strength (T), \(I\) current (A), \(L\) length of wire inside the field (m).</div>
                <p>Example: 0.2 T, 3 A, 0.5 m of wire: \(F=0.2\times3\times0.5=0.3\ \text{N}\).</p>
                <p><strong>Direction.</strong> The force is at right angles to <em>both</em> the current and the field. We use
                   the <strong>right-hand rule</strong> (it is the cross product \(\vec F=I\vec L\times\vec B\)):</p>
                ${F.row(rhrFig())}
                <div class="ca-key"><strong>Right-hand rule.</strong> Flat right hand: <strong>fingers</strong> point along
                   the field <strong>B</strong> (N → S), <strong>thumb</strong> along the current <strong>I</strong>; the force
                   comes out of your <strong>palm</strong> (the way you would push).</div>
                ${F.row(F.cap(forceFig({ B: 'right', I: 'up', ask: 'F' }), 'B right, I up: F into the page'))}
                <div class="ca-warn"><strong>No force when the wire is parallel to the field.</strong> At an angle
                   \(\theta\) between wire and field, \(F=BIL\sin\theta\): full force at 90°, half at 30°, zero at 0°.
                   Reverse <em>either</em> the current or the field and the force reverses; reverse both and it does not.</div>
                <div class="ca-tip">Some textbooks use <em>Fleming's left-hand rule</em> instead. It gives the same answer; in
                   this course we always use the right hand as above. Using your left hand by mistake gives exactly the opposite force.</div>`,
            },
            {
                h: 'How a DC motor works',
                html: R`
                <p>Put a rectangular coil between the poles of a magnet. Its two sides carry current in opposite directions,
                   so they are pushed in <strong>opposite directions</strong> — one up, one down — and the coil turns.</p>
                ${F.row(F.cap(motorFig('in', true), 'end view: opposite forces make a turning effect'), F.cap(commutatorFig(), 'the commutator'))}
                <p>After half a turn the sides have swapped places. If the current stayed the same, the forces would now push the
                   coil back. The <strong>split-ring commutator</strong> fixes this: it reverses the current in the coil every
                   half turn, so the coil keeps spinning the same way. Carbon <strong>brushes</strong> press on the ring and
                   carry current in while it rotates.</p>
                <table>
                    <tr><th>To make the motor…</th><th>do this</th></tr>
                    <tr><td>spin faster / stronger</td><td>more current, stronger magnets, more turns on the coil, an iron core (armature)</td></tr>
                    <tr><td>spin the other way</td><td>reverse the current <em>or</em> swap the magnet's poles (not both!)</td></tr>
                </table>
                <p>For a coil of \(N\) turns, each side feels \(F=NBIL\). Real motors (fans, drills, electric cars) use many
                   coils at different angles so the turning is smooth.</p>`,
            },
        ],

        summary: [
            { topic: 'Magnets', points: ['Like poles repel, unlike attract. Only repulsion proves a magnet.', 'Magnetic materials: iron, steel, nickel, cobalt. Soft iron: temporary; steel: permanent.'] },
            { topic: 'Field lines', points: ['Outside a magnet: N → S. Never cross. Close together = strong.', "Earth's geographic north has a magnetic S pole, so compass N points north."] },
            { topic: 'Current → field', points: ['Circles around a wire; right-hand grip rule (thumb = current).', R`\(B=\frac{\mu_0 I}{2\pi r}\), \(B(\mu\text{T})=0.2\,I/r\).`, 'Solenoid: counterclockwise end is N. Stronger: more I, more turns, iron core.'] },
            { topic: 'Motor effect', points: [R`\(F=BIL\) (at 90°), \(F=BIL\sin\theta\) in general.`, 'Right hand: fingers B, thumb I, palm F.', 'Commutator reverses the coil current every half turn.'] },
        ],

        examples: [
            {
                title: 'Attract, repel or nothing?',
                q: R`Two bar magnets lie end to end as shown. Then the right-hand magnet is replaced by an aluminum bar. What happens in each case?`,
                fig: pairFig('S', 'N'),
                steps: [
                    R`The facing poles are N (on the left magnet's right end) and N (on the right magnet's left end).`,
                    R`Like poles repel, so the magnets push apart.`,
                    R`Aluminum is not a magnetic material: no force at all.`,
                ],
                answer: 'repel; then no force',
            },
            {
                title: 'Field around a wire',
                q: R`A long wire carries current into the page. Which way does the magnetic field point at P, directly to the right of the wire?`,
                fig: wireFig({ I: 'in', circles: true, point: { pos: 'right', label: 'P' } }),
                steps: [
                    R`Right-hand grip: thumb into the page; seen from the front, your fingers curl <strong>clockwise</strong>.`,
                    R`On a clockwise circle, at the point on the right the line is heading downward.`,
                    R`(Check with \(\vec B\propto \vec I\times\hat r\): into \(\times\) right \(=(0,0,-1)\times(1,0,0)=(0,-1,0)\), down.)`,
                ],
                answer: 'down the page',
            },
            {
                title: 'Poles of a solenoid',
                q: R`Current flows up the front of each turn of this coil, as the arrows show. Which end, A or B, is the north pole?`,
                fig: solenoidFig({ front: 'up', turns: 5 }),
                steps: [
                    R`Imagine standing at end A and looking along the coil: the front of each turn is on your right, and the current goes up there.`,
                    R`Up on the right side of a circle means <strong>counterclockwise</strong>.`,
                    R`Counterclockwise current seen from an end makes that end a N pole. So A is N (and B is S).`,
                ],
                answer: 'A',
            },
            {
                title: 'Calculating F = BIL',
                q: R`A 12 cm length of wire carrying 2.5 A lies at right angles to a uniform field of 0.40 T. Find the force on it.`,
                steps: [
                    R`Convert: \(L=12\ \text{cm}=0.12\ \text{m}\).`,
                    R`\(F=BIL=0.40\times2.5\times0.12\).`,
                    R`\(F=0.12\ \text{N}\).`,
                ],
                answer: '0.12 N',
            },
            {
                title: 'Direction of the force',
                q: R`A wire carries current to the right between the poles shown (N at the top). Which way is the force on the wire?`,
                fig: forceFig({ B: 'down', I: 'right', ask: 'F' }),
                steps: [
                    R`The field runs from N to S: down the page.`,
                    R`Right hand: fingers down the page (B), thumb to the right (I). The palm faces away from you.`,
                    R`Check with the cross product: \(\vec I\times\vec B=\hat x\times(-\hat y)=-\hat z\), which points into the page (⊗).`,
                ],
                answer: 'into the page',
            },
            {
                title: 'Field of a long wire',
                q: R`A power cable carries 150 A. How strong is its magnetic field 2.0 m away, in µT? Compare it with Earth's field (about 50 µT). Use \(\mu_0=4\pi\times10^{-7}\ \text{T·m/A}\).`,
                steps: [
                    R`\(B=\frac{\mu_0 I}{2\pi r}=\frac{4\pi\times10^{-7}\times150}{2\pi\times2.0}=2\times10^{-7}\times\frac{150}{2.0}\).`,
                    R`\(B=2\times10^{-7}\times75=1.5\times10^{-5}\ \text{T}=15\ \mu\text{T}\).`,
                    R`That is less than a third of Earth's field.`,
                ],
                answer: '15 µT',
            },
        ],

        practice: [
            // ── Level 1 ───────────────────────────────────────────────
            {
                id: 'poles-force', name: 'Attract, repel or nothing?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const choices = ['They attract', 'They repel', 'There is no force'];
                    if (kind <= 1) {
                        const l1 = rng.pick(['N', 'S']), l2 = rng.pick(['N', 'S']);
                        const face1 = l1 === 'N' ? 'S' : 'N', face2 = l2;     // right end of magnet 1, left end of magnet 2
                        const right = face1 === face2 ? 'They repel' : 'They attract';
                        const setting = rng.pick(['on a table', 'on a smooth floor', 'on toy carts', 'floating on corks in water', 'on a sheet of paper']);
                        const q = R`Two bar magnets lie end to end ${setting}, as shown. What happens when they are released?`;
                        return mk(q, CA.mc(rng, right, choices.concat(['They attract, then repel'])), R`The facing poles are ${face1} and ${face2}. ${face1 === face2 ? 'Like poles repel.' : 'Unlike poles attract.'}`, { kind: 'pair', face1, face2, right }, pairFig(l1, l2));
                    }
                    if (kind === 2) {
                        const mag = rng.bool(0.5), obj = rng.pick(mag ? MAGNETIC : NONMAG), l1 = rng.pick(['N', 'S']);
                        const name = obj.replace(/^an? /, '');
                        const right = mag ? 'They attract' : 'There is no force';
                        const q = R`The ${l1 === 'N' ? 'S' : 'N'} pole of a bar magnet is brought near ${obj}. What happens?`;
                        return mk(q, CA.mc(rng, right, choices.concat(['It depends on which pole'])), mag ? `The ${name} is made of a magnetic material: magnetism is induced in it and it is attracted (by either pole).` : `The ${name} is not made of iron, steel, nickel or cobalt, so the magnet does not affect it.`, { kind: 'obj', mag, right },
                            pairFig(l1, null, { fill: mag ? IRON : '#f2e3c6', label: name }));
                    }
                    const situations = [
                        { q: 'An unmarked metal bar is attracted to both ends of a bar magnet. What does this tell you?', right: 'It is a magnetic material, but it might not be a magnet', wrong: ['It must be a magnet', 'It must be copper', 'It must be a magnet with two N poles'] },
                        { q: 'An unmarked metal bar is repelled by one end of a bar magnet. What does this tell you?', right: 'It is a magnet', wrong: ['It is plain iron', 'It is not a magnetic material', 'It is aluminum'] },
                        { q: 'A bar magnet is cut in half across its middle. What do you get?', right: 'Two smaller magnets, each with an N and an S pole', wrong: ['One N pole and one separate S pole', 'Two pieces that are no longer magnetic', 'Two N poles'] },
                        { q: 'A paper clip hangs from a magnet, and a second paper clip hangs from the first. Why does the second clip stay on?', right: 'The first clip has become a magnet (induced magnetism)', wrong: ['Paper clips are always magnets', 'Static electricity holds it', 'The clips are glued by friction'] },
                        { q: 'Where on a bar magnet do iron filings cluster most?', right: 'At the two ends (the poles)', wrong: ['In the middle', 'Evenly all along it', 'Only at the N end'] },
                        { q: 'Two N poles are pushed 2 cm apart, then 1 cm apart. What happens to the force between them?', right: 'It is a repulsion, and it gets stronger', wrong: ['It is an attraction, and it gets stronger', 'It is a repulsion, and it gets weaker', 'It stays the same'] },
                    ];
                    const s = rng.pick(situations);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), R`${s.right}.`, { kind: 'fact' });
                },
            },
            {
                id: 'magnetic-materials', name: 'Magnetic materials', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const right = rng.pick(MAGNETIC), wrong = rng.sample(NONMAG, 3);
                        return mk('Which of these objects is attracted by a magnet?', CA.mc(rng, right, wrong), `Only iron, steel, nickel and cobalt are magnetic: ${right}.`, { kind: 'which-mag' });
                    }
                    if (kind === 1) {
                        const right = rng.pick(NONMAG), wrong = rng.sample(MAGNETIC, 3);
                        return mk('Which of these objects is <em>not</em> attracted by a magnet?', CA.mc(rng, right, wrong), `${cap1(right)} is not iron, steel, nickel or cobalt, so it is not attracted.`, { kind: 'which-not' });
                    }
                    if (kind === 2) {
                        const items = [
                            { q: 'Which material is best for the core of an electromagnet that must let go of its load when switched off?', right: 'soft iron', wrong: ['steel', 'copper', 'aluminum'], why: 'Soft iron magnetizes strongly but loses its magnetism as soon as the current stops.' },
                            { q: 'Which material is best for making a permanent magnet?', right: 'steel', wrong: ['soft iron', 'copper', 'brass'], why: 'Steel is hard to magnetize but keeps its magnetism.' },
                            { q: 'Which metal is magnetic?', right: 'nickel', wrong: ['copper', 'aluminum', 'gold'], why: 'Iron, nickel and cobalt (and steel) are the magnetic metals.' },
                            { q: 'Which metal is magnetic?', right: 'cobalt', wrong: ['zinc', 'silver', 'lead'], why: 'Iron, nickel and cobalt (and steel) are the magnetic metals.' },
                            { q: 'A recycling plant needs to separate steel cans from aluminum cans. What works best?', right: 'a large magnet, which pulls out the steel cans', wrong: ['a large magnet, which pulls out the aluminum cans', 'a large magnet, which pulls out both kinds', 'a magnet will not help'], why: 'Steel is magnetic; aluminum is not.' },
                            { q: 'Why do iron filings show the shape of a magnetic field?', right: 'each filing becomes a tiny magnet and lines up with the field', wrong: ['they are charged with static electricity', 'they are pushed by air currents', 'they are already permanent magnets'], why: 'Magnetism is induced in each filing, so it turns along the field line.' },
                            { q: 'A steel needle is stroked many times in one direction with the N pole of a magnet. What happens?', right: 'the needle becomes a permanent magnet', wrong: ['the needle becomes electrically charged', 'nothing, because steel is not magnetic', 'the needle loses all its iron'], why: 'Stroking lines up the tiny magnetic regions (domains) in the steel, which keeps them aligned.' },
                            { q: 'How can a permanent magnet be demagnetized?', right: 'heating it strongly or hammering it', wrong: ['cooling it in a fridge', 'painting it', 'putting it in water'], why: 'Heat and hammering jumble the magnetic domains.' },
                        ];
                        const s = rng.pick(items);
                        return mk(s.q, CA.mc(rng, s.right, s.wrong), s.why, { kind: 'fact' });
                    }
                    // How many of a list are magnetic
                    const k = rng.int(1, 4), pick = rng.shuffle(rng.sample(MAGNETIC, k).concat(rng.sample(NONMAG, 6 - k)));
                    return mk(R`How many of these would a magnet pick up? ${pick.join(', ')}.`, CA.num(k), `Only the iron, steel, nickel and cobalt objects: ${pick.filter(p => MAGNETIC.includes(p)).join(', ')} — that is ${k}.`, { kind: 'count', k });
                },
            },
            {
                id: 'field-lines', name: 'Field lines and field strength', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {   // strongest / weakest point
                        const left = rng.pick(['N', 'S']);
                        const spots = [{ x: 82, y: 66, near: 0 }, { x: 140, y: 30, near: 1 }, { x: 262, y: 18, near: 2 }];
                        const letters = rng.sample(['A', 'B', 'C', 'P', 'Q', 'R', 'X', 'Y', 'Z'], 3);
                        const pts = spots.map((s, i) => ({ ...s, label: letters[i] }));
                        const askStrong = rng.bool();
                        const right = askStrong ? pts[0].label : pts[2].label;
                        const q = R`At which marked point is the magnetic field of this magnet ${askStrong ? 'strongest' : 'weakest'}?`;
                        return mk(q, CA.mc(rng, right, letters.filter(l => l !== right).concat(['It is the same at all three'])),
                            R`The field is strongest where the lines are closest together — near the poles — and weakest far away: ${right}.`, { kind: 'strength', askStrong }, barField({ left, points: pts.map(p => ({ ...p, dx: p.x > 250 ? -10 : 8 })) }));
                    }
                    const items = [
                        { q: 'Outside a bar magnet, magnetic field lines point', right: 'from the N pole to the S pole', wrong: ['from the S pole to the N pole', 'from the middle out to both poles', 'from both poles into the middle'] },
                        { q: 'Why can two magnetic field lines never cross?', right: 'the field can only point one way at each place', wrong: ['the lines would repel each other', 'lines are always straight', 'the field is zero where they meet'] },
                        { q: 'On a field-line diagram, how can you tell where the field is strongest?', right: 'the lines are closest together there', wrong: ['the lines are farthest apart there', 'the lines are curved there', 'the lines are straight there'] },
                        { q: 'Between a flat N pole and a flat S pole facing each other, the field lines are', right: 'straight, parallel and evenly spaced (a uniform field)', wrong: ['circles around the poles', 'curved outward away from each other', 'pointing from S to N'] },
                        { q: 'The N pole of a magnet faces the N pole of another magnet. Halfway between them, the field is', right: 'zero (a neutral point)', wrong: ['twice as strong as from one magnet', 'pointing from one N to the other', 'uniform'] },
                        { q: 'What does a magnetic field line show?', right: 'the direction a compass N pole would point at each place', wrong: ['the path an electron follows', 'where the magnet is hottest', 'the direction of the current in the magnet'] },
                        { q: 'What is the unit of magnetic field strength?', right: 'the tesla (T)', wrong: ['the newton (N)', 'the volt (V)', 'the ohm (Ω)'] },
                        { q: 'Roughly how strong is Earth\'s magnetic field at the surface?', right: 'about 50 µT', wrong: ['about 50 T', 'about 1.5 T, like an MRI scanner', 'zero, except at the poles'] },
                        { q: 'Which of these has the strongest magnetic field?', right: 'an MRI scanner (about 1.5–3 T)', wrong: ['a fridge magnet (about 5 mT)', "Earth's field (about 50 µT)", 'a lab bar magnet (about 0.1 T)'] },
                        { q: 'A plotting compass is moved around a magnet, and its needle direction is marked at each spot. What are you drawing?', right: 'the magnetic field lines', wrong: ['electric field lines', 'the path of the current', 'lines of equal temperature'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q + (s.q.endsWith('?') ? '' : ':'), CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            {
                id: 'electromagnet', name: 'Electromagnets: strength and uses', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const STRONG = ['increase the current', 'add more turns of wire', 'put a soft iron core inside the coil'];
                    const NOTSTRONG = ['reverse the direction of the current', 'replace the iron core with a wooden one', 'use fewer turns of wire', 'replace the iron core with an aluminum one', 'reduce the current', 'use thicker plastic insulation on the wire'];
                    if (kind === 0) {
                        const weaker = rng.bool(0.35);
                        if (!weaker) {
                            const right = rng.pick(STRONG);
                            return mk('Which change makes an electromagnet stronger?', CA.mc(rng, right, rng.sample(NOTSTRONG, 3)), `Stronger electromagnet: more current, more turns, or an iron core. Reversing the current only swaps the poles.`, { kind: 'stronger' });
                        }
                        const right = rng.pick(['use fewer turns of wire', 'reduce the current', 'take out the soft iron core']);
                        return mk('Which change makes an electromagnet weaker?', CA.mc(rng, right, rng.sample(STRONG.concat(['reverse the direction of the current']), 3)), `Fewer turns, less current or no iron core make it weaker. Reversing the current just swaps N and S.`, { kind: 'weaker' });
                    }
                    if (kind === 1) {   // which of 4 designs is strongest
                        for (;;) {
                            const ds = Array.from({ length: 4 }, () => ({ n: rng.pick([20, 40, 50, 60, 80, 100, 120, 150, 200]), i: rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]) }));
                            const p = ds.map(d => d.n * d.i), mx = Math.max(...p);
                            if (p.filter(x => x === mx).length !== 1 || new Set(p).size < 4) continue;
                            const lab = ['A', 'B', 'C', 'D'];
                            const k = p.indexOf(mx);
                            const desc = ds.map((d, j) => `${lab[j]}: ${d.n} turns, ${fmt(d.i)} A`).join('; ');
                            return mk(R`Four electromagnets have identical iron cores and coils of the same length. ${desc}. Which one is strongest?`, CA.mc(rng, lab[k], lab, { keepOrder: true }),
                                R`Strength grows with (turns × current): ${ds.map((d, j) => `${lab[j]} ${d.n}×${fmt(d.i)} = ${fmt(p[j])}`).join(', ')}. Strongest: ${lab[k]}.`, { kind: 'designs', ds, k });
                        }
                    }
                    const uses = [
                        { q: 'Why does a scrapyard crane use an electromagnet rather than a permanent magnet?', right: 'it can be switched off to drop the load', wrong: ['it is lighter', 'it attracts aluminum as well', 'it never needs electricity'] },
                        { q: 'What does a relay do?', right: 'a small current in one circuit switches on a large current in another', wrong: ['it stores electrical energy', 'it changes AC into DC', 'it measures the current'] },
                        { q: 'In a relay, what pulls the switch contacts together?', right: 'an electromagnet attracting an iron armature', wrong: ['static electricity', 'a spring pushed by the current', 'the heating effect of the current'] },
                        { q: 'In a loudspeaker, what makes the cone move back and forth?', right: 'a changing current in a coil next to a permanent magnet', wrong: ['a steady current in a heater', 'air blown from a fan', 'static charge on the cone'] },
                        { q: 'What happens to the poles of an electromagnet if the current is reversed?', right: 'N and S swap places', wrong: ['it becomes twice as strong', 'it stops being magnetic', 'nothing changes'] },
                        { q: 'What happens to an electromagnet (with a soft iron core) when the current is switched off?', right: 'it loses almost all its magnetism', wrong: ['it stays just as strong', 'it becomes a permanent magnet', 'its poles swap'] },
                        { q: 'Why does an electric doorbell ring continuously while the button is held?', right: 'the moving hammer breaks the circuit, springs back and remakes it, over and over', wrong: ['the current is AC from a battery', 'the magnet is permanent', 'the bell is struck by static sparks'] },
                        { q: 'Which device does NOT rely on an electromagnet?', right: 'a filament light bulb', wrong: ['a relay', 'an electric doorbell', 'an MRI scanner'] },
                    ];
                    const s = rng.pick(uses);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            {
                id: 'force-bil-basic', name: 'F = BIL', level: 1,
                gen(rng) {
                    const B = rng.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2]);
                    const I = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 1.5, 2.5]);
                    const Lcm = rng.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80]);
                    const L = Lcm / 100, Fv = CA.round(B * I * L, 9);
                    const useCm = rng.bool(0.6);
                    const ctx = rng.pick(['in a lab experiment', 'inside a motor', 'between the poles of a horseshoe magnet', 'in a demonstration', 'between two magnets']);
                    const inmN = Fv < 0.1 || CA.round(Fv, 3) !== Fv;
                    const ans = inmN ? val(Fv * 1000, 'mN') : val(Fv, 'N');
                    const q = R`A wire ${ctx} carries a current of ${fmt(I)} A. A length of ${useCm ? Lcm + ' cm' : fmt(L) + ' m'} of it lies at right angles to a uniform magnetic field of ${fmt(B)} T. Find the force on the wire${inmN ? ' in mN' : ' in newtons'}.`;
                    const sol = R`\(F=BIL=${fmt(B)}\times${fmt(I)}\times${fmt(L)}=${fmt(Fv)}\ \text{N}\)${inmN ? R`\(=${fmt(Fv * 1000)}\ \text{mN}\)` : ''}.`;
                    return mk(q, ans, sol, { B, I, L, unit: inmN ? 'mN' : 'N' });
                },
            },
            // ── Level 2 ───────────────────────────────────────────────
            {
                id: 'compass-field', name: 'Compass needles and Earth\'s field', level: 2,
                gen(rng) {
                    if (rng.bool(0.75)) {
                        const left = rng.pick(['N', 'S']);
                        const spots = [{ x: 46, y: 85, dir: 'left', dx: 0, dy: -10 }, { x: 236, y: 85, dir: 'left', dx: 0, dy: -10 }, { x: 140, y: 51, dir: 'right', dx: 12, dy: -6 }, { x: 140, y: 119, dir: 'right', dx: 12, dy: 16 }];
                        const letters = rng.shuffle(['A', 'B', 'C', 'D']);
                        const pts = spots.map((s, i) => ({ ...s, label: letters[i], dir: left === 'N' ? s.dir : opp[s.dir] }));
                        const t = rng.pick(pts);
                        const AR = { left: '← to the left', right: '→ to the right', up: '↑ up the page', down: '↓ down the page' };
                        const q = R`A small compass is placed at point ${t.label} next to this bar magnet. Which way does the N end of the compass needle point?`;
                        const sol = R`Outside a magnet the field runs from N to S along the lines shown; the needle's N end points along the field. At ${t.label} that is ${AR[t.dir].slice(2)}.`;
                        return mk(q, CA.mc(rng, AR[t.dir], ['left', 'right', 'up', 'down'].map(d => AR[d]), { keepOrder: true }), sol, { kind: 'compass', left, pos: [t.x, t.y], dir: t.dir }, barField({ left, points: pts }));
                    }
                    const items = [
                        { q: "Earth's geographic North Pole (in the Arctic) is close to which kind of magnetic pole?", right: 'a magnetic south pole', wrong: ['a magnetic north pole', 'no magnetic pole at all', 'an electric pole'], why: "A compass's N end is attracted there, and N is attracted to S." },
                        { q: 'Why does a compass needle point north?', right: "it is a small magnet lining up with Earth's magnetic field", wrong: ['it is attracted by iron in the Arctic ice', 'the Sun pushes it', 'it is charged with static electricity'], why: 'The needle is a tiny magnet that turns to line up with the field.' },
                        { q: 'A compass is placed right next to a strong bar magnet. Which way does it point?', right: 'along the bar magnet\'s field, which is much stronger there than Earth\'s', wrong: ['always toward geographic north', 'always at the middle of the magnet', 'it spins continuously'], why: "Earth's field is only about 50 µT; close to a magnet, the magnet's field dominates." },
                        { q: 'What causes the aurora (northern lights)?', right: "charged particles from the Sun guided by Earth's magnetic field toward the poles", wrong: ['sunlight reflecting off polar ice', 'lightning in the upper atmosphere', 'magnetized clouds'], why: "Earth's field steers charged particles toward the polar regions, where they make the air glow." },
                        { q: 'Where does Earth\'s magnetic field come from?', right: 'currents in the molten iron of Earth\'s outer core', wrong: ['a giant bar magnet buried at the North Pole', 'the Moon', 'power lines'], why: 'Moving molten iron carries currents, which make the field.' },
                        { q: 'A compass is held directly above a long straight wire running north–south. A big current is switched on. What happens?', right: 'the needle swings to a new direction', wrong: ['nothing, wires have no magnetic field', 'the needle melts', 'the needle points along the wire even harder'], why: "The current's circular field adds to Earth's field and turns the needle (Oersted's discovery)." },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), s.why, { kind: 'fact' });
                },
            },
            {
                id: 'wire-field-direction', name: 'Field around a wire: right-hand grip', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const I = rng.pick(['in', 'out']);
                        const right = I === 'out' ? 'counterclockwise' : 'clockwise';
                        const q = R`A long straight wire carries a current ${I === 'out' ? 'out of the page (⊙)' : 'into the page (⊗)'}. Seen as in the figure, which way do the magnetic field lines circle around it?`;
                        return mk(q, CA.mc(rng, right, ['clockwise', 'counterclockwise', 'straight out from the wire, like spokes', 'there is no magnetic field'], { keepOrder: true }),
                            R`Right-hand grip: thumb ${I === 'out' ? 'toward you' : 'away from you'}; the fingers curl ${right}.`, { kind: 'sense', I, right }, wireFig({ I, circles: true }));
                    }
                    if (kind === 1) {
                        const I = rng.pick(['in', 'out']), pos = rng.pick(['right', 'left', 'up', 'down']), lab = rng.pick(['P', 'X', 'A', 'Q']);
                        const Bd = dirOf(cross(V[I], V[pos]));
                        const posW = { right: 'to the right of', left: 'to the left of', up: 'directly above', down: 'directly below' }[pos];
                        const q = R`A long wire carries current ${I === 'out' ? 'out of the page (⊙)' : 'into the page (⊗)'}. Point ${lab} is ${posW} the wire. Which way does the magnetic field point at ${lab}?`;
                        const all = ['up', 'down', 'right', 'left'].map(d => DN[d]);
                        return mk(q, CA.mc(rng, DN[Bd], all, { keepOrder: true }),
                            R`The lines circle ${I === 'out' ? 'counterclockwise' : 'clockwise'} (right-hand grip). At a point ${posW} the wire, the circle is heading ${DN[Bd]}.`, { kind: 'point', I, pos, B: Bd }, wireFig({ I, circles: true, point: { pos, label: lab } }));
                    }
                    const I = rng.pick(['up', 'down', 'right', 'left']), pos = rng.pick(perp(I).filter(inPlane)), lab = rng.pick(['P', 'X', 'A', 'Q']);
                    const Bd = dirOf(cross(V[I], V[pos]));
                    const posW = { right: 'to the right of', left: 'to the left of', up: 'above', down: 'below' }[pos];
                    const q = R`A long straight wire in the plane of the page carries current ${DN[I]}. Point ${lab} is ${posW} the wire. Which way does the wire's magnetic field point at ${lab}?`;
                    return mk(q, CA.mc(rng, DN[Bd], [DN.in, DN.out, `along the wire, ${DN[I]}`, `away from the wire, ${DN[pos]}`], { keepOrder: true }),
                        R`Grip the wire with your thumb ${DN[I]}: on the ${{ right: 'right', left: 'left', up: 'upper', down: 'lower' }[pos]} side your fingers go ${DN[Bd]}.`, { kind: 'plane', I, pos, B: Bd }, wireFig({ I, point: { pos, label: lab } }));
                },
            },
            {
                id: 'solenoid-poles', name: 'Poles of a solenoid', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind <= 1) {
                        const front = rng.pick(['up', 'down']), turns = rng.int(4, 7), core = rng.bool();
                        const labels = rng.pick([['A', 'B'], ['P', 'Q'], ['X', 'Y'], ['L', 'R']]);
                        const nEnd = front === 'up' ? labels[0] : labels[1], sEnd = nEnd === labels[0] ? labels[1] : labels[0];
                        const askN = rng.bool();
                        if (kind === 1) {
                            const into = rng.pick(['N', 'S']);
                            // A bar magnet's N pole is brought up to end labels[0]
                            const end0 = front === 'up' ? 'N' : 'S';
                            const right = end0 === into ? 'It is repelled' : 'It is attracted';
                            const q = R`Current flows ${front} the front of each turn of this coil${core ? ' (with an iron core)' : ''}, as the arrows show. The ${into} pole of a bar magnet is brought near end ${labels[0]}. What happens to the magnet?`;
                            return mk(q, CA.mc(rng, right, ['It is attracted', 'It is repelled', 'Nothing happens']), R`Seen from end ${labels[0]}, the current goes ${front === 'up' ? 'counterclockwise' : 'clockwise'}, so ${labels[0]} is a ${end0} pole. ${into} near ${end0}: ${end0 === into ? 'like poles repel' : 'unlike poles attract'}.`,
                                { kind: 'sol-mag', front, end0, into, right }, solenoidFig({ front, turns, core, labels }));
                        }
                        const right = askN ? nEnd : sEnd;
                        const q = R`Current flows ${front} the front of each turn of this coil${core ? ', which has an iron core' : ''}, as the arrows show. Which end becomes the ${askN ? 'north' : 'south'} pole?`;
                        return mk(q, CA.mc(rng, right, [labels[0], labels[1], 'Both ends', 'Neither end — there is no magnetic field'], { keepOrder: true }),
                            R`Seen from end ${labels[0]}, current ${front} the front (your right-hand side) is ${front === 'up' ? 'counterclockwise' : 'clockwise'}, so ${labels[0]} is ${front === 'up' ? 'N' : 'S'} and ${labels[1]} is ${front === 'up' ? 'S' : 'N'}.`,
                            { kind: 'sol', front, labels, askN, right }, solenoidFig({ front, turns, core, labels }));
                    }
                    const cw = rng.bool(), q = R`You look straight at one end of a solenoid. The current goes ${cw ? 'clockwise' : 'counterclockwise'} around the turns, as shown. What kind of pole is this end?`;
                    const right = cw ? 'a south pole' : 'a north pole';
                    return mk(q, CA.mc(rng, right, ['a north pole', 'a south pole', 'no pole: the poles are on the sides'], { keepOrder: true }), R`Counterclockwise current means N, clockwise means S (right-hand grip: the thumb points out of a N end).`, { kind: 'end', cw }, coilEndFig(cw, '?'));
                },
            },
            {
                id: 'force-direction', name: 'Direction of the force on a wire', level: 2,
                gen(rng) {
                    const B = rng.pick(['right', 'left', 'up', 'down', 'in', 'out', 'right', 'left', 'up', 'down']);
                    const I = rng.pick(perp(B));
                    const Fd = dirOf(cross(V[I], V[B]));
                    const askI = rng.bool(0.3);
                    if (!askI) {
                        const q = R`A wire carrying current ${DN[I]} sits in the magnetic field shown${inPlane(B) ? ' (between the poles of a magnet)' : ''}. Which way is the force on the wire?`;
                        const wrong = [DN[opp[Fd]], `along the field: ${DN[B]}`, `along the current: ${DN[I]}`];
                        return mk(q, CA.mc(rng, DN[Fd], wrong), R`Field ${DN[B]}${inPlane(B) ? ' (N → S)' : ''}. Right hand: fingers ${DN[B]}, thumb ${DN[I]}; the palm pushes ${DN[Fd]}.`,
                            { kind: 'F', B, I, F: Fd }, forceFig({ B, I, ask: 'F' }));
                    }
                    const q = R`A wire in the magnetic field shown feels a force ${DN[Fd]}. Which way is the current in the wire?`;
                    const wrong = [DN[opp[I]], DN[B], DN[opp[B]]];
                    return mk(q, CA.mc(rng, DN[I], wrong), R`Try the right hand with fingers along B (${DN[B]}): the palm points ${DN[Fd]} only when the thumb points ${DN[I]}.`,
                        { kind: 'I', B, I, F: Fd }, forceFig({ B, I, F: Fd, ask: 'I' }));
                },
            },
            {
                id: 'force-bil-rearrange', name: 'F = BIL: find B, I or L', level: 2,
                gen(rng) {
                    const B = rng.pick([0.05, 0.08, 0.1, 0.12, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 1.5]);
                    const I = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 12]);
                    const Lcm = rng.pick([4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]);
                    const L = Lcm / 100, Fv = CA.round(B * I * L, 9);
                    const Ftxt = Fv < 0.1 ? `${fmt(Fv * 1000)} mN` : `${fmt(Fv)} N`;
                    const Fsi = R`${fmt(Fv)}\ \text{N}`;
                    const find = rng.pick(['B', 'I', 'L']);
                    if (find === 'B') {
                        const inmT = B < 0.1 || rng.bool(0.4);
                        return mk(R`${an(Lcm, 1)} ${Lcm} cm wire carrying ${fmt(I)} A at right angles to a uniform magnetic field feels a force of ${Ftxt}. How strong is the field, in ${inmT ? 'millitesla (mT)' : 'tesla'}?`,
                            inmT ? val(B * 1000, 'mT') : val(B, 'T'), R`\(B=\frac{F}{IL}=\frac{${Fsi}}{${fmt(I)}\times${fmt(L)}}=${fmt(B)}\ \text{T}\)${inmT ? R`\(=${fmt(B * 1000)}\ \text{mT}\)` : ''}.`, { B, I, L, F: Fv, find });
                    }
                    if (find === 'I') {
                        const Btxt = B < 0.1 ? `${fmt(B * 1000)} mT` : `${fmt(B)} T`;
                        return mk(R`${an(Lcm, 1)} ${Lcm} cm length of wire lies at right angles to ${an(Btxt)} ${Btxt} magnetic field. What current must flow in it to produce a force of ${Ftxt}?`,
                            val(I, 'A'), R`\(I=\frac{F}{BL}=\frac{${Fsi}}{${fmt(B)}\times${fmt(L)}}=${fmt(I)}\ \text{A}\).`, { B, I, L, F: Fv, find });
                    }
                    const Btxt = B < 0.1 ? `${fmt(B * 1000)} mT` : `${fmt(B)} T`;
                    return mk(R`A wire carrying ${fmt(I)} A crosses ${an(Btxt)} ${Btxt} field at right angles and feels a force of ${Ftxt}. What length of the wire is inside the field, in cm?`,
                        val(Lcm, 'cm'), R`\(L=\frac{F}{BI}=\frac{${Fsi}}{${fmt(B)}\times${fmt(I)}}=${fmt(L)}\ \text{m}=${Lcm}\ \text{cm}\).`, { B, I, L, F: Fv, find });
                },
            },
            {
                id: 'motor-dc', name: 'How a DC motor works', level: 2,
                gen(rng) {
                    if (rng.bool(0.4)) {   // forces on the two sides of a coil
                        const lc = rng.pick(['in', 'out']), left = rng.pick(['N', 'S']);
                        const B = left === 'N' ? 'right' : 'left';
                        const f1 = dirOf(cross(V[lc], V[B]));
                        const rot = f1 === 'up' ? 'clockwise' : 'counterclockwise';   // left side up → clockwise
                        if (rng.bool()) {
                            return mk(R`The figure shows the end view of a motor coil between two magnet poles. Side 1 carries current ${DN[lc]}, side 2 ${DN[opp[lc]]}. Which way is the force on side 1?`,
                                CA.mc(rng, DN[f1], ['up', 'down', 'right', 'left'].map(d => DN[d]), { keepOrder: true }), R`Field ${DN[B]} (N → S). Fingers ${DN[B]}, thumb ${DN[lc]}: palm ${DN[f1]}. Side 2 is pushed the opposite way.`, { kind: 'side', lc, B, F: f1 }, motorFig(lc, false, left));
                        }
                        return mk(R`The figure shows the end view of a motor coil between two magnet poles. Side 1 carries current ${DN[lc]}, side 2 ${DN[opp[lc]]}. Which way does the coil start to turn, as seen in the figure?`,
                            CA.mc(rng, rot, ['clockwise', 'counterclockwise', 'it does not turn: the forces cancel'], { keepOrder: true }), R`Side 1 (on the left) is pushed ${DN[f1]} and side 2 ${DN[opp[f1]]}: left side ${f1}, right side ${opp[f1]} turns the coil ${rot}.`, { kind: 'rot', lc, B, F: f1, rot }, motorFig(lc, false, left));
                    }
                    const items = [
                        { q: 'What is the job of the split-ring commutator in a DC motor?', right: 'it reverses the current in the coil every half turn', wrong: ['it makes the magnetic field stronger', 'it changes DC into AC in the battery', 'it stops the coil overheating'] },
                        { q: 'Without a commutator, a coil connected straight to a battery between two magnets would', right: 'rock back and forth and stop, not spin', wrong: ['spin faster', 'spin the other way', 'not move at all from the start'] },
                        { q: 'What are the brushes in a DC motor for?', right: 'they keep electrical contact with the spinning commutator', wrong: ['they clean dust off the magnet', 'they slow the coil down', 'they produce the magnetic field'] },
                        { q: 'Which change makes a DC motor spin faster?', right: 'increasing the current', wrong: ['reversing the current', 'swapping the magnet poles', 'using a plastic core'] },
                        { q: 'Which change makes a DC motor spin faster?', right: 'using more turns on the coil', wrong: ['swapping the magnet poles', 'using a weaker magnet', 'reducing the voltage'] },
                        { q: 'Which change makes a DC motor spin faster?', right: 'using stronger magnets', wrong: ['reversing the battery', 'reversing the battery and swapping the poles', 'using fewer turns'] },
                        { q: 'How can you make a DC motor spin the other way?', right: 'reverse the current (or swap the magnet poles, but not both)', wrong: ['increase the current', 'reverse the current and swap the magnet poles', 'add more turns'] },
                        { q: 'A motor\'s current is reversed AND its magnet poles are swapped. What happens?', right: 'it spins the same way as before', wrong: ['it spins the other way', 'it stops', 'it spins twice as fast'] },
                        { q: 'Why are the forces on the two sides of a motor coil in opposite directions?', right: 'the current flows in opposite directions in the two sides', wrong: ['one side is closer to the N pole', 'the field points opposite ways on the two sides', 'one side has more turns'] },
                        { q: "At the moment a motor coil's plane is at right angles to the magnetic field, what is the turning effect on it?", right: 'zero — both forces point through the axle, so they cannot turn it', wrong: ['the biggest possible', 'half the maximum', 'it depends only on the battery voltage'] },
                        { q: 'Which energy change happens in an electric motor?', right: 'electrical energy → kinetic (movement) energy, plus some heat', wrong: ['kinetic energy → electrical energy', 'chemical energy → light', 'heat → electrical energy'] },
                        { q: 'Which of these uses an electric motor?', right: 'a ceiling fan', wrong: ['a toaster', 'a filament bulb', 'an electric kettle'] },
                    ];
                    const s = rng.pick(items);
                    return mk(s.q, CA.mc(rng, s.right, s.wrong), cap1(s.right) + '.', { kind: 'fact' });
                },
            },
            // ── Level 3 ───────────────────────────────────────────────
            {
                id: 'force-angle', name: 'Force on a wire at an angle', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const B = rng.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8]), I = rng.pick([2, 3, 4, 5, 6, 8, 10]), Lcm = rng.pick([10, 15, 20, 25, 30, 40, 50]);
                    const L = Lcm / 100, Fmax = CA.round(B * I * L, 9);
                    if (kind === 0) {
                        const th = rng.pick([30, 45, 60, 20, 40, 70, 30, 60]);
                        const Fv = Fmax * Math.sin(th * Math.PI / 180);
                        const mN = Fv < 0.1;
                        return mk(R`A straight wire ${Lcm} cm long carries ${I} A. It lies at an angle of ${th}° to a uniform ${fmt(B)} T magnetic field. Find the force on it in ${mN ? 'millinewtons (mN)' : 'newtons'}, to 3 significant figures.`,
                            mN ? approx(Fv * 1000, 'mN', 0.005) : approx(Fv, 'N', 0.005), R`\(F=BIL\sin\theta=${fmt(B)}\times${I}\times${fmt(L)}\times\sin${th}^\circ=${fmt(Fmax)}\times${CA.round(Math.sin(th * Math.PI / 180), 4)}\approx${CA.round(Fv, 4)}\ \text{N}\)${mN ? R`\(\approx${CA.round(Fv * 1000, 2)}\ \text{mN}\)` : ''}.`, { B, I, L, th, kind: 'F', unit: mN ? 'mN' : 'N' });
                    }
                    if (kind === 1) {
                        const th = rng.pick([30, 90]);
                        const ratio = th === 30 ? 0.5 : 1;
                        const Fv = CA.round(Fmax * ratio, 9);
                        const Ftxt = Fv < 0.1 ? `${fmt(Fv * 1000)} mN` : `${fmt(Fv)} N`;
                        return mk(R`A wire ${Lcm} cm long carrying ${I} A in a ${fmt(B)} T field feels a force of ${Ftxt}. What is the smallest possible angle between the wire and the field, in degrees?`,
                            CA.num(th, '°'), R`\(\sin\theta=\frac{F}{BIL}=\frac{${fmt(Fv)}}{${fmt(Fmax)}}=${ratio}\), so \(\theta=${th}^\circ\).`, { B, I, L, F: Fv, th, kind: 'angle' });
                    }
                    const th = rng.pick([30, 0, 90, 60]);
                    const Fv = CA.round(Fmax * Math.sin(th * Math.PI / 180), 9);
                    const q = R`${an(Lcm, 1)} ${Lcm} cm wire carrying ${I} A in a ${fmt(B)} T field is turned until it makes an angle of ${th}° with the field. What fraction of the maximum force (at 90°) does it feel now? Give a decimal to 2 places.`;
                    return mk(q, CA.num(CA.round(Math.sin(th * Math.PI / 180), 2)), R`The force is proportional to \(\sin\theta\): \(\sin${th}^\circ\approx${CA.round(Math.sin(th * Math.PI / 180), 3)}\)${th === 0 ? ' — a wire parallel to the field feels no force' : ''}. (Maximum ${fmt(Fmax)} N, now ${CA.round(Fv, 4)} N.)`, { B, I, L, th, kind: 'frac' });
                },
            },
            {
                id: 'wire-b-field', name: 'Field of a long straight wire', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const I = rng.pick([2, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]);
                    const rcm = rng.pick([1, 2, 2.5, 4, 5, 8, 10, 20, 25, 40, 50]);
                    const r = rcm / 100, Bu = 0.2 * I / r;      // µT
                    const mu = R`\(\mu_0=4\pi\times10^{-7}\ \text{T·m/A}\)`;
                    const ctx = rng.pick(['A long straight wire', 'A long cable in a wall', 'A long vertical wire in a lab', 'A straight jumper cable']);
                    if (kind === 0) {
                        return mk(R`${ctx} carries a current of ${I} A. Find the magnetic field strength ${rcm} cm from it, in µT. Use ${mu}.`,
                            EL.ans(Bu, 'µT'), R`\(B=\frac{\mu_0 I}{2\pi r}=2\times10^{-7}\times\frac{${I}}{${fmt(r)}}=${fmt(Bu)}\times10^{-6}\ \text{T}=${fmt(Bu)}\ \mu\text{T}\).`, { I, r, find: 'B' });
                    }
                    if (kind === 1) {
                        return mk(R`At ${rcm} cm from a long straight wire, the magnetic field of its current is ${fmt(Bu)} µT. What is the current? Use ${mu}.`,
                            EL.ans(I, 'A'), R`\(I=\frac{2\pi rB}{\mu_0}=\frac{rB}{2\times10^{-7}}=\frac{${fmt(r)}\times${fmt(Bu)}\times10^{-6}}{2\times10^{-7}}=${I}\ \text{A}\).`, { r, B: Bu, find: 'I' });
                    }
                    // distance at which the wire's field equals some value (e.g. Earth's field)
                    const Btarget = rng.pick([50, 40, 25, 20, 10, 5]);
                    const Ib = rng.pick([10, 20, 25, 50, 100, 200, 500]);
                    const rr = 0.2 * Ib / Btarget;      // m
                    const inCm = rr < 1;
                    return mk(R`${ctx} carries ${Ib} A. How far from it ${inCm ? '(in cm)' : '(in meters)'} is its magnetic field equal to ${Btarget} µT${Btarget === 50 ? ", about the strength of Earth's field" : ''}? Use ${mu}.`,
                        inCm ? EL.ans(rr * 100, 'cm') : EL.ans(rr, 'm'), R`\(r=\frac{\mu_0 I}{2\pi B}=\frac{2\times10^{-7}\times${Ib}}{${Btarget}\times10^{-6}}=${fmt(rr)}\ \text{m}\)${inCm ? R`\(=${fmt(rr * 100)}\ \text{cm}\)` : ''}.`, { I: Ib, B: Btarget, find: 'r' });
                },
            },
            {
                id: 'two-wires', name: 'Two parallel wires: adding fields', level: 3,
                gen(rng) {
                    const dcm = rng.pick([4, 6, 8, 10, 12, 20]);
                    const I1 = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]), I2 = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
                    const same = rng.bool();
                    const where = rng.pick(['mid', 'mid', 'out']);
                    let x, desc;
                    if (where === 'mid') { x = dcm / 2; desc = 'exactly halfway between the wires'; }
                    else { x = dcm + rng.pick([2, 4, 5, dcm]); desc = `on the line through both wires, ${fmt(x - dcm)} cm beyond wire 2 (so ${fmt(x)} cm from wire 1)`; }
                    // signed field along y at point P on the x-axis, wire 1 at 0, wire 2 at d; currents out of page positive
                    const s1 = 1, s2 = same ? 1 : -1;
                    const By = (s, I, dx) => s * 0.2 * I / (Math.abs(dx) / 100) * Math.sign(dx);   // µT; out-of-page current: B up on its right side
                    const Bnet = By(s1, I1, x) + By(s2, I2, x - dcm);
                    if (Math.abs(Bnet) < 1e-9) return this.gen(rng);
                    const q = R`Two long parallel wires are ${dcm} cm apart. Wire 1 carries ${I1} A and wire 2 carries ${I2} A, ${same ? 'in the same direction' : 'in opposite directions'}. Find the size of the total magnetic field at a point ${desc}, in µT to 3 significant figures. Use \(\mu_0=4\pi\times10^{-7}\ \text{T·m/A}\).`;
                    const b1 = 0.2 * I1 / (x / 100), b2 = 0.2 * I2 / (Math.abs(x - dcm) / 100);
                    const add = Math.abs(Math.abs(Bnet) - (b1 + b2)) < 1e-9;
                    const sol = R`\(B_1=0.2\times\frac{${I1}}{${fmt(x / 100)}}=${fmt(CA.round(b1, 2))}\ \mu\text{T}\), \(B_2=0.2\times\frac{${I2}}{${fmt(Math.abs(x - dcm) / 100)}}=${fmt(CA.round(b2, 2))}\ \mu\text{T}\). By the grip rule they point ${add ? 'the same way, so add' : 'opposite ways, so subtract'}: \(${fmt(CA.round(Math.abs(Bnet), 2))}\approx${sig(Math.abs(Bnet))}\ \mu\text{T}\).`;
                    return mk(q, approx(Math.abs(Bnet), 'µT'), sol, { d: dcm, I1, I2, same, x });
                },
            },
            {
                id: 'compare-designs', name: 'Comparing motor designs', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 1);
                    if (kind === 0) {
                        // Change factors: force on one side of a coil F = N B I L
                        const ch = rng.sample([
                            { k: 'N', w: 'the number of turns is doubled', f: [2, 1] }, { k: 'N', w: 'the number of turns is tripled', f: [3, 1] }, { k: 'N', w: 'the number of turns is halved', f: [1, 2] },
                            { k: 'I', w: 'the current is doubled', f: [2, 1] }, { k: 'I', w: 'the current is halved', f: [1, 2] }, { k: 'I', w: 'the current is tripled', f: [3, 1] },
                            { k: 'B', w: 'the magnets are replaced by ones 1.5 times as strong', f: [3, 2] }, { k: 'B', w: 'the field strength is halved', f: [1, 2] }, { k: 'B', w: 'the field strength is doubled', f: [2, 1] },
                            { k: 'L', w: 'the coil sides are made 4 times longer', f: [4, 1] }, { k: 'L', w: 'the coil sides are made half as long', f: [1, 2] }, { k: 'L', w: 'the coil sides are made 3 times longer', f: [3, 1] },
                        ], 2);
                        if (ch[0].k === ch[1].k) return this.gen(rng);
                        const n = ch[0].f[0] * ch[1].f[0], d = ch[0].f[1] * ch[1].f[1];
                        const F0 = rng.pick([0.2, 0.3, 0.4, 0.6, 0.8, 1.2, 2.4]);
                        const Fn = CA.round(F0 * n / d, 9);
                        return mk(R`The force on one side of a motor coil is ${fmt(F0)} N. The engineer makes two changes: ${ch[0].w}, and ${ch[1].w}. What is the new force on that side, in newtons? (Use \(F=NBIL\).)`,
                            val(Fn, 'N'), R`The force is multiplied by \(${CA.tex.frac(ch[0].f[0], ch[0].f[1])}\times${CA.tex.frac(ch[1].f[0], ch[1].f[1])}=${CA.tex.frac(n, d)}\): \(${fmt(F0)}\times${CA.tex.frac(n, d)}=${fmt(Fn)}\ \text{N}\).`, { F0, f: ch.map(c => c.f), ws: ch.map(c => c.w) });
                    }
                    for (;;) {
                        const mkD = () => ({ N: rng.pick([20, 25, 40, 50, 60, 80, 100, 120, 150, 200]), B: rng.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), I: rng.pick([0.5, 1, 1.5, 2, 3, 4]), L: rng.pick([2, 3, 4, 5, 6, 8, 10]) });
                        const a = mkD(), b = mkD();
                        const Fa = a.N * a.B * a.I * a.L, Fb = b.N * b.B * b.I * b.L;
                        const [nn, dd] = CA.reduce(Math.round(Fa * 1000), Math.round(Fb * 1000));
                        if (nn === dd || nn > 12 * dd || dd > 12 * nn || dd > 12 || nn > 60) continue;
                        if (nn <= dd) continue;
                        const desc = d => `${d.N} turns, ${fmt(d.B)} T magnet, ${fmt(d.I)} A, coil sides ${d.L} cm long`;
                        return mk(R`Motor A: ${desc(a)}. Motor B: ${desc(b)}. The force on each side of a coil is \(F=NBIL\). How many times bigger is the force in motor A than in motor B? Give a fraction or decimal.`,
                            CA.frac(nn, dd), R`\(F_A\) ∝ \(${a.N}\times${fmt(a.B)}\times${fmt(a.I)}\times${a.L}=${fmt(Fa)}\), \(F_B\) ∝ \(${b.N}\times${fmt(b.B)}\times${fmt(b.I)}\times${b.L}=${fmt(Fb)}\). Ratio \(=${CA.tex.frac(nn, dd)}\).`, { a, b });
                    }
                },
            },
        ],

        assignment: [
            ['poles-force', 3], ['magnetic-materials', 3], ['field-lines', 3], ['electromagnet', 3], ['force-bil-basic', 3],
            ['compass-field', 4], ['wire-field-direction', 4], ['solenoid-poles', 4], ['force-direction', 4], ['force-bil-rearrange', 4], ['motor-dc', 3],
            ['force-angle', 3], ['wire-b-field', 3], ['two-wires', 3], ['compare-designs', 3],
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
