/* Homework: Interjections — grammar/parts-of-speech/interjections.html
   Words that express a sudden feeling; the feeling they show; exclamation point for strong feeling,
   comma for mild; telling interjections apart from other parts of speech. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];

    // Each entry: a feeling, the interjections that show it, and the rest of the sentence.
    // A rest ending in "!" is strong (interjection + "!"); a rest ending in "." is mild (interjection + ",").
    const FEEL = [
        { feeling: 'Joy', words: ['Yay', 'Hooray', 'Hurray', 'Yippee', 'Woohoo'], rests: ['We won the game!', "It's my birthday!", 'School is out for summer!', "We're going to the amusement park!", 'I got an A on my test!', 'The snow day is official!', 'Grandma is coming to visit!', 'The pool opens today!'] },
        { feeling: 'Surprise', words: ['Whoa', 'Gosh', 'Goodness'], rests: ['That was close!', 'Look at the size of that pumpkin!', "I didn't see you there!", 'That magic trick was incredible!', 'The balloon just popped!', 'Look how fast that car is going!', 'I never expected that ending!'] },
        { feeling: 'Pain or distress', words: ['Ouch', 'Ow'], rests: ['I stubbed my toe!', 'That really hurt!', 'I bit my tongue!', 'The sand is burning hot!', 'That bee stung me!', 'I bumped my knee on the desk!'] },
        { feeling: 'Pain or distress', words: ['Yikes', 'Eek'], rests: ["That's a big spider!", 'A mouse just ran under the table!', 'The water is freezing!', 'There is a snake on the path!'] },
        { feeling: 'Pain or distress', words: ['Ugh'], rests: ['I have so much homework.', 'My socks are soaking wet.', 'This soup is cold.', 'The bus is late again.'] },
        { feeling: 'Greeting or attention', words: ['Hi', 'Hello'], rests: ['How are you doing?', 'Nice to meet you!', 'Is anybody home?', 'Welcome to our class!'] },
        { feeling: 'Greeting or attention', words: ['Hey'], rests: ['Wait for me!', "Watch where you're going!", 'Give that back!', 'Look over there!'] },
        { feeling: 'Greeting or attention', words: ['Psst', 'Hey'], rests: ['Come over here.', 'Can you help me with this?', 'Your shoe is untied.', 'Pass me the glue, please.'] },
        { feeling: 'Agreement or disagreement', words: ['Yes', 'Yeah'], rests: ["That's exactly right!", 'I would love some.', "Let's do it!", 'I agree with you.'] },
        { feeling: 'Agreement or disagreement', words: ['No', 'Nope'], rests: ["I don't think so.", 'That is not what happened.', 'I have never been there.'] },
        { feeling: 'Agreement or disagreement', words: ['Okay', 'Alright'], rests: ["I'll do it.", "Let's go.", 'You can borrow my pencil.', 'We can try your idea first.'] },
        { feeling: 'Thinking or hesitation', words: ['Hmm', 'Um', 'Uh', 'Er', 'Well'], rests: ['Let me think about that.', "I'm not sure what to say.", "That's an interesting question.", 'I suppose that makes sense.', 'Maybe we should ask first.', 'I think the answer is seven.'] },
        { feeling: 'Disappointment or sadness', words: ['Oh no', 'Darn', 'Rats'], rests: ['I forgot my lunch!', 'I missed the bus!', 'We lost the game!', 'I left my homework at home!', 'The ice cream fell on the ground!'] },
        { feeling: 'Disappointment or sadness', words: ['Aww', 'Alas', 'Boo'], rests: ["That's so sad.", 'The game is canceled.', 'The puppy has to go home now.', 'Our team lost again.', 'The fair is over for this year.'] },
    ];
    const FEELINGS = [...new Set(FEEL.map(f => f.feeling))];
    const ALL_WORDS = [...new Set(FEEL.flatMap(f => f.words))];
    const strong = rest => /!$/.test(rest);
    const lower = rest => /^I\b/.test(rest) ? rest : rest.charAt(0).toLowerCase() + rest.slice(1);
    /** Builds the correctly punctuated sentence for an interjection + rest. */
    const sentence = (w, rest) => strong(rest) ? `${w}! ${rest}` : `${w}, ${lower(rest)}`;
    /** "…" said Name. — a period inside the quote becomes a comma before the dialogue tag. */
    const quoted = (s, verb, name) => `"${/\.$/.test(s) ? s.slice(0, -1) + ',' : s}" ${verb} ${name}.`;
    const pickItem = (rng, filter = () => true) => {
        const f = rng.pick(FEEL.filter(filter));
        const w = rng.pick(f.words), rest = rng.pick(f.rests);
        return { f, w, rest, s: sentence(w, rest), strong: strong(rest) };
    };

    // Words that are interjections in one sentence and another part of speech in another: [word, interjection use, other use, other part of speech]
    const DOUBLE = [
        ['Well', 'Well, I think we should go now.', 'The farmer dug a deep well.', 'noun'],
        ['well', 'Well, that is a surprise.', 'She plays the piano well.', 'adverb'],
        ['Yes', 'Yes, I would love some tea.', 'She gave a quick yes to the plan.', 'noun'],
        ['No', "No, I don't think so.", 'There is no milk left in the fridge.', 'adjective'],
        ['Okay', "Okay, I'll do it.", 'The movie was okay.', 'adjective'],
        ['Great', 'Great! You made it on time!', 'We had a great time at the lake.', 'adjective'],
        ['Wow', 'Wow! Look at that sunset!', 'The fireworks will wow the crowd.', 'verb'],
        ['Boo', 'Boo, our team lost again.', 'The fans began to boo.', 'verb'],
        ['Sorry', "Sorry, I didn't mean to bump you.", 'I feel sorry for the lost puppy.', 'adjective'],
        ['Thanks', 'Thanks, that was very kind of you.', 'We gave thanks for the meal.', 'noun'],
        ['Hello', 'Hello! Nice to meet you!', 'She waved a cheerful hello.', 'noun'],
        ['Cheers', 'Cheers, everyone, and enjoy the party!', 'Loud cheers filled the stadium.', 'noun'],
        ['Bravo', 'Bravo! What a performance!', 'The crowd shouted a loud bravo.', 'noun'],
        ['Shh', 'Shh, the baby is sleeping.', 'A soft shh came from the librarian.', 'noun'],
    ];
    const POS_WHY = { noun: 'it names a thing', adjective: 'it describes a noun', verb: 'it shows an action', adverb: 'it tells how' };

    HW.register({
        id: 'grammar/interjections',
        subject: 'Grammar', icon: '❗', title: 'Interjections',
        page: 'grammar/parts-of-speech/interjections.html',
        color: '#c2255c',
        reminder: 'An interjection is a word or short phrase that shows a sudden feeling (Wow! Ouch! Hmm,). It is not grammatically connected to the rest of the sentence. Strong feeling: exclamation point. Mild feeling: comma.',
        practice: [
            {
                id: 'find', name: 'Find the interjection', level: 1,
                directions: 'Write the interjection in the sentence.',
                gen(rng) {
                    const x = pickItem(rng);
                    const name = rng.pick(NAMES);
                    const q = rng.bool(0.3) ? quoted(x.s, rng.pick(['said', 'shouted', 'whispered', 'cried', 'muttered']), name) : x.s;
                    return { q, topic: x.w.toLowerCase(), ans: HW.text(x.w), sol: `"${x.w}" shows a sudden feeling (${x.f.feeling.toLowerCase()}) and is not part of the sentence's grammar — that makes it an interjection.` };
                },
            },
            {
                id: 'feeling', name: 'What feeling does it show?', level: 1,
                directions: 'What feeling does the underlined interjection express?',
                gen(rng) {
                    const x = pickItem(rng);
                    const wrong = rng.sample(FEELINGS.filter(f => f !== x.f.feeling), 3);
                    const opts = FEELINGS.filter(f => f === x.f.feeling || wrong.includes(f));
                    return { q: x.s.replace(x.w, HW.u(x.w)), topic: x.w.toLowerCase(), ans: HW.mc(rng, x.f.feeling, opts, { keepOrder: true }), sol: `"${x.w}" is what people say to show ${x.f.feeling.toLowerCase()}; the rest of the sentence ("${x.rest}") fits that feeling.` };
                },
            },
            {
                id: 'choose', name: 'Choose the interjection', level: 1,
                directions: 'Choose the interjection that fits the feeling of the sentence.',
                gen(rng) {
                    const x = pickItem(rng);
                    const others = FEEL.filter(f => f.feeling !== x.f.feeling && f.feeling !== 'Greeting or attention' && f.feeling !== 'Agreement or disagreement');
                    const wrong = rng.sample(others, 2).map(f => rng.pick(f.words));
                    const q = x.strong ? `${HW.blank}! ${x.rest}` : `${HW.blank}, ${lower(x.rest)}`;
                    return { q, topic: x.w.toLowerCase(), ans: HW.mc(rng, x.w, wrong, { inline: true }), sol: `"${x.rest}" shows ${x.f.feeling.toLowerCase()}, and "${x.w}" is the interjection for that feeling${wrong.length ? `; "${wrong[0]}" would show a different feeling` : ''}.` };
                },
            },
            {
                id: 'punctuate', name: 'Exclamation point or comma?', level: 2,
                directions: 'Choose the sentence that is punctuated correctly. Strong feeling: exclamation point. Mild feeling: comma.',
                gen(rng) {
                    const x = pickItem(rng, f => !(f.feeling === 'Greeting or attention' && f.words.includes('Psst')) && f.feeling !== 'Agreement or disagreement');
                    const bad = x.strong ? [`${x.w}, ${lower(x.rest)}`, `${x.w} ${lower(x.rest)}`] : [`${x.w}! ${x.rest}`, `${x.w} ${lower(x.rest)}`];
                    return { q: 'Which is punctuated correctly?', topic: x.w.toLowerCase(), ans: HW.mc(rng, x.s, bad, { exact: true }), sol: x.strong ? `"${x.w}" shows strong ${x.f.feeling.toLowerCase()} here, so it takes an exclamation point, and the next word starts with a capital letter.` : `"${x.w}" shows a mild feeling (${x.f.feeling.toLowerCase()}), so a comma follows it and the sentence goes on in lowercase.` };
                },
            },
            {
                id: 'rewrite', name: 'Add the punctuation', level: 2,
                directions: 'The punctuation after the interjection is missing. Rewrite the sentence correctly. (Capitalize where needed.)',
                gen(rng) {
                    const x = pickItem(rng, f => f.feeling !== 'Agreement or disagreement');
                    const stripped = `${x.w} ${lower(x.rest)}`;
                    const alt = x.strong ? [`${x.w}, ${lower(x.rest)}`] : x.f.feeling === 'Greeting or attention' ? [`${x.w}! ${x.rest}`] : [];
                    return { q: `<i>${stripped}</i>`, topic: x.w.toLowerCase(), ans: HW.rewrite(x.s, [x.s, ...alt]), sol: x.strong ? `Strong feeling: "${x.w}!" then a new sentence with a capital letter, ending in an exclamation point.` : `Mild feeling: a comma after "${x.w}", then the sentence continues and ends with ${/\?$/.test(x.rest) ? 'a question mark' : 'a period'}.` };
                },
            },
            {
                id: 'is-interjection', name: 'Interjection or not?', level: 2,
                directions: 'Is the bold word used as an interjection in this sentence?',
                gen(rng) {
                    const r = rng.int(0, 3);
                    if (r === 0) {   // a real interjection in a sentence
                        const x = pickItem(rng);
                        return { q: x.s.replace(x.w, HW.b(x.w)), topic: x.w.toLowerCase(), ans: HW.choice2('Yes', ['Yes', 'No']), sol: `Yes: "${x.w}" bursts out a feeling (${x.f.feeling.toLowerCase()}) and stands apart from the rest of the sentence.` };
                    }
                    if (r === 1) {   // an ordinary noun, verb or adjective
                        const name = rng.pick(NAMES), n = rng.pick(['kite', 'puppy', 'ladder', 'sandwich', 'bicycle', 'lantern', 'puzzle', 'backpack']), v = rng.pick(['carried', 'found', 'painted', 'dropped', 'fixed', 'washed', 'lifted', 'hid']), adj = rng.pick(['happy', 'nervous', 'proud', 'sleepy', 'excited', 'calm', 'grumpy', 'brave']);
                        const [q, w, pos] = rng.pick([[`${name} ${v} the ${HW.b(n)}.`, n, 'noun'], [`${name} ${HW.b(v)} the ${n}.`, v, 'verb'], [`${name} felt ${HW.b(adj)} all day.`, adj, 'adjective']]);
                        return { q, topic: w, ans: HW.choice2('No', ['Yes', 'No']), sol: `No: "${w}" is ${HW.an(pos)} ${pos} — ${POS_WHY[pos]}. It does not show a sudden feeling on its own.` };
                    }
                    const [w, asInt, asOther, pos] = rng.pick(DOUBLE);
                    const yes = rng.bool();
                    const s = yes ? asInt : asOther;
                    const q = s.replace(new RegExp(`\\b${w}\\b`, 'i'), m => HW.b(m));
                    return { q, topic: w.toLowerCase(), ans: HW.choice2(yes ? 'Yes' : 'No', ['Yes', 'No']), sol: yes ? `Yes: "${w}" bursts out a feeling and is set off from the rest of the sentence.` : `No: here "${w.toLowerCase()}" is ${HW.an(pos)} ${pos} — ${POS_WHY[pos]} and is part of the sentence's grammar.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    if (t === 0) { const x = pickItem(rng); const other = rng.pick(FEELINGS.filter(f => f !== x.f.feeling)); const claim = rng.bool(); return { q: `"${x.w}" usually shows ${(claim ? x.f.feeling : other).toLowerCase()}.`, topic: x.w.toLowerCase(), ans: HW.tf(claim), sol: `"${x.w}" shows ${x.f.feeling.toLowerCase()}, as in "${x.s}"` }; }
                    if (t === 1) { const x = pickItem(rng); const words = x.rest.replace(/[!.?',]/g, '').split(' ').filter(w => w.length > 2 && w !== 'the'); const o = rng.pick(words); const claim = rng.bool(); return { q: `<i>${x.s}</i><br>The interjection is "${claim ? x.w : o}".`, topic: x.w.toLowerCase(), ans: HW.tf(claim), sol: `"${x.w}" is the interjection: it shows the feeling and stands apart from the rest of the sentence.` }; }
                    if (t === 2) { const x = pickItem(rng, f => f.feeling !== 'Agreement or disagreement'); const claim = rng.bool(); return { q: `<i>${x.s}</i><br>"${x.w}" shows a ${claim === x.strong ? 'strong' : 'mild'} feeling here, and its punctuation shows that.`, topic: x.w.toLowerCase(), ans: HW.tf(claim), sol: x.strong ? `"${x.w}!" with an exclamation point shows strong feeling.` : `"${x.w}," with a comma shows mild feeling.` }; }
                    const facts = [['An interjection is grammatically connected to the rest of the sentence.', false, 'Interjections stand apart; the sentence is complete without them.'], ['An interjection is always followed by an exclamation point.', false, 'Mild interjections take a comma (Well, Hmm, Oh).'], ['Interjections express strong emotions or sudden feelings.', true, 'That is what an interjection is for.'], ['An interjection can be more than one word, like "Oh no".', true, '"Oh no" is a two-word interjection.'], ['Interjections add emotion and personality to writing and speech.', true, 'They show how the speaker feels.'], ['A comma after an interjection shows a very strong feeling.', false, 'A comma shows a mild feeling; an exclamation point shows a strong one.']];
                    const [claim, truth, why] = rng.pick(facts);
                    return { q: claim, topic: claim.slice(0, 20), ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'give-one', name: 'Give an interjection', level: 3,
                directions: 'Write an interjection that shows the feeling. (Any fitting interjection counts.)',
                gen(rng) {
                    const feeling = rng.pick(FEELINGS);
                    const words = [...new Set(FEEL.filter(f => f.feeling === feeling).flatMap(f => f.words))];
                    const extra = { Joy: ['Wow', 'Awesome', 'Yes'], Surprise: ['Wow', 'Oh', 'Whoa', 'Oh my'], 'Pain or distress': ['Ugh', 'Argh'], 'Greeting or attention': ['Yo', 'Ahem', 'Hey there'], 'Agreement or disagreement': ['Sure', 'Yep', 'Nah', 'Fine'], 'Thinking or hesitation': ['Let me see', 'Erm'], 'Disappointment or sadness': ['Oh', 'Shoot', 'Oh dear', 'Sigh'] }[feeling] || [];
                    const entry = rng.pick(FEEL.filter(f => f.feeling === feeling));
                    const rest = rng.pick(entry.rests);
                    const q = rng.bool() ? `Feeling: <b>${feeling.toLowerCase()}</b>` : `${HW.blank}${strong(rest) ? '!' : ','} ${strong(rest) ? rest : lower(rest)}`;
                    return { q, topic: feeling, ans: HW.text(entry.words[0], [...words, ...extra]), sol: `Interjections for ${feeling.toLowerCase()}: ${words.join(', ')}.` };
                },
            },
            {
                id: 'two', name: 'Two interjections', level: 3,
                directions: 'Write both interjections in the passage.',
                gen(rng) {
                    const a = pickItem(rng), b = pickItem(rng, f => f.feeling !== a.f.feeling);
                    if (a.w.toLowerCase() === b.w.toLowerCase()) return this.gen(rng);
                    const name = rng.pick(NAMES), name2 = rng.pick(NAMES.filter(n => n !== name));
                    const q = rng.pick([
                        `${a.s} ${b.s}`,
                        `${quoted(a.s, 'said', name)} ${quoted(b.s, 'answered', name2)}`,
                        `${name} looked out the window. "${a.s}" Then ${name2} came in. "${b.s}"`,
                    ]);
                    return { q, topic: [a.w.toLowerCase(), b.w.toLowerCase()], ans: HW.set([a.w, b.w]), sol: `"${a.w}" shows ${a.f.feeling.toLowerCase()} and "${b.w}" shows ${b.f.feeling.toLowerCase()}; each stands apart from its sentence.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write a sentence that begins with the interjection and shows the feeling. Punctuate the interjection correctly.',
                gen(rng) {
                    const x = pickItem(rng);
                    return {
                        q: `Interjection: <b>${x.w}</b> &nbsp; Feeling: ${x.f.feeling.toLowerCase()}`, topic: x.w.toLowerCase(),
                        ans: HW.open(x.s, [`Begins with "${x.w}"`, x.strong ? 'Exclamation point after the interjection, then a capital letter' : 'Comma after the interjection (or an exclamation point if the feeling is strong)', `The rest of the sentence fits the feeling (${x.f.feeling.toLowerCase()})`], { lines: 2 }),
                    };
                },
            },
        ],
        assignment: [['find', 7], ['feeling', 6], ['choose', 4], ['punctuate', 7], ['rewrite', 6], ['is-interjection', 6], ['tf', 4], ['give-one', 4], ['two', 3], ['write', 3]],
    });
})();
