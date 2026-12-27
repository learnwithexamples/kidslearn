/* Wireless Communications · Lesson 11: Cellular Networks: From 1G to 5G */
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
    const HEX_K = 3 * Math.sqrt(3) / 2;            // area of a regular hexagon = HEX_K × side²
    const VALID_N = [1, 3, 4, 7, 9, 12, 13, 16, 19, 21];   // i² + ij + j²

    // ── Figures ──────────────────────────────────────────────────────────
    const CELL_FILL = ['#fed7e2', '#c3dafe', '#c6f6d5', '#fbd38d', '#e9d8fd', '#b2f5ea', '#feebc8'];
    /** Hexagonal cells with a 7-cell reuse pattern (label = (q + 3r) mod 7 + 1); `mark` highlights one label. */
    function hexGrid(opt = {}) {
        const s = opt.s || 19, w = opt.w || 290, h = opt.h || 190, cx = w / 2, cy = h / 2, mark = opt.mark;
        let body = '';
        for (let q = -7; q <= 7; q++) for (let r = -6; r <= 6; r++) {
            const x = cx + s * Math.sqrt(3) * (q + r / 2), y = cy + s * 1.5 * r;
            if (x < s * 0.6 || x > w - s * 0.6 || y < s * 0.7 || y > h - s * 0.7) continue;
            const lab = (((q + 3 * r) % 7) + 7) % 7 + 1;
            const pts = Array.from({ length: 6 }, (_, k) => F.polar(x, y, s, 90 + 60 * k));
            const hot = mark && lab === mark;
            body += F.poly(pts, { fill: opt.plain ? '#edf2f7' : CELL_FILL[lab - 1], stroke: hot ? ACCENT : INK, width: hot ? 2.4 : 1 });
            if (!opt.plain) body += F.text(x, y + 4, String(lab), { size: 11, bold: hot, fill: hot ? ACCENT : INK });
            if (opt.towers) body += F.dot(x, y, { r: 2.2 });
        }
        return F.svg(w, h, body, { label: 'hexagonal cells' });
    }

    /** One hexagonal cell with its side labeled. */
    function oneHex(label) {
        const cx = 110, cy = 80, s = 62;
        const pts = Array.from({ length: 6 }, (_, k) => F.polar(cx, cy, s, 90 + 60 * k));
        let body = F.poly(pts, { fill: FILL, stroke: INK, width: 1.6 });
        body += F.line(cx, cy, pts[0][0], pts[0][1], { stroke: ACCENT, width: 1.6, dash: '4 3' }) + F.dot(cx, cy, { r: 3 });
        const [mx, my] = [(pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2];
        body += F.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], { stroke: ACCENT, width: 3 });
        body += F.text(mx - 8, my - 4, label, { anchor: 'end', size: 12, fill: ACCENT });
        body += F.text(cx + 4, cy - 22, label, { anchor: 'start', size: 11, fill: ACCENT });
        body += F.text(cx, cy + 18, 'tower', { size: 10, fill: '#4a5568' });
        body += F.text(185, 60, 'side = distance', { size: 10, anchor: 'start', fill: '#4a5568' });
        body += F.text(185, 74, 'from center to', { size: 10, anchor: 'start', fill: '#4a5568' }) + F.text(185, 88, 'each corner', { size: 10, anchor: 'start', fill: '#4a5568' });
        return F.svg(290, 160, body, { label: 'one hexagonal cell' });
    }

    /** How a call travels: phone → tower → core network → tower → phone. */
    function callPath() {
        const box = (x, y, w, t1, t2, fill) => F.rect(x, y, w, 40, { fill, stroke: INK }) + F.text(x + w / 2, y + (t2 ? 17 : 24), t1, { size: 10 }) + (t2 ? F.text(x + w / 2, y + 31, t2, { size: 10 }) : '');
        const arrow = (x1, y1, x2, y2, lab, ly) => {
            const a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 7 * Math.cos(a), hy = y2 - 7 * Math.sin(a);
            return F.line(x1, y1, x2, y2, { stroke: DARK, width: 1.4 }) + F.poly([[x2, y2], [hx - 4 * Math.sin(a), hy + 4 * Math.cos(a)], [hx + 4 * Math.sin(a), hy - 4 * Math.cos(a)]], { fill: DARK, stroke: DARK }) + (lab ? F.text((x1 + x2) / 2, ly, lab, { size: 9, fill: ACCENT }) : '');
        };
        let body = box(4, 20, 50, 'your', 'phone', '#c6f6d5') + box(80, 20, 54, 'cell', 'tower', '#fbd38d') + box(160, 20, 70, 'core', 'network', '#c3dafe') + box(246, 20, 50, 'internet', '', '#e9d8fd');
        body += box(160, 100, 70, 'tower near', 'friend', '#fbd38d') + box(246, 100, 50, 'friend’s', 'phone', '#c6f6d5');
        body += arrow(54, 40, 80, 40, 'radio', 14) + arrow(134, 40, 160, 40, 'fiber', 14) + arrow(230, 40, 246, 40, '', 0);
        body += arrow(195, 60, 195, 100, 'backhaul', 84).replace(/x="195" y="84"/, 'x="222" y="84"') + arrow(230, 120, 246, 120, 'radio', 154);
        body += F.text(70, 92, 'SIM proves who you are;', { size: 9, fill: '#4a5568' }) + F.text(70, 105, 'core finds where the', { size: 9, fill: '#4a5568' }) + F.text(70, 118, 'other phone is (paging)', { size: 9, fill: '#4a5568' });
        return F.svg(300, 160, body, { label: 'how a call reaches you' });
    }

    /** A wave drawn small vs big to compare wavelengths of low-band and mmWave. */
    function bandBars() {
        const rows = [['low-band 600 MHz', 50], ['mid-band 3.5 GHz', 8.6], ['mmWave 28 GHz', 1.07]];
        let body = '';
        rows.forEach(([t, cm], i) => {
            const y = 26 + i * 40, len = Math.max(3, cm * 4);
            body += F.text(6, y + 4, t, { anchor: 'start', size: 10 });
            body += F.rect(118, y - 6, len, 12, { fill: ['#c3dafe', '#fbd38d', '#fed7e2'][i], stroke: INK, width: 1 });
            body += F.text(124 + len, y + 4, `λ ≈ ${cm} cm`, { anchor: 'start', size: 10, fill: ACCENT });
        });
        return F.svg(300, 120, body, { label: 'wavelengths of cellular bands' });
    }

    // ── Question pools ───────────────────────────────────────────────────
    const GEN = [
        { q: 'Which generation of mobile phones carried <em>analog</em> voice (like an FM radio), with no encryption?', a: '1G (1980s)', w: ['2G (1990s)', '4G (2010s)', '5G (2019 on)'], sol: '1G systems such as AMPS sent voice as analog FM; anyone with a scanner could listen in. 2G went digital.' },
        { q: 'Which generation first made phone calls digital and introduced text messages (SMS)?', a: '2G (GSM and CDMA, 1990s)', w: ['1G', '3G', '5G'], sol: '2G (GSM, launched 1991, and CDMA) digitized voice, added encryption and SMS; the first text was sent in 1992.' },
        { q: 'Which generation made “mobile internet” usable for web pages and video calls in the 2000s?', a: '3G', w: ['1G', '2G', 'It was never usable'], sol: '3G (UMTS/WCDMA, CDMA2000) brought data rates of around a megabit per second and more.' },
        { q: 'What is special about 4G LTE compared with earlier generations?', a: 'Everything, even voice, travels as internet (IP) data, using OFDM', w: ['It was the first to send text messages', 'It is analog', 'It only works on satellites'], sol: 'LTE is an all-IP network: voice runs as data (VoLTE). It uses OFDM — many narrow subcarriers side by side.' },
        { q: 'Which generation added very low latency, huge speeds on millimeter waves, and bands like 3.5 GHz?', a: '5G', w: ['3G', '2G', '1G'], sol: '5G NR (from 2019) uses low-, mid- and high-band (mmWave) spectrum, with latency of around 10 ms or less.' },
        { q: 'About when did 1G cellular service begin?', a: 'Around 1979–1983', w: ['Around 1950', 'Around 2000', 'Around 2010'], sol: 'The first cellular networks opened in Tokyo (1979) and Chicago (1983, AMPS).' },
        { q: 'About when did the first 5G networks open?', a: '2019', w: ['2001', '2009', '1991'], sol: 'South Korea and the US launched 5G in April 2019. (2009 is the first LTE network; 1991 the first GSM call; 2001 early 3G.)' },
        { q: 'Which of these is a typical real-world 4G LTE download speed?', a: 'About 30 Mbps (tens of Mbps)', w: ['About 30 kbps', 'About 30 Gbps', 'About 3 bps'], sol: 'LTE usually gives tens of Mbps; peaks can be higher. Tens of kbps was 2G territory.' },
        { q: 'Why was 2G more secure than 1G?', a: 'Digital voice could be encrypted', w: ['2G used higher towers', '2G phones were bigger', '2G used sound waves'], sol: 'Analog FM voice can be heard by any receiver tuned to the channel. Digital bits can be scrambled with a secret key.' },
        { q: 'What does “LTE” stand for?', a: 'Long Term Evolution', w: ['Light Transmission Era', 'Low Tower Energy', 'Local Telephone Exchange'], sol: 'LTE (Long Term Evolution) is the 4G standard used worldwide.' },
        { q: 'GSM, the most common 2G system, splits each 200 kHz carrier into how many time slots?', a: '8 time slots (8 calls take turns)', w: ['1 time slot', '79 time slots', '1600 time slots'], sol: 'GSM uses TDMA: each 200 kHz carrier is shared by 8 users, each getting one slot in turn.' },
        { q: 'Why are older 2G and 3G networks being switched off in many countries?', a: 'Their spectrum is reused for 4G and 5G, which carry far more data per MHz', w: ['Radio waves wore out the old frequencies', '2G and 3G stopped obeying c = fλ', 'Phones became too small for them'], sol: 'Spectrum is limited; newer technologies squeeze more users and bits into each MHz. (US 3G networks shut down in 2022.)' },
        { q: 'What does the “G” in 4G and 5G mean?', a: 'Generation', w: ['Gigahertz', 'Gigabit', 'GPS'], sol: '5G is the fifth generation of mobile networks — not “5 GHz” (that is a Wi-Fi band).' },
        { q: 'Which access method lets 4G and 5G give each user a set of narrow subcarriers?', a: 'OFDMA', w: ['Analog FM', 'Single-channel FDMA with 30 kHz voice channels', 'Morse code'], sol: 'OFDMA divides the channel into many narrow subcarriers (15 kHz each in LTE) and hands groups of them to different users.' },
        { q: 'What was the first commercial handheld cell phone (1983), nicknamed “the brick”?', a: 'The Motorola DynaTAC 8000X', w: ['The Apple iPhone', 'The Nokia 3310', 'The BlackBerry'], sol: 'The DynaTAC 8000X weighed about 0.8 kg and worked on the 1G AMPS network. The iPhone came in 2007.' },
        { q: 'What does VoLTE mean?', a: 'Voice calls carried as internet-style data over the 4G LTE network', w: ['Voice sent as analog FM, like 1G', 'Video sent only over Wi-Fi', 'A louder phone speaker'], sol: 'Because LTE is all-IP, voice became just another data stream (Voice over LTE).' },
        { q: 'The radio standard “NR” (New Radio) belongs to which generation?', a: '5G', w: ['2G', '3G', '4G'], sol: '5G NR is the radio standard of 5G; LTE is 4G.' },
        { q: 'Which generation introduced the SIM card?', a: '2G (GSM)', w: ['1G', '4G', '5G'], sol: 'GSM introduced the removable SIM, so you could move your subscription to a new phone. Newer phones also use eSIMs.' },
        { q: 'About how many times faster is typical 4G (about 30 Mbps) than typical 3G (about 2 Mbps)?', a: 'About 15 times', w: ['About 2 times', 'About 1000 times', 'They are the same speed'], sol: '30 ÷ 2 = 15.' },
        { q: 'Which generation was designed to connect huge numbers of sensors and machines, with ultra-reliable, low-latency links?', a: '5G', w: ['1G', '2G', '3G'], sol: '5G was designed for three jobs: very fast broadband, massive numbers of IoT devices, and ultra-reliable low-latency links.' },
        { q: 'Which of these is a typical real-world 5G mid-band download speed?', a: 'A few hundred Mbps', w: ['A few kbps', 'A few Mbps', 'A few thousand Gbps'], sol: 'Mid-band 5G commonly gives 100–500 Mbps; mmWave can exceed 1 Gbps in good conditions.' },
        { q: 'Mobile data on 2G (GPRS and EDGE) was about…', a: 'tens to about 200 kbps', w: ['tens of Gbps', 'about 30 Mbps', 'zero — 2G had no data at all'], sol: 'GPRS and EDGE (sometimes called 2.5G) gave slow but useful data — enough for email and simple web pages.' },
    ];

    const CONCEPTS = [
        { q: 'Why do mobile networks use many small cells instead of one giant tower per city?', a: 'Spectrum is limited, and small cells let the same frequencies be reused in cells far apart', w: ['Radio waves cannot travel more than 1 km', 'Big towers are illegal', 'Small cells make radio waves travel faster'], sol: 'Each cell uses only part of the spectrum; cells far enough apart reuse the same channels without interfering. That multiplies capacity.' },
        { q: 'What is a handoff (handover)?', a: 'Passing your connection from one cell to the next as you move, without dropping the call', w: ['Giving your phone to a friend', 'Switching from Wi-Fi to Bluetooth', 'The tower turning off at night'], sol: 'When a neighboring cell’s signal becomes clearly stronger, the network moves your call to it in a fraction of a second.' },
        { q: 'What does your SIM card (or eSIM) do?', a: 'It holds an ID and a secret key that prove to the network who you are', w: ['It stores the cell tower’s location', 'It boosts the antenna signal', 'It is a backup battery'], sol: 'The SIM identifies your subscription and lets the network check (authenticate) your phone and encrypt the link.' },
        { q: 'What is the “uplink”?', a: 'The signal from your phone up to the tower', w: ['The signal from the tower down to your phone', 'The cable from the tower to the internet', 'The link between two satellites'], sol: 'Uplink: phone → tower. Downlink: tower → phone. Downloads mostly use the downlink.' },
        { q: 'Why are cells usually drawn as hexagons?', a: 'Hexagons tile a map with no gaps and are close to the round area a tower covers', w: ['Towers are built in hexagon shapes', 'Radio waves travel in hexagons', 'Circles cannot be drawn on maps'], sol: 'A tower roughly covers a circle, but circles leave gaps or overlap. Hexagons fit together perfectly and are nearly round.' },
        { q: 'How does a cell tower usually connect to the rest of the network?', a: 'By fiber-optic cable or a microwave link (the “backhaul”)', w: ['By bouncing signals off the Moon', 'Through your phone', 'It doesn’t; each tower works alone'], sol: 'The radio part is only the last few kilometers. Backhaul links carry traffic from the tower to the core network.' },
        { q: 'Your friend calls you. How does the network find your phone?', a: 'It knows roughly which area you are in and “pages” you through the towers there', w: ['It calls every phone in the country', 'It uses your phone’s GPS to aim a laser', 'It waits until you call someone'], sol: 'Phones tell the network when they enter a new tracking area; an incoming call is announced (paged) by towers in that area.' },
        { q: 'What does “roaming” mean?', a: 'Using another company’s network (often abroad) while keeping your own number', w: ['Walking while texting', 'Switching off mobile data', 'Moving between Wi-Fi channels'], sol: 'Your home network and the visited network have an agreement, so the visited network serves you and bills your home company.' },
        { q: 'When you are close to a tower, your phone transmits with…', a: 'less power — it turns itself down to save battery and reduce interference', w: ['more power — it always shouts as loud as possible', 'exactly the same power everywhere', 'no power at all'], sol: 'Power control: the network tells the phone to use just enough power. Far from towers the phone turns up, and the battery drains faster.' },
        { q: 'A cell tower is called a “base station”. Its 4G name is eNodeB and its 5G name is…', a: 'gNodeB', w: ['Wi-Fi router', 'SIM', 'Satellite'], sol: 'In 5G the base station is a gNodeB; in 4G an eNodeB. Older systems used names like BTS (2G) and NodeB (3G).' },
        { q: 'Why does a stadium full of fans often get slow mobile data?', a: 'Thousands of phones share the same cells’ limited capacity', w: ['Cheering blocks radio waves', 'The towers turn off during games', 'Phones run out of signal bars'], sol: 'A cell’s capacity is shared among everyone in it. Stadiums add extra small cells to cope.' },
        { q: 'Each cell tower often has three flat antenna panels pointing in different directions. Why?', a: 'Each panel covers a 120° sector, so one site serves three sectors and more users', w: ['To pick up three TV channels', 'To make the tower look balanced', 'To stop lightning'], sol: 'Sectoring splits a cell into three 120° parts, each with its own channels — more capacity from the same site.' },
        { q: 'Why does your phone’s battery drain faster in places with weak signal?', a: 'It transmits at higher power and spends more time searching for and holding onto towers', w: ['Weak signal waves are heavier', 'The SIM card heats up', 'Weak signals carry more data'], sol: 'Far from a tower the phone turns up its transmit power (up to about 0.2 W) and keeps scanning for better cells.' },
        { q: 'Which statement about cell size is true?', a: 'Smaller cells serve fewer people each, so the network can carry more users in total', w: ['Bigger cells always carry more users in total', 'Cell size has no effect on capacity', 'Smaller cells need more spectrum per cell'], sol: 'Every cell can reuse channels. More, smaller cells means each channel is used more times across the city.' },
        { q: 'Why does a phone sometimes say “Emergency calls only” or “SOS”?', a: 'Your own network isn’t reachable, but any available network will still carry an emergency call', w: ['The phone is broken', 'The SIM card is upside down', 'The battery is below 10%'], sol: 'Networks accept emergency calls from any phone they can hear, even without your operator’s coverage.' },
        { q: 'What is a “dead zone”?', a: 'A place no tower’s signal reaches well enough, such as a deep valley or a basement', w: ['A cell with no customers', 'A tower that is switched off at night', 'The area right under a tower'], sol: 'Hills, thick walls and distance can block or weaken signals so much that no cell can serve the phone.' },
        { q: 'Why are cell antennas usually mounted high on towers, hills or rooftops?', a: 'Height gives a clearer line of sight over buildings and trees, so one site covers more area', w: ['Radio waves only travel downward', 'To keep them away from birds', 'Because higher antennas use higher frequencies'], sol: 'Higher antennas see farther before the Earth’s curve and obstacles get in the way (Lesson 3: the radio horizon).' },
        { q: 'What happens if you try to call from a cell where every channel is already busy?', a: 'The call may be blocked until a channel frees up', w: ['The call goes through at double speed', 'The tower borrows channels from a satellite', 'Your phone switches to FM radio'], sol: 'Each cell’s capacity is limited. Planners size cells so that blocking is rare, even at busy times.' },
    ];

    const BANDS = [
        { q: 'Why do 5G millimeter-wave (24–40 GHz) signals struggle to get inside buildings?', a: 'Their very short waves (about 1 cm) are blocked or absorbed by walls, glass, leaves and even hands', w: ['They travel slower than lower frequencies', 'They are sound waves', 'They are too long to fit through doors'], sol: 'Higher frequency means shorter wavelength and more loss when passing obstacles. mmWave is great outdoors in line of sight.' },
        { q: 'Why does mmWave 5G need many more towers (small cells) than low-band?', a: 'Its range is only a few hundred meters and it needs a clear path', w: ['mmWave waves only travel 1 cm', 'mmWave towers are smaller so they are cheaper per km', 'mmWave signals go around the Earth'], sol: 'Short range and easy blocking mean small cells on poles and buildings every few hundred meters.' },
        { q: 'Why can mmWave 5G be so fast?', a: 'There is lots of unused spectrum up there, so channels can be very wide (hundreds of MHz)', w: ['Higher-frequency waves travel faster', 'mmWave phones have bigger batteries', 'mmWave uses analog signals'], sol: 'Data rate grows with bandwidth. 5G mmWave channels can be 400 MHz wide versus 20 MHz in typical LTE.' },
        { q: 'A carrier wants to cover huge rural areas with 5G from few towers. Which band suits best?', a: 'Low-band (below 1 GHz, e.g. 600 MHz)', w: ['mmWave (28 GHz)', 'mmWave (39 GHz)', 'Visible light'], sol: 'Low frequencies travel farther and penetrate walls and trees better, at the cost of less bandwidth.' },
        { q: 'Which band is the “sweet spot” many 5G networks use for speed and coverage together?', a: 'Mid-band, around 2.5–4 GHz (e.g. 3.5 GHz C-band)', w: ['Around 100 kHz', 'Around 88–108 MHz', 'Above 100 GHz'], sol: 'Mid-band has wider channels than low-band and much better range than mmWave.' },
        { q: 'What is beamforming?', a: 'Using many small antennas to aim the signal toward each phone instead of in all directions', w: ['Bending the tower toward the phone', 'Making the radio wave visible', 'Sending a laser to the phone'], sol: 'By timing the signal from each element of an antenna array, the tower steers a focused beam — vital for mmWave.' },
        { q: 'You stand behind a big tree. Which signal is most likely to fade?', a: '28 GHz mmWave', w: ['600 MHz low-band', '700 MHz low-band', 'They fade equally'], sol: 'Leaves are full of water, which absorbs short-wavelength mmWave strongly.' },
        { q: 'Which correctly orders cellular bands from longest to shortest range?', a: 'Low-band, mid-band, mmWave', w: ['mmWave, mid-band, low-band', 'Mid-band, mmWave, low-band', 'All have the same range'], sol: 'Lower frequency → longer wavelength → more range and better penetration.' },
        { q: 'What is “massive MIMO”?', a: 'Towers with dozens of antennas sending several data streams to different users at once', w: ['An extremely large phone', 'A satellite network', 'One very long antenna'], sol: 'Multiple-input, multiple-output with many antennas lets a 5G site serve several users on the same frequencies at the same time.' },
        { q: 'Why does holding a mmWave phone in a certain way sometimes drop the 5G signal?', a: 'A hand can block a tiny mmWave antenna; phones have several antennas around the edges for this reason', w: ['Body heat changes the frequency', 'Hands are magnetic', 'mmWave travels through people but not air'], sol: 'At about 1 cm wavelength, a hand is a large obstacle. Designers place multiple mmWave antenna modules around the phone.' },
        { q: 'Which statement about frequency and speed is true?', a: 'All radio waves travel at the speed of light; higher frequency gives more bandwidth, not faster travel', w: ['Higher-frequency waves travel faster through air', 'Low-band waves travel faster because they are longer', '5G waves travel faster than 4G waves'], sol: 'c = fλ: frequency and wavelength trade off, but c is the same. “Faster 5G” means more bits per second.' },
        { q: 'What is the main advantage of 5G low latency?', a: 'Responses arrive quickly — good for gaming, video calls and remote control of machines', w: ['Downloads use less data', 'Phones need no battery', 'Signals reach farther'], sol: 'Latency is the delay, not the speed. Low latency helps anything interactive.' },
        { q: 'Roughly what is the wavelength of a 28 GHz mmWave signal?', a: 'About 1 cm', w: ['About 1 m', 'About 1 km', 'About 1 µm'], sol: 'λ = 3 × 10⁸ ÷ 28 × 10⁹ ≈ 0.0107 m ≈ 1.07 cm.' },
        { q: 'Why do low-band channels usually carry less data than mid-band ones?', a: 'There is little spectrum at low frequencies, so the channels are narrower', w: ['Low-band waves travel more slowly', 'Low-band waves are sound waves', 'Low-band towers are shorter'], sol: 'Data rate depends on bandwidth. Low-band channels are typically 5–20 MHz wide; mid-band ones can be 100 MHz.' },
        { q: 'US “C-band” 5G uses roughly which frequencies?', a: '3.7–3.98 GHz', w: ['88–108 MHz', '535–1705 kHz', '60–90 GHz'], sol: 'The C-band auction (2021) opened 3.7–3.98 GHz for 5G mid-band. 88–108 MHz is FM radio; 535–1705 kHz is AM.' },
        { q: 'Your phone shows a high-band 5G icon outdoors but drops to LTE when you walk inside. Why?', a: 'High-frequency signals don’t pass through walls well, so the phone switches to a lower band that does', w: ['Buildings turn radio waves into sound', 'Indoor air is too thick for 5G', 'The phone is too cold outdoors'], sol: 'Walls, low-emissivity glass and concrete absorb short waves; lower bands get inside more easily.' },
        { q: 'What is a “small cell”?', a: 'A low-power base station covering tens to hundreds of meters, often on a lamp post or building', w: ['A tiny battery in your phone', 'A part of the SIM card', 'A cell drawn smaller on the map but with the same tower'], sol: 'Small cells add capacity where people crowd together and are essential for mmWave.' },
    ];

    const pool = list => rng => { const it = rng.pick(list); return mk(it.q, CA.mc(rng, it.a, it.w), it.sol, { kind: 'pool', a: it.a }); };

    // ── Lesson ───────────────────────────────────────────────────────────
    CA.register({
        id: 11,

        tutorial: [
            {
                h: 'The big problem: not enough spectrum',
                html: R`
                <p>Early car phones in the 1950s–70s used one powerful transmitter on a tall building to cover a whole city.
                   The trouble? Each conversation needs its own slice of spectrum, and a city had only a few dozen channels.
                   Once they were busy, nobody else could call — there were long waiting lists for the service.</p>
                <p>You can’t just make more spectrum: the radio frequencies are shared with TV, radio, aircraft, Wi-Fi and
                   everyone else. The breakthrough idea (from Bell Labs engineers) was to <strong>reuse</strong> the same
                   frequencies over and over:</p>
                <ul>
                    <li>Replace the one giant tower with many <strong>low-power towers</strong>, each covering a small area — a <strong>cell</strong>.</li>
                    <li>Give neighboring cells <strong>different</strong> channels so they don’t interfere.</li>
                    <li>Cells far enough apart <strong>reuse the same channels</strong>, because low-power signals fade before they get there.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> A cellular network is like a big school where every classroom
                   uses the same room numbers on each floor — “Room 3” on floor 1 and “Room 3” on floor 4 never get confused
                   because they are far apart. Reuse turns a few hundred channels into many thousands of simultaneous calls.</div>
                <p>The first cellular networks opened in Tokyo (1979) and Chicago (1983). That is why we still call phones
                   “cell phones”.</p>`,
            },
            {
                h: 'Hexagonal cells and frequency reuse',
                html: R`
                <p>A tower covers a roughly round area, but circles leave gaps or overlap. Engineers draw cells as
                   <strong>hexagons</strong>: they fit together with no gaps and are nearly round.</p>
                <p>The available channels are split into \(N\) groups. A <strong>cluster</strong> of \(N\) neighboring cells uses
                   every group once, and the pattern repeats across the map. The classic choice is \(N = 7\):</p>
                ${F.row(F.cap(hexGrid({ mark: 1 }), 'reuse pattern N = 7: cells with the same number share the same channels'))}
                <p>Look at the cells numbered 1 (outlined in orange): they all use the same channels, yet each is surrounded by
                   cells using different groups.</p>
                <div class="ca-formula">\[ \text{channels per cell} = \frac{\text{total channels}}{N} \]
                   \[ \text{total capacity} = (\text{channels per cell})\times(\text{number of cells}) \]</div>
                <p><strong>Example.</strong> An operator has 420 channels and uses \(N = 7\). Each cell gets \(420 \div 7 = 60\)
                   channels. With 50 cells in a city, it can carry \(60 \times 50 = 3000\) calls at once — instead of 420 with one tower.</p>
                <p>Only certain cluster sizes tile the map neatly: \(N = 1, 3, 4, 7, 9, 12, 13, \dots\) (numbers of the form
                   \(i^2 + ij + j^2\)). The distance between co-channel cells is</p>
                <div class="ca-formula">\[ D = R\sqrt{3N} \]</div>
                <p>where \(R\) is the cell radius (center to corner). Bigger \(N\) → co-channel cells farther apart → less
                   interference, but fewer channels per cell. Modern 4G and 5G use clever coding and often reuse every frequency
                   in every cell (\(N = 1\)), handling interference with smart scheduling — but the idea of reuse is the same.</p>`,
            },
            {
                h: 'Cell size, coverage and capacity',
                html: R`
                <p>The area of a regular hexagon with side \(s\) (center to corner) is</p>
                <div class="ca-formula">\[ A = \frac{3\sqrt3}{2}\,s^2 \approx 2.598\,s^2 \]</div>
                ${F.row(oneHex('s'))}
                <p>A cell with \(s = 2\) km covers \(2.598 \times 4 \approx 10.4\ \text{km}^2\). To cover a 520 km² city you’d need
                   about \(520 \div 10.4 = 50\) cells.</p>
                <p><strong>Cell splitting.</strong> Halve the side and each cell covers a quarter of the area — so you need 4 times as
                   many cells, and (since each cell has the same number of channels) the network carries <strong>4 times as many
                   users</strong>. That is why busy downtowns have towers every few hundred meters, while countryside cells reach
                   several kilometers or more.</p>
                <table>
                    <tr><th>Cell type</th><th>Typical radius</th><th>Where</th></tr>
                    <tr><td>Macro cell</td><td>1 to 30 km</td><td>tall towers, rural and suburban</td></tr>
                    <tr><td>Micro cell</td><td>200 m to 2 km</td><td>city streets</td></tr>
                    <tr><td>Small cell (pico/femto)</td><td>10 to 200 m</td><td>stadiums, malls, offices, mmWave poles</td></tr>
                </table>
                <div class="ca-warn"><strong>Area goes with the square.</strong> Side × 3 means area × 9, not × 3. Make cells
                   3 times smaller across and you need 9 times as many.</div>
                <div class="ca-tip">Many towers carry three antenna panels, each covering a 120° <strong>sector</strong> with its own
                   channels — another way to squeeze more users from one site.</div>`,
            },
            {
                h: 'How a call or text reaches you',
                html: R`
                <p>Radio is only the first and last few kilometers of a phone call. Here is the trip:</p>
                ${F.row(callPath())}
                <ol>
                    <li>Your phone talks by radio to the nearest <strong>base station</strong> (cell tower; called an eNodeB in 4G and a gNodeB in 5G).</li>
                    <li>The tower sends your data over <strong>backhaul</strong> (fiber or a microwave link) to the operator’s <strong>core network</strong>.</li>
                    <li>The core checks your <strong>SIM</strong> (an ID and a secret key that prove who you are), routes data to the
                        internet, or finds the phone you are calling.</li>
                    <li>To find a phone, the network keeps track of which <strong>area</strong> it is in and <strong>pages</strong> it through the
                        towers there. The other phone answers and gets its own radio channel.</li>
                </ol>
                <p><strong>Handoff (handover).</strong> As you ride in a car, your phone keeps measuring nearby towers. When a
                   neighbor becomes clearly stronger (by a safety margin, so it doesn’t flip back and forth), the network moves your
                   call to the new cell in a fraction of a second. You don’t notice — unless it fails and the call drops.</p>
                <div class="ca-key"><strong>Uplink and downlink.</strong> Phone → tower is the <strong>uplink</strong>; tower →
                   phone is the <strong>downlink</strong>. Most traffic (videos, web pages) flows on the downlink, so networks give it more capacity.</div>`,
            },
            {
                h: 'Talking and listening at once: FDD and TDD',
                html: R`
                <p>A phone call needs both directions at the same time. There are two ways to do it:</p>
                <ul>
                    <li><strong>FDD (frequency-division duplex)</strong> — two separate frequency bands, one for each direction,
                        like a two-lane road. Example: LTE Band 2 uses 1850–1910 MHz for the uplink and 1930–1990 MHz for the
                        downlink, 80 MHz apart (the <em>duplex spacing</em>).</li>
                    <li><strong>TDD (time-division duplex)</strong> — one band, and the two directions take turns very quickly,
                        like a one-lane bridge with a traffic light. Many 5G mid-band networks (around 3.5 GHz) are TDD and give more
                        of the time slots to the downlink.</li>
                </ul>
                <p>Many users also share each cell. Each generation divided the spectrum differently:</p>
                <table>
                    <tr><th>Method</th><th>Idea</th><th>Used in</th></tr>
                    <tr><td>FDMA</td><td>each call gets its own narrow channel (30 kHz in AMPS)</td><td>1G</td></tr>
                    <tr><td>TDMA</td><td>users take turns in time slots (GSM: 8 per 200 kHz carrier)</td><td>2G GSM</td></tr>
                    <tr><td>CDMA</td><td>everyone transmits at once with different codes</td><td>2G (IS-95), 3G</td></tr>
                    <tr><td>OFDMA</td><td>many narrow subcarriers (15 kHz in LTE) shared out in blocks</td><td>4G, 5G</td></tr>
                </table>
                <div class="ca-tip">A 20 MHz LTE channel uses 1200 subcarriers of 15 kHz = 18 MHz, leaving a little room at the edges as a guard band.</div>`,
            },
            {
                h: 'Five generations, 1G to 5G',
                html: R`
                <p>Roughly every ten years a new generation arrives. Speeds below are <em>about</em> what users typically see, not
                   the record peak numbers in advertisements.</p>
                <table>
                    <tr><th>Gen</th><th>Era</th><th>Main systems</th><th>What was new</th><th>Typical data speed</th></tr>
                    <tr><td>1G</td><td>1980s</td><td>AMPS, NMT</td><td>analog FM voice, no encryption</td><td>(voice only)</td></tr>
                    <tr><td>2G</td><td>1990s</td><td>GSM, CDMA</td><td>digital voice, encryption, SMS texts</td><td>about 0.1 Mbps (tens to ~200 kbps)</td></tr>
                    <tr><td>3G</td><td>2000s</td><td>UMTS, CDMA2000, HSPA</td><td>mobile internet, video calls</td><td>about 2 Mbps</td></tr>
                    <tr><td>4G</td><td>2010s</td><td>LTE</td><td>all-IP (even voice), OFDM, MIMO, apps and streaming</td><td>about 30 Mbps (tens)</td></tr>
                    <tr><td>5G</td><td>2019 on</td><td>5G NR</td><td>new bands incl. mmWave, low latency, massive MIMO</td><td>about 100–500 Mbps mid-band; 1 Gbps+ mmWave</td></tr>
                </table>
                <p>Download time is size ÷ speed (with 1 MB = 8 Mb). A 2 GB (2000 MB) movie is 16,000 Mb:</p>
                <ul>
                    <li>3G at 2 Mbps: \(16{,}000 \div 2 = 8000\) s — over 2 hours.</li>
                    <li>4G at 30 Mbps: about 533 s — around 9 minutes.</li>
                    <li>5G at 300 Mbps: about 53 s.</li>
                </ul>
                <div class="ca-warn"><strong>5G ≠ 5 GHz.</strong> “G” means generation. 5 GHz is a Wi-Fi band. And 2G/3G networks are
                   being switched off so their spectrum can carry 4G and 5G (US 3G networks shut down in 2022).</div>`,
            },
            {
                h: '5G bands: low, mid and millimeter wave',
                html: R`
                <p>5G uses three kinds of spectrum. Recall \(\lambda = \dfrac{c}{f}\):</p>
                ${F.row(bandBars())}
                <table>
                    <tr><th>Band</th><th>Example frequencies</th><th>Wavelength</th><th>Range</th><th>Speed</th></tr>
                    <tr><td>Low-band</td><td>600–900 MHz</td><td>about 33–50 cm</td><td>many km, indoors well</td><td>like good 4G</td></tr>
                    <tr><td>Mid-band</td><td>2.5 GHz, 3.5 GHz, US C-band 3.7–3.98 GHz</td><td>about 8–12 cm</td><td>about 1 km or so</td><td>hundreds of Mbps</td></tr>
                    <tr><td>mmWave (high-band)</td><td>24–40 GHz (e.g. 28, 39 GHz)</td><td>about 1 cm</td><td>a few hundred m, line of sight</td><td>1 Gbps and more</td></tr>
                </table>
                <p>Why the trade-off? Higher frequencies have lots of unused spectrum, so channels can be very wide (up to 100 MHz in
                   mid-band and 400 MHz in mmWave, versus 20 MHz for a typical LTE channel) — and wider channels carry more bits per
                   second. But short waves are blocked or absorbed by walls, glass, leaves (full of water) and even your hand.</p>
                <p>To fight this, 5G towers use <strong>massive MIMO</strong> antennas with dozens of tiny elements and
                   <strong>beamforming</strong>: they aim a focused beam at each phone, like a flashlight instead of a bare bulb.</p>
                <div class="ca-key"><strong>Key idea.</strong> Low frequency = coverage. High frequency = capacity and speed. Every
                   network mixes them: low-band blankets the country, mid-band covers towns, mmWave fills stadiums and busy streets.</div>`,
            },
            {
                h: 'Latency, power and your battery',
                html: R`
                <p><strong>Latency</strong> is the delay between sending something and the response arriving — not the download speed.
                   It matters most when things must react fast:</p>
                <ul>
                    <li><strong>Gaming.</strong> 100 ms of lag means your move shows up a tenth of a second late.</li>
                    <li><strong>Video calls.</strong> Long delays make people talk over each other.</li>
                    <li><strong>Cars and machines.</strong> A car at 108 km/h (30 m/s) travels \(30 \times 0.05 = 1.5\) m during 50 ms.</li>
                </ul>
                <p>Typical round-trip latencies are about 100 ms or more on 3G, 30–50 ms on 4G, and around 10–20 ms on today’s 5G
                   (5G was designed to reach as low as about 1 ms for special uses).</p>
                <div class="ca-formula">\[ \text{distance moved} = \text{speed} \times \text{delay}, \qquad 1\ \text{m/s} = 3.6\ \text{km/h} \]</div>
                <p><strong>Phone power.</strong> A phone transmits at most about <strong>0.2 W (23 dBm)</strong>, while a big tower
                   panel may send tens of watts. The network constantly tells your phone to use just enough power: near a tower it
                   may send a thousand times less (30 dB lower). Far away it turns up to the maximum and searches for better cells —
                   which is why your battery drains fast where the signal is weak.</p>
                <div class="ca-tip">Battery life in hours = capacity (mAh) ÷ average current (mA), the same formula as Lesson 10.
                   A 4500 mAh phone battery at an average 300 mA lasts 15 hours.</div>`,
            },
        ],

        summary: [
            { topic: 'Cells', points: [
                'Limited spectrum → many low-power cells; reuse channels in cells far apart.',
                'Channels per cell = total ÷ N (classic N = 7). Capacity = per-cell × number of cells.',
                'Hexagon area = (3√3/2)s². Smaller cells → more users. D = R√(3N).',
            ] },
            { topic: 'The network', points: [
                'Phone ↔ tower (radio) ↔ backhaul ↔ core network ↔ internet.',
                'SIM proves who you are; paging finds you; handoff keeps calls going.',
                'Uplink = phone → tower, downlink = tower → phone. FDD: two bands; TDD: take turns.',
            ] },
            { topic: 'Generations', points: [
                '1G analog voice; 2G digital + SMS; 3G mobile data; 4G LTE all-IP OFDM; 5G NR.',
                'Typical speeds: about 0.1, 2, 30, and 100s of Mbps.',
                'Download time = size in Mb ÷ speed in Mbps.',
            ] },
            { topic: '5G bands', points: [
                'Low-band (< 1 GHz): range. Mid-band (≈ 3.5 GHz): balance. mmWave (24–40 GHz): speed.',
                'λ = c/f: mmWave ≈ 1 cm, blocked by walls, leaves, hands.',
                'Latency: delay, not speed. Phone max power ≈ 0.2 W.',
            ] },
        ],

        examples: [
            {
                title: 'Channels per cell and total capacity',
                q: R`An operator has 560 channels and uses a 7-cell reuse pattern. How many channels does each cell get? If the city has 40 cells, how many calls can be carried at once?`,
                fig: hexGrid({ mark: 4, w: 240, h: 150, s: 17 }),
                steps: [
                    R`Each cluster of 7 cells shares the 560 channels: \(560 \div 7 = 80\) channels per cell.`,
                    R`Every cell can carry 80 calls, so 40 cells carry \(80 \times 40 = 3200\) calls at once.`,
                    R`Compare: a single tower with all 560 channels could carry only 560.`,
                ],
                answer: '80 channels per cell; 3200 calls',
            },
            {
                title: 'Wavelength of a 5G band',
                q: R`Find the wavelength of 5G signals at 3.75 GHz (C-band) and at 30 GHz (mmWave), in cm.`,
                steps: [
                    R`\(\lambda = \dfrac{c}{f} = \dfrac{3\times10^8}{3.75\times10^9} = 0.08\) m \(= 8\) cm.`,
                    R`\(\lambda = \dfrac{3\times10^8}{30\times10^9} = 0.01\) m \(= 1\) cm.`,
                    R`The mmWave is 8 times shorter — small enough to be blocked by a hand or a leaf.`,
                ],
                answer: '8 cm and 1 cm',
            },
            {
                title: 'Download time across generations',
                q: R`An app update is 600 MB. How long does it take on 3G at about 2 Mbps and on 5G at about 400 Mbps? (1 MB = 8 Mb.)`,
                steps: [
                    R`Size in megabits: \(600 \times 8 = 4800\) Mb.`,
                    R`3G: \(4800 \div 2 = 2400\) s \(= 40\) minutes.`,
                    R`5G: \(4800 \div 400 = 12\) s. That is 200 times faster.`,
                ],
                answer: '40 minutes vs 12 seconds',
            },
            {
                title: 'Latency on the road',
                q: R`A self-driving car travels at 90 km/h. How far does it move during a 4G latency of 40 ms, and during a 5G latency of 10 ms?`,
                steps: [
                    R`Speed in m/s: \(90 \div 3.6 = 25\) m/s.`,
                    R`4G: \(25 \times 0.040 = 1.0\) m.`,
                    R`5G: \(25 \times 0.010 = 0.25\) m \(= 25\) cm.`,
                ],
                answer: '1 m vs 25 cm',
            },
            {
                title: 'Area of a hexagonal cell',
                q: R`A hexagonal cell has side \(s = 1.5\) km. Using \(A = \frac{3\sqrt3}{2}s^2\), find its area. About how many such cells cover a 300 km² town?`,
                fig: oneHex('1.5 km'),
                steps: [
                    R`\(A = 2.598 \times 1.5^2 = 2.598 \times 2.25 \approx 5.85\ \text{km}^2\).`,
                    R`Cells needed: \(300 \div 5.85 \approx 51.3\).`,
                    R`You can’t build part of a tower, so round <em>up</em>: 52 cells (real networks add extra for overlap).`,
                ],
                answer: R`about 5.85 km²; 52 cells`,
            },
            {
                title: 'Splitting cells',
                q: R`A city is covered by 30 cells, each carrying 50 calls. The operator splits every cell into smaller cells with one-third the side length. How many calls can the network now carry?`,
                steps: [
                    R`Side \(\div 3\) means area \(\div 3^2 = 9\), so each old cell becomes 9 new cells.`,
                    R`Cells: \(30 \times 9 = 270\).`,
                    R`Each still carries 50 calls: \(270 \times 50 = 13{,}500\) calls (9 times as many).`,
                ],
                answer: '13,500 calls',
            },
        ],

        practice: [
            {
                id: 'channels-per-cell', name: 'Channels per cell', level: 1,
                gen(rng) {
                    const n = rng.pick([3, 4, 7, 7, 7, 12]), per = rng.int(8, 90), T = n * per;
                    const kind = rng.int(0, 1);
                    if (kind === 0) return mk(R`A cellular operator has ${comma(T)} channels and uses a reuse pattern with clusters of ${n} cells (N = ${n}). How many channels does each cell get?`,
                        N(per, 'channels'), R`\(${tn(T)} \div ${n} = ${per}\) channels per cell.`, { kind, T, n }, n === 7 ? hexGrid({ w: 220, h: 140, s: 16 }) : undefined);
                    return mk(R`In a network with reuse factor N = ${n}, every cell gets ${per} channels. How many channels does the operator have in total?`,
                        N(T, 'channels'), R`\(${per} \times ${n} = ${tn(T)}\) channels.`, { kind, per, n });
                },
            },
            { id: 'gen-facts', name: 'Generations 1G to 5G', level: 1, gen: pool(GEN) },
            {
                id: 'cell-wavelength', name: 'Wavelengths of cellular bands', level: 1,
                gen(rng) {
                    const FQ = [
                        ['low-band 5G', 600, 'MHz'], ['an LTE 700 MHz band channel', 750, 'MHz'], ['a 4G channel', 1500, 'MHz'], ['an LTE band 41 channel', 2500, 'MHz'],
                        ['a 5G channel', 3000, 'MHz'], ['a C-band 5G channel', 3750, 'MHz'], ['an LTE channel', 2000, 'MHz'],
                        ['5G mmWave', 24, 'GHz'], ['5G mmWave', 30, 'GHz'], ['5G mmWave', 37.5, 'GHz'], ['5G mmWave', 25, 'GHz'], ['5G mmWave', 40, 'GHz'],
                        ['a 4G channel', 2400, 'MHz'], ['low-band 4G', 800, 'MHz'], ['a low-band 5G channel', 625, 'MHz'], ['a PCS-band LTE channel', 1875, 'MHz'],
                        ['a cellular-band channel', 850, 'MHz'], ['a PCS-band channel', 1900, 'MHz'], ['a mid-band 5G channel', 3500, 'MHz'], ['a low-band LTE channel', 700, 'MHz'],
                        ['5G mmWave', 28, 'GHz'], ['5G mmWave', 39, 'GHz'], ['an AWS-band LTE channel', 2125, 'MHz'], ['a C-band 5G channel', 3800, 'MHz'],
                    ];
                    const [what, fv, u] = rng.pick(FQ), f = fv * (u === 'GHz' ? 1e9 : 1e6), cm = 3e10 / f;
                    const asMm = u === 'GHz' && rng.bool(0.5);
                    const clean = Math.abs(cm * 1e4 - Math.round(cm * 1e4)) < 1e-6;
                    const rev = clean && rng.bool(0.3);
                    if (rev) {
                        return mk(R`A cellular signal has a wavelength of ${pn(cm)} cm. What is its frequency, in ${u}? (c = 3 × 10⁸ m/s.)`,
                            N(fv, u), R`\(f = \frac{c}{\lambda} = \frac{3\times10^8}{${tn(cm / 100)}\ \text{m}} = ${tn(f, 0)}\) Hz \(= ${tn(fv)}\) ${u}.`, { kind: 'rev', cm, fv, u });
                    }
                    const lam = asMm ? cm * 10 : cm;
                    return mk(R`What is the wavelength of ${what} at ${pn(fv)} ${u}, in ${asMm ? 'millimeters' : 'centimeters'}? (c = 3 × 10⁸ m/s.${clean ? '' : ' Round to 3 significant figures.'})`,
                        clean ? N(lam, asMm ? 'mm' : 'cm') : AW(sig(lam, 3), asMm ? 'mm' : 'cm', 0.01), R`\(\lambda = \frac{3\times10^8}{${tn(f, 0)}} \approx ${tn(cm / 100, 5)}\) m \(${clean ? '=' : '\\approx'} ${tn(clean ? cm : sig(cm, 3))}\) cm${asMm ? R` \(${clean ? '=' : '\\approx'} ${tn(clean ? cm * 10 : sig(cm * 10, 3))}\) mm` : ''}.`, { kind: 'lam', f, asMm });
                },
            },
            { id: 'cell-concepts', name: 'How a cellular network works', level: 1, gen: pool(CONCEPTS) },
            {
                id: 'download-time', name: 'Download times across generations', level: 2,
                gen(rng) {
                    const G = [['2G', 0.1], ['2G (EDGE)', 0.2], ['3G', 2], ['3G (HSPA)', 4], ['4G LTE', 20], ['4G LTE', 25], ['4G LTE', 40], ['4G LTE', 50], ['5G low-band', 80], ['5G mid-band', 200], ['5G mid-band', 250], ['5G mid-band', 400], ['5G mmWave', 1000], ['5G mmWave', 1600]];
                    const FILES = [['a song', [4, 5, 6, 8]], ['a photo', [2, 3, 4, 5]], ['an app', [50, 100, 150, 200, 250]], ['a podcast episode', [40, 50, 60, 80]], ['a TV episode', [500, 750, 1000, 1500]], ['a movie', [2000, 2500, 3000, 4000, 5000]], ['a game update', [1000, 2000, 2500, 5000]]];
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        let g, f, S, t;
                        do { g = rng.pick(G); f = rng.pick(FILES); S = rng.pick(f[1]); t = 8 * S / g[1]; } while (t < 0.5 || t > 50000 || Math.abs(t * 10 - Math.round(t * 10)) > 1e-9);
                        const big = t >= 120 && Math.abs(t / 60 * 10 - Math.round(t / 60 * 10)) < 1e-9;
                        return mk(R`About how long does it take to download ${f[0]} of ${comma(S)} MB on ${g[0]} at about ${pn(g[1])} Mbps? Answer in ${big ? 'minutes' : 'seconds'}. (1 MB = 8 Mb.)`,
                            N(big ? t / 60 : t, big ? 'min' : 's'), R`\(${tn(S)} \times 8 = ${tn(8 * S)}\) Mb; \(${tn(8 * S)} \div ${g[1]} = ${tn(t)}\) s${big ? R` \(= ${tn(t / 60)}\) min` : ''}.`, { kind, S, r: g[1], big });
                    }
                    if (kind === 1) {
                        let a, b;
                        do { [a, b] = rng.sample(G, 2); } while (a[1] === b[1] || !Number.isInteger(Math.max(a[1], b[1]) / Math.min(a[1], b[1])));
                        const [slow, fast] = a[1] < b[1] ? [a, b] : [b, a], S = rng.pick([100, 200, 500, 1000]);
                        return mk(R`The same ${comma(S)} MB file is downloaded on ${slow[0]} at about ${pn(slow[1])} Mbps and on ${fast[0]} at about ${pn(fast[1])} Mbps. How many times faster is the second download?`,
                            N(fast[1] / slow[1], 'times'), R`Time is size ÷ speed, so the ratio of times is the ratio of speeds: \(${fast[1]} \div ${slow[1]} = ${tn(fast[1] / slow[1])}\). (The file size doesn’t matter.)`, { kind, a: slow[1], b: fast[1] });
                    }
                    let S, r1, r2, d;
                    do { S = rng.pick([250, 500, 750, 1000, 1500, 2000]); r1 = rng.pick([20, 25, 40, 50]); r2 = rng.pick([200, 250, 400, 500, 1000]); d = 8 * S / r1 - 8 * S / r2; } while (Math.abs(d * 10 - Math.round(d * 10)) > 1e-9);
                    return mk(R`A ${comma(S)} MB video downloads on 4G at about ${r1} Mbps or on 5G at about ${r2} Mbps. How many seconds does 5G save? (1 MB = 8 Mb.)`,
                        N(d, 's'), R`4G: \(${tn(8 * S)} \div ${r1} = ${tn(8 * S / r1)}\) s. 5G: \(${tn(8 * S)} \div ${r2} = ${tn(8 * S / r2)}\) s. Saved: \(${tn(d)}\) s.`, { kind, S, r1, r2 });
                },
            },
            {
                id: 'reuse-capacity', name: 'Frequency reuse and network capacity', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2), n = rng.pick([3, 4, 7, 7, 12]), per = rng.int(10, 60), T = per * n;
                    if (kind === 0) {
                        const cells = rng.int(12, 200);
                        return mk(R`An operator has ${comma(T)} channels, reuse factor N = ${n}, and ${cells} cells in its city. How many calls can the network carry at the same time (one call per channel)?`,
                            N(per * cells, 'calls'), R`Per cell: \(${tn(T)} \div ${n} = ${per}\). Network: \(${per} \times ${cells} = ${tn(per * cells)}\) calls.`, { kind, T, n, cells });
                    }
                    if (kind === 1) {
                        const k = rng.int(3, 40);
                        return mk(R`A city is covered by ${k} complete clusters of ${n} cells each. The operator owns ${comma(T)} channels. How many times is each channel reused across the city, and how many calls can be carried at once? Give the number of calls.`,
                            N(k * T, 'calls'), R`Each cluster uses all ${tn(T)} channels once, so each channel is used ${k} times. Calls: \(${k} \times ${tn(T)} = ${tn(k * T)}\).`, { kind, k, T });
                    }
                    const n2 = rng.pick([3, 4, 7, 12].filter(x => x !== n)), cells = rng.int(20, 120);
                    const T2 = n * n2 * rng.int(4, 20), c1 = T2 / n * cells, c2 = T2 / n2 * cells;
                    return mk(R`An operator with ${comma(T2)} channels and ${cells} cells changes its reuse factor from N = ${n} to N = ${n2}. By how many calls does its total capacity change? (Give a positive number if it rises, negative if it falls.)`,
                        N(c2 - c1, 'calls'), R`Before: \(\frac{${tn(T2)}}{${n}}\times${cells} = ${tn(c1)}\). After: \(\frac{${tn(T2)}}{${n2}}\times${cells} = ${tn(c2)}\). Change: \(${tn(c2 - c1)}\).`, { kind, T2, n, n2, cells });
                },
            },
            {
                id: 'cell-splitting', name: 'Smaller cells, more users', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2), k = rng.int(2, 5);
                    if (kind === 0) {
                        const cells = rng.int(10, 80);
                        return mk(R`A town is covered by ${cells} cells. Every cell is replaced by smaller cells with 1/${k} of the side length. How many cells are there now?`,
                            N(cells * k * k, 'cells'), R`Area scales with side squared: each old cell becomes \(${k}^2 = ${k * k}\) cells. \(${cells} \times ${k * k} = ${tn(cells * k * k)}\).`, { kind, cells, k });
                    }
                    if (kind === 1) {
                        const cells = rng.int(10, 60), per = rng.int(20, 80);
                        return mk(R`A network has ${cells} cells, each carrying ${per} calls. Each cell is split into cells with 1/${k} of the radius (same channels per cell). How many calls can the network carry now?`,
                            N(cells * k * k * per, 'calls'), R`Cells: \(${cells}\times${k * k} = ${cells * k * k}\). Calls: \(${cells * k * k}\times${per} = ${tn(cells * k * k * per)}\).`, { kind, cells, k, per });
                    }
                    const r = CA.round(k * rng.pick([0.1, 0.2, 0.25, 0.3, 0.5, 0.75, 1, 1.5, 2, 2.5]), 4), m = k * k;
                    return mk(R`Cells of radius ${pn(r)} km are too crowded. The operator wants ${m} times the capacity by splitting cells (same channels per cell). What should the new cell radius be, in km?`,
                        N(r / k, 'km'), R`Capacity \(\times ${m}\) needs \(${m}\) times as many cells, so each covers \(\frac{1}{${m}}\) of the area: radius \(\div\sqrt{${m}} = \div ${k}\). \(${r} \div ${k} = ${tn(r / k)}\) km.`, { kind, r, k });
                },
            },
            {
                id: 'duplex', name: 'FDD, TDD and OFDM channels', level: 2,
                gen(rng) {
                    const BANDS_FDD = [
                        { b: 'LTE Band 2', ul: [1850, 1910], dl: [1930, 1990] },
                        { b: 'LTE Band 4', ul: [1710, 1755], dl: [2110, 2155] },
                        { b: 'LTE Band 5', ul: [824, 849], dl: [869, 894] },
                        { b: 'LTE Band 12', ul: [699, 716], dl: [729, 746] },
                        { b: 'LTE Band 13', ul: [777, 787], dl: [746, 756] },
                        { b: 'LTE Band 71', ul: [663, 698], dl: [617, 652] },
                    ];
                    const kind = rng.int(0, 4);
                    if (kind === 0) {
                        const B = rng.pick(BANDS_FDD), sp = Math.abs(B.dl[0] - B.ul[0]);
                        return mk(R`${B.b} is an FDD band: uplink ${B.ul[0]}–${B.ul[1]} MHz and downlink ${B.dl[0]}–${B.dl[1]} MHz. What is the duplex spacing — the gap between the start of the uplink band and the start of the downlink band, in MHz?`,
                            N(sp, 'MHz'), R`\(|${B.dl[0]} - ${B.ul[0]}| = ${sp}\) MHz.`, { kind, sp });
                    }
                    if (kind === 1) {
                        const B = rng.pick(BANDS_FDD), w = B.ul[1] - B.ul[0];
                        return mk(R`${B.b} uses uplink ${B.ul[0]}–${B.ul[1]} MHz and downlink ${B.dl[0]}–${B.dl[1]} MHz. How much spectrum, in MHz, does the band use in total (both directions)?`,
                            N(2 * w, 'MHz'), R`Each direction: \(${B.ul[1]} - ${B.ul[0]} = ${w}\) MHz. Both: \(2\times${w} = ${2 * w}\) MHz.`, { kind, w });
                    }
                    if (kind === 2) {
                        const W = rng.pick([1.08, 2.7, 4.5, 9, 13.5, 18]), scs = 15, n = Math.round(W * 1000 / scs);
                        return mk(R`An LTE channel spreads its data over ${pn(W)} MHz using OFDM subcarriers spaced 15 kHz apart. How many subcarriers is that?`,
                            N(n, 'subcarriers'), R`\(${tn(W * 1000)}\ \text{kHz} \div 15\ \text{kHz} = ${tn(n)}\) subcarriers.`, { kind, W, n });
                    }
                    if (kind === 3) {
                        const scs = rng.pick([15, 30, 60, 120]), W = rng.pick({ 15: [20, 40, 50], 30: [20, 40, 50, 100], 60: [50, 100, 200], 120: [100, 200, 400] }[scs]), n = W * 1000 / scs;
                        return mk(R`Ignoring guard bands, how many ${scs} kHz OFDM subcarriers fit in a ${W} MHz 5G channel?`,
                            N(Math.floor(n), 'subcarriers'), R`\(${W}{,}000\ \text{kHz} \div ${scs}\ \text{kHz} = ${tn(n)}\)${Number.isInteger(n) ? '' : R`, so ${Math.floor(n)} whole subcarriers`}.`, { kind, W, scs });
                    }
                    const slots = rng.pick([5, 8, 10, 20]), dn = rng.int(Math.ceil(slots / 2), slots - 1), pct = dn / slots * 100;
                    return mk(R`A 5G TDD cell repeats a pattern of ${slots} time slots: ${dn} are used for the downlink and the rest for the uplink. What percentage of the time goes to the downlink?`,
                        N(pct, '%'), R`\(\frac{${dn}}{${slots}}\times100 = ${tn(pct)}\%\). TDD lets the operator give more time to downloads.`, { kind, slots, dn });
                },
            },
            {
                id: 'latency-distance', name: 'Latency: how far does it move?', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const vk = rng.pick([36, 54, 72, 90, 108, 126, 18]), v = vk / 3.6;
                    const what = rng.pick(['self-driving car', 'delivery robot', 'race car', 'bus', 'remote-controlled drone', 'train']);
                    if (kind === 0) {
                        const t = rng.pick([1, 5, 10, 20, 30, 40, 50, 100, 150, 200]), cm = v * t / 10;
                        return mk(R`A ${what} moves at ${vk} km/h. How many centimeters does it travel during a network delay of ${t} ms?`,
                            N(CA.round(cm, 4), 'cm'), R`\(${vk} \div 3.6 = ${tn(v)}\) m/s. \(${tn(v)} \times ${t / 1000} = ${tn(v * t / 1000)}\) m \(= ${tn(cm)}\) cm.`, { kind, vk, t });
                    }
                    if (kind === 1) {
                        const t1 = rng.pick([30, 40, 50, 60, 100]), t2 = rng.pick([1, 5, 10, 20]), cm = v * (t1 - t2) / 10;
                        return mk(R`A ${what} moves at ${vk} km/h. Its control link has a latency of ${t1} ms on 4G and ${t2} ms on 5G. How many centimeters less does it travel “blind” on 5G?`,
                            N(CA.round(cm, 4), 'cm'), R`Difference: \(${t1} - ${t2} = ${t1 - t2}\) ms. \(${tn(v)}\ \text{m/s} \times ${(t1 - t2) / 1000}\ \text{s} = ${tn(cm / 100)}\) m \(= ${tn(cm)}\) cm.`, { kind, vk, t1, t2 });
                    }
                    const L = rng.pick([0.5, 1, 1.5, 2, 2.5, 3]), t = L / v * 1000;
                    if (Math.abs(t - Math.round(t)) > 1e-9) return this.gen(rng);
                    return mk(R`A ${what} at ${vk} km/h must not move more than ${pn(L)} m before a “stop” command arrives. What is the largest delay allowed, in ms?`,
                        N(Math.round(t), 'ms'), R`\(${vk} \div 3.6 = ${tn(v)}\) m/s. \(t = ${L} \div ${tn(v)} = ${tn(t / 1000)}\) s \(= ${Math.round(t)}\) ms.`, { kind, vk, L });
                },
            },
            { id: 'bands-5g', name: 'Low-band, mid-band and mmWave', level: 2, gen: pool(BANDS) },
            {
                id: 'tdma-channels', name: 'Counting voice channels: 1G and 2G', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const W = rng.pick([5, 7.2, 10, 12.4, 15, 20, 25]), carriers = Math.round(W * 1000 / 200);
                        return mk(R`A GSM operator has ${pn(W)} MHz of spectrum in each direction. GSM carriers are 200 kHz wide and each carries 8 calls using time slots. Ignoring guard bands, how many calls can share this spectrum at once (before reuse)?`,
                            N(8 * carriers, 'calls'), R`Carriers: \(${tn(W * 1000)}\ \text{kHz} \div 200 = ${carriers}\). Calls: \(${carriers}\times8 = ${tn(8 * carriers)}\).`, { kind, W });
                    }
                    if (kind === 1) {
                        const W = rng.pick([3, 6, 9, 10, 12, 12.5, 15, 20]), n = Math.floor(W * 1000 / 30 + 1e-9);
                        return mk(R`The 1G AMPS system gave each call its own 30 kHz channel. How many whole channels fit in ${pn(W)} MHz?`,
                            N(n, 'channels'), R`\(${tn(W * 1000)}\ \text{kHz} \div 30 = ${tn(W * 1000 / 30)}\), so ${n} whole channels.${W === 12.5 ? ' (AMPS operators really had about 12.5 MHz each and 416 channels.)' : ''}`, { kind, W });
                    }
                    const carriers = rng.int(3, 18) * 7, n = 7;
                    return mk(R`A GSM operator has ${carriers} carriers (8 calls each) and uses a 7-cell reuse pattern. How many calls can each cell carry?`,
                        N(carriers / n * 8, 'calls'), R`Carriers per cell: \(${carriers}\div7 = ${carriers / 7}\). Calls: \(${carriers / 7}\times8 = ${carriers / 7 * 8}\).`, { kind, carriers });
                },
            },
            {
                id: 'phone-power', name: 'Phone power and battery', level: 2,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const drop = rng.pick([10, 20, 30, 40]), lo = 23 - drop;
                        return mk(R`Far from a tower a phone transmits at 23 dBm. Near the tower, power control turns it down to ${lo} dBm. By what factor did the transmit power drop?`,
                            N(10 ** (drop / 10), 'times'), R`A drop of \(23 - (${lo}) = ${drop}\) dB. Every 10 dB is a factor of 10: \(10^{${drop / 10}} = ${tn(10 ** (drop / 10))}\).`, { kind, drop });
                    }
                    if (kind === 1) {
                        let C, I, h;
                        do { C = rng.pick([3000, 3500, 4000, 4500, 5000]); I = rng.pick([150, 200, 250, 300, 400, 500, 600, 750]); h = C / I; } while (Math.abs(h * 10 - Math.round(h * 10)) > 1e-9);
                        const where = rng.pick(['in a strong-signal area', 'in a weak-signal area', 'while streaming video on 5G', 'while on a long video call', 'while navigating with maps']);
                        return mk(R`A phone has a ${comma(C)} mAh battery and draws an average of ${I} mA ${where}. How many hours will it last?`,
                            N(h, 'h'), R`\(${tn(C)} \div ${I} = ${tn(h)}\) hours.`, { kind, C, I });
                    }
                    let C, Ig, Iw;
                    do { C = rng.pick([3000, 4000, 4500, 5000]); Ig = rng.pick([150, 200, 250]); Iw = Ig + rng.pick([50, 100, 150, 250, 300]); } while (Math.abs((C / Ig - C / Iw) * 10 - Math.round((C / Ig - C / Iw) * 10)) > 1e-9);
                    const d = C / Ig - C / Iw;
                    return mk(R`A phone with a ${comma(C)} mAh battery averages ${Ig} mA where the signal is strong but ${Iw} mA where it is weak (it transmits harder and searches for towers). How many fewer hours does it last in the weak-signal area?`,
                        N(CA.round(d, 4), 'h'), R`Strong: \(${tn(C)}\div${Ig} = ${tn(C / Ig)}\) h. Weak: \(${tn(C)}\div${Iw} = ${tn(C / Iw)}\) h. Difference: \(${tn(d)}\) h.`, { kind, C, Ig, Iw });
                },
            },
            {
                id: 'hex-coverage', name: 'Hexagon cells: area and towers needed', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    const s = rng.pick([0.2, 0.3, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), A = HEX_K * s * s;
                    if (kind === 0) {
                        const shown = sig(A, 3);
                        return mk(R`A cell is a regular hexagon with side ${pn(s)} km (center to corner). Find its area in km², using \(A = \frac{3\sqrt3}{2}s^2\). Round to 3 significant figures.`,
                            AW(shown, 'km²', 0.01), R`\(A = \frac{3\sqrt3}{2}\times${s}^2 = 2.598\times${tn(s * s)} \approx ${tn(shown)}\ \text{km}^2\).`, { kind, s }, oneHex(`${pn(s)} km`));
                    }
                    if (kind === 1) {
                        let region, cells;
                        do { region = rng.pick([20, 50, 80, 100, 150, 200, 250, 300, 400, 500, 750, 1000, 1200, 2000]); cells = region / A; } while (cells < 3 || cells > 3000 || cells - Math.floor(cells) < 0.1 || cells - Math.floor(cells) > 0.9);
                        return mk(R`A town of ${comma(region)} km² is to be covered with hexagonal cells of side ${pn(s)} km. Using \(A = \frac{3\sqrt3}{2}s^2\) and ignoring overlap and the town’s shape, what is the smallest whole number of cells needed?`,
                            N(Math.ceil(cells), 'cells'), R`One cell: \(2.598\times${tn(s * s)}\approx${tn(A, 3)}\ \text{km}^2\). \(${tn(region)}\div${tn(A, 3)}\approx${tn(cells, 1)}\), so round up to ${Math.ceil(cells)} cells.`, { kind, region, s, cells: Math.ceil(cells) }, oneHex(`${pn(s)} km`));
                    }
                    const cells = rng.int(5, 400), total = cells * A, shown = sig(total, 3);
                    return mk(R`A network has ${cells} hexagonal cells, each with side ${pn(s)} km. What total area do they cover, in km²? (\(A = \frac{3\sqrt3}{2}s^2\) per cell.) Round to 3 significant figures.`,
                        AW(shown, 'km²', 0.01), R`One cell: \(2.598\times${tn(s * s)}\approx${tn(A, 4)}\ \text{km}^2\). Total: \(${cells}\times${tn(A, 4)}\approx${tn(shown)}\ \text{km}^2\).`, { kind, s, cells });
                },
            },
            {
                id: 'capacity-design', name: 'Designing a city network', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 1);
                    const n = rng.pick([3, 4, 7, 7, 12]), per = rng.int(10, 50), T = per * n;
                    if (kind === 0) {
                        let s, area, cells;
                        do { s = rng.pick([0.5, 1, 1.5, 2, 2.5, 3]); area = rng.pick([50, 100, 150, 200, 300, 400, 600]); cells = area / (HEX_K * s * s); } while (cells < 4 || cells > 2000 || cells - Math.floor(cells) < 0.1 || cells - Math.floor(cells) > 0.9);
                        const C = Math.ceil(cells);
                        return mk(R`A ${area} km² city is covered with hexagonal cells of side ${pn(s)} km (\(A = \frac{3\sqrt3}{2}s^2\)). The operator has ${comma(T)} channels and uses N = ${n}. First find the number of cells needed (round up), then how many calls the network can carry at once.`,
                            N(C * per, 'calls'), R`Cell area \(\approx${tn(HEX_K * s * s, 3)}\ \text{km}^2\); cells \(= ${area}\div${tn(HEX_K * s * s, 3)}\approx${tn(cells, 1)}\to${C}\). Per cell: \(${tn(T)}\div${n} = ${per}\). Calls: \(${C}\times${per} = ${tn(C * per)}\).`, { kind, area, s, T, n });
                    }
                    let U, area, cells, side;
                    do { U = rng.pick([2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000]); area = rng.pick([50, 80, 100, 120, 150, 200]); cells = Math.ceil(U / per); side = Math.sqrt(area / cells / HEX_K); } while (cells < 10 || cells > 1500 || side < 0.1 || side > 5);
                    const shown = sig(side, 2);
                    return mk(R`An operator must carry ${comma(U)} simultaneous calls in a ${area} km² city. It has ${comma(T)} channels and uses N = ${n}. How many cells does it need (round up)? Then what is the largest hexagon side it can use, in km? (\(A = \frac{3\sqrt3}{2}s^2\).) Give the side to 2 significant figures.`,
                        AW(shown, 'km', 0.03), R`Per cell: \(${tn(T)}\div${n} = ${per}\) calls, so cells \(= \lceil ${tn(U)}\div${per}\rceil = ${cells}\). Each cell may cover \(${area}\div${cells}\approx${tn(area / cells, 4)}\ \text{km}^2\), so \(s = \sqrt{${tn(area / cells, 4)}\div2.598}\approx${tn(shown)}\) km.`, { kind, U, area, T, n, cells });
                },
            },
            {
                id: 'reuse-distance', name: 'Reuse distance and interference', level: 3,
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const n = rng.pick([3, 4, 7, 9, 12, 13]), Rk = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 8, 10]), D = Rk * Math.sqrt(3 * n), shown = sig(D, 3);
                        return mk(R`In a hexagonal layout with cluster size N = ${n} and cell radius R = ${pn(Rk)} km, how far apart are the centers of two cells using the same channels? Use \(D = R\sqrt{3N}\) and round to 3 significant figures.`,
                            AW(shown, 'km', 0.01), R`\(D = ${Rk}\times\sqrt{3\times${n}} = ${Rk}\times\sqrt{${3 * n}}\approx${tn(shown)}\) km.`, { kind, n, Rk }, n === 7 ? hexGrid({ mark: 1, w: 240, h: 150, s: 16 }) : undefined);
                    }
                    if (kind === 1) {
                        const q = rng.pick([3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7]), need = q * q / 3, best = VALID_N.find(x => x >= need - 1e-9);
                        const wrongs = VALID_N.filter(x => x !== best && Math.abs(VALID_N.indexOf(x) - VALID_N.indexOf(best)) <= 2).map(String);
                        return mk(R`To keep interference low, co-channel cells must be at least ${q} cell radii apart (\(D/R \ge ${q}\)). Using \(D = R\sqrt{3N}\), what is the smallest allowed cluster size N? (Allowed values are 1, 3, 4, 7, 9, 12, 13, 16, 19, 21, …)`,
                            CA.mc(rng, String(best), wrongs), R`Need \(\sqrt{3N}\ge${q}\), so \(3N\ge${tn(q * q)}\) and \(N\ge${tn(need, 2)}\). The smallest allowed value is ${best}.`, { kind, q, best });
                    }
                    const n = rng.pick([3, 4, 7, 9, 12]), si = (3 * n) ** 2 / 6;
                    return mk(R`A rough rule for hexagonal cells (with signals fading as \(1/d^4\) and six nearby interfering cells) is \(\frac{S}{I} = \frac{(D/R)^4}{6} = \frac{(3N)^2}{6}\). What is the signal-to-interference ratio for N = ${n}? (Give the ratio, not decibels.)`,
                        N(si, ''), R`\(\frac{(3\times${n})^2}{6} = \frac{${(3 * n) ** 2}}{6} = ${tn(si)}\).${n === 7 ? ' (About 18.7 dB — the classic reason 1G systems chose N = 7.)' : ''}`, { kind, n, si });
                },
            },
        ],

        assignment: [
            ['channels-per-cell', 4], ['gen-facts', 4], ['cell-wavelength', 4], ['cell-concepts', 3],
            ['download-time', 3], ['reuse-capacity', 3], ['cell-splitting', 3], ['duplex', 3], ['latency-distance', 3], ['bands-5g', 3], ['tdma-channels', 3], ['phone-power', 2],
            ['hex-coverage', 4], ['capacity-design', 4], ['reuse-distance', 4],
        ],
    });
})();
