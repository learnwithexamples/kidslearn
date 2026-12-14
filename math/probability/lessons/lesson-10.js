/* Probability · Lesson 10: Geometric Probability: Areas, Lengths & Spinners */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { INK, ACCENT, FILL, SHADE } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    /** n/d, then "= reduced" only when it reduces. */
    const frEq = (n, d) => { const [a] = CA.reduce(n, d); return a === n ? fr(n, d) : R`\frac{${n}}{${d}}=${fr(n, d)}`; };
    const sum = a => a.reduce((x, y) => x + y, 0);
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const cap = s => s[0].toUpperCase() + s.slice(1);
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        if (chk && chk.tp) o.topic = chk.tp;   // the sheet builder avoids two of the same kind on one sheet
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── TeX for answers with π ───────────────────────────────────────────
    /** nπ/d */
    const piT = (n, d) => { [n, d] = CA.reduce(n, d); const top = n === 1 ? R`\pi` : R`${n}\pi`; return d === 1 ? top : R`\frac{${top}}{${d}}`; };
    /** n/(dπ) */
    const overPi = (n, d) => { [n, d] = CA.reduce(n, d); return R`\frac{${n}}{${d === 1 ? '' : d}\pi}`; };
    /** 1 − nπ/d written as (d − nπ)/d */
    const oneMinusPi = (n, d) => { [n, d] = CA.reduce(n, d); return R`\frac{${d}-${n === 1 ? '' : n}\pi}{${d}}`; };
    /** Multiple choice from TeX strings: wrong ones that clash with the right one are dropped. */
    function mcTex(rng, right, wrongs) {
        const r = m(right), w = [...new Set(wrongs.map(m))].filter(x => x !== r);
        if (w.length < 2) throw new Error('mcTex: not enough distinct wrong answers');
        return CA.mc(rng, r, w.slice(0, 3));
    }

    // ── Figures ──────────────────────────────────────────────────────────
    const FILLS = { red: '#f4a3a3', blue: '#a9c4f5', green: '#a8deb0', yellow: '#f7e48a', purple: '#cdb3ec', orange: '#f8c58f' };
    const LETTER = { red: 'R', blue: 'B', green: 'G', yellow: 'Y', purple: 'P', orange: 'O' };
    const HOT = '#fbd38d';

    /** Spinner with sectors [{deg, col, show}] clockwise from the top; `show` is the angle label. */
    function angleSpinner(secs) {
        const cx = 78, cy = 80, r = 68;
        let body = '', cum = 0;
        secs.forEach(s => {
            const a1 = 90 - cum, a0 = a1 - s.deg; cum += s.deg;
            body += F.sector(cx, cy, r, a0, a1, { fill: FILLS[s.col], stroke: INK, width: 1.2 });
            const [tx, ty] = F.polar(cx, cy, r * 0.6, (a0 + a1) / 2);
            body += F.text(tx, ty - 2, LETTER[s.col], { size: 12, bold: true }) + F.text(tx, ty + 11, s.show, { size: 10.5 });
        });
        body += F.circle(cx, cy, r, { fill: 'none', stroke: INK, width: 1.6 }) + F.dot(cx, cy, { r: 3 });
        const cols = [...new Set(secs.map(s => s.col))];
        cols.forEach((c, i) => { body += F.text(162, 28 + i * 18, `${LETTER[c]} = ${c}`, { size: 12, anchor: 'start' }); });
        return F.svg(235, 162, body, { label: 'spinner' });
    }

    /** Number line from lo to hi. opt: shade [[a,b]…], points [{x, t}], step. */
    function numLine(lo, hi, opt = {}) {
        const x0 = 18, x1 = 282, y = 36, X = v => x0 + (x1 - x0) * (v - lo) / (hi - lo);
        const span = hi - lo, step = opt.step || (span <= 12 ? 1 : span <= 24 ? 2 : span <= 60 ? 5 : 10);
        let body = '';
        (opt.shade || []).forEach(([a, b]) => { body += F.line(X(a), y, X(b), y, { stroke: ACCENT, width: 6 }); });
        body += F.line(x0, y, x1, y, { width: 1.6 });
        if (span <= 30) for (let v = lo; v <= hi; v++) body += F.line(X(v), y - 4, X(v), y + 4, { width: 1 });
        for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) body += F.line(X(v), y - 7, X(v), y + 7, { width: 1.4 }) + F.text(X(v), y + 21, String(v), { size: 11 });
        (opt.points || []).forEach(p => { body += F.dot(X(p.x), y, { r: 3.5 }) + F.text(X(p.x), y - 12, p.t, { size: 12, bold: true }); });
        return F.svg(300, 64, body, { label: 'number line' });
    }

    /** rows × cols board with some squares shaded (a Set of "r,c"). */
    function gridCells(rows, cols, shaded) {
        const s = Math.min(28, Math.floor(250 / cols), Math.floor(150 / rows)), x0 = 6, y0 = 6;
        let body = '';
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) body += F.rect(x0 + c * s, y0 + r * s, s, s, { fill: shaded.has(`${r},${c}`) ? SHADE : '#fff', stroke: INK, width: 0.9 });
        body += F.rect(x0, y0, cols * s, rows * s, { stroke: INK, width: 1.8 });
        return F.svg(cols * s + 12, rows * s + 12, body, { label: 'grid' });
    }

    /** w × h grid of unit squares with a shaded polygon (grid coordinates, y up). */
    function gridPoly(w, h, pts) {
        const s = Math.min(30, Math.floor(250 / w), Math.floor(150 / h)), x0 = 8, y0 = 8;
        const X = x => x0 + x * s, Y = y => y0 + (h - y) * s;
        let body = '';
        for (let i = 0; i <= w; i++) body += F.line(X(i), Y(0), X(i), Y(h), { stroke: '#cbd5e0', width: 0.8 });
        for (let j = 0; j <= h; j++) body += F.line(X(0), Y(j), X(w), Y(j), { stroke: '#cbd5e0', width: 0.8 });
        body += F.poly(pts.map(([x, y]) => [X(x), Y(y)]), { fill: SHADE, stroke: ACCENT, width: 1.8 });
        body += F.rect(X(0), Y(h), w * s, h * s, { stroke: INK, width: 1.8 });
        pts.forEach(([x, y]) => { body += F.dot(X(x), Y(y), { r: 2.5, fill: ACCENT }); });
        return F.svg(w * s + 16, h * s + 16, body, { label: 'grid with shaded shape' });
    }

    /**
     * A square target of side s (drawn 140 px).  kind:
     *  'inCircle' inscribed circle shaded, 'outside' the part outside it shaded,
     *  'circle' circle of radius r at the center, 'quarter' quarter circle of radius r at corner A,
     *  'corners' quarter circles of radius r at all four corners, 'margin' points more than r from every side,
     *  'nearCenter' region closer to the center O than to corner A.
     */
    function squareFig(kind, s, r) {
        const P = 140, k = P / s, x0 = 34, y0 = 10, cx = x0 + P / 2, cy = y0 + P / 2;
        let body = '';
        const sq = (fill) => F.rect(x0, y0, P, P, { fill, stroke: INK, width: 1.8 });
        if (kind === 'inCircle') body += sq('#fff') + F.circle(cx, cy, P / 2, { fill: SHADE, stroke: INK, width: 1.4 });
        else if (kind === 'outside') body += sq(SHADE) + F.circle(cx, cy, P / 2, { fill: '#fff', stroke: INK, width: 1.4 });
        else if (kind === 'circle') body += sq('#fff') + F.circle(cx, cy, r * k, { fill: SHADE, stroke: INK, width: 1.4 });
        else if (kind === 'quarter') body += sq('#fff') + F.path(`M${x0} ${y0 + P}L${x0 + r * k} ${y0 + P}A${r * k} ${r * k} 0 0 0 ${x0} ${y0 + P - r * k}Z`, { fill: SHADE, stroke: INK, width: 1.4 });
        else if (kind === 'corners') {
            body += sq('#fff');
            const q = r * k;
            body += F.path(`M${x0} ${y0 + P}L${x0 + q} ${y0 + P}A${q} ${q} 0 0 0 ${x0} ${y0 + P - q}Z`, { fill: SHADE, stroke: INK, width: 1.2 });
            body += F.path(`M${x0 + P} ${y0 + P}L${x0 + P} ${y0 + P - q}A${q} ${q} 0 0 0 ${x0 + P - q} ${y0 + P}Z`, { fill: SHADE, stroke: INK, width: 1.2 });
            body += F.path(`M${x0 + P} ${y0}L${x0 + P - q} ${y0}A${q} ${q} 0 0 0 ${x0 + P} ${y0 + q}Z`, { fill: SHADE, stroke: INK, width: 1.2 });
            body += F.path(`M${x0} ${y0}L${x0} ${y0 + q}A${q} ${q} 0 0 0 ${x0 + q} ${y0}Z`, { fill: SHADE, stroke: INK, width: 1.2 });
            body += sq('none');
        } else if (kind === 'margin') {
            body += sq('#fff') + F.rect(x0 + r * k, y0 + r * k, P - 2 * r * k, P - 2 * r * k, { fill: SHADE, stroke: INK, width: 1.2, dash: '4 3' });
            body += F.line(x0, cy, x0 + r * k, cy, { stroke: ACCENT, width: 1.5 }) + F.text(x0 + r * k / 2, cy - 5, String(r), { size: 11, fill: ACCENT });
        } else if (kind === 'nearCorner') {
            body += sq('#fff') + F.poly([[x0, y0 + P], [x0 + P / 2, y0 + P], [x0, y0 + P / 2]], { fill: SHADE, stroke: INK, width: 1.2, dash: '4 3' });
            body += sq('none') + F.dot(cx, cy, { r: 3 }) + F.text(cx + 9, cy - 5, 'O', { size: 12, bold: true });
        } else if (kind === 'nearCenter') {
            body += sq(SHADE) + F.poly([[x0, y0 + P], [x0 + P / 2, y0 + P], [x0, y0 + P / 2]], { fill: '#fff', stroke: INK, width: 1.2, dash: '4 3' });
            body += sq('none') + F.dot(cx, cy, { r: 3 }) + F.text(cx + 9, cy - 5, 'O', { size: 12, bold: true });
        }
        if (['circle', 'quarter', 'corners'].includes(kind)) {
            const [ox, oy] = kind === 'circle' ? [cx, cy] : [x0, y0 + P];
            const [ex, ey] = kind === 'circle' ? [cx + r * k, cy] : F.polar(ox, oy, r * k, 45);
            body += F.line(ox, oy, ex, ey, { stroke: ACCENT, width: 1.6 }) + F.dot(ox, oy, { r: 2.5, fill: ACCENT });
            const [lx, ly] = kind === 'circle' ? [(ox + ex) / 2, cy - 5] : F.polar(ox, oy, r * k / 2, 45);
            body += F.text(lx + (kind === 'circle' ? 0 : -8), ly - (kind === 'circle' ? 0 : 4), String(r), { size: 11, fill: ACCENT, bold: true });
        }
        if (['quarter', 'nearCenter', 'nearCorner', 'corners'].includes(kind)) body += F.text(x0 - 9, y0 + P + 12, 'A', { size: 12, bold: true });
        body += F.text(x0 + P / 2, y0 + P + 16, String(s), { size: 12 }) + F.text(x0 + P + 12, y0 + P / 2 + 4, String(s), { size: 12, anchor: 'start' });
        return F.svg(P + x0 + 40, P + y0 + 24, body, { label: 'square target' });
    }

    /** Circular target of radius R (drawn 70 px) with a shape inside, shaded. */
    function circleFig(kind, Rr, a, showInner = true) {
        const cx = 80, cy = 80, P = 70, k = P / Rr;
        let body = F.circle(cx, cy, P, { fill: '#fff', stroke: INK, width: 1.8 });
        const poly = (n, start) => Array.from({ length: n }, (_, i) => F.polar(cx, cy, P, start + i * 360 / n));
        if (kind === 'square') body += F.poly(poly(4, 45), { fill: SHADE, stroke: INK, width: 1.4 });
        else if (kind === 'triangle') body += F.poly(poly(3, 90), { fill: SHADE, stroke: INK, width: 1.4 });
        else if (kind === 'hexagon') body += F.poly(poly(6, 0), { fill: SHADE, stroke: INK, width: 1.4 });
        else if (kind === 'inner') body += F.circle(cx, cy, a * k, { fill: SHADE, stroke: INK, width: 1.4 });
        else if (kind === 'square-in') { const h = a * k / 2; body += F.rect(cx - h, cy - h, 2 * h, 2 * h, { fill: SHADE, stroke: INK, width: 1.4 }); body += F.text(cx, cy + h + 13, String(a), { size: 11 }); }
        body += F.line(cx, cy, cx - P * Math.cos(Math.PI / 6), cy + P * Math.sin(Math.PI / 6), { stroke: ACCENT, width: 1.6 }) + F.dot(cx, cy, { r: 2.5, fill: ACCENT });
        body += F.text(cx - P * 0.48, cy + P * 0.25 + 14, String(Rr), { size: 11, fill: ACCENT, bold: true });
        if (kind === 'inner' && showInner) body += F.line(cx, cy, cx + a * k, cy, { stroke: INK, width: 1.2 }) + F.text(cx + a * k / 2, cy - 5, String(a), { size: 11, bold: true });
        return F.svg(160, 160, body, { label: 'circular target' });
    }

    /** A polygon (triangle or hexagon, side a) with its inscribed circle shaded. */
    function incircleFig(kind, a) {
        const cx = 80, cy = kind === 'triangle' ? 92 : 80;
        let body = '';
        if (kind === 'triangle') {
            const Rc = 74, pts = [90, 210, 330].map(t => F.polar(cx, cy, Rc, t));
            body += F.poly(pts, { fill: '#fff', stroke: INK, width: 1.8 }) + F.circle(cx, cy, Rc / 2, { fill: SHADE, stroke: INK, width: 1.4 });
            body += F.text((pts[1][0] + pts[2][0]) / 2, pts[1][1] + 15, String(a), { size: 12 });
            return F.svg(160, 156, body, { label: 'triangle with its inscribed circle' });
        }
        const Rc = 70, pts = [0, 60, 120, 180, 240, 300].map(t => F.polar(cx, cy, Rc, t));
        body += F.poly(pts, { fill: '#fff', stroke: INK, width: 1.8 }) + F.circle(cx, cy, Rc * Math.sqrt(3) / 2, { fill: SHADE, stroke: INK, width: 1.4 });
        body += F.text((pts[4][0] + pts[5][0]) / 2, pts[4][1] + 15, String(a), { size: 12 });
        return F.svg(160, 162, body, { label: 'hexagon with its inscribed circle' });
    }

    /** Concentric target with radii [r1, r2, r3]; ring `hot` (0 center, 1 middle, 2 outer) shaded. */
    function ringsFig(rs, hot) {
        const cx = 84, cy = 84, P = 76, k = P / rs[2];
        let body = '';
        [2, 1, 0].forEach(i => { body += F.circle(cx, cy, rs[i] * k, { fill: i === hot ? SHADE : '#fff', stroke: INK, width: 1.4 }); });
        body += F.line(cx, cy, cx + P, cy, { stroke: ACCENT, width: 1.4 }) + F.dot(cx, cy, { r: 2.5, fill: ACCENT });
        rs.forEach(r => { body += F.line(cx + r * k, cy - 4, cx + r * k, cy + 4, { stroke: ACCENT, width: 1.4 }) + F.text(cx + r * k - 6, cy - 5, String(r), { size: 11, fill: ACCENT, bold: true }); });
        return F.svg(176, 170, body, { label: 'target with rings' });
    }

    /** Segment AB of length L, with optional extra points [{x, t}] and a shaded part [a, b]. */
    function segFig(L, opt = {}) {
        const x0 = 24, x1 = 276, y = 34, X = v => x0 + (x1 - x0) * v / L;
        let body = '';
        if (opt.shade) opt.shade.forEach(([a, b]) => { body += F.line(X(a), y, X(b), y, { stroke: ACCENT, width: 6 }); });
        body += F.line(x0, y, x1, y, { width: 2 }) + F.dot(x0, y, { r: 3.5 }) + F.dot(x1, y, { r: 3.5 });
        body += F.text(x0, y - 12, 'A', { size: 12, bold: true }) + F.text(x1, y - 12, 'B', { size: 12, bold: true });
        (opt.points || []).forEach(p => { body += F.line(X(p.x), y - 6, X(p.x), y + 6, { width: 1.4 }) + F.text(X(p.x), y - 12, p.t, { size: 11, bold: true }); });
        body += F.text((x0 + x1) / 2, y + 22, opt.label || `length ${L}`, { size: 11 });
        return F.svg(300, 64, body, { label: 'segment' });
    }

    /** A cycle bar: parts [{len, t, fill}] laid end to end (lengths in the same unit). */
    function cycleBar(parts, unit) {
        const x0 = 10, W = 270, y = 16, h = 28, tot = sum(parts.map(p => p.len));
        let body = '', x = x0;
        parts.forEach(p => {
            const w = W * p.len / tot;
            body += F.rect(x, y, w, h, { fill: p.fill, stroke: INK, width: 1.2 });
            if (w > 26) body += F.text(x + w / 2, y + h / 2 + 4, p.t, { size: 10.5 });
            body += F.text(x + w / 2, y + h + 14, `${p.len} ${unit}`, { size: 10.5 });
            x += w;
        });
        return F.svg(290, 64, body, { label: 'time line' });
    }

    /** T×T square of two arrival times, with polygon(s) (time units) shaded. */
    function meetFig(T, polys, labels = ['first arrival', 'second arrival']) {
        const P = 130, x0 = 40, y0 = 10, k = P / T, X = x => x0 + x * k, Y = y => y0 + P - y * k;
        let body = F.rect(x0, y0, P, P, { fill: '#fff' });
        polys.forEach(pg => { body += F.poly(pg.map(([x, y]) => [X(x), Y(y)]), { fill: SHADE, stroke: ACCENT, width: 1.2 }); });
        body += F.rect(x0, y0, P, P, { stroke: INK, width: 1.8 });
        body += F.text(x0 - 6, Y(0) + 4, '0', { size: 11, anchor: 'end' }) + F.text(x0 - 6, Y(T) + 9, String(T), { size: 11, anchor: 'end' }) + F.text(X(T), Y(0) + 14, String(T), { size: 11 });
        body += F.text(x0 + P / 2, y0 + P + 26, labels[0], { size: 11 });
        body += `<text x="14" y="${y0 + P / 2}" text-anchor="middle" fill="${INK}" stroke="none" font-size="11" transform="rotate(-90 14 ${y0 + P / 2})">${labels[1]}</text>`;
        return F.svg(x0 + P + 16, y0 + P + 34, body, { label: 'square of arrival times' });
    }

    /** k angles, multiples of 15, each at least `min`, summing to 360. */
    function angles(rng, k, min = 45) {
        for (;;) {
            const a = Array.from({ length: k - 1 }, () => 15 * rng.int(min / 15, 12));
            const last = 360 - sum(a);
            if (last >= min && last <= 240) return [...a, last];
        }
    }
    const SPIN_COLS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

    const DART_THINGS = [
        { who: 'A dart', verb: 'lands at a random point on', board: 'square board' },
        { who: 'A raindrop', verb: 'falls at a random point on', board: 'square tile' },
        { who: 'A seed', verb: 'lands at a random point in', board: 'square garden bed' },
        { who: 'A beanbag', verb: 'lands at a random point on', board: 'square mat' },
    ];

    CA.register({
        id: 10,

        tutorial: [
            {
                h: 'When you cannot count outcomes, measure them',
                html: R`
                <p>Pick a number between 0 and 10 — not just a whole number, <em>any</em> number, like 3.7 or 6.2518…
                   There are infinitely many outcomes, so "favorable ÷ total" by counting makes no sense. Yet it is
                   obvious that a random number lands between 0 and 5 half of the time.</p>
                <p>The fix: replace <strong>counting</strong> with <strong>measuring</strong>. When a point is chosen at
                   random from a region, with no part of the region favored, the chance of landing in a piece is the
                   fraction of the region that piece takes up:</p>
                <div class="ca-formula">\[ P=\frac{\text{favorable length}}{\text{total length}}\quad\text{or}\quad\frac{\text{favorable area}}{\text{total area}}\quad\text{or}\quad\frac{\text{favorable angle}}{360^\circ} \]</div>
                <p>This is <strong>geometric probability</strong>. All the usual rules still hold: answers are between 0
                   and 1, and \(P(\text{not }A)=1-P(A)\).</p>
                <div class="ca-key"><strong>Key idea.</strong> "At random" here means <em>uniformly</em>: equal lengths
                   (or equal areas) are equally likely to be hit. A dart thrown by a beginner who always hits the board
                   somewhere is the classic model.</div>
                <div class="ca-tip">A single exact point has length 0, so it has probability 0. Landing <em>exactly</em> on a
                   boundary line never matters, so "less than" and "at most" give the same answer here.</div>`,
            },
            {
                h: 'Points on a segment',
                html: R`
                <p>A point is chosen at random on a number line from 0 to 10. What is the probability that it lies
                   between 2 and 5?</p>
                ${F.row(numLine(0, 10, { shade: [[2, 5]], points: [{ x: 2, t: 'C' }, { x: 5, t: 'D' }] }))}
                <p>The favorable piece has length \(5-2=3\) out of a total length 10: \(P=\frac{3}{10}\).</p>
                <p><strong>Conditions become pieces.</strong> "Within 1.5 of 7" means from 5.5 to 8.5 — length 3. "Closer to 0
                   than to 10" means less than 5 — length 5. Always turn the words into an interval first, and check it
                   doesn't run past the ends of the segment.</p>
                <div class="ca-warn"><strong>Clip at the ends.</strong> On a segment from 0 to 10, "within 3 of 8" is from 5 to
                   10 (not 11): length 5, so \(P=\frac{5}{10}=\frac12\), not \(\frac{6}{10}\).</div>
                <p><strong>Breaking a stick.</strong> A 12 cm stick is snapped at a random point. Both pieces are longer than
                   4 cm only if the break is between 4 and 8 cm from the left end: \(P=\frac{4}{12}=\frac13\).</p>`,
            },
            {
                h: 'Spinners with unequal sections',
                html: R`
                <p>When spinner sections are different sizes, the chance of each is its <strong>angle</strong> out of
                   \(360^\circ\).</p>
                ${F.row(angleSpinner([{ deg: 150, col: 'red', show: '150°' }, { deg: 90, col: 'blue', show: '90°' }, { deg: 120, col: 'green', show: '120°' }]))}
                <p>\(P(\text{red})=\frac{150}{360}=\frac{5}{12}\), \(P(\text{blue})=\frac{90}{360}=\frac14\),
                   \(P(\text{green})=\frac{120}{360}=\frac13\). Check: \(\frac{5}{12}+\frac{3}{12}+\frac{4}{12}=1\).</p>
                <p><strong>Backwards:</strong> if \(P(\text{yellow})=\frac{2}{9}\), the yellow angle is
                   \(\frac29\times360^\circ=80^\circ\).</p>
                <div class="ca-tip">Useful fractions of a turn: \(90^\circ=\frac14\), \(120^\circ=\frac13\),
                   \(60^\circ=\frac16\), \(45^\circ=\frac18\), \(30^\circ=\frac1{12}\), \(40^\circ=\frac19\).</div>
                <div class="ca-warn">Never count sections when they are not equal. A spinner with sections of 200°, 80° and 80°
                   has 3 sections, but \(P(\text{the big one})=\frac{200}{360}=\frac59\), not \(\frac13\).</div>`,
            },
            {
                h: 'Darts and areas',
                html: R`
                <p>A dart hits a square board of side 10 at a random point. A circle of radius 3 is painted in the middle.</p>
                ${F.row(squareFig('circle', 10, 3), squareFig('inCircle', 10))}
                <p>\(P(\text{circle})=\frac{\pi\times3^2}{10\times10}=\frac{9\pi}{100}\approx0.28\).</p>
                <p>If the circle just touches all four sides (radius 5), \(P=\frac{25\pi}{100}=\frac{\pi}{4}\approx0.785\) —
                   and that is true for <em>every</em> square with its inscribed circle, whatever the size, because both areas
                   scale together.</p>
                <div class="ca-key"><strong>Key idea.</strong> Probabilities with π in them are perfectly normal here. Leave
                   the answer "in terms of π" (like \(\frac{9\pi}{100}\)) unless a decimal is asked for.</div>
                <div class="ca-warn">Area uses the radius <em>squared</em>. Using the diameter instead of the radius makes
                   the answer 4 times too big; forgetting to square gives nonsense units.</div>`,
            },
            {
                h: 'Targets with rings',
                html: R`
                <p>An archery target has circles of radius 2, 4 and 6. An arrow hits the target at a random point. What is the
                   chance it lands in the middle ring (shaded)?</p>
                ${F.row(ringsFig([2, 4, 6], 1))}
                <p>Ring area \(=\pi\cdot4^2-\pi\cdot2^2=12\pi\). Whole target \(=\pi\cdot6^2=36\pi\). So
                   \(P=\frac{12\pi}{36\pi}=\frac13\). The \(\pi\)'s cancel — ring problems give ordinary fractions.</p>
                <p>Shortcut: \(P=\frac{4^2-2^2}{6^2}=\frac{12}{36}\). Work only with the squares of the radii.</p>
                <div class="ca-warn"><strong>Not \(\frac{2}{6}\)!</strong> The ring is 2 units wide out of a radius of 6, but
                   outer rings are much bigger than inner ones. Area grows with the <em>square</em> of the radius: the
                   bullseye here is only \(\frac{4}{36}=\frac19\) of the target.</div>`,
            },
            {
                h: 'Shaded regions on grids',
                html: R`
                <p>A point is chosen at random inside a 6 by 4 rectangle drawn on a grid. What is the probability it is inside the
                   shaded triangle?</p>
                ${F.row(gridPoly(6, 4, [[0, 0], [4, 0], [2, 3]]))}
                <p>The triangle has base 4 and height 3, so its area is \(\frac12\times4\times3=6\). The rectangle has area
                   24. \(P=\frac{6}{24}=\frac14\).</p>
                <div class="ca-tip"><strong>Box method.</strong> For a slanted triangle, draw the smallest rectangle around it
                   and subtract the right triangles in the corners. Or count: whole squares count 1, half squares count
                   \(\frac12\).</div>
                <p>For a board of squares with some shaded, simply count: 7 shaded out of 20 squares gives
                   \(P=\frac{7}{20}\) — each square has the same area, so the counting idea comes back.</p>`,
            },
            {
                h: 'Regions described by distance',
                html: R`
                <p>Many puzzles describe the favorable region in words. Draw it!</p>
                <ul>
                    <li><strong>Within 4 of corner A</strong> of a 10 by 10 square: a quarter circle of radius 4.
                        \(P=\frac{\frac14\pi\cdot4^2}{100}=\frac{4\pi}{100}=\frac{\pi}{25}\).</li>
                    <li><strong>More than 2 from every side</strong> of a 10 by 10 square: an inner 6 by 6 square.
                        \(P=\frac{36}{100}=\frac{9}{25}\).</li>
                    <li><strong>Closer to the center than to the edge</strong> of a circular dartboard of radius \(r\): the
                        points less than \(\frac r2\) from the center. \(P=\frac{\pi(r/2)^2}{\pi r^2}=\frac14\).</li>
                </ul>
                ${F.row(squareFig('quarter', 10, 4), squareFig('margin', 10, 2))}
                <div class="ca-tip">"Closer to P than to Q" is always split by the <strong>perpendicular bisector</strong> of
                   PQ — a straight line halfway between them.</div>`,
            },
            {
                h: 'Waiting times and meeting problems',
                html: R`
                <p>A bus comes every 12 minutes. You arrive at a random time. The chance you wait less than 5 minutes is the
                   chance you arrive in the last 5 minutes before a bus: \(\frac{5}{12}\).</p>
                ${F.row(cycleBar([{ len: 7, t: 'wait 5+ min', fill: '#fff' }, { len: 5, t: 'wait < 5', fill: HOT }], 'min'))}
                <p><strong>Two random times.</strong> Ana and Ben each arrive at a random time between 4:00 and 5:00, and each
                   waits 15 minutes for the other. Plot Ana's arrival (minutes after 4:00) across and Ben's up: every point of
                   the 60 by 60 square is equally likely. They meet when the times differ by at most 15 — the shaded band.</p>
                ${F.row(meetFig(60, [[[0, 0], [15, 0], [60, 45], [60, 60], [45, 60], [0, 15]]], ["Ana's time", "Ben's time"]))}
                <p>The two unshaded corner triangles each have legs 45, so together they make a \(45\times45\) square:
                   \(P(\text{meet})=1-\frac{45^2}{60^2}=1-\frac{9}{16}=\frac{7}{16}\).</p>
                <div class="ca-key"><strong>Key idea.</strong> Two random quantities → a point in a square. Any condition on
                   them becomes a region, and the probability is its share of the area.</div>`,
            },
        ],

        summary: [
            { topic: 'The rule', points: [
                R`\(P=\frac{\text{favorable measure}}{\text{total measure}}\): length, area or angle.`,
                'A single point (or line) has probability 0.',
            ] },
            { topic: 'Spinners & segments', points: [
                R`Spinner: \(\frac{\text{angle}}{360^\circ}\). Angle from a probability: \(P\times360^\circ\).`,
                'Segment: turn the words into an interval; clip it at the ends.',
            ] },
            { topic: 'Areas', points: [
                R`Circle in its square: \(\frac{\pi}{4}\). Rings: use \(r^2\) — the π cancels.`,
                'Grids: count squares or use ½ × base × height.',
            ] },
            { topic: 'Two random times', points: [
                'Plot them as a point in a square; shade the condition; compare areas.',
                R`Meeting with waits \(w\) in time \(T\): \(1-\left(\frac{T-w}{T}\right)^2\).`,
            ] },
        ],

        examples: [
            {
                title: 'A point on a segment',
                q: R`A point is chosen at random on a number line from 0 to 12. What is the probability that it is within 2 of the number 5?`,
                fig: numLine(0, 12, { shade: [[3, 7]], points: [{ x: 5, t: '5' }] }),
                steps: [
                    R`"Within 2 of 5" is the interval from 3 to 7, which fits inside 0 to 12.`,
                    R`Its length is \(7-3=4\) out of a total length of 12.`,
                    R`\(P=\frac{4}{12}=\frac13\).`,
                ],
                answer: R`\(\frac13\)`,
            },
            {
                title: 'Spinner with a missing angle',
                q: R`A spinner has a red section of 100°, a blue section of 140°, and the rest is green. What is the probability of landing on green?`,
                fig: angleSpinner([{ deg: 100, col: 'red', show: '100°' }, { deg: 140, col: 'blue', show: '140°' }, { deg: 120, col: 'green', show: '?' }]),
                steps: [
                    R`Green angle: \(360^\circ-100^\circ-140^\circ=120^\circ\).`,
                    R`\(P(\text{green})=\frac{120}{360}=\frac13\).`,
                ],
                answer: R`\(\frac13\)`,
            },
            {
                title: 'A circle on a square board',
                q: R`A square board has side 10. A circle of radius 3 is painted in the middle. A dart hits the board at a random point. Find the probability that it lands inside the circle, in terms of π.`,
                fig: squareFig('circle', 10, 3),
                steps: [
                    R`Circle area: \(\pi\times3^2=9\pi\).`,
                    R`Board area: \(10\times10=100\).`,
                    R`\(P=\frac{9\pi}{100}\approx0.28\).`,
                ],
                answer: R`\(\frac{9\pi}{100}\)`,
            },
            {
                title: 'The middle ring',
                q: R`A target has circles of radius 3, 5 and 7, all with the same center. An arrow hits the target at a random point. What is the probability it lands in the outer ring (between the circles of radius 5 and 7)?`,
                fig: ringsFig([3, 5, 7], 2),
                steps: [
                    R`Outer ring area: \(\pi(7^2-5^2)=24\pi\).`,
                    R`Whole target: \(\pi\times7^2=49\pi\).`,
                    R`\(P=\frac{24\pi}{49\pi}=\frac{24}{49}\).`,
                ],
                answer: R`\(\frac{24}{49}\)`,
            },
            {
                title: 'A triangle on a grid',
                q: R`A point is chosen at random inside the 6 by 4 rectangle. What is the probability that it lies in the shaded triangle?`,
                fig: gridPoly(6, 4, [[1, 0], [6, 2], [2, 4]]),
                steps: [
                    R`Box the triangle in the rectangle from \(x=1\) to \(x=6\), \(y=0\) to \(y=4\): area \(5\times4=20\).`,
                    R`Cut off three right triangles: \(\frac12\cdot5\cdot2=5\), \(\frac12\cdot4\cdot2=4\), \(\frac12\cdot1\cdot4=2\). Triangle area \(=20-11=9\).`,
                    R`\(P=\frac{9}{24}=\frac38\).`,
                ],
                answer: R`\(\frac38\)`,
            },
            {
                title: 'Meeting at the library',
                q: R`Two friends each arrive at the library at a random time between 3:00 and 3:30. Each waits 10 minutes for the other and then leaves. What is the probability that they meet?`,
                fig: meetFig(30, [[[0, 0], [10, 0], [30, 20], [30, 30], [20, 30], [0, 10]]]),
                steps: [
                    R`Plot the two arrival times (minutes after 3:00) as a point in a 30 by 30 square: area 900.`,
                    R`They miss when the times differ by more than 10: two corner triangles with legs 20, total area \(20\times20=400\).`,
                    R`\(P(\text{meet})=1-\frac{400}{900}=\frac{5}{9}\).`,
                ],
                answer: R`\(\frac59\)`,
            },
        ],

        practice: [
            {
                id: 'segment-basic', name: 'A point on a segment', level: 1,
                gen(rng) {
                    const L = rng.pick([6, 8, 10, 12, 15, 16, 18, 20, 24, 30]), c = rng.int(0, L - 2), d = rng.int(c + 1, Math.min(L, c + Math.ceil(L * 0.8)));
                    if (c === 0 && d === L) return this.gen(rng);
                    const kind = rng.int(0, 2);
                    if (kind === 2) {
                        const p = rng.int(1, L - 1), w = rng.int(1, Math.max(1, Math.floor(L / 4)));
                        const a = Math.max(0, p - w), b = Math.min(L, p + w);
                        return mk(R`A point is chosen at random on a number line from 0 to ${L}. What is the probability that it is within ${w} of the number ${p}?`, CA.frac(b - a, L),
                            R`"Within ${w} of ${p}" is from ${a} to ${b}${a !== p - w || b !== p + w ? ' (clipped at the end of the line)' : ''}: length ${b - a}. \(P=${frEq(b - a, L)}\).`,
                            { t: 'within', L, p, w }, numLine(0, L, { points: [{ x: p, t: String(p) }] }));
                    }
                    const not = kind === 1;
                    return mk(R`A point is chosen at random on segment AB, which runs from 0 to ${L} on a number line. C is at ${c} and D is at ${d}. What is the probability that the point is ${not ? '<em>not</em> ' : ''}on CD?`,
                        CA.frac(not ? L - (d - c) : d - c, L),
                        R`CD has length \(${d}-${c}=${d - c}\) out of ${L}.${not ? R` Not on CD: \(${L}-${d - c}=${L - d + c}\).` : ''} \(P=${frEq(not ? L - d + c : d - c, L)}\).`,
                        { t: 'cd', L, c, d, not }, numLine(0, L, { shade: [[c, d]], points: [{ x: 0, t: 'A' }, { x: L, t: 'B' }, { x: c, t: c === 0 ? 'A=C' : 'C' }, { x: d, t: d === L ? 'D=B' : 'D' }].filter((p, i) => !(i === 0 && c === 0) && !(i === 1 && d === L)) }));
                },
            },
            {
                id: 'spinner-angles', name: 'Spinners with angles', level: 1,
                gen(rng) {
                    const k = rng.int(3, 4), degs = angles(rng, k), cols = rng.sample(SPIN_COLS, k);
                    const secs = degs.map((deg, i) => ({ deg, col: cols[i], show: `${deg}°` }));
                    const kind = rng.int(0, 2), i = rng.int(0, k - 1), j = (i + 1 + rng.int(0, k - 2)) % k;
                    let w, a;
                    if (kind === 0) { w = cols[i]; a = degs[i]; }
                    else if (kind === 1) { w = `${cols[i]} or ${cols[j]}`; a = degs[i] + degs[j]; }
                    else { w = `not ${cols[i]}`; a = 360 - degs[i]; }
                    return mk(R`The spinner is spun once. What is the probability that it ${kind === 2 ? `does not land on ${cols[i]}` : `lands on ${w}`}?`, CA.frac(a, 360),
                        R`${kind === 1 ? R`Angle: \(${degs[i]}^\circ+${degs[j]}^\circ=${a}^\circ\). ` : kind === 2 ? R`Angle: \(360^\circ-${degs[i]}^\circ=${a}^\circ\). ` : ''}\(P=\frac{${a}}{360}=${fr(a, 360)}\).`,
                        { t: 'spin', degs, a }, angleSpinner(secs));
                },
            },
            {
                id: 'grid-shaded', name: 'Shaded squares on a board', level: 1,
                gen(rng) {
                    const rows = rng.int(3, 6), cols = rng.int(4, 8), n = rows * cols, k = rng.int(2, n - 2);
                    const cells = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push(`${r},${c}`);
                    const sh = new Set(rng.sample(cells, k));
                    const not = rng.bool(0.3), t = rng.pick(DART_THINGS);
                    return mk(R`${t.who} ${t.verb} the rectangular board made of equal squares. What is the probability that it lands on ${not ? 'an unshaded' : 'a shaded'} square?`,
                        CA.frac(not ? n - k : k, n), R`All ${n} squares have the same area; ${not ? n - k : k} are ${not ? 'unshaded' : 'shaded'}. \(P=${frEq(not ? n - k : k, n)}\).`,
                        { t: 'grid', rows, cols, k, not }, gridCells(rows, cols, sh));
                },
            },
            {
                id: 'random-number', name: 'A random number in an interval', level: 1,
                gen(rng) {
                    const a = rng.int(0, 20), L = rng.pick([5, 8, 10, 12, 15, 20, 25, 30, 40]), b = a + L;
                    const kind = rng.int(0, 3);
                    if (kind === 0) { const c = rng.int(a + 1, b - 1), gt = rng.bool(); const f = gt ? b - c : c - a;
                        return mk(R`A number \(x\) is chosen at random from ${a} to ${b} (any value, not just whole numbers). What is the probability that \(x ${gt ? '>' : '<'} ${c}\)?`, CA.frac(f, L), R`The favorable part runs from ${gt ? c : a} to ${gt ? b : c}: length ${f} out of ${L}. \(P=${frEq(f, L)}\).`, { t: 'cmp', a, b, c, gt }); }
                    if (kind === 1) { const n = rng.int(a + 1, b - 1);
                        return mk(R`A number is chosen at random from ${a} to ${b} (any value). What is the probability that it rounds to ${n} when rounded to the nearest whole number?`, CA.frac(1, L), R`It must be between ${n - 0.5} and ${n + 0.5}, length 1 out of ${L}. \(P=${fr(1, L)}\).`, { t: 'round', a, b, n }); }
                    if (kind === 2) { const c = rng.int(a + 1, b - 2), e = rng.int(c + 1, b - 1);
                        return mk(R`A number is chosen at random from ${a} to ${b} (any value). What is the probability that it is between ${c} and ${e}?`, CA.frac(e - c, L), R`Length \(${e}-${c}=${e - c}\) out of \(${b}-${a}=${L}\). \(P=${frEq(e - c, L)}\).`, { t: 'between', a, b, c, e }); }
                    const pnt = rng.int(a + 1, b - 1), cut2 = pnt + b - 2 * a; // closer to pnt than to b ⇔ x < (pnt + b) / 2
                    return mk(R`A number \(x\) is chosen at random from ${a} to ${b} (any value). What is the probability that \(x\) is closer to ${pnt} than to ${b}?`, CA.frac(cut2, 2 * L),
                        R`Halfway between ${pnt} and ${b} is \(${(pnt + b) / 2}\); \(x\) must be below it. Length \(${(pnt + b) / 2}-${a}=${(pnt + b) / 2 - a}\) out of ${L}. \(P=${fr(cut2, 2 * L)}\).`, { t: 'closer', a, b, pnt });
                },
            },
            {
                id: 'spinner-missing', name: 'Spinners: find the angle or the missing part', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const k = rng.int(3, 4), degs = angles(rng, k), cols = rng.sample(SPIN_COLS, k), i = rng.int(0, k - 1);
                        const secs = degs.map((deg, t) => ({ deg, col: cols[t], show: t === i ? '?' : `${deg}°` }));
                        const known = degs.filter((_, t) => t !== i);
                        return mk(R`The ${cols[i]} angle of this spinner is not marked. What is the probability that the spinner lands on ${cols[i]}?`, CA.frac(degs[i], 360),
                            R`${cap(cols[i])}: \(360^\circ-${known.map(x => `${x}^\\circ`).join('-')}=${degs[i]}^\circ\). \(P=${frEq(degs[i], 360)}\).`, { t: 'missingP', degs, i }, angleSpinner(secs));
                    }
                    if (kind === 1) {
                        let n, d; do { d = rng.pick([3, 4, 5, 6, 8, 9, 10, 12, 18, 20, 24]); n = rng.int(1, d - 1); } while (CA.gcd(n, d) !== 1 || (360 * n) % d || 360 * n / d > 300);
                        const col = rng.pick(SPIN_COLS);
                        return mk(R`The probability that a spinner lands on ${col} is \(${fr(n, d)}\). What is the angle of the ${col} section, in degrees?`, CA.num(360 * n / d, '°'),
                            R`\(${fr(n, d)}\times360^\circ=${360 * n / d}^\circ\).`, { t: 'angle', n, d });
                    }
                    // two angles given, a probability given, find the last angle
                    const degs = angles(rng, 4), cols = rng.sample(SPIN_COLS, 4);
                    const [n3, d3] = CA.reduce(degs[2], 360);
                    const secs = degs.map((deg, t) => ({ deg, col: cols[t], show: t < 2 ? `${deg}°` : '?' }));
                    return mk(R`On this spinner, the ${cols[0]} and ${cols[1]} angles are shown. The probability of landing on ${cols[2]} is \(${fr(n3, d3)}\). What is the angle of the ${cols[3]} section, in degrees?`, CA.num(degs[3], '°'),
                        R`${cap(cols[2])}: \(${fr(n3, d3)}\times360^\circ=${degs[2]}^\circ\). ${cap(cols[3])}: \(360^\circ-${degs[0]}^\circ-${degs[1]}^\circ-${degs[2]}^\circ=${degs[3]}^\circ\).`, { t: 'last', degs }, angleSpinner(secs));
                },
            },
            {
                id: 'circle-square', name: 'Circles and squares (answers with π)', level: 2,
                gen(rng) {
                    const t = rng.pick(DART_THINGS), kind = rng.int(0, 4);
                    const intro = (s) => `${t.who} ${t.verb} a ${t.board} of side ${s}.`;
                    if (kind === 0) {
                        const s = rng.int(4, 20), r = rng.int(1, Math.floor((s - 1) / 2));
                        const [n, d] = [r * r, s * s];
                        return mk(R`${intro(s)} A circle of radius ${r} is drawn in the middle. What is the probability that it lands inside the circle?`,
                            mcTex(rng, piT(n, d), [piT(r, d), piT(4 * n, d), piT(n, 4 * d), fr(n, d), piT(2 * r, d)]),
                            R`\(P=\frac{\pi\cdot${r}^2}{${s}^2}=${piT(n, d)}\).`, { t: 'circle', s, r }, squareFig('circle', s, r));
                    }
                    if (kind === 1) {
                        const s = rng.int(4, 20), out = rng.bool();
                        return mk(R`${intro(s)} The largest possible circle is drawn inside it (touching all four sides). What is the probability that it lands ${out ? '<em>outside</em>' : 'inside'} the circle?`,
                            out ? mcTex(rng, oneMinusPi(1, 4), [piT(1, 4), oneMinusPi(1, 2), oneMinusPi(1, 1), piT(1, 2)]) : mcTex(rng, piT(1, 4), [piT(1, 2), piT(1, 1), oneMinusPi(1, 4), piT(1, 8)]),
                            R`The radius is \(${s / 2}\), so \(P(\text{inside})=\frac{\pi(${s / 2})^2}{${s}^2}=\frac{\pi}{4}\).${out ? R` Outside: \(1-\frac{\pi}{4}=\frac{4-\pi}{4}\).` : ''}`, { t: out ? 'out' : 'in', s }, squareFig(out ? 'outside' : 'inCircle', s));
                    }
                    if (kind === 2) {
                        const s = rng.int(4, 16), r = rng.int(Math.ceil(s / 4), s);
                        return mk(R`${intro(s)} A quarter circle of radius ${r} is drawn with its center at corner A. What is the probability that it lands inside the quarter circle?`,
                            mcTex(rng, piT(r * r, 4 * s * s), [piT(r * r, s * s), piT(r * r, 2 * s * s), piT(r, 4 * s * s), piT(r * r, 4 * s)]),
                            R`Quarter circle area: \(\frac14\pi\cdot${r}^2=${piT(r * r, 4)}\). \(P=\frac{${piT(r * r, 4)}}{${s * s}}=${piT(r * r, 4 * s * s)}\).`, { t: 'quarter', s, r }, squareFig('quarter', s, r));
                    }
                    if (kind === 3) {
                        const s = rng.pick([6, 8, 10, 12, 14, 16, 20]), r = rng.int(1, s / 2);
                        return mk(R`${intro(s)} A quarter circle of radius ${r} is drawn at each of the four corners. What is the probability that it lands in one of the four shaded quarter circles?`,
                            mcTex(rng, piT(r * r, s * s), [piT(r * r, 4 * s * s), piT(r * r, 2 * s * s), piT(r, s * s), oneMinusPi(r * r, s * s)]),
                            R`Four quarter circles make one whole circle of radius ${r}: area \(${piT(r * r, 1)}\). \(P=${piT(r * r, s * s)}\).`, { t: 'corners', s, r }, squareFig('corners', s, r));
                    }
                    // a square inside a circular board
                    const Rr = rng.int(3, 12), a = rng.int(Math.max(2, Math.ceil(Rr / 2)), Math.floor(Rr * Math.SQRT2) - 1);
                    const C = rng.pick(['A circular dartboard', 'A round rug', 'A circular pond', 'A round table top']);
                    return mk(R`${C} has radius ${Rr}. A square of side ${a} is drawn at its center. Something lands at a random point on the circle. What is the probability that it lands inside the square?`,
                        mcTex(rng, overPi(a * a, Rr * Rr), [overPi(a, Rr * Rr), overPi(a * a, 2 * Rr * Rr), piT(a * a, Rr * Rr), overPi(a * a, 4 * Rr * Rr)]),
                        R`Square: \(${a}^2=${a * a}\). Circle: \(\pi\cdot${Rr}^2=${piT(Rr * Rr, 1)}\). \(P=${overPi(a * a, Rr * Rr)}\).`, { t: 'sqInCircle', Rr, a }, circleFig('square-in', Rr, a));
                },
            },
            {
                id: 'rings', name: 'Target rings', level: 2,
                gen(rng) {
                    let rs; do { rs = [rng.int(1, 6), rng.int(2, 9), rng.int(3, 12)]; } while (!(rs[0] < rs[1] && rs[1] < rs[2]) || rs[0] * 5 < rs[2] || (rs[1] - rs[0]) * 5 < rs[2] || (rs[2] - rs[1]) * 5 < rs[2]);
                    const hot = rng.int(0, 2), inner = hot === 0 ? 0 : rs[hot - 1], outer = rs[hot];
                    const f = outer * outer - inner * inner, tot = rs[2] * rs[2];
                    const where = ['the shaded bullseye (the inner circle)', 'the shaded middle ring', 'the shaded outer ring'][hot];
                    const C = rng.pick(['An archery target', 'A dartboard', 'A carnival target', 'A painted target']);
                    return mk(R`${C} has circles of radius ${rs[0]}, ${rs[1]} and ${rs[2]} with the same center. A shot hits the target at a random point. What is the probability that it lands in ${where}?`,
                        CA.frac(f, tot), R`${hot === 0 ? R`Bullseye: \(\pi\cdot${rs[0]}^2\)` : R`Ring: \(\pi(${outer}^2-${inner}^2)=${f}\pi\)`}; target: \(${tot}\pi\). The π cancels: \(P=${frEq(f, tot)}\).`,
                        { t: 'rings', rs, hot }, ringsFig(rs, hot));
                },
            },
            {
                id: 'grid-shape', name: 'Shapes on a grid', level: 2,
                gen(rng) {
                    const w = rng.int(4, 8), h = rng.int(3, 6);
                    let pts, area2;
                    if (rng.bool(0.65)) {
                        for (;;) {
                            pts = [[rng.int(0, w), rng.int(0, h)], [rng.int(0, w), rng.int(0, h)], [rng.int(0, w), rng.int(0, h)]];
                            area2 = Math.abs((pts[1][0] - pts[0][0]) * (pts[2][1] - pts[0][1]) - (pts[2][0] - pts[0][0]) * (pts[1][1] - pts[0][1]));
                            if (area2 >= 4 && area2 < 2 * w * h) break;
                        }
                    } else { // trapezoid with horizontal parallel sides
                        const y1 = rng.int(0, h - 2), y2 = rng.int(y1 + 1, h);
                        const a1 = rng.int(0, w - 1), b1 = rng.int(a1 + 1, w), a2 = rng.int(0, w - 1), b2 = rng.int(a2 + 1, w);
                        pts = [[a1, y1], [b1, y1], [b2, y2], [a2, y2]];
                        area2 = ((b1 - a1) + (b2 - a2)) * (y2 - y1);
                        if (area2 >= 2 * w * h) return this.gen(rng);
                    }
                    const sh = pts.length === 3 ? 'triangle' : 'trapezoid';
                    return mk(R`A point is chosen at random inside the ${w} by ${h} rectangle. What is the probability that it lies inside the shaded ${sh}?`,
                        CA.frac(area2, 2 * w * h),
                        R`${sh === 'triangle' ? 'Triangle (box method or ½ × base × height)' : 'Trapezoid (½ × sum of parallel sides × height)'}: area \(=${area2 % 2 ? `${(area2 - 1) / 2}\\tfrac12` : area2 / 2}\); rectangle \(=${w * h}\). \(P=${fr(area2, 2 * w * h)}\).`,
                        { t: 'poly', w, h, pts }, gridPoly(w, h, pts));
                },
            },
            {
                id: 'segment-condition', name: 'Breaking a stick, choosing a point', level: 2,
                gen(rng) {
                    const L = rng.pick([6, 8, 10, 12, 15, 18, 20, 24, 30, 36]), kind = rng.int(0, 4);
                    const thing = rng.pick([['stick', 'snapped'], ['ribbon', 'cut'], ['rope', 'cut'], ['strip of paper', 'torn']]);
                    if (kind === 0) {
                        const d = rng.int(1, Math.floor((L - 1) / 2));
                        return mk(R`A ${L} cm ${thing[0]} is ${thing[1]} at a random point. What is the probability that both pieces are longer than ${d} cm?`, CA.frac(L - 2 * d, L),
                            R`The cut must be more than ${d} cm from each end: between ${d} and ${L - d}, length ${L - 2 * d}. \(P=${frEq(L - 2 * d, L)}\).`, { t: 'both', L, d }, segFig(L, { shade: [[d, L - d]], label: `${L} cm` }));
                    }
                    if (kind === 1) {
                        const d = rng.int(1, Math.floor((L - 1) / 2));
                        return mk(R`A ${L} cm ${thing[0]} is ${thing[1]} at a random point. What is the probability that the shorter piece is less than ${d} cm long?`, CA.frac(2 * d, L),
                            R`The cut must be within ${d} cm of either end: two pieces of length ${d}. \(P=\frac{${2 * d}}{${L}}=${fr(2 * d, L)}\).`, { t: 'short', L, d }, segFig(L, { shade: [[0, d], [L - d, L]], label: `${L} cm` }));
                    }
                    if (kind === 2) {
                        const k = rng.int(2, 5);
                        return mk(R`A point P is chosen at random on a segment AB of length ${L}. What is the probability that AP is more than ${k} times as long as PB?`, CA.frac(1, k + 1),
                            R`AP > ${k}·PB means P is in the last \(\frac{1}{${k + 1}}\) of the segment (beyond \(${fr(k * L, k + 1)}\) from A). \(P=${fr(1, k + 1)}\).`, { t: 'ratio', L, k }, segFig(L));
                    }
                    if (kind === 3) {
                        const k = rng.int(2, 5);
                        return mk(R`A ${L} cm ${thing[0]} is ${thing[1]} at a random point. What is the probability that the longer piece is at least ${k} times as long as the shorter piece?`, CA.frac(2, k + 1),
                            R`The shorter piece must be at most \(\frac{1}{${k + 1}}\) of the whole, so the cut is within \(${fr(L, k + 1)}\) cm of an end — two such pieces. \(P=\frac{2}{${k + 1}}=${fr(2, k + 1)}\).`, { t: 'longer', L, k }, segFig(L, { label: `${L} cm` }));
                    }
                    const m4 = rng.pick([2, 3, 4]);
                    return mk(R`M is the midpoint of segment AB, which has length ${L}. A point P is chosen at random on AB. What is the probability that P is closer to ${m4 === 2 ? 'A' : 'M'} than to ${m4 === 2 ? 'M' : 'B'}?`, m4 === 2 ? CA.frac(1, 4) : CA.frac(3, 4),
                        m4 === 2 ? R`Closer to A than to M: the first quarter of AB (up to ${L / 4}). \(P=\frac14\).` : R`Halfway between M and B is at \(\frac34\) of AB; P must be before it. \(P=\frac34\).`,
                        { t: 'mid', L, toA: m4 === 2 }, segFig(L, { points: [{ x: L / 2, t: 'M' }] }));
                },
            },
            {
                id: 'waiting', name: 'Waiting for buses and traffic lights', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2), nm = rng.pick(NAMES);
                    if (kind === 0) {
                        const T = rng.pick([8, 10, 12, 15, 20, 24, 30]), w = rng.int(1, T - 1), less = rng.bool();
                        const veh = rng.pick(['A bus', 'A train', 'A shuttle', 'A ferry']);
                        return mk(R`${veh} comes exactly every ${T} minutes. ${nm} arrives at the stop at a random time. What is the probability that ${nm} waits ${less ? 'less' : 'more'} than ${w} minutes?`, CA.frac(less ? w : T - w, T),
                            R`${less ? `Only arrivals in the last ${w} minutes before ${veh.toLowerCase().replace(/^an? /, 'the ')} work` : `Arrivals in the first ${T - w} minutes after a departure work`}: \(P=${frEq(less ? w : T - w, T)}\).`, { t: 'bus', T, w, less },
                            cycleBar([{ len: T - w, t: less ? 'wait > ' + w : 'wait > ' + w, fill: less ? '#fff' : HOT }, { len: w, t: 'wait < ' + w, fill: less ? HOT : '#fff' }], 'min'));
                    }
                    if (kind === 1) {
                        const g = 5 * rng.int(4, 12), y = 5 * rng.int(1, 2), r = 5 * rng.int(3, 10), T = g + y + r;
                        const ask = rng.pick([['red', r], ['green', g], ['yellow or red', y + r], ['not green', y + r]]);
                        return mk(R`A traffic light is green for ${g} seconds, yellow for ${y} seconds and red for ${r} seconds, over and over. A car arrives at a random time. What is the probability that the light is ${ask[0]}?`, CA.frac(ask[1], T),
                            R`One cycle lasts \(${g}+${y}+${r}=${T}\) seconds; ${ask[0]} takes ${ask[1]} of them. \(P=${frEq(ask[1], T)}\).`, { t: 'light', g, y, r, w: ask[0] },
                            cycleBar([{ len: g, t: 'green', fill: FILLS.green }, { len: y, t: 'yellow', fill: FILLS.yellow }, { len: r, t: 'red', fill: FILLS.red }], 's'));
                    }
                    const T = rng.pick([20, 30, 40, 45, 60]), dep = rng.int(5, T - 5), h = rng.int(6, 9);
                    const mm = x => `${h + Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;
                    return mk(R`${nm} arrives at the station at a random time between ${mm(0)} and ${mm(T)}. The train leaves at ${mm(dep)}. What is the probability that ${nm} catches the train?`, CA.frac(dep, T),
                        R`${nm} must arrive in the first ${dep} of the ${T} minutes. \(P=${frEq(dep, T)}\).`, { t: 'train', T, dep });
                },
            },
            {
                id: 'distance-region', name: 'Regions described by distance', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 4), t = rng.pick(DART_THINGS);
                    if (kind === 0) {
                        const s = rng.pick([4, 6, 8, 10, 12, 16, 20]), d = rng.int(1, s / 2 - 1);
                        const f = (s - 2 * d) ** 2;
                        return mk(R`${t.who} ${t.verb} a ${t.board} of side ${s}. What is the probability that it lands more than ${d} away from every edge?`, CA.frac(f, s * s),
                            R`The safe points form a square of side \(${s}-2\times${d}=${s - 2 * d}\). \(P=\frac{${s - 2 * d}^2}{${s}^2}=${frEq(f, s * s)}\).`, { t: 'margin', s, d, tp: 'dr-margin' }, squareFig('margin', s, d));
                    }
                    if (kind === 1) {
                        const s = rng.int(4, 16), d = rng.int(Math.ceil(s / 4), s - 1), far = rng.bool(0.4);
                        const right = far ? oneMinusPi(d * d, 4 * s * s) : piT(d * d, 4 * s * s);
                        return mk(R`${t.who} ${t.verb} a ${t.board} of side ${s}. What is the probability that it lands ${far ? 'more' : 'less'} than ${d} away from corner A?`,
                            mcTex(rng, right, far ? [piT(d * d, 4 * s * s), oneMinusPi(d * d, s * s), oneMinusPi(d, 4 * s * s)] : [piT(d * d, s * s), piT(d, 4 * s * s), oneMinusPi(d * d, 4 * s * s), piT(d * d, 2 * s * s)]),
                            R`Points within ${d} of A form a quarter circle: area \(\frac14\pi\cdot${d}^2\). So \(P(\text{near})=${piT(d * d, 4 * s * s)}\)${far ? R` and \(P(\text{far})=${oneMinusPi(d * d, 4 * s * s)}\)` : ''}.`, { t: 'corner', s, d, far, tp: 'dr-corner' }, squareFig('quarter', s, d));
                    }
                    if (kind === 2) {
                        const Rr = rng.int(4, 12), d = rng.int(1, Rr - 1), edge = rng.bool();
                        const C = rng.pick(['A circular dartboard', 'A round pond', 'A circular rug', 'A round pizza']);
                        const inner = edge ? Rr - d : d;
                        return mk(R`${C} has radius ${Rr}. A point is chosen at random on it. What is the probability that the point is ${edge ? `more than ${d} from the edge` : `within ${d} of the center`}?`, CA.frac(inner * inner, Rr * Rr),
                            R`The favorable points form a circle of radius ${inner}. \(P=\frac{\pi\cdot${inner}^2}{\pi\cdot${Rr}^2}=${frEq(inner * inner, Rr * Rr)}\).`, { t: 'disc', Rr, d, edge, tp: 'dr-disc' }, circleFig('inner', Rr, inner));
                    }
                    if (kind === 3) {
                        const Rr = rng.int(4, 12), k = rng.int(2, 4);
                        const C = rng.pick(['A circular dartboard', 'A round table', 'A circular garden']);
                        // closer to center than to edge scaled: distance to center < (1/k) * distance to edge?  Use: closer to center than to edge (k=1 case) or "at least k times as far from the edge as from the center"
                        const frac1 = [1, (k + 1) * (k + 1)];
                        return mk(R`${C} has radius ${Rr}. A point is chosen at random on it. What is the probability that the point is at least ${k} times as far from the edge as it is from the center?`, CA.frac(...frac1),
                            R`If the point is \(x\) from the center, it is \(${Rr}-x\) from the edge. We need \(${Rr}-x\ge${k}x\), so \(x\le${fr(Rr, k + 1)}\) — a circle with \(\frac{1}{${k + 1}}\) of the radius. \(P=\left(\frac{1}{${k + 1}}\right)^2=${fr(1, (k + 1) ** 2)}\).`, { t: 'ratio', Rr, k, tp: 'dr-disc' }, circleFig('inner', Rr, Rr / (k + 1), false));
                    }
                    const s = rng.pick([4, 6, 8, 10, 12]), nearO = rng.bool();
                    return mk(R`A point is chosen at random inside a square of side ${s} with center O. What is the probability that it is closer to ${nearO ? 'O than to corner A' : 'corner A than to O'}?`, CA.frac(nearO ? 7 : 1, 8),
                        R`The perpendicular bisector of AO cuts off a right triangle at A with legs \(${s / 2}\): area \(\frac12\cdot${s / 2}\cdot${s / 2}=${s * s / 8}\), which is \(\frac18\) of the square. ${nearO ? R`\(P=1-\frac18=\frac78\).` : R`\(P=\frac18\).`}`, { t: 'bisector', s, nearO, tp: 'dr-bis' }, squareFig(nearO ? 'nearCenter' : 'nearCorner', s));
                },
            },
            {
                id: 'meeting', name: 'Two random times', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3), [a, b] = rng.sample(NAMES, 2);
                    const T = rng.pick([20, 30, 40, 60, 90, 120]);
                    if (kind === 0) {
                        const w = rng.pick([5, 10, 15, 20, 30].filter(x => x < T));
                        const miss = (T - w) ** 2;
                        return mk(R`${a} and ${b} each arrive at a café at a random time during the same ${T}-minute period. Each waits ${w} minutes for the other, then leaves. What is the probability that they meet?`, CA.frac(T * T - miss, T * T),
                            R`In the ${T} by ${T} square of arrival times, they miss when the times differ by more than ${w}: two triangles with legs ${T - w}, together \(${T - w}^2=${miss}\). \(P=1-${fr(miss, T * T)}=${fr(T * T - miss, T * T)}\).`, { tp: 'mt-meet', t: 'meet', T, w },
                            meetFig(T, [[[0, 0], [w, 0], [T, T - w], [T, T], [T - w, T], [0, w]]], [`${a}'s time`, `${b}'s time`]));
                    }
                    if (kind === 1) {
                        const w1 = rng.pick([5, 10, 15, 20].filter(x => x < T)), w2 = rng.pick([5, 10, 15, 20, 30].filter(x => x < T && x !== w1));
                        const miss2 = (T - w1) ** 2 + (T - w2) ** 2; // twice the missing area
                        return mk(R`${a} and ${b} each arrive at random times in the same ${T}-minute period. ${a} will wait ${w1} minutes for ${b}, but ${b} will wait ${w2} minutes for ${a}. What is the probability that they meet?`, CA.frac(2 * T * T - miss2, 2 * T * T),
                            R`If ${a} comes first they meet when ${b} is less than ${w1} minutes later; if ${b} comes first, when ${a} is less than ${w2} later. The missing corners have areas \(\frac12\cdot${T - w1}^2\) and \(\frac12\cdot${T - w2}^2\). \(P=1-\frac{${(T - w1) ** 2}+${(T - w2) ** 2}}{2\cdot${T * T}}=${fr(2 * T * T - miss2, 2 * T * T)}\).`, { tp: 'mt-meet2', t: 'meet2', T, w1, w2 },
                            meetFig(T, [[[0, 0], [w2, 0], [T, T - w2], [T, T], [T - w1, T], [0, w1]]], [`${a}'s time`, `${b}'s time`]));
                    }
                    if (kind === 2) {
                        const k = rng.pick([5, 10, 15, 20, 30].filter(x => x < T));
                        return mk(R`${a} and ${b} each arrive at a random time during the same ${T}-minute period. What is the probability that ${a} arrives at least ${k} minutes before ${b}?`, CA.frac((T - k) ** 2, 2 * T * T),
                            R`With ${a}'s time across and ${b}'s up, we need ${b}'s time \(\ge\) ${a}'s time \(+\,${k}\): a triangle with legs ${T - k}, area \(\frac12\cdot${T - k}^2\). \(P=\frac{${(T - k) ** 2}}{2\cdot${T * T}}=${fr((T - k) ** 2, 2 * T * T)}\).`, { tp: 'mt-before', t: 'before', T, k },
                            meetFig(T, [[[0, k], [0, T], [T - k, T]]], [`${a}'s time`, `${b}'s time`]));
                    }
                    const n = rng.pick([2, 4, 6, 8, 10]), c = rng.int(Math.ceil(n / 2), 2 * n - Math.ceil(n / 2));
                    const below = c <= n ? [c * c, 2 * n * n] : [2 * n * n - (2 * n - c) ** 2, 2 * n * n];
                    const poly = c <= n ? [[0, 0], [c, 0], [0, c]] : [[0, 0], [n, 0], [n, c - n], [c - n, n], [0, n]];
                    return mk(R`Two numbers \(x\) and \(y\) are each chosen at random from 0 to ${n} (any values). What is the probability that \(x+y<${c}\)?`, CA.frac(...below),
                        c <= n ? R`The region \(x+y<${c}\) is a triangle with legs ${c}: area \(\frac12\cdot${c}^2\). The square has area ${n * n}. \(P=\frac{${c * c}}{2\cdot${n * n}}=${fr(...below)}\).`
                            : R`The region \(x+y\ge${c}\) is a corner triangle with legs \(${2 * n - c}\), area \(\frac12\cdot${2 * n - c}^2\). \(P=1-\frac{${(2 * n - c) ** 2}}{2\cdot${n * n}}=${fr(...below)}\).`,
                        { tp: 'mt-sum', t: 'sum', n, c }, meetFig(n, [poly], ['x', 'y']));
                },
            },
            {
                id: 'inscribed', name: 'Shapes inside circles, circles inside shapes', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 4), Rr = rng.int(2, 12);
                    const C = rng.pick(['circular dartboard', 'round tabletop', 'circular window', 'round cake']);
                    if (kind === 0) return mk(R`A square is drawn inside a ${C} of radius ${Rr}, with all four corners on the edge. A point is chosen at random on the ${C}. What is the probability that it lies inside the square?`,
                        mcTex(rng, R`\frac{2}{\pi}`, [R`\frac{1}{\pi}`, R`\frac{4}{\pi}`, R`\frac{\pi}{4}`, R`\frac{\sqrt2}{\pi}`]),
                        R`The square's diagonal is the diameter ${2 * Rr}, so its area is \(\frac{${2 * Rr}^2}{2}=${2 * Rr * Rr}\). \(P=\frac{${2 * Rr * Rr}}{${Rr * Rr}\pi}=\frac{2}{\pi}\approx0.64\).`, { tp: 'ins-sq', t: 'sq', Rr }, circleFig('square', Rr));
                    if (kind === 1) return mk(R`An equilateral triangle is drawn inside a ${C} of radius ${Rr}, with its corners on the edge. A point is chosen at random on the ${C}. What is the probability that it lies inside the triangle?`,
                        mcTex(rng, R`\frac{3\sqrt3}{4\pi}`, [R`\frac{\sqrt3}{4\pi}`, R`\frac{3\sqrt3}{2\pi}`, R`\frac{3}{4\pi}`, R`\frac{\sqrt3}{\pi}`]),
                        R`The triangle splits into 3 triangles from the center, each with two sides ${Rr} and a 120° angle: total area \(\frac{3\sqrt3}{4}\cdot${Rr}^2\). Divide by \(\pi\cdot${Rr}^2\): \(\frac{3\sqrt3}{4\pi}\approx0.41\).`, { tp: 'ins-tri', t: 'tri', Rr }, circleFig('triangle', Rr));
                    if (kind === 2) return mk(R`A regular hexagon is drawn inside a ${C} of radius ${Rr}, with its corners on the edge. A point is chosen at random on the ${C}. What is the probability that it lies inside the hexagon?`,
                        mcTex(rng, R`\frac{3\sqrt3}{2\pi}`, [R`\frac{3\sqrt3}{4\pi}`, R`\frac{\sqrt3}{2\pi}`, R`\frac{3}{2\pi}`, R`\frac{6}{\pi}`]),
                        R`The hexagon is 6 equilateral triangles of side ${Rr}, area \(6\cdot\frac{\sqrt3}{4}\cdot${Rr}^2=\frac{3\sqrt3}{2}\cdot${Rr}^2\). \(P=\frac{3\sqrt3}{2\pi}\approx0.83\).`, { tp: 'ins-hex', t: 'hex', Rr }, circleFig('hexagon', Rr));
                    const a = 2 * rng.int(2, 9);
                    if (kind === 3) return mk(R`A circle is drawn inside an equilateral triangle of side ${a}, touching all three sides. A point is chosen at random inside the triangle. What is the probability that it lies inside the circle?`,
                        mcTex(rng, R`\frac{\pi\sqrt3}{9}`, [R`\frac{\pi\sqrt3}{6}`, R`\frac{\pi}{4}`, R`\frac{\pi\sqrt3}{3}`, R`\frac{\pi}{9}`]),
                        R`The incircle's radius is \(\frac{${a}}{2\sqrt3}\), so its area is \(\frac{\pi\cdot${a * a}}{12}\). The triangle's area is \(\frac{\sqrt3}{4}\cdot${a * a}\). \(P=\frac{\pi/12}{\sqrt3/4}=\frac{\pi}{3\sqrt3}=\frac{\pi\sqrt3}{9}\approx0.60\).`, { tp: 'ins-triIn', t: 'triIn', a }, incircleFig('triangle', a));
                    return mk(R`A circle is drawn inside a regular hexagon of side ${a / 2}, touching all six sides. A point is chosen at random inside the hexagon. What is the probability that it lies inside the circle?`,
                        mcTex(rng, R`\frac{\pi\sqrt3}{6}`, [R`\frac{\pi\sqrt3}{9}`, R`\frac{\pi}{4}`, R`\frac{2\pi}{3\sqrt3}`, R`\frac{\pi}{6}`]),
                        R`The circle's radius is the hexagon's apothem \(\frac{\sqrt3}{2}\cdot${a / 2}\), so its area is \(\frac{3\pi}{4}\cdot${(a / 2) ** 2}\). The hexagon's area is \(\frac{3\sqrt3}{2}\cdot${(a / 2) ** 2}\). \(P=\frac{3\pi/4}{3\sqrt3/2}=\frac{\pi}{2\sqrt3}=\frac{\pi\sqrt3}{6}\approx0.91\).`, { tp: 'ins-hexIn', t: 'hexIn', a }, incircleFig('hexagon', a / 2));
                },
            },
            {
                id: 'two-trials', name: 'Two spins, two darts', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const k = rng.int(3, 4), degs = angles(rng, k), cols = rng.sample(SPIN_COLS, k), i = rng.int(0, k - 1);
                        const same = rng.bool();
                        const secs = degs.map((deg, t) => ({ deg, col: cols[t], show: `${deg}°` }));
                        if (same) {
                            const num = sum(degs.map(d => d * d));
                            return mk(R`The spinner is spun twice. What is the probability that it lands on the same color both times?`, CA.frac(num, 360 * 360),
                                R`Add \(\left(\frac{\text{angle}}{360}\right)^2\) over the colors: \(${degs.map(d => R`\left(${fr(d, 360)}\right)^2`).join('+')}=${fr(num, 360 * 360)}\).`, { t: 'same', degs }, angleSpinner(secs));
                        }
                        return mk(R`The spinner is spun twice. What is the probability that it lands on ${cols[i]} both times?`, CA.frac(degs[i] * degs[i], 360 * 360),
                            R`The spins are independent: \(${fr(degs[i], 360)}\times${fr(degs[i], 360)}=${fr(degs[i] * degs[i], 360 * 360)}\).`, { t: 'both', degs, i }, angleSpinner(secs));
                    }
                    if (kind === 1) {
                        const s = rng.int(4, 20), ex = rng.bool();
                        return mk(R`Two darts are thrown at a square board of side ${s} with the largest possible circle drawn inside it. Each dart lands at a random point on the board, independently. What is the probability that ${ex ? 'exactly one dart' : 'both darts'} land${ex ? 's' : ''} inside the circle?`,
                            ex ? mcTex(rng, R`\frac{\pi(4-\pi)}{8}`, [R`\frac{\pi(4-\pi)}{16}`, R`\frac{\pi}{4}`, R`\frac{\pi^2}{16}`, R`\frac{(4-\pi)^2}{16}`]) : mcTex(rng, R`\frac{\pi^2}{16}`, [R`\frac{\pi}{4}`, R`\frac{\pi}{2}`, R`\frac{\pi^2}{4}`, R`\frac{\pi}{16}`]),
                            ex ? R`Each dart: \(P(\text{in})=\frac{\pi}{4}\), \(P(\text{out})=\frac{4-\pi}{4}\). Exactly one: \(2\cdot\frac{\pi}{4}\cdot\frac{4-\pi}{4}=\frac{\pi(4-\pi)}{8}\).` : R`Each dart: \(\frac{\pi}{4}\). Both: \(\left(\frac{\pi}{4}\right)^2=\frac{\pi^2}{16}\approx0.62\).`, { t: 'darts', s, ex }, squareFig('inCircle', s));
                    }
                    if (kind === 2) {
                        const M = rng.pick([4, 5, 6, 8, 10, 12]), n = rng.pick([4, 6, 8]);
                        // P(x < roll) with x uniform on [0, M], fair n-sided die
                        let num = 0; for (let k = 1; k <= n; k++) num += Math.min(k, M);
                        return mk(R`A number \(x\) is chosen at random from 0 to ${M} (any value), and a fair ${n}-sided die (1 to ${n}) is rolled. What is the probability that \(x\) is less than the number rolled?`, CA.frac(num, n * M),
                            R`For a roll of \(k\), \(P(x\lt k)=\frac{\min(k,${M})}{${M}}\). Average over the ${n} rolls: \(\frac{${Array.from({ length: n }, (_, k) => Math.min(k + 1, M)).join('+')}}{${n}\times${M}}=${fr(num, n * M)}\).`, { t: 'die', M, n });
                    }
                    const L = rng.pick([6, 8, 9, 10, 12, 15]), c = rng.int(0, L - 2);
                    const e = rng.int(c + 1, L);
                    if (e - c === L) return this.gen(rng);
                    const ex = rng.bool();
                    const p = e - c, q = L - p;
                    return mk(R`Two points are chosen independently at random on a segment from 0 to ${L}. What is the probability that ${ex ? 'exactly one of them lies' : 'both lie'} between ${c} and ${e}?`, ex ? CA.frac(2 * p * q, L * L) : CA.frac(p * p, L * L),
                        ex ? R`Each point: \(P(\text{in})=${fr(p, L)}\). Exactly one: \(2\cdot${fr(p, L)}\cdot${fr(q, L)}=${fr(2 * p * q, L * L)}\).` : R`Each point: \(${fr(p, L)}\). Both: \(\left(${fr(p, L)}\right)^2=${fr(p * p, L * L)}\).`,
                        { t: 'twoPts', L, c, e, ex }, numLine(0, L, { shade: [[c, e]] }));
                },
            },
        ],

        assignment: [
            ['segment-basic', 4], ['spinner-angles', 4], ['grid-shaded', 4], ['random-number', 3],
            ['spinner-missing', 4], ['circle-square', 4], ['rings', 4], ['grid-shape', 4], ['segment-condition', 4], ['waiting', 3],
            ['distance-region', 3], ['meeting', 3], ['inscribed', 3], ['two-trials', 3],
        ],
    });
})();
