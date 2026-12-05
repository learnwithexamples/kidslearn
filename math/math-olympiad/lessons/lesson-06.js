/* Math Olympiad — Session 6: Rates, Distance & Work */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m, T = CA.tex;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Small helpers ────────────────────────────────────────────────────
    const NAMES = ['Ava', 'Ben', 'Chloe', 'Diego', 'Emma', 'Felix', 'Grace', 'Hiro', 'Isla', 'Jamal', 'Kai', 'Lena',
        'Maya', 'Noah', 'Omar', 'Priya', 'Quinn', 'Rosa', 'Sam', 'Tara', 'Uma', 'Victor', 'Wen', 'Zoe'];
    const hrs = h => `${h} ${h === 1 ? 'hour' : 'hours'}`;
    const mins = x => `${x} ${x === 1 ? 'minute' : 'minutes'}`;
    const cap = s => s.replace(/^./, ch => ch.toUpperCase());
    const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        return o;
    }
    /** Units for motion problems. */
    const UNITS = [
        { d: 'miles', s: 'miles per hour', sh: 'mph' },
        { d: 'kilometers', s: 'kilometers per hour', sh: 'km/h' },
    ];

    // ── Figures ──────────────────────────────────────────────────────────
    const arrowHead = (x, y, dir, col = INK) => F.poly(dir > 0 ? [[x, y], [x - 7, y - 4], [x - 7, y + 4]] : [[x, y], [x + 7, y - 4], [x + 7, y + 4]], { fill: col, stroke: col });
    /** Two movers on a straight track: 'apart' (back to back), 'toward' (face to face) or 'chase' (same way). */
    function trackFig(kind, la, lb, mid) {
        const W = 290, y = 40;
        let b = F.line(8, y, W - 8, y, { stroke: '#a0aec0' });
        const car = (x, dir, lab, col) => F.rect(x - 14, y - 10, 28, 14, { fill: col }) + F.circle(x - 8, y + 6, 3, { fill: INK }) + F.circle(x + 8, y + 6, 3, { fill: INK })
            + F.line(x + dir * 18, y - 3, x + dir * 40, y - 3, { stroke: ACCENT, width: 2 }) + arrowHead(x + dir * 42, y - 3, dir, ACCENT)
            + F.text(x + dir * 22, y - 16, lab, { size: 11, fill: ACCENT });
        if (kind === 'apart') {
            b += F.line(W / 2, y - 22, W / 2, y + 12, { dash: '3 3' }) + F.text(W / 2, y + 26, mid || 'start', { size: 11 });
            b += car(W / 2 - 50, -1, la, FILL) + car(W / 2 + 50, 1, lb, SHADE);
        } else if (kind === 'toward') {
            b += car(40, 1, la, FILL) + car(W - 40, -1, lb, SHADE);
            b += F.line(40, y + 20, W - 40, y + 20, { width: 1 }) + F.text(W / 2, y + 34, mid || '', { size: 11 });
        } else {
            b += car(60, 1, la, FILL) + car(170, 1, lb, SHADE);
            b += F.line(60, y + 20, 170, y + 20, { width: 1 }) + F.text(115, y + 34, mid || 'head start', { size: 11 });
        }
        return F.svg(W, 82, b, { label: 'two movers' });
    }
    /** A well with day/night marks for the climbing snail. */
    function wellFig(H, up, down) {
        const sc = Math.min(130 / H, 14), x0 = 40, top = 12, bot = top + H * sc;
        let b = F.rect(x0, top, 60, H * sc, { fill: FILL });
        b += F.line(x0, top, x0, bot, { width: 3 }) + F.line(x0 + 60, top, x0 + 60, bot, { width: 3 }) + F.line(x0, bot, x0 + 60, bot, { width: 3 });
        b += F.text(x0 - 6, top + 4, `${H} ft`, { size: 11, anchor: 'end' }) + F.text(x0 - 6, bot, '0', { size: 11, anchor: 'end' });
        // first two days
        let h = 0, x = x0 + 12;
        for (let d = 0; d < 2; d++) {
            const y0 = bot - h * sc, y1 = bot - (h + up) * sc, y2 = bot - (h + up - down) * sc;
            b += F.line(x, y0, x, y1, { stroke: ACCENT, width: 2 }) + arrowHead(x, y1, 1, ACCENT).replace(/points="[^"]*"/, `points="${x},${y1} ${x - 4},${y1 + 7} ${x + 4},${y1 + 7}"`);
            b += F.line(x + 8, y1, x + 8, y2, { stroke: INK, dash: '3 3' });
            h += up - down; x += 20;
        }
        b += F.text(x0 + 110, top + 30, `day: up ${up}`, { size: 11, fill: ACCENT }) + F.text(x0 + 110, top + 48, `night: down ${down}`, { size: 11 });
        return F.svg(250, bot + 10, b, { label: 'snail in a well' });
    }

    // Tutorial numbers
    const SN = (() => { const H = 10, u = 3, d = 2; let h = 0, day = 0; for (;;) { day++; h += u; if (h >= H) break; h -= d; } return { H, u, d, day }; })();

    // ── Never reproduce a problem from the class's own homework sheets ──────
    // (the same numbers in a new story still count): redraw when one comes up.
    const plain = s => String(s).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\\times/g, '×')
        .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2').replace(/\\\(|\\\)|\{,\}|\\,/g, '').replace(/\s+/g, ' ');
    const AVOID = {
        'robots': (p, t) => /\b5 robots\b/.test(t) && /\b20 orders\b/.test(t),
        'apart-opposite': (p, t) => /\b(50 and 60|60 and 50)\b/.test(t),
        'trains-stops': (p, t) => /\b50 mph\b/.test(t) && /\b60 mph\b/.test(t),
        'snail': (p, t) => /\b9 words\b/.test(t) && /forgets 2\b/.test(t),
    };
    function avoidCopies(lesson) {
        for (const g of lesson.practice) {
            const bad = AVOID[g.id];
            if (!bad) continue;
            const gen = g.gen;
            g.gen = function (rng) { for (;;) { const p = gen.call(this, rng); if (!bad(p, plain(p.q))) return p; } };
        }
        return lesson;
    }

    CA.register(avoidCopies({
        id: 6,

        tutorial: [
            {
                h: 'Distance = rate × time',
                html: R`
                <p>A car going 50 miles per hour travels 50 miles every hour. In 4 hours it goes ${m('50\\times4=200')}
                   miles. That is the one formula behind this whole session:</p>
                <div class="ca-formula">\[ \text{distance} = \text{rate}\times\text{time}\qquad \text{rate}=\frac{\text{distance}}{\text{time}}\qquad \text{time}=\frac{\text{distance}}{\text{rate}} \]</div>
                <div class="ca-key"><strong>Key idea.</strong> A <em>rate</em> is "how much per one unit of time": miles per hour,
                   pages per minute, orders per robot per minute. Once you know the rate for <strong>one</strong>, you can
                   scale up to any number.</div>
                <p><strong>Minutes and hours.</strong> 60 mph is 1 mile per minute, so 30 mph is half a mile per minute.
                   At 48 mph, 15 minutes is a quarter of an hour: ${m('48\\div4=12')} miles.</p>
                <div class="ca-warn">Check the units! If the speed is per <em>hour</em> and the time is in
                   <em>minutes</em>, change the minutes into a fraction of an hour first.</div>`,
            },
            {
                h: 'Two movers: add or subtract the speeds',
                html: R`
                <p><em>Two trains leave the same station at the same time in opposite directions, at 50 mph and 60 mph.
                   How far apart are they after 4 hours?</em></p>
                ${F.row(trackFig('apart', '50 mph', '60 mph', 'station'))}
                <p>Every hour the gap grows by ${m('50+60=110')} miles. After 4 hours: ${m('110\\times4=440')} miles.</p>
                <div class="ca-key">
                    <strong>Moving apart or toward each other:</strong> the gap changes at the <em>sum</em> of the speeds.<br>
                    <strong>Moving the same way:</strong> the gap changes at the <em>difference</em> of the speeds.
                </div>
                <p><em>Two cyclists 63 km apart ride toward each other at 12 and 9 km/h. When do they meet?</em> The gap
                   shrinks by 21 km each hour: ${m('63\\div21=3')} hours.</p>
                ${F.row(trackFig('toward', '12 km/h', '9 km/h', '63 km'))}
                <p><em>A bus leaves at 40 mph. Two hours later a car follows at 60 mph. When does the car catch up?</em>
                   The bus has an ${m('80')}-mile head start; the car gains ${m('60-40=20')} miles each hour:
                   ${m('80\\div20=4')} hours after the car leaves.</p>`,
            },
            {
                h: 'Stops: only moving time counts',
                html: R`
                <p><em>Two trains leave a station in opposite directions at 40 and 60 mph and each travels for 4 hours.
                   The faster one makes 2 stops of 15 minutes; the slower one makes 3 stops of 6 minutes. How far apart are
                   they after 4 hours?</em></p>
                <ul>
                    <li>Fast train: stopped ${m('2\\times15=30')} minutes, so it moved ${m('3\\tfrac12')} hours:
                        ${m('60\\times3.5=210')} miles.</li>
                    <li>Slow train: stopped ${m('3\\times6=18')} minutes, moved 3 h 42 min ${m(R`=3\tfrac{42}{60}=3.7`)} hours:
                        ${m('40\\times3.7=148')} miles.</li>
                    <li>Apart: ${m('210+148=358')} miles.</li>
                </ul>
                <div class="ca-tip"><strong>Minutes trick.</strong> 60 mph = 1 mile per minute, 40 mph = ${m(R`\frac23`)} mile
                   per minute. 222 minutes at ${m(R`\frac23`)} is ${m('222\\div3\\times2=148')}. Choose whichever is easier.</div>
                <div class="ca-warn">When the two trains have <em>different</em> stops, you cannot add the speeds first —
                   work out each train's distance separately and then add.</div>`,
            },
            {
                h: 'Work problems: robots, painters and pumps',
                html: R`
                <p><em>6 robots fill 18 orders in 12 minutes. How many orders do 10 robots fill in an hour?</em></p>
                <ul>
                    <li>Find the rate for <strong>one robot for one minute</strong>: ${m(R`18\div6\div12=\frac{1}{4}`)} order.
                        (Or: 1 robot fills 3 orders in 12 minutes.)</li>
                    <li>Scale up: 10 robots for 60 minutes: ${m(R`\frac14\times10\times60=150`)} orders.</li>
                </ul>
                <div class="ca-key"><strong>Key idea.</strong> Work = (number of workers) × (rate of one) × (time).
                   Twice the workers do twice the work in the same time — or the same work in <em>half</em> the time.</div>
                <p><em>6 painters paint a school in 10 days. How long would 4 painters take?</em> The job is
                   ${m('6\\times10=60')} "painter-days". With 4 painters: ${m('60\\div4=15')} days.</p>
                <div class="ca-warn"><strong>Trap:</strong> fewer workers take <em>longer</em>. "6 painters → 10 days, so 4
                   painters → ${m(R`\frac{4}{6}\times10`)} days" is backwards.</div>`,
            },
            {
                h: 'Working together',
                html: R`
                <p><em>Mia can mow the lawn in 3 hours. Leo can mow it in 6 hours. How long if they work together?</em></p>
                <p>In one hour Mia mows ${m(R`\frac13`)} of the lawn and Leo ${m(R`\frac16`)}. Together:
                   ${m(R`\frac13+\frac16=\frac12`)} of the lawn per hour, so the whole lawn takes 2 hours.</p>
                <div class="ca-key"><strong>Add the rates, not the times.</strong> If one worker needs \(a\) hours and the other
                   \(b\) hours, together they do \(\frac1a+\frac1b\) of the job each hour, and need
                   \[ \frac{1}{\frac1a+\frac1b}=\frac{ab}{a+b}\ \text{hours}. \]</div>
                <p>A drain works <em>against</em> you: a tap fills a tub in 4 minutes and the open drain empties it in 12.
                   Each minute: ${m(R`\frac14-\frac1{12}=\frac16`)} of the tub, so it fills in 6 minutes.</p>
                <div class="ca-tip"><strong>Another way:</strong> pick a nice size for the job. Say the lawn has 6 rows (the
                   LCM of 3 and 6). Mia mows 2 rows an hour, Leo 1: together 3 rows an hour, 2 hours.</div>`,
            },
            {
                h: 'The snail that climbs and slips',
                html: R`
                <p><em>A snail at the bottom of a ${SN.H}-foot well climbs ${SN.u} feet every day and slips back ${SN.d} feet every
                   night. On which day does it reach the top?</em></p>
                ${F.row(wellFig(SN.H, SN.u, SN.d))}
                <p>Tempting answer: it gains ${SN.u - SN.d} foot a day, so ${SN.H} days. <strong>Wrong!</strong> On the last
                   day it climbs out and never slips back.</p>
                <div class="ca-key"><strong>Recipe.</strong> The last day's climb is a full ${SN.u} feet. Before that, the
                   snail must get to within ${SN.u} feet of the top: ${m(`${SN.H}-${SN.u}=${SN.H - SN.u}`)} feet, at
                   ${SN.u - SN.d} foot per whole day = ${SN.H - SN.u} days. Then one more day: day ${SN.day}.</div>
                <p>The same idea answers "Alpha learns 9 words each day and forgets 2 each night: when does he first
                   know 30 words?" Before the last day he needs ${m('30-9=21')} words, at 7 per day: 3 days. On day 4 he
                   reaches ${m('21+9=30')}.</p>
                <div class="ca-warn">If the "before the last day" part does not divide evenly, round <em>up</em> — a
                   part of a day still takes a whole day.</div>`,
            },
            {
                h: 'More traps: average speed and long trains',
                html: R`
                <p><strong>Average speed</strong> is total distance ÷ total time — <em>not</em> the average of the speeds.
                   Drive 60 miles to Grandma's at 30 mph (2 hours) and back at 60 mph (1 hour): 120 miles in 3 hours is
                   <strong>40 mph</strong>, not 45. You spend longer at the slow speed.</p>
                <p><strong>A train crossing a bridge</strong> has crossed only when its <em>back</em> leaves the bridge. A
                   train 200 m long crossing a 400 m bridge travels ${m('200+400=600')} m. At 20 m per second that takes
                   30 seconds.</p>
                <p><strong>Around a track.</strong> Two runners start together on a 400 m track. Running in
                   <em>opposite</em> directions, they meet every time they cover 400 m between them (rates add). Running
                   the <em>same</em> way, the faster one laps the slower every time it gains 400 m (rates subtract).</p>
                <div class="ca-tip">In every motion problem ask: what is the gap, and how fast is it changing?</div>`,
            },
        ],

        summary: [
            { topic: 'Motion', points: [
                'distance = rate × time; change minutes to hours (or use miles per minute).',
                'Opposite directions or toward each other: add the speeds. Same direction: subtract.',
                'Stops: use only the moving time, train by train.',
                'Average speed = total distance ÷ total time.',
            ] },
            { topic: 'Work', points: [
                'Find the rate of one worker for one unit of time, then scale.',
                'Total work = workers × time; fewer workers take longer.',
                R`Together: add the rates. \(\frac{ab}{a+b}\) for jobs of \(a\) and \(b\) hours.`,
            ] },
            { topic: 'Climb and slip', points: [
                'The last day has no slip.',
                'Days = (goal − one climb) ÷ (net gain per day), rounded up, plus 1.',
            ] },
        ],

        examples: [
            {
                title: 'Trains in opposite directions',
                q: 'At noon two trains leave the same station in opposite directions, one at 45 mph and one at 70 mph. How far apart are they at 3 p.m.?',
                fig: F.row(trackFig('apart', '45 mph', '70 mph', 'station')),
                steps: [
                    R`Noon to 3 p.m. is 3 hours.`,
                    R`The gap grows at ${m('45+70=115')} miles per hour.`,
                    R`${m('115\\times3=345')} miles.`,
                ],
                answer: '345 miles',
            },
            {
                title: 'Catching up',
                q: 'Zoe leaves home on her bike at 12 km/h. Half an hour later her brother follows on the same road at 16 km/h. How many minutes after he leaves does he catch her?',
                fig: F.row(trackFig('chase', '16 km/h', '12 km/h', '6 km head start')),
                steps: [
                    R`In half an hour Zoe gets ${m('12\\times\\tfrac12=6')} km ahead.`,
                    R`Her brother gains ${m('16-12=4')} km every hour.`,
                    R`${m(R`6\div4=1\tfrac12`)} hours = 90 minutes.`,
                ],
                answer: '90 minutes',
            },
            {
                title: 'Robots',
                q: '4 robots pack 36 boxes in 12 minutes. At the same rate, how many boxes do 7 robots pack in 20 minutes?',
                steps: [
                    R`One robot packs ${m('36\\div4=9')} boxes in 12 minutes, so ${m(R`\frac{9}{12}=\frac34`)} box per minute.`,
                    R`7 robots for 20 minutes: ${m(R`\frac34\times7\times20=105`)}.`,
                ],
                answer: '105 boxes',
            },
            {
                title: 'Climb and slip',
                q: 'Kai memorizes 8 new spelling words each day, but forgets 3 of them each night. Starting from 0, on which day does he first know 120 words?',
                steps: [
                    R`On the last day he learns 8 and reaches the goal before any forgetting. So he needs ${m('120-8=112')} words by the start of that day.`,
                    R`Each full day-and-night adds ${m('8-3=5')}. ${m(R`112\div5=22\tfrac25`)}, so he needs 23 full days (22 days only give 110).`,
                    R`After 23 days he knows 115; on day 24 he reaches ${m('115+8=123\\ge120')}. (On day 23 he only got to ${m('110+8=118')}.)`,
                ],
                answer: 'Day 24',
            },
            {
                title: 'Working together',
                q: 'One pump empties a pool in 6 hours, another in 3 hours. How long do they take together?',
                steps: [
                    R`Per hour: ${m(R`\frac16+\frac13=\frac16+\frac26=\frac36=\frac12`)} of the pool.`,
                    R`The whole pool takes 2 hours.`,
                ],
                answer: '2 hours',
            },
            {
                title: 'Average speed',
                q: 'A cyclist rides up a 12-mile hill at 8 mph and back down the same road at 24 mph. What is her average speed for the whole trip?',
                steps: [
                    R`Up: ${m(R`12\div8=1\tfrac12`)} hours. Down: ${m(R`12\div24=\tfrac12`)} hour.`,
                    R`Total: 24 miles in 2 hours.`,
                    R`${m('24\\div2=12')} mph (not ${m('(8+24)\\div2=16')}).`,
                ],
                answer: '12 mph',
            },
        ],

        practice: [
            {
                id: 'dist-basic', name: 'Distance, rate, time', level: 1,
                gen(rng) {
                    const U = rng.pick(UNITS);
                    const who = rng.pick([['car', 25, 70, 9], ['train', 40, 120, 9], ['cyclist', 8, 20, 4], ['plane', 300, 550, 9], ['bus', 30, 60, 9], ['runner', 5, 12, 3], ['boat', 10, 30, 6]]);
                    const s = rng.int(who[1], who[2]), t = rng.int(2, who[3]), d = s * t;
                    const A = `A ${who[0]}`, the = `the ${who[0]}`;
                    const ask = rng.pick(['d', 'd', 's', 't']);
                    if (ask === 'd') return mk(`${A} travels at ${s} ${U.s} for ${hrs(t)}. How far does ${the} go?`, CA.num(d, U.d), R`${m(`${s}\\times${t}=${d}`)} ${U.d}.`, { s, t, ask });
                    if (ask === 's') return mk(`${A} travels ${d} ${U.d} in ${hrs(t)} at a steady speed. What is the speed of ${the} in ${U.s}?`, CA.num(s, U.sh), R`Rate = distance ÷ time: ${m(`${d}\\div${t}=${s}`)} ${U.sh}.`, { d, t, ask });
                    return mk(`${A} travels ${d} ${U.d} at ${s} ${U.s}. How many hours does the trip take?`, CA.num(t, 'hours'), R`Time = distance ÷ rate: ${m(`${d}\\div${s}=${t}`)} hours.`, { d, s, ask });
                },
            },
            {
                id: 'apart-opposite', name: 'Moving apart', level: 1,
                gen(rng) {
                    const U = rng.pick(UNITS);
                    const [a, b] = rng.pick([[rng.int(30, 70), rng.int(40, 90)], [rng.int(8, 15), rng.int(10, 20)]]);
                    if (a === b) return this.gen(rng);
                    const t = rng.int(2, 8), d0 = rng.bool(0.3) ? 5 * rng.int(2, 10) : 0;
                    const ctx = a > 25 ? ['two trains', 'station'] : ['two cyclists', 'park gate'];
                    const q = d0
                        ? `${cap(ctx[0])} are ${d0} ${U.d} apart. They start at the same time and travel in opposite directions, away from each other, at ${a} and ${b} ${U.s}. How far apart are they after ${hrs(t)}?`
                        : `At the same time, ${ctx[0]} leave the ${ctx[1]} in opposite directions at ${a} and ${b} ${U.s}. How far apart are they after ${hrs(t)}? (They travel in straight lines.)`;
                    return mk(q, CA.num(d0 + (a + b) * t, U.d), R`The gap grows by ${m(`${a}+${b}=${a + b}`)} ${U.d} every hour: ${m(`${d0 ? d0 + '+' : ''}${a + b}\\times${t}=${d0 + (a + b) * t}`)}.`, { a, b, t, d0 }, F.row(trackFig('apart', `${a} ${U.sh}`, `${b} ${U.sh}`, d0 ? `${d0} ${U.d === 'miles' ? 'mi' : 'km'} apart` : ctx[1])));
                },
            },
            {
                id: 'unit-rate', name: 'Rate for one, then scale', level: 1,
                gen(rng) {
                    const ctx = rng.pick([['A printer prints', 'pages'], ['A machine fills', 'bottles'], ['A baker frosts', 'cupcakes'], ['A fast typist types', 'words'], ['A pump moves', 'gallons of water'], ['A factory robot paints', 'toy cars']]);
                    for (;;) {
                        const per = rng.int(2, ctx[1] === 'words' ? 60 : 15), t1 = rng.int(2, 6), t2 = rng.int(5, 30);
                        if (t2 === t1) continue;
                        return Object.assign(mk(`${ctx[0]} ${per * t1} ${ctx[1]} in ${mins(t1)}. At the same rate, how many ${ctx[1]} in ${mins(t2)}?`, CA.num(per * t2, ctx[1].split(' ')[0]),
                            R`Per minute: ${m(`${per * t1}\\div${t1}=${per}`)}. In ${t2} minutes: ${m(`${per}\\times${t2}=${per * t2}`)}.`, { a: per * t1, t1, t2 }), { topic: 'ur-' + ctx[1] });
                    }
                },
            },
            {
                id: 'minutes-speed', name: 'Minutes at miles per hour', level: 1,
                gen(rng) {
                    for (;;) {
                        const s = rng.pick([12, 15, 20, 24, 30, 36, 40, 45, 48, 50, 54, 60, 72, 75, 80, 90]);
                        const t = rng.pick([5, 10, 12, 15, 20, 25, 30, 40, 45, 50]);
                        if ((s * t) % 60) continue;
                        const d = s * t / 60;
                        if (rng.bool(0.6)) return mk(`A ${rng.pick(['car', 'bus', 'motorbike', 'delivery van'])} drives at ${s} miles per hour. How many miles does it go in ${t} minutes?`, CA.num(d, 'miles'),
                            R`${t} minutes is ${m(T.frac(t, 60))} of an hour: ${m(`${s}\\times${T.frac(t, 60)}=${d}`)} miles.`, { s, t, ask: 'd' });
                        return mk(`A ${rng.pick(['train', 'car', 'scooter'])} goes at ${s} miles per hour. How many minutes does it take to go ${d} miles?`, CA.num(t, 'minutes'),
                            R`${s} mph is ${m(T.frac(s, 60))} mile per minute. ${m(`${d}\\div${T.frac(s, 60)}=${t}`)} minutes.`, { s, d, ask: 't' });
                    }
                },
            },
            {
                id: 'meet', name: 'Toward each other', level: 2,
                gen(rng) {
                    const U = rng.pick(UNITS);
                    for (;;) {
                        const car = rng.bool();
                        const a = car ? rng.int(30, 70) : rng.int(6, 20), b = car ? rng.int(30, 70) : rng.int(6, 20);
                        if (a === b) continue;
                        const tm = rng.pick([30, 60, 90, 120, 150, 180, 240, 300]);
                        if (((a + b) * tm) % 60 || (a * tm) % 60) continue;
                        const D = (a + b) * tm / 60;
                        const [x, y] = rng.sample(NAMES, 2);
                        const askDist = rng.bool(0.4);
                        const veh = car ? 'drive' : 'cycle';
                        const q = `${x} and ${y} are ${D} ${U.d} apart. They start at the same time and ${veh} toward each other, ${x} at ${a} ${U.s} and ${y} at ${b} ${U.s}. ` +
                            (askDist ? `How many ${U.d} from ${x}'s starting point do they meet?` : 'How many minutes pass before they meet?');
                        return mk(q, askDist ? CA.num(a * tm / 60, U.d) : CA.num(tm, 'minutes'),
                            R`The gap shrinks by ${m(`${a}+${b}=${a + b}`)} ${U.d} per hour: ${m(`${D}\\div${a + b}`)} ${tm % 60 ? `${m(`=${T.frac(tm, 60)}`)} hours` : `= ${tm / 60} ${tm === 60 ? 'hour' : 'hours'}`}${askDist ? '' : ` = ${tm} minutes`}.` + (askDist ? R` ${x} has gone ${m(`${a}\\times${T.frac(tm, 60)}=${a * tm / 60}`)} ${U.d}.` : ''),
                            { a, b, D, tm, askDist }, F.row(trackFig('toward', `${a} ${U.sh}`, `${b} ${U.sh}`, `${D} ${U.d === 'miles' ? 'mi' : 'km'}`)));
                    }
                },
            },
            {
                id: 'catch-up', name: 'Catching up', level: 2,
                gen(rng) {
                    const U = rng.pick(UNITS);
                    for (;;) {
                        const a = rng.int(4, 60), b = a + rng.int(2, 30), h0 = rng.pick([30, 60, 60, 90, 120, 180]);
                        const lead = a * h0 / 60;
                        if (!Number.isInteger(lead)) continue;
                        const tm = lead / (b - a) * 60;
                        if (!Number.isInteger(tm) || tm > 600 || tm % 30) continue;
                        const [first, second] = rng.pick([['a truck', 'a car'], ['a cyclist', 'a motorbike'], ['a slow train', 'an express train'], ['a jogger', 'a cyclist']]);
                        if (/jogger|cyclist$/.test(first + second) && b > 40) continue;
                        const askDist = rng.bool(0.4);
                        const late = h0 % 60 ? `${h0} minutes` : h0 === 60 ? 'One hour' : hrs(h0 / 60);
                        return mk(`${cap(first)} leaves a town at ${a} ${U.s}. ${late} later, ${second} leaves the same town on the same road at ${b} ${U.s}. ` + (askDist ? `How many ${U.d} from the town does ${second.replace(/^an? /, 'the ')} catch up with ${first.replace(/^an? /, 'the ')}?` : `How many hours after ${second.replace(/^an? /, 'the ')} leaves does it catch up? (Write a common fraction if needed.)`),
                            askDist ? CA.num(b * tm / 60, U.d) : CA.frac(tm, 60, tm === 60 ? 'hour' : 'hours'),
                            R`Head start: ${m(`${a}\\times${T.frac(h0, 60)}=${lead}`)} ${U.d}. The gap closes at ${m(`${b}-${a}=${b - a}`)} ${U.sh}: ${m(`${lead}\\div${b - a}=${T.frac(tm, 60)}`)} ${tm === 60 ? "hour" : "hours"}.` + (askDist ? R` Distance: ${m(`${b}\\times${T.frac(tm, 60)}=${b * tm / 60}`)} ${U.d}.` : ''),
                            { a, b, h0, tm, askDist });
                    }
                },
            },
            {
                id: 'trains-stops', name: 'Trains that stop', level: 2,
                gen(rng) {
                    for (;;) {
                        const a = rng.pick([30, 40, 45, 50, 60, 70, 75, 80, 90]), b = rng.pick([30, 40, 45, 50, 60, 70, 75, 80, 90]);
                        if (a === b) continue;
                        const H = rng.int(3, 6), na = rng.int(1, 4), ma = rng.pick([5, 6, 10, 12, 15]), nb = rng.int(0, 4), mb = rng.pick([5, 6, 10, 12, 15, 20]);
                        const tA = H * 60 - na * ma, tB = H * 60 - nb * mb;
                        if ((a * tA) % 60 || (b * tB) % 60) continue;
                        const dA = a * tA / 60, dB = b * tB / 60;
                        const opp = rng.bool(0.7);
                        if (!opp && dA === dB) continue;
                        const stopB = nb ? (nb === 1 ? `one stop of ${mb} minutes` : `${NUMW[nb]} stops of ${mb} minutes each`) : 'no stops';
                        const q = `Two trains leave a station at the same time ${opp ? 'in opposite directions' : 'on parallel tracks in the same direction'}. Train A runs at ${a} mph and makes ${na === 1 ? `one stop of ${ma} minutes` : `${NUMW[na]} stops of ${ma} minutes each`}. Train B runs at ${b} mph and makes ${stopB}. Both run in straight lines at their constant speeds while moving. How far apart are they after ${hrs(H)}?`;
                        const ans = opp ? dA + dB : Math.abs(dA - dB);
                        return mk(q, CA.num(ans, 'miles'),
                            R`A moves for ${m(`${H * 60}-${na * ma}=${tA}`)} min: ${m(`${a}\\times${T.frac(tA, 60)}=${dA}`)} miles. B moves for ${tB} min: ${m(`${b}\\times${T.frac(tB, 60)}=${dB}`)} miles. ${opp ? `Opposite directions: ${m(`${dA}+${dB}=${ans}`)}` : `Same direction: ${m(`|${dA}-${dB}|=${ans}`)}`} miles.`,
                            { a, b, H, na, ma, nb, mb, opp });
                    }
                },
            },
            {
                id: 'robots', name: 'Robots and workers', level: 2,
                gen(rng) {
                    const ctx = rng.pick([['robots', 'fill', 'orders'], ['machines', 'make', 'bottles'], ['printers', 'print', 'posters'], ['bakers', 'decorate', 'cakes'], ['volunteers', 'pack', 'boxes']]);
                    for (;;) {
                        const r1 = rng.int(2, 8), t1 = rng.pick([5, 6, 10, 12, 15, 20]), r2 = rng.int(2, 12), t2 = rng.pick([20, 30, 40, 60, 60, 90, 120]);
                        const per = rng.int(1, 6);                      // jobs per worker per t1 minutes
                        const o1 = r1 * per;
                        const o2 = per * r2 * t2 / t1;
                        if (!Number.isInteger(o2) || r1 === r2 || o2 > 2000) continue;
                        const long = t2 >= 60 && t2 % 60 === 0 ? hrs(t2 / 60).replace(/^1 hour$/, 'an hour') : mins(t2);
                        return mk(`${r1} ${ctx[0]} ${ctx[1]} ${o1} ${ctx[2]} in ${mins(t1)}. Working at the same rate, how many ${ctx[2]} can ${r2} ${ctx[0]} ${ctx[1]} in ${long}?`, CA.num(o2, ctx[2]),
                            R`One of them does ${m(`${o1}\\div${r1}=${per}`)} in ${t1} minutes. ${t2} minutes is ${m(`${t2}\\div${t1}=${T.frac(t2, t1)}`)} times as long, with ${r2} of them: ${m(`${per}\\times${T.frac(t2, t1)}\\times${r2}=${o2}`)}.`,
                            { r1, o1, t1, r2, t2 });
                    }
                },
            },
            {
                id: 'workers-inverse', name: 'More workers, less time', level: 2,
                gen(rng) {
                    const ctx = rng.pick([['painters', 'paint a house', 'days'], ['workers', 'build a fence', 'days'], ['pumps', 'empty a pond', 'hours'], ['students', 'clean the park', 'hours'], ['harvesters', 'harvest a field', 'days']]);
                    for (;;) {
                        const w1 = rng.int(2, 12), t1 = rng.int(2, 15), job = w1 * t1;
                        const w2 = rng.int(2, 20);
                        if (w2 === w1 || job % w2) continue;
                        const t2 = job / w2;
                        const askW = rng.bool(0.4);
                        return mk(askW
                            ? `${w1} ${ctx[0]} can ${ctx[1]} in ${t1} ${ctx[2]}. How many ${ctx[0]}, working at the same rate, are needed to do it in ${t2} ${t2 === 1 ? ctx[2].replace(/s$/, '') : ctx[2]}?`
                            : `${w1} ${ctx[0]} can ${ctx[1]} in ${t1} ${ctx[2]}. How many ${ctx[2]} would ${w2} ${ctx[0]} take, working at the same rate?`,
                        askW ? CA.num(w2, ctx[0]) : CA.num(t2, ctx[2]),
                        R`The job is ${m(`${w1}\\times${t1}=${job}`)} ${ctx[0].replace(/s$/, '')}-${ctx[2]}. ${askW ? m(`${job}\\div${t2}=${w2}`) + ` ${ctx[0]}` : m(`${job}\\div${w2}=${t2}`) + ` ${ctx[2]}`}.`,
                        { w1, t1, w2, t2, askW });
                    }
                },
            },
            {
                id: 'snail', name: 'Climb and slip', level: 2,
                gen(rng) {
                    for (;;) {
                        const up = rng.int(3, 12), down = rng.int(1, up - 1), H = rng.int(up + 3, 120);
                        // brute force day count
                        let h = 0, day = 0;
                        for (;;) { day++; h += up; if (h >= H) break; h -= down; }
                        const full = Math.ceil((H - up) / (up - down));
                        if (day < 4 || day > 40 || full + 1 !== day) continue;
                        const ctx = rng.pick([
                            [`A snail is at the bottom of a well ${H} feet deep. Each day it climbs ${up} feet, and each night it slips back ${down} ${down === 1 ? 'foot' : 'feet'}. On which day does it reach the top?`, true],
                            (nm => [`${nm} wants to learn ${H} new words. Every day ${nm} memorizes ${up} words, but every night ${nm} forgets ${down} of them. Starting from 0 words, on which day does ${nm} first know ${H} words?`, false])(rng.pick(NAMES)),
                            [`A frog in a ${H}-foot ditch jumps up ${up} feet every day and slides back ${down} ${down === 1 ? 'foot' : 'feet'} every night. On which day does it get out?`, false],
                            [`A climber is going up a ${H}-meter cliff. Each day she climbs ${up} meters; each night her rope slips and she slides down ${down} ${down === 1 ? 'meter' : 'meters'}. On which day does she reach the top?`, false],
                        ]);
                        return mk(ctx[0], CA.num(day, '', { show: m(`\\text{day } ${day}`) }),
                            R`The last day's climb of ${up} has no slip. Before it, the goal is ${m(`${H}-${up}=${H - up}`)} at ${m(`${up}-${down}=${up - down}`)} per full day: ${m(`${H - up}\\div${up - down}`)} → ${full} ${full === 1 ? 'day' : 'days'} (rounded up). Then one more: day ${day}.`,
                            { up, down, H }, ctx[1] && H <= 40 ? F.row(wellFig(H, up, down)) : undefined);
                    }
                },
            },
            {
                id: 'work-together', name: 'Working together', level: 3,
                gen(rng) {
                    const kind = rng.pick(['two', 'two', 'drain', 'three']);
                    if (kind === 'three') {
                        const [a, b, c] = rng.sample([2, 3, 4, 5, 6, 8, 10, 12, 15, 20], 3);
                        const num = a * b * c, den = b * c + a * c + a * b;
                        const [who1, who2, who3] = rng.sample(NAMES, 3);
                        return mk(`${who1} can paint a fence in ${hrs(a)}, ${who2} in ${hrs(b)} and ${who3} in ${hrs(c)}. How many hours does it take the three of them working together? (If the answer is not a whole number, write it as a common fraction.)`,
                            CA.frac(num, den, 'hours'),
                            R`Per hour: ${m(`\\frac1{${a}}+\\frac1{${b}}+\\frac1{${c}}=${T.frac(den, num)}`)} of the fence. Time: ${m(T.frac(num, den))} hours.`, { a, b, c, kind });
                    }
                    if (kind === 'drain') {
                        for (;;) {
                            const f = rng.int(2, 12), d = rng.int(f + 1, 30);
                            const num = f * d, den = d - f;
                            const tm = CA.reduce(num, den);
                            if (tm[1] > 6) continue;
                            return mk(`A tap fills a bathtub in ${mins(f)}. The drain, when open, empties the full tub in ${mins(d)}. Someone forgets to close the drain. How many minutes does the empty tub take to fill? (Write a common fraction if needed.)`,
                                CA.frac(num, den, 'minutes'),
                                R`Per minute: ${m(`\\frac1{${f}}-\\frac1{${d}}=${T.frac(den, num)}`)} of the tub. Time: ${m(T.frac(num, den))} minutes.`, { f, d, kind });
                        }
                    }
                    const [a, b] = rng.sample([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24], 2);
                    const [x, y] = rng.sample(NAMES, 2);
                    const ctx = rng.pick(['mow the lawn', 'wash all the windows', 'stack the firewood', 'pick the apples in the orchard']);
                    return mk(`${x} can ${ctx} alone in ${hrs(a)}. ${y} can do it alone in ${hrs(b)}. How long does it take them working together? Give the answer in hours, as a common fraction if it is not a whole number.`,
                        CA.frac(a * b, a + b, 'hours'),
                        R`Per hour: ${m(`\\frac1{${a}}+\\frac1{${b}}=${T.frac(a + b, a * b)}`)} of the job. Time ${m(`=${T.frac(a * b, a + b)}`)} hours.`, { a, b, kind });
                },
            },
            {
                id: 'avg-speed', name: 'Average speed', level: 3,
                gen(rng) {
                    for (;;) {
                        const a = rng.int(10, 60), b = rng.int(a + 5, 90);
                        if ((2 * a * b) % (a + b)) continue;
                        const avg = 2 * a * b / (a + b);
                        const D = CA.lcm(a, b) * rng.pick([1, 2]);
                        if (D > 300) continue;
                        const who = rng.pick(NAMES);
                        if (rng.bool(0.4)) {
                            return mk(`${who} drives ${D} miles to the lake at ${a} mph. How fast must ${who} drive back on the same road so that the average speed for the whole round trip is ${avg} mph?`, CA.num(b, 'mph'),
                                R`Round trip ${2 * D} miles at ${avg} mph takes ${m(`${2 * D}\\div${avg}=${2 * D / avg}`)} h. Going took ${m(`${D}\\div${a}=${D / a}`)} h, leaving ${2 * D / avg - D / a} h for ${D} miles: ${m(`${D}\\div${2 * D / avg - D / a}=${b}`)} mph.`, { a, b, D, rev: true });
                        }
                        return mk(`${who} drives ${D} miles to the lake at ${a} mph and comes back the same way at ${b} mph. What is the average speed for the whole round trip, in mph?`, CA.num(avg, 'mph'),
                            R`Times: ${m(`${D}\\div${a}=${D / a}`)} h and ${m(`${D}\\div${b}=${D / b}`)} h. Average = total distance ÷ total time = ${m(`${2 * D}\\div${D / a + D / b}=${avg}`)} mph (not ${m(T.frac(a + b, 2))}).`, { a, b, D });
                    }
                },
            },
            {
                id: 'track-meet', name: 'Around the track', level: 3,
                gen(rng) {
                    for (;;) {
                        const L = rng.pick([200, 300, 400, 500, 600]);
                        const sa = rng.int(100, 250), sb = rng.int(100, 300);
                        const opp = rng.bool();
                        const rel = opp ? sa + sb : Math.abs(sa - sb);
                        if (!rel || CA.reduce(L, rel)[1] > 6) continue;
                        const Tm = rng.int(10, 40);
                        const times = Math.floor(Tm * rel / L);                       // meetings at L/rel, 2L/rel, … minutes
                        if (times < 2 || times > 40 || (Tm * rel) % L === 0) continue;   // never exactly at the end: "during" would be unclear
                        const [x, y] = rng.sample(NAMES, 2);
                        return mk(`${x} and ${y} start together from the same point of a ${L}-meter circular track and run ${opp ? 'in opposite directions' : `in the same direction`}. ${x} runs ${sa} meters per minute and ${y} runs ${sb} meters per minute. How many times ${opp ? 'do they meet' : `does the faster runner pass the slower one`} during the first ${Tm} minutes? (Do not count the start.)`,
                            CA.num(times, 'times'),
                            R`${opp ? `Together they cover ${m(`${sa}+${sb}=${rel}`)}` : `The faster gains ${m(`${Math.max(sa, sb)}-${Math.min(sa, sb)}=${rel}`)}`} meters per minute, so ${opp ? 'they meet' : 'it passes'} every ${m(`${L}\\div${rel}=${T.frac(L, rel)}`)} minutes. ${m(`${Tm}\\div${T.frac(L, rel)}`)} ${m(`=${T.frac(Tm * rel, L)}`)}${(Tm * rel) % L ? `, which is between ${times} and ${times + 1}` : ` exactly (the last one happens right at ${Tm} minutes)`}, so ${times} times.`,
                            { L, sa, sb, opp, Tm });
                    }
                },
            },
            {
                id: 'train-bridge', name: 'Long trains and bridges', level: 3,
                gen(rng) {
                    for (;;) {
                        const v = rng.pick([10, 12, 15, 18, 20, 24, 25, 30]);          // meters per second
                        const Lt = rng.int(6, 40) * 10, Lb = rng.int(5, 90) * 10;
                        const kind = rng.pick(['bridge', 'bridge', 'pole', 'findLen', 'tunnel']);
                        if (kind === 'pole') {
                            if (Lt % v) continue;
                            return mk(`A train ${Lt} meters long travels at ${v} meters per second. How many seconds does it take to pass a signal pole completely?`, CA.num(Lt / v, 'seconds'),
                                R`From when the front reaches the pole until the back passes it, the train moves its own length: ${m(`${Lt}\\div${v}=${Lt / v}`)} s.`, { v, Lt, Lb: 0, kind });
                        }
                        if ((Lt + Lb) % v) continue;
                        const t = (Lt + Lb) / v;
                        if (kind === 'findLen') return mk(`A train ${Lt} meters long travels at ${v} meters per second. From the moment its front reaches a bridge until its back leaves the bridge, ${t} seconds pass. How long is the bridge, in meters?`, CA.num(Lb, 'm'),
                            R`The train moves ${m(`${v}\\times${t}=${Lt + Lb}`)} m. That is bridge + train, so the bridge is ${m(`${Lt + Lb}-${Lt}=${Lb}`)} m.`, { v, Lt, t, kind });
                        const what = kind === 'tunnel' ? 'tunnel' : 'bridge';
                        return mk(`A train ${Lt} meters long crosses a ${Lb}-meter ${what} at ${v} meters per second. How many seconds pass from the moment the front of the train ${kind === 'tunnel' ? 'enters the tunnel' : 'reaches the bridge'} until the back of the train ${kind === 'tunnel' ? 'comes out' : 'leaves the bridge'}?`, CA.num(t, 'seconds'),
                            R`The front must travel the ${what} plus the train's own length: ${m(`${Lb}+${Lt}=${Lb + Lt}`)} m. ${m(`${Lb + Lt}\\div${v}=${t}`)} s.`, { v, Lt, Lb, kind });
                    }
                },
            },
        ],

        assignment: [
            ['dist-basic', 4], ['apart-opposite', 4], ['unit-rate', 4], ['minutes-speed', 3],
            ['meet', 4], ['catch-up', 4], ['trains-stops', 4], ['robots', 4], ['workers-inverse', 3], ['snail', 4],
            ['work-together', 3], ['avg-speed', 3], ['track-meet', 3], ['train-bridge', 3],
        ],
    }));
})();
