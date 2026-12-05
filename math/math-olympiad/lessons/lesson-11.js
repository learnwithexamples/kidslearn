/* Math Olympiad — Session 11: Clocks, Calendars & Cycles */
(function () {
    'use strict';
    const R = String.raw, F = CA.fig, m = CA.m;
    const { FILL, SHADE, ACCENT, INK } = F.colors;

    // ── Days, months and times ───────────────────────────────────────────
    const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const ABBR = [['Sun'], ['Mon'], ['Tue', 'Tues'], ['Wed'], ['Thu', 'Thur', 'Thurs'], ['Fri'], ['Sat']];
    const dayAns = d => CA.text(DAYS[d], [DAYS[d], ...ABBR[d]]);
    const mod = (a, n) => ((a % n) + n) % n;
    const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const MLEN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const isLeap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    /** Day number in a non-leap year (Jan 1 = 1). */
    const dayOfYear = (mo, d) => MLEN.slice(0, mo).reduce((s, x) => s + x, 0) + d;
    const pad = x => String(x).padStart(2, '0');
    /** Minutes after midnight → "8:45 PM" */
    const hm12 = t => { t = mod(t, 1440); const h = Math.floor(t / 60); return `${h % 12 || 12}:${pad(t % 60)}`; };
    const ampm = t => (mod(t, 1440) < 720 ? 'AM' : 'PM');
    const fmt = t => `${hm12(t)} ${ampm(t)}`;
    const timeAns = t => {
        const h24 = Math.floor(mod(t, 1440) / 60), mm = pad(mod(t, 60)), s = ampm(t).replace(/\./g, '');
        return CA.text(fmt(t), [fmt(t), `${hm12(t)} ${s}`, `0${hm12(t)} ${s}`, `${h24}:${mm}`, `${pad(h24)}:${mm}`]);
    };
    const clockAns = t => CA.text(hm12(t), [hm12(t), `0${hm12(t)}`]);
    const noonish = t => mod(t, 720) < 60 && mod(t, 60) === 0;            // avoid 12:00 (noon or midnight?)
    const hmText = mins => { const h = Math.floor(mins / 60), mm = mins % 60; return h && mm ? `${h} h ${mm} min` : h ? `${h} h` : `${mm} min`; };
    const NAMES = ['Maya', 'Leo', 'Ava', 'Sam', 'Noah', 'Zara', 'Ken', 'Priya', 'Omar', 'Lily', 'Ethan', 'Chloe', 'Ravi', 'Grace', 'Tom', 'Aisha'];
    const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
    const mv = (N, dir, D) => { const r = mod(N, 7); return r ? `${r} day${r === 1 ? '' : 's'} ${dir} ${D}` : `the same day as ${D}`; };
    const div7 = N => R`\(${N}=7\times${Math.floor(N / 7)}+${N % 7}\)`;

    function mk(q, ans, sol, chk, fig) {
        const o = fig ? { q, fig, ans, sol } : { q, ans, sol };
        Object.defineProperty(o, 'chk', { value: chk });
        if (chk && chk.topic) o.topic = chk.topic;     // the sheet builder keeps two of the same story apart
        return o;
    }

    // ── Figures ──────────────────────────────────────────────────────────
    /** A clock face showing t (minutes after midnight). */
    function clockFig(t, size = 116) {
        const c = size / 2, r = c - 6, h = (mod(t, 720)) / 60, mm = mod(t, 60);
        let b = F.circle(c, c, r, { fill: '#ffffff', width: 2 });
        for (let k = 1; k <= 12; k++) {
            const fs = size < 110 ? 10 : 12, [x, y] = F.polar(c, c, r - fs - 1, 90 - 30 * k);
            b += F.text(x, y + fs * 0.36, String(k), { size: fs });
        }
        for (let k = 0; k < 60; k++) {
            const [x1, y1] = F.polar(c, c, r, 6 * k), [x2, y2] = F.polar(c, c, r - (k % 5 ? 3 : 6), 6 * k);
            b += F.line(x1, y1, x2, y2, { width: k % 5 ? 0.8 : 1.5 });
        }
        const [hx, hy] = F.polar(c, c, r * 0.5, 90 - 30 * h), [mx, my] = F.polar(c, c, r * 0.78, 90 - 6 * mm);
        b += F.line(c, c, hx, hy, { width: 3.5 }) + F.line(c, c, mx, my, { width: 2, stroke: ACCENT }) + F.dot(c, c, { r: 3 });
        return F.svg(size, size, b, { label: `clock showing ${hm12(t)}` });
    }
    /** One month of a calendar: first day `start` (0 = Sunday), `len` days; `mark` lists dates to shade. */
    function monthFig(name, start, len, mark = []) {
        const cw = 38, ch = 22, rows = Math.ceil((start + len) / 7), W = 7 * cw + 4, H = 40 + rows * ch + 4;
        let b = F.text(W / 2, 14, name, { bold: true });
        'SMTWTFS'.split('').forEach((s, i) => { b += F.text(2 + cw * i + cw / 2, 32, s, { size: 11, bold: true, fill: i ? INK : ACCENT }); });
        for (let d = 1; d <= len; d++) {
            const k = start + d - 1, x = 2 + (k % 7) * cw, y = 38 + Math.floor(k / 7) * ch;
            b += F.rect(x, y, cw, ch, { fill: mark.includes(d) ? SHADE : '#ffffff', width: 0.8 }) + F.text(x + cw / 2, y + 15, String(d), { size: 11 });
        }
        return F.svg(W, H, b, { label: `calendar for ${name}` });
    }

    const Ccycle = ['OLYMPIAD', 'MATH', 'PRIME', 'NUMBERS', 'CONTEST', 'PUZZLE', 'CIRCLE', 'SQUARE', 'ANSWER', 'COUNTING'];
    const COLORS = [['red', 'blue', 'blue', 'green'], ['red', 'yellow', 'green'], ['white', 'black', 'black'], ['blue', 'red', 'red', 'yellow', 'green'],
        ['green', 'green', 'white'], ['orange', 'purple', 'orange', 'pink'], ['red', 'red', 'blue', 'white', 'white', 'white']];

    CA.register({
        id: 11,

        tutorial: [
            {
                h: 'Cycles: let the remainder do the work',
                html: R`
                <p>A <strong>cycle</strong> is a pattern that repeats over and over: the days of the week, the hours on a
                   clock, the letters MATHMATHMATH…. To find a far-away item, you do not need to write the pattern out —
                   just divide by the length of the cycle.</p>
                <p><strong>Example.</strong> The word OLYMPIAD is written again and again: OLYMPIADOLYMPIADOLY… What is the
                   100th letter? The cycle has 8 letters. \(100=8\times12+4\): twelve full words, then 4 more letters.
                   The 4th letter of OLYMPIAD is <strong>M</strong>.</p>
                <div class="ca-key"><strong>Position in the cycle = the remainder.</strong> If the remainder is 0, you are
                   at the <em>last</em> item of the cycle, not the first. (The 96th letter is D, the end of the 12th word.)</div>
                <p>To <strong>count</strong> items, use the quotient too: among the first 100 letters there are 12 full
                   words, so 12 Os from them, plus 1 more in the extra "OLYM" — 13 Os.</p>`,
            },
            {
                h: 'Days of the week',
                html: R`
                <p>The days of the week are a cycle of 7. Every 7 days it is the same day again, so only the
                   <strong>remainder</strong> after dividing by 7 matters.</p>
                <p><strong>Today is Thursday. What day will it be in 100 days?</strong> \(100=7\times14+2\). After 14 full
                   weeks it is Thursday again; 2 more days → <strong>Saturday</strong>.</p>
                <p><strong>Going back</strong> works the same way, counting backward: 100 days <em>ago</em> was 2 days
                   before Thursday, a Tuesday.</p>
                <div class="ca-warn"><strong>Day 1 is not "1 day later".</strong> If day 1 of school is a Monday, then day 50
                   is 49 days after day 1. \(49=7\times7\), so day 50 is also a Monday — not a Tuesday.</div>
                <div class="ca-tip"><strong>A year shifts the day by one.</strong> \(365=7\times52+1\), so the same date
                   one year later falls one weekday later. If a February 29 is passed on the way (a leap year has 366
                   days), it moves two days.</div>`,
            },
            {
                h: 'Reading calendars',
                html: R`
                <p>In one month, dates that are 7 apart fall on the same day of the week: the 3rd, 10th, 17th, 24th and
                   31st are all the same day.</p>
                ${F.row(monthFig('March', 2, 31, [3, 10, 17, 24, 31]))}
                <p>Between months, count the days. Month lengths (not a leap year): January 31, February 28, March 31,
                   April 30, May 31, June 30, July 31, August 31, September 30, October 31, November 30, December 31.</p>
                <table>
                    <tr><th>Month has</th><th>31 days</th><th>30 days</th><th>28 days</th></tr>
                    <tr><td>Next month's same date moves</td><td>3 days later</td><td>2 days later</td><td>0 (same day)</td></tr>
                </table>
                <p><strong>Example.</strong> March 5 is a Friday. What day is June 20? Count: March 5 → April 5 is 31
                   days, → May 5 is 30, → June 5 is 31, → June 20 is 15. Total \(107=7\times15+2\): two days after
                   Friday, a <strong>Sunday</strong>.</p>
                <div class="ca-key"><strong>One weekday in one month.</strong> If the first Sunday is the \(f\)th, the Sundays are
                   \(f, f+7, f+14, f+21\) and maybe \(f+28\). Their dates switch odd, even, odd, … and four of them add up to
                   \(4f+42\). Example: three Sundays on even dates force five Sundays, even–odd–even–odd–even: the 2nd,
                   9th, 16th, 23rd and 30th.</div>
                <div class="ca-tip"><strong>Knuckle trick:</strong> count the months on your knuckles and the dips between
                   them. Knuckle months (Jan, Mar, May, Jul, Aug, Oct, Dec) have 31 days.</div>`,
            },
            {
                h: 'The most and the fewest Mondays',
                html: R`
                <p>In any 7 days in a row, every day of the week appears <em>exactly once</em>. So split the days into
                   full weeks plus extra days: \(N=7\times q+r\).</p>
                <div class="ca-key">In \(N=7q+r\) consecutive days, each weekday appears \(q\) or \(q+1\) times.<br>
                   <strong>Fewest</strong> Mondays: \(q\) (the extra \(r\) days can miss Monday).<br>
                   <strong>Most</strong> Mondays: \(q+1\) if \(r\ge1\) (the extra days can include a Monday), but just \(q\) if \(r=0\).</div>
                <ul>
                    <li>11 days: \(11=7+4\). At most 2 Mondays, at least 1.</li>
                    <li>47 days: \(47=7\times6+5\). At least 6 Mondays, at most 7.</li>
                    <li>A 31-day month: \(31=28+3\). The days of the week of the 1st, 2nd and 3rd appear 5 times; the other 4 days appear 4 times.</li>
                    <li>A 365-day year: one weekday (the one that starts the year) appears 53 times.</li>
                </ul>`,
            },
            {
                h: 'Clock arithmetic',
                html: R`
                <p>A 12-hour clock is a cycle of 12 hours; a full day is a cycle of 24 hours.</p>
                ${F.row(F.cap(clockFig(9 * 60 + 35), '9:35'))}
                <p><strong>The clock shows 9:35. What will it show 17 hours later?</strong> Throw away full 12-hour
                   turns: \(17=12+5\). Five hours after 9:35 is <strong>2:35</strong>.</p>
                <p><strong>175 hours later?</strong> \(175=12\times14+7\), so the clock just moves 7 hours: <strong>4:35</strong>.
                   (If AM and PM matter, use 24-hour turns: \(175=24\times7+7\) — seven whole days, then 7 hours.)</p>
                <div class="ca-warn"><strong>Passing 12 switches AM and PM.</strong> 9:30 AM + 5 hours = 2:30
                   <em>PM</em>. And 60 minutes make an hour: 7:50 + 25 min = 8:15, not 7:75.</div>
                <p><strong>Elapsed time:</strong> count up to the next full hour, then whole hours, then the rest. From
                   9:40 AM to 2:15 PM: 20 min to 10:00, 4 h to 2:00, 15 min more → 4 h 35 min = 275 minutes.</p>`,
            },
            {
                h: 'Fast clocks, meeting cycles and units digits',
                html: R`
                <p><strong>Fast and slow clocks.</strong> A clock gains 4 minutes every hour. When does it show the right
                   time again? Its hands must get a full 12 hours = 720 minutes ahead: \(720\div4=180\) hours, which is
                   \(180\div24=7.5\) days.</p>
                <p><strong>Two cycles at once.</strong> Ana swims every 4 days, Ben every 6 days. They both swim today, a
                   Monday. They swim together every LCM(4, 6) = 12 days, and it is Monday every 7 days, so both happen
                   together after LCM(12, 7) = <strong>84</strong> days.</p>
                <p><strong>Units digits cycle too.</strong> The units digits of \(2, 2^2, 2^3, 2^4, 2^5, \dots\) are
                   2, 4, 8, 6, 2, 4, 8, 6, … — a cycle of 4. For \(7^{2026}\): the units digits of powers of 7 are
                   7, 9, 3, 1, …, and \(2026=4\times506+2\), so the units digit is the 2nd one: <strong>9</strong>.</p>
                <table>
                    <tr><th>Base ends in</th><td>0, 1, 5, 6</td><td>4</td><td>9</td><td>2</td><td>3</td><td>7</td><td>8</td></tr>
                    <tr><th>Units cycle</th><td>never changes</td><td>4, 6</td><td>9, 1</td><td>2, 4, 8, 6</td><td>3, 9, 7, 1</td><td>7, 9, 3, 1</td><td>8, 4, 2, 6</td></tr>
                </table>`,
            },
        ],

        summary: [
            { topic: 'Cycles', points: [
                'Divide by the cycle length; the remainder gives the position.',
                'Remainder 0 means the LAST item of the cycle.',
                'Count items: full cycles × items per cycle, plus the extra part.',
            ] },
            { topic: 'Calendars', points: [
                'Days of the week: only the remainder after ÷7 matters.',
                'Day 1 to day N is N − 1 days later.',
                R`In \(7q+r\) days each weekday appears \(q\) or \(q+1\) times.`,
                'Same date next year: 1 day later (2 if a February 29 is passed).',
            ] },
            { topic: 'Clocks', points: [
                '12-hour clock: throw away multiples of 12 hours; with AM/PM, of 24 hours.',
                'A clock that gains g minutes per hour is right again after 720 ÷ g hours.',
            ] },
        ],

        examples: [
            {
                title: '19 hours and 247 hours later',
                q: 'A 12-hour clock shows 4:50. What time will it show 19 hours later? And 247 hours later?',
                fig: F.row(clockFig(4 * 60 + 50)),
                steps: [
                    R`Every 12 hours the clock is back where it started, so divide by 12.`,
                    R`\(19=12\times1+7\): move 7 hours. 4:50 → 11:50.`,
                    R`\(247=12\times20+7\): move 7 hours too. 4:50 → 11:50.`,
                ],
                answer: '11:50 both times',
            },
            {
                title: '100 days from Thursday',
                q: 'Today is Thursday. What day of the week will it be 100 days from today?',
                steps: [
                    R`\(100=7\times14+2\).`,
                    R`14 full weeks bring us back to Thursday.`,
                    R`2 more days: Friday, Saturday.`,
                ],
                answer: 'Saturday',
            },
            {
                title: 'Most and fewest Fridays',
                q: 'What is the greatest number of Fridays that can occur in 12 consecutive days? What is the least number of Fridays in 52 consecutive days?',
                steps: [
                    R`\(12=7+5\): one full week (1 Friday) plus 5 extra days, which can include a Friday. Greatest: 2.`,
                    R`\(52=7\times7+3\): seven full weeks give 7 Fridays; the 3 extra days can avoid Friday. Least: 7.`,
                ],
                answer: '2 and 7',
            },
            {
                title: 'From March to June',
                q: 'In a certain year, March 5 is a Friday. What day of the week is June 20 of the same year?',
                fig: F.row(monthFig('March', 1, 31, [5])),
                steps: [
                    R`March 5 → April 5: 31 days. April 5 → May 5: 30 days. May 5 → June 5: 31 days. June 5 → June 20: 15 days.`,
                    R`Total: \(31+30+31+15=107\) days.`,
                    R`\(107=7\times15+2\): two days after Friday.`,
                ],
                answer: 'Sunday',
            },
            {
                title: 'The 100th letter',
                q: 'The word OLYMPIAD is written over and over: OLYMPIADOLYMPIAD… What is the 100th letter? How many Ys are among the first 100 letters?',
                steps: [
                    R`The cycle has 8 letters. \(100=8\times12+4\).`,
                    R`After 12 full words, 4 more letters: O, L, Y, M. The 100th letter is M.`,
                    R`Each word has one Y: 12 Ys, plus one more in "OLYM": 13.`,
                ],
                answer: 'M; 13 Ys',
            },
            {
                title: 'A units digit',
                q: R`What is the units digit of \(7^{2026}\)?`,
                steps: [
                    R`Units digits of \(7^1, 7^2, 7^3, 7^4, 7^5\): 7, 9, 3, 1, 7 — a cycle of 4 (only the last digit matters: \(9\times7=63\), \(3\times7=21\), \(1\times7=7\)).`,
                    R`\(2026=4\times506+2\): the 2nd digit of the cycle.`,
                ],
                answer: '9',
            },
        ],

        practice: [
            {
                id: 'day-after', name: 'Days from today', level: 1,
                gen(rng) {
                    const d0 = rng.int(0, 6), N = rng.int(9, 80), who = rng.pick(NAMES);
                    const ago = rng.bool(0.3);
                    const d = mod(d0 + (ago ? -N : N), 7);
                    const q = ago ? rng.pick([
                        `Today is ${DAYS[d0]}. What day of the week was it ${N} days ago?`,
                        `${who} finished a book today, a ${DAYS[d0]}. ${who} started it ${N} days ago. On what day of the week did ${who} start?`,
                    ]) : rng.pick([
                        `Today is ${DAYS[d0]}. What day of the week will it be ${N} days from today?`,
                        `It is ${DAYS[d0]}. ${who}'s birthday is in ${N} days. On what day of the week is the birthday?`,
                        `A seed is planted on a ${DAYS[d0]} and sprouts exactly ${N} days later. On what day of the week does it sprout?`,
                        `A library book is borrowed on a ${DAYS[d0]} and is due ${N} days later. On what day of the week is it due?`,
                    ]);
                    return mk(q, dayAns(d), R`${div7(N)}. The ${Math.floor(N / 7)} full weeks change nothing; ${mv(N, ago ? 'before' : 'after', DAYS[d0])} is ${DAYS[d]}.`,
                        { type: 'shift', d0, N: ago ? -N : N });
                },
            },
            {
                id: 'hours-later', name: 'Hours later', level: 1,
                gen(rng) {
                    for (;;) {
                        const t0 = rng.int(1, 23) * 60 + rng.pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), H = rng.int(3, 20);
                        const t = t0 + H * 60;
                        if (noonish(t) || noonish(t0)) continue;
                        const q = rng.pick([
                            `It is ${fmt(t0)}. What time will it be ${H} hours from now? (Include AM or PM)`,
                            `A train leaves at ${fmt(t0)} and the trip takes ${H} hours. At what time does it arrive? (Include AM or PM)`,
                            `${rng.pick(NAMES)} puts a slow cooker on at ${fmt(t0)}. The food needs ${H} hours. At what time is it ready? (Include AM or PM)`,
                        ]);
                        return mk(q, timeAns(t), H >= 12
                            ? `12 hours later is ${fmt(t0 + 720)}; ${H - 12} more hours give ${fmt(t)}.`
                            : `Count ${H} hours forward from ${fmt(t0)}${Math.floor(mod(t0, 1440) / 720) !== Math.floor(mod(t, 1440) / 720) ? ' — passing 12 o\'clock switches AM and PM' : ''}: ${fmt(t)}.`,
                        { type: 'time', t0, add: H * 60 }, clockFig(t0, 100));
                    }
                },
            },
            {
                id: 'pattern-nth', name: 'The Nth item of a pattern', level: 1,
                gen(rng) {
                    const N = rng.int(20, 160);
                    if (rng.bool(0.6)) {
                        const w = rng.pick(Ccycle), k = w.length, r = N % k, L = w[(r || k) - 1];
                        return mk(`The word ${w} is written over and over: ${w}${w}${w.slice(0, 3)}… What is the ${ord(N)} letter?`,
                            CA.text(L, [L]), R`The cycle has ${k} letters. \(${N}=${k}\times${Math.floor(N / k)}+${r}\). ${r ? `The ${ord(r)} letter of ${w} is ${L}.` : `Remainder 0 means the last letter: ${L}.`}`,
                            { type: 'nth', cyc: w.split(''), N });
                    }
                    const c = rng.pick(COLORS), k = c.length, r = N % k, L = c[(r || k) - 1];
                    const thing = rng.pick(['beads on a string', 'tiles in a row', 'flags on a line', 'lights on a string']);
                    return mk(`${thing.replace(/^./, s => s.toUpperCase())} repeat the colors ${c.join(', ')}, ${c.join(', ')}, … in this order. What color is the ${ord(N)} one?`,
                        CA.text(L, [L]), R`The pattern has ${k} colors. \(${N}=${k}\times${Math.floor(N / k)}+${r}\). ${r ? `Position ${r} in the pattern is ${L}.` : `Remainder 0 means the last color: ${L}.`}`,
                        { type: 'nth', cyc: c, N });
                },
            },
            {
                id: 'elapsed', name: 'How long did it take?', level: 1,
                gen(rng) {
                    for (;;) {
                        // each story with a sensible length, in 5-minute steps
                        const [a, b, lo, hi] = rng.pick([['A movie starts at', 'and ends at', 16, 40], ['A train leaves at', 'and arrives at', 7, 60], ['A soccer tournament starts at', 'and ends at', 24, 60],
                            ['A cake goes into the oven at', 'and comes out at', 5, 18], ['A hike begins at', 'and finishes at', 12, 60]]);
                        const t0 = rng.int(6 * 12, 19 * 12) * 5, D = rng.int(lo, hi) * 5;
                        const t1 = t0 + D;
                        if (t1 >= 23 * 60 || D % 60 === 0 || noonish(t1) || noonish(t0)) continue;
                        const next = Math.ceil(t0 / 60) * 60;
                        return mk(`${a} ${fmt(t0)} ${b} ${fmt(t1)} the same day. How many minutes is that?`, CA.num(D, 'minutes'),
                            next >= t1 || next === t0 ? `From ${fmt(t0)} to ${fmt(t1)} is ${hmText(D)} = ${D} minutes.`
                                : `${fmt(t0)} → ${fmt(next)}: ${next - t0} min. ${fmt(next)} → ${fmt(t1)}: ${hmText(t1 - next)}. Total ${hmText(D)} = ${D} minutes.`,
                            { type: 'elapsed', t0, t1 });
                    }
                },
            },
            {
                id: 'same-month', name: 'Dates in the same month', level: 1,
                gen(rng) {
                    for (;;) {
                        const mo = rng.int(0, 11), len = MLEN[mo], a = rng.int(1, len), d0 = rng.int(0, 6);
                        if (rng.bool(0.65)) {
                            const b = rng.int(1, len);
                            if (Math.abs(a - b) < 5) continue;
                            const diff = b - a, d = mod(d0 + diff, 7);
                            return mk(`${MONTHS[mo]} ${a} is a ${DAYS[d0]}. What day of the week is ${MONTHS[mo]} ${b} of the same year?`, dayAns(d),
                                R`${MONTHS[mo]} ${b} is ${Math.abs(diff)} days ${diff > 0 ? 'after' : 'before'} ${MONTHS[mo]} ${a}. \(${Math.abs(diff)}=7\times${Math.floor(Math.abs(diff) / 7)}+${Math.abs(diff) % 7}\), so ${mv(Math.abs(diff), diff > 0 ? 'after' : 'before', DAYS[d0])}: ${DAYS[d]}.`,
                                { type: 'sameMonth', a, b, d0 });
                        }
                        const w = rng.int(0, 6), first = mod(a + (w - d0), 7) || 7;          // first date that is weekday w
                        const all = []; for (let x = first; x <= len; x += 7) all.push(x);
                        const which = rng.pick(['last', 'first', 'third', 'second']);
                        const ans = which === 'last' ? all[all.length - 1] : all[['first', 'second', 'third'].indexOf(which)];
                        if (all.includes(a)) continue;
                        return mk(`${MONTHS[mo]} ${a} is a ${DAYS[d0]}. ${MONTHS[mo]} has ${len} days. What is the date of the ${which} ${DAYS[w]} in ${MONTHS[mo]}?`, CA.num(ans),
                            R`Dates 7 apart are the same weekday. ${DAYS[w]} is ${mod(w - d0, 7)} days after ${DAYS[d0]}, so ${MONTHS[mo]} ${a + mod(w - d0, 7) <= len ? a + mod(w - d0, 7) : a + mod(w - d0, 7) - 7} is a ${DAYS[w]}. The ${DAYS[w]}s are ${all.join(', ')}: the ${which} is ${ans}.`,
                            { type: 'nthWeekday', a, d0, w, len, which });
                    }
                },
            },
            {
                id: 'day-far', name: 'Far into the calendar', level: 2,
                gen(rng) {
                    const d0 = rng.int(0, 6), N = rng.int(100, 1000);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return mk(`Today is ${DAYS[d0]}. What day of the week will it be ${N} days from today?`, dayAns(mod(d0 + N, 7)),
                        R`${div7(N)}. ${mv(N, 'after', DAYS[d0])} is ${DAYS[mod(d0 + N, 7)]}.`, { type: 'shift', d0, N, topic: 'day-far0' });
                    if (kind === 1) return mk(`Today is ${DAYS[d0]}. What day of the week was it ${N} days ago?`, dayAns(mod(d0 - N, 7)),
                        R`${div7(N)}. ${mv(N, 'before', DAYS[d0])} is ${DAYS[mod(d0 - N, 7)]}.`, { type: 'shift', d0, N: -N, topic: 'day-far1' });
                    const M = rng.int(60, 365), [what, unit] = rng.pick([['school year', 'school'], ['space mission', 'mission'], ['summer camp', 'camp'], ['reading challenge', 'challenge']]);
                    if (kind === 2) return mk(`Day 1 of a ${M}-day ${what} is a ${DAYS[d0]}. On what day of the week is the last day, day ${M}?`, dayAns(mod(d0 + M - 1, 7)),
                        R`Day ${M} is ${M - 1} days after day 1. ${div7(M - 1)}, so ${mv((M - 1), 'after', DAYS[d0])}: ${DAYS[mod(d0 + M - 1, 7)]}.`, { type: 'shift', d0, N: M - 1, topic: 'day-far2' });
                    const H = rng.int(30, 300) * 24;
                    return mk(`It is ${DAYS[d0]} at noon. What day of the week will it be ${H} hours from now?`, dayAns(mod(d0 + H / 24, 7)),
                        R`\(${H}\div24=${H / 24}\) days. ${div7(H / 24)}, so ${mv(H / 24, 'after', DAYS[d0])}: ${DAYS[mod(d0 + H / 24, 7)]}.`, { type: 'shift', d0, N: H / 24, topic: 'day-far3' });
                },
            },
            {
                id: 'clock-long', name: 'Many hours later', level: 2,
                gen(rng) {
                    for (;;) {
                        const t0 = rng.int(1, 23) * 60 + rng.int(0, 11) * 5;
                        const kind = rng.int(0, 2);
                        if (noonish(t0)) continue;
                        if (kind === 0) {
                            const H = rng.int(13, 400);
                            const t = t0 + H * 60;
                            if (H % 12 === 0) continue;
                            return mk(`A 12-hour clock shows ${hm12(t0)}. What time will it show ${H} hours later?`, clockAns(t),
                                R`Every 12 hours the clock returns to the same time. \(${H}=12\times${Math.floor(H / 12)}+${H % 12}\). ${H % 12} hours after ${hm12(t0)} is ${hm12(t)}.`,
                                { type: 'clock12', t0, add: H * 60, topic: 'clock-long0' });
                        }
                        if (kind === 1) {
                            const H = rng.int(25, 150), M = rng.int(1, 11) * 5, t = t0 + H * 60 + M;
                            if (noonish(t)) continue;
                            return mk(`It is ${fmt(t0)}. What time will it be ${H} hours and ${M} minutes from now? (Include AM or PM)`, timeAns(t),
                                R`\(${H}=24\times${Math.floor(H / 24)}+${H % 24}\): whole days do not change the time. ${H % 24} h ${M} min after ${fmt(t0)} is ${fmt(t)}.`,
                                { type: 'time', t0, add: H * 60 + M, topic: 'clock-long1' });
                        }
                        const M = rng.int(130, 2000), t = t0 + M;
                        if (noonish(t) || M % 60 === 0) continue;
                        return mk(`It is ${fmt(t0)}. What time will it be ${M} minutes from now? (Include AM or PM)`, timeAns(t),
                            R`\(${M}\div60=${Math.floor(M / 60)}\) h ${M % 60} min${M >= 1440 ? R`; drop 24 h, leaving ${Math.floor(M / 60) - 24} h ${M % 60} min` : ''}. From ${fmt(t0)} that is ${fmt(t)}.`,
                            { type: 'time', t0, add: M, topic: 'clock-long2' });
                    }
                },
            },
            {
                id: 'most-fewest', name: 'Most and fewest Mondays', level: 2,
                gen(rng) {
                    const w = rng.int(0, 6), most = rng.bool();
                    const kind = rng.int(0, 3);
                    let N, intro;
                    if (kind === 0) { N = rng.int(10, 200); if (N === 10 || N === 45) N += 2; intro = `in ${N} consecutive days`; }
                    else if (kind === 1) { N = rng.pick([28, 29, 30, 31]); intro = `in a month with ${N} days`; }
                    else if (kind === 2) { N = rng.pick([365, 366]); intro = N === 365 ? 'in a year that is not a leap year (365 days)' : 'in a leap year (366 days)'; }
                    else { const wk = rng.int(3, 30), extra = rng.int(1, 6); N = 7 * wk + extra; intro = `in ${wk} weeks and ${extra} day${extra > 1 ? 's' : ''} in a row`; }
                    const q = Math.floor(N / 7), r = N % 7, ans = most && r ? q + 1 : q;
                    return mk(`What is the ${most ? 'greatest' : 'least'} number of ${DAYS[w]}s that can occur ${intro}?`, CA.num(ans),
                        R`${div7(N)}. ${q} full weeks give ${q} ${DAYS[w]}s. ${r === 0 ? 'There are no extra days.' : most ? `The ${r} extra day${r > 1 ? 's' : ''} can include a ${DAYS[w]}: ${q}+1.` : `The ${r} extra day${r > 1 ? 's' : ''} can miss ${DAYS[w]}.`}`,
                        { type: 'mostFewest', N, most, topic: `most-fewest${kind}` });
                },
            },
            {
                id: 'month-count', name: 'Weekdays in a month', level: 2,
                gen(rng) {
                    const mo = rng.int(0, 11), len = MLEN[mo], d0 = rng.int(0, 6), kind = rng.int(0, 4);
                    if (kind === 3) {
                        // Three of one weekday on even dates forces that weekday onto the 2nd, 16th and 30th.
                        const w = rng.int(0, 6);
                        let k; do k = rng.int(1, 30); while (k % 7 === 2);     // the month has at least 30 days
                        const ans = mod(w + k - 2, 7);
                        return mk(`In a certain month, three ${DAYS[w]}s fell on even-numbered dates. What day of the week was the ${ord(k)} of that month?`, dayAns(ans),
                            R`${DAYS[w]}s are 7 days apart, so their dates switch odd, even, odd, … Three even ones need five ${DAYS[w]}s, even–odd–even–odd–even, and the first must be the 2nd (the 4th would push the fifth to the 32nd): 2, 9, 16, 23, 30. The ${ord(k)} is ${Math.abs(k - 2)} day${Math.abs(k - 2) === 1 ? '' : 's'} ${k > 2 ? 'after' : 'before'} the 2nd, so ${mv(Math.abs(k - 2), k > 2 ? 'after' : 'before', DAYS[w])}: ${DAYS[ans]}.`,
                            { type: 'evenThree', w, k, topic: 'month-count0' });
                    }
                    if (kind === 4) {
                        // The dates of all the Xs in a month add up to S: four Xs from f, or five Xs from f.
                        const w = rng.int(0, 6), c = rng.bool(0.45) ? 5 : 4, f = c === 5 ? rng.int(1, 3) : rng.int(4, 7);
                        const dates = Array.from({ length: c }, (_, i) => f + 7 * i), S = dates.reduce((x, y) => x + y, 0);
                        const base = R`Call the date of the first ${DAYS[w]} \(f\). The ${c} dates are \(f, f+7, \dots, f+${7 * (c - 1)}\), which add up to \(${c}f+${S - c * f}=${S}\). So \(${c}f=${c * f}\) and the first ${DAYS[w]} is the ${ord(f)}: ${dates.join(', ')}.`;
                        if (rng.bool()) return mk(`In a certain month there are exactly ${c === 5 ? 'five' : 'four'} ${DAYS[w]}s, and their dates add up to ${S}. What is the date of the last ${DAYS[w]} of that month?`,
                            CA.num(dates[c - 1]), `${base} The last is the ${ord(dates[c - 1])}.`, { type: 'sumDates', w, c, S, ask: 'last', topic: 'month-count1' });
                        let k; do k = rng.int(1, 31); while (mod(k - f, 7) === 0 || k > (c === 4 ? 28 : f + 28));     // a date the month surely has
                        const ans = mod(w + k - f, 7);
                        return mk(`In a certain month there are exactly ${c === 5 ? 'five' : 'four'} ${DAYS[w]}s, and their dates add up to ${S}. What day of the week is the ${ord(k)} of that month?`,
                            dayAns(ans), `${base} The ${ord(k)} is ${Math.abs(k - f)} day${Math.abs(k - f) === 1 ? '' : 's'} ${k > f ? 'after' : 'before'} the ${ord(f)}, so it is ${DAYS[ans]}.`, { type: 'sumDates', w, c, S, ask: k, topic: 'month-count2' });
                    }
                    if (kind === 0) {
                        const w = rng.int(0, 6), first = mod(w - d0, 7) + 1, cnt = Math.floor((len - first) / 7) + 1;
                        return mk(`${MONTHS[mo]} 1 is a ${DAYS[d0]} (${MONTHS[mo]} has ${len} days). How many ${DAYS[w]}s are in ${MONTHS[mo]}?`, CA.num(cnt),
                            R`The first ${DAYS[w]} is ${MONTHS[mo]} ${first}. Then every 7 days: ${Array.from({ length: cnt }, (_, i) => first + 7 * i).join(', ')}. That is ${cnt}.`,
                            { type: 'monthCount', d0, len, w, topic: 'month-count3' });
                    }
                    if (kind === 1) {
                        const end = mod(d0 + len - 1, 7);
                        return mk(`${MONTHS[mo]} 1 is a ${DAYS[d0]}. On what day of the week is ${MONTHS[mo]} ${len}, the last day of the month?`, dayAns(end),
                            R`${MONTHS[mo]} ${len} is ${len - 1} days after ${MONTHS[mo]} 1. ${div7(len - 1)}: ${mv(len - 1, 'after', DAYS[d0])} is ${DAYS[end]}.`,
                            { type: 'shift', d0, N: len - 1, topic: 'month-count4' });
                    }
                    const L2 = rng.pick([30, 31]), names = L2 === 31 ? ['January', 'March', 'May', 'July', 'August', 'October', 'December'] : ['April', 'June', 'September', 'November'];
                    const nm = rng.pick(names), five = Array.from({ length: L2 - 28 }, (_, i) => DAYS[mod(d0 + i, 7)]);
                    return mk(`One year, ${nm} had five ${list(five.map(s => s + 's'))}, and only four of every other day of the week. On what day of the week was ${nm} 1?`, dayAns(d0),
                        R`${nm} has ${L2} days = 4 weeks + ${L2 - 28} days. The ${L2 - 28} extra days (the 29th${L2 === 31 ? ', 30th and 31st' : ' and 30th'}) are the same weekdays as the 1st${L2 === 31 ? ', 2nd and 3rd' : ' and 2nd'}. So the 1st is the first of the run: ${DAYS[d0]}.`,
                        { type: 'five', len: L2, five: Array.from({ length: L2 - 28 }, (_, i) => mod(d0 + i, 7)) });
                },
            },
            {
                id: 'date-across', name: 'From one month to another', level: 2,
                gen(rng) {
                    for (;;) {
                        const m1 = rng.int(0, 10), m2 = rng.int(m1 + 1, 11), a = rng.int(1, MLEN[m1]), b = rng.int(1, MLEN[m2]), d0 = rng.int(0, 6);
                        if (m2 - m1 > 5) continue;
                        const diff = dayOfYear(m2, b) - dayOfYear(m1, a), d = mod(d0 + diff, 7);
                        const steps = [];
                        let cur = a, mo = m1;
                        steps.push(`${MONTHS[m1]} ${a} → ${MONTHS[m1]} ${MLEN[m1]}: ${MLEN[m1] - a}`);
                        for (mo = m1 + 1; mo < m2; mo++) steps.push(`${MONTHS[mo]}: ${MLEN[mo]}`);
                        steps.push(`${MONTHS[m2]} 1 → ${b}: ${b}`);
                        void cur;
                        const back = rng.bool(0.3);
                        if (back) return mk(`In a year that is not a leap year, ${MONTHS[m2]} ${b} is a ${DAYS[mod(d0 + diff, 7)]}. What day of the week was ${MONTHS[m1]} ${a} of the same year?`, dayAns(d0),
                            R`Days from ${MONTHS[m1]} ${a} to ${MONTHS[m2]} ${b}: ${steps.join('; ')} → ${diff} days. ${div7(diff)}, so ${DAYS[d0]} is ${mv(diff, 'before', DAYS[d])}.`,
                            { type: 'across', m1, a, m2, b, d0: d, back: true });
                        return mk(`In a year that is not a leap year, ${MONTHS[m1]} ${a} is a ${DAYS[d0]}. What day of the week is ${MONTHS[m2]} ${b} of the same year?`, dayAns(d),
                            R`Days from ${MONTHS[m1]} ${a} to ${MONTHS[m2]} ${b}: ${steps.join('; ')} → ${diff} days. ${div7(diff)}, so ${mv(diff, 'after', DAYS[d0])}: ${DAYS[d]}.`,
                            { type: 'across', m1, a, m2, b, d0 });
                    }
                },
            },
            {
                id: 'pattern-count', name: 'Counting in a repeating pattern', level: 2,
                gen(rng) {
                    const N = rng.int(40, 250);
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const w = rng.pick(Ccycle), letters = [...new Set(w.split(''))], L = rng.pick(letters);
                        const per = w.split('').filter(x => x === L).length, q = Math.floor(N / w.length), r = N % w.length;
                        const extra = w.slice(0, r).split('').filter(x => x === L).length;
                        return mk(`The word ${w} is written over and over: ${w}${w}${w.slice(0, 3)}… How many times does the letter ${L} appear among the first ${N} letters?`,
                            CA.num(q * per + extra), R`\(${N}=${w.length}\times${q}+${r}\). ${q} full words with ${per} ${L}${per > 1 ? 's' : ''} each give ${q * per}; the extra "${w.slice(0, r)}" has ${extra}. Total ${q * per + extra}.`,
                            { type: 'count', cyc: w.split(''), N, item: L, topic: 'pattern-count0' });
                    }
                    if (kind === 1) {
                        const c = rng.pick(COLORS), L = rng.pick([...new Set(c)]);
                        const per = c.filter(x => x === L).length, k = c.length, q = Math.floor(N / k), r = N % k, extra = c.slice(0, r).filter(x => x === L).length;
                        return mk(`Beads are strung in the repeating pattern ${c.join(', ')}, ${c.join(', ')}, … How many of the first ${N} beads are ${L}?`,
                            CA.num(q * per + extra), R`\(${N}=${k}\times${q}+${r}\). ${q} full patterns with ${per} ${L} each give ${q * per}; the first ${r} bead${r === 1 ? '' : 's'} of the next pattern add ${extra}. Total ${q * per + extra}.`,
                            { type: 'count', cyc: c, N, item: L, topic: 'pattern-count1' });
                    }
                    const k = rng.int(3, 6), cyc = Array.from({ length: k }, (_, i) => i + 1);
                    const q = Math.floor(N / k), r = N % k, sum = q * k * (k + 1) / 2 + r * (r + 1) / 2;
                    return mk(`The numbers ${cyc.join(', ')} repeat in a list: ${cyc.join(', ')}, ${cyc.join(', ')}, … What is the sum of the first ${N} numbers in the list?`,
                        CA.num(sum), R`\(${N}=${k}\times${q}+${r}\). Each block sums to ${k * (k + 1) / 2}: \(${q}\times${k * (k + 1) / 2}=${q * k * (k + 1) / 2}\). The extra ${r} number${r === 1 ? '' : 's'} add ${r * (r + 1) / 2}. Total ${sum}.`,
                        { type: 'sum', cyc, N, topic: 'pattern-count2' });
                },
            },
            {
                id: 'units-digit', name: 'Units digits of powers', level: 3,
                gen(rng) {
                    const cycOf = a => { const c = []; let u = a % 10; while (!c.includes(u)) { c.push(u); u = (u * a) % 10; } return c; };
                    const ud = (a, n) => { const c = cycOf(a); return c[(n - 1) % c.length]; };
                    const show = (a, n) => { const c = cycOf(a), r = n % c.length; return R`Powers of ${a} end in ${c.join(', ')}, … (cycle of ${c.length}). \(${n}=${c.length}\times${Math.floor(n / c.length)}+${r}\) → ${r ? `the ${ord(r)}` : 'the last'} one: ${ud(a, n)}.`; };
                    const kind = rng.int(0, 2);
                    const a = rng.pick([2, 3, 4, 7, 8, 9, 12, 13, 17, 18, 19]), n = rng.int(20, 2030);
                    if (kind === 0) return mk(R`What is the units digit of \(${a}^{${n}}\)?`, CA.num(ud(a, n)), show(a, n), { type: 'ud', terms: [[a, n]], op: '+' });
                    let b, k;
                    do { b = rng.pick([2, 3, 4, 7, 8, 9]); k = rng.int(10, 999); } while (b === a % 10);
                    const op = kind === 1 ? '+' : R`\times`, ua = ud(a, n), ub = ud(b, k), ans = kind === 1 ? (ua + ub) % 10 : (ua * ub) % 10;
                    return mk(R`What is the units digit of \(${a}^{${n}}${op}${b}^{${k}}\)?`, CA.num(ans),
                        R`${show(a, n)} ${show(b, k)} ${kind === 1 ? R`\(${ua}+${ub}=${ua + ub}\)` : R`\(${ua}\times${ub}=${ua * ub}\)`}, units digit ${ans}.`,
                        { type: 'ud', terms: [[a, n], [b, k]], op: kind === 1 ? '+' : '*' });
                },
            },
            {
                id: 'year-shift', name: 'Same date, another year', level: 3,
                gen(rng) {
                    const wd = (y, mo, d) => new Date(Date.UTC(y, mo, d)).getUTCDay();
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        for (;;) {
                            const y = rng.int(2025, 2040), k = rng.int(2, 9), mo = rng.int(0, 11), d = rng.int(1, MLEN[mo]);
                            const leaps = [];
                            for (let i = 0; i < k; i++) { const ly = mo <= 1 ? y + i : y + i + 1; if (isLeap(ly)) leaps.push(`February 29, ${ly}`); }
                            const shift = k + leaps.length, d0 = wd(y, mo, d), d1 = mod(d0 + shift, 7);
                            return mk(`${MONTHS[mo]} ${d}, ${y} is a ${DAYS[d0]}. What day of the week is ${MONTHS[mo]} ${d}, ${y + k}?`, dayAns(d1),
                                R`Each year moves the date 1 weekday (\(365=7\times52+1\)), and each February 29 passed adds 1 more. ${k} years${leaps.length ? `, and the leap day${leaps.length > 1 ? 's' : ''} ${leaps.join(' and ')}` : ', with no February 29 passed'}: ${shift} days. ${mv(shift, 'after', DAYS[d0])}: ${DAYS[d1]}.`,
                                { type: 'real', y0: y, y1: y + k, mo, d, topic: 'year-shift0' });
                        }
                    }
                    if (kind === 1) {
                        const leap = rng.bool(), d0 = rng.int(0, 6), len = leap ? 366 : 365;
                        const what = rng.pick(['December 31 of that year', 'January 1 of the next year', 'the 200th day of that year', 'the 100th day of that year', 'the 300th day of that year']);
                        const N = what.startsWith('Dec') ? len - 1 : what.startsWith('Jan') ? len : Number(what.match(/\d+/)[0]) - 1;
                        return mk(`January 1 of a ${leap ? 'leap year (366 days)' : 'year that is not a leap year'} is a ${DAYS[d0]}. What day of the week is ${what}?`, dayAns(mod(d0 + N, 7)),
                            R`That day is ${N} days after January 1. ${div7(N)}, so ${mv(N, 'after', DAYS[d0])}: ${DAYS[mod(d0 + N, 7)]}.`,
                            { type: 'shift', d0, N, topic: 'year-shift1' });
                    }
                    const y = rng.int(2026, 2036), mo = rng.int(2, 11), d = rng.int(1, MLEN[mo]), d0 = wd(y, mo, d);
                    let y1 = y + 1; while (wd(y1, mo, d) !== d0) y1++;
                    const shifts = []; let s = 0;
                    for (let yy = y + 1; yy <= y1; yy++) { s += isLeap(yy) ? 2 : 1; shifts.push(`${yy}: +${isLeap(yy) ? 2 : 1} (total ${s})`); }
                    return mk(`${MONTHS[mo]} ${d}, ${y} is a ${DAYS[d0]}. In what year will ${MONTHS[mo]} ${d} next fall on a ${DAYS[d0]}?`, CA.num(y1),
                        R`The date moves 1 weekday each year, or 2 when a February 29 is passed (the new year is a leap year). ${shifts.join(', ')}. The total first lands exactly on a whole number of weeks (${s} days) in ${y1}.`,
                        { type: 'nextYear', y, mo, d, topic: 'year-shift2' });
                },
            },
            {
                id: 'meet-cycle', name: 'Two cycles and the calendar', level: 3,
                gen(rng) {
                    for (;;) {
                        const a = rng.int(2, 10), b = rng.int(a + 1, 12), d0 = rng.int(0, 6), [p, q] = rng.sample(NAMES, 2);
                        if (b % a === 0 || a === 7 || b === 7) continue;
                        const L = CA.lcm(a, b), act = rng.pick([['swims', 'swim'], ['visits the library', 'visit the library'], ['bakes bread', 'bake bread'], ['goes to chess club', 'go to chess club']]);
                        const kind = rng.int(0, 2), intro = `${p} ${act[0]} every ${a} days and ${q} every ${b} days. They both ${act[1]} today, a ${DAYS[d0]}.`;
                        if (kind === 0) {
                            const L7 = CA.lcm(L, 7);
                            return mk(`${intro} In how many days will they next both ${act[1]} on a ${DAYS[d0]}?`, CA.num(L7, 'days'),
                                R`They ${act[1]} together every LCM(${a}, ${b}) = ${L} days. It is ${DAYS[d0]} every 7 days. Both: LCM(${L}, 7) = ${L7} days.`,
                                { type: 'meet7', a, b, topic: 'meet-cycle0' });
                        }
                        if (kind === 1) {
                            if (L % 7 === 0) continue;
                            return mk(`${intro} On what day of the week will they next both ${act[1]} on the same day?`, dayAns(mod(d0 + L, 7)),
                                R`Next together after LCM(${a}, ${b}) = ${L} days. ${div7(L)}, so ${mv(L, 'after', DAYS[d0])}: ${DAYS[mod(d0 + L, 7)]}.`,
                                { type: 'shift', d0, N: L, topic: 'meet-cycle1' });
                        }
                        const N = rng.int(60, 365);
                        if (N < 2 * L) continue;
                        return mk(`${intro} Counting today, on how many of the next ${N} days (today is day 1) will they both ${act[1]}?`, CA.num(Math.floor((N - 1) / L) + 1, 'days'),
                            R`Together every LCM(${a}, ${b}) = ${L} days: day 1, day ${1 + L}, day ${1 + 2 * L}, … The last is day ${1 + Math.floor((N - 1) / L) * L} (since \(${N - 1}\div${L}\) → ${Math.floor((N - 1) / L)}). That is ${Math.floor((N - 1) / L)}+1 = ${Math.floor((N - 1) / L) + 1} days.`,
                            { type: 'meetCount', a, b, N, topic: 'meet-cycle2' });
                    }
                },
            },
            {
                id: 'clock-gain', name: 'Fast and slow clocks', level: 3,
                gen(rng) {
                    for (;;) {
                        const kind = rng.int(0, 2), fast = rng.bool(), word = fast ? 'gains' : 'loses';
                        if (kind === 0) {
                            const g = rng.pick([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 20, 24, 30]), H = 720 / g, days = H % 24 === 0;
                            return mk(`A clock ${word} ${g} minute${g > 1 ? 's' : ''} every hour. It is set to the correct time today. After how many ${days ? 'days' : 'hours'} will it first show the correct time again?`,
                                CA.num(days ? H / 24 : H, days ? 'days' : 'hours'),
                                R`It shows the right time again when it is a full 12 hours = 720 minutes ${fast ? 'ahead' : 'behind'}: \(720\div${g}=${H}\) hours${days ? R` \(=${H}\div24=${H / 24}\) days` : ''}.`,
                                { type: 'gainFull', g, unit: days ? 24 : 1, topic: 'clock-gain0' });
                        }
                        const g = rng.int(1, 6), t0 = rng.int(6, 11) * 60 + rng.pick([0, 0, 15, 30]), H = rng.int(2, 10);
                        const shown = t0 + H * 60 + (fast ? g : -g) * H;
                        if (kind === 1) {
                            if (noonish(shown) || noonish(t0 + H * 60)) continue;
                            return mk(`A clock ${word} ${g} minute${g > 1 ? 's' : ''} every hour. It is set to the correct time at ${fmt(t0)}. What time does the clock show when the correct time is ${fmt(t0 + H * 60)}? (Include AM or PM)`, timeAns(shown),
                                R`${H} hours pass, so the clock is \(${H}\times${g}=${H * g}\) minutes ${fast ? 'fast' : 'slow'}: ${fmt(t0 + H * 60)} ${fast ? '+' : '−'} ${H * g} min = ${fmt(shown)}.`,
                                { type: 'gainShow', g: fast ? g : -g, t0, H, topic: 'clock-gain1' });
                        }
                        if (noonish(t0 + H * 60) || noonish(shown)) continue;
                        return mk(`A clock ${word} ${g} minute${g > 1 ? 's' : ''} every hour. It is set to the correct time at ${fmt(t0)}. Later the clock shows ${fmt(shown)}. What is the correct time then? (Include AM or PM)`, timeAns(t0 + H * 60),
                            R`Each real hour the clock moves ${60 + (fast ? g : -g)} minutes. It has moved ${fmt(t0)} → ${fmt(shown)} = ${H * (60 + (fast ? g : -g))} minutes, so \(${H * (60 + (fast ? g : -g))}\div${60 + (fast ? g : -g)}=${H}\) real hours have passed: ${fmt(t0 + H * 60)}.`,
                            { type: 'gainReal', g: fast ? g : -g, t0, shown, topic: 'clock-gain2' });
                    }
                },
            },
        ],

        assignment: [
            ['day-after', 3], ['hours-later', 3], ['pattern-nth', 3], ['elapsed', 3], ['same-month', 3],
            ['day-far', 4], ['clock-long', 4], ['most-fewest', 4], ['month-count', 4], ['date-across', 4], ['pattern-count', 3],
            ['units-digit', 3], ['year-shift', 3], ['meet-cycle', 3], ['clock-gain', 3],
        ],
    });

    function list(a) { return a.length === 1 ? a[0] : a.length === 2 ? `${a[0]} and ${a[1]}` : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`; }
})();
