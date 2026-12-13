/* Homework: Prepositions — grammar/parts-of-speech/prepositions.html
   Prepositions of place, time and direction; prepositional phrases and their objects;
   at / on / in for times. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];

    // Each entry: preposition, type, and [start of sentence, object phrase] pairs that fit it.
    const P = (prep, type, items) => ({ prep, type, items });
    const ENTRIES = [
        // Place (Where?)
        P('in', 'Place', [['The keys are', 'the drawer'], ['The cat is hiding', 'the box'], ['We ate lunch', 'the kitchen'], ['The flowers grow', 'the garden'], ['My lunch is', 'my backpack']]),
        P('on', 'Place', [['The book is', 'the shelf'], ['The cat sat', 'the table'], ['A bird landed', 'the roof'], ['The clock hangs', 'the wall'], ['The toys are', 'the floor']]),
        P('at', 'Place', [['Someone is', 'the door'], ['We waited', 'the bus stop'], ['The kids played', 'the park'], ['Meet me', 'the corner'], ['Grandma is', 'the bakery']]),
        P('under', 'Place', [['The cat is hiding', 'the bed'], ['The dog sleeps', 'the table'], ['Boats pass', 'the bridge'], ['I found a coin', 'the couch'], ['The ball rolled', 'the car']]),
        P('over', 'Place', [['The picture hangs', 'the fireplace'], ['A lamp hangs', 'the sink'], ['The sign is', 'the door'], ['A rainbow appeared', 'the town']]),
        P('above', 'Place', [['The picture hangs', 'the fireplace'], ['The plane flew', 'the clouds'], ['The shelf is', 'the sink'], ['Stars twinkled', 'the town']]),
        P('below', 'Place', [['The valley lies', 'the mountain'], ['The fish swim', 'the surface'], ['Our apartment is', 'the bakery'], ['Write your name', 'the title']]),
        P('beside', 'Place', [['She sits', 'her best friend'], ['The lamp is', 'the bed'], ['We parked', 'the pool'], ['A path runs', 'the river']]),
        P('between', 'Place', [['She sits', 'her two friends'], ['The ball is', 'the chairs'], ['A note was hidden', 'the pages'], ['The cat squeezed', 'the pillows']]),
        P('behind', 'Place', [['The shed is', 'the house'], ['He hid', 'the curtain'], ['The barn stands', 'the farmhouse'], ['My shoes are', 'the sofa']]),
        P('near', 'Place', [['She lives', 'the school'], ['We sat', 'the window'], ['The ducks stay', 'the pond'], ['The sign is', 'the exit']]),
        P('inside', 'Place', [['The twins slept', 'the tent'], ['The coins are', 'the jar'], ['The horses stay', 'the barn'], ['A bear sleeps', 'the cave']]),
        P('in front of', 'Place', [['The bus stopped', 'the school'], ['A dog sat', 'the gate'], ['She stood', 'the mirror'], ['The car is parked', 'the house']]),
        P('next to', 'Place', [['Sit', 'me'], ['The bakery is', 'the library'], ['My desk is', 'the window'], ['The puppy sleeps', 'the heater']]),
        // Time (When?)
        P('at', 'Time', [['We eat breakfast', '7 AM'], ['The movie starts', 'noon'], ['Lunch is', 'twelve'], ['Meet me', 'three o\'clock'], ['The fireworks begin', 'midnight']]),
        P('on', 'Time', [['My birthday is', 'Monday'], ['The party is', 'Saturday'], ['We leave', 'July 4th'], ['The test is', 'Friday'], ['The fair opens', 'the weekend']]),
        P('in', 'Time', [['School starts', 'September'], ['The flowers bloom', 'the spring'], ['We moved here', '2024'], ['Grandpa was born', '1960'], ['I always eat breakfast', 'the morning']]),
        P('before', 'Time', [["I'll finish", 'dinner'], ['Wash your hands', 'lunch'], ['We left', 'the game'], ['Call me', 'bedtime']]),
        P('after', 'Time', [['We played outside', 'lunch'], ['Call me', 'school'], ['The team celebrated', 'the game'], ['We rested', 'practice']]),
        P('during', 'Time', [['We stayed home', 'the storm'], ['Nobody talked', 'the movie'], ['The lights flickered', 'the night'], ['Zara fell asleep', 'the long drive']]),
        P('until', 'Time', [['The store is open', 'noon'], ['We waited', 'Friday'], ['Stay here', 'dinner'], ['The pool is closed', 'June']]),
        P('since', 'Time', [['She has lived here', '2020'], ['It has rained', 'Monday'], ['Theo has been sick', 'Tuesday'], ['The shop has been closed', 'last year']]),
        P('for', 'Time', [['We studied', 'three hours'], ['They waited', 'two weeks'], ['The baby slept', 'an hour'], ['Omar practiced', 'a month']]),
        P('by', 'Time', [['Finish your homework', 'Friday'], ['Be home', 'six'], ['The bridge will be done', 'spring'], ['Send the letter', 'tomorrow']]),
        // Direction / movement
        P('to', 'Direction', [['We drove', 'the beach'], ['Maya walked', 'school'], ['The bus goes', 'the library'], ['They ran', 'the store']]),
        P('from', 'Direction', [['The cat jumped', 'the chair'], ['He walked home', 'the store'], ['A bird flew away', 'the window'], ['Smoke rose', 'the chimney']]),
        P('into', 'Direction', [['The dog jumped', 'the pool'], ['We walked', 'the room'], ['The kids ran', 'the cave'], ['The frog hopped', 'the water']]),
        P('out of', 'Direction', [['He climbed', 'the car'], ['The cat jumped', 'the box'], ['The kids ran', 'the water'], ['The bird flew', 'the cage']]),
        P('through', 'Direction', [['She walked', 'the park'], ['The train went', 'the tunnel'], ['The ball flew', 'the window'], ['We hiked', 'the forest']]),
        P('across', 'Direction', [['The ball rolled', 'the field'], ['We walked', 'the street'], ['The bridge goes', 'the river'], ['The duck swam', 'the pond']]),
        P('along', 'Direction', [['We walked', 'the river'], ['The dog ran', 'the beach'], ['They rode bikes', 'the fence'], ['The road winds', 'the coast']]),
        P('toward', 'Direction', [['She walked', 'the door'], ['The storm moved', 'the lake'], ['The puppy ran', 'the exit'], ['We headed', 'the mountains']]),
        P('up', 'Direction', [['We climbed', 'the hill'], ['The cat ran', 'the stairs'], ['He walked', 'the ladder'], ['The squirrel scurried', 'the tree']]),
        P('down', 'Direction', [['The ball rolled', 'the hill'], ['We ran', 'the stairs'], ['She walked', 'the street'], ['The water flowed', 'the slide']]),
        P('onto', 'Direction', [['The cat jumped', 'the counter'], ['She stepped', 'the stage'], ['We climbed', 'the bus'], ['The bird hopped', 'the roof']]),
        // Other common prepositions
        P('with', 'Other', [['I played catch', 'my friend'], ['She fixed the shelf', 'a hammer'], ['He shared the pizza', 'his sister'], ['Mix the flour', 'the eggs']]),
        P('without', 'Other', [['He left', 'a coat'], ['She finished the puzzle', 'any help'], ['I cannot read', 'my glasses'], ['They played', 'a ball']]),
        P('about', 'Other', [['This book is', 'dinosaurs'], ['We talked', 'space'], ['The story is', 'a brave knight'], ['The movie is', 'a lost dog']]),
        P('for', 'Other', [['The gift is', 'you'], ['I made a card', 'my mom'], ['Lucas baked cookies', 'the team'], ['This seat is', 'Grandma']]),
        P('of', 'Other', [['We saw a map', 'the city'], ['She ate a bowl', 'soup'], ['He opened a box', 'crayons'], ['I read the first page', 'the book']]),
        P('by', 'Other', [['She made it', 'herself'], ['The book was written', 'a famous author'], ['The sweater was knitted', 'hand'], ['We sat', 'the fire']]),
    ];
    const TYPES = ['Place', 'Time', 'Direction'];
    const ASK = { Place: 'Where?', Time: 'When?', Direction: 'Where to?', Other: 'how, what about or whose' };
    const PREPS = [...new Set(ENTRIES.map(e => e.prep))];
    const TIME_PHRASES = ['after lunch', 'before dinner', 'on Monday', 'in the morning', 'at noon', 'during recess', 'on Saturday', 'after school', 'before breakfast', 'in the afternoon'];
    const noDet = o => o.replace(/^(the|a|an|my|her|his|our|your|their|two) /, '');
    const lastWord = o => o.split(' ').pop();

    /** One sentence with one preposition.  { s, prep, type, phrase, obj, accept } */
    function build(rng, filter = () => true) {
        const e = rng.pick(ENTRIES.filter(filter));
        const [start, obj] = rng.pick(e.items);
        const phrase = `${e.prep} ${obj}`;
        return { s: `${S(start)} ${phrase}.`, prep: e.prep, type: e.type, phrase, obj, objWord: lastWord(obj), accept: [...new Set([lastWord(obj), noDet(obj), obj])], start };
    }
    const mark = (s, w, f) => s.replace(new RegExp(`\\b${w}\\b`), m => f(m));

    // at / on / in for times
    const TIME_RULE = [
        ['at', 'specific times', ['7 AM', 'noon', 'midnight', '3:30', 'nine o\'clock', 'lunchtime', 'sunset']],
        ['on', 'days and dates', ['Monday', 'Tuesday', 'Friday', 'Saturday', 'July 4th', 'March 15', 'my birthday', 'New Year\'s Day']],
        ['in', 'months, years and seasons', ['May', 'September', 'December', '2024', '1999', 'the summer', 'the winter', 'the spring', 'the morning', 'the evening']],
    ];
    const TIME_STARTS = ['We eat breakfast', 'The party starts', 'School begins', 'The game is', 'My birthday is', 'We leave', 'The store opens', 'The concert is', 'Grandma arrives', 'The test is'];
    const timeSentence = rng => {
        const [prep, rule, objs] = rng.pick(TIME_RULE), obj = rng.pick(objs);
        let start = rng.pick(TIME_STARTS);
        if (/^My birthday/.test(start) && /birthday/.test(obj)) start = 'The party is';
        return { s: `${start} ${prep} ${obj}.`, prep, rule, obj, start };
    };

    HW.register({
        id: 'grammar/prepositions',
        subject: 'Grammar', icon: '📍', title: 'Prepositions',
        page: 'grammar/parts-of-speech/prepositions.html',
        color: '#0b7285',
        reminder: 'A preposition shows how a noun or pronoun is related to another word: place (on, under, between), time (at, on, in, before, after) or direction (to, into, through). A prepositional phrase = preposition + its object (in the morning, under the big tree).',
        practice: [
            {
                id: 'find', name: 'Find the preposition', level: 1,
                directions: 'Write the preposition in the sentence.',
                gen(rng) {
                    const x = build(rng);
                    return { q: x.s, topic: x.prep, ans: HW.text(x.prep), sol: `"${x.prep}" connects "${x.objWord}" to the rest of the sentence and tells ${x.type === 'Other' ? 'how the parts are related' : ASK[x.type].toLowerCase().replace('?', '')}; "${x.phrase}" is the prepositional phrase.` };
                },
            },
            {
                id: 'type', name: 'Place, time or direction?', level: 1,
                directions: 'Does the underlined preposition tell place (where), time (when) or direction (where to)?',
                gen(rng) {
                    const x = build(rng, e => e.type !== 'Other');
                    return { q: mark(x.s, x.prep, HW.u), topic: x.prep, ans: HW.mc(rng, x.type, TYPES, { keepOrder: true, inline: true }), sol: `"${x.phrase}" answers "${ASK[x.type]}", so "${x.prep}" is a preposition of ${x.type.toLowerCase()} here.` };
                },
            },
            {
                id: 'is-prep', name: 'Preposition or not?', level: 1,
                directions: 'Is the bold word a preposition?',
                gen(rng) {
                    const x = build(rng);
                    const yes = rng.bool();
                    if (yes) return { q: mark(x.s, x.prep, HW.b), topic: x.prep, ans: HW.choice2('Yes', ['Yes', 'No']), sol: `Yes: "${x.prep}" begins the prepositional phrase "${x.phrase}" and links it to the sentence.` };
                    const words = x.start.split(' ').filter(w => w.length > 2 && !/^(the|a|an|my|our|her|his)$/i.test(w) && !PREPS.includes(w.toLowerCase()));
                    const w = rng.bool(0.5) ? x.objWord : rng.pick(words);
                    const q = w === x.objWord ? x.s.replace(new RegExp(`${w}\\.$`), HW.b(w) + '.') : mark(x.s, w, HW.b);
                    return { q, topic: w.toLowerCase(), ans: HW.choice2('No', ['Yes', 'No']), sol: w === x.objWord ? `No: "${w}" is the object of the preposition "${x.prep}" — it is a noun${/^(me|herself|you)$/.test(w) ? ' or pronoun' : ''}, not a preposition.` : `No: "${w}" is not a linking word; the preposition in this sentence is "${x.prep}".` };
                },
            },
            {
                id: 'object', name: 'Object of the preposition', level: 2,
                directions: 'Write the object of the underlined preposition (the noun or pronoun that ends the phrase).',
                gen(rng) {
                    const x = build(rng, e => !e.items.some(i => /\d/.test(i[1])));
                    if (/\d/.test(x.obj)) return this.gen(rng);
                    return { q: mark(x.s, x.prep, HW.u), topic: x.objWord, ans: HW.text(x.objWord, x.accept), sol: `The phrase is "${x.phrase}"; it ends with "${x.objWord}", the object of "${x.prep}".` };
                },
            },
            {
                id: 'phrase', name: 'Write the prepositional phrase', level: 2,
                directions: 'Write the whole prepositional phrase: the preposition and its object, with any words in between.',
                gen(rng) {
                    const x = build(rng);
                    return { q: x.s, topic: x.prep, ans: HW.text(x.phrase, [x.phrase], { wide: true }), sol: `Start at the preposition "${x.prep}" and stop at its object "${x.objWord}": "${x.phrase}".` };
                },
            },
            {
                id: 'at-on-in', name: 'at, on or in?', level: 2,
                directions: 'Choose at, on or in. (at: specific times — on: days and dates — in: months, years, seasons)',
                gen(rng) {
                    const x = timeSentence(rng);
                    return { q: x.s.replace(` ${x.prep} `, ` ${HW.blank} `), topic: x.obj, ans: HW.mc(rng, x.prep, ['at', 'on', 'in'], { keepOrder: true, inline: true }), sol: `"${S(x.obj)}" is ${/^(the )?(morning|evening|afternoon)$/.test(x.obj) ? 'a part of the day' : x.rule.replace(/s( and|,)/, '$1').replace(/s$/, '')}, so use "${x.prep}".` };
                },
            },
            {
                id: 'choose', name: 'Choose the preposition', level: 2,
                directions: 'Choose the preposition that makes sense.',
                gen(rng) {
                    const x = build(rng, e => e.type !== 'Other' && !['at', 'on', 'in', 'for', 'by'].includes(e.prep));
                    const pool = x.type === 'Time' ? ['under', 'beside', 'through', 'onto', 'behind', 'across'] : ['during', 'until', 'since', 'before', 'after'].filter(p => p !== x.prep);
                    const wrong = rng.sample(pool, 2);
                    return { q: x.s.replace(` ${x.prep} `, ` ${HW.blank} `), topic: x.prep, ans: HW.mc(rng, x.prep, wrong, { inline: true }), sol: `The phrase tells ${ASK[x.type].toLowerCase().replace('?', '')}, so a preposition of ${x.type.toLowerCase()} fits: "${x.phrase}". "${wrong[0]}" would tell ${x.type === 'Time' ? 'where' : 'when'}, which makes no sense here.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Read the sentence, then decide if the statement is true or false.',
                gen(rng) {
                    const x = build(rng, e => !/\d/.test(e.items[0][1]));
                    const t = rng.int(0, 3);
                    if (t === 0) { const claim = rng.bool(); const w = claim ? x.prep : rng.pick(x.start.split(' ').filter(z => z.length > 2 && !/^(the|a|an)$/i.test(z))); return { q: `<i>${x.s}</i><br>"${w}" is the preposition.`, topic: x.prep, ans: HW.tf(claim), sol: `The preposition is "${x.prep}"; it begins the phrase "${x.phrase}".` }; }
                    if (t === 1) { const claim = rng.bool(); const w = claim ? x.objWord : rng.pick(x.start.split(' ').filter(z => z.length > 2 && !/^(the|a|an)$/i.test(z))); return { q: `<i>${x.s}</i><br>The object of "${x.prep}" is "${w}".`, topic: x.prep, ans: HW.tf(claim), sol: `The object is the noun or pronoun that ends the phrase "${x.phrase}": "${x.objWord}".` }; }
                    if (t === 2) { const claim = rng.bool(); const ph = claim ? x.phrase : `${x.start.split(' ').slice(-1)[0]} ${x.prep}`; return { q: `<i>${x.s}</i><br>"${ph}" is the prepositional phrase.`, topic: x.prep, ans: HW.tf(claim), sol: `A prepositional phrase starts with the preposition and ends with its object: "${x.phrase}".` }; }
                    const y = build(rng, e => e.type !== 'Other'); const other = rng.pick(TYPES.filter(k => k !== y.type)); const claim = rng.bool();
                    return { q: `<i>${y.s}</i><br>"${y.prep}" is a preposition of ${(claim ? y.type : other).toLowerCase()} here.`, topic: y.prep, ans: HW.tf(claim), sol: `"${y.phrase}" answers "${ASK[y.type]}", so it shows ${y.type.toLowerCase()}.` };
                },
            },
            {
                id: 'two', name: 'Two prepositions', level: 3,
                directions: 'Write both prepositions in the sentence.',
                gen(rng) {
                    const x = build(rng, e => e.type === 'Direction' || (e.type === 'Place' && e.items.some(i => /\b(sat|hid|played|waited|parked|slept|landed|found|squeezed|passed|stopped)\b/.test(i[0]))));
                    if (x.type === 'Place' && !/\b(sat|hid|played|waited|parked|slept|landed|found|squeezed|passed|stopped)\b/.test(x.start)) return this.gen(rng);
                    const tp = rng.pick(TIME_PHRASES), tprep = tp.split(' ')[0];
                    if (tprep === x.prep) return this.gen(rng);
                    const s = rng.bool() ? `${x.s.slice(0, -1)} ${tp}.` : `${S(tp)}, ${x.s.charAt(0).toLowerCase()}${x.s.slice(1)}`;
                    return { q: s, topic: [x.prep, tprep], ans: HW.set([x.prep, tprep]), sol: `Two phrases: "${x.phrase}" (${x.type.toLowerCase()}) and "${tp}" (time).` };
                },
            },
            {
                id: 'fix', name: 'Fix the time preposition', level: 3,
                directions: 'The wrong preposition is used for the time. Rewrite the sentence correctly.',
                gen(rng) {
                    const x = timeSentence(rng);
                    const wrong = rng.pick(['at', 'on', 'in'].filter(p => p !== x.prep));
                    return { q: `<i>${x.s.replace(` ${x.prep} `, ` ${wrong} `)}</i>`, topic: x.obj, ans: HW.rewrite(x.s), sol: `"${S(x.obj)}" is ${/^(the )?(morning|evening|afternoon)$/.test(x.obj) ? 'a part of the day' : 'one of the ' + x.rule}, so the preposition is "${x.prep}", not "${wrong}".` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one complete sentence that uses the preposition. Underline the whole prepositional phrase.',
                gen(rng) {
                    const x = build(rng);
                    return { q: `Preposition: <b>${x.prep}</b>`, topic: x.prep, ans: HW.open(x.s.replace(x.phrase, HW.u(x.phrase)), [`Uses "${x.prep}" followed by a noun or pronoun (its object)`, 'The whole phrase, from the preposition to its object, is underlined', 'Capital letter and end mark'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['find', 7], ['type', 6], ['is-prep', 4], ['object', 5], ['phrase', 5], ['at-on-in', 6], ['choose', 5], ['tf', 3], ['two', 3], ['fix', 3], ['write', 3]],
    });
})();
