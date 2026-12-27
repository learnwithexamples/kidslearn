/* Wireless Communications · Lesson 7: Digital Modulation — Sending Bits by Radio */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, WL = CA.wl;
    const { INK, ACCENT, DARK, FILL } = F.colors;
    const fr = (n, d) => CA.tex.frac(n, d);
    const log2 = M => Math.round(Math.log2(M));
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const bitsStr = (rng, n) => Array.from({ length: n }, () => (rng.bool() ? '1' : '0')).join('');
    const ones = s => s.split('').filter(c => c === '1').length;
    const flip = (s, i) => s.slice(0, i) + (s[i] === '1' ? '0' : '1') + s.slice(i + 1);
    const gray = (k, w) => (k ^ (k >> 1)).toString(2).padStart(w, '0');
    const fmt = x => String(CA.round(x, 4));
    /** "= x" when x is (nearly) a short decimal, otherwise "≈ x" rounded to 2 places — for TeX. */
    const eq = x => (Math.abs(x - CA.round(x, 2)) < 1e-9 ? `=${CA.round(x, 2)}` : R`\approx${CA.round(x, 2)}`);

    // ── Modulation schemes ───────────────────────────────────────────────
    const SCHEMES = [
        { name: 'BPSK', M: 2 }, { name: 'QPSK', M: 4 }, { name: '8-PSK', M: 8 }, { name: '16-QAM', M: 16 },
        { name: '32-QAM', M: 32 }, { name: '64-QAM', M: 64 }, { name: '256-QAM', M: 256 }, { name: '1024-QAM', M: 1024 },
        { name: '4096-QAM', M: 4096 }, { name: '4-FSK', M: 4 }, { name: '2-FSK', M: 2 }, { name: '4-ASK', M: 4 },
    ];
    const MAIN = SCHEMES.filter(s => ['BPSK', 'QPSK', '8-PSK', '16-QAM', '64-QAM', '256-QAM', '1024-QAM'].includes(s.name));
    const DEVICES = ['a satellite modem', 'a Wi-Fi radio', 'a cable modem', 'a drone’s video link', 'a weather buoy', 'a microwave link between two towers', 'a ham radio data modem', 'a 5G base station', 'a smart meter', 'a space probe'];

    // ── Figures ──────────────────────────────────────────────────────────
    /** A digital-modulation waveform; with `slots`, draws dashed symbol boundaries even when the bits are hidden. */
    function dwave(kind, bits, opt = {}) {
        const n = bits.length, w = opt.w || 290, h = opt.h || 104;
        const cycles = kind === 'fsk' ? 1.875 * n : 2 * n;
        let svg = WL.wave({ kind, bits, cycles, w, h, showBits: opt.showBits !== false });
        if (opt.showBits === false) {
            const x0 = 8, x1 = w - 8;
            let s = '';
            for (let k = 1; k < n; k++) { const x = x0 + (x1 - x0) * k / n; s += F.line(x, 4, x, h - 4, { stroke: '#a0aec0', width: 1, dash: '3 3' }); }
            svg = svg.replace(/<\/svg>$/, s + '</svg>');
        }
        return svg;
    }

    /** Dot positions for a constellation, centered on 0 with unit spacing. */
    function points(kind) {
        if (kind === 'bpsk') return [[-1, 0], [1, 0]];
        if (kind === '4ask') return [[-3, 0], [-1, 0], [1, 0], [3, 0]];
        if (kind === '8psk') return Array.from({ length: 8 }, (_, k) => [2.2 * Math.cos(k * Math.PI / 4), 2.2 * Math.sin(k * Math.PI / 4)]);
        const n = { qpsk: 2, '16qam': 4, '64qam': 8 }[kind];
        const pts = [];
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) pts.push([2 * i - (n - 1), 2 * j - (n - 1)]);
        return pts;
    }
    const KIND_M = { bpsk: 2, '4ask': 4, qpsk: 4, '8psk': 8, '16qam': 16, '64qam': 64 };
    const KIND_NAME = { bpsk: 'BPSK', '4ask': '4-ASK', qpsk: 'QPSK', '8psk': '8-PSK', '16qam': '16-QAM', '64qam': '64-QAM' };

    /** An unlabeled constellation diagram; `noise` scatters received points around each dot. */
    function constel(kind, opt = {}) {
        const W = 200, H = 180, cx = W / 2, cy = H / 2 + 2;
        const pts = points(kind), span = Math.max(...pts.map(p => Math.max(Math.abs(p[0]), Math.abs(p[1]))));
        const s = Math.min(68 / span, 40);
        let body = F.line(14, cy, W - 14, cy, { stroke: '#a0aec0', width: 1 }) + F.line(cx, 10, cx, H - 8, { stroke: '#a0aec0', width: 1 });
        body += F.text(W - 12, cy - 5, 'I', { anchor: 'end', size: 11, fill: '#4a5568', italic: true }) + F.text(cx + 6, 18, 'Q', { anchor: 'start', size: 11, fill: '#4a5568', italic: true });
        if (kind === '8psk') body += F.circle(cx, cy, 2.2 * s, { stroke: '#cbd5e0', width: 1, dash: '3 3' });
        const nr = opt.noise ? CA.rng(opt.seed || 11) : null;
        pts.forEach(([x, y]) => {
            if (nr) for (let k = 0; k < 9; k++) {
                const g = () => (nr.int(0, 1000) + nr.int(0, 1000) + nr.int(0, 1000) - 1500) / 1500;
                body += F.dot(cx + s * (x + opt.noise * g()), cy - s * (y + opt.noise * g()), { r: 1.4, fill: '#a0aec0' });
            }
            body += F.dot(cx + s * x, cy - s * y, { r: kind === '64qam' ? 3 : 4.5, fill: DARK });
        });
        return F.svg(W, H, body, { label: `${KIND_NAME[kind]} constellation` });
    }

    /**
     * A square QAM grid (n × n) with Gray-coded column labels on top and row labels on the left.
     * hi = [col, row] (row 0 at the bottom) is ringed. Returns { svg, bits(col,row) }.
     */
    function qamLabeled(n, hi, opt = {}) {
        const k = log2(n), s = { 2: 70, 4: 40, 8: 21 }[n], left = n === 8 ? 40 : 34, top = 30;
        const W = left + s * (n - 1) + 30, H = top + s * (n - 1) + 26;
        const colLab = Array.from({ length: n }, (_, i) => gray(opt.revCol ? n - 1 - i : i, k));
        const rowLab = Array.from({ length: n }, (_, j) => gray(opt.revRow ? n - 1 - j : j, k));
        const X = i => left + 10 + s * i, Y = j => top + 6 + s * (n - 1 - j);
        let body = F.line(left - 4, Y(0) + s * (n - 1) / 2, X(n - 1) + 16, Y(0) + s * (n - 1) / 2, { stroke: '#cbd5e0', width: 1 });
        body += F.line(X(0) + s * (n - 1) / 2, top - 4, X(0) + s * (n - 1) / 2, Y(0) + 14, { stroke: '#cbd5e0', width: 1 });
        const fs = n === 8 ? 9 : 11;
        for (let i = 0; i < n; i++) body += F.text(X(i), top - 10, colLab[i], { anchor: 'middle', size: fs, fill: ACCENT, bold: true });
        for (let j = 0; j < n; j++) body += F.text(left - 6, Y(j) + 4, rowLab[j], { anchor: 'end', size: fs, fill: ACCENT, bold: true });
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
            const isHi = i === hi[0] && j === hi[1];
            body += F.dot(X(i), Y(j), { r: isHi ? (n === 8 ? 4 : 5.5) : (n === 8 ? 2.6 : 4), fill: isHi ? ACCENT : DARK });
            if (isHi) body += F.circle(X(i), Y(j), n === 8 ? 8 : 11, { stroke: ACCENT, width: 2 });
        }
        return { svg: F.svg(W, H, body, { label: `${n * n}-point constellation with labels` }), bits: (i, j) => colLab[i] + rowLab[j], colLab, rowLab };
    }

    /** A 4 × 4 block of data bits with a parity bit after each row and a parity row underneath. */
    function parityGrid(g) {
        const c = 30, x0 = 46, y0 = 26;
        let body = '';
        for (let r = 0; r < 5; r++) for (let k = 0; k < 5; k++) {
            const par = r === 4 || k === 4;
            body += F.rect(x0 + k * c, y0 + r * c, c, c, { fill: par ? '#fde8d7' : '#ffffff', stroke: INK, width: 1 });
            body += F.text(x0 + k * c + c / 2, y0 + r * c + c / 2 + 5, g[r][k], { anchor: 'middle', size: 14, bold: !par });
        }
        for (let k = 0; k < 5; k++) body += F.text(x0 + k * c + c / 2, y0 - 8, k < 4 ? `c${k + 1}` : 'P', { anchor: 'middle', size: 11, fill: '#4a5568' });
        for (let r = 0; r < 5; r++) body += F.text(x0 - 8, y0 + r * c + c / 2 + 4, r < 4 ? `row ${r + 1}` : 'P', { anchor: 'end', size: 11, fill: '#4a5568' });
        return F.svg(x0 + 5 * c + 12, y0 + 5 * c + 8, body, { label: 'two-dimensional parity block' });
    }

    // ── Conceptual question pool ─────────────────────────────────────────
    const CONCEPTS = [
        { q: 'In amplitude-shift keying (ASK), what does the transmitter change to show a 1 or a 0?', a: 'the amplitude (height) of the carrier', w: ['the frequency of the carrier', 'the phase of the carrier', 'the length of the antenna'] },
        { q: 'In frequency-shift keying (FSK), what does the transmitter change to show a 1 or a 0?', a: 'the frequency of the carrier', w: ['the amplitude (height) of the carrier', 'the phase of the carrier', 'the speed of the radio wave'] },
        { q: 'In phase-shift keying (PSK), what does the transmitter change to show a 1 or a 0?', a: 'the phase: where in its cycle the wave starts', w: ['the amplitude (height) of the carrier', 'the frequency of the carrier', 'the speed of the radio wave'] },
        { q: 'In digital modulation, what is a <em>symbol</em>?', a: 'one short slice of signal, held for a fixed time, that stands for one or more bits', w: ['always exactly one bit', 'one letter of the alphabet', 'the logo printed on the router'] },
        { q: 'Why can a digital radio signal survive noise better than an analog one?', a: 'the receiver only has to decide which of a few allowed symbols was sent, so small errors are ignored', w: ['digital radio waves travel faster than analog ones', 'noise cannot affect a digital signal at all', 'digital signals do not need a carrier wave'] },
        { q: 'What does a dot on a constellation diagram stand for?', a: 'one allowed symbol: a particular amplitude and phase', w: ['one cell tower', 'one bit of the file, in order', 'one star used for navigation'] },
        { q: 'On a constellation diagram, what does the distance of a dot from the center show?', a: 'the amplitude of that symbol', w: ['the frequency of that symbol', 'how many bits have been sent', 'how far away the transmitter is'] },
        { q: 'On a constellation diagram, what does the angle of a dot (measured around the center) show?', a: 'the phase of that symbol', w: ['the amplitude of that symbol', 'the frequency of that symbol', 'the direction of the antenna'] },
        { q: 'Why doesn’t every radio use 1024-QAM all the time?', a: 'its dots are packed so close that a little noise makes the receiver pick the wrong symbol', w: ['it is illegal to use outside a laboratory', 'it is slower than QPSK', 'it only works with AM radio stations'] },
        { q: 'What can a single parity bit do?', a: 'detect that one bit (or any odd number of bits) has flipped', w: ['find and fix any number of flipped bits', 'detect every possible error', 'make the radio signal stronger'] },
        { q: 'What happens in a <em>retransmission</em>?', a: 'the receiver finds an error and the packet is sent again', w: ['the signal is sent on two antennas at once', 'the receiver repairs the error with no extra data', 'the transmitter doubles its power'] },
        { q: 'A link uses an error-correcting code with code rate 3/4. What does that mean?', a: 'of every 4 bits sent, 3 are data and 1 is an extra check bit', w: ['3 out of 4 packets arrive safely', 'the signal uses 3/4 of the band', 'the data travel at 3/4 of the speed of light'] },
        { q: 'You walk away from your Wi-Fi router and the signal gets weaker. What does Wi-Fi usually do?', a: 'switch to a simpler modulation with fewer bits per symbol, so it is slower but still reliable', w: ['switch to a denser modulation to make up for it', 'keep exactly the same data rate until it drops', 'switch to AM so the signal travels farther'] },
        { q: 'The symbol rate of a link is measured in baud. What is one baud?', a: 'one symbol per second', w: ['one bit per second', 'one cycle of the carrier per second', 'one byte per second'] },
        { q: 'What does an error-correcting code (forward error correction) let a receiver do?', a: 'fix some errors by itself, using extra bits added by the transmitter', w: ['stop noise from ever reaching the antenna', 'send each packet at twice the speed', 'avoid having to use a carrier wave'] },
        { q: 'Constellations are usually labeled with a Gray code, so neighboring dots differ in only one bit. Why?', a: 'mistaking a dot for its neighbor (the most likely error) then causes just one wrong bit', w: ['it makes the dots farther apart', 'it doubles the number of bits per symbol', 'it removes the need for a carrier'] },
        { q: 'Which scheme is the most robust against noise?', a: 'BPSK', w: ['16-QAM', '64-QAM', '256-QAM'] },
        { q: 'Which scheme sends the most bits in each symbol?', a: '256-QAM', w: ['BPSK', 'QPSK', '16-QAM'] },
        { q: 'Car key fobs and garage-door remotes often use on-off keying, the simplest kind of ASK. What does on-off keying do?', a: 'turns the carrier on for a 1 and off for a 0', w: ['shifts the carrier between two frequencies', 'flips the phase of the carrier for a 0', 'sends the bits as sound waves'] },
        { q: 'Bluetooth sends its basic data with a form of which modulation?', a: 'frequency-shift keying (FSK)', w: ['amplitude modulation (AM)', 'on-off keying', '1024-QAM'] },
        { q: 'GPS satellites send their basic navigation signal using which modulation?', a: 'phase-shift keying (BPSK)', w: ['frequency modulation (FM)', 'on-off keying', '256-QAM'] },
        { q: 'What is a checksum?', a: 'a number calculated from the data and sent with it, so the receiver can recalculate it and compare', w: ['a list of every bit sent', 'a stronger carrier wave', 'a password for the Wi-Fi network'] },
        { q: 'What does QAM (quadrature amplitude modulation) change to make its symbols?', a: 'both the amplitude and the phase', w: ['only the frequency', 'only the amplitude', 'the length of the antenna'] },
        { q: 'QPSK uses four symbols that all have the same amplitude. How are they told apart?', a: 'by their phase: four different starting points of the wave', w: ['by four different amplitudes', 'by four different frequencies', 'by four different antennas'] },
    ];

    CA.register({
        id: 7,

        tutorial: [
            {
                h: 'From sound waves to bits',
                html: R`
                <p>AM and FM radio (Lessons 5 and 6) carry a <em>smooth</em> signal: the shape of a sound wave. Almost every
                   modern radio system — Wi-Fi, Bluetooth, 4G and 5G phones, GPS, satellite TV, digital radio, even the key
                   fob that unlocks a car — carries something different: <strong>bits</strong>, a stream of 0s and 1s.</p>
                <p>Why switch to bits?</p>
                <ul>
                    <li><strong>Noise does not pile up.</strong> An AM receiver plays back the noise along with the music. A digital
                        receiver only has to decide "was that a 0 or a 1?" — a small wobble does not change its answer.</li>
                    <li><strong>Anything can be bits.</strong> Voice, video, photos, text messages and web pages all become 0s and 1s,
                        so one radio can carry them all.</li>
                    <li><strong>Errors can be caught and fixed.</strong> Extra check bits let the receiver notice — and often repair —
                        mistakes.</li>
                    <li><strong>Squeezing.</strong> Bits can be compressed and encrypted (scrambled so only the right receiver can read them).</li>
                </ul>
                <p>But a radio wave is still a smooth sine wave. To send bits, the transmitter changes one of the carrier's three
                   "knobs" in steps instead of smoothly. That is <strong>digital modulation</strong>, also called <strong>keying</strong>:</p>
                <table>
                    <tr><th>Knob</th><th>Analog (smooth)</th><th>Digital (in steps)</th></tr>
                    <tr><td>Amplitude (height)</td><td>AM</td><td>ASK — amplitude-shift keying</td></tr>
                    <tr><td>Frequency</td><td>FM</td><td>FSK — frequency-shift keying</td></tr>
                    <tr><td>Phase (where in its cycle the wave is)</td><td>PM</td><td>PSK — phase-shift keying</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> The carrier is the truck; the bits are the cargo. Digital modulation
                   is the rule for loading bits onto the truck by changing its amplitude, frequency or phase.</div>`,
            },
            {
                h: 'ASK, FSK and PSK',
                html: R`
                <p>Here are the same four bits, 1011, sent three ways. The dashed lines split time into equal <strong>slots</strong>,
                   one per bit.</p>
                ${F.row(F.cap(dwave('ask', '1011'), 'ASK: big wave = 1, small wave = 0'))}
                <p><strong>ASK</strong> sends a big wave for 1 and a small wave (or none) for 0. The simplest version,
                   <strong>on-off keying</strong>, just switches the carrier on and off — exactly what a telegraph operator did with
                   Morse code, and what many car key fobs and garage-door remotes still do. ASK is simple but easily fooled: noise and
                   fading also change the height of a wave.</p>
                ${F.row(F.cap(dwave('fsk', '1011'), 'FSK: fast wiggles = 1, slow wiggles = 0'))}
                <p><strong>FSK</strong> keeps the height steady and switches between two frequencies — like whistling a high note
                   for 1 and a low note for 0. Old dial-up modems literally whistled FSK tones down phone lines, and
                   <strong>Bluetooth</strong> uses a smooth form of FSK.</p>
                ${F.row(F.cap(dwave('psk', '1011'), 'PSK: the wave flips at each change of bit'))}
                <p><strong>PSK</strong> keeps both height and frequency the same and changes the <strong>phase</strong>: for a 0
                   the wave is flipped upside down (shifted by half a cycle, 180°). In the picture a 1 starts by rising and a 0 starts
                   by falling; watch the sudden jump where the bit changes. Two-phase PSK is called <strong>BPSK</strong> (binary PSK).
                   <strong>GPS</strong> satellites send their basic signal with BPSK, and Wi-Fi uses it for its slowest, toughest rate.</p>
                <div class="ca-tip"><strong>Reading a waveform.</strong> Look at one slot at a time. ASK: is the wave big or small?
                   FSK: are the wiggles crowded or spread out? PSK: does the slot start going up or going down?</div>
                <div class="ca-warn"><strong>The carrier never stops for FSK and PSK.</strong> Only ASK changes the height. If every
                   slot has the same height, it is FSK or PSK — count the wiggles to tell which.</div>`,
            },
            {
                h: 'Symbols: more than one bit at a time',
                html: R`
                <p>Each slot of signal is called a <strong>symbol</strong>. With two kinds of symbol (big/small, high/low, up/down)
                   each symbol carries 1 bit. But who says we only get two? Use <strong>four</strong> different phases and each symbol
                   can stand for one of the four pairs 00, 01, 10, 11 — <strong>2 bits per symbol</strong>. That is
                   <strong>QPSK</strong> (quadrature PSK).</p>
                <p>In general, a scheme with \(M\) different symbols carries</p>
                <div class="ca-formula">\[ \text{bits per symbol} = \log_2 M \qquad\text{(because } 2^{\text{bits}} = M\text{)} \]</div>
                <table>
                    <tr><th>Scheme</th><th>Symbols \(M\)</th><th>Bits per symbol</th><th>Because</th></tr>
                    <tr><td>BPSK</td><td>2</td><td>1</td><td>\(2^1=2\)</td></tr>
                    <tr><td>QPSK</td><td>4</td><td>2</td><td>\(2^2=4\)</td></tr>
                    <tr><td>8-PSK</td><td>8</td><td>3</td><td>\(2^3=8\)</td></tr>
                    <tr><td>16-QAM</td><td>16</td><td>4</td><td>\(2^4=16\)</td></tr>
                    <tr><td>64-QAM</td><td>64</td><td>6</td><td>\(2^6=64\)</td></tr>
                    <tr><td>256-QAM</td><td>256</td><td>8</td><td>\(2^8=256\)</td></tr>
                    <tr><td>1024-QAM</td><td>1024</td><td>10</td><td>\(2^{10}=1024\)</td></tr>
                </table>
                <p>Think of a flashlight signaling across a field. On/off gives 1 bit per flash. A flashlight with four colors gives
                   2 bits per flash; sixteen colors give 4 bits per flash. You still flash at the same speed, but each flash says more.</p>
                <div class="ca-warn"><strong>Doubling the symbols does not double the bits.</strong> Going from 16 to 32 symbols adds
                   only <em>one</em> bit (4 → 5). To double the bits per symbol from 4 to 8 you need \(2^8=256\) symbols, sixteen times
                   as many.</div>
                <p>The speed of the symbols is the <strong>symbol rate</strong>, measured in symbols per second, also called
                   <strong>baud</strong> (after Émile Baudot, a telegraph inventor). 1 kBd = 1000 symbols per second;
                   1 MBd = 1,000,000 symbols per second.</p>`,
            },
            {
                h: 'Constellation diagrams and QAM',
                html: R`
                <p>Engineers draw a scheme's symbols as dots on a <strong>constellation diagram</strong>. Each dot is one allowed
                   symbol. Its <strong>distance from the center is the amplitude</strong>, and its <strong>angle is the phase</strong>.
                   The axes are called I ("in-phase") and Q ("quadrature").</p>
                ${F.row(F.cap(constel('bpsk'), 'BPSK: 2 dots'), F.cap(constel('qpsk'), 'QPSK: 4 dots'))}
                ${F.row(F.cap(constel('8psk'), '8-PSK: 8 dots on a circle'), F.cap(constel('16qam'), '16-QAM: a 4 × 4 grid'))}
                <p>PSK dots all sit on one circle (same amplitude, different phases). Past about 8 phases the dots on the circle get
                   crowded, so engineers use the whole plane instead: <strong>QAM</strong> (quadrature amplitude modulation) changes
                   <em>both</em> amplitude and phase, and its dots make a square grid. 16-QAM is a 4 × 4 grid, 64-QAM is 8 × 8,
                   256-QAM is 16 × 16, 1024-QAM is 32 × 32.</p>
                <p>Every dot gets a label of bits. A neat trick is to label the columns and the rows with a <strong>Gray code</strong>
                   (00, 01, 11, 10), in which neighbors differ in just one bit:</p>
                ${F.row(F.cap(qamLabeled(4, [2, 3]).svg, 'ringed dot = column 11, row 10 → 1110'))}
                <p>Read the column label, then the row label. The ringed dot is <strong>1110</strong>. If noise makes the receiver
                   pick a neighbor by mistake, only one bit comes out wrong.</p>
                <div class="ca-key"><strong>Key idea.</strong> More dots = more bits per symbol = faster. But the dots must fit in the
                   same space (the transmitter's power is limited), so more dots means dots closer together.</div>`,
            },
            {
                h: 'Why dense constellations need a clean signal',
                html: R`
                <p>A real receiver never sees perfect dots. Noise jiggles every received symbol a little, so each dot becomes a fuzzy
                   cloud. The receiver decides that the symbol was the nearest dot.</p>
                ${F.row(F.cap(constel('qpsk', { noise: 0.38, seed: 5 }), 'QPSK + noise: still clear'), F.cap(constel('16qam', { noise: 0.38, seed: 5 }), '16-QAM + the same noise: risky'))}
                <p>With the same noise, QPSK's clouds are far apart and every symbol is read correctly. In 16-QAM the clouds nearly
                   touch, and some symbols land closer to a neighbor's dot: errors. With 256-QAM or 1024-QAM you need a very strong,
                   very clean signal — which is why the top speeds only appear when you are near the router.</p>
                <p>So real systems <strong>change modulation on the fly</strong> (this is called <em>adaptive modulation</em>, or
                   choosing the <em>MCS</em>, modulation and coding scheme). The receiver keeps reporting how clean the signal is, and the
                   transmitter picks the densest constellation that still works:</p>
                <ul>
                    <li><strong>Wi-Fi</strong> runs from BPSK (far away) up to 1024-QAM in Wi-Fi 6 and 4096-QAM in Wi-Fi 7 (right next
                        to the router).</li>
                    <li><strong>4G and 5G phones</strong> step between QPSK, 16-QAM, 64-QAM and 256-QAM as you move around a cell.</li>
                    <li>Spacecraft far from Earth use very simple, robust schemes, because their signals arrive incredibly weak.</li>
                </ul>
                <div class="ca-tip">The clean-ness of a signal is measured by its <strong>signal-to-noise ratio</strong> (SNR), usually
                   in decibels. Lesson 8 explains decibels; for now, a bigger SNR means a cleaner signal and allows a denser
                   constellation.</div>`,
            },
            {
                h: 'Data rate = symbol rate × bits per symbol',
                html: R`
                <p>If a radio sends a certain number of symbols every second, and each symbol carries some bits, then</p>
                <div class="ca-formula">\[ \text{data rate} = \text{symbol rate} \times \text{bits per symbol} \]</div>
                <p><strong>Example.</strong> 5 million symbols per second (5 MBd) with 64-QAM (6 bits each):
                   \(5\times6=30\) million bits per second = 30 Mbps. With QPSK instead: \(5\times2=10\) Mbps.</p>
                <p>Why not just send symbols faster? A faster symbol rate needs a wider channel (more bandwidth), and bandwidth is
                   shared and limited — roughly, a channel can carry about as many symbols per second as its width in hertz. Dense
                   constellations are a way to get more bits <em>without</em> using more bandwidth.</p>
                <p><strong>Two more tricks that real systems use:</strong></p>
                <ul>
                    <li><strong>Many carriers at once (OFDM).</strong> Wi-Fi, 4G and 5G split their channel into hundreds of narrow
                        <em>subcarriers</em>, each sending its own slow stream of symbols. The total symbol rate is the number of
                        subcarriers times the rate of each.</li>
                    <li><strong>Many antennas (MIMO).</strong> With several antennas on each end, a router can send 2, 4 or more separate
                        <strong>spatial streams</strong> on the same channel at the same time. Each stream adds its own data rate:</li>
                </ul>
                <div class="ca-formula">\[ \text{data rate} = \text{streams} \times \text{symbol rate} \times \text{bits per symbol} \]</div>
                <div class="ca-warn"><strong>Units!</strong> Bits per second (bps), not bytes. A byte is 8 bits, and the "b" in Mbps is
                   a small b for bits. Keep k (thousand) and M (million) straight: 250 kBd × 4 bits = 1000 kbps = 1 Mbps.</div>`,
            },
            {
                h: 'Catching errors: parity bits and checksums',
                html: R`
                <p>Even with a good constellation, noise sometimes flips a bit. The receiver needs a way to notice. The simplest
                   tool is a <strong>parity bit</strong>: one extra bit added to a group of data bits.</p>
                <ul>
                    <li><strong>Even parity:</strong> choose the parity bit so the total number of 1s (data + parity) is even.</li>
                    <li><strong>Odd parity:</strong> choose it so the total number of 1s is odd.</li>
                </ul>
                <p><strong>Example.</strong> Data 1011001 has four 1s. With even parity the parity bit is 0 (four is already even), so
                   10110010 is sent. With odd parity it would be 1.</p>
                <p>If one bit flips on the way, the count of 1s changes by one and the parity check fails: error detected, so the
                   receiver asks for the data again. But if <em>two</em> bits flip, the count changes by 2 (or 0), stays even, and the
                   error slips through.</p>
                <div class="ca-warn"><strong>Parity detects, it does not fix.</strong> A failed check says "something is wrong", not
                   which bit. And it misses any even number of flipped bits.</div>
                <p><strong>Finding the bad bit.</strong> Arrange data in a square and add a parity bit to every row <em>and</em> every
                   column. One flipped bit makes exactly one row and one column fail — and the bad bit is where they cross:</p>
                ${F.row(parityGrid([['1', '0', '1', '1', '1'], ['0', '1', '0', '0', '0'], ['1', '1', '1', '1', '0'], ['0', '0', '1', '1', '0'], ['0', '0', '0', '1', '1']]))}
                <p>Count the 1s in each row (including its P bit): row 1 has four, row 2 has <strong>one</strong>, row 3 has four,
                   row 4 has two, and the P row has two. Only row 2 is odd. Now the columns: c1 has two, c2 two, c3 <strong>three</strong>,
                   c4 four, and the P column two. Only column c3 is odd. So the flipped bit is in row 2, column c3: it arrived as 0 and
                   must have been sent as 1. The receiver can now <em>fix</em> it without asking again.</p>
                <div class="ca-tip">If just one row fails but no column does (or one column but no row), the flipped bit is that row's
                   (or column's) own parity bit — the data are fine.</div>
                <p><strong>Checksums</strong> work the same way on a bigger scale: the sender adds up the data in a fixed way and sends
                   the result. The receiver recalculates it; if the two numbers disagree, the packet is damaged. Internet packets and Wi-Fi
                   frames carry strong checks (Wi-Fi uses a 32-bit check called a CRC) that catch almost every error.</p>`,
            },
            {
                h: 'Fixing errors: codes, retransmission and overhead',
                html: R`
                <p>When an error is detected, there are two ways to recover:</p>
                <ol>
                    <li><strong>Retransmission.</strong> The receiver asks for the packet again (or simply does not send back an "OK",
                        called an acknowledgment). Simple, but it costs time.</li>
                    <li><strong>Error-correcting codes</strong> (forward error correction). The transmitter adds carefully designed extra
                        bits so the receiver can work out and <em>fix</em> a few wrong bits by itself, with no need to ask again — like
                        reading a smudged word from the rest of the sentence.</li>
                </ol>
                <p>The extra bits are <strong>overhead</strong>: they use airtime but carry no new data. The fraction of bits that are
                   real data is the <strong>code rate</strong>. A code rate of \(\frac34\) means 3 data bits for every 4 bits sent:</p>
                <div class="ca-formula">\[ \text{useful data rate} = \text{raw data rate} \times \text{code rate} \]</div>
                <p><strong>Example.</strong> A link sends 48 Mbps of raw bits with code rate \(\frac34\): useful rate \(48\times\frac34=36\) Mbps;
                   the other 12 Mbps are check bits. Wi-Fi uses code rates from \(\frac12\) (strong protection) to \(\frac56\) (light
                   protection), and pairs them with the modulation: far away, BPSK with rate \(\frac12\); up close, 1024-QAM with rate \(\frac56\).</p>
                <div class="ca-key"><strong>The big trade-off.</strong> Robust choices (few dots, lots of check bits) are slow but work
                   with weak, noisy signals. Fast choices (many dots, few check bits) need a strong, clean signal. Every modern radio
                   balances these thousands of times a second.</div>
                <p>Headers (addresses and labels on each packet), acknowledgments and waiting turns add even more overhead, which is one
                   reason the speed a speed test shows is lower than the "link rate" your device reports.</p>`,
            },
        ],

        summary: [
            { topic: 'Keying', points: [
                'ASK changes amplitude, FSK changes frequency, PSK changes phase.',
                'On-off keying: key fobs. FSK: Bluetooth. BPSK: GPS.',
            ] },
            { topic: 'Symbols', points: [
                R`A symbol is one slot of signal; \(M\) symbols carry \(\log_2 M\) bits.`,
                'BPSK 1, QPSK 2, 16-QAM 4, 64-QAM 6, 256-QAM 8, 1024-QAM 10 bits.',
                'Symbol rate is in baud (symbols per second).',
            ] },
            { topic: 'Constellations', points: [
                'Dot = symbol; distance = amplitude, angle = phase.',
                'Denser grids are faster but need a stronger, cleaner signal.',
                'Gray-code labels: neighbors differ by one bit.',
            ] },
            { topic: 'Data rate', points: [
                'Rate = streams × symbol rate × bits per symbol.',
                'Useful rate = raw rate × code rate.',
            ] },
            { topic: 'Errors', points: [
                'Parity detects one flipped bit but not two; it cannot fix.',
                'Row + column parity finds the bad bit. Checksums and CRCs catch more.',
                'Fix by retransmission or by an error-correcting code.',
            ] },
        ],

        examples: [
            {
                title: 'Decode a PSK signal',
                q: R`This BPSK signal sends one bit per slot. A slot that starts by rising is a 1; a slot that starts by falling is a 0. What bits were sent?`,
                fig: dwave('psk', '10010', { showBits: false }),
                steps: [
                    R`Look at the start of each slot, left to right: rising, falling, falling, rising, falling.`,
                    R`Rising = 1, falling = 0, so the bits are 1, 0, 0, 1, 0.`,
                    R`Check: the wave jumps at every boundary where the bit changes (1→0, 0→1, 1→0) and flows smoothly where the bit repeats (0→0).`,
                ],
                answer: '10010',
            },
            {
                title: 'Bits per symbol',
                q: R`Wi-Fi 6 can use 1024-QAM. How many bits does each symbol carry, and how many times as many bits is that as QPSK?`,
                steps: [
                    R`\(1024=2^{10}\), so 1024-QAM carries \(\log_2 1024=10\) bits per symbol.`,
                    R`QPSK has 4 symbols: \(\log_2 4=2\) bits per symbol.`,
                    R`\(10\div2=5\): five times as many bits per symbol (even though it has 256 times as many symbols).`,
                ],
                answer: R`10 bits per symbol, 5 times QPSK`,
            },
            {
                title: 'Read a constellation',
                q: R`Each symbol of this 16-QAM constellation is labeled by its column bits followed by its row bits. Which 4 bits does the ringed dot stand for?`,
                fig: qamLabeled(4, [1, 0]).svg,
                steps: [
                    R`The ringed dot is in the second column, labeled 01.`,
                    R`It is in the bottom row, labeled 00.`,
                    R`Column then row: 01 followed by 00 = 0100.`,
                ],
                answer: '0100',
            },
            {
                title: 'Data rate',
                q: R`A satellite modem sends 30 million symbols per second (30 MBd) using 8-PSK. What is its data rate? If the satellite's signal gets weaker and it switches to QPSK, what is the new rate?`,
                steps: [
                    R`8-PSK: \(\log_2 8=3\) bits per symbol. Rate \(=30\times3=90\) Mbps.`,
                    R`QPSK: 2 bits per symbol. Rate \(=30\times2=60\) Mbps.`,
                    R`The symbol rate stays the same (it is fixed by the channel width); only the bits per symbol change.`,
                ],
                answer: '90 Mbps, then 60 Mbps',
            },
            {
                title: 'Parity bit',
                q: R`Seven data bits 0110111 are sent with an odd parity bit. What is the parity bit? The receiver gets 01100111. What does it conclude?`,
                steps: [
                    R`0110111 has five 1s. Five is already odd, so the odd parity bit is 0: 01101110 is sent.`,
                    R`The received 01100111 has \(0+1+1+0+0+1+1+1=5\) ones, which is odd, so the check passes.`,
                    R`But compare: sent 01101110, received 01100111 — two bits flipped (positions 5 and 8). Two flips keep the count odd, so parity cannot see this error.`,
                ],
                answer: R`Parity bit 0; the check passes even though two bits are wrong`,
            },
            {
                title: 'MIMO and coding',
                q: R`A router sends 2 spatial streams. Each stream carries 20 million symbols per second with 256-QAM, and the code rate is \(\frac56\). What is the useful data rate?`,
                steps: [
                    R`256-QAM: \(\log_2 256=8\) bits per symbol.`,
                    R`Raw rate \(=2\times20\times8=320\) Mbps.`,
                    R`Useful rate \(=320\times\frac56=266\tfrac23\approx266.7\) Mbps.`,
                ],
                answer: R`about 266.7 Mbps`,
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'which-keying', name: 'ASK, FSK or PSK?', level: 1,
                gen(rng) {
                    const kind = rng.pick(['ask', 'fsk', 'psk']), bits = bitsStr(rng, rng.int(4, 6));
                    if (!bits.includes('0') || !bits.includes('1')) return this.gen(rng);
                    const names = { ask: 'ASK (amplitude-shift keying)', fsk: 'FSK (frequency-shift keying)', psk: 'PSK (phase-shift keying)' };
                    const why = { ask: 'the height of the wave changes from slot to slot while its frequency stays the same', fsk: 'the height stays the same but the wiggles are closer together in some slots than others', psk: 'the height and spacing stay the same, but the wave flips (jumps) where the bit changes' };
                    const ask = rng.pick(['Which kind of digital modulation is shown?', 'The bits are written above each slot. Which kind of keying is this?', 'A radio sends the bits shown. Which modulation is it using?']);
                    return mk(ask, CA.mc(rng, names[kind], [...Object.values(names).filter(x => x !== names[kind]), 'AM (amplitude modulation)']),
                        `It is ${kind.toUpperCase()}: ${why[kind]}.`, { kind, bits }, dwave(kind, bits));
                },
            },
            {
                id: 'bits-per-symbol', name: 'Bits per symbol', level: 1,
                gen(rng) {
                    const form = rng.int(0, 2);
                    if (form === 0) {
                        const s = rng.pick(SCHEMES), b = log2(s.M);
                        const q = rng.pick([`How many bits does each symbol of ${s.name} carry?`, `${s.name} has ${s.M} different symbols. How many bits per symbol is that?`, `A link switches to ${s.name}. How many bits does it now send in every symbol?`]);
                        return mk(q, CA.num(b, b === 1 ? 'bit' : 'bits'), R`${s.name} has ${s.M} symbols and \(2^{${b}}=${s.M}\), so \(\log_2 ${s.M}=${b}\) bit${b === 1 ? '' : 's'} per symbol.`, { M: s.M, ask: 'bits' });
                    }
                    if (form === 1) {
                        const b = rng.int(1, 12), M = 2 ** b;
                        const q = rng.pick([`A modulation scheme uses ${M} different symbols. How many bits can each symbol carry?`, `A constellation diagram has ${M} dots. How many bits does each symbol stand for?`]);
                        return mk(q, CA.num(b, b === 1 ? 'bit' : 'bits'), R`\(2^{${b}}=${M}\), so each symbol carries \(\log_2 ${M}=${b}\) bit${b === 1 ? '' : 's'}.`, { M, ask: 'bits' });
                    }
                    const b = rng.int(1, 10), M = 2 ** b;
                    const q = rng.pick([`Engineers want every symbol to carry ${b} bit${b === 1 ? '' : 's'}. How many different symbols does the scheme need?`, `How many dots must a constellation have so that each symbol carries ${b} bit${b === 1 ? '' : 's'}?`]);
                    return mk(q, CA.num(M, 'symbols'), R`Each extra bit doubles the number of patterns: \(2^{${b}}=${M}\) symbols.`, { b, ask: 'M' });
                },
            },
            {
                id: 'parity-bit', name: 'Find the parity bit', level: 1,
                gen(rng) {
                    const n = rng.pick([7, 7, 8]), data = bitsStr(rng, n), even = rng.bool(), k = ones(data);
                    const p = even ? k % 2 : 1 - (k % 2);
                    const q = rng.pick([
                        `The data bits ${data} are sent with an ${even ? 'even' : 'odd'} parity bit at the end. What is the parity bit (0 or 1)?`,
                        `A transmitter uses ${even ? 'even' : 'odd'} parity. It adds one parity bit to the ${n} data bits ${data}. What is that bit?`,
                    ]);
                    return mk(q, CA.num(p), `The data have ${k} ones. ${even ? 'Even' : 'Odd'} parity needs an ${even ? 'even' : 'odd'} total, so the parity bit is ${p} (total ${k + p} ones).`, { data, even });
                },
            },
            {
                id: 'rate-basic', name: 'Symbol rate × bits per symbol', level: 1,
                gen(rng) {
                    const s = rng.pick(MAIN), b = log2(s.M), dev = rng.pick(DEVICES);
                    const kilo = rng.bool(0.4), S = kilo ? rng.pick([2, 4, 5, 8, 10, 20, 25, 50, 100, 125, 250, 500]) : rng.int(1, 40);
                    const unit = kilo ? 'kbps' : 'Mbps', su = kilo ? 'thousand' : 'million';
                    return mk(`${dev[0].toUpperCase() + dev.slice(1)} sends ${S} ${su} symbols per second using ${s.name}. What is its data rate in ${unit}?`,
                        CA.num(S * b, unit), R`${s.name} carries ${b} bit${b === 1 ? '' : 's'} per symbol: \(${S}\times${b}=${S * b}\) ${unit}.`, { S, M: s.M });
                },
            },
            {
                id: 'concepts', name: 'Digital modulation ideas', level: 1,
                gen(rng) {
                    const c = rng.pick(CONCEPTS);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `Answer: ${c.a}.`, { c: c.q });
                },
            },
            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'decode-wave', name: 'Decode bits from a waveform', level: 2,
                gen(rng) {
                    const kind = rng.pick(['ask', 'fsk', 'psk']), n = rng.int(5, 6), bits = bitsStr(rng, n);
                    if (ones(bits) === 0 || ones(bits) === n) return this.gen(rng);
                    const rule = {
                        ask: 'This ASK signal uses a big wave for 1 and a small wave for 0.',
                        fsk: 'This FSK signal uses the higher frequency (more wiggles per slot) for 1 and the lower frequency for 0.',
                        psk: 'In this BPSK signal, a slot that starts by rising is a 1 and a slot that starts by falling is a 0.',
                    }[kind];
                    const inv = bits.split('').map(c => (c === '1' ? '0' : '1')).join(''), rev = bits.split('').reverse().join('');
                    const one = flip(bits, rng.int(0, n - 1)), two = flip(bits, rng.int(0, n - 1));
                    const wrong = [inv, rev, one, two, flip(flip(bits, 0), n - 1)].filter(x => x !== bits);
                    return mk(`${rule} The dashed lines separate the ${n} slots. Which bits were sent?`, CA.mc(rng, bits, wrong),
                        `Reading slot by slot from the left gives ${bits}.`, { kind, bits }, dwave(kind, bits, { showBits: false }));
                },
            },
            {
                id: 'read-constellation', name: 'Read bits from a constellation', level: 2,
                gen(rng) {
                    const n = rng.pick([2, 4, 4, 4, 8, 8]), i = rng.int(0, n - 1), j = rng.int(0, n - 1);
                    const opt = { revCol: rng.bool(), revRow: rng.bool() }, L = qamLabeled(n, [i, j], opt);
                    const right = L.bits(i, j), k = log2(n);
                    const swapped = L.rowLab[j] + L.colLab[i];
                    const nb = [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n).map(([a, b]) => L.bits(a, b));
                    const mirror = L.bits(n - 1 - i, n - 1 - j);
                    const wrong = [swapped, ...rng.shuffle(nb), mirror, L.colLab[i] + L.colLab[j]].filter(x => x !== right);
                    if (new Set(wrong).size < 3) return this.gen(rng);
                    return mk(`This ${n * n === 4 ? 'QPSK' : `${n * n}-QAM`} constellation is labeled with ${k} bit${k === 1 ? '' : 's'} per column (top) and ${k} per row (left). A symbol’s bits are its column label followed by its row label. Which bits does the ringed dot send?`,
                        CA.mc(rng, right, wrong), `The ringed dot is in column ${L.colLab[i]} and row ${L.rowLab[j]}, so it stands for ${right}.`, { n, i, j, opt }, L.svg);
                },
            },
            {
                id: 'count-constellation', name: 'Constellation diagrams', level: 2,
                gen(rng) {
                    const kind = rng.pick(['bpsk', '4ask', 'qpsk', '8psk', '16qam', '64qam']), M = KIND_M[kind], b = log2(M);
                    const form = rng.int(0, 2), dev = rng.pick(DEVICES);
                    const fig = constel(kind);
                    if (form === 0) return mk(`Each dot in this constellation diagram is one symbol. How many bits does each symbol carry?`, CA.num(b, b === 1 ? 'bit' : 'bits'),
                        R`There are ${M} dots and \(2^{${b}}=${M}\), so ${b} bit${b === 1 ? '' : 's'} per symbol.`, { kind, form }, fig);
                    const S = rng.int(2, 30);
                    if (form === 1) return mk(`${dev[0].toUpperCase() + dev.slice(1)} uses the constellation shown and sends ${S} million symbols per second. What is its data rate in Mbps?`,
                        CA.num(S * b, 'Mbps'), R`${M} dots → ${b} bit${b === 1 ? '' : 's'} per symbol. Rate \(=${S}\times${b}=${S * b}\) Mbps.`, { kind, S, form }, fig);
                    const rate = S * b;
                    return mk(`${dev[0].toUpperCase() + dev.slice(1)} uses the constellation shown and reaches ${rate} Mbps. How many million symbols per second is it sending?`,
                        CA.num(S, 'million symbols/s'), R`${M} dots → ${b} bit${b === 1 ? '' : 's'} per symbol. Symbol rate \(=${rate}\div${b}=${S}\) million per second.`, { kind, rate, form }, fig);
                },
            },
            {
                id: 'data-rate', name: 'Data rate and symbol rate', level: 2,
                gen(rng) {
                    const form = rng.int(0, 3), dev = rng.pick(DEVICES), Dev = dev[0].toUpperCase() + dev.slice(1);
                    if (form === 0) {          // find symbol rate
                        const s = rng.pick(MAIN.slice(1)), b = log2(s.M), S = rng.int(2, 50);
                        return mk(`${Dev} uses ${s.name} and has a data rate of ${S * b} Mbps. How many million symbols per second (MBd) does it send?`,
                            CA.num(S, 'MBd'), R`${s.name} carries ${b} bits per symbol. \(${S * b}\div${b}=${S}\) MBd.`, { form, rate: S * b, M: s.M });
                    }
                    if (form === 1) {          // find bits per symbol
                        const s = rng.pick(MAIN.slice(1)), b = log2(s.M), S = rng.pick([5, 10, 12, 15, 20, 25, 40]);
                        const wrong = MAIN.filter(x => x.name !== s.name).map(x => x.name);
                        return mk(`${Dev} sends ${S} million symbols per second and reaches ${S * b} Mbps. Which modulation is it using?`,
                            CA.mc(rng, s.name, rng.shuffle(wrong)), R`Bits per symbol \(=${S * b}\div${S}=${b}\), and \(2^{${b}}=${s.M}\): ${s.name}.`, { form, S, M: s.M });
                    }
                    if (form === 2) {          // switching scheme at fixed symbol rate
                        const [a, c] = rng.sample(MAIN, 2), ba = log2(a.M), bc = log2(c.M), S = rng.int(2, 25);
                        return mk(`${Dev} sends ${S * ba} Mbps using ${a.name}. The signal quality changes and it switches to ${c.name}, keeping the same symbol rate. What is the new data rate in Mbps?`,
                            CA.num(S * bc, 'Mbps'), R`Symbol rate \(=${S * ba}\div${ba}=${S}\) MBd. With ${c.name} (${bc} bit${bc === 1 ? '' : 's'}): \(${S}\times${bc}=${S * bc}\) Mbps.`, { form, rate: S * ba, Ma: a.M, Mc: c.M });
                    }
                    // kilo-baud to Mbps
                    const s = rng.pick(MAIN), b = log2(s.M), S = rng.pick([125, 250, 500, 750, 1500, 2500]);
                    return mk(`A radio sends ${S} thousand symbols per second (${S} kBd) with ${s.name}. What is its data rate in Mbps?`,
                        CA.num(S * b / 1000, 'Mbps'), R`\(${S}\times${b}=${S * b}\) kbps \(=${fmt(S * b / 1000)}\) Mbps (1 Mbps = 1000 kbps).`, { form, S, M: s.M });
                },
            },
            {
                id: 'parity-check', name: 'Does parity catch the error?', level: 2,
                gen(rng) {
                    const even = rng.bool(), data = bitsStr(rng, 7), k = ones(data), p = even ? k % 2 : 1 - (k % 2), sent = data + p;
                    const pname = even ? 'even' : 'odd';
                    if (rng.bool()) {
                        // Received word only.
                        const nf = rng.pick([0, 1, 1, 2]);
                        let rec = sent; const pos = rng.sample([0, 1, 2, 3, 4, 5, 6, 7], nf); pos.forEach(i => { rec = flip(rec, i); });
                        const passes = (ones(rec) % 2 === 0) === even;
                        const A = 'The check passes: accept the byte.', B = 'The check fails: an error is detected, so ask for it again.';
                        const C = 'The check fails, and the receiver knows exactly which bit to fix.', D = 'The check passes, so the byte is certainly correct.';
                        return mk(`A link sends 7 data bits plus one ${pname} parity bit. The receiver gets ${rec}. What should it conclude?`,
                            CA.mc(rng, passes ? A : B, passes ? [B, C, D] : [A, C, D]),
                            `${rec} has ${ones(rec)} ones, which is ${ones(rec) % 2 ? 'odd' : 'even'}. ${pname[0].toUpperCase() + pname.slice(1)} parity ${passes ? 'checks out, so the receiver accepts it (a single parity bit cannot promise it is correct: two flips would also pass)' : 'fails, so an error is detected — but parity cannot say which bit'}.`,
                            { rec, even, ask: 'conclude' });
                    }
                    const nf = rng.pick([1, 2, 2, 3]);
                    let rec = sent; rng.sample([0, 1, 2, 3, 4, 5, 6, 7], nf).forEach(i => { rec = flip(rec, i); });
                    const caught = nf % 2 === 1;
                    const Y = 'Yes, the parity check catches it.', N = 'No, the parity check misses it.';
                    return mk(`The byte ${sent} (7 data bits plus an ${pname} parity bit) is sent, and ${rec} is received. Will the parity check detect the error?`,
                        CA.mc(rng, caught ? Y : N, caught ? [N, 'Yes, and it can also correct it.', 'Only if odd parity had been used.'] : [Y, 'Yes, and it can also correct it.', 'Only if odd parity had been used.']),
                        `${nf} bit${nf > 1 ? 's' : ''} changed. ${caught ? 'An odd number of flips changes whether the count of 1s is even or odd, so the check fails and the error is caught.' : 'An even number of flips leaves the count of 1s just as even or odd as before, so the check passes and the error is missed.'}`,
                        { sent, rec, ask: 'detect' });
                },
            },
            {
                id: 'code-rate', name: 'Code rate and useful data', level: 2,
                gen(rng) {
                    const [n, d] = rng.pick([[1, 2], [2, 3], [3, 4], [5, 6], [1, 3], [7, 8]]), form = rng.int(0, 2);
                    if (form === 0) {
                        const raw = d * rng.int(2, 40);
                        return mk(R`A link sends ${raw} Mbps of raw bits using an error-correcting code with code rate \(${fr(n, d)}\). What is the useful data rate in Mbps?`,
                            CA.num(raw * n / d, 'Mbps'), R`Useful \(=${raw}\times${fr(n, d)}=${raw * n / d}\) Mbps; the other ${raw - raw * n / d} Mbps are check bits.`, { form, raw, n, d });
                    }
                    if (form === 1) {
                        const useful = n * rng.int(2, 40);
                        return mk(R`A link must deliver ${useful} Mbps of useful data, and its code rate is \(${fr(n, d)}\). What raw bit rate must it send, in Mbps?`,
                            CA.num(useful * d / n, 'Mbps'), R`Raw \(=${useful}\div${fr(n, d)}=${useful}\times${fr(d, n)}=${useful * d / n}\) Mbps.`, { form, useful, n, d });
                    }
                    const total = d * rng.int(2, 25);
                    return mk(R`A code with code rate \(${fr(n, d)}\) is used. Out of every ${total} bits sent, how many are extra check bits (not data)?`,
                        CA.num(total - total * n / d, 'bits'), R`Data bits \(=${total}\times${fr(n, d)}=${total * n / d}\), so check bits \(=${total}-${total * n / d}=${total - total * n / d}\).`, { form, total, n, d });
                },
            },
            {
                id: 'adaptive', name: 'Adaptive modulation', level: 2,
                gen(rng) {
                    const TABLE = [['BPSK', 1, 4], ['QPSK', 2, 7], ['16-QAM', 4, 13], ['64-QAM', 6, 19], ['256-QAM', 8, 26], ['1024-QAM', 10, 32]];
                    const snr = rng.int(5, 40), S = rng.pick([5, 10, 20, 40, 50]);
                    const best = TABLE.filter(t => snr >= t[2]).pop();
                    const list = TABLE.map(t => `${t[0]} needs ${t[2]} dB`).join(', ');
                    const ctx = rng.pick(['A Wi-Fi radio', 'A phone', 'A tablet', 'A smart TV', 'A laptop']);
                    return mk(`${ctx} measures a signal-to-noise ratio (SNR) of ${snr} dB. Its simplified rule: ${list} (or more). It picks the fastest scheme allowed and sends ${S} million symbols per second. What data rate does it get, in Mbps (ignore coding)?`,
                        CA.num(S * best[1], 'Mbps'), R`${snr} dB is enough for ${best[0]} (${best[2]} dB) but not more. ${best[0]} carries ${best[1]} bit${best[1] > 1 ? 's' : ''}: \(${S}\times${best[1]}=${S * best[1]}\) Mbps.`, { snr, S });
                },
            },
            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'find-flipped', name: 'Find the flipped bit', level: 3,
                gen(rng) {
                    const g = Array.from({ length: 5 }, () => Array(5).fill('0'));
                    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) g[r][c] = rng.bool() ? '1' : '0';
                    for (let r = 0; r < 4; r++) g[r][4] = String(g[r].slice(0, 4).filter(x => x === '1').length % 2);
                    for (let c = 0; c < 5; c++) g[4][c] = String([0, 1, 2, 3].filter(r => g[r][c] === '1').length % 2);
                    const parityHit = rng.bool(0.2);
                    let fr_, fc;
                    if (parityHit) { if (rng.bool()) { fr_ = rng.int(0, 3); fc = 4; } else { fr_ = 4; fc = rng.int(0, 3); } } else { fr_ = rng.int(0, 3); fc = rng.int(0, 3); }
                    g[fr_][fc] = g[fr_][fc] === '1' ? '0' : '1';
                    const say = (r, c) => (r === 4 ? `the parity bit under column c${c + 1} (the data are fine)` : c === 4 ? `the parity bit at the end of row ${r + 1} (the data are fine)` : `row ${r + 1}, column c${c + 1}`);
                    const right = say(fr_, fc);
                    const wrong = new Set();
                    if (fr_ < 4 && fc < 4) { if (fr_ !== fc) wrong.add(say(fc, fr_)); wrong.add(say(fr_, (fc + 1) % 4)); wrong.add(say((fr_ + 1) % 4, fc)); }
                    else if (fc === 4) { wrong.add(say(fr_, rng.int(0, 3))); wrong.add(say((fr_ + 1) % 4, 4)); }
                    else { wrong.add(say(rng.int(0, 3), fc)); wrong.add(say(4, (fc + 1) % 4)); }
                    wrong.add('No bit is wrong.');
                    wrong.delete(right);
                    const rowsBad = [0, 1, 2, 3, 4].filter(r => g[r].filter(x => x === '1').length % 2 === 1);
                    const colsBad = [0, 1, 2, 3, 4].filter(c => g.map(row => row[c]).filter(x => x === '1').length % 2 === 1);
                    const where = parityHit ? (fc === 4 ? `Only row ${fr_ + 1} fails and no data column fails, so the bad bit must be that row's own parity bit.` : `Only column c${fc + 1} fails and no data row fails, so the bad bit must be that column's own parity bit.`)
                        : `Row ${rowsBad.filter(r => r < 4).map(r => r + 1).join(', ')} and column c${colsBad.filter(c => c < 4).map(c => c + 1).join(', ')} have an odd number of 1s; the flipped bit is where they cross.`;
                    return mk('Sixteen data bits were sent as a 4 × 4 block with even parity: the shaded P bits make every row and every column (including the parity row and column) contain an even number of 1s. Exactly one bit of the block was flipped on the way. Which one?',
                        CA.mc(rng, right, [...wrong]), where, { g: g.map(r => r.join('')), fr: fr_, fc }, parityGrid(g));
                },
            },
            {
                id: 'mimo-rate', name: 'MIMO, OFDM and coding', level: 3,
                gen(rng) {
                    if (rng.bool(0.55)) {
                        const st = rng.int(2, 4), s = rng.pick(MAIN.slice(1)), b = log2(s.M), [n, d] = rng.pick([[1, 2], [2, 3], [3, 4], [5, 6]]);
                        const S = d * rng.int(1, 8);
                        const raw = st * S * b, useful = raw * n / d;
                        return mk(R`A router sends ${st} spatial streams at once (MIMO). Each stream carries ${S} million symbols per second using ${s.name}, with code rate \(${fr(n, d)}\). What is the total useful data rate in Mbps?`,
                            CA.num(useful, 'Mbps'), R`${s.name}: ${b} bits per symbol. Raw \(=${st}\times${S}\times${b}=${raw}\) Mbps. Useful \(=${raw}\times${fr(n, d)}=${useful}\) Mbps.`, { st, S, M: s.M, n, d });
                    }
                    // Wi-Fi 5 (802.11ac), normal guard interval: 250,000 symbols per second on each data subcarrier.
                    const WIDTH = [[20, 52], [40, 108], [80, 234], [160, 468]];
                    const MCS = [['BPSK', 1, 1, 2], ['QPSK', 2, 1, 2], ['QPSK', 2, 3, 4], ['16-QAM', 4, 1, 2], ['16-QAM', 4, 3, 4], ['64-QAM', 6, 2, 3], ['64-QAM', 6, 3, 4], ['64-QAM', 6, 5, 6], ['256-QAM', 8, 3, 4], ['256-QAM', 8, 5, 6]];
                    const [W, sc] = rng.pick(WIDTH), [mn, b, n, d] = rng.pick(MCS), st = rng.int(1, 4);
                    if (W === 20 && mn === '256-QAM' && n === 5) return this.gen(rng);
                    const rate = st * sc * 0.25 * b * n / d;
                    return mk(R`A Wi-Fi 5 router uses ${W === 80 ? 'an' : 'a'} ${W} MHz channel, which has ${sc} data subcarriers (OFDM). Each subcarrier sends 250,000 symbols per second. It uses ${mn} with code rate \(${fr(n, d)}\) on ${st} spatial stream${st > 1 ? 's' : ''}. What is the link rate in Mbps? Round to 1 decimal place if needed.`,
                        WL.ans(rate, 'Mbps', 0.003), R`Symbols per second per stream \(=${sc}\times0.25=${fmt(sc * 0.25)}\) million. Rate \(=${st}\times${fmt(sc * 0.25)}\times${b}\times${fr(n, d)}=${fmt(rate)}\) Mbps.`, { W, sc, b, n, d, st });
                },
            },
            {
                id: 'overhead-chain', name: 'Overhead and download time', level: 3,
                gen(rng) {
                    const form = rng.int(0, 1);
                    for (;;) {
                        const s = rng.pick(MAIN.slice(1)), b = log2(s.M), [n, d] = rng.pick([[1, 2], [2, 3], [3, 4], [5, 6]]);
                        const S = rng.pick([5, 10, 12, 15, 20, 24, 25, 30, 40, 60]), ov = rng.pick([10, 20, 25, 40, 50]);
                        const useful = S * b * n / d * (100 - ov) / 100;
                        if (!Number.isInteger(useful * 10)) continue;
                        if (form === 0) return mk(R`A link sends ${S} million symbols per second with ${s.name} and code rate \(${fr(n, d)}\). Packet headers, acknowledgments and waiting turns take ${ov}% of the remaining capacity. How many Mbps of real data get through?`,
                            CA.num(useful, 'Mbps'), R`Raw \(=${S}\times${b}=${S * b}\) Mbps; after coding \(${S * b}\times${fr(n, d)}${eq(S * b * n / d)}\) Mbps; after ${ov}% overhead, \(${S * b}\times${fr(n, d)}\times${(100 - ov) / 100}=${fmt(useful)}\) Mbps.`, { form, S, M: s.M, n, d, ov });
                        const MB = rng.pick([15, 30, 45, 60, 90, 120, 150, 240, 300, 600]), t = MB * 8 / useful;
                        if (!Number.isInteger(t * 10) || t > 2000) continue;
                        return mk(R`A link sends ${S} million symbols per second with ${s.name} and code rate \(${fr(n, d)}\). Overhead (headers, acknowledgments, waiting) takes ${ov}% of what is left. How many seconds does a ${MB} MB file take to download? (1 MB = 8 megabits.)`,
                            CA.num(t, 's'), R`Useful rate \(=${S}\times${b}\times${fr(n, d)}\times${(100 - ov) / 100}=${fmt(useful)}\) Mbps. File \(=${MB}\times8=${MB * 8}\) Mb, so \(t=${MB * 8}\div${fmt(useful)}=${fmt(t)}\) s.`, { form, S, M: s.M, n, d, ov, MB });
                    }
                },
            },
        ],

        assignment: [
            ['which-keying', 3], ['bits-per-symbol', 3], ['parity-bit', 3], ['rate-basic', 3], ['concepts', 3],
            ['decode-wave', 4], ['read-constellation', 4], ['count-constellation', 3], ['data-rate', 4], ['parity-check', 3], ['code-rate', 3], ['adaptive', 2],
            ['find-flipped', 4], ['mimo-rate', 4], ['overhead-chain', 4],
        ],
    });
})();
