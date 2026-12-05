/* Math Olympiad — Session 15: Cubes, Volume & Painted Surfaces */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const NAMES = ['Ava', 'Ben', 'Chloe', 'Diego', 'Emma', 'Felix', 'Grace', 'Hiro', 'Isla', 'Jamal', 'Kai', 'Lena', 'Maya', 'Noah', 'Omar', 'Priya', 'Quinn', 'Ravi', 'Sofia', 'Theo'];
    const sum = a => a.reduce((x, y) => x + y, 0);
    const WORD = ['no', 'exactly one', 'exactly two', 'exactly three', 'exactly four', 'exactly five', 'all six'];
    /** A long sum as several short maths pieces, so it can wrap: 1+4+9 … = total. */
    const chunks = (terms, total) => { const out = []; for (let i = 0; i < terms.length; i += 5) out.push((i ? '+' : '') + terms.slice(i, i + 5).join('+')); out[out.length - 1] += `=${total}`; return out.map(t => `\\(${t}\\)`).join(' '); };
    /** 'a' or 'an' before a number (an 8, an 11, an 18, an 80…). */
    const AN = n => (n === 11 || n === 18 || String(n)[0] === '8' ? 'An' : 'A');
    const faceWord = k => (k === 0 ? 'no paint at all' : `paint on ${WORD[k]} face${k === 1 ? '' : 's'}`);

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const retrying = gens => gens.map(g => ({ ...g, gen(rng) { for (;;) { const p = g.gen(rng); if (p) return p; } } }));

    // ── Solids as sets of unit cubes ─────────────────────────────────────
    // A solid is a list of [r, c, k]: row (0 = back), column (0 = left), level (0 = on the table).
    const key = (r, c, k) => `${r},${c},${k}`;
    const fromPlan = h => { const v = []; h.forEach((row, r) => row.forEach((n, c) => { for (let k = 0; k < n; k++) v.push([r, c, k]); })); return v; };
    const box = (a, b, c) => { const v = []; for (let r = 0; r < b; r++) for (let col = 0; col < a; col++) for (let k = 0; k < c; k++) v.push([r, col, k]); return v; };
    const DIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    /** Number of outside faces of each cube.  bottom=false: faces touching the table are not counted. */
    function faces(v, bottom = true) {
        const s = new Set(v.map(p => key(...p)));
        return v.map(([r, c, k]) => DIRS.filter(([dr, dc, dk]) => !s.has(key(r + dr, c + dc, k + dk)) && (bottom || !(dk === -1 && k === 0))).length);
    }
    const surface = (v, bottom = true) => sum(faces(v, bottom));
    const histogram = (v, bottom = true) => { const h = Array(7).fill(0); for (const f of faces(v, bottom)) h[f]++; return h; };

    /** Plan of a pyramid of centered square layers with the given side lengths (bottom first). */
    function pyramidPlan(sizes) {
        const n = sizes[0];
        return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) =>
            sizes.filter(s => { const o = (n - s) / 2; return r >= o && r < o + s && c >= o && c < o + s; }).length));
    }
    /** A corner pyramid: layers s×s, (s−1)×(s−1), … pushed into the back-left corner (row 0 is the back). */
    function cornerPlan(sizes) {
        const n = sizes[0];
        return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => sizes.filter(s => r < s && c < s).length));
    }
    /** True when the occupied squares of a floor plan form one piece (side to side), so the stack holds together. */
    function connected(h) {
        const cells = []; h.forEach((row, r) => row.forEach((n, c) => { if (n) cells.push(`${r},${c}`); }));
        const seen = new Set([cells[0]]), st = [cells[0]];
        while (st.length) {
            const [r, c] = st.pop().split(',').map(Number);
            for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) { const k = `${a},${b}`; if (h[a] && h[a][b] && !seen.has(k)) { seen.add(k); st.push(k); } }
        }
        return seen.size === cells.length;
    }
    /** Random stack: every row and column has a cube, and the cubes form one piece. */
    function stack(rng, rows, cols, maxH = 3, ok) {
        for (;;) {
            const h = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (rng.bool(0.15) ? 0 : rng.int(1, maxH))));
            if (h.every(row => row.some(Boolean)) && h[0].every((_, c) => h.some(row => row[c])) && connected(h) && (!ok || ok(h))) return h;
        }
    }
    const count = h => sum(h.flat());
    const cubesFig = (h, size) => F.cubes(h, { size: size || Math.max(12, Math.min(26, Math.floor(150 / (h[0].length + h.length * 0.5)))) });
    const both = h => F.row(cubesFig(h), F.plan(h, { cell: 22 }));
    /** A cube n×n×n, painted faces shaded, with the grid lines of the small cubes. */
    const bigCube = (n, size) => F.cubes(Array.from({ length: n }, () => Array(n).fill(n)), { size: size || Math.max(10, Math.floor(90 / n)) });

    // Tutorial data
    const H0 = [[2, 1, 1], [3, 2, 0]];
    const PY = [5, 3, 1];
    const PYP = pyramidPlan(PY);

    /** Painted n-cube: [three, two, one, none]. */
    const paintedCounts = n => { const h = histogram(box(n, n, n)); return { 3: h[3], 2: h[2], 1: h[1], 0: h[0] }; };

    CA.register({
        id: 15,
        assignmentNote: 'Show your work. All small cubes are 1 × 1 × 1 unless the problem says otherwise.',

        tutorial: [
            {
                h: 'Volume: counting cubes',
                html: R`
                <p>The <strong>volume</strong> of a solid is how many unit cubes it is made of. A box
                   (rectangular prism) \(\ell\) long, \(w\) wide and \(h\) high holds \(\ell\times w\times h\) unit cubes:
                   \(\ell\times w\) cubes in each layer, and \(h\) layers.</p>
                ${F.row(F.box(4, 3, 2, { labels: ['4', '3', '2'] }))}
                <div class="ca-formula">\[V_{\text{box}}=\ell\times w\times h\qquad V_{\text{cube}}=s\times s\times s=s^3\]</div>
                <p>For a stack of cubes, the <strong>floor plan</strong> (top view with the height of each stack written
                   in) tells you everything: add up the numbers.</p>
                ${F.row(cubesFig(H0, 28), F.plan(H0, { cell: 26 }))}
                <p>Here: \(${H0.flat().filter(Boolean).join('+')}=${count(H0)}\) cubes.</p>
                <div class="ca-warn"><strong>Hidden cubes.</strong> In a drawing some cubes are hidden behind or under
                   others. Count layer by layer, or use a floor plan — never just count the cubes you can see.</div>
                <div class="ca-tip"><strong>Big cubes in a box.</strong> How many 2 cm cubes fit in a box 8 cm × 6 cm ×
                   4 cm? Count along each edge: \(4\times3\times2=24\). (Not \(192\div2\): a 2 cm cube has volume 8!)</div>`,
            },
            {
                h: 'Surface area: counting faces',
                html: R`
                <p>The <strong>surface area</strong> is the number of unit squares on the outside. A cube with edge
                   \(s\) has 6 square faces, so its surface area is \(6s^2\). A box has
                   \(2(\ell w+\ell h+wh)\).</p>
                <p>For cubes glued together, start with 6 faces for each cube and subtract 2 for every place where two
                   cubes touch (both touching faces are hidden):</p>
                <div class="ca-formula">\[S = 6\times(\text{cubes}) - 2\times(\text{touching pairs})\]</div>
                <p>5 cubes in a row have 4 touching pairs: \(6\times5-2\times4=22\) faces. In general a row of \(n\) cubes
                   has \(4n+2\) faces.</p>
                <div class="ca-tip"><strong>The six-directions way.</strong> Look from the front, back, left, right,
                   top and bottom and count the squares you see; add the six numbers. For a solid with no dents, front
                   = back, left = right, top = bottom, so \(S=2\times(\text{front}+\text{side}+\text{top})\).</div>
                <div class="ca-warn">Read carefully whether the <strong>bottom</strong> counts. A pyramid sitting on
                   the floor and "painted on the outside" usually has an unpainted bottom.</div>`,
            },
            {
                h: 'Pyramids of cubes',
                html: R`
                <p>A pyramid is built from square layers, each centered on the one below. With layers
                   ${PY.map(s => `${s} × ${s}`).join(', ')}:</p>
                ${F.row(cubesFig(PYP, 18), F.plan(PYP, { cell: 20 }))}
                <p><strong>How many cubes?</strong> \(${PY.map(s => `${s}^2`).join('+')}=${PY.map(s => s * s).join('+')}=${sum(PY.map(s => s * s))}\).</p>
                <p><strong>Painted area of the sides and top</strong> (not the bottom): this is where a clever view saves
                   lots of work.</p>
                <ul>
                    <li><strong>From the top</strong> you see one full ${PY[0]} × ${PY[0]} square — every step top
                        shows. Top area: \(${PY[0]}^2=${PY[0] * PY[0]}\).</li>
                    <li><strong>Each of the 4 sides</strong> shows every layer's edge: \(${PY.join('+')}=${sum(PY)}\) squares.
                        Four sides: \(4\times${sum(PY)}=${4 * sum(PY)}\).</li>
                    <li>Total: \(${PY[0] * PY[0]}+${4 * sum(PY)}=${PY[0] * PY[0] + 4 * sum(PY)}\).</li>
                </ul>
                <div class="ca-key"><strong>Staircase surfaces.</strong> All the little step-tops of a staircase or
                   pyramid together make up exactly the top view. Push them down and they cover the bottom layer.</div>`,
            },
            {
                h: 'The painted cube',
                html: R`
                <p>A big cube made of \(n\times n\times n\) small cubes is painted on all six faces and then taken apart.
                   How many small cubes have paint on 3, 2, 1 or 0 faces?</p>
                ${F.row(F.cap(bigCube(4, 26), '4 × 4 × 4'))}
                <table>
                    <tr><th>Painted faces</th><th>Where</th><th>How many</th><th>For \(n=4\)</th></tr>
                    <tr><td>3</td><td>corners</td><td>always 8</td><td>${paintedCounts(4)[3]}</td></tr>
                    <tr><td>2</td><td>edges, not corners</td><td>\(12\times(n-2)\)</td><td>${paintedCounts(4)[2]}</td></tr>
                    <tr><td>1</td><td>faces, not edges</td><td>\(6\times(n-2)^2\)</td><td>${paintedCounts(4)[1]}</td></tr>
                    <tr><td>0</td><td>hidden inside</td><td>\((n-2)^3\)</td><td>${paintedCounts(4)[0]}</td></tr>
                </table>
                <p>Why: a cube has 8 corners, 12 edges and 6 faces. Remove the 2 corner cubes from each edge and \(n-2\)
                   are left. Peel off the whole outer skin and an \((n-2)\times(n-2)\times(n-2)\) cube remains, untouched
                   by paint.</p>
                <div class="ca-tip"><strong>Check:</strong> \(8+24+24+8=64=4^3\). The four counts always add up to
                   \(n^3\).</div>`,
            },
            {
                h: 'Painted boxes and working backwards',
                html: R`
                <p>For a box \(a\times b\times c\) (each at least 2) the same idea works, using each edge length:</p>
                <ul>
                    <li>3 faces: the 8 corners.</li>
                    <li>2 faces: \(4\times\big((a-2)+(b-2)+(c-2)\big)\) — there are 4 edges of each length.</li>
                    <li>1 face: \(2\times\big((a-2)(b-2)+(a-2)(c-2)+(b-2)(c-2)\big)\).</li>
                    <li>0 faces: \((a-2)(b-2)(c-2)\).</li>
                </ul>
                <p><strong>Working backwards.</strong> "A painted cube is cut into small cubes and 60 of them have
                   exactly two painted faces. How many have no paint?" From \(12(n-2)=60\): \(n-2=5\), so \(n=7\) and
                   \((7-2)^3=125\) cubes have no paint.</p>
                <div class="ca-warn"><strong>Trap.</strong> When the solid stands on the floor and only the outside is
                   painted, the bottom is <em>not</em> painted — the bottom corners then have only 2 painted faces. Draw
                   or imagine each layer separately.</div>`,
            },
            {
                h: 'Adding and removing cubes',
                html: R`
                <p><strong>Filling up.</strong> To turn a stack into a solid cube, find the smallest cube that can hold it:
                   its edge must be at least the stack's length, width and height. Then subtract the cubes already there.</p>
                <p><strong>Removing cubes from a big cube</strong> changes the surface area in surprising ways:</p>
                <table>
                    <tr><th>Remove a cube from…</th><th>faces lost</th><th>faces uncovered</th><th>change</th></tr>
                    <tr><td>a corner</td><td>3</td><td>3</td><td>0</td></tr>
                    <tr><td>the middle of an edge</td><td>2</td><td>4</td><td>+2</td></tr>
                    <tr><td>the center of a face</td><td>1</td><td>5</td><td>+4</td></tr>
                </table>
                <p><strong>A tunnel.</strong> Drilling a 1 × 1 square tunnel straight through a \(5\times5\times5\) cube
                   removes 5 cubes and 2 outside squares, but adds the tunnel walls: \(4\times5=20\) squares. The surface
                   area goes from 150 to \(150-2+20=168\).</p>`,
            },
        ],

        summary: [
            { topic: 'Volume', points: [
                R`Box: \(V=\ell wh\); cube: \(V=s^3\).`,
                'Stacks: add the numbers on the floor plan.',
                'Big cubes in a box: count how many fit along each edge, then multiply.',
            ] },
            { topic: 'Surface area', points: [
                R`Cube \(6s^2\); box \(2(\ell w+\ell h+wh)\).`,
                'Glued cubes: 6 × cubes − 2 × touching pairs.',
                'Pyramid painted except the bottom: top view + 4 × (sum of the layer sides).',
            ] },
            { topic: 'Painted cubes (n × n × n)', points: [
                '3 faces: 8 corners. 2 faces: 12(n − 2). 1 face: 6(n − 2)². 0 faces: (n − 2)³.',
                'They add up to n³. Work backwards from any one count to find n.',
                'Check whether the bottom is painted!',
            ] },
        ],

        examples: [
            {
                title: 'Cubes in a box',
                q: 'How many cubes with 3 cm edges fit in a box that is 12 cm long, 9 cm wide and 6 cm high?',
                fig: F.row(F.box(12, 9, 6, { labels: ['12', '9', '6'], max: 120 })),
                steps: [
                    R`Along the length: \(12\div3=4\). Along the width: \(9\div3=3\). Up: \(6\div3=2\).`,
                    R`\(4\times3\times2=24\) cubes.`,
                    R`Check with volume: \(\frac{12\times9\times6}{3\times3\times3}=\frac{648}{27}=24\).`,
                ],
                answer: '24 cubes',
            },
            {
                title: 'Surface area of a stack',
                q: 'The stack is made of 1 cm cubes. What is its surface area, including the bottom?',
                fig: both(H0),
                steps: [
                    R`There are ${count(H0)} cubes: \(6\times${count(H0)}=${6 * count(H0)}\) faces before gluing.`,
                    R`Touching pairs: ${(6 * count(H0) - surface(fromPlan(H0))) / 2} (cubes on top of each other and side by side).`,
                    R`\(${6 * count(H0)}-2\times${(6 * count(H0) - surface(fromPlan(H0))) / 2}=${surface(fromPlan(H0))}\) cm².`,
                ],
                answer: R`${surface(fromPlan(H0))} cm²`,
            },
            {
                title: 'A painted pyramid',
                q: 'A pyramid is built from layers of 1 cm cubes: 7 × 7, 5 × 5, 3 × 3 and 1 × 1, each centered on the one below. It stands on the floor and is painted on all its sides and top. What is the painted area?',
                fig: F.row(cubesFig(pyramidPlan([7, 5, 3, 1]), 14)),
                steps: [
                    R`Top: looking down you see a full \(7\times7\) square: 49 cm².`,
                    R`Each side shows \(7+5+3+1=16\) squares; four sides: \(64\) cm².`,
                    R`Total: \(49+64=${surface(fromPlan(pyramidPlan([7, 5, 3, 1])), false)}\) cm².`,
                ],
                answer: R`${surface(fromPlan(pyramidPlan([7, 5, 3, 1])), false)} cm²`,
            },
            {
                title: 'The painted cube',
                q: 'A 6 × 6 × 6 cube made of small cubes is painted on all six faces and taken apart. How many small cubes have exactly one painted face? How many have no paint?',
                fig: F.row(bigCube(6, 16)),
                steps: [
                    R`One face: the inside of each face, a \(4\times4\) square, on 6 faces: \(6\times16=${paintedCounts(6)[1]}\).`,
                    R`No paint: the hidden \(4\times4\times4\) core: \(${paintedCounts(6)[0]}\).`,
                    R`Check: \(8+12\times4+96+64=216=6^3\).`,
                ],
                answer: `${paintedCounts(6)[1]} and ${paintedCounts(6)[0]}`,
            },
            {
                title: 'Working backwards',
                q: 'A painted cube is cut into small cubes. Exactly 150 of the small cubes have paint on exactly one face. How many small cubes are there in all?',
                steps: [
                    R`One painted face: \(6(n-2)^2=150\), so \((n-2)^2=25\) and \(n-2=5\).`,
                    R`\(n=7\), so there are \(7^3=343\) small cubes.`,
                ],
                answer: '343',
            },
            {
                title: 'Filling up to a cube',
                q: 'What is the fewest number of cubes that must be added to this stack to make it into a solid cube?',
                fig: both([[3, 1, 0], [2, 2, 1]]),
                steps: [
                    R`The stack is 3 long, 2 deep and 3 tall, so the smallest cube that holds it is \(3\times3\times3=27\).`,
                    R`The stack has \(3+1+2+2+1=9\) cubes.`,
                    R`Add \(27-9=18\) cubes.`,
                ],
                answer: '18',
            },
        ],

        practice: retrying([
            {
                id: 'count-stack', name: 'Count the cubes', level: 1,
                gen(rng) {
                    const h = stack(rng, rng.int(2, 3), rng.int(2, 4)), v = rng.int(0, 1);
                    if (v === 0) return mk('The top view shows how many cubes are stacked on each square. How many cubes are in the stack?', CA.num(count(h)),
                        R`Add the numbers on the plan: \(${h.flat().filter(Boolean).join('+')}=${count(h)}\).`, { kind: 'count', h }, both(h));
                    const top = Math.max(...h.flat()), V = h.length * h[0].length * top;
                    return mk(`How many more cubes are needed to fill this stack up to a solid box ${h[0].length} cubes long, ${h.length} cubes deep and ${top} cube${top === 1 ? '' : 's'} high?`, CA.num(V - count(h)),
                        R`The box holds \(${h[0].length}\times${h.length}\times${top}=${V}\). The stack has ${count(h)}. \(${V}-${count(h)}=${V - count(h)}\).`, { kind: 'fillbox', h }, both(h));
                },
            },
            {
                id: 'cube-basics', name: 'Volume and surface of a cube', level: 1,
                gen(rng) {
                    const s = rng.int(2, 12), v = rng.int(0, 3), u = rng.pick(['cm', 'in', 'm', 'ft']);
                    if (v === 0) return mk(`What is the volume of a cube with edges ${s} ${u} long?`, CA.num(s ** 3, `${u}³`),
                        R`\(${s}\times${s}\times${s}=${s ** 3}\) ${u}³.`, { kind: 'cube', s, ask: 'V' });
                    if (v === 1) return mk(`What is the surface area of a cube with edges ${s} ${u} long?`, CA.num(6 * s * s, `${u}²`),
                        R`6 faces of \(${s}\times${s}=${s * s}\): \(6\times${s * s}=${6 * s * s}\) ${u}².`, { kind: 'cube', s, ask: 'S' });
                    if (v === 2) return mk(`A cube has a surface area of ${6 * s * s} ${u}². What is its volume?`, CA.num(s ** 3, `${u}³`),
                        R`One face: \(${6 * s * s}\div6=${s * s}=${s}\times${s}\), so the edge is ${s}. Volume: \(${s ** 3}\) ${u}³.`, { kind: 'cube', s, ask: 'V' });
                    return mk(`A cube has a volume of ${s ** 3} ${u}³. What is its surface area?`, CA.num(6 * s * s, `${u}²`),
                        R`\(${s}\times${s}\times${s}=${s ** 3}\), so the edge is ${s}. Surface: \(6\times${s * s}=${6 * s * s}\) ${u}².`, { kind: 'cube', s, ask: 'S' });
                },
            },
            {
                id: 'box-fill', name: 'Cubes in a box', level: 1,
                gen(rng) {
                    const k = rng.pick([1, 1, 2, 3, 4]), a = rng.int(2, 8), b = rng.int(2, 7), c = rng.int(1, 6);
                    const L = a * k, W = b * k, H = c * k, n = a * b * c;
                    const q = k === 1 ? `How many 1 cm cubes are needed to fill a box ${L} cm long, ${W} cm wide and ${H} cm high?`
                        : `How many cubes with ${k} cm edges fit inside a box ${L} cm long, ${W} cm wide and ${H} cm high?`;
                    return mk(q, CA.num(n),
                        k === 1 ? R`\(${L}\times${W}\times${H}=${n}\).` : R`Along each edge: \(${L}\div${k}=${a}\), \(${W}\div${k}=${b}\) and \(${H}\div${k}=${c}\), so \(${a}\times${b}\times${c}=${n}\) cubes.`,
                        { kind: 'boxfill', L, W, H, k }, F.row(F.box(L, W, H, { labels: [`${L}`, `${W}`, `${H}`], max: 110 })));
                },
            },
            {
                id: 'cubes-in-row', name: 'Glued cubes', level: 1,
                gen(rng) {
                    const v = rng.int(0, 1), e = rng.pick([1, 1, 2, 3]), u = 'cm';
                    if (v === 0) {
                        const n = rng.int(3, 12), S = surface(box(n, 1, 1));
                        return mk(`${n} cubes${e > 1 ? ` with ${e} cm edges` : ' with 1 cm edges'} are glued face to face in a straight row. What is the surface area of the row?`, CA.num(S * e * e, `${u}²`),
                            R`\(6\times${n}=${6 * n}\) faces, minus 2 for each of the ${n - 1} glued joins: \(${6 * n}-${2 * (n - 1)}=${S}\) faces${e > 1 ? R`, each \(${e * e}\) cm²: \(${S * e * e}\)` : R`, so \(${S}\)`} cm².`,
                            { kind: 'glued', v: box(n, 1, 1), e }, n <= 8 ? F.row(cubesFig([Array(n).fill(1)], 22)) : undefined);
                    }
                    const a = rng.int(2, 6), b = rng.int(2, 4), S = surface(box(a, b, 1));
                    return mk(`${a * b} cubes${e > 1 ? ` with ${e} cm edges` : ' with 1 cm edges'} are glued together to make a flat ${a} by ${b} slab, one cube thick. What is its surface area?`, CA.num(S * e * e, `${u}²`),
                        R`Top and bottom: \(2\times${a * b}=${2 * a * b}\). Sides: \(2\times(${a}+${b})=${2 * (a + b)}\). Total ${S} faces${e > 1 ? R`, each \(${e * e}\) cm²: \(${S * e * e}\)` : R`, so \(${S}\)`} cm².`,
                        { kind: 'glued', v: box(a, b, 1), e }, F.row(cubesFig(Array.from({ length: b }, () => Array(a).fill(1)), 20)));
                },
            },
            {
                id: 'painted-cube', name: 'The painted cube', level: 2,
                gen(rng) {
                    const n = rng.int(3, 10), k = rng.int(0, 3), cnt = paintedCounts(n)[k];
                    const ctx = rng.pick([`${AN(n)} ${n} × ${n} × ${n} cube is built from small cubes. All six faces of the big cube are painted, and then it is taken apart.`,
                        `A wooden cube with ${n} cm edges is painted red on all six faces and then cut into 1 cm cubes.`,
                        `${rng.pick(NAMES)} glues ${n ** 3} small cubes into one big cube, paints the whole outside blue and then breaks it apart again.`]);
                    const why = [R`The hidden core is \(${n - 2}\times${n - 2}\times${n - 2}=${cnt}\).`, R`Each face has a \(${n - 2}\times${n - 2}\) middle: \(6\times${(n - 2) ** 2}=${cnt}\).`,
                        R`Each of the 12 edges has \(${n}-2=${n - 2}\) non-corner cubes: \(12\times${n - 2}=${cnt}\).`, 'Only the 8 corner cubes have three painted faces.'][k];
                    if (k === 3 && n > 4) return null;   // keep "8" rare
                    return mk(`${ctx} How many of the small cubes have ${faceWord(k)}?`, CA.num(cnt), why, { kind: 'paintcube', n, k }, n <= 5 ? F.row(bigCube(n)) : undefined);
                },
            },
            {
                id: 'painted-box', name: 'The painted box', level: 2,
                gen(rng) {
                    const a = rng.int(2, 8), b = rng.int(2, 6), c = rng.int(2, 5), k = rng.int(0, 2);
                    if (a === b && b === c) return null;
                    const v = box(a, b, c), cnt = histogram(v)[k];
                    if (cnt === 0) return null;
                    const why = [R`The unpainted core is \((${a}-2)\times(${b}-2)\times(${c}-2)=${cnt}\).`,
                        R`Each face loses its border: \(2\times(${a - 2}\times${b - 2}+${a - 2}\times${c - 2}+${b - 2}\times${c - 2})=${cnt}\).`,
                        R`Each edge loses its 2 corners; 4 edges of each length: \(4\times(${a - 2}+${b - 2}+${c - 2})=${cnt}\).`][k];
                    return mk(`${AN(a)} ${a} cm × ${b} cm × ${c} cm block is painted on all six faces and then cut into 1 cm cubes. How many of the cubes have ${faceWord(k)}?`,
                        CA.num(cnt), why, { kind: 'paintbox', a, b, c, k }, F.row(cubesFig(Array.from({ length: b }, () => Array(a).fill(c)), 16)));
                },
            },
            {
                id: 'pyramid-count', name: 'Cubes in a pyramid', level: 2,
                gen(rng) {
                    const v = rng.pick([0, 0, 1, 2]);
                    if (v === 1) {    // rectangular layers, each 1 shorter in both directions
                        const a = rng.int(4, 10), b = rng.int(2, a - 1), dims = [];
                        for (let i = 0; b - i >= 1; i++) dims.push([a - i, b - i]);
                        const N = sum(dims.map(([x, y]) => x * y));
                        return mk(`A tower is built from rectangular layers of cubes. The bottom layer is ${a} × ${b}, and each layer above is 1 cube shorter in both directions (${dims.slice(0, 3).map(([x, y]) => `${x} × ${y}`).join(', ')}, …), up to a top layer that is one cube wide. How many cubes are used?`,
                            CA.num(N),
                            R`The layers are ${dims.map(([x, y]) => `${x} × ${y}`).join(', ')}. Add their areas: ${chunks(dims.map(([x, y]) => x * y), N)}.`,
                            { kind: 'pyrrect', dims });
                    }
                    if (v === 2) {    // backwards: from the total to the size
                        const n = rng.int(4, 12), N = n * (n + 1) * (2 * n + 1) / 6, ask = rng.pick(['layers', 'bottom']);
                        return mk(`A pyramid is built from square layers of cubes: 1 × 1 on top, 2 × 2 under it, then 3 × 3, and so on, each layer one cube wider than the one above. It uses ${N} cubes in all. ${ask === 'layers' ? 'How many layers does it have?' : 'How many cubes are in its bottom layer?'}`,
                            CA.num(ask === 'layers' ? n : n * n),
                            R`Keep adding square numbers until you reach ${N}: ${chunks(Array.from({ length: n }, (_, i) => (i + 1) ** 2), N)}. That is ${n} layers${ask === 'bottom' ? R`, and the bottom layer is \(${n}\times${n}=${n * n}\) cubes` : ''}.`,
                            { kind: 'pyrrev', N, ask });
                    }
                    const step = rng.pick([1, 2]), n = rng.int(4, step === 2 ? 15 : 12), top = step === 2 ? 2 - n % 2 : rng.int(1, 3);
                    const sizes = [];
                    for (let s = n; s >= top; s -= step) sizes.push(s);
                    const N = sum(sizes.map(s => s * s));
                    const desc = sizes.map(s => `${s} × ${s}`).join(', ');
                    return mk(`A pyramid is built from square layers of cubes: ${desc}${step === 2 ? ', each centered on the one below' : ', each on top of the one below'}. How many cubes are used?`, CA.num(N),
                        R`Add the squares of the layer sizes: ${chunks(sizes.map(s => s * s), N)}.`, { kind: 'pyrcount', sizes },
                        step === 2 && n <= 8 ? F.row(cubesFig(pyramidPlan(sizes), 14)) : undefined);
                },
            },
            {
                id: 'pyramid-paint', name: 'Painting a pyramid', level: 2,
                gen(rng) {
                    const corner = rng.bool(0.3), even = !corner && rng.bool(0.35), bottom = rng.bool(0.3);
                    const n = corner ? rng.int(3, 7) : even ? 2 * rng.int(2, 5) : 2 * rng.int(2, 5) + 1, e = rng.pick([1, 1, 2, 3]);
                    const sizes = [];
                    for (let s = n; s >= 1; s -= corner ? 1 : 2) sizes.push(s);
                    const plan = corner ? cornerPlan(sizes) : pyramidPlan(sizes);
                    if (!corner && n === 9 && !bottom && e === 1) return this.gen(rng);   // AVOID: a class sample problem
                    const S = surface(fromPlan(plan), bottom);
                    const desc = sizes.map(s => `${s} × ${s}`).join(', ');
                    const paint = bottom ? 'Then it is painted all over, including the bottom.' : 'It stands on the floor and is painted on all its sides and top, but not the bottom.';
                    const q = corner
                        ? `Layers of ${e} cm cubes, ${desc}, are stacked so that each layer sits in the back-left corner of the one below (as shown). ${paint} What is the painted area?`
                        : `A pyramid is built from layers of ${e} cm cubes, ${desc}, each centered on the one below. ${paint} What is the painted area?`;
                    const parts = [n * n, 4 * sum(sizes)].concat(bottom ? [n * n] : []);
                    return mk(q, CA.num(S * e * e, 'cm²'),
                        R`Top: looking down, every step top shows, making a full \(${n}\times${n}\) square: ${n * n}. Each of the 4 sides shows one row of squares per layer: \(${sizes.join('+')}=${sum(sizes)}\), so \(4\times${sum(sizes)}=${4 * sum(sizes)}\).${bottom ? ` Bottom: ${n * n}.` : ''} Total \(${parts.join('+')}=${S}\) squares${e > 1 ? R` of \(${e * e}\) cm²: \(${S * e * e}\)` : R`, so \(${S}\)`} cm².`,
                        { kind: 'pyrpaint', sizes, corner, e, bottom }, F.row(cubesFig(plan, n > 7 ? 12 : 16)));
                },
            },
            {
                id: 'stack-surface', name: 'Surface area of a stack', level: 2,
                gen(rng) {
                    const h = stack(rng, rng.int(2, 3), rng.int(2, 3)), v = fromPlan(h), S = surface(v);
                    const touch = (6 * v.length - S) / 2;
                    return mk('The stack is made of 1 cm cubes glued together. The top view shows how many cubes are on each square. What is the surface area of the stack, including the bottom?',
                        CA.num(S, 'cm²'),
                        R`${v.length} cubes have \(6\times${v.length}=${6 * v.length}\) faces. There are ${touch} places where two cubes touch, each hiding 2 faces: \(${6 * v.length}-${2 * touch}=${S}\) cm².`,
                        { kind: 'stacksurf', h }, both(h));
                },
            },
            {
                id: 'fill-to-cube', name: 'Fill it up to a cube', level: 2,
                gen(rng) {
                    const h = stack(rng, rng.int(2, 3), rng.int(2, 4), rng.int(2, 4)), N = count(h);
                    const s = Math.max(h.length, h[0].length, ...h.flat());
                    return mk('What is the fewest number of cubes that must be added to this stack to make it a solid cube? (The cubes already there cannot be moved.)',
                        CA.num(s ** 3 - N),
                        R`The stack is ${h[0].length} long, ${h.length} deep and ${Math.max(...h.flat())} tall, so the smallest cube around it is \(${s}\times${s}\times${s}=${s ** 3}\). The stack has ${N} cubes: add \(${s ** 3}-${N}=${s ** 3 - N}\).`,
                        { kind: 'fillcube', h }, both(h));
                },
            },
            {
                id: 'painted-reverse', name: 'Painted cube backwards', level: 3,
                gen(rng) {
                    const n = rng.int(4, 12), pc = paintedCounts(n), from = rng.pick([2, 1, 0]);
                    const to = rng.pick([0, 1, 2, 'all'].filter(x => x !== from));
                    if (from === 0 && n - 2 > 6) return null;
                    const ans = to === 'all' ? n ** 3 : pc[to];
                    const how = [R`\((n-2)^3=${pc[0]}\), so \(n-2=${n - 2}\)`, R`\(6(n-2)^2=${pc[1]}\), so \((n-2)^2=${(n - 2) ** 2}\) and \(n-2=${n - 2}\)`, R`\(12(n-2)=${pc[2]}\), so \(n-2=${n - 2}\)`][from];
                    const res = to === 'all' ? R`\(${n}^3=${n ** 3}\)` : [R`\((${n}-2)^3=${pc[0]}\)`, R`\(6\times${n - 2}^2=${pc[1]}\)`, R`\(12\times${n - 2}=${pc[2]}\)`][to];
                    return mk(`A big cube made of small cubes is painted on all six faces and then taken apart. Exactly ${pc[from]} of the small cubes have ${faceWord(from)}. How many small cubes ${to === 'all' ? 'are there in all' : `have ${faceWord(to)}`}?`,
                        CA.num(ans), R`${how}, so \(n=${n}\). Then ${res}.`, { kind: 'paintrev', from, cnt: pc[from], to });
                },
            },
            {
                id: 'pyramid-paint-cubes', name: 'Painted pyramid, taken apart', level: 3,
                gen(rng) {
                    const corner = rng.bool(0.35), n = corner ? rng.int(3, 7) : rng.int(3, 9), bottom = rng.bool(0.35);
                    const sizes = [];
                    for (let s = n; s >= 1; s -= corner ? 1 : 2) sizes.push(s);
                    const plan = corner ? cornerPlan(sizes) : pyramidPlan(sizes), v = fromPlan(plan), hist = histogram(v, bottom);
                    const k = rng.pick([0, 1, 2, 3, 4, 5].filter(x => hist[x] > 0));
                    const desc = sizes.map(s => `${s} × ${s}`).join(', ');
                    const paint = bottom ? 'It is lifted up and dipped completely in paint, so every outside face, including the bottom, is painted.'
                        : 'It stands on the floor and every outside face is painted except the bottom.';
                    return mk(`${corner ? 'A staircase pyramid' : 'A pyramid'} is built from layers of small cubes, ${desc}${corner ? ', each pushed into the back-left corner of the one below' : ', each centered on the one below'}. ${paint} Then it is taken apart. How many small cubes have ${faceWord(k)}?`,
                        CA.num(hist[k]),
                        R`Go layer by layer. A cube's top is painted unless a cube sits on it, its side faces are painted when they are on the outside, and ${bottom ? 'in the bottom layer its bottom face is painted too' : 'no bottom face is painted'}. Counting cubes with ${k} painted face${k === 1 ? '' : 's'}, layer by layer from the bottom: \(${layerCounts(plan, k, bottom).join('+')}=${hist[k]}\).`,
                        { kind: 'pyrcubes', sizes, corner, k, bottom }, F.row(cubesFig(plan, n > 7 ? 12 : 16)));
                },
            },
            {
                id: 'dip-stack', name: 'Dip the stack in paint', level: 3,
                gen(rng) {
                    const h = stack(rng, rng.int(2, 3), rng.int(2, 3), 3, g => count(g) >= 6), v = fromPlan(h), hist = histogram(v);
                    const k = rng.pick([1, 2, 3, 4, 5].filter(x => hist[x] > 0));
                    if (!hist[k]) return null;
                    return mk(`This stack of glued cubes is dipped completely in paint (bottom too), then the cubes are pulled apart. How many cubes have ${faceWord(k)}?`,
                        CA.num(hist[k]),
                        R`A cube gets paint on every face that does not touch another cube, so a cube with \(j\) neighbours has \(6-j\) painted faces. Go level by level and count the cubes with exactly ${6 - k} neighbour${6 - k === 1 ? '' : 's'} (above, below or beside them): ${(() => { const f = faces(v), H = Math.max(...h.flat()); const per = Array.from({ length: H }, (_, lv) => v.filter((p, i) => p[2] === lv && f[i] === k).length); return R`\(${per.join('+')}=${hist[k]}\) (bottom level first)`; })()}.`,
                        { kind: 'dip', h, k }, both(h));
                },
            },
            {
                id: 'cube-tunnel', name: 'Holes and tunnels', level: 3,
                gen(rng) {
                    let v = rng.int(0, 4), n = rng.pick([3, 5, 7, 9]), mid = (n - 1) / 2, e = rng.pick([1, 1, 2]);
                    if ((v === 3 || v === 4) && n === 3) return null;   // a cube would fall out
                    let solid = box(n, n, n), q, sol, ask = rng.pick(['surface', 'surface', 'left']), w = 1;
                    if (v === 0) {
                        w = rng.pick([1, 1, 3, 5].filter(x => x <= n - 2)); const h = (w - 1) / 2;
                        solid = solid.filter(([r, c, k]) => !(Math.abs(c - mid) <= h && Math.abs(k - mid) <= h));
                        q = `${AN(n)} ${n} × ${n} × ${n} cube made of ${e} cm cubes has a straight square tunnel, ${w === 1 ? 'one small cube' : `${w} small cubes`} wide, drilled from the center of the front face to the center of the back face.`;
                        sol = w === 1 ? R`Start with \(6\times${n * n}=${6 * n * n}\) squares. The tunnel removes 2 outside squares and adds 4 walls of ${n} squares: \(${6 * n * n}-2+${4 * n}=${surface(solid)}\).`
                            : R`Start with \(6\times${n * n}=${6 * n * n}\) squares. The tunnel removes a \(${w}\times${w}\) hole from the front and from the back: \(-2\times${w * w}\). It adds 4 walls, each \(${w}\times${n}\): \(+4\times${w * n}\). Total \(${6 * n * n}-${2 * w * w}+${4 * w * n}=${surface(solid)}\).`;
                    } else if (v === 4) {
                        solid = solid.filter(([r, c, k]) => !([r, c, k].filter(x => x === 0 || x === n - 1).length === 2 && [r, c, k].includes(mid)));
                        q = `The middle cube of each of the 12 edges is removed from ${AN(n).toLowerCase()} ${n} × ${n} × ${n} cube made of ${e} cm cubes.`;
                        sol = R`Each removed edge cube takes away 2 outside squares and uncovers 4: \(+2\) each. \(${6 * n * n}+12\times2=${surface(solid)}\).`;
                    } else if (v === 1) {
                        solid = solid.filter(([r, c, k]) => [r === mid, c === mid, k === mid].filter(Boolean).length < 2);
                        q = `${AN(n)} ${n} × ${n} × ${n} cube made of ${e} cm cubes has three straight square tunnels, each one small cube wide, drilled through the centers of opposite faces (front to back, left to right, top to bottom).`;
                        const removed = 3 * n - 2;
                        sol = R`${removed} cubes are removed (\(3\times${n}\), but the center cube was counted 3 times). Outside: \(${6 * n * n}-6=${6 * n * n - 6}\). Each tunnel has 4 walls of ${mid} squares on each side of the center: \(3\times2\times4\times${mid}=${24 * mid}\). Total \(${surface(solid)}\).`;
                    } else if (v === 2) {
                        solid = solid.filter(([r, c, k]) => !([r, c, k].every(x => x === 0 || x === n - 1)));
                        q = `The 8 corner cubes are removed from ${AN(n).toLowerCase()} ${n} × ${n} × ${n} cube made of ${e} cm cubes.`;
                        sol = R`Each corner cube takes away 3 outside squares but uncovers 3 new ones, so nothing changes: \(6\times${n * n}=${surface(solid)}\).`;
                    } else {
                        solid = solid.filter(([r, c, k]) => { const onFace = [r, c, k].filter(x => x === 0 || x === n - 1).length === 1; const centered = [r, c, k].filter(x => x === mid).length === 2; return !(onFace && centered); });
                        q = `The center cube of each of the 6 faces is removed from ${AN(n).toLowerCase()} ${n} × ${n} × ${n} cube made of ${e} cm cubes.`;
                        sol = R`Each removed cube takes away 1 outside square and uncovers 5: \(+4\) each. \(${6 * n * n}+6\times4=${surface(solid)}\).`;
                    }
                    if (ask === 'left') return mk(`${q} How many small cubes are left?`, CA.num(solid.length),
                        R`\(${n}^3=${n ** 3}\) minus the ${n ** 3 - solid.length} removed: ${solid.length}.`, { kind: 'tunnel', n, v, ask, w });
                    const S = surface(solid);
                    return mk(`${q} What is the total surface area of the solid that is left, including the inside walls of any tunnels?`, CA.num(S * e * e, 'cm²'),
                        R`${sol.replace(/\.$/, '')} squares${e > 1 ? R`, each \(${e * e}\) cm²: \(${S * e * e}\)` : R`, so \(${S}\)`} cm².`, { kind: 'tunnel', n, v, ask, e, w });
                },
            },
        ]),

        assignment: [
            ['count-stack', 4], ['cube-basics', 4], ['box-fill', 4], ['cubes-in-row', 3],
            ['painted-cube', 4], ['painted-box', 4], ['pyramid-count', 3], ['pyramid-paint', 4],
            ['stack-surface', 4], ['fill-to-cube', 4],
            ['painted-reverse', 3], ['pyramid-paint-cubes', 3], ['dip-stack', 3], ['cube-tunnel', 3],
        ],
    });

    /** How many cubes on each level have k painted faces (bottom faces painted only when `bottom`). */
    function layerCounts(plan, k, bottom = false) {
        const v = fromPlan(plan), f = faces(v, bottom), H = Math.max(...plan.flat());
        return Array.from({ length: H }, (_, lv) => v.filter((p, i) => p[2] === lv && f[i] === k).length);
    }
})();
