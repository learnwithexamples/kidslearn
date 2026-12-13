/* Homework: Future Tense — grammar/verb-tenses/future-tense.html
   will + base verb; be going to + base verb; present continuous and simple present for the future;
   future continuous (will be + verb-ing); future perfect (will have + past participle); contractions; time words. */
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
    const FUT = ['tomorrow', 'next week', 'tonight', 'soon', 'later', 'this weekend', 'in two hours', 'next summer', 'on Friday', 'next month'];
    const PAST = ['yesterday', 'last week', 'two hours ago', 'last night', 'in 2015', 'last summer'];
    const THIS_TIME = ['This time tomorrow', 'At 8 PM tonight', 'At noon tomorrow', 'This time next week', 'At this time on Saturday'];
    const BY = ['By next Friday', 'By tomorrow night', 'By the end of the year', 'By six o\'clock', 'By next summer', 'By the time you arrive'];
    const SHORT = { I: "I'll", You: "You'll", We: "We'll", They: "They'll", He: "He'll", She: "She'll", It: "It'll" };
    const PRON = Object.keys(SHORT);

    const pickV = (rng, list = VERBS) => rng.pick(list);
    const pickS = rng => rng.pick(SUBJ);
    const will = (s, v) => `${s[0]} will ${v.base} ${v.obj}`;
    const goingTo = (s, v) => `${s[0]} ${be(s, 'present')} going to ${v.base} ${v.obj}`;
    const futCont = (s, v) => `${s[0]} will be ${v.ing} ${v.obj}`;
    const futPerf = (s, v) => `${s[0]} will have ${v.pp} ${v.obj}`;
    const shortBe = s => (s[0] === 'I' ? "'m" : be(s, 'present') === 'is' ? "'s" : "'re");

    // Contexts that call for "will" or for "be going to" (subject slot {S}, be slot {be})
    const WILL_CTX = [
        ["I'm thirsty. I {blank} get some water.", 'spontaneous decision'], ['The phone is ringing. I {blank} answer it.', 'spontaneous decision'], ["That bag looks heavy. I {blank} carry it for you.", 'offer'],
        ['Don\'t worry, I {blank} help you with your homework.', 'promise'], ['I promise I {blank} call you tonight.', 'promise'], ['I think it {blank} be sunny next week.', 'general prediction'],
        ['She {blank} be a great doctor someday.', 'general prediction'], ['We {blank} wait for you by the gate, I promise.', 'promise'], ['Oh no, I forgot my pencil. I {blank} borrow one.', 'spontaneous decision'],
        ['You look cold. I {blank} close the window.', 'offer'], ['Maybe we {blank} see dolphins on the trip.', 'general prediction'], ['Someone is at the door. I {blank} get it.', 'spontaneous decision'],
        ['I {blank} never forget this day.', 'promise'], ['Hold on, I {blank} find a bandage for you.', 'offer'],
        ['Your hands are full. We {blank} open the door for you.', 'offer'], ['I bet she {blank} love the surprise.', 'general prediction'], ['Hmm, which one? I {blank} take the blue one.', 'spontaneous decision'],
        ['Robots {blank} probably do more jobs in the future.', 'general prediction'], ['We {blank} always be friends, I promise.', 'promise'], ['The soup needs salt. I {blank} get some.', 'spontaneous decision'],
    ];
    const GOING_CTX = [
        ['Look at those dark clouds! It {blank} rain.', 'prediction based on evidence'], ['Watch out! You {blank} fall!', 'prediction based on evidence'], ['We already bought the tickets. We {blank} see the play on Friday.', 'plan already decided'],
        ['She has decided. She {blank} learn Spanish next year.', 'plan or intention'], ['Omar saved his money all year. He {blank} buy a bike.', 'plan already decided'], ['The baby is rubbing her eyes. She {blank} fall asleep.', 'prediction based on evidence'],
        ['They packed their bags last night. They {blank} travel to the coast.', 'plan already decided'], ['I have a plan: I {blank} study medicine.', 'plan or intention'], ['The score is 5–0 with a minute left. Our team {blank} win.', 'prediction based on evidence'],
        ['Maya signed up yesterday. She {blank} run in the race.', 'plan already decided'], ['Smell that smoke! The toast {blank} burn.', 'prediction based on evidence'], ['We talked it over and agreed. We {blank} adopt a puppy.', 'plan already decided'],
        ['The sky is turning dark gray. It {blank} storm.', 'prediction based on evidence'], ['He bought paint on Saturday. He {blank} paint the fence.', 'plan or intention'],
        ['The ice on the pond is cracking! It {blank} break.', 'prediction based on evidence'], ['We rented the hall last month. We {blank} hold the party there.', 'plan already decided'], ['Look how tall that stack is! It {blank} tip over.', 'prediction based on evidence'],
        ['Elena has her ticket and her suitcase. She {blank} visit her aunt.', 'plan already decided'], ['The runner is way ahead of everyone. He {blank} win.', 'prediction based on evidence'], ['I signed up for lessons. I {blank} learn the guitar.', 'plan or intention'],
    ];
    const beFor = sentence => { const subj = sentence.split(/[.!]\s/).pop().split(' ')[0].replace(/^(Our team|It)$/, 'It'); return /^(I)$/.test(subj) ? 'am' : /^(You|We|They)$/.test(subj) ? 'are' : 'is'; };
    const FORMS = ['will + base verb', 'be going to + base verb', 'present continuous for the future', 'simple present for a schedule', 'future continuous (will be + verb-ing)', 'future perfect (will have + past participle)'];
    const SCHEDULE = ['The train leaves at 8:00 AM tomorrow.', 'The concert starts at 7:30 tonight.', 'School begins on Monday.', 'The store opens at 9:00 AM tomorrow.', 'Our flight departs at noon on Friday.', 'The museum closes at 5 PM today.', 'The bus arrives at 7:15 tomorrow.', 'The game starts at 3 PM on Saturday.'];
    const ARRANGE = ['I am meeting Sarah at 3 PM.', 'We are flying to Denver tomorrow.', 'She is having a party on Saturday.', 'They are visiting us next week.', 'Omar is seeing the dentist on Tuesday.', 'We are leaving for camp on Sunday.', 'Maya is playing in the recital tonight.', 'My cousins are coming over this weekend.'];

    HW.register({
        id: 'grammar/future-tense',
        subject: 'Grammar', icon: '⏩', title: 'Future Tense',
        page: 'grammar/verb-tenses/future-tense.html',
        color: '#c2255c',
        reminder: 'will + base verb (predictions, promises, quick decisions, offers) • be going to + base verb (plans, predictions with evidence) • will be + verb-ing (in progress in the future) • will have + past participle (finished before a future time)',
        practice: [
            {
                id: 'will', name: 'Will + base verb', level: 1,
                directions: 'Fill the blank with will and the verb.',
                gen(rng) {
                    const v = pickV(rng), s = pickS(rng), t = rng.pick(FUT);
                    return { q: `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${t}.`, topic: v.base, ans: HW.text(`will ${v.base}`, [`will ${v.base}`, `'ll ${v.base}`]), sol: `After will, the verb stays in its base form: will ${v.base} (never "will ${v.s}").` };
                },
            },
            {
                id: 'going-to', name: 'Be going to', level: 1,
                directions: 'Fill the blank with am/is/are + going to + the verb.',
                gen(rng) {
                    const v = pickV(rng), s = pickS(rng), t = rng.pick(FUT), b = be(s, 'present');
                    return { q: `${s[0]} ${HW.blank} (${v.base}) ${v.obj} ${t}. (be going to)`, topic: v.base, ans: HW.text(`${b} going to ${v.base}`, [`${b} going to ${v.base}`, `${shortBe(s)} going to ${v.base}`]), sol: `${s[0]} takes "${b}", then going to + base verb: ${b} going to ${v.base}.` };
                },
            },
            {
                id: 'contractions', name: 'Contractions', level: 1,
                directions: 'Rewrite the sentence using a contraction (I\'ll, she\'ll, won\'t …).',
                gen(rng) {
                    const v = pickV(rng), p = rng.pick(PRON), t = rng.pick(FUT);
                    if (rng.bool(0.3)) {
                        const subj = rng.pick([p, ...SUBJ.filter(s => s[2] === 3 && !PRON.includes(s[0])).map(s => s[0])]);
                        return { q: `<i>${subj} will not ${v.base} ${v.obj} ${t}.</i>`, topic: v.base, ans: HW.rewrite(`${subj} won't ${v.base} ${v.obj} ${t}.`), sol: 'will not → won\'t.' };
                    }
                    const obj = p === 'It' ? v.obj : v.obj;
                    return { q: `<i>${p} will ${v.base} ${obj} ${t}.</i>`, topic: v.base, ans: HW.rewrite(`${SHORT[p]} ${v.base} ${obj} ${t}.`), sol: `${p} will → ${SHORT[p]}; the apostrophe replaces "wi".` };
                },
            },
            {
                id: 'time-words', name: 'Future time words', level: 1,
                directions: 'Choose the time word that fits a future sentence.',
                gen(rng) {
                    const v = pickV(rng), s = pickS(rng), right = rng.pick(FUT), wrong = rng.sample(PAST, 2);
                    return { q: `${rng.bool() ? will(s, v) : goingTo(s, v)} ${HW.blank}.`, topic: right, ans: HW.mc(rng, right, wrong, { inline: true }), sol: `"${right}" points to the future; ${wrong.join(' and ')} point to the past.` };
                },
            },
            {
                id: 'which-form', name: 'Name the future form', level: 2,
                directions: 'Which way of talking about the future does the sentence use?',
                gen(rng) {
                    const k = rng.int(0, 5), v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    const q = [`${will(s, v)} ${rng.pick(FUT)}.`, `${goingTo(s, v)} ${rng.pick(FUT)}.`, rng.pick(ARRANGE), rng.pick(SCHEDULE), `${rng.pick(THIS_TIME)}, ${mid(s)} will be ${v.ing} ${v.obj}.`, `${rng.pick(BY)}, ${mid(s)} will have ${v.pp} ${v.obj}.`][k];
                    const why = ['will + base verb.', 'am/is/are + going to + base verb.', 'am/is/are + verb-ing with a future time: a definite arrangement.', 'A timetable or calendar event in the simple present.', 'will be + verb-ing: an action in progress at a future moment.', 'will have + past participle: finished before a future time.'][k];
                    return { q, topic: FORMS[k], ans: HW.mc(rng, FORMS[k], rng.sample(FORMS.filter((_, i) => i !== k), 3)), sol: why };
                },
            },
            {
                id: 'will-vs-going', name: 'Will or be going to?', level: 2,
                directions: 'Choose will or be going to. Think: quick decision, promise or offer (will) — or a plan already made, or a prediction from evidence (be going to)?',
                gen(rng) {
                    const useWill = rng.bool();
                    const [ctx, why] = rng.pick(useWill ? WILL_CTX : GOING_CTX);
                    const b = beFor(ctx.split('{blank}')[0].trim());
                    const right = useWill ? 'will' : `${b} going to`, wrong = useWill ? `${b} going to` : 'will';
                    return { q: ctx.replace('{blank}', HW.blank), topic: ctx, ans: HW.choice2(right, ['will', `${b} going to`]), sol: `${S(why)} → ${right}.` };
                },
            },
            {
                id: 'continuous', name: 'Future continuous', level: 2,
                directions: 'Fill the blank with the future continuous: will be + verb-ing.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng), t = rng.pick(THIS_TIME);
                    return { q: `${t}, ${mid(s)} ${HW.blank} (${v.base}) ${v.obj}.`, topic: v.base, ans: HW.text(`will be ${v.ing}`, [`will be ${v.ing}`, `'ll be ${v.ing}`]), sol: `An action in progress at a future moment: will be + ${v.ing}${ingRule(v.base) === 'just add -ing' ? '' : ` (${ingRule(v.base)})`}.` };
                },
            },
            {
                id: 'conjugate', name: 'Conjugation table', level: 2,
                directions: 'Write the three future forms for the subject and verb, in this order: simple future (will), future continuous, future perfect. Separate them with commas.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    const forms = [`will ${v.base}`, `will be ${v.ing}`, `will have ${v.pp}`];
                    return { q: `<b>${s[0]}</b> + <b>${v.base}</b>`, topic: v.base, ans: HW.seq(forms), sol: `${s[0]} ${forms[0]} / ${s[0]} ${forms[1]} / ${s[0]} ${forms[2]}${v.reg ? '' : ` (irregular past participle: ${v.pp})`}.` };
                },
            },
            {
                id: 'rewrite', name: 'Rewrite in the future', level: 2,
                directions: 'Rewrite the sentence in the future with will. Change only the verb.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    const past = rng.bool(0.4);
                    const from = past ? `${s[0]} ${v.past} ${v.obj} yesterday.` : `${s[0]} ${third(s) ? v.s : v.base} ${v.obj} every day.`;
                    const to = `${will(s, v)} ${past ? 'tomorrow' : 'every day'}.`;
                    return { q: `<i>${from}</i>${past ? ' (change yesterday to tomorrow)' : ''}`, topic: v.base, ans: HW.rewrite(to), sol: `will + base verb: will ${v.base}.` };
                },
            },
            {
                id: 'which-correct', name: 'Which sentence is correct?', level: 2,
                directions: 'Choose the sentence whose verb is correct.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng), t = rng.pick(FUT);
                    if (rng.bool()) return { q: 'Will:', topic: v.base, ans: HW.mc(rng, `${will(s, v)} ${t}.`, [`${s[0]} will ${v.s} ${v.obj} ${t}.`, `${s[0]} will ${v.ing} ${v.obj} ${t}.`], { exact: true }), sol: `After will the verb stays in the base form: will ${v.base}.` };
                    const b = be(s, 'present'), wb = rng.pick(['am', 'is', 'are'].filter(x => x !== b));
                    return { q: 'Be going to:', topic: v.base, ans: HW.mc(rng, `${goingTo(s, v)} ${t}.`, [`${s[0]} ${wb} going to ${v.base} ${v.obj} ${t}.`, `${s[0]} ${b} going to ${v.s} ${v.obj} ${t}.`], { exact: true }), sol: `${s[0]} takes "${b}", and going to is followed by the base verb ${v.base}.` };
                },
            },
            {
                id: 'perfect', name: 'Future perfect', level: 3,
                directions: 'Fill the blank with the future perfect: will have + past participle.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng), t = rng.pick(BY);
                    return { q: `${t}, ${mid(s)} ${HW.blank} (${v.base}) ${v.obj}.`, topic: v.base, ans: HW.text(`will have ${v.pp}`, [`will have ${v.pp}`, `'ll have ${v.pp}`]), sol: `Finished before a future time: will have + ${v.pp}${v.reg ? '' : ` (${v.base} → ${v.past} → ${v.pp})`}.` };
                },
            },
            {
                id: 'fix', name: 'Fix the verb', level: 3,
                directions: 'The verb is wrong. Rewrite the sentence correctly.',
                gen(rng) {
                    const v = pickV(rng, PROG_VERBS), s = pickS(rng), t = rng.pick(FUT);
                    const kind = rng.pick(['will', 'be', 'cont', 'perf']);
                    if (kind === 'will') { const w = rng.pick([v.s, v.ing, v.past].filter(x => x !== v.base)); return { q: `<i>${s[0]} will ${w} ${v.obj} ${t}.</i>`, topic: v.base, ans: HW.rewrite(`${will(s, v)} ${t}.`), sol: `After will use the base verb: will ${v.base}.` }; }
                    if (kind === 'be') { const b = be(s, 'present'), wb = rng.pick(['am', 'is', 'are'].filter(x => x !== b)); return { q: `<i>${s[0]} ${wb} going to ${v.base} ${v.obj} ${t}.</i>`, topic: v.base, ans: HW.rewrite(`${goingTo(s, v)} ${t}.`), sol: `${s[0]} takes "${b}", not "${wb}".` }; }
                    const low = mid(s);
                    if (kind === 'cont') { const tt = rng.pick(THIS_TIME); return { q: `<i>${tt}, ${low} will be ${v.base} ${v.obj}.</i>`, topic: v.base, ans: HW.rewrite(`${tt}, ${low} will be ${v.ing} ${v.obj}.`), sol: `Future continuous needs the -ing form: will be ${v.ing}.` }; }
                    const tt = rng.pick(BY), w = v.pp !== v.past ? v.past : v.base;
                    return { q: `<i>${tt}, ${low} will have ${w} ${v.obj}.</i>`, topic: v.base, ans: HW.rewrite(`${tt}, ${low} will have ${v.pp} ${v.obj}.`), sol: `Will have needs the past participle: ${v.pp}.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one future sentence using the form named and the verb given. Add a future time word (tomorrow, next week, soon …).',
                gen(rng) {
                    const k = rng.int(0, 3), v = pickV(rng, PROG_VERBS), s = pickS(rng);
                    const form = ['will', 'be going to', 'future continuous (will be + verb-ing)', 'future perfect (will have + past participle)'][k];
                    const sample = [`${will(s, v)} tomorrow.`, `${goingTo(s, v)} next week.`, `This time tomorrow, ${mid(s)} will be ${v.ing} ${v.obj}.`, `By Friday, ${mid(s)} will have ${v.pp} ${v.obj}.`][k];
                    return { q: `<b>${form}</b> with <b>${v.base}</b>`, topic: [v.base, form], ans: HW.open(sample, [`Uses ${form} correctly`, 'Has a future time word', 'Capital letter and end mark'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['will', 4], ['going-to', 4], ['contractions', 4], ['time-words', 3], ['which-form', 6], ['will-vs-going', 4], ['continuous', 4], ['conjugate', 4], ['rewrite', 4], ['which-correct', 3], ['perfect', 3], ['fix', 4], ['write', 3]],
    });
})();
