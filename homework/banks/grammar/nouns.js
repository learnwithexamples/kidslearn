/* Homework: Nouns — grammar/parts-of-speech/nouns.html
   People, places, things and ideas; common vs proper; plurals; concrete vs abstract; collective nouns. */
(function () {
    'use strict';

    // ── Word banks ───────────────────────────────────────────────────────
    const PEOPLE = ['teacher', 'doctor', 'baker', 'farmer', 'nurse', 'pilot', 'coach', 'artist', 'firefighter', 'librarian', 'dentist', 'chef', 'grandmother', 'neighbor', 'student', 'mail carrier'];
    const PLACES = ['kitchen', 'park', 'library', 'garden', 'beach', 'classroom', 'museum', 'garage', 'bakery', 'playground', 'forest', 'station', 'market', 'barn', 'gym', 'hallway'];
    const THINGS = ['basket', 'ladder', 'lantern', 'kite', 'puzzle', 'backpack', 'trumpet', 'blanket', 'hammer', 'bucket', 'notebook', 'camera', 'skateboard', 'umbrella', 'violin', 'wagon'];
    const IDEAS = ['courage', 'kindness', 'freedom', 'happiness', 'honesty', 'friendship', 'patience', 'bravery', 'hope', 'wisdom', 'curiosity', 'fear', 'joy', 'trust', 'pride', 'peace'];
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const CITIES = ['Chicago', 'Denver', 'Boston', 'Seattle', 'Atlanta', 'Houston', 'Toronto', 'Madrid', 'Tokyo', 'Cairo', 'Lima', 'Dublin', 'Nairobi', 'Sydney', 'Paris', 'Miami'];
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const MONTHS = ['January', 'February', 'March', 'April', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const HOLIDAYS = ['Thanksgiving', 'Halloween', 'New Year’s Day', 'Earth Day', 'Independence Day', 'Valentine’s Day'];
    const LANDMARKS = ['the Grand Canyon', 'Lake Erie', 'the Amazon River', 'Mount Everest', 'the Pacific Ocean', 'Yellowstone', 'the Sahara Desert', 'Niagara Falls', 'the Rocky Mountains', 'the Nile River'];
    const PETS = ['Biscuit', 'Shadow', 'Pepper', 'Mochi', 'Rusty', 'Luna', 'Waffles', 'Ginger'];
    const PROPER = [...NAMES, ...CITIES, ...DAYS, ...MONTHS, ...HOLIDAYS, ...LANDMARKS.map(l => l.replace(/^the /, '')), ...PETS, 'Africa', 'Canada', 'Mexico', 'Brazil', 'Main Street', 'Oak Avenue', 'Lincoln School', 'Jupiter', 'Mars'];
    const COMMON = [...PEOPLE, ...PLACES, ...THINGS, 'river', 'mountain', 'ocean', 'city', 'street', 'school', 'month', 'holiday', 'planet', 'dog', 'country', 'lake'];

    // Plurals: [singular, plural, rule]
    const RULES = {
        s: 'Most nouns just add -s.',
        es: 'Nouns ending in s, x, z, ch or sh add -es.',
        ies: 'A consonant + y changes y to i and adds -es.',
        ys: 'A vowel + y just adds -s.',
        ves: 'Most nouns ending in f or fe change to -ves.',
        irregular: 'This noun has a special plural you must remember.',
        oes: 'Some nouns ending in o add -es.',
    };
    const PLURALS = [
        ['cat', 'cats', 's'], ['book', 'books', 's'], ['tree', 'trees', 's'], ['river', 'rivers', 's'], ['pencil', 'pencils', 's'], ['window', 'windows', 's'], ['cloud', 'clouds', 's'], ['apple', 'apples', 's'], ['bridge', 'bridges', 's'], ['flower', 'flowers', 's'], ['rocket', 'rockets', 's'], ['shoe', 'shoes', 's'],
        ['box', 'boxes', 'es'], ['dish', 'dishes', 'es'], ['bus', 'buses', 'es'], ['watch', 'watches', 'es'], ['fox', 'foxes', 'es'], ['bench', 'benches', 'es'], ['brush', 'brushes', 'es'], ['glass', 'glasses', 'es'], ['peach', 'peaches', 'es'], ['dress', 'dresses', 'es'], ['wish', 'wishes', 'es'], ['buzz', 'buzzes', 'es'], ['lunch', 'lunches', 'es'], ['tax', 'taxes', 'es'],
        ['baby', 'babies', 'ies'], ['city', 'cities', 'ies'], ['puppy', 'puppies', 'ies'], ['story', 'stories', 'ies'], ['berry', 'berries', 'ies'], ['party', 'parties', 'ies'], ['family', 'families', 'ies'], ['cherry', 'cherries', 'ies'], ['pony', 'ponies', 'ies'], ['lady', 'ladies', 'ies'], ['bunny', 'bunnies', 'ies'], ['library', 'libraries', 'ies'],
        ['toy', 'toys', 'ys'], ['key', 'keys', 'ys'], ['monkey', 'monkeys', 'ys'], ['day', 'days', 'ys'], ['boy', 'boys', 'ys'], ['turkey', 'turkeys', 'ys'], ['valley', 'valleys', 'ys'], ['tray', 'trays', 'ys'],
        ['knife', 'knives', 'ves'], ['leaf', 'leaves', 'ves'], ['wolf', 'wolves', 'ves'], ['shelf', 'shelves', 'ves'], ['half', 'halves', 'ves'], ['life', 'lives', 'ves'], ['calf', 'calves', 'ves'], ['loaf', 'loaves', 'ves'], ['wife', 'wives', 'ves'], ['thief', 'thieves', 'ves'],
        ['child', 'children', 'irregular'], ['mouse', 'mice', 'irregular'], ['tooth', 'teeth', 'irregular'], ['foot', 'feet', 'irregular'], ['man', 'men', 'irregular'], ['woman', 'women', 'irregular'], ['goose', 'geese', 'irregular'], ['person', 'people', 'irregular'], ['ox', 'oxen', 'irregular'], ['sheep', 'sheep', 'irregular'], ['deer', 'deer', 'irregular'], ['fish', 'fish', 'irregular'],
        ['potato', 'potatoes', 'oes'], ['tomato', 'tomatoes', 'oes'], ['hero', 'heroes', 'oes'], ['echo', 'echoes', 'oes'],
    ];
    // A wrong spelling that is not a real word, for "which plural is spelled correctly?"
    const WRONG = {
        s: w => [w + 'es', w + 'ies'], es: w => [w + 's', w.slice(0, -1) + 'ies'],
        ies: w => [w + 's', w + 'es'], ys: w => [w.slice(0, -1) + 'ies', w + 'es'],
        ves: w => [w + 's', w.replace(/fe?$/, 'fs')], oes: w => [w + 's', w.slice(0, -1) + 'ies'],
        irregular: w => [w + 's', w + 'es'],
    };
    const REAL = new Set(['fishes', 'peoples', 'buses', 'calfs', 'lifes', 'knifes', 'wolfs', 'leafs', 'halfs', 'loafs', 'thiefs']);  // never offer these as "wrong"
    const CONCRETE = ['apple', 'thunder', 'blanket', 'perfume', 'sandpaper', 'whistle', 'pizza', 'feather', 'rain', 'drum', 'honey', 'bicycle', 'snow', 'bell', 'lemon', 'kitten', 'smoke', 'pillow', 'ocean', 'cookie', 'mirror', 'guitar', 'puddle', 'bread'];
    const ABSTRACT = ['courage', 'kindness', 'freedom', 'happiness', 'honesty', 'friendship', 'patience', 'bravery', 'hope', 'wisdom', 'curiosity', 'fear', 'joy', 'trust', 'pride', 'peace', 'luck', 'anger', 'beauty', 'truth', 'love', 'memory', 'talent', 'justice'];
    const COLLECTIVE = [['flock', 'birds'], ['herd', 'cows'], ['swarm', 'bees'], ['pack', 'wolves'], ['school', 'fish'], ['pride', 'lions'], ['litter', 'puppies'], ['colony', 'ants'], ['pod', 'whales'], ['team', 'players'], ['class', 'students'], ['crowd', 'people'], ['fleet', 'ships'], ['bunch', 'grapes'], ['deck', 'cards'], ['bouquet', 'flowers'], ['choir', 'singers'], ['orchestra', 'musicians'], ['crew', 'sailors'], ['jury', 'jurors'], ['army', 'soldiers'], ['troop', 'scouts'], ['gaggle', 'geese'], ['stack', 'pancakes'], ['library', 'books'], ['band', 'musicians'], ['galaxy', 'stars'], ['forest', 'trees']];
    const COLL_WORDS = [...new Set(COLLECTIVE.map(c => c[0]))];

    const S = s => HW.cap(s);
    const nounsSentence = (rng) => {
        const person = rng.pick(PEOPLE), thing = rng.pick(THINGS), place = rng.pick(PLACES), name = rng.pick(NAMES), idea = rng.pick(IDEAS);
        const t = rng.int(0, 7);
        switch (t) {
            case 0: return { s: `The ${person} carried the ${thing} into the ${place}.`, n: [person, thing, place] };
            case 1: return { s: `${name} left a ${thing} in the ${place}.`, n: [name, thing, place] };
            case 2: return { s: `A ${person} found the ${thing} near the ${place}.`, n: [person, thing, place] };
            case 3: return { s: `${name} showed ${rng.pick(['great', 'real', 'quiet'])} ${idea} in the ${place}.`, n: [name, idea, place] };
            case 4: return { s: `The ${person} and ${name} painted the ${thing}.`, n: [person, name, thing] };
            case 5: return { s: `My ${person} talked about ${idea} with the ${rng.pick(PEOPLE.filter(p => p !== person))}.`, n: [person, idea, 'placeholder'] };
            case 6: return { s: `Every ${rng.pick(DAYS)}, ${name} cleans the ${place}.`, n: ['day', name, place] };
            default: return { s: `The ${thing} fell off the ${rng.pick(['shelf', 'table', 'wall'])} in the ${place}.`, n: [thing, 'x', place] };
        }
    };
    // Read the nouns back from the finished sentence, so the key is exact for every template.
    const NOUN_SET = new Set([...PEOPLE, ...PLACES, ...THINGS, ...IDEAS, 'shelf', 'table', 'wall']);
    const findNouns = rng => {
        for (;;) {
            const { s } = nounsSentence(rng);
            if (/mail carrier/.test(s)) continue;          // two words — keep the answers single words
            const words = s.replace(/[.,]/g, '').split(' ');
            const nouns = words.filter(w => NOUN_SET.has(w) || NAMES.includes(w) || DAYS.includes(w));
            if (nouns.length >= 3 && new Set(nouns).size === nouns.length) return { s, nouns };
        }
    };

    HW.register({
        id: 'grammar/nouns',
        subject: 'Grammar', icon: '📦', title: 'Nouns',
        page: 'grammar/parts-of-speech/nouns.html',
        color: '#7048e8',
        reminder: 'A noun names a person, place, thing or idea. Proper nouns name one particular person, place or thing and always start with a capital letter.',
        practice: [
            {
                id: 'find-nouns', name: 'Find the nouns', level: 1,
                directions: 'Write every noun in the sentence. (Count names and days of the week too.)',
                gen(rng) {
                    const { s, nouns } = findNouns(rng);
                    return { q: s, ans: HW.set(nouns), sol: `${nouns.length} nouns: ${nouns.map(n => /^[A-Z]/.test(n) ? n + ' (proper)' : n).join(', ')}.` };
                },
            },
            {
                id: 'noun-kind', name: 'Person, place, thing or idea?', level: 1,
                directions: 'Is the underlined noun a person, a place, a thing or an idea?',
                gen(rng) {
                    const kind = rng.pick(['person', 'place', 'thing', 'idea']);
                    const word = rng.pick({ person: PEOPLE, place: PLACES, thing: THINGS, idea: IDEAS }[kind]);
                    const frames = {
                        person: [`The ${HW.u(word)} waved to us.`, `We thanked the ${HW.u(word)} for helping.`, `A ${HW.u(word)} works hard every day.`],
                        place: [`We walked to the ${HW.u(word)} after lunch.`, `The ${HW.u(word)} was very quiet today.`, `Meet me at the ${HW.u(word)}.`],
                        thing: [`Please hand me the ${HW.u(word)}.`, `The ${HW.u(word)} is on the top shelf.`, `I bought a new ${HW.u(word)} yesterday.`],
                        idea: [`It takes ${HW.u(word)} to tell the truth.`, `Her ${HW.u(word)} made everyone smile.`, `The story is about ${HW.u(word)}.`],
                    };
                    return {
                        q: rng.pick(frames[kind]), topic: word,
                        ans: HW.mc(rng, S(kind), ['Person', 'Place', 'Thing', 'Idea'], { keepOrder: true, inline: true }),
                        sol: kind === 'idea' ? `You cannot see or touch ${word}; it is an idea (a feeling or quality).` : `${S(word)} names a ${kind}.`,
                    };
                },
            },
            {
                id: 'common-proper', name: 'Common or proper?', level: 1,
                directions: 'Is the noun common or proper?',
                gen(rng) {
                    const proper = rng.bool();
                    const w = proper ? rng.pick(PROPER) : rng.pick(COMMON);
                    return {
                        q: `<b>${w}</b>`, topic: w.toLowerCase(),
                        ans: HW.choice2(proper ? 'Proper' : 'Common', ['Common', 'Proper']),
                        sol: proper ? `${w} names one particular ${/day$/.test(w) ? 'day' : MONTHS.includes(w) ? 'month' : 'person, place or thing'}, so it is proper and capitalized.` : `${S(w)} is a general name, so it is common.`,
                    };
                },
            },
            {
                id: 'capitalize', name: 'Capitalize the proper nouns', level: 2,
                directions: 'Rewrite the sentence with every proper noun capitalized.',
                gen(rng) {
                    const name = rng.pick(NAMES), city = rng.pick(CITIES), day = rng.pick(DAYS), month = rng.pick(MONTHS), pet = rng.pick(PETS), hol = rng.pick(HOLIDAYS), land = rng.pick(LANDMARKS);
                    const name2 = rng.pick(NAMES.filter(n => n !== name)), city2 = rng.pick(CITIES.filter(c => c !== city));
                    const [right, props] = rng.pick([
                        [`${name} flew to ${city} in ${month}.`, [name, city, month]],
                        [`On ${day}, ${name} walked ${pet} to the park.`, [day, name, pet]],
                        [`We celebrate ${hol} every year with my cousins.`, [hol]],
                        [`${name} and ${name2} saw ${land} last ${day}.`, [name, name2, land.replace(/^the /, ''), day]],
                        [`My cousin moved from ${city} to ${city2}.`, [city, city2]],
                        [`${pet} the cat sleeps every ${day} afternoon.`, [pet, day]],
                        [`In ${month}, ${name} visited ${land} with ${name2}.`, [month, name, land.replace(/^the /, ''), name2]],
                    ]);
                    const lower = right.replace(/[A-Z][\w’]*/g, m => m.toLowerCase());
                    const fixed = lower.replace(/^./, c => c.toUpperCase());   // the first word of a sentence is always capitalized
                    return {
                        q: `<i>${fixed}</i>`, ans: HW.rewrite(right),
                        sol: `Proper nouns: ${props.join(', ')}. ${props.length === 1 ? 'It names' : 'Each names'} one particular person, place, day, month or holiday.`,
                    };
                },
            },
            {
                id: 'plural', name: 'Write the plural', level: 2,
                directions: 'Write the plural of the noun.',
                gen(rng) {
                    const [w, p, rule] = rng.pick(PLURALS);
                    const n = rng.int(2, 9);
                    const q = rng.bool(0.5) ? `one ${w} → ${n} ${HW.blank}` : `Write the plural of <b>${w}</b>.`;
                    return { q, topic: w, ans: HW.text(p), sol: RULES[rule] + (w === p ? ' (It stays the same.)' : '') };
                },
            },
            {
                id: 'plural-spelling', name: 'Which plural is spelled correctly?', level: 2,
                directions: 'Choose the plural that is spelled correctly.',
                gen(rng) {
                    for (;;) {
                        const [w, p, rule] = rng.pick(PLURALS);
                        if (w === p) continue;
                        const wrong = WRONG[rule](w).filter(x => x !== p && !REAL.has(x));
                        if (wrong.length < 2) continue;
                        return { q: `More than one <b>${w}</b>:`, topic: w, ans: HW.mc(rng, p, wrong, { inline: true }), sol: RULES[rule] };
                    }
                },
            },
            {
                id: 'concrete-abstract', name: 'Concrete or abstract?', level: 2,
                directions: 'Can you see, hear, touch, smell or taste it? Then it is concrete. If not, it is abstract.',
                gen(rng) {
                    const abstract = rng.bool();
                    const w = abstract ? rng.pick(ABSTRACT) : rng.pick(CONCRETE);
                    return {
                        q: `<b>${w}</b>`, topic: w,
                        ans: HW.choice2(abstract ? 'Abstract' : 'Concrete', ['Concrete', 'Abstract']),
                        sol: abstract ? `You cannot sense ${w} with your five senses, so it is abstract.` : `You can ${rng.pick(['see', 'touch', 'sense'])} ${HW.an(w)} ${w}, so it is concrete.`,
                    };
                },
            },
            {
                id: 'collective', name: 'Collective nouns', level: 3,
                directions: 'A collective noun names a group. Choose the best answer.',
                gen(rng) {
                    const [group, members] = rng.pick(COLLECTIVE);
                    if (rng.bool()) {
                        const wrong = rng.sample(COLL_WORDS.filter(g => g !== group && !COLLECTIVE.some(c => c[0] === g && c[1] === members)), 3);
                        return { q: `A group of ${members} is called a ${HW.blank} of ${members}.`, topic: group, ans: HW.mc(rng, group, wrong, { inline: true }), sol: `A ${group} of ${members}.` };
                    }
                    const wrong = rng.sample([...new Set(COLLECTIVE.filter(c => c[0] !== group).map(c => c[1]))].filter(m => m !== members), 3);
                    return { q: `Which group does the collective noun <b>${group}</b> name?`, topic: group, ans: HW.mc(rng, members, wrong, { inline: true }), sol: `A ${group} is a group of ${members}.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one complete sentence that uses both nouns. Underline each noun.',
                gen(rng) {
                    const a = rng.pick(PROPER.filter(p => !/’/.test(p))), b = rng.pick([...IDEAS, ...THINGS, ...PLACES]);
                    return {
                        q: `Proper noun: <b>${a}</b> &nbsp; Common noun: <b>${b}</b>`, topic: [a.toLowerCase(), b],
                        ans: HW.open(`<u>${a}</u> ${IDEAS.includes(b) ? `showed real <u>${b}</u> yesterday.` : PLACES.includes(b) ? `waited quietly in the <u>${b}</u>.` : `fixed the broken <u>${b}</u>.`}`,
                            ['Uses both nouns', 'Starts with a capital letter and ends with a period', `${a} is capitalized; ${b} is not`], { lines: 2 }),
                    };
                },
            },
        ],
        assignment: [['find-nouns', 8], ['noun-kind', 7], ['common-proper', 6], ['capitalize', 6], ['plural', 9], ['plural-spelling', 4], ['concrete-abstract', 4], ['collective', 3], ['write', 3]],
    });
})();
