/* Wireless Communications · Lesson 1: Waves — Frequency, Wavelength & Speed */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, WL = CA.wl;
    const { INK, ACCENT, DARK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    /** Plain-text number with thousands commas: 1480 → "1,480", 0.125 → "0.125". */
    const nf = (x, dp = 4) => {
        const r = CA.round(x, dp);
        let s = Math.abs(r).toFixed(dp);
        if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
        const [i, d] = s.split('.');
        return (r < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : '');
    };
    /** The same number for use inside TeX. */
    const tx = (x, dp) => nf(x, dp).replace(/,/g, '{,}').replace('−', '-');
    const r6 = x => CA.round(x, 6);
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    /** Exact answer (integer or short decimal), shown with commas. Non-integers get a small relative tolerance. */
    const A = (v, unit) => {
        v = r6(v);
        if (isInt(v)) return CA.num(Math.round(v), unit, { show: m(tx(Math.round(v))) });
        return WL.ans(v, unit, Math.abs(v) < 1 ? 0.005 : 0.002, { show: m(tx(v)) });
    };
    /** Rounded answer: the value rounded to dp places, accepted within 1%. */
    const AR = (v, unit, dp) => { const s = CA.round(v, dp); return WL.ans(s, unit, 0.01, { show: m(tx(s, dp)) }); };
    /** Does x have at most dp decimal places? */
    const tidy = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-7;
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const V_AIR = 343, V_WATER = 1480;

    // ── Figures ──────────────────────────────────────────────────────────
    const pathOf = pts => 'M' + pts.map(([x, y]) => `${CA.round(x, 2)} ${CA.round(y, 2)}`).join(' L');

    /**
     * A sine wave on a graph with a numbered scale underneath.
     * o: { cycles, span, ticks, unit, xName: 'distance' | 'time', amp, ampUnit, label }
     * The wave starts on the rest line going up, so whole cycles are easy to count.
     */
    function graph(o) {
        const w = 290, x0 = 42, x1 = 278, top = 20, Amp = 32, yc = top + Amp + 4, ya = yc + Amp + 16, h = ya + 32;
        let body = '';
        for (let k = 0; k <= o.ticks; k++) {
            const x = x0 + (x1 - x0) * k / o.ticks;
            if (k) body += F.line(x, top - 6, x, ya, { stroke: '#e2e8f0', width: 1 });
        }
        body += F.line(x0, top - 10, x0, ya, { stroke: '#a0aec0', width: 1 });
        body += F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1, dash: '3 3' });
        if (o.amp != null) {
            [[yc - Amp, nf(o.amp)], [yc, '0'], [yc + Amp, '−' + nf(o.amp)]].forEach(([y, t]) => {
                body += F.line(x0 - 4, y, x0, y, { stroke: INK, width: 1 }) + F.text(x0 - 6, y + 4, t, { anchor: 'end', size: 10 });
            });
            body += F.text(x0 - 6, top - 10, o.ampUnit, { anchor: 'end', size: 10, fill: '#4a5568' });
        }
        const pts = [];
        for (let i = 0; i <= 500; i++) { const t = i / 500; pts.push([x0 + (x1 - x0) * t, yc - Amp * Math.sin(2 * Math.PI * o.cycles * t)]); }
        body += F.path(pathOf(pts), { stroke: DARK, width: 2 });
        body += F.line(x0, ya, x1, ya, { stroke: INK, width: 1 });
        for (let k = 0; k <= o.ticks; k++) {
            const x = x0 + (x1 - x0) * k / o.ticks;
            body += F.line(x, ya, x, ya + 4, { stroke: INK, width: 1 }) + F.text(x, ya + 15, nf(o.span * k / o.ticks), { anchor: 'middle', size: 10 });
        }
        body += F.text((x0 + x1) / 2, h - 3, `${o.xName} (${o.unit})`, { anchor: 'middle', size: 10, fill: '#4a5568' });
        return F.svg(w, h, body, { label: o.label || `${o.xName} graph of a wave` });
    }

    /** A labeled wave: crest, trough, rest line, wavelength and amplitude. */
    function anatomy() {
        const w = 300, h = 150, x0 = 20, x1 = 250, yc = 78, Amp = 42, cyc = 2;
        const X = t => x0 + (x1 - x0) * t, Y = t => yc - Amp * Math.sin(2 * Math.PI * cyc * t);
        const pts = []; for (let i = 0; i <= 400; i++) pts.push([X(i / 400), Y(i / 400)]);
        let body = F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1, dash: '3 3' }) + F.path(pathOf(pts), { stroke: DARK, width: 2 });
        const c1 = X(0.125), c2 = X(0.625), tr = X(0.375);
        body += F.line(c1, yc - Amp - 14, c2, yc - Amp - 14, { stroke: ACCENT, width: 1.4 }) + F.line(c1, yc - Amp - 18, c1, yc - Amp - 6, { stroke: ACCENT }) + F.line(c2, yc - Amp - 18, c2, yc - Amp - 6, { stroke: ACCENT });
        body += F.text((c1 + c2) / 2, yc - Amp - 19, 'wavelength λ', { size: 11, fill: ACCENT });
        const xa = X(0.875);
        body += F.line(xa, yc, xa, yc + Amp, { stroke: ACCENT, width: 1.4 }) + F.poly([[xa - 4, yc + Amp - 7], [xa, yc + Amp], [xa + 4, yc + Amp - 7]], { open: true, stroke: ACCENT });
        body += F.text(x1 + 4, yc + Amp / 2 + 4, 'amplitude', { anchor: 'start', size: 10, fill: ACCENT }) + F.line(xa + 3, yc + Amp / 2, x1 + 2, yc + Amp / 2, { stroke: ACCENT, width: 0.8, dash: '2 2' });
        body += F.text(c1, yc - Amp + 14, 'crest', { size: 10 }) + F.text(tr, yc + Amp + 14, 'trough', { size: 10 });
        body += F.text(x0 + 2, yc + 14, 'rest line', { anchor: 'start', size: 10, fill: '#4a5568' });
        return F.svg(w, h, body, { label: 'parts of a wave' });
    }

    /** A sound wave as air layers: bunched (compressions) and spread (rarefactions). */
    function longitudinal() {
        const w = 290, h = 96, x0 = 12, x1 = 278, n = 60, waves = 3, u0 = 1 / 6;
        const X = u => x0 + (x1 - x0) * u;
        let body = '';
        for (let i = 0; i < n; i++) {
            const u = i / (n - 1), x = X(u) - 8 * Math.sin(2 * Math.PI * waves * (u - u0));
            body += F.line(x, 14, x, 54, { stroke: INK, width: 1.3 });
        }
        // Compressions sit at u0, u0 + 1/3, …; rarefactions halfway between.
        const c1 = X(u0), c2 = X(u0 + 1 / waves);
        [0, 1, 2].forEach(k => { body += F.text(X(u0 + k / waves), 68, 'C', { size: 11, bold: true, fill: ACCENT }) + F.text(X(u0 + (k + 0.5) / waves), 68, 'R', { size: 11, bold: true, fill: DARK }); });
        body += F.line(c1, 78, c2, 78, { stroke: ACCENT, width: 1.4 }) + F.line(c1, 74, c1, 82, { stroke: ACCENT }) + F.line(c2, 74, c2, 82, { stroke: ACCENT });
        body += F.text((c1 + c2) / 2, 92, 'λ', { size: 11, fill: ACCENT });
        body += F.text(x1, 92, 'C = compression, R = rarefaction', { anchor: 'end', size: 10, fill: '#4a5568' });
        return F.svg(w, h, body, { label: 'longitudinal wave' });
    }

    /** A rope wave with one marked point that moves up and down, while the wave moves right. */
    function ropeFig() {
        const w = 290, h = 112, x0 = 16, x1 = 250, yc = 54, Amp = 26;
        const pts = []; for (let i = 0; i <= 300; i++) { const t = i / 300; pts.push([x0 + (x1 - x0) * t, yc - Amp * Math.sin(2 * Math.PI * 2 * t)]); }
        let body = F.path(pathOf(pts), { stroke: DARK, width: 2.5 });
        const xp = x0 + (x1 - x0) * 0.5;
        body += F.dot(xp, yc, { r: 5, fill: ACCENT });
        body += F.line(xp + 12, yc - 18, xp + 12, yc + 18, { stroke: ACCENT, width: 1.4 });
        body += F.poly([[xp + 8, yc - 12], [xp + 12, yc - 19], [xp + 16, yc - 12]], { open: true, stroke: ACCENT }) + F.poly([[xp + 8, yc + 12], [xp + 12, yc + 19], [xp + 16, yc + 12]], { open: true, stroke: ACCENT });
        body += F.text(xp, yc + 44, 'the ribbon only moves up and down', { anchor: 'middle', size: 10, fill: ACCENT });
        body += F.line(222, 16, 270, 16, { stroke: INK, width: 1.4 }) + F.poly([[264, 11], [271, 16], [264, 21]], { open: true });
        body += F.text(246, 10, 'wave travels', { anchor: 'middle', size: 10 });
        return F.svg(w, h, body, { label: 'rope wave' });
    }

    // ── Contexts ─────────────────────────────────────────────────────────
    // Waves with realistic frequencies (Hz) and wavelengths. lamUnit is how λ is given.
    const SPEED_CTX = [
        { d: 'Ripples in a ripple tank', f: [2, 4, 5, 6, 8, 10, 12], lam: [1.5, 2, 2.5, 3, 4, 5], lu: 'cm' },
        { d: 'A wave on a long rope', f: [1, 1.5, 2, 2.5, 3, 4], lam: [0.8, 1.2, 1.5, 2, 2.5, 3], lu: 'm' },
        { d: 'A wave on a stretched slinky', f: [1, 2, 2.5, 3, 4, 5], lam: [0.4, 0.5, 0.6, 0.8, 1.2], lu: 'm' },
        { d: 'An ocean swell', f: [0.1, 0.125, 0.2, 0.25], lam: [40, 60, 80, 100, 120], lu: 'm' },
        { d: 'A wave on a guitar string', f: [110, 147, 196, 220, 247, 330], lam: [1.2, 1.3, 1.4], lu: 'm' },
        { d: 'A sonar pulse in seawater', f: [2000, 3000, 5000, 10000, 15000], lam: [10, 15, 30, 50], lu: 'cm' },
        { d: 'Ripples on a pond', f: [2, 3, 4, 5], lam: [4, 5, 6, 8, 10], lu: 'cm' },
        { d: 'A wave on a jump rope', f: [1, 1.5, 2, 3], lam: [1, 1.5, 2, 2.4], lu: 'm' },
    ];


    /** Tag problems of multi-kind generators with their kind (the start of the question), so one sheet mixes the kinds. */
    const tagKinds = (gens, list) => gens.forEach(g => {
        if (!list.includes(g.id)) return;
        const inner = g.gen;
        g.gen = function (rng) { const p = inner.call(this, rng); const k = p.q.replace(/[\d,.]+/g, '#'); p.topic = g.id + ':' + k.slice(0, 26) + '…' + k.slice(-24); return p; };
    });

    const LESSON = {
        id: 1,

        tutorial: [
            {
                h: 'What is a wave?',
                html: R`
                <p>Drop a pebble into a still pond. Rings of ripples spread out in every direction — but if a leaf is
                   floating on the water, it does not get carried away. It just bobs up and down as each ripple passes.
                   That is the big secret of every wave:</p>
                <div class="ca-key"><strong>Key idea.</strong> A <strong>wave</strong> is a traveling disturbance that carries
                   <strong>energy</strong> (and often <strong>information</strong>) from one place to another
                   <em>without carrying the material along with it</em>.</div>
                <p>Think of a <strong>stadium wave</strong>. Each fan just stands up and sits down in their own seat, yet the
                   "wave" races around the whole stadium. What travels is the <em>pattern</em>, not the people.</p>
                ${F.row(ropeFig())}
                <p>Tie a ribbon to a rope and flick one end. The bump runs along the rope, but the ribbon only goes up and
                   down. The same is true for sound: when your friend talks, the air from her mouth does not fly across the
                   room into your ear. The air molecules just jiggle back and forth and pass the push along.</p>
                <p>This whole course is about waves that carry <strong>information</strong>: sound from a speaker, light in a
                   fiber, and — most of all — <strong>radio waves</strong> that carry music, phone calls, Wi-Fi data and GPS
                   signals through the air and even through empty space.</p>`,
            },
            {
                h: 'Transverse and longitudinal waves',
                html: R`
                <p>There are two ways the "stuff" in a wave can wiggle:</p>
                <table>
                    <tr><th></th><th>Transverse wave</th><th>Longitudinal wave</th></tr>
                    <tr><td>Wiggle direction</td><td>at right angles to the direction the wave travels</td><td>back and forth <em>along</em> the direction the wave travels</td></tr>
                    <tr><td>Looks like</td><td>crests (tops) and troughs (bottoms)</td><td>compressions (squeezed) and rarefactions (spread out)</td></tr>
                    <tr><td>Examples</td><td>a rope shaken up and down, a guitar string, <strong>light</strong>, <strong>radio waves</strong>, earthquake S-waves</td><td><strong>sound</strong> in air or water, a slinky pushed and pulled, ultrasound, earthquake P-waves</td></tr>
                </table>
                ${F.row(longitudinal())}
                <p>In a sound wave the air is squeezed together at the <strong>compressions</strong> and spread apart at the
                   <strong>rarefactions</strong>. The distance from one compression to the next is the wavelength, just like
                   crest to crest on a rope.</p>
                <div class="ca-tip"><strong>Slinky test.</strong> Stretch a slinky on the floor. Shake the end side to side and you
                   make a transverse wave; push and pull the end along its length and you make a longitudinal wave. Same
                   slinky, two kinds of wave.</div>
                <div class="ca-warn"><strong>Sound needs a material; radio does not.</strong> Sound is a push passed from molecule
                   to molecule, so it cannot cross empty space (in space, no one can hear you shout). Light and radio waves
                   are <em>electromagnetic</em> waves — they travel even through a vacuum, which is how sunlight and
                   signals from spacecraft reach us. Lesson 2 is all about them.</div>`,
            },
            {
                h: 'Describing a wave: crest, trough, amplitude, wavelength',
                html: R`
                ${F.row(anatomy())}
                <ul>
                    <li>The <strong>rest line</strong> is where the material sits when there is no wave.</li>
                    <li>A <strong>crest</strong> is a high point; a <strong>trough</strong> is a low point.</li>
                    <li>The <strong>amplitude</strong> is the greatest distance from the rest line — rest line to crest
                        (or rest line to trough). A bigger amplitude means more energy: a louder sound, a brighter light,
                        a stronger radio signal close to the transmitter.</li>
                    <li>The <strong>wavelength</strong>, written with the Greek letter \(\lambda\) (lambda), is the length of one
                        complete wave: crest to next crest, trough to next trough, or any point to the next matching point.
                        It is a distance, measured in meters (or cm, km…).</li>
                </ul>
                <div class="ca-warn"><strong>Amplitude is not crest-to-trough.</strong> If the crests are 10 cm above the rest line
                   and the troughs are 10 cm below it, the height from trough to crest is 20 cm, but the amplitude is
                   <strong>10 cm</strong>.</div>
                <div class="ca-warn"><strong>Wavelength is not crest-to-trough either.</strong> From a crest to the next trough is
                   only <em>half</em> a wavelength.</div>`,
            },
            {
                h: 'Period and frequency',
                html: R`
                <p>Stand on a pier and watch the waves. The time between one crest passing and the next crest passing is the
                   <strong>period</strong> \(T\), measured in seconds. The number of complete waves that pass each second is the
                   <strong>frequency</strong> \(f\), measured in <strong>hertz</strong> (Hz). One hertz means one wave (one cycle) per
                   second.</p>
                <div class="ca-formula">\[ f = \frac{1}{T} \qquad\qquad T = \frac{1}{f} \]</div>
                <p>If a crest arrives every 0.25 s, then 4 crests arrive each second, so \(f = \frac{1}{0.25} = 4\) Hz. If you count
                   12 crests in 30 s, then \(f = \frac{12}{30} = 0.4\) Hz and \(T = \frac{30}{12} = 2.5\) s.</p>
                <div class="ca-formula">\[ f = \frac{\text{number of waves}}{\text{time taken}} \]</div>
                <p>Waves come in a huge range of frequencies, so we use prefixes:</p>
                <table>
                    <tr><th>Unit</th><th>Means</th><th>Example</th></tr>
                    <tr><td>1 Hz</td><td>1 cycle per second</td><td>a slow ocean swell is about 0.1 Hz</td></tr>
                    <tr><td>1 kHz (kilohertz)</td><td>1,000 Hz</td><td>a whistle is about 2 kHz; AM radio stations are 530–1,700 kHz</td></tr>
                    <tr><td>1 MHz (megahertz)</td><td>1,000,000 Hz</td><td>FM radio stations are 88–108 MHz</td></tr>
                    <tr><td>1 GHz (gigahertz)</td><td>1,000,000,000 Hz</td><td>Wi-Fi uses 2.4 GHz and 5 GHz</td></tr>
                </table>
                <p>Small times use <strong>milliseconds</strong>: 1 ms = 0.001 s. A sound of 500 Hz has a period of
                   \(\frac{1}{500}\) s = 0.002 s = 2 ms.</p>
                <div class="ca-tip"><strong>Big frequency, small period.</strong> They are opposites: if one doubles, the other
                   halves. People hear sounds from about 20 Hz (a deep rumble) to about 20,000 Hz = 20 kHz (a thin squeak).
                   Concert pitch A is 440 Hz.</div>`,
            },
            {
                h: 'The wave equation: v = f λ',
                html: R`
                <p>How fast does a wave move? Watch one crest. In one period \(T\) the next crest takes its place, so the wave
                   pattern has moved forward exactly one wavelength \(\lambda\). Speed is distance ÷ time:</p>
                <div class="ca-formula">\[ v = \frac{\lambda}{T} = f\lambda \qquad\Longrightarrow\qquad \lambda = \frac{v}{f}, \qquad f = \frac{v}{\lambda} \]</div>
                <p>Here \(v\) is in m/s, \(f\) in Hz and \(\lambda\) in m. Picture a train of boxcars, each one wavelength long: if
                   3 boxcars pass you every second and each is 20 m long, the train moves at 60 m/s.</p>
                <p><strong>Example.</strong> A 686 Hz note travels through air at 343 m/s. Its wavelength is
                   \(\lambda = \frac{343}{686} = 0.5\) m.</p>
                <table>
                    <tr><th>Wave</th><th>Typical speed</th></tr>
                    <tr><td>ripples on a pond</td><td>about 0.2–0.5 m/s</td></tr>
                    <tr><td>ocean swell</td><td>about 10–20 m/s</td></tr>
                    <tr><td>sound in air (at 20 °C)</td><td>343 m/s</td></tr>
                    <tr><td>sound in water</td><td>about 1,480 m/s (seawater about 1,500 m/s)</td></tr>
                    <tr><td>sound in steel</td><td>about 5,000–6,000 m/s</td></tr>
                    <tr><td>light and radio waves</td><td>300,000,000 m/s (in empty space)</td></tr>
                </table>
                <div class="ca-warn"><strong>Units first!</strong> Change cm to m, kHz to Hz and ms to s <em>before</em> you use
                   \(v = f\lambda\), or your answer will be off by a factor of 100 or 1,000.</div>`,
            },
            {
                h: 'Reading wave graphs',
                html: R`
                <p>Wave pictures come in two kinds. Always read the label on the horizontal axis first.</p>
                ${F.row(F.cap(graph({ cycles: 3, span: 12, ticks: 6, unit: 'm', xName: 'distance', amp: 5, ampUnit: 'cm' }), 'a distance graph (a snapshot)'),
                        F.cap(graph({ cycles: 4, span: 20, ticks: 4, unit: 'ms', xName: 'time' }), 'a time graph (one point watched)'))}
                <ul>
                    <li><strong>Distance on the axis:</strong> it is a snapshot of the whole wave at one moment, like a photo. One
                        repeat is one <strong>wavelength</strong>. In the first graph, 3 complete waves fill 12 m, so
                        \(\lambda = 12 \div 3 = 4\) m. The amplitude is 5 cm.</li>
                    <li><strong>Time on the axis:</strong> it shows how one point moves up and down as time goes by. One repeat is
                        one <strong>period</strong>. In the second graph, 4 cycles take 20 ms, so \(T = 5\) ms = 0.005 s and
                        \(f = \frac{1}{0.005} = 200\) Hz.</li>
                </ul>
                <div class="ca-tip"><strong>Count cycles, not crests.</strong> A cycle is one full up-and-down. Pick a starting point
                   (say where the wave crosses the rest line going up) and count how many times the pattern repeats until the
                   next matching point. Counting crests works when the graph starts and ends on the rest line, as these do; if a graph starts on a crest, count the <em>gaps</em> between crests instead.</div>`,
            },
            {
                h: 'What sets the speed? What sets the frequency?',
                html: R`
                <p>Two rules explain almost every "what happens if…" question:</p>
                <div class="ca-key"><strong>1. The material (the medium) sets the speed.</strong> All sounds in the same air travel at
                   the same speed — high notes and low notes, loud and quiet. If they didn't, music from far away would arrive
                   scrambled!<br><strong>2. The source sets the frequency.</strong> A guitar string vibrating 220 times a second
                   makes 220 waves a second, and that number never changes as the wave travels.</div>
                <p>So in one material, if you raise the frequency, the wavelength must get shorter to keep \(v = f\lambda\) the
                   same: double \(f\) and \(\lambda\) halves. And making a wave bigger (more amplitude) changes neither its speed
                   nor its wavelength.</p>
                <p><strong>Changing medium.</strong> When a wave passes into a new material, its frequency stays the same but
                   its speed changes — so its wavelength changes too:</p>
                <ul>
                    <li>A 740 Hz sound goes from air into water. In air \(\lambda = \frac{343}{740} \approx 0.46\) m; in water
                        \(\lambda = \frac{1480}{740} = 2\) m — more than 4 times longer.</li>
                    <li>Ocean waves slow down as they reach shallow water near a beach, so their crests bunch up closer together
                        (shorter wavelength) and grow taller.</li>
                    <li>Light slows down when it enters glass, so its wavelength shrinks; this slowing is what bends light in a lens.</li>
                </ul>
                <div class="ca-warn"><strong>"Higher frequency means faster" is false.</strong> In the same medium, higher frequency
                   only means shorter wavelength. (This is true for radio waves too: Wi-Fi and FM radio both travel at the
                   speed of light.)</div>`,
            },
        ],

        summary: [
            { topic: 'What waves do', points: [
                'Waves carry energy and information, not matter.',
                'Transverse: wiggle across the travel direction (light, radio, rope). Longitudinal: along it (sound).',
            ] },
            { topic: 'Measuring a wave', points: [
                R`Amplitude: rest line to crest. Wavelength \(\lambda\): crest to crest.`,
                R`Period \(T\) (s) and frequency \(f\) (Hz): \(f = \frac1T\).`,
                '1 kHz = 1,000 Hz, 1 MHz = 1,000,000 Hz, 1 ms = 0.001 s.',
            ] },
            { topic: 'The wave equation', points: [
                R`\(v = f\lambda\), \(\lambda = \frac{v}{f}\), \(f = \frac{v}{\lambda}\).`,
                'Sound in air: 343 m/s. Convert to m, Hz and s first.',
            ] },
            { topic: 'Graphs and traps', points: [
                'Distance graph → wavelength. Time graph → period.',
                'The medium sets the speed; the source sets the frequency.',
                'New medium: f stays, v and λ change. Amplitude is not crest-to-trough.',
            ] },
        ],

        examples: [
            {
                title: 'Counting waves',
                q: R`A fishing float bobs up and down 12 times in 30 seconds as waves pass. Find the frequency and the period of the waves.`,
                steps: [
                    R`Frequency = number of waves ÷ time: \(f = \frac{12}{30} = 0.4\) Hz.`,
                    R`Period = time ÷ number of waves: \(T = \frac{30}{12} = 2.5\) s.`,
                    R`Check: \(f = \frac{1}{T} = \frac{1}{2.5} = 0.4\) Hz. ✓`,
                ],
                answer: R`\(f = 0.4\) Hz, \(T = 2.5\) s`,
            },
            {
                title: 'From period to frequency',
                q: R`A loudspeaker cone completes one vibration every 4 ms. What frequency of sound does it make?`,
                steps: [
                    R`Convert to seconds: 4 ms = 0.004 s.`,
                    R`\(f = \frac{1}{T} = \frac{1}{0.004} = 250\) Hz.`,
                ],
                answer: R`250 Hz`,
            },
            {
                title: 'Wavelength of a sound',
                q: R`A tuning fork makes a 686 Hz note. Sound travels at 343 m/s in air. What is the wavelength of the note?`,
                steps: [
                    R`Use \(\lambda = \frac{v}{f}\).`,
                    R`\(\lambda = \frac{343}{686} = 0.5\) m (that is 50 cm).`,
                ],
                answer: R`0.5 m`,
            },
            {
                title: 'Reading a distance graph',
                q: R`The graph is a snapshot of a wave on a rope. The wave has a frequency of 2.5 Hz. Find its amplitude, its wavelength and its speed.`,
                fig: graph({ cycles: 3, span: 6, ticks: 6, unit: 'm', xName: 'distance', amp: 20, ampUnit: 'cm' }),
                steps: [
                    R`The axis shows distance, so one repeat is one wavelength. Count: 3 complete waves fill 6 m.`,
                    R`\(\lambda = 6 \div 3 = 2\) m. The crests reach 20 cm above the rest line, so the amplitude is 20 cm.`,
                    R`\(v = f\lambda = 2.5 \times 2 = 5\) m/s.`,
                ],
                answer: R`amplitude 20 cm, \(\lambda = 2\) m, \(v = 5\) m/s`,
            },
            {
                title: 'Changing medium',
                q: R`A dolphin's whistle has a frequency of 7,400 Hz. Sound travels at 1,480 m/s in water and 343 m/s in air. Find the wavelength of the whistle in water, and in air (to the nearest cm).`,
                steps: [
                    R`The frequency stays 7,400 Hz in both materials — the dolphin sets it.`,
                    R`Water: \(\lambda = \frac{1480}{7400} = 0.2\) m = 20 cm.`,
                    R`Air: \(\lambda = \frac{343}{7400} \approx 0.046\) m, about 5 cm. Slower speed, shorter wavelength.`,
                ],
                answer: R`20 cm in water, about 5 cm in air`,
            },
            {
                title: 'A sonar echo',
                q: R`A ship sends a sonar ping straight down. The echo from the seabed returns 0.6 s later. Sound travels at 1,500 m/s in seawater. How deep is the water?`,
                steps: [
                    R`In 0.6 s the sound travels \(1500 \times 0.6 = 900\) m.`,
                    R`That distance is <em>down and back up</em>, so the depth is half of it.`,
                    R`Depth \(= 900 \div 2 = 450\) m.`,
                ],
                answer: R`450 m`,
            },
        ],

        practice: [
            {
                id: 'wave-vocab', name: 'Wave words', level: 1,
                gen(rng) {
                    const T = ['amplitude', 'wavelength', 'period', 'frequency'];
                    const others = x => T.filter(t => t !== x);
                    const bank = [
                        ['the greatest distance of the wave from its rest line (rest line to the top of a crest)', 'amplitude', others('amplitude')],
                        ['the distance from one crest to the next crest', 'wavelength', others('wavelength')],
                        ['the distance from one trough to the next trough', 'wavelength', others('wavelength')],
                        ['the length of one complete wave', 'wavelength', others('wavelength')],
                        ['the time it takes for one complete wave to pass a point', 'period', others('period')],
                        ['the number of complete waves that pass a point each second', 'frequency', others('frequency')],
                        ['the number of vibrations a source makes each second', 'frequency', others('frequency')],
                        ['the time for one complete vibration (one full back-and-forth)', 'period', others('period')],
                        ['a high point of a transverse wave', 'crest', ['trough', 'amplitude', 'wavelength']],
                        ['a low point of a transverse wave', 'trough', ['crest', 'amplitude', 'rarefaction']],
                        ['a place in a sound wave where the air molecules are squeezed close together', 'compression', ['rarefaction', 'crest', 'trough']],
                        ['a place in a sound wave where the air molecules are spread far apart', 'rarefaction', ['compression', 'trough', 'amplitude']],
                        ['the line the material sits on when there is no wave', 'rest line', ['crest', 'amplitude', 'wavelength']],
                    ];
                    const units = [
                        ['frequency', 'hertz (Hz)', ['meters (m)', 'seconds (s)', 'meters per second (m/s)']],
                        ['wavelength', 'meters (m)', ['hertz (Hz)', 'seconds (s)', 'meters per second (m/s)']],
                        ['period', 'seconds (s)', ['hertz (Hz)', 'meters (m)', 'meters per second (m/s)']],
                        ['wave speed', 'meters per second (m/s)', ['hertz (Hz)', 'meters (m)', 'seconds (s)']],
                    ];
                    const big = [
                        ['A louder sound (same pitch) has a bigger', 'amplitude', ['frequency', 'wavelength', 'speed']],
                        ['A higher-pitched sound has a higher', 'frequency', ['amplitude', 'wavelength', 'speed']],
                        ['A brighter light of the same color has a bigger', 'amplitude', ['frequency', 'wavelength', 'speed']],
                        ['What does 1 Hz mean?', 'one cycle per second', ['one meter per second', 'one second per cycle', 'one wave per minute']],
                        ['What does the Greek letter λ (lambda) stand for in wave formulas?', 'wavelength', ['amplitude', 'frequency', 'period']],
                    ];
                    const kind = rng.int(0, 5);
                    if (kind <= 2) {
                        const [d, right, wrong] = rng.pick(bank);
                        return mk(R`Which word means ${d}?`, CA.mc(rng, right, wrong), R`That is the definition of the <strong>${right}</strong>.`, { right });
                    }
                    if (kind === 3) {
                        const [qn, right, wrong] = rng.pick(units);
                        return mk(R`In which unit is ${qn} measured?`, CA.mc(rng, right, wrong), R`${cap(qn)} is measured in ${right}.`, { right });
                    }
                    if (kind === 4) {
                        const [qn, right, wrong] = rng.pick(big);
                        return mk(qn + (qn.endsWith('?') ? '' : ' …'), CA.mc(rng, right, wrong), R`The answer is <strong>${right}</strong>. Amplitude is about how big (how much energy); frequency is about how often.`, { right });
                    }
                    const f = rng.pick([
                        [R`\(f = \frac{1}{T}\)`, [R`\(f = T\)`, R`\(f = \frac{\lambda}{T}\)`, R`\(f = 2T\)`], 'How are frequency \\(f\\) and period \\(T\\) related?'],
                        [R`\(v = f\lambda\)`, [R`\(v = \frac{f}{\lambda}\)`, R`\(v = \frac{\lambda}{f}\)`, R`\(v = f + \lambda\)`], 'Which is the wave equation (speed, frequency and wavelength)?'],
                        [R`\(\lambda = \frac{v}{f}\)`, [R`\(\lambda = vf\)`, R`\(\lambda = \frac{f}{v}\)`, R`\(\lambda = v - f\)`], 'Which formula gives the wavelength from the speed and the frequency?'],
                    ]);
                    return mk(f[2], CA.mc(rng, f[0], f[1]), R`From \(v = f\lambda\) and \(f = \frac1T\): the answer is ${f[0]}.`, { right: f[0] });
                },
            },
            {
                id: 'wave-types', name: 'Transverse, longitudinal, and what a wave carries', level: 1,
                gen(rng) {
                    const TR = 'at right angles to the direction the wave travels (transverse)';
                    const LO = 'back and forth along the direction the wave travels (longitudinal)';
                    const WR = ['along with the wave all the way to the other end', 'they do not move at all'];
                    const items = [
                        ['a sound wave traveling through air', LO, 'air molecules'], ['a wave sent along a rope by flicking one end up and down', TR, 'bits of rope'],
                        ['light from a lamp', TR, 'electric and magnetic fields'], ['a radio wave from an FM station', TR, 'electric and magnetic fields'],
                        ['a wave on a slinky made by pushing and pulling the end along its length', LO, 'coils'], ['a wave on a slinky made by shaking the end side to side', TR, 'coils'],
                        ['ultrasound used to scan a baby before birth', LO, 'molecules of the body'], ['a wave on a plucked guitar string', TR, 'bits of string'],
                        ['an earthquake P-wave (the first, push–pull wave)', LO, 'rock particles'], ['an earthquake S-wave (the shaking, side-to-side wave)', TR, 'rock particles'],
                        ['a whale song traveling through the ocean', LO, 'water molecules'], ['a microwave inside a microwave oven', TR, 'electric and magnetic fields'],
                        ['a Wi-Fi signal', TR, 'electric and magnetic fields'],
                    ];
                    const carry = [
                        ['A duck floats on a pond as ripples pass under it. What does the duck do?', 'It bobs up and down in about the same place.', ['It is carried along with the ripples to the shore.', 'It stays perfectly still.', 'It is pushed backward against the ripples.']],
                        ['A stadium wave goes all the way around a stadium. What actually travels around the stadium?', 'the pattern (the disturbance), not the fans', ['the fans, who run around the stadium', 'the seats', 'nothing travels at all']],
                        ['Your friend talks to you from across the room. What reaches your ear?', 'energy passed along from air molecule to air molecule', ['the same air that left your friend\u2019s mouth', 'tiny particles of sound', 'radio waves from her voice box']],
                        ['What does a wave carry from one place to another?', 'energy (and often information), but not matter', ['matter, but not energy', 'both matter and energy', 'neither matter nor energy']],
                        ['Which of these needs a material (a medium) to travel through?', 'sound', ['light', 'radio waves', 'microwaves']],
                        ['Which of these can travel through empty space?', 'radio waves', ['sound', 'ocean waves', 'a wave on a slinky']],
                        ['Astronauts on a spacewalk talk to each other using radio. Why can\u2019t they just shout?', 'Sound needs air (a material) to travel, and space has almost none.', ['Their voices are too quiet in space.', 'Sound travels too fast in space to be heard.', 'Space suits block radio waves.']],
                        ['A cork floats on the sea far from shore. A big wave passes. Where is the cork afterward?', 'about where it started', ['on the beach', 'far out to sea', 'at the bottom of the sea']],
                    ];
                    if (rng.bool(0.55)) {
                        const [w, right, what] = rng.pick(items);
                        return mk(R`In ${w}, how do the ${what} vibrate?`, CA.mc(rng, right, [right === TR ? LO : TR, ...WR]), R`It is a ${right === TR ? 'transverse' : 'longitudinal'} wave: the ${what} vibrate ${right.replace(/ \(.*\)$/, '')}.`, { right });
                    }
                    const [qn, right, wrong] = rng.pick(carry);
                    return mk(qn, CA.mc(rng, right, wrong), R`A wave carries energy without carrying the material along. Answer: ${right}${/[.?!]$/.test(right) ? '' : '.'}`, { right });
                },
            },
            {
                id: 'count-waves', name: 'Count waves to find frequency or period', level: 1,
                gen(rng) {
                    const ctx = rng.pick([
                        { s: n => `A fishing float bobs up and down ${n} times`, f: [0.2, 0.25, 0.4, 0.5, 0.8], t: [10, 20, 30, 40, 60], what: 'the waves' },
                        { s: n => `${n} waves pass the end of a pier`, f: [0.1, 0.125, 0.2, 0.25, 0.5], t: [40, 60, 80, 120], what: 'the waves' },
                        { s: n => `A hummingbird beats its wings ${n} times`, f: [40, 45, 50, 55, 60], t: [2, 3, 4, 5], what: 'the wing beats', fOnly: true },
                        { s: n => `A pendulum makes ${n} complete swings (there and back)`, f: [0.5, 0.8, 1, 1.25, 2], t: [8, 10, 20, 40], what: 'the pendulum' },
                        { s: n => `A loudspeaker cone vibrates ${nf(n)} times`, f: [100, 200, 250, 400, 500], t: [2, 3, 4, 5], what: 'the sound', fOnly: true },
                        { s: n => `A jump rope is turned ${n} times`, f: [1, 1.5, 2, 2.5], t: [10, 20, 30, 60], what: 'the jump rope' },
                        { s: n => `A buoy rises and falls ${n} times`, f: [0.1, 0.2, 0.25, 0.5], t: [40, 60, 100, 120], what: 'the waves' },
                        { s: n => `A child on a swing goes back and forth ${n} times`, f: [0.25, 0.4, 0.5], t: [20, 40, 60], what: 'the swing' },
                    ]);
                    const f = rng.pick(ctx.f), t = rng.pick(ctx.t), n = r6(f * t);
                    if (!isInt(n) || n < 2) return this.gen(rng);
                    const askT = !ctx.fOnly && rng.bool();
                    if (askT && !tidy(t / n, 3)) return this.gen(rng);
                    const lead = `${ctx.s(n)} in ${t} seconds.`;
                    if (askT) return mk(R`${lead} What is the period of ${ctx.what}, in seconds?`, A(t / n, 's'), R`Period = time ÷ number of cycles \(= \frac{${t}}{${n}} = ${tx(t / n)}\) s.`, { t, n, ask: 'T' });
                    return mk(R`${lead} What is the frequency of ${ctx.what}, in Hz?`, A(n / t, 'Hz'), R`Frequency = cycles ÷ time \(= \frac{${n}}{${t}} = ${tx(n / t)}\) Hz.`, { t, n, ask: 'f' });
                },
            },
            {
                id: 'period-frequency', name: 'Period ↔ frequency', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // T in s → f
                        const T = rng.pick([0.01, 0.02, 0.04, 0.05, 0.1, 0.125, 0.2, 0.25, 0.5, 2, 4, 5, 8, 10]);
                        const w = rng.pick(['A wave has a period of', 'One complete vibration takes', 'A crest passes every']);
                        return mk(R`${w} ${nf(T)} s. What is the frequency, in Hz?`, A(1 / T, 'Hz'), R`\(f = \frac{1}{T} = \frac{1}{${tx(T)}} = ${tx(1 / T)}\) Hz.`, { T, ask: 'f' });
                    }
                    if (kind === 1) {   // T in ms → f
                        const Tms = rng.pick([0.5, 1, 2, 2.5, 4, 5, 8, 10, 20, 25, 40, 50]);
                        const src = rng.pick(['a tuning fork', 'a loudspeaker cone', 'a guitar string', 'a buzzer', 'a whistle', 'an electric toothbrush']);
                        return mk(R`${cap(src)} completes one vibration every ${nf(Tms)} ms. What frequency does it vibrate at, in Hz?`, A(1000 / Tms, 'Hz'), R`\(T = ${tx(Tms)}\) ms \(= ${tx(Tms / 1000)}\) s, so \(f = \frac{1}{${tx(Tms / 1000)}} = ${tx(1000 / Tms)}\) Hz.`, { T: Tms / 1000, ask: 'f' });
                    }
                    if (kind === 2) {   // f → T in s
                        const f = rng.pick([0.1, 0.2, 0.25, 0.5, 2, 4, 5, 8, 10, 20, 25]);
                        return mk(R`A wave has a frequency of ${nf(f)} Hz. What is its period, in seconds?`, A(1 / f, 's'), R`\(T = \frac{1}{f} = \frac{1}{${tx(f)}} = ${tx(1 / f)}\) s.`, { f, ask: 'T' });
                    }
                    const f = rng.pick([50, 100, 125, 200, 250, 400, 500, 800, 1000, 2000, 2500, 4000, 5000]);
                    const src = rng.pick(['A sound', 'A musical note', 'A tone from a speaker', 'A whistle', 'An ultrasonic pest repeller']);
                    if (src.startsWith('An ultra') && f < 2000) return this.gen(rng);
                    return mk(R`${src} has a frequency of ${nf(f)} Hz. What is its period, in milliseconds (ms)?`, A(1000 / f, 'ms'), R`\(T = \frac{1}{${tx(f)}}\) s \(= ${tx(1 / f, 6)}\) s \(= ${tx(1000 / f)}\) ms.`, { f, ask: 'Tms' });
                },
            },
            {
                id: 'unit-change', name: 'Hz, kHz, MHz, ms and cm', level: 1,
                gen(rng) {
                    const kind = rng.pick(['kHz>Hz', 'Hz>kHz', 'MHz>kHz', 'kHz>MHz', 'MHz>Hz', 'ms>s', 's>ms', 'cm>m', 'm>cm']);
                    const sets = {
                        'kHz>Hz': [[0.5, 1.2, 2, 2.5, 4.4, 7.5, 12, 15, 20, 0.44], 'kHz', 'Hz', 1000],
                        'Hz>kHz': [[500, 1200, 2500, 3000, 8000, 15000, 20000, 440, 750], 'Hz', 'kHz', 0.001],
                        'MHz>kHz': [[1, 1.5, 2, 2.5, 0.9, 1.2, 3.5, 7.2], 'MHz', 'kHz', 1000],
                        'kHz>MHz': [[540, 880, 1000, 1200, 1500, 1700, 2500, 7000], 'kHz', 'MHz', 0.001],
                        'MHz>Hz': [[1, 1.5, 2, 3.5, 0.5, 2.5, 4], 'MHz', 'Hz', 1e6],
                        'ms>s': [[2, 5, 20, 25, 40, 125, 250, 500, 4], 'ms', 's', 0.001],
                        's>ms': [[0.002, 0.005, 0.01, 0.025, 0.04, 0.125, 0.5, 0.008], 's', 'ms', 1000],
                        'cm>m': [[5, 12, 25, 40, 75, 120, 150, 6, 3], 'cm', 'm', 0.01],
                        'm>cm': [[0.03, 0.06, 0.125, 0.25, 0.4, 1.5, 0.75, 2.5], 'm', 'cm', 100],
                    }[kind];
                    const x = rng.pick(sets[0]), y = r6(x * sets[3]);
                    const hint = { Hz: '', kHz: '1 kHz = 1,000 Hz', MHz: '1 MHz = 1,000 kHz = 1,000,000 Hz', ms: '1 s = 1,000 ms', s: '1 s = 1,000 ms', cm: '1 m = 100 cm', m: '1 m = 100 cm' };
                    const rule = kind.includes('Hz') ? (kind.includes('M') ? hint.MHz : hint.kHz) : kind.includes('cm') ? hint.cm : hint.ms;
                    return mk(R`Write ${nf(x)} ${sets[1]} in ${sets[2]}.`, A(y, sets[2]), R`${rule}, so ${nf(x)} ${sets[1]} = ${nf(y)} ${sets[2]}.`, { x, k: kind, y });
                },
            },
            {
                id: 'find-speed', name: 'Find the speed: v = fλ', level: 2,
                gen(rng) {
                    const c = rng.pick(SPEED_CTX), f = rng.pick(c.f), lam = rng.pick(c.lam);
                    const lamM = c.lu === 'cm' ? lam / 100 : lam, v = r6(f * lamM);
                    if (!tidy(v, 2)) return this.gen(rng);
                    const fTxt = f >= 1000 ? `${nf(f / 1000)} kHz` : `${nf(f)} Hz`;
                    const conv = [];
                    if (f >= 1000) conv.push(R`${nf(f / 1000)} kHz \(= ${tx(f)}\) Hz`);
                    if (c.lu === 'cm') conv.push(R`${nf(lam)} cm \(= ${tx(lamM)}\) m`);
                    return mk(R`${c.d} has a frequency of ${fTxt} and a wavelength of ${nf(lam)} ${c.lu}. How fast does the wave travel, in m/s?`,
                        A(v, 'm/s'), R`${conv.length ? conv.join(', ') + '. ' : ''}\(v = f\lambda = ${tx(f)} \times ${tx(lamM)} = ${tx(v)}\) m/s.`, { f, lam: lamM });
                },
            },
            {
                id: 'find-wavelength', name: 'Find the wavelength: λ = v/f', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // sound in air, clean
                        const [f, lam] = rng.pick([[686, 0.5], [343, 1], [1372, 0.25], [171.5, 2], [490, 0.7], [980, 0.35], [245, 1.4], [700, 0.49], [1715, 0.2], [3430, 0.1], [2744, 0.125], [1000, 0.343], [114.33, 3]].filter(p => isInt(p[0])));
                        const src = rng.pick(['A tuning fork', 'A trumpet', 'A loudspeaker', 'A whistle', 'A flute', 'A car horn', 'A school bell']);
                        return mk(R`${src} makes a sound with a frequency of ${nf(f)} Hz. Sound travels at 343 m/s in air. What is the wavelength, in meters?`, A(lam, 'm'), R`\(\lambda = \frac{v}{f} = \frac{343}{${tx(f)}} = ${tx(lam)}\) m.`, { v: V_AIR, f });
                    }
                    if (kind === 1) {   // sound in air, rounded, answer in cm
                        const f = rng.pick([262, 294, 330, 349, 392, 440, 494, 523, 600, 750, 880, 1200, 1500, 2000, 2500]);
                        const note = { 262: ' (middle C)', 440: ' (concert A)', 523: ' (high C)' }[f] || '';
                        const lamCm = 34300 / f;
                        return mk(R`A musical note${note} has a frequency of ${nf(f)} Hz. Sound travels at 343 m/s in air. What is its wavelength in centimeters, to the nearest centimeter?`, AR(lamCm, 'cm', 0),
                            R`\(\lambda = \frac{343}{${tx(f)}} = ${tx(343 / f, 4)}\) m \(\approx ${tx(CA.round(lamCm, 0))}\) cm.`, { v: V_AIR, f, cm: true });
                    }
                    if (kind === 2) {   // sound in water
                        const f = rng.pick([740, 1480, 2960, 3700, 7400, 14800, 1850, 5920, 29600]);
                        const who = rng.pick(['A submarine\u2019s sonar', 'An underwater speaker'].concat(f >= 1850 && f <= 14800 ? ['A dolphin\u2019s whistle'] : [], f <= 3700 ? ['A whale\u2019s call'] : []));
                        const lam = V_WATER / f;
                        return mk(R`${who} has a frequency of ${nf(f)} Hz. Sound travels at 1,480 m/s in water. What is its wavelength, in centimeters?`, A(lam * 100, 'cm'), R`\(\lambda = \frac{1480}{${tx(f)}} = ${tx(lam)}\) m \(= ${tx(lam * 100)}\) cm.`, { v: V_WATER, f, cm: true });
                    }
                    const c = rng.pick(SPEED_CTX.filter(x => x.lu === 'm')), f = rng.pick(c.f), lam = rng.pick(c.lam), v = r6(f * lam);
                    if (!tidy(v, 2)) return this.gen(rng);
                    return mk(R`${c.d} travels at ${nf(v)} m/s with a frequency of ${nf(f)} Hz. What is its wavelength, in meters?`, A(lam, 'm'), R`\(\lambda = \frac{v}{f} = \frac{${tx(v)}}{${tx(f)}} = ${tx(lam)}\) m.`, { v, f });
                },
            },
            {
                id: 'find-frequency', name: 'Find the frequency or period from speed and wavelength', level: 2,
                gen(rng) {
                    const c = rng.pick(SPEED_CTX.filter(x => x.f[0] < 1000)), f = rng.pick(c.f), lam = rng.pick(c.lam);
                    const lamM = c.lu === 'cm' ? lam / 100 : lam, v = r6(f * lamM);
                    if (!tidy(v, 2) || !tidy(lamM, 3)) return this.gen(rng);
                    const askT = f < 10 && rng.bool(0.4) && tidy(1 / f, 3);
                    const conv = c.lu === 'cm' ? R`${nf(lam)} cm \(= ${tx(lamM)}\) m. ` : '';
                    const q = R`${c.d} travels at ${nf(v)} m/s and its crests are ${nf(lam)} ${c.lu} apart.`;
                    if (askT) return mk(R`${q} What is the period of the wave, in seconds?`, A(1 / f, 's'), R`${conv}\(f = \frac{v}{\lambda} = \frac{${tx(v)}}{${tx(lamM)}} = ${tx(f)}\) Hz, so \(T = \frac{1}{f} = ${tx(1 / f)}\) s.`, { v, lam: lamM, ask: 'T' });
                    return mk(R`${q} What is its frequency, in Hz?`, A(f, 'Hz'), R`${conv}\(f = \frac{v}{\lambda} = \frac{${tx(v)}}{${tx(lamM)}} = ${tx(f)}\) Hz.`, { v, lam: lamM, ask: 'f' });
                },
            },
            {
                id: 'distance-graph', name: 'Read a distance graph', level: 2,
                gen(rng) {
                    const unit = rng.pick(['m', 'm', 'cm']);
                    const spans = unit === 'm' ? [4, 6, 8, 10, 12, 15, 16, 18, 20, 24, 30] : [10, 12, 15, 20, 24, 30, 40, 60];
                    const span = rng.pick(spans), cycles = rng.int(2, 6), lam = r6(span / cycles);
                    if (!tidy(lam, 2)) return this.gen(rng);
                    const tickOpts = [3, 4, 5, 6, 8].filter(n => tidy(span / n, 2) && n !== cycles);
                    if (!tickOpts.length) return this.gen(rng);
                    const ticks = rng.pick(tickOpts.concat([cycles * 2 <= 8 ? cycles * 2 : tickOpts[0]]));
                    const amp = rng.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), au = 'cm';
                    const fig = graph({ cycles, span, ticks, unit, xName: 'distance', amp, ampUnit: au });
                    const what = rng.pick(['a wave on a rope', 'a water wave', 'a wave on a slinky', 'a wave on a long spring']);
                    const lead = R`The graph is a snapshot of ${what}.`;
                    const kind = rng.int(0, 4);
                    const lamSol = R`The axis shows distance, so one repeat is one wavelength: ${cycles} complete waves fill ${nf(span)} ${unit}, so \(\lambda = ${tx(span)} \div ${cycles} = ${tx(lam)}\) ${unit}.`;
                    if (kind <= 1) return mk(R`${lead} What is the wavelength, in ${unit}?`, A(lam, unit), lamSol, { span, cycles, ask: 'lam' }, fig);
                    if (kind === 2) {
                        const both = rng.bool();
                        return mk(R`${lead} ${both ? 'How far is it from the top of a crest down to the bottom of a trough' : 'What is the amplitude of the wave'}, in cm?`, A(both ? 2 * amp : amp, 'cm'),
                            both ? R`The crests are ${amp} cm above the rest line and the troughs ${amp} cm below it: \(2 \times ${amp} = ${2 * amp}\) cm. (The amplitude is only ${amp} cm.)` : R`Amplitude is rest line to crest: ${amp} cm (not crest to trough).`, { amp, span, cycles, ask: both ? '2A' : 'A' }, fig);
                    }
                    const lamM = unit === 'cm' ? lam / 100 : lam;
                    const f = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), v = r6(f * lamM);
                    if (!tidy(v, 2)) return this.gen(rng);
                    if (kind === 3) return mk(R`${lead} The wave has a frequency of ${nf(f)} Hz. How fast does it travel, in m/s?`, A(v, 'm/s'), R`${lamSol} ${unit === 'cm' ? R`That is ${tx(lamM)} m. ` : ''}\(v = f\lambda = ${tx(f)} \times ${tx(lamM)} = ${tx(v)}\) m/s.`, { span, cycles, unit, f, ask: 'v' }, fig);
                    return mk(R`${lead} The wave travels at ${nf(v)} m/s. What is its frequency, in Hz?`, A(f, 'Hz'), R`${lamSol} ${unit === 'cm' ? R`That is ${tx(lamM)} m. ` : ''}\(f = \frac{v}{\lambda} = \frac{${tx(v)}}{${tx(lamM)}} = ${tx(f)}\) Hz.`, { span, cycles, unit, v, ask: 'f' }, fig);
                },
            },
            {
                id: 'time-graph', name: 'Read a time graph', level: 2,
                gen(rng) {
                    const ms = rng.bool(0.6);
                    const span = rng.pick(ms ? [5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60] : [2, 4, 5, 6, 8, 10, 12, 20, 24, 30]);
                    const cycles = rng.int(2, 6), T = r6(span / cycles), unit = ms ? 'ms' : 's';
                    const f = r6(cycles / (ms ? span / 1000 : span));
                    if (!tidy(T, 3) || !tidy(f, 2)) return this.gen(rng);
                    const tickOpts = [2, 3, 4, 5, 6, 8].filter(n => tidy(span / n, 2) && n !== cycles);
                    if (!tickOpts.length) return this.gen(rng);
                    const ticks = rng.pick(tickOpts);
                    const fig = graph({ cycles, span, ticks, unit, xName: 'time' });
                    const what = ms ? rng.pick(['a microphone recording a whistle', 'the cone of a loudspeaker', 'the prong of a tuning fork', 'a point on a vibrating guitar string'])
                        : rng.pick(['a buoy bobbing on the sea', 'a cork bobbing on a pond', 'a bead on a wave machine rope', 'a float on a lake']);
                    const lead = R`The graph shows how ${what} moves up and down over time.`;
                    const Ts = ms ? T / 1000 : T;
                    const Tsol = R`The axis shows time, so one repeat is one period: ${cycles} cycles take ${nf(span)} ${unit}, so \(T = ${tx(span)} \div ${cycles} = ${tx(T)}\) ${unit}${ms ? R` \(= ${tx(Ts, 6)}\) s` : ''}.`;
                    const kind = rng.int(0, 2);
                    if (kind === 0) return mk(R`${lead} What is the period, in ${unit}?`, A(T, unit), Tsol, { span, cycles, unit, ask: 'T' }, fig);
                    if (kind === 1) return mk(R`${lead} What is the frequency, in Hz?`, A(f, 'Hz'), R`${Tsol} \(f = \frac{1}{T} = ${tx(f)}\) Hz.`, { span, cycles, unit, ask: 'f' }, fig);
                    const v = ms ? V_AIR : rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
                    const lam = v / f;
                    if (!ms && !tidy(lam, 2)) return this.gen(rng);
                    return mk(R`${lead} ${ms ? 'Sound travels at 343 m/s in air. What is the wavelength of the sound' : `The waves travel at ${v} m/s. What is their wavelength`}, in meters${ms ? ', to 2 decimal places' : ''}?`,
                        ms ? AR(lam, 'm', 2) : A(lam, 'm'), R`${Tsol} \(f = ${tx(f)}\) Hz, so \(\lambda = \frac{v}{f} = \frac{${v}}{${tx(f)}} ${ms ? '\\approx' : '='} ${tx(lam, ms ? 2 : 4)}\) m.`, { span, cycles, unit, v, ask: 'lam' }, fig);
                },
            },
            {
                id: 'what-changes', name: 'What changes? (wave reasoning)', level: 2,
                gen(rng) {
                    const k = rng.pick([2, 3, 4]), word = { 2: 'doubles', 3: 'triples', 4: 'becomes 4 times as big' }[k];
                    const frac = { 2: 'halves', 3: 'becomes one third as long', 4: 'becomes one quarter as long' }[k];
                    const many = { 2: 'doubles', 3: 'becomes 3 times as long', 4: 'becomes 4 times as long' }[k];
                    const med = rng.pick(['air', 'water', 'the same rope', 'the same slinky']);
                    const fa = rng.pick([100, 200, 250, 300, 400, 500]);
                    const items = [
                        [`A wave travels through ${med}. Its frequency ${word}. What happens to its wavelength?`, `It ${frac}.`, [`It ${many}.`, 'It stays the same.', `Its speed ${word} instead.`], 'The medium sets the speed, so v stays the same; in v = fλ, if f goes up λ must go down by the same factor.'],
                        [`A wave travels through ${med}. Its frequency ${word}. What happens to its speed?`, 'It stays the same.', [`It ${word === 'doubles' ? 'doubles' : 'goes up by the same factor'}.`, 'It goes down.', 'It becomes zero.'], 'The speed depends on the medium, not on the frequency. Only the wavelength changes.'],
                        ['A band plays a very high note and a very low note at the same moment. You are 100 m away. Which reaches you first?', 'They arrive at the same time.', ['The high note', 'The low note', 'The louder one'], 'All sounds travel at the same speed in the same air.'],
                        ['You play the same note on a speaker, but much louder. What changes?', 'the amplitude only', ['the speed', 'the frequency', 'the wavelength'], 'Loudness is amplitude. Speed is set by the air and frequency by the source, so wavelength is unchanged too.'],
                        ['You shake the end of a rope more times per second, with the same size of arm movement. What happens to the wavelength?', 'It gets shorter.', ['It gets longer.', 'It stays the same.', 'The amplitude gets smaller instead.'], 'More waves per second at the same speed means each wave is shorter.'],
                        ['You shake the end of a rope at the same rate but with a bigger arm movement. What changes?', 'the amplitude', ['the frequency', 'the wavelength', 'the speed'], 'Bigger movement makes taller waves; the rate (frequency) and the rope (speed) are unchanged.'],
                        [`The period of a wave ${word}. What happens to its frequency?`, `It ${k === 2 ? 'halves' : k === 3 ? 'becomes one third as big' : 'becomes one quarter as big'}.`, [`It ${word}.`, 'It stays the same.', 'It becomes zero.'], 'f = 1/T: a longer period means fewer waves per second.'],
                        [`Two waves travel along the same rope. Wave A has a wavelength of ${k} m and wave B has a wavelength of 1 m. Which has the higher frequency?`, 'wave B', ['wave A', 'They have the same frequency.', 'You cannot tell without the amplitudes.'], 'Same rope means same speed, so the shorter wavelength has the higher frequency.'],
                        [`Two sounds travel through air: one of ${fa} Hz and one of ${fa * k} Hz. How does the wavelength of the ${fa * k} Hz sound compare?`, `It is ${k === 2 ? 'half' : `one ${k === 3 ? 'third' : 'quarter'}`} as long.`, [`It is ${k} times as long.`, 'It is the same length.', 'It travels faster instead.'], 'Same air, same speed: λ = v/f, so multiplying f by k divides λ by k.'],
                        ['What decides the speed of a sound wave?', 'the material it travels through (and its temperature)', ['how loud it is', 'how high its pitch is', 'how hard the source is hit'], 'The medium sets the speed.'],
                        ['Ripples move from deep water into shallow water, where they slow down. What happens to their frequency?', 'It stays the same.', ['It goes down.', 'It goes up.', 'It becomes zero.'], 'The source sets the frequency; only speed and wavelength change.'],
                        ['A sound passes from air into water, where it travels faster. What happens to its wavelength?', 'It gets longer.', ['It gets shorter.', 'It stays the same.', 'The frequency gets higher instead.'], 'f stays the same and v goes up, so λ = v/f gets longer.'],
                        [`Wave P has a period of 0.5 s and wave Q has a period of ${k} s. Which has the higher frequency?`, 'wave P', ['wave Q', 'They have the same frequency.', 'You need the wavelengths to tell.'], 'The shorter the period, the more waves per second.'],
                    ];
                    const [qn, right, wrong, why] = rng.pick(items);
                    return mk(qn, CA.mc(rng, right, wrong), why, { right });
                },
            },
            {
                id: 'travel-time', name: 'How far? How long?', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // thunder
                        const t = rng.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15]);
                        const d = V_AIR * t;
                        return mk(R`${rng.pick(NAMES)} sees a flash of lightning and hears the thunder ${t} seconds later. Sound travels at 343 m/s. About how far away was the lightning, in meters? (Light arrives almost instantly.)`, A(d, 'm'), R`Distance = speed × time \(= 343 \times ${t} = ${tx(d)}\) m (about ${nf(d / 1000, 1)} km).`, { v: V_AIR, t, ask: 'd' });
                    }
                    if (kind === 1) {   // time for sound to cross a distance
                        const t = rng.pick([0.5, 1.5, 2, 2.5, 3, 4, 0.2, 0.4]), d = r6(V_AIR * t);
                        const place = rng.pick(['a football field and back', 'a lake', 'a canyon', 'a valley', 'a park']);
                        if (!isInt(d)) return this.gen(rng);
                        return mk(R`A shout travels ${nf(d)} m across ${place}. Sound travels at 343 m/s. How long does it take, in seconds?`, A(t, 's'), R`Time = distance ÷ speed \(= \frac{${tx(d)}}{343} = ${tx(t)}\) s.`, { v: V_AIR, d, ask: 't' });
                    }
                    if (kind === 2) {   // a ripple crossing a pond
                        const v = rng.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), t = rng.pick([10, 12, 15, 20, 25, 30, 40]), d = r6(v * t);
                        return mk(R`Ripples travel across a pond at ${nf(v)} m/s. The pond is ${nf(d)} m wide. How long does a ripple take to cross it, in seconds?`, A(t, 's'), R`\(t = \frac{d}{v} = \frac{${tx(d)}}{${tx(v)}} = ${t}\) s.`, { v, d, ask: 't' });
                    }
                    const f = rng.pick([0.1, 0.125, 0.2, 0.25]), lam = rng.pick([40, 60, 80, 100, 120]), v = f * lam, t = rng.pick([10, 20, 30, 60, 100]);
                    return mk(R`An ocean swell has a frequency of ${nf(f)} Hz and a wavelength of ${lam} m. How far does a crest travel in ${t} seconds, in meters?`, A(v * t, 'm'), R`\(v = f\lambda = ${tx(f)} \times ${lam} = ${tx(v)}\) m/s, so in ${t} s it travels \(${tx(v)} \times ${t} = ${tx(v * t)}\) m.`, { f, lam, t, ask: 'd2' });
                },
            },
            {
                id: 'new-medium', name: 'A wave enters a new medium', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // air → water, frequency kept
                        const [f, lw] = rng.pick([[740, 2], [1480, 1], [2960, 0.5], [3700, 0.4], [1850, 0.8], [5920, 0.25], [7400, 0.2], [370, 4], [925, 1.6]]);
                        const askAir = rng.bool();
                        if (askAir) return mk(R`A ${nf(f)} Hz sound from a speaker on a boat goes from the water (1,480 m/s) into the air (343 m/s). What is its wavelength in the air, in centimeters, to the nearest centimeter?`, AR(34300 / f, 'cm', 0),
                            R`The frequency stays ${nf(f)} Hz. In air \(\lambda = \frac{343}{${tx(f)}} \approx ${tx(343 / f, 4)}\) m \(\approx ${CA.round(34300 / f, 0)}\) cm.`, { f, v: V_AIR, cm: true });
                        return mk(R`A ${nf(f)} Hz sound travels from air (343 m/s) into a swimming pool, where sound travels at 1,480 m/s. What is its wavelength in the water, in meters?`, A(lw, 'm'),
                            R`The frequency stays ${nf(f)} Hz (the source sets it). In water \(\lambda = \frac{1480}{${tx(f)}} = ${tx(lw)}\) m.`, { f, v: V_WATER });
                    }
                    if (kind === 1) {   // water waves, deep → shallow
                        let v1, l1, v2, f;
                        do { v1 = rng.pick([4, 5, 6, 8, 10, 12]); l1 = rng.pick([8, 10, 12, 15, 20, 24, 30, 40]); f = v1 / l1; v2 = rng.pick([1.5, 2, 2.5, 3, 4]); } while (v2 >= v1 || !tidy(v2 / f, 2));
                        const l2 = v2 / f;
                        return mk(R`Waves in deep water travel at ${v1} m/s with a wavelength of ${l1} m. Near the beach the water is shallow and they slow to ${nf(v2)} m/s. What is their wavelength in the shallow water, in meters?`, A(l2, 'm'),
                            R`The frequency \(f = \frac{${v1}}{${l1}}\) Hz does not change. In shallow water \(\lambda = \frac{v}{f} = ${tx(v2)} \div \frac{${v1}}{${l1}} = \frac{${tx(v2)} \times ${l1}}{${v1}} = ${tx(l2)}\) m. (The speed is multiplied by \(\frac{${tx(v2)}}{${v1}}\), so the wavelength is too.)`, { v1, l1, v2 });
                    }
                    if (kind === 2) {   // joined ropes
                        let v1, l1, v2;
                        do { v1 = rng.pick([6, 8, 10, 12, 15, 20]); l1 = rng.pick([1.2, 1.5, 2, 2.4, 3, 4]); v2 = rng.pick([2, 3, 4, 5, 6, 8, 9, 10]); } while (v2 >= v1 || !tidy(l1 * v2 / v1, 2));
                        const l2 = l1 * v2 / v1;
                        return mk(R`A light rope is tied to a heavy rope. A wave travels along the light rope at ${v1} m/s with a wavelength of ${nf(l1)} m, then passes into the heavy rope where it travels at ${v2} m/s. What is its wavelength on the heavy rope, in meters?`, A(l2, 'm'),
                            R`The frequency \(f = \frac{${v1}}{${tx(l1)}}\) Hz does not change. On the heavy rope \(\lambda = \frac{v}{f} = \frac{${v2} \times ${tx(l1)}}{${v1}} = ${tx(l2)}\) m. (The speed is multiplied by \(\frac{${v2}}{${v1}}\), so the wavelength is too.)`, { v1, l1, v2 });
                    }
                    // light into glass: speed 200,000 km/s
                    const [col, nm] = rng.pick([['red', 660], ['red', 690], ['orange', 600], ['yellow', 585], ['green', 540], ['green', 525], ['blue', 465], ['violet', 420], ['blue', 480]]);
                    const g = rng.pick([[200000, 'glass'], [225000, 'water']]);
                    const l2 = nm * g[0] / 300000;
                    if (!isInt(l2)) return this.gen(rng);
                    return mk(R`${cap(col)} light has a wavelength of ${nm} nm in air, where it travels at 300,000 km/s. In ${g[1]}, light travels at ${nf(g[0])} km/s. What is the wavelength of this light in ${g[1]}, in nm?`, A(l2, 'nm'),
                        R`The frequency stays the same, so the wavelength shrinks in the same ratio as the speed: \(${nm} \times \frac{${tx(g[0])}}{300{,}000} = ${l2}\) nm.`, { nm, v2: g[0] });
                },
            },
            {
                id: 'multi-step', name: 'Multi-step wave problems', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind === 0) {   // per minute → speed
                        const perMin = rng.pick([6, 10, 12, 15, 18, 20, 24, 30]), lam = rng.pick([5, 8, 10, 12, 15, 20, 25, 30]);
                        const f = perMin / 60, v = r6(f * lam);
                        if (!tidy(v, 2)) return this.gen(rng);
                        return mk(R`An anchored boat rises and falls ${perMin} times per minute as waves pass. The crests are ${lam} m apart. How fast are the waves moving, in m/s?`, A(v, 'm/s'),
                            R`\(f = \frac{${perMin}}{60} = ${tx(f, 4)}\) Hz, so \(v = f\lambda = ${tx(f, 4)} \times ${lam} = ${tx(v)}\) m/s.`, { perMin, lam });
                    }
                    if (kind === 1) {   // wave machine: time to travel
                        const n = rng.pick([10, 12, 15, 20, 24, 30]), t = rng.pick([4, 5, 6, 8, 10, 12]), lam = rng.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2]), D = rng.pick([6, 12, 15, 18, 20, 24, 30, 36]);
                        const f = n / t, v = f * lam, tt = D / v;
                        if (!tidy(f, 2) || !tidy(v, 2) || !tidy(tt, 2)) return this.gen(rng);
                        return mk(R`A wave machine at a pool makes ${n} waves in ${t} seconds. The waves are ${nf(lam)} m long. How long does a crest take to travel the ${D} m length of the pool, in seconds?`, A(tt, 's'),
                            R`\(f = \frac{${n}}{${t}} = ${tx(f)}\) Hz; \(v = f\lambda = ${tx(f)} \times ${tx(lam)} = ${tx(v)}\) m/s; time \(= \frac{${D}}{${tx(v)}} = ${tx(tt)}\) s.`, { n, t, lam, D });
                    }
                    if (kind === 2) {   // how many wavelengths fit
                        const [f, lam] = rng.pick([[686, 0.5], [490, 0.7], [980, 0.35], [245, 1.4], [700, 0.49], [1372, 0.25], [350, 0.98], [343, 1], [1715, 0.2], [2744, 0.125]]);
                        const N = rng.int(6, 40), D = r6(N * lam);
                        if (!tidy(D, 2)) return this.gen(rng);
                        return mk(R`A ${nf(f)} Hz note is played at one end of a ${nf(D)} m hallway. Sound travels at 343 m/s. How many complete wavelengths of the note fit along the hallway?`, A(N, ''),
                            R`\(\lambda = \frac{343}{${f}} = ${tx(lam)}\) m, so \(\frac{${tx(D)}}{${tx(lam)}} = ${N}\) wavelengths fit.`, { f, D });
                    }
                    if (kind === 3) {   // sonar depth
                        const v = rng.pick([1480, 1500]), t = rng.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.6, 2, 3, 4]);
                        const depth = v * t / 2;
                        return mk(R`A ship's sonar sends a sound pulse straight down. The echo from the seabed comes back ${nf(t)} s later. Sound travels at ${nf(v)} m/s in this water. How deep is the water, in meters?`, A(depth, 'm'),
                            R`The pulse travels \(${tx(v)} \times ${tx(t)} = ${tx(v * t)}\) m down <em>and back</em>, so the depth is \(${tx(v * t)} \div 2 = ${tx(depth)}\) m.`, { v, t });
                    }
                    // bat echo in ms
                    const tms = rng.pick([4, 6, 8, 10, 12, 20, 30, 40, 50]), d = V_AIR * tms / 1000 / 2;
                    return mk(R`A bat sends out a squeak and hears the echo from a moth ${tms} ms later. Sound travels at 343 m/s. How far away is the moth, in meters, to 2 decimal places?`, AR(d, 'm', 2),
                        R`\(${tms}\) ms \(= ${tx(tms / 1000)}\) s. The sound goes there and back: \(343 \times ${tx(tms / 1000)} = ${tx(V_AIR * tms / 1000)}\) m, so the moth is \(${tx(V_AIR * tms / 1000)} \div 2 \approx ${tx(d, 2)}\) m away.`, { tms });
                },
            },
            {
                id: 'scaling', name: 'Compare and scale waves', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // same medium, f1 → f2
                        let f1, f2, l1;
                        do { f1 = rng.pick([100, 200, 250, 300, 400, 500, 600, 800]); f2 = rng.pick([150, 200, 300, 400, 500, 600, 750, 1000, 1200, 1600]); l1 = rng.pick([0.6, 0.8, 1.2, 1.5, 2, 2.4, 3]); } while (f1 === f2 || !tidy(l1 * f1 / f2, 2));
                        const l2 = l1 * f1 / f2;
                        return mk(R`In a certain material, a ${f1} Hz wave has a wavelength of ${nf(l1)} m. What is the wavelength of a ${f2} Hz wave in the same material, in meters?`, A(l2, 'm'),
                            R`Same material, same speed: \(v = ${f1} \times ${tx(l1)} = ${tx(f1 * l1)}\) m/s. Then \(\lambda = \frac{${tx(f1 * l1)}}{${f2}} = ${tx(l2)}\) m.`, { f1, l1, f2 });
                    }
                    if (kind === 1) {   // hearing range ratio
                        const lo = rng.pick([20, 25, 40, 50, 100]), hi = rng.pick([10000, 12000, 15000, 16000, 20000]);
                        return mk(R`In air, how many times longer is the wavelength of a ${lo} Hz rumble than the wavelength of a ${nf(hi)} Hz squeak?`, A(hi / lo, ''),
                            R`Same air, same speed, so \(\lambda \propto \frac1f\): the ratio is \(\frac{${tx(hi)}}{${lo}} = ${tx(hi / lo)}\).`, { lo, hi });
                    }
                    if (kind === 2) {   // hearing limits
                        const which = rng.bool();
                        if (which) return mk(R`The lowest sound most people can hear is about 20 Hz. Taking sound speed as 343 m/s, what is the wavelength of a 20 Hz sound, in meters, to 2 decimal places?`, AR(343 / 20, 'm', 2), R`\(\lambda = \frac{343}{20} = 17.15\) m — longer than a school bus!`, { v: V_AIR, f: 20 });
                        const f = rng.pick([16000, 17150, 20000, 18000]);
                        return mk(R`Young people can hear sounds up to about ${nf(f)} Hz. Taking sound speed as 343 m/s, what is the wavelength of a ${nf(f)} Hz sound, in centimeters, to 2 decimal places?`, AR(34300 / f, 'cm', 2), R`\(\lambda = \frac{343}{${tx(f)}} \approx ${tx(343 / f, 5)}\) m \(\approx ${tx(34300 / f, 2)}\) cm.`, { v: V_AIR, f, cm: true });
                    }
                    // speed changes, frequency fixed (e.g. tighter string)
                    let v1, v2, l1;
                    do { v1 = rng.pick([20, 30, 40, 50, 60, 80]); v2 = rng.pick([30, 45, 60, 75, 90, 100, 120]); l1 = rng.pick([0.5, 0.8, 1, 1.2, 1.5, 2]); } while (v1 === v2 || !tidy(l1 * v2 / v1, 2));
                    const l2 = l1 * v2 / v1;
                    return mk(R`A vibrator shakes the end of a stretched cord at a fixed frequency, making waves ${nf(l1)} m long that travel at ${v1} m/s. The cord is then pulled tighter, so the waves travel at ${v2} m/s. The vibrator's frequency is unchanged. What is the new wavelength, in meters?`, A(l2, 'm'),
                        R`The frequency \(f = \frac{${v1}}{${tx(l1)}}\) Hz stays the same, so \(\lambda = \frac{v}{f} = \frac{${v2} \times ${tx(l1)}}{${v1}} = ${tx(l2)}\) m. (Speed × \(\frac{${v2}}{${v1}}\), so wavelength × \(\frac{${v2}}{${v1}}\).)`, { v1, l1, v2 });
                },
            },
        ],

        assignment: [
            ['wave-vocab', 3], ['wave-types', 3], ['count-waves', 3], ['period-frequency', 3], ['unit-change', 3],
            ['find-speed', 4], ['find-wavelength', 4], ['find-frequency', 3], ['distance-graph', 3], ['time-graph', 3], ['what-changes', 3], ['travel-time', 3],
            ['new-medium', 4], ['multi-step', 4], ['scaling', 4],
        ],
    };
    tagKinds(LESSON.practice, ['travel-time', 'new-medium', 'multi-step', 'scaling', 'find-wavelength', 'period-frequency']);
    CA.register(LESSON);
})();
