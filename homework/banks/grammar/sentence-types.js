/* Homework: Sentence Types — grammar/sentence-structure/sentence-types.html
   Declarative, interrogative, imperative and exclamatory sentences; their purpose and end punctuation;
   the understood "you"; imperative vs exclamatory with "!". */
(function () {
    'use strict';

    const THINGS = ['salt', 'book', 'backpack', 'pencil', 'umbrella', 'basket', 'lunch box', 'jacket', 'blanket', 'map'];
    const PLACES = ['library', 'park', 'kitchen', 'museum', 'gym', 'garden', 'classroom', 'beach', 'hallway', 'barn'];
    const ANIMALS = ['dog', 'cat', 'rabbit', 'hamster', 'puppy', 'kitten', 'parrot', 'goat'];
    const FOODS = ['ice cream', 'pizza', 'pancakes', 'strawberries', 'tacos', 'soup', 'popcorn', 'noodles'];
    const EVENTS = ['movie', 'game', 'concert', 'parade', 'party', 'play', 'race', 'show'];
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo'];
    const ADJ = ['beautiful', 'wonderful', 'huge', 'funny', 'amazing', 'scary', 'delicious', 'exciting', 'tiny', 'strange'];
    const NOUNS = ['day', 'surprise', 'storm', 'cake', 'game', 'idea', 'view', 'mess', 'trip', 'puppy'];

    // ── One sentence of each type, without its end mark ──────────────────────
    const declarative = rng => rng.pick([
        `The ${rng.pick(ANIMALS)} is sleeping in the ${rng.pick(PLACES)}`,
        `${rng.pick(NAMES)} loves ${rng.pick(FOODS)}`,
        `My sister left her ${rng.pick(THINGS)} in the ${rng.pick(PLACES)}`,
        `The ${rng.pick(EVENTS)} starts at ${rng.int(1, 9)} o'clock`,
        `Dogs are loyal animals`,
        `${rng.pick(NAMES.slice(0, 5))} and ${rng.pick(NAMES.slice(5))} walked to the ${rng.pick(PLACES)}`,
        `We eat ${rng.pick(FOODS)} on Fridays`,
        `The ${rng.pick(PLACES)} closes at ${rng.int(4, 9)} PM`,
        `My birthday is in ${rng.pick(['June', 'March', 'October', 'August'])}`,
        `The ${rng.pick(ANIMALS)} likes to chase the ball`,
    ]);
    const interrogative = rng => rng.pick([
        `What time does the ${rng.pick(EVENTS)} start`,
        `Where did you put the ${rng.pick(THINGS)}`,
        `Do you like ${rng.pick(FOODS)}`,
        `How many ${rng.pick(['goats', 'chickens', 'ducks', 'rabbits', 'cows'])} live on the farm`,
        `Who took my ${rng.pick(THINGS)}`,
        `Can we go to the ${rng.pick(PLACES)} after lunch`,
        `Why is the ${rng.pick(ANIMALS)} hiding under the bed`,
        `When does the ${rng.pick(EVENTS)} begin`,
        `Is ${rng.pick(NAMES)} coming to the ${rng.pick(EVENTS)}`,
        `Did you finish your homework`,
    ]);
    const imperative = rng => rng.pick([
        `Please pass the ${rng.pick(THINGS)}`,
        `Close the ${rng.pick(['door', 'window', 'gate'])}`,
        `Put your ${rng.pick(THINGS)} on the shelf`,
        `Be quiet in the ${rng.pick(['library', 'classroom', 'hallway', 'museum', 'kitchen'])}`,
        `Turn off the lights before you leave`,
        `Feed the ${rng.pick(ANIMALS)} before dinner`,
        `Wash your hands before you eat`,
        `Please bring your ${rng.pick(THINGS)} to the ${rng.pick(PLACES)}`,
        `Study hard for your test`,
        `Take the ${rng.pick(ANIMALS)} for a walk`,
    ]);
    const STRONG_IMPERATIVE = ['Stop right there', 'Don\'t touch the stove', 'Get out of the road', 'Put that down right now', 'Hold on tight', 'Stop talking and listen', 'Don\'t open that door', 'Run to the bus', 'Leave the cookies alone', 'Sit down this minute', 'Come here at once', 'Give that back'];
    // [noun, adjective] pairs that sound natural together
    const PAIRS = [['day', 'beautiful'], ['surprise', 'wonderful'], ['storm', 'scary'], ['cake', 'delicious'], ['game', 'exciting'], ['idea', 'clever'], ['view', 'gorgeous'], ['mess', 'terrible'], ['trip', 'long'], ['puppy', 'tiny'], ['castle', 'huge'], ['song', 'lovely'], ['joke', 'funny'], ['hill', 'steep'], ['kitten', 'sweet'], ['book', 'strange']];
    const whatA = rng => { const [n, a] = rng.pick(PAIRS); return `What ${HW.an(a)} ${a} ${n}`; };
    const howAdj = rng => { const [n, a] = rng.pick(PAIRS); return `How ${a} this ${n} is`; };
    const exclamatory = rng => rng.pick([
        whatA(rng),
        howAdj(rng),
        `I can't believe we won the ${rng.pick(['game', 'race', 'contest', 'match'])}`,
        `That was the best ${rng.pick(EVENTS)} ever`,
        `We finally made it to the ${rng.pick(PLACES)}`,
        `I love this ${rng.pick(['song', 'book', 'movie', 'puppy'])} so much`,
        `Hooray, it's snowing`,
        `Wow, the ${rng.pick(ANIMALS)} can do a backflip`,
        `This ${rng.pick(['soup', 'pizza', 'cake', 'pie'])} is incredible`,
        `I am so excited about the ${rng.pick(EVENTS)}`,
    ]);

    const TYPES = ['Declarative', 'Interrogative', 'Imperative', 'Exclamatory'];
    const MAKE = { Declarative: declarative, Interrogative: interrogative, Imperative: imperative, Exclamatory: exclamatory };
    const MARK = { Declarative: '.', Interrogative: '?', Imperative: '.', Exclamatory: '!' };
    const MARK_NAME = { '.': 'period (.)', '?': 'question mark (?)', '!': 'exclamation point (!)' };
    const JOBS = { Declarative: 'make statements', Interrogative: 'ask questions', Imperative: 'give commands or requests', Exclamatory: 'show strong feeling' };
    const JOB = { Declarative: 'makes a statement (tells something)', Interrogative: 'asks a question', Imperative: 'gives a command or makes a request', Exclamatory: 'shows strong feeling' };
    const full = (type, rng) => {
        if (type === 'Imperative' && rng.bool(0.25)) return rng.pick(STRONG_IMPERATIVE) + '!';
        return MAKE[type](rng) + MARK[type];
    };

    // Statements that turn into questions by moving the helping verb to the front.
    const Q_SUBJ = [['The cat', 1], ['The children', 2], ['My brother', 1], ['Grandma', 1], ['The nurse', 1], ['The puppies', 2], ['Omar', 1], ['The twins', 2], ['The campers', 2], ['My cousins', 2], ['Priya', 1], ['The birds', 2], ['We', 2], ['They', 2], ['She', 1], ['He', 1], ['You', 2]];
    const Q_BE = ['sleeping on the sofa', 'ready for the trip', 'late again', 'hungry', 'at the party', 'in the garden', 'coming to dinner', 'reading a mystery', 'too loud', 'waiting outside'];
    const Q_MODAL = ['ride a bike', 'swim across the pool', 'join the team', 'play outside', 'bring the cake', 'open the gate', 'find the way home', 'carry the boxes'];
    const Q_PERF = ['finished the homework', 'eaten lunch', 'left for school', 'seen the new puppy', 'cleaned the room', 'found the keys'];
    const qParts = rng => {
        const [subj, num] = rng.pick(Q_SUBJ);
        const kind = rng.pick(['be', 'be', 'modal', 'perf']);
        if (kind === 'be') return [subj, rng.pick(num === 1 ? ['is', 'was'] : ['are', 'were']), rng.pick(Q_BE)];
        if (kind === 'modal') return [subj, rng.pick(['can', 'will']), rng.pick(Q_MODAL)];
        return [subj, num === 1 ? 'has' : 'have', rng.pick(Q_PERF)];
    };
    const lcPron = w => /^(The|My|Your|We|They|She|He|You|I)\b/.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;   // names keep their capital
    const toQuestion = ([subj, aux, rest]) => `${HW.cap(aux)} ${lcPron(subj)} ${rest}?`;

    // Declarative → exclamatory: "The day is beautiful." → "What a beautiful day!"
    const EXCL_PAIRS = PAIRS;
    // "You should … ." → imperative "… ."
    const SHOULD = ['close the door', 'feed the fish', 'wash the dishes', 'put on your coat', 'finish your homework', 'clean your room', 'call your grandmother', 'water the plants', 'turn off the TV', 'pack your bag', 'brush your teeth', 'lock the gate', 'read the directions', 'wait for the bus', 'share the crayons', 'hang up your jacket'];

    HW.register({
        id: 'grammar/sentence-types',
        subject: 'Grammar', icon: '📝', title: 'Sentence Types',
        page: 'grammar/sentence-structure/sentence-types.html',
        color: '#e8590c',
        reminder: 'Declarative tells (.)  Interrogative asks (?)  Imperative commands or requests (. or !)  Exclamatory shows strong feeling (!)',
        practice: [
            {
                id: 'type-id', name: 'Name the sentence type', level: 1,
                directions: 'Is the sentence declarative, interrogative, imperative or exclamatory?',
                gen(rng) {
                    const type = rng.pick(TYPES);
                    const s = full(type, rng);
                    return { q: s, ans: HW.mc(rng, type, TYPES, { keepOrder: true }), sol: `It ${JOB[type]} and ends with ${MARK_NAME[s.slice(-1)]}, so it is ${type.toLowerCase()}.` };
                },
            },
            {
                id: 'end-mark', name: 'Choose the end mark', level: 1,
                directions: 'Which end mark does the sentence need?',
                gen(rng) {
                    const type = rng.pick(['Declarative', 'Interrogative', 'Exclamatory', 'Declarative', 'Interrogative']);
                    const s = MAKE[type](rng);
                    return { q: `${s} ${HW.blank}`, ans: HW.mc(rng, MARK[type], ['.', '?', '!'], { keepOrder: true, inline: true }), sol: `${type} sentences ${JOBS[type]} and end with ${HW.an(MARK_NAME[MARK[type]])} ${MARK_NAME[MARK[type]]}.` };
                },
            },
            {
                id: 'purpose', name: 'Which type does the job?', level: 1,
                directions: 'Choose the sentence type that fits the description.',
                gen(rng) {
                    const type = rng.pick(TYPES);
                    const asks = rng.pick([
                        `Which type of sentence ${JOB[type]}?`,
                        `A sentence that ${JOB[type]} is called ${HW.blank}.`,
                        `Which type of sentence ${JOB[type]} and ends with ${type === 'Imperative' ? 'a period or an exclamation point' : HW.an(MARK_NAME[MARK[type]]) + ' ' + MARK_NAME[MARK[type]]}?`,
                        `"${full(type, rng)}" is an example of which type?`,
                    ]);
                    return { q: asks, ans: HW.mc(rng, type, TYPES, { keepOrder: true }), sol: `${type} sentences ${JOBS[type]}; they end with ${HW.an(MARK_NAME[MARK[type]])} ${MARK_NAME[MARK[type]]}${type === 'Imperative' ? ' or an exclamation point' : ''}.` };
                },
            },
            {
                id: 'pick-type', name: 'Find the sentence', level: 2,
                directions: 'Choose the sentence that matches the type named.',
                gen(rng) {
                    const type = rng.pick(TYPES);
                    const choices = TYPES.map(t => full(t, rng));
                    const correct = choices[TYPES.indexOf(type)];
                    const label = { Declarative: 'statement (declarative)', Interrogative: 'question (interrogative)', Imperative: 'command or request (imperative)', Exclamatory: 'exclamation (exclamatory)' };
                    return { q: `Which sentence is ${HW.an(label[type])} <b>${label[type]}</b>?`, topic: type, ans: HW.mc(rng, correct, choices.filter(c => c !== correct)), sol: `"${correct}" ${JOB[type]}.` };
                },
            },
            {
                id: 'to-question', name: 'Turn it into a question', level: 2,
                directions: 'Rewrite the statement as a question. Move the helping verb to the front and end with a question mark.',
                gen(rng) {
                    const t = qParts(rng);
                    const statement = `${t[0]} ${t[1]} ${t[2]}.`;
                    return { q: `<i>${statement}</i>`, topic: t[0], ans: HW.rewrite(toQuestion(t)), sol: `"${HW.cap(t[1])}" moves to the front, and a question needs a question mark.` };
                },
            },
            {
                id: 'fix-punct', name: 'Fix the end mark', level: 2,
                directions: 'The end mark is wrong. Rewrite the sentence with the correct end mark.',
                gen(rng) {
                    const isQ = rng.bool(0.6);
                    const body = isQ ? interrogative(rng) : rng.bool() ? whatA(rng) : howAdj(rng);
                    const right = body + (isQ ? '?' : '!');
                    const wrong = body + (isQ ? rng.pick(['.', '!']) : '.');
                    return { q: `<i>${wrong}</i>`, topic: body, ans: HW.rewrite(right), sol: isQ ? 'It asks a question, so it needs a question mark.' : 'It is an exclamation that shows strong feeling, so it needs an exclamation point.' };
                },
            },
            {
                id: 'understood-you', name: 'The understood "you"', level: 2,
                directions: 'True or false: the subject of this sentence is an understood "you".',
                gen(rng) {
                    const imp = rng.bool();
                    if (imp) { const s = full('Imperative', rng); return { q: s, ans: HW.tf(true), sol: 'It is a command: "(You) ' + s.charAt(0).toLowerCase() + s.slice(1) + '" — the subject you is understood.' }; }
                    const subj = rng.pick(['He', 'She', 'Maya', 'The coach', 'My dad', 'Our teacher', 'Jamal']);
                    const act = rng.pick(['closes the door', 'passes the salt', 'feeds the hamster', 'turns off the lights', 'washes the dishes', 'opens the window', 'waters the plants', 'puts the books away']);
                    return { q: `${subj} ${act}.`, ans: HW.tf(false), sol: `This is a statement; its subject is stated: ${subj}.` };
                },
            },
            {
                id: 'imp-vs-excl', name: 'Command or emotion?', level: 2,
                directions: 'Both end with an exclamation point. Is the sentence imperative (a command) or exclamatory (strong feeling)?',
                gen(rng) {
                    const imp = rng.bool();
                    const s = imp ? rng.pick(STRONG_IMPERATIVE) + '!' : exclamatory(rng) + '!';
                    return { q: s, topic: s, ans: HW.choice2(imp ? 'Imperative' : 'Exclamatory', ['Imperative', 'Exclamatory']), sol: imp ? 'It tells someone to do something, so it is a command (imperative).' : 'It shows strong feeling and does not tell anyone to do anything, so it is exclamatory.' };
                },
            },
            {
                id: 'change-type', name: 'Change the sentence type', level: 3,
                directions: 'Rewrite the sentence as the type asked for.',
                gen(rng) {
                    if (rng.bool()) {
                        const [n, a] = rng.pick(EXCL_PAIRS);
                        return { q: `Make it exclamatory, starting with "What": <i>The ${n} is ${a}.</i>`, topic: n, ans: HW.rewrite(`What ${HW.an(a)} ${a} ${n}!`), sol: `"What ${HW.an(a)} ${a} ${n}!" shows strong feeling and ends with an exclamation point.` };
                    }
                    const act = rng.pick(SHOULD);
                    return { q: `Make it imperative (a command): <i>You should ${act}.</i>`, topic: act, ans: HW.rewrite(`${HW.cap(act)}.`), sol: 'A command drops "you should" and starts with the verb; the subject you is understood.' };
                },
            },
            {
                id: 'paragraph', name: 'Find it in the paragraph', level: 3,
                directions: 'Read the four sentences. Choose the one that is the type named.',
                gen(rng) {
                    const type = rng.pick(TYPES);
                    const sents = rng.shuffle(TYPES.map(t => [t, full(t, rng)]));
                    const correct = sents.find(x => x[0] === type)[1];
                    return { q: `<i>${sents.map(x => x[1]).join(' ')}</i><br>Which sentence is <b>${type.toLowerCase()}</b>?`, topic: type, ans: HW.mc(rng, correct, sents.map(x => x[1]).filter(x => x !== correct)), sol: `"${correct}" ${JOB[type]}.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one sentence of the type named about the topic. Use the right end mark.',
                gen(rng) {
                    const type = rng.pick(TYPES);
                    const topic = rng.pick(['dogs', 'pizza', 'the parade', 'the weather', 'your school', 'the holidays', 'soccer', 'the beach', 'rain', 'birthday cakes', 'the library', 'kittens', 'the zoo', 'snow days', 'your best friend', 'the ocean']);
                    const sample = { Declarative: `I think about ${topic} every single day.`, Interrogative: `What do you know about ${topic}?`, Imperative: `Tell me three things about ${topic}.`, Exclamatory: `I love ${topic} so much!` }[type];
                    return { q: `${type} sentence about <b>${topic}</b>`, topic: [type, topic], ans: HW.open(sample, [`It ${JOB[type]}`, `Ends with ${MARK_NAME[MARK[type]]}${type === 'Imperative' ? ' or an exclamation point' : ''}`, 'Starts with a capital letter'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['type-id', 10], ['end-mark', 5], ['purpose', 2], ['pick-type', 5], ['to-question', 5], ['fix-punct', 5], ['understood-you', 4], ['imp-vs-excl', 5], ['change-type', 3], ['paragraph', 3], ['write', 3]],
    });
})();
