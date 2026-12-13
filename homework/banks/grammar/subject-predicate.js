/* Homework: Subject & Predicate — grammar/sentence-structure/subject-predicate.html
   Who or what the sentence is about (subject) and what the subject does or is (predicate);
   simple vs complete subject and predicate; time phrases; fragments missing a part. */
(function () {
    'use strict';

    // ── Subjects: [complete subject, simple subject, kind] ─────────────────
    // kind: 'person' | 'animal' | 'pronoun'.  Every complete subject ends in its simple subject.
    const SUBJECTS = [
        ['The tall girl', 'girl', 'person'], ['My little brother', 'brother', 'person'], ['Our new teacher', 'teacher', 'person'],
        ['The friendly crossing guard', 'guard', 'person'], ['A young boy in a red cap', 'boy', 'person'], ['The two sisters', 'sisters', 'person'],
        ['My grandmother', 'grandmother', 'person'], ['The excited children', 'children', 'person'], ['Our funny neighbor', 'neighbor', 'person'],
        ['The tired firefighter', 'firefighter', 'person'], ['A curious student', 'student', 'person'], ['The whole team', 'team', 'person'],
        ['The patient nurse', 'nurse', 'person'], ['The old sailor', 'sailor', 'person'], ['My best friend', 'friend', 'person'],
        ['The quiet librarian', 'librarian', 'person'], ['Three noisy campers', 'campers', 'person'], ['The baker with the white hat', 'baker', 'person'],
        ['The big brown dog', 'dog', 'animal'], ['A tiny gray mouse', 'mouse', 'animal'], ['The hungry cat', 'cat', 'animal'],
        ['The sleepy puppy', 'puppy', 'animal'], ['A bright green frog', 'frog', 'animal'], ['The fluffy rabbit', 'rabbit', 'animal'],
        ['Two playful kittens', 'kittens', 'animal'], ['The brave little squirrel', 'squirrel', 'animal'], ['The spotted pony', 'pony', 'animal'],
        ['A clever raccoon', 'raccoon', 'animal'], ['The striped kitten', 'kitten', 'animal'], ['Our old goat', 'goat', 'animal'],
    ];
    const PRONOUNS = ['She', 'He', 'They', 'We', 'I'];
    // ── Predicates: [complete predicate, simple predicate (verb), who may do it] ──
    const PREDICATES = [
        ['ran across the yard', 'ran', 'any'], ['slept under the kitchen table', 'slept', 'any'], ['waited by the front door', 'waited', 'any'],
        ['jumped over the muddy puddle', 'jumped', 'any'], ['found a shiny coin', 'found', 'any'], ['hid behind the couch', 'hid', 'any'],
        ['watched the parade', 'watched', 'any'], ['climbed the old oak tree', 'climbed', 'any'], ['splashed in the pond', 'splashed', 'any'],
        ['ate every cookie on the plate', 'ate', 'any'], ['chased the red ball', 'chased', 'any'], ['sat on the porch steps', 'sat', 'any'],
        ['raced down the hill', 'raced', 'any'], ['dug a hole in the garden', 'dug', 'any'], ['walked slowly to the barn', 'walked', 'any'],
        ['looked out the window', 'looked', 'any'], ['rested in the warm sun', 'rested', 'any'], ['followed the path to the lake', 'followed', 'any'],
        ['read a book about dinosaurs', 'read', 'person'], ['painted the fence blue', 'painted', 'person'], ['fixed the broken bike', 'fixed', 'person'],
        ['baked a chocolate cake', 'baked', 'person'], ['wrote a letter to Grandpa', 'wrote', 'person'], ['built a snow fort', 'built', 'person'],
        ['played the piano softly', 'played', 'person'], ['scored the winning goal', 'scored', 'person'], ['planted tomatoes in the garden', 'planted', 'person'],
        ['cleaned the messy garage', 'cleaned', 'person'], ['sang a song about the sea', 'sang', 'person'], ['drew a map of the town', 'drew', 'person'],
        ['carried the heavy boxes upstairs', 'carried', 'person'], ['counted the stars', 'counted', 'person'], ['opened the birthday present', 'opened', 'person'],
        ['whispered a secret', 'whispered', 'person'], ['practiced the trumpet', 'practiced', 'person'], ['swept the kitchen floor', 'swept', 'person'],
    ];
    const TIME = ['Every morning', 'After lunch', 'Last night', 'On Saturday', 'In the afternoon', 'Yesterday', 'Before dinner', 'During the storm', 'At noon', 'Last summer'];
    const END_TIME = ['yesterday', 'last night', 'after school', 'this morning', 'on Sunday', 'before dinner'];

    const pickSubject = rng => {
        if (rng.bool(0.15)) { const p = rng.pick(PRONOUNS); return { full: p, simple: p, kind: 'pronoun' }; }
        const [full, simple, kind] = rng.pick(SUBJECTS);
        return { full, simple, kind };
    };
    const pickPredicate = (rng, subj) => {
        const ok = PREDICATES.filter(p => p[2] === 'any' || subj.kind !== 'animal');
        const [full, verb] = rng.pick(ok);
        return { full, verb };
    };
    const sentence = rng => {
        const s = pickSubject(rng), p = pickPredicate(rng, s);
        return { s: `${s.full} ${p.full}.`, subj: s, pred: p };
    };
    const lc = w => w.charAt(0).toLowerCase() + w.slice(1);
    // "Write the complete subject": accept the subject with or without a capital (loose does that already).
    const subjAns = s => HW.text(s.full, [s.full]);

    // Fragments and complete sentences for "what is missing?"
    const NO_SUBJECT = ['Went to the store after school.', 'Barked at the mail carrier all morning.', 'Jumped into the cold lake.', 'Baked cookies for the whole class.', 'Painted the old fence yesterday.', 'Ran all the way home.', 'Found a lost kitten in the park.', 'Climbed to the top of the hill.', 'Waited for the bus in the rain.', 'Sang loudly in the shower.', 'Fixed the flat tire in ten minutes.', 'Slept through the thunderstorm.', 'Built a tall tower of blocks.', 'Chased the squirrel up a tree.', 'Forgot the lunch box on the bus.', 'Planted sunflowers along the fence.'];
    const NO_PREDICATE = ['The beautiful sunset.', 'My noisy little brother.', 'The brave firefighter with the ladder.', 'A huge slice of pizza.', 'The tall basketball player.', 'Our class hamster.', 'The red kite in the tree.', 'The cheerful crossing guard.', 'A box of crayons.', 'The ice cream truck on our street.', 'My muddy soccer cleats.', 'The baby elephant at the zoo.', 'The shiny new bicycle.', 'A plate of warm pancakes.', 'The giggling twins.', 'The purple umbrella by the door.'];
    const FIX_SUBJECT = { 'Went to the store after school.': 'Dad went to the store after school.', 'Barked at the mail carrier all morning.': 'The dog barked at the mail carrier all morning.', 'Jumped into the cold lake.': 'The swimmers jumped into the cold lake.', 'Baked cookies for the whole class.': 'Our teacher baked cookies for the whole class.', 'Painted the old fence yesterday.': 'My uncle painted the old fence yesterday.', 'Ran all the way home.': 'I ran all the way home.', 'Found a lost kitten in the park.': 'Two girls found a lost kitten in the park.', 'Climbed to the top of the hill.': 'The hikers climbed to the top of the hill.', 'Waited for the bus in the rain.': 'We waited for the bus in the rain.', 'Sang loudly in the shower.': 'My brother sang loudly in the shower.', 'Fixed the flat tire in ten minutes.': 'The mechanic fixed the flat tire in ten minutes.', 'Slept through the thunderstorm.': 'The baby slept through the thunderstorm.', 'Built a tall tower of blocks.': 'My cousin built a tall tower of blocks.', 'Chased the squirrel up a tree.': 'Our puppy chased the squirrel up a tree.', 'Forgot the lunch box on the bus.': 'Leo forgot the lunch box on the bus.', 'Planted sunflowers along the fence.': 'The gardener planted sunflowers along the fence.' };
    const FIX_PREDICATE = { 'The beautiful sunset.': 'The beautiful sunset glowed over the lake.', 'My noisy little brother.': 'My noisy little brother banged on his drum.', 'The brave firefighter with the ladder.': 'The brave firefighter with the ladder rescued the cat.', 'A huge slice of pizza.': 'A huge slice of pizza fell on the floor.', 'The tall basketball player.': 'The tall basketball player scored twenty points.', 'Our class hamster.': 'Our class hamster escaped from its cage.', 'The red kite in the tree.': 'The red kite in the tree flapped in the wind.', 'The cheerful crossing guard.': 'The cheerful crossing guard waved at every car.', 'A box of crayons.': 'A box of crayons spilled across the desk.', 'The ice cream truck on our street.': 'The ice cream truck on our street played a happy song.', 'My muddy soccer cleats.': 'My muddy soccer cleats sat by the back door.', 'The baby elephant at the zoo.': 'The baby elephant at the zoo sprayed water everywhere.', 'The shiny new bicycle.': 'The shiny new bicycle leaned against the wall.', 'A plate of warm pancakes.': 'A plate of warm pancakes waited on the table.', 'The giggling twins.': 'The giggling twins hid under the blanket.', 'The purple umbrella by the door.': 'The purple umbrella by the door belongs to my aunt.' };

    HW.register({
        id: 'grammar/subject-predicate',
        subject: 'Grammar', icon: '👤', title: 'Subject & Predicate',
        page: 'grammar/sentence-structure/subject-predicate.html',
        color: '#1971c2',
        reminder: 'The subject tells who or what the sentence is about. The predicate tells what the subject does or is. The simple subject is the main noun or pronoun; the simple predicate is the main verb.',
        practice: [
            {
                id: 'find-subject', name: 'Find the complete subject', level: 1,
                directions: 'Write the complete subject of the sentence (who or what the sentence is about, with all its describing words).',
                gen(rng) {
                    const { s, subj, pred } = sentence(rng);
                    return { q: s, topic: subj.simple, ans: subjAns(subj), sol: `Ask "Who or what ${pred.full}?" — ${subj.full}.` };
                },
            },
            {
                id: 'find-predicate', name: 'Find the complete predicate', level: 1,
                directions: 'Write the complete predicate of the sentence (what the subject did, with all the words that go with it).',
                gen(rng) {
                    const { s, subj, pred } = sentence(rng);
                    return { q: s, topic: pred.verb, ans: HW.text(pred.full), sol: `Ask "What did ${lc(subj.full)} do?" — ${pred.full}.` };
                },
            },
            {
                id: 'part-name', name: 'Subject or predicate?', level: 1,
                directions: 'Is the underlined part the subject or the predicate?',
                gen(rng) {
                    const { subj, pred } = sentence(rng);
                    const isSubj = rng.bool();
                    const q = isSubj ? `${HW.u(subj.full)} ${pred.full}.` : `${subj.full} ${HW.u(pred.full)}.`;
                    return {
                        q, topic: isSubj ? subj.simple : pred.verb,
                        ans: HW.choice2(isSubj ? 'Subject' : 'Predicate', ['Subject', 'Predicate']),
                        sol: isSubj ? `"${subj.full}" tells who or what the sentence is about, so it is the subject.` : `"${pred.full}" tells what the subject did, so it is the predicate.`,
                    };
                },
            },
            {
                id: 'simple-subject', name: 'Find the simple subject', level: 2,
                directions: 'Write the simple subject — the main noun or pronoun, without its describing words.',
                gen(rng) {
                    for (;;) {
                        const { s, subj } = sentence(rng);
                        if (subj.kind === 'pronoun') continue;
                        return { q: s, topic: subj.simple, ans: HW.text(subj.simple), sol: `The complete subject is "${subj.full}"; its main noun is <b>${subj.simple}</b>.` };
                    }
                },
            },
            {
                id: 'simple-predicate', name: 'Find the simple predicate', level: 2,
                directions: 'Write the simple predicate — the main verb only.',
                gen(rng) {
                    const { s, pred } = sentence(rng);
                    return { q: s, topic: pred.verb, ans: HW.text(pred.verb), sol: `The complete predicate is "${pred.full}"; the verb is <b>${pred.verb}</b>.` };
                },
            },
            {
                id: 'which-part', name: 'Which part is it?', level: 2,
                directions: 'Choose the words that make up the part named in the question.',
                gen(rng) {
                    for (;;) {
                        const { s, subj, pred } = sentence(rng);
                        if (subj.kind === 'pronoun') continue;
                        const want = rng.pick(['complete subject', 'simple subject', 'complete predicate', 'simple predicate']);
                        const all = { 'complete subject': subj.full, 'simple subject': subj.simple, 'complete predicate': pred.full, 'simple predicate': pred.verb };
                        const correct = all[want];
                        const wrong = Object.keys(all).filter(k => k !== want).map(k => all[k]);
                        return {
                            q: `${s}<br>What is the <b>${want}</b>?`, topic: subj.simple,
                            ans: HW.mc(rng, correct, wrong),
                            sol: want.startsWith('simple') ? `The ${want} is just the ${want.endsWith('subject') ? 'main noun' : 'main verb'}: ${correct}.` : `The ${want} is ${want.endsWith('subject') ? 'the noun and all its describing words' : 'the verb and all the words that go with it'}: ${correct}.`,
                        };
                    }
                },
            },
            {
                id: 'time-phrase', name: 'Watch out for time phrases', level: 2,
                directions: 'A time phrase at the start is not part of the subject. Write the complete subject.',
                gen(rng) {
                    for (;;) {
                        const { subj, pred } = sentence(rng);
                        if (subj.kind === 'pronoun') continue;
                        const t = rng.pick(TIME);
                        const q = `${t}, ${lc(subj.full)} ${pred.full}.`;
                        return { q, topic: subj.simple, ans: HW.text(subj.full, [subj.full, lc(subj.full)]), sol: `"${t}" only tells when; the subject is ${lc(subj.full)}.` };
                    }
                },
            },
            {
                id: 'missing', name: 'What is missing?', level: 2,
                directions: 'Is this a complete sentence? If not, which part is missing?',
                gen(rng) {
                    const kind = rng.pick(['complete', 'subject', 'predicate']);
                    let q;
                    if (kind === 'complete') { const { subj, pred } = sentence(rng); q = rng.bool(0.4) ? `${subj.full} ${pred.full} ${rng.pick(END_TIME)}.` : `${subj.full} ${pred.full}.`; }
                    else q = rng.pick(kind === 'subject' ? NO_SUBJECT : NO_PREDICATE);
                    const label = { complete: 'Complete sentence', subject: 'Missing a subject', predicate: 'Missing a predicate' };
                    return {
                        q: `<i>${q}</i>`, topic: kind === 'complete' ? undefined : q,
                        ans: HW.mc(rng, label[kind], Object.values(label), { keepOrder: true }),
                        sol: kind === 'complete' ? 'It has both a subject (who or what) and a predicate (what happened).' : kind === 'subject' ? 'It tells what happened but not who or what did it.' : 'It names who or what but never tells what happened.',
                    };
                },
            },
            {
                id: 'fix-fragment', name: 'Fix the fragment', level: 3,
                directions: 'Add the missing part to make a complete sentence. Underline the part you added.',
                gen(rng) {
                    const sub = rng.bool();
                    const frag = rng.pick(sub ? NO_SUBJECT : NO_PREDICATE);
                    const fixed = sub ? FIX_SUBJECT[frag] : FIX_PREDICATE[frag];
                    const added = sub ? fixed.slice(0, fixed.length - frag.length).trim() : fixed.slice(frag.length - 1).replace(/\.$/, '').trim();
                    const sample = sub ? `<u>${added}</u> ${lc(frag)}` : `${frag.replace(/\.$/, '')} <u>${added}</u>.`;
                    return {
                        q: `<i>${frag}</i>`, topic: frag,
                        ans: HW.open(sample, [sub ? 'Adds a subject that tells who or what' : 'Adds a predicate with a verb that tells what happened', 'Starts with a capital letter and ends with a period'], { lines: 2 }),
                    };
                },
            },
            {
                id: 'split', name: 'Split the sentence', level: 3,
                directions: 'Write the complete subject, then a comma, then the complete predicate.',
                gen(rng) {
                    const { subj, pred } = sentence(rng);
                    const tail = rng.bool(0.4) ? ' ' + rng.pick(END_TIME) : '';
                    const predicate = pred.full + tail;
                    return { q: `${subj.full} ${predicate}.`, topic: subj.simple, ans: HW.seq([subj.full, predicate]), sol: `Subject: ${subj.full} | Predicate: ${predicate}${tail ? ' (the time words at the end belong to the predicate)' : ''}.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write a complete sentence that uses the given part. Draw one line under the subject and two lines under the predicate.',
                gen(rng) {
                    const giveSubj = rng.bool();
                    const { subj, pred } = sentence(rng);
                    return {
                        q: giveSubj ? `Subject: <b>${subj.full}</b>` : `Predicate: <b>${pred.full}</b>`, topic: giveSubj ? subj.simple : pred.verb,
                        ans: HW.open(`<u>${subj.full}</u> <u><u>${pred.full}</u></u>.`, [giveSubj ? 'Adds a predicate that tells what the subject did' : 'Adds a subject that tells who or what', 'Capital letter at the start, period at the end', 'Subject and predicate are marked correctly'], { lines: 2 }),
                    };
                },
            },
        ],
        assignment: [['find-subject', 6], ['find-predicate', 5], ['part-name', 5], ['simple-subject', 6], ['simple-predicate', 6], ['which-part', 5], ['time-phrase', 4], ['missing', 5], ['fix-fragment', 3], ['split', 3], ['write', 2]],
    });
})();
