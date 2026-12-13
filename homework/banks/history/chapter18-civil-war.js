/* Homework: Chapter 18: The Civil War — history/american-history/unit5/chapter18-civil-war.html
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
        id: 'history/chapter18-civil-war', title: 'Chapter 18: The Civil War', short: 'Chapter 18',
        page: 'history/american-history/unit5/chapter18-civil-war.html', icon: '⚔️', color: '#5a67d8',
        reminder: 'The Civil War (1861–1865) began at Fort Sumter and ended at Appomattox. The Union had more people, factories and railroads; the Confederacy had skilled generals and a defensive position. Antietam led to the Emancipation Proclamation; Gettysburg and Vicksburg (July 1863) were the turning point.',
        terms: [
            ['Fort Sumter', 'Union fort in Charleston Harbor, South Carolina, where the Civil War began in April 1861', 'fort sumter', ['Sumter']],
            ['Border States', 'Slave states (Delaware, Maryland, Kentucky, Missouri) that stayed in the Union', 'border states', ['border state']],
            ['Anaconda Plan', 'Union strategy to blockade the South and control the Mississippi River', 'anaconda plan', ['the Anaconda Plan']],
            ['Emancipation Proclamation', 'Lincoln\'s order of January 1, 1863, freeing enslaved people in the Confederate states', 'emancipation proclamation', ['the Emancipation Proclamation']],
            ['Gettysburg', 'Turning-point battle of July 1863; a Union victory that ended Lee\'s invasion of the North', 'gettysburg', ['Battle of Gettysburg', 'the Battle of Gettysburg']],
            ['Gettysburg Address', 'Lincoln\'s famous short speech that redefined the purpose of the war', 'gettysburg address', ['the Gettysburg Address']],
            ['Total war', 'Strategy of destroying civilian resources as well as military ones', 'total war'],
            ['Appomattox Court House', 'Virginia town where Lee surrendered to Grant on April 9, 1865', 'appomattox', ['Appomattox']],
            ['Union', 'The Northern states that stayed loyal to the United States government during the war', 'union', ['the Union', 'the North']],
            ['Confederacy', 'The eleven Southern states that left the Union and formed their own government', 'confederacy', ['the Confederacy', 'Confederate States', 'the Confederate States of America', 'the South']],
            ['Secede', 'To leave the Union, as eleven Southern states did', 'secede', ['secession', 'seceding']],
            ['Blockade', 'Using ships to block a coast so that supplies cannot get in or out', 'blockade', ['naval blockade']],
            ['Casualties', 'Soldiers killed, wounded, captured or missing in a battle', 'casualties', ['casualty']],
            ['Siege', 'Surrounding a city or fort and cutting it off until it surrenders', 'siege', ['besiege']],
            ['Cotton diplomacy', 'The Confederate hope that Britain would support the South to keep getting its cotton', 'cotton diplomacy'],
            ['Home front', 'Life and work of the civilians at home while the war was fought', 'home front', ['the home front', 'homefront']],
            ['Assassination', 'The murder of an important leader, such as Lincoln\'s killing by John Wilkes Booth', 'assassination', ['assassinate', 'assassinated']],
        ],
        facts: [
            { k: 'who', q: 'Who commanded the Confederate Army of Northern Virginia?', s: '{} commanded the Confederate Army of Northern Virginia.', a: 'Robert E. Lee', w: ['Ulysses S. Grant', 'William Tecumseh Sherman', 'Winfield Scott'], d: 'brilliant Confederate commander who declined to lead the Union army and fought for Virginia', t: 'lee', sol: 'Lee turned down command of the Union army to fight for his home state of Virginia.', acc: ['Lee', 'Robert E. Lee', 'Robert Lee', 'General Lee'] },
            { k: 'who', q: 'Which Union general became the overall Union commander in 1864 and later the 18th President?', s: '{} became the overall Union commander in March 1864 and later the 18th President.', a: 'Ulysses S. Grant', w: ['William Tecumseh Sherman', 'Winfield Scott', 'Robert E. Lee'], d: 'aggressive Union general who took Vicksburg, became overall commander and later 18th President', t: 'grant', sol: 'Grant won in the West, became supreme Union commander in 1864 and accepted Lee\'s surrender.', acc: ['Grant', 'Ulysses S. Grant', 'Ulysses Grant', 'General Grant'] },
            { k: 'who', q: 'Whose plan was the Anaconda Plan?', s: 'The Anaconda Plan to "squeeze" the Confederacy was General {}\'s plan.', a: 'Winfield Scott', w: ['Robert E. Lee', 'Stonewall Jackson', 'William Tecumseh Sherman'], d: 'Union general who planned to squeeze the Confederacy with a blockade and control of the Mississippi', t: 'scott', sol: 'Winfield Scott\'s Anaconda Plan: blockade the ports, control the Mississippi, capture Richmond.', acc: ['Scott', 'Winfield Scott', 'General Scott'] },
            { k: 'who', q: 'Which Union general captured Atlanta and then marched to the sea?', s: 'General {} captured Atlanta and then marched 300 miles to Savannah, Georgia.', a: 'William Tecumseh Sherman', w: ['Ulysses S. Grant', 'Winfield Scott', 'Robert E. Lee'], d: 'Union general whose March to the Sea used total war across Georgia', t: 'sherman', sol: 'Sherman\'s army destroyed everything in a 60-mile-wide path from Atlanta to Savannah.', acc: ['Sherman', 'William Tecumseh Sherman', 'William T. Sherman', 'General Sherman', 'William Sherman'] },
            { k: 'who', q: 'Who assassinated President Lincoln at Ford\'s Theatre?', s: 'President Lincoln was assassinated by {} at Ford\'s Theatre on April 14, 1865.', a: 'John Wilkes Booth', w: ['Robert E. Lee', 'Stonewall Jackson', 'Jefferson Davis'], d: 'shot President Lincoln at Ford\'s Theatre on April 14, 1865', t: 'booth', sol: 'Booth killed Lincoln five days after Lee\'s surrender at Appomattox.', acc: ['Booth', 'John Wilkes Booth'] },
            { k: 'who', q: 'Who founded the American Red Cross?', s: 'Civil War nurse {} founded the American Red Cross.', a: 'Clara Barton', w: ['Abigail Adams', 'Mary Lincoln', 'Harriet Tubman'], d: 'Civil War nurse who founded the American Red Cross', t: 'barton', sol: 'Women served as nurses during the war; Clara Barton went on to found the American Red Cross.', acc: ['Barton', 'Clara Barton'] },
            { k: 'who', q: 'Who issued the Emancipation Proclamation?', s: 'The Emancipation Proclamation was issued by President {} on January 1, 1863.', a: 'Abraham Lincoln', w: ['Ulysses S. Grant', 'Winfield Scott', 'William Tecumseh Sherman'], d: 'issued the Emancipation Proclamation and gave the Gettysburg Address', t: 'lincoln', sol: 'Lincoln issued the proclamation after the Union victory at Antietam.', acc: ['Lincoln', 'Abraham Lincoln', 'President Lincoln'] },
            { k: 'where', q: 'Where was Fort Sumter?', s: 'Fort Sumter was a Union fort in {}.', a: 'Charleston Harbor, South Carolina', w: ['Richmond, Virginia', 'Savannah, Georgia', 'Vicksburg, Mississippi'], n: 'Charleston Harbor', d: 'the harbor where Confederate guns fired on Fort Sumter and started the war', t: 'fort sumter', sol: 'Confederate forces fired on Fort Sumter in Charleston Harbor on April 12, 1861.', acc: ['Charleston Harbor', 'Charleston', 'Charleston, South Carolina', 'South Carolina', 'Charleston Harbor, South Carolina', 'Charleston Harbor South Carolina'] },
            { k: 'where', q: 'Where did Lee surrender to Grant?', s: 'Lee surrendered to Grant at {}.', a: 'Appomattox Court House, Virginia', w: ['Gettysburg, Pennsylvania', 'Richmond, Virginia', 'Fort Sumter, South Carolina'], n: 'Appomattox Court House', d: 'the Virginia town where Lee surrendered on April 9, 1865', t: 'appomattox', sol: 'Lee surrendered at Appomattox Court House, Virginia, on April 9, 1865.', acc: ['Appomattox', 'Appomattox Court House', 'Appomattox Courthouse', 'Appomattox, Virginia', 'Appomattox Court House, Virginia', 'Appomattox Court House Virginia'] },
            { k: 'where', q: 'What was the capital of the Confederacy?', s: 'The Confederate capital, {}, fell to Union forces on April 2, 1865.', a: 'Richmond', w: ['Atlanta', 'Charleston', 'Savannah'], d: 'the Confederate capital that the Anaconda Plan aimed to capture', t: 'richmond', sol: 'Capturing Richmond, the Confederate capital, was one goal of the Anaconda Plan.', acc: ['Richmond', 'Richmond, Virginia', 'Richmond Virginia'] },
            { k: 'where', q: 'Which city was the last Confederate stronghold on the Mississippi River?', s: 'Grant besieged {}, the last Confederate stronghold on the Mississippi River, for 47 days.', a: 'Vicksburg', w: ['Richmond', 'Atlanta', 'Charleston'], d: 'the last Confederate stronghold on the Mississippi, taken by Grant after a 47-day siege', t: 'vicksburg', sol: 'When Vicksburg surrendered on July 4, 1863, the Union controlled the whole Mississippi River.', acc: ['Vicksburg', 'Vicksburg, Mississippi', 'Vicksburg Mississippi'] },
            { k: 'where', q: 'Where was President Lincoln shot?', s: 'President Lincoln was shot at {} on April 14, 1865.', a: 'Ford\'s Theatre', w: ['the White House', 'Appomattox Court House', 'Gettysburg'], d: 'the theater where John Wilkes Booth shot Lincoln', t: 'fords theatre', sol: 'John Wilkes Booth shot Lincoln at Ford\'s Theatre five days after Lee surrendered.', acc: ['Ford\'s Theatre', 'Fords Theatre', 'Ford\'s Theater', 'Fords Theater', 'Ford Theatre', 'Ford\'s'] },
            { k: 'where', q: 'To which city did Sherman march 300 miles after capturing Atlanta?', s: 'After capturing Atlanta, Sherman marched 300 miles to {}.', a: 'Savannah, Georgia', w: ['Richmond, Virginia', 'Vicksburg, Mississippi', 'Charleston, South Carolina'], n: 'Savannah', d: 'the end of Sherman\'s 300-mile March to the Sea', t: 'savannah', sol: 'Sherman\'s March to the Sea ended at Savannah, Georgia, in 1864.', acc: ['Savannah', 'Savannah, Georgia', 'Savannah Georgia'] },
            { k: 'where', q: 'Where did the 54th Massachusetts Infantry prove its courage?', s: 'The famous 54th Massachusetts Infantry proved its courage at {}.', a: 'Fort Wagner', w: ['Fort Sumter', 'Gettysburg', 'Vicksburg'], d: 'where the 54th Massachusetts Infantry, a Black regiment, proved its courage', t: '54th', sol: 'The 54th Massachusetts, an African American regiment, fought bravely at Fort Wagner.', acc: ['Fort Wagner', 'Wagner'] },
            { k: 'where', q: 'Which river did the Anaconda Plan aim to control in order to split the Confederacy in two?', s: 'The Anaconda Plan aimed to control the {} to split the Confederacy in two.', a: 'Mississippi River', w: ['Hudson River', 'Potomac River', 'Ohio River'], n: 'the Mississippi River', d: 'the river the Union controlled after Vicksburg fell, splitting the Confederacy', t: 'mississippi', sol: 'Controlling the Mississippi cut the Confederacy in two.', acc: ['Mississippi', 'the Mississippi', 'Mississippi River', 'the Mississippi River'] },
            { k: 'when', q: 'On what date did the Civil War begin at Fort Sumter?', s: 'The Civil War began when Confederate forces fired on Fort Sumter on {}.', a: 'April 12, 1861', n: 'April 1861', w: ['July 21, 1861', 'January 1, 1863', 'April 9, 1865'], d: 'Confederate forces fired on Fort Sumter and the war began', t: 'sumter-date', sol: 'The war began at Fort Sumter on April 12, 1861.', acc: ['April 12, 1861', 'April 12 1861', '1861', 'April 1861', '12 April 1861'] },
            { k: 'when', q: 'On what date did the Emancipation Proclamation take effect?', s: 'The Emancipation Proclamation took effect on {}.', a: 'January 1, 1863', n: 'January 1863', w: ['April 12, 1861', 'November 19, 1863', 'April 9, 1865'], d: 'Lincoln\'s Emancipation Proclamation declared enslaved people in Confederate states free', t: 'emancipation-date', sol: 'The proclamation was issued after Antietam and took effect January 1, 1863.', acc: ['January 1, 1863', 'January 1 1863', 'Jan 1, 1863', '1863', 'January 1863', '1 January 1863'] },
            { k: 'when', q: 'On what date did Lincoln give the Gettysburg Address?', s: 'Lincoln delivered the Gettysburg Address on {}.', a: 'November 19, 1863', n: 'November 1863', w: ['July 4, 1863', 'January 1, 1863', 'April 14, 1865'], d: 'Lincoln dedicated a cemetery with the Gettysburg Address', t: 'address-date', sol: 'Lincoln spoke at the cemetery four months after the Battle of Gettysburg.', acc: ['November 19, 1863', 'November 19 1863', 'Nov 19, 1863', 'November 1863', '1863', '19 November 1863'] },
            { k: 'when', q: 'On what date did Lee surrender to Grant?', s: 'Lee surrendered to Grant at Appomattox Court House on {}.', a: 'April 9, 1865', n: 'April 1865', w: ['April 2, 1865', 'April 14, 1865', 'April 12, 1861'], d: 'Lee surrendered to Grant at Appomattox Court House', t: 'surrender-date', sol: 'The surrender at Appomattox on April 9, 1865, ended the war.', acc: ['April 9, 1865', 'April 9 1865', '1865', 'April 1865', '9 April 1865'] },
            { k: 'when', q: 'On what date was President Lincoln assassinated?', s: 'President Lincoln was assassinated on {}.', a: 'April 14, 1865', w: ['April 9, 1865', 'April 2, 1865', 'November 19, 1863'], t: 'assassination-date', sol: 'Lincoln was shot on April 14, 1865, five days after Lee\'s surrender.', acc: ['April 14, 1865', 'April 14 1865', '1865', 'April 1865', '14 April 1865'] },
            { k: 'when', q: 'When was the Battle of Gettysburg?', s: 'The Battle of Gettysburg, the turning point of the war, was fought in {}.', a: 'July 1863', w: ['September 1862', 'July 1861', 'April 1865'], d: 'Lee\'s second invasion of the North failed at Gettysburg', t: 'gettysburg-date', sol: 'Gettysburg (July 1863) ended Lee\'s second invasion of the North.', acc: ['July 1863', '1863', 'July 1-3, 1863', 'July 1 to 3, 1863'] },
            { k: 'when', q: 'When was the Battle of Antietam, the bloodiest single day in American history?', s: 'The Battle of Antietam, the bloodiest single day in American history, was fought in {}.', a: 'September 1862', w: ['July 1861', 'December 1862', 'July 1863'], d: 'Antietam stopped Lee\'s first invasion of the North', t: 'antietam-date', sol: 'After the Union victory at Antietam (September 1862), Lincoln issued the Emancipation Proclamation.', acc: ['September 1862', 'Sept 1862', '1862', 'September 17, 1862'] },
            { k: 'when', q: 'When was the First Battle of Bull Run?', s: 'The First Battle of Bull Run, the first major battle, was fought on {}.', a: 'July 21, 1861', n: 'July 1861', w: ['April 12, 1861', 'September 17, 1862', 'July 4, 1863'], d: 'the Confederate victory at Bull Run shocked the North', t: 'bull-run-date', sol: 'Bull Run (July 21, 1861) was the first major battle and a Confederate victory.', acc: ['July 21, 1861', 'July 21 1861', 'July 1861', '1861', '21 July 1861'] },
            { k: 'when', q: 'On what date did Vicksburg surrender to Grant?', s: 'Vicksburg surrendered to Grant on {}, the same day the Battle of Gettysburg ended.', a: 'July 4, 1863', w: ['January 1, 1863', 'April 9, 1865', 'September 17, 1862'], t: 'vicksburg-date', sol: 'Vicksburg fell on July 4, 1863, after a 47-day siege.', acc: ['July 4, 1863', 'July 4 1863', '4 July 1863', 'July 1863', '1863'] },
            { k: 'what', q: 'Which battle was the bloodiest single day in American history?', s: 'The bloodiest single day in American history was the Battle of {}.', a: 'Antietam', w: ['Bull Run', 'Fredericksburg', 'Shiloh'], d: 'the bloodiest single day in American history, which stopped Lee\'s first invasion', t: 'antietam', sol: 'Antietam (September 1862) had 23,000 casualties in one day.', acc: ['Antietam'] },
            { k: 'what', q: 'Which battle was the turning point of the Civil War?', s: 'The Battle of {} in July 1863 was the turning point of the war.', a: 'Gettysburg', w: ['Bull Run', 'Shiloh', 'Fredericksburg'], d: 'the three-day turning point of the war, with 51,000 casualties', t: 'gettysburg', sol: 'Gettysburg had 51,000 casualties over three days and ended Lee\'s second invasion of the North.', acc: ['Gettysburg'] },
            { k: 'what', q: 'Which battle was the first major battle of the war, a Confederate victory that shocked the North?', s: 'The first major battle, a Confederate victory that shocked the North, was {}.', a: 'Bull Run', w: ['Antietam', 'Gettysburg', 'Shiloh'], n: 'Bull Run', d: 'the first major battle; Washingtonians who came to watch fled in panic', t: 'bull run', sol: 'After Bull Run (Manassas), the North realized the war would be long and hard.', acc: ['Bull Run', 'Manassas', 'First Bull Run', 'the First Battle of Bull Run', 'Bull Run (Manassas)'] },
            { k: 'what', q: 'At which battle did Grant say, "I propose to fight it out on this line if it takes all summer"?', s: 'At {} in April 1862, Grant said he would "fight it out on this line if it takes all summer."', a: 'Shiloh', w: ['Antietam', 'Fredericksburg', 'Bull Run'], d: 'a Union victory in April 1862 and the bloodiest battle up to then, with 23,000 casualties', t: 'shiloh', sol: 'Shiloh (April 1862) was a Union victory and the bloodiest battle yet.', acc: ['Shiloh'] },
            { k: 'what', q: 'Which battle was a disastrous Union assault on Lee\'s fortified position?', s: 'The Battle of {} in December 1862 was a disastrous Union assault on Lee\'s fortified position.', a: 'Fredericksburg', w: ['Shiloh', 'Antietam', 'Gettysburg'], d: 'a Confederate victory in December 1862 after a disastrous Union assault', t: 'fredericksburg', sol: 'Fredericksburg (December 1862) was a Confederate victory.', acc: ['Fredericksburg'] },
            { k: 'what', q: 'How many volunteers did Lincoln call for after Fort Sumter?', s: 'After Fort Sumter, Lincoln called for {} volunteers to put down the rebellion.', a: '75,000', w: ['7,500', '750,000', '23,000'], t: 'volunteers', sol: 'Lincoln\'s call for 75,000 volunteers led four more states to secede.', acc: ['75,000', '75000', 'seventy-five thousand', '75 thousand'] },
            { k: 'what', q: 'For how many hours was Fort Sumter bombarded before it surrendered?', s: 'Fort Sumter surrendered after {} of bombardment.', a: '34 hours', w: ['4 hours', '34 days', '3 weeks'], t: 'fort sumter', sol: 'The Union surrendered the fort after 34 hours of bombardment.', acc: ['34 hours', '34', 'thirty-four hours', 'thirty four hours'] },
            { k: 'what', q: 'Which four states seceded after Lincoln called for volunteers?', s: 'After Lincoln called for volunteers, {} seceded.', a: 'Virginia, Arkansas, Tennessee and North Carolina', w: ['Delaware, Maryland, Kentucky and Missouri', 'Georgia, Florida, Alabama and Texas', 'Ohio, Indiana, Illinois and Iowa'], t: 'four states', sol: 'The border states stayed in the Union; Virginia, Arkansas, Tennessee and North Carolina joined the Confederacy.', nt: true },
            { k: 'what', q: 'How many states were in the Union, and how many in the Confederacy?', s: 'The Union had {} states.', a: '23 states and the Confederacy 11', w: ['11 states and the Confederacy 23', '13 states and the Confederacy 13', '30 states and the Confederacy 4'], t: 'state counts', sol: 'Union: 23 states, 22 million people; Confederacy: 11 states, 9 million people.', nt: true },
            { k: 'what', q: 'What share of the nation\'s manufacturing did the Union have?', s: 'The Union had about {} of the nation\'s manufacturing.', a: '90%', w: ['50%', '10%', '25%'], t: 'factories', sol: 'The North had 90% of the factories and 70% of the railroads.', acc: ['90%', '90 percent', '90', 'ninety percent'] },
            { k: 'what', q: 'Which country did the Confederacy hope would support it in exchange for cotton?', s: 'Through "cotton diplomacy," the Confederacy hoped {} would support it to keep getting cotton.', a: 'Britain', w: ['Mexico', 'Russia', 'Spain'], t: 'cotton diplomacy', sol: 'The South hoped Britain needed its cotton enough to help, but Britain stayed out.', acc: ['Britain', 'Great Britain', 'England', 'the British'] },
            { k: 'what', q: 'Whose enslaved people were NOT freed by the Emancipation Proclamation?', s: 'The Emancipation Proclamation did NOT free enslaved people in {}.', a: 'the border states such as Kentucky and Maryland', w: ['Confederate states such as Georgia', 'Virginia and the Carolinas', 'Mississippi and Alabama'], t: 'border states', sol: 'It freed enslaved people only in the Confederate states, not in border states or Union-held areas.', nt: true },
            { k: 'what', q: 'About how many African Americans served in the Union army after the Emancipation Proclamation?', s: 'After the Emancipation Proclamation, about {} African Americans served in the Union army.', a: '180,000', w: ['18,000', '1,800', '1.8 million'], t: 'black soldiers', sol: '180,000 African Americans served, facing lower pay and great danger if captured.', acc: ['180,000', '180000', '180 thousand'] },
            { k: 'what', q: 'Which famous African American regiment fought at Fort Wagner?', s: 'The famous {} proved its courage at Fort Wagner.', a: '54th Massachusetts Infantry', w: ['1st Virginia Cavalry', '20th Maine', '7th New York'], t: '54th', sol: 'The 54th Massachusetts was a famous Black regiment of the Union army.', acc: ['54th Massachusetts', '54th Massachusetts Infantry', 'the 54th Massachusetts', '54th'] },
            { k: 'what', q: 'How long was the Gettysburg Address?', s: 'The Gettysburg Address was only {} long.', a: '272 words, about 2 minutes', w: ['2,720 words, about 2 hours', '27 words, about 10 seconds', '5,000 words, about an hour'], t: 'gettysburg address', sol: 'Lincoln\'s 272-word, two-minute speech became one of the greatest in American history.', nt: true },
            { k: 'what', q: 'How many days did Grant\'s siege of Vicksburg last?', s: 'Grant besieged Vicksburg for {} before the city surrendered.', a: '47 days', w: ['4 days', '47 weeks', '2 days'], t: 'vicksburg', sol: 'After a 47-day siege, Vicksburg surrendered on July 4, 1863.', acc: ['47 days', '47', 'forty-seven days'] },
            { k: 'what', q: 'How far did Sherman\'s army march from Atlanta to Savannah?', s: 'Sherman\'s army marched {} from Atlanta to Savannah, destroying everything in a 60-mile-wide path.', a: '300 miles', w: ['30 miles', '3,000 miles', '60 miles'], t: 'march to the sea', sol: 'The March to the Sea covered 300 miles and a path 60 miles wide.', acc: ['300 miles', '300', 'three hundred miles'] },
            { k: 'what', q: 'Which was one of Grant\'s surrender terms at Appomattox?', s: 'At Appomattox, Grant\'s terms said that {}.', a: 'Confederate soldiers could go home and keep their horses', w: ['Confederate officers would be tried for treason', 'Lee would be sent to prison', 'the soldiers had to join the Union army'], t: 'terms', sol: 'Grant wanted to reunite the nation, not seek revenge, so his terms were generous.', nt: true },
            { k: 'what', q: 'Compared with combat, how many soldiers did disease kill?', s: 'Poor camp conditions meant that disease killed {} soldiers as combat.', a: 'twice as many', w: ['half as many', 'ten times as many', 'the same number of'], t: 'disease', sol: 'Disease killed twice as many soldiers as fighting did.', acc: ['twice as many', 'twice', 'two times as many', 'double'] },
            { k: 'what', q: 'What was the death rate at the Confederate prison camp at Andersonville?', s: 'The Confederate prison camp at Andersonville had a {} death rate.', a: '45%', w: ['4%', '95%', '15%'], t: 'andersonville', sol: 'Nearly half the prisoners at Andersonville died.', acc: ['45%', '45 percent', '45'] },
            { k: 'what', q: 'About how many Americans died in the Civil War?', s: 'The Civil War killed {} Americans, more than all other American wars combined.', a: '620,000–750,000', w: ['62,000–75,000', '6,200–7,500', '2–3 million'], t: 'deaths', sol: 'Between 620,000 and 750,000 Americans died in the war.', acc: ['620,000-750,000', '620,000 to 750,000', '620,000', '620000', '620,000+', 'over 620,000', '750,000', 'about 620,000'] },
            { k: 'what', q: 'How many enslaved people did the war free?', s: 'The war freed {} enslaved people but left deep divisions.', a: '4 million', w: ['400,000', '40,000', '40 million'], t: 'freed', sol: 'Four million enslaved people were freed.', acc: ['4 million', '4,000,000', '4000000', 'four million'] },
            { k: 'what', q: 'Why did Robert E. Lee refuse command of the Union army?', s: 'Robert E. Lee refused command of the Union army because {}.', a: 'he wanted to fight for his home state of Virginia', w: ['he thought the Union would win too easily', 'Lincoln offered him too little pay', 'he was already president of the Confederacy'], t: 'lee', sol: 'Lee declined the Union command to fight for Virginia.', nt: true },
            { k: 'what', q: 'Which number president did Ulysses S. Grant later become?', s: 'Ulysses S. Grant later became the {} President of the United States.', a: '18th', w: ['16th', '20th', '12th'], t: 'grant', sol: 'Grant, the Union\'s winning general, became the 18th President.', acc: ['18th', '18', 'eighteenth'] },
        ],
        causes: [
            { c: 'Confederate forces fired on Fort Sumter', e: 'the North united and Lincoln called for 75,000 volunteers', t: 'fort sumter' },
            { c: 'Lincoln called for 75,000 volunteers to put down the rebellion', e: 'Virginia, Arkansas, Tennessee and North Carolina seceded', t: 'four states' },
            { c: 'the Confederates won the First Battle of Bull Run', e: 'the North realized the war would be long and hard', t: 'bull run' },
            { c: 'the Union stopped Lee at Antietam in September 1862', e: 'Lincoln issued the Emancipation Proclamation', t: 'antietam' },
            { c: 'the Emancipation Proclamation made ending slavery a goal of the war', e: 'Britain and France, which had abolished slavery, would not support the Confederacy', t: 'cotton diplomacy' },
            { c: 'the Emancipation Proclamation allowed African Americans to enlist', e: '180,000 African Americans served in the Union army', t: 'black soldiers' },
            { c: 'Vicksburg surrendered to Grant after a 47-day siege', e: 'the Union controlled the whole Mississippi River and split the Confederacy in two', t: 'vicksburg' },
            { c: 'the Union navy blockaded the Southern ports', e: 'the Confederacy was cut off from supplies from overseas', t: 'blockade' },
            { c: 'Sherman wanted to break the South\'s will to fight', e: 'his army burned plantations, factories and railroads on the March to the Sea', t: 'march to the sea' },
            { c: 'Grant wanted to reunite the nation rather than take revenge', e: 'Lee\'s soldiers were allowed to go home with their horses, and no one was tried for treason', t: 'terms' },
            { c: 'army camps were filthy and medical care was primitive', e: 'disease killed twice as many soldiers as combat', t: 'disease' },
            { c: 'the North had 90% of the factories and 70% of the railroads', e: 'the Union could make and move supplies far better than the South', t: 'factories' },
            { c: 'Lee\'s second invasion of the North failed at Gettysburg', e: 'the war turned in the Union\'s favor', t: 'gettysburg' },
        ],
        events: [
            { t: 1861.28, y: 'April 12, 1861', e: 'Confederate forces fire on Fort Sumter; the Civil War begins', topic: 'sumter-date' },
            { t: 1861.35, y: 'April–May 1861', e: 'Virginia, Arkansas, Tennessee and North Carolina secede', topic: 'four states' },
            { t: 1861.55, y: 'July 21, 1861', e: 'First Battle of Bull Run: a Confederate victory shocks the North', topic: 'bull-run-date' },
            { t: 1862.3, y: 'April 1862', e: 'Battle of Shiloh: a Union victory and the bloodiest battle yet', topic: 'shiloh' },
            { t: 1862.7, y: 'September 1862', e: 'Battle of Antietam stops Lee\'s first invasion of the North', topic: 'antietam-date' },
            { t: 1862.95, y: 'December 1862', e: 'Battle of Fredericksburg: a disastrous Union assault fails', topic: 'fredericksburg' },
            { t: 1863.01, y: 'January 1, 1863', e: 'The Emancipation Proclamation takes effect', topic: 'emancipation-date' },
            { t: 1863.5, y: 'July 1863', e: 'Union victories at Gettysburg and Vicksburg turn the war', topic: 'gettysburg-date' },
            { t: 1863.88, y: 'November 19, 1863', e: 'Lincoln gives the Gettysburg Address', topic: 'address-date' },
            { t: 1864.2, y: 'March 1864', e: 'Grant becomes supreme Union commander', topic: 'grant' },
            { t: 1864.85, y: 'November 1864', e: 'Lincoln is re-elected', topic: 'reelection' },
            { noOrder: true, t: 1864.9, y: 'late 1864', e: 'Sherman\'s March to the Sea from Atlanta to Savannah', topic: 'march to the sea' },
            { t: 1865.25, y: 'April 2, 1865', e: 'Richmond, the Confederate capital, falls', topic: 'richmond' },
            { t: 1865.27, y: 'April 9, 1865', e: 'Lee surrenders to Grant at Appomattox Court House', topic: 'surrender-date' },
            { t: 1865.29, y: 'April 14, 1865', e: 'Lincoln is assassinated by John Wilkes Booth', topic: 'assassination-date' },
        ],
        groups: [
            { label: 'side', rev: 'Which of these belongs to the <b>{cat}</b>?', cats: ['Union', 'Confederacy'], items: [
                ['a population of 22 million', 0, 'state counts'], ['90% of the nation\'s factories', 0, 'factories'], ['70% of the railroads', 0, 'factories'], ['a strong navy that could blockade ports', 0, 'blockade'], ['General Ulysses S. Grant', 0, 'grant'], ['General William Tecumseh Sherman', 0, 'sherman'], ['the Anaconda Plan', 0, 'anaconda plan'], ['23 states', 0, 'state counts'], ['General Winfield Scott', 0, 'scott'],
                ['General Robert E. Lee', 1, 'lee'], ['Stonewall Jackson', 1, 'jackson'], ['fighting on home ground', 1, 'confederate advantages'], ['cotton diplomacy', 1, 'cotton diplomacy'], ['a defensive strategy: just avoid losing', 1, 'confederate advantages'], ['the capital at Richmond', 1, 'richmond'], ['11 states', 1, 'state counts'], ['hoping Britain or France would help', 1, 'cotton diplomacy'], ['the Army of Northern Virginia', 1, 'lee'],
            ] },
            { label: 'list', rev: 'Which of these was one of the <b>{cat}</b>?', cats: ['Union victories', 'Confederate victories'], items: [
                ['Shiloh (April 1862)', 0, 'shiloh'], ['Antietam (September 1862)', 0, 'antietam'], ['Gettysburg (July 1863)', 0, 'gettysburg'], ['Vicksburg (July 1863)', 0, 'vicksburg'], ['the capture of Atlanta (1864)', 0, 'march to the sea'],
                ['Bull Run (July 1861)', 1, 'bull run'], ['Fredericksburg (December 1862)', 1, 'fredericksburg'],
            ] },
            { label: 'group', rev: 'Which of these was one of the <b>{cat}</b>?', cats: ['Border States', 'Confederate States'], items: [
                ['Delaware', 0, 'border states'], ['Maryland', 0, 'border states'], ['Kentucky', 0, 'border states'], ['Missouri', 0, 'border states'],
                ['Virginia', 1, 'four states'], ['Arkansas', 1, 'four states'], ['Tennessee', 1, 'four states'], ['North Carolina', 1, 'four states'], ['South Carolina', 1, 'fort sumter'], ['Georgia', 1, 'savannah'], ['Mississippi', 1, 'vicksburg'],
            ] },
        ],
        cards: [
            { t: 'The War Begins', p: 'On April 12, 1861, Confederate guns opened fire on Fort Sumter, a Union fort in Charleston Harbor, South Carolina. After 34 hours the fort surrendered. The attack united the North, and President Lincoln called for 75,000 volunteers. In answer, four more states, Virginia, Arkansas, Tennessee and North Carolina, left the Union and joined the Confederacy.', qs: [
                { q: 'In which harbor was Fort Sumter?', a: 'Charleston Harbor', acc: ['Charleston Harbor', 'Charleston', 'Charleston Harbor, South Carolina', 'Charleston, South Carolina'], sol: 'Fort Sumter stood in Charleston Harbor, South Carolina.', topic: 'fort sumter' },
                { q: 'What happened after Lincoln called for 75,000 volunteers?', a: 'Four more states left the Union', w: ['The Confederacy surrendered', 'Britain joined the war', 'The border states seceded'], sol: 'Virginia, Arkansas, Tennessee and North Carolina seceded in answer to Lincoln\'s call.', topic: 'four states' },
            ] },
            { t: 'Strengths of Each Side', p: 'The Union had 23 states and 22 million people, 90 percent of the factories, most of the railroads and a navy that could blockade Southern ports. The Confederacy had only 9 million people, but it was fighting on home ground with skilled generals like Robert E. Lee, and it only had to avoid losing, not conquer the North.', qs: [
                { q: 'Which of these was a Union advantage named in the passage?', a: 'Most of the factories and railroads', w: ['Fighting on home ground', 'Better generals', 'A smaller population'], sol: 'The North had 90% of the factories and most of the railroads.', topic: 'factories' },
                { q: 'Why did the Confederacy\'s defensive position help it?', a: 'It only had to avoid losing, not conquer the North', w: ['It had more soldiers than the Union', 'It controlled the Union\'s railroads', 'It had a larger navy'], sol: 'The South could win just by not being defeated; the Union had to conquer it.', topic: 'confederate advantages' },
            ] },
            { t: 'The Anaconda Plan', p: 'General Winfield Scott proposed squeezing the South like a giant snake. The navy would blockade Southern ports, Union armies would seize the Mississippi River to split the Confederacy in two, and finally they would capture Richmond, the Confederate capital. The plan was slow, but after Vicksburg fell in July 1863, the Union held the whole river.', qs: [
                { q: 'Who proposed the Anaconda Plan?', a: 'Winfield Scott', acc: ['Winfield Scott', 'Scott', 'General Scott', 'General Winfield Scott'], sol: 'General Winfield Scott planned to squeeze the Confederacy like an anaconda.', topic: 'scott' },
                { q: 'Which river did the plan aim to control?', a: 'The Mississippi River', w: ['The Potomac River', 'The Hudson River', 'The Ohio River'], sol: 'Controlling the Mississippi would split the Confederacy in two.', topic: 'mississippi' },
            ] },
            { t: 'Freedom Becomes a War Goal', p: 'After the Union victory at Antietam, Lincoln issued the Emancipation Proclamation, which took effect on January 1, 1863. It declared enslaved people in the Confederate states free, though it did not touch the border states. The war was now a fight to end slavery, Britain and France stayed out, and 180,000 African Americans joined the Union army.', qs: [
                { q: 'When did the Emancipation Proclamation take effect?', a: 'January 1, 1863', acc: ['January 1, 1863', 'January 1 1863', 'Jan 1, 1863', '1 January 1863'], sol: 'Lincoln issued it after Antietam; it took effect January 1, 1863.', topic: 'emancipation-date' },
                { q: 'Which enslaved people did the proclamation NOT free?', a: 'Those in the border states', w: ['Those in Confederate states', 'Those in Georgia', 'Those in South Carolina'], sol: 'The border states had stayed in the Union, so the proclamation did not apply to them.', topic: 'border states' },
            ] },
            { t: 'Gettysburg', p: 'In July 1863 Lee invaded the North for the second time and met the Union army at Gettysburg, Pennsylvania. After three days and 51,000 casualties, Lee retreated. It was the turning point of the war. Four months later Lincoln gave a two-minute speech there, the Gettysburg Address, promising the nation "a new birth of freedom."', qs: [
                { q: 'Why is Gettysburg called the turning point of the war?', a: 'Lee\'s second invasion of the North failed and the war turned toward the Union', w: ['It was the first battle of the war', 'The Confederacy surrendered there', 'It ended slavery in the border states'], sol: 'After Gettysburg, Lee never invaded the North again.', topic: 'gettysburg' },
                { q: 'About how long was the Gettysburg Address?', a: 'Two minutes', w: ['Two hours', 'Twenty minutes', 'Half a day'], sol: 'The speech was only 272 words, about two minutes long.', topic: 'gettysburg address' },
            ] },
            { t: 'The End at Appomattox', p: 'Sherman marched 300 miles from Atlanta to Savannah, burning plantations and railroads to break the South\'s will to fight. Richmond fell on April 2, 1865, and on April 9 Lee surrendered to Grant at Appomattox Court House, Virginia. Grant let the Confederate soldiers go home with their horses. Five days later, Lincoln was shot by John Wilkes Booth.', qs: [
                { q: 'Where did Lee surrender?', a: 'Appomattox Court House', acc: ['Appomattox Court House', 'Appomattox', 'Appomattox Courthouse', 'Appomattox Court House, Virginia', 'Appomattox, Virginia'], sol: 'Lee surrendered to Grant at Appomattox Court House, Virginia, on April 9, 1865.', topic: 'appomattox' },
                { q: 'Why did Grant let the Confederate soldiers go home with their horses?', a: 'He wanted to reunite the nation, not take revenge', w: ['The Union had no prisons left', 'Lincoln ordered him to punish the South', 'He planned to keep fighting in the spring'], sol: 'Grant\'s generous terms were meant to heal the country.', topic: 'terms' },
            ] },
        ],
        open: [
            { q: 'Why did the attack on Fort Sumter unite the North, and what did Lincoln do next?', sample: 'The Confederates had fired on a United States fort, so Northerners felt the nation itself had been attacked. Lincoln called for 75,000 volunteers to put down the rebellion, and four more Southern states seceded in response.', check: ['Explains that the attack on a Union fort angered the North', 'Mentions Lincoln\'s call for 75,000 volunteers', 'Complete sentences'], topic: 'fort sumter' },
            { q: 'Give two advantages the Union had and two advantages the Confederacy had.', sample: 'The Union had a larger population and most of the factories and railroads, plus a navy for blockades. The Confederacy was fighting on home ground, had better generals like Lee, and only needed to avoid losing.', check: ['Two correct Union advantages', 'Two correct Confederate advantages', 'Complete sentences'], topic: 'confederate advantages' },
            { q: 'Describe the three parts of the Anaconda Plan and explain why it was named after a snake.', sample: 'The plan was to blockade Southern ports, control the Mississippi River to split the Confederacy, and capture Richmond. Like an anaconda squeezing its prey, it would slowly strangle the South.', check: ['Names blockade, Mississippi River and Richmond', 'Explains the slow squeezing like a snake', 'Complete sentences'], topic: 'anaconda plan' },
            { q: 'Why did Lincoln issue the Emancipation Proclamation? Give two reasons.', sample: 'Freeing enslaved people weakened the Confederacy\'s labor force and made the war a fight against slavery. It also kept Britain and France, which had ended slavery, from helping the South, and it let African Americans join the Union army.', check: ['Gives two correct reasons (military, moral, foreign policy, manpower)', 'Mentions that it applied to Confederate states', 'Complete sentences'], topic: 'emancipation-date' },
            { q: 'Why was Gettysburg the turning point of the war?', sample: 'At Gettysburg in July 1863, Lee\'s second invasion of the North failed after three days and 51,000 casualties. The Confederacy never recovered, and on the same day Vicksburg fell, giving the Union the Mississippi.', check: ['Says Lee\'s invasion of the North failed', 'Gives the date (July 1863) or a detail like three days or 51,000 casualties', 'Complete sentences'], topic: 'gettysburg' },
            { q: 'What did Sherman mean by "total war," and why did he use it on his March to the Sea?', sample: 'Total war meant destroying civilian resources, not just armies. Sherman burned plantations, factories and railroads across Georgia to break the South\'s will to fight and end the war sooner.', check: ['Defines total war as destroying civilian resources too', 'Explains the goal of breaking the South\'s will', 'Complete sentences'], topic: 'march to the sea' },
            { q: 'Describe Grant\'s terms at Appomattox and explain what they show about his goals.', sample: 'Grant let Confederate soldiers go home, let officers keep their sidearms and soldiers keep their horses, and held no treason trials. The generous terms showed he wanted to reunite the nation rather than take revenge.', check: ['Gives two correct terms', 'Explains that Grant wanted to reunite the nation', 'Complete sentences'], topic: 'terms' },
        ],
    };

    HW.register(historyBank(D));
})();
