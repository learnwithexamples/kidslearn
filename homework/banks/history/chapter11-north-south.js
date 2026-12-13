/* Homework: Chapter 11: North and South Take Different Paths — history/american-history/unit3/chapter11-north-south.html
   Key terms, people, places, dates, causes and effects, order of events, reading and short answers from the chapter. */
(function () {
    'use strict';

    // ── Shared engine for the American History banks (the same code sits in every history bank) ──
    // D (below) holds the chapter's facts; historyBank(D) turns them into the generators.
    //   terms:  [term, definition, topic?, accept?, note?]   key-term ↔ definition
    //   facts:  { k: who|what|where|when, q, s: 'sentence with {}', a, w: [wrong…], d?: 'describes a', n?: short name for a,
    //             t: topic, sol, acc?: [typed answers], nt?: true (no typed answer; the answer is long or hard to spell) }
    //   causes: { c: cause, e: effect, t: topic }            lower-case fragments
    //   events: { t: sort key, y?: 'year label', e: text, topic, noOrder?: true (a range that cannot be ordered against nearby events) }
    //   groups: { label, cats: [names], items: [[item, catIndex, topic, note?]], rev?: 'Which of these is a <b>{cat}</b>?' }
    //   cards:  { t: title, p: paragraph (45–60 words), qs: [{ q, a, w?, acc?, sol, topic }] }
    //   open:   { q, sample, check: [...], topic }
    function historyBank(D) {
        const S = HW.cap;
        const fillIn = (s, a) => s.replace('{}', a);
        const blank = s => s.replace('{}', HW.blank);
        const cut = s => String(s).replace(/\.$/, '');
        const sample = (rng, list, k) => rng.sample(list, Math.min(k, list.length));
        const T = D.terms.map(([term, def, t, acc, note]) => ({ term, def, t: t || term.toLowerCase(), acc: acc || [], note: note || '' }));
        const F = D.facts;
        const FT = F.filter(f => !f.nt);                                  // facts with a typed answer
        const FD = F.filter(f => f.d).filter((f, _, all) => all.filter(x => x.k === f.k).length >= 4);   // describe needs 3 same-kind wrong options
        const C = D.causes;
        const E = D.events.slice().sort((a, b) => a.t - b.t);
        const EO = E.filter(e => !e.noOrder);                             // events a pupil can put in order (no overlapping ranges)
        const yearCount = {};
        for (const e of E) if (e.y) yearCount[e.y] = (yearCount[e.y] || 0) + 1;
        const ED = E.filter(e => e.y && yearCount[e.y] === 1);        // events with one unique year label
        const G = D.groups;
        const GI = G.flatMap(g => g.items.map(([item, ci, topic, note]) => ({ g, item, ci, topic, note })));
        const P = D.cards;
        const when = y => (/^\d/.test(y) ? 'in ' : /^[A-Z][a-z]+ \d{1,2},/.test(y) ? 'on ' : /^[A-Z][a-z]+ \d{4}/.test(y) ? 'in ' : '') + y;   // "in 1776", "on April 19, 1775", "around 1570"
        const typedAns = f => HW.text(f.a, [f.a, ...(f.acc || [])]);
        const falseStatement = (f, rng) => fillIn(f.s, rng.pick(f.w));
        const DESCRIBE_Q = {
            who: a => [`Which statement describes <b>${a}</b>?`, `Which of these fits <b>${a}</b>?`],
            when: a => [`What happened in <b>${a}</b>?`, `Which event belongs to the date <b>${a}</b>?`],
            where: a => [`Which statement fits <b>${a}</b>?`, `Why is <b>${a}</b> mentioned in this chapter?`],
            what: a => [`Which statement is true about <b>${a}</b>?`, `What does the chapter say about <b>${a}</b>?`],
        };

        const practice = [
            {
                id: 'term-def', name: 'Key terms: meaning', level: 1,
                directions: 'Choose the meaning of the key term.',
                gen(rng) {
                    const x = rng.pick(T);
                    const q = rng.pick([`What does <b>${x.term}</b> mean?`, `Which definition matches the key term <b>${x.term}</b>?`, `<b>${x.term}</b> — choose the best meaning.`]);
                    const wrong = sample(rng, T.filter(y => y !== x).map(y => y.def), 3);
                    return { q, topic: x.t, ans: HW.mc(rng, x.def, wrong), sol: x.note || `The other choices define different key terms of this chapter.` };
                },
            },
            {
                id: 'def-term', name: 'Key terms: which term?', level: 1,
                directions: 'Which key term matches the definition?',
                gen(rng) {
                    const x = rng.pick(T);
                    const q = rng.pick([`Which key term means: <i>${x.def}</i>?`, `<i>${x.def}.</i> What is this called?`, `Name the key term: <i>${x.def}</i>.`]);
                    const wrong = sample(rng, T.filter(y => y !== x).map(y => y.term), 3);
                    return { q, topic: x.t, ans: HW.mc(rng, x.term, wrong, { inline: true }), sol: `${x.term} = ${x.def.charAt(0).toLowerCase() + x.def.slice(1)}.` };
                },
            },
            {
                id: 'facts', name: 'Who, what, where, when', level: 1,
                directions: 'Answer from the chapter. Choose the answer, or write it on the line.',
                gen(rng) {
                    const f = rng.pick(F);
                    if (!f.nt && rng.bool(0.4)) return { q: f.q, topic: f.t, ans: typedAns(f), sol: f.sol };
                    return { q: f.q, topic: f.t, ans: HW.mc(rng, f.a, sample(rng, f.w, 3)), sol: f.sol };
                },
            },
            {
                id: 'word-choice', name: 'Complete the sentence', level: 1,
                directions: 'Choose the words that complete the sentence correctly.',
                gen(rng) {
                    const f = rng.pick(F);
                    return { q: blank(f.s), topic: f.t, ans: HW.mc(rng, f.a, sample(rng, f.w, 3)), sol: f.sol };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'True or false? (The key gives the correction for every false statement.)',
                gen(rng) {
                    const f = rng.pick(F);
                    if (rng.bool(0.45)) return { q: fillIn(f.s, f.a), topic: f.t, ans: HW.tf(true), sol: f.sol };
                    const w = rng.pick(f.w);
                    return { q: fillIn(f.s, w), topic: f.t, ans: HW.tf(false), sol: `Correction: ${fillIn(f.s, f.a)}` };
                },
            },
            {
                id: 'fill', name: 'Fill in the blank', level: 2,
                directions: 'Write the missing word or words.',
                gen(rng) {
                    if (rng.bool(0.7)) {
                        const f = rng.pick(FT);
                        return { q: blank(f.s), topic: f.t, ans: typedAns(f), sol: f.sol };
                    }
                    const x = rng.pick(T);
                    return { q: `Write the key term: <i>${x.def}</i> → ${HW.blank}`, topic: x.t, ans: HW.text(x.term, [x.term, ...x.acc]), sol: `${x.term}: ${x.def.charAt(0).toLowerCase() + x.def.slice(1)}.` };
                },
            },
            {
                id: 'cause', name: 'Cause and effect', level: 2,
                directions: 'Match the cause with its effect.',
                gen(rng) {
                    const x = rng.pick(C);
                    const others = C.filter(y => y !== x);
                    if (rng.bool()) return { q: `<b>Cause:</b> ${S(x.c)}.<br>What was the effect?`, topic: x.t, ans: HW.mc(rng, S(x.e), sample(rng, others.map(y => S(y.e)), 3)), sol: `${S(x.c)} → ${x.e}.` };
                    return { q: `<b>Effect:</b> ${S(x.e)}.<br>What caused this?`, topic: x.t, ans: HW.mc(rng, S(x.c), sample(rng, others.map(y => S(y.c)), 3)), sol: `${S(x.c)} → ${x.e}.` };
                },
            },
            {
                id: 'classify', name: 'Which group?', level: 2,
                directions: 'Sort each person, place or thing into the right group.',
                gen(rng) {
                    const x = rng.pick(GI);
                    const g = x.g, cat = g.cats[x.ci];
                    const note = x.note ? ` ${x.note}` : '';
                    if (rng.bool()) {
                        const ans = g.cats.length === 2 ? HW.choice2(cat, g.cats) : HW.mc(rng, cat, g.cats, { keepOrder: true, inline: true });
                        return { q: `<b>${x.item}</b> — which ${g.label}?`, topic: x.topic, ans, sol: `${x.item}: ${cat}.${note}` };
                    }
                    const wrong = sample(rng, [...new Set(g.items.filter(i => i[1] !== x.ci).map(i => i[0]))], 3);
                    const rev = (g.rev || 'Which of these belongs to the <b>{cat}</b> {label}?').replace('{cat}', cat).replace('{label}', g.label);
                    return { q: rev, topic: x.topic, ans: HW.mc(rng, x.item, wrong), sol: `${x.item}: ${cat}.${note}` };
                },
            },
            {
                id: 'describe', name: 'Who or what was it?', level: 2,
                directions: 'Choose the statement that fits the person, place, date or thing.',
                gen(rng) {
                    const f = rng.pick(FD);
                    const pool = FD.filter(x => x !== f && x.k === f.k);
                    const q = rng.pick(DESCRIBE_Q[f.k](f.n || f.a));
                    return { q, topic: f.t, ans: HW.mc(rng, S(f.d), sample(rng, pool.map(x => S(x.d)), 3)), sol: f.sol };
                },
            },
            {
                id: 'dates', name: 'Dates', level: 2,
                directions: 'Match the event and its date.',
                gen(rng) {
                    const x = rng.pick(ED);
                    const others = ED.filter(y => y !== x);
                    if (rng.bool()) return { q: `What happened <b>${when(x.y)}</b>?`, topic: x.topic, ans: HW.mc(rng, x.e, sample(rng, others.map(y => y.e), 3)), sol: `${x.y}: ${x.e}.` };
                    return { q: `When did this happen? <i>${x.e}</i>`, topic: x.topic, ans: HW.mc(rng, x.y, sample(rng, others.map(y => y.y), 3), { inline: true }), sol: `${x.y}: ${x.e}.` };
                },
            },
            {
                id: 'which-true', name: 'Which statement is true?', level: 2,
                directions: 'Only one statement is true. Choose it.',
                gen(rng) {
                    const f = rng.pick(F);
                    const wrong = sample(rng, F.filter(x => x !== f), 3).map(x => falseStatement(x, rng));
                    const q = rng.pick(['Which statement is <b>true</b>?', 'Three of these statements are false. Which one is true?']);
                    return { q, topic: f.t, ans: HW.mc(rng, fillIn(f.s, f.a), wrong), sol: f.sol };
                },
            },
            {
                id: 'order', name: 'Put the events in order', level: 3,
                directions: 'Write the letters of the events in order from earliest to latest (for example: C, A, B).',
                gen(rng) {
                    const picked = sample(rng, EO, rng.int(3, 4));
                    const shown = rng.shuffle(picked);
                    const letters = 'ABCD';
                    const list = shown.map((e, i) => `${letters[i]}) ${e.e}`).join('<br>');
                    const ordered = picked.slice().sort((a, b) => a.t - b.t);
                    return {
                        q: `Put these events in order, earliest first.<br>${list}`,
                        ans: HW.seq(ordered.map(e => letters[shown.indexOf(e)])),
                        sol: ordered.map(e => (e.y ? `${e.y}: ` : '') + cut(e.e)).join(' → ') + '.',
                    };
                },
            },
            {
                id: 'passage', name: 'Reading', level: 3,
                directions: 'Read the passage, then answer the questions.',
                gen(rng) {
                    const [i, j] = rng.sample(P.map((_, k) => k), 2).sort((a, b) => a - b);
                    const A = P[i], B = P[j];
                    const mk = it => ({ q: it.q, topic: it.topic, sol: it.sol, ans: it.w ? HW.mc(rng, it.a, sample(rng, it.w, 3)) : HW.text(it.a, [it.a, ...(it.acc || [])]) });
                    return { title: `${D.short}: ${A.t} · ${B.t}`, passage: `<p>${A.p}</p><p>${B.p}</p>`, items: [...A.qs.map(mk), ...B.qs.map(mk)] };
                },
            },
            {
                id: 'open', name: 'Short answer', level: 3,
                directions: 'Answer in two or three complete sentences.',
                gen(rng) {
                    const r = rng.next();
                    if (r < 0.45) {
                        const o = rng.pick(D.open);
                        return { q: o.q, topic: o.topic, ans: HW.open(o.sample, o.check, { lines: 3 }) };
                    }
                    if (r < 0.75) {
                        const x = rng.pick(T);
                        return { q: `In your own words, explain what <b>${x.term}</b> means. Then give one detail from the chapter about it.`, topic: x.t,
                            ans: HW.open(`${x.term} means: ${x.def.charAt(0).toLowerCase() + x.def.slice(1)}. (Plus one correct detail from the chapter.)`, [`Explains the meaning: ${x.def.charAt(0).toLowerCase() + x.def.slice(1)}`, 'Adds one correct detail from the chapter', 'Complete sentences'], { lines: 3 }) };
                    }
                    const x = rng.pick(C);
                    return { q: `Explain how one of these led to the other: <b>${S(x.c)}</b> and <b>${S(x.e)}</b>. Which was the cause?`, topic: x.t,
                        ans: HW.open(`The cause was that ${x.c}. Because of this, ${x.e}.`, [`Names the cause: ${x.c}`, `Names the effect: ${x.e}`, 'Explains the link in complete sentences'], { lines: 3 }) };
                },
            },
        ];
        const defaultPlan = { 'term-def': 4, 'def-term': 4, facts: 4, 'word-choice': 3, tf: 7, fill: 4, cause: 2, classify: 4, describe: 3, dates: 2, 'which-true': 3, order: 3, passage: 1, open: 3 };
        const plan = { ...defaultPlan, ...(D.plan || {}) };
        const assignment = Object.entries(plan).filter(([, n]) => n > 0);
        const total = assignment.reduce((s, [id, n]) => s + n * (id === 'passage' ? P[0].qs.length + P[1].qs.length : 1), 0);
        if (total !== HW.SIZE) throw new Error(`${D.id}: plan makes ${total} items, needs ${HW.SIZE}`);
        return {
            id: D.id, subject: 'American History', icon: D.icon, title: D.title, page: D.page, color: D.color || '#c0392b',
            reminder: D.reminder, note: `Everything on this sheet comes from ${D.short} of the American History book. Reread the Key Terms and Chapter Summary first.`,
            practice: practice.filter(g => plan[g.id] > 0), assignment,
        };
    }

    const D = {
        id: 'history/chapter11-north-south', title: 'Chapter 11: North and South Take Different Paths', short: 'Chapter 11',
        page: 'history/american-history/unit3/chapter11-north-south.html', icon: '🏭', color: '#2b6cb0',
        reminder: 'The Industrial Revolution moved work from hands at home to machines in factories. Samuel Slater built the first American textile mill (1790); Francis Cabot Lowell put every step of cloth-making under one roof; the Lowell girls, child workers and the first strikes show what factory life was like.',
        terms: [
            ['Industrial Revolution', 'The period in the late 1700s and early 1800s when manufacturing shifted from hand production to machines in factories', 'industrial revolution'],
            ['Factory system', 'A way of manufacturing that gathers workers and machines in one central place, with each worker doing one task', 'factory system'],
            ['Textile', 'Cloth or fabric, especially woven or knitted', 'textile', ['textiles', 'cloth', 'fabric']],
            ['Water power', 'Using the energy of flowing water to turn wheels that run machinery', 'water power', ['waterpower']],
            ['Steam engine', 'A machine that uses steam pressure to produce mechanical power', 'steam engine', ['steam engines', 'steam power']],
            ['Interchangeable parts', 'Identical parts that can be swapped for one another when making or repairing a product', 'interchangeable parts', ['interchangeable part']],
            ['Mass production', 'Making large quantities of standardized products, often with machinery', 'mass production'],
            ['Capital', 'Money or wealth used to invest in a business and make a profit', 'capital'],
            ['Entrepreneur', 'A person who organizes, manages and takes the risks of starting a business', 'entrepreneur', ['entrepreneurs']],
            ['Urbanization', 'The growth of cities as people move from the countryside to urban areas', 'urbanization'],
            ['Labor', 'Work, especially physical work, or the workers who do it', 'labor', ['labour']],
            ['Strike', 'When workers stop working to protest conditions or demand changes', 'strike', ['strikes', 'a strike']],
            ['Labor union', 'An organization of workers formed to protect their rights and interests', 'labor union', ['union', 'unions', 'labor unions']],
            ['Wage', 'Money paid to workers, usually by the hour, day or week', 'wage', ['wages']],
            ['Cotton gin', 'Eli Whitney\'s 1793 machine that cleaned cotton 50 times faster than by hand', 'cotton gin', ['gin']],
            ['Telegraph', 'Samuel Morse\'s 1844 invention that allowed instant communication across long distances', 'telegraph', ['the telegraph']],
            ['Boarding house', 'Company-run home with chaperones and curfews where the Lowell mill girls lived', 'boarding house', ['boarding houses', 'boardinghouse']],
            ['Ten-Hour Movement', 'Workers\' campaign of the 1840s to limit the workday to ten hours', 'ten-hour movement', ['Ten Hour Movement', 'the Ten-Hour Movement']],
        ],
        facts: [
            { k: 'who', q: 'Who built America\'s first successful water-powered textile mill?', s: '{} built America\'s first successful water-powered textile mill in Pawtucket, Rhode Island, in 1790.', a: 'Samuel Slater', w: ['Francis Cabot Lowell', 'Eli Whitney', 'Robert Fulton'], d: 'memorized British machine designs and built America\'s first successful textile mill', t: 'slater', sol: 'Slater memorized the British machine designs and is called the "Father of the American Industrial Revolution."', acc: ['Slater', 'Samuel Slater'] },
            { k: 'who', q: 'Who invented the cotton gin in 1793?', s: '{} invented the cotton gin in 1793, which made cleaning cotton 50 times faster.', a: 'Eli Whitney', w: ['Samuel Morse', 'Robert Fulton', 'Samuel Slater'], d: 'invented the cotton gin and pioneered interchangeable parts', t: 'whitney', sol: 'Eli Whitney invented the cotton gin (1793) and later pioneered interchangeable parts (1798).', acc: ['Whitney', 'Eli Whitney'] },
            { k: 'who', q: 'Whose steamboat, the Clermont, proved that steamboats were practical?', s: '{}\'s steamboat, the Clermont, proved in 1807 that steamboats were practical for river transportation.', a: 'Robert Fulton', w: ['Samuel Morse', 'Eli Whitney', 'Samuel Slater'], d: 'proved steamboats were practical with the Clermont in 1807', t: 'fulton', sol: 'Robert Fulton\'s Clermont (1807) showed that steamboats could carry goods on rivers.', acc: ['Fulton', 'Robert Fulton'] },
            { k: 'who', q: 'Who invented the telegraph in 1844?', s: '{} invented the telegraph in 1844, allowing instant communication across long distances.', a: 'Samuel Morse', w: ['Robert Fulton', 'Eli Whitney', 'Francis Cabot Lowell'], d: 'invented the telegraph, which allowed instant long-distance communication', t: 'morse', sol: 'Samuel Morse\'s telegraph (1844) sent messages instantly over long distances.', acc: ['Morse', 'Samuel Morse', 'Samuel F. B. Morse'] },
            { k: 'who', q: 'Who created a factory that did every step of textile production under one roof?', s: '{} created a factory in Massachusetts that did every step of textile production under one roof.', a: 'Francis Cabot Lowell', w: ['Samuel Slater', 'Sarah G. Bagley', 'Eli Whitney'], d: 'built mills that did every step of cloth-making under one roof and hired young farm women', t: 'lowell', sol: 'Lowell\'s integrated mills took in raw cotton and sent out finished cloth; the town of Lowell was named after him.', acc: ['Lowell', 'Francis Cabot Lowell', 'Francis Lowell'] },
            { k: 'who', q: 'Who founded the Lowell Female Labor Reform Association in 1844?', s: '{} founded the Lowell Female Labor Reform Association in 1844 to fight for a 10-hour workday.', a: 'Sarah G. Bagley', w: ['Francis Cabot Lowell', 'Samuel Slater', 'Samuel Morse'], d: 'mill worker who founded the Lowell Female Labor Reform Association and fought for a 10-hour day', t: 'bagley', sol: 'Sarah G. Bagley was one of America\'s first female labor leaders.', acc: ['Bagley', 'Sarah Bagley', 'Sarah G. Bagley'] },
            { k: 'where', q: 'In which country did the Industrial Revolution begin?', s: 'The Industrial Revolution began in {} in the 1700s.', a: 'Great Britain', w: ['the United States', 'France', 'Germany'], d: 'the country where the Industrial Revolution began in the 1700s', t: 'britain', sol: 'British inventors built the first factory machines, and Britain tried to keep them secret.', acc: ['Great Britain', 'Britain', 'England', 'the United Kingdom'] },
            { k: 'where', q: 'Where did Samuel Slater build his textile mill?', s: 'Samuel Slater built his water-powered textile mill in {}.', a: 'Pawtucket, Rhode Island', w: ['Lowell, Massachusetts', 'Boston, Massachusetts', 'New York City'], d: 'the town where America\'s first successful water-powered textile mill was built', t: 'pawtucket', sol: 'Slater\'s mill in Pawtucket, Rhode Island, used the Blackstone River for power.', acc: ['Pawtucket', 'Pawtucket, Rhode Island', 'Rhode Island', 'Pawtucket Rhode Island'] },
            { k: 'where', q: 'Which river powered Samuel Slater\'s mill?', s: 'Slater\'s mill used water power from the {} to run its spinning machines.', a: 'Blackstone River', n: 'the Blackstone River', w: ['Hudson River', 'Mississippi River', 'Charles River'], d: 'the river that powered Slater\'s spinning machines', t: 'blackstone', sol: 'The Blackstone River in Pawtucket turned the wheels that ran Slater\'s spinning machines.', acc: ['Blackstone', 'Blackstone River', 'the Blackstone River', 'the Blackstone'] },
            { k: 'where', q: 'Which town became a symbol of American industry, with dozens of textile mills?', s: 'The town of {} became a symbol of American industry, with dozens of mills producing millions of yards of cloth.', a: 'Lowell, Massachusetts', w: ['Pawtucket, Rhode Island', 'Philadelphia, Pennsylvania', 'Savannah, Georgia'], d: 'the mill town named after the businessman who built integrated factories there', t: 'lowell town', sol: 'Lowell, Massachusetts, was named after Francis Cabot Lowell and became a major industrial city by the 1830s.', acc: ['Lowell', 'Lowell, Massachusetts', 'Lowell Massachusetts'] },
            { k: 'what', q: 'Where did the Lowell mill girls live?', s: 'The Lowell mill girls lived in company-run {} with chaperones and curfews.', a: 'boarding houses', w: ['hotels in Boston', 'cabins beside the river', 'farmhouses outside town'], t: 'boarding house', sol: 'Company boarding houses with strict rules were meant to protect the young women\'s reputations.', acc: ['boarding houses', 'boarding house', 'company boarding houses', 'boardinghouses'] },
            { k: 'what', q: 'What was the name of the magazine written by the Lowell mill girls?', s: 'The Lowell mill girls wrote stories, poems and essays for their own magazine, the {}.', a: 'Lowell Offering', n: 'the Lowell Offering', w: ['Lowell Gazette', 'Ten-Hour Times', 'Blackstone Review'], d: 'magazine of stories and poems written by the Lowell mill girls', t: 'lowell offering', sol: 'The Lowell Offering showed that factory workers could be educated and cultured.', acc: ['Lowell Offering', 'the Lowell Offering'] },
            { k: 'when', q: 'In what year did Samuel Slater build his mill in Pawtucket?', s: 'Samuel Slater built his water-powered textile mill in Pawtucket in {}.', a: '1790', w: ['1807', '1844', '1834'], d: 'Samuel Slater built America\'s first successful textile mill', t: 'slater-date', sol: 'Slater came to America in 1789 and opened his mill in 1790.', acc: ['1790'] },
            { k: 'when', q: 'In what year did Eli Whitney invent the cotton gin?', s: 'Eli Whitney invented the cotton gin in {}.', a: '1793', w: ['1790', '1807', '1820'], d: 'Eli Whitney invented the cotton gin', t: 'gin-date', sol: 'The cotton gin (1793) made cleaning cotton 50 times faster.', acc: ['1793'] },
            { k: 'when', q: 'In what year did Eli Whitney pioneer interchangeable parts for making guns?', s: 'Eli Whitney pioneered interchangeable parts for manufacturing guns in {}.', a: '1798', w: ['1793', '1836', '1860'], d: 'Eli Whitney pioneered interchangeable parts for making guns', t: 'parts-date', sol: 'Interchangeable parts (1798) made repairs easier and production faster.', acc: ['1798'] },
            { k: 'when', q: 'In what year did Robert Fulton\'s steamboat, the Clermont, prove steamboats were practical?', s: 'Robert Fulton\'s steamboat, the Clermont, proved steamboats were practical in {}.', a: '1807', w: ['1790', '1844', '1798'], d: 'Robert Fulton\'s Clermont proved steamboats were practical', t: 'clermont-date', sol: 'The Clermont (1807) made it easier to ship goods on rivers.', acc: ['1807'] },
            { k: 'when', q: 'In what year did Samuel Morse invent the telegraph?', s: 'Samuel Morse\'s telegraph was invented in {}.', a: '1844', w: ['1807', '1793', '1834'], d: 'Samuel Morse\'s telegraph allowed instant communication', t: 'telegraph-date', sol: 'The telegraph (1844) sent messages instantly across long distances.', acc: ['1844'] },
            { k: 'when', q: 'In what year did 800 Lowell mill girls walk out in the first strike?', s: 'In {}, 800 Lowell mill girls walked out in the first strike, protesting wage cuts.', a: '1834', w: ['1836', '1844', '1790'], d: '800 Lowell mill girls walked out in the first strike', t: 'strike-1834', sol: 'The 1834 strike failed, but it showed that workers could organize.', acc: ['1834'] },
            { k: 'when', q: 'In what year did 1,500 Lowell women strike against wage cuts and higher boarding-house fees?', s: 'In {}, 1,500 Lowell women struck against wage cuts and higher boarding-house fees.', a: '1836', w: ['1834', '1845', '1820'], d: '1,500 Lowell women struck against wage cuts and higher boarding-house fees', t: 'strike-1836', sol: 'The second strike (1836) was also unsuccessful but gained attention.', acc: ['1836'] },
            { k: 'when', q: 'In what year did Sarah G. Bagley testify before the Massachusetts legislature?', s: 'Sarah G. Bagley testified before the Massachusetts legislature in {}.', a: '1845', w: ['1834', '1790', '1860'], d: 'Sarah G. Bagley testified before the Massachusetts legislature', t: 'bagley-date', sol: 'Her 1845 testimony was one of the first times workers\' voices were heard by government officials.', acc: ['1845'] },
            { k: 'what', q: 'How much faster did the cotton gin make cleaning cotton?', s: 'Eli Whitney\'s cotton gin made cleaning cotton {}.', a: '50 times faster', w: ['2 times faster', '10 times faster', '500 times faster'], n: 'the cotton gin', d: 'made cleaning cotton 50 times faster and increased Southern cotton production', t: 'cotton gin', sol: 'The gin cleaned cotton 50 times faster, so Southern cotton production soared.', acc: ['50 times faster', '50 times', 'fifty times faster', 'fifty times', '50x'] },
            { k: 'what', q: 'For making which product did Eli Whitney first use interchangeable parts?', s: 'Eli Whitney pioneered interchangeable parts for manufacturing {}.', a: 'guns', w: ['clocks', 'cloth', 'steamboats'], t: 'interchangeable parts', sol: 'Identical gun parts could be swapped, making repairs easier and production faster.', acc: ['guns', 'rifles', 'muskets', 'firearms', 'a gun'] },
            { k: 'what', q: 'What was the name of Robert Fulton\'s steamboat?', s: 'Robert Fulton\'s steamboat, the {}, proved steamboats were practical for rivers.', a: 'Clermont', w: ['Blackstone', 'Lowell Offering', 'Pawtucket'], n: 'the Clermont', d: 'Robert Fulton\'s steamboat that proved river steam travel was practical', t: 'clermont', sol: 'The Clermont (1807) was Fulton\'s steamboat.', acc: ['Clermont', 'the Clermont'] },
            { k: 'what', q: 'What did steam engines burn to heat water?', s: 'Steam engines burned {} to heat water and make steam.', a: 'coal or wood', w: ['cotton lint', 'whale oil', 'kerosene'], t: 'steam fuel', sol: 'Burning coal or wood boiled water; the steam pressure moved pistons or wheels.', acc: ['coal or wood', 'coal', 'wood', 'wood or coal', 'coal and wood'] },
            { k: 'what', q: 'What was the main limitation of water power?', s: 'A limitation of water power was that {}.', a: 'factories had to be built near rivers and waterfalls', w: ['it was more expensive than steam', 'it could only power steamboats', 'it only worked at night'], t: 'water power', sol: 'Water power tied factories to rivers, which could also freeze in winter or dry up in summer.', nt: true },
            { k: 'what', q: 'How many hours a day did factory workers typically work?', s: 'Factory workers typically worked {} a day, six days a week.', a: '12–14 hours', w: ['6–8 hours', '8–10 hours', '4–5 hours'], t: 'hours', sol: 'Days of 12 to 14 hours, six days a week, added up to over 70 hours a week.', acc: ['12-14 hours', '12 to 14 hours', '12-14', '12 to 14', 'twelve to fourteen hours', '12 or 14 hours', '12 - 14 hours'] },
            { k: 'what', q: 'How much did women in the mills typically earn per week?', s: 'Women in the mills typically earned {} per week.', a: '$2–4', w: ['$20–40', '$50', '$200'], t: 'wages', sol: 'After paying for room and board, that was about $1 a day.', acc: ['$2-4', '$2 to $4', '2-4 dollars', '2 to 4 dollars', '$2-$4', '2-4', 'two to four dollars'] },
            { k: 'what', q: 'How young were some of the children who worked in factories?', s: 'Children as young as {} years old worked in factories.', a: '7 or 8', w: ['3 or 4', '14 or 15', '18 or 19'], t: 'child labor', sol: 'Whole families, including children of 7 or 8, worked in factories.', acc: ['7 or 8', '7', '8', 'seven or eight', '7-8', '7 to 8'] },
            { k: 'what', q: 'By 1820, what share of the workforce in some New England textile mills were children?', s: 'By 1820, children made up {} of the workforce in some New England textile mills.', a: 'nearly half', w: ['about one tenth', 'nearly all', 'about one quarter'], t: 'child labor', sol: 'Children were nearly half the workers in some mills, and this was seen as normal.', acc: ['nearly half', 'half', 'almost half', 'about half', '50%'] },
            { k: 'what', q: 'What length of workday did the Ten-Hour Movement demand?', s: 'The Ten-Hour Movement of the 1840s demanded a {} workday.', a: '10-hour', w: ['14-hour', '6-hour', '12-hour'], t: 'ten-hour movement', sol: 'Workers wanted 10 hours instead of 12 to 14.', acc: ['10-hour', '10 hour', 'ten-hour', 'ten hour', '10 hours', 'ten hours', '10'] },
            { k: 'what', q: 'What organization did Sarah G. Bagley found in 1844?', s: 'In 1844, Sarah G. Bagley founded the {}.', a: 'Lowell Female Labor Reform Association', w: ['Lowell Offering', 'Ten-Hour Club', 'New England Textile Company'], n: 'the Lowell Female Labor Reform Association', d: 'organization founded by Sarah Bagley to fight for a 10-hour day and better conditions', t: 'bagley', sol: 'The association fought for a 10-hour day, better conditions and higher wages.', nt: true },
            { k: 'what', q: 'Why did factory owners prefer to hire children?', s: 'Factory owners preferred children because {}.', a: 'they could pay children less, sometimes half of adult wages', w: ['children worked faster than adults', 'children could read instructions better', 'the law required hiring children'], t: 'child labor', sol: 'Children were paid less, could crawl under machines and were less likely to complain.', nt: true },
            { k: 'what', q: 'Why were factory windows often kept closed?', s: 'Factory windows were often kept closed {}.', a: 'to control humidity for the cotton thread', w: ['to keep out thieves', 'to block the noise of the river', 'because the owners feared fresh air'], t: 'ventilation', sol: 'Damp air kept cotton thread from breaking, but it made rooms hot, stuffy and full of lint.', nt: true },
            { k: 'what', q: 'By 1860, about how many factories did the North have?', s: 'By 1860, the North had {} factories.', a: 'over 100,000', w: ['about 1,000', 'about 10,000', 'over 10 million'], t: '1860', sol: 'By 1860 the North had over 100,000 factories and more than 1 million factory workers.', acc: ['over 100,000', '100,000', 'more than 100,000', '100000', 'over 100000'] },
            { k: 'where', q: 'From which countries did many immigrants come to work in Northern factories?', s: 'Factories attracted immigrants from {} and other countries.', a: 'Ireland and Germany', w: ['China and Japan', 'Mexico and Brazil', 'Egypt and India'], t: 'immigration', sol: 'Factories needed workers, attracting immigrants mainly from Ireland and Germany.', acc: ['Ireland and Germany', 'Germany and Ireland', 'Ireland', 'Germany'] },
            { k: 'what', q: 'Where did Francis Cabot Lowell find workers for his mills?', s: 'Francis Cabot Lowell solved his labor problem by recruiting {}.', a: 'young women from New England farms', w: ['retired sailors from Boston', 'soldiers from the army', 'children from New York orphanages'], t: 'mill girls', sol: 'Thousands of young women, mostly aged 15 to 30, came from farms to work in Lowell.', nt: true },
            { k: 'what', q: 'How old were most of the Lowell mill girls?', s: 'Most Lowell mill girls were between {} years old.', a: '15 and 30', w: ['5 and 10', '40 and 60', '60 and 80'], t: 'mill girls', sol: 'The mill girls were mostly young women aged 15 to 30.', acc: ['15 and 30', '15-30', '15 to 30', 'fifteen and thirty', '15 - 30'] },
            { k: 'what', q: 'How did Samuel Slater bring British factory technology to America?', s: 'Samuel Slater brought factory technology to America by {}.', a: 'memorizing the machine designs and coming secretly', w: ['buying the machines from Britain', 'receiving the plans as a gift from the king', 'inventing the machines himself'], t: 'slater', sol: 'Britain forbade textile workers from leaving, so Slater memorized the designs and left secretly in 1789.', nt: true },
            { k: 'what', q: 'Where could factories be built once they used steam engines?', s: 'Steam engines let factories be built {}.', a: 'anywhere, not just near water', w: ['only near coal mines', 'only in the South', 'only on ships'], t: 'steam engine', sol: 'Steam power freed factories from rivers and could run year-round.', acc: ['anywhere', 'anywhere, not just near water', 'anywhere, not just near rivers', 'away from rivers', 'anywhere not just near water'] },
        ],
        causes: [
            { c: 'Britain forbade textile workers from leaving the country', e: 'Samuel Slater memorized the machine designs and came to America secretly', t: 'slater' },
            { c: 'water power only worked next to rivers and waterfalls', e: 'the steam engine let factories be built anywhere and run all year', t: 'steam engine' },
            { c: 'Eli Whitney\'s cotton gin cleaned cotton 50 times faster', e: 'Southern cotton production soared and Northern textile mills had plenty of cotton', t: 'cotton gin' },
            { c: 'the North had fast rivers, coal, iron, harbors and capital to invest', e: 'the North, not the South, became the center of American industry', t: 'why north' },
            { c: 'Francis Cabot Lowell could not find enough workers for his new mills', e: 'Lowell recruited young women from New England farms', t: 'mill girls' },
            { c: 'in the 1840s mill owners wanted bigger profits', e: 'owners sped up the machines, cut wages and lengthened the workday', t: 'profits' },
            { c: 'poor families needed every member to earn money', e: 'children as young as 7 or 8 worked in factories', t: 'child labor' },
            { c: 'Lowell mill owners cut wages in 1834', e: '800 mill girls walked out in the first Lowell strike', t: 'strike-1834' },
            { c: 'Samuel Morse invented the telegraph in 1844', e: 'messages could travel instantly across long distances', t: 'morse' },
            { c: 'people left farms to look for factory jobs', e: 'cities like Lowell, Boston and New York grew rapidly', t: 'urbanization' },
            { c: 'mill windows were kept closed to keep the air damp for the thread', e: 'workers breathed hot, stuffy air full of cotton lint and got lung diseases', t: 'ventilation' },
            { c: 'the Blackstone River flowed fast through Pawtucket', e: 'Slater could use water power to run his spinning machines', t: 'blackstone' },
            { c: 'working children could not go to school', e: 'child workers stayed trapped in poverty', t: 'child school' },
        ],
        events: [
            { t: 1789, y: '1789', e: 'Samuel Slater secretly leaves Britain for America with the machine designs in his memory', topic: 'slater' },
            { t: 1790, y: '1790', e: 'Slater opens America\'s first successful water-powered textile mill in Pawtucket', topic: 'slater-date' },
            { t: 1793, y: '1793', e: 'Eli Whitney invents the cotton gin', topic: 'gin-date' },
            { t: 1798, y: '1798', e: 'Whitney pioneers interchangeable parts for making guns', topic: 'parts-date' },
            { t: 1807, y: '1807', e: 'Robert Fulton\'s Clermont proves steamboats are practical', topic: 'clermont-date' },
            { t: 1820, y: 'the 1820s', e: 'Francis Cabot Lowell builds mills that do every step of cloth-making under one roof', topic: 'lowell' },
            { noOrder: true, t: 1830, y: 'the 1830s', e: 'Steam-powered railroads begin crisscrossing the North', topic: 'railroads' },
            { t: 1834, y: '1834', e: '800 Lowell mill girls walk out in the first strike', topic: 'strike-1834' },
            { t: 1836, y: '1836', e: '1,500 Lowell women strike against wage cuts and higher boarding fees', topic: 'strike-1836' },
            { t: 1844, y: '1844', e: 'Samuel Morse\'s telegraph sends messages instantly', topic: 'telegraph-date' },
            { t: 1845, y: '1845', e: 'Sarah G. Bagley testifies before the Massachusetts legislature', topic: 'bagley-date' },
            { t: 1860, y: '1860', e: 'The North has over 100,000 factories and more than a million factory workers', topic: '1860' },
        ],
        groups: [
            { label: 'workplace', rev: 'Which of these describes <b>{cat}</b> work?', cats: ['Farm', 'Factory'], items: [
                ['work varied with the seasons', 0, 'farm vs factory'], ['you set your own pace', 0, 'farm vs factory'], ['working with your family', 0, 'farm vs factory'], ['outdoors in fresh air', 0, 'farm vs factory'], ['seeing the results of your own labor', 0, 'farm vs factory'],
                ['the same schedule all year', 1, 'farm vs factory'], ['pace set by machines', 1, 'farm vs factory'], ['working with strangers', 1, 'farm vs factory'], ['indoors in hot, loud, dusty rooms', 1, 'farm vs factory'], ['making small parts of larger products', 1, 'farm vs factory'],
            ] },
            { label: 'power source', rev: 'Which of these is true of <b>{cat}</b> power?', cats: ['Water', 'Steam'], items: [
                ['needed rivers and waterfalls', 0, 'water power'], ['could freeze in winter or dry up in summer', 0, 'water power'], ['ran Slater\'s mill in Pawtucket', 0, 'blackstone'], ['a wheel turned by the Blackstone River', 0, 'blackstone'],
                ['burned coal or wood', 1, 'steam fuel'], ['let factories be built anywhere', 1, 'steam engine'], ['ran trains and steamboats', 1, 'steam engine'], ['let factories run year-round', 1, 'steam engine'],
            ] },
            { label: 'side of mill life', rev: 'Which of these was a <b>{cat}</b> of mill life for the Lowell girls?', cats: ['Benefit', 'Hardship'], items: [
                ['earning their own money', 0, 'benefits'], ['independence, living away from home', 0, 'benefits'], ['evening classes and lectures', 0, 'benefits'], ['writing for the Lowell Offering', 0, 'lowell offering'], ['literary clubs with other mill girls', 0, 'benefits'],
                ['12–14 hour workdays', 1, 'hours'], ['lint and dust in the air', 1, 'ventilation'], ['machines with no safety guards', 1, 'danger'], ['constant roaring noise', 1, 'danger'], ['repeated wage cuts', 1, 'wages'],
            ] },
        ],
        cards: [
            { t: 'Slater\'s Secret', p: 'In the 1700s Britain led the world in factory machines and tried to keep their designs secret. Textile workers were not even allowed to leave the country. In 1789 a young worker named Samuel Slater memorized the plans and slipped away to America. A year later he opened a water-powered spinning mill on the Blackstone River in Pawtucket, Rhode Island.', qs: [
                { q: 'Why did Slater have to memorize the machine designs instead of bringing drawings?', a: 'Britain kept the designs secret and would not let textile workers leave', w: ['He could not read or write', 'Paper was too expensive in Britain', 'The designs were too simple to draw'], sol: 'Britain protected its secrets by forbidding textile workers to leave, so Slater carried the plans in his head.', topic: 'slater' },
                { q: 'In which town did Slater open his mill?', a: 'Pawtucket', acc: ['Pawtucket', 'Pawtucket, Rhode Island', 'Pawtucket Rhode Island'], sol: 'The mill stood on the Blackstone River in Pawtucket, Rhode Island.', topic: 'pawtucket' },
            ] },
            { t: 'From Water to Steam', p: 'Early mills needed a fast river to turn their wheels, so they had to stand beside waterfalls, and they stopped when the river froze or dried up. Steam engines changed that. By burning coal or wood to boil water, they made pressure that moved pistons. A steam-powered factory could run all year, anywhere, and steam also drove the new trains and steamboats.', qs: [
                { q: 'Why did early mills have to be built beside rivers?', a: 'Flowing water turned the wheels that ran their machines', w: ['Workers needed water to drink', 'Rivers carried the finished cloth to market', 'Rivers kept the factories cool'], sol: 'Water power came from the moving river, so the mill had to be next to it.', topic: 'water power' },
                { q: 'What did steam engines burn to boil the water?', a: 'coal or wood', acc: ['coal or wood', 'coal', 'wood', 'wood or coal', 'coal and wood'], sol: 'Burning coal or wood made steam, and the steam pressure moved the pistons.', topic: 'steam fuel' },
            ] },
            { t: 'Everything Under One Roof', p: 'In the 1820s Francis Cabot Lowell built mills in Massachusetts that did every step of cloth-making in one building. Raw cotton came in at one end; machines cleaned and carded it, spinning machines turned it into thread, and power looms wove the thread into cloth. The town of Lowell, named after him, became one of the most important industrial cities in America.', qs: [
                { q: 'What was new about Lowell\'s mills?', a: 'Every step of cloth-making happened in one building', w: ['They were the first mills to use water power', 'They made guns with interchangeable parts', 'They were powered by the telegraph'], sol: 'Before Lowell, different factories handled different steps; his mills did them all under one roof.', topic: 'lowell' },
                { q: 'What did the power looms do?', a: 'Wove thread into cloth', w: ['Cleaned the raw cotton', 'Spun cotton into thread', 'Packaged the finished fabric'], sol: 'Looms weave; spinning machines make the thread first.', topic: 'looms' },
            ] },
            { t: 'The Mill Girls', p: 'Lowell needed workers, so he hired young women from New England farms, mostly between 15 and 30 years old. They lived in company boarding houses with chaperones and curfews, and church attendance was required. For many it was the first chance to earn their own money, attend evening classes and write for their own magazine, the Lowell Offering.', qs: [
                { q: 'Whom did Lowell hire to work in his mills?', a: 'Young women from New England farms', w: ['Immigrants from Ireland', 'Children from Boston orphanages', 'Retired soldiers'], sol: 'Lowell recruited farm girls, mostly aged 15 to 30, and housed them in boarding houses.', topic: 'mill girls' },
                { q: 'What was the name of the mill girls\' magazine?', a: 'The Lowell Offering', acc: ['The Lowell Offering', 'Lowell Offering'], sol: 'The Lowell Offering printed the stories, poems and essays the mill girls wrote.', topic: 'lowell offering' },
            ] },
            { t: 'Long Days', p: 'A mill day began with a wake-up bell at five in the morning and ended around seven at night: twelve to fourteen hours, six days a week. Windows stayed shut to keep the air damp for the thread, so the rooms were hot and full of cotton lint. The machines had no safety guards, and a tired worker could easily lose a finger.', qs: [
                { q: 'How long was a typical mill workday?', a: 'Twelve to fourteen hours', w: ['Six to eight hours', 'Four hours', 'Twenty hours'], sol: 'Work ran from about 5:30 in the morning to 7:00 at night.', topic: 'hours' },
                { q: 'Why were the windows kept shut?', a: 'To keep the air damp for the cotton thread', w: ['To keep the noise from bothering the town', 'To stop workers from leaving early', 'Because the windows were painted shut'], sol: 'Damp air kept the thread from breaking, even though it made the rooms hot and dusty.', topic: 'ventilation' },
            ] },
            { t: 'Workers Speak Up', p: 'When owners cut wages in 1834, 800 Lowell women walked out in one of America\'s first strikes. It failed, as did a larger strike in 1836, but the workers kept organizing. Sarah G. Bagley founded the Lowell Female Labor Reform Association in 1844 to demand a ten-hour day, and in 1845 she testified before the Massachusetts legislature.', qs: [
                { q: 'What were the 1834 strikers protesting?', a: 'Cuts to their wages', w: ['The closing of the Lowell Offering', 'The arrival of steam engines', 'A new tax on cloth'], sol: 'The first strike was a walkout against wage cuts.', topic: 'strike-1834' },
                { q: 'What length of workday did Bagley\'s association demand?', a: 'ten hours', acc: ['ten hours', '10 hours', 'a ten-hour day', '10-hour day', 'ten-hour day', '10 hour day', 'ten hour day', '10'], sol: 'The association wanted a 10-hour day instead of 12 to 14 hours.', topic: 'ten-hour movement' },
            ] },
        ],
        open: [
            { q: 'Explain why Samuel Slater is called the "Father of the American Industrial Revolution."', sample: 'Slater memorized the designs of British factory machines and secretly came to America in 1789. In 1790 he built the first successful water-powered textile mill in Pawtucket, Rhode Island, which began American manufacturing.', check: ['Mentions memorizing British machine designs', 'Names the first mill (Pawtucket, 1790) as the start of American manufacturing', 'Complete sentences'], topic: 'slater' },
            { q: 'Give two reasons the North, rather than the South, became the center of American industry.', sample: 'The North had fast-flowing rivers for water power and coal and iron for fuel and machines. It also had harbors for trade, merchants with capital to invest, and a growing population of workers.', check: ['Gives two correct reasons (rivers, coal and iron, harbors, labor, capital, climate)', 'Explains how each helped industry', 'Complete sentences'], topic: 'why north' },
            { q: 'Describe two benefits and two hardships of being a Lowell mill girl.', sample: 'Mill girls earned their own money and could attend evening classes or write for the Lowell Offering. But they worked 12 to 14 hours a day in hot, lint-filled rooms, and their wages were cut again and again.', check: ['Two correct benefits', 'Two correct hardships', 'Complete sentences'], topic: 'mill girls' },
            { q: 'Why did children work in factories, and what did they lose by working?', sample: 'Poor families needed every member to earn money, and owners paid children less and used their small size to clean under machines. Working children could not go to school, so they stayed poor, and they lost their health and their childhood.', check: ['Gives a reason children worked (poverty, low pay, small size, obedience)', 'Names what they lost (school, growth, safety, childhood)', 'Complete sentences'], topic: 'child labor' },
            { q: 'Compare farm work and factory work. Give two differences.', sample: 'On a farm, work changed with the seasons and people set their own pace with their families. In a factory, the schedule was the same all year, the machines set the pace, and people worked indoors with strangers.', check: ['Two correct differences', 'Describes both farm and factory', 'Complete sentences'], topic: 'farm vs factory' },
            { q: 'How did the steam engine change where factories could be built and how goods moved?', sample: 'Water power tied factories to rivers, but steam engines could run anywhere and all year. Steam also powered trains and steamboats, so goods and people moved faster than ever.', check: ['Says factories no longer had to be near rivers', 'Mentions trains or steamboats', 'Complete sentences'], topic: 'steam engine' },
            { q: 'What did the Lowell strikers and Sarah G. Bagley want, and why does the chapter call them some of America\'s first labor activists?', sample: 'They wanted an end to wage cuts, a ten-hour workday and better conditions. They were among the first American workers to organize strikes and an association, and Bagley even testified to the Massachusetts legislature in 1845.', check: ['Names a demand (10-hour day, wages, conditions)', 'Explains that they organized strikes or an association', 'Complete sentences'], topic: 'bagley' },
        ],
    };

    HW.register(historyBank(D));
})();
