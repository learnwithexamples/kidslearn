/* Wireless · Lesson 6: FM Radio — Frequency Modulation */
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
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const CALLS = ['a jazz station', 'a news station', 'a country music station', 'a college station', 'a sports station', 'a classical music station', 'a talk station', 'a public radio station', 'a rock station', 'a Spanish-language station', 'a pop music station', 'a traffic and weather station'];   // descriptive, so no real call sign gets a made-up frequency
    /** A US FM station in tenths of a MHz: 881, 883, … 1079 (odd tenths). */
    const fm10 = rng => 881 + 2 * rng.int(0, 99);
    const MHz = t10 => t10 / 10;
    const C_NOTE = '(Use c = 300,000,000 m/s.)';

    // ── Figures ──────────────────────────────────────────────────────────
    const P = pts => 'M' + pts.map(([x, y]) => `${Math.round(x * 100) / 100} ${Math.round(y * 100) / 100}`).join(' L');
    /** An FM wave with amplitude noise; limited = after the limiter (clipped to equal height). */
    function noisyFM(limited) {
        const w = 280, h = 100, x0 = 8, x1 = w - 8, yc = h / 2, A0 = h / 2 - 10, cyc = 10, pts = [];
        let ph = 0;
        for (let i = 0; i <= 700; i++) {
            const t = i / 700;
            ph += 2 * Math.PI * cyc * (1 + 0.5 * Math.sin(2 * Math.PI * t)) / 700;
            let y = Math.sin(ph);
            if (limited) y = Math.max(-1, Math.min(1, 4 * y)) * 0.62;
            else y *= 0.62 + 0.22 * Math.sin(31 * t) + 0.14 * Math.sin(83 * t + 1) + 0.08 * Math.sin(197 * t);
            pts.push([x0 + (x1 - x0) * t, yc - A0 * y]);
        }
        return F.svg(w, h, F.line(x0, yc, x1, yc, { stroke: '#a0aec0', width: 1 }) + F.path(P(pts), { stroke: DARK, width: 1.6 }), { label: limited ? 'FM after the limiter' : 'FM with amplitude noise' });
    }
    /** Line-of-sight sketch: a tower on a curved Earth, the tangent ray to the horizon, and a house beyond it. */
    function horizonFig() {
        const w = 300, h = 140, cx = 70, cy = 470, Rr = 420, th = 34;
        const top = [cx, cy - Rr - th];
        const theta = Math.acos(Rr / (Rr + th)) * 180 / Math.PI;           // angle from the tower to the tangent point
        const [tx, ty] = F.polar(cx, cy, Rr, 90 - theta);
        let body = F.arc(cx, cy, Rr, 40, 140, { stroke: '#2f855a', width: 2 });
        body += F.line(cx, cy - Rr, top[0], top[1], { stroke: INK, width: 2.5 }) + F.line(cx - 6, top[1] + 6, cx, top[1]) + F.line(cx + 6, top[1] + 6, cx, top[1]);
        const ext = 1.25;
        body += F.line(top[0], top[1], top[0] + (tx - top[0]) * ext, top[1] + (ty - top[1]) * ext, { stroke: ACCENT, width: 1.4, dash: '5 3' });
        body += F.dot(tx, ty, { r: 3, fill: ACCENT }) + F.text(tx - 4, ty + 15, 'horizon', { anchor: 'middle', size: 10, fill: ACCENT });
        const [hx, hy] = F.polar(cx, cy, Rr, 90 - theta * 1.35);
        body += F.rect(hx - 6, hy - 10, 12, 10, { fill: '#fde3cf', stroke: INK, width: 1 }) + F.text(hx, hy + 14, 'no signal', { anchor: 'middle', size: 9, fill: '#4a5568' });
        body += F.text(top[0] - 9, top[1] + 14, 'FM tower', { anchor: 'end', size: 10 });
        return F.svg(w, h, body, { label: 'line of sight to the horizon' });
    }
    const stereoFig = () => WL.spectrum([
        { f0: 0.05, f1: 15, label: 'L+R' }, { f0: 18.7, f1: 19.3, h: 50, fill: '#7c93e8' },
        { f0: 23, f1: 53, label: 'L−R (around 38)' }, { f0: 54.6, f1: 59.4, label: 'RDS', h: 18 },
    ], { min: 0, max: 62, unit: 'kHz', ticks: [0, 15, 19, 38, 53, 57] });
    const smallWave = o => WL.wave({ w: 150, h: 56, ...o });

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
        id: 6,

        tutorial: [
            {
                h: 'A different idea: change the frequency',
                html: R`
                <p>AM radio puts the sound into the <em>height</em> of the carrier. In the 1930s the American inventor
                   <strong>Edwin Armstrong</strong> showed a better way: keep the height fixed and change the carrier’s
                   <em>frequency</em> instead. This is <strong>FM, frequency modulation</strong>.</p>
                ${F.row(F.cap(WL.wave({ kind: 'sine', cycles: 1, w: 280, h: 80 }), 'the sound (message)'))}
                ${F.row(F.cap(WL.wave({ kind: 'fm', cycles: 14, dev: 0.6, w: 280, h: 90 }), 'FM: the waves bunch up when the sound is high, spread out when it is low'))}
                <p>When the sound voltage goes up, the carrier frequency rises a little (the waves crowd together); when the
                   sound goes down, the frequency drops (the waves spread out). The height of the wave never changes.</p>
                <div class="ca-tip"><strong>Picture it.</strong> A slide whistle playing a steady note is the carrier. Wiggle the
                   slide in and out in the rhythm of a song and the note wobbles up and down: that wobble carries the song.</div>
                <div class="ca-key"><strong>Key idea.</strong> In AM the message is in the <em>amplitude</em>. In FM the message
                   is in the <em>frequency</em>, and the amplitude stays constant.</div>`,
            },
            {
                h: 'Deviation: loudness and pitch',
                html: R`
                <p>The amount the frequency moves away from the center (carrier) frequency is the <strong>frequency
                   deviation</strong>, \(\Delta f\) (say "delta f").</p>
                ${F.row(F.cap(smallWave({ kind: 'fm', cycles: 12, dev: 0.25 }), 'quiet: small deviation'), F.cap(smallWave({ kind: 'fm', cycles: 12, dev: 0.7 }), 'loud: large deviation'))}
                ${F.row(F.cap(smallWave({ kind: 'fm', cycles: 12, dev: 0.6, msgCycles: 1 }), 'low pitch: slow swings'), F.cap(smallWave({ kind: 'fm', cycles: 12, dev: 0.6, msgCycles: 3 }), 'high pitch: fast swings'))}
                <ul>
                    <li><strong>Loudness → how far</strong> the frequency swings (the size of \(\Delta f\)).</li>
                    <li><strong>Pitch → how often</strong> it swings: a 1 kHz tone swings the frequency up and down 1,000 times per second.</li>
                    <li><strong>Silence →</strong> no swing: the carrier sits exactly at its center frequency.</li>
                </ul>
                <p>US FM stations may deviate at most <strong>±75 kHz</strong>. A station at 98.1 MHz therefore moves between
                   \(98.1 - 0.075 = 98.025\) MHz and \(98.1 + 0.075 = 98.175\) MHz on the loudest sounds.</p>
                <p>The ratio of deviation to audio frequency is the <strong>FM modulation index</strong>
                   \(\beta = \dfrac{\Delta f}{f_m}\) (beta). Broadcast FM at full deviation with a 15 kHz tone has \(\beta = 75 \div 15 = 5\).</p>
                <div class="ca-warn">Do not mix up MHz and kHz: 75 kHz = 0.075 MHz. Convert before you add.</div>`,
            },
            {
                h: 'The FM band',
                html: R`
                <p>In the United States, FM broadcasting uses <strong>88.0 to 108.0 MHz</strong>. The band is cut into channels
                   <strong>200 kHz</strong> (0.2 MHz) wide, and each station sits in the <em>middle</em> of its channel. That is why
                   every US FM frequency ends in an <strong>odd tenth</strong>: 88.1, 88.3, 88.5, … 107.9 MHz.</p>
                ${F.row(WL.spectrum([{ f0: 97.8, f1: 98.0, label: '97.9' }, { f0: 98.0, f1: 98.2, label: '98.1' }, { f0: 98.2, f1: 98.4, label: '98.3' }], { min: 97.7, max: 98.5, unit: 'MHz', ticks: [97.8, 98, 98.2, 98.4] }))}
                <p>The station at 98.1 MHz owns the channel from 98.0 to 98.2 MHz. How many channels fit? From 88.1 to 107.9 in steps of 0.2:</p>
                <div class="ca-formula">\[ \frac{107.9 - 88.1}{0.2} + 1 = 99 + 1 = 100 \text{ channels} \]</div>
                <p>The FCC numbers them 201 (88.1 MHz) to 300 (107.9 MHz). The bottom 20 channels, 88.1 to 91.9 MHz, are reserved
                   for noncommercial stations such as public, college and religious radio.</p>
                <div class="ca-tip">A station at 98.6 or 101.0 MHz cannot exist in the US: even tenths are channel <em>edges</em>, not centers.
                   (Other countries differ: Europe uses 87.5–108 MHz with 100 kHz steps; Japan uses 76–95 MHz.)</div>`,
            },
            {
                h: 'Bandwidth: Carson’s rule',
                html: R`
                <p>FM creates many sidebands, not just two (in theory, an endless row spaced \(f_m\) apart), but almost all of the
                   power, about 98%, lies inside a width given by <strong>Carson’s rule</strong>:</p>
                <div class="ca-formula">\[ \text{bandwidth} \approx 2(\Delta f + f_m) \]</div>
                <p>where \(\Delta f\) is the peak deviation and \(f_m\) the highest audio frequency. For broadcast FM, with
                   \(\Delta f = 75\) kHz and audio up to 15 kHz:</p>
                <div class="ca-formula">\[ 2(75 + 15) = 2 \times 90 = 180 \text{ kHz} \]</div>
                ${F.row(WL.spectrum([{ f0: 97.9, f1: 98.0, label: '', fill: '#edf2f7' }, { f0: 98.01, f1: 98.19, label: '180 kHz signal' }, { f0: 98.2, f1: 98.3, label: '', fill: '#edf2f7' }], { min: 97.9, max: 98.3, unit: 'MHz', ticks: [98, 98.1, 98.2] }))}
                <p>The 180 kHz signal fits inside the 200 kHz channel with 10 kHz of breathing room on each side.</p>
                <p>Compare AM: a 5 kHz audio signal needs only 10 kHz. FM uses <strong>about 18 times more spectrum</strong>, and
                   that is the price it pays for clear sound. It is why FM lives up at 100 MHz, where there is room.</p>
                <div class="ca-key"><strong>Key idea.</strong> In terms of the modulation index, Carson’s rule is
                   \(2f_m(\beta + 1)\). Bigger deviation means better noise protection but a wider signal.</div>`,
            },
            {
                h: 'Why FM sounds clearer',
                html: R`
                <p>Most noise — lightning, car ignitions, motors — adds random bumps to the <strong>height</strong> of a radio wave.
                   An AM receiver plays those bumps as crackles, because height is the sound. An FM receiver doesn’t care about height:</p>
                ${F.row(F.cap(noisyFM(false), 'received: noise changes the height'), F.cap(noisyFM(true), 'after the limiter: equal height, same timing'))}
                <p>A circuit called the <strong>limiter</strong> clips every wave to the same height, throwing the amplitude noise away.
                   Then the <strong>FM detector</strong> (or discriminator) turns the frequency changes back into a voltage: the sound.
                   The timing of the zero crossings survives, so the sound survives.</p>
                <table>
                    <tr><th>Part</th><th>Job</th></tr>
                    <tr><td>Antenna and tuner</td><td>catch the band and select one station</td></tr>
                    <tr><td>Intermediate frequency (usually 10.7 MHz)</td><td>every station is shifted to the same frequency for filtering</td></tr>
                    <tr><td>Limiter</td><td>removes amplitude changes (noise)</td></tr>
                    <tr><td>FM detector</td><td>frequency changes → sound voltage</td></tr>
                    <tr><td>Amplifier and speaker</td><td>make it loud enough to hear</td></tr>
                </table>
                <p><strong>The capture effect.</strong> If two FM stations land on the same frequency, the receiver locks onto the
                   stronger one and almost completely ignores the weaker one. (In AM you would hear both at once, mixed with a whistle.)</p>
                <p>FM also has room for audio up to <strong>15 kHz</strong> (AM: about 5–10 kHz) and for stereo, so music sounds fuller.</p>
                <div class="ca-warn">FM is not magic: when a signal gets too weak, FM goes from clear to noisy quite suddenly, and
                   reflections from hills and buildings can cause a fluttering sound in a moving car.</div>`,
            },
            {
                h: 'Stereo FM and RDS',
                html: R`
                <p>Stereo needs two signals, left (L) and right (R). Since 1961 US FM stations have sent stereo in a clever way that
                   still works on old one-speaker radios. Before modulating the carrier, the station builds a combined signal:</p>
                ${F.row(F.cap(stereoFig(), 'what an FM station modulates onto its carrier (narrow bar: 19 kHz pilot)'))}
                <ul>
                    <li><strong>L+R</strong> (0–15 kHz): the sum of both channels. A mono radio plays just this, so it hears everything.</li>
                    <li><strong>19 kHz pilot tone</strong>: a quiet marker that tells the radio "this is stereo".</li>
                    <li><strong>L−R</strong> on a 38 kHz subcarrier (twice the pilot), filling 23–53 kHz.</li>
                    <li><strong>RDS</strong> (Radio Data System) at 57 kHz (three times the pilot): slow digital data with the station name, song title and traffic info shown on the display.</li>
                </ul>
                <p>A stereo radio adds and subtracts: \((L+R) + (L-R) = 2L\) and \((L+R) - (L-R) = 2R\).</p>
                <div class="ca-tip">Many US stations also send <strong>HD Radio</strong>, a digital signal tucked in alongside the normal
                   analog FM signal. A stereo signal is more sensitive to noise than mono, so many radios fade to mono when a
                   station is weak.</div>`,
            },
            {
                h: 'Wavelength, antennas and range',
                html: R`
                <p>FM wavelengths are short: at 100 MHz, \(\lambda = \dfrac{300{,}000{,}000}{100{,}000{,}000} = 3\) m. A quarter-wave
                   antenna is only 75 cm, about the length of a car’s whip antenna. A "half-wave dipole" (the T-shaped wire antenna
                   that comes with a stereo) is about 1.5 m across.</p>
                <div class="ca-tip">With \(f\) in MHz: \(\lambda\text{ (m)} = \dfrac{300}{f}\), and a quarter wave is \(\dfrac{7{,}500}{f}\) cm.</div>
                <p>At these frequencies the waves do not follow the ground like AM ground waves, and they pass straight through the
                   ionosphere instead of bouncing back. FM travels by <strong>line of sight</strong>, so the curve of the Earth sets
                   the range:</p>
                ${F.row(horizonFig())}
                <div class="ca-formula">\[ d \approx 3.57\sqrt{h} \qquad (d \text{ in km to the horizon},\ h \text{ in m}) \]</div>
                <p>A 300 m tall antenna sees about \(3.57\sqrt{300} \approx 62\) km. A receiving antenna up high sees farther too, so
                   the two horizons add: \(d \approx 3.57(\sqrt{h_1} + \sqrt{h_2})\). Radio waves also bend a little beyond the
                   horizon, which is why big FM stations typically reach about <strong>50–100 km</strong>, much less than AM at night.</p>
                <div class="ca-key"><strong>Key idea.</strong> Higher frequency → shorter wavelength → smaller antennas but
                   line-of-sight range. That is why FM stations put antennas on tall towers, hilltops and skyscrapers.</div>`,
            },
            {
                h: 'AM vs FM, and FM all around you',
                html: R`
                <table>
                    <tr><th></th><th>AM</th><th>FM</th></tr>
                    <tr><td>What carries the sound</td><td>amplitude</td><td>frequency</td></tr>
                    <tr><td>US band</td><td>530–1,700 kHz</td><td>88–108 MHz</td></tr>
                    <tr><td>Channel spacing</td><td>10 kHz</td><td>200 kHz</td></tr>
                    <tr><td>Wavelength</td><td>about 175–570 m</td><td>about 2.8–3.4 m</td></tr>
                    <tr><td>Audio range</td><td>up to about 5–10 kHz, mono</td><td>up to 15 kHz, stereo</td></tr>
                    <tr><td>Noise and static</td><td>picks up static easily</td><td>limiter removes most static</td></tr>
                    <tr><td>Range</td><td>ground waves; sky waves carry far at night</td><td>line of sight, about 50–100 km</td></tr>
                    <tr><td>Receiver</td><td>very simple</td><td>more complex</td></tr>
                </table>
                <p>FM is used far beyond music radio:</p>
                <ul>
                    <li><strong>Walkie-talkies</strong>: Family Radio Service (FRS) radios use FM on channels near 462 and 467 MHz.</li>
                    <li><strong>NOAA Weather Radio</strong>: FM broadcasts on seven channels from 162.400 to 162.550 MHz.</li>
                    <li><strong>Marine VHF radio</strong> on boats (about 156–162 MHz) and many police and fire radios use FM (many are now digital).</li>
                    <li>Old <strong>analog TV</strong> sent its pictures by AM and its sound by FM.</li>
                </ul>
                <div class="ca-warn">Not everything switched: aircraft voice radio still uses <strong>AM</strong> (118–137 MHz), so two
                   pilots talking at once are both heard instead of the stronger one capturing the channel.</div>`,
            },
        ],

        summary: [
            { topic: 'FM wave', points: [
                'The frequency follows the sound; the amplitude stays constant.',
                'Loudness → size of the deviation Δf; pitch → how often it swings.',
                R`\(\beta = \Delta f / f_m\).`,
            ] },
            { topic: 'The FM band', points: [
                'US: 88.0–108.0 MHz, 200 kHz channels, stations on odd tenths 88.1 … 107.9: 100 channels.',
                'Max deviation ±75 kHz.',
            ] },
            { topic: 'Bandwidth', points: [
                R`Carson’s rule: \(B\approx 2(\Delta f + f_m)\); broadcast: \(2(75+15)=180\) kHz.`,
                'FM needs far more bandwidth than AM.',
            ] },
            { topic: 'Why FM', points: [
                'Limiter removes amplitude noise; capture effect; 15 kHz audio and stereo.',
                'Stereo: L+R, 19 kHz pilot, L−R at 38 kHz, RDS at 57 kHz.',
                R`\(\lambda\approx3\) m; line of sight, \(d\approx3.57\sqrt{h}\) km.`,
            ] },
        ],

        examples: [
            {
                title: 'How far does the frequency swing?',
                q: R`A station at 99.5 MHz uses a peak deviation of 60 kHz. Between which two frequencies does its carrier move?`,
                steps: [
                    R`Convert: 60 kHz = 0.060 MHz.`,
                    R`Lowest: \(99.5 - 0.06 = 99.44\) MHz. Highest: \(99.5 + 0.06 = 99.56\) MHz.`,
                ],
                answer: R`99.44 MHz to 99.56 MHz`,
            },
            {
                title: 'Carson’s rule for broadcast FM',
                q: R`Use Carson’s rule to find the bandwidth of an FM station with peak deviation 75 kHz and audio up to 15 kHz. Does it fit in a 200 kHz channel?`,
                steps: [
                    R`\(B \approx 2(\Delta f + f_m) = 2(75 + 15)\).`,
                    R`\(= 2 \times 90 = 180\) kHz, which is less than 200 kHz: it fits with 10 kHz to spare on each side.`,
                ],
                answer: R`180 kHz; yes`,
            },
            {
                title: 'Counting FM stations',
                q: R`How many possible US FM station frequencies are there from 88.1 MHz to 107.9 MHz?`,
                steps: [
                    R`The stations are 0.2 MHz apart. The gap is \(107.9 - 88.1 = 19.8\) MHz, which is \(19.8 \div 0.2 = 99\) steps.`,
                    R`99 steps join \(99 + 1 = 100\) stations.`,
                ],
                answer: R`100`,
            },
            {
                title: 'Wavelength and antenna',
                q: R`Find the wavelength of a station at 96.3 MHz and the length of a quarter-wave antenna for it, in cm. ${C_NOTE}`,
                steps: [
                    R`\(\lambda = \dfrac{300{,}000{,}000}{96{,}300{,}000} \approx 3.115\) m.`,
                    R`Quarter wave: \(3.115 \div 4 \approx 0.779\) m \(\approx 78\) cm.`,
                ],
                answer: R`about 3.12 m; about 78 cm`,
            },
            {
                title: 'Carson’s rule backwards',
                q: R`A walkie-talkie’s FM signal must fit in 11 kHz, and its audio goes up to 3 kHz. What is the largest peak deviation it can use?`,
                steps: [
                    R`\(11 = 2(\Delta f + 3)\), so \(\Delta f + 3 = 5.5\).`,
                    R`\(\Delta f = 5.5 - 3 = 2.5\) kHz. (Real FRS radios use about this.)`,
                ],
                answer: R`2.5 kHz`,
            },
            {
                title: 'How far can a station reach?',
                q: R`An FM antenna stands 400 m above flat ground. Using \(d \approx 3.57\sqrt{h}\), how far away is its horizon? And if the receiving antenna is 9 m up?`,
                fig: horizonFig(),
                steps: [
                    R`\(d \approx 3.57\sqrt{400} = 3.57 \times 20 = 71.4\) km.`,
                    R`With a 9 m receiving antenna: \(3.57(\sqrt{400} + \sqrt{9}) = 3.57 \times 23 \approx 82.1\) km.`,
                ],
                answer: R`71.4 km; about 82.1 km`,
            },
        ],

        practice: [
            {
                id: 'fm-idea', name: 'How FM works: the ideas', level: 1,
                gen(rng) {
                    const Q = [
                        ['In FM, which property of the carrier follows the sound?', 'its frequency', ['its amplitude (height)', 'its speed', 'the height of the antenna'], 'FM = frequency modulation.'],
                        ['In FM, a louder sound makes…', 'the frequency swing farther from the center (a bigger deviation)', ['the wave taller', 'the frequency swing back and forth more often', 'the station jump to a new channel'], 'Loudness sets how far the frequency moves.'],
                        ['In FM, a higher-pitched sound makes…', 'the frequency swing up and down more times per second', ['the frequency swing farther from the center', 'the wave taller', 'the wave travel faster'], 'Pitch sets how often the frequency swings.'],
                        ['When an FM station is silent, its carrier…', 'stays at its center frequency with a constant height', ['switches off completely', 'swings by the full ±75 kHz', 'drops to half its height'], 'No sound, no deviation.'],
                        ['What does “FM” stand for in FM radio?', 'Frequency Modulation', ['Fast Music', 'Far Microwaves', 'Frequency Meter'], 'FM stands for frequency modulation.'],
                        ['Who invented wideband FM radio in the 1930s?', 'Edwin Armstrong', ['Guglielmo Marconi', 'Thomas Edison', 'Alexander Graham Bell'], 'Armstrong patented wideband FM in 1933.'],
                        ['What happens to the amplitude (height) of an FM signal as the music plays?', 'It stays the same; only the frequency changes', ['It follows the music, like AM', 'It doubles on loud notes', 'It drops to zero between notes'], 'FM keeps a constant amplitude.'],
                        ['“Frequency deviation” means…', 'how far the carrier frequency moves away from its center value', ['the width of the whole FM band', 'the difference between two stations', 'how far the signal travels'], 'Δf is the swing away from the center frequency.'],
                        ['An FM station is called “101.1”. That tells you…', 'its center (carrier) frequency is 101.1 MHz', ['its wavelength is 101.1 m', 'its signal reaches 101.1 km', 'its transmitter power is 101.1 kW'], 'The dial number is the carrier frequency in MHz.'],
                        ['What is the largest deviation US FM broadcast stations may use?', '±75 kHz', ['±200 kHz', '±15 kHz', '±10 kHz'], '200 kHz is the channel width and 15 kHz the audio limit; the deviation limit is ±75 kHz.'],
                        ['How does an FM receiver get the sound back?', 'It measures how the frequency changes from moment to moment', ['It measures how the amplitude changes', 'It counts how many stations it hears', 'It measures how long the waves take to arrive'], 'The FM detector turns frequency changes into voltage changes.'],
                        ['Which picture shows an FM signal?', 'FIG', [], 'In FM the height stays constant while the waves bunch up and spread out.'],
                    ];
                    const k = rng.int(0, Q.length - 1);
                    let [q, right, wrong, why] = Q[k];
                    if (right === 'FIG') {
                        right = smallWave({ kind: 'fm', cycles: 12, dev: 0.6 });
                        wrong = [smallWave({ kind: 'am', cycles: 12, m: 0.7 }), smallWave({ kind: 'sine', cycles: 6 }), smallWave({ kind: 'bits', bits: '101101', showBits: false })];
                    }
                    return mk(q, CA.mc(rng, right, wrong), (/<svg/.test(right) ? 'The wave with constant height and changing spacing.' : `${cap(right)}.`) + ` ${why}`, { t: 'concept', k });
                },
            },
            {
                id: 'fm-swing', name: 'Carrier ± deviation', level: 1,
                gen(rng) {
                    const f = fm10(rng), df = rng.pick([10, 15, 20, 25, 30, 40, 45, 50, 60, 70, 75]), call = rng.pick(CALLS), t = rng.int(0, 2);
                    if (t < 2) {
                        const up = t === 0, v = MHz(f) + (up ? 1 : -1) * df / 1000;
                        return mk(R`${cap(call)} broadcasts at ${fmt(MHz(f))} MHz. On a loud passage its frequency deviates by ${df} kHz. What is the ${up ? 'highest' : 'lowest'} frequency it reaches, in MHz?`,
                            A(v, 'MHz'), R`${df} kHz \(= ${tn(df / 1000)}\) MHz, so \(${tn(MHz(f))} ${up ? '+' : '-'} ${tn(df / 1000)} = ${tn(v)}\) MHz.`, { t: 'swing', f, df, up });
                    }
                    const lo = MHz(f) - df / 1000, hi = MHz(f) + df / 1000;
                    return mk(R`During a song, ${call}’s frequency swings between ${fmt(lo)} MHz and ${fmt(hi)} MHz. What is its peak deviation, in kHz?`,
                        A(df, 'kHz'), R`The total swing is \(${tn(hi)} - ${tn(lo)} = ${tn(CA.round(hi - lo, 6))}\) MHz \(= ${2 * df}\) kHz. The deviation is half of that, measured from the center: ${df} kHz.`, { t: 'swingdf', lo, hi });
                },
            },
            {
                id: 'fm-valid', name: 'Reading the FM dial', level: 1,
                gen(rng) {
                    const t = rng.int(0, 2), f = fm10(rng);
                    if (t === 0) {
                        const wrong = [`${fmt(MHz(f + (f < 1079 ? 1 : -1)))} MHz`, `${fmt(MHz(1081 + 2 * rng.int(0, 9)))} MHz`, `${fmt(MHz(851 + 2 * rng.int(0, 12)))} MHz`, `${fmt(10 * rng.int(54, 170))} kHz`, `${fmt(MHz(f) + 0.05)} MHz`];
                        return mk('Which of these could be the frequency of a US FM broadcast station?', CA.mc(rng, `${fmt(MHz(f))} MHz`, rng.sample(wrong, 3)),
                            R`US FM stations are on odd tenths from 88.1 to 107.9 MHz. Only ${fmt(MHz(f))} MHz fits.`, { t: 'valid', f });
                    }
                    if (t === 1) {
                        const c = MHz(f);
                        return mk(R`A US FM station broadcasts at ${fmt(c)} MHz. Which part of the band is its 200 kHz channel?`, CA.mc(rng, `${fmt(MHz(f - 1))} to ${fmt(MHz(f + 1))} MHz`, [`${fmt(c)} to ${fmt(MHz(f + 2))} MHz`, `${fmt(MHz(f - 2))} to ${fmt(MHz(f + 2))} MHz`, `${fmt(c - 0.075)} to ${fmt(c + 0.075)} MHz`]),
                            R`The station sits in the middle of its 0.2 MHz channel: \(${tn(c)} \pm 0.1\), so ${fmt(MHz(f - 1))} to ${fmt(MHz(f + 1))} MHz.`, { t: 'edges', f });
                    }
                    const n = rng.int(1, 5), up = rng.bool(), v = f + (up ? 2 : -2) * n;
                    if (v < 881 || v > 1079) return this.gen(rng);
                    const ord = ['', 'next', 'second', 'third', 'fourth', 'fifth'][n];
                    return mk(R`On the US FM band, what is the frequency of the ${ord} station ${up ? 'above' : 'below'} ${fmt(MHz(f))} MHz, in MHz?`, A(MHz(v), 'MHz'),
                        R`Stations are 0.2 MHz apart: \(${tn(MHz(f))} ${up ? '+' : '-'} ${n}\times 0.2 = ${tn(MHz(v))}\) MHz.`, { t: 'nextfm', f, n, up });
                },
            },
            {
                id: 'fm-wavelength', name: 'Wavelength of an FM station', level: 1,
                gen(rng) {
                    const f = fm10(rng), call = rng.pick(CALLS);
                    if (rng.bool(0.7)) {
                        const lam = 300 / MHz(f);
                        return mk(R`${cap(call)} broadcasts at ${fmt(MHz(f))} MHz. What is the wavelength of its carrier, in meters to 2 decimal places? ${C_NOTE}`, AR(lam, 2, 'm', 0.004),
                            R`\(\lambda = \dfrac{300{,}000{,}000}{${tn(f * 100000)}} \approx ${tn(CA.round(lam, 2))}\) m.`, { t: 'lam', f });
                    }
                    const lam = rng.pick([2.8, 2.85, 2.9, 2.95, 3, 3.05, 3.1, 3.15, 3.2, 3.25, 3.3, 3.35]), fr = 300 / lam;
                    return mk(R`An FM station’s carrier has a wavelength of ${fmt(lam)} m. What is its frequency in MHz, to 1 decimal place? ${C_NOTE}`, AR(fr, 1, 'MHz', 0.002),
                        R`\(f = \dfrac{300{,}000{,}000}{${tn(lam)}} \approx ${tn(Math.round(fr * 1e3) * 1e3)}\) Hz \(\approx ${tn(CA.round(fr, 1))}\) MHz.`, { t: 'lamf', lam });
                },
            },
            {
                id: 'fm-carson-basic', name: 'Carson’s rule', level: 1,
                gen(rng) {
                    const df = rng.pick([2.5, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 100]), fmx = rng.pick([3, 3.5, 4, 5, 8, 10, 12, 15, 20]);
                    const what = rng.pick(['An FM transmitter', 'A wireless microphone', 'A radio-controlled toy link', 'A science-fair FM transmitter', 'A two-way radio', 'A baby monitor', 'An FM test signal']);
                    return mk(R`${what} uses a peak deviation of ${fmt(df)} kHz with audio up to ${fmt(fmx)} kHz. Use Carson’s rule to estimate its bandwidth, in kHz.`, A(2 * (df + fmx), 'kHz'),
                        R`\(B \approx 2(\Delta f + f_m) = 2(${tn(df)} + ${tn(fmx)}) = 2\times ${tn(df + fmx)} = ${tn(2 * (df + fmx))}\) kHz.`, { t: 'carson', df, fmx });
                },
            },
            {
                id: 'fm-count', name: 'Counting FM stations', level: 2,
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 2) {
                        const ranges = [[881, 919, 'reserved for noncommercial stations'], [881, 1079, 'of the whole US FM band'], [921, 1079, 'that commercial stations may use']];
                        const [a, b, w] = rng.pick(ranges);
                        if (w.startsWith('of')) return mk(R`How many station frequencies are there ${w}, from 88.1 to 107.9 MHz?`, A((b - a) / 2 + 1, 'stations'), R`\(\dfrac{107.9-88.1}{0.2} + 1 = 99 + 1 = 100\).`, { t: 'count', a, b });
                        return mk(R`US FM frequencies from ${fmt(MHz(a))} to ${fmt(MHz(b))} MHz are ${w}. How many station frequencies is that?`, A((b - a) / 2 + 1, 'stations'),
                            R`\(\dfrac{${tn(MHz(b))}-${tn(MHz(a))}}{0.2} + 1 = ${(b - a) / 2} + 1 = ${(b - a) / 2 + 1}\).`, { t: 'count', a, b });
                    }
                    let a, b; do { a = fm10(rng); b = fm10(rng); } while (b - a < 8);
                    const name = rng.pick(NAMES);
                    return mk(t === 0 ? R`How many US FM station frequencies are there from ${fmt(MHz(a))} MHz to ${fmt(MHz(b))} MHz, including both?`
                        : R`${name} scans the FM dial from ${fmt(MHz(a))} MHz up to ${fmt(MHz(b))} MHz, stopping at every possible station frequency, including both ends. How many stops is that?`,
                        A((b - a) / 2 + 1, t === 0 ? 'stations' : 'stops'), R`\(\dfrac{${tn(MHz(b))}-${tn(MHz(a))}}{0.2} + 1 = ${(b - a) / 2} + 1 = ${(b - a) / 2 + 1}\).`, { t: 'count', a, b });
                },
            },
            {
                id: 'fm-channel-num', name: 'FM channel numbers and edges', level: 2,
                gen(rng) {
                    const f = fm10(rng), n = 201 + (f - 881) / 2, t = rng.int(0, 2), note = 'The FCC numbers US FM channels from 201 (88.1 MHz) to 300 (107.9 MHz), one number per 200 kHz channel.';
                    if (t === 0) return mk(R`${note} What channel number is the station at ${fmt(MHz(f))} MHz?`, A(n, ''), R`\(\dfrac{${tn(MHz(f))} - 88.1}{0.2} = ${(f - 881) / 2}\) channels above 201, so channel \(201 + ${(f - 881) / 2} = ${n}\).`, { t: 'chnum', f });
                    if (t === 1) return mk(R`${note} What is the frequency of channel ${n}, in MHz?`, A(MHz(f), 'MHz'), R`\(88.1 + (${n} - 201)\times 0.2 = 88.1 + ${tn(CA.round((n - 201) * 0.2, 1))} = ${tn(MHz(f))}\) MHz.`, { t: 'chf', n });
                    const up = rng.bool();
                    return mk(R`A US FM station at ${fmt(MHz(f))} MHz sits in the middle of its 200 kHz channel. What is the ${up ? 'upper' : 'lower'} edge of the channel, in MHz?`, A(MHz(f + (up ? 1 : -1)), 'MHz'),
                        R`Half the channel is 100 kHz = 0.1 MHz: \(${tn(MHz(f))} ${up ? '+' : '-'} 0.1 = ${tn(MHz(f + (up ? 1 : -1)))}\) MHz.`, { t: 'edge', f, up });
                },
            },
            {
                id: 'fm-carson-context', name: 'Carson’s rule in real systems', level: 2,
                gen(rng) {
                    const sys = rng.pick([
                        { w: 'a US FM broadcast station', df: [50, 60, 65, 70, 75], fm: [10, 12, 15], ch: 200 },
                        { w: 'an FRS walkie-talkie', df: [2, 2.5, 3], fm: [2.5, 3, 3.5], ch: 12.5 },
                        { w: 'an older two-way business radio', df: [4, 5, 6], fm: [2.5, 3, 3.5], ch: 25 },
                        { w: 'the sound of an old analog TV channel', df: [20, 25, 30], fm: [10, 12, 15], ch: 100 },
                        { w: 'a wireless microphone at a concert', df: [24, 30, 40, 45], fm: [12, 15, 18, 20], ch: 125 },
                        { w: 'a marine VHF radio on a boat', df: [4, 5, 6], fm: [2.5, 3, 4], ch: 25 },
                    ]);
                    const df = rng.pick(sys.df), fmx = rng.pick(sys.fm), B = 2 * (df + fmx);
                    if (rng.bool(0.6)) {
                        return mk(R`About how much bandwidth does ${sys.w} need if it uses a peak deviation of ${fmt(df)} kHz and audio up to ${fmt(fmx)} kHz? Use Carson’s rule; answer in kHz.`, A(B, 'kHz'),
                            R`\(B \approx 2(${tn(df)} + ${tn(fmx)}) = ${tn(B)}\) kHz.`, { t: 'carson', df, fmx });
                    }
                    const fits = B <= sys.ch, right = fits ? `Yes: it needs about ${fmt(B)} kHz` : `No: it needs about ${fmt(B)} kHz`;
                    return mk(R`${cap(sys.w)} must fit in a ${fmt(sys.ch)} kHz channel. It uses a peak deviation of ${fmt(df)} kHz with audio up to ${fmt(fmx)} kHz. By Carson’s rule, does it fit?`,
                        CA.mc(rng, right, [fits ? `No: it needs about ${fmt(B)} kHz` : `Yes: it needs about ${fmt(B)} kHz`, `${fits ? 'No' : 'Yes'}: it needs about ${fmt(df + fmx)} kHz`, `${fits ? 'No' : 'Yes'}: it needs about ${fmt(2 * df)} kHz`].filter(x => x !== right)),
                        R`\(B \approx 2(${tn(df)} + ${tn(fmx)}) = ${tn(B)}\) kHz, which is ${fits ? 'no more than' : 'more than'} ${fmt(sys.ch)} kHz.`, { t: 'fits', df, fmx, ch: sys.ch, right });
                },
            },
            {
                id: 'fm-beta', name: 'The FM modulation index β', level: 2,
                gen(rng) {
                    const beta = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7.5, 8, 10]), fmx = rng.pick([1, 2, 2.5, 3, 4, 5, 7.5, 10, 12, 15]), df = beta * fmx, t = rng.int(0, 2);
                    if (t === 0) return mk(R`An FM signal has a peak deviation of ${fmt(df)} kHz when sending a ${fmt(fmx)} kHz tone. What is its modulation index \(\beta\)?`, A(beta, ''), R`\(\beta = \dfrac{\Delta f}{f_m} = \dfrac{${tn(df)}}{${tn(fmx)}} = ${tn(beta)}\).`, { t: 'beta', df, fmx, want: 'b' });
                    if (t === 1) return mk(R`An FM transmitter sends a ${fmt(fmx)} kHz tone with modulation index \(\beta = ${tn(beta)}\). What is the peak deviation, in kHz?`, A(df, 'kHz'), R`\(\Delta f = \beta f_m = ${tn(beta)}\times ${tn(fmx)} = ${tn(df)}\) kHz.`, { t: 'beta', beta, fmx, want: 'df' });
                    return mk(R`An FM signal carries a ${fmt(fmx)} kHz tone with modulation index \(\beta = ${tn(beta)}\). Use Carson’s rule, \(B \approx 2f_m(\beta+1)\), to find its bandwidth in kHz.`, A(2 * fmx * (beta + 1), 'kHz'),
                        R`\(B \approx 2\times ${tn(fmx)}\times(${tn(beta)}+1) = ${tn(2 * fmx * (beta + 1))}\) kHz. (Same as \(2(\Delta f + f_m) = 2(${tn(df)} + ${tn(fmx)})\).)`, { t: 'beta', beta, fmx, want: 'B' });
                },
            },
            {
                id: 'fm-clear', name: 'Why FM resists noise', level: 2,
                gen(rng) {
                    const Q = [
                        ['Why does FM radio pick up much less static than AM?', 'Most noise changes the amplitude, and an FM receiver ignores amplitude', ['FM waves travel faster than noise', 'FM stations are always more powerful', 'Noise cannot reach frequencies above 1 MHz'], 'The sound is in the frequency, which noise barely changes.'],
                        ['What does the limiter in an FM receiver do?', 'It clips every wave to the same height, removing amplitude noise', ['It limits how many stations you can hear', 'It limits the volume of the speaker', 'It stops the frequency from changing'], 'After the limiter only the frequency information is left.'],
                        ['Two FM stations reach your radio on the same frequency, one much stronger. What do you hear?', 'Mostly the stronger station: the receiver “captures” it and ignores the weaker one', ['Both stations equally mixed together', 'Neither station: they cancel out', 'Only the weaker station'], 'This is the capture effect.'],
                        ['Why can FM carry fuller-sounding music than AM?', 'Its wide 200 kHz channels have room for audio up to 15 kHz and stereo', ['FM waves are louder', 'FM uses longer wavelengths', 'FM stations are closer to listeners'], 'More bandwidth allows more audio frequencies.'],
                        ['A thunderstorm is nearby. Which radio is more likely to crackle?', 'the AM radio', ['the FM radio', 'both equally', 'neither: lightning makes no radio noise'], 'Lightning noise is mostly amplitude noise, which AM plays and FM removes.'],
                        ['What is the main price FM pays for its clear sound?', 'It needs much more bandwidth (about 180 kHz versus about 10 kHz for AM)', ['It needs much taller towers', 'It only works at night', 'It cannot carry voices'], 'Clarity costs spectrum.'],
                        ['Most FM radios shift every station to one intermediate frequency. What is it, usually?', '10.7 MHz', ['455 kHz', '44.1 kHz', '2.4 GHz'], '10.7 MHz is the standard FM intermediate frequency (455 kHz is the usual one in AM radios).'],
                        ['What does the FM detector (discriminator) do?', 'It turns changes in frequency into changes in voltage: the sound', ['It turns amplitude changes into sound', 'It chooses the station', 'It boosts the antenna signal'], 'It is the FM version of AM’s envelope detector.'],
                        ['As you drive away from an FM station, how does the sound usually change?', 'It stays clear for a long way, then turns noisy quite suddenly', ['It gets quieter slowly but never noisy', 'It gets louder', 'It switches to AM'], 'This sudden drop is called the FM threshold effect.'],
                        ['Why couldn’t an AM radio use a limiter to remove static?', 'In AM the sound is the amplitude, so clipping it would erase the sound too', ['AM signals are too weak to clip', 'Limiters only work above 100 MHz', 'AM has no static to remove'], 'FM can throw amplitude away because it does not carry the message there.'],
                    ];
                    const k = rng.int(0, Q.length - 1), [q, right, wrong, why] = Q[k];
                    return mk(q, CA.mc(rng, right, wrong), `${cap(right)}. ${why}`, { t: 'concept', k });
                },
            },
            {
                id: 'fm-vs-am', name: 'AM or FM?', level: 2,
                gen(rng) {
                    const ABC = ['AM', 'FM', 'Both the same'];
                    const Q = [
                        ['Which uses the higher carrier frequencies?', 'FM', ABC, 'FM: 88–108 MHz; AM: 530–1,700 kHz.'],
                        ['Which can be heard hundreds of kilometers away at night, thanks to sky waves?', 'AM', ABC, 'AM sky waves bounce off the ionosphere at night; FM waves pass through it.'],
                        ['Which has the wider channels?', 'FM', ABC, 'FM channels are 200 kHz; AM channels 10 kHz.'],
                        ['Which needs the taller transmitting antennas?', 'AM', ABC, 'AM wavelengths are hundreds of meters; FM about 3 m.'],
                        ['Which travels mainly by line of sight?', 'FM', ABC, 'At about 100 MHz the waves travel in straight lines and are blocked by the curve of the Earth.'],
                        ['Which do airplanes use to talk to control towers?', 'AM', ABC, 'Aircraft voice radio (118–137 MHz) uses AM.'],
                        ['Which do FRS walkie-talkies (near 462 and 467 MHz) use?', 'FM', ABC, 'FRS radios use narrowband FM.'],
                        ['Which does NOAA Weather Radio (162.400–162.550 MHz) use?', 'FM', ABC, 'NOAA Weather Radio broadcasts in FM.'],
                        ['Which normally offers stereo sound?', 'FM', ABC, 'FM stereo uses the 19 kHz pilot and 38 kHz subcarrier.'],
                        ['Which can be received with the simplest circuit, a crystal radio?', 'AM', ABC, 'A diode envelope detector is enough for AM.'],
                        ['Which removes most static with a limiter?', 'FM', ABC, 'FM ignores amplitude, so the limiter can clip noise away.'],
                        ['Which travels at the speed of light?', 'Both the same', ABC, 'Both are electromagnetic waves.'],
                        ['Which carries the sound in the height of the wave?', 'AM', ABC, 'AM = amplitude modulation.'],
                        ['Which band has its stations on odd tenths, like 98.7?', 'FM', ABC, 'US FM stations sit at 88.1, 88.3, … 107.9 MHz.'],
                        ['Which band has its stations every 10 kHz, like 1,010?', 'AM', ABC, 'US AM stations sit on multiples of 10 kHz.'],
                        ['Which is more bothered by electrical noise from car engines and motors?', 'AM', ABC, 'That noise mostly changes amplitude, and AM plays amplitude as sound.'],
                        ['Which has carrier wavelengths of about 3 meters?', 'FM', ABC, 'At 100 MHz, λ = 300/100 = 3 m.'],
                        ['Which keeps the height of its wave constant?', 'FM', ABC, 'FM changes only the frequency.'],
                        ['Which shows the capture effect, where the stronger of two stations on one frequency takes over?', 'FM', ABC, 'An AM receiver plays both stations mixed together.'],
                        ['Which sends RDS text such as the station name?', 'FM', ABC, 'RDS rides on a 57 kHz subcarrier inside FM stations.'],
                        ['Which signals are electromagnetic waves, like light?', 'Both the same', ABC, 'All radio waves are electromagnetic.'],
                    ];
                    const k = rng.int(0, Q.length - 1), [q, right, choices, why] = Q[k];
                    const p = mk(rng.bool() ? `AM or FM? ${q}` : q, CA.mc(rng, right, choices, { keepOrder: true }), `${right}. ${why}`, { t: 'concept', k });
                    p.topic = `am-fm-${k}`;   // the two wordings of one question never share a sheet
                    return p;
                },
            },
            {
                id: 'fm-quarter', name: 'FM antennas', level: 2,
                gen(rng) {
                    const f = fm10(rng), call = rng.pick(CALLS), t = rng.int(0, 2);
                    if (t === 0) { const L = 7500 / MHz(f); return mk(R`How long should a quarter-wave antenna be for ${call} at ${fmt(MHz(f))} MHz? Answer in cm, to the nearest cm. ${C_NOTE}`, AR(L, 0, 'cm'), R`\(\lambda = \dfrac{300}{${tn(MHz(f))}} \approx ${tn(CA.round(300 / MHz(f), 3))}\) m; a quarter is \(\approx ${tn(CA.round(L / 100, 3))}\) m \(\approx ${Math.round(L)}\) cm.`, { t: 'ant', f, frac: 0.25 }); }
                    if (t === 1) { const L = 15000 / MHz(f); return mk(R`A half-wave dipole antenna is half a wavelength from tip to tip. How long should one be for ${call} at ${fmt(MHz(f))} MHz? Answer in cm, to the nearest cm. ${C_NOTE}`, AR(L, 0, 'cm'), R`\(\lambda = \dfrac{300}{${tn(MHz(f))}} \approx ${tn(CA.round(300 / MHz(f), 3))}\) m; half is \(\approx ${Math.round(L)}\) cm.`, { t: 'ant', f, frac: 0.5 }); }
                    const L = rng.pick([70, 72, 74, 75, 76, 78, 80, 82, 84]), fr = 7500 / L;
                    return mk(R`A car’s whip antenna is ${L} cm long and works as a quarter-wave antenna. Which frequency does it suit best, in MHz to 1 decimal place? ${C_NOTE}`, AR(fr, 1, 'MHz', 0.002),
                        R`\(\lambda = 4\times ${L} = ${4 * L}\) cm \(= ${tn(4 * L / 100)}\) m, so \(f = \dfrac{300}{${tn(4 * L / 100)}} \approx ${tn(CA.round(fr, 1))}\) MHz.`, { t: 'antf', L });
                },
            },
            {
                id: 'fm-stereo', name: 'Stereo FM and RDS', level: 2,
                gen(rng) {
                    const Q = [
                        ['To signal stereo, an FM station adds a quiet pilot tone. What is its frequency?', '19 kHz', ['38 kHz', '57 kHz', '15 kHz'], 'The pilot is 19 kHz; 38 kHz is twice it and 57 kHz three times.'],
                        ['On what subcarrier frequency does stereo FM carry the L−R signal?', '38 kHz', ['19 kHz', '57 kHz', '75 kHz'], '38 kHz is exactly twice the 19 kHz pilot.'],
                        ['Where in the FM station’s signal is the RDS data?', 'on a 57 kHz subcarrier', ['on the 19 kHz pilot', 'between 0 and 15 kHz', 'on a separate AM station'], '57 kHz is three times the pilot.'],
                        ['What does RDS let a car radio show?', 'the station name, song title and similar text', ['a map of the station’s coverage', 'live video', 'the signal strength in watts'], 'RDS sends slow digital text data.'],
                        ['What does a mono (one-speaker) radio play from a stereo FM station?', 'L+R, the sum of both channels, so nothing is missing', ['only the left channel', 'only the right channel', 'nothing: mono radios cannot receive stereo stations'], 'The L+R signal was designed for old mono radios.'],
                        ['Why do many radios switch to mono when a stereo FM station is weak?', 'The stereo L−R part is more sensitive to noise, so mono sounds cleaner', ['Stereo uses more battery', 'The station stops sending stereo', 'Mono travels farther than stereo'], 'Blending to mono cuts the hiss.'],
                        ['What is HD Radio on many US FM stations?', 'a digital signal sent alongside the normal analog FM signal', ['a high-definition TV picture', 'an FM signal on twice the normal frequency', 'a stronger analog signal'], 'Radios that can decode it get digital audio and extra channels.'],
                        ['A stereo radio receives L+R and L−R. How does it get the left channel?', 'Add them: (L+R) + (L−R) = 2L', ['Subtract them: (L+R) − (L−R)', 'Use only the pilot tone', 'Use only L−R'], 'Subtracting instead gives 2R, the right channel.'],
                        ['Why did FM stereo keep L+R as the main signal instead of sending L and R separately?', 'So that older mono radios would still play the whole program', ['Because L+R uses no bandwidth', 'Because it makes the station louder', 'Because speakers can only play sums'], 'Backward compatibility mattered in 1961.'],
                        ['In the figure of a stereo FM station’s signal, which part carries the sound a mono radio plays?', 'the L+R block from 0 to 15 kHz', ['the L−R block around 38 kHz', 'the RDS block at 57 kHz', 'the narrow bar at 19 kHz'], 'Mono radios play L+R only.'],
                    ];
                    const k = rng.int(0, Q.length - 1), [q, right, wrong, why] = Q[k];
                    return mk(q, CA.mc(rng, right, wrong), `${cap(right)}. ${why}`, { t: 'concept', k }, k === Q.length - 1 ? stereoFig() : undefined);
                },
            },
            {
                id: 'fm-carson-reverse', name: 'Carson’s rule backwards', level: 3,
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const fmx = rng.pick([2.5, 3, 3.5, 4, 5, 10, 12, 15]), df = rng.pick([2, 2.5, 3, 4, 5, 6, 8, 10, 20, 25, 40, 50, 75]), B = 2 * (df + fmx);
                        return mk(R`An FM signal must fit in ${fmt(B)} kHz (by Carson’s rule). Its audio goes up to ${fmt(fmx)} kHz. What is the largest peak deviation it may use, in kHz?`, A(df, 'kHz'),
                            R`\(${tn(B)} = 2(\Delta f + ${tn(fmx)})\), so \(\Delta f = ${tn(B / 2)} - ${tn(fmx)} = ${tn(df)}\) kHz.`, { t: 'crev', B, fmx, want: 'df' });
                    }
                    if (t === 1) {
                        const df = rng.pick([5, 10, 15, 20, 25, 50, 60, 75]), fmx = rng.pick([3, 4, 5, 7.5, 8, 10, 12, 15]), B = 2 * (df + fmx);
                        return mk(R`An FM link has a peak deviation of ${fmt(df)} kHz and a Carson bandwidth of ${fmt(B)} kHz. What is the highest audio frequency it can carry, in kHz?`, A(fmx, 'kHz'),
                            R`\(\dfrac{${tn(B)}}{2} = \Delta f + f_m\), so \(f_m = ${tn(B / 2)} - ${tn(df)} = ${tn(fmx)}\) kHz.`, { t: 'crev', B, df, want: 'fm' });
                    }
                    const beta = rng.pick([1, 1.5, 2, 3, 4, 5, 6, 9]), fmx = rng.pick([2, 2.5, 3, 4, 5, 6, 10, 15]), B = 2 * fmx * (beta + 1);
                    return mk(R`An FM signal has a Carson bandwidth of ${fmt(B)} kHz and its highest audio frequency is ${fmt(fmx)} kHz. What is its modulation index \(\beta = \Delta f / f_m\)?`, A(beta, ''),
                        R`\(\Delta f = \dfrac{${tn(B)}}{2} - ${tn(fmx)} = ${tn(beta * fmx)}\) kHz, so \(\beta = \dfrac{${tn(beta * fmx)}}{${tn(fmx)}} = ${tn(beta)}\).`, { t: 'crev', B, fmx, want: 'beta' });
                },
            },
            {
                id: 'fm-band-fit', name: 'Fitting stations into a band', level: 3,
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const k = rng.int(2, 8), n = Math.floor(99 / k) + 1;
                        return mk(R`To avoid interference, a city’s FM stations must be at least ${k} channels apart (${k} × 200 kHz = ${fmt(k * 0.2)} MHz). What is the greatest number of FM stations the city can have between 88.1 and 107.9 MHz?`, A(n, 'stations'),
                            R`Start at 88.1 and step ${fmt(k * 0.2)} MHz: there are 99 channel steps in the band, and \(\lfloor 99/${k} \rfloor = ${Math.floor(99 / k)}\) jumps fit, so \(${Math.floor(99 / k)} + 1 = ${n}\) stations.`, { t: 'fit', k });
                    }
                    if (t === 1) {
                        const df = rng.pick([2.5, 3, 4, 5]), fmx = rng.pick([2.5, 3, 3.5]), g = rng.pick([1.5, 2, 3, 4, 5]), ch = 2 * (df + fmx) + g;
                        const W = rng.pick([250, 300, 400, 500, 600, 750, 1000]), n = Math.floor(W / ch + 1e-9), lo = rng.pick([150, 151, 154, 450, 451, 460, 462]);
                        return mk(R`A radio band from ${lo.toFixed(3)} MHz to ${(lo + W / 1000).toFixed(3)} MHz is split into FM channels. Each signal has a peak deviation of ${fmt(df)} kHz and audio up to ${fmt(fmx)} kHz, and each channel needs an extra ${fmt(g)} kHz gap. How many complete channels fit?`, A(n, 'channels'),
                            R`Carson: \(2(${tn(df)} + ${tn(fmx)}) = ${tn(2 * (df + fmx))}\) kHz, plus the gap: ${fmt(ch)} kHz per channel. The band is ${fmt(W)} kHz wide: \(${tn(W)} \div ${tn(ch)} \approx ${tn(CA.round(W / ch, 2))}\), so ${n} channels.`, { t: 'fit2', W, df, fmx, g });
                    }
                    const top = rng.pick([[53, 'the top of the L−R stereo signal'], [58, 'the top of the RDS signal'], [15, 'the top of the mono audio']]), df = rng.pick([60, 65, 70, 75]);
                    const B = 2 * (df + top[0]);
                    return mk(R`A stereo FM station modulates its carrier with a combined signal whose highest frequency is ${top[0]} kHz (${top[1]}). With a peak deviation of ${df} kHz, what does Carson’s rule give for its bandwidth, in kHz?`, A(B, 'kHz'),
                        R`\(B \approx 2(${df} + ${top[0]}) = ${B}\) kHz${B > 200 ? ', a bit more than one 200 kHz channel. That is one reason stations in the same area are not put on neighboring channels' : ''}.`, { t: 'carson', df, fmx: top[0] });
                },
            },
            {
                id: 'fm-range', name: 'Line-of-sight range', level: 3,
                gen(rng) {
                    const t = rng.int(0, 2), F_ = R`Use \(d \approx 3.57\sqrt{h}\) (d in km, h in m).`;
                    if (t === 0) {
                        const k = rng.int(5, 26), h = k * k;
                        return mk(R`An FM antenna is ${h} m above flat ground. How far away is its horizon, in km? ${F_}`, A(3.57 * k, 'km'), R`\(d \approx 3.57\sqrt{${h}} = 3.57\times ${k} = ${tn(3.57 * k)}\) km.`, { t: 'hz', h });
                    }
                    if (t === 1) {
                        const k1 = rng.int(8, 25), k2 = rng.int(2, 6), h1 = k1 * k1, h2 = k2 * k2;
                        return mk(R`An FM transmitting antenna is ${h1} m high and a rooftop receiving antenna is ${h2} m high. Over flat ground, about how far apart can they be and still see each other, in km? Use \(d \approx 3.57(\sqrt{h_1}+\sqrt{h_2})\).`, A(3.57 * (k1 + k2), 'km'),
                            R`\(3.57(\sqrt{${h1}} + \sqrt{${h2}}) = 3.57\times(${k1} + ${k2}) = 3.57\times ${k1 + k2} = ${tn(3.57 * (k1 + k2))}\) km.`, { t: 'hz2', h1, h2 });
                    }
                    const k = rng.int(6, 25), d = CA.round(3.57 * k, 2);
                    return mk(R`A station wants its horizon to be ${fmt(d)} km away over flat ground. How high must its antenna be, in meters? ${F_}`, A(k * k, 'm'),
                        R`\(\sqrt{h} = \dfrac{${tn(d)}}{3.57} = ${k}\), so \(h = ${k}^2 = ${k * k}\) m.`, { t: 'hzh', d });
                },
            },
        ],

        assignment: [
            ['fm-idea', 3], ['fm-swing', 3], ['fm-valid', 3], ['fm-wavelength', 3], ['fm-carson-basic', 3],
            ['fm-count', 3], ['fm-channel-num', 3], ['fm-carson-context', 3], ['fm-beta', 3], ['fm-clear', 3], ['fm-vs-am', 3], ['fm-quarter', 3], ['fm-stereo', 2],
            ['fm-carson-reverse', 4], ['fm-band-fit', 4], ['fm-range', 4],
        ],
    }));
})();
