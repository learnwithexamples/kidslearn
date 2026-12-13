/* Homework: Statements & Truth Values — logic/statements-truth.html
   Statements vs non-statements, truth values, negation (¬p), open vs closed statements, p/q/r variables. */
(function () {
    'use strict';

    // ── Facts with a definite truth value ────────────────────────────────
    const TRUE = ['A triangle has three sides.', 'Spiders have eight legs.', 'The Sun is a star.', 'Water freezes at 0 °C.', 'There are seven days in a week.', 'A square has four equal sides.', 'Dolphins are mammals.', 'The Pacific is the largest ocean on Earth.', 'Ice is frozen water.', 'Bats can fly.', 'A year has twelve months.', 'Penguins are birds.', 'The Earth orbits the Sun.', 'Plants need light to grow.', 'An hour has sixty minutes.', 'Frogs are amphibians.', 'Gold is a metal.', 'A hexagon has six sides.', 'The Moon orbits the Earth.', 'Humans have two lungs.', 'Snakes are reptiles.', 'Paris is the capital of France.', 'Tokyo is in Japan.', 'A decade is ten years.', 'Whales breathe air.', 'Ten is an even number.', 'Twenty-five is a square number.', 'Sound travels slower than light.', 'Honey is made by bees.', 'A right angle measures 90 degrees.', 'The heart pumps blood.', 'Mars is a planet.', 'Antarctica is covered in ice.', 'A cube has six faces.', 'Seven is a prime number.', 'A kilometer is longer than a meter.'];
    const FALSE = ['A triangle has four sides.', 'Whales are fish.', 'The Moon is made of cheese.', 'Spiders are insects.', 'A week has eight days.', 'The Sun orbits the Earth.', 'Goldfish live on land.', 'Penguins can fly.', 'A square has three sides.', 'Water boils at 50 °C.', 'A year has ten months.', 'Cats are reptiles.', 'Nine is an even number.', 'A pentagon has four sides.', 'Birds have fur.', 'Ice is hotter than boiling water.', 'Twelve is a prime number.', 'The Earth is flat.', 'Dogs have six legs.', 'A minute has one hundred seconds.', 'Frogs are mammals.', 'Sharks are mammals.', 'Carrots grow on trees.', 'Snow is hot.', 'The Earth has three moons.', 'A century is fifty years.', 'Bananas are blue when ripe.', 'Elephants are smaller than mice.', 'A circle has four corners.', 'Jupiter is the smallest planet.', 'Fifteen is a multiple of four.', 'Rome is the capital of Spain.', 'Cows lay eggs.', 'Rain falls upward.', 'A cube has four faces.', 'The letter B is a vowel.'];
    const FACTS = [...TRUE.map(s => [s, true]), ...FALSE.map(s => [s, false])];

    // Sentences that are not statements, with the reason.
    const WHY = { command: 'It is a command', question: 'It is a question', exclamation: 'It is an exclamation', vague: 'It is an opinion or too vague to judge' };
    const NON = [
        ['Close the door!', 'command'], ['Please pass the salt.', 'command'], ['Sit down.', 'command'], ['Turn off the lights.', 'command'], ['Finish your homework before dinner.', 'command'], ["Don't run in the hallway.", 'command'], ['Open your books to page 10.', 'command'], ['Feed the dog.', 'command'], ['Clean your room.', 'command'], ['Write your name at the top.', 'command'], ['Hand in your papers.', 'command'], ['Line up by the door.', 'command'],
        ['Is it raining?', 'question'], ['What time is it?', 'question'], ['Where did you put my keys?', 'question'], ['Did you finish the puzzle?', 'question'], ['How many legs does a spider have?', 'question'], ['Who won the game?', 'question'], ['Can you swim?', 'question'], ['Why is the sky blue?', 'question'], ['Are we there yet?', 'question'], ['Which way is the library?', 'question'], ['When does the movie start?', 'question'], ['Do you like apples?', 'question'],
        ["Wow, that's amazing!", 'exclamation'], ['Ouch!', 'exclamation'], ['Hooray, we won!', 'exclamation'], ['Oh no!', 'exclamation'], ['What a beautiful day!', 'exclamation'], ['Yuck!', 'exclamation'], ['Happy birthday!', 'exclamation'], ['Good luck!', 'exclamation'], ['Yikes!', 'exclamation'], ['Welcome home!', 'exclamation'], ['Awesome!', 'exclamation'], ['Congratulations!', 'exclamation'],
        ['She is tall.', 'vague'], ['This soup is delicious.', 'vague'], ['That movie was boring.', 'vague'], ['He is nice.', 'vague'], ['Math is fun.', 'vague'], ['Blue is the best color.', 'vague'], ['That house is big.', 'vague'], ['Soccer is better than tennis.', 'vague'], ['This book is interesting.', 'vague'], ['The painting is beautiful.', 'vague'], ['That puppy is cute.', 'vague'], ['The test was easy.', 'vague'],
    ];

    // ── Sentences and their negations ────────────────────────────────────
    const ANIMATE = ['The cat', 'The dog', 'My sister', 'Our teacher', 'Grandpa', 'The baby', 'Leo', 'Maya', 'The parrot', 'My cousin'];
    const ANIMATE_IS = ['sleeping', 'late', 'here', 'hungry', 'ready', 'outside', 'quiet', 'happy', 'awake', 'reading'];
    const THINGS = ['The bus', 'The library', 'The train', 'The store', 'The door', 'The window', 'The box', 'The pool'];
    const THINGS_IS = ['open', 'late', 'here', 'red', 'broken', 'empty', 'full', 'closed', 'ready', 'new'];
    const PLURAL = ['The children', 'My friends', 'The ducks', 'The books', 'The lights', 'The twins', 'The players', 'The cookies'];
    const PLURAL_ARE = ['here', 'ready', 'outside', 'late', 'gone', 'quiet', 'wet', 'blue'];
    const CAN = [['Birds', 'fly'], ['Fish', 'climb trees'], ['Dogs', 'swim'], ['Cats', 'see in the dark'], ['Penguins', 'fly'], ['Frogs', 'jump'], ['Elephants', 'jump'], ['Snakes', 'hear'], ['Horses', 'sleep standing up'], ['Robots', 'feel pain']];
    const WILL = ['It will rain tomorrow.', 'The game will start at noon.', 'Sam will win the race.', 'School will close early today.', 'The bus will be late.', 'The team will practice on Friday.', 'Nora will bring the cake.', 'The shop will open on Sunday.'];
    const ALL = [['birds', 'can fly', 'cannot fly'], ['dogs', 'like water', 'do not like water'], ['students', 'ride the bus', 'do not ride the bus'], ['flowers', 'are red', 'are not red'], ['cats', 'have tails', 'do not have tails'], ['planets', 'have moons', 'do not have moons'], ['fish', 'live in the ocean', 'do not live in the ocean'], ['squares', 'are rectangles', 'are not rectangles'], ['even numbers', 'end in 0', 'do not end in 0'], ['books', 'have pictures', 'do not have pictures'], ['trees', 'lose their leaves in fall', 'do not lose their leaves in fall'], ['frogs', 'can jump', 'cannot jump'], ['cars', 'are blue', 'are not blue'], ['insects', 'have six legs', 'do not have six legs'], ['teachers', 'like coffee', 'do not like coffee'], ['apples', 'are sweet', 'are not sweet'], ['bikes', 'have two wheels', 'do not have two wheels'], ['rivers', 'flow to the sea', 'do not flow to the sea'], ['babies', 'cry at night', 'do not cry at night'], ['stars', 'are yellow', 'are not yellow'], ['mammals', 'live on land', 'do not live on land'], ['triangles', 'have a right angle', 'do not have a right angle']];
    const S = s => HW.cap(s);
    const noDot = s => s.replace(/\.$/, '');
    const withAndWithout = list => list.flatMap(s => [s, noDot(s)]);

    /** A simple sentence and its negation(s): { s, neg (display), accept[] }. */
    function negationPair(rng) {
        switch (rng.int(0, 6)) {
            case 0: { const a = rng.pick(ANIMATE), b = rng.pick(ANIMATE_IS); return { s: `${a} is ${b}.`, neg: `${a} is not ${b}.`, accept: [`${a} is not ${b}.`, `${a} isn't ${b}.`, `${a} is not ${b}`, `${a} isn't ${b}`] }; }
            case 1: { const a = rng.pick(THINGS), b = rng.pick(THINGS_IS); return { s: `${a} is ${b}.`, neg: `${a} is not ${b}.`, accept: [`${a} is not ${b}.`, `${a} isn't ${b}.`, `${a} is not ${b}`, `${a} isn't ${b}`] }; }
            case 2: { const a = rng.pick(PLURAL), b = rng.pick(PLURAL_ARE); return { s: `${a} are ${b}.`, neg: `${a} are not ${b}.`, accept: [`${a} are not ${b}.`, `${a} aren't ${b}.`, `${a} are not ${b}`, `${a} aren't ${b}`] }; }
            case 3: { const [a, b] = rng.pick(CAN); return { s: `${a} can ${b}.`, neg: `${a} cannot ${b}.`, accept: [`${a} cannot ${b}.`, `${a} can't ${b}.`, `${a} can not ${b}.`, `${a} cannot ${b}`, `${a} can't ${b}`, `${a} can not ${b}`] }; }
            case 4: { const s = rng.pick(WILL); const n = s.replace(' will ', ' will not '); return { s, neg: n, accept: [n, s.replace(' will ', " won't "), noDot(n), noDot(s.replace(' will ', " won't "))] }; }
            case 5: {
                const n = rng.int(2, 40);
                const kind = rng.pick(['even', 'odd', 'prime']);
                const noun = kind === 'prime' ? 'prime number' : `${kind} number`;
                return { s: `${n} is ${HW.an(noun)} ${noun}.`, neg: `${n} is not ${HW.an(noun)} ${noun}.`, accept: withAndWithout([`${n} is not ${HW.an(noun)} ${noun}.`, `${n} isn't ${HW.an(noun)} ${noun}.`]) };
            }
            default: {
                const [x, y, ny] = rng.pick(ALL);
                return { s: `All ${x} ${y}.`, neg: `Not all ${x} ${y}.`, quant: true, accept: withAndWithout([`Not all ${x} ${y}.`, `Some ${x} ${ny}.`, `Not every one of the ${x} ${y}.`, `It is not true that all ${x} ${y}.`, `It is false that all ${x} ${y}.`]) };
            }
        }
    }

    const VARS = ['x', 'y', 'n', 'k', 'm', 'a'];
    const TRUTH = v => (v ? 'True' : 'False');
    const tfAns = v => HW.choice2(TRUTH(v), ['True', 'False']);

    HW.register({
        id: 'logic/statements-truth',
        subject: 'Logic', icon: '🔤', title: 'Statements & Truth Values',
        page: 'logic/statements-truth.html',
        color: '#0b7285',
        reminder: 'A statement is a sentence that is definitely true or definitely false — not both, not neither. Its negation (¬p, “not p”) flips the truth value.',
        practice: [
            {
                id: 'is-statement', name: 'Statement or not?', level: 1,
                directions: 'Is the sentence a logical statement (something that is definitely true or definitely false)?',
                gen(rng) {
                    if (rng.bool(0.55)) {
                        if (rng.bool(0.3)) {
                            const a = rng.int(2, 30), b = rng.int(2, 30), c = a + b + (rng.bool() ? 0 : rng.pick([-2, -1, 1, 2]));
                            return { q: `“${a} + ${b} = ${c}”`, topic: 'equation', ans: HW.choice2('Yes', ['Yes', 'No']), sol: `It is ${a + b === c ? 'true' : 'false'} (${a} + ${b} = ${a + b}), so it has a truth value and it is a statement.` };
                        }
                        const [s, v] = rng.pick(FACTS);
                        return { q: `“${s}”`, topic: s, ans: HW.choice2('Yes', ['Yes', 'No']), sol: `It is definitely ${v ? 'true' : 'false'}, so it is a statement.` };
                    }
                    const [s, k] = rng.pick(NON);
                    return { q: `“${s}”`, topic: s, ans: HW.choice2('No', ['Yes', 'No']), sol: `${WHY[k]}; it cannot be judged true or false.` };
                },
            },
            {
                id: 'truth-value', name: 'True or false?', level: 1,
                directions: 'Give the truth value of each statement.',
                gen(rng) {
                    if (rng.bool(0.35)) {
                        const op = rng.pick(['+', '−', '×']);
                        const a = op === '×' ? rng.int(2, 12) : rng.int(5, 60), b = op === '×' ? rng.int(2, 12) : rng.int(2, 40);
                        const real = op === '+' ? a + b : op === '−' ? a - b : a * b;
                        const v = rng.bool();
                        const shown = v ? real : real + rng.pick([-3, -2, -1, 1, 2, 3]);
                        return { q: `“${a} ${op} ${b} = ${shown}”`, topic: 'arith', ans: tfAns(v), sol: `${a} ${op} ${b} = ${real}, so the statement is ${TRUTH(v).toLowerCase()}.` };
                    }
                    const [s, v] = rng.pick(FACTS);
                    return { q: `“${s}”`, topic: s, ans: tfAns(v), sol: v ? 'This matches the facts, so its truth value is T.' : 'This does not match the facts, so its truth value is F.' };
                },
            },
            {
                id: 'why-not', name: 'Why is it not a statement?', level: 1,
                directions: 'Each sentence is NOT a logical statement. Choose the reason.',
                gen(rng) {
                    const [s, k] = rng.pick(NON);
                    return { q: `“${s}”`, topic: s, ans: HW.mc(rng, WHY[k], Object.values(WHY).filter(w => w !== WHY[k]), { keepOrder: false }), sol: k === 'vague' ? 'People would disagree or need more context, so it has no definite truth value.' : `${HW.cap(HW.an(k))} ${k} does not claim anything that could be true or false.` };
                },
            },
            {
                id: 'negate-tv', name: 'Truth value of the negation', level: 2,
                directions: 'Remember: ¬p is true exactly when p is false.',
                gen(rng) {
                    const t = rng.int(0, 5);
                    if (t <= 3) {
                        const [s, v] = rng.pick(FACTS);
                        const letter = rng.pick(['p', 'q', 'r']);
                        return { q: `Let ${letter} = “${s}” What is the truth value of ¬${letter}?`, topic: s, ans: tfAns(!v), sol: `${letter} is ${TRUTH(v).toLowerCase()}, so ¬${letter} (“not ${letter}”) is ${TRUTH(!v).toLowerCase()}.` };
                    }
                    const letter = rng.pick(['p', 'q', 'r']);
                    if (t === 4) {
                        const v = rng.bool();
                        return { q: `If ¬${letter} is ${TRUTH(v).toUpperCase()}, what is ${letter}?`, topic: 'sym', ans: tfAns(!v), sol: `Negation flips the value, so ${letter} must be ${TRUTH(!v).toLowerCase()}.` };
                    }
                    const v = rng.bool();
                    return { q: `If ${letter} is ${TRUTH(v).toUpperCase()}, what is ¬¬${letter} (not not ${letter})?`, topic: 'sym', ans: tfAns(v), sol: `Flipping twice gets back to the start: ¬${letter} is ${TRUTH(!v).toLowerCase()}, so ¬¬${letter} is ${TRUTH(v).toLowerCase()}.` };
                },
            },
            {
                id: 'write-negation', name: 'Write the negation', level: 2,
                directions: 'Write the negation of the statement as a complete sentence.',
                gen(rng) {
                    const p = negationPair(rng);
                    return { q: `<i>${p.s}</i>`, ans: HW.rewrite(p.neg, p.accept), sol: p.quant ? 'The opposite of “all” is “not all” (some do not) — “none” would be too strong.' : 'Adding “not” flips the truth value.' };
                },
            },
            {
                id: 'negate-all', name: 'Negating “all”, “some” and “no”', level: 2,
                directions: 'Choose the correct negation. (The negation must be true exactly when the original is false.)',
                gen(rng) {
                    const [x, y, ny] = rng.pick(ALL);
                    const kind = rng.int(0, 2);
                    const all = `All ${x} ${y}.`, notAll = `Not all ${x} ${y}.`, some = `Some ${x} ${y}.`, someNot = `Some ${x} ${ny}.`, none = `No ${x} ${y}.`;
                    if (kind === 0) return { q: `“${all}”`, topic: x, ans: HW.mc(rng, S(someNot), [none, some]), sol: `If it is false that all ${x} ${y}, then at least some ${x} ${ny}; “no ${x}” would be too strong.` };
                    if (kind === 1) return { q: `“${some}”`, topic: x, ans: HW.mc(rng, none, [someNot, all, notAll]), sol: `“Some ${x} ${y}” is false only when not even one does — “no ${x} ${y}.”` };
                    return { q: `“${none}”`, topic: x, ans: HW.mc(rng, some, [all, someNot, notAll]), sol: `“No ${x} ${y}” is false as soon as at least one does — “some ${x} ${y}.”` };
                },
            },
            {
                id: 'open-closed', name: 'Open or closed?', level: 2,
                directions: 'A closed statement has a fixed truth value. An open statement contains a variable, so its truth value depends on the variable.',
                gen(rng) {
                    const v = rng.pick(VARS);
                    if (rng.bool()) {
                        const a = rng.int(2, 20), b = rng.int(2, 20);
                        const forms = [`${v} + ${a} = ${a + b}`, `${v} − ${a} = ${b}`, `${a}${v} = ${a * b}`, `${v} > ${a}`, `${v} is an even number.`, `${v} is a prime number.`, `${v} + ${v} = ${2 * a}`];
                        return { q: `“${rng.pick(forms)}”`, topic: 'open', ans: HW.choice2('Open', ['Open', 'Closed']), sol: `It contains the variable ${v}; it is true for some values and false for others.` };
                    }
                    const a = rng.int(2, 20), b = rng.int(2, 20), off = rng.bool() ? 0 : rng.pick([-1, 1, 2]);
                    const forms = [`${a} + ${b} = ${a + b + off}`, `${a} × ${b} = ${a * b + off}`, `${a + b} − ${a} = ${b + off}`, `${a} > ${b}`, `${a} is an even number.`];
                    const fact = rng.pick(FACTS)[0];
                    return { q: `“${rng.bool(0.3) ? fact : rng.pick(forms)}”`, topic: 'closed', ans: HW.choice2('Closed', ['Open', 'Closed']), sol: 'There is no variable, so it is definitely true or definitely false.' };
                },
            },
            {
                id: 'make-closed', name: 'Substitute a value', level: 2,
                directions: 'Replace the variable with the given value, or find the value that makes the open statement true.',
                gen(rng) {
                    const v = rng.pick(VARS);
                    const a = rng.int(2, 15), b = rng.int(2, 15);
                    const t = rng.int(0, 3);
                    if (t === 0) {
                        const sol = b, tryV = rng.bool() ? b : b + rng.pick([-2, -1, 1, 2, 3]);
                        return { q: `“${v} + ${a} = ${a + b}”. Is it true when ${v} = ${tryV}?`, topic: 'sub', ans: tfAns(tryV === sol), sol: `${tryV} + ${a} = ${tryV + a}, which ${tryV === sol ? 'equals' : 'is not'} ${a + b}.` };
                    }
                    if (t === 1) {
                        const tryV = rng.bool() ? b : b + rng.pick([-2, -1, 1, 2]);
                        return { q: `“${a}${v} = ${a * b}”. Is it true when ${v} = ${tryV}?`, topic: 'sub', ans: tfAns(tryV === b), sol: `${a} × ${tryV} = ${a * tryV}, which ${tryV === b ? 'equals' : 'is not'} ${a * b}.` };
                    }
                    if (t === 2) {
                        const tryV = rng.int(1, 30), lim = rng.int(5, 25);
                        if (tryV === lim) return this.gen(rng);
                        const gt = rng.bool();
                        const truth = gt ? tryV > lim : tryV < lim;
                        return { q: `“${v} ${gt ? '>' : '<'} ${lim}”. Is it true when ${v} = ${tryV}?`, topic: 'sub', ans: tfAns(truth), sol: `${tryV} is ${tryV > lim ? 'greater' : 'less'} than ${lim}, so the closed statement is ${TRUTH(truth).toLowerCase()}.` };
                    }
                    const form = rng.pick([[`${v} + ${a} = ${a + b}`, b], [`${v} − ${a} = ${b}`, a + b], [`${a}${v} = ${a * b}`, b], [`${v} ÷ ${a} = ${b}`, a * b]]);
                    return { q: `For which value of ${v} is “${form[0]}” true?`, topic: 'solve', ans: HW.text(`${v} = ${form[1]}`, [`${v} = ${form[1]}`, String(form[1])]), sol: `Substitute ${v} = ${form[1]}: the two sides are equal, so the statement becomes true (closed and true).` };
                },
            },
            {
                id: 'symbols', name: 'Working with p and q', level: 3,
                directions: 'Use the given statements to decide which expression is true.',
                gen(rng) {
                    const [p, pv] = rng.pick(FACTS);
                    let q, qv;
                    do { [q, qv] = rng.pick(FACTS); } while (q === p);
                    // Exactly one of the three choices is true: the true member of one pair, the false members of both.
                    const which = rng.bool();   // true: the true one comes from the p pair
                    const pTrue = pv ? 'p' : '¬p', pFalse = pv ? '¬p' : 'p', qTrue = qv ? 'q' : '¬q', qFalse = qv ? '¬q' : 'q';
                    const correct = which ? pTrue : qTrue;
                    return {
                        q: `Let p = “${p}” and q = “${q}” Which expression is TRUE?`, topic: [p, q],
                        ans: HW.mc(rng, correct, [pFalse, qFalse], { inline: true }),
                        sol: `p is ${TRUTH(pv).toLowerCase()} and q is ${TRUTH(qv).toLowerCase()}, so ${pTrue} and ${qTrue} are true; only ${correct} appears in the choices.`,
                    };
                },
            },
            {
                id: 'count-true', name: 'How many are true?', level: 3,
                directions: 'Use the given truth values. Count how many of the listed expressions are true.',
                gen(rng) {
                    const vals = { p: rng.bool(), q: rng.bool(), r: rng.bool() };
                    const pool = ['p', '¬p', '¬¬p', 'q', '¬q', '¬¬q', 'r', '¬r'];
                    const exprs = rng.sample(pool, 3);
                    const val = e => { const letter = e.replace(/¬/g, ''); const flips = (e.match(/¬/g) || []).length; return flips % 2 ? !vals[letter] : vals[letter]; };
                    const n = exprs.filter(val).length;
                    return {
                        q: `p is ${TRUTH(vals.p).toUpperCase()}, q is ${TRUTH(vals.q).toUpperCase()}, r is ${TRUTH(vals.r).toUpperCase()}. How many of these are true? &nbsp; ${exprs.join(', &nbsp;')}`,
                        ans: HW.text(String(n), [String(n), ['zero', 'one', 'two', 'three'][n]]),
                        sol: exprs.map(e => `${e} is ${TRUTH(val(e))[0]}`).join(', ') + `: ${n} true.`,
                    };
                },
            },
            {
                id: 'write-own', name: 'Write your own', level: 3,
                directions: 'Write your answer in complete sentences.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const SAMPLES = { animals: ['Spiders have eight legs.', 'Cows lay eggs.'], numbers: ['Ten is an even number.', 'Nine is an even number.'], 'the weather': ['Snow is cold.', 'Rain falls upward.'], sports: ['A soccer team has eleven players on the field.', 'A basketball is shaped like a cube.'], 'your school': ['Our school has a library.', 'Our school has no teachers.'], food: ['Honey is made by bees.', 'Carrots grow on trees.'], planets: ['Mars is a planet.', 'The Earth has three moons.'], shapes: ['A triangle has three sides.', 'A square has three sides.'], music: ['A piano has black and white keys.', 'A drum is a string instrument.'], 'the ocean': ['The Pacific is the largest ocean.', 'Whales are fish.'] };
                        const topic = rng.pick(Object.keys(SAMPLES));
                        const [tt, ff] = SAMPLES[topic];
                        return { q: `Write one TRUE statement and one FALSE statement about <b>${topic}</b>. Label each T or F.`, topic, ans: HW.open(`T: ${tt} &nbsp; F: ${ff}`, ['Both sentences can be judged true or false', 'One is labeled T and really is true', 'One is labeled F and really is false'], { lines: 3 }) };
                    }
                    if (t === 1) {
                        const kind = rng.pick(['question', 'command', 'exclamation']);
                        const ex = { question: 'Where is my hat? — It asks something instead of claiming something.', command: 'Put on your shoes. — It tells someone to do something; it is not true or false.', exclamation: 'What a goal! — It shows a feeling, not a claim that could be true or false.' }[kind];
                        return { q: `Write a sentence that is NOT a logical statement because it is ${HW.an(kind)} <b>${kind}</b>. Then explain in one sentence why it has no truth value.`, topic: kind, ans: HW.open(ex, [`Is ${HW.an(kind)} ${kind}`, 'Explains that it cannot be true or false'], { lines: 3 }) };
                    }
                    const v = rng.pick(VARS), k = rng.int(3, 20);
                    return { q: `Write an <b>open statement</b> that uses the variable <b>${v}</b>. Then give one value of ${v} that makes it true and one that makes it false.`, topic: 'open-own', ans: HW.open(`${v} + 2 = ${k + 2}. True when ${v} = ${k}; false when ${v} = ${k + 1}.`, ['Contains the variable', 'The “true” value really makes it true', 'The “false” value really makes it false'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['is-statement', 7], ['truth-value', 6], ['why-not', 3], ['negate-tv', 5], ['write-negation', 6], ['negate-all', 3], ['open-closed', 5], ['make-closed', 6], ['symbols', 3], ['count-true', 3], ['write-own', 3]],
    });
})();
