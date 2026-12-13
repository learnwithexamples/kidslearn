/* Homework: Conjunctions — grammar/parts-of-speech/conjunctions.html
   Coordinating (FANBOYS), subordinating and correlative conjunctions; commas with conjunctions;
   fixing run-ons and comma splices. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const FANBOYS = ['for', 'and', 'nor', 'but', 'or', 'yet', 'so'];
    const SUBS = ['because', 'although', 'if', 'when', 'while', 'since', 'unless', 'before', 'after', 'until', 'though'];
    const NOT_CONJ = ['quickly', 'under', 'happy', 'very', 'with', 'table', 'jumped', 'always', 'between', 'green', 'they', 'into', 'yesterday', 'soft', 'about', 'near'];

    // ── Clause pairs ────────────────────────────────────────────────────
    const CAUSE = [['it was raining', 'we stayed inside'], ['she studied hard', 'she passed the test'], ['I was tired', 'I went to bed early'], ['the bus was late', 'we missed the show'], ['# forgot the umbrella', '# got wet', ['Lucas', 'he']], ['# was hungry', '# barked at the door', ['the dog', 'it']], ['# practiced every day', '# won the contest', ['Maya', 'she']], ['the store was closed', 'we went home'], ['it snowed all night', 'school was canceled'], ['the soup was too hot', 'I waited a minute'], ['the battery was dead', 'the flashlight would not turn on'], ['# saved up for months', '# could buy the game', ['Theo', 'he']]];
    const CONTRAST = [['it was cold', 'we went swimming'], ['he is young', 'he is very mature'], ['the movie was long', 'nobody got bored'], ['I was tired', 'I kept working'], ['# lost the race', '# still smiled', ['Priya', 'she']], ['the puzzle was hard', 'we finished it'], ['it rained all day', 'the game went on'], ['# looked strange', '# tasted great', ['the cake', 'it']], ['# was nervous', '# gave a great speech', ['Omar', 'he']], ['the path was steep', 'the hikers kept going'], ['# was small', '# was very heavy', ['the box', 'it']], ['# likes cats', '# does not want a pet', ['Rosa', 'she']]];
    const CHOICE = [['we can walk', 'we can take the bus'], ['you can have cake', 'you can have ice cream'], ['I will call you', 'I will send a text'], ['we could play chess', 'we could read'], ['you may sit here', 'you may stand by the door'], ['# can draw a map', '# can write directions', ['Kai', 'he']]];
    const ADD = [['I love reading', 'my sister loves writing'], ['the sun was shining', 'the birds were singing'], ['Noah washed the dishes', 'Hana dried them'], ['the band played', 'everyone danced'], ['we packed the car', 'Dad checked the map'], ['the wind blew', 'the kite rose'], ['Priya set the table', 'Jamal poured the water'], ['the lights went out', 'the room fell silent']];
    const NEG = [['I do not like carrots', 'do I like peas'], ['she did not call', 'did she write'], ['we could not swim', 'could we fish'], ['he has not seen the movie', 'has he read the book']];   // "…, nor …"
    // Subordinating: [dependent clause (without the conjunction), independent clause]
    const TIME = {
        when: [['the bell rang', 'the students lined up'], ['I arrive', 'I will call you'], ['the movie ended', 'we went home'], ['it rains', 'we stay inside'], ['the lights dimmed', 'the show began']],
        while: [['he was cooking', 'she was reading'], ['the baby slept', 'Dad cleaned the kitchen'], ['we waited', 'the twins played cards'], ['it rained', 'we played board games']],
        before: [['you go to bed', 'brush your teeth'], ['the guests arrived', 'we set the table'], ['it gets dark', 'we should leave'], ['the test started', 'Elena sharpened her pencil']],
        after: [['the game ended', 'we ate pizza'], ['she finished her homework', 'she called a friend'], ['the storm passed', 'the sun came out'], ['the bell rang', 'the hallway filled up']],
        until: [['the rain stops', 'we will wait here'], ['the bus comes', 'stay on the bench'], ['dinner is ready', 'you can play outside'], ['the paint dries', 'do not touch the wall']],
        if: [['you need help', 'please ask'], ['it snows tomorrow', 'we will build a snowman'], ['you finish your homework', 'you can watch TV'], ['the store is open', 'I will buy some milk']],
        unless: [['we finish our homework', 'we cannot go'], ['it stops raining', 'the picnic is off'], ['you hurry', 'you will miss the bus'], ['someone waters it', 'the plant will dry out']],
    };
    const WHY = {
        for: 'gives a reason', and: 'adds one idea to another', nor: 'adds a second negative idea', but: 'shows a contrast', or: 'gives a choice', yet: 'shows a contrast (like "but")', so: 'shows a result',
        because: 'tells why', since: 'tells why', although: 'shows a surprising contrast', though: 'shows a surprising contrast', if: 'gives a condition', unless: 'gives a condition (except if)',
        when: 'tells when', while: 'tells that two things happen at the same time', before: 'tells what happens first', after: 'tells what happens later', until: 'tells how long',
    };

    /**
     * A sentence with one conjunction.  Returns { s, conj, kind: 'coordinating'|'subordinating',
     * dep (dependent clause with its conjunction, subordinating only), depFirst, a, b }.
     */
    // A pair may use "#" for a shared subject: the first "#" in the sentence becomes the name, the second the pronoun.
    const fillParts = (parts, who) => { let i = 0; return parts.map(p => p.replace(/#/g, () => who ? who[Math.min(i++, 1)] : '')); };
    function coordinating(rng, noNor = false) {
        const conj = rng.pick(noNor ? FANBOYS.filter(c => c !== 'nor') : FANBOYS);
        let a, b, who;
        if (conj === 'and') [a, b, who] = rng.pick(ADD);
        else if (conj === 'but' || conj === 'yet') [a, b, who] = rng.pick(CONTRAST);
        else if (conj === 'or') [a, b, who] = rng.pick(CHOICE);
        else if (conj === 'so') [a, b, who] = rng.pick(CAUSE);
        else if (conj === 'for') [b, a, who] = rng.pick(CAUSE);
        else [a, b, who] = rng.pick(NEG);
        [a, b] = fillParts([a, b], who);
        return { s: `${S(a)}, ${conj} ${b}.`, conj, kind: 'coordinating', a, b };
    }
    function subordinating(rng, depFirst = rng.bool()) {
        const conj = rng.pick(SUBS);
        let dep, ind, who;
        if (conj === 'because' || conj === 'since') [dep, ind, who] = rng.pick(CAUSE);
        else if (conj === 'although' || conj === 'though') [dep, ind, who] = rng.pick(CONTRAST);
        else [dep, ind, who] = rng.pick(TIME[conj]);
        if (depFirst) { [dep, ind] = fillParts([dep, ind], who); return { s: `${S(conj)} ${dep}, ${ind}.`, conj, kind: 'subordinating', dep: `${conj} ${dep}`, ind, depFirst: true }; }
        [ind, dep] = fillParts([ind, dep], who);
        return { s: `${S(ind)} ${conj} ${dep}.`, conj, kind: 'subordinating', dep: `${conj} ${dep}`, ind, depFirst: false };
    }
    const anySentence = rng => rng.bool() ? coordinating(rng) : subordinating(rng);

    // Correlative pairs
    const PRED_PL = ['are coming to the party', 'play soccer on Saturdays', 'like pizza', 'have a new bike', 'sing in the choir'];
    const PRED_ONE = ['will bring the snacks', 'can feed the fish', 'has to wash the dishes', 'gets the top bunk'];
    const PRED_WANT = ['wanted to go outside', 'finished the puzzle', 'remembered the password', 'likes broccoli'];
    const QUAL = [['smart', 'kind'], ['fast', 'strong'], ['funny', 'brave'], ['tall', 'quick'], ['careful', 'patient']];
    const DILEMMA = [['laugh', 'cry'], ['stay', 'go'], ['walk', 'ride'], ['read', 'draw'], ['run', 'hide']];
    const CORR = [
        { pair: ['both', 'and'], make: (A, B, r) => `Both ${A} and ${B} ${r.pick(PRED_PL)}.` },
        { pair: ['either', 'or'], make: (A, B, r) => `Either ${A} or ${B} ${r.pick(PRED_ONE)}.` },
        { pair: ['neither', 'nor'], make: (A, B, r) => `Neither ${A} nor ${B} ${r.pick(PRED_WANT)}.` },
        { pair: ['not only', 'but also'], make: (A, B, r) => { const [x, y] = r.pick(QUAL); return `${S(A)} is not only ${x} but also ${y}.`; } },
        { pair: ['whether', 'or'], make: (A, B, r) => { const [x, y] = r.pick(DILEMMA); return `${S(A)} did not know whether to ${x} or ${y}.`; } },
    ];
    const SUBJECTS = [...NAMES, 'the cat', 'the dog', 'my brother', 'my sister', 'the twins'];
    function correlative(rng) {
        const c = rng.pick(CORR);
        const pool = c.pair[0] === 'both' || c.pair[0] === 'either' || c.pair[0] === 'neither' ? SUBJECTS : NAMES;
        const A = rng.pick(pool), B = rng.pick(pool.filter(x => x !== A));
        return { s: c.make(A, B, rng), pair: c.pair, kind: 'correlative' };
    }
    const underline = (s, words) => words.reduce((t, w) => t.replace(new RegExp(`\\b${w}\\b`, 'i'), m => HW.u(m)), s);

    // Words or phrases joined (no comma): [sentence, conjunction]
    const WORDS_JOINED = rng => {
        const name = rng.pick(NAMES);
        return rng.pick([
            [`${name} likes ${rng.pick(['apples and oranges', 'soccer and chess', 'cats and dogs', 'math and art'])}.`, 'and'],
            [`The ${rng.pick(['puppy', 'kitten', 'pony'])} is ${rng.pick(['small but strong', 'young but clever', 'tiny but loud'])}.`, 'but'],
            [`Would you like ${rng.pick(['tea or juice', 'rice or noodles', 'a pear or a plum'])}?`, 'or'],
            [`${name} ${rng.pick(['sang and danced', 'ran and jumped', 'laughed and clapped'])} at the show.`, 'and'],
            [`We can meet ${rng.pick(['before or after lunch', 'today or tomorrow', 'here or at the park'])}.`, 'or'],
        ]);
    };
    const CHOOSE = [
        ['I wanted to go to the park, % it started raining.', 'but', ['so', 'or'], 'The second part is the opposite of what was expected, so "but" shows the contrast.'],
        ['She studied hard, % she passed the test.', 'so', ['but', 'or'], 'Passing is the result of studying, so "so" fits.'],
        ['You can have tea % juice.', 'or', ['but', 'so'], 'Two choices are offered, so "or" fits.'],
        ['I like apples % oranges.', 'and', ['but', 'so'], 'Two things are simply added together, so "and" fits.'],
        ['We stayed inside % it was raining.', 'because', ['although', 'unless'], 'The rain is the reason for staying inside, so "because" fits.'],
        ['% it was raining, we went to the beach anyway.', 'Although', ['Because', 'Unless'], 'Going anyway is surprising, so "although" shows the contrast.'],
        ['% you finish your homework, you can watch TV.', 'If', ['Although', 'While'], 'Finishing is the condition for watching TV, so "if" fits.'],
        ["We can't go % we finish our homework.", 'unless', ['because', 'while'], '"Unless" means "except if": no homework, no going.'],
        ['She was reading % he was cooking.', 'while', ['unless', 'because'], 'Two things happen at the same time, so "while" fits.'],
        ['Wait here % I come back.', 'until', ['because', 'although'], '"Until" tells how long to wait.'],
        ["I'll call you % I arrive.", 'when', ['although', 'unless'], '"When" tells the time the call will happen.'],
        ['The movie was long, % it was entertaining.', 'yet', ['so', 'or'], '"Yet" shows a contrast, like "but".'],
        ['I did not go, % I was feeling sick.', 'for', ['or', 'but'], '"For" gives the reason, like "because".'],
        ["I don't like carrots, % do I like peas.", 'nor', ['or', 'and'], '"Nor" adds a second negative idea after a first one.'],
        ['Brush your teeth % you go to bed.', 'before', ['although', 'unless'], '"Before" tells which happens first.'],
        ['% the storm passed, the sun came out.', 'After', ['Unless', 'Although'], '"After" tells which event came later.'],
        ['The dog was hungry, % it barked at the door.', 'so', ['or', 'but'], 'Barking is the result of being hungry, so "so" fits.'],
        ['Noah washed the dishes, % Hana dried them.', 'and', ['but', 'or'], 'One action is added to another, so "and" fits.'],
        ['The box was small, % it was very heavy.', 'but', ['so', 'or'], 'Small and heavy is a contrast, so "but" fits.'],
        ['% you hurry, you will miss the bus.', 'Unless', ['Because', 'After'], '"Unless" means "if you do not": hurry, or miss the bus.'],
        ['You can have either chocolate % vanilla.', 'or', ['nor', 'and'], '"Either" pairs with "or".'],
        ['Neither the cat % the dog wanted to go outside.', 'nor', ['or', 'and'], '"Neither" pairs with "nor".'],
        ['Both my brother % my sister play soccer.', 'and', ['or', 'nor'], '"Both" pairs with "and".'],
        ['She is not only smart % kind.', 'but also', ['and also', 'or also'], '"Not only" pairs with "but also".'],
    ];
    // Conjunctions that would make the sentence nonsense, for "choose the conjunction"
    const WRONG_CONJ = { and: ['or', 'nor'], but: ['so', 'or'], yet: ['so', 'or'], or: ['but', 'so'], so: ['but', 'or'], for: ['or', 'nor'], nor: ['or', 'and'],
        because: ['unless', 'until'], since: ['unless', 'until'], although: ['unless', 'until'], though: ['unless', 'until'], if: ['unless', 'until'], unless: ['because', 'while'],
        while: ['unless', 'because'], until: ['because', 'although'], when: ['although', 'unless'], before: ['although', 'unless'], after: ['unless', 'although'] };
    const PAIRS = { both: 'and', either: 'or', neither: 'nor', 'not only': 'but also', whether: 'or' };

    HW.register({
        id: 'grammar/conjunctions',
        subject: 'Grammar', icon: '🔗', title: 'Conjunctions',
        page: 'grammar/parts-of-speech/conjunctions.html',
        color: '#2b8a3e',
        reminder: 'A conjunction connects words, phrases or clauses. FANBOYS (for, and, nor, but, or, yet, so) are coordinating; because, although, if, when, while, unless, before, after, until are subordinating; both…and, either…or, neither…nor work in pairs.',
        practice: [
            {
                id: 'find-conjunction', name: 'Find the conjunction', level: 1,
                directions: 'Write the conjunction in the sentence.',
                gen(rng) {
                    const x = anySentence(rng);
                    return { q: x.s, topic: x.conj, ans: HW.text(x.conj), sol: `"${S(x.conj)}" is a ${x.kind} conjunction; it ${WHY[x.conj]} and joins the two parts.` };
                },
            },
            {
                id: 'conj-type', name: 'What kind of conjunction?', level: 1,
                directions: 'Is the underlined conjunction coordinating (FANBOYS), subordinating or correlative (a pair)?',
                gen(rng) {
                    const r = rng.int(0, 2);
                    const x = r === 0 ? coordinating(rng) : r === 1 ? subordinating(rng) : correlative(rng);
                    const kinds = ['Coordinating', 'Subordinating', 'Correlative'], k = S(x.kind);
                    const q = x.kind === 'correlative' ? underline(x.s, x.pair) : underline(x.s, [x.conj]);
                    return {
                        q, topic: x.conj || x.pair.join(' '), ans: HW.mc(rng, k, kinds, { keepOrder: true, inline: true }),
                        sol: x.kind === 'coordinating' ? `"${S(x.conj)}" is one of the FANBOYS: it joins two equal parts.` : x.kind === 'subordinating' ? `"${S(x.conj)}" joins a dependent clause ("${x.dep}") to a complete sentence.` : `"${S(x.pair[0])} … ${x.pair[1]}" work as a pair, so they are correlative.`,
                    };
                },
            },
            {
                id: 'fanboys', name: 'Find the FANBOYS word', level: 1,
                directions: 'Choose the word that is a coordinating conjunction (one of the FANBOYS).',
                gen(rng) {
                    const x = coordinating(rng);
                    const words = [...new Set(x.s.replace(/[.,]/g, '').split(' ').map(w => w.toLowerCase()))].filter(w => w !== x.conj && !FANBOYS.includes(w) && !SUBS.includes(w) && w.length > 2);
                    return { q: x.s, topic: x.conj, ans: HW.mc(rng, x.conj, rng.sample(words, 3), { inline: true }), sol: `FANBOYS = for, and, nor, but, or, yet, so. "${S(x.conj)}" is the ${x.conj[0].toUpperCase()} in FANBOYS; it joins the two parts of the sentence.` };
                },
            },
            {
                id: 'choose', name: 'Choose the conjunction', level: 2,
                directions: 'Choose the conjunction that makes the sentence make sense.',
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const [t, right, wrong, why] = rng.pick(CHOOSE);
                        return { q: t.replace('%', HW.blank), topic: right.toLowerCase(), ans: HW.mc(rng, right, wrong, { inline: true }), sol: why };
                    }
                    const x = anySentence(rng);
                    const wrong = WRONG_CONJ[x.conj];
                    const cap = x.kind === 'subordinating' && x.depFirst;
                    const fix = w => cap ? S(w) : w;
                    const q = x.s.replace(cap ? new RegExp(`^${S(x.conj)}\\b`) : new RegExp(`\\b${x.conj}\\b`), HW.blank);
                    return { q, topic: x.conj, ans: HW.mc(rng, fix(x.conj), wrong.map(fix), { inline: true }), sol: `"${S(x.conj)}" ${WHY[x.conj]}, which is what the two parts need; "${wrong[0]}" and "${wrong[1]}" would not make sense here.` };
                },
            },
            {
                id: 'comma', name: 'Comma or no comma?', level: 2,
                directions: 'Choose the sentence that is punctuated correctly. (A comma goes before a FANBOYS word only when it joins two complete sentences.)',
                gen(rng) {
                    if (rng.bool()) {
                        const x = coordinating(rng, true);
                        const bad = rng.bool() ? x.s.replace(', ', ' ') : x.s.replace(`, ${x.conj} `, ` ${x.conj}, `);
                        return { q: 'Which is punctuated correctly?', topic: x.conj, ans: HW.mc(rng, x.s, [bad], { exact: true }), sol: `"${S(x.conj)}" joins two complete sentences ("${S(x.a)}" and "${S(x.b)}"), so a comma goes before it.` };
                    }
                    const [s, conj] = WORDS_JOINED(rng);
                    const bad = s.replace(` ${conj} `, `, ${conj} `);
                    return { q: 'Which is punctuated correctly?', topic: conj, ans: HW.mc(rng, s, [bad], { exact: true }), sol: `"${S(conj)}" joins only words or short phrases here, not two complete sentences, so no comma is needed.` };
                },
            },
            {
                id: 'dep-comma', name: 'Comma with a dependent clause', level: 2,
                directions: 'Choose the sentence that is punctuated correctly.',
                gen(rng) {
                    const x = subordinating(rng);
                    const bad = x.depFirst ? x.s.replace(', ', ' ') : x.s.replace(` ${x.conj} `, `, ${x.conj} `);
                    return { q: 'Which is punctuated correctly?', topic: x.conj, ans: HW.mc(rng, x.s, [bad], { exact: true }), sol: x.depFirst ? `The dependent clause "${S(x.dep)}" comes first, so a comma separates it from the main sentence.` : `The main sentence comes first and the dependent clause "${x.dep}" follows, so no comma is needed.` };
                },
            },
            {
                id: 'combine', name: 'Combine the sentences', level: 2,
                directions: 'Join the two sentences into one, using the conjunction in brackets. Add a comma where it is needed.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const x = coordinating(rng, true);
                        return { q: `${S(x.a)}. ${S(x.b)}. &nbsp;<b>(${x.conj})</b>`, topic: x.conj, ans: HW.rewrite(x.s), sol: `Two complete sentences joined by "${x.conj}" need a comma before the conjunction.` };
                    }
                    const x = subordinating(rng, true);
                    const [dep, ind] = [x.dep.replace(`${x.conj} `, ''), x.ind];
                    const other = `${S(ind)} ${x.conj} ${dep}.`;
                    return { q: `${S(dep)}. ${S(ind)}. &nbsp;<b>(${x.conj})</b>`, topic: x.conj, ans: HW.rewrite(x.s, [x.s, other]), sol: `"${S(x.conj)}" makes "${dep}" a dependent clause. If it comes first, a comma follows it; if it comes last, no comma is needed.` };
                },
            },
            {
                id: 'pairs', name: 'Correlative pairs', level: 2,
                directions: 'Write the word that completes the pair.',
                gen(rng) {
                    const x = correlative(rng);
                    const [first, second] = x.pair;
                    if (rng.bool(0.3)) return { q: `<b>${first}</b> … ${HW.blank}`, topic: first, ans: HW.text(second), sol: `"${S(first)}" always pairs with "${second}".` };
                    const q = x.s.replace(new RegExp(`\\b${second}\\b`), HW.blank);
                    return { q, topic: first, ans: HW.text(second), sol: `"${S(first)}" always pairs with "${second}"; correlative conjunctions work in pairs.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Decide if the statement is true or false.',
                gen(rng) {
                    const t = rng.int(0, 4);
                    if (t === 0) { const w = rng.pick([...FANBOYS, ...SUBS]); const isF = FANBOYS.includes(w); return { q: `"${w}" is a coordinating conjunction (one of the FANBOYS).`, topic: w, ans: HW.tf(isF), sol: isF ? `Yes — FANBOYS: for, and, nor, but, or, yet, so.` : `"${S(w)}" is a subordinating conjunction; FANBOYS are for, and, nor, but, or, yet, so.` }; }
                    if (t === 1) {
                        if (rng.bool()) { const x = coordinating(rng, true); return { q: `<i>${x.s}</i><br>"${x.conj}" joins two complete sentences here.`, topic: x.conj, ans: HW.tf(true), sol: `"${S(x.a)}" and "${S(x.b)}" could each stand alone, so "${x.conj}" joins two complete sentences (and needs a comma).` }; }
                        const [s, conj] = WORDS_JOINED(rng); return { q: `<i>${s}</i><br>"${conj}" joins two complete sentences here.`, topic: conj, ans: HW.tf(false), sol: `"${S(conj)}" joins only words or short phrases here; neither side is a complete sentence.` };
                    }
                    if (t === 2) {
                        if (rng.bool()) { const x = coordinating(rng, true); const broken = x.s.replace(', ', ' '); return { q: `<i>${broken}</i><br>A comma is needed before "${x.conj}".`, topic: x.conj, ans: HW.tf(true), sol: `"${S(x.conj)}" joins two complete sentences, so a comma goes before it: "${x.s}"` }; }
                        const [s, conj] = WORDS_JOINED(rng); return { q: `<i>${s}</i><br>A comma is needed before "${conj}".`, topic: conj, ans: HW.tf(false), sol: `"${S(conj)}" joins words or phrases, not two complete sentences, so no comma is needed.` };
                    }
                    if (t === 3) { const x = subordinating(rng); const claim = rng.bool(); return { q: `<i>${x.s}</i><br>"${x.conj}" is a ${claim ? 'subordinating' : 'coordinating'} conjunction.`, topic: x.conj, ans: HW.tf(claim), sol: `"${S(x.conj)}" begins the dependent clause "${x.dep}", so it is subordinating.` }; }
                    const x = correlative(rng); const wrongSecond = rng.pick(Object.values(PAIRS).filter(v => v !== x.pair[1])); const claim = rng.bool();
                    return { q: `"${x.pair[0]}" pairs with "${claim ? x.pair[1] : wrongSecond}".`, topic: x.pair[0], ans: HW.tf(claim), sol: `The correlative pair is "${x.pair[0]} … ${x.pair[1]}".` };
                },
            },
            {
                id: 'fix', name: 'Fix the run-on', level: 3,
                directions: 'This is a run-on sentence or a comma splice. Rewrite it correctly using the conjunction in brackets.',
                gen(rng) {
                    const x = coordinating(rng, true);
                    if (x.conj === 'for') return this.gen(rng);
                    const broken = rng.bool() ? `${S(x.a)} ${x.b}.` : `${S(x.a)}, ${x.b}.`;
                    const splice = /, /.test(broken);
                    return { q: `<i>${broken}</i> &nbsp;<b>(${x.conj})</b>`, topic: x.conj, ans: HW.rewrite(x.s), sol: `${splice ? 'A comma alone cannot join two complete sentences (comma splice)' : 'Two complete sentences cannot run together with nothing between them (run-on)'}. Add a comma and "${x.conj}".` };
                },
            },
            {
                id: 'dependent', name: 'Find the dependent clause', level: 3,
                directions: 'Write the dependent clause — the part that starts with the subordinating conjunction and cannot stand alone.',
                gen(rng) {
                    const x = subordinating(rng);
                    return { q: x.s, topic: x.conj, ans: HW.text(x.dep, [x.dep, S(x.dep)], { wide: true }), sol: `"${S(x.dep)}" starts with "${x.conj}" and would not make sense on its own; "${S(x.ind)}" is the complete sentence.` };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one complete sentence that uses the conjunction. Use a comma if the rule calls for one.',
                gen(rng) {
                    const r = rng.int(0, 2);
                    const x = r === 0 ? coordinating(rng) : r === 1 ? subordinating(rng) : correlative(rng);
                    const label = x.kind === 'correlative' ? `${x.pair[0]} … ${x.pair[1]}` : x.conj;
                    const checks = x.kind === 'coordinating' ? [`Uses "${x.conj}" to join two parts`, 'A comma before the conjunction if it joins two complete sentences', 'Capital letter and end mark']
                        : x.kind === 'subordinating' ? [`Uses "${x.conj}" to begin a dependent clause`, 'A comma after the dependent clause if it comes first', 'Capital letter and end mark']
                            : [`Uses both "${x.pair[0]}" and "${x.pair[1]}"`, 'The two joined parts match (two names, two actions…)', 'Capital letter and end mark'];
                    return { q: `Conjunction: <b>${label}</b> (${x.kind})`, topic: label, ans: HW.open(x.s, checks, { lines: 2 }) };
                },
            },
        ],
        assignment: [['find-conjunction', 6], ['conj-type', 6], ['fanboys', 3], ['choose', 6], ['comma', 5], ['dep-comma', 4], ['combine', 4], ['pairs', 3], ['tf', 4], ['fix', 4], ['dependent', 3], ['write', 2]],
    });
})();
