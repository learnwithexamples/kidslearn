/* Wireless · Lesson 4: Signals, Information & Bandwidth */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, WL = CA.wl;
    const { INK, ACCENT, DARK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const fmt = x => (Math.round(x * 1e6) / 1e6).toLocaleString('en-US', { maximumFractionDigits: 6 });  // 1,411.2
    const tn = x => fmt(x).replace(/,/g, '{,}');                                                          // inside TeX
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    /** Exact answer (integers or short decimals), shown with thousands separators. */
    const A = (v, unit) => { const r = isInt(v) ? Math.round(v) : CA.round(v, 4); return CA.num(r, unit, { show: CA.m(tn(r)) }); };
    /** Rounded answer: the question says how to round; accepted within 1%. */
    const AR = (v, dp, unit) => { const r = CA.round(v, dp); return WL.ans(r, unit, 0.01, { show: CA.m(tn(r)) }); };
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const bin8 = n => n.toString(2).padStart(8, '0');
    const bitsFor = L => { let n = 0; while (2 ** n < L) n++; return n; };
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const UNITS_NOTE = '(Use 1 byte = 8 bits, 1 kB = 1000 bytes, 1 MB = 1000 kB and 1 GB = 1000 MB.)';

    // ── Figures ──────────────────────────────────────────────────────────
    const path = pts => 'M' + pts.map(([x, y]) => `${Math.round(x * 100) / 100} ${Math.round(y * 100) / 100}`).join(' L');
    /** A smooth "voice-like" analog signal. */
    function analogFig(w = 280, h = 100) {
        const x0 = 8, x1 = w - 8, yc = h / 2, A0 = h / 2 - 10, pts = [];
        for (let i = 0; i <= 400; i++) {
            const t = i / 400;
            const y = (0.55 * Math.sin(2 * Math.PI * 1.5 * t) + 0.3 * Math.sin(2 * Math.PI * 4 * t + 1) + 0.15 * Math.sin(2 * Math.PI * 9 * t + 2)) / 1.0;
            pts.push([x0 + (x1 - x0) * t, yc - A0 * y]);
        }
        return F.svg(w, h, F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1 }) + F.path(path(pts), { stroke: DARK, width: 2 }), { label: 'analog signal' });
    }
    /** Received digital signal with noise, the decision line, and the regenerated clean bits. */
    function noisyBitsFig(bits, clean) {
        const w = 280, h = clean ? 100 : 114, x0 = 8, x1 = w - 8, yc = 58, A0 = 23, n = bits.length, pts = [];
        for (let i = 0; i <= 600; i++) {
            const t = i / 600, b = bits[Math.min(n - 1, Math.floor(t * n))] === '1' ? 1 : -1;
            const noise = clean ? 0 : 0.28 * Math.sin(173 * t) + 0.2 * Math.sin(411 * t + 1.3) + 0.12 * Math.sin(997 * t + 0.4);
            pts.push([x0 + (x1 - x0) * t, yc - A0 * (b + noise)]);
        }
        let body = '';
        for (let k = 0; k < n; k++) body += F.text(x0 + (x1 - x0) * (k + 0.5) / n, 11, bits[k], { anchor: 'middle', size: 11, fill: ACCENT, bold: true });
        if (!clean) body += F.line(x0, yc, x1, yc, { stroke: ACCENT, width: 1, dash: '4 3' }) + F.text(x1, h - 2, 'dashed line = decision line', { anchor: 'end', size: 9, fill: ACCENT });
        body += F.path(path(pts), { stroke: DARK, width: 1.8 });
        return F.svg(w, h, body, { label: clean ? 'regenerated bits' : 'noisy received bits' });
    }
    /** A wave and its samples (stems with dots). alias: also dash the slow wave the samples seem to show. */
    function sampleFig({ cycles = 2, samples = 16, alias = false, w = 280, h = 100 }) {
        const x0 = 8, x1 = w - 8, yc = h / 2, A0 = h / 2 - 12, X = t => x0 + (x1 - x0) * t, pts = [];
        for (let i = 0; i <= 600; i++) { const t = i / 600; pts.push([X(t), yc - A0 * Math.sin(2 * Math.PI * cycles * t)]); }
        let body = F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1 }) + F.path(path(pts), { stroke: '#a3b5ee', width: 1.6 });
        if (alias) {
            const ap = []; const fa = cycles - samples;      // the frequency the samples pretend to have
            for (let i = 0; i <= 300; i++) { const t = i / 300; ap.push([X(t), yc - A0 * Math.sin(2 * Math.PI * fa * t)]); }
            body += F.path(path(ap), { stroke: ACCENT, width: 1.6, dash: '5 4' });
        }
        for (let k = 0; k <= samples; k++) {
            const t = k / samples, y = yc - A0 * Math.sin(2 * Math.PI * cycles * t);
            body += F.line(X(t), yc, X(t), y, { stroke: INK, width: 1.2 }) + F.dot(X(t), y, { r: 3, fill: INK });
        }
        return F.svg(w, h, body, { label: 'sampled signal' });
    }
    /** A wave rounded to 2^bits levels (staircase), with the levels drawn. */
    function quantFig(bits = 3) {
        const w = 280, h = 130, x0 = 30, x1 = w - 8, yc = h / 2, A0 = h / 2 - 10, L = 2 ** bits, N = 16;
        const lev = k => yc + A0 - (2 * A0) * k / (L - 1);
        let body = '';
        for (let k = 0; k < L; k++) body += F.line(x0, lev(k), x1, lev(k), { stroke: '#e2e8f0', width: 1 }) + F.text(x0 - 4, lev(k) + 3, String(k), { anchor: 'end', size: 9, fill: '#4a5568' });
        const pts = [];
        for (let i = 0; i <= 400; i++) { const t = i / 400; pts.push([x0 + (x1 - x0) * t, yc - A0 * Math.sin(2 * Math.PI * t)]); }
        body += F.path(path(pts), { stroke: '#a3b5ee', width: 1.6 });
        const st = [];
        for (let k = 0; k < N; k++) {
            const t = k / N, v = Math.sin(2 * Math.PI * t), q = Math.round((v + 1) / 2 * (L - 1));
            st.push([x0 + (x1 - x0) * t, lev(q)], [x0 + (x1 - x0) * (k + 1) / N, lev(q)]);
            body += F.dot(x0 + (x1 - x0) * t, lev(q), { r: 2.6, fill: ACCENT });
        }
        body += F.path(path(st), { stroke: ACCENT, width: 1.6 });
        return F.svg(w, h, body, { label: `${bits}-bit quantization` });
    }

    // ── Shared contexts ──────────────────────────────────────────────────
    const ANALOG = [
        'the voltage coming out of a microphone', 'the groove cut into a vinyl record', 'the red liquid rising in a glass thermometer',
        'the needle on a car’s speedometer dial', 'the sound wave of your voice traveling through the air', 'a dimmer knob that brightens a lamp smoothly',
        'the water level in a bathtub as it fills', 'the hands of a clock sweeping smoothly around the dial', 'the brightness of daylight from sunrise to noon',
        'the pressure wave from a plucked guitar string',
    ];
    const DIGITAL = [
        'the numbers stored on a music CD', 'a text message sent as 1s and 0s', 'a light switch that is either ON or OFF',
        'a Morse code message of short and long beeps', 'an MP3 song file on a phone', 'a digital clock display that jumps from 7:59 to 8:00',
        'a photo stored as a number for each pixel', 'the data flowing through a USB cable', 'a QR code', 'a scoreboard that shows whole-number scores',
    ];
    // Sources with a highest frequency, for sampling problems. u = unit of the numbers.
    const SOURCES = [
        { w: 'a bird song with notes up to', lo: 6, hi: 12, u: 'kHz' },
        { w: 'a bat’s call with sounds up to', lo: 40, hi: 110, u: 'kHz' },
        { w: 'a dolphin’s whistle with sounds up to', lo: 10, hi: 24, u: 'kHz' },
        { w: 'a violin recording with overtones up to', lo: 10, hi: 20, u: 'kHz' },
        { w: 'a heartbeat (ECG) signal with frequencies up to', lo: 40, hi: 150, u: 'Hz' },
        { w: 'an earthquake sensor signal with frequencies up to', lo: 10, hi: 50, u: 'Hz' },
        { w: 'an elephant’s low rumble with sounds up to', lo: 20, hi: 40, u: 'Hz' },
        { w: 'a vibration sensor on a bridge measuring frequencies up to', lo: 5, hi: 100, u: 'Hz' },
        { w: 'a drum recording with sounds up to', lo: 8, hi: 18, u: 'kHz' },
        { w: 'an ultrasonic distance sensor whose echo is at', lo: 40, hi: 48, u: 'kHz' },
    ];
    const SAMPLE_RATES = [8, 11.025, 16, 22.05, 32, 44.1, 48, 88.2, 96, 192];   // kHz, real audio rates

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
        id: 4,

        tutorial: [
            {
                h: 'Signals: a message you can send',
                html: R`
                <p>A <strong>signal</strong> is anything that changes in a pattern to carry a message: the sound of your voice,
                   the voltage from a microphone, a flashing flashlight, or a radio wave. Every wireless system in this course
                   — AM, FM, Wi-Fi, Bluetooth, cell phones — exists to move signals from one place to another.</p>
                <p>Signals come in two big families.</p>
                ${F.row(F.cap(analogFig(), 'analog: any value, changing smoothly'), F.cap(WL.wave({ kind: 'bits', bits: '10110010', h: 100 }), 'digital: only a few allowed values'))}
                <table>
                    <tr><th></th><th>Analog</th><th>Digital</th></tr>
                    <tr><td>Values</td><td>any value in a range, changing smoothly</td><td>only a few separate values, usually just 1 and 0</td></tr>
                    <tr><td>Everyday picture</td><td>a ramp or a dimmer knob</td><td>a staircase or a light switch</td></tr>
                    <tr><td>Examples</td><td>sound in the air, a microphone voltage, a vinyl record groove, a glass thermometer</td><td>a text message, a CD, an MP3 file, a photo on a phone, a QR code</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> The real world is mostly analog: sound, light and temperature change
                   smoothly. Computers and phones are digital: they store and send everything as long lists of 1s and 0s
                   called <strong>bits</strong> (short for <em>binary digits</em>).</div>`,
            },
            {
                h: 'Why digital signals shrug off noise',
                html: R`
                <p>Every signal picks up <strong>noise</strong> on its way: random extra wiggles from lightning, motors, other
                   radios and the electronics themselves. With an analog signal, the noise becomes part of the signal: the
                   receiver cannot tell which wiggles were the music and which were noise. Copy a copy of a copy of an old
                   cassette tape and it gets hissier every time.</p>
                <p>A digital receiver only has to answer one question for each bit: <em>is this a 1 or a 0?</em> As long as
                   the noise is not big enough to push the signal across the <strong>decision line</strong>, every bit is
                   read correctly and a perfect, clean copy can be sent on.</p>
                ${F.row(F.cap(noisyBitsFig('10110010', false), 'received: bits plus noise'), F.cap(noisyBitsFig('10110010', true), 'regenerated: a perfect copy'))}
                <p>This is called <strong>regeneration</strong>. A long-distance signal can pass through many repeaters, each
                   one rebuilding clean 1s and 0s, so a video call across the world arrives as sharp as it left.</p>
                <div class="ca-tip"><strong>Picture it.</strong> Whispering a sentence down a line of 20 people (analog) garbles it.
                   Passing a card that just says YES or NO (digital) works perfectly, even if the card gets a little smudged.</div>
                <div class="ca-warn"><strong>Digital is not noise-proof.</strong> If the noise is strong enough, a 1 is read as a
                   0. That is a <strong>bit error</strong>. Digital systems add extra check bits to catch and fix errors (Lesson 7).</div>`,
            },
            {
                h: 'Sampling: turning a smooth wave into numbers',
                html: R`
                <p>To turn an analog sound into digital numbers, we measure it many times a second. Each measurement is a
                   <strong>sample</strong>, and the number of samples per second is the <strong>sampling rate</strong>
                   (measured in hertz: 44,100 Hz means 44,100 samples every second).</p>
                ${F.row(F.cap(sampleFig({ cycles: 2, samples: 16 }), 'enough samples: the wave is clear'))}
                <p>How fast must we sample? A wave goes up and down once per cycle, so we need at least one sample near the top
                   and one near the bottom of every cycle. That gives the famous rule:</p>
                <div class="ca-formula">\[ \text{sampling rate} \;\ge\; 2 \times \text{highest frequency in the signal} \]</div>
                <p>This is the <strong>Nyquist rule</strong> (after Harry Nyquist). The highest frequency a sampling rate can
                   capture, half the sampling rate, is called the <strong>Nyquist frequency</strong>.</p>
                <table>
                    <tr><th>System</th><th>Highest frequency needed</th><th>Sampling rate used</th></tr>
                    <tr><td>Telephone call</td><td>voice up to about 3.4 kHz</td><td>8 kHz (8,000 samples/s): enough for up to 4 kHz</td></tr>
                    <tr><td>Music CD</td><td>human hearing tops out near 20 kHz</td><td>44.1 kHz: enough for up to 22.05 kHz</td></tr>
                    <tr><td>Video soundtracks</td><td>20 kHz</td><td>48 kHz</td></tr>
                </table>
                <p>Sample too slowly and something strange happens: the samples trace out a fake, slower wave. This is called
                   <strong>aliasing</strong>. You have seen it in videos where a car’s spinning wheels seem to turn slowly backwards.</p>
                ${F.row(F.cap(sampleFig({ cycles: 5, samples: 6, alias: true }), 'too few samples: a fake slow wave (dashed)'))}
                <div class="ca-warn"><strong>Twice the highest frequency, not twice the average.</strong> If a bat’s call reaches
                   100 kHz, you must sample at 200 kHz or more, even if most of the call is lower.</div>`,
            },
            {
                h: 'Bit depth: how many levels?',
                html: R`
                <p>Each sample must be stored as a whole number. With \(n\) bits per sample there are \(2^n\) different
                   patterns, so \(2^n\) <strong>levels</strong> to choose from. The number of bits per sample is the
                   <strong>bit depth</strong>.</p>
                ${F.row(F.cap(quantFig(3), '3 bits → 8 levels (0 to 7): each sample is rounded'))}
                <table>
                    <tr><th>Bits \(n\)</th><td>1</td><td>2</td><td>3</td><td>4</td><td>8</td><td>10</td><td>16</td><td>24</td></tr>
                    <tr><th>Levels \(2^n\)</th><td>2</td><td>4</td><td>8</td><td>16</td><td>256</td><td>1,024</td><td>65,536</td><td>16,777,216</td></tr>
                </table>
                <p>Rounding each sample to the nearest level adds a small error, called <strong>quantization noise</strong>.
                   More bits mean more, finer levels and less of this noise. Phone calls use 8 bits (256 levels); CDs use
                   16 bits (65,536 levels); studios often record with 24 bits.</p>
                <div class="ca-key"><strong>Key idea.</strong> Each extra bit <strong>doubles</strong> the number of levels.
                   To find how many bits you need for \(L\) levels, find the smallest \(n\) with \(2^n \ge L\). For 200 levels:
                   \(2^7=128\) is too few and \(2^8=256\) is enough, so 8 bits.</div>
                <div class="ca-tip">The same idea is used for pictures: each color (red, green, blue) of a pixel usually gets
                   8 bits, so 256 shades of each, and \(256^3 = 16{,}777{,}216\) colors in all.</div>`,
            },
            {
                h: 'Bits, bytes and big numbers',
                html: R`
                <p>Bits are grouped into <strong>bytes</strong>: <strong>1 byte = 8 bits</strong>. File sizes are usually given
                   in bytes, while internet speeds are given in <em>bits</em> per second.</p>
                <table>
                    <tr><th>Unit</th><th>Means</th><th>Unit</th><th>Means</th></tr>
                    <tr><td>1 kB (kilobyte)</td><td>1,000 bytes</td><td>1 kbps</td><td>1,000 bits per second</td></tr>
                    <tr><td>1 MB (megabyte)</td><td>1,000,000 bytes</td><td>1 Mbps</td><td>1,000,000 bits per second</td></tr>
                    <tr><td>1 GB (gigabyte)</td><td>1,000,000,000 bytes</td><td>1 Gbps</td><td>1,000,000,000 bits per second</td></tr>
                </table>
                <div class="ca-warn"><strong>Big B or little b?</strong> <strong>B</strong> means bytes and <strong>b</strong>
                   means bits. 1 MB is <em>eight times</em> as much as 1 Mb.</div>
                <p>Text is stored as numbers too. In the <strong>ASCII</strong> code every letter, digit and symbol has a number
                   that fits in one byte:</p>
                <table>
                    <tr><th>Character</th><th>Number</th><th>Byte (8 bits)</th></tr>
                    <tr><td>A</td><td>65</td><td>01000001</td></tr>
                    <tr><td>B</td><td>66</td><td>01000010</td></tr>
                    <tr><td>C</td><td>67</td><td>01000011</td></tr>
                    <tr><td>H</td><td>72</td><td>01001000</td></tr>
                    <tr><td>I</td><td>73</td><td>01001001</td></tr>
                    <tr><td>Z</td><td>90</td><td>01011010</td></tr>
                    <tr><td>a (small)</td><td>97</td><td>01100001</td></tr>
                    <tr><td>space</td><td>32</td><td>00100000</td></tr>
                </table>
                <p>The capital letters run in order from A = 65 to Z = 90, so "HI" is sent as 01001000 01001001: 16 bits.
                   Today’s phones use <strong>Unicode</strong>, which keeps these same codes for English letters (1 byte each)
                   and adds codes for every alphabet and for emoji (most emoji take 4 bytes).</p>
                <div class="ca-tip">Some computers count 1 KB as 1,024 bytes (because \(2^{10}=1024\)). In this course we always use
                   1,000, like internet speeds and drive makers do.</div>`,
            },
            {
                h: 'Bit rate and file size',
                html: R`
                <p>The <strong>bit rate</strong> is how many bits a signal produces (or a link carries) every second.
                   For uncompressed digital audio:</p>
                <div class="ca-formula">\[ \text{bit rate} = \text{samples per second} \times \text{bits per sample} \times \text{number of channels} \]</div>
                <p>A CD is stereo (2 channels: left and right):</p>
                <div class="ca-formula">\[ 44{,}100 \times 16 \times 2 = 1{,}411{,}200 \text{ bits/s} = 1{,}411.2 \text{ kbps} \]</div>
                <p>A phone call: \(8{,}000 \times 8 \times 1 = 64{,}000\) bits/s = 64 kbps.</p>
                <p>Then the size of a recording is</p>
                <div class="ca-formula">\[ \text{size in bits} = \text{bit rate} \times \text{time in seconds}, \qquad \text{bytes} = \text{bits} \div 8 \]</div>
                <p><strong>Example.</strong> A 3-minute CD-quality song: \(1{,}411{,}200 \times 180 = 254{,}016{,}000\) bits
                   \(\div 8 = 31{,}752{,}000\) bytes \(\approx 31.8\) MB.</p>
                <p>Pictures work the same way: a photo 1920 pixels wide and 1080 tall with 3 bytes (24 bits) per pixel is
                   \(1920 \times 1080 \times 3 = 6{,}220{,}800\) bytes \(\approx 6.2\) MB before compression.</p>
                <div class="ca-key"><strong>Key idea.</strong> Always ask: is this number in bits or bytes, per second or in total?
                   Write the units at every step and the conversions take care of themselves.</div>`,
            },
            {
                h: 'Download times, Mbps vs MB/s, and compression',
                html: R`
                <div class="ca-formula">\[ \text{time} = \frac{\text{amount of data}}{\text{data rate}} \quad \text{(both in bits, or both in bytes)} \]</div>
                <p><strong>Example.</strong> How long does a 500 MB game update take on a 50 Mbps connection?
                   500 MB = \(500 \times 8 = 4{,}000\) Mb, and \(4{,}000 \div 50 = 80\) seconds.</p>
                <div class="ca-warn"><strong>The Mbps vs MB/s trap.</strong> Internet plans are sold in megabits per second (Mbps),
                   but download windows often show megabytes per second (MB/s). Divide by 8: a 100 Mbps plan downloads at
                   most 12.5 MB/s. Real downloads are usually a bit slower than the plan, because other devices share the
                   connection and some bits are used for addresses and error checks.</div>
                <p><strong>Compression</strong> makes files smaller so they download faster and take less space.</p>
                <ul>
                    <li><strong>Lossless</strong> compression (ZIP, FLAC, PNG) finds patterns and writes them more briefly; the original comes back exactly.</li>
                    <li><strong>Lossy</strong> compression (MP3, AAC, JPEG, streaming video) also throws away details people can barely notice. A 128 kbps MP3 is about 11 times smaller than CD audio (1411.2 ÷ 128 ≈ 11).</li>
                </ul>
                <p>The <strong>compression ratio</strong> is original size ÷ compressed size.</p>`,
            },
            {
                h: 'Bandwidth: how wide a slice of frequencies',
                html: R`
                <p>Most signals are a mix of many frequencies at once. The <strong>bandwidth</strong> of a signal is the width
                   of its range of frequencies:</p>
                <div class="ca-formula">\[ \text{bandwidth} = \text{highest frequency} - \text{lowest frequency} \]</div>
                ${F.row(F.cap(WL.spectrum([{ f0: 300, f1: 3400, label: 'phone voice' }], { min: 0, max: 4000, unit: 'Hz', ticks: [300, 3400] }), 'bandwidth = 3400 − 300 = 3100 Hz'))}
                <table>
                    <tr><th>Signal</th><th>Range</th><th>Bandwidth</th></tr>
                    <tr><td>Telephone voice</td><td>about 300–3,400 Hz</td><td>about 3.1 kHz</td></tr>
                    <tr><td>Human hearing / hi-fi music</td><td>20–20,000 Hz</td><td>about 20 kHz</td></tr>
                    <tr><td>One US TV channel</td><td>for example 470–476 MHz</td><td>6 MHz</td></tr>
                    <tr><td>One Wi-Fi channel</td><td>for example 5,170–5,250 MHz</td><td>20, 40, 80 or 160 MHz (320 MHz in Wi-Fi 7)</td></tr>
                </table>
                <p>Why do old phone calls sound "thin"? The phone network keeps only about 300–3,400 Hz, so the deep and the very
                   high parts of a voice are cut off. Speech is still understandable, but music sounds flat.</p>
                <div class="ca-key"><strong>Key idea.</strong> More bandwidth carries more information. A signal can only change
                   as fast as its highest frequencies allow, and quicker changes mean more bits per second. A wide channel is
                   like a highway with more lanes: that is why a 6 MHz TV channel carries pictures, a 3 kHz phone channel only
                   voice, and wide Wi-Fi channels carry the fastest data.</div>
                <div class="ca-tip">In everyday talk people also say "bandwidth" for data rate ("my bandwidth is 100 Mbps").
                   In radio, bandwidth means a range of <em>frequencies</em>, measured in hertz.</div>`,
            },
        ],

        summary: [
            { topic: 'Analog vs digital', points: [
                'Analog: any value, changing smoothly. Digital: a few separate values (1s and 0s).',
                'Digital can be regenerated: each bit is decided as 1 or 0, so noise is removed.',
            ] },
            { topic: 'Sampling', points: [
                R`Sampling rate \(\ge 2\times\) the highest frequency (Nyquist).`,
                'Phone: 8 kHz. CD: 44.1 kHz. Too slow → aliasing.',
                R`\(n\) bits → \(2^n\) levels; each extra bit doubles the levels.`,
            ] },
            { topic: 'Data', points: [
                '1 byte = 8 bits; k = 1,000, M = 1,000,000, G = 1,000,000,000.',
                'Bit rate = sample rate × bits × channels (CD: 1,411.2 kbps).',
                'Time = data ÷ rate. Mbps ÷ 8 = MB/s.',
            ] },
            { topic: 'Bandwidth', points: [
                'Bandwidth = highest − lowest frequency (in Hz).',
                'Voice ≈ 300–3,400 Hz; hearing 20–20,000 Hz.',
                'More bandwidth → more data per second.',
            ] },
        ],

        examples: [
            {
                title: 'The Nyquist rule',
                q: R`A bird recorder must capture songs with notes up to 9 kHz. What is the lowest sampling rate it can use?`,
                steps: [
                    R`Nyquist: sample at least twice the highest frequency.`,
                    R`\(2 \times 9 \text{ kHz} = 18 \text{ kHz}\), that is 18,000 samples every second.`,
                ],
                answer: R`18 kHz`,
            },
            {
                title: 'How many bits per sample?',
                q: R`A light sensor must report one of 600 different brightness levels. How many bits does each reading need?`,
                steps: [
                    R`Find the smallest \(n\) with \(2^n \ge 600\).`,
                    R`\(2^9 = 512\) is too few; \(2^{10} = 1{,}024\) is enough.`,
                    R`So each reading needs 10 bits.`,
                ],
                answer: R`10 bits`,
            },
            {
                title: 'Bit rate of CD audio',
                q: R`CD audio uses 44,100 samples per second, 16 bits per sample and 2 channels. Find its bit rate in kbps.`,
                steps: [
                    R`Bit rate \(= 44{,}100 \times 16 \times 2 = 1{,}411{,}200\) bits per second.`,
                    R`Divide by 1,000 for kbps: \(1{,}411.2\) kbps.`,
                ],
                answer: R`1,411.2 kbps`,
            },
            {
                title: 'File size of a recording',
                q: R`A 4-minute podcast is recorded uncompressed at 48,000 samples per second, 16 bits, mono. How many MB is the file?`,
                steps: [
                    R`Bit rate: \(48{,}000 \times 16 \times 1 = 768{,}000\) bits/s.`,
                    R`Time: 4 minutes = 240 s, so \(768{,}000 \times 240 = 184{,}320{,}000\) bits.`,
                    R`Bytes: \(184{,}320{,}000 \div 8 = 23{,}040{,}000\) bytes = 23.04 MB.`,
                ],
                answer: R`23.04 MB`,
            },
            {
                title: 'Download time (the Mbps trap)',
                q: R`A 2.5 GB movie downloads over a 100 Mbps connection. How many seconds does it take at full speed?`,
                steps: [
                    R`Get both in bits: 2.5 GB = 2,500 MB = \(2{,}500 \times 8 = 20{,}000\) Mb.`,
                    R`Time \(= 20{,}000 \div 100 = 200\) s (a bit over 3 minutes).`,
                    R`Forgetting the ×8 would give 25 s: eight times too fast.`,
                ],
                answer: R`200 s`,
            },
            {
                title: 'Letters as bits',
                q: R`In ASCII, A = 65 and the capital letters follow in order. What letter does the byte 01000110 stand for?`,
                fig: WL.wave({ kind: 'bits', bits: '01000110' }),
                steps: [
                    R`Place values of the 8 bits: 128, 64, 32, 16, 8, 4, 2, 1.`,
                    R`01000110 has 1s in the 64, 4 and 2 places: \(64+4+2=70\).`,
                    R`\(70 - 65 = 5\), so it is 5 letters after A: B, C, D, E, <strong>F</strong>.`,
                ],
                answer: R`F`,
            },
        ],

        practice: [
            {
                id: 'analog-digital', name: 'Analog or digital?', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 2) {
                        const isA = rng.bool(), item = rng.pick(isA ? ANALOG : DIGITAL), right = isA ? 'analog' : 'digital';
                        return mk(R`Is this analog or digital? <em>${cap(item)}</em>.`, CA.mc(rng, right, ['analog', 'digital'], { keepOrder: true }),
                            isA ? 'It can take any value and changes smoothly, so it is analog.' : 'It only uses separate, fixed values (steps, on/off or 1s and 0s), so it is digital.',
                            { t: 'ad', item, right });
                    }
                    const wantD = kind === 0, [right, model] = rng.sample(wantD ? DIGITAL : ANALOG, 2), wrong = rng.sample(wantD ? ANALOG : DIGITAL, 3);
                    return mk(wantD ? `Here is a digital example, using only separate, fixed values: ${model}. Which one of these is <strong>also digital</strong>?` : `Here is an analog example, changing smoothly through every value: ${model}. Which one of these is <strong>also analog</strong>?`,
                        CA.mc(rng, cap(right), wrong.map(cap)),
                        wantD ? `${cap(right)}: it only uses separate values. The others all change smoothly, so they are analog.` : `${cap(right)}: it changes smoothly and can take any value. The others use separate steps, so they are digital.`,
                        { t: 'ad', item: right, right: wantD ? 'digital' : 'analog' });
                },
            },
            {
                id: 'bits-bytes', name: 'Bits, bytes, kB, MB and GB', level: 1,
                gen(rng) {
                    const t = rng.int(0, 5);
                    if (t === 0) { const n = rng.int(3, 900), thing = rng.pick(['text message', 'short note', 'contact card', 'sensor log', 'shopping list', 'game save file']); return mk(R`A small ${thing} holds ${fmt(n)} bytes. How many bits is that? ${UNITS_NOTE}`, A(n * 8, 'bits'), R`\(${tn(n)}\times 8 = ${tn(n * 8)}\) bits.`, { t: 'conv', v: n, from: 'B', to: 'b' }); }
                    if (t === 1) { const n = 8 * rng.int(2, 900), thing = rng.pick(['message', 'sensor reading', 'password', 'web address', 'game score record']); return mk(R`A ${thing} is ${fmt(n)} bits long. How many bytes is that? ${UNITS_NOTE}`, A(n / 8, 'bytes'), R`\(${tn(n)}\div 8 = ${tn(n / 8)}\) bytes.`, { t: 'conv', v: n, from: 'b', to: 'B' }); }
                    if (t === 2) { const n = rng.int(2, 90), thing = rng.pick(['e-mail', 'web page', 'document', 'photo thumbnail', 'icon', 'spreadsheet']); return mk(R`A ${thing} is ${n} kB. How many bits is that? ${UNITS_NOTE}`, A(n * 8000, 'bits'), R`\(${n}\) kB \(= ${tn(n * 1000)}\) bytes, and \(${tn(n * 1000)}\times 8 = ${tn(n * 8000)}\) bits.`, { t: 'conv', v: n, from: 'kB', to: 'b' }); }
                    if (t === 3) { const n = rng.int(2, 160) / 2, thing = rng.pick(['song', 'photo', 'video clip', 'app', 'podcast episode', 'slideshow']); return mk(R`A ${thing} is ${fmt(n)} MB (megabytes). How many Mb (megabits) is that? ${UNITS_NOTE}`, A(n * 8, 'Mb'), R`\(${tn(n)}\times 8 = ${tn(n * 8)}\) Mb.`, { t: 'conv', v: n, from: 'MB', to: 'Mb' }); }
                    if (t === 4) { const n = rng.int(12, 990) / 10, thing = rng.pick(['movie', 'video game', 'phone backup', 'software update', 'TV series download']); return mk(R`A ${thing} is ${fmt(n)} GB. How many MB is that? ${UNITS_NOTE}`, A(n * 1000, 'MB'), R`\(${tn(n)}\times 1000 = ${tn(n * 1000)}\) MB.`, { t: 'conv', v: n, from: 'GB', to: 'MB' }); }
                    const n = 4 * rng.int(3, 400), thing = rng.pick(['song', 'photo', 'video clip', 'app update', 'podcast episode']); return mk(R`A ${thing} is ${fmt(n)} Mb (megabits). How many MB (megabytes) is that? ${UNITS_NOTE}`, A(n / 8, 'MB'), R`\(${tn(n)}\div 8 = ${tn(n / 8)}\) MB.`, { t: 'conv', v: n, from: 'Mb', to: 'MB' });
                },
            },
            {
                id: 'levels', name: 'Bits per sample → number of levels', level: 1,
                gen(rng) {
                    const ctx = rng.pick([
                        ['A temperature sensor stores each reading with', 'different readings'],
                        ['A music recorder stores each sample with', 'different levels'],
                        ['A drawing app stores the brightness of each pixel with', 'different shades'],
                        ['An old video game stored each color code with', 'different colors'],
                        ['A robot’s light sensor sends each reading as', 'different values'],
                        ['A voice recorder stores each sample with', 'different levels'],
                        ['A weather station stores each wind-speed reading with', 'different readings'],
                    ]);
                    const n = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 24]);
                    return mk(R`${ctx[0]} ${n} bit${n > 1 ? 's' : ''}. How many ${ctx[1]} are possible?`, A(2 ** n, ''), R`\(n\) bits give \(2^n\) patterns: \(2^{${n}} = ${tn(2 ** n)}\).`, { t: 'levels', n });
                },
            },
            {
                id: 'nyquist', name: 'The Nyquist rule', level: 1,
                gen(rng) {
                    const s = rng.pick(SOURCES), f = rng.bool(0.7) ? rng.int(s.lo, s.hi) : rng.int(2 * s.lo, 2 * s.hi) / 2;
                    if (rng.bool(0.65)) {
                        return mk(R`A recorder must capture ${s.w} ${fmt(f)} ${s.u}. What is the lowest sampling rate (in ${s.u}) that can capture it?`,
                            A(2 * f, s.u), R`Sample at least twice the highest frequency: \(2\times ${tn(f)} = ${tn(2 * f)}\) ${s.u}.`, { t: 'nyq', f, dir: 0 });
                    }
                    const fs = rng.bool(0.5) ? rng.pick(SAMPLE_RATES) : 2 * f, u = rng.bool(0.5) && fs === 2 * f ? s.u : 'kHz';
                    return mk(R`A digital recorder samples at ${fmt(fs)} ${u}. What is the highest frequency (in ${u}) it can record correctly?`,
                        A(fs / 2, u), R`The highest frequency is half the sampling rate: \(${tn(fs)}\div 2 = ${tn(fs / 2)}\) ${u}.`, { t: 'nyq', fs, dir: 1 });
                },
            },
            {
                id: 'bandwidth-range', name: 'Bandwidth from a frequency range', level: 1,
                gen(rng) {
                    const ctx = rng.pick([
                        { w: 'A telephone line passes voice frequencies from', u: 'Hz', mk: () => [rng.pick([200, 250, 300, 350]), rng.pick([3000, 3200, 3400, 3500])] },
                        { w: 'A hearing test plays tones from', u: 'Hz', mk: () => [rng.pick([20, 50, 100, 125, 250]), 1000 * rng.int(4, 16)] },
                        { w: 'A guitar pickup produces frequencies from', u: 'Hz', mk: () => [rng.int(7, 10) * 10, 1000 * rng.int(3, 8)] },
                        { w: 'A radio channel uses frequencies from', u: 'MHz', mk: () => { const a = rng.int(400, 900); return [a, a + rng.pick([6, 8, 10, 12, 20])]; } },
                        { w: 'A walkie-talkie channel uses frequencies from', u: 'kHz', mk: () => { const a = rng.int(462500, 462700); return [a, a + rng.pick([10, 12, 20, 25])]; } },
                        { w: 'A small speaker can play frequencies from', u: 'Hz', mk: () => [rng.pick([80, 100, 120, 150, 200]), 1000 * rng.int(10, 18)] },
                        { w: 'A Wi-Fi channel uses frequencies from', u: 'MHz', mk: () => { const a = 5000 + 10 * rng.int(17, 80); return [a, a + rng.pick([20, 40, 80])]; } },
                    ]);
                    const [lo, hi] = ctx.mk(), B = hi - lo;
                    const style = rng.int(0, 2);
                    if (style === 2) {
                        return mk(R`A signal starts at ${fmt(lo)} ${ctx.u} and has a bandwidth of ${fmt(B)} ${ctx.u}. What is its highest frequency (in ${ctx.u})?`,
                            A(hi, ctx.u), R`Highest = lowest + bandwidth \(= ${tn(lo)} + ${tn(B)} = ${tn(hi)}\) ${ctx.u}.`, { t: 'bw', lo, hi, dir: 1 });
                    }
                    const fig = style === 1 ? WL.spectrum([{ f0: lo, f1: hi, label: 'signal' }], { min: lo - B * 0.25, max: hi + B * 0.25, unit: ctx.u, ticks: [lo, hi] }) : undefined;
                    return mk(style === 1 ? R`The figure shows the range of frequencies in a signal. What is its bandwidth (in ${ctx.u})?`
                        : R`${ctx.w} ${fmt(lo)} ${ctx.u} to ${fmt(hi)} ${ctx.u}. What is the bandwidth (in ${ctx.u})?`,
                        A(B, ctx.u), R`Bandwidth = highest − lowest \(= ${tn(hi)} - ${tn(lo)} = ${tn(B)}\) ${ctx.u}.`, { t: 'bw', lo, hi, dir: 0 }, fig);
                },
            },
            {
                id: 'bits-needed', name: 'How many bits are needed?', level: 2,
                gen(rng) {
                    const t = rng.int(0, 5);
                    let L, w;
                    if (t === 0) { L = rng.int(30, 4000); w = `give every student in a school district of ${fmt(L)} students a different ID code`; }
                    else if (t === 1) { L = rng.int(5, 3000); w = `store one of ${fmt(L)} different brightness levels`; }
                    else if (t === 2) { const top = rng.int(9, 9999); L = top + 1; w = `store any whole number from 0 to ${fmt(top)}`; }
                    else if (t === 3) { L = rng.int(40, 2500); w = `give each of the ${fmt(L)} seats in a stadium section its own number`; }
                    else if (t === 4) { const X = rng.int(5, 120); L = 10 * X + 1; w = `record a temperature from 0 °C to ${X} °C in steps of 0.1 °C (that is ${fmt(L)} possible readings)`; }
                    else { L = rng.int(3, 60); w = `choose one of ${L} colors in a paint app`; }
                    const n = bitsFor(L);
                    return mk(R`What is the smallest number of bits that can ${w}?`, A(n, 'bits'),
                        R`Smallest \(n\) with \(2^n\ge ${tn(L)}\): \(2^{${n - 1}} = ${tn(2 ** (n - 1))}\) is too few, \(2^{${n}} = ${tn(2 ** n)}\) is enough. So ${n} bits.`, { t: 'need', L });
                },
            },
            {
                id: 'audio-bitrate', name: 'Bit rate of digital audio', level: 2,
                gen(rng) {
                    const fs = rng.pick(SAMPLE_RATES), b = rng.pick([8, 12, 16, 20, 24]), chs = rng.pick([[1, 'mono (1 channel)'], [2, 'stereo (2 channels)'], [2, 'stereo (2 channels)'], [6, '5.1 surround sound (6 channels)']]);
                    const dev = rng.pick(['A voice recorder app', 'A studio recorder', 'A game console', 'A podcast microphone', 'A music keyboard', 'A video camera', 'A science data logger']);
                    const kbps = fs * b * chs[0];
                    if (rng.bool(0.25)) {
                        return mk(R`${dev} records uncompressed audio at ${fmt(fs * 1000)} samples per second in ${chs[1]}. Its bit rate is ${fmt(kbps)} kbps. How many bits does each sample use?`,
                            A(b, 'bits'), R`Bits per sample \(= \dfrac{${tn(kbps * 1000)}}{${tn(fs * 1000)}\times ${chs[0]}} = ${b}\).`, { t: 'rate', fs, ch: chs[0], kbps, want: 'b' });
                    }
                    return mk(R`${dev} records uncompressed audio at ${fmt(fs * 1000)} samples per second, ${b} bits per sample, in ${chs[1]}. What is the bit rate in kbps?`,
                        A(kbps, 'kbps'), R`\(${tn(fs * 1000)}\times ${b}\times ${chs[0]} = ${tn(kbps * 1000)}\) bits/s \(= ${tn(kbps)}\) kbps.`, { t: 'rate', fs, b, ch: chs[0], want: 'kbps' });
                },
            },
            {
                id: 'file-size', name: 'File sizes: sound, pictures and text', level: 2,
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const fs = rng.pick([8, 16, 22.05, 44.1, 48]), b = rng.pick([8, 16, 24]), ch = rng.pick([1, 2]), min = rng.pick([1, 2, 3, 4, 5, 10, 0.5, 1.5, 2.5]);
                        const bytes = fs * 1000 * b * ch * min * 60 / 8, MB = bytes / 1e6;
                        return mk(R`A ${fmt(min)}-minute recording is stored uncompressed at ${fmt(fs * 1000)} samples per second, ${b} bits per sample, ${ch === 1 ? 'mono' : 'stereo'}. How big is the file in MB, to the nearest 0.01 MB? ${UNITS_NOTE}`,
                            AR(MB, 2, 'MB'), R`Bits \(= ${tn(fs * 1000)}\times ${b}\times ${ch}\times ${tn(min * 60)} = ${tn(bytes * 8)}\); bytes \(= ${tn(bytes)}\) \(\approx ${tn(CA.round(MB, 2))}\) MB.`, { t: 'size', kind: 'audio', fs, b, ch, min });
                    }
                    if (t === 1) {
                        const [W, H] = rng.pick([[640, 480], [800, 600], [1024, 768], [1280, 720], [1920, 1080], [2560, 1440], [3840, 2160], [4000, 3000], [1200, 1200], [3000, 2000], [1600, 900]]);
                        const bpp = rng.pick([1, 3, 3, 4]), bytes = W * H * bpp, MB = bytes / 1e6;
                        const what = bpp === 1 ? 'black-and-white (gray) photo with 1 byte per pixel' : bpp === 3 ? 'color photo with 3 bytes (24 bits) per pixel' : 'color image with 4 bytes per pixel (color plus see-through level)';
                        return mk(R`An uncompressed ${what} is ${fmt(W)} pixels wide and ${fmt(H)} pixels tall. How many MB is it, to the nearest 0.01 MB? ${UNITS_NOTE}`,
                            AR(MB, 2, 'MB'), R`\(${tn(W)}\times ${tn(H)}\times ${bpp} = ${tn(bytes)}\) bytes \(\approx ${tn(CA.round(MB, 2))}\) MB.`, { t: 'size', kind: 'image', W, H, bpp });
                    }
                    const pages = rng.int(80, 600), chars = rng.pick([1500, 1800, 2000, 2400, 2500, 3000]), kB = pages * chars / 1000;
                    return mk(R`A book has ${pages} pages with about ${fmt(chars)} characters per page. Stored as plain text with 1 byte per character, how many kB is it? ${UNITS_NOTE}`,
                        A(kB, 'kB'), R`\(${pages}\times ${tn(chars)} = ${tn(pages * chars)}\) bytes \(= ${tn(kB)}\) kB. A whole book is smaller than one photo!`, { t: 'size', kind: 'text', pages, chars });
                },
            },
            {
                id: 'download-time', name: 'Download times', level: 2,
                gen(rng) {
                    const what = rng.pick(['game update', 'movie', 'app', 'photo album', 'video', 'software update', 'music album', 'school project file']);
                    const S = rng.pick([10, 20, 25, 40, 50, 80, 100, 150, 200, 250, 300, 400, 500, 1000]);
                    if (rng.bool(0.25)) {
                        let MB, T; do { MB = rng.pick([50, 100, 150, 200, 250, 300, 400, 500, 600, 750, 800, 1000, 1200, 1500, 2000]); T = rng.pick([4, 5, 8, 10, 16, 20, 25, 40, 50, 80]); } while (!isInt(MB * 8 / T * 1000));
                        const v = MB * 8 / T;
                        return mk(R`${rng.pick(NAMES)} wants a ${fmt(MB)} MB ${what} to download in ${T} seconds. What connection speed is needed, in Mbps? ${UNITS_NOTE}`,
                            A(v, 'Mbps'), R`\(${tn(MB)}\) MB \(= ${tn(MB * 8)}\) Mb, and \(${tn(MB * 8)}\div ${T} = ${tn(v)}\) Mbps.`, { t: 'dl', MB, T, want: 'S' });
                    }
                    const useGB = rng.bool(0.4);
                    let size, sec;
                    for (;;) {
                        size = useGB ? rng.int(2, 120) / (rng.bool() ? 1 : 2) : rng.pick([5, 10, 15, 20, 25, 40, 50, 75, 100, 120, 150, 200, 250, 300, 400, 450, 500, 600, 750, 900]);
                        sec = (useGB ? size * 1000 : size) * 8 / S;
                        if (isInt(sec * 10) && sec >= 1) break;
                    }
                    const inMin = useGB && sec >= 120 && isInt(sec / 6);
                    const ans = inMin ? A(sec / 60, 'min') : A(sec, 's');
                    return mk(R`How long does a ${fmt(size)} ${useGB ? 'GB' : 'MB'} ${what} take to download at ${fmt(S)} Mbps, in ${inMin ? 'minutes' : 'seconds'}? Assume the full speed. ${UNITS_NOTE}`,
                        ans, R`${useGB ? R`\(${tn(size)}\) GB \(= ${tn(size * 1000)}\) MB \(= ` : R`\(${tn(size)}\) MB \(= `}${tn((useGB ? size * 1000 : size) * 8)}\) Mb. Time \(= ${tn((useGB ? size * 1000 : size) * 8)}\div ${S} = ${tn(sec)}\) s${inMin ? R` \(= ${tn(sec / 60)}\) min` : ''}.`,
                        { t: 'dl', MB: useGB ? size * 1000 : size, S, want: inMin ? 'min' : 's' });
                },
            },
            {
                id: 'mbps-mbs', name: 'Mbps vs MB/s', level: 2,
                gen(rng) {
                    const t = rng.int(0, 2), name = rng.pick(NAMES);
                    if (t === 0) {
                        const S = rng.pick([10, 20, 30, 40, 50, 60, 75, 100, 120, 150, 200, 250, 300, 400, 500, 600, 800, 940, 1000, 2000]);
                        return mk(R`${name}’s internet plan is ${fmt(S)} Mbps. What is the fastest download speed in MB/s (megabytes per second)?`, A(S / 8, 'MB/s'), R`Divide by 8 bits per byte: \(${tn(S)}\div 8 = ${tn(S / 8)}\) MB/s.`, { t: 'mm', S, to: 'MBs' });
                    }
                    if (t === 1) {
                        const v = rng.int(3, 250) / (rng.bool(0.7) ? 1 : 2);
                        return mk(R`A download window shows ${fmt(v)} MB/s. What is that speed in Mbps?`, A(v * 8, 'Mbps'), R`Multiply by 8: \(${tn(v)}\times 8 = ${tn(v * 8)}\) Mbps.`, { t: 'mm', v, to: 'Mbps' });
                    }
                    const S = 8 * rng.int(3, 120), shown = rng.pick([S / 8, S / 8, S / 8 - rng.int(1, 3), S / 8 + rng.int(1, 3)]);
                    const right = shown * 8 > S ? 'Faster than the plan' : shown * 8 === S ? 'Exactly the plan speed' : 'Slower than the plan';
                    return mk(R`${name}’s plan is ${fmt(S)} Mbps. A game launcher shows the download at ${fmt(shown)} MB/s. Compared with the plan speed, the download is…`,
                        CA.mc(rng, right, ['Faster than the plan', 'Exactly the plan speed', 'Slower than the plan', 'Impossible to compare: they are different kinds of units'], { keepOrder: true }),
                        R`\(${tn(shown)}\) MB/s \(\times 8 = ${tn(shown * 8)}\) Mbps, against a plan of ${fmt(S)} Mbps: ${right.toLowerCase()}.`, { t: 'mm', S, shown, right });
                },
            },
            {
                id: 'ascii', name: 'Letters as bytes (ASCII)', level: 2,
                gen(rng) {
                    const t = rng.int(0, 3), note = 'In ASCII, A = 65 (01000001), B = 66, and so on in order to Z = 90.';
                    const code = rng.int(65, 90), L = String.fromCharCode(code);
                    if (t === 0) {
                        const wrong = [String.fromCharCode(code === 90 ? 89 : code + 1), String.fromCharCode(code === 65 ? 66 : code - 1), String.fromCharCode(65 + ((code - 65 + 13) % 26)), String.fromCharCode(65 + ((code - 65 + 2) % 26))];
                        return mk(R`${note} The figure shows one byte sent as a digital signal. Which letter is it?`, CA.mc(rng, L, wrong),
                            R`${bin8(code)} \(= ${[128, 64, 32, 16, 8, 4, 2, 1].filter((p, i) => bin8(code)[i] === '1').join('+')} = ${code}\), which is ${code - 65} after A: ${L}.`, { t: 'ascii', code, want: 'letter' }, WL.wave({ kind: 'bits', bits: bin8(code) }));
                    }
                    if (t === 1) {
                        const rev = bin8(code).split('').reverse().join(''), flip = (code ^ 4).toString(2).padStart(8, '0');
                        const wrong = [bin8(code + (code < 90 ? 1 : -1)), rev, flip, bin8(code - 1 < 65 ? 67 : code - 1)].filter(x => x !== bin8(code));
                        return mk(R`${note} Which byte is the code for the letter ${L}?`, CA.mc(rng, bin8(code), wrong),
                            R`${L} is ${code - 65} after A, so its code is \(65+${code - 65}=${code}=${[128, 64, 32, 16, 8, 4, 2, 1].filter(p => code & p).join('+')}\): ${bin8(code)}.`, { t: 'ascii', code, want: 'byte' });
                    }
                    if (t === 2) {
                        const n = rng.int(65, 122);
                        return mk(R`What number (in ordinary base 10) does the byte ${bin8(n)} stand for? (Place values: 128, 64, 32, 16, 8, 4, 2, 1.)`, A(n, ''),
                            R`Add the place values with a 1: \(${[128, 64, 32, 16, 8, 4, 2, 1].filter(p => n & p).join('+')} = ${n}\).`, { t: 'ascii', code: n, want: 'num' });
                    }
                    const word = rng.pick(['HELLO', 'RADIO', 'WAVE', 'SIGNAL', 'ANTENNA', 'BLUETOOTH', 'WIRELESS', 'HI MOM', 'SEE YOU SOON', 'GOOD NIGHT', 'WIFI', 'MESSAGE', 'CALL ME']);
                    return mk(R`A message "${word}" is sent in ASCII, one byte (8 bits) per character; a space counts as a character too. How many bits are sent?`, A(word.length * 8, 'bits'),
                        R`"${word}" has ${word.length} characters, so \(${word.length}\times 8 = ${word.length * 8}\) bits.`, { t: 'ascii', word, want: 'bits' });
                },
            },
            {
                id: 'signal-concepts', name: 'Ideas: noise, sampling and bandwidth', level: 2,
                gen(rng) {
                    const Q = [
                        ['Why can a digital signal be passed through many repeaters without getting worse?', 'Each repeater decides whether every bit is a 1 or a 0 and sends out a fresh, clean copy', ['Digital signals travel faster than light, so noise cannot catch them', 'Digital signals never pick up any noise at all', 'Each repeater turns the volume up, which drowns out the noise'], 'Noise only matters if it pushes a bit across the decision line; otherwise every bit is rebuilt perfectly.'],
                        ['What does the Nyquist rule say?', 'Sample at least twice as fast as the highest frequency in the signal', ['Sample exactly at the highest frequency in the signal', 'Sample at half the highest frequency in the signal', 'Sample at least twice as fast as the average frequency'], 'Each cycle needs at least two samples, so the sampling rate must be at least twice the highest frequency.'],
                        ['Why do music CDs use 44,100 samples per second?', 'It is more than twice 20 kHz, the highest pitch people can hear', ['People can hear sounds up to 44.1 kHz', 'It makes every song exactly the same file size', 'Faster sampling would make the music play too fast'], '2 × 20 kHz = 40 kHz, and 44.1 kHz leaves a little room to spare.'],
                        ['What happens if a sound is sampled too slowly?', 'High frequencies show up as fake lower frequencies (aliasing)', ['The recording plays back faster', 'The high frequencies come out louder', 'Nothing: you can always fill in the gaps exactly'], 'Too few samples trace out a slower wave that was never there: that is aliasing.'],
                        ['Going from 8 bits to 9 bits per sample does what to the number of levels?', 'Doubles it (256 → 512)', ['Adds one level (256 → 257)', 'Adds 8 levels (256 → 264)', 'Doubles the sampling rate'], 'Each extra bit doubles the number of patterns: 2⁹ = 512 = 2 × 256.'],
                        ['Which is more data: 1 MB or 1 Mb?', '1 MB: a megabyte is 8 times a megabit', ['1 Mb: a megabit is 8 times a megabyte', 'They are the same amount', '1 Mb: bits are bigger than bytes'], 'B is bytes and b is bits; 1 byte = 8 bits.'],
                        ['Why do voices on an old landline phone sound "thin"?', 'The phone line keeps only about 300–3,400 Hz, cutting off lows and highs', ['Phone lines make voices louder than normal', 'The phone samples 44,100 times per second', 'Sound travels more slowly through wires'], 'The network keeps only the middle of the voice range: enough to understand speech, not enough for rich sound.'],
                        ['Why can a wider channel (more bandwidth) carry more data?', 'A wider range of frequencies lets the signal change faster, so it can carry more bits each second', ['Radio waves travel faster in a wide channel', 'A wide channel is always louder', 'Bandwidth does not affect how much data can be sent'], 'Faster changes need higher frequencies, so a wider band can carry more bits per second.'],
                        ['An MP3 file throws away sounds that people can barely hear to make the file smaller. This is…', 'lossy compression', ['lossless compression', 'aliasing', 'regeneration'], 'Lossy compression throws information away for good; the original cannot be rebuilt exactly.'],
                        ['Rounding each sample to the nearest allowed level adds small errors called…', 'quantization noise', ['aliasing', 'bandwidth', 'compression'], 'The rounding error sounds like a faint hiss; more bits make it smaller.'],
                        ['What does the word "bit" stand for?', 'binary digit', ['big integer', 'byte item', 'basic information transmitter'], 'A bit is one binary digit: a 0 or a 1.'],
                        ['Why does an analog copy of a copy get noisier each time?', 'Noise adds to the signal each time and cannot be told apart from it', ['Analog signals slowly run out of energy in storage', 'Every copy is sampled too slowly', 'Analog copies change the frequency of the music'], 'Once noise is mixed into an analog signal, nothing marks which part is noise, so each copy adds more.'],
                        ['A ZIP file always gives back exactly the original data when it is opened. ZIP is…', 'lossless compression', ['lossy compression', 'aliasing', 'sampling'], 'Lossless compression only rewrites patterns more briefly, so nothing is lost.'],
                        ['In radio, the "bandwidth" of a signal means…', 'the width of the range of frequencies it uses, in hertz', ['how fast the wave travels', 'the height (amplitude) of the wave', 'the length of the antenna'], 'Bandwidth = highest frequency − lowest frequency, measured in Hz.'],
                    ];
                    const [q, right, wrong, why] = rng.pick(Q);
                    return mk(q, CA.mc(rng, right, wrong), `${cap(right)}. ${why}`, { t: 'concept', q });
                },
            },
            {
                id: 'compression', name: 'Compression: ratios and storage', level: 3,
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const r = rng.pick([64, 96, 128, 160, 192, 256, 320]), ratio = 1411.2 / r;
                        return mk(R`Uncompressed CD audio is 1,411.2 kbps. A streaming app sends the same song compressed at ${r} kbps. What is the compression ratio (how many times smaller)? Round to 1 decimal place.`,
                            AR(ratio, 1, ''), R`Ratio \(= 1411.2\div ${r} \approx ${tn(CA.round(ratio, 1))}\).`, { t: 'comp', kind: 'ratio', r });
                    }
                    if (t === 1) {
                        const G = rng.pick([1, 2, 4, 8, 16, 32, 64]), min = rng.pick([2.5, 3, 3.5, 4, 5]), r = rng.pick([96, 128, 160, 192, 256, 320]);
                        const songMB = r * 1000 * min * 60 / 8 / 1e6, n = Math.floor(G * 1000 / songMB + 1e-9);
                        return mk(R`A music player has ${G} GB of free space. Each song lasts ${fmt(min)} minutes and is stored at ${r} kbps. How many complete songs fit? ${UNITS_NOTE}`,
                            A(n, 'songs'), R`One song: \(${r}{,}000\times ${tn(min * 60)} = ${tn(r * 1000 * min * 60)}\) bits \(= ${tn(songMB)}\) MB. \(${tn(G * 1000)}\div ${tn(songMB)} \approx ${tn(CA.round(G * 1000 / songMB, 2))}\), so ${fmt(n)} complete songs.`, { t: 'comp', kind: 'songs', G, min, r });
                    }
                    const [W, H] = rng.pick([[1920, 1080], [3840, 2160], [4000, 3000], [3000, 2000], [2560, 1440], [1280, 720], [4032, 3024]]), k = rng.pick([5, 8, 10, 12, 15, 20, 25]);
                    const MB = W * H * 3 / 1e6 / k;
                    return mk(R`A photo is ${fmt(W)} × ${fmt(H)} pixels with 3 bytes per pixel. Saving it as a JPEG compresses it ${k} times (ratio ${k} : 1). How many MB is the JPEG, to the nearest 0.01 MB? ${UNITS_NOTE}`,
                        AR(MB, 2, 'MB'), R`Uncompressed: \(${tn(W)}\times ${tn(H)}\times 3 = ${tn(W * H * 3)}\) bytes \(= ${tn(W * H * 3 / 1e6)}\) MB. Divide by ${k}: \(\approx ${tn(CA.round(MB, 2))}\) MB.`, { t: 'comp', kind: 'jpeg', W, H, k });
                },
            },
            {
                id: 'streaming', name: 'Streaming and data plans', level: 3,
                gen(rng) {
                    const name = rng.pick(NAMES), t = rng.int(0, 2);
                    if (t === 0) {
                        const Rm = rng.pick([1.5, 2, 3, 4, 5, 6, 8, 10, 15, 25]), T = rng.pick([20, 30, 40, 45, 60, 90, 100, 120, 150, 180]), what = rng.pick(['a movie', 'a video call', 'a livestream', 'a TV show marathon', 'a football game']);
                        const GB = Rm * T * 60 / 8 / 1000;
                        return mk(R`${name} streams ${what} at ${fmt(Rm)} Mbps for ${T} minutes. How many GB of data does that use, to the nearest 0.01 GB? ${UNITS_NOTE}`,
                            AR(GB, 2, 'GB'), R`\(${tn(Rm)}\times ${T * 60} = ${tn(Rm * T * 60)}\) Mb \(= ${tn(Rm * T * 60 / 8)}\) MB \(\approx ${tn(CA.round(GB, 2))}\) GB.`, { t: 'stream', kind: 'GB', Rm, T });
                    }
                    if (t === 1) {
                        const D = rng.pick([1, 2, 3, 5, 10, 15, 20, 50]), Rm = rng.pick([0.5, 1, 1.5, 2, 3, 5, 8]), h = D * 8000 / Rm / 3600;
                        return mk(R`A phone plan has ${D} GB of data. How many hours of video streamed at ${fmt(Rm)} Mbps would use it all? Round to 1 decimal place. ${UNITS_NOTE}`,
                            AR(h, 1, 'hours'), R`\(${D}\) GB \(= ${tn(D * 8000)}\) Mb. \(${tn(D * 8000)}\div ${tn(Rm)} = ${tn(D * 8000 / Rm)}\) s \(\div 3600 \approx ${tn(CA.round(h, 1))}\) hours.`, { t: 'stream', kind: 'hours', D, Rm });
                    }
                    const r = rng.pick([96, 128, 160, 256, 320]), hpd = rng.pick([0.5, 1, 1.5, 2, 3]), days = rng.pick([7, 30, 31]);
                    const GB = r * 1000 * hpd * 3600 * days / 8 / 1e9;
                    return mk(R`${name} streams music at ${r} kbps for ${fmt(hpd)} hour${hpd === 1 ? '' : 's'} a day for ${days} days. How many GB is that, to the nearest 0.01 GB? ${UNITS_NOTE}`,
                        AR(GB, 2, 'GB'), R`Per day: \(${r}{,}000\times ${tn(hpd * 3600)} = ${tn(r * 1000 * hpd * 3600)}\) bits \(= ${tn(r * 1000 * hpd * 3600 / 8e6)}\) MB. Times ${days}: \(\approx ${tn(CA.round(GB, 2))}\) GB.`, { t: 'stream', kind: 'music', r, hpd, days });
                },
            },
            {
                id: 'digitize-design', name: 'Design a digital recorder', level: 3,
                gen(rng) {
                    const t = rng.int(0, 2), s = rng.pick(SOURCES.filter(x => x.u === 'kHz' && x.hi <= 24)), f = rng.int(s.lo, s.hi);
                    if (t === 0) {
                        const b = rng.pick([8, 12, 16, 24]), ch = rng.pick([1, 2]), kbps = 2 * f * b * ch;
                        return mk(R`A recorder must capture ${s.w} ${f} kHz. It samples at exactly the lowest rate the Nyquist rule allows, with ${b} bits per sample, ${ch === 1 ? 'mono' : 'stereo'}. What is its bit rate in kbps?`,
                            A(kbps, 'kbps'), R`Sampling rate \(= 2\times ${f} = ${2 * f}\) kHz. Bit rate \(= ${tn(2 * f * 1000)}\times ${b}\times ${ch} = ${tn(kbps * 1000)}\) bits/s \(= ${tn(kbps)}\) kbps.`, { t: 'design', kind: 'rate', f, b, ch });
                    }
                    if (t === 1) {
                        const L = rng.int(150, 60000), b = bitsFor(L), fs = rng.pick([8, 16, 32, 44.1, 48]), kbps = fs * b;
                        return mk(R`A sensor must tell apart ${fmt(L)} different levels, using the fewest whole bits per sample. It takes ${fmt(fs * 1000)} samples per second on 1 channel. What is its bit rate in kbps?`,
                            A(kbps, 'kbps'), R`Bits: \(2^{${b - 1}}=${tn(2 ** (b - 1))} < ${tn(L)} \le 2^{${b}}=${tn(2 ** b)}\), so ${b} bits. Bit rate \(= ${tn(fs * 1000)}\times ${b} = ${tn(kbps * 1000)}\) bits/s \(= ${tn(kbps)}\) kbps.`, { t: 'design', kind: 'levels', L, fs });
                    }
                    const b = rng.pick([8, 16, 24]), ch = rng.pick([1, 2]), MB = rng.pick([16, 32, 64, 100, 128, 256, 500]);
                    const bps = 2 * f * 1000 * b * ch, min = MB * 8e6 / bps / 60;
                    return mk(R`A recorder for ${s.w} ${f} kHz samples at the Nyquist minimum rate, ${b} bits per sample, ${ch === 1 ? 'mono' : 'stereo'}. How many minutes of sound fit in ${MB} MB of memory? Round to 1 decimal place. ${UNITS_NOTE}`,
                        AR(min, 1, 'min'), R`Bit rate \(= ${tn(2 * f * 1000)}\times ${b}\times ${ch} = ${tn(bps)}\) bits/s. Memory \(= ${tn(MB * 8e6)}\) bits. Time \(= ${tn(MB * 8e6)}\div ${tn(bps)} \approx ${tn(CA.round(MB * 8e6 / bps, 1))}\) s \(\approx ${tn(CA.round(min, 1))}\) min.`, { t: 'design', kind: 'minutes', f, b, ch, MB });
                },
            },
        ],

        assignment: [
            ['analog-digital', 3], ['bits-bytes', 3], ['levels', 3], ['nyquist', 3], ['bandwidth-range', 3],
            ['bits-needed', 3], ['audio-bitrate', 4], ['file-size', 3], ['download-time', 4], ['mbps-mbs', 3], ['ascii', 3], ['signal-concepts', 3],
            ['compression', 4], ['streaming', 4], ['digitize-design', 4],
        ],
    }));
})();
