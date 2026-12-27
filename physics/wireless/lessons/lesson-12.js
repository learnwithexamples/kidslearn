/* Wireless Communications · Lesson 12: Satellites & GPS */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, WL = CA.wl;
    const { INK, ACCENT, DARK, FILL } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const comma = x => { const [i, d] = String(x).split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (d ? '.' + d : ''); };
    const tn = (x, dp = 4) => comma(CA.round(x, dp)).replace(/,/g, '{,}');
    const pn = (x, dp = 4) => comma(CA.round(x, dp));
    const sig = (x, s = 3) => { if (x === 0) return 0; const p = Math.floor(Math.log10(Math.abs(x))) - s + 1; return CA.round(Math.round(x / 10 ** p) * 10 ** p, Math.max(0, -p)); };
    const N = (v, u = '') => CA.num(v, u, Math.abs(v) >= 10000 ? { show: CA.m(tn(v)) } : {});
    /** CA.wl.ans (relative tolerance), with thousands separators for big numbers. */
    const AW = (v, u = '', rel = 0.01) => WL.ans(v, u, rel, Math.abs(v) >= 10000 ? { show: CA.m(tn(v)) } : {});
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const C_KMS = 300000;          // km per second
    const RE = 6371;               // Earth's mean radius, km
    const GEO = 35786;             // geostationary altitude, km
    const EARTH_AREA = 510000000;  // km², 4πR² rounded

    // ── Figures ──────────────────────────────────────────────────────────
    /** Earth and the LEO, MEO (GPS) and GEO orbits, drawn to scale. */
    function orbitsFig() {
        const cx = 112, cy = 100, k = 92 / (RE + GEO), r = h => (RE + h) * k;
        let body = F.circle(cx, cy, r(GEO), { stroke: ACCENT, width: 1.4, dash: '5 4' }) + F.circle(cx, cy, r(20200), { stroke: DARK, width: 1.4, dash: '5 4' });
        body += F.circle(cx, cy, r(550), { stroke: '#2f855a', width: 1.6 }) + F.circle(cx, cy, RE * k, { fill: '#90cdf4', stroke: INK, width: 1 });
        body += F.dot(cx + r(GEO), cy, { r: 3.5, fill: ACCENT }) + F.dot(cx - r(20200) * 0.7071, cy - r(20200) * 0.7071, { r: 3.5, fill: DARK });
        body += F.line(cx + r(550) * 0.7, cy + r(550) * 0.7, 222, 168, { stroke: '#2f855a', width: 1 });
        body += F.text(226, 172, 'LEO ≈ 550 km', { anchor: 'start', size: 10, fill: '#2f855a' });
        body += F.text(222, 30, 'GEO 35,786 km', { anchor: 'start', size: 10, fill: ACCENT }) + F.text(222, 43, '(24 h)', { anchor: 'start', size: 10, fill: ACCENT });
        body += F.text(222, 80, 'MEO (GPS)', { anchor: 'start', size: 10, fill: DARK }) + F.text(222, 93, '20,200 km (12 h)', { anchor: 'start', size: 10, fill: DARK });
        body += F.text(cx, cy + 4, 'Earth', { size: 9 });
        return F.svg(300, 196, body, { label: 'orbits to scale' });
    }

    /** Ground → satellite → ground, with the path lengths labelled. */
    function bounceFig(up = 'd', down = 'd', sat = 'satellite') {
        let body = F.path('M10 150 Q150 120 290 150', { stroke: INK, width: 1.5, fill: '#e6fffa' });
        body += F.rect(140, 18, 20, 12, { fill: '#fbd38d', stroke: INK }) + F.line(128, 24, 140, 24) + F.line(160, 24, 172, 24) + F.text(150, 12, sat, { size: 10 });
        body += F.line(40, 142, 145, 32, { stroke: ACCENT, width: 1.6 }) + F.line(155, 32, 260, 142, { stroke: DARK, width: 1.6 });
        body += F.text(76, 84, up, { anchor: 'end', size: 11, fill: ACCENT }) + F.text(224, 84, down, { anchor: 'start', size: 11, fill: DARK });
        body += F.text(40, 166, 'sender', { size: 10 }) + F.text(260, 166, 'receiver', { size: 10 });
        return F.svg(300, 174, body, { label: 'satellite relay' });
    }

    /** A satellite dish: parallel waves reflect to the feed (LNB) at the focus. */
    function dishFig() {
        // Parabola x = 55 + 60·((y − 95)/130)², drawn as a quadratic Bézier; its focus is at (125.4, 95).
        const fx = 125.4, xAt = y => 55 + 60 * ((y - 95) / 130) ** 2;
        let body = F.path('M70 30 Q40 95 70 160', { stroke: INK, width: 3 });
        body += F.line(70, 30, fx, 95, { stroke: '#a0aec0', width: 1.5 }) + F.line(70, 160, fx, 95, { stroke: '#a0aec0', width: 1.5 });
        [42, 68, 122, 148].forEach(y => {
            const xh = xAt(y);
            body += F.line(285, y, xh, y, { stroke: ACCENT, width: 1.2, dash: '5 3' }) + F.line(xh, y, fx, 95, { stroke: ACCENT, width: 1.2 });
        });
        body += F.rect(fx - 4, 88, 16, 14, { fill: '#fbd38d', stroke: INK }) + F.text(fx + 16, 99, 'feed (LNB) at the focus', { anchor: 'start', size: 10 });
        body += F.text(210, 22, 'signal from a GEO satellite', { size: 10, fill: ACCENT });
        return F.svg(300, 176, body, { label: 'satellite dish' });
    }

    /** GPS: four satellites, lines to a receiver on the Earth. */
    function gpsFig() {
        let body = F.path('M0 170 Q150 120 300 170', { stroke: INK, width: 1.5, fill: '#e6fffa' });
        const rx = 150, ry = 145, sats = [[40, 40], [115, 18], [200, 25], [270, 55]];
        sats.forEach(([x, y], i) => {
            body += F.line(x, y, rx, ry, { stroke: '#a0aec0', width: 1.2, dash: '4 3' });
            body += F.rect(x - 8, y - 5, 16, 10, { fill: '#fbd38d', stroke: INK }) + F.line(x - 15, y, x - 8, y) + F.line(x + 8, y, x + 15, y);
            body += F.text(x, y - 9, `sat ${i + 1}`, { size: 9 });
        });
        body += F.dot(rx, ry, { r: 4, fill: ACCENT }) + F.text(rx, ry + 16, 'receiver (only listens)', { size: 10, fill: ACCENT });
        return F.svg(300, 176, body, { label: 'GPS satellites and a receiver' });
    }

    /**
     * Trilateration on a grid: stations [[x, y, d], …] with circles of radius d.
     * xmax × ymax grid units; points [[x, y, label]] optional.
     */
    function trilatFig(stations, opt = {}) {
        const xmax = opt.xmax || 12, ymax = opt.ymax || 8, u = opt.u || 21, ox = 22, oy = 10;
        const X = x => ox + x * u, Y = y => oy + (ymax - y) * u, w = ox + xmax * u + 8, h = oy + ymax * u + 22;
        let body = '';
        for (let x = 0; x <= xmax; x++) body += F.line(X(x), Y(0), X(x), Y(ymax), { stroke: '#e2e8f0', width: 1 });
        for (let y = 0; y <= ymax; y++) body += F.line(X(0), Y(y), X(xmax), Y(y), { stroke: '#e2e8f0', width: 1 });
        const cols = [ACCENT, DARK, '#2f855a'];
        if (opt.circles !== false) stations.forEach(([x, y, d], i) => { body += F.circle(X(x), Y(y), d * u, { stroke: cols[i], width: 1.4, dash: '5 3' }); });
        // Mask everything outside the grid (no clipPath, so it prints and works inside hidden tabs).
        const W = 'none', wh = '#ffffff';
        body += F.rect(-2, -2, X(0) + 2, h + 4, { fill: wh, stroke: W }) + F.rect(X(xmax), -2, w - X(xmax) + 2, h + 4, { fill: wh, stroke: W });
        body += F.rect(-2, -2, w + 4, Y(ymax) + 2, { fill: wh, stroke: W }) + F.rect(-2, Y(0), w + 4, h - Y(0) + 2, { fill: wh, stroke: W });
        body += F.line(X(0), Y(0), X(xmax), Y(0), { stroke: INK, width: 1.2 }) + F.line(X(0), Y(0), X(0), Y(ymax), { stroke: INK, width: 1.2 });
        for (let x = 0; x <= xmax; x += 2) body += F.text(X(x), Y(0) + 13, String(x), { size: 9 });
        for (let y = 2; y <= ymax; y += 2) body += F.text(X(0) - 5, Y(y) + 3, String(y), { anchor: 'end', size: 9 });
        stations.forEach(([x, y], i) => {
            body += F.poly([[X(x), Y(y) - 6], [X(x) - 5, Y(y) + 4], [X(x) + 5, Y(y) + 4]], { fill: cols[i], stroke: cols[i] });
            body += F.text(X(x) + 7, Y(y) - 5, `S${i + 1}`, { anchor: 'start', size: 10, bold: true, fill: cols[i] });
        });
        (opt.points || []).forEach(([x, y, lab]) => { body += F.dot(X(x), Y(y), { r: 3.5 }) + F.text(X(x) + 6, Y(y) + 12, lab, { anchor: 'start', size: 10, bold: true }); });
        return F.svg(w, h, body, { label: 'trilateration' });
    }

    // Integer vectors with integer length, for building trilateration problems.
    const VEC = [];
    [[3, 4], [4, 3], [6, 8], [8, 6], [5, 0], [0, 5], [2, 0], [0, 2], [3, 0], [0, 3], [4, 0], [0, 4], [6, 0], [0, 6], [7, 0], [0, 7], [8, 0], [0, 8], [5, 12], [12, 5]]
        .forEach(([a, b]) => [[a, b], [-a, b], [a, -b], [-a, -b]].forEach(v => { if (!VEC.some(w => w[0] === v[0] && w[1] === v[1])) VEC.push(v); }));
    const len = ([a, b]) => Math.round(Math.hypot(a, b));
    /** Intersections of two circles. */
    function meet(x1, y1, r1, x2, y2, r2) {
        const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy);
        if (d === 0 || d > r1 + r2 || d < Math.abs(r1 - r2)) return [];
        const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, r1 * r1 - a * a));
        const mx = x1 + a * dx / d, my = y1 + a * dy / d;
        return [[mx + hh * dy / d, my - hh * dx / d], [mx - hh * dy / d, my + hh * dx / d]];
    }
    /** Three stations around point P with integer distances, inside the box, not collinear. */
    function stationsAround(rng, px, py, xmax, ymax, maxLen) {
        for (let t = 0; t < 500; t++) {
            const vs = rng.sample(VEC.filter(v => len(v) <= maxLen), 3);
            const st = vs.map(([a, b]) => [px + a, py + b, len([a, b])]);
            if (!st.every(([x, y]) => x >= 0 && x <= xmax && y >= 0 && y <= ymax)) continue;
            const [[x1, y1], [x2, y2], [x3, y3]] = st;
            if ((x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1) === 0) continue;
            return st;
        }
        return null;
    }

    // ── Question pools ───────────────────────────────────────────────────
    const ORBITS = [
        { q: 'Why doesn’t a satellite fall down to Earth?', a: 'It is falling, but it moves sideways so fast that the ground curves away beneath it', w: ['There is no gravity in space', 'Its engines push it up all the time', 'It floats on the top of the atmosphere'], sol: 'Gravity is still strong in orbit (about 90% as strong at the ISS). The satellite keeps “missing” the Earth — like Newton’s cannonball fired fast enough.' },
        { q: 'At what height is a geostationary orbit?', a: 'About 35,786 km above the equator', w: ['About 400 km, like the ISS', 'About 20,200 km, like GPS', 'About 384,000 km, at the Moon'], sol: 'At 35,786 km an orbit takes one day, so a satellite above the equator keeps pace with the turning Earth.' },
        { q: 'Why does a satellite TV dish never need to move?', a: 'The TV satellite is geostationary: it orbits once a day above the equator, so it stays over the same spot', w: ['TV satellites don’t move at all — they hover', 'The dish follows the satellite with a motor you can’t see', 'The signal bends to find the dish'], sol: 'A GEO satellite circles in step with the Earth’s rotation, so from the ground it appears fixed in the sky.' },
        { q: 'Where is the International Space Station?', a: 'Low Earth orbit, about 400 km up, circling every ~90 minutes', w: ['Geostationary orbit, 35,786 km up', 'Halfway to the Moon', 'Medium Earth orbit with the GPS satellites'], sol: 'The ISS orbits about 400–420 km high at about 7.7 km/s, roughly 16 orbits a day.' },
        { q: 'In which kind of orbit are the GPS satellites?', a: 'Medium Earth orbit (MEO), about 20,200 km up, one orbit every 12 hours', w: ['Low Earth orbit, about 550 km up', 'Geostationary orbit, 24-hour period', 'They are not in orbit; they are on mountains'], sol: 'GPS satellites orbit at about 20,200 km and go around twice a day.' },
        { q: 'Which statement about orbit height and speed is true?', a: 'Lower orbits are faster and take less time to go around', w: ['Higher orbits are faster', 'All satellites take exactly one day to orbit', 'Speed does not depend on height'], sol: 'LEO satellites race around in about 90 minutes at ~7.7 km/s; GEO satellites need 24 hours at ~3.1 km/s.' },
        { q: 'About how long does a low-Earth-orbit satellite like the ISS take to circle the Earth once?', a: 'About 90 minutes', w: ['About 24 hours', 'About 12 hours', 'About 1 minute'], sol: 'At about 400 km, one orbit takes about 92 minutes.' },
        { q: 'Why must geostationary satellites be above the equator?', a: 'An orbit circles the Earth’s center; only an equatorial one can turn in step with the spinning Earth and stay over one spot', w: ['The equator is warmer, so satellites work better', 'The equator is closer to space', 'Rockets can only reach the equator'], sol: 'An orbit tilted from the equator would swing north and south each day, so the satellite would not look fixed.' },
        { q: 'What was the first artificial satellite?', a: 'Sputnik 1, launched by the Soviet Union in 1957', w: ['The ISS, in 1998', 'GPS, in 1995', 'Starlink, in 2019'], sol: 'Sputnik 1 beeped on 20 and 40 MHz for three weeks, and radio amateurs around the world tracked it.' },
        { q: 'Who first suggested using geostationary satellites for worldwide communication, in 1945?', a: 'Science-fiction writer Arthur C. Clarke', w: ['Isaac Newton', 'Hedy Lamarr', 'Guglielmo Marconi'], sol: 'Clarke showed that three satellites in geostationary orbit could cover almost the whole Earth; the orbit is sometimes called the Clarke orbit.' },
        { q: 'Why do LEO satellite internet systems such as Starlink need thousands of satellites?', a: 'Each low satellite sees only a small area and passes overhead in minutes, so many are needed to always have one in view', w: ['Each satellite can only serve one customer', 'LEO satellites break every day', 'Thousands are needed to reach the Moon'], sol: 'A GEO satellite covers about a third of the Earth; a LEO satellite covers a patch a few thousand km across and zooms past.' },
        { q: 'Which orbit gives the shortest signal delay?', a: 'Low Earth orbit (LEO)', w: ['Geostationary orbit (GEO)', 'Medium Earth orbit (MEO)', 'They all have the same delay'], sol: 'Delay = distance ÷ c. LEO is only a few hundred km up, so one trip takes a few milliseconds instead of about 120 ms for GEO.' },
        { q: 'How many geostationary satellites are needed to cover almost all of the Earth (except near the poles)?', a: 'About 3', w: ['About 30', 'About 3000', 'Just 1'], sol: 'Each GEO satellite sees about a third of the globe, so three spaced around the equator cover nearly everything except the polar regions.' },
        { q: 'About how fast does the International Space Station travel?', a: 'About 7.7 km per second (about 28,000 km/h)', w: ['About 7.7 km per hour, walking speed', 'About 300,000 km per second, the speed of light', 'It doesn’t move; it hovers'], sol: 'Low orbits need about 7.7–7.8 km/s. At that speed the ISS crosses the Atlantic in about 15 minutes.' },
        { q: 'How long does a geostationary satellite take to orbit the Earth once?', a: 'One day (about 23 h 56 min)', w: ['About 90 minutes', 'About 12 hours', 'One year'], sol: 'It matches the Earth’s rotation (one sidereal day, 23 h 56 min), so it stays above the same point on the equator.' },
        { q: 'GPS satellites go around the Earth about how many times per day?', a: 'About 2', w: ['About 16', 'Exactly 1', 'About 365'], sol: 'GPS satellites have a period of about 12 hours (11 h 58 min), so about two orbits a day.' },
        { q: 'Astronauts on the ISS see about how many sunrises every day?', a: 'About 16', w: ['1', '2', 'About 365'], sol: 'One orbit takes about 92 minutes, and 1440 ÷ 92 ≈ 16, so they see a sunrise roughly every hour and a half.' },
        { q: 'Why do astronauts float inside the ISS?', a: 'They and the station are falling together around the Earth, so nothing presses them to the floor', w: ['There is no gravity 400 km up', 'The station spins to cancel gravity', 'Air in the station holds them up'], sol: 'Gravity at the ISS is about 90% of the surface value; free fall makes everything float together.' },
        { q: 'Which orbit is best for a satellite that must photograph the whole Earth in detail?', a: 'A low orbit passing over the poles, so the Earth turns beneath it', w: ['Geostationary orbit, which stays over one spot', 'An orbit at the distance of the Moon', 'No orbit — it hovers over each city in turn'], sol: 'A low polar orbit sees fine detail, and as the Earth rotates, each pass covers a new strip; the whole globe is covered in days.' },
        { q: 'What is “space junk” and why does it matter?', a: 'Dead satellites and debris that orbit at high speed and could smash into working satellites', w: ['Old TV channels that no longer broadcast', 'Dust from the Moon', 'Junk mail sent by satellite'], sol: 'At about 7–8 km/s even a small fragment hits like a bullet; operators track debris and steer satellites to avoid it.' },
        { q: 'Why do engineers say GEO satellites sit in a “belt” or “ring”?', a: 'All of them share one circle: 35,786 km above the equator', w: ['They are tied together with cables', 'They orbit the Sun, not the Earth', 'They are spread evenly over the whole sky'], sol: 'There is only one geostationary orbit, so slots along it are shared out internationally.' },
    ];

    const GPSQ = [
        { q: 'How does a GPS receiver find its distance to a satellite?', a: 'It measures how long the satellite’s signal took to arrive and multiplies by the speed of light', w: ['It measures how bright the satellite looks', 'The satellite sends the distance in a text message', 'It bounces a radar pulse off the satellite'], sol: 'Each satellite broadcasts the exact time it sent its signal. Travel time × c = distance.' },
        { q: 'Does your phone send anything to the GPS satellites?', a: 'No — the receiver only listens, so any number of people can use GPS at once', w: ['Yes, it sends your location to them', 'Yes, it pays a small fee each time', 'Only when you open a map'], sol: 'GPS is one-way. Apps that share your location send it over cellular or Wi-Fi, not to the satellites.' },
        { q: 'Why does GPS need at least 4 satellites for a position in 3D?', a: 'There are four unknowns: x, y, z and the error in the receiver’s cheap clock', w: ['Because there are four directions: north, south, east, west', 'One satellite per corner of the map', 'Because GPS satellites only work in groups of four'], sol: 'Three distances fix a point in space if the clock were perfect; the fourth measurement solves for the clock error too.' },
        { q: 'Why do GPS satellites carry atomic clocks?', a: 'A timing error of just 1 ns means about 30 cm of distance error', w: ['To show the time on your phone’s lock screen only', 'To count how many people use GPS', 'Atomic clocks make the signal louder'], sol: 'Light travels about 30 cm in a nanosecond, so the satellites’ clocks must agree to within a few nanoseconds.' },
        { q: 'What does relativity do to GPS satellite clocks?', a: 'They run about 38 µs per day fast compared with clocks on the ground, so they are adjusted', w: ['Nothing — relativity only matters near black holes', 'They stop completely', 'They run about 38 minutes per day slow'], sol: 'Weaker gravity makes them run fast (+45 µs/day); their speed makes them run slow (−7 µs/day). Net +38 µs/day, which would grow into about 11 km of error per day.' },
        { q: 'On which frequency does the main civilian GPS signal (L1) broadcast?', a: '1575.42 MHz', w: ['2.4 GHz', '88.1 MHz', '13.56 MHz'], sol: 'GPS L1 is 1575.42 MHz (wavelength about 19 cm); newer satellites add L2 and L5 signals.' },
        { q: 'Why does GPS often fail indoors or in deep canyons between tall buildings?', a: 'The signals are extremely weak and are blocked or reflected by walls and buildings', w: ['GPS signals are sound waves', 'GPS only works when you are moving', 'Satellites switch off over cities'], sol: 'GPS signals reach the ground at about −130 dBm — weaker than the background noise. Reflections also make the travel time wrong.' },
        { q: 'About how many GPS satellites are in service?', a: 'About 31', w: ['About 3', 'About 3000', 'Exactly 1'], sol: 'The system needs 24, and around 31 operational satellites in six orbital planes give extra coverage.' },
        { q: 'What is trilateration?', a: 'Finding a position from distances to known points, where the circles (or spheres) cross', w: ['Measuring angles with a telescope', 'Guessing by the strongest signal', 'Sending three messages to the satellite'], sol: 'One distance puts you on a circle (sphere), two narrow it to two points, three pick out one.' },
        { q: 'With distances to only two stations on a flat map, where can you be?', a: 'At either of the two points where the circles cross', w: ['Exactly one point', 'Anywhere on a straight line', 'Anywhere at all'], sol: 'Two circles usually meet at two points; a third distance decides which one.' },
        { q: 'Besides GPS (USA), which are other global satellite navigation systems?', a: 'Galileo (Europe), GLONASS (Russia) and BeiDou (China)', w: ['Wi-Fi, Bluetooth and NFC', 'AM, FM and shortwave', 'There are no others'], sol: 'Most phones use several systems at once, so they see many more satellites and get faster, more accurate fixes.' },
        { q: 'Each GPS satellite broadcasts two key pieces of information. What are they?', a: 'The exact time the signal was sent and where the satellite is (its orbit)', w: ['Your position and your speed', 'A map and the weather', 'The number of users and their names'], sol: 'Knowing when the signal left and where the satellite was lets the receiver compute the distance and then its own position.' },
        { q: 'Your phone gets a location much faster when it has mobile data. Why?', a: 'It downloads the satellites’ orbit data from the internet instead of waiting to receive it slowly from the satellites (assisted GPS)', w: ['Mobile data makes the satellites closer', 'Phone towers are GPS satellites', 'Data makes radio waves travel faster'], sol: 'GPS sends orbit data at only 50 bits per second, which takes time. A-GPS fetches it over the network in a moment.' },
        { q: 'Why doesn’t the GPS receiver need an atomic clock of its own?', a: 'Using a fourth satellite, it solves for its own clock error along with its position', w: ['It borrows the satellite’s clock through the antenna', 'Its clock does not matter at all', 'Phones contain tiny atomic clocks'], sol: 'Every distance is wrong by the same clock error × c. One extra equation lets the receiver find that error and remove it.' },
        { q: 'Your phone also uses Wi-Fi and cell towers to find its location. Why?', a: 'They help indoors and in cities where GPS signals are weak or blocked, and give a quick first guess', w: ['GPS satellites do not work for phones', 'Wi-Fi routers are tiny satellites', 'Cell towers measure your height'], sol: 'Phones combine satellite navigation with known positions of Wi-Fi networks and towers for faster, more reliable fixes.' },
        { q: 'What is the wavelength of the GPS L1 signal (1575.42 MHz), roughly?', a: 'About 19 cm', w: ['About 19 m', 'About 1.9 mm', 'About 1.9 km'], sol: 'λ = 3 × 10⁸ ÷ 1.57542 × 10⁹ ≈ 0.19 m — which is why GPS antennas are only a few cm across.' },
    ];

    const SYSTEMS = [
        { q: 'Satellite TV in North America mostly uses the Ku band, around 12 GHz. Roughly what is the wavelength?', a: 'About 2.5 cm', w: ['About 2.5 m', 'About 25 m', 'About 2.5 mm'], sol: 'λ = 3 × 10⁸ ÷ 12 × 10⁹ = 0.025 m = 2.5 cm — short enough for a small dish to focus.' },
        { q: 'Why does satellite TV sometimes break up in a heavy rainstorm (rain fade)?', a: 'Raindrops absorb and scatter the short Ku-band waves', w: ['Rain makes the satellite move', 'Thunder is louder than the signal', 'Clouds reflect all radio waves back to space'], sol: 'Wavelengths of a few cm are comparable to raindrops; heavy rain weakens the signal by several dB.' },
        { q: 'In the USA, which way do satellite TV dishes usually point?', a: 'Toward the southern sky, where the geostationary satellites sit above the equator', w: ['Straight up', 'Toward the North Star', 'Toward the nearest cell tower'], sol: 'From the Northern Hemisphere, the equator — and the GEO belt above it — is to the south.' },
        { q: 'What does the curved dish of a satellite antenna do?', a: 'It reflects the weak signal from a wide area onto a small feed at its focus', w: ['It makes the signal louder by spinning', 'It turns radio waves into light', 'It stores the TV channels'], sol: 'A parabolic dish collects energy over its whole area and concentrates it, like a magnifying glass for radio.' },
        { q: 'Why can a video call over a geostationary satellite feel awkward?', a: 'Each reply waits about half a second for signals to go up, down, and back again', w: ['GEO satellites have bad microphones', 'The picture must travel by cable to space', 'GEO links can only carry text'], sol: 'Up and down to GEO is about 0.24 s each way, so a question and its answer take about 0.48 s.' },
        { q: 'Satellite phones such as Iridium work almost everywhere on Earth. How?', a: 'A network of 66 low-orbit satellites passes calls from satellite to satellite', w: ['They use extra-tall cell towers', 'They bounce signals off the Moon', 'They only work near the equator'], sol: 'Iridium satellites (about 780 km up) are linked to each other, so a call can travel across the sky to a ground station anywhere.' },
        { q: 'Why does low-orbit (LEO) satellite internet have much lower delay than GEO internet?', a: 'LEO satellites are about 60 times closer, so signals travel a much shorter distance', w: ['LEO signals travel faster than light', 'GEO satellites are slow computers', 'LEO satellites don’t use radio'], sol: 'Delay = distance ÷ c. 550 km instead of 35,786 km cuts the trip from about 120 ms to about 2 ms.' },
        { q: 'A LEO internet dish on a roof doesn’t point at one fixed spot. Why?', a: 'The satellites move across the sky in minutes, so the dish steers its beam electronically from one to the next', w: ['It is pointed at the Sun for power', 'It follows the Moon', 'It points at the nearest cell tower'], sol: 'Flat “phased-array” dishes steer their beam without moving parts, handing over between satellites like a phone between cells.' },
        { q: 'Some new smartphones can send emergency texts via satellite. Why only short texts?', a: 'A phone’s tiny antenna and low power give a very weak link, so only a slow data rate is possible', w: ['Satellites can only read capital letters', 'Satellites are too cold for video', 'The law forbids pictures from space'], sol: 'Link budget: with little power and gain over hundreds of km, the data rate must be low to beat the noise.' },
        { q: 'Which is an advantage of a GEO satellite over LEO satellites for TV broadcasting?', a: 'One satellite covers a whole continent and stays fixed, so cheap dishes can point at it permanently', w: ['GEO satellites have shorter delay', 'GEO satellites are closer to Earth', 'GEO satellites need no power'], sol: 'For one-way TV, delay doesn’t matter, but huge fixed coverage does — perfect for GEO.' },
        { q: 'Which was the first communications satellite to relay live TV across the Atlantic (1962)?', a: 'Telstar', w: ['Sputnik', 'Hubble', 'Voyager'], sol: 'Telstar was a low-orbit satellite, so it could only relay for about 20 minutes per pass.' },
        { q: 'Why do satellites at the same frequency need to be spaced apart along the geostationary belt?', a: 'So that a dish aimed at one satellite doesn’t pick up its neighbors’ signals', w: ['So they don’t crash because they move at different speeds', 'To share sunlight fairly', 'Because radio waves need room to turn around'], sol: 'GEO satellites using the same band are placed a few degrees apart; a dish’s narrow beam then sees only one.' },
    ];

    const pool = list => rng => { const it = rng.pick(list); return mk(it.q, CA.mc(rng, it.a, it.w), it.sol, { kind: 'pool', a: it.a }); };

    // Real satellites with altitude (km) and period (minutes), for orbit problems.
    const SATS = [
        { n: 'The International Space Station', h: 420, T: 92.9 },
        { n: 'The Hubble Space Telescope', h: 535, T: 95.4 },
        { n: 'A Starlink satellite', h: 550, T: 95.6 },
        { n: 'An Iridium satellite', h: 780, T: 100.4 },
        { n: 'A polar weather satellite', h: 830, T: 101.4 },
        { n: 'A GLONASS navigation satellite', h: 19100, T: 675.7 },
        { n: 'A GPS satellite', h: 20200, T: 718 },
        { n: 'A Galileo navigation satellite', h: 23222, T: 844.8 },
        { n: 'A geostationary satellite', h: 35786, T: 1436.1 },
        { n: 'China’s Tiangong space station', h: 390, T: 92.2 },
        { n: 'The Landsat 9 satellite', h: 705, T: 98.9 },
        { n: 'A OneWeb satellite', h: 1200, T: 109.4 },
        { n: 'A BeiDou navigation satellite (MEO)', h: 21528, T: 773.2 },
    ];

    // ── Lesson ───────────────────────────────────────────────────────────
    CA.register({
        id: 12,

        tutorial: [
            {
                h: 'What is a satellite, and why doesn’t it fall?',
                html: R`
                <p>A <strong>satellite</strong> is anything that orbits a planet. The Moon is a natural one; since <strong>Sputnik 1</strong>
                   in 1957, people have launched thousands of artificial ones for TV, internet, phone calls, weather,
                   science — and navigation.</p>
                <p>Here is the surprising part: a satellite <em>is</em> falling. Imagine throwing a ball sideways from a very tall
                   mountain. Throw it faster and it lands farther away. Throw it at about 7.8 km/s (28,000 km/h) and the ground
                   curves away beneath it as fast as it falls — it falls <em>around</em> the Earth forever. That is an orbit.
                   (Isaac Newton described this “cannonball” idea over 300 years ago.)</p>
                <div class="ca-key"><strong>Key idea.</strong> Gravity is still strong up there — about 90% of its surface
                   strength at the height of the Space Station. Astronauts float because they and their station are falling together.</div>
                <p>For communication, a satellite is a <strong>relay station in the sky</strong>: it receives a signal from the
                   ground (the <strong>uplink</strong>), amplifies it, changes its frequency, and sends it back down (the
                   <strong>downlink</strong>) to a huge area at once. Because it is so high, it can “see” places thousands of
                   kilometers apart — over oceans, deserts and mountains where no cable or tower could reach.</p>`,
            },
            {
                h: 'Three kinds of orbit: LEO, MEO and GEO',
                html: R`
                <p>The higher the orbit, the slower the satellite moves and the longer it takes to go around:</p>
                ${F.row(F.cap(orbitsFig(), 'drawn to scale — low orbits hug the Earth'))}
                <table>
                    <tr><th>Orbit</th><th>Height</th><th>One orbit takes</th><th>Examples</th></tr>
                    <tr><td><strong>LEO</strong> (low Earth orbit)</td><td>about 300–2000 km</td><td>about 90–120 min</td><td>ISS (~400 km), Starlink (~550 km), Iridium (~780 km)</td></tr>
                    <tr><td><strong>MEO</strong> (medium Earth orbit)</td><td>about 2000–35,000 km</td><td>a few hours to under a day</td><td>GPS (~20,200 km, 12 h), Galileo, GLONASS</td></tr>
                    <tr><td><strong>GEO</strong> (geostationary)</td><td>35,786 km above the equator</td><td>1 day (23 h 56 min)</td><td>TV broadcast, weather, some internet</td></tr>
                </table>
                <p>A <strong>geostationary</strong> satellite circles in step with the spinning Earth, so from the ground it seems to
                   hang still in the sky. That is why a TV dish can be bolted in place, pointing at one spot (to the south, from the US).
                   The writer Arthur C. Clarke suggested this in 1945: three GEO satellites could cover almost the whole planet.</p>
                <p>Orbital speed is the distance around the orbit divided by the time:</p>
                <div class="ca-formula">\[ v = \frac{2\pi r}{T}, \qquad r = R_{\text{Earth}} + h \approx 6371\ \text{km} + h \]</div>
                <div class="ca-warn">Use the distance from the Earth’s <strong>center</strong>, not the height above the ground. For the
                   ISS, \(r = 6371 + 420 = 6791\) km, and \(v = \frac{2\pi\times6791}{92.9\times60}\approx7.66\) km/s.</div>`,
            },
            {
                h: 'Signal delay: even light takes time',
                html: R`
                <p>Radio waves travel at the speed of light, \(c = 300{,}000\) km/s — fast, but space is big.</p>
                <div class="ca-formula">\[ t = \frac{d}{c}, \qquad c = 300{,}000\ \text{km/s} = 300\ \text{km per ms} \]</div>
                ${F.row(bounceFig('35,786 km', '35,786 km', 'GEO satellite'))}
                <ul>
                    <li><strong>Up to GEO</strong> (directly below it): \(35{,}786 \div 300{,}000 \approx 0.119\) s \(\approx 119\) ms.</li>
                    <li><strong>Up and back down</strong> to another ground station: about \(2 \times 119 \approx 239\) ms.</li>
                    <li><strong>A question and its answer</strong> (up, down, up, down): about 477 ms — nearly half a second. Real paths are
                        slanted and a little longer, so GEO calls have awkward pauses of about half a second.</li>
                    <li><strong>LEO at 550 km</strong>: \(550 \div 300{,}000 \approx 0.0018\) s \(\approx 1.8\) ms one way — fine for gaming and video calls.</li>
                </ul>
                <div class="ca-tip"><strong>Units trick:</strong> light covers 300 km in 1 ms, 300 m in 1 µs and 30 cm in 1 ns.
                   So kilometers ÷ 300 = milliseconds.</div>
                <div class="ca-warn">Read carefully: “one way”, “up and down” (twice the height) and “round trip for a reply”
                   (four times the height) are different questions.</div>`,
            },
            {
                h: 'Satellite TV, internet and phones',
                html: R`
                <p><strong>Satellite TV.</strong> Broadcast satellites in GEO send hundreds of channels to a whole continent. In North
                   America they mostly use the <strong>Ku band</strong> around 12 GHz, where \(\lambda = \frac{3\times10^8}{12\times10^9} = 2.5\) cm.
                   The <strong>dish</strong> is a curved (parabolic) mirror that collects the weak signal over its whole area and focuses it onto
                   a small <strong>feed</strong> (the LNB) in front of it.</p>
                ${F.row(dishFig())}
                <p>Short waves have a downside: heavy rain absorbs them (<strong>rain fade</strong>), so the picture may freeze in a storm.</p>
                <p><strong>Satellite internet.</strong> Older services use GEO satellites — they cover a huge area, but every click waits about
                   half a second. Newer <strong>LEO constellations</strong> such as Starlink fly about 60 times lower, so the delay is only
                   tens of milliseconds end to end. The price: a low satellite sees a small patch of Earth and crosses the sky in a few minutes,
                   so <strong>thousands</strong> of satellites are needed (Starlink alone launched more than 6,000 by the mid-2020s). Flat dishes
                   steer their beams electronically from one satellite to the next.</p>
                <p><strong>Satellite phones.</strong> Iridium’s 66 active LEO satellites (about 780 km up) relay calls between each other, so a
                   phone works on any ocean or pole. Some new smartphones can even send short emergency texts through satellites — slowly,
                   because a phone’s tiny antenna makes a very weak link.</p>
                <div class="ca-key"><strong>GEO vs LEO.</strong> GEO: few satellites, fixed dishes, long delay. LEO: short delay, but
                   thousands of fast-moving satellites and tracking antennas.</div>`,
            },
            {
                h: 'GPS: a clock in the sky',
                html: R`
                <p>The <strong>Global Positioning System</strong> (run by the US Space Force) has about <strong>31 satellites</strong> in medium
                   Earth orbit, about 20,200 km up, in six orbital planes, each going around twice a day. From almost anywhere on Earth, a
                   receiver can see at least four of them.</p>
                ${F.row(gpsFig())}
                <p>Each satellite carries <strong>atomic clocks</strong> and continuously broadcasts:</p>
                <ul>
                    <li>the exact <strong>time</strong> the signal left the satellite, and</li>
                    <li>where the satellite <strong>is</strong> (its orbit data).</li>
                </ul>
                <p>The main civilian signal, <strong>L1</strong>, is at <strong>1575.42 MHz</strong> (\(\lambda\approx19\) cm). By the time it
                   reaches you it is incredibly weak — about −130 dBm, below the background noise — and receivers dig it out with clever
                   correlation tricks.</p>
                <div class="ca-key"><strong>Your receiver only listens.</strong> It sends nothing to the satellites, so GPS works for
                   any number of users and cannot itself track you. (Apps that share your location send it over cellular or Wi-Fi.)</div>
                <p>Other countries run similar systems: <strong>Galileo</strong> (Europe), <strong>GLONASS</strong> (Russia) and
                   <strong>BeiDou</strong> (China). Most phones use several at once.</p>`,
            },
            {
                h: 'From travel time to distance',
                html: R`
                <p>The receiver compares the time stamp in the signal with its own clock. The difference is the travel time \(t\):</p>
                <div class="ca-formula">\[ d = c \times t \]</div>
                <p>A GPS signal from directly overhead travels about 20,200 km, which takes \(20{,}200 \div 300{,}000\approx 0.067\) s = 67 ms.
                   From a satellite near the horizon it can take over 80 ms.</p>
                <table>
                    <tr><th>Timing error</th><th>Distance error</th></tr>
                    <tr><td>1 ms</td><td>300 km</td></tr>
                    <tr><td>1 µs</td><td>300 m</td></tr>
                    <tr><td>1 ns</td><td>30 cm</td></tr>
                </table>
                <div class="ca-warn"><strong>Every nanosecond counts.</strong> To find you within a few meters, the timing must be good
                   to about 10 ns. That is why the satellites carry atomic clocks — and why GPS is also the world’s most widely used clock
                   for phone networks, power grids and banks.</div>
                <p><strong>Relativity is real.</strong> Satellite clocks feel weaker gravity (which makes them run fast, about +45 µs per day,
                   by general relativity) and move fast (which makes them run slow, about −7 µs per day, by special relativity). Net: they gain
                   about <strong>38 µs per day</strong>. Uncorrected, that is \(38\ \mu\text{s} \times 300\ \text{m}/\mu\text{s}\approx 11\) km
                   of error every day! So the clocks are deliberately built to tick slightly slow before launch.</p>`,
            },
            {
                h: 'Trilateration: where the circles cross',
                html: R`
                <p>Knowing your distance to one point puts you somewhere on a <strong>circle</strong> around it (on a flat map). A second
                   distance cuts that to the <strong>two</strong> points where the circles cross. A third picks out <strong>one</strong>.
                   This is <strong>trilateration</strong>.</p>
                ${F.row(F.cap(trilatFig([[2, 2, 5], [10, 2, 5], [11, 5, 5]], { points: [[6, 5, 'P']] }), 'S1 (2, 2), S2 (10, 2), S3 (11, 5): the three circles of radius 5 meet only at P (6, 5)'))}
                <p>Check P = (6, 5): to S1, \(\sqrt{4^2+3^2}=5\) ✓; to S2, \(\sqrt{4^2+3^2}=5\) ✓; to S3, \(\sqrt{5^2+0^2}=5\) ✓.
                   Circles S1 and S2 also cross at (6, −1), but that point is \(\sqrt{25+36}\approx7.8\) km from S3, so the third
                   distance rules it out. Always check every distance!</p>
                <p><strong>Solving with algebra.</strong> Each circle gives an equation \((x-x_i)^2+(y-y_i)^2=d_i^2\). Subtract one equation from
                   another: the \(x^2\) and \(y^2\) cancel, leaving a straight line. Two such lines meet at the answer.</p>
                <p><strong>In 3D</strong>, each distance gives a <strong>sphere</strong> around a satellite, and three spheres meet at two points
                   (one is usually far out in space). But your receiver’s clock is cheap quartz, not atomic, so every measured time is off by the
                   same amount. That is a fourth unknown — so GPS needs <strong>four satellites</strong>: unknowns \(x, y, z\) and the clock error.</p>
                <div class="ca-key"><strong>Key idea.</strong> 2 distances on a map → 2 possible points; 3 → one point. In space with an imperfect
                   clock: 4 satellites for \(x, y, z\) and time.</div>`,
            },
        ],

        summary: [
            { topic: 'Orbits', points: [
                'A satellite falls around the Earth. Lower = faster, shorter period.',
                'LEO ~300–2000 km (~90 min); MEO: GPS ~20,200 km (12 h); GEO 35,786 km (24 h, fixed in the sky).',
                'v = 2πr ÷ T with r = 6371 km + height.',
            ] },
            { topic: 'Delay', points: [
                't = d ÷ c; c = 300 km per ms.',
                'GEO: ~120 ms up, ~240 ms up-and-down, ~480 ms for a reply. LEO: a few ms.',
                'LEO internet needs thousands of satellites; GEO TV needs few.',
            ] },
            { topic: 'Satellite systems', points: [
                'TV: GEO, Ku band ~12 GHz (λ ≈ 2.5 cm), parabolic dish, rain fade.',
                'Sat phones: Iridium’s 66 LEO satellites.',
            ] },
            { topic: 'GPS', points: [
                '~31 satellites broadcast time + position on L1 = 1575.42 MHz; receivers only listen.',
                'd = c × t: 1 µs → 300 m, 1 ns → 30 cm. Relativity: ~38 µs/day.',
                'Trilateration: 3 circles in 2D; 4 satellites for x, y, z and clock.',
            ] },
        ],

        examples: [
            {
                title: 'Delay to a geostationary satellite',
                q: R`A ground station sends a signal to a geostationary satellite 36,000 km away, which relays it to another station also 36,000 km away. Find the one-way delay (station to station) and the delay before the sender hears a reply sent back the same way. Use \(c = 300{,}000\) km/s.`,
                fig: bounceFig('36,000 km', '36,000 km', 'GEO satellite'),
                steps: [
                    R`Station to station: \(36{,}000 + 36{,}000 = 72{,}000\) km.`,
                    R`\(t = \frac{72{,}000}{300{,}000} = 0.24\) s \(= 240\) ms.`,
                    R`A reply makes the same trip back: \(2\times240 = 480\) ms, about half a second.`,
                ],
                answer: '240 ms one way; 480 ms for a reply',
            },
            {
                title: 'LEO versus GEO',
                q: R`A Starlink satellite is 550 km overhead. How long does a signal take to go up and back down to the ground? How many times shorter is that than the same trip via GEO (35,786 km)?`,
                steps: [
                    R`LEO: \(2\times550 = 1100\) km; \(1100 \div 300{,}000 \approx 0.00367\) s \(\approx 3.67\) ms.`,
                    R`GEO: \(2\times35{,}786 = 71{,}572\) km; \(\approx 238.6\) ms.`,
                    R`Ratio: \(35{,}786 \div 550 \approx 65\) times shorter (the ratio of the heights).`,
                ],
                answer: 'about 3.7 ms; about 65 times shorter',
            },
            {
                title: 'GPS distance from travel time',
                q: R`A GPS signal takes 72 ms to reach a receiver. How far away is the satellite? If the timing were off by 50 ns, how big would the distance error be?`,
                steps: [
                    R`\(d = c\times t = 300{,}000\ \text{km/s}\times0.072\ \text{s} = 21{,}600\) km.`,
                    R`Light travels 30 cm per ns, so 50 ns \(\to 50\times30 = 1500\) cm.`,
                    R`Error \(= 15\) m.`,
                ],
                answer: '21,600 km; 15 m',
            },
            {
                title: 'How fast does a GPS satellite move?',
                q: R`A GPS satellite orbits 20,200 km above the ground and takes 718 minutes (about 12 hours) per orbit. Find its speed in km/s. (Earth’s radius: 6371 km.)`,
                steps: [
                    R`Orbit radius: \(r = 6371 + 20{,}200 = 26{,}571\) km.`,
                    R`Circumference: \(2\pi\times26{,}571\approx166{,}950\) km.`,
                    R`Time: \(718\times60 = 43{,}080\) s. \(v = 166{,}950 \div 43{,}080\approx3.88\) km/s.`,
                ],
                answer: R`about 3.88 km/s`,
            },
            {
                title: 'Trilateration on a grid',
                q: R`Three stations are at S1 (1, 2), S2 (9, 2) and S3 (5, 8). A receiver is 5 km from S1, 5 km from S2 and 3 km from S3 (grid units are km). Where is it?`,
                fig: trilatFig([[1, 2, 5], [9, 2, 5], [5, 8, 3]], { points: [[5, 5, 'P']] }),
                steps: [
                    R`S1 and S2 are both 5 km away, so the receiver is on the line halfway between them: \(x = 5\).`,
                    R`From S1: \((5-1)^2 + (y-2)^2 = 25\), so \((y-2)^2 = 9\) and \(y = 5\) or \(y = -1\).`,
                    R`Check S3 (5, 8): \((5, 5)\) is \(3\) km away ✓; \((5,-1)\) is 9 km away ✗.`,
                ],
                answer: '(5, 5)',
            },
            {
                title: 'Relativity and GPS',
                q: R`GPS satellite clocks gain about 38 µs per day relative to ground clocks. If this were not corrected, how large a distance error would build up in one day? In one hour?`,
                steps: [
                    R`Light travels 300 m in 1 µs.`,
                    R`One day: \(38\times300 = 11{,}400\) m \(= 11.4\) km.`,
                    R`One hour: \(11.4 \div 24 = 0.475\) km \(= 475\) m. Useless for navigation — so the clocks are corrected.`,
                ],
                answer: '11.4 km per day; 475 m per hour',
            },
        ],

        practice: [
            { id: 'orbit-facts', name: 'Orbits: LEO, MEO and GEO', level: 1, gen: pool(ORBITS) },
            {
                id: 'signal-delay', name: 'Signal delay: t = d ÷ c', level: 1,
                gen(rng) {
                    const T = [
                        { to: 'the International Space Station overhead', lo: 402, hi: 432, step: 3 },
                        { to: 'a Starlink satellite directly overhead', lo: 480, hi: 650, step: 3 },
                        { to: 'an Iridium satellite', lo: 780, hi: 1500, step: 3 },
                        { to: 'a GPS satellite', lo: 20100, hi: 25800, step: 300 },
                        { to: 'a geostationary satellite', lo: 35790, hi: 41000, step: 30 },
                        { to: 'the Moon', lo: 357000, hi: 405000, step: 3000 },
                    ];
                    const t = rng.pick(T), d = t.lo + t.step * rng.int(0, Math.floor((t.hi - t.lo) / t.step)), ms = CA.round(d / 300, 6);
                    const sec = ms >= 1000;
                    return mk(R`A radio signal travels ${comma(d)} km to ${t.to}. How long does it take, in ${sec ? 'seconds' : 'milliseconds'}? (c = 300,000 km/s.)`,
                        N(CA.round(sec ? ms / 1000 : ms, 4), sec ? 's' : 'ms'), R`\(t = \frac{${tn(d)}}{300{,}000} = ${tn(ms / 1000, 5)}\) s${sec ? '' : R` \(= ${tn(ms)}\) ms`}.`, { kind: 0, d, sec });
                },
            },
            {
                id: 'gps-distance', name: 'Distance from travel time: d = c × t', level: 1,
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) {
                        const ms = rng.int(66, 88);
                        return mk(R`A GPS signal takes ${ms} ms to reach a receiver. How far away is the satellite, in km? (c = 300,000 km/s.)`,
                            N(300 * ms, 'km'), R`\(d = 300{,}000\ \text{km/s}\times${ms / 1000}\ \text{s} = ${tn(300 * ms)}\) km.`, { kind, ms });
                    }
                    if (kind === 1) {
                        const us = rng.pick([0.5, 1, 2, 3, 4, 5, 10, 20, 0.1, 0.2, 1.5]);
                        return mk(R`A GPS receiver’s timing is off by ${us} µs. How many meters of distance error does that cause? (Light travels 300 m per µs.)`,
                            N(300 * us, 'm'), R`\(${us}\times300 = ${tn(300 * us)}\) m.`, { kind, us });
                    }
                    if (kind === 2) {
                        const ns = rng.pick([1, 2, 3, 5, 10, 15, 20, 25, 30, 40, 50, 100]);
                        const inM = ns * 30 >= 300;
                        return mk(R`A timing error of ${ns} ns in a GPS measurement causes how large a distance error, in ${inM ? 'meters' : 'centimeters'}? (Light travels 30 cm per ns.)`,
                            N(inM ? ns * 0.3 : ns * 30, inM ? 'm' : 'cm'), R`\(${ns}\times30 = ${ns * 30}\) cm${inM ? R` \(= ${tn(ns * 0.3)}\) m` : ''}.`, { kind, ns, inM });
                    }
                    const d = 300 * rng.int(67, 86);
                    return mk(R`A GPS satellite is ${comma(d)} km from a receiver. How many milliseconds does its signal take to arrive? (c = 300,000 km/s.)`,
                        N(d / 300, 'ms'), R`\(t = ${tn(d)} \div 300{,}000 = ${tn(d / 300000, 4)}\) s \(= ${d / 300}\) ms.`, { kind, d });
                },
            },
            {
                id: 'sat-wavelength', name: 'Satellite frequencies and wavelengths', level: 1,
                gen(rng) {
                    const FQ = [
                        ['Satellite TV (Ku band)', 12e9, '12 GHz'], ['A Ku-band satellite downlink', 10e9, '10 GHz'], ['A C-band satellite downlink', 4e9, '4 GHz'],
                        ['A Ka-band satellite internet downlink', 20e9, '20 GHz'], ['A Ka-band satellite uplink', 30e9, '30 GHz'], ['A Ku-band uplink', 15e9, '15 GHz'],
                        ['The GPS L1 signal', 1575.42e6, '1575.42 MHz'], ['The GPS L2 signal', 1227.6e6, '1227.60 MHz'], ['The GPS L5 signal', 1176.45e6, '1176.45 MHz'],
                        ['An Iridium satellite phone', 1.62e9, '1620 MHz'], ['A weather satellite image downlink', 1.7e9, '1700 MHz'], ['Sputnik 1’s beacon', 20e6, '20 MHz'],
                        ['A C-band uplink', 6e9, '6 GHz'], ['A Ku-band TV channel', 12.5e9, '12.5 GHz'], ['A Ka-band link', 25e9, '25 GHz'],
                    ];
                    if (rng.bool(0.4)) {
                        const D = rng.pick([45, 50, 60, 75, 90, 100, 120, 180, 240, 300]), fg = rng.pick([4, 6, 10, 11, 12, 14, 15, 20, 30]), lam = 30 / fg, k = D / lam;
                        return mk(R`A satellite dish is ${D} cm across and receives signals at ${fg} GHz. How many wavelengths wide is the dish? (c = 3 × 10⁸ m/s. Round to 1 decimal place if needed.)`,
                            AW(CA.round(k, 1), 'wavelengths', 0.01), R`\(\lambda = \frac{3\times10^8}{${fg}\times10^9} = ${tn(lam, 4)}\) cm. \(${D}\div${tn(lam, 4)}\approx${tn(k, 1)}\) wavelengths. (The more wavelengths across, the narrower the beam.)`, { kind: 1, D, fg });
                    }
                    const [what, f, ft] = rng.pick(FQ), cm = 3e10 / f, inM = cm >= 1000;
                    const v = inM ? cm / 100 : cm, u = inM ? 'm' : 'cm', clean = Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6;
                    return mk(R`${what} uses ${ft}. What is its wavelength, in ${u}? (c = 3 × 10⁸ m/s.${clean ? '' : ' Round to 3 significant figures.'})`,
                        clean ? N(v, u) : AW(sig(v, 3), u, 0.01), R`\(\lambda = \frac{3\times10^8}{${tn(f, 0)}} ${clean ? '=' : R`\approx`} ${tn(clean ? v : sig(v, 4))}\) ${u}.`, { kind: 0, f, inM });
                },
            },
            {
                id: 'geo-delay', name: 'Delays through a GEO satellite', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2), d1 = 300 * rng.int(120, 136), d2 = rng.bool(0.5) ? d1 : 300 * rng.int(120, 136);
                    if (kind === 0) {
                        const ms = (d1 + d2) / 300;
                        return mk(R`A TV studio sends a signal up to a geostationary satellite ${comma(d1)} km away, which beams it down to a home ${comma(d2)} km away. What is the delay from studio to home, in ms? (c = 300,000 km/s.)`,
                            N(ms, 'ms'), R`Path: \(${tn(d1)} + ${tn(d2)} = ${tn(d1 + d2)}\) km. \(t = ${tn(d1 + d2)} \div 300{,}000 = ${tn(ms / 1000)}\) s \(= ${ms}\) ms.`, { kind, d1, d2 }, bounceFig(`${comma(d1)} km`, `${comma(d2)} km`, 'GEO satellite'));
                    }
                    if (kind === 1) {
                        const ms = 2 * (d1 + d2) / 300;
                        return mk(R`Two people talk over a geostationary satellite link. The satellite is ${comma(d1)} km from one and ${comma(d2)} km from the other. After one finishes a sentence, how many ms pass before they can hear the first word of the reply (ignore thinking time)?`,
                            N(ms, 'ms'), R`One way: \(${tn(d1 + d2)} \div 300{,}000 = ${tn((d1 + d2) / 300)}\) ms. Reply: there and back \(= ${tn(ms)}\) ms — about half a second.`, { kind, d1, d2 }, bounceFig(`${comma(d1)} km`, `${comma(d2)} km`, 'GEO satellite'));
                    }
                    const extra = rng.pick([10, 20, 30, 40, 50, 60]), tot = (d1 + d2) / 300 + extra;
                    return mk(R`A web request goes from a home dish up to a GEO satellite (${comma(d1)} km) and down to a ground station (${comma(d2)} km); the internet then takes ${extra} ms more to reach the website. How long, in ms, does the request take to reach the website?`,
                        N(tot, 'ms'), R`Space part: \((${tn(d1)}+${tn(d2)})\div300{,}000 = ${tn((d1 + d2) / 300)}\) ms. Total: \(${tn((d1 + d2) / 300)} + ${extra} = ${tn(tot)}\) ms.`, { kind, d1, d2, extra });
                },
            },
            {
                id: 'leo-vs-geo', name: 'LEO versus GEO delay', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2), h = rng.pick([300, 360, 450, 480, 540, 600, 750, 900, 1200, 1500]);
                    if (kind === 0) {
                        const ms = 2 * h / 300;
                        return mk(R`A LEO satellite is ${comma(h)} km directly overhead. How long, in ms, does a signal take to go up to it and back down to a ground station directly below? (c = 300,000 km/s.)`,
                            N(ms, 'ms'), R`Path: \(2\times${h} = ${2 * h}\) km. \(t = ${2 * h} \div 300{,}000 = ${tn(ms / 1000, 4)}\) s \(= ${tn(ms)}\) ms.`, { kind, h });
                    }
                    if (kind === 1) {
                        const H = rng.pick([35786, 36000]), ratio = H / h, shown = sig(ratio, 3);
                        return mk(R`Compare a LEO satellite ${comma(h)} km up with a GEO satellite ${comma(H)} km up (both directly overhead). How many times longer is the delay via GEO? Round to 3 significant figures.`,
                            AW(shown, 'times', 0.01), R`Delay is proportional to distance: \(${tn(H)} \div ${h} \approx ${tn(shown)}\).`, { kind, h, H });
                    }
                    const H = 36000, diff = 4 * (H - h) / 300;
                    return mk(R`For a reply (up, down, up, down), how many ms faster is a LEO link ${comma(h)} km up than a GEO link ${comma(H)} km up? Assume both satellites are directly overhead. (c = 300,000 km/s.)`,
                        N(diff, 'ms'), R`Each round trip covers 4 times the height. GEO: \(4\times36{,}000\div300 = 480\) ms. LEO: \(4\times${h}\div300 = ${tn(4 * h / 300)}\) ms. Difference: \(${tn(diff)}\) ms.`, { kind, h, H });
                },
            },
            {
                id: 'orbit-period', name: 'Orbits per day and orbit times', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2), s = rng.pick(SATS);
                    if (kind === 0) {
                        const per = 1440 / s.T, shown = CA.round(per, 1);
                        return mk(R`${s.n} takes ${pn(s.T)} minutes to orbit once. How many orbits does it make in one day (1440 minutes)? Round to 1 decimal place.`,
                            AW(shown, 'orbits', 0.005), R`\(1440 \div ${s.T} \approx ${tn(shown, 1)}\) orbits per day.`, { kind, T: s.T });
                    }
                    if (kind === 1) {
                        const k = rng.int(2, 12), hrs = k * s.T / 60, shown = CA.round(hrs, 1);
                        return mk(R`${s.n} takes ${pn(s.T)} minutes per orbit. How many hours does it take to complete ${k} orbits? Round to 1 decimal place.`,
                            AW(shown, 'h', 0.005), R`\(${k}\times${s.T} = ${tn(k * s.T, 1)}\) min \(\div 60 \approx ${tn(shown, 1)}\) h.`, { kind, T: s.T, k });
                    }
                    const T = rng.pick([90, 96, 100, 120, 144, 160, 180, 240, 360, 480, 720]), days = rng.int(1, 7), n = days * 1440 / T;
                    return mk(R`A satellite orbits once every ${T} minutes. How many complete orbits does it make in ${days === 1 ? '1 day' : `${days} days`}?`,
                        N(Math.floor(n + 1e-9), 'orbits'), R`\(${days}\times1440 = ${tn(days * 1440)}\) min; \(${tn(days * 1440)}\div${T} = ${tn(n, 2)}\)${Number.isInteger(n) ? '' : R`, so ${Math.floor(n)} complete orbits`}.`, { kind, T, days });
                },
            },
            {
                id: 'orbit-speed', name: 'Orbital speed: v = 2πr ÷ T', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2), s = rng.pick(SATS), r = RE + s.h;
                    if (kind === 2) {
                        const k = rng.pick([1, 2, 5, 10, 15, 20, 30]), d = 2 * Math.PI * r * k / s.T, shown = sig(d, 3);
                        return mk(R`${s.n} orbits ${comma(s.h)} km above the ground, taking ${pn(s.T)} minutes per orbit. How many km does it travel in ${k} minute${k > 1 ? 's' : ''}? (Earth’s radius: 6371 km. Round to 3 significant figures.)`,
                            AW(shown, 'km', 0.01), R`One orbit: \(2\pi\times${tn(r)}\approx${tn(2 * Math.PI * r, 0)}\) km. In ${k} min: \(${tn(2 * Math.PI * r, 0)}\times\frac{${k}}{${tn(s.T)}}\approx${tn(shown)}\) km.`, { kind, r, T: s.T, k });
                    }
                    if (kind === 0) {
                        const v = 2 * Math.PI * r / (s.T * 60), shown = sig(v, 3);
                        return mk(R`${s.n} orbits ${comma(s.h)} km above the ground and takes ${pn(s.T)} minutes per orbit. Find its speed in km/s. (Earth’s radius: 6371 km. Round to 3 significant figures.)`,
                            AW(shown, 'km/s', 0.01), R`\(r = 6371 + ${tn(s.h)} = ${tn(r)}\) km. \(v = \frac{2\pi\times${tn(r)}}{${tn(s.T)}\times60}\approx\frac{${tn(2 * Math.PI * r, 0)}}{${tn(s.T * 60, 0)}}\approx${tn(shown)}\) km/s.`, { kind, r, T: s.T });
                    }
                    const L = 2 * Math.PI * r, shown = sig(L, 3);
                    return mk(R`${s.n} orbits ${comma(s.h)} km above the ground in a circle. How far does it travel in one orbit, in km? (Earth’s radius: 6371 km. Round to 3 significant figures.)`,
                        AW(shown, 'km', 0.01), R`\(r = 6371 + ${tn(s.h)} = ${tn(r)}\) km; \(2\pi r\approx${tn(shown)}\) km.`, { kind, r });
                },
            },
            {
                id: 'timing-error', name: 'Clock errors and position errors', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const hrs = rng.pick([1, 2, 3, 4, 6, 8, 12, 24, 48]), us = 38 * hrs / 24, km = us * 0.3;
                        return mk(R`Uncorrected, GPS satellite clocks would gain about 38 µs per day because of relativity. How many kilometers of position error would build up in ${hrs} hours? (Light travels 300 m per µs. Round to 2 decimal places.)`,
                            AW(CA.round(km, 2), 'km', 0.01), R`Clock gain: \(38\times\frac{${hrs}}{24} = ${tn(us, 3)}\ \mu\text{s}\). Error: \(${tn(us, 3)}\times300 = ${tn(us * 300, 1)}\) m \(\approx ${tn(km, 2)}\) km.`, { kind, hrs });
                    }
                    if (kind === 1) {
                        const m = rng.pick([0.3, 0.6, 0.9, 1.5, 3, 4.5, 6, 9, 15, 30, 45, 60, 150, 300]), ns = m / 0.3;
                        return mk(R`To locate a receiver within ${m} m, roughly how precise must the timing be, in nanoseconds? (Light travels 30 cm per ns.)`,
                            N(CA.round(ns, 4), 'ns'), R`\(${tn(m * 100)}\ \text{cm} \div 30 = ${tn(ns)}\) ns.`, { kind, m });
                    }
                    const drift = rng.pick([1, 2, 5, 10, 20, 50]), secs = rng.pick([1, 10, 60, 100]), err = drift * secs * 0.3;
                    return mk(R`A cheap quartz clock in a receiver drifts by ${drift} ns every second. If its error were not corrected, how many meters of distance error would build up after ${secs} s?`,
                        N(CA.round(err, 4), 'm'), R`Time error: \(${drift}\times${secs} = ${drift * secs}\) ns. Distance: \(${drift * secs}\times0.3 = ${tn(err)}\) m. (That’s why GPS solves for the receiver’s clock error using a 4th satellite.)`, { kind, drift, secs });
                },
            },
            {
                id: 'trilat-grid', name: 'Trilateration on a grid', level: 2,
                gen(rng) {
                    for (;;) {
                        const px = rng.int(2, 10), py = rng.int(2, 6), st = stationsAround(rng, px, py, 12, 8, 8);
                        if (!st) continue;
                        const cand = [];
                        for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) meet(...st[i], ...st[j]).forEach(([x, y]) => {
                            const xi = Math.round(x), yi = Math.round(y);
                            if (Math.abs(x - xi) < 1e-9 && Math.abs(y - yi) < 1e-9 && (xi !== px || yi !== py) && xi >= 0 && yi >= 0) cand.push([xi, yi]);
                        });
                        if (py !== px) cand.push([py, px]);
                        cand.push([px + rng.pick([-1, 1]), py], [px, py + rng.pick([-1, 1])]);
                        const fmt = ([x, y]) => `(${x}, ${y})`;
                        const wrong = [...new Set(cand.map(fmt))].filter(s => s !== fmt([px, py]));
                        if (wrong.length < 3) continue;
                        const qs = st.map(([x, y, d], i) => `S${i + 1} (${x}, ${y}) is ${d} km away`).join('; ');
                        return mk(R`A receiver measures its distances to three stations (grid units are km): ${qs}. Where is the receiver?`,
                            CA.mc(rng, fmt([px, py]), wrong.slice(0, 3)),
                            R`Check \((${px}, ${py})\): ${st.map(([x, y, d]) => R`\(\sqrt{${(px - x) ** 2}+${(py - y) ** 2}}=${d}\)`).join(', ')} ✓. Every other choice misses at least one circle.`,
                            { kind: 'tri', px, py, st }, trilatFig(st));
                    }
                },
            },
            { id: 'gps-concepts', name: 'How GPS works', level: 2, gen: pool(GPSQ) },
            { id: 'sat-systems', name: 'Satellite TV, internet and phones', level: 2, gen: pool(SYSTEMS) },
            {
                id: 'trilat-solve', name: 'Solve for a position with circle equations', level: 3,
                gen(rng) {
                    const BIG = [[3, 4], [6, 8], [5, 12], [8, 15], [7, 24], [9, 12], [12, 16], [20, 21], [12, 9], [15, 20], [10, 0], [0, 10], [13, 0], [0, 13], [15, 8], [24, 7], [16, 12], [12, 5], [4, 3], [8, 6]];
                    const VB = [];
                    BIG.forEach(([a, b]) => [[a, b], [-a, b], [a, -b], [-a, -b]].forEach(v => { if (!VB.some(w => w[0] === v[0] && w[1] === v[1])) VB.push(v); }));
                    for (;;) {
                        const px = rng.int(5, 45), py = rng.int(5, 45), vs = rng.sample(VB, 3);
                        const st = vs.map(([a, b]) => [px + a, py + b, Math.round(Math.hypot(a, b))]);
                        if (!st.every(([x, y]) => x >= 0 && y >= 0 && x <= 60 && y <= 60)) continue;
                        const [[x1, y1, d1], [x2, y2, d2], [x3, y3, d3]] = st;
                        const a1 = 2 * (x2 - x1), b1 = 2 * (y2 - y1), c1 = d1 * d1 - d2 * d2 + x2 * x2 - x1 * x1 + y2 * y2 - y1 * y1;
                        const a2 = 2 * (x3 - x1), b2 = 2 * (y3 - y1), c2 = d1 * d1 - d3 * d3 + x3 * x3 - x1 * x1 + y3 * y3 - y1 * y1;
                        const det = a1 * b2 - a2 * b1;
                        if (det === 0) continue;
                        const askX = rng.bool();
                        const lin = (a, b, c) => R`${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}y = ${c}`;
                        return mk(R`Three radio beacons are at A (${x1}, ${y1}), B (${x2}, ${y2}) and C (${x3}, ${y3}) on a map in km. A receiver is ${d1} km from A, ${d2} km from B and ${d3} km from C. Find the receiver’s ${askX ? 'x' : 'y'}-coordinate. (Hint: subtract the circle equations in pairs to get two straight lines.)`,
                            N(askX ? px : py, 'km'),
                            R`Subtracting A’s equation from B’s and from C’s: \(${lin(a1, b1, c1)}\) and \(${lin(a2, b2, c2)}\). Solving: \(x = ${px},\ y = ${py}\). Check C: \(\sqrt{${(px - x3) ** 2}+${(py - y3) ** 2}} = ${d3}\) ✓.`,
                            { kind: 'solve', st, askX, px, py });
                    }
                },
            },
            {
                id: 'constellation', name: 'How many satellites? Coverage and passes', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        let r, n;
                        do { r = rng.pick([400, 500, 600, 750, 800, 900, 1000, 1200, 1500, 2000, 2500, 3000]); n = EARTH_AREA / (Math.PI * r * r); } while (n - Math.floor(n) < 0.1 || n - Math.floor(n) > 0.9);
                        return mk(R`Each satellite in a LEO constellation can serve a circle of radius ${comma(r)} km on the ground. The Earth’s surface is about 510,000,000 km². Ignoring overlaps and gaps, what is the smallest whole number of satellites whose circles add up to the Earth’s area? (Real constellations need several times more.)`,
                            N(Math.ceil(n), 'satellites'), R`One circle: \(\pi\times${tn(r)}^2\approx${tn(Math.PI * r * r, 0)}\ \text{km}^2\). \(510{,}000{,}000\div${tn(Math.PI * r * r, 0)}\approx${tn(n, 1)}\), so at least ${Math.ceil(n)}.`, { kind, r });
                    }
                    if (kind === 1) {
                        const T = rng.pick([90, 95, 96, 100, 105, 110, 120]), deg = rng.pick([10, 12, 15, 18, 20, 24, 30, 36]), min = deg / 360 * T, shown = CA.round(min, 1);
                        return mk(R`A LEO satellite orbits every ${T} minutes. A ground user can see it while it crosses ${deg}° of its orbit. Ignoring the Earth’s rotation, how many minutes is it in view? Round to 1 decimal place.`,
                            AW(shown, 'min', 0.01), R`\(\frac{${deg}}{360}\times${T} = ${tn(min, 2)}\approx${tn(shown, 1)}\) min. That is why a LEO user must hand over between satellites every few minutes.`, { kind, T, deg });
                    }
                    const deg = rng.pick([7, 8, 9, 10, 11, 12, 13, 15, 16, 18, 20, 24, 25, 30]), planes = rng.int(3, 24), per = Math.ceil(360 / deg - 1e-9);
                    return mk(R`In one orbital ring, each satellite covers ${deg}° of the ring, and the satellites must cover all 360° with no gaps. How many satellites are needed per ring (round up)? With ${planes} rings, how many satellites in total? Give the total.`,
                        N(per * planes, 'satellites'), R`Per ring: \(360\div${deg} = ${tn(360 / deg, 2)}\to${per}\). Total: \(${per}\times${planes} = ${tn(per * planes)}\).`, { kind, deg, planes });
                },
            },
            {
                id: 'delay-chain', name: 'Delays, chains and clock bias', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const h = rng.pick([550, 600, 750, 900, 1200]), hops = rng.int(1, 6), hop = 300 * rng.int(4, 20), fiber = rng.pick([0, 300, 600, 1200, 3000]);
                        const space = 2 * h + hops * hop, ms = space / 300 + fiber / 200;
                        return mk(R`A message goes up to a LEO satellite ${comma(h)} km overhead, crosses ${hops} laser link${hops > 1 ? 's' : ''} of ${comma(hop)} km each between satellites, then comes down ${comma(h)} km to a ground station${fiber ? R`, and finally travels ${comma(fiber)} km through optical fiber, where light moves at about 200,000 km/s` : ''}. What is the total delay in ms? (Radio and laser: 300,000 km/s.)`,
                            AW(CA.round(ms, 2), 'ms', 0.005), R`Through space: \(2\times${h} + ${hops}\times${tn(hop)} = ${tn(space)}\) km \(\to ${tn(space / 300, 2)}\) ms.${fiber ? R` Fiber: \(${tn(fiber)}\div200 = ${tn(fiber / 200, 2)}\) ms.` : ''} Total \(\approx ${tn(ms, 2)}\) ms.`, { kind, h, hops, hop, fiber });
                    }
                    if (kind === 1) {
                        const t = rng.int(67, 85), bias = rng.pick([-50, -20, -10, -5, -2, 2, 5, 10, 20, 50, 100]), meas = t * 1000 + bias, km = 300 * (meas - bias) / 1000;
                        return mk(R`A GPS receiver measures a travel time of ${tn(meas / 1000, 3)} ms. Using the other satellites, it finds that its own clock is ${Math.abs(bias)} µs ${bias > 0 ? 'ahead (fast)' : 'behind (slow)'}, so every measured time is ${bias > 0 ? 'too long' : 'too short'} by that much. What is the true distance to the satellite, in km?`,
                            N(km, 'km'), R`True travel time: \(${tn(meas / 1000, 3)}\ \text{ms} ${bias > 0 ? '-' : '+'} ${tn(Math.abs(bias) / 1000, 3)}\ \text{ms} = ${t}\) ms. Distance: \(300\times${t} = ${tn(km)}\) km. (Uncorrected, the error would be \(${Math.abs(bias)}\times0.3 = ${tn(Math.abs(bias) * 0.3)}\) km.)`, { kind, meas, bias });
                    }
                    const Hg = 36000, h = rng.pick([550, 600, 750, 900, 1200, 1500]), n = rng.int(3, 20);
                    const diff = n * 4 * (Hg - h) / 300 / 1000, shown = CA.round(diff, 2);
                    return mk(R`An online game needs ${n} back-and-forth exchanges (each one up, down, up and down through a satellite directly overhead). How many seconds longer does the whole sequence take through a GEO satellite at 36,000 km than through a LEO satellite at ${comma(h)} km? (c = 300,000 km/s. Round to 2 decimal places.)`,
                        AW(shown, 's', 0.01), R`Per exchange the path is 4 × height. GEO: \(4\times36{,}000\div300{,}000 = 0.48\) s; LEO: \(4\times${h}\div300{,}000 = ${tn(4 * h / 300000, 4)}\) s. Difference \(\times ${n}\): \(${n}\times${tn(0.48 - 4 * h / 300000, 4)}\approx${tn(shown, 2)}\) s.`, { kind, h, n });
                },
            },
        ],

        assignment: [
            ['orbit-facts', 4], ['signal-delay', 4], ['gps-distance', 4], ['sat-wavelength', 3],
            ['geo-delay', 3], ['leo-vs-geo', 3], ['orbit-period', 3], ['orbit-speed', 3], ['timing-error', 3], ['trilat-grid', 3], ['gps-concepts', 3], ['sat-systems', 2],
            ['trilat-solve', 4], ['constellation', 4], ['delay-chain', 4],
        ],
    });
})();
