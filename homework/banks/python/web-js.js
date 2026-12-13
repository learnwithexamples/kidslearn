/* Homework: Your First JavaScript — python/web-js.html
   <script>, console.log, let and const, Python → JavaScript, + - * / %, backticks and ${ },
   the "2" + 3 trap, .length / .toUpperCase() / [0] / .includes(). */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Sam', 'Omar', 'Priya', 'Theo', 'Zara', 'Felix', 'Hana'];
    const PETS = ['Buddy', 'Mochi', 'Pepper', 'Biscuit', 'Luna', 'Waffles'];
    const WORDS = ['dragon', 'elephant', 'newt', 'toast', 'octopus', 'castle', 'comet', 'pancake', 'robot', 'volcano', 'kitten', 'garden'];
    const ITEMS = [['Cake', 4], ['Pizza', 9], ['Juice', 2], ['Pencil', 1], ['Ticket', 7], ['Book', 6], ['Kite', 5], ['Sticker', 3]];
    const NOTES = ['a note', 'add up the score', 'print the name', 'this is a comment', 'fix this later', 'count the clicks'];
    const VARS = ['score', 'age', 'count', 'lives', 'total', 'points', 'level', 'steps'];
    const run = (src, extra = {}) => ({ src, ...extra });

    const LET_CONST = [
        ['the score, which goes up every time you catch a star', 'let'], ['the name of your pet, which never changes', 'const'],
        ['how many lives are left, which goes down when you lose one', 'let'], ['the number of seconds in a minute', 'const'],
        ['the current level, which rises as you play', 'let'], ['your date of birth', 'const'],
        ['a counter that adds one on every click', 'let'], ['the name of the page, set once at the top', 'const'],
        ['the total so far while adding up a list of prices', 'let'], ['the price of one ticket, fixed for the whole program', 'const'],
        ['the word a player is typing, letter by letter', 'let'], ['the number of days in a week', 'const'],
        ['the temperature, which the program updates every minute', 'let'], ['the colour you picked for every heading, never changed', 'const'],
        ['a message that changes depending on who clicked', 'let'], ['the capital of France, which the program only reads', 'const'],
        ['the position of a ball that moves across the screen', 'let'], ['the speed of light, used in a calculation', 'const'],
        ['the number of tries left, counting down', 'let'], ['the maximum number of players allowed, fixed', 'const'],
        ['the high score, which is replaced whenever someone beats it', 'let'], ['the number of sides on a triangle', 'const'],
        ['the text in a label that updates on every click', 'let'], ['your school’s name, used in a heading', 'const'],
        ['a running total of goals scored during a match', 'let'], ['the number of minutes in an hour', 'const'],
    ];
    const TF = [
        ['JavaScript goes inside a <code>&lt;script&gt;</code> tag.', true, 'The script tag is where the browser expects code.'],
        ['<code>console.log(...)</code> is JavaScript’s version of Python’s <code>print()</code>.', true, 'It writes a line out where a programmer can read it.'],
        ['A comment in JavaScript starts with <code>#</code>.', false, 'JavaScript comments start with two slashes: //.'],
        ['<code>let</code> makes a box whose contents can change later.', true, 'let for a box that changes, const for one that does not.'],
        ['A <code>const</code> can be given a new value later.', false, 'const is set once and never changed.'],
        ['You should reach for <code>const</code> first and use <code>let</code> only when the value must change.', true, 'A box that cannot change is one less thing that can go wrong.'],
        ['In JavaScript, true and false are written in lower case.', true, 'Python says True; JavaScript says true.'],
        ['JavaScript uses <code>null</code> for “nothing at all”, like Python’s <code>None</code>.', true, 'Same idea, different word.'],
        ['<code>7 / 2</code> gives <code>3</code> in JavaScript.', false, 'JavaScript has one kind of number, so 7 / 2 is 3.5.'],
        ['<code>"2" + 3</code> gives <code>5</code>.', false, 'A piece of text next to + turns the whole thing into joining: "23".'],
        ['<code>2 + 3</code> gives <code>5</code>.', true, 'Two numbers and a + is ordinary adding.'],
        ['Backticks with <code>${ }</code> let you put values inside text.', true, 'A template like <code>`Hi ${name}`</code> fills the hole with the value.'],
        ['<code>word.length</code> needs brackets: <code>word.length()</code>.', false, 'length is a fact about the text, so no brackets.'],
        ['<code>word.toUpperCase()</code> needs brackets.', true, 'toUpperCase is something you ask the text to do, so it gets brackets.'],
        ['<code>word[0]</code> is the first letter of the word.', true, 'Counting starts at 0.'],
        ['Lines of JavaScript usually end with a semicolon.', true, 'The semicolon ends the line.'],
        ['JavaScript groups lines with indentation, like Python.', false, 'JavaScript uses braces { } to group things.'],
        ['<code>%</code> gives the remainder after dividing.', true, '7 % 2 is 1 — the remainder.'],
        ['HTML and CSS can count and compare; JavaScript cannot.', false, 'It is the other way round: only JavaScript can count, compare and remember.'],
        ['JavaScript is built into every browser.', true, 'Every browser in the world speaks JavaScript.'],
        ['<code>"dragon".includes("ago")</code> is <code>true</code>.', true, 'The letters a-g-o appear inside dragon.'],
        ['The ideas in JavaScript — variables, text, numbers, decisions, loops — are the same as in Python.', true, 'You are learning one thing in a second accent.'],
    ];

    const pyRows = rng => {
        const v = rng.pick(VARS), n = rng.int(1, 99), note = rng.pick(NOTES), w = rng.pick(WORDS);
        return [
            { py: `print("${w}")`, js: `console.log("${w}");`, wrong: [`print("${w}");`, `console.print("${w}");`, `log("${w}");`], why: 'console.log does the job of print.' },
            { py: `${v} = ${n}`, js: `let ${v} = ${n};`, wrong: [`int ${v} = ${n};`, `${v} := ${n};`, `let ${v} == ${n};`], why: 'JavaScript says let (or const) when it makes a box.' },
            { py: `# ${note}`, js: `// ${note}`, wrong: [`# ${note}`, `<!-- ${note} -->`, `-- ${note}`], why: 'A JavaScript comment starts with two slashes.' },
            { py: 'True', js: 'true', text: true, why: 'JavaScript writes true and false in lower case.' },
            { py: 'False', js: 'false', text: true, why: 'JavaScript writes true and false in lower case.' },
            { py: 'None', js: 'null', text: true, why: 'null means nothing at all, like None.' },
            { py: `print(${v})`, js: `console.log(${v});`, wrong: [`print(${v});`, `console.log("${v}");`, `echo ${v};`], why: 'console.log prints; no quotes, because we want the value in the box, not the word.' },
        ];
    };

    HW.register({
        id: 'python/web-js',
        subject: 'Web', icon: '⚡', title: 'Your First JavaScript',
        page: 'python/web-js.html',
        color: '#b7791f',
        note: 'Where a question asks what a program prints, write exactly what console.log puts out, one line per console.log.',
        reminder: 'let for a box that changes, const for one that does not. console.log() prints. Backticks with <code>${ }</code> put values inside text. "2" + 3 is "23" — a piece of text next to + joins instead of adding.',
        practice: [
            {
                id: 'py-to-js', name: 'Python to JavaScript', level: 1,
                directions: 'How is this written in JavaScript?',
                gen(rng) {
                    const row = rng.pick(pyRows(rng));
                    const q = rng.pick([`In Python you write ${HW.c(row.py)}. What is the JavaScript?`, `Translate the Python ${HW.c(row.py)} into JavaScript.`]);
                    if (row.text) return { q, topic: 'py:' + row.py, ans: HW.text(row.js), sol: row.why };
                    return { q, topic: 'py:' + row.py.replace(/\d+|"[^"]*"/g, ''), ans: HW.mc(rng, HW.c(row.js), row.wrong.map(HW.c)), sol: row.why };
                },
            },
            {
                id: 'let-const', name: 'let or const?', level: 1,
                directions: 'Would you make this box with <code>let</code> (it will change) or <code>const</code> (set once, never changed)?',
                gen(rng) {
                    const [scene, ans] = rng.pick(LET_CONST);
                    const q = rng.pick([`A box for ${scene}.`, `You need a variable for ${scene}. Which word?`, `let or const for ${scene}?`]);
                    return { q, topic: 'lc:' + scene.slice(0, 25), ans: HW.choice2(HW.c(ans), [HW.c('let'), HW.c('const')]), sol: ans === 'let' ? 'The value has to change, so it needs let.' : 'The value is set once and never changes, so const is right — one less thing that can go wrong.' };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.3)) {
                        const a = rng.int(2, 9), b = rng.int(1, 9);
                        const asText = rng.bool();
                        const claim = rng.bool() ? String(a + b) : `${a}${b}`;
                        const real = asText ? `${a}${b}` : String(a + b);
                        return { q: `${HW.c(`${asText ? `"${a}"` : a} + ${b}`)} gives ${HW.c(claim)}.`, topic: 'plus', ans: HW.tf(claim === real), sol: asText ? `"${a}" is text, so + joins: "${a}${b}".` : `Two numbers, so + adds: ${a + b}.`, run: run(`console.log(${asText ? `"${a}"` : a} + ${b});`, { expr: `(__out[0] === ${JSON.stringify(claim)}) ? "True" : "False"` }) };
                    }
                    const i = rng.int(0, TF.length - 1);
                    const [s, t, why] = TF[i];
                    return { q: s, topic: 'tf:' + i, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'output-arith', name: 'Number output', level: 2,
                directions: 'What does this program print? One line per <code>console.log</code>.',
                gen(rng) {
                    const ops = [['+', (a, b) => a + b, 'adds'], ['-', (a, b) => a - b, 'subtracts'], ['*', (a, b) => a * b, 'multiplies'], ['/', (a, b) => a / b, 'divides — JavaScript has one kind of number, so you can get a decimal'], ['%', (a, b) => a % b, 'gives the remainder after dividing']];
                    const picks = rng.sample(ops, rng.int(1, 2));
                    let a, b;
                    if (picks.some(p => p[0] === '/')) { b = rng.pick([2, 4, 5]); a = rng.pick({ 2: [3, 5, 7, 9, 11, 13, 15, 8, 12], 4: [6, 10, 14, 18, 9, 3, 12, 20], 5: [3, 6, 7, 9, 11, 12, 10, 15] }[b]); }   // short decimals only
                    else { a = rng.int(2, 12); b = rng.int(1, 9); }
                    const lines = picks.map(([op]) => `console.log(a ${op} b);`);
                    const src = `let a = ${a};\nlet b = ${b};\n\n${lines.join('\n')}`;
                    const out = picks.map(([, f]) => String(f(a, b))).join('\n');
                    return { q: HW.code(src), ans: HW.text(out, [out], { exact: true }), sol: picks.map(([op, f, why]) => `${a} ${op} ${b} ${why}: ${f(a, b)}`).join('. ') + '.', run: run(src) };
                },
            },
            {
                id: 'output-string', name: 'Asking a word some questions', level: 2,
                directions: 'What does this program print? One line per <code>console.log</code>.',
                gen(rng) {
                    const w = rng.pick(WORDS);
                    const i = rng.int(0, Math.min(3, w.length - 1));
                    const sub = rng.bool() ? w.slice(rng.int(0, 2), rng.int(3, 5)) : rng.pick(['ago', 'cat', 'ant', 'ox', 'ice']);
                    const kinds = [
                        [`console.log(word.length);`, String(w.length), `length counts the letters: ${w.length}.`],
                        [`console.log(word.toUpperCase());`, w.toUpperCase(), 'toUpperCase() gives the word in capitals.'],
                        [`console.log(word[${i}]);`, w[i], `Counting from 0, letter ${i} of ${w} is ${w[i]}.`],
                        [`console.log(word.includes("${sub}"));`, String(w.includes(sub)), `includes asks whether "${sub}" appears inside "${w}": ${w.includes(sub)}.`],
                        [`console.log(word[0] + word.length);`, w[0] + w.length, `word[0] is "${w[0]}" (text) and + joins text: "${w[0]}${w.length}".`],
                    ];
                    const picks = rng.sample(kinds.slice(0, 4), rng.int(1, 2));
                    if (rng.bool(0.15)) picks.push(kinds[4]);
                    const src = `const word = "${w}";\n\n${picks.map(k => k[0]).join('\n')}`;
                    const out = picks.map(k => k[1]).join('\n');
                    return { q: HW.code(src), ans: HW.text(out, [out], { exact: true }), sol: picks.map(k => k[2]).join(' '), run: run(src) };
                },
            },
            {
                id: 'output-template', name: 'Text with holes in it', level: 2,
                directions: 'What does this program print? One line per <code>console.log</code>.',
                gen(rng) {
                    const name = rng.pick(NAMES), age = rng.int(7, 14), [item, price] = rng.pick(ITEMS), many = rng.int(2, 6), pet = rng.pick(PETS);
                    const kind = rng.int(0, 4);
                    let src, out, why;
                    if (kind === 0) { src = `const name = "${name}";\nconst age = ${age};\n\nconsole.log(\`\${name} is \${age} years old\`);`; out = `${name} is ${age} years old`; why = 'Each <code>${ }</code> hole is filled with the value of the box.'; }
                    else if (kind === 1) { src = `const name = "${name}";\nconst age = ${age};\n\nconsole.log("Hi " + name + ", you are " + age);`; out = `Hi ${name}, you are ${age}`; why = '+ glues the pieces of text and the number together.'; }
                    else if (kind === 2) { src = `const item = "${item}";\nconst price = ${price};\nconst many = ${many};\n\nconsole.log(\`\${item} x\${many}\`);\nconsole.log(\`Total: \${price * many}\`);`; out = `${item} x${many}\nTotal: ${price * many}`; why = `A hole can hold a sum: ${price} * ${many} = ${price * many}.`; }
                    else if (kind === 3) { src = `const pet = "${pet}";\nconst age = ${age};\n\nconsole.log(\`\${pet} is \${age}\`);\nconsole.log(\`\${pet} is \${age + 1} next year\`);`; out = `${pet} is ${age}\n${pet} is ${age + 1} next year`; why = `The second hole works out ${age} + 1 first, then puts ${age + 1} into the text.`; }
                    else { src = `const name = "${name}";\n\nconsole.log("Hello, name!");\nconsole.log(\`Hello, \${name}!\`);`; out = `Hello, name!\nHello, ${name}!`; why = 'Plain quotes print the word name as it is; only backticks with <code>${ }</code> fill in the value.'; }
                    return { q: HW.code(src), topic: 'tpl:' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, run: run(src) };
                },
            },
            {
                id: 'output-let', name: 'A box that changes', level: 2,
                directions: 'What does this program print? One line per <code>console.log</code>.',
                gen(rng) {
                    const v = rng.pick(VARS);
                    let x = rng.int(2, 20);
                    const steps = [];
                    const lines = [`let ${v} = ${x};`, `console.log(${v});`];
                    const out = [String(x)];
                    const n = rng.int(1, 2);
                    for (let k = 0; k < n; k++) {
                        const kind = rng.int(0, 3);
                        if (kind === 0) { const d = rng.int(1, 9); lines.push(`${v} = ${v} + ${d};`); x += d; steps.push(`add ${d}`); }
                        else if (kind === 1) { const d = rng.int(1, Math.min(9, x)); lines.push(`${v} = ${v} - ${d};`); x -= d; steps.push(`take away ${d}`); }
                        else if (kind === 2) { lines.push(`${v} = ${v} * 2;`); x *= 2; steps.push('double it'); }
                        else { const d = rng.int(1, 5); lines.push(`${v} += ${d};`); x += d; steps.push(`+= ${d} adds ${d}`); }
                        lines.push(`console.log(${v});`); out.push(String(x));
                    }
                    const src = lines.join('\n');
                    return { q: HW.code(src), ans: HW.text(out.join('\n'), [out.join('\n')], { exact: true }), sol: `Print, then ${steps.join(', then ')} — each console.log shows the box as it is at that moment.`, run: run(src) };
                },
            },
            {
                id: 'plus-trap', name: 'The plus trap', level: 2,
                directions: '<code>+</code> adds two numbers, but joins when either side is text. What comes out?',
                gen(rng) {
                    const a = rng.int(1, 9), b = rng.int(1, 9);
                    const kind = rng.int(0, 3);
                    let expr, out, why;
                    if (kind === 0) { expr = `"${a}" + ${b}`; out = `${a}${b}`; why = `"${a}" is text, so + joins: "${a}${b}".`; }
                    else if (kind === 1) { expr = `${a} + ${b}`; out = String(a + b); why = 'Two numbers, so + adds.'; }
                    else if (kind === 2) { expr = `"${a}" + "${b}"`; out = `${a}${b}`; why = 'Both are text, so + joins them.'; }
                    else { expr = `${a} + "${b}"`; out = `${a}${b}`; why = `"${b}" is text, so the whole thing turns into joining: "${a}${b}".`; }
                    const wrong = [...new Set([String(a + b), `${a}${b}`, String(a * b), `${a} + ${b}`])].filter(x => x !== out);
                    return { q: `What does ${HW.c(`console.log(${expr});`)} print?`, topic: 'pt:' + kind, ans: HW.mc(rng, out, rng.sample(wrong, 3), { inline: true }), sol: why, run: run(`console.log(${expr});`) };
                },
            },
            {
                id: 'fix-js', name: 'Fix the JavaScript', level: 2,
                directions: 'Each snippet has one mistake. Rewrite it correctly.',
                gen(rng) {
                    const name = rng.pick(NAMES), w = rng.pick(WORDS), v = rng.pick(VARS), n = rng.int(1, 50), note = rng.pick(NOTES);
                    const kind = rng.int(0, 6);
                    let broken, fixed, why;
                    switch (kind) {
                        case 0: broken = `print("${w}");`; fixed = `console.log("${w}");`; why = 'JavaScript prints with console.log, not print.'; break;
                        case 1: broken = `console.log(${name});`; fixed = `console.log("${name}");`; why = `Without quotes, ${name} is a variable name — and there is no such box. Text needs quotes.`; break;
                        case 2: broken = `const ${v} = ${n};\n${v} = ${v} + 1;`; fixed = `let ${v} = ${n};\n${v} = ${v} + 1;`; why = 'A const cannot change; a box that changes needs let.'; break;
                        case 3: broken = `# ${note}\nconsole.log(${n});`; fixed = `// ${note}\nconsole.log(${n});`; why = 'JavaScript comments start with //.'; break;
                        case 4: broken = `const word = "${w}";\nconsole.log(word.length());`; fixed = `const word = "${w}";\nconsole.log(word.length);`; why = 'length is a fact about the text, so no brackets.'; break;
                        case 5: broken = `const word = "${w}";\nconsole.log(word.toUpperCase);`; fixed = `const word = "${w}";\nconsole.log(word.toUpperCase());`; why = 'toUpperCase is something you ask the text to do, so it needs brackets.'; break;
                        default: broken = `const name = "${name}";\nconsole.log("Hi \${name}");`; fixed = `const name = "${name}";\nconsole.log(\`Hi \${name}\`);`; why = 'The <code>${ }</code> holes only work inside backticks, not ordinary quotes.'; break;
                    }
                    return { q: HW.code(broken), topic: 'fix:' + kind, ans: HW.rewrite(fixed, [fixed], { lines: fixed.includes('\n') ? 3 : 2 }), sol: why };
                },
            },
            {
                id: 'error-or-not', name: 'Does it run?', level: 3,
                directions: 'Does this program run, and if so what does it print? Choose the best answer.',
                gen(rng) {
                    const v = rng.pick(VARS), n = rng.int(1, 30), d = rng.int(1, 9), w = rng.pick(WORDS);
                    const kind = rng.int(0, 3);
                    let src, ok, out, why;
                    if (kind === 0) { src = `const ${v} = ${n};\n${v} = ${v} + ${d};\nconsole.log(${v});`; ok = false; why = `${v} is a const, so giving it a new value is an error.`; }
                    else if (kind === 1) { src = `let ${v} = ${n};\n${v} = ${v} + ${d};\nconsole.log(${v});`; ok = true; out = String(n + d); why = `${v} is a let, so it can change: ${n} + ${d} = ${n + d}.`; }
                    else if (kind === 2) { src = `const word = "${w}";\nword = word.toUpperCase();\nconsole.log(word);`; ok = false; why = 'word is a const; putting a new value in it is an error.'; }
                    else { src = `let word = "${w}";\nword = word.toUpperCase();\nconsole.log(word);`; ok = true; out = w.toUpperCase(); why = 'word is a let, so it can take the new, capitalised value.'; }
                    const good = ok ? `Runs fine and prints ${out}` : 'Error — a const cannot be given a new value';
                    const wrong = ok ? ['Error — a const cannot be given a new value', `Runs fine and prints ${kind === 1 ? n : w}`, `Runs fine and prints ${kind === 1 ? n * d : w[0]}`] : [`Runs fine and prints ${kind === 0 ? n + d : w.toUpperCase()}`, `Runs fine and prints ${kind === 0 ? n : w}`, 'Error — console.log cannot print a number'];
                    return { q: HW.code(src), topic: 'eon:' + kind, ans: HW.mc(rng, good, wrong, { exact: true }), sol: why, run: run(src, { expr: '__error' }) };
                },
            },
            {
                id: 'predict', name: 'Tricky output', level: 3,
                directions: 'What does this program print? Think carefully — one line per <code>console.log</code>.',
                gen(rng) {
                    const a = rng.int(1, 9), b = rng.int(1, 9), c = rng.int(1, 9), w = rng.pick(WORDS), name = rng.pick(NAMES);
                    const kind = rng.int(0, 5);
                    let src, out, why;
                    if (kind === 0) { src = `console.log(${a} + ${b} + "${c}");`; out = `${a + b}${c}`; why = `Left to right: ${a} + ${b} is ${a + b}, then a number next to text joins: "${a + b}${c}".`; }
                    else if (kind === 1) { src = `console.log("${a}" + ${b} + ${c});`; out = `${a}${b}${c}`; why = `Left to right: "${a}" + ${b} joins to "${a}${b}", and then + ${c} joins again.`; }
                    else if (kind === 2) { src = `const word = "${w}";\nconsole.log(word[word.length - 1]);`; out = w[w.length - 1]; why = `length is ${w.length}, and counting starts at 0, so the last letter is at ${w.length - 1}.`; }
                    else if (kind === 3) { src = `const a = ${a};\nconst b = ${b};\nconsole.log(\`\${a} + \${b}\`);\nconsole.log(\`\${a + b}\`);`; out = `${a} + ${b}\n${a + b}`; why = 'The first line has two holes with a plus sign between them as text; the second works out the sum inside one hole.'; }
                    else if (kind === 4) { src = `const word = "${HW.cap(w)}";\nconsole.log(word.includes("${w}"));\nconsole.log(word.toUpperCase().includes("${w.slice(0, 3).toUpperCase()}"));`; out = `false\ntrue`; why = `Capitals matter: "${w}" is not inside "${HW.cap(w)}", but after toUpperCase() the capital letters match.`; }
                    else { src = `const name = "${name}";\nconsole.log(name.length + ${a});\nconsole.log(name + ${a});`; out = `${name.length + a}\n${name}${a}`; why = `length is a number, so ${name.length} + ${a} adds; name is text, so name + ${a} joins.`; }
                    return { q: HW.code(src), topic: 'pred:' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, run: run(src) };
                },
            },
            {
                id: 'write', name: 'Write the JavaScript', level: 3,
                directions: 'Write the code in the box. Use console.log for every line of output.',
                gen(rng) {
                    const name = rng.pick(NAMES), age = rng.int(7, 14), pet = rng.pick(PETS), [item, price] = rng.pick(ITEMS), many = rng.int(2, 6), w = rng.pick(WORDS), v = rng.pick(VARS), n = rng.int(2, 20);
                    const kind = rng.int(0, 3);
                    if (kind === 0) return { q: `Make a ${HW.c('const')} called ${HW.c('name')} holding ${HW.c(`"${name}"`)} and a ${HW.c('const')} called ${HW.c('age')} holding ${HW.c(age)}, then print exactly ${HW.c(`${name} is ${age} years old`)} using backticks and ${HW.c('${ }')} — not +.`, topic: 'w:' + kind, ans: HW.open(HW.code(`const name = "${name}";\nconst age = ${age};\nconsole.log(\`\${name} is \${age} years old\`);`), ['Two const boxes', 'Backticks with ${name} and ${age}', 'Prints the exact words'], { grid: true, lines: 4 }) };
                    if (kind === 1) return { q: `Make ${HW.c(`let ${v} = ${n}`)}. Print it. Add ${many} to it and print it again. Double it and print it a third time.`, topic: 'w:' + kind, ans: HW.open(HW.code(`let ${v} = ${n};\nconsole.log(${v});\n${v} = ${v} + ${many};\nconsole.log(${v});\n${v} = ${v} * 2;\nconsole.log(${v});`), ['let, because the box changes', `Prints ${n}, ${n + many}, ${(n + many) * 2}`, 'Three console.log lines'], { grid: true, lines: 6 }) };
                    if (kind === 2) return { q: `Make ${HW.c(`const word = "${w}"`)}. Print its length, then the whole word in capitals, then its first letter — three lines.`, topic: 'w:' + kind, ans: HW.open(HW.code(`const word = "${w}";\nconsole.log(word.length);\nconsole.log(word.toUpperCase());\nconsole.log(word[0]);`), ['length with no brackets', 'toUpperCase() with brackets', 'word[0] for the first letter'], { grid: true, lines: 5 }) };
                    return { q: `${HW.c(`const item = "${item}"`)}, ${HW.c(`const price = ${price}`)}, ${HW.c(`const many = ${many}`)}. Print exactly two lines: ${HW.c(`${item} x${many}`)} and ${HW.c(`Total: ${price * many}`)}. Work the total out with ${HW.c('*')} — do not type ${price * many} yourself.`, topic: 'w:' + kind, ans: HW.open(HW.code(`const item = "${item}";\nconst price = ${price};\nconst many = ${many};\nconsole.log(\`\${item} x\${many}\`);\nconsole.log(\`Total: \${price * many}\`);`), ['Three const boxes', 'Backticks with holes', 'price * many inside the hole'], { grid: true, lines: 6 }) };
                },
            },
        ],
        assignment: [['py-to-js', 5], ['let-const', 5], ['tf', 4], ['output-arith', 4], ['output-string', 4], ['output-template', 4], ['output-let', 3], ['plus-trap', 3], ['fix-js', 6], ['error-or-not', 3], ['predict', 5], ['write', 4]],
    });
})();
