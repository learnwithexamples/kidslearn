/* Electricity · Lesson 1: Electric Charge & Static Electricity */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig;
    const { INK, ACCENT } = F.colors;
    const POS = '#f4a3a3', NEG = '#a9c4f5', NEU = '#d4d4d4';
    const tn = CA.tex.num;

    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        if (chk && chk.topic) o.topic = chk.topic;
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
    /** Signed charge for text: +6, −4, 0. */
    const sg = x => (x > 0 ? `+${tn(x)}` : x < 0 ? `−${tn(-x)}` : '0');
    /** Signed charge for TeX. */
    const sgT = x => (x > 0 ? `+${tn(x)}` : x < 0 ? `-${tn(-x)}` : '0');
    /** x in TeX with brackets if negative, for sums. */
    const br = x => (x < 0 ? `(${sgT(x)})` : sgT(x));
    const r4 = x => CA.round(x, 4);

    // ── Data ─────────────────────────────────────────────────────────────
    const ELEMENTS = [
        { name: 'hydrogen', p: 1, n: 0 }, { name: 'helium', p: 2, n: 2 }, { name: 'lithium', p: 3, n: 4 }, { name: 'beryllium', p: 4, n: 5 },
        { name: 'boron', p: 5, n: 6 }, { name: 'carbon', p: 6, n: 6 }, { name: 'nitrogen', p: 7, n: 7 }, { name: 'oxygen', p: 8, n: 8 },
        { name: 'fluorine', p: 9, n: 10 }, { name: 'neon', p: 10, n: 10 }, { name: 'sodium', p: 11, n: 12 }, { name: 'magnesium', p: 12, n: 12 },
        { name: 'aluminum', p: 13, n: 14 }, { name: 'sulfur', p: 16, n: 16 }, { name: 'chlorine', p: 17, n: 18 }, { name: 'potassium', p: 19, n: 20 },
        { name: 'calcium', p: 20, n: 20 }, { name: 'iron', p: 26, n: 30 }, { name: 'copper', p: 29, n: 35 }, { name: 'zinc', p: 30, n: 35 },
        { name: 'silver', p: 47, n: 61 }, { name: 'gold', p: 79, n: 118 },
    ];
    // A simple triboelectric series: top = gives up electrons most easily (becomes +).
    const TRIBO = ['rabbit fur', 'glass', 'human hair', 'nylon', 'wool', 'silk', 'paper', 'cotton', 'rubber balloon', 'polyester', 'plastic wrap', 'PVC pipe', 'Teflon'];
    const CONDUCTORS = ['copper', 'aluminum', 'silver', 'gold', 'iron', 'steel', 'graphite (pencil “lead”)', 'salt water', 'brass', 'aluminum foil', 'tin'];
    const INSULATORS = ['rubber', 'plastic', 'glass', 'dry wood', 'paper', 'cotton cloth', 'wool', 'dry air', 'ceramic', 'foam (polystyrene)', 'silk', 'cardboard', 'nylon'];
    const COND_OBJ = ['a steel paper clip', 'a copper coin', 'an aluminum foil strip', 'a brass key', 'an iron nail', 'a silver spoon', 'a steel fork', 'a graphite pencil core'];
    const INS_OBJ = ['a rubber band', 'a plastic straw', 'a wooden toothpick', 'a glass marble', 'a paper strip', 'a wool thread', 'a plastic button', 'a cotton string', 'a rubber eraser'];
    const OBJECTS = ['balloon', 'glass rod', 'plastic comb', 'pith ball', 'metal sphere', 'PVC pipe', 'plastic straw', 'foam cup', 'plastic ruler', 'acrylic rod'];

    // ── Figures ──────────────────────────────────────────────────────────
    /** A Bohr-style atom: p protons and n neutrons in the nucleus, e electrons on shells (2, 8, 8). */
    function atom(p, n, e, opt = {}) {
        const caps = [2, 8, 8], radii = [38, 58, 78];
        const rings = [];
        let left = e;
        for (let s = 0; left > 0 && s < 3; s++) { const k = Math.min(left, caps[s]); rings.push(k); left -= k; }
        if (left > 0) throw new Error('atom: too many electrons to draw');
        const Rr = radii[Math.max(0, rings.length - 1)] + 9, cx = Rr, cy = Rr;
        let body = '';
        rings.forEach((k, s) => {
            const r = radii[s];
            body += F.circle(cx, cy, r, { stroke: '#a0aec0', width: 1, dash: '3 3' });
            for (let i = 0; i < k; i++) {
                const [x, y] = F.polar(cx, cy, r, 90 + i * 360 / k + s * 22);
                body += F.circle(x, y, 6, { fill: NEG, stroke: INK, width: 1 }) + F.text(x, y + 4, '−', { size: 11, bold: true });
            }
        });
        // nucleus: protons and neutrons mixed, on a sunflower spiral, drawn outside-in
        const kinds = [];
        let ip = 0, inn = 0;
        for (let k = 0; k < p + n; k++) {
            if (inn >= n || (ip < p && ip * (n || 1) <= inn * p)) { kinds.push('p'); ip++; } else { kinds.push('n'); inn++; }
        }
        for (let k = kinds.length - 1; k >= 0; k--) {
            const rr = 5.2 * Math.sqrt(k + 0.3), [x, y] = F.polar(cx, cy, rr, k * 137.5);
            body += F.circle(x, y, 5.5, { fill: kinds[k] === 'p' ? POS : NEU, stroke: INK, width: 0.9 });
            if (kinds[k] === 'p') body += F.text(x, y + 3.5, '+', { size: 9, bold: true });
        }
        let w = 2 * Rr;
        if (opt.key !== false) {
            const kx = 2 * Rr + 12;
            const items = [[POS, '+', 'proton'], [NEU, '', 'neutron'], [NEG, '−', 'electron']];
            items.forEach(([fill, s, t], i) => {
                const y = 20 + i * 22;
                body += F.circle(kx + 6, y, 6, { fill, stroke: INK, width: 1 }) + (s ? F.text(kx + 6, y + 4, s, { size: 10, bold: true }) : '') + F.text(kx + 18, y + 4, t, { anchor: 'start', size: 12 });
            });
            w = kx + 80;
        }
        return F.svg(w, Math.max(2 * Rr, 76), body, { label: 'atom' });
    }

    /** Charge marks inside a circle: 'pos', 'neg' or 'neu' (equal + and −). */
    function signsIn(kind, cx, cy, r) {
        const marks = kind === 'pos' ? ['+', '+', '+', '+'] : kind === 'neg' ? ['−', '−', '−', '−'] : ['+', '−', '−', '+'];
        const off = r * 0.42;
        return [[-off, -off], [off, -off], [-off, off], [off, off]].map(([dx, dy], i) => F.text(cx + dx, cy + dy + 5, marks[i], { size: 15, bold: true })).join('');
    }
    /** Two charged objects side by side, labeled underneath. */
    function pair(k1, k2, l1, l2) {
        let body = F.circle(70, 44, 30, { fill: '#fff' }) + F.circle(200, 44, 30, { fill: '#fff' });
        body += signsIn(k1, 70, 44, 30) + signsIn(k2, 200, 44, 30);
        body += F.text(70, 94, l1, { size: 12 }) + F.text(200, 94, l2, { size: 12 });
        return F.svg(270, 102, body, { label: 'two charged objects' });
    }
    /** Metal spheres on stands, each labeled with a letter and its charge text. */
    function spheres(names, charges) {
        const k = names.length, gap = k === 2 ? 120 : 95, x0 = 50;
        let body = '';
        names.forEach((nm, i) => {
            const x = x0 + i * gap;
            body += F.line(x, 60, x, 92, { width: 3 }) + F.line(x - 14, 92, x + 14, 92, { width: 3 });
            body += F.circle(x, 34, 26, { fill: '#eef1f6' }) + F.text(x, 39, charges[i], { size: 12, bold: true });
            body += F.text(x, 110, nm, { size: 13, bold: true });
        });
        return F.svg(x0 * 2 + gap * (k - 1), 116, body, { label: 'metal spheres' });
    }
    /** The triboelectric list as a figure. */
    function triboFig() {
        const lh = 13.2, y0 = 30;
        let body = F.text(8, 14, '+ end: loses electrons easily', { anchor: 'start', size: 11, bold: true });
        TRIBO.forEach((t, i) => { body += F.text(40, y0 + i * lh + 4, `${i + 1}. ${t}`, { anchor: 'start', size: 11.5 }); });
        const yEnd = y0 + (TRIBO.length - 1) * lh;
        body += F.line(22, y0 - 4, 22, yEnd + 2, { stroke: ACCENT, width: 2 }) + F.poly([[22, yEnd + 8], [17, yEnd - 1], [27, yEnd - 1]], { fill: ACCENT, stroke: ACCENT, width: 1 });
        body += F.text(8, yEnd + 24, '− end: grabs electrons', { anchor: 'start', size: 11, bold: true });
        return F.svg(210, yEnd + 30, body, { label: 'triboelectric series' });
    }
    /** A negative balloon next to a neutral wall whose atoms are slightly stretched. */
    function balloonWall() {
        let body = F.rect(150, 6, 70, 130, { fill: '#f1efe9' });
        for (let r = 0; r < 4; r++) {
            const y = 24 + r * 30;
            body += F.ellipse(170, y, 12, 8, { fill: '#fff', width: 1 }) + F.text(163, y + 4, '+', { size: 11, bold: true }) + F.text(177, y + 4, '−', { size: 11, bold: true });
            body += F.ellipse(202, y, 12, 8, { fill: '#fff', width: 1 }) + F.text(195, y + 4, '+', { size: 11, bold: true }) + F.text(209, y + 4, '−', { size: 11, bold: true });
        }
        body += F.ellipse(92, 66, 40, 50, { fill: '#cfe0fb' }) + F.path('M92 116 L86 124 L98 124 Z', { fill: '#cfe0fb' }) + F.path('M92 124 C88 132 96 136 92 142', { width: 1 });
        [[80, 40], [104, 40], [118, 66], [80, 90], [104, 92], [66, 66], [92, 64]].forEach(([x, y]) => { body += F.text(x, y + 5, '−', { size: 16, bold: true }); });
        body += F.text(92, 156, 'charged balloon', { size: 11 }) + F.text(185, 156, 'neutral wall', { size: 11 });
        return F.svg(230, 162, body, { label: 'balloon sticking to a wall' });
    }
    /** One panel of charging by induction. */
    function inductionPanel(step) {
        let body = F.circle(100, 54, 32, { fill: '#eef1f6' }) + F.line(100, 86, 100, 108, { width: 3 }) + F.line(86, 108, 114, 108, { width: 3 });
        const near = [[78, 40], [74, 56], [78, 72]], far = [[122, 40], [126, 56], [122, 72]], mid = [[100, 34], [100, 76]];
        if (step < 3) body += F.rect(12, 46, 36, 16, { fill: '#cfe0fb' }) + F.text(22, 58, '−', { size: 13, bold: true }) + F.text(38, 58, '−', { size: 13, bold: true });
        if (step === 1) { near.forEach(([x, y]) => { body += F.text(x, y + 5, '+', { size: 13, bold: true }); }); far.forEach(([x, y]) => { body += F.text(x, y + 5, '−', { size: 14, bold: true }); }); }
        if (step === 2) {
            near.forEach(([x, y]) => { body += F.text(x, y + 5, '+', { size: 13, bold: true }); });
            body += F.path('M132 54 L150 54 L150 100', { width: 1.5 }) + F.line(140, 100, 160, 100) + F.line(144, 105, 156, 105) + F.line(148, 110, 152, 110);
            body += F.text(166, 76, 'e⁻', { size: 11, fill: ACCENT, anchor: 'start' }) + F.path('M160 60 L160 84', { stroke: ACCENT, width: 1.5 }) + F.poly([[160, 90], [156, 82], [164, 82]], { fill: ACCENT, stroke: ACCENT, width: 1 });
        }
        if (step === 3) [...near, ...far, ...mid].slice(0, 6).forEach(([x, y]) => { body += F.text(x, y + 5, '+', { size: 13, bold: true }); });
        const caps = { 1: '1. rod near: charges separate', 2: '2. ground it: electrons leave', 3: '3. remove both: sphere is +' };
        body += F.text(100, 126, caps[step], { size: 11 });
        return F.svg(196, 132, body, { label: 'charging by induction' });
    }
    /** A gold-leaf electroscope with optional charge marks. */
    function electroscope(kind) {
        const s = kind === 'pos' ? '+' : '−';
        let body = F.rect(30, 50, 110, 96, { fill: '#f7f9fc' }) + F.circle(85, 22, 13, { fill: '#e9e2c8' }) + F.line(85, 35, 85, 108, { width: 3 });
        body += F.rect(73, 44, 24, 10, { fill: '#fff' });
        body += F.path('M85 108 L66 136', { stroke: '#c99a1a', width: 3 }) + F.path('M85 108 L104 136', { stroke: '#c99a1a', width: 3 });
        if (kind) {
            body += F.text(85, 27, s, { size: 13, bold: true });
            body += F.text(64, 122, s, { size: 13, bold: true }) + F.text(106, 122, s, { size: 13, bold: true }) + F.text(94, 84, s, { size: 12, bold: true });
        }
        body += F.text(150, 24, 'metal knob', { anchor: 'start', size: 11 }) + F.text(150, 90, 'metal rod', { anchor: 'start', size: 11 }) + F.text(150, 132, 'thin gold leaves', { anchor: 'start', size: 11 });
        return F.svg(250, 152, body, { label: 'electroscope' });
    }
    function lightning() {
        let body = F.path('M40 52 C20 52 18 26 42 26 C46 6 82 4 92 20 C104 6 140 10 140 30 C162 30 164 54 140 56 Z', { fill: '#dfe3ea' });
        [[54, 48], [76, 50], [98, 50], [120, 48]].forEach(([x, y]) => { body += F.text(x, y, '− −', { size: 12, bold: true }); });
        body += F.poly([[96, 58], [84, 90], [98, 90], [86, 128]], { open: true, stroke: ACCENT, width: 3 });
        body += F.line(8, 132, 180, 132, { width: 2 });
        [[30, 146], [70, 146], [110, 146], [150, 146]].forEach(([x, y]) => { body += F.text(x, y, '+ +', { size: 12, bold: true }); });
        body += F.text(150, 92, 'spark', { size: 11, fill: ACCENT });
        return F.svg(190, 152, body, { label: 'lightning between a cloud and the ground' });
    }
    function wireFig() {
        let body = F.rect(20, 30, 200, 30, { fill: '#e8e8e8' }) + F.rect(220, 38, 50, 14, { fill: '#e2a36b' });
        body += F.text(120, 22, 'plastic coating: insulator', { size: 11 }) + F.text(245, 72, 'copper: conductor', { size: 11 });
        return F.svg(300, 80, body, { label: 'a wire' });
    }

    // ── Rules used by several generators ────────────────────────────────
    const KIND_WORD = { pos: 'positively charged', neg: 'negatively charged', neu: 'uncharged (neutral)' };
    const forceOf = (a, b) => (a === 'neu' && b === 'neu' ? 'none' : a === 'neu' || b === 'neu' ? 'attract' : a === b ? 'repel' : 'attract');
    const FORCE_CHOICES = { attract: 'They attract (pull together).', repel: 'They repel (push apart).', none: 'There is no electric force between them.' };

    CA.register({
        id: 1,

        tutorial: [
            {
                h: 'Everything is made of atoms',
                html: R`
                <p>Rub a balloon on your hair and it sticks to the wall. Pull off a wool sweater in winter and you hear tiny
                   crackles. Touch a doorknob after shuffling across a carpet — <em>zap!</em> All of these are <strong>static
                   electricity</strong>, and to understand them we have to zoom in, far past anything a microscope can see,
                   to the <strong>atom</strong>.</p>
                <p>Every material — your desk, the air, your body — is built from atoms. An atom has a tiny, heavy center
                   called the <strong>nucleus</strong>, with even tinier <strong>electrons</strong> buzzing around it.
                   The nucleus is made of <strong>protons</strong> and <strong>neutrons</strong>.</p>
                ${F.row(F.cap(atom(6, 6, 6), 'a carbon atom: 6 protons, 6 neutrons, 6 electrons'))}
                <table>
                    <tr><th>Particle</th><th>Where it is</th><th>Charge</th><th>Mass</th></tr>
                    <tr><td>proton</td><td>in the nucleus</td><td>positive (+1)</td><td>about 1 unit</td></tr>
                    <tr><td>neutron</td><td>in the nucleus</td><td>none (0)</td><td>about 1 unit</td></tr>
                    <tr><td>electron</td><td>around the nucleus</td><td>negative (−1)</td><td>about \(\frac{1}{1836}\) of a unit</td></tr>
                </table>
                <p>The picture is not to scale. If the nucleus were the size of a marble in the middle of a football stadium,
                   the electrons would be zipping around the outer seats — an atom is mostly empty space!</p>
                <div class="ca-key"><strong>Key idea.</strong> The number of protons decides which element an atom is:
                   every atom with 6 protons is carbon, every atom with 8 is oxygen, every atom with 29 is copper.</div>`,
            },
            {
                h: 'Positive, negative and neutral',
                html: R`
                <p><strong>Electric charge</strong> is a property of protons and electrons, just as mass is a property of
                   everything. It comes in two kinds, which Benjamin Franklin named <strong>positive (+)</strong> and
                   <strong>negative (−)</strong>. A proton's charge is exactly as big as an electron's, only opposite.
                   So one proton and one electron cancel out.</p>
                <p>A normal atom has the <strong>same number of protons and electrons</strong>, so its total charge is zero:
                   it is <strong>neutral</strong>. That is why everyday objects don't push or pull on each other
                   electrically — their huge numbers of + and − charges are balanced.</p>
                <div class="ca-formula">\[ \text{net charge} = (\text{number of protons}) - (\text{number of electrons}) \]</div>
                <p>Measured in "electron charges" (written \(e\)):</p>
                <ul>
                    <li>A sodium atom has 11 protons and 11 electrons: \(11-11=0\), neutral.</li>
                    <li>If it loses one electron: \(11-10=+1\). It is now a <strong>positive ion</strong>, \(\text{Na}^{+}\).</li>
                    <li>A chlorine atom (17 protons) that gains one electron has \(17-18=-1\): a <strong>negative ion</strong>, \(\text{Cl}^{-}\).</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Only <strong>electrons</strong> move from one object to
                   another. Protons are locked tightly inside the nucleus. So:
                   <br>• an object that <strong>gains electrons</strong> becomes <strong>negative</strong>;
                   <br>• an object that <strong>loses electrons</strong> becomes <strong>positive</strong>.</div>
                <div class="ca-warn"><strong>Common mistake.</strong> "It became positive because it gained protons." No!
                   Positive means it <em>lost electrons</em>, so its protons now outnumber its electrons.</div>`,
            },
            {
                h: 'Charging by rubbing',
                html: R`
                <p>When two different materials are rubbed together, their surfaces touch at millions of tiny points, and some
                   electrons jump from one material to the other. Some materials hold on to their electrons weakly; others
                   grab electrons greedily. Scientists list materials in order in a <strong>triboelectric series</strong>
                   ("tribo" is Greek for rubbing):</p>
                ${F.row(triboFig())}
                <p>Rub two materials together and the one <strong>lower in the list</strong> (nearer the − end) takes
                   electrons and becomes <strong>negative</strong>; the one higher up loses electrons and becomes
                   <strong>positive</strong>.</p>
                <ul>
                    <li>Balloon rubbed on hair: electrons go from hair to balloon. Balloon −, hair +. (Your hair stands up
                        because every strand has the same + charge, and like charges push apart.)</li>
                    <li>Glass rod rubbed with silk: electrons go from glass to silk. Glass +, silk −.</li>
                    <li>PVC pipe rubbed with wool: electrons go from wool to PVC. PVC −, wool +.</li>
                </ul>
                <div class="ca-key"><strong>Charge is never made or destroyed — only moved.</strong> If 50 billion electrons
                   leave the hair, exactly 50 billion arrive on the balloon. The two objects end up with
                   <strong>equal and opposite</strong> charges. This is the <strong>law of conservation of charge</strong>.</div>
                <div class="ca-tip">The same material can end up + or −, depending on its partner. Silk becomes − when rubbed on
                   glass, but + when rubbed on a rubber balloon (rubber is lower in the list).</div>`,
            },
            {
                h: 'Like charges repel, unlike charges attract',
                html: R`
                <p>Charged objects push or pull on each other without touching — the force acts across empty space.</p>
                ${F.row(F.cap(pair('pos', 'pos', 'glass rod', 'glass rod'), 'repel'), F.cap(pair('neg', 'pos', 'balloon', 'hair'), 'attract'))}
                <table>
                    <tr><th>Objects</th><th>Force</th></tr>
                    <tr><td>+ and +</td><td>repel (push apart)</td></tr>
                    <tr><td>− and −</td><td>repel (push apart)</td></tr>
                    <tr><td>+ and −</td><td>attract (pull together)</td></tr>
                    <tr><td>charged and neutral</td><td><strong>attract</strong> (see the next section)</td></tr>
                    <tr><td>neutral and neutral</td><td>no electric force</td></tr>
                </table>
                <p>The force gets <strong>stronger when the objects are closer</strong> and when they carry <strong>more
                   charge</strong>. (In Lesson 12 you will learn the exact rule, Coulomb's law.)</p>
                <div class="ca-warn"><strong>Attraction does not prove two objects have opposite charges!</strong> A charged
                   object also attracts a neutral one. <strong>Repulsion</strong> is the only sure test: if two objects repel,
                   both must be charged with the same sign.</div>`,
            },
            {
                h: 'Induction: why a charged balloon sticks to a neutral wall',
                html: R`
                <p>A wall is neutral, so why does a charged balloon cling to it? Bring the negative balloon close and its
                   charge pushes the electrons in the wall's atoms slightly away. Each atom gets a little stretched: its
                   + side faces the balloon and its − side points away. This is called <strong>polarization</strong>.</p>
                ${F.row(balloonWall())}
                <p>The wall's + charges are now <em>closer</em> to the balloon than its − charges. Since the force is stronger
                   when charges are closer, the pull wins over the push, and the balloon sticks. A charged comb picks up
                   bits of paper, and a charged rod bends a thin stream of tap water, for the same reason — whatever the
                   sign of the charge, a charged object <strong>attracts</strong> a neutral one.</p>
                <p><strong>Charging by induction.</strong> In a metal, electrons can move freely through the whole object, so
                   the separation is much bigger. We can use this to charge a metal sphere <em>without touching it</em>:</p>
                ${F.row(inductionPanel(1), inductionPanel(2), inductionPanel(3))}
                <ol>
                    <li>Hold a negative rod near the sphere. Electrons are pushed to the far side; the near side is left +.</li>
                    <li>Touch the far side with a wire to the ground (or your finger). The pushed electrons escape to the ground.</li>
                    <li>Remove the ground wire, <em>then</em> the rod. The sphere is left with fewer electrons than protons: it is <strong>positive</strong>.</li>
                </ol>
                <div class="ca-key"><strong>Contact vs induction.</strong> Touching a charged rod to a neutral metal object
                   (charging by <strong>contact</strong>) gives it the <strong>same</strong> sign as the rod. Charging by
                   <strong>induction</strong> gives it the <strong>opposite</strong> sign.</div>
                <p><strong>The electroscope</strong> is a simple detector. Charge flows to its two thin metal leaves; with the
                   same sign, they repel and spread apart. The more charge, the wider they spread.</p>
                ${F.row(electroscope('neg'))}`,
            },
            {
                h: 'Conductors and insulators',
                html: R`
                <p>In a <strong>metal</strong>, each atom lets one or two of its outer electrons wander freely through the
                   whole piece. These <strong>free electrons</strong> let charge flow easily, so metals are
                   <strong>conductors</strong>. In materials like plastic and rubber, every electron is held tightly by its
                   own atom, so charge can't flow: these are <strong>insulators</strong>.</p>
                <table>
                    <tr><th>Good conductors</th><th>Insulators</th></tr>
                    <tr><td>silver, copper, gold, aluminum</td><td>plastic, rubber</td></tr>
                    <tr><td>iron, steel, brass, tin</td><td>glass, ceramic</td></tr>
                    <tr><td>graphite (pencil "lead")</td><td>dry wood, paper, cardboard</td></tr>
                    <tr><td>salt water, the human body, damp ground</td><td>wool, silk, cotton, nylon, dry air</td></tr>
                </table>
                ${F.row(wireFig())}
                <p>An electric cable uses both: a copper core carries the current, and a plastic coating keeps it from
                   flowing into your hand. Static charge builds up on <em>insulators</em> (balloons, combs, sweaters) because
                   it is stuck where it was rubbed; on a metal it would quickly spread out and leak away — unless the metal
                   sits on an insulating stand.</p>
                <div class="ca-warn"><strong>Water and you.</strong> Pure water is a poor conductor, but tap water, rain and
                   sweat contain dissolved salts and conduct well enough to be dangerous. Never touch switches or plugs
                   with wet hands.</div>
                <div class="ca-tip">In between are <strong>semiconductors</strong> such as silicon, the material of computer
                   chips. You will meet them in Lesson 15.</div>`,
            },
            {
                h: 'Grounding, sparks and lightning',
                html: R`
                <p>The Earth is so enormous that it can give or take any amount of electrons without noticing. Connecting a
                   charged object to the ground with a conductor is called <strong>grounding</strong>: the extra charge flows
                   away (or the missing electrons flow in) until the object is neutral.</p>
                <p>When enough charge builds up, it can even push its way through the air in a <strong>spark</strong>. The
                   air briefly becomes a conductor, glowing and crackling. Your doorknob zap is a spark about a millimeter
                   long — and it can be several thousand volts! Shocks are worse in winter because dry air lets charge
                   build up; in humid weather it leaks away into the damp air.</p>
                ${F.row(lightning())}
                <p><strong>Lightning</strong> is a giant spark. In a thundercloud, colliding ice crystals and hail separate
                   charge: the bottom of the cloud usually becomes negative. It induces positive charge on the ground below,
                   and when the attraction is strong enough, a bolt carrying tens of thousands of amperes leaps across.
                   It heats the air to about 30,000 °C, five times hotter than the surface of the Sun; the air expands with a
                   bang we hear as <strong>thunder</strong>.</p>
                <div class="ca-warn"><strong>Lightning safety.</strong>
                   <br>• <em>When thunder roars, go indoors.</em> If you can hear thunder, you are close enough to be struck.
                   <br>• Safe places: a building, or a car with a hard metal roof (the metal body carries the charge around
                   you to the ground — the rubber tires have nothing to do with it).
                   <br>• Unsafe: under a lone tree, on hilltops, in open fields, in or near water, holding metal poles.
                   <br>• Wait 30 minutes after the last thunder before going back out.</div>
                <p><strong>Lightning rods</strong> on tall buildings are pointed metal rods connected to the ground by thick
                   cables. They give lightning an easy path to the ground that does not go through the building. Fuel trucks
                   and airplanes are grounded before refueling for the same reason: a spark near fuel vapor could start a fire.</p>`,
            },
            {
                h: 'Measuring charge: the coulomb',
                html: R`
                <p>Charge is measured in <strong>coulombs</strong> (symbol <strong>C</strong>), after the French scientist
                   Charles-Augustin de Coulomb. One electron carries a very, very small charge:</p>
                <div class="ca-formula">\[ e = 1.6\times10^{-19}\ \text{C} \quad (\text{that is } 0.000\,000\,000\,000\,000\,000\,16\ \text{C}) \]</div>
                <p>So it takes about \(6.25\times10^{18}\) electrons — six and a quarter billion billion — to make 1 coulomb.
                   Static charges are much smaller than a coulomb, so we use smaller units:</p>
                <table>
                    <tr><th>Unit</th><th>Size</th><th>Electrons</th></tr>
                    <tr><td>1 microcoulomb (µC)</td><td>one millionth of a coulomb</td><td>6.25 trillion (6,250 billion)</td></tr>
                    <tr><td>1 nanocoulomb (nC)</td><td>one billionth of a coulomb</td><td>6.25 billion</td></tr>
                </table>
                <p>Turned around: <strong>one billion electrons carry 0.16 nC</strong>, and <strong>one trillion electrons carry
                   0.16 µC</strong>. A rubbed balloon typically carries somewhere around 10 to 100 nC.</p>
                <ul>
                    <li>A balloon gains 75 billion electrons: \(75\times0.16=12\), so its charge is \(-12\) nC.</li>
                    <li>A rod has a charge of \(+8\) nC: it is missing \(8\times6.25=50\) billion electrons.</li>
                </ul>
                <p><strong>Sharing charge.</strong> When two <em>identical</em> metal spheres touch, electrons flow until both
                   carry the same charge. Charge is conserved, so each gets half of the total:</p>
                <div class="ca-formula">\[ q_{\text{each}} = \frac{q_1 + q_2}{2} \]</div>
                <p>Spheres with \(+10\) nC and \(-4\) nC: the total is \(+6\) nC, so each ends with \(+3\) nC. Keep the signs!</p>
                ${F.row(spheres(['A', 'B'], ['+10 nC', '−4 nC']), spheres(['A', 'B'], ['+3 nC', '+3 nC']))}
                <div class="ca-warn">Add the charges <strong>with their signs</strong> before halving: \(\frac{10+(-4)}{2}=3\), not
                   \(\frac{10+4}{2}=7\).</div>`,
            },
        ],

        summary: [
            { topic: 'Atoms', points: [
                'Protons (+) and neutrons (0) in the nucleus; electrons (−) around it.',
                'Neutral atom: protons = electrons. Net charge = protons − electrons.',
            ] },
            { topic: 'Charging', points: [
                'Only electrons move. Gain electrons → negative; lose electrons → positive.',
                'Rubbing: the material nearer the − end of the series takes electrons.',
                'Charge is conserved: the two objects get equal and opposite charges.',
            ] },
            { topic: 'Forces', points: [
                'Like charges repel; unlike charges attract.',
                'A charged object attracts a neutral one (polarization). Only repulsion proves a charge.',
                'Contact gives the same sign; induction gives the opposite sign.',
            ] },
            { topic: 'Materials & safety', points: [
                'Conductors (metals) have free electrons; insulators do not.',
                'Grounding lets charge flow to the Earth. Lightning is a giant spark: go indoors when thunder roars.',
            ] },
            { topic: 'Numbers', points: [
                R`\(e=1.6\times10^{-19}\) C. 1 billion electrons = 0.16 nC; 1 nC = 6.25 billion electrons.`,
                R`Identical touching spheres: each gets \(\frac{q_1+q_2}{2}\).`,
            ] },
        ],

        examples: [
            {
                title: 'The charge of an ion',
                q: R`A sodium atom has 11 protons and 12 neutrons. It loses one electron. What is its charge now, in units of \(e\)?`,
                fig: atom(11, 12, 10),
                steps: [
                    R`A neutral sodium atom has as many electrons as protons: 11.`,
                    R`After losing one, it has 10 electrons. Neutrons have no charge, so ignore the 12.`,
                    R`Net charge \(=11-10=+1\). It is a positive ion.`,
                ],
                answer: R`\(+1\)`,
            },
            {
                title: 'Rubbing two materials',
                q: R`A PVC pipe is rubbed with a wool cloth. Use the triboelectric list in the tutorial. Which way do electrons move, and what charge does each object get?`,
                steps: [
                    R`Wool is number 5 in the list; PVC pipe is number 12, nearer the − end.`,
                    R`The material nearer the − end grabs electrons, so electrons move from the wool to the PVC pipe.`,
                    R`The PVC pipe gains electrons and becomes negative; the wool loses electrons and becomes positive.`,
                ],
                answer: 'Electrons move from wool to PVC; PVC −, wool +.',
            },
            {
                title: 'Counting electrons into nanocoulombs',
                q: R`A balloon rubbed on hair picks up 50 billion extra electrons. One billion electrons carry 0.16 nC. What is the balloon's charge?`,
                steps: [
                    R`Charge \(=50\times0.16=8\) nC.`,
                    R`The balloon <em>gained</em> electrons, so the charge is negative.`,
                ],
                answer: R`\(-8\) nC`,
            },
            {
                title: 'From charge back to electrons',
                q: R`A glass rod has a charge of \(+12\) nC. How many electrons did it lose? (1 nC is the charge of 6.25 billion electrons.)`,
                steps: [
                    R`Positive means it lost electrons.`,
                    R`Number lost \(=12\times6.25=75\) billion electrons.`,
                ],
                answer: '75 billion electrons',
            },
            {
                title: 'Two spheres share their charge',
                q: R`Identical metal spheres A and B carry \(+14\) nC and \(-6\) nC. They are touched together and then separated. What charge does each carry now?`,
                fig: spheres(['A', 'B'], ['+14 nC', '−6 nC']),
                steps: [
                    R`Total charge (with signs): \(14+(-6)=+8\) nC. This total is conserved.`,
                    R`The spheres are identical, so they share it equally: \(\frac{8}{2}=+4\) nC each.`,
                    R`Check: A lost 10 nC of positive charge (really, 62.5 billion electrons flowed from B to A).`,
                ],
                answer: R`\(+4\) nC each`,
            },
            {
                title: 'Three spheres, one at a time',
                q: R`Identical metal spheres carry A \(=+16\) nC, B \(=0\), C \(=-4\) nC. A touches B and is moved away; then A touches C and is moved away. What is the charge on each sphere at the end?`,
                fig: spheres(['A', 'B', 'C'], ['+16 nC', '0', '−4 nC']),
                steps: [
                    R`A and B share \(16+0=16\) nC: each gets \(+8\) nC.`,
                    R`Now A (\(+8\)) and C (\(-4\)) share \(8+(-4)=4\) nC: each gets \(+2\) nC.`,
                    R`Final: A \(=+2\) nC, B \(=+8\) nC, C \(=+2\) nC. Check: \(2+8+2=12=16+0-4\). ✓`,
                ],
                answer: R`A \(+2\) nC, B \(+8\) nC, C \(+2\) nC`,
            },
        ],

        practice: [
            {
                id: 'particle-facts', name: 'Protons, neutrons and electrons', level: 1,
                gen(rng) {
                    const el = rng.pick(ELEMENTS.filter(x => x.p >= 3));
                    const bank = [
                        ['Which particle has a negative charge?', 'the electron', ['the proton', 'the neutron', 'the nucleus'], 'Electrons carry negative charge; protons are positive and neutrons are neutral.'],
                        ['Which particle has a positive charge?', 'the proton', ['the electron', 'the neutron', 'the whole atom'], "Protons carry positive charge, exactly as big as an electron's negative charge."],
                        ['Which particle has no electric charge at all?', 'the neutron', ['the proton', 'the electron', 'the ion'], 'Neutrons have no charge; that is where their name comes from (neutral).'],
                        ['Which particles are found in the nucleus of an atom?', 'protons and neutrons', ['protons and electrons', 'electrons and neutrons', 'electrons only'], 'The nucleus holds the protons and neutrons; electrons move around it.'],
                        ['When you rub a balloon on your hair, which particles move from one to the other?', 'electrons', ['protons', 'neutrons', 'whole atoms'], 'Only electrons move; protons and neutrons are locked in the nuclei.'],
                        ['Which of these particles is by far the lightest?', 'the electron', ['the proton', 'the neutron', 'They all have the same mass.'], 'An electron has only about 1/1836 of the mass of a proton or neutron.'],
                        ['Where is almost all of the mass of an atom?', 'in the nucleus', ['in the electrons', 'spread evenly through the atom', 'in the empty space around the nucleus'], 'Protons and neutrons are far heavier than electrons, and they are all in the nucleus.'],
                        ['A normal atom is neutral because…', 'it has the same number of protons and electrons', ['it has the same number of protons and neutrons', 'it has no electrons', 'its neutrons cancel out its protons'], "Each proton's + charge is cancelled by one electron's − charge. Neutrons have no charge."],
                        [`Every atom with ${el.p} protons is ${el.name}. The number of protons tells you…`, 'which element the atom is', ['the charge of the atom', 'the number of neutrons', 'how fast the electrons move'], 'The number of protons (the atomic number) decides the element.'],
                        ['A proton and an electron are placed near each other. They…', 'attract each other', ['repel each other', 'do not push or pull each other', 'attract only if they touch'], 'Opposite charges attract, even without touching.'],
                        ['Two electrons are placed near each other. They…', 'repel each other', ['attract each other', 'do not push or pull each other', 'stick together'], 'Like charges repel.'],
                        ['Why do protons not move from one object to another when you rub them together?', 'They are held tightly inside the nucleus.', ['They have no charge.', 'They are much smaller than electrons.', 'They are pushed back by the neutrons.'], 'Protons sit in the nucleus, held there very strongly; only outer electrons can be pulled away.'],
                        ['An atom that has gained or lost electrons is called…', 'an ion', ['a neutron', 'a nucleus', 'a conductor'], 'An ion is an atom with unequal numbers of protons and electrons.'],
                        [`A neutral ${el.name} atom has ${el.p} protons and ${el.n} neutrons. How many electrons does it have?`, String(el.p), [String(el.n === el.p ? el.p + 1 : el.n), String(el.p + el.n), String(el.p - 1)], 'A neutral atom has as many electrons as protons; neutrons do not count.'],
                        [`How does the charge of one electron compare with the charge of one proton?`, 'same size, opposite sign', ['the electron’s is much smaller', 'the electron’s is much bigger', 'they are exactly the same, sign and all'], 'The charges are equal in size and opposite in sign, so one proton and one electron cancel.'],
                    ];
                    const [q, right, wrong, why] = rng.pick(bank);
                    return mk(q, CA.mc(rng, right, wrong), why, { type: 'fact', q, right });
                },
            },
            {
                id: 'net-charge-atom', name: 'The charge of an atom or ion', level: 1,
                gen(rng) {
                    const useFig = rng.bool(0.55);
                    const pool = useFig ? ELEMENTS.filter(x => x.p >= 2 && x.p <= 11) : ELEMENTS.filter(x => x.p >= 3);
                    const el = rng.pick(pool);
                    let d; do { d = rng.int(-3, 3); } while ((useFig && (d === 0 && rng.bool(0.6))) || el.p - d < 1 || (useFig && el.p - d > 18));
                    const e = el.p - d;   // d = net charge
                    let q, sol;
                    if (useFig) {
                        q = R`The diagram shows an atom or ion of ${el.name}. What is its overall charge, in units of \(e\)? (Use a minus sign for a negative charge, and 0 if it is neutral.)`;
                        sol = R`Count: ${el.p} protons and ${e} electrons (ignore the neutrons). Net charge \(=${el.p}-${e}=${sgT(d)}\).`;
                    } else {
                        const style = d === 0 ? 0 : rng.int(0, 1);
                        if (style === 0) q = R`${cap(an(el.name))} particle has ${el.p} protons, ${el.n} neutrons and ${e} electrons. What is its overall charge, in units of \(e\)? (Use a minus sign for negative, 0 for neutral.)`;
                        else q = R`${cap(an(el.name))} atom has ${el.p} protons. It ${d > 0 ? 'loses' : 'gains'} ${Math.abs(d)} electron${Math.abs(d) > 1 ? 's' : ''}. What is its charge now, in units of \(e\)? (Use a minus sign for negative.)`;
                        sol = style === 0 ? R`Net charge \(=\) protons \(-\) electrons \(=${el.p}-${e}=${sgT(d)}\). Neutrons don't count.`
                            : R`A neutral atom has ${el.p} electrons; now it has ${e}. Net charge \(=${el.p}-${e}=${sgT(d)}\).`;
                    }
                    return mk(q, CA.num(d), sol, { type: 'atom', p: el.p, n: el.n, e, fig: useFig }, useFig ? atom(el.p, el.n, e) : null);
                },
            },
            {
                id: 'like-unlike', name: 'Attract, repel, or nothing?', level: 1,
                gen(rng) {
                    const kinds = ['pos', 'neg', 'neu'];
                    const k1 = rng.pick(kinds), k2 = rng.pick(kinds);
                    const [o1, o2] = rng.sample(OBJECTS, 2);
                    const f = forceOf(k1, k2);
                    const useFig = rng.bool(0.5);
                    const q = useFig
                        ? R`The figure shows the charges on ${an(o1)} and ${an(o2)} (a neutral object has equal + and − charges). The two are brought close together. What happens?`
                        : R`${cap(an(KIND_WORD[k1]))} ${o1} is brought close to ${an(KIND_WORD[k2])} ${o2}. What happens?`;
                    const why = f === 'none' ? 'Neither object is charged, so there is no electric force.'
                        : k1 === 'neu' || k2 === 'neu' ? 'A charged object attracts a neutral one: it polarizes it, pulling the opposite charges nearer.'
                            : f === 'repel' ? 'Both have the same sign, and like charges repel.' : 'They have opposite signs, and unlike charges attract.';
                    return mk(q, CA.mc(rng, FORCE_CHOICES[f], [FORCE_CHOICES.attract, FORCE_CHOICES.repel, FORCE_CHOICES.none], { keepOrder: true }), why,
                        { type: 'force', k1, k2, fig: useFig }, useFig ? pair(k1, k2, o1, o2) : null);
                },
            },
            {
                id: 'conductor-insulator', name: 'Conductor or insulator?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind === 0) {
                        const isC = rng.bool(), mat = rng.pick(isC ? CONDUCTORS : INSULATORS);
                        const right = isC ? 'a conductor' : 'an insulator';
                        return mk(R`Is ${mat} a good electrical conductor or an insulator?`, CA.mc(rng, right, ['a conductor', 'an insulator'], { keepOrder: true }),
                            isC ? R`${cap(mat)} has charges that can move freely (free electrons or ions), so it is a conductor.` : R`${cap(mat)} holds its electrons tightly, so it is an insulator.`, { type: 'cond', items: [mat], right });
                    }
                    if (kind === 1 || kind === 2) {
                        const wantC = kind === 1, right = rng.pick(wantC ? CONDUCTORS : INSULATORS), wrong = rng.sample(wantC ? INSULATORS : CONDUCTORS, 3);
                        return mk(R`Which of these materials is ${wantC ? 'a good conductor' : 'an insulator'}?`, CA.mc(rng, right, wrong),
                            wantC ? R`${cap(right)} conducts; ${wrong.join(', ')} are insulators.` : R`${cap(right)} is an insulator; ${wrong.join(', ')} conduct.`, { type: 'cond', items: [right, ...wrong], right });
                    }
                    if (kind === 3) {
                        const right = rng.pick(COND_OBJ), wrong = rng.sample(INS_OBJ, 3);
                        return mk(R`A circuit has a battery, a bulb and a gap between two clips. Which object, clipped across the gap, will make the bulb light?`, CA.mc(rng, right, wrong),
                            R`Only a conductor lets charge flow across the gap. ${cap(right)} conducts; the other objects are insulators.`, { type: 'cond', items: [right, ...wrong], right });
                    }
                    const right = rng.pick(['rubber', 'plastic', 'ceramic', 'glass']), wrong = rng.sample(['copper', 'aluminum', 'steel', 'salt water', 'brass'], 3);
                    const use = rng.pick(['the coating of an electric wire', 'the handle of an electrician’s screwdriver', 'the case of a plug', 'the gloves an electrician wears']);
                    return mk(R`Which material is the best choice for ${use}, to keep people safe?`, CA.mc(rng, right, wrong),
                        R`It must be an insulator so that charge cannot flow into the person: ${right}.`, { type: 'cond', items: [right, ...wrong], right });
                },
            },
            {
                id: 'gain-lose', name: 'Gaining and losing electrons', level: 1,
                gen(rng) {
                    const obj = rng.pick(['balloon', 'comb', 'pen', 'PVC pipe', 'plastic ruler', 'foam plate', 'rubber rod', 'metal sphere on a plastic stand', 'plastic straw', 'metal can on a foam block']);
                    const kind = rng.int(0, 2);
                    const CH = ['positive', 'negative', 'neutral'];
                    if (kind === 0) {
                        const n = rng.pick([5, 10, 20, 25, 40, 50, 60, 75, 80, 100, 150, 200]), gain = rng.bool();
                        const right = gain ? 'negative' : 'positive';
                        return mk(R`A neutral ${obj} ${gain ? 'gains' : 'loses'} ${n} billion electrons. What kind of charge does it have now?`, CA.mc(rng, right, CH, { keepOrder: true }),
                            R`${gain ? 'Extra electrons make it negative.' : 'Fewer electrons than protons leaves it positive.'}`, { type: 'gl', start: 0, change: gain ? n : -n });
                    }
                    if (kind === 1) {
                        // start with an excess (+) or shortage (−) of electrons, then change
                        const a = rng.pick([10, 20, 30, 40, 50]), startNeg = rng.bool();
                        let b; do { b = rng.pick([10, 20, 30, 40, 50, 60, 70, 80]); } while (b === a && rng.bool(0.7));
                        const gain = rng.bool();
                        const excess = (startNeg ? a : -a) + (gain ? b : -b);   // extra electrons
                        const right = excess > 0 ? 'negative' : excess < 0 ? 'positive' : 'neutral';
                        return mk(R`A ${obj} has ${a} billion ${startNeg ? 'extra electrons' : 'fewer electrons than protons'}. Then it ${gain ? 'gains' : 'loses'} ${b} billion electrons. What kind of charge does it have now?`,
                            CA.mc(rng, right, CH, { keepOrder: true }),
                            R`Extra electrons: \(${startNeg ? a : -a} ${gain ? '+' : '-'} ${b} = ${excess}\) billion. ${excess > 0 ? 'More electrons than protons: negative.' : excess < 0 ? 'Fewer electrons than protons: positive.' : 'Balanced: neutral.'}`,
                            { type: 'gl', start: startNeg ? a : -a, change: gain ? b : -b });
                    }
                    const pos = rng.bool();
                    const right = pos ? 'lost electrons' : 'gained electrons';
                    return mk(R`A ${obj} becomes ${pos ? 'positively' : 'negatively'} charged after being rubbed. This happened because it…`,
                        CA.mc(rng, right, ['gained electrons', 'lost electrons', 'gained protons', 'lost protons'], { keepOrder: true }),
                        R`Only electrons move; protons stay in the nuclei. ${pos ? 'Losing electrons leaves more protons than electrons.' : 'Extra electrons make it negative.'}`, { type: 'gl', why: pos ? 'pos' : 'neg' });
                },
            },
            {
                id: 'rub-series', name: 'Charging by rubbing: use the series', level: 2,
                gen(rng) {
                    const [i, j] = rng.sample(TRIBO.map((_, k) => k), 2);
                    const A = TRIBO[i], B = TRIBO[j];
                    const negOne = i > j ? A : B, posOne = i > j ? B : A;
                    const kind = rng.int(0, 1);
                    const q0 = R`Use this simple triboelectric series. A piece of ${A} is rubbed with a piece of ${B}.`;
                    if (kind === 0) {
                        const right = `The ${negOne} becomes negative and the ${posOne} becomes positive.`;
                        const wrong = [`The ${posOne} becomes negative and the ${negOne} becomes positive.`, 'Both become negative.', `Only the ${negOne} becomes charged; the ${posOne} stays neutral.`];
                        return mk(R`${q0} What charge does each one get?`, CA.mc(rng, right, wrong),
                            R`The ${negOne} (number ${TRIBO.indexOf(negOne) + 1}) is nearer the − end than the ${posOne} (number ${TRIBO.indexOf(posOne) + 1}), so it grabs electrons and becomes negative. The ${posOne} is left equally positive.`,
                            { type: 'tribo', A, B, neg: negOne }, triboFig());
                    }
                    const right = `Electrons move from the ${posOne} to the ${negOne}.`;
                    const wrong = [`Electrons move from the ${negOne} to the ${posOne}.`, `Protons move from the ${posOne} to the ${negOne}.`, `Protons move from the ${negOne} to the ${posOne}.`];
                    return mk(R`${q0} Which particles move, and which way?`, CA.mc(rng, right, wrong),
                        R`Only electrons move. The ${negOne} is lower in the list (nearer the − end), so it takes electrons from the ${posOne}.`, { type: 'tribo', A, B, neg: negOne }, triboFig());
                },
            },
            {
                id: 'electrons-to-charge', name: 'Electrons → charge', level: 2,
                gen(rng) {
                    const obj = rng.pick(['balloon', 'plastic comb', 'glass rod', 'PVC pipe', 'foam cup', 'metal sphere', 'plastic ruler', 'plastic slide', 'rubber rod']);
                    const micro = rng.bool(0.3), gain = rng.bool();
                    const n = micro ? rng.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 100, 125]) : rng.pick([10, 20, 25, 30, 40, 45, 50, 60, 75, 80, 100, 125, 150, 200, 250, 300, 400, 500]);
                    const big = micro ? 'trillion' : 'billion', unit = micro ? 'µC' : 'nC';
                    const q = r4(n * 0.16), val = gain ? -q : q;
                    const how = rng.pick(['After being rubbed,', 'During a dry winter day,', 'After a few seconds on a running belt,', 'In a science demonstration,']);
                    return mk(R`${how} a neutral ${obj} ${gain ? 'gains' : 'loses'} ${n} ${big} electrons. One ${big} electrons carry 0.16 ${unit}. What is the ${obj}'s charge, in ${unit}? (Use a minus sign for a negative charge.)`,
                        CA.num(val, unit),
                        R`Size: \(${n}\times0.16=${tn(q)}\) ${unit}. It ${gain ? 'gained electrons, so it is negative' : 'lost electrons, so it is positive'}: \(${sgT(val)}\) ${unit}.`,
                        { type: 'e2q', n, gain, micro });
                },
            },
            {
                id: 'charge-to-electrons', name: 'Charge → electrons', level: 2,
                gen(rng) {
                    const obj = rng.pick(['balloon', 'plastic comb', 'glass rod', 'PVC pipe', 'foam plate', 'metal sphere', 'acrylic rod', 'rubber rod']);
                    const micro = rng.bool(0.3), neg = rng.bool();
                    const qv = rng.bool(0.6) ? rng.pick([0.8, 1.6, 2.4, 3.2, 4, 4.8, 6.4, 8, 12, 16, 20, 24, 32, 40]) : rng.int(1, 30);
                    const n = r4(qv * 6.25);
                    const big = micro ? 'trillion' : 'billion', unit = micro ? 'µC' : 'nC';
                    const kind = rng.int(0, 1);
                    const q = kind === 0
                        ? R`A ${obj} has a charge of ${neg ? '−' : '+'}${tn(qv)} ${unit}. 1 ${unit} is the charge of 6.25 ${big} electrons. How many ${big} electrons did the ${obj} ${neg ? 'gain' : 'lose'}?`
                        : R`After rubbing, a ${obj} carries ${neg ? '−' : '+'}${tn(qv)} ${unit}. How many ${big} electrons has it ${neg ? 'gained' : 'lost'}? (1 ${unit} = the charge of 6.25 ${big} electrons.)`;
                    return mk(q, CA.num(n, `${big}`),
                        R`\(${tn(qv)}\times6.25=${tn(n)}\) ${big} electrons ${neg ? 'gained (it is negative)' : 'lost (it is positive)'}.`, { type: 'q2e', qv, micro });
                },
            },
            {
                id: 'transfer-conservation', name: 'Charge is conserved when rubbing', level: 2,
                gen(rng) {
                    const pairs = [['PVC pipe', 'wool cloth', -1], ['glass rod', 'silk cloth', 1], ['balloon', 'head of hair', -1], ['Teflon rod', 'piece of rabbit fur', -1], ['plastic comb', 'nylon sweater', -1], ['nylon rod', 'Teflon sheet', 1], ['plastic ruler', 'cotton shirt', -1]];
                    const [rod, cloth, sgn] = rng.pick(pairs);
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const qv = rng.int(2, 60) * (rng.bool(0.4) ? 0.5 : 1);
                        return mk(R`A neutral ${rod} is rubbed with a neutral ${cloth}. Afterward the ${rod} has a charge of ${sg(sgn * qv)} nC. What is the charge on the ${cloth}, in nC? (Use a minus sign for negative.)`,
                            CA.num(-sgn * qv, 'nC'), R`Charge is conserved: the total stays 0, so the ${cloth} has the opposite charge, \(${sgT(-sgn * qv)}\) nC.`, { type: 'cons', a: 0, b: 0, c: sgn * qv, ask: 'other' });
                    }
                    if (kind === 1) {
                        const qv = rng.pick([2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48]);
                        return mk(R`A neutral ${rod} is rubbed with a neutral ${cloth}. Afterward the ${cloth} has a charge of ${sg(-sgn * qv)} nC. How many billion electrons moved between them? (1 nC = the charge of 6.25 billion electrons.)`,
                            CA.num(r4(qv * 6.25), 'billion'), R`The ${cloth} has ${sg(-sgn * qv)} nC, so ${tn(qv)} nC of charge moved: \(${qv}\times6.25=${tn(r4(qv * 6.25))}\) billion electrons, from the ${sgn < 0 ? cloth : rod} to the ${sgn < 0 ? rod : cloth}.`, { type: 'cons', qv });
                    }
                    let a, b, c; do { a = rng.int(-10, 10); b = rng.int(-10, 10); c = a + sgn * rng.int(5, 30); } while (a === 0 && b === 0);
                    return mk(R`Before rubbing, a ${rod} has a charge of ${sg(a)} nC and a ${cloth} has ${sg(b)} nC. After rubbing them together, the ${rod} has ${sg(c)} nC. What is the charge on the ${cloth} now, in nC?`,
                        CA.num(a + b - c, 'nC'), R`Total charge is conserved: \(${sgT(a)}+${br(b)}=${sgT(a + b)}\) nC before, so the ${cloth} has \(${sgT(a + b)}-${br(c)}=${sgT(a + b - c)}\) nC.`, { type: 'cons', a, b, c, ask: 'other' });
                },
            },
            {
                id: 'share-charge', name: 'Two spheres touch and share', level: 2,
                gen(rng) {
                    let a, b; do { a = rng.int(-24, 30); b = rng.int(-24, 30); } while ((a + b) % 2 || a === b || (a === 0 && b === 0));
                    const f = (a + b) / 2, kind = rng.int(0, 2);
                    const lab = ['A', 'B'], txt = [`${sg(a)} nC`, `${sg(b)} nC`];
                    const surf = rng.pick(['on insulating stands', 'hanging from silk threads', 'on plastic stands']);
                    if (kind === 0) {
                        return mk(R`Two identical metal spheres ${surf} carry ${sg(a)} nC (A) and ${sg(b)} nC (B). They are touched together and then separated. What is the charge on sphere A now, in nC?`,
                            CA.num(f, 'nC'), R`Share the total: \(\frac{${sgT(a)}+${br(b)}}{2}=\frac{${sgT(a + b)}}{2}=${sgT(f)}\) nC on each sphere.`, { type: 'share', a, b, ask: 'final' }, spheres(lab, txt));
                    }
                    if (kind === 1) {
                        return mk(R`Identical metal spheres A (${sg(a)} nC) and B (${sg(b)} nC) ${surf} are made to touch, then pulled apart. By how many nC does the charge on sphere A change? (Give the size of the change.)`,
                            CA.num(Math.abs(a - f), 'nC'), R`Each ends with \(\frac{${sgT(a)}+${br(b)}}{2}=${sgT(f)}\) nC, so A changes by \(|${sgT(a)}-${br(f)}|=${tn(Math.abs(a - f))}\) nC.`, { type: 'share', a, b, ask: 'change' }, spheres(lab, txt));
                    }
                    return mk(R`Sphere A carries ${sg(a)} nC. It touches an identical metal sphere B, and afterward each sphere carries ${sg(f)} nC. What charge did B have before they touched, in nC?`,
                        CA.num(b, 'nC'), R`Total after \(=2\times${br(f)}=${sgT(2 * f)}\) nC, the same as before. So B had \(${sgT(2 * f)}-${br(a)}=${sgT(b)}\) nC.`, { type: 'share', a, b, ask: 'before' }, spheres(lab, [`${sg(a)} nC`, '?']));
                },
            },
            {
                id: 'induction-sign', name: 'Induction and polarization', level: 2,
                gen(rng) {
                    const s = rng.pick(['pos', 'neg']), W = { pos: 'positive', neg: 'negative' }, opp = s === 'pos' ? 'neg' : 'pos';
                    const rod = rng.pick(['rod', 'plastic rod', 'acrylic rod', 'comb', 'plastic ruler', 'wand']);
                    const tgt = rng.pick(['metal sphere on an insulating stand', 'metal can on a foam block', 'metal ball hanging from a silk thread']);
                    const CH = ['positive', 'negative', 'no charge'];
                    const kind = rng.int(0, 6);
                    const R0 = R`${cap(an(W[s] + 'ly charged'))} ${rod}`;
                    if (kind === 0) return mk(R`${R0} is held near the left side of a neutral ${tgt}, without touching it. What charge appears on the left side of the ${tgt.split(' ').slice(0, 2).join(' ')} (the side nearest the ${rod})?`,
                        CA.mc(rng, W[opp], CH, { keepOrder: true }), R`${s === 'neg' ? 'The rod pushes free electrons away' : 'The rod pulls free electrons toward it'}, so the near side becomes ${W[opp]}.`, { type: 'ind', s, kind });
                    if (kind === 1) return mk(R`${R0} is held near the left side of a neutral ${tgt}, without touching it. What charge appears on the far (right) side?`,
                        CA.mc(rng, W[s], CH, { keepOrder: true }), R`The near side becomes ${W[opp]}, so the far side is left ${W[s]} — the same sign as the ${rod}.`, { type: 'ind', s, kind });
                    if (kind === 2) return mk(R`${R0} is held near a neutral ${tgt}, without touching it. While the ${rod} is there, what is the <em>overall</em> charge of the ${tgt.split(' ').slice(0, 2).join(' ')}?`,
                        CA.mc(rng, 'no charge', CH, { keepOrder: true }), R`The charges only separate; nothing is added or removed, so the total is still zero (neutral).`, { type: 'ind', s, kind });
                    if (kind === 3) return mk(R`${R0} touches a neutral ${tgt} and is then taken away. What charge is left on the ${tgt.split(' ').slice(0, 2).join(' ')}?`,
                        CA.mc(rng, W[s], CH, { keepOrder: true }), R`Charging by contact: some charge flows onto the metal, which gets the same sign as the ${rod}: ${W[s]}.`, { type: 'ind', s, kind });
                    if (kind === 4) return mk(R`${R0} is held near a neutral ${tgt}. Without moving the ${rod}, you touch the far side with your finger, take your finger away, and then remove the ${rod}. What charge is left on the ${tgt.split(' ').slice(0, 2).join(' ')}?`,
                        CA.mc(rng, W[opp], CH, { keepOrder: true }), R`Charging by induction gives the opposite sign: ${s === 'neg' ? 'electrons pushed away by the rod escaped through you' : 'electrons pulled by the rod flowed in through you'}, leaving it ${W[opp]}.`, { type: 'ind', s, kind });
                    if (kind === 5) {
                        const right = s === 'neg' ? 'It pushes electrons in the wall slightly away, so the wall surface nearest it becomes slightly positive.' : 'It pulls electrons in the wall slightly closer, so the wall surface nearest it becomes slightly negative.';
                        const wrong = ['The wall was already charged with the opposite sign.', `The ${rod} has become magnetic.`, 'Air pressure pushes it against the wall.'];
                        return mk(R`${R0} sticks to a neutral wall. Why?`, CA.mc(rng, right, wrong), R`Polarization: the opposite charges in the wall end up closer to the ${rod} than the like charges, so attraction wins.`, { type: 'ind', s, kind });
                    }
                    const right = 'It still bends toward the rod.';
                    return mk(R`A ${W[s]}ly charged rod held near a thin stream of tap water makes the stream bend toward it. What happens if a ${W[opp]}ly charged rod is used instead?`,
                        CA.mc(rng, right, ['It bends away from the rod.', 'It does not bend at all.', 'The water stops flowing.']), R`The water is neutral, and a charged object attracts a neutral one whatever its sign (polarization).`, { type: 'ind', s, kind });
                },
            },
            {
                id: 'static-safety', name: 'Sparks, grounding and lightning', level: 2,
                gen(rng) {
                    const sec = rng.pick([3, 6, 9, 12, 15]);
                    const bank = [
                        ['Why do you get more static shocks in winter?', 'Dry air lets charge build up instead of leaking away.', ['Cold air contains more electrons.', 'Electrons move faster when it is cold.', 'Winter clothes are made of metal.'], 'In dry air charge builds up on you; in humid air it leaks away into the damp air.'],
                        ['During a thunderstorm, which place is the safest?', 'inside a building', ['under a tall tree', 'standing in an open field', 'in a swimming pool'], 'A building gives the safest shelter; trees, open ground and water are dangerous.'],
                        ['A car with a metal roof protects you from lightning mainly because…', 'the metal body carries the charge around you to the ground', ['the rubber tires insulate it from the ground', 'cars are too low to be struck', 'the glass windows block electricity'], 'The metal shell conducts the charge around the outside; the tires have nothing to do with it.'],
                        ['What does a lightning rod on a tall building do?', 'It gives lightning a safe conducting path to the ground.', ['It pushes lightning away from the building.', 'It stores the lightning’s charge for later.', 'It is made of plastic so lightning cannot pass through.'], 'The rod and its thick cable conduct the charge safely into the ground.'],
                        ['Why is a fuel truck connected to the ground with a wire before fuel is pumped?', 'so built-up charge flows away instead of making a spark', ['to make the fuel flow faster', 'to charge the truck’s battery', 'to keep the fuel cold'], 'Grounding lets charge drain away, so no spark can ignite the fuel vapor.'],
                        ['You are playing outside and hear thunder. What should you do?', 'Go indoors right away.', ['Wait until you can see the lightning.', 'Shelter under a tree.', 'Keep playing until it rains.'], 'If you can hear thunder, lightning is close enough to strike you.'],
                        ['What is lightning?', 'a giant spark between a charged cloud and the ground or another cloud', ['fire falling from the sky', 'sunlight reflected by the clouds', 'magnetism escaping from the clouds'], 'Lightning is an enormous spark that discharges a thundercloud.'],
                        [`You see a lightning flash and hear the thunder ${sec} seconds later. Why the delay?`, 'Light travels much faster than sound.', ['The thunder is made after the lightning has finished.', 'Sound travels faster than light.', 'The cloud waits before it rumbles.'], 'Light arrives almost instantly; sound covers only about 1 km every 3 seconds.'],
                        ['After walking across a carpet, you get a shock from a metal doorknob. Why?', 'Your body picked up extra charge, which jumps as a spark to the metal.', ['The doorknob is always charged.', 'The carpet is wired to the mains.', 'Metal makes its own electricity.'], 'Rubbing on the carpet charged you; the charge jumps to the conducting metal as a spark.'],
                        ['What does “grounding” an object mean?', 'connecting it to the Earth with a conductor so charge can flow away', ['wrapping it in plastic', 'burying it to keep it cool', 'giving it protons from the ground'], 'The Earth can take or give any amount of charge, so a grounded object becomes neutral.'],
                        ['Why are electric wires covered in plastic?', 'Plastic is an insulator, so charge cannot flow into you.', ['Plastic helps the current flow faster.', 'Plastic is a conductor that carries extra current.', 'Plastic makes the wire magnetic.'], 'Plastic is an insulator, so the current stays in the copper.'],
                        ['Why do clothes stick together when they come out of the dryer?', 'Tumbling rubs them and charges them; opposite charges attract.', ['They are still wet.', 'They have become magnetic.', 'Hot fabric is sticky.'], 'Rubbing in the dryer moves electrons between fabrics; opposite charges attract.'],
                        ['Why is it dangerous to fly a kite near power lines or in a storm?', 'A damp string can conduct charge down to you.', ['Kites attract the wind.', 'The kite will become magnetic.', 'Strings are perfect insulators, so charge builds up on them.'], 'Water makes the string a conductor, so charge can flow down to you.'],
                        ['A lone tree in a field is a bad shelter in a storm because…', 'lightning tends to strike the tallest object around', ['trees attract magnets', 'leaves conduct better than metal', 'trees are always negatively charged'], 'Lightning tends to strike the tallest object, and the charge spreads into the ground around it.'],
                    ];
                    const [q, right, wrong, why] = rng.pick(bank);
                    return mk(q, CA.mc(rng, right, wrong), why, { type: 'fact', q, right });
                },
            },
            {
                id: 'share-three', name: 'Three spheres, one touch at a time', level: 3,
                gen(rng) {
                    let a, b, c; do { a = 4 * rng.int(-6, 8); b = 4 * rng.int(-6, 6); c = 4 * rng.int(-6, 6); } while (new Set([a, b, c]).size < 3);
                    const order = rng.int(0, 1);   // 0: A–B then A–C; 1: A–B then B–C
                    const ab = (a + b) / 2;
                    let fa, fb, fc;
                    if (order === 0) { fa = (ab + c) / 2; fb = ab; fc = fa; } else { fa = ab; fb = (ab + c) / 2; fc = fb; }
                    const ask = rng.pick(['A', 'B', 'C']), val = { A: fa, B: fb, C: fc }[ask];
                    const second = order === 0 ? 'A' : 'B';
                    return mk(R`Three identical metal spheres on insulating stands carry A \(=${sgT(a)}\) nC, B \(=${sgT(b)}\) nC and C \(=${sgT(c)}\) nC. First A touches B and they are separated. Then ${second} touches C and they are separated. What is the final charge on sphere ${ask}, in nC?`,
                        CA.num(val, 'nC'),
                        R`A and B each get \(\frac{${sgT(a)}+${br(b)}}{2}=${sgT(ab)}\). Then ${second} and C each get \(\frac{${sgT(ab)}+${br(c)}}{2}=${sgT((ab + c) / 2)}\). Final: A \(=${sgT(fa)}\), B \(=${sgT(fb)}\), C \(=${sgT(fc)}\) nC.`,
                        { type: 'three', a, b, c, order, ask, topic: `three:${a},${b},${c}` }, spheres(['A', 'B', 'C'], [`${sg(a)} nC`, `${sg(b)} nC`, `${sg(c)} nC`]));
                },
            },
            {
                id: 'share-electrons', name: 'Touching spheres: counting electrons', level: 3,
                gen(rng) {
                    let N, M; do { N = 5 * rng.int(2, 40); M = 5 * rng.int(2, 40); } while ((N + M) % 2 || N === M || ((N - M) / 2) % 5 !== 0 && rng.bool(0.5));
                    const kind = rng.int(0, 1), each = (N - M) / 2;   // extra electrons on each afterward (billions)
                    const q0 = R`Identical metal spheres X and Y sit on insulating stands. X has ${N} billion extra electrons; Y is missing ${M} billion electrons. They touch and are then separated.`;
                    if (kind === 0) {
                        return mk(R`${q0} How many billion electrons moved from X to Y?`, CA.num((N + M) / 2, 'billion'),
                            R`Net extra electrons: \(${N}-${M}=${N - M}\) billion, shared equally: \(${tn(each)}\) billion each (${each >= 0 ? 'extra' : 'missing'}). X went from \(+${N}\) to \(${tn(each)}\), so \(${N}-${br(each)}=${tn((N + M) / 2)}\) billion electrons moved to Y.`,
                            { type: 'se', N, M, kind, topic: `se:${N}` });
                    }
                    const qv = r4(-each * 0.16);
                    return mk(R`${q0} One billion electrons carry 0.16 nC. What is the charge on X afterward, in nC? (Use a minus sign for negative.)`, CA.num(qv, 'nC'),
                        R`Net extra electrons: \(${N}-${M}=${N - M}\) billion, so each sphere has \(${tn(each)}\) billion extra. Charge \(=${tn(-each)}\times0.16=${sgT(qv)}\) nC.`,
                        { type: 'se', N, M, kind, topic: `se:${N}` });
                },
            },
            {
                id: 'electroscope', name: 'The electroscope', level: 3,
                gen(rng) {
                    const s = rng.pick(['pos', 'neg']), W = { pos: 'positive', neg: 'negative' }, opp = s === 'pos' ? 'neg' : 'pos';
                    const rodWord = k => rng.pick(k === 'pos' ? ['a glass rod rubbed with silk (it is positive)', 'a positively charged rod', 'a nylon rod rubbed with Teflon (it is positive)']
                        : ['a PVC pipe rubbed with wool (it is negative)', 'a negatively charged rod', 'a balloon rubbed on hair (it is negative)']);
                    const LEAF = ['The leaves spread farther apart.', 'The leaves move closer together.', 'The leaves do not move.'];
                    const kind = rng.int(0, 6);
                    if (kind === 6) {
                        const rk = rng.pick(['pos', 'neg']), wider = rng.bool(), sign = wider ? rk : (rk === 'pos' ? 'neg' : 'pos');
                        return mk(R`An electroscope is charged, but you do not know the sign. You bring ${rodWord(rk)} near the knob, without touching it, and the leaves ${wider ? 'spread farther apart' : 'move closer together'}. What charge does the electroscope have?`,
                            CA.mc(rng, W[sign], ['positive', 'negative', 'neutral'], { keepOrder: true }),
                            wider ? R`A like charge pushes more charge down into the leaves, so they spread more. The electroscope has the same sign as the rod: ${W[sign]}.` : R`An opposite charge pulls charge up out of the leaves, so they droop. The electroscope has the opposite sign to the rod: ${W[sign]}.`,
                            { type: 'es', kind, rk, wider, sign, topic: 'es6' });
                    }
                    if (kind === 0) {
                        const same = rng.bool(), rk = same ? s : opp;
                        return mk(R`An electroscope has a ${W[s]} charge, so its leaves are spread apart. Then ${rodWord(rk)} is brought near the knob, without touching it. What happens to the leaves?`,
                            CA.mc(rng, same ? LEAF[0] : LEAF[1], LEAF, { keepOrder: true }),
                            same ? R`The rod's like charge pushes more ${W[s]} charge down into the leaves, so they repel more strongly.` : R`The rod's opposite charge pulls some of the ${W[s]} charge up to the knob, so the leaves carry less charge and droop.`,
                            { type: 'es', s, kind, rk, topic: 'es' + kind });
                    }
                    if (kind === 1) return mk(R`An electroscope has a ${W[s]} charge and its leaves are spread. You touch the knob with your finger. What happens to the leaves?`,
                        CA.mc(rng, LEAF[1], LEAF, { keepOrder: true }), R`Your body grounds it: ${s === 'neg' ? 'the extra electrons flow away through you' : 'electrons flow in through you'}, it becomes neutral and the leaves collapse.`, { type: 'es', s, kind, topic: 'es' + kind });
                    if (kind === 2) return mk(R`A neutral electroscope has its leaves together. Then ${rodWord(s)} is brought near the knob, without touching it. What happens to the leaves?`,
                        CA.mc(rng, LEAF[0], LEAF, { keepOrder: true }), R`Induction: the knob gets the opposite charge and both leaves get the ${W[s]} charge, the same sign as each other, so they repel and spread.`, { type: 'es', s, kind, topic: 'es' + kind });
                    const CH = ['positive', 'negative', 'neutral'];
                    if (kind === 3) return mk(R`${cap(rodWord(s))} is brought near the knob of a neutral electroscope, without touching it. What charge do the leaves have?`,
                        CA.mc(rng, W[s], CH, { keepOrder: true }), R`The knob gets the opposite charge, pushing the ${W[s]} charge as far away as possible — onto the leaves.`, { type: 'es', s, kind, topic: 'es' + kind });
                    if (kind === 4) return mk(R`${cap(rodWord(s))} touches the knob of a neutral electroscope and is taken away. The leaves stay apart. What charge is on the leaves?`,
                        CA.mc(rng, W[s], CH, { keepOrder: true }), R`Charging by contact gives the same sign as the rod: ${W[s]}.`, { type: 'es', s, kind, topic: 'es' + kind });
                    return mk(R`${cap(rodWord(s))} is held near the knob of a neutral electroscope. You touch the knob with a finger, remove your finger, and then remove the rod. The leaves spread. What charge does the electroscope have?`,
                        CA.mc(rng, W[opp], CH, { keepOrder: true }), R`This is charging by induction, which gives the opposite sign to the rod: ${W[opp]}.`, { type: 'es', s, kind, topic: 'es' + kind });
                },
            },
        ],

        assignment: [
            ['particle-facts', 3], ['net-charge-atom', 3], ['like-unlike', 3], ['conductor-insulator', 3], ['gain-lose', 3],
            ['rub-series', 4], ['electrons-to-charge', 3], ['charge-to-electrons', 3], ['transfer-conservation', 3], ['share-charge', 4], ['induction-sign', 3], ['static-safety', 3],
            ['share-three', 4], ['share-electrons', 4], ['electroscope', 4],
        ],
    });
})();
