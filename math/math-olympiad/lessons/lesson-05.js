/* Math Olympiad — Session 5: Counting Figures Systematically */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Counting helpers ─────────────────────────────────────────────────
    const C2 = n => n * (n - 1) / 2;
    const C3 = n => n * (n - 1) * (n - 2) / 6;
    const C4 = n => n * (n - 1) * (n - 2) * (n - 3) / 24;
    const tri = n => n * (n + 1) / 2;                                   // 1 + 2 + … + n
    const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
    /** Squares of every size in an r × c grid, listed by size. */
    const squaresBySize = (r, c) => range(1, Math.min(r, c)).map(k => (r - k + 1) * (c - k + 1));
    const sum = a => a.reduce((x, y) => x + y, 0);
    /** Triangles in a triangular grid of side n: [up, down] for each size. */
    function triGridCounts(n) {
        const up = range(1, n).map(k => tri(n - k + 1));
        const down = range(1, Math.floor(n / 2)).map(k => tri(n - 2 * k + 1));
        return { up, down };
    }
    const LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
    const POLY = { 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
    const polyName = n => POLY[n] || `${n}-sided polygon`;
    const an = w => (/^[aeiou8]/i.test(w) || /^1[18](?!\d)/.test(w) ? `an ${w}` : `a ${w}`);   // an 8…, an 11…, an 18…
    const tag = (o, topic) => { o.topic = topic; return o; };   // keeps one sheet from repeating a story
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** An r × c grid of unit squares. opt.shade = [row, col] colours one cell. */
    function gridFig(r, c, opt = {}) {
        const s = opt.cell || Math.min(26, Math.floor(270 / c), Math.floor(150 / r));
        const p = 4;
        let b = F.rect(p, p, c * s, r * s, { fill: FILL });
        if (opt.shade) b += F.rect(p + opt.shade[1] * s, p + opt.shade[0] * s, s, s, { fill: ACCENT, opacity: 0.75 });
        for (let i = 1; i < c; i++) b += F.line(p + i * s, p, p + i * s, p + r * s);
        for (let j = 1; j < r; j++) b += F.line(p, p + j * s, p + c * s, p + j * s);
        b += F.rect(p, p, c * s, r * s, { width: 2 });
        return F.svg(c * s + 2 * p, r * s + 2 * p, b, { label: `${r} by ${c} grid` });
    }
    /** n labelled points on a line. */
    function lineFig(n) {
        const W = Math.min(290, 40 + n * 26), gap = (W - 30) / (n - 1);
        let b = F.line(6, 20, W - 6, 20);
        for (let i = 0; i < n; i++) b += F.dot(15 + i * gap, 20, { r: 3 }) + F.text(15 + i * gap, 40, LET[i], { size: 12 });
        return F.svg(W, 48, b, { label: 'points on a line' });
    }
    /**
     * A triangle with k extra lines from the top corner to the base and h lines
     * parallel to the base.  Base points are spaced unevenly so it looks hand-drawn.
     */
    function fanGeom(k, h) {
        const W = 230, H = 150, apex = [W / 2, 10], L = [12, H - 8], Rt = [W - 12, H - 8];
        const xs = [0, ...range(1, k).map(i => i / (k + 1) + (i % 2 ? 0.03 : -0.03) / (k + 1) * 2), 1];
        const base = xs.map(t => [L[0] + t * (Rt[0] - L[0]), L[1]]);
        const levels = range(1, h).map(j => j / (h + 1) * 0.9 + 0.08);   // fraction of the way down
        return { W, H, apex, base, levels };
    }
    function fanFig(k, h) {
        const { W, H, apex, base, levels } = fanGeom(k, h);
        let b = F.poly([apex, base[0], base[base.length - 1]], { fill: FILL });
        for (const p of base.slice(1, -1)) b += F.line(apex[0], apex[1], p[0], p[1]);
        for (const t of levels) {
            const y = apex[1] + t * (base[0][1] - apex[1]);
            const x0 = apex[0] + t * (base[0][0] - apex[0]), x1 = apex[0] + t * (base[base.length - 1][0] - apex[0]);
            b += F.line(x0, y, x1, y);
        }
        b += F.poly([apex, base[0], base[base.length - 1]], { width: 2 });
        return F.svg(W, H, b, { label: 'triangle cut by lines' });
    }
    /** n rays from one point, all within a half-turn, labelled at their ends. */
    function raysFig(n, straight) {
        const W = 270, H = 140, O = [W / 2, H - 14];
        let b = '';
        const angs = straight ? range(0, n - 1).map(i => i * 180 / (n - 1) + (i && i < n - 1 ? (i % 2 ? 4 : -4) : 0))
            : range(0, n - 1).map(i => 8 + i * (164 / (n - 1)));
        angs.forEach((a, i) => {
            const [x, y] = F.polar(O[0], O[1], 110, a);
            b += F.line(O[0], O[1], x, y);
            const [lx, ly] = F.polar(O[0], O[1], 122, a);
            const lab = straight ? (i === 0 ? 'B' : i === n - 1 ? 'A' : '') : LET[i];
            if (lab) b += F.text(lx, ly + 4, lab, { size: 12 });
        });
        b += F.dot(O[0], O[1], { r: 3 }) + F.text(O[0], O[1] + 13, 'O', { size: 12 });
        return F.svg(W, H + 4, b, { label: 'rays from a point' });
    }
    /** An equilateral triangle cut into n rows of small triangles. */
    function triGridGeom(n) {
        const s = Math.min(48, Math.floor(220 / n)), hgt = s * Math.sqrt(3) / 2;
        const W = n * s + 12, H = n * hgt + 12;
        const pt = (row, i) => [6 + (n - row) * s / 2 + i * s, 6 + row * hgt];   // row 0 = top vertex, i = 0..row
        return { s, W, H, pt };
    }
    function triGridFig(n) {
        const { W, H, pt } = triGridGeom(n);
        let b = F.poly([pt(0, 0), pt(n, 0), pt(n, n)], { fill: FILL });
        for (let r = 1; r < n; r++) b += F.line(...pt(r, 0), ...pt(r, r));                // horizontal
        for (let i = 1; i < n; i++) {
            b += F.line(...pt(n - i, 0 + n - i), ...pt(n, n - i));                          // parallel to left side
            b += F.line(...pt(n - i, 0), ...pt(n, i));                                      // parallel to right side
        }
        b += F.poly([pt(0, 0), pt(n, 0), pt(n, n)], { width: 2 });
        return F.svg(W, H, b, { label: 'triangle grid' });
    }
    /** A regular polygon (dots at the corners); opt.diagFrom draws the diagonals from one corner. */
    function polyFig(n, opt = {}) {
        const c = 70, r = 60;
        const pts = range(0, n - 1).map(i => F.polar(c, c, r, 90 + i * 360 / n));
        let b = F.poly(pts, { fill: FILL });
        if (opt.diagFrom) for (let i = 2; i < n - 1; i++) b += F.line(...pts[0], ...pts[i], { stroke: ACCENT, dash: '4 3' });
        for (const p of pts) b += F.dot(p[0], p[1], { r: 3 });
        return F.svg(2 * c, 2 * c, b, { label: 'polygon' });
    }
    /** n points on a circle. */
    function circleFig(n) {
        const c = 70, r = 58;
        let b = F.circle(c, c, r, { stroke: '#a0aec0' });
        range(0, n - 1).forEach(i => { const [x, y] = F.polar(c, c, r, 90 + i * 360 / n + (i % 3) * 7); b += F.dot(x, y, { r: 3.5 }); });
        return F.svg(2 * c, 2 * c, b, { label: 'points on a circle' });
    }

    // Tutorial numbers
    const SQ3 = squaresBySize(3, 3), SQ8 = squaresBySize(8, 8);
    const TG3 = triGridCounts(3), TG4 = triGridCounts(4);

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'squares-nxn': p => p.chk.kind === 'all' && (p.chk.r === 3 || p.chk.r === 8),
    };
    function avoidCopies(lesson) {
        for (const g of lesson.practice) {
            const bad = AVOID[g.id];
            if (!bad) continue;
            const gen = g.gen;
            g.gen = function (rng) { for (;;) { const p = gen.call(this, rng); if (!bad(p, plain(p.q))) return p; } };
        }
        return lesson;
    }

    CA.register(avoidCopies({
        id: 5,

        tutorial: [
            {
                h: 'Count by size: squares in a grid',
                html: R`
                <p>How many squares are in a 3 by 3 grid? "Nine" is the first answer everyone gives — and it is wrong.
                   Small squares can join to make bigger ones. The way to never miss one (and never count one twice)
                   is to <strong>sort them by size</strong> and count each size separately.</p>
                ${F.row(gridFig(3, 3, { cell: 34 }), gridFig(3, 3, { cell: 34, shade: [0, 0] }))}
                <ul>
                    <li><strong>1×1:</strong> 3 in each row, 3 rows → ${m('3\\times3=9')}.</li>
                    <li><strong>2×2:</strong> its top-left corner can sit in 2 places across and 2 down → ${m('2\\times2=4')}.</li>
                    <li><strong>3×3:</strong> just the whole grid → ${m('1')}.</li>
                </ul>
                <p>Total: ${m(SQ3.join('+') + '=' + sum(SQ3))}.</p>
                <div class="ca-key"><strong>Key idea.</strong> In an \(n\times n\) grid there are \((n-k+1)^2\) squares of
                   size \(k\times k\). Adding all the sizes gives the sum of square numbers
                   \[ 1^2 + 2^2 + \dots + n^2 .\]
                   An 8×8 chessboard has ${m(SQ8.slice().reverse().join('+') + '=' + sum(SQ8))} squares.</div>
                <p>In a <strong>rectangle</strong> grid, say 3 by 5, a \(k\times k\) square fits in \((3-k+1)\) rows of
                   places and \((5-k+1)\) columns: ${m(squaresBySize(3, 5).map((x, i) => `${3 - i}\\times${5 - i}`).join('+') + '=' + sum(squaresBySize(3, 5)))}.</p>
                <div class="ca-tip"><strong>Shortcut you may meet:</strong> \(1^2+2^2+\dots+n^2=\dfrac{n(n+1)(2n+1)}{6}\).
                   For \(n=8\): \(\frac{8\times9\times17}{6}=204\). ✓</div>`,
            },
            {
                h: 'Rectangles: pick two lines each way',
                html: R`
                <p>Start with a strip of 4 squares. Count the rectangles by length: 4 of length 1, 3 of length 2, 2 of
                   length 3, 1 of length 4 — ${m('4+3+2+1=10')}.</p>
                ${F.row(gridFig(1, 4, { cell: 34 }))}
                <p>Another way to see it: the strip is drawn with 5 vertical lines, and every rectangle is fixed by
                   choosing its <strong>left edge and its right edge</strong> — two of the 5 lines. There are
                   ${m(R`\frac{5\times4}{2}=10`)} ways to choose 2 lines from 5.</p>
                <div class="ca-key"><strong>Key idea.</strong> A rectangle in a grid is fixed by choosing 2 of the vertical
                   lines and 2 of the horizontal lines. An \(m\times n\) grid has \(n+1\) vertical lines and \(m+1\) horizontal
                   ones, so the number of rectangles is
                   \[ (1+2+\dots+n)\times(1+2+\dots+m). \]</div>
                ${F.row(gridFig(2, 3, { cell: 34 }))}
                <p>A 2 by 3 grid: ${m('(1+2+3)\\times(1+2)=6\\times3=18')} rectangles. Squares are rectangles too, so
                   they are included; if a problem asks for rectangles that are <em>not</em> squares, subtract the
                   squares: ${m(`18-${sum(squaresBySize(2, 3))}=${18 - sum(squaresBySize(2, 3))}`)}.</p>`,
            },
            {
                h: 'Segments, handshakes and games',
                html: R`
                <p>Five points sit on a line. How many segments have two of them as endpoints?</p>
                ${F.row(lineFig(5))}
                <p>Count in an organized list: from A there are 4 segments (AB, AC, AD, AE); from B, 3 new ones (BC, BD,
                   BE — BA is already counted); from C, 2; from D, 1. Total ${m('4+3+2+1=10')}.</p>
                <div class="ca-key"><strong>The handshake count.</strong> If each of \(n\) things is paired once with every other
                   one, there are
                   \[ 1+2+\dots+(n-1) = \frac{n(n-1)}{2} \]
                   pairs. Why? Each of the \(n\) people shakes \(n-1\) hands, but that counts every handshake
                   <strong>twice</strong> (once for each person), so divide by 2.</div>
                <p>The same count answers many different stories: handshakes among \(n\) people, games in a
                   tournament where everyone plays everyone once, segments between \(n\) points, lines through \(n\)
                   points with no three in a line.</p>
                <div class="ca-warn"><strong>Does order matter?</strong> If every friend <em>sends a card</em> to every
                   other friend, Ana→Ben and Ben→Ana are two different cards: \(n(n-1)\), with no dividing by 2. Same
                   for train tickets "from A to B" and "from B to A", and for tournaments with home and away games.</div>`,
            },
            {
                h: 'Triangles in a figure',
                html: R`
                <p>Lines drawn from the top corner of a triangle to its base cut it into slices. How many triangles
                   are there in all?</p>
                ${F.row(fanFig(2, 0), fanFig(2, 1))}
                <p>Every triangle in the left figure has its top at the apex and its bottom side on the base. So a
                   triangle is the same as a <strong>segment on the base</strong>. The base has 4 points, so there are
                   ${m(R`\frac{4\times3}{2}=6`)} triangles.</p>
                <p>In the right figure a line parallel to the base crosses the slices. Now the bottom side of a
                   triangle can be on the base <em>or</em> on the crossing line: ${m('2\\times6=12')} triangles.</p>
                <div class="ca-key"><strong>Key idea.</strong> Turn the figure into something you already know how to count.
                   With \(k\) lines from the apex and \(h\) lines across, the count is \((h+1)\times\frac{(k+2)(k+1)}{2}\).</div>
                <div class="ca-tip"><strong>Angles work the same way.</strong> \(n\) rays from one point, all on one
                   side of a line, make \(\frac{n(n-1)}{2}\) angles: an angle is just a choice of 2 rays.</div>`,
            },
            {
                h: 'Triangles in a triangle grid',
                html: R`
                <p>A big triangle is cut into small equal triangles, 3 on each side. Sort the triangles by
                   <strong>size</strong> and by <strong>direction</strong> (pointing up ▲ or down ▼).</p>
                ${F.row(triGridFig(3), triGridFig(4))}
                <table>
                    <tr><th>Side 3</th><th>size 1</th><th>size 2</th><th>size 3</th></tr>
                    <tr><td>▲ up</td>${TG3.up.map(x => `<td>${x}</td>`).join('')}</tr>
                    <tr><td>▼ down</td><td>${TG3.down[0]}</td><td>0</td><td>0</td></tr>
                </table>
                <p>Total for side 3: ${m(TG3.up.join('+') + '+' + TG3.down.join('+') + '=' + (sum(TG3.up) + sum(TG3.down)))}.
                   For side 4: up ${m(TG4.up.join('+') + '=' + sum(TG4.up))}, down ${m(TG4.down.join('+') + '=' + sum(TG4.down))}, total
                   ${sum(TG4.up) + sum(TG4.down)}.</p>
                <div class="ca-warn"><strong>Easy to miss:</strong> the upside-down triangles, and the big upside-down
                   triangle of size 2 inside a side-4 grid. Upward triangles of size \(k\) in a side-\(n\) grid number
                   \(1+2+\dots+(n-k+1)\); downward ones of size \(k\) only exist when \(2k\le n\) and number
                   \(1+2+\dots+(n-2k+1)\).</div>`,
            },
            {
                h: 'Polygons, circles, and counting what you do not want',
                html: R`
                <p><strong>Diagonals.</strong> From each corner of an \(n\)-gon you can draw a diagonal to every corner
                   except itself and its 2 neighbours: \(n-3\) diagonals. Each diagonal has two ends, so</p>
                <div class="ca-formula">\[ \text{diagonals} = \frac{n(n-3)}{2} \]</div>
                ${F.row(polyFig(6, { diagFrom: true }), circleFig(7))}
                <p>A hexagon has ${m(R`\frac{6\times3}{2}=9`)} diagonals.</p>
                <p><strong>Points on a circle.</strong> No three points on a circle are in a line, so <em>any</em> 3 of them
                   make a triangle. With 7 points: pick the first corner (7 ways), the second (6), the third (5) —
                   ${m('7\\times6\\times5=210')} — but each triangle was picked in \(3\times2\times1=6\) orders:
                   ${m('210\\div6=35')} triangles.</p>
                <div class="ca-key"><strong>Count what you don't want, then subtract.</strong> At a party of 5 couples,
                   everyone shakes hands with everyone except their own partner. All pairs of 10 people:
                   ${m(R`\frac{10\times9}{2}=45`)}; minus the 5 partner pairs: 40 handshakes.</div>
                <div class="ca-tip"><strong>Stuck?</strong> Solve a smaller case (a 2×2 grid, 3 people), look for the
                   pattern, then use it on the big case. And always list in an order (by size, by first letter) so
                   nothing is counted twice.</div>`,
            },
        ],

        summary: [
            { topic: 'Grids', points: [
                R`Squares in \(n\times n\): \(1^2+2^2+\dots+n^2\). Size \(k\): \((n-k+1)^2\).`,
                R`Squares in \(m\times n\): add \((m-k+1)(n-k+1)\) for each size \(k\).`,
                R`Rectangles in \(m\times n\): \((1+\dots+m)(1+\dots+n)\) — choose 2 lines each way.`,
            ] },
            { topic: 'Pairs', points: [
                R`Handshakes, games, segments, lines: \(\frac{n(n-1)}{2}\).`,
                R`Order matters (cards, tickets, home-and-away): \(n(n-1)\).`,
                R`Diagonals of an \(n\)-gon: \(\frac{n(n-3)}{2}\). Triangles from \(n\) points on a circle: \(\frac{n(n-1)(n-2)}{6}\).`,
            ] },
            { topic: 'Triangles in figures', points: [
                'Fan from one corner: count segments on the base; multiply by the number of crossing lines + 1.',
                'Triangle grid: sort by size and by up/down.',
                'Count what you do not want and subtract.',
            ] },
        ],

        examples: [
            {
                title: 'Squares on a board',
                q: 'How many squares of any size are on a 5 by 5 board?',
                fig: F.row(gridFig(5, 5, { cell: 24 })),
                steps: [
                    R`Sort by size. A \(k\times k\) square fits in \((5-k+1)\) places across and down.`,
                    R`1×1: 25; 2×2: 16; 3×3: 9; 4×4: 4; 5×5: 1.`,
                    R`${m('25+16+9+4+1=55')}.`,
                ],
                answer: '55 squares',
            },
            {
                title: 'Rectangles in a grid',
                q: 'How many rectangles (of any size, squares included) are in a 3 by 4 grid?',
                fig: F.row(gridFig(3, 4, { cell: 28 })),
                steps: [
                    R`The grid has 5 vertical lines and 4 horizontal lines.`,
                    R`Choose the left and right edges: ${m('1+2+3+4=10')} ways. Choose the top and bottom: ${m('1+2+3=6')} ways.`,
                    R`${m('10\\times6=60')} rectangles.`,
                ],
                answer: '60 rectangles',
            },
            {
                title: 'A round-robin tournament',
                q: 'Each of the 12 teams in a chess league plays every other team exactly once. How many games are played?',
                steps: [
                    R`Each team plays 11 games: ${m('12\\times11=132')}.`,
                    R`Every game was counted twice (once for each team): ${m('132\\div2=66')}.`,
                ],
                answer: '66 games',
            },
            {
                title: 'Triangles in a sliced triangle',
                q: 'Three lines are drawn from the top corner of a triangle to its base, and one line is drawn across, parallel to the base. How many triangles are in the figure?',
                fig: F.row(fanFig(3, 1)),
                steps: [
                    R`The base has ${m('3+2=5')} points, so it has ${m(R`\frac{5\times4}{2}=10`)} segments — 10 triangles stand on the base.`,
                    R`The crossing line is cut into the same pattern: 10 more triangles stand on it.`,
                    R`${m('10+10=20')} triangles.`,
                ],
                answer: '20 triangles',
            },
            {
                title: 'A triangle grid',
                q: 'A big triangle is divided into 16 small triangles, 4 along each side. How many triangles of any size are there?',
                fig: F.row(triGridFig(4)),
                steps: [
                    R`Pointing up — size 1: ${TG4.up[0]}, size 2: ${TG4.up[1]}, size 3: ${TG4.up[2]}, size 4: ${TG4.up[3]}. That is ${sum(TG4.up)}.`,
                    R`Pointing down — size 1: ${TG4.down[0]}, size 2: ${TG4.down[1]}. That is ${sum(TG4.down)}.`,
                    R`${m(`${sum(TG4.up)}+${sum(TG4.down)}=${sum(TG4.up) + sum(TG4.down)}`)}.`,
                ],
                answer: `${sum(TG4.up) + sum(TG4.down)} triangles`,
            },
            {
                title: 'Rectangles that are not squares',
                q: 'How many rectangles in a 4 by 4 grid are not squares?',
                fig: F.row(gridFig(4, 4, { cell: 26 })),
                steps: [
                    R`All rectangles: ${m('(1+2+3+4)\\times(1+2+3+4)=10\\times10=100')}.`,
                    R`Squares: ${m('16+9+4+1=30')}.`,
                    R`Not squares: ${m('100-30=70')}.`,
                ],
                answer: '70 rectangles',
            },
        ],

        practice: [
            {
                id: 'squares-nxn', name: 'Squares in a square grid', level: 1,
                gen(rng) {
                    const n = rng.int(3, 12), by = squaresBySize(n, n), tot = sum(by);
                    const kind = rng.pick(['all', 'all', 'big', 'more', n >= 5 ? 'atleast' : 'all']);
                    const where = n === 8 ? rng.pick(['an 8 by 8 chessboard', 'an 8 by 8 grid']) : n === 3 && rng.bool() ? 'a tic-tac-toe board (a 3 by 3 grid)' : `${an(`${n} by ${n}`)} grid`;
                    const fig = n <= 7 ? F.row(gridFig(n, n)) : undefined;
                    if (kind === 'big') return mk(`How many squares <strong>larger than 1×1</strong> are on ${where}?`, CA.num(tot - n * n, 'squares'),
                        R`By size: ${by.map((x, i) => `${i + 1}×${i + 1}: ${x}`).join(', ')}. Leave out the ${n * n} small ones: ${m(by.slice(1).join('+') + '=' + (tot - n * n))}.`, { r: n, c: n, kind }, fig);
                    if (kind === 'atleast') {
                        const k = rng.int(3, n - 1), a = sum(by.slice(k - 1));
                        return mk(`How many squares on ${where} have sides at least ${k} small squares long?`, CA.num(a, 'squares'),
                            R`Count only sizes ${k}×${k} up to ${n}×${n}: a ${'k×k'} square fits in \((${n}-k+1)^2\) places, so ${m(by.slice(k - 1).join('+') + '=' + a)}.`, { r: n, c: n, kind, k }, fig);
                    }
                    if (kind === 'more') return mk(`How many more squares of all sizes does ${an(`${n + 1} by ${n + 1}`)} grid have than ${an(`${n} by ${n}`)} grid?`, CA.num((n + 1) ** 2, 'squares'),
                        R`Every size count goes up to the next square number, so the difference is the new biggest term: ${m(`${sum(squaresBySize(n + 1, n + 1))}-${tot}=${(n + 1) ** 2}`)}, which is ${m(`${n + 1}^2`)}.`, { r: n, c: n, kind }, undefined);
                    return mk(`How many squares of any size are on ${where}?`, CA.num(tot, 'squares'),
                        R`Count by size: ${by.map((x, i) => `${i + 1}×${i + 1}: ${x}`).join(', ')}. Total ${m(by.join('+') + '=' + tot)}.`, { r: n, c: n, kind }, fig);
                },
            },
            {
                id: 'squares-one-size', name: 'Squares of one size', level: 1,
                gen(rng) {
                    const r = rng.int(3, 9), c = rng.int(r, 10), k = rng.int(2, Math.min(r, c) - (r > 3 ? 1 : 0));
                    const a = (r - k + 1) * (c - k + 1);
                    return mk(`How many ${k}×${k} squares can you find in ${an(`${r} by ${c}`)} grid of small squares? (They may overlap.)`, CA.num(a, 'squares'),
                        R`The top-left corner of a ${k}×${k} square can be in ${m(`${c}-${k}+1=${c - k + 1}`)} columns and ${m(`${r}-${k}+1=${r - k + 1}`)} rows: ${m(`${c - k + 1}\\times${r - k + 1}=${a}`)}.`, { r, c, k },
                        r <= 7 && c <= 10 ? F.row(gridFig(r, c)) : undefined);
                },
            },
            {
                id: 'segments-line', name: 'Segments between points', level: 1,
                gen(rng) {
                    const n = rng.int(4, 14);
                    const v = rng.pick(['seg', 'seg', 'road', 'lines']);
                    if (v === 'road') return mk(`There are ${n} towns along a straight road. A road sign is needed for every pair of towns, telling the distance between them. How many different pairs of towns are there?`,
                        CA.num(C2(n), 'pairs'), R`The first town pairs with ${n - 1} others, the next with ${n - 2} new ones, … : ${m(`${n - 1}+${n - 2}+\\dots+1=\\frac{${n}\\times${n - 1}}{2}=${C2(n)}`)}.`, { n, v });
                    if (v === 'lines') return mk(`${NUMW[n] ? NUMW[n][0].toUpperCase() + NUMW[n].slice(1) : n} points are marked on a page, and no three of them lie on one straight line. How many straight lines can be drawn through two of the points?`,
                        CA.num(C2(n), 'lines'), R`Each line is a pair of points: ${m(`\\frac{${n}\\times${n - 1}}{2}=${C2(n)}`)}.`, { n, v });
                    return mk(`${n} points ${LET[0]}, ${LET[1]}, …, ${LET[n - 1]} are marked on a straight line. How many segments have two of these points as their endpoints?`,
                        CA.num(C2(n), 'segments'), R`From ${LET[0]}: ${n - 1}, from ${LET[1]}: ${n - 2} new ones, and so on: ${m(`${n - 1}+${n - 2}+\\dots+1=${C2(n)}`)}.`, { n, v },
                        n <= 9 ? F.row(lineFig(n)) : undefined);
                },
            },
            {
                id: 'handshakes', name: 'Handshakes and games', level: 1,
                gen(rng) {
                    const n = rng.int(5, 30);
                    const [q, unit, t] = rng.pick([
                        [`At a meeting, each of the ${n} people shakes hands once with every other person. How many handshakes are there?`, 'handshakes', 'hs-meet'],
                        [`${n} teams play in a league. Each team plays every other team exactly once. How many games are played?`, 'games', 'hs-league'],
                        [`After the game, each of the ${n} players gives every other player a high five, once. How many high fives are there?`, 'high fives', 'hs-five'],
                        [`${n} friends each phone every other friend once to plan a party, and each call is between two friends. How many calls is that if every pair of friends talks exactly once?`, 'calls', 'hs-call'],
                    ]);
                    return tag(mk(q, CA.num(C2(n), unit), R`Each of the ${n} makes ${n - 1}, but that counts every one twice: ${m(`\\frac{${n}\\times${n - 1}}{2}=${C2(n)}`)}.`, { n }), t);
                },
            },
            {
                id: 'rect-strip', name: 'Rectangles in a strip', level: 1,
                gen(rng) {
                    const n = rng.int(3, 20), notSq = rng.bool(0.35);
                    const t = tri(n);
                    return mk(`A strip is made of ${n} squares in a row. How many rectangles${notSq ? ' that are <strong>not</strong> squares' : ' (squares included)'} can be found in the strip?`,
                        CA.num(notSq ? t - n : t, 'rectangles'),
                        R`By length: ${n} of length 1, ${n - 1} of length 2, …, 1 of length ${n}: ${m(`${n}+${n - 1}+\\dots+1=${t}`)}.` + (notSq ? R` The ${n} of length 1 are squares: ${m(`${t}-${n}=${t - n}`)}.` : ''),
                        { n, notSq }, n <= 10 ? F.row(gridFig(1, n)) : undefined);
                },
            },
            {
                id: 'squares-mxn', name: 'Squares in a rectangle grid', level: 2,
                gen(rng) {
                    const r = rng.int(2, 7), c = rng.int(r + 1, 12), by = squaresBySize(r, c), tot = sum(by);
                    const fits = R`A ${'k×k'} square fits in \((${r}-k+1)\) rows of places and \((${c}-k+1)\) columns: ${m(by.map((x, i) => `${r - i}\\times${c - i}`).join('+'))} ${m('=' + by.join('+') + '=' + tot)}`;
                    if (rng.bool(0.3)) return mk(`How many squares <strong>larger than 1×1</strong> are in ${an(`${r} by ${c}`)} grid?`, CA.num(tot - r * c, 'squares'),
                        fits + R`. Leave out the ${r * c} small squares: ${m(`${tot}-${r * c}=${tot - r * c}`)}.`, { r, c, big: true }, F.row(gridFig(r, c)));
                    return mk(`How many squares of any size are in ${an(`${r} by ${c}`)} grid?`, CA.num(tot, 'squares'), fits + '.',
                        { r, c }, F.row(gridFig(r, c)));
                },
            },
            {
                id: 'rectangles-grid', name: 'Rectangles in a grid', level: 2,
                gen(rng) {
                    const r = rng.int(2, 7), c = rng.int(2, 10);
                    const a = tri(r) * tri(c);
                    return mk(`How many rectangles of any size (squares count as rectangles) are in ${an(`${r} by ${c}`)} grid?`, CA.num(a, 'rectangles'),
                        R`Pick 2 of the ${c + 1} vertical lines (${m(`1+\\dots+${c}=${tri(c)}`)} ways) and 2 of the ${r + 1} horizontal lines (${m(`1+\\dots+${r}=${tri(r)}`)} ways): ${m(`${tri(c)}\\times${tri(r)}=${a}`)}.`,
                        { r, c }, F.row(gridFig(r, c)));
                },
            },
            {
                id: 'triangles-fan', name: 'Triangles and angles in a fan', level: 2,
                gen(rng) {
                    const v = rng.pick(['all', 'all', 'inner', 'apex', 'rays', 'straight']);
                    const p = (() => {
                    if (v === 'all' || v === 'inner' || v === 'apex') {
                        const k = rng.int(v === 'inner' ? 2 : 1, 10), pts = k + 2;
                        const lines = `${NUMW[k] ? NUMW[k][0].toUpperCase() + NUMW[k].slice(1) : k} ${k === 1 ? 'line is' : 'lines are'} drawn from the top corner of a triangle to its base, as shown.`;
                        if (v === 'apex') return mk(`${lines} How many angles with their vertex at the top corner can you find in the figure?`,
                            CA.num(C2(pts), 'angles'),
                            R`There are ${pts} segments leaving the top corner (the two sides of the big triangle and the ${k} drawn ${k === 1 ? 'line' : 'lines'}). An angle is a choice of 2 of them: ${m(`\\frac{${pts}\\times${pts - 1}}{2}=${C2(pts)}`)}.`, { rays: pts }, F.row(fanFig(k, 0)));
                        if (v === 'inner') return mk(`${lines} How many triangles in the figure use <strong>neither</strong> the left side nor the right side of the big triangle as one of their sides?`,
                            CA.num(C2(k), 'triangles'),
                            R`Every triangle stands on a segment of the base. Using neither outer side means both ends of that segment are among the ${k} inner points: ${m(`\\frac{${k}\\times${k - 1}}{2}=${C2(k)}`)}.`, { k, h: 0, inner: true }, F.row(fanFig(k, 0)));
                        return mk(`${lines} How many triangles of any size are in the figure?`, CA.num(C2(pts), 'triangles'),
                            R`Every triangle has its top at the apex and its bottom on the base, so count segments on the base. The base has ${pts} points: ${m(`\\frac{${pts}\\times${pts - 1}}{2}=${C2(pts)}`)}.`, { k, h: 0 }, F.row(fanFig(k, 0)));
                    }
                    if (v === 'straight') {
                        const n = rng.int(1, 9), N = n + 2;
                        return mk(`Point O lies on the straight line AB. ${n === 1 ? 'One ray is' : `${NUMW[n][0].toUpperCase() + NUMW[n].slice(1)} rays are`} drawn from O on the same side of AB, as shown. Using OA, OB and the ${n === 1 ? 'ray' : 'rays'}, how many angles smaller than 180° are there?`,
                            CA.num(C2(N) - 1, 'angles'),
                            R`There are ${N} rays in all (OA and OB included), and any 2 of them make an angle: ${m(`\\frac{${N}\\times${N - 1}}{2}=${C2(N)}`)}. But OA and OB make a straight angle of 180°, which does not count: ${m(`${C2(N)}-1=${C2(N) - 1}`)}.`,
                            { straight: n }, F.row(raysFig(N, true)));
                    }
                    const n = rng.int(3, 14);
                    return mk(`${n} rays start at point O, as shown (all on one side of a straight line through O). How many angles smaller than 180° are formed by pairs of these rays?`,
                        CA.num(C2(n), 'angles'), R`An angle is a choice of 2 rays: ${m(`${n - 1}+${n - 2}+\\dots+1=\\frac{${n}\\times${n - 1}}{2}=${C2(n)}`)}.`, { rays: n }, F.row(raysFig(n)));
                    })();
                    return tag(p, v === 'inner' ? 'fan-all' : 'fan-' + v);
                },
            },
            {
                id: 'games-reverse', name: 'How many players?', level: 2,
                gen(rng) {
                    const n = rng.int(5, 25), dbl = rng.bool(0.35);
                    const G = dbl ? n * (n - 1) : C2(n);
                    const tennis = rng.bool(), unit = dbl ? 'teams' : tennis ? 'players' : 'people';
                    const q = dbl
                        ? `In a soccer league every team plays every other team twice, once at home and once away. ${G} games are played in all. How many teams are in the league?`
                        : tennis ? `In a tennis tournament, every player plays every other player exactly once. ${G} matches are played. How many players are there?`
                            : `At a party everyone shook hands with everyone else exactly once. There were ${G} handshakes. How many people were at the party?`;
                    return tag(mk(q, CA.num(n, unit),
                        dbl ? R`Each ordered pair is a game: \(n(n-1)=${G}\). Two neighbouring numbers that multiply to ${G}: ${m(`${n}\\times${n - 1}`)}. So \(n=${n}\).`
                            : R`\(\frac{n(n-1)}{2}=${G}\), so \(n(n-1)=${2 * G}\). Two neighbouring numbers that multiply to ${2 * G}: ${m(`${n}\\times${n - 1}`)}. So \(n=${n}\).`, { n, dbl, G }), 'gr-' + unit);
                },
            },
            {
                id: 'diagonals', name: 'Diagonals of a polygon', level: 2,
                gen(rng) {
                    const n = rng.int(5, 20);
                    const d = n * (n - 3) / 2;
                    const v = rng.pick(['count', 'count', 'rev', 'more']);
                    if (v === 'rev') return mk(`A convex polygon has ${d} diagonals. How many sides does it have?`, CA.num(n, 'sides'),
                        R`\(\frac{n(n-3)}{2}=${d}\), so \(n(n-3)=${2 * d}\): two numbers 3 apart that multiply to ${2 * d} are ${n} and ${n - 3}. So \(n=${n}\).`, { n, rev: true });
                    if (v === 'more') {
                        const d2 = (n + 1) * (n - 2) / 2;
                        return mk(`How many more diagonals does a convex polygon with ${n + 1} sides have than a convex polygon with ${n} sides?`, CA.num(d2 - d, 'diagonals'),
                            R`${m(`\\frac{${n + 1}\\times${n - 2}}{2}-\\frac{${n}\\times${n - 3}}{2}=${d2}-${d}=${d2 - d}`)}. (Shortcut: the new corner sends ${n - 2} diagonals, and one old side becomes a diagonal: ${m(`${n - 2}+1=${n - 1}`)}.)`, { n, more: true });
                    }
                    return mk(`How many diagonals does ${an(polyName(n))} (${n} sides, convex) have?`, CA.num(d, 'diagonals'),
                        R`From each corner, ${n - 3} diagonals (not to itself or its two neighbours). Each diagonal has two ends: ${m(`\\frac{${n}\\times${n - 3}}{2}=${d}`)}.`, { n }, n <= 10 ? F.row(polyFig(n)) : undefined);
                },
            },
            {
                id: 'ordered-pairs', name: 'When order matters', level: 2,
                gen(rng) {
                    const n = rng.int(4, 20);
                    const ctx = rng.pick([
                        [`Each of ${n} friends sends a holiday card to every other friend. How many cards are sent?`, 'cards', 'card from A to B is different from the card from B to A'],
                        [`A railway line has ${n} stations. A ticket shows the station you leave from and the station you go to. How many different tickets are needed?`, 'tickets', 'ticket from A to B is different from the ticket from B to A'],
                        [`In a class of ${n} students, every student writes a thank-you note to every other student. How many notes are written?`, 'notes', 'note from A to B is different from the note from B to A'],
                    ]);
                    return mk(ctx[0], CA.num(n * (n - 1), ctx[1]), R`Each of the ${n} needs one for each of the other ${n - 1}, and the ${ctx[2]}, so do not divide by 2: ${m(`${n}\\times${n - 1}=${n * (n - 1)}`)}.`, { n });
                },
            },
            {
                id: 'fan-crossed', name: 'Triangles with crossing lines', level: 3,
                gen(rng) {
                    const k = rng.int(1, 6), h = rng.pick([1, 2, 2, 3, 4]), pts = k + 2;
                    const setup = `In the figure, ${k} ${k === 1 ? 'line goes' : 'lines go'} from the top corner of the triangle to its base, and ${h} ${h === 1 ? 'line crosses' : 'lines cross'} the triangle parallel to the base.`;
                    if (rng.bool(0.4)) {
                        const a = C2(h + 1) * C2(pts);
                        return mk(`${setup} How many trapezoids (four-sided shapes with two parallel sides) of any size are in the figure?`, CA.num(a, 'trapezoids'),
                            R`A trapezoid has its top and bottom on 2 of the ${h + 1} parallel lines (the base included): ${m(`\\frac{${h + 1}\\times${h}}{2}=${C2(h + 1)}`)} ways. Its slanted sides are 2 of the ${pts} lines through the top corner (the sides of the big triangle included): ${m(`\\frac{${pts}\\times${pts - 1}}{2}=${C2(pts)}`)} ways. ${m(`${C2(h + 1)}\\times${C2(pts)}=${a}`)}.`,
                            { k, h, trap: true }, F.row(fanFig(k, h)));
                    }
                    const a = (h + 1) * C2(pts);
                    return mk(`${setup} How many triangles of any size are in the figure?`,
                        CA.num(a, 'triangles'),
                        R`A triangle needs its top at the apex and its bottom side on the base or on one of the ${h} crossing ${h === 1 ? 'line' : 'lines'}: ${h + 1} choices. Each of those lines is cut at ${pts} points, giving ${m(`\\frac{${pts}\\times${pts - 1}}{2}=${C2(pts)}`)} segments. ${m(`${h + 1}\\times${C2(pts)}=${a}`)}.`,
                        { k, h }, F.row(fanFig(k, h)));
                },
            },
            {
                id: 'tri-grid', name: 'Triangles in a triangle grid', level: 3,
                gen(rng) {
                    const n = rng.int(2, 7), { up, down } = triGridCounts(n);
                    const kind = n === 2 ? rng.pick(['all', 'up']) : rng.pick(['all', 'all', 'up', 'down', 'size']);
                    const k = n === 2 ? 2 : rng.int(2, n - 1);
                    const tot = sum(up) + sum(down);
                    const intro = `A big triangle is divided into ${n * n} small equal triangles, ${n} along each side, as shown.`;
                    if (kind === 'up') return mk(`${intro} How many triangles of any size point <strong>up</strong> (the same way as the big triangle)?`, CA.num(sum(up), 'triangles'),
                        R`By size: ${up.map((x, i) => `size ${i + 1}: ${x}`).join(', ')}. ${m(up.join('+') + '=' + sum(up))}.`, { n, kind }, F.row(triGridFig(n)));
                    if (kind === 'down' && n >= 2) return mk(`${intro} How many triangles of any size point <strong>down</strong> (upside down)?`, CA.num(sum(down), 'triangles'),
                        R`By size: ${down.map((x, i) => `size ${i + 1}: ${x}`).join(', ')}${down.length === 1 ? '' : R`. ${m(down.join('+') + '=' + sum(down))}`}. (A size-\(k\) upside-down triangle needs \(2k\le ${n}\).)`, { n, kind }, F.row(triGridFig(n)));
                    if (kind === 'size') {
                        const a = up[k - 1] + (down[k - 1] || 0);
                        return mk(`${intro} How many triangles have sides ${k} times as long as a small triangle (count both directions)?`, CA.num(a, 'triangles'),
                            R`Pointing up: ${up[k - 1]}. Pointing down: ${down[k - 1] || 0}${down[k - 1] ? '' : ` (need \\(2\\times${k}\\le${n}\\))`}. Total ${a}.`.replace(/\\\\/g, '\\'), { n, kind, k }, F.row(triGridFig(n)));
                    }
                    return mk(`${intro} How many triangles of any size are in the figure?`, CA.num(tot, 'triangles'),
                        R`Up: ${m(up.join('+') + '=' + sum(up))}. Down: ${m(down.join('+') + '=' + sum(down))}. Total ${tot}.`, { n, kind: 'all' }, F.row(triGridFig(n)));
                },
            },
            {
                id: 'rect-shaded', name: 'Rectangles through a square', level: 3,
                gen(rng) {
                    const r = rng.int(2, 5), c = rng.int(3, 7);
                    const i = rng.int(0, r - 1), j = rng.int(0, c - 1);
                    if (rng.bool(0.35)) {
                        const a = tri(r) * tri(c) - sum(squaresBySize(r, c));
                        return mk(`How many rectangles in ${an(`${r} by ${c}`)} grid are <strong>not</strong> squares?`, CA.num(a, 'rectangles'),
                            R`All rectangles: ${m(`${tri(c)}\\times${tri(r)}=${tri(r) * tri(c)}`)}. Squares: ${m(squaresBySize(r, c).join('+') + '=' + sum(squaresBySize(r, c)))}. Not squares: ${m(`${tri(r) * tri(c)}-${sum(squaresBySize(r, c))}=${a}`)}.`,
                            { r, c, kind: 'notsq' }, F.row(gridFig(r, c)));
                    }
                    const L = j + 1, Rr = c - j, T = i + 1, B = r - i;
                    const a = L * Rr * T * B;
                    return mk(`How many rectangles (squares included) in this ${r} by ${c} grid contain the shaded square?`, CA.num(a, 'rectangles'),
                        R`The left edge can be any of the ${L} vertical ${L === 1 ? 'line' : 'lines'} on or left of the shaded square's left side, and the right edge any of the ${Rr} on or right of its right side. In the same way there ${T === 1 ? 'is 1 choice' : `are ${T} choices`} for the top edge and ${B} for the bottom: ${m(`${L}\\times${Rr}\\times${T}\\times${B}=${a}`)}.`,
                        { r, c, i, j, kind: 'shade' }, F.row(gridFig(r, c, { shade: [i, j] })));
                },
            },
            {
                id: 'handshake-twist', name: 'Handshakes with a twist', level: 3,
                gen(rng) {
                    const v = rng.pick(['couples', 'teams', 'circle-tri', 'circle-quad', 'leftover']);
                    if (v === 'couples') {
                        const n = rng.int(3, 12), all = C2(2 * n);
                        return mk(`${n} married couples go to a party. Everyone shakes hands once with everyone else, except that nobody shakes hands with their own partner. How many handshakes are there?`,
                            CA.num(all - n, 'handshakes'), R`All pairs of ${2 * n} people: ${m(`\\frac{${2 * n}\\times${2 * n - 1}}{2}=${all}`)}. Take away the ${n} partner pairs: ${all - n}.`, { v, n });
                    }
                    if (v === 'teams') {
                        const t = rng.int(2, 4), s = rng.int(3, 8), N = t * s;
                        const a = C2(N) - t * C2(s);
                        return mk(`After a tournament, ${t} teams of ${s} players line up. Every player shakes hands with every player on the <strong>other</strong> ${t === 2 ? 'team' : 'teams'}, but not with teammates. How many handshakes are there?`,
                            CA.num(a, 'handshakes'), R`All pairs of ${N} players: ${C2(N)}. Pairs of teammates: ${m(`${t}\\times\\frac{${s}\\times${s - 1}}{2}=${t * C2(s)}`)}. ${m(`${C2(N)}-${t * C2(s)}=${a}`)}.`, { v, t, s });
                    }
                    if (v === 'leftover') {
                        const n = rng.int(6, 16), x = rng.int(1, 3), a = C2(n - x) + (n - x) * 0;
                        return mk(`At a meeting of ${n} people, everyone shakes hands with everyone else once — except ${x === 1 ? 'one person, who arrives late and shakes no hands' : `${x} people, who arrive late and shake no hands at all`}. How many handshakes are there?`,
                            CA.num(a, 'handshakes'), R`Only ${n - x} people shake hands: ${m(`\\frac{${n - x}\\times${n - x - 1}}{2}=${a}`)}.`, { v, n, x });
                    }
                    const n = rng.int(5, 12);
                    if (v === 'circle-tri') return mk(`${n} points are marked on a circle. How many triangles have all three corners at these points?`, CA.num(C3(n), 'triangles'),
                        R`Choose the corners in order: ${m(`${n}\\times${n - 1}\\times${n - 2}=${n * (n - 1) * (n - 2)}`)}. Each triangle is counted ${m('3\\times2\\times1=6')} times: ${m(`${n * (n - 1) * (n - 2)}\\div6=${C3(n)}`)}.`, { v, n }, n <= 10 ? F.row(circleFig(n)) : undefined);
                    return mk(`${n} points are marked on a circle. How many quadrilaterals (4-sided shapes) have all four corners at these points?`, CA.num(C4(n), 'quadrilaterals'),
                        R`Choose 4 corners in order: ${m(`${n}\\times${n - 1}\\times${n - 2}\\times${n - 3}=${n * (n - 1) * (n - 2) * (n - 3)}`)}. Each shape is counted ${m('4\\times3\\times2\\times1=24')} times: ${C4(n)}.`, { v, n }, n <= 10 ? F.row(circleFig(n)) : undefined);
                },
            },
        ],

        assignment: [
            ['squares-nxn', 3], ['squares-one-size', 3], ['segments-line', 3], ['handshakes', 3], ['rect-strip', 3],
            ['squares-mxn', 4], ['rectangles-grid', 4], ['triangles-fan', 4], ['games-reverse', 4], ['diagonals', 3], ['ordered-pairs', 4],
            ['fan-crossed', 3], ['tri-grid', 3], ['rect-shaded', 3], ['handshake-twist', 3],
        ],
    }));
})();
