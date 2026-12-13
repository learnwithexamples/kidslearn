/* Homework: Commas — grammar/punctuation/commas.html
   Commas in lists, after introductory words, in compound sentences (FANBOYS), after a dependent clause,
   in direct address, in dates and addresses, around interrupters, between coordinate adjectives;
   comma splices and unnecessary commas. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const RULES = ['Items in a list', 'Introductory word or phrase', 'Compound sentence (FANBOYS)', 'Dependent clause first', 'Direct address', 'Date or address', 'Interrupting phrase', 'Adjectives in a row'];

    // ── Builders: each returns { s (correct), rule, why, alt? (also accepted) } ──
    const LISTS = [['apples', 'oranges', 'bananas', 'grapes', 'pears'], ['pencils', 'markers', 'glue', 'scissors', 'crayons'], ['a tent', 'a flashlight', 'a sleeping bag', 'a map'], ['soccer', 'chess', 'swimming', 'tennis'], ['eggs', 'milk', 'bread', 'butter', 'cheese'], ['red', 'blue', 'green', 'yellow'], ['a dog', 'a cat', 'a rabbit', 'a parrot'], ['socks', 'shoes', 'a hat', 'a scarf']];
    const LIST_VERBS = ['bought', 'packed', 'needs', 'likes', 'saw', 'drew', 'collected', 'wants'];
    // [adjectives, subjects they fit; '@' = a name]
    const ADJ_LIST = [[['smart', 'kind', 'funny', 'brave'], ['@ is', 'My cousins are']], [['tall', 'quiet', 'friendly'], ['@ is', 'My neighbors are']], [['cold', 'windy', 'gray', 'rainy'], ['The day was', 'The weather is']], [['tired', 'hungry', 'happy'], ['The puppy is', 'The hikers were']]];
    function list(rng) {
        if (rng.bool(0.25)) {
            const [pool, subjects] = rng.pick(ADJ_LIST), adjs = rng.sample(pool, 3), who = rng.pick(subjects).replace('@', rng.pick(NAMES));
            const s = `${who} ${adjs[0]}, ${adjs[1]}, and ${adjs[2]}.`;
            return { s, alt: [s.replace(', and', ' and')], rule: RULES[0], why: 'Three or more items in a list are separated by commas.' };
        }
        const items = rng.sample(rng.pick(LISTS), rng.bool(0.3) ? 4 : 3), name = rng.pick(NAMES), v = rng.pick(LIST_VERBS);
        const s = `${name} ${v} ${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}.`;
        return { s, alt: [s.replace(', and', ' and')], rule: RULES[0], why: `${items.length} items in a list are separated by commas (the comma before "and" is the Oxford comma).` };
    }
    const INTROS = ['Yes', 'No', 'However', 'First', 'Finally', 'Luckily', 'Well', 'Of course', 'After school', 'In the morning', 'At the park', 'Before dinner', 'Last summer', 'On Fridays', 'Suddenly', 'Meanwhile'];
    const MAINS = ['I agree with you', 'we need more time', 'I play soccer', 'I always eat breakfast', 'we walked the dog', 'the bus was late', 'we built a snowman', 'the kids played tag', 'Grandma called', 'it started to rain'];
    function intro(rng) {
        const i = rng.pick(INTROS), m = rng.pick(MAINS);
        return { s: `${i}, ${m}.`, rule: RULES[1], why: `"${i}" is an introductory word or phrase, so a comma separates it from the main sentence.` };
    }
    const PAIRS = { and: [['I love reading', 'my sister loves writing'], ['the sun was shining', 'the birds were singing'], ['Noah washed the dishes', 'Hana dried them'], ['the band played', 'everyone danced'], ['Omar set the table', 'Priya poured the juice'], ['the wind howled', 'the windows rattled'], ['we hiked up the hill', 'we had a picnic at the top'], ['Elena drew the pictures', 'Kai wrote the story'], ['the frogs croaked', 'the crickets chirped']], but: [['we wanted to go swimming', 'it was too cold'], ['the puzzle was hard', 'we finished it'], ['I was tired', 'I kept working'], ['the box was small', 'it was very heavy'], ['I like dogs', 'my brother likes cats'], ['the map was old', 'it was still useful'], ['we searched everywhere', 'we never found the key'], ['the test was long', 'I finished on time'], ['Maya likes to swim', 'she does not like to dive']], so: [['she studied hard', 'she passed the test'], ['it was raining', 'we stayed inside'], ['the bus was late', 'we missed the show'], ['the dog was hungry', 'it barked at the door'], ['the road was icy', 'Dad drove slowly'], ['I forgot my umbrella', 'I got wet'], ['the library was quiet', 'we could study'], ['the milk was gone', 'we bought more'], ['Theo practiced every day', 'he won the contest']], or: [['you can have cake', 'you can have ice cream'], ['we can walk', 'we can take the bus'], ['I will call you', 'I will send a text'], ['we can play outside', 'we can stay in and read'], ['you can paint the fence', 'you can rake the leaves'], ['she will take the bus', 'her mom will drive her'], ['we can bake cookies', 'we can make a cake']] };
    function compound(rng) {
        const c = rng.pick(Object.keys(PAIRS)), [a, b] = rng.pick(PAIRS[c]);
        return { s: `${S(a)}, ${c} ${b}.`, rule: RULES[2], why: `"${c}" joins two complete sentences ("${S(a)}" and "${S(b)}"), so a comma goes before it.`, a, b, c };
    }
    const DEP = { Because: [['it was raining', 'we stayed inside'], ['the movie was sold out', 'we played board games'], ['Rosa practiced every day', 'she played the song perfectly'], ['she studied hard', 'she passed the test'], ['the store was closed', 'we went home']], When: [['I finish my homework', 'I can watch TV'], ['the whistle blew', 'the race began'], ['we got home', 'the house was dark'], ['the snow melts', 'the flowers will bloom'], ['the bell rang', 'the students lined up'], ['it rains', 'we stay inside']], Although: [['she was tired', 'she kept studying'], ['the hill was steep', 'we reached the top'], ['the soup was hot', 'Theo ate it quickly'], ['it was cold', 'we went swimming'], ['the movie was long', 'nobody got bored']], If: [['you need help', 'please ask'], ['we leave now', 'we will be early'], ['the dog barks', 'Mom will let it in'], ['the light turns green', 'you may cross the street'], ['it snows tomorrow', 'we will build a snowman'], ['you hurry', 'you will catch the bus']], After: [['the game ended', 'we ate pizza'], ['we cleaned the room', 'Mom let us play outside'], ['the storm passed', 'the sun came out']], Before: [['you go to bed', 'brush your teeth'], ['the show started', 'the lights went down'], ['the guests arrived', 'we set the table']] };
    function dependent(rng) {
        const c = rng.pick(Object.keys(DEP)), [d, m] = rng.pick(DEP[c]);
        return { s: `${c} ${d}, ${m}.`, rule: RULES[3], why: `The dependent clause "${c} ${d}" comes first, so a comma separates it from the main sentence.`, flipped: `${S(m)} ${c.toLowerCase()} ${d}.`, c, d, m };
    }
    const REQUESTS = ['come here', 'close the door', 'pass the salt', 'hand me the scissors', 'sit down', 'turn off the light'];
    const THANKS = ['your help', 'the gift', 'the ride', 'the cookies'];
    function address(rng) {
        const n = rng.pick(NAMES);
        const [s, where] = rng.pick([[`${n}, please ${rng.pick(REQUESTS)}.`, 'at the start'], [`Thank you, ${n}, for ${rng.pick(THANKS)}.`, 'in the middle'], [`Can you help me with my homework, ${n}?`, 'at the end'], [`I think, ${n}, that you are right.`, 'in the middle'], [`${n}, where are your shoes?`, 'at the start'], [`Please listen carefully, ${n}.`, 'at the end']]);
        return { s, rule: RULES[4], why: `${n} is being spoken to directly, so the name is set off with a comma${where === 'in the middle' ? 's' : ''} ${where}.` };
    }
    const MONTHS = ['January', 'March', 'April', 'June', 'July', 'September', 'October', 'December'];
    const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Friday', 'Saturday'];
    const PLACES = [['Portland', 'Oregon'], ['Austin', 'Texas'], ['Denver', 'Colorado'], ['Miami', 'Florida'], ['Boston', 'Massachusetts'], ['Chicago', 'Illinois'], ['Seattle', 'Washington'], ['Atlanta', 'Georgia'], ['Phoenix', 'Arizona'], ['Columbus', 'Ohio']];
    const STREETS = ['Main', 'Oak', 'Maple', 'Pine', 'Elm', 'Cedar'];
    function dateAddr(rng) {
        const n = rng.pick(NAMES), m = rng.pick(MONTHS), d = rng.int(1, 28), y = rng.int(2009, 2018), [city, state] = rng.pick(PLACES);
        const t = rng.int(0, 3);
        if (t === 0) return { s: `${rng.pick(['My birthday is', 'The party is on', 'School starts on', 'We moved on'])} ${m} ${d}, ${y}.`, rule: RULES[5], why: 'In a date, a comma separates the day from the year.' };
        if (t === 1) return { s: `On ${rng.pick(DAYS)}, ${m} ${d}, we ${rng.pick(['went to the park', 'had a fire drill', 'planted a tree', 'visited the museum'])}.`, rule: RULES[5], why: 'Commas separate the day of the week, the date and the rest of the sentence.' };
        if (t === 2) return { s: `${n} lives at ${rng.int(10, 999)} ${rng.pick(STREETS)} Street, ${city}, ${state}.`, rule: RULES[5], why: 'In an address, commas separate the street, the city and the state.' };
        return { s: `${rng.pick(['She moved to', 'My aunt lives in', 'We flew to', 'The team is from'])} ${city}, ${state}.`, rule: RULES[5], why: 'A comma separates the city from the state.' };
    }
    const INTERRUPTERS = ['as you know', 'however', 'of course', 'I think', 'in fact', 'after all', 'by the way'];
    const TITLES = ['Mrs. Lopez', 'Mr. Patel', 'Ms. Green', 'Dr. Osei', 'Mr. Novak', 'Mrs. Chen'];
    function interrupter(rng) {
        const n = rng.pick(NAMES), t = rng.int(0, 3);
        if (t === 0) { const who = rng.pick(TITLES); return { s: `My ${rng.pick(['teacher', 'neighbor', 'coach', 'dentist'])}, ${who}, is very ${rng.pick(['kind', 'funny', 'patient', 'tall'])}.`, rule: RULES[6], why: `"${who}" interrupts the sentence to rename the subject, so commas go around it.` }; }
        if (t === 1) { const i = rng.pick(INTERRUPTERS); return { s: `The ${rng.pick(['book', 'movie', 'song', 'game'])}, ${i}, is very popular.`, rule: RULES[6], why: `"${i}" interrupts the flow of the sentence, so commas go on both sides of it.` }; }
        if (t === 2) { const i = rng.pick(INTERRUPTERS); return { s: `I believe, ${i}, that we can ${rng.pick(['win', 'finish on time', 'fix it', 'do better'])}.`, rule: RULES[6], why: `"${i}" interrupts the flow of the sentence, so commas go on both sides of it.` }; }
        return { s: `${n}, my ${rng.pick(['best friend', 'cousin', 'neighbor', 'teammate'])}, ${rng.pick(['lives next door', 'plays the drums', 'loves puzzles', 'won the race'])}.`, rule: RULES[6], why: `"my …" renames ${n} and interrupts the sentence, so commas go around it.` };
    }
    // Coordinate adjectives (comma) and cumulative ones (no comma)
    const COORD = [[['smart', 'talented', 'hardworking', 'kind'], 'student', 'She is a', ''], [['long', 'winding', 'narrow', 'bumpy'], 'road', 'The', ' led home'], [['tall', 'dark', 'mysterious'], 'stranger', 'A', ' entered the room'], [['cold', 'windy', 'gray'], 'day', 'It was a', ''], [['loyal', 'playful', 'gentle'], 'dog', 'We have a', ''], [['soft', 'warm', 'cozy'], 'blanket', 'I love this', '']];
    const CUMUL = [['big red', 'balloon', 'A', ' floated away'], ['little old', 'house', 'We saw a', ''], ['two tiny', 'kittens', 'She found', ''], ['bright blue', 'sky', 'We looked at the', ''], ['cute little', 'puppy', 'They adopted a', ''], ['three wooden', 'chairs', 'He built', ''], ['shiny new', 'bike', 'Maya rode her', ' to school'], ['old brick', 'school', 'We walked past the', ''], ['tall green', 'trees', 'The', ' swayed in the wind'], ['small black', 'cat', 'A', ' sat on the fence']];
    function adjectives(rng, coordinate = rng.bool()) {
        if (coordinate) {
            const [pool, noun, start, tail] = rng.pick(COORD), adjs = rng.sample(pool, rng.int(2, 3));
            const s = `${start} ${adjs.join(', ')} ${noun}${tail}.`;
            return { s, bad: `${start} ${adjs.join(' ')} ${noun}${tail}.`, rule: RULES[7], why: `"${adjs.join(' and ')}" sounds right, so these adjectives are equal and take commas between them.` };
        }
        const [adjs, noun, start, tail] = rng.pick(CUMUL);
        const s = `${start} ${adjs} ${noun}${tail}.`;
        return { s, bad: s.replace(adjs, adjs.replace(' ', ', ')), rule: 'No comma', why: `"${adjs.replace(' ', ' and ')}" sounds wrong, so these adjectives are not equal and take no comma.` };
    }
    const BUILDERS = [list, intro, compound, dependent, address, dateAddr, interrupter];
    const strip = s => s.replace(/,/g, '');

    HW.register({
        id: 'grammar/commas',
        subject: 'Grammar', icon: '📌', title: 'Commas',
        page: 'grammar/punctuation/commas.html',
        color: '#c92a2a',
        reminder: 'Commas separate items in a list, follow an introductory word or a dependent clause that comes first, go before FANBOYS joining two complete sentences, set off a name you speak to and interrupting phrases, and separate the parts of dates and addresses.',
        practice: [
            {
                id: 'lists', name: 'Commas in a list', level: 1,
                directions: 'Rewrite the sentence with commas between the items in the list. (Use the comma before "and".)',
                gen(rng) {
                    const x = list(rng);
                    return { q: `<i>${strip(x.s)}</i>`, topic: x.s.slice(0, 12), ans: HW.rewrite(x.s, [x.s, ...(x.alt || [])]), sol: x.why };
                },
            },
            {
                id: 'intro-address', name: 'Introductory words and names', level: 1,
                directions: 'Add the missing comma(s) and rewrite the sentence.',
                gen(rng) {
                    const x = rng.bool() ? intro(rng) : address(rng);
                    return { q: `<i>${strip(x.s)}</i>`, topic: x.s.slice(0, 12), ans: HW.rewrite(x.s), sol: x.why };
                },
            },
            {
                id: 'needs-comma', name: 'Does it need a comma?', level: 1,
                directions: 'Does this sentence need a comma (or commas)?',
                gen(rng) {
                    const yes = rng.bool();
                    if (yes) { const x = rng.pick(BUILDERS)(rng); return { q: strip(x.s), topic: x.s.slice(0, 12), ans: HW.choice2('Yes', ['Yes', 'No']), sol: `Yes: ${x.why} → ${x.s}` }; }
                    const t = rng.int(0, 2), name = rng.pick(NAMES);
                    if (t === 0) { const s = `${name} likes ${rng.pick(['apples and oranges', 'soccer and chess', 'cats and dogs', 'math and art'])}.`; return { q: s, topic: s.slice(0, 12), ans: HW.choice2('No', ['Yes', 'No']), sol: 'No: only two items are joined by "and", so there is no list and no comma.' }; }
                    if (t === 1) { const d = dependent(rng); return { q: d.flipped, topic: d.flipped.slice(0, 12), ans: HW.choice2('No', ['Yes', 'No']), sol: `No: the dependent clause "${d.c.toLowerCase()} ${d.d}" comes after the main sentence, so no comma is needed.` }; }
                    const s = `${name} ${rng.pick(['sang and danced', 'ran and jumped', 'laughed and clapped', 'washed and dried the dishes'])}.`;
                    return { q: s, topic: s.slice(0, 12), ans: HW.choice2('No', ['Yes', 'No']), sol: 'No: "and" joins two actions, not two complete sentences, so no comma.' };
                },
            },
            {
                id: 'rule', name: 'Why the comma?', level: 2,
                directions: 'Which rule explains the comma(s) in this sentence?',
                gen(rng) {
                    const x = rng.bool(0.15) ? adjectives(rng, true) : rng.pick(BUILDERS)(rng);
                    const wrong = rng.sample(RULES.filter(r => r !== x.rule), 3);
                    return { q: x.s, topic: x.rule, ans: HW.mc(rng, x.rule, RULES.filter(r => r === x.rule || wrong.includes(r)), { keepOrder: true }), sol: x.why };
                },
            },
            {
                id: 'compound', name: 'Compound sentences and dependent clauses', level: 2,
                directions: 'Add the missing comma and rewrite the sentence.',
                gen(rng) {
                    const x = rng.bool() ? compound(rng) : dependent(rng);
                    return { q: `<i>${strip(x.s)}</i>`, topic: x.s.slice(0, 12), ans: HW.rewrite(x.s), sol: x.why };
                },
            },
            {
                id: 'dates', name: 'Dates and addresses', level: 2,
                directions: 'Add the missing comma(s) and rewrite the sentence.',
                gen(rng) {
                    const x = dateAddr(rng);
                    return { q: `<i>${strip(x.s)}</i>`, topic: x.s.slice(0, 14), ans: HW.rewrite(x.s), sol: x.why };
                },
            },
            {
                id: 'correct', name: 'Which is punctuated correctly?', level: 2,
                directions: 'Choose the sentence with the commas in the right places (or correctly left out).',
                gen(rng) {
                    const t = rng.int(0, 4);
                    if (t === 0) { const x = compound(rng); return { q: 'Which is correct?', topic: x.s.slice(0, 12), ans: HW.mc(rng, x.s, [strip(x.s), x.s.replace(`, ${x.c} `, ` ${x.c}, `)], { exact: true }), sol: x.why }; }
                    if (t === 1) { const x = dependent(rng); const right = rng.bool() ? x.s : x.flipped; const bad = right === x.s ? strip(x.s) : x.flipped.replace(` ${x.c.toLowerCase()} `, `, ${x.c.toLowerCase()} `); return { q: 'Which is correct?', topic: x.s.slice(0, 12), ans: HW.mc(rng, right, [bad], { exact: true }), sol: right === x.s ? x.why : `The dependent clause comes last, so no comma is needed.` }; }
                    if (t === 2) { const name = rng.pick(NAMES), s = `${name} likes ${rng.pick(['apples and oranges', 'soccer and chess', 'cats and dogs'])}.`; return { q: 'Which is correct?', topic: s.slice(0, 12), ans: HW.mc(rng, s, [s.replace(' likes ', ' likes, '), s.replace(' and ', ', and ')], { exact: true }), sol: 'Only two things are joined, so no comma is needed anywhere.' }; }
                    if (t === 3) { const x = intro(rng); return { q: 'Which is correct?', topic: x.s.slice(0, 12), ans: HW.mc(rng, x.s, [strip(x.s)], { exact: true }), sol: x.why }; }
                    const x = address(rng); return { q: 'Which is correct?', topic: x.s.slice(0, 12), ans: HW.mc(rng, x.s, [strip(x.s)], { exact: true }), sol: x.why };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) { const x = rng.pick(BUILDERS)(rng); const claim = rng.bool(); const r = claim ? x.rule : rng.pick(RULES.filter(z => z !== x.rule)); return { q: `<i>${x.s}</i><br>The comma rule here is: ${r.toLowerCase()}.`, topic: x.s.slice(0, 12), ans: HW.tf(claim), sol: x.why }; }
                    if (t === 1) { const x = compound(rng); const claim = rng.bool(); return { q: `<i>${claim ? x.s : strip(x.s)}</i><br>This sentence is punctuated correctly.`, topic: x.s.slice(0, 12), ans: HW.tf(claim), sol: x.why }; }
                    const facts = [['A comma alone can join two complete sentences.', false, 'That is a comma splice; add a FANBOYS word or use a period.'], ['Use a comma after a dependent clause that begins a sentence.', true, '"When it rains, we stay inside."'], ['A list of two items needs a comma.', true && false, 'Commas separate three or more items; two items are joined by "and" alone.'], ['The comma before "and" in a list is called the Oxford comma.', true, 'It is optional but often makes the list clearer.'], ['Commas set off the name of a person you are speaking to.', true, '"Sarah, please come here."'], ['A comma goes between the city and the state in an address.', true, '"Portland, Oregon."'], ['Put a comma before "because" when it comes after the main sentence.', false, 'No comma is needed when the dependent clause comes last.']];
                    const [claim, truth, why] = rng.pick(facts);
                    return { q: claim, topic: claim.slice(0, 20), ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'splice', name: 'Fix the comma splice', level: 3,
                directions: 'A comma alone cannot join two complete sentences. Rewrite it correctly: add the FANBOYS word in brackets after the comma, or make two sentences.',
                gen(rng) {
                    const x = compound(rng);
                    const spliced = `${S(x.a)}, ${x.b}.`;
                    const two = `${S(x.a)}. ${S(x.b)}.`;
                    return { q: `<i>${spliced}</i> &nbsp;<b>(${x.c})</b>`, topic: x.s.slice(0, 12), ans: HW.rewrite(x.s, [x.s, two]), sol: `"${S(x.a)}" and "${S(x.b)}" are both complete sentences, so a comma alone is a comma splice. Add ", ${x.c}" or use a period.` };
                },
            },
            {
                id: 'adjectives', name: 'Adjectives in a row', level: 3,
                directions: 'Choose the correct sentence. Test: if "and" fits between the adjectives, use a comma; if not, no comma.',
                gen(rng) {
                    const x = adjectives(rng);
                    return { q: 'Which is correct?', topic: x.s.slice(0, 14), ans: HW.mc(rng, x.s, [x.bad], { exact: true }), sol: x.why };
                },
            },
            {
                id: 'interrupter', name: 'Interrupting phrases', level: 3,
                directions: 'Add commas around the interrupting phrase and rewrite the sentence.',
                gen(rng) {
                    const x = interrupter(rng);
                    const q = x.s.replace(/, /g, ' ').replace(/(Mrs|Mr|Ms|Dr)\s/g, '$1. ');
                    return { q: `<i>${q.replace(/\.\. /g, '. ')}</i>`, topic: x.s.slice(0, 12), ans: HW.rewrite(x.s), sol: x.why };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one sentence that follows the comma rule.',
                gen(rng) {
                    const b = rng.pick(BUILDERS), x = b(rng);
                    return { q: `Rule: <b>${x.rule}</b>`, topic: x.rule, ans: HW.open(x.s, [`Uses the rule "${x.rule.toLowerCase()}"`, 'Comma(s) in the right place and nowhere else', 'Capital letter and end mark'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['lists', 6], ['intro-address', 6], ['needs-comma', 4], ['rule', 5], ['compound', 6], ['dates', 4], ['correct', 5], ['tf', 4], ['splice', 3], ['adjectives', 3], ['interrupter', 2], ['write', 2]],
    });
})();
