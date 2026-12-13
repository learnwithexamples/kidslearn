/* Homework: Chapter 33: The Civil Rights Movement — history/american-history/unit9/chapter33-civil-rights.html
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
        id: 'history/chapter33-civil-rights', title: 'Chapter 33: The Civil Rights Movement', short: 'Chapter 33',
        page: 'history/american-history/unit9/chapter33-civil-rights.html', icon: '✊', color: '#2f855a',
        reminder: 'Jim Crow laws enforced segregation until Brown v. Board (1954) and the Montgomery Bus Boycott (1955–1956) launched the modern Civil Rights Movement. Nonviolent sit-ins, Freedom Rides and marches led to the Civil Rights Act (1964) and the Voting Rights Act (1965).',
        terms: [
            ['Jim Crow laws', 'State and local laws that enforced racial segregation in the South', 'jim crow', ['Jim Crow', 'Jim Crow law']],
            ['Brown v. Board of Education', 'The 1954 Supreme Court decision that declared school segregation unconstitutional', 'brown v board', ['Brown v. Board', 'Brown vs. Board of Education', 'Brown versus Board of Education', 'Brown v Board']],
            ['Montgomery Bus Boycott', 'The 381-day protest (1955–1956) against bus segregation, sparked by Rosa Parks', 'bus boycott', ['the Montgomery Bus Boycott', 'bus boycott']],
            ['Nonviolent resistance', 'The peaceful protest strategy taught by Dr. Martin Luther King Jr.', 'nonviolence', ['nonviolence', 'non-violent resistance', 'nonviolent protest']],
            ['Sit-in', 'Protest in which people sit in a segregated place and refuse to leave', 'sit-in', ['sit in', 'sit-ins', 'sit ins']],
            ['Freedom Rides', 'Bus trips through the South in 1961 to test the desegregation of interstate travel', 'freedom rides', ['Freedom Ride', 'the Freedom Rides']],
            ['Civil Rights Act of 1964', 'Law banning discrimination in public places and in employment', 'civil rights act', ['Civil Rights Act', 'the Civil Rights Act of 1964', 'the Civil Rights Act']],
            ['Voting Rights Act of 1965', 'Law that banned literacy tests and other practices used to keep Black people from voting', 'voting rights act', ['Voting Rights Act', 'the Voting Rights Act of 1965', 'the Voting Rights Act']],
            ['Segregation', 'Keeping people of different races apart in schools, buses, restaurants and other places', 'segregation', ['racial segregation', 'segregate']],
            ['Desegregation', 'Ending the separation of races so that everyone may use the same schools and public places', 'desegregation', ['desegregate', 'integration', 'integrate']],
            ['"Separate but equal"', 'The rule from Plessy v. Ferguson that allowed segregation if the separate facilities were supposedly equal', 'separate but equal', ['separate but equal']],
            ['NAACP', 'Organization founded in 1909 that fought discrimination through the courts, newspapers and peaceful protest', 'naacp', ['the NAACP', 'National Association for the Advancement of Colored People']],
            ['SNCC', 'Student Nonviolent Coordinating Committee, founded in 1960 to organize sit-ins, Freedom Rides and voter registration', 'sncc', ['Student Nonviolent Coordinating Committee', 'the SNCC']],
            ['Boycott', 'Refusing to buy from or use a business as a protest', 'boycott', ['boycotts', 'a boycott']],
            ['Literacy test', 'A reading test used in the South to keep Black citizens from registering to vote', 'literacy test', ['literacy tests']],
            ['Black Power', 'Movement that stressed racial pride, economic power and self-defense', 'black power', ['the Black Power movement', 'Black Power movement']],
            ['March on Washington', 'The 1963 gathering of over 250,000 people at the Lincoln Memorial where Dr. King gave his "I Have a Dream" speech', 'march on washington', ['the March on Washington']],
            ['Plessy v. Ferguson', 'The 1896 Supreme Court decision that said segregation was legal if facilities were "separate but equal"', 'plessy', ['Plessy', 'Plessy vs. Ferguson', 'Plessy versus Ferguson', 'Plessy v Ferguson']],
        ],
        facts: [
            { k: 'who', q: 'Who refused to give up her bus seat in Montgomery, Alabama, on December 1, 1955?', s: 'On December 1, 1955, {} refused to give up her bus seat to a white passenger in Montgomery, Alabama.', a: 'Rosa Parks', w: ['Diane Nash', 'Linda Brown', 'Coretta Scott King'], d: 'seamstress and NAACP member whose arrest on a Montgomery bus sparked a 381-day boycott', t: 'parks', sol: 'Rosa Parks, a respected seamstress and NAACP member, was arrested, and the Montgomery Bus Boycott began.', acc: ['Rosa Parks', 'Parks'] },
            { k: 'who', q: 'Which 26-year-old minister led the Montgomery Bus Boycott?', s: 'The Montgomery Bus Boycott was led by a 26-year-old minister, {}.', a: 'Dr. Martin Luther King Jr.', w: ['Malcolm X', 'Thurgood Marshall', 'John Lewis'], d: 'minister who led the Montgomery Bus Boycott and taught nonviolent resistance', t: 'king', sol: 'King was only 26 when he led the boycott; it showed he was a powerful leader.', acc: ['Martin Luther King', 'Martin Luther King Jr.', 'Dr. King', 'King', 'MLK', 'Dr. Martin Luther King Jr.', 'Martin Luther King Jr'] },
            { k: 'who', q: 'Which NAACP lawyer argued Brown v. Board of Education and later became the first African American Supreme Court Justice?', s: '{} argued Brown v. Board of Education for the NAACP and later became the first African American Supreme Court Justice.', a: 'Thurgood Marshall', w: ['Medgar Evers', 'Bob Moses', 'Stokely Carmichael'], d: 'NAACP lawyer who won 29 of 32 Supreme Court cases and became the first Black Supreme Court Justice', t: 'marshall', sol: 'Marshall won 29 of his 32 Supreme Court cases and served on the Court from 1967 to 1991.', acc: ['Thurgood Marshall', 'Marshall'] },
            { k: 'who', q: 'Which governor used the National Guard to block the Little Rock Nine from Central High School?', s: 'Governor {} used the National Guard to block the Little Rock Nine from entering Central High School.', a: 'Orval Faubus', w: ['Eugene "Bull" Connor', 'Lyndon B. Johnson', 'Dwight Eisenhower'], d: 'Arkansas governor who used the National Guard to keep nine Black students out of Central High', t: 'faubus', sol: 'Faubus blocked the students, so President Eisenhower sent federal troops to protect them.', acc: ['Faubus', 'Orval Faubus', 'Governor Faubus'] },
            { k: 'who', q: 'Which president sent federal troops to protect the Little Rock Nine?', s: 'President {} sent federal troops to Little Rock to protect the nine students and enforce desegregation.', a: 'Dwight Eisenhower', w: ['John F. Kennedy', 'Lyndon B. Johnson', 'Orval Faubus'], d: 'president who sent federal troops to protect the Little Rock Nine in 1957', t: 'eisenhower', sol: 'Eisenhower\'s troops showed that the federal government would support civil rights.', acc: ['Eisenhower', 'Dwight Eisenhower', 'Dwight D. Eisenhower', 'President Eisenhower', 'Ike'] },
            { k: 'who', q: 'Which president signed the Civil Rights Act of 1964?', s: 'The Civil Rights Act of 1964 was signed by President {}.', a: 'Lyndon B. Johnson', w: ['Dwight Eisenhower', 'John F. Kennedy', 'Thurgood Marshall'], d: 'president who signed the Civil Rights Act of 1964 and pushed the Voting Rights Act through Congress', t: 'johnson', sol: 'Kennedy proposed the law; Johnson signed it in 1964 and pushed the Voting Rights Act in 1965.', acc: ['Lyndon Johnson', 'Lyndon B. Johnson', 'Johnson', 'LBJ', 'President Johnson'] },
            { k: 'who', q: 'Who said "By any means necessary" and advocated Black nationalism and self-defense?', s: '{} advocated Black nationalism and self-defense rather than nonviolence, saying "By any means necessary."', a: 'Malcolm X', w: ['Dr. Martin Luther King Jr.', 'John Lewis', 'Thurgood Marshall'], d: 'advocated Black nationalism and self-defense; assassinated in 1965', t: 'malcolm x', sol: 'Malcolm X rejected nonviolence; he was assassinated in 1965.', acc: ['Malcolm X', 'Malcolm'] },
            { k: 'who', q: 'Who popularized the slogan "Black Power"?', s: 'The slogan "Black Power" was popularized by {}.', a: 'Stokely Carmichael', w: ['Rosa Parks', 'Medgar Evers', 'Thurgood Marshall'], d: 'popularized the slogan "Black Power"', t: 'carmichael', sol: 'Black Power stressed racial pride, economic power and self-defense.', acc: ['Stokely Carmichael', 'Carmichael'] },
            { k: 'who', q: 'Which Birmingham police commissioner ordered fire hoses and attack dogs used on protesters?', s: 'Birmingham police commissioner {} ordered fire hoses and attack dogs used against protesters.', a: 'Eugene "Bull" Connor', w: ['Orval Faubus', 'Stokely Carmichael', 'Bob Moses'], d: 'Birmingham police commissioner who used fire hoses and attack dogs on marchers', t: 'connor', sol: 'TV cameras captured Connor\'s violence, which shocked the nation.', acc: ['Bull Connor', 'Eugene Connor', 'Connor', 'Eugene "Bull" Connor', 'Eugene Bull Connor'] },
            { k: 'who', q: 'Which SNCC member later became a Congressman?', s: 'SNCC member {} later became a Congressman.', a: 'John Lewis', w: ['Malcolm X', 'Thurgood Marshall', 'Emmett Till'], d: 'SNCC member who later became a Congressman', t: 'lewis', sol: 'SNCC members included John Lewis, Diane Nash and Bob Moses.', acc: ['John Lewis', 'Lewis'] },
            { k: 'who', q: 'Whose success in India inspired Dr. King\'s nonviolent resistance?', s: 'Dr. King\'s nonviolent resistance was inspired by {}\'s success in India.', a: 'Mahatma Gandhi', w: ['Malcolm X', 'Thurgood Marshall', 'Nelson Mandela'], d: 'leader in India whose success inspired Dr. King\'s nonviolence', t: 'gandhi', sol: 'King borrowed Gandhi\'s methods: love your enemies and accept suffering without retaliation.', acc: ['Gandhi', 'Mahatma Gandhi', 'Mohandas Gandhi'] },
            { k: 'who', q: 'Which NAACP leader was assassinated in Mississippi in 1963?', s: 'NAACP leader {} was assassinated in Mississippi in 1963.', a: 'Medgar Evers', w: ['Malcolm X', 'Dr. Martin Luther King Jr.', 'Emmett Till'], d: 'NAACP leader assassinated in Mississippi in 1963', t: 'evers', sol: 'Medgar Evers was one of several civil rights workers killed during the movement.', acc: ['Medgar Evers', 'Evers'] },
            { k: 'who', q: 'Which girl did the NAACP represent in the case against school segregation?', s: 'In Brown v. Board of Education, the NAACP represented {}, a Black girl forced to walk miles to school.', a: 'Linda Brown', w: ['Rosa Parks', 'Diane Nash', 'Coretta Scott King'], d: 'girl forced to walk miles to a Black school when a white school was nearby', t: 'linda brown', sol: 'Linda Brown had to walk miles to a Black school when a white school was nearby.', acc: ['Linda Brown', 'Brown'] },
            { k: 'where', q: 'In which city did the bus boycott led by Dr. King take place?', s: 'The 381-day bus boycott took place in {}.', a: 'Montgomery, Alabama', w: ['Birmingham, Alabama', 'Little Rock, Arkansas', 'Greensboro, North Carolina'], n: 'Montgomery', d: 'the Alabama city where Rosa Parks was arrested and the bus boycott took place', t: 'montgomery', sol: 'Rosa Parks was arrested in Montgomery, Alabama, and the boycott there lasted 381 days.', acc: ['Montgomery', 'Montgomery, Alabama', 'Montgomery Alabama'] },
            { k: 'where', q: 'Where did nine Black students try to attend all-white Central High School in 1957?', s: 'In 1957, nine Black students tried to attend all-white Central High School in {}.', a: 'Little Rock, Arkansas', w: ['Selma, Alabama', 'Memphis, Tennessee', 'Greensboro, North Carolina'], n: 'Little Rock', d: 'the Arkansas city where federal troops protected nine students at Central High School', t: 'little rock', sol: 'The Little Rock Nine entered Central High with the protection of federal troops.', acc: ['Little Rock', 'Little Rock, Arkansas', 'Little Rock Arkansas', 'Arkansas'] },
            { k: 'where', q: 'In which city did four Black college students begin the sit-in movement at a Woolworth\'s lunch counter?', s: 'In 1960, four Black college students sat at a "whites only" lunch counter at Woolworth\'s in {}.', a: 'Greensboro, North Carolina', w: ['Montgomery, Alabama', 'Birmingham, Alabama', 'Selma, Alabama'], n: 'Greensboro', d: 'the North Carolina city where the sit-in movement began at a Woolworth\'s lunch counter', t: 'greensboro', sol: 'The Greensboro sit-ins (1960) spread to thousands of students across the South.', acc: ['Greensboro', 'Greensboro, North Carolina', 'Greensboro North Carolina', 'North Carolina'] },
            { k: 'where', q: 'Which city did Dr. King call "the most thoroughly segregated city in the United States"?', s: 'Dr. King called {} "the most thoroughly segregated city in the United States."', a: 'Birmingham, Alabama', w: ['Montgomery, Alabama', 'Little Rock, Arkansas', 'Memphis, Tennessee'], n: 'Birmingham', d: 'the Alabama city where Bull Connor used fire hoses and dogs and where children marched', t: 'birmingham', sol: 'The 1963 Birmingham campaign (Project C) faced fire hoses and attack dogs.', acc: ['Birmingham', 'Birmingham, Alabama', 'Birmingham Alabama'] },
            { k: 'where', q: 'At which bridge were marchers attacked on "Bloody Sunday" in 1965?', s: 'On "Bloody Sunday," state troopers attacked 600 marchers at the {} in Selma, Alabama.', a: 'Edmund Pettus Bridge', w: ['Golden Gate Bridge', 'Brooklyn Bridge', 'Memphis Bridge'], d: 'the Selma bridge where state troopers attacked voting-rights marchers on Bloody Sunday', t: 'pettus bridge', sol: 'The march from Selma to Montgomery was stopped at the Edmund Pettus Bridge with clubs and tear gas.', acc: ['Edmund Pettus Bridge', 'Pettus Bridge', 'the Edmund Pettus Bridge', 'Edmund Pettus'] },
            { k: 'where', q: 'Where did the March on Washington gather to hear the "I Have a Dream" speech?', s: 'Over 250,000 people gathered at the {} for the March on Washington.', a: 'Lincoln Memorial', w: ['White House', 'Capitol steps', 'Washington Monument'], n: 'the Lincoln Memorial', d: 'where 250,000 people heard the "I Have a Dream" speech', t: 'lincoln memorial', sol: 'The March on Washington (August 28, 1963) filled the area around the Lincoln Memorial.', acc: ['Lincoln Memorial', 'the Lincoln Memorial'] },
            { k: 'where', q: 'In which city was Dr. King assassinated in 1968?', s: 'Dr. Martin Luther King Jr. was assassinated in {} in 1968.', a: 'Memphis, Tennessee', w: ['Birmingham, Alabama', 'Atlanta, Georgia', 'Washington, D.C.'], n: 'Memphis', d: 'the Tennessee city where Dr. King was assassinated in 1968', t: 'memphis', sol: 'King was assassinated in Memphis, Tennessee, in 1968.', acc: ['Memphis', 'Memphis, Tennessee', 'Memphis Tennessee', 'Tennessee'] },
            { k: 'where', q: 'In which state was 14-year-old Emmett Till murdered in 1955?', s: 'Fourteen-year-old Emmett Till was murdered in {} in 1955.', a: 'Mississippi', w: ['Alabama', 'Arkansas', 'Tennessee'], d: 'the state where Emmett Till and Medgar Evers were killed and the Freedom Summer workers murdered', t: 'mississippi', sol: 'Emmett Till (1955), Medgar Evers (1963) and three Freedom Summer workers (1964) were all killed in Mississippi.', acc: ['Mississippi'] },
            { k: 'when', q: 'In what year did the Supreme Court decide Brown v. Board of Education?', s: 'The Supreme Court decided Brown v. Board of Education in {}.', a: '1954', w: ['1896', '1964', '1957'], d: 'the Supreme Court declared school segregation unconstitutional in Brown v. Board', t: 'brown-date', sol: 'Brown v. Board (1954) overturned Plessy v. Ferguson.', acc: ['1954'] },
            { k: 'when', q: 'In what year did the Supreme Court decide Plessy v. Ferguson?', s: 'In {}, the Supreme Court ruled in Plessy v. Ferguson that "separate but equal" was constitutional.', a: '1896', w: ['1877', '1954', '1909'], d: 'the Supreme Court allowed "separate but equal" in Plessy v. Ferguson', t: 'plessy-date', sol: 'Plessy v. Ferguson (1896) legalized Jim Crow for nearly 60 years.', acc: ['1896'] },
            { k: 'when', q: 'In what year was the NAACP founded?', s: 'The NAACP was founded in {}.', a: '1909', w: ['1877', '1954', '1960'], d: 'the NAACP was founded', t: 'naacp-date', sol: 'The NAACP (1909) fought discrimination through the courts, newspapers and peaceful protest.', acc: ['1909'] },
            { k: 'when', q: 'In what year did the Little Rock Nine integrate Central High School?', s: 'The Little Rock Nine integrated Central High School in {}.', a: '1957', w: ['1954', '1960', '1963'], d: 'the Little Rock Nine entered Central High School protected by federal troops', t: 'little-rock-date', sol: 'In 1957, Eisenhower sent federal troops to protect the Little Rock Nine.', acc: ['1957'] },
            { k: 'when', q: 'In what year did the Greensboro sit-ins begin?', s: 'The sit-in movement began at a Greensboro lunch counter in {}.', a: '1960', w: ['1955', '1963', '1965'], d: 'four students began the sit-in movement in Greensboro', t: 'sit-in-date', sol: 'The Greensboro sit-ins and the founding of SNCC both happened in 1960.', acc: ['1960'] },
            { k: 'when', q: 'In what year did the Freedom Rides take place?', s: 'The Freedom Rides tested the desegregation of interstate travel in {}.', a: '1961', w: ['1955', '1960', '1965'], d: 'Freedom Riders rode buses through the South and were attacked by mobs', t: 'freedom-rides-date', sol: 'The Freedom Rides (1961) led the Interstate Commerce Commission to enforce desegregation of bus terminals.', acc: ['1961'] },
            { k: 'when', q: 'On what date was the March on Washington?', s: 'The March on Washington took place on {}.', a: 'August 28, 1963', w: ['March 7, 1965', 'December 1, 1955', 'July 4, 1964'], n: 'August 1963', d: 'over 250,000 people gathered in Washington to hear "I Have a Dream"', t: 'march-date', sol: 'The March on Washington on August 28, 1963, was the largest civil rights demonstration in American history.', acc: ['August 28, 1963', 'August 28 1963', 'Aug 28, 1963', '1963', 'August 1963', '28 August 1963'] },
            { k: 'when', q: 'In what year was the Civil Rights Act signed?', s: 'President Johnson signed the Civil Rights Act in {}.', a: '1964', w: ['1954', '1965', '1968'], d: 'the Civil Rights Act banned discrimination in public places and employment', t: 'cra-date', sol: 'The Civil Rights Act of 1964 banned discrimination in public places and in employment.', acc: ['1964'] },
            { k: 'when', q: 'In what year was the Voting Rights Act passed?', s: 'The Voting Rights Act, which banned literacy tests, was passed in {}.', a: '1965', w: ['1964', '1968', '1957'], d: 'the Voting Rights Act banned literacy tests and other barriers to voting', t: 'vra-date', sol: 'After the Selma march, Johnson pushed the Voting Rights Act through Congress in 1965.', acc: ['1965'] },
            { k: 'when', q: 'In what year was Dr. King assassinated?', s: 'Dr. Martin Luther King Jr. was assassinated in Memphis in {}.', a: '1968', w: ['1963', '1965', '1964'], d: 'Dr. King was assassinated in Memphis', t: 'king-death-date', sol: 'King was killed in Memphis, Tennessee, in 1968, the same year as the Fair Housing Act.', acc: ['1968'] },
            { k: 'when', q: 'On what date did Rosa Parks refuse to give up her seat?', s: 'Rosa Parks refused to give up her bus seat on {}.', a: 'December 1, 1955', w: ['August 28, 1963', 'March 7, 1965', 'May 17, 1954'], n: 'December 1955', d: 'Rosa Parks was arrested on a Montgomery bus and the boycott began', t: 'parks-date', sol: 'Parks\'s arrest on December 1, 1955, started the Montgomery Bus Boycott.', acc: ['December 1, 1955', 'December 1 1955', 'Dec 1, 1955', '1955', 'December 1955', '1 December 1955'] },
            { k: 'when', q: 'On what date did "Bloody Sunday" happen in Selma?', s: '"Bloody Sunday," when troopers attacked marchers at the Edmund Pettus Bridge, was {}.', a: 'March 7, 1965', w: ['August 28, 1963', 'December 1, 1955', 'April 4, 1968'], t: 'bloody-sunday-date', sol: 'Bloody Sunday (March 7, 1965) led to the Voting Rights Act.', acc: ['March 7, 1965', 'March 7 1965', '1965', 'March 1965', '7 March 1965'] },
            { k: 'what', q: 'What did the Supreme Court rule in Plessy v. Ferguson?', s: 'In Plessy v. Ferguson, the Supreme Court ruled that segregation was constitutional as long as facilities were {}.', a: '"separate but equal"', w: ['approved by Congress', 'built after 1877', 'paid for by the states'], t: 'separate but equal', sol: 'In practice the "separate" facilities for Black people were always inferior.', acc: ['separate but equal', '"separate but equal"', 'equal'] },
            { k: 'what', q: 'Which amendment did the Supreme Court say school segregation violated?', s: 'In Brown v. Board, the Supreme Court said school segregation violated the {} Amendment.', a: '14th', w: ['1st', '2nd', '19th'], t: 'brown v board', sol: 'The Court ruled unanimously that separate schools are "inherently unequal" under the 14th Amendment.', acc: ['14th', '14', 'fourteenth', 'Fourteenth Amendment', '14th Amendment'] },
            { k: 'what', q: 'How long did the Montgomery Bus Boycott last?', s: 'The Montgomery Bus Boycott lasted {}.', a: '381 days', w: ['38 days', '3 weeks', '10 years'], n: 'the Montgomery Bus Boycott', d: 'a 381-day protest in which 70% of bus riders stopped riding', t: 'bus boycott', sol: 'For 381 days Montgomery\'s Black residents walked, carpooled and rode bicycles instead of buses.', acc: ['381 days', '381', 'more than a year', 'over a year'] },
            { k: 'what', q: 'What share of Montgomery\'s bus riders were African Americans who joined the boycott?', s: 'African Americans made up {} of Montgomery\'s bus riders, so the boycott cost the bus company money.', a: '70%', w: ['7%', '25%', '50%'], t: 'bus boycott', sol: 'With 70% of riders gone, the bus company lost money and the city lost revenue.', acc: ['70%', '70 percent', '70', 'seventy percent'] },
            { k: 'what', q: 'How many students began the Greensboro sit-in?', s: 'The Greensboro sit-in began when {} Black college students sat at a "whites only" lunch counter.', a: 'four', w: ['forty', 'nine', 'two'], t: 'greensboro', sol: 'Four students stayed until closing time; thousands more joined sit-ins across the South.', acc: ['four', '4'] },
            { k: 'what', q: 'What did the Freedom Rides test?', s: 'The Freedom Rides tested {}.', a: 'the desegregation of interstate bus travel', w: ['the right to vote in Mississippi', 'school desegregation in Little Rock', 'the Fair Housing Act'], n: 'the Freedom Rides', d: 'bus trips through the South in 1961 that ended with desegregated bus terminals', t: 'freedom rides', sol: 'Interstate travel was supposed to be desegregated already; the riders tested whether it really was.', nt: true },
            { k: 'what', q: 'What was the result of the Freedom Rides?', s: 'After the Freedom Rides, the {} enforced desegregation of bus terminals.', a: 'Interstate Commerce Commission', w: ['Supreme Court', 'Ku Klux Klan', 'National Guard'], t: 'freedom rides', sol: 'The riders were beaten and a bus was firebombed, but the Interstate Commerce Commission then enforced desegregation.', acc: ['Interstate Commerce Commission', 'the Interstate Commerce Commission', 'ICC'] },
            { k: 'what', q: 'What was the code name of the 1963 Birmingham campaign?', s: 'The 1963 Birmingham campaign was called {}, for Confrontation.', a: 'Project C', w: ['Project Freedom', 'Operation Dream', 'Freedom Summer'], d: 'the Birmingham campaign of marches and sit-ins, named for Confrontation', t: 'project c', sol: 'Project C used marches and sit-ins to confront segregation in Birmingham.', acc: ['Project C', 'C'] },
            { k: 'what', q: 'About how many children were arrested during Birmingham\'s Children\'s Crusade?', s: 'During the Children\'s Crusade in Birmingham, police arrested over {} children.', a: '1,000', w: ['100', '10', '100,000'], n: 'the Children\'s Crusade', d: 'thousands of children marched in Birmingham after adults were jailed', t: 'childrens crusade', sol: 'Images of children being attacked shocked the nation, and President Kennedy proposed civil rights legislation.', acc: ['1,000', '1000', 'a thousand', 'one thousand', 'over 1,000'] },
            { k: 'what', q: 'What did Dr. King write while jailed in Birmingham?', s: 'While jailed in Birmingham, Dr. King wrote the {}, defending nonviolent resistance.', a: 'Letter from Birmingham Jail', w: ['"I Have a Dream" speech', 'Civil Rights Act', 'Lowell Offering'], n: 'the Letter from Birmingham Jail', d: 'King\'s defense of nonviolence, written in jail, criticizing white moderates who preferred "order" to justice', t: 'birmingham letter', sol: 'The letter criticized white moderates who preferred "order" to justice.', acc: ['Letter from Birmingham Jail', 'the Letter from Birmingham Jail', 'Letter from a Birmingham Jail'] },
            { k: 'what', q: 'About how many people attended the March on Washington?', s: 'Over {} people attended the March on Washington, the largest civil rights demonstration in American history.', a: '250,000', w: ['2,500', '25,000', '2.5 million'], n: 'the March on Washington', d: 'the largest civil rights demonstration in American history, at the Lincoln Memorial', t: 'march on washington', sol: 'Over 250,000 people heard Dr. King\'s "I Have a Dream" speech at the Lincoln Memorial.', acc: ['250,000', '250000', 'a quarter of a million', '250 thousand'] },
            { k: 'what', q: 'Which speech did Dr. King give at the March on Washington?', s: 'At the March on Washington, Dr. King gave his "{}" speech.', a: 'I Have a Dream', w: ['Free at Last', 'Letter from Birmingham Jail', 'By Any Means Necessary'], t: 'i have a dream', sol: '"I Have a Dream" built public support for civil rights legislation.', acc: ['I Have a Dream', '"I Have a Dream"', 'I have a dream'] },
            { k: 'what', q: 'What did the Voting Rights Act of 1965 ban?', s: 'The Voting Rights Act of 1965 banned {} and other tactics used to keep Black people from voting.', a: 'literacy tests', w: ['bus segregation', 'housing discrimination', 'segregated lunch counters'], t: 'voting rights act', sol: 'The act banned literacy tests and sent federal oversight to discriminatory areas.', acc: ['literacy tests', 'literacy test', 'the literacy test'] },
            { k: 'what', q: 'What did the Fair Housing Act of 1968 ban?', s: 'The Fair Housing Act of 1968 banned discrimination in {}.', a: 'housing sales and rentals', w: ['restaurants and hotels', 'voter registration', 'public schools'], t: 'fair housing act', sol: 'The Fair Housing Act banned discrimination in the sale and rental of housing.', acc: ['housing sales and rentals', 'housing', 'selling and renting homes', 'home sales and rentals', 'housing sales', 'rentals'] },
            { k: 'what', q: 'What commission did the Civil Rights Act of 1964 create?', s: 'The Civil Rights Act of 1964 created the {}.', a: 'Equal Employment Opportunity Commission', w: ['Interstate Commerce Commission', 'Student Nonviolent Coordinating Committee', 'Federal Housing Commission'], t: 'civil rights act', sol: 'The act banned job discrimination and created the Equal Employment Opportunity Commission to enforce it.', acc: ['Equal Employment Opportunity Commission', 'EEOC', 'the Equal Employment Opportunity Commission'] },
            { k: 'what', q: 'What percentage of eligible Black voters in Selma were registered before the 1965 march?', s: 'Before the 1965 march, only {} of eligible Black voters in Selma were registered.', a: '2%', w: ['20%', '50%', '90%'], t: 'selma', sol: 'Intimidation and unfair tests kept all but 2% of eligible Black voters in Selma off the rolls.', acc: ['2%', '2 percent', '2', 'two percent'] },
            { k: 'what', q: 'How many people completed the Selma to Montgomery march two weeks after Bloody Sunday?', s: 'Two weeks after Bloody Sunday, protected by federal troops, {} people completed the march from Selma to Montgomery.', a: '25,000', w: ['600', '250,000', '25'], t: 'selma', sol: 'The first attempt had 600 marchers; the completed march had 25,000.', acc: ['25,000', '25000', 'twenty-five thousand'] },
            { k: 'what', q: 'What did the Black Panthers form to do?', s: 'The Black Panthers formed to {}.', a: 'protect Black communities', w: ['run the Freedom Rides', 'argue cases before the Supreme Court', 'organize lunch-counter sit-ins'], t: 'black panthers', sol: 'The Black Panthers were part of the Black Power movement, which stressed self-defense.', nt: true },
            { k: 'what', q: 'What happened in the Watts neighborhood in 1965 and in Detroit in 1967?', s: 'Frustration over poverty and police brutality led to {} in Watts (1965) and Detroit (1967).', a: 'riots', w: ['sit-ins', 'Freedom Rides', 'bus boycotts'], t: 'riots', sol: 'The riots showed that civil rights laws had not solved economic inequality.', acc: ['riots', 'urban riots', 'a riot', 'rioting'] },
            { k: 'what', q: 'How many Supreme Court cases did Thurgood Marshall win out of 32?', s: 'Thurgood Marshall won {} of his 32 Supreme Court cases.', a: '29', w: ['2', '12', '32'], t: 'marshall', sol: 'Marshall won 29 of 32 cases, including Brown v. Board.', acc: ['29', 'twenty-nine'] },
            { k: 'what', q: 'Where were the four girls killed in a 1963 KKK bombing?', s: 'In 1963, four girls were killed when the KKK bombed the {} in Birmingham.', a: '16th Street Baptist Church', w: ['Central High School', 'Woolworth\'s lunch counter', 'Edmund Pettus Bridge'], t: 'church bombing', sol: 'The bombing of the 16th Street Baptist Church was one of the tragedies that strengthened support for change.', acc: ['16th Street Baptist Church', 'Sixteenth Street Baptist Church', '16th Street Church', 'the 16th Street Baptist Church'] },
            { k: 'what', q: 'How did Montgomery\'s Black residents get around during the bus boycott?', s: 'During the boycott, Montgomery\'s Black residents {} instead of riding buses.', a: 'walked, carpooled and rode bicycles', w: ['rode the trains for free', 'stayed home from work', 'took taxis paid for by the city'], t: 'bus boycott', sol: 'They walked, carpooled and rode bicycles for 381 days.', nt: true },
        ],
        causes: [
            { c: 'the Supreme Court allowed "separate but equal" in Plessy v. Ferguson (1896)', e: 'Jim Crow segregation stayed legal for nearly 60 years', t: 'plessy' },
            { c: 'Brown v. Board (1954) declared separate schools "inherently unequal"', e: 'Plessy v. Ferguson was overturned and the modern Civil Rights Movement was sparked', t: 'brown v board' },
            { c: 'Governor Faubus used the National Guard to block the Little Rock Nine', e: 'President Eisenhower sent federal troops to protect the students', t: 'little rock' },
            { c: 'Rosa Parks was arrested for refusing to give up her bus seat', e: 'Montgomery\'s Black community began a 381-day bus boycott', t: 'parks' },
            { c: '70% of Montgomery\'s bus riders stopped riding for 381 days', e: 'the bus company lost money and the city lost revenue', t: 'bus boycott' },
            { c: 'sit-in protesters cost segregated businesses money', e: 'many businesses desegregated their lunch counters', t: 'sit-in' },
            { c: 'Freedom Riders kept riding even after mobs attacked them and firebombed a bus', e: 'the Interstate Commerce Commission enforced desegregation of bus terminals', t: 'freedom rides' },
            { c: 'TV pictures showed Birmingham children attacked with fire hoses and dogs', e: 'the nation was shocked and President Kennedy proposed major civil rights legislation', t: 'childrens crusade' },
            { c: '"Bloody Sunday" at the Edmund Pettus Bridge horrified Americans', e: 'President Johnson pushed the Voting Rights Act through Congress', t: 'bloody-sunday-date' },
            { c: 'the Voting Rights Act banned literacy tests and sent federal oversight of registration', e: 'Black voter registration rose dramatically', t: 'voting rights act' },
            { c: 'civil rights laws did not solve poverty and police brutality', e: 'riots broke out in Watts (1965) and Detroit (1967)', t: 'riots' },
            { c: 'Linda Brown had to walk miles to a Black school when a white school was nearby', e: 'the NAACP challenged school segregation in Brown v. Board of Education', t: 'linda brown' },
            { c: 'Southern states used literacy tests and intimidation against Black voters', e: 'only 2% of eligible Black voters in Selma were registered', t: 'selma' },
        ],
        events: [
            { t: 1877, y: '1877', e: 'Reconstruction ends and Southern states begin passing Jim Crow laws', topic: 'jim crow' },
            { t: 1896, y: '1896', e: 'Plessy v. Ferguson allows "separate but equal" segregation', topic: 'plessy-date' },
            { t: 1909, y: '1909', e: 'The NAACP is founded', topic: 'naacp-date' },
            { t: 1954, y: '1954', e: 'Brown v. Board of Education declares school segregation unconstitutional', topic: 'brown-date' },
            { t: 1955.9, y: 'December 1955', e: 'Rosa Parks is arrested and the Montgomery Bus Boycott begins', topic: 'parks-date' },
            { t: 1956.9, y: 'November 1956', e: 'The Supreme Court rules bus segregation unconstitutional; Montgomery buses are desegregated', topic: 'boycott-end' },
            { t: 1957, y: '1957', e: 'Federal troops protect the Little Rock Nine at Central High School', topic: 'little-rock-date' },
            { t: 1960, y: '1960', e: 'Four students begin the Greensboro sit-ins; SNCC is founded', topic: 'sit-in-date' },
            { t: 1961, y: '1961', e: 'Freedom Riders test the desegregation of interstate bus travel', topic: 'freedom-rides-date' },
            { t: 1963.3, y: 'spring 1963', e: 'The Birmingham campaign and the Children\'s Crusade', topic: 'childrens crusade' },
            { t: 1963.65, y: 'August 28, 1963', e: 'The March on Washington and the "I Have a Dream" speech', topic: 'march-date' },
            { t: 1964.5, y: '1964', e: 'President Johnson signs the Civil Rights Act', topic: 'cra-date' },
            { t: 1965.18, y: 'March 7, 1965', e: '"Bloody Sunday": troopers attack marchers at the Edmund Pettus Bridge in Selma', topic: 'bloody-sunday-date' },
            { t: 1965.6, y: 'August 1965', e: 'The Voting Rights Act becomes law', topic: 'vra-date' },
            { t: 1968.25, y: 'April 1968', e: 'Dr. King is assassinated in Memphis', topic: 'king-death-date' },
        ],
        groups: [
            { label: 'law', rev: 'Which of these did the <b>{cat}</b> do?', cats: ['Civil Rights Act of 1964', 'Voting Rights Act of 1965', 'Fair Housing Act of 1968'], items: [
                ['banned discrimination in restaurants, hotels and theaters', 0, 'civil rights act'], ['banned discrimination in employment', 0, 'civil rights act'], ['created the Equal Employment Opportunity Commission', 0, 'civil rights act'], ['authorized the federal government to enforce desegregation', 0, 'civil rights act'],
                ['banned literacy tests', 1, 'voting rights act'], ['federal oversight of voter registration', 1, 'voting rights act'], ['pushed through Congress after the Selma march', 1, 'voting rights act'], ['dramatically increased Black voter registration', 1, 'voting rights act'],
                ['banned discrimination in housing sales and rentals', 2, 'fair housing act'],
            ] },
            { label: 'approach', rev: 'Which of these is part of <b>{cat}</b>?', cats: ['Nonviolent resistance', 'Black Power'], items: [
                ['love your enemies', 0, 'nonviolence'], ['accept suffering without fighting back', 0, 'nonviolence'], ['attack injustice, not people', 0, 'nonviolence'], ['inspired by Gandhi\'s success in India', 0, 'gandhi'], ['win hearts and minds by moral persuasion', 0, 'nonviolence'],
                ['"By any means necessary"', 1, 'malcolm x'], ['self-defense', 1, 'black power'], ['racial pride and economic power', 1, 'black power'], ['the slogan popularized by Stokely Carmichael', 1, 'carmichael'], ['the Black Panthers', 1, 'black panthers'],
            ] },
            { label: 'campaign', rev: 'Which of these belongs to the <b>{cat}</b> campaign?', cats: ['Montgomery', 'Little Rock', 'Greensboro', 'Birmingham', 'Selma'], items: [
                ['the 381-day bus boycott', 0, 'bus boycott'], ['Rosa Parks\'s arrest', 0, 'parks'], ['the nine students at Central High School', 1, 'little rock'], ['Governor Faubus and the National Guard', 1, 'faubus'], ['the Woolworth\'s lunch-counter sit-in', 2, 'greensboro'],
                ['Bull Connor\'s fire hoses and attack dogs', 3, 'connor'], ['the Children\'s Crusade', 3, 'childrens crusade'], ['the 16th Street Baptist Church bombing', 3, 'church bombing'], ['King\'s letter from jail', 3, 'birmingham letter'], ['Project C', 3, 'project c'],
                ['Bloody Sunday at the Edmund Pettus Bridge', 4, 'pettus bridge'], ['the voting-rights march to Montgomery', 4, 'selma'],
            ] },
            { label: 'organization', rev: 'Which of these is true of the <b>{cat}</b>?', cats: ['NAACP', 'SNCC'], items: [
                ['founded in 1909', 0, 'naacp-date'], ['fought discrimination through the courts', 0, 'naacp'], ['Thurgood Marshall was its lawyer', 0, 'marshall'], ['Rosa Parks was a member', 0, 'parks'], ['Medgar Evers was one of its leaders', 0, 'evers'],
                ['founded in 1960 by young activists', 1, 'sncc'], ['organized sit-ins and Freedom Rides', 1, 'sncc'], ['John Lewis, Diane Nash and Bob Moses', 1, 'lewis'], ['students registering voters', 1, 'sncc'],
            ] },
        ],
        cards: [
            { t: 'Separate but Equal', p: 'After Reconstruction ended in 1877, Southern states passed Jim Crow laws that kept Black and white people apart in schools, restaurants, theaters and even at drinking fountains. In 1896 the Supreme Court ruled in Plessy v. Ferguson that segregation was legal as long as facilities were "separate but equal." In practice, the facilities for Black people were always worse.', qs: [
                { q: 'What did the Supreme Court decide in Plessy v. Ferguson?', a: 'Segregation was legal if facilities were "separate but equal"', w: ['School segregation was unconstitutional', 'Jim Crow laws had to end by 1900', 'Only the federal government could run schools'], sol: 'Plessy allowed segregation as long as the separate facilities were supposedly equal.', topic: 'plessy' },
                { q: 'According to the passage, were the separate facilities for Black people really equal?', a: 'No, they were always worse', w: ['Yes, they were exactly the same', 'Yes, they were usually better', 'The passage does not say'], sol: 'The passage says the facilities for Black people were always worse.', topic: 'separate but equal' },
            ] },
            { t: 'Brown v. Board', p: 'Linda Brown had to walk miles to a Black school although a white school stood close to her home. NAACP lawyer Thurgood Marshall argued her case, and in 1954 the Supreme Court ruled unanimously that separate schools are "inherently unequal" and violate the 14th Amendment. The decision overturned Plessy v. Ferguson and sparked the modern Civil Rights Movement.', qs: [
                { q: 'Which lawyer argued Linda Brown\'s case?', a: 'Thurgood Marshall', acc: ['Thurgood Marshall', 'Marshall'], sol: 'Thurgood Marshall argued Brown v. Board for the NAACP.', topic: 'marshall' },
                { q: 'What did the Court decide in 1954?', a: 'Separate schools are inherently unequal and unconstitutional', w: ['Schools could stay segregated if they were equal', 'Only Kansas had to desegregate', 'Buses, but not schools, must be desegregated'], sol: 'The unanimous ruling said school segregation violated the 14th Amendment.', topic: 'brown v board' },
            ] },
            { t: 'The Montgomery Bus Boycott', p: 'On December 1, 1955, Rosa Parks, a seamstress and NAACP member, refused to give up her bus seat to a white passenger in Montgomery, Alabama, and was arrested. Led by a 26-year-old minister, Martin Luther King Jr., Black residents stopped riding the buses for 381 days. In November 1956 the Supreme Court ruled that bus segregation was unconstitutional.', qs: [
                { q: 'How many days did the boycott last?', a: '381 days', acc: ['381 days', '381'], sol: 'The boycott lasted 381 days, until the Supreme Court ruled against bus segregation.', topic: 'bus boycott' },
                { q: 'Who led the boycott?', a: 'Martin Luther King Jr.', w: ['Rosa Parks', 'Thurgood Marshall', 'Malcolm X'], sol: 'King, a 26-year-old minister, led the Montgomery boycott.', topic: 'king' },
            ] },
            { t: 'Sit-Ins and Freedom Rides', p: 'In 1960 four Black college students sat down at a whites-only lunch counter at Woolworth\'s in Greensboro, North Carolina, and stayed until closing even though no one would serve them. Thousands of students copied them. In 1961 Freedom Riders rode buses through the South to test the desegregation of interstate travel. Mobs attacked them and firebombed a bus, but they kept riding.', qs: [
                { q: 'In which city did the sit-in movement begin?', a: 'Greensboro', acc: ['Greensboro', 'Greensboro, North Carolina', 'Greensboro North Carolina'], sol: 'The first sit-in was at a Woolworth\'s lunch counter in Greensboro, North Carolina.', topic: 'greensboro' },
                { q: 'What was the purpose of the Freedom Rides?', a: 'To test whether interstate bus travel was really desegregated', w: ['To register voters in Selma', 'To protest school segregation in Little Rock', 'To carry marchers to Washington'], sol: 'Interstate travel was supposed to be desegregated; the riders tested it.', topic: 'freedom rides' },
            ] },
            { t: 'Birmingham and the March', p: 'In 1963 marchers in Birmingham, Alabama, were met by Bull Connor\'s police with fire hoses and attack dogs. When adults were jailed, more than a thousand children marched and were arrested. The pictures shocked the nation. That August, 250,000 people gathered at the Lincoln Memorial in Washington, where Dr. King gave his "I Have a Dream" speech.', qs: [
                { q: 'What effect did the pictures from Birmingham have?', a: 'They shocked the nation', w: ['They made people lose interest in civil rights', 'They were never shown on television', 'They ended the March on Washington'], sol: 'The images of children being attacked shocked the nation and led President Kennedy to propose civil rights legislation.', topic: 'childrens crusade' },
                { q: 'About how many people gathered at the Lincoln Memorial?', a: '250,000', acc: ['250,000', '250000', 'a quarter of a million', '250 thousand'], sol: 'The March on Washington drew over 250,000 people.', topic: 'march on washington' },
            ] },
            { t: 'Selma and the Vote', p: 'In Selma, Alabama, only 2 percent of eligible Black voters were registered because of unfair tests and intimidation. On March 7, 1965, 600 marchers heading for Montgomery were attacked by state troopers at the Edmund Pettus Bridge, a day remembered as Bloody Sunday. Two weeks later, protected by federal troops, 25,000 people finished the march, and Congress passed the Voting Rights Act.', qs: [
                { q: 'At which bridge were the marchers attacked?', a: 'Edmund Pettus Bridge', acc: ['Edmund Pettus Bridge', 'the Edmund Pettus Bridge', 'Pettus Bridge', 'Edmund Pettus'], sol: 'Bloody Sunday happened at the Edmund Pettus Bridge in Selma.', topic: 'pettus bridge' },
                { q: 'Which law followed the Selma march?', a: 'The Voting Rights Act', w: ['The Civil Rights Act of 1964', 'The Fair Housing Act', 'Brown v. Board of Education'], sol: 'Bloody Sunday pushed Congress to pass the Voting Rights Act of 1965.', topic: 'voting rights act' },
            ] },
        ],
        open: [
            { q: 'Explain what "separate but equal" meant, and why the Supreme Court rejected it in Brown v. Board of Education.', sample: 'Plessy v. Ferguson said segregation was legal if facilities for each race were equal, but Black facilities were always worse. In Brown v. Board (1954) the Court ruled that separate schools are inherently unequal and violate the 14th Amendment.', check: ['Explains the Plessy rule', 'Says Brown found separate schools inherently unequal', 'Complete sentences'], topic: 'separate but equal' },
            { q: 'Why did the Montgomery Bus Boycott succeed? Give two reasons.', sample: 'African Americans were 70% of the riders, so the bus company lost money when they walked and carpooled for 381 days. The community stayed united under Dr. King, and in 1956 the Supreme Court ruled bus segregation unconstitutional.', check: ['Mentions economic pressure on the bus company', 'Mentions unity, nonviolence, King\'s leadership or the Supreme Court ruling', 'Complete sentences'], topic: 'bus boycott' },
            { q: 'Describe two ideas of Dr. King\'s nonviolent resistance, and explain why nonviolence helped the movement win support.', sample: 'King taught people to love their enemies and to accept suffering without fighting back, attacking injustice rather than people. When TV showed peaceful protesters being attacked, the movement held the moral high ground and many white Americans came to support it.', check: ['Two correct ideas (love enemies, accept suffering, attack injustice not people, moral persuasion)', 'Explains moral high ground or TV coverage winning support', 'Complete sentences'], topic: 'nonviolence' },
            { q: 'Compare Dr. King\'s approach with that of Malcolm X or the Black Power movement.', sample: 'King believed in nonviolent resistance and moral persuasion. Malcolm X called for self-defense "by any means necessary," and Black Power stressed racial pride, economic power and self-defense, with the Black Panthers formed to protect communities.', check: ['Describes King\'s nonviolence correctly', 'Describes Malcolm X or Black Power correctly', 'Complete sentences'], topic: 'black power' },
            { q: 'How did television coverage of Birmingham and Selma lead to new laws?', sample: 'In Birmingham, TV showed children attacked with fire hoses and dogs, which shocked the nation and led President Kennedy to propose the Civil Rights Act. Pictures of Bloody Sunday in Selma horrified Americans and pushed Congress to pass the Voting Rights Act.', check: ['Links Birmingham to the Civil Rights Act', 'Links Selma or Bloody Sunday to the Voting Rights Act', 'Complete sentences'], topic: 'bloody-sunday-date' },
            { q: 'What did the Civil Rights Act of 1964 and the Voting Rights Act of 1965 each do?', sample: 'The Civil Rights Act banned discrimination in public places such as restaurants and hotels and in employment. The Voting Rights Act banned literacy tests and sent federal oversight to places that kept Black citizens from registering, so Black voter registration rose dramatically.', check: ['Correct detail for the Civil Rights Act', 'Correct detail for the Voting Rights Act', 'Complete sentences'], topic: 'civil rights act' },
            { q: 'The chapter says the movement won major legal victories but economic inequality remained. Explain what this means.', sample: 'New laws ended legal segregation and protected voting rights, but many Black Americans still lived in poverty and faced police brutality. Frustration over these problems led to riots in Watts in 1965 and Detroit in 1967.', check: ['Names a legal victory', 'Explains that poverty or police brutality continued (riots)', 'Complete sentences'], topic: 'riots' },
        ],
    };

    HW.register(historyBank(D));
})();
