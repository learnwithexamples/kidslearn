/* Homework: If-Then Statements — logic/conditionals.html
   Hypothesis and conclusion; when p → q is true; converse, inverse, contrapositive; biconditional. */
(function () {
    'use strict';

    // ── Conditionals: hypothesis p, conclusion q, their negations; fact = both p→q is really true;
    //    conv = whether the converse is true; cx = a counterexample for a false converse; all = "All …" phrasings.
    const C = (p, q, np, nq, extra = {}) => ({ p, q, np, nq, ...extra });
    const CONDS = [
        C('an animal is a dog', 'it is a mammal', 'an animal is not a dog', 'it is not a mammal', { fact: true, conv: false, cx: 'a cat is a mammal but not a dog', all: ['All dogs are mammals.', 'Every dog is a mammal.', 'Dogs are always mammals.'] }),
        C('a shape is a square', 'it has four sides', 'a shape is not a square', 'it does not have four sides', { fact: true, conv: false, cx: 'a rectangle has four sides but is not a square', all: ['All squares have four sides.', 'Every square has four sides.', 'Squares always have four sides.'] }),
        C('a number is divisible by 4', 'it is even', 'a number is not divisible by 4', 'it is not even', { fact: true, conv: false, cx: '6 is even but not divisible by 4', all: ['All numbers divisible by 4 are even.', 'Every number divisible by 4 is even.', 'Numbers divisible by 4 are always even.'] }),
        C('it is snowing', 'school is cancelled', 'it is not snowing', 'school is not cancelled'),
        C('a polygon is a triangle', 'it has exactly three sides', 'a polygon is not a triangle', 'it does not have exactly three sides', { fact: true, conv: true, all: ['All triangles have exactly three sides.', 'Every triangle has exactly three sides.', 'Triangles always have exactly three sides.'] }),
        C('a number is even', 'it is divisible by 2', 'a number is not even', 'it is not divisible by 2', { fact: true, conv: true, all: ['All even numbers are divisible by 2.', 'Every even number is divisible by 2.', 'Even numbers are always divisible by 2.'] }),
        C('an animal is a bird', 'it has feathers', 'an animal is not a bird', 'it does not have feathers', { fact: true, conv: true, all: ['All birds have feathers.', 'Every bird has feathers.', 'Birds always have feathers.'] }),
        C('you are in Tokyo', 'you are in Japan', 'you are not in Tokyo', 'you are not in Japan', { fact: true, conv: false, cx: 'you could be in Osaka, which is in Japan but is not Tokyo' }),
        C('a number ends in 0', 'it is divisible by 10', 'a number does not end in 0', 'it is not divisible by 10', { fact: true, conv: true, all: ['All numbers that end in 0 are divisible by 10.', 'Every number that ends in 0 is divisible by 10.', 'Numbers that end in 0 are always divisible by 10.'] }),
        C('a number ends in 5', 'it is divisible by 5', 'a number does not end in 5', 'it is not divisible by 5', { fact: true, conv: false, cx: '10 is divisible by 5 but ends in 0', all: ['All numbers that end in 5 are divisible by 5.', 'Every number that ends in 5 is divisible by 5.', 'Numbers that end in 5 are always divisible by 5.'] }),
        C('an animal is a cat', 'it has whiskers', 'an animal is not a cat', 'it does not have whiskers', { fact: true, conv: false, cx: 'a mouse has whiskers but is not a cat', all: ['All cats have whiskers.', 'Every cat has whiskers.', 'Cats always have whiskers.'] }),
        C('a number is a multiple of 6', 'it is a multiple of 3', 'a number is not a multiple of 6', 'it is not a multiple of 3', { fact: true, conv: false, cx: '9 is a multiple of 3 but not of 6', all: ['All multiples of 6 are multiples of 3.', 'Every multiple of 6 is a multiple of 3.', 'Multiples of 6 are always multiples of 3.'] }),
        C('a plant is a rose', 'it is a flower', 'a plant is not a rose', 'it is not a flower', { fact: true, conv: false, cx: 'a tulip is a flower but not a rose', all: ['All roses are flowers.', 'Every rose is a flower.', 'Roses are always flowers.'] }),
        C('a shape is a cube', 'it has six faces', 'a shape is not a cube', 'it does not have six faces', { fact: true, conv: false, cx: 'a shoebox has six faces but is not a cube', all: ['All cubes have six faces.', 'Every cube has six faces.', 'Cubes always have six faces.'] }),
        C('it is raining', 'the streets are wet', 'it is not raining', 'the streets are not wet', { fact: true, conv: false, cx: 'a fire hydrant could have wet the streets' }),
        C('an animal is a fish', 'it lives in water', 'an animal is not a fish', 'it does not live in water', { fact: true, conv: false, cx: 'a frog lives in water but is not a fish', all: ['All fish live in water.', 'Every fish lives in water.', 'Fish always live in water.'] }),
        C('a number is greater than 10', 'it is greater than 5', 'a number is not greater than 10', 'it is not greater than 5', { fact: true, conv: false, cx: '7 is greater than 5 but not greater than 10', all: ['All numbers greater than 10 are greater than 5.', 'Every number greater than 10 is greater than 5.', 'Numbers greater than 10 are always greater than 5.'] }),
        C('a month is February', 'it has fewer than 30 days', 'a month is not February', 'it does not have fewer than 30 days', { fact: true, conv: true }),
        C('you are a teenager', 'you are older than 12', 'you are not a teenager', 'you are not older than 12', { fact: true, conv: false, cx: 'a 40-year-old is older than 12 but not a teenager', all: ['All teenagers are older than 12.', 'Every teenager is older than 12.', 'Teenagers are always older than 12.'] }),
        C('a triangle has three equal sides', 'it is equilateral', 'a triangle does not have three equal sides', 'it is not equilateral', { fact: true, conv: true }),
        C('an animal is a penguin', 'it is a bird', 'an animal is not a penguin', 'it is not a bird', { fact: true, conv: false, cx: 'a robin is a bird but not a penguin', all: ['All penguins are birds.', 'Every penguin is a bird.', 'Penguins are always birds.'] }),
        C('you live in Paris', 'you live in France', 'you do not live in Paris', 'you do not live in France', { fact: true, conv: false, cx: 'someone in Lyon lives in France but not in Paris' }),
        C('a vehicle is a bicycle', 'it has two wheels', 'a vehicle is not a bicycle', 'it does not have two wheels', { fact: true, conv: false, cx: 'a motorcycle has two wheels but is not a bicycle', all: ['All bicycles have two wheels.', 'Every bicycle has two wheels.', 'Bicycles always have two wheels.'] }),
        C('a number is negative', 'it is less than 10', 'a number is not negative', 'it is not less than 10', { fact: true, conv: false, cx: '3 is less than 10 but not negative', all: ['All negative numbers are less than 10.', 'Every negative number is less than 10.', 'Negative numbers are always less than 10.'] }),
        C('an animal is a spider', 'it has eight legs', 'an animal is not a spider', 'it does not have eight legs', { fact: true, conv: false, cx: 'a scorpion has eight legs but is not a spider', all: ['All spiders have eight legs.', 'Every spider has eight legs.', 'Spiders always have eight legs.'] }),
        C('a figure is a square', 'it is a rectangle', 'a figure is not a square', 'it is not a rectangle', { fact: true, conv: false, cx: 'a 4 by 2 rectangle is a rectangle but not a square', all: ['All squares are rectangles.', 'Every square is a rectangle.', 'Squares are always rectangles.'] }),
        C('an animal is a frog', 'it is an amphibian', 'an animal is not a frog', 'it is not an amphibian', { fact: true, conv: false, cx: 'a salamander is an amphibian but not a frog', all: ['All frogs are amphibians.', 'Every frog is an amphibian.', 'Frogs are always amphibians.'] }),
        C('a number is a multiple of 10', 'it is even', 'a number is not a multiple of 10', 'it is not even', { fact: true, conv: false, cx: '4 is even but not a multiple of 10', all: ['All multiples of 10 are even.', 'Every multiple of 10 is even.', 'Multiples of 10 are always even.'] }),
        C('it is a weekend day', 'it is Saturday or Sunday', 'it is not a weekend day', 'it is neither Saturday nor Sunday', { fact: true, conv: true }),
        // story conditionals (no fixed truth value in the real world)
        C('it rains tomorrow', 'the picnic is cancelled', 'it does not rain tomorrow', 'the picnic is not cancelled'),
        C('you practice every day', 'you will improve', 'you do not practice every day', 'you will not improve'),
        C('the light is red', 'the cars stop', 'the light is not red', 'the cars do not stop'),
        C('Lena finishes her homework', 'she can play outside', 'Lena does not finish her homework', 'she cannot play outside'),
        C('the oven is hot', 'the bread will bake', 'the oven is not hot', 'the bread will not bake'),
        C('the bell rings', 'class is over', 'the bell does not ring', 'class is not over'),
        C('the team wins today', 'they go to the finals', 'the team does not win today', 'they do not go to the finals'),
        C('you study hard', 'you will pass the test', 'you do not study hard', 'you will not pass the test'),
        C('the alarm goes off', 'there is a fire', 'the alarm does not go off', 'there is no fire'),
        C('a plant gets no water', 'it wilts', 'a plant gets water', 'it does not wilt'),
        C('you heat the ice', 'it melts', 'you do not heat the ice', 'it does not melt'),
    ];
    const FACTUAL = CONDS.filter(c => c.fact);
    const WITH_ALL = CONDS.filter(c => c.all);

    const S = s => s.charAt(0).toUpperCase() + s.slice(1);
    const ifThen = (a, b) => `If ${a}, then ${b}.`;
    const FORMS = {
        converse: { make: c => ifThen(c.q, c.p), sym: 'q → p', how: 'swap the hypothesis and the conclusion' },
        inverse: { make: c => ifThen(c.np, c.nq), sym: '¬p → ¬q', how: 'negate both parts' },
        contrapositive: { make: c => ifThen(c.nq, c.np), sym: '¬q → ¬p', how: 'swap and negate both parts' },
    };
    const FORM_NAMES = ['Converse', 'Inverse', 'Contrapositive'];
    // Accepted spellings of a rewritten conditional: with/without the comma and final period, full or contracted negations.
    const contract = s => s.replace(/\bdoes not\b/g, "doesn't").replace(/\bdo not\b/g, "don't").replace(/\bis not\b/g, "isn't").replace(/\bare not\b/g, "aren't").replace(/\bwill not\b/g, "won't").replace(/\bcannot\b/g, "can't");
    const variants = s => {
        const out = new Set();
        for (const a of [s, contract(s)]) for (const b of [a, a.replace(', then', ' then')]) { out.add(b); out.add(b.replace(/\.$/, '')); }
        return [...out];
    };

    // Facts for "If fact1, then fact2" truth values (clauses, lower case).
    const TRUE = ['spiders have eight legs', 'the Sun is a star', 'a triangle has three sides', 'water freezes at 0 °C', 'a week has seven days', 'dolphins are mammals', 'penguins are birds', 'a year has twelve months', 'gold is a metal', 'the Moon orbits the Earth', '2 + 2 = 4', '10 is an even number', 'a square has four sides', 'frogs are amphibians', 'Paris is in France', 'a hexagon has six sides'];
    const FALSE = ['whales are fish', 'the Moon is made of cheese', 'a triangle has four sides', '2 + 2 = 5', 'spiders are insects', 'a week has eight days', 'the Sun orbits the Earth', 'penguins can fly', 'cats are reptiles', 'nine is an even number', 'ice is hotter than fire', 'the Earth is flat', 'dogs have six legs', 'Tokyo is in France', 'a cube has four faces', 'cows lay eggs'];
    const FACTS = [...TRUE.map(s => [s, true]), ...FALSE.map(s => [s, false])];

    // Promises: who, "If COND, RESULT."; past-tense outcomes [condDone, condNot, resultYes, resultNo].
    const PROMISES = [
        ['Dad', 'you clean your room', 'I will give you ice cream', 'Kim cleaned her room', 'Kim did not clean her room', 'she got ice cream', 'she did not get ice cream'],
        ['Mom', 'you finish your vegetables', 'you can have dessert', 'Leo finished his vegetables', 'Leo did not finish his vegetables', 'he got dessert', 'he did not get dessert'],
        ['The coach', 'you come to every practice', 'you will start in the game', 'Ana came to every practice', 'Ana missed a practice', 'she started in the game', 'she did not start in the game'],
        ['The teacher', 'you read ten books', 'you get a prize', 'Sam read ten books', 'Sam read only six books', 'he got a prize', 'he did not get a prize'],
        ['Grandma', 'it is sunny on Saturday', 'we will go to the beach', 'Saturday was sunny', 'Saturday was rainy', 'they went to the beach', 'they did not go to the beach'],
        ['Uncle Ray', 'you beat me at chess', 'I will buy you a milkshake', 'Noor beat him at chess', 'Noor lost at chess', 'she got a milkshake', 'she did not get a milkshake'],
        ['The librarian', 'you return the book on time', 'you pay no fine', 'Omar returned the book on time', 'Omar returned the book late', 'he paid no fine', 'he had to pay a fine'],
        ['Aunt Jo', 'you water the plants all week', 'you can pick the movie', 'Tess watered the plants all week', 'Tess forgot to water the plants', 'she picked the movie', 'she did not pick the movie'],
        ['Ms. Lee', 'you score above 90', 'you get an A', 'Raj scored 95', 'Raj scored 82', 'he got an A', 'he did not get an A'],
        ['The bus driver', 'you are at the stop by 7:30', 'you will catch the bus', 'Mia was at the stop by 7:30', 'Mia got to the stop at 7:40', 'she caught the bus', 'she missed the bus'],
    ];

    // Number conditions for L3.
    const NCOND = [
        { s: 'n is even', f: n => n % 2 === 0 }, { s: 'n is odd', f: n => n % 2 === 1 },
        { s: 'n &gt; 10', f: n => n > 10 }, { s: 'n &gt; 20', f: n => n > 20 }, { s: 'n &lt; 10', f: n => n < 10 }, { s: 'n &lt; 25', f: n => n < 25 },
        { s: 'n is a multiple of 3', f: n => n % 3 === 0 }, { s: 'n is a multiple of 5', f: n => n % 5 === 0 }, { s: 'n is a multiple of 4', f: n => n % 4 === 0 },
        { s: 'n ends in 0', f: n => n % 10 === 0 }, { s: 'n is a square number', f: n => Number.isInteger(Math.sqrt(n)) }, { s: 'n is a two-digit number', f: n => n >= 10 },
    ];

    const T = v => (v ? 'T' : 'F');
    const TF = v => (v ? 'True' : 'False');
    const tfAns = v => HW.choice2(TF(v), ['True', 'False']);
    const imp = (a, b) => !a || b;
    const ROWS = [[true, true], [true, false], [false, true], [false, false]];
    const EXPRS = [
        { s: 'p → q', f: (p, q) => imp(p, q) }, { s: 'q → p', f: (p, q) => imp(q, p) },
        { s: '¬p → ¬q', f: (p, q) => imp(!p, !q), cols: ['¬p', '¬q'] }, { s: '¬q → ¬p', f: (p, q) => imp(!q, !p), cols: ['¬q', '¬p'] },
        { s: 'p ↔ q', f: (p, q) => p === q }, { s: '¬p → q', f: (p, q) => imp(!p, q), cols: ['¬p'] }, { s: 'p → ¬q', f: (p, q) => imp(p, !q), cols: ['¬q'] }, { s: '¬p ∨ q', f: (p, q) => !p || q, cols: ['¬p'] },
        { s: 'q → ¬p', f: (p, q) => imp(q, !p), cols: ['¬p'] }, { s: '¬q → p', f: (p, q) => imp(!q, p), cols: ['¬q'] }, { s: 'p ↔ ¬q', f: (p, q) => p === !q, cols: ['¬q'] },
    ];
    const colVal = (name, p, q) => (name === '¬p' ? !p : name === '¬q' ? !q : name === 'p' ? p : q);
    const tableHTML = (cols, rows, hide) => `<table><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map((row, i) => '<tr>' + row.map((c, j) => `<td style="text-align:center">${hide && hide[0] === i && hide[1] === j ? '<b>?</b>' : c}</td>`).join('') + '</tr>').join('')}</table>`;

    // Symbolic forms over literals.
    const lit = (v, neg) => (neg ? '¬' : '') + v;
    const symForm = (a, na, b, nb, form) => form === 'converse' ? `${lit(b, nb)} → ${lit(a, na)}` : form === 'inverse' ? `${lit(a, !na)} → ${lit(b, !nb)}` : `${lit(b, !nb)} → ${lit(a, !na)}`;
    const EQUIV_TF = [
        ['The contrapositive of a conditional is always logically equivalent to the original.', true, 'p → q and ¬q → ¬p always have the same truth value.'],
        ['The converse of a true conditional is always true.', false, 'Swapping p and q can change the truth value — “if it is a mammal, then it is a dog” is false.'],
        ['The inverse of a conditional is always equivalent to the original.', false, 'The inverse (¬p → ¬q) is equivalent to the converse, not to the original.'],
        ['The converse and the inverse are logically equivalent to each other.', true, 'q → p and ¬p → ¬q are each other’s contrapositive, so they always match.'],
        ['p → q is false only when p is true and q is false.', true, 'That is the single F row of the conditional’s truth table.'],
        ['p → q is false when p is false and q is true.', false, 'A false hypothesis makes the conditional (vacuously) true.'],
        ['When p is false, p → q is true no matter what q is.', true, 'The promise was never tested, so it was never broken.'],
        ['A biconditional p ↔ q is true when p and q have the same truth value.', true, 'p ↔ q means both directions hold: TT and FF make it true.'],
        ['p ↔ q is true when p is true and q is false.', false, 'Different truth values make a biconditional false.'],
        ['“p if and only if q” means p → q and q → p.', true, 'A biconditional is both conditionals at once.'],
        ['In “If p, then q”, q is called the hypothesis.', false, 'q is the conclusion (the “then” part); p is the hypothesis.'],
        ['In “If p, then q”, p is called the hypothesis.', true, 'The “if” part is the hypothesis; the “then” part is the conclusion.'],
    ];

    HW.register({
        id: 'logic/conditionals',
        subject: 'Logic', icon: '➡️', title: 'If-Then Statements',
        page: 'logic/conditionals.html',
        color: '#c2255c',
        reminder: 'p → q is false only when p is TRUE and q is FALSE. Converse: q → p. Inverse: ¬p → ¬q. Contrapositive: ¬q → ¬p (always equivalent to the original).',
        practice: [
            {
                id: 'hyp-conc', name: 'Hypothesis and conclusion', level: 1,
                directions: 'Write the hypothesis (the “if” part) or the conclusion (the “then” part) of the conditional.',
                gen(rng) {
                    const c = rng.pick(CONDS);
                    const askHyp = rng.bool();
                    const clause = askHyp ? c.p : c.q;
                    return {
                        q: `“${ifThen(c.p, c.q)}” &nbsp;— What is the <b>${askHyp ? 'hypothesis' : 'conclusion'}</b>?`, topic: c.p,
                        ans: HW.text(clause, [clause, (askHyp ? 'if ' : 'then ') + clause, S(clause) + '.'], { wide: true }),
                        sol: askHyp ? 'The hypothesis is the condition that follows “If”.' : 'The conclusion is the result that follows “then”.',
                    };
                },
            },
            {
                id: 'cond-truth', name: 'Is the conditional true?', level: 1,
                directions: 'Decide the truth value of each part, then of the whole conditional. (Remember: only T → F is false.)',
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const [p, q] = rng.pick(ROWS);
                        return { q: `p is ${T(p)} and q is ${T(q)}. What is <b>p → q</b>?`, topic: 'sym', ans: tfAns(imp(p, q)), sol: imp(p, q) ? (p ? 'T → T is true.' : `A false hypothesis makes the conditional true (F → ${T(q)} = T).`) : 'T → F is the only false case.' };
                    }
                    const [a, av] = rng.pick(FACTS);
                    let b, bv;
                    do { [b, bv] = rng.pick(FACTS); } while (b === a);
                    const v = imp(av, bv);
                    return { q: `“${ifThen(a, b)}”`, topic: [a, b], ans: tfAns(v), sol: `Hypothesis ${T(av)}, conclusion ${T(bv)}: ${T(av)} → ${T(bv)} is ${T(v)}${!av ? ' (a false hypothesis makes it vacuously true)' : ''}.` };
                },
            },
            {
                id: 'promise', name: 'Was the promise broken?', level: 1,
                directions: 'A promise “If p, then q” is broken only when p happens and q does not. Was the promise broken?',
                gen(rng) {
                    const [who, cond, res, cDone, cNot, rYes, rNo] = rng.pick(PROMISES);
                    const didC = rng.bool(), gotR = rng.bool();
                    const broken = didC && !gotR;
                    return {
                        q: `${who} said: “If ${cond}, ${res}.” &nbsp;${didC ? cDone : cNot}, and ${gotR ? rYes : rNo}.`, topic: who,
                        ans: HW.choice2(broken ? 'Yes' : 'No', ['Yes', 'No']),
                        sol: broken ? 'The condition was met but the promised result did not happen: T → F is false.' : !didC ? 'The condition never happened, so the promise was never tested — it stands (F → anything is true).' : 'The condition was met and the result happened: T → T.',
                    };
                },
            },
            {
                id: 'truth-table', name: 'Complete the truth table', level: 2,
                directions: 'One cell is missing (?). What belongs there?',
                gen(rng) {
                    const e = rng.pick(EXPRS);
                    if (rng.bool(0.2)) {
                        const falseRows = ROWS.filter(([p, q]) => !e.f(p, q));
                        if (falseRows.length === 1) {
                            const [p, q] = falseRows[0];
                            return { q: `For which truth values is <b>${e.s}</b> FALSE?`, topic: e.s, ans: HW.mc(rng, `p = ${T(p)}, q = ${T(q)}`, ROWS.filter(r => r[0] !== p || r[1] !== q).map(([a, b]) => `p = ${T(a)}, q = ${T(b)}`), { inline: true }), sol: `A conditional is false only when its “if” part is true and its “then” part is false; for ${e.s} that is p = ${T(p)}, q = ${T(q)}.` };
                        }
                    }
                    const cols = ['p', 'q', ...(e.cols || []), e.s];
                    const rows = ROWS.map(([p, q]) => [T(p), T(q), ...(e.cols || []).map(c => T(colVal(c, p, q))), T(e.f(p, q))]);
                    const hideRow = rng.int(0, 3);
                    const [p, q] = ROWS[hideRow];
                    const v = e.f(p, q);
                    return {
                        q: `Truth table for <b>${e.s}</b>:${tableHTML(cols, rows, [hideRow, cols.length - 1])}Row ${hideRow + 1}: p = ${T(p)}, q = ${T(q)}.`,
                        ans: HW.choice2(T(v), ['T', 'F']),
                        sol: e.s === 'p ↔ q' ? `A biconditional is true exactly when p and q match: ${T(v)}.` : e.s === 'p ↔ ¬q' ? `¬q is ${T(!q)}; a biconditional is true exactly when both sides match: ${T(v)}.` : e.s === '¬p ∨ q' ? `¬p is ${T(!p)}; ${T(!p)} ∨ ${T(q)} = ${T(v)}.` : `The “if” part is ${T(colVal(e.s.split(' → ')[0], p, q))} and the “then” part is ${T(colVal(e.s.split(' → ')[1], p, q))}; a conditional is false only for T → F, so it is ${T(v)}.`,
                    };
                },
            },
            {
                id: 'name-form', name: 'Converse, inverse or contrapositive?', level: 2,
                directions: 'Compare the new statement with the original. Which related conditional is it?',
                gen(rng) {
                    const c = rng.pick(CONDS);
                    const form = rng.pick(Object.keys(FORMS));
                    return {
                        q: `Original: “${ifThen(c.p, c.q)}”<br>New: “${FORMS[form].make(c)}”`, topic: c.p,
                        ans: HW.mc(rng, S(form), FORM_NAMES, { keepOrder: true, inline: true }),
                        sol: `To get the new statement you ${FORMS[form].how}: ${FORMS[form].sym}, the ${form}.`,
                    };
                },
            },
            {
                id: 'write-form', name: 'Write the related conditional', level: 2,
                directions: 'Write the converse, inverse or contrapositive as a complete “If …, then …” sentence.',
                gen(rng) {
                    const c = rng.pick(CONDS);
                    const form = rng.pick(Object.keys(FORMS));
                    const ans = FORMS[form].make(c);
                    return { q: `Write the <b>${form}</b> of: “${ifThen(c.p, c.q)}”`, topic: c.p, ans: HW.rewrite(ans, variants(ans)), sol: `${S(form)} (${FORMS[form].sym}): ${FORMS[form].how}.` };
                },
            },
            {
                id: 'symbolic', name: 'Symbols and equivalence', level: 2,
                directions: 'Choose the correct answer.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const [tf, v, why] = rng.pick(EQUIV_TF);
                        return { q: tf, topic: tf, ans: tfAns(v), sol: why };
                    }
                    const [a, b] = rng.pick([['p', 'q'], ['q', 'r'], ['r', 's'], ['a', 'b']]);
                    const na = rng.bool(0.3), nb = rng.bool(0.3);
                    const orig = `${lit(a, na)} → ${lit(b, nb)}`;
                    const form = rng.pick(Object.keys(FORMS));
                    const all = Object.keys(FORMS).map(f => symForm(a, na, b, nb, f));
                    if (t === 1) return { q: `What is the <b>${form}</b> of ${orig}?`, topic: orig, ans: HW.mc(rng, symForm(a, na, b, nb, form), all.filter(x => x !== symForm(a, na, b, nb, form)), { inline: true }), sol: `${S(form)}: ${FORMS[form].how} (¬¬x is just x).` };
                    return { q: `Compared with ${orig}, what is <b>${symForm(a, na, b, nb, form)}</b>?`, topic: orig, ans: HW.mc(rng, S(form), FORM_NAMES, { keepOrder: true, inline: true }), sol: `To get it from the original you ${FORMS[form].how}, so it is the ${form}.` };
                },
            },
            {
                id: 'biconditional', name: 'If and only if', level: 2,
                directions: 'A biconditional p ↔ q is true when p and q have the same truth value (both directions hold).',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const [p, q] = rng.pick(ROWS);
                        return { q: `p is ${T(p)} and q is ${T(q)}. What is <b>p ↔ q</b>?`, topic: 'sym', ans: tfAns(p === q), sol: p === q ? 'Same truth values, so the biconditional is true.' : 'Different truth values, so the biconditional is false.' };
                    }
                    if (t === 1) {
                        const n = rng.int(1, 40);
                        let a = rng.pick(NCOND), b = rng.pick(NCOND);
                        if (a === b) return this.gen(rng);
                        const av = a.f(n), bv = b.f(n);
                        return { q: `n = ${n}. Is “<b>${a.s} ↔ ${b.s}</b>” true for this n?`, topic: 'num', ans: tfAns(av === bv), sol: `“${a.s}” is ${T(av)} and “${b.s}” is ${T(bv)}; ${av === bv ? 'they match, so the biconditional is true' : 'they differ, so the biconditional is false'}.` };
                    }
                    const BI = [
                        ['A number is even if and only if it is divisible by 2.', true, 'Both directions hold.'], ['A shape is a square if and only if it has four sides.', false, 'A rectangle has four sides but is not a square, so “four sides → square” fails.'],
                        ['A number is a multiple of 10 if and only if it ends in 0.', true, 'Both directions hold.'], ['An animal is a bird if and only if it can fly.', false, 'Bats fly but are not birds, and penguins are birds that cannot fly.'],
                        ['A polygon is a triangle if and only if it has exactly three sides.', true, 'Both directions hold.'], ['A whole number is odd if and only if it is not even.', true, 'Both directions hold.'],
                        ['An animal is a dog if and only if it is a mammal.', false, 'Cats are mammals that are not dogs, so “mammal → dog” fails.'], ['A number is divisible by 5 if and only if it ends in 5.', false, '10 is divisible by 5 but ends in 0.'],
                        ['A year is a leap year if and only if it has 366 days.', true, 'Both directions hold.'], ['A triangle is equilateral if and only if it has three equal sides.', true, 'Both directions hold.'],
                        ['A number is greater than 10 if and only if it is greater than 5.', false, '7 is greater than 5 but not greater than 10.'], ['You are in Japan if and only if you are in Tokyo.', false, 'Osaka is in Japan, so “in Japan → in Tokyo” fails.'],
                        ['A shape is a cube if and only if it has six faces.', false, 'A shoebox has six faces but is not a cube.'], ['A number ends in 0 if and only if it is divisible by 10.', true, 'Both directions hold.'],
                    ];
                    const [s, v, why] = rng.pick(BI);
                    return { q: `Is this a true biconditional? “${s}”`, topic: s, ans: tfAns(v), sol: v ? `${why} p → q and q → p are both true.` : `${why} One direction fails, so the biconditional is false.` };
                },
            },
            {
                id: 'all-to-if', name: 'Rewrite “All …” as if-then', level: 2,
                directions: 'Which if-then statement means the same as the sentence?',
                gen(rng) {
                    const c = rng.pick(WITH_ALL);
                    const s = rng.pick(c.all);
                    return { q: `“${s}”`, topic: c.p, ans: HW.mc(rng, ifThen(c.p, c.q), [FORMS.converse.make(c), FORMS.inverse.make(c)]), sol: `“All A are B” means: if something is an A, then it is a B. The other choices are the converse and the inverse, which say something different.` };
                },
            },
            {
                id: 'counter-n', name: 'Find the value that breaks it', level: 3,
                directions: 'A conditional about n is false for a value only when the “if” part is true and the “then” part is false for that value.',
                gen(rng) {
                    let a = rng.pick(NCOND), b = rng.pick(NCOND);
                    if (a === b) return this.gen(rng);
                    const nums = Array.from({ length: 40 }, (_, i) => i + 1);
                    const breakers = nums.filter(n => a.f(n) && !b.f(n)), keepers = nums.filter(n => !(a.f(n) && !b.f(n)));
                    if (breakers.length < 1 || keepers.length < 3) return this.gen(rng);
                    const bad = rng.pick(breakers), good = rng.sample(keepers, 3);
                    const sent = `If ${a.s}, then ${b.s}.`;
                    if (rng.bool(0.35)) {
                        const n = rng.bool() ? bad : rng.pick(good);
                        const v = imp(a.f(n), b.f(n));
                        return { q: `“<b>${sent}</b>” Is it true for n = ${n}?`, topic: sent, ans: tfAns(v), sol: `For n = ${n}: “${a.s}” is ${T(a.f(n))}, “${b.s}” is ${T(b.f(n))}; ${T(a.f(n))} → ${T(b.f(n))} = ${T(v)}.` };
                    }
                    return { q: `“<b>${sent}</b>” Which value of n makes this conditional FALSE?`, topic: sent, ans: HW.mc(rng, String(bad), good.map(String), { inline: true }), sol: `n = ${bad}: “${a.s}” is true but “${b.s}” is false — T → F. The other values do not make the “if” part true and the “then” part false.` };
                },
            },
            {
                id: 'forms-truth', name: 'Is the related statement true?', level: 3,
                directions: 'The original conditional is TRUE in the real world. Decide whether the related statement is true or false.',
                gen(rng) {
                    const c = rng.pick(FACTUAL);
                    const form = rng.pick(Object.keys(FORMS));
                    const v = form === 'contrapositive' ? true : c.conv;
                    const stmt = FORMS[form].make(c);
                    return {
                        q: `Original (true): “${ifThen(c.p, c.q)}”<br>${S(form)}: “${stmt}”`, topic: c.p,
                        ans: tfAns(v),
                        sol: form === 'contrapositive' ? 'The contrapositive is always equivalent to the original, so it is true too.' : v ? `Here both directions really hold, so the ${form} happens to be true as well.` : `The ${form} is not equivalent to the original: ${c.cx}.`,
                    };
                },
            },
            {
                id: 'write-own', name: 'Write your own', level: 3,
                directions: 'Write complete “If …, then …” sentences.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    const c = rng.pick(FACTUAL);
                    if (t === 0) {
                        const TOPICS = {
                            animals: C('an animal is a dog', 'it is a mammal', 'an animal is not a dog', 'it is not a mammal'), numbers: C('a number ends in 0', 'it is even', 'a number does not end in 0', 'it is not even'),
                            shapes: C('a shape is a square', 'it has four sides', 'a shape is not a square', 'it does not have four sides'), 'the weather': C('it is snowing', 'it is cold outside', 'it is not snowing', 'it is not cold outside'),
                            sports: C('a team scores more goals than the other team', 'it wins the match', 'a team does not score more goals than the other team', 'it does not win the match'), food: C('a fruit is a lemon', 'it tastes sour', 'a fruit is not a lemon', 'it does not taste sour'),
                            school: C('today is a school day', 'the library is open', 'today is not a school day', 'the library is not open'), music: C('an instrument is a violin', 'it has strings', 'an instrument is not a violin', 'it does not have strings'),
                        };
                        const topic = rng.pick(Object.keys(TOPICS)), x = TOPICS[topic];
                        return { q: `Write a TRUE conditional about <b>${topic}</b>. Then write its <b>contrapositive</b>.`, topic, ans: HW.open(`${ifThen(x.p, x.q)} Contrapositive: ${FORMS.contrapositive.make(x)}`, ['Both are “If …, then …” sentences', 'The original is true', 'The contrapositive swaps AND negates both parts'], { lines: 3 }) };
                    }
                    if (t === 1) {
                        const d = rng.pick(FACTUAL.filter(x => !x.conv));
                        return { q: `Write a true conditional whose <b>converse is false</b>. Write the converse and give one counterexample that shows it is false.`, topic: 'conv-' + d.p, ans: HW.open(`${ifThen(d.p, d.q)} Converse: ${FORMS.converse.make(d)} — false, because ${d.cx}.`, ['Original is true', 'Converse swaps the two parts', 'Counterexample fits the converse’s “if” part but not its “then” part'], { lines: 4 }) };
                    }
                    const [who, cond, res] = rng.pick(PROMISES);
                    return { q: `${who} promises: “If ${cond}, ${res}.” Describe the ONE situation that would break this promise, and explain why the other situations do not break it.`, topic: who, ans: HW.open(`It is broken only when “${cond}” happens but “${res}” does not. If the condition never happens, the promise was never tested, so it is not broken, whatever else happens.`, ['Names the T → F case', 'Explains that a false “if” part cannot break a promise'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['hyp-conc', 6], ['cond-truth', 5], ['promise', 4], ['truth-table', 4], ['name-form', 6], ['write-form', 6], ['symbolic', 3], ['biconditional', 4], ['all-to-if', 2], ['counter-n', 4], ['forms-truth', 3], ['write-own', 3]],
    });
})();
