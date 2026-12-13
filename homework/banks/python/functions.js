/* Homework: Functions — python/functions.html
   def name(): with a colon and indentation; define then call; parameters; several parameters; return vs print;
   storing a returned value; functions calling functions; return early; default values. */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const FUNCS = ['greet', 'cheer', 'hello', 'wave', 'sing', 'welcome'];
    const MSGS = ['Hello there!', 'Have a great day!', 'Welcome to Python!', 'Go team!', 'Nice to see you!', 'Keep coding!'];
    const pyf = n => (Number.isInteger(n) ? n + '.0' : String(n));
    const codeB = src => '<pre class="hw-code">' + String(src).replace(/^\n+|\n+$/g, '').split('___').map(HW.esc).join(HW.blank) + '</pre>';   // code block with a blank

    const TF = [
        ['A function is a reusable block of code with a name.', true, 'Write it once, call it as often as you like.'],
        ['You create a function with the keyword def.', true, 'def greet(): starts a function definition.'],
        ['Writing def greet(): runs the code inside right away.', false, 'Defining only creates the function; nothing runs until you call greet().'],
        ['To call a function named greet you write greet().', true, 'The parentheses make the call.'],
        ['print() and len() are built-in functions.', true, 'You have been calling functions since lesson 1.'],
        ['A parameter lets you pass information into a function.', true, 'def greet(name): takes a name each time it is called.'],
        ['A function can have more than one parameter.', true, 'def add(a, b): has two.'],
        ['return sends a value back to where the function was called.', true, 'total = add(3, 4) stores the returned 7.'],
        ['print and return do the same thing.', false, 'print shows a value on screen; return hands it back to be used.'],
        ['A function must always have a return.', false, 'A function that only prints does not need return.'],
        ['The def line must end with a colon.', true, 'Just like if, for and while.'],
        ['The body of a function must be indented.', true, 'Indentation shows which lines belong to the function.'],
        ['You can call the same function many times.', true, 'That is the point: write once, use everywhere.'],
        ['After return, the rest of the function body is skipped.', true, 'return ends the function immediately.'],
        ['You must define a function before you call it.', true, 'Calling a name Python has not seen yet is a NameError.'],
        ['greet without parentheses calls the function.', false, 'Without () nothing happens; greet() makes the call.'],
        ['A function can call another function.', true, 'quadruple(n) can return double(double(n)).'],
        ['A parameter can have a default value, like greeting="Hello".', true, 'The default is used when no value is passed.'],
        ['def add(a, b): return a + b, then add(2, 3) gives 5.', true, 'a is 2, b is 3, and 2 + 3 is returned.'],
        ['The names you pass in must match the parameter names.', false, 'greet("Maya") works even though the parameter is called name.'],
        ['A function that returns nothing gives back None.', true, 'Storing its result shows None.'],
        ['Functions make big programs easier to fix.', true, 'Fix it in one place and every call is fixed.'],
        ['You can store what a function returns in a variable.', true, 'result = area(4, 5).'],
        ['A function can return True or False.', true, 'is_even(n) returns n % 2 == 0.'],
        ['Calling add(3, 4) with def add(a, b): makes a = 3 and b = 4.', true, 'Values are matched in order.'],
        ['A function name follows the same rules as a variable name.', true, 'Letters, digits and underscores; no spaces.'],
        ['Code after a function definition is skipped forever.', false, 'Only the indented body belongs to the function; the rest runs normally.'],
        ['print(add(2, 2)) prints the value add returns.', true, 'The call happens first, then print shows the result.'],
        ['A function with two parameters can be called with one value.', false, 'That is a TypeError, unless the other has a default.'],
        ['def is short for "define".', true, 'You are defining a new command.'],
    ];

    HW.register({
        id: 'python/functions',
        subject: 'Python', icon: '🧰', title: 'Functions',
        page: 'python/functions.html',
        color: '#364fc7',
        reminder: 'def name(parameters): creates a function; nothing runs until you call it with name(...). Parameters bring values in; return sends a value back so you can store or print it. print only shows; return gives back.',
        practice: [
            {
                id: 'call-output', name: 'Define, then call', level: 1,
                directions: 'Write exactly what the program prints. If it prints nothing, write "nothing".',
                gen(rng) {
                    const f = rng.pick(FUNCS), msgs = rng.sample(MSGS, 2);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { const k = rng.int(2, 3); src = `def ${f}():\n    print("${msgs[0]}")\n${Array(k).fill(`${f}()`).join('\n')}`; out = Array(k).fill(msgs[0]).join('\n'); sol = `The body runs once for every call: ${k} calls, ${k} lines.`; }
                    else if (t === 1) { src = `def ${f}():\n    print("${msgs[0]}")\n    print("${msgs[1]}")\n${f}()`; out = msgs.join('\n'); sol = 'One call runs both prints inside the function.'; }
                    else if (t === 2) { src = `def ${f}():\n    print("${msgs[0]}")\nprint("${msgs[1]}")`; out = msgs[1]; sol = `${f} is defined but never called, so only the last line prints.`; }
                    else { src = `def ${f}():\n    print("${msgs[0]}")`; out = ''; sol = 'def only creates the function; without a call nothing runs.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'co:' + t + msgs[0], ans: out ? HW.text(out, [out], { exact: true }) : HW.text('nothing', ['nothing', 'none', 'no output']), sol };
                },
            },
            {
                id: 'vocab', name: 'Function words', level: 1,
                directions: 'Choose the answer.',
                gen(rng) {
                    const f = rng.pick(FUNCS), p = rng.pick(['name', 'word', 'who', 'person']), arg = rng.pick(NAMES);
                    const src = `def ${f}(${p}):\n    print(f"Hi, {${p}}!")\n${f}("${arg}")`;
                    const t = rng.int(0, 4);
                    if (t === 0) return { q: `${HW.code(src)}Which word is the <b>parameter</b>?`, topic: 'vo:param', ans: HW.mc(rng, HW.c(p), [HW.c(f), HW.c(arg), HW.c('def')], { inline: true, exact: true }), sol: `${p} is the name inside the parentheses of def; it receives the value passed in.` };
                    if (t === 1) return { q: `${HW.code(src)}Which line <b>calls</b> the function?`, topic: 'vo:call', ans: HW.mc(rng, HW.c(`${f}("${arg}")`), [HW.c(`def ${f}(${p}):`), HW.c(`print(f"Hi, {${p}}!")`), HW.c(`${f}`)], { exact: true }), sol: 'A call is the function name followed by parentheses with the values to pass in.' };
                    if (t === 2) return { q: `${HW.code(src)}What value does ${HW.c(p)} hold while the function runs?`, topic: 'vo:value', py: src, expect: `Hi, ${arg}!`, ans: HW.mc(rng, HW.c(`"${arg}"`), [HW.c(`"${p}"`), HW.c(`"${f}"`), HW.c('Hi')], { inline: true, exact: true }), sol: `The value in the call, "${arg}", is handed to the parameter ${p}.` };
                    if (t === 3) return { q: 'Which keyword <b>creates</b> a function?', topic: 'vo:def', ans: HW.mc(rng, HW.c('def'), [HW.c('return'), HW.c('call'), HW.c('function')], { inline: true, exact: true }), sol: 'def starts a function definition.' };
                    return { q: 'Which keyword sends a value <b>back</b> from a function?', topic: 'vo:return', ans: HW.mc(rng, HW.c('return'), [HW.c('print'), HW.c('def'), HW.c('back')], { inline: true, exact: true }), sol: 'return hands a result back to the caller.' };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'param-trace', name: 'Parameters', level: 2,
                directions: 'Write exactly what the program prints, one line per print().',
                gen(rng) {
                    const f = rng.pick(FUNCS), [a, b] = rng.sample(NAMES, 2);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { const g = rng.pick(['Hello', 'Hi', 'Welcome', 'Hey']); src = `def ${f}(name):\n    print(f"${g}, {name}!")\n${f}("${a}")\n${f}("${b}")`; out = `${g}, ${a}!\n${g}, ${b}!`; sol = 'Each call hands a different name to the parameter.'; }
                    else if (t === 1) { const x = rng.int(2, 9), y = rng.int(2, 9); src = `def add(a, b):\n    print(a + b)\nadd(${x}, ${y})\nadd(${x}, ${x})`; out = `${x + y}\n${x * 2}`; sol = `First a=${x}, b=${y}; then a=${x}, b=${x}.`; }
                    else if (t === 2) { const n = rng.int(2, 5); src = `def shout(word):\n    print(word.upper() + "!")\nshout("${a.toLowerCase()}")\nshout("go" * ${n})`; out = `${a.toUpperCase()}!\n${'GO'.repeat(n)}!`; sol = 'The parameter word gets each value; .upper() makes it capitals and + "!" adds the mark.'; }
                    else { const x = rng.int(2, 6); src = `def repeat(text, times):\n    print(text * times)\nrepeat("${a[0]}", ${x})\nrepeat("ab", 2)`; out = `${a[0].repeat(x)}\nabab`; sol = 'Two parameters: the string and how many times to repeat it.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'pt:' + t + out.split('\n')[0], ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'return-value', name: 'return', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const x = rng.int(2, 9), y = rng.int(2, 9);
                    const t = rng.int(0, 4);
                    let src, out, sol;
                    if (t === 0) { src = `def add(a, b):\n    return a + b\ntotal = add(${x}, ${y})\nprint(total)`; out = String(x + y); sol = `add returns ${x} + ${y}; the value is stored in total and printed.`; }
                    else if (t === 1) { src = `def area(width, height):\n    return width * height\nprint(area(${x}, ${y}))`; out = String(x * y); sol = `The call gives back ${x} × ${y} = ${out}, which print shows.`; }
                    else if (t === 2) { src = `def double(n):\n    return n * 2\nprint(double(${x}))\nprint(double(double(${y})))`; out = `${x * 2}\n${y * 4}`; sol = `double(${x}) is ${x * 2}; double(double(${y})) doubles twice: ${y * 4}.`; }
                    else if (t === 3) { src = `def add(a, b):\n    return a + b\nprint(add(${x}, ${y}) + 1)\nprint(add(1, 1) * ${x})`; out = `${x + y + 1}\n${2 * x}`; sol = 'A returned value can be used in more math right away.'; }
                    else { src = `def half(n):\n    return n / 2\nresult = half(${x * 2})\nprint(result)`; out = pyf(x); sol = `/ gives a float, so half(${x * 2}) is ${pyf(x)}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'rv:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'print-vs-return', name: 'print or return?', level: 2,
                directions: 'Choose what the program prints.',
                gen(rng) {
                    const x = rng.int(2, 9);
                    const [fn, expr, val] = rng.pick([['double', 'n * 2', x * 2], ['triple', 'n * 3', x * 3], ['add_ten', 'n + 10', x + 10], ['square', 'n * n', x * x]]);
                    const t = rng.int(0, 3);
                    let src, right, wrong, expect, sol;
                    if (t === 0) { src = `def ${fn}(n):\n    print(${expr})\nresult = ${fn}(${x})\nprint(result)`; right = `${val} then None`; wrong = [`${val} then ${val}`, `${val} only`, 'None only']; expect = `${val}\nNone`; sol = `${fn} prints the answer but returns nothing, so result is None.`; }
                    else if (t === 1) { src = `def ${fn}(n):\n    return ${expr}\nresult = ${fn}(${x})\nprint(result)`; right = `${val}`; wrong = ['None', `${val} then None`, 'Nothing']; expect = `${val}`; sol = 'return hands the value back, so result holds it and print shows it once.'; }
                    else if (t === 2) { src = `def ${fn}(n):\n    return ${expr}\n${fn}(${x})`; right = 'Nothing'; wrong = [`${val}`, 'None', `${x}`]; expect = ''; sol = 'The value is returned but never printed or stored, so nothing appears.'; }
                    else { src = `def ${fn}(n):\n    return ${expr}\n    print("done")\nprint(${fn}(${x}))`; right = `${val}`; wrong = [`${val} then done`, 'done', `done then ${val}`]; expect = `${val}`; sol = 'return ends the function at once, so the print after it never runs.'; }
                    return { q: HW.code(src), py: src, expect, topic: 'pvr:' + t + fn, ans: HW.mc(rng, right, wrong, { inline: true }), sol };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 2,
                directions: 'What is wrong with this program? (If nothing is wrong, choose that.)',
                gen(rng) {
                    const f = rng.pick(FUNCS), msg = rng.pick(MSGS), x = rng.int(2, 9);
                    const t = rng.int(0, 4);
                    const C = ['The colon after the def line is missing', 'The function is called before it is defined', 'The call has no parentheses, so the function never runs', 'The call passes the wrong number of values', 'Nothing is wrong: it runs fine'];
                    let src, right, sol, fails = true, expect;
                    if (t === 0) { src = `def ${f}()\n    print("${msg}")\n${f}()`; right = C[0]; sol = 'Every def line must end with a colon.'; }
                    else if (t === 1) { src = `${f}()\ndef ${f}():\n    print("${msg}")`; right = C[1]; sol = 'Python reads top to bottom; at the call it has not met the function yet (NameError).'; }
                    else if (t === 2) { src = `def ${f}():\n    print("${msg}")\n${f}`; right = C[2]; sol = 'Without () this line does nothing; the body never runs.'; fails = false; expect = ''; }
                    else if (t === 3) { src = `def add(a, b):\n    return a + b\nprint(add(${x}))`; right = C[3]; sol = 'add needs two values, one for a and one for b (TypeError).'; }
                    else { src = `def ${f}():\n    print("${msg}")\n${f}()`; right = C[4]; sol = 'Colon, indentation and the call with parentheses are all correct.'; fails = false; expect = msg; }
                    const it = { q: HW.code(src), topic: 'bug:' + right, ans: HW.mc(rng, right, C, { keepOrder: true }), sol };
                    if (fails) it.pyFails = src; else { it.py = src; it.expect = expect; }
                    return it;
                },
            },
            {
                id: 'fill-blank', name: 'Fill in the blank', level: 2,
                directions: 'Write the single word or short piece of code that belongs in the blank.',
                gen(rng) {
                    const f = rng.pick(FUNCS), msg = rng.pick(MSGS), x = rng.int(2, 9), y = rng.int(2, 9), name = rng.pick(NAMES);
                    const t = rng.int(0, 4);
                    if (t === 0) return { q: codeB(`___ ${f}():\n    print("${msg}")\n${f}()`), topic: 'fb:def', py: `def ${f}():\n    print("${msg}")\n${f}()`, expect: msg, ans: HW.text('def'), sol: 'def creates a function.' };
                    if (t === 1) return { q: `${codeB(`def add(a, b):\n    ___ a + b\nprint(add(${x}, ${y}))`)}The program should print ${x + y}.`, topic: 'fb:return', py: `def add(a, b):\n    return a + b\nprint(add(${x}, ${y}))`, expect: String(x + y), ans: HW.text('return'), sol: 'return hands the sum back so print can show it.' };
                    if (t === 2) return { q: `${codeB(`def ${f}(name):\n    print(f"Hi, {name}!")\n___`)}The program should print ${HW.c(`Hi, ${name}!`)}.`, topic: 'fb:call', py: `def ${f}(name):\n    print(f"Hi, {name}!")\n${f}("${name}")`, expect: `Hi, ${name}!`, ans: HW.text(`${f}("${name}")`, [`${f}("${name}")`, `${f}('${name}')`], { exact: true }), sol: `Call the function with "${name}" in the parentheses.` };
                    if (t === 3) return { q: `${codeB(`def area(width, ___):\n    return width * height\nprint(area(${x}, ${y}))`)}`, topic: 'fb:param', py: `def area(width, height):\n    return width * height\nprint(area(${x}, ${y}))`, expect: String(x * y), ans: HW.text('height'), sol: 'The body uses height, so it must be the second parameter.' };
                    return { q: `${codeB(`def square(n):\n    return n ___ n\nprint(square(${x}))`)}The program should print ${x * x}.`, topic: 'fb:op', py: `def square(n):\n    return n * n\nprint(square(${x}))`, expect: String(x * x), ans: HW.text('*', ['*'], { exact: true }), sol: `A square is the number times itself: ${x} * ${x} = ${x * x}.` };
                },
            },
            {
                id: 'bool-func', name: 'True/False helpers', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 1);
                    let src, out, sol;
                    if (t === 0) { const a = rng.int(2, 30), b = rng.int(2, 30); src = `def is_even(n):\n    return n % 2 == 0\nprint(is_even(${a}))\nprint(is_even(${b}))`; out = `${a % 2 === 0 ? 'True' : 'False'}\n${b % 2 === 0 ? 'True' : 'False'}`; sol = `${a} is ${a % 2 ? 'odd' : 'even'} and ${b} is ${b % 2 ? 'odd' : 'even'}; the comparison itself is returned.`; }
                    else { const ages = rng.sample([5, 12, 13, 15, 19, 20, 30, 8], 2); src = `def is_teenager(age):\n    return 13 <= age <= 19\n${ages.map(a => `print(is_teenager(${a}))`).join('\n')}`; out = ages.map(a => (a >= 13 && a <= 19 ? 'True' : 'False')).join('\n'); sol = `13 to 19 counts as a teenager: ${ages.map(a => `${a} → ${a >= 13 && a <= 19 ? 'True' : 'False'}`).join(', ')}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'bf:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'compose', name: 'Functions using functions', level: 3,
                directions: 'Write exactly what the program prints, one line per print().',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { const x = rng.int(2, 9); src = `def double(n):\n    return n * 2\ndef quadruple(n):\n    return double(double(n))\nprint(quadruple(${x}))`; out = String(x * 4); sol = `quadruple doubles twice: ${x} → ${x * 2} → ${x * 4}.`; }
                    else if (t === 1) { const a = rng.int(2, 9) * 2, b = rng.int(1, 9); src = `def safe_divide(a, b):\n    if b == 0:\n        return "Cannot divide by zero"\n    return a / b\nprint(safe_divide(${a}, 2))\nprint(safe_divide(${b}, 0))`; out = `${pyf(a / 2)}\nCannot divide by zero`; sol = `${a} / 2 is the float ${pyf(a / 2)}; with b = 0 the function returns early with the message.`; }
                    else { const [a, b] = rng.sample(NAMES, 2), g = rng.pick(['Yo', 'Hey', 'Howdy']); src = `def greet(name, greeting="Hello"):\n    return f"{greeting}, {name}!"\nprint(greet("${a}"))\nprint(greet("${b}", greeting="${g}"))`; out = `Hello, ${a}!\n${g}, ${b}!`; sol = `The first call uses the default greeting "Hello"; the second passes "${g}" instead.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'cp:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'trace-order', name: 'In what order?', level: 3,
                directions: 'Write exactly what the program prints, in order.',
                gen(rng) {
                    const f = rng.pick(FUNCS), [m1, m2, m3] = rng.sample(['Start', 'Middle', 'End', 'Inside', 'Hello', 'Bye', 'One', 'Two'], 3);
                    const t = rng.int(0, 1);
                    let src, out, sol;
                    if (t === 0) { src = `print("${m1}")\ndef ${f}():\n    print("${m2}")\nprint("${m3}")\n${f}()`; out = `${m1}\n${m3}\n${m2}`; sol = `The def is skipped until the call at the end, so ${m2} comes last.`; }
                    else { src = `def ${f}():\n    print("${m2}")\n${f}()\nprint("${m1}")\n${f}()`; out = `${m2}\n${m1}\n${m2}`; sol = 'The body runs at each call, before and after the middle print.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'to:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'write', name: 'Write the function', level: 3,
                directions: 'Write a short Python program that does what is asked.',
                gen(rng) {
                    const f = rng.pick(FUNCS), msg = rng.pick(MSGS), [a, b] = rng.sample(NAMES, 2), x = rng.int(2, 9), y = rng.int(2, 9);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `Define a function ${HW.c(f)} that prints ${HW.c(msg)}, then call it twice.`, topic: 'w:def', ans: HW.open(HW.code(`def ${f}():\n    print("${msg}")\n${f}()\n${f}()`), ['def line with a colon', 'Indented print', 'Two calls with parentheses'], { grid: true, lines: 5 }) };
                    if (t === 1) return { q: `Write ${HW.c('greet(name)')} that prints ${HW.c('Hi, NAME!')}. Call it with ${HW.c(`"${a}"`)} and then ${HW.c(`"${b}"`)}.`, topic: 'w:param', ans: HW.open(HW.code(`def greet(name):\n    print(f"Hi, {name}!")\ngreet("${a}")\ngreet("${b}")`), ['One parameter', 'f-string with the parameter', 'Two calls with different names'], { grid: true, lines: 5 }) };
                    if (t === 2) return { q: `Write ${HW.c('area(width, height)')} that <b>returns</b> width × height. Call it with ${x} and ${y} and print the result (${x * y}).`, topic: 'w:return', ans: HW.open(HW.code(`def area(width, height):\n    return width * height\nprint(area(${x}, ${y}))`), ['Two parameters', 'return width * height (not print)', `print(area(${x}, ${y}))`], { grid: true, lines: 4 }) };
                    return { q: `Write ${HW.c('is_even(n)')} that returns ${HW.c('True')} when n is even and ${HW.c('False')} when it is odd. Print ${HW.c(`is_even(${x * 2})`)} and ${HW.c(`is_even(${y * 2 + 1})`)}.`, topic: 'w:bool', ans: HW.open(HW.code(`def is_even(n):\n    return n % 2 == 0\nprint(is_even(${x * 2}))\nprint(is_even(${y * 2 + 1}))`), ['return n % 2 == 0', 'Prints True then False'], { grid: true, lines: 5 }) };
                },
            },
        ],
        assignment: [['call-output', 6], ['vocab', 6], ['true-false', 3], ['param-trace', 5], ['return-value', 6], ['print-vs-return', 4], ['fix-bug', 5], ['fill-blank', 5], ['bool-func', 2], ['compose', 3], ['trace-order', 2], ['write', 3]],
    });
})();
