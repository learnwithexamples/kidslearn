/* Homework: Past Tense — grammar/verb-tenses/past-tense.html
   Simple past: regular -ed (with spelling rules) and irregular verbs; was/were; past continuous
   (was/were + verb-ing); past perfect (had + past participle); time words. */
(function () {
    'use strict';

    // ── Verb table (shared by the three tense banks) ─────────────────────────
    // [base, object/complement, irregular past, irregular past participle]; regular verbs have no 3rd/4th entry.
    const RAW = [
        ['walk', 'to school'], ['play', 'soccer'], ['talk', 'to Grandma'], ['watch', 'a movie'], ['wash', 'the dishes'], ['study', 'for the test'], ['cry', 'at sad movies'], ['love', 'this song'],
        ['bake', 'cookies'], ['stop', 'at the corner'], ['plan', 'a party'], ['enjoy', 'the music'], ['fix', 'the bike'], ['jump', 'over the rope'], ['paint', 'the fence'], ['clean', 'the kitchen'],
        ['cook', 'dinner'], ['help', 'Dad'], ['climb', 'the tree'], ['hop', 'on one foot'], ['smile', 'at the baby'], ['dance', 'in the kitchen'], ['carry', 'the boxes'], ['hurry', 'to the bus'],
        ['miss', 'the bus'], ['brush', 'the dog'], ['visit', 'Grandma'], ['finish', 'the puzzle'], ['wait', 'for the bus'], ['laugh', 'at the joke'], ['shop', 'for shoes'], ['skip', 'down the hall'],
        ['try', 'a new recipe'], ['worry', 'about the test'], ['listen', 'to music'], ['open', 'the window'], ['push', 'the cart'], ['pack', 'a lunch'], ['practice', 'the piano'], ['water', 'the plants'],
        ['go', 'to the park', 'went', 'gone'], ['eat', 'breakfast', 'ate', 'eaten'], ['see', 'a movie', 'saw', 'seen'], ['come', 'to visit', 'came', 'come'], ['take', 'the bus', 'took', 'taken'], ['get', 'a new bike', 'got', 'gotten'],
        ['make', 'cookies', 'made', 'made'], ['have', 'fun', 'had', 'had'], ['do', 'the dishes', 'did', 'done'], ['say', 'hello', 'said', 'said'], ['run', 'a mile', 'ran', 'run'], ['swim', 'in the lake', 'swam', 'swum'],
        ['write', 'a letter', 'wrote', 'written'], ['sing', 'a song', 'sang', 'sung'], ['drink', 'milk', 'drank', 'drunk'], ['fly', 'a kite', 'flew', 'flown'], ['give', 'a gift', 'gave', 'given'], ['break', 'the vase', 'broke', 'broken'],
        ['bring', 'a snack', 'brought', 'brought'], ['buy', 'a ticket', 'bought', 'bought'], ['catch', 'the ball', 'caught', 'caught'], ['teach', 'math', 'taught', 'taught'], ['think', 'about the game', 'thought', 'thought'], ['sleep', 'late', 'slept', 'slept'],
        ['leave', 'early', 'left', 'left'], ['meet', 'a friend', 'met', 'met'], ['sit', 'by the window', 'sat', 'sat'], ['find', 'a coin', 'found', 'found'], ['build', 'a fort', 'built', 'built'], ['drive', 'to work', 'drove', 'driven'],
        ['speak', 'Spanish', 'spoke', 'spoken'], ['begin', 'the race', 'began', 'begun'], ['choose', 'a book', 'chose', 'chosen'], ['fall', 'off the bike', 'fell', 'fallen'], ['forget', 'the keys', 'forgot', 'forgotten'], ['pay', 'for lunch', 'paid', 'paid'],
        ['read', 'a book', 'read', 'read'], ['tell', 'a story', 'told', 'told'], ['feel', 'happy', 'felt', 'felt'], ['sell', 'lemonade', 'sold', 'sold'], ['throw', 'the ball', 'threw', 'thrown'], ['wear', 'a hat', 'wore', 'worn'],
        ['ride', 'a horse', 'rode', 'ridden'], ['grow', 'tomatoes', 'grew', 'grown'], ['draw', 'a map', 'drew', 'drawn'], ['hide', 'the present', 'hid', 'hidden'], ['win', 'the game', 'won', 'won'], ['lose', 'the keys', 'lost', 'lost'],
    ];
    const DOUBLE = new Set(['stop', 'plan', 'hop', 'shop', 'skip', 'run', 'swim', 'sit', 'get', 'begin', 'forget', 'win']);
    const V = x => /[aeiou]/.test(x);
    const sForm = b => b === 'have' ? 'has' : /(s|x|z|ch|sh|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's';
    const sRule = b => b === 'have' ? 'have is irregular: has' : /(s|x|z|ch|sh|o)$/.test(b) ? `${b} ends in ${b.slice(-2).match(/ch|sh/) ? b.slice(-2) : b.slice(-1)}, so add -es` : /[^aeiou]y$/.test(b) ? 'consonant + y: change y to i and add -es' : /[aeiou]y$/.test(b) ? 'vowel + y: just add -s' : 'most verbs just add -s';
    const ingForm = b => /ie$/.test(b) ? b.slice(0, -2) + 'ying' : /[^e]e$/.test(b) ? b.slice(0, -1) + 'ing' : DOUBLE.has(b) ? b + b.slice(-1) + 'ing' : b + 'ing';
    const ingRule = b => /ie$/.test(b) ? 'ie changes to y before -ing' : /[^e]e$/.test(b) ? 'drop the silent e, then add -ing' : DOUBLE.has(b) ? 'short vowel + one consonant: double the consonant, then add -ing' : 'just add -ing';
    const edForm = b => /e$/.test(b) ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : DOUBLE.has(b) ? b + b.slice(-1) + 'ed' : b + 'ed';
    const edRule = b => /e$/.test(b) ? 'ends in e: just add -d' : /[^aeiou]y$/.test(b) ? 'consonant + y: change y to i and add -ed' : /[aeiou]y$/.test(b) ? 'vowel + y: just add -ed' : DOUBLE.has(b) ? 'short vowel + one consonant: double the consonant, then add -ed' : 'regular verb: add -ed';
    const VERBS = RAW.map(([base, obj, past, pp]) => ({ base, obj, s: sForm(base), ing: ingForm(base), past: past || edForm(base), pp: pp || edForm(base), reg: !past }));
    const REG = VERBS.filter(v => v.reg), IRR = VERBS.filter(v => !v.reg);
    void V;

    // Subjects: [text, singular?, person] — person 1 = I, 2 = you, 3 = he/she/it/they
    const SUBJ = [['I', true, 1], ['You', false, 2], ['We', false, 3], ['They', false, 3], ['He', true, 3], ['She', true, 3], ['Maya', true, 3], ['Omar', true, 3], ['My brother', true, 3], ['The twins', false, 3], ['Our teacher', true, 3], ['The children', false, 3], ['Grandpa', true, 3], ['The students', false, 3], ['My cousins', false, 3], ['Elena', true, 3]];
    const be = (s, tense) => tense === 'past' ? (s[1] && s[2] !== 2 ? 'was' : 'were') : s[2] === 1 ? 'am' : s[1] ? 'is' : 'are';
    const have = s => (s[1] && s[2] === 3 ? 'has' : 'have');
    const third = s => s[1] && s[2] === 3;   // takes the -s form in the simple present
    const mid = s => (/^(The|My|Our) /.test(s[0]) ? s[0].charAt(0).toLowerCase() + s[0].slice(1) : s[0]);   // subject in mid-sentence (names keep their capital)

    const S = HW.cap;
    const NO_PROG = new Set(['love', 'feel', 'have']);
    const PROG_VERBS = VERBS.filter(x => !NO_PROG.has(x.base));
    const TENSES = ['Simple past', 'Past continuous', 'Past perfect'];
    const TIME = ['yesterday', 'last week', 'two hours ago', 'last summer', 'last night', 'a minute ago', 'on Monday', 'in 2019', 'last Saturday', 'this morning'];
    const ADJ = ['happy', 'tired', 'late', 'excited', 'hungry', 'nervous', 'ready', 'proud', 'sleepy', 'busy'];
    const AT = ['at 8 PM last night', 'at noon yesterday', 'at this time last week', 'all afternoon yesterday', 'at seven this morning'];
    const WHEN = ['when the phone rang', 'when the lights went out', 'when Mom came home', 'when it started to rain', 'when the bell rang'];
    const BEFORE = ['before dinner started', 'before the movie began', 'before the bus arrived', 'before the storm hit', 'before the guests came'];
    const BY = ['By the time dinner started', 'By the time the movie began', 'By the time the bus arrived', 'By the time we got home', 'By the time the bell rang'];
    const REAL = new Set(['planed', 'hoped', 'taped', 'payed', 'seed', 'singed', 'hided', 'lead', 'red', 'fed', 'bred', 'wed']);

    const pickV = (rng, list = VERBS) => rng.pick(list);
    const pickS = rng => rng.pick(SUBJ);
    const simple = (s, v) => `${s[0]} ${v.past} ${v.obj}`;
    const cont = (s, v) => `${s[0]} ${be(s, 'past')} ${v.ing} ${v.obj}`;
    const perf = (s, v) => `${s[0]} had ${v.pp} ${v.obj}`;
    const sentenceOf = (rng, tense) => {
        const v = pickV(rng, PROG_VERBS), s = pickS(rng);
        if (tense === 'Simple past') { const t = rng.pick(TIME); return { s: `${simple(s, v)} ${t}.`, clue: t }; }
        if (tense === 'Past continuous') { const t = rng.pick([...AT, ...WHEN]); return { s: `${cont(s, v)} ${t}.`, clue: t }; }
        const t = rng.pick(BEFORE); return { s: `${perf(s, v)} ${t}.`, clue: t };
    };
    const FORM = { 'Simple past': 'the past form of the verb (-ed, or an irregular form)', 'Past continuous': 'was/were + verb-ing', 'Past perfect': 'had + past participle' };
    const USE = { 'Simple past': 'a finished action in the past', 'Past continuous': 'an action that was in progress at a past moment', 'Past perfect': 'an action that happened before another past action' };
    // Wrong past forms that are not real words
    const wrongPast = v => {
        const b = v.base, out = [];
        if (v.reg) { out.push(b + 'ed', b + 'd', b + b.slice(-1) + 'ed', /y$/.test(b) ? b.slice(0, -1) + 'ied' : b + 'ied'); }
        else { out.push(edForm(b), b + 'ed'); if (v.pp !== v.past) out.push(v.pp); }
        return [...new Set(out)].filter(x => x !== v.past && !REAL.has(x) && !VERBS.some(w => w.past === x || w.pp === x || w.base === x || w.s === x));
    };
    // Two past events: [past perfect clause (happened first), the same event in the simple past, the later event]
    const ORDER = [
        ['the movie had started', 'the movie started', 'we arrived'], ['the train had left', 'the train left', 'Lucas reached the station'], ['the cookies had burned', 'the cookies burned', 'Grandma smelled smoke'],
        ['the rain had stopped', 'the rain stopped', 'the game began'], ['the dog had eaten the cake', 'the dog ate the cake', 'we noticed the empty plate'], ['Maya had finished her homework', 'Maya finished her homework', 'her friends called'],
        ['the store had closed', 'the store closed', 'we got there'], ['the snow had melted', 'the snow melted', 'the buses started running again'], ['the puppy had hidden the shoe', 'the puppy hid the shoe', 'Priya looked for it'],
        ['the band had played two songs', 'the band played two songs', 'the lights came on'], ['Omar had read the book', 'Omar read the book', 'the movie came out'], ['the baby had fallen asleep', 'the baby fell asleep', 'the visitors arrived'],
        ['the river had flooded', 'the river flooded', 'the rescue boats arrived'], ['the class had learned the song', 'the class learned the song', 'the concert started'], ['we had packed the car', 'we packed the car', 'Dad woke up'],
        ['the bell had rung', 'the bell rang', 'Theo ran into the classroom'], ['Grandpa had planted the seeds', 'Grandpa planted the seeds', 'the first rain fell'], ['the team had won three games', 'the team won three games', 'the season ended'],
        ['Elena had written the letter', 'Elena wrote the letter', 'the mail carrier came'], ['the ice cream had melted', 'the ice cream melted', 'we found the spoons'],
    ];
    const orderItem = rng => { const [perfect, first, later] = rng.pick(ORDER); return { perfect, first, later }; };

    HW.register({
        id: 'grammar/past-tense',
        subject: 'Grammar', icon: '⏪', title: 'Past Tense',
        page: 'grammar/verb-tenses/past-tense.html',
        color: '#9c36b5',
        reminder: 'Regular verbs add -ed (walked, played, studied, stopped). Irregular verbs change form (went, ate, saw). Past continuous: was/were + verb-ing. Past perfect: had + past participle.',
        practice: [
            {
                id: 'regular', name: 'Regular verbs: add -ed', level: 1,
                directions: 'Write the simple past of the regular verb. Watch the spelling rule.',
                gen(rng) {
                    const v = pickV(rng, REG), s = pickS(rng), t = rng.pick(TIME);
                    return { q: rng.bool(0.3) ? `${v.base} → ${HW.blank}` : `${S(t)}, ${mid(s)} ${HW.blank} (${v.base}) ${v.obj}.`, topic: v.base, ans: HW.text(v.past), sol: `${v.base} → ${v.past}: ${edRule(v.base)}.` };
                },
            },
            {
                id: 'irregular', name: 'Irregular verbs', level: 1,
                directions: 'Write the simple past of the irregular verb.',
                gen(rng) {
                    const v = pickV(rng, IRR), s = pickS(rng), t = rng.pick(TIME);
                    return { q: rng.bool(0.3) ? `${v.base} → ${HW.blank}` : `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${t}.`, topic: v.base, ans: HW.text(v.past), sol: `${v.base} → ${v.past}: an irregular verb${v.past === v.base ? ' (same spelling, different sound)' : ' — no -ed'}.` };
                },
            },
            {
                id: 'was-were', name: 'Was or were?', level: 1,
                directions: 'Choose was or were.',
                gen(rng) {
                    const s = pickS(rng), a = rng.pick(ADJ), t = rng.pick(['at the party', 'after the game', 'this morning', 'on the trip', 'before the test', 'last night']);
                    const b = be(s, 'past');
                    return { q: `${s[0]} ${HW.blank} ${a} ${t}.`, topic: s[0], ans: HW.choice2(b, ['was', 'were']), sol: b === 'was' ? `Use was for I, he, she, it (${s[0]}).` : `Use were for you, we, they (${s[0]}).` };
                },
            },
            {
                id: 'spelling', name: 'Which past spelling is correct?', level: 1,
                directions: 'Choose the correctly spelled past form.',
                gen(rng) {
                    for (;;) {
                        const v = pickV(rng, REG), wrong = wrongPast(v).slice(0, 2);
                        if (wrong.length < 2) continue;
                        return { q: `Yesterday I ${HW.blank} (${v.base}) ${v.obj}.`, topic: v.base, ans: HW.mc(rng, v.past, wrong, { inline: true }), sol: `${edRule(v.base)}: ${v.past}.` };
                    }
                },
            },
            {
                id: 'which-tense', name: 'Name the tense', level: 2,
                directions: 'Is the sentence in the simple past, past continuous or past perfect?',
                gen(rng) {
                    const tense = rng.pick(TENSES);
                    const { s, clue } = sentenceOf(rng, tense);
                    return { q: s, topic: s.split(' ').slice(0, 3).join(' '), ans: HW.mc(rng, tense, TENSES, { keepOrder: true }), sol: `${S(FORM[tense])} shows ${USE[tense]}${tense === 'Simple past' ? ` ("${clue}")` : ''}.` };
                },
            },
            {
                id: 'fill', name: 'Write the past form', level: 2,
                directions: 'Fill the blank with the past tense form of the verb. The hint in parentheses tells you which past tense when it is not the simple past.',
                gen(rng) {
                    const tense = rng.pick(['Simple past', 'Simple past', 'Past continuous', 'Past perfect']);
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    if (tense === 'Simple past') { const t = rng.pick(TIME); return { q: `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${t}.`, topic: v.base, ans: HW.text(v.past), sol: `"${t}" tells us it is finished: ${v.base} → ${v.past}${v.reg ? ` (${edRule(v.base)})` : ' (irregular)'}.` }; }
                    if (tense === 'Past continuous') { const t = rng.pick([...AT, ...WHEN]), b = be(s, 'past'); return { q: `${s[0]} ${HW.blank} (${v.base}, past continuous) ${v.obj} ${t}.`, topic: v.base, ans: HW.text(`${b} ${v.ing}`), sol: `An action in progress ${t}: ${b} + ${v.ing}.` }; }
                    const t = rng.pick(BEFORE);
                    return { q: `${s[0]} ${HW.blank} (${v.base}, past perfect) ${v.obj} ${t}.`, topic: v.base, ans: HW.text(`had ${v.pp}`, [`had ${v.pp}`, `'d ${v.pp}`]), sol: `It happened before another past action, so: had + ${v.pp}.` };
                },
            },
            {
                id: 'conjugate', name: 'Conjugation table', level: 2,
                directions: 'Write the three past forms for the subject and verb, in this order: simple past, past continuous, past perfect. Separate them with commas.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    const forms = [v.past, `${be(s, 'past')} ${v.ing}`, `had ${v.pp}`];
                    return { q: `<b>${s[0]}</b> + <b>${v.base}</b>`, topic: v.base, ans: HW.seq(forms), sol: `${s[0]} ${forms[0]} / ${s[0]} ${forms[1]} / ${s[0]} ${forms[2]}${v.reg ? '' : ` (irregular: ${v.base}, ${v.past}, ${v.pp})`}.` };
                },
            },
            {
                id: 'rewrite', name: 'Rewrite in the past', level: 2,
                directions: 'Rewrite the sentence in the past tense. Change only the verb.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    if (rng.bool(0.7)) {
                        const pres = `${s[0]} ${third(s) ? v.s : v.base} ${v.obj}.`;
                        return { q: `<i>${pres}</i>`, topic: v.base, ans: HW.rewrite(`${simple(s, v)}.`), sol: `${third(s) ? v.s : v.base} → ${v.past}${v.reg ? ` (${edRule(v.base)})` : ' (irregular)'}.` };
                    }
                    const pres = `${s[0]} ${be(s, 'present')} ${v.ing} ${v.obj}.`;
                    return { q: `<i>${pres}</i>`, topic: v.base, ans: HW.rewrite(`${cont(s, v)}.`), sol: `${be(s, 'present')} → ${be(s, 'past')}; the -ing form stays the same.` };
                },
            },
            {
                id: 'which-correct', name: 'Which sentence is correct?', level: 2,
                directions: 'Choose the sentence whose verb is correct.',
                gen(rng) {
                    for (;;) {
                        const v = pickV(rng), s = pickS(rng), t = rng.pick(TIME);
                        if (rng.bool(0.25)) {
                            const b = be(s, 'past'), wb = b === 'was' ? 'were' : 'was', a = rng.pick(ADJ);
                            return { q: 'Past of "be":', topic: s[0], ans: HW.mc(rng, `${s[0]} ${b} ${a} ${t}.`, [`${s[0]} ${wb} ${a} ${t}.`, `${s[0]} ${s[1] && s[2] === 3 ? 'is' : 'are'} ${a} ${t}.`], { exact: true }), sol: `"${t}" needs the past, and ${s[0]} takes ${b}.` };
                        }
                        const wrong = wrongPast(v).slice(0, 2);
                        if (wrong.length < 2) continue;
                        return { q: 'Simple past:', topic: v.base, ans: HW.mc(rng, `${simple(s, v)} ${t}.`, wrong.map(w => `${s[0]} ${w} ${v.obj} ${t}.`), { exact: true }), sol: `${v.base} → ${v.past}${v.reg ? ` (${edRule(v.base)})` : ' — irregular, so no -ed'}.` };
                    }
                },
            },
            {
                id: 'fix', name: 'Fix the verb', level: 3,
                directions: 'The verb is wrong. Rewrite the sentence correctly.',
                gen(rng) {
                    for (;;) {
                        const v = pickV(rng, PROG_VERBS), s = pickS(rng), t = rng.pick(TIME);
                        const kind = rng.pick(['past', 'past', 'be', 'cont', 'perf']);
                        if (kind === 'past') { const w = wrongPast(v)[0]; if (!w) continue; return { q: `<i>${s[0]} ${w} ${v.obj} ${t}.</i>`, topic: v.base, ans: HW.rewrite(`${simple(s, v)} ${t}.`), sol: `${v.base} → ${v.past}${v.reg ? ` (${edRule(v.base)})` : ' (irregular)'}.` }; }
                        if (kind === 'be') { const b = be(s, 'past'), wb = b === 'was' ? 'were' : 'was', a = rng.pick(ADJ); return { q: `<i>${s[0]} ${wb} ${a} ${t}.</i>`, topic: s[0], ans: HW.rewrite(`${s[0]} ${b} ${a} ${t}.`), sol: `${s[0]} takes ${b}, not ${wb}.` }; }
                        if (kind === 'cont') { const b = be(s, 'past'), wb = b === 'was' ? 'were' : 'was', w = rng.pick(WHEN); return { q: `<i>${s[0]} ${wb} ${v.ing} ${v.obj} ${w}.</i>`, topic: v.base, ans: HW.rewrite(`${cont(s, v)} ${w}.`), sol: `Past continuous: ${s[0]} takes ${b} + ${v.ing}.` }; }
                        const bf = rng.pick(BEFORE), w = v.pp !== v.past ? v.past : v.base;
                        return { q: `<i>${s[0]} had ${w} ${v.obj} ${bf}.</i>`, topic: v.base, ans: HW.rewrite(`${perf(s, v)} ${bf}.`), sol: `Had needs the past participle: ${v.pp}.` };
                    }
                },
            },
            {
                id: 'order', name: 'Which happened first?', level: 3,
                directions: 'The past perfect (had + past participle) shows the action that happened first. Choose the action that happened first.',
                gen(rng) {
                    const { perfect, first, later } = orderItem(rng);
                    const q = rng.bool() ? `${S(later)} after ${perfect}.` : `${S(perfect)} before ${later}.`;
                    return { q: `<i>${q}</i>`, topic: first, ans: HW.mc(rng, S(first), [S(later)]), sol: `"${perfect}" uses had + past participle, so it happened before "${later}".` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one sentence in the past tense named, using the verb given and a past time word (yesterday, last week, ago …).',
                gen(rng) {
                    const tense = rng.pick(TENSES), v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    const sample = tense === 'Simple past' ? `${simple(s, v)} yesterday.` : tense === 'Past continuous' ? `${cont(s, v)} at 8 PM last night.` : `${perf(s, v)} before dinner.`;
                    return { q: `${tense} with <b>${v.base}</b>`, topic: [v.base, tense], ans: HW.open(sample, [`Uses ${FORM[tense]}`, 'Has a past time word or clause', 'Capital letter and end mark'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['regular', 4], ['irregular', 5], ['was-were', 4], ['spelling', 3], ['which-tense', 5], ['fill', 7], ['conjugate', 4], ['rewrite', 4], ['which-correct', 4], ['fix', 4], ['order', 3], ['write', 3]],
    });
})();
