/* Homework: Chapter 6: The American Revolution — history/american-history/unit2/chapter6-american-revolution.html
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
        id: 'history/chapter6-american-revolution', title: 'Chapter 6: The American Revolution', short: 'Chapter 6',
        page: 'history/american-history/unit2/chapter6-american-revolution.html', icon: '🗽', color: '#1e6fb8',
        reminder: 'The Declaration of Independence was approved on July 4, 1776. Trenton (December 1776) lifted morale, Saratoga (1777) brought France into the war, the army survived Valley Forge (1777–1778), Cornwallis surrendered at Yorktown (October 19, 1781) and the Treaty of Paris (1783) recognized American independence.',
        terms: [
            ['Second Continental Congress', 'Meeting of colonial delegates that created the Continental Army and approved independence', 'second continental congress', ['the Second Continental Congress']],
            ['Continental Army', 'American military force during the Revolution, commanded by George Washington', 'continental army', ['the Continental Army']],
            ['Declaration of Independence', 'Document declaring American independence from Britain (July 4, 1776)', 'declaration', ['the Declaration of Independence', 'the Declaration']],
            ['Loyalists (Tories)', 'Colonists who remained loyal to Britain', 'loyalists', ['Loyalists', 'Tories', 'Loyalists or Tories', 'Tories (Loyalists)']],
            ['Patriots (Whigs)', 'Colonists who supported independence', 'patriots', ['Patriots', 'Whigs', 'Patriots or Whigs', 'Whigs (Patriots)']],
            ['Hessians', 'German soldiers hired by Britain to fight in America', 'hessians', ['Hessian', 'the Hessians']],
            ['Turning point', 'Crucial moment that changes the course of events', 'turning point', ['a turning point']],
            ['Guerrilla warfare', 'Hit-and-run tactics using small, mobile forces', 'guerrilla warfare', ['guerrilla tactics', 'guerrilla war', 'guerilla warfare']],
            ['Treaty of Paris (1783)', 'Peace treaty ending the Revolutionary War and recognizing American independence', 'treaty of paris', ['Treaty of Paris', 'the Treaty of Paris']],
            ['Commander-in-chief', 'The top commander of an army; George Washington\'s role in the Continental Army', 'commander-in-chief', ['commander in chief']],
            ['Olive Branch Petition', 'Request for peace sent by Congress to King George III, who rejected it', 'olive branch', ['the Olive Branch Petition']],
            ['Natural rights', 'Rights everyone is born with: life, liberty and the pursuit of happiness', 'natural rights', ['unalienable rights']],
            ['Consent of the governed', 'The idea that a government gets its power from the people it rules', 'consent', ['the consent of the governed', 'consent']],
            ['Grievances', 'Complaints; the Declaration listed 27 of them against King George III', 'grievances', ['grievance', 'complaints']],
            ['Pamphlet', 'A short printed booklet, such as Thomas Paine\'s "Common Sense"', 'pamphlet', ['pamphlets']],
            ['Morale', 'The confidence and spirit of a group, such as an army', 'morale'],
            ['Alliance', 'An agreement between nations to help each other, such as France and America in 1778', 'alliance', ['an alliance']],
            ['Siege', 'Surrounding a place so that no supplies or help can get in', 'siege', ['a siege']],
        ],
        facts: [
            { k: 'where', q: 'Where did the Second Continental Congress meet in May 1775?', s: 'The Second Continental Congress met in {} in May 1775.', a: 'Philadelphia', w: ['Boston', 'New York', 'Yorktown'], d: 'the Second Continental Congress met there in May 1775', t: 'second continental congress', sol: 'Like the First Continental Congress, the Second met in Philadelphia.', acc: ['Philadelphia', 'Philadelphia, Pennsylvania'] },
            { k: 'who', q: 'Whom did the Second Continental Congress choose as commander-in-chief?', s: 'The Second Continental Congress chose {} as commander-in-chief of the Continental Army.', a: 'George Washington', w: ['Thomas Jefferson', 'John Hancock', 'Benjamin Franklin'], d: 'commander of the Continental Army who kept it together through terrible hardships', t: 'washington', sol: 'Washington was not a brilliant strategist, but he kept the army and the revolution alive.', acc: ['George Washington', 'Washington'] },
            { k: 'what', q: 'What did the Olive Branch Petition ask King George III for?', s: 'The Olive Branch Petition asked King George III for {}.', a: 'peace', w: ['money', 'more soldiers', 'tea'], t: 'olive branch', sol: 'Congress still hoped for peace, but the king rejected the petition.', acc: ['peace', 'peace with Britain', 'an end to the fighting'] },
            { k: 'who', q: 'Who was chosen to write the Declaration of Independence?', s: '{} was chosen to write the Declaration of Independence.', a: 'Thomas Jefferson', w: ['John Adams', 'Benjamin Franklin', 'Thomas Paine'], d: 'Virginia delegate who wrote the Declaration of Independence at age 33', t: 'jefferson', sol: 'Jefferson, a Virginia delegate, wrote the Declaration in 17 days.', acc: ['Thomas Jefferson', 'Jefferson'] },
            { k: 'what', q: 'How old was Thomas Jefferson when he wrote the Declaration?', s: 'Jefferson was {} years old when he wrote the Declaration, one of the youngest delegates.', a: '33', w: ['17', '50', '81'], t: 'jefferson', sol: 'At 33, Jefferson was one of the youngest delegates in Congress.', acc: ['33', 'thirty-three', 'thirty three'] },
            { k: 'what', q: 'Which president of the United States did Thomas Jefferson later become?', s: 'Thomas Jefferson later became the {} President of the United States.', a: '3rd', w: ['1st', '2nd', '4th'], t: 'jefferson', sol: 'Jefferson was the third president.', acc: ['3rd', 'third', '3'] },
            { k: 'what', q: 'For how many days did Jefferson work on the Declaration?', s: 'Jefferson worked for {} days writing the Declaration of Independence.', a: '17', w: ['3', '27', '100'], t: 'jefferson', sol: 'It took Jefferson 17 days to write the Declaration.', acc: ['17', 'seventeen'] },
            { k: 'who', q: 'Which Enlightenment thinker influenced Jefferson\'s writing?', s: 'Jefferson was influenced by Enlightenment thinkers like {}.', a: 'John Locke', w: ['Thomas Paine', 'Baron von Steuben', 'John Hancock'], d: 'Enlightenment thinker whose ideas influenced the Declaration', t: 'locke', sol: 'The Declaration\'s ideas about natural rights came from Enlightenment thinkers such as John Locke.', acc: ['John Locke', 'Locke'] },
            { k: 'what', q: 'Which rights does the Declaration name as unalienable?', s: 'The Declaration says people have unalienable rights to "{}."', a: 'Life, Liberty and the pursuit of Happiness', w: ['Land, money and votes', 'Food, shelter and safety', 'Peace, trade and tea'], t: 'natural rights', sol: 'The Declaration names life, liberty and the pursuit of happiness as natural rights.', nt: true },
            { k: 'what', q: 'According to the Declaration, where do governments get their power?', s: 'The Declaration says governments get their power from "{}."', a: 'the consent of the governed', w: ['the king', 'the army', 'the wealthy'], t: 'consent', sol: 'The social contract idea: a government\'s power comes from the people it governs.', acc: ['the consent of the governed', 'consent of the governed', 'the people', 'the governed'] },
            { k: 'what', q: 'How many complaints against King George III did the Declaration list?', s: 'The Declaration listed {} complaints against King George III.', a: '27', w: ['10', '13', '50'], t: 'grievances', sol: 'The list of 27 grievances explained why the colonies had to break away.', acc: ['27', 'twenty-seven', 'twenty seven'] },
            { k: 'when', q: 'On what date did Congress vote for independence?', s: 'Congress voted for independence on {}.', a: 'July 2, 1776', w: ['July 4, 1776', 'August 2, 1776', 'May 10, 1775'], t: 'july 2', sol: 'The vote came on July 2; John Adams expected that date to be celebrated.', acc: ['July 2, 1776', 'July 2', '2 July 1776', 'July 2nd, 1776'] },
            { k: 'when', q: 'On what date did Congress approve the final Declaration of Independence?', s: 'Congress approved the final Declaration of Independence on {}.', a: 'July 4, 1776', w: ['July 2, 1776', 'August 2, 1776', 'October 19, 1781'], t: 'july 4', sol: 'July 4, 1776 is celebrated as Independence Day.', acc: ['July 4, 1776', 'July 4', '1776', '4 July 1776', 'July 4th, 1776'] },
            { k: 'when', q: 'When did most delegates sign the official parchment copy of the Declaration?', s: 'Most delegates signed the official parchment copy of the Declaration on {}.', a: 'August 2, 1776', w: ['July 2, 1776', 'July 4, 1776', 'January 1776'], t: 'august 2', sol: 'The signing of the parchment copy came almost a month after the Declaration was approved.', acc: ['August 2, 1776', 'August 2', '2 August 1776', 'August 1776', 'August 2nd, 1776'] },
            { k: 'who', q: 'Who signed the Declaration with a large, bold signature?', s: '{}, President of the Continental Congress, signed the Declaration with a large, bold signature.', a: 'John Hancock', w: ['John Adams', 'Thomas Jefferson', 'George Washington'], d: 'President of the Continental Congress, famous for his large, bold signature', t: 'hancock', sol: 'Hancock joked that King George would be able to read it without his spectacles.', acc: ['John Hancock', 'Hancock'] },
            { k: 'what', q: 'What do the words "John Hancock" mean today?', s: 'Today, the words "John Hancock" mean a person\'s {}.', a: 'signature', w: ['speech', 'spectacles', 'cannon'], t: 'hancock', sol: 'Because of Hancock\'s bold signature, "John Hancock" now means a signature.', acc: ['signature', 'a signature', 'name'] },
            { k: 'what', q: 'Britain had the strongest what in the world?', s: 'At the start of the war, Britain had the strongest {} in the world.', a: 'navy', w: ['cavalry', 'militia', 'guerrilla force'], t: 'british advantages', sol: 'A powerful navy was one of Britain\'s biggest advantages.', acc: ['navy', 'fleet'] },
            { k: 'what', q: 'What were colonists who remained loyal to Britain called?', s: 'Colonists who remained loyal to Britain were called {}.', a: 'Loyalists or Tories', w: ['Patriots', 'Hessians', 'minutemen'], t: 'loyalists', sol: 'Loyalists (Tories) stayed loyal to Britain; Patriots (Whigs) supported independence.', acc: ['Loyalists', 'Tories', 'Loyalists or Tories', 'Loyalists (Tories)', 'Tories or Loyalists', 'Loyalists and Tories'] },
            { k: 'what', q: 'Who were the Hessians?', s: 'The Hessians were {}.', a: 'German soldiers hired by Britain', n: 'the Hessians', w: ['French soldiers sent to help America', 'American militiamen from New Jersey', 'British sailors'], d: 'German soldiers hired by Britain', t: 'hessians', sol: 'Britain hired German soldiers called Hessians; Washington surprised them at Trenton.', nt: true },
            { k: 'who', q: 'Who dragged cannons 300 miles from Fort Ticonderoga to Boston?', s: '{} dragged cannons 300 miles from Fort Ticonderoga to Boston through the winter.', a: 'Henry Knox', w: ['Baron von Steuben', 'Francis Marion', 'Marquis de Lafayette'], d: 'dragged cannons 300 miles from Fort Ticonderoga to Boston', t: 'knox', sol: 'Facing Knox\'s cannons, the British evacuated Boston in March 1776.', acc: ['Henry Knox', 'Knox'] },
            { k: 'when', q: 'When did the British evacuate Boston?', s: 'Facing the cannons from Fort Ticonderoga, the British evacuated Boston in {}.', a: 'March 1776', w: ['March 1775', 'December 1776', 'October 1781'], d: 'the British evacuated Boston', t: 'boston', sol: 'The Siege of Boston ended when the British left in March 1776.', acc: ['March 1776', '1776'] },
            { k: 'where', q: 'Which city did Britain capture in 1776, forcing Washington to retreat across New Jersey?', s: 'In 1776 Britain captured {}, and Washington\'s army retreated across New Jersey.', a: 'New York City', w: ['Boston', 'Philadelphia', 'Yorktown'], d: 'the British captured it in 1776, badly defeating Washington', t: 'new york', sol: 'After the disaster in New York the revolution seemed close to failure.', acc: ['New York City', 'New York'] },
            { k: 'who', q: 'Who wrote the pamphlet "Common Sense"?', s: '{} wrote the pamphlet "Common Sense," which argued for independence.', a: 'Thomas Paine', w: ['Thomas Jefferson', 'John Locke', 'Benjamin Franklin'], d: 'wrote the pamphlets "Common Sense" and "The Crisis"', t: 'paine', sol: 'Paine\'s plain language convinced many colonists to support independence.', acc: ['Thomas Paine', 'Paine'] },
            { k: 'when', q: 'When was "Common Sense" published?', s: '"Common Sense" was published in {}.', a: 'January 1776', w: ['July 1776', 'December 1776', 'February 1778'], d: 'Thomas Paine published "Common Sense"', t: 'common sense', sol: '"Common Sense" came out in January 1776 and became a bestseller.', acc: ['January 1776', '1776'] },
            { k: 'what', q: 'In which writing did Paine say, "These are the times that try men\'s souls"?', s: 'Thomas Paine wrote "These are the times that try men\'s souls" in "{}."', a: 'The Crisis', w: ['Common Sense', 'The Declaration of Independence', 'The Olive Branch Petition'], t: 'the crisis', sol: 'Paine wrote "The Crisis" during the dark days of 1776 to inspire the army.', acc: ['The Crisis', 'the Crisis', 'Crisis'] },
            { k: 'where', q: 'Where did Washington surprise the Hessians after crossing the Delaware?', s: 'After crossing the Delaware, Washington surprised the Hessians at {}.', a: 'Trenton, New Jersey', n: 'Trenton', w: ['Princeton, New Jersey', 'Saratoga, New York', 'Yorktown, Virginia'], d: 'Washington surprised the Hessians there after crossing the Delaware', t: 'trenton', sol: 'The surprise attack at Trenton captured about 1,000 Hessians.', acc: ['Trenton', 'Trenton, New Jersey', 'Trenton New Jersey'] },
            { k: 'when', q: 'When did Washington cross the Delaware River?', s: 'Washington crossed the icy Delaware River on {}.', a: 'Christmas night, 1776', w: ['July 4, 1776', 'January 3, 1777', 'October 19, 1781'], t: 'delaware', sol: 'Washington crossed on the night of December 25–26, 1776.', acc: ['Christmas night, 1776', 'Christmas 1776', 'December 25, 1776', 'December 25-26, 1776', 'December 26, 1776', 'December 1776', 'Christmas night', 'Christmas'] },
            { k: 'what', q: 'About how many Hessians were captured at Trenton?', s: 'At Trenton the Continental Army captured about {} Hessians.', a: '1,000', w: ['100', '6,000', '8,000'], t: 'trenton', sol: 'About 1,000 Hessians were captured in the surprise attack.', acc: ['1,000', '1000', 'about 1,000', 'about 1000', 'a thousand', 'about a thousand', 'one thousand'] },
            { k: 'where', q: 'Where did Washington win a victory on January 3, 1777?', s: 'On January 3, 1777, Washington won another victory at {}.', a: 'Princeton, New Jersey', n: 'Princeton', w: ['Trenton, New Jersey', 'Saratoga, New York', 'Charleston, South Carolina'], d: 'Washington won a victory there on January 3, 1777', t: 'princeton', sol: 'Princeton followed Trenton and gave the cause more hope.', acc: ['Princeton', 'Princeton, New Jersey', 'Princeton New Jersey'] },
            { k: 'who', q: 'Which British general surrendered his army at Saratoga?', s: 'British General {} surrendered his army of about 6,000 at Saratoga.', a: 'Burgoyne', w: ['Cornwallis', 'Thomas Gage', 'Baron von Steuben'], d: 'British general who surrendered about 6,000 soldiers at Saratoga', t: 'burgoyne', sol: 'Burgoyne\'s army got lost, ran low on supplies and was surrounded near Saratoga.', acc: ['Burgoyne', 'General Burgoyne', 'John Burgoyne'] },
            { k: 'what', q: 'What was General Burgoyne\'s plan in 1777?', s: 'In 1777 Burgoyne planned {}.', a: 'to march south from Canada to Albany and cut off New England', w: ['to capture Yorktown by sea', 'to burn Philadelphia', 'to rescue the Hessians at Trenton'], t: 'burgoyne', sol: 'Burgoyne wanted to cut New England off from the other colonies.', nt: true },
            { k: 'where', q: 'Which battle was the turning point of the war?', s: 'The turning point of the war was the American victory at {}.', a: 'Saratoga, New York', n: 'Saratoga', w: ['Trenton, New Jersey', 'Yorktown, Virginia', 'Valley Forge, Pennsylvania'], d: 'the turning point of the war; the victory there brought France into the war', t: 'saratoga', sol: 'Saratoga convinced France to join the war as America\'s ally.', acc: ['Saratoga', 'Saratoga, New York', 'the Battles of Saratoga', 'Battle of Saratoga'] },
            { k: 'when', q: 'When were the Battles of Saratoga fought?', s: 'The Battles of Saratoga were fought in {}.', a: 'September and October 1777', w: ['December 1776', 'February 1778', 'October 1781'], d: 'Burgoyne surrendered at Saratoga', t: 'saratoga', sol: 'The two battles of Saratoga took place in September and October 1777.', acc: ['1777', 'September-October 1777', 'September–October 1777', 'fall 1777', 'September and October 1777', 'October 1777', 'September 1777'] },
            { k: 'what', q: 'Why was Saratoga the turning point of the war?', s: 'Saratoga was the turning point because {}.', a: 'it convinced France to join the war as America\'s ally', w: ['it destroyed the British navy', 'it ended the fighting', 'it freed Boston'], t: 'saratoga', sol: 'After Saratoga proved Americans could win, France agreed to an alliance.', nt: true },
            { k: 'who', q: 'Who was in Paris seeking French help?', s: '{} was in Paris seeking French help when news of Saratoga arrived.', a: 'Benjamin Franklin', w: ['John Adams', 'John Jay', 'Thomas Jefferson'], d: 'was in Paris seeking French help for the revolution', t: 'franklin', sol: 'Franklin\'s work in Paris paid off with the French alliance of February 1778.', acc: ['Benjamin Franklin', 'Franklin', 'Ben Franklin'] },
            { k: 'when', q: 'When did France agree to an alliance with America?', s: 'France agreed to an alliance with America in {}.', a: 'February 1778', w: ['October 1777', 'July 1776', 'October 1781'], d: 'France agreed to an alliance with America', t: 'alliance', sol: 'The French alliance came in February 1778, after Saratoga.', acc: ['February 1778', '1778'] },
            { k: 'who', q: 'Which young French nobleman became Washington\'s trusted aide?', s: 'The {}, a young French nobleman, became Washington\'s trusted aide.', a: 'Marquis de Lafayette', w: ['Baron von Steuben', 'Henry Knox', 'Francis Marion'], d: 'young French nobleman who became Washington\'s trusted aide', t: 'lafayette', sol: 'Lafayette came from France to help Washington.', acc: ['Marquis de Lafayette', 'Lafayette'] },
            { k: 'where', q: 'Where did Washington\'s army spend the brutal winter of 1777–1778?', s: 'Washington\'s army spent the brutal winter of 1777–1778 at {}.', a: 'Valley Forge, Pennsylvania', n: 'Valley Forge', w: ['Trenton, New Jersey', 'Saratoga, New York', 'Yorktown, Virginia'], d: 'the Continental Army suffered through the winter of 1777–1778 there', t: 'valley forge', sol: 'At Valley Forge the army lacked food and shoes, but it stayed together.', acc: ['Valley Forge', 'Valley Forge, Pennsylvania'] },
            { k: 'what', q: 'About how many soldiers died at Valley Forge that winter?', s: 'About {} soldiers, one-quarter of the army, died at Valley Forge that winter.', a: '2,500', w: ['250', '6,000', '8,000'], t: 'valley forge', sol: 'About 2,500 soldiers died of hunger, cold and disease.', acc: ['2,500', '2500', 'about 2,500', 'about 2500', '2 500'] },
            { k: 'who', q: 'Which Prussian officer trained the Continental Army at Valley Forge?', s: '{}, a Prussian officer, trained the Continental Army at Valley Forge.', a: 'Baron von Steuben', w: ['Marquis de Lafayette', 'Henry Knox', 'General Burgoyne'], d: 'Prussian officer who trained the Continental Army at Valley Forge', t: 'steuben', sol: 'Von Steuben taught the soldiers to march in formation and use bayonets.', acc: ['Baron von Steuben', 'von Steuben', 'Steuben'] },
            { k: 'what', q: 'What did Britain count on when it moved the war to the South?', s: 'Britain\'s Southern strategy counted on {} in the South.', a: 'Loyalist support', w: ['Hessian reinforcements', 'Native American armies', 'the French navy'], t: 'southern strategy', sol: 'Britain expected many Loyalists in the South but found fewer than expected.', acc: ['Loyalist support', 'Loyalists', 'support from Loyalists', 'Tories', 'Tory support'] },
            { k: 'where', q: 'Which city did Britain capture in 1778?', s: 'Britain captured {} in 1778 and Charleston in 1780.', a: 'Savannah', w: ['Charleston', 'Yorktown', 'Boston'], d: 'captured by the British in 1778', t: 'savannah', sol: 'Savannah fell in 1778, Charleston in 1780.', acc: ['Savannah', 'Savannah, Georgia'] },
            { k: 'where', q: 'Which city did Britain capture in 1780?', s: 'Britain captured Savannah in 1778 and {} in 1780.', a: 'Charleston', w: ['Richmond', 'Trenton', 'Albany'], d: 'captured by the British in 1780', t: 'charleston', sol: 'Charleston, South Carolina, fell to the British in 1780.', acc: ['Charleston', 'Charleston, South Carolina'] },
            { k: 'who', q: 'Who was the "Swamp Fox"?', s: '{}, the "Swamp Fox," used guerrilla tactics in South Carolina.', a: 'Francis Marion', w: ['Baron von Steuben', 'Henry Knox', 'Marquis de Lafayette'], d: 'South Carolina militia leader called the "Swamp Fox"', t: 'marion', sol: 'Marion hid in swamps and struck quickly; the British could not catch him.', acc: ['Francis Marion', 'Marion'] },
            { k: 'what', q: 'Where did Americans win victories in the South?', s: 'Americans won Southern victories at {}.', a: 'Kings Mountain and Cowpens', w: ['Savannah and Charleston', 'Trenton and Princeton', 'Saratoga and Albany'], t: 'southern victories', sol: 'Kings Mountain and Cowpens were American victories in the South.', nt: true },
            { k: 'who', q: 'Which British general surrendered at Yorktown?', s: 'General {} surrendered his army of 8,000 at Yorktown.', a: 'Cornwallis', w: ['Burgoyne', 'Thomas Gage', 'King George III'], d: 'British general who surrendered 8,000 troops at Yorktown', t: 'cornwallis', sol: 'Cornwallis was trapped at Yorktown by land and sea.', acc: ['Cornwallis', 'General Cornwallis', 'Lord Cornwallis', 'Charles Cornwallis'] },
            { k: 'what', q: 'What happened in the Battle of the Chesapeake in September 1781?', s: 'In the Battle of the Chesapeake (September 1781), {}.', a: 'the French fleet defeated the British navy', w: ['Cornwallis escaped by sea', 'Washington captured New York', 'the Hessians surrendered'], t: 'chesapeake', sol: 'With the French fleet in control of the sea, Cornwallis could not escape Yorktown.', nt: true },
            { k: 'when', q: 'On what date did Cornwallis surrender at Yorktown?', s: 'Cornwallis surrendered at Yorktown on {}.', a: 'October 19, 1781', w: ['July 4, 1776', 'September 3, 1781', 'February 6, 1778'], t: 'yorktown', sol: 'The surrender at Yorktown on October 19, 1781 effectively ended the war.', acc: ['October 19, 1781', '1781', 'October 1781', '19 October 1781', 'October 19th, 1781'] },
            { k: 'what', q: 'According to legend, what song did the British band play at the Yorktown surrender?', s: 'Legend says the British band played "{}" as they surrendered at Yorktown.', a: 'The World Turned Upside Down', w: ['Yankee Doodle', 'Common Sense', 'The Crisis'], t: 'yorktown', sol: 'The song title fit: the mighty British Empire had been beaten by its own colonies.', acc: ['The World Turned Upside Down', 'World Turned Upside Down'] },
            { k: 'when', q: 'In what year was the Treaty of Paris signed?', s: 'The Treaty of Paris, which officially ended the war, was signed in {}.', a: '1783', w: ['1781', '1776', '1778'], d: 'the Treaty of Paris officially ended the war', t: 'treaty of paris', sol: 'It took two more years after Yorktown to negotiate the Treaty of Paris (1783).', acc: ['1783'] },
            { k: 'what', q: 'What did Britain do in the Treaty of Paris?', s: 'In the Treaty of Paris, Britain {}.', a: 'recognized American independence', w: ['kept New York City', 'gave Canada to America', 'freed all enslaved people'], t: 'treaty of paris', sol: 'The Treaty of Paris officially recognized the United States as independent.', nt: true },
            { k: 'where', q: 'What was America\'s western border under the Treaty of Paris?', s: 'The Treaty of Paris set America\'s western border at {}.', a: 'the Mississippi River', w: ['the Appalachian Mountains', 'the Rocky Mountains', 'the Pacific Ocean'], d: 'America\'s western border under the Treaty of Paris', t: 'borders', sol: 'America stretched from the Atlantic to the Mississippi, and from the Great Lakes to Florida.', acc: ['the Mississippi River', 'Mississippi River', 'the Mississippi', 'Mississippi'] },
            { k: 'what', q: 'About how many African Americans served in the Continental Army?', s: 'About {} African Americans served in the Continental Army.', a: '5,000', w: ['500', '50,000', '180,000'], t: 'african americans', sol: 'About 5,000 African Americans served; some were promised freedom for fighting.', acc: ['5,000', '5000', 'about 5,000', 'about 5000', 'five thousand'] },
            { k: 'who', q: 'Who advised her husband John Adams and advocated women\'s rights?', s: '{} advised her husband John Adams and spoke up for women\'s rights.', a: 'Abigail Adams', w: ['Mercy Otis Warren', 'Molly Pitcher', 'Deborah Sampson'], d: 'advised her husband John Adams and advocated women\'s rights', t: 'abigail adams', sol: 'Abigail Adams was the wife of John Adams.', acc: ['Abigail Adams', 'Abigail'] },
            { k: 'who', q: 'Who brought water to soldiers and took over a cannon when her husband fell?', s: '{} brought water to soldiers and took over a cannon when her husband fell.', a: 'Molly Pitcher', w: ['Abigail Adams', 'Mercy Otis Warren', 'Deborah Sampson'], d: 'brought water to soldiers and took over a cannon when her husband fell', t: 'molly pitcher', sol: 'Molly Pitcher is remembered for taking her husband\'s place at the cannon.', acc: ['Molly Pitcher'] },
            { k: 'who', q: 'Who disguised herself as a man to fight in the war?', s: '{} disguised herself as a man to fight in the war.', a: 'Deborah Sampson', w: ['Abigail Adams', 'Mercy Otis Warren', 'Molly Pitcher'], d: 'disguised herself as a man to fight in the Continental Army', t: 'sampson', sol: 'Deborah Sampson fought disguised as a man.', acc: ['Deborah Sampson', 'Sampson'] },
            { k: 'who', q: 'Which writer supported the revolution?', s: '{} was a writer who supported the revolution.', a: 'Mercy Otis Warren', w: ['Molly Pitcher', 'Deborah Sampson', 'Baron von Steuben'], d: 'writer who supported the revolution', t: 'warren', sol: 'Mercy Otis Warren used her writing to support the cause.', acc: ['Mercy Otis Warren', 'Warren', 'Mercy Warren'] },
            { k: 'what', q: 'What did most Native American tribes do during the Revolution?', s: 'During the Revolution, most Native American tribes {}.', a: 'tried to stay neutral or sided with Britain', w: ['joined the Continental Army', 'moved to France', 'fought for Spain'], t: 'native americans', sol: 'They feared American expansion westward, so most stayed neutral or sided with Britain.', nt: true },
            { k: 'what', q: 'How many miles did Henry Knox drag the cannons from Fort Ticonderoga?', s: 'Henry Knox dragged the cannons {} through the winter to Boston.', a: '300 miles', w: ['30 miles', '3,000 miles', '13 miles'], t: 'knox', sol: 'Knox hauled the cannons 300 miles in winter.', acc: ['300 miles', '300', 'three hundred miles', 'about 300 miles'] },
            { k: 'what', q: 'About how many soldiers did Burgoyne surrender at Saratoga?', s: 'At Saratoga, Burgoyne surrendered about {} soldiers.', a: '6,000', w: ['600', '1,000', '8,000'], t: 'burgoyne', sol: 'Burgoyne surrendered his entire army of about 6,000.', acc: ['6,000', '6000', 'about 6,000', 'about 6000', 'six thousand'] },
        ],
        causes: [
            { c: 'King George III rejected the Olive Branch Petition', e: 'the Second Continental Congress moved toward declaring independence', t: 'olive branch' },
            { c: 'Thomas Paine wrote "Common Sense" in plain language anyone could understand', e: 'many colonists were convinced to support independence', t: 'common sense' },
            { c: 'Henry Knox brought cannons from Fort Ticonderoga to the hills around Boston', e: 'the British evacuated Boston in March 1776', t: 'knox' },
            { c: 'Britain sent a huge force against New York City in 1776', e: 'Washington\'s army was badly defeated and retreated across New Jersey', t: 'new york' },
            { c: 'Washington crossed the icy Delaware River on Christmas night', e: 'the Hessians at Trenton were taken by surprise and about 1,000 were captured', t: 'trenton' },
            { c: 'Burgoyne\'s army got lost in the wilderness and ran low on supplies', e: 'American forces surrounded Burgoyne and he surrendered at Saratoga', t: 'burgoyne' },
            { c: 'the victory at Saratoga proved that Americans could win', e: 'France agreed to an alliance with America in February 1778', t: 'alliance' },
            { c: 'Baron von Steuben drilled the soldiers at Valley Forge', e: 'the Continental Army came out in spring as a better-trained force', t: 'steuben' },
            { c: 'soldiers at Valley Forge lacked food, shoes and warm clothing', e: 'about 2,500 soldiers, one-quarter of the army, died that winter', t: 'valley forge' },
            { c: 'Britain believed many Loyalists lived in the South', e: 'the British tried to capture the Southern colonies', t: 'southern strategy' },
            { c: 'Francis Marion hid in the swamps and made quick surprise attacks', e: 'the British could not catch the "Swamp Fox"', t: 'marion' },
            { c: 'the French fleet won the Battle of the Chesapeake while Washington surrounded Yorktown by land', e: 'Cornwallis was trapped and surrendered his 8,000 troops on October 19, 1781', t: 'yorktown' },
            { c: 'Native Americans feared American expansion westward', e: 'most tribes tried to stay neutral or sided with Britain', t: 'native americans' },
        ],
        events: [
            { t: 1775.4, y: 'May 1775', e: 'The Second Continental Congress meets in Philadelphia', topic: 'second continental congress' },
            { t: 1776.0, y: 'January 1776', e: 'Thomas Paine publishes "Common Sense"', topic: 'common sense' },
            { t: 1776.2, y: 'March 1776', e: 'The British evacuate Boston', topic: 'boston' },
            { t: 1776.5, y: '1776 (July 4)', e: 'Congress approves the Declaration of Independence', topic: 'july 4' },
            { t: 1776.6, e: 'Most delegates sign the parchment copy of the Declaration', topic: 'august 2' },
            { t: 1776.8, e: 'Britain captures New York City and Washington retreats across New Jersey', topic: 'new york' },
            { t: 1776.98, y: '1776 (December 26)', e: 'Washington crosses the Delaware and wins at Trenton', topic: 'trenton' },
            { t: 1777.0, e: 'Washington wins at Princeton, New Jersey', topic: 'princeton' },
            { t: 1777.75, y: '1777 (September–October)', e: 'Burgoyne surrenders at Saratoga', topic: 'saratoga' },
            { noOrder: true, t: 1777.9, e: 'The Continental Army spends the winter at Valley Forge', topic: 'valley forge' },
            { t: 1778.1, y: 'February 1778', e: 'France agrees to an alliance with America', topic: 'alliance' },
            { t: 1778.9, e: 'Britain captures Savannah', topic: 'savannah' },
            { t: 1780, y: '1780', e: 'Britain captures Charleston', topic: 'charleston' },
            { t: 1781.7, y: 'September 1781', e: 'The French fleet defeats the British navy in the Battle of the Chesapeake', topic: 'chesapeake' },
            { t: 1781.8, y: '1781 (October 19)', e: 'Cornwallis surrenders at Yorktown', topic: 'yorktown' },
            { t: 1783, y: '1783', e: 'The Treaty of Paris officially ends the war', topic: 'treaty of paris' },
        ],
        groups: [
            { label: 'kind of advantage', rev: 'Which of these was a <b>{cat}</b>?', cats: ['British advantage', 'American advantage', 'American disadvantage'], items: [
                ['the strongest navy in the world', 0, 'british advantages'], ['a well-trained, professional army', 0, 'british advantages'], ['a wealthy, established government', 0, 'british advantages'], ['support from Loyalists', 0, 'loyalists'],
                ['fighting on home soil', 1, 'american advantages'], ['defending their own homes and families', 1, 'american advantages'], ['George Washington as leader', 1, 'washington'], ['help from France', 1, 'alliance'], ['only needing to survive, not to conquer', 1, 'american advantages'],
                ['a poorly trained, poorly equipped army', 2, 'american disadvantages'], ['little money for supplies', 2, 'american disadvantages'], ['short enlistments', 2, 'american disadvantages'], ['no strong central government', 2, 'american disadvantages'],
            ] },
            { label: 'group', rev: 'Which of these describes the <b>{cat}</b>?', cats: ['Patriots', 'Loyalists', 'Hessians'], items: [
                ['colonists who supported independence', 0, 'patriots'], ['also called Whigs', 0, 'patriots'], ['colonists who stayed loyal to Britain', 1, 'loyalists'], ['also called Tories', 1, 'loyalists'], ['German soldiers hired by Britain', 2, 'hessians'], ['surprised by Washington at Trenton', 2, 'hessians'],
            ] },
            { label: 'phase', rev: 'Which of these belongs to the <b>{cat}</b>?', cats: ['Northern fighting (1775–1777)', 'Southern fighting (1778–1781)'], items: [
                ['the Siege of Boston', 0, 'boston'], ['the Battle of Trenton', 0, 'trenton'], ['the Battle of Princeton', 0, 'princeton'], ['the Battles of Saratoga', 0, 'saratoga'], ['the winter at Valley Forge', 0, 'valley forge'],
                ['the capture of Savannah', 1, 'savannah'], ['the capture of Charleston', 1, 'charleston'], ['Kings Mountain', 1, 'southern victories'], ['Cowpens', 1, 'southern victories'], ['the Siege of Yorktown', 1, 'yorktown'], ['Francis Marion\'s guerrilla raids', 1, 'marion'],
            ] },
        ],
        cards: [
            { t: 'Declaring Independence', p: 'In May 1775 the Second Continental Congress met in Philadelphia. It created the Continental Army, chose George Washington to command it and sent the Olive Branch Petition asking King George III for peace. The king refused. Thomas Jefferson, a 33-year-old Virginian, spent seventeen days writing the Declaration of Independence, which Congress approved on July 4, 1776.', qs: [
                { q: 'What did the Olive Branch Petition ask for?', a: 'Peace with King George III', w: ['Help from France', 'A new commander', 'Money for the army'], sol: 'Congress asked the king for peace, but he rejected the petition.', topic: 'olive branch' },
                { q: 'Who wrote the Declaration of Independence?', a: 'Thomas Jefferson', acc: ['Thomas Jefferson', 'Jefferson'], sol: 'Jefferson, a 33-year-old Virginian, wrote it in seventeen days.', topic: 'jefferson' },
            ] },
            { t: 'Ideas in the Declaration', p: 'The Declaration says all people are created equal and have natural rights to life, liberty and the pursuit of happiness. It explains that governments get their power from the consent of the governed, so people may change a government that violates their rights. It ends with twenty-seven complaints against King George III. John Hancock signed it in large, bold letters.', qs: [
                { q: 'According to the passage, where does a government get its power?', a: 'From the consent of the governed', w: ['From the king', 'From the army', 'From the wealthiest citizens'], sol: 'The Declaration says power comes from the people being governed.', topic: 'consent' },
                { q: 'How many complaints against the king does the Declaration list?', a: '27', acc: ['27', 'twenty-seven', 'twenty seven'], sol: 'The passage says twenty-seven complaints.', topic: 'grievances' },
            ] },
            { t: 'A Daring Crossing', p: 'After losing New York in 1776, Washington\'s army retreated across New Jersey, and the revolution seemed close to failure. On Christmas night Washington crossed the icy Delaware River and surprised the Hessians, German soldiers hired by Britain, at Trenton. His men captured about 1,000 of them. A second victory at Princeton followed, and American hopes rose again.', qs: [
                { q: 'Who were the Hessians?', a: 'German soldiers hired by Britain', w: ['French soldiers helping America', 'American militiamen', 'British sailors'], sol: 'The passage says the Hessians were German soldiers hired by Britain.', topic: 'hessians' },
                { q: 'Where did Washington attack after crossing the Delaware?', a: 'Trenton', acc: ['Trenton', 'Trenton, New Jersey'], sol: 'Washington surprised the Hessians at Trenton.', topic: 'trenton' },
            ] },
            { t: 'The Turning Point', p: 'In 1777 General Burgoyne marched south from Canada, hoping to cut New England off from the other colonies. His army got lost and ran short of supplies, and American forces surrounded it near Saratoga, New York. Burgoyne surrendered about 6,000 soldiers. The victory convinced France to join the war, and the alliance was signed in February 1778.', qs: [
                { q: 'Why was Saratoga the turning point of the war?', a: 'It convinced France to join the war', w: ['It captured the British navy', 'It ended the war', 'It freed New York City'], sol: 'After Saratoga, France agreed to an alliance with America.', topic: 'saratoga' },
                { q: 'About how many soldiers did Burgoyne surrender?', a: '6,000', acc: ['6,000', '6000', 'about 6,000', 'about 6000', 'six thousand'], sol: 'Burgoyne surrendered his whole army of about 6,000.', topic: 'burgoyne' },
            ] },
            { t: 'Winter at Valley Forge', p: 'While the British stayed warm in Philadelphia, Washington\'s army spent the winter of 1777–1778 at Valley Forge, Pennsylvania. Soldiers went days without food, and many had no shoes. Disease killed thousands; about 2,500 men died. Yet the army held together. Baron von Steuben, a Prussian officer, drilled the soldiers until they could march and fight like professionals.', qs: [
                { q: 'Who trained the soldiers at Valley Forge?', a: 'Baron von Steuben', acc: ['Baron von Steuben', 'von Steuben', 'Steuben'], sol: 'Von Steuben, a Prussian officer, drilled the army.', topic: 'steuben' },
                { q: 'What did the army do despite the terrible suffering?', a: 'It held together and became better trained', w: ['It surrendered to the British', 'It went home for the winter', 'It joined the British in Philadelphia'], sol: 'The army stayed together and came out stronger in spring.', topic: 'valley forge' },
            ] },
            { t: 'Victory at Yorktown', p: 'In 1781 General Cornwallis moved his army to Yorktown, Virginia, expecting supplies to arrive by sea. Instead the French fleet defeated the British navy in the Battle of the Chesapeake, and Washington\'s army, joined by French troops, surrounded the town by land. On October 19, 1781, Cornwallis surrendered 8,000 men. Two years later the Treaty of Paris recognized American independence.', qs: [
                { q: 'Why could Cornwallis not escape from Yorktown by sea?', a: 'The French fleet had defeated the British navy', w: ['His ships had sunk in a storm', 'Washington had captured the harbor', 'The Hessians had taken the ships'], sol: 'The French victory in the Battle of the Chesapeake closed the sea route.', topic: 'chesapeake' },
                { q: 'In what year was the Treaty of Paris signed?', a: '1783', acc: ['1783'], sol: 'The treaty came two years after Yorktown, in 1783.', topic: 'treaty of paris' },
            ] },
        ],
        open: [
            { q: 'Explain why the victory at Saratoga is called the turning point of the war.', sample: 'At Saratoga in 1777, Burgoyne surrendered his whole army of about 6,000 soldiers. The victory proved Americans could win, so France agreed to an alliance in February 1778 and sent money, troops and its navy.', check: ['Mentions Burgoyne\'s surrender at Saratoga', 'Explains that it brought France into the war', 'Complete sentences'], topic: 'saratoga' },
            { q: 'Describe two hardships the Continental Army faced at Valley Forge, and explain why the winter still made the army stronger.', sample: 'At Valley Forge soldiers went days without food, many had no shoes, and disease killed about 2,500 men. The army stayed together, and Baron von Steuben trained the soldiers, so they came out in spring as a better-trained force.', check: ['Gives two hardships from the chapter', 'Mentions von Steuben\'s training or the army staying together', 'Complete sentences'], topic: 'valley forge' },
            { q: 'Name two advantages Britain had at the start of the war and two advantages the Americans had.', sample: 'Britain had the strongest navy in the world and a well-trained professional army. The Americans were fighting on home soil, were strongly motivated to defend their homes, and had George Washington as a leader.', check: ['Two correct British advantages', 'Two correct American advantages', 'Complete sentences'], topic: 'british advantages' },
            { q: 'Explain the idea of "the consent of the governed" in the Declaration of Independence.', sample: 'The Declaration says governments get their power from the people they govern. If a government violates people\'s rights, the people have the right to change or abolish it.', check: ['Says power comes from the people', 'Mentions the right to change a government that violates rights', 'Complete sentences'], topic: 'consent' },
            { q: 'Describe how Washington\'s crossing of the Delaware changed the mood of the revolution.', sample: 'In late 1776 the army had been badly beaten in New York, and spirits were at their lowest. By crossing the icy Delaware on Christmas night and surprising the Hessians at Trenton, Washington captured about 1,000 soldiers, boosted morale and proved the Continental Army could win.', check: ['Describes the surprise attack at Trenton', 'Explains the boost to morale and confidence', 'Complete sentences'], topic: 'trenton' },
            { q: 'Explain how French help made the victory at Yorktown possible.', sample: 'The French fleet defeated the British navy in the Battle of the Chesapeake, so Cornwallis could not escape or get supplies by sea. French troops also joined Washington\'s army in surrounding Yorktown by land, and Cornwallis surrendered on October 19, 1781.', check: ['Mentions the French navy blocking the sea', 'Mentions French troops with Washington on land', 'Complete sentences'], topic: 'yorktown' },
            { q: 'Describe two ways women contributed to the Revolution.', sample: 'Women ran farms and businesses while the men were away fighting. Molly Pitcher carried water to soldiers and took over a cannon when her husband fell, and Deborah Sampson disguised herself as a man to fight.', check: ['Gives two correct contributions from the chapter', 'Names at least one woman from the chapter', 'Complete sentences'], topic: 'women' },
        ],
    };

    HW.register(historyBank(D));
})();
