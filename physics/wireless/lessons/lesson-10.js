/* Wireless Communications · Lesson 10: Bluetooth, NFC & Short-Range Wireless */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, WL = CA.wl;
    const { INK, ACCENT, DARK, FILL } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    /** 12345.5 → "12,345.5" (plain text). */
    const comma = x => { const [i, d] = String(x).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : ''); };
    /** A number for TeX: rounded, with {,} thousands separators. */
    const tn = (x, dp = 4) => comma(CA.round(x, dp)).replace(/,/g, '{,}');
    /** A number for plain text, rounded. */
    const pn = (x, dp = 4) => comma(CA.round(x, dp));
    /** Round to s significant figures. */
    const sig = (x, s = 3) => { if (x === 0) return 0; const p = Math.floor(Math.log10(Math.abs(x))) - s + 1; return CA.round(Math.round(x / 10 ** p) * 10 ** p, Math.max(0, -p)); };
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const cap1 = s => s[0].toUpperCase() + s.slice(1);
    /** CA.num, but big numbers are shown with thousands separators. */
    const N = (v, u = '') => CA.num(v, u, Math.abs(v) >= 10000 ? { show: CA.m(tn(v)) } : {});
    /** CA.wl.ans (relative tolerance), with thousands separators for big numbers. */
    const AW = (v, u = '', rel = 0.01) => WL.ans(v, u, rel, Math.abs(v) >= 10000 ? { show: CA.m(tn(v)) } : {});
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Diego', 'Hana', 'Noah', 'Lena', 'Malik', 'Sofia', 'Theo', 'Grace', 'Jamal'];
    const C_CM_NS = 30;            // radio travels 30 cm in 1 ns (c = 3 × 10⁸ m/s)

    // ── Figures ──────────────────────────────────────────────────────────
    /** The 2.4 GHz ISM band: Bluetooth's range, Wi-Fi channels 1/6/11 and the three BLE advertising channels. */
    function ismBand() {
        return WL.spectrum([
            { f0: 2402, f1: 2422, label: 'Wi-Fi 1', fill: '#c3dafe', h: 26 },
            { f0: 2427, f1: 2447, label: 'Wi-Fi 6', fill: '#c3dafe', h: 26 },
            { f0: 2452, f1: 2472, label: 'Wi-Fi 11', fill: '#c3dafe', h: 26 },
            { f0: 2401, f1: 2403, fill: '#e8590c', h: 12, lift: 28 },
            { f0: 2425, f1: 2427, fill: '#e8590c', h: 12, lift: 28 },
            { f0: 2479, f1: 2481, fill: '#e8590c', h: 12, lift: 28 },
        ], { min: 2400, max: 2484, unit: 'MHz', ticks: [2402, 2426, 2450, 2480], w: 300, h: 110, label: 'the 2.4 GHz band' })
            .replace('</svg>', F.text(150, 12, 'orange = BLE advertising channels 37, 38, 39', { size: 10, fill: ACCENT }) + '</svg>');
    }

    /** Time–frequency picture of hopping: one hop per 625 µs slot; hops inside the Wi-Fi band are marked as lost. */
    function hopFig() {
        const seq = [12, 57, 33, 70, 5, 44, 21, 66, 38, 9, 51, 27, 74, 16, 60, 3];
        const wifi = [25, 45];                         // Wi-Fi channel 6 covers Bluetooth channels 25–45 (2427–2447 MHz)
        const x0 = 36, x1 = 290, y0 = 14, y1 = 150, W = (x1 - x0) / seq.length, Y = ch => y1 - (y1 - y0) * ch / 78;
        let body = F.rect(x0, Y(wifi[1]), x1 - x0, Y(wifi[0]) - Y(wifi[1]), { fill: '#c3dafe', stroke: 'none' });
        body += F.text(x1 - 2, Y(wifi[1]) + 11, 'Wi-Fi busy here', { anchor: 'end', size: 10, fill: '#2b4c9b' });
        body += F.line(x0, y1, x1, y1, { stroke: INK }) + F.line(x0, y0 - 4, x0, y1, { stroke: INK });
        seq.forEach((ch, i) => {
            const hit = ch >= wifi[0] && ch <= wifi[1];
            body += F.rect(x0 + i * W + 2, Y(ch) - 3, W - 4, 6, { fill: hit ? ACCENT : DARK, stroke: 'none' });
            if (hit) body += F.text(x0 + i * W + W / 2, Y(ch) - 6, '✗', { size: 10, fill: ACCENT });
        });
        [0, 39, 78].forEach(ch => { body += F.text(x0 - 4, Y(ch) + 4, String(ch), { anchor: 'end', size: 9 }); });
        body += F.text(10, (y0 + y1) / 2, 'channel', { size: 10, fill: '#4a5568' }).replace('<text', `<text transform="rotate(-90 10 ${(y0 + y1) / 2})"`);
        body += F.text((x0 + x1) / 2, y1 + 16, 'time → (one hop every 625 µs)', { size: 10, fill: '#4a5568' });
        return F.svg(300, 172, body, { label: 'frequency hopping' });
    }

    /** NFC: two coils coupled by the reader's magnetic field. */
    function coilFig() {
        let body = '';
        const coil = (x, lab) => {
            let s = F.rect(x, 40, 70, 90, { fill: FILL, stroke: INK, width: 1.4 });
            for (let k = 0; k < 4; k++) s += F.rect(x + 8 + k * 4, 50 + k * 4, 54 - k * 8, 70 - k * 8, { stroke: DARK, width: 1.4 });
            return s + F.text(x + 35, 148, lab, { size: 11 });
        };
        body += coil(30, 'reader coil') + coil(190, 'card coil');
        [18, 32, 46].forEach(d => { body += F.path(`M100 ${85 - d / 2} C 140 ${85 - d * 1.6}, 150 ${85 - d * 1.6}, 190 ${85 - d / 2}`, { stroke: ACCENT, width: 1.3, dash: '4 3' }); });
        [18, 32, 46].forEach(d => { body += F.path(`M100 ${85 + d / 2} C 140 ${85 + d * 1.6}, 150 ${85 + d * 1.6}, 190 ${85 + d / 2}`, { stroke: ACCENT, width: 1.3, dash: '4 3' }); });
        body += F.text(145, 20, 'magnetic field (13.56 MHz)', { size: 10, fill: ACCENT });
        body += F.text(145, 168, 'gap: about 4 cm', { size: 10, fill: '#4a5568' });
        return F.svg(290, 176, body, { label: 'NFC inductive coupling' });
    }

    /** Current drawn by a sleepy radio: short bursts at I_on, sleep in between. */
    function dutyFig(opt = {}) {
        const on = opt.on || '8 mA', sleep = opt.sleep || '≈ 0', tau = opt.tau || 'awake', T = opt.T || 'one cycle', n = 3;
        const x0 = 36, x1 = 290, yb = 110, yt = 34, P = (x1 - x0) / n, w = Math.max(8, P * (opt.frac || 0.08));
        let d = `M${x0} ${yb - 4}`;
        for (let k = 0; k < n; k++) { const xs = x0 + k * P + 14; d += ` L${xs} ${yb - 4} L${xs} ${yt} L${xs + w} ${yt} L${xs + w} ${yb - 4}`; }
        d += ` L${x1} ${yb - 4}`;
        let body = F.line(x0, yb, x1, yb, { stroke: '#a0aec0', width: 1 }) + F.line(x0, 16, x0, yb, { stroke: '#a0aec0', width: 1 });
        body += F.path(d, { stroke: DARK, width: 2 });
        body += F.text(x0 + 14 + w + 4, yt + 4, on, { anchor: 'start', size: 10, fill: ACCENT });
        body += F.text(x0 + P * 0.62, yb - 10, `sleep ${sleep}`, { size: 10, fill: '#4a5568' });
        const xa = x0 + 14, xb = x0 + 14 + P;
        body += F.line(xa, yb + 14, xb, yb + 14, { stroke: ACCENT }) + F.line(xa, yb + 9, xa, yb + 19, { stroke: ACCENT }) + F.line(xb, yb + 9, xb, yb + 19, { stroke: ACCENT });
        body += F.text((xa + xb) / 2, yb + 28, T, { size: 10, fill: ACCENT });
        body += F.text(x0 + 14 + w + 4, yt + 18, tau, { anchor: 'start', size: 10, fill: '#4a5568' });
        body += F.text(x0 + 2, 12, 'current', { anchor: 'start', size: 10, fill: '#4a5568' }) + F.text(x1, yb + 44, 'time', { anchor: 'end', size: 10, fill: '#4a5568' });
        return F.svg(300, 160, body, { label: 'duty cycle' });
    }

    /** UWB ranging: a pulse goes to the tag and comes back. */
    function uwbFig(dLabel = 'd') {
        let body = F.rect(20, 50, 34, 60, { fill: FILL, stroke: INK }) + F.text(37, 125, 'phone', { size: 11 });
        body += F.circle(256, 80, 16, { fill: '#fbd38d', stroke: INK }) + F.text(256, 125, 'tag', { size: 11 });
        body += F.line(60, 66, 234, 66, { stroke: ACCENT, width: 1.6 }) + F.poly([[234, 66], [226, 62], [226, 70]], { fill: ACCENT, stroke: ACCENT });
        body += F.line(234, 94, 60, 94, { stroke: DARK, width: 1.6 }) + F.poly([[60, 94], [68, 90], [68, 98]], { fill: DARK, stroke: DARK });
        body += F.text(147, 58, 'pulse out', { size: 10, fill: ACCENT }) + F.text(147, 110, 'reply back', { size: 10, fill: DARK });
        body += F.line(37, 145, 256, 145, { stroke: INK }) + F.line(37, 140, 37, 150) + F.line(256, 140, 256, 150) + F.text(147, 140, dLabel, { size: 12 });
        return F.svg(290, 156, body, { label: 'UWB time of flight' });
    }

    /** A small mesh network: a hub and devices that relay for each other. */
    function meshFig() {
        const nodes = [[40, 90, 'hub'], [110, 40, 'bulb'], [120, 130, 'plug'], [190, 80, 'lock'], [260, 40, 'sensor'], [255, 135, 'blinds']];
        const links = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [1, 2], [4, 5]];
        let body = '';
        links.forEach(([a, b]) => { body += F.line(nodes[a][0], nodes[a][1], nodes[b][0], nodes[b][1], { stroke: '#a0aec0', width: 1.4, dash: '4 3' }); });
        nodes.forEach(([x, y, t], i) => { body += F.circle(x, y, 14, { fill: i ? '#c6f6d5' : '#fbd38d', stroke: INK }) + F.text(x, y + 28, t, { size: 10 }); });
        return F.svg(300, 172, body, { label: 'mesh network' });
    }

    /** Bluetooth band with one or more Wi-Fi blocks marked. */
    function wifiOverlap(blocks) {
        return WL.spectrum([{ f0: 2402, f1: 2480, label: 'Bluetooth: 79 channels', fill: '#e2e8f0', h: 22 },
            ...blocks.map(([a, b]) => ({ f0: a, f1: b, label: 'Wi-Fi', fill: '#c3dafe', h: 22, lift: 26 }))],
        { min: 2400, max: 2484, unit: 'MHz', ticks: [2402, ...blocks.flat(), 2480].filter((t, i, a) => a.indexOf(t) === i).sort((x, y) => x - y), w: 300, h: 112 });
    }

    // ── Question pools (multiple choice) ─────────────────────────────────
    const FACTS = [
        { q: 'Which radio band does Bluetooth use?', a: 'The 2.4 GHz ISM band (about 2400–2483.5 MHz)', w: ['The FM broadcast band, 88–108 MHz', 'Only the 5 GHz band', '13.56 MHz, the same as NFC'], sol: 'Bluetooth shares the license-free 2.4 GHz ISM band with Wi-Fi and microwave ovens; its channels run from 2402 to 2480 MHz.' },
        { q: 'How many channels does Bluetooth Classic hop among?', a: '79 channels, each 1 MHz wide', w: ['40 channels, each 2 MHz wide', '3 channels', '11 channels, each 20 MHz wide'], sol: 'Classic Bluetooth uses 79 channels of 1 MHz from 2402 to 2480 MHz. (40 × 2 MHz is Bluetooth Low Energy; 11 is the number of US Wi-Fi channels.)' },
        { q: 'How many channels does Bluetooth Low Energy (BLE) use?', a: '40 channels, 2 MHz apart', w: ['79 channels, 1 MHz apart', 'Just 1 channel, to save power', '1600 channels'], sol: 'BLE has 40 channels spaced 2 MHz apart: 37 for data and 3 for advertising.' },
        { q: 'How many BLE channels are used for advertising (announcing “I am here”)?', a: '3', w: ['1', '40', '79'], sol: 'BLE advertises on 3 channels (37, 38 and 39 at 2402, 2426 and 2480 MHz), placed away from the middles of Wi-Fi channels 1, 6 and 11.' },
        { q: 'About how many times per second does a Bluetooth Classic connection change channel?', a: 'About 1600 times', w: ['About 16 times', 'About once a second', 'Never — it picks one channel and stays'], sol: 'Classic Bluetooth hops about 1600 times a second: one hop per 625 µs time slot.' },
        { q: 'How long is one Bluetooth Classic time slot?', a: '625 µs', w: ['625 ms', '1 second', '625 ns'], sol: 'One second divided into 1600 slots: 1 ÷ 1600 s = 0.000625 s = 625 µs.' },
        { q: 'What frequency does NFC (tap-to-pay, phone tags) use?', a: '13.56 MHz', w: ['2.4 GHz', '1575.42 MHz', '88.1 MHz'], sol: 'NFC works at 13.56 MHz — the same band as many transit cards and library tags. 1575.42 MHz is GPS L1.' },
        { q: 'What is the typical working distance of NFC?', a: 'About 4 cm (a few centimeters)', w: ['About 10 m', 'About 100 m', 'About 1 km'], sol: 'NFC is designed for a deliberate tap: it works at a few centimeters, typically up to about 4 cm.' },
        { q: 'Where does a passive RFID tag (like a library-book tag) get its power?', a: 'From the reader’s radio or magnetic field', w: ['From a tiny battery inside', 'From a solar cell', 'From the heat of your hand'], sol: 'A passive tag has no battery. The reader’s field induces a small current in the tag’s antenna, which powers its chip just long enough to answer.' },
        { q: 'Which Bluetooth power class is typically rated for about 100 m?', a: 'Class 1 (100 mW)', w: ['Class 2 (2.5 mW)', 'Class 3 (1 mW)', 'All classes reach the same distance'], sol: 'More transmit power means more range: Class 1 is 100 mW and about 100 m; Class 2 about 10 m; Class 3 about 1 m (typical values).' },
        { q: 'Most phones and earbuds use which Bluetooth power class, with a typical range of about 10 m?', a: 'Class 2 (2.5 mW)', w: ['Class 1 (100 mW)', 'Class 3 (1 mW)', 'Class 7 (1 W)'], sol: 'Class 2 (2.5 mW, about 10 m) is the usual choice for battery devices: enough for a room, small drain on the battery.' },
        { q: 'How does Bluetooth Low Energy make a coin battery last for months?', a: 'The radio sleeps almost all the time and wakes briefly to send short packets', w: ['It transmits at higher power so it can finish sooner', 'It uses a bigger antenna that needs no energy', 'It stays connected at full power but at a lower frequency'], sol: 'BLE saves energy with a tiny duty cycle: a few milliseconds awake, then sleep at microamps.' },
        { q: 'Which radio is best at measuring the distance to a lost key fob to within about 10 cm?', a: 'Ultra-wideband (UWB)', w: ['Bluetooth Classic signal strength', 'AM radio', 'Passive LF RFID'], sol: 'UWB sends extremely short pulses, so it can time how long a pulse takes to travel — precise distance, not just “strong” or “weak”.' },
        { q: 'Where does the name “Bluetooth” come from?', a: 'Harald “Bluetooth”, a 10th-century Danish king who united tribes', w: ['Radio waves at 2.4 GHz are blue', 'The blue LED on the first headset', 'The inventor’s favorite color'], sol: 'Harald Bluetooth united Danish tribes, as the standard unites devices. The logo joins his initials in Nordic runes. Radio waves have no color at all.' },
        { q: 'Bluetooth and Wi-Fi both use the 2.4 GHz band. Which is true?', a: 'They can work side by side; Bluetooth hops and can skip channels Wi-Fi is using', w: ['Only one can be switched on at a time', 'Bluetooth uses sound waves, so they never meet', 'Wi-Fi uses light, so they never meet'], sol: 'Both are radio. Bluetooth’s frequency hopping (and adaptive hopping, which avoids busy channels) lets them share the band.' },
        { q: 'In a Bluetooth connection between a phone and a smartwatch, the phone usually acts as the…', a: 'central (it starts and manages the connection)', w: ['peripheral (it waits to be found)', 'repeater', 'antenna'], sol: 'The central (usually the phone) scans and connects; the peripheral (watch, earbuds, sensor) advertises and waits.' },
        { q: 'What is the highest raw data rate of Bluetooth Classic with Enhanced Data Rate (EDR)?', a: '3 Mbps', w: ['3 Gbps', '300 Mbps', '3 kbps'], sol: 'Classic Basic Rate is 1 Mbps; EDR gives 2 or 3 Mbps. Real file-transfer speeds are lower because of overhead.' },
        { q: 'What happens when you “pair” two Bluetooth devices?', a: 'They exchange security keys once, so later they recognize each other and encrypt the link', w: ['Their antennas are tuned to exactly the same length', 'They agree to stop hopping and stay on one channel forever', 'They connect to the internet to swap phone numbers'], sol: 'Pairing creates shared keys; “bonded” devices store them and reconnect automatically and securely.' },
        { q: 'A vet scans a lost dog and reads its ID number. What is under the dog’s skin?', a: 'A passive low-frequency RFID chip read from a few centimeters', w: ['A GPS tracker that reports the dog’s location', 'A Bluetooth Class 1 beacon', 'A tiny Wi-Fi router'], sol: 'Pet microchips are passive RFID tags (about 134 kHz). They have no battery and only answer when a scanner is held close.' },
        { q: 'Which BLE data rates exist (the “PHYs” added up to Bluetooth 5)?', a: '1 Mbps and 2 Mbps, plus slower long-range coded modes', w: ['Only 3 Mbps', '1 Gbps and 2 Gbps', '56 kbps only'], sol: 'BLE has a 1 Mbps PHY, a 2 Mbps PHY (Bluetooth 5) and coded PHYs (500 and 125 kbps) that trade speed for range.' },
        { q: 'Which statement about NFC is correct?', a: 'A phone can act like a contactless card, read tags, or swap data with another phone', w: ['NFC needs a Wi-Fi network to work', 'NFC reaches across a room like Bluetooth', 'NFC uses the GPS satellites'], sol: 'NFC has three modes: card emulation (tap-to-pay), reader/writer (reading a tag) and peer-to-peer.' },
    ];

    const DEEP = [
        { q: 'Why is NFC’s very short range a <em>security</em> feature for tap-to-pay?', a: 'An eavesdropper would have to be within a few centimeters, and you must deliberately tap', w: ['Short-range signals carry data faster, so it is harder to copy', 'Short-range signals cannot carry numbers like card details', 'It isn’t: range has nothing to do with security'], sol: 'Most attacks need the attacker close to you. Tap-to-pay also uses one-time codes (tokens) instead of your real card number.' },
        { q: 'How does an NFC reader pass energy and data to a card with no battery?', a: 'Its coil makes a changing magnetic field that induces a current in the card’s coil, like a transformer', w: ['It bounces radio waves off the ionosphere', 'It sends ultrasound pulses', 'It shines infrared light onto a solar cell'], sol: 'This is inductive coupling: two coils sharing a changing magnetic field, just like the two windings of a transformer.' },
        { q: 'NFC’s wavelength at 13.56 MHz is about 22 m, but the coils are only a few cm. What does that mean?', a: 'The coils work in the near field (magnetic coupling) and hardly radiate waves that travel far', w: ['NFC signals travel 22 m', 'The coils must be 22 m long to work', 'The signal is too weak to be radio'], sol: 'An antenna much smaller than the wavelength is a poor radiator. NFC uses that on purpose: the field stays close and fades very fast with distance.' },
        { q: 'An electronic toll tag is read as a car passes at highway speed, a few meters from the reader. Which kind of RFID fits?', a: 'UHF RFID (around 900 MHz), which reads from several meters', w: ['NFC at 13.56 MHz, which needs a 4 cm tap', 'Low-frequency 125 kHz pet-chip style tags', 'GPS'], sol: 'UHF tags (902–928 MHz in the US) are read at meters; LF and HF tags need to be very close.' },
        { q: 'What is the difference between an active and a passive RFID tag?', a: 'An active tag has its own battery and can be read much farther away', w: ['A passive tag transmits more strongly than an active one', 'An active tag needs no reader at all', 'There is no difference; the names are marketing'], sol: 'Passive tags borrow energy from the reader (short range, cheap, last forever); active tags carry a battery (long range, cost more).' },
        { q: 'How does a passive UHF RFID tag “answer” the reader?', a: 'It changes how much of the reader’s signal it reflects back (backscatter)', w: ['It turns on its own powerful transmitter', 'It sends a sound the reader hears', 'It glows so a camera can read it'], sol: 'Backscatter: the tag switches its antenna between reflecting and absorbing, so the reader sees its own signal come back carrying the tag’s bits.' },
        { q: 'Zigbee, Thread and Z-Wave are “mesh” networks. What is the main benefit?', a: 'Devices relay messages for each other, so coverage grows and messages can route around a failed device', w: ['Every device must be within range of the hub', 'Mesh networks are always faster than Wi-Fi', 'Mesh networks use visible light'], sol: 'In a mesh, a message can hop lamp → plug → hub. Adding devices adds paths.' },
        { q: 'Why do battery-powered door sensors use Zigbee or Thread rather than Wi-Fi?', a: 'They send tiny messages and need very low power so batteries last for years', w: ['Zigbee and Thread are faster for streaming video', 'Wi-Fi cannot carry an open/closed message', 'Zigbee does not use radio waves'], sol: 'Low-power IEEE 802.15.4 radios (250 kbps) sleep most of the time; Wi-Fi is fast but power-hungry.' },
        { q: 'Z-Wave in the US works near 908 MHz instead of 2.4 GHz. What is one advantage?', a: 'The band is less crowded and lower frequencies pass through walls more easily', w: ['Lower frequencies carry far more data', '908 MHz waves travel faster than 2.4 GHz waves', 'It allows streaming high-definition video'], sol: 'Sub-GHz signals avoid the busy 2.4 GHz band (Wi-Fi, Bluetooth, microwaves) and go through walls better. All radio waves travel at the same speed.' },
        { q: 'Why can UWB measure distance far more precisely than Bluetooth signal strength?', a: 'Its pulses last about a nanosecond, so arrival times can be measured very precisely', w: ['UWB is louder, so it is easier to hear', 'UWB waves travel slower, so they are easier to time', 'UWB uses sound, which is slower than radio'], sol: 'Signal strength changes with walls, bodies and angle. A sharp pulse lets you time the trip: 1 ns of travel is 30 cm.' },
        { q: 'Why might wireless earbuds lag a little behind a video?', a: 'Audio is compressed, sent in packets and buffered in case packets are lost, which adds delay', w: ['Radio waves take a long time to travel 1 m', 'Sound travels faster in a radio wave than in air', 'Bluetooth sends the sound as an analog AM signal'], sol: 'Light-speed travel across a room takes nanoseconds. The delay (often 100–300 ms on Classic links) comes from encoding, packets and buffering.' },
        { q: 'Why does Bluetooth hop between channels instead of staying on one?', a: 'Interference on one channel spoils only a few short slots, and lost packets are resent on other channels', w: ['Hopping makes the signal travel farther', 'Hopping recharges the battery', 'Hopping lets it skip the speed of light limit'], sol: 'A microwave oven or Wi-Fi network might block some channels, but the link keeps moving and only a small fraction of slots are hit.' },
        { q: 'What does adaptive frequency hopping (AFH) do?', a: 'It notices channels that keep failing (for example, used by Wi-Fi) and removes them from the hop list', w: ['It raises the power on busy channels to drown out Wi-Fi', 'It switches Bluetooth to the 5 GHz band', 'It stops hopping when there is interference'], sol: 'With AFH the devices hop only among good channels (at least 20 must remain), so they avoid a nearby Wi-Fi network.' },
        { q: 'A contactless transit card has no battery. Where does its power come from when you tap?', a: 'The gate’s magnetic field induces a current in a coil inside the card', w: ['A battery hidden in the plastic', 'Static electricity from your pocket', 'A solar cell charged by room light'], sol: 'Like all passive 13.56 MHz cards, it is powered by induction from the reader for the fraction of a second the tap lasts.' },
        { q: 'Why must a pet-chip scanner be held right next to the animal?', a: 'The passive chip gets its power only from the scanner’s field, which weakens very quickly with distance', w: ['The chip only works when the pet is asleep', 'Fur blocks GPS signals', 'The chip transmits once a day'], sol: 'Near-field magnetic coupling falls off steeply with distance, so the chip only has enough power when the scanner is a few centimeters away.' },
        { q: 'Thread is used by many Matter smart-home devices. Which describes it?', a: 'A low-power mesh network that gives each device an internet-style (IP) address', w: ['A cellular network run by phone companies', 'A long-range satellite link', 'A wired network using the home’s electrical wiring only'], sol: 'Thread runs on 2.4 GHz IEEE 802.15.4 radios, like Zigbee, but speaks IPv6 — so devices can be reached like small computers.' },
    ];

    const SCENES = [
        { s: 'Streaming music from a phone to wireless earbuds', a: 'Bluetooth', w: ['NFC', 'Passive RFID', 'GPS'], why: 'A continuous audio stream across a few meters on small batteries is exactly what Bluetooth audio is built for.' },
        { s: 'Paying at a store checkout by holding a phone against the card reader', a: 'NFC', w: ['Bluetooth Class 1', 'Wi-Fi', 'UHF RFID'], why: 'NFC’s few-centimeter range makes the payment a deliberate tap.' },
        { s: 'Counting every carton on a pallet as it rolls through a warehouse door, with battery-free labels', a: 'UHF RFID', w: ['NFC', 'Bluetooth Classic', 'UWB'], why: 'Cheap passive UHF tags can be read by the dozen from a few meters away.' },
        { s: 'A fitness band that sends heart-rate readings to a phone and runs for months on a small battery', a: 'Bluetooth Low Energy', w: ['Wi-Fi', 'NFC', 'Passive RFID'], why: 'BLE sends small bursts of data and sleeps the rest of the time.' },
        { s: 'Showing an arrow that points to your lost keys and says “1.2 m away”', a: 'UWB', w: ['NFC', 'Bluetooth Classic audio', 'AM radio'], why: 'UWB measures the time of flight of nanosecond pulses, giving distance (and direction) to about 10 cm.' },
        { s: 'Dozens of battery-powered door and motion sensors around a house that relay messages for each other', a: 'Zigbee or Thread (mesh)', w: ['NFC', 'Wi-Fi 7', 'UHF RFID'], why: 'Low-power mesh networks are made for many small, sleepy devices.' },
        { s: 'Streaming 4K video from a laptop to a TV in another room', a: 'Wi-Fi', w: ['Bluetooth Low Energy', 'NFC', 'Zigbee'], why: '4K video needs tens of Mbps — far beyond Bluetooth, NFC or Zigbee.' },
        { s: 'A car that unlocks as you walk up, and checks exactly how far away the phone in your pocket is to block “relay” thieves', a: 'UWB', w: ['NFC', 'FM radio', 'Passive LF RFID'], why: 'UWB’s time-of-flight distance cannot be faked by simply relaying a signal from farther away (a relay only adds delay).' },
        { s: 'Identifying a lost cat at an animal shelter', a: 'Passive RFID microchip', w: ['GPS tracker', 'Wi-Fi', 'Bluetooth Class 1'], why: 'A battery-free chip under the skin lasts a lifetime and is read by holding a scanner close.' },
        { s: 'A library self-checkout that reads a whole stack of books at once', a: 'HF RFID tags (13.56 MHz)', w: ['UWB', 'Cellular 5G', 'Bluetooth audio'], why: 'Libraries tag books with passive 13.56 MHz labels read from a short distance.' },
        { s: 'Paying a highway toll automatically while driving past at full speed', a: 'UHF RFID toll tag', w: ['NFC tap', 'Bluetooth pairing', 'A QR code'], why: 'UHF tags are read from meters away in a fraction of a second.' },
        { s: 'Sharing a Wi-Fi password by touching your phone to a sticker on the router', a: 'NFC', w: ['UWB', 'Z-Wave', 'GPS'], why: 'An NFC tag (sticker) holds a little data and is read with a tap.' },
        { s: 'A wireless game controller for a console across the living room', a: 'Bluetooth', w: ['NFC', 'Passive RFID', 'GPS'], why: 'Low-latency two-way data at a few meters is a classic Bluetooth job.' },
        { s: 'A museum beacon that makes your phone show information when you are near an exhibit', a: 'Bluetooth Low Energy beacon', w: ['NFC', 'Wi-Fi 7', 'UHF RFID'], why: 'BLE beacons advertise a short ID every fraction of a second for years on a coin cell.' },
        { s: 'Entering the subway by tapping a contactless card on the gate', a: 'NFC / HF RFID (13.56 MHz)', w: ['UWB', 'Bluetooth Class 1', 'Wi-Fi'], why: 'Transit cards are passive 13.56 MHz cards — the same technology as NFC.' },
        { s: 'A smart-door-lock network that should go through walls well on a quieter band than 2.4 GHz', a: 'Z-Wave (sub-GHz mesh)', w: ['UWB', 'NFC', 'Bluetooth Classic'], why: 'Z-Wave works near 900 MHz (908 MHz in the US), away from crowded 2.4 GHz.' },
    ];

    const pool = list => rng => { const it = rng.pick(list); return mk(it.q, CA.mc(rng, it.a, it.w), it.sol, { kind: 'pool', a: it.a }); };

    // ── Lesson ───────────────────────────────────────────────────────────
    CA.register({
        id: 10,

        tutorial: [
            {
                h: 'A family of short-range radios',
                html: R`
                <p>Your phone is not one radio — it is about half a dozen. Besides cellular and Wi-Fi, it has
                   <strong>Bluetooth</strong> for earbuds and watches, <strong>NFC</strong> for tap-to-pay, often
                   <strong>UWB</strong> for finding things, and it can talk to tags and smart-home gadgets. These are
                   <strong>short-range</strong> radios: they reach centimeters to tens of meters, not kilometers.</p>
                <p>Why build a radio that <em>doesn’t</em> reach far? Three good reasons:</p>
                <ul>
                    <li><strong>Battery.</strong> Transmit power costs energy. An earbud with a 50 mAh battery cannot afford a cell-tower-strength signal.</li>
                    <li><strong>Sharing.</strong> A weak signal does not disturb the neighbors, so millions of devices can use the same free band.</li>
                    <li><strong>Privacy and intent.</strong> If a payment only works within 4 cm, nobody across the room can trigger it.</li>
                </ul>
                <table>
                    <tr><th>Radio</th><th>Frequency</th><th>Typical range</th><th>Used for</th></tr>
                    <tr><td>Bluetooth Classic</td><td>2.4 GHz</td><td>about 10 m</td><td>audio, controllers</td></tr>
                    <tr><td>Bluetooth Low Energy</td><td>2.4 GHz</td><td>about 10–50 m</td><td>watches, trackers, sensors</td></tr>
                    <tr><td>NFC</td><td>13.56 MHz</td><td>about 4 cm</td><td>tap-to-pay, tags, transit cards</td></tr>
                    <tr><td>RFID (passive)</td><td>125 kHz – 960 MHz</td><td>cm to several m</td><td>pets, books, toll tags, stock</td></tr>
                    <tr><td>Zigbee / Thread / Z-Wave</td><td>2.4 GHz / 900 MHz</td><td>about 10–30 m per hop (mesh)</td><td>smart home</td></tr>
                    <tr><td>UWB</td><td>about 6–9 GHz</td><td>about 10–50 m</td><td>finding, digital car keys</td></tr>
                </table>
                <div class="ca-key"><strong>Key idea.</strong> Every short-range radio is a trade-off between <em>range</em>,
                   <em>speed</em> and <em>power</em>. You can pick two — almost never all three.</div>`,
            },
            {
                h: 'Bluetooth channels in the 2.4 GHz band',
                html: R`
                <p>Bluetooth lives in the <strong>2.4 GHz ISM band</strong> (Industrial, Scientific and Medical):
                   about 2400 to 2483.5 MHz, a band anyone may use without a license — which is why Wi-Fi and microwave ovens are there too.</p>
                <p><strong>Bluetooth Classic</strong> (the kind in most headphones) cuts its part of the band into
                   <strong>79 channels, each 1 MHz wide</strong>, numbered 0 to 78:</p>
                <div class="ca-formula">\[ f_{\text{Classic}} = 2402 + k\ \text{MHz}, \qquad k = 0, 1, \dots, 78 \]</div>
                <p>So channel 0 is at 2402 MHz and channel 78 at 2480 MHz. <strong>Bluetooth Low Energy</strong> (BLE)
                   uses <strong>40 channels, 2 MHz apart</strong> — RF channels 0 to 39 at \(f = 2402 + 2k\) MHz. Three of
                   them are <strong>advertising channels</strong> (numbered 37, 38 and 39, at 2402, 2426 and 2480 MHz) where devices
                   shout “I’m here!” to be found. The other 37 carry data once a connection is made.</p>
                ${F.row(ismBand())}
                <p>Look where the advertising channels sit: at the edges and in the gaps between the three most
                   popular Wi-Fi channels (1, 6 and 11). That was done on purpose, so a busy Wi-Fi network rarely drowns them out.</p>
                <div class="ca-warn"><strong>Count carefully.</strong> From 2402 to 2480 MHz in 1 MHz steps is
                   \(2480 - 2402 + 1 = 79\) channels — remember the \(+1\), just like counting fence posts.</div>`,
            },
            {
                h: 'Frequency hopping: dodging interference',
                html: R`
                <p>Imagine having a conversation in a crowded cafeteria by switching tables 1600 times a second.
                   If one table is noisy, you lose only one word — and you say it again at the next table. That is
                   <strong>frequency hopping</strong>.</p>
                <p>A Classic Bluetooth link divides time into <strong>slots of 625 µs</strong> and jumps to a new channel in a
                   pseudo-random order (both devices know the pattern) at most once per slot:</p>
                <div class="ca-formula">\[ \frac{1\ \text{s}}{1600\ \text{hops}} = 0.000625\ \text{s} = 625\ \mu\text{s per slot} \]</div>
                ${F.row(F.cap(hopFig(), 'Wi-Fi channel 6 covers 21 of the 79 channels: hops landing there are lost and resent'))}
                <p>A Wi-Fi network on a 20 MHz channel covers about 20 of the 79 Bluetooth channels. With random hopping,
                   only about a quarter of the hops land on them — and newer Bluetooth does better still with
                   <strong>adaptive frequency hopping (AFH)</strong>: the devices notice which channels keep failing and
                   leave them out of the pattern (the rules require keeping at least 20 channels).</p>
                <div class="ca-tip"><strong>A bit of history.</strong> In 1942, actress Hedy Lamarr and composer George Antheil
                   patented a frequency-hopping system to stop enemies jamming radio-guided torpedoes. The idea now lives in
                   Bluetooth.</div>
                <div class="ca-key"><strong>Key idea.</strong> Hops in a time \(t\): \(\text{hops} = 1600 \times t\). Time for
                   \(n\) slots: \(n \times 625\ \mu\text{s}\). Longer packets can use 3 or 5 slots before the next hop.</div>`,
            },
            {
                h: 'Pairing, roles and data rates',
                html: R`
                <p>Before two devices can talk, one must find the other. A <strong>peripheral</strong> (earbuds, a watch, a
                   heart-rate strap) <strong>advertises</strong>; a <strong>central</strong> (usually the phone) scans and
                   connects. (Older documents call these master and slave.) A Classic central can run a small network called a
                   <strong>piconet</strong> with up to 7 active devices.</p>
                <p><strong>Pairing</strong> happens once: the devices exchange secret keys (sometimes you confirm a 6-digit code).
                   Afterwards they are <strong>bonded</strong> — they recognize each other, reconnect automatically and
                   encrypt everything they send.</p>
                <table>
                    <tr><th>Mode</th><th>Raw data rate</th><th>Typical use</th></tr>
                    <tr><td>Classic Basic Rate (BR)</td><td>1 Mbps</td><td>older headsets</td></tr>
                    <tr><td>Classic Enhanced Data Rate (EDR)</td><td>2 or 3 Mbps</td><td>music streaming</td></tr>
                    <tr><td>BLE 1M / 2M</td><td>1 or 2 Mbps</td><td>sensors, watches, LE Audio</td></tr>
                    <tr><td>BLE Coded (long range)</td><td>125 or 500 kbps</td><td>long-range sensors</td></tr>
                </table>
                <p>The <em>raw</em> rate is the speed of the bits on the air. Headers, gaps, acknowledgments and resends mean
                   real file transfers are slower — an <strong>effective rate</strong> well under the raw rate.</p>
                <p><strong>Audio.</strong> Music is squeezed by a <em>codec</em> (SBC, AAC, aptX, LDAC, or LC3 in the newer LE Audio)
                   to a few hundred kbps. The earbuds keep a small buffer of packets so a lost packet can be resent without a gap.
                   That buffer is why audio can lag a video slightly — often 100–300 ms on Classic links. The radio waves
                   themselves cross the room in nanoseconds.</p>
                <div class="ca-formula">\[ \text{time} = \frac{\text{size in bits}}{\text{rate in bits per second}}, \qquad 1\ \text{MB} = 8\ \text{Mb}\ (\text{we use } 1\ \text{MB} = 1000\ \text{kB}) \]</div>`,
            },
            {
                h: 'Power classes and range',
                html: R`
                <p>Bluetooth devices come in <strong>power classes</strong>. The ranges are typical figures — walls, bodies and
                   the receiver matter too.</p>
                <table>
                    <tr><th>Class</th><th>Max power</th><th>In dBm</th><th>Typical range</th><th>Example</th></tr>
                    <tr><td>Class 1</td><td>100 mW</td><td>20 dBm</td><td>about 100 m</td><td>USB adapters, some speakers</td></tr>
                    <tr><td>Class 2</td><td>2.5 mW</td><td>about 4 dBm</td><td>about 10 m</td><td>phones, earbuds</td></tr>
                    <tr><td>Class 3</td><td>1 mW</td><td>0 dBm</td><td>about 1 m</td><td>tiny gadgets</td></tr>
                </table>
                <p>Recall from Lesson 8: \(P_{\text{dBm}} = 10\log_{10}\!\left(\frac{P}{1\ \text{mW}}\right)\), so 1 mW = 0 dBm,
                   10 mW = 10 dBm, 100 mW = 20 dBm.</p>
                <p>Why don’t earbuds just use Class 1? Range does not grow as fast as power. In open space the signal
                   spreads out by the inverse-square law, so to reach <strong>twice as far</strong> you need
                   <strong>four times the power</strong>:</p>
                <div class="ca-formula">\[ \frac{r_2}{r_1} = \sqrt{\frac{P_2}{P_1}} \qquad (\text{free space, same receiver}) \]</div>
                <div class="ca-warn"><strong>Power is not range.</strong> 40 times the power (Class 1 vs Class 2) gives only about
                   \(\sqrt{40}\approx 6\) times the free-space range. Real Class 1 devices reach farther than that partly because
                   they often have better antennas and receivers.</div>`,
            },
            {
                h: 'Battery life and duty cycle',
                html: R`
                <p>Battery capacity is measured in <strong>milliamp-hours (mAh)</strong>: a 200 mAh battery can supply 200 mA
                   for 1 hour, or 20 mA for 10 hours, or 2 mA for 100 hours.</p>
                <div class="ca-formula">\[ \text{battery life (h)} = \frac{\text{capacity (mAh)}}{\text{average current (mA)}} \]</div>
                <p>The trick of Bluetooth Low Energy is the <strong>duty cycle</strong> — the fraction of time the radio is awake.
                   A key-finder tag might wake for a few milliseconds, send a short advertising packet, and sleep for the rest of
                   the second, drawing only microamps.</p>
                ${F.row(dutyFig({ on: '6 mA (awake)', sleep: '≈ 0', tau: 'awake 1%', T: 'one cycle', frac: 0.06 }))}
                <div class="ca-formula">\[ I_{\text{avg}} = d \times I_{\text{awake}} + (1-d)\times I_{\text{sleep}} \]</div>
                <p><strong>Example.</strong> A tracker draws 6 mA while awake, is awake 1% of the time, and the sleep current is
                   tiny enough to ignore. Average: \(0.01 \times 6 = 0.06\) mA. A 225 mAh coin cell lasts
                   \(225 \div 0.06 = 3750\) hours \(\approx 156\) days — about 5 months, versus under 38 hours if the radio
                   stayed awake all the time!</p>
                <div class="ca-tip">Units first: convert µA to mA (1 mA = 1000 µA) and percent to a decimal (1% = 0.01) before
                   you multiply. To turn hours into days, divide by 24.</div>`,
            },
            {
                h: 'NFC and RFID: radios without batteries',
                html: R`
                <p><strong>NFC (Near Field Communication)</strong> works at <strong>13.56 MHz</strong> over about
                   <strong>4 cm</strong>. The reader’s coil carries an alternating current, which makes a changing magnetic field.
                   That field passes through the coil in the card or phone and <strong>induces</strong> a current — exactly how a
                   transformer works, but with air between the two coils. This is <strong>inductive coupling</strong>.</p>
                ${F.row(coilFig())}
                <p>The wavelength at 13.56 MHz is \(\lambda = \frac{3\times10^8}{13.56\times10^6}\approx 22\) m, far bigger than a
                   5 cm coil. Such a small antenna barely launches traveling waves at all; the field stays “near” and dies away
                   very quickly with distance. That is the point: NFC works when you tap and not otherwise.</p>
                <div class="ca-key"><strong>Short range is a security feature.</strong> A thief would need to be centimeters from
                   your card, and you have to deliberately tap. Tap-to-pay also sends a one-time code (a token), not your real
                   card number.</div>
                <p><strong>RFID (Radio-Frequency Identification)</strong> tags hold an ID number. A <strong>passive</strong> tag
                   has no battery: the reader’s field powers it for an instant, and the tag answers by changing how much of the
                   reader’s signal it reflects (<strong>backscatter</strong>). An <strong>active</strong> tag has a battery and reaches farther.</p>
                <table>
                    <tr><th>Band</th><th>Frequency</th><th>Read range</th><th>Examples</th></tr>
                    <tr><td>Low frequency (LF)</td><td>125–134 kHz</td><td>a few cm</td><td>pet microchips, building key fobs</td></tr>
                    <tr><td>High frequency (HF)</td><td>13.56 MHz</td><td>up to about 10 cm</td><td>NFC, transit cards, library books</td></tr>
                    <tr><td>Ultra-high frequency (UHF)</td><td>about 860–960 MHz</td><td>several meters</td><td>toll tags, shipping, store stock</td></tr>
                </table>`,
            },
            {
                h: 'Smart-home mesh radios and UWB',
                html: R`
                <p>Light switches, door sensors and thermostats send tiny messages and must run for years on batteries.
                   They use low-power radios that form a <strong>mesh</strong>: each mains-powered device can relay messages
                   for others, so the network reaches around the house and can route around a broken link.</p>
                ${F.row(meshFig())}
                <ul>
                    <li><strong>Zigbee</strong> — 2.4 GHz, built on the IEEE 802.15.4 radio standard, 250 kbps.</li>
                    <li><strong>Thread</strong> — the same kind of 802.15.4 radio, but every device gets an internet-style (IPv6) address;
                        used by many <strong>Matter</strong> smart-home products.</li>
                    <li><strong>Z-Wave</strong> — a sub-GHz mesh (908 MHz in the US), away from the crowded 2.4 GHz band and better through walls.</li>
                </ul>
                <p><strong>Ultra-wideband (UWB)</strong> works differently from everything else here. Instead of a steady carrier,
                   it sends extremely short pulses — about a nanosecond — spread over at least 500 MHz of spectrum (channels around
                   6.5 and 8 GHz). Because the pulses are so sharp, a receiver can <strong>time</strong> them precisely. The phone
                   sends a pulse, the tag replies, and the phone measures the <strong>round-trip time of flight</strong>:</p>
                ${F.row(uwbFig())}
                <div class="ca-formula">\[ d = \frac{c \times t_{\text{round trip}}}{2}, \qquad c = 30\ \text{cm per ns} \]</div>
                <p>Divide by 2 because the signal goes there <em>and back</em>. A 20 ns round trip means \(30 \times 20 \div 2 = 300\)
                   cm = 3 m. In real systems the tag waits a known reply time, which the phone subtracts first.</p>
                <div class="ca-warn">1 ns of timing error in the round trip is 15 cm of distance error. That is why UWB needs
                   such precise clocks — and why Bluetooth signal strength (which wobbles every time you turn around) can only say
                   “near” or “far”.</div>`,
            },
        ],

        summary: [
            { topic: 'Bluetooth', points: [
                '2.4 GHz ISM band. Classic: 79 × 1 MHz channels, f = 2402 + k MHz.',
                'BLE: 40 channels 2 MHz apart, 3 for advertising (2402, 2426, 2480 MHz).',
                'Hops 1600 times a second: one 625 µs slot per hop.',
                'Central (phone) and peripheral (watch); pairing exchanges keys once.',
            ] },
            { topic: 'Range and power', points: [
                'Class 1 ≈ 100 mW, ~100 m; Class 2 ≈ 2.5 mW, ~10 m; Class 3 ≈ 1 mW, ~1 m.',
                'Free space: 4 × the power gives 2 × the range.',
                'Battery hours = mAh ÷ average mA; average = duty × awake current.',
            ] },
            { topic: 'NFC & RFID', points: [
                'NFC: 13.56 MHz, about 4 cm, inductive coupling like a transformer.',
                'Passive tags are powered by the reader; active tags have batteries.',
                'LF pets, HF books and cards, UHF tolls and shipping.',
            ] },
            { topic: 'Mesh & UWB', points: [
                'Zigbee, Thread, Z-Wave: low-power mesh networks for the smart home.',
                'UWB times nanosecond pulses: d = c × t ÷ 2 for a round trip.',
                '1 ns of round-trip time = 15 cm.',
            ] },
        ],

        examples: [
            {
                title: 'Find a Bluetooth channel’s frequency',
                q: R`Bluetooth Classic channel \(k\) is at \(2402 + k\) MHz. What is the frequency of channel 37? Which channel is at 2471 MHz?`,
                steps: [
                    R`Channel 37: \(f = 2402 + 37 = 2439\) MHz.`,
                    R`At 2471 MHz: \(k = 2471 - 2402 = 69\), so channel 69.`,
                    R`Check: channels run from 0 (2402 MHz) to 78 (2480 MHz), and 69 is inside that range.`,
                ],
                answer: '2439 MHz; channel 69',
            },
            {
                title: 'Counting hops',
                q: R`A Bluetooth Classic link hops 1600 times per second. How many hops happen during a 2.5-second notification sound? How long is 3 slots in ms?`,
                steps: [
                    R`Hops: \(1600 \times 2.5 = 4000\) hops.`,
                    R`One slot: \(1 \div 1600 = 0.000625\) s \(= 625\ \mu\text{s}\).`,
                    R`Three slots: \(3 \times 625 = 1875\ \mu\text{s} = 1.875\) ms.`,
                ],
                answer: '4000 hops; 1.875 ms',
            },
            {
                title: 'How long do the earbuds last?',
                q: R`Each earbud has a 55 mAh battery and draws an average of 11 mA while playing music. How many hours of music does one charge give?`,
                steps: [
                    R`\(\text{life} = \dfrac{\text{capacity}}{\text{current}} = \dfrac{55\ \text{mAh}}{11\ \text{mA}}\).`,
                    R`\(55 \div 11 = 5\) hours. (The mA cancels, leaving hours.)`,
                ],
                answer: '5 hours',
            },
            {
                title: 'A sleepy tracker',
                q: R`A BLE tracker draws 8 mA when its radio is awake and is awake 0.5% of the time. Ignore the sleep current. How many days does a 240 mAh coin cell last?`,
                fig: dutyFig({ on: '8 mA', sleep: '≈ 0', tau: 'awake 0.5%', T: 'one cycle', frac: 0.05 }),
                steps: [
                    R`Duty cycle as a decimal: \(0.5\% = 0.005\).`,
                    R`Average current: \(0.005 \times 8 = 0.04\) mA.`,
                    R`Life: \(240 \div 0.04 = 6000\) hours.`,
                    R`In days: \(6000 \div 24 = 250\) days — about 8 months.`,
                ],
                answer: '250 days',
            },
            {
                title: 'UWB distance from time of flight',
                q: R`A phone’s UWB chip measures a round-trip time of flight of 28 ns to a tag (the tag’s reply delay has already been subtracted). How far away is the tag? Use \(c = 30\) cm per ns.`,
                fig: uwbFig('d = ?'),
                steps: [
                    R`The pulse travels to the tag and back: total path \(= 30 \times 28 = 840\) cm.`,
                    R`One way is half of that: \(d = 840 \div 2 = 420\) cm.`,
                    R`\(d = 4.2\) m.`,
                ],
                answer: '4.2 m',
            },
            {
                title: 'Why NFC stays near',
                q: R`Find the wavelength of NFC’s 13.56 MHz signal. Compare it with a 5 cm phone coil and explain what it means for range.`,
                steps: [
                    R`\(\lambda = \dfrac{c}{f} = \dfrac{3\times10^8}{13.56\times10^6} \approx 22.1\) m.`,
                    R`The coil is \(\frac{0.05}{22.1}\approx\frac{1}{440}\) of a wavelength — tiny.`,
                    R`An antenna that small hardly radiates; the coils couple through the near magnetic field, which fades away within centimeters. So NFC only works when you tap.`,
                ],
                answer: R`\(\lambda\approx 22\) m; the coils use near-field magnetic coupling, so range is a few cm.`,
            },
        ],

        practice: [
            {
                id: 'bt-channel-freq', name: 'Bluetooth channels and frequencies', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 4);
                    if (kind === 0) {
                        const k = rng.int(0, 78), f = 2402 + k;
                        return mk(R`Bluetooth Classic channels are 1 MHz apart: channel \(k\) is at \(2402 + k\) MHz. What is the center frequency of channel ${k}, in MHz?`,
                            N(f, 'MHz'), R`\(f = 2402 + ${k} = ${f}\) MHz.`, { kind, k, f });
                    }
                    if (kind === 1) {
                        const k = rng.int(1, 78), f = 2402 + k;
                        return mk(R`Bluetooth Classic channel \(k\) is at \(2402 + k\) MHz. A spectrum analyzer shows a Bluetooth burst at ${f} MHz. Which channel number is that?`,
                            N(k), R`\(k = ${f} - 2402 = ${k}\).`, { kind, k, f });
                    }
                    if (kind === 2) {
                        const k = rng.int(0, 39), f = 2402 + 2 * k;
                        return mk(R`Bluetooth Low Energy RF channels are numbered 0 to 39, 2 MHz apart, starting at 2402 MHz: \(f = 2402 + 2k\) MHz. What is the frequency of RF channel ${k}, in MHz?`,
                            N(f, 'MHz'), R`\(f = 2402 + 2\times${k} = ${f}\) MHz.`, { kind, k, f });
                    }
                    if (kind === 3) {
                        const k = rng.int(1, 39), f = 2402 + 2 * k;
                        return mk(R`Bluetooth Low Energy RF channel \(k\) is at \(2402 + 2k\) MHz. Which RF channel number is at ${f} MHz?`,
                            N(k), R`\(2k = ${f} - 2402 = ${2 * k}\), so \(k = ${k}\).`, { kind, k, f });
                    }
                    const le = rng.bool(0.4), a = rng.int(0, le ? 30 : 60), b = a + rng.int(3, le ? 39 - a : 78 - a), step = le ? 2 : 1;
                    return mk(R`How far apart in frequency are Bluetooth ${le ? 'Low Energy RF channels' : 'Classic channels'} ${a} and ${b}, in MHz? (${le ? 'BLE channels are 2 MHz apart' : 'Classic channels are 1 MHz apart'}.)`,
                        N((b - a) * step, 'MHz'), R`\((${b} - ${a})\times ${step} = ${(b - a) * step}\) MHz.`, { kind, a, b, step });
                },
            },
            {
                id: 'hops-count', name: 'Counting hops', level: 1,
                gen(rng) {
                    const CTX = ['phone call', 'song', 'video clip', 'game session', 'voice message', 'podcast segment'];
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const t = rng.pick([0.5, 1.5, 2, 2.5, 3, 4, 4.5, 5, 6, 7.5, 8, 10, 12, 15, 20, 0.25, 0.75]), n = 1600 * t;
                        return mk(R`A Bluetooth Classic link hops 1600 times per second. How many hops happen during ${pn(t)} seconds of a ${rng.pick(CTX)}?`,
                            N(n, 'hops'), R`\(1600 \times ${t} = ${tn(n)}\) hops.`, { kind, t, n });
                    }
                    if (kind === 1) {
                        const mins = rng.int(1, 9), n = 1600 * 60 * mins;
                        return mk(R`During ${mins === 1 ? 'a 1-minute' : `a ${mins}-minute`} ${rng.pick(CTX)}, how many times does a Bluetooth Classic link change channel, at 1600 hops per second?`,
                            N(n, 'hops'), R`\(${mins}\ \text{min} = ${60 * mins}\) s, and \(1600 \times ${60 * mins} = ${tn(n)}\) hops.`, { kind, mins, n });
                    }
                    const n = 8 * rng.int(2, 60), ms = n * 0.625;
                    return mk(R`A Bluetooth Classic link hops once every 625 µs. How many milliseconds does it take to make ${n} hops?`,
                        N(ms, 'ms'), R`\(${n} \times 625\ \mu\text{s} = ${tn(n * 625)}\ \mu\text{s} = ${tn(ms)}\) ms.`, { kind, n, ms });
                },
            },
            {
                id: 'battery-hours', name: 'Battery life: mAh ÷ mA', level: 1,
                gen(rng) {
                    const DEV = [
                        { d: 'A wireless earbud', caps: [40, 45, 50, 55, 60, 65], I: [5, 8, 10, 11, 12, 13, 15] },
                        { d: 'A game controller', caps: [600, 800, 1000, 1200, 1500], I: [40, 50, 60, 75, 100] },
                        { d: 'A smartwatch', caps: [240, 280, 300, 320, 360], I: [8, 10, 12, 15, 20] },
                        { d: 'A Bluetooth speaker', caps: [2000, 2400, 3000, 3600, 4800], I: [150, 200, 240, 300, 400] },
                        { d: 'A wireless mouse', caps: [1000, 1200, 1500, 2000, 2400], I: [2, 4, 5, 8] },
                        { d: 'A heart-rate chest strap', caps: [210, 225, 240], I: [0.15, 0.2, 0.25, 0.3] },
                    ];
                    let dv, C, I, h;
                    do { dv = rng.pick(DEV); C = rng.pick(dv.caps); I = rng.pick(dv.I); h = C / I; } while (Math.abs(h * 2 - Math.round(h * 2)) > 1e-9);
                    const days = rng.bool(0.3) && h >= 48 && Number.isInteger(h / 24);
                    return mk(R`${dv.d} has a ${comma(C)} mAh battery and draws an average of ${pn(I)} mA. How many ${days ? 'days' : 'hours'} does a full charge last?`,
                        N(days ? h / 24 : h, days ? 'days' : 'h'),
                        R`\(${tn(C)} \div ${I} = ${tn(h)}\) hours${days ? R`, and \(${tn(h)} \div 24 = ${tn(h / 24)}\) days` : ''}.`, { kind: 'bat', C, I, days });
                },
            },
            { id: 'short-range-facts', name: 'Short-range radio facts', level: 1, gen: pool(FACTS) },
            {
                id: 'slot-timing', name: 'Slots, packets and dwell time', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const n = rng.pick([1, 3, 5]), reps = rng.int(2, 12), us = 625 * n * reps;
                        return mk(R`Bluetooth Classic slots are 625 µs long, and a packet can fill 1, 3 or 5 slots. How many milliseconds do ${reps} back-to-back ${n}-slot packets take?`,
                            N(us / 1000, 'ms'), R`Each packet: \(${n}\times625 = ${625 * n}\ \mu\text{s}\). Total: \(${reps}\times${625 * n} = ${tn(us)}\ \mu\text{s} = ${tn(us / 1000)}\) ms.`, { kind, n, reps, ms: us / 1000 });
                    }
                    if (kind === 1) {
                        const ms = 5 * rng.int(1, 40), slots = ms / 0.625;
                        return mk(R`How many 625 µs Bluetooth slots fit into ${ms} ms?`,
                            N(slots, 'slots'), R`\(${ms}\ \text{ms} = ${tn(ms * 1000)}\ \mu\text{s}\), and \(${tn(ms * 1000)} \div 625 = ${slots}\) slots.`, { kind, ms, slots });
                    }
                    if (kind === 2) {
                        const h = rng.pick([20, 25, 40, 50, 80, 100, 125, 160, 200, 250, 400, 500, 800, 1000, 2000, 2500]), ms = 1000 / h;
                        const what = rng.pick(['A drone controller', 'A cordless phone', 'A hopping walkie-talkie', 'A wireless microphone system', 'A hopping radio link']);
                        return mk(R`${what} hops ${comma(h)} times per second, spending equal time on each channel. How long does it stay on each channel, in milliseconds?`,
                            N(ms, 'ms'), R`\(1000\ \text{ms} \div ${h} = ${tn(ms)}\) ms per channel.`, { kind, h, ms });
                    }
                    const slots = rng.pick([2, 4, 6, 8, 10, 12]), on = rng.pick([1, 3, 5].filter(x => x < slots)), pct = on / slots * 100;
                    return mk(R`A device sends a ${on}-slot packet and then stays quiet for the rest of a ${slots}-slot cycle (slots are 625 µs). What percentage of the time is it transmitting? Round to 1 decimal place if needed.`,
                        AW(CA.round(pct, 1), '%', 0.005), R`\(\frac{${on}}{${slots}}\times100 = ${tn(pct, 1)}\%\).`, { kind, on, slots, pct });
                },
            },
            {
                id: 'transfer-time', name: 'Transfer times over Bluetooth and NFC', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        let S, Rt, t;
                        do { S = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]); Rt = rng.pick([0.5, 0.8, 1, 1.2, 1.6, 2, 2.4]); t = 8 * S / Rt; } while (Math.abs(t * 10 - Math.round(t * 10)) > 1e-9);
                        const what = rng.pick(['photo', 'song', 'firmware update', 'voice memo', 'document']);
                        return mk(R`A ${pn(S)} MB ${what} is sent over Bluetooth at an effective rate of ${pn(Rt)} Mbps. How many seconds does it take? (1 MB = 8 Mb.)`,
                            N(t, 's'), R`\(${S}\ \text{MB} = ${tn(8 * S)}\ \text{Mb}\); \(${tn(8 * S)} \div ${Rt} = ${tn(t)}\) s.`, { kind, S, Rt, t });
                    }
                    if (kind === 1) {
                        const kbps = rng.pick([128, 192, 256, 320, 328, 345, 990]), codec = { 128: 'a low-quality SBC', 192: 'an SBC', 256: 'an AAC', 320: 'an SBC', 328: 'an SBC', 345: 'a high-quality SBC', 990: 'an LDAC' }[kbps];
                        const mins = rng.int(2, 6), MB = kbps * 1000 * mins * 60 / 8 / 1e6;
                        return mk(R`Music is streamed to earbuds with ${codec} codec at ${kbps} kbps. How many megabytes of data are sent during a ${mins}-minute song? Use 1 MB = 1,000,000 bytes and round to 2 decimal places.`,
                            AW(CA.round(MB, 2), 'MB', 0.005), R`Bits: \(${kbps}{,}000 \times ${mins * 60} = ${tn(kbps * 1000 * mins * 60)}\). Bytes: \(\div 8 = ${tn(kbps * 1000 * mins * 60 / 8)}\), which is \(${tn(MB, 2)}\) MB.`, { kind, kbps, mins, MB });
                    }
                    if (kind === 2) {
                        const rate = rng.pick([106, 212, 424]), kB = rng.pick([0.5, 1, 1.5, 2, 4, 8]), ms = 8 * kB * 1000 / rate;
                        return mk(R`An NFC link runs at ${rate} kbps. How many milliseconds does it take to send ${pn(kB)} kB of data (1 kB = 1000 bytes)? Ignore overhead and round to 1 decimal place.`,
                            AW(CA.round(ms, 1), 'ms', 0.01), R`\(${pn(kB)}\ \text{kB} = ${tn(8000 * kB)}\) bits; \(${tn(8000 * kB)} \div ${rate}{,}000\ \text{bits/s} = ${tn(ms / 1000, 5)}\) s \(\approx ${tn(ms, 1)}\) ms.`, { kind, rate, kB, ms });
                    }
                    let S, t, Rt;
                    do { S = rng.pick([1, 2, 3, 4, 5, 6, 9, 12]); t = rng.pick([10, 12, 15, 16, 20, 24, 30, 40, 48, 60]); Rt = 8 * S / t; } while (Math.abs(Rt * 100 - Math.round(Rt * 100)) > 1e-9);
                    return mk(R`A ${S} MB file must reach a phone over Bluetooth in ${t} seconds. What effective data rate is needed, in Mbps? (1 MB = 8 Mb.)`,
                        N(Rt, 'Mbps'), R`\(\text{rate} = \frac{${8 * S}\ \text{Mb}}{${t}\ \text{s}} = ${tn(Rt)}\) Mbps.`, { kind, S, t, Rt });
                },
            },
            {
                id: 'duty-cycle', name: 'Duty cycle and average current', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    let pct, Ia, avg;
                    do { pct = rng.pick([0.1, 0.2, 0.25, 0.5, 1, 2, 4, 5]); Ia = rng.pick([4, 5, 6, 8, 10, 12, 15, 20]); avg = CA.round(pct / 100 * Ia, 6); } while (avg < 0.01 || Math.abs(avg * 1000 - Math.round(avg * 1000)) > 1e-9);
                    const dev = rng.pick(['A BLE key finder', 'A Bluetooth beacon', 'A wireless thermometer', 'A BLE plant sensor', 'A fitness tracker', 'A bike speed sensor']);
                    if (kind === 0) {
                        return mk(R`${dev} draws ${Ia} mA when its radio is awake and is awake ${pct}% of the time. Ignoring the sleep current, what is its average current in mA?`,
                            AW(avg, 'mA', 0.01), R`\(${pct}\% = ${CA.round(pct / 100, 4)}\); \(${CA.round(pct / 100, 4)} \times ${Ia} = ${tn(avg)}\) mA.`, { kind, pct, Ia, avg },
                            dutyFig({ on: `${Ia} mA`, sleep: '≈ 0', tau: `awake ${pct}%`, T: 'one cycle', frac: Math.max(0.04, pct / 100) }));
                    }
                    if (kind === 1) {
                        let C, days;
                        do { C = rng.pick([150, 200, 210, 225, 240, 500, 1000]); days = C / avg / 24; } while (days < 20 || days > 4000);
                        return mk(R`${dev} draws ${Ia} mA while awake, is awake ${pct}% of the time, and its sleep current is small enough to ignore. How many days does a ${C} mAh battery last? Round to the nearest day.`,
                            AW(Math.round(days), 'days', 0.01), R`Average: \(${CA.round(pct / 100, 4)}\times${Ia} = ${tn(avg)}\) mA. Hours: \(${C}\div${tn(avg)} = ${tn(C / avg, 1)}\) h \(\div 24 \approx ${Math.round(days)}\) days.`, { kind, pct, Ia, C, days });
                    }
                    const factor = 100 / pct;
                    return mk(R`${dev} is awake ${pct}% of the time and asleep (drawing almost nothing) the rest. How many times longer does its battery last than if the radio stayed awake all the time?`,
                        N(factor, 'times'), R`Average current is \(${pct}\%\) of the awake current, so the battery lasts \(100 \div ${pct} = ${tn(factor)}\) times longer.`, { kind, pct, factor });
                },
            },
            {
                id: 'power-class', name: 'Power classes, dBm and range', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const CL = [{ c: 1, p: 100 }, { c: 2, p: 2.5 }, { c: 3, p: 1 }];
                    if (kind === 0) {
                        const [A, B] = rng.sample(CL, 2).sort((x, y) => y.p - x.p);
                        return mk(R`A Class ${A.c} Bluetooth radio transmits up to ${A.p} mW and a Class ${B.c} radio up to ${B.p} mW. How many times more power can the Class ${A.c} radio transmit?`,
                            N(A.p / B.p, 'times'), R`\(${A.p} \div ${B.p} = ${tn(A.p / B.p)}\).`, { kind, a: A.p, b: B.p });
                    }
                    if (kind === 1) {
                        const e = rng.int(-1, 3), P = 10 ** e, toDbm = rng.bool();
                        const Ptxt = pn(P), dbm = 10 * e;
                        if (toDbm) return mk(R`A short-range radio transmits ${Ptxt} mW. What is that in dBm? (\(P_{\text{dBm}} = 10\log_{10}(P / 1\ \text{mW})\).)`,
                            N(dbm, 'dBm'), R`\(${Ptxt}\ \text{mW} = 10^{${e}}\) mW, so \(10 \times ${e} = ${dbm}\) dBm.`, { kind, P, dbm, toDbm });
                        return mk(R`A radio’s data sheet says it transmits ${dbm} dBm. How many milliwatts is that?`,
                            N(P, 'mW'), R`\(${dbm}\ \text{dBm} = 10^{${dbm}/10} = 10^{${e}}\ \text{mW} = ${Ptxt}\) mW.`, { kind, P, dbm, toDbm });
                    }
                    if (kind === 2) {
                        const k = rng.int(2, 10), r1 = rng.pick([5, 8, 10, 12, 15, 20]);
                        return mk(R`In open space a Bluetooth link reaches ${r1} m. If the transmit power is multiplied by ${k * k} (same receiver), how far should it reach in free space, by the inverse-square law?`,
                            N(r1 * k, 'm'), R`Range grows as \(\sqrt{\text{power}}\): \(\sqrt{${k * k}} = ${k}\), so \(${r1}\times${k} = ${r1 * k}\) m.`, { kind, k, r1 });
                    }
                    const k = rng.int(2, 6), r1 = rng.pick([5, 10, 20, 25]), r2 = r1 * k;
                    return mk(R`A sensor’s Bluetooth link reaches ${r1} m in open space. By what factor must its transmit power be multiplied to reach ${r2} m (same receiver, inverse-square law)?`,
                        N(k * k, 'times'), R`Distance \(\times ${k}\) needs power \(\times ${k}^2 = ${k * k}\).`, { kind: 4, k, r1 });
                },
            },
            { id: 'nfc-rfid', name: 'How NFC, RFID, mesh and UWB work', level: 2, gen: pool(DEEP) },
            {
                id: 'wavelength-short', name: 'Wavelengths and antennas of short-range radios', level: 2,
                gen(rng) {
                    const FQ = [
                        { what: 'NFC', f: 13.56e6, ft: '13.56 MHz', u: 'm' },
                        { what: 'a building key fob (LF RFID)', f: 125e3, ft: '125 kHz', u: 'm' },
                        { what: 'a pet microchip', f: 134.2e3, ft: '134.2 kHz', u: 'm' },
                        { what: 'a UHF RFID toll tag', f: 915e6, ft: '915 MHz', u: 'cm' },
                        { what: 'Z-Wave (US)', f: 908.42e6, ft: '908.42 MHz', u: 'cm' },
                        { what: 'UWB channel 5', f: 6.4896e9, ft: '6489.6 MHz', u: 'cm' },
                        { what: 'UWB channel 9', f: 7.9872e9, ft: '7987.2 MHz', u: 'cm' },
                        { what: 'Zigbee channel 11', f: 2.405e9, ft: '2405 MHz', u: 'cm' },
                        { what: 'the BLE advertising channel 38', f: 2.426e9, ft: '2426 MHz', u: 'cm' },
                    ];
                    const kind = rng.int(0, 2);
                    let it;
                    if (kind === 2) { const k = rng.int(0, 78); it = { what: `Bluetooth Classic channel ${k}`, f: (2402 + k) * 1e6, ft: `${2402 + k} MHz`, u: 'cm' }; }
                    else it = rng.pick(FQ);
                    const quarter = kind === 1 && it.u === 'cm';
                    const lam = 3e8 / it.f * (it.u === 'cm' ? 100 : 1) / (quarter ? 4 : 1), shown = sig(lam, 3);
                    return mk(R`${cap1(it.what)} works at ${it.ft}. What is the ${quarter ? 'length of a quarter-wave antenna (λ/4)' : 'wavelength'}, in ${it.u}? Use c = 3 × 10⁸ m/s and round to 3 significant figures.`,
                        AW(shown, it.u, 0.01),
                        R`\(\lambda = \frac{c}{f} = \frac{3\times10^8}{${tn(it.f, 0)}}\)${it.u === 'cm' ? R` m \(= ${tn(sig(lam * (quarter ? 4 : 1), 4))}\) cm` : R` \(\approx ${tn(sig(lam, 4))}\) m`}${quarter ? R`, and \(\lambda/4 \approx ${tn(shown)}\) cm` : ''}.`,
                        { kind, f: it.f, u: it.u, quarter });
                },
            },
            {
                id: 'uwb-distance', name: 'UWB distance from time of flight', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const t = rng.int(2, 120), cm = C_CM_NS * t / 2;
                        const useM = cm >= 300 && rng.bool();
                        return mk(R`A UWB chip measures a round-trip time of flight of ${t} ns to a tag (reply delay already subtracted). How far away is the tag, in ${useM ? 'meters' : 'centimeters'}? (c = 30 cm per ns.)`,
                            N(useM ? cm / 100 : cm, useM ? 'm' : 'cm'), R`\(d = \frac{30 \times ${t}}{2} = ${tn(cm)}\) cm${useM ? R` \(= ${tn(cm / 100)}\) m` : ''}.`, { kind, t, useM, d: useM ? cm / 100 : cm });
                    }
                    if (kind === 1) {
                        const t = rng.int(1, 40), cm = C_CM_NS * t;
                        return mk(R`A UWB pulse travels one way from an anchor on the wall to a tag in ${t} ns. How far apart are they, in centimeters? (c = 30 cm per ns.)`,
                            N(cm, 'cm'), R`One way, no halving: \(30 \times ${t} = ${cm}\) cm.`, { kind, t, d: cm });
                    }
                    if (kind === 2) {
                        const d = 0.3 * rng.int(1, 50), t = 2 * d * 100 / C_CM_NS;
                        return mk(R`A tag is ${pn(d, 1)} m from a phone. What round-trip time of flight, in nanoseconds, will the phone’s UWB chip measure (not counting the reply delay)? (c = 30 cm per ns.)`,
                            N(Math.round(t), 'ns'), R`There and back: \(2 \times ${tn(d * 100, 0)} = ${tn(2 * d * 100, 0)}\) cm; \(${tn(2 * d * 100, 0)} \div 30 = ${Math.round(t)}\) ns.`, { kind, d, t });
                    }
                    const e = rng.pick([0.2, 0.4, 0.5, 1, 1.5, 2, 3, 4]), cm = 15 * e;
                    return mk(R`A UWB chip’s round-trip timing is off by ${e} ns. How large is the resulting distance error, in centimeters? (c = 30 cm per ns.)`,
                        N(cm, 'cm'), R`The extra time covers the trip there and back, so the error is \(\frac{30\times${e}}{2} = ${tn(cm)}\) cm.`, { kind, e, d: cm });
                },
            },
            {
                id: 'choose-tech', name: 'Choose the right short-range technology', level: 2,
                gen(rng) {
                    const sc = rng.pick(SCENES);
                    return mk(R`Which technology is the best fit? <em>${sc.s}.</em>`, CA.mc(rng, sc.a, sc.w), sc.why, { kind: 'pool', a: sc.a });
                },
            },
            {
                id: 'hop-interference', name: 'Hopping around Wi-Fi', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const centers = rng.bool(0.7) ? null : true;
                    const wifiRange = ch => [2407 + 5 * ch - 10, 2407 + 5 * ch + 10];
                    const count = ([a, b]) => { let n = 0; for (let k = 0; k <= 78; k++) if (2402 + k >= a && 2402 + k <= b) n++; return n; };
                    if (kind === 0 || kind === 1) {
                        const ch = rng.int(1, 11), [a, b] = wifiRange(ch), n = count([a, b]);
                        if (kind === 0) return mk(R`A Wi-Fi network on channel ${ch} occupies ${a} to ${b} MHz. How many of the 79 Bluetooth Classic channels (2402, 2403, …, 2480 MHz) have center frequencies inside that range, edges included?`,
                            N(n, 'channels'), R`From ${Math.max(a, 2402)} to ${Math.min(b, 2480)} MHz in 1 MHz steps: \(${Math.min(b, 2480)} - ${Math.max(a, 2402)} + 1 = ${n}\) channels.`, { kind, a, b, n }, wifiOverlap([[a, b]]));
                        const hps = 1600 * n / 79;
                        return mk(R`A Wi-Fi network on channel ${ch} occupies ${a} to ${b} MHz, covering ${n} of Bluetooth’s 79 Classic channels. If a Bluetooth link hops at random among all 79 channels, 1600 times per second, about how many hops per second land on the Wi-Fi channel? Round to the nearest whole number.`,
                            AW(Math.round(hps), 'hops', 0.01), R`Fraction hit: \(\frac{${n}}{79}\). \(1600\times\frac{${n}}{79}\approx${Math.round(hps)}\) hops per second.`, { kind, n, hps }, wifiOverlap([[a, b]]));
                    }
                    if (kind === 2) {
                        const chs = rng.pick([[1, 6], [1, 11], [6, 11], [1, 6, 11], [3, 9], [1, 7], [2, 11], [4, 11]]);
                        const covered = new Set();
                        chs.forEach(ch => { const [a, b] = wifiRange(ch); for (let k = 0; k <= 78; k++) if (2402 + k >= a && 2402 + k <= b) covered.add(k); });
                        const left = 79 - covered.size;
                        const rs = chs.map(wifiRange);
                        return mk(R`Wi-Fi networks on channels ${chs.join(chs.length > 2 ? ', ' : ' and ').replace(/, (\d+)$/, ' and $1')} occupy ${rs.map(([a, b]) => `${a}–${b} MHz`).join(chs.length > 2 ? ', ' : ' and ').replace(/, ([^,]+)$/, ' and $1')}. With adaptive frequency hopping, a Bluetooth Classic link drops every channel (2402 + k MHz, k = 0 to 78) whose center is inside any of these ranges, edges included. How many channels are left in its hop list?`,
                            N(left, 'channels'), R`Covered channels: ${covered.size} (count each range with “last − first + 1”, and don’t count an overlap twice). Left: \(79 - ${covered.size} = ${left}\).${left < 20 ? ' (That is below the minimum of 20 that Bluetooth allows, so in practice it would keep some busy channels.)' : ''}`,
                            { kind, chs, left }, wifiOverlap(rs));
                    }
                    const n = rng.pick([19, 20, 21, 22, 40, 41, 42]), keep = 79 - n, pct = n / 79 * 100;
                    return mk(R`Wi-Fi interference covers ${n} of the 79 Bluetooth Classic channels. ${centers ? 'Without adaptive hopping, ' : 'Hopping at random over all channels, '}what percentage of hops land on a busy channel? Round to 1 decimal place.`,
                        AW(CA.round(pct, 1), '%', 0.005), R`\(\frac{${n}}{79}\times100\approx${tn(pct, 1)}\%\). (Adaptive hopping would use only the other ${keep} channels and avoid them.)`, { kind, n, pct });
                },
            },
            {
                id: 'tracker-design', name: 'Designing a long-life tracker', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const Ia = rng.pick([5, 6, 8, 10, 12]), pct = rng.pick([0.5, 1, 2]), Isu = rng.pick([1, 2, 3, 4, 5]), C = rng.pick([225, 240, 1000]);
                        const d = pct / 100, avg = d * Ia + (1 - d) * Isu / 1000, days = C / avg / 24;
                        return mk(R`A tracker draws ${Ia} mA awake (${pct}% of the time) and ${Isu} µA asleep (the rest of the time). How many days does a ${C} mAh battery last? Round to the nearest day.`,
                            AW(Math.round(days), 'days', 0.01),
                            R`Average \(= ${d}\times${Ia} + ${CA.round(1 - d, 4)}\times${Isu / 1000} = ${tn(avg, 5)}\) mA. Life \(= ${C}\div${tn(avg, 5)} \approx ${tn(C / avg, 0)}\) h \(\approx ${Math.round(days)}\) days.`,
                            { kind, Ia, pct, Isu, C, days }, dutyFig({ on: `${Ia} mA`, sleep: `${Isu} µA`, tau: `${pct}% awake`, T: 'one cycle', frac: Math.max(0.05, d * 4) }));
                    }
                    if (kind === 1) {
                        const tau = rng.pick([2, 3, 4, 5]), T = rng.pick([100, 200, 250, 500, 1000]), Ia = rng.pick([6, 8, 10]), C = rng.pick([225, 240]);
                        const d = tau / T, avg = d * Ia, days = C / avg / 24;
                        return mk(R`A BLE beacon wakes for ${tau} ms every ${T} ms to advertise, drawing ${Ia} mA while awake; sleep current is negligible. How many days will a ${C} mAh coin cell last? Round to the nearest day.`,
                            AW(Math.round(days), 'days', 0.01),
                            R`Duty cycle \(= ${tau}\div${T} = ${CA.round(d, 4)}\). Average \(= ${CA.round(d, 4)}\times${Ia} = ${tn(avg, 4)}\) mA. \(${C}\div${tn(avg, 4)} = ${tn(C / avg, 1)}\) h \(\approx ${Math.round(days)}\) days.`,
                            { kind, tau, T, Ia, C, days }, dutyFig({ on: `${Ia} mA`, sleep: '≈ 0', tau: `${tau} ms`, T: `every ${T} ms`, frac: Math.max(0.05, d * 3) }));
                    }
                    let C, N, Ia, pct;
                    do { C = rng.pick([200, 225, 240, 300, 600, 1000]); N = rng.pick([100, 150, 200, 250, 300, 365, 500, 730]); Ia = rng.pick([4, 5, 8, 10, 12, 15]); pct = C / (24 * N) / Ia * 100; } while (pct > 20 || pct < 0.05);
                    const shown = sig(pct, 2);
                    return mk(R`A coin-cell tracker must run ${N} days on a ${C} mAh battery. Its radio draws ${Ia} mA while awake, and sleep current is negligible. What is the largest duty cycle (percent of time awake) it can have? Give 2 significant figures.`,
                        AW(shown, '%', 0.02),
                        R`Allowed average: \(\frac{${C}}{24\times${N}} = ${tn(C / (24 * N), 5)}\) mA. Duty \(= ${tn(C / (24 * N), 5)}\div${Ia}\approx${tn(pct / 100, 5)} = ${tn(shown)}\%\).`, { kind, C, N, Ia, pct });
                },
            },
            {
                id: 'uwb-reply', name: 'UWB two-way ranging and timing errors', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const Trep = rng.pick([150, 200, 250, 300, 400, 500]), tof = 2 * rng.int(2, 60), cm = 15 * tof;
                        const measured = Trep * 1000 + tof;             // ns
                        return mk(R`A phone sends a UWB pulse. The tag waits exactly ${Trep} µs, then replies. The phone measures ${tn(measured / 1000, 3)} µs between sending and receiving. How far away is the tag, in meters? (c = 30 cm per ns.)`,
                            N(cm / 100, 'm'), R`Time in flight: \(${tn(measured / 1000, 3)} - ${Trep} = ${tn(tof / 1000, 3)}\ \mu\text{s} = ${tof}\) ns (round trip). \(d = \frac{30\times${tof}}{2} = ${tn(cm)}\) cm \(= ${tn(cm / 100)}\) m.`, { kind, Trep, measured, d: cm / 100 });
                    }
                    if (kind === 1) {
                        const Trep = rng.pick([100, 200, 250, 400, 500]), ppm = rng.pick([2, 5, 10, 20, 40]), errNs = Trep * 1000 * ppm / 1e6, errCm = 15 * errNs;
                        return mk(R`In UWB ranging the tag waits ${Trep} µs before replying, but its clock runs ${ppm} parts per million (ppm) fast, so its wait is off by that fraction. By how many centimeters is the measured distance wrong? (c = 30 cm per ns.)`,
                            N(errCm, 'cm'), R`Timing error \(= ${Trep}{,}000\ \text{ns}\times${ppm}\times10^{-6} = ${tn(errNs)}\) ns of round trip. Distance error \(= \frac{30\times${tn(errNs)}}{2} = ${tn(errCm)}\) cm. (This is why real systems use double-sided ranging.)`, { kind, Trep, ppm, errCm });
                    }
                    const acc = rng.pick([1.5, 3, 4.5, 6, 7.5, 9, 12, 15, 18, 22.5, 30, 45, 60, 75]), ns = CA.round(acc / 15, 6);
                    return mk(R`A UWB system must measure distance to within ${acc} cm. How precise must its round-trip timing be, in nanoseconds? (c = 30 cm per ns.)`,
                        N(ns, 'ns'), R`Each ns of round trip is \(30\div2 = 15\) cm. \(${acc}\div15 = ${tn(ns)}\) ns.`, { kind, acc, ns });
                },
            },
        ],

        assignment: [
            ['bt-channel-freq', 4], ['hops-count', 4], ['battery-hours', 4], ['short-range-facts', 3],
            ['slot-timing', 3], ['transfer-time', 3], ['duty-cycle', 3], ['power-class', 3], ['nfc-rfid', 3], ['wavelength-short', 3], ['uwb-distance', 3], ['choose-tech', 2],
            ['hop-interference', 4], ['tracker-design', 4], ['uwb-reply', 4],
        ],
    });
})();
