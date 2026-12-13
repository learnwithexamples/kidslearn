/* Homework: Numbers & Math — python/numbers.html
   + - * / (division gives a float), ** // %, order of operations, int() float() str(), += -= *=,
   round() abs() max() min() sum(), f-string :.2f, // and % for sharing, time and digits. */
(function () {
    'use strict';

    const pyf = n => (Number.isInteger(n) ? n + '.0' : String(n));       // how Python prints a float
    const VARS = ['score', 'total', 'coins', 'points', 'count', 'steps', 'apples', 'gems'];
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo'];
    const THINGS = ['cats', 'books', 'apples', 'stars', 'coins', 'cookies', 'stickers', 'marbles'];

    const OPS = [
        ['+', 'addition', 'adds the two numbers'], ['-', 'subtraction', 'takes the second number away'], ['*', 'multiplication', 'multiplies (Python uses * not ×)'],
        ['/', 'division', 'divides and always gives a float'], ['**', 'power', 'raises to a power (2 ** 3 is 2 × 2 × 2)'], ['//', 'floor division', 'divides and drops the decimal part'], ['%', 'modulo (remainder)', 'gives the remainder of a division'],
    ];

    const TF = [
        ['6 / 3 gives 2.0, not 2.', true, 'Division with / always gives a float.'],
        ['7 // 2 is 3.', true, 'Floor division drops the decimal part of 3.5.'],
        ['7 % 2 is 1.', true, '7 ÷ 2 is 3 remainder 1; % gives the remainder.'],
        ['2 ** 3 is 6.', false, '** is power: 2 × 2 × 2 = 8.'],
        ['Python uses x for multiplication.', false, 'Multiplication is *.'],
        ['2 + 3 * 4 is 20.', false, 'Multiplication comes first: 2 + 12 = 14.'],
        ['(2 + 3) * 4 is 20.', true, 'Parentheses first: 5 × 4 = 20.'],
        ['"5" + 3 gives 8.', false, '"5" is text; adding text and a number is a TypeError.'],
        ['int("5") + 3 gives 8.', true, 'int() turns the text into a number first.'],
        ['str(5) + " cats" gives 5 cats.', true, 'str() turns the number into text so + can join them.'],
        ['score += 5 means score = score + 5.', true, '+= is the shortcut for adding.'],
        ['score *= 2 doubles score.', true, '*= multiplies the variable by 2 and stores it back.'],
        ['10 % 5 is 0.', true, '10 divides evenly by 5, so there is no remainder.'],
        ['n % 2 == 0 is True when n is even.', true, 'An even number has remainder 0 when divided by 2.'],
        ['n % 2 == 0 is True when n is odd.', false, 'An odd number leaves remainder 1.'],
        ['round(2.7) is 3.', true, 'round() rounds to the nearest whole number.'],
        ['abs(-9) is -9.', false, 'abs() throws away the minus sign: 9.'],
        ['max(3, 8, 5) is 8.', true, 'max() gives the biggest value.'],
        ['sum([1, 2, 3]) is 6.', true, 'sum() adds up the numbers in the list.'],
        ['float("2.5") is the number 2.5.', true, 'float() turns text into a decimal number.'],
        ['5 ** 2 is 25.', true, '5 squared is 25.'],
        ['17 // 5 is 3.4.', false, '// drops the decimal: 3. It is / that gives 3.4.'],
        ['9 / 3 is an int.', false, '/ always gives a float: 3.0.'],
        ['Parentheses change the order Python does the math.', true, 'Whatever is in parentheses is worked out first.'],
        ['round(3.14159, 2) is 3.14.', true, 'The 2 means keep two decimal places.'],
        ['min(4, 2, 9) is 9.', false, 'min() gives the smallest: 2.'],
        ['20 - 6 / 2 is 7.0.', false, 'Division first: 20 - 3.0 = 17.0.'],
        ['In an f-string, {price:.2f} shows price with 2 decimal places.', true, ':.2f means a float with two digits after the point.'],
        ['3 * 3 * 3 is the same as 3 ** 3.', true, 'Both are 27.'],
        ['The remainder of 12 ÷ 4 is 0.', true, '12 % 4 is 0 because 12 divides evenly.'],
        ['10 // 3 is 3.', true, '10 ÷ 3 is 3.33…; // keeps the whole part.'],
        ['10 % 3 is 3.', false, '10 ÷ 3 is 3 remainder 1, so 10 % 3 is 1.'],
        ['str(3) + str(4) gives 34.', true, 'Both become strings, and + joins text.'],
        ['float("3") is 3.0.', true, 'float() always gives a number with a decimal point.'],
        ['5 - 2 * 2 is 6.', false, 'Multiply first: 5 - 4 = 1.'],
        ['score -= 3 makes score 3 smaller.', true, '-= is the shortcut for subtracting.'],
        ['1 / 4 is 0.25.', true, 'Division gives the exact decimal.'],
        ['abs(7) is 7.', true, 'A positive number stays the same.'],
        ['2 * 3 ** 2 is 36.', false, 'Power first: 3 ** 2 = 9, then 2 * 9 = 18.'],
        ['max(2, 9) + min(2, 9) is 11.', true, '9 + 2 = 11.'],
    ];

    HW.register({
        id: 'python/numbers',
        subject: 'Python', icon: '🧮', title: 'Numbers & Math',
        page: 'python/numbers.html',
        color: '#5f3dc4',
        reminder: 'Operators: + - * and / (always a float), ** power, // whole-number division, % remainder. Parentheses go first, then * / // %, then + -. Convert with int(), float(), str().',
        practice: [
            {
                id: 'operator', name: 'One operator', level: 1,
                directions: 'What does the line print? (Watch out: / always gives a decimal point.)',
                gen(rng) {
                    const t = rng.int(0, 6);
                    let expr, val, sol;
                    if (t === 0) { const a = rng.int(5, 60), b = rng.int(3, 40); expr = `${a} + ${b}`; val = String(a + b); sol = 'Plain addition.'; }
                    else if (t === 1) { const a = rng.int(20, 90), b = rng.int(3, 19); expr = `${a} - ${b}`; val = String(a - b); sol = 'Plain subtraction.'; }
                    else if (t === 2) { const a = rng.int(3, 12), b = rng.int(3, 12); expr = `${a} * ${b}`; val = String(a * b); sol = '* multiplies.'; }
                    else if (t === 3) { const b = rng.int(2, 6), q = rng.int(2, 9); expr = `${b * q} / ${b}`; val = pyf(q); sol = `/ always gives a float, so the answer is ${val} with a decimal point.`; }
                    else if (t === 4) { const [a, b] = rng.pick([[2, 3], [2, 4], [3, 2], [3, 3], [4, 2], [5, 2], [6, 2], [10, 2], [2, 5], [7, 2], [9, 2], [10, 3], [2, 6]]); expr = `${a} ** ${b}`; val = String(a ** b); sol = `** is power: ${Array(b).fill(a).join(' × ')} = ${val}.`; }
                    else if (t === 5) { const b = rng.int(2, 9), a = rng.int(b + 1, 50); expr = `${a} // ${b}`; val = String(Math.floor(a / b)); sol = `${a} ÷ ${b} is ${val} remainder ${a % b}; // keeps only the whole part.`; }
                    else { const b = rng.int(2, 9), a = rng.int(b + 1, 50); expr = `${a} % ${b}`; val = String(a % b); sol = `${a} ÷ ${b} is ${Math.floor(a / b)} remainder ${val}; % gives the remainder.`; }
                    const src = `print(${expr})`;
                    return { q: HW.c(src), py: src, expect: val, topic: 'op:' + expr, ans: HW.text(val, [val]), sol };
                },
            },
            {
                id: 'which-op', name: 'Which operator?', level: 1,
                directions: 'Choose the operator or the answer.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const [sym, name, why] = rng.pick(OPS);
                        const wrong = rng.sample(OPS.filter(o => o[0] !== sym).map(o => HW.c(o[0])), 3);
                        return { q: `Which operator does <b>${name}</b>?`, topic: 'wo:' + sym, ans: HW.mc(rng, HW.c(sym), wrong, { inline: true, exact: true }), sol: `${HW.c(sym)} ${why}.` };
                    }
                    const b = rng.int(2, 6), q = rng.int(2, 9), a = b * q;
                    const t = rng.int(0, 2);
                    if (t === 0) return { q: `What does ${HW.c(`${a} / ${b}`)} give?`, topic: 'wo:/', py: `print(${a} / ${b})`, expect: pyf(q), ans: HW.mc(rng, pyf(q), [String(q), String(a - b), pyf(a * b)], { inline: true, exact: true }), sol: '/ always gives a float, even when the numbers divide evenly.' };
                    const n = rng.int(10, 60), d = rng.int(3, 9);
                    if (t === 1) return { q: `Which expression gives the <b>remainder</b> of ${n} ÷ ${d}?`, topic: 'wo:%', ans: HW.mc(rng, HW.c(`${n} % ${d}`), [HW.c(`${n} // ${d}`), HW.c(`${n} / ${d}`), HW.c(`${n} ** ${d}`)], { inline: true, exact: true }), sol: `% is the remainder operator: ${n} % ${d} is ${n % d}.` };
                    return { q: `Which expression gives the <b>whole-number part</b> of ${n} ÷ ${d}, dropping the decimals?`, topic: 'wo://', ans: HW.mc(rng, HW.c(`${n} // ${d}`), [HW.c(`${n} % ${d}`), HW.c(`${n} / ${d}`), HW.c(`${n} - ${d}`)], { inline: true, exact: true }), sol: `// is floor division: ${n} // ${d} is ${Math.floor(n / d)}.` };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'order-ops', name: 'Order of operations', level: 2,
                directions: 'Work out what the line prints. Remember: parentheses first, then * / // %, then + and -.',
                gen(rng) {
                    const a = rng.int(2, 9), b = rng.int(2, 9), c = rng.int(2, 9);
                    const t = rng.int(0, 5);
                    let expr, val, sol;
                    if (t === 0) { expr = `${a} + ${b} * ${c}`; val = String(a + b * c); sol = `Multiply first: ${b} * ${c} = ${b * c}, then add ${a}.`; }
                    else if (t === 1) { expr = `(${a} + ${b}) * ${c}`; val = String((a + b) * c); sol = `Parentheses first: ${a + b} * ${c} = ${val}.`; }
                    else if (t === 2) { const big = rng.int(20, 40), e = rng.int(2, 8) * 2; expr = `${big} - ${e} / 2`; val = pyf(big - e / 2); sol = `Divide first: ${e} / 2 = ${pyf(e / 2)}, then ${big} - ${pyf(e / 2)} = ${val} (a float because of /).`; }
                    else if (t === 3) { const big = rng.int(20, 40), e = rng.int(2, 8) * 2; expr = `(${big} - ${e}) / 2`; val = pyf((big - e) / 2); sol = `Parentheses first: ${big - e}, then / 2 gives ${val} (a float).`; }
                    else if (t === 4) { expr = `${a} * ${b} - ${c}`; val = String(a * b - c); sol = `Multiply first: ${a * b}, then subtract ${c}.`; }
                    else { expr = `${a} + ${b} ** 2`; val = String(a + b * b); sol = `Power first: ${b} ** 2 = ${b * b}, then add ${a}.`; }
                    const src = `print(${expr})`;
                    return { q: HW.c(src), py: src, expect: val, topic: 'oo:' + expr, ans: HW.text(val, [val]), sol };
                },
            },
            {
                id: 'floor-mod', name: 'Sharing with // and %', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const friends = rng.int(3, 7), each = rng.int(2, 6), left = rng.int(1, friends - 1), slices = friends * each + left;
                    const thing = rng.pick(['pizza slices', 'cookies', 'stickers', 'marbles', 'candies', 'cards']);
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { src = `${thing.split(' ').pop()} = ${slices}\nfriends = ${friends}\nprint(f"Each friend gets {${thing.split(' ').pop()} // friends}")\nprint(f"Leftover: {${thing.split(' ').pop()} % friends}")`; out = `Each friend gets ${each}\nLeftover: ${left}`; sol = `${slices} ÷ ${friends} is ${each} remainder ${left}: // gives ${each} and % gives ${left}.`; }
                    else if (t === 1) { const m = rng.int(2, 12), s = rng.int(1, 59), total = m * 60 + s; src = `total_seconds = ${total}\nminutes = total_seconds // 60\nseconds = total_seconds % 60\nprint(minutes, "min", seconds, "sec")`; out = `${m} min ${s} sec`; sol = `${total} // 60 = ${m} whole minutes; ${total} % 60 = ${s} seconds left over.`; }
                    else { const n = rng.int(10, 99); src = `n = ${n}\nprint(n // 10)\nprint(n % 10)`; out = `${Math.floor(n / 10)}\n${n % 10}`; sol = `n // 10 is the tens digit; n % 10 is the ones digit.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'fm:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'convert', name: 'Text and numbers', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const a = rng.int(2, 30), b = rng.int(2, 9), thing = rng.pick(THINGS), h = rng.pick([0.5, 1.5, 2.5, 3.5, 4.5, 2.25, 0.75]);
                    const t = rng.int(0, 4);
                    let src, out, sol;
                    if (t === 0) { src = `print(int("${a}") + ${b})`; out = String(a + b); sol = `int("${a}") turns the text into the number ${a}, then ${a} + ${b} = ${out}.`; }
                    else if (t === 1) { src = `print(str(${a}) + " ${thing}")`; out = `${a} ${thing}`; sol = `str(${a}) makes the text "${a}", and + joins the two strings.`; }
                    else if (t === 2) { src = `print("${a}" + "${b}")`; out = `${a}${b}`; sol = 'Both are strings, so + glues them together instead of adding.'; }
                    else if (t === 3) { src = `print(float("${h}") * 2)`; out = pyf(h * 2); sol = `float("${h}") is the number ${h}; times 2 is ${out}.`; }
                    else { src = `count = "${a}"\ntotal = int(count) + ${b}\nprint(f"{total} ${thing}")`; out = `${a + b} ${thing}`; sol = `int(count) makes a real number, ${a} + ${b} = ${a + b}, and the f-string adds the word.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'cv:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'shortcut', name: 'Math shortcuts', level: 2,
                directions: 'What is the value of the variable at the end? Write the number.',
                gen(rng) {
                    const v = rng.pick(VARS), a = rng.int(2, 20), b = rng.int(2, 15), c = rng.int(2, 4);
                    const t = rng.int(0, 3);
                    let src, val, sol;
                    if (t === 0) { src = `${v} = ${a}\n${v} += ${b}\n${v} *= ${c}`; val = (a + b) * c; sol = `${a} + ${b} = ${a + b}, then *= ${c} gives ${val}.`; }
                    else if (t === 1) { src = `${v} = ${a}\n${v} *= ${c}\n${v} -= ${b}`; val = a * c - b; sol = `${a} * ${c} = ${a * c}, then -= ${b} gives ${val}.`; }
                    else if (t === 2) { src = `${v} = ${a}\n${v} -= ${c}\n${v} += ${b}\n${v} += ${b}`; val = a - c + 2 * b; sol = `${a} - ${c} = ${a - c}, then + ${b} twice: ${val}.`; }
                    else { src = `${v} = ${a}\n${v} **= 2\n${v} += ${b}`; val = a * a + b; sol = `**= 2 squares it: ${a * a}; then + ${b} = ${val}.`; }
                    return { q: `${HW.code(src)}${HW.c(v)} = ?`, py: src + `\nprint(${v})`, expect: String(val), topic: `sc:${val}`, ans: HW.text(String(val)), sol };
                },
            },
            {
                id: 'builtins', name: 'round, abs, max, min, sum', level: 2,
                directions: 'What does the line print?',
                gen(rng) {
                    const t = rng.int(0, 5);
                    let expr, val, sol;
                    if (t === 0) { const x = rng.int(1, 9) + rng.pick([0.2, 0.3, 0.6, 0.7, 0.8, 0.1, 0.9]); const r = Math.round(x); expr = `round(${x.toFixed(1)})`; val = String(r); sol = `${x.toFixed(1)} rounds to the nearest whole number, ${r}.`; }
                    else if (t === 1) { const x = rng.int(1, 9) + (rng.int(11, 88) * 10 + rng.pick([1, 2, 3, 4, 6, 7, 8, 9])) / 1000; const r = Math.round(x * 100) / 100; expr = `round(${x}, 2)`; val = r.toFixed(2).replace(/0$/, ''); sol = 'The 2 means keep two decimal places.'; }
                    else if (t === 2) { const n = rng.int(2, 40); expr = `abs(-${n})`; val = String(n); sol = 'abs() throws away the minus sign.'; }
                    else if (t === 3) { const nums = rng.sample([3, 5, 8, 12, 15, 6, 9, 20, 1, 7, 14, 2], 4); expr = `max(${nums.join(', ')})`; val = String(Math.max(...nums)); sol = 'max() gives the biggest of the numbers.'; }
                    else if (t === 4) { const nums = rng.sample([3, 5, 8, 12, 15, 6, 9, 20, 1, 7, 14, 2], 4); expr = `min(${nums.join(', ')})`; val = String(Math.min(...nums)); sol = 'min() gives the smallest of the numbers.'; }
                    else { const nums = rng.sample([3, 5, 8, 12, 15, 6, 9, 20, 1, 7, 14, 2], 3); expr = `sum([${nums.join(', ')}])`; val = String(nums.reduce((s, x) => s + x, 0)); sol = `sum() adds up the list: ${nums.join(' + ')} = ${val}.`; }
                    const src = `print(${expr})`;
                    return { q: HW.c(src), py: src, expect: val, topic: 'bi:' + expr, ans: HW.text(val, [val]), sol };
                },
            },
            {
                id: 'even-odd', name: 'Even or odd with %', level: 2,
                directions: 'Does the line print True or False?',
                gen(rng) {
                    const n = rng.int(3, 99), d = rng.pick([2, 2, 3, 5]);
                    const r = n % d;
                    const t = rng.int(0, 2);
                    let src, val, sol;
                    if (t === 0) { src = `print(${n} % ${d} == 0)`; val = r === 0 ? 'True' : 'False'; sol = `${n} ÷ ${d} leaves remainder ${r}, so ${n} % ${d} == 0 is ${val}.`; }
                    else if (t === 1) { src = `n = ${n}\nprint(n % 2 == 1)`; val = n % 2 === 1 ? 'True' : 'False'; sol = `${n} is ${n % 2 ? 'odd' : 'even'}, so n % 2 is ${n % 2}.`; }
                    else { src = `n = ${n}\nprint(n % ${d})`; val = String(r); sol = `${n} ÷ ${d} is ${Math.floor(n / d)} remainder ${r}.`; }
                    if (t === 2) return { q: HW.code(src), py: src, expect: val, topic: 'eo:' + n, ans: HW.text(val), sol };
                    return { q: HW.code(src), py: src, expect: val, topic: 'eo:' + n, ans: HW.choice2(val, ['True', 'False']), sol };
                },
            },
            {
                id: 'format', name: 'Money formatting', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const price = rng.pick([4.5, 2.25, 3.75, 1.5, 6.25, 0.75, 2.5, 9.5]), qty = rng.int(2, 6), name = rng.pick(NAMES);
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    const total = price * qty;
                    if (t === 0) { src = `price = ${price}\nquantity = ${qty}\nprint(f"{quantity} items cost {price * quantity:.2f} dollars")`; out = `${qty} items cost ${total.toFixed(2)} dollars`; sol = `${price} × ${qty} = ${total}; :.2f shows it with exactly two decimals.`; }
                    else if (t === 1) { const c = rng.pick([10, 20, 25, 30, 15]); const f = c * 9 / 5 + 32; src = `celsius = ${c}\nfahrenheit = celsius * 9 / 5 + 32\nprint(f"{celsius}C = {fahrenheit:.1f}F")`; out = `${c}C = ${f.toFixed(1)}F`; sol = `${c} × 9 / 5 + 32 = ${f}; :.1f shows one decimal place.`; }
                    else { src = `price = ${price}\nprint(f"Price: {price:.2f}")\nprint(price)`; out = `Price: ${price.toFixed(2)}\n${price}`; sol = `:.2f always shows two decimals; a plain print shows the number as it is, ${price}.`; }
                    void name;
                    return { q: HW.code(src), py: src, expect: out, topic: 'fmt:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'trace', name: 'Trace the program', level: 3,
                directions: 'Write exactly what the program prints, one line per print().',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { const n = rng.int(100, 999); src = `n = ${n}\nprint(n // 100)\nprint((n // 10) % 10)\nprint(n % 10)`; out = `${Math.floor(n / 100)}\n${Math.floor(n / 10) % 10}\n${n % 10}`; sol = `n // 100 is the hundreds digit; (n // 10) % 10 is the tens digit; n % 10 is the ones digit.`; }
                    else if (t === 1) { const change = rng.int(26, 99); const q = Math.floor(change / 25), r1 = change % 25, d = Math.floor(r1 / 10), r2 = r1 % 10; src = `change = ${change}\nquarters = change // 25\nchange = change % 25\ndimes = change // 10\nchange = change % 10\nprint(quarters, dimes, change)`; out = `${q} ${d} ${r2}`; sol = `${change} has ${q} quarters (${q * 25}) leaving ${r1}; ${r1} has ${d} dimes leaving ${r2} cents.`; }
                    else { const a = rng.int(2, 9), b = rng.int(2, 9); src = `a = ${a}\nb = ${b}\nprint(a + b)\nprint(a / b * b)\nprint(a ** 2 - b)`; out = `${a + b}\n${pyf(a)}\n${a * a - b}`; sol = `a / b * b gives a back again, but as a float ${pyf(a)}; a ** 2 - b = ${a * a} - ${b}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'tr:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'error', name: 'Error or answer?', level: 3,
                directions: 'What happens when this line runs?',
                gen(rng) {
                    const a = rng.int(2, 9), b = rng.int(2, 9), thing = rng.pick(THINGS);
                    const t = rng.int(0, 3);
                    let src, right, wrong, expect, sol;
                    if (t === 0) { src = `print("${a}" + ${b})`; right = 'TypeError: cannot add text and a number'; wrong = [`It prints ${a + b}`, `It prints ${a}${b}`, 'ZeroDivisionError']; expect = 'ERROR:TypeError'; sol = `"${a}" is a string and ${b} is an int; convert first with int("${a}").`; }
                    else if (t === 1) { src = `print(${a} / 0)`; right = 'ZeroDivisionError: you cannot divide by zero'; wrong = ['It prints 0', `It prints ${a}`, 'TypeError: cannot add text and a number']; expect = 'ERROR:ZeroDivisionError'; sol = 'Dividing by zero is impossible, so Python stops with ZeroDivisionError.'; }
                    else if (t === 2) { src = `print(int("${thing}"))`; right = 'ValueError: that text is not a number'; wrong = ['It prints 0', `It prints ${thing}`, 'TypeError: cannot add text and a number']; expect = 'ERROR:ValueError'; sol = `int() can only convert text that looks like a whole number; "${thing}" does not.`; }
                    else { src = `print(int("${a}") * ${b})`; right = `It prints ${a * b}`; wrong = [`It prints ${a}${b}`, 'TypeError: cannot add text and a number', 'ValueError: that text is not a number']; expect = String(a * b); sol = `int("${a}") is the number ${a}, so ${a} * ${b} = ${a * b}.`; }
                    return { q: HW.c(src), py: src, expect, topic: 'er:' + right, ans: HW.mc(rng, right, wrong), sol };
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write a short Python program that does what is asked.',
                gen(rng) {
                    const bags = rng.int(3, 9), per = rng.int(6, 30), slices = rng.int(13, 29), friends = rng.int(3, 6), secs = rng.int(100, 900);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `You have ${HW.c(`bags = ${bags}`)} bags with ${HW.c(`per_bag = ${per}`)} candies each. Store both in variables, multiply them, and print the total (${bags * per}).`, topic: 'w:mul', ans: HW.open(HW.code(`bags = ${bags}\nper_bag = ${per}\nprint(bags * per_bag)`), ['Two variables', 'Multiplies with *', `Prints ${bags * per}`], { grid: true, lines: 4 }) };
                    if (t === 1) return { q: `There are ${HW.c(`slices = ${slices}`)} pizza slices and ${HW.c(`friends = ${friends}`)}. Print how many whole slices each friend gets, then how many are left over. Use ${HW.c('//')} and ${HW.c('%')}.`, topic: 'w:share', ans: HW.open(HW.code(`slices = ${slices}\nfriends = ${friends}\nprint(slices // friends)\nprint(slices % friends)`), [`Uses // (gives ${Math.floor(slices / friends)})`, `Uses % (gives ${slices % friends})`], { grid: true, lines: 5 }) };
                    if (t === 2) return { q: `${HW.c(`total_seconds = ${secs}`)}. Work out the minutes with ${HW.c('//')} and the leftover seconds with ${HW.c('%')}, then print them in one f-string like ${HW.c(`${Math.floor(secs / 60)} minutes and ${secs % 60} seconds`)}.`, topic: 'w:time', ans: HW.open(HW.code(`total_seconds = ${secs}\nminutes = total_seconds // 60\nseconds = total_seconds % 60\nprint(f"{minutes} minutes and {seconds} seconds")`), ['// 60 for minutes', '% 60 for seconds', 'An f-string with both values'], { grid: true, lines: 5 }) };
                    const price = rng.pick([4.5, 2.25, 3.75, 1.5]), qty = rng.int(2, 5);
                    return { q: `${HW.c(`price = ${price}`)} and ${HW.c(`quantity = ${qty}`)}. Print the total cost with exactly two decimals using ${HW.c('{...:.2f}')}, like ${HW.c(`Total: ${(price * qty).toFixed(2)} dollars`)}.`, topic: 'w:fmt', ans: HW.open(HW.code(`price = ${price}\nquantity = ${qty}\nprint(f"Total: {price * quantity:.2f} dollars")`), ['Multiplies price by quantity', 'Uses :.2f inside the braces'], { grid: true, lines: 4 }) };
                },
            },
        ],
        assignment: [['operator', 7], ['which-op', 4], ['true-false', 4], ['order-ops', 5], ['floor-mod', 4], ['convert', 4], ['shortcut', 4], ['builtins', 4], ['even-odd', 4], ['format', 3], ['trace', 3], ['error', 2], ['write', 2]],
    });
})();
