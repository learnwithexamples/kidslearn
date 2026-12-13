/* Homework: Your First Program — python/getting-started.html
   print(), strings in quotes, comments, top-to-bottom order, commas / sep / end, common beginner bugs. */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const ANIMALS = ['cat', 'dog', 'owl', 'frog', 'panda', 'tiger', 'rabbit', 'parrot', 'turtle', 'horse', 'goat', 'lizard'];
    const FOODS = ['pizza', 'tacos', 'noodles', 'mango', 'soup', 'rice', 'pancakes', 'apples', 'curry', 'bread'];
    const LINES = ['Hello, World!', 'Python is fun', 'I love coding', 'Good morning', 'See you soon', 'Keep going', 'Code every day', 'Robots are cool', 'Rain, rain, go away', 'One step at a time', 'Hi there', 'Have a nice day', 'Ready, set, go', 'The end', 'Welcome back', 'Nice work'];
    const WORDS = ['score', 'name', 'total', 'age', 'hello', 'pizza', 'cat', 'sum', 'answer', 'dog'];

    const S = s => `"${s}"`;
    const join = lines => lines.join('\n');

    // A short program: 2–4 prints built from the banks, optional comment lines.
    function program(rng) {
        const name = rng.pick(NAMES), animal = rng.pick(ANIMALS), food = rng.pick(FOODS);
        const picks = rng.sample(LINES, 3);
        const t = rng.int(0, 7);
        let src, out;
        switch (t) {
            case 0: src = [`print(${S(picks[0])})`, `print(${S(picks[1])})`]; out = [picks[0], picks[1]]; break;
            case 1: src = [`print(${S('My name is ' + name)})`, `print(${S('I have a ' + animal)})`, `print(${S('I love ' + food)})`]; out = [`My name is ${name}`, `I have a ${animal}`, `I love ${food}`]; break;
            case 2: src = [`# ${rng.pick(['my first program', 'a tiny poem', 'print two lines', 'homework'])}`, `print(${S(picks[0])})`, `print(${S(picks[1])})`]; out = [picks[0], picks[1]]; break;
            case 3: src = [`print(${S(picks[0])})`, `# print(${S(picks[1])})`, `print(${S(picks[2])})`]; out = [picks[0], picks[2]]; break;
            case 4: src = [`print(${S(picks[0])})  # ${rng.pick(['say hi', 'line one', 'first', 'greeting'])}`, `print(${S(picks[1])})`]; out = [picks[0], picks[1]]; break;
            case 5: src = [`print('${picks[0]}')`, `print(${S(picks[1])})`, `print('${picks[2]}')`]; out = [picks[0], picks[1], picks[2]]; break;
            case 6: { const a = rng.int(2, 9), b = rng.int(2, 9); src = [`print(${S(name + ' is here')})`, `print(${a} * ${b})`, `print(${S(a + ' * ' + b)})`]; out = [`${name} is here`, String(a * b), `${a} * ${b}`]; break; }
            default: src = [`print(${S(picks[0])})`, `print()`, `print(${S(picks[1])})`]; out = [picks[0], '', picks[1]]; break;
        }
        return { src: join(src), out: join(out) };
    }

    // A broken print line built from a message and a kind of mistake: { bad, fixed, why }
    const BUG_KINDS = [
        ['noclose', m => `print("${m})`, 'the closing quotation mark is missing'],
        ['noopen', m => `print(${m}")`, 'the opening quotation mark is missing'],
        ['noparen', m => `print "${m}"`, 'the parentheses are missing'],
        ['capital', m => `Print("${m}")`, 'Python is case-sensitive: it must be lowercase print'],
        ['caps', m => `PRINT("${m}")`, 'Python is case-sensitive: it must be lowercase print'],
        ['noclosep', m => `print("${m}"`, 'the closing parenthesis is missing'],
        ['mixed', m => `print('${m}")`, 'the quotes do not match: both must be the same kind'],
        ['mixed2', m => `print("${m}')`, 'the quotes do not match: both must be the same kind'],
        ['spell', m => `prin("${m}")`, 'print is spelled wrong'],
        ['spell2', m => `pirnt("${m}")`, 'print is spelled wrong'],
        ['noquotes', m => `print(${m})`, 'text must be inside quotation marks'],
        ['extra', m => `print("${m}"))`, 'there is one closing parenthesis too many'],
    ];
    const makeBug = rng => {
        const [, make, why] = rng.pick(BUG_KINDS);
        const m = rng.pick(LINES).replace(/[,!]/g, '');
        return { bad: make(m), fixed: `print("${m}")`, why, msg: m };
    };
    const GOOD = ['print("Hi")', 'print(\'Hello\')', 'print("Good morning")', 'print(7 * 6)', 'print("Welcome", "back")', 'print("See you soon")', 'print(100 - 45)', 'print("The end")', 'print("Keep going!")', 'print("Hi", "there")'];

    const TF = [
        ['A line that starts with # is a comment, and Python skips it.', true, 'Comments are notes for people; Python ignores them.'],
        ['print and Print mean the same thing in Python.', false, 'Python is case-sensitive, so only lowercase print works.'],
        ['Text inside quotation marks is called a string.', true, 'Quotes mark plain text, which Python calls a string.'],
        ['Python runs the lines of a program from top to bottom.', true, 'A computer does what you tell it, in order, one line at a time.'],
        ['Each print() shows its message on its own line.', true, 'print() ends with a new line unless you change end.'],
        ['You can start a string with a double quote and end it with a single quote.', false, 'The quotes must match: both double or both single.'],
        ['print("2 + 2") shows 4 on the screen.', false, 'With quotes it is plain text, so it prints 2 + 2 exactly.'],
        ['print(2 + 2) shows 4 on the screen.', true, 'Without quotes Python works out the math first.'],
        ['Python is one of the easiest programming languages to read.', true, 'Python is famous for being easy to read.'],
        ['A computer guesses what you meant when a line has a typo.', false, 'A computer does exactly what you type; a typo is an error.'],
        ['Code is a set of instructions you give to a computer.', true, 'That is what code is: instructions in a language the computer understands.'],
        ['The message you want to print goes inside the parentheses of print().', true, 'print() needs parentheses around what it shows.'],
        ['You can add a comment at the end of a line of code with #.', true, 'Everything after # on that line is ignored.'],
        ['print("Hi) is a correct line of Python.', false, 'The closing quotation mark is missing.'],
        ['A comment makes the program run faster.', false, 'Comments change nothing when the program runs; they are notes for people.'],
        ['print() with nothing inside prints an empty line.', true, 'An empty print() just moves to the next line.'],
        ['Single quotes and double quotes can both make a string.', true, 'Either kind works as long as the pair matches.'],
        ['Python shows the # comment on the screen when the program runs.', false, 'Comments never appear in the output.'],
        ['print(hello) and print("hello") do the same thing.', false, 'Without quotes Python looks for a variable called hello and finds none.'],
        ['Forgetting one parenthesis stops the program from running.', true, 'Unbalanced parentheses are a SyntaxError.'],
        ['Python prints the lines in the order you write them.', true, 'Lines run top to bottom, so the output is in the same order.'],
        ['You must write Hello, World! as your first program or Python will not work.', false, 'It is a tradition, not a rule.'],
        ['print("Hi", "there") shows Hi there with a space between the words.', true, 'A comma between pieces adds a space.'],
        ['print(3 * 4) shows 3 * 4 on the screen.', false, 'Without quotes Python does the math and shows 12.'],
        ['A string can contain spaces and punctuation.', true, 'Anything between the quotes is part of the string.'],
        ['print(\'Hello\') is wrong because it uses single quotes.', false, 'Single quotes are fine as long as both quotes match.'],
        ['If one line of a program has a typo, Python fixes it for you.', false, 'Python stops with an error; you must fix it yourself.'],
        ['The computer reads a comment and follows its instructions.', false, 'Comments are for people; the computer skips them.'],
        ['Two print() lines in a row make two lines of output.', true, 'Each print() ends its own line.'],
        ['The parentheses in print() are optional.', false, 'print needs its parentheses; print "Hi" is an error.'],
        ['print("5" , "5") and print(5 + 5) print the same thing.', false, 'The first prints 5 5; the second prints 10.'],
        ['A good comment explains what a line of code does.', true, 'Comments are notes that explain the code to people.'],
    ];

    HW.register({
        id: 'python/getting-started',
        subject: 'Python', icon: '🐍', title: 'Your First Program',
        page: 'python/getting-started.html',
        color: '#2b8a3e',
        reminder: 'print() shows text on the screen. Text inside matching quotes is a string and prints exactly. A line that starts with # is a comment that Python skips. Lines run top to bottom.',
        practice: [
            {
                id: 'print-output', name: 'What does it print?', level: 1,
                directions: 'Write exactly what the program prints, one line of output per line. (Remember: Python skips comments.)',
                gen(rng) {
                    const { src, out } = program(rng);
                    const hasComment = /#/.test(src);
                    return {
                        q: HW.code(src), py: src, expect: out, topic: 'prog:' + out.split('\n')[0],
                        ans: HW.text(out, [out], { exact: true }),
                        sol: hasComment ? 'Each print() makes one line; the comment after # is skipped.' : /\d \* \d/.test(src) ? 'Without quotes Python does the math; with quotes it prints the text exactly.' : /print\(\)\n/.test(src + '\n') ? 'An empty print() makes an empty line.' : 'Each print() shows its text on its own line, in order.',
                    };
                },
            },
            {
                id: 'quotes-or-not', name: 'Quotes or no quotes?', level: 1,
                directions: 'Choose what the line prints.',
                gen(rng) {
                    const a = rng.int(2, 9), b = rng.int(2, 9), w = rng.pick(WORDS);
                    const op = rng.pick(['+', '*', '-']);
                    const val = op === '+' ? a + b : op === '*' ? a * b : a - b;
                    const kind = rng.int(0, 3);
                    let line, right, wrongs, sol;
                    if (kind === 0) { line = `print("${a} ${op} ${b}")`; right = `${a} ${op} ${b}`; wrongs = [String(val), `"${a} ${op} ${b}"`, 'an error message']; sol = 'Inside quotes it is a string, so Python prints the characters exactly.'; }
                    else if (kind === 1) { line = `print(${a} ${op} ${b})`; right = String(val); wrongs = [`${a} ${op} ${b}`, `"${val}"`, 'an error message']; sol = 'Without quotes Python works out the math first and prints the answer.'; }
                    else if (kind === 2) { line = `print("${w}")`; right = w; wrongs = [`"${w}"`, 'an error message', `${w}()`]; sol = 'The quotes are not printed; only the text between them is.'; }
                    else { line = `print("${a}", "${op}", "${b}")`; right = `${a} ${op} ${b}`; wrongs = [String(val), `${a}${op}${b}`, `"${a}", "${op}", "${b}"`]; sol = 'Commas separate several pieces, and Python puts a space between them.'; }
                    const py = line, expect = right;
                    return { q: HW.c(line), py, expect, topic: 'q:' + line, ans: HW.mc(rng, right, wrongs, { inline: true, exact: true }), sol };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'spot-the-bug', name: 'Spot the bug', level: 2,
                directions: 'One of these lines has a mistake. Which one?',
                gen(rng) {
                    const { bad, why } = makeBug(rng);
                    const good = rng.sample(GOOD, 3).map(HW.c);
                    return { q: 'Which line will <b>not</b> run?', topic: 'bug:' + bad, pyFails: bad, ans: HW.mc(rng, HW.c(bad), good, { exact: true }), sol: `In ${HW.c(bad)} ${why}.` };
                },
            },
            {
                id: 'fix-the-line', name: 'Fix the line', level: 2,
                directions: 'Rewrite the line so that it runs. Keep the same message.',
                gen(rng) {
                    const { bad, fixed, why, msg } = makeBug(rng);
                    const alt = `print('${msg}')`;
                    return { q: HW.c(bad), topic: 'bug:' + bad, pyFails: bad, py: fixed, expect: msg, ans: HW.rewrite(fixed, [fixed, alt]), sol: `${HW.cap(why)}.` };
                },
            },
            {
                id: 'print-math', name: 'Python the calculator', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const a = rng.int(2, 12), b = rng.int(2, 12), c = rng.int(10, 99), d = rng.int(1, 9);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { src = `print(${a} * ${b})\nprint(${c} + ${d})`; out = `${a * b}\n${c + d}`; sol = 'No quotes, so Python works out each answer and prints it.'; }
                    else if (t === 1) { src = `print(${c} - ${d})\nprint("${c} - ${d}")`; out = `${c - d}\n${c} - ${d}`; sol = 'The first line is math; the second is a string printed exactly.'; }
                    else if (t === 2) { src = `print("${a} + ${b} =", ${a} + ${b})`; out = `${a} + ${b} = ${a + b}`; sol = 'The string prints exactly, then a space, then the answer of the math.'; }
                    else { src = `print(${a} + ${b})\nprint(${a}, ${b})`; out = `${a + b}\n${a} ${b}`; sol = 'A plus sign adds; a comma prints both numbers with a space between.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'math:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'commas-sep-end', name: 'Commas, sep and end', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const n1 = rng.int(2, 9), n2 = rng.int(2, 9), a1 = rng.pick(ANIMALS), a2 = rng.pick(ANIMALS.filter(x => x !== a1));
                    const words = rng.sample(['Ready', 'Set', 'Go', 'One', 'Two', 'Three', 'Red', 'Blue', 'Up', 'Down', 'Left', 'Right'], 3);
                    const sep = rng.pick(['-', '/', '*', '.', '+', ':']);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { src = `print("I have", ${n1}, "${a1}s and", ${n2}, "${a2}s")`; out = `I have ${n1} ${a1}s and ${n2} ${a2}s`; sol = 'Commas glue the pieces together with one space between each.'; }
                    else if (t === 1) { src = `print("${words[0]}", "${words[1]}", "${words[2]}", sep="${sep}")`; out = words.join(sep); sol = `sep="${sep}" puts ${sep} between the pieces instead of a space.`; }
                    else if (t === 2) { src = `print("${words[0]}", end=" ")\nprint("${words[1]}", end=" ")\nprint("${words[2]}")`; out = words.join(' '); sol = 'end=" " keeps printing on the same line, so all three land on one line.'; }
                    else { const y = rng.int(2020, 2030), m = rng.int(1, 12), d = rng.int(10, 28); src = `print(${y}, ${m}, ${d}, sep="${sep}")`; out = [y, m, d].join(sep); sol = `sep="${sep}" goes between the three numbers.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'sep:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'order', name: 'Put the lines in order', level: 2,
                directions: 'The lines of a program got shuffled. Write the letters in the order that makes the program print the output shown.',
                gen(rng) {
                    for (;;) {
                        const want = rng.sample(LINES, rng.int(3, 4));
                        const lines = want.map(l => `print("${l}")`);
                        const letters = 'ABCD'.slice(0, lines.length).split('');
                        const label = rng.shuffle(letters);            // label[i] = the letter shown next to program line i
                        if (label.join('') === letters.join('')) continue;   // already in order: shuffle again
                        const shown = letters.map(L => `${L}. ${lines[label.indexOf(L)]}`);
                        return {
                            q: `Output:${HW.code(want.join('\n'))}Shuffled lines:${HW.code(shown.join('\n'))}`, topic: 'order:' + want[0],
                            ans: HW.seq(label), sol: 'Python prints top to bottom, so the lines must appear in the same order as the output.',
                        };
                    }
                },
            },
            {
                id: 'error-type', name: 'What will Python say?', level: 3,
                directions: 'When this line runs, what happens? Choose the best answer.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let line, right, sol, expect;
                    const NAME_BUGS = [['Print("Hi")', 'Print'], ['print(Hello)', 'Hello'], ['prnt("Go")', 'prnt'], ['print(welcome)', 'welcome'], ['pint("Hi")', 'pint'], ['print(Maya)', 'Maya']];
                    const SYNTAX_BUGS = ['print("Hi)', 'print "Hello"', 'print("Go"', 'print(\'Bye")', 'print("Hi"))', 'print(Hello world)'];
                    if (t === 0) { const [l, nm] = rng.pick(NAME_BUGS); line = l; right = 'NameError'; expect = 'ERROR:NameError'; sol = `Python looks for something called ${nm} and cannot find it; the line itself is well-formed, so it is a NameError.`; }
                    else if (t === 1) { line = rng.pick(SYNTAX_BUGS); right = 'SyntaxError'; expect = 'ERROR:SyntaxError'; sol = 'The line is not written correctly (quotes or parentheses), so Python cannot even read it: SyntaxError.'; }
                    else { const w = rng.pick(LINES); line = rng.bool() ? `print("${w}")` : `print('${w}')`; right = `No error: it prints ${w}`; expect = w; sol = 'The quotes match and the parentheses are there, so it runs and prints the text.'; }
                    const words = line.match(/[A-Za-z][A-Za-z ,!]*/g) || ['print', 'Hi']; const msg = (words[1] || 'Hi').trim();
                    const wrong = ['NameError', 'SyntaxError', `No error: it prints ${msg}`].filter(x => x !== right).slice(0, 2);
                    if (right.startsWith('No error')) wrong.push('No error: it prints nothing');
                    return { q: HW.c(line), py: line, expect, topic: 'err:' + line, ans: HW.mc(rng, right, wrong, { exact: true }), sol };
                },
            },
            {
                id: 'count-output', name: 'Count the lines', level: 3,
                directions: 'How many lines of output does the program show? Write the number.',
                gen(rng) {
                    const picks = rng.sample(LINES, 5);
                    const k = rng.int(2, 4);                   // real prints
                    const cm = rng.int(1, 3);                  // comment lines
                    const parts = [];
                    for (let i = 0; i < k; i++) parts.push({ s: `print("${picks[i]}")`, p: true });
                    for (let i = 0; i < cm; i++) parts.push({ s: `# print("${picks[(k + i) % 5]}")`, p: false });
                    if (rng.bool(0.4)) parts.push({ s: `# ${rng.pick(['note to self', 'TODO: more lines', 'written by me'])}`, p: false });
                    const src = rng.shuffle(parts).map(x => x.s).join('\n');
                    const out = parts.filter(x => x.p).map(x => x.s.slice(7, -2)).join('\n');
                    const n = k;
                    const outOrdered = src.split('\n').filter(l => !l.startsWith('#')).map(l => l.slice(7, -2)).join('\n');
                    void out;
                    return { q: HW.code(src), py: src, expect: outOrdered, topic: 'count:' + src.slice(0, 20), ans: HW.text(String(n), [String(n), `${n} lines`, `${n} line`]), sol: `Only the ${n} print() lines run; the ${parts.length - n} line(s) starting with # are comments.` };
                },
            },
            {
                id: 'write-program', name: 'Write the program', level: 3,
                directions: 'Write a Python program that prints exactly this output. Use one print() per line.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    const name = rng.pick(NAMES), animal = rng.pick(ANIMALS), food = rng.pick(FOODS);
                    let out, src, extra = [];
                    if (t === 0) { out = `My name is ${name}\nI have a pet ${animal}\nI love ${food}`; src = out.split('\n').map(l => `print("${l}")`).join('\n'); }
                    else if (t === 1) { const n = rng.int(3, 5); const rows = []; for (let i = 1; i <= n; i++) rows.push('*'.repeat(i)); out = rows.join('\n'); src = rows.map(r => `print("${r}")`).join('\n'); }
                    else { const a = rng.int(2, 9), b = rng.int(2, 9); out = `${a} times ${b} is\n${a * b}`; src = `print("${a} times ${b} is")\nprint(${a} * ${b})`; extra = ['The second line uses math without quotes (or the number itself)']; }
                    if (rng.bool(0.5)) { src = `# ${rng.pick(['my program', 'homework', 'three lines'])}\n` + src; extra.push('Has a comment line that starts with #'); }
                    return {
                        q: (extra.some(e => /comment/.test(e)) ? 'Add one comment line too. ' : '') + HW.code(out), topic: 'write:' + out.slice(0, 15),
                        ans: HW.open(HW.code(src), ['One print() per output line', 'Quotation marks match', 'Spelling and capitals match the output', ...extra], { grid: true, lines: 5 }),
                    };
                },
            },
        ],
        assignment: [['print-output', 6], ['quotes-or-not', 6], ['true-false', 3], ['spot-the-bug', 5], ['fix-the-line', 5], ['print-math', 5], ['commas-sep-end', 5], ['order', 5], ['error-type', 4], ['count-output', 3], ['write-program', 3]],
    });
})();
