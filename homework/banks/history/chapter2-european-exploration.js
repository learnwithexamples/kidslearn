/* Homework: Chapter 2: European Exploration — history/american-history/unit1/chapter2-european-exploration.html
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
        id: 'history/chapter2-european-exploration', title: 'Chapter 2: European Exploration', short: 'Chapter 2',
        page: 'history/american-history/unit1/chapter2-european-exploration.html', icon: '⛵', color: '#1e6fa8',
        reminder: 'Europeans explored for gold, God and glory. Columbus reached the Americas in 1492 thinking he had found Asia; the Columbian Exchange and Spanish conquistadors followed, and Spain, France, England and the Netherlands all claimed land.',
        terms: [
            ['Age of Exploration', 'Period from the 1400s to the 1600s when Europeans explored the world by sea', 'age of exploration'],
            ['Conquistador', 'A Spanish conqueror or soldier who explored and conquered parts of the Americas', 'conquistador', ['conquistadors']],
            ['Columbian Exchange', 'Transfer of plants, animals, people, diseases and ideas between Europe and the Americas', 'columbian exchange', ['the Columbian Exchange']],
            ['Northwest Passage', 'Hoped-for water route through North America connecting the Atlantic and Pacific Oceans', 'northwest passage', ['the Northwest Passage']],
            ['Mission', 'Religious settlement established by Spanish priests to convert Native Americans to Christianity', 'mission', ['missions']],
            ['Presidio', 'A Spanish military fort built to protect colonial claims', 'presidio', ['presidios', 'fort']],
            ['Encomienda', 'The Spanish system that forced Native Americans to work for colonists', 'encomienda', ['encomienda system', 'the encomienda system']],
            ['Caravel', 'Small, fast sailing ship used by explorers that could sail against the wind', 'caravel', ['caravels']],
            ['Immunity', 'The body\'s ability to resist disease', 'immunity'],
            ['Compass', 'Instrument that showed sailors which direction they were heading', 'compass', ['a compass']],
            ['Astrolabe', 'Instrument that helped sailors find their latitude (north-south position)', 'astrolabe', ['an astrolabe']],
            ['Latitude', 'A position north or south on the Earth, which the astrolabe helped sailors find', 'latitude'],
            ['Three G\'s', 'Gold, God and glory: the three main reasons Europeans explored', 'three gs', ['the Three G\'s', 'three Gs', 'the three Gs', 'gold, God and glory']],
            ['Monarch', 'A king or queen who rules a country, such as Ferdinand and Isabella of Spain', 'monarch', ['monarchs', 'king or queen', 'king', 'queen']],
            ['Smallpox', 'Deadly disease carried from Europe that killed many Native Americans, including many Aztecs', 'smallpox'],
            ['Fur trade', 'Business of trading animal furs, which the French built up with Native American partners', 'fur trade', ['the fur trade']],
            ['New Netherland', 'Land along the Hudson River claimed by the Dutch after Henry Hudson\'s voyage', 'new netherland', ['New Netherlands']],
            ['New France', 'The French colony in Canada; Champlain was called its father', 'new france'],
        ],
        facts: [
            { k: 'who', q: 'Who sailed west for Spain in 1492, hoping to reach Asia?', s: '{} sailed west for Spain in 1492, hoping to reach Asia.', a: 'Christopher Columbus', w: ['John Cabot', 'Hernán Cortés', 'Henry Hudson'], d: 'sailed west for Spain in 1492 and reached an island in the Bahamas', t: 'columbus', sol: 'Columbus convinced Spain\'s monarchs to fund his westward voyage to Asia.', acc: ['Columbus', 'Christopher Columbus'] },
            { k: 'where', q: 'Where was Christopher Columbus from?', s: 'Christopher Columbus came from {}.', a: 'Genoa, Italy', n: 'Genoa', w: ['Seville, Spain', 'London, England', 'Paris, France'], d: 'the Italian city where Columbus was born', t: 'columbus-home', sol: 'Columbus was Italian, from Genoa, but he sailed for Spain.', acc: ['Genoa', 'Italy', 'Genoa, Italy', 'Genoa Italy'] },
            { k: 'who', q: 'Which monarchs paid for Columbus\'s first voyage?', s: 'Columbus\'s first voyage was paid for by {}.', a: 'King Ferdinand and Queen Isabella of Spain', n: 'Ferdinand and Isabella', w: ['the king of England', 'Dutch merchants', 'the king of France'], d: 'the Spanish monarchs who funded Columbus\'s voyage', t: 'ferdinand', sol: 'Spain\'s King Ferdinand and Queen Isabella funded the 1492 voyage.', nt: true },
            { k: 'what', q: 'What were the names of Columbus\'s three ships?', s: 'Columbus sailed in 1492 with three ships: the {}.', a: 'Niña, Pinta and Santa María', w: ['Niña, Pinta and San Salvador', 'Isabella, Ferdinand and Pinta', 'Santa María, Quebec and Hudson'], t: 'ships', sol: 'The Niña, the Pinta and the Santa María left Spain on August 3, 1492.', nt: true },
            { k: 'when', q: 'On what date did Columbus first sight land in the Americas?', s: 'Columbus first reached land, an island in the Bahamas, on {}.', a: 'October 12, 1492', n: 'October 1492', w: ['August 3, 1492', 'October 12, 1513', 'July 4, 1497'], d: 'Columbus reached an island in the Bahamas', t: 'landfall', sol: 'Land was sighted on October 12, 1492, about ten weeks after leaving Spain.', acc: ['October 12, 1492', 'Oct 12, 1492', '12 October 1492', 'October 12 1492', 'Oct. 12, 1492', '1492'] },
            { k: 'where', q: 'Where did Columbus land on his first voyage?', s: 'On his first voyage, Columbus landed at {}.', a: 'San Salvador, an island in the Bahamas', n: 'San Salvador', w: ['Venezuela', 'Florida', 'Newfoundland'], d: 'the island in the Bahamas where Columbus first landed', t: 'landfall-place', sol: 'Columbus named the island San Salvador; it is in the Bahamas.', acc: ['San Salvador', 'the Bahamas', 'Bahamas', 'an island in the Bahamas', 'San Salvador in the Bahamas'] },
            { k: 'what', q: 'Which continent did Columbus believe he had reached?', s: 'Columbus died believing he had found a route to {}.', a: 'Asia', w: ['Africa', 'Antarctica', 'Australia'], t: 'columbus-belief', sol: 'Columbus never realized he had reached a continent unknown to Europeans.', acc: ['Asia', 'India', 'the Indies'] },
            { k: 'who', q: 'Who led the Vikings who reached North America around 1000 CE?', s: 'Around 1000 CE, Vikings led by {} reached North America.', a: 'Leif Erikson', w: ['Henry Hudson', 'John Cabot', 'Jacques Cartier'], d: 'led Vikings to North America about 500 years before Columbus', t: 'vikings', sol: 'Leif Erikson\'s Vikings arrived about 500 years before Columbus.', acc: ['Leif Erikson', 'Leif Eriksson', 'Erikson', 'Leif Ericson'] },
            { k: 'when', q: 'Around what year did Vikings reach North America?', s: 'Vikings reached North America around {}, about 500 years before Columbus.', a: '1000 CE', w: ['1492', '1500 CE', '500 CE'], d: 'Vikings led by Leif Erikson reached North America', t: 'vikings-date', sol: 'The Vikings came around 1000 CE, five centuries before 1492.', acc: ['1000', '1000 CE', '1000 AD', 'around 1000', 'about 1000'] },
            { k: 'what', q: 'What were the "Three G\'s" that motivated European explorers?', s: 'The three main reasons Europeans explored are called the Three G\'s: {}.', a: 'gold, God and glory', n: 'the Three G\'s', w: ['grain, gunpowder and glass', 'gold, grain and guns', 'God, government and gems'], d: 'gold, God and glory, the three reasons for exploring', t: 'three gs', sol: 'Gold meant wealth, God meant spreading Christianity, and glory meant fame and power.', acc: ['gold, God and glory', 'God, gold and glory', 'glory, gold and God', 'gold, glory and God', 'God, glory and gold', 'glory, God and gold', 'gold god glory'] },
            { k: 'what', q: 'Which instrument showed sailors their direction?', s: 'Sailors used the {} to find their direction.', a: 'compass', n: 'the compass', w: ['astrolabe', 'caravel', 'telescope'], d: 'showed sailors which direction they were heading', t: 'compass', sol: 'The compass showed direction; the astrolabe found latitude.', acc: ['compass', 'a compass', 'the compass'] },
            { k: 'what', q: 'What did the astrolabe help sailors find?', s: 'The astrolabe helped sailors find their {}.', a: 'latitude', w: ['direction', 'speed', 'depth of the water'], t: 'astrolabe', sol: 'Latitude is a ship\'s north-south position.', acc: ['latitude', 'north-south position', 'north south position', 'their latitude'] },
            { k: 'what', q: 'What could the caravel do that made it so useful?', s: 'The caravel was a fast sailing ship that could {}.', a: 'sail against the wind', n: 'the caravel', w: ['carry a thousand soldiers', 'travel under water', 'cross the Atlantic in one week'], d: 'a small, fast ship that could sail against the wind', t: 'caravel', sol: 'A caravel was fast and could sail against the wind.', acc: ['sail against the wind', 'sail into the wind', 'go against the wind'] },
            { k: 'what', q: 'Which goods did Europeans want from Asia?', s: 'Europeans wanted goods from Asia, especially {}.', a: 'spices and silk', w: ['corn and potatoes', 'furs and tobacco', 'turkeys and llamas'], t: 'asia-goods', sol: 'Asian spices and silk were valuable, but the land route was long.', acc: ['spices and silk', 'silk and spices', 'spices', 'silk'] },
            { k: 'who', q: 'Who controlled the long land route from Europe to Asia?', s: 'The land route to Asia was long and controlled by {}.', a: 'Middle Eastern traders', w: ['Spanish conquistadors', 'Viking sailors', 'Dutch merchants'], t: 'land route', sol: 'Because Middle Eastern traders controlled the land route, Europeans looked for a water route.', acc: ['Middle Eastern traders', 'traders from the Middle East', 'Middle Eastern merchants', 'Middle Easterners'] },
            { k: 'what', q: 'Which of these went from the Americas to Europe in the Columbian Exchange?', s: 'In the Columbian Exchange, {} went from the Americas to Europe.', a: 'corn, potatoes and tomatoes', w: ['wheat, rice and sugar', 'horses, cattle and pigs', 'smallpox and measles'], t: 'exchange-to-europe', sol: 'Corn, potatoes, tomatoes, peppers, cacao, tobacco, turkeys and llamas were American.', nt: true },
            { k: 'what', q: 'Which of these came from Europe to the Americas in the Columbian Exchange?', s: 'In the Columbian Exchange, {} came from Europe to the Americas.', a: 'horses, cattle and pigs', w: ['turkeys and llamas', 'corn and potatoes', 'tomatoes, peppers and cacao'], t: 'exchange-to-americas', sol: 'Wheat, rice, sugar, coffee, horses, cattle, pigs, sheep and chickens came from Europe.', nt: true },
            { k: 'what', q: 'What was the most catastrophic result of European contact for Native Americans?', s: 'The most catastrophic result of European contact was {}.', a: 'disease, which killed millions of Native Americans', n: 'disease', w: ['the search for the Northwest Passage', 'the mining of silver', 'the arrival of llamas in Europe'], d: 'killed 90% or more of Native Americans in some areas', t: 'disease', sol: 'Smallpox, measles and typhus killed 90% or more of Native Americans in some areas.', acc: ['disease', 'diseases', 'smallpox', 'European diseases', 'disease that killed millions'] },
            { k: 'what', q: 'Why did European diseases kill so many Native Americans?', s: 'European diseases killed millions of Native Americans because they had no {}.', a: 'immunity', w: ['doctors', 'horses', 'weapons'], t: 'immunity', sol: 'Immunity is the body\'s ability to resist disease; Native Americans had never met these diseases.', acc: ['immunity', 'immunity to them', 'resistance', 'immunity to the diseases'] },
            { k: 'who', q: 'Who conquered the Aztec Empire in Mexico?', s: '{} conquered the Aztec Empire in Mexico in 1519–1521.', a: 'Hernán Cortés', w: ['Francisco Pizarro', 'Hernando de Soto', 'Juan Ponce de León'], d: 'conquered the Aztec Empire in Mexico with about 600 soldiers', t: 'cortes', sol: 'Cortés used guns, horses, Native allies and disease to defeat the Aztecs.', acc: ['Cortés', 'Cortes', 'Hernán Cortés', 'Hernan Cortes'] },
            { k: 'where', q: 'In which present-day country was the Aztec Empire?', s: 'The Aztec Empire that Cortés conquered was in {}.', a: 'Mexico', w: ['Peru', 'Florida', 'Canada'], d: 'home of the Aztec Empire', t: 'aztec', sol: 'The Aztec Empire was in Mexico; the Inca Empire was in Peru.', acc: ['Mexico'] },
            { k: 'who', q: 'Who conquered the Inca Empire in Peru?', s: '{} conquered the Inca Empire in Peru in 1532–1533.', a: 'Francisco Pizarro', w: ['Hernán Cortés', 'Hernando de Soto', 'Francisco Vásquez de Coronado'], d: 'captured the Inca emperor Atahualpa and conquered Peru', t: 'pizarro', sol: 'Pizarro captured Atahualpa and took vast amounts of Inca gold and silver.', acc: ['Pizarro', 'Francisco Pizarro'] },
            { k: 'where', q: 'In which present-day country was the Inca Empire?', s: 'The Inca Empire that Pizarro conquered was in {}.', a: 'Peru', w: ['Mexico', 'Florida', 'Venezuela'], d: 'home of the Inca Empire', t: 'inca', sol: 'The Inca Empire was in Peru, one of the largest empires in the Americas.', acc: ['Peru'] },
            { k: 'who', q: 'Which Inca emperor did Pizarro capture?', s: 'Pizarro captured the Inca emperor {}.', a: 'Atahualpa', w: ['Montezuma', 'Leif Erikson', 'Ferdinand'], t: 'atahualpa', sol: 'Capturing the emperor Atahualpa helped Pizarro conquer the Inca Empire.', nt: true },
            { k: 'what', q: 'About how many soldiers did Cortés have when he conquered the Aztecs?', s: 'Cortés conquered the Aztec Empire with only about {} soldiers.', a: '600', w: ['6,000', '60,000', '60'], t: 'cortes-soldiers', sol: 'About 600 Spanish soldiers, plus Native allies and disease, defeated the powerful Aztecs.', acc: ['600', 'about 600', 'six hundred'] },
            { k: 'what', q: 'Why did horses help Cortés against the Aztecs?', s: 'Horses helped Cortés because the Aztecs {}.', a: 'had never seen horses and were frightened of them', w: ['wanted to trade gold for them', 'used them to escape the city', 'had faster horses of their own'], t: 'horses-aztec', sol: 'There were no horses in the Americas before Europeans brought them.', nt: true },
            { k: 'who', q: 'Who explored Florida in 1513 while searching for the Fountain of Youth?', s: '{} explored Florida in 1513, searching for the mythical Fountain of Youth.', a: 'Juan Ponce de León', w: ['Hernando de Soto', 'Francisco Vásquez de Coronado', 'Hernán Cortés'], d: 'explored Florida while searching for the Fountain of Youth', t: 'ponce', sol: 'Ponce de León reached Florida in 1513.', acc: ['Ponce de León', 'Ponce de Leon', 'Juan Ponce de León', 'Juan Ponce de Leon', 'de León', 'de Leon'] },
            { k: 'who', q: 'Which Spanish explorer reached the Mississippi River in 1541?', s: '{} explored the Southeast and reached the Mississippi River in 1541.', a: 'Hernando de Soto', w: ['Francisco Vásquez de Coronado', 'Juan Ponce de León', 'Jacques Cartier'], d: 'explored the Southeast and reached the Mississippi River', t: 'de soto', sol: 'De Soto explored the Southeast and found the Mississippi in 1541.', acc: ['de Soto', 'Hernando de Soto', 'De Soto', 'Soto'] },
            { k: 'who', q: 'Who explored the Southwest searching for the Seven Cities of Gold?', s: '{} explored the Southwest, searching for the legendary Seven Cities of Gold.', a: 'Francisco Vásquez de Coronado', w: ['Hernando de Soto', 'Juan Ponce de León', 'Francisco Pizarro'], d: 'searched the Southwest for the legendary Seven Cities of Gold', t: 'coronado', sol: 'Coronado never found the Seven Cities of Gold; they were a legend.', acc: ['Coronado', 'Francisco Vásquez de Coronado', 'Francisco Vasquez de Coronado', 'Vásquez de Coronado'] },
            { k: 'what', q: 'What was the purpose of a Spanish mission?', s: 'Spanish missions were religious settlements built to {}.', a: 'convert Native Americans to Christianity', w: ['protect Spanish claims with soldiers', 'mine gold and silver', 'trade furs with the French'], t: 'mission', sol: 'Missions were run by priests to spread Christianity; presidios were the forts.', nt: true },
            { k: 'who', q: 'Under the encomienda system, whom did Spanish colonists force to work for them?', s: 'Under the encomienda system, Spanish colonists forced {} to work for them.', a: 'Native Americans', w: ['French trappers', 'Dutch merchants', 'Spanish soldiers'], t: 'encomienda', sol: 'The encomienda system forced Native Americans to work for Spanish colonists.', acc: ['Native Americans', 'Natives', 'native people', 'Indians', 'the Native Americans'] },
            { k: 'where', q: 'For which country did John Cabot sail in 1497?', s: 'John Cabot, an Italian explorer, sailed for {} in 1497.', a: 'England', w: ['Spain', 'France', 'the Netherlands'], d: 'used John Cabot\'s 1497 voyage to claim land in North America', t: 'cabot', sol: 'Cabot was Italian but sailed for England, which used his voyage to claim land.', acc: ['England', 'Britain', 'Great Britain'] },
            { k: 'where', q: 'Which part of North America did John Cabot probably explore?', s: 'John Cabot explored the coast of North America, probably {}.', a: 'Newfoundland', w: ['Florida', 'Venezuela', 'the Hudson River'], d: 'the coast of Canada that John Cabot probably explored', t: 'newfoundland', sol: 'Cabot explored the coast of North America, probably Newfoundland in Canada.', acc: ['Newfoundland', 'Newfoundland, Canada', 'Canada'] },
            { k: 'who', q: 'Who explored the St. Lawrence River and claimed land for France?', s: '{} explored the St. Lawrence River in Canada and claimed land for France.', a: 'Jacques Cartier', w: ['Samuel de Champlain', 'Henry Hudson', 'John Cabot'], d: 'explored the St. Lawrence River and claimed land for France', t: 'cartier', sol: 'Cartier explored the St. Lawrence (1534–1542) and searched for a Northwest Passage.', acc: ['Cartier', 'Jacques Cartier'] },
            { k: 'who', q: 'Who founded Quebec, the first permanent French settlement in Canada?', s: '{} founded Quebec in 1608, the first permanent French settlement in Canada.', a: 'Samuel de Champlain', w: ['Jacques Cartier', 'Henry Hudson', 'John Cabot'], d: 'founded Quebec and was called the Father of New France', t: 'champlain', sol: 'Champlain founded Quebec in 1608 and built good relations with Native Americans.', acc: ['Champlain', 'Samuel de Champlain', 'de Champlain'] },
            { k: 'when', q: 'In what year was Quebec founded?', s: 'Quebec, the first permanent French settlement in Canada, was founded in {}.', a: '1608', w: ['1492', '1497', '1609'], d: 'Champlain founded Quebec', t: 'quebec-date', sol: 'Champlain founded Quebec in 1608.', acc: ['1608'] },
            { k: 'who', q: 'Which English explorer was hired by the Dutch in 1609?', s: '{} was an English explorer hired by the Dutch to explore the river in New York now named after him.', a: 'Henry Hudson', w: ['John Cabot', 'Jacques Cartier', 'Samuel de Champlain'], d: 'English explorer hired by the Dutch who explored a river in New York', t: 'hudson', sol: 'Hudson explored the Hudson River for the Dutch in 1609.', acc: ['Hudson', 'Henry Hudson'] },
            { k: 'where', q: 'What did the Dutch call the land they claimed along the Hudson River?', s: 'The Dutch claimed land along the Hudson River and called it {}.', a: 'New Netherland', w: ['New France', 'New Spain', 'New England'], d: 'the Dutch claim along the Hudson River', t: 'new netherland', sol: 'The Dutch named their claim New Netherland after Henry Hudson\'s voyage.', acc: ['New Netherland', 'New Netherlands'] },
            { k: 'what', q: 'What was the Northwest Passage that so many explorers searched for?', s: 'Explorers searched for a Northwest Passage, a {}.', a: 'water route through North America to Asia', w: ['road across the Rocky Mountains', 'river through Peru', 'land route to Africa'], t: 'northwest passage', sol: 'No practical Northwest Passage exists, but the search led to much exploration.', nt: true },
            { k: 'when', q: 'When did Cortés conquer the Aztec Empire?', s: 'Cortés conquered the Aztec Empire in {}.', a: '1519–1521', w: ['1532–1533', '1492–1493', '1608–1609'], d: 'Cortés conquered the Aztec Empire', t: 'cortes-date', sol: 'The conquest of the Aztecs took from 1519 to 1521.', acc: ['1519-1521', '1519 to 1521', '1519', '1521', '1519–1521'] },
            { k: 'when', q: 'When did Pizarro conquer the Inca Empire?', s: 'Pizarro conquered the Inca Empire in {}.', a: '1532–1533', w: ['1519–1521', '1497–1498', '1541–1542'], d: 'Pizarro conquered the Inca Empire', t: 'pizarro-date', sol: 'Pizarro conquered the Incas in 1532–1533, a decade after Cortés in Mexico.', acc: ['1532-1533', '1532 to 1533', '1532', '1533', '1532–1533'] },
            { k: 'when', q: 'In what year did John Cabot explore the North American coast for England?', s: 'John Cabot explored the coast of North America for England in {}.', a: '1497', w: ['1492', '1513', '1534'], d: 'John Cabot explored the North American coast for England', t: 'cabot-date', sol: 'Cabot sailed in 1497, five years after Columbus.', acc: ['1497'] },
            { k: 'when', q: 'In what year did Ponce de León explore Florida?', s: 'Ponce de León explored Florida in {}.', a: '1513', w: ['1497', '1541', '1608'], d: 'Ponce de León explored Florida', t: 'ponce-date', sol: 'Ponce de León reached Florida in 1513.', acc: ['1513'] },
            { k: 'when', q: 'In what year did de Soto reach the Mississippi River?', s: 'Hernando de Soto reached the Mississippi River in {}.', a: '1541', w: ['1513', '1492', '1609'], d: 'de Soto reached the Mississippi River', t: 'desoto-date', sol: 'De Soto found the Mississippi in 1541.', acc: ['1541'] },
            { k: 'when', q: 'In what year did Henry Hudson explore the Hudson River for the Dutch?', s: 'Henry Hudson explored the Hudson River for the Dutch in {}.', a: '1609', w: ['1608', '1534', '1497'], d: 'Henry Hudson explored the Hudson River for the Dutch', t: 'hudson-date', sol: 'Hudson\'s voyage was in 1609, one year after Quebec was founded.', acc: ['1609'] },
        ],
        causes: [
            { c: 'Europeans wanted Asian spices and silk, but the land route was long and controlled by Middle Eastern traders', e: 'European sailors looked for a water route to Asia', t: 'land route' },
            { c: 'new tools like the compass, the astrolabe and the caravel were invented', e: 'sailors could travel much farther across the oceans', t: 'compass' },
            { c: 'Columbus convinced King Ferdinand and Queen Isabella to pay for his plan', e: 'Columbus sailed west from Spain with three ships in August 1492', t: 'ferdinand' },
            { c: 'Native Americans had no immunity to European diseases', e: 'smallpox and measles killed millions of Native Americans', t: 'immunity' },
            { c: 'ships began carrying plants, animals and people between Europe and the Americas after 1492', e: 'the Columbian Exchange changed what people ate and farmed on both continents', t: 'columbian exchange' },
            { c: 'the Aztecs had never seen horses', e: 'the horses of Cortés frightened the Aztec warriors', t: 'horses-aztec' },
            { c: 'other Native groups opposed Aztec rule', e: 'they joined Cortés as allies against the Aztec Empire', t: 'cortes' },
            { c: 'Pizarro captured the Inca emperor Atahualpa', e: 'the Spanish conquered the Inca Empire and took vast amounts of gold and silver', t: 'pizarro' },
            { c: 'John Cabot explored the North American coast in 1497', e: 'England used Cabot\'s voyage to claim land in North America', t: 'cabot' },
            { c: 'Samuel de Champlain built good relations with Native Americans', e: 'the French fur trade grew in New France', t: 'champlain' },
            { c: 'Henry Hudson explored the Hudson River for the Dutch', e: 'the Dutch claimed the land and called it New Netherland', t: 'hudson' },
            { c: 'explorers believed a Northwest Passage to Asia existed', e: 'many explorers searched the northern parts of North America for a water route to Asia', t: 'northwest passage' },
            { c: 'Spain wanted to convert Native Americans to Christianity', e: 'Spanish priests built missions in the Americas', t: 'mission' },
            { c: 'Spain wanted to protect its colonial claims from rivals', e: 'the Spanish built military forts called presidios', t: 'presidio' },
        ],
        events: [
            { t: 1000, y: 'around 1000 CE', e: 'Vikings led by Leif Erikson reach North America', topic: 'vikings-date' },
            { t: 1492.08, y: 'August 3, 1492', e: 'Columbus sets sail from Spain with the Niña, Pinta and Santa María', topic: 'sail' },
            { t: 1492.10, y: 'October 12, 1492', e: 'Columbus reaches an island in the Bahamas', topic: 'landfall' },
            { t: 1493, y: '1493–1496', e: 'Columbus\'s second voyage explores more Caribbean islands', topic: 'voyage2' },
            { t: 1497, y: '1497', e: 'John Cabot explores the North American coast for England', topic: 'cabot-date' },
            { t: 1498, y: '1498–1500', e: 'Columbus\'s third voyage reaches South America (Venezuela)', topic: 'voyage3' },
            { t: 1502, y: '1502–1504', e: 'Columbus\'s fourth voyage explores Central America', topic: 'voyage4' },
            { t: 1513, y: '1513', e: 'Ponce de León explores Florida', topic: 'ponce-date' },
            { t: 1519, y: '1519–1521', e: 'Cortés conquers the Aztec Empire', topic: 'cortes-date' },
            { t: 1532, y: '1532–1533', e: 'Pizarro conquers the Inca Empire', topic: 'pizarro-date' },
            { noOrder: true, t: 1534, y: '1534–1542', e: 'Cartier explores the St. Lawrence River for France', topic: 'cartier' },
            { t: 1541, y: '1541', e: 'De Soto reaches the Mississippi River', topic: 'desoto-date' },
            { t: 1608, y: '1608', e: 'Champlain founds Quebec', topic: 'quebec-date' },
            { t: 1609, y: '1609', e: 'Henry Hudson explores the Hudson River for the Dutch', topic: 'hudson-date' },
        ],
        groups: [
            { label: 'group', rev: 'Which explorer <b>{cat}</b>?', cats: ['sailed for Spain', 'sailed for England', 'sailed for France', 'sailed for the Netherlands'], items: [
                ['Christopher Columbus', 0, 'columbus', 'He was from Italy but sailed for Spain.'], ['Hernán Cortés', 0, 'cortes'], ['Francisco Pizarro', 0, 'pizarro'], ['Juan Ponce de León', 0, 'ponce'], ['Hernando de Soto', 0, 'de soto'], ['Francisco Vásquez de Coronado', 0, 'coronado'],
                ['John Cabot', 1, 'cabot', 'He was Italian but sailed for England.'], ['Jacques Cartier', 2, 'cartier'], ['Samuel de Champlain', 2, 'champlain'], ['Henry Hudson', 3, 'hudson', 'He was English but was hired by the Dutch.'],
            ] },
            { label: 'direction in the Columbian Exchange', rev: 'Which of these went <b>{cat}</b> in the Columbian Exchange?', cats: ['Americas → Europe', 'Europe → Americas'], items: [
                ['corn', 0, 'exchange-to-europe'], ['potatoes', 0, 'exchange-to-europe'], ['tomatoes', 0, 'exchange-to-europe'], ['peppers', 0, 'exchange-to-europe'], ['cacao', 0, 'exchange-to-europe'], ['tobacco', 0, 'exchange-to-europe'], ['turkeys', 0, 'exchange-to-europe'], ['llamas', 0, 'exchange-to-europe'], ['gold and silver', 0, 'exchange-to-europe'],
                ['wheat', 1, 'exchange-to-americas'], ['rice', 1, 'exchange-to-americas'], ['sugar', 1, 'exchange-to-americas'], ['coffee', 1, 'exchange-to-americas'], ['bananas', 1, 'exchange-to-americas'], ['horses', 1, 'exchange-to-americas'], ['cattle', 1, 'exchange-to-americas'], ['pigs', 1, 'exchange-to-americas'], ['sheep', 1, 'exchange-to-americas'], ['chickens', 1, 'exchange-to-americas'], ['smallpox', 1, 'disease'], ['measles', 1, 'disease'],
            ] },
        ],
        cards: [
            { t: 'Why Europeans Explored', p: 'In the 1400s and 1500s, European countries sent ships across the oceans for three reasons, often called the Three G\'s: gold, meaning wealth from trade; God, meaning spreading Christianity; and glory, meaning fame and power for their country. New tools made the voyages possible. The compass showed direction, the astrolabe helped find latitude, and the fast caravel could sail against the wind.', qs: [
                { q: 'In the passage, what did "glory" mean to the explorers\' countries?', a: 'Fame and power for their country', w: ['Wealth from trade', 'Spreading Christianity', 'Finding a water route'], sol: 'Gold was wealth, God was religion, and glory was fame and power.', topic: 'three gs' },
                { q: 'Which tool helped sailors find their latitude?', a: 'the astrolabe', acc: ['the astrolabe', 'astrolabe', 'an astrolabe'], sol: 'The astrolabe found latitude; the compass showed direction.', topic: 'astrolabe' },
            ] },
            { t: 'Columbus Sails West', p: 'Christopher Columbus, from Genoa in Italy, believed he could reach Asia by sailing west. King Ferdinand and Queen Isabella of Spain agreed to pay for the trip. On August 3, 1492, his three ships, the Niña, the Pinta and the Santa María, left Spain. On October 12 the crew sighted an island in the Bahamas. Columbus died still believing he had found a route to Asia.', qs: [
                { q: 'Who paid for Columbus\'s voyage?', a: 'King Ferdinand and Queen Isabella of Spain', w: ['The merchants of Genoa', 'The king of England', 'The Dutch'], sol: 'Spain\'s monarchs funded the voyage, though Columbus was Italian.', topic: 'ferdinand' },
                { q: 'What did Columbus believe until he died?', a: 'That he had found a route to Asia', w: ['That he had found a new continent', 'That the Vikings had come first', 'That the Earth was flat'], sol: 'He never realized he had reached a continent unknown to Europeans.', topic: 'columbus-belief' },
            ] },
            { t: 'The Columbian Exchange', p: 'After 1492, ships began carrying plants, animals, people and diseases between Europe and the Americas. This is called the Columbian Exchange. Corn, potatoes, tomatoes and turkeys travelled east to Europe, while wheat, sugar, horses, cattle and pigs came west to the Americas. The most tragic part was disease. Native Americans had no immunity to smallpox and measles, and in some areas nine out of ten people died.', qs: [
                { q: 'Which of these travelled from the Americas to Europe?', a: 'Corn and potatoes', w: ['Wheat and sugar', 'Horses and cattle', 'Smallpox and measles'], sol: 'Corn, potatoes, tomatoes and turkeys were American; the others came from Europe.', topic: 'exchange-to-europe' },
                { q: 'Why did smallpox and measles kill so many Native Americans?', a: 'They had no immunity to these diseases', w: ['They refused European medicine', 'They lived in crowded cities', 'The diseases came from llamas'], sol: 'Immunity is the body\'s ability to resist a disease it has met before.', topic: 'immunity' },
            ] },
            { t: 'The Conquistadors', p: 'Spanish soldiers called conquistadors came to the Americas seeking gold and glory. In 1519, Hernán Cortés landed in Mexico with about 600 men. Guns and steel swords, horses the Aztecs had never seen, allies who hated Aztec rule, and smallpox helped him conquer the Aztec Empire by 1521. In 1532, Francisco Pizarro captured the Inca emperor Atahualpa, and the Spanish seized Peru and its gold and silver.', qs: [
                { q: 'Who captured the Inca emperor Atahualpa?', a: 'Francisco Pizarro', acc: ['Francisco Pizarro', 'Pizarro'], sol: 'Pizarro conquered the Inca Empire in Peru in 1532–1533.', topic: 'pizarro' },
                { q: 'Which of these is NOT given in the passage as a reason Cortés won?', a: 'The Aztecs had no army', w: ['Guns and steel swords', 'Horses frightened the Aztecs', 'Smallpox killed many Aztecs'], sol: 'The Aztec Empire was powerful; weapons, horses, allies and disease defeated it.', topic: 'cortes' },
            ] },
            { t: 'Spain\'s Empire', p: 'Spain built a huge empire in the Americas. Priests set up missions, religious settlements where they tried to convert Native Americans to Christianity. Soldiers lived in presidios, forts that protected Spanish claims. Under the encomienda system, colonists forced Native Americans to work for them, and mines sent gold and silver back to Spain. Ponce de León explored Florida in 1513, and de Soto reached the Mississippi River in 1541.', qs: [
                { q: 'According to the passage, what was a presidio?', a: 'A fort that protected Spanish claims', w: ['A religious settlement run by priests', 'A gold and silver mine', 'A system of forced labor'], sol: 'Presidios were military forts; missions were religious settlements.', topic: 'presidio' },
                { q: 'Who reached the Mississippi River in 1541?', a: 'de Soto', acc: ['de Soto', 'Hernando de Soto', 'De Soto'], sol: 'De Soto explored the Southeast and reached the Mississippi in 1541.', topic: 'de soto' },
            ] },
            { t: 'England, France and the Dutch', p: 'Other countries wanted land too. In 1497, John Cabot, an Italian sailing for England, explored the coast of North America, probably Newfoundland, and England used his voyage to claim land. Jacques Cartier explored the St. Lawrence River for France, and in 1608 Samuel de Champlain founded Quebec, the first permanent French settlement. In 1609, Henry Hudson, hired by the Dutch, explored the river that now carries his name.', qs: [
                { q: 'Who founded Quebec in 1608?', a: 'Samuel de Champlain', acc: ['Samuel de Champlain', 'Champlain', 'de Champlain'], sol: 'Champlain founded Quebec, the first permanent French settlement in Canada.', topic: 'champlain' },
                { q: 'For which country did John Cabot sail?', a: 'England', w: ['Italy', 'France', 'The Netherlands'], sol: 'Cabot was Italian, but England paid for his voyage and used it to claim land.', topic: 'cabot' },
            ] },
        ],
        open: [
            { q: 'Explain the "Three G\'s" and give one example from the chapter for each.', sample: 'Gold meant wealth, like the gold and silver Spain took from the Incas. God meant spreading Christianity, like the Spanish missions. Glory meant fame and power for a country, like England claiming land after Cabot\'s voyage.', check: ['Names gold, God and glory', 'Gives a correct example for each', 'Complete sentences'], topic: 'three gs' },
            { q: 'Why did Columbus sail west, and why do historians say he did not "discover" America?', sample: 'Columbus wanted a water route to Asia and thought he could reach it by sailing west. He did not discover America because Native Americans had lived there for thousands of years, and Vikings led by Leif Erikson had reached North America around 1000 CE.', check: ['Explains that he wanted a route to Asia', 'Mentions Native Americans and/or the Vikings', 'Complete sentences'], topic: 'columbus' },
            { q: 'Describe the Columbian Exchange. Name one thing that went each way, and explain why disease was the most tragic part.', sample: 'The Columbian Exchange moved plants, animals, people and diseases between Europe and the Americas. Potatoes went to Europe and horses came to the Americas. Disease was the most tragic part because Native Americans had no immunity, and millions died.', check: ['Names something that went each direction correctly', 'Explains the lack of immunity', 'Complete sentences'], topic: 'columbian exchange' },
            { q: 'How did Cortés, with only about 600 soldiers, conquer the powerful Aztec Empire? Give two reasons.', sample: 'Cortés had superior weapons like guns, steel swords and cannons, and his horses frightened the Aztecs. He also had allies from Native groups who opposed the Aztecs, and smallpox killed many Aztec people.', check: ['Gives two correct reasons (weapons, horses, allies, disease)', 'Mentions the small number of Spanish soldiers', 'Complete sentences'], topic: 'cortes' },
            { q: 'What was the Northwest Passage, and why did the search for it matter even though it was never found?', sample: 'The Northwest Passage was a hoped-for water route through North America to Asia. It does not really exist, but explorers like Cartier searched for it, and their search led to the exploration of North America\'s northern regions.', check: ['Defines the Northwest Passage correctly', 'Explains that the search led to exploration', 'Complete sentences'], topic: 'northwest passage' },
            { q: 'Compare how Spain and France treated Native Americans. Use the missions, the encomienda system and the fur trade in your answer.', sample: 'Spain tried to convert Native Americans in missions and forced them to work under the encomienda system. France, led by Champlain, built good relations with Native Americans because they were partners in the fur trade.', check: ['Describes Spanish missions and encomienda', 'Describes French fur-trade partnerships', 'Complete sentences'], topic: 'encomienda' },
            { q: 'Why were inventions like the compass, the astrolabe and the caravel so important for the Age of Exploration?', sample: 'The compass showed sailors their direction and the astrolabe helped them find their latitude, so they could cross open ocean without getting lost. The caravel was fast and could sail against the wind, so ships could travel farther.', check: ['Explains what at least two of the tools did', 'Connects the tools to longer voyages', 'Complete sentences'], topic: 'compass' },
        ],
    };

    HW.register(historyBank(D));
})();
