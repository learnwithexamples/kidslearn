/* Homework: Confused Words — grammar/common-mistakes/confused-words.html
   their/there/they're, your/you're, its/it's, to/too/two, than/then, affect/effect, accept/except, lose/loose,
   who's/whose, by/buy/bye, weather/whether, advice/advise, principal/principle, a lot. */
(function () {
    'use strict';

    // Every word: its meaning and sentences with a blank where only this word fits.
    const WORDS = {
        their: ['belonging to them', ['The kids put on ___ coats.', 'The birds built ___ nest in the oak.', 'Is that ___ house on the corner?', 'My cousins lost ___ way home.', 'The players waved to ___ fans.']],
        there: ['a place, or to introduce something (there is / there are)', ['Put the box over ___.', '___ are five apples in the bowl.', 'We went ___ last summer.', 'Is ___ any milk left?', 'Look, ___ goes the bus!']],
        "they're": ['they are', ['___ going to the park after lunch.', 'I think ___ late again.', '___ my best friends.', 'The twins said ___ hungry.', 'Ask them if ___ coming.']],
        your: ['belonging to you', ['Is this ___ backpack?', 'Please wash ___ hands.', '___ drawing is beautiful.', 'Don\'t forget ___ lunch.', 'Where is ___ brother?']],
        "you're": ['you are', ['___ my best friend.', 'I hope ___ feeling better.', '___ going to love this movie.', 'Tell me when ___ ready.', '___ taller than last year!']],
        its: ['belonging to it', ['The dog wagged ___ tail.', 'The tree lost ___ leaves.', 'The robot raised ___ arm.', 'Our town is proud of ___ library.', 'The cat licked ___ paws.']],
        "it's": ['it is or it has', ['___ raining outside.', 'I think ___ time for lunch.', '___ my favorite game.', '___ my turn to roll the dice.', 'Do you know if ___ going to snow?']],
        to: ['direction, or part of a verb (to play)', ['I\'m going ___ school.', 'I want ___ play outside.', 'Give the book ___ Maya.', 'We walked ___ the park.', 'She likes ___ sing.']],
        too: ['also, or more than enough', ['I want to come ___!', 'It\'s ___ hot outside.', 'The soup is ___ salty.', 'Can my brother come ___?', 'That bag is ___ heavy for me.']],
        two: ['the number 2', ['I have ___ cats.', 'The recipe needs ___ eggs.', 'We waited ___ hours.', 'Omar scored ___ goals.', 'There are ___ cookies left.']],
        than: ['used to compare', ['She is taller ___ me.', 'I like pizza more ___ pasta.', 'This puzzle is harder ___ the last one.', 'My dog runs faster ___ yours.', 'Nothing is better ___ a snow day.']],
        then: ['at that time, or next', ['We ate dinner, ___ watched a movie.', 'I was much younger ___.', 'First mix the flour, ___ add the eggs.', 'Finish your homework, and ___ you can play.', 'Back ___, we lived in Ohio.']],
        affect: ['to influence or change something (a verb)', ['The weather will ___ our plans.', 'Loud noise can ___ your hearing.', 'Did the storm ___ the game?', 'Too little sleep will ___ your mood.', 'How does sunlight ___ plants?']],
        effect: ['a result (a noun)', ['The medicine had a positive ___.', 'What ___ did the rain have on the garden?', 'The new rule had no ___ on us.', 'One ___ of exercise is strong muscles.', 'The music had a calming ___.']],
        accept: ['to receive or agree to', ['I ___ your apology.', 'Please ___ this gift.', 'Did she ___ the invitation?', 'The coach will ___ new players.', 'We ___ cash or cards.']],
        except: ['not including', ['Everyone came ___ Sarah.', 'I like every fruit ___ bananas.', 'The store is open every day ___ Sunday.', 'All the kids ___ Noah finished.', 'I packed everything ___ my toothbrush.']],
        lose: ['to misplace, or not to win', ['Don\'t ___ your keys!', 'Our team might ___ the game.', 'I always ___ my mittens.', 'Did you ___ a tooth?', 'Hold the map so we don\'t ___ our way.']],
        loose: ['not tight', ['These pants are too ___.', 'My tooth is ___.', 'The dog got ___ in the yard.', 'A ___ button fell off my coat.', 'The knot came ___.']],
        "who's": ['who is or who has', ['___ coming to the party?', '___ at the door?', 'Do you know ___ bringing the cake?', '___ ready for lunch?', 'Guess ___ turning ten today.']],
        whose: ['belonging to whom', ['___ book is this?', 'I know ___ bike that is.', '___ turn is it?', 'The girl ___ dog ran off is my neighbor.', '___ jacket is on the floor?']],
        by: ['near, before, or done by someone', ['Stand ___ the door.', 'Finish your work ___ Friday.', 'The cat sat ___ the window.', 'We drove ___ the old mill.', 'This book was written ___ my aunt.']],
        buy: ['to purchase', ['I want to ___ a new phone.', 'Let\'s ___ some apples.', 'Did you ___ the tickets?', 'Mom will ___ bread at the bakery.', 'I saved money to ___ a bike.']],
        bye: ['goodbye', ['___! See you later!', 'She waved and said ___.', 'The kids yelled ___ from the bus.', 'Say ___ to Grandma.', '___ for now!']],
        weather: ['rain, sun, wind — conditions outside', ['The ___ is nice today.', 'Check the ___ before the hike.', 'Cold ___ is coming this week.', 'What is the ___ like in Alaska?', 'The ___ ruined our picnic.']],
        whether: ['if (a choice between two things)', ['I don\'t know ___ to go or stay.', 'Ask Mom ___ we can have pizza.', 'Tell me ___ you liked the book.', 'I wonder ___ it will snow.', 'We\'ll play ___ it rains or not.']],
        advice: ['a suggestion (a noun)', ['Thank you for your ___.', 'My grandmother gives good ___.', 'Can I ask you for some ___?', 'Her ___ was to practice every day.', 'That is wise ___.']],
        advise: ['to give a suggestion (a verb)', ['I ___ you to study hard.', 'Doctors ___ us to drink water.', 'What would you ___ me to do?', 'The coach will ___ the team to rest.', 'I ___ wearing a coat today.']],
        principal: ['the head of a school, or main', ['The ___ gave a speech at assembly.', 'Our ___ knows every student\'s name.', 'The ___ reason we lost was the rain.', 'The ___ announced a snow day.', 'Please take this note to the ___.']],
        principle: ['a rule or belief', ['Honesty is an important ___.', 'The club has one simple ___: be kind.', 'Fair play is a basic ___ of sports.', 'She lives by the ___ of treating others kindly.', 'Which ___ of science explains rainbows?']],
        'a lot': ['many or much — always two words', ['I have ___ of homework.', 'She has ___ of friends.', 'We laughed ___ at the show.', 'It rained ___ last night.', 'Thanks ___ for your help!']],
    };
    const GROUPS = [['their', 'there', "they're"], ['your', "you're"], ['its', "it's"], ['to', 'too', 'two'], ['than', 'then'], ['affect', 'effect'], ['accept', 'except'], ['lose', 'loose'], ["who's", 'whose'], ['by', 'buy', 'bye'], ['weather', 'whether'], ['advice', 'advise'], ['principal', 'principle'], ['a lot', 'alot']];
    const groupOf = w => GROUPS.find(g => g.includes(w));
    const REAL_WORDS = GROUPS.flat().filter(w => w !== 'alot');
    const CONTRACTIONS = { "they're": 'they are', "you're": 'you are', "it's": 'it is', "who's": 'who is' };
    const APOS = ['its', "it's", 'your', "you're", 'their', "they're", "who's", 'whose'];
    const PAIRS2 = [   // two blanks: [sentence, first, second]
        ['___ going to bring ___ dog.', "They're", 'their'], ['I think ___ over ___.', "it's", 'there'], ['___ too late to catch ___ bus.', "It's", 'your'], ['Do you want ___ come ___?', 'to', 'too'],
        ['First we swim, ___ we eat more ___ we should.', 'then', 'than'], ['The dog lost ___ collar, so ___ loose now.', 'its', "it's"], ['___ pants are ___ loose.', 'Your', 'too'], ['Everyone ___ Omar will ___ a ticket.', 'except', 'buy'],
        ['___ coat is this, and ___ going to wear it?', 'Whose', "who's"], ['I don\'t know ___ the ___ will clear.', 'whether', 'weather'], ['There are ___ many cookies ___ eat.', 'too', 'to'], ['If we ___ the game, ___ the end of the season.', 'lose', "it's"],
        ['My ___ is to ___ the apology.', 'advice', 'accept'], ['The ___ said the rain will ___ the field trip.', 'principal', 'affect'], ['___ ___ late for practice.', "They're", 'too'], ['___ taller ___ your brother now.', "You're", 'than'],
        ['Put ___ shoes over ___.', 'your', 'there'], ['___ going to rain, so grab ___ umbrella.', "It's", 'your'], ['We have ___ cats, and ___ both asleep.', 'two', "they're"], ['The ___ had a big ___ on the crops.', 'weather', 'effect'],
        ['Please ___ my ___ and rest.', 'accept', 'advice'], ['___ knot is ___?', 'Whose', 'loose'], ['Walk ___ the gate and say ___ to Grandpa.', 'by', 'bye'], ['Nobody ___ Maya knows ___ coming.', 'except', "who's"],
    ];

    const S = HW.cap;
    const fill = (sentence, word) => { const w = /^___/.test(sentence) ? S(word) : word; return sentence.replace('___', w); };
    const pickWord = (rng, list = REAL_WORDS) => rng.pick(list);
    const sentenceOf = (rng, w) => rng.pick(WORDS[w][1]);
    const meaning = w => WORDS[w][0];
    const whyNot = w => (w === 'alot' ? '"alot" is not a word' : `${w} means ${meaning(w)}`);
    const choiceWords = (sentence, group) => group.map(w => (/^___/.test(sentence) ? S(w) : w));

    HW.register({
        id: 'grammar/confused-words',
        subject: 'Grammar', icon: '🔀', title: 'Confused Words',
        page: 'grammar/common-mistakes/confused-words.html',
        color: '#e67700',
        reminder: 'Contractions have apostrophes (it\'s = it is, you\'re = you are, they\'re = they are, who\'s = who is). Possessives do not (its, your, their, whose). When in doubt, break the contraction apart and see if it still makes sense.',
        practice: [
            {
                id: 'choose', name: 'Choose the right word', level: 1,
                directions: 'Choose the word that fits the sentence.',
                gen(rng) {
                    const w = pickWord(rng), g = groupOf(w), s = sentenceOf(rng, w);
                    const [right, ...wrong] = [w, ...g.filter(x => x !== w)].map((x, i) => choiceWords(s, [x])[0]);
                    return { q: s.replace('___', HW.blank), topic: g[0], ans: HW.mc(rng, right, wrong, { inline: true, exact: true }), sol: `${S(w)} = ${meaning(w)}.${g.length === 2 ? ` (${whyNot(g.find(x => x !== w))}.)` : ''}` };
                },
            },
            {
                id: 'meaning', name: 'What does it mean?', level: 1,
                directions: 'Choose the word that matches the meaning.',
                gen(rng) {
                    const w = pickWord(rng), g = groupOf(w);
                    const q = rng.bool() ? `Which word means <b>${meaning(w)}</b>?` : `Choose the word for: <b>${meaning(w)}</b>.`;
                    return { q, topic: g[0], ans: HW.mc(rng, w, g.filter(x => x !== w), { inline: true, exact: true }), sol: `${S(w)}: "${fill(sentenceOf(rng, w), w)}"` };
                },
            },
            {
                id: 'contraction', name: 'Contractions', level: 1,
                directions: 'Rewrite the sentence: replace the two underlined words with the contraction, or the contraction with its two words.',
                gen(rng) {
                    const c = rng.pick(Object.keys(CONTRACTIONS)), full = CONTRACTIONS[c], s = sentenceOf(rng, c);
                    const front = /^___/.test(s);
                    const withC = fill(s, c), withFull = fill(s, full);
                    if (rng.bool()) return { q: `<i>${withFull.replace(front ? S(full) : full, HW.u(front ? S(full) : full))}</i>`, topic: c, ans: HW.rewrite(withC), sol: `${full} → ${c}; the apostrophe takes the place of the missing letter.` };
                    return { q: `<i>${withC.replace(front ? S(c) : c, HW.u(front ? S(c) : c))}</i>`, topic: c, ans: HW.rewrite(withFull), sol: `${c} is short for ${full}.` };
                },
            },
            {
                id: 'correct-sentence', name: 'Which sentence is correct?', level: 2,
                directions: 'Choose the sentence that uses the bold word correctly.',
                gen(rng) {
                    const w = pickWord(rng, REAL_WORDS.filter(x => x !== 'a lot')), g = groupOf(w);
                    const right = fill(sentenceOf(rng, w), w);
                    const wrong = rng.sample(g.filter(x => x !== w), 2).map(x => fill(sentenceOf(rng, x), w));
                    return { q: `<b>${w}</b>`, topic: g[0], ans: HW.mc(rng, right, wrong, { exact: true }), sol: `${S(w)} means ${meaning(w)}; the other sentences need ${g.filter(x => x !== w).join(' or ')}.` };
                },
            },
            {
                id: 'fix', name: 'Fix the word', level: 2,
                directions: 'One word is wrong. Rewrite the sentence with the correct word.',
                gen(rng) {
                    const w = pickWord(rng), g = groupOf(w), s = sentenceOf(rng, w);
                    const bad = rng.pick(g.filter(x => x !== w));
                    return { q: `<i>${fill(s, bad)}</i>`, topic: g[0], ans: HW.rewrite(fill(s, w)), sol: `${whyNot(bad).replace(/^./, c => c.toUpperCase())}; here we need ${w} (${meaning(w)}).` };
                },
            },
            {
                id: 'spot', name: 'Right or wrong?', level: 2,
                directions: 'True or false: the bold word is used correctly.',
                gen(rng) {
                    const w = pickWord(rng), g = groupOf(w), s = sentenceOf(rng, w);
                    const ok = rng.bool();
                    const used = ok ? w : rng.pick(g.filter(x => x !== w));
                    const shown = /^___/.test(s) ? S(used) : used;
                    return { q: fill(s, used).replace(shown, `<b>${shown}</b>`), topic: g[0], ans: HW.tf(ok), sol: ok ? `Correct: ${w} means ${meaning(w)}.` : `${whyNot(used).replace(/^./, c => c.toUpperCase())}; the sentence needs ${w} (${meaning(w)}).` };
                },
            },
            {
                id: 'typed', name: 'Write the right word', level: 2,
                directions: 'Write the word from the parentheses that fits the sentence.',
                gen(rng) {
                    const w = pickWord(rng), g = groupOf(w), s = sentenceOf(rng, w);
                    return { q: `${s.replace('___', HW.blank)} (${g.join(' / ')})`, topic: g[0], ans: HW.text(w), sol: `${S(w)} = ${meaning(w)}.` };
                },
            },
            {
                id: 'two-blanks', name: 'Two blanks', level: 3,
                directions: 'Write the two missing words in order, separated by a comma.',
                gen(rng) {
                    const [s, a, b] = rng.pick(PAIRS2);
                    return { q: s.replace('___', HW.blank).replace('___', HW.blank), topic: s, ans: HW.seq([a, b]), sol: `${a}: ${meaning(a.toLowerCase())}. ${b}: ${meaning(b.toLowerCase())}.` };
                },
            },
            {
                id: 'apostrophe', name: 'Break the contraction apart', level: 3,
                directions: 'Read the sentence with the contraction written out as two words. Does it still make sense? Then the apostrophe word is right.',
                gen(rng) {
                    const w = rng.pick(APOS), g = groupOf(w), s = sentenceOf(rng, w);
                    const c = g.find(x => CONTRACTIONS[x]);
                    const used = rng.bool() ? w : rng.pick(g.filter(x => x !== w));
                    const correctIsC = w === c;
                    const expanded = fill(s, CONTRACTIONS[c]);
                    const shown = fill(s, used);
                    const yes = correctIsC;   // "it is / they are" makes sense exactly when the contraction belongs here
                    return { q: `<i>${shown}</i><br>Try it with "${CONTRACTIONS[c]}": <i>${expanded}</i> — does it make sense?`, topic: s, ans: HW.choice2(yes ? 'Yes' : 'No', ['Yes', 'No']), sol: yes ? `Yes, so the contraction ${c} is the right word here${used === w ? '' : ` — "${used}" is wrong`}.` : `No, so the right word is the possessive ${w} (${meaning(w)})${used === w ? '' : ` — "${used}" is wrong`}.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentences', level: 3,
                directions: 'Write one sentence for each word, using it correctly.',
                gen(rng) {
                    const g = rng.pick(GROUPS.filter(x => !x.includes('alot')));
                    const [a, b] = rng.sample(g, 2);
                    return { q: `<b>${a}</b> and <b>${b}</b>`, topic: g[0], ans: HW.open(`${fill(sentenceOf(rng, a), a)} ${fill(sentenceOf(rng, b), b)}`, [`${a} means ${meaning(a)}`, `${b} means ${meaning(b)}`, 'Two complete sentences with capitals and end marks'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['choose', 9], ['meaning', 4], ['contraction', 3], ['correct-sentence', 7], ['fix', 7], ['spot', 5], ['typed', 5], ['two-blanks', 2], ['apostrophe', 4], ['write', 4]],
    });
})();
