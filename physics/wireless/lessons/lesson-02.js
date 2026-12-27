/* Wireless Communications · Lesson 2: The Electromagnetic Spectrum & Radio Waves */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, WL = CA.wl;
    const { INK, ACCENT } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const nf = (x, dp = 4) => {
        const r = CA.round(x, dp);
        let s = Math.abs(r).toFixed(dp);
        if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
        const [i, d] = s.split('.');
        return (r < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : '');
    };
    const tx = (x, dp) => nf(x, dp).replace(/,/g, '{,}').replace('−', '-');
    const r6 = x => CA.round(x, 6);
    const isInt = x => Math.abs(x - Math.round(x)) < 1e-9;
    const tidy = (x, dp = 2) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-6;
    const A = (v, unit) => {
        v = r6(v);
        if (isInt(v)) return CA.num(Math.round(v), unit, { show: m(tx(Math.round(v))) });
        return WL.ans(v, unit, Math.abs(v) < 1 ? 0.005 : 0.002, { show: m(tx(v)) });
    };
    const AR = (v, unit, dp) => { const s = CA.round(v, dp); return WL.ans(s, unit, 0.01, { show: m(tx(s, dp)) }); };
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const C = 3e8;
    /** "0.5" and "how to round" words for dp. */
    const roundWords = dp => (dp === 0 ? 'to the nearest whole number' : dp === 1 ? 'to 1 decimal place' : `to ${dp} decimal places`);
    /** A frequency in Hz written in a friendly unit. */
    const fUnit = { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9 };
    const lUnit = { km: 1000, m: 1, cm: 0.01, mm: 0.001 };

    // ── The spectrum ─────────────────────────────────────────────────────
    const BANDS = ['radio waves', 'microwaves', 'infrared', 'visible light', 'ultraviolet', 'X-rays', 'gamma rays'];
    const SHORT = ['Radio', 'Micro-|wave', 'Infra-|red', 'Visible', 'Ultra-|violet', 'X-ray', 'Gamma'];
    const SEG_W = [46, 44, 40, 34, 42, 38, 40];
    const SEG_FILL = ['#c3dafe', '#bee3f8', '#fed7d7', '#fefcbf', '#e9d8fd', '#e2e8f0', '#cbd5e0'];

    /** The EM spectrum as a bar. opt.hide: index shown as "?"; opt.marks: {index: 'A'}; opt.edges: true labels the boundary wavelengths. */
    function spectrumChart(opt = {}) {
        const x0 = 10, y0 = opt.edges ? 26 : 12, hh = 40, w = x0 * 2 + SEG_W.reduce((a, b) => a + b, 0);
        let body = '', x = x0;
        const edges = ['1 m', '1 mm', '700 nm', '400 nm', '10 nm', '0.01 nm'];
        SEG_W.forEach((sw, i) => {
            if (i === 3) {   // a rainbow inside "visible"
                const cols = ['#e53e3e', '#ed8936', '#ecc94b', '#48bb78', '#4299e1', '#805ad5'];
                cols.forEach((c, k) => { body += F.rect(x + k * sw / 6, y0, sw / 6, hh, { fill: c, stroke: 'none', opacity: 0.45 }); });
                body += F.rect(x, y0, sw, hh, { fill: 'none', stroke: INK, width: 1 });
            } else body += F.rect(x, y0, sw, hh, { fill: SEG_FILL[i], stroke: INK, width: 1 });
            const mark = opt.marks && opt.marks[i];
            const lab = opt.hide === i ? ['?'] : mark ? [mark] : SHORT[i].split('|');
            const big = opt.hide === i || mark;
            lab.forEach((t, k) => { body += F.text(x + sw / 2, y0 + hh / 2 + 4 + (k - (lab.length - 1) / 2) * 11, t, { anchor: 'middle', size: big ? 15 : 9, bold: !!big, fill: big ? ACCENT : INK }); });
            if (opt.edges && i < 6) body += F.line(x + sw, y0 - 4, x + sw, y0, { stroke: INK, width: 1 }) + F.text(x + sw, y0 - 7 - (i % 2) * 10, edges[i], { anchor: 'middle', size: 8, fill: '#4a5568' });
            x += sw;
        });
        const ya = y0 + hh + 14, xe = x;
        body += F.line(x0 + 4, ya, xe - 4, ya, { stroke: INK, width: 1.2 }) + F.poly([[xe - 10, ya - 4], [xe - 3, ya], [xe - 10, ya + 4]], { open: true }) + F.poly([[x0 + 10, ya - 4], [x0 + 3, ya], [x0 + 10, ya + 4]], { open: true });
        body += F.text(x0 + 4, ya + 13, '← longer wavelength', { anchor: 'start', size: 9 }) + F.text(xe - 4, ya + 13, 'higher frequency, more energy →', { anchor: 'end', size: 9 });
        return F.svg(w, ya + 18, body, { label: 'electromagnetic spectrum' });
    }

    // Radio bands (Hz).
    const RBANDS = [
        { n: 'LF', name: 'low frequency', lo: 30e3, hi: 300e3 },
        { n: 'MF', name: 'medium frequency', lo: 300e3, hi: 3e6 },
        { n: 'HF', name: 'high frequency', lo: 3e6, hi: 30e6 },
        { n: 'VHF', name: 'very high frequency', lo: 30e6, hi: 300e6 },
        { n: 'UHF', name: 'ultra high frequency', lo: 300e6, hi: 3e9 },
        { n: 'SHF', name: 'super high frequency', lo: 3e9, hi: 30e9 },
        { n: 'EHF', name: 'extremely high frequency', lo: 30e9, hi: 300e9 },
    ];
    const bandOf = f => RBANDS.findIndex(b => f >= b.lo && f < b.hi);

    /** The radio bands as a bar with the decade frequencies underneath. */
    function radioBandChart() {
        const x0 = 12, sw = 39, y0 = 30, hh = 30;
        const ticks = ['30k', '300k', '3M', '30M', '300M', '3G', '30G', '300G'];
        let body = '';
        RBANDS.forEach((b, i) => {
            body += F.rect(x0 + i * sw, y0, sw, hh, { fill: i % 2 ? '#bee3f8' : '#c3dafe', stroke: INK, width: 1 });
            body += F.text(x0 + i * sw + sw / 2, y0 + hh / 2 + 4, b.n, { anchor: 'middle', size: 11, bold: true });
        });
        ticks.forEach((t, i) => { body += F.line(x0 + i * sw, y0 + hh, x0 + i * sw, y0 + hh + 4, { stroke: INK, width: 1 }) + F.text(x0 + i * sw, y0 + hh + 15, t, { anchor: 'middle', size: 9 }); });
        body += F.text(x0 + 3.5 * sw, y0 + hh + 28, 'frequency (Hz): k = kilo, M = mega, G = giga', { anchor: 'middle', size: 9, fill: '#4a5568' });
        const svc = [['AM', 1], ['shortwave', 2], ['FM', 3], ['Wi-Fi 2.4, GPS', 4], ['Wi-Fi 5/6', 5]];
        svc.forEach(([t, i], k) => { body += F.text(x0 + i * sw + sw / 2, y0 - 6 - (k % 2) * 12, t, { anchor: 'middle', size: 9, fill: ACCENT }) + F.line(x0 + i * sw + sw / 2, y0 - 3 - (k % 2) * 12 + 1, x0 + i * sw + sw / 2, y0, { stroke: ACCENT, width: 0.8 }); });
        return F.svg(x0 * 2 + 7 * sw, y0 + hh + 34, body, { label: 'radio bands' });
    }

    // Real signals: f in Hz, the unit the question uses, and a description.
    const SIGNALS = [
        { d: 'the WWVB radio-clock signal from Colorado', f: 60e3, u: 'kHz' },
        { d: 'an AM station at 540 kHz', f: 540e3, u: 'kHz', am: true }, { d: 'an AM station at 600 kHz', f: 600e3, u: 'kHz', am: true },
        { d: 'an AM station at 750 kHz', f: 750e3, u: 'kHz', am: true }, { d: 'an AM station at 1,000 kHz', f: 1000e3, u: 'kHz', am: true },
        { d: 'an AM station at 1,200 kHz', f: 1200e3, u: 'kHz', am: true }, { d: 'an AM station at 1,500 kHz', f: 1500e3, u: 'kHz', am: true },
        { d: 'an AM station at 880 kHz', f: 880e3, u: 'kHz', am: true }, { d: 'an AM station at 1,010 kHz', f: 1010e3, u: 'kHz', am: true },
        { d: 'a shortwave broadcast at 6 MHz', f: 6e6, u: 'MHz' }, { d: 'the WWV time signal at 10 MHz', f: 10e6, u: 'MHz' },
        { d: 'a CB radio at 27 MHz', f: 27e6, u: 'MHz' },
        { d: 'a 100 MHz FM signal', f: 100e6, u: 'MHz' }, { d: 'a 96 MHz FM signal', f: 96e6, u: 'MHz' }, { d: 'a 90 MHz FM signal', f: 90e6, u: 'MHz' },
        { d: 'an FM station at 101.1 MHz', f: 101.1e6, u: 'MHz' }, { d: 'an FM station at 88.5 MHz', f: 88.5e6, u: 'MHz' }, { d: 'an FM station at 105.9 MHz', f: 105.9e6, u: 'MHz' },
        { d: 'an airplane radio at 120 MHz', f: 120e6, u: 'MHz' }, { d: 'a NOAA weather radio broadcast at 162.55 MHz', f: 162.55e6, u: 'MHz' },
        { d: 'a car key fob at 315 MHz', f: 315e6, u: 'MHz' }, { d: 'a TV broadcast at 600 MHz', f: 600e6, u: 'MHz' },
        { d: 'a cell phone signal at 850 MHz', f: 850e6, u: 'MHz' }, { d: 'a cell phone signal at 1,900 MHz', f: 1900e6, u: 'MHz' },
        { d: 'the GPS L1 signal at 1,575.42 MHz', f: 1575.42e6, u: 'MHz' },
        { d: 'Wi-Fi at 2.4 GHz', f: 2.4e9, u: 'GHz' }, { d: 'a microwave oven at 2.45 GHz', f: 2.45e9, u: 'GHz' }, { d: 'Bluetooth at 2.44 GHz', f: 2.44e9, u: 'GHz' },
        { d: 'a 5G phone signal at 3.75 GHz', f: 3.75e9, u: 'GHz' }, { d: 'Wi-Fi at 5 GHz', f: 5e9, u: 'GHz' }, { d: 'Wi-Fi at 6 GHz', f: 6e9, u: 'GHz' },
        { d: 'Wi-Fi at 5.8 GHz', f: 5.8e9, u: 'GHz' }, { d: 'a satellite TV signal at 12 GHz', f: 12e9, u: 'GHz' },
        { d: 'a 5G millimeter-wave signal at 28 GHz', f: 28e9, u: 'GHz' }, { d: 'a 5G millimeter-wave signal at 39 GHz', f: 39e9, u: 'GHz' },
        { d: 'an AM station at 1,700 kHz', f: 1700e3, u: 'kHz', am: true }, { d: 'an AM station at 530 kHz', f: 530e3, u: 'kHz', am: true },
        { d: 'an FM station at 93.3 MHz', f: 93.3e6, u: 'MHz' }, { d: 'an FM station at 107.9 MHz', f: 107.9e6, u: 'MHz' },
        { d: 'a ham radio signal at 7 MHz', f: 7e6, u: 'MHz' }, { d: 'a ham radio signal at 14 MHz', f: 14e6, u: 'MHz' }, { d: 'a ham radio signal at 3.75 MHz', f: 3.75e6, u: 'MHz' },
        { d: 'a marine radio call at 156.8 MHz', f: 156.8e6, u: 'MHz' }, { d: 'a TV broadcast at 500 MHz', f: 500e6, u: 'MHz' },
        { d: 'a cell phone signal at 700 MHz', f: 700e6, u: 'MHz' }, { d: 'a cell phone signal at 2,500 MHz', f: 2500e6, u: 'MHz' },
        { d: 'the GPS L5 signal at 1,176.45 MHz', f: 1176.45e6, u: 'MHz' }, { d: 'the hydrogen radio signal from space at 1,420 MHz', f: 1420e6, u: 'MHz' },
        { d: 'a police radar gun at 24.15 GHz', f: 24.15e9, u: 'GHz' }, { d: 'a car radar at 77 GHz', f: 77e9, u: 'GHz' }, { d: 'Wi-Fi at 6.5 GHz', f: 6.5e9, u: 'GHz' },
    ];
    /** The unit to ask a wavelength in, so the answer is friendly. */
    const lamUnitFor = lam => (lam >= 2000 ? 'km' : lam >= 1 ? 'm' : lam >= 0.01 ? 'cm' : 'mm');


    /** Tag problems of multi-kind generators with their kind (the start of the question), so one sheet mixes the kinds. */
    const tagKinds = (gens, list) => gens.forEach(g => {
        if (!list.includes(g.id)) return;
        const inner = g.gen;
        g.gen = function (rng) { const p = inner.call(this, rng); const k = p.q.replace(/[\d,.]+/g, '#'); p.topic = g.id + ':' + k.slice(0, 26) + '…' + k.slice(-24); return p; };
    });

    const LESSON = {
        id: 2,

        tutorial: [
            {
                h: 'Light and radio are the same kind of wave',
                html: R`
                <p>Sunlight, the signal from your Wi-Fi router, the X-ray at the dentist and the heat you feel from a campfire
                   seem completely different. Amazingly, they are all the same kind of wave: an <strong>electromagnetic
                   (EM) wave</strong>.</p>
                <p>An EM wave is a ripple of <strong>electric and magnetic fields</strong>. Whenever electric charges (such as
                   electrons in a wire) jiggle back and forth, they send out these ripples, the way a hand jiggled in a pool
                   sends out water ripples. The fields wiggle at right angles to the direction of travel, so EM waves are
                   <strong>transverse</strong>.</p>
                <div class="ca-key"><strong>Key idea.</strong> EM waves need <strong>no material</strong> to travel through. They
                   cross the vacuum of space at the <strong>speed of light</strong>:
                   \[ c = 300{,}000{,}000 \text{ m/s} = 3\times10^{8} \text{ m/s} = 300{,}000 \text{ km/s}. \]
                   Every EM wave — radio, light, X-ray — travels at this same speed in space.</div>
                <p>How fast is that? A radio signal could go around the Earth (about 40,000 km) <strong>7.5 times in one
                   second</strong>. Sunlight takes about 8 minutes 20 seconds to cross the 150 million km from the Sun. In air
                   EM waves are only a tiny bit slower (by about 0.03%), so we use \(c\) for air too.</p>
                <div class="ca-tip">The only thing that makes radio different from light is the <strong>frequency</strong>
                   (and so the wavelength). Your eyes are "receivers" tuned to a narrow range of frequencies; a radio is a
                   receiver tuned to much lower ones.</div>`,
            },
            {
                h: 'The electromagnetic spectrum',
                html: R`
                <p>Line up all EM waves from the longest wavelength to the shortest and you get the <strong>electromagnetic
                   spectrum</strong>:</p>
                ${F.row(spectrumChart({ edges: true }))}
                <table>
                    <tr><th>Part</th><th>Typical wavelength</th><th>Made by / used for</th></tr>
                    <tr><td><strong>Radio</strong></td><td>kilometers to about 1 m</td><td>AM and FM radio, TV, radio clocks, two-way radios</td></tr>
                    <tr><td><strong>Microwaves</strong></td><td>about 1 m to 1 mm</td><td>Wi-Fi, cell phones, Bluetooth, GPS, radar, satellite TV, microwave ovens</td></tr>
                    <tr><td><strong>Infrared (IR)</strong></td><td>1 mm to 700 nm</td><td>heat from warm objects, TV remotes, thermal cameras, fiber-optic internet</td></tr>
                    <tr><td><strong>Visible light</strong></td><td>700 nm (red) to 400 nm (violet)</td><td>seeing, photography, plants making food</td></tr>
                    <tr><td><strong>Ultraviolet (UV)</strong></td><td>400 nm to 10 nm</td><td>sunburn and suntans, vitamin D in skin, killing germs</td></tr>
                    <tr><td><strong>X-rays</strong></td><td>10 nm to 0.01 nm</td><td>images of bones and teeth, airport baggage scanners</td></tr>
                    <tr><td><strong>Gamma rays</strong></td><td>shorter than about 0.01 nm</td><td>radioactive materials, sterilizing medical tools, cancer treatment</td></tr>
                </table>
                <p>(1 nm, a <strong>nanometer</strong>, is a billionth of a meter. The boundaries are not sharp — neighbors
                   overlap.)</p>
                <div class="ca-tip"><strong>Memory trick</strong> for the order from long to short wavelength:
                   <strong>R</strong>abbits <strong>M</strong>ate <strong>I</strong>n <strong>V</strong>ery <strong>U</strong>nusual
                   e<strong>X</strong>pensive <strong>G</strong>ardens — Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma.</div>
                <div class="ca-key"><strong>Moving right</strong> along the spectrum: wavelength gets <em>shorter</em>, frequency
                   gets <em>higher</em>, and each little packet of energy (a <strong>photon</strong>) carries <em>more energy</em>.
                   The speed does <em>not</em> change.</div>
                <p>Microwaves are really the high-frequency end of radio. Engineers call everything up to 300 GHz "radio", so
                   Wi-Fi and phone signals are "radio waves" and "microwaves" at the same time.</p>`,
            },
            {
                h: 'Is it dangerous? Ionizing and non-ionizing waves',
                html: R`
                <p>Each photon of an EM wave carries a packet of energy, and higher frequency means a bigger packet. Photons of
                   <strong>high-frequency UV, X-rays and gamma rays</strong> carry enough energy to knock electrons right out of
                   atoms. This is called <strong>ionizing radiation</strong>, and it can damage the DNA in living cells. That is
                   why the dentist puts a lead apron on you for an X-ray, and why sunscreen matters.</p>
                <p><strong>Radio waves, microwaves, infrared and visible light are non-ionizing.</strong> Their photons are far
                   too weak to break molecules apart, no matter how many there are. The only thing very strong radio waves can
                   do is <em>heat</em> things — which is exactly how a microwave oven works, using about 1,000 W trapped inside a
                   metal box.</p>
                <table>
                    <tr><th>Source</th><th>Typical power sent out</th></tr>
                    <tr><td>microwave oven (kept inside the box)</td><td>about 1,000 W</td></tr>
                    <tr><td>FM radio station tower</td><td>thousands of watts (but far away)</td></tr>
                    <tr><td>cell phone</td><td>at most about 1–2 W, usually much less</td></tr>
                    <tr><td>Wi-Fi router</td><td>a fraction of a watt</td></tr>
                </table>
                <div class="ca-key"><strong>Reassurance.</strong> Radio, Wi-Fi, Bluetooth and phone signals are non-ionizing. They
                   cannot damage DNA the way X-rays or strong UV can, and safety limits keep their heating effect tiny.</div>`,
            },
            {
                h: 'The wave equation for light: c = f λ',
                html: R`
                <p>EM waves obey the same wave equation as every wave, with \(v = c\):</p>
                <div class="ca-formula">\[ c = f\lambda \qquad \lambda = \frac{c}{f} \qquad f = \frac{c}{\lambda} \qquad (c = 3\times10^{8}\text{ m/s}) \]</div>
                <p>Radio frequencies are huge numbers, so use the prefixes carefully:</p>
                <table>
                    <tr><th>Prefix</th><th>Means</th><th>Example</th><th>Wavelength</th></tr>
                    <tr><td>kHz</td><td>\(10^3\) Hz = 1,000 Hz</td><td>AM station 1,000 kHz</td><td>\(\frac{300{,}000{,}000}{1{,}000{,}000} = 300\) m</td></tr>
                    <tr><td>MHz</td><td>\(10^6\) Hz = 1,000,000 Hz</td><td>FM station 100 MHz</td><td>\(\frac{300{,}000{,}000}{100{,}000{,}000} = 3\) m</td></tr>
                    <tr><td>GHz</td><td>\(10^9\) Hz</td><td>Wi-Fi 2.4 GHz</td><td>\(\frac{3\times10^8}{2.4\times10^9} = 0.125\) m = 12.5 cm</td></tr>
                    <tr><td>GHz</td><td>\(10^9\) Hz</td><td>Wi-Fi 5 GHz</td><td>0.06 m = 6 cm</td></tr>
                </table>
                <div class="ca-tip"><strong>Shortcut.</strong> \(\lambda\) in meters \(= \frac{300}{f \text{ in MHz}}\). So 100 MHz → 3 m,
                   300 MHz → 1 m, 1,500 MHz → 0.2 m. With GHz: \(\lambda\) in cm \(= \frac{30}{f \text{ in GHz}}\). With kHz:
                   \(\lambda\) in meters \(= \frac{300{,}000}{f \text{ in kHz}}\).</div>
                <div class="ca-warn"><strong>Count the zeros.</strong> The most common mistake is a wrong power of ten. Write the
                   frequency in Hz first (2.4 GHz = 2,400,000,000 Hz), then divide. A sensible answer for a radio wave is
                   millimeters to kilometers — never \(10^{-9}\) m or \(10^{12}\) m.</div>`,
            },
            {
                h: 'The radio bands',
                html: R`
                <p>The radio part of the spectrum is so big that it is split into <strong>bands</strong>, each ten times higher
                   in frequency than the one before:</p>
                ${F.row(radioBandChart())}
                <table>
                    <tr><th>Band</th><th>Frequencies</th><th>Wavelengths</th><th>Who lives there</th></tr>
                    <tr><td><strong>LF</strong> (low)</td><td>30–300 kHz</td><td>10 km – 1 km</td><td>radio clocks (WWVB at 60 kHz), longwave broadcasting in a few countries, navigation beacons</td></tr>
                    <tr><td><strong>MF</strong> (medium)</td><td>300 kHz – 3 MHz</td><td>1 km – 100 m</td><td><strong>AM radio</strong> (530–1,700 kHz in the US)</td></tr>
                    <tr><td><strong>HF</strong> (high)</td><td>3–30 MHz</td><td>100 m – 10 m</td><td>shortwave broadcasts to other continents, amateur (ham) radio, CB radio (27 MHz), airplanes over the oceans</td></tr>
                    <tr><td><strong>VHF</strong> (very high)</td><td>30–300 MHz</td><td>10 m – 1 m</td><td><strong>FM radio</strong> (88–108 MHz), airplane radio (118–137 MHz), marine radio, NOAA weather radio (162 MHz), some TV</td></tr>
                    <tr><td><strong>UHF</strong> (ultra high)</td><td>300 MHz – 3 GHz</td><td>1 m – 10 cm</td><td>TV, most <strong>cell phone</strong> bands, <strong>GPS</strong> (1,575.42 MHz), <strong>Wi-Fi 2.4 GHz</strong>, <strong>Bluetooth</strong>, microwave ovens (2.45 GHz)</td></tr>
                    <tr><td><strong>SHF</strong> (super high)</td><td>3–30 GHz</td><td>10 cm – 1 cm</td><td><strong>Wi-Fi 5 and 6 GHz</strong>, 5G mid-band (3.5–4 GHz), satellite TV (about 12 GHz), radar</td></tr>
                    <tr><td><strong>EHF</strong> (extremely high)</td><td>30–300 GHz</td><td>1 cm – 1 mm</td><td>some 5G millimeter-wave (39 GHz), car radar (77 GHz), radio astronomy</td></tr>
                </table>
                <div class="ca-tip">Notice the pattern: each band edge is 3 × a power of ten, and the wavelength edges are
                   powers of ten (300 MHz ↔ 1 m). That is because \(c = 3\times10^8\).</div>
                <p>Who decides who gets which frequencies? Radio waves don't respect borders, so countries agree on a plan
                   through the International Telecommunication Union. In the US, the FCC hands out licenses, so your FM
                   station and your neighbor's cell phone never shout over each other.</p>`,
            },
            {
                h: 'Radio waves are not sound!',
                html: R`
                <p>A very common mix-up: "A radio station sends sound through the air." It doesn't. It sends <strong>radio
                   waves</strong>, and the radio in your kitchen turns them back into sound with its speaker.</p>
                <table>
                    <tr><th></th><th>Sound</th><th>Radio waves</th></tr>
                    <tr><td>What it is</td><td>pressure wave of molecules bumping each other</td><td>electromagnetic wave (electric and magnetic fields)</td></tr>
                    <tr><td>Type</td><td>longitudinal</td><td>transverse</td></tr>
                    <tr><td>Needs a material?</td><td>yes — cannot cross a vacuum</td><td>no — crosses space easily</td></tr>
                    <tr><td>Speed in air</td><td>343 m/s</td><td>300,000,000 m/s (about 875,000 times faster)</td></tr>
                    <tr><td>Frequencies</td><td>about 20 Hz – 20 kHz (what we hear)</td><td>kHz to hundreds of GHz</td></tr>
                    <tr><td>Can you hear it?</td><td>yes</td><td>no — you need a receiver</td></tr>
                </table>
                <p>Here is the full chain for FM radio: a singer makes <em>sound</em> → a microphone turns it into an
                   <em>electrical signal</em> → the transmitter puts that signal onto a <em>radio wave</em> at, say, 98.5 MHz
                   → the radio wave travels to your radio at the speed of light → your radio pulls the electrical signal back
                   out → the speaker turns it into <em>sound</em> again. Lessons 5 and 6 show exactly how the sound rides on the
                   radio wave.</p>
                <div class="ca-warn">The station's frequency (98.5 MHz) is <strong>not</strong> the pitch of the music. The music
                   itself is still 20 Hz–15 kHz; the 98.5 MHz radio wave just <em>carries</em> it.</div>`,
            },
            {
                h: 'How long does a signal take?',
                html: R`
                <p>Radio is fast, but not instant. Time = distance ÷ speed:</p>
                <div class="ca-formula">\[ t = \frac{d}{c}, \qquad c = 300{,}000 \text{ km/s} \]</div>
                <table>
                    <tr><th>Trip</th><th>Distance</th><th>Time</th></tr>
                    <tr><td>across the United States</td><td>about 4,500 km</td><td>\(\frac{4500}{300000} = 0.015\) s = 15 ms</td></tr>
                    <tr><td>up to a GPS satellite</td><td>about 20,200 km</td><td>about 67 ms</td></tr>
                    <tr><td>up to a geostationary satellite</td><td>35,786 km</td><td>about 119 ms (about 0.24 s up and back down)</td></tr>
                    <tr><td>Earth to the Moon</td><td>about 384,000 km</td><td>about 1.28 s</td></tr>
                    <tr><td>Sun to Earth</td><td>about 150,000,000 km</td><td>500 s ≈ 8 min 20 s</td></tr>
                    <tr><td>Earth to Mars</td><td>55–400 million km</td><td>about 3 to 22 minutes</td></tr>
                </table>
                <p>That is why Mars rovers cannot be driven with a joystick: by the time a command arrives, many minutes have
                   passed. And when you talk to the Moon, every reply comes back at least 2.56 s late (there and back).</p>
                <div class="ca-warn"><strong>Echoes go twice.</strong> In radar (and sonar), the wave goes out <em>and back</em>.
                   If a radar echo returns after 200 µs, the wave traveled \(300{,}000{,}000\times0.0002 = 60{,}000\) m, but
                   the airplane is only half that, 30 km, away.</div>
                <div class="ca-tip"><strong>Comparing wavelengths.</strong> Since \(\lambda = c/f\), wavelength goes down as frequency
                   goes up in the same ratio. Wi-Fi at 5 GHz has a wavelength \(\frac{5}{2.4}\approx2.1\) times shorter than at
                   2.4 GHz (6 cm vs 12.5 cm). An AM wave at 1,000 kHz is 100 times longer than an FM wave at 100 MHz.</div>`,
            },
        ],

        summary: [
            { topic: 'EM waves', points: [
                'Made by jiggling charges; electric and magnetic fields; transverse.',
                'Need no medium. All travel at c = 3 × 10⁸ m/s = 300,000 km/s.',
            ] },
            { topic: 'The spectrum', points: [
                'Radio, Microwave, Infrared, Visible, UV, X-ray, Gamma.',
                'To the right: shorter λ, higher f, more energy per photon.',
                'High UV, X-rays, gamma are ionizing; radio, Wi-Fi and phones are not.',
            ] },
            { topic: 'Calculating', points: [
                R`\(c = f\lambda\). Write f in Hz first.`,
                R`\(\lambda\) (m) = 300 ÷ f (MHz). 1,000 kHz → 300 m; 100 MHz → 3 m; 2.4 GHz → 12.5 cm.`,
                R`Travel time \(t = d/c\); an echo goes there and back.`,
            ] },
            { topic: 'Radio bands', points: [
                'LF, MF (AM), HF (shortwave), VHF (FM), UHF (phones, GPS, Wi-Fi 2.4), SHF (Wi-Fi 5/6), EHF.',
                'Radio waves are not sound: a receiver turns them into sound.',
            ] },
        ],

        examples: [
            {
                title: 'An AM station',
                q: R`An AM radio station broadcasts at 1,000 kHz. What is the wavelength of its radio waves?`,
                steps: [
                    R`Convert: 1,000 kHz = 1,000,000 Hz \(= 10^6\) Hz.`,
                    R`\(\lambda = \frac{c}{f} = \frac{300{,}000{,}000}{1{,}000{,}000} = 300\) m — about three football fields!`,
                ],
                answer: R`300 m`,
            },
            {
                title: 'Wi-Fi in centimeters',
                q: R`A Wi-Fi router uses 2.4 GHz. Find the wavelength in centimeters.`,
                steps: [
                    R`2.4 GHz = 2,400,000,000 Hz \(= 2.4\times10^9\) Hz.`,
                    R`\(\lambda = \frac{3\times10^8}{2.4\times10^9} = 0.125\) m.`,
                    R`0.125 m \(\times 100 = 12.5\) cm.`,
                ],
                answer: R`12.5 cm`,
            },
            {
                title: 'Frequency from wavelength',
                q: R`A ham radio operator uses the "2-meter band": radio waves about 2 m long. What frequency is that, in MHz? Which radio band is it in?`,
                steps: [
                    R`\(f = \frac{c}{\lambda} = \frac{300{,}000{,}000}{2} = 150{,}000{,}000\) Hz.`,
                    R`Divide by 1,000,000: 150 MHz.`,
                    R`150 MHz is between 30 and 300 MHz, so it is in the VHF band (like FM radio).`,
                ],
                answer: R`150 MHz, VHF`,
            },
            {
                title: 'Ordering the spectrum',
                q: R`Put these in order from lowest to highest frequency: X-rays, radio waves, visible light, microwaves, ultraviolet.`,
                fig: spectrumChart(),
                steps: [
                    R`Frequency rises from left to right along the spectrum: radio, microwave, infrared, visible, UV, X-ray, gamma.`,
                    R`Keep only the ones in the list, in that order.`,
                ],
                answer: R`radio waves, microwaves, visible light, ultraviolet, X-rays`,
            },
            {
                title: 'A message to the Moon',
                q: R`The Moon is about 384,000 km away. Mission control radios a question to an astronaut, who answers immediately. How long after asking does mission control hear the answer?`,
                steps: [
                    R`One way: \(t = \frac{d}{c} = \frac{384{,}000 \text{ km}}{300{,}000 \text{ km/s}} = 1.28\) s.`,
                    R`The question goes there and the answer comes back: \(2 \times 1.28 = 2.56\) s.`,
                ],
                answer: R`2.56 s`,
            },
            {
                title: 'Comparing wavelengths',
                q: R`How many times longer is the wavelength of an FM station at 90 MHz than that of a 5G signal at 3.6 GHz?`,
                steps: [
                    R`Same speed, so \(\lambda\) is inversely proportional to \(f\): the ratio of wavelengths is the ratio of frequencies the other way up.`,
                    R`3.6 GHz = 3,600 MHz, and \(\frac{3600}{90} = 40\).`,
                    R`Check: \(\frac{300}{90} \approx 3.33\) m and \(\frac{300}{3600} \approx 0.0833\) m; \(3.33 \div 0.0833 = 40\). ✓`,
                ],
                answer: R`40 times`,
            },
        ],

        practice: [
            {
                id: 'spectrum-order', name: 'Order of the spectrum', level: 1,
                gen(rng) {
                    const k = rng.int(3, 4), idx = rng.sample([0, 1, 2, 3, 4, 5, 6], k).sort((a, b) => a - b);
                    const names = idx.map(i => BANDS[i]), shown = rng.shuffle(names.slice());
                    const kind = rng.int(0, 5);
                    const qs = [
                        ['has the longest wavelength', idx[0]], ['has the highest frequency', idx[k - 1]], ['has the lowest frequency', idx[0]],
                        ['has the shortest wavelength', idx[k - 1]], ['carries the most energy per photon', idx[k - 1]],
                    ];
                    if (kind < 5) {
                        const [w, right] = qs[kind];
                        return mk(R`Which of these ${w}: ${shown.join(', ')}?`, CA.mc(rng, BANDS[right], names.filter(n => n !== BANDS[right]).concat(k === 3 ? ['They are all the same'] : [])),
                            R`In order of increasing frequency (decreasing wavelength): ${names.join(' → ')}. So the answer is ${BANDS[right]}.`, { right: BANDS[right] });
                    }
                    const mid = rng.int(1, 5);
                    const right = BANDS[mid];
                    return mk(R`Which part of the electromagnetic spectrum lies between ${BANDS[mid - 1]} and ${BANDS[mid + 1]}?`, CA.mc(rng, right, [BANDS[mid - 1], BANDS[mid + 1], rng.pick(BANDS.filter((_, i) => Math.abs(i - mid) >= 2))]),
                        R`The order is radio, microwave, infrared, visible, ultraviolet, X-ray, gamma, so ${right} lies between ${BANDS[mid - 1]} and ${BANDS[mid + 1]}.`, { right });
                },
            },
            {
                id: 'em-basics', name: 'Facts about EM waves', level: 1,
                gen(rng) {
                    const [a, b] = rng.sample(['radio waves', 'X-rays', 'visible light', 'microwaves', 'gamma rays', 'infrared', 'ultraviolet'], 2);
                    const bank = [
                        [`In empty space, which travels faster: ${a} or ${b}?`, 'They travel at the same speed.', [cap(a), cap(b), 'It depends on how strong they are.']],
                        ['How fast do radio waves travel through space?', '300,000 km/s', ['343 m/s', '300 km/s', '3,000 km/s']],
                        ['How fast does a Wi-Fi signal travel through the air?', 'at (almost exactly) the speed of light', ['at the speed of sound', 'faster than light', 'at about 100 km/h']],
                        ['Which of these is NOT an electromagnetic wave?', 'sound', ['radio waves', 'X-rays', 'infrared']],
                        ['Which of these is NOT an electromagnetic wave?', 'ultrasound', ['microwaves', 'gamma rays', 'visible light']],
                        ['Which of these is NOT an electromagnetic wave?', 'an ocean wave', ['a TV signal', 'ultraviolet', 'a cell phone signal']],
                        ['What are electromagnetic waves made of?', 'changing electric and magnetic fields', ['vibrating air molecules', 'tiny flying electrons', 'sound energy']],
                        ['What makes radio waves at a radio station?', 'electrons moving back and forth in the antenna', ['a very loud loudspeaker on the tower', 'air blown out of the tower', 'magnets spinning in the air']],
                        ['Can radio waves travel through empty space?', 'Yes — they need no material at all.', ['No — they need air.', 'Only if the space contains water.', 'Only at night.']],
                        ['What is the difference between radio waves and visible light?', 'only their frequency (and wavelength)', ['their speed in space', 'radio is a sound wave and light is not', 'light needs air but radio does not']],
                        ['Are electromagnetic waves transverse or longitudinal?', 'transverse', ['longitudinal', 'both at once', 'neither: they are not waves']],
                        ['About how long does sunlight take to reach Earth?', 'about 8 minutes', ['instantly', 'about 8 seconds', 'about 8 hours']],
                        ['About how many times could a radio signal go around the Earth in one second?', 'about 7.5 times', ['about once', 'about 75 times', 'about 750 times']],
                        ['Light from a lamp and the signal from a cell tower are both…', 'electromagnetic waves', ['sound waves', 'streams of electrons', 'longitudinal waves']],
                        ['Which symbol stands for the speed of light?', 'c', ['v', 'λ', 'f']],
                    ];
                    const [qn, right, wrong] = rng.pick(bank);
                    return mk(qn, CA.mc(rng, right, wrong), R`Answer: ${right}${/[.?!]$/.test(right) ? '' : '.'} All EM waves are electric and magnetic fields traveling at \(c = 3\times10^8\) m/s and differ only in frequency.`, { right });
                },
            },
            {
                id: 'band-uses', name: 'Which part of the spectrum?', level: 1,
                gen(rng) {
                    // [use, answer, bands that would also be right or arguable — never offered as wrong choices]
                    const bank = [
                        ['A TV remote control sends its signal using…', 'infrared', []], ['A thermal (heat-seeing) camera detects…', 'infrared', []],
                        ['The warmth you feel on your face from a campfire is mostly…', 'infrared', []], ['Fiber-optic internet cables mostly carry…', 'infrared', ['visible light']],
                        ['Sunburn is caused by…', 'ultraviolet', []], ['A "black light" that makes posters glow gives off…', 'ultraviolet', ['visible light']],
                        ['Your skin makes vitamin D when sunlight containing this hits it:', 'ultraviolet', []], ['Some water purifiers kill germs with…', 'ultraviolet', ['gamma rays']],
                        ['A dentist takes a picture of your teeth using…', 'X-rays', []], ['Airport scanners look inside suitcases using…', 'X-rays', []],
                        ['Doctors check for a broken bone using…', 'X-rays', []], ['Radioactive materials give off very high-energy…', 'gamma rays', ['X-rays']],
                        ['Medical tools can be sterilized by blasting them with…', 'gamma rays', ['ultraviolet', 'X-rays']],
                        ['A microwave oven heats food using…', 'microwaves', ['radio waves']], ['A police radar speed gun uses…', 'microwaves', ['radio waves']],
                        ['A satellite TV dish receives…', 'microwaves', ['radio waves']], ['AM and FM radio stations broadcast using…', 'radio waves', ['microwaves']],
                        ['An MRI scanner uses a strong magnet together with…', 'radio waves', ['microwaves']],
                        ['Your eyes detect…', 'visible light', []], ['Plants use this to make food by photosynthesis:', 'visible light', ['infrared', 'ultraviolet']],
                        ['A rainbow is made of…', 'visible light', []], ['A radio clock that sets itself uses a 60 kHz signal, which is…', 'radio waves', []],
                    ];
                    const [qn, right, also] = rng.pick(bank);
                    const wrong = rng.shuffle(BANDS.filter(b => b !== right && !also.includes(b)));
                    return mk(qn, CA.mc(rng, right, wrong), R`This uses <strong>${right}</strong>.`, { right });
                },
            },
            {
                id: 'prefix-convert', name: 'kHz, MHz, GHz and length units', level: 1,
                gen(rng) {
                    const kinds = [
                        ['GHz', 'MHz', [2.4, 5, 6, 2.45, 1.2, 3.5, 5.8, 0.9, 12]], ['MHz', 'GHz', [2400, 5000, 1575, 1900, 850, 3700, 600, 28000]],
                        ['MHz', 'kHz', [1.5, 3, 7.2, 10, 0.6, 1.71, 27]], ['kHz', 'MHz', [540, 1000, 1710, 60, 880, 1200, 7300]],
                        ['kHz', 'Hz', [540, 1.2, 60, 7.5, 1010, 20]], ['MHz', 'Hz', [100, 88, 1.5, 3, 27, 2.5]],
                        ['m', 'cm', [0.125, 0.06, 0.35, 0.05, 1.25, 0.19]], ['cm', 'mm', [1.2, 2.5, 6, 0.5, 12.5, 7.5]], ['km', 'm', [5, 1.5, 0.3, 2.5, 10, 0.55]],
                        ['m', 'km', [5000, 300, 1500, 600, 10000, 250]],
                    ];
                    const [a, b, xs] = rng.pick(kinds), x = rng.pick(xs);
                    const fac = (fUnit[a] || lUnit[a]) / (fUnit[b] || lUnit[b]), y = r6(x * fac);
                    const rule = { kHz: '1 kHz = 1,000 Hz', MHz: '1 MHz = 1,000 kHz = 1,000,000 Hz', GHz: '1 GHz = 1,000 MHz = 1,000,000,000 Hz', Hz: '', m: '1 m = 100 cm; 1 km = 1,000 m', cm: '1 cm = 10 mm; 1 m = 100 cm', km: '1 km = 1,000 m', mm: '1 cm = 10 mm' };
                    const big = fUnit[a] > fUnit[b] || lUnit[a] > lUnit[b] ? a : b;
                    return mk(R`Write ${nf(x)} ${a} in ${b}.`, A(y, b), R`${rule[big]}. So ${nf(x)} ${a} = ${nf(y)} ${b}.`, { x, a, b });
                },
            },
            {
                id: 'ionizing', name: 'Ionizing or not?', level: 1,
                gen(rng) {
                    const bank = [
                        ['Which of these is ionizing radiation?', 'X-rays', ['radio waves', 'microwaves', 'visible light']],
                        ['Which of these is ionizing radiation?', 'gamma rays', ['infrared', 'Wi-Fi signals', 'FM radio waves']],
                        ['Which of these is non-ionizing?', 'Wi-Fi signals', ['X-rays', 'gamma rays', 'high-frequency ultraviolet']],
                        ['Which of these is non-ionizing?', 'cell phone signals', ['X-rays', 'gamma rays', 'high-frequency ultraviolet']],
                        ['What does "ionizing" mean?', 'able to knock electrons out of atoms', ['able to travel through a vacuum', 'able to make sound', 'able to heat food']],
                        ['Why does the dentist cover you with a lead apron for an X-ray?', 'X-rays are ionizing and can damage cells, so exposure is kept small.', ['X-rays are very hot.', 'The apron makes the picture sharper.', 'X-rays are sound waves that hurt your ears.']],
                        ['Can the radio waves from a Wi-Fi router damage DNA the way X-rays can?', 'No — radio waves are non-ionizing; their photons are far too weak.', ['Yes, exactly like X-rays.', 'Yes, but only at night.', 'Only if the router is turned up loud.']],
                        ['The only effect very strong radio waves or microwaves can have on the body is…', 'heating', ['breaking DNA', 'making it radioactive', 'freezing']],
                        ['Which carries more energy per photon?', 'ultraviolet', ['radio waves', 'microwaves', 'infrared']],
                        ['Why do people wear sunscreen?', 'to block ultraviolet, which can damage skin cells', ['to block radio waves', 'to block sound', 'to keep infrared from making them cold']],
                        ['Where does the spectrum change from non-ionizing to ionizing?', 'in the ultraviolet', ['between radio and microwaves', 'in the infrared', 'between X-rays and gamma rays']],
                        ['A microwave oven uses about 1,000 W. A cell phone sends at most about 1–2 W. What keeps the oven\u2019s microwaves inside?', 'its metal box and door screen', ['the glass plate', 'the light bulb', 'nothing — they leak out on purpose']],
                    ];
                    const [qn, right, wrong] = rng.pick(bank);
                    return mk(qn, CA.mc(rng, right, wrong), R`High-frequency UV, X-rays and gamma rays are ionizing; radio, microwaves, infrared and visible light are not. Answer: ${right}`, { right });
                },
            },
            {
                id: 'spectrum-chart', name: 'Read the spectrum chart', level: 1,
                gen(rng) {
                    if (rng.bool()) {
                        const h = rng.int(0, 6);
                        const near = [h - 1, h + 1, h - 2, h + 2, h + 3, h - 3].filter(i => i >= 0 && i <= 6).slice(0, 3).map(i => BANDS[i]);
                        return mk(R`The chart shows the electromagnetic spectrum with one part hidden. Which waves belong in the box marked “?”`, CA.mc(rng, BANDS[h], near),
                            R`The order is radio, microwave, infrared, visible, ultraviolet, X-ray, gamma, so the box holds ${BANDS[h]}.`, { right: BANDS[h] }, spectrumChart({ hide: h }));
                    }
                    const [i, j] = rng.sample([0, 1, 2, 3, 4, 5, 6], 2).sort((a, b) => a - b);
                    const marks = { [i]: 'A', [j]: 'B' };
                    const kind = rng.int(0, 2);
                    const st = [
                        ['B has a higher frequency than A.', ['A has a higher frequency than B.', 'A and B travel at different speeds in space.', 'A and B have the same wavelength.']],
                        ['A has a longer wavelength than B.', ['B has a longer wavelength than A.', 'B travels faster than A in space.', 'A carries more energy per photon than B.']],
                        ['A and B travel at the same speed in space.', ['B travels faster than A.', 'A travels faster than B.', 'A has a higher frequency than B.']],
                    ][kind];
                    return mk(R`On the chart, two parts of the spectrum are marked A and B. Which statement is true?`, CA.mc(rng, st[0], st[1]),
                        R`A is ${BANDS[i]} and B is ${BANDS[j]}. Further right means higher frequency and shorter wavelength; all EM waves travel at the same speed in space.`, { right: st[0], i, j }, spectrumChart({ marks }));
                },
            },
            {
                id: 'lambda-from-f', name: 'Wavelength from frequency: λ = c/f', level: 2,
                gen(rng) {
                    const s = rng.pick(SIGNALS), lam = C / s.f, lu = lamUnitFor(lam), val = lam / lUnit[lu];
                    const clean = tidy(val, 2);
                    const dp = clean ? null : val >= 100 ? 0 : val >= 10 ? 1 : 2;
                    const fv = s.f / fUnit[s.u];
                    const hz = R`${nf(fv)} ${s.u} \(= ${tx(s.f)}\) Hz`;
                    const q = R`Find the wavelength of ${s.d}, in ${lu === 'm' ? 'meters' : lu === 'cm' ? 'centimeters' : lu === 'km' ? 'kilometers' : 'millimeters'}${clean ? '' : `, ${roundWords(dp)}`}.`;
                    const sol = R`${hz}. \(\lambda = \frac{c}{f} = \frac{300{,}000{,}000}{${tx(s.f)}} ${clean ? '=' : '\\approx'} ${tx(lam, 6)}\) m${lu === 'm' ? '' : R` \(${clean ? '=' : '\\approx'} ${tx(clean ? val : CA.round(val, dp), clean ? 4 : dp)}\) ${lu}`}.`;
                    return mk(q, clean ? A(val, lu) : AR(val, lu, dp), sol, { f: s.f, lu, dp });
                },
            },
            {
                id: 'f-from-lambda', name: 'Frequency from wavelength: f = c/λ', level: 2,
                gen(rng) {
                    const opts = [
                        ['km', [1, 2, 2.5, 3, 5, 6, 10], 'kHz'], ['m', [150, 200, 250, 300, 400, 500, 600], 'kHz'], ['m', [10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100], 'MHz'],
                        ['m', [1.5, 2, 2.5, 3, 4, 5, 6], 'MHz'], ['cm', [10, 12, 15, 20, 25, 30, 40, 50, 60, 75], 'MHz'], ['cm', [1, 1.2, 2, 2.5, 3, 5, 6, 7.5, 8], 'GHz'], ['mm', [1.5, 2, 3, 4, 5, 6], 'GHz'],
                    ];
                    const [lu, ls, fu] = rng.pick(opts), lv = rng.pick(ls), lam = lv * lUnit[lu], f = C / lam, fv = f / fUnit[fu];
                    if (!tidy(fv, 2)) return this.gen(rng);
                    const [ctx, its] = rng.pick([['A radio wave has a wavelength of', 'its'], ['An engineer measures radio waves with a wavelength of', 'their'], ['A transmitter sends out waves that are', 'their'], ['A signal has a wavelength of', 'its']]);
                    const tail = ctx.includes('are') ? ' long' : '';
                    const b = RBANDS[bandOf(f)];
                    return mk(R`${ctx} ${nf(lv)} ${lu}${tail}. What is ${its} frequency, in ${fu}?`, A(fv, fu),
                        R`${nf(lv)} ${lu} \(= ${tx(lam, 6)}\) m. \(f = \frac{c}{\lambda} = \frac{300{,}000{,}000}{${tx(lam, 6)}} = ${tx(f)}\) Hz \(= ${tx(fv)}\) ${fu}${b ? ` (in the ${b.n} band)` : ''}.`, { lam, fu });
                },
            },
            {
                id: 'em-period', name: 'Period and cycles of radio waves', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {   // period in µs
                        const fk = rng.pick([100, 200, 250, 500, 800, 1000, 1250, 1600, 2000, 2500, 4000, 5000]);
                        const T = 1000 / fk;   // µs
                        return mk(R`A radio wave has a frequency of ${nf(fk)} kHz. What is its period, in microseconds (µs)? (1 µs = 0.000001 s)`, A(T, 'µs'),
                            R`\(T = \frac1f = \frac{1}{${tx(fk * 1000)}}\) s \(= ${tx(T)}\) µs.`, { f: fk * 1000, u: 'us' });
                    }
                    if (kind === 1) {   // period in ns
                        const fm = rng.pick([50, 100, 125, 200, 250, 400, 500, 800, 1000, 2000, 2500, 4000, 5000]);
                        const T = 1000 / fm;   // ns
                        const fTxt = fm >= 1000 ? `${nf(fm / 1000)} GHz` : `${fm} MHz`;
                        return mk(R`A signal has a frequency of ${fTxt}. What is its period, in nanoseconds (ns)? (1 ns = 0.000000001 s)`, A(T, 'ns'),
                            R`\(f = ${tx(fm * 1e6)}\) Hz, so \(T = \frac1f = ${tx(T)}\) ns. (Shortcut: \(T\) in ns \(= \frac{1000}{f \text{ in MHz}}\).)`, { f: fm * 1e6, u: 'ns' });
                    }
                    if (kind === 2) {   // how many cycles in a time
                        const fm = rng.pick([88, 90, 96, 100, 104, 106, 1.5, 6, 10, 27]);
                        const tms = rng.pick([1, 2, 5, 10]);
                        const n = fm * 1e6 * tms / 1000;
                        if (!isInt(n)) return this.gen(rng);
                        return mk(R`A transmitter's antenna current swings back and forth ${nf(fm)} million times per second (${nf(fm)} MHz). How many complete cycles does it make in ${tms} ms?`, A(n, 'cycles'),
                            R`\(${tx(fm * 1e6)} \times ${tx(tms / 1000)} = ${tx(n)}\) cycles.`, { f: fm * 1e6, t: tms / 1000 });
                    }
                    // distance in one period = wavelength
                    const fm = rng.pick([50, 75, 100, 150, 200, 300, 600, 1000, 1500, 3000]);
                    const lam = 300 / fm;
                    return mk(R`How far does a ${nf(fm)} MHz radio wave travel during one period, in meters?`, A(lam, 'm'),
                        R`In one period a wave moves one wavelength: \(\lambda = \frac{c}{f} = \frac{300}{${fm}} = ${tx(lam)}\) m (using \(\lambda\) in m = 300 ÷ f in MHz).`, { f: fm * 1e6, u: 'lam' });
                },
            },
            {
                id: 'which-band', name: 'Which radio band?', level: 2,
                gen(rng) {
                    const bi = rng.int(0, 6), b = RBANDS[bi];
                    // Frequencies safely inside the band: 1.2×, 2×, 4×, 6× or 8× the lower edge.
                    const f = b.lo * rng.pick([1.2, 1.5, 2, 4, 5, 6, 8]);
                    const names = RBANDS.map(x => x.n);
                    const wrong = [bi - 1, bi + 1, bi - 2, bi + 2].filter(i => i >= 0 && i <= 6).map(i => names[i]);
                    const fu = f >= 1e9 ? 'GHz' : f >= 1e6 ? 'MHz' : 'kHz', fv = f / fUnit[fu];
                    const lam = C / f, lu = lamUnitFor(lam), lv = lam / lUnit[lu];
                    const range = R`${b.n} covers ${nf(b.lo / fUnit[b.lo >= 1e9 ? 'GHz' : b.lo >= 1e6 ? 'MHz' : 'kHz'])} ${b.lo >= 1e9 ? 'GHz' : b.lo >= 1e6 ? 'MHz' : 'kHz'} to ${nf(b.hi / fUnit[b.hi >= 1e9 ? 'GHz' : b.hi >= 1e6 ? 'MHz' : 'kHz'])} ${b.hi >= 1e9 ? 'GHz' : b.hi >= 1e6 ? 'MHz' : 'kHz'}`;
                    if (rng.bool(0.4) && tidy(lv, 2)) {
                        return mk(R`A radio wave has a wavelength of ${nf(lv)} ${lu}. Which band is it in?`, CA.mc(rng, b.n, wrong),
                            R`\(f = \frac{c}{\lambda} = \frac{3\times10^8}{${tx(lam, 6)}} = ${tx(fv)}\) ${fu}. ${range}.`, { f, right: b.n });
                    }
                    return mk(R`A radio signal has a frequency of ${nf(fv)} ${fu}. Which band is it in?`, CA.mc(rng, b.n, wrong), R`${range}, so ${nf(fv)} ${fu} is ${b.n} (${b.name}).`, { f, right: b.n });
                },
            },
            {
                id: 'service-band', name: 'Real radio services', level: 2,
                gen(rng) {
                    const SV = [
                        ['AM radio', [540, 610, 750, 880, 1010, 1130, 1260, 1450, 1600], 'kHz'],
                        ['FM radio', [88.5, 91.3, 94.7, 98.1, 101.1, 103.5, 106.7], 'MHz'],
                        ['airplane pilots talking to the control tower', [118.3, 118.7, 119.1, 124.8, 127.2, 133.4], 'MHz'],
                        ['NOAA weather radio', [162.4, 162.475, 162.55], 'MHz'],
                        ['CB radio', [26.965, 27.025, 27.185, 27.405], 'MHz'],
                        ['GPS satellites', [1575.42], 'MHz'],
                        ['a radio-controlled clock', [60], 'kHz'],
                        ['5 GHz Wi-Fi', [5.18, 5.24, 5.5, 5.745, 5.805], 'GHz'],
                        ['satellite TV', [11.7, 12.2, 12.45], 'GHz'],
                        ['international shortwave broadcasting', [5.9, 6.1, 9.6, 11.8, 15.3], 'MHz'],
                    ];
                    const i = rng.int(0, SV.length - 1), [svc, fs, u] = SV[i], fv = rng.pick(fs), f = fv * fUnit[u];
                    if (rng.bool(0.6)) {
                        const wrong = rng.sample(SV.filter((_, k) => k !== i).map(s => s[0]), 3);
                        return mk(R`A radio receiver picks up a signal at ${nf(fv)} ${u}. Which of these is it most likely to be?`, CA.mc(rng, svc, wrong),
                            R`${nf(fv)} ${u} falls in the range used by ${svc}.`, { right: svc, f });
                    }
                    const bi = bandOf(f), names = RBANDS.map(x => x.n);
                    const wrong = [bi - 1, bi + 1, bi - 2, bi + 2].filter(k => k >= 0 && k <= 6).map(k => names[k]);
                    return mk(R`${cap(svc)} uses signals around ${nf(fv)} ${u}. Which band is that?`, CA.mc(rng, names[bi], wrong),
                        R`${nf(fv)} ${u} lies between ${nf(RBANDS[bi].lo / fUnit[u], 6)} and ${nf(RBANDS[bi].hi / fUnit[u], 6)} ${u}, the ${names[bi]} band.`, { right: names[bi], f });
                },
            },
            {
                id: 'sound-vs-radio', name: 'Radio waves are not sound', level: 2,
                gen(rng) {
                    const st = rng.pick(['98.5 MHz', '101.1 MHz', '93.3 MHz', '105.7 MHz', '89.9 MHz']), am = rng.pick(['710 kHz', '880 kHz', '1,010 kHz', '1,240 kHz']);
                    const bank = [
                        [`You listen to an FM station at ${st}. What travels from the station's tower to your radio?`, 'radio waves (electromagnetic waves)', ['sound waves', 'sound waves too high-pitched to hear', 'electrons flying through the air']],
                        [`You listen to an AM station at ${am}. What travels from the station's tower to your radio?`, 'radio waves (electromagnetic waves)', ['sound waves', 'sound waves too low-pitched to hear', 'a current through the ground']],
                        ['Can you hear radio waves with your ears?', 'No. Ears detect sound (pressure waves); a radio must turn the radio waves into sound.', ['Yes, if the station is powerful enough.', 'Yes, as a quiet hiss.', 'Only high-frequency radio waves.']],
                        [`An FM station broadcasts at ${st}. What is the frequency of the music you hear?`, 'ordinary sound frequencies, about 20 Hz to 15 kHz', [`${st}, the same as the station`, 'zero: radio has no frequency', `exactly half of ${st}`]],
                        ['Which travels faster through air?', 'radio waves, by about 875,000 times', ['sound', 'They travel at the same speed.', 'radio waves, but only about twice as fast']],
                        ['A battery radio playing a station is sealed inside a glass jar and all the air is pumped out. What happens?', 'The radio still picks up the station, but you can\u2019t hear its speaker.', ['The radio loses the station, but you can still hear it.', 'Nothing changes at all.', 'The radio loses the station and goes silent.']],
                        ['Which part of a radio turns the electrical signal into sound?', 'the speaker', ['the antenna', 'the battery', 'the tuning dial']],
                        ['Which part of a radio catches the radio waves?', 'the antenna', ['the speaker', 'the volume knob', 'the battery']],
                        ['What kind of wave is sound?', 'a longitudinal pressure wave that needs a material', ['an electromagnetic wave', 'a transverse wave that can cross space', 'a stream of electrons']],
                        ['What kind of wave is a radio wave?', 'a transverse electromagnetic wave that can cross space', ['a longitudinal pressure wave', 'a very high-pitched sound wave', 'a stream of electrons through the air']],
                        ['Astronauts on the Moon talk to Earth using…', 'radio waves', ['very loud sound', 'ultrasound', 'sound carried along a cable to Earth']],
                        ['At a fireworks show far away, why do you see the burst before you hear the bang?', 'Light travels far faster than sound.', ['Sound has to warm up first.', 'Your eyes work faster than your ears.', 'The bang is made later than the flash.']],
                        ['Sound travels at 343 m/s in air. How fast do radio waves travel in air?', 'about 300,000,000 m/s', ['343 m/s', 'about 3,430 m/s', 'about 300 m/s']],
                        ['Which of these could carry a message across empty space between two spacecraft?', 'radio waves', ['sound', 'ultrasound', 'ocean waves']],
                        ['A singer\u2019s voice is broadcast on FM. Put the steps in order.', 'sound → microphone → radio wave → receiver → speaker → sound', ['sound → radio wave → microphone → sound → speaker', 'sound travels through the air all the way to your radio', 'microphone → speaker → radio wave → sound']],
                        ['Which needs air (or another material) to travel?', 'sound', ['radio waves', 'light', 'microwaves']],
                    ];
                    const [qn, right, wrong] = rng.pick(bank);
                    return mk(qn, CA.mc(rng, right, wrong), R`Radio waves are electromagnetic waves: transverse, need no medium, and travel at 300,000,000 m/s. Sound is a pressure wave in a material. Answer: ${right}`, { right });
                },
            },
            {
                id: 'travel-time', name: 'How long does the signal take?', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 6);
                    if (kind === 0) {   // Moon
                        const d = rng.pick([363000, 375000, 384000, 390000, 396000, 405000]), rt = rng.bool();
                        const t = d / 300000 * (rt ? 2 : 1);
                        return mk(R`The Moon is ${nf(d)} km from Earth today. ${rt ? 'A radio message is sent to a lunar lander, which replies at once. How long after sending does the reply arrive' : 'How long does a radio signal take to reach the Moon'}, in seconds?`, A(t, 's'),
                            R`\(t = \frac{${tx(d)}}{300{,}000} = ${tx(d / 300000)}\) s${rt ? R` one way; there and back is \(${tx(t)}\) s` : ''}.`, { d, n: rt ? 2 : 1, u: 's' });
                    }
                    if (kind === 1) {   // satellites in ms
                        const s = rng.pick([['a GPS satellite', 20200], ['a geostationary TV satellite', 35786], ['the International Space Station', 420], ['a Starlink satellite', 550], ['a geostationary weather satellite', 35786]]);
                        const updown = s[1] > 30000 && rng.bool();
                        const t = s[1] / 300000 * 1000 * (updown ? 2 : 1);
                        return mk(R`${cap(s[0])} is about ${nf(s[1])} km straight above a ground station. ${updown ? 'A TV signal goes up from the ground station to the satellite and straight back down to a dish next to it. How long is the trip' : 'How long does a radio signal take to travel from the satellite to the ground station'}, in milliseconds, ${roundWords(1)}?`, AR(t, 'ms', 1),
                            R`\(t = \frac{${updown ? `2 \\times ${tx(s[1])}` : tx(s[1])}}{300{,}000} \approx ${tx(t / 1000, 5)}\) s \(\approx ${tx(t, 1)}\) ms.`, { d: s[1], n: updown ? 2 : 1, u: 'ms' });
                    }
                    if (kind === 2) {   // Sun
                        const min = rng.bool();
                        return mk(R`The Sun is about 150,000,000 km from Earth. How long does sunlight take to reach us, in ${min ? `minutes, ${roundWords(1)}` : 'seconds'}?`, min ? AR(500 / 60, 'min', 1) : A(500, 's'),
                            R`\(t = \frac{150{,}000{,}000}{300{,}000} = 500\) s${min ? R` \(= \frac{500}{60} \approx 8.3\) minutes` : ''}.`, { d: 1.5e8, n: 1, u: min ? 'min' : 's' });
                    }
                    if (kind === 3) {   // Mars
                        const dm = rng.pick([60, 75, 90, 120, 150, 180, 225, 240, 300, 360]), rt = rng.bool(0.4);
                        const tmin = dm * 1e6 / 300000 / 60 * (rt ? 2 : 1);
                        return mk(R`Mars is ${dm} million km from Earth today. ${rt ? 'Mission control sends a command to a rover and waits for its reply. How many minutes pass between sending and receiving the reply' : 'How many minutes does a radio command take to reach a rover on Mars'}${tidy(tmin, 2) ? '' : `, ${roundWords(1)}`}?`, tidy(tmin, 2) ? A(tmin, 'min') : AR(tmin, 'min', 1),
                            R`\(t = \frac{${tx(dm * 1e6)}}{300{,}000} = ${tx(dm * 1e6 / 300000)}\) s one way${rt ? ', doubled for the round trip' : ''}; \(\div 60\) gives ${tidy(tmin, 2) ? nf(tmin) : '≈ ' + nf(tmin, 1)} minutes.`, { d: dm * 1e6, n: rt ? 2 : 1, u: 'min' });
                    }
                    if (kind === 4) {   // across a country
                        const s = rng.pick([['across the United States', 4500], ['from New York to Los Angeles', 3900], ['from London to New York', 5550], ['around the Earth', 40000], ['from Miami to Seattle', 4350], ['from Tokyo to Sydney', 7800]]);
                        const t = s[1] / 300000 * 1000;
                        return mk(R`A radio signal travels about ${nf(s[1])} km ${s[0]}. How long does it take, in milliseconds${tidy(t, 2) ? '' : `, ${roundWords(1)}`}?`, tidy(t, 2) ? A(t, 'ms') : AR(t, 'ms', 1),
                            R`\(t = \frac{${tx(s[1])}}{300{,}000} ${tidy(t, 2) ? '=' : '\\approx'} ${tx(s[1] / 300000, 5)}\) s \(${tidy(t, 2) ? '=' : '\\approx'} ${tx(t, 1)}\) ms.`, { d: s[1], n: 1, u: 'ms' });
                    }
                    if (kind === 5) {   // radar echo
                        const tus = rng.pick([20, 40, 50, 80, 100, 120, 150, 200, 300, 400, 500, 600]);
                        const dkm = 3e8 * tus * 1e-6 / 2 / 1000;
                        return mk(R`An airport radar sends out a pulse and receives the echo from an airplane ${tus} µs later. How far away is the airplane, in km?`, A(dkm, 'km'),
                            R`The pulse travels \(3\times10^8 \times ${tx(tus)}\times10^{-6} = ${tx(3e8 * tus * 1e-6)}\) m there and back, so the airplane is \(${tx(dkm * 1000)}\) m \(= ${tx(dkm)}\) km away.`, { tus });
                    }
                    // laser/radar to the Moon: distance from round-trip time
                    const t2 = rng.pick([2.4, 2.5, 2.52, 2.56, 2.6, 2.64, 2.7]);
                    const d = 300000 * t2 / 2;
                    return mk(R`Scientists bounce a laser pulse off a mirror left on the Moon. The pulse returns ${nf(t2)} s after it was sent. How far away is the Moon, in km?`, A(d, 'km'),
                        R`Light travels \(300{,}000 \times ${tx(t2)} = ${tx(300000 * t2)}\) km there and back, so the Moon is \(${tx(d)}\) km away.`, { t2 });
                },
            },
            {
                id: 'wavelength-ratio', name: 'Compare wavelengths', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const P = [
                        ['an AM station at 600 kHz', 600e3], ['an AM station at 1,000 kHz', 1e6], ['an AM station at 1,500 kHz', 1.5e6], ['a radio clock at 60 kHz', 60e3],
                        ['an FM station at 90 MHz', 90e6], ['an FM station at 100 MHz', 100e6], ['an FM station at 96 MHz', 96e6], ['a shortwave station at 6 MHz', 6e6], ['a CB radio at 27 MHz', 27e6],
                        ['Wi-Fi at 2.4 GHz', 2.4e9], ['Wi-Fi at 5 GHz', 5e9], ['Wi-Fi at 6 GHz', 6e9], ['a phone at 600 MHz', 600e6], ['a 5G phone at 3.6 GHz', 3.6e9], ['satellite TV at 12 GHz', 12e9], ['a 5G signal at 30 GHz', 30e9],
                    ];
                    if (kind < 2) {
                        let a, b;
                        do { [a, b] = rng.sample(P, 2); if (a[1] > b[1]) [a, b] = [b, a]; } while (!tidy(b[1] / a[1], 2) || b[1] / a[1] > 100000 || b[1] === a[1]);
                        const r = b[1] / a[1];
                        return mk(R`How many times longer is the wavelength of ${a[0]} than the wavelength of ${b[0]}?`, A(r, ''),
                            R`Same speed, so \(\lambda \propto \frac1f\): \(\frac{\lambda_1}{\lambda_2} = \frac{f_2}{f_1} = \frac{${tx(b[1])}}{${tx(a[1])}} = ${tx(r)}\).`, { f1: a[1], f2: b[1] });
                    }
                    let f1, k, l1;
                    do { f1 = rng.pick([80, 90, 100, 120, 150, 200, 250, 300, 400, 600]); k = rng.pick([1.5, 2, 2.5, 3, 4, 5, 0.5, 0.75]); l1 = 300 / f1; } while (!tidy(l1, 3) || !tidy(l1 / k, 3) || !tidy(f1 * k, 2));
                    const l2 = l1 / k;
                    return mk(R`Station A broadcasts at ${f1} MHz, with a wavelength of ${nf(l1)} m. Station B's frequency is ${nf(k)} times as high as A's. What is B's wavelength, in meters?`, A(l2, 'm'),
                        R`Multiplying \(f\) by ${nf(k)} divides \(\lambda\) by ${nf(k)}: \(\frac{${tx(l1)}}{${tx(k)}} = ${tx(l2)}\) m. (Check: \(f_B = ${tx(f1 * k)}\) MHz and \(\frac{300}{${tx(f1 * k)}} = ${tx(l2)}\) m.)`, { l1, k });
                },
            },
            {
                id: 'em-multi', name: 'Multi-step radio problems', level: 3,
                gen(rng) {
                    const kind = rng.pick([0, 0, 1, 1, 2, 2, 3]);
                    if (kind === 0) {   // wavelengths in a distance
                        const s = rng.pick([['an FM station at 100 MHz', 100e6], ['an FM station at 90 MHz', 90e6], ['an AM station at 1,000 kHz', 1e6], ['an AM station at 600 kHz', 600e3], ['a TV station at 600 MHz', 600e6], ['an FM station at 96 MHz', 96e6]]);
                        const lam = C / s[1], N = rng.pick([20, 40, 50, 100, 150, 200, 250, 400, 500, 1000, 2000]);
                        const dkm = N * lam / 1000;
                        if (!tidy(dkm, 3) || dkm < 0.5) return this.gen(rng);
                        return mk(R`A house is ${nf(dkm)} km from the transmitter of ${s[0]}. How many wavelengths of its signal fit into that distance?`, A(N, ''),
                            R`\(\lambda = \frac{3\times10^8}{${tx(s[1])}} = ${tx(lam)}\) m; \(\frac{${tx(dkm * 1000)}}{${tx(lam)}} = ${N}\) wavelengths.`, { f: s[1], d: dkm * 1000 });
                    }
                    if (kind === 1) {   // cycles during the trip
                        const s = rng.pick([['A 2.4 GHz Wi-Fi signal', 2.4e9], ['A 5 GHz Wi-Fi signal', 5e9], ['A 6 GHz Wi-Fi signal', 6e9], ['A 2.45 GHz microwave', 2.45e9], ['A 900 MHz signal', 9e8], ['A 1.5 GHz signal', 1.5e9]]);
                        const d = rng.pick([3, 6, 9, 12, 15, 30, 45, 60]), n = s[1] * d / C;
                        if (!isInt(n)) return this.gen(rng);
                        return mk(R`${s[0]} travels ${d} m from a router to a laptop. How many complete cycles (wavelengths) does the wave go through on the way?`, A(n, ''),
                            R`Time \(= \frac{${d}}{3\times10^8}\) s; cycles \(= f \times t = \frac{${tx(s[1])} \times ${d}}{300{,}000{,}000} = ${n}\). (Or \(\lambda = ${tx(C / s[1] * 100)}\) cm and \(${d * 100} \div ${tx(C / s[1] * 100)} = ${n}\).)`, { f: s[1], d });
                    }
                    if (kind === 2) {   // radio beats sound
                        const far = rng.pick([1500, 3000, 4500, 6000, 1200, 2400]), back = rng.pick([68.6, 102.9, 137.2, 171.5, 205.8, 343]);
                        const ts = back / 343 * 1000, tr = far / 300000 * 1000, diff = ts - tr;
                        return mk(R`A concert is broadcast live by radio. A fan at the back of the arena sits ${nf(back)} m from the stage (sound: 343 m/s). A listener at home is ${nf(far)} km away and gets the radio signal directly (radio: 300,000 km/s). How many milliseconds earlier does the listener at home hear each drum beat?`,
                            A(diff, 'ms'),
                            R`Sound to the fan: \(\frac{${tx(back)}}{343} = ${tx(ts / 1000)}\) s \(= ${tx(ts)}\) ms. Radio: \(\frac{${tx(far)}}{300{,}000} = ${tx(tr / 1000)}\) s \(= ${tx(tr)}\) ms. The radio listener hears it \(${tx(ts)} - ${tx(tr)} = ${tx(diff)}\) ms earlier!`, { far, back });
                    }
                    // distance in a time
                    const t = rng.pick([['1 ms', 1e-3, 'km'], ['1 µs', 1e-6, 'm'], ['5 ms', 5e-3, 'km'], ['0.2 ms', 2e-4, 'km'], ['20 µs', 2e-5, 'km'], ['2.5 µs', 2.5e-6, 'm'], ['10 ns', 1e-8, 'm'], ['1 ns', 1e-9, 'cm']]);
                    const d = C * t[1] / lUnit[t[2]];
                    return mk(R`How far does a radio wave travel in ${t[0]}, in ${t[2] === 'km' ? 'kilometers' : t[2] === 'm' ? 'meters' : 'centimeters'}?`, A(d, t[2]),
                        R`\(d = c \times t = 3\times10^8 \times ${tx(t[1], 10)} = ${tx(C * t[1], 4)}\) m${t[2] === 'm' ? '' : R` \(= ${tx(d)}\) ${t[2]}`}.`, { t: t[1], u: t[2] });
                },
            },
        ],

        assignment: [
            ['spectrum-order', 3], ['em-basics', 3], ['band-uses', 3], ['prefix-convert', 2], ['ionizing', 2], ['spectrum-chart', 2],
            ['lambda-from-f', 4], ['f-from-lambda', 4], ['em-period', 3], ['which-band', 4], ['service-band', 4], ['sound-vs-radio', 4],
            ['travel-time', 4], ['wavelength-ratio', 4], ['em-multi', 4],
        ],
    };
    tagKinds(LESSON.practice, ['em-period', 'travel-time', 'wavelength-ratio', 'em-multi']);
    CA.register(LESSON);
})();
