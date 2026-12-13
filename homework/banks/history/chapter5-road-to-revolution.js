/* Homework: Chapter 5: The Road to Revolution — history/american-history/unit2/chapter5-road-to-revolution.html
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
        id: 'history/chapter5-road-to-revolution', title: 'Chapter 5: The Road to Revolution', short: 'Chapter 5',
        page: 'history/american-history/unit2/chapter5-road-to-revolution.html', icon: '🫖', color: '#c0392b',
        reminder: 'After the French and Indian War, Britain taxed the colonies to pay its war debt. Protests ("No taxation without representation!"), the Boston Massacre (1770), the Boston Tea Party (1773) and the Intolerable Acts (1774) led to the first shots at Lexington and Concord on April 19, 1775.',
        terms: [
            ['French and Indian War', 'War (1754–1763) between Britain and France for control of North America; Britain won', 'french and indian war', ['the French and Indian War']],
            ['Proclamation of 1763', 'British law banning colonial settlement west of the Appalachian Mountains', 'proclamation', ['the Proclamation of 1763', 'Proclamation']],
            ['"No Taxation Without Representation"', 'Colonial slogan protesting British taxes; colonists had no vote in Parliament', 'slogan', ['No taxation without representation', 'no taxation without representation!']],
            ['Sons of Liberty', 'Colonial protest group organized by Samuel Adams', 'sons of liberty', ['the Sons of Liberty']],
            ['Boycott', 'Refusal to buy certain goods as a protest', 'boycott', ['boycotts', 'a boycott']],
            ['Boston Massacre', '1770 incident in which British soldiers killed five colonists', 'boston massacre', ['the Boston Massacre']],
            ['Boston Tea Party', '1773 protest in which colonists dumped British tea into Boston Harbor', 'boston tea party', ['the Boston Tea Party', 'Tea Party']],
            ['Intolerable Acts', 'Harsh British laws punishing Massachusetts for the Tea Party', 'intolerable acts', ['the Intolerable Acts', 'Coercive Acts', 'the Coercive Acts']],
            ['First Continental Congress', '1774 meeting of colonial delegates to coordinate their response to British policies', 'first continental congress', ['the First Continental Congress', 'Continental Congress']],
            ['Minutemen', 'Colonial militia who could be ready to fight at a minute\'s notice', 'minutemen', ['minute men', 'minuteman']],
            ['Lexington and Concord', 'First battles of the Revolutionary War (April 19, 1775)', 'lexington and concord', ['Lexington & Concord', 'Concord and Lexington', 'the battles of Lexington and Concord']],
            ['Repeal', 'To cancel a law', 'repeal', ['repealed', 'to repeal']],
            ['Propaganda', 'Information designed to influence what people think', 'propaganda'],
            ['Redcoats', 'Nickname for the British soldiers stationed in the colonies', 'redcoats', ['red coats', 'redcoat', 'the redcoats']],
            ['Petition', 'A written request asking the government to change a law or policy', 'petition', ['petitions', 'a petition']],
            ['Homespun movement', 'Colonists making their own cloth instead of buying British textiles', 'homespun', ['homespun', 'the homespun movement']],
            ['Monopoly', 'When one company controls all the sales of a product', 'monopoly', ['a monopoly']],
            ['Declaratory Act', '1766 law stating that Parliament could tax the colonies "in all cases whatsoever"', 'declaratory act', ['the Declaratory Act']],
        ],
        facts: [
            { k: 'who', q: 'Who won the French and Indian War?', s: '{} won the French and Indian War and gained control of much of North America.', a: 'Britain', w: ['France', 'Spain', 'The Iroquois'], d: 'won the French and Indian War and then taxed the colonies to pay its war debt', t: 'french and indian war', sol: 'Britain defeated France in 1763 but was left with a huge debt.', acc: ['Britain', 'Great Britain', 'the British', 'England', 'the English'] },
            { k: 'when', q: 'In which years was the French and Indian War fought?', s: 'The French and Indian War was fought from {}.', a: '1754 to 1763', w: ['1763 to 1776', '1775 to 1783', '1492 to 1500'], d: 'Britain and France fought for control of North America', t: 'french and indian war', sol: 'The war lasted from 1754 to 1763 and ended with a British victory.', acc: ['1754 to 1763', '1754-1763', '1754–1763', '1754 1763'] },
            { k: 'what', q: 'What problem did the French and Indian War leave Britain with?', s: 'The French and Indian War left Britain with {}.', a: 'a huge debt', w: ['no navy', 'no colonies', 'too much tea'], t: 'war debt', sol: 'The expensive war left Britain deeply in debt, so it looked to the colonies for money.', acc: ['a huge debt', 'debt', 'a big debt', 'huge debt', 'a large debt', 'war debt', 'a huge war debt', 'lots of debt'] },
            { k: 'who', q: 'Who believed the colonies should help pay for their own defense?', s: '{} believed the colonies should help pay for their own defense.', a: 'King George III and Parliament', w: ['Samuel Adams and the Sons of Liberty', 'The First Continental Congress', 'The minutemen'], d: 'believed the colonies should help pay for their own defense', t: 'king george', sol: 'The king and Parliament wanted the colonies to share the cost of the war.', nt: true },
            { k: 'where', q: 'The Proclamation of 1763 banned colonists from settling west of which mountains?', s: 'The Proclamation of 1763 banned colonists from settling west of {}.', a: 'the Appalachian Mountains', w: ['the Rocky Mountains', 'the Adirondack Mountains', 'the Ozark Mountains'], d: 'colonists were banned from settling west of them in 1763', t: 'proclamation', sol: 'The Proclamation of 1763 drew the line at the Appalachian Mountains.', acc: ['the Appalachian Mountains', 'Appalachian Mountains', 'the Appalachians', 'Appalachians', 'Appalachian'] },
            { k: 'what', q: 'Why did Britain pass the Proclamation of 1763?', s: 'Britain passed the Proclamation of 1763 {}.', a: 'to avoid conflicts with Native Americans', w: ['to raise tax money', 'to punish Boston', 'to keep the fur trade for France'], t: 'proclamation', sol: 'Britain wanted to avoid fighting between settlers and Native Americans in the West.', nt: true },
            { k: 'when', q: 'In what year was the Sugar Act passed?', s: 'The Sugar Act was passed in {}.', a: '1764', w: ['1765', '1767', '1773'], d: 'Parliament passed the Sugar Act', t: 'sugar act', sol: 'The Sugar Act (1764) taxed sugar, molasses and other imported goods.', acc: ['1764'] },
            { k: 'what', q: 'What did the Stamp Act tax?', s: 'The Stamp Act of 1765 taxed {}.', a: 'printed materials such as newspapers and playing cards', n: 'the Stamp Act', w: ['sugar and molasses', 'glass, lead, paint and tea', 'land west of the Appalachians'], d: 'a 1765 tax on printed materials that required an official stamp', t: 'stamp act', sol: 'The Stamp Act required an official stamp on newspapers, legal documents and playing cards.', nt: true },
            { k: 'when', q: 'In what year was the Stamp Act passed?', s: 'The Stamp Act was passed in {}.', a: '1765', w: ['1764', '1767', '1770'], d: 'Parliament passed the Stamp Act', t: 'stamp act', sol: 'The Stamp Act came in 1765, one year after the Sugar Act.', acc: ['1765'] },
            { k: 'what', q: 'What did the Townshend Acts tax?', s: 'The Townshend Acts of 1767 taxed {} imported to the colonies.', a: 'glass, lead, paint, paper and tea', n: 'the Townshend Acts', w: ['newspapers and playing cards', 'sugar and molasses', 'horses and cattle'], d: '1767 taxes on glass, lead, paint, paper and tea', t: 'townshend', sol: 'The Townshend Acts put taxes on glass, lead, paint, paper and tea.', nt: true },
            { k: 'when', q: 'In what year were the Townshend Acts passed?', s: 'The Townshend Acts were passed in {}.', a: '1767', w: ['1764', '1765', '1774'], d: 'Parliament passed the Townshend Acts', t: 'townshend', sol: 'The Townshend Acts followed in 1767, after the Stamp Act was repealed.', acc: ['1767'] },
            { k: 'what', q: 'What slogan did colonists use to protest British taxes?', s: 'Colonists protested British taxes with the slogan "{}!"', a: 'No taxation without representation', w: ['Give me liberty or give me death', 'The regulars are coming out', 'Join or die'], t: 'slogan', sol: 'Colonists had no representatives in Parliament, so they said Parliament could not tax them.', acc: ['No taxation without representation', 'no taxation without representation!'] },
            { k: 'what', q: 'Why did colonists argue that Parliament had no right to tax them?', s: 'Colonists argued that Parliament could not tax them because {}.', a: 'they had no representatives in Parliament', w: ['the taxes were too small to matter', 'they wanted to pay France instead', 'only the king was allowed to tax'], t: 'slogan', sol: 'The colonists had no vote in Parliament, so they said only their own assemblies could tax them.', nt: true },
            { k: 'who', q: 'Who founded the Sons of Liberty?', s: '{} founded the Sons of Liberty, a group that protested British policies.', a: 'Samuel Adams', w: ['John Adams', 'Paul Revere', 'Patrick Henry'], d: 'Boston leader who founded the Sons of Liberty', t: 'samuel adams', sol: 'Samuel Adams of Boston organized colonial protests and founded the Sons of Liberty.', acc: ['Samuel Adams', 'Sam Adams'] },
            { k: 'who', q: 'Samuel Adams was the cousin of which future president?', s: 'Samuel Adams was the cousin of future president {}.', a: 'John Adams', w: ['George Washington', 'Thomas Jefferson', 'John Jay'], d: 'Massachusetts delegate to the First Continental Congress and a future president', t: 'john adams', sol: 'John Adams, a delegate from Massachusetts, was Samuel Adams\'s cousin.', acc: ['John Adams'] },
            { k: 'what', q: 'In a boycott, how did colonists protest?', s: 'In a boycott, colonists protested by {}.', a: 'refusing to buy British goods', w: ['sending letters to the king', 'making their own cloth', 'threatening tax collectors'], t: 'boycott', sol: 'A boycott is a refusal to buy certain goods as a protest.', nt: true },
            { k: 'what', q: 'What did colonists do in the homespun movement?', s: 'In the homespun movement, colonists {}.', a: 'made their own cloth instead of buying British textiles', w: ['refused to drink tea', 'printed their own newspapers', 'built their own warships'], t: 'homespun', sol: 'Homespun cloth meant colonists did not have to buy British textiles.', nt: true },
            { k: 'when', q: 'In what year did Parliament repeal the Stamp Act?', s: 'Parliament repealed the Stamp Act in {}.', a: '1766', w: ['1765', '1770', '1773'], d: 'Parliament repealed the Stamp Act but passed the Declaratory Act', t: 'repeal', sol: 'Colonial protests worked: the Stamp Act was repealed in 1766.', acc: ['1766'] },
            { k: 'what', q: 'What did the Declaratory Act state?', s: 'The Declaratory Act stated that {}.', a: 'Parliament had the right to tax the colonies "in all cases whatsoever"', w: ['the Stamp Act would return the next year', 'the colonies were now independent', 'Boston Harbor would be closed'], t: 'declaratory act', sol: 'Parliament repealed the Stamp Act but declared it could still tax the colonies in all cases.', nt: true },
            { k: 'what', q: 'What did colonists call the British soldiers stationed in Boston?', s: 'Colonists called the British soldiers stationed in Boston "{}."', a: 'redcoats', w: ['minutemen', 'burgesses', 'Tories'], t: 'redcoats', sol: 'British soldiers wore red coats, so colonists called them redcoats.', acc: ['redcoats', 'red coats', 'the redcoats'] },
            { k: 'when', q: 'On what date did the Boston Massacre happen?', s: 'The Boston Massacre happened on {}.', a: 'March 5, 1770', w: ['December 16, 1773', 'April 19, 1775', 'September 5, 1774'], t: 'boston massacre', sol: 'On March 5, 1770, nervous British soldiers fired into a Boston crowd.', acc: ['March 5, 1770', '1770', 'March 1770', '5 March 1770', 'March 5th, 1770'] },
            { k: 'what', q: 'How many colonists were killed in the Boston Massacre?', s: 'British soldiers killed {} colonists in the Boston Massacre.', a: 'five', w: ['eight', 'three', 'seventy'], t: 'boston massacre', sol: 'Five colonists died, including Crispus Attucks.', acc: ['five', '5'] },
            { k: 'who', q: 'Who was the first person killed in the Boston Massacre?', s: '{}, a sailor of African and Native American descent, was the first person killed in the Boston Massacre.', a: 'Crispus Attucks', w: ['Paul Revere', 'Samuel Adams', 'William Dawes'], d: 'sailor who was the first person killed in the Boston Massacre', t: 'attucks', sol: 'Crispus Attucks is considered the first casualty of the American Revolution.', acc: ['Crispus Attucks', 'Attucks'] },
            { k: 'who', q: 'Who made the famous engraving of the Boston Massacre?', s: '{} made a famous engraving showing British soldiers firing on peaceful colonists.', a: 'Paul Revere', w: ['Samuel Adams', 'John Adams', 'Crispus Attucks'], d: 'made an engraving of the Boston Massacre and later rode to warn of the British march', t: 'revere', sol: 'Paul Revere\'s engraving was propaganda that spread anti-British feeling.', acc: ['Paul Revere', 'Revere'] },
            { k: 'what', q: 'What is propaganda?', s: 'Propaganda is {}.', a: 'information designed to influence opinion', w: ['a tax on printed paper', 'a secret protest group', 'a peace treaty with France'], t: 'propaganda', sol: 'Revere\'s engraving was propaganda: it was not exactly accurate, but it shaped opinion.', nt: true },
            { k: 'what', q: 'Which company did the Tea Act give a monopoly on tea sales in America?', s: 'The Tea Act gave {} a monopoly on tea sales in America.', a: 'the British East India Company', w: ['the Sons of Liberty', 'the Virginia Company', 'the colonial assemblies'], t: 'tea act', sol: 'The Tea Act let the British East India Company control all tea sales in America.', acc: ['the British East India Company', 'East India Company', 'the East India Company', 'British East India Company'] },
            { k: 'when', q: 'On what date was the Boston Tea Party?', s: 'The Boston Tea Party took place on {}.', a: 'December 16, 1773', w: ['March 5, 1770', 'April 19, 1775', 'September 5, 1774'], t: 'boston tea party', sol: 'On December 16, 1773, colonists boarded three ships and dumped the tea.', acc: ['December 16, 1773', '1773', 'December 1773', '16 December 1773', 'December 16th, 1773'] },
            { k: 'what', q: 'How many chests of tea were dumped into Boston Harbor?', s: 'Colonists dumped {} chests of tea into Boston Harbor.', a: '342', w: ['42', '1,000', '73'], t: 'boston tea party', sol: 'The 342 chests of tea were worth thousands of dollars.', acc: ['342', 'three hundred forty-two', 'three hundred and forty-two'] },
            { k: 'what', q: 'Some colonists at the Boston Tea Party were disguised as what?', s: 'Some of the colonists at the Boston Tea Party were disguised as {}.', a: 'Mohawk Indians', w: ['British soldiers', 'French sailors', 'tax collectors'], t: 'boston tea party', sol: 'Some of the colonists dressed as Mohawk Indians to hide who they were.', acc: ['Mohawk Indians', 'Mohawks', 'Mohawk', 'Native Americans', 'Indians'] },
            { k: 'where', q: 'Where did colonists dump the tea in 1773?', s: 'The Boston Tea Party happened aboard three ships in {}.', a: 'Boston Harbor', w: ['Philadelphia', 'Lexington Green', 'Concord'], d: 'three British ships there were boarded and their tea dumped', t: 'boston tea party', sol: 'The three ships were anchored in Boston Harbor.', acc: ['Boston Harbor', 'Boston Harbour', 'Boston', 'the harbor in Boston'] },
            { k: 'when', q: 'In what year did Parliament pass the Intolerable Acts?', s: 'Parliament passed the Intolerable Acts in {}.', a: '1774', w: ['1770', '1773', '1775'], t: 'intolerable acts', sol: 'The Intolerable Acts (1774) punished Massachusetts for the 1773 Tea Party.', acc: ['1774'] },
            { k: 'what', q: 'What was another name for the Intolerable Acts?', s: 'The Intolerable Acts were also called the {}.', a: 'Coercive Acts', w: ['Townshend Acts', 'Declaratory Acts', 'Sugar Acts'], t: 'intolerable acts', sol: 'Britain called them the Coercive Acts; the colonists called them intolerable.', acc: ['Coercive Acts', 'the Coercive Acts'] },
            { k: 'what', q: 'What did the Boston Port Act do?', s: 'The Boston Port Act {}.', a: 'closed Boston Harbor until the tea was paid for', n: 'the Boston Port Act', w: ['took away Massachusetts\'s self-government', 'made colonists house British soldiers in their homes', 'let British officials be tried in Britain'], d: 'closed Boston Harbor until the tea was paid for', t: 'port act', sol: 'The Boston Port Act shut the harbor until colonists paid for the destroyed tea.', nt: true },
            { k: 'what', q: 'What did the Quartering Act require?', s: 'The Quartering Act {}.', a: 'required colonists to house British soldiers in their homes', n: 'the Quartering Act', w: ['closed Boston Harbor', 'took away Massachusetts\'s self-government', 'taxed glass, lead and paint'], d: 'required colonists to house British soldiers in their homes', t: 'quartering act', sol: 'Under the Quartering Act, colonists had to give British soldiers a place to stay.', nt: true },
            { k: 'what', q: 'What nickname did colonists give the Administration of Justice Act?', s: 'Colonists called the Administration of Justice Act the "{}."', a: 'Murder Act', w: ['Port Act', 'Stamp Act', 'Tea Act'], t: 'justice act', sol: 'It let British officials accused of crimes be tried in Britain, so colonists called it the Murder Act.', acc: ['Murder Act', 'the Murder Act'] },
            { k: 'what', q: 'What did Britain hope the Intolerable Acts would do?', s: 'Britain hoped the Intolerable Acts would {}.', a: 'isolate Massachusetts and scare the other colonies into obedience', w: ['start a war with France', 'raise money for the navy', 'end the fur trade'], t: 'britain mistake', sol: 'Britain wanted to make an example of Massachusetts, but the colonies united instead.', nt: true },
            { k: 'what', q: 'How did the other colonies react to the Intolerable Acts?', s: 'Because of the Intolerable Acts, {}.', a: 'the colonies united in support of Massachusetts', w: ['Massachusetts paid for the tea', 'the other colonies obeyed Britain', 'Boston surrendered its weapons'], t: 'britain mistake', sol: 'Colonists said, "If they can do this to Boston, they can do it to us!"', nt: true },
            { k: 'where', q: 'Where did the First Continental Congress meet?', s: 'In September 1774, delegates from 12 colonies met in {}.', a: 'Philadelphia', w: ['Boston', 'New York', 'Williamsburg'], d: 'delegates from 12 colonies met there in September 1774', t: 'first continental congress', sol: 'The First Continental Congress met in Philadelphia.', acc: ['Philadelphia', 'Philadelphia, Pennsylvania'] },
            { k: 'what', q: 'Which colony did not send delegates to the First Continental Congress?', s: '{} did not send delegates to the First Continental Congress.', a: 'Georgia', w: ['Virginia', 'New York', 'Massachusetts'], d: 'the only colony that sent no delegates to the First Continental Congress', t: 'georgia', sol: 'Only 12 colonies sent delegates; Georgia stayed away.', acc: ['Georgia'] },
            { k: 'what', q: 'How many colonies sent delegates to the First Continental Congress?', s: 'Delegates from {} colonies met at the First Continental Congress.', a: '12', w: ['13', '9', '5'], t: 'first continental congress', sol: 'Twelve colonies sent delegates; Georgia did not.', acc: ['12', 'twelve'] },
            { k: 'when', q: 'When did the First Continental Congress meet?', s: 'The First Continental Congress met in {}.', a: 'September 1774', w: ['December 1773', 'April 1775', 'March 1770'], t: 'first continental congress', sol: 'The First Continental Congress met in Philadelphia in September 1774.', acc: ['September 1774', '1774', 'Sept 1774', 'September of 1774'] },
            { k: 'who', q: 'Which delegate from New York later became the first Chief Justice?', s: '{} of New York, a delegate to the First Continental Congress, later became the first Chief Justice.', a: 'John Jay', w: ['John Adams', 'Patrick Henry', 'George Washington'], d: 'New York delegate who became the first Chief Justice', t: 'john jay', sol: 'John Jay of New York became the first Chief Justice of the United States.', acc: ['John Jay', 'Jay'] },
            { k: 'who', q: 'Who said, "I am not a Virginian, but an American!"?', s: '{} said, "I am not a Virginian, but an American!"', a: 'Patrick Henry', w: ['George Washington', 'John Jay', 'Samuel Adams'], d: 'famous speaker from Virginia who said "I am not a Virginian, but an American!"', t: 'patrick henry', sol: 'Patrick Henry, a famous speaker from Virginia, urged the colonies to think of themselves as one.', acc: ['Patrick Henry', 'Henry'] },
            { k: 'who', q: 'Which British general sent 700 soldiers to seize the weapons stored in Concord?', s: 'It was {} who sent 700 British soldiers to seize the weapons stored in Concord.', a: 'Thomas Gage', w: ['George Washington', 'King George III', 'Paul Revere'], d: 'British general who sent 700 soldiers to seize the weapons at Concord', t: 'gage', sol: 'General Thomas Gage learned the colonists were storing weapons in Concord.', acc: ['Thomas Gage', 'Gage', 'General Gage', 'General Thomas Gage'] },
            { k: 'who', q: 'Who rode with Paul Revere to warn the colonists?', s: 'Paul Revere, {} rode through the night to warn the colonists.', a: 'William Dawes and Samuel Prescott', w: ['Samuel Adams and John Hancock', 'Crispus Attucks and John Jay', 'Thomas Gage and Patrick Henry'], t: 'midnight ride', sol: 'Three riders, Revere, Dawes and Prescott, spread the warning.', nt: true },
            { k: 'what', q: 'According to the chapter, what did Paul Revere probably really shout?', s: 'Paul Revere probably shouted "{}" because everyone was British then.', a: 'The regulars are coming out!', w: ['The British are coming!', 'The redcoats have landed!', 'To arms, minutemen!'], t: 'midnight ride', sol: 'Everyone in the colonies was British, so Revere probably warned that the "regulars" (soldiers) were coming.', nt: true },
            { k: 'when', q: 'On what date were the battles of Lexington and Concord fought?', s: 'The battles of Lexington and Concord were fought on {}.', a: 'April 19, 1775', w: ['December 16, 1773', 'March 5, 1770', 'September 5, 1774'], t: 'lexington and concord', sol: 'The first shots of the Revolutionary War were fired on April 19, 1775.', acc: ['April 19, 1775', '1775', 'April 1775', '19 April 1775', 'April 19th, 1775'] },
            { k: 'what', q: 'How many minutemen were killed on Lexington Green?', s: 'At Lexington Green, {} minutemen were killed.', a: 'eight', w: ['five', 'seventy', 'seventy-three'], t: 'lexington', sol: 'Eight minutemen died at Lexington; no one knows who fired the first shot.', acc: ['eight', '8'] },
            { k: 'where', q: 'Where did minutemen force the British soldiers to retreat?', s: 'At {}, minutemen fired on the British soldiers and forced them to retreat.', a: 'Concord\'s North Bridge', n: 'the North Bridge in Concord', w: ['Lexington Green', 'Boston Harbor', 'Bunker Hill'], d: 'minutemen fired on the British there and forced them to retreat', t: 'concord', sol: 'At Concord\'s North Bridge the minutemen turned the British back.', acc: ['Concord\'s North Bridge', 'North Bridge', 'the North Bridge', 'Concord', 'Concord North Bridge', 'the North Bridge in Concord'] },
            { k: 'who', q: 'Which poet called the first shot at Lexington "the shot heard round the world"?', s: 'The poet {} called the first shot at Lexington "the shot heard round the world."', a: 'Ralph Waldo Emerson', w: ['Patrick Henry', 'Paul Revere', 'Samuel Adams'], d: 'poet who called the first shot at Lexington "the shot heard round the world"', t: 'emerson', sol: 'Emerson meant that the shot started a revolution that inspired people worldwide.', acc: ['Ralph Waldo Emerson', 'Emerson'] },
            { k: 'what', q: 'How many British soldiers did General Gage send to Concord?', s: 'General Gage sent {} British soldiers to seize the weapons at Concord.', a: '700', w: ['70', '7,000', '342'], t: 'gage', sol: 'Gage sent 700 soldiers; they met 70 minutemen at Lexington.', acc: ['700', 'seven hundred'] },
            { k: 'what', q: 'How many colonial minutemen met the British on Lexington Green?', s: 'The British met {} colonial minutemen on Lexington Green.', a: '70', w: ['700', '8', '342'], t: 'lexington', sol: 'About 70 minutemen faced 700 British soldiers at Lexington.', acc: ['70', 'seventy', 'about 70'] },
            { k: 'what', q: 'How many British soldiers were killed during the retreat to Boston?', s: 'During the British retreat to Boston, {} British soldiers were killed.', a: '73', w: ['8', '5', '342'], t: 'retreat', sol: 'Thousands of militiamen attacked the retreating British: 73 killed, 200 wounded or missing.', acc: ['73', 'seventy-three', 'seventy three'] },
        ],
        causes: [
            { c: 'the French and Indian War left Britain with a huge debt', e: 'King George III and Parliament decided the colonies should pay new taxes', t: 'war debt' },
            { c: 'Britain wanted to avoid conflicts between settlers and Native Americans', e: 'the Proclamation of 1763 banned settlement west of the Appalachians', t: 'proclamation' },
            { c: 'colonists had no representatives in Parliament', e: 'colonists protested with the slogan "No taxation without representation!"', t: 'slogan' },
            { c: 'colonists boycotted British goods and protested the Stamp Act', e: 'Parliament repealed the Stamp Act in 1766', t: 'repeal' },
            { c: 'a Boston crowd threw snowballs, ice and insults at nervous British soldiers', e: 'the soldiers fired into the crowd and killed five colonists', t: 'boston massacre' },
            { c: 'Paul Revere\'s engraving showed redcoats shooting peaceful colonists', e: 'colonists everywhere came to see the Boston Massacre as proof of British cruelty', t: 'revere' },
            { c: 'the Tea Act gave the East India Company a monopoly on tea', e: 'colonists dumped 342 chests of tea into Boston Harbor', t: 'tea act' },
            { c: 'Britain was furious that colonists had destroyed the tea', e: 'Parliament passed the Intolerable Acts, closing Boston Harbor', t: 'intolerable acts' },
            { c: 'Parliament tried to isolate Massachusetts with the Intolerable Acts', e: 'the other colonies united behind Massachusetts and sent delegates to Philadelphia', t: 'britain mistake' },
            { c: 'most delegates at the First Continental Congress still hoped for compromise', e: 'Congress sent a petition to King George III instead of declaring independence', t: 'first continental congress' },
            { c: 'General Gage learned that colonists were storing weapons in Concord', e: 'Gage sent 700 soldiers to seize the weapons', t: 'gage' },
            { c: 'someone fired a shot on Lexington Green on April 19, 1775', e: 'the Revolutionary War began', t: 'lexington' },
            { c: 'thousands of militiamen attacked the British as they marched back from Concord', e: 'the British lost 73 killed and 200 wounded or missing', t: 'retreat' },
        ],
        events: [
            { t: 1754, y: '1754', e: 'The French and Indian War begins', topic: 'french and indian war' },
            { t: 1763.1, e: 'Britain defeats France and wins the French and Indian War', topic: 'french and indian war' },
            { t: 1763.5, y: '1763', e: 'The Proclamation of 1763 bans settlement west of the Appalachians', topic: 'proclamation' },
            { t: 1764, y: '1764', e: 'Parliament passes the Sugar Act', topic: 'sugar act' },
            { t: 1765, y: '1765', e: 'Parliament passes the Stamp Act', topic: 'stamp act' },
            { t: 1766, y: '1766', e: 'Parliament repeals the Stamp Act and passes the Declaratory Act', topic: 'repeal' },
            { t: 1767, y: '1767', e: 'Parliament passes the Townshend Acts', topic: 'townshend' },
            { t: 1770.2, y: '1770 (March 5)', e: 'The Boston Massacre: British soldiers kill five colonists', topic: 'boston massacre' },
            { t: 1770.3, e: 'Paul Revere\'s engraving of the Boston Massacre spreads through the colonies', topic: 'revere' },
            { t: 1773.5, e: 'Parliament passes the Tea Act', topic: 'tea act' },
            { t: 1773.9, y: '1773 (December 16)', e: 'The Boston Tea Party: 342 chests of tea are dumped into Boston Harbor', topic: 'boston tea party' },
            { t: 1774.3, e: 'Parliament passes the Intolerable Acts to punish Massachusetts', topic: 'intolerable acts' },
            { t: 1774.7, y: 'September 1774', e: 'The First Continental Congress meets in Philadelphia', topic: 'first continental congress' },
            { t: 1775.29, e: 'Paul Revere, William Dawes and Samuel Prescott ride to warn the colonists', topic: 'midnight ride' },
            { t: 1775.3, y: '1775 (April 19)', e: 'The battles of Lexington and Concord begin the Revolutionary War', topic: 'lexington and concord' },
        ],
        groups: [
            { label: 'tax law', rev: 'Which of these describes the <b>{cat}</b>?', cats: ['Sugar Act', 'Stamp Act', 'Townshend Acts', 'Tea Act'], items: [
                ['a tax on molasses', 0, 'sugar act'], ['a tax on sugar imported to the colonies', 0, 'sugar act'], ['passed in 1764', 0, 'sugar act'],
                ['a tax on newspapers and legal documents', 1, 'stamp act'], ['required an official stamp to prove the tax was paid', 1, 'stamp act'], ['passed in 1765', 1, 'stamp act'], ['repealed in 1766 after colonial protests', 1, 'repeal'], ['a tax on playing cards', 1, 'stamp act'],
                ['taxes on glass, lead and paint', 2, 'townshend'], ['passed in 1767', 2, 'townshend'],
                ['gave the East India Company a monopoly on tea', 3, 'tea act'], ['led directly to the Boston Tea Party', 3, 'tea act'],
            ] },
            { label: 'side', rev: 'Which of these was a <b>{cat}</b>?', cats: ['British action', 'Colonial response'], items: [
                ['Proclamation of 1763', 0, 'proclamation'], ['Declaratory Act', 0, 'declaratory act'], ['Intolerable Acts', 0, 'intolerable acts'], ['stationing redcoats in Boston', 0, 'redcoats'], ['closing Boston Harbor', 0, 'port act'], ['sending 700 soldiers to Concord', 0, 'gage'], ['Quartering Act', 0, 'quartering act'],
                ['boycott of British goods', 1, 'boycott'], ['homespun cloth', 1, 'homespun'], ['Boston Tea Party', 1, 'boston tea party'], ['petitions to the king', 1, 'petition'], ['First Continental Congress', 1, 'first continental congress'], ['Sons of Liberty', 1, 'sons of liberty'], ['Paul Revere\'s midnight ride', 1, 'midnight ride'],
            ] },
            { label: 'Intolerable Act', rev: 'Which of these describes the <b>{cat}</b>?', cats: ['Boston Port Act', 'Massachusetts Government Act', 'Administration of Justice Act', 'Quartering Act'], items: [
                ['closed Boston Harbor until the tea was paid for', 0, 'port act'], ['took away Massachusetts\'s self-government', 1, 'government act'], ['let British officials accused of crimes be tried in Britain', 2, 'justice act'], ['colonists called it the "Murder Act"', 2, 'justice act'], ['required colonists to house British soldiers', 3, 'quartering act'],
            ] },
        ],
        cards: [
            { t: 'Paying for the War', p: 'Britain won the French and Indian War in 1763 and gained control of much of North America, but the fighting had cost a fortune. King George III and Parliament believed the colonists should help pay for their own defense. Parliament passed the Sugar Act in 1764 and the Stamp Act in 1765, which taxed newspapers, legal documents and even playing cards.', qs: [
                { q: 'According to the passage, why did Britain begin taxing the colonies?', a: 'To help pay the cost of the French and Indian War', w: ['To punish the Boston Tea Party', 'To pay the East India Company', 'To build forts in the West'], sol: 'The war left Britain with a huge debt, and it wanted the colonies to share the cost.', topic: 'war debt' },
                { q: 'Which of these was taxed by the Stamp Act?', a: 'Newspapers', w: ['Molasses', 'Glass', 'Tea'], sol: 'The Stamp Act taxed printed materials such as newspapers, legal documents and playing cards.', topic: 'stamp act' },
            ] },
            { t: 'No Taxation Without Representation', p: 'The colonists were furious. They had no representatives in Parliament, so they said Parliament had no right to tax them. Their slogan became "No taxation without representation!" Samuel Adams organized the Sons of Liberty in Boston, and colonists boycotted British goods, sent petitions and spun their own cloth. In 1766 Parliament gave in and repealed the Stamp Act.', qs: [
                { q: 'Why did the colonists say Parliament had no right to tax them?', a: 'They had no representatives in Parliament', w: ['The taxes were only on tea', 'The king had promised no taxes', 'They already paid taxes to France'], sol: 'Without a vote in Parliament, colonists said only their own assemblies could tax them.', topic: 'slogan' },
                { q: 'Who organized the Sons of Liberty?', a: 'Samuel Adams', acc: ['Samuel Adams', 'Sam Adams'], sol: 'Samuel Adams led the protests in Boston.', topic: 'samuel adams' },
            ] },
            { t: 'Trouble in Boston', p: 'On March 5, 1770, a crowd in Boston surrounded a group of British soldiers, pelting them with snowballs, ice and insults. The nervous soldiers fired, killing five colonists, including a sailor named Crispus Attucks. Samuel Adams and Paul Revere called it a massacre, and Revere\'s engraving of the event spread anger at Britain across the colonies.', qs: [
                { q: 'How many colonists were killed on March 5, 1770?', a: 'five', acc: ['five', '5'], sol: 'Five colonists died, including Crispus Attucks.', topic: 'boston massacre' },
                { q: 'What effect did Paul Revere\'s engraving have?', a: 'It spread anger at Britain across the colonies', w: ['It showed exactly what happened', 'It made colonists forgive the soldiers', 'It ended the Townshend Acts'], sol: 'The engraving was propaganda that turned colonists against Britain.', topic: 'revere' },
            ] },
            { t: 'Tea in the Harbor', p: 'In 1773 Parliament gave the British East India Company a monopoly on selling tea in America. Colonists saw the Tea Act as one more attempt to control them. On the night of December 16, 1773, colonists, some disguised as Mohawk Indians, boarded three ships in Boston Harbor and dumped 342 chests of tea into the water.', qs: [
                { q: 'Which company received a monopoly on tea sales in America?', a: 'The British East India Company', w: ['The Virginia Company', 'The Sons of Liberty', 'The Boston Harbor Company'], sol: 'The Tea Act gave the East India Company control of tea sales.', topic: 'tea act' },
                { q: 'How many chests of tea were dumped into the harbor?', a: '342', acc: ['342', 'three hundred forty-two', 'three hundred and forty-two'], sol: 'The passage says 342 chests went into the water.', topic: 'boston tea party' },
            ] },
            { t: 'Punishment Backfires', p: 'Parliament answered the Tea Party with the Intolerable Acts in 1774. Boston Harbor was closed until the tea was paid for, Massachusetts lost its self-government and colonists had to house British soldiers. Britain hoped to isolate Massachusetts, but the plan backfired. In September 1774, delegates from twelve colonies met in Philadelphia as the First Continental Congress to support Boston.', qs: [
                { q: 'What did Britain hope the Intolerable Acts would do?', a: 'Isolate Massachusetts and frighten the other colonies', w: ['Start a war with France', 'Give Massachusetts more freedom', 'Lower the price of tea'], sol: 'Britain wanted to make an example of Massachusetts, but the colonies united instead.', topic: 'britain mistake' },
                { q: 'In which city did the First Continental Congress meet?', a: 'Philadelphia', acc: ['Philadelphia', 'Philadelphia, Pennsylvania'], sol: 'Delegates from twelve colonies met in Philadelphia in September 1774.', topic: 'first continental congress' },
            ] },
            { t: 'The Shot Heard Round the World', p: 'In April 1775, General Thomas Gage sent 700 soldiers to seize weapons the colonists had stored in Concord. Paul Revere, William Dawes and Samuel Prescott rode through the night to spread the warning. At dawn on April 19, the British met seventy minutemen on Lexington Green. Someone fired, eight minutemen died, and the Revolutionary War had begun.', qs: [
                { q: 'Why did General Gage send soldiers toward Concord?', a: 'To seize weapons the colonists had stored there', w: ['To arrest Paul Revere', 'To collect the tea tax', 'To close Boston Harbor'], sol: 'Gage had learned that colonists were storing weapons in Concord.', topic: 'gage' },
                { q: 'How many minutemen were killed on Lexington Green?', a: 'eight', acc: ['eight', '8'], sol: 'Eight minutemen died at Lexington; no one knows who fired first.', topic: 'lexington' },
            ] },
        ],
        open: [
            { q: 'Explain why Britain began taxing the colonies after the French and Indian War, and why the colonists thought the taxes were unfair.', sample: 'The war left Britain with a huge debt, and King George III and Parliament believed the colonies should help pay for their own defense. The colonists thought the taxes were unfair because they had no representatives in Parliament, so they said only their own assemblies could tax them.', check: ['Mentions the war debt', 'Explains "no taxation without representation"', 'Complete sentences'], topic: 'war debt' },
            { q: 'Why did the colonists hold the Boston Tea Party? Describe what happened on December 16, 1773.', sample: 'The Tea Act gave the British East India Company a monopoly on tea, and colonists saw it as another attempt to control them. On December 16, 1773, colonists, some disguised as Mohawk Indians, boarded three ships in Boston Harbor and dumped 342 chests of tea into the water.', check: ['Gives the Tea Act or the monopoly as the reason', 'Describes the tea being dumped into Boston Harbor', 'Complete sentences'], topic: 'boston tea party' },
            { q: 'Britain hoped the Intolerable Acts would scare the colonies into obedience. Explain what happened instead.', sample: 'Britain wanted to isolate Massachusetts and frighten the other colonies. Instead the colonies united behind Massachusetts, saying "If they can do this to Boston, they can do it to us," and sent delegates to the First Continental Congress in Philadelphia.', check: ['States Britain\'s goal (isolate Massachusetts, scare the others)', 'Explains that the colonies united and met in the First Continental Congress', 'Complete sentences'], topic: 'britain mistake' },
            { q: 'Explain how Samuel Adams and Paul Revere used the Boston Massacre as propaganda.', sample: 'They called the shooting a massacre, and Paul Revere made an engraving that showed British soldiers firing on peaceful colonists. The picture was not exactly accurate, but it spread anti-British feeling throughout the colonies.', check: ['Mentions Revere\'s engraving', 'Explains that it was not fully accurate but influenced opinion', 'Complete sentences'], topic: 'revere' },
            { q: 'Describe two forms of protest the colonists used before the war, and explain how a boycott could put pressure on Britain.', sample: 'Colonists sent petitions asking Parliament to repeal the laws and made homespun cloth instead of buying British textiles. In a boycott they refused to buy British goods, so British merchants lost money and pushed Parliament to change the laws.', check: ['Names two forms of protest from the chapter', 'Explains that a boycott hurts British sales', 'Complete sentences'], topic: 'boycott' },
            { q: 'What happened at Lexington and Concord on April 19, 1775, and why is the first shot called "the shot heard round the world"?', sample: 'British soldiers sent to seize weapons met minutemen at Lexington, where a shot was fired and eight minutemen died; at Concord\'s North Bridge the minutemen forced the British to retreat. Emerson called the first shot "the shot heard round the world" because it began a revolution that inspired people everywhere.', check: ['Describes the fighting at Lexington and Concord', 'Explains the meaning of the phrase', 'Complete sentences'], topic: 'lexington and concord' },
            { q: 'Why were colonists angry about the Proclamation of 1763? Give two reasons.', sample: 'The Proclamation banned settlement west of the Appalachian Mountains. Colonists were angry because they wanted to expand westward and because they had fought in the French and Indian War partly to win those western lands.', check: ['Says what the Proclamation banned', 'Gives two reasons from the chapter', 'Complete sentences'], topic: 'proclamation' },
        ],
    };

    HW.register(historyBank(D));
})();
