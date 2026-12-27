/* Wireless Communications · Lesson 8: Decibels, Noise & Signal Strength */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, WL = CA.wl;
    const { INK, ACCENT, DARK, FILL } = F.colors;
    const lg = Math.log10;
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const r1 = x => CA.round(x, 1);
    const sig3 = x => { if (x === 0) return 0; const p = Math.floor(lg(Math.abs(x))) - 2; return CA.round(Math.round(x / 10 ** p) * 10 ** p, Math.max(0, -p)); };
    const fmt = x => String(CA.round(x, 4));
    const sgn = x => (x < 0 ? `−${fmt(-x)}` : fmt(x));
    const tsgn = x => (x < 0 ? `-${fmt(-x)}` : fmt(x));           // for inside TeX
    /** A dB answer rounded to 1 decimal place (accepts ±0.06). */
    const f1 = x => r1(x).toFixed(1);
    const dbAns = (v, unit = 'dB', tol = 0.06) => CA.num(r1(v), unit, { tol, show: m(f1(v)) });
    /** Power units, from mW. */
    const UNITS = [['W', 1e3], ['mW', 1], ['µW', 1e-3], ['nW', 1e-6], ['pW', 1e-9], ['fW', 1e-12]];
    const unitFor = mW => UNITS.find(([, f]) => mW >= f * 0.9999) || UNITS[UNITS.length - 1];
    const cap = s => s[0].toUpperCase() + s.slice(1);

    // FSPL in dB for d in km and f in MHz.
    const fspl = (dkm, fMHz) => 20 * lg(dkm) + 20 * lg(fMHz) + 32.44;

    // ── Figures ──────────────────────────────────────────────────────────
    /** A vertical dBm ruler with labeled marks [{v, text}]. */
    function dbmRuler(marks) {
        const top = 16, bot = 252, hi = 40, lo = -130, x = 70;
        const Y = v => top + (bot - top) * (hi - v) / (hi - lo);
        let body = F.line(x, Y(hi), x, Y(lo), { stroke: INK, width: 2 });
        for (let v = hi; v >= lo; v -= 10) {
            body += F.line(x - 4, Y(v), x + 4, Y(v), { stroke: INK, width: 1 });
            if (v % 20 === 0) body += F.text(x - 8, Y(v) + 4, `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}`, { anchor: 'end', size: 10 });
        }
        body += F.text(x - 8, top - 4, 'dBm', { anchor: 'end', size: 10, bold: true });
        marks.forEach(mk => { body += F.dot(x, Y(mk.v), { r: 3.5, fill: ACCENT }) + F.text(x + 10, Y(mk.v) + 4, mk.text, { anchor: 'start', size: 10.5 }); });
        return F.svg(300, 260, body, { label: 'dBm scale' });
    }

    /** Spreading: the same power through 1 square at distance r covers 4 squares at 2r. */
    function spreadFig() {
        const sx = 20, sy = 90, s = 28;
        let body = '';
        // Cone edges pass through the corners of both patches: half-height s/2 at x = 120, s at x = 220.
        const edge = x => (x - sx) * (s / 2) / (120 - sx);
        body += F.line(sx, sy, 262, sy - edge(262), { stroke: '#a0aec0', width: 1, dash: '4 3' }) + F.line(sx, sy, 262, sy + edge(262), { stroke: '#a0aec0', width: 1, dash: '4 3' });
        body += F.rect(120 - s / 2, sy - s / 2, s, s, { fill: FILL, stroke: DARK, width: 1.2 });
        for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) body += F.rect(220 - s + i * s, sy - s + j * s, s, s, { fill: FILL, stroke: DARK, width: 1.2 });
        body += F.dot(sx, sy, { r: 5, fill: ACCENT }) + F.text(sx + 2, sy + 22, 'antenna', { anchor: 'start', size: 10 });
        body += F.text(120, sy - s / 2 - 8, '1 square', { anchor: 'middle', size: 10 }) + F.text(220, sy - s - 8, '4 squares', { anchor: 'middle', size: 10 });
        const dim = (x, y, t) => F.line(sx, y, x, y, { stroke: INK, width: 1 }) + F.line(x, y - 4, x, y + 4, { stroke: INK, width: 1 }) + F.line(sx, y - 4, sx, y + 4, { stroke: INK, width: 1 }) + F.text((sx + x) / 2, y - 3, t, { anchor: 'middle', size: 11, italic: true });
        body += dim(120, 150, 'r') + dim(220, 170, '2r');
        body += F.text(250, 132, 'each square', { anchor: 'middle', size: 9.5, fill: ACCENT }) + F.text(250, 143, 'gets ¼', { anchor: 'middle', size: 9.5, fill: ACCENT });
        return F.svg(290, 180, body, { label: 'inverse-square spreading' });
    }

    /** A link-budget staircase: steps [{label, d}] starting from tx dBm, and a sensitivity line. */
    function budgetFig(tx, steps, sens) {
        let lvl = [tx]; steps.forEach(s => lvl.push(lvl[lvl.length - 1] + s.d));
        const hi = Math.max(...lvl) + 10, lo = Math.min(...lvl, sens) - 10, top = 16, bot = 160, x0 = 44, cw = 250 / (steps.length + 1);
        const Y = v => top + (bot - top) * (hi - v) / (hi - lo);
        let body = F.line(x0, top - 6, x0, bot + 4, { stroke: INK, width: 1 });
        const mn = v => (v < 0 ? `−${-v}` : `${v}`);
        body += F.text(x0 - 4, Y(sens) + 4, mn(sens), { anchor: 'end', size: 9.5 });
        body += F.text(x0 - 4, 10, 'dBm', { anchor: 'end', size: 9.5, bold: true });
        body += F.line(x0, Y(sens), x0 + 252, Y(sens), { stroke: ACCENT, width: 1.4, dash: '5 3' }) + F.text(x0 + 250, Y(sens) + 13, 'sensitivity', { anchor: 'end', size: 9.5, fill: ACCENT });
        lvl.forEach((v, i) => {
            const xa = x0 + 4 + i * cw;
            body += F.line(xa, Y(v), xa + cw - 8, Y(v), { stroke: DARK, width: 3 });
            if (i < lvl.length - 1) body += F.line(xa + cw - 8, Y(v), xa + cw + 4, Y(lvl[i + 1]), { stroke: DARK, width: 1, dash: '2 2' });
            body += F.text(xa + (cw - 8) / 2, Y(v) - 5, mn(v), { anchor: 'middle', size: 9.5 });
            body += F.text(xa + (cw - 8) / 2, bot + 16, i === 0 ? 'Tx' : steps[i - 1].label, { anchor: 'middle', size: 9 });
        });
        return F.svg(300, 182, body, { label: 'link budget' });
    }

    // ── Shared contexts ──────────────────────────────────────────────────
    const AMP = ['an amplifier', 'a booster', 'a dish antenna', 'a preamplifier'];
    const LOSS = ['a long cable', 'a concrete wall', 'a filter', 'a metal-coated window', 'a splitter', 'a floor'];

    const CONCEPTS = [
        { q: 'Why do engineers measure radio power in decibels?', a: 'the powers involved range over many powers of ten, and decibels turn huge ratios into small, easy numbers', w: ['decibels measure how loud the radio sounds', 'a decibel is the SI unit of power', 'decibels are more accurate than watts'] },
        { q: 'A signal gets 3 dB stronger. About what happens to its power?', a: 'it roughly doubles', w: ['it goes up by 3 milliwatts', 'it triples', 'it goes up ten times'] },
        { q: 'A cable causes a loss of 3 dB. About how much of the power comes out of the far end?', a: 'about half', w: ['about a third', 'all but 3 mW', 'about a tenth'] },
        { q: 'A signal gets 10 dB stronger. What happens to its power?', a: 'it is multiplied by 10', w: ['it is multiplied by 2', 'it goes up by 10 mW', 'it is multiplied by 100'] },
        { q: 'What power is 0 dBm?', a: '1 milliwatt', w: ['no power at all', '1 watt', '0.1 milliwatt'] },
        { q: 'An amplifier has a gain of 0 dB. What does it do to the power?', a: 'nothing: the power out equals the power in', w: ['it switches the signal off', 'it doubles the power', 'it halves the power'] },
        { q: 'A phone reports a signal of −95 dBm. What does the minus sign mean?', a: 'the power is less than 1 milliwatt (it is still a positive amount of power)', w: ['the power is negative', 'the signal is flowing backwards', 'the phone has no signal at all'] },
        { q: 'Which of these phone signals is the strongest?', a: '−55 dBm', w: ['−80 dBm', '−95 dBm', '−110 dBm'] },
        { q: 'In free space, you move twice as far from a transmitter. What happens to the power you receive?', a: 'it falls to a quarter (about 6 dB less)', w: ['it falls to half (about 3 dB less)', 'it stays the same', 'it falls to an eighth'] },
        { q: 'Why does the received power fall with distance even in empty space, where nothing absorbs it?', a: 'the same power spreads over a bigger and bigger sphere, so less of it reaches each square meter', w: ['the waves slow down as they travel', 'the waves lose frequency as they travel', 'air molecules absorb all radio waves'] },
        { q: 'What does a receiver’s sensitivity tell you?', a: 'the weakest signal it can still decode correctly', w: ['the strongest signal it can handle', 'how many antennas it has', 'its maximum data rate'] },
        { q: 'What is a link margin?', a: 'how many dB the received signal is above the receiver’s sensitivity', w: ['the extra distance between two antennas', 'the width of the channel', 'the transmit power in milliwatts'] },
        { q: 'A signal-to-noise ratio (SNR) of 0 dB means…', a: 'the signal and the noise are equally strong', w: ['there is no noise at all', 'there is no signal at all', 'the signal is 10 times stronger than the noise'] },
        { q: 'What does Shannon’s capacity formula tell you?', a: 'the highest data rate a channel can carry without errors, for its bandwidth and SNR', w: ['the farthest distance a radio wave can travel', 'the best antenna length for a frequency', 'how many devices can share Wi-Fi'] },
        { q: 'The phone’s “bars” show signal strength. Which statement is true?', a: 'there is no single standard: each phone maker and network chooses how many dBm each bar means', w: ['every phone shows one bar per 10 dBm', 'full bars always guarantee a fast connection', 'bars count how many towers are nearby'] },
        { q: 'Which of these blocks a Wi-Fi signal the most?', a: 'a thick concrete wall', w: ['a drywall partition', 'a wooden door', 'an ordinary glass window'] },
        { q: 'For the same distance and simple antennas, how does free-space path loss change if the frequency goes up?', a: 'the loss gets bigger', w: ['the loss gets smaller', 'the loss does not depend on frequency', 'the loss becomes zero'] },
        { q: 'Where does background noise in a radio receiver come from?', a: 'random jiggling of electrons in the circuits, other devices, and natural sources', w: ['only from loud sounds near the radio', 'only from other people’s phones', 'radios have no noise, only signals'] },
        { q: 'GPS signals reach the ground at about −130 dBm, weaker than the background noise. How can a receiver still use them?', a: 'it knows the code pattern each satellite sends and adds up a long stretch of it, so the signal builds up while the random noise averages out', w: ['the receiver amplifies only the GPS frequency, which removes all noise', 'GPS signals are sound waves, not radio waves', 'the satellites increase their power when you ask'] },
        { q: 'You add a 10 dB amplifier and then a cable with 4 dB of loss. What is the overall change?', a: '+6 dB', w: ['+14 dB', '+40 dB', '−6 dB'] },
        { q: 'To raise Shannon capacity, which change helps more for a strong signal?', a: 'doubling the bandwidth (at the same SNR it doubles the capacity)', w: ['doubling the SNR (it doubles the capacity)', 'neither: capacity is fixed', 'lowering the frequency of the carrier'] },
    ];

    CA.register({
        id: 8,

        tutorial: [
            {
                h: 'Why a new kind of scale?',
                html: R`
                <p>A Wi-Fi router sends out about 100 milliwatts — a tenth of a watt, less than a small flashlight. By the time that signal
                   reaches your phone in the next room it may be about 0.000001 mW, and a phone can still use a signal of
                   0.0000000001 mW. A GPS signal from space arrives at about 0.0000000000001 mW. That is a range of more than
                   a <em>trillion</em> times. Writing all those zeros is clumsy, and multiplying by tiny numbers is error-prone.</p>
                <p>The fix is the <strong>decibel</strong> (dB), a scale that counts <em>powers of ten</em> instead of the numbers
                   themselves. You may know it from sound: a whisper is about 30 dB, a conversation about 60 dB, and every
                   10 dB more is ten times as much sound power. Radio engineers use the same idea for radio power.</p>
                <div class="ca-key"><strong>Key idea.</strong> On a decibel scale, multiplying a power by 10 is the same as adding 10 dB.
                   Huge ranges become small, friendly numbers, and multiplying becomes adding.</div>`,
            },
            {
                h: 'The decibel',
                html: R`
                <p>The decibel compares two powers, \(P_2\) and \(P_1\):</p>
                <div class="ca-formula">\[ \text{gain in dB} = 10\log_{10}\!\left(\frac{P_2}{P_1}\right) \qquad\qquad \frac{P_2}{P_1} = 10^{\,\text{dB}/10} \]</div>
                <p>A positive number is a gain (stronger), a negative number is a loss (weaker). \(\log_{10}\) asks "10 to what power gives
                   this number?" — \(\log_{10}100=2\), so a power ratio of 100 is \(10\times2=20\) dB.</p>
                <table>
                    <tr><th>Change in dB</th><th>Power is multiplied by</th></tr>
                    <tr><td>+30 dB</td><td>1000</td></tr>
                    <tr><td>+20 dB</td><td>100</td></tr>
                    <tr><td>+10 dB</td><td>10</td></tr>
                    <tr><td>+6 dB</td><td>about 4</td></tr>
                    <tr><td>+3 dB</td><td>about 2</td></tr>
                    <tr><td>0 dB</td><td>1 (no change)</td></tr>
                    <tr><td>−3 dB</td><td>about \(\frac12\)</td></tr>
                    <tr><td>−10 dB</td><td>\(\frac1{10}\)</td></tr>
                    <tr><td>−20 dB</td><td>\(\frac1{100}\)</td></tr>
                </table>
                <div class="ca-tip"><strong>Mental math with 3s and 10s.</strong> \(10\log_{10}2=3.01\), so 3 dB is almost exactly a doubling.
                   Combine: 13 dB = 10 + 3 → \(\times10\times2=\times20\). 26 dB = 10 + 10 + 3 + 3 → \(\times400\). −9 dB = −3 −3 −3 → \(\div8\).</div>
                <div class="ca-warn"><strong>dB is not a unit of power.</strong> "+10 dB" means "ten times as much", not "10 more milliwatts".
                   And −3 dB does not mean negative power; it means about half.</div>`,
            },
            {
                h: 'Adding decibels instead of multiplying',
                html: R`
                <p>A signal often passes through several stages: an amplifier, a cable, an antenna, a wall. In ordinary numbers you
                   multiply all the gains: \(\times50\), then \(\times0.4\), then \(\times4\)… In decibels you just <strong>add</strong>:</p>
                <div class="ca-formula">\[ \text{total gain (dB)} = G_1 + G_2 + G_3 + \cdots \qquad\text{(losses are negative)} \]</div>
                <p><strong>Example.</strong> A 20 dB amplifier, then a cable that loses 4 dB, then an antenna with 6 dB of gain:
                   \(20-4+6=22\) dB in total. Check with ratios: \(100\times0.398\times3.98\approx158\), and \(10\log_{10}158\approx22\). ✓</p>
                <p>That is why engineers love decibels: a long chain of multiplications becomes a quick column of additions and
                   subtractions — you can do it in your head.</p>`,
            },
            {
                h: 'dBm: decibels as a real power',
                html: R`
                <p>A plain dB value is a <em>ratio</em>. To describe an actual power, engineers compare it with 1 milliwatt. That is the
                   <strong>dBm</strong> ("decibels relative to one milliwatt"):</p>
                <div class="ca-formula">\[ P_{\text{dBm}} = 10\log_{10}\!\left(\frac{P}{1\ \text{mW}}\right) \qquad\qquad P = 10^{\,P_{\text{dBm}}/10}\ \text{mW} \]</div>
                ${F.row(dbmRuler([{ v: 30, text: '1 W (+30 dBm)' }, { v: 20, text: 'Wi-Fi router: 100 mW' }, { v: 0, text: '1 mW = 0 dBm (Bluetooth LE)' }, { v: -30, text: '1 µW' }, { v: -50, text: 'excellent phone signal' }, { v: -90, text: 'weak signal (1 pW = −90 dBm)' }, { v: -110, text: 'barely usable phone signal' }, { v: -130, text: 'GPS signal from space' }]))}
                <table>
                    <tr><th>dBm</th><th>Power</th><th>Example</th></tr>
                    <tr><td>+30</td><td>1 W</td><td>a small handheld walkie-talkie</td></tr>
                    <tr><td>+23</td><td>200 mW</td><td>a phone's maximum transmit power on 4G</td></tr>
                    <tr><td>+20</td><td>100 mW</td><td>a typical Wi-Fi router</td></tr>
                    <tr><td>0</td><td>1 mW</td><td>many Bluetooth Low Energy devices</td></tr>
                    <tr><td>−30</td><td>1 µW (0.001 mW)</td><td>very close to a router</td></tr>
                    <tr><td>−60</td><td>1 nW</td><td>a good Wi-Fi or phone signal</td></tr>
                    <tr><td>−90</td><td>1 pW</td><td>a weak signal</td></tr>
                </table>
                <p>A phone's received signal usually lies between about <strong>−50 dBm</strong> (excellent) and <strong>−110 dBm</strong>
                   (barely usable). The numbers are negative because the powers are far below 1 mW.</p>
                <div class="ca-tip"><strong>Converting quickly.</strong> Every 10 dBm is a factor of 10, every 3 dBm a factor of about 2.
                   23 dBm = 20 + 3 → \(100\times2=200\) mW. −63 dBm = −60 − 3 → half of 1 nW = 0.5 nW.</div>
                <div class="ca-warn"><strong>dBm + dB = dBm.</strong> Adding a gain to a power gives a power: 20 dBm + 6 dB = 26 dBm. But
                   adding two powers in dBm is <em>not</em> done by adding the numbers: two 20 dBm transmitters together make 200 mW = 23 dBm,
                   not 40 dBm.</div>`,
            },
            {
                h: 'Spreading out: the inverse-square law',
                html: R`
                <p>Imagine a can of spray paint. Close to the wall you get a small, thick spot; farther away the same paint covers a bigger
                   circle with a thinner coat. Radio waves from an antenna do the same: the power spreads over the surface of a growing
                   sphere, whose area is \(4\pi r^2\).</p>
                ${F.row(spreadFig())}
                <p>At twice the distance the same power covers 4 times the area, so each square meter (and your phone's antenna) gets
                   \(\frac14\) of the power. At 3 times the distance, \(\frac19\); at 10 times, \(\frac1{100}\).</p>
                <div class="ca-formula">\[ \frac{P_2}{P_1} = \left(\frac{d_1}{d_2}\right)^2 \qquad\qquad \text{change in dB} = -20\log_{10}\!\left(\frac{d_2}{d_1}\right) \]</div>
                <div class="ca-key"><strong>Rules of thumb (free space).</strong> Double the distance: −6 dB (a quarter of the power).
                   Ten times the distance: −20 dB (a hundredth).</div>
                <div class="ca-warn">It is the <em>square</em> of the distance. Doubling the distance does not halve the power; it quarters it.
                   (Indoors, with walls and furniture, the signal usually falls even faster than this.)</div>`,
            },
            {
                h: 'Free-space path loss',
                html: R`
                <p>Engineers wrap the spreading into one number: the <strong>free-space path loss</strong> (FSPL) between two simple
                   antennas, in dB. With the distance \(d\) in kilometers and the frequency \(f\) in megahertz:</p>
                <div class="ca-formula">\[ \text{FSPL (dB)} = 20\log_{10}(d_{\text{km}}) + 20\log_{10}(f_{\text{MHz}}) + 32.44 \]</div>
                <p><strong>Example.</strong> Wi-Fi at 2400 MHz over 0.1 km (100 m):
                   \(20\log_{10}0.1 + 20\log_{10}2400 + 32.44 = -20 + 67.6 + 32.44 \approx 80.0\) dB. The signal arrives 80 dB
                   weaker: a hundred-millionth of the power!</p>
                <ul>
                    <li>Double the distance → \(+6\) dB of loss. Ten times the distance → \(+20\) dB.</li>
                    <li>Double the frequency → \(+6\) dB of loss (for simple antennas, whose size shrinks as the frequency rises). This is one
                        reason 5 GHz Wi-Fi reaches less far than 2.4 GHz.</li>
                    <li>A GPS satellite about 20,000 km away at 1575 MHz: FSPL ≈ 182 dB. A TV satellite 35,786 km up at 12 GHz: about 205 dB.</li>
                </ul>
                <div class="ca-tip">You need a calculator with a "log" button. Check: \(\log_{10}1000=3\), so \(20\log_{10}1000=60\).</div>`,
            },
            {
                h: 'Link budgets: will it work?',
                html: R`
                <p>A <strong>link budget</strong> is like a bank account for signal: start with the transmitter's power and add every gain,
                   subtract every loss.</p>
                <div class="ca-formula">\[ P_{\text{rx}} = P_{\text{tx}} + G_{\text{tx}} + G_{\text{rx}} - L_{\text{path}} - L_{\text{other}} \]</div>
                <p>Here \(P_{\text{tx}}\) is the transmit power (dBm), \(G_{\text{tx}}\) and \(G_{\text{rx}}\) are the gains of the two antennas (dB),
                   \(L_{\text{path}}\) is the path loss and \(L_{\text{other}}\) covers walls, cables and connectors.</p>
                ${F.row(budgetFig(20, [{ label: 'antenna', d: 3 }, { label: 'path', d: -70 }, { label: '2 walls', d: -10 }, { label: 'antenna', d: 2 }], -82))}
                <p>Here: \(20+3-70-10+2=-55\) dBm arrives. Walls and floors cost extra (rough values for 2.4 GHz; 5 and 6 GHz lose more):</p>
                <table>
                    <tr><th>Obstacle</th><th>Typical loss</th></tr>
                    <tr><td>Glass window (ordinary)</td><td>about 2–3 dB</td></tr>
                    <tr><td>Drywall / wooden wall or door</td><td>about 3–5 dB</td></tr>
                    <tr><td>Brick wall</td><td>about 6–10 dB</td></tr>
                    <tr><td>Concrete wall or floor</td><td>about 10–15 dB or more</td></tr>
                    <tr><td>Metal (elevator, foil insulation)</td><td>can block almost everything</td></tr>
                </table>
                <p>The receiver has a <strong>sensitivity</strong>: the weakest signal it can still decode. For basic Wi-Fi this is about
                   −82 dBm (the standard's requirement for its slowest rate); the fastest rates need much more, around −65 dBm or better.
                   The difference between what arrives and the sensitivity is the <strong>link margin</strong>:</p>
                <div class="ca-formula">\[ \text{margin} = P_{\text{received}} - \text{sensitivity} \]</div>
                <p>In the picture the margin is \(-55-(-82)=27\) dB: comfortable. Engineers like 10–20 dB of margin, because signals
                   fade when people walk by or doors close. A negative margin means the link fails.</p>`,
            },
            {
                h: 'Noise, SNR and Shannon’s limit',
                html: R`
                <p>A receiver never hears silence. Electrons jiggle randomly in every wire (thermal noise), and other devices, motors,
                   and even the sky add more. In a typical 20 MHz Wi-Fi channel the noise floor is roughly −95 dBm. What matters is how
                   far the signal stands above the noise — the <strong>signal-to-noise ratio</strong>:</p>
                <div class="ca-formula">\[ \text{SNR (dB)} = P_{\text{signal}}\ (\text{dBm}) - P_{\text{noise}}\ (\text{dBm}) \]</div>
                <p>Like hearing a friend at a party: what matters is not how loud they are, but how much louder than the crowd.
                   A signal of −60 dBm over a noise floor of −95 dBm has an SNR of 35 dB — clean enough for 256-QAM or better.
                   At 5 dB only BPSK or QPSK will work (Lesson 7).</p>
                <p>In 1948 Claude Shannon proved there is a hard speed limit for any channel:</p>
                <div class="ca-formula">\[ C = B\log_2(1+\text{SNR}) \]</div>
                <p>\(C\) is the capacity (bits per second), \(B\) the bandwidth (hertz), and the SNR is a plain <strong>ratio</strong>,
                   not dB. With \(B=20\) MHz and SNR = 15 (about 11.8 dB): \(C=20\times\log_2 16=20\times4=80\) Mbps. No modulation and coding,
                   however clever, can beat it — modern Wi-Fi and 5G come quite close.</p>
                <div class="ca-warn"><strong>Convert dB to a ratio first.</strong> SNR = 30 dB means a ratio of 1000, so
                   \(\log_2(1001)\approx 9.97\), not \(\log_2 31\).</div>
                <div class="ca-key"><strong>Bandwidth vs SNR.</strong> Doubling \(B\) (at the same SNR) doubles the capacity. Doubling the SNR only adds about
                   \(B\) more bits per second (one more bit per hertz). That is why new systems hunt for wider channels.</div>
                <p><strong>Signal bars.</strong> Your phone turns the measured signal strength in dBm into 0–5 bars. There is no single
                   standard: each phone maker and network chooses the thresholds, so two phones side by side can show different bars.
                   Bars also say nothing about how many other people share the tower, so full bars do not guarantee a fast connection.</p>`,
            },
        ],

        summary: [
            { topic: 'Decibels', points: [
                R`dB \(=10\log_{10}(P_2/P_1)\); gains add, losses subtract.`,
                '+3 dB ≈ ×2, +10 dB = ×10, +20 dB = ×100, −3 dB ≈ ½.',
            ] },
            { topic: 'dBm', points: [
                R`0 dBm = 1 mW; \(P=10^{\text{dBm}/10}\) mW.`,
                'Router +20 dBm (100 mW); phone signal −50 to −110 dBm.',
                'dBm + dB = dBm.',
            ] },
            { topic: 'Distance', points: [
                'Inverse square: 2× distance → ¼ power → −6 dB; 10× → −20 dB.',
                R`FSPL \(=20\log d_{\text{km}}+20\log f_{\text{MHz}}+32.44\).`,
            ] },
            { topic: 'Link budget', points: [
                'Received = transmit + gains − losses.',
                'Margin = received − sensitivity; negative means it fails.',
                'Walls 3–15 dB each; metal blocks almost all.',
            ] },
            { topic: 'Noise', points: [
                'SNR (dB) = signal dBm − noise dBm.',
                R`Shannon: \(C=B\log_2(1+\text{SNR})\), SNR as a ratio.`,
                'Bars have no standard meaning.',
            ] },
        ],

        examples: [
            {
                title: 'Decibels to a factor',
                q: R`A dish antenna gives a gain of 23 dB. About how many times stronger does it make the signal?`,
                steps: [
                    R`Split 23 dB into easy pieces: \(23=10+10+3\).`,
                    R`+10 dB is \(\times10\), +3 dB is about \(\times2\): \(10\times10\times2=200\).`,
                    R`Exact check: \(10^{2.3}\approx199.5\). About 200 times.`,
                ],
                answer: R`about 200 times`,
            },
            {
                title: 'Converting dBm',
                q: R`A phone transmits at 200 mW. What is that in dBm? It receives −67 dBm. What is that in picowatts?`,
                steps: [
                    R`\(10\log_{10}(200)=10\times2.301=23.0\) dBm.`,
                    R`\(10^{-67/10}=10^{-6.7}\approx2.00\times10^{-7}\) mW.`,
                    R`1 pW \(=10^{-9}\) mW, so that is \(2.00\times10^{-7}\div10^{-9}=200\) pW.`,
                ],
                answer: R`23.0 dBm; about 200 pW`,
            },
            {
                title: 'Inverse-square law',
                q: R`At 5 m from a router, a laptop receives −40 dBm. In free space, what would it receive at 20 m?`,
                steps: [
                    R`20 m is 4 times as far: power \(\times\frac1{16}\).`,
                    R`In dB: \(-20\log_{10}4=-12.0\) dB (two doublings, 6 dB each).`,
                    R`\(-40-12=-52\) dBm.`,
                ],
                answer: R`\(-52\) dBm`,
            },
            {
                title: 'Free-space path loss',
                q: R`Find the free-space path loss between a cell tower and a phone 3 km away at 1900 MHz, to 1 decimal place.`,
                steps: [
                    R`\(20\log_{10}3=9.54\).`,
                    R`\(20\log_{10}1900=65.58\).`,
                    R`FSPL \(=9.54+65.58+32.44=107.56\approx107.6\) dB.`,
                ],
                answer: R`about 107.6 dB`,
            },
            {
                title: 'Link budget',
                q: R`A router sends 20 dBm with a 3 dB antenna. The laptop antenna has 2 dB of gain. The path loss is 76 dB, and there are two walls of 5 dB each. The laptop’s sensitivity is −82 dBm. What is the received power and the link margin?`,
                steps: [
                    R`Received \(=20+3+2-76-5-5=-61\) dBm.`,
                    R`Margin \(=-61-(-82)=21\) dB.`,
                    R`Positive and comfortably above 10 dB: the link works reliably.`,
                ],
                answer: R`\(-61\) dBm; margin 21 dB`,
            },
            {
                title: 'Shannon capacity',
                q: R`A 20 MHz channel has a signal of −62 dBm and a noise floor of −92 dBm. What is its Shannon capacity?`,
                steps: [
                    R`SNR \(=-62-(-92)=30\) dB, which is a ratio of \(10^{30/10}=1000\).`,
                    R`\(\log_2(1+1000)=\log_2 1001\approx9.97\).`,
                    R`\(C=20\times9.97\approx199\) Mbps.`,
                ],
                answer: R`about 199 Mbps`,
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'db-facts', name: 'Decibel key facts', level: 1,
                gen(rng) {
                    const form = rng.int(0, 2), gain = rng.bool();
                    if (form === 0) {
                        const k = rng.int(1, 6), db = 10 * k, f = 10 ** k, thing = gain ? rng.pick(AMP) : rng.pick(LOSS);
                        return mk(gain ? `${cap(thing)} adds ${db} dB of gain. By what factor does it multiply the power?` : `${cap(thing)} causes a loss of ${db} dB. The power is divided by what number?`,
                            CA.num(f), R`Each 10 dB is a factor of 10: \(10^{${db}/10}=10^{${k}}=${f}\).`, { form, db: gain ? db : -db });
                    }
                    if (form === 1) {
                        const k = rng.int(1, 6), f = 10 ** k, db = 10 * k;
                        return mk(gain ? `A signal's power is multiplied by ${f.toLocaleString('en-US')}. What is the gain in dB?` : `A signal's power is divided by ${f.toLocaleString('en-US')} on its way. What is the change in dB? (Give a negative number for a loss.)`,
                            CA.num(gain ? db : -db, 'dB'), R`\(10\log_{10}${f}=10\times${k}=${db}\), so ${gain ? `+${db}` : `−${db}`} dB.`, { form, ratio: gain ? f : 1 / f });
                    }
                    const a = rng.int(0, 2), b = rng.int(1, 4), db = 10 * a + 3 * b, f = 10 ** a * 2 ** b;
                    return mk(gain ? `Using 3 dB ≈ ×2 and 10 dB = ×10, about how many times stronger does a gain of ${db} dB make a signal?` : `Using 3 dB ≈ ×2 and 10 dB = ×10: a signal loses ${db} dB. Its power is divided by about what number?`,
                        WL.ans(f, '', 0.015), R`\(${db}=${[...Array(a).fill('10'), ...Array(b).fill('3')].join('+')}\), so the factor is \(${[...Array(a).fill('10'), ...Array(b).fill('2')].join(R`\times`)}=${f}\).`, { form, db: gain ? db : -db, approx: true });
                },
            },
            {
                id: 'dbm-easy', name: 'dBm and milliwatts', level: 1,
                gen(rng) {
                    const TAB = [[30, 1, 'W'], [20, 100, 'mW'], [10, 10, 'mW'], [0, 1, 'mW'], [-10, 0.1, 'mW'], [-20, 10, 'µW'], [-30, 1, 'µW'], [-40, 100, 'nW'], [-50, 10, 'nW'], [-60, 1, 'nW'], [-70, 100, 'pW'], [-80, 10, 'pW'], [-90, 1, 'pW'],
                        [23, 200, 'mW'], [13, 20, 'mW'], [3, 2, 'mW'], [17, 50, 'mW'], [27, 500, 'mW'], [33, 2, 'W'], [-3, 0.5, 'mW'], [-57, 2, 'nW'], [-63, 0.5, 'nW'], [-87, 2, 'pW'], [7, 5, 'mW'], [-27, 2, 'µW'], [-33, 0.5, 'µW']];
                    const [d, p, u] = rng.pick(TAB), exact = d % 10 === 0;
                    const hint = exact ? '' : ' Use 3 dB ≈ ×2.';
                    const ctx = rng.pick(['A signal', 'A transmitter', 'A received signal', 'A radio', 'A beacon']);
                    if (rng.bool()) return mk(`${ctx} has a power of ${d < 0 ? '−' + -d : d} dBm. What is the power in ${u}?${hint}`, exact ? CA.num(p, u) : WL.ans(p, u, 0.015),
                        `0 dBm = 1 mW and each 10 dB is ×10${exact ? '' : ', each 3 dB about ×2'}: ${d < 0 ? '−' + -d : d} dBm ≈ ${p} ${u}.`, { d, p, u });
                    return mk(`${ctx} has a power of ${p} ${u}. What is it in dBm?${hint}`, CA.num(d, 'dBm', { tol: exact ? 1e-6 : 0.15 }),
                        `Count from 1 mW = 0 dBm: each ×10 is +10 dB${exact ? '' : ' and each ×2 is +3 dB'} (each ÷10 is −10 dB${exact ? '' : ', each ÷2 is −3 dB'}). ${p} ${u} is ${d < 0 ? '−' + -d : d} dBm.`, { d, p, u });
                },
            },
            {
                id: 'inverse-square', name: 'Inverse-square law', level: 1,
                gen(rng) {
                    const k = rng.pick([2, 3, 4, 5, 10]), d1 = rng.pick([1, 2, 3, 5, 10, 20, 50]), u = rng.pick(['nW', 'µW', 'pW']);
                    const farther = rng.bool(0.6), P2 = rng.int(1, 12), P1 = farther ? P2 * k * k : P2;
                    const ctx = rng.pick(['a Wi-Fi router', 'a radio beacon', 'a phone tower', 'a walkie-talkie', 'a drone controller']);
                    if (farther) return mk(`In open space, a receiver ${d1} m from ${ctx} picks up ${P1} ${u}. How much power would it pick up at ${d1 * k} m?`,
                        CA.num(P2, u), R`${k} times as far → \(\frac1{${k}^2}=\frac1{${k * k}}\) of the power: \(${P1}\div${k * k}=${P2}\) ${u}.`, { d1, d2: d1 * k, P1, u });
                    return mk(`In open space, a receiver ${d1 * k} m from ${ctx} picks up ${P1} ${u}. How much power would it pick up at ${d1} m?`,
                        CA.num(P1 * k * k, u), R`${k} times closer → \(${k}^2=${k * k}\) times the power: \(${P1}\times${k * k}=${P1 * k * k}\) ${u}.`, { d1: d1 * k, d2: d1, P1, u });
                },
            },
            {
                id: 'concepts', name: 'Decibels and signals: ideas', level: 1,
                gen(rng) {
                    const c = rng.pick(CONCEPTS);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `Answer: ${c.a}.`, { c: c.q });
                },
            },
            {
                id: 'snr-simple', name: 'Signal-to-noise ratio', level: 1,
                gen(rng) {
                    const S = -rng.int(40, 85), N = -rng.int(88, 105), snr = S - N, form = rng.int(0, 2);
                    const ctx = rng.pick(['A phone', 'A laptop', 'A Wi-Fi camera', 'A smart speaker', 'A tablet']);
                    if (form === 0) return mk(`${ctx} receives a signal of ${sgn(S)} dBm. The noise floor is ${sgn(N)} dBm. What is the SNR in dB?`, CA.num(snr, 'dB'),
                        R`SNR \(=${tsgn(S)}-(${tsgn(N)})=${snr}\) dB.`, { S, N, ask: 'snr' });
                    if (form === 1) return mk(`The noise floor in a channel is ${sgn(N)} dBm. A link needs an SNR of ${snr} dB. What is the weakest signal (in dBm) that will work?`, CA.num(S, 'dBm'),
                        R`Signal \(=\) noise \(+\) SNR \(=${tsgn(N)}+${snr}=${tsgn(S)}\) dBm.`, { S, N, ask: 'S' });
                    return mk(`${ctx} receives ${sgn(S)} dBm with an SNR of ${snr} dB. What is the noise floor in dBm?`, CA.num(N, 'dBm'),
                        R`Noise \(=\) signal \(-\) SNR \(=${tsgn(S)}-${snr}=${tsgn(N)}\) dBm.`, { S, N, ask: 'N' });
                },
            },
            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'db-calc', name: 'Decibels with a calculator', level: 2,
                gen(rng) {
                    if (rng.bool()) {
                        const r = rng.pick([1.5, 2.5, 3, 5, 6, 8, 12, 15, 25, 40, 60, 80, 150, 250, 400, 600, 800, 1500, 2500, 5000]), gain = rng.bool();
                        const db = (gain ? 1 : -1) * 10 * lg(r);
                        return mk(gain ? `An amplifier makes the power ${r} times as big. What is its gain in dB, to 1 decimal place?` : `A wall lets through only 1/${r} of the power that hits it. What is the change in dB, to 1 decimal place? (Negative for a loss.)`,
                            dbAns(db, 'dB'), R`\(10\log_{10}${gain ? r : R`\frac1{${r}}`}=${gain ? '' : '-'}10\times${fmt(CA.round(lg(r), 4))}\approx${f1(db)}\) dB.`, { ratio: gain ? r : 1 / r, ask: 'db' });
                    }
                    let d; do { d = rng.int(1, 39); } while (d % 10 === 0 || d % 3 === 0);
                    const f = 10 ** (d / 10), gain = rng.bool();
                    return mk(gain ? `A gain of ${d} dB multiplies the power by what factor? Give 3 significant figures.` : `A loss of ${d} dB divides the power by what number? Give 3 significant figures.`,
                        WL.ans(sig3(f), '', 0.01), R`\(10^{${d}/10}=10^{${fmt(d / 10)}}\approx${fmt(sig3(f))}\).`, { db: gain ? d : -d, ask: 'factor' });
                },
            },
            {
                id: 'dbm-convert', name: 'Converting dBm and power', level: 2,
                gen(rng) {
                    if (rng.bool()) {
                        let d; do { d = rng.int(-89, 36); } while (d % 10 === 0 || Math.abs(d % 10) === 3 || Math.abs(d % 10) === 7);
                        const mW = 10 ** (d / 10), [u, f] = unitFor(mW), v = sig3(mW / f);
                        return mk(`Convert ${sgn(d)} dBm to ${u}. Give 3 significant figures.`, WL.ans(v, u, 0.01),
                            R`\(10^{${d}/10}=10^{${fmt(d / 10)}}\) mW \(\approx ${fmt(v)}\) ${u}.`, { d, u, ask: 'power' });
                    }
                    const [u, f] = rng.pick(UNITS.slice(0, 5)), p = rng.pick([1.5, 2.5, 4, 6, 8, 12, 15, 25, 40, 60, 75, 150, 250, 400, 600, 750]);
                    if (u === 'W' && p > 10) return this.gen(rng);
                    const d = 10 * lg(p * f);
                    const ctx = rng.pick(['A transmitter puts out', 'A received signal measures', 'A Bluetooth chip sends', 'A sensor picks up', 'A walkie-talkie sends']);
                    return mk(`${ctx} ${p} ${u}. What is that in dBm, to 1 decimal place?`, dbAns(d, 'dBm'),
                        R`${p} ${u} \(=${p}\times10^{${Math.round(lg(f))}}\) mW, so \(10\log_{10}${p}+10\times(${Math.round(lg(f))})\approx${fmt(CA.round(10 * lg(p), 2))}${Math.round(lg(f)) < 0 ? '-' : '+'}${Math.abs(10 * Math.round(lg(f)))}\approx${f1(d)}\) dBm.`, { p, u, ask: 'dbm' });
                },
            },
            {
                id: 'gain-chain', name: 'Chains of gains and losses', level: 2,
                gen(rng) {
                    const STAGES = [['an amplifier with a gain of', 1, [10, 30]], ['a cable with a loss of', -1, [1, 8]], ['an antenna with a gain of', 1, [2, 15]], ['a connector with a loss of', -1, [1, 2]], ['a filter with a loss of', -1, [1, 4]], ['a splitter with a loss of', -1, [3, 7]]];
                    const tx = rng.int(-10, 30), n = rng.int(3, 4), st = rng.sample(STAGES, n).map(([w, s, [a, b]]) => [w, s * rng.int(a, b)]);
                    const out = tx + st.reduce((s, x) => s + x[1], 0);
                    const list = st.map(([w, v]) => `${w} ${Math.abs(v)} dB`).join(', then ');
                    if (rng.bool(0.7)) return mk(`A ${sgn(tx)} dBm signal passes through ${list}. What is the power at the end, in dBm?`, CA.num(out, 'dBm'),
                        R`Add gains, subtract losses: \(${tsgn(tx)}${st.map(x => (x[1] < 0 ? '-' : '+') + Math.abs(x[1])).join('')}=${tsgn(out)}\) dBm.`, { tx, st: st.map(x => x[1]), ask: 'out' });
                    const total = out - tx;
                    return mk(`A signal passes through ${list}. What is the total gain in dB? (Negative if it is an overall loss.)`, CA.num(total, 'dB'),
                        R`\(${st.map((x, i) => (x[1] < 0 ? '-' : i ? '+' : '') + Math.abs(x[1])).join('')}=${tsgn(total)}\) dB.`, { st: st.map(x => x[1]), ask: 'total' });
                },
            },
            {
                id: 'distance-db', name: 'Distance and decibels', level: 2,
                gen(rng) {
                    const P1 = -rng.int(30, 70), d1 = rng.pick([2, 5, 10, 20, 50, 100]), form = rng.int(0, 2);
                    let k, ch, note;
                    if (form === 0) { const n = rng.int(1, 4); k = 2 ** n; ch = 6 * n; note = `use 6 dB per doubling of distance`; }
                    else if (form === 1) { k = rng.pick([10, 100]); ch = 20 * lg(k); note = `use 20 dB per tenfold distance`; }
                    else { k = rng.pick([1.5, 2.5, 3, 5, 6, 7]); ch = 20 * lg(k); note = `round to 1 decimal place`; }
                    const closer = rng.bool(0.3), d2 = closer ? d1 / k : d1 * k;
                    if (!Number.isInteger(d2 * 10)) return this.gen(rng);
                    const P2 = closer ? P1 + ch : P1 - ch;
                    const ctx = rng.pick(['a laptop', 'a phone', 'a sensor', 'a drone', 'a camera']);
                    return mk(`In free space, ${ctx} ${d1} m from a transmitter receives ${sgn(P1)} dBm. What does it receive at ${fmt(d2)} m? (Inverse-square law; ${note}.)`,
                        form === 2 ? dbAns(P2, 'dBm') : CA.num(P2, 'dBm', { tol: form === 0 ? 0.15 : 1e-6 }),
                        R`The distance changes by a factor of ${fmt(k)}: \(20\log_{10}${fmt(k)}${form === 2 ? R`\approx${f1(ch)}` : `=${fmt(ch)}`}\) dB ${closer ? 'more' : 'less'}. \(${tsgn(P1)}${closer ? '+' : '-'}${form === 2 ? f1(ch) : fmt(ch)}=${form === 2 ? f1(P2) : tsgn(P2)}\) dBm.`,
                        { P1, d1, d2, form });
                },
            },
            {
                id: 'fspl', name: 'Free-space path loss', level: 2,
                gen(rng) {
                    const CASES = [
                        () => { const f = rng.pick([2412, 2437, 2462, 5180, 5500, 5745]), d = rng.pick([10, 20, 30, 50, 80, 100, 150]); return { f, dkm: d / 1000, words: `a Wi-Fi link at ${f} MHz over ${d} m` }; },
                        () => { const f = rng.pick([700, 850, 1900, 2600, 3500]), d = rng.pick([0.5, 1, 2, 3, 5, 8, 10]); return { f, dkm: d, words: `a cell tower and a phone ${d} km away at ${f} MHz` }; },
                        () => { const f = rng.pick([88.5, 94.7, 101.1, 105.3]), d = rng.pick([10, 20, 40, 60]); return { f, dkm: d, words: `an FM station at ${f} MHz and a car radio ${d} km away` }; },
                        () => { const f = rng.pick([2402, 2440, 2480]), d = rng.pick([1, 2, 5, 10]); return { f, dkm: d / 1000, words: `a Bluetooth headset ${d} m from a phone at ${f} MHz` }; },
                        () => ({ f: 1575.42, dkm: rng.pick([20200, 22000, 25000]), words: null }),
                    ];
                    const c = rng.pick(CASES)();
                    const L = fspl(c.dkm, c.f);
                    const words = c.words || `a GPS satellite ${c.dkm.toLocaleString('en-US')} km away and a receiver, at 1575.42 MHz`;
                    return mk(R`Use \(\text{FSPL}=20\log_{10}(d_{\text{km}})+20\log_{10}(f_{\text{MHz}})+32.44\) to find the free-space path loss between ${words}. Round to 1 decimal place.`,
                        dbAns(L, 'dB', 0.15),
                        R`\(d=${fmt(c.dkm)}\) km: \(20\log_{10}${fmt(c.dkm)}=${fmt(CA.round(20 * lg(c.dkm), 2))}\); \(20\log_{10}${c.f}=${fmt(CA.round(20 * lg(c.f), 2))}\). Sum with 32.44: \(\approx${f1(L)}\) dB.`, { f: c.f, dkm: c.dkm });
                },
            },
            {
                id: 'link-budget', name: 'Link budget: received power', level: 2,
                gen(rng) {
                    const C = rng.pick([
                        { a: 'A Wi-Fi router', b: 'a laptop', tx: [15, 23], gt: [2, 5], gr: [0, 3], pl: [55, 80] },
                        { a: 'A cell tower', b: 'a phone', tx: [40, 46], gt: [14, 18], gr: [0, 2], pl: [110, 140] },
                        { a: 'A drone controller', b: 'the drone', tx: [17, 27], gt: [2, 6], gr: [2, 5], pl: [80, 105] },
                        { a: 'A weather station', b: 'its base unit', tx: [0, 14], gt: [0, 3], gr: [0, 3], pl: [60, 90] },
                        { a: 'A rooftop link antenna', b: 'a second building', tx: [20, 27], gt: [15, 25], gr: [15, 25], pl: [100, 125] },
                    ]);
                    const tx = rng.int(...C.tx), gt = rng.int(...C.gt), gr = rng.int(...C.gr), pl = rng.int(...C.pl);
                    const WALLS = [['a drywall wall', 4], ['a brick wall', 8], ['a concrete wall', 12], ['a floor', 13], ['a window', 3], ['a wooden door', 3]];
                    const ws = C.a.includes('tower') || C.a.includes('rooftop') || C.a.includes('drone') ? [] : rng.sample(WALLS, rng.int(0, 2));
                    const wl = ws.reduce((s, w) => s + w[1], 0), rx = tx + gt + gr - pl - wl;
                    const wtxt = ws.length ? ` The signal also passes through ${ws.map(w => `${w[0]} (${w[1]} dB)`).join(' and ')}.` : '';
                    return mk(`${C.a} transmits ${tx} dBm through an antenna with ${gt} dB of gain. ${cap(C.b)} has an antenna gain of ${gr} dB. The path loss is ${pl} dB.${wtxt} What power does ${C.b} receive, in dBm?`,
                        CA.num(rx, 'dBm'), R`\(${tx}+${gt}+${gr}-${pl}${ws.map(w => '-' + w[1]).join('')}=${tsgn(rx)}\) dBm.`, { tx, gt, gr, pl, walls: ws.map(w => w[1]) });
                },
            },
            {
                id: 'link-works', name: 'Will the link work?', level: 2,
                gen(rng) {
                    const tx = rng.int(10, 23), gt = rng.int(0, 6), gr = rng.int(0, 4), pl = rng.int(70, 100), wall = rng.pick([0, 3, 5, 8, 12, 15]), sens = -rng.pick([70, 75, 82, 85, 90, 94]);
                    const rx = tx + gt + gr - pl - wall, M = rx - sens;
                    if (M === 0) return this.gen(rng);
                    const say = x => (x > 0 ? `Yes: it arrives ${x} dB above the sensitivity.` : x < 0 ? `No: it arrives ${-x} dB below the sensitivity.` : 'Only just: it arrives exactly at the sensitivity.');
                    const mistakes = [-M, M - 2 * (gt + gr), M + 2 * wall, rx + sens, M - gt - gr];   // sign slip, gains subtracted, wall added, forgot the minus, gains left out
                    const wrong = [...new Set(mistakes.map(say))].filter(s => s !== say(M));
                    if (wrong.length < 2) wrong.push(say(M + 10), say(M - 10));
                    return mk(`A ${tx} dBm transmitter uses a ${gt} dB antenna; the receiver's antenna gives ${gr} dB. The path loss is ${pl} dB${wall ? ` and a wall adds ${wall} dB more` : ''}. The receiver's sensitivity is ${sgn(sens)} dBm. Will the link work?`,
                        CA.mc(rng, say(M), wrong), R`Received \(=${tx}+${gt}+${gr}-${pl}${wall ? '-' + wall : ''}=${tsgn(rx)}\) dBm. Margin \(=${tsgn(rx)}-(${tsgn(sens)})=${tsgn(M)}\) dB, so ${M > 0 ? 'it works' : 'it fails'}.`, { tx, gt, gr, pl, wall, sens });
                },
            },
            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'shannon', name: 'Shannon capacity', level: 3,
                gen(rng) {
                    const form = rng.int(0, 3), B = rng.pick([1, 2, 5, 10, 20, 40, 80, 100, 160]);
                    if (form === 0) {
                        const k = rng.int(1, 10), snr = 2 ** k - 1;
                        return mk(R`A channel is ${B} MHz wide and its signal-to-noise ratio is ${snr} (as a ratio, not in dB). Use \(C=B\log_2(1+\text{SNR})\) to find its capacity in Mbps.`,
                            CA.num(B * k, 'Mbps'), R`\(\log_2(1+${snr})=\log_2 ${snr + 1}=${k}\), so \(C=${B}\times${k}=${B * k}\) Mbps.`, { form, B, snr });
                    }
                    if (form === 1) {
                        const db = rng.pick([0, 10, 20, 30, 40]), ratio = 10 ** (db / 10), C = B * Math.log2(1 + ratio);
                        return mk(R`A ${B} MHz channel has an SNR of ${db} dB. Find its Shannon capacity \(C=B\log_2(1+\text{SNR})\) in Mbps, to 3 significant figures.`,
                            WL.ans(sig3(C), 'Mbps', 0.01), R`${db} dB is a ratio of \(10^{${db}/10}=${ratio}\). \(\log_2(${1 + ratio})\approx${fmt(CA.round(Math.log2(1 + ratio), 3))}\), so \(C\approx${B}\times${fmt(CA.round(Math.log2(1 + ratio), 3))}\approx${fmt(sig3(C))}\) Mbps.`, { form, B, db });
                    }
                    if (form === 2) {
                        const k = rng.int(2, 10), C = B * k;
                        return mk(R`Engineers want ${C} Mbps through a ${B} MHz channel. Using \(C=B\log_2(1+\text{SNR})\), what is the smallest SNR they need, as a ratio (not dB)?`,
                            CA.num(2 ** k - 1), R`\(\log_2(1+\text{SNR})=${C}\div${B}=${k}\), so \(1+\text{SNR}=2^{${k}}=${2 ** k}\) and SNR \(=${2 ** k - 1}\).`, { form, B, C });
                    }
                    const k = rng.int(1, 10), snr = 2 ** k - 1, C = B * k * rng.pick([2, 3, 4]);
                    return mk(R`A link has an SNR of ${snr} (as a ratio). How wide a channel, in MHz, does it need to reach a Shannon capacity of ${C} Mbps? Use \(C=B\log_2(1+\text{SNR})\).`,
                        CA.num(C / k, 'MHz'), R`\(\log_2(${snr + 1})=${k}\), so \(B=${C}\div${k}=${fmt(C / k)}\) MHz.`, { form, snr, C });
                },
            },
            {
                id: 'full-link', name: 'Path loss + link budget', level: 3,
                gen(rng) {
                    const S = rng.pick([
                        { a: 'A Wi-Fi access point', b: 'a phone', f: [2412, 2437, 2462, 5180, 5500], d: [0.01, 0.02, 0.03, 0.05], tx: [17, 23], g: [2, 5], walls: true },
                        { a: 'A cell tower', b: 'a phone', f: [700, 850, 1900], d: [1, 2, 4, 6], tx: [43, 46], g: [15, 18], walls: false },
                        { a: 'A long-range sensor', b: 'its gateway', f: [915], d: [0.5, 1, 2, 5], tx: [14, 20], g: [0, 3], walls: false },
                    ]);
                    const f = rng.pick(S.f), d = rng.pick(S.d), tx = rng.int(...S.tx), g = rng.int(...S.g), wall = S.walls ? rng.pick([0, 4, 8, 12]) : 0;
                    const sens = S.a.includes('sensor') ? -rng.pick([120, 125, 130]) : -rng.pick([82, 90, 100, 105]);
                    const L = fspl(d, f), rx = tx + g - L - wall, M = rx - sens;
                    const dtxt = d < 1 ? `${CA.round(d * 1000, 0)} m` : `${d} km`;
                    return mk(R`${S.a} sends ${tx} dBm at ${f} MHz through an antenna with ${g} dB of gain to ${S.b} ${dtxt} away (receiving antenna gain 0 dB)${wall ? `, through a wall that costs ${wall} dB` : ''}. Assume free space otherwise: \(\text{FSPL}=20\log_{10}d_{\text{km}}+20\log_{10}f_{\text{MHz}}+32.44\). The receiver's sensitivity is ${sgn(sens)} dBm. What is the link margin in dB, to 1 decimal place? (Negative if the link fails.)`,
                        dbAns(M, 'dB', 0.15), R`FSPL \(\approx${fmt(CA.round(L, 2))}\) dB. Received \(=${tx}+${g}-${fmt(CA.round(L, 2))}${wall ? '-' + wall : ''}\approx${f1(rx)}\) dBm. Margin \(\approx${f1(rx)}-(${tsgn(sens)})\approx${f1(M)}\) dB.`, { tx, g, f, d, wall, sens });
                },
            },
            {
                id: 'max-distance', name: 'How far can the link reach?', level: 3,
                gen(rng) {
                    const form = rng.int(0, 3), d1 = rng.pick([5, 10, 15, 20, 25, 50, 100, 200]);
                    const ctx = rng.pick(['a Wi-Fi link', 'a walkie-talkie link', 'a drone link', 'a wireless doorbell', 'a sensor link']);
                    if (form === 0) {
                        const n = rng.int(1, 5), M = 6 * n;
                        return mk(`In open space, ${ctx} has a margin of ${M} dB at ${d1} m. Each doubling of distance costs 6 dB. What is the farthest distance (in m) at which it still works?`,
                            WL.ans(d1 * 2 ** n, 'm', 0.02), R`${M} dB \(=${n}\times6\) dB → ${n} doubling${n > 1 ? 's' : ''}: \(${d1}\times2^{${n}}=${d1 * 2 ** n}\) m.`, { form, d1, M });
                    }
                    if (form === 1) {
                        const n = rng.int(1, 2), M = 20 * n;
                        return mk(`In open space, ${ctx} has a margin of ${M} dB at ${d1} m. Each tenfold increase in distance costs 20 dB. What is the farthest distance (in m) at which it still works?`,
                            CA.num(d1 * 10 ** n, 'm'), R`${M} dB → ${n === 1 ? 'one tenfold step' : 'two tenfold steps'}: \(${d1}\times${10 ** n}=${d1 * 10 ** n}\) m.`, { form, d1, M });
                    }
                    if (form === 2) {
                        const n = rng.int(1, 4), w = rng.pick([3, 5, 8, 10, 12]), M = 6 * n + w;
                        return mk(`${cap(ctx)} has a margin of ${M} dB at ${d1} m. A new wall adds ${w} dB of loss. Using 6 dB per doubling of distance, what is the farthest distance (in m) it can now reach?`,
                            WL.ans(d1 * 2 ** n, 'm', 0.02), R`New margin \(=${M}-${w}=${6 * n}\) dB → ${n} doubling${n > 1 ? 's' : ''}: \(${d1}\times${2 ** n}=${d1 * 2 ** n}\) m.`, { form, d1, M, w });
                    }
                    const n = rng.int(1, 5), dmax = d1 * 2 ** n;
                    return mk(`In open space, ${ctx} just barely works (0 dB margin) at ${dmax} m. Using 6 dB per doubling of distance, what is its margin at ${d1} m?`,
                        CA.num(6 * n, 'dB', { tol: 0.15 }), R`\(${dmax}\div${d1}=${2 ** n}=2^{${n}}\): ${n} doubling${n > 1 ? 's' : ''} closer, so \(${n}\times6=${6 * n}\) dB.`, { form, d1, dmax });
                },
            },
        ],

        assignment: [
            ['db-facts', 4], ['dbm-easy', 3], ['inverse-square', 3], ['concepts', 3], ['snr-simple', 2],
            ['db-calc', 3], ['dbm-convert', 3], ['gain-chain', 3], ['distance-db', 3], ['fspl', 3], ['link-budget', 4], ['link-works', 4],
            ['shannon', 4], ['full-link', 4], ['max-distance', 4],
        ],
    });
})();
