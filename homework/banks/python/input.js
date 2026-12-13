/* Homework: Getting Input — python/input.html
   input("prompt") waits for the user and always gives back a string; convert with int() or float();
   int(input(...)) in one line; using the answer in f-strings and math. */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const FOODS = ['pizza', 'tacos', 'noodles', 'mango', 'soup', 'rice', 'pancakes', 'curry', 'sushi', 'bread'];
    const ANIMALS = ['cat', 'owl', 'fox', 'frog', 'panda', 'tiger', 'rabbit', 'parrot', 'turtle', 'horse'];
    const COLORS = ['red', 'blue', 'green', 'gold', 'purple', 'teal', 'orange', 'pink'];
    const pyf = n => (Number.isInteger(n) ? n + '.0' : String(n));
    const typed = v => `<b>${v}</b>`;
    const codeB = src => '<pre class="hw-code">' + String(src).replace(/^\n+|\n+$/g, '').split('___').map(HW.esc).join(HW.blank) + '</pre>';   // code block with a blank

    const TF = [
        ['input() always gives back a string, even when the user types a number.', true, 'Whatever is typed arrives as text; convert it with int() or float().'],
        ['The text inside input("...") is the prompt the user sees.', true, 'The prompt is the question shown before the user types.'],
        ['input() makes the program pause until the user presses Enter.', true, 'The program waits for the answer.'],
        ['If the user types 7, input() gives back the number 7.', false, 'It gives back the string "7".'],
        ['int(input("Age? ")) asks a question and turns the answer into a whole number.', true, 'The input() runs first, then int() converts the text.'],
        ['You need float() when the answer may have a decimal point.', true, 'int() cannot handle "2.5"; float() can.'],
        ['age = input("Age? ") then age + 1 works fine.', false, 'age is a string, so adding 1 is a TypeError.'],
        ['You can put the answer from input() straight into an f-string.', true, 'f"Hello, {name}!" works with the string input() returns.'],
        ['input() can be used more than once in a program.', true, 'Each input() asks one question.'],
        ['The prompt must end with a question mark.', false, 'The prompt is any text you like; the question mark is just friendly.'],
        ['"3" + "4" gives "34" when both came from input().', true, 'Two strings are glued together, not added.'],
        ['int(input()) will crash if the user types hello.', true, 'int("hello") is a ValueError because it is not a number.'],
        ['You must save the answer from input() in a variable to use it later.', true, 'Otherwise the answer is lost.'],
        ['print() shows text; input() gets text from the user.', true, 'They are opposites: output and input.'],
        ['float("2.5") is the number 2.5.', true, 'float() turns text with a decimal point into a number.'],
        ['int(input()) and input(int()) mean the same thing.', false, 'Only int(input()) is right: ask first, then convert the answer.'],
        ['A space at the end of the prompt, like "Name? ", keeps the answer from touching the question.', true, 'That is why prompts usually end with a space.'],
        ['After name = input("Name? "), print(name) shows what the user typed.', true, 'The variable holds the typed text.'],
        ['The user types the answer inside the quotes of the prompt.', false, 'The user types after the prompt; the quotes are just the prompt text.'],
        ['int("12") + 1 is 13.', true, 'int() turns the text into a number first.'],
        ['input() can only be used for names, not numbers.', false, 'It can read anything; you just convert numbers afterwards.'],
        ['You can convert in one line: age = int(input("Age? ")).', true, 'The inside runs first, then int() converts.'],
        ['If the user types 2.5 and you use int(), Python gives 2.', false, 'int("2.5") is a ValueError; use float().'],
        ['type(input()) is always str.', true, 'input() returns a string every time.'],
        ['An empty answer (the user just presses Enter) gives "".', true, 'The result is an empty string.'],
        ['You need to type the quotes yourself when answering input().', false, 'Just type the answer; Python makes it a string automatically.'],
        ['str(input()) is needed to make the answer a string.', false, 'It already is a string; str() changes nothing.'],
        ['len(input("Word? ")) tells you how many characters the user typed.', true, 'The answer is a string, so len() counts its characters.'],
        ['Two input() lines let the user give two different answers.', true, 'Each one waits for its own answer.'],
        ['After age = int(input()), type(age) is int.', true, 'int() made it a whole number.'],
    ];

    HW.register({
        id: 'python/input',
        subject: 'Python', icon: '🎤', title: 'Getting Input',
        page: 'python/input.html',
        color: '#0b7285',
        note: 'When a question says what the user types, trace the program with that answer. Write only what print() shows, not the prompt.',
        reminder: 'input("prompt") waits for the user and always gives back a string. Use int() or float() to turn the answer into a number: age = int(input("Age? ")).',
        practice: [
            {
                id: 'string-or-number', name: 'String or number?', level: 1,
                directions: 'The user types the answer shown in bold. What does the variable hold afterwards?',
                gen(rng) {
                    const n = rng.int(5, 99), v = rng.pick(['age', 'count', 'number', 'guess', 'score']), h = rng.pick(['2.5', '1.75', '3.5', '0.5']);
                    const t = rng.int(0, 3);
                    let src, right, wrong, sol, py, expect;
                    if (t === 0) { src = `${v} = input("${HW.cap(v)}? ")`; right = `the string "${n}"`; wrong = [`the number ${n}`, `the float ${n}.0`, 'the number 0']; sol = 'input() always gives back text, so it is the string "' + n + '".'; py = `${v} = input()\nprint(type(${v}).__name__, ${v})`; expect = `str ${n}`; }
                    else if (t === 1) { src = `${v} = int(input("${HW.cap(v)}? "))`; right = `the number ${n}`; wrong = [`the string "${n}"`, `the string "int"`, `the float ${n}.0`]; sol = `int() turns the text "${n}" into the whole number ${n}.`; py = `${v} = int(input())\nprint(type(${v}).__name__, ${v})`; expect = `int ${n}`; }
                    else if (t === 2) { src = `price = float(input("Price? "))`; right = `the float ${h}`; wrong = [`the string "${h}"`, `the number ${Math.floor(Number(h))}`, 'an error']; sol = `float() turns the text "${h}" into the decimal number ${h}.`; py = `price = float(input())\nprint(type(price).__name__, price)`; expect = `float ${h}`; return { q: `${HW.code(src)}The user types ${typed(h)}. What does ${HW.c('price')} hold?`, py, stdin: [h], expect, topic: 'sn:float', ans: HW.mc(rng, right, wrong), sol }; }
                    else { src = `${v} = int(input("${HW.cap(v)}? "))`; right = 'an error (ValueError)'; wrong = ['the string "twelve"', 'the number 12', 'the number 0']; sol = 'int("twelve") fails: int() needs text that looks like a whole number.'; py = `${v} = int(input())`; expect = 'ERROR:ValueError'; return { q: `${HW.code(src)}The user types ${typed('twelve')}. What does ${HW.c(v)} hold?`, py, stdin: ['twelve'], expect, topic: 'sn:err', ans: HW.mc(rng, right, wrong), sol }; }
                    return { q: `${HW.code(src)}The user types ${typed(n)}. What does ${HW.c(v)} hold?`, py, stdin: [String(n)], expect, topic: `sn:${t}`, ans: HW.mc(rng, right, wrong), sol };
                },
            },
            {
                id: 'trace-simple', name: 'Trace with one answer', level: 1,
                directions: 'The user types the answer in bold. Write exactly what the program prints.',
                gen(rng) {
                    const name = rng.pick(NAMES), food = rng.pick(FOODS), animal = rng.pick(ANIMALS), color = rng.pick(COLORS);
                    const t = rng.int(0, 5);
                    let src, inp, out, sol;
                    if (t === 0) { const g = rng.pick(['Nice to meet you', 'Hello', 'Welcome', 'Good to see you']); src = `name = input("What is your name? ")\nprint(f"${g}, {name}!")`; inp = name; out = `${g}, ${name}!`; sol = 'The typed name is stored in name and dropped into the f-string.'; }
                    else if (t === 4) { src = `name = input("Your name? ")\nprint("Hi", name)\nprint("Bye", name)`; inp = name; out = `Hi ${name}\nBye ${name}`; sol = 'The same answer is used twice; the comma adds a space.'; }
                    else if (t === 5) { src = `animal = input("An animal: ")\nprint(f"The {animal} says hello")\nprint("The animal says hello")`; inp = animal; out = `The ${animal} says hello\nThe animal says hello`; sol = 'Only the f-string swaps in the answer; the plain string prints as written.'; }
                    else if (t === 1) { src = `fav = input("Favorite food? ")\nprint(f"{fav} is the best!")\nprint("Yum")`; inp = food; out = `${food} is the best!\nYum`; sol = 'The first print uses the answer; the second is plain text.'; }
                    else if (t === 2) { src = `pet = input("An animal: ")\nprint("A " + pet + " is a great pet")`; inp = animal; out = `A ${animal} is a great pet`; sol = 'The answer is a string, so + joins it with the other text.'; }
                    else { src = `color = input("A color: ")\nprint(color.upper())\nprint(len(color))`; inp = color; out = `${color.toUpperCase()}\n${color.length}`; sol = `The answer is a string, so .upper() and len() work on it: ${color} has ${color.length} letters.`; }
                    return { q: `${HW.code(src)}The user types ${typed(inp)}.`, py: src, stdin: [inp], expect: out, topic: 'ts:' + inp, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'glue-or-add', name: 'Glue or add?', level: 2,
                directions: 'The user types the two answers in bold, in order. Write exactly what the program prints.',
                gen(rng) {
                    const a = rng.int(2, 9), b = rng.int(2, 9);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { src = `a = input("First number: ")\nb = input("Second number: ")\nprint(a + b)`; out = `${a}${b}`; sol = 'Both answers are strings, so + glues "' + a + '" and "' + b + '" together.'; }
                    else if (t === 1) { src = `a = int(input("First number: "))\nb = int(input("Second number: "))\nprint(a + b)`; out = String(a + b); sol = 'int() makes real numbers, so + adds them.'; }
                    else if (t === 2) { src = `a = input("First number: ")\nb = input("Second number: ")\nprint(int(a) + int(b))`; out = String(a + b); sol = 'The answers are converted with int() inside the print, so they really add.'; }
                    else { src = `a = int(input("First number: "))\nb = int(input("Second number: "))\nprint(f"The sum is {a + b}")\nprint(a * b)`; out = `The sum is ${a + b}\n${a * b}`; sol = `Both are ints: ${a} + ${b} = ${a + b} and ${a} × ${b} = ${a * b}.`; }
                    return { q: `${HW.code(src)}The user types ${typed(a)} and then ${typed(b)}.`, py: src, stdin: [String(a), String(b)], expect: out, topic: `ga:${a}${b}`, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'convert-trace', name: 'Numbers from input', level: 2,
                directions: 'The user types the answer in bold. Write exactly what the program prints.',
                gen(rng) {
                    const age = rng.int(6, 60), name = rng.pick(NAMES), w = rng.pick([2.5, 3.5, 4.0, 1.5, 5.0, 0.5, 6.5, 2.25]), n = rng.int(3, 30);
                    const t = rng.int(0, 4);
                    let src, inp, out, sol;
                    if (t === 0) { src = `age = int(input("How old are you? "))\nprint(f"Next year you will be {age + 1}")`; inp = String(age); out = `Next year you will be ${age + 1}`; sol = `int() makes ${age} a number, so age + 1 is ${age + 1}.`; }
                    else if (t === 1) { src = `age = input("How old are you? ")\nage = int(age)\nprint(100 - age)`; inp = String(age); out = String(100 - age); sol = `The text is converted on the second line, then 100 - ${age} = ${100 - age}.`; }
                    else if (t === 2) { src = `width = float(input("Width? "))\nprint(width * 2)`; inp = String(w); out = pyf(w * 2); sol = `float() makes the decimal number ${w}; doubled it is ${out}.`; }
                    else if (t === 3) { src = `n = int(input("A number: "))\nprint(n * 10)\nprint(n % 2 == 0)`; inp = String(n); out = `${n * 10}\n${n % 2 === 0 ? 'True' : 'False'}`; sol = `${n} × 10 = ${n * 10}; ${n} is ${n % 2 ? 'odd' : 'even'}, so n % 2 == 0 is ${n % 2 === 0 ? 'True' : 'False'}.`; }
                    else { src = `age = input("Age? ")\nprint(age * 2)`; inp = String(age); out = `${age}${age}`; sol = `age is still a string, and a string times 2 is repeated: "${age}${age}".`; }
                    void name;
                    return { q: `${HW.code(src)}The user types ${typed(inp)}.`, py: src, stdin: [inp], expect: out, topic: `ct:${t}:${inp}`, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'fix-line', name: 'Which line is right?', level: 2,
                directions: 'Choose the line that does the job correctly.',
                gen(rng) {
                    const v = rng.pick(['age', 'guess', 'count', 'year', 'score', 'tickets', 'laps', 'floor', 'seats']), P = `"${HW.cap(v)}? "`;
                    const f = rng.pick(['price', 'weight', 'height', 'temperature', 'distance', 'speed', 'length']), FP = `"${HW.cap(f)}? "`;
                    const sv = rng.pick(['name', 'city', 'color', 'word', 'team', 'pet', 'hobby', 'school']), SP = `"Your ${sv}? "`;
                    const t = rng.int(0, 3);
                    if (t === 3) return { q: `${HW.code(`${v} = input(${P})`)}The answer is a string. Which line turns ${HW.c(v)} into a <b>whole number</b> stored in the same variable?`, topic: 'fl:conv:' + v, ans: HW.mc(rng, HW.c(`${v} = int(${v})`), [HW.c(`int(${v})`), HW.c(`${v} = int()`), HW.c(`${v} = "int"`)], { exact: true }), sol: `int(${v}) makes the number, and ${v} = … stores it back in the variable.` };
                    if (t === 0) return { q: `Which line asks for ${HW.c(v)} and stores it as a <b>whole number</b>?`, topic: 'fl:int:' + v, ans: HW.mc(rng, HW.c(`${v} = int(input(${P}))`), [HW.c(`${v} = input(int(${P}))`), HW.c(`${v} = input(${P})`), HW.c(`int ${v} = input(${P})`)], { exact: true }), sol: 'input() runs first and gives text; int() around it converts the text to a number.' };
                    if (t === 1) return { q: `Which line asks for a ${f} that may have a <b>decimal point</b> and stores it as a number?`, topic: 'fl:float:' + f, ans: HW.mc(rng, HW.c(`${f} = float(input(${FP}))`), [HW.c(`${f} = int(input(${FP}))`), HW.c(`${f} = input(${FP})`), HW.c(`${f} = float(${FP})`)], { exact: true }), sol: `float() handles decimals; int() would crash on "2.5", and plain input() leaves text.` };
                    return { q: `Which line asks the user for their <b>${sv}</b> and stores the text?`, topic: 'fl:str:' + sv, ans: HW.mc(rng, HW.c(`${sv} = input(${SP})`), [HW.c(`${sv} = print(${SP})`), HW.c(`input(${SP}) = ${sv}`), HW.c(`${sv} = int(input(${SP}))`)], { exact: true }), sol: `A ${sv} is text, so plain input() is right; the variable goes on the left of =.` };
                },
            },
            {
                id: 'prompt', name: 'The prompt', level: 2,
                directions: 'Answer the question about the program.',
                gen(rng) {
                    const qs = [['What is your name? ', 'name'], ['How old are you? ', 'age'], ['Favorite color? ', 'color'], ['Pick a number: ', 'number'], ['Your city: ', 'city'], ['How many guests? ', 'guests'], ['Type a word: ', 'word'], ['Enter the price: ', 'price']];
                    const [prompt, v] = rng.pick(qs);
                    const others = rng.sample(qs.filter(x => x[0] !== prompt), 2).map(x => x[0]);
                    const t = rng.int(0, 1);
                    const line = `${v} = input("${prompt}")`;
                    if (t === 0) return { q: `${HW.code(line)}What does the user <b>see on the screen</b> before typing?`, topic: 'pr:' + v, ans: HW.mc(rng, HW.c(prompt.trim()), [HW.c(v), HW.c('input'), ...others.map(o => HW.c(o.trim()))], { exact: true }), sol: 'The text inside input("...") is the prompt shown to the user.' };
                    const ans = rng.pick(v === 'age' || v === 'number' || v === 'guests' || v === 'price' ? ['12', '7', '25', '3'] : ['Maya', 'blue', 'Lima', 'robot']);
                    return { q: `${HW.code(line)}The user types ${typed(ans)}. Which variable holds the answer, and what does it hold?`, topic: 'pr:' + v, py: `${v} = input()\nprint(repr(${v}))`, stdin: [ans], expect: `'${ans}'`, ans: HW.mc(rng, `${HW.c(v)} holds the string ${HW.c(`"${ans}"`)}`, [`${HW.c('input')} holds the string ${HW.c(`"${ans}"`)}`, `${HW.c(v)} holds ${HW.c(`"${prompt.trim()}"`)}`, /^\d+$/.test(ans) ? `${HW.c(v)} holds the number ${HW.c(ans)}` : `${HW.c(v)} holds ${HW.c(ans.toUpperCase())}`]), sol: `The variable on the left of = gets the answer, always as a string.` };
                },
            },
            {
                id: 'fill-blank', name: 'Fill in the blank', level: 2,
                directions: 'Fill in the blank with one word so the program works as described.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    const v = rng.pick(['age', 'count', 'guess', 'year']), h = rng.pick(['2.5', '1.75', '0.5']);
                    if (t === 0) return { q: `${codeB(`${v} = ___(input("${HW.cap(v)}? "))\nprint(${v} + 1)`)}The user will type a whole number like <b>${rng.int(5, 40)}</b>.`, topic: 'fb:int', py: `${v} = int(input())\nprint(${v} + 1)`, stdin: ['7'], expect: '8', ans: HW.text('int'), sol: 'int() turns the typed text into a whole number so + 1 works.' };
                    if (t === 1) return { q: `${codeB(`price = ___(input("Price? "))\nprint(price * 2)`)}The user will type a decimal like <b>${h}</b>.`, topic: 'fb:float', py: `price = float(input())\nprint(price * 2)`, stdin: [h], expect: pyf(Number(h) * 2), ans: HW.text('float'), sol: 'float() handles numbers with a decimal point.' };
                    if (t === 2) return { q: `${codeB(`name = ___("Your name? ")\nprint(f"Hi {name}")`)}The program should <b>ask</b> for the name.`, topic: 'fb:input', py: `name = input("Your name? ")\nprint(f"Hi {name}")`, stdin: ['Kai'], expect: 'Hi Kai', ans: HW.text('input'), sol: 'input() asks the question and waits for the answer.' };
                    return { q: `${codeB(`word = input("A word: ")\nprint(___(word))`)}The program should print <b>how many characters</b> the user typed.`, topic: 'fb:len', py: `word = input()\nprint(len(word))`, stdin: ['hello'], expect: '5', ans: HW.text('len'), sol: 'len() counts the characters of the string.' };
                },
            },
            {
                id: 'error', name: 'What goes wrong?', level: 3,
                directions: 'The user types the answer in bold. What happens?',
                gen(rng) {
                    const n = rng.int(5, 40), word = rng.pick(['hello', 'seven', 'blue', 'ten']);
                    const t = rng.int(0, 3);
                    let src, inp, right, wrong, expect, sol;
                    if (t === 0) { src = `age = input("Age? ")\nprint(age + 1)`; inp = String(n); right = 'TypeError: a string cannot be added to a number'; wrong = [`It prints ${n + 1}`, `It prints ${n}1`, 'ValueError: not a number']; expect = 'ERROR:TypeError'; sol = 'age is the string "' + n + '"; convert with int() before adding.'; }
                    else if (t === 1) { src = `age = int(input("Age? "))\nprint(age + 1)`; inp = word; right = 'ValueError: that text is not a number'; wrong = [`It prints ${word}1`, 'It prints 1', 'TypeError: a string cannot be added to a number']; expect = 'ERROR:ValueError'; sol = `int("${word}") cannot work because the text is not a whole number.`; }
                    else if (t === 2) { src = `age = int(input("Age? "))\nprint(age + 1)`; inp = String(n); right = `It prints ${n + 1}`; wrong = [`It prints ${n}1`, 'TypeError: a string cannot be added to a number', 'ValueError: not a number']; expect = String(n + 1); sol = `"${n}" becomes the number ${n}, and ${n} + 1 = ${n + 1}.`; }
                    else { src = `age = input("Age? ")\nprint(age + "1")`; inp = String(n); right = `It prints ${n}1`; wrong = [`It prints ${n + 1}`, 'TypeError: a string cannot be added to a number', 'ValueError: not a number']; expect = `${n}1`; sol = 'Both are strings, so + glues them: "' + n + '" + "1".'; }
                    return { q: `${HW.code(src)}The user types ${typed(inp)}.`, py: src, stdin: [inp], expect, topic: 'er:' + right, ans: HW.mc(rng, right, wrong), sol };
                },
            },
            {
                id: 'trace-multi', name: 'Trace a mini-program', level: 3,
                directions: 'The user types the answers in bold, in order. Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let src, ins, out, sol;
                    if (t === 0) { const w = rng.int(2, 6), l = rng.int(3, 9); src = `width = float(input("Width? "))\nlength = float(input("Length? "))\nprint(f"Area: {width * length}")\nprint(f"Perimeter: {2 * (width + length)}")`; ins = [String(w), String(l)]; out = `Area: ${pyf(w * l)}\nPerimeter: ${pyf(2 * (w + l))}`; sol = `float() gives ${w}.0 and ${l}.0, so the results are floats: ${w} × ${l} = ${pyf(w * l)} and 2 × (${w} + ${l}) = ${pyf(2 * (w + l))}.`; }
                    else if (t === 1) { const g = rng.int(5, 20), s = rng.int(1, 3), total = g * s; src = `guests = int(input("How many guests? "))\nslices = int(input("Slices per guest? "))\ntotal = guests * slices\nprint(f"You need {total} slices")\nprint(f"Buy {(total + 7) // 8} cakes")`; ins = [String(g), String(s)]; out = `You need ${total} slices\nBuy ${Math.floor((total + 7) / 8)} cakes`; sol = `${g} × ${s} = ${total} slices; (${total} + 7) // 8 = ${Math.floor((total + 7) / 8)} rounds up to whole cakes.`; }
                    else if (t === 2) { const name = rng.pick(NAMES), age = rng.int(8, 15); src = `name = input("Your name: ")\nage = int(input("Your age: "))\nprint(f"Hi {name}! You will turn 100 in {100 - age} years.")`; ins = [name, String(age)]; out = `Hi ${name}! You will turn 100 in ${100 - age} years.`; sol = `name stays text; age becomes ${age}, and 100 - ${age} = ${100 - age}.`; }
                    else { const w = rng.pick(['robot', 'planet', 'tiger', 'music', 'cloud', 'dragon']); src = `word = input("Type a word: ")\nprint(f"Letters: {len(word)}")\nprint(word.upper())\nprint(word[0])`; ins = [w]; out = `Letters: ${w.length}\n${w.toUpperCase()}\n${w[0]}`; sol = `The answer is a string: ${w.length} characters, in capitals, then its first letter.`; }
                    return { q: `${HW.code(src)}The user types ${ins.map(typed).join(' and then ')}.`, py: src, stdin: ins, expect: out, topic: `tm:${t}:${ins.join()}`, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write a short Python program that does what is asked.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    const thing = rng.pick(['animal', 'color', 'city', 'food', 'sport', 'game', 'song']), name = rng.pick(NAMES), ex = rng.pick(FOODS), yrs = rng.int(2, 10);
                    if (t === 0) return { q: `Ask the user for their name and their favorite ${thing}, then print one sentence that uses both answers, like ${HW.c(`${name} loves ${ex}!`)}.`, topic: 'w:two', ans: HW.open(HW.code(`name = input("Your name? ")\nfav = input("Favorite ${thing}? ")\nprint(f"{name} loves {fav}!")`), ['Two input() calls with prompts', 'Answers saved in variables', 'An f-string (or +) that uses both'], { grid: true, lines: 4 }) };
                    if (t === 1) { const [op, word, sym] = rng.pick([['+', 'sum', 'a + b'], ['*', 'product', 'a * b'], ['-', 'difference', 'a - b']]); void op; return { q: `Ask for two whole numbers and print their <b>${word}</b>. Remember to convert both answers so Python does math instead of gluing text.`, topic: 'w:' + word, ans: HW.open(HW.code(`a = int(input("First number: "))\nb = int(input("Second number: "))\nprint(f"The ${word} is {${sym}}")`), ['int() around both input() calls', `Prints ${sym}`], { grid: true, lines: 4 }) }; }
                    if (t === 2) return { q: `Ask the user how old they are and print how old they will be in <b>${yrs}</b> years.`, topic: 'w:age', ans: HW.open(HW.code(`age = int(input("How old are you? "))\nprint(f"In ${yrs} years you will be {age + ${yrs}}")`), ['int(input(...))', 'Adds the number of years', 'Prints the result'], { grid: true, lines: 3 }) };
                    const item = rng.pick(['apples', 'pens', 'tickets', 'stickers', 'muffins']); return { q: `Ask for the price of one of the ${item} (it may have decimals) and how many the customer wants. Print the total cost with two decimal places (use ${HW.c('{total:.2f}')}).`, topic: 'w:price', ans: HW.open(HW.code(`price = float(input("Price each: "))\ncount = int(input("How many? "))\ntotal = price * count\nprint(f"Total: {total:.2f}")`), ['float() for the price', 'int() for the count', 'Multiplies and prints with :.2f'], { grid: true, lines: 5 }) };
                },
            },
        ],
        assignment: [['string-or-number', 6], ['trace-simple', 6], ['true-false', 3], ['glue-or-add', 6], ['convert-trace', 6], ['fix-line', 3], ['prompt', 4], ['fill-blank', 6], ['error', 3], ['trace-multi', 4], ['write', 3]],
    });
})();
