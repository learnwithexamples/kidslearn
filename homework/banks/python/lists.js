/* Homework: Lists — python/lists.html
   [ ] with commas; index from 0 and [-1]; len; changing items; .append() .insert() .remove() .pop();
   looping; sum max min sort sorted; in .count() .index(); enumerate; building a new list; lists of lists. */
(function () {
    'use strict';

    const FRUITS = ['apple', 'banana', 'cherry', 'mango', 'kiwi', 'pear', 'plum', 'grape', 'lemon', 'peach', 'fig', 'lime'];
    const ANIMALS = ['cat', 'dog', 'fox', 'owl', 'bee', 'ant', 'cow', 'elk', 'hen', 'yak'];
    const COLORS = ['red', 'blue', 'green', 'gold', 'pink', 'teal', 'gray'];
    const ITEMS = ['milk', 'eggs', 'bread', 'rice', 'soap', 'jam', 'tea', 'salt'];
    const LISTVARS = ['fruits', 'animals', 'colors', 'cart'];
    const BANK = { fruits: FRUITS, animals: ANIMALS, colors: COLORS, cart: ITEMS };
    const pyList = arr => `[${arr.map(x => (typeof x === 'string' ? `'${x}'` : x)).join(', ')}]`;
    const srcList = arr => `[${arr.map(x => (typeof x === 'string' ? `"${x}"` : x)).join(', ')}]`;
    const NUMS = [3, 1, 4, 1, 5, 9, 2, 6, 7, 8, 12, 15, 20, 10];
    const pyf = n => (Number.isInteger(n) ? n + '.0' : String(n));

    const METHODS = [
        ['adds an item to the <b>end</b> of a list', '.append()', '.append(x) puts x at the end'],
        ['puts an item at a chosen <b>position</b>', '.insert()', '.insert(i, x) puts x at position i'],
        ['removes an item by its <b>value</b>', '.remove()', '.remove(x) deletes the first x it finds'],
        ['removes and gives back the <b>last</b> item', '.pop()', '.pop() takes the last item off and returns it'],
        ['puts the list in order, changing the list itself', '.sort()', '.sort() orders the list in place'],
        ['counts how many times a value appears', '.count()', '.count(x) counts the x items'],
        ['gives the position of the first matching item', '.index()', '.index(x) finds where x first appears'],
        ['tells you how many items a list has', 'len()', 'len(list) is the number of items'],
        ['adds up all the numbers in a list', 'sum()', 'sum(list) is the total'],
        ['gives the biggest number in a list', 'max()', 'max(list) is the largest item'],
        ['gives the smallest number in a list', 'min()', 'min(list) is the smallest item'],
        ['gives a sorted <b>copy</b> and leaves the list unchanged', 'sorted()', 'sorted(list) returns a new ordered list'],
        ['checks whether a value is somewhere in the list', 'in', '"x" in list gives True or False'],
    ];

    const TF = [
        ['A list is written with square brackets and commas.', true, 'fruits = ["apple", "banana"].'],
        ['The first item of a list is at index 1.', false, 'Lists start at 0, like strings.'],
        ['fruits[-1] is the last item of fruits.', true, 'Negative indexes count from the end.'],
        ['len(fruits) tells you how many items are in fruits.', true, 'len() counts the items.'],
        ['.append() adds an item to the front of the list.', false, '.append() adds to the end; .insert(0, x) adds to the front.'],
        ['.pop() removes the last item and gives it back.', true, 'You can store it: last = fruits.pop().'],
        ['.remove("kiwi") deletes the item "kiwi" from the list.', true, '.remove() deletes by value.'],
        ['A list can hold strings and numbers at the same time.', true, '["Maya", 11, True] is a valid list.'],
        ['You cannot change an item once the list is made.', false, 'fruits[0] = "mango" replaces the first item.'],
        ['sum([1, 2, 3]) is 6.', true, 'sum() adds up the numbers.'],
        ['nums.sort() gives back a new list and leaves nums alone.', false, '.sort() changes nums itself; sorted(nums) makes a copy.'],
        ['sorted(nums) leaves nums unchanged.', true, 'sorted() returns a sorted copy.'],
        ['"apple" in fruits gives True or False.', true, 'in checks whether the item is there.'],
        ['A for loop visits every item of a list, in order.', true, 'for s in scores: runs once per item.'],
        ['fruits[3] works on a list of three items.', false, 'Three items have indexes 0, 1, 2; index 3 is an IndexError.'],
        ['max([4, 9, 2]) is 9.', true, 'max() gives the biggest.'],
        ['.insert(1, "kiwi") puts "kiwi" at position 1.', true, 'The old item at 1 moves to 2.'],
        ['An empty list is written [].', true, 'You can append items to it later.'],
        ['.count("red") tells you how many times "red" appears.', true, '.count() counts matching items.'],
        ['.index("green") gives the position of the first "green".', true, 'It returns the index number.'],
        ['Printing a list shows the items in square brackets.', true, "print(['a', 'b']) shows the brackets and quotes."],
        ['enumerate(menu, start=1) gives each item together with a number starting at 1.', true, 'That is how you make a numbered list.'],
        ['[n * n for n in nums] builds a new list of squares.', true, 'That is a list comprehension.'],
        ['A list of lists lets you store a grid.', true, 'grid[1][1] is the middle of a 3 × 3 grid.'],
        ['fruits[0:2] gives the first two items as a new list.', true, 'Slicing works on lists like on strings.'],
        ['min([5, 2, 8]) is 8.', false, 'min() gives the smallest: 2.'],
        ['.append() can only add strings.', false, 'You can append any value: numbers, Booleans, even lists.'],
        ['After fruits.pop(), the list is one item shorter.', true, 'pop removes an item.'],
        ['The items in a list keep the order you put them in.', true, 'Lists are ordered.'],
        ['len([]) is 0.', true, 'An empty list has no items.'],
    ];

    HW.register({
        id: 'python/lists',
        subject: 'Python', icon: '📋', title: 'Lists',
        page: 'python/lists.html',
        color: '#e67700',
        reminder: 'A list keeps items in order inside [ ]. Index from 0; [-1] is the last item. .append() adds to the end, .insert(i, x) adds at i, .remove(x) deletes by value, .pop() removes and returns the last item.',
        practice: [
            {
                id: 'index', name: 'Reading a list', level: 1,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const v = rng.pick(LISTVARS), items = rng.sample(BANK[v], rng.int(3, 5));
                    const t = rng.int(0, 4);
                    let line, out, sol;
                    if (t === 0) { line = `print(${v}[0])`; out = items[0]; sol = 'Index 0 is the first item.'; }
                    else if (t === 1) { line = `print(${v}[-1])`; out = items[items.length - 1]; sol = '[-1] is the last item.'; }
                    else if (t === 2) { const i = rng.int(1, items.length - 1); line = `print(${v}[${i}])`; out = items[i]; sol = `Counting from 0, position ${i} is ${out}.`; }
                    else if (t === 3) { line = `print(len(${v}))`; out = String(items.length); sol = `len() counts the items: ${items.length}.`; }
                    else { line = `print(${v}[0:2])`; out = pyList(items.slice(0, 2)); sol = 'A slice gives a new list with the items at positions 0 and 1.'; }
                    const src = `${v} = ${srcList(items)}\n${line}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'ix:' + line, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'which-method', name: 'Which tool?', level: 1,
                directions: 'Choose the line of code that does the job, or the job the line does.',
                gen(rng) {
                    const v = rng.pick(LISTVARS), x = rng.pick(BANK[v]), i = rng.int(0, 2);
                    const CODE = [
                        [`adds ${HW.c(`"${x}"`)} to the <b>end</b> of ${HW.c(v)}`, `${v}.append("${x}")`, '.append() puts the item at the end'],
                        [`puts ${HW.c(`"${x}"`)} at <b>position ${i}</b> of ${HW.c(v)}`, `${v}.insert(${i}, "${x}")`, `.insert(${i}, …) puts it at position ${i}`],
                        [`<b>deletes</b> ${HW.c(`"${x}"`)} from ${HW.c(v)}`, `${v}.remove("${x}")`, '.remove() deletes by value'],
                        [`removes the <b>last</b> item of ${HW.c(v)} and stores it in ${HW.c('last')}`, `last = ${v}.pop()`, '.pop() removes and returns the last item'],
                        [`puts ${HW.c(v)} in order, changing the list itself`, `${v}.sort()`, '.sort() orders the list in place'],
                        [`counts how many times ${HW.c(`"${x}"`)} appears in ${HW.c(v)}`, `${v}.count("${x}")`, '.count() counts matching items'],
                        [`gives the position of ${HW.c(`"${x}"`)} in ${HW.c(v)}`, `${v}.index("${x}")`, '.index() finds the position'],
                        [`tells how many items ${HW.c(v)} has`, `len(${v})`, 'len() counts the items'],
                        [`checks whether ${HW.c(`"${x}"`)} is in ${HW.c(v)}`, `"${x}" in ${v}`, 'in gives True or False'],
                        [`replaces the item at position ${i} with ${HW.c(`"${x}"`)}`, `${v}[${i}] = "${x}"`, 'assigning to an index replaces that item'],
                        [`gives a sorted <b>copy</b> of ${HW.c(v)} without changing it`, `sorted(${v})`, 'sorted() returns a new ordered list'],
                        [`gives the <b>last</b> item of ${HW.c(v)} without removing it`, `${v}[-1]`, '[-1] reads the last item'],
                    ];
                    const [job, right, why] = rng.pick(CODE);
                    const wrong = rng.sample(CODE.filter(c => c[1] !== right), 3);
                    if (rng.bool()) return { q: `Which line ${job}?`, topic: 'wm:' + right.replace(/\(.*/, ''), ans: HW.mc(rng, HW.c(right), wrong.map(c => HW.c(c[1])), { exact: true }), sol: `${HW.c(right)}: ${why}.` };
                    const strip = h => h.replace(/<\/?b>/g, '');
                    return { q: `What does ${HW.c(right)} do?`, topic: 'wm:' + right.replace(/\(.*/, ''), ans: HW.mc(rng, HW.cap(strip(job)), wrong.map(c => HW.cap(strip(c[0])))), sol: `${why}.` };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'modify', name: 'Changing a list', level: 2,
                directions: 'Write exactly what the program prints (brackets and quotes included).',
                gen(rng) {
                    const v = rng.pick(LISTVARS), pool = rng.sample(BANK[v], 5), items = pool.slice(0, 3), extra = pool[3], extra2 = pool[4];
                    const t = rng.int(0, 5);
                    const list = items.slice();
                    let ops, sol;
                    if (t === 0) { list.push(extra); ops = [`${v}.append("${extra}")`]; sol = '.append() adds the new item at the end.'; }
                    else if (t === 1) { const i = rng.int(0, 2); list.splice(i, 0, extra); ops = [`${v}.insert(${i}, "${extra}")`]; sol = `.insert(${i}, …) puts the item at position ${i} and shifts the rest right.`; }
                    else if (t === 2) { const r = rng.pick(items); list.splice(list.indexOf(r), 1); ops = [`${v}.remove("${r}")`]; sol = `.remove() deletes "${r}" by value.`; }
                    else if (t === 3) { const i = rng.int(0, 2); const old = list[i]; list[i] = extra; ops = [`${v}[${i}] = "${extra}"`]; sol = `Position ${i} (${old}) is replaced by ${extra}.`; }
                    else if (t === 4) { list.push(extra); list.splice(list.indexOf(items[1]), 1); ops = [`${v}.append("${extra}")`, `${v}.remove("${items[1]}")`]; sol = `${extra} is added at the end, then ${items[1]} is removed.`; }
                    else { list.unshift(extra); list.push(extra2); list.pop(); ops = [`${v}.insert(0, "${extra}")`, `${v}.append("${extra2}")`, `${v}.pop()`]; sol = `${extra} goes to the front, ${extra2} is added at the end and then popped off again.`; }
                    const src = `${v} = ${srcList(items)}\n${ops.join('\n')}\nprint(${v})`;
                    const out = pyList(list);
                    return { q: HW.code(src), py: src, expect: out, topic: 'mod:' + t + items.join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'tools', name: 'len, sum, max, min, sort', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const nums = rng.sample(NUMS, rng.int(4, 5));
                    const t = rng.int(0, 5);
                    let line, out, sol;
                    const total = nums.reduce((a, b) => a + b, 0);
                    if (t === 0) { line = 'print(sum(nums))'; out = String(total); sol = `${nums.join(' + ')} = ${total}.`; }
                    else if (t === 1) { line = 'print(max(nums))'; out = String(Math.max(...nums)); sol = 'max() gives the biggest item.'; }
                    else if (t === 2) { line = 'print(min(nums))'; out = String(Math.min(...nums)); sol = 'min() gives the smallest item.'; }
                    else if (t === 3) { line = 'nums.sort()\nprint(nums)'; out = pyList(nums.slice().sort((a, b) => a - b)); sol = '.sort() puts the list in order from smallest to largest.'; }
                    else if (t === 4) { line = 'print(sorted(nums))\nprint(nums)'; out = `${pyList(nums.slice().sort((a, b) => a - b))}\n${pyList(nums)}`; sol = 'sorted() prints an ordered copy; the original list is unchanged.'; }
                    else { line = 'nums.sort(reverse=True)\nprint(nums[0])'; out = String(Math.max(...nums)); sol = 'reverse=True sorts biggest first, so index 0 is the largest.'; }
                    const src = `nums = ${srcList(nums)}\n${line}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'tl:' + t + nums.join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'loop-list', name: 'Looping through a list', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { const sc = rng.sample([70, 85, 90, 100, 65, 95, 80, 75], 3); src = `scores = ${srcList(sc)}\nfor s in scores:\n    print(f"Score: {s}")`; out = sc.map(s => `Score: ${s}`).join('\n'); sol = 's takes each score in turn.'; }
                    else if (t === 1) { const v = rng.pick(LISTVARS), items = rng.sample(BANK[v], 3); src = `${v} = ${srcList(items)}\nfor item in ${v}:\n    print(item.upper())`; out = items.map(x => x.toUpperCase()).join('\n'); sol = 'Each item is printed in capitals, one per line.'; }
                    else if (t === 2) { const sc = rng.sample([10, 20, 30, 40, 50, 15, 25], 3); src = `nums = ${srcList(sc)}\ntotal = 0\nfor n in nums:\n    total += n\nprint(total)`; out = String(sc.reduce((a, b) => a + b, 0)); sol = `The loop adds every item: ${sc.join(' + ')} = ${out}.`; }
                    else { const menu = rng.sample(['pizza', 'salad', 'soup', 'pasta', 'taco', 'rice'], 3); src = `menu = ${srcList(menu)}\nfor i, item in enumerate(menu, start=1):\n    print(f"{i}. {item}")`; out = menu.map((m, i) => `${i + 1}. ${m}`).join('\n'); sol = 'enumerate gives a number with each item, starting at 1.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'll:' + t + out.replace(/\n/g, ','), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'in-count-index', name: 'in, count and index', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const cols = rng.sample(COLORS, 3);
                    const votes = [cols[0], cols[1], cols[0], cols[2], cols[0]];
                    const shuffled = rng.shuffle(votes);
                    const t = rng.int(0, 3);
                    let line, out, sol;
                    if (t === 0) { const c = rng.bool() ? cols[1] : rng.pick(COLORS.filter(x => !cols.includes(x))); line = `print("${c}" in votes)`; const v = votes.includes(c); out = v ? 'True' : 'False'; sol = `"${c}" is ${v ? '' : 'not '}in the list.`; }
                    else if (t === 1) { const c = rng.pick(cols); line = `print(votes.count("${c}"))`; out = String(shuffled.filter(x => x === c).length); sol = `"${c}" appears ${out} time${out === '1' ? '' : 's'}.`; }
                    else if (t === 2) { const c = rng.pick(cols); line = `print(votes.index("${c}"))`; out = String(shuffled.indexOf(c)); sol = `.index() gives the position of the first "${c}", counting from 0.`; }
                    else { line = 'print(len(votes))\nprint(votes[-1])'; out = `5\n${shuffled[4]}`; sol = 'Five votes; [-1] is the last one.'; }
                    const src = `votes = ${srcList(shuffled)}\n${line}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'ici:' + t + shuffled.join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'pop-return', name: 'pop and friends', level: 2,
                directions: 'Write exactly what the program prints, one line per print().',
                gen(rng) {
                    const v = rng.pick(LISTVARS), items = rng.sample(BANK[v], 4);
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { const list = items.slice(0, 3); const last = list.pop(); src = `${v} = ${srcList(items.slice(0, 3))}\nlast = ${v}.pop()\nprint(last)\nprint(${v})`; out = `${last}\n${pyList(list)}`; sol = '.pop() takes the last item off and gives it back, so last holds it and the list is shorter.'; }
                    else if (t === 1) { const list = items.slice(0, 3); const first = list.shift(); src = `${v} = ${srcList(items.slice(0, 3))}\nfirst = ${v}.pop(0)\nprint(first)\nprint(len(${v}))`; out = `${first}\n2`; sol = '.pop(0) removes the item at position 0; two items are left.'; }
                    else { const list = items.slice(0, 2); list.push(items[2]); list.splice(1, 0, items[3]); src = `${v} = ${srcList(items.slice(0, 2))}\n${v}.append("${items[2]}")\n${v}.insert(1, "${items[3]}")\nprint(${v})\nprint(${v}[1])`; out = `${pyList(list)}\n${items[3]}`; sol = `append puts ${items[2]} at the end; insert puts ${items[3]} at position 1.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'pr:' + t + items.join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'error', name: 'Error or answer?', level: 3,
                directions: 'What happens when the program runs?',
                gen(rng) {
                    const v = rng.pick(LISTVARS), items = rng.sample(BANK[v], 3), missing = rng.pick(BANK[v].filter(x => !items.includes(x)));
                    const t = rng.int(0, 3);
                    let line, right, wrong, expect, sol;
                    if (t === 0) { const i = rng.int(3, 5); line = `print(${v}[${i}])`; right = `IndexError: there is no position ${i}`; wrong = [`It prints ${items[2]}`, `It prints ${items[0]}`, `ValueError: ${missing} is not in the list`]; expect = 'ERROR:IndexError'; sol = `Three items have positions 0, 1 and 2 only.`; }
                    else if (t === 1) { line = `${v}.remove("${missing}")`; right = `ValueError: ${missing} is not in the list`; wrong = ['It prints the list', 'Nothing happens', `IndexError: there is no position 3`]; expect = 'ERROR:ValueError'; sol = `.remove() can only delete an item that is really there.`; }
                    else if (t === 2) { line = `print(${v}[-1])`; right = `It prints ${items[2]}`; wrong = [`It prints ${items[0]}`, 'IndexError: there is no position -1', `It prints ${items[1]}`]; expect = items[2]; sol = '[-1] is the last item; negative indexes are allowed.'; }
                    else { line = `print(${v}[2])`; right = `It prints ${items[2]}`; wrong = [`It prints ${items[1]}`, 'IndexError: there is no position 2', `It prints ${items[0]}`]; expect = items[2]; sol = 'Positions 0, 1, 2: index 2 is the third item.'; }
                    const src = `${v} = ${srcList(items)}\n${line}`;
                    return { q: HW.code(src), py: src, expect, topic: 'er:' + right, ans: HW.mc(rng, right, wrong), sol };
                },
            },
            {
                id: 'build-list', name: 'Building a new list', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const nums = rng.sample([3, 4, 7, 8, 10, 11, 12, 15, 2, 5, 6, 9], 5);
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { src = `numbers = ${srcList(nums)}\nevens = []\nfor n in numbers:\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)`; out = pyList(nums.filter(n => n % 2 === 0)); sol = 'Only the numbers with remainder 0 are appended, in their original order.'; }
                    else if (t === 1) { const small = nums.slice(0, 4); src = `numbers = ${srcList(small)}\nprint([n * n for n in numbers])`; out = pyList(small.map(n => n * n)); sol = 'The comprehension squares every item and builds a new list.'; }
                    else { const lim = rng.pick([5, 6, 8, 10]); src = `numbers = ${srcList(nums)}\nbig = [n for n in numbers if n > ${lim}]\nprint(big)\nprint(len(big))`; const big = nums.filter(n => n > lim); out = `${pyList(big)}\n${big.length}`; sol = `Only numbers greater than ${lim} are kept: ${big.length} of them.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'bl:' + t + nums.join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'grid', name: 'A list of lists', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const g = [rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), rng.sample([10, 20, 30, 40, 50, 60], 3), rng.sample([11, 22, 33, 44, 55, 66], 3)];
                    const t = rng.int(0, 2);
                    const r = rng.int(0, 2), c = rng.int(0, 2);
                    const decl = `grid = [${g.map(row => srcList(row)).join(', ')}]`;
                    let line, out, sol;
                    if (t === 0) { line = `print(grid[${r}][${c}])`; out = String(g[r][c]); sol = `grid[${r}] is the row ${pyList(g[r])}; item ${c} of it is ${out}.`; }
                    else if (t === 1) { line = `print(grid[${r}])\nprint(len(grid))`; out = `${pyList(g[r])}\n3`; sol = `grid[${r}] is a whole row; the grid has 3 rows.`; }
                    else { line = 'for row in grid:\n    print(sum(row))'; out = g.map(row => row.reduce((a, b) => a + b, 0)).join('\n'); sol = 'Each row is a list, so sum(row) adds up that row.'; }
                    const src = `${decl}\n${line}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'gr:' + t + g.flat().join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write a short Python program that does what is asked.',
                gen(rng) {
                    const v = rng.pick(LISTVARS), items = rng.sample(BANK[v], 4);
                    let nums = rng.sample([10, 20, 30, 40, 50, 60, 70, 80, 90], 3);
                    while (nums.reduce((a, b) => a + b, 0) % 3) nums = rng.sample([10, 20, 30, 40, 50, 60, 70, 80, 90], 3);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `Start with ${HW.c(`${v} = ${srcList(items.slice(0, 2))}`)}. Add ${HW.c(`"${items[2]}"`)} to the end, insert ${HW.c(`"${items[3]}"`)} at position 0, then print the list.`, topic: 'w:mod', ans: HW.open(HW.code(`${v} = ${srcList(items.slice(0, 2))}\n${v}.append("${items[2]}")\n${v}.insert(0, "${items[3]}")\nprint(${v})`), ['.append() for the end', '.insert(0, …) for the front', `Prints ${pyList([items[3], items[0], items[1], items[2]])}`], { grid: true, lines: 5 }) };
                    if (t === 1) return { q: `${HW.c(`scores = ${srcList(nums)}`)}. Use a ${HW.c('for')} loop to print each score on its own line as ${HW.c('Score: 10')} style lines, then print the highest score with ${HW.c('max()')}.`, topic: 'w:loop', ans: HW.open(HW.code(`scores = ${srcList(nums)}\nfor s in scores:\n    print(f"Score: {s}")\nprint(max(scores))`), ['for loop over the list', 'f-string inside the loop', 'max(scores) after the loop'], { grid: true, lines: 5 }) };
                    if (t === 2) return { q: `${HW.c(`nums = ${srcList(nums)}`)}. Print the average of the list, like ${HW.c(`Average: ${pyf(nums.reduce((a, b) => a + b, 0) / 3)}`)}. (Hint: ${HW.c('sum(nums) / len(nums)')}.)`, topic: 'w:avg', ans: HW.open(HW.code(`nums = ${srcList(nums)}\naverage = sum(nums) / len(nums)\nprint(f"Average: {average}")`), ['sum(nums) / len(nums)', 'An f-string with the label Average:'], { grid: true, lines: 4 }) };
                    return { q: `From ${HW.c(`numbers = ${srcList(rng.sample([3, 4, 7, 8, 10, 11, 12, 15], 6))}`)} build a new list ${HW.c('evens')} that holds only the even numbers, then print it. Start with ${HW.c('evens = []')} and append inside a loop.`, topic: 'w:build', ans: HW.open(HW.code(`evens = []\nfor n in numbers:\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)`), ['evens = [] first', 'if n % 2 == 0 inside the loop', 'evens.append(n)', 'print after the loop'], { grid: true, lines: 6 }) };
                },
            },
        ],
        assignment: [['index', 6], ['which-method', 6], ['true-false', 3], ['modify', 6], ['tools', 5], ['loop-list', 4], ['in-count-index', 5], ['pop-return', 5], ['error', 3], ['build-list', 2], ['grid', 2], ['write', 3]],
    });
})();
