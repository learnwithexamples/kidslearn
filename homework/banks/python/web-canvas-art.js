/* Homework: Circles, Loops & Art — python/web-canvas-art.html
   arc(x, y, r, 0, Math.PI * 2), half and quarter turns, loops that draw rows (10 + i * 30), hsl() rainbows,
   a loop inside a loop for a grid, (row + col) % 2, Math.random() * n, shapes wrapped in functions. */
(function () {
    'use strict';

    const COLOURS = ['crimson', 'seagreen', 'gold', 'darkorange', '#1a5490', '#4a90d9', 'navy', 'tomato', 'teal', 'orchid', 'white'];
    const run = (src, extra = {}) => ({ src, ...extra });
    const W = 320, H = 240;
    const r10 = (rng, lo, hi) => rng.int(lo / 10, hi / 10) * 10;
    const ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];

    const WHICH = [
        ['arc', ['draws a circle or a slice of one', 'is the command for circles — there is no circle()'], 'There is no circle(); arc draws a slice of a circle, and a whole circle is a slice all the way round.'],
        ['Math.PI * 2', ['is a full turn — the end angle for a whole circle', 'is the pair of numbers 0 and … that means all the way round'], 'Math.PI * 2 is a full turn in radians.'],
        ['Math.PI', ['is half a turn — the end angle for a semicircle'], '0 to Math.PI is half a circle.'],
        ['Math.PI / 2', ['is a quarter turn — the end angle for a pie slice'], '0 to Math.PI / 2 is a quarter of a circle.'],
        ['hsl', ['picks a colour by an angle round a colour wheel, for easy rainbows'], 'hsl(hue, saturation, lightness) — multiply the hue by the loop counter for a rainbow.'],
        ['Math.random', ['gives a number from 0 up to 1'], 'Math.random() gives 0 up to (but not including) 1; multiply to stretch it.'],
        ['beginPath', ['must come before each new circle so it does not join the last one'], 'Each circle needs its own beginPath.'],
        ['fill', ['colours the circle in after arc'], 'arc builds the path; fill() colours it in.'],
        ['stroke', ['draws just the ring of a circle after arc'], 'stroke() inks the outline of the path.'],
        ['function', ['wraps a shape so it can be drawn anywhere at any size'], 'A shape in a function can be called again and again.'],
    ];
    const TF = [
        ['There is a <code>ctx.circle()</code> command.', false, 'There is no circle(); you use arc() all the way round.'],
        ['<code>0, Math.PI * 2</code> means “all the way round”.', true, 'That is the only pair you need for a whole circle.'],
        ['<code>0, Math.PI</code> draws a quarter of a circle.', false, 'Math.PI is half a turn — a semicircle. A quarter is Math.PI / 2.'],
        ['In <code>arc(80, 120, 50, …)</code>, 50 is the radius.', true, 'x, y are the centre and 50 is the radius — half the width.'],
        ['The radius is the whole width of the circle.', false, 'The radius is half the width; the width (diameter) is twice the radius.'],
        ['In <code>10 + i * 30</code>, the shapes are 30 pixels apart.', true, 'Each time i goes up by one, x jumps by 30.'],
        ['Changing the 10 in <code>10 + i * 30</code> moves every shape at once.', true, 'The 10 is where the row starts; the loop does the rest.'],
        ['A loop inside a loop gives you a grid.', true, 'One loop makes a row; the inner loop fills each row.'],
        ['In <code>hsl(hue, …)</code> the hue goes from 0 to 360.', true, 'The hue is an angle round a colour wheel.'],
        ['<code>Math.random()</code> gives a whole number between 1 and 10.', false, 'It gives a decimal from 0 up to 1; multiply it to stretch it.'],
        ['<code>Math.random() * 320</code> lands anywhere across a 320-wide canvas.', true, '0 up to 1, stretched by 320, is 0 up to 320.'],
        ['Running the random program twice gives the same picture.', false, 'Every run is new — that is how every starfield and snowstorm is made.'],
        ['<code>(row + col) % 2</code> is the same for two squares that are next to each other.', false, 'Neighbours differ by one, so they land on opposite colours.'],
        ['Each circle in a loop needs its own <code>beginPath</code>.', true, 'Without it the circles join into one path.'],
        ['For a target you should draw the smallest circle first.', false, 'Biggest first, or the small ones vanish underneath.'],
        ['A shape wrapped in a function can be drawn at different sizes and colours.', true, 'Three stars, three sizes, three colours — the shape written once.'],
        ['<code>Math.random() * 20 + 4</code> gives numbers from 4 up to 24.', true, '0–20 stretched, then shifted up by 4.'],
        ['<code>arc(160, 120, 60, 0, Math.PI * 2)</code> is a circle in the middle of a 320 × 240 canvas.', true, '(160, 120) is the centre of the canvas.'],
        ['Multiplying the hue by the loop counter gives a rainbow without picking colours by hand.', true, 'hsl(i * 30, 80%, 55%) runs round the wheel.'],
        ['<code>fill()</code> comes before <code>arc()</code>.', false, 'arc builds the path first; then fill colours it.'],
    ];

    HW.register({
        id: 'python/web-canvas-art',
        subject: 'Web', icon: '🎨', title: 'Circles, Loops & Art',
        page: 'python/web-canvas-art.html',
        color: '#8e44ad',
        note: 'Unless a question says otherwise, the canvas is 320 wide and 240 tall, ctx is already made, and loop counters start at 0.',
        reminder: 'arc(x, y, radius, 0, Math.PI * 2) is a whole circle — wrap it in beginPath and fill. A loop plus i * spacing makes a row; a loop inside a loop makes a grid. Math.random() gives 0 up to 1 — multiply to stretch it.',
        practice: [
            {
                id: 'arc-parts', name: 'The parts of an arc', level: 1,
                directions: '<code>arc(x, y, radius, start, end)</code>: read the command and answer.',
                gen(rng) {
                    const x = r10(rng, 40, 280), y = r10(rng, 40, 200), r = rng.pick([10, 15, 20, 25, 30, 40, 50, 60]);
                    const kind = rng.int(0, 4);
                    if (kind === 4) {
                        const [end, frac, why] = rng.pick([['Math.PI * 2', 'a whole circle', 'Math.PI * 2 is a full turn.'], ['Math.PI', 'half a circle', 'Math.PI is half a turn — a semicircle.'], ['Math.PI / 2', 'a quarter of a circle', 'Math.PI / 2 is a quarter turn — a pie slice.']]);
                        return { q: `${HW.c(`ctx.arc(${x}, ${y}, ${r}, 0, ${end});`)} How much of a circle is this?`, topic: 'frac:' + end, ans: HW.mc(rng, frac, ['a whole circle', 'half a circle', 'a quarter of a circle'], { keepOrder: true, inline: true }), sol: why };
                    }
                    const qs = ['What is the x of the centre?', 'What is the y of the centre?', 'What is the radius?', 'How wide is the whole circle (its diameter)?'];
                    const ans = [x, y, r, r * 2][kind];
                    const why = ['The first two numbers are the centre: x, then y.', 'The first two numbers are the centre: x, then y.', 'The third number is the radius — half the width.', `The radius is ${r}, and the width is twice that: ${r * 2}.`][kind];
                    return { q: `${HW.c(`ctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);`)} ${qs[kind]}`, topic: 'ap:' + kind, ans: HW.text(String(ans), [String(ans), `${ans}px`, `${ans} px`]), sol: why };
                },
            },
            {
                id: 'which', name: 'Which one?', level: 1,
                directions: 'Write the command or value asked for (for example <code>arc</code> or <code>Math.PI</code>).',
                gen(rng) {
                    const [name, descs, why] = rng.pick(WHICH);
                    const d = rng.pick(descs);
                    if (rng.bool(0.4)) {
                        const wrong = rng.sample(WHICH.filter(w => w[0] !== name).map(w => HW.c(w[0])), 3);
                        return { q: `Which one ${d}?`, topic: 'wh:' + name, ans: HW.mc(rng, HW.c(name), wrong, { inline: true }), sol: why };
                    }
                    const q = rng.pick([`Which one ${d}? Write it.`, `Name the command or value that ${d}.`, `Fill in the name: the one that ${d} is ${HW.blank}.`]);
                    return { q, topic: 'wh:' + name, ans: HW.text(name, [name, 'ctx.' + name, name + '()', name.replace('Math.', '')]), sol: why };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const start = r10(rng, 10, 60), gap = rng.pick([20, 25, 30, 40, 50]);
                        const claim = rng.bool() ? gap : rng.pick([start, gap + 10, gap - 10].filter(g => g !== gap && g > 0));
                        return { q: `In ${HW.c(`ctx.fillRect(${start} + i * ${gap}, 100, 20, 40);`)}, the rectangles are ${claim} pixels apart.`, topic: 'gap', ans: HW.tf(claim === gap), sol: `Each time i goes up by one, x grows by ${gap}, so the spacing is ${gap}.` };
                    }
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'loop-x', name: 'A loop that draws a row', level: 2,
                directions: 'The loop counter picks the position. Read the loop and answer.',
                gen(rng) {
                    const n = rng.int(4, 10), start = r10(rng, 10, 60), gap = rng.pick([20, 25, 30, 35, 40]), size = rng.pick([10, 15, 20]), y = r10(rng, 60, 160);
                    const circle = rng.bool();
                    const body = circle ? `    ctx.beginPath();\n    ctx.arc(${start} + i * ${gap}, ${y}, ${size}, 0, Math.PI * 2);\n    ctx.fill();` : `    ctx.fillRect(${start} + i * ${gap}, ${y}, ${size}, ${size * 2});`;
                    const src = `for (let i = 0; i < ${n}; i++) {\n${body}\n}`;
                    const shape = circle ? 'circle' : 'rectangle', call = circle ? 'arc' : 'fillRect';
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `${HW.code(src)}How many ${shape}s does this draw?`, topic: 'lx:' + kind, ans: HW.text(String(n)), sol: `i runs 0, 1, … ${n - 1} — ${n} turns, one ${shape} each.`, run: run(src, { expr: `__calls.filter(c => c.name === "${call}").length` }) };
                    const k = rng.int(0, Math.min(n - 1, 5));
                    if (kind === 1) return { q: `${HW.code(src)}What is the x of the <b>${ORD[k]}</b> ${shape} (when i = ${k})?`, topic: 'lx:' + kind, ans: HW.text(String(start + k * gap)), sol: `${start} + ${k} * ${gap} = ${start + k * gap}.`, run: run(src, { expr: `__calls.filter(c => c.name === "${call}")[${k}].args[0]` }) };
                    if (kind === 2) return { q: `${HW.code(src)}What is the x of the <b>last</b> ${shape}?`, topic: 'lx:' + kind, ans: HW.text(String(start + (n - 1) * gap)), sol: `The last turn has i = ${n - 1}: ${start} + ${n - 1} * ${gap} = ${start + (n - 1) * gap}.`, run: run(src, { expr: `__calls.filter(c => c.name === "${call}")[${n - 1}].args[0]` }) };
                    return { q: `${HW.code(src)}How far apart are the ${shape}s (from one x to the next)?`, topic: 'lx:' + kind, ans: HW.text(String(gap), [String(gap), `${gap}px`, `${gap} px`]), sol: `Each time i goes up by one, x grows by ${gap}.`, run: run(src, { expr: `(() => { const c = __calls.filter(c => c.name === "${call}"); return c[1].args[0] - c[0].args[0]; })()` }) };
                },
            },
            {
                id: 'hsl-hue', name: 'The easy rainbow', level: 2,
                directions: '<code>hsl(hue, …)</code> — the hue is an angle round the colour wheel. Read the loop and answer.',
                gen(rng) {
                    const n = rng.pick([6, 8, 10, 12]), step = rng.pick([20, 30, 36, 45, 60].filter(s => (n - 1) * s <= 360));
                    const src = `for (let i = 0; i < ${n}; i++) {\n    ctx.fillStyle = \`hsl(\${i * ${step}}, 80%, 55%)\`;\n    ctx.fillRect(i * 27, 60, 25, 120);\n}`;
                    const k = rng.int(1, Math.min(n - 1, 7));
                    const kind = rng.int(0, 1);
                    if (kind === 0) return { q: `${HW.code(src)}What hue (the first number inside hsl) does the ${ORD[k]} rectangle get (i = ${k})?`, topic: 'hue', ans: HW.text(String(k * step)), sol: `The hole works out i * ${step} = ${k} * ${step} = ${k * step}.`, run: run(src, { expr: `__calls.filter(c => c.name === "fillRect")[${k}].fillStyle.match(/hsl\\((\\d+)/)[1]` }) };
                    return { q: `${HW.code(src)}What hue does the <b>last</b> rectangle get?`, topic: 'hue-last', ans: HW.text(String((n - 1) * step)), sol: `The last turn has i = ${n - 1}: ${n - 1} * ${step} = ${(n - 1) * step}.`, run: run(src, { expr: `__calls.filter(c => c.name === "fillRect")[${n - 1}].fillStyle.match(/hsl\\((\\d+)/)[1]` }) };
                },
            },
            {
                id: 'grid', name: 'A loop inside a loop', level: 2,
                directions: 'The outer loop makes the rows, the inner loop fills each row. Read the loops and answer.',
                gen(rng) {
                    const rows = rng.int(3, 6), cols = rng.int(4, 8), size = rng.pick([20, 30, 40]);
                    const src = `for (let row = 0; row < ${rows}; row++) {\n    for (let col = 0; col < ${cols}; col++) {\n        ctx.fillRect(col * ${size}, row * ${size}, ${size}, ${size});\n    }\n}`;
                    const kind = rng.int(0, 2);
                    if (kind === 0) return { q: `${HW.code(src)}How many squares does this draw?`, topic: 'g:' + kind, ans: HW.text(String(rows * cols)), sol: `${rows} rows of ${cols} squares: ${rows} × ${cols} = ${rows * cols}.`, run: run(src, { expr: '__calls.filter(c => c.name === "fillRect").length' }) };
                    const r = rng.int(0, rows - 1), c = rng.int(0, cols - 1);
                    if (kind === 1) return { q: `${HW.code(src)}What are the x and y of the square at row ${r}, col ${c}?`, topic: 'g:' + kind, ans: HW.text(`(${c * size}, ${r * size})`, [`(${c * size}, ${r * size})`, `${c * size}, ${r * size}`, `${c * size} ${r * size}`, `x ${c * size} y ${r * size}`]), sol: `x = col * ${size} = ${c * size}; y = row * ${size} = ${r * size}.`, run: run(src, { expr: `(() => { const q = __calls.filter(c => c.name === "fillRect")[${r * cols + c}].args; return "(" + q[0] + ", " + q[1] + ")"; })()` }) };
                    return { q: `${HW.code(src)}How wide is the whole grid, from the left edge of the first column to the right edge of the last?`, topic: 'g:' + kind, ans: HW.text(String(cols * size), [String(cols * size), `${cols * size}px`]), sol: `${cols} columns of ${size} pixels: ${cols * size}.`, run: run(src, { expr: `(() => { const q = __calls.filter(c => c.name === "fillRect"); return Math.max(...q.map(c => c.args[0] + c.args[2])); })()` }) };
                },
            },
            {
                id: 'chess', name: 'The chessboard test', level: 2,
                directions: '<code>(row + col) % 2 === 0</code> picks the colour. What colour is the square asked about?',
                gen(rng) {
                    const [dark, light] = rng.sample(['#2c3e50', '#e8e8e8', 'crimson', 'white', 'navy', 'gold', 'seagreen'], 2);
                    const rows = rng.int(4, 6), cols = rng.int(5, 8);
                    const flip = rng.bool();
                    const src = `for (let row = 0; row < ${rows}; row++) {\n    for (let col = 0; col < ${cols}; col++) {\n        ctx.fillStyle = (row + col) % 2 === ${flip ? 1 : 0} ? "${dark}" : "${light}";\n        ctx.fillRect(col * 40, row * 40, 40, 40);\n    }\n}`;
                    const r = rng.int(0, rows - 1), c = rng.int(0, cols - 1);
                    const even = (r + c) % 2 === 0;
                    const colour = (even !== flip) ? dark : light;
                    return { q: `${HW.code(src)}What colour is the square at row ${r}, col ${c}?`, ans: HW.choice2(colour, [dark, light]), sol: `row + col = ${r + c}, and ${r + c} % 2 is ${(r + c) % 2}, so the test is ${(r + c) % 2 === (flip ? 1 : 0)} and the square is ${colour}.`, run: run(src, { expr: `__calls.filter(c => c.name === "fillRect")[${r * cols + c}].fillStyle` }) };
                },
            },
            {
                id: 'random-range', name: 'Stretching Math.random()', level: 2,
                directions: '<code>Math.random()</code> gives a number from 0 up to (but never quite reaching) 1. Write the smallest and the largest value the expression can reach, as “smallest, largest”.',
                gen(rng) {
                    const m = rng.pick([10, 20, 50, 100, 240, 320]), add = rng.pick([0, 0, 2, 4, 5, 10, 20]);
                    const expr = add ? `Math.random() * ${m} + ${add}` : `Math.random() * ${m}`;
                    const lo = add, hi = m + add;
                    const q = rng.pick([`${HW.c(expr)}`, `${HW.c(`const size = ${expr};`)}`]);
                    return { q, topic: 'rr:' + expr, ans: HW.seq([String(lo), String(hi)]), sol: `0 × ${m} + ${add} = ${lo} at the bottom; just under 1 × ${m} + ${add} = just under ${hi} at the top.`, run: run('', { expr: `(() => { const f = r => { const M = Object.create(Math); M.random = () => r; return (new Function("Math", "return ${expr};"))(M); }; return f(0) + ", " + f(1); })()` }) };
                },
            },
            {
                id: 'fix', name: 'Fix the drawing code', level: 2,
                directions: 'Each snippet has one mistake. Rewrite the wrong line correctly.',
                gen(rng) {
                    const x = r10(rng, 40, 280), y = r10(rng, 40, 200), r = rng.pick([20, 30, 40, 50]), col = rng.pick(COLOURS);
                    const kind = rng.int(0, 5);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `ctx.circle(${x}, ${y}, ${r});`; fixed = `ctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);`; why = 'There is no circle(); arc needs the centre, the radius and the angles 0 to Math.PI * 2.'; break;
                        case 1: broken = `ctx.arc(${x}, ${y}, ${r}, 0, Math.PI);   // wanted a WHOLE circle`; fixed = `ctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);`; why = 'Math.PI is only half a turn; a whole circle goes to Math.PI * 2.'; break;
                        case 2: broken = `ctx.fillStyle = "${col}";\nctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);\nctx.fill();   // joins on to the last shape`; fixed = `ctx.fillStyle = "${col}";\nctx.beginPath();\nctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);\nctx.fill();`; why = 'Each new shape needs beginPath, or it joins on to the one before.'; break;
                        case 3: broken = `const x = Math.Random() * 320;`; fixed = `const x = Math.random() * 320;`; why = 'It is Math.random with a small r — names are exact.'; break;
                        case 4: broken = `for (let i = 0; i < 12; i++) {\n    ctx.fillStyle = "hsl(\${i * 30}, 80%, 55%)";\n    ctx.fillRect(i * 27, 60, 25, 120);\n}`; fixed = `for (let i = 0; i < 12; i++) {\n    ctx.fillStyle = \`hsl(\${i * 30}, 80%, 55%)\`;\n    ctx.fillRect(i * 27, 60, 25, 120);\n}`; why = 'The <code>${ }</code> hole only works inside backticks, not ordinary quotes.'; break;
                        default: broken = `ctx.beginPath();\nctx.fill();\nctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);`; fixed = `ctx.beginPath();\nctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);\nctx.fill();`; why = 'arc builds the path first; fill() colours it in afterwards.'; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: Math.min(5, fixed.split('\n').length + 1) }), sol: why };
                },
            },
            {
                id: 'function-shape', name: 'A shape in a function', level: 3,
                directions: 'The shape is written once in a function and called several times. Read the calls and answer.',
                gen(rng) {
                    const fname = rng.pick(['dot', 'ball', 'blob', 'sun', 'bubble']);
                    const n = rng.int(3, 4);
                    const calls = [];
                    const cols = rng.sample(COLOURS.filter(c => c !== 'white'), n);
                    for (let i = 0; i < n; i++) calls.push({ x: r10(rng, 40, 280), y: r10(rng, 40, 200), size: rng.pick([15, 20, 25, 30, 40, 50, 60]), col: cols[i] });
                    const src = `function ${fname}(x, y, size, colour) {\n    ctx.fillStyle = colour;\n    ctx.beginPath();\n    ctx.arc(x, y, size, 0, Math.PI * 2);\n    ctx.fill();\n}\n\n${calls.map(c => `${fname}(${c.x}, ${c.y}, ${c.size}, "${c.col}");`).join('\n')}`;
                    const k = rng.int(0, n - 1);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `${HW.code(src)}How many circles are drawn?`, topic: 'fs:' + kind, ans: HW.text(String(n)), sol: `The function is called ${n} times, and each call draws one circle.`, run: run(src, { expr: '__calls.filter(c => c.name === "arc").length' }) };
                    if (kind === 1) return { q: `${HW.code(src)}What is the radius of the <b>${ORD[k]}</b> circle?`, topic: 'fs:' + kind, ans: HW.text(String(calls[k].size)), sol: `The third thing passed in is size, which becomes the radius: ${calls[k].size}.`, run: run(src, { expr: `__calls.filter(c => c.name === "arc")[${k}].args[2]` }) };
                    if (kind === 2) return { q: `${HW.code(src)}What colour is the <b>${ORD[k]}</b> circle?`, topic: 'fs:' + kind, ans: HW.text(calls[k].col), sol: `The fourth thing passed in is colour: "${calls[k].col}".`, run: run(src, { expr: `__calls.filter(c => c.name === "fill")[${k}].fillStyle` }) };
                    const big = calls.reduce((a, b) => (b.size > a.size ? b : a));
                    const ties = calls.filter(c => c.size === big.size).length;
                    if (ties > 1) return { q: `${HW.code(src)}Where is the centre of the <b>${ORD[k]}</b> circle?`, topic: 'fs:4', ans: HW.text(`(${calls[k].x}, ${calls[k].y})`, [`(${calls[k].x}, ${calls[k].y})`, `${calls[k].x}, ${calls[k].y}`, `${calls[k].x} ${calls[k].y}`]), sol: 'The first two things passed in are x and y — the centre.', run: run(src, { expr: `(() => { const a = __calls.filter(c => c.name === "arc")[${k}].args; return "(" + a[0] + ", " + a[1] + ")"; })()` }) };
                    return { q: `${HW.code(src)}Which colour is the <b>biggest</b> circle?`, topic: 'fs:' + kind, ans: HW.text(big.col), sol: `The biggest size passed in is ${big.size}, in the call with "${big.col}".`, run: run(src, { expr: '(() => { const a = __calls.filter(c => c.name === "fill"); const arcs = __calls.filter(c => c.name === "arc"); let bi = 0; arcs.forEach((c, i) => { if (c.args[2] > arcs[bi].args[2]) bi = i; }); return a[bi].fillStyle; })()' }) };
                },
            },
            {
                id: 'target', name: 'Rings and targets', level: 3,
                directions: 'Circles with the same centre, drawn biggest first. Read the loop and answer.',
                gen(rng) {
                    const n = rng.int(3, 5), big = rng.pick([80, 90, 100, 110, 120]), step = rng.pick([15, 20, 25].filter(s => big - (n - 1) * s >= 15));
                    const [c1, c2] = rng.sample(['crimson', 'white', 'gold', 'navy', 'seagreen', '#2c3e50'], 2);
                    const src = `for (let i = 0; i < ${n}; i++) {\n    ctx.fillStyle = i % 2 === 0 ? "${c1}" : "${c2}";\n    ctx.beginPath();\n    ctx.arc(160, 120, ${big} - i * ${step}, 0, Math.PI * 2);\n    ctx.fill();\n}`;
                    const k = rng.int(0, n - 1);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `${HW.code(src)}What is the radius of the <b>${ORD[k]}</b> circle (i = ${k})?`, topic: 't:' + kind, ans: HW.text(String(big - k * step)), sol: `${big} - ${k} * ${step} = ${big - k * step}.`, run: run(src, { expr: `__calls.filter(c => c.name === "arc")[${k}].args[2]` }) };
                    if (kind === 1) return { q: `${HW.code(src)}What colour is the <b>${ORD[k]}</b> circle (i = ${k})?`, topic: 't:' + kind, ans: HW.choice2(k % 2 === 0 ? c1 : c2, [c1, c2]), sol: `${k} % 2 is ${k % 2}, so the test is ${k % 2 === 0} and the colour is ${k % 2 === 0 ? c1 : c2}.`, run: run(src, { expr: `__calls.filter(c => c.name === "fill")[${k}].fillStyle` }) };
                    if (kind === 2) return { q: `${HW.code(src)}What colour is the <b>smallest</b> circle — the one you see in the very middle?`, topic: 't:' + kind, ans: HW.choice2((n - 1) % 2 === 0 ? c1 : c2, [c1, c2]), sol: `The smallest is drawn last, when i = ${n - 1}; ${n - 1} % 2 is ${(n - 1) % 2}, so it is ${(n - 1) % 2 === 0 ? c1 : c2}.`, run: run(src, { expr: `__calls.filter(c => c.name === "fill")[${n - 1}].fillStyle` }) };
                    return { q: `${HW.code(src)}Why does the loop draw the biggest circle first?`, topic: 't:' + kind, ans: HW.mc(rng, 'Later drawing covers earlier drawing, so the small circles would vanish under a big one', ['Big circles take longer to draw, so they must go first', 'arc only works when the radius is getting smaller', 'fillStyle can only be changed after a big circle']), sol: 'Whatever is drawn later sits on top; small ones first would be hidden under the big one.' };
                },
            },
            {
                id: 'write', name: 'Write the drawing code', level: 3,
                directions: 'ctx is already made. Write the JavaScript in the box.',
                gen(rng) {
                    const col = rng.pick(COLOURS.filter(c => c !== 'white')), x = r10(rng, 60, 260), y = r10(rng, 60, 180), r = rng.pick([20, 30, 40, 50, 60]), n = rng.int(5, 10), gap = rng.pick([30, 35, 40]), rows = rng.int(3, 5), cols = rng.int(4, 8);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `Draw one filled ${col} circle with its centre at (${x}, ${y}) and a radius of ${r}.`, topic: 'w:' + kind, ans: HW.open(HW.code(`ctx.fillStyle = "${col}";\nctx.beginPath();\nctx.arc(${x}, ${y}, ${r}, 0, Math.PI * 2);\nctx.fill();`), ['beginPath before arc', `arc(${x}, ${y}, ${r}, 0, Math.PI * 2)`, 'fill() afterwards'], { grid: true, lines: 5 }) };
                    if (kind === 1) return { q: `Use a loop to draw ${n} ${col} circles in a row, ${gap} pixels apart, all with radius 12, at y = 120. Do not write arc ${n} times.`, topic: 'w:' + kind, ans: HW.open(HW.code(`ctx.fillStyle = "${col}";\nfor (let i = 0; i < ${n}; i++) {\n    ctx.beginPath();\n    ctx.arc(25 + i * ${gap}, 120, 12, 0, Math.PI * 2);\n    ctx.fill();\n}`), [`for loop running ${n} times`, `x uses i * ${gap}`, 'beginPath inside the loop'], { grid: true, lines: 7 }) };
                    if (kind === 2) return { q: `Use a loop inside a loop to draw a grid of ${rows} rows and ${cols} columns of 30-pixel squares, alternating two colours with ${HW.c('(row + col) % 2 === 0')}.`, topic: 'w:' + kind, ans: HW.open(HW.code(`for (let row = 0; row < ${rows}; row++) {\n    for (let col = 0; col < ${cols}; col++) {\n        ctx.fillStyle = (row + col) % 2 === 0 ? "${col}" : "#e8e8e8";\n        ctx.fillRect(col * 30, row * 30, 30, 30);\n    }\n}`), ['Two loops, row outside and col inside', '(row + col) % 2 picks the colour', 'fillRect(col * 30, row * 30, 30, 30)'], { grid: true, lines: 7 }) };
                    return { q: `Use a loop to draw ${n} rectangles in a row, each a different colour, using ${HW.c('hsl(${i * 30}, 80%, 55%)')} inside backticks so the loop counter picks the colour.`, topic: 'w:' + kind, ans: HW.open(HW.code(`for (let i = 0; i < ${n}; i++) {\n    ctx.fillStyle = \`hsl(\${i * 30}, 80%, 55%)\`;\n    ctx.fillRect(i * 30, 60, 28, 120);\n}`), ['Backticks around the hsl text', '${i * 30} as the hue', 'x uses i so the rectangles spread out'], { grid: true, lines: 5 }) };
                },
            },
        ],
        assignment: [['arc-parts', 5], ['which', 4], ['tf', 4], ['loop-x', 5], ['hsl-hue', 3], ['grid', 4], ['chess', 3], ['random-range', 3], ['fix', 5], ['function-shape', 5], ['target', 5], ['write', 4]],
    });
})();
