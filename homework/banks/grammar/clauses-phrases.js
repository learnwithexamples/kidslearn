/* Homework: Clauses & Phrases — grammar/sentence-structure/clauses-phrases.html
   Phrase (no subject + verb) vs clause (subject + verb); noun, verb and prepositional phrases;
   independent vs dependent clauses; the comma rule; adjective, adverb and noun clauses. */
(function () {
    'use strict';

    // ── Phrases ──────────────────────────────────────────────────────────────
    const PREP = ['in the morning', 'under the big oak tree', 'onto the table', 'through the park', 'after school', 'on the shelf', 'behind the barn', 'across the street', 'before dinner', 'at the bus stop', 'near the river', 'over the fence', 'during the storm', 'inside the old box', 'along the beach', 'beside my desk', 'from the library', 'between the trees', 'without a sound', 'with a loud crash', 'into the cold water', 'around the corner'];
    const NOUNP = ['the big red balloon', 'my best friend from school', 'a cup of hot chocolate', 'the tall kid in the back row', 'a box of crayons', 'the old wooden bridge', 'three noisy puppies', 'the shiny new bicycle', 'a slice of warm bread', 'the little gray kitten', 'our cheerful bus driver', 'a bowl of cold cereal', 'the broken garden gate', 'my grandmother\'s silver ring', 'a pile of autumn leaves', 'the last cookie on the plate'];
    const VERBP = ['has been running', 'will be arriving', 'should have finished', 'is sleeping', 'might have forgotten', 'was singing', 'can swim', 'have eaten', 'had been waiting', 'will study', 'could have won', 'were laughing', 'must be hiding', 'is going to rain', 'has grown', 'may have left'];
    const PHRASE_TYPE = { prepositional: PREP, noun: NOUNP, verb: VERBP };
    const PHRASE_WHY = {
        prepositional: p => `It begins with the preposition "${p.split(' ')[0]}" and ends with a noun; there is no subject doing a verb.`,
        noun: () => 'It names a person or thing with its describing words; there is no verb.',
        verb: p => `It is a main verb with its helping verb${/ .* /.test(p) ? 's' : ''}, but no subject.`,
    };

    // ── Clauses ──────────────────────────────────────────────────────────────
    const INDEP = ['the sun is shining', 'I love reading books', 'my sister plays the piano', 'the dog barked loudly', 'we stayed inside', 'the game was canceled', 'she found her keys', 'the baby is sleeping', 'our team won', 'the bread smells wonderful', 'he fixed the flat tire', 'the leaves turned red', 'Maya painted the fence', 'the bus was late', 'they built a sandcastle', 'the kitten chased a moth', 'Grandpa tells great stories', 'the lights went out', 'we planted sunflowers', 'the river flooded the field', 'I finished the puzzle', 'the twins giggled', 'the soup is ready', 'my shoes are muddy', 'the parade starts at noon', 'Noah dropped his ice cream', 'the stars came out', 'our class visited the zoo', 'the phone rang twice', 'Aisha scored a goal', 'the ice melted quickly', 'the museum opens early', 'a squirrel stole the muffin', 'the snow kept falling', 'we laughed for an hour', 'the horse jumped the fence'];
    // [dependent clause (adverb clause), compatible independent clauses]
    const DEP = [
        ['because it was raining', ['we stayed inside', 'the game was canceled', 'the picnic ended early']],
        ['when I finish my homework', ['I can play outside', 'I will call you', 'we can bake cookies']],
        ['if you study hard', ['you will pass the test', 'you will learn a lot', 'the quiz will feel easy']],
        ['although it was cold', ['we went swimming', 'the kids played outside', 'nobody wore a jacket']],
        ['while we waited for the bus', ['it started to snow', 'Omar told a joke', 'we played a word game']],
        ['since the store was closed', ['we drove home', 'Dad made pancakes instead', 'we skipped the shopping']],
        ['unless it snows tonight', ['school will be open', 'we will have practice', 'the trip is still on']],
        ['after the bell rang', ['the hallway filled with students', 'everyone rushed outside', 'the teacher packed her bag']],
        ['before the movie started', ['we bought popcorn', 'Maya found our seats', 'the lights went dim']],
        ['until the rain stopped', ['we waited under the awning', 'the ducks hid in the reeds', 'nobody left the tent']],
        ['as soon as the cake cooled', ['Grandma added the frosting', 'we cut the first slice', 'the kitchen smelled sweet']],
        ['when the bell rings', ['class is over', 'we line up at the door', 'lunch begins']],
        ['because the puppy was hungry', ['it whined by its bowl', 'Lucas filled the dish', 'it chewed my shoe']],
        ['even though the hill was steep', ['the hikers kept climbing', 'Priya rode her bike up', 'nobody complained']],
        ['if the weather is nice', ['we will eat outside', 'the fair will open', 'Dad will wash the car']],
        ['while the soup simmered', ['Mom set the table', 'the cat watched the pot', 'we sliced the bread']],
        ['because she was tired', ['Elena went to bed early', 'she skipped the party', 'the walk felt long']],
        ['whenever the wind blows', ['the shutters rattle', 'the kite climbs higher', 'the leaves whisper']],
        ['since you asked nicely', ['you may borrow my bike', 'I will share the snacks', 'we can stay longer']],
        ['after we cleaned the garage', ['we rode our scooters', 'Dad grilled burgers', 'the car finally fit inside']],
        ['until the paint dries', ['keep the door open', 'nobody may sit on the bench', 'the room will smell funny']],
        ['because the alarm did not ring', ['Theo missed the bus', 'we were late for school', 'breakfast was rushed']],
        ['if the river rises', ['the bridge will close', 'the ducks will be happy', 'we will move the tents']],
        ['when the music stopped', ['everyone froze', 'the dancers bowed', 'the baby woke up']],
    ];
    const SUBS = ['because', 'when', 'if', 'although', 'while', 'since', 'unless', 'after', 'before', 'until', 'as soon as', 'even though', 'whenever'];
    const subOf = dep => SUBS.filter(s => dep.startsWith(s + ' ')).sort((a, b) => b.length - a.length)[0];
    const depFirst = (dep, ind) => `${HW.cap(dep)}, ${ind}.`;
    const indFirst = (dep, ind) => `${HW.cap(ind)} ${dep}.`;

    // Adjective clauses (who/which/that/where/whose) and noun clauses (what/that/whoever/why …)
    const ADJ_CL = [['The book <u>that I borrowed</u> is interesting.', 'that I borrowed'], ['She is the girl <u>who won the contest</u>.', 'who won the contest'], ['This is the house <u>where I grew up</u>.', 'where I grew up'], ['The boy <u>who lives next door</u> is my friend.', 'who lives next door'], ['I found the pen <u>that you lost</u>.', 'that you lost'], ['The dog <u>which barks all night</u> belongs to Mr. Lee.', 'which barks all night'], ['That is the park <u>where we fly kites</u>.', 'where we fly kites'], ['The teacher <u>whose class won</u> brought cupcakes.', 'whose class won'], ['The cookies <u>that Grandma baked</u> are gone.', 'that Grandma baked'], ['We met a man <u>who trains dolphins</u>.', 'who trains dolphins'], ['The road <u>that leads to the lake</u> is closed.', 'that leads to the lake'], ['I remember the day <u>when we adopted Biscuit</u>.', 'when we adopted Biscuit']];
    const NOUN_CL = [['<u>What she said</u> made me laugh.', 'what she said'], ['I know <u>that you tried your best</u>.', 'that you tried your best'], ['<u>Whoever arrives first</u> wins the prize.', 'whoever arrives first'], ['Nobody knows <u>why the lights went out</u>.', 'why the lights went out'], ['<u>What we need</u> is more time.', 'what we need'], ['Tell me <u>how you solved it</u>.', 'how you solved it'], ['I wonder <u>where the cat is hiding</u>.', 'where the cat is hiding'], ['<u>Whatever you decide</u> is fine with me.', 'whatever you decide'], ['She asked <u>when the bus leaves</u>.', 'when the bus leaves'], ['I believe <u>that honesty matters</u>.', 'that honesty matters'], ['<u>Who broke the vase</u> is still a mystery.', 'who broke the vase'], ['Do you know <u>what time it is</u>?', 'what time it is']];

    // Simple sentences with exactly one prepositional phrase: [start, phrases]
    const PREP_SENT = [
        ['The cat jumped', ['onto the table', 'over the fence', 'off the couch', 'into the basket']],
        ['We walked', ['through the park', 'along the beach', 'across the street', 'around the corner']],
        ['The book is', ['on the shelf', 'under the bed', 'inside my backpack', 'beside the lamp']],
        ['The children hid', ['behind the barn', 'under the big oak tree', 'inside the old box', 'between the bushes']],
        ['Grandpa waited', ['at the bus stop', 'near the river', 'by the front door', 'outside the bakery']],
        ['The frog sat', ['on a lily pad', 'beside the pond', 'under a leaf', 'in the mud']],
        ['My brother sleeps', ['until noon', 'with the light on', 'in the top bunk', 'during long car rides']],
        ['The ball rolled', ['down the hill', 'into the street', 'under the car', 'toward the goal']],
        ['She practices the violin', ['before dinner', 'after school', 'in the garage', 'for an hour']],
        ['The birds flew', ['over the mountains', 'toward the sunset', 'above the trees', 'across the lake']],
        ['The letter came', ['from my cousin', 'in a blue envelope', 'before breakfast', 'without a stamp']],
        ['The puppy ran', ['around the yard', 'through the sprinkler', 'to the gate', 'past the mailbox']],
    ];
    const FRONT_PREP = ['After school', 'In the morning', 'Before dinner', 'During the storm', 'On Saturday', 'At noon', 'After the game', 'In the summer'];
    const PLAIN = ['I play soccer', 'we feed the chickens', 'Dad reads the newspaper', 'the twins practice piano', 'Grandma waters her roses', 'the dog naps', 'we visit the library', 'Noah rides his bike'];

    const S = HW.cap;

    HW.register({
        id: 'grammar/clauses-phrases',
        subject: 'Grammar', icon: '🔤', title: 'Clauses & Phrases',
        page: 'grammar/sentence-structure/clauses-phrases.html',
        color: '#2b8a3e',
        reminder: 'A clause has both a subject and a verb; a phrase does not. An independent clause can stand alone as a sentence; a dependent clause cannot. When the dependent clause comes first, put a comma after it.',
        practice: [
            {
                id: 'phrase-or-clause', name: 'Phrase or clause?', level: 1,
                directions: 'Does the group of words have both a subject and a verb? Then it is a clause. If not, it is a phrase.',
                gen(rng) {
                    const clause = rng.bool();
                    if (clause) {
                        const dep = rng.bool(0.4);
                        const text = dep ? rng.pick(DEP)[0] : rng.pick(INDEP);
                        return { q: `<b>${text}</b>`, topic: text, ans: HW.choice2('Clause', ['Phrase', 'Clause']), sol: `It has a subject and a verb, so it is a clause${dep ? ' (a dependent one — it cannot stand alone)' : ''}.` };
                    }
                    const type = rng.pick(['prepositional', 'noun', 'verb']);
                    const text = rng.pick(PHRASE_TYPE[type]);
                    return { q: `<b>${text}</b>`, topic: text, ans: HW.choice2('Phrase', ['Phrase', 'Clause']), sol: `${S(type)} phrase — ${PHRASE_WHY[type](text)}` };
                },
            },
            {
                id: 'indep-dep', name: 'Independent or dependent?', level: 1,
                directions: 'Can the clause stand alone as a complete sentence (independent), or does it leave you waiting for more (dependent)?',
                gen(rng) {
                    const dep = rng.bool();
                    const text = dep ? rng.pick(DEP)[0] : rng.pick(INDEP);
                    return { q: `<b>${S(text)}</b>`, topic: text, ans: HW.choice2(dep ? 'Dependent' : 'Independent', ['Independent', 'Dependent']), sol: dep ? `"${subOf(text)}" makes it an incomplete thought — what happened? It needs an independent clause.` : 'It is a complete thought and could end with a period, so it is independent.' };
                },
            },
            {
                id: 'subordinator', name: 'Words that make a clause dependent', level: 1,
                directions: 'Find the word (or words) that makes the clause dependent.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const dep = rng.pick(DEP)[0];
                        const sub = subOf(dep);
                        return { q: `<b>${S(dep)}</b>`, topic: dep, ans: HW.text(sub), sol: `"${sub}" is a subordinating conjunction; it turns "${dep.slice(sub.length + 1)}" into a dependent clause.` };
                    }
                    const sub = rng.pick(SUBS.filter(s => !/ /.test(s)));
                    const wrong = rng.sample(['the', 'dog', 'ran', 'happy', 'and', 'quickly', 'blue', 'she', 'table', 'jumped', 'green', 'or'], 3);
                    return { q: 'Which word can begin a dependent clause?', topic: sub, ans: HW.mc(rng, sub, wrong, { inline: true }), sol: `"${sub}" is a subordinating conjunction, like because, when, if and although.` };
                },
            },
            {
                id: 'phrase-type', name: 'What kind of phrase?', level: 2,
                directions: 'Is the phrase a noun phrase, a verb phrase or a prepositional phrase?',
                gen(rng) {
                    const type = rng.pick(['prepositional', 'noun', 'verb']);
                    const text = rng.pick(PHRASE_TYPE[type]);
                    return { q: `<b>${text}</b>`, topic: text, ans: HW.mc(rng, S(type) + ' phrase', ['Noun phrase', 'Verb phrase', 'Prepositional phrase'], { keepOrder: true }), sol: PHRASE_WHY[type](text) };
                },
            },
            {
                id: 'find-dep', name: 'Find the dependent clause', level: 2,
                directions: 'Write the dependent clause in the sentence.',
                gen(rng) {
                    const [dep, inds] = rng.pick(DEP), ind = rng.pick(inds);
                    const first = rng.bool();
                    return { q: first ? depFirst(dep, ind) : indFirst(dep, ind), topic: dep, ans: HW.text(dep), sol: `"${dep}" starts with "${subOf(dep)}" and cannot stand alone; "${S(ind)}." can.` };
                },
            },
            {
                id: 'find-prep', name: 'Find the prepositional phrase', level: 2,
                directions: 'Write the prepositional phrase (the preposition and everything up to its noun).',
                gen(rng) {
                    if (rng.bool(0.65)) {
                        const [start, phrases] = rng.pick(PREP_SENT), ph = rng.pick(phrases);
                        return { q: `${start} ${ph}.`, topic: ph, ans: HW.text(ph), sol: `"${ph.split(' ')[0]}" is the preposition; the phrase ends with the noun "${ph.split(' ').slice(-1)[0]}".` };
                    }
                    const fp = rng.pick(FRONT_PREP), pl = rng.pick(PLAIN);
                    return { q: `${fp}, ${pl}.`, topic: fp.toLowerCase(), ans: HW.text(fp.toLowerCase(), [fp, fp.toLowerCase()]), sol: `"${fp}" begins with the preposition "${fp.split(' ')[0]}" and tells when.` };
                },
            },
            {
                id: 'comma', name: 'The comma rule', level: 2,
                directions: 'Choose the sentence that is punctuated correctly.',
                gen(rng) {
                    const [dep, inds] = rng.pick(DEP), ind = rng.pick(inds);
                    const first = rng.bool();
                    const right = first ? depFirst(dep, ind) : indFirst(dep, ind);
                    const wrong = first ? `${S(dep)} ${ind}.` : `${S(ind)}, ${dep}.`;
                    return { q: 'Which sentence is punctuated correctly?', topic: dep, ans: HW.mc(rng, right, [wrong], { exact: true }), sol: first ? 'The dependent clause comes first, so a comma separates it from the independent clause.' : 'The dependent clause comes second, so no comma is needed.' };
                },
            },
            {
                id: 'combine', name: 'Combine the sentences', level: 2,
                directions: 'Join the two sentences into one, using the word in parentheses. Watch the comma rule.',
                gen(rng) {
                    const [dep, inds] = rng.pick(DEP), ind = rng.pick(inds);
                    const sub = subOf(dep), rest = dep.slice(sub.length + 1);
                    return {
                        q: `<i>${S(ind)}. ${S(rest)}.</i> (${sub})`, topic: dep,
                        ans: HW.rewrite(indFirst(dep, ind), [indFirst(dep, ind), depFirst(dep, ind)]),
                        sol: `"${sub}" makes "${rest}" a dependent clause. Either order works: "${indFirst(dep, ind)}" or "${depFirst(dep, ind)}"`,
                    };
                },
            },
            {
                id: 'dep-type', name: 'What kind of dependent clause?', level: 3,
                directions: 'Is the underlined clause an adjective clause (describes a noun), an adverb clause (tells when, why or under what condition) or a noun clause (acts as a noun)?',
                gen(rng) {
                    const kind = rng.pick(['Adjective', 'Adverb', 'Noun']);
                    let q, text, why;
                    if (kind === 'Adverb') {
                        const [dep, inds] = rng.pick(DEP), ind = rng.pick(inds);
                        q = rng.bool() ? `<u>${S(dep)}</u>, ${ind}.` : `${S(ind)} <u>${dep}</u>.`;
                        text = dep; why = `It starts with "${subOf(dep)}" and tells ${/^(because|since)/.test(dep) ? 'why' : /^(if|unless)/.test(dep) ? 'under what condition' : /^(although|even though)/.test(dep) ? 'in spite of what' : 'when'}, so it describes the verb.`;
                    } else {
                        [q, text] = rng.pick(kind === 'Adjective' ? ADJ_CL : NOUN_CL);
                        why = kind === 'Adjective' ? `It starts with "${text.split(' ')[0]}" and describes the noun right before it.` : `The whole clause works as a noun (the subject or object of the sentence).`;
                    }
                    return { q, topic: text, ans: HW.mc(rng, kind + ' clause', ['Adjective clause', 'Adverb clause', 'Noun clause'], { keepOrder: true }), sol: why };
                },
            },
            {
                id: 'complete', name: 'Complete sentence or fragment?', level: 3,
                directions: 'True or false: this is a complete sentence.',
                gen(rng) {
                    const complete = rng.bool();
                    if (complete) {
                        const [dep, inds] = rng.pick(DEP), ind = rng.pick(inds);
                        const q = rng.bool(0.5) ? depFirst(dep, ind) : rng.bool() ? indFirst(dep, ind) : `${S(ind)}.`;
                        return { q: `<i>${q}</i>`, topic: dep, ans: HW.tf(true), sol: `It contains the independent clause "${ind}", a complete thought.` };
                    }
                    const dep = rng.bool(0.7) ? rng.pick(DEP)[0] : rng.pick(PREP);
                    const isClause = DEP.some(d => d[0] === dep);
                    return { q: `<i>${S(dep)}.</i>`, topic: dep, ans: HW.tf(false), sol: isClause ? `It is only a dependent clause; "${subOf(dep)}" leaves the thought unfinished.` : 'It is only a prepositional phrase — there is no subject and no verb.' };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Finish the sentence by adding an independent clause. Remember the comma if the dependent clause comes first.',
                gen(rng) {
                    const [dep, inds] = rng.pick(DEP);
                    const first = rng.bool();
                    return {
                        q: first ? `<b>${S(dep)}</b>, ${HW.blank}` : `${HW.blank} <b>${dep}</b>.`, topic: dep,
                        ans: HW.open(first ? depFirst(dep, inds[0]) : indFirst(dep, inds[0]), ['Adds a clause with its own subject and verb that can stand alone', first ? 'A comma follows the dependent clause' : 'No comma is needed', 'Ends with a period'], { lines: 2 }),
                    };
                },
            },
        ],
        assignment: [['phrase-or-clause', 8], ['indep-dep', 6], ['subordinator', 3], ['phrase-type', 5], ['find-dep', 5], ['find-prep', 5], ['comma', 5], ['combine', 4], ['dep-type', 3], ['complete', 3], ['write', 3]],
    });
})();
