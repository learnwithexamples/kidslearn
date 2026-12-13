/* Homework: Variables & Data Types — python/variables.html
   name = value, print(score) vs print("score"), changing values, str/int/float/bool, type(), naming rules,
   shortcuts += -= *=, two boxes at once, swapping, str()/int() conversions. */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const INT_VARS = ['score', 'lives', 'coins', 'level', 'age', 'count', 'points', 'apples', 'steps', 'tickets', 'gems', 'laps'];
    const STR_VARS = ['name', 'pet', 'city', 'color', 'team', 'food', 'hero', 'song'];
    const STR_VALS = { name: NAMES, pet: ['Buddy', 'Mochi', 'Rex', 'Luna', 'Pepper', 'Biscuit'], city: ['Lima', 'Oslo', 'Cairo', 'Tokyo', 'Denver', 'Dublin'], color: ['red', 'blue', 'green', 'gold', 'purple', 'teal'], team: ['Tigers', 'Rockets', 'Sharks', 'Comets', 'Owls'], food: ['pizza', 'tacos', 'sushi', 'soup', 'rice', 'mango'], hero: ['Nova', 'Blaze', 'Echo', 'Storm', 'Pixel'], song: ['Sunrise', 'Blue Sky', 'Jump', 'Echoes', 'Lights'] };
    const pyf = n => (Number.isInteger(n) ? n + '.0' : String(n));       // how Python prints a float
    const HALVES = [0.5, 1.5, 2.5, 3.5, 4.5, 1.25, 2.75, 0.25, 7.5, 10.5, 12.5, 20.5];

    // Values with their type: [python literal, type name]
    const VALUES = [
        ['"42"', 'str'], ['42', 'int'], ['3.5', 'float'], ['True', 'bool'], ['"True"', 'str'], ['-7', 'int'], ['0.0', 'float'], ['"3.5"', 'str'], ['False', 'bool'],
        ['"hello"', 'str'], ['100', 'int'], ['98.6', 'float'], ['"False"', 'str'], ['0', 'int'], ['-2.5', 'float'], ['"0"', 'str'], ['\'dog\'', 'str'], ['2.50', 'float'],
        ['7 > 3', 'bool'], ['10 / 2', 'float'], ['"10"', 'str'], ['5 + 5', 'int'], ['"a"', 'str'], ['1.0', 'float'], ['5 == 5', 'bool'], ['2 * 3', 'int'], ['"2 * 3"', 'str'], ['3 < 1', 'bool'],
        ['"-7"', 'str'], ['-3.75', 'float'], ['250', 'int'], ['"yes"', 'str'], ['"7.0"', 'str'], ['12.0', 'float'], ['9 > 10', 'bool'], ['8 / 4', 'float'], ['4 - 9', 'int'], ['"True story"', 'str'], ['1000000', 'int'], ['0.5', 'float'],
    ];
    const TYPE_SOL = { str: 'it is inside quotes, so it is text: a string (str)', int: 'it is a whole number with no quotes and no decimal point: an integer (int)', float: 'it has a decimal point: a float', bool: 'it is True or False: a Boolean (bool)' };
    const exprSol = { '7 > 3': 'a comparison gives True or False, so it is a bool', '10 / 2': 'division always gives a float (5.0)', '5 + 5': 'adding two whole numbers gives a whole number: int', '5 == 5': 'a comparison gives True or False, so it is a bool', '2 * 3': 'multiplying two whole numbers gives an int', '3 < 1': 'a comparison gives True or False, so it is a bool (here False)', '9 > 10': 'a comparison gives True or False, so it is a bool (here False)', '8 / 4': 'division always gives a float (2.0)', '4 - 9': 'subtracting two whole numbers gives an int (-5)' };

    const VALID = ['high_score', 'player2', 'my_name', 'total', 'age', 'first_name', 'x1', '_secret', 'pet_age', 'level_up', 'score2', 'is_winner', 'game_over', 'num_apples', 'best_time', 'coins', 'Name', 'speed_mph'];
    const INVALID = [['2cool', 'it starts with a number'], ['my name', 'it has a space'], ['high-score', 'a hyphen is not allowed (use an underscore)'], ['first name', 'it has a space'], ['3rd_place', 'it starts with a number'], ['total$', 'the $ sign is not allowed'], ['player-2', 'a hyphen is not allowed (use an underscore)'], ['1st', 'it starts with a number'], ['pet age', 'it has a space'], ['my.name', 'a dot is not allowed'], ['best time', 'it has a space'], ['7up', 'it starts with a number'], ['score!', 'the ! sign is not allowed'], ['top-speed', 'a hyphen is not allowed (use an underscore)']];

    const TF = [
        ['A variable is like a labeled box that stores a value.', true, 'You put a value in with = and use the name to get it back.'],
        ['The = sign puts a value into a variable.', true, 'name = value stores the value under that name.'],
        ['Once a variable has a value, it can never be changed.', false, 'You can give it a new value any time; Python keeps the newest one.'],
        ['print(score) and print("score") do the same thing.', false, 'Without quotes you get the value in the box; with quotes you get the word score.'],
        ['3.0 is a float.', true, 'A number with a decimal point is a float.'],
        ['"11" is an integer.', false, 'Inside quotes it is a string, even if it looks like a number.'],
        ['True and False are Booleans.', true, 'bool has exactly two values: True and False.'],
        ['true (lowercase) is a Boolean value in Python.', false, 'Booleans must start with a capital letter: True and False.'],
        ['type(42) tells you that 42 is an int.', true, 'type() reports the type: <class \'int\'>.'],
        ['A variable name can contain spaces.', false, 'Use an underscore instead: my_name.'],
        ['A variable name can start with an underscore.', true, 'Names start with a letter or an underscore, never a digit.'],
        ['A variable name can start with a digit.', false, '2cool is not allowed; names start with a letter or underscore.'],
        ['score and Score are the same variable.', false, 'Python is case-sensitive, so they are two different names.'],
        ['x = 5 then x = 7 leaves x equal to 7.', true, 'Python remembers the most recent value.'],
        ['score += 10 means the same as score = score + 10.', true, '+= is a shortcut for adding to a variable.'],
        ['player_health is a better name than x for a health value.', true, 'Names should describe the value they hold.'],
        ['-5 is an int.', true, 'A negative whole number is still an integer.'],
        ['"5" + 3 works and gives 8.', false, 'You cannot add text to a number; convert first with int("5").'],
        ['str(7) turns the number 7 into the text "7".', true, 'str() converts a value to a string.'],
        ['int("12") turns the text "12" into the number 12.', true, 'int() converts text that looks like a whole number into an int.'],
        ['x, y = 3, 8 puts 3 in x and 8 in y.', true, 'Python can fill two boxes in one line.'],
        ['After a, b = b, a the two variables have swapped values.', true, 'That is the Python way to swap two boxes.'],
        ['2.50 is an int because it ends in zero.', false, 'It has a decimal point, so it is a float.'],
        ['A variable must be given a value before you can print it.', true, 'Printing a name Python has never seen is a NameError.'],
        ['Every value in Python has a type.', true, 'Strings, ints, floats and bools are the main ones.'],
        ['type("3.5") is float.', false, 'The quotes make it a string: str.'],
        ['high_score is a valid variable name.', true, 'Letters, numbers and underscores are allowed.'],
        ['high-score is a valid variable name.', false, 'A hyphen is not allowed; use high_score.'],
        ['lives = lives - 1 makes lives one smaller.', true, 'Python works out the right side first, then stores it back in lives.'],
        ['game_over = False stores a Boolean.', true, 'False is one of the two bool values.'],
    ];

    HW.register({
        id: 'python/variables',
        subject: 'Python', icon: '📦', title: 'Variables & Data Types',
        page: 'python/variables.html',
        color: '#1971c2',
        reminder: 'name = value stores a value in a variable. The main types are str (text in quotes), int (whole number), float (decimal) and bool (True/False). print(score) shows the value; print("score") shows the word.',
        practice: [
            {
                id: 'value-after', name: 'What is the value?', level: 1,
                directions: 'What is the value of the variable after these lines run? Write the value.',
                gen(rng) {
                    const v = rng.pick(INT_VARS);
                    const a = rng.int(2, 40), b = rng.int(1, 9), c = rng.int(2, 40);
                    const t = rng.int(0, 4);
                    let src, val, sol;
                    if (t === 0) { src = `${v} = ${a}\n${v} = ${v} + ${b}`; val = a + b; sol = `${v} starts at ${a}; the second line adds ${b} and stores the result back in ${v}.`; }
                    else if (t === 1) { src = `${v} = ${a}\n${v} = ${v} - ${b}`; val = a - b; sol = `${v} starts at ${a}; the second line takes away ${b}.`; }
                    else if (t === 2) { src = `${v} = ${a}\n${v} = ${c}`; val = c; sol = `The second = replaces the old value; Python keeps the most recent one, ${c}.`; }
                    else if (t === 3) { src = `${v} = ${a}\n${v} = ${v} * 2`; val = a * 2; sol = `${v} is doubled: ${a} * 2 = ${val}.`; }
                    else { src = `${v} = ${a}\n${v} = ${v} + ${b}\n${v} = ${v} + ${b}`; val = a + 2 * b; sol = `Each line adds ${b}: ${a} → ${a + b} → ${val}.`; }
                    return { q: `${HW.code(src)}${HW.c(v)} = ?`, py: src + `\nprint(${v})`, expect: String(val), topic: `va:${v}${val}`, ans: HW.text(String(val)), sol };
                },
            },
            {
                id: 'type-of', name: 'Which type?', level: 1,
                directions: 'What is the type of the value? Choose str, int, float or bool.',
                gen(rng) {
                    const [lit, type] = rng.pick(VALUES);
                    const v = rng.pick(['x', 'value', 'item', 'data', 'answer', 'thing']);
                    const q = rng.bool() ? HW.c(lit) : `${HW.c(`${v} = ${lit}`)} &nbsp; What type is ${HW.c(v)}?`;
                    return {
                        q, topic: 'type:' + lit, py: `print(type(${lit}).__name__)`, expect: type,
                        ans: HW.mc(rng, type, ['str', 'int', 'float', 'bool'], { keepOrder: true, inline: true }),
                        sol: HW.cap(exprSol[lit] || TYPE_SOL[type]) + '.',
                    };
                },
            },
            {
                id: 'valid-name', name: 'Good variable names', level: 1,
                directions: 'Choose the answer that follows the naming rules.',
                gen(rng) {
                    if (rng.bool()) {
                        const good = rng.pick(VALID);
                        const bad = rng.sample(INVALID, 3).map(x => x[0]);
                        return { q: 'Which of these is a <b>valid</b> variable name?', topic: 'vn:' + good, ans: HW.mc(rng, HW.c(good), bad.map(HW.c), { exact: true, inline: true }), sol: `${HW.c(good)} uses only letters, digits and underscores and does not start with a digit.` };
                    }
                    const [bad, why] = rng.pick(INVALID);
                    const good = rng.sample(VALID, 3);
                    return { q: 'Which of these is <b>not</b> a valid variable name?', topic: 'vn:' + bad, ans: HW.mc(rng, HW.c(bad), good.map(HW.c), { exact: true, inline: true }), sol: `${HW.c(bad)} is not allowed because ${why}.` };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'print-quotes', name: 'The box or the word?', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const sv = rng.pick(STR_VARS), sval = rng.pick(STR_VALS[sv]);
                    const iv = rng.pick(INT_VARS), ival = rng.int(1, 99);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { src = `${sv} = "${sval}"\nprint("${sv}")\nprint(${sv})`; out = `${sv}\n${sval}`; sol = `With quotes Python prints the word ${sv}; without quotes it prints what is in the box.`; }
                    else if (t === 1) { src = `${iv} = ${ival}\nprint(${iv})\nprint("${iv}")`; out = `${ival}\n${iv}`; sol = `print(${iv}) shows the value ${ival}; print("${iv}") shows the word.`; }
                    else if (t === 2) { src = `${sv} = "${sval}"\n${iv} = ${ival}\nprint(${sv})\nprint(${iv})`; out = `${sval}\n${ival}`; sol = 'Each print shows the value stored in the variable.'; }
                    else { src = `${sv} = "${sval}"\nprint("${sv}:", ${sv})`; out = `${sv}: ${sval}`; sol = `The quoted part is printed as text, then a space, then the value of ${sv}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'pq:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'trace-output', name: 'Trace the program', level: 2,
                directions: 'Write exactly what the program prints, one line per print().',
                gen(rng) {
                    const v = rng.pick(INT_VARS), a = rng.int(3, 20), b = rng.int(1, 5);
                    const sv = rng.pick(STR_VARS), s1 = rng.pick(STR_VALS[sv]), s2 = rng.pick(STR_VALS[sv].filter(x => x !== s1));
                    const t = rng.int(0, 4);
                    let src, out, sol;
                    if (t === 0) { src = `${v} = ${a}\nprint(${v})\n${v} = ${v} - ${b}\nprint(${v})`; out = `${a}\n${a - b}`; sol = `The first print shows ${a}; then ${b} is taken away, so the second shows ${a - b}.`; }
                    else if (t === 1) { src = `${sv} = "${s1}"\nprint(${sv})\n${sv} = "${s2}"\nprint(${sv})`; out = `${s1}\n${s2}`; sol = 'The box is refilled with a new value, so the second print shows the new one.'; }
                    else if (t === 2) { src = `${v} = ${a}\n${v} = ${v} + ${b}\n${v} = ${v} + ${b}\nprint(${v})`; out = String(a + 2 * b); sol = `Only one print, after both additions: ${a} + ${b} + ${b} = ${a + 2 * b}.`; }
                    else if (t === 3) { src = `${v} = ${a}\nprint(${v})\n${v} = ${v} * 2\nprint(${v})\n${v} = 0\nprint(${v})`; out = `${a}\n${a * 2}\n0`; sol = `${a}, then doubled to ${a * 2}, then replaced by 0.`; }
                    else { src = `${v} = ${a}\nprint(${v} + ${b})\nprint(${v})`; out = `${a + b}\n${a}`; sol = `print(${v} + ${b}) shows the sum but does not change ${v}, so the second print still shows ${a}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'tr:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'type-output', name: 'What does type() print?', level: 2,
                directions: 'The program prints <code>&lt;class \'____\'&gt;</code>. Fill in the blank.',
                gen(rng) {
                    const [lit, type] = rng.pick(VALUES.filter(v => !/[<>=]/.test(v[0])));
                    const v = rng.pick(['x', 'value', 'thing', 'item', 'data']);
                    const src = rng.bool() ? `${v} = ${lit}\nprint(type(${v}))` : `print(type(${lit}))`;
                    return { q: `${HW.code(src)}Output: ${HW.c("<class '")}${HW.blank}${HW.c("'>")}`, py: src, expect: `<class '${type}'>`, topic: 'type:' + lit, ans: HW.text(type), sol: HW.cap(exprSol[lit] || TYPE_SOL[type]) + `, so type() shows &lt;class '${type}'&gt;.` };
                },
            },
            {
                id: 'shortcut', name: 'Shortcut math', level: 2,
                directions: 'What is the value of the variable at the end? Write the value.',
                gen(rng) {
                    const v = rng.pick(INT_VARS), a = rng.int(0, 30), b = rng.int(2, 25), c = rng.int(1, 9);
                    const t = rng.int(0, 4);
                    let src, val, sol;
                    if (t === 0) { src = `${v} = ${a}\n${v} += ${b}\n${v} -= ${c}`; val = a + b - c; sol = `+= adds and -= subtracts: ${a} + ${b} - ${c} = ${val}.`; }
                    else if (t === 1) { src = `${v} = ${a}\n${v} += ${b}\n${v} *= 2`; val = (a + b) * 2; sol = `${a} + ${b} = ${a + b}, then *= 2 doubles it to ${val}.`; }
                    else if (t === 2) { src = `${v} = ${b}\n${v} *= ${c}\n${v} -= ${a}`; val = b * c - a; sol = `${b} * ${c} = ${b * c}, then take away ${a}: ${val}.`; }
                    else if (t === 3) { const x = rng.int(2, 9), y = rng.int(2, 9); src = `x, y = ${x}, ${y}\n${v} = x * y`; val = x * y; sol = `x is ${x} and y is ${y} (two boxes filled at once), so ${v} = ${x} * ${y} = ${val}.`; }
                    else { const x = rng.int(2, 9), y = rng.int(2, 9); src = `x, y = ${x}, ${y}\n${v} = x + y\n${v} += 1`; val = x + y + 1; sol = `${x} + ${y} = ${x + y}, then += 1 gives ${val}.`; }
                    return { q: `${HW.code(src)}${HW.c(v)} = ?`, py: src + `\nprint(${v})`, expect: String(val), topic: `sc:${v}${val}`, ans: HW.text(String(val)), sol };
                },
            },
            {
                id: 'swap', name: 'Swapping boxes', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const sv = rng.pick(STR_VARS), s1 = rng.pick(STR_VALS[sv]), s2 = rng.pick(STR_VALS[sv].filter(x => x !== s1));
                    const n1 = rng.int(1, 50), n2 = rng.int(51, 99);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { src = `left = "${s1}"\nright = "${s2}"\nleft, right = right, left\nprint(left)\nprint(right)`; out = `${s2}\n${s1}`; sol = 'a, b = b, a swaps the two boxes, so left now holds what right had.'; }
                    else if (t === 1) { src = `a = ${n1}\nb = ${n2}\ntemp = a\na = b\nb = temp\nprint(a, b)`; out = `${n2} ${n1}`; sol = 'temp keeps a copy of a while a takes b\'s value; then b gets the copy: the values swap.'; }
                    else if (t === 2) { src = `a = ${n1}\nb = ${n2}\na = b\nb = a\nprint(a, b)`; out = `${n2} ${n2}`; sol = `This is a wrong swap: after a = b both boxes hold ${n2}, so b = a changes nothing.`; }
                    else { src = `x = ${n1}\ny = ${n2}\nx, y = y, x\nprint(x - y)`; out = String(n2 - n1); sol = `After the swap x is ${n2} and y is ${n1}, so x - y = ${n2 - n1}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'sw:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'find-bug', name: 'What happens?', level: 3,
                directions: 'What happens when this program runs? Choose the best answer.',
                gen(rng) {
                    const iv = rng.pick(INT_VARS), n = rng.int(5, 20), sv = rng.pick(STR_VARS), sval = rng.pick(STR_VALS[sv]);
                    const t = rng.int(0, 3);
                    let src, right, wrong, sol, expect;
                    if (t === 0) { src = `${iv} = ${n}\nprint("I have " + ${iv})`; right = 'TypeError: text cannot be added to a number'; wrong = [`It prints I have ${n}`, `NameError: ${iv} is not defined`, 'It prints I have']; expect = 'ERROR:TypeError'; sol = `${iv} is an int; + cannot join a string and a number. Use str(${iv}) or an f-string.`; }
                    else if (t === 1) { src = `${iv} = ${n}\nprint("I have " + str(${iv}))`; right = `It prints I have ${n}`; wrong = ['TypeError: text cannot be added to a number', `NameError: ${iv} is not defined`, `It prints I have ${iv}`]; expect = `I have ${n}`; sol = `str(${iv}) turns the number into text, so the two strings join.`; }
                    else if (t === 2) { const cap = HW.cap(iv); src = `${cap} = ${n}\nprint(${iv})`; right = `NameError: ${iv} is not defined`; wrong = [`It prints ${n}`, `It prints ${cap}`, 'TypeError: text cannot be added to a number']; expect = 'ERROR:NameError'; sol = `Python is case-sensitive: the box is called ${cap}, so there is no variable ${iv}.`; }
                    else { src = `${sv} = "${sval}"\nprint(${sv} + ${sv})`; right = `It prints ${sval}${sval}`; wrong = [`It prints ${sval} ${sval}`, 'TypeError: text cannot be added to a number', `It prints ${sv}${sv}`]; expect = `${sval}${sval}`; sol = '+ joins two strings with nothing between them.'; }
                    return { q: HW.code(src), py: src, expect, topic: 'fb:' + right, ans: HW.mc(rng, right, wrong), sol };
                },
            },
            {
                id: 'convert', name: 'Converting types', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const a = rng.int(2, 60), b = rng.int(1, 30), h = rng.pick(HALVES);
                    const t = rng.int(0, 4);
                    let src, out, sol;
                    if (t === 0) { src = `text = "${a}"\nnumber = int(text)\nprint(number + ${b})`; out = String(a + b); sol = `int("${a}") makes the real number ${a}, so the math works: ${a} + ${b} = ${out}.`; }
                    else if (t === 1) { src = `text = "${a}"\nprint(text + "${b}")`; out = `${a}${b}`; sol = 'Both are strings, so + glues the text together instead of adding.'; }
                    else if (t === 2) { src = `age = ${a}\nprint(str(age) + "${b}")`; out = `${a}${b}`; sol = `str(age) turns ${a} into text, and + joins the two strings.`; }
                    else if (t === 3) { src = `price = float("${h}")\nprint(price + ${b})`; out = pyf(h + b); sol = `float("${h}") makes the decimal number ${h}; adding ${b} gives ${out}.`; }
                    else { src = `x = "${a}"\ny = "${b}"\nprint(x + y)\nprint(int(x) + int(y))`; out = `${a}${b}\n${a + b}`; sol = 'Strings glue together with +; after int() they are numbers and really add.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'cv:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write a short Python program that does what is asked. Use good variable names.',
                gen(rng) {
                    const name = rng.pick(NAMES), lvl = rng.int(1, 9), hp = rng.pick(HALVES) + 50, v = rng.pick(INT_VARS), a = rng.int(5, 30), b = rng.int(1, 9);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `Make four variables for a game character: a name (str) set to <b>${name}</b>, a level (int) set to <b>${lvl}</b>, a health (float) set to <b>${hp}</b> and a Boolean that says whether the character has a shield. Print all four.`, topic: 'w:char', ans: HW.open(HW.code(`hero_name = "${name}"\nlevel = ${lvl}\nhealth = ${hp}\nhas_shield = True\nprint(hero_name)\nprint(level)\nprint(health)\nprint(has_shield)`), ['Name is in quotes', `Level is ${lvl} with no quotes`, `Health is ${hp} with a decimal point`, 'Boolean is True or False', 'Four prints'], { grid: true, lines: 8 }) };
                    if (t === 1) return { q: `Make a variable ${HW.c(v)} that starts at <b>${a}</b>. Print it. Then add <b>${b}</b> to it with a shortcut (${HW.c('+=')}) and print it again.`, topic: 'w:short', ans: HW.open(HW.code(`${v} = ${a}\nprint(${v})\n${v} += ${b}\nprint(${v})`), [`${v} = ${a}`, `Uses ${v} += ${b}`, `Prints ${a} then ${a + b}`], { grid: true, lines: 5 }) };
                    if (t === 2) return { q: `Make ${HW.c('first')} hold <b>"${name}"</b> and ${HW.c('second')} hold <b>"${rng.pick(NAMES.filter(x => x !== name))}"</b>. Swap the two boxes in one line, then print ${HW.c('first')}.`, topic: 'w:swap', ans: HW.open(HW.code(`first = "${name}"\nsecond = "Theo"\nfirst, second = second, first\nprint(first)`), ['Two string variables', 'Swaps with first, second = second, first (or a helper variable)', 'Prints the second name'], { grid: true, lines: 5 }) };
                    return { q: `The text ${HW.c(`"${a}"`)} is stored in ${HW.c('text_number')}. Turn it into a real number with ${HW.c('int()')}, add <b>${b}</b>, and print the result (${a + b}).`, topic: 'w:int', ans: HW.open(HW.code(`text_number = "${a}"\nreal_number = int(text_number)\nprint(real_number + ${b})`), ['Uses int() on the text', `Adds ${b}`, `Prints ${a + b}`], { grid: true, lines: 4 }) };
                },
            },
        ],
        assignment: [['value-after', 5], ['type-of', 5], ['valid-name', 3], ['true-false', 2], ['print-quotes', 5], ['trace-output', 6], ['type-output', 4], ['shortcut', 5], ['swap', 5], ['find-bug', 4], ['convert', 3], ['write', 3]],
    });
})();
