/* Homework: Decisions, Loops & Functions — python/web-js-logic.html
   if / else if / else, === and the other tests, = vs ===, for loops (start, stop, step), i++,
   arrays and for…of, functions and return. */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Sam', 'Omar', 'Priya', 'Theo', 'Zara', 'the dragon', 'Felix'];
    const LISTS = [['cat', 'dog', 'newt'], ['red', 'green', 'blue', 'gold'], ['toast', 'eggs', 'juice'], ['Mars', 'Venus', 'Earth', 'Pluto'], ['oak', 'pine', 'elm'], ['pencil', 'ruler', 'eraser', 'glue'], ['kite', 'ball', 'rope'], ['comet', 'star', 'moon', 'sun']];
    const LIST_NAMES = { cat: 'pets', red: 'colours', toast: 'breakfast', Mars: 'planets', oak: 'trees', pencil: 'tools', kite: 'toys', comet: 'sky' };
    const VARS = ['age', 'score', 'temp', 'lives', 'speed', 'count', 'height', 'points'];
    const run = (src, extra = {}) => ({ src, ...extra });

    const OPS = [
        ['===', 'is exactly equal to', (a, b) => a === b], ['!==', 'is not equal to', (a, b) => a !== b],
        ['>', 'is bigger than', (a, b) => a > b], ['<', 'is smaller than', (a, b) => a < b],
        ['>=', 'is at least (bigger than or equal to)', (a, b) => a >= b], ['<=', 'is at most (smaller than or equal to)', (a, b) => a <= b],
    ];
    const TF = [
        ['<code>=</code> puts a value in a box; <code>===</code> asks whether two things are the same.', true, 'One equals sign assigns, three compare.'],
        ['<code>if (x = 5)</code> is a good way to check whether x is 5.', false, 'That quietly sets x to 5 and is always true — use ===.'],
        ['JavaScript takes the first <code>if / else if</code> branch that fits and skips the rest.', true, 'The first match wins, so order matters.'],
        ['<code>i++</code> is shorthand for <code>i = i + 1</code>.', true, 'You will see it everywhere.'],
        ['A <code>for</code> loop says where to start, when to stop, and how to step.', true, 'Three parts, one line.'],
        ['If the middle test of a loop never becomes false, the loop runs for ever.', true, 'Forget the i++ and the page freezes.'],
        ['Arrays use square brackets and count from 0.', true, 'pets[0] is the first item.'],
        ['<code>pets.length</code> tells you how many items are in the array.', true, 'Arrays know their own length.'],
        ['<code>for (const pet of pets)</code> hands you each item in turn.', true, 'It is the easy loop — no counting needed.'],
        ['<code>return</code> hands an answer back to whoever called the function.', true, 'return is how a function gives its result.'],
        ['A function runs as soon as you write it.', false, 'Nothing happens until somebody calls it, like greet("Maya").'],
        ['<code>&amp;&amp;</code> means “or”.', false, '&& means and — both must hold. || means or.'],
        ['<code>||</code> means “or — either will do”.', true, 'Only one side has to be true.'],
        ['<code>!==</code> means “is not equal to”.', true, 'The ! turns the test around.'],
        ['The condition of an <code>if</code> goes in round brackets and the work goes in curly ones.', true, 'if (test) { work }.'],
        ['<code>pets[1]</code> is the first item of the array.', false, 'Counting starts at 0, so pets[1] is the second item.'],
        ['In <code>for (let i = 1; i &lt;= 5; i++)</code>, the loop stops when <code>i &lt;= 5</code> becomes false.', true, 'The middle part is the keep-going test.'],
        ['A function can be called as many times as you like.', true, 'That is the point — write the job once, use it again and again.'],
        ['<code>&gt;=</code> means “at least”.', true, 'Bigger than or equal to.'],
        ['You should put <code>score &gt;= 70</code> at the top of a grade ladder.', false, 'Then every score above 70 gets a C — including 95. Biggest test first.'],
        ['<code>for (let i = 0; i &lt; 3; i++)</code> runs three times.', true, 'i is 0, 1, 2 — then 3 fails the test.'],
        ['A function must have exactly one thing in its brackets.', false, 'A function can take none, one or several — biggest(a, b) takes two.'],
    ];

    const ladder = (name, v, cuts, labels, last) => {
        const lines = [`const ${name} = ${v};`, ''];
        cuts.forEach((c, i) => lines.push(`${i === 0 ? 'if' : '} else if'} (${name} >= ${c}) {`, `    console.log("${labels[i]}");`));
        lines.push('} else {', `    console.log("${last}");`, '}');
        return lines.join('\n');
    };

    HW.register({
        id: 'python/web-js-logic',
        subject: 'Web', icon: '🔀', title: 'Decisions, Loops & Functions',
        page: 'python/web-js-logic.html',
        color: '#2c6e49',
        note: 'Where a question asks what a program prints, write exactly what console.log puts out, one line per console.log.',
        reminder: '=== compares, = assigns. if / else if / else — the first match wins. for (let i = 0; i < n; i++) when you need the number; for (const x of list) when you do not. Arrays count from 0. return hands the answer back.',
        practice: [
            {
                id: 'compare', name: 'True or false test', level: 1,
                directions: 'Is this test true or false?',
                gen(rng) {
                    const a = rng.int(1, 12), b = rng.bool(0.35) ? a : rng.int(1, 12);
                    if (rng.bool(0.3)) {
                        const [o1, , f1] = rng.pick(OPS), [o2, , f2] = rng.pick(OPS);
                        const c = rng.int(1, 12), d = rng.int(1, 12);
                        const andOr = rng.bool() ? '&&' : '||';
                        const left = f1(a, b), right = f2(c, d);
                        const val = andOr === '&&' ? left && right : left || right;
                        const expr = `${a} ${o1} ${b} ${andOr} ${c} ${o2} ${d}`;
                        return { q: HW.c(expr), ans: HW.tf(val), sol: `${HW.c(`${a} ${o1} ${b}`)} is ${left}, ${HW.c(`${c} ${o2} ${d}`)} is ${right}; ${andOr === '&&' ? 'and needs both true' : 'or needs either true'}, so ${val}.`, run: run(`console.log(${expr});`, { expr: '__out[0] === "true" ? "True" : "False"' }) };
                    }
                    const [op, meaning, f] = rng.pick(OPS);
                    const expr = `${a} ${op} ${b}`;
                    return { q: HW.c(expr), ans: HW.tf(f(a, b)), sol: `${op} asks “${meaning}”: ${a} ${meaning} ${b} is ${f(a, b)}.`, run: run(`console.log(${expr});`, { expr: '__out[0] === "true" ? "True" : "False"' }) };
                },
            },
            {
                id: 'operator', name: 'Which test?', level: 1,
                directions: 'Choose the right symbol or meaning.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) { const [op, meaning] = rng.pick(OPS); return { q: `Which test means “${meaning}”?`, topic: 'op:' + op, ans: HW.mc(rng, HW.c(op), rng.sample(OPS.filter(o => o[0] !== op).map(o => HW.c(o[0])), 3), { inline: true }), sol: `${op} means “${meaning}”.` }; }
                    if (kind === 1) { const [op, meaning] = rng.pick(OPS); return { q: `What does ${HW.c(op)} mean?`, topic: 'op:' + op, ans: HW.mc(rng, meaning, rng.sample(OPS.filter(o => o[0] !== op).map(o => o[1]), 3)), sol: `${op} means “${meaning}”.` }; }
                    if (kind === 2) { const and = rng.bool(); return { q: `Which joins two tests so that ${and ? 'both must hold' : 'either will do'}?`, topic: 'andor', ans: HW.mc(rng, HW.c(and ? '&&' : '||'), [HW.c(and ? '||' : '&&'), HW.c('=='), HW.c('++')], { inline: true }), sol: and ? '&& means and — both tests must be true.' : '|| means or — one true test is enough.' }; }
                    const v = rng.pick(VARS), n = rng.int(1, 20);
                    const assign = rng.bool();
                    return { q: assign ? `Which line puts ${n} into the box ${HW.c(v)}?` : `Which line asks whether ${HW.c(v)} is ${n}?`, topic: 'assign-compare', ans: HW.mc(rng, HW.c(assign ? `${v} = ${n};` : `${v} === ${n}`), [HW.c(assign ? `${v} === ${n}` : `${v} = ${n}`), HW.c(`${v} => ${n}`), HW.c(`${v} :: ${n}`)], { inline: true }), sol: assign ? 'One equals sign assigns a value.' : 'Three equals signs compare; one would quietly change the box.' };
                },
            },
            {
                id: 'loop-parts', name: 'The three parts of a for loop', level: 1,
                directions: 'A for loop says where to start, when to stop and how to step. Choose the part asked for.',
                gen(rng) {
                    const start = rng.int(0, 5), stop = rng.int(start + 3, 20), op = rng.pick(['<', '<=']), step = rng.pick(['i++', 'i++', 'i += 2', 'i = i + 1']);
                    const parts = [`let i = ${start}`, `i ${op} ${stop}`, step];
                    const which = rng.int(0, 2);
                    const q = ['where to start', 'when to stop (the keep-going test)', 'how to step each time round'][which];
                    return { q: `In ${HW.c(`for (${parts.join('; ')})`)}, which part says ${q}?`, topic: 'lp:' + which, ans: HW.mc(rng, HW.c(parts[which]), parts.filter((p, i) => i !== which).map(HW.c), { inline: true }), sol: ['The first part runs once, before the loop starts.', 'The middle part is tested before every turn; the loop keeps going while it is true.', 'The last part runs at the end of every turn.'][which] };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const list = rng.pick(LISTS), i = rng.int(0, list.length - 1), claim = rng.bool() ? list[i] : rng.pick(list.filter(x => x !== list[i]));
                        const name = LIST_NAMES[list[0]];
                        return { q: `If ${HW.c(`const ${name} = [${list.map(x => `"${x}"`).join(', ')}]`)}, then ${HW.c(`${name}[${i}]`)} is ${HW.c(`"${claim}"`)}.`, topic: 'idx', ans: HW.tf(claim === list[i]), sol: `Counting from 0, item ${i} is "${list[i]}".`, run: run(`const ${name} = [${list.map(x => `"${x}"`).join(', ')}];\nconsole.log(${name}[${i}] === "${claim}");`, { expr: '__out[0] === "true" ? "True" : "False"' }) };
                    }
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'output-if', name: 'Which branch runs?', level: 2,
                directions: 'What does this program print?',
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) {
                        const v = rng.pick(['age', 'temp', 'height', 'lives']), cut = rng.pick([10, 12, 13, 16, 18, 20, 25, 30]), n = rng.bool(0.25) ? cut : rng.int(cut - 8, cut + 8);
                        const op = rng.pick(['>=', '>', '<', '<=']);
                        const [yes, no] = rng.pick({ age: [['Old enough', 'Too young'], ['Teenager', 'Not yet'], ['Allowed in', 'Wait a bit']], temp: [['Warm', 'Cold'], ['Shorts weather', 'Coat weather'], ['Hot', 'Chilly']], height: [['Tall enough', 'Too short'], ['Big enough', 'Not yet'], ['Can ride', 'Cannot ride']], lives: [['Plenty', 'Nearly out'], ['Safe', 'Careful'], ['Keep playing', 'Game over']] }[v]);
                        const src = `const ${v} = ${n};\n\nif (${v} ${op} ${cut}) {\n    console.log("${yes}");\n} else {\n    console.log("${no}");\n}`;
                        const t = { '>=': n >= cut, '>': n > cut, '<': n < cut, '<=': n <= cut }[op];
                        return { q: HW.code(src), ans: HW.text(t ? yes : no, [t ? yes : no], { exact: true, lines: 1 }), sol: `${HW.c(`${n} ${op} ${cut}`)} is ${t}, so the ${t ? 'if' : 'else'} branch runs.`, run: run(src) };
                    }
                    if (kind === 1) {
                        const cuts = rng.pick([[90, 80, 70], [80, 60, 40], [100, 50, 25], [15, 10, 5]]);
                        const labels = rng.pick([['A', 'B', 'C'], ['Gold', 'Silver', 'Bronze'], ['Hot', 'Warm', 'Cool'], ['Huge', 'Big', 'Medium']]);
                        const last = rng.pick(['Keep going', 'Try again', 'Cold', 'Small']);
                        const v = rng.pick([cuts[0] + 5, cuts[0], cuts[0] - 1, cuts[1], cuts[1] + 3, cuts[2], cuts[2] + 2, cuts[2] - 1, cuts[2] - 10]);
                        const src = ladder('score', v, cuts, labels, last);
                        const idx = cuts.findIndex(c => v >= c);
                        const out = idx < 0 ? last : labels[idx];
                        return { q: HW.code(src), ans: HW.text(out, [out], { exact: true, lines: 1 }), sol: idx < 0 ? `${v} is below every cut-off, so the else runs.` : `The first test that fits is ${HW.c(`score >= ${cuts[idx]}`)} (${v} is at least ${cuts[idx]}), and the rest are skipped.`, run: run(src) };
                    }
                    const a = rng.int(1, 9), b = rng.int(1, 9);
                    const andOr = rng.bool() ? '&&' : '||';
                    const t1 = rng.pick(['>', '<', '===']), t2 = rng.pick(['>', '<', '===']);
                    const c1 = rng.int(1, 9), c2 = rng.int(1, 9);
                    const f = (x, op, y) => op === '>' ? x > y : op === '<' ? x < y : x === y;
                    const val = andOr === '&&' ? f(a, t1, c1) && f(b, t2, c2) : f(a, t1, c1) || f(b, t2, c2);
                    const src = `const a = ${a};\nconst b = ${b};\n\nif (a ${t1} ${c1} ${andOr} b ${t2} ${c2}) {\n    console.log("yes");\n} else {\n    console.log("no");\n}`;
                    return { q: HW.code(src), ans: HW.text(val ? 'yes' : 'no', [val ? 'yes' : 'no'], { exact: true, lines: 1 }), sol: `${HW.c(`a ${t1} ${c1}`)} is ${f(a, t1, c1)} and ${HW.c(`b ${t2} ${c2}`)} is ${f(b, t2, c2)}; with ${andOr === '&&' ? 'and, both must be true' : 'or, one true is enough'} — ${val}.`, run: run(src) };
                },
            },
            {
                id: 'output-loop', name: 'What does the loop print?', level: 2,
                directions: 'What does this program print? One line per <code>console.log</code>.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let src, out, why;
                    if (kind === 0) {
                        const start = rng.int(0, 4), op = rng.pick(['<', '<=']), stop = start + rng.int(2, 4) + (op === '<' ? 1 : 0);
                        src = `for (let i = ${start}; i ${op} ${stop}; i++) {\n    console.log(i);\n}`;
                        const xs = []; for (let i = start; op === '<' ? i < stop : i <= stop; i++) xs.push(i);
                        out = xs.join('\n'); why = `i starts at ${start} and goes up by one while i ${op} ${stop}: ${xs.join(', ')}.`;
                    } else if (kind === 1) {
                        const start = rng.int(0, 3), step = rng.pick([2, 3, 5]), stop = start + step * rng.int(2, 4);
                        src = `for (let i = ${start}; i <= ${stop}; i += ${step}) {\n    console.log(i);\n}`;
                        const xs = []; for (let i = start; i <= stop; i += step) xs.push(i);
                        out = xs.join('\n'); why = `i += ${step} adds ${step} each time round: ${xs.join(', ')}.`;
                    } else if (kind === 2) {
                        const n = rng.int(3, 10);
                        const total = n * (n + 1) / 2;
                        src = `let total = 0;\n\nfor (let n = 1; n <= ${n}; n++) {\n    total = total + n;\n}\n\nconsole.log(\`1 to ${n} adds up to \${total}\`);`;
                        out = `1 to ${n} adds up to ${total}`; why = `The loop adds 1 + 2 + … + ${n} = ${total}; the template puts the total into the sentence.`;
                    } else {
                        const start = rng.int(5, 9), stop = rng.int(1, 3);
                        src = `for (let i = ${start}; i >= ${stop}; i--) {\n    console.log(i);\n}`;
                        const xs = []; for (let i = start; i >= stop; i--) xs.push(i);
                        out = xs.join('\n'); why = `i-- takes one away each time, so the loop counts down from ${start} to ${stop}.`;
                    }
                    return { q: HW.code(src), topic: 'ol:' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, run: run(src) };
                },
            },
            {
                id: 'loop-count', name: 'How many times?', level: 2,
                directions: 'How many times does the loop run (how many lines does it print)?',
                gen(rng) {
                    const start = rng.int(0, 5), op = rng.pick(['<', '<=']), step = rng.pick([1, 1, 2, 3]);
                    const stop = start + rng.int(2, 10);
                    const src = `for (let i = ${start}; i ${op} ${stop}; ${step === 1 ? 'i++' : `i += ${step}`}) {\n    console.log("hello");\n}`;
                    let n = 0; for (let i = start; op === '<' ? i < stop : i <= stop; i += step) n++;
                    return { q: HW.code(src), ans: HW.text(String(n)), sol: `i takes the values ${Array.from({ length: n }, (_, k) => start + k * step).join(', ')} — ${n} ${n === 1 ? 'turn' : 'turns'} — then ${HW.c(`i ${op} ${stop}`)} is false.`, run: run(src, { expr: '__out.length' }) };
                },
            },
            {
                id: 'array', name: 'Arrays', level: 2,
                directions: 'What does this program print? One line per <code>console.log</code>.',
                gen(rng) {
                    const list = rng.pick(LISTS), name = LIST_NAMES[list[0]];
                    const decl = `const ${name} = [${list.map(x => `"${x}"`).join(', ')}];`;
                    const kind = rng.int(0, 3);
                    let body, out, why;
                    if (kind === 0) { const i = rng.int(0, list.length - 1); body = `console.log(${name}.length);\nconsole.log(${name}[${i}]);`; out = `${list.length}\n${list[i]}`; why = `length counts the items (${list.length}); counting from 0, item ${i} is ${list[i]}.`; }
                    else if (kind === 1) { const tpl = rng.pick(['I spy', 'I like', 'Next:', 'Found']); body = `for (const x of ${name}) {\n    console.log(\`${tpl} \${x}\`);\n}`; out = list.map(x => `${tpl} ${x}`).join('\n'); why = 'for…of hands you each item in turn, first to last.'; }
                    else if (kind === 2) { body = `console.log(${name}[${name}.length - 1]);`; out = list[list.length - 1]; why = `length is ${list.length}, so length - 1 = ${list.length - 1} is the last position.`; }
                    else { body = `for (let i = 0; i < ${name}.length; i++) {\n    console.log(\`\${i}: \${${name}[i]}\`);\n}`; out = list.map((x, i) => `${i}: ${x}`).join('\n'); why = 'i counts 0, 1, 2 … and picks out each item by its position.'; }
                    const src = `${decl}\n\n${body}`;
                    return { q: HW.code(src), topic: 'arr:' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, run: run(src) };
                },
            },
            {
                id: 'function', name: 'Functions', level: 2,
                directions: 'What does this program print? One line per <code>console.log</code>.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let src, out, why;
                    if (kind === 0) { const a = rng.int(2, 30), b = rng.int(2, 30); src = `function double(n) {\n    return n * 2;\n}\n\nconsole.log(double(${a}));\nconsole.log(double(${b}));`; out = `${a * 2}\n${b * 2}`; why = `double hands back n * 2: ${a} → ${a * 2}, ${b} → ${b * 2}.`; }
                    else if (kind === 1) { const a = rng.int(1, 20), b = rng.int(1, 20), c = rng.int(1, 20), d = rng.int(1, 20); src = `function biggest(a, b) {\n    if (a > b) {\n        return a;\n    }\n    return b;\n}\n\nconsole.log(biggest(${a}, ${b}));\nconsole.log(biggest(${c}, ${d}));`; out = `${Math.max(a, b)}\n${Math.max(c, d)}`; why = 'If a is bigger it is returned at once; otherwise the function reaches return b.'; }
                    else if (kind === 2) { const [n1, n2] = rng.sample(NAMES, 2), greet = rng.pick(['Hello', 'Hi', 'Welcome', 'Good morning']); src = `function greet(name) {\n    return \`${greet}, \${name}!\`;\n}\n\nconsole.log(greet("${n1}"));\nconsole.log(greet("${n2}"));`; out = `${greet}, ${n1}!\n${greet}, ${n2}!`; why = 'Each call fills the name hole with what was passed in.'; }
                    else { const a = rng.int(2, 12), b = rng.int(1, 9), c = rng.int(1, 9); src = `function square(n) {\n    return n * n;\n}\n\nconsole.log(square(${a}));\nconsole.log(square(${b}) + square(${c}));`; out = `${a * a}\n${b * b + c * c}`; why = `square(${a}) is ${a * a}; square(${b}) + square(${c}) is ${b * b} + ${c * c} = ${b * b + c * c}.`; }
                    return { q: HW.code(src), topic: 'fn:' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, run: run(src) };
                },
            },
            {
                id: 'fix', name: 'Fix the JavaScript', level: 2,
                directions: 'Each snippet has one mistake. Rewrite the wrong line (or the whole snippet) correctly.',
                gen(rng) {
                    const v = rng.pick(VARS), n = rng.int(1, 20), name = rng.pick(NAMES.filter(x => !/ /.test(x))), stop = rng.int(3, 10);
                    const kind = rng.int(0, 6);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `if (${v} = ${n}) {`; fixed = `if (${v} === ${n}) {`; why = 'One = assigns and is always true; a test needs ===.'; break;
                        case 1: broken = `for (let i = 1; i <= ${stop}; i--) {\n    console.log(i);\n}`; fixed = `for (let i = 1; i <= ${stop}; i++) {\n    console.log(i);\n}`; why = 'i-- counts down, so i <= ' + stop + ' never becomes false and the loop never ends; it needs i++.'; break;
                        case 2: broken = `function double(n) {\n    n * 2;\n}`; fixed = `function double(n) {\n    return n * 2;\n}`; why = 'Without return the function hands nothing back.'; break;
                        case 3: broken = `if ${v} >= ${n} {\n    console.log("yes");\n}`; fixed = `if (${v} >= ${n}) {\n    console.log("yes");\n}`; why = 'The condition goes in round brackets.'; break;
                        case 4: broken = `const pets = ("cat", "dog", "newt");`; fixed = `const pets = ["cat", "dog", "newt"];`; why = 'Arrays use square brackets.'; break;
                        case 5: broken = `function greet(name) {\n    return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet);`; fixed = `function greet(name) {\n    return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet("${name}"));`; why = 'Nothing happens until you call the function with brackets and a name.'; break;
                        default: broken = `for (let i = 0; i < ${stop}; i++)\n    console.log(i);\n    console.log("done");\n}`; fixed = `for (let i = 0; i < ${stop}; i++) {\n    console.log(i);\n}\nconsole.log("done");`; why = 'The work of the loop goes inside braces { }.'; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: Math.min(5, fixed.split('\n').length + 1) }), sol: why };
                },
            },
            {
                id: 'bug-kind', name: 'What is the bug?', level: 3,
                directions: 'Each program has one bug. What is it?',
                gen(rng) {
                    const v = rng.pick(VARS), n = rng.int(5, 20), stop = rng.int(3, 8), name = rng.pick(NAMES.filter(x => !/ /.test(x)));
                    const ALL = ['The loop never ends — the counter never changes', 'It uses = instead of === in the test', 'The branches are in the wrong order — the first match wins', 'The function is never called', 'The function has no return, so it hands nothing back', 'The array is read from position 1, which is the second item, not the first'];
                    const kind = rng.int(0, 5), bugScore = rng.int(85, 99);
                    const src = [
                        `let i = 0;\nwhile (i < ${stop}) {\n    console.log(i);\n}`,
                        `const ${v} = ${n};\nif (${v} = ${n + 1}) {\n    console.log("match");\n}`,
                        `const score = ${bugScore};\nif (score >= 70) {\n    console.log("C");\n} else if (score >= 80) {\n    console.log("B");\n} else if (score >= 90) {\n    console.log("A");\n}`,
                        `function greet(name) {\n    return \`Hello, \${name}!\`;\n}\n// expected: Hello, ${name}!`,
                        `function square(n) {\n    n * n;\n}\nconsole.log(square(${rng.int(2, 9)}));`,
                        `const pets = ["cat", "dog", "newt"];\nconsole.log(pets[1]);   // wanted the first pet`,
                    ][kind];
                    const why = ['Nothing inside the loop changes i, so ' + HW.c('i < ' + stop) + ' stays true for ever.', 'One = quietly puts ' + (n + 1) + ' into the box and is always true; the test needs ===.', 'A score of ' + bugScore + ' passes ' + HW.c('score >= 70') + ' first and gets a C; the biggest test must come first.', 'A function does nothing until somebody calls it: greet("' + name + '").', 'Without return, square hands nothing back, so there is nothing to print.', 'Arrays count from 0 — pets[0] is the first item.'][kind];
                    return { q: HW.code(src), topic: 'bug:' + kind, ans: HW.mc(rng, ALL[kind], rng.sample(ALL.filter((x, i) => i !== kind), 3)), sol: why };
                },
            },
            {
                id: 'predict', name: 'Tricky output', level: 3,
                directions: 'What does this program print? Think carefully — one line per <code>console.log</code>.',
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let src, out, why;
                    if (kind === 0) { const v = rng.int(81, 99); src = `const score = ${v};\n\nif (score >= 70) {\n    console.log("C");\n} else if (score >= 80) {\n    console.log("B");\n} else {\n    console.log("A");\n}`; out = 'C'; why = `${v} >= 70 is true, so the first branch runs and the rest are skipped — the order is wrong, but that is what it prints.`; }
                    else if (kind === 1) { const rows = rng.int(3, 5), ch = rng.pick(['*', '#', 'o']); src = `let row = "";\nfor (let i = 1; i <= ${rows}; i++) {\n    row = row + "${ch}";\n    console.log(row);\n}`; out = Array.from({ length: rows }, (_, i) => ch.repeat(i + 1)).join('\n'); why = `row grows by one ${ch} each time round and is printed after growing.`; }
                    else if (kind === 2) { const n = rng.int(3, 7); src = `function evenOrOdd(n) {\n    if (n % 2 === 0) {\n        return "even";\n    }\n    return "odd";\n}\n\nfor (let i = ${n}; i <= ${n + 2}; i++) {\n    console.log(\`\${i} is \${evenOrOdd(i)}\`);\n}`; out = [n, n + 1, n + 2].map(i => `${i} is ${i % 2 === 0 ? 'even' : 'odd'}`).join('\n'); why = 'n % 2 is 0 for even numbers; the return "odd" is only reached when the if did not return.'; }
                    else if (kind === 3) { const a = rng.int(1, 9), b = rng.int(1, 9); src = `function add(a, b) {\n    return a + b;\n}\n\nconsole.log(add(${a}, ${b}));\nconsole.log(add("${a}", "${b}"));`; out = `${a + b}\n${a}${b}`; why = `With numbers + adds (${a + b}); with text + joins ("${a}${b}").`; }
                    else if (kind === 4) { const list = rng.pick(LISTS), name = LIST_NAMES[list[0]]; src = `const ${name} = [${list.map(x => `"${x}"`).join(', ')}];\nlet count = 0;\n\nfor (const x of ${name}) {\n    if (x.length > ${rng.int(3, 4)}) {\n        count++;\n    }\n}\nconsole.log(count);`; const lim = Number(src.match(/length > (\d)/)[1]); out = String(list.filter(x => x.length > lim).length); why = `Only the items with more than ${lim} letters are counted: ${list.filter(x => x.length > lim).join(', ') || 'none'}.`; }
                    else { const n = rng.int(4, 9); src = `let total = 0;\nfor (let i = 1; i <= ${n}; i++) {\n    if (i % 2 === 0) {\n        total = total + i;\n    }\n}\nconsole.log(total);`; let t = 0; for (let i = 1; i <= n; i++) if (i % 2 === 0) t += i; out = String(t); why = `Only the even numbers up to ${n} are added: ${Array.from({ length: n }, (_, k) => k + 1).filter(x => x % 2 === 0).join(' + ')} = ${t}.`; }
                    return { q: HW.code(src), topic: 'pred:' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, run: run(src) };
                },
            },
            {
                id: 'write', name: 'Write the JavaScript', level: 3,
                directions: 'Write the code in the box.',
                gen(rng) {
                    const v = rng.pick(['age', 'temp', 'height']), cut = rng.pick([10, 13, 16, 18, 20]), n = rng.int(cut - 5, cut + 5), lo = rng.int(1, 3), hi = lo + rng.int(3, 6), list = rng.pick(LISTS), name = LIST_NAMES[list[0]], fname = rng.pick(['triple', 'half', 'addTen', 'minusOne']);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `Make ${HW.c(`const ${v} = ${n}`)}. If it is ${cut} or more print ${HW.c('Yes')}, otherwise print ${HW.c('No')}.`, topic: 'w:' + kind, ans: HW.open(HW.code(`const ${v} = ${n};\nif (${v} >= ${cut}) {\n    console.log("Yes");\n} else {\n    console.log("No");\n}`), ['if with >= in round brackets', 'else branch', 'Braces around each branch'], { grid: true, lines: 6 }) };
                    if (kind === 1) return { q: `Use a ${HW.c('for')} loop to print the numbers ${lo} to ${hi}, one per line.`, topic: 'w:' + kind, ans: HW.open(HW.code(`for (let i = ${lo}; i <= ${hi}; i++) {\n    console.log(i);\n}`), [`Starts at ${lo}`, `Stops after ${hi} (i <= ${hi})`, 'i++ to step'], { grid: true, lines: 4 }) };
                    if (kind === 2) { const body = { triple: 'n * 3', half: 'n / 2', addTen: 'n + 10', minusOne: 'n - 1' }[fname]; return { q: `Write a function ${HW.c(`${fname}(n)`)} that returns ${HW.c(body)}. Then print ${HW.c(`${fname}(${lo * 2})`)} and ${HW.c(`${fname}(${hi * 2})`)}.`, topic: 'w:' + kind, ans: HW.open(HW.code(`function ${fname}(n) {\n    return ${body};\n}\nconsole.log(${fname}(${lo * 2}));\nconsole.log(${fname}(${hi * 2}));`), ['function, name, (n) and braces', 'return hands the answer back', 'Two console.log calls'], { grid: true, lines: 5 }) }; }
                    return { q: `Make an array ${HW.c(`const ${name} = [${list.map(x => `"${x}"`).join(', ')}]`)}. Loop over it with ${HW.c('for…of')} and print ${HW.c(`I spy ${list[0]}`)}, ${HW.c(`I spy ${list[1]}`)}, and so on.`, topic: 'w:' + kind, ans: HW.open(HW.code(`const ${name} = [${list.map(x => `"${x}"`).join(', ')}];\nfor (const x of ${name}) {\n    console.log(\`I spy \${x}\`);\n}`), ['Square brackets for the array', 'for (const x of ' + name + ')', 'Backticks with <code>${x}</code>'], { grid: true, lines: 5 }) };
                },
            },
        ],
        assignment: [['compare', 4], ['operator', 3], ['loop-parts', 3], ['tf', 3], ['output-if', 4], ['output-loop', 4], ['loop-count', 3], ['array', 4], ['function', 4], ['fix', 5], ['bug-kind', 4], ['predict', 5], ['write', 4]],
    });
})();
