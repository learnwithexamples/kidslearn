/* Electricity · Lesson 7: Electrical Power, Energy & Cost */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, EL = CA.el;
    const { INK, ACCENT, FILL, SHADE } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const nf = x => EL.fmt(x);                                 // plain-text number: 12,000 / 0.25
    const tx = x => EL.fmt(x).replace(/,/g, '{,}');            // number inside TeX
    const r6 = x => CA.round(x, 6);
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    const cents = c => `$${(Math.round(c) / 100).toFixed(2)}`;  // 1234 → "$12.34"
    const money = c => CA.num(Math.round(c) / 100, '$');        // answer from a whole number of cents
    /** Answer: integers and tidy decimals exactly; values below 1 with a relative tolerance. */
    const A = (v, unit) => (isInt(v) ? CA.num(Math.round(v), unit) : Math.abs(v) < 1 ? EL.ans(r6(v), unit, 0.01) : CA.num(r6(v), unit));
    const cap = s => s[0].toUpperCase() + s.slice(1);
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    const fixA = t => t.replace(/(?<![\d)] ?)\b([Aa]) (?=(?:[aei]|o(?!ne)|8|1[18](?![\d,])|1[18]\.\d|LED\b))/g, '$1n ');
    function mk(q, ans, sol, chk, fig) {
        q = fixA(q); sol = fixA(sol);
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];

    // Household appliances (US, 120 V) with realistic power ratings in watts.
    const APPL = [
        { n: 'electric kettle', w: [1200, 1440, 1500, 1800] },
        { n: 'hair dryer', w: [1200, 1500, 1800] },
        { n: 'toaster', w: [840, 900, 960, 1080] },
        { n: 'microwave oven', w: [960, 1080, 1200, 1320] },
        { n: 'space heater', w: [1200, 1440, 1500] },
        { n: 'coffee maker', w: [720, 900, 960, 1080] },
        { n: 'vacuum cleaner', w: [840, 960, 1200] },
        { n: 'clothes iron', w: [1080, 1200, 1320] },
        { n: 'blender', w: [360, 480, 600, 720] },
        { n: 'TV', w: [60, 90, 120, 180] },
        { n: 'desktop computer', w: [180, 240, 300, 360] },
        { n: 'refrigerator', w: [120, 150, 180, 240] },
        { n: 'slow cooker', w: [180, 240, 300] },
        { n: 'rice cooker', w: [480, 600, 720] },
        { n: 'window air conditioner', w: [600, 720, 960, 1200] },
        { n: 'electric griddle', w: [1200, 1320, 1440] },
    ];
    // Low-voltage devices for P = IV.
    const DEVICES = [
        { n: 'flashlight bulb', V: [3, 4.5, 6], I: [0.2, 0.3, 0.4, 0.5] },
        { n: 'phone charger output', V: [5, 9], I: [1, 1.5, 2, 3] },
        { n: 'car headlight', V: [12], I: [4, 4.5, 5, 6] },
        { n: 'laptop charger output', V: [19, 20], I: [2, 3, 3.25, 4.5] },
        { n: 'toy car motor', V: [3, 4.5, 6], I: [0.5, 0.8, 1.2, 1.5] },
        { n: 'electric bike motor', V: [24, 36, 48], I: [5, 8, 10, 12] },
        { n: 'aquarium pump', V: [12, 24], I: [0.5, 0.75, 1.5] },
        { n: 'electric toothbrush motor', V: [2.4, 3.6], I: [0.5, 1, 1.5] },
        { n: 'LED strip', V: [5, 12, 24], I: [0.6, 1.2, 2, 2.5] },
        { n: 'golf cart motor', V: [36, 48], I: [20, 25, 40] },
    ];

    // ── Figures ──────────────────────────────────────────────────────────
    /** A rating plate like the sticker on the bottom of an appliance. */
    function plate(name, lines) {
        const w = 210, h = 50 + 18 * lines.length;
        let b = F.rect(6, 6, w - 12, h - 12, { fill: '#f7f7f2', stroke: INK, width: 1.5 });
        b += F.text(w / 2, 26, name.toUpperCase(), { size: 12, bold: true });
        b += F.line(14, 34, w - 14, 34, { stroke: INK, width: 1 });
        lines.forEach((s, i) => { b += F.text(w / 2, 52 + 18 * i, s, { size: 13 }); });
        return F.svg(w, h, b, { label: 'rating plate' });
    }
    /** A battery pack with its label. */
    function batteryFig(lines, title = 'Li-ion battery') {
        const w = 230, h = 92;
        let b = F.rect(10, 12, 196, 70, { fill: '#eef3ff', stroke: INK, width: 1.8 }) + F.rect(206, 34, 10, 26, { fill: INK, stroke: INK });
        b += F.text(108, 32, title, { size: 12, bold: true });
        lines.forEach((s, i) => { b += F.text(108, 52 + 17 * i, s, { size: 13 }); });
        return F.svg(w, h, b, { label: 'battery label' });
    }
    /** An energy-flow (Sankey) diagram: input splits into useful and wasted. */
    function sankey(inp, useful, unit, usefulName = 'useful', wastedName = 'wasted (heat)', hideWaste = false) {
        const wasted = hideWaste ? '?' : `${nf(r6(inp - useful))} ${unit}`;
        inp = r6(inp); const inTxt = `${nf(inp)} ${unit}`, useTxt = `${nf(useful)} ${unit}`;
        const H = 56, x0 = 12, xs = 96, y0 = 30;
        const hu = Math.max(5, H * useful / inp), hw = Math.max(5, H - hu);
        let b = F.rect(x0, y0, xs - x0, H, { fill: SHADE, stroke: 'none' });
        b += F.poly([[xs, y0], [236, y0], [236, y0 - 6], [256, y0 + hu / 2], [236, y0 + hu + 6], [236, y0 + hu], [xs, y0 + hu]], { fill: FILL, stroke: INK, width: 1 });
        const yb = y0 + H + 40;
        b += F.poly([[xs, y0 + hu], [xs + hw, y0 + hu], [xs + hw, yb], [xs + hw + 6, yb], [xs + hw / 2, yb + 16], [xs - 6, yb], [xs, yb]], { fill: '#f6d2c0', stroke: INK, width: 1 });
        b += F.poly([[x0, y0], [xs, y0], [xs, y0 + hu], [xs, y0 + H], [x0, y0 + H]], { open: true, stroke: INK, width: 1 }) + F.line(x0, y0, x0, y0 + H, { stroke: INK, width: 1 });
        b += F.text(x0, y0 - 8, `input: ${inTxt}`, { anchor: 'start', size: 12, bold: true });
        b += F.text(250, y0 - 12, `${usefulName}: ${useTxt}`, { anchor: 'end', size: 12 });
        b += F.text(xs + hw + 14, yb + 2, `${wastedName}: ${wasted}`, { anchor: 'start', size: 12 });
        return F.svg(270, yb + 22, b, { label: 'energy flow diagram' });
    }
    /** Electricity-meter readings at the start and end of a billing period. */
    function meters(start, end) {
        const one = (x, title, val) => {
            let s = F.rect(x, 14, 120, 54, { fill: '#f4f4f4', stroke: INK, width: 1.5 }) + F.text(x + 60, 30, title, { size: 11 });
            s += F.rect(x + 12, 36, 96, 24, { fill: '#1f2933', stroke: INK, width: 1 });
            s += `<text x="${x + 60}" y="54" text-anchor="middle" font-family="Courier New, monospace" font-size="17" font-weight="bold" fill="#a6f4c5" stroke="none">${String(val).padStart(5, '0')}</text>`;
            return s;
        };
        return F.svg(270, 80, one(8, 'start of month (kWh)', start) + one(142, 'end of month (kWh)', end), { label: 'meter readings' });
    }
    /** Watts vs time bar picture for the tutorial: energy = area. */
    function areaFig() {
        let b = F.line(40, 120, 270, 120, { stroke: INK }) + F.line(40, 120, 40, 14, { stroke: INK });
        b += F.rect(40, 50, 180, 70, { fill: FILL, stroke: INK, width: 1.2 });
        b += F.text(130, 90, 'energy = P × t', { size: 13, bold: true });
        b += F.text(30, 54, '2 kW', { anchor: 'end', size: 11 }) + F.text(220, 136, '3 h', { size: 11 }) + F.text(155, 152, 'time', { size: 11 });
        b += F.text(46, 22, 'power', { anchor: 'start', size: 11 });
        b += F.text(130, 40, '2 kW × 3 h = 6 kWh', { size: 12, fill: ACCENT });
        return F.svg(290, 160, b, { label: 'energy as area under a power-time graph' });
    }

    // Two bulbs: series loop or parallel ladder, labels like "6 Ω".
    const seriesBulbs = (V, a, b) => EL.loop({ top: [{ t: 'bulb', label: `A: ${a} Ω` }, { t: 'bulb', label: `B: ${b} Ω` }], bottom: [{ t: 'battery', label: `${V} V` }] });
    const parallelBulbs = (V, a, b) => EL.ladder({ source: [{ t: 'battery', label: `${V} V` }], branches: [[{ t: 'bulb', label: `A: ${a} Ω` }], [{ t: 'bulb', label: `B: ${b} Ω` }]] });

    CA.register({
        id: 7,

        tutorial: [
            {
                h: 'What is power?',
                html: R`
                <p>Two friends carry identical boxes up the same flight of stairs. One walks, the other runs. Both do the same
                   <em>work</em> — they lift the same weight the same height — so both transfer the same <strong>energy</strong>.
                   But the runner does it <em>faster</em>. Physicists say the runner has more <strong>power</strong>.</p>
                <div class="ca-formula">\[ \text{power} = \frac{\text{energy transferred}}{\text{time taken}} \qquad P = \frac{E}{t} \]</div>
                <p>Energy is measured in <strong>joules (J)</strong> and time in <strong>seconds (s)</strong>, so power is measured in
                   joules per second, called <strong>watts (W)</strong> after James Watt, the steam-engine engineer.
                   <strong>1 W = 1 J/s.</strong> Big powers use <strong>kilowatts</strong>: 1 kW = 1000 W.</p>
                <p>In a circuit, the battery or the outlet gives energy to the moving charges, and the appliances take that
                   energy out and turn it into light, heat, motion or sound. The power of an appliance tells you <em>how many
                   joules it transfers every second</em>.</p>
                <table>
                    <tr><th>Appliance</th><th>Typical power</th><th>Energy each second</th></tr>
                    <tr><td>LED bulb</td><td>9 W</td><td>9 J</td></tr>
                    <tr><td>Laptop</td><td>60 W</td><td>60 J</td></tr>
                    <tr><td>TV</td><td>120 W</td><td>120 J</td></tr>
                    <tr><td>Microwave oven</td><td>1200 W = 1.2 kW</td><td>1200 J</td></tr>
                    <tr><td>Electric kettle / hair dryer</td><td>1500 W = 1.5 kW</td><td>1500 J</td></tr>
                    <tr><td>Electric car charger</td><td>7200 W = 7.2 kW</td><td>7200 J</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> Power is a <em>rate</em>: energy <em>per second</em>. A 1500 W kettle
                   does not "contain" 1500 W; it transfers 1500 joules every second it is switched on.</div>`,
            },
            {
                h: 'P = IV: power from current and voltage',
                html: R`
                <p>You already know two facts about circuits:</p>
                <ul>
                    <li><strong>Voltage</strong> is energy per charge: 1 V means each coulomb carries 1 joule (lesson 3).</li>
                    <li><strong>Current</strong> is charge per second: 1 A means 1 coulomb passes each second (lesson 2).</li>
                </ul>
                <p>Multiply them: \(\frac{\text{joules}}{\text{coulomb}}\times\frac{\text{coulombs}}{\text{second}}=\frac{\text{joules}}{\text{second}}\).
                   That is power!</p>
                <div class="ca-formula">\[ P = I\,V \qquad \text{watts} = \text{amps}\times\text{volts} \]</div>
                <p>Think of a water wheel: the <em>voltage</em> is how far each bucket of water falls, the <em>current</em> is how many
                   buckets fall per second. More buckets, or a bigger drop, means more power to the wheel.</p>
                ${F.row(plate('Hair dryer', ['120 V ~ 60 Hz', '1500 W']))}
                <p><strong>Appliance ratings.</strong> Every appliance has a sticker like this. In the US the outlet voltage is
                   120 V, so the current the hair dryer draws is</p>
                <div class="ca-formula">\[ I=\frac{P}{V}=\frac{1500\ \text{W}}{120\ \text{V}}=12.5\ \text{A}. \]</div>
                <p>The same formula rearranges three ways: \(P=IV\), \(I=\frac{P}{V}\), \(V=\frac{P}{I}\).</p>
                <div class="ca-warn"><strong>Kilowatts!</strong> Change kW to W before using \(I=P/V\): a 1.8 kW heater on 120 V draws
                   \(1800\div120=15\) A, not \(1.8\div120\).</div>
                <div class="ca-tip"><strong>Safety.</strong> High-power heating appliances (kettles, heaters, hair dryers) draw the
                   biggest currents in a home — 10 to 15 A each. That is why plugging two of them into one power strip can
                   overload the wiring. Lesson 9 shows how fuses and breakers protect you.</div>`,
            },
            {
                h: 'Two more power formulas: P = I²R and P = V²/R',
                html: R`
                <p>Combine \(P=IV\) with Ohm's law \(V=IR\) (lesson 4) and you get two more versions:</p>
                <ul>
                    <li>Replace \(V\) by \(IR\): \(P = I\times IR = I^2R\).</li>
                    <li>Replace \(I\) by \(\frac{V}{R}\): \(P = \frac{V}{R}\times V = \frac{V^2}{R}\).</li>
                </ul>
                <div class="ca-formula">\[ P = IV \qquad P = I^2R \qquad P=\frac{V^2}{R} \]</div>
                <p>All three give the same answer for the same resistor. Choose the one that uses the two things you know:</p>
                <table>
                    <tr><th>You know</th><th>Use</th><th>Example</th></tr>
                    <tr><td>\(I\) and \(V\)</td><td>\(P=IV\)</td><td>2 A at 6 V: \(P=12\) W</td></tr>
                    <tr><td>\(I\) and \(R\)</td><td>\(P=I^2R\)</td><td>3 A through 4 Ω: \(P=9\times4=36\) W</td></tr>
                    <tr><td>\(V\) and \(R\)</td><td>\(P=\frac{V^2}{R}\)</td><td>12 V across 8 Ω: \(P=\frac{144}{8}=18\) W</td></tr>
                </table>
                <div class="ca-warn"><strong>Square first.</strong> \(I^2R\) with \(I=3\) A and \(R=4\) Ω is \(9\times4=36\) W, not
                   \(3\times4=12\) or \((3\times4)^2=144\).</div>
                <p><strong>Squares change everything.</strong> For a fixed resistor, doubling the current makes the power
                   \(2^2=4\) times bigger; tripling the voltage makes it \(3^2=9\) times bigger; halving the voltage leaves
                   only \(\frac14\) of the power. So a 1500 W heater made for 120 V gives only about 375 W on 60 V.</p>
                <p><strong>Why wires get hot.</strong> \(P=I^2R\) is the <em>heating effect</em> of a current. Even a wire with a
                   small resistance gets hot if the current is large, because the current is squared. This is what makes
                   toasters and kettles work — and what makes an overloaded extension cord dangerous.</p>
                <div class="ca-key"><strong>Key idea.</strong> On the same supply voltage, a <em>lower</em> resistance means a
                   <em>higher</em> power (\(P=V^2/R\)). A 1500 W heater has a resistance of only \(\frac{120^2}{1500}=9.6\) Ω; a
                   60 W bulb has \(\frac{120^2}{60}=240\) Ω.</div>`,
            },
            {
                h: 'Energy: E = Pt',
                html: R`
                <p>If power is energy per second, then energy is power <em>times</em> time:</p>
                <div class="ca-formula">\[ E = P\,t \qquad \text{joules} = \text{watts}\times\text{seconds} \]</div>
                <p>A 1200 W microwave running for 3 minutes: change the time to seconds first, \(3\times60=180\) s, then
                   \(E=1200\times180=216{,}000\) J, which is 216 kJ (kilojoules).</p>
                <ul>
                    <li>1 kJ = 1000 J; 1 MJ (megajoule) = 1,000,000 J.</li>
                    <li>1 minute = 60 s; 1 hour = 3600 s.</li>
                </ul>
                <p>You can also combine with the other formulas: \(E = IVt\). A phone charger giving 5 V and 2 A for one hour
                   transfers \(5\times2\times3600=36{,}000\) J.</p>
                <div class="ca-warn"><strong>Seconds, not minutes.</strong> With watts, time must be in seconds to get joules.
                   \(100\ \text{W}\times5\ \text{min}\) is \(100\times300=30{,}000\) J, not 500 J.</div>
                <div class="ca-tip">Rearranged: \(t=\frac{E}{P}\) and \(P=\frac{E}{t}\). A 50 W lamp uses 9000 J in
                   \(9000\div50=180\) s = 3 min.</div>`,
            },
            {
                h: 'The kilowatt-hour and your electricity bill',
                html: R`
                <p>Joules are tiny for household use: a kettle uses hundreds of thousands of them for one cup of tea. So the
                   power company measures energy in <strong>kilowatt-hours (kWh)</strong>:</p>
                <div class="ca-formula">\[ E\ (\text{kWh}) = P\ (\text{kW}) \times t\ (\text{h}) \]</div>
                <p>One kilowatt-hour is the energy a 1 kW appliance uses in 1 hour. Since \(1000\ \text{W}\times3600\ \text{s}=3{,}600{,}000\) J,</p>
                <div class="ca-formula">\[ 1\ \text{kWh} = 3.6\ \text{MJ} = 3{,}600{,}000\ \text{J}. \]</div>
                ${F.row(areaFig())}
                <p>On a graph of power against time, the energy is the <em>area</em> under the graph: 2 kW for 3 h is a rectangle of
                   area 6 kWh.</p>
                <p><strong>Paying for it.</strong> The electricity meter on your house counts kWh. In the US a kWh costs about
                   10 to 30 cents (about 17 ¢ on average). The bill is</p>
                <div class="ca-formula">\[ \text{cost} = \text{energy (kWh)} \times \text{price per kWh} \]</div>
                <p><strong>Example.</strong> A 1500 W space heater runs 6 hours a day for 30 days at 15 ¢ per kWh.
                   Energy: \(1.5\ \text{kW}\times6\ \text{h}\times30=270\) kWh. Cost: \(270\times15=4050\) ¢ = $40.50.</p>
                <div class="ca-warn"><strong>Three classic slips:</strong> forgetting to change W to kW (divide by 1000);
                   using minutes instead of hours (30 min = 0.5 h); and mixing cents and dollars (4050 ¢ = $40.50).</div>
                <div class="ca-tip"><strong>Reading the meter.</strong> The meter shows a running total, like a car's odometer.
                   Energy used this month = end reading − start reading.</div>`,
            },
            {
                h: 'Efficiency and saving energy',
                html: R`
                <p>Energy is never destroyed, but not all of it ends up where you want it. A light bulb is meant to make light;
                   the heat it gives off is <em>wasted</em> energy. The <strong>efficiency</strong> says what fraction is useful:</p>
                <div class="ca-formula">\[ \text{efficiency} = \frac{\text{useful energy out}}{\text{total energy in}}\times100\% \]</div>
                <p>You can use powers instead of energies (useful power out ÷ total power in): both give the same percentage.</p>
                ${F.row(sankey(60, 3, 'J', 'light'), sankey(10, 4, 'J', 'light'))}
                <p>An old <strong>incandescent</strong> bulb makes light by heating a thin wire white-hot: of every 60 J it takes in, only
                   about 3 J become light — an efficiency of \(\frac{3}{60}\times100\%=5\%\). An <strong>LED</strong> gives the same
                   brightness from only about 9–10 W, with around 40% efficiency.</p>
                <table>
                    <tr><th>Same brightness</th><th>Incandescent</th><th>LED</th></tr>
                    <tr><td>dim</td><td>40 W</td><td>6 W</td></tr>
                    <tr><td>normal</td><td>60 W</td><td>9 W</td></tr>
                    <tr><td>bright</td><td>100 W</td><td>14 W</td></tr>
                </table>
                <p><strong>Savings.</strong> Swap one 60 W bulb for a 9 W LED used 5 h a day for a year:
                   \((60-9)\ \text{W}=0.051\) kW saved, \(0.051\times5\times365\approx93\) kWh, which at 16 ¢/kWh is about $14.89
                   a year — for one bulb!</p>
                <div class="ca-key"><strong>Key idea.</strong> Useful + wasted = total (energy is conserved). Efficiency can never be
                   more than 100%. Wasted energy usually ends up as heat in the surroundings.</div>
                <div class="ca-tip">A heater is the exception that proves the rule: its job <em>is</em> to make heat, so nearly
                   100% of its electrical energy is useful. Efficiency depends on what you call "useful".</div>`,
            },
            {
                h: 'How much energy is in a battery?',
                html: R`
                <p>A battery label usually shows its <strong>voltage</strong> and its <strong>capacity</strong> in
                   milliamp-hours (mAh). Capacity is <em>charge</em>: 4000 mAh means the battery could give 4000 mA = 4 A for one
                   hour (or 1 A for 4 hours) before it is flat.</p>
                ${F.row(batteryFig(['3.85 V   4000 mAh', '15.4 Wh']))}
                <p>Energy = charge × voltage, so</p>
                <div class="ca-formula">\[ \text{energy (Wh)} = \frac{\text{capacity (mAh)}\times\text{voltage (V)}}{1000} \]</div>
                <p>For the phone battery: \(\frac{4000\times3.85}{1000}=15.4\) Wh (watt-hours). That is \(15.4\times3600\approx55{,}000\) J.</p>
                <ul>
                    <li><strong>How long will it last?</strong> \(t=\frac{E}{P}\): at an average of 2 W, \(15.4\div2=7.7\) hours.</li>
                    <li><strong>Power banks</strong> are rated in mAh at 3.7 V: a 10,000 mAh bank stores \(10{,}000\times3.7\div1000=37\) Wh.</li>
                    <li>Airlines let you carry batteries up to <strong>100 Wh</strong> in your cabin bag without special permission — that is why
                        laptop batteries are rated in Wh.</li>
                </ul>
                <div class="ca-warn"><strong>mAh is not energy.</strong> A 3000 mAh battery at 12 V stores far more energy than a 3000 mAh
                   battery at 3.7 V. You must multiply by the voltage.</div>`,
            },
            {
                h: 'Which bulb is brighter? Series vs parallel',
                html: R`
                <p>A bulb's brightness depends on its <strong>power</strong> — how many joules per second it turns into light and heat.
                   Two bulbs with resistances 4 Ω (A) and 12 Ω (B):</p>
                ${F.row(F.cap(seriesBulbs(16, 4, 12), 'series'), F.cap(parallelBulbs(12, 4, 12), 'parallel'))}
                <p><strong>In series</strong> (16 V) the current is the same in both: \(I=\frac{16}{4+12}=1\) A. Use \(P=I^2R\):
                   \(P_A=1^2\times4=4\) W, \(P_B=1^2\times12=12\) W. <strong>The bigger resistance is brighter.</strong></p>
                <p><strong>In parallel</strong> (12 V) the voltage is the same on both. Use \(P=V^2/R\):
                   \(P_A=\frac{144}{4}=36\) W, \(P_B=\frac{144}{12}=12\) W. <strong>The smaller resistance is brighter.</strong></p>
                <div class="ca-key"><strong>Key idea.</strong> Pick the formula with the quantity that is <em>shared</em>:
                   same current (series) → \(P=I^2R\); same voltage (parallel) → \(P=V^2/R\).</div>
                <p><strong>The 60 W vs 100 W surprise.</strong> Both bulbs are rated for 120 V. The 60 W bulb has the larger resistance
                   (\(\frac{120^2}{60}=240\) Ω vs \(\frac{120^2}{100}=144\) Ω). Plugged in normally (parallel), the 100 W bulb is brighter.
                   But connect them <em>in series</em> across 120 V and the <strong>60 W bulb glows brighter</strong>, because in series the
                   bigger resistance takes the bigger share of the power.</p>
                <div class="ca-warn">"The 100 W bulb is always brighter" is only true when each bulb gets its full rated voltage.
                   The rating describes normal use, not every circuit.</div>`,
            },
        ],

        summary: [
            { topic: 'Power', points: [
                R`Power = energy per second: \(P=E/t\); 1 W = 1 J/s, 1 kW = 1000 W.`,
                R`\(P=IV=I^2R=V^2/R\): choose by what you know.`,
                R`Appliance current: \(I=P/V\) (US outlets: 120 V).`,
            ] },
            { topic: 'Energy', points: [
                R`\(E=Pt\): joules = watts × seconds.`,
                R`\(\text{kWh}=\text{kW}\times\text{h}\); 1 kWh = 3.6 MJ.`,
                R`Battery: Wh = mAh × V ÷ 1000.`,
            ] },
            { topic: 'Cost', points: [
                R`Cost = kWh × price (US: about 10–30 ¢/kWh).`,
                'Meter: energy used = end reading − start reading.',
                'LEDs use about one-seventh of the power of incandescent bulbs.',
            ] },
            { topic: 'Efficiency & brightness', points: [
                R`Efficiency = useful ÷ total × 100%; never above 100%.`,
                R`Series: bigger \(R\) is brighter (\(I^2R\)). Parallel: smaller \(R\) is brighter (\(V^2/R\)).`,
            ] },
            { topic: 'Traps', points: [
                'Change W to kW, minutes to hours (or seconds), cents to dollars.',
                'Square the current or voltage in I²R and V²/R.',
            ] },
        ],

        examples: [
            {
                title: 'Current drawn by an appliance',
                q: R`An electric kettle is labeled "120 V, 1800 W". What current does it draw when it is switched on?`,
                fig: plate('Electric kettle', ['120 V ~ 60 Hz', '1800 W']),
                steps: [
                    R`We know \(P\) and \(V\), and want \(I\): rearrange \(P=IV\) to \(I=\frac{P}{V}\).`,
                    R`\(I=\frac{1800\ \text{W}}{120\ \text{V}}=15\ \text{A}\).`,
                    R`That is a big current — a whole 15 A household circuit for one kettle.`,
                ],
                answer: '15 A',
            },
            {
                title: 'Heater resistance, then power at a new current',
                q: R`A heating element gives 1500 W on 120 V. (a) What is its resistance? (b) What power does it give when a current of 5 A flows through it (same resistance)?`,
                steps: [
                    R`(a) We know \(P\) and \(V\): \(P=\frac{V^2}{R}\), so \(R=\frac{V^2}{P}=\frac{120^2}{1500}=\frac{14{,}400}{1500}=9.6\ \Omega\).`,
                    R`(b) We know \(I\) and \(R\): \(P=I^2R=5^2\times9.6=25\times9.6=240\ \text{W}\).`,
                    R`Check (b) another way: \(V=IR=48\) V, \(P=IV=5\times48=240\) W. ✓`,
                ],
                answer: R`(a) 9.6 Ω (b) 240 W`,
            },
            {
                title: 'Energy in joules',
                q: R`A 1200 W hair dryer is used for 4 minutes. How much energy does it transfer, in kilojoules?`,
                steps: [
                    R`Time in seconds: \(4\times60=240\) s.`,
                    R`\(E=Pt=1200\times240=288{,}000\) J.`,
                    R`In kilojoules: \(288{,}000\div1000=288\) kJ.`,
                ],
                answer: '288 kJ',
            },
            {
                title: 'A monthly bill',
                q: R`A 600 W window air conditioner runs 8 hours a day for 30 days. Electricity costs 15 ¢ per kWh. How much does it cost to run for the month?`,
                steps: [
                    R`Power in kW: \(600\div1000=0.6\) kW.`,
                    R`Energy: \(0.6\ \text{kW}\times8\ \text{h}\times30=144\) kWh.`,
                    R`Cost: \(144\times15=2160\) ¢ \(=\$21.60\).`,
                ],
                answer: '$21.60',
            },
            {
                title: 'LED vs incandescent',
                q: R`A family replaces 8 incandescent bulbs of 60 W with 9 W LED bulbs. The bulbs are on 5 hours a day. At 20 ¢ per kWh, how much money do they save in 30 days?`,
                steps: [
                    R`Power saved per bulb: \(60-9=51\) W; for 8 bulbs: \(8\times51=408\) W \(=0.408\) kW.`,
                    R`Energy saved: \(0.408\times5\times30=61.2\) kWh.`,
                    R`Money saved: \(61.2\times20=1224\) ¢ \(=\$12.24\).`,
                ],
                answer: '$12.24',
            },
            {
                title: 'Which bulb is brighter?',
                q: R`Bulbs A (4 Ω) and B (12 Ω) are connected in series to a 16 V battery. Find the power of each bulb and say which is brighter.`,
                fig: seriesBulbs(16, 4, 12),
                steps: [
                    R`Series: total resistance \(4+12=16\ \Omega\), so \(I=\frac{16}{16}=1\) A through both.`,
                    R`Same current, so use \(P=I^2R\): \(P_A=1^2\times4=4\) W and \(P_B=1^2\times12=12\) W.`,
                    R`B has the larger power, so B is brighter. (Check: total \(16\) W \(=IV=1\times16\). ✓)`,
                ],
                answer: R`\(P_A=4\) W, \(P_B=12\) W; B is brighter`,
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'power-iv', name: 'P = IV', level: 1,
                gen(rng) {
                    const d = rng.pick(DEVICES), V = rng.pick(d.V), I = rng.pick(d.I), P = r6(V * I);
                    const kind = rng.int(0, 2);
                    if (kind === 0) return mk(R`A ${d.n} works at ${nf(V)} V and draws a current of ${nf(I)} A. What is its power?`,
                        A(P, 'W'), R`\(P=IV=${tx(I)}\times${tx(V)}=${tx(P)}\) W.`, { kind: 'P', V, I });
                    if (kind === 1) return mk(R`A ${d.n} is rated ${nf(P)} W and works at ${nf(V)} V. What current does it draw?`,
                        A(I, 'A'), R`\(I=\frac{P}{V}=\frac{${tx(P)}}{${tx(V)}}=${tx(I)}\) A.`, { kind: 'I', V, P });
                    return mk(R`A ${d.n} uses ${nf(P)} W of power when a current of ${nf(I)} A flows through it. What voltage does it work at?`,
                        A(V, 'V'), R`\(V=\frac{P}{I}=\frac{${tx(P)}}{${tx(I)}}=${tx(V)}\) V.`, { kind: 'V', P, I });
                },
            },
            {
                id: 'energy-joules', name: 'Energy in joules: E = Pt', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const things = [['LED bulb', [6, 9, 12]], ['laptop', [45, 60, 90]], ['TV', [80, 100, 120, 150]], ['desk fan', [40, 50, 60]],
                        ['hair dryer', [1200, 1500, 1800]], ['microwave oven', [800, 1000, 1200]], ['toaster', [800, 900, 1000]], ['electric heater', [1000, 1500, 2000]],
                        ['phone charger', [5, 10, 18, 20]], ['games console', [100, 150, 200]], ['blender', [400, 500, 600]]];
                    const [n, ws] = rng.pick(things), P = rng.pick(ws);
                    if (kind === 0) {
                        const useMin = rng.bool(0.65), t = useMin ? rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]) : rng.pick([10, 20, 30, 45, 60, 90, 120]);
                        const s = useMin ? t * 60 : t, E = P * s, big = E >= 100000;
                        const ans = big ? A(E / 1000, 'kJ') : A(E, 'J');
                        return mk(R`A ${P} W ${n} is switched on for ${t} ${useMin ? 'minutes' : 'seconds'}. How much energy does it transfer${big ? ', in kilojoules (kJ)' : ', in joules'}?`,
                            ans, R`${useMin ? R`\(t=${t}\times60=${s}\) s. ` : ''}\(E=Pt=${P}\times${s}=${tx(E)}\) J${big ? R` \(=${tx(E / 1000)}\) kJ` : ''}.`, { kind: 'E', P, s, unit: big ? 'kJ' : 'J' });
                    }
                    if (kind === 1) {
                        const s = rng.pick([20, 30, 40, 50, 60, 90, 120, 150, 180, 240, 300]), E = P * s;
                        return mk(R`A ${n} with a power of ${P} W transfers ${nf(E)} J of energy. For how many seconds was it on?`,
                            A(s, 's'), R`\(t=\frac{E}{P}=\frac{${tx(E)}}{${P}}=${s}\) s.`, { kind: 't', P, E });
                    }
                    const s = rng.pick([10, 20, 25, 40, 50, 60, 100, 120]), E = P * s;
                    return mk(R`A ${n} transfers ${nf(E)} J of energy in ${s} seconds. What is its power?`,
                        A(P, 'W'), R`\(P=\frac{E}{t}=\frac{${tx(E)}}{${s}}=${P}\) W.`, { kind: 'P', E, s });
                },
            },
            {
                id: 'kwh-basic', name: 'Energy in kilowatt-hours', level: 1,
                gen(rng) {
                    const a = rng.pick(APPL), P = rng.pick(a.w), kind = rng.int(0, 3);
                    if (kind === 0) {
                        const h = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12]), E = r6(P / 1000 * h);
                        if (E < 0.1) return this.gen(rng);
                        return mk(R`A ${P} W ${a.n} runs for ${nf(h)} hours. How many kilowatt-hours of energy does it use?`,
                            A(E, 'kWh'), R`\(P=${P}\div1000=${tx(P / 1000)}\) kW, so \(E=${tx(P / 1000)}\times${tx(h)}=${tx(E)}\) kWh.`, { kind: 'kWh', P, h });
                    }
                    if (kind === 1) {
                        const min = rng.pick([15, 20, 30, 45, 90]), h = min / 60, E = r6(P / 1000 * h);
                        if (E < 0.1 || !isInt(E * 1000)) return this.gen(rng);
                        return mk(R`A ${P} W ${a.n} is used for ${min} minutes. How many kWh does it use?`,
                            A(E, 'kWh'), R`\(${min}\) min \(=${tx(r6(h))}\) h, so \(E=${tx(P / 1000)}\ \text{kW}\times${tx(r6(h))}\ \text{h}=${tx(E)}\) kWh.`, { kind: 'kWh', P, h });
                    }
                    if (kind === 2) {
                        const Ps = rng.pick([100, 125, 200, 250, 400, 500, 1000, 1250, 2000]), h = r6(1000 / Ps);
                        return mk(R`For how many hours must a ${Ps} W appliance run to use exactly 1 kWh of energy?`,
                            A(h, 'h'), R`\(${Ps}\) W \(=${tx(Ps / 1000)}\) kW; \(t=\frac{1\ \text{kWh}}{${tx(Ps / 1000)}\ \text{kW}}=${tx(h)}\) h.`, { kind: 'h1', P: Ps });
                    }
                    const h = rng.pick([2, 3, 4, 5, 6, 8, 10]), E = r6(P / 1000 * h);
                    return mk(R`A ${a.n} uses ${nf(E)} kWh of energy in ${h} hours. What is its power, in watts?`,
                        A(P, 'W'), R`\(P=\frac{E}{t}=\frac{${tx(E)}\ \text{kWh}}{${h}\ \text{h}}=${tx(P / 1000)}\) kW \(=${P}\) W.`, { kind: 'P', E, h });
                },
            },
            {
                id: 'power-concept', name: 'Power and energy ideas', level: 1,
                gen(rng) {
                    const ITEMS = [
                        ['Which unit is used to measure power?', 'the watt (W)', ['the joule (J)', 'the volt (V)', 'the kilowatt-hour (kWh)']],
                        ['A kilowatt-hour (kWh) is a unit of…', 'energy', ['power', 'current', 'voltage']],
                        ['A power of 1 watt means…', '1 joule of energy is transferred every second', ['1 coulomb of charge passes every second', '1 joule of energy is carried by each coulomb', '1 volt pushes 1 amp']],
                        ['Kettle A boils a cup of water in 2 minutes; kettle B boils the same cup in 3 minutes. Which kettle has the greater power?', 'kettle A', ['kettle B', 'They have the same power, because they give the water the same energy', 'You cannot tell without knowing the voltage']],
                        ['When you pay your electricity bill, what are you mainly paying for?', 'the energy you used, in kWh', ['the power ratings of your appliances, in W', 'the current that flowed, in A', 'the voltage of the outlets, in V']],
                        ['A 100 W lamp and a 1500 W kettle are each switched on for 1 hour. Which transfers more energy?', 'the kettle', ['the lamp, because it is on longer per use', 'both the same, because the time is the same', 'neither — energy is only used when the current changes']],
                        ['If an appliance is left on for twice as long, the energy it uses…', 'doubles', ['stays the same', 'is four times as much', 'halves']],
                        ['Which of these is NOT a correct formula for electric power?', R`\(P=\frac{I}{V}\)`, [R`\(P=IV\)`, R`\(P=I^2R\)`, R`\(P=\frac{V^2}{R}\)`]],
                        ['Electric power is…', 'the rate at which energy is transferred', ['the amount of charge stored', 'the push that makes charges move', 'the opposition to current']],
                        ['How many watts are in 1 kilowatt?', '1000 W', ['100 W', '3600 W', '1,000,000 W']],
                        ['How many joules are in 1 kilowatt-hour?', '3,600,000 J', ['1000 J', '3600 J', '60,000 J']],
                        ['Where does most of the energy wasted by an old incandescent bulb go?', 'heat (thermal energy) in the surroundings', ['sound', 'back into the power station', 'it is destroyed']],
                        ['An appliance label says "120 V, 1500 W". The 1500 W tells you…', 'how fast it transfers energy when working normally', ['the total energy it can ever use', 'the current it draws', 'the voltage it needs']],
                        ['Which appliance is designed to turn almost all of its electrical energy into heat?', 'a toaster', ['an LED bulb', 'a desk fan', 'a phone']],
                        ['An LED bulb and an incandescent bulb give the same amount of light. Which uses less electrical power?', 'the LED bulb', ['the incandescent bulb', 'they use the same power, since the light is the same', 'it depends only on the voltage']],
                        ['A battery is labeled 4000 mAh. The mAh measures the battery\'s…', 'charge capacity', ['energy in joules', 'voltage', 'power']],
                    ];
                    const [q, right, wrong] = rng.pick(ITEMS);
                    return mk(q, CA.mc(rng, right, wrong), R`The correct answer is: ${right}.${right === 'kettle A' ? ' Same energy in less time means more power (P = E/t).' : ''}`, { kind: 'mc', q });
                },
            },
            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'appliance-current', name: 'Current drawn by appliances', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const a = rng.pick(APPL), P = rng.pick(a.w), I = r6(P / 120);
                        return mk(R`The rating plate of a ${a.n} is shown. What current does it draw when it is working normally?`,
                            A(I, 'A'), R`\(I=\frac{P}{V}=\frac{${P}}{120}=${tx(I)}\) A.`, { kind: 'I', P, V: 120 }, plate(a.n, ['120 V ~ 60 Hz', `${P} W`]));
                    }
                    if (kind === 1) {
                        const [a, b] = rng.sample(APPL.filter(x => x.w[0] >= 360), 2), Pa = rng.pick(a.w), Pb = rng.pick(b.w), I = r6((Pa + Pb) / 120);
                        return mk(R`A ${Pa} W ${a.n} and a ${Pb} W ${b.n} are plugged into the same 120 V kitchen circuit and used at the same time. What total current do they draw?`,
                            A(I, 'A'), R`\(I=\frac{${Pa}}{120}+\frac{${Pb}}{120}=\frac{${Pa + Pb}}{120}=${tx(I)}\) A. (Parallel currents add.)`, { kind: 'I', P: Pa + Pb, V: 120 });
                    }
                    if (kind === 2) {
                        const I = rng.pick([0.5, 1.5, 2.5, 4, 5, 7.5, 8, 9, 10, 11, 12.5, 15]), a = rng.pick(APPL), P = r6(I * 120);
                        return mk(R`A ${a.n} on a 120 V outlet draws a current of ${nf(I)} A. What is its power, in watts?`,
                            A(P, 'W'), R`\(P=IV=${tx(I)}\times120=${tx(P)}\) W.`, { kind: 'P', I, V: 120 });
                    }
                    const P = rng.pick([1150, 1380, 1610, 1840, 2070, 2300]), Ius = r6(P / 115), Ieu = r6(P / 230), askUS = rng.bool();
                    return mk(R`A ${P} W kettle made for Europe works on 230 V. A US model with the same power works on 115 V. How much current does the ${askUS ? 'US' : 'European'} kettle draw?`,
                        A(askUS ? Ius : Ieu, 'A'), R`\(I=\frac{P}{V}=\frac{${P}}{${askUS ? 115 : 230}}=${tx(askUS ? Ius : Ieu)}\) A. Half the voltage needs twice the current for the same power.`, { kind: 'I', P, V: askUS ? 115 : 230 });
                },
            },
            {
                id: 'power-i2r', name: 'P = I²R', level: 2,
                gen(rng) {
                    const ctx = rng.pick(['resistor', 'heating element', 'motor winding', 'length of wire', 'toaster element', 'bulb filament']);
                    const kind = rng.int(0, 2);
                    const I = rng.pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 6, 0.2, 0.4]), Rr = rng.pick([2, 4, 5, 6, 8, 10, 12, 15, 20, 25, 50, 100]);
                    const P = r6(I * I * Rr);
                    if (kind === 0) return mk(R`A current of ${nf(I)} A flows through a ${Rr} Ω ${ctx}. What power is turned into heat in it?`,
                        A(P, 'W'), R`\(P=I^2R=${tx(I)}^2\times${Rr}=${tx(r6(I * I))}\times${Rr}=${tx(P)}\) W.`, { kind: 'P', I, R: Rr });
                    if (kind === 1) return mk(R`A ${ctx} dissipates ${nf(P)} W when a current of ${nf(I)} A flows through it. What is its resistance?`,
                        A(Rr, 'Ω'), R`\(R=\frac{P}{I^2}=\frac{${tx(P)}}{${tx(r6(I * I))}}=${Rr}\ \Omega\).`, { kind: 'R', I, P });
                    return mk(R`A ${Rr} Ω ${ctx} dissipates ${nf(P)} W. What current flows through it?`,
                        A(I, 'A'), R`\(I^2=\frac{P}{R}=\frac{${tx(P)}}{${Rr}}=${tx(r6(I * I))}\), so \(I=\sqrt{${tx(r6(I * I))}}=${tx(I)}\) A.`, { kind: 'I', R: Rr, P });
                },
            },
            {
                id: 'power-v2r', name: 'P = V²/R', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const V = rng.pick([3, 6, 9, 12, 18, 24, 36, 120]), Rs = V === 120 ? [8, 9.6, 12, 16, 24, 48, 240] : [2, 3, 4, 6, 8, 9, 12, 18, 24, 36], Rr = rng.pick(Rs);
                        const P = r6(V * V / Rr);
                        if (!isInt(P * 100)) return this.gen(rng);
                        return mk(R`A ${nf(Rr)} Ω resistor is connected across a ${V} V supply. What power does it dissipate?`,
                            A(P, 'W'), R`\(P=\frac{V^2}{R}=\frac{${V}^2}{${tx(Rr)}}=\frac{${V * V}}{${tx(Rr)}}=${tx(P)}\) W.`, { kind: 'P', V, R: Rr });
                    }
                    if (kind === 1) {
                        const P = rng.pick([60, 75, 100, 150, 200, 300, 400, 500, 600, 720, 900, 1200, 1500, 1800]), V = 120, Rr = r6(V * V / P);
                        if (!isInt(Rr * 100)) return this.gen(rng);
                        const n = P <= 150 ? rng.pick(['lamp', 'soldering iron', 'electric blanket', 'heat lamp']) : rng.pick(['space heater', 'toaster', 'kettle element', 'hot plate', 'hair dryer']);
                        return mk(R`A ${n} is rated "120 V, ${P} W". What is its resistance when it is working normally?`,
                            A(Rr, 'Ω'), R`\(R=\frac{V^2}{P}=\frac{14{,}400}{${P}}=${tx(Rr)}\ \Omega\).`, { kind: 'R', V, P });
                    }
                    const V = rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 20, 24]), Rr = rng.pick([2, 4, 5, 8, 10, 16, 20]), P = r6(V * V / Rr);
                    return mk(R`What voltage must be put across a ${Rr} Ω resistor to make it dissipate ${nf(P)} W?`,
                        A(V, 'V'), R`\(V^2=PR=${tx(P)}\times${Rr}=${V * V}\), so \(V=\sqrt{${V * V}}=${V}\) V.`, { kind: 'V', R: Rr, P });
                },
            },
            {
                id: 'power-scaling', name: 'What happens to the power?', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const K = [[2, '2'], [3, '3'], [0.5, '½'], [4, '4'], [1.5, '1.5']];
                    if (kind === 0) {
                        const [k, kw] = rng.pick(K), P = rng.pick([4, 8, 10, 12, 20, 24, 36, 40, 60, 100]), P2 = r6(P * k * k);
                        if (!isInt(P2 * 100)) return this.gen(rng);
                        return mk(R`A resistor dissipates ${P} W. The current through it is changed to ${k === 0.5 ? 'half' : kw + ' times'} its old value (the resistance stays the same). What power does it dissipate now?`,
                            A(P2, 'W'), R`\(P=I^2R\): the power changes by \(${tx(k)}^2=${tx(r6(k * k))}\), so \(${P}\times${tx(r6(k * k))}=${tx(P2)}\) W.`, { kind: 'scale', P, k });
                    }
                    if (kind === 1) {
                        const [V1, V2] = rng.pick([[120, 60], [120, 240], [12, 6], [6, 12], [9, 3], [12, 24], [120, 30], [230, 115], [10, 15], [4, 6]]);
                        const P = rng.pick([40, 60, 100, 600, 1200, 1500, 2400, 8, 12, 36]), P2 = r6(P * (V2 / V1) ** 2);
                        if (!isInt(P2 * 100)) return this.gen(rng);
                        const n = rng.pick(['heater', 'lamp', 'toaster', 'resistor', 'hot plate']);
                        return mk(R`A ${n} is rated ${P} W at ${V1} V. Assuming its resistance does not change, what power does it give when connected to ${V2} V?`,
                            A(P2, 'W'), R`\(P=V^2/R\) with \(R\) fixed: the voltage changes by \(\frac{${V2}}{${V1}}\), so the power changes by \(\left(\frac{${V2}}{${V1}}\right)^2\): \(${P}\times${tx(r6((V2 / V1) ** 2))}=${tx(P2)}\) W.`, { kind: 'vscale', P, V1, V2 });
                    }
                    if (kind === 2) {
                        const [q, right, wrong] = rng.pick([
                            ['The voltage across a resistor is doubled. Its power is multiplied by…', '4', ['2', '½', '8']],
                            ['The current through a resistor is tripled. Its power is multiplied by…', '9', ['3', '6', '⅓']],
                            ['The voltage across a resistor is halved. Its power becomes…', '¼ of what it was', ['½ of what it was', '2 times as much', 'the same']],
                            ['Two heaters work on the same 120 V outlet. Heater X has twice the resistance of heater Y. Compared with Y, X gives…', 'half the power', ['twice the power', 'the same power', 'four times the power']],
                            ['A 60 W bulb and a 100 W bulb are both made for 120 V. Which has the larger resistance?', 'the 60 W bulb', ['the 100 W bulb', 'they have the same resistance', 'it depends on how long they are on']],
                            ['The same current flows through a 2 Ω and an 8 Ω resistor in series. How does the power in the 8 Ω resistor compare?', '4 times as much', ['¼ as much', 'the same', '16 times as much']],
                            ['A 3 Ω and a 6 Ω resistor are in parallel on a battery. How does the power in the 3 Ω resistor compare with the 6 Ω one?', 'twice as much', ['half as much', 'the same', 'four times as much']],
                            ['A wire\'s resistance stays the same but the current in it is doubled. The heat it produces each second…', 'is multiplied by 4', ['is multiplied by 2', 'stays the same', 'is halved']],
                        ]);
                        return mk(q, CA.mc(rng, right, wrong), R`Use the formula with the quantity that is fixed: \(P=I^2R\) or \(P=V^2/R\). Answer: ${right}.`, { kind: 'mc', q });
                    }
                    const R1 = rng.pick([2, 3, 4, 5, 6]), m = rng.pick([2, 3, 4, 5]), R2 = R1 * m, I = rng.pick([1, 2, 3, 0.5]);
                    const P1 = r6(I * I * R1);
                    return mk(R`Two resistors, ${R1} Ω and ${R2} Ω, are in series. The ${R1} Ω resistor dissipates ${nf(P1)} W. What power does the ${R2} Ω resistor dissipate?`,
                        A(r6(P1 * m), 'W'), R`Same current in series, so \(P\propto R\): \(${tx(P1)}\times\frac{${R2}}{${R1}}=${tx(r6(P1 * m))}\) W.`, { kind: 'series', R1, R2, P1 });
                },
            },
            {
                id: 'bill-cost', name: 'Electricity bills', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    for (;;) {
                        const p = rng.int(10, 30);
                        if (kind === 0) {
                            const a = rng.pick(APPL), P = rng.pick(a.w), h = rng.pick([1, 2, 3, 4, 5, 6, 8, 10]), E = r6(P / 1000 * h), c = E * p;
                            if (!isInt(c)) continue;
                            return mk(R`A ${P} W ${a.n} is used for ${h} hour${h > 1 ? 's' : ''}. Electricity costs ${p} ¢ per kWh. How much does this cost, in dollars?`,
                                money(c), R`\(E=${tx(P / 1000)}\ \text{kW}\times${h}\ \text{h}=${tx(E)}\) kWh; cost \(=${tx(E)}\times${p}=${tx(r6(c))}\) ¢ \(=\) ${cents(c)}.`, { kind: 'cost', P, h, p });
                        }
                        if (kind === 1) {
                            const E = rng.int(250, 1200), c = E * p;
                            return mk(R`A household uses ${E} kWh of electricity in a month. The price is ${p} ¢ per kWh. What is the bill?`,
                                money(c), R`\(${E}\times${p}=${c}\) ¢ \(=\) ${cents(c)}.`, { kind: 'cost', E, p });
                        }
                        if (kind === 2) {
                            const s = rng.int(1000, 60000), E = rng.int(180, 990), e = s + E, c = E * p;
                            return mk(R`The electricity meter readings at the start and end of a month are shown. Electricity costs ${p} ¢ per kWh. What is the cost of the electricity used?`,
                                money(c), R`Energy used: \(${e}-${s}=${E}\) kWh. Cost: \(${E}\times${p}=${c}\) ¢ \(=\) ${cents(c)}.`, { kind: 'cost', E, p, s, e }, meters(s, e));
                        }
                        const a = rng.pick(APPL), P = rng.pick(a.w), h = rng.pick([0.5, 1, 2, 3, 4, 6]), days = rng.pick([7, 30, 31]), E = r6(P / 1000 * h * days), c = E * p;
                        if (!isInt(c)) continue;
                        return mk(R`A ${P} W ${a.n} is used ${nf(h)} hour${h === 1 ? '' : 's'} a day for ${days} days. At ${p} ¢ per kWh, what does it cost to run?`,
                            money(c), R`\(E=${tx(P / 1000)}\times${tx(h)}\times${days}=${tx(E)}\) kWh; cost \(=${tx(E)}\times${p}=${tx(r6(c))}\) ¢ \(=\) ${cents(c)}.`, { kind: 'cost', P, h, days, p });
                    }
                },
            },
            {
                id: 'led-savings', name: 'LED vs incandescent savings', level: 2,
                gen(rng) {
                    const PAIRS = [[40, 6], [60, 9], [75, 11], [100, 14], [60, 8], [100, 15]];
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const [Pi, Pl] = rng.pick(PAIRS), n = rng.int(1, 12), h = rng.pick([2, 3, 4, 5, 6, 8]), days = rng.pick([30, 30, 365]), p = rng.int(10, 30);
                        const E = r6((Pi - Pl) * n * h * days / 1000), c = E * p;
                        const bulbs = n === 1 ? `one ${Pi} W incandescent bulb with a ${Pl} W LED bulb` : `${n} incandescent bulbs of ${Pi} W with ${Pl} W LED bulbs`;
                        const when = `The lights are on ${h} hours a day.`;
                        const span = days === 365 ? 'a year (365 days)' : '30 days';
                        if (kind === 0) {
                            if (!isInt(E * 100) || E < 0.5) continue;
                            return mk(R`A family replaces ${bulbs}. ${when} How many kWh of energy do they save in ${span}?`,
                                A(E, 'kWh'), R`Power saved: \(${n > 1 ? `${n}\\times` : ''}(${Pi}-${Pl})=${(Pi - Pl) * n}\) W \(=${tx((Pi - Pl) * n / 1000)}\) kW. Energy saved: \(${tx((Pi - Pl) * n / 1000)}\times${h}\times${days}=${tx(E)}\) kWh.`,
                                { kind: 'kwh', Pi, Pl, n, h, days });
                        }
                        if (kind === 1) {
                            if (!isInt(c)) continue;
                            return mk(R`A school replaces ${bulbs}. ${when} Electricity costs ${p} ¢ per kWh. How much money is saved in ${span}?`,
                                money(c), R`Power saved: \(${(Pi - Pl) * n}\) W \(=${tx((Pi - Pl) * n / 1000)}\) kW. Energy saved: \(${tx((Pi - Pl) * n / 1000)}\times${h}\times${days}=${tx(E)}\) kWh. Money: \(${tx(E)}\times${p}=${tx(r6(c))}\) ¢ \(=\) ${cents(c)}.`,
                                { kind: 'cost', Pi, Pl, n, h, days, p });
                        }
                        const pct = r6((Pi - Pl) / Pi * 100);
                        if (!isInt(pct * 10)) continue;
                        return mk(R`An LED bulb of ${Pl} W gives the same light as an incandescent bulb of ${Pi} W. By what percentage does switching to the LED reduce the power used?`,
                            A(pct, '%'), R`Saved \(${Pi}-${Pl}=${Pi - Pl}\) W out of ${Pi} W: \(\frac{${Pi - Pl}}{${Pi}}\times100\%=${tx(pct)}\%\).`, { kind: 'pct', Pi, Pl });
                    }
                },
            },
            {
                id: 'efficiency', name: 'Efficiency', level: 2,
                gen(rng) {
                    // [device, useful output, short label, realistic efficiencies %, realistic inputs (W or J)]
                    const DEV = [
                        ['electric motor', 'kinetic energy', 'motion', [70, 75, 80, 85, 90, 95], [100, 200, 250, 400, 500, 800, 1000, 1200, 1500, 2000]],
                        ['LED bulb', 'light', 'light', [30, 35, 40, 45], [6, 8, 10, 12, 20, 40, 60, 80, 100]],
                        ['incandescent bulb', 'light', 'light', [4, 5, 8, 10], [40, 60, 100, 150, 200, 500, 1000]],
                        ['electric kettle', 'heat in the water', 'heats water', [80, 85, 90, 95], [1000, 1200, 1500, 2000, 2400]],
                        ['loudspeaker', 'sound', 'sound', [1, 2, 5, 10], [20, 40, 50, 60, 100, 200, 500]],
                        ['phone charger', 'energy stored in the battery', 'stored', [70, 75, 80, 85, 90], [10, 20, 40, 50, 60, 100]],
                        ['electric drill', 'kinetic energy', 'motion', [60, 65, 70, 75, 80], [400, 500, 600, 800, 1000]],
                        ['crane motor', 'gravitational energy of the load', 'lifting', [40, 45, 50, 60, 70, 75], [1000, 2000, 4000, 5000, 8000, 10000]],
                        ['TV screen', 'light and sound', 'light, sound', [20, 25, 30, 35, 40], [40, 60, 80, 100, 120, 150, 200]],
                        ['washing machine motor', 'kinetic energy', 'motion', [50, 60, 70, 75, 80], [200, 400, 500, 800, 1000]],
                        ['electric fan', 'kinetic energy of the air', 'moving air', [50, 60, 70, 75, 80], [20, 40, 50, 60, 80, 100, 120]],
                    ];
                    const [dev, useful, short, effs, inps] = rng.pick(DEV), kind = rng.int(0, 3);
                    const eff = rng.pick(effs), inp = rng.pick(inps);
                    const out = r6(inp * eff / 100), waste = r6(inp - out);
                    if (!isInt(out * 10)) return this.gen(rng);
                    const unit = rng.bool() ? 'J' : 'W', what = unit === 'J' ? 'energy' : 'power';
                    const inTxt = unit === 'J' ? `takes in ${nf(inp)} J of electrical energy` : `uses ${nf(inp)} W of electrical power`;
                    if (kind === 0) return mk(R`A ${dev} ${inTxt} and gives out ${nf(out)} ${unit} of ${useful}. What is its efficiency?`,
                        A(eff, '%'), R`Efficiency \(=\frac{\text{useful}}{\text{total}}\times100\%=\frac{${tx(out)}}{${tx(inp)}}\times100\%=${eff}\%\).`, { kind: 'eff', inp, out }, sankey(inp, out, unit, short, 'wasted', true));
                    if (kind === 1) return mk(R`A ${dev} is ${eff}% efficient. It ${inTxt}. How much useful ${what} (${useful}) does it give out?`,
                        A(out, unit), R`Useful \(=${eff}\%\times${tx(inp)}=${tx(eff / 100)}\times${tx(inp)}=${tx(out)}\) ${unit}.`, { kind: 'out', inp, eff });
                    if (kind === 2) return mk(R`A ${dev} is ${eff}% efficient. It ${inTxt}. How much ${what} is wasted?`,
                        A(waste, unit), R`Useful \(=${tx(eff / 100)}\times${tx(inp)}=${tx(out)}\) ${unit}, so wasted \(=${tx(inp)}-${tx(out)}=${tx(waste)}\) ${unit}.`, { kind: 'waste', inp, eff });
                    return mk(R`A ${dev} is ${eff}% efficient and gives out ${nf(out)} ${unit} of ${useful}. How much electrical ${what} does it take in?`,
                        A(inp, unit), R`Total \(=\frac{\text{useful}}{\text{efficiency}}=\frac{${tx(out)}}{${tx(eff / 100)}}=${tx(inp)}\) ${unit}.`, { kind: 'in', out, eff });
                },
            },
            {
                id: 'battery-energy', name: 'Energy stored in a battery', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const things = [['phone', [3000, 3500, 4000, 4500, 5000], [3.7, 3.8, 3.85]], ['tablet', [6000, 7000, 8000, 10000], [3.7, 3.8]],
                        ['power bank', [5000, 10000, 20000], [3.7]], ['drone', [2000, 3000, 4000, 5000], [11.1, 7.4, 14.8]], ['smartwatch', [300, 400, 500], [3.8, 3.85]],
                        ['wireless speaker', [2000, 3000, 4000, 5000], [3.7, 7.4]], ['e-scooter', [7500, 10000, 15000], [36]], ['camera', [1000, 1500, 2000], [7.2, 7.4]]];
                    const [n, caps, vs] = rng.pick(things), C = rng.pick(caps), V = rng.pick(vs), Wh = r6(C * V / 1000);
                    if (kind === 0) return mk(R`A ${n} battery is labeled as shown. How much energy does it store, in watt-hours (Wh)?`,
                        A(Wh, 'Wh'), R`\(E=\frac{${tx(C)}\times${tx(V)}}{1000}=${tx(Wh)}\) Wh.`, { kind: 'Wh', C, V }, batteryFig([`${nf(V)} V   ${nf(C)} mAh`]));
                    if (kind === 1) {
                        const t = rng.pick([2, 4, 5, 8, 10, 12, 20, 25, 30, 40]), P = r6(Wh / t);
                        if (!isInt(P * 100) || P < 0.1) return this.gen(rng);
                        return mk(R`A ${n} has a ${nf(V)} V, ${nf(C)} mAh battery. If it uses an average power of ${nf(P)} W, how many hours will a full charge last?`,
                            A(t, 'h'), R`Energy \(=\frac{${tx(C)}\times${tx(V)}}{1000}=${tx(Wh)}\) Wh. Time \(=\frac{${tx(Wh)}\ \text{Wh}}{${tx(P)}\ \text{W}}=${t}\) h.`, { kind: 't', C, V, P });
                    }
                    if (kind === 2) {
                        const kJ = r6(Wh * 3.6);
                        if (!isInt(kJ * 100)) return this.gen(rng);
                        return mk(R`A ${n} battery stores ${nf(Wh)} Wh. How many kilojoules (kJ) is that? (1 Wh = 3600 J.)`,
                            A(kJ, 'kJ'), R`\(${tx(Wh)}\times3600=${tx(r6(Wh * 3600))}\) J \(=${tx(kJ)}\) kJ.`, { kind: 'kJ', Wh });
                    }
                    return mk(R`A ${nf(V)} V ${n} battery stores ${nf(Wh)} Wh of energy. What is its capacity in mAh?`,
                        A(C, 'mAh'), R`\(\text{mAh}=\frac{\text{Wh}\times1000}{V}=\frac{${tx(Wh)}\times1000}{${tx(V)}}=${tx(C)}\) mAh.`, { kind: 'mAh', Wh, V });
                },
            },
            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'bulbs-series-parallel', name: 'Which bulb is brighter?', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind <= 1) {
                        // series, numeric: same current → P = I²R
                        let a, b; do { a = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]); b = rng.pick([2, 3, 4, 6, 8, 9, 12, 15, 18, 20]); } while (a === b);
                        const I = rng.pick([0.5, 1, 1.5, 2, 3]), V = r6(I * (a + b));
                        if (!isInt(V * 10)) return this.gen(rng);
                        const ask = rng.pick(['A', 'B', 'total']), P = r6(I * I * (ask === 'A' ? a : ask === 'B' ? b : a + b));
                        return mk(R`Bulbs A (${a} Ω) and B (${b} Ω) are connected in series to a ${nf(V)} V battery. ${ask === 'total' ? 'What is the total power of the two bulbs?' : `What is the power of bulb ${ask}?`}`,
                            A(P, 'W'), R`\(I=\frac{${tx(V)}}{${a}+${b}}=${tx(I)}\) A in both bulbs. ${ask === 'total' ? R`\(P=I^2(R_A+R_B)=${tx(r6(I * I))}\times${a + b}=${tx(P)}\) W.` : R`\(P_${ask}=I^2R_${ask}=${tx(r6(I * I))}\times${ask === 'A' ? a : b}=${tx(P)}\) W.`}`,
                            { kind: 'series', V, a, b, ask }, seriesBulbs(nf(V), a, b));
                    }
                    if (kind === 2) {
                        let a, b; do { a = rng.pick([2, 3, 4, 6, 8, 12]); b = rng.pick([2, 3, 4, 6, 8, 9, 12, 16, 18, 24]); } while (a === b);
                        const V = rng.pick([6, 12, 24]), ask = rng.pick(['A', 'B', 'total']), P = r6(V * V / a * (ask !== 'B') + V * V / b * (ask !== 'A'));
                        if (!isInt(P * 100)) return this.gen(rng);
                        return mk(R`Bulbs A (${a} Ω) and B (${b} Ω) are connected in parallel to a ${V} V battery. ${ask === 'total' ? 'What is the total power of the two bulbs?' : `What is the power of bulb ${ask}?`}`,
                            A(P, 'W'), R`Each bulb has the full ${V} V across it, so use \(P=\frac{V^2}{R}\): ${ask !== 'B' ? R`\(P_A=\frac{${V * V}}{${a}}=${tx(r6(V * V / a))}\) W` : ''}${ask === 'total' ? ', ' : ''}${ask !== 'A' ? R`\(P_B=\frac{${V * V}}{${b}}=${tx(r6(V * V / b))}\) W` : ''}${ask === 'total' ? R`; total \(${tx(P)}\) W` : ''}.`,
                            { kind: 'parallel', V, a, b, ask }, parallelBulbs(V, a, b));
                    }
                    if (kind === 3) {
                        let a, b; do { a = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]); b = rng.pick([2, 3, 4, 6, 8, 9, 12, 15]); } while (a === b);
                        const ser = rng.bool(), V = rng.pick([6, 9, 12]);
                        const right = (ser ? a > b : a < b) ? `bulb A (${a} Ω)` : `bulb B (${b} Ω)`, other = right.startsWith('bulb A') ? `bulb B (${b} Ω)` : `bulb A (${a} Ω)`;
                        return mk(R`Bulbs A (${a} Ω) and B (${b} Ω) are connected in ${ser ? 'series' : 'parallel'} to a ${V} V battery. Which bulb is brighter?`,
                            CA.mc(rng, right, [other, 'They are equally bright', 'You need to know the current to decide']),
                            ser ? R`Series: same current, \(P=I^2R\), so the larger resistance has more power: ${right} is brighter.` : R`Parallel: same voltage, \(P=V^2/R\), so the smaller resistance has more power: ${right} is brighter.`,
                            { kind: 'mc', ser, a, b }, ser ? seriesBulbs(V, a, b) : parallelBulbs(V, a, b));
                    }
                    const [w1, w2] = rng.pick([[40, 100], [60, 100], [25, 60], [40, 60], [60, 150], [75, 100]]), ser = rng.bool(0.7);
                    const r1 = 14400 / w1, r2 = 14400 / w2;
                    const right = ser ? `the ${w1} W bulb` : `the ${w2} W bulb`, other = ser ? `the ${w2} W bulb` : `the ${w1} W bulb`;
                    return mk(R`Two bulbs are both made for 120 V: one is rated ${w1} W, the other ${w2} W. They are connected ${ser ? 'in series with each other' : 'in parallel with each other'} across a 120 V supply. Which glows brighter? (Treat their resistances as fixed.)`,
                        CA.mc(rng, right, [other, 'They glow equally brightly', 'Neither lights up']),
                        ser ? R`Resistances: \(\frac{120^2}{${w1}}=${tx(r1)}\ \Omega\) and \(\frac{120^2}{${w2}}=${tx(r2)}\ \Omega\). In series the current is shared, so \(P=I^2R\) is larger for the larger resistance: ${right}.`
                            : R`In parallel each bulb gets its full 120 V, so each gives its rated power: ${right} is brighter.`, { kind: 'rated', w1, w2, ser });
                },
            },
            {
                id: 'monthly-bill-multi', name: 'Bills for several appliances', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    for (;;) {
                        const items = rng.sample(APPL, 3).map(a => ({ n: a.n, P: rng.pick(a.w), h: rng.pick(a.w[0] >= 700 ? [0.5, 1, 2] : [2, 3, 4, 5, 6, 8, 10, 12]) }));
                        if (items.some(x => x.n === 'refrigerator')) items.forEach(x => { if (x.n === 'refrigerator') x.h = 24; });
                        const p = rng.int(10, 30), days = 30;
                        const kwh = items.map(x => r6(x.P * x.h * days / 1000)), tot = r6(kwh.reduce((s, x) => s + x, 0));
                        const desc = items.map(x => `a ${x.P} W ${x.n} for ${nf(x.h)} hour${x.h === 1 ? '' : 's'} a day`);
                        const descTxt = desc.slice(0, -1).join(', ') + ' and ' + desc[2];
                        if (kind === 0) {
                            const c = tot * p;
                            if (!isInt(c) || !isInt(tot * 100)) continue;
                            return mk(R`In a 30-day month a family uses ${descTxt}. Electricity costs ${p} ¢ per kWh. What is the total cost of running these three appliances?`,
                                money(c), R`Energy: ${items.map((x, i) => R`\(${tx(x.P / 1000)}\times${tx(x.h)}\times30=${tx(kwh[i])}\)`).join(', ')} kWh; total \(${tx(tot)}\) kWh. Cost \(=${tx(tot)}\times${p}=${tx(r6(c))}\) ¢ \(=\) ${cents(c)}.`,
                                { kind: 'cost', items, p, days });
                        }
                        if (kind === 1) {
                            if (!isInt(tot * 100)) continue;
                            return mk(R`In a 30-day month a family uses ${descTxt}. How many kWh do these appliances use altogether?`,
                                A(tot, 'kWh'), R`${items.map((x, i) => R`\(${tx(x.P / 1000)}\times${tx(x.h)}\times30=${tx(kwh[i])}\)`).join(', ')} kWh. Total: \(${tx(tot)}\) kWh.`,
                                { kind: 'kwh', items, days });
                        }
                        const [i, j] = kwh[0] === kwh[1] ? [0, 2] : [0, 1], hi = kwh[i] > kwh[j] ? i : j, lo = hi === i ? j : i;
                        if (kwh[hi] === kwh[lo]) continue;
                        const c = (kwh[hi] - kwh[lo]) * p;
                        if (!isInt(c)) continue;
                        return mk(R`A family uses ${desc[i]} and ${desc[j]}. At ${p} ¢ per kWh, how much more does the ${items[hi].n} cost to run than the ${items[lo].n} over a 30-day month?`,
                            money(c), R`${cap(items[hi].n)}: \(${tx(items[hi].P / 1000)}\times${tx(items[hi].h)}\times30=${tx(kwh[hi])}\) kWh. ${cap(items[lo].n)}: \(${tx(items[lo].P / 1000)}\times${tx(items[lo].h)}\times30=${tx(kwh[lo])}\) kWh. Difference \(${tx(r6(kwh[hi] - kwh[lo]))}\times${p}=${tx(r6(c))}\) ¢ \(=\) ${cents(c)}.`,
                            { kind: 'diff', a: items[hi], b: items[lo], p, days });
                    }
                },
            },
            {
                id: 'reverse-cost', name: 'Working backwards from cost', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    for (;;) {
                        const p = rng.int(10, 30);
                        if (kind === 0) {
                            const a = rng.pick(APPL.filter(x => x.w[0] >= 700)), P = rng.pick(a.w), h = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), c = P / 1000 * h * p;
                            if (!isInt(c)) continue;
                            return mk(R`Electricity costs ${p} ¢ per kWh. For how many hours can a ${P} W ${a.n} run for ${cents(c)}?`,
                                A(h, 'h'), R`Energy you can buy: \(${tx(r6(c))}\div${p}=${tx(r6(c / p))}\) kWh. Time \(=\frac{${tx(r6(c / p))}\ \text{kWh}}{${tx(P / 1000)}\ \text{kW}}=${h}\) h.`, { kind: 'h', P, c, p });
                        }
                        if (kind === 1) {
                            const E = rng.int(300, 1100), c = E * p;
                            return mk(R`A family used ${E} kWh last month and the bill was ${cents(c)}. What is the price of electricity, in cents per kWh?`,
                                A(p, '¢/kWh'), R`Price \(=\frac{${c}\ \text{¢}}{${E}\ \text{kWh}}=${p}\) ¢ per kWh.`, { kind: 'p', E, c });
                        }
                        if (kind === 2) {
                            const P = rng.pick([60, 100, 120, 150, 200, 250, 300, 400, 500, 600, 750, 800, 1000, 1200, 1500, 2000]), h = rng.pick([10, 20, 25, 40, 50, 100]), c = P / 1000 * h * p;
                            if (!isInt(c)) continue;
                            return mk(R`An appliance ran for ${h} hours and the electricity cost ${cents(c)} at ${p} ¢ per kWh. What is its power, in watts?`,
                                A(P, 'W'), R`Energy \(=${tx(r6(c))}\div${p}=${tx(r6(c / p))}\) kWh. Power \(=\frac{${tx(r6(c / p))}\ \text{kWh}}{${h}\ \text{h}}=${tx(P / 1000)}\) kW \(=${P}\) W.`, { kind: 'P', h, c, p });
                        }
                        // Payback time of an LED bulb.
                        const [Pi, Pl] = rng.pick([[60, 9], [100, 14], [40, 6], [75, 11], [60, 10], [100, 15]]), h = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
                        const perDay = (Pi - Pl) * h / 1000 * p, extra = rng.pick([2, 3, 4, 5, 6]) * 100, days = extra / perDay;
                        if (!isInt(perDay * 1000) || !isInt(days)) continue;
                        return mk(R`An LED bulb (${Pl} W) costs ${cents(extra)} more to buy than an incandescent bulb (${Pi} W) that gives the same light. It is on ${h} hours a day and electricity costs ${p} ¢ per kWh. After how many days has the LED paid back its extra cost?`,
                            A(days, 'days'), R`Saving per day: \(${tx((Pi - Pl) / 1000)}\ \text{kW}\times${h}\ \text{h}\times${p}=${tx(r6(perDay))}\) ¢. Days \(=\frac{${extra}}{${tx(r6(perDay))}}=${days}\).`, { kind: 'payback', Pi, Pl, h, p, extra });
                    }
                },
            },
        ],

        assignment: [
            ['power-iv', 4], ['energy-joules', 4], ['kwh-basic', 4], ['power-concept', 3],
            ['appliance-current', 3], ['power-i2r', 3], ['power-v2r', 3], ['power-scaling', 3], ['bill-cost', 3], ['led-savings', 3], ['efficiency', 3], ['battery-energy', 2],
            ['bulbs-series-parallel', 4], ['monthly-bill-multi', 4], ['reverse-cost', 4],
        ],
    });
})();
