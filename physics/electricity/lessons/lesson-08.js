/* Electricity · Lesson 8: Combination Circuits & Kirchhoff's Laws */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const { INK, ACCENT } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const nf = x => EL.fmt(x);
    const tx = x => EL.fmt(x).replace(/,/g, '{,}');
    const r6 = x => CA.round(x, 6);
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    const sum = a => a.reduce((s, x) => s + x, 0);
    const A = (v, unit) => (isInt(v) ? CA.num(Math.round(v), unit) : Math.abs(v) < 1 ? EL.ans(r6(v), unit, 0.01) : CA.num(r6(v), unit));
    const SUB = '₀₁₂₃₄₅₆₇₈₉';
    const sub = k => String(k).split('').map(d => SUB[d]).join('');
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** a/b as TeX, a small fraction when it is not whole. */
    const show = x => tx(r6(x));

    // ── Series–parallel networks ─────────────────────────────────────────
    // A network is a leaf { r } (a resistor), a series group { s: [...] } or a parallel group { p: [...] }.
    const Rs = r => ({ r }), S = (...c) => ({ s: c }), P = (...c) => ({ p: c });
    const req = n => (n.r != null ? n.r : n.s ? sum(n.s.map(req)) : 1 / sum(n.p.map(c => 1 / req(c))));
    const leaves = (n, out = []) => { if (n.r != null) out.push(n); else (n.s || n.p).forEach(c => leaves(c, out)); return out; };
    /** Name the resistors R1, R2, … in reading order and give every part its current and voltage for a supply V. */
    function analyse(net, V) {
        leaves(net).forEach((l, i) => { l.k = i + 1; });
        const go = (n, I) => { n.I = I; n.V = I * req(n); if (n.s) n.s.forEach(c => go(c, I)); if (n.p) n.p.forEach(c => go(c, n.V / req(c))); };
        go(net, V / req(net));
        return net;
    }
    // TeX names of the resistors in a part: R_1, (R_2+R_3)\parallel R_4 …
    const texName = (n, top = true) => {
        if (n.r != null) return `R_{${n.k}}`;
        const inner = n.s ? n.s.map(c => texName(c, false)).join('+') : n.p.map(c => texName(c, false)).join(R`\parallel `);
        return top ? inner : `(${inner})`;
    };
    /** The reduction steps, innermost first: one sentence per group. */
    function reduceSteps(n, out = []) {
        if (n.r != null) return out;
        (n.s || n.p).forEach(c => reduceSteps(c, out));
        const vals = (n.s || n.p).map(c => req(c));
        if (n.s) out.push(R`\(${texName(n)}=${vals.map(show).join('+')}=${show(req(n))}\ \Omega\)`);
        else if (vals.length === 2) out.push(R`\(${texName(n)}=\frac{${show(vals[0])}\times${show(vals[1])}}{${show(vals[0])}+${show(vals[1])}}=${show(req(n))}\ \Omega\)`);
        else out.push(R`\(${texName(n)}:\ \frac{1}{R}=${vals.map(v => R`\frac{1}{${show(v)}}`).join('+')}\), so \(R=${show(req(n))}\ \Omega\)`);
        return out;
    }
    /** Path from the whole network down to a leaf: describe how its current and voltage follow. */
    function pathSteps(net, leaf) {
        const steps = [];
        const walk = n => {
            if (n === leaf) return true;
            if (n.r != null) return false;
            for (const c of n.s || n.p) {
                if (walk(c)) {
                    if (n.p && c !== leaf) steps.unshift(R`the ${show(n.V)} V across \(${texName(n)}\) drives \(\frac{${show(n.V)}}{${show(req(c))}}=${show(c.I)}\) A through \(${texName(c)}\)`);
                    else if (n.p) steps.unshift(R`the ${show(n.V)} V across \(${texName(n)}\) is also across \(R_{${leaf.k}}\)`);
                    else if (c.r == null || c === leaf) steps.unshift(R`\(${texName(c)}\) carries ${show(c.I)} A, so its voltage is \(${show(c.I)}\times${show(req(c))}=${show(c.V)}\) V`);
                    return true;
                }
            }
            return false;
        };
        walk(net);
        return steps;
    }

    // Layout and drawing of a network along a horizontal wire.
    const LW = 62;
    function lay(n) {
        if (n.r != null) return (n.L = { w: LW, a: 20, b: 8 });
        if (n.s) { const ks = n.s.map(lay); return (n.L = { w: sum(ks.map(k => k.w)), a: Math.max(...ks.map(k => k.a)), b: Math.max(...ks.map(k => k.b)) }); }
        const ks = n.p.map(lay), off = [0];
        for (let i = 1; i < ks.length; i++) off.push(off[i - 1] + ks[i - 1].b + ks[i].a + 10);
        n.off = off;
        return (n.L = { w: Math.max(...ks.map(k => k.w)) + 32, a: ks[0].a, b: off[off.length - 1] + ks[ks.length - 1].b });
    }
    const label = n => `R${sub(n.k)} = ${nf(n.r)} Ω`;
    function draw(n, x, y, labels) {
        if (n.r != null) return F.line(x, y, x + 11, y) + EL.part('resistor', x + LW / 2, y) + F.line(x + LW - 11, y, x + LW, y) + F.text(x + LW / 2, y - 12, labels(n), { size: 11 });
        if (n.s) { let s = '', cx = x; n.s.forEach(c => { s += draw(c, cx, y, labels); cx += c.L.w; }); return s; }
        const xL = x + 10, xR = x + n.L.w - 10, last = n.off[n.off.length - 1];
        let s = F.line(x, y, xL, y) + F.line(xR, y, x + n.L.w, y) + F.line(xL, y, xL, y + last) + F.line(xR, y, xR, y + last);
        n.p.forEach((c, i) => {
            const yy = y + n.off[i], bx = xL + (xR - xL - c.L.w) / 2;
            s += F.line(xL, yy, bx, yy) + F.line(bx + c.L.w, yy, xR, yy) + draw(c, bx, yy, labels);
            if (i < n.p.length - 1) s += F.dot(xL, yy) + F.dot(xR, yy);
        });
        return s;
    }
    /** The network on the top wire of a loop, battery (+ at the top) on the left side. */
    function netFig(net, V, labels = label) {
        lay(net);
        const { w, a, b } = net.L, x0 = 46, y0 = a + 10, xs = x0 + 12, x1 = xs + w + 12, yB = y0 + Math.max(b + 24, 76), ym = (y0 + yB) / 2;
        let s = F.line(x0, y0, xs, y0) + draw(net, xs, y0, labels) + F.line(xs + w, y0, x1, y0) + F.line(x1, y0, x1, yB) + F.line(x1, yB, x0, yB);
        s += F.line(x0, y0, x0, ym - 20) + EL.part('battery', x0, ym, 270) + F.line(x0, ym + 20, x0, yB) + F.text(x0 - 16, ym + 4, `${nf(V)} V`, { anchor: 'end', size: 12 });
        return F.svg(x1 + 10, yB + 10, s, { label: 'combination circuit' });
    }

    // Topologies (reading order of resistors = R1, R2, …).
    const TOPO = {
        a: v => S(Rs(v[0]), P(Rs(v[1]), Rs(v[2]))),
        b: v => P(S(Rs(v[0]), Rs(v[1])), Rs(v[2])),
        c: v => S(P(Rs(v[0]), Rs(v[1])), P(Rs(v[2]), Rs(v[3]))),
        d: v => S(Rs(v[0]), P(Rs(v[1]), Rs(v[2])), Rs(v[3])),
        e: v => P(S(Rs(v[0]), Rs(v[1])), S(Rs(v[2]), Rs(v[3]))),
        f: v => S(Rs(v[0]), P(Rs(v[1]), Rs(v[2]), Rs(v[3]))),
        g: v => S(P(Rs(v[0]), Rs(v[1])), Rs(v[2])),
        h: v => S(Rs(v[0]), P(S(Rs(v[1]), Rs(v[2])), Rs(v[3]))),
        i: v => P(Rs(v[0]), S(Rs(v[1]), P(Rs(v[2]), Rs(v[3])))),
        j: v => S(P(S(Rs(v[0]), Rs(v[1])), Rs(v[2])), Rs(v[3])),
    };
    const NV = { a: 3, b: 3, c: 4, d: 4, e: 4, f: 4, g: 3, h: 4, i: 4, j: 4 };
    const VALS = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 60];
    const CUR = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6];
    const clean = x => x > 1e-9 && isInt(x * 100);
    /**
     * A random network of one of the topologies with a nice total resistance, a battery voltage
     * that gives a nice total current, and nice currents and voltages in every resistor.
     */
    function randomNet(rng, topos) {
        for (;;) {
            const t = rng.pick(topos), v = Array.from({ length: NV[t] }, () => rng.pick(VALS));
            const net = TOPO[t](v), Rt = req(net);
            if (!isInt(Rt * 2) || Rt > 60) continue;
            const I = rng.pick(CUR), V = r6(I * Rt);
            if (!isInt(V) || V > 60 || V < 3) continue;
            analyse(net, V);
            if (!leaves(net).every(l => clean(l.I) && clean(l.V))) continue;
            return { net, V, t, Rt, I };
        }
    }
    const netChk = (net, V) => ({ V, leaves: leaves(net).map(l => ({ k: l.k, r: l.r })), struct: JSON.stringify(net, (k, x) => (['L', 'off', 'I', 'V', 'k'].includes(k) ? undefined : x)) });

    // ── Branch circuits for Kirchhoff (vertical branches between two rails) ──
    // A branch is a list of parts top→bottom: { t: 'battery', E, up } (+ at the top if up) or { t: 'resistor', r, name }.
    function branchFig(brs, opt = {}) {
        const n = brs.length, gap = n === 3 ? 96 : 130, x0 = 40, y0 = 18, maxP = Math.max(...brs.map(b => b.length)), y1 = y0 + Math.max(130, 56 * maxP + 20);
        const xs = brs.map((_, i) => x0 + gap * i);
        let s = F.line(xs[0], y0, xs[n - 1], y0) + F.line(xs[0], y1, xs[n - 1], y1);
        brs.forEach((b, i) => {
            const x = xs[i], ps = b.map((_, k) => y0 + (y1 - y0) * (k + 1) / (b.length + 1));
            let cur = y0;
            b.forEach((p, k) => {
                s += F.line(x, cur, x, ps[k] - 20);
                cur = ps[k] + 20;
                if (p.t === 'battery') {
                    s += EL.part('battery', x, ps[k], p.up ? 270 : 90) + F.text(x + 17, ps[k] + 4, p.label, { anchor: 'start', size: 12 });
                } else s += EL.part('resistor', x, ps[k], 90) + F.text(x + 14, ps[k] + 4, p.label, { anchor: 'start', size: 12 });
            });
            s += F.line(x, cur, x, y1);
            if (i > 0 && i < n - 1) s += F.dot(x, y0) + F.dot(x, y1);
        });
        if (opt.nodes) s += F.text(xs[0] + gap / 2, y0 - 5, 'X', { size: 11, bold: true, fill: ACCENT }) + F.text(xs[0] + gap / 2, y1 + 14, 'Y', { size: 11, bold: true, fill: ACCENT });
        const widest = Math.max(...brs[n - 1].map(p => p.label.length));
        return F.svg(xs[n - 1] + 22 + widest * 6.6, y1 + (opt.nodes ? 20 : 12), s, { label: 'circuit with branches' });
    }
    /** Node voltage of the top rail (bottom = 0) and the upward current in each branch. */
    function solveBranches(brs) {
        const emf = b => sum(b.filter(p => p.t === 'battery').map(p => (p.up ? p.E : -p.E)));
        const res = b => sum(b.filter(p => p.t === 'resistor').map(p => p.r));
        const Vt = sum(brs.map(b => emf(b) / res(b))) / sum(brs.map(b => 1 / res(b)));
        return { Vt, I: brs.map(b => (emf(b) - Vt) / res(b)) };
    }

    // ── Voltage divider figure ───────────────────────────────────────────
    function dividerFig(Vin, l1, l2, opt = {}) {
        const x0 = 40, x1 = 150, y0 = 18, y1 = 178, ym = (y0 + y1) / 2, yr1 = y0 + (y1 - y0) / 4, yr2 = y0 + 3 * (y1 - y0) / 4, xt = opt.load ? 262 : 222;
        let s = F.line(x0, y0, x1, y0) + F.line(x0, y1, xt, y1) + F.line(x0, y0, x0, ym - 20) + EL.part('battery', x0, ym, 270) + F.line(x0, ym + 20, x0, y1);
        s += F.text(x0 - 16, ym + 4, Vin, { anchor: 'end', size: 12 });
        s += F.line(x1, y0, x1, yr1 - 20) + EL.part('resistor', x1, yr1, 90) + F.line(x1, yr1 + 20, x1, yr2 - 20) + EL.part('resistor', x1, yr2, 90) + F.line(x1, yr2 + 20, x1, y1);
        s += F.text(x1 - 14, yr1 + 4, l1, { anchor: 'end', size: 12 }) + F.text(x1 - 14, yr2 + 4, l2, { anchor: 'end', size: 12 });
        s += F.line(x1, ym, xt - 3, ym) + F.dot(x1, ym) + F.circle(xt, ym, 3, { fill: '#fff' }) + F.circle(xt, y1, 3, { fill: '#fff' });
        if (opt.load) {
            const xl = 205;
            s += F.line(xl, ym, xl, yr2 - 20) + EL.part('resistor', xl, yr2, 90) + F.line(xl, yr2 + 20, xl, y1) + F.dot(xl, ym) + F.dot(xl, y1) + F.text(xl + 14, yr2 + 4, opt.load, { anchor: 'start', size: 12 });
        }
        s += F.line(xt, ym + 8, xt, y1 - 8, { dash: '3 3', stroke: ACCENT, width: 1 }) + F.text(xt + 8, yr2 + 4, opt.out || 'Vout', { anchor: 'start', size: 12, fill: ACCENT, bold: true });
        return F.svg(xt + 14 + 7.2 * (opt.out || 'Vout').length, y1 + 12, s, { label: 'voltage divider' });
    }

    // ── Junction figure ──────────────────────────────────────────────────
    /** wires: [{ ang, inward, label }] around a junction point. */
    function junctionFig(wires) {
        const cx = 140, cy = 92, L = 60;
        let s = '';
        wires.forEach(w => {
            const [ex, ey] = F.polar(cx, cy, L, w.ang), [mx, my] = F.polar(cx, cy, L * 0.55, w.ang);
            s += F.line(cx, cy, ex, ey, { width: 2 });
            const dir = w.inward ? w.ang + 180 : w.ang, a = dir * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a);
            const tip = [mx + ux * 7, my + uy * 7], b1 = [mx - ux * 5 - uy * 6, my - uy * 5 + ux * 6], b2 = [mx - ux * 5 + uy * 6, my - uy * 5 - ux * 6];
            s += F.poly([tip, b1, b2], { fill: w.unknown ? ACCENT : INK, stroke: 'none' });
            const c = Math.cos(w.ang * Math.PI / 180), sn = Math.sin(w.ang * Math.PI / 180);
            const [lx, ly] = F.polar(cx, cy, L + 10, w.ang);
            s += F.text(lx, ly + 4 + (sn > 0.5 ? -4 : sn < -0.5 ? 8 : 0), w.label, { anchor: Math.abs(c) < 0.35 ? 'middle' : c > 0 ? 'start' : 'end', size: 12, fill: w.unknown ? ACCENT : INK, bold: !!w.unknown });
        });
        s += F.dot(cx, cy, { r: 4.5 });
        return F.svg(290, 184, s, { label: 'junction' });
    }

    // ── Tutorial figures ─────────────────────────────────────────────────
    const exNet = analyse(TOPO.a([4, 6, 3]), 12);
    const step2 = analyse(S(Rs(4), Rs(2)), 12);
    const step2Fig = netFig(step2, 12, n => (n.k === 1 ? 'R₁ = 4 Ω' : 'R₂₃ = 2 Ω'));
    const step3Fig = netFig(analyse(Rs(6), 12), 12, () => 'R total = 6 Ω');
    const exNetB = analyse(TOPO.b([2, 4, 3]), 6);
    const twoLoop = [
        [{ t: 'battery', E: 6, up: true, label: 'E₁ = 6 V' }, { t: 'resistor', r: 1, label: 'R₁ = 1 Ω' }],
        [{ t: 'resistor', r: 4, label: 'R₃ = 4 Ω' }],
        [{ t: 'battery', E: 2, up: true, label: 'E₂ = 2 V' }, { t: 'resistor', r: 2, label: 'R₂ = 2 Ω' }],
    ];
    const twoSol = solveBranches(twoLoop);

    const KITEMS = [
        ["Kirchhoff's junction rule is a consequence of…", 'conservation of charge', ['conservation of energy', "Ohm's law", 'conservation of momentum']],
        ["Kirchhoff's loop rule is a consequence of…", 'conservation of energy', ['conservation of charge', "Ohm's law", 'the law of gravity']],
        ['Going around any closed loop of a circuit and adding up all the voltage rises and drops gives…', 'zero', ['the battery voltage', 'the total resistance', 'the total current']],
        ['When you go through a resistor in the same direction as the current, the potential…', 'drops by IR', ['rises by IR', 'does not change', 'drops by I/R']],
        ['When you go through a battery from its − terminal to its + terminal, the potential…', 'rises by the battery voltage', ['drops by the battery voltage', 'does not change', 'rises by IR']],
        ['You guess a direction for a current and solve. The answer comes out as −2 A. This means…', 'the current is 2 A in the opposite direction', ['you made a mistake and must start again', 'no current flows', 'the current is 2 A in the direction you guessed']],
        ['At a junction, 5 A flows in along one wire and leaves along two wires. One of them carries 2 A. The other carries…', '3 A', ['7 A', '5 A', '2.5 A']],
        ['Two resistors are in series inside a larger network. What do they always share?', 'the same current', ['the same voltage', 'the same power', 'the same resistance']],
        ['Two resistors are connected between the same two junctions. What do they always share?', 'the same voltage', ['the same current', 'the same power', 'nothing']],
        ['In a voltage divider, making the bottom resistor R₂ bigger (R₁ the same) makes Vout across R₂…', 'larger', ['smaller', 'stay the same', 'drop to zero']],
        ['A voltage divider is made of two equal resistors across a 9 V battery. The voltage across each resistor is…', '4.5 V', ['9 V', '18 V', '3 V']],
        ['Why is current not "used up" as it goes round a circuit?', 'charge is conserved: every coulomb that goes in must come out', ['the battery makes new charge as it goes', 'resistors give charge back', 'current is used up, a little in each resistor']],
        ['Connecting a load (a device) across the output of a voltage divider makes the output voltage…', 'drop, because the load is in parallel with R₂', ['rise, because there is more current', 'stay exactly the same', 'reverse']],
        ['Adding another resistor in parallel with part of a network makes the total resistance…', 'smaller', ['larger', 'stay the same', 'zero']],
    ];

    CA.register({
        id: 8,

        tutorial: [
            {
                h: 'Circuits that are both series and parallel',
                html: R`
                <p>Real circuits are rarely <em>only</em> series or <em>only</em> parallel. Car headlights sit in parallel, but the
                   switch and fuse feeding them are in series with the pair. A dimmer is in series with a group of bulbs. These are
                   <strong>combination</strong> (series–parallel) circuits.</p>
                <p>You already have all the tools — lessons 5 and 6:</p>
                <table>
                    <tr><th></th><th>Series</th><th>Parallel</th></tr>
                    <tr><td>Current</td><td>the same through each</td><td>splits: \(I=I_1+I_2+\dots\)</td></tr>
                    <tr><td>Voltage</td><td>shared: \(V=V_1+V_2+\dots\)</td><td>the same across each</td></tr>
                    <tr><td>Resistance</td><td>\(R=R_1+R_2+\dots\)</td><td>\(\frac{1}{R}=\frac{1}{R_1}+\frac{1}{R_2}+\dots\); for two: \(\frac{R_1R_2}{R_1+R_2}\)</td></tr>
                </table>
                <p>The trick is to spot which resistors are <em>truly</em> in series (one after another with <strong>no junction
                   between them</strong>) and which are truly in parallel (connected between the <strong>same two junctions</strong>).</p>
                ${F.row(netFig(exNet, 12))}
                <p>Here \(R_2\) and \(R_3\) join at both ends, so they are in parallel. \(R_1\) is in series with that whole
                   <em>pair</em> — not with \(R_2\) alone, because the current splits after \(R_1\).</p>
                <div class="ca-key"><strong>Key idea.</strong> Series = same current, nothing branches off in between.
                   Parallel = same two end points, so the same voltage.</div>`,
            },
            {
                h: 'Step 1: reduce the network to one resistor',
                html: R`
                <p>Work from the <strong>inside out</strong>, like peeling an onion. Find a group that is purely series or purely
                   parallel, replace it with one equivalent resistor, redraw, and repeat.</p>
                ${F.row(F.cap(netFig(exNet, 12), 'start'), F.cap(step2Fig, 'replace R₂ ∥ R₃'))}
                ${F.row(F.cap(step3Fig, 'one resistor'))}
                <ol>
                    <li>\(R_2\parallel R_3=\frac{6\times3}{6+3}=\frac{18}{9}=2\ \Omega\).</li>
                    <li>That 2 Ω is in series with \(R_1\): \(R_{\text{total}}=4+2=6\ \Omega\).</li>
                </ol>
                <div class="ca-tip"><strong>Quick checks.</strong> Two <em>equal</em> resistors in parallel give half of one
                   (6 Ω ∥ 6 Ω = 3 Ω). A parallel group is always <em>smaller</em> than its smallest member. Adding a resistor in
                   series always makes the total bigger.</div>
                <div class="ca-warn"><strong>Don't add across a junction.</strong> \(4+6+3=13\ \Omega\) is wrong: that would only be right if all
                   three were in one line with nothing branching off.</div>`,
            },
            {
                h: 'Step 2: work back out to every current and voltage',
                html: R`
                <p>Now run the film backwards. Start with the whole circuit and move inward, using \(V=IR\) on each piece.</p>
                <ol>
                    <li>Total current from the 12 V battery: \(I=\frac{V}{R_{\text{total}}}=\frac{12}{6}=2\) A. All of it goes through \(R_1\).</li>
                    <li>Voltage across \(R_1\): \(V_1=2\times4=8\) V.</li>
                    <li>The parallel pair gets what is left: \(12-8=4\) V (or \(2\ \text{A}\times2\ \Omega=4\) V). Both \(R_2\) and \(R_3\) have 4 V.</li>
                    <li>Branch currents: \(I_2=\frac{4}{6}=\frac23\approx0.67\) A and \(I_3=\frac43\approx1.33\) A.</li>
                </ol>
                <table>
                    <tr><th>Resistor</th><th>\(R\)</th><th>\(I\)</th><th>\(V\)</th></tr>
                    <tr><td>\(R_1\)</td><td>4 Ω</td><td>2 A</td><td>8 V</td></tr>
                    <tr><td>\(R_2\)</td><td>6 Ω</td><td>0.67 A</td><td>4 V</td></tr>
                    <tr><td>\(R_3\)</td><td>3 Ω</td><td>1.33 A</td><td>4 V</td></tr>
                </table>
                <p><strong>Check:</strong> the branch currents add back to the total, \(\frac23+\frac43=2\) A ✓, and the voltages along any path
                   from + to − add to 12 V: \(8+4=12\) ✓.</p>
                <div class="ca-key"><strong>Key idea.</strong> The bigger share of a split current takes the <em>easier</em> path:
                   the 3 Ω branch carries twice the current of the 6 Ω branch.</div>`,
            },
            {
                h: "Kirchhoff's junction rule",
                html: R`
                <p>In 1845 Gustav Kirchhoff, a 21-year-old student, wrote down two rules that work for <em>every</em> circuit — even
                   ones that can't be reduced to series and parallel. The first is about junctions (points where wires meet):</p>
                <div class="ca-formula">\[ \text{total current into a junction} = \text{total current out of it} \]</div>
                ${F.row(junctionFig([{ ang: 180, inward: true, label: '5 A' }, { ang: 90, inward: true, label: '2 A' }, { ang: 20, inward: false, label: '4 A' }, { ang: -60, inward: false, label: 'I = ?', unknown: true }]))}
                <p>In: \(5+2=7\) A. Out: \(4+I\). So \(I=3\) A.</p>
                <p><strong>Why?</strong> Charge cannot pile up at a point or vanish. It's like a road intersection: every car that
                   drives in must drive out. Or like water pipes: the water flowing in each second equals the water flowing out.</p>
                <div class="ca-tip">Ammeters in a parallel circuit show this: the main-line ammeter reads the sum of the branch ammeters.</div>
                <div class="ca-warn"><strong>Look at the arrows,</strong> not just the numbers. A current pointing <em>out of</em> the
                   junction goes on the "out" side even if it is drawn on the left.</div>`,
            },
            {
                h: "Kirchhoff's loop rule",
                html: R`
                <p>The second rule is about loops. Think of electric potential as <em>height</em> on a hill. If you walk around any
                   closed path and come back to where you started, you are at the same height: all the ups and downs cancel.</p>
                <div class="ca-formula">\[ \text{around any closed loop:}\qquad \sum \text{rises} = \sum \text{drops} \]</div>
                <p>Equivalently: add up every change in potential around the loop (rises positive, drops negative) and the total is zero.</p>
                <p>The rises come from batteries; the drops come from resistors. This is <strong>conservation of energy</strong>:
                   each coulomb gains energy in the battery and gives the same amount away in the resistors.</p>
                <p><strong>Sign rules</strong> (pick a direction to walk around the loop):</p>
                <table>
                    <tr><th>You walk through…</th><th>Change in potential</th></tr>
                    <tr><td>a battery from − to + (short plate to long plate)</td><td>\(+E\) (a rise)</td></tr>
                    <tr><td>a battery from + to −</td><td>\(-E\) (a drop)</td></tr>
                    <tr><td>a resistor in the same direction as the current</td><td>\(-IR\) (a drop)</td></tr>
                    <tr><td>a resistor against the current</td><td>\(+IR\) (a rise)</td></tr>
                </table>
                <p><strong>Example.</strong> A single loop has a 12 V battery and a 9 V battery facing <em>opposite</em> ways, with 2 Ω and 1 Ω
                   resistors. Walking with the current (out of the 12 V battery's + side): \(+12-9-2I-1I=0\), so \(I=\frac{3}{3}=1\) A.
                   If the batteries faced the <em>same</em> way: \(+12+9-3I=0\), \(I=7\) A.</p>
                <div class="ca-key"><strong>Key idea.</strong> If you don't know which way a current flows, guess. If your answer comes out
                   negative, the current simply flows the other way — the size is still right.</div>`,
            },
            {
                h: 'Voltage dividers',
                html: R`
                <p>Two resistors in series share the supply voltage in proportion to their resistances. Taking the voltage across one
                   of them gives a smaller, chosen voltage — a <strong>voltage divider</strong>.</p>
                ${F.row(dividerFig('12 V', 'R₁ = 8 kΩ', 'R₂ = 4 kΩ'))}
                <p>The same current \(I=\frac{V_{in}}{R_1+R_2}\) flows through both, so the voltage across \(R_2\) is \(IR_2\):</p>
                <div class="ca-formula">\[ V_{out} = V_{in}\times\frac{R_2}{R_1+R_2} \]</div>
                <p>Here \(V_{out}=12\times\frac{4}{8+4}=4\) V. Notice that only the <em>ratio</em> matters: 8 Ω and 4 Ω, or 8 MΩ and 4 MΩ, give
                   the same 4 V.</p>
                <p><strong>Designing one.</strong> To get 3 V from a 9 V battery with \(R_1=10\) kΩ: \(V_{out}\) is \(\frac13\) of \(V_{in}\), so
                   \(R_2\) must be \(\frac13\) of the total, i.e. half of \(R_1\): \(R_2=5\) kΩ. In general \(\frac{R_2}{R_1}=\frac{V_{out}}{V_{in}-V_{out}}\).</p>
                <p><strong>Where you meet them:</strong> volume knobs (a potentiometer is an adjustable divider), light sensors and
                   thermostats (lesson 15), and reading a battery level in a phone.</p>
                <div class="ca-warn"><strong>Loading.</strong> If you connect a device across \(R_2\), it is in parallel with \(R_2\), which
                   lowers the bottom resistance and so lowers \(V_{out}\). Work out \(R_2\parallel R_{load}\) first, then use the divider formula.</div>`,
            },
            {
                h: 'Two loops, two batteries',
                html: R`
                <p>Some circuits can't be simplified with series and parallel rules — for example, two batteries in different branches.
                   Kirchhoff's rules solve them.</p>
                ${F.row(branchFig(twoLoop, { nodes: true }))}
                <p><strong>Method.</strong> Label a current in each branch with a guessed direction. Here: \(I_1\) up through \(E_1\),
                   \(I_2\) up through \(E_2\), and \(I_3\) down through \(R_3\).</p>
                <ol>
                    <li><strong>Junction X:</strong> \(I_1+I_2=I_3\).</li>
                    <li><strong>Left loop</strong> (up the left branch, down the middle): \(+6-1\cdot I_1-4I_3=0\).</li>
                    <li><strong>Right loop</strong> (up the right branch, down the middle): \(+2-2I_2-4I_3=0\).</li>
                    <li>Substitute \(I_3=I_1+I_2\): \(5I_1+4I_2=6\) and \(4I_1+6I_2=2\). Solving: \(I_1=${tx(twoSol.I[0])}\) A,
                        \(I_2=${tx(twoSol.I[2])}\) A, \(I_3=${tx(-twoSol.I[1])}\) A.</li>
                </ol>
                <p>\(I_2\) is negative, so 1 A really flows <em>down</em> through the 2 V battery — into its + terminal. The 6 V battery is
                   <em>charging</em> the 2 V battery! Check the right loop: \(2-2(-1)-4(1)=0\) ✓.</p>
                <div class="ca-tip"><strong>Shortcut: the node method.</strong> Call the voltage of the top wire \(V\) (bottom = 0). The current
                   up each branch is (battery voltage − \(V\)) ÷ resistance, and they must add to zero:
                   \(\frac{6-V}{1}+\frac{0-V}{4}+\frac{2-V}{2}=0\) gives \(V=${tx(twoSol.Vt)}\) V, so \(I_3=\frac{${tx(twoSol.Vt)}}{4}=${tx(twoSol.Vt / 4)}\) A.</div>
                <div class="ca-warn">Each loop equation must go <em>all the way around</em> a closed path and back to its start. Count every battery
                   and every resistor on that path exactly once.</div>`,
            },
        ],

        summary: [
            { topic: 'Reduce', points: [
                'Series: nothing branches off between them. Parallel: same two junctions.',
                R`Replace innermost groups first: \(R_1+R_2\) or \(\frac{R_1R_2}{R_1+R_2}\).`,
            ] },
            { topic: 'Work back out', points: [
                R`\(I_{total}=V/R_{total}\); then \(V=IR\) piece by piece.`,
                'Check: branch currents add up; voltages along a path add to the supply.',
            ] },
            { topic: 'Kirchhoff', points: [
                'Junction rule: current in = current out (charge is conserved).',
                'Loop rule: rises = drops around any loop (energy is conserved).',
                R`Battery − to +: \(+E\). Resistor with the current: \(-IR\). Negative answer = other direction.`,
            ] },
            { topic: 'Dividers', points: [
                R`\(V_{out}=V_{in}\frac{R_2}{R_1+R_2}\); only the ratio matters.`,
                R`A load in parallel with \(R_2\) lowers \(V_{out}\).`,
            ] },
        ],

        examples: [
            {
                title: 'Total resistance',
                q: R`Find the total resistance of the circuit.`,
                fig: netFig(analyse(TOPO.d([2, 12, 6, 3]), 18), 18),
                steps: [
                    R`\(R_2\) and \(R_3\) are between the same two junctions, so they are in parallel: \(\frac{12\times6}{12+6}=\frac{72}{18}=4\ \Omega\).`,
                    R`Now \(R_1\), that 4 Ω and \(R_4\) are in one line: \(2+4+3=9\ \Omega\).`,
                ],
                answer: '9 Ω',
            },
            {
                title: 'Every current and voltage',
                q: R`For the same circuit with its 18 V battery, find the total current, the voltage across the parallel pair, and the current through \(R_3\).`,
                fig: netFig(analyse(TOPO.d([2, 12, 6, 3]), 18), 18),
                steps: [
                    R`\(I=\frac{18}{9}=2\) A from the battery, through \(R_1\) and \(R_4\).`,
                    R`The parallel pair (4 Ω) gets \(2\times4=8\) V. (Check: \(R_1\) has 4 V, \(R_4\) has 6 V, \(4+8+6=18\) ✓.)`,
                    R`\(I_3=\frac{8}{6}=\frac43\approx1.33\) A, and \(I_2=\frac{8}{12}=\frac23\approx0.67\) A; together 2 A ✓.`,
                ],
                answer: R`2 A; 8 V; \(\frac43\approx1.33\) A`,
            },
            {
                title: 'A series pair in parallel with a resistor',
                q: R`Find the current through \(R_3\) and through \(R_1\).`,
                fig: netFig(exNetB, 6),
                steps: [
                    R`The left branch \(R_1+R_2=2+4=6\ \Omega\). Both branches have the full 6 V across them.`,
                    R`\(I_3=\frac{6}{3}=2\) A.`,
                    R`\(I_1=\frac{6}{6}=1\) A (the same current flows through \(R_2\)). Total from the battery: 3 A.`,
                ],
                answer: R`\(I_3=2\) A, \(I_1=1\) A`,
            },
            {
                title: 'The junction rule',
                q: R`Find the current \(I\) at this junction, and say whether it flows in or out.`,
                fig: junctionFig([{ ang: 160, inward: true, label: '3.5 A' }, { ang: 60, inward: false, label: '1.2 A' }, { ang: 0, inward: true, label: '0.9 A' }, { ang: -100, inward: false, label: 'I', unknown: true }]),
                steps: [
                    R`Currents in: \(3.5+0.9=4.4\) A. Currents out (known): 1.2 A.`,
                    R`In = out: \(4.4=1.2+I\), so \(I=3.2\) A, flowing out (as drawn).`,
                ],
                answer: '3.2 A, out of the junction',
            },
            {
                title: 'Designing a voltage divider',
                q: R`You need 5 V from a 12 V supply. You have a 14 kΩ resistor for \(R_1\) (the top). What resistance \(R_2\) do you need?`,
                fig: dividerFig('12 V', 'R₁ = 14 kΩ', 'R₂ = ?', { out: 'Vout = 5 V' }),
                steps: [
                    R`\(R_1\) must take the rest of the voltage: \(12-5=7\) V. Same current through both, so voltages are in the ratio of resistances.`,
                    R`\(\frac{R_2}{R_1}=\frac{5}{7}\), so \(R_2=14\times\frac57=10\) kΩ.`,
                    R`Check: \(12\times\frac{10}{14+10}=12\times\frac{10}{24}=5\) V ✓.`,
                ],
                answer: '10 kΩ',
            },
            {
                title: 'Two batteries, two loops',
                q: R`In the circuit from the tutorial (E₁ = 6 V with R₁ = 1 Ω, R₃ = 4 Ω in the middle, E₂ = 2 V with R₂ = 2 Ω, both batteries with + at the top), what is the current through R₃?`,
                fig: branchFig(twoLoop),
                steps: [
                    R`Let \(V\) be the top wire's voltage (bottom = 0). Currents up the branches: \(\frac{6-V}{1}\), \(\frac{-V}{4}\), \(\frac{2-V}{2}\).`,
                    R`Junction rule: they add to 0. Multiply by 4: \(4(6-V)-V+2(2-V)=0\Rightarrow 28=7V\Rightarrow V=4\) V.`,
                    R`\(I_3=\frac{4}{4}=1\) A, downward through \(R_3\). (Left branch: \(6-4=2\) A up; right branch: \(\frac{2-4}{2}=-1\), i.e. 1 A down.)`,
                ],
                answer: '1 A',
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'junction-rule', name: 'The junction rule', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind <= 1) {
                        const n = rng.int(3, 5), angs = rng.pick([[180, 45, -45], [150, 30, -90], [200, 90, -20], [180, 90, 0, -90], [160, 60, -20, -110], [180, 110, 40, -30, -110], [210, 150, 60, 0, -70]].filter(a => a.length === n));
                        if (!angs) return this.gen(rng);
                        for (;;) {
                            const inward = angs.map(() => rng.bool()), vals = angs.map(() => rng.int(2, 60) / 10);
                            const u = rng.int(0, n - 1);
                            // unknown magnitude: in-sum = out-sum
                            const knownIn = sum(vals.filter((_, i) => i !== u && inward[i])), knownOut = sum(vals.filter((_, i) => i !== u && !inward[i]));
                            const x = r6(inward[u] ? knownOut - knownIn : knownIn - knownOut);
                            if (x < 0.2 || !inward.some(Boolean) || inward.every(Boolean)) continue;
                            const wires = angs.map((a, i) => ({ ang: a, inward: inward[i], label: i === u ? 'I = ?' : `${nf(vals[i])} A`, unknown: i === u }));
                            return mk(R`Currents meet at a junction as shown (arrows give the direction of each current). Find the current \(I\).`,
                                A(x, 'A'), R`In: ${inward.map((b, i) => (b ? (i === u ? 'I' : nf(vals[i])) : null)).filter(z => z != null).join(' + ')}. Out: ${inward.map((b, i) => (!b ? (i === u ? 'I' : nf(vals[i])) : null)).filter(z => z != null).join(' + ')}. In = out gives \(I=${tx(x)}\) A.`,
                                { kind: 'junction', wires: wires.map(w => ({ inward: w.inward, v: w.unknown ? null : vals[wires.indexOf(w)] })) }, junctionFig(wires));
                        }
                    }
                    const nb = rng.int(2, 3), br = Array.from({ length: nb }, () => rng.int(2, 30) / 10), tot = r6(sum(br)), u = rng.int(0, nb - 1);
                    const branches = br.map((b, i) => [{ t: 'bulb' }, { t: 'ammeter', label: i === u ? '?' : `${nf(b)} A` }]);
                    return mk(R`In this parallel circuit the main ammeter reads ${nf(tot)} A. The other ammeters read as shown. What does the ammeter marked ? read?`,
                        A(br[u], 'A'), R`The main current splits into the branches: \(${tx(tot)}-${br.filter((_, i) => i !== u).map(tx).join('-')}=${tx(br[u])}\) A.`,
                        { kind: 'ladder', tot, known: br.filter((_, i) => i !== u) },
                        EL.ladder({ source: [{ t: 'battery', label: '' }], main: [{ t: 'ammeter', label: `${nf(tot)} A` }], branches }));
                },
            },
            {
                id: 'loop-rule-series', name: 'The loop rule in one loop', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 1);
                    const V = rng.pick([6, 9, 12, 18, 24]), n = rng.int(2, 3);
                    let parts;
                    for (;;) { parts = Array.from({ length: n }, () => rng.int(5, V * 10 - 5) / 10); if (Math.abs(sum(parts) - V) < 1e-9) break; parts = parts.slice(0, n - 1); const last = r6(V - sum(parts)); if (last >= 0.5) { parts.push(last); break; } }
                    const u = rng.int(0, n - 1);
                    if (kind === 0) {
                        const top = parts.map((p, i) => ({ t: 'resistor', label: `R${sub(i + 1)}`, across: i === u ? `V${sub(i + 1)} = ?` : `${nf(p)} V` }));
                        return mk(R`A ${V} V battery is connected to ${n} resistors in series. The voltmeters show the voltage across each resistor. Find V${sub(u + 1)}.`,
                            A(parts[u], 'V'), R`Loop rule: the drops add up to the battery voltage. \(${V}-${parts.filter((_, i) => i !== u).map(tx).join('-')}=${tx(parts[u])}\) V.`,
                            { kind: 'loop', V, known: parts.filter((_, i) => i !== u) }, EL.loop({ top, bottom: [{ t: 'battery', label: `${V} V` }] }));
                    }
                    const names = rng.sample(['a bulb', 'a motor', 'a resistor', 'a buzzer', 'an LED with its resistor', 'a heating coil'], n);
                    const the = w => w.replace(/^an? /, 'the ');
                    return mk(R`A ${V} V battery, ${names.slice(0, -1).join(', ')} and ${names[n - 1]} are connected in one loop. ${names.map((w, i) => (i === u ? null : `The voltage across ${the(w)} is ${nf(parts[i])} V.`)).filter(Boolean).join(' ')} What is the voltage across ${the(names[u])}?`,
                        A(parts[u], 'V'), R`Around the loop, rises = drops: \(${V}=${parts.map((p, i) => (i === u ? 'V' : tx(p))).join('+')}\), so \(V=${tx(parts[u])}\) V.`,
                        { kind: 'loop', V, known: parts.filter((_, i) => i !== u) });
                },
            },
            {
                id: 'simple-combo-r', name: 'Total resistance: one pair', level: 1,
                gen(rng) {
                    for (;;) {
                        const t = rng.pick(['a', 'a', 'b', 'g']), r = rng.pick([2, 4, 6, 8, 10, 12, 20, 30]);
                        const v = t === 'b' ? (() => { const a = rng.pick([1, 2, 3, 4, 5, 6]); return [a, r - a > 0 ? r - a : 1, r]; })() : t === 'a' ? [rng.pick([1, 2, 3, 4, 5, 6, 10]), r, r] : [r, r, rng.pick([1, 2, 3, 4, 5, 6, 10])];
                        if (t === 'b' && v[0] + v[1] !== v[2]) continue;
                        const net = analyse(TOPO[t](v), 12), Rt = req(net);
                        if (!isInt(Rt * 10)) continue;
                        return mk(R`What is the total resistance of the network of resistors connected to the battery?`,
                            A(Rt, 'Ω'), reduceSteps(net).join('; ') + '.', { kind: 'R', ...netChk(net, 12) }, netFig(net, 12));
                    }
                },
            },
            {
                id: 'kirchhoff-concept', name: 'Ideas behind the rules', level: 1,
                gen(rng) {
                    const [q, right, wrong] = rng.pick(KITEMS);
                    return mk(q, CA.mc(rng, right, wrong), `The correct answer is: ${right}.`, { kind: 'mc', q });
                },
            },
            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'combo-total-r', name: 'Total resistance of a network', level: 2,
                gen(rng) {
                    const { net, V, Rt } = randomNet(rng, ['a', 'b', 'c', 'd', 'e', 'f', 'g']);
                    return mk(R`Find the total resistance of the circuit.`, A(Rt, 'Ω'), reduceSteps(net).join('; ') + '.', { kind: 'R', ...netChk(net, V) }, netFig(net, V));
                },
            },
            {
                id: 'combo-total-i', name: 'Current from the battery', level: 2,
                gen(rng) {
                    const { net, V, Rt, I } = randomNet(rng, ['a', 'b', 'c', 'd', 'e', 'f', 'g']);
                    return mk(R`What current flows from the battery?`, A(I, 'A'),
                        reduceSteps(net).join('; ') + R`. Then \(I=\frac{V}{R}=\frac{${V}}{${show(Rt)}}=${show(I)}\) A.`, { kind: 'Itot', ...netChk(net, V) }, netFig(net, V));
                },
            },
            {
                id: 'combo-branch-i', name: 'Current in one resistor', level: 2,
                gen(rng) {
                    const { net, V, Rt, I } = randomNet(rng, ['a', 'b', 'c', 'd', 'e', 'f', 'g']);
                    const ls = leaves(net).filter(l => Math.abs(l.I - I) > 1e-9), leaf = ls.length ? rng.pick(ls) : rng.pick(leaves(net));
                    return mk(R`What is the current through \(R_{${leaf.k}}\)?`, A(leaf.I, 'A'),
                        R`Total resistance ${show(Rt)} Ω, so \(I=\frac{${V}}{${show(Rt)}}=${show(I)}\) A. Then ${pathSteps(net, leaf).join('; ')}. \(I_{${leaf.k}}=${show(leaf.I)}\) A.`,
                        { kind: 'I', target: leaf.k, ...netChk(net, V) }, netFig(net, V));
                },
            },
            {
                id: 'combo-voltage', name: 'Voltage across one resistor', level: 2,
                gen(rng) {
                    const { net, V, Rt, I } = randomNet(rng, ['a', 'b', 'c', 'd', 'e', 'f', 'g']);
                    const ls = leaves(net).filter(l => Math.abs(l.V - V) > 1e-9), leaf = ls.length ? rng.pick(ls) : rng.pick(leaves(net));
                    return mk(R`What is the voltage across \(R_{${leaf.k}}\)?`, A(leaf.V, 'V'),
                        R`Total resistance ${show(Rt)} Ω, so \(I=${show(I)}\) A. Then ${pathSteps(net, leaf).join('; ')}. \(V_{${leaf.k}}=${show(leaf.V)}\) V.`,
                        { kind: 'V', target: leaf.k, ...netChk(net, V) }, netFig(net, V));
                },
            },
            {
                id: 'divider-out', name: 'Voltage divider output', level: 2,
                gen(rng) {
                    for (;;) {
                        const Vin = rng.pick([5, 6, 9, 10, 12, 15, 18, 20, 24]), k = rng.bool(0.6), u = k ? 'kΩ' : 'Ω';
                        const r1 = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 22, 30, 33, 40, 47, 100]), r2 = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 22, 30, 33, 40, 47, 100]);
                        const out = r6(Vin * r2 / (r1 + r2)), across1 = rng.bool(0.25);
                        const val = across1 ? r6(Vin - out) : out;
                        if (!isInt(val * 100) || r1 === r2 && rng.bool(0.7)) continue;
                        return mk(R`In the voltage divider, \(R_1=${r1}\) ${u} and \(R_2=${r2}\) ${u}. ${across1 ? 'What is the voltage across R₁ (the top resistor)?' : 'What is the output voltage Vout across R₂?'}`,
                            A(val, 'V'), across1 ? R`\(V_{1}=V_{in}\frac{R_1}{R_1+R_2}=${Vin}\times\frac{${r1}}{${r1 + r2}}=${tx(val)}\) V.` : R`\(V_{out}=V_{in}\frac{R_2}{R_1+R_2}=${Vin}\times\frac{${r2}}{${r1}+${r2}}=${tx(val)}\) V.`,
                            { kind: across1 ? 'V1' : 'out', Vin, r1, r2 }, dividerFig(`${Vin} V`, `R₁ = ${r1} ${u}`, `R₂ = ${r2} ${u}`));
                    }
                },
            },
            {
                id: 'divider-design', name: 'Designing a voltage divider', level: 2,
                gen(rng) {
                    for (;;) {
                        const Vin = rng.pick([5, 6, 9, 12, 15, 18, 24]), Vout = rng.pick([1, 1.5, 2, 2.5, 3, 4, 4.5, 5, 6, 8, 9, 10, 12]);
                        if (Vout >= Vin) continue;
                        const findR2 = rng.bool(), known = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 40, 60, 100]), u = rng.pick(['kΩ', 'kΩ', 'Ω']);
                        const x = findR2 ? r6(known * Vout / (Vin - Vout)) : r6(known * (Vin - Vout) / Vout);
                        if (!isInt(x * 10) || x < 0.5) continue;
                        const ctx = rng.pick(['a sensor that needs', 'a microcontroller input that must see', 'an amplifier that needs', 'a test circuit that needs']);
                        return mk(R`You are building a voltage divider from a ${Vin} V supply for ${ctx} ${nf(Vout)} V across R₂ (the bottom resistor). ${findR2 ? `R₁ (top) is ${known} ${u}. What must R₂ be?` : `R₂ is ${known} ${u}. What must R₁ (top) be?`}`,
                            A(x, u), R`\(R_1\) takes \(${Vin}-${tx(Vout)}=${tx(r6(Vin - Vout))}\) V and \(R_2\) takes ${nf(Vout)} V; resistances are in the same ratio: ${findR2 ? R`\(R_2=${known}\times\frac{${tx(Vout)}}{${tx(r6(Vin - Vout))}}=${tx(x)}\)` : R`\(R_1=${known}\times\frac{${tx(r6(Vin - Vout))}}{${tx(Vout)}}=${tx(x)}\)`} ${u}.`,
                            { kind: findR2 ? 'R2' : 'R1', Vin, Vout, known }, dividerFig(`${Vin} V`, findR2 ? `R₁ = ${known} ${u}` : 'R₁ = ?', findR2 ? 'R₂ = ?' : `R₂ = ${known} ${u}`, { out: `${nf(Vout)} V` }));
                    }
                },
            },
            {
                id: 'loop-two-batteries', name: 'Loop rule with two batteries', level: 2,
                gen(rng) {
                    for (;;) {
                        const E1 = rng.pick([3, 6, 9, 12, 15, 18, 24]), E2 = rng.pick([1.5, 3, 4.5, 6, 9, 12]), aid = rng.bool(0.45);
                        if (E1 === E2 && !aid) continue;
                        const r1 = rng.pick([1, 2, 3, 4, 5, 6]), r2 = rng.pick([1, 2, 3, 4, 5, 6, 8, 10]);
                        const brs = [[{ t: 'battery', E: E1, up: true, label: `${nf(E1)} V` }, { t: 'resistor', r: r1, label: `${r1} Ω` }],
                            [{ t: 'battery', E: E2, up: !aid, label: `${nf(E2)} V` }, { t: 'resistor', r: r2, label: `${r2} Ω` }]];
                        const I = Math.abs(solveBranches(brs).I[0]);
                        if (!clean(I) || I > 12) continue;
                        const askV = rng.bool(0.3), rv = r6(I * r2);
                        if (askV && !clean(rv)) continue;
                        return mk(R`The circuit is one loop containing two batteries and two resistors. Look carefully at which way each battery faces. ${askV ? `What is the voltage across the ${r2} Ω resistor?` : 'What current flows around the loop?'}`,
                            A(askV ? rv : I, askV ? 'V' : 'A'),
                            R`${aid ? `Going around the loop, both batteries push the same way (− to + in the same direction): total ${tx(E1 + E2)} V.` : `The batteries face opposite ways, so they oppose: net ${tx(Math.abs(E1 - E2))} V.`} \(I=\frac{${tx(aid ? E1 + E2 : Math.abs(E1 - E2))}}{${r1}+${r2}}=${tx(I)}\) A.${askV ? R` \(V=IR=${tx(I)}\times${r2}=${tx(rv)}\) V.` : ''}`,
                            { kind: askV ? 'V' : 'I', brs: brs.map(b => b.map(p => ({ ...p }))), target: r2 }, branchFig(brs));
                    }
                },
            },
            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'two-loop', name: 'Two loops, two batteries', level: 3,
                gen(rng) {
                    for (;;) {
                        const pos = rng.int(0, 2);                     // which branch has no battery
                        const E = [rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24]), rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 12])], up = [true, rng.bool(0.75)];
                        const rr = [rng.pick([1, 2, 3, 4, 5, 6, 8, 10]), rng.pick([1, 2, 3, 4, 5, 6, 8, 10]), rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12])];
                        let bi = 0;
                        const brs = [0, 1, 2].map(i => {
                            const name = `R${sub(i + 1)} = ${rr[i]} Ω`;
                            if (i === pos) return [{ t: 'resistor', r: rr[i], label: name }];
                            const k = bi++;
                            return [{ t: 'battery', E: E[k], up: up[k], label: `E${sub(k + 1)} = ${E[k]} V` }, { t: 'resistor', r: rr[i], label: name }];
                        });
                        const { Vt, I } = solveBranches(brs);
                        if (!I.every(x => Math.abs(x) > 1e-9 && isInt(x * 4)) || !isInt(Vt * 4) || Math.max(...I.map(Math.abs)) > 12) continue;
                        const target = rng.int(0, 2), val = Math.abs(I[target]);
                        return mk(R`Use Kirchhoff's rules (or the node method) to find the size of the current through R${sub(target + 1)}.`,
                            A(val, 'A'),
                            R`Let the top wire be at \(V\) (bottom 0). Current up each branch \(=\frac{\text{emf}-V}{R}\), and the three add to 0. This gives \(V=${tx(r6(Vt))}\) V. Through R${sub(target + 1)}: \(${tx(r6(Math.abs(I[target])))}\) A (${I[target] > 0 ? 'upward' : 'downward'}).`,
                            { kind: 'I', brs: brs.map(b => b.map(p => ({ ...p }))), target }, branchFig(brs));
                    }
                },
            },
            {
                id: 'two-loop-direction', name: 'Which way does the current flow?', level: 3,
                gen(rng) {
                    for (;;) {
                        const E1 = rng.pick([6, 8, 9, 10, 12, 15, 18, 24]), E2 = rng.pick([1.5, 2, 3, 4, 5, 6, 9, 12]);
                        const r = [rng.pick([1, 2, 3, 4, 6]), rng.pick([1, 2, 3, 4, 5, 6, 8, 10]), rng.pick([1, 2, 3, 4, 6])];
                        const brs = [[{ t: 'battery', E: E1, up: true, label: `E₁ = ${nf(E1)} V` }, { t: 'resistor', r: r[0], label: `R₁ = ${r[0]} Ω` }],
                            [{ t: 'resistor', r: r[1], label: `R₃ = ${r[1]} Ω` }],
                            [{ t: 'battery', E: E2, up: true, label: `E₂ = ${nf(E2)} V` }, { t: 'resistor', r: r[2], label: `R₂ = ${r[2]} Ω` }]];
                        const { Vt, I } = solveBranches(brs);
                        if (Math.abs(I[2]) < 1e-6 || !isInt(Vt * 4)) continue;
                        const charging = I[2] < 0;
                        const right = charging ? 'downward — into its + terminal, so E₂ is being charged' : 'upward — out of its + terminal, so E₂ is supplying energy';
                        const wrong = [charging ? 'upward — out of its + terminal, so E₂ is supplying energy' : 'downward — into its + terminal, so E₂ is being charged',
                            'no current flows through E₂, because the batteries balance', 'it depends only on which battery has the bigger voltage'];
                        return mk(R`In this circuit, which way does the current flow through battery E₂, and what does that mean?`,
                            CA.mc(rng, right, wrong),
                            R`Node method: \(V=\frac{${nf(E1)}/${r[0]}+${nf(E2)}/${r[2]}}{1/${r[0]}+1/${r[1]}+1/${r[2]}}=${tx(r6(Vt))}\) V at the top wire. Since \(V\) is ${charging ? 'more' : 'less'} than E₂ = ${nf(E2)} V, current is pushed ${charging ? 'down' : 'up'} through E₂: \(\frac{${nf(E2)}-${tx(r6(Vt))}}{${r[2]}}=${tx(r6(I[2]))}\) A (up).`,
                            { kind: 'dir', brs: brs.map(b => b.map(p => ({ ...p }))), charging }, branchFig(brs));
                    }
                },
            },
            {
                id: 'divider-load', name: 'A loaded voltage divider', level: 3,
                gen(rng) {
                    for (;;) {
                        const Vin = rng.pick([6, 9, 10, 12, 15, 18, 24]), r1 = rng.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 20]), r2 = rng.pick([2, 3, 4, 6, 8, 10, 12, 20, 30]), rl = rng.pick([2, 3, 4, 6, 8, 10, 12, 15, 20, 30, 60]);
                        const rp = r6(r2 * rl / (r2 + rl)), out = r6(Vin * rp / (r1 + rp)), unloaded = r6(Vin * r2 / (r1 + r2));
                        const askDrop = rng.bool(0.3), val = askDrop ? r6(unloaded - out) : out;
                        if (!isInt(rp * 10) || !isInt(out * 100) || !isInt(unloaded * 100) || val < 0.1) continue;
                        return mk(R`A divider has \(R_1=${r1}\) kΩ and \(R_2=${r2}\) kΩ on a ${Vin} V supply. A device with resistance ${rl} kΩ is connected across the output. ${askDrop ? 'By how much does the output voltage drop when the device is connected?' : 'What is the output voltage now?'}`,
                            A(val, 'V'),
                            R`\(R_2\parallel R_{load}=\frac{${r2}\times${rl}}{${r2}+${rl}}=${tx(rp)}\) kΩ. \(V_{out}=${Vin}\times\frac{${tx(rp)}}{${r1}+${tx(rp)}}=${tx(out)}\) V.${askDrop ? R` Without the device: \(${Vin}\times\frac{${r2}}{${r1 + r2}}=${tx(unloaded)}\) V, so it drops by \(${tx(val)}\) V.` : ''}`,
                            { kind: askDrop ? 'drop' : 'out', Vin, r1, r2, rl }, dividerFig(`${Vin} V`, `R₁ = ${r1} kΩ`, `R₂ = ${r2} kΩ`, { load: `${rl} kΩ` }));
                    }
                },
            },
            {
                id: 'nested-network', name: 'Networks inside networks', level: 3,
                gen(rng) {
                    const { net, V, Rt, I } = randomNet(rng, ['h', 'i', 'j', 'e', 'f']);
                    const leaf = rng.pick(leaves(net)), ask = rng.pick(['I', 'V', 'P']);
                    const val = ask === 'I' ? leaf.I : ask === 'V' ? leaf.V : r6(leaf.I * leaf.V);
                    if (!clean(val)) return this.gen(rng);
                    const what = { I: R`the current through \(R_{${leaf.k}}\)`, V: R`the voltage across \(R_{${leaf.k}}\)`, P: R`the power dissipated in \(R_{${leaf.k}}\)` }[ask];
                    return mk(R`Find ${what}.`, A(val, { I: 'A', V: 'V', P: 'W' }[ask]),
                        R`Reduce: ${reduceSteps(net).join('; ')}. \(I=\frac{${V}}{${show(Rt)}}=${show(I)}\) A. Then ${pathSteps(net, leaf).join('; ')}.${ask === 'P' ? R` \(P=IV=${show(leaf.I)}\times${show(leaf.V)}=${show(val)}\) W.` : ''}`,
                        { kind: ask, target: leaf.k, ...netChk(net, V) }, netFig(net, V));
                },
            },
        ],

        assignment: [
            ['junction-rule', 4], ['loop-rule-series', 4], ['simple-combo-r', 4], ['kirchhoff-concept', 3],
            ['combo-total-r', 4], ['combo-total-i', 3], ['combo-branch-i', 4], ['combo-voltage', 3], ['divider-out', 3], ['divider-design', 3], ['loop-two-batteries', 3],
            ['two-loop', 4], ['two-loop-direction', 3], ['divider-load', 2], ['nested-network', 3],
        ],
    });
})();
