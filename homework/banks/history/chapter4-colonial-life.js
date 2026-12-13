/* Homework: Chapter 4: Life in the Colonies — history/american-history/unit1/chapter4-colonial-life.html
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
        id: 'history/chapter4-colonial-life', title: 'Chapter 4: Life in the Colonies', short: 'Chapter 4',
        page: 'history/american-history/unit1/chapter4-colonial-life.html', icon: '🌾', color: '#8a5a1a',
        reminder: 'The 13 colonies formed three regions: New England (fishing, shipbuilding, town meetings), the Middle Colonies (the Breadbasket, diverse and tolerant) and the Southern Colonies (plantations, cash crops, slavery). Britain controlled trade through mercantilism and the Navigation Acts.',
        plan: { dates: 1, tf: 8 },
        terms: [
            ['Cash crop', 'Crop grown mainly for sale rather than for the farmer\'s own use', 'cash crop', ['cash crops']],
            ['Mercantilism', 'Economic system in which colonies exist to benefit the mother country', 'mercantilism'],
            ['Triangle Trade', 'Three-way trade route between New England, Africa and the West Indies', 'triangle trade', ['the Triangle Trade', 'triangular trade']],
            ['Middle Passage', 'The horrific voyage of enslaved Africans across the Atlantic Ocean', 'middle passage', ['the Middle Passage']],
            ['Indentured servant', 'Person who agreed to work for several years in exchange for passage to America', 'indentured servant', ['indentured servants']],
            ['Plantation', 'Large farm that specialized in growing one or two cash crops', 'plantation', ['plantations']],
            ['Gentry', 'The upper class of colonial society: large landowners, wealthy merchants and royal officials', 'gentry', ['the gentry', 'upper class']],
            ['Artisan', 'A skilled craftsperson, such as a blacksmith or a cooper', 'artisan', ['artisans', 'craftsman']],
            ['Breadbasket', 'Nickname for the Middle Colonies, which grew large amounts of wheat and grain', 'breadbasket', ['the Breadbasket', 'bread basket']],
            ['Navigation Acts', 'British laws that controlled colonial trade and allowed the colonies to trade only with Britain', 'navigation', ['the Navigation Acts', 'Navigation Act']],
            ['Quakers', 'Religious group that founded Pennsylvania and welcomed people of all religions', 'quakers', ['the Quakers', 'Quaker']],
            ['Town meeting', 'New England gathering where colonists discussed and voted directly on local issues', 'town meeting', ['town meetings', 'direct democracy']],
            ['Indigo', 'Plant that makes a valuable blue dye, grown as a cash crop in the Southern Colonies', 'indigo'],
            ['Cooper', 'Colonial craftsman who made barrels for shipping goods', 'cooper', ['a cooper']],
            ['Blacksmith', 'Colonial craftsman who made metal tools and horseshoes', 'blacksmith', ['a blacksmith']],
            ['Literacy', 'The ability to read and write; New England had the highest rates in the colonies', 'literacy'],
            ['Raw materials', 'Natural goods such as lumber, furs and tobacco that the colonies sent to Britain', 'raw materials', ['raw material']],
            ['Hierarchy', 'A ranking of groups from highest to lowest, such as the colonial social classes', 'hierarchy', ['a hierarchy']],
        ],
        facts: [
            { k: 'what', q: 'How many colonies had England established along the Atlantic coast by the 1700s?', s: 'By the 1700s, England had established {} colonies along the Atlantic coast of North America.', a: '13', w: ['3', '20', '50'], t: 'thirteen', sol: 'The 13 colonies were divided into three regions.', acc: ['13', 'thirteen'] },
            { k: 'what', q: 'Which colonies were the New England Colonies?', s: 'The New England Colonies were {}.', a: 'Massachusetts, Connecticut, Rhode Island and New Hampshire', w: ['New York, New Jersey, Pennsylvania and Delaware', 'Maryland, Virginia, North Carolina, South Carolina and Georgia', 'Florida, Texas and California'], t: 'ne-list', sol: 'New England had four colonies, all in the cold northeast.', nt: true },
            { k: 'what', q: 'Which colonies were the Middle Colonies?', s: 'The Middle Colonies were {}.', a: 'New York, New Jersey, Pennsylvania and Delaware', w: ['Massachusetts, Connecticut, Rhode Island and New Hampshire', 'Maryland, Virginia, North Carolina, South Carolina and Georgia', 'Quebec, Louisiana and Florida'], t: 'mid-list', sol: 'The four Middle Colonies lay between New England and the South.', nt: true },
            { k: 'what', q: 'Which colonies were the Southern Colonies?', s: 'The Southern Colonies were {}.', a: 'Maryland, Virginia, North Carolina, South Carolina and Georgia', w: ['Massachusetts, Connecticut, Rhode Island and New Hampshire', 'New York, New Jersey, Pennsylvania and Delaware', 'Florida, Alabama and Mississippi'], t: 'south-list', sol: 'There were five Southern Colonies, from Maryland down to Georgia.', nt: true },
            { k: 'what', q: 'What was the New England economy based on?', s: 'The New England economy was based on {}.', a: 'fishing, shipbuilding, lumber and trade', w: ['tobacco and rice plantations', 'wheat and grain farming', 'gold and silver mining'], t: 'ne-economy', sol: 'With a short growing season, New Englanders turned to the sea and the forests.', nt: true },
            { k: 'what', q: 'What was the climate of New England like?', s: 'New England had {}.', a: 'cold winters and a short growing season', w: ['a warm climate and a long growing season', 'a moderate climate good for farming', 'a dry desert climate'], t: 'ne-climate', sol: 'Cold winters and a short growing season made large-scale farming hard in New England.', nt: true },
            { k: 'what', q: 'How were New England towns governed?', s: 'New England towns were governed by {}, a form of direct democracy.', a: 'town meetings', n: 'town meetings', w: ['royal governors', 'plantation owners', 'the House of Burgesses'], d: 'the direct democracy of New England towns', t: 'town meeting', sol: 'At town meetings, colonists discussed and voted on local issues themselves.', acc: ['town meetings', 'a town meeting', 'town meeting'] },
            { k: 'what', q: 'Why did Puritans value education?', s: 'Puritans valued education so that everyone could {}.', a: 'read the Bible', w: ['become a merchant', 'vote in Parliament', 'grow tobacco'], t: 'bible', sol: 'Puritans wanted everyone to be able to read the Bible.', acc: ['read the Bible', 'read the bible', 'read'] },
            { k: 'what', q: 'What 1647 Massachusetts law required towns to establish schools?', s: 'In 1647, Massachusetts passed the "{}", requiring towns to establish schools.', a: 'Old Deluder Satan Act', n: 'the Old Deluder Satan Act', w: ['Navigation Acts', 'Mayflower Compact', 'Holy Experiment'], d: 'a 1647 Massachusetts law requiring towns to set up schools', t: 'deluder', sol: 'The Old Deluder Satan Act of 1647 required towns to set up schools.', acc: ['Old Deluder Satan Act', 'the Old Deluder Satan Act', 'Old Deluder Act'] },
            { k: 'where', q: 'Which region had the highest literacy rates in the colonies?', s: '{} had the highest literacy rates in the colonies.', a: 'New England', w: ['The Southern Colonies', 'The Middle Colonies', 'New France'], d: 'the region with the highest literacy rates, cold winters, and fishing and shipbuilding', t: 'literacy', sol: 'Puritan schools gave New England the highest literacy rates.', acc: ['New England', 'the New England Colonies', 'New England Colonies'] },
            { k: 'what', q: 'What nickname did the Middle Colonies earn by growing wheat and grain?', s: 'The Middle Colonies were called the "{}" because they grew wheat and grain.', a: 'Breadbasket', w: ['Holy Experiment', 'City upon a Hill', 'Fishing Grounds'], t: 'breadbasket', sol: 'The Middle Colonies grew the grain that fed the colonies, so they were the Breadbasket.', acc: ['Breadbasket', 'bread basket', 'the Breadbasket'] },
            { k: 'what', q: 'Which region had the most diverse society, with many nationalities and religions?', s: 'The {} had the most diverse society, with many nationalities and religions.', a: 'Middle Colonies', w: ['New England Colonies', 'Southern Colonies', 'Spanish missions'], t: 'diverse', sol: 'The Middle Colonies welcomed many nationalities and religions.', acc: ['Middle Colonies', 'the Middle Colonies', 'middle'] },
            { k: 'where', q: 'Which two cities became major port cities in the Middle Colonies?', s: '{} became major port cities in the Middle Colonies.', a: 'Philadelphia and New York', w: ['Boston and Salem', 'Charleston and Savannah', 'Jamestown and Williamsburg'], d: 'the two major port cities of the Middle Colonies', t: 'ports', sol: 'Philadelphia and New York grew into major ports.', acc: ['Philadelphia and New York', 'New York and Philadelphia'] },
            { k: 'who', q: 'Which Quaker founded Pennsylvania as a "holy experiment" in religious tolerance?', s: '{}, a Quaker, founded Pennsylvania as a "holy experiment" in religious tolerance.', a: 'William Penn', w: ['John Winthrop', 'Phillis Wheatley', 'John Smith'], d: 'Quaker who founded Pennsylvania as a "holy experiment" in religious tolerance', t: 'penn', sol: 'William Penn founded Pennsylvania and welcomed people of all religions.', acc: ['William Penn', 'Penn'] },
            { k: 'who', q: 'Which religious group founded Pennsylvania and welcomed all religions?', s: 'Pennsylvania was founded by the {}, who welcomed people of all religions.', a: 'Quakers', n: 'the Quakers', w: ['Puritans', 'Pilgrims', 'Catholics'], d: 'religious group that founded Pennsylvania and welcomed all religions', t: 'quakers', sol: 'William Penn and the Quakers made Pennsylvania a place of religious tolerance.', acc: ['Quakers', 'the Quakers', 'Quaker'] },
            { k: 'what', q: 'How did William Penn treat Native Americans?', s: 'William Penn treated Native Americans fairly and {}.', a: 'paid them for their land', w: ['forced them to work on plantations', 'banished them from Pennsylvania', 'sold them rum'], t: 'penn-natives', sol: 'Penn paid Native Americans for land instead of taking it.', nt: true },
            { k: 'where', q: 'Which colony became a refuge for persecuted people from Europe because it welcomed all religions?', s: '{} became a refuge for persecuted people from Europe because it welcomed all religions.', a: 'Pennsylvania', w: ['Massachusetts', 'Virginia', 'Georgia'], d: 'colony founded by Quakers that welcomed all religions', t: 'pennsylvania', sol: 'Pennsylvania\'s religious tolerance attracted persecuted people from Europe.', acc: ['Pennsylvania'] },
            { k: 'what', q: 'What was the Southern economy based on?', s: 'The economy of the Southern Colonies was based on large plantations growing {}.', a: 'cash crops such as tobacco, rice and indigo', n: 'cash crops', w: ['wheat and grain for bread', 'fish and lumber', 'furs and ships'], d: 'crops grown for sale, such as tobacco, rice and indigo', t: 'south-economy', sol: 'Southern plantations grew cash crops to sell: tobacco, rice and indigo.', nt: true },
            { k: 'where', q: 'In which colonies was tobacco the main cash crop?', s: 'Tobacco was the cash crop of {}.', a: 'Virginia and Maryland', w: ['South Carolina and Georgia', 'Massachusetts and Connecticut', 'New York and New Jersey'], d: 'the colonies whose cash crop was tobacco', t: 'tobacco', sol: 'Tobacco grew in Virginia and Maryland; rice grew farther south.', acc: ['Virginia and Maryland', 'Maryland and Virginia'] },
            { k: 'where', q: 'In which colonies was rice grown in swampy lowlands?', s: 'Rice was grown in the swampy lowlands of {}.', a: 'South Carolina and Georgia', w: ['Virginia and Maryland', 'Pennsylvania and Delaware', 'Rhode Island and New Hampshire'], d: 'the colonies where rice grew in swampy lowlands', t: 'rice', sol: 'Rice needs wet lowlands, found in South Carolina and Georgia.', acc: ['South Carolina and Georgia', 'Georgia and South Carolina'] },
            { k: 'what', q: 'What was indigo used to make?', s: 'Indigo was a plant used to make a valuable {}.', a: 'blue dye', w: ['sweet syrup', 'strong rope', 'cooking oil'], t: 'indigo', sol: 'Indigo made blue dye that was very valuable for textiles.', acc: ['blue dye', 'dye', 'blue dye for textiles', 'blue dye for cloth'] },
            { k: 'who', q: 'Who belonged to the colonial upper class, the gentry?', s: 'The gentry, the colonial upper class, were {}.', a: 'large landowners, wealthy merchants and royal officials', n: 'the gentry', w: ['small farmers and artisans', 'indentured servants and sailors', 'enslaved Africans'], d: 'the upper class, with political power and social prestige', t: 'gentry', sol: 'The gentry had political power and social prestige.', nt: true },
            { k: 'who', q: 'Who made up the colonial middle class, the largest group of colonists?', s: 'Most colonists belonged to the middle class: {}.', a: 'small farmers, artisans and shop owners', n: 'the middle class', w: ['large landowners and royal officials', 'indentured servants and laborers', 'enslaved Africans'], d: 'the largest group: small farmers, artisans, craftsmen and shop owners', t: 'middle class', sol: 'Most colonists were small farmers, artisans, craftsmen or shop owners.', nt: true },
            { k: 'who', q: 'Who made up the colonial lower class?', s: 'The colonial lower class, who worked for others but were free, were {}.', a: 'indentured servants, laborers and sailors', n: 'the lower class', w: ['wealthy merchants and royal officials', 'small farmers and shop owners', 'enslaved Africans'], d: 'indentured servants, laborers and sailors, who worked for others but were free', t: 'lower class', sol: 'The lower class worked for others but, unlike enslaved people, were free.', nt: true },
            { k: 'what', q: 'How were enslaved people treated under colonial law?', s: 'Enslaved people were considered {} with no legal rights.', a: 'property', w: ['citizens', 'servants under contract', 'members of the gentry'], t: 'enslaved status', sol: 'Enslaved people had no rights and were treated as property, the lowest position in society.', acc: ['property'] },
            { k: 'what', q: 'Which colonial craftsman made barrels for shipping goods?', s: 'A colonial {} made barrels for shipping goods.', a: 'cooper', w: ['miller', 'blacksmith', 'printer'], t: 'cooper', sol: 'Coopers made the barrels that goods were shipped in.', acc: ['cooper'] },
            { k: 'what', q: 'Which colonial craftsman made metal tools and horseshoes?', s: 'A colonial {} made metal tools and horseshoes.', a: 'blacksmith', w: ['cooper', 'tailor', 'miller'], t: 'blacksmith', sol: 'Blacksmiths worked metal into tools and horseshoes.', acc: ['blacksmith'] },
            { k: 'what', q: 'Which colonial worker ground grain into flour?', s: 'A colonial {} ground grain into flour.', a: 'miller', w: ['cooper', 'merchant', 'printer'], t: 'miller', sol: 'Millers ground grain into flour.', acc: ['miller'] },
            { k: 'what', q: 'What job did most colonists have?', s: 'Most colonists worked as {}.', a: 'farmers', w: ['merchants', 'sailors', 'printers'], t: 'farmers', sol: 'Most colonists were farmers.', acc: ['farmers', 'farmer'] },
            { k: 'what', q: 'Under mercantilism, why did the colonies exist?', s: 'Under mercantilism, colonies existed to {}.', a: 'benefit the mother country, Britain', w: ['govern themselves', 'trade freely with any nation', 'become independent'], t: 'mercantilism', sol: 'Mercantilism said colonies existed to make the mother country rich.', nt: true },
            { k: 'what', q: 'Under mercantilism, what did the colonies send to Britain?', s: 'Under mercantilism, the colonies sent {} to Britain, and Britain sold manufactured goods back.', a: 'raw materials', w: ['manufactured goods', 'soldiers', 'gold coins'], t: 'raw materials', sol: 'Colonies provided raw materials; Britain sold manufactured goods back to them.', acc: ['raw materials', 'raw material', 'natural resources'] },
            { k: 'what', q: 'What did ships carry from New England to Africa on the first leg of the Triangle Trade?', s: 'In the Triangle Trade, ships left New England carrying {} to trade in Africa.', a: 'rum and manufactured goods', w: ['molasses and sugar', 'tobacco and rice', 'furs and fish'], t: 'leg1', sol: 'Rum and manufactured goods were traded in Africa for enslaved people.', acc: ['rum and manufactured goods', 'rum', 'rum and goods', 'manufactured goods and rum'] },
            { k: 'what', q: 'What did ships bring back to New England on the last leg of the Triangle Trade?', s: 'Ships returned to New England with {}, which were made into rum.', a: 'molasses and sugar', w: ['rum and guns', 'enslaved Africans', 'tobacco and indigo'], t: 'leg3', sol: 'Molasses and sugar from the West Indies were made into rum in New England.', acc: ['molasses and sugar', 'sugar and molasses', 'molasses', 'sugar'] },
            { k: 'what', q: 'What was the Middle Passage?', s: 'The {} was the horrific voyage of enslaved Africans across the Atlantic.', a: 'Middle Passage', n: 'the Middle Passage', w: ['Triangle Trade', 'Navigation Act', 'Breadbasket'], d: 'the voyage on which about 15–20% of enslaved Africans died', t: 'middle passage', sol: 'The Middle Passage was the second leg of the Triangle Trade, from Africa to the Americas.', acc: ['Middle Passage', 'the Middle Passage'] },
            { k: 'what', q: 'About what share of enslaved Africans died during the Middle Passage?', s: 'About {} of the Africans died during the Middle Passage.', a: '15–20%', w: ['1–2%', '50%', '90%'], t: 'passage-deaths', sol: 'About 15–20% died from disease, starvation or suicide in the cramped holds.', acc: ['15-20%', '15 to 20 percent', '15-20 percent', '15–20%', '15 to 20%', 'about 15-20%', '15 percent to 20 percent'] },
            { k: 'what', q: 'What laws did Britain pass to control colonial trade?', s: 'Britain passed the {} to control colonial trade.', a: 'Navigation Acts', n: 'the Navigation Acts', w: ['Old Deluder Satan Act', 'Mayflower Compact', 'Triangle Trade'], d: 'British laws saying colonies could trade only with Britain, on English ships', t: 'navigation', sol: 'The Navigation Acts limited whom the colonies could trade with.', acc: ['Navigation Acts', 'the Navigation Acts', 'Navigation Act'] },
            { k: 'what', q: 'Under the Navigation Acts, with whom could the colonies trade?', s: 'Under the Navigation Acts, the colonies could trade only with {}.', a: 'Britain', w: ['France', 'Spain', 'the Netherlands'], t: 'nav-britain', sol: 'The colonies could trade only with Britain, on English ships.', acc: ['Britain', 'England', 'Great Britain'] },
            { k: 'when', q: 'In what year did the first Africans arrive in Virginia?', s: 'The first Africans arrived in Virginia in {}, as indentured servants.', a: '1619', w: ['1607', '1647', '1750'], d: 'the first Africans arrived in Virginia as indentured servants', t: '1619', sol: 'The first Africans came to Virginia in 1619.', acc: ['1619'] },
            { k: 'when', q: 'When did the colonies pass laws making slavery permanent and hereditary?', s: 'In the {}, colonies passed laws making slavery permanent and hereditary.', a: '1640s–1660s', w: ['1600s–1610s', '1770s', '1750s'], d: 'colonies passed laws making slavery permanent and hereditary', t: 'slavery-laws', sol: 'Between the 1640s and 1660s, laws made slavery lifelong and passed to children.', acc: ['1640s-1660s', '1640s to 1660s', '1640s', '1660s', '1640s–1660s', '1640s and 1660s'] },
            { k: 'when', q: 'By what year did about 200,000 enslaved Africans live in the colonies?', s: 'By {}, about 200,000 enslaved Africans lived in the colonies.', a: '1750', w: ['1619', '1660', '1700'], d: 'about 200,000 enslaved Africans lived in the colonies', t: '1750', sol: 'By 1750 slavery was entrenched, with about 200,000 enslaved people.', acc: ['1750'] },
            { k: 'what', q: 'About how many enslaved Africans lived in the colonies by 1750?', s: 'By 1750, about {} enslaved Africans lived in the colonies.', a: '200,000', w: ['2,000', '20,000', '2 million'], t: '1750-count', sol: 'About 200,000 enslaved Africans lived in the colonies by 1750.', acc: ['200,000', '200000', 'two hundred thousand', 'about 200,000', '200 000'] },
            { k: 'who', q: 'Who became the first published African American poet?', s: '{}, kidnapped from West Africa as a child, became the first published African American poet.', a: 'Phillis Wheatley', w: ['Pocahontas', 'William Penn', 'Squanto'], d: 'enslaved African who became the first published African American poet', t: 'wheatley', sol: 'Wheatley\'s poetry proved that enslaved people had intellect and talent equal to anyone.', acc: ['Phillis Wheatley', 'Wheatley', 'Phyllis Wheatley'] },
            { k: 'where', q: 'In which city did the Wheatley family teach Phillis Wheatley to read and write?', s: 'Phillis Wheatley was purchased by the Wheatley family in {}, who taught her to read and write.', a: 'Boston', w: ['Charleston', 'Philadelphia', 'Jamestown'], d: 'the city where Phillis Wheatley learned to read and write', t: 'wheatley-boston', sol: 'The Wheatley family of Boston taught her to read and write.', acc: ['Boston'] },
            { k: 'what', q: 'How did enslaved people resist slavery?', s: 'Enslaved people resisted slavery by {}.', a: 'working slowly, breaking tools and running away', w: ['voting against their owners', 'moving to New England', 'joining the gentry'], t: 'resistance', sol: 'Enslaved people worked slowly, broke tools and ran away; some attempted armed rebellions.', nt: true },
            { k: 'what', q: 'How many days a week did enslaved Africans work, from sunrise to sunset?', s: 'Enslaved Africans worked from sunrise to sunset, {} a week.', a: 'six days', w: ['three days', 'five days', 'seven days'], t: 'workweek', sol: 'Enslaved people worked six days a week from sunrise to sunset.', acc: ['six days', '6 days', 'six', '6'] },
            { k: 'when', q: 'In what year did Massachusetts pass the Old Deluder Satan Act?', s: 'Massachusetts passed the Old Deluder Satan Act, requiring towns to establish schools, in {}.', a: '1647', w: ['1619', '1750', '1700'], d: 'Massachusetts required towns to establish schools', t: 'deluder-date', sol: 'The Old Deluder Satan Act was passed in 1647.', acc: ['1647'] },
            { k: 'what', q: 'In colonial families, who learned the father\'s trade?', s: 'In colonial families, {} learned their father\'s trade while girls learned household skills.', a: 'boys', w: ['girls', 'servants', 'apprentice merchants'], t: 'family roles', sol: 'Boys learned their father\'s trade; girls learned household skills.', acc: ['boys', 'sons', 'the boys'] },
        ],
        causes: [
            { c: 'New England had cold winters and a short growing season', e: 'New Englanders turned to fishing, shipbuilding, lumber and trade', t: 'ne-economy' },
            { c: 'Puritans wanted everyone to be able to read the Bible', e: 'Massachusetts required towns to set up schools, and New England had the highest literacy rates', t: 'bible' },
            { c: 'the Middle Colonies had a moderate climate that was good for farming', e: 'they grew so much wheat and grain that they were called the Breadbasket', t: 'breadbasket' },
            { c: 'William Penn founded Pennsylvania as a "holy experiment" in religious tolerance', e: 'Pennsylvania became a refuge for persecuted people from Europe', t: 'penn' },
            { c: 'the Southern Colonies had a warm climate and a long growing season', e: 'large Southern plantations grew cash crops like tobacco, rice and indigo', t: 'south-economy' },
            { c: 'Southern plantations needed huge amounts of labor to grow cash crops', e: 'the South relied heavily on slavery', t: 'slavery-south' },
            { c: 'Britain followed mercantilism', e: 'the colonies sent raw materials to Britain and bought British manufactured goods', t: 'mercantilism' },
            { c: 'Britain passed the Navigation Acts', e: 'colonial goods had to be shipped on English ships, and colonists resented the restrictions', t: 'navigation' },
            { c: 'ships returned to New England with molasses and sugar', e: 'New Englanders made the molasses and sugar into rum', t: 'leg3' },
            { c: 'children were seen as economic assets who helped with work', e: 'colonial families were large', t: 'family roles' },
            { c: 'the Wheatley family in Boston taught Phillis Wheatley to read and write', e: 'Phillis Wheatley became the first published African American poet', t: 'wheatley' },
            { c: 'enslaved Africans were chained in cramped, dark cargo holds on the Middle Passage', e: 'about 15–20% of the captives died during the voyage', t: 'middle passage' },
            { c: 'enslaved people preserved music, stories and traditions from Africa', e: 'African American culture survived despite oppression', t: 'resistance' },
        ],
        events: [
            { t: 1619, y: '1619', e: 'The first Africans arrive in Virginia as indentured servants', topic: '1619' },
            { t: 1644, y: '1644', e: 'William Penn is born', topic: 'penn' },
            { t: 1647, y: '1647', e: 'Massachusetts passes the Old Deluder Satan Act requiring schools', topic: 'deluder-date' },
            { noOrder: true, t: 1650, y: '1640s–1660s', e: 'Colonies pass laws making slavery permanent and hereditary', topic: 'slavery-laws' },
            { t: 1681, e: 'William Penn founds Pennsylvania', topic: 'pennsylvania' },
            { noOrder: true, t: 1700, y: 'the 1700s', e: 'Slavery becomes entrenched on Southern plantations', topic: 'slavery-south' },
            { t: 1718, y: '1718', e: 'William Penn dies', topic: 'penn' },
            { t: 1750, y: 'by 1750', e: 'About 200,000 enslaved Africans live in the colonies', topic: '1750' },
            { t: 1753, y: 'about 1753', e: 'Phillis Wheatley is born in West Africa', topic: 'wheatley' },
            { t: 1773, e: 'Phillis Wheatley\'s poems are published; she is the first published African American poet', topic: 'wheatley' },
            { t: 1784, y: '1784', e: 'Phillis Wheatley dies', topic: 'wheatley' },
        ],
        groups: [
            { label: 'region', rev: 'Which of these belongs to the <b>{cat}</b>?', cats: ['New England Colonies', 'Middle Colonies', 'Southern Colonies'], items: [
                ['Massachusetts', 0, 'ne-list'], ['Connecticut', 0, 'ne-list'], ['Rhode Island', 0, 'ne-list'], ['New Hampshire', 0, 'ne-list'],
                ['New York', 1, 'mid-list'], ['New Jersey', 1, 'mid-list'], ['Pennsylvania', 1, 'mid-list'], ['Delaware', 1, 'mid-list'],
                ['Maryland', 2, 'south-list'], ['Virginia', 2, 'south-list'], ['North Carolina', 2, 'south-list'], ['South Carolina', 2, 'south-list'], ['Georgia', 2, 'south-list'],
                ['fishing and shipbuilding', 0, 'ne-economy'], ['town meetings', 0, 'town meeting'], ['the highest literacy rates', 0, 'literacy'], ['cold winters and a short growing season', 0, 'ne-climate'],
                ['the "Breadbasket"', 1, 'breadbasket'], ['the most diverse population', 1, 'diverse'], ['the ports of Philadelphia and New York', 1, 'ports'], ['William Penn and the Quakers', 1, 'penn'],
                ['cash crops: tobacco, rice and indigo', 2, 'south-economy'], ['large plantations worked by enslaved people', 2, 'slavery-south'], ['a warm climate and a long growing season', 2, 'south-climate'], ['rice grown in swampy lowlands', 2, 'rice'],
            ] },
            { label: 'social class', rev: 'Which of these belonged to the <b>{cat}</b>?', cats: ['gentry', 'middle class', 'lower class', 'enslaved people'], items: [
                ['large landowners', 0, 'gentry'], ['wealthy merchants', 0, 'gentry'], ['royal officials', 0, 'gentry'],
                ['small farmers', 1, 'middle class'], ['artisans and craftsmen', 1, 'middle class'], ['shop owners', 1, 'middle class'],
                ['indentured servants', 2, 'lower class'], ['laborers', 2, 'lower class'], ['sailors', 2, 'lower class'],
                ['Africans considered property with no rights', 3, 'enslaved status'], ['people who could be sold and separated from their families', 3, 'enslaved status'],
            ] },
            { label: 'leg of the Triangle Trade', rev: 'Which of these happened on <b>{cat}</b>?', cats: ['Leg 1: New England to Africa', 'Leg 2: the Middle Passage', 'Leg 3: back to New England'], items: [
                ['ships carry rum and manufactured goods', 0, 'leg1'], ['goods are traded for enslaved Africans', 0, 'leg1'],
                ['enslaved Africans are carried to the West Indies', 1, 'middle passage'], ['about 15–20% of the captives die', 1, 'passage-deaths'],
                ['ships bring back molasses and sugar', 2, 'leg3'], ['molasses is made into rum', 2, 'leg3'],
            ] },
        ],
        cards: [
            { t: 'Three Regions', p: 'By the 1700s, England had 13 colonies along the Atlantic coast, in three regions. New England, with cold winters and a short growing season, lived by fishing, shipbuilding, lumber and trade. The Middle Colonies had a moderate climate, grew so much wheat that they were called the Breadbasket, and had the most diverse people. The Southern Colonies, warm with a long growing season, grew cash crops on large plantations.', qs: [
                { q: 'Why were the Middle Colonies called the Breadbasket?', a: 'They grew large amounts of wheat and grain', w: ['They baked bread for the British army', 'They had the most bakeries', 'They traded bread for furs'], sol: 'A moderate climate let the Middle Colonies grow wheat and grain.', topic: 'breadbasket' },
                { q: 'Which region lived by fishing, shipbuilding, lumber and trade?', a: 'New England', acc: ['New England', 'the New England Colonies', 'New England Colonies'], sol: 'New England\'s short growing season pushed people toward the sea and the forests.', topic: 'ne-economy' },
            ] },
            { t: 'Schools and Tolerance', p: 'Puritans in New England wanted everyone to read the Bible, so in 1647 Massachusetts passed the Old Deluder Satan Act, requiring towns to set up schools. New England soon had the highest literacy rates in the colonies. In the Middle Colonies, the Quaker William Penn founded Pennsylvania as a holy experiment in religious tolerance. He paid Native Americans for their land, and persecuted Europeans found refuge there.', qs: [
                { q: 'Why did the Puritans want towns to set up schools?', a: 'So everyone could read the Bible', w: ['So children could learn to trade furs', 'So the colony could train sailors', 'So boys could become royal officials'], sol: 'Reading the Bible was the Puritans\' reason for valuing education.', topic: 'bible' },
                { q: 'Who founded Pennsylvania?', a: 'William Penn', acc: ['William Penn', 'Penn'], sol: 'William Penn, a Quaker, founded Pennsylvania.', topic: 'penn' },
            ] },
            { t: 'Cash Crops and Classes', p: 'Southern planters grew cash crops to sell: tobacco in Virginia and Maryland, rice in the swampy lowlands of South Carolina and Georgia, and indigo for blue dye. Colonial society was a hierarchy. The gentry, large landowners and wealthy merchants, held power. Most colonists were middle-class farmers, artisans and shop owners. Below them were free laborers and indentured servants, and at the bottom were enslaved people, treated as property.', qs: [
                { q: 'According to the passage, what was indigo used for?', a: 'Making blue dye', w: ['Feeding farm animals', 'Building ships', 'Sweetening rum'], sol: 'Indigo was a blue dye plant valuable for textiles.', topic: 'indigo' },
                { q: 'To which class did most colonists belong?', a: 'The middle class', w: ['The gentry', 'The lower class', 'The enslaved class'], sol: 'Most colonists were middle-class farmers, artisans and shop owners.', topic: 'middle class' },
            ] },
            { t: 'Mercantilism and the Navigation Acts', p: 'Britain followed mercantilism, the idea that colonies exist to benefit the mother country. The colonies shipped raw materials to Britain, and Britain sold manufactured goods back. To keep control, Parliament passed the Navigation Acts: colonists could trade only with Britain, goods had to travel on English ships, and some products could be sold only to Britain. Colonists resented these rules.', qs: [
                { q: 'What did the colonies ship to Britain?', a: 'raw materials', acc: ['raw materials', 'raw material', 'natural resources'], sol: 'Under mercantilism the colonies sent raw materials and bought manufactured goods.', topic: 'raw materials' },
                { q: 'Which rule was part of the Navigation Acts?', a: 'Goods had to travel on English ships', w: ['Colonists had to attend town meetings', 'Towns had to build schools', 'Colonists could trade with any country'], sol: 'The Navigation Acts limited colonial trade to Britain and English ships.', topic: 'navigation' },
            ] },
            { t: 'The Triangle Trade', p: 'A three-way trade crossed the Atlantic. Ships left New England with rum and manufactured goods and traded them in Africa for enslaved people. On the second leg, the Middle Passage, captives were chained in cramped, dark holds, and about 15 to 20 percent died before reaching the West Indies or the colonies. The ships then returned to New England with molasses and sugar, which were made into rum.', qs: [
                { q: 'What was the Middle Passage?', a: 'The voyage of enslaved Africans across the Atlantic', w: ['The trip from New England to Africa', 'The road between Philadelphia and New York', 'The return voyage carrying molasses'], sol: 'The Middle Passage was the second leg, from Africa to the Americas.', topic: 'middle passage' },
                { q: 'What did the ships bring back to New England?', a: 'molasses and sugar', acc: ['molasses and sugar', 'sugar and molasses', 'molasses', 'sugar'], sol: 'Molasses and sugar were made into rum for the next voyage.', topic: 'leg3' },
            ] },
            { t: 'Life Under Slavery', p: 'By 1750, about 200,000 enslaved Africans lived in the colonies. They worked from sunrise to sunset six days a week, could be sold away from their families, and had no legal rights. Yet they kept their humanity: they preserved African music and stories, built strong family bonds, and resisted by working slowly, breaking tools and running away. Phillis Wheatley, enslaved in Boston, became the first published African American poet.', qs: [
                { q: 'About how many enslaved Africans lived in the colonies by 1750?', a: '200,000', w: ['2,000', '20,000', '2 million'], sol: 'The passage says about 200,000 by 1750.', topic: '1750-count' },
                { q: 'Name one way the passage says enslaved people resisted slavery.', a: 'running away', acc: ['running away', 'ran away', 'run away', 'working slowly', 'worked slowly', 'work slowly', 'breaking tools', 'broke tools', 'break tools', 'they ran away', 'they worked slowly', 'they broke tools', 'by running away', 'by working slowly', 'by breaking tools'], sol: 'Working slowly, breaking tools and running away were all forms of resistance.', topic: 'resistance' },
            ] },
        ],
        open: [
            { q: 'Compare the New England and Southern Colonies. Explain how climate shaped the economy of each.', sample: 'New England had cold winters and a short growing season, so people fished, built ships and traded lumber. The South was warm with a long growing season, so planters grew cash crops like tobacco and rice on large plantations worked by enslaved people.', check: ['Describes New England\'s climate and economy', 'Describes the South\'s climate and plantations', 'Complete sentences'], topic: 'ne-economy' },
            { q: 'Explain mercantilism in your own words, and tell how the Navigation Acts helped Britain follow it.', sample: 'Mercantilism meant the colonies existed to make Britain rich: they sent raw materials to Britain and bought British manufactured goods. The Navigation Acts enforced this by letting the colonies trade only with Britain and only on English ships.', check: ['Explains that colonies existed to benefit Britain', 'Connects the Navigation Acts to controlling trade', 'Complete sentences'], topic: 'mercantilism' },
            { q: 'Describe the three legs of the Triangle Trade.', sample: 'First, ships left New England with rum and manufactured goods and traded them in Africa for enslaved people. Second, on the Middle Passage, enslaved Africans were carried to the West Indies and the colonies and sold. Third, ships returned to New England with molasses and sugar, which were made into rum.', check: ['Names all three legs in order', 'Mentions the Middle Passage', 'Complete sentences'], topic: 'triangle trade' },
            { q: 'Why was the Middle Passage one of history\'s greatest tragedies? Give two details.', sample: 'Enslaved Africans were chained in cramped, dark cargo holds for the whole voyage across the Atlantic. Many died of disease or starvation, and about 15–20% did not survive the trip.', check: ['Gives two correct details about conditions', 'Mentions the deaths (about 15–20%)', 'Complete sentences'], topic: 'middle passage' },
            { q: 'Describe the social classes of colonial society from top to bottom.', sample: 'At the top was the gentry: large landowners, wealthy merchants and royal officials with political power. Most colonists were in the middle class of small farmers, artisans and shop owners. The lower class of indentured servants, laborers and sailors was free but worked for others, and enslaved people, treated as property, were at the bottom.', check: ['Lists all four groups in order', 'Gives an example of who was in each', 'Complete sentences'], topic: 'gentry' },
            { q: 'Explain two ways enslaved Africans resisted slavery or kept their culture alive.', sample: 'Enslaved people resisted by working slowly, breaking tools and running away. They also kept their culture alive by preserving African music, stories and traditions and by building strong family bonds.', check: ['Gives one form of resistance', 'Gives one way culture was preserved', 'Complete sentences'], topic: 'resistance' },
            { q: 'Why did William Penn call Pennsylvania a "holy experiment"? What made the Middle Colonies different from the others?', sample: 'Penn, a Quaker, wanted to test whether people of all religions could live together in peace, so Pennsylvania welcomed everyone and became a refuge for the persecuted. The Middle Colonies were the most diverse, with many nationalities and religions, and big port cities like Philadelphia and New York.', check: ['Explains religious tolerance in Pennsylvania', 'Mentions diversity of the Middle Colonies', 'Complete sentences'], topic: 'penn' },
        ],
    };

    HW.register(historyBank(D));
})();
