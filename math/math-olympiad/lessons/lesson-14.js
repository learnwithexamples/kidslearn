/* Math Olympiad — Session 14: Area, Perimeter & Tiling */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const NAMES = ['Ava', 'Ben', 'Chloe', 'Diego', 'Emma', 'Felix', 'Grace', 'Hiro', 'Isla', 'Jamal', 'Kai', 'Lena', 'Maya', 'Noah', 'Omar', 'Priya', 'Quinn', 'Ravi', 'Sofia', 'Theo'];
    const UNITS = ['cm', 'm', 'ft', 'in'];
    const sq = u => `square ${{ cm: 'centimeters', m: 'meters', ft: 'feet', in: 'inches' }[u]}`;
    const u2 = u => `${u}²`;
    /** 'a' or 'an' before a number (an 8, an 11, an 18, an 80…). */
    const aN = n => (n === 11 || n === 18 || String(n)[0] === '8' ? 'an' : 'a');
    const AN = n => (aN(n) === 'an' ? 'An' : 'A');

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const retrying = gens => gens.map(g => ({ ...g, gen(rng) { for (;;) { const p = g.gen(rng); if (p) return p; } } }));

    // ── Geometry of rectilinear shapes (unit coordinates, x right, y down) ─
    const shoelace = pts => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
    const perimeter = pts => pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + Math.hypot(q[0] - p[0], q[1] - p[1]); }, 0);
    const edgeLen = (pts, i) => { const p = pts[i], q = pts[(i + 1) % pts.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); };
    function inside(pts, x, y) {
        let c = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            const [xi, yi] = pts[i], [xj, yj] = pts[j];
            if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
        }
        return c;
    }

    /**
     * Draw a rectilinear shape.  labels: [[edgeIndex, text], …] — the text is put
     * just outside the middle of that edge.  opt.grid draws the unit squares inside;
     * opt.ghost: list of rectangles [x, y, w, h] drawn dashed (the cut-out pieces).
     */
    function shapeFig(pts, labels = [], opt = {}) {
        const W = Math.max(...pts.map(p => p[0])), H = Math.max(...pts.map(p => p[1]));
        const s = opt.unit || Math.min(26, (opt.maxW || 230) / W, (opt.maxH || 140) / H);
        const pad = 26, X = x => pad + x * s, Y = y => pad - 6 + y * s;
        let b = '';
        for (const [gx, gy, gw, gh] of opt.ghost || []) b += F.rect(X(gx), Y(gy), gw * s, gh * s, { stroke: '#a0aec0', width: 1, dash: '4 3' });
        b += F.poly(pts.map(([x, y]) => [X(x), Y(y)]), { fill: opt.fill || FILL });
        if (opt.grid) {
            for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) {
                if (inside(pts, x + 0.5, y + 0.5)) b += F.rect(X(x), Y(y), s, s, { stroke: '#7c93e8', width: 0.6 });
            }
            b += F.poly(pts.map(([x, y]) => [X(x), Y(y)]));
        }
        for (const [i, text, flip] of labels) {
            const p = pts[i], q = pts[(i + 1) % pts.length];
            const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, len = Math.hypot(q[0] - p[0], q[1] - p[1]);
            let nx = (q[1] - p[1]) / len, ny = -(q[0] - p[0]) / len;
            if (inside(pts, mx + nx * 0.01, my + ny * 0.01) !== !!flip) { nx = -nx; ny = -ny; }
            const tx = X(mx) + nx * 12, ty = Y(my) + ny * 12 + 4.5;
            b += F.text(tx, ty, text, { size: 12, anchor: nx > 0.5 ? 'start' : nx < -0.5 ? 'end' : 'middle', fill: opt.labelFill || INK });
        }
        return F.svg(pad * 2 + W * s, pad * 2 - 8 + H * s, b, { label: opt.label || 'shape' });
    }

    // Shape builders: each returns { pts, labels, name, ghost }.  Areas and perimeters are always
    // computed from pts with shoelace / perimeter, never typed in.
    const SHAPES = {
        rect: (w, h) => ({ name: 'rectangle', pts: [[0, 0], [w, 0], [w, h], [0, h]], labels: [[0, `${w}`], [1, `${h}`]] }),
        L: (W, H, a, b) => ({ name: 'L-shaped figure', pts: [[0, 0], [a, 0], [a, b], [W, b], [W, H], [0, H]],
            labels: [[0, `${a}`], [1, `${b}`], [4, `${W}`], [5, `${H}`]], ghost: [[a, 0, W - a, b]] }),
        U: (p, c, d, H) => { const W = 2 * p + c; return { name: 'U-shaped figure', pts: [[0, 0], [p, 0], [p, d], [p + c, d], [p + c, 0], [W, 0], [W, H], [0, H]],
            labels: [[0, `${p}`], [1, `${d}`], [2, `${c}`, true], [4, `${p}`], [6, `${W}`], [7, `${H}`]], ghost: [[p, 0, c, d]] }; },
        H: (p, c, d, H) => { const W = 2 * p + c; return { name: 'H-shaped figure', pts: [[0, 0], [p, 0], [p, d], [p + c, d], [p + c, 0], [W, 0], [W, H], [p + c, H], [p + c, H - d], [p, H - d], [p, H], [0, H]],
            labels: [[0, `${p}`], [1, `${d}`], [2, `${c}`, true], [4, `${p}`], [11, `${H}`], [9, `${d}`]], ghost: [[p, 0, c, d], [p, H - d, c, d]] }; },
        T: (p, s, t, H) => { const W = 2 * p + s; return { name: 'T-shaped figure', pts: [[0, 0], [W, 0], [W, t], [p + s, t], [p + s, H], [p, H], [p, t], [0, t]],
            labels: [[0, `${W}`], [1, `${t}`], [4, `${s}`], [3, `${H - t}`]], ghost: [[0, t, p, H - t], [p + s, t, p, H - t]] }; },
        plus: (e, f, W, H) => ({ name: 'cross-shaped figure', pts: [[e, 0], [W - e, 0], [W - e, f], [W, f], [W, H - f], [W - e, H - f], [W - e, H], [e, H], [e, H - f], [0, H - f], [0, f], [e, f]],
            labels: [[0, `${W - 2 * e}`], [1, `${f}`], [3, `${H - 2 * f}`], [8, `${e}`]], ghost: [[0, 0, e, f], [W - e, 0, e, f], [0, H - f, e, f], [W - e, H - f, e, f]] }),
    };
    /** A random cut-out shape with whole-number sizes. */
    function randomShape(rng, kinds = ['L', 'U', 'H', 'T', 'plus']) {
        const k = rng.pick(kinds);
        if (k === 'L') { const W = rng.int(6, 14), H = rng.int(5, 11); return SHAPES.L(W, H, rng.int(2, W - 2), rng.int(2, H - 2)); }
        if (k === 'U') { const p = rng.int(2, 5), c = rng.int(2, 6), H = rng.int(5, 10); return SHAPES.U(p, c, rng.int(2, H - 2), H); }
        if (k === 'H') { const p = rng.int(2, 4), c = rng.int(2, 6), H = rng.int(6, 12); return SHAPES.H(p, c, rng.int(2, Math.floor((H - 2) / 2)), H); }
        if (k === 'T') { const p = rng.int(2, 5), s = rng.int(2, 5), H = rng.int(6, 12); return SHAPES.T(p, s, rng.int(2, H - 3), H); }
        const e = rng.int(1, 3), f = rng.int(1, 3);
        return SHAPES.plus(e, f, 2 * e + rng.int(2, 6), 2 * f + rng.int(2, 6));
    }
    const shapeArea = sh => shoelace(sh.pts), shapePerim = sh => perimeter(sh.pts);
    const bbox = sh => [Math.max(...sh.pts.map(p => p[0])), Math.max(...sh.pts.map(p => p[1]))];
    const sumGhost = sh => (sh.ghost || []).reduce((s, g) => s + g[2] * g[3], 0);
    /** Sides of a rectilinear shape, one TeX term per edge, for perimeter solutions. */
    const edgeTerms = sh => sh.pts.map((_, i) => edgeLen(sh.pts, i)).join('+');

    /** Area solution for a cut-out shape: whole rectangle minus the pieces cut away. */
    function areaSol(sh, u = '') {
        const [W, H] = bbox(sh), g = sh.ghost || [];
        return R`Fill in the missing pieces to get a \(${W}\times${H}\) rectangle (area ${W * H}). ${g.length === 1 ? 'The piece cut away is' : `The ${g.length} pieces cut away are`} \(${g.map(r => `${r[2]}\\times${r[3]}`).join('+')}=${sumGhost(sh)}\). Area: \(${W * H}-${sumGhost(sh)}=${shapeArea(sh)}\)${u ? ` ${u2(u)}` : ''}.`;
    }
    function perimSol(sh, u = '') {
        const [W, H] = bbox(sh), P = shapePerim(sh), extra = P - 2 * (W + H);
        return extra === 0
            ? R`Push the dented sides outward: the pieces slide onto the sides of a \(${W}\times${H}\) rectangle, so the perimeter is \(2\times(${W}+${H})=${P}\)${u ? ` ${u}` : ''}.`
            : R`Push the dents outward to get a \(${W}\times${H}\) rectangle, \(2\times(${W}+${H})=${2 * (W + H)}\). The inside walls of the notch${sh.name.startsWith('H') ? 'es' : ''} are extra: \(+${extra}\). Perimeter \(=${P}\)${u ? ` ${u}` : ''}.`;
    }

    // Polyominoes on a grid
    function polyomino(rng, size, R0 = 4, C0 = 5) {
        for (;;) {
            const g = Array.from({ length: R0 }, () => Array(C0).fill(0));
            let r = rng.int(0, R0 - 1), c = rng.int(0, C0 - 1), n = 1;
            g[r][c] = 1;
            while (n < size) {
                const cells = [];
                g.forEach((row, i) => row.forEach((v, j) => { if (v) cells.push([i, j]); }));
                [r, c] = rng.pick(cells);
                const [dr, dc] = rng.pick([[0, 1], [1, 0], [0, -1], [-1, 0]]);
                const nr = r + dr, nc = c + dc;
                if (nr < 0 || nc < 0 || nr >= R0 || nc >= C0 || g[nr][nc]) continue;
                g[nr][nc] = 1; n++;
            }
            // no holes: every empty cell must reach the border through empty cells
            const seen = g.map(row => row.map(() => false)), st = [];
            for (let i = 0; i < R0; i++) for (let j = 0; j < C0; j++) if ((i === 0 || j === 0 || i === R0 - 1 || j === C0 - 1) && !g[i][j]) { seen[i][j] = true; st.push([i, j]); }
            while (st.length) {
                const [i, j] = st.pop();
                for (const [di, dj] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
                    const a = i + di, b = j + dj;
                    if (a >= 0 && b >= 0 && a < R0 && b < C0 && !g[a][b] && !seen[a][b]) { seen[a][b] = true; st.push([a, b]); }
                }
            }
            if (g.some((row, i) => row.some((v, j) => !v && !seen[i][j]))) continue;
            // trim empty rows/cols
            const rows = g.filter(row => row.some(Boolean));
            const cols = rows[0].map((_, j) => rows.some(row => row[j]));
            return rows.map(row => row.filter((_, j) => cols[j]));
        }
    }
    const polyCells = g => g.flat().filter(Boolean).length;
    function polyPerim(g) {
        let p = 0;
        const at = (i, j) => (g[i] && g[i][j]) || 0;
        g.forEach((row, i) => row.forEach((v, j) => { if (v) for (const [di, dj] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) if (!at(i + di, j + dj)) p++; }));
        return p;
    }

    // Other figures
    function borderFig(l, w, t, outside, labels) {
        const L = outside ? l + 2 * t : l, Wd = outside ? w + 2 * t : w;
        const s = Math.min(14, 210 / L, 120 / Wd), pad = 26;
        let b = F.rect(pad, pad, L * s, Wd * s, { fill: SHADE });
        b += F.rect(pad + t * s, pad + t * s, (L - 2 * t) * s, (Wd - 2 * t) * s, { fill: '#ffffff' });
        if (outside) {   // the given sizes belong to the inner rectangle: write them inside it
            const ix = pad + t * s, iy = pad + t * s, iw = (L - 2 * t) * s, ih = (Wd - 2 * t) * s;
            b += F.text(ix + iw / 2, iy + ih - 6, labels[0], { size: 12 });
            b += F.text(ix + iw - 5, iy + ih / 2 + 4, labels[1], { size: 12, anchor: 'end' });
        } else {
            b += F.text(pad + L * s / 2, pad + Wd * s + 16, labels[0], { size: 12 });
            b += F.text(pad + L * s + 6, pad + Wd * s / 2 + 4, labels[1], { size: 12, anchor: 'start' });
        }
        b += F.text(pad + L * s / 2, pad + t * s / 2 + 4.5, labels[2], { size: 11 });
        return F.svg(pad * 2 + L * s + 30, pad * 2 + Wd * s, b, { label: 'rectangle with a border' });
    }
    /** A rectangle with a vertical and b horizontal full cuts (dashed). */
    function cutsFig(L, W, a, b) {
        const s = Math.min(14, 220 / L, 120 / W), pad = 24;
        let body = F.rect(pad, pad, L * s, W * s, { fill: FILL });
        for (let i = 1; i <= a; i++) { const x = pad + L * s * i / (a + 1) + (i % 2 ? 4 : -4); body += F.line(x, pad, x, pad + W * s, { stroke: ACCENT, dash: true, width: 1.5 }); }
        for (let j = 1; j <= b; j++) { const y = pad + W * s * j / (b + 1) + (j % 2 ? 3 : -3); body += F.line(pad, y, pad + L * s, y, { stroke: ACCENT, dash: true, width: 1.5 }); }
        body += F.text(pad + L * s / 2, pad + W * s + 16, `${L}`, { size: 12 }) + F.text(pad - 6, pad + W * s / 2 + 4, `${W}`, { size: 12, anchor: 'end' });
        return F.svg(pad * 2 + L * s, pad * 2 + W * s, body, { label: 'rectangle with cuts' });
    }
    /** Staircase with n steps, each a wide and b tall (unit coordinates). */
    function stairPts(n, a, b) {
        const W = n * a, H = n * b, pts = [[0, H], [W, H], [W, 0]];
        for (let i = 1; i <= n; i++) { pts.push([W - i * a, (i - 1) * b]); if (i < n) pts.push([W - i * a, i * b]); }
        return pts;
    }
    /** n squares in a row (or 2 rows). */
    function squaresFig(n, rows = 1) {
        const s = Math.min(26, 230 / n);
        let b = '';
        for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) b += F.rect(8 + i * s, 8 + r * s, s, s, { fill: FILL });
        return F.svg(16 + n * s, 16 + rows * s, b, { label: 'squares' });
    }
    function stripsFig(n) {
        const S = 120, t = S / n;
        let b = '';
        for (let i = 0; i < n; i++) b += F.rect(8 + i * t, 8, t, S, { fill: i % 2 ? SHADE : FILL });
        return F.svg(16 + S, 16 + S, b, { label: 'square cut into strips' });
    }

    // ── Tutorial and example data ────────────────────────────────────────
    const TH = SHAPES.H(2, 4, 2, 6);           // the homework-style H (smaller numbers)
    const TL = SHAPES.L(8, 6, 3, 2);
    const TU = SHAPES.U(3, 2, 4, 7);
    const EX1 = SHAPES.H(3, 4, 3, 10);
    const POLY = [[1, 1, 0, 0], [0, 1, 1, 1], [0, 1, 0, 0]];
    const divisorPairs = A => { const out = []; for (let w = 1; w * w <= A; w++) if (A % w === 0) out.push([w, A / w]); return out; };

    CA.register({
        id: 14,
        assignmentNote: 'Show your work. All figures are made of straight sides that meet at right angles.',

        tutorial: [
            {
                h: 'Area and perimeter: what is the difference?',
                html: R`
                <p><strong>Area</strong> is how much flat space a shape covers, counted in unit squares.
                   <strong>Perimeter</strong> is the distance all the way around its edge, counted in units of length.</p>
                ${F.row(F.cap(F.grid(POLY, { cell: 26 }), `${polyCells(POLY)} squares, perimeter ${polyPerim(POLY)}`))}
                <p>This shape covers ${polyCells(POLY)} squares, so its area is ${polyCells(POLY)} square units. Walk around
                   its edge and count the unit sides: ${polyPerim(POLY)}.</p>
                <div class="ca-formula">\[\text{Rectangle: } A=\ell\times w,\quad P=2\times(\ell+w)\qquad \text{Square: } A=s\times s,\quad P=4s\]</div>
                <div class="ca-tip"><strong>Counting perimeter on a grid.</strong> Each square has 4 sides. Every time
                   two squares share a side, that side is hidden twice. So
                   \(P = 4\times(\text{squares}) - 2\times(\text{shared sides})\). Here: \(4\times${polyCells(POLY)}-2\times${(4 * polyCells(POLY) - polyPerim(POLY)) / 2}=${polyPerim(POLY)}\).</div>
                <div class="ca-warn"><strong>Units!</strong> Perimeter is in cm, ft, …; area is in cm², ft², …
                   (square units).</div>`,
            },
            {
                h: 'Cut-out shapes: area by subtracting',
                html: R`
                <p>Many contest shapes are a rectangle with pieces cut away. Do not chop the shape into many small
                   pieces — <strong>fill in the missing pieces</strong> to make a big rectangle, then subtract.</p>
                ${F.row(shapeFig(TH.pts, TH.labels, { ghost: TH.ghost }))}
                <p>This "H" fits in a \(${bbox(TH)[0]}\times${bbox(TH)[1]}\) rectangle (the width is \(2+4+2=8\)). Two
                   \(4\times2\) pieces were cut out of it:</p>
                <div class="ca-formula">\[A = ${bbox(TH)[0]}\times${bbox(TH)[1]} - 2\times(4\times2) = ${bbox(TH)[0] * bbox(TH)[1]} - 16 = ${shapeArea(TH)}.\]</div>
                <div class="ca-tip"><strong>Another way: add the parts.</strong> The H is two \(2\times6\) legs and a
                   \(4\times2\) bridge: \(12+12+8=32\). Both ways must agree.</div>
                <div class="ca-key"><strong>Read hidden lengths.</strong> A figure rarely labels every side. Opposite
                   sides of a rectangle are equal, so a missing length is a sum or a difference of the labeled ones.</div>`,
            },
            {
                h: 'Perimeter of cut-out shapes: push the sides out',
                html: R`
                <p>To find the perimeter of a shape with corners cut off, imagine <strong>pushing the dented sides
                   outward</strong> until they lie on the big rectangle.</p>
                ${F.row(F.cap(shapeFig(TL.pts, TL.labels, { ghost: TL.ghost }), 'corner cut away'), F.cap(shapeFig(TU.pts, TU.labels, { ghost: TU.ghost }), 'notch in a side'))}
                <ul>
                    <li><strong>A corner is cut away</strong> (left): the two inside sides slide out onto the rectangle
                        exactly. The perimeter does <em>not</em> change: \(2\times(${bbox(TL).join('+')})=${shapePerim(TL)}\), even though the area got smaller!</li>
                    <li><strong>A notch in the middle of a side</strong> (right): the bottom of the notch slides out,
                        but its two walls are <em>extra</em>. \(P=2\times(${bbox(TU).join('+')})+2\times4=${shapePerim(TU)}\).</li>
                </ul>
                <div class="ca-warn"><strong>Classic trap.</strong> "Cutting a piece off makes the perimeter smaller"
                   — not true! Cutting a corner keeps it the same, and cutting a notch makes it <em>bigger</em>.</div>`,
            },
            {
                h: 'Tiles that come in boxes',
                html: R`
                <p>To cover a floor with 1 × 1 tiles, you need as many tiles as the <strong>area</strong>. Tiles are often
                   sold only in full boxes, so then you divide by the box size and <strong>round up</strong>.</p>
                ${F.row(shapeFig(TH.pts, [], { grid: true, unit: 18 }))}
                <p>The H above needs ${shapeArea(TH)} tiles. If tiles come in boxes of 6: \(${shapeArea(TH)}\div6=${Math.floor(shapeArea(TH) / 6)}\) remainder ${shapeArea(TH) % 6}.
                   ${Math.floor(shapeArea(TH) / 6)} boxes are not enough (only ${6 * Math.floor(shapeArea(TH) / 6)} tiles), so we need
                   <strong>${Math.ceil(shapeArea(TH) / 6)} boxes</strong>, with ${6 * Math.ceil(shapeArea(TH) / 6) - shapeArea(TH)} tiles left over.</p>
                <div class="ca-warn"><strong>Do not round down!</strong> A remainder means you need one more box.</div>
                <p><strong>Bigger tiles.</strong> To cover a 12 ft × 9 ft floor with 6-inch square tiles, first change
                   everything to the same unit: 12 ft = 144 in and 9 ft = 108 in. That is \(144\div6=24\) tiles along
                   and \(108\div6=18\) tiles across, so \(24\times18=432\) tiles. (Check: each square foot holds
                   \(2\times2=4\) tiles, and \(108\times4=432\).)</p>`,
            },
            {
                h: 'Same area, different perimeter (and the other way round)',
                html: R`
                <p>Rectangles with whole-number sides and area 24: \(1\times24,\ 2\times12,\ 3\times8,\ 4\times6\).</p>
                <table>
                    <tr><th>Rectangle</th>${divisorPairs(24).map(([a, b]) => `<td>${a} × ${b}</td>`).join('')}</tr>
                    <tr><th>Perimeter</th>${divisorPairs(24).map(([a, b]) => `<td>${2 * (a + b)}</td>`).join('')}</tr>
                </table>
                <p>Rectangles with perimeter 20 have \(\ell+w=10\): \(1\times9,\ 2\times8,\ 3\times7,\ 4\times6,\ 5\times5\).</p>
                <table>
                    <tr><th>Rectangle</th>${[1, 2, 3, 4, 5].map(a => `<td>${a} × ${10 - a}</td>`).join('')}</tr>
                    <tr><th>Area</th>${[1, 2, 3, 4, 5].map(a => `<td>${a * (10 - a)}</td>`).join('')}</tr>
                </table>
                <div class="ca-key"><strong>The rule.</strong> For a fixed perimeter, the <em>squarer</em> the rectangle,
                   the <em>bigger</em> the area. For a fixed area, the squarer the rectangle, the <em>smaller</em> the
                   perimeter. Long, thin rectangles have small areas and big perimeters.</div>
                <div class="ca-tip"><strong>Counting rectangles.</strong> A \(3\times8\) and an \(8\times3\) rectangle are
                   the same rectangle — count each factor pair once.</div>`,
            },
            {
                h: 'Borders, paths and cuts',
                html: R`
                ${F.row(borderFig(10, 6, 2, true, ['10', '6', '2']))}
                <p><strong>A path around a garden.</strong> A 10 m × 6 m garden has a 2 m path around the outside. The
                   path adds 2 m on <em>both</em> ends of each side, so the big rectangle is \((10+4)\times(6+4)=14\times10=140\).
                   Path area: \(140-60=80\) m².</p>
                <div class="ca-warn"><strong>Trap.</strong> The outside rectangle is \(10+2+2\), not \(10+2\) long.</div>
                <p><strong>Cutting a rectangle.</strong> When a rectangle is cut into pieces with straight cuts from side
                   to side, every cut creates <em>two</em> new edges, one on each piece. So the perimeters of all the
                   pieces add up to the old perimeter plus twice the length of every cut.</p>
                <p><strong>Squares in a row.</strong> 5 equal squares in a row make a rectangle 5 sides long and 1 side
                   tall, with perimeter \(2\times(5+1)=12\) sides. If that perimeter is 48 cm, each side is 4 cm.</p>`,
            },
        ],

        summary: [
            { topic: 'Formulas', points: [
                R`Rectangle: \(A=\ell w\), \(P=2(\ell+w)\). Square: \(A=s^2\), \(P=4s\).`,
                'On a grid: P = 4 × squares − 2 × shared sides.',
            ] },
            { topic: 'Cut-out shapes', points: [
                'Area: complete the big rectangle, then subtract the missing pieces.',
                'Perimeter: push the dents outward; a corner cut changes nothing, a notch adds its two walls.',
                'Find unlabeled sides from opposite sides.',
            ] },
            { topic: 'Tiling', points: [
                'Number of 1 × 1 tiles = area. Boxes: divide and round UP.',
                'Bigger tiles: change to one unit, then (tiles along) × (tiles across).',
                'Path around a rectangle: add the width on both ends of each side.',
            ] },
            { topic: 'Same area or perimeter', points: [
                'Fixed perimeter: the squarest rectangle has the most area.',
                'Fixed area: the squarest rectangle has the least perimeter.',
            ] },
        ],

        examples: [
            {
                title: 'The H-shaped floor',
                q: R`Two \(4\times3\) rectangles were cut out of a \(10\times10\) rectangle to make this H-shaped floor (lengths in feet). How many square feet is the floor?`,
                fig: F.row(shapeFig(EX1.pts, EX1.labels, { ghost: EX1.ghost })),
                steps: [
                    R`The full width is \(3+4+3=10\) and the height is 10, so the whole rectangle is \(10\times10=100\).`,
                    R`Two pieces were cut out, each \(4\times3=12\): \(2\times12=24\).`,
                    R`Area: \(100-24=${shapeArea(EX1)}\) ft².`,
                ],
                answer: R`${shapeArea(EX1)} ft²`,
            },
            {
                title: 'Tiles in boxes',
                q: R`The floor in Example 1 is covered with 1 ft × 1 ft tiles. The tiles come in boxes of 8. What is the fewest number of boxes needed, and how many tiles are left over?`,
                steps: [
                    R`The floor needs ${shapeArea(EX1)} tiles.`,
                    R`\(${shapeArea(EX1)}\div8=${Math.floor(shapeArea(EX1) / 8)}\) R ${shapeArea(EX1) % 8}. ${Math.floor(shapeArea(EX1) / 8)} boxes hold only ${8 * Math.floor(shapeArea(EX1) / 8)} tiles — not enough.`,
                    R`So ${Math.ceil(shapeArea(EX1) / 8)} boxes, with \(${8 * Math.ceil(shapeArea(EX1) / 8)}-${shapeArea(EX1)}=${8 * Math.ceil(shapeArea(EX1) / 8) - shapeArea(EX1)}\) tiles left over.`,
                ],
                answer: R`${Math.ceil(shapeArea(EX1) / 8)} boxes, ${8 * Math.ceil(shapeArea(EX1) / 8) - shapeArea(EX1)} tiles left`,
            },
            {
                title: 'Perimeter of the H',
                q: 'What is the perimeter of the H-shaped floor in Example 1?',
                fig: F.row(shapeFig(EX1.pts, EX1.labels, { ghost: EX1.ghost })),
                steps: [
                    R`Push the bottoms of the two notches outward: they fill the top and bottom of the \(10\times10\) square, \(2\times(10+10)=40\).`,
                    R`Each notch also has two walls 3 ft long that do not move: \(4\times3=12\) extra.`,
                    R`Perimeter: \(40+12=${shapePerim(EX1)}\) ft. Check by adding all ${EX1.pts.length} sides: \(${edgeTerms(EX1).split('+').slice(0, 6).join('+')}\) \(+${edgeTerms(EX1).split('+').slice(6).join('+')}=${shapePerim(EX1)}\).`,
                ],
                answer: R`${shapePerim(EX1)} ft`,
            },
            {
                title: 'Same perimeter, biggest area',
                q: 'A rectangle with whole-number side lengths has a perimeter of 30 cm. What is the greatest possible area? The least possible?',
                steps: [
                    R`Length + width \(=30\div2=15\).`,
                    R`The squarest choice is \(7\times8=56\) cm² (a \(7.5\times7.5\) square is not allowed — whole numbers only).`,
                    R`The thinnest is \(1\times14=14\) cm².`,
                ],
                answer: R`greatest 56 cm², least 14 cm²`,
            },
            {
                title: 'Squares in a strip',
                q: 'A square is cut into 4 identical rectangular strips. Each strip has a perimeter of 40 cm. What is the area of the square?',
                fig: F.row(stripsFig(4)),
                steps: [
                    R`If the strips are \(t\) wide, the square has side \(4t\) and each strip is \(4t\) by \(t\).`,
                    R`Perimeter of a strip: \(2\times(4t+t)=10t=40\), so \(t=4\) cm.`,
                    R`The square has side \(16\) cm and area \(16\times16=256\) cm².`,
                ],
                answer: R`256 cm²`,
            },
            {
                title: 'A path around a pool',
                q: 'A pool is 12 m by 7 m. A path 2 m wide goes all the way around it. What is the area of the path?',
                fig: F.row(borderFig(12, 7, 2, true, ['12', '7', '2'])),
                steps: [
                    R`The outside rectangle is \((12+2+2)\times(7+2+2)=16\times11=176\) m².`,
                    R`The pool is \(12\times7=84\) m².`,
                    R`Path: \(176-84=92\) m².`,
                ],
                answer: R`92 m²`,
            },
        ],

        practice: retrying([
            {
                id: 'rect-basics', name: 'Rectangles', level: 1,
                gen(rng) {
                    const l = rng.int(4, 25), w = rng.int(2, l - 1), u = rng.pick(UNITS), v = rng.int(0, 3);
                    const A = l * w, P = 2 * (l + w);
                    if (v === 0) return mk(`What is the area of a rectangle that is ${l} ${u} long and ${w} ${u} wide?`, CA.num(A, u2(u)),
                        R`\(${l}\times${w}=${A}\) ${u2(u)}.`, { kind: 'rect', l, w, ask: 'A' }, F.row(shapeFig(SHAPES.rect(l, w).pts, SHAPES.rect(l, w).labels)));
                    if (v === 1) return mk(`What is the perimeter of a rectangle that is ${l} ${u} long and ${w} ${u} wide?`, CA.num(P, u),
                        R`\(2\times(${l}+${w})=${P}\) ${u}.`, { kind: 'rect', l, w, ask: 'P' });
                    if (v === 2) return mk(`A rectangle has an area of ${A} ${sq(u)} and a length of ${l} ${u}. What is its perimeter?`, CA.num(P, u),
                        R`Width: \(${A}\div${l}=${w}\). Perimeter: \(2\times(${l}+${w})=${P}\) ${u}.`, { kind: 'rect', l, w, ask: 'P' });
                    return mk(`A rectangle has a perimeter of ${P} ${u} and a length of ${l} ${u}. What is its area?`, CA.num(A, u2(u)),
                        R`Length + width \(=${P}\div2=${l + w}\), so the width is ${w}. Area: \(${l}\times${w}=${A}\) ${u2(u)}.`, { kind: 'rect', l, w, ask: 'A' });
                },
            },
            {
                id: 'square-facts', name: 'Squares', level: 1,
                gen(rng) {
                    const s = rng.int(3, 30), u = rng.pick(UNITS), v = rng.int(0, 2);
                    if (v === 0) return mk(`A square has a perimeter of ${4 * s} ${u}. What is its area?`, CA.num(s * s, u2(u)),
                        R`Side: \(${4 * s}\div4=${s}\). Area: \(${s}\times${s}=${s * s}\) ${u2(u)}.`, { kind: 'square', s, ask: 'A' });
                    if (v === 1) return mk(`A square has an area of ${s * s} ${sq(u)}. What is its perimeter?`, CA.num(4 * s, u),
                        R`\(${s}\times${s}=${s * s}\), so the side is ${s}. Perimeter: \(4\times${s}=${4 * s}\) ${u}.`, { kind: 'square', s, ask: 'P' });
                    const l = s + rng.int(1, 8), w = 2 * s - l;
                    if (w < 1) return null;
                    return mk(`${AN(l)} ${l} ${u} by ${w} ${u} rectangle has the same perimeter as a square. What is the area of the square?`, CA.num(s * s, u2(u)),
                        R`Perimeter: \(2\times(${l}+${w})=${4 * s}\). The square's side is \(${4 * s}\div4=${s}\), area \(${s * s}\) ${u2(u)}.`, { kind: 'square', s, ask: 'A' });
                },
            },
            {
                id: 'grid-shape', name: 'Shapes on a grid', level: 1,
                gen(rng) {
                    const g = polyomino(rng, rng.int(5, 12), 4, 6), ask = rng.pick(['area', 'perimeter']), k = rng.pick([1, 1, 2, 3]);
                    const n = polyCells(g), P = polyPerim(g);
                    return mk(`Each small square in the figure is ${k} cm by ${k} cm. What is the ${ask} of the figure?`,
                        ask === 'area' ? CA.num(n * k * k, 'cm²') : CA.num(P * k, 'cm'),
                        ask === 'area' ? (k === 1 ? `Count the squares: ${n}, so ${n} cm².` : R`Count the squares: ${n}. Each has area \(${k}\times${k}=${k * k}\) cm², so the figure is \(${n}\times${k * k}=${n * k * k}\) cm².`)
                            : R`${n} squares have \(4\times${n}=${4 * n}\) sides; ${(4 * n - P) / 2} sides are shared, each hiding 2: \(${4 * n}-${4 * n - P}=${P}\) sides${k === 1 ? ' of 1 cm, so ' + P + ' cm' : R` around the edge, each ${k} cm long: \(${P}\times${k}=${P * k}\) cm`}.`,
                        { kind: 'poly', g, ask, k }, F.row(F.grid(g, { cell: 24 })));
                },
            },
            {
                id: 'tile-boxes', name: 'Tiles in boxes', level: 1,
                gen(rng) {
                    const l = rng.int(5, 20), w = rng.int(4, 15), b = rng.pick([6, 8, 9, 10, 12, 15, 20]), A = l * w;
                    if (A % b === 0) return null;
                    const boxes = Math.ceil(A / b), left = boxes * b - A, v = rng.int(0, 1), name = rng.pick(NAMES);
                    const q = `${name} covers ${aN(l)} ${l} ft by ${w} ft floor with 1 ft by 1 ft tiles. The tiles are sold in boxes of ${b}. ${v === 0 ? 'What is the fewest number of boxes needed?' : `${name} buys the fewest boxes needed. How many tiles are left over?`}`;
                    return mk(q, CA.num(v === 0 ? boxes : left),
                        R`Tiles needed: \(${l}\times${w}=${A}\). \(${A}\div${b}=${Math.floor(A / b)}\) R ${A % b}, so ${boxes} boxes (${boxes * b} tiles)${v === 1 ? R`; left over: \(${boxes * b}-${A}=${left}\)` : ''}.`,
                        { kind: 'boxes', A, b, ask: v ? 'left' : 'boxes' });
                },
            },
            {
                id: 'cut-out-area', name: 'Area of a cut-out shape', level: 2,
                gen(rng) {
                    const sh = randomShape(rng), u = rng.pick(['cm', 'm', 'ft', 'in']);
                    return mk(`All the corners of this ${sh.name} are right angles. The lengths are in ${{ cm: 'centimeters', m: 'meters', ft: 'feet', in: 'inches' }[u]}.${sh.name.startsWith('H') ? ' The two cut-out pieces are the same size.' : ''}${sh.name.startsWith('cross') ? ' The four corner pieces cut away are the same size.' : ''} What is its area?`,
                        CA.num(shapeArea(sh), u2(u)), areaSol(sh, u), { kind: 'shape', pts: sh.pts, ask: 'A' },
                        F.row(shapeFig(sh.pts, sh.labels)));
                },
            },
            {
                id: 'cut-out-perimeter', name: 'Perimeter of a cut-out shape', level: 2,
                gen(rng) {
                    const sh = randomShape(rng), u = rng.pick(['cm', 'm', 'ft', 'in']);
                    return mk(`All the corners of this ${sh.name} are right angles. The lengths are in ${{ cm: 'centimeters', m: 'meters', ft: 'feet', in: 'inches' }[u]}.${sh.name.startsWith('H') ? ' The two cut-out pieces are the same size.' : ''}${sh.name.startsWith('cross') ? ' The four corner pieces cut away are the same size.' : ''} What is its perimeter?`,
                        CA.num(shapePerim(sh), u), perimSol(sh, u), { kind: 'shape', pts: sh.pts, ask: 'P' },
                        F.row(shapeFig(sh.pts, sh.labels)));
                },
            },
            {
                id: 'cut-out-tiles', name: 'Tiling a cut-out floor', level: 2,
                gen(rng) {
                    const sh = randomShape(rng, ['H', 'U', 'L', 'T']), A = shapeArea(sh), b = rng.pick([6, 8, 9, 10, 12]);
                    const [W, H] = bbox(sh);
                    if (A % b === 0) return null;
                    const boxes = Math.ceil(A / b), v = rng.int(0, 2), price = rng.int(8, 25);
                    const intro = sh.name.startsWith('H')
                        ? `An H-shaped room is made by removing two ${sh.ghost[0][2]} ft by ${sh.ghost[0][3]} ft rectangles from ${aN(W)} ${W} ft by ${H} ft rectangle, as shown.`
                        : `A room has the shape shown (lengths in feet, all corners are right angles).`;
                    const ask = v === 0 ? `The floor is covered with 1 ft by 1 ft tiles that are sold in boxes of ${b}. What is the fewest number of boxes needed?`
                        : v === 1 ? `The floor is covered with 1 ft by 1 ft tiles sold in boxes of ${b}. After buying the fewest boxes needed, how many tiles are left over?`
                            : `The floor is covered with 1 ft by 1 ft tiles sold in boxes of ${b} for $${price} a box. What is the least it can cost?`;
                    const ans = v === 0 ? CA.num(boxes) : v === 1 ? CA.num(boxes * b - A) : CA.num(boxes * price, '$');
                    return mk(`${intro} ${ask}`, ans,
                        R`Area: \(${W}\times${H}-${sumGhost(sh)}=${A}\) tiles. \(${A}\div${b}=${Math.floor(A / b)}\) R ${A % b}, so ${boxes} boxes${v === 1 ? R`; \(${boxes * b}-${A}=${boxes * b - A}\) left over` : v === 2 ? R`; cost \(${boxes}\times${price}=${boxes * price}\) dollars` : ''}.`,
                        { kind: 'tileshape', pts: sh.pts, b, v, price }, F.row(shapeFig(sh.pts, sh.labels)));
                },
            },
            {
                id: 'same-area', name: 'Same area, different rectangles', level: 2,
                gen(rng) {
                    const A = rng.pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 56, 60, 64, 72, 80, 84, 90, 96, 100]);
                    const pairs = divisorPairs(A), v = rng.int(0, 2), u = rng.pick(['cm', 'm', 'in']);
                    const list = pairs.map(([a, b]) => `${a}×${b}`).join(', ');
                    if (v === 0) return mk(`How many different rectangles with whole-number side lengths have an area of ${A} ${sq(u)}? (${AN(pairs[1][0])} ${pairs[1][0]} by ${pairs[1][1]} and ${aN(pairs[1][1])} ${pairs[1][1]} by ${pairs[1][0]} rectangle count as the same.)`,
                        CA.num(pairs.length), `List the factor pairs of ${A}: ${list}. That is ${pairs.length}.`, { kind: 'areacount', A });
                    const P = pairs.map(([a, b]) => 2 * (a + b));
                    const best = v === 1 ? Math.min(...P) : Math.max(...P);
                    return mk(`A rectangle with whole-number side lengths has an area of ${A} ${sq(u)}. What is the ${v === 1 ? 'least' : 'greatest'} possible perimeter?`,
                        CA.num(best, u), `Factor pairs: ${list}. The ${v === 1 ? 'squarest' : 'thinnest'} gives the ${v === 1 ? 'least' : 'greatest'} perimeter: ${best} ${u}.`,
                        { kind: 'areaperim', A, ask: v === 1 ? 'min' : 'max' });
                },
            },
            {
                id: 'same-perimeter', name: 'Same perimeter, different rectangles', level: 2,
                gen(rng) {
                    const half = rng.int(6, 40), P = 2 * half, v = rng.int(0, 2), u = rng.pick(['cm', 'm', 'ft']);
                    const ctx = rng.bool() ? `${rng.pick(NAMES)} has ${P} ${u === 'cm' ? 'cm of string' : `${u} of fence`} to make a rectangle with whole-number side lengths.` : `A rectangle with whole-number side lengths has a perimeter of ${P} ${u}.`;
                    if (v === 0) {
                        const a = Math.floor(half / 2), A = a * (half - a);
                        return mk(`${ctx} What is the greatest possible area?`, CA.num(A, u2(u)),
                            R`Length + width \(=${half}\). Make it as square as possible: \(${a}\times${half - a}=${A}\) ${u2(u)}.`, { kind: 'perimarea', P, ask: 'max' });
                    }
                    if (v === 1) return mk(`${ctx} What is the least possible area?`, CA.num(half - 1, u2(u)),
                        R`Length + width \(=${half}\). Make it as thin as possible: \(1\times${half - 1}=${half - 1}\) ${u2(u)}.`, { kind: 'perimarea', P, ask: 'min' });
                    return mk(`${ctx} How many different rectangles are possible? (A 2 by 3 and a 3 by 2 rectangle count as the same.)`, CA.num(Math.floor(half / 2)),
                        R`Length + width \(=${half}\): the width can be 1, 2, …, ${Math.floor(half / 2)} (then it starts repeating). That is ${Math.floor(half / 2)}.`, { kind: 'perimcount', P });
                },
            },
            {
                id: 'bigger-tiles', name: 'Bigger tiles', level: 2,
                gen(rng) {
                    const v = rng.int(0, 2);
                    if (v === 0) {
                        const a = rng.int(2, 6), b = rng.int(1, 5), na = rng.int(3, 12), nb = rng.int(3, 12);
                        if (a === b) return null;
                        const L = a * na, W = b * nb;
                        return mk(`How many ${a} cm by ${b} cm rectangular tiles are needed to cover ${aN(L)} ${L} cm by ${W} cm rectangle, if every tile points the same way (the ${a} cm side along the ${L} cm side)?`, CA.num(na * nb),
                            R`\(${L}\div${a}=${na}\) tiles along and \(${W}\div${b}=${nb}\) across: \(${na}\times${nb}=${na * nb}\). (Check: \(${L * W}\div${a * b}=${na * nb}\).)`, { kind: 'bigtile', L, W, a, b });
                    }
                    if (v === 1) {
                        const t = rng.pick([3, 4, 6]), L = rng.int(5, 16), W = rng.int(4, 12);
                        const na = 12 * L / t, nb = 12 * W / t;
                        return mk(`A floor is ${L} ft by ${W} ft. How many square tiles, each ${t} inches on a side, are needed to cover it? (1 ft = 12 in)`, CA.num(na * nb),
                            R`\(${L}\) ft \(=${12 * L}\) in, \(${W}\) ft \(=${12 * W}\) in. Tiles: \((${12 * L}\div${t})\times(${12 * W}\div${t})=${na}\times${nb}=${na * nb}\).`, { kind: 'bigtile', L: 12 * L, W: 12 * W, a: t, b: t });
                    }
                    const s = rng.int(2, 5), k = rng.int(3, 10), j = rng.int(2, 9), L = s * k, W = s * j;
                    return mk(`A wall ${L} ft long and ${W} ft high is covered with square panels ${s} ft on a side. How many panels are used?`, CA.num(k * j),
                        R`\(${L}\div${s}=${k}\) along and \(${W}\div${s}=${j}\) up: \(${k}\times${j}=${k * j}\).`, { kind: 'bigtile', L, W, a: s, b: s });
                },
            },
            {
                id: 'border-path', name: 'Paths and borders', level: 2,
                gen(rng) {
                    const l = rng.int(6, 20), w = rng.int(4, l), t = rng.int(1, 3), v = rng.int(0, 2), u = rng.pick(['m', 'ft']);
                    if (v === 2 && Math.min(l, w) <= 2 * t + 1) return null;
                    if (v === 0) {
                        const O = (l + 2 * t) * (w + 2 * t);
                        return mk(`A ${rng.pick(['garden', 'pool', 'lawn', 'sandbox'])} is ${l} ${u} by ${w} ${u}. A path ${t} ${u} wide goes all the way around the outside of it. What is the area of the path?`,
                            CA.num(O - l * w, u2(u)), R`Outside rectangle: \(${l + 2 * t}\times${w + 2 * t}=${O}\). Inside: \(${l}\times${w}=${l * w}\). Path: \(${O}-${l * w}=${O - l * w}\) ${u2(u)}.`,
                            { kind: 'path', l, w, t, out: true }, F.row(borderFig(l, w, t, true, [`${l}`, `${w}`, `${t}`])));
                    }
                    if (v === 1) {
                        const O = (l + 2 * t) * (w + 2 * t);
                        return mk(`A picture ${l} in by ${w} in is put in a frame ${t} in wide on every side. What is the perimeter of the outside of the frame?`,
                            CA.num(2 * (l + 2 * t + w + 2 * t), 'in'), R`Outside: \((${l}+${2 * t})\times(${w}+${2 * t})\), perimeter \(2\times(${l + 2 * t}+${w + 2 * t})=${2 * (l + w + 4 * t)}\) in.`,
                            { kind: 'pathP', l, w, t }, F.row(borderFig(l, w, t, true, [`${l}`, `${w}`, `${t}`])));
                    }
                    const I = (l - 2 * t) * (w - 2 * t);
                    return mk(`A field is ${l} ${u} by ${w} ${u}. A strip ${t} ${u} wide is mowed all along the inside edge of the field. What is the area of the mowed strip?`,
                        CA.num(l * w - I, u2(u)), R`Unmowed middle: \((${l}-${2 * t})\times(${w}-${2 * t})=${I}\). Strip: \(${l * w}-${I}=${l * w - I}\) ${u2(u)}.`,
                        { kind: 'path', l, w, t, out: false }, F.row(borderFig(l, w, t, false, [`${l}`, `${w}`, `${t}`])));
                },
            },
            {
                id: 'squares-and-strips', name: 'Squares and strips', level: 3,
                gen(rng) {
                    const v = rng.int(0, 2), u = rng.pick(['cm', 'in']);
                    if (v === 0) {
                        const n = rng.int(3, 6), t = rng.int(2, 9), s = n * t, P = 2 * (s + t), ask = rng.pick(['area', 'perimeter']);
                        return mk(`A square is cut into ${n} identical rectangular strips, as shown. Each strip has a perimeter of ${P} ${u}. What is the ${ask} of the square?`,
                            ask === 'area' ? CA.num(s * s, u2(u)) : CA.num(4 * s, u),
                            R`Strips \(t\) wide are \(${n}t\) long, so a strip's perimeter is \(2(${n}t+t)=${2 * (n + 1)}t=${P}\): \(t=${t}\). The square's side is ${s} ${u}, so its ${ask} is ${ask === 'area' ? R`\(${s}\times${s}=${s * s}\) ${u2(u)}` : R`\(4\times${s}=${4 * s}\) ${u}`}.`,
                            { kind: 'strips', n, P, ask }, F.row(stripsFig(n)));
                    }
                    const rows = v === 1 ? 1 : 2, n = rng.int(3, 7), s = rng.int(2, 9);
                    const P = 2 * (n * s + rows * s), ask = rng.pick(['area of each square', 'area of the rectangle']);
                    return mk(`${rows * n} identical squares are put together to form a rectangle ${rows === 1 ? 'in one row' : 'in two rows'}, as shown. The perimeter of the rectangle is ${P} ${u}. What is the ${ask}?`,
                        CA.num(ask.endsWith('square') ? s * s : rows * n * s * s, u2(u)),
                        R`The perimeter is ${2 * (n + rows)} square sides: \(${P}\div${2 * (n + rows)}=${s}\). Each square: \(${s * s}\)${ask.endsWith('square') ? '' : R`; rectangle: \(${rows * n}\times${s * s}=${rows * n * s * s}\)`} ${u2(u)}.`,
                        { kind: 'row', n, rows, P, ask }, F.row(squaresFig(n, rows)));
                },
            },
            {
                id: 'rect-conditions', name: 'Find the rectangle', level: 3,
                gen(rng) {
                    const v = rng.int(0, 2), u = rng.pick(['cm', 'm', 'ft']), w = rng.int(2, 15);
                    if (v === 0) {
                        const k = rng.int(2, 5), P = 2 * (k * w + w);
                        return mk(`The length of a rectangle is ${k} times its width. Its perimeter is ${P} ${u}. What is its area?`, CA.num(k * w * w, u2(u)),
                            R`The perimeter is \(2\times(${k}+1)=${2 * (k + 1)}\) widths: \(w=${P}\div${2 * (k + 1)}=${w}\). Length ${k * w}. Area \(${k * w}\times${w}=${k * w * w}\) ${u2(u)}.`, { kind: 'times', k, P });
                    }
                    if (v === 1) {
                        const d = rng.int(1, 9), P = 2 * (2 * w + d);
                        return mk(`A rectangle is ${d} ${u} longer than it is wide. Its perimeter is ${P} ${u}. What is its area?`, CA.num(w * (w + d), u2(u)),
                            R`Length + width \(=${P / 2}\), and the difference is ${d}, so width \(=(${P / 2}-${d})\div2=${w}\), length ${w + d}. Area: \(${w * (w + d)}\) ${u2(u)}.`, { kind: 'plus', d, P });
                    }
                    const d = rng.int(1, 9), ask = rng.pick(['perimeter', 'area']);
                    return mk(`If a rectangle's length is shortened by ${d} ${u} and its width stays the same, it becomes a square with an area of ${w * w} ${sq(u)}. What was the ${ask} of the original rectangle?`,
                        ask === 'area' ? CA.num(w * (w + d), u2(u)) : CA.num(2 * (2 * w + d), u),
                        R`The square's side is ${w} (\(${w}\times${w}=${w * w}\)), so the rectangle is \(${w + d}\times${w}\). ${ask === 'area' ? R`Area: \(${w * (w + d)}\)` : R`Perimeter: \(2\times(${w + d}+${w})=${2 * (2 * w + d)}\)`}.`,
                        { kind: 'shorten', d, S: w * w, ask });
                },
            },
            {
                id: 'staircase', name: 'Staircases', level: 3,
                gen(rng) {
                    const n = rng.int(3, 6), a = rng.int(1, 4), b = rng.int(1, 4), ask = rng.pick(['perimeter', 'area']);
                    const pts = stairPts(n, a, b), u = rng.pick(['cm', 'in', 'ft']);
                    const P = perimeter(pts), A = shoelace(pts);
                    return mk(`This staircase shape has ${n} steps. Each step is ${a} ${u} wide and ${b} ${u} tall, and all corners are right angles. What is the ${ask} of the shape?`,
                        ask === 'area' ? CA.num(A, u2(u)) : CA.num(P, u),
                        ask === 'area'
                            ? R`Column by column the shape is \(1+2+\dots+${n}=${n * (n + 1) / 2}\) blocks of \(${a}\times${b}\): \(${n * (n + 1) / 2}\times${a * b}=${A}\) ${u2(u)}.`
                            : R`Push the steps out: they fill the top and the left side of ${aN(n * a)} \(${n * a}\times${n * b}\) rectangle. Perimeter \(=2\times(${n * a}+${n * b})=${P}\) ${u}.`,
                        { kind: 'shape', pts, ask: ask === 'area' ? 'A' : 'P' },
                        F.row(shapeFig(pts, [[2, `${a}`], [3, `${b}`]], { grid: false })));
                },
            },
            {
                id: 'cut-pieces', name: 'Cutting a rectangle into pieces', level: 3,
                gen(rng) {
                    const L = rng.int(8, 20), W = rng.int(5, Math.min(14, L - 1)), a = rng.int(1, 3), b = rng.int(0, 2), u = rng.pick(['cm', 'in']);
                    const P0 = 2 * (L + W), tot = P0 + 2 * a * W + 2 * b * L, pieces = (a + 1) * (b + 1);
                    const cuts = `${a} straight cut${a > 1 ? 's' : ''} from top to bottom${b ? ` and ${b} straight cut${b > 1 ? 's' : ''} from side to side` : ''}`;
                    return mk(`A rectangle ${L} ${u} wide and ${W} ${u} tall is cut into ${pieces} smaller rectangles by ${cuts}, as shown. What is the sum of the perimeters of all ${pieces} pieces?`,
                        CA.num(tot, u),
                        R`The outside edge counts once: ${P0}. Each cut makes two new edges, one on each side: \(2\times${a}\times${W}${b ? R`+2\times${b}\times${L}` : ''}=${tot - P0}\). Total: \(${tot}\) ${u}.`,
                        { kind: 'cuts', L, W, a, b }, F.row(cutsFig(L, W, a, b)));
                },
            },
        ]),

        assignment: [
            ['rect-basics', 4], ['square-facts', 3], ['grid-shape', 4], ['tile-boxes', 4],
            ['cut-out-area', 4], ['cut-out-perimeter', 4], ['cut-out-tiles', 3], ['same-area', 3],
            ['same-perimeter', 3], ['bigger-tiles', 3], ['border-path', 3],
            ['squares-and-strips', 3], ['rect-conditions', 3], ['staircase', 3], ['cut-pieces', 3],
        ],
    });
})();
