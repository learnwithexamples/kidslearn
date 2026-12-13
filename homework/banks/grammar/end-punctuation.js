/* Homework: End Punctuation — grammar/punctuation/end-punctuation.html
   Period (statements, polite commands, abbreviations, initials), question mark (direct questions only),
   exclamation point (strong feeling, interjections, urgent commands); one mark only; don't overuse "!". */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];

    const STATEMENTS = ['The sun rises in the east', 'My favorite color is blue', 'Dogs are loyal animals', 'The library closes at six', 'We planted tomatoes in the garden', 'Penguins cannot fly', 'My brother plays the drums', 'The museum has a dinosaur skeleton', 'It snowed all night', 'Our class has twenty students', 'The train leaves at noon', 'Honey never spoils', 'Grandpa built this table', 'The pool opens in June', 'Spiders have eight legs', 'My aunt lives in a small town', 'We ate soup for lunch', 'The moon goes around the Earth', 'Our cat sleeps on the couch', 'The bakery sells fresh bread'];
    const POLITE = ['Please close the door', 'Turn left at the next street', 'Remember to brush your teeth', 'Please pass the salt', 'Put your name on your paper', 'Please feed the cat before school', 'Hand in your homework on Friday', 'Take a seat by the window', 'Please water the plants', 'Fold the towels and put them away', 'Please line up by the door', 'Wash your hands before dinner', 'Return the book to the shelf'];
    const QUESTIONS = ['What time is it', 'How are you feeling today', 'Where did you put my keys', 'Do you like pizza', 'Can I help you with that', 'Where are you going', 'Is the store open on Sunday', 'Who left the window open', 'Why is the sky blue', 'Have you seen my backpack', 'Which bus goes downtown', 'May I have another cookie', 'Did the mail come yet', 'How many legs does a spider have', 'When does the game start', 'Is it your turn', 'What is your favorite book', 'Why did the bus stop', 'Are we there yet', 'Who wants to play a game'];
    const STRONG = ["That's amazing", "I can't believe it", 'What a beautiful sunset', 'What a wonderful surprise', 'What a giant wave', 'Happy birthday', 'What a funny joke', 'How exciting', 'What a great idea', 'How wonderful', 'What a mess', 'What a cute puppy'];
    const URGENT = ['Stop right there', 'Watch out', "Don't touch that", 'Help', 'Watch out for that car', 'Run', 'Get down', 'Look out for the ice', 'Hold on tight'];
    const INTERJ = [['Wow', 'That rainbow is huge'], ['Ouch', 'I stubbed my toe'], ['Yay', 'We won'], ['Oh no', 'I forgot my lunch'], ['Hooray', "It's a snow day"], ['Yikes', "That's a big spider"]];
    const INDIRECT = ['She asked what time it was', 'I wonder where he went', 'Tell me what you want for lunch', 'He asked whether we could come', 'I want to know who took my pencil', 'Mom asked if I had finished my homework', 'Nobody knows why the lights went out', 'We wondered how the trick worked', 'Dad asked where we parked the car', 'I asked the coach when practice starts', 'She wants to know which book is mine', 'The teacher asked who knew the answer', 'I wonder if it will snow tomorrow', 'He asked how old the tree was', 'Ask your sister what she wants', 'I forgot where I put my shoes', 'Grandma asked why I was smiling', 'We asked the guide how tall the mountain was', 'The baby wondered where the ball went', 'I asked my friend what her dog\'s name is'];
    // Abbreviations and initials
    const ABBR = [['Doctor', 'Dr.'], ['Mister', 'Mr.'], ['Street', 'St.'], ['Avenue', 'Ave.'], ['Road', 'Rd.'], ['January', 'Jan.'], ['February', 'Feb.'], ['October', 'Oct.'], ['December', 'Dec.'], ['Monday', 'Mon.'], ['Wednesday', 'Wed.'], ['Friday', 'Fri.'], ['Captain', 'Capt.'], ['Professor', 'Prof.'], ['Boulevard', 'Blvd.'], ['Mountain', 'Mt.'], ['August', 'Aug.'], ['November', 'Nov.'], ['September', 'Sept.'], ['Tuesday', 'Tues.'], ['Thursday', 'Thurs.'], ['Saturday', 'Sat.'], ['Sunday', 'Sun.'], ['Senior', 'Sr.'], ['Junior', 'Jr.'], ['General', 'Gen.']];
    const NO_DOTS = ['NASA', 'FBI', 'USA', 'UFO', 'DVD', 'TV', 'PE', 'ATM', 'CEO', 'PTA'];
    const LASTS = ['Johnson', 'Lopez', 'Patel', 'Nguyen', 'Okafor', 'Rivera', 'Kim', 'Novak', 'Hughes', 'Santos'];
    const LETTERS = 'ABCDEGHJKLMNPRST';

    /** A sentence with its correct end mark.  { body, mark, kind, why } */
    function sentence(rng, kinds = ['statement', 'command', 'question', 'exclamation', 'urgent']) {
        const kind = rng.pick(kinds);
        if (kind === 'statement') return { body: rng.pick(STATEMENTS), mark: '.', kind, why: 'A statement (it tells something) ends with a period.' };
        if (kind === 'command') return { body: rng.pick(POLITE), mark: '.', kind, why: 'A calm, polite command ends with a period.' };
        if (kind === 'question') return { body: rng.pick(QUESTIONS), mark: '?', kind, why: 'A direct question ends with a question mark.' };
        if (kind === 'exclamation') return { body: rng.pick(STRONG), mark: '!', kind, why: 'Strong feeling or excitement ends with an exclamation point.' };
        return { body: rng.pick(URGENT), mark: '!', kind, why: 'An urgent command or warning ends with an exclamation point.' };
    }
    // Model answers for "Write your own": topic → kind → sentence.
    const WRITE_MODELS = {
        'your favorite food': { statement: 'My favorite food is spaghetti.', command: 'Please pass me the spaghetti.', question: 'Do you like spaghetti too?', exclamation: 'This spaghetti is delicious!', urgent: "Don't touch the hot pot!" },
        'a pet': { statement: 'My dog sleeps under my bed.', command: 'Please fill the dog\'s water bowl.', question: 'Have you ever had a pet hamster?', exclamation: 'My puppy learned a new trick!', urgent: "Watch out, the cat's getting out!" },
        'the weather': { statement: 'It rained all afternoon.', command: 'Please take an umbrella with you.', question: 'Will it snow tomorrow?', exclamation: 'What a beautiful sunny day!', urgent: 'Get inside, the storm is coming!' },
        'your school day': { statement: 'We have math right after lunch.', command: 'Please hand in your spelling test.', question: 'What time does recess start?', exclamation: 'We get a field trip today!', urgent: 'Hurry, the bus is leaving!' },
        'a sport': { statement: 'Our soccer team practices on Tuesdays.', command: 'Please kick the ball back to me.', question: 'Who won the game last night?', exclamation: 'We scored the winning goal!', urgent: 'Look out for the ball!' },
        'a surprise party': { statement: 'We planned a party for my sister.', command: 'Please hide behind the couch.', question: 'Did anyone tell her about the party?', exclamation: 'What an amazing surprise!', urgent: "Quick, turn off the lights, she's here!" },
    };
    const KIND_NAME = { statement: 'Statement', command: 'Polite command', question: 'Question', exclamation: 'Strong feeling', urgent: 'Urgent command or warning' };
    const MARK_NAME = { '.': 'period', '?': 'question mark', '!': 'exclamation point' };

    HW.register({
        id: 'grammar/end-punctuation',
        subject: 'Grammar', icon: '⏹️', title: 'End Punctuation',
        page: 'grammar/punctuation/end-punctuation.html',
        color: '#364fc7',
        reminder: 'Period (.) for statements, polite commands and abbreviations. Question mark (?) only for direct questions. Exclamation point (!) for strong feeling, interjections and urgent commands. One end mark per sentence — never ?! or !!!',
        practice: [
            {
                id: 'choose', name: 'Choose the end mark', level: 1,
                directions: 'Which end mark does the sentence need?',
                gen(rng) {
                    const x = sentence(rng);
                    return { q: `${x.body} ${HW.blank}`, topic: x.body, ans: HW.mc(rng, x.mark, ['.', '?', '!'], { keepOrder: true, inline: true, exact: true }), sol: x.why };
                },
            },
            {
                id: 'reason', name: 'What kind of sentence?', level: 1,
                directions: 'Why does the sentence end with this mark? Choose the kind of sentence.',
                gen(rng) {
                    const x = sentence(rng);
                    const kinds = Object.values(KIND_NAME);
                    const wrong = rng.sample(kinds.filter(k => k !== KIND_NAME[x.kind]), 3);
                    return { q: `${x.body}${x.mark}`, topic: x.body, ans: HW.mc(rng, KIND_NAME[x.kind], kinds.filter(k => k === KIND_NAME[x.kind] || wrong.includes(k)), { keepOrder: true }), sol: x.why };
                },
            },
            {
                id: 'ok', name: 'Is the punctuation correct?', level: 1,
                directions: 'Is the end punctuation of this sentence correct?',
                gen(rng) {
                    const x = sentence(rng);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `${x.body}${x.mark}`, topic: x.body, ans: HW.choice2('Yes', ['Yes', 'No']), sol: x.why };
                    if (t === 1) { const bad = rng.pick(['?!', '!!', '!!!', '??', '.?'].filter(b => b[0] !== x.mark || b.length > 1)); return { q: `${x.body}${bad}`, topic: x.body, ans: HW.choice2('No', ['Yes', 'No']), sol: `Use only one end mark: ${x.body}${x.mark}` }; }
                    if (t === 2) return { q: x.body, topic: x.body, ans: HW.choice2('No', ['Yes', 'No']), sol: `Every sentence needs an end mark: ${x.body}${x.mark}` };
                    const wrong = rng.pick(['.', '?', '!'].filter(m => m !== x.mark));
                    return { q: `${x.body}${wrong}`, topic: x.body, ans: HW.choice2('No', ['Yes', 'No']), sol: `${x.why} Correct: ${x.body}${x.mark}` };
                },
            },
            {
                id: 'rewrite', name: 'Add the end mark', level: 2,
                directions: 'Rewrite the sentence with the correct end punctuation.',
                gen(rng) {
                    if (rng.bool(0.2)) { const [i, rest] = rng.pick(INTERJ); return { q: `<i>${i} ${rest.charAt(0).toLowerCase() + rest.slice(1)}</i>`, topic: i, ans: HW.rewrite(`${i}! ${rest}!`, [`${i}! ${rest}!`, `${i}, ${rest.charAt(0).toLowerCase() + rest.slice(1)}!`]), sol: `The interjection "${i}" shows strong feeling: exclamation points.` }; }
                    const x = sentence(rng);
                    return { q: `<i>${x.body}</i>`, topic: x.body, ans: HW.rewrite(`${x.body}${x.mark}`), sol: x.why };
                },
            },
            {
                id: 'indirect', name: 'Direct or indirect question?', level: 2,
                directions: 'Does this sentence end with a question mark or a period? (Indirect questions — "She asked what time it was" — are statements.)',
                gen(rng) {
                    const direct = rng.bool();
                    const body = direct ? rng.pick(QUESTIONS) : rng.pick(INDIRECT);
                    return { q: `${body} ${HW.blank}`, topic: body, ans: HW.choice2(direct ? '?' : '.', ['.', '?']), sol: direct ? 'This asks a question directly, so it takes a question mark.' : 'This only tells about a question (an indirect question), so it is a statement and ends with a period.' };
                },
            },
            {
                id: 'abbrev', name: 'Abbreviations', level: 2,
                directions: 'Write the abbreviation with its period, or choose the correct form.',
                gen(rng) {
                    if (rng.bool(0.35)) {
                        const a = rng.pick(NO_DOTS), [, ab] = rng.pick(ABBR);
                        return { q: `Which abbreviation is written correctly?`, topic: a, ans: HW.mc(rng, a, [a.split('').join('.') + '.', ab.replace('.', '')], { inline: true, exact: true }), sol: `Some abbreviations made of capital letters, like ${a}, take no periods; shortened words like ${ab} do.` };
                    }
                    const [full, ab] = rng.pick(ABBR);
                    const q = rng.bool() ? `${full} → ${HW.blank}` : `Write the abbreviation for <b>${full}</b>.`;
                    return { q, topic: full, ans: HW.text(ab, [ab], { exact: true }), sol: `A shortened word ends with a period: ${full} → ${ab}` };
                },
            },
            {
                id: 'initials', name: 'Initials', level: 2,
                directions: 'Rewrite the name with capital letters and a period after each initial.',
                gen(rng) {
                    const first = rng.pick(NAMES), last = rng.pick(LASTS);
                    const i1 = rng.pick(LETTERS), i2 = rng.pick(LETTERS.replace(i1, ''));
                    const right = rng.pick([`${first} ${i1}. ${last}`, `${i1}. ${i2}. ${last}`, `${first} ${i1}. ${i2}. ${last}`]);
                    const broken = right.replace(/\./g, '').toLowerCase();
                    return { q: `<i>${broken}</i>`, topic: last, ans: HW.text(right, [right], { exact: true, lines: 1 }), sol: 'Each initial is a capital letter followed by a period.' };
                },
            },
            {
                id: 'correct', name: 'Which is punctuated correctly?', level: 2,
                directions: 'Choose the correctly punctuated sentence.',
                gen(rng) {
                    const x = sentence(rng);
                    const wrongs = [`${x.body}${rng.pick(['?!', '!!', '!!!'])}`, x.body, `${x.body}${rng.pick(['.', '?', '!'].filter(m => m !== x.mark))}`];
                    return { q: 'Which is correct?', topic: x.body, ans: HW.mc(rng, `${x.body}${x.mark}`, rng.sample(wrongs, 2), { exact: true }), sol: `${x.why} Use exactly one end mark.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) { const x = sentence(rng); const claim = rng.bool(); const m = claim ? x.mark : rng.pick(['.', '?', '!'].filter(z => z !== x.mark)); return { q: `"${x.body}" should end with ${HW.an(MARK_NAME[m])} ${MARK_NAME[m]}.`, topic: x.body, ans: HW.tf(claim), sol: x.why }; }
                    if (t === 1) { const body = rng.pick(INDIRECT); const claim = rng.bool(); return { q: `"${body}" should end with a ${claim ? 'period' : 'question mark'}.`, topic: body, ans: HW.tf(claim), sol: 'It is an indirect question — it tells about a question — so it ends with a period.' }; }
                    const facts = [['A sentence can end with "?!" to show a surprised question.', false, 'Choose one mark — either ? or ! — never both.'], ['Every sentence needs an end mark.', true, 'A period, question mark or exclamation point shows where it ends.'], ['Abbreviations like Dr. and St. end with a period.', true, 'A shortened word takes a period; NASA and FBI do not.'], ['Using many exclamation points makes writing stronger.', false, 'Overused exclamation points lose their power; use them sparingly.'], ['A polite command such as "Please close the door" ends with a period.', true, 'Only urgent commands take an exclamation point.'], ['An indirect question ends with a question mark.', false, '"She asked what time it was." is a statement and takes a period.']];
                    const [claim, truth, why] = rng.pick(facts);
                    return { q: claim, topic: claim.slice(0, 20), ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'overuse', name: 'Too many exclamation points', level: 3,
                directions: 'Every sentence here ends with an exclamation point. Rewrite the lines with the right end mark for each sentence.',
                gen(rng) {
                    const [i, rest] = rng.pick(INTERJ);
                    const q1 = rng.pick(QUESTIONS), s1 = rng.pick(STATEMENTS), c1 = rng.pick(POLITE);
                    const parts = rng.pick([[`${i}!`, `${q1}?`, `${s1}.`], [`${i}! ${rest}!`, `${q1}?`, `${c1}.`], [`${i}! ${rest}!`, `${s1}.`, `${q1}?`]]);
                    const right = parts.join(' ');
                    const broken = right.replace(/[.?]/g, '!');
                    return { q: `<i>${broken}</i>`, topic: q1, ans: HW.rewrite(right), sol: 'Only the strong feeling keeps its exclamation point; the question takes ? and the statement or polite command takes a period.' };
                },
            },
            {
                id: 'marks', name: 'Three sentences, three marks', level: 3,
                directions: 'Name the end mark each sentence needs, in order, separated by commas (for example: period, question mark, exclamation point).',
                gen(rng) {
                    const kinds = rng.shuffle(['statement', 'question', rng.pick(['exclamation', 'urgent'])]);
                    const xs = kinds.map(k => sentence(rng, [k]));
                    return { q: xs.map((x, i) => `${i + 1}. ${x.body} ${HW.blank}`).join('<br>'), topic: xs[0].body, ans: HW.seq(xs.map(x => MARK_NAME[x.mark])), sol: xs.map((x, i) => `${i + 1}: ${MARK_NAME[x.mark]} (${KIND_NAME[x.kind].toLowerCase()})`).join('; ') + '.' };
                },
            },
            {
                id: 'write', name: 'Write your own', level: 3,
                directions: 'Write the kind of sentence asked for, with the correct end mark.',
                gen(rng) {
                    const topic = rng.pick(Object.keys(WRITE_MODELS));
                    const kind = rng.pick(Object.keys(KIND_NAME));
                    const x = { kind, mark: kind === 'question' ? '?' : kind === 'statement' || kind === 'command' ? '.' : '!' };
                    const label = { statement: 'a statement', command: 'a polite command', question: 'a question', exclamation: 'a sentence that shows strong feeling', urgent: 'an urgent warning' }[x.kind];
                    return { q: `Write ${label} about ${topic}.`, topic: label, ans: HW.open(WRITE_MODELS[topic][kind], [`It is ${label}`, `It ends with ${HW.an(MARK_NAME[x.mark])} ${MARK_NAME[x.mark]} and nothing else`, 'Starts with a capital letter'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['choose', 7], ['reason', 5], ['ok', 4], ['rewrite', 6], ['indirect', 4], ['abbrev', 5], ['initials', 3], ['correct', 4], ['tf', 3], ['overuse', 3], ['marks', 3], ['write', 3]],
    });
})();
