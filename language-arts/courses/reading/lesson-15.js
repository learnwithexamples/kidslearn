/* Reading · Step 15 · Reading Charts, Tables, Graphs & Diagrams
 *
 * Almost every graphic here is built from generated data (tables, bar and line graphs,
 * pictographs, circle graphs, timelines), so the pools are large and every answer is
 * computed from the very numbers that are drawn.  Graphics are inline-styled HTML tables
 * and inline SVG, so they look the same on screen and in the printed PDF.
 */
(function () {
    'use strict';

    // ════════════════════════════════════════════════════════════════════
    // Drawing helpers
    // ════════════════════════════════════════════════════════════════════
    const SANS = 'font-family:Helvetica,Arial,sans-serif';
    const FILL = '#8dbde3', EDGE = '#1d3d5c';

    /** A graphic in a box: title on top, optional note (footnote) underneath. */
    function frame(title, inner, note) {
        return `<div class="la-graphic" style="display:inline-block;max-width:100%;box-sizing:border-box;margin:6px 0;padding:7px 12px;border:1.5px solid #888;border-radius:6px;background:#fff;${SANS};text-indent:0;line-height:1.3;font-size:10.5pt;color:#111;text-align:left">`
            + (title ? `<div style="font-weight:bold;text-align:center;margin:0 0 6px">${title}</div>` : '')
            + inner
            + (note ? `<div style="font-size:0.88em;font-style:italic;margin:6px 0 0">${note}</div>` : '')
            + '</div>';
    }
    /** Put a graphic on its own line, centered. */
    const block = g => `<div style="text-align:center;text-indent:0">${g}</div>`;

    const TH = 'border:1px solid #555;padding:3px 9px;background:#e6edf3;text-align:center;font-weight:bold';
    const TD = 'border:1px solid #555;padding:3px 9px;text-align:center';
    /** HTML table. The first cell of every row is a row heading unless opts.plain. */
    function table(head, rows, opts = {}) {
        const left = opts.left || [0];
        const cell = (c, j, th) => `<${th ? 'th' : 'td'} style="${th ? TH : TD}${left.includes(j) ? ';text-align:left' : ''}">${c}</${th ? 'th' : 'td'}>`;
        return '<table style="border-collapse:collapse;margin:0 auto">'
            + (head ? `<tr>${head.map((h, j) => cell(h, j, true)).join('')}</tr>` : '')
            + rows.map(r => `<tr>${r.map((c, j) => cell(c, j, !opts.plain && j === 0)).join('')}</tr>`).join('')
            + '</table>';
    }

    const svg = (W, H, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block;margin:0 auto;max-width:100%;height:auto;${SANS}" font-family="Helvetica, Arial, sans-serif">${body}</svg>`;
    const txt = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="11" ${o}>${s}</text>`;
    /** Split a label into lines of at most `max` characters. */
    function wrap(s, max) {
        const out = [];
        let line = '';
        for (const w of String(s).split(' ')) {
            if (line && (line + ' ' + w).length > max) { out.push(line); line = w; } else line = line ? line + ' ' + w : w;
        }
        if (line) out.push(line);
        return out;
    }
    const tspans = (x, y, lines, dy = 13, o = '') => `<text x="${x}" y="${y}" font-size="11" text-anchor="middle" ${o}>${lines.map((l, i) => `<tspan x="${x}" dy="${i ? dy : 0}">${l}</tspan>`).join('')}</text>`;

    /** Axes + grid for bar and line graphs. Returns {s, y, L, T, ph, W, H, colX}. */
    function axes(o, n, cw) {
        const L = 58, T = 10, ph = o.ph || 150, lab = Math.max(1, ...o.cats.map(c => wrap(c, 11).length));
        const W = Math.round(L + n * cw + 12), H = T + ph + 6 + lab * 13 + (o.xLabel ? 18 : 2);
        const y = v => +(T + ph - (v / o.top) * ph).toFixed(1);
        let s = '';
        for (let v = 0; v <= o.top + 1e-9; v += o.step) {
            s += `<line x1="${L}" x2="${W - 8}" y1="${y(v)}" y2="${y(v)}" stroke="#c4c4c4" stroke-width="1"/>`;
            s += txt(L - 5, y(v) + 4, v, 'text-anchor="end"');
        }
        s += `<line x1="${L}" y1="${T - 4}" x2="${L}" y2="${T + ph}" stroke="#333" stroke-width="1.5"/><line x1="${L}" y1="${T + ph}" x2="${W - 8}" y2="${T + ph}" stroke="#333" stroke-width="1.5"/>`;
        s += `<text transform="translate(14 ${T + ph / 2}) rotate(-90)" text-anchor="middle" font-size="11" font-weight="bold">${o.yLabel}</text>`;
        if (o.xLabel) s += txt((L + W) / 2, H - 4, o.xLabel, 'text-anchor="middle" font-weight="bold"');
        const colX = i => L + i * cw + cw / 2;
        o.cats.forEach((c, i) => { s += tspans(colX(i), T + ph + 15, wrap(c, 11)); });
        return { s, y, L, T, ph, W, H, colX };
    }
    /** Vertical bar graph. o = {cats, vals, step, top, yLabel, xLabel} */
    function barSVG(o) {
        const n = o.cats.length;
        const cw = Math.max(50, Math.min(11, Math.max(...o.cats.map(c => c.length))) * 6.6 + 12);
        const a = axes(o, n, cw);
        let s = a.s;
        o.vals.forEach((v, i) => {
            const x = a.colX(i) - cw * 0.3;
            s += `<rect x="${x.toFixed(1)}" y="${a.y(v)}" width="${(cw * 0.6).toFixed(1)}" height="${(a.T + a.ph - a.y(v)).toFixed(1)}" fill="${FILL}" stroke="${EDGE}" stroke-width="1.2"/>`;
        });
        return svg(a.W, a.H, s);
    }
    /** Line graph. o = {cats, vals, step, top, yLabel, xLabel} */
    function lineSVG(o) {
        const n = o.cats.length;
        const cw = Math.max(48, Math.min(11, Math.max(...o.cats.map(c => c.length))) * 6.6 + 10);
        const a = axes(o, n, cw);
        let s = a.s;
        s += `<polyline fill="none" stroke="${EDGE}" stroke-width="2.2" points="${o.vals.map((v, i) => `${a.colX(i).toFixed(1)},${a.y(v)}`).join(' ')}"/>`;
        o.vals.forEach((v, i) => { s += `<circle cx="${a.colX(i).toFixed(1)}" cy="${a.y(v)}" r="4" fill="#fff" stroke="${EDGE}" stroke-width="2"/>`; });
        return svg(a.W, a.H, s);
    }
    /** Pictograph: rows [[label, value]], each symbol = key. */
    const symBox = sym => `<span style="display:inline-block;width:1.4em;text-align:center">${sym}</span>`;
    const halfSym = sym => `<span style="display:inline-block;width:0.7em;overflow:hidden;white-space:nowrap;vertical-align:top">${symBox(sym)}</span>`;
    function pictoHTML(rows, key, sym, unit, head) {
        const icons = v => symBox(sym).repeat(Math.floor(v / key)) + (v % key ? halfSym(sym) : '');
        const body = '<table style="border-collapse:collapse;margin:0 auto">'
            + (head ? `<tr><th style="${TH};text-align:left">${head[0]}</th><th style="${TH};text-align:left">${head[1]}</th></tr>` : '')
            + rows.map(([l, v]) => `<tr><th style="${TH};text-align:left">${l}</th><td style="${TD};text-align:left;font-size:1.15em;line-height:1.2;white-space:nowrap;min-width:9em">${icons(v)}</td></tr>`).join('')
            + '</table>'
            + `<div style="margin:6px 0 0;text-align:center"><span style="border:1.5px solid #333;padding:2px 10px;border-radius:4px"><b>Key:</b> ${symBox(sym)} = ${key} ${unit}</span></div>`;
        return body;
    }
    /** Circle graph with a legend. parts [[name, percent]] */
    const SHADES = ['#8dbde3', '#f6c085', '#a8d5a2', '#f3e48a', '#c9b3e6', '#f2a7a7'];
    function circleSVG(parts) {
        const R = 72, cx = 82, cy = 82;
        let s = '', a0 = -Math.PI / 2;
        parts.forEach(([name, p], i) => {
            const a1 = a0 + (p / 100) * 2 * Math.PI;
            const large = p > 50 ? 1 : 0;
            const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
            s += `<path d="M${cx},${cy} L${x0.toFixed(1)},${y0.toFixed(1)} A${R},${R} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} Z" fill="${SHADES[i]}" stroke="#333" stroke-width="1.2"/>`;
            const am = (a0 + a1) / 2;
            s += `<text x="${(cx + R * 0.6 * Math.cos(am)).toFixed(1)}" y="${(cy + R * 0.6 * Math.sin(am) + 4).toFixed(1)}" font-size="11" font-weight="bold" text-anchor="middle">${p}%</text>`;
            a0 = a1;
        });
        const lx = 180;
        parts.forEach(([name, p], i) => {
            const y = 28 + i * 22;
            s += `<rect x="${lx}" y="${y - 11}" width="14" height="14" fill="${SHADES[i]}" stroke="#333"/>` + txt(lx + 20, y, `${name}`, 'font-size="12"');
        });
        const W = lx + 20 + Math.max(...parts.map(p => p[0].length)) * 7 + 10;
        return svg(W, 166, s);
    }
    /** Timeline: events [[date, text]], evenly spaced, earliest on the left. */
    function timelineSVG(events) {
        const cw = 112, n = events.length, W = n * cw + 24, Y = 34;
        const lines = events.map(e => wrap(e[1], 16));
        const H = Y + 22 + Math.max(...lines.map(l => l.length)) * 13 + 4;
        let s = `<line x1="8" y1="${Y}" x2="${W - 10}" y2="${Y}" stroke="#333" stroke-width="2.5"/><path d="M${W - 4},${Y} l-10,-6 v12 z" fill="#333"/>`;
        events.forEach(([d], i) => {
            const x = 16 + i * cw + cw / 2;
            s += `<circle cx="${x}" cy="${Y}" r="5.5" fill="${FILL}" stroke="${EDGE}" stroke-width="2"/>`;
            s += txt(x, Y - 12, d, 'text-anchor="middle" font-weight="bold" font-size="12.5"');
            s += tspans(x, Y + 22, lines[i]);
        });
        return svg(W, H, s);
    }
    /** Cycle diagram: boxes round a loop, arrows from each step to the next (last → first). */
    function cycleSVG(labels) {
        const n = labels.length, bw = 136, bh = 52;
        const rx = n <= 4 ? 140 : 165, ry = n <= 4 ? 88 : 100;
        const W = 2 * rx + bw + 16, H = 2 * ry + bh + 16, cx = W / 2, cy = H / 2;
        const P = labels.map((l, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
        let s = '<defs><marker id="ah" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#333"/></marker></defs>';
        const edge = (p, d) => { const t = Math.min((bw / 2 + 5) / Math.abs(d[0] || 1e-9), (bh / 2 + 5) / Math.abs(d[1] || 1e-9)); return [p[0] + d[0] * t, p[1] + d[1] * t]; };
        P.forEach((p, i) => {
            const q = P[(i + 1) % n], len = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
            const a = edge(p, d), b = edge(q, [-d[0], -d[1]]);
            s += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#333" stroke-width="2" marker-end="url(#ah)"/>`;
        });
        P.forEach((p, i) => {
            const ls = wrap(labels[i], 19);
            s += `<rect x="${(p[0] - bw / 2).toFixed(1)}" y="${(p[1] - bh / 2).toFixed(1)}" width="${bw}" height="${bh}" rx="7" fill="#eef5fb" stroke="${EDGE}" stroke-width="1.5"/>`;
            s += tspans(p[0].toFixed(1), (p[1] - (ls.length - 1) * 6.5 + 4).toFixed(1), ls);
        });
        return svg(Math.round(W), Math.round(H), s);
    }
    /** Flow chart, top to bottom. Steps are strings or {ask, no} (a question box with a "No" branch). */
    const FBOX = 'display:inline-block;border:1.5px solid #1d3d5c;border-radius:7px;padding:4px 10px;background:#eef5fb;max-width:15em;text-align:center';
    const QBOX = 'display:inline-block;border:2px dashed #1d3d5c;border-radius:16px;padding:5px 12px;background:#fff8e6;max-width:15em;text-align:center;font-weight:bold';
    function flowHTML(steps) {
        let h = '<div style="display:flex;flex-direction:column;align-items:center;gap:0">';
        steps.forEach((st, i) => {
            if (i) h += `<div style="line-height:1.1;font-size:1.15em">↓${steps[i - 1].ask ? ' <span style="font-size:0.75em;font-weight:bold">Yes</span>' : ''}</div>`;
            if (typeof st === 'string') h += `<div style="${FBOX}">${st}</div>`;
            else h += `<div style="display:flex;align-items:center;gap:6px"><div style="${QBOX}">${st.ask}</div><span style="font-size:0.85em;font-weight:bold;white-space:nowrap">No →</span><div style="${FBOX};max-width:11em;font-size:0.92em">${st.no}</div></div>`;
        });
        return h + '</div>';
    }
    /** Left-to-right chain with arrows. */
    const chainHTML = steps => `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px">${steps.map(s => `<div style="${FBOX};max-width:9em">${s}</div>`).join('<span style="font-size:1.2em">→</span>')}</div>`;
    /** Layers, top to bottom: [[name, note]] */
    function layersHTML(bands) {
        const shade = ['#dcecf8', '#c4dff2', '#a9cfea', '#8dbde3', '#73a9d6', '#5b95c7'];
        return '<table style="border-collapse:collapse;margin:0 auto">' + bands.map(([n, note], i) =>
            `<tr><td style="border:1.5px solid #1d3d5c;background:${shade[i]};padding:7px 12px;font-weight:bold;text-align:center;min-width:8.5em">${n}</td><td style="padding:3px 10px;font-size:0.92em;text-align:left;max-width:20em">← ${note}</td></tr>`).join('') + '</table>';
    }

    // ════════════════════════════════════════════════════════════════════
    // Answer helpers
    // ════════════════════════════════════════════════════════════════════
    /** A number answer: "14", also "14 books". */
    const num = (v, units = []) => LA.text(String(v), [String(v), ...units.map(u => `${v} ${u}`)]);
    const money = v => LA.text(`$${v}`, [`$${v}`, `${v}`, `${v} dollars`, `$${v}.00`]);
    const TFC = ['True', 'False', 'Can’t tell'];
    const tfc = a => LA.mc(null, TFC[a], TFC, { keepOrder: true, inline: true });
    const YN = ['Yes', 'No'];
    const yn = b => LA.mc(null, b ? 'Yes' : 'No', YN, { keepOrder: true, inline: true });
    const argmax = a => a.indexOf(Math.max(...a));
    const argmin = a => a.indexOf(Math.min(...a));
    const uniqueMax = a => a.filter(x => x === Math.max(...a)).length === 1;
    const uniqueMin = a => a.filter(x => x === Math.min(...a)).length === 1;
    const sum = a => a.reduce((s, x) => s + x, 0);
    const range = (lo, hi, step) => { const r = []; for (let x = lo; x <= hi + 1e-9; x += step) r.push(+x.toFixed(2)); return r; };
    const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth', 'twenty-first'];
    const ordinal = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
    const centuryOf = y => Math.floor((y - 1) / 100) + 1;

    // Times are minutes after midnight.
    function clock(m, ap = true) {
        let h = Math.floor(m / 60) % 24;
        const mm = String(m % 60).padStart(2, '0'), p = h >= 12 ? 'p.m.' : 'a.m.';
        h = h % 12 || 12;
        return ap ? `${h}:${mm} ${p}` : `${h}:${mm}`;
    }
    const timeAns = m => {
        const hm = clock(m, false), p = clock(m).split(' ')[1], q = p.replace(/\./g, '');
        return LA.text(clock(m), [clock(m), hm, `${hm} ${q}`, `${hm}${q}`, `${hm}${p}`]);
    };
    function durWords(d) {
        const h = Math.floor(d / 60), m = d % 60;
        const hp = h ? `${h} hour${h > 1 ? 's' : ''}` : '', mp = m ? `${m} minute${m > 1 ? 's' : ''}` : '';
        return [hp, mp].filter(Boolean).join(' ');
    }
    function durAns(d) {
        const h = Math.floor(d / 60), m = d % 60;
        const acc = [durWords(d), `${d} minutes`, `${d} min`, `${d}`];
        if (h && m) acc.push(`${h} hour${h > 1 ? 's' : ''} and ${m} minutes`, `${h} hr ${m} min`, `${h} h ${m} min`, `${h} hrs ${m} min`, `${h}:${String(m).padStart(2, '0')}`);
        if (h && !m) acc.push(`${h} hr`, `${h} hrs`, `${h} h`, `${h} hours`, `${h} hour`);
        return LA.text(durWords(d), acc);
    }
    const dayAns = d => LA.text(d, [d, d + 's', d.slice(0, 3)]);

    const KIDS = ['Ava', 'Ben', 'Carlos', 'Dev', 'Emma', 'Farah', 'Gus', 'Hana', 'Isaac', 'Jada', 'Kenji', 'Lena', 'Mateo', 'Nia', 'Omar',
        'Priya', 'Rosa', 'Sam', 'Tariq', 'Uma', 'Wren', 'Yusuf', 'Zoe', 'Leo', 'Mia', 'Noah', 'Aisha', 'Diego', 'Grace', 'Jamal', 'Kai', 'Lucy', 'Marco', 'Nora', 'Owen', 'Ruby', 'Theo', 'Ivy'];
    const COUNT = { 2: 'both', 3: 'all three', 4: 'all four', 5: 'all five' };

    // ════════════════════════════════════════════════════════════════════
    // Data TABLES (rows × columns of numbers), each with its own wording
    // cmp(a, b, c, dir, n): a statement "a … more/fewer … than b in c" (n = optional difference)
    // ════════════════════════════════════════════════════════════════════
    const few = (dir, n, more = 'more', less = 'fewer') => (n ? n + ' ' : '') + (dir === 'more' ? more : less);
    const the = s => 'the ' + s;
    const GRIDS = [
        {
            id: 'reading', title: 'Summer Reading Club: Books Read', head: 'Reader', rows: KIDS, cols: ['June', 'July', 'August'], lo: 1, hi: 12,
            units: ['books', 'book'], about: 'how many books some children read each summer month', aboutW: ['the names of the books the children read', 'how many pages each child read'],
            nums: 'numbers of books', numsW: ['numbers of pages', 'minutes of reading'], colKind: 'months', rowKind: 'the readers’ names',
            cell: (r, c) => `How many books did ${r} read in ${c}?`, most: c => `Who read the most books in ${c}?`, least: c => `Who read the fewest books in ${c}?`,
            more: (a, b, c) => `How many more books did ${a} read than ${b} in ${c}?`, total: (r, k) => `How many books did ${r} read in ${k} months?`,
            best: r => `In which month did ${r} read the most books?`,
            cmp: (a, b, c, dir, n) => `In ${c}, ${a} read ${few(dir, n)} books than ${b}`,
            cant: [(r) => `Which book did ${r} like best?`, (r, s, c) => `How many pages did ${r} read in ${c}?`, (r) => `How many books did ${r} read in September?`],
            cantS: [(r, s) => `${r} read longer books than ${s}.`, (r) => `${r} read more books in September than in August.`, (r, s) => `${r} enjoys reading more than ${s} does.`],
        },
        {
            id: 'bake', title: 'Bake Sale: Boxes of Cookies Sold', head: 'Class', rows: ['Room 4', 'Room 7', 'Room 9', 'Room 12', 'Room 15', 'Room 21'], ordered: true,
            cols: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], lo: 5, hi: 30, units: ['boxes', 'box', 'boxes of cookies'],
            about: 'how many boxes of cookies each class sold each day', aboutW: ['how much money each class made', 'which cookies tasted best'],
            nums: 'numbers of boxes sold', numsW: ['prices in dollars', 'numbers of students'], colKind: 'days of the week', rowKind: 'the classes',
            cell: (r, c) => `How many boxes did ${r} sell on ${c}?`, most: c => `Which class sold the most boxes on ${c}?`, least: c => `Which class sold the fewest boxes on ${c}?`,
            more: (a, b, c) => `How many more boxes did ${a} sell than ${b} on ${c}?`, total: (r, k) => `How many boxes did ${r} sell on ${k} days?`,
            best: r => `On which day did ${r} sell the most boxes?`,
            cmp: (a, b, c, dir, n) => `On ${c}, ${a} sold ${few(dir, n)} boxes than ${b}`,
            cant: [(r, s, c) => `How much money did ${r} make on ${c}?`, (r) => `How many boxes did ${r} sell on Friday?`, () => 'Which kind of cookie sold the best?'],
            cantS: [(r, s) => `${r}’s cookies tasted better than ${s}’s.`, (r) => `${r} sold more boxes on Friday than on Thursday.`, (r) => `${r} baked its cookies at school.`],
        },
        {
            id: 'cans', title: 'Food Drive: Cans Collected', head: 'Grade', rows: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'], ordered: true,
            cols: ['Week 1', 'Week 2', 'Week 3'], lo: 10, hi: 60, units: ['cans', 'can'],
            about: 'how many cans each grade collected each week', aboutW: ['how many students are in each grade', 'what kinds of food were in the cans'],
            nums: 'numbers of cans', numsW: ['numbers of students', 'weights of the cans'], colKind: 'weeks', rowKind: 'the grades',
            cell: (r, c) => `How many cans did ${r} collect in ${c}?`, most: c => `Which grade collected the most cans in ${c}?`, least: c => `Which grade collected the fewest cans in ${c}?`,
            more: (a, b, c) => `How many more cans did ${a} collect than ${b} in ${c}?`, total: (r, k) => `How many cans did ${r} collect in ${k} weeks?`,
            best: r => `In which week did ${r} collect the most cans?`,
            cmp: (a, b, c, dir, n) => `In ${c}, ${a} collected ${few(dir, n)} cans than ${b}`,
            cant: [(r) => `How many students are in ${r}?`, (r) => `How many cans did ${r} collect in Week 4?`, () => 'What kind of food was in most of the cans?'],
            cantS: [(r, s) => `${r} has more students than ${s}.`, () => 'Most of the cans held soup.', (r) => `${r} will collect the most cans in Week 4.`],
        },
        {
            id: 'birds', title: 'Birds Seen at Our Feeder', head: 'Bird', rows: ['Cardinals', 'Blue jays', 'Sparrows', 'Robins', 'Chickadees', 'Finches', 'Woodpeckers'],
            cols: ['Monday', 'Tuesday', 'Wednesday'], lo: 1, hi: 15, units: ['birds', 'bird'], low: true,
            about: 'how many of each kind of bird visited a feeder each day', aboutW: ['what each kind of bird eats', 'where each kind of bird builds its nest'],
            nums: 'numbers of birds seen', numsW: ['numbers of eggs laid', 'numbers of seeds eaten'], colKind: 'days of the week', rowKind: 'the kinds of birds',
            cell: (r, c) => `How many ${r.toLowerCase()} were seen at the feeder on ${c}?`, most: c => `Which kind of bird was seen the most on ${c}?`, least: c => `Which kind of bird was seen the least on ${c}?`,
            more: (a, b, c) => `How many more ${a.toLowerCase()} than ${b.toLowerCase()} were seen on ${c}?`, total: (r, k) => `How many ${r.toLowerCase()} were seen on ${k} days?`,
            best: r => `On which day were the most ${r.toLowerCase()} seen?`,
            cmp: (a, b, c, dir, n) => `On ${c}, ${few(dir, n)} ${a.toLowerCase()} than ${b.toLowerCase()} were seen`,
            cant: [(r) => `What did the ${r.toLowerCase()} eat at the feeder?`, (r) => `How many ${r.toLowerCase()} were seen on Thursday?`, () => 'At what time of day did the most birds visit?'],
            cantS: [(r, s) => `The ${r.toLowerCase()} ate more seeds than the ${s.toLowerCase()}.`, (r) => `More ${r.toLowerCase()} will visit on Thursday.`, () => 'The feeder hangs in a maple tree.'],
        },
        {
            id: 'laps', title: 'Swim Team: Laps Swum', head: 'Swimmer', rows: KIDS, cols: ['Monday', 'Wednesday', 'Friday'], lo: 8, hi: 30, units: ['laps', 'lap'],
            about: 'how many laps each swimmer swam on three days', aboutW: ['how fast each swimmer can swim', 'how long the pool is'],
            nums: 'numbers of laps', numsW: ['numbers of minutes', 'lengths of the pool'], colKind: 'days of the week', rowKind: 'the swimmers’ names',
            cell: (r, c) => `How many laps did ${r} swim on ${c}?`, most: c => `Who swam the most laps on ${c}?`, least: c => `Who swam the fewest laps on ${c}?`,
            more: (a, b, c) => `How many more laps did ${a} swim than ${b} on ${c}?`, total: (r, k) => `How many laps did ${r} swim on ${k} days?`,
            best: r => `On which day did ${r} swim the most laps?`,
            cmp: (a, b, c, dir, n) => `On ${c}, ${a} swam ${few(dir, n)} laps than ${b}`,
            cant: [() => 'How long is the pool?', (r) => `How many laps did ${r} swim on Thursday?`, () => 'Who is the fastest swimmer on the team?'],
            cantS: [(r, s) => `${r} is a faster swimmer than ${s}.`, (r) => `${r} swam on Tuesday too.`, (r) => `${r} likes the backstroke best.`],
        },
        {
            id: 'points', title: 'Basketball: Points Scored', head: 'Player', rows: KIDS, cols: ['Game 1', 'Game 2', 'Game 3'], lo: 2, hi: 22, units: ['points', 'point'],
            about: 'how many points each player scored in three games', aboutW: ['which team won each game', 'how tall each player is'],
            nums: 'numbers of points', numsW: ['numbers of games won', 'numbers of players'], colKind: 'games', rowKind: 'the players’ names',
            cell: (r, c) => `How many points did ${r} score in ${c}?`, most: c => `Who scored the most points in ${c}?`, least: c => `Who scored the fewest points in ${c}?`,
            more: (a, b, c) => `How many more points did ${a} score than ${b} in ${c}?`, total: (r, k) => `How many points did ${r} score in ${k} games?`,
            best: r => `In which game did ${r} score the most points?`,
            cmp: (a, b, c, dir, n) => `In ${c}, ${a} scored ${few(dir, n)} points than ${b}`,
            cant: [() => 'Which team won Game 1?', (r) => `How many points did ${r} score in Game 4?`, (r, s, c) => `How many shots did ${r} miss in ${c}?`],
            cantS: [() => 'The team won Game 2.', (r, s) => `${r} is taller than ${s}.`, (r) => `${r} has played basketball for three years.`],
        },
        {
            id: 'lemonade', title: 'Lemonade Stands: Cups Sold', head: 'Seller', rows: KIDS, cols: ['Friday', 'Saturday', 'Sunday'], lo: 6, hi: 40, units: ['cups', 'cup', 'cups of lemonade'],
            about: 'how many cups of lemonade each child sold each day', aboutW: ['how much one cup of lemonade costs', 'how to make lemonade'],
            nums: 'numbers of cups sold', numsW: ['prices in dollars', 'numbers of lemons used'], colKind: 'days of the week', rowKind: 'the sellers’ names',
            cell: (r, c) => `How many cups did ${r} sell on ${c}?`, most: c => `Who sold the most cups on ${c}?`, least: c => `Who sold the fewest cups on ${c}?`,
            more: (a, b, c) => `How many more cups did ${a} sell than ${b} on ${c}?`, total: (r, k) => `How many cups did ${r} sell on ${k} days?`,
            best: r => `On which day did ${r} sell the most cups?`,
            cmp: (a, b, c, dir, n) => `On ${c}, ${a} sold ${few(dir, n)} cups than ${b}`,
            cant: [() => 'How much does one cup of lemonade cost?', (r) => `Whose lemonade tasted the sweetest?`, (r) => `How many cups did ${r} sell on Monday?`],
            cantS: [(r) => `${r} made the best lemonade.`, (r, s, c) => `It was hot on ${c}.`, (r, s) => `${r} made more money than ${s}.`],
        },
        {
            id: 'piano', title: 'Piano Practice Log (minutes)', head: 'Student', rows: KIDS, cols: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], lo: 10, hi: 60, step: 5,
            units: ['minutes', 'min', 'minute'], about: 'how many minutes each student practiced piano each day', aboutW: ['which songs each student played', 'how well each student plays'],
            nums: 'minutes of practice', numsW: ['numbers of songs', 'hours of practice'], colKind: 'days of the week', rowKind: 'the students’ names',
            cell: (r, c) => `How many minutes did ${r} practice on ${c}?`, most: c => `Who practiced the longest on ${c}?`, least: c => `Who practiced the shortest time on ${c}?`,
            more: (a, b, c) => `How many more minutes did ${a} practice than ${b} on ${c}?`, total: (r, k) => `How many minutes did ${r} practice on ${k} days?`,
            best: r => `On which day did ${r} practice the longest?`,
            cmp: (a, b, c, dir, n) => `On ${c}, ${a} practiced ${n ? n + ' minutes ' : ''}${dir === 'more' ? 'longer' : 'less'} than ${b}`,
            cant: [(r) => `Which song did ${r} practice?`, (r) => `How many minutes did ${r} practice on Friday?`, () => 'Who is the best piano player?'],
            cantS: [(r, s) => `${r} plays the piano better than ${s}.`, (r) => `${r} practiced on Friday too.`, (r) => `${r} practiced the same song every day.`],
        },
        {
            id: 'votes', title: 'Votes for the Class Trip', head: 'Place', rows: ['Zoo', 'Aquarium', 'Science Museum', 'Art Museum', 'Farm', 'Planetarium'],
            cols: ['Grade 3', 'Grade 4', 'Grade 5'], lo: 5, hi: 40, units: ['votes', 'vote', 'students'],
            about: 'how many students in each grade voted for each trip', aboutW: ['how much each trip costs', 'how far away each place is'],
            nums: 'numbers of votes', numsW: ['ticket prices', 'distances in miles'], colKind: 'grades', rowKind: 'the places',
            cell: (r, c) => `How many ${c} students voted for the ${r}?`, most: c => `Which place got the most votes from ${c}?`, least: c => `Which place got the fewest votes from ${c}?`,
            more: (a, b, c) => `How many more ${c} votes did the ${a} get than the ${b}?`, total: (r, k) => `How many votes did the ${r} get from ${k} grades?`,
            best: r => `Which grade gave the ${r} the most votes?`,
            cmp: (a, b, c, dir, n) => `The ${a} got ${few(dir, n)} votes from ${c} than the ${b}`,
            cant: [(r) => `How much does a ticket to the ${r} cost?`, (r) => `How many Grade 6 students voted for the ${r}?`, (r) => `Why did students vote for the ${r}?`],
            cantS: [(r, s) => `The ${r} is closer to the school than the ${s}.`, (r) => `Grade 6 voted for the ${r} too.`, (r) => `The ${r} has a gift shop.`],
        },
        {
            id: 'shelter', title: 'Animal Shelter: Pets Adopted', head: 'Animal', rows: ['Dogs', 'Cats', 'Rabbits', 'Guinea pigs', 'Birds', 'Hamsters'],
            cols: ['January', 'February', 'March'], lo: 2, hi: 25, units: ['pets', 'animals'], low: true,
            about: 'how many of each kind of pet were adopted each month', aboutW: ['how many pets are still waiting at the shelter', 'what each pet likes to eat'],
            nums: 'numbers of pets adopted', numsW: ['ages of the pets', 'prices of the pets'], colKind: 'months', rowKind: 'the kinds of animals',
            cell: (r, c) => `How many ${r.toLowerCase()} were adopted in ${c}?`, most: c => `Which kind of animal was adopted the most in ${c}?`, least: c => `Which kind of animal was adopted the least in ${c}?`,
            more: (a, b, c) => `How many more ${a.toLowerCase()} than ${b.toLowerCase()} were adopted in ${c}?`, total: (r, k) => `How many ${r.toLowerCase()} were adopted in ${k} months?`,
            best: r => `In which month were the most ${r.toLowerCase()} adopted?`,
            cmp: (a, b, c, dir, n) => `In ${c}, ${few(dir, n)} ${a.toLowerCase()} than ${b.toLowerCase()} were adopted`,
            cant: [(r) => `How many ${r.toLowerCase()} are still waiting at the shelter?`, (r) => `How many ${r.toLowerCase()} were adopted in April?`, (r) => `Which family adopted the most ${r.toLowerCase()}?`],
            cantS: [(r, s) => `The shelter has more ${r.toLowerCase()} than ${s.toLowerCase()} right now.`, (r) => `More ${r.toLowerCase()} will be adopted in April.`, (r) => `The ${r.toLowerCase()} were all under one year old.`],
        },
        {
            id: 'rain', title: 'Rainfall (centimeters)', head: 'Town', rows: ['Maple Falls', 'Cedar Bay', 'Pine Ridge', 'Oak Hill', 'Willow Creek', 'River Bend'],
            cols: ['April', 'May', 'June'], lo: 2, hi: 15, units: ['centimeters', 'cm', 'centimeter'],
            about: 'how much rain fell in each town each month', aboutW: ['how many rainy days each town had', 'how warm it was in each town'],
            nums: 'centimeters of rain', numsW: ['numbers of rainy days', 'temperatures'], colKind: 'months', rowKind: 'the towns',
            cell: (r, c) => `How many centimeters of rain fell in ${r} in ${c}?`, most: c => `Which town got the most rain in ${c}?`, least: c => `Which town got the least rain in ${c}?`,
            more: (a, b, c) => `How many more centimeters of rain fell in ${a} than in ${b} in ${c}?`, total: (r, k) => `How many centimeters of rain fell in ${r} in ${k} months?`,
            best: r => `In which month did ${r} get the most rain?`,
            cmp: (a, b, c, dir, n) => `In ${c}, ${a} got ${n ? n + ' centimeters ' : ''}${dir === 'more' ? 'more' : 'less'} rain than ${b}`,
            cant: [(r, s, c) => `How many rainy days did ${r} have in ${c}?`, (r) => `How much rain fell in ${r} in July?`, () => 'Which town had the strongest winds?'],
            cantS: [(r, s, c) => `${r} had more rainy days than ${s} in ${c}.`, (r) => `${r} will get more rain in July than in June.`, (r) => `${r} is near the ocean.`],
        },
        {
            id: 'trees', title: 'Trees Planted by School Clubs', head: 'Club', rows: ['Garden Club', 'Science Club', 'Nature Club', 'Art Club', 'Chess Club', 'Kindness Club'],
            cols: ['2022', '2023', '2024'], lo: 3, hi: 30, units: ['trees', 'tree'],
            about: 'how many trees each club planted each year', aboutW: ['what kinds of trees the clubs planted', 'how tall the trees are now'],
            nums: 'numbers of trees planted', numsW: ['heights of the trees', 'numbers of club members'], colKind: 'years', rowKind: 'the clubs',
            cell: (r, c) => `How many trees did the ${r} plant in ${c}?`, most: c => `Which club planted the most trees in ${c}?`, least: c => `Which club planted the fewest trees in ${c}?`,
            more: (a, b, c) => `How many more trees did the ${a} plant than the ${b} in ${c}?`, total: (r, k) => `How many trees did the ${r} plant in ${k} years?`,
            best: r => `In which year did the ${r} plant the most trees?`,
            cmp: (a, b, c, dir, n) => `In ${c}, the ${a} planted ${few(dir, n)} trees than the ${b}`,
            cant: [(r) => `What kind of trees did the ${r} plant?`, (r) => `How many trees did the ${r} plant in 2021?`, () => 'How tall are the trees now?'],
            cantS: [(r) => `The ${r} planted only oak trees.`, () => 'All of the trees are still growing.', (r, s) => `The ${r} has more members than the ${s}.`],
        },
    ];
    GRIDS.forEach(T => { T.title_ = T.title; });

    function gridData(rng, T, nr, nc) {
        let rows = rng.sample(T.rows, nr);
        if (T.ordered) rows = T.rows.filter(r => rows.includes(r));
        const start = rng.int(0, T.cols.length - nc);
        const cols = T.cols.slice(start, start + nc);
        const pool = range(T.lo, T.hi, T.step || 1);
        const v = rows.map(() => []);
        cols.forEach((c, j) => { const pick = rng.sample(pool, nr); rows.forEach((r, i) => { v[i][j] = pick[i]; }); });
        return { T, rows, cols, v };
    }
    const gridHTML = (d, blanks = []) => frame(d.T.title, table([d.T.head, ...d.cols], d.rows.map((r, i) => [r, ...d.cols.map((c, j) => blanks.some(b => b[0] === i && b[1] === j) ? '<b style="font-size:1.1em">?</b>' : d.v[i][j])])));
    const colVals = (d, j) => d.v.map(r => r[j]);
    const listCol = (d, j) => d.rows.map((r, i) => `${r} ${d.v[i][j]}`).join(', ');
    const twoRows = (rng, d, j) => { const [a, b] = rng.sample([0, 1, 2, 3].slice(0, d.rows.length), 2); return d.v[a][j] > d.v[b][j] ? [a, b] : [b, a]; };

    // Question makers for a number table.
    const GQ = {
        cell(rng, d) {
            const i = rng.int(0, d.rows.length - 1), j = rng.int(0, d.cols.length - 1), r = d.rows[i], c = d.cols[j];
            return { q: d.T.cell(r, c), ans: num(d.v[i][j], d.T.units), hint: `Put one finger on the “${r}” row and one on the “${c}” column. Slide them until they meet.`, sol: `The “${r}” row meets the “${c}” column at <b>${d.v[i][j]}</b>.` };
        },
        mostLeast(rng, d) {
            const j = rng.int(0, d.cols.length - 1), c = d.cols[j], vals = colVals(d, j), most = rng.bool();
            const i = most ? argmax(vals) : argmin(vals);
            return {
                q: most ? d.T.most(c) : d.T.least(c), ans: LA.mc(rng, d.rows[i], d.rows.filter((_, k) => k !== i)),
                hint: `Look only at the ${c} column. Find the ${most ? 'greatest' : 'smallest'} number, then read its row heading.`,
                sol: `${c}: ${listCol(d, j)}. The ${most ? 'greatest' : 'smallest'} number is ${vals[i]}, so the answer is <b>${d.rows[i]}</b>.`,
            };
        },
        more(rng, d) {
            const j = rng.int(0, d.cols.length - 1), c = d.cols[j], [a, b] = twoRows(rng, d, j), x = d.v[a][j], y = d.v[b][j];
            return { q: d.T.more(d.rows[a], d.rows[b], c), ans: num(x - y, d.T.units), hint: `Find both numbers in the ${c} column. “How many more” means subtract the smaller from the larger.`, sol: `${x} − ${y} = <b>${x - y}</b>.` };
        },
        total(rng, d) {
            const i = rng.int(0, d.rows.length - 1), vals = d.v[i];
            return { q: d.T.total(d.rows[i], COUNT[d.cols.length]), ans: num(sum(vals), d.T.units), hint: `Read across the whole “${d.rows[i]}” row and add every number in it.`, sol: `${vals.join(' + ')} = <b>${sum(vals)}</b>.` };
        },
        best(rng, d) {
            const ok = d.rows.map((r, i) => i).filter(i => uniqueMax(d.v[i]));
            if (!ok.length) return GQ.total(rng, d);
            const i = rng.pick(ok), k = argmax(d.v[i]);
            return { q: d.T.best(d.rows[i]), ans: LA.mc(rng, d.cols[k], d.cols.filter((_, x) => x !== k), { inline: true }), hint: `Read across the “${d.rows[i]}” row only. Which number is greatest? Then look up to its column heading.`, sol: `${d.rows[i]}: ${d.cols.map((c, x) => `${c} ${d.v[i][x]}`).join(', ')}. The greatest is ${d.v[i][k]}, in <b>${d.cols[k]}</b>.` };
        },
        tf(rng, d, kind = rng.int(0, 2)) {
            if (kind === 2) {
                const [r, s] = rng.sample(d.rows, 2), c = rng.pick(d.cols);
                return { q: `${rng.pick(d.T.cantS)(r, s, c)}`, ans: tfc(2), hint: 'Does the table have any numbers about this? If not, you cannot tell.', sol: `The table only shows ${d.T.nums}. It gives no information about this, so you <b>can’t tell</b>.` };
            }
            const j = rng.int(0, d.cols.length - 1), [a, b] = twoRows(rng, d, j), up = rng.bool();
            // kind 0: true statement; kind 1: false statement
            const [p, q] = kind === 0 ? (up ? [a, b] : [b, a]) : (up ? [b, a] : [a, b]);
            const dir = kind === 0 ? (up ? 'more' : 'less') : (up ? 'more' : 'less');
            return {
                q: `${LA.cap(d.T.cmp(d.rows[p], d.rows[q], d.cols[j], dir))}.`, ans: tfc(kind),
                hint: `Find the two numbers in the ${d.cols[j]} column and compare them.`,
                sol: `${d.cols[j]}: ${d.rows[a]} ${d.v[a][j]}, ${d.rows[b]} ${d.v[b][j]}. So the sentence is <b>${kind === 0 ? 'true' : 'false'}</b>.`,
            };
        },
        cant(rng, d) {
            const [r, s, t] = rng.sample(d.rows, 3), c = rng.pick(d.cols);
            const right = rng.pick(d.T.cant)(r, s, c);
            const wrong = [d.T.cell(s, rng.pick(d.cols)), (rng.bool() ? d.T.most : d.T.least)(rng.pick(d.cols)), d.T.total(t, COUNT[d.cols.length])];
            return { q: 'Which question can NOT be answered with this table?', ans: LA.mc(rng, right, wrong), hint: 'For each question, ask: is there a row and a column that hold this answer?', sol: `The table shows only ${d.T.nums} for ${d.T.rowKind} in these ${d.T.colKind}. Nothing in it answers “${right}”` };
        },
    };

    // A sports standings table: its own questions (points are computed with the note).
    const TEAMS = ['Comets', 'Rockets', 'Tigers', 'Sharks', 'Falcons', 'Bears', 'Hawks', 'Lions'];
    function standingsSet(rng) {
        let t;
        for (;;) {
            t = rng.sample(TEAMS, 4).map(n => { const w = rng.int(1, 7), l = rng.int(0, 6), ti = rng.int(0, 3); return { n, w, l, ti, p: 3 * w + ti }; });
            if (uniqueMax(t.map(x => x.w)) && uniqueMax(t.map(x => x.l)) && uniqueMax(t.map(x => x.p))) break;
        }
        const hide = rng.int(0, 3), H = t[hide], a = rng.pick(t.filter((x, i) => i !== hide));
        const g = frame('Soccer League Standings', table(['Team', 'Wins', 'Losses', 'Ties', 'Points*'], t.map((x, i) => [x.n, x.w, x.l, x.ti, i === hide ? '<b>?</b>' : x.p])),
            '* A team gets 3 points for a win, 1 point for a tie, and 0 points for a loss.');
        const topL = t[argmax(t.map(x => x.l))], topP = t[argmax(t.map(x => x.p))];
        return {
            title: '', passage: block(g), topic: 'standings',
            items: [
                { q: `How many games have the ${a.n} won?`, ans: num(a.w, ['games', 'wins']), hint: 'Find the team’s row and the Wins column.', sol: `The ${a.n} row shows <b>${a.w}</b> in the Wins column.` },
                { q: 'Which team has lost the most games?', ans: LA.mc(rng, topL.n, t.filter(x => x !== topL).map(x => x.n), { inline: true }), hint: 'Look down the Losses column only.', sol: `Losses: ${t.map(x => `${x.n} ${x.l}`).join(', ')}. The <b>${topL.n}</b> have the most.` },
                { q: `How many games have the ${a.n} played in all?`, ans: num(a.w + a.l + a.ti, ['games']), hint: 'Every game ends in a win, a loss, or a tie. Add all three.', sol: `${a.w} + ${a.l} + ${a.ti} = <b>${a.w + a.l + a.ti}</b> games.` },
                { q: `The Points box for the ${H.n} is missing. How many points do they have?`, ans: num(H.p, ['points']), hint: 'Read the note under the table (the *). It tells you how points are counted.', sol: `${H.w} wins × 3 = ${3 * H.w}, plus ${H.ti} tie${H.ti === 1 ? '' : 's'} × 1 = ${H.ti}. Total: <b>${H.p}</b> points.` },
                { q: 'Which team has the most points? (Remember the missing box.)', ans: LA.mc(rng, topP.n, t.filter(x => x !== topP).map(x => x.n), { inline: true }), hint: 'Work out the missing points first, then compare all four.', sol: `Points: ${t.map(x => `${x.n} ${x.p}`).join(', ')}. The <b>${topP.n}</b> lead.` },
                { q: 'What does the * next to “Points” tell you?', ans: LA.mc(rng, 'Look at the note under the table to see how points are counted.', ['That team is in first place.', 'The points are wrong.', 'Some games were canceled.']), hint: 'Find the same star somewhere else on the graphic.', sol: 'A star (asterisk) sends you to a note. This note explains how points are counted.' },
            ],
        };
    }

    // ════════════════════════════════════════════════════════════════════
    // GRAPHS: bar, line, pictograph and circle — topics with their wording
    // ════════════════════════════════════════════════════════════════════
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const BARS = [
        {
            id: 'fruit', title: 'Our Class’s Favorite Fruits', cats: ['Apples', 'Bananas', 'Grapes', 'Oranges', 'Pears', 'Mangoes', 'Peaches'], n: 5, step: 2, lo: 2, hi: 16, half: true,
            yLabel: 'Number of votes', xLabel: 'Fruit', units: ['votes', 'vote', 'students'], about: 'which fruit the students in one class like best', aboutW: ['how many pieces of fruit the class ate', 'how much each fruit costs'],
            yKind: 'the number of votes', xKind: 'kinds of fruit',
            val: c => `How many votes did ${c.toLowerCase()} get?`, most: 'Which fruit got the most votes?', least: 'Which fruit got the fewest votes?',
            more: (a, b) => `How many more votes did ${a.toLowerCase()} get than ${b.toLowerCase()}?`, both: (a, b) => `How many votes did ${a.toLowerCase()} and ${b.toLowerCase()} get together?`,
            cmp: (a, b, dir) => `${a} got ${dir === 'more' ? 'more' : 'fewer'} votes than ${b.toLowerCase()}`,
            cantS: [(a) => `${a} are the healthiest fruit.`, (a, b) => `The class ate more ${a.toLowerCase()} than ${b.toLowerCase()} last week.`, () => 'Every student in the school voted.'],
        },
        {
            id: 'rain', title: 'Rainfall in Cedar Bay', cats: MONTHS, window: 5, step: 2, lo: 2, hi: 16, half: true,
            yLabel: 'Rain (centimeters)', xLabel: 'Month', units: ['centimeters', 'cm'], about: 'how much rain fell in one town each month', aboutW: ['how many rainy days the town had', 'how warm it was each month'],
            yKind: 'centimeters of rain', xKind: 'months',
            val: c => `How many centimeters of rain fell in ${c}?`, most: 'Which month was the rainiest?', least: 'Which month had the least rain?',
            more: (a, b) => `How many more centimeters of rain fell in ${a} than in ${b}?`, both: (a, b) => `How much rain fell in ${a} and ${b} together (in centimeters)?`,
            cmp: (a, b, dir) => `More rain fell in ${dir === 'more' ? a : b} than in ${dir === 'more' ? b : a}`,
            cantS: [(a) => `There were thunderstorms in ${a}.`, (a, b) => `${a} was warmer than ${b}.`, () => 'It snowed in Cedar Bay this year.'],
        },
        {
            id: 'coasters', title: 'Heights of Roller Coasters at Fun Park', cats: ['Comet', 'Twister', 'Thunder', 'Cyclone', 'Zoomer', 'Dragon'], n: 5, step: 20, lo: 40, hi: 200, half: true,
            yLabel: 'Height (feet)', xLabel: 'Roller coaster', units: ['feet', 'ft', 'foot'], about: 'how tall each roller coaster at one park is', aboutW: ['how fast each roller coaster goes', 'how many people ride each coaster'],
            yKind: 'height in feet', xKind: 'roller coasters',
            val: c => `How tall is the ${c}?`, most: 'Which roller coaster is the tallest?', least: 'Which roller coaster is the shortest?',
            more: (a, b) => `How many feet taller is the ${a} than the ${b}?`, both: (a, b) => `If you stacked the ${a} on top of the ${b}, how many feet tall would they be?`,
            cmp: (a, b, dir) => `The ${a} is ${dir === 'more' ? 'taller' : 'shorter'} than the ${b}`,
            cantS: [(a, b) => `The ${a} is faster than the ${b}.`, (a) => `The ${a} has the longest line.`, (a) => `The ${a} goes upside down.`],
        },
        {
            id: 'homework', title: 'Homework Time on a School Night', cats: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'], window: 5, step: 10, lo: 10, hi: 70, half: true,
            yLabel: 'Minutes', xLabel: 'Grade', units: ['minutes', 'min'], about: 'how many minutes of homework each grade gets on a school night', aboutW: ['how many students are in each grade', 'how many subjects each grade studies'],
            yKind: 'minutes of homework', xKind: 'grades',
            val: c => `How many minutes of homework does ${c} get?`, most: 'Which grade gets the most homework time?', least: 'Which grade gets the least homework time?',
            more: (a, b) => `How many more minutes of homework does ${a} get than ${b}?`, both: (a, b) => `How many minutes is that for ${a} and ${b} together?`,
            cmp: (a, b, dir) => `${a} gets ${dir === 'more' ? 'more' : 'less'} homework time than ${b}`,
            cantS: [(a) => `Most ${a} homework is math.`, (a, b) => `${a} students like homework more than ${b} students.`, () => 'Homework is given on weekends too.'],
        },
        {
            id: 'pets', title: 'Pets Owned by Room 9 Students', cats: ['Dogs', 'Cats', 'Fish', 'Birds', 'Rabbits', 'Hamsters'], n: 5, step: 2, lo: 1, hi: 14, half: true,
            yLabel: 'Number of pets', xLabel: 'Kind of pet', units: ['pets', 'pet'], about: 'how many of each kind of pet the students in one class own', aboutW: ['which pet the class wants to get', 'how much pet food costs'],
            yKind: 'the number of pets', xKind: 'kinds of pets',
            val: c => `How many ${c.toLowerCase()} do Room 9 students own?`, most: 'Which kind of pet do Room 9 students own the most of?', least: 'Which kind of pet do Room 9 students own the fewest of?',
            more: (a, b) => `How many more ${a.toLowerCase()} than ${b.toLowerCase()} do the students own?`, both: (a, b) => `How many ${a.toLowerCase()} and ${b.toLowerCase()} do the students own altogether?`,
            cmp: (a, b, dir) => `Room 9 students own ${dir === 'more' ? 'more' : 'fewer'} ${a.toLowerCase()} than ${b.toLowerCase()}`,
            cantS: [(a) => `${a} are the easiest pets to care for.`, (a) => `Every student in Room 9 has ${a === 'Fish' ? 'a fish' : 'a pet'}.`, (a, b) => `Room 9 students like ${a.toLowerCase()} better than ${b.toLowerCase()}.`],
        },
        {
            id: 'library', title: 'Books Checked Out This Week', cats: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], window: 5, step: 10, lo: 10, hi: 80, half: true,
            yLabel: 'Number of books', xLabel: 'Day', units: ['books', 'book'], about: 'how many library books were checked out each day', aboutW: ['how many students visited the library', 'which books were most popular'],
            yKind: 'the number of books', xKind: 'days of the week',
            val: c => `How many books were checked out on ${c}?`, most: 'On which day were the most books checked out?', least: 'On which day were the fewest books checked out?',
            more: (a, b) => `How many more books were checked out on ${a} than on ${b}?`, both: (a, b) => `How many books were checked out on ${a} and ${b} together?`,
            cmp: (a, b, dir) => `${dir === 'more' ? 'More' : 'Fewer'} books were checked out on ${a} than on ${b}`,
            cantS: [(a) => `Most of the books checked out on ${a} were mysteries.`, () => 'The library is open on Saturday.', (a) => `More students visited the library on ${a} than on any other day.`],
        },
        {
            id: 'tickets', title: 'Tickets Sold for the School Play', cats: ['Thursday', 'Friday', 'Saturday', 'Sunday'], window: 4, step: 20, lo: 40, hi: 180, half: true,
            yLabel: 'Tickets sold', xLabel: 'Night of the play', units: ['tickets', 'ticket'], about: 'how many play tickets were sold for each night', aboutW: ['how much a ticket costs', 'how many actors are in the play'],
            yKind: 'the number of tickets', xKind: 'nights of the play',
            val: c => `How many tickets were sold for ${c}?`, most: 'Which night sold the most tickets?', least: 'Which night sold the fewest tickets?',
            more: (a, b) => `How many more tickets were sold for ${a} than for ${b}?`, both: (a, b) => `How many tickets were sold for ${a} and ${b} together?`,
            cmp: (a, b, dir) => `${dir === 'more' ? 'More' : 'Fewer'} tickets were sold for ${a} than for ${b}`,
            cantS: [(a) => `The actors did their best show on ${a}.`, () => 'Every ticket costs $5.', (a) => `It rained on ${a}.`],
        },
        {
            id: 'sunflowers', title: 'How Tall Our Sunflowers Grew', cats: KIDS, n: 4, step: 20, lo: 60, hi: 200, half: true,
            yLabel: 'Height (centimeters)', xLabel: 'Grower', units: ['centimeters', 'cm'], about: 'how tall each child’s sunflower grew', aboutW: ['how many seeds each sunflower made', 'how much water each sunflower got'],
            yKind: 'height in centimeters', xKind: 'the growers’ names',
            val: c => `How tall did ${c}’s sunflower grow?`, most: 'Whose sunflower grew the tallest?', least: 'Whose sunflower was the shortest?',
            more: (a, b) => `How many centimeters taller is ${a}’s sunflower than ${b}’s?`, both: (a, b) => `What is the height of ${a}’s and ${b}’s sunflowers added together?`,
            cmp: (a, b, dir) => `${a}’s sunflower is ${dir === 'more' ? 'taller' : 'shorter'} than ${b}’s`,
            cantS: [(a, b) => `${a} watered more often than ${b}.`, (a) => `${a}’s sunflower has the biggest flower.`, () => 'All the sunflowers were planted on the same day.'],
        },
    ];
    function barData(rng, T, n) {
        let cats;
        if (T.window) { const k = n || T.window, s = rng.int(0, T.cats.length - k); cats = T.cats.slice(s, s + k); }
        else cats = rng.sample(T.cats, n || T.n);
        const pool = range(T.lo, T.hi, T.half ? T.step / 2 : T.step);
        const vals = rng.sample(pool, cats.length);
        const top = Math.max(T.step * 4, Math.ceil(Math.max(...vals) / T.step) * T.step);
        return { T, cats, vals, step: T.step, top };
    }
    const barHTML = d => frame(d.T.title, barSVG({ cats: d.cats, vals: d.vals, step: d.step, top: d.top, yLabel: d.T.yLabel, xLabel: d.T.xLabel }));
    const BQ = {
        val(rng, d, preferHalf = true) {
            const halves = d.vals.map((v, i) => i).filter(i => d.vals[i] % d.step);
            const i = preferHalf && halves.length && rng.bool(0.6) ? rng.pick(halves) : rng.int(0, d.cats.length - 1), v = d.vals[i], c = d.cats[i];
            const between = v % d.step;
            return {
                q: d.T.val(c), ans: num(v, d.T.units),
                hint: `First find what each grid line is worth (the scale counts by ${d.step}s). Then follow the top of the ${c} bar across to the scale.`,
                sol: between ? `The scale counts by ${d.step}s. The ${c} bar stops halfway between ${v - d.step / 2} and ${v + d.step / 2}, so it shows <b>${v}</b>.` : `The top of the ${c} bar lines up with <b>${v}</b> on the scale.`,
            };
        },
        mostLeast(rng, d) {
            const most = rng.bool(), i = most ? argmax(d.vals) : argmin(d.vals);
            return { q: most ? d.T.most : d.T.least, ans: LA.mc(rng, d.cats[i], d.cats.filter((_, k) => k !== i).slice(0, 3), { inline: true }), hint: `Look for the ${most ? 'tallest' : 'shortest'} bar.`, sol: `The ${most ? 'tallest' : 'shortest'} bar is <b>${d.cats[i]}</b> (${d.vals[i]}).` };
        },
        more(rng, d) {
            const [a, b] = rng.sample(d.cats.map((c, i) => i), 2), [x, y] = d.vals[a] > d.vals[b] ? [a, b] : [b, a];
            return { q: d.T.more(d.cats[x], d.cats[y]), ans: num(d.vals[x] - d.vals[y], d.T.units), hint: 'Read both bars first. Then subtract the smaller number from the larger one.', sol: `${d.cats[x]} ${d.vals[x]}, ${d.cats[y]} ${d.vals[y]}: ${d.vals[x]} − ${d.vals[y]} = <b>${d.vals[x] - d.vals[y]}</b>.` };
        },
        both(rng, d) {
            const [a, b] = rng.sample(d.cats.map((c, i) => i), 2);
            return { q: d.T.both(d.cats[a], d.cats[b]), ans: num(d.vals[a] + d.vals[b], d.T.units), hint: 'Read each bar, then add.', sol: `${d.vals[a]} + ${d.vals[b]} = <b>${d.vals[a] + d.vals[b]}</b>.` };
        },
        scale(rng, d) {
            return { q: 'How much is each grid line on the scale worth? (How does the scale count?)', ans: LA.mc(rng, `by ${d.step}s`, [`by ${d.step === 1 ? 2 : 1}s`, `by ${d.step * 2}s`, `by ${d.step === 10 ? 5 : d.step === 20 ? 10 : d.step + 3}s`].filter(x => x !== `by ${d.step}s`), { inline: true }), hint: 'Read the numbers up the side of the graph: 0, then the next number, then the next…', sol: `The numbers go 0, ${d.step}, ${2 * d.step}, ${3 * d.step}… so the scale counts <b>by ${d.step}s</b>.` };
        },
        tf(rng, d, kind = rng.int(0, 2)) {
            if (kind === 2) { const [a, b] = rng.sample(d.cats, 2); return { q: rng.pick(d.T.cantS)(a, b), ans: tfc(2), hint: 'Does the graph show anything about this?', sol: `The graph shows only ${d.T.yKind}. It does not tell us this, so you <b>can’t tell</b>.` }; }
            const [a, b] = rng.sample(d.cats.map((c, i) => i), 2), [x, y] = d.vals[a] > d.vals[b] ? [a, b] : [b, a];
            const up = rng.bool();
            const st = kind === 0 ? (up ? d.T.cmp(d.cats[x], d.cats[y], 'more') : d.T.cmp(d.cats[y], d.cats[x], 'less')) : (up ? d.T.cmp(d.cats[y], d.cats[x], 'more') : d.T.cmp(d.cats[x], d.cats[y], 'less'));
            return { q: `${st}.`, ans: tfc(kind), hint: 'Compare the two bars the sentence names.', sol: `${d.cats[x]} ${d.vals[x]}, ${d.cats[y]} ${d.vals[y]}. The sentence is <b>${kind === 0 ? 'true' : 'false'}</b>.` };
        },
    };

    const LINES = [
        {
            id: 'temp', title: 'Temperature on Saturday', cats: ['6 a.m.', '9 a.m.', 'Noon', '3 p.m.', '6 p.m.', '9 p.m.'], step: 5, yLabel: 'Degrees (°F)', xLabel: 'Time of day',
            units: ['degrees', '°F', 'degrees F', 'degrees Fahrenheit', '°'], about: 'how the temperature changed during one day', aboutW: ['how much rain fell during one day', 'the temperatures of six different towns'],
            yKind: 'the temperature', xKind: 'the time of day', thing: 'the temperature', up: 'warmer', down: 'cooler',
            make(rng) { const v = [rng.int(8, 12) * 5]; const pk = rng.int(2, 3); for (let i = 1; i < 6; i++) v.push(v[i - 1] + (i <= pk ? rng.pick([5, 10, 15]) : -rng.pick([0, 5, 10]))); return v; },
            val: c => `What was the temperature at ${c === 'Noon' ? 'noon' : c}?`, high: 'At what time was it warmest?', low: 'At what time was it coolest?',
            diff: (a, b) => `How many degrees warmer was it at ${b === 'Noon' ? 'noon' : b} than at ${a === 'Noon' ? 'noon' : a}?`,
            cantS: ['It rained in the afternoon.', 'Sunday was warmer than Saturday.', 'The wind was strong at noon.'],
        },
        {
            id: 'bean', title: 'Height of Our Bean Plant', cats: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'], step: 2, yLabel: 'Height (cm)', xLabel: 'Week',
            units: ['centimeters', 'cm'], about: 'how tall a bean plant grew each week', aboutW: ['how many beans the plant made', 'how much water the plant got'],
            yKind: 'the plant’s height', xKind: 'the weeks', thing: 'the plant’s height', up: 'taller', down: 'shorter',
            make(rng) { const v = [rng.pick([0, 2])]; for (let i = 1; i < 6; i++) v.push(v[i - 1] + rng.pick([0, 2, 2, 4, 4, 6])); return v; },
            val: c => `How tall was the bean plant in ${c}?`, high: 'In which week was the plant tallest?', low: null,
            diff: (a, b) => `How many centimeters did the plant grow from ${a} to ${b}?`,
            cantS: ['The plant got the most water in Week 3.', 'The plant will be taller in Week 7.', 'The plant grew beans in Week 6.'],
        },
        {
            id: 'savings', title: 'Kenji’s Savings', cats: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'], step: 5, yLabel: 'Dollars saved', xLabel: 'Week',
            units: ['dollars', '$'], money: true, about: 'how much money Kenji had saved each week', aboutW: ['what Kenji bought each week', 'how much allowance Kenji gets'],
            yKind: 'dollars saved', xKind: 'the weeks', thing: 'Kenji’s savings', up: 'more', down: 'less',
            make(rng) { const v = [rng.int(1, 3) * 5]; for (let i = 1; i < 6; i++) v.push(Math.max(0, v[i - 1] + rng.pick([0, 5, 5, 10, 10, -5]))); return v; },
            val: c => `How much money had Kenji saved in ${c}?`, high: 'In which week did Kenji have the most money saved?', low: null,
            diff: (a, b) => `How many more dollars did Kenji have in ${b} than in ${a}?`,
            cantS: ['Kenji is saving up for a bike.', 'Kenji earned money by walking dogs.', 'Kenji will have $50 by Week 8.'],
        },
        {
            id: 'puppy', title: 'Biscuit the Puppy’s Weight', cats: ['2 months', '3 months', '4 months', '5 months', '6 months', '7 months'], step: 2, yLabel: 'Weight (pounds)', xLabel: 'Age',
            units: ['pounds', 'lb', 'lbs'], about: 'how Biscuit’s weight changed as he grew', aboutW: ['how much food Biscuit ate each month', 'the weights of six different puppies'],
            yKind: 'Biscuit’s weight', xKind: 'Biscuit’s age', thing: 'Biscuit’s weight', up: 'heavier', down: 'lighter',
            make(rng) { const v = [rng.int(2, 4) * 2]; for (let i = 1; i < 6; i++) v.push(v[i - 1] + rng.pick([2, 2, 4, 4, 6])); return v; },
            val: c => `How much did Biscuit weigh at ${c} old?`, high: null, low: null,
            diff: (a, b) => `How many pounds did Biscuit gain from ${a} to ${b} old?`,
            cantS: ['Biscuit is a beagle.', 'Biscuit ate more food at 6 months than at 3 months.', 'Biscuit will weigh 30 pounds when he is grown.'],
        },
        {
            id: 'pop', title: 'Population of Pinewood', cats: ['1940', '1960', '1980', '2000', '2020'], step: 2, yLabel: 'People (in thousands)', xLabel: 'Year',
            units: [], thousands: true, about: 'how many people lived in one town in different years', aboutW: ['how many houses were built each year', 'the populations of five different towns'],
            yKind: 'the number of people, in thousands', xKind: 'the years', thing: 'the population', up: 'more', down: 'fewer',
            make(rng) { const v = [rng.int(1, 3) * 2]; for (let i = 1; i < 5; i++) v.push(v[i - 1] + rng.pick([0, 2, 2, 4, 6])); return v; },
            val: c => `About how many people lived in Pinewood in ${c}?`, high: null, low: null,
            diff: (a, b) => `About how many more people lived in Pinewood in ${b} than in ${a}?`,
            cantS: ['A highway was built near Pinewood in 1950.', 'Most people in Pinewood work on farms.', 'Pinewood will have more people in 2040.'],
        },
        {
            id: 'ice', title: 'Ice on Mirror Pond', cats: ['November', 'December', 'January', 'February', 'March', 'April'], step: 2, yLabel: 'Ice thickness (inches)', xLabel: 'Month (first day)',
            units: ['inches', 'in', 'inch'], about: 'how thick the ice on a pond was each month', aboutW: ['how cold it was each day', 'how deep the pond is'],
            yKind: 'how thick the ice was', xKind: 'the months', thing: 'the ice', up: 'thicker', down: 'thinner',
            make(rng) { const v = [0]; const pk = rng.int(2, 3); for (let i = 1; i < 6; i++) v.push(i <= pk ? v[i - 1] + rng.pick([2, 4, 6]) : Math.max(0, v[i - 1] - rng.pick([2, 4, 6, 8]))); v[5] = Math.min(v[5], 2); return v; },
            val: c => `How thick was the ice on the first day of ${c}?`, high: 'In which month was the ice thickest?', low: null,
            diff: (a, b) => `How many inches thicker was the ice in ${b} than in ${a}?`,
            cantS: ['People skated on the pond in January.', 'The pond has fish in it.', 'It snowed in December.'],
        },
        {
            id: 'pool', title: 'Visitors to the Town Pool', cats: ['May', 'June', 'July', 'August', 'September'], step: 100, yLabel: 'Number of visitors', xLabel: 'Month',
            units: ['visitors', 'people'], about: 'how many people visited the town pool each month', aboutW: ['how warm the pool water was', 'how much a pool pass costs'],
            yKind: 'the number of visitors', xKind: 'the months', thing: 'the number of visitors', up: 'more', down: 'fewer',
            make(rng) { const v = [rng.int(1, 3) * 100]; const pk = rng.int(2, 3); for (let i = 1; i < 5; i++) v.push(i <= pk ? v[i - 1] + rng.pick([100, 200, 300]) : Math.max(100, v[i - 1] - rng.pick([200, 300, 400]))); return v; },
            val: c => `How many people visited the pool in ${c}?`, high: 'In which month did the most people visit?', low: null,
            diff: (a, b) => `How many more people visited in ${b} than in ${a}?`,
            cantS: ['July was the hottest month.', 'The pool was closed for one week in June.', 'Children visited more than adults.'],
        },
    ];
    function lineData(rng, T) {
        for (;;) {
            const vals = T.make(rng);
            const rises = vals.slice(1).map((v, i) => v - vals[i]);
            if (uniqueMax(vals) && uniqueMax(rises) && Math.max(...rises) > 0) {
                const top = Math.max(T.step * 4, Math.ceil(Math.max(...vals) / T.step) * T.step + (Math.max(...vals) % T.step === 0 ? T.step : 0));
                return { T, cats: T.cats, vals, rises, step: T.step, top };
            }
        }
    }
    const lineHTML = d => frame(d.T.title, lineSVG({ cats: d.cats, vals: d.vals, step: d.step, top: d.top, yLabel: d.T.yLabel, xLabel: d.T.xLabel }));
    const lineAns = (T, v) => T.thousands ? LA.text(`${v},000`, [`${v},000`, `${v}000`, `${v} thousand`, `${v},000 people`, `${v}000 people`, `${v} thousand people`])
        : T.money ? money(v) : num(v, T.units);
    const LQ = {
        val(rng, d) {
            const i = rng.int(0, d.cats.length - 1), v = d.vals[i];
            return { q: d.T.val(d.cats[i]), ans: lineAns(d.T, v), hint: `Find ${d.cats[i]} along the bottom. Go straight up to the dot, then across to the scale.${d.T.thousands ? ' Check the label on the side: the numbers are in thousands!' : ''}`, sol: `The dot above ${d.cats[i]} is at ${v} on the scale${d.T.thousands ? `, and the side says “in thousands,” so it means <b>${v},000</b> people` : ` — <b>${d.T.money ? '$' + v : v}</b>`}.` };
        },
        high(rng, d) {
            const i = argmax(d.vals);
            return { q: d.T.high || `When was ${d.T.thing} the greatest?`, ans: LA.mc(rng, d.cats[i], rng.sample(d.cats.filter((_, k) => k !== i), 3), { inline: true }), hint: 'Find the highest dot on the line.', sol: `The highest dot is above <b>${d.cats[i]}</b> (${d.vals[i]}).` };
        },
        rise(rng, d) {
            const k = argmax(d.rises), pair = i => `${d.cats[i]} to ${d.cats[i + 1]}`;
            const wrong = rng.sample(d.rises.map((r, i) => i).filter(i => i !== k), 3).map(pair);
            const hiAt = argmax(d.vals);
            return { q: `Between which two points did ${d.T.thing} go up the most?`, ans: LA.mc(rng, pair(k), wrong), hint: 'Look for the steepest part of the line going UP — not just the highest point.', sol: `From ${pair(k)} the line climbs ${d.rises[k]}${hiAt !== k + 1 ? ` — more than any other step, even though the highest point is at ${d.cats[hiAt]}` : ', more than any other step'}. Answer: <b>${pair(k)}</b>.` };
        },
        dir(rng, d) {
            const flats = d.rises.map((r, i) => i).filter(i => d.rises[i] === 0), downs = d.rises.map((r, i) => i).filter(i => d.rises[i] < 0);
            const i = flats.length && rng.bool(0.4) ? rng.pick(flats) : downs.length && rng.bool(0.5) ? rng.pick(downs) : rng.int(0, d.rises.length - 1);
            const r = d.rises[i], opts = ['went up', 'went down', 'stayed the same'], a = r > 0 ? 0 : r < 0 ? 1 : 2;
            return { q: `From ${d.cats[i]} to ${d.cats[i + 1]}, ${d.T.thing} —`, ans: LA.mc(null, opts[a], opts, { keepOrder: true, inline: true }), hint: 'Is that piece of the line going uphill, downhill, or flat?', sol: `The line goes from ${d.vals[i]} to ${d.vals[i + 1]}, so it <b>${opts[a]}</b>.` };
        },
        diff(rng, d) {
            const ups = [];
            for (let a = 0; a < d.vals.length; a++) for (let b = a + 1; b < d.vals.length; b++) if (d.vals[b] > d.vals[a]) ups.push([a, b]);
            const [a, b] = rng.pick(ups), x = d.vals[b] - d.vals[a];
            return { q: d.T.diff(d.cats[a], d.cats[b]), ans: lineAns(d.T, x), hint: 'Read both dots, then subtract.', sol: `${d.vals[b]} − ${d.vals[a]} = ${x}${d.T.thousands ? ` thousand, so <b>${x},000</b> more people` : `. Answer: <b>${d.T.money ? '$' + x : x}</b>`}.` };
        },
        tf(rng, d, kind = rng.int(0, 2)) {
            if (kind === 2) return { q: rng.pick(d.T.cantS), ans: tfc(2), hint: 'Does the graph give any information about this?', sol: `The graph shows only ${d.T.yKind}. It cannot tell us this, so you <b>can’t tell</b>.` };
            const i = rng.int(0, d.rises.filter(Boolean).length ? d.rises.length - 1 : 0);
            const r = d.rises[i], word = r > 0 ? 'went up' : r < 0 ? 'went down' : 'stayed the same';
            const others = ['went up', 'went down', 'stayed the same'].filter(w => w !== word);
            const said = kind === 0 ? word : rng.pick(others);
            return { q: `From ${d.cats[i]} to ${d.cats[i + 1]}, ${d.T.thing} ${said}.`, ans: tfc(kind), hint: 'Find that part of the line. Is it going up, going down, or flat?', sol: `The line goes from ${d.vals[i]} to ${d.vals[i + 1]}: it ${word}. The sentence is <b>${kind === 0 ? 'true' : 'false'}</b>.` };
        },
    };

    const PICTOS = [
        { id: 'lemon', title: 'Cups of Lemonade Sold', cats: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], window: 4, key: 4, sym: '🍋', unit: 'cups', head: ['Day', 'Cups sold'], val: c => `How many cups were sold on ${c}?`, most: 'On which day were the most cups sold?', more: (a, b) => `How many more cups were sold on ${a} than on ${b}?`, all: 'How many cups were sold in all?' },
        { id: 'cans', title: 'Cans Collected for the Food Drive', cats: ['Room 4', 'Room 7', 'Room 9', 'Room 12', 'Room 15'], ordered: true, n: 4, key: 10, sym: '🥫', unit: 'cans', head: ['Class', 'Cans'], val: c => `How many cans did ${c} collect?`, most: 'Which class collected the most cans?', more: (a, b) => `How many more cans did ${a} collect than ${b}?`, all: 'How many cans did these classes collect in all?' },
        { id: 'birds', title: 'Birds at the Feeder This Morning', cats: ['Robins', 'Sparrows', 'Finches', 'Blue jays', 'Cardinals'], n: 4, key: 2, sym: '🐦', unit: 'birds', head: ['Bird', 'Number seen'], val: c => `How many ${c.toLowerCase()} were seen?`, most: 'Which bird was seen the most?', more: (a, b) => `How many more ${a.toLowerCase()} than ${b.toLowerCase()} were seen?`, all: 'How many birds were seen in all?' },
        { id: 'mascot', title: 'Votes for Our New School Mascot', cats: ['Owl', 'Bear', 'Fox', 'Eagle', 'Wolf'], n: 4, key: 5, sym: '⭐', unit: 'votes', whole: true, head: ['Mascot', 'Votes'], val: c => `How many votes did the ${c.toLowerCase()} get?`, most: 'Which mascot got the most votes?', more: (a, b) => `How many more votes did the ${a.toLowerCase()} get than the ${b.toLowerCase()}?`, all: 'How many votes were there in all?' },
        { id: 'visits', title: 'Library Visits This Week', cats: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], window: 4, key: 20, sym: '📚', unit: 'visits', head: ['Day', 'Visits'], val: c => `How many visits were there on ${c}?`, most: 'On which day did the library have the most visits?', more: (a, b) => `How many more visits were there on ${a} than on ${b}?`, all: 'How many visits were there in all on these days?' },
        { id: 'apples', title: 'Apples Picked at the Orchard', cats: ['Lopez family', 'Kim family', 'Patel family', 'Brown family', 'Okafor family'], n: 4, key: 6, sym: '🍎', unit: 'apples', head: ['Family', 'Apples picked'], val: c => `How many apples did the ${c} pick?`, most: 'Which family picked the most apples?', more: (a, b) => `How many more apples did the ${a} pick than the ${b}?`, all: 'How many apples did these families pick in all?' },
        { id: 'fish', title: 'Fish Counted in the Creek', cats: ['Spot A', 'Spot B', 'Spot C', 'Spot D'], ordered: true, n: 4, key: 8, sym: '🐟', unit: 'fish', head: ['Place', 'Fish counted'], val: c => `How many fish were counted at ${c}?`, most: 'At which spot were the most fish counted?', more: (a, b) => `How many more fish were counted at ${a} than at ${b}?`, all: 'How many fish were counted in all?' },
    ];
    function pictoData(rng, T, n) {
        let cats;
        if (T.window) { const k = n || T.window, s = rng.int(0, T.cats.length - k); cats = T.cats.slice(s, s + k); }
        else { cats = rng.sample(T.cats, n || T.n); if (T.ordered) cats = T.cats.filter(c => cats.includes(c)); }
        const unit = T.whole ? T.key : T.key / 2;
        const vals = rng.sample(range(unit, T.key * 7, unit), cats.length);
        return { T, cats, vals };
    }
    const pictoGraphic = d => frame(d.T.title, pictoHTML(d.cats.map((c, i) => [c, d.vals[i]]), d.T.key, d.T.sym, d.T.unit, d.T.head));
    const PQ = {
        val(rng, d, preferHalf = true) {
            const halves = d.vals.map((v, i) => i).filter(i => d.vals[i] % d.T.key);
            const i = preferHalf && halves.length && rng.bool(0.65) ? rng.pick(halves) : rng.int(0, d.cats.length - 1), v = d.vals[i], k = d.T.key;
            const full = Math.floor(v / k), h = v % k;
            return { q: d.T.val(d.cats[i]), ans: num(v, [d.T.unit]), hint: `Check the key: each ${d.T.sym} = ${k}. Count the whole symbols and multiply${h ? ' — and don’t forget the half symbol!' : '.'}`, sol: `${full} whole symbol${full === 1 ? '' : 's'} × ${k} = ${full * k}${h ? `, plus half a symbol = ${h}. ${full * k} + ${h} = <b>${v}</b>` : `. Answer: <b>${v}</b>`}.` };
        },
        key(rng, d) {
            const k = d.T.key, wrong = [1, k * 2, k === 2 ? 4 : k / 2 % 1 ? k + 1 : k / 2].filter(x => x !== k);
            return { q: `How many ${d.T.unit} does one ${d.T.sym} stand for?`, ans: LA.mc(rng, String(k), [...new Set(wrong)].map(String), { inline: true }), hint: 'Find the key under the pictograph.', sol: `The key says ${d.T.sym} = <b>${k}</b> ${d.T.unit}.` };
        },
        most(rng, d) {
            const i = argmax(d.vals);
            return { q: d.T.most, ans: LA.mc(rng, d.cats[i], d.cats.filter((_, k) => k !== i), { inline: true }), hint: 'Find the longest row of symbols (count half symbols as half).', sol: `${d.cats[i]} has the most symbols: ${d.vals[i]} ${d.T.unit}.` };
        },
        more(rng, d) {
            const [a, b] = rng.sample(d.cats.map((c, i) => i), 2), [x, y] = d.vals[a] > d.vals[b] ? [a, b] : [b, a];
            return { q: d.T.more(d.cats[x], d.cats[y]), ans: num(d.vals[x] - d.vals[y], [d.T.unit]), hint: 'Work out both rows with the key first. Then subtract.', sol: `${d.cats[x]} = ${d.vals[x]}, ${d.cats[y]} = ${d.vals[y]}. ${d.vals[x]} − ${d.vals[y]} = <b>${d.vals[x] - d.vals[y]}</b>.` };
        },
        all(rng, d) {
            return { q: d.T.all, ans: num(sum(d.vals), [d.T.unit]), hint: 'Work out every row with the key, then add them all.', sol: `${d.vals.join(' + ')} = <b>${sum(d.vals)}</b>.` };
        },
    };

    const CIRCLES = [
        { id: 'day', title: 'How Maya Spends Her Saturday', parts: ['Sleeping', 'Playing', 'Reading', 'Chores', 'Eating'], thing: 'her Saturday', of: n => `time Maya spends ${n.toLowerCase()}`, about: 'how Maya divides up her Saturday', cantS: ['Maya reads mystery books.', 'Maya sleeps more on Saturday than on Monday.', 'Maya plays soccer on Saturday.'] },
        { id: 'trash', title: 'Where Our School’s Trash Goes', parts: ['Recycling', 'Compost', 'Landfill', 'Reuse'], thing: 'the school’s trash', of: n => n === 'Landfill' ? 'trash that goes to the landfill' : `trash that goes to ${n.toLowerCase()}`, about: 'what happens to the school’s trash', cantS: ['The school makes more trash than last year.', 'Most of the compost is food scraps.', 'The school uses 50 bags of trash a week.'] },
        { id: 'allowance', title: 'How Omar Uses His Allowance', parts: ['Saving', 'Spending', 'Giving'], thing: 'Omar’s allowance', of: n => `allowance Omar uses for ${n.toLowerCase()}`, about: 'how Omar divides up his allowance', cantS: ['Omar gets $10 a week.', 'Omar is saving for a skateboard.', 'Omar gives money to an animal shelter.'] },
        { id: 'garden', title: 'What We Planted in the School Garden', parts: ['Tomatoes', 'Beans', 'Lettuce', 'Flowers', 'Herbs'], thing: 'the garden', of: n => `garden planted with ${n.toLowerCase()}`, about: 'how the school garden is divided among different plants', cantS: ['The tomatoes grew the fastest.', 'The garden gets sun all day.', 'Grade 4 planted the beans.'] },
        { id: 'season', title: 'Favorite Seasons in Grade 5', parts: ['Summer', 'Winter', 'Spring', 'Fall'], thing: 'the votes', of: n => `votes for ${n.toLowerCase()}`, about: 'which season Grade 5 students like best', cantS: ['Most students like to swim.', 'Grade 4 likes winter best.', 'There are 100 students in Grade 5.'] },
    ];
    function circleData(rng, T) {
        const n = Math.min(T.parts.length, rng.int(3, 4) + (T.parts.length > 4 ? rng.int(0, 1) : 0));
        for (;;) {
            const vals = []; let left = 100;
            for (let i = 0; i < n - 1; i++) { const v = rng.int(2, Math.min(11, (left - 10 * (n - 1 - i)) / 5)) * 5; vals.push(v); left -= v; }
            vals.push(left);
            if (left >= 10 && new Set(vals).size === n) {
                const names = rng.sample(T.parts, n);
                const order = vals.map((v, i) => i).sort((a, b) => vals[b] - vals[a]);
                return { T, names: order.map(i => names[i]), vals: order.map(i => vals[i]) };
            }
        }
    }
    const circleHTML = d => frame(d.T.title, circleSVG(d.names.map((n, i) => [n, d.vals[i]])));
    const CQ = {
        big(rng, d) {
            const most = rng.bool(0.6), i = most ? 0 : d.vals.length - 1;
            return { q: `Which part is the ${most ? 'biggest' : 'smallest'} share of ${d.T.thing}?`, ans: LA.mc(rng, d.names[i], d.names.filter((_, k) => k !== i), { inline: true }), hint: `Find the ${most ? 'largest' : 'smallest'} slice (or the ${most ? 'largest' : 'smallest'} percent).`, sol: `${d.names[i]} is ${d.vals[i]}%, the ${most ? 'biggest' : 'smallest'} slice.` };
        },
        together(rng, d) {
            const [a, b] = rng.sample(d.names.map((n, i) => i), 2);
            return { q: `What percent of ${d.T.thing} is ${d.names[a].toLowerCase()} and ${d.names[b].toLowerCase()} together?`, ans: LA.text(`${d.vals[a] + d.vals[b]}%`, [`${d.vals[a] + d.vals[b]}%`, `${d.vals[a] + d.vals[b]}`, `${d.vals[a] + d.vals[b]} percent`]), hint: 'Read both slices, then add the percents.', sol: `${d.vals[a]}% + ${d.vals[b]}% = <b>${d.vals[a] + d.vals[b]}%</b>.` };
        },
        more(rng, d) {
            const [a, b] = rng.sample(d.names.map((n, i) => i), 2), [x, y] = d.vals[a] > d.vals[b] ? [a, b] : [b, a];
            return { q: `How many percentage points bigger is the ${d.names[x].toLowerCase()} slice than the ${d.names[y].toLowerCase()} slice?`, ans: LA.text(String(d.vals[x] - d.vals[y]), [String(d.vals[x] - d.vals[y]), `${d.vals[x] - d.vals[y]}%`, `${d.vals[x] - d.vals[y]} percent`, `${d.vals[x] - d.vals[y]} points`, `${d.vals[x] - d.vals[y]} percentage points`]), hint: 'Subtract the smaller percent from the bigger one.', sol: `${d.vals[x]} − ${d.vals[y]} = <b>${d.vals[x] - d.vals[y]}</b>.` };
        },
        whole(rng) {
            return { q: 'What do all the slices of a circle graph add up to?', ans: LA.mc(rng, '100% — the whole thing', ['50% — half of it', 'the biggest slice', 'a different amount on every graph']), hint: 'A circle graph shows parts of ONE whole.', sol: 'All the slices together make the whole circle: <b>100%</b>.' };
        },
        tf(rng, d, kind = rng.int(0, 2)) {
            if (kind === 2) return { q: rng.pick(d.T.cantS), ans: tfc(2), hint: 'Does the graph show anything about this?', sol: `The graph shows only how ${d.T.thing} is divided. It cannot tell us this, so you <b>can’t tell</b>.` };
            const i = rng.int(0, d.vals.length - 1), v = d.vals[i], more = v > 50 || (v !== 50 && rng.bool());
            const truth = v > 50 ? 'more' : v < 50 ? 'less' : 'half';
            if (truth === 'half') return { q: `Exactly half of ${d.T.thing} is ${d.names[i].toLowerCase()}.`, ans: tfc(0), hint: 'Half of the whole is 50%.', sol: `${d.names[i]} is 50%, which is exactly half. <b>True</b>.` };
            const said = kind === 0 ? truth : (truth === 'more' ? 'less' : 'more');
            return { q: `${LA.cap(said === 'more' ? 'more' : 'less')} than half of ${d.T.thing} is ${d.names[i].toLowerCase()}.`, ans: tfc(kind), hint: 'Half of the whole is 50%. Is this slice more or less than 50%?', sol: `${d.names[i]} is ${v}%, which is ${truth} than 50%. The sentence is <b>${kind === 0 ? 'true' : 'false'}</b>.` };
        },
    };

    // ════════════════════════════════════════════════════════════════════
    // SCHEDULES (tables whose cells are times) — 8 kinds, random times
    // ════════════════════════════════════════════════════════════════════
    const BUS = ['Bus 1', 'Bus 2', 'Bus 3', 'Bus 4'];
    const ROUTES = [['Oak Street', 'Main Street', 'City Library', 'Riverside Park'], ['Elm Road', 'Market Square', 'Hospital', 'Lakeview School'],
        ['North Station', 'Pine Avenue', 'Town Hall', 'Zoo Gate'], ['Maple Lane', 'Center Mall', 'Museum', 'Beach Parking'], ['Hill Road', 'Post Office', 'Sports Center', 'Harbor View']];
    function busSet(rng) {
        const st = rng.pick(ROUTES), legs = [rng.int(1, 3) * 5, rng.int(2, 4) * 5, rng.int(1, 3) * 5], cum = [0, legs[0], legs[0] + legs[1], legs[0] + legs[1] + legs[2]];
        const first = 6 * 60 + 45 + rng.int(0, 6) * 5, gap = rng.pick([20, 25, 30, 35]);
        const T = (s, k) => first + k * gap + cum[s];
        const g = frame('Route 5 Bus — Morning Schedule', table(['Stop', ...BUS], st.map((s, i) => [s, ...[0, 1, 2, 3].map(k => clock(T(i, k), false))])), 'All times are a.m. Read down a column to follow one bus.');
        const k1 = rng.int(0, 3), s1 = rng.int(0, 3), k3 = rng.int(0, 2), dl = T(3, k3) + rng.int(1, gap / 5 - 1) * 5;
        const k4 = rng.int(1, 3), s4 = rng.int(1, 2), at = T(s4, k4) - rng.int(1, gap / 5 - 1) * 5;
        const kid = rng.pick(KIDS), kid2 = rng.pick(KIDS.filter(k => k !== kid));
        const tf = [
            { q: `Every bus takes the same amount of time to go from ${st[0]} to ${st[3]}.`, ans: tfc(0), sol: `In every column the trip takes ${cum[3]} minutes. <b>True</b>.` },
            { q: `Bus 3 leaves ${st[0]} before Bus 2 does.`, ans: tfc(1), sol: `Bus 2 leaves at ${clock(T(0, 1), false)} and Bus 3 at ${clock(T(0, 2), false)}. <b>False</b>.` },
            { q: 'Bus 4 is usually the most crowded bus.', ans: tfc(2), sol: 'A schedule shows only times. It says nothing about crowds, so you <b>can’t tell</b>.' },
        ][rng.int(0, 2)];
        return {
            title: '', passage: block(g), topic: 'sch-bus',
            items: [
                { q: `What time does ${BUS[k1]} leave ${st[s1]}?`, ans: timeAns(T(s1, k1)), hint: `Find the ${st[s1]} row, then slide across to the ${BUS[k1]} column.`, sol: `${st[s1]} row, ${BUS[k1]} column: <b>${clock(T(s1, k1), false)}</b> a.m.` },
                { q: `How many minutes does the ride from ${st[0]} to ${st[3]} take?`, ans: num(cum[3], ['minutes', 'min']), hint: 'Pick one bus. Count on from the time it leaves the first stop to the time it reaches the last stop.', sol: `Bus 1: ${clock(T(0, 0), false)} to ${clock(T(3, 0), false)} is <b>${cum[3]} minutes</b>.` },
                { q: `${kid} must be at ${st[3]} by ${clock(dl, false)} a.m. Which is the LATEST bus that gets there in time?`, ans: LA.mc(null, BUS[k3], BUS, { keepOrder: true, inline: true }), hint: `Read the ${st[3]} row. Which buses arrive at or before ${clock(dl, false)}? Choose the last one of those.`, sol: `${st[3]} arrivals: ${[0, 1, 2, 3].map(k => clock(T(3, k), false)).join(', ')}. ${BUS[k3]} arrives at ${clock(T(3, k3), false)}; the next one is too late. Answer: <b>${BUS[k3]}</b>.` },
                { q: `${kid2} gets to the ${st[s4]} stop at ${clock(at, false)} a.m. Which bus is the next one ${kid2} can catch there?`, ans: LA.mc(null, BUS[k4], BUS, { keepOrder: true, inline: true }), hint: `Read across the ${st[s4]} row. Find the first time that is later than ${clock(at, false)}.`, sol: `${BUS[k4 - 1]} has already left (${clock(T(s4, k4 - 1), false)}). The next is <b>${BUS[k4]}</b> at ${clock(T(s4, k4), false)}.` },
                { ...tf, hint: 'Check the times in the table. If the schedule has no information about it, choose Can’t tell.' },
            ],
        };
    }

    const CLASSES = [['Pottery', 'Art Studio'], ['Painting', 'Art Studio'], ['Karate', 'Gym'], ['Hip-Hop Dance', 'Gym'], ['Yoga', 'Gym'], ['Cooking', 'Kitchen'],
        ['Chess', 'Room B'], ['Coding', 'Computer Lab'], ['Guitar', 'Room A'], ['Drama', 'Stage']];
    const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    function classesSet(rng) {
        const days = rng.sample(WEEK, 5);
        const rows = rng.sample(CLASSES, 5).map(([n, room], i) => {
            const len = rng.pick([45, 60, 75, 90]);
            return { n, room, day: days[i], s: (days[i] === 'Saturday' ? 9 * 60 : 15 * 60 + 30) + rng.int(0, 8) * 15, len, cost: rng.int(4, 12) * 5 };
        }).sort((a, b) => WEEK.indexOf(a.day) - WEEK.indexOf(b.day));
        const g = frame('Community Center: Fall Classes for Kids', table(['Class', 'Day', 'Time', 'Room', 'Cost'], rows.map(r => [r.n, r.day, `${clock(r.s, false)}–${clock(r.s + r.len)}`, r.room, `$${r.cost}`])), 'Each class meets once a week for six weeks. The cost is for all six weeks.');
        const [A, B, C, D] = rng.sample(rows, 4), kid = rng.pick(KIDS);
        let q4;
        const pairs = [];
        for (const x of rows) for (const y of rows) if (x.s < y.s && y.s - x.s >= 15) pairs.push([x, y]);
        if (pairs.length) {
            const [x, y] = rng.pick(pairs), t = y.s - 15 * rng.int(0, Math.max(0, (y.s - x.s) / 15 - 1));
            const ds = [x.day, y.day].sort((a, b) => WEEK.indexOf(a) - WEEK.indexOf(b));
            q4 = { q: `${kid} is free only on ${ds[0]}s and ${ds[1]}s, starting at ${clock(t)}. Which class could ${kid} take?`, ans: LA.mc(rng, y.n, [x.n, ...rng.sample(rows.filter(r => r !== x && r !== y), 2).map(r => r.n)]), hint: `First find the classes on those two days. Then check which one starts at ${clock(t, false)} or later.`, sol: `On those days: ${x.n} starts at ${clock(x.s)} (too early) and ${y.n} starts at ${clock(y.s)}. Answer: <b>${y.n}</b>.` };
        } else {
            const top = rows.reduce((m, r) => r.cost > m.cost ? r : m, rows[0]);
            q4 = { q: `How much more does ${top.n} cost than ${A === top ? B.n : A.n}?`, ans: money(top.cost - (A === top ? B : A).cost), hint: 'Find both costs, then subtract.', sol: `$${top.cost} − $${(A === top ? B : A).cost} = <b>$${top.cost - (A === top ? B : A).cost}</b>.` };
        }
        const tf = C.cost === D.cost ? { q: `${A.n} is the most popular class at the center.`, ans: tfc(2), sol: 'The table shows days, times, rooms and costs — not how popular a class is. You <b>can’t tell</b>.' }
            : rng.bool(0.6) ? (rng.bool() ? { q: `${C.n} costs more than ${D.n}.`, ans: tfc(C.cost > D.cost ? 0 : 1), sol: `${C.n} costs $${C.cost} and ${D.n} costs $${D.cost}. <b>${C.cost > D.cost ? 'True' : 'False'}</b>.` }
                : { q: `${C.n} meets earlier in the week than ${D.n}.`, ans: tfc(WEEK.indexOf(C.day) < WEEK.indexOf(D.day) ? 0 : 1), sol: `${C.n} is on ${C.day}; ${D.n} is on ${D.day}. <b>${WEEK.indexOf(C.day) < WEEK.indexOf(D.day) ? 'True' : 'False'}</b>.` })
                : { q: `The ${A.n} teacher has taught for ten years.`, ans: tfc(2), sol: 'Nothing in the table is about the teachers. You <b>can’t tell</b>.' };
        return {
            title: '', passage: block(g), topic: 'sch-classes',
            items: [
                { q: `On which day does ${A.n} meet?`, ans: dayAns(A.day), hint: `Find the ${A.n} row and read the Day column.`, sol: `The ${A.n} row says <b>${A.day}</b>.` },
                { q: `How long is one ${B.n} class?`, ans: durAns(B.len), hint: 'Count on from the start time to the end time. An hour has 60 minutes.', sol: `${clock(B.s)} to ${clock(B.s + B.len)} is <b>${durWords(B.len)}</b>.` },
                { q: `How much would it cost to sign up for both ${C.n} and ${D.n}?`, ans: money(C.cost + D.cost), hint: 'Find both costs and add them.', sol: `$${C.cost} + $${D.cost} = <b>$${C.cost + D.cost}</b>.` },
                q4,
                { ...tf, hint: 'Check the table. If it has no information about the sentence, choose Can’t tell.' },
            ],
        };
    }

    const TOURS = ['Dinosaur Hall', 'Space Gallery', 'Ocean Life', 'Ancient Egypt', 'Rocks and Gems', 'Bug World', 'Inventions Lab'];
    const AGES = [['All ages', 0], ['5 and up', 5], ['8 and up', 8], ['10 and up', 10]];
    function museumSet(rng) {
        const starts = rng.sample(range(600, 900, 30), 4).sort((a, b) => a - b);
        const tours = rng.sample(TOURS, 4).map((n, i) => ({ n, s: starts[i], len: rng.pick([30, 45, 60, 90]), age: rng.pick(AGES) }));
        const g = frame('Science Museum: Guided Tours Today', table(['Tour', 'Starts', 'Length', 'Ages'], tours.map(t => [t.n, clock(t.s), `${t.len} minutes`, t.age[0]])));
        const A = rng.pick(tours), kid = rng.pick(KIDS);
        const lens = tours.map(t => t.len);
        const q2 = uniqueMax(lens)
            ? { q: 'Which tour is the longest?', ans: LA.mc(rng, tours[argmax(lens)].n, tours.filter((_, i) => i !== argmax(lens)).map(t => t.n)), hint: 'Compare the Length column only.', sol: `${tours[argmax(lens)].n} lasts ${Math.max(...lens)} minutes, longer than the others.` }
            : { q: 'Which tour starts last?', ans: LA.mc(rng, tours[3].n, tours.slice(0, 3).map(t => t.n)), hint: 'Compare the Starts column. Remember that p.m. comes after a.m.', sol: `${tours[3].n} starts at ${clock(tours[3].s)}, the latest time.` };
        let q3 = null;
        for (const a of rng.shuffle([4, 6, 7, 9])) {
            const ok = tours.filter(t => a >= t.age[1]);
            if (ok.length === 1) { q3 = { q: `${kid} is ${a} years old. Which is the only tour ${kid} can join?`, ans: LA.mc(rng, ok[0].n, tours.filter(t => t !== ok[0]).map(t => t.n)), hint: 'Check the Ages column for each tour. “8 and up” means 8 years old or older.', sol: `Only <b>${ok[0].n}</b> (${ok[0].age[0]}) allows a ${a}-year-old.` }; break; }
            if (ok.length === 3) { const no = tours.find(t => !ok.includes(t)); q3 = { q: `${kid} is ${a} years old. Which tour can ${kid} NOT join?`, ans: LA.mc(rng, no.n, ok.map(t => t.n)), hint: 'Check the Ages column for each tour. “8 and up” means 8 years old or older.', sol: `<b>${no.n}</b> is for ${no.age[0].replace(' and up', '')} and up, and ${kid} is only ${a}.` }; break; }
        }
        if (!q3) { const t = rng.pick(tours), a = rng.pick([4, 6, 7, 9]); q3 = { q: `Can a ${a}-year-old join the ${t.n} tour?`, ans: yn(a >= t.age[1]), hint: 'Check the Ages column for that tour.', sol: `${t.n} is for “${t.age[0]}.” A ${a}-year-old <b>${a >= t.age[1] ? 'can' : 'cannot'}</b> join.` }; }
        const X = rng.pick(tours), end = X.s + X.len, L = end + rng.pick([-30, -15, 15, 30]);
        const i5 = rng.int(0, 2);
        return {
            title: '', passage: block(g), topic: 'sch-museum',
            items: [
                { q: `What time does the ${A.n} tour end?`, ans: timeAns(A.s + A.len), hint: 'Start time + length. Count on, and remember that 60 minutes make an hour.', sol: `${clock(A.s)} + ${A.len} minutes = <b>${clock(A.s + A.len)}</b>.` },
                q2, q3,
                { q: `${kid}’s family must leave the museum at ${clock(L)}. Can they finish the whole ${X.n} tour before they leave?`, ans: yn(end < L), hint: 'Work out when the tour ends. Is that before the time they must leave?', sol: `The tour ends at ${clock(end)}. ${end < L ? 'That is before' : 'That is after'} ${clock(L)}, so the answer is <b>${end < L ? 'Yes' : 'No'}</b>.` },
                { q: `Which tour starts right after the ${tours[i5].n} tour?`, ans: LA.mc(rng, tours[i5 + 1].n, tours.filter((_, k) => k !== i5 + 1 && k !== i5).map(t => t.n)), hint: 'Put the start times in order. Which comes next?', sol: `${tours[i5].n} starts at ${clock(tours[i5].s)}; the next start time is ${clock(tours[i5 + 1].s)}: <b>${tours[i5 + 1].n}</b>.` },
            ],
        };
    }

    const PORTS = [['Harbor Town', 'Gull Island'], ['Port Ellis', 'Pine Island'], ['Bay City', 'Seal Rock'], ['Westport', 'Otter Island']];
    function ferrySet(rng) {
        const [A, B] = rng.pick(PORTS), cross = rng.pick([35, 40, 45, 50, 55]);
        const leaves = []; let t = 7 * 60 + rng.int(0, 4) * 15;
        for (let i = 0; i < 5; i++) { leaves.push(t); t += rng.pick([90, 105, 120]); }
        const star = new Set(rng.bool() ? [0, ...rng.sample([1, 2, 3, 4], rng.int(0, 1))] : rng.sample([1, 2, 3, 4], rng.int(1, 2)));
        const g = frame(`Ferry: ${A} to ${B}`, table([`Leaves ${A}`, `Arrives ${B}`], leaves.map((l, i) => [clock(l) + (star.has(i) ? '*' : ''), clock(l + cross)]), { plain: true, left: [] }), '* This ferry does not run on Sundays.');
        const k = rng.int(0, 3), dl = leaves[k] + cross + rng.int(1, 5) * 15;
        const sunday = leaves.filter((l, i) => !star.has(i)), firstSun = sunday[0];
        const kid = rng.pick(KIDS);
        const choices = leaves.slice(0, 5).map(l => clock(l));
        return {
            title: '', passage: block(g), topic: 'sch-ferry',
            items: [
                { q: `How many minutes does the ferry take to go from ${A} to ${B}?`, ans: num(cross, ['minutes', 'min']), hint: 'Pick one ferry. Count on from the time it leaves to the time it arrives.', sol: `${clock(leaves[0])} to ${clock(leaves[0] + cross)} is <b>${cross} minutes</b>.` },
                { q: `It is Tuesday. ${kid} must be on ${B} by ${clock(dl)}. What is the LATEST ferry ${kid} can take from ${A}?`, ans: LA.mc(rng, clock(leaves[k]), choices.filter(c => c !== clock(leaves[k])).slice(0, 3)), hint: `Read the Arrives column. Find the last arrival time that is not later than ${clock(dl)}.`, sol: `The ${clock(leaves[k])} ferry arrives at ${clock(leaves[k] + cross)}. The next one arrives at ${clock(leaves[k + 1] + cross)}, too late. Answer: <b>${clock(leaves[k])}</b>.` },
                { q: `How many ferries leave ${A} on a Sunday?`, ans: num(sunday.length, ['ferries', 'ferry']), hint: 'Count the ferries, then take away the ones with a star (*). Read the note!', sol: `There are 5 ferries, and ${star.size} ${star.size === 1 ? 'has' : 'have'} a star. 5 − ${star.size} = <b>${sunday.length}</b>.` },
                { q: 'What does the * next to some times mean?', ans: LA.mc(rng, 'That ferry does not run on Sundays.', ['That ferry is faster than the others.', 'That ferry costs more.', 'That ferry is the last one of the day.']), hint: 'Find the same star under the table.', sol: 'The note under the table explains the star: those ferries <b>do not run on Sundays</b>.' },
                { q: `It is Sunday. What time does the FIRST ferry leave ${A}?`, ans: timeAns(firstSun), hint: 'Skip any time with a star — those ferries do not run on Sundays.', sol: star.has(0) ? `The ${clock(leaves[0])} ferry has a star, so it does not run on Sunday. The first Sunday ferry leaves at <b>${clock(firstSun)}</b>.` : `The first ferry, ${clock(firstSun)}, has no star, so it runs on Sunday: <b>${clock(firstSun)}</b>.` },
            ],
        };
    }

    function bellSet(rng) {
        const extra = rng.pick(['Art', 'Music', 'Gym', 'Library']);
        const plan = [['Homeroom', [10, 15]], ['Math', [45, 50, 55, 60]], ['Reading', [45, 50, 55, 60]], ['Recess', [15, 20]], ['Science', [40, 45, 50]],
            ['Lunch', [25, 30, 35]], [extra, [40, 45, 50]], ['Social Studies', [40, 45]], ['Writing', [35, 40, 45]]];
        let t = 8 * 60 + rng.int(0, 6) * 5;
        const rows = plan.map(([n, lens]) => { const s = t, l = rng.pick(lens); t += l; return { n, s, e: t, l }; });
        const g = frame('Grade 5 Daily Schedule', table(['Period', 'Starts', 'Ends'], rows.map(r => [r.n, clock(r.s), clock(r.e)])));
        const P = rng.pick(rows.filter(r => r.n !== 'Homeroom')), i2 = rng.int(1, rows.length - 2), i3 = rng.int(1, rows.length - 2);
        const x = rows[i3].s + 5 * rng.int(1, rows[i3].l / 5 - 1), j5 = rng.int(3, rows.length - 2);
        return {
            title: '', passage: block(g), topic: 'sch-bell',
            items: [
                { q: `How long is ${P.n}?`, ans: durAns(P.l), hint: 'Count on from the start time to the end time.', sol: `${clock(P.s)} to ${clock(P.e)} is <b>${durWords(P.l)}</b>.` },
                { q: `What comes right after ${rows[i2].n}?`, ans: LA.mc(rng, rows[i2 + 1].n, [rows[i2 - 1].n, ...rng.sample(rows.filter((r, k) => Math.abs(k - i2) > 1), 2).map(r => r.n)], { inline: true }), hint: `Find ${rows[i2].n}, then look at the row just below it.`, sol: `${rows[i2].n} ends at ${clock(rows[i2].e)}, when <b>${rows[i2 + 1].n}</b> starts. (${rows[i2 - 1].n} comes BEFORE it.)` },
                { q: `At ${clock(x)}, which period is it?`, ans: LA.mc(rng, rows[i3].n, [rows[i3 - 1].n, rows[i3 + 1].n, rng.pick(rows.filter((r, k) => Math.abs(k - i3) > 1)).n], { inline: true }), hint: `Find the row whose start time is before ${clock(x, false)} and whose end time is after it.`, sol: `${rows[i3].n} runs from ${clock(rows[i3].s)} to ${clock(rows[i3].e)}, so at ${clock(x)} it is <b>${rows[i3].n}</b>.` },
                { q: 'What time does the school day end?', ans: timeAns(rows[rows.length - 1].e), hint: 'Look at the end time of the last period.', sol: `The last period, ${rows[rows.length - 1].n}, ends at <b>${clock(rows[rows.length - 1].e)}</b>.` },
                { q: `How much time is there from the start of Homeroom to the end of ${rows[j5].n}?`, ans: durAns(rows[j5].e - rows[0].s), hint: 'Count on: first to the next whole hour, then whole hours, then the minutes left over.', sol: `${clock(rows[0].s)} to ${clock(rows[j5].e)} is <b>${durWords(rows[j5].e - rows[0].s)}</b>.` },
            ],
        };
    }

    const STATIONS = ['Sack Race', 'Tug-of-War', 'Relay Race', 'Water Balloon Toss', 'Obstacle Course', 'Long Jump', 'Beanbag Toss'];
    function fieldDaySet(rng) {
        const groups = ['Red', 'Blue', 'Green', 'Yellow'], st = rng.sample(STATIONS, 4), len = rng.pick([20, 25, 30]), start = 9 * 60 + rng.int(0, 2) * 15;
        const at = (g, t) => st[(g + t) % 4], times = [0, 1, 2, 3].map(t => start + t * len);
        const g = frame('Field Day Rotation', table(['Time', ...groups.map(x => `${x} group`)], times.map((tm, t) => [`${clock(tm, false)}–${clock(tm + len, false)}`, ...groups.map((x, gi) => at(gi, t))]), { left: [] }), 'All times are a.m. Each group moves to a new station when the whistle blows.');
        const G1 = rng.int(0, 3), t1 = rng.int(0, 3), G2 = rng.int(0, 3), s2 = rng.int(0, 3), t3 = rng.int(0, 3), s3 = rng.int(0, 3), G5 = rng.int(0, 3);
        const t2 = [0, 1, 2, 3].find(t => at(G2, t) === st[s2]), g3 = [0, 1, 2, 3].find(x => at(x, t3) === st[s3]);
        return {
            title: '', passage: block(g), topic: 'sch-field',
            items: [
                { q: `Where is the ${groups[G1]} group at ${clock(times[t1], false)}?`, ans: LA.mc(rng, at(G1, t1), st.filter(s => s !== at(G1, t1))), hint: `Find the ${clock(times[t1], false)} row and the ${groups[G1]} group column.`, sol: `That row and column meet at <b>${at(G1, t1)}</b>.` },
                { q: `At what time does the ${groups[G2]} group start the ${st[s2]}?`, ans: LA.mc(null, clock(times[t2], false), times.map(x => clock(x, false)), { keepOrder: true, inline: true }), hint: `Read down the ${groups[G2]} group column until you find ${st[s2]}.`, sol: `${st[s2]} is in the ${clock(times[t2], false)} row, so they start at <b>${clock(times[t2], false)}</b>.` },
                { q: `Which group is at the ${st[s3]} from ${clock(times[t3], false)} to ${clock(times[t3] + len, false)}?`, ans: LA.mc(null, groups[g3], groups, { keepOrder: true, inline: true }), hint: 'Read across that time row until you find the station.', sol: `In that row, ${st[s3]} is under the <b>${groups[g3]}</b> group.` },
                { q: 'How many minutes does each group spend at one station?', ans: num(len, ['minutes', 'min']), hint: 'Look at one time block, such as the first row.', sol: `${clock(times[0], false)} to ${clock(times[0] + len, false)} is <b>${len} minutes</b>.` },
                { q: `Which station does the ${groups[G5]} group go to last?`, ans: LA.mc(rng, at(G5, 3), st.filter(s => s !== at(G5, 3))), hint: `Read down the ${groups[G5]} group column to the bottom row.`, sol: `The last row shows <b>${at(G5, 3)}</b> for the ${groups[G5]} group.` },
            ],
        };
    }

    const DAYS7 = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    function libHoursSet(rng) {
        const late = rng.int(0, 4), eight = new Set(rng.sample([0, 1, 2, 3, 4].filter(i => i !== late), rng.int(1, 2)));
        const sunOpen = rng.bool();
        const hrs = DAYS7.map((d, i) => i < 5 ? [i === late ? rng.pick([11, 12]) * 60 : rng.pick([9, 10]) * 60, eight.has(i) ? 20 * 60 : rng.pick([17, 18]) * 60]
            : i === 5 ? [rng.pick([9, 10]) * 60, rng.pick([13, 14, 16]) * 60] : sunOpen ? [13 * 60, 17 * 60] : null);
        const g = frame('Hillview Public Library Hours', table(['Day', 'Opens', 'Closes'], DAYS7.map((d, i) => hrs[i] ? [d, clock(hrs[i][0]), clock(hrs[i][1])] : [d, 'Closed', 'Closed'])), '* The library is closed on all holidays.');
        const sat = (hrs[5][1] - hrs[5][0]) / 60, kid = rng.pick(KIDS), D = rng.int(0, 4), [o, c] = hrs[D];
        const x = rng.bool() ? c - rng.pick([30, 60, 90]) : c + rng.pick([30, 60]);
        return {
            title: '', passage: block(g), topic: 'sch-library',
            items: [
                { q: 'On which day does the library open the latest?', ans: LA.mc(rng, DAYS7[late], rng.sample(DAYS7.slice(0, 6).filter((d, i) => i !== late), 3), { inline: true }), hint: 'Compare the Opens column. Skip days that are closed.', sol: `On ${DAYS7[late]} it opens at ${clock(hrs[late][0])}, later than any other day.` },
                { q: 'How many hours is the library open on Saturday?', ans: num(sat, ['hours', 'hrs', 'hour']), hint: 'Count on from the opening time to the closing time.', sol: `${clock(hrs[5][0])} to ${clock(hrs[5][1])} is <b>${sat} hours</b>.` },
                { q: 'Can you visit the library on a Sunday afternoon (when it is not a holiday)?', ans: yn(sunOpen), hint: 'Read the Sunday row.', sol: sunOpen ? 'Sunday hours are 1:00 p.m. to 5:00 p.m., so <b>Yes</b>.' : 'The Sunday row says Closed, so <b>No</b>.' },
                { q: `${kid} wants to go to the library at ${clock(x)} on ${DAYS7[D]}. Will it be open then?`, ans: yn(x >= o && x < c), hint: `Find the ${DAYS7[D]} row. Is ${clock(x, false)} between the opening and closing times?`, sol: `On ${DAYS7[D]} it is open ${clock(o)} to ${clock(c)}. At ${clock(x)} it is <b>${x >= o && x < c ? 'open (Yes)' : 'closed (No)'}</b>.` },
                { q: 'On how many days does the library stay open until 8:00 p.m.?', ans: num(eight.size, ['days', 'day']), hint: 'Read down the Closes column and count every 8:00 p.m.', sol: `8:00 p.m. appears on ${[...eight].sort().map(i => DAYS7[i]).join(' and ')}: <b>${eight.size}</b>.` },
            ],
        };
    }

    const MOVIES = ['The Robot Next Door', 'Dragon School', 'Ocean Quest', 'Space Pups', 'Mystery at Maple Lake', 'Penguin Patrol', 'The Giant Sandwich'];
    const SLOTS = [11 * 60, 12 * 60 + 15, 13 * 60 + 30, 14 * 60 + 45, 16 * 60, 17 * 60 + 15, 18 * 60 + 30, 19 * 60 + 45, 21 * 60];
    function moviesSet(rng) {
        const ms = rng.sample(MOVIES, 3).map(n => ({ n, times: rng.sample(SLOTS, 3).sort((a, b) => a - b) }));
        const aD = rng.int(6, 8), cD = aD - rng.int(2, 3), aE = aD + rng.int(2, 4), cE = cD + rng.int(1, 3);
        const g = frame('Starlight Cinema — Saturday', table(['Movie', 'Show times'], ms.map(m => [m.n, m.times.map(t => clock(t)).join(' · ')]), { left: [0, 1] })
            + '<div style="height:8px"></div>' + table(['Ticket', 'Shows before 5:00 p.m.', 'Shows at 5:00 p.m. or later'], [['Adult', `$${aD}`, `$${aE}`], ['Child (under 12)', `$${cD}`, `$${cE}`]]));
        const [M1, M2, M3] = rng.shuffle(ms);
        const price = (t, adult) => t < 17 * 60 ? (adult ? aD : cD) : (adult ? aE : cE);
        const t2 = rng.pick(M2.times), t3 = rng.pick(M3.times);
        const owner = s => ms.filter(m => m.times.includes(s));
        const solo = SLOTS.filter(s => owner(s).length === 1);
        const s4 = rng.pick(solo);
        const allEve = ms.every(m => m.times.some(t => t >= 17 * 60));
        const tf = rng.pick([
            { q: 'Every movie has at least one show at 5:00 p.m. or later.', ans: tfc(allEve ? 0 : 1), sol: allEve ? 'Each movie has a show at 5:00 p.m. or later. <b>True</b>.' : `${ms.find(m => m.times.every(t => t < 17 * 60)).n} has no show at 5:00 p.m. or later. <b>False</b>.` },
            { q: 'An adult ticket for an evening show costs more than an adult ticket for an afternoon show.', ans: tfc(0), sol: `$${aE} is more than $${aD}. <b>True</b>.` },
            { q: `${M1.n} is the funniest movie at the cinema.`, ans: tfc(2), sol: 'The tables show times and prices, not how funny a movie is. You <b>can’t tell</b>.' },
        ]);
        return {
            title: '', passage: block(g), topic: 'sch-movies',
            items: [
                { q: `What is the earliest show of ${M1.n}?`, ans: LA.mc(null, clock(M1.times[0]), M1.times.map(t => clock(t)), { keepOrder: true, inline: true }), hint: `Read only the ${M1.n} row.`, sol: `${M1.n} shows at ${M1.times.map(t => clock(t)).join(', ')}. The earliest is <b>${clock(M1.times[0])}</b>.` },
                { q: `How much is one child ticket for the ${clock(t2)} show of ${M2.n}?`, ans: money(price(t2, false)), hint: 'Is the show before 5:00 p.m. or at 5:00 p.m. or later? Then use the Child row of the price table.', sol: `${clock(t2)} is ${t2 < 17 * 60 ? 'before' : 'after'} 5:00 p.m., so a child ticket costs <b>$${price(t2, false)}</b>.` },
                { q: `An adult and one child go to the ${clock(t3)} show of ${M3.n}. How much do their two tickets cost in all?`, ans: money(price(t3, true) + price(t3, false)), hint: 'Decide which price column to use, then add one adult price and one child price.', sol: `${clock(t3)} is ${t3 < 17 * 60 ? 'before' : 'after'} 5:00 p.m.: $${price(t3, true)} + $${price(t3, false)} = <b>$${price(t3, true) + price(t3, false)}</b>.` },
                { q: `Which movie could you see at ${clock(s4)}?`, ans: LA.mc(null, owner(s4)[0].n, ms.map(m => m.n), { keepOrder: true }), hint: `Look for ${clock(s4)} in the Show times column.`, sol: `${clock(s4)} is a show time of <b>${owner(s4)[0].n}</b>.` },
                { ...tf, hint: 'Check the tables. If they have no information about it, choose Can’t tell.' },
            ],
        };
    }
    const SCHEDULES = [busSet, classesSet, museumSet, ferrySet, bellSet, fieldDaySet, libHoursSet, moviesSet];

    // ════════════════════════════════════════════════════════════════════
    // TIMELINES — unit: what the dates count (years/days/weeks), null for month labels
    // ════════════════════════════════════════════════════════════════════
    const TIMELINES = [
        { id: 'flight', title: 'Firsts in Flight', unit: 'years', ev: [[1783, 'People fly in a hot-air balloon'], [1903, 'Wright brothers make the first airplane flight'], [1927, 'First solo nonstop flight across the Atlantic'], [1947, 'A plane flies faster than sound'], [1969, 'People land on the Moon']] },
        { id: 'space', title: 'The Race to Space', unit: 'years', ev: [[1957, 'First satellite circles Earth'], [1961, 'First person travels into space'], [1969, 'First people walk on the Moon'], [1981, 'First space shuttle flight'], [2000, 'First crew moves into the space station']] },
        { id: 'riverton', title: 'History of Riverton', unit: 'years', ev: [[1785, 'Riverton is founded'], [1823, 'First school opens'], [1871, 'Railroad reaches town'], [1904, 'Public library opens'], [1956, 'New bridge is built'], [2012, 'Town park gets a splash pad']] },
        { id: 'clara', title: 'The Life of Inventor Clara Moss', unit: 'years', ev: [[1902, 'Clara Moss is born'], [1914, 'Builds her first radio'], [1925, 'Finishes college'], [1938, 'Invents a brighter lamp'], [1961, 'Opens a science camp for kids']] },
        { id: 'bridge', title: 'Building the Elm River Bridge', unit: 'years', ev: [[2016, 'Town votes to build a bridge'], [2017, 'Engineers draw the plans'], [2019, 'Workers pour the first concrete'], [2022, 'The road deck is finished'], [2023, 'The bridge opens']] },
        { id: 'castle', title: 'The Story of Stonebridge Castle', unit: 'years', ev: [[1150, 'Castle walls are built'], [1288, 'A tall tower is added'], [1420, 'A fire damages the great hall'], [1605, 'The great hall is rebuilt'], [1890, 'The castle becomes a museum']] },
        { id: 'lighthouse', title: 'Gull Point Lighthouse', unit: 'years', ev: [[1834, 'A wooden lighthouse is built'], [1857, 'A storm knocks the tower down'], [1860, 'A stone lighthouse is built'], [1932, 'An electric light replaces the oil lamp'], [1990, 'The lighthouse opens to visitors']] },
        { id: 'library', title: 'Our Town Library', unit: 'years', ev: [[1890, 'Library starts in one room of the town hall'], [1925, 'Library moves into its own building'], [1968, 'A children’s room opens'], [1999, 'The first computers arrive'], [2021, 'A maker space is added']] },
        { id: 'monarch', title: 'A Monarch Butterfly’s First Month (about)', unit: 'days', ev: [['Day 1', 'An egg is laid on a milkweed leaf'], ['Day 4', 'The caterpillar hatches'], ['Day 16', 'The caterpillar forms a chrysalis'], ['Day 26', 'The butterfly comes out'], ['Day 27', 'The butterfly flies for the first time']] },
        { id: 'puppy', title: 'Biscuit’s First Year', unit: 'weeks', ev: [['Week 1', 'Biscuit is born'], ['Week 8', 'Biscuit comes home with the Lopez family'], ['Week 12', 'Biscuit starts puppy class'], ['Week 20', 'Biscuit learns to sit and stay'], ['Week 52', 'Biscuit’s first birthday party']] },
        { id: 'school', title: 'Our School Year', unit: null, ev: [['Sept.', 'First day of school'], ['Oct.', 'Pumpkin farm field trip'], ['Dec.', 'Winter concert'], ['Mar.', 'Science fair'], ['May', 'Field day'], ['June', 'Last day of school']] },
    ];
    const tlNum = d => typeof d === 'number' ? d : +String(d).replace(/\D/g, '');
    const tlHTML = T => frame(T.title, timelineSVG(T.ev.map(([d, t]) => [String(d), t])));
    const centuryAns = c => LA.text(ordinal(c), [ordinal(c), `${ordinal(c)} century`, ORD[c], `${ORD[c]} century`, `the ${ordinal(c)} century`, `the ${ORD[c]} century`]);
    const quote = s => `“${s}”`;
    function timelineItem(rng, T, kind) {
        const ev = T.ev, n = ev.length, txt = i => ev[i][1];
        const kinds = ['before', 'after', 'first', 'range'];
        if (T.unit) kinds.push('between', 'between');
        if (T.unit === 'years' && ev.some(e => e[0] >= 1000)) kinds.push('century', 'century');
        kind = kind || rng.pick(kinds);
        if (kind === 'before' || kind === 'after') {
            const i = kind === 'before' ? rng.int(1, n - 1) : rng.int(0, n - 2), j = kind === 'before' ? i - 1 : i + 1, other = kind === 'before' ? i + 1 : i - 1;
            const wrong = [other >= 0 && other < n ? txt(other) : null, ...rng.shuffle(ev.map((e, k) => k).filter(k => k !== i && k !== j && k !== other)).map(txt)].filter(Boolean).slice(0, 3);
            return { q: `What happened ${kind === 'before' ? 'just before' : 'right after'} ${quote(txt(i))}?`, ans: LA.mc(rng, txt(j), wrong), hint: `Find ${quote(txt(i))} on the timeline. Earlier events are to the LEFT; later events are to the RIGHT.`, sol: `${quote(txt(i))} is at ${ev[i][0]}. The event just ${kind === 'before' ? 'to its left' : 'to its right'} is <b>${txt(j)}</b> (${ev[j][0]}).` };
        }
        if (kind === 'first') {
            const pick = rng.sample(ev.map((e, k) => k), 3).sort((a, b) => a - b);
            return { q: 'Which of these happened first?', ans: LA.mc(rng, txt(pick[0]), pick.slice(1).map(txt)), hint: 'Find all three on the timeline. The one farthest to the left happened first.', sol: `${pick.map(k => `${txt(k)} (${ev[k][0]})`).join(', ')}. The earliest is <b>${txt(pick[0])}</b>.` };
        }
        if (kind === 'range') {
            const i = rng.int(1, n - 2), d = ev.map(e => tlNum(e[0])), lab = v => typeof ev[0][0] === 'number' ? String(v) : String(ev[0][0]).replace(/\d+/, v);
            if (T.unit === null) return timelineItem(rng, T, rng.pick(['before', 'after', 'first']));
            let lo = Math.ceil((d[i - 1] + 1) / 10) * 10, hi = Math.floor((d[i + 1] - 1) / 10) * 10;
            if (!(lo < d[i])) lo = d[i - 1] + 1;
            if (!(hi > d[i])) hi = d[i + 1] - 1;
            if (!(lo < d[i] && hi > d[i])) return timelineItem(rng, T, 'first');
            return { q: `Which event happened between ${lab(lo)} and ${lab(hi)}?`, ans: LA.mc(rng, txt(i), rng.sample(ev.map((e, k) => k).filter(k => k !== i), 3).map(txt)), hint: `Find ${lab(lo)} and ${lab(hi)} on the timeline. Which dot falls in between?`, sol: `Only ${ev[i][0]} is between ${lab(lo)} and ${lab(hi)}: <b>${txt(i)}</b>.` };
        }
        if (kind === 'between') {
            const [a, b] = rng.sample(ev.map((e, k) => k), 2).sort((x, y) => x - y), gap = tlNum(ev[b][0]) - tlNum(ev[a][0]);
            return { q: `How many ${T.unit} passed between ${quote(txt(a))} and ${quote(txt(b))}?`, ans: num(gap, [T.unit, T.unit.replace(/s$/, '')]), hint: 'Find both dates on the timeline. Subtract the earlier one from the later one.', sol: `${tlNum(ev[b][0])} − ${tlNum(ev[a][0])} = <b>${gap}</b> ${T.unit}.` };
        }
        // century
        const i = rng.pick(ev.map((e, k) => k).filter(k => ev[k][0] >= 1000)), y = ev[i][0], c = centuryOf(y);
        return { q: `In which century did ${quote(txt(i))} happen? (Write it like this: 15th)`, ans: centuryAns(c), hint: 'Century rule: the years 1801–1900 are the 19th century. Add one to the hundreds.', sol: y % 100 === 0 ? `${y} is the LAST year of the <b>${ordinal(c)} century</b> (${(c - 1) * 100 + 1}–${c * 100}).` : `${y} is in the ${String(y).slice(0, -2)}00s, and ${String(y).slice(0, -2)} + 1 = ${c}: the <b>${ordinal(c)} century</b>.` };
    }

    // ════════════════════════════════════════════════════════════════════
    // Hand-written items: ['mc', q, a, wrong, hint, sol] · ['num', q, n, units, hint, sol] · ['money', q, n, hint, sol]
    // ['text', q, display, accept, hint, sol] · ['time', q, minutes, hint, sol] · ['dur', q, minutes, hint, sol]
    // ['where', q, 0|1|2, hint, sol] · ['yn', q, bool, hint, sol] · ['open', q, sample, checklist, hint, sol, lines]
    // ════════════════════════════════════════════════════════════════════
    const WHERE = ['In the paragraphs only', 'In the graphic only', 'You need both'];
    function mk(rng, x) {
        const [t, q] = x;
        switch (t) {
            case 'mc': return { q, ans: LA.mc(rng, x[2], x[3]), hint: x[4], sol: x[5] };
            case 'num': return { q, ans: num(x[2], x[3]), hint: x[4], sol: x[5] };
            case 'money': return { q, ans: money(x[2]), hint: x[3], sol: x[4] };
            case 'text': return { q, ans: LA.text(x[2], x[3]), hint: x[4], sol: x[5] };
            case 'time': return { q, ans: timeAns(x[2]), hint: x[3], sol: x[4] };
            case 'dur': return { q, ans: durAns(x[2]), hint: x[3], sol: x[4] };
            case 'where': return { q, ans: LA.mc(null, WHERE[x[2]], WHERE, { keepOrder: true }), hint: x[3], sol: x[4] };
            case 'yn': return { q, ans: yn(x[2]), hint: x[3], sol: x[4] };
            case 'open': return { q, ans: LA.open(x[2], x[3], { lines: x[6] || 3 }), hint: x[4], sol: x[5] };
        }
        throw new Error('unknown item type ' + t);
    }
    const paras = ps => ps.map((p, i) => `<p><span class="pn">${i + 1}</span> ${p}</p>`).join('');
