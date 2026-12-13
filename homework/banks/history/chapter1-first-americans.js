/* Homework: Chapter 1: The First Americans — history/american-history/unit1/chapter1-first-americans.html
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
        id: 'history/chapter1-first-americans', title: 'Chapter 1: The First Americans', short: 'Chapter 1',
        page: 'history/american-history/unit1/chapter1-first-americans.html', icon: '🌎', color: '#b7791f',
        reminder: 'The first Americans crossed Beringia from Asia during the Ice Age, then built very different cultures in each region: Arctic, Northwest Coast, Great Plains, Eastern Woodlands, Southwest and Southeast.',
        plan: { dates: 1, tf: 8 },
        terms: [
            ['Beringia', 'The land bridge that connected Asia and North America during the Ice Age', 'beringia', ['Bering Land Bridge', 'the Bering Land Bridge']],
            ['Hunter-gatherers', 'People who hunted animals and gathered wild plants for food, moving from place to place', 'hunter-gatherers', ['hunter gatherers', 'hunters and gatherers']],
            ['Nomadic', 'Moving from place to place rather than living in one permanent location', 'nomadic', ['nomads', 'nomad']],
            ['Agriculture', 'Farming; growing crops and raising animals for food', 'agriculture', ['farming']],
            ['Tepee', 'Portable cone-shaped tent made of animal skins, used by Plains peoples', 'tepee', ['teepee', 'tipi', 'tepees']],
            ['Longhouse', 'Large rectangular wooden building where extended families lived together', 'longhouse', ['long house', 'longhouses']],
            ['Adobe', 'Sun-dried clay bricks used for building in the Southwest', 'adobe'],
            ['Mound', 'Large earthen structure built for ceremonies or burials', 'mound', ['mounds', 'earthen mound']],
            ['Clan', 'A group of related families', 'clan', ['clans']],
            ['Oral tradition', 'Passing down history, stories and knowledge by speaking rather than writing', 'oral tradition', ['oral traditions']],
            ['Totem pole', 'Tall carved wooden pole that tells a family\'s stories', 'totem pole', ['totem poles', 'totem']],
            ['Potlatch', 'Gift-giving feast of the Northwest Coast that showed wealth and status', 'potlatch', ['potlatch ceremony']],
            ['Three Sisters', 'Corn, beans and squash, grown together by Eastern Woodlands farmers', 'three sisters', ['the Three Sisters']],
            ['Confederacy', 'An alliance of nations that agree to cooperate and keep peace', 'confederacy', ['alliance']],
            ['Igloo', 'Home built from blocks of snow by peoples of the far north', 'igloo', ['igloos']],
            ['Irrigation', 'Bringing water to fields through channels so crops can grow in dry land', 'irrigation', ['irrigation system', 'irrigation systems']],
            ['Tribal council', 'Group of elders who made decisions for the whole group', 'tribal council', ['council', 'council of elders']],
            ['Obsidian', 'Volcanic glass from the West that was traded across long distances', 'obsidian'],
        ],
        facts: [
            { k: 'who', q: 'Which peoples lived in the far north and hunted seals, whales and caribou?', s: 'The {} peoples lived in the far north and hunted seals, whales and caribou.', a: 'Inuit and Aleut', w: ['Tlingit and Haida', 'Sioux and Cheyenne', 'Hopi and Apache'], d: 'hunted seals, whales and caribou in one of Earth\'s harshest climates', t: 'inuit', sol: 'The Inuit and Aleut adapted to the Arctic and Subarctic, one of Earth\'s harshest climates.', acc: ['Inuit', 'Aleut', 'Aleut and Inuit', 'the Inuit and Aleut'] },
            { k: 'where', q: 'What did the first people cross to reach North America from Asia?', s: 'The first people reached the Americas by crossing {}, which connected Siberia to Alaska.', a: 'Beringia, a land bridge', n: 'Beringia', w: ['a frozen ocean', 'the Great Lakes', 'the Appalachian Mountains'], d: 'the land bridge that joined Siberia to Alaska', t: 'beringia', sol: 'Beringia was a land bridge exposed when Ice Age ocean levels dropped.', acc: ['Beringia', 'a land bridge', 'land bridge', 'the Bering Land Bridge', 'Bering Land Bridge', 'the land bridge Beringia'] },
            { k: 'when', q: 'When do scientists believe the first people came to the Americas?', s: 'Scientists believe the first people came to the Americas {}, during the last Ice Age.', a: 'between 15,000 and 30,000 years ago', w: ['about 500 years ago', 'about 2,000 years ago', 'more than a million years ago'], t: 'migration-date', sol: 'The crossing happened during the last Ice Age, 15,000 to 30,000 years ago.', nt: true },
            { k: 'what', q: 'Why was there a land bridge between Asia and North America during the Ice Age?', s: 'A land bridge appeared during the Ice Age because {}.', a: 'so much water was frozen in glaciers that ocean levels dropped', w: ['earthquakes pushed up new land', 'volcanoes built a chain of islands', 'rivers carried sand into the sea'], t: 'sea-level', sol: 'Water locked in glaciers lowered the oceans and exposed land in the Bering Strait.', nt: true },
            { k: 'what', q: 'Which large animals did the early hunter-gatherers follow?', s: 'Early hunter-gatherers followed large animals such as {}.', a: 'mammoths, mastodons and giant bison', w: ['horses and cattle', 'seals and whales', 'salmon and shellfish'], t: 'mammoths', sol: 'Following herds of mammoths, mastodons and giant bison carried people across the continents.', nt: true },
            { k: 'where', q: 'From which continent did the first Americans come?', s: 'The first Americans came from {} across the Bering Land Bridge.', a: 'Asia', w: ['Europe', 'Africa', 'Australia'], d: 'the continent the first Americans came from', t: 'asia', sol: 'The land bridge connected Asia (Siberia) to North America (Alaska).', acc: ['Asia', 'Siberia'] },
            { k: 'who', q: 'Which peoples lived along the Pacific coast and carved totem poles?', s: 'The {} lived along the Pacific coast and were known for totem poles and potlatch feasts.', a: 'Tlingit, Haida and Chinook', w: ['Inuit and Aleut', 'Creek, Choctaw and Seminole', 'Pueblo, Hopi and Apache'], d: 'carved totem poles and held potlatch feasts on the Pacific coast', t: 'tlingit', sol: 'The Northwest Coast peoples (Tlingit, Haida, Chinook) were skilled woodworkers.', nt: true },
            { k: 'what', q: 'What abundant food did the ocean give Northwest Coast peoples?', s: 'Northwest Coast peoples had abundant food such as {} from the ocean.', a: 'salmon and shellfish', w: ['buffalo meat', 'corn, beans and squash', 'caribou meat'], t: 'salmon', sol: 'The ocean and forests of the Northwest Coast provided salmon and shellfish.', acc: ['salmon', 'shellfish and salmon', 'salmon, shellfish'] },
            { k: 'who', q: 'Which peoples were nomadic buffalo hunters of the Great Plains?', s: 'The {} were nomadic buffalo hunters of the Great Plains.', a: 'Sioux, Cheyenne and Comanche', w: ['Iroquois, Cherokee and Powhatan', 'Tlingit, Haida and Chinook', 'Creek, Choctaw and Seminole'], d: 'hunted buffalo on the Great Plains and lived in tepees', t: 'sioux', sol: 'Plains peoples followed the buffalo herds and lived in portable tepees.', nt: true },
            { k: 'what', q: 'What arrived from Europe and made Plains peoples expert riders?', s: 'Plains peoples became expert riders after {} arrived from Europe.', a: 'horses', w: ['camels', 'wagons', 'cattle'], d: 'arrived from Europe and turned Plains peoples into expert riders', t: 'horses', sol: 'There were no horses in the Americas until Europeans brought them.', acc: ['horses', 'the horse', 'horse'] },
            { k: 'what', q: 'What did Plains peoples make from buffalo hides?', s: 'Plains peoples used buffalo hides for {}.', a: 'clothing and shelter', w: ['tools', 'thread', 'canoes'], t: 'buffalo', sol: 'Hides became clothing and tepee covers; bones became tools and sinew became thread.', acc: ['clothing and shelter', 'shelter and clothing', 'clothing', 'shelter', 'clothes and shelter', 'clothes'] },
            { k: 'what', q: 'What did Plains peoples make from buffalo bones?', s: 'Plains peoples made {} from buffalo bones.', a: 'tools', w: ['clothing', 'thread', 'tents'], t: 'buffalo', sol: 'Bones became tools, hides became clothing and shelter, and sinew became thread.', acc: ['tools', 'tool'] },
            { k: 'who', q: 'Which peoples lived in the forests of the Eastern Woodlands?', s: 'The {} lived in the Eastern Woodlands and combined farming, hunting and gathering.', a: 'Iroquois, Cherokee and Powhatan', w: ['Sioux, Cheyenne and Comanche', 'Inuit and Aleut', 'Pueblo, Hopi and Apache'], d: 'farmed the Three Sisters and lived in longhouses in eastern forests', t: 'iroquois', sol: 'Eastern Woodlands peoples lived in forests near rivers and grew the Three Sisters.', nt: true },
            { k: 'what', q: 'Which three crops were the "Three Sisters"?', s: 'The Three Sisters were {}, grown together in the same field.', a: 'corn, beans and squash', n: 'the Three Sisters', d: 'corn, beans and squash, planted together in one field', w: ['wheat, rice and barley', 'potatoes, tomatoes and peppers', 'rice, cotton and tobacco'], t: 'three sisters', sol: 'Corn, beans and squash were planted together and helped each other grow.', acc: ['corn, beans and squash', 'corn, beans, squash', 'corn beans squash', 'beans, corn and squash', 'squash, corn and beans', 'corn, squash and beans', 'beans, squash and corn', 'squash, beans and corn', 'maize, beans and squash'] },
            { k: 'what', q: 'How many Iroquois nations first formed the confederacy?', s: '{} Iroquois nations first formed the confederacy; the Tuscarora joined later as the sixth.', a: 'Five', w: ['Three', 'Seven', 'Twelve'], t: 'five nations', sol: 'Mohawk, Oneida, Onondaga, Cayuga and Seneca formed it; the Tuscarora made six later.', acc: ['five', '5'] },
            { k: 'when', q: 'Around what year did the Iroquois nations form their confederacy?', s: 'The Iroquois nations formed their confederacy around {}.', a: '1570', w: ['1492', '1776', '1000'], d: 'five Iroquois nations formed a confederacy for peace', t: 'confederacy-date', sol: 'The Iroquois Confederacy was formed around 1570, before Europeans settled the region.', acc: ['1570', 'around 1570', 'about 1570'] },
            { k: 'what', q: 'What was the name of the Iroquois constitution?', s: 'The Iroquois constitution was called the {}.', a: 'Great Law of Peace', w: ['Three Sisters', 'Potlatch Agreement', 'Law of the Longhouse'], d: 'the constitution of the Iroquois Confederacy', t: 'great law', sol: 'The Great Law of Peace set out how the confederacy would cooperate and keep peace.', acc: ['Great Law of Peace', 'the Great Law of Peace'] },
            { k: 'what', q: 'What is another name for the Iroquois Confederacy?', s: 'The Iroquois Confederacy is also called the {}.', a: 'Haudenosaunee', d: 'another name for the Iroquois Confederacy', w: ['Wampanoag', 'Comanche', 'Choctaw'], t: 'haudenosaunee', sol: 'Haudenosaunee is the Iroquois people\'s own name for their confederacy.', nt: true },
            { k: 'who', q: 'Which nation joined the Iroquois Confederacy later, making six nations?', s: 'The {} joined the Iroquois Confederacy later, making six nations.', a: 'Tuscarora', w: ['Mohawk', 'Seneca', 'Oneida'], d: 'joined the Iroquois Confederacy later as the sixth nation', t: 'tuscarora', sol: 'The five founding nations were Mohawk, Oneida, Onondaga, Cayuga and Seneca; the Tuscarora came later.', acc: ['Tuscarora', 'the Tuscarora'] },
            { k: 'who', q: 'Which peoples adapted to desert life in the Southwest?', s: 'The {} adapted to desert life in the Southwest.', a: 'Pueblo, Hopi and Apache', w: ['Creek, Choctaw and Seminole', 'Tlingit, Haida and Chinook', 'Iroquois, Cherokee and Powhatan'], d: 'built adobe homes and irrigation systems in the desert Southwest', t: 'pueblo', sol: 'Southwest peoples built adobe homes and irrigation systems to live in the desert.', nt: true },
            { k: 'where', q: 'Where did the Pueblo build adobe cliff dwellings?', s: 'The Pueblo built amazing adobe cliff dwellings at {}.', a: 'Mesa Verde', w: ['the Great Lakes', 'the Bering Strait', 'the Pacific coast'], d: 'the site of Pueblo adobe cliff dwellings', t: 'mesa verde', sol: 'Mesa Verde in the Southwest has multi-story adobe cliff dwellings.', acc: ['Mesa Verde'] },
            { k: 'what', q: 'What did Southwest peoples build to farm in the dry desert?', s: 'To farm in the dry Southwest, people built {} to bring water to their crops.', a: 'irrigation systems', n: 'irrigation', d: 'brought water to crops in the dry Southwest', w: ['totem poles', 'earthen mounds', 'fishing weirs'], t: 'irrigation', sol: 'Irrigation channels carried water to fields in the desert.', acc: ['irrigation systems', 'irrigation', 'irrigation system', 'canals', 'irrigation canals'] },
            { k: 'who', q: 'Which peoples built large towns and earthen mounds in the Southeast?', s: 'The {} built large towns and earthen mounds in the Southeast.', a: 'Creek, Choctaw and Seminole', w: ['Inuit and Aleut', 'Sioux, Cheyenne and Comanche', 'Tlingit, Haida and Chinook'], d: 'built large towns and earthen mounds along southeastern rivers', t: 'creek', sol: 'Southeast peoples farmed rich river soil and built mounds for ceremonies and burials.', nt: true },
            { k: 'what', q: 'Why did Southeast peoples build earthen mounds?', s: 'Southeast peoples built earthen mounds for {}.', a: 'ceremonies and burials', w: ['storing corn', 'watching for buffalo', 'trapping salmon'], t: 'mounds', sol: 'The mounds were used for ceremonies and burials.', acc: ['ceremonies and burials', 'burials and ceremonies', 'ceremonies', 'burials', 'ceremonies or burials'] },
            { k: 'who', q: 'Who made decisions for the group in a tribal council?', s: 'In a tribal council, {} made decisions for the group.', a: 'elders', w: ['children', 'traders', 'visitors from other tribes'], t: 'council', sol: 'Tribal councils were made up of elders who decided for the group.', acc: ['elders', 'the elders', 'elder'] },
            { k: 'what', q: 'For what were chiefs chosen as leaders?', s: 'Chiefs were leaders chosen for their {}.', a: 'wisdom, bravery or skills', w: ['wealth in shells', 'height and strength only', 'number of horses'], t: 'chiefs', sol: 'Chiefs earned leadership through wisdom, bravery or special skills.', nt: true },
            { k: 'where', q: 'Where did the copper traded by Native Americans come from?', s: 'Native American traders got copper from {}.', a: 'the Great Lakes', w: ['the Pacific coast', 'the West', 'the Southeast'], d: 'the source of copper in the trade networks', t: 'copper', sol: 'Copper came from the Great Lakes, shells from the coast and obsidian from the West.', acc: ['the Great Lakes', 'Great Lakes', 'the Great Lakes region'] },
            { k: 'what', q: 'What is obsidian?', s: 'Traders carried obsidian, a {}, from the West.', a: 'volcanic glass', n: 'obsidian', d: 'volcanic glass traded from the West', w: ['kind of copper', 'type of seashell', 'soft red clay'], t: 'obsidian', sol: 'Obsidian is volcanic glass; it came from the West through the trade networks.', acc: ['volcanic glass', 'glass', 'a volcanic glass'] },
            { k: 'where', q: 'Where did the shells used in trade come from?', s: 'Shells used in trade came from {}.', a: 'the coast', w: ['the Great Lakes', 'the West', 'the desert'], t: 'shells', sol: 'Shells came from the coast and were traded far inland.', acc: ['the coast', 'coast', 'the ocean', 'the sea', 'the seashore'] },
            { k: 'what', q: 'What did most Native Americans believe about land?', s: 'Most Native Americans believed that land {}.', a: 'belongs to everyone and cannot be owned', w: ['belongs only to the chief', 'should be bought and sold', 'must be fenced by each clan'], t: 'land belief', sol: 'They believed land cannot be owned; it belongs to everyone.', nt: true },
            { k: 'what', q: 'What were the snow homes of the Inuit and Aleut called?', s: 'Inuit and Aleut peoples built homes from snow, called {}, or from animal skins.', a: 'igloos', d: 'snow homes of the Inuit and Aleut in the far north', w: ['tepees', 'longhouses', 'adobe houses'], t: 'igloo', sol: 'Igloos are homes built from snow in the far north.', acc: ['igloos', 'igloo'] },
            { k: 'what', q: 'What did Northwest Coast peoples build with their woodworking skill?', s: 'Northwest Coast peoples were skilled at woodworking and building {}.', a: 'canoes', w: ['tepees', 'earthen mounds', 'irrigation canals'], t: 'canoes', sol: 'Forests gave the Northwest Coast peoples wood for canoes and totem poles.', acc: ['canoes', 'canoe', 'wooden canoes', 'totem poles and canoes'] },
            { k: 'what', q: 'What did totem poles tell?', s: 'Totem poles were tall carved wooden poles that told {}.', a: 'family stories', w: ['the weather', 'trade prices', 'hunting rules'], t: 'totem pole', sol: 'Each carved totem pole told the stories of a family.', acc: ['family stories', 'stories', 'family history', 'a family\'s stories', 'the family\'s stories'] },
            { k: 'when', q: 'From about when onward did agriculture develop and permanent settlements begin?', s: 'From about {} onward, people developed agriculture and permanent settlements began.', a: '8,000 BCE', w: ['30,000 BCE', '1570 CE', '1000 CE'], d: 'agriculture developed and permanent settlements began', t: 'agriculture-date', sol: 'Farming began around 8,000 BCE, so people could stay in one place.', acc: ['8000 BCE', '8,000 BCE', '8000 BC', '8,000 BC', '8000', '8,000'] },
            { k: 'what', q: 'Some historians believe the Great Law of Peace influenced which later document?', s: 'Some historians believe the Great Law of Peace influenced the {} centuries later.', a: 'U.S. Constitution', w: ['Mayflower Compact', 'Spanish mission rules', 'Declaration of Independence'], t: 'great law', sol: 'The Iroquois constitution may have influenced the writers of the U.S. Constitution.', acc: ['U.S. Constitution', 'US Constitution', 'the Constitution', 'Constitution', 'United States Constitution', 'the US Constitution'] },
        ],
        causes: [
            { c: 'during the Ice Age, huge amounts of water were frozen in glaciers', e: 'ocean levels dropped and a land bridge appeared between Asia and North America', t: 'sea-level' },
            { c: 'early hunter-gatherers followed herds of mammoths, mastodons and giant bison', e: 'people slowly spread through North and South America', t: 'mammoths' },
            { c: 'horses arrived from Europe', e: 'Plains peoples became expert riders', t: 'horses' },
            { c: 'the Southwest was a dry desert', e: 'the Pueblo built irrigation systems to water their crops', t: 'irrigation' },
            { c: 'buffalo herds moved across the Great Plains', e: 'the Sioux, Cheyenne and Comanche were nomadic and lived in portable tepees', t: 'buffalo' },
            { c: 'people began farming around 8,000 BCE', e: 'permanent settlements began to grow', t: 'agriculture-date' },
            { c: 'five Iroquois nations wanted peace and cooperation', e: 'they formed a confederacy with the Great Law of Peace around 1570', t: 'great law' },
            { c: 'the Iroquois, Cherokee and Powhatan lived in forests near rivers', e: 'Eastern Woodlands peoples combined farming, hunting and gathering', t: 'iroquois' },
            { c: 'Native American groups traded across vast distances', e: 'shells from the coast and copper from the Great Lakes reached far-away peoples', t: 'copper' },
            { c: 'Native Americans believed all parts of nature have spirits', e: 'they respected nature and tried to live in harmony with it', t: 'land belief' },
            { c: 'the Arctic has one of Earth\'s harshest climates', e: 'the Inuit and Aleut built homes from snow or animal skins and hunted seals and whales', t: 'inuit' },
            { c: 'the Creek, Choctaw and Seminole farmed rich soil along rivers', e: 'Southeast peoples could build large towns with complex societies', t: 'creek' },
        ],
        events: [
            { t: -40000, e: 'Ice Age glaciers lock up water and ocean levels drop', topic: 'sea-level' },
            { t: -30000, y: '30,000–15,000 BCE', e: 'First peoples cross the Bering Land Bridge from Asia', topic: 'migration-date' },
            { t: -15000, y: '15,000–10,000 BCE', e: 'People spread through North America, following animal herds', topic: 'spread' },
            { t: -10000, y: '10,000–8,000 BCE', e: 'Migration reaches South America', topic: 'south america' },
            { t: -8000, y: 'from 8,000 BCE onward', e: 'Agriculture develops and permanent settlements begin', topic: 'agriculture-date' },
            { t: 1200, e: 'The Pueblo build adobe cliff dwellings at Mesa Verde', topic: 'mesa verde' },
            { t: 1570, y: 'around 1570', e: 'Five Iroquois nations form a confederacy', topic: 'confederacy-date' },
            { t: 1700, e: 'Horses from Europe reach the Plains and Plains peoples become expert riders', topic: 'horses' },
            { t: 1722, e: 'The Tuscarora join the Iroquois Confederacy as the sixth nation', topic: 'tuscarora' },
        ],
        groups: [
            { label: 'region', cats: ['Arctic', 'Northwest Coast', 'Great Plains', 'Eastern Woodlands', 'Southwest', 'Southeast'], items: [
                ['Inuit', 0, 'inuit'], ['Aleut', 0, 'inuit'], ['igloos made of snow', 0, 'igloo'], ['hunting seals and whales', 0, 'inuit'],
                ['Tlingit', 1, 'tlingit'], ['Haida', 1, 'tlingit'], ['Chinook', 1, 'tlingit'], ['totem poles', 1, 'totem pole'], ['potlatch feasts', 1, 'potlatch'], ['salmon fishing and canoe building', 1, 'salmon'],
                ['Sioux', 2, 'sioux'], ['Cheyenne', 2, 'sioux'], ['Comanche', 2, 'sioux'], ['tepees', 2, 'tepee'], ['nomadic buffalo hunters', 2, 'buffalo'],
                ['Iroquois', 3, 'iroquois'], ['Cherokee', 3, 'iroquois'], ['Powhatan', 3, 'iroquois'], ['longhouses', 3, 'longhouse'], ['the Three Sisters', 3, 'three sisters'],
                ['Pueblo', 4, 'pueblo'], ['Hopi', 4, 'pueblo'], ['Apache', 4, 'pueblo'], ['adobe cliff dwellings', 4, 'mesa verde'], ['irrigation systems', 4, 'irrigation'],
                ['Creek', 5, 'creek'], ['Choctaw', 5, 'creek'], ['Seminole', 5, 'creek'], ['earthen mounds', 5, 'mounds'],
            ] },
        ],
        cards: [
            { t: 'Crossing the Land Bridge', p: 'During the last Ice Age, so much water was frozen in glaciers that ocean levels dropped. Land that is now under the Bering Strait was uncovered, forming a bridge called Beringia between Siberia and Alaska. Between 15,000 and 30,000 years ago, hunter-gatherers crossed it, following mammoths and giant bison into North America.', qs: [
                { q: 'According to the passage, why did ocean levels drop during the Ice Age?', a: 'So much water was frozen in glaciers', w: ['The land rose up after earthquakes', 'Rivers stopped flowing into the sea', 'The sun dried up the oceans'], sol: 'Water locked in glaciers left less water in the oceans.', topic: 'sea-level' },
                { q: 'What was the land bridge called?', a: 'Beringia', acc: ['Beringia', 'the Bering Land Bridge', 'Bering Land Bridge'], sol: 'Beringia connected Siberia (Asia) to Alaska (North America).', topic: 'beringia' },
            ] },
            { t: 'Spreading Out', p: 'Over thousands of years, people moved south through North America and reached South America by about 10,000 BCE. Around 8,000 BCE, some groups began farming. Agriculture let people stay in one place, so permanent settlements and villages began to grow instead of camps that moved with the herds.', qs: [
                { q: 'What allowed people to stay in one place and build permanent settlements?', a: 'Agriculture (farming)', w: ['Following the animal herds', 'Crossing the land bridge', 'Trading shells and copper'], sol: 'Farming meant people no longer had to move to find food.', topic: 'agriculture' },
                { q: 'By about when had migration reached South America?', a: '10,000 BCE', w: ['30,000 BCE', '1570 CE', '1,000 CE'], sol: 'The passage says people reached South America by about 10,000 BCE.', topic: 'south america' },
            ] },
            { t: 'Life on the Plains', p: 'The Sioux, Cheyenne and Comanche were nomadic, moving to follow the buffalo herds across the Great Plains. They lived in tepees, cone-shaped tents of animal skins that could be packed up quickly. Buffalo gave them meat, hides for clothing and shelter, bones for tools and sinew for thread. Nothing was wasted.', qs: [
                { q: 'Why were the Plains peoples nomadic?', a: 'They moved to follow the buffalo herds', w: ['They were escaping floods', 'They were searching for gold', 'Their farms wore out the soil'], sol: 'Their food, clothing and shelter all came from the buffalo, so they followed the herds.', topic: 'buffalo' },
                { q: 'What were tepees made of?', a: 'animal skins', acc: ['animal skins', 'skins', 'buffalo hides', 'hides', 'buffalo skins'], sol: 'Tepees were cone-shaped tents of animal skins that could be packed up quickly.', topic: 'tepee' },
            ] },
            { t: 'Woodlands and Southeast', p: 'In the forests of the Eastern Woodlands, the Iroquois, Cherokee and Powhatan farmed, hunted and gathered. They planted corn, beans and squash together and called them the Three Sisters. Extended families shared long wooden homes called longhouses. Farther south, the Creek, Choctaw and Seminole built large towns and raised earthen mounds for ceremonies and burials.', qs: [
                { q: 'Which crops were the Three Sisters?', a: 'Corn, beans and squash', w: ['Wheat, rice and oats', 'Potatoes, peppers and tomatoes', 'Rice, cotton and tobacco'], sol: 'The three crops were planted together in one field.', topic: 'three sisters' },
                { q: 'Why did the Southeast peoples build earthen mounds?', a: 'For ceremonies and burials', w: ['To store corn for winter', 'To watch for buffalo', 'To hold back floods'], sol: 'The passage says the mounds were for ceremonies and burials.', topic: 'mounds' },
            ] },
            { t: 'The Great Law of Peace', p: 'Around 1570, five Iroquois nations, the Mohawk, Oneida, Onondaga, Cayuga and Seneca, agreed to stop fighting one another and formed a confederacy. Their constitution, the Great Law of Peace, set out how the nations would make decisions together. The Tuscarora joined later as the sixth nation. Some historians think these ideas influenced the U.S. Constitution.', qs: [
                { q: 'How many nations formed the Iroquois Confederacy at first?', a: 'five', acc: ['five', '5'], sol: 'Five nations founded it; the Tuscarora joined later to make six.', topic: 'five nations' },
                { q: 'What was the Iroquois constitution called?', a: 'The Great Law of Peace', w: ['The Three Sisters', 'The Mayflower Compact', 'The Haudenosaunee Treaty'], sol: 'The Great Law of Peace explained how the nations would decide things together.', topic: 'great law' },
            ] },
            { t: 'Trade and Beliefs', p: 'Native American groups traded across great distances. Shells travelled inland from the coast, copper came from the Great Lakes, and obsidian, a volcanic glass, came from the West. Most groups believed that all parts of nature have spirits and that land belongs to everyone and cannot be owned. History and stories were passed down by speaking, an oral tradition.', qs: [
                { q: 'Where did copper in the trade networks come from?', a: 'The Great Lakes', w: ['The coast', 'The West', 'The far north'], sol: 'Copper came from the Great Lakes; shells came from the coast and obsidian from the West.', topic: 'copper' },
                { q: 'What does "oral tradition" mean in the passage?', a: 'Passing down history and stories by speaking', w: ['Writing history in books', 'Carving stories on totem poles', 'Trading stories for shells'], sol: 'Oral means spoken; stories were passed down by word of mouth, not writing.', topic: 'oral tradition' },
            ] },
        ],
        open: [
            { q: 'Explain how the Ice Age made it possible for people to walk from Asia to North America.', sample: 'During the Ice Age, so much water was frozen in glaciers that ocean levels dropped. This uncovered the land bridge Beringia between Siberia and Alaska, so hunter-gatherers could walk across while following animals.', check: ['Mentions water frozen in glaciers and lower ocean levels', 'Names the land bridge (Beringia) between Asia and North America', 'Complete sentences'], topic: 'beringia' },
            { q: 'Describe two ways Plains peoples used the buffalo, and explain why people say "nothing was wasted."', sample: 'Plains peoples ate buffalo meat and used the hides for clothing and tepee covers. Bones became tools and sinew became thread, so every part of the animal had a use.', check: ['Gives two correct uses (meat, hides, bones, sinew)', 'Explains that every part was used', 'Complete sentences'], topic: 'buffalo' },
            { q: 'Why were Native American cultures so different from region to region? Use two regions as examples.', sample: 'Each group adapted to its environment. On the Great Plains, people followed buffalo and lived in portable tepees, while in the dry Southwest the Pueblo farmed with irrigation and built adobe homes.', check: ['Says cultures adapted to their environments', 'Gives two regions with a correct detail each', 'Complete sentences'], topic: 'regions' },
            { q: 'Why is the Iroquois Confederacy called one of the earliest democratic governments in North America?', sample: 'Around 1570, five nations agreed to cooperate instead of fighting. Their constitution, the Great Law of Peace, let the nations make decisions together, and some historians think it influenced the U.S. Constitution.', check: ['Mentions nations joining together to make decisions', 'Names the Great Law of Peace', 'Complete sentences'], topic: 'great law' },
            { q: 'Compare the homes of two regions (for example, tepees and longhouses) and explain how each fit the way the people lived.', sample: 'Plains peoples lived in tepees because they were nomadic and needed homes they could carry. Eastern Woodlands farmers stayed in one place, so extended families lived together in large wooden longhouses.', check: ['Describes two kinds of homes correctly', 'Connects each home to how the people lived', 'Complete sentences'], topic: 'homes' },
            { q: 'What did most Native Americans believe about land and nature? Give two beliefs.', sample: 'Most Native Americans believed that all parts of nature have spirits and should be respected. They also believed land belongs to everyone and cannot be owned.', check: ['Gives two beliefs from the chapter', 'Beliefs are stated correctly', 'Complete sentences'], topic: 'land belief' },
            { q: 'Explain how Native American trade networks connected people who lived far apart. Name two traded goods and where they came from.', sample: 'Groups traded goods across vast distances. Shells came from the coast, copper from the Great Lakes and obsidian from the West, so people far inland could use things from places they had never seen.', check: ['Names two goods and their sources correctly', 'Explains that goods travelled long distances', 'Complete sentences'], topic: 'copper' },
        ],
    };

    HW.register(historyBank(D));
})();
