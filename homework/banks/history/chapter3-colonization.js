/* Homework: Chapter 3: Colonization of North America — history/american-history/unit1/chapter3-colonization.html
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
        id: 'history/chapter3-colonization', title: 'Chapter 3: Colonization of North America', short: 'Chapter 3',
        page: 'history/american-history/unit1/chapter3-colonization.html', icon: '🏡', color: '#2f855a',
        reminder: 'Roanoke (1587) vanished; Jamestown (1607) survived thanks to tobacco; the Pilgrims founded Plymouth (1620) and signed the Mayflower Compact; the Puritans founded Massachusetts Bay (1630). France, the Netherlands and Spain built colonies too.',
        terms: [
            ['Joint-stock company', 'Business owned by investors who buy shares; used to fund colonies such as Jamestown', 'joint-stock company', ['joint stock company']],
            ['Indentured servant', 'Person who agreed to work for several years in exchange for passage to America', 'indentured servant', ['indentured servants']],
            ['House of Burgesses', 'First elected legislature in the American colonies (Virginia, 1619)', 'burgesses', ['the House of Burgesses']],
            ['Mayflower Compact', 'Agreement signed by the Pilgrims to govern themselves and make laws', 'compact', ['the Mayflower Compact']],
            ['Pilgrims', 'Religious separatists who founded Plymouth Colony in 1620', 'pilgrims', ['the Pilgrims', 'Separatists']],
            ['Puritans', 'Religious group that wanted to purify the Church of England; founded Massachusetts Bay Colony', 'puritans', ['the Puritans']],
            ['Theocracy', 'Government controlled by religious leaders', 'theocracy'],
            ['Fur trade', 'Business of buying and selling animal furs, especially beaver pelts', 'fur trade', ['the fur trade']],
            ['Mission', 'Religious settlement established to convert Native Americans to Christianity', 'mission', ['missions']],
            ['Burgess', 'An elected representative in Virginia\'s legislature, chosen by male landowners', 'burgess', ['burgesses']],
            ['Town meeting', 'Gathering where Puritan men discussed issues and voted on them', 'town meeting', ['town meetings']],
            ['City upon a hill', 'John Winthrop\'s vision of Massachusetts Bay as a model Christian community that others would admire', 'city hill', ['a city upon a hill', 'city on a hill']],
            ['Starving Time', 'The terrible winter of 1609–1610 at Jamestown, when only 60 of 500 colonists survived', 'starving time', ['the Starving Time']],
            ['Lost Colony', 'Nickname for Roanoke, whose colonists had vanished when John White returned in 1590', 'lost colony', ['the Lost Colony', 'Roanoke']],
            ['Wampanoag', 'The Native American people of Squanto and Massasoit, who helped the Pilgrims survive', 'wampanoag', ['the Wampanoag', 'Wampanoags']],
            ['Legislature', 'A group of representatives that makes laws', 'legislature', ['a legislature']],
            ['New Amsterdam', 'Dutch trading town founded in 1625 that later became New York City', 'new amsterdam'],
        ],
        facts: [
            { k: 'where', q: 'In which present-day state was Roanoke Island, England\'s first colony?', s: 'Roanoke Island, the site of England\'s first colony, is in present-day {}.', a: 'North Carolina', w: ['Virginia', 'Massachusetts', 'Florida'], d: 'the present-day state where Roanoke Island lies', t: 'roanoke-place', sol: 'Roanoke Island is in present-day North Carolina.', acc: ['North Carolina'] },
            { k: 'who', q: 'Who led 117 colonists to Roanoke Island in 1587?', s: '{} led 117 colonists to Roanoke Island in 1587.', a: 'John White', w: ['John Smith', 'John Rolfe', 'John Winthrop'], d: 'led 117 colonists to Roanoke and later found the colony deserted', t: 'white', sol: 'John White led the colonists, sailed home for supplies, and returned in 1590 to find them gone.', acc: ['John White', 'White'] },
            { k: 'what', q: 'What single word was carved on a post at the deserted Roanoke colony?', s: 'When John White returned in 1590, he found only the word {} carved on a post.', a: 'CROATOAN', w: ['MAYFLOWER', 'JAMESTOWN', 'POWHATAN'], t: 'croatoan', sol: 'The word CROATOAN was the only clue to what happened to the colonists.', acc: ['CROATOAN', 'Croatoan'] },
            { k: 'when', q: 'In what year did John White return to find the Roanoke colony deserted?', s: 'John White returned to Roanoke in {} and found the colony deserted.', a: '1590', w: ['1587', '1607', '1620'], d: 'John White found the Roanoke colony deserted', t: 'roanoke-1590', sol: 'White left in August 1587 and could not return until 1590.', acc: ['1590'] },
            { k: 'what', q: 'By what nickname is Roanoke known?', s: 'Because its colonists vanished, Roanoke is known as the {}.', a: 'Lost Colony', n: 'the Lost Colony', w: ['Starving Colony', 'City upon a Hill', 'Holy Experiment'], d: 'Roanoke, whose colonists disappeared without explanation', t: 'lost colony', sol: 'No one knows what happened to the Roanoke colonists, so it is the Lost Colony.', acc: ['Lost Colony', 'the Lost Colony'] },
            { k: 'when', q: 'In what year was Jamestown founded?', s: 'Jamestown, the first permanent English colony, was founded in {}.', a: '1607', w: ['1587', '1620', '1630'], d: 'the Virginia Company founded Jamestown', t: 'jamestown-date', sol: 'Jamestown was founded in 1607, twenty years after Roanoke.', acc: ['1607'] },
            { k: 'who', q: 'Which joint-stock company established Jamestown?', s: 'Jamestown was established by the {}, a joint-stock company.', a: 'Virginia Company', w: ['Church of England', 'Dutch West India Company', 'Wampanoag Company'], d: 'the joint-stock company that established Jamestown', t: 'virginia company', sol: 'The Virginia Company, owned by investors who bought shares, funded Jamestown.', acc: ['Virginia Company', 'the Virginia Company', 'Virginia Company of London'] },
            { k: 'where', q: 'In which present-day state was Jamestown?', s: 'Jamestown was established in present-day {}.', a: 'Virginia', w: ['North Carolina', 'Massachusetts', 'New York'], d: 'home of Jamestown and the House of Burgesses', t: 'jamestown-place', sol: 'Jamestown was in Virginia, named for the Virginia Company.', acc: ['Virginia'] },
            { k: 'who', q: 'Which leader helped Jamestown survive with the rule "He who does not work, shall not eat"?', s: '{} helped Jamestown survive with the rule "He who does not work, shall not eat."', a: 'John Smith', w: ['John Rolfe', 'John White', 'John Winthrop'], d: 'Jamestown leader whose rule was "He who does not work, shall not eat"', t: 'smith', sol: 'Captain John Smith made the colonists work in Jamestown\'s hardest early years.', acc: ['John Smith', 'Smith', 'Captain John Smith'] },
            { k: 'who', q: 'According to legend, who saved John Smith\'s life?', s: 'According to legend, {}, daughter of Chief Powhatan, saved John Smith\'s life.', a: 'Pocahontas', w: ['Squanto', 'Massasoit', 'John Rolfe'], d: 'daughter of Chief Powhatan who, according to legend, saved John Smith', t: 'pocahontas', sol: 'Historians debate whether Pocahontas really saved Smith, but that is the legend.', acc: ['Pocahontas'] },
            { k: 'what', q: 'How many of Jamestown\'s 500 colonists survived the "Starving Time"?', s: 'During the "Starving Time" of 1609–1610, only {} of 500 Jamestown colonists survived.', a: '60', w: ['6', '160', '400'], t: 'starving time', sol: 'Only 60 of 500 survived the winter of 1609–1610.', acc: ['60', 'sixty', 'about 60'] },
            { k: 'when', q: 'When was Jamestown\'s "Starving Time"?', s: 'Jamestown\'s "Starving Time" was the winter of {}.', a: '1609–1610', w: ['1587–1588', '1620–1621', '1630–1631'], d: 'only 60 of 500 Jamestown colonists survived the Starving Time', t: 'starving-date', sol: 'The Starving Time was the winter of 1609–1610.', acc: ['1609-1610', '1609', '1610', '1609 to 1610', '1609–1610'] },
            { k: 'who', q: 'Who learned to grow tobacco at Jamestown in 1612?', s: 'In 1612, {} learned to grow tobacco from Caribbean seeds.', a: 'John Rolfe', w: ['John Smith', 'John White', 'John Winthrop'], d: 'learned to grow tobacco, which saved Jamestown economically', t: 'rolfe', sol: 'Rolfe\'s tobacco became popular in Europe and saved the colony.', acc: ['John Rolfe', 'Rolfe'] },
            { k: 'what', q: 'Which crop saved Jamestown economically?', s: '{} became very popular in Europe and saved Jamestown economically.', a: 'Tobacco', n: 'tobacco', w: ['Corn', 'Rice', 'Beaver fur'], d: 'the crop that saved Jamestown economically after 1612', t: 'tobacco', sol: 'The colonists said, "Tobacco is our meat, drink, clothing, and money!"', acc: ['tobacco'] },
            { k: 'what', q: 'What was the House of Burgesses?', s: 'In 1619, Jamestown established the House of Burgesses, the first {} in the American colonies.', a: 'elected legislature', n: 'the House of Burgesses', w: ['church', 'college', 'bank'], d: 'the first elected legislature in the American colonies, created in 1619', t: 'burgesses', sol: 'The House of Burgesses was the first elected legislature in the colonies.', acc: ['elected legislature', 'legislature', 'elected government', 'representative government', 'elected assembly', 'representative assembly'] },
            { k: 'who', q: 'Who could vote for burgesses in Virginia?', s: 'In Virginia, {} could vote for representatives called burgesses.', a: 'male landowners', w: ['all colonists', 'women', 'indentured servants'], t: 'burgess-voters', sol: 'Only men who owned land could vote for burgesses.', acc: ['male landowners', 'men who owned land', 'landowning men', 'landowners', 'men with land'] },
            { k: 'when', q: 'In what year was the House of Burgesses created?', s: 'The House of Burgesses was created in {}, the same year the first Africans arrived in Virginia.', a: '1619', w: ['1607', '1620', '1630'], d: 'the House of Burgesses was created and the first Africans arrived in Virginia', t: '1619', sol: '1619 brought both the first elected legislature and the first Africans to Virginia.', acc: ['1619'] },
            { k: 'what', q: 'How were the first Africans in Virginia treated at first?', s: 'At first, the Africans who arrived in Virginia in 1619 were treated as {}.', a: 'indentured servants', w: ['burgesses', 'Pilgrims', 'merchants'], t: 'africans-1619', sol: 'At first they were indentured servants; by the 1660s Virginia had made slavery legal.', acc: ['indentured servants', 'servants'] },
            { k: 'when', q: 'By when had Virginia established slavery as a legal institution?', s: 'By the {}, Virginia had established slavery as a legal institution.', a: '1660s', w: ['1610s', '1590s', '1700s'], d: 'Virginia had made slavery a legal institution', t: 'slavery-legal', sol: 'Virginia made slavery legal by the 1660s, with devastating consequences for centuries.', acc: ['1660s', 'the 1660s', '1660'] },
            { k: 'what', q: 'Who were the Pilgrims?', s: 'The Pilgrims were {}.', a: 'religious separatists who left the Church of England', w: ['Puritans who wanted to purify the Church of England', 'French fur traders', 'Dutch merchants'], t: 'pilgrims', sol: 'The Pilgrims, also called Separatists, wanted to practice their faith away from the Church of England.', nt: true },
            { k: 'what', q: 'On which ship did the Pilgrims sail to America in 1620?', s: 'In September 1620, 102 passengers sailed from England on the {}.', a: 'Mayflower', n: 'the Mayflower', w: ['Santa María', 'Niña', 'Pinta'], d: 'the ship that carried the Pilgrims to America in 1620', t: 'mayflower', sol: 'The Mayflower left England in September 1620.', acc: ['Mayflower', 'the Mayflower'] },
            { k: 'what', q: 'How many passengers sailed on the Mayflower?', s: 'The Mayflower carried {} passengers, including 41 Pilgrims.', a: '102', w: ['41', '500', '1,000'], t: 'passengers', sol: 'There were 102 passengers, of whom 41 were Pilgrims.', acc: ['102', 'one hundred two', 'one hundred and two'] },
            { k: 'where', q: 'Where did the Mayflower land in November 1620?', s: 'In November 1620, the Mayflower landed at {}, not its intended destination.', a: 'Cape Cod', w: ['Jamestown', 'Roanoke Island', 'St. Augustine'], d: 'where the Mayflower first landed after being blown off course', t: 'cape cod', sol: 'The Pilgrims were blown off course and landed at Cape Cod.', acc: ['Cape Cod'] },
            { k: 'what', q: 'How many men signed the Mayflower Compact?', s: '{} men signed the Mayflower Compact in November 1620.', a: '41', w: ['102', '12', '90'], t: 'compact-signers', sol: '41 men signed the Compact before the Pilgrims landed.', acc: ['41', 'forty-one', 'forty one'] },
            { k: 'what', q: 'What did the Pilgrims agree to in the Mayflower Compact?', s: 'In the Mayflower Compact, the Pilgrims agreed to {}.', a: 'form a government and make and obey laws', w: ['return to England the next spring', 'buy land from the Wampanoag', 'grow tobacco for sale'], t: 'compact', sol: 'The Compact was an agreement to govern themselves, an early step toward self-government.', nt: true },
            { k: 'where', q: 'In which present-day state did the Pilgrims settle at Plymouth?', s: 'In December 1620, the Pilgrims settled at Plymouth in present-day {}.', a: 'Massachusetts', w: ['Virginia', 'North Carolina', 'New York'], d: 'home of Plymouth Colony and Massachusetts Bay Colony', t: 'plymouth-place', sol: 'Plymouth is in Massachusetts, where the Puritans later founded Massachusetts Bay.', acc: ['Massachusetts'] },
            { k: 'who', q: 'Which Wampanoag man taught the Pilgrims to plant corn using fish as fertilizer?', s: '{}, a Wampanoag man who spoke English, taught the Pilgrims to plant corn using fish as fertilizer.', a: 'Squanto', w: ['Massasoit', 'Pocahontas', 'Powhatan'], d: 'Wampanoag man who taught the Pilgrims to plant corn with fish as fertilizer', t: 'squanto', sol: 'Squanto (Tisquantum) taught the Pilgrims to farm, hunt and fish.', acc: ['Squanto', 'Tisquantum'] },
            { k: 'what', q: 'How had Squanto learned to speak English?', s: 'Squanto had learned English after {}.', a: 'being kidnapped by English traders', w: ['studying at Harvard College', 'sailing on the Mayflower', 'working for John Smith'], t: 'squanto-english', sol: 'English traders had kidnapped Squanto; he returned to find his village destroyed by disease.', nt: true },
            { k: 'who', q: 'Which Wampanoag chief made a peace treaty with the Pilgrims that lasted more than 50 years?', s: '{}, chief of the Wampanoag, made a peace treaty with the Pilgrims that lasted more than 50 years.', a: 'Massasoit', w: ['Squanto', 'Powhatan', 'Pocahontas'], d: 'Wampanoag chief whose peace treaty with the Pilgrims lasted more than 50 years', t: 'massasoit', sol: 'Massasoit and the Pilgrims agreed to defend each other against enemies.', acc: ['Massasoit'] },
            { k: 'when', q: 'In what year did the Pilgrims hold the First Thanksgiving?', s: 'The Pilgrims celebrated their first successful harvest with a three-day feast in the fall of {}.', a: '1621', w: ['1620', '1630', '1863'], d: 'the Pilgrims held the First Thanksgiving feast with the Wampanoag', t: 'thanksgiving', sol: 'The First Thanksgiving was in the fall of 1621, after the first harvest.', acc: ['1621', 'fall 1621'] },
            { k: 'what', q: 'How long did the First Thanksgiving feast last?', s: 'The First Thanksgiving feast lasted {}.', a: 'three days', w: ['one day', 'a week', 'a month'], t: 'feast-length', sol: 'The feast lasted three days and included about 90 Wampanoag guests.', acc: ['three days', '3 days'] },
            { k: 'who', q: 'Which president made Thanksgiving a national holiday in 1863?', s: 'Thanksgiving became a national holiday in 1863 under President {}.', a: 'Lincoln', w: ['Washington', 'Jefferson', 'Adams'], d: 'made Thanksgiving a national holiday in 1863', t: 'lincoln', sol: 'Thanksgiving was not a national holiday until President Lincoln made it one in 1863.', acc: ['Lincoln', 'Abraham Lincoln'] },
            { k: 'what', q: 'What did the Puritans want to do to the Church of England?', s: 'Unlike the Pilgrims, the Puritans wanted to {} the Church of England.', a: 'purify', w: ['separate from', 'close', 'join'], t: 'puritans', sol: 'Puritans wanted to purify the church; Pilgrims wanted to separate from it.', acc: ['purify', 'reform', 'clean up', 'fix'] },
            { k: 'who', q: 'Who led about 1,000 Puritans to Massachusetts in 1630?', s: '{} led about 1,000 Puritans to Massachusetts in 1630.', a: 'John Winthrop', w: ['John Smith', 'John Rolfe', 'John White'], d: 'first governor of Massachusetts Bay Colony who spoke of a "city upon a hill"', t: 'winthrop', sol: 'Winthrop was the first governor of Massachusetts Bay Colony.', acc: ['John Winthrop', 'Winthrop'] },
            { k: 'what', q: 'What phrase did John Winthrop use for the model community he hoped to build?', s: 'John Winthrop said the Puritan colony should be a "{}", a model Christian community.', a: 'city upon a hill', w: ['lost colony', 'holy experiment', 'house of burgesses'], t: 'city hill', sol: 'Winthrop wanted a "city upon a hill" that others would admire.', acc: ['city upon a hill', 'a city upon a hill', 'city on a hill'] },
            { k: 'what', q: 'Which college, the first in the colonies, did the Puritans found in 1636?', s: 'In 1636, the Puritans founded {}, the first college in the colonies.', a: 'Harvard College', w: ['Yale College', 'the College of William and Mary', 'Plymouth College'], d: 'the first college in the colonies, founded in 1636', t: 'harvard', sol: 'Puritans valued education and founded Harvard College in 1636.', acc: ['Harvard', 'Harvard College'] },
            { k: 'when', q: 'In what year was Massachusetts Bay Colony founded?', s: 'The Puritans founded Massachusetts Bay Colony in {}.', a: '1630', w: ['1620', '1607', '1636'], d: 'the Puritans founded Massachusetts Bay Colony', t: 'mbc-date', sol: 'About 1,000 Puritans arrived in Massachusetts in 1630.', acc: ['1630'] },
            { k: 'what', q: 'What was the main business of New France?', s: 'New France focused on {}, because beaver pelts were valuable in Europe.', a: 'the fur trade', w: ['tobacco farming', 'gold mining', 'rice plantations'], t: 'fur trade', sol: 'French trappers and traders built New France around beaver pelts.', acc: ['fur trade', 'the fur trade', 'fur', 'furs', 'trading furs'] },
            { k: 'where', q: 'What Dutch town, founded in 1625, later became New York City?', s: 'In 1625, the Dutch founded {}, which later became New York City.', a: 'New Amsterdam', w: ['New France', 'St. Augustine', 'Plymouth'], d: 'Dutch trading town founded in 1625 that became New York City', t: 'new amsterdam', sol: 'New Amsterdam was renamed New York after England seized it in 1664.', acc: ['New Amsterdam'] },
            { k: 'when', q: 'In what year did England seize New Netherland and rename it New York?', s: 'England seized New Netherland in {} and renamed it New York.', a: '1664', w: ['1625', '1620', '1607'], d: 'England seized New Netherland and renamed it New York', t: '1664', sol: 'The Dutch colony became English New York in 1664.', acc: ['1664'] },
            { k: 'where', q: 'Which is the oldest continuously occupied European city in the United States?', s: '{}, founded in 1565, is the oldest continuously occupied European city in the United States.', a: 'St. Augustine, Florida', n: 'St. Augustine', w: ['Jamestown, Virginia', 'New Amsterdam', 'Plymouth, Massachusetts'], d: 'the oldest continuously occupied European city in the United States', t: 'st augustine', sol: 'Spain founded St. Augustine in 1565, before any English colony.', acc: ['St. Augustine', 'Saint Augustine', 'St Augustine', 'St. Augustine, Florida', 'St. Augustine Florida'] },
            { k: 'when', q: 'In what year did the Spanish found St. Augustine, Florida?', s: 'St. Augustine, Florida, was founded by the Spanish in {}.', a: '1565', w: ['1587', '1607', '1625'], d: 'the Spanish founded St. Augustine, Florida', t: 'st-aug-date', sol: 'St. Augustine dates from 1565, 42 years before Jamestown.', acc: ['1565'] },
            { k: 'who', q: 'Who were the key explorers of New France?', s: 'Key explorers of New France included {}.', a: 'Marquette, Joliet and La Salle', w: ['Cortés, Pizarro and de Soto', 'Smith, Rolfe and White', 'Hudson, Cabot and Winthrop'], t: 'french explorers', sol: 'Jacques Marquette, Louis Joliet and Robert de La Salle explored for France.', nt: true },
            { k: 'what', q: 'What kind of population did New Netherland have?', s: 'New Netherland was known for trade and a {} population that welcomed people of many backgrounds.', a: 'diverse', w: ['Puritan', 'tiny', 'all-Dutch'], t: 'dutch diverse', sol: 'The Dutch colony welcomed people of many backgrounds.', acc: ['diverse', 'mixed', 'varied'] },
            { k: 'what', q: 'What did Puritans do to people who disagreed with their beliefs?', s: 'Puritans {} people who disagreed with their beliefs.', a: 'banished or punished', w: ['welcomed', 'elected', 'paid'], t: 'intolerance', sol: 'Despite seeking freedom for themselves, Puritans did not tolerate other beliefs.', acc: ['banished or punished', 'banished', 'punished', 'punished or banished', 'punished and banished', 'banished and punished'] },
        ],
        causes: [
            { c: 'John White went back to England for supplies in August 1587 and could not return for three years', e: 'the Roanoke colonists were left on their own until 1590', t: 'white' },
            { c: 'Jamestown was built on swampy land', e: 'malaria and other illnesses killed many Jamestown colonists', t: 'jamestown-disease' },
            { c: 'many Jamestown colonists were gentlemen who did not know how to farm or hunt', e: 'Jamestown suffered from starvation in its early years', t: 'starving time' },
            { c: 'John Rolfe learned to grow tobacco in 1612', e: 'tobacco sales saved the Jamestown colony economically', t: 'rolfe' },
            { c: 'the Pilgrims wanted to practice their faith away from the Church of England', e: 'the Pilgrims sailed to America on the Mayflower in 1620', t: 'pilgrims' },
            { c: 'the Pilgrims needed rules for their new colony before landing', e: '41 men signed the Mayflower Compact', t: 'compact' },
            { c: 'Squanto taught the Pilgrims to plant corn, hunt and fish', e: 'the Pilgrims learned to grow corn and find food, and Plymouth survived its early years', t: 'squanto' },
            { c: 'Massasoit made a peace treaty with the Pilgrims', e: 'the Wampanoag and the Pilgrims agreed to defend each other for more than 50 years', t: 'massasoit' },
            { c: 'the Puritans valued education', e: 'the Puritans founded Harvard College in 1636', t: 'harvard' },
            { c: 'the Puritans did not tolerate other beliefs', e: 'people who disagreed were banished, and some founded new colonies', t: 'intolerance' },
            { c: 'beaver pelts were valuable in Europe', e: 'New France focused on the fur trade', t: 'fur trade' },
            { c: 'French colonists were trading partners of Native Americans', e: 'New France generally had better relations with Native Americans', t: 'french relations' },
            { c: 'England seized New Netherland in 1664', e: 'New Amsterdam was renamed New York', t: '1664' },
        ],
        events: [
            { t: 1565, y: '1565', e: 'The Spanish found St. Augustine, Florida', topic: 'st-aug-date' },
            { t: 1587, y: '1587', e: 'John White leads 117 colonists to Roanoke Island', topic: 'white' },
            { t: 1590, y: '1590', e: 'White returns to find Roanoke deserted', topic: 'roanoke-1590' },
            { t: 1607, y: '1607', e: 'The Virginia Company founds Jamestown', topic: 'jamestown-date' },
            { t: 1609.5, y: '1609–1610', e: 'The Starving Time at Jamestown', topic: 'starving-date' },
            { t: 1612, y: '1612', e: 'John Rolfe grows tobacco at Jamestown', topic: 'rolfe' },
            { t: 1619, y: '1619', e: 'The House of Burgesses is created and the first Africans arrive in Virginia', topic: '1619' },
            { t: 1620.09, y: 'September 1620', e: 'The Mayflower sails from England', topic: 'mayflower' },
            { t: 1620.11, y: 'November 1620', e: 'The Pilgrims sign the Mayflower Compact', topic: 'compact' },
            { t: 1621, y: '1621', e: 'The First Thanksgiving feast with the Wampanoag', topic: 'thanksgiving' },
            { t: 1625, y: '1625', e: 'The Dutch found New Amsterdam', topic: 'new amsterdam' },
            { t: 1630, y: '1630', e: 'John Winthrop leads the Puritans to Massachusetts Bay', topic: 'mbc-date' },
            { t: 1636, y: '1636', e: 'Harvard College is founded', topic: 'harvard' },
            { t: 1664, y: '1664', e: 'England seizes New Netherland and renames it New York', topic: '1664' },
        ],
        groups: [
            { label: 'colony', rev: 'Which of these belongs to the story of <b>{cat}</b>?', cats: ['Roanoke', 'Jamestown', 'Plymouth', 'Massachusetts Bay'], items: [
                ['John White', 0, 'white'], ['the word CROATOAN', 0, 'croatoan'], ['the Lost Colony', 0, 'lost colony'], ['117 colonists in 1587', 0, 'roanoke-place'],
                ['John Smith', 1, 'smith'], ['John Rolfe and tobacco', 1, 'rolfe'], ['the House of Burgesses', 1, 'burgesses'], ['the Starving Time', 1, 'starving time'], ['Pocahontas', 1, 'pocahontas'], ['the Virginia Company', 1, 'virginia company'],
                ['the Mayflower', 2, 'mayflower'], ['the Mayflower Compact', 2, 'compact'], ['Squanto', 2, 'squanto'], ['Massasoit', 2, 'massasoit'], ['the First Thanksgiving', 2, 'thanksgiving'], ['the Separatists', 2, 'pilgrims'],
                ['John Winthrop', 3, 'winthrop'], ['the Puritans', 3, 'puritans'], ['"city upon a hill"', 3, 'city hill'], ['Harvard College', 3, 'harvard'], ['a theocracy', 3, 'theocracy'], ['town meetings', 3, 'town meeting'],
            ] },
            { label: 'group', rev: 'Which of these describes the <b>{cat}</b>?', cats: ['Pilgrims', 'Puritans'], items: [
                ['wanted to separate from the Church of England', 0, 'pilgrims'], ['wanted to purify the Church of England', 1, 'puritans'], ['sailed on the Mayflower', 0, 'mayflower'], ['founded Plymouth in 1620', 0, 'plymouth-place'],
                ['founded Massachusetts Bay Colony in 1630', 1, 'mbc-date'], ['led by John Winthrop', 1, 'winthrop'], ['signed the Mayflower Compact', 0, 'compact'], ['founded Harvard College', 1, 'harvard'], ['also called Separatists', 0, 'pilgrims'], ['hoped to build a "city upon a hill"', 1, 'city hill'],
            ] },
        ],
        cards: [
            { t: 'The Lost Colony', p: 'England\'s first try at a colony came in 1587, when John White led 117 settlers to Roanoke Island, in present-day North Carolina. That August, White sailed back to England for supplies. When he finally returned in 1590, the settlers were gone. The only clue was the word CROATOAN carved on a post. No one knows what happened, so Roanoke is called the Lost Colony.', qs: [
                { q: 'Why did John White leave Roanoke in August 1587?', a: 'To get supplies from England', w: ['To bring more colonists', 'To fight the Spanish', 'To find gold'], sol: 'White went back to England for supplies and could not return until 1590.', topic: 'white' },
                { q: 'What word was carved on a post at the deserted colony?', a: 'CROATOAN', acc: ['CROATOAN', 'Croatoan'], sol: 'CROATOAN was the only clue White found.', topic: 'croatoan' },
            ] },
            { t: 'Jamestown Survives', p: 'In 1607, the Virginia Company founded Jamestown, the first permanent English colony. The swampy land bred disease, and many settlers were gentlemen who could not farm. Captain John Smith ordered that those who did not work would not eat. In the Starving Time of 1609–1610, only 60 of 500 colonists lived through the winter. Then John Rolfe grew tobacco, and selling it saved the colony.', qs: [
                { q: 'Which crop saved Jamestown?', a: 'tobacco', acc: ['tobacco'], sol: 'John Rolfe\'s tobacco sold well in Europe and saved the colony.', topic: 'tobacco' },
                { q: 'How many of the 500 colonists survived the Starving Time?', a: '60', w: ['6', '250', '400'], sol: 'Only 60 of 500 survived the winter of 1609–1610.', topic: 'starving time' },
            ] },
            { t: 'The Mayflower Compact', p: 'The Pilgrims were Separatists who wanted to worship away from the Church of England. In September 1620, 102 passengers left England on the Mayflower. Storms blew them off course to Cape Cod. Before landing, 41 men signed the Mayflower Compact, promising to form a government and obey laws made for the good of all. It was an early step toward self-government in America.', qs: [
                { q: 'What did the men who signed the Mayflower Compact promise?', a: 'To form a government and obey laws for the good of all', w: ['To return to England within a year', 'To pay the Virginia Company', 'To rejoin the Church of England'], sol: 'The Compact was an agreement to govern themselves.', topic: 'compact' },
                { q: 'Where did storms blow the Mayflower?', a: 'Cape Cod', acc: ['Cape Cod', 'to Cape Cod'], sol: 'Cape Cod was not the Pilgrims\' intended destination.', topic: 'cape cod' },
            ] },
            { t: 'Help from the Wampanoag', p: 'About half of the Plymouth colonists died in their first winter. In spring, a Wampanoag man named Squanto, who had learned English after being kidnapped by traders, showed the Pilgrims how to plant corn with fish as fertilizer and where to hunt and fish. Massasoit, the Wampanoag chief, made a peace treaty with them. In the fall of 1621, the settlers and about 90 Wampanoag shared a three-day harvest feast.', qs: [
                { q: 'Who was Massasoit?', a: 'The Wampanoag chief who made a peace treaty with the Pilgrims', w: ['The Pilgrim who signed the Compact first', 'An English trader who kidnapped Squanto', 'The captain of the Mayflower'], sol: 'Massasoit\'s treaty with the Pilgrims lasted more than 50 years.', topic: 'massasoit' },
                { q: 'What did Squanto teach the Pilgrims to use as fertilizer for corn?', a: 'fish', acc: ['fish', 'dead fish'], sol: 'Squanto showed them how to plant corn with fish as fertilizer.', topic: 'squanto' },
            ] },
            { t: 'A City upon a Hill', p: 'The Puritans did not want to leave the Church of England; they wanted to purify it. In 1630, John Winthrop led about 1,000 Puritans to Massachusetts Bay. He hoped the colony would be a city upon a hill, a model Christian community. Church leaders held political power, men voted at town meetings, and in 1636 the colony founded Harvard College. But Puritans punished or banished anyone who disagreed with them.', qs: [
                { q: 'How were the Puritans different from the Pilgrims?', a: 'They wanted to purify the Church of England, not leave it', w: ['They sailed on the Mayflower', 'They settled in Virginia', 'They refused to build schools'], sol: 'Pilgrims separated from the church; Puritans wanted to purify it.', topic: 'puritans' },
                { q: 'What happened to people who disagreed with the Puritans?', a: 'They were punished or banished', w: ['They were elected to office', 'They were sent to Harvard', 'They were given land'], sol: 'The Puritans did not tolerate other beliefs.', topic: 'intolerance' },
            ] },
            { t: 'Other Colonial Powers', p: 'France built New France in Canada and Louisiana around the fur trade, since beaver pelts sold well in Europe. Its trappers and traders usually got along with their Native American partners. The Dutch founded New Amsterdam in 1625, a trading town that welcomed many backgrounds; England seized it in 1664 and renamed it New York. Spain founded St. Augustine, Florida, in 1565, the oldest continuously occupied European city in the United States.', qs: [
                { q: 'Why did France build its colony around furs?', a: 'Beaver pelts were valuable in Europe', w: ['Furs were needed for Spanish missions', 'The French could not grow crops', 'England demanded furs as taxes'], sol: 'The fur trade in beaver pelts was the focus of New France.', topic: 'fur trade' },
                { q: 'What did England rename New Amsterdam?', a: 'New York', acc: ['New York', 'New York City'], sol: 'England seized New Netherland in 1664 and renamed New Amsterdam New York.', topic: '1664' },
            ] },
        ],
        open: [
            { q: 'Explain why Jamestown nearly failed in its first years, and what finally saved it.', sample: 'Jamestown was built on swampy land, so disease spread, and many colonists were gentlemen who could not farm, so people starved. In the Starving Time only 60 of 500 survived. John Rolfe\'s tobacco finally saved the colony because it sold well in Europe.', check: ['Gives two problems (disease, starvation, conflict)', 'Explains that tobacco saved the colony', 'Complete sentences'], topic: 'tobacco' },
            { q: 'What was the Mayflower Compact, and why is it called an important step toward self-government?', sample: 'The Mayflower Compact was an agreement signed by 41 men in November 1620 to form a government, make laws and obey them for the good of all. It was a step toward self-government because the colonists chose to rule themselves instead of waiting for orders from England.', check: ['Says it was an agreement to form a government and make laws', 'Explains that the colonists governed themselves', 'Complete sentences'], topic: 'compact' },
            { q: 'Describe two ways Squanto and the Wampanoag helped the Pilgrims survive.', sample: 'Squanto taught the Pilgrims to plant corn using fish as fertilizer and showed them how to hunt, fish and find safe food and water. Massasoit, the Wampanoag chief, made a peace treaty so the two groups would defend each other.', check: ['Gives two correct kinds of help', 'Names Squanto or Massasoit', 'Complete sentences'], topic: 'squanto' },
            { q: 'How were the Pilgrims and the Puritans alike, and how were they different?', sample: 'Both groups were religious and left England to practice their faith in Massachusetts. The Pilgrims were Separatists who wanted to leave the Church of England and founded Plymouth in 1620, while the Puritans wanted to purify the church and founded Massachusetts Bay in 1630.', check: ['Gives one way they were alike', 'Explains separate vs. purify', 'Complete sentences'], topic: 'puritans' },
            { q: 'Why is 1619 an important year in Virginia\'s history? Give two reasons.', sample: 'In 1619 Jamestown created the House of Burgesses, the first elected legislature in the colonies. The same year, the first Africans arrived in Virginia; at first they were indentured servants, but by the 1660s Virginia had made slavery legal.', check: ['Mentions the House of Burgesses', 'Mentions the first Africans arriving', 'Complete sentences'], topic: '1619' },
            { q: 'Compare how France and Spain treated Native Americans in their colonies.', sample: 'France focused on the fur trade, so Native Americans were trading partners and relations were generally better. Spain focused on converting Native Americans in missions and extracting wealth, and often treated them harshly through the encomienda system.', check: ['Describes French trading partnerships', 'Describes Spanish missions and the encomienda system', 'Complete sentences'], topic: 'french relations' },
            { q: 'What happened to the Roanoke colony, and why is it called the Lost Colony?', sample: 'John White left the Roanoke colonists in 1587 to get supplies. When he returned in 1590 everyone was gone, and only the word CROATOAN was carved on a post. It is called the Lost Colony because no one knows what happened to the people.', check: ['Mentions White leaving and returning in 1590', 'Mentions the word CROATOAN or the mystery', 'Complete sentences'], topic: 'lost colony' },
        ],
    };

    HW.register(historyBank(D));
})();
