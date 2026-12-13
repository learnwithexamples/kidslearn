/* Homework: Deductive Reasoning — logic/deductive-reasoning.html
   Syllogisms (major/minor premise, ∴), valid vs sound, Law of Detachment, Law of Syllogism, Modus Tollens. */
(function () {
    'use strict';

    // ── Categories for syllogisms: All A B. x are A. ∴ x B.
    //    nB = negated predicate, nx = a group that is NOT an A, c = another group that also B, major = is "All A B" true?
    const G = (A, B, nB, x, nx, c, major = true) => ({ A, B, nB, x, nx, c, major });
    const GROUPS = [
        G('mammals', 'are warm-blooded', 'are not warm-blooded', 'Dolphins', 'Sharks', 'birds'),
        G('fish', 'live in water', 'do not live in water', 'Sharks', 'Dolphins', 'frogs'),
        G('birds', 'have feathers', 'do not have feathers', 'Penguins', 'Bats', null),
        G('insects', 'have six legs', 'do not have six legs', 'Beetles', 'Spiders', null),
        G('reptiles', 'are cold-blooded', 'are not cold-blooded', 'Lizards', 'Rabbits', 'fish'),
        G('spiders', 'have eight legs', 'do not have eight legs', 'Tarantulas', 'Ants', 'scorpions'),
        G('triangles', 'have three sides', 'do not have three sides', 'Equilateral triangles', 'Squares', null),
        G('even numbers', 'are divisible by 2', 'are not divisible by 2', 'Multiples of 10', 'Odd numbers', null),
        G('multiples of 6', 'are multiples of 3', 'are not multiples of 3', 'Multiples of 12', 'Multiples of 4', 'multiples of 9'),
        G('amphibians', 'lay eggs', 'do not lay eggs', 'Frogs', 'Cows', 'birds'),
        G('flowers', 'need sunlight', 'do not need sunlight', 'Roses', 'Mushrooms', 'trees'),
        G('apples', 'are fruits', 'are not fruits', 'Green apples', 'Carrots', 'pears'),
        G('whales', 'breathe air', 'do not breathe air', 'Blue whales', 'Goldfish', 'dogs'),
        G('cats', 'have whiskers', 'do not have whiskers', 'Lions', 'Chickens', 'mice'),
        G('rectangles', 'have four right angles', 'do not have four right angles', 'Squares', 'Triangles', null),
        G('trees', 'have roots', 'do not have roots', 'Oaks', 'Rocks', 'grasses'),
        G('bees', 'are insects', 'are not insects', 'Honeybees', 'Snails', 'ants'),
        G('dogs', 'are mammals', 'are not mammals', 'Poodles', 'Parrots', 'horses'),
        G('bicycles', 'have two wheels', 'do not have two wheels', 'Mountain bikes', 'Cars', 'motorcycles'),
        G('bats', 'have lungs', 'do not have lungs', 'Fruit bats', 'Trout', 'whales'),
        G('snakes', 'are reptiles', 'are not reptiles', 'Cobras', 'Frogs', 'turtles'),
        G('squares', 'have equal sides', 'do not have equal sides', 'Chessboard squares', 'Scalene triangles', 'equilateral triangles'),
        // false major premises (valid but not sound)
        G('cats', 'have wings', 'do not have wings', 'Tabby cats', 'Dogs', null, false),
        G('fish', 'can fly', 'cannot fly', 'Goldfish', 'Cows', null, false),
        G('birds', 'live underwater', 'do not live underwater', 'Robins', 'Horses', null, false),
        G('dogs', 'can talk', 'cannot talk', 'Beagles', 'Rocks', null, false),
        G('trees', 'are purple', 'are not purple', 'Pine trees', 'Cats', null, false),
        G('books', 'are made of glass', 'are not made of glass', 'Dictionaries', 'Shoes', null, false),
        G('cows', 'lay eggs', 'do not lay eggs', 'Dairy cows', 'Dogs', null, false),
        G('insects', 'have ten legs', 'do not have ten legs', 'Ants', 'Birds', null, false),
        G('cars', 'have wings', 'do not have wings', 'Taxis', 'Bicycles', null, false),
    ];
    const TRUE_GROUPS = GROUPS.filter(g => g.major), FALSE_GROUPS = GROUPS.filter(g => !g.major);
    const major = g => `All ${g.A} ${g.B}.`;
    const minor = g => `${g.x} are ${g.A}.`;
    const concl = g => `${g.x} ${g.B}.`;
    const low = s => s.charAt(0).toLowerCase() + s.slice(1);
    const S = s => s.charAt(0).toUpperCase() + s.slice(1);
    const arg = (lines, conclusion) => `<div style="margin:4px 0 0 10px">${lines.map(l => `${l}<br>`).join('')}∴ ${conclusion}</div>`;

    /** Syllogism in one of the taught forms. valid: true/false; kind names the structure. */
    function syllogism(g, form) {
        switch (form) {
            case 'barbara': return { lines: [major(g), minor(g)], c: concl(g), valid: true, why: 'The rule covers every member of the group and the specific case is a member, so the conclusion must follow.' };
            case 'tollens': return { lines: [major(g), `${g.nx} ${g.nB}.`], c: `${g.nx} are not ${g.A}.`, valid: true, why: `The rule covers all ${g.A}; a group that fails the rule cannot be ${g.A} (Modus Tollens).` };
            case 'ac': return { lines: [major(g), `${g.x} ${g.B}.`], c: minor(g), valid: false, why: `The rule says all ${g.A} ${low(g.B)} — it does not say that ONLY ${g.A} do. The conclusion runs the rule backwards (affirming the consequent).` };
            case 'da': return { lines: [major(g), `${g.nx} are not ${g.A}.`], c: `${g.nx} ${g.nB}.`, valid: false, why: `The rule only tells us about ${g.A}; it says nothing about what is true of things that are not ${g.A}, so the conclusion does not follow.` };
            case 'um': return { lines: [major(g), `All ${g.c} ${g.B}.`], c: `All ${g.A} are ${g.c}.`, valid: false, why: `Two groups can share a property without being the same group — ${g.A} and ${g.c} both ${low(g.B)}, but that does not make them one.` };
        }
    }
    const FORMS_FOR = g => ['barbara', 'tollens', 'ac', 'da', ...(g.c ? ['um'] : [])];

    // ── If-then chains: p → q → r, with negations.
    const K = (p, q, r, np, nq, nr) => ({ p, q, r, np, nq, nr });
    const CHAINS = [
        K('you practice every day', 'you will improve', 'you will make the team', 'you do not practice every day', 'you will not improve', 'you will not make the team'),
        K('it rains', 'the ground gets wet', 'the picnic moves indoors', 'it does not rain', 'the ground does not get wet', 'the picnic does not move indoors'),
        K('a number is divisible by 4', 'it is divisible by 2', 'it is even', 'a number is not divisible by 4', 'it is not divisible by 2', 'it is not even'),
        K('it is a rose', 'it is a flower', 'it needs sunlight', 'it is not a rose', 'it is not a flower', 'it does not need sunlight'),
        K('you water the seeds', 'the seeds sprout', 'the garden turns green', 'you do not water the seeds', 'the seeds do not sprout', 'the garden does not turn green'),
        K('the alarm rings', 'Maya wakes up', 'Maya catches the bus', 'the alarm does not ring', 'Maya does not wake up', 'Maya does not catch the bus'),
        K('an animal is a dog', 'it is a mammal', 'it is warm-blooded', 'an animal is not a dog', 'it is not a mammal', 'it is not warm-blooded'),
        K('a shape is a square', 'it is a rectangle', 'it has four right angles', 'a shape is not a square', 'it is not a rectangle', 'it does not have four right angles'),
        K('you finish your homework', 'you can play outside', 'you get fresh air', 'you do not finish your homework', 'you cannot play outside', 'you do not get fresh air'),
        K('the sun comes out', 'the snow melts', 'the roads get wet', 'the sun does not come out', 'the snow does not melt', 'the roads do not get wet'),
        K('a number is a multiple of 10', 'it is a multiple of 5', 'it ends in 0 or 5', 'a number is not a multiple of 10', 'it is not a multiple of 5', 'it does not end in 0 or 5'),
        K('the oven is hot', 'the bread bakes', 'the kitchen smells wonderful', 'the oven is not hot', 'the bread does not bake', 'the kitchen does not smell wonderful'),
        K('an animal is a frog', 'it is an amphibian', 'it lays eggs', 'an animal is not a frog', 'it is not an amphibian', 'it does not lay eggs'),
        K('you save your allowance', 'you can buy the game', 'you can play it with Jo', 'you do not save your allowance', 'you cannot buy the game', 'you cannot play it with Jo'),
        K('the bell rings', 'class ends', 'the hallway gets crowded', 'the bell does not ring', 'class does not end', 'the hallway does not get crowded'),
        K('a figure is a cube', 'it has six faces', 'it has twelve edges', 'a figure is not a cube', 'it does not have six faces', 'it does not have twelve edges'),
        K('it is Saturday', 'there is no school', 'Ben sleeps late', 'it is not Saturday', 'there is school', 'Ben does not sleep late'),
        K('the battery is dead', 'the phone will not turn on', 'Ana cannot call home', 'the battery is not dead', 'the phone will turn on', 'Ana can call home'),
        K('the river floods', 'the bridge closes', 'traffic uses the tunnel', 'the river does not flood', 'the bridge does not close', 'traffic does not use the tunnel'),
        K('you eat too much candy', 'your teeth get cavities', 'you visit the dentist', 'you do not eat too much candy', 'your teeth do not get cavities', 'you do not visit the dentist'),
        K('the light is red', 'the cars stop', 'the crossing is safe', 'the light is not red', 'the cars do not stop', 'the crossing is not safe'),
        K('you are in Tokyo', 'you are in Japan', 'you are in Asia', 'you are not in Tokyo', 'you are not in Japan', 'you are not in Asia'),
    ];
    const ifThen = (a, b) => `If ${a}, then ${b}.`;
    // Pairs p → q for detachment / tollens: the first two links of every chain, plus the second two.
    const PAIRS = CHAINS.flatMap(k => [{ p: k.p, q: k.q, np: k.np, nq: k.nq }, { p: k.q, q: k.r, np: k.nq, nq: k.nr }]);

    const LAWS = ['Law of Detachment (Modus Ponens)', 'Law of Syllogism (Chain Rule)', 'Law of Contraposition (Modus Tollens)'];
    const FACTS = [
        ['What does the symbol ∴ mean?', 'therefore', ['because', 'and', 'if'], '∴ introduces the conclusion of an argument.'],
        ['Deductive reasoning moves from…', 'general rules to a specific conclusion', ['specific observations to a general rule', 'a guess to a fact'], 'Deduction applies a general rule to a specific case.'],
        ['An argument is VALID when…', 'the conclusion follows logically from the premises', ['its premises are true in real life', 'its conclusion is true in real life'], 'Validity is about structure, not about real-world truth.'],
        ['An argument is SOUND when…', 'it is valid and its premises are true', ['its conclusion sounds reasonable', 'it has exactly two premises'], 'Sound = valid + true premises; then the conclusion must be true.'],
        ['The general rule in a syllogism is called the…', 'major premise', ['minor premise', 'conclusion'], 'The major premise states the rule for a whole group.'],
        ['The specific fact in a syllogism is called the…', 'minor premise', ['major premise', 'conclusion'], 'The minor premise says that a specific case belongs to the group.'],
        ['How many premises does a syllogism have?', '2', ['1', '3', '4'], 'Two premises (major and minor) lead to one conclusion.'],
        ['“If p → q is true and p is true, then q is true.” This is the…', 'Law of Detachment', ['Law of Syllogism', 'Law of Contraposition'], 'Detaching the conclusion from a true conditional and a true hypothesis.'],
        ['“If p → q and q → r are true, then p → r is true.” This is the…', 'Law of Syllogism', ['Law of Detachment', 'Law of Contraposition'], 'Conditionals chain together: p → q → r gives p → r.'],
        ['“If p → q is true and q is false, then p is false.” This is the…', 'Law of Contraposition (Modus Tollens)', ['Law of Detachment', 'Law of Syllogism'], 'Using the contrapositive ¬q → ¬p.'],
        ['Another name for the Law of Detachment is…', 'Modus Ponens', ['Modus Tollens', 'the Chain Rule'], 'Modus ponens is the Latin name for detachment.'],
        ['Another name for the Law of Syllogism is…', 'the Chain Rule', ['Modus Ponens', 'Modus Tollens'], 'It chains two conditionals into one.'],
        ['Knowing q is true and concluding p from p → q is a mistake called…', 'affirming the consequent', ['modus ponens', 'the chain rule'], 'A conditional cannot be run in reverse; wet streets do not prove rain.'],
        ['Can a valid argument have a false conclusion?', 'Yes, if one of its premises is false', ['No, never', 'Only if it has three premises'], 'Validity only guarantees the conclusion when the premises are true.'],
        ['A sound argument guarantees…', 'a true conclusion', ['exactly two premises', 'at least one false premise'], 'Valid structure plus true premises forces a true conclusion.'],
        ['If a valid argument has true premises, its conclusion…', 'must be true', ['is only probably true', 'could still be false'], 'That is what “valid” means: true premises cannot lead to a false conclusion.'],
        ['“All cats have wings. Whiskers is a cat. ∴ Whiskers has wings.” This argument is…', 'valid but not sound', ['invalid', 'sound'], 'The structure is correct, but the first premise is false.'],
    ];
    const PREFIX = ['', 'Choose the best answer. ', 'Think about the lesson: '];

    HW.register({
        id: 'logic/deductive-reasoning',
        subject: 'Logic', icon: '🏛️', title: 'Deductive Reasoning',
        page: 'logic/deductive-reasoning.html',
        color: '#2b8a3e',
        reminder: 'Valid = the conclusion follows from the premises (even if a premise is false). Sound = valid AND the premises are true. Never run a rule backwards: knowing q does not give you p.',
        practice: [
            {
                id: 'valid-invalid', name: 'Valid or invalid?', level: 1,
                directions: 'Does the conclusion follow from the premises? Judge the structure only — a premise may be silly and the argument can still be valid.',
                gen(rng) {
                    const g = rng.pick(GROUPS);
                    const form = rng.pick(FORMS_FOR(g));
                    const s = syllogism(g, form);
                    return { q: arg(s.lines, s.c), topic: g.A + g.B, ans: HW.choice2(s.valid ? 'Valid' : 'Invalid', ['Valid', 'Invalid']), sol: s.why + (s.valid && !g.major ? ' (Valid, but not sound: the first premise is false.)' : '') };
                },
            },
            {
                id: 'law-name', name: 'Which law is used?', level: 1,
                directions: 'Name the law of deductive reasoning that the argument uses.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 1) {
                        const k = rng.pick(CHAINS);
                        const lines = [ifThen(k.p, k.q), ifThen(k.q, k.r)];
                        return { q: arg(rng.bool() ? lines : lines.reverse(), ifThen(k.p, k.r)), topic: k.p, ans: HW.mc(rng, LAWS[1], LAWS, { keepOrder: true }), sol: 'Two conditionals are chained (p → q and q → r give p → r): the Law of Syllogism.' };
                    }
                    const c = rng.pick(PAIRS);
                    if (t === 0) return { q: arg([ifThen(c.p, c.q), `${S(c.p)}.`], `${S(c.q)}.`), topic: c.p, ans: HW.mc(rng, LAWS[0], LAWS, { keepOrder: true }), sol: 'The hypothesis is true, so the conclusion is detached: the Law of Detachment (modus ponens).' };
                    return { q: arg([ifThen(c.p, c.q), `${S(c.nq)}.`], `${S(c.np)}.`), topic: c.p, ans: HW.mc(rng, LAWS[2], LAWS, { keepOrder: true }), sol: 'The conclusion is false, so the hypothesis must be false (¬q → ¬p): Modus Tollens, the Law of Contraposition.' };
                },
            },
            {
                id: 'terms', name: 'Key terms', level: 1,
                directions: 'Choose the correct answer.',
                gen(rng) {
                    const [q, a, w, why] = rng.pick(FACTS);
                    return { q: rng.pick(PREFIX) + q, topic: a, ans: HW.mc(rng, a, w), sol: why };
                },
            },
            {
                id: 'conclude', name: 'What can you conclude?', level: 2,
                directions: 'Using only the two given facts, what can you conclude for certain?',
                gen(rng) {
                    const c = rng.pick(PAIRS);
                    const given = rng.pick(['p', 'nq', 'q', 'np']);
                    const NONE = 'Nothing certain follows.';
                    const P = S(c.p) + '.', Q = S(c.q) + '.', NP = S(c.np) + '.', NQ = S(c.nq) + '.';
                    const map = {
                        p: { line: P, ans: Q, wrong: [NQ, NP, NONE], sol: 'p is true, so by the Law of Detachment q is true.' },
                        nq: { line: NQ, ans: NP, wrong: [P, Q, NONE], sol: 'q is false, so by Modus Tollens p must be false.' },
                        q: { line: Q, ans: NONE, wrong: [P, NP, NQ], sol: 'Knowing q does not tell us p — the rule cannot be run backwards (affirming the consequent).' },
                        np: { line: NP, ans: NONE, wrong: [NQ, Q, P], sol: 'The rule says what happens when p is true; when p is false, q could be either.' },
                    }[given];
                    return { q: arg([ifThen(c.p, c.q), map.line], '?'), topic: c.p, ans: HW.mc(rng, map.ans, map.wrong), sol: map.sol };
                },
            },
            {
                id: 'chain', name: 'Law of Syllogism', level: 2,
                directions: 'Chain the two conditionals into one conclusion (if p → q and q → r, then p → r).',
                gen(rng) {
                    const k = rng.pick(CHAINS);
                    const lines = [ifThen(k.p, k.q), ifThen(k.q, k.r)];
                    const shown = rng.bool() ? lines : lines.slice().reverse();
                    const ans = ifThen(k.p, k.r);
                    if (rng.bool()) return { q: arg(shown, '?') + 'Write the conclusion.', topic: k.p, ans: HW.rewrite(ans, [ans, ans.replace(', then', ' then'), ans.replace(/\.$/, '')]), sol: `p = “${k.p}”, q = “${k.q}”, r = “${k.r}”: the chain gives p → r.` };
                    return { q: arg(shown, '?'), topic: k.p, ans: HW.mc(rng, ans, [ifThen(k.r, k.p), ifThen(k.q, k.p), ifThen(k.r, k.q)]), sol: `The middle statement “${k.q}” links the two: p → q and q → r give p → r.` };
                },
            },
            {
                id: 'fill-premise', name: 'Fill in the missing premise', level: 2,
                directions: 'Which premise makes the syllogism valid?',
                gen(rng) {
                    const g = rng.pick(TRUE_GROUPS);
                    if (rng.bool()) return { q: arg([major(g), '______'], concl(g)), topic: g.A, ans: HW.mc(rng, minor(g), [`${g.x} ${g.B}.`, `All ${g.A} are ${low(g.x)}.`, `${g.nx} are ${g.A}.`]), sol: `The minor premise must place ${low(g.x)} inside the group the rule is about: “${minor(g)}”` };
                    return { q: arg(['______', minor(g)], concl(g)), topic: g.A, ans: HW.mc(rng, major(g), [`Some ${g.A} ${g.B}.`, `No ${g.A} ${g.B}.`, `All ${g.A} are ${low(g.x)}.`]), sol: `The major premise must be a rule about ALL ${g.A}; “some” is not enough to guarantee the conclusion.` };
                },
            },
            {
                id: 'sound', name: 'Valid? Sound?', level: 2,
                directions: 'Sound = valid AND true premises. Choose the best description of each argument.',
                gen(rng) {
                    const OPTS = ['Valid and sound', 'Valid but not sound', 'Invalid'];
                    const t = rng.int(0, 2);
                    if (t === 0) { const g = rng.pick(TRUE_GROUPS); const s = syllogism(g, 'barbara'); return { q: arg(s.lines, s.c), topic: g.A + g.B, ans: HW.mc(rng, OPTS[0], OPTS, { keepOrder: true, inline: true }), sol: 'The structure is correct and both premises are true, so it is sound and the conclusion is guaranteed.' }; }
                    if (t === 1) { const g = rng.pick(FALSE_GROUPS); const s = syllogism(g, 'barbara'); return { q: arg(s.lines, s.c), topic: g.A + g.B, ans: HW.mc(rng, OPTS[1], OPTS, { keepOrder: true, inline: true }), sol: `The structure is correct, but “${major(g)}” is false — valid, not sound.` }; }
                    const g = rng.pick(TRUE_GROUPS); const s = syllogism(g, rng.pick(['ac', 'da']));
                    return { q: arg(s.lines, s.c), topic: g.A + g.B, ans: HW.mc(rng, OPTS[2], OPTS, { keepOrder: true, inline: true }), sol: s.why };
                },
            },
            {
                id: 'parts', name: 'Parts of a syllogism', level: 2,
                directions: 'Identify the part of the argument that is asked for.',
                gen(rng) {
                    const g = rng.pick(TRUE_GROUPS);
                    const parts = { 'major premise (general rule)': major(g), 'minor premise (specific fact)': minor(g), conclusion: concl(g) };
                    const ask = rng.pick(Object.keys(parts));
                    const shown = rng.shuffle([major(g), minor(g), concl(g)]);
                    return { q: `${shown.join(' &nbsp;·&nbsp; ')}<br>Which sentence is the <b>${ask}</b>?`, topic: g.A, ans: HW.mc(rng, parts[ask], Object.values(parts).filter(x => x !== parts[ask])), sol: ask.startsWith('major') ? 'The rule about ALL members of a group is the major premise.' : ask.startsWith('minor') ? 'The statement about the specific case is the minor premise.' : 'The conclusion is what follows (∴) from the two premises.' };
                },
            },
            {
                id: 'two-step', name: 'Two steps of reasoning', level: 3,
                directions: 'Use both conditionals. Which statement MUST be true?',
                gen(rng) {
                    const k = rng.pick(CHAINS);
                    const lines = [ifThen(k.p, k.q), ifThen(k.q, k.r)];
                    const shown = rng.bool() ? lines : lines.slice().reverse();
                    if (rng.bool()) return { q: arg([...shown, `${S(k.p)}.`], '?'), topic: k.p, ans: HW.mc(rng, `${S(k.r)}.`, [`${S(k.np)}.`, `${S(k.nq)}.`, `${S(k.nr)}.`]), sol: `p is true, so q is true (detachment), so r is true (detachment again): “${k.r}”.` };
                    return { q: arg([...shown, `${S(k.nr)}.`], '?'), topic: k.p, ans: HW.mc(rng, `${S(k.np)}.`, [`${S(k.p)}.`, `${S(k.q)}.`, `${S(k.r)}.`]), sol: `r is false, so q is false (Modus Tollens), so p is false (Modus Tollens again): “${k.np}”.` };
                },
            },
            {
                id: 'explain-invalid', name: 'Explain the mistake', level: 3,
                directions: 'Each argument is invalid. Explain in one or two sentences why the conclusion does not follow.',
                gen(rng) {
                    const g = rng.pick(TRUE_GROUPS);
                    const form = rng.pick(['ac', 'da', ...(g.c ? ['um'] : [])]);
                    const s = syllogism(g, form);
                    return { q: arg(s.lines, s.c), topic: g.A + g.B, ans: HW.open(s.why, ['Says the conclusion does not follow from the premises', form === 'ac' ? 'Points out the rule is being run backwards' : form === 'da' ? 'Points out the rule says nothing about non-members' : 'Points out that sharing a property does not make two groups the same'], { lines: 3 }) };
                },
            },
            {
                id: 'write-own', name: 'Write your own argument', level: 3,
                directions: 'Write two premises and a conclusion. Start the conclusion with ∴.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const g = rng.pick(TRUE_GROUPS);
                        const topic = rng.pick(['animals', 'shapes', 'numbers', 'plants', 'food', 'vehicles', 'sports', 'weather']);
                        return { q: `Write a VALID and SOUND syllogism about <b>${topic}</b> (major premise, minor premise, ∴ conclusion).`, topic, ans: HW.open(`${major(g)} ${minor(g)} ∴ ${concl(g)}`, ['Major premise is a rule about ALL of a group', 'Minor premise puts a specific case in the group', 'Conclusion follows and both premises are true'], { lines: 3 }) };
                    }
                    if (t === 1) {
                        const g = rng.pick(FALSE_GROUPS);
                        return { q: `Write a syllogism that is <b>valid but NOT sound</b>. Underline the false premise.`, topic: 'unsound-' + g.A, ans: HW.open(`<u>${major(g)}</u> ${minor(g)} ∴ ${concl(g)}`, ['Structure is valid', 'One premise is clearly false', 'False premise is underlined'], { lines: 3 }) };
                    }
                    const k = rng.pick(CHAINS);
                    return { q: `Write an argument that uses the <b>Law of Syllogism</b>: two if-then premises that share a middle statement, and the chained conclusion.`, topic: 'chain-' + k.p, ans: HW.open(`${ifThen(k.p, k.q)} ${ifThen(k.q, k.r)} ∴ ${ifThen(k.p, k.r)}`, ['Two if-then premises', 'The conclusion of the first is the hypothesis of the second', 'Conclusion links the first hypothesis to the last conclusion'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['valid-invalid', 9], ['law-name', 4], ['terms', 2], ['conclude', 7], ['chain', 5], ['fill-premise', 4], ['sound', 5], ['parts', 4], ['two-step', 4], ['explain-invalid', 3], ['write-own', 3]],
    });
})();
