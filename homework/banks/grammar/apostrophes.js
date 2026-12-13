/* Homework: Apostrophes — grammar/punctuation/apostrophes.html
   Possessives (singular, plural ending in s, irregular plural, singular ending in s), contractions,
   its / it's and friends, and when NOT to use an apostrophe. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const S_NAMES = ['James', 'Lucas', 'Thomas', 'Chris', 'Carlos'];

    // Possessives: [owner, thing, rule]
    const SING = [['dog', 'collar'], ['cat', 'tail'], ['teacher', 'desk'], ['girl', 'bike'], ['baby', 'blanket'], ['bird', 'nest'], ['farmer', 'tractor'], ['king', 'crown'], ['boy', 'kite'], ['doctor', 'office'], ['puppy', 'bowl'], ['student', 'backpack'], ['queen', 'garden'], ['pilot', 'helmet']];
    const PLUR = [['dogs', 'collars'], ['teachers', 'lounge'], ['parents', 'car'], ['students', 'projects'], ['girls', 'team'], ['birds', 'nests'], ['kids', 'playground'], ['players', 'uniforms'], ['cats', 'toys'], ['neighbors', 'garden'], ['twins', 'bedroom'], ['workers', 'tools']];
    const IRREG = [['children', 'toys'], ['men', 'clothing'], ['women', 'shoes'], ['people', 'coats'], ['mice', 'cheese'], ['geese', 'pond'], ['oxen', 'cart'], ['sheep', 'wool']];
    const RULES = {
        sing: "A singular owner adds 's.", plur: "A plural owner that already ends in s adds only an apostrophe after the s.",
        irreg: "A plural that does not end in s (children, men, mice) adds 's.", sings: "A singular name ending in s usually adds 's (some writers add only an apostrophe).",
    };
    /** { phrase (e.g. "the dog's collar"), accept, meaning, rule, owner, thing } */
    function possessive(rng) {
        const t = rng.int(0, 3);
        if (t === 0) { const [o, th] = rng.pick(SING); return { phrase: `the ${o}'s ${th}`, accept: [`the ${o}'s ${th}`, `${o}'s ${th}`], meaning: `the ${th} that belongs to the ${o}`, rule: 'sing', owner: 'the ' + o, thing: th, one: true }; }
        if (t === 1) { const [o, th] = rng.pick(PLUR); return { phrase: `the ${o}' ${th}`, accept: [`the ${o}' ${th}`, `${o}' ${th}`], meaning: `the ${th} that belong${/s$/.test(th) ? '' : 's'} to all the ${o}`, rule: 'plur', owner: 'the ' + o, thing: th, one: false }; }
        if (t === 2) { const [o, th] = rng.pick(IRREG); return { phrase: `the ${o}'s ${th}`, accept: [`the ${o}'s ${th}`, `${o}'s ${th}`], meaning: `the ${th} that belong${/s$/.test(th) ? '' : 's'} to the ${o}`, rule: 'irreg', owner: 'the ' + o, thing: th, one: false }; }
        if (rng.bool(0.6)) { const n = rng.pick(NAMES), th = rng.pick(['book', 'backpack', 'lunch', 'drawing', 'jacket', 'bicycle']); return { phrase: `${n}'s ${th}`, accept: [`${n}'s ${th}`], meaning: `the ${th} that belongs to ${n}`, rule: 'sing', owner: n, thing: th, one: true }; }
        const n = rng.pick(S_NAMES), th = rng.pick(['backpack', 'jacket', 'bike', 'lunch']);
        return { phrase: `${n}'s ${th}`, accept: [`${n}'s ${th}`, `${n}' ${th}`], meaning: `the ${th} that belongs to ${n}`, rule: 'sings', owner: n, thing: th, one: true };
    }

    // Contractions: [full form(s), contraction]
    const CONTR = [
        [['do not'], "don't"], [['cannot', 'can not'], "can't"], [['will not'], "won't"], [['should not'], "shouldn't"], [['would not'], "wouldn't"], [['did not'], "didn't"], [['is not'], "isn't"], [['are not'], "aren't"],
        [['was not'], "wasn't"], [['were not'], "weren't"], [['has not'], "hasn't"], [['have not'], "haven't"], [['could not'], "couldn't"],
        [['she is', 'she has'], "she's"], [['he is', 'he has'], "he's"], [['it is', 'it has'], "it's"], [['that is', 'that has'], "that's"], [['who is', 'who has'], "who's"], [['there is', 'there has'], "there's"], [['what is', 'what has'], "what's"],
        [['I will'], "I'll"], [['you will'], "you'll"], [['she will'], "she'll"], [['he will'], "he'll"], [['we will'], "we'll"], [['they will'], "they'll"], [['it will'], "it'll"],
        [['I would', 'I had'], "I'd"], [['you would', 'you had'], "you'd"], [['they would', 'they had'], "they'd"],
        [['I have'], "I've"], [['you have'], "you've"], [['they have'], "they've"], [['we have'], "we've"], [['could have'], "could've"], [['should have'], "should've"],
        [['I am'], "I'm"], [['you are'], "you're"], [['we are'], "we're"], [['they are'], "they're"], [['let us'], "let's"],
        [['does not'], "doesn't"], [['must not'], "mustn't"], [['had not'], "hadn't"], [['he would', 'he had'], "he'd"], [['she would', 'she had'], "she'd"], [['we would', 'we had'], "we'd"],
        [['here is'], "here's"], [['where is', 'where has'], "where's"], [['how is', 'how has'], "how's"], [['would have'], "would've"], [['might have'], "might've"], [['must have'], "must've"],
        [['who will'], "who'll"], [['that will'], "that'll"], [['who would', 'who had'], "who'd"], [['who have'], "who've"],
    ];
    const missing = (full, c) => {   // the letters the apostrophe replaces
        if (c === "won't") return 'the "ill" of will (and the spelling changes)';
        if (c === "can't") return 'the "no"';
        const f = full.replace(' ', ''), out = [];
        let i = 0;
        for (const ch of c) { if (ch === "'") continue; while (f[i] !== ch) out.push(f[i++]); i++; }
        return `the letter${out.length === 1 ? '' : 's'} "${out.join('')}"`;
    };

    // Confusions: [correct, choices, sentence with %, why]
    const CONF = [
        ["It's", ['Its', "It's"], '% raining outside.', '"It is raining" makes sense, so the contraction it\'s is right.'],
        ['its', ['its', "it's"], 'The cat chased % tail.', 'The tail belongs to the cat: possessive its, no apostrophe.'],
        ["It's", ['Its', "It's"], '% a beautiful day.', '"It is a beautiful day": contraction.'],
        ['its', ['its', "it's"], 'The dog wagged % tail.', 'Belonging to the dog: its.'],
        ['its', ['its', "it's"], 'The tree lost % leaves.', 'The leaves belong to the tree: its.'],
        ["it's", ['its', "it's"], 'I think % going to snow.', '"It is going to snow": contraction.'],
        ['its', ['its', "it's"], 'The robot raised % arm.', 'Belonging to the robot: its.'],
        ["It's", ['Its', "It's"], '% been a long day.', '"It has been a long day": contraction.'],
        ["You're", ['Your', "You're"], '% invited to my party.', '"You are invited": contraction.'],
        ['your', ['your', "you're"], 'Is this % book?', 'The book belongs to you: possessive your.'],
        ["You're", ['Your', "You're"], '% my best friend.', '"You are my best friend": contraction.'],
        ['your', ['your', "you're"], "Don't forget % lunch.", 'The lunch belongs to you: your.'],
        ["You're", ['Your', "You're"], '% going to love this movie.', '"You are going to love it": contraction.'],
        ['your', ['your', "you're"], 'Where is % coat?', 'The coat belongs to you: your.'],
        ["They're", ['Their', "They're", 'There'], '% going to the beach tomorrow.', '"They are going": contraction.'],
        ['Their', ['Their', "They're", 'There'], '% house is beautiful.', 'The house belongs to them: their.'],
        ['there', ['their', "they're", 'there'], 'Put it over %.', 'A place: there.'],
        ['There', ['Their', "They're", 'There'], '% are three cookies left.', '"There are" introduces what exists: there.'],
        ['their', ['their', "they're", 'there'], 'The twins lost % gloves.', 'The gloves belong to them: their.'],
        ["They're", ['Their', "They're", 'There'], '% late again.', '"They are late": contraction.'],
        ['there', ['their', "they're", 'there'], 'Look over %!', 'A place: there.'],
        ["Who's", ['Whose', "Who's"], '% coming to the party?', '"Who is coming": contraction.'],
        ['Whose', ['Whose', "Who's"], '% backpack is this?', 'Asks who owns it: possessive whose.'],
        ["Who's", ['Whose', "Who's"], '% at the door?', '"Who is at the door": contraction.'],
        ['Whose', ['Whose', "Who's"], '% turn is it?', 'Asks who owns the turn: whose.'],
        ['whose', ['whose', "who's"], 'I wonder % pencil this is.', 'Asks who owns the pencil: whose.'],
        ["Who's", ['Whose', "Who's"], '% ready for lunch?', '"Who is ready": contraction.'],
        ['its', ['its', "it's"], 'The bird built % nest in the tree.', 'The nest belongs to the bird: its.'],
        ["it's", ['its', "it's"], 'Grab your coat because % cold outside.', '"It is cold outside": contraction.'],
        ['its', ['its', "it's"], 'The company changed % name.', 'The name belongs to the company: its.'],
        ["It's", ['Its', "It's"], '% time to go home.', '"It is time to go home": contraction.'],
        ['its', ['its', "it's"], 'The puppy chewed on % new toy.', 'The toy belongs to the puppy: its.'],
        ["it's", ['its', "it's"], 'I know % your turn next.', '"It is your turn": contraction.'],
        ['its', ['its', "it's"], 'The car needs % tires checked.', 'The tires belong to the car: its.'],
        ["It's", ['Its', "It's"], '% already eight o\'clock.', '"It is already eight o\'clock": contraction.'],
        ['its', ['its', "it's"], 'The school opened % new gym.', 'The gym belongs to the school: its.'],
        ["it's", ['its', "it's"], 'Mom says % too late for a snack.', '"It is too late": contraction.'],
        ['your', ['your', "you're"], 'Please wash % hands.', 'The hands belong to you: your.'],
        ["you're", ['your', "you're"], 'I hope % feeling better.', '"You are feeling better": contraction.'],
        ['Your', ['Your', "You're"], '% drawing is amazing.', 'The drawing belongs to you: your.'],
        ["you're", ['your', "you're"], 'Tell me when % ready.', '"When you are ready": contraction.'],
        ['your', ['your', "you're"], 'Did you finish % homework?', 'The homework belongs to you: your.'],
        ["You're", ['Your', "You're"], '% the fastest runner on the team.', '"You are the fastest runner": contraction.'],
        ['Your', ['Your', "You're"], '% sister called.', 'The sister is yours: your.'],
        ["they're", ['their', "they're", 'there'], 'I think % at the library.', '"They are at the library": contraction.'],
        ['their', ['their', "they're", 'there'], 'The players grabbed % water bottles.', 'The bottles belong to them: their.'],
        ['there', ['their', "they're", 'there'], 'We parked the car over %.', 'A place: there.'],
        ['There', ['Their', "They're", 'There'], '% is a frog in the pond.', '"There is" says what exists: there.'],
        ["They're", ['Their', "They're", 'There'], '% the best team in the league.', '"They are the best team": contraction.'],
        ['Their', ['Their', "They're", 'There'], '% dog is very friendly.', 'The dog belongs to them: their.'],
        ['their', ['their', "they're", 'there'], 'The kids packed % lunches.', 'The lunches belong to them: their.'],
        ["Who's", ['Whose', "Who's"], '% got the map?', '"Who has got the map": contraction.'],
        ['Whose', ['Whose', "Who's"], '% shoes are by the door?', 'Asks who owns the shoes: whose.'],
        ["who's", ['whose', "who's"], 'Do you know % bringing the snacks?', '"Who is bringing the snacks": contraction.'],
        ['whose', ['whose', "who's"], 'That is the girl % kite got stuck.', 'The kite belongs to the girl: whose.'],
        ["Who's", ['Whose', "Who's"], '% going to clean this up?', '"Who is going to clean": contraction.'],
        ['Whose', ['Whose', "Who's"], '% jacket is on the floor?', 'Asks who owns the jacket: whose.'],
        ["who's", ['whose', "who's"], 'I wonder % winning the game.', '"Who is winning": contraction.'],
        ['whose', ['whose', "who's"], 'Find out % lunch box this is.', 'Asks who owns the lunch box: whose.'],
        ['its', ['its', "it's"], 'The turtle pulled % head into the shell.', 'The head belongs to the turtle: its.'],
        ["It's", ['Its', "It's"], '% fun to ride a bike.', '"It is fun": contraction.'],
        ['its', ['its', "it's"], 'The team won % first game.', 'The game belongs to the team: its.'],
        ["it's", ['its', "it's"], 'Dad says % going to be windy.', '"It is going to be windy": contraction.'],
        ['your', ['your', "you're"], 'Is that % bike?', 'The bike belongs to you: your.'],
        ["You're", ['Your', "You're"], '% really good at chess.', '"You are really good": contraction.'],
        ["they're", ['their', "they're", 'there'], 'Ask them if % hungry.', '"If they are hungry": contraction.'],
        ['there', ['their', "they're", 'there'], 'Is anyone in %?', 'A place: there.'],
        ['Their', ['Their', "They're", 'There'], '% garden has huge sunflowers.', 'The garden belongs to them: their.'],
        ["Who's", ['Whose', "Who's"], '% the new student?', '"Who is the new student": contraction.'],
        ['Whose', ['Whose', "Who's"], '% idea was this?', 'Asks who owns the idea: whose.'],
        ["who's", ['whose', "who's"], 'Let me know % coming with us.', '"Who is coming": contraction.'],
    ];

    // Sentences where an apostrophe is wrongly added or left out: [right, wrong, why]
    const PL_NOUNS = ['dogs', 'cats', 'kids', 'birds', 'cars', 'books', 'apples', 'puppies'];
    const PL_VERB = { dogs: 'are playing', cats: 'are sleeping', kids: 'are laughing', birds: 'are singing', cars: 'are parked outside', books: 'are on the shelf', apples: 'are ripe', puppies: 'are hungry' };
    const PRON = [['hers', 'her\'s'], ['ours', 'our\'s'], ['yours', 'your\'s'], ['theirs', 'their\'s']];
    const VERB3 = [['walks', 'walk\'s', 'She', 'to school'], ['plays', 'play\'s', 'He', 'soccer'], ['barks', 'bark\'s', 'The dog', 'at the mail carrier'], ['reads', 'read\'s', 'Maya', 'every night'], ['sings', 'sing\'s', 'Omar', 'in the choir'], ['swims', 'swim\'s', 'The duck', 'across the pond']];
    function wrongUse(rng) {
        const t = rng.int(0, 5);
        if (t === 0) { const n = rng.pick(PL_NOUNS); return { right: `The ${n} ${PL_VERB[n]}.`, wrong: `The ${n.slice(0, -1)}'s ${PL_VERB[n]}.`, why: `"${S(n)}" is just a plural (more than one), not an owner, so no apostrophe.`, kind: 'plural' }; }
        if (t === 1) { const [r, w] = rng.pick(PRON), th = rng.pick(['book', 'ball', 'turn', 'idea', 'seat']); return { right: `The ${th} is ${r}.`, wrong: `The ${th} is ${w}.`, why: `Possessive pronouns (hers, ours, yours, theirs) already show ownership; they never take an apostrophe.`, kind: 'pronoun' }; }
        if (t === 2) { const [r, w, subj, rest] = rng.pick(VERB3); return { right: `${subj} ${r} ${rest}.`, wrong: `${subj} ${w} ${rest}.`, why: `"${S(r)}" is a verb; the -s is a verb ending, not possession or a contraction.`, kind: 'verb' }; }
        if (t === 3) { const x = possessive(rng); if (x.rule === 'sings') return wrongUse(rng); const bare = x.phrase.replace("'", ''); const rest = `${x.one ? 'is' : /s$/.test(x.thing) ? 'are' : 'is'} ${rng.pick(['new', 'over there', 'ready', 'missing'])}.`; return { right: `${S(x.phrase)} ${rest}`, wrong: `${S(bare)} ${rest}`, why: `${RULES[x.rule]} (${x.meaning})`, kind: 'possessive' }; }
        const contr = t === 4;   // 4: contraction needed; 5: possessive word needed
        const [c, opts, frame, why] = rng.pick(CONF.filter(z => /'/.test(z[0]) === contr && z[1].length === 2));
        const wrong = opts.find(o => o !== c);
        return { right: frame.replace('%', c), wrong: frame.replace('%', wrong), why, kind: contr ? 'contraction' : 'possessive-word' };
    }
    const ex = (d, acc) => HW.text(d, acc, { exact: true, lines: 1 });
    // Model-answer endings for the "write your own" item (lower-case start; % = the contraction).
    const WRITE_FRAMES = { "don't": 'we % need to look for it', "can't": 'we % lose it again', "won't": 'I % worry anymore', "didn't": 'it % get lost after all', "isn't": 'it % missing now', "doesn't": 'nobody % need to search', "it's": '% time to go', "that's": '% one problem solved', "let's": '% go play', "I'm": "% happy", "I'll": '% put it away', "we're": '% ready to leave', "they're": '% all set', "you're": '% done searching', "there's": '% nothing to worry about', "I've": '% stopped looking' };

    HW.register({
        id: 'grammar/apostrophes',
        subject: 'Grammar', icon: '✨', title: 'Apostrophes',
        page: 'grammar/punctuation/apostrophes.html',
        color: '#862e9c',
        reminder: "Apostrophes show possession (the dog's collar, the dogs' collars, the children's toys) or stand for missing letters in contractions (don't, it's = it is). Plurals and possessive pronouns (hers, its, theirs) never take an apostrophe.",
        practice: [
            {
                id: 'possessive', name: 'Write the possessive', level: 1,
                directions: 'Rewrite the phrase with an apostrophe to show who owns it. (Example: the tail of the cat → the cat\'s tail)',
                gen(rng) {
                    const x = possessive(rng);
                    return { q: `<i>${x.meaning}</i>`, topic: x.owner, ans: ex(x.phrase, x.accept), sol: RULES[x.rule] };
                },
            },
            {
                id: 'contraction', name: 'Write the contraction', level: 1,
                directions: 'Write the two words as one contraction with an apostrophe.',
                gen(rng) {
                    const [fulls, c] = rng.pick(CONTR);
                    const full = rng.pick(fulls.filter(f => f !== 'can not'));
                    return { q: `<b>${full}</b> → ${HW.blank}`, topic: c, ans: ex(c, [c]), sol: `The apostrophe replaces ${missing(full, c)}: ${full} → ${c}.` };
                },
            },
            {
                id: 'expand', name: 'What does it stand for?', level: 1,
                directions: 'Write the two words the contraction stands for.',
                gen(rng) {
                    const [fulls, c] = rng.pick(CONTR);
                    return { q: `<b>${c}</b> = ${HW.blank}`, topic: c, ans: HW.text(fulls[0], fulls), sol: `${c} = ${fulls.join(' or ')}; the apostrophe marks the missing letters.` };
                },
            },
            {
                id: 'confusion', name: "its / it's and friends", level: 2,
                directions: 'Choose the correct word. (Tip: if "it is", "you are", "they are" or "who is" fits, use the contraction with the apostrophe.)',
                gen(rng) {
                    const [c, opts, s, why] = rng.pick(CONF);
                    return { q: s.replace('%', HW.blank), topic: s, ans: HW.mc(rng, c, opts, { keepOrder: true, inline: true, exact: true }), sol: why };
                },
            },
            {
                id: 'purpose', name: 'Possession or contraction?', level: 2,
                directions: 'Is the apostrophe in the bold word showing possession (ownership) or making a contraction (two words joined)?',
                gen(rng) {
                    if (rng.bool()) {
                        const x = possessive(rng);
                        if (x.rule === 'plur') { const w = x.phrase.split(' ').find(z => /'$/.test(z)); return { q: `${S(x.phrase.replace(w, HW.b(w)))} ${x.one ? 'is' : 'are'} new.`, topic: x.owner, ans: HW.choice2('Possession', ['Possession', 'Contraction']), sol: `${S(x.meaning)}: the apostrophe shows ownership.` }; }
                        const w = x.phrase.split(' ').find(z => /'s$/.test(z));
                        return { q: `${S(x.phrase.replace(w, HW.b(w)))} ${x.one ? 'is' : /s$/.test(x.thing) ? 'are' : 'is'} ${rng.pick(['new', 'over there', 'missing'])}.`, topic: x.owner, ans: HW.choice2('Possession', ['Possession', 'Contraction']), sol: `${S(x.meaning)}: the apostrophe shows ownership.` };
                    }
                    if (rng.bool(0.4)) {   // Name's = Name is
                        const n = rng.pick(NAMES), rest = rng.pick(['going home now', 'here', 'late for practice', 'my cousin', 'not feeling well', 'the tallest player']);
                        return { q: `${HW.b(n + "'s")} ${rest}.`, topic: n, ans: HW.choice2('Contraction', ['Possession', 'Contraction']), sol: `"${n}'s" here means "${n} is" — nothing belongs to ${n}, so it is a contraction.` };
                    }
                    const frames = { "don't": 'I % like peas.', "can't": 'We % go outside yet.', "won't": 'The door % open.', "it's": '% time for lunch.', "she's": '% my sister.', "he's": '% at the park.', "that's": '% a great idea.', "who's": '% knocking?', "there's": '% a bug on the wall.', "I'm": '% ready to go.', "you're": '% very kind.', "we're": '% almost there.', "they're": '% playing outside.', "let's": '% build a fort.', "I'll": '% call you later.', "didn't": 'The alarm % ring.', "isn't": 'This % my hat.', "I've": '% finished my chores.' };
                    const [fulls, c] = rng.pick(CONTR.filter(z => frames[z[1]]));
                    const f = frames[c];
                    const sent = S(f.replace('%', c));
                    return { q: sent.replace(new RegExp(c, 'i'), m => HW.b(m)), topic: c, ans: HW.choice2('Contraction', ['Possession', 'Contraction']), sol: `"${c}" is short for "${fulls[0]}"; the apostrophe marks missing letters.` };
                },
            },
            {
                id: 'correct', name: 'Which is correct?', level: 2,
                directions: 'Choose the sentence that uses the apostrophe correctly (or correctly leaves it out).',
                gen(rng) {
                    const x = wrongUse(rng);
                    return { q: 'Which is correct?', topic: x.right, ans: HW.mc(rng, x.right, [x.wrong], { exact: true }), sol: x.why };
                },
            },
            {
                id: 'plural-possessive', name: 'Plural or possessive?', level: 2,
                directions: 'Choose the form that fits the sentence.',
                gen(rng) {
                    const [o, th] = rng.pick(SING.filter(p => !/y$/.test(p[0])));
                    const pl = /s$|x$|ch$|sh$/.test(o) ? o + 'es' : o + 's';
                    const t = rng.int(0, 2);
                    const opts = [pl, `${o}'s`, `${pl}'`];
                    if (t === 0) return { q: `The two ${HW.blank} ran across the yard.`, topic: o, ans: HW.mc(rng, pl, opts, { keepOrder: true, inline: true, exact: true }), sol: `Two ${pl} — just a plural, nothing is owned, so no apostrophe.` };
                    if (t === 1) return { q: `The ${HW.blank} ${th} is ${rng.pick(['red', 'new', 'lost', 'here'])}. (one ${o})`, topic: o, ans: HW.mc(rng, `${o}'s`, opts, { keepOrder: true, inline: true, exact: true }), sol: `One ${o} owns the ${th}: add 's.` };
                    return { q: `The ${HW.blank} ${th}s are ${rng.pick(['red', 'new', 'lost', 'here'])}. (two ${pl})`, topic: o, ans: HW.mc(rng, `${pl}'`, opts, { keepOrder: true, inline: true, exact: true }), sol: `More than one ${o} own the ${th}s: the plural ${pl} ends in s, so add only an apostrophe.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    if (t === 0) { const [fulls, c] = rng.pick(CONTR); const other = rng.pick(CONTR.filter(z => z[1] !== c && !fulls.includes(z[0][0])))[0][0]; const claim = rng.bool(); return { q: `"${c}" is short for "${claim ? fulls[0] : other}".`, topic: c, ans: HW.tf(claim), sol: `${c} = ${fulls.join(' or ')}.` }; }
                    if (t === 1) { const x = wrongUse(rng); const claim = rng.bool(); return { q: `<i>${claim ? x.right : x.wrong}</i><br>This sentence uses apostrophes correctly.`, topic: x.right, ans: HW.tf(claim), sol: x.why }; }
                    if (t === 2) { const x = possessive(rng); const claim = rng.bool(); const shown = claim ? x.phrase : (x.rule === 'plur' ? x.phrase.replace("'", "'s").replace("s's", "'s") : x.phrase.replace("'s", "s'")); if (shown === x.phrase && !claim) return this.gen(rng); return { q: `"${shown}" is the correct way to write "${x.meaning}".`, topic: x.owner, ans: HW.tf(claim), sol: `${RULES[x.rule]} Correct: ${x.phrase}.` }; }
                    const facts = [['A plural noun like "dogs" needs an apostrophe.', false, 'Plurals never take an apostrophe; only owners and contractions do.'], ['"Its" (no apostrophe) shows belonging.', true, '"Its" is possessive; "it\'s" means it is or it has.'], ['Possessive pronouns like "hers" and "theirs" take an apostrophe.', false, 'They already show ownership, so no apostrophe.'], ['An apostrophe in a contraction stands for missing letters.', true, "don't = do not: the apostrophe replaces the o."], ['"Who\'s" means "whose".', false, '"Who\'s" = who is; "whose" shows ownership.'], ["For a plural owner ending in s, add only an apostrophe after the s.", true, "the teachers' lounge, my parents' car."]];
                    const [claim, truth, why] = rng.pick(facts);
                    return { q: claim, topic: claim.slice(0, 20), ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'fix', name: 'Fix the apostrophe', level: 3,
                directions: 'The sentence has an apostrophe mistake. Rewrite it correctly.',
                gen(rng) {
                    const x = wrongUse(rng);
                    return { q: `<i>${x.wrong}</i>`, topic: x.right, ans: HW.rewrite(x.right), sol: x.why };
                },
            },
            {
                id: 'sentence', name: 'Possessive in a sentence', level: 3,
                directions: 'Rewrite the sentence using an apostrophe instead of "of" or "belongs to".',
                gen(rng) {
                    const x = possessive(rng);
                    if (x.rule === 'sings') return this.gen(rng);
                    const verb = x.one || !/s$/.test(x.thing) ? 'is' : 'are';
                    const tail = rng.pick(['new', 'over there', 'ready', 'missing', 'very old']);
                    const right = `${S(x.phrase)} ${verb} ${tail}.`;
                    const q = rng.bool() ? `The ${x.thing} of ${x.owner} ${verb} ${tail}.` : `The ${x.thing} that belong${verb === 'is' ? 's' : ''} to ${x.owner} ${verb} ${tail}.`;
                    return { q: `<i>${q}</i>`, topic: x.owner, ans: HW.rewrite(right), sol: RULES[x.rule] };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one sentence that uses both words correctly.',
                gen(rng) {
                    const [fulls, c] = rng.pick(CONTR.filter(z => WRITE_FRAMES[z[1]]));
                    const x = possessive(rng);
                    const model = `${S(x.phrase)} ${x.one || !/s$/.test(x.thing) ? 'is' : 'are'} here, so ${WRITE_FRAMES[c].replace('%', c)}.`;
                    return { q: `Contraction: <b>${c}</b> &nbsp; Possessive: <b>${x.phrase}</b>`, topic: [c, x.owner], ans: HW.open(model, [`Uses "${c}" (= ${fulls[0]}) with its apostrophe in the right place`, `Uses "${x.phrase}" to show ownership`, 'Capital letter and end mark'], { lines: 2 }) };
                },
            },
        ],
        assignment: [['possessive', 6], ['contraction', 6], ['expand', 4], ['confusion', 7], ['purpose', 4], ['correct', 5], ['plural-possessive', 4], ['tf', 4], ['fix', 4], ['sentence', 3], ['write', 3]],
    });
})();
