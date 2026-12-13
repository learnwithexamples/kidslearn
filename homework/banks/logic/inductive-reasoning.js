/* Homework: Inductive Reasoning — logic/inductive-reasoning.html
   Specific → general; deductive vs inductive; patterns and conjectures; strong vs weak; counterexamples; hasty generalization. */
(function () {
    'use strict';

    const S = s => s.charAt(0).toUpperCase() + s.slice(1);
    const arg = (lines, conclusion) => `<div style="margin:4px 0 0 10px">${lines.map(l => `${l}<br>`).join('')}∴ ${conclusion}</div>`;

    // Observations [plural group, present-tense property]
    const OBS = [['swans', 'are white', 'are not white'], ['crows', 'are black', 'are not black'], ['buses on this route', 'arrive late', 'arrive on time'], ['apples from this tree', 'taste sour', 'do not taste sour'], ['dogs at the park', 'like to fetch', 'do not like to fetch'], ['winters in this town', 'bring snow', 'bring no snow'], ['math quizzes this year', 'include a word problem', 'have no word problem'], ['pizzas from this shop', 'have thin crust', 'have thick crust'], ['frogs in this pond', 'are green', 'are not green'], ['mornings in July', 'are sunny', 'are not sunny'], ['books by this author', 'have a happy ending', 'do not have a happy ending'], ['cats on our street', 'ignore strangers', 'do not ignore strangers'], ['trains on this line', 'are crowded in the morning', 'are not crowded in the morning'], ['sunflowers in this field', 'face east in the morning', 'do not face east in the morning']];
    const base = pres => pres.replace(/^are /, 'be ');   // "are black" → "be black" after "will probably" / "must"
    const NS = [5, 6, 8, 10, 12, 20, 30, 50];
    const indArgument = (rng, [X, pres]) => {
        const n = rng.pick(NS);
        return rng.pick([
            arg([`All ${n} ${X} I have seen ${pres}.`], `All ${X} probably ${pres}.`),
            arg([`In ${n} observations, all the ${X} ${pres}.`], `The next ${X} we see will probably ${base(pres)} too.`),
            arg([`So far, ${n} out of ${n} ${X} ${pres}.`], `It is likely that all ${X} ${pres}.`),
        ]);
    };
    // Deductive arguments: syllogisms and detachment.
    const GROUPS = [['mammals', 'are warm-blooded', 'Dolphins'], ['metals', 'conduct electricity', 'Copper wires'], ['birds', 'have feathers', 'Penguins'], ['insects', 'have six legs', 'Beetles'], ['reptiles', 'are cold-blooded', 'Lizards'], ['triangles', 'have three sides', 'Equilateral triangles'], ['even numbers', 'are divisible by 2', 'Multiples of 10'], ['amphibians', 'lay eggs', 'Frogs'], ['flowers', 'need sunlight', 'Roses'], ['whales', 'breathe air', 'Blue whales'], ['squares', 'have four right angles', 'Chessboard squares'], ['multiples of 6', 'are multiples of 3', 'Multiples of 12'], ['spiders', 'have eight legs', 'Tarantulas'], ['bicycles', 'have two wheels', 'Mountain bikes']];
    const CONDS = [['it rains', 'the ground gets wet'], ['a number is divisible by 4', 'it is even'], ['a shape is a square', 'it has four sides'], ['you are in Tokyo', 'you are in Japan'], ['the bell rings', 'class is over'], ['an animal is a dog', 'it is a mammal'], ['a number ends in 0', 'it is divisible by 10'], ['the light is red', 'the cars stop']];
    const dedArgument = (rng) => {
        if (rng.bool()) { const [A, B, x] = rng.pick(GROUPS); return arg([`All ${A} ${B}.`, `${x} are ${A}.`], `${x} ${B}.`); }
        const [p, q] = rng.pick(CONDS);
        return arg([`If ${p}, then ${q}.`, `${S(p)}.`], `${S(q)}.`);
    };

    // ── Number patterns ───────────────────────────────────────────────────
    const RULES = {
        add: 'Add the same number each time', mul: 'Multiply by the same number each time', sub: 'Subtract the same number each time',
        square: 'Square numbers (1², 2², 3², …)', tri: 'Add 1, then 2, then 3, … (triangular numbers)', fib: 'Add the two previous numbers', cube: 'Cube numbers (1³, 2³, 3³, …)',
    };
    function sequence(rng) {
        const kind = rng.pick(['add', 'add', 'add', 'mul', 'mul', 'sub', 'square', 'tri', 'fib', 'cube', 'alt']);
        let terms = [], rule, name;
        switch (kind) {
            case 'add': { const a = rng.int(1, 25), d = rng.int(2, 12); terms = [0, 1, 2, 3, 4, 5].map(i => a + i * d); rule = `add ${d} each time`; name = RULES.add; break; }
            case 'mul': { const a = rng.int(1, 5), r = rng.pick([2, 2, 3, 4, 5]); terms = [0, 1, 2, 3, 4, 5].map(i => a * r ** i); rule = `multiply by ${r} each time`; name = RULES.mul; break; }
            case 'sub': { const d = rng.int(2, 9), a = rng.int(6 * d, 6 * d + 40); terms = [0, 1, 2, 3, 4, 5].map(i => a - i * d); rule = `subtract ${d} each time`; name = RULES.sub; break; }
            case 'square': { const k = rng.int(1, 4); terms = [0, 1, 2, 3, 4, 5].map(i => (k + i) ** 2); rule = `the square numbers ${k}², ${k + 1}², ${k + 2}², …`; name = RULES.square; break; }
            case 'tri': { terms = [1, 3, 6, 10, 15, 21, 28].slice(0, 6); rule = 'add 1, then 2, then 3, then 4, … (triangular numbers)'; name = RULES.tri; break; }
            case 'fib': { let a = rng.int(1, 4), b = rng.int(a, 6); terms = [a, b]; while (terms.length < 6) terms.push(terms.at(-1) + terms.at(-2)); rule = 'each number is the sum of the two before it'; name = RULES.fib; break; }
            case 'cube': { terms = [1, 8, 27, 64, 125, 216]; rule = 'the cube numbers 1³, 2³, 3³, …'; name = RULES.cube; break; }
            default: { const a = rng.int(1, 9), d1 = rng.int(1, 4), d2 = d1 + rng.int(1, 4); terms = [a]; for (let i = 0; i < 5; i++) terms.push(terms.at(-1) + (i % 2 ? d2 : d1)); rule = `alternately add ${d1} and add ${d2}`; name = `Add ${d1}, then ${d2}, then ${d1}, then ${d2}, …`; }
        }
        return { kind, terms, rule, name };
    }
    const show = t => t.join(', ') + ', …';

    // ── Conjectures with counterexamples ─────────────────────────────────
    const isPrime = n => n > 1 && [...Array(Math.floor(Math.sqrt(n)) - 1)].every((_, i) => n % (i + 2) !== 0);
    const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
    // numeric: statement, counterexample test, supporting-case test, pool, how the counterexample breaks it
    const NUM = [
        ['All odd numbers are prime.', n => n % 2 === 1 && !isPrime(n), n => n % 2 === 1 && isPrime(n), range(3, 50), n => `${n} is odd but not prime (${n} = ${[3, 5, 7].find(d => n % d === 0)} × ${n / [3, 5, 7].find(d => n % d === 0)})`],
        ['All prime numbers are odd.', n => n === 2, n => isPrime(n) && n > 2, range(2, 40), () => '2 is prime but even'],
        ['Every multiple of 5 ends in 5.', n => n % 10 === 0, n => n % 10 === 5, range(5, 95), n => `${n} is a multiple of 5 but ends in 0`],
        ['If a number is divisible by 3, then it is divisible by 9.', n => n % 3 === 0 && n % 9 !== 0, n => n % 9 === 0, range(3, 90), n => `${n} is divisible by 3 but not by 9`],
        ['All numbers that end in 4 are divisible by 4.', n => n % 10 === 4 && n % 4 !== 0, n => n % 10 === 4 && n % 4 === 0, range(4, 94), n => `${n} ends in 4 but ${n} ÷ 4 is not a whole number`],
        ['For every whole number n, n² is even.', n => n % 2 === 1, n => n % 2 === 0 && n > 0, range(1, 12), n => `Taking n = ${n} gives n² = ${n * n}, which is odd`],
        ['For every whole number n, n² is greater than n.', n => n === 0 || n === 1, n => n >= 2, range(0, 9), n => `Taking n = ${n} gives n² = ${n * n}, which is not greater than ${n}`],
        ['Every number greater than 10 is even.', n => n > 10 && n % 2 === 1, n => n > 10 && n % 2 === 0, range(11, 40), n => `${n} is greater than 10 but odd`],
        ['All multiples of 4 are multiples of 8.', n => n % 4 === 0 && n % 8 !== 0, n => n % 8 === 0, range(4, 64), n => `${n} is a multiple of 4 but not of 8`],
        ['Every two-digit number has two different digits.', n => n % 11 === 0, n => n % 11 !== 0, range(10, 99), n => `${n} has two digits that are the same`],
        ['All numbers divisible by 6 are divisible by 4.', n => n % 6 === 0 && n % 4 !== 0, n => n % 12 === 0, range(6, 60), n => `${n} is divisible by 6 but not by 4`],
        ['Every three-digit number is greater than 500.', n => n >= 100 && n < 500, n => n > 500 && n < 1000, range(100, 999), n => `${n} has three digits but is less than 500`],
        ['A number that ends in 0 is always divisible by 20.', n => n % 10 === 0 && n % 20 !== 0, n => n % 20 === 0, range(10, 100), n => `${n} ends in 0 but is not divisible by 20`],
        ['Every whole number is positive.', n => n === 0, n => n > 0, range(0, 30), () => '0 is a whole number but it is not positive'],
    ];
    // word conjectures: statement, counterexample, supporting cases (not counterexamples), why
    const WORD = [
        ['All birds can fly.', 'a penguin', ['a robin', 'an eagle', 'a sparrow', 'a crow'], 'a penguin is a bird that cannot fly'],
        ['All rectangles are squares.', 'a 4 cm × 2 cm rectangle', ['a 3 cm × 3 cm square', 'a 5 cm × 5 cm square', 'a 1 cm × 1 cm square'], 'a 4 cm × 2 cm rectangle has four right angles but unequal sides, so it is not a square'],
        ['All mammals live on land.', 'a dolphin', ['a dog', 'a horse', 'a cat', 'a squirrel'], 'a dolphin is a mammal that lives in the sea'],
        ['All insects can fly.', 'a flea', ['a bee', 'a butterfly', 'a dragonfly', 'a housefly'], 'a flea is an insect that cannot fly'],
        ['Every planet has at least one moon.', 'Mercury', ['Earth', 'Mars', 'Jupiter', 'Saturn'], 'Mercury is a planet with no moon'],
        ['All metals are attracted to magnets.', 'aluminum', ['iron', 'nickel', 'cobalt'], 'aluminum is a metal that a magnet does not attract'],
        ['All triangles have three equal sides.', 'a triangle with sides 3 cm, 4 cm and 5 cm', ['a triangle with sides 2 cm, 2 cm and 2 cm', 'a triangle with sides 5 cm, 5 cm and 5 cm', 'a triangle with sides 7 cm, 7 cm and 7 cm'], 'a 3-4-5 triangle is a triangle whose sides are not equal'],
        ['All fish have scales.', 'a catfish', ['a goldfish', 'a salmon', 'a trout', 'a carp'], 'a catfish is a fish with smooth skin and no scales'],
        ['Every month has at least 30 days.', 'February', ['March', 'June', 'September', 'December'], 'February has only 28 or 29 days'],
        ['All polygons have four or more sides.', 'a triangle', ['a square', 'a pentagon', 'a hexagon', 'an octagon'], 'a triangle is a polygon with only three sides'],
    ];
    const NAMES = ['Nia', 'Jon', 'Priya', 'Omar', 'Lena', 'Kai', 'Rosa', 'Theo', 'Hana', 'Jamal', 'Ava', 'Felix'];

    // Property conjectures from numeric examples: name, example maker, conjecture text, wrong conjectures
    const PROP = [
        ['odd+odd', rng => { const a = 2 * rng.int(1, 12) + 1, b = 2 * rng.int(1, 12) + 1; return `${a} + ${b} = ${a + b}`; }, 'The sum of two odd numbers is always even.', ['The sum of two odd numbers is always odd.', 'The sum of two odd numbers is always prime.', 'The sum of two odd numbers is always a multiple of 4.']],
        ['even+even', rng => { const a = 2 * rng.int(1, 15), b = 2 * rng.int(1, 15); return `${a} + ${b} = ${a + b}`; }, 'The sum of two even numbers is always even.', ['The sum of two even numbers is always odd.', 'The sum of two even numbers is always a multiple of 10.', 'The sum of two even numbers is always a square number.']],
        ['odd+even', rng => { const a = 2 * rng.int(1, 12) + 1, b = 2 * rng.int(1, 12); return `${a} + ${b} = ${a + b}`; }, 'The sum of an odd number and an even number is always odd.', ['The sum of an odd number and an even number is always even.', 'The sum of an odd number and an even number is always prime.', 'The sum of an odd number and an even number is always a multiple of 3.']],
        ['odd×odd', rng => { const a = 2 * rng.int(1, 6) + 1, b = 2 * rng.int(1, 6) + 1; return `${a} × ${b} = ${a * b}`; }, 'The product of two odd numbers is always odd.', ['The product of two odd numbers is always even.', 'The product of two odd numbers is always prime.', 'The product of two odd numbers is always greater than 20.']],
        ['even×any', rng => { const a = 2 * rng.int(1, 8), b = rng.int(1, 12); return `${a} × ${b} = ${a * b}`; }, 'An even number times any whole number is always even.', ['An even number times any whole number is always odd.', 'An even number times any whole number is always a multiple of 4.', 'An even number times any whole number is always greater than both numbers.']],
        ['consecutive3', rng => { const a = rng.int(1, 20); return `${a} + ${a + 1} + ${a + 2} = ${3 * a + 3}`; }, 'The sum of three consecutive whole numbers is always a multiple of 3.', ['The sum of three consecutive whole numbers is always odd.', 'The sum of three consecutive whole numbers is always even.', 'The sum of three consecutive whole numbers is always prime.']],
        ['consecutive×', rng => { const a = rng.int(1, 12); return `${a} × ${a + 1} = ${a * (a + 1)}`; }, 'The product of two consecutive whole numbers is always even.', ['The product of two consecutive whole numbers is always odd.', 'The product of two consecutive whole numbers is always a square number.', 'The product of two consecutive whole numbers is always a multiple of 3.']],
        ['×10', rng => { const a = rng.int(2, 60); return `${a} × 10 = ${a * 10}`; }, 'A whole number times 10 always ends in 0.', ['A whole number times 10 always ends in 1.', 'A whole number times 10 is always odd.', 'A whole number times 10 is always a square number.']],
        ['odd−odd', rng => { let a = 2 * rng.int(3, 15) + 1, b = 2 * rng.int(0, 2) + 1; return `${a} − ${b} = ${a - b}`; }, 'The difference of two odd numbers is always even.', ['The difference of two odd numbers is always odd.', 'The difference of two odd numbers is always prime.', 'The difference of two odd numbers is always a multiple of 4.']],
        ['square-even', rng => { const a = 2 * rng.int(1, 8); return `${a}² = ${a * a}`; }, 'The square of an even number is always even.', ['The square of an even number is always odd.', 'The square of an even number is always a multiple of 3.', 'The square of an even number is always less than 50.']],
        ['×5', rng => { const a = rng.int(2, 30); return `${a} × 5 = ${a * 5}`; }, 'A whole number times 5 always ends in 0 or 5.', ['A whole number times 5 always ends in 5.', 'A whole number times 5 is always odd.', 'A whole number times 5 is always even.']],
    ];

    const FACTS = [
        ['Inductive reasoning moves from…', 'specific observations to a general conclusion', ['general rules to a specific conclusion', 'a conclusion back to its premises'], 'Induction generalizes from observed cases.'],
        ['An inductive conclusion is…', 'probable but never certain', ['guaranteed if the premises are true', 'always false'], 'Even a strong inductive argument can turn out wrong.'],
        ['An educated guess reached from a pattern is called a…', 'conjecture', ['proof', 'premise'], 'A conjecture is a conclusion reached through inductive reasoning.'],
        ['An example that shows a conjecture is false is a…', 'counterexample', ['premise', 'conjecture'], 'One counterexample disproves a universal statement.'],
        ['How many counterexamples are needed to disprove an “all” or “every” statement?', 'just one', ['at least two', 'as many as the supporting examples'], 'A single exception makes a universal claim false.'],
        ['A sweeping conclusion drawn from too few observations is called a…', 'hasty generalization', ['sound argument', 'counterexample'], 'Tiny samples make weak inductive arguments.'],
        ['Which makes an inductive argument STRONGER?', 'more observations, in more varied conditions', ['fewer observations from one place', 'stating the conclusion more confidently'], 'Large, varied, reliable samples raise the probability.'],
        ['Which makes an inductive argument WEAKER?', 'a tiny sample from a single place', ['observations from many places and times', 'careful, reliable observations'], 'A small, unvaried sample can easily mislead.'],
        ['If the premises are true, a deductive conclusion is…', 'certain', ['probable', 'a conjecture'], 'Valid deduction guarantees its conclusion.'],
        ['Scientific theories begin as…', 'inductive conjectures based on repeated observations', ['deductive proofs', 'random guesses with no evidence'], 'Repeated observations suggest a pattern; evidence then supports or disproves it.'],
        ['Can checking many examples prove that an “all” statement is true?', 'No — an unchecked case could still break it', ['Yes, if you check at least ten', 'Yes, if the examples are varied'], 'Examples support a conjecture; only a proof settles it for every case.'],
        ['To be certain a conjecture holds for ALL cases, you need…', 'a deductive proof', ['many more examples', 'a bigger sample'], 'Proof uses deduction to cover every case at once.'],
        ['“All 50 swans I have seen are white, so all swans are white.” This reasoning is…', 'inductive', ['deductive', 'a proof'], 'It generalizes from observed cases to all swans.'],
        ['“All metals conduct electricity. Copper is a metal. So copper conducts electricity.” This reasoning is…', 'deductive', ['inductive', 'a conjecture'], 'A general rule is applied to a specific case.'],
    ];
    const PREFIX = ['', 'Choose the best answer. ', 'From the lesson: '];

    HW.register({
        id: 'logic/inductive-reasoning',
        subject: 'Logic', icon: '🔍', title: 'Inductive Reasoning',
        page: 'logic/inductive-reasoning.html',
        color: '#e8590c',
        reminder: 'Inductive reasoning goes from specific observations to a general conclusion that is probable, never certain. One counterexample disproves an “all” statement.',
        practice: [
            {
                id: 'ded-or-ind', name: 'Deductive or inductive?', level: 1,
                directions: 'Does the argument apply a general rule to a case (deductive) or generalize from observations (inductive)?',
                gen(rng) {
                    if (rng.bool()) { const o = rng.pick(OBS); return { q: indArgument(rng, o), topic: o[0], ans: HW.choice2('Inductive', ['Deductive', 'Inductive']), sol: 'It moves from specific observations to a general, probable conclusion.' }; }
                    return { q: dedArgument(rng), topic: 'ded', ans: HW.choice2('Deductive', ['Deductive', 'Inductive']), sol: 'A general rule is applied to a specific case; the conclusion is guaranteed if the premises are true.' };
                },
            },
            {
                id: 'next-number', name: 'Find the next number', level: 1,
                directions: 'Find the pattern and write the next number.',
                gen(rng) {
                    const s = sequence(rng);
                    const shown = s.terms.slice(0, 5), next = s.terms[5];
                    return { q: show(shown), topic: s.kind, ans: HW.text(String(next)), sol: `Pattern: ${s.rule}. Next: ${next}.` };
                },
            },
            {
                id: 'terms', name: 'Key ideas', level: 1,
                directions: 'Choose the correct answer.',
                gen(rng) {
                    const [q, a, w, why] = rng.pick(FACTS);
                    return { q: rng.pick(PREFIX) + q, topic: a, ans: HW.mc(rng, a, w), sol: why };
                },
            },
            {
                id: 'strong-weak', name: 'Strong or weak?', level: 2,
                directions: 'Is the inductive argument strong (large, varied, reliable sample) or weak (tiny or one-sided sample)?',
                gen(rng) {
                    const [X, pres] = rng.pick(OBS);
                    const strong = rng.bool();
                    const q = strong
                        ? rng.pick([
                            arg([`Researchers recorded ${rng.pick([400, 800, 1200, 2000, 5000])} ${X} at ${rng.pick([12, 20, 30, 45])} different times and places over ${rng.pick([3, 5, 8, 10])} years. All of them ${pres}.`], `${S(X)} probably ${pres}.`),
                            arg([`Over ${rng.pick([3, 4, 6, 10])} years, ${rng.pick([250, 600, 900, 3000])} ${X} were carefully checked in every season, and all of them ${pres}.`], `It is very likely that ${X} ${pres}.`),
                        ])
                        : rng.pick([
                            arg([`I noticed ${rng.pick([2, 3])} ${X} this afternoon, and they ${pres}.`], `All ${X} everywhere ${pres}.`),
                            arg([`My cousin once saw two ${X} that ${pres}.`], `Every one of the ${X} must ${base(pres)}.`),
                        ]);
                    return { q, topic: X, ans: HW.choice2(strong ? 'Strong' : 'Weak', ['Strong', 'Weak']), sol: strong ? 'A large, varied and careful sample makes the conclusion highly probable.' : 'A tiny sample is a hasty generalization — the conclusion jumps far beyond the evidence.' };
                },
            },
            {
                id: 'counterexample', name: 'Find the counterexample', level: 2,
                directions: 'Which choice is a counterexample — a case that proves the conjecture false?',
                gen(rng) {
                    if (rng.bool(0.65)) {
                        const [stmt, isCx, isOk, pool, why] = rng.pick(NUM);
                        const cxs = pool.filter(isCx), oks = pool.filter(isOk);
                        const cx = rng.pick(cxs), wrong = rng.sample(oks, 3);
                        return { q: `Conjecture: “${stmt}”`, topic: stmt, ans: HW.mc(rng, String(cx), wrong.map(String), { inline: true }), sol: `${S(why(cx))} — one counterexample is enough to disprove the conjecture. The other choices fit the conjecture.` };
                    }
                    const [stmt, cx, oks, why] = rng.pick(WORD);
                    return { q: `Conjecture: “${stmt}”`, topic: stmt, ans: HW.mc(rng, cx, rng.sample(oks, 3), { inline: true }), sol: `${S(why)} — so the conjecture is false. The other choices agree with the conjecture.` };
                },
            },
            {
                id: 'proves', name: 'Proved or disproved?', level: 2,
                directions: 'Examples can support a conjecture but never prove it; one counterexample disproves it. Answer Yes or No.',
                gen(rng) {
                    const name = rng.pick(NAMES);
                    const [stmt, isCx, isOk, pool, why] = rng.pick(NUM);
                    const cxs = pool.filter(isCx), oks = pool.filter(isOk);
                    const t = rng.int(0, 2);
                    if (t === 0) { const ex = rng.sample(oks, 3).sort((a, b) => a - b); return { q: `Conjecture: “${stmt}” ${name} checked ${ex.join(', ')} and found that the conjecture works for each. Has ${name} <b>proved</b> the conjecture?`, topic: stmt, ans: HW.choice2('No', ['Yes', 'No']), sol: 'Examples only support a conjecture; a case that was not checked could still break it.' }; }
                    if (t === 1) { const cx = rng.pick(cxs); return { q: `Conjecture: “${stmt}” ${name} found that ${why(cx)}. Has ${name} <b>disproved</b> the conjecture?`, topic: stmt, ans: HW.choice2('Yes', ['Yes', 'No']), sol: 'One counterexample is enough to disprove an “all/every” statement.' }; }
                    const ok = rng.pick(oks);
                    return { q: `Conjecture: “${stmt}” ${name} checked ${ok} and the conjecture holds for it. Is ${ok} a <b>counterexample</b>?`, topic: stmt, ans: HW.choice2('No', ['Yes', 'No']), sol: 'A counterexample must break the conjecture; a case that fits it only supports it.' };
                },
            },
            {
                id: 'pattern-rule', name: 'Name the rule', level: 2,
                directions: 'Which rule describes the pattern?',
                gen(rng) {
                    const s = sequence(rng);
                    if (s.kind === 'alt') return this.gen(rng);
                    const wrong = rng.sample(Object.entries(RULES).filter(([k]) => k !== s.kind).map(([, v]) => v), 3);
                    return { q: show(s.terms.slice(0, 5)), topic: s.kind, ans: HW.mc(rng, s.name, wrong), sol: `${S(s.rule)}: ${s.terms.slice(0, 3).join(' → ')} …` };
                },
            },
            {
                id: 'stronger', name: 'Make it stronger', level: 2,
                directions: 'Read the weak argument and choose the best answer.',
                gen(rng) {
                    const [X, pres] = rng.pick(OBS);
                    const n = rng.pick(['two', 'three']);
                    const q = arg([`I have seen ${n} ${X}, and they ${pres}.`], `All ${X} ${pres}.`);
                    if (rng.bool()) return { q: `${q}What would make this argument stronger?`, topic: X, ans: HW.mc(rng, `Observe many more ${X}, at different times and in different places`, [`Observe the same ${n} ${X} again`, 'State the conclusion more confidently', 'Ask a friend whether they agree']), sol: 'More observations and more variety raise the probability of an inductive conclusion.' };
                    return { q: `${q}Why is this argument weak?`, topic: X, ans: HW.mc(rng, `The sample is tiny — only ${n} cases`, ['The conclusion is about a group', 'It uses the word “all” in the conclusion', 'It is a deductive argument']), sol: 'A sweeping conclusion from a tiny sample is a hasty generalization.' };
                },
            },
            {
                id: 'certain-probable', name: 'Certain or probable?', level: 2,
                directions: 'If the premises are true, is the conclusion certain (deduction) or only probable (induction)?',
                gen(rng) {
                    if (rng.bool()) { const o = rng.pick(OBS); return { q: indArgument(rng, o), topic: o[0], ans: HW.choice2('Probable', ['Certain', 'Probable']), sol: 'An inductive conclusion goes beyond the observed cases, so it is probable, not certain.' }; }
                    return { q: dedArgument(rng), topic: 'ded', ans: HW.choice2('Certain', ['Certain', 'Probable']), sol: 'Valid deduction: if the premises are true, the conclusion must be true.' };
                },
            },
            {
                id: 'generalise', name: 'Find the pattern, then generalize', level: 3,
                directions: 'Find the rule, then use it to find the term asked for.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    if (t === 0) { const a = rng.int(1, 20), d = rng.int(2, 9), n = rng.pick([10, 12, 15, 20]); const terms = [0, 1, 2, 3].map(i => a + i * d); return { q: `${show(terms)} &nbsp;What is the ${n}th term?`, topic: 'arith', ans: HW.text(String(a + (n - 1) * d)), sol: `Add ${d} each time: term n = ${a} + ${d} × (n − 1), so term ${n} = ${a} + ${d} × ${n - 1} = ${a + (n - 1) * d}.` }; }
                    if (t === 1) { const n = rng.int(7, 15); return { q: `1, 4, 9, 16, 25, … &nbsp;What is the ${n}th term?`, topic: 'sq', ans: HW.text(String(n * n)), sol: `These are the square numbers: term n = n², so term ${n} = ${n}² = ${n * n}.` }; }
                    if (t === 2) { const r = rng.pick([2, 3]), n = r === 2 ? rng.int(7, 10) : rng.int(5, 7); const terms = [0, 1, 2, 3].map(i => r ** i); return { q: `${show(terms)} &nbsp;What is the ${n}th term?`, topic: 'geo', ans: HW.text(String(r ** (n - 1))), sol: `Multiply by ${r} each time: term n = ${r}^(n−1), so term ${n} = ${r}^${n - 1} = ${r ** (n - 1)}.` }; }
                    const n = rng.int(7, 12); const tri = n * (n + 1) / 2;
                    return { q: `1, 3, 6, 10, 15, … &nbsp;What is the ${n}th term?`, topic: 'tri', ans: HW.text(String(tri)), sol: `Add 1, then 2, then 3, …: term n = n × (n + 1) ÷ 2, so term ${n} = ${n} × ${n + 1} ÷ 2 = ${tri}.` };
                },
            },
            {
                id: 'conjecture', name: 'State the conjecture', level: 3,
                directions: 'Look at the examples. Which conjecture do they suggest?',
                gen(rng) {
                    const [key, make, right, wrong] = rng.pick(PROP);
                    const ex = new Set(); while (ex.size < 3) ex.add(make(rng));
                    return { q: `Observations: &nbsp; ${[...ex].join(' &nbsp;·&nbsp; ')}`, topic: key, ans: HW.mc(rng, right, wrong), sol: `Every example shows the same thing: ${right.charAt(0).toLowerCase() + right.slice(1)} (A conjecture — it would still need a proof to be certain.)` };
                },
            },
            {
                id: 'explain', name: 'Write and explain', level: 3,
                directions: 'Answer in complete sentences.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const [key, make, right] = rng.pick(PROP);
                        const ex = new Set(); while (ex.size < 3) ex.add(make(rng));
                        return { q: `Observations: ${[...ex].join(', ')}. Write a conjecture based on these observations, and say whether you can be certain it is true.`, topic: key, ans: HW.open(`${right} I cannot be certain from examples alone — it would need a proof, and one counterexample would disprove it.`, ['States a general rule that fits all the examples', 'Says the conjecture is probable, not certain'], { lines: 3 }) };
                    }
                    if (t === 1) {
                        const [stmt, cx, , why] = rng.pick(WORD);
                        return { q: `Conjecture: “${stmt}” Give a counterexample and explain why it disproves the conjecture.`, topic: stmt, ans: HW.open(`${S(cx)}: ${why}. One counterexample is enough to show an “all” statement is false.`, ['Names a real counterexample', 'Explains that it fits the group but not the claim'], { lines: 3 }) };
                    }
                    const [X, pres, neg] = rng.pick(OBS);
                    return { q: `“I saw two ${X} and they ${pres}, so all ${X} ${pres}.” Name the mistake in this reasoning and describe how you would collect better evidence.`, topic: X, ans: HW.open(`This is a hasty generalization: two cases are far too few. I would observe many ${X} in different places, at different times, and check carefully for any that ${neg}.`, ['Names hasty generalization (too few cases)', 'Suggests more and more varied observations'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['ded-or-ind', 7], ['next-number', 6], ['terms', 2], ['strong-weak', 6], ['counterexample', 6], ['proves', 4], ['pattern-rule', 4], ['stronger', 3], ['certain-probable', 2], ['generalise', 4], ['conjecture', 3], ['explain', 3]],
    });
})();
