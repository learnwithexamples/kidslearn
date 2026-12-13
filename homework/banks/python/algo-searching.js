/* Homework: Searching — python/algo-searching.html
   Linear search vs binary search: tracing both, counting steps, the midpoint,
   when each one works, the guessing robot, insert position, and writing the searches. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyList = a => '[' + a.join(', ') + ']';
    const pyBool = b => (b ? 'True' : 'False');

    const LINEAR_SRC = 'def linear_search(items, target):\n    for i in range(len(items)):\n        if items[i] == target:\n            return i\n    return -1';
    const BINARY_SRC = 'def binary_search(items, target):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == target:\n            return mid\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1';
    const INSERT_SRC = 'def insert_position(items, value):\n    low, high = 0, len(items)\n    while low < high:\n        mid = (low + high) // 2\n        if items[mid] < value:\n            low = mid + 1\n        else:\n            high = mid\n    return low';

    // Random sorted list of distinct numbers (step 2–5 so "missing" targets exist between items).
    function sortedList(rng, n = rng.int(5, 8)) {
        const out = []; let v = rng.int(1, 9);
        for (let i = 0; i < n; i++) { out.push(v); v += rng.int(2, 6); }
        return out;
    }
    function unsortedList(rng, n = rng.int(4, 7)) {
        const pool = rng.shuffle(Array.from({ length: 30 }, (_, i) => i + 1));
        return pool.slice(0, n);
    }
    // A target that is present, or missing (between items / outside).
    function pickTarget(rng, items, present) {
        if (present) return rng.pick(items);
        const cands = [];
        for (let v = items[0] - 2; v <= items[items.length - 1] + 2; v++) if (!items.includes(v) && v > 0) cands.push(v);
        return rng.pick(cands);
    }
    // The lesson's binary search, step by step: list of {low, high, mid, value}.
    function binaryTrace(items, target) {
        let low = 0, high = items.length - 1; const steps = [];
        while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            steps.push({ low, high, mid, value: items[mid] });
            if (items[mid] === target) return { steps, index: mid };
            if (items[mid] < target) low = mid + 1; else high = mid - 1;
        }
        return { steps, index: -1 };
    }
    function insertPos(items, value) {
        let low = 0, high = items.length;
        while (low < high) { const mid = Math.floor((low + high) / 2); if (items[mid] < value) low = mid + 1; else high = mid; }
        return low;
    }
    const WORDS = ['ant', 'bee', 'cat', 'dog', 'eel', 'fox', 'gnu', 'hen', 'jay', 'koi', 'owl', 'pig', 'ram', 'yak'];

    const CONCEPTS = [
        ['Linear search checks the items one at a time from the start.', true, 'It walks through the list until it finds the target or runs out.'],
        ['Linear search only works on a sorted list.', false, 'Linear search works on any list, sorted or not.'],
        ['Binary search only works on a sorted list.', true, 'It needs the order to decide which half to throw away.'],
        ['Binary search is O(log n).', true, 'Halving the range each step gives logarithmic time.'],
        ['Linear search is O(n).', true, 'In the worst case it checks every one of the n items.'],
        ['Binary search is O(n).', false, 'Binary search is O(log n); linear search is O(n).'],
        ['Binary search starts by checking the middle item.', true, 'Then it keeps the half that could hold the target.'],
        ['Binary search starts by checking the first item.', false, 'It checks the middle, not the first item.'],
        ['Both searches return the index of the target when they find it.', true, 'Found → the index; not found → -1.'],
        ['When the target is missing, the lesson\'s searches return 0.', false, 'They return -1, which is not a valid index.'],
        ['When the target is missing, the lesson\'s searches return -1.', true, '-1 can never be a real index, so it means "not found".'],
        ['The midpoint is mid = (low + high) // 2.', true, 'Integer division keeps mid a whole-number index.'],
        ['The midpoint is mid = (low + high) / 2.', false, '/ gives a decimal; indexes need // (integer division).'],
        ['If items[mid] < target, the target must be in the right half.', true, 'Everything at mid and left of it is too small, so low = mid + 1.'],
        ['If items[mid] < target, the search sets high = mid - 1.', false, 'A small middle means the target is to the right: low = mid + 1.'],
        ['If items[mid] > target, the search sets high = mid - 1.', true, 'The target can only be in the left half.'],
        ['Binary search on 1,000,000 sorted items needs about 20 steps in the worst case.', true, 'Halving a million about 20 times gets down to 1.'],
        ['Linear search on 1,000,000 items may need 1,000,000 steps.', true, 'The worst case checks every item.'],
        ['Binary search loop keeps going while low <= high.', true, 'When low passes high, the range is empty and the target is missing.'],
        ['Finding a word in a paper dictionary is like a binary search.', true, 'Open the middle, decide earlier or later, repeat on one half.'],
        ['If you search an unsorted list only once, sorting it first is usually not worth it.', true, 'Sorting costs more than a single linear search.'],
        ['If you will search the same list many times, sorting it once and using binary search pays off.', true, 'Sort once, then every lookup is fast.'],
        ['Binary search works on sorted words as well as numbers.', true, 'Anything that can be ordered can be searched this way.'],
        ['Each step of binary search throws away about half of the remaining items.', true, 'That is where the log n comes from.'],
        ['Linear search is always slower than binary search.', false, 'If the target is the first item, linear search finds it in one step — and it needs no sorting.'],
        ['Doubling a sorted list adds only about one more step to a binary search.', true, 'One extra halving handles twice the items.'],
        ['Doubling a list doubles the worst-case steps of a linear search.', true, 'Linear search is O(n).'],
        ['A binary search can return the wrong index if the list is not sorted.', true, 'It may throw away the half that holds the target.'],
        ['In the lesson, linear_search([5, 3, 9, 1], 9) returns 2.', true, '9 sits at index 2 (indexes start at 0).'],
        ['In the lesson, linear_search([5, 3, 9, 1], 9) returns 3.', false, 'Indexes start at 0, so 9 is at index 2.'],
        ['binary_search([1, 3, 5, 7, 11, 13], 11) returns 4.', true, 'Middle values 5 then 11: found at index 4.'],
        ['The index returned by a search counts from 1.', false, 'Python indexes count from 0.'],
        ['When low becomes bigger than high, binary search has run out of items to check.', true, 'The loop ends and -1 is returned.'],
        ['Binary search needs the list to be sorted only on its first run.', false, 'The list must be sorted every time binary search runs.'],
    ];

    const TASKS = [
        ['linear_search(items, target)', 'returns the index of target by checking items one at a time, or -1 if it is missing', [['[5, 3, 9, 1], 9', 2], ['[4, 8, 2], 8', 1], ['[7, 7, 1], 3', -1]], LINEAR_SRC],
        ['binary_search(items, target)', 'returns the index of target in a sorted list by halving the range, or -1 if it is missing', [['[1, 3, 5, 7, 11, 13], 11', 4], ['[2, 4, 6, 8], 2', 0], ['[2, 4, 6, 8], 5', -1]], BINARY_SRC],
        ['index_of_min(items)', 'returns the position of the smallest value, scanning once', [['[7, 2, 9, 1, 5]', 3], ['[4]', 0], ['[3, 3, 1]', 2]], 'def index_of_min(items):\n    best = 0\n    for i in range(1, len(items)):\n        if items[i] < items[best]:\n            best = i\n    return best'],
        ['index_of_max(items)', 'returns the position of the largest value, scanning once', [['[7, 2, 9, 1, 5]', 2], ['[4]', 0], ['[1, 8, 8]', 1]], 'def index_of_max(items):\n    best = 0\n    for i in range(1, len(items)):\n        if items[i] > items[best]:\n            best = i\n    return best'],
        ['find_all(items, target)', 'returns a list of every index where target appears', [['[3, 1, 3, 7, 3], 3', '[0, 2, 4]'], ['[3, 1, 3], 8', '[]'], ['[5, 5], 5', '[0, 1]']], 'def find_all(items, target):\n    found = []\n    for i in range(len(items)):\n        if items[i] == target:\n            found.append(i)\n    return found'],
        ['count_of(items, target)', 'returns how many times target appears in the list', [['[3, 1, 3, 7, 3], 3', 3], ['[1, 2], 9', 0], ['[4, 4], 4', 2]], 'def count_of(items, target):\n    count = 0\n    for item in items:\n        if item == target:\n            count += 1\n    return count'],
        ['contains(items, target)', 'returns True if target is in the list and False otherwise, using a loop (not in)', [['[5, 3, 9], 3', 'True'], ['[5, 3, 9], 4', 'False'], ['[], 1', 'False']], 'def contains(items, target):\n    for item in items:\n        if item == target:\n            return True\n    return False'],
        ['binary_steps(items, target)', 'does a binary search and returns how many middle values it looked at', [['[2, 4, 6, 8, 10, 12, 14], 8', 1], ['[2, 4, 6, 8, 10, 12, 14], 2', 3], ['[1, 2, 3, 4], 4', 3]], 'def binary_steps(items, target):\n    low, high, steps = 0, len(items) - 1, 0\n    while low <= high:\n        mid = (low + high) // 2\n        steps += 1\n        if items[mid] == target:\n            return steps\n        elif items[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return steps'],
        ['last_index(items, target)', 'returns the last index where target appears, or -1', [['[3, 1, 3, 7], 3', 2], ['[1, 2, 3], 9', -1], ['[2, 2, 2], 2', 2]], 'def last_index(items, target):\n    found = -1\n    for i in range(len(items)):\n        if items[i] == target:\n            found = i\n    return found'],
        ['insert_position(items, value)', 'returns the index where value should be inserted to keep the sorted list sorted', [['[1, 3, 5, 7], 4', 2], ['[1, 3, 5, 7], 0', 0], ['[1, 3, 5, 7], 9', 4]], INSERT_SRC],
        ['find_word(words, target)', 'does a binary search on a sorted list of words and returns the index or -1', [['["ant", "bee", "cat", "dog", "eel"], "dog"', 3], ['["ant", "bee", "cat"], "fox"', -1], ['["ant", "bee", "cat"], "ant"', 0]], 'def find_word(words, target):\n    low, high = 0, len(words) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if words[mid] == target:\n            return mid\n        elif words[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1'],
        ['count_below(items, limit)', 'returns how many values in the list are smaller than limit', [['[4, 9, 2, 15], 5', 2], ['[1, 2, 3], 10', 3], ['[8, 9], 3', 0]], 'def count_below(items, limit):\n    count = 0\n    for item in items:\n        if item < limit:\n            count += 1\n    return count'],
        ['second_index(items, target)', 'returns the index of the second time target appears, or -1 if it appears fewer than twice', [['[3, 1, 3, 7, 3], 3', 2], ['[3, 1, 7], 3', -1], ['[5, 5], 5', 1]], 'def second_index(items, target):\n    seen = 0\n    for i in range(len(items)):\n        if items[i] == target:\n            seen += 1\n            if seen == 2:\n                return i\n    return -1'],
        ['first_above(items, limit)', 'returns the first value in the list that is bigger than limit, or None', [['[4, 9, 2, 15], 8', 9], ['[1, 2, 3], 5', 'None'], ['[10, 3], 3', 10]], 'def first_above(items, limit):\n    for item in items:\n        if item > limit:\n            return item\n    return None'],
    ];

    HW.register({
        id: 'python/algo-searching',
        subject: 'Python', icon: '🔍', title: 'Searching',
        page: 'python/algo-searching.html',
        color: '#1971c2',
        reminder: 'Linear search checks every item (O(n), any list). Binary search checks the middle and throws away half (O(log n), sorted list only). mid = (low + high) // 2.',
        practice: [
            {
                id: 'linear', name: 'Linear search', level: 1,
                directions: 'Use the lesson\'s linear_search: it checks items from index 0 and returns the index, or -1.',
                gen(rng) {
                    const items = unsortedList(rng);
                    const present = rng.bool(0.7);
                    const target = present ? rng.pick(items) : rng.pick([31, 32, 33, 40, 50]);
                    const idx = items.indexOf(target);
                    const kind = rng.int(0, 1);
                    const call = `linear_search(${pyList(items)}, ${target})`;
                    if (kind === 0) return { q: `What does ${C(call)} return?`, topic: 'lin' + items.join(''), ans: num(idx), sol: idx >= 0 ? `${target} is at index ${idx} (counting from 0).` : `${target} is not in the list, so the search returns -1.`, py: `${LINEAR_SRC}\nprint(${call})`, expect: String(idx) };
                    const checks = idx >= 0 ? idx + 1 : items.length;
                    return { q: `How many items does ${C(call)} look at before it stops?`, topic: 'lin' + items.join(''), ans: num(checks), sol: idx >= 0 ? `It checks indexes 0 to ${idx}: ${checks} items.` : `${target} is missing, so it checks all ${items.length} items and then returns -1.` };
                },
            },
            {
                id: 'concepts', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(CONCEPTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'mid', name: 'The middle', level: 1,
                directions: 'Binary search bookkeeping: mid = (low + high) // 2, then move low or high.',
                gen(rng) {
                    const low = rng.int(0, 6), high = low + rng.int(1, 9);
                    const mid = Math.floor((low + high) / 2);
                    const kind = rng.int(0, 2);
                    if (kind === 0) return { q: `${C(`low = ${low}`)} and ${C(`high = ${high}`)}. What is ${C('mid = (low + high) // 2')}?`, topic: `m${low}${high}`, ans: num(mid), sol: `(${low} + ${high}) // 2 = ${low + high} // 2 = ${mid} (integer division rounds down).`, py: `low, high = ${low}, ${high}\nprint((low + high) // 2)`, expect: String(mid) };
                    const items = sortedList(rng, 7);
                    const m = 3, present = false;
                    const target = rng.bool() ? items[m] + 1 + rng.int(0, 1) : items[m] - 1 - rng.int(0, 1);
                    if (items.includes(target)) return this.gen(rng);
                    const right = target > items[m];
                    if (kind === 1) return { q: `Sorted list ${C(pyList(items))}, target ${C(String(target))}. The middle value is ${C(String(items[m]))}. Which half does binary search keep?`, topic: 'half' + items.join(''), ans: HW.choice2(right ? 'Right half' : 'Left half', ['Left half', 'Right half']), sol: right ? `${items[m]} < ${target}, so the target can only be to the right.` : `${items[m]} > ${target}, so the target can only be to the left.` };
                    return { q: `Sorted list ${C(pyList(items))}, target ${C(String(target))}, ${C('low = 0')}, ${C('high = 6')}, ${C('mid = 3')}. After this step, what are ${C('low')} and ${C('high')}?`, topic: 'lh' + items.join(''), ans: HW.mc(rng, right ? 'low = 4, high = 6' : 'low = 0, high = 2', [right ? 'low = 0, high = 2' : 'low = 4, high = 6', 'low = 3, high = 6', 'low = 0, high = 3'], { inline: true }), sol: right ? `items[3] = ${items[m]} is smaller than ${target}, so low = mid + 1 = 4.` : `items[3] = ${items[m]} is bigger than ${target}, so high = mid - 1 = 2.` };
                },
            },
            {
                id: 'binary', name: 'Binary search', level: 2,
                directions: 'Use the lesson\'s binary_search on the sorted list. Count a step each time it looks at a middle value.',
                gen(rng) {
                    const items = sortedList(rng);
                    const present = rng.bool(0.65);
                    const target = pickTarget(rng, items, present);
                    const { steps, index } = binaryTrace(items, target);
                    const call = `binary_search(${pyList(items)}, ${target})`;
                    const kind = rng.int(0, 3);
                    const path = steps.map(s => s.value).join(', ');
                    const T = 'b' + items.join('') + target;
                    if (kind === 0) return { q: `What does ${C(call)} return?`, topic: T, ans: num(index), sol: index >= 0 ? `Middle values checked: ${path}. ${target} is found at index ${index}.` : `Middle values checked: ${path}. The range empties, so it returns -1.`, py: `${BINARY_SRC}\nprint(${call})`, expect: String(index) };
                    if (kind === 1) return { q: `How many steps (middle values checked) does ${C(call)} take?`, topic: T, ans: num(steps.length), sol: `It checks ${path} — ${steps.length} step${steps.length === 1 ? '' : 's'}${index < 0 ? ', then low passes high' : ''}.` };
                    if (kind === 2) return { q: `Which value does ${C(call)} look at <b>first</b>?`, topic: T, ans: num(steps[0].value), sol: `low = 0, high = ${items.length - 1}, mid = ${steps[0].mid}: items[${steps[0].mid}] = ${steps[0].value}.` };
                    if (steps.length < 2) return this.gen(rng);
                    return { q: `Which value does ${C(call)} look at <b>second</b>?`, topic: T, ans: num(steps[1].value), sol: `First mid is ${steps[0].value} (${steps[0].value < target ? 'too small, so low = ' + steps[1].low : 'too big, so high = ' + steps[1].high}); next mid = (${steps[1].low} + ${steps[1].high}) // 2 = ${steps[1].mid}: ${steps[1].value}.` };
                },
            },
            {
                id: 'path', name: 'The search path', level: 2,
                directions: 'Write, in order, every middle value binary search looks at for this target.',
                gen(rng) {
                    const items = sortedList(rng, rng.int(6, 8));
                    const target = pickTarget(rng, items, rng.bool(0.6));
                    const { steps, index } = binaryTrace(items, target);
                    if (steps.length < 2) return this.gen(rng);
                    const vals = steps.map(s => String(s.value));
                    const py = `items = ${pyList(items)}\ntarget = ${target}\nlow, high = 0, len(items) - 1\nwhile low <= high:\n    mid = (low + high) // 2\n    print(items[mid])\n    if items[mid] == target:\n        break\n    elif items[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1`;
                    return { q: `Sorted list ${C(pyList(items))}, target ${C(String(target))}.`, topic: 'p' + items.join('') + target, ans: HW.seq(vals), sol: steps.map(s => `(${s.low}+${s.high})//2=${s.mid} → ${s.value}`).join('; ') + (index >= 0 ? ` — found.` : ' — then the range is empty: -1.'), py, expect: vals.join('\n') };
                },
            },
            {
                id: 'which', name: 'Which search?', level: 2,
                directions: 'Choose the best answer.',
                gen(rng) {
                    const S = [
                        ['A list of names in random order; you need to find one name.', 'Linear search', 'The list is not sorted, so binary search cannot be used.'],
                        ['A sorted list of 1,000,000 phone numbers that you will look things up in all day.', 'Binary search', 'Sorted and searched many times — binary search gives about 20 steps per lookup.'],
                        ['A list of 5 test scores, unsorted, searched once.', 'Linear search', 'Tiny and unsorted: just check each one.'],
                        ['A dictionary of words in alphabetical order.', 'Binary search', 'It is sorted, so halving works — like flipping to the middle of a paper dictionary.'],
                        ['An unsorted list of 10,000 numbers that you search exactly once.', 'Linear search', 'Sorting first would cost more than one linear pass.'],
                        ['Sorted exam results that a teacher checks for 30 different students.', 'Binary search', 'Sorted and searched repeatedly: sort once, enjoy fast lookups.'],
                        ['Numbers arriving in random order from a game, checked as they come.', 'Linear search', 'They are not sorted, so binary search does not apply.'],
                        ['A sorted list of 1,024 words, searched many times.', 'Binary search', 'Sorted: at most about 11 middle checks per word.'],
                        ['A shuffled deck of 52 cards; you want to know where the ace of hearts is.', 'Linear search', 'Shuffled means unsorted — look at the cards one by one.'],
                        ['Page numbers in a book (they are in order) and you need page 137.', 'Binary search', 'Pages are sorted, so open near the middle and narrow down.'],
                        ['A to-do list written in the order the tasks came up; you check whether "homework" is on it.', 'Linear search', 'The list is not alphabetical, so check each entry.'],
                        ['A sorted price list that a shop checks for every customer, thousands of times a day.', 'Binary search', 'Sorted and searched constantly — halving pays off every time.'],
                    ];
                    const kind = rng.int(0, 2);
                    if (kind === 0) { const [sc, a, why] = rng.pick(S); return { q: sc + ' Which search fits best?', topic: sc.slice(0, 20), ans: HW.choice2(a, ['Linear search', 'Binary search']), sol: why }; }
                    const sizes = [[8, 3], [16, 5], [64, 7], [128, 8], [256, 9], [1000, 10], [1024, 11], [8000, 13], [65536, 17], [1000000, 20]];
                    const [n, k] = rng.pick(sizes);
                    if (kind === 1) return { q: `A sorted list has ${n.toLocaleString('en-US')} items. About how many steps does binary search need in the worst case?`, topic: 'n' + n, ans: HW.mc(rng, `about ${k}`, [`about ${Math.round(n / 2).toLocaleString('en-US')}`, `about ${n.toLocaleString('en-US')}`, `about ${k * 10}`], { inline: true }), sol: `Halving ${n.toLocaleString('en-US')} down to 1 takes about ${k} halvings — O(log n).` };
                    return { q: `A list has ${n.toLocaleString('en-US')} items. How many items might linear search check in the worst case?`, topic: 'n' + n, ans: HW.mc(rng, n.toLocaleString('en-US'), [`about ${k}`, `${Math.round(n / 2).toLocaleString('en-US')}`, '1'], { inline: true }), sol: `If the target is last or missing, linear search checks all ${n.toLocaleString('en-US')} items — O(n).` };
                },
            },
            {
                id: 'output', name: 'What does this print?', level: 2,
                directions: 'Write the exact output.',
                gen(rng) {
                    const kind = rng.int(0, 4);
                    let src, out, why;
                    if (kind === 0) {
                        const items = unsortedList(rng, 5), t1 = rng.pick(items), t2 = 40 + rng.int(0, 9);
                        src = `${LINEAR_SRC}\n\nnums = ${pyList(items)}\nprint(linear_search(nums, ${t1}))\nprint(linear_search(nums, ${t2}))`; out = `${items.indexOf(t1)}\n-1`; why = `${t1} is at index ${items.indexOf(t1)}; ${t2} is missing, so -1.`;
                    } else if (kind === 1) {
                        const items = sortedList(rng, 6), t = rng.pick(items), { steps, index } = binaryTrace(items, t);
                        src = `data = ${pyList(items)}\ntarget = ${t}\nlow, high, steps = 0, len(data) - 1, 0\nfound = -1\nwhile low <= high:\n    steps += 1\n    mid = (low + high) // 2\n    if data[mid] == target:\n        found = mid\n        break\n    elif data[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(f"Found at index {found}")\nprint(f"Steps: {steps}")`;
                        out = `Found at index ${index}\nSteps: ${steps.length}`; why = `Middle values checked: ${steps.map(s => s.value).join(', ')}.`;
                    } else if (kind === 2) {
                        const items = unsortedList(rng, 5); const mn = items.indexOf(Math.min(...items));
                        src = `def index_of_min(items):\n    best = 0\n    for i in range(1, len(items)):\n        if items[i] < items[best]:\n            best = i\n    return best\n\nprint(index_of_min(${pyList(items)}))\nprint(index_of_min([4]))`; out = `${mn}\n0`; why = `The smallest value ${Math.min(...items)} sits at index ${mn}; a one-item list gives 0.`;
                    } else if (kind === 3) {
                        const v = rng.int(1, 9), others = rng.shuffle([10, 11, 12, 13, 14, 15]).slice(0, 3), n = rng.int(2, 3);
                        const items = rng.shuffle([...Array(n).fill(v), ...others]);
                        const idx = items.map((x, i) => (x === v ? i : -1)).filter(i => i >= 0);
                        src = `def find_all(items, target):\n    found = []\n    for i in range(len(items)):\n        if items[i] == target:\n            found.append(i)\n    return found\n\nprint(find_all(${pyList(items)}, ${v}))\nprint(find_all(${pyList(items)}, 99))`; out = `${pyList(idx)}\n[]`; why = `${v} appears at indexes ${idx.join(' and ')}; 99 never appears, so the list is empty.`;
                    } else {
                        const words = rng.shuffle(WORDS).slice(0, 5).sort(); const t = rng.pick(words), miss = rng.pick(WORDS.filter(w => !words.includes(w)));
                        const bt = (arr, x) => { let lo = 0, hi = arr.length - 1; while (lo <= hi) { const m = Math.floor((lo + hi) / 2); if (arr[m] === x) return m; if (arr[m] < x) lo = m + 1; else hi = m - 1; } return -1; };
                        src = `${BINARY_SRC.replace(/items/g, 'words')}\n\nwords = [${words.map(w => `"${w}"`).join(', ')}]\nprint(binary_search(words, "${t}"))\nprint(binary_search(words, "${miss}"))`; out = `${bt(words, t)}\n${bt(words, miss)}`; why = `Words compare alphabetically: "${t}" is at index ${bt(words, t)}; "${miss}" is not in the list.`;
                    }
                    return { q: CODE(src), topic: 'o' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 2,
                directions: 'Each program should search correctly. What is wrong with it (or is it right)?',
                gen(rng) {
                    const items = sortedList(rng, 6), t = rng.pick(items);
                    const BUGS = [
                        [BINARY_SRC.replace('low = mid + 1', 'low = mid'), 'When items[mid] is too small, low = mid does not shrink the range — it can loop forever.', 'With low = mid the range may never get smaller; it must be low = mid + 1.'],
                        [BINARY_SRC.replace('mid = (low + high) // 2', 'mid = (low + high) / 2'), 'mid becomes a decimal, and a list cannot be indexed with a decimal.', 'Use // so mid is a whole number.'],
                        [BINARY_SRC.replace('while low <= high', 'while low < high'), 'A range of one item is never checked, so a target sitting there is reported missing.', 'When low == high there is still one item to check.'],
                        [BINARY_SRC.replace('low = mid + 1\n        else:\n            high = mid - 1', 'high = mid - 1\n        else:\n            low = mid + 1'), 'The halves are swapped: it keeps the half that cannot hold the target.', 'Too-small middle → go right (low = mid + 1); too-big → go left.'],
                        [LINEAR_SRC.replace('            return i\n    return -1', '            return i\n        return -1'), 'It returns -1 after checking only the first item.', 'return -1 belongs after the loop, not inside it.'],
                        [LINEAR_SRC.replace('return i', 'return items[i]'), 'It returns the value instead of the index.', 'A search returns where the item is: the index i.'],
                        [BINARY_SRC, 'Nothing — it works.', 'Midpoint, both halves and the loop condition are all correct.'],
                        [LINEAR_SRC, 'Nothing — it works.', 'It checks each index and returns -1 only after the loop.'],
                    ];
                    const [src, answer, why] = rng.pick(BUGS);
                    const fn = /binary/.test(src) ? 'binary_search' : 'linear_search';
                    const opts = [...new Set(BUGS.filter(b => (/binary/.test(b[0]) ? 'binary_search' : 'linear_search') === fn).map(b => b[1]))];
                    return { q: `${CODE(src + `\n\nprint(${fn}(${pyList(items)}, ${t}))`)}`, topic: src.slice(0, 60), ans: HW.mc(rng, answer, rng.sample(opts.filter(o => o !== answer), 3)), sol: why };
                },
            },
            {
                id: 'robot', name: 'The guessing robot', level: 3,
                directions: 'The robot guesses a secret number between 1 and N with binary search: it always guesses (low + high) // 2, then narrows the range.',
                gen(rng) {
                    const N = rng.pick([15, 31, 50, 63, 100, 127, 200, 1000]);
                    const secret = rng.int(1, N);
                    let low = 1, high = N; const guesses = [];
                    for (;;) { const g = Math.floor((low + high) / 2); guesses.push(g); if (g === secret) break; if (g < secret) low = g + 1; else high = g - 1; }
                    const kind = rng.int(0, 2);
                    const py = `secret = ${secret}\nlow, high = 1, ${N}\nguesses = []\nwhile True:\n    guess = (low + high) // 2\n    guesses.append(guess)\n    if guess == secret:\n        break\n    elif guess < secret:\n        low = guess + 1\n    else:\n        high = guess - 1\n`;
                    const T = `r${N}-${secret}`;
                    if (kind === 0) return { q: `N = ${N}, secret = ${secret}. How many guesses does the robot need?`, topic: T, ans: num(guesses.length), sol: `Guesses: ${guesses.join(', ')} — ${guesses.length} in total.`, py: py + 'print(len(guesses))', expect: String(guesses.length) };
                    if (guesses.length < 2) return this.gen(rng);
                    if (kind === 1 || guesses.length < 3) return { q: `N = ${N}, secret = ${secret}. What are the robot's first two guesses?`, topic: T, ans: HW.seq(guesses.slice(0, 2).map(String)), sol: `(1 + ${N}) // 2 = ${guesses[0]}; ${guesses[0] < secret ? `too low, so low = ${guesses[0] + 1}` : guesses[0] > secret ? `too high, so high = ${guesses[0] - 1}` : 'correct at once'}${guesses.length > 1 ? `, and the next middle is ${guesses[1]}` : ''}.`, py: py + 'print(guesses[0])\nprint(guesses[1])', expect: `${guesses[0]}\n${guesses[1]}` };
                    return { q: `N = ${N}, secret = ${secret}. What is the robot's <b>third</b> guess?`, topic: T, ans: num(guesses[2]), sol: `Guesses: ${guesses.slice(0, 3).join(', ')}.`, py: py + 'print(guesses[2])', expect: String(guesses[2]) };
                },
            },
            {
                id: 'insert', name: 'Where should it go?', level: 3,
                directions: 'insert_position(items, value) returns the index where value must be inserted to keep the list sorted.',
                gen(rng) {
                    const items = sortedList(rng, rng.int(4, 7));
                    const value = pickTarget(rng, items, rng.bool(0.25));
                    const pos = insertPos(items, value);
                    const call = `insert_position(${pyList(items)}, ${value})`;
                    return { q: `${CODE(INSERT_SRC)}What does ${C(call)} return?`, topic: 'i' + items.join('') + value, ans: num(pos), sol: pos === 0 ? `${value} is smaller than everything, so it goes in front: index 0.` : pos === items.length ? `${value} is bigger than everything, so it goes at the end: index ${pos}.` : `${value} belongs after ${items[pos - 1]} and before ${items[pos]}: index ${pos}.`, py: `${INSERT_SRC}\nprint(${call})`, expect: String(pos) };
                },
            },
            {
                id: 'write', name: 'Write the search', level: 3,
                directions: 'Write the function in the box.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    return { q: `Write ${C(sig)} that ${does}. ${C(`${fn}(${arg})`)} should return ${C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), [`${fn}(${arg}) returns ${res}`, /binary|insert|find_word/.test(fn) ? 'Uses low, high and mid = (low + high) // 2' : 'Uses one loop over the list', 'Handles a missing target'], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['linear', 6], ['concepts', 3], ['mid', 6], ['binary', 8], ['path', 4], ['which', 3], ['output', 6], ['fix-bug', 4], ['robot', 3], ['insert', 3], ['write', 4]],
    });
})();
