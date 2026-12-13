/* Homework: Chapter 7: Creating the Constitution — history/american-history/unit2/chapter7-constitution.html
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
        id: 'history/chapter7-constitution', title: 'Chapter 7: Creating the Constitution', short: 'Chapter 7',
        page: 'history/american-history/unit2/chapter7-constitution.html', icon: '📜', color: '#6b4fbb',
        reminder: 'The weak Articles of Confederation (1781) were replaced by the Constitution written in Philadelphia in 1787. The Great Compromise made a two-house Congress; the Constitution became law in 1788; the Bill of Rights (the first 10 amendments) was ratified in 1791.',
        plan: { dates: 1, tf: 8 },
        terms: [
            ['Articles of Confederation', 'America\'s first constitution (1781–1789), which created a weak central government', 'articles', ['the Articles of Confederation', 'the Articles', 'Articles']],
            ['Constitutional Convention', '1787 meeting in Philadelphia that created the U.S. Constitution', 'convention', ['the Constitutional Convention', 'the Convention']],
            ['Great Compromise', 'Created a two-house legislature with representation based on population (House) and equal representation (Senate)', 'great compromise', ['the Great Compromise', 'Connecticut Compromise', 'the Connecticut Compromise']],
            ['Separation of powers', 'Division of government into legislative, executive and judicial branches', 'separation of powers', ['the separation of powers']],
            ['Checks and balances', 'System allowing each branch to limit the power of the others', 'checks and balances', ['checks & balances']],
            ['Federalism', 'Sharing of power between national and state governments', 'federalism'],
            ['Federalists', 'Supporters of the Constitution who favored a strong central government', 'federalists', ['Federalist', 'the Federalists']],
            ['Anti-Federalists', 'Opponents of the Constitution who feared a strong central government', 'anti-federalists', ['Anti-Federalist', 'the Anti-Federalists', 'Antifederalists']],
            ['Bill of Rights', 'First 10 amendments to the Constitution, protecting individual rights', 'bill of rights', ['the Bill of Rights']],
            ['Ratification', 'Official approval of the Constitution by the states', 'ratification', ['ratify', 'ratifying']],
            ['Popular sovereignty', 'The principle that the government\'s power comes from the people ("We the People")', 'popular sovereignty'],
            ['Limited government', 'The principle that government can only do what the Constitution allows', 'limited government'],
            ['Judicial review', 'The power of courts to decide whether a law violates the Constitution', 'judicial review'],
            ['Veto', 'The president\'s power to reject a law passed by Congress', 'veto', ['a veto', 'veto power']],
            ['Impeach', 'To charge the president with wrongdoing; the first step for Congress to remove a president', 'impeach', ['impeachment', 'to impeach']],
            ['Amendment', 'An official change or addition to the Constitution', 'amendment', ['an amendment', 'amendments']],
            ['Three-Fifths Compromise', 'Agreement to count each enslaved person as 3/5 of a person for both representation and taxation', 'three-fifths', ['the Three-Fifths Compromise', 'Three Fifths Compromise', '3/5 Compromise']],
            ['Federalist Papers', '85 essays written by Hamilton, Madison and Jay to defend the Constitution', 'federalist papers', ['the Federalist Papers', 'The Federalist']],
            ['Concurrent powers', 'Powers that both the national and state governments have, such as taxing', 'concurrent powers', ['concurrent power', 'shared powers']],
        ],
        facts: [
            { k: 'when', q: 'In what year did the states adopt the Articles of Confederation?', s: 'In {}, the states adopted the Articles of Confederation, America\'s first constitution.', a: '1781', w: ['1776', '1787', '1791'], d: 'the states adopted the Articles of Confederation', t: 'articles', sol: 'The Articles of Confederation were America\'s first constitution, adopted in 1781.', acc: ['1781'] },
            { k: 'what', q: 'What kind of Congress did the Articles of Confederation create?', s: 'Under the Articles of Confederation, Congress was {}.', a: 'a one-house legislature in which each state had one vote', w: ['a two-house legislature based on population', 'a council led by a president', 'a national court with 13 judges'], t: 'articles congress', sol: 'The Articles created a one-house Congress where every state had a single vote.', nt: true },
            { k: 'what', q: 'Which of these did NOT exist under the Articles of Confederation?', s: 'Under the Articles of Confederation there was no {}.', a: 'president', w: ['Congress', 'state government', 'vote for each state'], t: 'articles branches', sol: 'The Articles had no executive branch (no president) and no national court system.', acc: ['president', 'executive', 'executive branch', 'national court system', 'judicial branch', 'national courts', 'courts'] },
            { k: 'what', q: 'How could Congress get money under the Articles of Confederation?', s: 'Under the Articles, Congress {}.', a: 'could not tax and could only request money from the states', w: ['collected a tax on all trade', 'printed as much money as it wanted', 'taxed each state the same amount'], t: 'articles tax', sol: 'With no power to tax, Congress could not pay debts or fund an army.', nt: true },
            { k: 'what', q: 'How many states had to agree to change the Articles of Confederation?', s: 'Changing the Articles of Confederation required the agreement of {}.', a: 'all 13 states', w: ['9 of 13 states', 'a majority of states', 'the president and Congress'], t: 'articles amend', sol: 'Because every state had to agree, the Articles were very hard to change.', acc: ['all 13 states', 'all thirteen states', 'all the states', 'every state', '13 states', 'all 13', '13', 'thirteen'] },
            { k: 'who', q: 'Who led the Massachusetts farmers\' rebellion of 1786–1787?', s: '{} led Massachusetts farmers in a rebellion against high taxes and debt.', a: 'Daniel Shays', w: ['James Madison', 'Patrick Henry', 'George Mason'], d: 'led Massachusetts farmers in a rebellion against high taxes and debt', t: 'shays', sol: 'Shays\' Rebellion showed that the Articles government was too weak to keep order.', acc: ['Daniel Shays', 'Shays'] },
            { k: 'where', q: 'In which state did Shays\' Rebellion take place?', s: 'Shays\' Rebellion (1786–1787) took place in {}.', a: 'Massachusetts', w: ['Virginia', 'New Jersey', 'Delaware'], d: 'farmers there rebelled against high taxes and debt in Shays\' Rebellion', t: 'shays', sol: 'Daniel Shays led farmers in Massachusetts.', acc: ['Massachusetts'] },
            { k: 'what', q: 'What did Shays\' Rebellion show?', s: 'Shays\' Rebellion showed that {}.', a: 'the Articles government was too weak to maintain order', w: ['the farmers supported the Articles', 'taxes in Massachusetts were too low', 'the states had too little power'], t: 'shays', sol: 'The rebellion convinced leaders that a stronger government was needed.', nt: true },
            { k: 'when', q: 'When did Shays\' Rebellion happen?', s: 'Shays\' Rebellion took place in {}.', a: '1786–1787', w: ['1776–1777', '1791–1792', '1803–1804'], d: 'Massachusetts farmers rebelled under Daniel Shays', t: 'shays date', sol: 'Shays\' Rebellion (1786–1787) came just before the Constitutional Convention.', acc: ['1786-1787', '1786–1787', '1786', '1787', '1786 to 1787', '1786 1787', '1786 and 1787'] },
            { k: 'where', q: 'Where did the Constitutional Convention meet?', s: 'In May 1787, delegates from 12 states met in {} to revise the Articles.', a: 'Philadelphia', w: ['Boston', 'New York', 'Richmond'], d: 'the Constitutional Convention met there in 1787', t: 'convention', sol: 'The Constitutional Convention met in Philadelphia.', acc: ['Philadelphia', 'Philadelphia, Pennsylvania'] },
            { k: 'when', q: 'When did the Constitutional Convention meet?', s: 'The Constitutional Convention met in {}.', a: 'May 1787', w: ['May 1781', 'July 1776', 'June 1791'], d: 'the Constitutional Convention wrote a new constitution', t: 'convention date', sol: 'The delegates met in Philadelphia in May 1787.', acc: ['1787', 'May 1787'] },
            { k: 'what', q: 'How many states sent delegates to the Constitutional Convention?', s: 'Delegates from {} states attended the Constitutional Convention.', a: '12', w: ['13', '9', '5'], t: 'convention', sol: 'Twelve of the thirteen states sent delegates.', acc: ['12', 'twelve'] },
            { k: 'what', q: 'The delegates were sent to revise the Articles. What did they do instead?', s: 'The delegates were sent to revise the Articles, but instead they {}.', a: 'wrote a completely new constitution', w: ['went home without agreeing', 'added a Bill of Rights to the Articles', 'declared war on Britain'], t: 'new constitution', sol: 'The Convention decided the Articles could not be fixed and wrote a new constitution.', nt: true },
            { k: 'who', q: 'Who was President of the Constitutional Convention?', s: '{} served as President of the Constitutional Convention.', a: 'George Washington', w: ['James Madison', 'Benjamin Franklin', 'Alexander Hamilton'], d: 'President of the Constitutional Convention', t: 'washington', sol: 'Washington presided over the Convention.', acc: ['George Washington', 'Washington'] },
            { k: 'who', q: 'Who is called the "Father of the Constitution"?', s: '{} is called the "Father of the Constitution" and kept detailed notes of the Convention.', a: 'James Madison', w: ['George Washington', 'Benjamin Franklin', 'John Jay'], d: '"Father of the Constitution," who kept detailed notes and proposed the Virginia Plan', t: 'madison', sol: 'Madison proposed the Virginia Plan and later wrote the Bill of Rights.', acc: ['James Madison', 'Madison'] },
            { k: 'who', q: 'Who was the oldest delegate at the Convention, aged 81?', s: '{}, the oldest delegate at 81, urged the others to compromise.', a: 'Benjamin Franklin', w: ['George Washington', 'Patrick Henry', 'Daniel Shays'], d: 'oldest delegate at 81, who urged compromise', t: 'franklin', sol: 'Franklin, at 81, pushed the delegates toward compromise.', acc: ['Benjamin Franklin', 'Franklin', 'Ben Franklin'] },
            { k: 'who', q: 'Which delegate favored a strong central government and helped write the Federalist Papers?', s: '{} favored a strong central government and helped write the Federalist Papers.', a: 'Alexander Hamilton', w: ['Patrick Henry', 'George Mason', 'Daniel Shays'], d: 'favored a strong central government and helped write the Federalist Papers', t: 'hamilton', sol: 'Hamilton was a leading Federalist.', acc: ['Alexander Hamilton', 'Hamilton'] },
            { k: 'what', q: 'What did the Virginia Plan call for?', s: 'The Virginia Plan called for {}, which favored large states.', a: 'representation based on population', n: 'the Virginia Plan', w: ['equal representation for each state', 'a one-house Congress', 'a king chosen by the states'], d: 'called for representation based on population, favoring large states', t: 'virginia plan', sol: 'Madison\'s Virginia Plan based representation on population, so large states would have more votes.', acc: ['representation based on population', 'representation by population', 'population'] },
            { k: 'what', q: 'What did the New Jersey Plan call for?', s: 'The New Jersey Plan called for {}, which favored small states.', a: 'equal representation for each state', n: 'the New Jersey Plan', w: ['representation based on population', 'a two-house Congress', 'a stronger president'], d: 'called for equal representation for each state, favoring small states', t: 'new jersey plan', sol: 'Under the New Jersey Plan every state would have the same number of votes.', acc: ['equal representation for each state', 'equal representation', 'each state gets equal representation', 'equal votes for each state', 'equal representation for every state'] },
            { k: 'what', q: 'What did the Great Compromise create?', s: 'The Great Compromise created {}.', a: 'a two-house legislature', n: 'the Great Compromise', w: ['a one-house Congress', 'a king and a Senate', 'a national court'], d: 'created a two-house legislature: a House based on population and a Senate with equal representation', t: 'great compromise', sol: 'The House is based on population; the Senate gives each state two senators.', acc: ['a two-house legislature', 'two-house legislature', 'a two-house Congress', 'two houses', 'a Congress with two houses', 'a bicameral legislature', 'the House and the Senate'] },
            { k: 'what', q: 'What is another name for the Great Compromise?', s: 'The Great Compromise is also called the {}.', a: 'Connecticut Compromise', w: ['Virginia Compromise', 'Three-Fifths Compromise', 'Philadelphia Compromise'], t: 'great compromise', sol: 'The Great Compromise is also known as the Connecticut Compromise.', acc: ['Connecticut Compromise', 'the Connecticut Compromise', 'Connecticut'] },
            { k: 'what', q: 'In the House of Representatives, what is each state\'s representation based on?', s: 'In the House of Representatives, each state\'s representation is based on {}.', a: 'population', w: ['equal representation', 'land area', 'wealth'], t: 'house', sol: 'States with more people have more representatives in the House.', acc: ['population', 'the population of the state', 'how many people live there', 'its population'] },
            { k: 'what', q: 'How many senators does each state have?', s: 'In the Senate, every state has {} senators.', a: '2', w: ['1', '3', '10'], t: 'senate', sol: 'Every state has two senators, so representation in the Senate is equal.', acc: ['2', 'two'] },
            { k: 'what', q: 'How did the Three-Fifths Compromise count each enslaved person?', s: 'The Three-Fifths Compromise counted each enslaved person as {} of a person for representation and taxation.', a: 'three-fifths', w: ['one-half', 'one-tenth', 'one whole'], t: 'three-fifths', sol: 'This tragic compromise treated human beings as fractions.', acc: ['three-fifths', '3/5', 'three fifths', '3 5'] },
            { k: 'what', q: 'How did Southern states want enslaved people to be counted?', s: 'Southern states wanted to count enslaved people for {}.', a: 'representation but not for taxes', w: ['taxes but not for representation', 'neither representation nor taxes', 'voting rights'], t: 'three-fifths', sol: 'Counting enslaved people for representation would give the South more seats in Congress.', nt: true },
            { k: 'when', q: 'Until what year was Congress forbidden to ban the slave trade?', s: 'Under the Slave Trade Compromise, Congress could not ban the slave trade until {}.', a: '1808', w: ['1788', '1791', '1803'], d: 'the earliest year Congress was allowed to ban the slave trade', t: 'slave trade', sol: 'The compromise protected the slave trade for 20 years, until 1808.', acc: ['1808'] },
            { k: 'what', q: 'Which principle do the words "We the People" show?', s: 'The words "We the People" show the principle of {}: the government\'s power comes from the people.', a: 'popular sovereignty', w: ['federalism', 'limited government', 'judicial review'], t: 'popular sovereignty', sol: 'Popular sovereignty means the people are the source of the government\'s power.', acc: ['popular sovereignty'] },
            { k: 'what', q: 'What is the principle that government can only do what the Constitution allows?', s: 'The principle that government can only do what the Constitution allows is called {}.', a: 'limited government', w: ['popular sovereignty', 'federalism', 'checks and balances'], t: 'limited government', sol: 'Limited government means the Constitution sets limits on what government may do.', acc: ['limited government'] },
            { k: 'what', q: 'What does the legislative branch (Congress) do?', s: 'The legislative branch (Congress) {}.', a: 'makes laws', w: ['enforces laws', 'interprets laws', 'vetoes laws'], t: 'legislative', sol: 'Congress is the lawmaking branch.', acc: ['makes laws', 'makes the laws', 'writes laws', 'passes laws', 'writes the laws', 'passes the laws'] },
            { k: 'what', q: 'What does the executive branch (the President) do?', s: 'The executive branch (the President) {}.', a: 'enforces laws', w: ['makes laws', 'interprets laws', 'declares laws unconstitutional'], t: 'executive', sol: 'The president carries out, or enforces, the laws.', acc: ['enforces laws', 'enforces the laws', 'carries out laws', 'carries out the laws', 'executes laws', 'executes the laws'] },
            { k: 'what', q: 'What does the judicial branch (the courts) do?', s: 'The judicial branch (the courts) {}.', a: 'interprets laws', w: ['makes laws', 'enforces laws', 'vetoes laws'], t: 'judicial', sol: 'The courts interpret the laws and decide what they mean.', acc: ['interprets laws', 'interprets the laws', 'explains laws', 'decides what laws mean', 'interprets'] },
            { k: 'what', q: 'How can the president check Congress?', s: 'The president can check Congress by {} laws it passes.', a: 'vetoing', w: ['impeaching', 'interpreting', 'ratifying'], t: 'veto', sol: 'A veto rejects a law passed by Congress.', acc: ['vetoing', 'veto', 'vetoing laws', 'rejecting'] },
            { k: 'what', q: 'What can Congress do to remove a president?', s: 'Congress can {} and remove the president.', a: 'impeach', w: ['veto', 'pardon', 'ratify'], t: 'impeach', sol: 'Impeachment is Congress\'s check on the president.', acc: ['impeach', 'impeaching', 'impeach him', 'impeach the president'] },
            { k: 'what', q: 'How can the Supreme Court check Congress?', s: 'The Supreme Court can check Congress by {}.', a: 'declaring laws unconstitutional', w: ['vetoing laws', 'controlling the budget', 'approving treaties'], t: 'judicial review', sol: 'The Court can strike down laws that violate the Constitution.', acc: ['declaring laws unconstitutional', 'declaring a law unconstitutional', 'judicial review', 'ruling laws unconstitutional', 'striking down laws', 'declaring them unconstitutional'] },
            { k: 'what', q: 'What must the Senate approve?', s: 'The Senate must approve {}.', a: 'treaties and presidential appointments', w: ['the president\'s vetoes', 'Supreme Court rulings', 'state laws'], t: 'senate check', sol: 'Senate approval of treaties and appointments is a check on the president.', nt: true },
            { k: 'what', q: 'Who controls the budget?', s: '{} controls the budget.', a: 'Congress', w: ['The president', 'The Supreme Court', 'The states'], t: 'budget', sol: 'Control of the budget is one of Congress\'s checks on the other branches.', acc: ['Congress', 'the Congress', 'the legislative branch'] },
            { k: 'what', q: 'Under federalism, power is shared between the national government and whom?', s: 'Federalism means power is shared between the national government and {}.', a: 'the state governments', w: ['the king', 'the Supreme Court', 'the Senate'], t: 'federalism', sol: 'Federalism divides power between the national and state governments.', acc: ['the state governments', 'state governments', 'the states', 'states'] },
            { k: 'what', q: 'Which of these is a power of the national government only?', s: 'Only the national government can {}.', a: 'declare war', w: ['run elections', 'establish schools', 'build roads'], t: 'national powers', sol: 'Declaring war, coining money and conducting foreign policy are national powers.', acc: ['declare war', 'coin money', 'conduct foreign policy', 'print money', 'make treaties'] },
            { k: 'what', q: 'Which court case established judicial review?', s: 'Judicial review was established in the case {}.', a: 'Marbury v. Madison', w: ['Shays v. Massachusetts', 'Henry v. Hamilton', 'Madison v. Jay'], t: 'marbury', sol: 'Marbury v. Madison (1803) established that courts can judge whether laws violate the Constitution.', acc: ['Marbury v. Madison', 'Marbury vs. Madison', 'Marbury v Madison', 'Marbury versus Madison', 'Marbury'] },
            { k: 'when', q: 'In what year was Marbury v. Madison decided?', s: 'Judicial review was established in Marbury v. Madison in {}.', a: '1803', w: ['1787', '1791', '1808'], d: 'Marbury v. Madison established judicial review', t: 'marbury', sol: 'Marbury v. Madison came in 1803, after the Constitution was written.', acc: ['1803'] },
            { k: 'who', q: 'Who were the leaders of the Federalists?', s: 'The leaders of the Federalists were {}.', a: 'Alexander Hamilton, James Madison and John Jay', w: ['Patrick Henry, Samuel Adams and George Mason', 'Daniel Shays and the Massachusetts farmers', 'King George III and Parliament'], t: 'federalists', sol: 'Hamilton, Madison and Jay wrote the Federalist Papers to defend the Constitution.', nt: true },
            { k: 'who', q: 'Who were the leaders of the Anti-Federalists?', s: 'The leaders of the Anti-Federalists were {}.', a: 'Patrick Henry, Samuel Adams and George Mason', w: ['Alexander Hamilton, James Madison and John Jay', 'George Washington and Benjamin Franklin', 'Daniel Shays and the Massachusetts farmers'], t: 'anti-federalists', sol: 'Henry, Adams and Mason feared a strong central government would become tyrannical.', nt: true },
            { k: 'what', q: 'What were the Federalist Papers?', s: 'The Federalist Papers were {}.', a: '85 essays defending the Constitution', n: 'the Federalist Papers', w: ['12 amendments protecting rights', '27 complaints against the king', 'a plan for a one-house Congress'], d: '85 essays written to defend the Constitution', t: 'federalist papers', sol: 'Hamilton, Madison and Jay wrote the 85 essays to win support for ratification.', nt: true },
            { k: 'what', q: 'What did the Anti-Federalists demand to protect individual freedoms?', s: 'The Anti-Federalists demanded {} to protect individual freedoms.', a: 'a Bill of Rights', w: ['a king', 'a one-house Congress', 'a stronger president'], t: 'anti-federalists', sol: 'The Anti-Federalists feared a strong central government and wanted rights written down.', acc: ['a Bill of Rights', 'Bill of Rights', 'the Bill of Rights', 'a bill of rights'] },
            { k: 'what', q: 'Who mainly supported the Anti-Federalists?', s: 'The Anti-Federalists were supported mainly by {}.', a: 'small farmers and people in rural areas', w: ['merchants and city dwellers', 'the wealthy', 'British officials'], t: 'anti-federalists', sol: 'Small farmers and rural areas backed the Anti-Federalists; merchants and city dwellers backed the Federalists.', nt: true },
            { k: 'what', q: 'Who mainly supported the Federalists?', s: 'The Federalists were supported mainly by {}.', a: 'merchants, city dwellers and the wealthy', w: ['small farmers and rural areas', 'Massachusetts farmers in debt', 'Loyalists who had left for Britain'], t: 'federalists', sol: 'Merchants, city dwellers and the wealthy supported the Federalists.', nt: true },
            { k: 'who', q: 'Who refused to attend the Convention, saying "I smell a rat!"?', s: '{} refused to attend the Convention, saying "I smell a rat!"', a: 'Patrick Henry', w: ['George Mason', 'Samuel Adams', 'Daniel Shays'], d: 'Anti-Federalist who refused to attend the Convention, saying "I smell a rat!"', t: 'henry', sol: 'Henry feared the Convention would create too powerful a government and later fought ratification.', acc: ['Patrick Henry', 'Henry'] },
            { k: 'what', q: 'How many states had to approve the Constitution for it to become law?', s: 'The Constitution needed approval from {} states to become law.', a: '9 of 13', w: ['all 13', '7 of 13', '12 of 13'], t: 'ratification', sol: 'Nine of the thirteen states had to ratify the Constitution.', acc: ['9 of 13', '9', 'nine', 'nine of thirteen', '9 of the 13', 'nine of the thirteen', '9 out of 13', 'nine out of thirteen'] },
            { k: 'where', q: 'Which state was the first to ratify the Constitution?', s: 'In December 1787, {} became the first state to ratify the Constitution.', a: 'Delaware', w: ['New Hampshire', 'Virginia', 'Rhode Island'], d: 'the first state to ratify the Constitution, in December 1787', t: 'delaware', sol: 'Delaware ratified first, in December 1787.', acc: ['Delaware'] },
            { k: 'where', q: 'Which state was the ninth to ratify, making the Constitution law?', s: 'In June 1788, {} became the ninth state to ratify, making the Constitution law.', a: 'New Hampshire', w: ['Delaware', 'Virginia', 'New York'], d: 'the ninth state to ratify, which made the Constitution law in June 1788', t: 'new hampshire', sol: 'New Hampshire\'s vote in June 1788 was the ninth, so the Constitution became law.', acc: ['New Hampshire'] },
            { k: 'when', q: 'When did the Constitution become law?', s: 'The Constitution became law in {}, when the ninth state ratified it.', a: 'June 1788', w: ['December 1787', 'May 1787', '1791'], d: 'the ninth state ratified and the Constitution became law', t: 'ratification date', sol: 'The Constitution became law in June 1788.', acc: ['June 1788', '1788'] },
            { k: 'what', q: 'What did the Federalists promise in order to win ratification?', s: 'To win ratification, Federalists promised {}.', a: 'to add a Bill of Rights', w: ['to make Washington king', 'to end the slave trade at once', 'to give each state one vote'], t: 'ratification', sol: 'The promise of a Bill of Rights won over doubtful states.', acc: ['to add a Bill of Rights', 'a Bill of Rights', 'to add the Bill of Rights', 'a bill of rights', 'the Bill of Rights'] },
            { k: 'who', q: 'Who wrote the 12 amendments from which the Bill of Rights came?', s: '{} wrote 12 amendments; the states ratified 10 of them as the Bill of Rights.', a: 'James Madison', w: ['Alexander Hamilton', 'Patrick Henry', 'John Jay'], t: 'madison', sol: 'Madison wrote the amendments; Congress approved them and the states ratified ten.', acc: ['James Madison', 'Madison'] },
            { k: 'what', q: 'How many amendments make up the Bill of Rights?', s: 'The Bill of Rights is made up of the first {} amendments.', a: '10', w: ['12', '27', '85'], t: 'bill of rights', sol: 'Madison wrote 12 amendments, and the states ratified 10.', acc: ['10', 'ten'] },
            { k: 'when', q: 'In what year was the Bill of Rights ratified?', s: 'The Bill of Rights was ratified in {}.', a: '1791', w: ['1787', '1788', '1808'], d: 'the Bill of Rights was ratified', t: 'bill of rights date', sol: 'The Bill of Rights was added to the Constitution in 1791.', acc: ['1791'] },
            { k: 'what', q: 'What does the 1st Amendment protect?', s: 'The 1st Amendment protects {}.', a: 'freedom of religion, speech, press, assembly and petition', w: ['the right to bear arms', 'the right to a jury trial in civil cases', 'protection from unreasonable searches'], t: '1st amendment', sol: 'The 1st Amendment protects our most basic freedoms.', nt: true },
            { k: 'what', q: 'What does the 2nd Amendment protect?', s: 'The 2nd Amendment protects {}.', a: 'the right to bear arms', w: ['freedom of speech', 'the right to a lawyer', 'protection from double jeopardy'], t: '2nd amendment', sol: 'The 2nd Amendment is the right to bear arms.', acc: ['the right to bear arms', 'right to bear arms', 'bearing arms', 'the right to own guns', 'the right to keep and bear arms'] },
            { k: 'what', q: 'What does the 4th Amendment give?', s: 'The 4th Amendment gives {}.', a: 'protection from unreasonable searches and seizures', w: ['the right to bear arms', 'freedom of the press', 'the right to a speedy trial'], t: '4th amendment', sol: 'The 4th Amendment protects people from unreasonable searches and seizures.', nt: true },
            { k: 'what', q: 'What does the 8th Amendment ban?', s: 'The 8th Amendment bans {}.', a: 'excessive bail and cruel and unusual punishment', w: ['quartering soldiers in homes', 'unreasonable searches', 'self-incrimination'], t: '8th amendment', sol: 'No excessive bail, no cruel and unusual punishment.', nt: true },
            { k: 'what', q: 'Under the 10th Amendment, who holds the powers not given to the federal government?', s: 'Under the 10th Amendment, powers not given to the federal government belong to {}.', a: 'the states or the people', w: ['the president', 'the Supreme Court', 'Congress'], t: '10th amendment', sol: 'The 10th Amendment reserves leftover powers to the states or the people.', acc: ['the states or the people', 'the states', 'the people', 'states or people', 'the states and the people', 'states'] },
            { k: 'what', q: 'What does the 3rd Amendment forbid?', s: 'The 3rd Amendment says the government cannot {}.', a: 'quarter soldiers in people\'s homes', w: ['search homes without a reason', 'ban free speech', 'hold trials in secret'], t: '3rd amendment', sol: 'The 3rd Amendment answers the hated Quartering Act: no quartering soldiers in homes.', acc: ['quarter soldiers in homes', 'quarter soldiers', 'force people to house soldiers', 'make people house soldiers', 'quarter soldiers in people\'s homes', 'put soldiers in homes'] },
            { k: 'what', q: 'What does the 6th Amendment guarantee?', s: 'The 6th Amendment gives the right to {}.', a: 'a speedy, public trial and a lawyer', w: ['bear arms', 'free speech', 'a jury trial in civil cases'], t: '6th amendment', sol: 'The 6th Amendment covers criminal trials: speedy, public, with a lawyer.', nt: true },
            { k: 'what', q: 'What does the 9th Amendment say?', s: 'The 9th Amendment says that {}.', a: 'people have rights not listed in the Constitution', w: ['soldiers cannot be quartered in homes', 'bail cannot be excessive', 'leftover powers belong to the states'], t: '9th amendment', sol: 'The 9th Amendment protects rights even if the Constitution does not list them.', nt: true },
            { k: 'what', q: 'What does the 7th Amendment guarantee?', s: 'The 7th Amendment gives the right to {}.', a: 'a jury trial in civil cases', w: ['bear arms', 'petition the government', 'a lawyer'], t: '7th amendment', sol: 'The 7th Amendment is about jury trials in civil (non-criminal) cases.', nt: true },
        ],
        causes: [
            { c: 'the Articles of Confederation gave Congress no power to tax', e: 'Congress could not pay its debts or fund an army', t: 'articles tax' },
            { c: 'Congress had no power to regulate trade under the Articles', e: 'states taxed each other\'s goods', t: 'articles trade' },
            { c: 'amending the Articles required all 13 states to agree', e: 'the Articles were almost impossible to change', t: 'articles amend' },
            { c: 'Massachusetts farmers were crushed by high taxes and debt', e: 'Daniel Shays led Massachusetts farmers in a rebellion in 1786–1787', t: 'shays' },
            { c: 'Shays\' Rebellion showed the Articles government was too weak to keep order', e: 'leaders decided a stronger national government was needed', t: 'shays date' },
            { c: 'large states wanted representation by population and small states wanted equal representation', e: 'the Great Compromise created a two-house legislature', t: 'great compromise' },
            { c: 'Southern states wanted enslaved people counted for representation but not for taxes', e: 'the Three-Fifths Compromise counted each enslaved person as 3/5 of a person for both', t: 'three-fifths' },
            { c: 'Southern states threatened to leave the Convention if the slave trade was banned', e: 'Congress was forbidden to ban the slave trade until 1808', t: 'slave trade' },
            { c: 'power was separated into legislative, executive and judicial branches', e: 'each branch can check and limit the power of the others', t: 'checks and balances' },
            { c: 'Anti-Federalists feared a strong central government would become tyrannical', e: 'the Anti-Federalists demanded a Bill of Rights and more power for the states', t: 'anti-federalists' },
            { c: 'Anti-Federalists refused to support the Constitution without protection for individual freedoms', e: 'the Federalists promised to add a Bill of Rights to win ratification', t: 'ratification' },
            { c: 'New Hampshire became the ninth state to ratify in June 1788', e: 'the Constitution became law', t: 'new hampshire' },
            { c: 'James Madison wrote 12 amendments and the states ratified 10 of them', e: 'the Bill of Rights became part of the Constitution in 1791', t: 'bill of rights date' },
            { c: 'Patrick Henry feared the Convention would create too powerful a government', e: 'Patrick Henry refused to attend, saying "I smell a rat!"', t: 'henry' },
        ],
        events: [
            { t: 1781, y: '1781', e: 'The states adopt the Articles of Confederation', topic: 'articles' },
            { t: 1786.5, y: '1786–1787', e: 'Shays\' Rebellion breaks out in Massachusetts', topic: 'shays date' },
            { t: 1787.4, y: 'May 1787', e: 'The Constitutional Convention meets in Philadelphia', topic: 'convention date' },
            { noOrder: true, t: 1787.5, e: 'The Great Compromise creates a two-house Congress', topic: 'great compromise' },
            { noOrder: true, t: 1787.55, e: 'The Three-Fifths Compromise is reached', topic: 'three-fifths' },
            { t: 1787.7, e: 'The Federalist Papers begin to appear', topic: 'federalist papers' },
            { t: 1787.9, y: 'December 1787', e: 'Delaware becomes the first state to ratify the Constitution', topic: 'delaware' },
            { t: 1788.5, y: 'June 1788', e: 'New Hampshire is the ninth state to ratify; the Constitution becomes law', topic: 'ratification date' },
            { noOrder: true, t: 1789.5, y: '1788–1790', e: 'Virginia, New York, North Carolina and Rhode Island ratify the Constitution', topic: 'late ratifiers' },
            { t: 1791, y: '1791', e: 'The Bill of Rights is ratified', topic: 'bill of rights date' },
            { t: 1803, y: '1803', e: 'Marbury v. Madison establishes judicial review', topic: 'marbury' },
            { t: 1808, y: '1808', e: 'Congress gains the power to ban the slave trade', topic: 'slave trade' },
        ],
        groups: [
            { label: 'branch', rev: 'Which of these belongs to the <b>{cat}</b> branch?', cats: ['Legislative (Congress)', 'Executive (President)', 'Judicial (Courts)'], items: [
                ['makes laws', 0, 'legislative'], ['enforces laws', 1, 'executive'], ['interprets laws', 2, 'judicial'], ['can veto laws', 1, 'veto'], ['can impeach and remove the president', 0, 'impeach'], ['can declare laws unconstitutional', 2, 'judicial review'], ['controls the budget', 0, 'budget'], ['the Senate, which approves treaties', 0, 'senate check'], ['the Supreme Court', 2, 'judicial'], ['the House of Representatives and the Senate', 0, 'legislative'],
            ] },
            { label: 'level of government', rev: 'Which of these is a <b>{cat}</b>?', cats: ['National power', 'State power', 'Concurrent (shared) power'], items: [
                ['coin money', 0, 'national powers'], ['declare war', 0, 'national powers'], ['conduct foreign policy', 0, 'national powers'], ['run elections', 1, 'state powers'], ['establish schools', 1, 'state powers'], ['regulate in-state commerce', 1, 'state powers'], ['tax', 2, 'concurrent powers'], ['build roads', 2, 'concurrent powers'], ['establish courts', 2, 'concurrent powers'],
            ] },
            { label: 'side', rev: 'Which of these fits the <b>{cat}</b> side?', cats: ['Federalist', 'Anti-Federalist'], items: [
                ['Alexander Hamilton', 0, 'hamilton'], ['James Madison', 0, 'madison'], ['John Jay', 0, 'jay'], ['Patrick Henry', 1, 'henry'], ['Samuel Adams', 1, 'samuel adams'], ['George Mason', 1, 'mason'], ['wanted a strong central government', 0, 'federalists'], ['feared a central government would become tyrannical', 1, 'anti-federalists'], ['wrote the Federalist Papers', 0, 'federalist papers'], ['demanded a Bill of Rights', 1, 'anti-federalists'], ['supported by merchants and city dwellers', 0, 'federalists'], ['supported by small farmers and rural areas', 1, 'anti-federalists'], ['wanted more power for the states', 1, 'anti-federalists'],
            ] },
            { label: 'amendment', rev: 'Which of these is in the <b>{cat}</b>?', cats: ['1st Amendment', '2nd Amendment', '4th Amendment', '8th Amendment', '10th Amendment'], items: [
                ['freedom of speech', 0, '1st amendment'], ['freedom of religion', 0, '1st amendment'], ['freedom of the press', 0, '1st amendment'], ['the right to petition the government', 0, '1st amendment'], ['the right to bear arms', 1, '2nd amendment'], ['protection from unreasonable searches and seizures', 2, '4th amendment'], ['no cruel and unusual punishment', 3, '8th amendment'], ['no excessive bail', 3, '8th amendment'], ['powers not given to the federal government belong to the states or the people', 4, '10th amendment'],
            ] },
        ],
        cards: [
            { t: 'A Weak Beginning', p: 'After independence the states adopted the Articles of Confederation in 1781. The new government had only a one-house Congress in which each state had one vote. There was no president and no national court system, and Congress could not tax; it could only ask the states for money. Changing the Articles required all thirteen states to agree.', qs: [
                { q: 'According to the passage, why could Congress not raise money on its own?', a: 'It had no power to tax', w: ['The president refused to allow taxes', 'The courts had banned taxes', 'The states had no money'], sol: 'Congress could only request money from the states.', topic: 'articles tax' },
                { q: 'How many states had to agree to change the Articles?', a: 'all thirteen', acc: ['all thirteen', '13', 'thirteen', 'all 13', 'all of them', 'every state', 'all the states'], sol: 'Every one of the thirteen states had to agree.', topic: 'articles amend' },
            ] },
            { t: 'Shays\' Rebellion', p: 'In 1786, Massachusetts farmers who were crushed by high taxes and debt rose up under Daniel Shays. The rebellion was put down, but it frightened leaders across the country, because the government under the Articles had been too weak to keep order. Many decided that the nation needed a stronger central government, and a convention was called for 1787.', qs: [
                { q: 'Who led the farmers in the rebellion?', a: 'Daniel Shays', acc: ['Daniel Shays', 'Shays'], sol: 'The rebellion is named after its leader, Daniel Shays.', topic: 'shays' },
                { q: 'What did the rebellion show leaders?', a: 'The government under the Articles was too weak to keep order', w: ['Farmers should not have to pay taxes', 'Massachusetts should leave the union', 'The states had too little power'], sol: 'The weakness shown by the rebellion led to the call for a convention.', topic: 'shays date' },
            ] },
            { t: 'The Great Compromise', p: 'In May 1787, delegates from twelve states met in Philadelphia, with George Washington presiding. Madison\'s Virginia Plan based representation on population, which large states liked. The New Jersey Plan gave every state an equal vote, which small states preferred. The Great Compromise created two houses: a House of Representatives based on population and a Senate with two senators per state.', qs: [
                { q: 'Which plan did the small states prefer?', a: 'The New Jersey Plan', w: ['The Virginia Plan', 'The Philadelphia Plan', 'The Massachusetts Plan'], sol: 'The New Jersey Plan gave every state an equal vote.', topic: 'new jersey plan' },
                { q: 'How many senators does each state have under the Great Compromise?', a: 'two', acc: ['two', '2'], sol: 'The Senate gives every state two senators.', topic: 'senate' },
            ] },
            { t: 'Dividing Power', p: 'The Constitution divides power three ways. Congress makes laws, the president enforces them and the courts interpret them. Each branch can check the others: the president can veto a law, Congress can impeach the president and the Supreme Court can declare a law unconstitutional. Power is also shared between the national government and the states, an idea called federalism.', qs: [
                { q: 'Which branch interprets the laws?', a: 'the courts', acc: ['the courts', 'courts', 'the judicial branch', 'judicial branch', 'judicial', 'the Supreme Court'], sol: 'The courts (judicial branch) interpret laws.', topic: 'judicial' },
                { q: 'What does the passage call the sharing of power between the national government and the states?', a: 'Federalism', w: ['Separation of powers', 'Popular sovereignty', 'Judicial review'], sol: 'Federalism is the sharing of power between national and state governments.', topic: 'federalism' },
            ] },
            { t: 'The Fight over Ratification', p: 'Nine of thirteen states had to approve the Constitution. Federalists such as Hamilton, Madison and Jay wrote eighty-five essays, the Federalist Papers, defending it. Anti-Federalists such as Patrick Henry feared a powerful central government and demanded a Bill of Rights. Delaware ratified first in December 1787, and in June 1788 New Hampshire became the ninth state, making the Constitution law.', qs: [
                { q: 'What did the Anti-Federalists demand?', a: 'A Bill of Rights', w: ['A stronger president', 'More essays', 'A new convention'], sol: 'Anti-Federalists wanted individual freedoms written into the Constitution.', topic: 'anti-federalists' },
                { q: 'Which state was the ninth to ratify?', a: 'New Hampshire', acc: ['New Hampshire'], sol: 'New Hampshire\'s vote in June 1788 made the Constitution law.', topic: 'new hampshire' },
            ] },
            { t: 'The Bill of Rights', p: 'To win ratification, the Federalists promised to add protections for individual freedoms. James Madison wrote twelve amendments; the states approved ten of them in 1791, and these became the Bill of Rights. The First Amendment protects freedom of religion, speech, the press, assembly and petition, and the Tenth says powers not given to the national government belong to the states or the people.', qs: [
                { q: 'How many amendments became the Bill of Rights?', a: 'ten', acc: ['ten', '10'], sol: 'Madison wrote twelve; the states approved ten.', topic: 'bill of rights' },
                { q: 'Which amendment protects freedom of speech?', a: 'The 1st Amendment', w: ['The 2nd Amendment', 'The 8th Amendment', 'The 10th Amendment'], sol: 'The 1st Amendment protects religion, speech, press, assembly and petition.', topic: '1st amendment' },
            ] },
        ],
        open: [
            { q: 'Explain two weaknesses of the Articles of Confederation, and how Shays\' Rebellion showed that the government was too weak.', sample: 'Under the Articles, Congress could not tax, so it could not pay debts or fund an army, and it could not force states to follow its laws. When Daniel Shays led Massachusetts farmers in a rebellion, the government could not keep order, which convinced leaders that a stronger government was needed.', check: ['Gives two weaknesses from the chapter', 'Connects Shays\' Rebellion to the need for a stronger government', 'Complete sentences'], topic: 'shays' },
            { q: 'Describe the disagreement between large and small states at the Convention and how the Great Compromise solved it.', sample: 'Large states wanted representation based on population (the Virginia Plan), while small states wanted each state to have an equal vote (the New Jersey Plan). The Great Compromise created two houses: the House of Representatives based on population and the Senate with two senators per state.', check: ['Explains what large and small states each wanted', 'Describes the two-house solution', 'Complete sentences'], topic: 'great compromise' },
            { q: 'Explain what "checks and balances" means and give two examples from the chapter.', sample: 'Checks and balances means each branch can limit the power of the others. For example, the president can veto laws passed by Congress, and the Supreme Court can declare laws unconstitutional.', check: ['Explains that branches limit each other', 'Gives two correct examples', 'Complete sentences'], topic: 'checks and balances' },
            { q: 'What is federalism? Give one national power, one state power and one shared (concurrent) power.', sample: 'Federalism is the sharing of power between the national government and the state governments. The national government can declare war, the states run elections, and both can tax.', check: ['Defines federalism as shared power', 'Gives one correct example of each kind of power', 'Complete sentences'], topic: 'federalism' },
            { q: 'Compare what the Federalists and the Anti-Federalists believed about a strong central government.', sample: 'Federalists like Hamilton, Madison and Jay wanted a strong central government and believed checks and balances would protect liberty. Anti-Federalists like Patrick Henry feared a strong central government would become tyrannical, so they wanted more power for the states and a Bill of Rights.', check: ['States the Federalist view correctly', 'States the Anti-Federalist view correctly', 'Complete sentences'], topic: 'federalists' },
            { q: 'Why did the Federalists promise a Bill of Rights, and what does the 1st Amendment protect?', sample: 'Anti-Federalists would not support the Constitution without protection for individual freedoms, so the Federalists promised a Bill of Rights to win ratification. The 1st Amendment protects freedom of religion, speech, the press, assembly and petition.', check: ['Links the promise to winning ratification', 'Lists the 1st Amendment freedoms', 'Complete sentences'], topic: '1st amendment' },
            { q: 'Why do people call the Three-Fifths Compromise a tragic compromise?', sample: 'The Three-Fifths Compromise counted each enslaved person as three-fifths of a person for representation and taxation. It was tragic because it treated human beings as fractions and allowed slavery to continue.', check: ['Explains what the compromise counted', 'Explains why it was morally wrong', 'Complete sentences'], topic: 'three-fifths' },
        ],
    };

    HW.register(historyBank(D));
})();
