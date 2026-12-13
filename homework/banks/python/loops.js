/* Homework: Loops — python/loops.html
   for with range(n), range(a, b), range(a, b, step); looping over strings and lists; while; break and continue;
   adding up with a total; star patterns; nested loops. */
(function () {
    'use strict';

    const FRUITS = ['apple', 'banana', 'cherry', 'mango', 'kiwi', 'pear', 'plum', 'grape', 'lemon', 'peach'];
    const WORDS = ['cat', 'dog', 'sun', 'owl', 'bee', 'cup', 'map', 'hat', 'pen', 'fox', 'code', 'moon', 'star', 'frog', 'ship'];
    const VARS = ['i', 'n', 'count', 'step', 'k', 'num'];
    const rangeList = (a, b, s = 1) => { const out = []; for (let x = a; s > 0 ? x < b : x > b; x += s) out.push(x); return out; };
    const codeB = src => '<pre class="hw-code">' + String(src).replace(/^\n+|\n+$/g, '').split('___').map(HW.esc).join(HW.blank) + '</pre>';   // code block with a blank

    const TF = [
        ['range(5) gives the numbers 0, 1, 2, 3, 4.', true, 'range starts at 0 and stops before 5.'],
        ['range(5) includes the number 5.', false, 'The stop value is never included.'],
        ['range(1, 6) gives 1, 2, 3, 4, 5.', true, 'It starts at 1 and stops before 6.'],
        ['The loop variable in for i in range(3) must be called i.', false, 'You can call it anything: count, n, step.'],
        ['A for loop can step through each character of a string.', true, 'for letter in "cat" visits c, a, t.'],
        ['A for loop can step through each item of a list.', true, 'for fruit in fruits visits every item.'],
        ['A while loop repeats as long as its condition is true.', true, 'It checks the condition before every round.'],
        ['A while loop whose condition never becomes false runs forever.', true, 'That is an infinite loop; something inside must change.'],
        ['break jumps out of the loop immediately.', true, 'The loop stops, and the program continues after it.'],
        ['continue stops the loop completely.', false, 'continue skips to the next time around; break stops the loop.'],
        ['The body of a loop must be indented.', true, 'Indentation shows which lines repeat.'],
        ['for i in range(3): print("Hi") prints Hi three times.', true, 'range(3) has three numbers, so the body runs three times.'],
        ['range(2, 11, 2) gives 2, 4, 6, 8, 10.', true, 'The third number is the step.'],
        ['A for line needs a colon at the end.', true, 'Just like if and while.'],
        ['total += n adds n to total each time around the loop.', true, 'That is how a loop adds things up.'],
        ['A while loop always runs at least once.', false, 'If the condition is false at the start, the body never runs.'],
        ['print("x", end="") keeps the next print on the same line.', true, 'end="" removes the newline.'],
        ['range(10) runs a loop 10 times.', true, 'It has the ten numbers 0 to 9.'],
        ['"*" * 3 gives ***.', true, 'A string times a number repeats it.'],
        ['A loop inside another loop is called a nested loop.', true, 'The inner loop runs fully for every round of the outer loop.'],
        ['In a nested loop with 3 outer rounds and 4 inner rounds, the inner body runs 12 times.', true, '3 × 4 = 12.'],
        ['count = count - 1 inside a while loop helps the loop stop.', true, 'Changing the variable lets the condition become false.'],
        ['range(3, 3) gives one number.', false, 'Start equals stop, so it gives nothing and the loop runs 0 times.'],
        ['After a for loop over range(5) ends, the code after the loop runs once.', true, 'Unindented code after the loop runs once the loop finishes.'],
        ['You can use the loop variable inside an f-string.', true, 'print(f"7 x {i} = {7 * i}") is a common pattern.'],
        ['Loops save you from copying the same line many times.', true, 'That is exactly why loops exist.'],
        ['while True: with a break inside is a valid way to write a loop.', true, 'The break ends the otherwise endless loop.'],
        ['range(1, 10) gives 10 numbers.', false, 'It gives 1 to 9: nine numbers.'],
        ['for letter in "hello" runs 5 times.', true, 'hello has five characters.'],
        ['continue is used to skip one round of the loop.', true, 'The rest of the body is skipped for that round only.'],
    ];

    HW.register({
        id: 'python/loops',
        subject: 'Python', icon: '🔁', title: 'Loops',
        page: 'python/loops.html',
        color: '#099268',
        reminder: 'range(n) counts 0 up to n-1; range(a, b) counts a up to b-1; range(a, b, step) jumps by step. for repeats once per item; while repeats while its condition is true. break stops the loop; continue skips to the next round.',
        practice: [
            {
                id: 'range-output', name: 'range() output', level: 1,
                directions: 'Write exactly what the loop prints, one number per line.',
                gen(rng) {
                    const v = rng.pick(VARS);
                    const t = rng.int(0, 3);
                    let args, nums, sol;
                    if (t === 0) { const n = rng.int(3, 6); args = `${n}`; nums = rangeList(0, n); sol = `range(${n}) starts at 0 and stops before ${n}.`; }
                    else if (t === 1) { const a = rng.int(1, 6), b = a + rng.int(3, 5); args = `${a}, ${b}`; nums = rangeList(a, b); sol = `range(${a}, ${b}) starts at ${a} and stops before ${b}.`; }
                    else if (t === 2) { const a = rng.pick([0, 1, 2, 5, 10]), s = rng.pick([2, 3, 5]), b = a + s * rng.int(3, 5) + rng.int(0, s - 1); args = `${a}, ${b}, ${s}`; nums = rangeList(a, b, s); sol = `The third number is the step: count from ${a} by ${s}, stopping before ${b}.`; }
                    else { const a = rng.int(5, 10), b = a - rng.int(3, 5); args = `${a}, ${b}, -1`; nums = rangeList(a, b, -1); sol = `A step of -1 counts down from ${a}, stopping before ${b}.`; }
                    const src = `for ${v} in range(${args}):\n    print(${v})`;
                    const out = nums.join('\n');
                    return { q: HW.code(src), py: src, expect: out, topic: 'ro:' + args, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'how-many', name: 'How many times?', level: 1,
                directions: 'How many times does the loop body run? Write the number.',
                gen(rng) {
                    const v = rng.pick(VARS);
                    const t = rng.int(0, 4);
                    let head, n, sol, py;
                    if (t === 0) { const k = rng.int(2, 12); head = `for ${v} in range(${k}):`; n = k; sol = `range(${k}) has ${k} numbers (0 to ${k - 1}).`; }
                    else if (t === 1) { const a = rng.int(1, 8), b = a + rng.int(2, 9); head = `for ${v} in range(${a}, ${b}):`; n = b - a; sol = `range(${a}, ${b}) gives ${a} to ${b - 1}: ${b - a} numbers.`; }
                    else if (t === 2) { const w = rng.pick([...WORDS, 'python', 'banana', 'rocket']); head = `for letter in "${w}":`; n = w.length; sol = `"${w}" has ${n} characters, so the body runs once per character.`; }
                    else if (t === 3) { const items = rng.sample(FRUITS, rng.int(2, 5)); head = `for fruit in [${items.map(f => `"${f}"`).join(', ')}]:`; n = items.length; sol = `The list has ${n} items.`; }
                    else { const c = rng.int(3, 8); head = `${v} = ${c}\nwhile ${v} > 0:`; n = c; sol = `${v} goes ${c}, ${c - 1}, … 1; when it reaches 0 the condition is false. That is ${c} rounds.`; py = `${head}\n    print("Hi")\n    ${v} -= 1`; }
                    const src = t === 4 ? `${head}\n    print("Hi")\n    ${v} -= 1` : `${head}\n    print("Hi")`;
                    void py;
                    return { q: HW.code(src), py: src, expect: Array(n).fill('Hi').join('\n'), topic: 'hm:' + head, ans: HW.text(String(n), [String(n), `${n} times`]), sol };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'for-items', name: 'Looping over text and lists', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { const w = rng.pick(WORDS); src = `for letter in "${w}":\n    print(letter)`; out = w.split('').join('\n'); sol = 'The loop visits one character at a time, each printed on its own line.'; }
                    else if (t === 1) { const items = rng.sample(FRUITS, 3), verb = rng.pick(['like', 'love', 'want']); src = `for fruit in [${items.map(f => `"${f}"`).join(', ')}]:\n    print(f"I ${verb} {fruit}")`; out = items.map(f => `I ${verb} ${f}`).join('\n'); sol = 'fruit takes each list item in turn and is dropped into the f-string.'; }
                    else if (t === 2) { const w = rng.pick(WORDS.filter(x => x.length <= 4)); src = `for letter in "${w}":\n    print(letter.upper(), end="")`; out = w.toUpperCase(); sol = 'end="" keeps everything on one line; .upper() makes capitals.'; }
                    else { const nums = rng.sample([2, 3, 4, 5, 6, 7, 8, 9], 3); src = `for n in [${nums.join(', ')}]:\n    print(n * n)`; out = nums.map(n => n * n).join('\n'); sol = `Each number is squared: ${nums.map(n => `${n}×${n}=${n * n}`).join(', ')}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'fi:' + out.replace(/\n/g, ','), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'while-trace', name: 'while loops', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const v = rng.pick(['count', 'n', 'lives', 'steps']);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { const c = rng.int(3, 5), msg = rng.pick(['Blast off!', 'Go!', 'Done', 'Liftoff']); src = `${v} = ${c}\nwhile ${v} > 0:\n    print(${v})\n    ${v} = ${v} - 1\nprint("${msg}")`; out = [...rangeList(c, 0, -1), msg].join('\n'); sol = `${v} counts down ${c} to 1; when it is 0 the loop ends and the last print runs.`; }
                    else if (t === 1) { const lim = rng.pick([10, 12, 15, 20]), s = rng.pick([3, 4, 5]); const nums = []; for (let x = 1; x < lim; x += s) nums.push(x); src = `${v} = 1\nwhile ${v} < ${lim}:\n    print(${v})\n    ${v} += ${s}`; out = nums.join('\n'); sol = `${v} starts at 1 and grows by ${s} each round until it is no longer below ${lim}.`; }
                    else if (t === 2) { const start = rng.int(1, 3); const nums = []; let x = start; while (x <= 50) { nums.push(x); x *= 2; } src = `${v} = ${start}\nwhile ${v} <= 50:\n    print(${v})\n    ${v} *= 2`; out = nums.join('\n'); sol = `${v} doubles each round: the loop stops once it passes 50.`; }
                    else { const c = rng.int(3, 6); src = `${v} = ${c}\nwhile ${v} > 0:\n    ${v} -= 1\n    print(${v})`; out = rangeList(c - 1, -1, -1).join('\n'); sol = `The subtraction happens before the print, so the first number shown is ${c - 1} and the last is 0.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'wt:' + t + out.replace(/\n/g, ','), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'accumulate', name: 'Adding up in a loop', level: 2,
                directions: 'What number does the program print?',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let src, val, sol;
                    if (t === 0) { const k = rng.int(4, 12); src = `total = 0\nfor n in range(1, ${k + 1}):\n    total += n\nprint(total)`; val = (k * (k + 1)) / 2; sol = `1 + 2 + … + ${k} = ${val}.`; }
                    else if (t === 1) { const nums = rng.sample([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15], 4); src = `total = 0\nfor n in [${nums.join(', ')}]:\n    total += n\nprint(total)`; val = nums.reduce((a, b) => a + b, 0); sol = `${nums.join(' + ')} = ${val}.`; }
                    else if (t === 2) { const k = rng.int(5, 15); src = `count = 0\nfor n in range(1, ${k + 1}):\n    if n % 2 == 0:\n        count += 1\nprint(count)`; val = Math.floor(k / 2); sol = `The even numbers from 1 to ${k} are counted: ${val} of them.`; }
                    else { const k = rng.int(3, 6), s = rng.int(2, 3); src = `total = 0\nfor i in range(${k}):\n    total += ${s}\nprint(total)`; val = k * s; sol = `${s} is added ${k} times: ${k} × ${s} = ${val}.`; }
                    return { q: HW.code(src), py: src, expect: String(val), topic: 'acc:' + t + val, ans: HW.text(String(val)), sol };
                },
            },
            {
                id: 'break-continue', name: 'break and continue', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 2), v = rng.pick(['i', 'n', 'k', 'num']), top = rng.int(8, 12);
                    let src, out, sol;
                    if (t === 0) { const stop = rng.int(3, 6); src = `for ${v} in range(1, ${top}):\n    if ${v} == ${stop}:\n        break\n    print(${v})`; out = rangeList(1, stop).join('\n'); sol = `When ${v} reaches ${stop}, break stops the loop before the print, so ${stop} is never shown.`; }
                    else if (t === 1) { const skip = rng.int(2, 5), end = rng.int(skip + 1, 7); src = `for ${v} in range(1, ${end + 1}):\n    if ${v} == ${skip}:\n        continue\n    print(${v})`; out = rangeList(1, end + 1).filter(x => x !== skip).join('\n'); sol = `continue skips only the round where ${v} is ${skip}; the loop carries on to ${end}.`; }
                    else { const skip = rng.int(2, 4), stop = rng.int(skip + 2, 8); src = `for ${v} in range(1, ${top}):\n    if ${v} == ${skip}:\n        continue\n    if ${v} == ${stop}:\n        break\n    print(${v})`; out = rangeList(1, stop).filter(x => x !== skip).join('\n'); sol = `${skip} is skipped by continue; at ${stop} break ends the loop, so nothing from ${stop} on is printed.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'bc:' + t + out.replace(/\n/g, ','), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'fill-range', name: 'Fill in the range', level: 2,
                directions: 'Fill in the blank inside range( ) so the loop prints exactly the numbers shown.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let nums, show, acc, sol;
                    if (t === 0) { const n = rng.int(3, 8); nums = rangeList(0, n); show = `${n}`; acc = [`${n}`, `0, ${n}`, `0,${n}`]; sol = `range(${n}) counts from 0 up to ${n - 1}.`; }
                    else if (t === 1) { const a = rng.int(1, 5), b = a + rng.int(3, 5); nums = rangeList(a, b); show = `${a}, ${b}`; acc = [`${a}, ${b}`, `${a},${b}`]; sol = `Start at ${a}; the stop must be one more than the last number, ${b}.`; }
                    else if (t === 2) { const s = rng.pick([2, 3, 5]), a = rng.pick([0, 1, 2]), k = rng.int(3, 5); nums = rangeList(a, a + s * k, s); const last = nums[nums.length - 1]; show = `${a}, ${last + 1}, ${s}`; acc = []; for (let b = last + 1; b <= last + s; b++) acc.push(`${a}, ${b}, ${s}`, `${a},${b},${s}`); sol = `The step is ${s}; start at ${a} and stop after ${last} (any stop from ${last + 1} to ${last + s} works).`; }
                    else { const a = rng.int(4, 8), b = rng.int(1, a - 2); nums = rangeList(a, b - 1, -1); show = `${a}, ${b - 1}, -1`; acc = [`${a}, ${b - 1}, -1`, `${a},${b - 1},-1`]; sol = `Counting down needs a step of -1; the stop is one below the last number, ${b - 1}.`; }
                    const src = `for i in range(___):\n    print(i)`;
                    return { q: `${codeB(src)}Output: ${HW.c(nums.join(' '))} (one per line)`, py: `for i in range(${show}):\n    print(i)`, expect: nums.join('\n'), topic: 'fr:' + nums.join(','), ans: HW.text(show, acc, { exact: true }), sol };
                },
            },
            {
                id: 'infinite', name: 'Will it stop?', level: 3,
                directions: 'Choose the best answer.',
                gen(rng) {
                    const v = rng.pick(['count', 'n', 'x', 'lives']), c = rng.int(3, 9);
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const bad = `${v} = ${c}\nwhile ${v} > 0:\n    print(${v})`;
                        const goods = [`${v} = ${c}\nwhile ${v} > 0:\n    print(${v})\n    ${v} -= 1`, `for ${v} in range(${c}):\n    print(${v})`, `${v} = 0\nwhile ${v} < ${c}:\n    print(${v})\n    ${v} += 1`];
                        return { q: 'Which loop <b>never stops</b>?', topic: 'inf:' + v, ans: HW.mc(rng, HW.code(bad), goods.map(HW.code)), sol: `Nothing inside the loop changes ${v}, so ${v} > 0 stays true forever.` };
                    }
                    if (t === 1) {
                        const src = `${v} = ${c}\nwhile ${v} > 0:\n    print(${v})\n    ___`;
                        return { q: `${codeB(src)}Which line belongs in the blank so the loop stops?`, topic: 'inf:' + v, py: `${v} = ${c}\nwhile ${v} > 0:\n    print(${v})\n    ${v} -= 1`, expect: rangeList(c, 0, -1).join('\n'), ans: HW.mc(rng, HW.c(`${v} -= 1`), [HW.c(`${v} += 1`), HW.c(`print(${v} - 1)`), HW.c(`${v} == ${v} - 1`)], { exact: true }), sol: `${v} must get smaller each round so that ${v} > 0 eventually becomes false.` };
                    }
                    const src = `${v} = ${c}\nwhile ${v} > 0:\n    print(${v})\n    ${v} += 1`;
                    return { q: `${HW.code(src)}What happens?`, topic: 'inf:' + v, ans: HW.mc(rng, 'It never stops: the number only grows, so the condition stays true', [`It prints ${c} and stops`, `It counts down from ${c} to 1`, 'It prints nothing']), sol: `${v} += 1 makes ${v} bigger, so ${v} > 0 is always true: an infinite loop.` };
                },
            },
            {
                id: 'pattern', name: 'Patterns and tables', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { const k = rng.int(3, 5), ch = rng.pick(['*', '#', '+', 'o']); src = `for n in range(1, ${k + 1}):\n    print("${ch}" * n)`; out = rangeList(1, k + 1).map(n => ch.repeat(n)).join('\n'); sol = `"${ch}" * n repeats the symbol n times, and n grows from 1 to ${k}.`; }
                    else if (t === 1) { const a = rng.int(2, 9), lo = rng.int(1, 4), hi = lo + rng.int(2, 3); src = `for i in range(${lo}, ${hi + 1}):\n    print(f"${a} x {i} = {${a} * i}")`; out = rangeList(lo, hi + 1).map(i => `${a} x ${i} = ${a * i}`).join('\n'); sol = `i runs from ${lo} to ${hi}; each line shows ${a} times i.`; }
                    else { const k = rng.int(3, 5), ch = rng.pick(['*', '#', '+']); src = `for n in range(${k}, 0, -1):\n    print("${ch}" * n)`; out = rangeList(k, 0, -1).map(n => ch.repeat(n)).join('\n'); sol = `n counts down from ${k} to 1, so each row has one fewer symbol.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'pat:' + t + out.replace(/\n/g, ','), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'nested', name: 'A loop inside a loop', level: 3,
                directions: 'Answer the question about the nested loop.',
                gen(rng) {
                    const a = rng.int(2, 3), b = rng.int(2, 3);
                    const t = rng.int(0, 1);
                    if (t === 0) {
                        const src = `for row in range(${a}):\n    for col in range(${b}):\n        print(row, col)`;
                        const out = rangeList(0, a).flatMap(r => rangeList(0, b).map(c => `${r} ${c}`)).join('\n');
                        return { q: `${HW.code(src)}Write exactly what it prints.`, py: src, expect: out, topic: `ne:${a}${b}`, ans: HW.text(out, [out], { exact: true }), sol: `For every row (0 to ${a - 1}) the inner loop runs through every col (0 to ${b - 1}): ${a * b} lines.` };
                    }
                    const A = rng.int(2, 5), B = rng.int(2, 5);
                    const src = `for i in range(${A}):\n    for j in range(${B}):\n        print("Hi")`;
                    return { q: `${HW.code(src)}How many times is Hi printed?`, py: src, expect: Array(A * B).fill('Hi').join('\n'), topic: `ne:${A}${B}`, ans: HW.text(String(A * B), [String(A * B), `${A * B} times`]), sol: `The inner loop runs ${B} times for each of the ${A} outer rounds: ${A} × ${B} = ${A * B}.` };
                },
            },
            {
                id: 'write', name: 'Write the loop', level: 3,
                directions: 'Write a short Python program that does what is asked.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    const a = rng.int(2, 12), n = rng.int(5, 20), k = rng.int(3, 6);
                    if (t === 0) return { q: `Use a ${HW.c('for')} loop with ${HW.c('range()')} to print the numbers from 1 to ${n}, one per line.`, topic: 'w:range', ans: HW.open(HW.code(`for i in range(1, ${n + 1}):\n    print(i)`), [`range(1, ${n + 1})`, 'Indented print of the loop variable'], { grid: true, lines: 3 }) };
                    if (t === 1) return { q: `Print the ${a} times table from ${a} × 1 to ${a} × 10, one line each, like ${HW.c(`${a} x 1 = ${a}`)}.`, topic: 'w:table', ans: HW.open(HW.code(`for i in range(1, 11):\n    print(f"${a} x {i} = {${a} * i}")`), ['range(1, 11)', `An f-string with ${a} * i`], { grid: true, lines: 3 }) };
                    if (t === 2) return { q: `Use a loop and a ${HW.c('total')} variable to add up all the whole numbers from 1 to ${n}, then print the total (${(n * (n + 1)) / 2}).`, topic: 'w:sum', ans: HW.open(HW.code(`total = 0\nfor n in range(1, ${n + 1}):\n    total += n\nprint(total)`), ['total starts at 0', `Loop over range(1, ${n + 1})`, 'total += n inside; print after the loop'], { grid: true, lines: 5 }) };
                    return { q: `Use a ${HW.c('while')} loop to count down from ${k} to 1, one number per line, then print ${HW.c('Blast off!')}.`, topic: 'w:while', ans: HW.open(HW.code(`n = ${k}\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Blast off!")`), ['while n > 0:', 'n gets smaller inside the loop', 'Blast off! printed after the loop, not indented'], { grid: true, lines: 6 }) };
                },
            },
        ],
        assignment: [['range-output', 6], ['how-many', 6], ['true-false', 3], ['for-items', 5], ['while-trace', 5], ['accumulate', 5], ['break-continue', 5], ['fill-range', 5], ['infinite', 3], ['pattern', 2], ['nested', 2], ['write', 3]],
    });
})();
