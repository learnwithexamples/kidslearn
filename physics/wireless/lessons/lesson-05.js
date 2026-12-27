/* Wireless · Lesson 5: AM Radio — Amplitude Modulation */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, WL = CA.wl;
    const { INK, ACCENT, DARK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const fmt = x => (Math.round(x * 1e6) / 1e6).toLocaleString('en-US', { maximumFractionDigits: 6 });
    const tn = x => fmt(x).replace(/,/g, '{,}');
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    const A = (v, unit) => { const r = isInt(v) ? Math.round(v) : CA.round(v, 4); return CA.num(r, unit, { show: CA.m(tn(r)) }); };
    const AR = (v, dp, unit, rel = 0.01) => { const r = CA.round(v, dp); return WL.ans(r, unit, rel, { show: CA.m(tn(r)) }); };
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const PI2 = 4 * Math.PI * Math.PI;
    /** Resonant frequency in kHz for L in µH and C in pF. */
    const fLC = (L, C) => 1e6 / (2 * Math.PI * Math.sqrt(L * C));
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const CALLS = ['a jazz station', 'a news station', 'a country music station', 'a college station', 'a sports station', 'a classical music station', 'a talk station', 'a public radio station', 'a rock station', 'a Spanish-language station', 'a pop music station', 'a traffic and weather station'];   // descriptive, so no real call sign gets a made-up frequency
    /** A random US AM carrier: a multiple of 10 kHz from 540 to 1700. */
    const amCh = rng => 10 * rng.int(54, 170);
    const C_NOTE = '(Use c = 300,000,000 m/s.)';

    // ── Figures ──────────────────────────────────────────────────────────
    const P = pts => 'M' + pts.map(([x, y]) => `${Math.round(x * 100) / 100} ${Math.round(y * 100) / 100}`).join(' L');
    /** An AM wave whose envelope swings between Vmin and Vmax (volts), with both marked on the voltage axis. */
    function amFig(Vmax, Vmin, opt = {}) {
        const w = opt.w || 300, h = opt.h || 130, x0 = 66, x1 = w - 8, yc = h / 2, k = (h / 2 - 12) / Vmax, cyc = opt.cycles || 18;
        const Vc = (Vmax + Vmin) / 2, Vm = (Vmax - Vmin) / 2, X = t => x0 + (x1 - x0) * t;
        const env = t => Vc + Vm * Math.sin(2 * Math.PI * t);
        const pts = [], up = [], dn = [];
        for (let i = 0; i <= 700; i++) { const t = i / 700; pts.push([X(t), yc - k * env(t) * Math.sin(2 * Math.PI * cyc * t)]); }
        for (let i = 0; i <= 140; i++) { const t = i / 140; up.push([X(t), yc - k * env(t)]); dn.push([X(t), yc + k * env(t)]); }
        let body = F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1 }) + F.line(x0, 6, x0, h - 6, { stroke: '#a0aec0', width: 1 });
        body += F.text(x0 - 4, yc + 4, '0', { anchor: 'end', size: 10, fill: '#4a5568' });
        [[Vmax, 0.25, 'Vmax'], [Vmin, 0.75, 'Vmin']].forEach(([v, t, nm]) => {
            const y = yc - k * v;
            body += F.line(x0, y, X(t), y, { stroke: '#718096', width: 1, dash: '3 3' }) + F.line(x0 - 3, y, x0 + 3, y, { stroke: INK, width: 1 });
            body += F.text(x0 - 5, y + 4, `${nm} = ${fmt(v)} V`, { anchor: 'end', size: 10, fill: INK });
        });
        body += F.path(P(pts), { stroke: DARK, width: 1.6 }) + F.path(P(up), { stroke: ACCENT, width: 1.2, dash: '4 3' }) + F.path(P(dn), { stroke: ACCENT, width: 1.2, dash: '4 3' });
        return F.svg(w, h, body, { label: 'AM wave with Vmax and Vmin' });
    }
    /** A spectrum of single frequencies (arrows). lines: [{ f, h, top, low }] — top: name above, low: number below. */
    function lineSpec(lines, opt = {}) {
        const w = opt.w || 290, h = 128, x0 = 16, x1 = w - 16, yb = h - 34;
        const lo = opt.min, hi = opt.max, X = f => x0 + (x1 - x0) * (f - lo) / (hi - lo);
        let body = F.line(x0, yb, x1, yb, { stroke: INK });
        lines.forEach(l => {
            const x = X(l.f), y = yb - l.h;
            body += F.line(x, yb, x, y, { stroke: l.top === 'carrier' ? DARK : ACCENT, width: 3 });
            if (l.top) body += F.text(x, y - 5, l.top, { anchor: 'middle', size: 10 });
            body += F.line(x, yb, x, yb + 4, { stroke: INK }) + F.text(x, yb + 15, l.low, { anchor: 'middle', size: 10, bold: l.low === '?' });
        });
        body += F.text((x0 + x1) / 2, yb + 30, `frequency (${opt.unit || 'kHz'})`, { anchor: 'middle', size: 10, fill: '#4a5568' });
        return F.svg(w, h, body, { label: 'AM spectrum' });
    }
    /** The receiver chain as a row of boxes (tutorial only, wide). */
    function chainFig() {
        const boxes = [['Antenna', 'catches every', 'station'], ['Tuned circuit', 'picks one', 'frequency'], ['Detector', 'recovers the', 'envelope'], ['Amplifier', 'makes it', 'stronger'], ['Speaker', 'turns it into', 'sound']];
        const bw = 88, gap = 18, y = 10, bh = 54;
        let body = '';
        boxes.forEach((b, i) => {
            const x = 6 + i * (bw + gap);
            body += F.rect(x, y, bw, bh, { fill: i === 2 ? '#fde3cf' : '#e3e9ff', stroke: INK, width: 1.2 });
            body += F.text(x + bw / 2, y + 17, b[0], { anchor: 'middle', size: 11, bold: true });
            body += F.text(x + bw / 2, y + 32, b[1], { anchor: 'middle', size: 9.5, fill: '#4a5568' }) + F.text(x + bw / 2, y + 44, b[2], { anchor: 'middle', size: 9.5, fill: '#4a5568' });
            if (i < boxes.length - 1) { const ax = x + bw, ay = y + bh / 2; body += F.line(ax + 2, ay, ax + gap - 3, ay, { stroke: ACCENT, width: 1.6 }) + F.poly([[ax + gap - 2, ay], [ax + gap - 8, ay - 4], [ax + gap - 8, ay + 4]], { fill: ACCENT, stroke: ACCENT, width: 1 }); }
        });
        return F.svg(6 + 5 * bw + 4 * gap + 6, y + bh + 10, body, { label: 'AM receiver block diagram' });
    }
    /** The envelope detector in three steps: 0 = AM in, 1 = after the diode, 2 = after the capacitor. */
    function detFig(step) {
        const w = 180, h = 84, x0 = 6, x1 = w - 6, yc = step ? h - 14 : h / 2, Amp = step ? h - 24 : h / 2 - 8, m = 0.6, cyc = 14;
        const env = t => (1 + m * Math.sin(2 * Math.PI * t)) / (1 + m), X = t => x0 + (x1 - x0) * t, pts = [], ev = [];
        for (let i = 0; i <= 500; i++) {
            const t = i / 500; let v = env(t) * Math.sin(2 * Math.PI * cyc * t);
            if (step) v = Math.max(0, v);
            pts.push([X(t), yc - Amp * v]);
        }
        for (let i = 0; i <= 120; i++) { const t = i / 120; ev.push([X(t), yc - Amp * env(t) * 0.97]); }
        let body = F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1 });
        body += F.path(P(pts), { stroke: step === 2 ? '#cbd5e0' : DARK, width: step === 2 ? 1 : 1.5 });
        if (step === 2) body += F.path(P(ev), { stroke: ACCENT, width: 2.2 });
        return F.svg(w, h, body, { label: 'envelope detector step' });
    }
    /** Antenna, coil and variable capacitor (tutorial). */
    function lcFig() {
        const w = 280, h = 160, xa = 40, xl = 110, xc = 180, yt = 40, yb = 140;
        let body = F.line(xa, yt, xa, 8) + F.line(xa, 8, xa - 12, 20) + F.line(xa, 8, xa + 12, 20) + F.text(xa + 18, 20, 'antenna', { size: 10 });
        body += F.line(xa, yt, xc, yt) + F.line(xa, yb, xc, yb) + F.line(xa, yt, xa, 92);
        body += F.line(xa, 92, xa, yb, { dash: '3 3', stroke: '#a0aec0' });
        // ground
        body += F.line(xa, yb, xa, yb + 6) + F.line(xa - 10, yb + 6, xa + 10, yb + 6) + F.line(xa - 6, yb + 10, xa + 6, yb + 10) + F.line(xa - 2, yb + 14, xa + 2, yb + 14);
        // coil
        let d = `M${xl} ${yt} L${xl} 58`;
        for (let i = 0; i < 5; i++) d += ` a 7 6 0 0 1 0 12`;
        d += ` L${xl} ${yb}`;
        body += F.path(d, { stroke: INK, width: 1.6 }) + F.text(xl - 14, 92, 'L', { anchor: 'end', size: 13, bold: true });
        // variable capacitor
        body += F.line(xc, yt, xc, 84) + F.line(xc, 96, xc, yb) + F.line(xc - 14, 84, xc + 14, 84, { width: 2.4 }) + F.line(xc - 14, 96, xc + 14, 96, { width: 2.4 });
        body += F.line(xc - 16, 106, xc + 16, 74, { stroke: ACCENT, width: 1.4 }) + F.poly([[xc + 17, 72], [xc + 9, 74], [xc + 14, 80]], { fill: ACCENT, stroke: ACCENT, width: 1 });
        body += F.text(xc + 26, 94, 'C', { size: 13, bold: true }) + F.text(xc + 22, 120, '(tuning knob)', { size: 9, fill: '#4a5568' });
        body += F.line(xc, yt, w - 10, yt, { stroke: ACCENT, width: 1.2 }) + F.text(w - 10, yt - 6, 'to detector', { anchor: 'end', size: 9, fill: ACCENT });
        return F.svg(w, h, body, { label: 'tuned LC circuit' });
    }

    /** Tag each problem with its sub-type (p.topic) so one sheet mixes the kinds of a generator instead of repeating one. */
    function spread(lesson) {
        lesson.practice.forEach(g => {
            const gen = g.gen;
            g.gen = function (rng) {
                const p = gen.call(this, rng), c = p && p.chk;
                if (c && p.topic == null) p.topic = g.id + ':' + ['t', 'kind', 'want', 'dir', 'from', 'to', 'frac', 'up', 'k'].filter(k => c[k] !== undefined && typeof c[k] !== 'object').map(k => c[k]).join('/');
                return p;
            };
        });
        return lesson;
    }

    CA.register(spread({
        id: 5,

        tutorial: [
            {
                h: 'Why radio needs a carrier wave',
                html: R`
                <p>A radio station wants to send sound: voices and music between about 20 Hz and 20,000 Hz. Why not just feed
                   that sound to an antenna and send it out as a radio wave of the same frequency? Two big problems:</p>
                <ul>
                    <li><strong>The antenna would be enormous.</strong> A good antenna is about a quarter of a wavelength long
                       (Lesson 3). A 1,000 Hz radio wave has \(\lambda = \dfrac{c}{f} = \dfrac{300{,}000{,}000}{1{,}000} = 300{,}000\) m
                       = 300 km, so a quarter-wave antenna would be 75 km tall!</li>
                    <li><strong>Every station would overlap.</strong> All stations would use the same 20–20,000 Hz range at once,
                       like everyone in a stadium shouting different songs. A radio could never pick out just one.</li>
                </ul>
                <p>The solution: each station sends a steady high-frequency radio wave called a <strong>carrier</strong>, at its
                   own frequency (for example 1,000 kHz), and the sound is loaded onto the carrier. The carrier is like a delivery
                   truck: it does the traveling, and the sound is the cargo. Each station drives in its own lane.</p>
                <div class="ca-key"><strong>Key idea.</strong> A high carrier frequency gives a short wavelength (so a practical
                   antenna), and giving each station a different carrier frequency keeps them apart.</div>
                <div class="ca-warn"><strong>Radio waves are not sound.</strong> Your radio receives an electromagnetic wave
                   traveling at the speed of light. Only the speaker at the very end makes sound waves in the air.</div>`,
            },
            {
                h: 'Modulation: putting the sound on the carrier',
                html: R`
                <p>To <strong>modulate</strong> means to change something in step with a message. A carrier wave has three things
                   we can change: its <strong>amplitude</strong> (height), its <strong>frequency</strong>, or its
                   <strong>phase</strong> (timing). Changing the amplitude is <strong>AM, amplitude modulation</strong>, the
                   oldest way to broadcast voices (since the 1920s).</p>
                ${F.row(F.cap(WL.wave({ kind: 'sine', cycles: 1, h: 80, w: 250 }), '1. the sound (message)'), F.cap(WL.wave({ kind: 'sine', cycles: 16, h: 80, w: 250 }), '2. the carrier'))}
                ${F.row(F.cap(WL.wave({ kind: 'am', cycles: 16, m: 0.6, envelope: true, w: 280, h: 100 }), '3. AM: the carrier’s height follows the sound'))}
                <p>The dashed outline that traces the peaks is the <strong>envelope</strong>. It has exactly the shape of the
                   sound wave. Inside, the carrier still wiggles at its own high frequency.</p>
                <ul>
                    <li>A <strong>louder</strong> sound makes the envelope swing <strong>deeper</strong>.</li>
                    <li>A <strong>higher pitch</strong> makes the envelope rise and fall <strong>more times per second</strong>.</li>
                    <li><strong>Silence</strong> leaves a steady carrier of constant height.</li>
                </ul>
                <div class="ca-tip">Picture a flashlight shining at a friend far away while you turn a dimmer up and down in the rhythm
                   of a song. The light (carrier) does the traveling; its brightness (amplitude) carries the song.</div>`,
            },
            {
                h: 'Modulation depth: how deep is the swing?',
                html: R`
                <p>How strongly the sound changes the carrier is measured by the <strong>modulation index</strong> \(m\) (also
                   called the modulation depth). Read the largest and smallest heights of the envelope, \(V_{\max}\) and \(V_{\min}\):</p>
                ${F.row(amFig(9, 3))}
                <div class="ca-formula">\[ m = \frac{V_{\max} - V_{\min}}{V_{\max} + V_{\min}} \]</div>
                <p>For the wave above: \(m = \dfrac{9-3}{9+3} = \dfrac{6}{12} = 0.5\), or <strong>50%</strong>.</p>
                <p>Two more useful facts: the unmodulated carrier’s amplitude is the average,
                   \(V_c = \dfrac{V_{\max}+V_{\min}}{2}\), so \(V_{\max} = V_c(1+m)\) and \(V_{\min} = V_c(1-m)\).</p>
                <table>
                    <tr><th>\(m\)</th><th>What it looks like</th></tr>
                    <tr><td>0 (0%)</td><td>no swing at all: silence, a plain carrier</td></tr>
                    <tr><td>0.3–0.9</td><td>normal speech and music</td></tr>
                    <tr><td>1 (100%)</td><td>the envelope just touches zero at its lowest point</td></tr>
                    <tr><td>more than 1</td><td><strong>overmodulation</strong>: the envelope no longer matches the sound, causing harsh distortion and interference on nearby channels</td></tr>
                </table>
                <div class="ca-warn">\(V_{\max}\) and \(V_{\min}\) are both measured from the center line (zero) to the envelope, on the
                   same side. Do not use the full top-to-bottom height of the wave for one and not the other.</div>`,
            },
            {
                h: 'Sidebands and bandwidth',
                html: R`
                <p>Something surprising happens when you modulate a carrier: the AM wave contains new frequencies. A carrier at
                   \(f_c\) modulated by a single tone of frequency \(f_m\) is exactly the same as three steady waves added together:</p>
                ${F.row(lineSpec([{ f: 996, h: 30, top: 'lower', low: '996' }, { f: 1000, h: 64, top: 'carrier', low: '1000' }, { f: 1004, h: 30, top: 'upper', low: '1004' }], { min: 992, max: 1008 }))}
                <p>Example: a 1,000 kHz carrier with a 4 kHz tone contains 996, 1,000 and 1,004 kHz. The two new frequencies are the
                   <strong>lower sideband</strong> \(f_c - f_m\) and the <strong>upper sideband</strong> \(f_c + f_m\).</p>
                <p>Real sound contains many frequencies at once, so each sideband becomes a whole band, a mirror image on each side of the carrier:</p>
                ${F.row(WL.spectrum([{ f0: 995, f1: 999.7, label: 'lower', h: 26 }, { f0: 999.85, f1: 1000.15, h: 50, fill: '#7c93e8' }, { f0: 1000.3, f1: 1005, label: 'upper', h: 26 }], { min: 993, max: 1007, unit: 'kHz', ticks: [995, 1000, 1005] }))}
                <div class="ca-formula">\[ \text{AM bandwidth} = (f_c + f_{\max}) - (f_c - f_{\max}) = 2 \times f_{\max} \]</div>
                <p>where \(f_{\max}\) is the highest audio frequency sent. Audio up to 5 kHz needs a 10 kHz wide slice of the radio dial.</p>
                <div class="ca-key"><strong>Key idea.</strong> The bandwidth of AM is <em>twice</em> the highest audio frequency, no
                   matter what the carrier frequency is. The information is in the sidebands; the carrier itself carries no
                   sound, it is a reference.</div>`,
            },
            {
                h: 'The AM band and its towers',
                html: R`
                <p>In the United States the AM broadcast band runs from <strong>530 to 1,700 kHz</strong>. Stations sit on
                   multiples of <strong>10 kHz</strong>: 540, 550, 560, … 1,700 kHz. The number on the dial is the carrier
                   frequency in kHz.</p>
                ${F.row(WL.spectrum([{ f0: 995, f1: 1005, label: '1000' }, { f0: 1005, f1: 1015, label: '1010' }, { f0: 1015, f1: 1025, label: '1020' }], { min: 990, max: 1030, unit: 'kHz', ticks: [995, 1005, 1015, 1025] }))}
                <p>How many channels is that? From 540 to 1,700 in steps of 10: \(\dfrac{1700-540}{10}+1 = 117\) channels
                   (count the fence posts: don’t forget the \(+1\)). Most of Europe, Africa and Asia instead space stations
                   <strong>9 kHz</strong> apart, from 531 to 1,602 kHz.</p>
                <p>With 10 kHz spacing, a station sending audio up to 5 kHz fits exactly in its slot. In practice US stations may
                   send audio up to about 10 kHz, so stations in the same area are never given neighboring channels.</p>
                <p><strong>Wavelengths.</strong> AM carriers have long wavelengths: at 1,000 kHz,
                   \(\lambda = \dfrac{300{,}000{,}000}{1{,}000{,}000} = 300\) m. A quarter-wave antenna is 75 m tall, which is why AM
                   stations use tall steel towers. Usually the whole tower is the antenna, standing on an insulator at its base.</p>
                <div class="ca-tip">Shortcut with \(f\) in kHz: \(\lambda\text{ (m)} = \dfrac{300{,}000}{f\text{ (kHz)}}\), and a
                   quarter wave is \(\dfrac{75{,}000}{f\text{ (kHz)}}\) m.</div>`,
            },
            {
                h: 'Inside an AM receiver',
                html: R`
                <p>A receiver undoes the modulation: it recovers the sound from the carrier. This is called
                   <strong>demodulation</strong> or <strong>detection</strong>. The simplest receiver has five parts:</p>
                ${F.row(chainFig())}
                <p><strong>The detector</strong> is a diode and a capacitor, an <strong>envelope detector</strong>:</p>
                ${F.row(F.cap(detFig(0), 'AM signal in'), F.cap(detFig(1), 'diode: one-way, keeps the top half'), F.cap(detFig(2), 'capacitor: smooths away the carrier'))}
                <ul>
                    <li>The <strong>diode</strong> lets current flow only one way, so the bottom half of the wave is removed. (Without
                       this, the ups and downs would cancel out and you would hear nothing.)</li>
                    <li>The <strong>capacitor</strong> charges up at each peak and can only drain slowly, so it cannot follow the
                       fast carrier wiggles. It follows the slow envelope instead, which is the sound.</li>
                </ul>
                <p>A <strong>crystal radio</strong> is exactly this circuit with no amplifier and no battery: a long wire antenna,
                   a coil and capacitor, a crystal or diode detector, and a sensitive earphone. All of its energy comes from the
                   radio wave itself, so it only works for strong, nearby stations.</p>
                <div class="ca-tip">Modern AM radios use a cleverer design called the <strong>superheterodyne</strong>: they shift
                   whichever station you choose to one fixed frequency, usually 455 kHz, where it is easy to filter and amplify.</div>`,
            },
            {
                h: 'Tuning: the LC circuit',
                html: R`
                <p>The antenna picks up every station at once. The <strong>tuned circuit</strong>, a coil (inductance \(L\)) and a
                   capacitor (capacitance \(C\)), responds strongly to just one frequency, its <strong>resonant frequency</strong>:</p>
                ${F.row(lcFig())}
                <div class="ca-formula">\[ f = \frac{1}{2\pi\sqrt{LC}} \qquad (L \text{ in henries},\ C \text{ in farads},\ f \text{ in hertz}) \]</div>
                <p>It is like a playground swing: push at its natural rhythm and it swings higher and higher; push at any other rhythm
                   and little happens. The tuning knob turns a <strong>variable capacitor</strong>, changing \(C\) and so the
                   station you hear.</p>
                <p><strong>Example.</strong> \(L = 240\ \mu\text{H} = 240\times10^{-6}\) H and \(C = 100\) pF \(= 100\times10^{-12}\) F:</p>
                <div class="ca-formula">\[ \sqrt{LC} = \sqrt{240\times10^{-6}\times100\times10^{-12}} = 1.549\times10^{-7} \]
                   \[ f = \frac{1}{2\pi \times 1.549\times10^{-7}} \approx 1{,}027{,}000 \text{ Hz} \approx 1{,}027 \text{ kHz} \]</div>
                <p>To find the capacitor for a station, rearrange: \(C = \dfrac{1}{(2\pi f)^2 L}\).</p>
                <div class="ca-key"><strong>Key idea.</strong> \(f\) depends on \(\dfrac{1}{\sqrt{C}}\): make \(C\) four times bigger and
                   the frequency halves; nine times bigger and it drops to a third. To tune lower, turn up the capacitance.</div>
                <div class="ca-warn">Convert first: 1 µH \(=10^{-6}\) H and 1 pF \(=10^{-12}\) F. Handy shortcut for this lesson:
                   with \(L\) in µH and \(C\) in pF, \(f\text{ (kHz)} = \dfrac{1{,}000{,}000}{2\pi\sqrt{LC}}\).</div>`,
            },
            {
                h: 'Strengths and weaknesses of AM',
                html: R`
                <table>
                    <tr><th>Strengths</th><th>Weaknesses</th></tr>
                    <tr><td>Very simple, cheap receivers (even a crystal radio with no battery)</td><td><strong>Noise and static.</strong> Lightning, motors, power lines and dimmers make radio noise that changes the amplitude, and an AM receiver hears every amplitude change as sound.</td></tr>
                    <tr><td>Long range: by day the waves hug the ground (ground waves) for over 100 km</td><td><strong>Narrow channels</strong> (10 kHz) mean duller sound than FM, and no stereo on most radios</td></tr>
                    <tr><td>At night, sky waves can carry stations hundreds or thousands of kilometers</td><td><strong>Wasteful:</strong> most of the power goes into the carrier, which carries no sound</td></tr>
                </table>
                <p><strong>Day and night.</strong> In daytime a low layer of the ionosphere soaks up AM sky waves. After sunset that
                   layer fades, and the waves bounce off higher layers and come back to Earth far away. That is why you can hear
                   distant AM stations at night, and why many stations must lower their power after dark to avoid interfering
                   with stations on the same frequency in other cities.</p>
                <p><strong>Power.</strong> With carrier power \(P_c\) and modulation index \(m\) (for a steady tone), the total power is</p>
                <div class="ca-formula">\[ P_{\text{total}} = P_c\left(1 + \frac{m^2}{2}\right), \qquad P_{\text{sidebands}} = P_c \cdot \frac{m^2}{2} \]</div>
                <p>Even at 100% modulation the sidebands get only \(\frac12 P_c\), so two-thirds of the power is in the carrier. The
                   largest US AM stations run 50 kW carriers.</p>
                <div class="ca-tip">AM is not just old radio: airplanes still talk to control towers with AM voice radio, between
                   118 and 137 MHz, partly because two pilots talking at once are both heard instead of one blocking the other.</div>`,
            },
        ],

        summary: [
            { topic: 'Carrier', points: [
                'Sound sent directly would need huge antennas and every station would overlap.',
                'Each station uses its own high-frequency carrier; modulation loads the sound onto it.',
            ] },
            { topic: 'AM wave', points: [
                'The amplitude (envelope) follows the sound.',
                R`\(m=\frac{V_{\max}-V_{\min}}{V_{\max}+V_{\min}}\); \(m>1\) is overmodulation.`,
                R`Sidebands at \(f_c\pm f_m\); bandwidth \(=2f_{\max}\).`,
            ] },
            { topic: 'The AM band', points: [
                'US: 530–1,700 kHz, stations every 10 kHz (540 … 1,700): 117 channels.',
                R`\(\lambda\) in the hundreds of meters → tall towers (quarter-wave \(=75{,}000/f_{\text{kHz}}\) m).`,
            ] },
            { topic: 'Receiver', points: [
                'Antenna → tuned LC circuit → detector (diode + capacitor) → amplifier → speaker.',
                R`\(f=\frac{1}{2\pi\sqrt{LC}}\); bigger \(C\) → lower frequency.`,
                'Weak points: static from lightning and motors; far reach at night by sky waves.',
            ] },
        ],

        examples: [
            {
                title: 'Why not send sound directly?',
                q: R`What would be the wavelength of a radio wave at 2,000 Hz (a whistle’s pitch)? How tall would a quarter-wave antenna be?`,
                steps: [
                    R`\(\lambda = \dfrac{c}{f} = \dfrac{300{,}000{,}000}{2{,}000} = 150{,}000\) m = 150 km.`,
                    R`A quarter of that: \(150 \div 4 = 37.5\) km, far taller than any tower. That is why we need a high-frequency carrier.`,
                ],
                answer: R`150 km; 37.5 km`,
            },
            {
                title: 'Modulation index from a waveform',
                q: R`The AM wave below has \(V_{\max} = 10\) V and \(V_{\min} = 4\) V. Find the modulation index as a percentage.`,
                fig: amFig(10, 4),
                steps: [
                    R`\(m = \dfrac{V_{\max}-V_{\min}}{V_{\max}+V_{\min}} = \dfrac{10-4}{10+4} = \dfrac{6}{14}\).`,
                    R`\(\dfrac{6}{14} \approx 0.429\), so about 42.9%.`,
                ],
                answer: R`about 42.9%`,
            },
            {
                title: 'Sidebands and bandwidth',
                q: R`A station at 880 kHz is modulated by a 3 kHz tone. What frequencies does it send, and what is its bandwidth?`,
                fig: lineSpec([{ f: 877, h: 30, top: 'lower', low: '877' }, { f: 880, h: 64, top: 'carrier', low: '880' }, { f: 883, h: 30, top: 'upper', low: '883' }], { min: 874, max: 886 }),
                steps: [
                    R`Lower sideband: \(880 - 3 = 877\) kHz. Upper sideband: \(880 + 3 = 883\) kHz.`,
                    R`Bandwidth \(= 883 - 877 = 6\) kHz \(= 2\times 3\) kHz.`,
                ],
                answer: R`877, 880 and 883 kHz; 6 kHz`,
            },
            {
                title: 'Counting channels',
                q: R`How many US AM channels are there from 1,000 kHz to 1,500 kHz, including both?`,
                steps: [
                    R`The gap is \(1500 - 1000 = 500\) kHz, which is \(500 \div 10 = 50\) steps.`,
                    R`50 steps join 51 channels (fence posts!): 1,000, 1,010, …, 1,500.`,
                ],
                answer: R`51 channels`,
            },
            {
                title: 'How tall is the tower?',
                q: R`A station broadcasts at 750 kHz from a quarter-wave tower. How tall is the tower? ${C_NOTE}`,
                steps: [
                    R`\(\lambda = \dfrac{300{,}000{,}000}{750{,}000} = 400\) m.`,
                    R`Quarter wave: \(400 \div 4 = 100\) m. (Shortcut: \(75{,}000 \div 750 = 100\).)`,
                ],
                answer: R`100 m`,
            },
            {
                title: 'Choosing the capacitor',
                q: R`A radio’s coil has \(L = 250\ \mu\text{H}\). What capacitance tunes it to a station at 1,000 kHz? Answer in pF.`,
                steps: [
                    R`\(C = \dfrac{1}{(2\pi f)^2 L}\) with \(f = 1{,}000{,}000\) Hz and \(L = 250\times10^{-6}\) H.`,
                    R`\((2\pi \times 10^6)^2 = 3.948\times10^{13}\); times \(2.5\times10^{-4}\) gives \(9.87\times10^{9}\).`,
                    R`\(C = \dfrac{1}{9.87\times10^{9}} \approx 1.01\times10^{-10}\) F \(\approx 101\) pF.`,
                ],
                answer: R`about 101 pF`,
            },
        ],

        practice: [
            {
                id: 'carrier-why', name: 'Carriers and modulation: the ideas', level: 1,
                gen(rng) {
                    const Q = [
                        ['Why can’t a station simply send its sound frequencies (20 Hz to 20 kHz) as radio waves?', 'The antenna would need to be kilometers long, and every station would overlap on the same frequencies', ['Sound waves are too fast for antennas to handle', 'Low frequencies cannot travel through air at all', 'It would work fine; stations just choose not to'], 'Low frequencies mean huge wavelengths, and one shared range would mix every station together.'],
                        ['In radio, “modulation” means…', 'changing a carrier wave (its amplitude, frequency or phase) in step with the message', ['making the sound louder before sending it', 'turning radio waves into sound waves in the air', 'picking a frequency for a new station'], 'The message changes some property of the carrier.'],
                        ['In AM, which property of the carrier follows the sound?', 'its amplitude (height)', ['its frequency', 'its speed', 'its wavelength'], 'AM = amplitude modulation: the height of the carrier follows the sound.'],
                        ['What is a carrier wave?', 'a steady high-frequency radio wave that the message rides on', ['the sound wave from the announcer’s voice', 'the electric current in the speaker', 'the cable from the studio to the tower'], 'The carrier does the traveling; the message is loaded onto it.'],
                        ['Two AM stations in the same city must…', 'use different carrier frequencies so their signals do not overlap', ['use different volumes', 'point their towers in different directions', 'always broadcast at different times of day'], 'Different carrier frequencies keep their sidebands in separate parts of the dial.'],
                        ['What does “AM” stand for in AM radio?', 'Amplitude Modulation', ['Audio Music', 'Antenna Mode', 'Air Microwaves'], 'AM stands for amplitude modulation.'],
                        ['When an AM station plays silence, what does it transmit?', 'a steady carrier with constant amplitude', ['nothing at all', 'random noise', 'a carrier whose frequency keeps changing'], 'With no sound there is nothing to modulate, so the plain carrier remains.'],
                        ['A louder sound makes the AM wave…', 'swing more in amplitude (deeper modulation)', ['change to a higher carrier frequency', 'travel faster', 'have a longer wavelength'], 'Loudness sets how deep the envelope swings.'],
                        ['A higher-pitched sound makes the envelope of an AM wave…', 'rise and fall more times per second', ['become taller', 'move to a higher carrier frequency', 'rise and fall more slowly'], 'The envelope copies the sound wave, so a higher pitch means faster ups and downs.'],
                        ['The radio wave that reaches your car’s antenna is…', 'an electromagnetic wave traveling at the speed of light', ['a sound wave too high for people to hear', 'a sound wave that travels very fast through the air', 'a stream of electrons flying from the tower'], 'Radio waves are electromagnetic, like light; only the speaker makes sound.'],
                        ['Compared with the audio it carries, an AM carrier’s frequency is…', 'much higher', ['much lower', 'exactly the same', 'unrelated: it can be higher or lower'], 'Carriers are hundreds of kHz; audio is at most about 20 kHz.'],
                        ['Which needs the taller antenna: a 600 kHz AM station or a 100 MHz FM station?', 'the 600 kHz AM station, because its wavelength is much longer', ['the 100 MHz FM station, because its frequency is higher', 'both need the same height', 'neither needs an antenna'], 'Lower frequency means longer wavelength, and antenna size goes with wavelength.'],
                        ['Why is AM called “amplitude” modulation?', 'Because the sound is carried by changes in the height of the carrier wave', ['Because it amplifies the voice', 'Because it only works in the morning (a.m.)', 'Because the antenna is very tall'], 'Amplitude means the height of a wave.'],
                        ['A station’s dial number (like 1010 on the AM dial) tells you…', 'its carrier frequency', ['how loud it is', 'how far away it is', 'how many people listen'], '1010 on the AM dial means a carrier of 1,010 kHz.'],
                        ['The dashed line tracing the peaks of an AM wave is the envelope. Its shape matches…', 'the sound being sent', ['the carrier wave', 'the shape of the antenna', 'the noise in the air'], 'The envelope is the message: that is what the detector recovers.'],
                    ];
                    const k = rng.int(0, Q.length - 1), [q, right, wrong, why] = Q[k];
                    return mk(q, CA.mc(rng, right, wrong), `${cap(right)}. ${why}`, { t: 'concept', k }, k === Q.length - 1 ? WL.wave({ kind: 'am', cycles: 14, m: 0.6, envelope: true }) : undefined);
                },
            },
            {
                id: 'sideband-freqs', name: 'Sideband frequencies', level: 1,
                gen(rng) {
                    const fc = amCh(rng), fm = rng.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 0.44, 0.6]), up = rng.bool(), call = rng.pick(CALLS);
                    const tone = fm < 1 ? `${fmt(fm * 1000)} Hz` : `${fmt(fm)} kHz`;
                    const v = up ? fc + fm : fc - fm;
                    return mk(R`${cap(call)} has a carrier at ${fmt(fc)} kHz. It broadcasts a steady ${tone} test tone. What is the frequency of the ${up ? 'upper' : 'lower'} sideband, in kHz?`,
                        A(v, 'kHz'), R`${fm < 1 ? R`${tone} \(= ${tn(fm)}\) kHz. ` : ''}${up ? 'Upper' : 'Lower'} sideband \(= f_c ${up ? '+' : '-'} f_m = ${tn(fc)} ${up ? '+' : '-'} ${tn(fm)} = ${tn(v)}\) kHz.`, { t: 'sb', fc, fm, up });
                },
            },
            {
                id: 'am-bandwidth', name: 'AM bandwidth = 2 × highest audio frequency', level: 1,
                gen(rng) {
                    const t = rng.int(0, 2), fmx = rng.pick([2.5, 3, 3.4, 4, 4.5, 5, 6, 7.5, 8, 9, 10, 12, 15]);
                    const what = rng.pick(['a talk show', 'a sports broadcast', 'a weather report', 'old music recordings', 'a news station', 'an emergency broadcast', 'a ball game']);
                    if (t === 0) return mk(R`An AM station sending ${what} limits its audio to frequencies up to ${fmt(fmx)} kHz. What bandwidth does its signal take up, in kHz?`, A(2 * fmx, 'kHz'), R`Bandwidth \(= 2 f_{\max} = 2\times ${tn(fmx)} = ${tn(2 * fmx)}\) kHz.`, { t: 'bw', fmx, dir: 0 });
                    if (t === 1) return mk(R`An AM signal carrying ${what} is ${fmt(2 * fmx)} kHz wide. What is the highest audio frequency it can carry, in kHz?`, A(fmx, 'kHz'), R`\(f_{\max} = \text{bandwidth}\div 2 = ${tn(2 * fmx)}\div 2 = ${tn(fmx)}\) kHz.`, { t: 'bw', fmx, dir: 1 });
                    const fc = amCh(rng);
                    return mk(R`An AM station’s signal stretches from ${fmt(fc - fmx)} kHz to ${fmt(fc + fmx)} kHz. What is the highest audio frequency it is sending, in kHz?`, A(fmx, 'kHz'), R`Bandwidth \(= ${tn(fc + fmx)} - ${tn(fc - fmx)} = ${tn(2 * fmx)}\) kHz, and \(f_{\max}\) is half of that: ${fmt(fmx)} kHz.`, { t: 'bw', fmx, dir: 1 });
                },
            },
            {
                id: 'am-wavelength', name: 'Wavelength of an AM station', level: 1,
                gen(rng) {
                    const fc = amCh(rng), call = rng.pick(CALLS);
                    if (rng.bool(0.7)) {
                        const lam = 300000 / fc;
                        return mk(R`${cap(call)} broadcasts at ${fmt(fc)} kHz. What is the wavelength of its carrier, to the nearest meter? ${C_NOTE}`, AR(lam, 0, 'm'),
                            R`\(\lambda = \dfrac{c}{f} = \dfrac{300{,}000{,}000}{${tn(fc * 1000)}} \approx ${tn(CA.round(lam, 1))}\) m \(\approx ${tn(Math.round(lam))}\) m.`, { t: 'lam', fc });
                    }
                    const lam = rng.pick([200, 250, 300, 375, 400, 500, 240, 480, 600, 220, 330]), f = 300000 / lam;
                    return mk(R`An AM station’s carrier has a wavelength of ${lam} m. What is its frequency in kHz${isInt(f) ? '' : ', to the nearest kHz'}? ${C_NOTE}`, isInt(f) ? A(f, 'kHz') : AR(f, 0, 'kHz'),
                        R`\(f = \dfrac{c}{\lambda} = \dfrac{300{,}000{,}000}{${lam}} = ${tn(CA.round(f * 1000, 0))}\) Hz \(\approx ${tn(CA.round(f, isInt(f) ? 0 : 1))}\) kHz.`, { t: 'lamf', lam });
                },
            },
            {
                id: 'am-dial', name: 'Reading the AM dial', level: 1,
                gen(rng) {
                    const t = rng.int(0, 2), fc = amCh(rng);
                    if (t === 0) {
                        const wrong = [`${fmt(fc + 5 > 1700 ? fc - 5 : fc + 5)} kHz`, `${fmt(10 * rng.int(172, 199))} kHz`, `${fmt(10 * rng.int(20, 50))} kHz`, `${fmt(rng.int(881, 1079) / 10)} MHz`];
                        return mk('Which of these could be the carrier frequency of a US AM broadcast station?', CA.mc(rng, `${fmt(fc)} kHz`, rng.sample(wrong, 3)),
                            R`US AM stations sit on multiples of 10 kHz from 540 to 1,700 kHz. Only ${fmt(fc)} kHz fits.`, { t: 'dial', fc });
                    }
                    if (t === 1) {
                        const call = rng.pick(CALLS);
                        return mk(R`A radio dial shows ${call} at ${fmt(fc)} on the AM band. What is its carrier frequency?`, CA.mc(rng, `${fmt(fc)} kHz`, [`${fmt(fc)} MHz`, `${fmt(fc)} Hz`, `${fmt(fc / 10)} MHz`]),
                            R`AM dial numbers are in kilohertz: ${fmt(fc)} kHz \(= ${tn(fc / 1000)}\) MHz.`, { t: 'dial', fc });
                    }
                    const f0 = 10 * rng.int(54, 165), up = rng.bool(), n = rng.int(1, 4);
                    const v = up ? f0 + 10 * n : f0 - 10 * n;
                    if (v < 540) return this.gen(rng);
                    const ord = ['', 'next', 'second', 'third', 'fourth'][n];
                    return mk(R`On the US AM band, what is the frequency of the ${ord} channel ${up ? 'above' : 'below'} ${fmt(f0)} kHz, in kHz?`, A(v, 'kHz'),
                        R`Channels are 10 kHz apart: \(${tn(f0)} ${up ? '+' : '-'} ${n}\times 10 = ${tn(v)}\) kHz.`, { t: 'dialn', f0, n, up });
                },
            },
            {
                id: 'mod-index-fig', name: 'Modulation index from a waveform', level: 2,
                gen(rng) {
                    let a, b;
                    do { a = rng.int(3, 20); b = rng.int(1, a - 1); } while (!isInt(100 * (a - b) / (a + b)) || (a - b) / (a + b) < 0.2);
                    const scale = rng.pick([1, 1, 0.5, 0.1]), Vx = a * scale, Vn = b * scale, mm = (a - b) / (a + b);
                    const asPct = rng.bool(0.6);
                    return mk(R`The figure shows an AM wave. Find the modulation index ${asPct ? 'as a percentage' : 'as a decimal'}.`, asPct ? A(100 * mm, '%') : A(mm, ''),
                        R`\(m = \dfrac{${tn(Vx)}-${tn(Vn)}}{${tn(Vx)}+${tn(Vn)}} = \dfrac{${tn(CA.round(Vx - Vn, 4))}}{${tn(CA.round(Vx + Vn, 4))}} = ${tn(mm)}\)${asPct ? R` \(= ${tn(100 * mm)}\%\)` : ''}.`, { t: 'mfig', Vx, Vn, pct: asPct }, amFig(Vx, Vn));
                },
            },
            {
                id: 'mod-index-reverse', name: 'Vmax, Vmin and the carrier', level: 2,
                gen(rng) {
                    const t = rng.pick([0, 1, 2, 3, 3]), Vc = rng.pick([2, 4, 5, 6, 8, 10, 12, 15, 20, 25, 40, 50]), mp = rng.pick([20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 100]), mm = mp / 100;
                    const Vx = Vc * (1 + mm), Vn = Vc * (1 - mm);
                    if (t === 0) return mk(R`An unmodulated carrier has amplitude ${Vc} V. It is amplitude-modulated to ${mp}%. What is \(V_{\max}\), the largest height of the envelope, in volts?`, A(Vx, 'V'), R`\(V_{\max} = V_c(1+m) = ${Vc}\times ${tn(1 + mm)} = ${tn(Vx)}\) V.`, { t: 'rev', Vc, mm, want: 'max' });
                    if (t === 1) return mk(R`An unmodulated carrier has amplitude ${Vc} V. It is amplitude-modulated to ${mp}%. What is \(V_{\min}\), the smallest height of the envelope, in volts?`, A(Vn, 'V'), R`\(V_{\min} = V_c(1-m) = ${Vc}\times ${tn(1 - mm)} = ${tn(Vn)}\) V.`, { t: 'rev', Vc, mm, want: 'min' });
                    if (t === 2) return mk(R`An AM wave has \(V_{\max} = ${tn(Vx)}\) V and \(V_{\min} = ${tn(Vn)}\) V. What was the amplitude of the carrier before modulation, in volts?`, A(Vc, 'V'), R`\(V_c = \dfrac{V_{\max}+V_{\min}}{2} = \dfrac{${tn(Vx)}+${tn(Vn)}}{2} = ${Vc}\) V.`, { t: 'rev', Vx, Vn, want: 'vc' });
                    if (mm === 1) return this.gen(rng);
                    return mk(R`An AM wave has \(V_{\max} = ${tn(Vx)}\) V and a modulation index of ${mp}%. What is \(V_{\min}\), in volts?`, A(Vn, 'V'),
                        R`\(V_c = \dfrac{V_{\max}}{1+m} = \dfrac{${tn(Vx)}}{${tn(1 + mm)}} = ${Vc}\) V, so \(V_{\min} = V_c(1-m) = ${tn(Vn)}\) V.`, { t: 'rev', Vx, mm, want: 'min2' });
                },
            },
            {
                id: 'am-channels', name: 'Counting AM channels', level: 2,
                gen(rng) {
                    const t = rng.int(0, 3);
                    if (t === 0) {
                        let a, b; do { a = amCh(rng); b = amCh(rng); } while (b - a < 50);
                        return mk(R`How many US AM channels (every 10 kHz) are there from ${fmt(a)} kHz to ${fmt(b)} kHz, including both ends?`, A((b - a) / 10 + 1, 'channels'),
                            R`\(\dfrac{${tn(b)}-${tn(a)}}{10} + 1 = ${(b - a) / 10} + 1 = ${(b - a) / 10 + 1}\) channels.`, { t: 'ch', a, b, s: 10 });
                    }
                    if (t === 1) {
                        let i, j; do { i = rng.int(0, 119); j = rng.int(0, 119); } while (j - i < 6);
                        const a = 531 + 9 * i, b = 531 + 9 * j;
                        return mk(R`In Europe, AM stations are spaced 9 kHz apart, starting at 531 kHz. How many channels are there from ${fmt(a)} kHz to ${fmt(b)} kHz, including both?`, A(j - i + 1, 'channels'),
                            R`\(\dfrac{${tn(b)}-${tn(a)}}{9} + 1 = ${j - i} + 1 = ${j - i + 1}\) channels.`, { t: 'ch', a, b, s: 9 });
                    }
                    if (t === 2) {
                        const n = rng.int(2, 117);
                        return mk(R`Number the US AM channels in order, with 540 kHz as channel 1, 550 kHz as channel 2, and so on. What is the frequency of channel ${n}, in kHz?`, A(540 + 10 * (n - 1), 'kHz'),
                            R`Channel ${n} is \(${n}-1=${n - 1}\) steps above 540: \(540 + ${n - 1}\times 10 = ${tn(540 + 10 * (n - 1))}\) kHz.`, { t: 'chn', n });
                    }
                    const sp = rng.pick([5, 8, 9, 10, 20, 25]), lo = 10 * rng.int(50, 100), w = sp * rng.int(10, 60), hi = lo + w;
                    return mk(R`A country puts radio channels every ${sp} kHz from ${fmt(lo)} kHz to ${fmt(hi)} kHz, with a channel at each end. How many channels fit?`, A(w / sp + 1, 'channels'),
                        R`\(\dfrac{${tn(hi)}-${tn(lo)}}{${sp}} + 1 = ${w / sp} + 1 = ${w / sp + 1}\).`, { t: 'ch', a: lo, b: hi, s: sp });
                },
            },
            {
                id: 'tower-height', name: 'How tall is the AM tower?', level: 2,
                gen(rng) {
                    const fc = amCh(rng), call = rng.pick(CALLS), t = rng.int(0, 2);
                    if (t === 0) { const hgt = 75000 / fc; return mk(R`${cap(call)} broadcasts at ${fmt(fc)} kHz from a quarter-wave tower. How tall is the tower, to the nearest meter? ${C_NOTE}`, AR(hgt, 0, 'm'), R`\(\lambda = \dfrac{300{,}000{,}000}{${tn(fc * 1000)}} \approx ${tn(CA.round(300000 / fc, 1))}\) m; a quarter is \(\approx ${tn(CA.round(hgt, 1))}\) m.`, { t: 'tower', fc, frac: 0.25 }); }
                    if (t === 1) { const hgt = 150000 / fc; return mk(R`${cap(call)} broadcasts at ${fmt(fc)} kHz from a half-wave tower (half a wavelength tall). How tall is it, to the nearest meter? ${C_NOTE}`, AR(hgt, 0, 'm'), R`\(\lambda = \dfrac{300{,}000{,}000}{${tn(fc * 1000)}} \approx ${tn(CA.round(300000 / fc, 1))}\) m; half is \(\approx ${tn(CA.round(hgt, 1))}\) m.`, { t: 'tower', fc, frac: 0.5 }); }
                    const hgt = rng.int(45, 135), f = 75000 / hgt;
                    return mk(R`An AM tower is ${hgt} m tall and is a quarter wavelength high. What carrier frequency is it designed for, to the nearest kHz? ${C_NOTE}`, AR(f, 0, 'kHz'),
                        R`\(\lambda = 4\times ${hgt} = ${4 * hgt}\) m, so \(f = \dfrac{300{,}000{,}000}{${4 * hgt}} \approx ${tn(CA.round(f * 1000, 0))}\) Hz \(\approx ${tn(Math.round(f))}\) kHz.`, { t: 'towerf', hgt });
                },
            },
            {
                id: 'lc-tune-f', name: 'Resonant frequency of an LC circuit', level: 2,
                gen(rng) {
                    let L, C, f;
                    do { L = rng.pick([100, 150, 200, 220, 240, 250, 270, 300, 330, 350, 400, 470, 500]); C = rng.int(4, 80) * 5; f = fLC(L, C); } while (f < 450 || f > 2000);
                    const what = rng.pick(['crystal radio', 'pocket radio', 'science-kit radio', 'car radio’s front end', 'antique tube radio']);
                    return mk(R`The tuned circuit of a ${what} has \(L = ${L}\ \mu\text{H}\) and \(C = ${C}\) pF. What frequency does it tune to? Give your answer in kHz, to the nearest kHz.`,
                        AR(f, 0, 'kHz'), R`\(f = \dfrac{1}{2\pi\sqrt{${L}\times10^{-6}\times${C}\times10^{-12}}} = \dfrac{1}{2\pi\times ${tn(CA.round(Math.sqrt(L * C) / 1000, 4))}\times10^{-6}} \approx ${tn(Math.round(f * 1000))}\) Hz \(\approx ${tn(Math.round(f))}\) kHz.`, { t: 'lcf', L, C });
                },
            },
            {
                id: 'receiver-chain', name: 'Inside the receiver', level: 2,
                gen(rng) {
                    const Q = [
                        ['Which is the correct order of parts in a simple AM receiver?', 'antenna → tuned circuit → detector → amplifier → speaker', ['antenna → detector → tuned circuit → amplifier → speaker', 'tuned circuit → antenna → amplifier → detector → speaker', 'antenna → amplifier → speaker → tuned circuit → detector'], 'First catch, then choose a station, then recover the sound, then make it louder, then play it.'],
                        ['What does the tuned (LC) circuit in a radio do?', 'It picks out one station’s frequency and rejects the others', ['It makes the sound louder', 'It turns radio waves into sound waves', 'It stores energy like a battery'], 'It resonates at one frequency, set by L and C.'],
                        ['In an envelope detector, what does the diode do?', 'It lets current through in one direction only, removing the bottom half of the wave', ['It amplifies the signal', 'It chooses which station to play', 'It changes the carrier frequency'], 'Without it, the up and down halves would average to zero.'],
                        ['In an envelope detector, what does the capacitor do?', 'It smooths away the fast carrier wiggles, leaving the slow envelope (the sound)', ['It chooses which station to play', 'It reverses the current', 'It blocks all sound frequencies'], 'It charges at each peak and cannot drain fast enough to follow the carrier.'],
                        ['A crystal radio has no battery. Where does its energy come from?', 'From the radio wave itself, caught by the antenna', ['From the crystal, which slowly runs down', 'From the earphone', 'From the heat of the room'], 'The transmitter’s wave delivers a tiny amount of power: enough for an earphone.'],
                        ['Turning the tuning knob of a simple radio usually changes…', 'the capacitance of the tuned circuit, which changes its resonant frequency', ['the volume of the speaker', 'the length of the antenna', 'the frequency of the station’s transmitter'], 'f = 1/(2π√(LC)), so changing C changes the station.'],
                        ['Which part turns the electrical sound signal back into sound waves in the air?', 'the speaker', ['the antenna', 'the diode', 'the tuned circuit'], 'The speaker cone pushes the air.'],
                        ['Why does a radio need an amplifier after the detector?', 'The recovered sound signal is far too weak to drive a speaker', ['To raise the carrier frequency', 'To pick the right station', 'To remove the bottom half of the wave'], 'The antenna gathers only microwatts; a speaker needs much more.'],
                        ['Most AM radios are superheterodynes: they shift every station to one fixed intermediate frequency. What is it, usually?', '455 kHz', ['10.7 MHz', '44.1 kHz', '60 Hz'], '455 kHz is the usual AM intermediate frequency (10.7 MHz is the usual one in FM radios).'],
                        ['Why does a crystal radio only work well with a long wire antenna?', 'With no battery or amplifier, it needs to catch as much of the radio wave’s energy as it can', ['A long wire changes AM into FM', 'The wire must reach the station’s tower', 'Long wires remove all static'], 'All of its power comes from the wave, so a bigger antenna gives a louder earphone.'],
                        ['If the capacitor were left out of an envelope detector, the output would…', 'still contain the fast carrier wiggles instead of a smooth sound wave', ['become perfectly smooth anyway', 'switch to a different station', 'be twice as loud and perfectly clear'], 'The capacitor is the part that smooths the half-waves into the envelope.'],
                        ['Every station reaches the antenna at the same time. What lets you hear only one?', 'The tuned circuit resonates strongly at just one frequency', ['The antenna points at one tower', 'The speaker can only play one station', 'The diode blocks all but the loudest station'], 'Resonance picks out the station whose carrier matches f = 1/(2π√(LC)).'],
                        ['“Demodulation” means…', 'recovering the original message from the modulated carrier', ['adding the message onto the carrier', 'choosing a station', 'making the radio wave stronger'], 'Modulation puts the message on; demodulation takes it off.'],
                    ];
                    const k = rng.int(0, Q.length - 1), [q, right, wrong, why] = Q[k];
                    return mk(q, CA.mc(rng, right, wrong), `${cap(right)}. ${why}`, { t: 'concept', k });
                },
            },
            {
                id: 'spectrum-read', name: 'Reading an AM spectrum', level: 2,
                gen(rng) {
                    const fc = amCh(rng), fm = rng.pick([1, 1.5, 2, 2.5, 3, 4, 5]), t = rng.int(0, 2), lo = fc - fm, hi = fc + fm;
                    const lines = l => [{ f: lo, h: 30, top: 'lower', low: l[0] }, { f: fc, h: 64, top: 'carrier', low: l[1] }, { f: hi, h: 30, top: 'upper', low: l[2] }];
                    const opt = { min: fc - 2.2 * fm, max: fc + 2.2 * fm };
                    if (t === 0) return mk(R`The figure shows the spectrum of an AM station sending one steady tone. What is the carrier frequency, in kHz?`, A(fc, 'kHz'),
                        R`The carrier is exactly halfway between the sidebands: \(\dfrac{${tn(lo)}+${tn(hi)}}{2} = ${tn(fc)}\) kHz.`, { t: 'spec', lo, hi, want: 'fc' }, lineSpec(lines([fmt(lo), '?', fmt(hi)]), opt));
                    if (t === 1) {
                        const useLow = rng.bool();
                        return mk(R`The figure shows the spectrum of an AM station sending one steady tone. What is the frequency of the tone, in kHz?`, A(fm, 'kHz'),
                            R`The tone frequency is the gap between the carrier and a sideband: ${useLow ? R`\(${tn(fc)} - ${tn(lo)}` : R`\(${tn(hi)} - ${tn(fc)}`} = ${tn(fm)}\) kHz.`, { t: 'spec', fc, lo, hi, want: 'fm' }, lineSpec(lines(useLow ? [fmt(lo), fmt(fc), ''] : ['', fmt(fc), fmt(hi)]), opt));
                    }
                    return mk(R`The figure shows the spectrum of an AM station sending one steady tone. What bandwidth does the signal occupy, in kHz?`, A(2 * fm, 'kHz'),
                        R`The upper sideband is \(${tn(hi)} - ${tn(fc)} = ${tn(fm)}\) kHz above the carrier, and the lower one is the same distance below, so the width is \(2\times ${tn(fm)} = ${tn(2 * fm)}\) kHz.`, { t: 'spec', fc, hi, want: 'bw' }, lineSpec(lines(['', fmt(fc), fmt(hi)]), opt));
                },
            },
            {
                id: 'am-weakness', name: 'Static, night signals and AM’s limits', level: 2,
                gen(rng) {
                    const Q = [
                        ['Why do thunderstorms cause crackles and pops on AM radio?', 'Lightning gives off radio noise that changes the amplitude, and an AM receiver hears amplitude changes as sound', ['Thunder is loud enough to shake the radio’s speaker', 'Rain slows radio waves down', 'Lightning changes the station’s carrier frequency'], 'In AM the sound is the amplitude, so any extra amplitude change is heard.'],
                        ['Why can you often hear far-away AM stations at night but not in the day?', 'After sunset the lower ionosphere fades, so sky waves bounce off higher layers and return to Earth far away', ['Radio waves travel faster when it is cold', 'Stations turn their power up at night', 'The Sun’s light blocks radio waves in the day'], 'By day the low ionosphere layer absorbs AM sky waves.'],
                        ['In daytime, AM signals mostly reach listeners as…', 'ground waves that follow the curve of the Earth', ['beams sent through satellites', 'line-of-sight waves only', 'sound waves through the air'], 'Long AM wavelengths bend along the ground.'],
                        ['Why must many AM stations lower their power at night?', 'Their sky waves would travel far and interfere with stations on the same frequency in other cities', ['Electricity costs more at night', 'Fewer people listen at night', 'Their towers could overheat in the dark'], 'Night-time sky waves can travel over 1,000 km.'],
                        ['Why does AM music sound duller than FM music?', 'AM channels are narrow (10 kHz apart), so the high audio frequencies are cut off', ['AM waves travel more slowly than FM waves', 'AM stations play older music', 'AM radios have smaller speakers'], 'Less bandwidth means fewer high frequencies.'],
                        ['What goes wrong when an AM signal is overmodulated (m greater than 1)?', 'The envelope no longer matches the sound, causing distortion and interference on nearby channels', ['The station switches to FM', 'The sound becomes clearer and louder', 'The carrier frequency doubles'], 'The envelope would have to go below zero, which it cannot.'],
                        ['At 100% modulation with a steady tone, how much of an AM station’s power is in the carrier?', 'about two-thirds', ['all of it', 'about half', 'none of it'], 'P_total = 1.5 P_c, so the carrier has 1/1.5 = 2/3 of the power.'],
                        ['Why does an AM radio buzz when it is held near a running motor or an LED dimmer?', 'These devices give off electrical noise that adds to the amplitude of the signal', ['They change the station’s frequency', 'They block the antenna from the tower', 'They make the speaker vibrate directly'], 'Electrical noise lands on top of the AM signal.'],
                        ['Besides AM broadcasting, which of these still uses AM today?', 'aircraft voice radio (118–137 MHz)', ['Wi-Fi', 'GPS', 'FM broadcasting'], 'Pilots and control towers use AM voice radio.'],
                        ['Which is a real advantage of AM?', 'Receivers are very simple and cheap, and ground waves give a long range', ['It is completely free of static', 'It gives the best sound quality of any radio', 'It uses almost no power for the carrier'], 'A crystal radio can receive AM with no battery at all.'],
                    ];
                    const k = rng.int(0, Q.length - 1), [q, right, wrong, why] = Q[k];
                    return mk(q, CA.mc(rng, right, wrong), `${cap(right)}. ${why}`, { t: 'concept', k });
                },
            },
            {
                id: 'lc-find-c', name: 'Choose the capacitor (or coil) for a station', level: 3,
                gen(rng) {
                    const fc = amCh(rng), call = rng.pick(CALLS);
                    if (rng.bool(0.7)) {
                        const L = rng.pick([150, 200, 220, 240, 250, 270, 300, 330, 400, 470, 500]), C = 1e12 / (PI2 * fc * fc * L);
                        if (C < 10 || C > 500) return this.gen(rng);
                        return mk(R`A radio’s coil has \(L = ${L}\ \mu\text{H}\). What capacitance tunes it to ${call} at ${fmt(fc)} kHz? Give your answer in pF, to the nearest pF.`, AR(C, 0, 'pF'),
                            R`\(C = \dfrac{1}{(2\pi f)^2 L} = \dfrac{1}{(2\pi\times ${tn(fc * 1000)})^2\times ${L}\times10^{-6}} \approx ${tn(CA.round(C, 1))}\times10^{-12}\) F \(\approx ${tn(Math.round(C))}\) pF.`, { t: 'lcC', fc, L });
                    }
                    const C = rng.pick([50, 100, 150, 200, 250, 300, 365]), L = 1e12 / (PI2 * fc * fc * C);
                    if (L < 30 || L > 2000) return this.gen(rng);
                    return mk(R`A tuned circuit uses a ${C} pF capacitor. What inductance is needed to tune to ${fmt(fc)} kHz? Give your answer in µH, to the nearest µH.`, AR(L, 0, 'µH'),
                        R`\(L = \dfrac{1}{(2\pi f)^2 C} = \dfrac{1}{(2\pi\times ${tn(fc * 1000)})^2\times ${C}\times10^{-12}} \approx ${tn(CA.round(L, 1))}\times10^{-6}\) H \(\approx ${tn(Math.round(L))}\ \mu\text{H}\).`, { t: 'lcL', fc, C });
                },
            },
            {
                id: 'lc-ratio', name: 'Tuning range: how f changes with C', level: 3,
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const [k, word] = rng.pick([[4, 'four times as big'], [9, 'nine times as big'], [16, 'sixteen times as big'], [0.25, 'one quarter as big'], [2.25, '2.25 times as big'], [0.64, '0.64 times as big']]);
                        let f0, f1; do { f0 = 10 * rng.int(54, 170); f1 = f0 / Math.sqrt(k); } while (!isInt(f1 * 10) || f1 < 300 || f1 > 3000);
                        return mk(R`A tuned circuit resonates at ${fmt(f0)} kHz. The coil stays the same, but the capacitance is made ${word}. What is the new resonant frequency, in kHz?`, A(f1, 'kHz'),
                            R`\(f \propto \dfrac{1}{\sqrt{C}}\), so \(f_{\text{new}} = \dfrac{${tn(f0)}}{\sqrt{${tn(k)}}} = \dfrac{${tn(f0)}}{${tn(Math.sqrt(k))}} = ${tn(f1)}\) kHz.`, { t: 'ratio', f0, k });
                    }
                    if (t === 1) {
                        let f1, f2; do { f1 = amCh(rng); f2 = amCh(rng); } while (f1 <= f2 * 1.2);
                        const r = (f1 / f2) ** 2;
                        return mk(R`A radio is tuned to ${fmt(f1)} kHz. To tune down to ${fmt(f2)} kHz with the same coil, by what factor must the capacitance be multiplied? Round to 2 decimal places.`, AR(r, 2, ''),
                            R`\(C \propto \dfrac{1}{f^2}\), so the factor is \(\left(\dfrac{${tn(f1)}}{${tn(f2)}}\right)^2 \approx ${tn(CA.round(r, 2))}\).`, { t: 'cfac', f1, f2 });
                    }
                    const [k, rt] = rng.pick([[4, 2], [9, 3], [6.25, 2.5], [2.25, 1.5], [10.24, 3.2], [7.84, 2.8], [5.76, 2.4]]);
                    const Cmin = rng.pick([10, 20, 25, 30, 36, 40, 50]), Cmax = CA.round(Cmin * k, 2), fmin = 10 * rng.int(50, 60) + rng.pick([0, 5]);
                    return mk(R`A variable capacitor can be set anywhere from ${fmt(Cmin)} pF to ${fmt(Cmax)} pF. With its coil, the lowest frequency the radio tunes is ${fmt(fmin)} kHz. What is the highest frequency it tunes, in kHz?`, A(fmin * rt, 'kHz'),
                        R`The highest frequency comes from the smallest C: \(f_{\max} = f_{\min}\sqrt{\dfrac{C_{\max}}{C_{\min}}} = ${tn(fmin)}\times\sqrt{${tn(k)}} = ${tn(fmin)}\times ${tn(rt)} = ${tn(fmin * rt)}\) kHz.`, { t: 'range', fmin, Cmin, Cmax });
                },
            },
            {
                id: 'am-power', name: 'Carrier and sideband power', level: 3,
                gen(rng) {
                    const Pc = rng.pick([1, 2, 4, 5, 10, 20, 25, 40, 50]), mp = rng.pick([20, 30, 40, 50, 60, 70, 80, 90, 100]), mm = mp / 100, t = rng.int(0, 3);
                    const Pt = Pc * (1 + mm * mm / 2), Ps = Pc * mm * mm / 2, call = rng.pick(CALLS);
                    const F_ = R`(Use \(P_{\text{total}} = P_c\left(1+\frac{m^2}{2}\right)\).)`;
                    if (t === 0) return mk(R`${cap(call)} has a ${Pc} kW carrier and is modulated to ${mp}% by a steady tone. What is the total power transmitted, in kW? ${F_}`, A(Pt, 'kW'),
                        R`\(P_{\text{total}} = ${Pc}\left(1+\frac{${tn(mm)}^2}{2}\right) = ${Pc}\times ${tn(1 + mm * mm / 2)} = ${tn(Pt)}\) kW.`, { t: 'pow', Pc, mm, want: 'Pt' });
                    if (t === 1) return mk(R`${cap(call)} has a ${Pc} kW carrier and is modulated to ${mp}% by a steady tone. How much power is in each sideband, in watts? ${F_}`, A(Ps / 2 * 1000, 'W'),
                        R`Both sidebands together: \(P_c\cdot\frac{m^2}{2} = ${Pc}\times\frac{${tn(mm * mm)}}{2} = ${tn(Ps)}\) kW; each one gets half: ${fmt(Ps / 2)} kW \(= ${tn(Ps * 500)}\) W.`, { t: 'pow', Pc, mm, want: 'each' });
                    if (t === 2) return mk(R`An AM transmitter sends a total of ${tn(Pt)} kW while modulated to ${mp}% by a steady tone. What is its carrier power, in kW? ${F_}`, A(Pc, 'kW'),
                        R`\(P_c = \dfrac{P_{\text{total}}}{1+m^2/2} = \dfrac{${tn(Pt)}}{${tn(1 + mm * mm / 2)}} = ${Pc}\) kW.`, { t: 'pow', Pt, mm, want: 'Pc' });
                    const pct = 100 * Ps / Pt;
                    return mk(R`An AM station is modulated to ${mp}% by a steady tone. What percentage of its total power is in the sidebands (where the sound is)? Round to 1 decimal place. ${F_}`, AR(pct, 1, '%', 0.005),
                        R`Fraction \(= \dfrac{m^2/2}{1+m^2/2} = \dfrac{${tn(mm * mm / 2)}}{${tn(1 + mm * mm / 2)}} \approx ${tn(CA.round(pct, 1))}\%\). Most of the power is in the carrier.`, { t: 'pow', mm, want: 'pct' });
                },
            },
        ],

        assignment: [
            ['carrier-why', 3], ['sideband-freqs', 3], ['am-bandwidth', 3], ['am-wavelength', 3], ['am-dial', 3],
            ['mod-index-fig', 3], ['mod-index-reverse', 3], ['am-channels', 3], ['tower-height', 3], ['lc-tune-f', 3], ['receiver-chain', 3], ['spectrum-read', 3], ['am-weakness', 2],
            ['lc-find-c', 4], ['lc-ratio', 4], ['am-power', 4],
        ],
    }));
})();
