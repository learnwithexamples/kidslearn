/* Homework: Drawing on a Canvas — python/web-canvas.html
   <canvas width height>, getContext("2d"), (0,0) top-left and y downwards, fillRect / strokeRect / clearRect
   (x, y, width, height), settings vs actions, beginPath → moveTo → lineTo → stroke, fillText and the baseline. */
(function () {
    'use strict';

    const COLOURS = ['crimson', 'seagreen', 'gold', 'darkorange', '#1a5490', '#4a90d9', 'navy', 'tomato', 'teal', 'orchid'];
    const run = (src, extra = {}) => ({ src, ...extra });
    const W = 320, H = 240;
    const r10 = (rng, lo, hi) => rng.int(lo / 10, hi / 10) * 10;

    const COMMANDS = [
        ['fillRect', ['draws a solid rectangle', 'paints a filled-in rectangle'], 'fillRect(x, y, w, h) paints a solid rectangle.'],
        ['strokeRect', ['draws just the outline of a rectangle', 'draws a rectangle with no fill, only its edge'], 'strokeRect draws only the outline.'],
        ['clearRect', ['rubs out a rectangular patch', 'erases part of the canvas'], 'clearRect rubs that patch out.'],
        ['fillStyle', ['sets the colour that fills will use', 'is the paint colour for fillRect and fill'], 'fillStyle is the colour fills use — a setting, not an action.'],
        ['strokeStyle', ['sets the colour outlines will use', 'is the colour for strokeRect and stroke'], 'strokeStyle is the colour outlines use.'],
        ['lineWidth', ['sets how thick outlines and lines are'], 'lineWidth is the thickness of lines.'],
        ['beginPath', ['forgets the last shape and starts a fresh path', 'starts a new line or shape so it does not join the old one'], 'beginPath starts fresh so the new shape does not join on to the old one.'],
        ['moveTo', ['lifts the pen and puts it down at a point without drawing', 'moves the pen to a starting point'], 'moveTo(x, y) lifts the pen and puts it here.'],
        ['lineTo', ['draws from where the pen is to a new point', 'adds a straight line to the path'], 'lineTo(x, y) draws from the pen to here.'],
        ['closePath', ['draws back to where the path started'], 'closePath draws back to the start of the path.'],
        ['stroke', ['actually inks the path as a line', 'draws the outline of the path you have built'], 'stroke() inks the path.'],
        ['fill', ['colours in the shape the path makes'], 'fill() colours the path in.'],
        ['fillText', ['writes words on the canvas', 'draws text at a point'], 'fillText("words", x, y) writes on the canvas.'],
        ['getContext', ['hands you the brush (ctx) for the canvas', 'turns the canvas into something you can draw with'], 'canvas.getContext("2d") gives you ctx, the brush.'],
    ];
    const SETTINGS = ['fillStyle', 'strokeStyle', 'lineWidth', 'font'];
    const ACTIONS = ['fillRect', 'strokeRect', 'clearRect', 'fillText', 'stroke', 'fill', 'lineTo', 'moveTo', 'beginPath'];
    const TF = [
        ['A canvas is completely invisible until you draw on it.', true, 'The faint dashed edge in the lessons is added by the page; the canvas itself has no edge.'],
        ['HTML can draw on a canvas by itself.', false, 'HTML gives you the patch; every mark on it is made by JavaScript.'],
        ['(0, 0) is the top-left corner of the canvas.', true, 'Not the bottom-left like a maths graph.'],
        ['On a canvas, a bigger y means further up.', false, 'y grows downwards — bigger y is further DOWN.'],
        ['Canvas measurements are in pixels.', true, 'No centimetres and no percentages.'],
        ['<code>fillRect</code> takes x, y, width, height — in that order.', true, 'All three rectangle commands use the same four numbers.'],
        ['<code>fillStyle</code> stays set until you change it again.', true, 'Settings stay; actions happen once. Set the paint, then paint.'],
        ['<code>fillRect</code> is a setting that stays switched on.', false, 'fillRect is an action — it paints once, right now.'],
        ['The size of a canvas should be set with width and height attributes in the HTML, not in CSS.', true, 'CSS stretches the pixels like a blown-up photo and everything goes blurry.'],
        ['<code>getContext("2d")</code> hands you the brush that everybody calls <code>ctx</code>.', true, 'Every drawing starts with it.'],
        ['A line is drawn with one single command.', false, 'A line is a little journey: beginPath, moveTo, lineTo, stroke.'],
        ['If you forget <code>beginPath</code>, the new shape joins on to the old one.', true, 'And every stroke redraws the whole path, so old lines get thicker.'],
        ['<code>moveTo</code> draws a line.', false, 'moveTo lifts the pen and moves it; lineTo draws.'],
        ['The y you give <code>fillText</code> is the top of the letters.', false, 'It is the baseline — the line the letters stand on.'],
        ['<code>fillText("Hi", 20, 0)</code> puts the text where nobody can see it.', true, 'The baseline is at y = 0, so the letters sit above the canvas.'],
        ['<code>strokeRect</code> fills the rectangle with colour.', false, 'strokeRect draws only the outline; fillRect fills.'],
        ['<code>lineWidth</code> changes how thick <code>strokeRect</code> outlines are.', true, 'lineWidth is the thickness of every stroke.'],
        ['<code>clearRect</code> paints a white rectangle.', false, 'It rubs the patch out, back to the blank canvas.'],
        ['<code>closePath</code> draws back to where the path started.', true, 'It finishes a triangle without a third lineTo.'],
        ['You can use <code>fill()</code> instead of <code>stroke()</code> to colour a path in.', true, 'stroke inks the outline; fill colours the inside.'],
    ];

    const rect = (rng, maxW = 200, maxH = 140) => ({ x: r10(rng, 0, W - 60), y: r10(rng, 0, H - 60), w: r10(rng, 20, maxW), h: r10(rng, 20, maxH) });
    const fits = (r) => ({ ...r, w: Math.min(r.w, W - r.x), h: Math.min(r.h, H - r.y) });

    HW.register({
        id: 'python/web-canvas',
        subject: 'Web', icon: '🖼️', title: 'Drawing on a Canvas',
        page: 'python/web-canvas.html',
        color: '#4a90d9',
        note: 'Unless a question says otherwise, the canvas is 320 wide and 240 tall and ctx is already made with getContext("2d").',
        reminder: '(0, 0) is top-left and y grows downwards. Rectangles take x, y, width, height. Settings like fillStyle stay set; actions like fillRect happen once. Lines: beginPath → moveTo → lineTo → stroke.',
        practice: [
            {
                id: 'rect-numbers', name: 'x, y, width, height', level: 1,
                directions: 'The four numbers of a rectangle are always x, y, width, height. Read the command and write the number asked for.',
                gen(rng) {
                    const { x, y, w, h } = fits(rect(rng));
                    const cmd = rng.pick(['fillRect', 'strokeRect', 'clearRect']);
                    const which = rng.int(0, 3);
                    const qs = ['How far from the left edge does it start (its x)?', 'How far down from the top does it start (its y)?', 'How wide is it?', 'How tall is it?'];
                    const ans = [x, y, w, h][which];
                    return { q: `${HW.c(`ctx.${cmd}(${x}, ${y}, ${w}, ${h});`)} ${qs[which]}`, topic: 'rn:' + which, ans: HW.text(String(ans), [String(ans), `${ans}px`, `${ans} px`, `${ans} pixels`]), sol: `The four numbers are x, y, width, height: ${['x', 'y', 'width', 'height'][which]} is ${ans}.` };
                },
            },
            {
                id: 'which-command', name: 'Which command?', level: 1,
                directions: 'Write the name of the ctx command or setting (for example <code>lineTo</code>).',
                gen(rng) {
                    const [name, descs, why] = rng.pick(COMMANDS);
                    const q = rng.pick([`Which one ${rng.pick(descs)}?`, `Name the command or setting that ${rng.pick(descs)}.`]);
                    return { q, topic: 'cmd:' + name, ans: HW.text(name, [name, 'ctx.' + name, name + '()']), sol: why };
                },
            },
            {
                id: 'setting-action', name: 'Setting or action?', level: 1,
                directions: 'A setting (like <code>fillStyle</code>) stays changed until you change it again; an action (like <code>fillRect</code>) happens once. Which is this?',
                gen(rng) {
                    const setting = rng.bool();
                    const name = setting ? rng.pick(SETTINGS) : rng.pick(ACTIONS);
                    const q = setting ? HW.c(`ctx.${name} = ${name === 'lineWidth' ? rng.int(1, 8) : name === 'font' ? `"${rng.int(12, 30)}px sans-serif"` : `"${rng.pick(COLOURS)}"`};`) : HW.c(`ctx.${name}(${['stroke', 'fill', 'beginPath'].includes(name) ? '' : name === 'fillText' ? `"Hi", ${r10(rng, 10, 200)}, ${r10(rng, 20, 200)}` : ['lineTo', 'moveTo'].includes(name) ? `${r10(rng, 10, 300)}, ${r10(rng, 10, 220)}` : `${r10(rng, 0, 200)}, ${r10(rng, 0, 150)}, ${r10(rng, 20, 100)}, ${r10(rng, 20, 80)}`});`);
                    return { q, topic: 'sa:' + name, ans: HW.choice2(setting ? 'Setting' : 'Action', ['Setting', 'Action']), sol: setting ? `${name} is set with = and stays until changed — set the paint, then paint.` : `${name}(...) does something right now, once.` };
                },
            },
            {
                id: 'coords', name: 'Where is it?', level: 1,
                directions: '(0, 0) is the top-left corner; x grows to the right and y grows downwards.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: 'Where is the point (0, 0) on a canvas?', topic: 'origin', ans: HW.mc(rng, 'Top-left corner', ['Bottom-left corner', 'The centre', 'Top-right corner'], { inline: true }), sol: '(0, 0) is top-left, and y grows downwards from there.' };
                    const x = r10(rng, 20, 300), y1 = r10(rng, 10, 220);
                    let y2 = r10(rng, 10, 220); while (y2 === y1) y2 = r10(rng, 10, 220);
                    const x2raw = r10(rng, 20, 300); const x2 = x2raw === x ? x + 10 : x2raw;
                    if (kind === 1) return { q: `Which point is further <b>down</b> the canvas: (${x}, ${y1}) or (${x}, ${y2})?`, topic: 'down', ans: HW.choice2(`(${x}, ${Math.max(y1, y2)})`, [`(${x}, ${y1})`, `(${x}, ${y2})`]), sol: `Bigger y means further down, so y = ${Math.max(y1, y2)} is lower on the canvas.` };
                    if (kind === 2) return { q: `Which point is further to the <b>right</b>: (${x}, ${y1}) or (${x2}, ${y1})?`, topic: 'right', ans: HW.choice2(`(${Math.max(x, x2)}, ${y1})`, [`(${x}, ${y1})`, `(${x2}, ${y1})`]), sol: `x is the distance from the left edge, so x = ${Math.max(x, x2)} is further right.` };
                    const corner = rng.pick([['top-left', `(0, 0)`], ['top-right', `(${W}, 0)`], ['bottom-left', `(0, ${H})`], ['bottom-right', `(${W}, ${H})`]]);
                    return { q: `On a ${W} × ${H} canvas, what are the coordinates of the <b>${corner[0]}</b> corner?`, topic: 'corner:' + corner[0], ans: HW.mc(rng, corner[1], ['(0, 0)', `(${W}, 0)`, `(0, ${H})`, `(${W}, ${H})`], { keepOrder: true, inline: true }), sol: `x runs 0 to ${W} left to right, y runs 0 to ${H} top to bottom.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'colour-of', name: 'Set the paint, then paint', level: 2,
                directions: '<code>fillStyle</code> stays set until it is changed. What colour is the rectangle asked about?',
                gen(rng) {
                    const n = rng.int(3, 4);
                    const cols = rng.sample(COLOURS, 3);
                    const lines = [];
                    const rects = [];
                    let cur = null;
                    for (let i = 0; i < n; i++) {
                        if (i === 0 || rng.bool(0.5)) { cur = cols[rects.filter((c, k) => k === 0 || rects[k - 1] !== c).length % 3]; if (rects.length && cur === rects[rects.length - 1]) cur = cols[(cols.indexOf(cur) + 1) % 3]; lines.push(`ctx.fillStyle = "${cur}";`); }
                        const { x, y, w, h } = rect(rng, 100, 80);
                        lines.push(`ctx.fillRect(${x}, ${y}, ${w}, ${h});`);
                        rects.push(cur);
                    }
                    const k = rng.int(1, n);
                    const ord = ['first', 'second', 'third', 'fourth'][k - 1];
                    return { q: `${HW.code(lines.join('\n'))}What colour is the <b>${ord}</b> rectangle?`, ans: HW.text(rects[k - 1]), sol: `fillStyle was last set to ${rects[k - 1]} before the ${ord} fillRect, and a setting stays until it is changed.`, run: run(lines.join('\n'), { expr: `__calls.filter(c => c.name === "fillRect")[${k - 1}].fillStyle` }) };
                },
            },
            {
                id: 'edges', name: 'Where does it end?', level: 2,
                directions: 'A rectangle starts at (x, y) and is w wide and h tall. Work out the edge asked for.',
                gen(rng) {
                    const { x, y, w, h } = fits(rect(rng));
                    const which = rng.int(0, 2);
                    const cmd = rng.pick(['fillRect', 'strokeRect']);
                    const qs = ['What is the x of its right edge?', 'What is the y of its bottom edge?', 'What are the coordinates of its bottom-right corner?'];
                    const ans = [String(x + w), String(y + h), `(${x + w}, ${y + h})`][which];
                    const why = [`Right edge = x + width = ${x} + ${w} = ${x + w}.`, `Bottom edge = y + height = ${y} + ${h} = ${y + h}.`, `x + width = ${x + w} and y + height = ${y + h}.`][which];
                    return { q: `${HW.c(`ctx.${cmd}(${x}, ${y}, ${w}, ${h});`)} ${qs[which]}`, topic: 'edge:' + which, ans: which === 2 ? HW.text(ans, [ans, `${x + w}, ${y + h}`, `${x + w} ${y + h}`]) : HW.text(ans, [ans, `${ans}px`, `${ans} px`]), sol: why };
                },
            },
            {
                id: 'fix-canvas', name: 'Fix the drawing code', level: 2,
                directions: 'Each snippet has one mistake. Rewrite the wrong line correctly.',
                gen(rng) {
                    const col = rng.pick(COLOURS), { x, y, w, h } = fits(rect(rng, 120, 100)), lw = rng.int(2, 8);
                    const kind = rng.int(0, 6);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `ctx.fillstyle = "${col}";`; fixed = `ctx.fillStyle = "${col}";`; why = 'fillStyle has a capital S — JavaScript names are exact.'; break;
                        case 1: broken = `ctx.fillStyle("${col}");`; fixed = `ctx.fillStyle = "${col}";`; why = 'fillStyle is a setting, so you set it with =, not with brackets.'; break;
                        case 2: broken = `const ctx = canvas.getContext("3d");`; fixed = `const ctx = canvas.getContext("2d");`; why = 'The drawing brush is the "2d" context.'; break;
                        case 3: broken = `fillRect(${x}, ${y}, ${w}, ${h});`; fixed = `ctx.fillRect(${x}, ${y}, ${w}, ${h});`; why = 'Every drawing command belongs to ctx, the brush.'; break;
                        case 4: broken = `ctx.lineWidth = "${lw} pixels";`; fixed = `ctx.lineWidth = ${lw};`; why = 'lineWidth is just a number of pixels — no words, no quotes.'; break;
                        case 5: broken = `ctx.fillRect(${x}, ${y}, ${w}, ${h});\nctx.fillStyle = "${col}";   // wanted a ${col} rectangle`; fixed = `ctx.fillStyle = "${col}";\nctx.fillRect(${x}, ${y}, ${w}, ${h});`; why = 'Set the paint, then paint — fillStyle must come before the fillRect it is meant for.'; break;
                        default: broken = `ctx.beginPath();\nctx.lineTo(${x}, ${y});\nctx.lineTo(${x + w}, ${y + h});\nctx.stroke();   // wanted ONE line from (${x}, ${y})`; fixed = `ctx.beginPath();\nctx.moveTo(${x}, ${y});\nctx.lineTo(${x + w}, ${y + h});\nctx.stroke();`; why = 'The first point is where the pen is put down: moveTo, then lineTo draws to the next point.'; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: Math.min(5, fixed.split('\n').length + 1) }), sol: why };
                },
            },
            {
                id: 'missing-step', name: 'Which step is missing?', level: 2,
                directions: 'A line is a little journey: beginPath, moveTo, lineTo, then stroke. Which step has been left out?',
                gen(rng) {
                    const x1 = r10(rng, 10, 150), y1 = r10(rng, 10, 100), x2 = r10(rng, 160, 310), y2 = r10(rng, 110, 230);
                    const steps = [['beginPath', 'ctx.beginPath();', 'Without beginPath the new line joins on to whatever was drawn before.'], ['moveTo', `ctx.moveTo(${x1}, ${y1});`, 'moveTo puts the pen down at the start point.'], ['lineTo', `ctx.lineTo(${x2}, ${y2});`, 'lineTo draws from the pen to the end point.'], ['stroke', 'ctx.stroke();', 'Nothing is inked until stroke() is called.']];
                    const k = rng.int(0, 3);
                    const src = steps.filter((s, i) => i !== k).map(s => s[1]).join('\n');
                    const q = k === 0 ? `${HW.code(src)}This draws a line — but a second line drawn afterwards joins on to it and changes colour. Which step is missing?` : k === 3 ? `${HW.code(src)}Nothing appears on the canvas. Which step is missing?` : `${HW.code(src)}This should draw one line from (${x1}, ${y1}) to (${x2}, ${y2}). Which step is missing?`;
                    return { q, topic: 'miss:' + k, ans: HW.mc(rng, HW.c(steps[k][0]), steps.filter((s, i) => i !== k).map(s => HW.c(s[0])), { inline: true }), sol: steps[k][2] };
                },
            },
            {
                id: 'lines', name: 'Follow the pen', level: 2,
                directions: 'Read the path and answer. moveTo lifts the pen; lineTo draws to a point.',
                gen(rng) {
                    const pts = [];
                    const n = rng.int(2, 4);
                    for (let i = 0; i <= n; i++) { let p = [r10(rng, 10, 310), r10(rng, 10, 230)]; while (i > 0 && p[0] === pts[i - 1][0] && p[1] === pts[i - 1][1]) p = [r10(rng, 10, 310), r10(rng, 10, 230)]; pts.push(p); }
                    const lines = ['ctx.beginPath();', `ctx.moveTo(${pts[0].join(', ')});`];
                    let drawn = 0;
                    for (let i = 1; i <= n; i++) {
                        if (i > 1 && rng.bool(0.25)) lines.push(`ctx.moveTo(${pts[i].join(', ')});`);
                        else { lines.push(`ctx.lineTo(${pts[i].join(', ')});`); drawn++; }
                    }
                    const close = rng.bool(0.3) && drawn >= 2;
                    if (close) lines.push('ctx.closePath();');
                    lines.push('ctx.stroke();');
                    const src = lines.join('\n');
                    const kind = rng.int(0, 1);
                    if (kind === 0) {
                        const total = drawn + (close ? 1 : 0);
                        return { q: `${HW.code(src)}How many straight lines does this draw?`, topic: 'lines', ans: HW.text(String(total)), sol: `Each lineTo draws one line (${drawn})${close ? ' and closePath draws one more back to the start' : ''}; moveTo only moves the pen.`, run: run(src, { expr: '__calls.filter(c => c.name === "lineTo" || c.name === "closePath").length' }) };
                    }
                    const last = pts[n];
                    return { q: `${HW.code(src)}Where is the pen just before ${HW.c('stroke()')}${close ? ' (before closePath)' : ''}?`, topic: 'pen', ans: HW.text(`(${last.join(', ')})`, [`(${last.join(', ')})`, last.join(', '), last.join(' ')]), sol: `The pen ends up at the last point it was moved or drawn to: (${last.join(', ')}).`, run: run(src, { expr: '(() => { const m = __calls.filter(c => c.name === "lineTo" || c.name === "moveTo"); const a = m[m.length - 1].args; return "(" + a[0] + ", " + a[1] + ")"; })()' }) };
                },
            },
            {
                id: 'fits', name: 'Does it fit?', level: 2,
                directions: `The canvas is ${W} wide and ${H} tall. Does the whole rectangle fit inside it?`,
                gen(rng) {
                    const { x, y, w, h } = rect(rng, 220, 160);
                    const ok = x + w <= W && y + h <= H;
                    return { q: HW.c(`ctx.fillRect(${x}, ${y}, ${w}, ${h});`), ans: HW.choice2(ok ? 'Yes' : 'No', ['Yes', 'No']), sol: ok ? `Right edge ${x} + ${w} = ${x + w} ≤ ${W} and bottom edge ${y} + ${h} = ${y + h} ≤ ${H}, so it fits.` : x + w > W ? `Right edge ${x} + ${w} = ${x + w} is past the ${W} edge, so part of it is cut off.` : `Bottom edge ${y} + ${h} = ${y + h} is past the ${H} edge, so part of it is cut off.`, run: run(`ctx.fillRect(${x}, ${y}, ${w}, ${h});`, { expr: `(() => { const [x, y, w, h] = __calls[0].args; return (x + w <= ${W} && y + h <= ${H}) ? "Yes" : "No"; })()` }) };
                },
            },
            {
                id: 'pixel', name: 'What colour is this point?', level: 3,
                directions: 'Later drawing covers earlier drawing, and clearRect rubs a patch back to blank. What colour is the canvas at the point given? (Write <i>blank</i> if nothing is there.)',
                gen(rng) {
                    const [c1, c2] = rng.sample(COLOURS, 2);
                    const a = { x: r10(rng, 20, 120), y: r10(rng, 20, 80), w: r10(rng, 100, 160), h: r10(rng, 80, 120) };
                    const b = { x: a.x + r10(rng, 40, 100), y: a.y + r10(rng, 30, 60), w: r10(rng, 80, 140), h: r10(rng, 60, 100) };
                    b.w = Math.min(b.w, W - b.x); b.h = Math.min(b.h, H - b.y);
                    const lines = [`ctx.fillStyle = "${c1}";`, `ctx.fillRect(${a.x}, ${a.y}, ${a.w}, ${a.h});`, `ctx.fillStyle = "${c2}";`, `ctx.fillRect(${b.x}, ${b.y}, ${b.w}, ${b.h});`];
                    let clear = null;
                    if (rng.bool(0.5)) { clear = { x: b.x + 10, y: b.y + 10, w: r10(rng, 20, 50), h: r10(rng, 20, 40) }; lines.push(`ctx.clearRect(${clear.x}, ${clear.y}, ${clear.w}, ${clear.h});`); }
                    const inside = (p, r) => p[0] >= r.x && p[0] < r.x + r.w && p[1] >= r.y && p[1] < r.y + r.h;
                    const cands = [[a.x + 10, a.y + 10], [b.x + b.w - 10, b.y + b.h - 10], [b.x + 5, b.y + 5], [a.x + a.w + 20, a.y + 10], clear ? [clear.x + 5, clear.y + 5] : [10, H - 10], [b.x + 20, a.y + 10]];
                    const p = rng.pick(cands);
                    let colour = 'blank';
                    if (inside(p, a)) colour = c1;
                    if (inside(p, b)) colour = c2;
                    if (clear && inside(p, clear)) colour = 'blank';
                    const why = colour === 'blank' ? (clear && inside(p, clear) ? 'The point is inside the clearRect patch, which rubbed it back to blank.' : 'No rectangle covers that point, so the canvas is blank there.') : colour === c2 ? `The ${c2} rectangle was drawn last and covers that point${inside(p, a) ? `, on top of the ${c1} one` : ''}.` : `Only the ${c1} rectangle covers that point.`;
                    return { q: `${HW.code(lines.join('\n'))}What colour is the canvas at the point (${p[0]}, ${p[1]})?`, ans: HW.text(colour, colour === 'blank' ? ['blank', 'nothing', 'empty', 'none', 'no colour', 'clear', 'transparent'] : [colour]), sol: why, run: run(lines.join('\n'), { expr: `(() => { let col = "blank"; for (const c of __calls) { const [x, y, w, h] = c.args; const px = ${p[0]}, py = ${p[1]}; if ((c.name === "fillRect" || c.name === "clearRect") && px >= x && px < x + w && py >= y && py < y + h) col = c.name === "fillRect" ? c.fillStyle : "blank"; } return col; })()` }) };
                },
            },
            {
                id: 'write', name: 'Write the drawing code', level: 3,
                directions: 'ctx is already made. Write the JavaScript in the box.',
                gen(rng) {
                    const col = rng.pick(COLOURS), col2 = rng.pick(COLOURS.filter(c => c !== col)), { x, y, w, h } = fits(rect(rng, 160, 120)), lw = rng.int(2, 8), name = rng.pick(['Maya', 'Sam', 'Omar', 'Priya', 'Theo', 'Zara']);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `Set the fill colour to ${HW.c(`"${col}"`)} and fill a rectangle at x ${x}, y ${y}, ${w} wide and ${h} tall.`, topic: 'w:' + kind, ans: HW.open(HW.code(`ctx.fillStyle = "${col}";\nctx.fillRect(${x}, ${y}, ${w}, ${h});`), ['fillStyle set first', `fillRect(${x}, ${y}, ${w}, ${h}) — x, y, width, height`], { grid: true, lines: 3 }) };
                    if (kind === 1) return { q: `Draw the <b>outline</b> of ${HW.an(col)} ${col} rectangle at (${x}, ${y}), ${w} by ${h}, with lines ${lw} pixels thick.`, topic: 'w:' + kind, ans: HW.open(HW.code(`ctx.strokeStyle = "${col}";\nctx.lineWidth = ${lw};\nctx.strokeRect(${x}, ${y}, ${w}, ${h});`), ['strokeStyle, not fillStyle', `lineWidth = ${lw}`, 'strokeRect for an outline'], { grid: true, lines: 4 }) };
                    if (kind === 2) { const x2 = r10(rng, 160, 310), y2 = r10(rng, 120, 230); return { q: `Draw one straight line from (${x}, ${y}) to (${x2}, ${y2}) in ${col}, ${lw} pixels thick.`, topic: 'w:' + kind, ans: HW.open(HW.code(`ctx.strokeStyle = "${col}";\nctx.lineWidth = ${lw};\nctx.beginPath();\nctx.moveTo(${x}, ${y});\nctx.lineTo(${x2}, ${y2});\nctx.stroke();`), ['beginPath → moveTo → lineTo → stroke', 'strokeStyle and lineWidth set before stroking'], { grid: true, lines: 7 }) }; }
                    return { q: `Fill the whole ${W} × ${H} canvas with ${col}, then write <b>${name}</b> on it in ${col2}, in a bold font of at least 24px.`, topic: 'w:' + kind, ans: HW.open(HW.code(`ctx.fillStyle = "${col}";\nctx.fillRect(0, 0, ${W}, ${H});\n\nctx.fillStyle = "${col2}";\nctx.font = "bold 30px sans-serif";\nctx.fillText("${name}", 40, 130);`), [`fillRect(0, 0, ${W}, ${H}) covers the canvas`, 'fillStyle changed before the text', 'font set, then fillText with a y that is not 0'], { grid: true, lines: 7 }) };
                },
            },
        ],
        assignment: [['rect-numbers', 4], ['which-command', 4], ['setting-action', 3], ['coords', 3], ['tf', 2], ['colour-of', 4], ['edges', 4], ['fix-canvas', 5], ['missing-step', 4], ['lines', 4], ['fits', 3], ['pixel', 6], ['write', 4]],
    });
})();
