/* Homework: Fix the Grammar — grammar/common-mistakes/grammar-fix.html
   Find and correct the mistake: capital letters, subject-verb agreement, word order, spelling,
   adverb vs adjective, double negatives; sentences with two mistakes. */
(function () {
    'use strict';

    const KINDS = ['Capital letters', 'Subject-verb agreement', 'Word order', 'Spelling', 'Adverb or adjective', 'Double negative'];
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah'];
    const DAYS = ['Monday', 'Tuesday', 'Friday', 'Saturday', 'Sunday'];
    const CITIES = ['Chicago', 'Denver', 'Boston', 'Seattle', 'Toronto', 'Madrid'];
    // Subjects: [text, singular?]
    const SUBJ = [['My brother', 1], ['The dog', 1], ['Our teacher', 1], ['The baby', 1], ['Maya', 1], ['He', 1], ['She', 1], ['The bus', 1], ['My cousins', 0], ['The dogs', 0], ['The kids', 0], ['They', 0], ['We', 0], ['Omar and Lucas', 0], ['The birds', 0], ['The twins', 0]];
    // Present-tense verbs: [singular, plural, rest]
    const VERBS = [['runs', 'run', 'across the yard'], ['likes', 'like', 'video games'], ['sleeps', 'sleep', 'on the couch'], ['plays', 'play', 'soccer after school'], ['eats', 'eat', 'lunch at noon'], ['sings', 'sing', 'every morning'], ['watches', 'watch', 'cartoons'], ['goes', 'go', 'to the library'], ['does', 'do', 'chores on Saturday'], ['has', 'have', 'a red bike'], ['washes', 'wash', 'the car'], ['reads', 'read', 'before bed'], ['walks', 'walk', 'to school'], ['carries', 'carry', 'a backpack'], ["doesn't", "don't", 'like spinach'], ['lives', 'live', 'near the park']];
    const PEOPLE = SUBJ.filter(x => !/dog|bus|bird/.test(x[0]));
    const ONLY_PEOPLE = new Set(['video games', 'chores on Saturday', 'a red bike', 'the car', 'before bed', 'to school', 'a backpack', 'like spinach']);
    // Word order
    const VO = [['baked', 'the cake'], ['kicked', 'the ball'], ['read', 'the book'], ['painted', 'the fence'], ['washed', 'the dishes'], ['fed', 'the dog'], ['found', 'the keys'], ['built', 'a fort'], ['drew', 'a map'], ['packed', 'a lunch'], ['opened', 'the window'], ['fixed', 'the bike']];
    const ADJN = [['red', 'dress'], ['brown', 'dog'], ['tall', 'tree'], ['blue', 'car'], ['warm', 'coat'], ['tiny', 'kitten'], ['shiny', 'coin'], ['wooden', 'box'], ['green', 'hat'], ['old', 'map']];
    const FREQ = ['always', 'never', 'often', 'usually', 'sometimes'];
    const ADJS = ['happy', 'late', 'tired', 'ready', 'hungry', 'busy'];
    const ROUTINE = [['reads', 'read', 'books before bed'], ['eats', 'eat', 'breakfast at seven'], ['walks', 'walk', 'to school'], ['plays', 'play', 'soccer on Saturdays'], ['visits', 'visit', 'Grandma on Sundays'], ['drinks', 'drink', 'milk at lunch']];
    // Adverb vs adjective: [verb phrase, adjective, adverb]
    const ADV = [['runs', 'quick', 'quickly'], ['sings', 'beautiful', 'beautifully'], ['drives', 'careful', 'carefully'], ['answered the question', 'correct', 'correctly'], ['danced', 'graceful', 'gracefully'], ['speaks', 'clear', 'clearly'], ['writes', 'neat', 'neatly'], ['played', 'brilliant', 'brilliantly'], ['smiled', 'happy', 'happily'], ['listened', 'quiet', 'quietly'], ['speaks English', 'good', 'well'], ['closed the door', 'soft', 'softly'], ['waited', 'patient', 'patiently'], ['shouted', 'loud', 'loudly'], ['walked', 'slow', 'slowly'], ['finished the race', 'easy', 'easily']];
    // Linking verbs take an adjective: [linking verb phrase, adjective, adverb]
    const LINK = [['looks', 'happy', 'happily'], ['seems', 'sad', 'sadly'], ['feels', 'tired', 'tiredly'], ['sounds', 'angry', 'angrily'], ['smells', 'sweet', 'sweetly'], ['looks', 'nervous', 'nervously']];
    // Spelling: [wrong, right, frames]
    const SPELL = [['freind', 'friend', ['My best {w} lives next door.', 'I made a new {w} at camp.']], ['becuase', 'because', ['We stayed in {w} it rained.', 'I smiled {w} I was happy.']], ['wich', 'which', ['I wonder {w} team won.', 'Tell me {w} book you liked.']],
        ['tomorow', 'tomorrow', ['The test is {w}.', 'We leave for camp {w}.']], ['untill', 'until', ['Wait here {w} I get back.', 'The store is open {w} nine.']], ['beleive', 'believe', ['I {w} you can do it.', 'Do you {w} in luck?']],
        ['seperate', 'separate', ['Please {w} the red socks from the white ones.', 'The twins sleep in {w} rooms.']], ['diffrent', 'different', ['Every snowflake is {w}.', 'We tried a {w} recipe.']], ['begining', 'beginning', ['The movie has a scary {w}.', 'Start at the {w} of the page.']],
        ['writting', 'writing', ['I am {w} a letter to Grandpa.', 'Her {w} is very neat.']], ['truely', 'truly', ['I am {w} sorry.', 'That was {w} the best cake ever.']], ['finaly', 'finally', ['We {w} reached the top.', 'The rain {w} stopped.']],
        ['happend', 'happened', ['What {w} at school today?', 'Nothing {w} after the storm.']], ['realy', 'really', ['I {w} like this song.', 'The soup is {w} hot.']], ['wierd', 'weird', ['That noise sounds {w}.', 'My dog does {w} things.']],
        ['recieve', 'receive', ['Did you {w} my card?', 'You will {w} a prize.']], ['libary', 'library', ['The {w} closes at six.', 'I borrowed three books from the {w}.']], ['probly', 'probably', ['It will {w} rain tonight.', 'She is {w} at practice.']],
        ['suprise', 'surprise', ['We planned a {w} party.', 'What a nice {w}!']], ['favrite', 'favorite', ['Blue is my {w} color.', 'Pizza is her {w} food.']], ['sandwitch', 'sandwich', ['I packed a cheese {w}.', 'This {w} needs more lettuce.']],
        ['peice', 'piece', ['May I have a {w} of cake?', 'He found the missing puzzle {w}.']], ['beautifull', 'beautiful', ['The sunset was {w}.', 'What a {w} garden!']], ['grammer', 'grammar', ['We studied {w} today.', 'Good {w} makes writing clear.']],
        ['alot', 'a lot', ['She has {w} of friends.', 'We laughed {w} at the show.']], ['stoped', 'stopped', ['The car {w} at the light.', 'The rain {w} at noon.']], ['exciteing', 'exciting', ['The game was {w}.', 'What an {w} trip!']]];
    // Double negatives: [negative helper, verb, no- phrase, any- phrase, subjects]
    const P_SUBJ = ['I', 'We', 'They', 'The kids', 'You'], S3_SUBJ = ['He', 'She', 'Maya', 'My brother'], ANY_SUBJ = ['I', 'We', 'He', 'She', 'They', 'Maya', 'Omar', 'The kids'];
    const DN = [["don't", 'have', 'no money', 'any money', P_SUBJ], ["doesn't", 'want', 'nothing to eat', 'anything to eat', S3_SUBJ], ["didn't", 'say', 'nothing to me', 'anything to me', ANY_SUBJ], ["can't", 'go', 'nowhere tonight', 'anywhere tonight', ANY_SUBJ],
        ["couldn't", 'find', 'the keys nowhere', 'the keys anywhere', ANY_SUBJ], ["doesn't", 'know', 'nothing about science', 'anything about science', S3_SUBJ], ["didn't", 'bring', 'no snacks', 'any snacks', ANY_SUBJ], ["didn't", 'see', 'nobody at the park', 'anybody at the park', ANY_SUBJ],
        ["won't", 'eat', 'nothing green', 'anything green', ANY_SUBJ], ["shouldn't", 'tell', 'no one', 'anyone', ANY_SUBJ], ["haven't", 'seen', 'nothing like it', 'anything like it', P_SUBJ], ["hasn't", 'been', 'nowhere fun', 'anywhere fun', S3_SUBJ], ["don't", 'need', 'no help', 'any help', P_SUBJ]];
    const DNEG_FIXED = [["I can't hardly wait for summer.", 'I can hardly wait for summer.'], ["There isn't no milk left.", "There isn't any milk left."], ["We don't never go to the beach.", 'We never go to the beach.'], ["Nobody didn't come to help.", 'Nobody came to help.'], ["He can't barely lift the box.", 'He can barely lift the box.'], ["She doesn't never call me.", 'She never calls me.']];

    const S = HW.cap;
    const lc = s => (/^(My|The|Our) /.test(s) || /^(He|She|They|We)$/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
    const lower1 = s => s.charAt(0).toLowerCase() + s.slice(1);
    const pickSV = rng => { for (;;) { const s = rng.pick(SUBJ), v = rng.pick(VERBS); if (ONLY_PEOPLE.has(v[2]) && /dog|bus|bird/.test(s[0])) continue; return [s, v]; } };

    // Each maker returns { wrong, right, kind, why, word? } — word is the wrong word to spot.
    const makers = {
        capital(rng) {
            const k = rng.int(0, 3), name = rng.pick(NAMES), day = rng.pick(DAYS), city = rng.pick(CITIES);
            const [s, v] = pickSV(rng), verb = s[1] ? v[0] : v[1];
            if (k === 0) { const right = `${s[0]} ${verb} ${v[2]}.`; return { wrong: lower1(right), right, kind: 'Capital letters', why: 'A sentence begins with a capital letter.', word: lower1(s[0].split(' ')[0]) }; }
            if (k === 1) { const right = `${rng.pick(['Yesterday', 'After school', 'Last night'])} I ${rng.pick(['went to the store', 'read a book', 'called my friend', 'baked cookies'])}.`; return { wrong: right.replace(' I ', ' i '), right, kind: 'Capital letters', why: 'The pronoun I is always capitalized.', word: 'i' }; }
            if (k === 2) { const right = `${name} ${verb === v[0] ? verb : v[0]} ${v[2]} every ${day}.`; return { wrong: right.replace(day, day.toLowerCase()), right, kind: 'Capital letters', why: `${day} is a proper noun (a day of the week), so it needs a capital.`, word: day.toLowerCase() }; }
            const right = `${name} moved to ${city} last year.`; return { wrong: right.replace(city, city.toLowerCase()), right, kind: 'Capital letters', why: `${city} is the name of a city — a proper noun.`, word: city.toLowerCase() };
        },
        sv(rng) {
            const [s, v] = pickSV(rng);
            const right = `${s[0]} ${s[1] ? v[0] : v[1]} ${v[2]}.`, wrong = `${s[0]} ${s[1] ? v[1] : v[0]} ${v[2]}.`;
            return { wrong, right, kind: 'Subject-verb agreement', why: `"${s[0]}" is ${s[1] ? 'singular, so the verb needs -s' : 'plural, so the verb has no -s'}: ${s[1] ? v[0] : v[1]}.`, word: s[1] ? v[1] : v[0] };
        },
        order(rng) {
            const k = rng.int(0, 3), s = rng.pick(PEOPLE);
            if (k === 0) { const [verb, obj] = rng.pick(VO); return { wrong: `${s[0]} ${obj} ${verb}.`, right: `${s[0]} ${verb} ${obj}.`, kind: 'Word order', why: 'In English the verb comes before its object: subject – verb – object.' }; }
            if (k === 1) { const [adj, noun] = rng.pick(ADJN), verb = rng.pick(['has', 'saw', 'wanted', 'found', 'drew']); const v2 = verb === 'has' && !s[1] ? 'have' : verb; return { wrong: `${s[0]} ${v2} a ${noun} ${adj}.`, right: `${s[0]} ${v2} ${HW.an(adj)} ${adj} ${noun}.`, kind: 'Word order', why: 'An adjective goes before the noun it describes.' }; }
            if (k === 2) { const f = rng.pick(FREQ), a = rng.pick(ADJS), be = s[1] ? 'is' : 'are'; return { wrong: `${s[0]} ${f} ${be} ${a}.`, right: `${s[0]} ${be} ${f} ${a}.`, kind: 'Word order', why: `Frequency words like "${f}" go after is/are.` }; }
            const f = rng.pick(FREQ), [vs, vp, rest] = rng.pick(ROUTINE), verb = s[1] ? vs : vp;
            return { wrong: `${s[0]} ${verb} ${f} ${rest}.`, right: `${s[0]} ${f} ${verb} ${rest}.`, kind: 'Word order', why: `Frequency words like "${f}" go before the main verb.` };
        },
        spelling(rng) {
            const [w, r, frames] = rng.pick(SPELL), frame = rng.pick(frames);
            const right = S(frame.replace('{w}', r)), wrong = S(frame.replace('{w}', w));
            return { wrong, right, kind: 'Spelling', why: `${w} → ${r}.`, word: w, fixWord: r };
        },
        adv(rng) {
            const s = rng.pick(PEOPLE);
            if (rng.bool(0.75)) { const [vp, adj, adv] = rng.pick(ADV); const verb = /^(runs|sings|drives|speaks|writes)/.test(vp) && !s[1] ? vp.replace(/^(\w+)s/, '$1') : vp; return { wrong: `${s[0]} ${verb} ${adj}.`, right: `${s[0]} ${verb} ${adv}.`, kind: 'Adverb or adjective', why: `"${adv}" is an adverb; it tells how someone ${verb.split(' ')[0]}. "${adj}" is an adjective and can only describe a noun.`, word: adj, fixWord: adv }; }
            const [lv, adj, adv] = rng.pick(LINK), verb = s[1] ? lv : lv.replace(/s$/, '');
            return { wrong: `${s[0]} ${verb} ${adv}.`, right: `${s[0]} ${verb} ${adj}.`, kind: 'Adverb or adjective', why: `After a linking verb like "${verb}" we describe the subject, so we need the adjective "${adj}".`, word: adv, fixWord: adj };
        },
        dneg(rng) {
            if (rng.bool(0.2)) { const [wrong, right] = rng.pick(DNEG_FIXED); return { wrong, right, kind: 'Double negative', why: 'Only one negative word per clause: change the second negative to its any- form or remove one negative.' }; }
            const [neg, verb, no, any, subjs] = rng.pick(DN), subj = rng.pick(subjs);
            const wrong = `${subj} ${neg} ${verb} ${no}.`, right = `${subj} ${neg} ${verb} ${any}.`;
            return { wrong, right, kind: 'Double negative', why: 'Only one negative word per clause: change the second negative to its any- form or remove one negative.' };
        },
    };
    const MAKER_OF = { 'Capital letters': 'capital', 'Subject-verb agreement': 'sv', 'Word order': 'order', 'Spelling': 'spelling', 'Adverb or adjective': 'adv', 'Double negative': 'dneg' };
    const anyError = rng => makers[rng.pick(Object.keys(makers))](rng);

    HW.register({
        id: 'grammar/grammar-fix',
        subject: 'Grammar', icon: '✏️', title: 'Fix the Grammar',
        page: 'grammar/common-mistakes/grammar-fix.html',
        color: '#1864ab',
        reminder: 'Look for: a missing capital letter (first word, I, names, days), a verb that does not match its subject, words out of order, a misspelled word, an adjective where an adverb belongs, or two negatives in one clause.',
        practice: [
            {
                id: 'what-error', name: 'What kind of mistake?', level: 1,
                directions: 'Each sentence has one mistake. What kind is it?',
                gen(rng) {
                    const e = anyError(rng);
                    return { q: `<i>${e.wrong}</i>`, topic: e.kind, ans: HW.mc(rng, e.kind, KINDS, { keepOrder: true }), sol: `${e.kind}: ${e.why} → "${e.right}"` };
                },
            },
            {
                id: 'find-word', name: 'Find the wrong word', level: 1,
                directions: 'Which word is wrong (or missing its capital)?',
                gen(rng) {
                    for (;;) {
                        const e = makers[rng.pick(['capital', 'sv', 'spelling', 'adv'])](rng);
                        if (!e.word) continue;
                        const words = e.wrong.replace(/[.!?,]/g, '').split(' ');
                        const others = [...new Set(words.filter(w => w !== e.word))];
                        if (others.length < 3) continue;
                        return { q: `<i>${e.wrong}</i>`, topic: e.wrong, ans: HW.mc(rng, e.word, rng.sample(others, 3), { inline: true, exact: true }), sol: e.why };
                    }
                },
            },
            {
                id: 'capital', name: 'Capital letters', level: 1,
                directions: 'Rewrite the sentence with the correct capital letters.',
                gen(rng) { const e = makers.capital(rng); return { q: `<i>${e.wrong}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: e.why }; },
            },
            {
                id: 'sv', name: 'Subject-verb agreement', level: 2,
                directions: 'The verb does not match the subject. Rewrite the sentence correctly.',
                gen(rng) { const e = makers.sv(rng); return { q: `<i>${e.wrong}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: e.why }; },
            },
            {
                id: 'order', name: 'Word order', level: 2,
                directions: 'The words are in the wrong order. Rewrite the sentence correctly.',
                gen(rng) { const e = makers.order(rng); return { q: `<i>${e.wrong}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: e.why }; },
            },
            {
                id: 'adv', name: 'Adverb or adjective?', level: 2,
                directions: 'Choose the word that completes the sentence correctly.',
                gen(rng) {
                    const e = makers.adv(rng);
                    const q = e.right.replace(e.fixWord + '.', HW.blank + '.');
                    return { q, topic: e.fixWord, ans: HW.choice2(e.fixWord, rng.shuffle([e.fixWord, e.word])), sol: e.why };
                },
            },
            {
                id: 'spelling', name: 'Spelling', level: 2,
                directions: 'One word is misspelled. Write it correctly.',
                gen(rng) { const e = makers.spelling(rng); return { q: `<i>${e.wrong}</i>`, topic: e.word, ans: HW.text(e.fixWord), sol: e.why }; },
            },
            {
                id: 'dneg', name: 'Double negatives', level: 2,
                directions: 'Rewrite the sentence with only one negative word (use an any- word when you can).',
                gen(rng) { const e = makers.dneg(rng); return { q: `<i>${e.wrong}</i>`, topic: e.wrong, ans: HW.rewrite(e.right), sol: e.why }; },
            },
            {
                id: 'two-errors', name: 'Two mistakes', level: 3,
                directions: 'Each sentence has two mistakes. Rewrite it correctly.',
                gen(rng) {
                    const k = rng.int(0, 3);
                    if (k === 0) { const e = makers.sv(rng); return { q: `<i>${lower1(e.wrong)}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: `Capital letter at the start, and ${e.why}` }; }
                    if (k === 1) { const e = makers.adv(rng); return { q: `<i>${lower1(e.wrong)}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: `Capital letter at the start, and ${e.why}` }; }
                    if (k === 2) { const e = makers.spelling(rng); return { q: `<i>${lower1(e.wrong)}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: `Capital letter at the start, and ${e.why}` }; }
                    const e = makers.dneg(rng); return { q: `<i>${lower1(e.wrong)}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: `Capital letter at the start, and ${e.why.charAt(0).toLowerCase()}${e.why.slice(1)}` };
                },
            },
            {
                id: 'adv-rewrite', name: 'Fix the adverb or adjective', level: 3,
                directions: 'Rewrite the sentence with the correct adverb or adjective.',
                gen(rng) { const e = makers.adv(rng); return { q: `<i>${e.wrong}</i>`, topic: e.right, ans: HW.rewrite(e.right), sol: e.why }; },
            },
            {
                id: 'write', name: 'Make a mistake, then fix it', level: 3,
                directions: 'Write your own sentence that has the kind of mistake named. Then write it again, corrected, and underline what you changed.',
                gen(rng) {
                    const kind = rng.pick(KINDS), e = makers[MAKER_OF[kind]](rng);
                    return { q: `Mistake: <b>${kind}</b>`, topic: kind, ans: HW.open(`${e.wrong} → ${e.right}`, [`The first sentence has exactly one ${kind.toLowerCase()} mistake`, 'The second sentence is correct', 'The change is underlined'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['what-error', 7], ['find-word', 5], ['capital', 4], ['sv', 6], ['order', 5], ['adv', 5], ['spelling', 4], ['dneg', 4], ['two-errors', 4], ['adv-rewrite', 3], ['write', 3]],
    });
})();
