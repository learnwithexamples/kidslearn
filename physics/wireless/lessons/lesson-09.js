/* Wireless Communications · Lesson 9: Wi-Fi — Wireless Networks at Home */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, WL = CA.wl;
    const { INK, ACCENT, DARK, FILL } = F.colors;
    /** A problem; `chk` holds the givens for the independent checker and never reaches a page. */
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    const fmt = x => String(CA.round(x, 4));
    const cap = s => s[0].toUpperCase() + s.slice(1);
    const DEV = ['a laptop', 'a phone', 'a game console', 'a smart TV', 'a tablet', 'a desktop computer', 'a streaming stick', 'a VR headset'];

    // ── Channels ─────────────────────────────────────────────────────────
    const center24 = n => 2407 + 5 * n;            // channels 1–13
    const center5 = n => 5000 + 5 * n;
    const center6 = n => 5950 + 5 * n;
    // US 5 GHz channel numbers (center of the channel) for each width.
    const CH5 = { 20: [36, 40, 44, 48, 52, 56, 60, 64, 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140, 144, 149, 153, 157, 161, 165], 40: [38, 46, 54, 62, 102, 110, 118, 126, 134, 142, 151, 159], 80: [42, 58, 106, 122, 138, 155], 160: [50, 114] };
    const CH6 = { 20: Array.from({ length: 59 }, (_, i) => 1 + 4 * i), 40: Array.from({ length: 29 }, (_, i) => 3 + 8 * i), 80: Array.from({ length: 14 }, (_, i) => 7 + 16 * i), 160: Array.from({ length: 7 }, (_, i) => 15 + 32 * i) };
    const overlap20 = (a, b) => Math.max(0, 20 - 5 * Math.abs(a - b));

    // ── Figures ──────────────────────────────────────────────────────────
    /** 2.4 GHz channels as blocks (20 MHz wide); `lift` lists channels drawn on a second row. */
    function chan24(chs, opt = {}) {
        const fills = ['#c3dafe', '#fbd38d', '#c6f6d5', '#fed7e2', '#e9d8fd'];
        const blocks = chs.map((n, i) => ({ f0: center24(n) - 10, f1: center24(n) + 10, label: `ch ${n}`, lift: (opt.lift || []).includes(n) ? 30 : 0, h: 28, fill: (opt.hi || []).includes(n) ? '#fbb6a0' : fills[i % fills.length] }));
        return WL.spectrum(blocks, { min: 2400, max: 2484, unit: 'MHz', ticks: opt.ticks || [2400, 2442, 2484], h: (opt.lift || []).length ? 128 : 98 });
    }

    /** Home network: internet → modem → router → devices. */
    function homeFig() {
        let b = F.poly([[8, 74], [150, 74], [150, 160], [8, 160]], { stroke: '#a0aec0', width: 1.2 }) + F.poly([[2, 78], [79, 30], [156, 78]], { open: true, stroke: '#a0aec0', width: 1.2 });
        b += F.ellipse(232, 26, 48, 16, { fill: '#edf2f7', stroke: INK, width: 1 }) + F.text(232, 30, 'the internet', { anchor: 'middle', size: 10 });
        b += F.rect(20, 120, 50, 22, { fill: FILL, stroke: INK, width: 1 }) + F.text(45, 135, 'modem', { anchor: 'middle', size: 10 });
        b += F.path('M70 131 C 180 131, 230 90, 232 42', { stroke: INK, width: 1.2, dash: '4 3' }) + F.text(214, 112, 'cable / fiber', { anchor: 'middle', size: 9 });
        b += F.rect(88, 120, 50, 22, { fill: FILL, stroke: INK, width: 1 }) + F.text(113, 135, 'router', { anchor: 'middle', size: 10 }) + F.line(70, 131, 88, 131, { stroke: INK, width: 1.2 });
        b += F.line(108, 120, 106, 106, { stroke: INK, width: 1.4 }) + F.line(118, 120, 120, 106, { stroke: INK, width: 1.4 });
        [14, 22, 30].forEach(r => { b += F.arc(113, 108, r, 30, 150, { stroke: ACCENT, width: 1.2 }); });
        [[30, 92, 'phone'], [76, 86, 'laptop'], [132, 92, 'TV']].forEach(([x, y, t]) => { b += F.text(x, y, t, { anchor: 'middle', size: 10, fill: DARK, bold: true }); });
        b += F.text(79, 176, 'Wi-Fi covers only the inside of the house', { anchor: 'middle', size: 9.5, fill: '#4a5568' });
        return F.svg(290, 182, b, { label: 'home network' });
    }

    /** Channel bonding in 5 GHz: 4 × 20 MHz → 2 × 40 MHz → 1 × 80 MHz. */
    function bondFig() {
        const blocks = [36, 40, 44, 48].map(n => ({ f0: center5(n) - 10, f1: center5(n) + 10, label: String(n), h: 22 }))
            .concat([38, 46].map(n => ({ f0: center5(n) - 20, f1: center5(n) + 20, label: `${n} (40 MHz)`, h: 22, lift: 26, fill: '#fbd38d' })))
            .concat([{ f0: 5170, f1: 5250, label: '42 (80 MHz)', h: 22, lift: 52, fill: '#c6f6d5' }]);
        return WL.spectrum(blocks, { min: 5170, max: 5250, unit: 'MHz', ticks: [5170, 5190, 5210, 5230, 5250], h: 132 });
    }

    // ── Question pools ───────────────────────────────────────────────────
    const GENS = [
        { n: 'Wi-Fi 4', std: '802.11n', feat: 'MIMO: several antennas sending several streams at once', bands: '2.4 and 5 GHz' },
        { n: 'Wi-Fi 5', std: '802.11ac', feat: 'downlink MU-MIMO and 160 MHz channels', bands: '5 GHz only' },
        { n: 'Wi-Fi 6', std: '802.11ax', feat: 'OFDMA, which splits a channel among several devices at once', bands: '2.4 and 5 GHz' },
        { n: 'Wi-Fi 6E', std: '802.11ax', feat: 'the 6 GHz band', bands: '2.4, 5 and 6 GHz' },
        { n: 'Wi-Fi 7', std: '802.11be', feat: '320 MHz channels and multi-link operation', bands: '2.4, 5 and 6 GHz' },
    ];
    const GEN_Q = [
        { q: 'Which IEEE standard is Wi-Fi 6?', a: '802.11ax', w: ['802.11ac', '802.11n', '802.11be'] },
        { q: 'Which IEEE standard is Wi-Fi 5?', a: '802.11ac', w: ['802.11ax', '802.11n', '802.11g'] },
        { q: 'Which IEEE standard is Wi-Fi 4?', a: '802.11n', w: ['802.11ac', '802.11ax', '802.11b'] },
        { q: 'Which IEEE standard is Wi-Fi 7?', a: '802.11be', w: ['802.11ax', '802.11ac', '802.11ay'] },
        { q: '802.11ac is better known as…', a: 'Wi-Fi 5', w: ['Wi-Fi 4', 'Wi-Fi 6', 'Wi-Fi 7'] },
        { q: '802.11be is better known as…', a: 'Wi-Fi 7', w: ['Wi-Fi 5', 'Wi-Fi 6', 'Wi-Fi 6E'] },
        { q: '802.11n is better known as…', a: 'Wi-Fi 4', w: ['Wi-Fi 5', 'Wi-Fi 6', 'Wi-Fi 7'] },
        { q: 'What does the “E” in Wi-Fi 6E add to Wi-Fi 6?', a: 'the 6 GHz band', w: ['extra-long range on 2.4 GHz', 'encryption for the first time', 'Ethernet ports'] },
        { q: 'Which generation first brought MIMO (several antennas sending several streams at once) to Wi-Fi?', a: 'Wi-Fi 4 (802.11n)', w: ['Wi-Fi 5 (802.11ac)', 'Wi-Fi 6 (802.11ax)', 'Wi-Fi 7 (802.11be)'] },
        { q: 'Which generation works only in the 5 GHz band?', a: 'Wi-Fi 5 (802.11ac)', w: ['Wi-Fi 4 (802.11n)', 'Wi-Fi 6 (802.11ax)', 'Wi-Fi 7 (802.11be)'] },
        { q: 'Which generation introduced OFDMA, splitting one channel among several devices at the same moment?', a: 'Wi-Fi 6 (802.11ax)', w: ['Wi-Fi 4 (802.11n)', 'Wi-Fi 5 (802.11ac)', '802.11g'] },
        { q: 'Which generation introduced 320 MHz channels?', a: 'Wi-Fi 7 (802.11be)', w: ['Wi-Fi 5 (802.11ac)', 'Wi-Fi 6 (802.11ax)', 'Wi-Fi 4 (802.11n)'] },
        { q: 'Which generation first used 1024-QAM?', a: 'Wi-Fi 6 (802.11ax)', w: ['Wi-Fi 4 (802.11n)', 'Wi-Fi 5 (802.11ac)', 'Wi-Fi 7 (802.11be)'] },
        { q: 'Which generation can use 4096-QAM (12 bits per symbol)?', a: 'Wi-Fi 7 (802.11be)', w: ['Wi-Fi 4 (802.11n)', 'Wi-Fi 5 (802.11ac)', 'Wi-Fi 6 (802.11ax)'] },
        { q: 'Which generation lets one device connect over several bands at once (multi-link operation)?', a: 'Wi-Fi 7 (802.11be)', w: ['Wi-Fi 4 (802.11n)', 'Wi-Fi 5 (802.11ac)', 'Wi-Fi 6 (802.11ax)'] },
        { q: 'Which generation first used the 6 GHz band?', a: 'Wi-Fi 6E', w: ['Wi-Fi 5', 'Wi-Fi 6', 'Wi-Fi 4'] },
        { q: 'Which generation first sent to several devices at once with MU-MIMO (multi-user MIMO, downlink)?', a: 'Wi-Fi 5 (802.11ac)', w: ['Wi-Fi 4 (802.11n)', '802.11g', '802.11b'] },
        { q: 'About what is the highest theoretical link rate of Wi-Fi 6?', a: 'about 9.6 Gbps', w: ['about 600 Mbps', 'about 54 Mbps', 'about 460 Gbps'] },
        { q: 'About what is the highest theoretical link rate of Wi-Fi 4 (802.11n)?', a: 'about 600 Mbps', w: ['about 9.6 Gbps', 'about 46 Gbps', 'about 11 Mbps'] },
        { q: 'About what is the highest theoretical link rate of Wi-Fi 7?', a: 'about 46 Gbps', w: ['about 600 Mbps', 'about 9.6 Gbps', 'about 46 Mbps'] },
        { q: 'Which Wi-Fi 6 feature lets a phone or sensor sleep and wake at agreed times to save battery?', a: 'target wake time', w: ['channel bonding', '4096-QAM', 'multi-link operation'] },
        { q: 'What was the maximum rate of 802.11g, the popular Wi-Fi of the early 2000s?', a: '54 Mbps', w: ['600 Mbps', '9.6 Gbps', '1 Mbps'] },
    ];
    const BAND_Q = [
        { q: 'Which Wi-Fi band usually reaches farthest through a house?', a: '2.4 GHz', w: ['5 GHz', '6 GHz', 'they all reach equally far'] },
        { q: 'Why does 2.4 GHz Wi-Fi reach farther than 5 GHz?', a: 'lower-frequency waves lose less over distance and get through walls more easily', w: ['2.4 GHz routers are always more powerful', 'lower frequencies travel faster', '5 GHz waves are sound waves'] },
        { q: 'Which band has the most room (spectrum) for wide channels in the US?', a: '6 GHz (1200 MHz from 5925 to 7125 MHz)', w: ['2.4 GHz', '5 GHz', 'all three have the same'] },
        { q: 'Why is the 2.4 GHz band often crowded?', a: 'it has only three non-overlapping channels, and neighbors, Bluetooth and microwave ovens all use it', w: ['it is reserved for the police', 'it has hundreds of channels', 'only old phones can use it'] },
        { q: 'Which devices can use the 6 GHz band?', a: 'only devices that support Wi-Fi 6E or Wi-Fi 7', w: ['any Wi-Fi device ever made', 'only Wi-Fi 4 devices', 'only Bluetooth devices'] },
        { q: 'How many non-overlapping 20 MHz channels does the 2.4 GHz band have in the US?', a: '3 (channels 1, 6 and 11)', w: ['11', '1', '25'] },
        { q: 'A microwave oven is running and the Wi-Fi on one band slows down. Which band?', a: '2.4 GHz, because microwave ovens work at about 2.45 GHz', w: ['5 GHz', '6 GHz', 'all bands equally'] },
        { q: 'Why might a router avoid some 5 GHz channels or switch away from them suddenly?', a: 'some 5 GHz channels are shared with weather and airport radars, and Wi-Fi must move off when it detects radar (DFS)', w: ['5 GHz channels wear out', 'those channels are only for TV', 'the router overheats on them'] },
        { q: 'You need the fastest speed in the same room as the router, and both devices support Wi-Fi 6E. Which band?', a: '6 GHz', w: ['2.4 GHz', 'the band with the fewest channels', 'it makes no difference'] },
        { q: 'A smart plug is in the garage, two walls away from the router, and needs very little data. Which band suits it?', a: '2.4 GHz', w: ['6 GHz', '5 GHz with a 160 MHz channel', 'no band can reach it'] },
        { q: 'What is a trade-off of using a wider channel (for example 160 MHz instead of 40 MHz)?', a: 'it is faster, but there are fewer such channels and it picks up more noise and interference', w: ['it reaches much farther', 'it uses less battery and has no downside', 'it only works on 2.4 GHz'] },
        { q: 'Why do Wi-Fi bands not need a license from the government?', a: 'they are unlicensed bands: anyone may use them if the equipment follows power limits and rules', w: ['Wi-Fi does not use radio waves', 'Wi-Fi signals are too weak to be radio', 'the router maker pays for every user'] },
        { q: 'Why is 40 MHz usually a bad idea on 2.4 GHz?', a: 'one 40 MHz channel covers about half the band, leaving almost no room for anyone else', w: ['2.4 GHz cannot carry data', '40 MHz is slower than 20 MHz', 'it is not allowed anywhere'] },
        { q: 'Which statement about 5 GHz compared with 2.4 GHz is true?', a: '5 GHz has many more channels and is usually faster, but its range is shorter', w: ['5 GHz reaches farther through walls', '5 GHz has fewer channels', '5 GHz is used by microwave ovens'] },
        { q: 'Which band generally loses the most signal passing through a wall?', a: '6 GHz', w: ['2.4 GHz', 'they lose exactly the same', 'whichever has the bigger channel number'] },
        { q: 'Neighbors in an apartment building all use 2.4 GHz and it is slow. What usually helps most?', a: 'moving devices to 5 GHz or 6 GHz, which have many more channels', w: ['switching 2.4 GHz to a 40 MHz channel', 'turning the router upside down', 'choosing channel 3'] },
    ];
    const BASIC_Q = [
        { q: 'What is Wi-Fi?', a: 'a family of wireless local-area network (LAN) standards, IEEE 802.11', w: ['the cable that brings the internet to your house', 'another name for the cellular network', 'a type of Bluetooth'] },
        { q: 'Which box connects your home to your internet provider?', a: 'the modem (cable, DSL or fiber)', w: ['the Wi-Fi access point', 'the laptop', 'a Wi-Fi extender'] },
        { q: 'What does a router do?', a: 'directs data between your devices and the internet, and usually contains the Wi-Fi access point', w: ['turns radio waves into sound', 'stores all your files', 'boosts the power of your phone'] },
        { q: 'Your Wi-Fi shows full bars but web pages are slow for every device. What could be the cause?', a: 'the internet connection itself (the modem link or plan) is slow', w: ['Wi-Fi signals get tired at night', 'full bars mean the network is broken', 'the router has too few bars'] },
        { q: 'What does “half-duplex” mean for Wi-Fi on one channel?', a: 'only one device can transmit at a time, so they take turns', w: ['the signal is half as strong', 'only half the devices can connect', 'the router sends half the data'] },
        { q: 'What does a Wi-Fi device do before it transmits (CSMA/CA)?', a: 'listens to check the channel is quiet, then waits a short random time before sending', w: ['shouts as loudly as possible to win the channel', 'asks the internet provider for permission', 'turns off every other device'] },
        { q: 'Why does a Wi-Fi device wait a random time before sending, even when the channel seems quiet?', a: 'so two devices that were both waiting do not start at the same instant and collide', w: ['to save battery by doing nothing', 'because radio waves need to cool down', 'so the router can count devices'] },
        { q: 'A single-radio Wi-Fi extender often halves the speed for devices connected to it. Why?', a: 'it must receive each packet and then send it again on the same channel, so it uses the airtime twice', w: ['extenders always use 2.4 GHz', 'extenders divide the signal in half on purpose', 'radio waves lose half their speed through it'] },
        { q: 'What is a mesh Wi-Fi system?', a: 'several access points around the home that work together as one network', w: ['a router with a metal mesh cover', 'one very powerful router in the attic', 'a cable that replaces Wi-Fi'] },
        { q: 'Which is the best place for a router?', a: 'central and high up, in the open', w: ['inside a metal cabinet', 'on the floor in a corner of the basement', 'behind the television'] },
        { q: 'Which Wi-Fi security option should a home network use today?', a: 'WPA3 (or WPA2 if a device cannot do WPA3), with a strong password', w: ['WEP', 'no password, so guests can join easily', 'hiding the network name instead of a password'] },
        { q: 'Why is an open (no-password) Wi-Fi network in a café risky?', a: 'the radio traffic is not encrypted, and a fake hotspot with the same name could trick you', w: ['open networks are always slower', 'open networks damage phones', 'there is no risk at all'] },
        { q: 'Why should you not use WEP security?', a: 'it was broken years ago and can be cracked in minutes', w: ['it is too new for most devices', 'it only works on 6 GHz', 'it makes the signal reach too far'] },
        { q: 'What does the WPA2/WPA3 password protect?', a: 'it encrypts the radio traffic and keeps strangers from joining', w: ['it makes the router transmit more power', 'it stops the router from overheating', 'it chooses the best channel'] },
        { q: 'Why is a speed test result usually much lower than the link rate the router box advertises?', a: 'the box number is a theoretical maximum (often several bands added together); real links lose time to overhead, sharing, distance and walls', w: ['the box is not allowed to tell the truth', 'speed tests measure in bytes instead of kilobytes', 'Wi-Fi gets slower every year'] },
        { q: 'A router box says “AX3000”. What does the 3000 mean?', a: 'the 2.4 GHz and 5 GHz maximum link rates added together, about 3000 Mbps', w: ['every device will get 3000 Mbps', 'it covers 3000 square feet', 'it can connect 3000 devices'] },
        { q: 'Which connection is most reliable for a desktop computer right next to the router?', a: 'an Ethernet cable', w: ['2.4 GHz Wi-Fi through a wall', 'a single-radio extender', 'Bluetooth'] },
        { q: 'What does an access point’s network name (SSID) do?', a: 'it identifies the network so devices can find and join it', w: ['it sets the channel width', 'it is the encryption key', 'it measures the signal strength'] },
    ];

    CA.register({
        id: 9,

        tutorial: [
            {
                h: 'What Wi-Fi is',
                html: R`
                <p><strong>Wi-Fi</strong> is the name for a family of wireless <strong>local-area network</strong> (LAN) standards written
                   by the IEEE, all numbered <strong>802.11</strong>. It connects the devices in a home, school or café to each other and to
                   the internet over short distances — tens of meters, not kilometers.</p>
                ${F.row(homeFig())}
                <p>Three jobs are often done by one box, but they are different:</p>
                <ul>
                    <li>The <strong>modem</strong> talks to your internet provider over a cable, phone line or fiber (or a cellular link).</li>
                    <li>The <strong>router</strong> directs data between your devices and the internet, and hands out addresses.</li>
                    <li>The <strong>access point</strong> is the radio part: it turns data into Wi-Fi radio waves and back.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Wi-Fi is only the last few meters. If the internet connection coming into the
                   house is slow, perfect Wi-Fi cannot make it faster — and fast internet is wasted if the Wi-Fi is weak.</div>
                <p>Wi-Fi uses <strong>unlicensed</strong> bands: anyone may transmit there without a license as long as the equipment follows
                   power limits and rules. That freedom made Wi-Fi cheap and everywhere, but it also means you share the air with your
                   neighbors, Bluetooth gadgets and even microwave ovens.</p>`,
            },
            {
                h: 'Three bands: 2.4, 5 and 6 GHz',
                html: R`
                <table>
                    <tr><th></th><th>2.4 GHz</th><th>5 GHz</th><th>6 GHz</th></tr>
                    <tr><td>Range (US)</td><td>2400–2483.5 MHz</td><td>about 5150–5850 MHz (in pieces)</td><td>5925–7125 MHz</td></tr>
                    <tr><td>Room</td><td>about 83 MHz</td><td>about 500–600 MHz usable</td><td>1200 MHz</td></tr>
                    <tr><td>20 MHz channels that do not overlap</td><td>3 (1, 6, 11)</td><td>about 25</td><td>59</td></tr>
                    <tr><td>Range through walls</td><td>best</td><td>medium</td><td>shortest</td></tr>
                    <tr><td>Speed</td><td>slowest</td><td>fast</td><td>fastest (wide, clean channels)</td></tr>
                    <tr><td>Crowding</td><td>very crowded</td><td>moderate</td><td>quiet (new)</td></tr>
                    <tr><td>Who can use it</td><td>almost every device</td><td>most devices made in the last decade</td><td>Wi-Fi 6E and Wi-Fi 7 only</td></tr>
                </table>
                <p>Why the trade-off? From Lessons 3 and 8: higher frequencies lose more signal over the same distance (for the same small
                   antennas) and are absorbed more by walls, so 5 and 6 GHz reach less far. But the higher bands have far more spectrum, so they
                   fit many more and wider channels — and wider channels carry more data.</p>
                <div class="ca-tip">Most routers broadcast on two or three bands at once. Put far-away, low-data gadgets (smart plugs, cameras in
                   the garage) on 2.4 GHz, and nearby, data-hungry devices (laptops, TVs, VR headsets) on 5 or 6 GHz.</div>
                <p>Some 5 GHz channels are shared with weather and airport radars. Routers using them must listen for radar and jump to another
                   channel if they hear one; this is called <strong>DFS</strong> (dynamic frequency selection).</p>`,
            },
            {
                h: 'Channels in the 2.4 GHz band',
                html: R`
                <p>The 2.4 GHz band is split into numbered channels whose centers are just 5 MHz apart:</p>
                <div class="ca-formula">\[ \text{center of channel } n = 2407 + 5n\ \text{MHz} \qquad (n = 1, 2, \ldots, 13) \]</div>
                <p>Channel 1 is centered at 2412 MHz, channel 6 at 2437 MHz, channel 11 at 2462 MHz. But a Wi-Fi signal is about
                   <strong>20 MHz wide</strong> — four channel steps! So neighboring channels overlap heavily:</p>
                ${F.row(chan24([1, 6, 11, 3], { lift: [3], hi: [3], ticks: [2402, 2422, 2442, 2462, 2482] }))}
                <p>Channel 1 spans 2402–2422 MHz and channel 6 spans 2427–2447 MHz: no overlap. Channel 3 (2412–2432 MHz) overlaps
                   <em>both</em>. That is why the US rule of thumb is: <strong>use only channels 1, 6 or 11</strong> (in the US, 1–11 are
                   allowed; much of the world also allows 12 and 13).</p>
                <div class="ca-warn"><strong>Overlapping is worse than sharing.</strong> Two networks on the same channel hear each other and
                   politely take turns. A network on a partly overlapping channel (say 3 next to 1) cannot decode its neighbor — it just hears
                   noise, so both suffer errors and retransmissions.</div>
                <div class="ca-tip"><strong>Overlap math.</strong> Two 20 MHz channels \(n\) and \(m\) have centers \(5|n-m|\) MHz apart, so they
                   overlap by \(20-5|n-m|\) MHz when that is positive. Channels 1 and 3: \(20-10=10\) MHz of overlap.</div>`,
            },
            {
                h: 'Wider channels in 5 and 6 GHz',
                html: R`
                <p>In the 5 and 6 GHz bands, channel numbers follow the same 5 MHz steps, but from a different start:</p>
                <div class="ca-formula">\[ \text{5 GHz: } f = 5000 + 5n\ \text{MHz} \qquad\qquad \text{6 GHz: } f = 5950 + 5n\ \text{MHz} \]</div>
                <p>So channel 36 is centered at 5180 MHz and 6 GHz channel 37 at 6135 MHz. Twenty-megahertz channels sit four numbers apart
                   (36, 40, 44, 48…), and they do not overlap.</p>
                <p>To go faster, Wi-Fi <strong>bonds</strong> neighboring channels into one wide channel: 2 × 20 = 40 MHz, 80 MHz, 160 MHz,
                   and in Wi-Fi 7 even 320 MHz (6 GHz only). A wide channel is named by its center:</p>
                ${F.row(bondFig())}
                <p>Doubling the width roughly doubles the data rate (it doubles the number of OFDM subcarriers from Lesson 7). The catch:</p>
                <ul>
                    <li>There are fewer wide channels. The US 5 GHz band has about 25 channels of 20 MHz but only six of 80 MHz and two of
                        160 MHz (a few more with newer rules); 6 GHz has 59 of 20 MHz, 14 of 80 MHz and 7 of 160 MHz.</li>
                    <li>A wide channel collects more noise (Lesson 8: noise grows with bandwidth), so each bit needs a stronger signal, and
                        any interference anywhere in the channel hurts.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Narrow channels: more networks fit, longer reach. Wide channels: more speed
                   for a nearby device. That is why 6 GHz, with 1200 MHz of fresh spectrum, is perfect for wide channels.</div>`,
            },
            {
                h: 'Wi-Fi generations',
                html: R`
                <p>In 2018 the Wi-Fi Alliance gave the standards simple numbers. Each generation squeezed out more speed with the ideas from
                   Lesson 7: denser QAM, wider channels, more antennas.</p>
                <table>
                    <tr><th>Name</th><th>Standard</th><th>Products from</th><th>Bands (GHz)</th><th>Widest channel</th><th>Top QAM</th><th>Max link rate (theory)</th><th>What was new</th></tr>
                    <tr><td>Wi-Fi 4</td><td>802.11n</td><td>2009</td><td>2.4, 5</td><td>40 MHz</td><td>64</td><td>600 Mbps</td><td>MIMO: up to 4 streams</td></tr>
                    <tr><td>Wi-Fi 5</td><td>802.11ac</td><td>2013</td><td>5</td><td>160 MHz</td><td>256</td><td>about 3.5 Gbps (4 streams)</td><td>downlink MU-MIMO, 80/160 MHz</td></tr>
                    <tr><td>Wi-Fi 6</td><td>802.11ax</td><td>2019</td><td>2.4, 5</td><td>160 MHz</td><td>1024</td><td>9.6 Gbps</td><td>OFDMA, uplink MU-MIMO, target wake time</td></tr>
                    <tr><td>Wi-Fi 6E</td><td>802.11ax</td><td>2021</td><td>2.4, 5, 6</td><td>160 MHz</td><td>1024</td><td>9.6 Gbps</td><td>the 6 GHz band</td></tr>
                    <tr><td>Wi-Fi 7</td><td>802.11be</td><td>2024</td><td>2.4, 5, 6</td><td>320 MHz</td><td>4096</td><td>about 46 Gbps</td><td>320 MHz, multi-link operation</td></tr>
                </table>
                <p>Before the numbers came 802.11b (11 Mbps, 2.4 GHz, 1999), 802.11a (54 Mbps, 5 GHz) and 802.11g (54 Mbps, 2.4 GHz, 2003).</p>
                <ul>
                    <li><strong>MIMO</strong> (multiple-input, multiple-output): several antennas send separate <em>spatial streams</em> on the
                        same channel at the same time. Most phones have 2 streams; routers have 2 to 8 or more.</li>
                    <li><strong>MU-MIMO</strong> (multi-user MIMO): the router aims different streams at different devices at once.</li>
                    <li><strong>OFDMA</strong>: the channel's subcarriers are divided among several devices in one transmission — like a delivery
                        truck carrying parcels for several houses instead of one. Great for many small messages (smart-home gadgets).</li>
                    <li><strong>Multi-link operation</strong> (Wi-Fi 7): one device uses two or three bands at once.</li>
                </ul>
                <div class="ca-warn">Both ends must support a feature. A Wi-Fi 7 router talking to a Wi-Fi 5 laptop runs at Wi-Fi 5 speeds.</div>`,
            },
            {
                h: 'Why real speeds are much lower than the box says',
                html: R`
                <p>A router box might say "AX3000". That is the 2.4 GHz and 5 GHz maximum link rates <em>added together</em> (about
                   574 + 2402 Mbps), each needing a perfect signal, the widest channel and 2 streams. A single phone in the next room might see
                   a speed test of 300 Mbps. Where did the rest go?</p>
                <ol>
                    <li><strong>One band at a time.</strong> Most devices use one band, so the "3000" is never available to one device.</li>
                    <li><strong>Distance and walls.</strong> A weaker signal forces simpler modulation (Lesson 7): 1024-QAM near the router,
                        16-QAM or QPSK far away.</li>
                    <li><strong>Half-duplex, one at a time.</strong> On a channel only one device talks at once — the router and all its devices
                        take turns. Before talking, each device listens (<strong>CSMA/CA</strong>: "carrier sense multiple access with collision
                        avoidance"): if the channel is busy it waits, then waits a short random time so two devices do not jump in together.</li>
                    <li><strong>Overhead.</strong> Each packet carries headers, waits for gaps, and gets an acknowledgment. In good conditions the
                        actual data rate (the <em>throughput</em>) is often only about 50–70% of the link rate.</li>
                    <li><strong>Sharing airtime.</strong> Five busy devices share the channel's time, so each gets roughly a fifth. A slow,
                        far-away device is the worst: it needs much more <em>time</em> to send the same data, eating airtime everyone else
                        could use.</li>
                    <li><strong>The internet plan.</strong> If the plan is 200 Mbps, nothing on Wi-Fi gets more than that from the internet.</li>
                </ol>
                <div class="ca-formula">\[ \text{throughput per device} \approx \frac{\text{link rate}\times\text{efficiency}}{\text{number of busy devices}} \]
                   \[ \text{time} = \frac{\text{file size in bits}}{\text{throughput}} \]</div>
                <div class="ca-tip">Remember 1 byte = 8 bits. A 1 GB (1000 MB = 8000 megabits) game at 100 Mbps takes 80 s, not 10 s.</div>`,
            },
            {
                h: 'Walls, interference, extenders and mesh',
                html: R`
                <p>Wi-Fi signals fade with distance and lose a chunk at every obstacle (Lesson 8). Rough losses at 2.4 GHz (5 and 6 GHz lose
                   more): window 2–3 dB, drywall or wooden door 3–5 dB, brick 6–10 dB, concrete wall or floor 10–15 dB or more, and metal (a
                   refrigerator, an elevator, foil-backed insulation) blocks almost everything. Water absorbs too — a fish tank, or a crowd of people.</p>
                <p>For smooth video calls, aim for a received signal of about −67 dBm or stronger; below about −80 dBm Wi-Fi becomes unreliable.</p>
                <p><strong>Interference.</strong> Other radios in the same band add noise and steal airtime: neighbors' networks, Bluetooth
                   (also 2.4 GHz), baby monitors, and <strong>microwave ovens</strong>, which heat food with about 2.45 GHz waves — a little leaks
                   out, right in the middle of the 2.4 GHz Wi-Fi band.</p>
                <p><strong>Placement.</strong> Put the router central and high, in the open — not in a cabinet, behind a TV, or on the basement
                   floor in a corner.</p>
                <p><strong>Extenders and mesh.</strong></p>
                <ul>
                    <li>A simple <strong>extender</strong> (repeater) catches the router's signal and sends it on. With a single radio it must hear
                        every packet and then repeat it on the same channel, using the airtime twice — so devices on it get about half the speed.</li>
                    <li>A <strong>mesh system</strong> places several access points around the home that act as one network with one name. Good mesh
                        units use a separate radio band (or an Ethernet cable — best of all) to talk to each other, the <em>backhaul</em>, so they do
                        not halve the speed.</li>
                </ul>
                <div class="ca-tip">An Ethernet cable is still the fastest, most reliable link for a device that does not move — like a desktop or game console near the router.</div>`,
            },
            {
                h: 'Keeping Wi-Fi secure',
                html: R`
                <p>Radio waves pass through walls, so anyone nearby can pick up your Wi-Fi signal. Security keeps them from reading it or joining.</p>
                <ul>
                    <li><strong>WPA3</strong> (from 2018) is the current standard; <strong>WPA2</strong> (2004) is still acceptable. Both
                        <em>encrypt</em> the radio traffic — scramble it so only devices with the key can read it.</li>
                    <li>WPA3 also resists password guessing: an attacker who records your traffic cannot try millions of passwords offline.</li>
                    <li><strong>WEP</strong>, the original Wi-Fi security, was broken long ago and can be cracked in minutes. Never use it.</li>
                    <li>Use a long password (a short sentence works well), change the router's admin password, and keep its software updated.</li>
                </ul>
                <div class="ca-warn"><strong>Open networks.</strong> At a café or airport with no password, the radio traffic is not encrypted by
                   Wi-Fi, and a fake hotspot with the same name ("an evil twin") could trick your device. Websites using HTTPS (the padlock) still
                   encrypt their own data, but avoid logging in to important accounts on unknown networks.</div>
                <div class="ca-key"><strong>Hiding the network name is not security.</strong> The name (SSID) still appears in the radio traffic,
                   so a hidden network is easy to find. Only encryption with a strong password protects you.</div>`,
            },
        ],

        summary: [
            { topic: 'What it is', points: [
                'Wi-Fi = IEEE 802.11 wireless LAN in unlicensed bands.',
                'Modem → internet; router → directs traffic; access point → radio.',
            ] },
            { topic: 'Bands & channels', points: [
                '2.4 GHz: long range, crowded, channels 1/6/11; f = 2407 + 5n MHz.',
                '5 GHz: f = 5000 + 5n; 6 GHz: f = 5950 + 5n (Wi-Fi 6E/7).',
                'Widths 20/40/80/160 (320 in Wi-Fi 7): wider = faster, fewer channels.',
            ] },
            { topic: 'Generations', points: [
                'Wi-Fi 4 = 11n (MIMO), 5 = 11ac (5 GHz, MU-MIMO), 6 = 11ax (OFDMA, 1024-QAM).',
                '6E adds 6 GHz; Wi-Fi 7 = 11be (320 MHz, 4096-QAM, multi-link).',
            ] },
            { topic: 'Real speed', points: [
                'Half-duplex, CSMA/CA listen-before-talk, overhead: throughput ≈ 50–70% of link rate.',
                'Busy devices share airtime; slow devices hog it.',
                'Time = file size × 8 ÷ throughput.',
            ] },
            { topic: 'At home', points: [
                'Walls 3–15 dB; metal blocks; microwave ovens hit 2.4 GHz.',
                'Extenders halve speed; mesh with a separate backhaul does not.',
                'Use WPA3/WPA2 with a strong password; never WEP; beware open networks.',
            ] },
        ],

        examples: [
            {
                title: 'Channel centers',
                q: R`What is the center frequency of 2.4 GHz channel 11? What 2.4 GHz channel is centered at 2442 MHz?`,
                steps: [
                    R`\(2407+5\times11=2407+55=2462\) MHz.`,
                    R`Reverse: \(5n=2442-2407=35\), so \(n=7\).`,
                ],
                answer: R`2462 MHz; channel 7`,
            },
            {
                title: 'Channel overlap',
                q: R`Your network is on 2.4 GHz channel 1 and a neighbor's is on channel 4. Both are 20 MHz wide. Do they overlap, and by how much?`,
                fig: chan24([1, 4], { lift: [4], ticks: [2400, 2412, 2427, 2442] }),
                steps: [
                    R`Channel 1: center 2412 MHz, so it covers 2402–2422 MHz.`,
                    R`Channel 4: center 2427 MHz, so it covers 2417–2437 MHz.`,
                    R`They share 2417–2422 MHz: \(20-5\times|4-1|=5\) MHz of overlap.`,
                ],
                answer: R`Yes, by 5 MHz`,
            },
            {
                title: 'A 5 GHz wide channel',
                q: R`An 80 MHz channel in the 5 GHz band is named channel 106. What frequencies does it cover?`,
                steps: [
                    R`Center: \(5000+5\times106=5530\) MHz.`,
                    R`Half the width is 40 MHz: \(5530-40=5490\) MHz to \(5530+40=5570\) MHz.`,
                    R`It bonds the four 20 MHz channels 100, 104, 108 and 112.`,
                ],
                answer: R`5490 to 5570 MHz`,
            },
            {
                title: 'Real throughput',
                q: R`A laptop connects at a link rate of 1200 Mbps. Overhead leaves about 60% of that as real data, and the laptop shares the channel equally with two other busy devices. About how fast is the laptop's download?`,
                steps: [
                    R`Real data rate of the channel: \(1200\times0.60=720\) Mbps.`,
                    R`Three busy devices share it: \(720\div3=240\) Mbps each.`,
                ],
                answer: R`about 240 Mbps`,
            },
            {
                title: 'Download time',
                q: R`A 4.5 GB game downloads over Wi-Fi at a steady 150 Mbps. How long does it take? (1 GB = 1000 MB, 1 MB = 8 megabits.)`,
                steps: [
                    R`Size in megabits: \(4.5\times1000\times8=36{,}000\) Mb.`,
                    R`Time \(=36{,}000\div150=240\) s.`,
                    R`That is 4 minutes.`,
                ],
                answer: R`240 s = 4 minutes`,
            },
            {
                title: 'A slow device steals airtime',
                q: R`A phone near the router has a throughput of 400 Mbps when alone; a tablet far away gets 40 Mbps when alone. If the router gives each one half of the airtime, how long does the phone need for a 500 MB video file?`,
                steps: [
                    R`With half the airtime the phone gets \(400\div2=200\) Mbps.`,
                    R`File \(=500\times8=4000\) Mb, so time \(=4000\div200=20\) s.`,
                    R`(Alone, it would take 10 s. The tablet, with half the airtime, gets only 20 Mbps.)`,
                ],
                answer: R`20 s`,
            },
        ],

        practice: [
            // ── Level 1 ──────────────────────────────────────────────────
            {
                id: 'channel-center', name: 'Channel numbers and frequencies', level: 1,
                gen(rng) {
                    const form = rng.int(0, 3);
                    if (form === 0) { const n = rng.int(1, 13); return mk(R`In the 2.4 GHz band, channel \(n\) is centered at \(2407+5n\) MHz. What is the center frequency of channel ${n}?`, CA.num(center24(n), 'MHz'), R`\(2407+5\times${n}=${center24(n)}\) MHz.`, { band: 2.4, n }); }
                    if (form === 1) { const n = rng.int(1, 13); return mk(R`A 2.4 GHz Wi-Fi network is centered at ${center24(n)} MHz. Which channel is it on? (Center \(=2407+5n\) MHz.)`, CA.num(n), R`\(5n=${center24(n)}-2407=${5 * n}\), so \(n=${n}\).`, { band: 2.4, f: center24(n) }); }
                    if (form === 2) { const n = rng.pick(CH5[20].concat(CH5[40], CH5[80])); return mk(R`In the 5 GHz band, channel \(n\) is centered at \(5000+5n\) MHz. What is the center frequency of channel ${n}?`, CA.num(center5(n), 'MHz'), R`\(5000+5\times${n}=${center5(n)}\) MHz.`, { band: 5, n }); }
                    const n = rng.pick(CH6[20]);
                    return mk(R`In the 6 GHz band, channel \(n\) is centered at \(5950+5n\) MHz. What is the center frequency of 6 GHz channel ${n}?`, CA.num(center6(n), 'MHz'), R`\(5950+5\times${n}=${center6(n)}\) MHz.`, { band: 6, n });
                },
            },
            {
                id: 'generations', name: 'Wi-Fi generations', level: 1,
                gen(rng) {
                    const c = rng.pick(GEN_Q);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `Answer: ${c.a}.`, { c: c.q });
                },
            },
            {
                id: 'bands', name: '2.4, 5 or 6 GHz?', level: 1,
                gen(rng) {
                    const c = rng.pick(BAND_Q);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `Answer: ${c.a}.`, { c: c.q });
                },
            },
            {
                id: 'basics', name: 'Routers, sharing and security', level: 1,
                gen(rng) {
                    const c = rng.pick(BASIC_Q);
                    return mk(c.q, CA.mc(rng, c.a, c.w), `Answer: ${c.a}.`, { c: c.q });
                },
            },
            {
                id: 'wavelength', name: 'Wi-Fi wavelengths', level: 1,
                gen(rng) {
                    const band = rng.pick([2.4, 5, 6]);
                    const n = band === 2.4 ? rng.int(1, 13) : band === 5 ? rng.pick(CH5[20]) : rng.pick(CH6[20]);
                    const f = band === 2.4 ? center24(n) : band === 5 ? center5(n) : center6(n);
                    const lam = 3e8 / (f * 1e6) * 100, quarter = rng.bool(0.4);
                    const v = quarter ? lam / 4 : lam;
                    return mk(`Wi-Fi channel ${n} in the ${band} GHz band is centered at ${f} MHz. What is the ${quarter ? 'length of a quarter-wave antenna (one quarter of the wavelength)' : 'wavelength'} in cm? Use c = 3 × 10⁸ m/s and round to 2 decimal places.`,
                        WL.ans(CA.round(v, 2), 'cm', 0.005), R`\(\lambda=\frac{c}{f}=\frac{3\times10^8}{${f}\times10^6}\approx${fmt(CA.round(lam / 100, 4))}\) m \(=${fmt(CA.round(lam, 2))}\) cm${quarter ? R`; a quarter of that is \(\approx${fmt(CA.round(v, 2))}\) cm` : ''}.`, { f, quarter });
                },
            },
            // ── Level 2 ──────────────────────────────────────────────────
            {
                id: 'channel-edges', name: 'Channel edges and widths', level: 2,
                gen(rng) {
                    const band = rng.pick([2.4, 5, 5, 6, 6]);
                    let n, W, c;
                    if (band === 2.4) { n = rng.int(1, 13); W = 20; c = center24(n); }
                    else { W = rng.pick([20, 40, 80, 160]); n = rng.pick((band === 5 ? CH5 : CH6)[W]); c = band === 5 ? center5(n) : center6(n); }
                    const ask = rng.pick(['lowest', 'highest']), v = ask === 'lowest' ? c - W / 2 : c + W / 2;
                    const formula = band === 2.4 ? '2407 + 5n' : band === 5 ? '5000 + 5n' : '5950 + 5n';
                    const lo = band === 2.4 ? 2400 : band === 5 ? 5150 : 5925, hi = band === 2.4 ? 2484 : band === 5 ? 5850 : 7125;
                    const fig = (band === 2.4 || (band === 5 && W >= 80) || W === 160) && WL.spectrum([{ f0: c - W / 2, f1: c + W / 2, label: W >= 40 || band === 2.4 ? `ch ${n}` : String(n), fill: '#fbd38d' }], { min: lo, max: hi, unit: 'MHz', ticks: [lo, hi] });
                    return mk(`A Wi-Fi network uses ${band} GHz channel ${n}, which is ${W} MHz wide (its center is ${formula} MHz). What is the ${ask} frequency it covers, in MHz?`,
                        CA.num(v, 'MHz'), R`Center \(=${band === 2.4 ? 2407 : band === 5 ? 5000 : 5950}+5\times${n}=${c}\) MHz. ${ask === 'lowest' ? 'Subtract' : 'Add'} half the width, ${W / 2} MHz: ${v} MHz.`, { band, n, W, ask }, fig || undefined);
                },
            },
            {
                id: 'overlap-check', name: 'Which channels overlap?', level: 2,
                gen(rng) {
                    const form = rng.int(0, 1);
                    if (form === 0) {
                        const mine = rng.int(1, 11);
                        const far = Array.from({ length: 11 }, (_, i) => i + 1).filter(x => Math.abs(x - mine) >= 5), near = Array.from({ length: 11 }, (_, i) => i + 1).filter(x => x !== mine && Math.abs(x - mine) <= 3);
                        if (!far.length || near.length < 3) return this.gen(rng);
                        const right = rng.pick(far);
                        return mk(`Your 2.4 GHz network (20 MHz wide) is on channel ${mine}. A neighbor is choosing a channel from 1 to 11. Which choice does <em>not</em> overlap yours at all?`,
                            CA.mc(rng, `channel ${right}`, rng.sample(near, 3).map(x => `channel ${x}`)),
                            `Channels overlap when their numbers differ by 3 or less (centers 5 MHz apart, 20 MHz wide). Channel ${right} is ${Math.abs(right - mine)} away, so it is clear of channel ${mine}.`, { mine, right }, chan24([mine], { ticks: [2400, 2442, 2484] }));
                    }
                    const sets = [[1, 6, 11], [2, 7, 12], [3, 8, 13], [1, 7, 13], [2, 8, 13], [1, 6, 12], [1, 6, 13], [2, 7, 13], [1, 7, 12]];
                    const right = rng.pick(sets), wrong = [];
                    while (wrong.length < 3) {
                        const a = rng.int(1, 9), s = [a, a + rng.int(1, 3), a + rng.int(4, 6)].filter(x => x <= 13);
                        const key = s.join(', ');
                        if (s.length === 3 && new Set(s).size === 3 && !wrong.includes(key)) wrong.push(key);
                    }
                    const fix = s => `channels ${s.replace(/, (\d+)$/, ' and $1')}`;
                    return mk('Three 2.4 GHz networks, each 20 MHz wide, must not overlap each other at all. Which set of channels works? (Channel n is centered at 2407 + 5n MHz; channels 1–13 allowed.)',
                        CA.mc(rng, fix(right.join(', ')), wrong.map(fix)),
                        `Two 20 MHz channels overlap when their numbers differ by 3 or less (centers 5 MHz apart), so neighbors in the set must be 4 or more apart. ${right.join(', ')} are ${right[1] - right[0]} and ${right[2] - right[1]} apart; each wrong set has two channels 3 or fewer apart.`, { right });
                },
            },
            {
                id: 'width-streams', name: 'Channel width, streams and link rate', level: 2,
                gen(rng) {
                    const W1 = rng.pick([20, 40, 80]), s1 = rng.int(1, 2), base = rng.pick([72, 86, 100, 120, 143, 150, 200, 240, 300]);
                    const W2 = rng.pick([20, 40, 80, 160].filter(w => w !== W1)), s2 = rng.int(1, 4);
                    const r2 = base * (W2 / W1) * (s2 / s1);
                    if (!Number.isInteger(r2)) return this.gen(rng);
                    const dev = rng.pick(DEV);
                    return mk(`${cap(dev)} gets a link rate of ${base} Mbps using a ${W1} MHz channel and ${s1} spatial stream${s1 > 1 ? 's' : ''}. Assume the link rate is proportional to both the channel width and the number of streams. What would it be with a ${W2} MHz channel and ${s2} stream${s2 > 1 ? 's' : ''}?`,
                        CA.num(r2, 'Mbps'), R`Width factor \(${W2}\div${W1}=${fmt(W2 / W1)}\), stream factor \(${s2}\div${s1}=${fmt(s2 / s1)}\). \(${base}\times${fmt(W2 / W1)}\times${fmt(s2 / s1)}=${r2}\) Mbps.`, { base, W1, s1, W2, s2 });
                },
            },
            {
                id: 'throughput', name: 'Real throughput', level: 2,
                gen(rng) {
                    const form = rng.int(0, 2), L = rng.pick([300, 400, 600, 800, 1200, 1500, 2400, 2000]), eff = rng.pick([50, 60, 70, 75, 80]);
                    if (form === 0) {
                        const k = rng.int(2, 6), t = L * eff / 100 / k;
                        if (!Number.isInteger(t * 10)) return this.gen(rng);
                        return mk(`A router's link rate is ${L} Mbps, but overhead leaves only ${eff}% of it for real data. ${k} devices are downloading at the same time and share the airtime equally. About what throughput does each get, in Mbps?`,
                            CA.num(t, 'Mbps'), R`\(${L}\times${eff / 100}=${fmt(L * eff / 100)}\) Mbps of real data, \(\div${k}=${fmt(t)}\) Mbps each.`, { form, L, eff, k });
                    }
                    if (form === 1) {
                        const t = L * eff / 100 / 2;
                        return mk(`${cap(rng.pick(DEV))} would get ${L} Mbps link rate directly from the router, with ${eff}% of that as real data. Instead it connects through a single-radio extender, which repeats every packet on the same channel and so halves the throughput. What throughput does it get, in Mbps?`,
                            CA.num(t, 'Mbps'), R`Real data \(=${L}\times${eff / 100}=${fmt(L * eff / 100)}\) Mbps; the extender uses the airtime twice: \(\div2=${fmt(t)}\) Mbps.`, { form, L, eff });
                    }
                    const t = rng.pick([90, 120, 150, 180, 240, 300, 360, 420, 450, 600]), L2 = t * 100 / eff;
                    if (!Number.isInteger(L2)) return this.gen(rng);
                    return mk(`A speed test next to the router shows ${t} Mbps. If overhead means real data is ${eff}% of the link rate, about what is the link rate, in Mbps?`,
                        CA.num(L2, 'Mbps'), R`\(${t}=${eff / 100}\times\text{link}\), so link \(=${t}\div${eff / 100}=${L2}\) Mbps.`, { form, t, eff });
                },
            },
            {
                id: 'download-time', name: 'Download times', level: 2,
                gen(rng) {
                    const form = rng.int(0, 2);
                    const items = [['a video', 'MB'], ['a game update', 'GB'], ['a photo album', 'MB'], ['a movie', 'GB'], ['an app', 'MB'], ['a phone backup', 'GB']];
                    for (;;) {
                        const [it, u] = rng.pick(items), size = u === 'GB' ? rng.pick([0.5, 1, 1.5, 2, 3, 4, 4.5, 6, 8, 12, 20]) : rng.pick([25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750]);
                        const Mb = size * (u === 'GB' ? 8000 : 8);
                        if (form === 0) {
                            const r = rng.pick([20, 25, 40, 50, 80, 100, 120, 150, 200, 250, 400, 500]), t = Mb / r;
                            if (!Number.isInteger(t * 10) || t > 4000) continue;
                            return mk(`How many seconds does it take to download ${it} of ${size} ${u} at a steady ${r} Mbps? (1 GB = 1000 MB, 1 MB = 8 megabits.)`,
                                CA.num(t, 's'), R`\(${size}\ \text{${u}}=${Mb}\) Mb; \(${Mb}\div${r}=${fmt(t)}\) s.`, { form, size, u, r });
                        }
                        if (form === 1) {
                            const t = rng.pick([10, 20, 30, 40, 60, 80, 100, 120, 200, 300]), r = Mb / t;
                            if (!Number.isInteger(r * 10)) continue;
                            return mk(`${cap(it)} of ${size} ${u} finished downloading in ${t} s. What was the average throughput in Mbps? (1 GB = 1000 MB, 1 MB = 8 megabits.)`,
                                CA.num(r, 'Mbps'), R`\(${Mb}\ \text{Mb}\div${t}\ \text{s}=${fmt(r)}\) Mbps.`, { form, size, u, t });
                        }
                        const r1 = rng.pick([50, 100, 200, 400]), k = rng.pick([2, 4, 5]), r2 = r1 * k, t1 = Mb / r1, t2 = Mb / r2;
                        if (!Number.isInteger(t1 * 10) || !Number.isInteger(t2 * 10) || t1 > 4000) continue;
                        return mk(`Moving closer to the router raises a download from ${r1} Mbps to ${r2} Mbps. How many seconds does this save on ${it} of ${size} ${u}? (1 GB = 1000 MB, 1 MB = 8 megabits.)`,
                            CA.num(t1 - t2, 's'), R`${Mb} Mb: \(${Mb}\div${r1}=${fmt(t1)}\) s before, \(${Mb}\div${r2}=${fmt(t2)}\) s after; saved \(${fmt(t1 - t2)}\) s.`, { form, size, u, r1, r2 });
                    }
                },
            },
            {
                id: 'walls', name: 'Walls, floors and signal strength', level: 2,
                gen(rng) {
                    const OBS = [['drywall wall', 4], ['brick wall', 8], ['concrete wall', 12], ['floor', 14], ['wooden door', 3], ['glass window', 2]];
                    const start = -rng.int(30, 50), form = rng.int(0, 1);
                    if (form === 0) {
                        const picks = rng.sample(OBS, rng.int(2, 3)).map(([nm, l]) => [nm, l, rng.int(1, 2)]);
                        const loss = picks.reduce((s, p) => s + p[1] * p[2], 0), rx = start - loss;
                        return mk(`Just outside the router's room, a phone measures −${-start} dBm. To reach the bedroom the signal must also pass ${picks.map(p => `${p[2]} ${p[0]}${p[2] > 1 ? 's' : ''} (${p[1]} dB each)`).join(', ')}. Ignoring distance, what signal reaches the bedroom, in dBm?`,
                            CA.num(rx, 'dBm'), R`Loss \(=${picks.map(p => `${p[2]}\\times${p[1]}`).join('+')}=${loss}\) dB. \(${start}-${loss}=${rx}\) dBm.`, { start, picks: picks.map(p => [p[1], p[2]]) });
                    }
                    const [nm, l] = rng.pick(OBS.slice(0, 4)), thr = rng.pick([-67, -70, -75, -80]);
                    const k = Math.floor((start - thr) / l);
                    if (k < 1) return this.gen(rng);
                    return mk(`A signal measures −${-start} dBm on one side of a row of identical rooms. Each ${nm} between rooms costs ${l} dB. Ignoring distance, how many ${nm}s can the signal pass and still be at least −${-thr} dBm?`,
                        CA.num(k, `${nm}s`), R`Room to lose: \(${start}-(${thr})=${start - thr}\) dB. \(${start - thr}\div${l}\approx${fmt(CA.round((start - thr) / l, 2))}\), so ${k} whole ${nm}s (${k}×${l} = ${k * l} dB).`, { start, l, thr });
                },
            },
            // ── Level 3 ──────────────────────────────────────────────────
            {
                id: 'overlap-math', name: 'Channel overlap math', level: 3,
                gen(rng) {
                    const form = rng.int(0, 2);
                    if (form === 0) {
                        let a, b; do { a = rng.int(1, 13); b = rng.int(1, 13); } while (a === b || Math.abs(a - b) > 3);
                        const ov = overlap20(a, b);
                        return mk('Two 2.4 GHz networks, each 20 MHz wide, are on channels ' + `${Math.min(a, b)} and ${Math.max(a, b)}. Channel n is centered at 2407 + 5n MHz. By how many MHz do they overlap?`,
                            CA.num(ov, 'MHz'), R`Centers \(5\times${Math.abs(a - b)}=${5 * Math.abs(a - b)}\) MHz apart; overlap \(=20-${5 * Math.abs(a - b)}=${ov}\) MHz (from ${center24(Math.max(a, b)) - 10} to ${center24(Math.min(a, b)) + 10} MHz).`,
                            { form, a, b }, chan24([Math.min(a, b), Math.max(a, b)], { lift: [Math.max(a, b)] }));
                    }
                    if (form === 1) {
                        const n = rng.int(1, 13), max = rng.pick([11, 13]);
                        if (n > max) return this.gen(rng);
                        const cnt = Array.from({ length: max }, (_, i) => i + 1).filter(x => x !== n && overlap20(x, n) > 0).length;
                        return mk(`In a country that allows 2.4 GHz channels 1 to ${max}, a network uses channel ${n} (20 MHz wide, centers 2407 + 5n MHz). How many of the <em>other</em> allowed channels overlap it at least partly?`,
                            CA.num(cnt, 'channels'), `Overlap needs centers less than 20 MHz apart: channel numbers within 3 of ${n}. Those from 1 to ${max} (other than ${n}) number ${cnt}.`, { form, n, max });
                    }
                    const W = 40, a = rng.int(3, 9), b = a + rng.int(1, 7), ov = Math.max(0, W - 5 * (b - a));
                    if (b > 11) return this.gen(rng);   // a 40 MHz channel's center can be channel 3 to 11 (2402–2482 MHz)
                    return mk(`A neighbor runs a 40 MHz wide network centered on 2.4 GHz channel ${a}; yours is also 40 MHz wide, centered on channel ${b} (channel n is centered at 2407 + 5n MHz). By how many MHz do the two overlap?`,
                        CA.num(ov, 'MHz'), R`Each extends 20 MHz either side of its center. Centers are \(5\times${b - a}=${5 * (b - a)}\) MHz apart, so the overlap is \(40-${5 * (b - a)}=${ov}\) MHz.`, { form, a, b, W });
                },
            },
            {
                id: 'airtime', name: 'Sharing airtime', level: 3,
                gen(rng) {
                    const form = rng.int(0, 2);
                    for (;;) {
                        if (form === 0) {          // equal airtime among k devices, one file
                            const k = rng.int(2, 5), r = rng.pick([200, 300, 400, 600, 800, 1000]), MB = rng.pick([150, 250, 300, 500, 750, 1000, 1500, 2000]);
                            const t = MB * 8 * k / r;
                            if (!Number.isInteger(t * 10)) continue;
                            return mk(`Alone, ${rng.pick(DEV)} downloads at ${r} Mbps. It now shares the channel with ${k - 1} other busy device${k > 2 ? 's' : ''}, and the router gives each device an equal share of airtime. How many seconds does a ${MB} MB file take now? (1 MB = 8 megabits.)`,
                                CA.num(t, 's'), R`Its share: \(${r}\div${k}=${fmt(r / k)}\) Mbps. \(${MB}\times8=${MB * 8}\) Mb, so \(t=${MB * 8}\div${fmt(r / k)}=${fmt(t)}\) s.`, { form, k, r, MB });
                        }
                        if (form === 1) {          // two devices, equal airtime: each gets half its own rate
                            const a = rng.pick([300, 400, 500, 600, 800]), b = rng.pick([20, 30, 40, 50, 60, 100]), MB = rng.pick([100, 200, 250, 300, 500]);
                            const who = rng.bool(), r = (who ? a : b) / 2, t = MB * 8 / r;
                            if (!Number.isInteger(t * 10)) continue;
                            return mk(`A phone near the router gets ${a} Mbps when alone; a laptop far away gets ${b} Mbps when alone. The router gives them equal airtime (each transmits half of the time). How many seconds does the ${who ? 'phone' : 'laptop'} need for a ${MB} MB file? (1 MB = 8 megabits.)`,
                                CA.num(t, 's'), R`Half the airtime → half its rate: \(${who ? a : b}\div2=${fmt(r)}\) Mbps. \(${MB * 8}\div${fmt(r)}=${fmt(t)}\) s.`, { form, a, b, MB, who });
                        }
                        // equal packets, taking turns: each gets ab/(a+b)
                        const pairs = [[600, 200], [300, 60], [400, 100], [800, 200], [600, 300], [900, 100], [500, 125], [720, 80], [1200, 300], [600, 150]];
                        const [a, b] = rng.pick(pairs), r = a * b / (a + b), MB = rng.pick([30, 60, 75, 120, 150, 300]);
                        const t = MB * 8 / r;
                        if (!Number.isInteger(r) || !Number.isInteger(t * 10)) continue;
                        if (rng.bool()) return mk(`A fast device (${a} Mbps alone) and a slow device (${b} Mbps alone) take turns sending equal-sized packets: one packet each, over and over. How many seconds does the fast device need to receive a ${MB} MB file this way? (1 MB = 8 megabits.)`,
                            CA.num(t, 's'), R`Per round, 1 Mb each takes \(\frac1{${a}}+\frac1{${b}}\) s, so each device gets \(\frac{${a * b}}{${a + b}}=${fmt(r)}\) Mbps. \(${MB * 8}\div${fmt(r)}=${fmt(t)}\) s.`, { form, a, b, MB });
                        return mk(`A fast device (${a} Mbps alone) and a slow device (${b} Mbps alone) take turns sending equal-sized packets: one packet each, over and over. What throughput does the fast device get, in Mbps? (Hint: find the time for one megabit from each.)`,
                            CA.num(r, 'Mbps'), R`Each round sends 1 Mb from each: time \(=\frac1{${a}}+\frac1{${b}}=\frac{${a + b}}{${a * b}}\) s, so each device gets \(\frac{${a * b}}{${a + b}}=${fmt(r)}\) Mbps — the slow device drags the fast one down.`, { form, a, b });
                    }
                },
            },
            {
                id: 'choose', name: 'Choosing a band and channel', level: 3,
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const chs = [1, 3, 4, 6, 8, 9, 11], cnt = {};
                        chs.forEach(c => { cnt[c] = rng.int(0, c === 1 || c === 6 || c === 11 ? 6 : 3); });
                        const bad = c => chs.filter(x => Math.abs(x - c) <= 3).reduce((s, x) => s + cnt[x], 0);
                        const scores = [1, 6, 11].map(bad), best = Math.min(...scores);
                        if (scores.filter(s => s === best).length > 1) return this.gen(rng);
                        const right = [1, 6, 11][scores.indexOf(best)];
                        const listing = chs.filter(c => cnt[c]).map(c => `channel ${c}: ${cnt[c]}`).join(', ');
                        return mk(`A Wi-Fi scanner shows these neighboring 2.4 GHz networks (number of networks on each channel) — ${listing}; all other channels are empty. You will use channel 1, 6 or 11. Count every neighbor within 3 channel numbers of yours (including the same channel) as interference. Which channel has the least interference?`,
                            CA.mc(rng, `channel ${right}`, ['channel 1', 'channel 6', 'channel 11'], { keepOrder: true }),
                            `Interferers: channel 1 → ${scores[0]}, channel 6 → ${scores[1]}, channel 11 → ${scores[2]}. Channel ${right} is best.`, { cnt });
                    }
                    const S = rng.pick([
                        { q: 'A VR headset with Wi-Fi 6E sits in the same room as a Wi-Fi 6E router and needs the highest speed and lowest delay. Which setup is best?', a: '6 GHz with a wide channel (160 MHz)', w: ['2.4 GHz with a 20 MHz channel', '2.4 GHz with a 40 MHz channel', 'a single-radio extender on 5 GHz'] },
                        { q: 'A battery-powered door sensor is at the far end of the house, through two brick walls. It sends a few bytes a minute. Which setup is best?', a: '2.4 GHz with a 20 MHz channel', w: ['6 GHz with a 160 MHz channel', '5 GHz with a 160 MHz channel', '6 GHz with a 320 MHz channel'] },
                        { q: 'In a crowded apartment building, a scanner shows 30 networks on 2.4 GHz and a few on 5 GHz. Your laptop is in the same room as the router. What should you do?', a: 'connect on 5 GHz (or 6 GHz if both support it)', w: ['stay on 2.4 GHz and pick channel 3', 'stay on 2.4 GHz and switch to a 40 MHz channel', 'turn off encryption to speed things up'] },
                        { q: 'A two-story house has a router in the basement. Upstairs rooms get under −80 dBm. Which fix is best?', a: 'add a mesh access point upstairs, ideally connected by an Ethernet cable', w: ['switch everything to 6 GHz', 'use a 160 MHz channel', 'set a longer Wi-Fi password'] },
                        { q: 'Your 2.4 GHz video call stutters whenever someone uses the microwave oven. What helps most?', a: 'move the call to 5 GHz', w: ['move to 2.4 GHz channel 3', 'use a 40 MHz channel on 2.4 GHz', 'put the router next to the microwave'] },
                        { q: 'A gaming PC sits one meter from the router. What gives the most reliable low-delay connection?', a: 'an Ethernet cable', w: ['2.4 GHz Wi-Fi', 'a single-radio extender', 'Bluetooth'] },
                        { q: 'A router can use 160 MHz on 5 GHz, but a neighbor’s network overlaps half of that channel. What is usually better?', a: 'an 80 MHz channel that nobody else uses', w: ['keep the 160 MHz channel anyway, wider is always faster', 'switch to 2.4 GHz with 40 MHz', 'a 160 MHz channel on 2.4 GHz'] },
                        { q: 'You set up a network for a small café with many phones and laptops. Which security choice is best?', a: 'WPA3 (with WPA2 allowed for older devices) and a password shared with customers', w: ['WEP, because it is the oldest and most compatible', 'an open network with no password', 'a hidden network name with no password'] },
                    ]);
                    return mk(S.q, CA.mc(rng, S.a, S.w), `Best: ${S.a}.`, { s: S.q });
                },
            },
        ],

        assignment: [
            ['channel-center', 3], ['generations', 3], ['bands', 3], ['basics', 3], ['wavelength', 3],
            ['channel-edges', 4], ['overlap-check', 4], ['width-streams', 3], ['throughput', 4], ['download-time', 4], ['walls', 4],
            ['overlap-math', 4], ['airtime', 4], ['choose', 4],
        ],
    });
})();
