/* Homework: Verbs — grammar/parts-of-speech/verbs.html
   Action, linking and helping verbs; verb forms: base, present (-s), past, present participle (-ing),
   past participle; regular and irregular verbs. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const PLURALS = ['The twins', 'The students', 'My cousins', 'The players', 'We', 'They'];

    // [base, present (he/she), past, past participle, -ing, rule, things it fits]
    const RULE = {
        reg: 'A regular verb adds -ed for the past.', dbl: 'A short verb ending in one vowel + one consonant doubles the last letter before -ed.',
        e: 'A verb ending in -e just adds -d.', y: 'A verb ending in a consonant + y changes y to i and adds -ed.',
        irr: 'This verb is irregular: its past form changes in a special way.', same: 'This irregular verb stays the same in the past.',
    };
    const V = [
        ['walk', 'walks', 'walked', 'walked', 'walking', 'reg', ['to school', 'the dog', 'home']], ['jump', 'jumps', 'jumped', 'jumped', 'jumping', 'reg', ['over the puddle', 'rope', 'high']],
        ['play', 'plays', 'played', 'played', 'playing', 'reg', ['soccer', 'the piano', 'outside']], ['talk', 'talks', 'talked', 'talked', 'talking', 'reg', ['to Grandma', 'about the game', 'quietly']],
        ['cook', 'cooks', 'cooked', 'cooked', 'cooking', 'reg', ['dinner', 'rice', 'pancakes']], ['clean', 'cleans', 'cleaned', 'cleaned', 'cleaning', 'reg', ['the room', 'the car', 'the windows']],
        ['laugh', 'laughs', 'laughed', 'laughed', 'laughing', 'reg', ['at the joke', 'loudly', 'with friends']], ['paint', 'paints', 'painted', 'painted', 'painting', 'reg', ['a picture', 'the fence', 'the door']],
        ['climb', 'climbs', 'climbed', 'climbed', 'climbing', 'reg', ['the tree', 'the ladder', 'the hill']], ['wash', 'washes', 'washed', 'washed', 'washing', 'reg', ['the dishes', 'the car', 'the dog']],
        ['watch', 'watches', 'watched', 'watched', 'watching', 'reg', ['a movie', 'the birds', 'the game']], ['help', 'helps', 'helped', 'helped', 'helping', 'reg', ['Mom', 'a neighbor', 'the teacher']],
        ['open', 'opens', 'opened', 'opened', 'opening', 'reg', ['the window', 'the gift', 'the door']], ['visit', 'visits', 'visited', 'visited', 'visiting', 'reg', ['Grandpa', 'the zoo', 'a museum']],
        ['call', 'calls', 'called', 'called', 'calling', 'reg', ['a friend', 'home', 'the vet']], ['fix', 'fixes', 'fixed', 'fixed', 'fixing', 'reg', ['the bike', 'the shelf', 'the fence']],
        ['stop', 'stops', 'stopped', 'stopped', 'stopping', 'dbl', ['at the corner', 'the car', 'suddenly']], ['hop', 'hops', 'hopped', 'hopped', 'hopping', 'dbl', ['on one foot', 'over the log', 'like a bunny']],
        ['plan', 'plans', 'planned', 'planned', 'planning', 'dbl', ['a party', 'the trip', 'a surprise']], ['drop', 'drops', 'dropped', 'dropped', 'dropping', 'dbl', ['the ball', 'a coin', 'the plate']],
        ['skip', 'skips', 'skipped', 'skipped', 'skipping', 'dbl', ['down the hall', 'a rock', 'rope']], ['hug', 'hugs', 'hugged', 'hugged', 'hugging', 'dbl', ['the puppy', 'Grandma', 'a pillow']],
        ['grab', 'grabs', 'grabbed', 'grabbed', 'grabbing', 'dbl', ['a snack', 'the rope', 'a coat']],
        ['smile', 'smiles', 'smiled', 'smiled', 'smiling', 'e', ['at the baby', 'for the photo', 'happily']], ['dance', 'dances', 'danced', 'danced', 'dancing', 'e', ['at the party', 'in the rain', 'on stage']],
        ['bake', 'bakes', 'baked', 'baked', 'baking', 'e', ['cookies', 'bread', 'a pie']], ['hope', 'hopes', 'hoped', 'hoped', 'hoping', 'e', ['for snow', 'for a win', 'for the best']],
        ['close', 'closes', 'closed', 'closed', 'closing', 'e', ['the door', 'the book', 'the window']], ['move', 'moves', 'moved', 'moved', 'moving', 'e', ['the chair', 'to Denver', 'quickly']],
        ['cry', 'cries', 'cried', 'cried', 'crying', 'y', ['at the movie', 'loudly', 'for help']], ['try', 'tries', 'tried', 'tried', 'trying', 'y', ['the puzzle', 'again', 'a new food']],
        ['carry', 'carries', 'carried', 'carried', 'carrying', 'y', ['the bags', 'the baby', 'a lantern']], ['hurry', 'hurries', 'hurried', 'hurried', 'hurrying', 'y', ['to class', 'home', 'down the street']],
        ['study', 'studies', 'studied', 'studied', 'studying', 'y', ['math', 'for the test', 'hard']], ['worry', 'worries', 'worried', 'worried', 'worrying', 'y', ['about the test', 'too much', 'about the storm']],
        ['copy', 'copies', 'copied', 'copied', 'copying', 'y', ['the notes', 'the drawing', 'the recipe']],
        ['go', 'goes', 'went', 'gone', 'going', 'irr', ['to the park', 'home', 'to school']], ['do', 'does', 'did', 'done', 'doing', 'irr', ['the dishes', 'the homework', 'a puzzle']],
        ['see', 'sees', 'saw', 'seen', 'seeing', 'irr', ['a deer', 'the movie', 'a rainbow']], ['eat', 'eats', 'ate', 'eaten', 'eating', 'irr', ['lunch', 'an apple', 'pizza']],
        ['write', 'writes', 'wrote', 'written', 'writing', 'irr', ['a letter', 'a story', 'a poem']], ['take', 'takes', 'took', 'taken', 'taking', 'irr', ['the bus', 'a photo', 'a nap']],
        ['come', 'comes', 'came', 'come', 'coming', 'irr', ['home', 'to the party', 'early']], ['give', 'gives', 'gave', 'given', 'giving', 'irr', ['a gift', 'a speech', 'a hint']],
        ['run', 'runs', 'ran', 'run', 'running', 'irr', ['a mile', 'to the store', 'fast']], ['sing', 'sings', 'sang', 'sung', 'singing', 'irr', ['a song', 'in the choir', 'loudly']],
        ['swim', 'swims', 'swam', 'swum', 'swimming', 'irr', ['in the lake', 'ten laps', 'fast']], ['drink', 'drinks', 'drank', 'drunk', 'drinking', 'irr', ['water', 'juice', 'milk']],
        ['begin', 'begins', 'began', 'begun', 'beginning', 'irr', ['the race', 'a new book', 'the lesson']], ['break', 'breaks', 'broke', 'broken', 'breaking', 'irr', ['a plate', 'the record', 'a pencil']],
        ['speak', 'speaks', 'spoke', 'spoken', 'speaking', 'irr', ['to the class', 'softly', 'two languages']], ['drive', 'drives', 'drove', 'driven', 'driving', 'irr', ['to the beach', 'a truck', 'carefully']],
        ['ride', 'rides', 'rode', 'ridden', 'riding', 'irr', ['a bike', 'a horse', 'the bus']], ['fly', 'flies', 'flew', 'flown', 'flying', 'irr', ['a kite', 'to Denver', 'south']],
        ['grow', 'grows', 'grew', 'grown', 'growing', 'irr', ['tomatoes', 'taller', 'sunflowers']], ['know', 'knows', 'knew', 'known', 'knowing', 'irr', ['the answer', 'the way', 'the song']],
        ['throw', 'throws', 'threw', 'thrown', 'throwing', 'irr', ['the ball', 'a snowball', 'the frisbee']], ['draw', 'draws', 'drew', 'drawn', 'drawing', 'irr', ['a map', 'a horse', 'a picture']],
        ['buy', 'buys', 'bought', 'bought', 'buying', 'irr', ['a ticket', 'new shoes', 'bread']], ['bring', 'brings', 'brought', 'brought', 'bringing', 'irr', ['a snack', 'the tickets', 'a friend']],
        ['think', 'thinks', 'thought', 'thought', 'thinking', 'irr', ['about the problem', 'hard', 'of a plan']], ['teach', 'teaches', 'taught', 'taught', 'teaching', 'irr', ['math', 'the class', 'a lesson']],
        ['catch', 'catches', 'caught', 'caught', 'catching', 'irr', ['the ball', 'a fish', 'the bus']], ['make', 'makes', 'made', 'made', 'making', 'irr', ['a cake', 'the bed', 'a model plane']],
        ['sit', 'sits', 'sat', 'sat', 'sitting', 'irr', ['by the window', 'on the bench', 'in the front row']], ['sleep', 'sleeps', 'slept', 'slept', 'sleeping', 'irr', ['late', 'in a tent', 'soundly']],
        ['keep', 'keeps', 'kept', 'kept', 'keeping', 'irr', ['a diary', 'the secret', 'the change']], ['leave', 'leaves', 'left', 'left', 'leaving', 'irr', ['early', 'the house', 'a note']],
        ['tell', 'tells', 'told', 'told', 'telling', 'irr', ['a story', 'the truth', 'a joke']], ['find', 'finds', 'found', 'found', 'finding', 'irr', ['a coin', 'the key', 'a shell']],
        ['build', 'builds', 'built', 'built', 'building', 'irr', ['a fort', 'a birdhouse', 'a sandcastle']], ['read', 'reads', 'read', 'read', 'reading', 'same', ['a book', 'the sign', 'the news']],
        ['put', 'puts', 'put', 'put', 'putting', 'same', ['the book away', 'the cup down', 'the toys in the box']], ['cut', 'cuts', 'cut', 'cut', 'cutting', 'same', ['the paper', 'the cake', 'the grass']],
    ];
    const FORMS = ['Base form', 'Present tense (-s)', 'Past tense', 'Present participle (-ing)', 'Past participle'];
    const IDX = { base: 0, present: 1, past: 2, ing: 3, pp: 4 };
    const pick = rng => rng.pick(V);

    // Linking-verb sentences: [subject, linking verb, rest]
    const LINK = [['The cake', 'is', 'delicious'], ['She', 'seems', 'happy today'], ['The flowers', 'smell', 'wonderful'], ['The soup', 'tastes', 'salty'], ['The music', 'sounds', 'loud'], ['The puppy', 'looks', 'sleepy'], ['He', 'became', 'a doctor'], ['They', 'are', 'tired'], ['I', 'am', 'ready'], ['We', 'were', 'late'], ['It', 'was', 'cold'], ['The road', 'remains', 'closed'], ['The sky', 'appears', 'gray'], ['The blanket', 'feels', 'soft'], ['The twins', 'were', 'excited'], ['Grandpa', 'is', 'a gardener'], ['The water', 'felt', 'icy'], ['The kittens', 'seem', 'curious']];
    // Helping-verb sentences: [subject, helping verb, main verb, rest]
    const HELP = [['I', 'have', 'finished', 'my homework'], ['She', 'will', 'arrive', 'tomorrow'], ['They', 'should', 'study', 'for the test'], ['The students', 'are', 'studying', 'in the library'], ['She', 'can', 'swim', 'very fast'], ['He', 'is', 'reading', 'a book'], ['We', 'were', 'playing', 'outside'], ['You', 'must', 'wear', 'a helmet'], ['He', 'does', 'like', 'peas'], ['I', 'could', 'hear', 'the music'], ['She', 'might', 'come', 'later'], ['We', 'had', 'eaten', 'already'], ['They', 'may', 'leave', 'early'], ['He', 'would', 'help', 'us'], ['I', 'am', 'going', 'to the store'], ['The dog', 'has', 'buried', 'a bone'], ['Maya', 'did', 'finish', 'the race'], ['The baby', 'was', 'sleeping', 'upstairs'], ['Theo', 'has', 'written', 'a poem'], ['You', 'should', 'wash', 'your hands']];
    const timeFor = { past: ['yesterday', 'last week', 'this morning', 'last night'], present: ['every day', 'on Saturdays', 'after school', 'each morning'] };

    /** A sentence using verb entry v in the given form.  Returns { s, verb (the form used), helper } */
    function withForm(rng, v, form) {
        const name = rng.pick(NAMES), pl = rng.pick(PLURALS), tail = rng.pick(v[6]);
        const base = v[0];
        if (form === 'base') { const h = rng.pick(['can', 'will', 'should', 'must', 'might']); return { s: `${name} ${h} ${base} ${tail}.`, verb: base, helper: h }; }
        if (form === 'present') return { s: `${name} ${v[1]} ${tail} ${rng.pick(timeFor.present)}.`, verb: v[1] };
        if (form === 'past') return { s: `${rng.bool() ? name : pl} ${v[2]} ${tail} ${rng.pick(timeFor.past)}.`, verb: v[2] };
        if (form === 'ing') { const plural = rng.bool(0.4); const h = plural ? rng.pick(['are', 'were']) : rng.pick(['is', 'was']); return { s: `${plural ? pl : name} ${h} ${v[4]} ${tail}.`, verb: v[4], helper: h }; }
        const plural = rng.bool(0.4); const h = plural ? rng.pick(['have', 'had']) : rng.pick(['has', 'had']);
        return { s: `${plural ? pl : name} ${h} ${v[3]} ${tail} ${rng.pick(['before', 'many times', 'already', 'twice'])}.`, verb: v[3], helper: h };
    }
    const mark = (s, w, f) => s.replace(new RegExp(`\\b${w}\\b`), m => f(m));
    const WRONG_PAST = v => {
        const [base, , past, , , rule] = v;
        if (rule === 'irr' || rule === 'same') return /e$/.test(base) ? base + 'd' : base + 'ed';   // seed, writed, goed
        if (rule === 'dbl') return base + 'ed';            // stoped
        if (rule === 'y') return base + 'ed';              // cryed
        if (rule === 'e') return base + 'ed';              // smileed
        return base + base.slice(-1) + 'ed';               // walkked
    };

    HW.register({
        id: 'grammar/verbs',
        subject: 'Grammar', icon: '⚡', title: 'Verbs',
        page: 'grammar/parts-of-speech/verbs.html',
        color: '#e67700',
        reminder: 'A verb shows an action (run, think) or a state of being (is, seem). Linking verbs connect the subject to a description; helping verbs (can, will, have, is…) work with a main verb. Regular verbs add -ed in the past; irregular verbs change (go → went → gone).',
        practice: [
            {
                id: 'find', name: 'Find the verb', level: 1,
                directions: 'Write the verb in the sentence.',
                gen(rng) {
                    if (rng.bool(0.3)) { const [subj, lv, rest] = rng.pick(LINK); return { q: `${subj} ${lv} ${rest}.`, topic: lv, ans: HW.text(lv), sol: `"${lv}" is a linking verb: it connects "${subj}" to "${rest}" and shows a state of being.` }; }
                    const v = pick(rng), form = rng.pick(['present', 'past']);
                    const x = withForm(rng, v, form);
                    return { q: x.s, topic: v[0], ans: HW.text(x.verb), sol: `"${x.verb}" is the action word; it tells what the subject does${form === 'past' ? ' (past tense)' : ''}.` };
                },
            },
            {
                id: 'kind', name: 'Action, linking or helping?', level: 1,
                directions: 'Is the underlined verb an action verb, a linking verb or a helping verb?',
                gen(rng) {
                    const t = rng.int(0, 2), kinds = ['Action verb', 'Linking verb', 'Helping verb'];
                    if (t === 0) { const v = pick(rng), x = withForm(rng, v, rng.pick(['present', 'past'])); return { q: mark(x.s, x.verb, HW.u), topic: v[0], ans: HW.mc(rng, 'Action verb', kinds, { keepOrder: true, inline: true }), sol: `"${x.verb}" tells what the subject does — an action.` }; }
                    if (t === 1) { const [subj, lv, rest] = rng.pick(LINK); return { q: `${subj} ${HW.u(lv)} ${rest}.`, topic: lv, ans: HW.mc(rng, 'Linking verb', kinds, { keepOrder: true, inline: true }), sol: `"${lv}" does not show an action; it links "${subj}" to the description "${rest}".` }; }
                    const [subj, h, main, rest] = rng.pick(HELP);
                    return { q: `${subj} ${HW.u(h)} ${main} ${rest}.`, topic: h, ans: HW.mc(rng, 'Helping verb', kinds, { keepOrder: true, inline: true }), sol: `"${h}" helps the main verb "${main}" show its tense or mood.` };
                },
            },
            {
                id: 'action-being', name: 'Action or state of being?', level: 1,
                directions: 'Does the bold verb show an action or a state of being?',
                gen(rng) {
                    if (rng.bool()) { const [subj, lv, rest] = rng.pick(LINK); return { q: `${subj} ${HW.b(lv)} ${rest}.`, topic: lv, ans: HW.choice2('State of being', ['Action', 'State of being']), sol: `"${lv}" tells what the subject is or is like, not what it does.` }; }
                    const v = pick(rng), x = withForm(rng, v, rng.pick(['present', 'past']));
                    return { q: mark(x.s, x.verb, HW.b), topic: v[0], ans: HW.choice2('Action', ['Action', 'State of being']), sol: `"${x.verb}" is something the subject does — an action.` };
                },
            },
            {
                id: 'past', name: 'Write the past tense', level: 2,
                directions: 'Write the past tense of the verb.',
                gen(rng) {
                    const v = pick(rng), name = rng.pick(NAMES), tail = rng.pick(v[6]);
                    const q = rng.pick([`Today I ${v[0]} ${tail}. Yesterday I ${HW.blank} ${tail}.`, `Write the past tense of <b>${v[0]}</b>.`, `${name} ${HW.blank} ${tail} yesterday. (${v[0]})`]);
                    return { q, topic: v[0], ans: HW.text(v[2]), sol: RULE[v[5]] + (v[5] === 'irr' ? ` ${v[0]} → ${v[2]}.` : '') };
                },
            },
            {
                id: 'present-s', name: 'He, she, it: add -s or -es', level: 2,
                directions: 'Write the present-tense form that goes with he, she or it.',
                gen(rng) {
                    const v = pick(rng), name = rng.pick(NAMES), tail = rng.pick(v[6]);
                    const q = rng.pick([`I ${v[0]} ${tail}. ${rng.pick(['He', 'She'])} ${HW.blank} ${tail}.`, `${name} ${HW.blank} ${tail} every day. (${v[0]})`, `Write the he/she form of <b>${v[0]}</b>.`]);
                    const why = /(sh|ch|x|ss|o)$/.test(v[0]) ? 'A verb ending in sh, ch, x, ss or o adds -es.' : /[^aeiou]y$/.test(v[0]) ? 'A verb ending in a consonant + y changes y to i and adds -es.' : 'Most verbs just add -s for he, she or it.';
                    return { q, topic: v[0], ans: HW.text(v[1]), sol: why };
                },
            },
            {
                id: 'participle', name: 'Past participle', level: 2,
                directions: 'Write the past participle: the form used after has, have or had.',
                gen(rng) {
                    const v = pick(rng), name = rng.pick(NAMES), tail = rng.pick(v[6]);
                    const q = rng.pick([`${name} has ${HW.blank} ${tail} many times. (${v[0]})`, `${v[0]} → ${v[2]} → ${HW.blank}`, `They have ${HW.blank} ${tail} before. (${v[0]})`]);
                    return { q, topic: v[0], ans: HW.text(v[3]), sol: v[5] === 'irr' || v[5] === 'same' ? `Irregular: ${v[0]} → ${v[2]} → ${v[3]}.${v[2] === v[3] ? ' The past and the past participle are the same.' : ''}` : `For a regular verb the past participle is the same as the past tense: ${v[3]}.` };
                },
            },
            {
                id: 'form-name', name: 'Which form is it?', level: 2,
                directions: 'Which form is the underlined verb?',
                gen(rng) {
                    const v = pick(rng), form = rng.pick(Object.keys(IDX));
                    if ((form === 'pp' && v[2] === v[3]) || (form === 'past' && v[2] === v[0])) return this.gen(rng);
                    const x = withForm(rng, v, form);
                    const why = { base: `After the helping verb "${x.helper}" the verb stays in its base form.`, present: `"${x.verb}" ends in -s: present tense for he, she or it.`, past: `"${x.verb}" is the past form of "${v[0]}".`, ing: `"${x.verb}" ends in -ing and follows "${x.helper}": present participle.`, pp: `"${x.verb}" follows "${x.helper}": the past participle of "${v[0]}".` }[form];
                    return { q: mark(x.s, x.verb, HW.u), topic: v[0], ans: HW.mc(rng, FORMS[IDX[form]], FORMS, { keepOrder: true }), sol: why };
                },
            },
            {
                id: 'choose-form', name: 'Choose the right form', level: 2,
                directions: 'Choose the verb form that fits the sentence.',
                gen(rng) {
                    const v = pick(rng), form = rng.pick(Object.keys(IDX));
                    if ((form === 'pp' && v[2] === v[3]) || (form === 'past' && v[2] === v[0]) || (form === 'present' && false)) return this.gen(rng);
                    const x = withForm(rng, v, form);
                    const correct = x.verb;
                    const others = [v[0], v[1], v[2], v[3], v[4]].filter(f => f !== correct);
                    const wrong = rng.sample([...new Set(others)], 2);
                    const why = { base: `After "${x.helper}" use the base form "${v[0]}".`, present: `He, she or it (one person) in the present takes "${v[1]}".`, past: `"${rng.pick(timeFor.past)}" tells us it already happened: past tense "${v[2]}".`, ing: `After "${x.helper}" the -ing form shows an action going on.`, pp: `After "${x.helper}" use the past participle "${v[3]}".` }[form];
                    return { q: x.s.replace(new RegExp(`\\b${correct}\\b`), HW.blank), topic: v[0], ans: HW.mc(rng, correct, wrong, { inline: true }), sol: why };
                },
            },
            {
                id: 'helper-main', name: 'Helping verb and main verb', level: 2,
                directions: 'Write the verb that is asked for.',
                gen(rng) {
                    const [subj, h, main, rest] = rng.pick(HELP);
                    const askHelper = rng.bool();
                    return { q: `<i>${subj} ${h} ${main} ${rest}.</i><br>Write the <b>${askHelper ? 'helping' : 'main'} verb</b>.`, topic: h + main, ans: HW.text(askHelper ? h : main), sol: `"${h}" is the helping verb and "${main}" is the main verb that carries the meaning.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    if (t === 0) { const v = pick(rng); const reg = v[5] !== 'irr' && v[5] !== 'same'; const claim = rng.bool(); return { q: `"${v[0]}" is ${claim === reg ? 'a regular' : 'an irregular'} verb.`, topic: v[0], ans: HW.tf(claim), sol: reg ? `Regular: the past is "${v[2]}" (it ends in -ed).` : `Irregular: the past is "${v[2]}", not "${v[0]}ed".` }; }
                    if (t === 1) { const v = pick(rng); const claim = rng.bool(); const shown = claim ? v[2] : WRONG_PAST(v); if (shown === v[2] && !claim) return this.gen(rng); return { q: `The past tense of "${v[0]}" is "${shown}".`, topic: v[0], ans: HW.tf(claim), sol: `The past tense of "${v[0]}" is "${v[2]}". ${RULE[v[5]]}` }; }
                    if (t === 2) { const [subj, lv, rest] = rng.pick(LINK); const claim = rng.bool(); return { q: `<i>${subj} ${lv} ${rest}.</i><br>"${lv}" is ${claim ? 'a linking' : 'an action'} verb.`, topic: lv, ans: HW.tf(claim), sol: `"${lv}" links "${subj}" to "${rest}"; it shows no action, so it is a linking verb.` }; }
                    const [subj, h, main, rest] = rng.pick(HELP); const claim = rng.bool();
                    return { q: `<i>${subj} ${h} ${main} ${rest}.</i><br>The helping verb is "${claim ? h : main}".`, topic: h + main, ans: HW.tf(claim), sol: `"${h}" is the helping verb; "${main}" is the main verb.` };
                },
            },
            {
                id: 'fix', name: 'Fix the verb', level: 3,
                directions: 'The verb form is wrong. Rewrite the sentence correctly.',
                gen(rng) {
                    const v = pick(rng), name = rng.pick(NAMES), tail = rng.pick(v[6]);
                    const t = rng.int(0, 3);
                    let right, wrong, why;
                    if (t === 0 && v[5] !== 'reg' && v[5] !== 'e' && v[5] !== 'dbl' && v[5] !== 'y') { right = `${name} ${v[2]} ${tail} yesterday.`; wrong = `${name} ${WRONG_PAST(v)} ${tail} yesterday.`; why = `"${v[0]}" is irregular: the past tense is "${v[2]}", not "${WRONG_PAST(v)}".`; }
                    else if (t === 1 && v[2] !== v[3]) { right = `${name} has ${v[3]} ${tail} before.`; wrong = `${name} has ${v[2]} ${tail} before.`; why = `After "has" use the past participle "${v[3]}", not the past tense "${v[2]}".`; }
                    else if (t === 2) { right = `${name} ${v[1]} ${tail} every day.`; wrong = `${name} ${v[0]} ${tail} every day.`; why = `With he, she, it or one name, the present-tense verb needs -s: "${v[1]}".`; }
                    else { const pl = rng.pick(PLURALS.filter(p => p !== 'We' && p !== 'They')); right = `${pl} were ${v[4]} ${tail}.`; wrong = `${pl} was ${v[4]} ${tail}.`; why = `"${pl}" is more than one, so the helping verb must be "were", not "was".`; }
                    if (right === wrong) return this.gen(rng);
                    return { q: `<i>${wrong}</i>`, topic: v[0], ans: HW.rewrite(right), sol: why };
                },
            },
            {
                id: 'all-verbs', name: 'Find both verbs', level: 3,
                directions: 'Write both verbs in the sentence: the helping verb and the main verb.',
                gen(rng) {
                    if (rng.bool(0.4)) { const [subj, h, main, rest] = rng.pick(HELP); return { q: `${subj} ${h} ${main} ${rest}.`, topic: h + main, ans: HW.set([h, main]), sol: `"${h}" is the helping verb; "${main}" is the main verb.` }; }
                    const v = pick(rng), x = withForm(rng, v, rng.pick(['base', 'ing', 'pp']));
                    return { q: x.s, topic: v[0], ans: HW.set([x.helper, x.verb]), sol: `"${x.helper}" is the helping verb; "${x.verb}" is the main verb.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one complete sentence using the verb in the form asked for. Underline the verb.',
                gen(rng) {
                    const v = pick(rng), form = rng.pick(['past', 'ing', 'pp']);
                    const x = withForm(rng, v, form);
                    const label = { past: 'in the past tense', ing: 'with a helping verb and the -ing form', pp: 'with has, have or had and the past participle' }[form];
                    return { q: `Verb: <b>${v[0]}</b> — ${label}`, topic: v[0], ans: HW.open(mark(x.s, x.verb, HW.u), [`Uses "${x.verb}"${x.helper ? ` after "${x.helper}"` : ''}`, 'Capital letter and end mark', 'The verb is underlined'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['find', 6], ['kind', 5], ['action-being', 4], ['past', 6], ['present-s', 4], ['participle', 4], ['form-name', 4], ['choose-form', 3], ['helper-main', 2], ['tf', 3], ['fix', 3], ['all-verbs', 3], ['write', 3]],
    });
})();
