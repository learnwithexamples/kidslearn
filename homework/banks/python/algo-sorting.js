/* Homework: Sorting — python/algo-sorting.html
   Bubble, selection, merge (and insertion, quicksort) by hand: one pass at a time,
   the swap trick, Python's sorted() with reverse and key, Big-O of the sorts, bugs, writing the sorts. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyList = a => '[' + a.join(', ') + ']';
    const pyStrList = a => '[' + a.map(w => `'${w}'`).join(', ') + ']';
    // Answer for a printed list: accept the Python spelling and the bare items.
    const listAns = a => HW.text(pyList(a), [pyList(a), a.join(', ')]);
    const strListAns = a => HW.text(pyStrList(a), [pyStrList(a), a.join(', '), '[' + a.map(w => `"${w}"`).join(', ') + ']']);

    const BUBBLE_SRC = 'def bubble_sort(items):\n    n = len(items)\n    for i in range(n):\n        for j in range(n - 1 - i):\n            if items[j] > items[j + 1]:\n                items[j], items[j + 1] = items[j + 1], items[j]\n    return items';
    const SELECT_SRC = 'def selection_sort(items):\n    n = len(items)\n    for i in range(n):\n        smallest = i\n        for j in range(i + 1, n):\n            if items[j] < items[smallest]:\n                smallest = j\n        items[i], items[smallest] = items[smallest], items[i]\n    return items';
    const MERGE_SRC = 'def merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i]); i += 1\n        else:\n            result.append(right[j]); j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result';
    const INSERT_SRC = 'def insertion_sort(items):\n    items = items[:]\n    for i in range(1, len(items)):\n        card = items[i]\n        j = i - 1\n        while j >= 0 and items[j] > card:\n            items[j + 1] = items[j]\n            j -= 1\n        items[j + 1] = card\n    return items';
    const QUICK_SRC = 'def quicksort(items):\n    if len(items) <= 1:\n        return items\n    pivot = items[0]\n    smaller = [x for x in items[1:] if x <= pivot]\n    bigger = [x for x in items[1:] if x > pivot]\n    return quicksort(smaller) + [pivot] + quicksort(bigger)';
    const IS_SORTED_SRC = 'def is_sorted(items):\n    for i in range(len(items) - 1):\n        if items[i] > items[i + 1]:\n            return False\n    return True';

    function distinctList(rng, n = rng.int(4, 6), hi = 30) {
        const pool = rng.shuffle(Array.from({ length: hi }, (_, i) => i + 1));
        const a = pool.slice(0, n);
        if (a.every((x, i) => i === 0 || a[i - 1] <= x)) return distinctList(rng, n, hi);   // not already sorted
        return a;
    }
    // One bubble pass (pass index p, 0-based); returns {list, swaps}.
    function bubblePasses(items) {
        const a = items.slice(), n = a.length, out = [];
        for (let i = 0; i < n; i++) {
            let swaps = 0;
            for (let j = 0; j < n - 1 - i; j++) if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swaps++; }
            out.push({ list: a.slice(), swaps });
        }
        return out;
    }
    function selectionSteps(items) {
        const a = items.slice(), n = a.length, out = [];
        for (let i = 0; i < n; i++) {
            let s = i;
            for (let j = i + 1; j < n; j++) if (a[j] < a[s]) s = j;
            [a[i], a[s]] = [a[s], a[i]];
            out.push({ list: a.slice(), smallest: s });
        }
        return out;
    }
    function mergeTrace(left, right) {
        const result = []; let i = 0, j = 0; const picks = [];
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) { result.push(left[i]); picks.push(['left', left[i]]); i++; } else { result.push(right[j]); picks.push(['right', right[j]]); j++; }
        }
        const leftovers = [...left.slice(i), ...right.slice(j)];
        return { result: [...result, ...leftovers], picks, leftovers, fromLeft: i < left.length };
    }
    const WORDS = ['banana', 'fig', 'apple', 'kiwi', 'plum', 'cherry', 'date', 'mango', 'pear', 'grape', 'lime', 'melon', 'peach', 'lemon'];
    const NAMES = ['Ana', 'Ben', 'Cy', 'Dee', 'Eli', 'Fay', 'Gus', 'Ida', 'Jo', 'Kim', 'Lev', 'Mia'];

    const CONCEPTS = [
        ['Bubble sort swaps neighbours that are out of order.', true, 'It walks the list comparing items[j] and items[j + 1].'],
        ['In bubble sort, the biggest value "bubbles up" to the end after the first pass.', true, 'The largest item is carried to the last position.'],
        ['Bubble sort is O(n log n).', false, 'Bubble sort has nested loops: O(n²).'],
        ['Bubble sort is O(n²).', true, 'A loop inside a loop over the list.'],
        ['Selection sort finds the smallest remaining item and puts it in place.', true, 'Then the next smallest, and so on.'],
        ['Selection sort is O(n²).', true, 'It also uses nested loops, though it makes fewer swaps.'],
        ['Selection sort makes fewer swaps than bubble sort.', true, 'One swap per outer loop turn instead of swapping neighbours all the way.'],
        ['Merge sort splits the list in half, sorts each half and merges them.', true, 'Divide and conquer.'],
        ['Merge sort is O(n²).', false, 'Merge sort is O(n log n).'],
        ['Merge sort is O(n log n).', true, 'log n levels of splitting, n work to merge each level.'],
        ['Merge sort uses recursion.', true, 'merge_sort calls itself on each half.'],
        ['The base case of merge sort is a list with 0 or 1 items.', true, 'A list that short is already sorted.'],
        ['a, b = b, a swaps two values without a temporary variable.', true, 'That is the Python swap trick.'],
        ['a = b and then b = a swaps two values.', false, 'After a = b both hold the old b; the old a is lost.'],
        ["Python's sorted() is O(n log n).", true, 'It uses Timsort, a clever built-in sort.'],
        ['sorted(items) changes the original list.', false, 'sorted() returns a new list; items.sort() changes the list itself.'],
        ['sorted(items, reverse=True) sorts from biggest to smallest.', true, 'reverse=True flips the order.'],
        ['sorted(words, key=len) sorts the words by their length.', true, 'The key tells sorted() what to compare.'],
        ['In real programs you usually write your own sorting algorithm.', false, "Use Python's built-in sorted() — it is highly optimized."],
        ['Understanding how sorts work makes you a better problem-solver even if you use sorted().', true, 'That is why we learn them.'],
        ['The merge step picks the smaller front item of the two lists each time.', true, 'That is how two sorted lists become one sorted list.'],
        ['Merging two sorted lists of 3 items takes about 3 steps.', false, 'It takes up to about 6 steps — one per item moved into the result.'],
        ['Bubble sort on 100 items may make about 10,000 comparisons.', true, 'n² = 100 × 100.'],
        ['Insertion sort slides each new item back until it sits in the right place, like sorting cards in your hand.', true, 'That is the card-sorting picture from the lesson.'],
        ['Quicksort picks a pivot and splits the rest into smaller and bigger values.', true, 'Then it sorts the two groups and joins them around the pivot.'],
        ['is_sorted(items) only needs one pass over the list.', true, 'Compare each item with the next one: O(n).'],
        ['An empty list counts as sorted.', true, 'There are no items out of order.'],
        ['Bubble sort and selection sort have the same Big-O.', true, 'Both are O(n²).'],
        ['Merge sort is slower than bubble sort for big lists.', false, 'O(n log n) beats O(n²) by a lot for big n.'],
        ['The inner loop of bubble sort gets shorter on every pass (range(n - 1 - i)).', true, 'The end of the list is already sorted, so it is skipped.'],
    ];

    const TASKS = [
        ['bubble_sort(items)', 'sorts the list with bubble sort (swap neighbours that are out of order, nested loops)', [['[5, 2, 9, 1, 8]', '[1, 2, 5, 8, 9]'], ['[3, 1, 2]', '[1, 2, 3]'], ['[4, 4, 1]', '[1, 4, 4]']], BUBBLE_SRC],
        ['selection_sort(items)', 'sorts the list with selection sort (find the smallest remaining item and swap it into place)', [['[15, 3, 10, 7]', '[3, 7, 10, 15]'], ['[2, 9, 1]', '[1, 2, 9]'], ['[8, 6, 7]', '[6, 7, 8]']], SELECT_SRC],
        ['merge(left, right)', 'merges two already sorted lists into one sorted list (pick the smaller front item each time, then add the leftovers)', [['[1, 4, 8], [2, 3, 6]', '[1, 2, 3, 4, 6, 8]'], ['[1, 2], [3]', '[1, 2, 3]'], ['[5], [1, 9]', '[1, 5, 9]']], MERGE_SRC],
        ['is_sorted(items)', 'returns True only when every item is less than or equal to the next one (one pass)', [['[1, 2, 3]', 'True'], ['[1, 3, 2]', 'False'], ['[]', 'True']], IS_SORTED_SRC],
        ['insertion_sort(items)', 'sorts like a hand of cards: take each item and slide it back until it is in the right place', [['[5, 2, 9, 1, 7]', '[1, 2, 5, 7, 9]'], ['[3, 1]', '[1, 3]'], ['[2, 2, 1]', '[1, 2, 2]']], INSERT_SRC],
        ['sort_desc(items)', 'returns a new list sorted from biggest to smallest using sorted()', [['[5, 2, 9, 1]', '[9, 5, 2, 1]'], ['[1, 2]', '[2, 1]'], ['[7]', '[7]']], 'def sort_desc(items):\n    return sorted(items, reverse=True)'],
        ['by_length(words)', 'returns the words sorted from shortest to longest using sorted() with a key', [['["hi", "hello", "hey"]', "['hi', 'hey', 'hello']"], ['["fig", "kiwi"]', "['fig', 'kiwi']"], ['["bb", "a"]', "['a', 'bb']"]], 'def by_length(words):\n    return sorted(words, key=len)'],
        ['count_swaps(items)', 'runs bubble sort on a copy of the list and returns how many swaps it made', [['[3, 2, 1]', 3], ['[1, 2, 3]', 0], ['[2, 1]', 1]], 'def count_swaps(items):\n    items = items[:]\n    swaps = 0\n    n = len(items)\n    for i in range(n):\n        for j in range(n - 1 - i):\n            if items[j] > items[j + 1]:\n                items[j], items[j + 1] = items[j + 1], items[j]\n                swaps += 1\n    return swaps'],
        ['quicksort(items)', 'sorts with quicksort: pivot = first item, build smaller and bigger lists, sort those and join smaller + [pivot] + bigger', [['[7, 2, 9, 4, 1, 8, 3]', '[1, 2, 3, 4, 7, 8, 9]'], ['[3, 1, 2]', '[1, 2, 3]'], ['[5, 5, 1]', '[1, 5, 5]']], QUICK_SRC],
        ['merge_sort(items)', 'sorts by splitting in half, sorting each half recursively and merging (you may assume merge(left, right) exists)', [['[38, 27, 43, 3]', '[3, 27, 38, 43]'], ['[2, 1]', '[1, 2]'], ['[9]', '[9]']], 'def merge_sort(items):\n    if len(items) <= 1:\n        return items\n    mid = len(items) // 2\n    left = merge_sort(items[:mid])\n    right = merge_sort(items[mid:])\n    return merge(left, right)'],
        ['top_scores(players)', 'takes a list of (name, score) pairs and prints them highest score first, one line each like Ben: 91', [['[("Ana", 42), ("Ben", 91)]', 'the lines Ben: 91 and Ana: 42'], ['[("Cy", 67), ("Dee", 70)]', 'the lines Dee: 70 and Cy: 67'], ['[("Jo", 5), ("Kim", 3)]', 'the lines Jo: 5 and Kim: 3']], 'def top_scores(players):\n    for name, score in sorted(players, key=lambda p: p[1], reverse=True):\n        print(f"{name}: {score}")'],
        ['smallest_first(items)', 'returns the list with only its smallest value moved to the front (one step of selection sort)', [['[15, 3, 10, 7]', '[3, 15, 10, 7]'], ['[4, 9, 2]', '[2, 9, 4]'], ['[1, 5]', '[1, 5]']], 'def smallest_first(items):\n    smallest = 0\n    for j in range(1, len(items)):\n        if items[j] < items[smallest]:\n            smallest = j\n    items[0], items[smallest] = items[smallest], items[0]\n    return items'],
    ];

    HW.register({
        id: 'python/algo-sorting',
        subject: 'Python', icon: '📊', title: 'Sorting',
        page: 'python/algo-sorting.html',
        color: '#2b8a3e',
        reminder: 'Bubble sort swaps neighbours (O(n²)). Selection sort picks the smallest (O(n²)). Merge sort splits and merges (O(n log n)). Swap with a, b = b, a.',
        practice: [
            {
                id: 'concepts', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(CONCEPTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'swap', name: 'The swap trick', level: 1,
                directions: 'What does this print?',
                gen(rng) {
                    const kind = rng.int(0, 2);
                    let src, out, why;
                    if (kind === 0) { const a = rng.int(1, 20), b = rng.int(21, 40); src = `a, b = ${a}, ${b}\na, b = b, a\nprint(a, b)`; out = `${b} ${a}`; why = 'a, b = b, a swaps the two values in one line.'; }
                    else if (kind === 1) { const items = distinctList(rng, 4), i = rng.int(0, 3), j = rng.pick([0, 1, 2, 3].filter(x => x !== i)); const r = items.slice(); [r[i], r[j]] = [r[j], r[i]]; src = `items = ${pyList(items)}\nitems[${i}], items[${j}] = items[${j}], items[${i}]\nprint(items)`; out = pyList(r); why = `The values at indexes ${i} and ${j} (${items[i]} and ${items[j]}) trade places.`; }
                    else { const a = rng.int(1, 20), b = rng.int(21, 40); src = `a, b = ${a}, ${b}\na = b\nb = a\nprint(a, b)`; out = `${b} ${b}`; why = `After a = b both hold ${b}; the old a is lost. That is why we use a, b = b, a.`; }
                    return { q: CODE(src), topic: 's' + kind, ans: HW.text(out, [out]), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'builtin', name: "Python's sorted()", level: 1,
                directions: 'What does this print?',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let src, out, why;
                    if (kind === 0) { const items = distinctList(rng, 5); const r = items.slice().sort((x, y) => x - y); src = `print(sorted(${pyList(items)}))`; out = pyList(r); why = 'sorted() returns a new list from smallest to biggest.'; }
                    else if (kind === 1) { const items = distinctList(rng, 5); const r = items.slice().sort((x, y) => y - x); src = `print(sorted(${pyList(items)}, reverse=True))`; out = pyList(r); why = 'reverse=True sorts from biggest to smallest.'; }
                    else if (kind === 2) { const words = rng.sample(WORDS, 4); const r = words.slice().sort(); src = `print(sorted([${words.map(w => `"${w}"`).join(', ')}]))`; out = pyStrList(r); why = 'Words sort alphabetically.'; }
                    else { for (;;) { const words = rng.sample(WORDS, 4); const lens = words.map(w => w.length); if (new Set(lens).size < 4) continue; const r = words.slice().sort((x, y) => x.length - y.length); src = `print(sorted([${words.map(w => `"${w}"`).join(', ')}], key=len))`; out = pyStrList(r); why = 'key=len sorts by length, shortest first.'; break; } }
                    const ans = kind >= 2 ? HW.text(out, [out, out.replace(/'/g, '"'), out.replace(/[\[\]']/g, '')]) : HW.text(out, [out, out.replace(/[\[\]]/g, '')]);
                    return { q: CODE(src), topic: 'b' + kind, ans, sol: why, py: src, expect: out };
                },
            },
            {
                id: 'bubble', name: 'Bubble sort, pass by pass', level: 2,
                directions: 'Use the lesson\'s bubble_sort. One pass is one full run of the inner loop.',
                gen(rng) {
                    const items = distinctList(rng, rng.int(5, 6));
                    const passes = bubblePasses(items);
                    const kind = rng.int(0, 3);
                    const T = 'bu' + items.join('');
                    const py = p => `${BUBBLE_SRC.replace('    return items', '')}\nitems = ${pyList(items)}\nn = len(items)\nfor i in range(${p + 1}):\n    for j in range(n - 1 - i):\n        if items[j] > items[j + 1]:\n            items[j], items[j + 1] = items[j + 1], items[j]\nprint(items)`;
                    if (kind === 0) return { q: `${C(pyList(items))} — write the list after the <b>first pass</b> of bubble sort.`, topic: T, ans: HW.seq(passes[0].list.map(String)), sol: `Neighbours out of order swap as we go left to right; the biggest value, ${Math.max(...items)}, ends up last.`, py: py(0), expect: pyList(passes[0].list) };
                    if (kind === 1) return { q: `${C(pyList(items))} — write the list after the <b>second pass</b> of bubble sort.`, topic: T, ans: HW.seq(passes[1].list.map(String)), sol: `After pass 1: ${pyList(passes[0].list)}. Pass 2 bubbles the next biggest value into place.`, py: py(1), expect: pyList(passes[1].list) };
                    if (kind === 2) return { q: `${C(pyList(items))} — how many <b>swaps</b> does the first pass of bubble sort make?`, topic: T, ans: num(passes[0].swaps), sol: `Pass 1 gives ${pyList(passes[0].list)}: ${passes[0].swaps} swap${passes[0].swaps === 1 ? '' : 's'}.` };
                    const total = passes.reduce((s, p) => s + p.swaps, 0);
                    return { q: `${C(pyList(items))} — how many swaps does bubble sort make <b>in total</b> to sort this list?`, topic: T, ans: num(total), sol: `Swaps per pass: ${passes.map(p => p.swaps).join(', ')} — total ${total} (one swap for every pair that is out of order).`, py: `${BUBBLE_SRC.replace('                items[j], items[j + 1] = items[j + 1], items[j]', '                items[j], items[j + 1] = items[j + 1], items[j]\n                global swaps\n                swaps += 1')}\nswaps = 0\nbubble_sort(${pyList(items)})\nprint(swaps)`, expect: String(total) };
                },
            },
            {
                id: 'selection', name: 'Selection sort, step by step', level: 2,
                directions: 'Use the lesson\'s selection_sort. One step is one turn of the outer loop (find the smallest, swap it into position i).',
                gen(rng) {
                    const items = distinctList(rng, rng.int(5, 6));
                    const steps = selectionSteps(items);
                    const kind = rng.int(0, 2);
                    const T = 'se' + items.join('');
                    const py = k => `items = ${pyList(items)}\nn = len(items)\nfor i in range(${k + 1}):\n    smallest = i\n    for j in range(i + 1, n):\n        if items[j] < items[smallest]:\n            smallest = j\n    items[i], items[smallest] = items[smallest], items[i]\nprint(items)`;
                    if (kind === 0) return { q: `${C(pyList(items))} — write the list after the <b>first step</b> (i = 0) of selection sort.`, topic: T, ans: HW.seq(steps[0].list.map(String)), sol: `The smallest value ${Math.min(...items)} (index ${steps[0].smallest}) swaps with the item at index 0.`, py: py(0), expect: pyList(steps[0].list) };
                    if (kind === 1) return { q: `${C(pyList(items))} — write the list after <b>two steps</b> (i = 0 and i = 1) of selection sort.`, topic: T, ans: HW.seq(steps[1].list.map(String)), sol: `Step 1: ${pyList(steps[0].list)}. Step 2 swaps the next smallest, ${steps[1].list[1]}, into index 1.`, py: py(1), expect: pyList(steps[1].list) };
                    return { q: `${C(pyList(items))} — in the first step (i = 0), what is ${C('smallest')} after the inner loop finishes?`, topic: T, ans: num(steps[0].smallest), sol: `The smallest value is ${Math.min(...items)}, at index ${steps[0].smallest}.`, py: `items = ${pyList(items)}\nsmallest = 0\nfor j in range(1, len(items)):\n    if items[j] < items[smallest]:\n        smallest = j\nprint(smallest)`, expect: String(steps[0].smallest) };
                },
            },
            {
                id: 'merge', name: 'The merge step', level: 2,
                directions: 'merge(left, right) joins two sorted lists by taking the smaller front item each time.',
                gen(rng) {
                    const all = distinctList(rng, rng.int(5, 7)).sort((x, y) => x - y);
                    const k = rng.int(2, all.length - 2);
                    const idx = rng.sample(all.map((_, i) => i), k).sort((x, y) => x - y);
                    const left = idx.map(i => all[i]), right = all.filter((_, i) => !idx.includes(i));
                    const tr = mergeTrace(left, right);
                    const kind = rng.int(0, 2);
                    const T = 'mg' + all.join('');
                    const call = `merge(${pyList(left)}, ${pyList(right)})`;
                    if (kind === 0) return { q: `What does ${C(call)} return?`, topic: T, ans: HW.seq(tr.result.map(String)), sol: `Compare the front items and take the smaller each time: ${tr.picks.map(p => p[1]).join(', ')}; then the leftovers ${pyList(tr.leftovers)} are added.`, py: `${MERGE_SRC}\nprint(${call})`, expect: pyList(tr.result) };
                    if (kind === 1) { const n = Math.min(3, tr.picks.length); return { q: `In ${C(call)}, what does ${C('result')} hold after the first ${n} turns of the while loop?`, topic: T, ans: HW.seq(tr.picks.slice(0, n).map(p => String(p[1]))), sol: `Turn by turn the smaller front item is taken: ${tr.picks.slice(0, n).map(p => `${p[1]} (${p[0]})`).join(', ')}.`, py: `${MERGE_SRC.replace('    while i < len(left) and j < len(right):', '    turns = 0\n    while i < len(left) and j < len(right) and turns < ' + n + ':\n        turns += 1').replace('    result.extend(left[i:])\n    result.extend(right[j:])\n', '')}\nprint(${call})`, expect: pyList(tr.picks.slice(0, n).map(p => p[1])) }; }
                    return { q: `In ${C(call)}, which items are left over to be added with ${C('extend')} after the while loop ends?`, topic: T, ans: HW.seq(tr.leftovers.map(String)), sol: `The ${tr.fromLeft ? 'right' : 'left'} list runs out first; the rest of the ${tr.fromLeft ? 'left' : 'right'} list, ${pyList(tr.leftovers)}, is added at the end.` };
                },
            },
            {
                id: 'output', name: 'What does this print?', level: 2,
                directions: 'Write the exact output.',
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let src, out, why;
                    if (kind === 0) { const items = distinctList(rng, 5); src = `${BUBBLE_SRC}\n\nprint(bubble_sort(${pyList(items)}))`; out = pyList(items.slice().sort((x, y) => x - y)); why = 'Bubble sort ends with the list in order, smallest first.'; }
                    else if (kind === 1) { const a = distinctList(rng, 3).sort((x, y) => x - y), b = a.slice(); [b[1], b[2]] = [b[2], b[1]]; src = `${IS_SORTED_SRC}\n\nprint(is_sorted(${pyList(a)}))\nprint(is_sorted(${pyList(b)}))\nprint(is_sorted([]))`; out = 'True\nFalse\nTrue'; why = `${pyList(b)} has ${b[1]} > ${b[2]}; an empty list has nothing out of order.`; }
                    else if (kind === 2) { for (;;) { const words = rng.sample(WORDS, 4); if (new Set(words.map(w => w.length)).size < 4 || new Set(words.map(w => w[w.length - 1])).size < 4) continue; src = `fruits = [${words.map(w => `"${w}"`).join(', ')}]\nprint(sorted(fruits, key=len))\nprint(sorted(fruits, key=lambda w: w[-1]))`; out = `${pyStrList(words.slice().sort((x, y) => x.length - y.length))}\n${pyStrList(words.slice().sort((x, y) => (x[x.length - 1] < y[y.length - 1] ? -1 : 1)))}`; why = 'key=len sorts by length; key=lambda w: w[-1] sorts by the last letter.'; break; } }
                    else if (kind === 3) { const names = rng.sample(NAMES, 3), scores = rng.sample(Array.from({ length: 90 }, (_, i) => i + 10), 3); const pairs = names.map((n, i) => [n, scores[i]]); const sorted = pairs.slice().sort((x, y) => y[1] - x[1]); src = `players = [${pairs.map(p => `("${p[0]}", ${p[1]})`).join(', ')}]\nfor name, score in sorted(players, key=lambda p: p[1], reverse=True):\n    print(f"{name}: {score}")`; out = sorted.map(p => `${p[0]}: ${p[1]}`).join('\n'); why = 'key=lambda p: p[1] sorts by the score; reverse=True puts the highest first.'; }
                    else if (kind === 4) { const items = distinctList(rng, 5); src = `${QUICK_SRC}\n\nprint(quicksort(${pyList(items)}))`; out = pyList(items.slice().sort((x, y) => x - y)); why = 'Quicksort sorts the list; pivot ' + items[0] + ' splits the rest into smaller and bigger.'; }
                    else { const items = distinctList(rng, 5); src = `${INSERT_SRC}\n\nprint(insertion_sort(${pyList(items)}))`; out = pyList(items.slice().sort((x, y) => x - y)); why = 'Each item slides back into place, so the result is sorted.'; }
                    return { q: CODE(src), topic: 'o' + kind, ans: HW.text(out, [out, out.replace(/'/g, '"')], { exact: true }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'which-sort', name: 'Which sort is it?', level: 2,
                directions: 'Choose the best answer.',
                gen(rng) {
                    const ALG = ['Bubble sort', 'Selection sort', 'Merge sort', 'Insertion sort', 'Quicksort'];
                    const DESC = [
                        ['Bubble sort', 'Compares neighbours and swaps them when they are out of order; big values bubble to the end.'], ['Bubble sort', 'items[j], items[j + 1] = items[j + 1], items[j] inside a loop over range(n - 1 - i).'], ['Bubble sort', 'After each pass, one more big value is in its final place at the end.'],
                        ['Selection sort', 'Finds the smallest remaining item and swaps it into the next position.'], ['Selection sort', 'Keeps a variable called smallest while scanning the rest of the list.'], ['Selection sort', 'Makes exactly one swap per turn of the outer loop.'],
                        ['Merge sort', 'Splits the list in half, sorts each half recursively, then merges.'], ['Merge sort', 'Its helper joins two sorted lists by taking the smaller front item each time.'], ['Merge sort', 'Divide and conquer, O(n log n).'],
                        ['Insertion sort', 'Takes each item and slides it back past bigger items until it fits — like sorting cards in your hand.'], ['Insertion sort', 'while j >= 0 and items[j] > card: items[j + 1] = items[j]'],
                        ['Quicksort', 'Picks a pivot, builds lists of smaller and bigger values, sorts those and joins them.'], ['Quicksort', 'return quicksort(smaller) + [pivot] + quicksort(bigger)'],
                        ['Bubble sort', 'On a list of 5 items its inner loop runs 4 times on the first pass, then 3, 2, 1, 0.'], ['Bubble sort', 'Its name comes from the way large values rise to the top like bubbles.'],
                        ['Selection sort', 'for j in range(i + 1, n): if items[j] < items[smallest]: smallest = j'], ['Selection sort', 'Selects the minimum of the unsorted part and moves it to the front of that part.'],
                        ['Merge sort', 'mid = len(items) // 2, then sort items[:mid] and items[mid:] and combine.'], ['Merge sort', 'Its base case is a list with one item or none.'],
                        ['Insertion sort', 'Builds a sorted part at the front and inserts each new item into it.'], ['Quicksort', 'smaller = [x for x in items[1:] if x <= pivot]'],
                        ['Quicksort', 'Uses the first item as a pivot and recursion on two smaller lists.'],
                    ];
                    const BIGO = [['Bubble sort', 'O(n²)'], ['Selection sort', 'O(n²)'], ['Insertion sort', 'O(n²)'], ['Merge sort', 'O(n log n)'], ["Python's sorted()", 'O(n log n)']];
                    const kind = rng.int(0, 2);
                    if (kind === 0) { const [a, d] = rng.pick(DESC); return { q: `Which sort is this? <i>${HW.esc(d)}</i>`, topic: d.slice(0, 24), ans: HW.mc(rng, a, rng.sample(ALG.filter(x => x !== a), 3), { inline: true }), sol: `That describes ${a.toLowerCase()}.` }; }
                    if (kind === 1) { const [a, o] = rng.pick(BIGO); return { q: `What is the Big-O of <b>${/^Python/.test(a) ? a : a.toLowerCase()}</b>?`, topic: a, ans: HW.mc(rng, o, ['O(n)', 'O(log n)', o === 'O(n²)' ? 'O(n log n)' : 'O(n²)'], { inline: true }), sol: o === 'O(n²)' ? `${a} uses nested loops: O(n²).` : `${a} is O(n log n) — much faster than the O(n²) sorts.` }; }
                    const o = rng.pick(['O(n²)', 'O(n log n)']); const right = BIGO.filter(b => b[1] === o).map(b => b[0]), wrong = BIGO.filter(b => b[1] !== o).map(b => b[0]);
                    const a = rng.pick(right);
                    return { q: `Which of these is ${C(o)}?`, topic: 'w' + o, ans: HW.mc(rng, a, rng.sample(wrong, 2), { inline: true }), sol: `${a} is ${o}; the others are ${o === 'O(n²)' ? 'O(n log n)' : 'O(n²)'}.` };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 2,
                directions: 'Each function should sort from smallest to biggest. What is wrong (or is it right)?',
                gen(rng) {
                    const items = distinctList(rng, 4);
                    const BUGS = [
                        ['bubble', BUBBLE_SRC.replace('if items[j] > items[j + 1]', 'if items[j] < items[j + 1]'), 'It sorts from biggest to smallest because the comparison is backwards.', 'Swapping when items[j] < items[j + 1] moves small values to the end.'],
                        ['bubble', BUBBLE_SRC.replace('items[j], items[j + 1] = items[j + 1], items[j]', 'items[j] = items[j + 1]\n                items[j + 1] = items[j]'), 'The swap loses a value: both positions end up holding the same number.', 'After items[j] = items[j + 1] the old items[j] is gone; use a, b = b, a.'],
                        ['bubble', BUBBLE_SRC.replace('range(n - 1 - i)', 'range(n)'), 'items[j + 1] runs past the end of the list (IndexError).', 'When j = n - 1, items[j + 1] does not exist.'],
                        ['bubble', BUBBLE_SRC, 'Nothing — it works.', 'Compare neighbours, swap when out of order, shrink the inner range: correct.'],
                        ['selection', SELECT_SRC.replace('        items[i], items[smallest] = items[smallest], items[i]\n', ''), 'It finds the smallest item but never swaps it into place, so the list does not change.', 'Finding smallest is only half the job — the swap is missing.'],
                        ['selection', SELECT_SRC.replace('if items[j] < items[smallest]', 'if items[j] > items[smallest]'), 'It sorts from biggest to smallest because it picks the largest item each time.', 'With > the variable finds the biggest, not the smallest.'],
                        ['selection', SELECT_SRC.replace('smallest = j', 'smallest = items[j]'), 'smallest stores a value instead of an index, so the swap uses the wrong position.', 'smallest must hold the index j so items[smallest] is the item.'],
                        ['selection', SELECT_SRC, 'Nothing — it works.', 'Find the index of the smallest remaining item, swap it to position i: correct.'],
                        ['merge', MERGE_SRC.replace('    result.extend(left[i:])\n    result.extend(right[j:])\n', ''), 'The leftovers of the longer list are never added, so items go missing.', 'When one list runs out, the rest of the other must be appended.'],
                        ['merge', MERGE_SRC.replace('if left[i] <= right[j]', 'if left[i] >= right[j]'), 'It takes the bigger front item each time, so the result is not sorted.', 'The merge must take the smaller front item.'],
                        ['merge', MERGE_SRC, 'Nothing — it works.', 'Smaller front item first, then the leftovers: correct.'],
                    ];
                    const [fam, src, answer, why] = rng.pick(BUGS);
                    const opts = [...new Set(BUGS.filter(b => b[0] === fam).map(b => b[2]))];
                    const call = fam === 'merge' ? `merge(${pyList(items.slice(0, 2).sort((x, y) => x - y))}, ${pyList(items.slice(2).sort((x, y) => x - y))})` : `${fam}_sort(${pyList(items)})`;
                    return { q: CODE(`${src}\n\nprint(${call})`), topic: src.slice(0, 40) + answer.slice(0, 10), ans: HW.mc(rng, answer, opts.filter(o => o !== answer)), sol: why };
                },
            },
            {
                id: 'quick', name: 'Quicksort partition', level: 3,
                directions: 'In the lesson\'s quicksort the pivot is the first item; smaller holds the values ≤ pivot and bigger the values > pivot (in their original order).',
                gen(rng) {
                    const items = distinctList(rng, rng.int(5, 7));
                    const pivot = items[0], smaller = items.slice(1).filter(x => x <= pivot), bigger = items.slice(1).filter(x => x > pivot);
                    if (!smaller.length || !bigger.length) return this.gen(rng);
                    const kind = rng.int(0, 2);
                    const T = 'q' + items.join('');
                    if (kind === 0) return { q: `${C(`quicksort(${pyList(items)})`)} — write the ${C('smaller')} list built on the first call.`, topic: T, ans: HW.seq(smaller.map(String)), sol: `Pivot ${pivot}; the values ≤ ${pivot} in order are ${pyList(smaller)}.`, py: `items = ${pyList(items)}\npivot = items[0]\nprint([x for x in items[1:] if x <= pivot])`, expect: pyList(smaller) };
                    if (kind === 1) return { q: `${C(`quicksort(${pyList(items)})`)} — write the ${C('bigger')} list built on the first call.`, topic: T, ans: HW.seq(bigger.map(String)), sol: `Pivot ${pivot}; the values > ${pivot} in order are ${pyList(bigger)}.`, py: `items = ${pyList(items)}\npivot = items[0]\nprint([x for x in items[1:] if x > pivot])`, expect: pyList(bigger) };
                    return { q: `${C(`quicksort(${pyList(items)})`)} — at which index does the pivot ${C(String(pivot))} end up in the final sorted list?`, topic: T, ans: num(smaller.length), sol: `${smaller.length} value${smaller.length === 1 ? ' is' : 's are'} smaller than ${pivot}, so it lands at index ${smaller.length}.`, py: `${QUICK_SRC}\nprint(quicksort(${pyList(items)}).index(${pivot}))`, expect: String(smaller.length) };
                },
            },
            {
                id: 'count', name: 'Count the work', level: 3,
                directions: 'Count comparisons and passes exactly as the lesson\'s code would make them.',
                gen(rng) {
                    const n = rng.int(3, 8);
                    const kind = rng.int(0, 2);
                    if (kind === 0) return { q: `How many comparisons (${C('items[j] > items[j + 1]')}) does the lesson's bubble_sort make on a list of ${n} items? (Count every pass.)`, topic: 'cb' + n, ans: num(n * (n - 1) / 2), sol: `The inner loop runs ${Array.from({ length: n }, (_, i) => n - 1 - i).join(', ')} times: ${n} × ${n - 1} / 2 = ${n * (n - 1) / 2}.`, py: `count = 0\nn = ${n}\nfor i in range(n):\n    for j in range(n - 1 - i):\n        count += 1\nprint(count)`, expect: String(n * (n - 1) / 2) };
                    if (kind === 1) return { q: `How many comparisons (${C('items[j] < items[smallest]')}) does the lesson's selection_sort make on a list of ${n} items?`, topic: 'cs' + n, ans: num(n * (n - 1) / 2), sol: `The inner loop runs ${Array.from({ length: n }, (_, i) => n - 1 - i).join(', ')} times: total ${n * (n - 1) / 2}.`, py: `count = 0\nn = ${n}\nfor i in range(n):\n    for j in range(i + 1, n):\n        count += 1\nprint(count)`, expect: String(n * (n - 1) / 2) };
                    const items = distinctList(rng, rng.int(4, 6));
                    const passes = bubblePasses(items);
                    let needed = 0; for (let p = 0; p < passes.length; p++) if (passes[p].swaps) needed = p + 1;
                    return { q: `${C(pyList(items))} — after how many passes of bubble sort is the list already in order? (Give the smallest number of passes.)`, topic: 'cp' + items.join(''), ans: num(needed), sol: `After pass ${needed} the list is ${pyList(passes[needed - 1].list)}; later passes make no swaps.`, py: `items = ${pyList(items)}\nn = len(items)\nlast = 0\nfor i in range(n):\n    for j in range(n - 1 - i):\n        if items[j] > items[j + 1]:\n            items[j], items[j + 1] = items[j + 1], items[j]\n            last = i + 1\nprint(last)`, expect: String(needed) };
                },
            },
            {
                id: 'write', name: 'Write the sort', level: 3,
                directions: 'Write the function in the box.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    const prints = /^the lines/.test(String(res));
                    return { q: `Write ${C(sig)} that ${does}. ${C(`${fn}(${arg})`)} should ${prints ? 'print ' + res : 'return ' + C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), [`${fn}(${arg}) gives ${res}`, /bubble|selection|insertion|count_swaps|smallest/.test(fn) ? 'Swaps with a, b = b, a' : /sorted|desc|length|top/.test(sol) ? 'Uses sorted() with the right options' : 'Handles the base case / empty list'], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['concepts', 3], ['swap', 6], ['builtin', 6], ['bubble', 6], ['selection', 5], ['merge', 4], ['output', 5], ['which-sort', 3], ['fix-bug', 3], ['quick', 3], ['count', 3], ['write', 3]],
    });
})();
