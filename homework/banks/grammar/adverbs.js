/* Homework: Adverbs — grammar/parts-of-speech/adverbs.html
   Adverbs describe verbs, adjectives and other adverbs; manner / time / place / frequency / degree;
   forming adverbs with -ly; good vs well, real vs really; comparing adverbs. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const SUBJ = [...NAMES, 'My brother', 'My sister', 'Our teacher', 'The coach', 'Grandma', 'The twins', 'The children', 'Our neighbor'];

    // ── Adverbs by type ─────────────────────────────────────────────────
    // Manner: [adverb, adjective it comes from, verbs (past tense) it fits]
    const MANNER = [
        ['quickly', 'quick', ['ran', 'answered', 'ate', 'worked', 'walked']], ['slowly', 'slow', ['walked', 'drove', 'spoke', 'read', 'moved']],
        ['carefully', 'careful', ['listened', 'drove', 'painted', 'wrote', 'carried the eggs']], ['happily', 'happy', ['sang', 'played', 'danced', 'waved', 'smiled']],
        ['badly', 'bad', ['played', 'sang', 'slept', 'lost']], ['well', 'good', ['played', 'sang', 'swam', 'slept', 'cooked']],
        ['fast', 'fast', ['ran', 'swam', 'drove', 'talked']], ['hard', 'hard', ['worked', 'studied', 'practiced', 'trained']],
        ['loudly', 'loud', ['laughed', 'cheered', 'sang', 'spoke']], ['quietly', 'quiet', ['whispered', 'waited', 'read', 'sat']],
        ['softly', 'soft', ['spoke', 'sang', 'hummed', 'knocked']], ['neatly', 'neat', ['wrote', 'folded the towels', 'packed the bag']],
        ['bravely', 'brave', ['fought', 'stood up', 'spoke', 'climbed']], ['gently', 'gentle', ['knocked', 'patted the dog', 'rocked the baby']],
        ['politely', 'polite', ['asked', 'answered', 'waited', 'spoke']], ['eagerly', 'eager', ['waited', 'listened', 'answered', 'nodded']],
        ['beautifully', 'beautiful', ['sang', 'danced', 'painted', 'wrote']], ['correctly', 'correct', ['answered', 'spelled the word', 'guessed']],
        ['peacefully', 'peaceful', ['slept', 'rested', 'sat']], ['proudly', 'proud', ['smiled', 'marched', 'waved']],
        ['angrily', 'angry', ['shouted', 'stomped', 'slammed the door']], ['sadly', 'sad', ['sighed', 'waved', 'nodded']],
        ['nervously', 'nervous', ['waited', 'laughed', 'paced']],
    ];
    const PAST = ['arrived', 'left', 'called', 'finished the puzzle', 'visited the museum', 'started the race', 'practiced piano', 'cleaned the room'];
    const BASE = ['arrive', 'leave', 'call', 'finish the puzzle', 'visit the museum', 'start the race', 'practice piano', 'clean the room'];
    const TIME_PAST = ['yesterday', 'today', 'early', 'late', 'earlier'];
    const TIME_FUT = ['tomorrow', 'soon', 'later', 'tonight'];
    const PLACE = [
        ['here', ['waited', 'stayed', 'sat', 'lived']], ['there', ['waited', 'stood', 'sat', 'played']], ['everywhere', ['looked', 'searched', 'ran']],
        ['inside', ['went', 'stayed', 'played', 'ran']], ['outside', ['went', 'stayed', 'played', 'waited']], ['upstairs', ['went', 'ran', 'slept', 'played']],
        ['downstairs', ['went', 'ran', 'waited']], ['nearby', ['lived', 'stayed', 'waited', 'parked']], ['away', ['ran', 'walked', 'moved', 'looked']],
        ['somewhere', ['hid', 'went', 'stopped']], ['nowhere', ['went']],
    ];
    const FREQ = ['always', 'usually', 'often', 'sometimes', 'rarely', 'seldom', 'never', 'frequently', 'occasionally'];
    const FREQ_PRED = ['arrives on time', 'eats breakfast at seven', 'reads before bed', 'forgets the homework', 'watches TV after dinner', 'visits the library', 'skips dessert', 'walks to school', 'feeds the cat', 'practices the piano'];
    // Degree: [adverb, adjectives it fits]
    const DEGREE = [
        ['very', ['tired', 'happy', 'cold', 'exciting', 'heavy', 'loud']], ['quite', ['tired', 'difficult', 'cold', 'tall', 'loud']],
        ['too', ['cold', 'loud', 'heavy', 'late', 'dark']], ['extremely', ['difficult', 'cold', 'happy', 'loud', 'dark']],
        ['really', ['happy', 'tired', 'exciting', 'cold', 'loud']], ['so', ['happy', 'tired', 'cold', 'loud', 'excited']],
        ['almost', ['full', 'ready', 'empty', 'asleep']], ['nearly', ['full', 'ready', 'empty', 'asleep']],
        ['completely', ['full', 'empty', 'dry', 'dark', 'silent']], ['totally', ['empty', 'silent', 'dark', 'dry']],
        ['hardly', ['awake', 'visible', 'ready']], ['barely', ['awake', 'visible', 'ready', 'open']],
    ];
    const DEG_ADV = ['very', 'quite', 'too', 'extremely', 'really', 'so'];      // these also modify other adverbs
    const TWO_OK = new Set(['quickly', 'slowly', 'carefully', 'loudly', 'quietly', 'softly', 'neatly', 'politely', 'beautifully', 'fast', 'hard', 'well', 'gently']);
    // real / really: [adjective, nouns it fits]
    const REALLY = [['good', ['movie', 'story', 'hike', 'game']], ['cold', ['day', 'night', 'storm', 'lake']], ['funny', ['joke', 'movie', 'story', 'clown']], ['big', ['dog', 'storm', 'pizza', 'wave']], ['tasty', ['pizza', 'soup', 'pie', 'sandwich']], ['scary', ['storm', 'movie', 'story', 'dog']], ['long', ['hike', 'movie', 'story', 'day']], ['hard', ['test', 'puzzle', 'climb', 'question']]];
    const ROLE_OK = new Set(['careful', 'quick', 'slow', 'loud', 'quiet', 'neat', 'brave', 'polite', 'calm', 'cheerful', 'eager', 'happy', 'lazy', 'busy', 'noisy', 'clumsy', 'steady', 'gentle', 'good', 'fast', 'hard', 'bad', 'honest', 'wise']);
    const ROLES = [['worker', 'works'], ['speaker', 'speaks'], ['player', 'plays'], ['swimmer', 'swims'], ['writer', 'writes']];
    const PERSONS = [...NAMES, 'The baby', 'My brother', 'My sister', 'The coach'];
    const ADJ_SUBJ = {
        tired: PERSONS, happy: PERSONS, excited: PERSONS, asleep: [...PERSONS, 'The cat', 'The puppy'], awake: PERSONS, ready: [...PERSONS, 'The soup', 'The dinner'], lost: PERSONS,
        cold: ['The soup', 'The water', 'The room', 'The night'], exciting: ['The movie', 'The game', 'The race'], heavy: ['The box', 'The backpack', 'The suitcase'],
        loud: ['The music', 'The thunder', 'The crowd', 'The drum'], difficult: ['The test', 'The puzzle', 'The climb'], tall: ['The tower', 'The tree', 'The ladder'],
        late: ['The bus', 'The train'], dark: ['The room', 'The sky', 'The cave'], full: ['The bus', 'The glass', 'The box', 'The theater'],
        empty: ['The glass', 'The room', 'The box', 'The street'], finished: ['The painting', 'The puzzle', 'The project'], dry: ['The towel', 'The paint', 'The riverbed'],
        silent: ['The room', 'The forest', 'The classroom'], visible: ['The moon', 'The path', 'The sign'], open: ['The door', 'The window', 'The shop'],
    };
    const TYPES = ['Manner', 'Time', 'Place', 'Frequency', 'Degree'];
    const ASKS = { Manner: 'How?', Time: 'When?', Place: 'Where?', Frequency: 'How often?', Degree: 'How much?' };

    /**
     * One sentence with exactly one adverb (or a degree adverb + a manner adverb when
     * two=true).  Returns { s, adv, type, mod, modKind, accept } where mod is the word the
     * adverb describes and accept lists the ways a pupil may write it.
     */
    function build(rng, type, two = false) {
        const subj = rng.pick(SUBJ), name = rng.pick(NAMES);
        if (type === 'Manner') {
            const [adv, , verbs] = rng.pick(MANNER), v = rng.pick(verbs), head = v.split(' ')[0];
            return { s: `${subj} ${v} ${adv}.`, adv, type, mod: head, modKind: 'verb', accept: [head, v] };
        }
        if (type === 'Time') {
            if (rng.bool(0.55)) { const adv = rng.pick(TIME_PAST), v = rng.pick(PAST), head = v.split(' ')[0]; return { s: `${subj} ${v} ${adv}.`, adv, type, mod: head, modKind: 'verb', accept: [head, v] }; }
            if (rng.bool(0.8)) { const adv = rng.pick(TIME_FUT), v = rng.pick(BASE), head = v.split(' ')[0]; return { s: `${subj} will ${v} ${adv}.`, adv, type, mod: 'will ' + head, modKind: 'verb', accept: ['will ' + head, head, 'will ' + v, v] }; }
            const v = rng.pick(['leaving', 'eating', 'reading', 'resting']);
            return { s: `${name} is ${v} now.`, adv: 'now', type, mod: 'is ' + v, modKind: 'verb', accept: ['is ' + v, v] };
        }
        if (type === 'Place') {
            const [adv, verbs] = rng.pick(PLACE), v = rng.pick(verbs);
            return { s: `${adv === 'nowhere' ? 'The path' : subj} ${adv === 'nowhere' ? 'led' : v} ${adv}.`, adv, type, mod: adv === 'nowhere' ? 'led' : v, modKind: 'verb', accept: [adv === 'nowhere' ? 'led' : v] };
        }
        if (type === 'Frequency') {
            const adv = rng.pick(FREQ), p = rng.pick(FREQ_PRED), head = p.split(' ')[0];
            return { s: `${name} ${adv} ${p}.`, adv, type, mod: head, modKind: 'verb', accept: [head, p] };
        }
        // Degree
        if (two) {
            const deg = rng.pick(DEG_ADV), [m, , verbs] = rng.pick(MANNER.filter(x => TWO_OK.has(x[0]))), v = rng.pick(verbs);
            return { s: `${subj} ${v} ${deg} ${m}.`, adv: deg, type, mod: m, modKind: 'adverb', accept: [m], other: m };
        }
        const [adv, adjs] = rng.pick(DEGREE), adj = rng.pick(adjs), who = rng.pick(ADJ_SUBJ[adj]);
        return { s: `${who} ${/^(The twins|The children)$/.test(who) ? 'were' : 'was'} ${adv} ${adj}.`, adv, type, mod: adj, modKind: 'adjective', accept: [adj] };
    }
    const anyType = rng => rng.pick(TYPES);
    const mark = (s, w, f) => s.replace(new RegExp(`\\b${w}\\b`), m => f(m));

    // ── Forming adverbs: [adjective, adverb, rule] ──
    const FORM_RULES = {
        ly: 'Most adverbs are made by adding -ly to the adjective.',
        ily: 'An adjective ending in a consonant + y changes the y to i before -ly.',
        le: 'An adjective ending in -le drops the e and adds -y.',
        irr: 'This adverb is irregular: it does not take -ly.',
    };
    const FORMS = [
        ...['quick', 'slow', 'careful', 'loud', 'quiet', 'soft', 'neat', 'brave', 'polite', 'sad', 'proud', 'nervous', 'calm', 'sudden', 'bright', 'kind', 'warm', 'sweet', 'cheerful', 'correct', 'perfect', 'honest', 'eager', 'fierce', 'wise', 'rude', 'bad', 'safe', 'silent', 'glad'].map(a => [a, a + 'ly', 'ly']),
        ...['happy', 'easy', 'angry', 'lazy', 'busy', 'noisy', 'hungry', 'greedy', 'lucky', 'heavy', 'clumsy', 'merry', 'sleepy', 'steady'].map(a => [a, a.slice(0, -1) + 'ily', 'ily']),
        ...['terrible', 'gentle', 'simple', 'comfortable', 'humble', 'possible', 'probable', 'horrible', 'feeble'].map(a => [a, a.slice(0, -1) + 'y', 'le']),
        ['good', 'well', 'irr'], ['fast', 'fast', 'irr'], ['hard', 'hard', 'irr'],
    ];
    // Wrong adverb spellings that are not real words
    const WRONG_FORM = ([a, adv, rule]) => rule === 'ily' ? [a + 'ly', a.slice(0, -1) + 'ly'] : rule === 'le' ? [a + 'ly', a.slice(0, -2) + 'ely'] : rule === 'irr' ? [a + 'ly', a === 'good' ? 'goodily' : a + 'lly'] : [a.slice(0, -1) + 'ly', a + 'ley'];

    // ── Comparing adverbs: [positive, comparative, superlative, rule] ──
    const CMP = [
        ['fast', 'faster', 'fastest', 'er'], ['hard', 'harder', 'hardest', 'er'], ['early', 'earlier', 'earliest', 'er'], ['late', 'later', 'latest', 'er'], ['soon', 'sooner', 'soonest', 'er'], ['high', 'higher', 'highest', 'er'], ['long', 'longer', 'longest', 'er'],
        ['well', 'better', 'best', 'irr'], ['badly', 'worse', 'worst', 'irr'],
        ...['carefully', 'quickly', 'slowly', 'loudly', 'quietly', 'happily', 'beautifully', 'neatly', 'politely', 'gently', 'softly', 'bravely', 'clearly', 'often'].map(a => [a, 'more ' + a, 'most ' + a, 'more']),
    ];
    const CMP_RULES = { er: 'A short adverb adds -er (two) or -est (three or more), just like a short adjective.', irr: 'This adverb is irregular: remember its special forms.', more: 'An adverb ending in -ly uses "more" (two) and "most" (three or more).' };
    const CMP_VERB = { fast: 'runs', hard: 'works', early: 'wakes up', late: 'stays up', soon: 'will arrive', high: 'jumps', long: 'waits', well: 'sings', badly: 'sings', carefully: 'writes', quickly: 'reads', slowly: 'walks', loudly: 'cheers', quietly: 'speaks', happily: 'plays', beautifully: 'dances', neatly: 'writes', politely: 'asks', gently: 'knocks', softly: 'sings', bravely: 'fights', clearly: 'speaks', often: 'visits' };

    // ── Adjective-or-adverb pairs for "choose the word" and "adjective or adverb?" ──
    // [adjective, adverb, adjective frame (noun phrase), adverb frame]
    const PAIRS = [
        ['careful', 'carefully', ['driver', 'painter', 'reader'], ['drove', 'painted', 'listened']], ['quick', 'quickly', ['runner', 'thinker', 'reader'], ['ran', 'answered', 'finished']],
        ['loud', 'loudly', ['singer', 'drummer', 'speaker'], ['sang', 'cheered', 'laughed']], ['quiet', 'quietly', ['reader', 'neighbor', 'student'], ['read', 'waited', 'whispered']],
        ['slow', 'slowly', ['walker', 'turtle', 'train'], ['walked', 'moved', 'spoke']], ['neat', 'neatly', ['writer', 'worker', 'packer'], ['wrote', 'packed', 'folded the towels']],
        ['brave', 'bravely', ['knight', 'firefighter', 'explorer'], ['fought', 'climbed', 'spoke up']], ['polite', 'politely', ['student', 'waiter', 'guest'], ['asked', 'answered', 'waited']],
        ['gentle', 'gently', ['nurse', 'giant', 'breeze'], ['knocked', 'spoke', 'rocked the baby']], ['beautiful', 'beautifully', ['dancer', 'singer', 'painter'], ['danced', 'sang', 'painted']],
        ['happy', 'happily', ['child', 'puppy', 'camper'], ['played', 'sang', 'waved']], ['bad', 'badly', ['loser', 'driver', 'cook'], ['played', 'sang', 'lost']],
        ['good', 'well', ['player', 'cook', 'swimmer'], ['played', 'cooked', 'swam']], ['real', 'really', ['diamond', 'treasure', 'hero'], null],
        ['sad', 'sadly', ['song', 'ending', 'face'], ['sighed', 'waved', 'nodded']], ['angry', 'angrily', ['bear', 'driver', 'customer'], ['shouted', 'stomped', 'slammed the door']],
    ];

    HW.register({
        id: 'grammar/adverbs',
        subject: 'Grammar', icon: '🚀', title: 'Adverbs',
        page: 'grammar/parts-of-speech/adverbs.html',
        color: '#1971c2',
        reminder: 'An adverb describes a verb, an adjective or another adverb. It answers How? When? Where? How often? or How much? Many adverbs end in -ly, but not all (fast, hard, well).',
        practice: [
            {
                id: 'find-adverb', name: 'Find the adverb', level: 1,
                directions: 'Write the adverb in the sentence.',
                gen(rng) {
                    const x = build(rng, anyType(rng));
                    return { q: x.s, topic: x.adv, ans: HW.text(x.adv), sol: `"${S(x.adv)}" answers "${ASKS[x.type]}" — it is an adverb of ${x.type.toLowerCase()} describing "${x.mod}".` };
                },
            },
            {
                id: 'adverb-type', name: 'What kind of adverb?', level: 1,
                directions: 'Does the underlined adverb tell how (manner), when (time), where (place), how often (frequency) or how much (degree)?',
                gen(rng) {
                    const x = build(rng, anyType(rng), rng.bool(0.3));
                    const wrong = rng.sample(TYPES.filter(t => t !== x.type), 3);
                    return {
                        q: mark(x.s, x.adv, HW.u), topic: x.adv,
                        ans: HW.mc(rng, x.type, TYPES.filter(t => t === x.type || wrong.includes(t)), { keepOrder: true, inline: true }),
                        sol: `"${S(x.adv)}" answers the question "${ASKS[x.type]}", so it is an adverb of ${x.type.toLowerCase()}.`,
                    };
                },
            },
            {
                id: 'adj-or-adv', name: 'Adjective or adverb?', level: 1,
                directions: 'Is the bold word an adjective or an adverb?',
                gen(rng) {
                    const name = rng.pick(NAMES);
                    if (rng.bool(0.25)) {   // degree adverb + adjective
                        const x = build(rng, 'Degree');
                        const adv = rng.bool();
                        const w = adv ? x.adv : x.mod;
                        return { q: mark(x.s, w, HW.b), topic: w, ans: HW.choice2(adv ? 'Adverb' : 'Adjective', ['Adjective', 'Adverb']), sol: adv ? `"${S(w)}" tells how much and describes the adjective "${x.mod}", so it is an adverb.` : `"${S(w)}" describes the subject "${x.s.split(' was')[0].split(' were')[0]}" (a noun), so it is an adjective.` };
                    }
                    const [adj, adv, nouns, verbs] = rng.pick(PAIRS.filter(p => p[3]));
                    const isAdv = rng.bool();
                    const n = rng.pick(nouns), v = rng.pick(verbs);
                    const s = isAdv ? `${name} ${v} ${HW.b(adv)}.` : (adj === 'good' || adj === 'bad' || rng.bool() ? `${name} is ${HW.an(adj)} ${HW.b(adj)} ${n}.` : `The ${HW.b(adj)} ${n} ${rng.pick(['waited at the gate', 'won a prize', 'was on TV'])}.`);
                    return { q: s, topic: adj, ans: HW.choice2(isAdv ? 'Adverb' : 'Adjective', ['Adjective', 'Adverb']), sol: isAdv ? `"${S(adv)}" tells how ${name} ${v.split(' ')[0]}, so it describes a verb: adverb.` : `"${S(adj)}" describes the noun "${n}", so it is an adjective.` };
                },
            },
            {
                id: 'form-adverb', name: 'Make the adverb', level: 2,
                directions: 'Write the adverb that comes from the adjective.',
                gen(rng) {
                    const e = rng.pick(FORMS), [a, adv, rule] = e;
                    if (rng.bool(0.3)) {
                        const wrong = WRONG_FORM(e);
                        return { q: `Which adverb comes from <b>${a}</b>?`, topic: a, ans: HW.mc(rng, adv, wrong, { inline: true }), sol: FORM_RULES[rule] };
                    }
                    const name = rng.pick(NAMES), [role, does] = rng.pick(ROLES);
                    const frames = [`${a} → ${HW.blank}`, `Adjective: <b>${a}</b> &nbsp; Adverb: ${HW.blank}`];
                    if (ROLE_OK.has(a)) frames.push(`${name} is ${HW.an(a)} ${a} ${role}. ${name} ${does} ${HW.blank}.`);
                    const q = rng.pick(frames);
                    return { q, topic: a, ans: HW.text(adv), sol: FORM_RULES[rule] + (a === adv ? ` "${S(a)}" is both an adjective and an adverb.` : '') };
                },
            },
            {
                id: 'modifies', name: 'What does the adverb describe?', level: 2,
                directions: 'Write the word that the underlined adverb describes.',
                gen(rng) {
                    const x = build(rng, anyType(rng), rng.bool(0.35));
                    return {
                        q: mark(x.s, x.adv, HW.u), topic: x.adv, ans: HW.text(x.mod, x.accept),
                        sol: x.modKind === 'verb' ? `"${S(x.adv)}" tells ${ASKS[x.type].toLowerCase().replace('?', '')} the action happens, so it describes the verb "${x.mod}".` : x.modKind === 'adjective' ? `"${S(x.adv)}" tells how ${x.mod} — it describes the adjective "${x.mod}".` : `"${S(x.adv)}" tells how ${x.mod} — it describes another adverb, "${x.mod}".`,
                    };
                },
            },
            {
                id: 'modifies-kind', name: 'Verb, adjective or adverb?', level: 2,
                directions: 'Does the underlined adverb describe a verb, an adjective or another adverb?',
                gen(rng) {
                    const r = rng.int(0, 2);
                    const x = r === 0 ? build(rng, rng.pick(['Manner', 'Time', 'Place', 'Frequency'])) : build(rng, 'Degree', r === 2);
                    const kinds = ['a verb', 'an adjective', 'another adverb'], k = { verb: 'a verb', adjective: 'an adjective', adverb: 'another adverb' }[x.modKind];
                    return {
                        q: mark(x.s, x.adv, HW.u), topic: x.adv, ans: HW.mc(rng, k, kinds, { keepOrder: true, inline: true }),
                        sol: `"${S(x.adv)}" describes "${x.mod}", which is ${x.modKind === 'verb' ? 'an action word' : x.modKind === 'adjective' ? 'a describing word for a noun' : 'an adverb telling how'}: ${k}.`,
                    };
                },
            },
            {
                id: 'choose-word', name: 'Choose the right word', level: 2,
                directions: 'Choose the word that fits: an adjective describes a noun; an adverb describes a verb, adjective or adverb.',
                gen(rng) {
                    const name = rng.pick(NAMES);
                    const t = rng.int(0, 5);
                    if (t === 0) { // real / really
                        const [adj, nouns] = rng.pick(REALLY), n = rng.pick(nouns);
                        return { q: `That was a ${HW.blank} ${adj} ${n}.`, topic: 'really', ans: HW.mc(rng, 'really', ['real', 'really'], { keepOrder: true, inline: true }), sol: `"Really" is an adverb describing the adjective "${adj}"; "real" is an adjective and cannot do that.` };
                    }
                    if (t === 1) { // real as an adjective
                        const n = rng.pick(['diamond', 'treasure map', 'hero', 'fossil', 'gold coin']);
                        return { q: `Is this a ${HW.blank} ${n}?`, topic: 'real', ans: HW.mc(rng, 'real', ['real', 'really'], { keepOrder: true, inline: true }), sol: `"Real" is an adjective describing the noun "${n}".` };
                    }
                    if (t === 2) { // hard / hardly
                        const v = rng.pick(['worked', 'studied', 'practiced', 'trained']);
                        return { q: `${name} ${v} ${HW.blank} all ${rng.pick(['day', 'week', 'summer', 'afternoon'])}.`, topic: 'hard', ans: HW.mc(rng, 'hard', ['hard', 'hardly'], { keepOrder: true, inline: true }), sol: `"Hard" is the adverb meaning with great effort; "hardly" means barely, which does not fit.` };
                    }
                    const [adj, adv, nouns, verbs] = rng.pick(PAIRS.filter(p => p[3]));
                    if (t === 3 || t === 4) {   // adverb needed after an action verb
                        const v = rng.pick(verbs);
                        const q = adj === 'good' && rng.bool() ? `${name} did ${HW.blank} on the test.` : `${name} ${v} ${HW.blank}${rng.pick(['', ' yesterday', ' at the concert', ' in class']).replace(' at the concert', verbs.includes('sang') ? ' at the concert' : '')}.`;
                        return { q, topic: adj, ans: HW.mc(rng, adv, [adj, adv], { keepOrder: true, inline: true }), sol: `The word tells how ${name} ${/did/.test(q) ? 'did' : v.split(' ')[0]} — it describes a verb, so the adverb "${adv}" is right, not the adjective "${adj}".` };
                    }
                    const n = rng.pick(nouns);
                    return { q: `${name} ${rng.pick(['is', 'was'])} ${HW.an(adj)} ${HW.blank} ${n}.`, topic: adj, ans: HW.mc(rng, adj, [adj, adv], { keepOrder: true, inline: true }), sol: `The word describes the noun "${n}", so the adjective "${adj}" is right, not the adverb "${adv}".` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Read the sentence, then decide if the statement is true or false.',
                gen(rng) {
                    const x = build(rng, anyType(rng));
                    const t = rng.int(0, 3);
                    const words = x.s.replace(/\./, '').split(' ').filter(w => w !== x.adv && !/^(the|a|an|my|our|is|was|were|will)$/i.test(w) && !SUBJ.includes(w));
                    let claim, truth, why;
                    if (t === 0) { claim = `"${x.adv}" is an adverb.`; truth = true; why = `"${S(x.adv)}" tells ${ASKS[x.type].toLowerCase().replace('?', '')} and describes "${x.mod}".`; }
                    else if (t === 1) { const o = rng.pick(words.filter(w => !/^\w+ly$/.test(w))); claim = `"${o}" is an adverb.`; truth = false; why = `"${S(o)}" is not an adverb; the adverb is "${x.adv}".`; }
                    else if (t === 2) { const other = rng.pick(TYPES.filter(k => k !== x.type)); const ask = rng.bool() ? x.type : other; claim = `"${x.adv}" answers the question "${ASKS[ask]}".`; truth = ask === x.type; why = `"${S(x.adv)}" answers "${ASKS[x.type]}" — it is an adverb of ${x.type.toLowerCase()}.`; }
                    else { const ends = /ly$/.test(x.adv); claim = `"${x.adv}" ends in -ly, like most adverbs.`; truth = ends; why = ends ? `Many adverbs are made by adding -ly.` : `"${S(x.adv)}" is an adverb even though it does not end in -ly.`; }
                    return { q: `<i>${x.s}</i><br>${claim}`, topic: x.adv, ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'compare', name: 'Comparing adverbs', level: 3,
                directions: 'Write the missing form of the adverb.',
                gen(rng) {
                    const [pos, comp, sup, rule] = rng.pick(CMP), v = CMP_VERB[pos];
                    const a = rng.pick(NAMES), b = rng.pick(NAMES.filter(n => n !== a));
                    const deg = rng.int(1, 2);
                    const q = rng.pick([
                        deg === 1 ? `${a} ${v} ${pos}. ${b} ${v} even ${HW.blank} than ${a}.` : `${a} ${v} ${pos}, but of everyone in the class, ${b} ${v} the ${HW.blank}.`,
                        `${pos} → ${deg === 1 ? HW.blank + ' → ' + sup : comp + ' → ' + HW.blank}`,
                    ]);
                    const ansW = deg === 1 ? comp : sup;
                    return { q, topic: pos, ans: HW.text(ansW, [ansW, 'the ' + ansW]), sol: CMP_RULES[rule] };
                },
            },
            {
                id: 'fix', name: 'Fix the sentence', level: 3,
                directions: 'An adjective is used where an adverb is needed. Rewrite the sentence correctly.',
                gen(rng) {
                    const name = rng.pick(NAMES);
                    if (rng.bool(0.25)) {
                        const [adj, nouns] = rng.pick(REALLY), n = rng.pick(nouns);
                        const right = `That was a really ${adj} ${n}.`;
                        return { q: `<i>${right.replace('really', 'real')}</i>`, topic: 'really', ans: HW.rewrite(right), sol: `"${S(adj)}" is an adjective, and only an adverb (really) can describe an adjective.` };
                    }
                    const [adv, adj, verbs] = rng.pick(MANNER.filter(m => m[0] !== m[1]));
                    const v = rng.pick(verbs), tail = rng.pick(['', ' yesterday', ' in class', ' at the party']);
                    const right = adv === 'well' && rng.bool() ? `${name} did well on the test.` : `${name} ${v} ${adv}${tail}.`;
                    return { q: `<i>${right.replace(adv, adj)}</i>`, topic: adv, ans: HW.rewrite(right), sol: `The word tells how ${name} ${/did well/.test(right) ? 'did' : v.split(' ')[0]}, so it must be the adverb "${adv}", not the adjective "${adj}".` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one complete sentence that uses the adverb. Underline the adverb and circle the word it describes.',
                gen(rng) {
                    const x = build(rng, anyType(rng));
                    return {
                        q: `Adverb: <b>${x.adv}</b> (an adverb of ${x.type.toLowerCase()})`, topic: x.adv,
                        ans: HW.open(mark(x.s, x.adv, HW.u), [`Uses "${x.adv}" as an adverb that tells ${ASKS[x.type].toLowerCase().replace('?', '')}`, 'Starts with a capital letter and ends with an end mark', 'The adverb is underlined and the word it describes is circled'], { lines: 2 }),
                    };
                },
            },
        ],
        assignment: [['find-adverb', 6], ['adverb-type', 6], ['adj-or-adv', 4], ['form-adverb', 6], ['modifies', 4], ['modifies-kind', 4], ['choose-word', 7], ['tf', 4], ['compare', 3], ['fix', 4], ['write', 2]],
    });
})();
