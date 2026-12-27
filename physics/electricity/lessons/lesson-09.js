/* Electricity · Lesson 9: Mains Electricity, AC & Safety */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const { INK, ACCENT, FILL, SHADE } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const nf = x => EL.fmt(x);
    const tx = x => EL.fmt(x).replace(/,/g, '{,}');
    const r6 = x => CA.round(x, 6);
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    const sum = a => a.reduce((s, x) => s + x, 0);
    const A = (v, unit) => (isInt(v) ? CA.num(Math.round(v), unit) : Math.abs(v) < 1 ? EL.ans(r6(v), unit, 0.01) : CA.num(r6(v), unit));
    /** Round to 3 significant figures (for display). */
    const sig3 = x => Number(x.toPrecision(3));
    /** An answer that is not round: shown to 3 significant figures, accepted within 1%. */
    const A3 = (v, unit) => EL.ans(v, unit, 0.01, { show: CA.m(tx(sig3(v))) });
    const SQ2 = Math.SQRT2;
    const fixA = t => t.replace(/(?<![\d)] ?)\b([Aa]) (?=(?:[aei]|o(?!ne)|8|1[18](?![\d,])|1[18]\.\d))/g, '$1n ');
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        q = fixA(q); sol = fixA(sol);
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const list = parts => (parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1]);

    // Household appliances on 120 V (watts chosen so the currents are tidy).
    const APPL = [
        ['space heater', [1200, 1500]], ['hair dryer', [1200, 1500, 1800]], ['microwave oven', [960, 1080, 1200]], ['toaster', [840, 900, 1080]],
        ['coffee maker', [720, 900, 1080]], ['electric kettle', [1200, 1440, 1500]], ['vacuum cleaner', [960, 1200]], ['TV', [120, 180, 240]],
        ['desktop computer', [240, 300, 360]], ['game console', [120, 180]], ['lamp', [60, 72, 96]], ['blender', [360, 480, 600]],
        ['laptop charger', [60, 90, 96]], ['clothes iron', [1080, 1200]], ['slow cooker', [240, 300]], ['air fryer', [1440, 1500]],
        ['electric griddle', [1200, 1320]], ['fan', [60, 96, 120]], ['refrigerator', [180, 240]], ['printer', [36, 48, 60]],
    ];

    // ── Figures ──────────────────────────────────────────────────────────
    /**
     * An oscilloscope screen: a grid of squares and a trace.
     * opt: { cols, rows, amp (squares), per (squares), dc (squares above the middle), phase }.
     */
    function scope(opt) {
        const cols = opt.cols || 10, rows = opt.rows || 8, sq = opt.sq || 22, x0 = 8, y0 = 8, W = cols * sq, H = rows * sq, yc = y0 + H / 2;
        let s = F.rect(x0, y0, W, H, { fill: '#f4fbf6', stroke: INK, width: 1.2 });
        for (let i = 1; i < cols; i++) s += F.line(x0 + i * sq, y0, x0 + i * sq, y0 + H, { stroke: '#b9d8c3', width: 0.8 });
        for (let j = 1; j < rows; j++) s += F.line(x0, y0 + j * sq, x0 + W, y0 + j * sq, { stroke: '#b9d8c3', width: 0.8 });
        s += F.line(x0, yc, x0 + W, yc, { stroke: '#7fb492', width: 1.2 });
        let d = '';
        if (opt.dc != null) d = `M${x0} ${yc - opt.dc * sq} L${x0 + W} ${yc - opt.dc * sq}`;
        else {
            for (let k = 0; k <= 240; k++) {
                const x = x0 + W * k / 240, y = yc - opt.amp * sq * Math.sin(2 * Math.PI * (W * k / 240) / (opt.per * sq) + (opt.phase || 0));
                d += `${k ? 'L' : 'M'}${CA.round(x, 2)} ${CA.round(y, 2)}`;
            }
        }
        s += F.path(d, { stroke: ACCENT, width: 2.2 });
        let h = y0 + H + 6;
        if (opt.caption) { s += F.text(x0 + W / 2, y0 + H + 18, opt.caption, { size: 11 }); h += 16; }
        return F.svg(x0 + W + 8, h, s, { label: 'oscilloscope trace' });
    }
    /** A labeled sine wave for the tutorial: peak, RMS line, period. */
    function sineLabeled() {
        const x0 = 40, y0 = 100, W = 240, amp = 64, per = 160;
        let s = F.line(x0, y0, x0 + W + 8, y0, { stroke: INK }) + F.line(x0, 20, x0, 180, { stroke: INK });
        let d = '';
        for (let k = 0; k <= 240; k++) { const x = x0 + k, y = y0 - amp * Math.sin(2 * Math.PI * k / per); d += `${k ? 'L' : 'M'}${x} ${CA.round(y, 2)}`; }
        s += F.path(d, { stroke: ACCENT, width: 2.2 });
        const yr = y0 - amp / SQ2;
        s += F.line(x0, y0 - amp, x0 + 40, y0 - amp, { dash: '3 3', stroke: INK, width: 1 }) + F.text(x0 - 4, y0 - amp + 4, '+170 V', { anchor: 'end', size: 10 });
        s += F.line(x0, yr, x0 + W, yr, { dash: '5 4', stroke: '#2b8a3e', width: 1.2 }) + F.text(x0 + W + 4, yr + 4, 'RMS 120 V', { anchor: 'start', size: 10, fill: '#2b8a3e' });
        s += F.text(x0 - 4, y0 + amp + 4, '−170 V', { anchor: 'end', size: 10 }) + F.line(x0, y0 + amp, x0 + 120, y0 + amp, { dash: '3 3', stroke: INK, width: 1 });
        s += F.line(x0, 172, x0 + per, 172, { stroke: INK, width: 1 }) + F.line(x0, 166, x0, 178, { stroke: INK, width: 1 }) + F.line(x0 + per, 166, x0 + per, 178, { stroke: INK, width: 1 });
        s += F.text(x0 + per / 2, 190, 'one period T = 1/60 s ≈ 16.7 ms', { size: 10 });
        s += F.text(x0 + W + 6, y0 + 14, 'time', { anchor: 'end', size: 10 }) + F.text(x0 + 4, 16, 'voltage', { anchor: 'start', size: 10 });
        return F.svg(340, 198, s, { label: 'AC waveform with peak and RMS' });
    }
    /** US outlet (NEMA 5-15) face with labels. */
    function outletFig() {
        const X = 92;   // left edge of the cover plate
        let s = F.rect(X, 12, 120, 150, { fill: '#f6f3ea', stroke: INK, width: 1.6 });
        s += F.rect(X + 14, 26, 92, 122, { fill: '#fffdf7', stroke: INK, width: 1.2 });
        s += F.rect(X + 34, 52, 9, 30, { fill: INK, stroke: INK }) + F.rect(X + 78, 55, 7, 24, { fill: INK, stroke: INK });
        s += F.path(`M${X + 52} 116 L${X + 52} 108 A8 8 0 0 1 ${X + 68} 108 L${X + 68} 116 Z`, { fill: INK, stroke: INK });
        const lab = (x, y, anchor, lines) => lines.map((t, i) => F.text(x, y + 13 * i, t, { anchor, size: i ? 10 : 11, bold: !i })).join('');
        s += F.line(X + 34, 67, X - 6, 67, { stroke: INK, width: 1 }) + lab(X - 8, 63, 'end', ['neutral', 'wide slot', 'white wire']);
        s += F.line(X + 85, 67, X + 128, 67, { stroke: INK, width: 1 }) + lab(X + 130, 63, 'start', ['hot (live)', 'narrow slot', 'black wire']);
        s += F.line(X + 68, 111, X + 128, 124, { stroke: INK, width: 1 }) + lab(X + 130, 122, 'start', ['ground', 'round hole', 'green or bare']);
        return F.svg(X + 200, 174, s, { label: 'US outlet' });
    }
    /** Ground symbol at (x, y). */
    const groundSym = (x, y) => F.line(x, y, x, y + 8) + F.line(x - 12, y + 8, x + 12, y + 8, { width: 2 }) + F.line(x - 8, y + 13, x + 8, y + 13, { width: 2 }) + F.line(x - 4, y + 18, x + 4, y + 18, { width: 2 });
    /** A fault: the hot wire touches the metal case; with or without a ground wire. */
    function faultFig(grounded) {
        let s = F.line(10, 40, 150, 40, { stroke: '#222', width: 2.5 }) + F.text(12, 32, 'hot 120 V', { anchor: 'start', size: 11, bold: true });
        s += F.line(10, 70, 150, 70, { stroke: '#999', width: 2.5 }) + F.text(12, 86, 'neutral', { anchor: 'start', size: 11 });
        s += EL.part('fuse', 60, 40);
        s += F.rect(150, 22, 110, 80, { fill: '#e7ecf3', stroke: INK, width: 2 }) + F.text(156, 96, 'metal case', { anchor: 'start', size: 11 });
        s += F.rect(170, 48, 70, 30, { fill: '#fff', stroke: INK, width: 1.2 }) + F.text(205, 67, 'heater', { size: 11 });
        s += F.line(150, 40, 170, 55, { stroke: '#222', width: 2 }) + F.line(150, 70, 170, 70, { stroke: '#999', width: 2 });
        s += F.path('M196 48 L202 38 L198 36 L206 24', { stroke: ACCENT, width: 2.5 }) + F.text(214, 16, 'fault!', { anchor: 'start', size: 11, fill: ACCENT, bold: true });
        if (grounded) {
            s += F.line(258, 90, 286, 90, { stroke: '#2b8a3e', width: 2.5 }) + F.line(286, 90, 286, 128, { stroke: '#2b8a3e', width: 2.5 }) + groundSym(286, 128);
            s += F.text(280, 126, 'ground wire', { anchor: 'end', size: 10, fill: '#2b8a3e' });
        } else s += F.text(205, 124, 'no ground wire: the case is at 120 V', { size: 10, fill: ACCENT });
        return F.svg(310, 156, s, { label: grounded ? 'grounded appliance fault' : 'ungrounded appliance fault' });
    }
    /** The grid: power station → step-up → lines → step-down → pole transformer → home (two rows). */
    function gridFig() {
        const box = (x, y, w, t1, t2) => F.rect(x, y, w, 40, { fill: FILL, stroke: INK, width: 1.2 }) + F.text(x + w / 2, y + 17, t1, { size: 10, bold: true }) + F.text(x + w / 2, y + 31, t2, { size: 10 });
        const arr = (x1, y1, x2, y2) => F.line(x1, y1, x2, y2, { stroke: ACCENT, width: 2 }) + F.poly(x2 > x1 ? [[x2, y2], [x2 - 7, y2 - 4], [x2 - 7, y2 + 4]] : x2 < x1 ? [[x2, y2], [x2 + 7, y2 - 4], [x2 + 7, y2 + 4]] : [[x2, y2], [x2 - 4, y2 - 7], [x2 + 4, y2 - 7]], { fill: ACCENT, stroke: 'none' });
        let s = box(4, 10, 92, 'power station', 'about 25 kV') + arr(96, 30, 116, 30) + box(116, 10, 92, 'step-up', 'transformer') + arr(208, 30, 228, 30) + box(228, 10, 96, 'transmission', 'lines 115–765 kV');
        s += arr(276, 50, 276, 76) + box(228, 76, 96, 'substation', 'step-down') + arr(228, 96, 208, 96) + box(116, 76, 92, 'local lines', 'about 7–13 kV') + arr(116, 96, 96, 96) + box(4, 76, 92, 'pole transformer', '→ home 120/240 V');
        return F.svg(330, 124, s, { label: 'the power grid' });
    }
    const dblInsul = () => F.svg(60, 60, F.rect(8, 8, 44, 44, { width: 2 }) + F.rect(20, 20, 20, 20, { width: 2 }), { label: 'double insulation symbol' });

    // Shock effects (approximate, for 60 Hz AC through the body).
    const EFFECT = I => (I < 1 ? 'probably not felt at all' : I < 10 ? 'a tingle or a painful shock, but you can let go' : I < 100 ? 'muscles clamp so you may not be able to let go; breathing becomes hard' : 'the heart can go into fibrillation — often fatal');
    const EFFECTS = ['probably not felt at all', 'a tingle or a painful shock, but you can let go', 'muscles clamp so you may not be able to let go; breathing becomes hard', 'the heart can go into fibrillation — often fatal'];

    const SAFETY = [
        ['A hair dryer falls into a full bathroom sink while plugged in. What should you do?', 'Unplug it or switch off its breaker before touching the water', ['Reach in quickly and grab it before it shorts out', 'Grab it by the cord to pull it out of the water', 'Wait for it to dry, then switch it off']],
        ['Why must outlets in bathrooms, kitchens and outdoors be GFCI outlets?', 'Water lowers body resistance; a GFCI cuts the power in a fraction of a second if current leaks to ground', ['GFCIs give a higher voltage for powerful appliances', 'GFCIs stop lightning from entering the house', 'They save electricity by switching off unused appliances']],
        ['A metal toaster has a three-prong plug. What is the third (round) prong for?', 'It connects the metal case to ground, so a fault trips the breaker instead of shocking you', ['It carries extra current so the toaster heats faster', 'It is a spare in case the hot prong breaks', 'It makes the plug fit only one way so it looks neat']],
        ['Someone cuts off the round ground pin so a three-prong plug fits an old two-slot outlet. Why is this dangerous?', 'If the hot wire touches the metal case, the case stays at 120 V and you become the path to ground', ['The appliance will get twice the voltage', 'The appliance will not switch on at all', 'It is not dangerous: the ground pin carries no current normally, so it is never needed']],
        ['Why is the fuse or breaker always placed in the hot wire, not the neutral?', 'When it opens, the appliance is cut off from the 120 V wire, so nothing inside stays live', ['The neutral wire carries no current', 'Fuses only work at 120 V', 'It does not matter which wire it is in']],
        ['A breaker keeps tripping whenever the microwave and kettle run together. What is the safest fix?', 'Plug one of them into an outlet on a different circuit', ['Replace the 20 A breaker with a 30 A breaker', 'Tape the breaker switch in the ON position', 'Use a thinner extension cord']],
        ['Why is replacing a 15 A breaker with a 30 A breaker on the same wiring dangerous?', 'The thin wires could carry too much current and overheat, starting a fire, before the breaker trips', ['Appliances would get 30 A forced into them', 'The voltage would double', 'It is not dangerous — a bigger breaker is always safer']],
        ['An electric drill has a two-prong plug and this symbol (a square inside a square). What does the symbol mean?', 'Double insulated: no metal you can touch is connected to the wiring, so no ground wire is needed', ['The drill must be used only outdoors', 'The drill runs on 240 V', 'The drill has two fuses inside']],
        ['A power line has fallen across a car with people inside. What should they do?', 'Stay inside, not touch metal parts, and wait for the power company — unless there is a fire', ['Get out and walk away as fast as possible', 'Push the line off with a wooden stick from inside', 'Hold the door handle so they are grounded']],
        ['Why can birds sit on a high-voltage power line without being hurt?', 'Both feet are on the same wire, so there is almost no voltage difference across the bird', ['Birds have infinite resistance', 'The current in power lines is too small to hurt anything', 'Power lines carry DC, which is harmless']],
        ['A phone charger cord is frayed and the copper shows. What should you do?', 'Stop using it and replace it', ['Wrap it in paper and keep using it', 'Use it only when your hands are wet so it conducts better', 'It is fine because phone chargers are low voltage everywhere in the cord']],
        ['Why should you never fly a kite near overhead power lines?', 'A kite string, especially a damp one, can conduct current from the line through you to the ground', ['The kite could block the electricity', 'Power lines attract kites with magnetism', 'There is no danger as long as you wear sneakers']],
        ['A circuit breaker has tripped. Before switching it back on, you should…', 'unplug or switch off what overloaded the circuit, or find the fault', ['switch it on and off quickly several times', 'replace it with a higher-rated breaker', 'pour water on it to cool it down']],
        ['Which is the safest way to unplug an appliance?', 'Pull on the plug itself with dry hands', ['Pull on the cord', 'Pull on the plug with wet hands', 'Use a metal knife to pry the plug out']],
        ['Several space heaters are plugged into one power strip. Why is this a fire risk?', 'Their currents add up and can overheat the strip and the wall wiring', ['Heaters make the voltage of the strip rise', 'Heaters only work alone', 'Power strips change AC into DC']],
    ];
    const WIRES = [
        ['In US home wiring, which wire is normally at 120 V compared with the ground?', 'the hot (live) wire', ['the neutral wire', 'the ground wire', 'all three wires']],
        ['Which wire completes the circuit and carries the current back from the appliance in normal use?', 'the neutral wire', ['the ground wire', 'the hot wire', 'no wire — the current is used up']],
        ['Which wire carries current only when something goes wrong (a fault)?', 'the ground wire', ['the hot wire', 'the neutral wire', 'none of them ever carries current']],
        ['In US wiring, what color is the insulation of the hot wire usually?', 'black (or red)', ['white', 'green', 'yellow']],
        ['In US wiring, what color is the neutral wire?', 'white', ['black', 'green', 'red']],
        ['In US wiring, the ground wire is…', 'green or bare copper', ['white', 'black', 'red']],
        ['On a US outlet (ground hole at the bottom), which slot is the hot one?', 'the shorter, narrower slot', ['the taller, wider slot', 'the round hole', 'both slots are hot']],
        ['A light switch should be connected in…', 'the hot wire', ['the neutral wire', 'the ground wire', 'any wire — it makes no difference to safety']],
        ['Why do many plugs have one prong wider than the other (a polarized plug)?', 'So the hot and neutral always go into the right slots and the switch cuts off the hot side', ['To make the plug stronger', 'So the plug carries more current', 'To stop the plug fitting 240 V outlets']],
        ['Which wire is connected to the metal case of an appliance?', 'the ground wire', ['the hot wire', 'the neutral wire', 'the fuse']],
        ['What is the voltage between the hot and neutral wires of a normal US outlet?', '120 V (RMS)', ['240 V', '12 V', '0 V']],
        ['Large US appliances such as clothes dryers and ovens use…', '240 V, from two hot wires', ['120 V only', '12 V, for safety', 'DC from the grid']],
    ];
    const ACDC = [
        ['A wall outlet in a US home supplies…', 'alternating current (AC) at 60 Hz', ['direct current (DC) at 120 V', 'alternating current (AC) at 50 Hz', 'direct current (DC) at 60 Hz']],
        ['Which of these gives direct current (DC)?', 'a AA battery', ['a wall outlet', 'the output of a power station generator', 'a power line']],
        ['In alternating current, the electrons…', 'move back and forth, changing direction many times a second', ['all flow one way from the power station to your home', 'stand completely still', 'flow one way during the day and the other way at night']],
        ['The main reason mains electricity is AC rather than DC is that…', 'AC voltage is easy to step up and down with transformers', ['AC is safer to touch', 'batteries cannot make DC', 'AC never loses energy in wires']],
        ['A phone charger plugs into the wall and charges the phone battery. The charger changes…', '120 V AC into about 5 V DC', ['5 V DC into 120 V AC', '120 V DC into 5 V AC', 'nothing — it only passes the current through']],
        ['A frequency of 60 Hz means that…', 'the current completes 60 full back-and-forth cycles every second', ['the voltage is 60 V', 'the current changes direction once every 60 seconds', 'the current flows at 60 meters per second']],
        ['A solar panel produces…', 'direct current (DC)', ['alternating current (AC) at 60 Hz', 'alternating current (AC) at 50 Hz', 'no current, only heat']],
        ['In most of Europe, Asia and Africa the mains supply is…', '230 V at 50 Hz', ['120 V at 60 Hz', '230 V DC', '12 V at 50 Hz']],
    ];

    CA.register({
        id: 9,

        tutorial: [
            {
                h: 'DC and AC',
                html: R`
                <p>A battery pushes charge <strong>one way</strong> around a circuit, always from + to − (conventional current). This is
                   <strong>direct current (DC)</strong>. Phones, flashlights, cars and solar panels all use DC.</p>
                <p>The outlets in your home are different. Their voltage swings back and forth: first one wire is positive, then the
                   other, many times a second. The current keeps reversing direction. This is <strong>alternating current (AC)</strong>.</p>
                ${F.row(F.cap(scope({ dc: 2, cols: 8, rows: 6, sq: 18 }), 'DC: steady, one direction'), F.cap(scope({ amp: 2.4, per: 4, cols: 8, rows: 6, sq: 18 }), 'AC: reverses again and again'))}
                <p>In AC the electrons don't travel from the power station to your house. They just jiggle back and forth a tiny distance
                   in the wires — but energy still flows to your appliances, like a saw cutting wood by moving back and forth.</p>
                <div class="ca-key"><strong>Why AC?</strong> AC voltages are easy to change with <strong>transformers</strong> (lesson 11). That lets
                   power companies send electricity at very high voltage over long distances (losing less energy) and then step it down
                   to a safe 120 V for your home.</div>
                <div class="ca-tip">Your phone charger, laptop brick and TV all contain circuits that turn 120 V AC into low-voltage DC,
                   which electronics need.</div>`,
            },
            {
                h: 'Frequency and period',
                html: R`
                <p>One complete back-and-forth swing is a <strong>cycle</strong>. The <strong>frequency</strong> \(f\) is the number of cycles per
                   second, measured in <strong>hertz (Hz)</strong>. The <strong>period</strong> \(T\) is the time for one cycle.</p>
                <div class="ca-formula">\[ T=\frac{1}{f} \qquad f=\frac{1}{T} \]</div>
                <ul>
                    <li>US and Canada: \(f=60\) Hz, so \(T=\frac{1}{60}\) s \(\approx0.0167\) s \(=16.7\) ms (milliseconds).</li>
                    <li>Europe, most of Asia and Africa: \(f=50\) Hz, so \(T=\frac{1}{50}=0.02\) s \(=20\) ms.</li>
                </ul>
                <p>The current changes direction <em>twice</em> each cycle, so 60 Hz means 120 reversals a second — too fast for your eyes to
                   see a bulb flicker.</p>
                <p><strong>Reading an oscilloscope.</strong> An oscilloscope draws voltage (up) against time (across) on a grid. Count the squares:</p>
                ${F.row(scope({ amp: 2, per: 4, caption: 'across: 5 ms per square · up: 50 V per square' }))}
                <p>One cycle covers 4 squares: \(T=4\times5=20\) ms, so \(f=\frac{1}{0.020}=50\) Hz. The peak is 2 squares above the middle:
                   \(2\times50=100\) V.</p>
                <div class="ca-warn"><strong>Milliseconds!</strong> Change ms to s before using \(f=1/T\): 20 ms = 0.020 s. A shortcut:
                   \(f\ (\text{Hz})=\frac{1000}{T\ (\text{ms})}\).</div>`,
            },
            {
                h: 'Peak voltage and RMS voltage',
                html: R`
                <p>If the voltage keeps changing, what does "120 V" mean? It is not the highest value. The mains voltage actually swings
                   between about +170 V and −170 V:</p>
                ${F.row(sineLabeled())}
                <p>The "120 V" is the <strong>RMS</strong> (root-mean-square) value: the steady DC voltage that would give the <em>same heating
                   effect</em> in a resistor. For a sine wave,</p>
                <div class="ca-formula">\[ V_{rms}=\frac{V_{peak}}{\sqrt2}\approx0.707\,V_{peak} \qquad V_{peak}=\sqrt2\,V_{rms}\approx1.414\,V_{rms} \]</div>
                <table>
                    <tr><th>Where</th><th>RMS</th><th>Peak</th><th>Frequency</th></tr>
                    <tr><td>US, Canada</td><td>120 V</td><td>\(120\sqrt2\approx170\) V</td><td>60 Hz</td></tr>
                    <tr><td>Europe, UK, India, Australia…</td><td>230 V</td><td>\(230\sqrt2\approx325\) V</td><td>50 Hz</td></tr>
                    <tr><td>Japan</td><td>100 V</td><td>\(\approx141\) V</td><td>50 or 60 Hz</td></tr>
                </table>
                <p>All the power formulas from lesson 7 work with RMS values: a 1200 W heater on 120 V RMS has \(I_{rms}=10\) A and
                   \(R=\frac{120^2}{1200}=12\ \Omega\). The <em>peak</em> current is \(10\sqrt2\approx14.1\) A.</p>
                <div class="ca-warn"><strong>Peak-to-peak</strong> is from the top to the bottom of the wave: \(2V_{peak}\approx340\) V for US mains. Don't
                   confuse it with the peak.</div>`,
            },
            {
                h: 'Hot, neutral and ground',
                html: R`
                <p>A standard US outlet has three openings, connected to three wires that run back to the breaker panel:</p>
                ${F.row(outletFig())}
                <table>
                    <tr><th>Wire</th><th>Color</th><th>Job</th></tr>
                    <tr><td><strong>Hot (live)</strong></td><td>black (or red)</td><td>carries the alternating 120 V; this is the dangerous one</td></tr>
                    <tr><td><strong>Neutral</strong></td><td>white</td><td>completes the circuit back to the panel; it stays close to 0 V</td></tr>
                    <tr><td><strong>Ground</strong></td><td>green or bare copper</td><td>a safety wire connected to the earth; it carries current <em>only during a fault</em></td></tr>
                </table>
                <p>In normal use, current flows in on the hot wire, through the appliance, and back on the neutral. Switches, fuses and
                   breakers are always put in the <strong>hot</strong> wire, so when they open, the appliance is disconnected from the 120 V.</p>
                <div class="ca-tip">A <strong>polarized</strong> plug has one wide prong so it fits only one way: the hot and neutral always go to the right places.
                   Big appliances (dryers, ovens, EV chargers) use <strong>240 V</strong>, from two hot wires that swing in opposite directions.</div>
                <div class="ca-warn">Outside North America the names and colors differ: the hot wire is called <em>live</em> (brown), neutral is blue,
                   and the ground is called <em>earth</em> (green and yellow).</div>`,
            },
            {
                h: 'How the ground wire protects you',
                html: R`
                <p>Suppose a loose wire inside a metal heater touches the case. The case is now connected to the hot wire.</p>
                ${F.row(F.cap(faultFig(false), 'without a ground wire'), F.cap(faultFig(true), 'with a ground wire'))}
                <ul>
                    <li><strong>Without a ground wire</strong> the case sits at 120 V, and nothing seems wrong — until you touch it. Then current flows
                        through <em>you</em> to the ground.</li>
                    <li><strong>With a ground wire</strong> the fault current has an easy path: the ground wire has a resistance of well under 1 Ω, so a
                        huge current flows, e.g. \(I=\frac{120\ \text{V}}{0.5\ \Omega}=240\) A. That instantly trips the breaker or blows the fuse,
                        cutting the power. The case never becomes dangerous.</li>
                </ul>
                <p><strong>Double insulation.</strong> Many tools and hair dryers have plastic cases and only two prongs. They are <em>double insulated</em>:
                   two separate layers of insulation keep every touchable part away from the wiring. Look for this symbol:</p>
                ${F.row(dblInsul())}
                <div class="ca-key"><strong>Key idea.</strong> The ground wire and the breaker work as a team: the ground wire turns a dangerous
                   fault into a big current, and the big current trips the breaker.</div>`,
            },
            {
                h: 'Fuses, circuit breakers and wire size',
                html: R`
                <p>Too much current heats wires (\(P=I^2R\)) and can start a fire inside a wall. A <strong>fuse</strong> is a thin wire that melts when the
                   current is too big. A <strong>circuit breaker</strong> is a switch that flips off automatically (it can be reset). Each has a
                   <strong>current rating</strong>.</p>
                <p><strong>Choosing a rating:</strong> find the normal current \(I=\frac{P}{V}\) and choose the <em>smallest</em> rating that is
                   <em>just above</em> it.</p>
                <ul>
                    <li>A 600 W blender on 120 V: \(I=5\) A. Fuses available: 3 A, 7 A, 10 A, 15 A. Choose <strong>7 A</strong>: 3 A would blow every time you used it;
                        15 A would let a dangerous fault current flow for too long.</li>
                </ul>
                <p><strong>Wire size.</strong> Thicker wire has less resistance, so it heats less for the same current. US wire is sized by gauge (AWG):
                   a <em>smaller</em> gauge number means a <em>thicker</em> wire.</p>
                <table>
                    <tr><th>Breaker</th><th>Minimum copper wire</th><th>Max power at 120 V</th><th>Typical use</th></tr>
                    <tr><td>15 A</td><td>14 AWG</td><td>1800 W</td><td>lights, bedroom outlets</td></tr>
                    <tr><td>20 A</td><td>12 AWG</td><td>2400 W</td><td>kitchen, bathroom outlets</td></tr>
                    <tr><td>30 A</td><td>10 AWG</td><td>(240 V) 7200 W</td><td>clothes dryer, water heater</td></tr>
                    <tr><td>40–50 A</td><td>8–6 AWG</td><td>(240 V) 9600–12,000 W</td><td>electric range, EV charger</td></tr>
                </table>
                <p><strong>Overloading.</strong> Everything plugged into one circuit or power strip is in <em>parallel</em>, so the currents add. A 1500 W heater (12.5 A)
                   plus a 1200 W microwave (10 A) on one 20 A circuit: 22.5 A — the breaker trips.</p>
                <div class="ca-warn">Never "fix" a tripping breaker by putting in a bigger one. The breaker protects the <em>wire</em>; a 30 A breaker on 14 AWG wire
                   lets the wire overheat.</div>`,
            },
            {
                h: 'Electric shock and GFCI outlets',
                html: R`
                <p>It is the <strong>current</strong> through your body that harms you, and Ohm's law decides how big it is: \(I=\frac{V}{R_{body}}\).</p>
                <table>
                    <tr><th>Current through the body (AC)</th><th>Typical effect</th></tr>
                    <tr><td>below 1 mA</td><td>probably not felt</td></tr>
                    <tr><td>1–10 mA</td><td>tingle to painful shock; you can still let go</td></tr>
                    <tr><td>10–100 mA</td><td>muscles clamp ("can't let go"), breathing becomes hard</td></tr>
                    <tr><td>over 100 mA</td><td>the heart can fibrillate — often fatal</td></tr>
                </table>
                <p>Your skin provides most of your resistance. Dry skin: about 100,000 Ω (100 kΩ). Wet skin: about 1000 Ω (1 kΩ) or less.</p>
                <ul>
                    <li>Dry hands on 120 V: \(I=\frac{120}{100{,}000}=0.0012\) A \(=1.2\) mA — a nasty tingle.</li>
                    <li>Wet hands on 120 V: \(I=\frac{120}{1000}=0.12\) A \(=120\) mA — potentially deadly.</li>
                </ul>
                <p>That is why water and electricity must never mix. A <strong>GFCI</strong> (ground-fault circuit interrupter) outlet — the kind with
                   TEST and RESET buttons — compares the current going out on the hot wire with the current coming back on the neutral. If they differ by
                   more than about <strong>5 mA</strong>, some current must be leaking through something else (maybe a person), and the GFCI cuts the power in
                   about \(\frac{1}{40}\) s. US code requires GFCIs in bathrooms, kitchens, garages, laundry rooms and outdoors.</p>
                <div class="ca-key"><strong>Key idea.</strong> A breaker protects the <em>wiring</em> (it trips at 15–20 A). A GFCI protects <em>people</em>
                   (it trips at about 0.005 A).</div>
                <div class="ca-tip"><strong>Stay safe:</strong> never touch switches with wet hands; pull plugs by the plug, not the cord; never poke anything into an outlet;
                   stay far from fallen power lines; and leave house wiring to licensed electricians.</div>`,
            },
            {
                h: 'From the power station to your outlet',
                html: R`
                <p>Electricity travels a long way to reach you. Here is the journey, called the <strong>power grid</strong>:</p>
                ${F.row(gridFig())}
                <ol>
                    <li>A <strong>power station</strong> (gas, coal, nuclear, hydro, wind, solar) generates AC at around 25 kV (25,000 V).</li>
                    <li>A <strong>step-up transformer</strong> raises the voltage to hundreds of kilovolts.</li>
                    <li><strong>Transmission lines</strong> on tall towers carry it across the country.</li>
                    <li><strong>Substations</strong> step the voltage down for local lines along the streets.</li>
                    <li>A <strong>transformer</strong> on a pole or a green box steps it down to 120/240 V for your home.</li>
                </ol>
                <p><strong>Why such high voltages?</strong> The power sent is \(P=IV\). For the same power, a higher voltage means a smaller current —
                   and the energy wasted heating the wires is \(I^2R\). Ten times the voltage means one tenth of the current and only
                   \(\frac{1}{100}\) of the heat loss!</p>
                <p><strong>Example.</strong> Sending 100 MW through lines with 5 Ω resistance: at 25 kV the current would be
                   \(\frac{100{,}000{,}000}{25{,}000}=4000\) A, wasting \(4000^2\times5=80\) MW — most of the power! At 400 kV, \(I=250\) A and the loss is
                   \(250^2\times5=312{,}500\) W \(\approx0.31\) MW.</p>
                <div class="ca-tip">How transformers actually change the voltage is the topic of lesson 11.</div>`,
            },
        ],

        summary: [
            { topic: 'AC and DC', points: [
                'DC flows one way (batteries, solar cells). AC reverses many times a second (outlets).',
                R`\(T=1/f\). US: 60 Hz, \(T\approx16.7\) ms. Elsewhere: 50 Hz, 20 ms.`,
            ] },
            { topic: 'Peak and RMS', points: [
                R`\(V_{rms}=V_{peak}/\sqrt2\). US: 120 V RMS ≈ 170 V peak. Elsewhere 230 V ≈ 325 V peak.`,
                'Power formulas use RMS values.',
            ] },
            { topic: 'Wires', points: [
                'Hot (black) 120 V; neutral (white) returns current; ground (green/bare) only in a fault.',
                'Switches, fuses and breakers go in the hot wire.',
            ] },
            { topic: 'Protection', points: [
                R`Fuse or breaker rating: just above \(I=P/V\). Currents on one circuit add up.`,
                'Ground wire + breaker: a fault becomes a big current that cuts the power.',
                'GFCI: trips at about 5 mA of leakage — protects people near water.',
            ] },
            { topic: 'Shock & grid', points: [
                R`\(I=V/R_{body}\): wet skin ≈ 1 kΩ, dry ≈ 100 kΩ. Over 10 mA: can't let go.`,
                R`High-voltage lines: smaller current, so much less \(I^2R\) loss.`,
            ] },
        ],

        examples: [
            {
                title: 'Period from frequency',
                q: R`What is the period of the 50 Hz mains supply used in Europe? Give your answer in milliseconds.`,
                steps: [R`\(T=\frac1f=\frac{1}{50}\) s \(=0.02\) s.`, R`In milliseconds: \(0.02\times1000=20\) ms.`],
                answer: '20 ms',
            },
            {
                title: 'Peak voltage',
                q: R`The mains in the UK is 230 V RMS. What is the peak voltage, to the nearest volt?`,
                steps: [R`\(V_{peak}=\sqrt2\,V_{rms}=1.414\times230\).`, R`\(V_{peak}\approx325.3\), so about 325 V.`],
                answer: '325 V',
            },
            {
                title: 'Choosing a fuse',
                q: R`A 900 W toaster is used on 120 V. Fuses of 3 A, 5 A, 10 A and 15 A are available. Which should be used?`,
                steps: [R`Normal current: \(I=\frac{P}{V}=\frac{900}{120}=7.5\) A.`, R`3 A and 5 A are below 7.5 A — they would blow during normal use.`, R`Choose the smallest rating above 7.5 A: <strong>10 A</strong>. (15 A would allow too big a fault current.)`],
                answer: '10 A',
            },
            {
                title: 'Will the breaker trip?',
                q: R`On one 15 A kitchen circuit (120 V), a 1080 W coffee maker and a 840 W toaster are switched on together. Does the breaker trip?`,
                steps: [R`Coffee maker: \(\frac{1080}{120}=9\) A. Toaster: \(\frac{840}{120}=7\) A.`, R`They are in parallel, so the currents add: \(9+7=16\) A.`, R`16 A is more than 15 A, so the breaker trips.`],
                answer: 'Yes — 16 A > 15 A',
            },
            {
                title: 'Wet hands',
                q: R`A person touches a 120 V wire. Find the current through their body if their resistance is (a) 100 kΩ (dry) and (b) 1.2 kΩ (wet).`,
                steps: [R`(a) \(I=\frac{120}{100{,}000}=0.0012\) A \(=1.2\) mA: a painful tingle.`, R`(b) \(I=\frac{120}{1200}=0.1\) A \(=100\) mA: enough to stop the heart.`, R`Water lowered the resistance about 80 times, so the current is about 80 times bigger.`],
                answer: '(a) 1.2 mA (b) 100 mA',
            },
            {
                title: 'Why transmit at high voltage?',
                q: R`A power station sends 50 MW through lines with a total resistance of 4 Ω. Find the power lost in the lines if it is sent at (a) 100 kV and (b) 500 kV.`,
                steps: [R`(a) \(I=\frac{P}{V}=\frac{50{,}000{,}000}{100{,}000}=500\) A. Loss \(=I^2R=500^2\times4=1{,}000{,}000\) W \(=1\) MW.`,
                    R`(b) \(I=\frac{50{,}000{,}000}{500{,}000}=100\) A. Loss \(=100^2\times4=40{,}000\) W \(=0.04\) MW.`,
                    R`5 times the voltage gives \(\frac15\) of the current and \(\frac{1}{25}\) of the loss.`],
                answer: '(a) 1 MW (b) 40 kW',
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'period-frequency', name: 'Frequency and period', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const f = rng.pick([50, 60, 25, 100, 200, 250, 400, 500, 1000, 40, 80, 125]), T = r6(1000 / f);
                        const ctx = f === 60 ? 'the US mains supply (60 Hz)' : f === 50 ? 'the European mains supply (50 Hz)' : f === 400 ? 'the 400 Hz power supply used on aircraft' : `an AC signal of ${f} Hz`;
                        return mk(R`What is the period of ${ctx}, in milliseconds?${isInt(T * 100) ? '' : ' Round to 1 decimal place.'}`,
                            isInt(T * 100) ? A(T, 'ms') : A3(T, 'ms'), R`\(T=\frac1f=\frac{1}{${f}}\) s \(=\frac{1000}{${f}}\) ms \(=${tx(CA.round(T, 2))}\) ms.`, { kind: 'T', f });
                    }
                    if (kind === 1) {
                        const T = rng.pick([1, 2, 2.5, 4, 5, 8, 10, 12.5, 20, 25, 40, 50]), f = r6(1000 / T);
                        return mk(R`An oscilloscope shows that one full cycle of an AC voltage takes ${nf(T)} ms. What is its frequency?`,
                            A(f, 'Hz'), R`\(T=${tx(T)}\) ms \(=${tx(r6(T / 1000))}\) s, so \(f=\frac{1}{T}=\frac{1000}{${tx(T)}}=${tx(f)}\) Hz.`, { kind: 'f', T });
                    }
                    const f = rng.pick([50, 60]), t = rng.pick([2, 5, 10, 30, 60, 0.5, 0.1]), what = rng.bool();
                    const n = r6(f * t * (what ? 1 : 2));
                    return mk(R`The mains supply has a frequency of ${f} Hz. In ${nf(t)} second${t === 1 ? '' : 's'}, how many ${what ? 'complete cycles does it make' : 'times does the current change direction'}?`,
                        A(n, ''), what ? R`\(${f}\) cycles each second \(\times${tx(t)}\) s \(=${tx(n)}\) cycles.` : R`The current reverses twice per cycle: \(2\times${f}\times${tx(t)}=${tx(n)}\).`, { kind: 'n', f, t, per: what ? 1 : 2 });
                },
            },
            {
                id: 'ac-dc', name: 'AC or DC?', level: 1,
                gen(rng) {
                    if (rng.bool(0.35)) {
                        const isAC = rng.bool(), opt = isAC ? { amp: rng.pick([1.5, 2, 2.5]), per: rng.pick([2.5, 4, 5]), phase: rng.pick([0, Math.PI]) } : { dc: rng.pick([-2, -1, 1, 1.5, 2, 2.5]) };
                        const right = isAC ? 'AC — the voltage keeps reversing' : 'DC — the voltage is steady and does not reverse';
                        return mk(R`An oscilloscope shows this trace. What kind of supply is it?`,
                            CA.mc(rng, right, [isAC ? 'DC — the voltage is steady and does not reverse' : 'AC — the voltage keeps reversing', isAC ? 'DC, because the trace starts at zero' : 'AC, because the line is not at zero', 'You cannot tell from an oscilloscope']),
                            isAC ? 'The trace goes above and below the middle line: the voltage reverses, so it is AC.' : 'A flat line means a steady voltage in one direction: DC.', { kind: 'scope', isAC }, scope(opt));
                    }
                    const [q, right, wrong] = rng.pick(ACDC);
                    return mk(q, CA.mc(rng, right, wrong), `The correct answer is: ${right}.`, { kind: 'mc', q });
                },
            },
            {
                id: 'wires', name: 'Hot, neutral and ground', level: 1,
                gen(rng) {
                    const [q, right, wrong] = rng.pick(WIRES);
                    return mk(q, CA.mc(rng, right, wrong), `The correct answer is: ${right}.`, { kind: 'mc', q }, rng.bool(0.3) && /slot|outlet/.test(q) ? outletFig() : undefined);
                },
            },
            {
                id: 'peak-rms', name: 'Peak and RMS voltage', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const [where, V] = rng.pick([['the US', 120], ['the UK', 230], ['Australia', 230], ['Japan', 100], ['India', 230], ['Brazil (some cities)', 127], ['a 240 V US dryer circuit', 240], ['a 24 V AC doorbell circuit', 24], ['a 12 V AC garden lighting circuit', 12]]);
                        const Vp = V * SQ2;
                        return mk(R`The RMS voltage in ${where} is ${V} V. What is the peak voltage? Give 3 significant figures.`,
                            A3(Vp, 'V'), R`\(V_{peak}=\sqrt2\times${V}\approx${tx(sig3(Vp))}\) V.`, { kind: 'peak', V });
                    }
                    if (kind === 1) {
                        const Vp = rng.pick([5, 8, 10, 12, 15, 20, 24, 30, 40, 50, 60, 100, 150, 170, 200, 250, 300, 325, 340, 400, 14.1, 28.3]), Vr = Vp / SQ2;
                        return mk(R`An AC supply has a peak voltage of ${nf(Vp)} V. What is its RMS voltage? Give 3 significant figures.`,
                            A3(Vr, 'V'), R`\(V_{rms}=\frac{${tx(Vp)}}{\sqrt2}\approx${tx(sig3(Vr))}\) V.`, { kind: 'rms', Vp });
                    }
                    const V = rng.pick([120, 230, 100, 24, 12, 240, 110, 127, 220, 6, 9, 16, 48]), pp = 2 * SQ2 * V;
                    return mk(R`A ${V} V RMS AC supply swings from its highest to its lowest value. What is its peak-to-peak voltage? Give 3 significant figures.`,
                        A3(pp, 'V'), R`\(V_{peak}=\sqrt2\times${V}\approx${tx(sig3(V * SQ2))}\) V; peak-to-peak \(=2V_{peak}\approx${tx(sig3(pp))}\) V.`, { kind: 'pp', V });
                },
            },
            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'waveform-read', name: 'Reading an oscilloscope', level: 2,
                gen(rng) {
                    for (;;) {
                        const amp = rng.pick([1, 1.5, 2, 2.5, 3]), per = rng.pick([2, 2.5, 4, 5]), ts = rng.pick([0.5, 1, 2, 2.5, 5, 10]), vs = rng.pick([1, 2, 5, 10, 20, 50, 100]);
                        const ask = rng.pick(['peak', 'T', 'f', 'rms', 'pp']), Vp = amp * vs, T = per * ts, f = r6(1000 / T);
                        if (ask === 'f' && !isInt(f * 100)) continue;
                        const val = { peak: Vp, T, f, rms: Vp / SQ2, pp: 2 * Vp }[ask];
                        const what = { peak: 'the peak voltage', T: 'the period, in ms', f: 'the frequency', rms: 'the RMS voltage (3 significant figures)', pp: 'the peak-to-peak voltage' }[ask];
                        const unit = { peak: 'V', T: 'ms', f: 'Hz', rms: 'V', pp: 'V' }[ask];
                        const solMap = {
                            peak: R`The peak is ${nf(amp)} squares above the middle: \(${tx(amp)}\times${vs}=${tx(Vp)}\) V.`,
                            T: R`One cycle spans ${nf(per)} squares: \(${tx(per)}\times${tx(ts)}=${tx(T)}\) ms.`,
                            f: R`One cycle spans ${nf(per)} squares, so \(T=${tx(T)}\) ms and \(f=\frac{1000}{${tx(T)}}=${tx(f)}\) Hz.`,
                            rms: R`Peak \(=${tx(amp)}\times${vs}=${tx(Vp)}\) V, so \(V_{rms}=\frac{${tx(Vp)}}{\sqrt2}\approx${tx(sig3(Vp / SQ2))}\) V.`,
                            pp: R`Top to bottom is \(2\times${tx(amp)}=${tx(2 * amp)}\) squares: \(${tx(2 * amp)}\times${vs}=${tx(2 * Vp)}\) V.`,
                        };
                        return mk(R`The oscilloscope is set to ${nf(ts)} ms per square across and ${vs} V per square up. Find ${what}.`,
                            ask === 'rms' ? A3(val, unit) : A(val, unit), solMap[ask], { kind: ask, amp, per, ts, vs }, scope({ amp, per, phase: rng.pick([0, 0, Math.PI]) }));
                    }
                },
            },
            {
                id: 'fuse-choose', name: 'Choosing a fuse', level: 2,
                gen(rng) {
                    const SETS = [[1, 3, 5, 10, 13], [2, 5, 10, 15, 20], [3, 7, 10, 15, 20], [1, 2, 5, 7, 10], [3, 5, 13, 15, 20]];
                    for (;;) {
                        const [n, ws] = rng.pick(APPL), P = rng.pick(ws), V = rng.bool(0.8) ? 120 : 230, I = P / V, set = rng.pick(SETS);
                        const above = set.filter(r => r > I * 1.04), below = set.filter(r => r < I * 0.96);
                        if (!above.length || !below.length || set.some(r => Math.abs(r - I) <= I * 0.04)) continue;
                        const right = `${above[0]} A`, wrong = [`${below[below.length - 1]} A`, `${set[set.length - 1]} A`, ...(above[1] ? [`${above[1]} A`] : []), ...(below.length > 1 ? [`${below[0]} A`] : [])];
                        if (new Set(wrong.filter(w => w !== right)).size < 2) continue;
                        return mk(R`A ${P} W ${n} runs on ${V} V. Its plug can take a fuse of ${list(set.map(r => `${r} A`))}. Which fuse should be fitted?`,
                            CA.mc(rng, right, wrong),
                            R`\(I=\frac{P}{V}=\frac{${P}}{${V}}=${tx(CA.round(I, 2))}\) A. Choose the smallest rating above this: ${right}. A smaller fuse would blow in normal use; a bigger one would not protect the cord.`,
                            { kind: 'fuse', P, V, set });
                    }
                },
            },
            {
                id: 'power-strip', name: 'Overloading a power strip', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const items = rng.sample(APPL, rng.int(2, 4)).map(([n, ws]) => ({ n, P: rng.pick(ws) })), I = r6(sum(items.map(x => x.P)) / 120);
                        const desc = list(items.map(x => `a ${x.P} W ${x.n}`));
                        if (!isInt(I * 100)) continue;
                        if (kind === 0) return mk(R`A 120 V power strip has ${desc} plugged in and all switched on. What total current flows through the strip's cord?`,
                            A(I, 'A'), R`Parallel currents add: \(I=\frac{${items.map(x => x.P).join('+')}}{120}=\frac{${sum(items.map(x => x.P))}}{120}=${tx(I)}\) A.`, { kind: 'I', items });
                        if (kind === 1) {
                            const rating = rng.pick([10, 12, 15]);
                            if (Math.abs(I - rating) < 0.3) continue;
                            const over = I > rating;
                            const right = over ? `Yes — the total current is ${nf(I)} A, more than ${rating} A` : `No — the total current is ${nf(I)} A, less than ${rating} A`;
                            return mk(R`A power strip is rated ${rating} A at 120 V. Plugged into it and running are ${desc}. Is the strip overloaded?`,
                                CA.mc(rng, right, [over ? `No — the total current is ${nf(I)} A, less than ${rating} A` : `Yes — the total current is ${nf(I)} A, more than ${rating} A`,
                                    over ? `No — each appliance on its own draws less than ${rating} A` : `Yes — any strip with more than one appliance is overloaded`, `No — power strips have no current limit`]),
                                R`Total current \(=\frac{${sum(items.map(x => x.P))}}{120}=${tx(I)}\) A, which is ${over ? 'more' : 'less'} than ${rating} A.`, { kind: 'over', items, rating });
                        }
                        const rating = rng.pick([15, 20]), spare = r6((rating - I) * 120);
                        if (spare <= 0 || items.length > 3) continue;
                        return mk(R`A ${rating} A, 120 V circuit already supplies ${desc}. What is the largest power, in watts, that one more appliance can use without exceeding ${rating} A?`,
                            A(spare, 'W'), R`Max power \(=${rating}\times120=${rating * 120}\) W. In use: \(${sum(items.map(x => x.P))}\) W. Spare: \(${rating * 120}-${sum(items.map(x => x.P))}=${tx(spare)}\) W.`, { kind: 'spare', items, rating });
                    }
                },
            },
            {
                id: 'breaker-max', name: 'What can a circuit handle?', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const [Ib, V] = rng.pick([[15, 120], [20, 120], [30, 240], [40, 240], [50, 240], [10, 120], [30, 120]]);
                        return mk(R`What is the maximum total power that can be used on a ${V} V circuit protected by a ${Ib} A breaker?`,
                            A(Ib * V, 'W'), R`\(P=IV=${Ib}\times${V}=${Ib * V}\) W.`, { kind: 'Pmax', Ib, V });
                    }
                    if (kind === 1) {
                        const Ib = rng.pick([15, 20]), [n, ws] = rng.pick(APPL), P = rng.pick(ws), k = Math.floor(Ib * 120 / P + 1e-9);
                        if (k < 1 || k > 40 || isInt(Ib * 120 / P)) return this.gen(rng);
                        return mk(R`How many ${P} W ${n}s can run at the same time on one 120 V, ${Ib} A circuit without tripping the breaker?`,
                            A(k, ''), R`Each draws \(\frac{${P}}{120}=${tx(r6(P / 120))}\) A. \(\frac{${Ib}}{${tx(r6(P / 120))}}\approx${tx(CA.round(Ib * 120 / P, 2))}\), so at most ${k} (round <em>down</em>).`, { kind: 'count', Ib, P });
                    }
                    const P = rng.pick([3600, 4800, 5400, 7200, 9600, 11520]), V = 240, I = P / V;
                    const right = [15, 20, 30, 40, 50, 60].find(r => r > I);
                    if (!right || right - I < 1) return this.gen(rng);
                    const n = rng.pick(['electric clothes dryer', 'electric water heater', 'electric range', 'EV charger', 'hot tub heater']);
                    return mk(R`A ${P} W ${n} runs on 240 V. What current does it draw?`,
                        A(I, 'A'), R`\(I=\frac{P}{V}=\frac{${P}}{240}=${tx(I)}\) A — that is why such appliances get their own ${right} A circuit.`, { kind: 'I', P, V });
                },
            },
            {
                id: 'body-current', name: 'Current through the body', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 1);
                    for (;;) {
                        const [cond, Rb] = rng.pick([['very dry skin', 200000], ['dry skin', 100000], ['dry skin', 50000], ['slightly damp skin', 20000], ['damp skin', 10000], ['wet skin', 2000], ['wet skin', 1500], ['wet skin', 1000], ['skin soaked with salty sweat', 600], ['wet skin standing in water', 500]]);
                        const [src, V] = rng.pick([['a 120 V outlet', 120], ['a 240 V dryer circuit', 240], ['a 12 V car battery', 12], ['a 9 V battery', 9], ['a 230 V European outlet', 230], ['a 24 V AC thermostat wire', 24]]);
                        const mA = r6(V / Rb * 1000);
                        if (!isInt(mA * 100) || [1, 10, 100].some(t => Math.abs(mA - t) / t < 0.15)) continue;
                        if (kind === 0) return mk(R`A person with ${cond} (body resistance ${nf(Rb)} Ω) touches both terminals of ${src}. What current flows through their body, in milliamps?`,
                            A(mA, 'mA'), R`\(I=\frac{V}{R}=\frac{${V}}{${tx(Rb)}}=${tx(r6(V / Rb))}\) A \(=${tx(mA)}\) mA.`, { kind: 'mA', V, Rb });
                        const right = EFFECT(mA);
                        return mk(R`A person with ${cond} (resistance ${nf(Rb)} Ω) touches ${src} and becomes part of the circuit. Using the shock table, what is the most likely effect?`,
                            CA.mc(rng, right, EFFECTS, { keepOrder: true }), R`\(I=\frac{${V}}{${tx(Rb)}}=${tx(mA)}\) mA, so: ${right}.`, { kind: 'effect', V, Rb });
                    }
                },
            },
            {
                id: 'safety', name: 'Safety judgments', level: 2,
                gen(rng) {
                    const [q, right, wrong] = rng.pick(SAFETY);
                    return mk(q, CA.mc(rng, right, wrong), `The correct answer is: ${right}.`, { kind: 'mc', q }, /square inside a square/.test(q) ? dblInsul() : undefined);
                },
            },
            {
                id: 'rms-power', name: 'Power and current with AC', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const Rr = rng.pick([9.6, 12, 16, 19.2, 20, 24, 30, 40, 48, 60, 80, 96, 120, 240]), n = rng.pick(['heater', 'kettle element', 'toaster element', 'lamp', 'hot plate', 'heat gun']);
                    const P = r6(14400 / Rr), Irms = r6(120 / Rr), Ipk = 120 * SQ2 / Rr;
                    if (kind === 0) return mk(R`A ${n} with a resistance of ${nf(Rr)} Ω is plugged into a 120 V RMS outlet. What is its average power?`,
                        A(P, 'W'), R`Use RMS values: \(P=\frac{V_{rms}^2}{R}=\frac{14{,}400}{${tx(Rr)}}=${tx(P)}\) W.`, { kind: 'P', R: Rr });
                    if (kind === 1) return mk(R`A ${n} with a resistance of ${nf(Rr)} Ω is plugged into a 120 V RMS outlet. What is the RMS current?`,
                        A(Irms, 'A'), R`\(I_{rms}=\frac{V_{rms}}{R}=\frac{120}{${tx(Rr)}}=${tx(Irms)}\) A.`, { kind: 'Irms', R: Rr });
                    if (kind === 2) return mk(R`A ${n} with a resistance of ${nf(Rr)} Ω is plugged into a 120 V RMS outlet. What is the <em>peak</em> current? Give 3 significant figures.`,
                        A3(Ipk, 'A'), R`\(I_{rms}=\frac{120}{${tx(Rr)}}=${tx(Irms)}\) A, so \(I_{peak}=\sqrt2\times${tx(Irms)}\approx${tx(sig3(Ipk))}\) A.`, { kind: 'Ipk', R: Rr });
                    const Pw = rng.pick([600, 720, 900, 1000, 1200, 1500, 1800]), I = r6(Pw / 120), Ip = I * SQ2;
                    return mk(R`A ${Pw} W ${n} runs on 120 V RMS. What is the peak current through it? Give 3 significant figures.`,
                        A3(Ip, 'A'), R`\(I_{rms}=\frac{${Pw}}{120}=${tx(I)}\) A; \(I_{peak}=\sqrt2\times${tx(I)}\approx${tx(sig3(Ip))}\) A.`, { kind: 'IpkP', P: Pw });
                },
            },
            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'grid-loss', name: 'Why the grid uses high voltage', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    for (;;) {
                        const P = rng.pick([10, 20, 40, 50, 80, 100, 200]), V = rng.pick([20, 25, 50, 100, 200, 250, 400, 500]), Rl = rng.pick([1, 2, 4, 5, 8, 10]);
                        const I = r6(P * 1e6 / (V * 1e3)), loss = r6(I * I * Rl), lossKW = r6(loss / 1000);
                        if (!isInt(I) || loss >= P * 1e6 * 0.6) continue;
                        if (kind === 0) return mk(R`A power station sends ${P} MW of power along transmission lines at ${V} kV. What current flows in the lines?`,
                            A(I, 'A'), R`\(I=\frac{P}{V}=\frac{${tx(P * 1e6)}}{${tx(V * 1e3)}}=${tx(I)}\) A.`, { kind: 'I', P, V });
                        if (kind === 1) {
                            if (!isInt(lossKW * 100) || lossKW > 99999) continue;
                            return mk(R`${P} MW is sent at ${V} kV through lines with a total resistance of ${Rl} Ω. How much power is lost as heat in the lines, in kilowatts?`,
                                A(lossKW, 'kW'), R`\(I=\frac{${tx(P * 1e6)}}{${tx(V * 1e3)}}=${tx(I)}\) A. Loss \(=I^2R=${tx(I)}^2\times${Rl}=${tx(loss)}\) W \(=${tx(lossKW)}\) kW.`, { kind: 'loss', P, V, R: Rl });
                        }
                        if (kind === 2) {
                            const k = rng.pick([2, 4, 5, 10, 20]), V2 = V * k;
                            if (V2 > 800) continue;
                            return mk(R`The same power is sent through the same lines, first at ${V} kV and then at ${V2} kV. How many times smaller is the power lost in the lines at the higher voltage?`,
                                A(k * k, ''), R`\(I=P/V\), so the current is ${k} times smaller. Loss \(=I^2R\), so it is \(${k}^2=${k * k}\) times smaller.`, { kind: 'ratio', V, V2 });
                        }
                        const pct = r6(loss / (P * 1e6) * 100);
                        if (!isInt(pct * 100) || pct < 0.01) continue;
                        return mk(R`${P} MW is sent at ${V} kV through lines with a total resistance of ${Rl} Ω. What percentage of the power is lost as heat in the lines?`,
                            A(pct, '%'), R`\(I=${tx(I)}\) A, loss \(=${tx(I)}^2\times${Rl}=${tx(loss)}\) W. Percentage \(=\frac{${tx(loss)}}{${tx(P * 1e6)}}\times100\%=${tx(pct)}\%\).`, { kind: 'pct', P, V, R: Rl });
                    }
                },
            },
            {
                id: 'fault-current', name: 'Faults, grounding and GFCIs', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const r = rng.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.5, 2]), I = r6(120 / r), br = rng.pick([15, 20]);
                        return mk(R`A wire inside a heater comes loose and touches the grounded metal case. The fault path (hot wire, case and ground wire) has a total resistance of ${nf(r)} Ω. What current flows in the fault, on 120 V?`,
                            A(I, 'A'), R`\(I=\frac{120}{${tx(r)}}=${tx(I)}\) A — far more than the ${br} A breaker rating, so the breaker trips at once.`, { kind: 'fault', r }, faultFig(true));
                    }
                    if (kind === 1) {
                        const Rb = rng.pick([1000, 1500, 2000, 2400, 3000, 4000, 5000, 6000, 8000, 12000]), mA = r6(120 / Rb * 1000);
                        return mk(R`A heater has no ground wire, and a loose hot wire touches its metal case. A person touches the case while standing barefoot on a damp floor; the path through their body to ground has a resistance of ${nf(Rb)} Ω. What current flows through the person, in mA?`,
                            A(mA, 'mA'), R`The case is at 120 V: \(I=\frac{120}{${tx(Rb)}}=${tx(r6(120 / Rb))}\) A \(=${tx(mA)}\) mA. A 15 A breaker would never notice this — only a GFCI would.`, { kind: 'body', Rb }, faultFig(false));
                    }
                    if (kind === 2) {
                        for (;;) {
                            const hot = rng.pick([2, 4.5, 5, 8, 10, 12.5]), leak = rng.pick([1, 2, 3, 4, 6, 8, 10, 15, 20, 30, 50, 75]), neu = r6(hot - leak / 1000);
                            const trips = leak > 5, right = trips ? `It trips: ${leak} mA is leaking, more than about 5 mA` : `It stays on: only ${leak} mA is leaking, less than about 5 mA`;
                            return mk(R`A GFCI outlet measures ${nf(hot)} A going out on the hot wire and ${nf(neu)} A coming back on the neutral wire. What does the GFCI do?`,
                                CA.mc(rng, right, [trips ? `It stays on: only ${leak} mA is leaking, less than about 5 mA` : `It trips: ${leak} mA is leaking, more than about 5 mA`,
                                    `It stays on: ${nf(hot)} A is less than the 15 A breaker rating`, `It trips: any current over 1 A is dangerous`]),
                                R`Leak \(=${tx(hot)}-${tx(neu)}=${tx(r6(leak / 1000))}\) A \(=${leak}\) mA. A GFCI trips above about 5 mA.`, { kind: 'gfci', hot, neu });
                        }
                    }
                    const Rd = rng.pick([50000, 100000, 200000]), Rw = rng.pick([500, 800, 1000, 1200, 1500, 2000]), k = r6(Rd / Rw);
                    if (!isInt(k * 10)) return this.gen(rng);
                    return mk(R`A person's hand-to-foot resistance is ${nf(Rd)} Ω when dry and ${nf(Rw)} Ω when wet. On a 120 V supply, how many times bigger is the shock current when wet?`,
                        A(k, ''), R`Dry: \(\frac{120}{${tx(Rd)}}=${tx(r6(120000 / Rd))}\) mA. Wet: \(\frac{120}{${tx(Rw)}}=${tx(r6(120000 / Rw))}\) mA. Ratio \(=\frac{${tx(Rd)}}{${tx(Rw)}}=${tx(k)}\).`, { kind: 'ratio', Rd, Rw });
                },
            },
            {
                id: 'circuit-plan', name: 'Planning household circuits', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const BRK = [[15, '14 AWG'], [20, '12 AWG'], [30, '10 AWG'], [40, '8 AWG'], [50, '6 AWG']];
                    for (;;) {
                        if (kind === 0) {
                            const items = rng.sample(APPL.filter(x => x[1][0] >= 600), rng.int(2, 3)).map(([n, ws]) => ({ n, P: rng.pick(ws) })), I = r6(sum(items.map(x => x.P)) / 120), br = rng.pick([15, 20]);
                            if (!isInt(I * 100) || Math.abs(I - br) < 0.5) continue;
                            const trips = I > br;
                            const right = trips ? `Yes — together they draw ${nf(I)} A` : `No — together they draw only ${nf(I)} A`;
                            const maxOne = Math.max(...items.map(x => x.P / 120));
                            return mk(R`On a 120 V kitchen circuit with a ${br} A breaker, ${list(items.map(x => `a ${x.P} W ${x.n}`))} are switched on at the same time. Does the breaker trip?`,
                                CA.mc(rng, right, [trips ? `No — together they draw only ${nf(I)} A` : `Yes — together they draw ${nf(I)} A`,
                                    trips ? `No — each appliance draws at most ${nf(CA.round(maxOne, 2))} A, below ${br} A` : `Yes — any two heating appliances trip a breaker`,
                                    `It depends on how long the wires are`]),
                                R`Currents add: \(\frac{${items.map(x => x.P).join('+')}}{120}=${tx(I)}\) A, which is ${trips ? 'more' : 'less'} than ${br} A.`, { kind: 'trip', items, br });
                        }
                        if (kind === 1) {
                            const V = rng.pick([120, 240]), P = V === 120 ? rng.pick([1200, 1320, 1440, 1560, 1680, 1920, 2040, 2160, 2280]) : rng.pick([3000, 4200, 4800, 5400, 6000, 6600, 7680, 8400, 9000, 10800]);
                            const I = P / V, idx = BRK.findIndex(([b]) => b > I * 1.0001);
                            if (idx < 0 || BRK[idx][0] - I < 0.5) continue;
                            const [b, w] = BRK[idx];
                            const right = `a ${b} A breaker with ${w} wire`;
                            const thinner = idx > 0 ? BRK[idx - 1][1] : '16 AWG';
                            const wrong = [idx > 0 ? `a ${BRK[idx - 1][0]} A breaker with ${BRK[idx - 1][1]} wire` : 'a 10 A breaker with 16 AWG wire',
                                `a ${b} A breaker with ${thinner} wire`,
                                `a ${BRK[idx + 1] ? BRK[idx + 1][0] : 60} A breaker with ${w} wire`];
                            const n = V === 120 ? rng.pick(['table saw and dust collector in a workshop', 'bathroom heater and fan', 'set of kitchen counter outlets', 'freezer and power tools in a garage']) : rng.pick(['clothes dryer', 'water heater', 'electric range', 'EV charger', 'hot tub heater']);
                            return mk(R`A new ${V} V circuit will supply a ${n} using ${P} W in total. Using the table in the lesson (15 A → 14 AWG, 20 A → 12 AWG, 30 A → 10 AWG, 40 A → 8 AWG, 50 A → 6 AWG), what should be installed?`,
                                CA.mc(rng, right, wrong),
                                R`\(I=\frac{${P}}{${V}}=${tx(r6(I))}\) A. The smallest breaker above that is ${b} A, and it needs at least ${w} wire (a thinner wire would overheat before a ${b} A breaker trips).`, { kind: 'plan', P, V });
                        }
                        const br = rng.pick([15, 20]), items = rng.sample(APPL, rng.int(1, 3)).map(([n, ws]) => ({ n, P: rng.pick(ws) })), used = sum(items.map(x => x.P));
                        const [n, ws] = rng.pick(APPL.filter(x => x[1][0] >= 600)), P = rng.pick(ws);
                        const spareA = r6(br - used / 120), k = Math.floor((spareA * 120) / P + 1e-9);
                        if (spareA <= 0 || !isInt(spareA * 100) || k < 1 || k > 3 || isInt((spareA * 120) / P)) continue;
                        return mk(R`A 120 V, ${br} A circuit already powers ${list(items.map(x => `a ${x.P} W ${x.n}`))}. How many ${P} W ${n}s could you add to the same circuit (all running) before the breaker trips?`,
                            A(k, ''), R`In use: \(\frac{${used}}{120}=${tx(r6(used / 120))}\) A, leaving \(${br}-${tx(r6(used / 120))}=${tx(spareA)}\) A. Each ${n} draws \(\frac{${P}}{120}=${tx(r6(P / 120))}\) A, so ${k} fit${k === 1 ? 's' : ''} (${k + 1} would trip it).`, { kind: 'add', br, used, P });
                    }
                },
            },
        ],

        assignment: [
            ['period-frequency', 4], ['ac-dc', 4], ['wires', 4], ['peak-rms', 3],
            ['waveform-read', 4], ['fuse-choose', 4], ['power-strip', 3], ['breaker-max', 3], ['body-current', 3], ['safety', 3], ['rms-power', 3],
            ['grid-loss', 4], ['fault-current', 4], ['circuit-plan', 4],
        ],
    });
})();
