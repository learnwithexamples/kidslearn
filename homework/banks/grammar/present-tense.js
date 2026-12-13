/* Homework: Present Tense — grammar/verb-tenses/present-tense.html
   Simple present (-s/-es for he, she, it), present continuous (am/is/are + verb-ing),
   present perfect (have/has + past participle); spelling rules; time words; uses. */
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
    const NO_PROG = new Set(['love', 'feel', 'have']);           // state verbs we keep out of the continuous and perfect
    const NO_HABIT = new Set(['begin', 'break', 'forget', 'fall', 'lose', 'win', 'get', 'find', 'hide', 'say']);   // odd as a routine
    const HAB_VERBS = VERBS.filter(x => !NO_HABIT.has(x.base)), PROG_VERBS = VERBS.filter(x => !NO_PROG.has(x.base));
    const ANY_VERBS = VERBS.filter(x => !NO_PROG.has(x.base) && !NO_HABIT.has(x.base));
    const TENSES = ['Simple present', 'Present continuous', 'Present perfect'];
    const HABIT = ['every day', 'every morning', 'on Fridays', 'every weekend', 'once a week', 'after school'];
    const ADV = ['always', 'usually', 'often', 'sometimes', 'never', 'rarely'];
    const NOW = ['right now', 'at the moment', 'now'];
    const PERF_END = ['three times', 'many times', 'twice this week', 'since Monday', 'for an hour'];
    const PERF_MID = ['already', 'just', 'never'];
    const FACTS = ['Water boils at 100°C.', 'The Earth revolves around the sun.', 'Spiders have eight legs.', 'Ice melts in warm weather.', 'Bees make honey.', 'The sun rises in the east.', 'Cats meow and dogs bark.', 'Fish live in water.', 'Birds have feathers.', 'The moon orbits the Earth.', 'Plants need sunlight.', 'Snow falls in winter.'];
    const SCHEDULE = ['The train leaves at 8 AM tomorrow.', 'School starts next Monday.', 'The movie begins at 7 tonight.', 'The store opens at 9 tomorrow.', 'Our flight departs at noon on Friday.', 'The game starts at 3 PM on Saturday.', 'The museum closes at 5 today.', 'The concert begins at 8 tonight.', 'The bus arrives at 7:15 tomorrow morning.', 'The library opens at ten on Sunday.'];
    const REAL = new Set(['plays', 'says', 'pays', 'dos', 'gos', 'buys', 'flies', 'tries', 'cries', 'dries', 'lies', 'dies']);   // never offer as a wrong spelling

    const pickV = (rng, list = VERBS) => rng.pick(list);
    const pickS = (rng, third = null) => { for (;;) { const s = rng.pick(SUBJ); if (third === null || (s[1] && s[2] === 3) === third) return s; } };
    const simple = (s, v) => `${s[0]} ${third(s) ? v.s : v.base} ${v.obj}`;
    const cont = (s, v) => `${s[0]} ${be(s, 'present')} ${v.ing} ${v.obj}`;
    const perf = (s, v, mid = '') => `${s[0]} ${have(s)} ${mid ? mid + ' ' : ''}${v.pp} ${v.obj}`;
    // A sentence with its tense and the time clue that gives it away
    const sentenceOf = (rng, tense) => {
        const v = pickV(rng, tense === 'Simple present' ? HAB_VERBS : PROG_VERBS), s = pickS(rng);
        if (tense === 'Simple present') { const h = rng.pick(HABIT); return { s: `${simple(s, v)} ${h}.`, clue: h }; }
        if (tense === 'Present continuous') { const n = rng.pick(NOW); return rng.bool() ? { s: `${cont(s, v)} ${n}.`, clue: n } : { s: `Look! ${cont(s, v)}.`, clue: 'Look!' }; }
        if (rng.bool()) { const m = rng.pick(PERF_MID); return { s: `${perf(s, v, m)}.`, clue: m }; }
        const e = rng.pick(PERF_END); return { s: `${perf(s, v)} ${e}.`, clue: e };
    };
    const FORM = { 'Simple present': 'base verb (+ -s/-es for he, she, it)', 'Present continuous': 'am/is/are + verb-ing', 'Present perfect': 'have/has + past participle' };
    const USE = { 'Simple present': 'a habit, routine or fact', 'Present continuous': 'an action happening right now', 'Present perfect': 'a past action connected to now' };

    HW.register({
        id: 'grammar/present-tense',
        subject: 'Grammar', icon: '▶️', title: 'Present Tense',
        page: 'grammar/verb-tenses/present-tense.html',
        color: '#0b7285',
        reminder: 'Simple present: I walk / she walks (habits, facts). Present continuous: am/is/are + verb-ing (happening now). Present perfect: have/has + past participle (past connected to now).',
        practice: [
            {
                id: 's-form', name: 'Add -s or -es', level: 1,
                directions: 'Write the verb in the simple present for he, she or it.',
                gen(rng) {
                    const v = pickV(rng, HAB_VERBS), s = pickS(rng, true), h = rng.pick(HABIT);
                    return { q: `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${h}.`, topic: v.base, ans: HW.text(v.s), sol: `${S(v.base)} → ${v.s}: ${sRule(v.base)}.` };
                },
            },
            {
                id: 's-spelling', name: 'Which spelling is correct?', level: 1,
                directions: 'Choose the correct he/she/it form of the verb.',
                gen(rng) {
                    for (;;) {
                        const v = pickV(rng, HAB_VERBS.filter(x => x.base !== 'do' && x.base !== 'have'));
                        const b = v.base;
                        const cands = [b + 's', b + 'es', b + 'ies', /y$/.test(b) ? b.slice(0, -1) + 'ies' : b.slice(0, -1) + 'es'].filter(x => x !== v.s && !REAL.has(x));
                        const wrong = [...new Set(cands)].slice(0, 2);
                        if (wrong.length < 2) continue;
                        return { q: `She ${HW.blank} (${b}) ${v.obj}.`, topic: b, ans: HW.mc(rng, v.s, wrong, { inline: true }), sol: `${sRule(b)}: ${v.s}.` };
                    }
                },
            },
            {
                id: 'ing-form', name: 'Write the -ing form', level: 1,
                directions: 'Write the -ing form of the verb (for am/is/are + verb-ing).',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS);
                    const s = pickS(rng);
                    return { q: rng.bool() ? `${v.base} → ${HW.blank}` : `${s[0]} ${be(s, 'present')} ${HW.blank} (${v.base}) ${v.obj} right now.`, topic: v.base, ans: HW.text(v.ing), sol: `${S(v.base)} → ${v.ing}: ${ingRule(v.base)}.` };
                },
            },
            {
                id: 'time-words', name: 'Time words', level: 1,
                directions: 'Which present tense usually goes with this time word?',
                gen(rng) {
                    const tense = rng.pick(TENSES);
                    const word = rng.pick({ 'Simple present': [...HABIT, ...ADV.filter(a => a !== 'never'), 'every year', 'on Mondays', 'twice a week', 'each summer'], 'Present continuous': [...NOW, 'currently', 'today', 'this week', 'Look!', 'these days', 'this month', 'Listen!'], 'Present perfect': ['already', 'yet', 'just', 'ever', 'so far', 'since 2020', 'for five years', 'since childhood', 'for ten years', 'not yet', 'three times so far'] }[tense]);
                    return { q: `<b>${word}</b>`, topic: word, ans: HW.mc(rng, tense, TENSES, { keepOrder: true }), sol: `"${word}" points to ${USE[tense]} — the ${tense.toLowerCase()}.` };
                },
            },
            {
                id: 'which-tense', name: 'Name the tense', level: 2,
                directions: 'Is the sentence in the simple present, present continuous or present perfect?',
                gen(rng) {
                    const tense = rng.pick(TENSES);
                    const { s, clue } = sentenceOf(rng, tense);
                    return { q: s, topic: s.split(' ').slice(0, 3).join(' '), ans: HW.mc(rng, tense, TENSES, { keepOrder: true }), sol: `${FORM[tense]}, and "${clue}" shows ${USE[tense]}.` };
                },
            },
            {
                id: 'fill', name: 'Choose the right present form', level: 2,
                directions: 'Fill the blank with the correct present tense form of the verb in parentheses. Use the time clue to decide.',
                gen(rng) {
                    const tense = rng.pick(TENSES);
                    const v = pickV(rng, tense === 'Simple present' ? HAB_VERBS : PROG_VERBS), s = pickS(rng);
                    let q, ans, clue;
                    if (tense === 'Simple present') {
                        if (rng.bool()) { clue = rng.pick(HABIT); q = `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${clue}.`; }
                        else { clue = rng.pick(ADV); q = `${s[0]} ${clue} ${HW.blank} (${v.base}) ${v.obj}.`; }
                        ans = HW.text(third(s) ? v.s : v.base);
                    } else if (tense === 'Present continuous') {
                        clue = rng.pick([...NOW, 'Look!']);
                        q = clue === 'Look!' ? `Look! ${s[0]} ${HW.blank} (${v.base}) ${v.obj}.` : `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${clue}.`;
                        const b = be(s, 'present');
                        ans = HW.text(`${b} ${v.ing}`, [`${b} ${v.ing}`, `${s[0] === 'I' ? "'m" : b === 'is' ? "'s" : "'re"} ${v.ing}`]);
                    } else {
                        const h = have(s);
                        if (rng.bool()) { clue = rng.pick(PERF_MID); q = `${s[0]} ${HW.blank} (${clue} + ${v.base}) ${v.obj}.`; ans = HW.text(`${h} ${clue} ${v.pp}`, [`${h} ${clue} ${v.pp}`, `${s[0] === 'I' ? "'ve" : h === 'has' ? "'s" : "'ve"} ${clue} ${v.pp}`]); }
                        else { clue = rng.pick(PERF_END); q = `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${clue}.`; ans = HW.text(`${h} ${v.pp}`, [`${h} ${v.pp}`, `${s[0] === 'I' ? "'ve" : h === 'has' ? "'s" : "'ve"} ${v.pp}`]); }
                    }
                    return { q, topic: v.base, ans, sol: `"${clue}" calls for the ${tense.toLowerCase()}: ${FORM[tense]}.` };
                },
            },
            {
                id: 'conjugate', name: 'Conjugation table', level: 2,
                directions: 'Write the three present forms for the subject and verb, in this order: simple present, present continuous, present perfect. Separate them with commas.',
                gen(rng) {
                    const v = pickV(rng, ANY_VERBS), s = pickS(rng);
                    const forms = [third(s) ? v.s : v.base, `${be(s, 'present')} ${v.ing}`, `${have(s)} ${v.pp}`];
                    return { q: `<b>${s[0]}</b> + <b>${v.base}</b>`, topic: v.base, ans: HW.seq(forms), sol: `${s[0]} ${forms[0]} / ${s[0]} ${forms[1]} / ${s[0]} ${forms[2]}${v.reg ? '' : ` (${v.base} is irregular: past participle ${v.pp})`}.` };
                },
            },
            {
                id: 'participle', name: 'Past participles', level: 2,
                directions: 'Write the past participle to complete the present perfect.',
                gen(rng) {
                    const v = pickV(rng, IRR), s = pickS(rng);
                    return { q: `${s[0]} ${have(s)} ${rng.pick(['already', 'just', 'never'])} ${HW.blank} (${v.base}) ${v.obj}.`, topic: v.base, ans: HW.text(v.pp), sol: `${v.base} → ${v.past} → ${v.pp}; the present perfect uses have/has + past participle.` };
                },
            },
            {
                id: 'which-correct', name: 'Which sentence is correct?', level: 2,
                directions: 'Choose the sentence whose verb is correct.',
                gen(rng) {
                    const v = pickV(rng, ANY_VERBS), s = pickS(rng);
                    if (rng.bool()) {
                        const h = rng.pick(HABIT);
                        const right = `${simple(s, v)} ${h}.`;
                        const wrongVerb = third(s) ? v.base : v.s;
                        const wrong = [`${s[0]} ${wrongVerb} ${v.obj} ${h}.`, `${s[0]} ${v.ing} ${v.obj} ${h}.`];
                        return { q: 'Simple present:', topic: v.base, ans: HW.mc(rng, right, wrong, { exact: true }), sol: third(s) ? `He, she, it (and ${s[0]}) take the -s form: ${v.s}. A verb-ing needs am/is/are.` : `${s[0]} takes the base form ${v.base}; only he/she/it adds -s. A verb-ing needs am/is/are.` };
                    }
                    const n = rng.pick(NOW);
                    const right = `${cont(s, v)} ${n}.`;
                    const b = be(s, 'present'), wrongBe = rng.pick(['am', 'is', 'are'].filter(x => x !== b));
                    const wrong = [`${s[0]} ${wrongBe} ${v.ing} ${v.obj} ${n}.`, `${s[0]} ${b} ${v.base} ${v.obj} ${n}.`];
                    return { q: 'Present continuous:', topic: v.base, ans: HW.mc(rng, right, wrong, { exact: true }), sol: `${s[0]} goes with "${b}", and the continuous needs the -ing form: ${b} ${v.ing}.` };
                },
            },
            {
                id: 'fix', name: 'Fix the verb', level: 3,
                directions: 'The verb is wrong. Rewrite the sentence correctly.',
                gen(rng) {
                    const v = pickV(rng, ANY_VERBS), s = pickS(rng);
                    const kind = rng.pick(['s', 's', 'be', 'ing', 'perf']);
                    if (kind === 's') { const h = rng.pick(HABIT); return { q: `<i>${s[0]} ${third(s) ? v.base : v.s} ${v.obj} ${h}.</i>`, topic: v.base, ans: HW.rewrite(`${simple(s, v)} ${h}.`), sol: third(s) ? `${s[0]} is he/she/it, so the verb needs -s: ${v.s}.` : `${s[0]} is not he/she/it, so the verb has no -s: ${v.base}.` }; }
                    const n = rng.pick(NOW), b = be(s, 'present');
                    if (kind === 'be') { const wb = rng.pick(['am', 'is', 'are'].filter(x => x !== b)); return { q: `<i>${s[0]} ${wb} ${v.ing} ${v.obj} ${n}.</i>`, topic: v.base, ans: HW.rewrite(`${cont(s, v)} ${n}.`), sol: `${s[0]} goes with "${b}", not "${wb}".` }; }
                    if (kind === 'ing') return { q: `<i>${s[0]} ${b} ${v.base} ${v.obj} ${n}.</i>`, topic: v.base, ans: HW.rewrite(`${cont(s, v)} ${n}.`), sol: `After am/is/are the verb needs -ing: ${v.ing}.` };
                    const e = rng.pick(PERF_END);
                    return { q: `<i>${s[0]} ${have(s)} ${v.past === v.pp ? v.base : v.past} ${v.obj} ${e}.</i>`, topic: v.base, ans: HW.rewrite(`${perf(s, v)} ${e}.`), sol: `Have/has needs the past participle: ${v.pp}.` };
                },
            },
            {
                id: 'use', name: 'Why this tense?', level: 3,
                directions: 'What is the present tense doing in this sentence?',
                gen(rng) {
                    const kind = rng.pick(['habit', 'fact', 'now', 'schedule']);
                    const LABEL = { habit: 'A habit or routine', fact: 'A fact or general truth', now: 'An action happening right now', schedule: 'A scheduled future event' };
                    let q;
                    if (kind === 'habit') q = sentenceOf(rng, 'Simple present').s;
                    else if (kind === 'now') q = sentenceOf(rng, 'Present continuous').s;
                    else q = rng.pick(kind === 'fact' ? FACTS : SCHEDULE);
                    const why = { habit: 'The time words show it happens regularly.', fact: 'It is always true, so the simple present states a general truth.', now: 'Am/is/are + verb-ing describes what is happening at this moment.', schedule: 'The simple present can give a timetable or calendar time that has not happened yet.' };
                    return { q, topic: q, ans: HW.mc(rng, LABEL[kind], Object.values(LABEL), { keepOrder: true }), sol: why[kind] };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one sentence in the tense named, using the verb given. Include a time word that fits the tense.',
                gen(rng) {
                    const tense = rng.pick(TENSES);
                    const v = pickV(rng, ANY_VERBS);
                    const s = pickS(rng);
                    const sample = tense === 'Simple present' ? `${simple(s, v)} every day.` : tense === 'Present continuous' ? `${cont(s, v)} right now.` : `${perf(s, v, 'just')}.`;
                    return { q: `${tense} with <b>${v.base}</b>`, topic: [v.base, tense], ans: HW.open(sample, [`Uses ${FORM[tense]}`, `Includes a time word for ${USE[tense]}`, 'Capital letter and end mark'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['s-form', 5], ['s-spelling', 4], ['ing-form', 4], ['time-words', 3], ['which-tense', 5], ['fill', 8], ['conjugate', 4], ['participle', 3], ['which-correct', 4], ['fix', 4], ['use', 3], ['write', 3]],
    });
})();
