/* Homework: Big-O & Complexity — python/algo-big-o.html
   Naming the common complexities, reading the Big-O of short code, counting steps,
   simplifying, and the rules (drop constants, drop smaller terms, worst case). */
(function () {
    'use strict';

    const O1 = 'O(1)', OLOG = 'O(log n)', ON = 'O(n)', ONLOG = 'O(n log n)', ON2 = 'O(n²)', O2N = 'O(2ⁿ)';
    const ALL = [O1, OLOG, ON, ONLOG, ON2, O2N];                 // fastest → slowest
    const NAME = { [O1]: 'constant', [OLOG]: 'logarithmic', [ON]: 'linear', [ONLOG]: 'linearithmic', [ON2]: 'quadratic', [O2N]: 'exponential' };
    const EXAMPLE = { [O1]: 'grabbing one item by its index', [OLOG]: 'binary search', [ON]: 'one loop over a list', [ONLOG]: 'merge sort', [ON2]: 'a loop inside a loop over the same list', [O2N]: 'naive recursion that calls itself twice every time' };
    const C = HW.c, CODE = HW.code;
    const others = (x, k, rng) => rng.sample(ALL.filter(o => o !== x), k);
    const bigO = (rng, correct, k = 3) => HW.mc(rng, correct, others(correct, k, rng), { inline: true });
    const num = v => HW.text(String(v), [String(v), v.toLocaleString('en-US')]);
    const LISTS = ['items', 'nums', 'data', 'values'];

    // ── Code snippets with a known Big-O ─────────────────────────────────
    function snippet(rng) {
        const L = rng.pick(LISTS), k = rng.int(2, 5), c = rng.int(2, 9);
        const T = [
            [O1, `def first(${L}):\n    return ${L}[0]`, 'No loop — one step no matter how long the list is.'],
            [O1, `def last(${L}):\n    return ${L}[-1]`, 'No loop — one step no matter how long the list is.'],
            [O1, `def middle(${L}):\n    return ${L}[len(${L}) // 2]`, 'len() and an index lookup are single steps; there is no loop.'],
            [O1, `def area(width, height):\n    return width * height * ${c}`, 'A few arithmetic steps, no loop — constant time.'],
            [O1, `def is_empty(${L}):\n    return len(${L}) == 0`, 'len() is one step; nothing loops.'],
            [O1, `def swap_ends(${L}):\n    ${L}[0], ${L}[-1] = ${L}[-1], ${L}[0]\n    return ${L}`, 'Two index lookups and a swap — the same work for any size.'],
            [ON, `def total(${L}):\n    s = 0\n    for x in ${L}:\n        s += x\n    return s`, 'One loop over the list: n steps.'],
            [ON, `def biggest(${L}):\n    best = ${L}[0]\n    for x in ${L}:\n        if x > best:\n            best = x\n    return best`, 'One loop over the list: n steps.'],
            [ON, `def count_multiples(${L}):\n    c = 0\n    for x in ${L}:\n        if x % ${k} == 0:\n            c += 1\n    return c`, 'One loop over the list: n steps.'],
            [ON, `def contains(${L}, target):\n    for x in ${L}:\n        if x == target:\n            return True\n    return False`, 'One loop; in the worst case it checks every item (n steps).'],
            [ON, `def scale(${L}):\n    out = []\n    for x in ${L}:\n        out.append(x * ${c})\n    return out`, 'One loop over the list: n steps.'],
            [ON, `def show_twice(${L}):\n    for x in ${L}:\n        print(x)\n    for x in ${L}:\n        print(x * ${c})`, 'Two loops one after the other make 2n steps, and O(2n) simplifies to O(n).'],
            [ON2, `def has_duplicate(${L}):\n    for i in range(len(${L})):\n        for j in range(i + 1, len(${L})):\n            if ${L}[i] == ${L}[j]:\n                return True\n    return False`, 'A loop inside a loop over the same list: about n × n steps.'],
            [ON2, `def all_pairs(${L}):\n    for a in ${L}:\n        for b in ${L}:\n            print(a, b)`, 'A loop inside a loop over the same list: n × n steps.'],
            [ON2, `def table(n):\n    for i in range(n):\n        for j in range(n):\n            print(i * j + ${c})`, 'Nested loops that each run n times: n × n = n² steps.'],
            [ON2, `def count_equal_pairs(${L}):\n    c = 0\n    for a in ${L}:\n        for b in ${L}:\n            if a == b:\n                c += 1\n    return c`, 'Nested loops over the same list: n² steps.'],
            [ON2, `def sum_of_products(${L}):\n    s = 0\n    for a in ${L}:\n        for b in ${L}:\n            s += a * b * ${c}\n    return s`, 'Nested loops over the same list: n² steps.'],
            [OLOG, `def halvings(n):\n    steps = 0\n    while n > 0:\n        n = n // 2\n        steps += 1\n    return steps`, 'n is halved every step, so the steps grow like log n.'],
            [OLOG, `def digits(n):\n    count = 0\n    while n > 0:\n        n = n // 10\n        count += 1\n    return count`, 'n shrinks by a factor of 10 every step — logarithmic.'],
            [OLOG, `def search(${L}, target):\n    low, high = 0, len(${L}) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if ${L}[mid] == target:\n            return mid\n        elif ${L}[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1`, 'This is binary search: it throws away half the list every step.'],
        ];
        const [o, src, why] = rng.pick(T);
        return { o, src, why };
    }

    // ── True / false statements about the rules ─────────────────────────
    const RULES = [
        ['Big-O describes how the work of an algorithm grows as the input size n grows.', true, 'That is exactly what Big-O measures.'],
        ['Big-O is measured in seconds.', false, 'We count steps, not seconds — computers differ in speed.'],
        ['Big-O usually describes the worst case.', true, 'Big-O normally describes the slowest possible run.'],
        ['O(2n) simplifies to O(n).', true, 'We drop constants because we care about growth, not exact counts.'],
        ['O(n² + n) simplifies to O(n).', false, 'The biggest term dominates, so O(n² + n) is O(n²).'],
        ['O(n² + n) simplifies to O(n²).', true, 'Drop smaller terms: the biggest term dominates.'],
        ['A single loop over a list is O(n).', true, 'One loop runs n times.'],
        ['A loop inside a loop over the same list is O(n).', false, 'Nested loops take n × n steps: O(n²).'],
        ['A loop inside a loop over the same list is O(n²).', true, 'Nested loops take n × n steps.'],
        ['Code with no loop that just grabs items[0] is O(1).', true, 'The work is the same for any list size — constant time.'],
        ['Halving the problem at every step gives O(log n).', true, 'Binary search works this way.'],
        ['An O(1) algorithm does the same amount of work for 5 items as for 5 million.', true, 'Constant time does not depend on n.'],
        ['Doubling the input of an O(n) algorithm roughly doubles the steps.', true, 'Linear work grows in direct proportion to n.'],
        ['Doubling the input of an O(n²) algorithm roughly doubles the steps.', false, 'Quadratic work grows four times when n doubles (2 × 2).'],
        ['Doubling the input of an O(n²) algorithm makes about four times the steps.', true, '(2n)² = 4n².'],
        ['An O(n²) algorithm on 100 items takes about 10,000 steps.', true, '100 × 100 = 10,000.'],
        ['An O(n²) algorithm on 100 items takes about 200 steps.', false, 'n² = 100 × 100 = 10,000 steps, not 200.'],
        ['Quadratic time is faster than linear time for big inputs.', false, 'n² grows much faster than n, so quadratic is slower.'],
        ['O(log n) is faster than O(n) for big inputs.', true, 'log n grows far more slowly than n.'],
        ['Binary search on a sorted list of 1,000,000 items takes about 20 steps.', true, 'Halving a million about 20 times gets you to 1.'],
        ['O(n log n) is slower than O(n²) for big inputs.', false, 'n log n grows more slowly than n², so it is faster.'],
        ['Merge sort is O(n log n).', true, 'Splitting in half (log n levels) and merging (n work per level).'],
        ['Searching a list with x in my_list is O(1).', false, 'A list may have to be scanned item by item: O(n).'],
        ['Checking x in my_set is about O(1).', true, 'A set jumps straight to the answer without scanning.'],
        ['O(5) is the same as O(1).', true, 'Constants are dropped; a fixed number of steps is constant time.'],
        ['O(3n²) simplifies to O(n²).', true, 'Drop the constant 3.'],
        ['The n in Big-O stands for the size of the input.', true, 'n is how many items the algorithm has to handle.'],
        ['Two loops one after the other (not nested) are O(n²).', false, 'That is n + n = 2n steps, which is O(n).'],
        ['Two loops one after the other (not nested) are O(n).', true, 'n + n = 2n steps, and constants are dropped.'],
        ['Exponential time, O(2ⁿ), should be avoided whenever possible.', true, 'The work doubles with every extra item — it explodes.'],
        ['A faster computer changes the Big-O of an algorithm.', false, 'Big-O is about how steps grow, not how fast one computer runs them.'],
        ['Adding 1,000 items to an O(1) lookup makes it 1,000 times slower.', false, 'Constant time does not change with n.'],
        ['The formula n * (n + 1) // 2 adds up 1…n in O(1).', true, 'It is a few arithmetic steps with no loop.'],
        ['A loop that adds up 1…n one number at a time is O(n).', true, 'It runs n times.'],
    ];

    // ── Code tasks for Part C ────────────────────────────────────────────
    const TASKS = [
        ['total(items)', 'returns the sum of a list using one loop', ON, [['[1, 2, 3, 4, 5]', 15], ['[4, 4, 4]', 12], ['[10, -2, 7]', 15]],
            `def total(items):\n    s = 0\n    for x in items:\n        s += x\n    return s`],
        ['count_even(items)', 'returns how many numbers in the list are even', ON, [['[2, 5, 8, 9]', 2], ['[1, 3, 5]', 0], ['[6, 6, 7, 10]', 3]],
            `def count_even(items):\n    c = 0\n    for x in items:\n        if x % 2 == 0:\n            c += 1\n    return c`],
        ['biggest(items)', 'returns the largest value using one loop (no max())', ON, [['[3, 9, 2]', 9], ['[7, 1, 7]', 7], ['[-5, -2, -8]', -2]],
            `def biggest(items):\n    best = items[0]\n    for x in items:\n        if x > best:\n            best = x\n    return best`],
        ['has_duplicate(items)', 'uses nested loops and returns True if any value appears twice', ON2, [['[3, 1, 4, 1]', 'True'], ['[1, 2, 3]', 'False'], ['[5, 5]', 'True']],
            `def has_duplicate(items):\n    for i in range(len(items)):\n        for j in range(i + 1, len(items)):\n            if items[i] == items[j]:\n                return True\n    return False`],
        ['has_dup_fast(items)', 'uses a set of seen values to find a duplicate in one loop', ON, [['[1, 2, 3]', 'False'], ['[2, 9, 2]', 'True'], ['[7]', 'False']],
            `def has_dup_fast(items):\n    seen = set()\n    for x in items:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False`],
        ['count_pairs(n)', 'uses a loop inside a loop and returns how many times the inner body runs', ON2, [['5', 25], ['3', 9], ['10', 100]],
            `def count_pairs(n):\n    steps = 0\n    for i in range(n):\n        for j in range(n):\n            steps += 1\n    return steps`],
        ['halvings(n)', 'keeps halving n with n // 2 until it reaches 0 and returns how many halvings it took', OLOG, [['8', 4], ['1', 1], ['100', 7]],
            `def halvings(n):\n    steps = 0\n    while n > 0:\n        n = n // 2\n        steps += 1\n    return steps`],
        ['first_item(items)', 'returns the first item of a list in constant time', O1, [['[9, 8, 7]', 9], ['[4]', 4], ['[0, 1]', 0]],
            `def first_item(items):\n    return items[0]`],
        ['last_item(items)', 'returns the last item of a list in constant time', O1, [['[9, 8, 7]', 7], ['[4]', 4], ['[0, 1]', 1]],
            `def last_item(items):\n    return items[-1]`],
        ['sum_formula(n)', 'returns 1 + 2 + … + n with the formula n * (n + 1) // 2 and no loop', O1, [['1000', 500500], ['4', 10], ['10', 55]],
            `def sum_formula(n):\n    return n * (n + 1) // 2`],
        ['sum_loop(n)', 'adds up 1 + 2 + … + n with a loop', ON, [['4', 10], ['10', 55], ['1', 1]],
            `def sum_loop(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total`],
        ['steps_in_list(items, target)', 'counts how many items it checks before finding target (one loop)', ON, [['[4, 8, 2], 2', 3], ['[4, 8, 2], 4', 1], ['[1, 2, 3, 4], 3', 3]],
            `def steps_in_list(items, target):\n    steps = 0\n    for item in items:\n        steps += 1\n        if item == target:\n            return steps\n    return steps`],
        ['count_steps(n)', 'loops n times counting each turn in a steps variable and returns it', ON, [['10', 10], ['100', 100], ['0', 0]],
            `def count_steps(n):\n    steps = 0\n    for i in range(n):\n        steps += 1\n    return steps`],
        ['shared(a, b)', 'uses nested loops and returns how many values of list a also appear in list b', ON2, [['[1, 2, 3], [2, 3, 4]', 2], ['[1, 2], [3, 4]', 0], ['[5], [5]', 1]],
            `def shared(a, b):\n    c = 0\n    for x in a:\n        for y in b:\n            if x == y:\n                c += 1\n    return c`],
    ];

    HW.register({
        id: 'python/algo-big-o',
        subject: 'Python', icon: '⚡', title: 'Big-O & Complexity',
        page: 'python/algo-big-o.html',
        color: '#e8590c',
        reminder: 'No loop → O(1). One loop → O(n). Nested loops → O(n²). Halving each step → O(log n). Drop constants and smaller terms.',
        practice: [
            {
                id: 'name-of', name: 'Names and notation', level: 1,
                directions: 'Match the Big-O notation, its name and its example from the lesson.',
                gen(rng) {
                    const o = rng.pick(ALL), kind = rng.int(0, 3);
                    if (kind === 0) return { q: `What is the name for ${C(o)} time?`, topic: o, ans: HW.mc(rng, HW.cap(NAME[o]), others(o, 3, rng).map(x => HW.cap(NAME[x])), { inline: true }), sol: `${o} is ${NAME[o]} time — ${EXAMPLE[o]}.` };
                    if (kind === 1) return { q: `Which Big-O is called <b>${NAME[o]}</b> time?`, topic: o, ans: bigO(rng, o), sol: `${HW.cap(NAME[o])} time is ${o} — ${EXAMPLE[o]}.` };
                    if (kind === 2) return { q: `Which Big-O describes <b>${EXAMPLE[o]}</b>?`, topic: o, ans: bigO(rng, o), sol: `${HW.cap(EXAMPLE[o])} is the lesson's example of ${o} (${NAME[o]}) time.` };
                    const t = rng.bool(0.3), n = t ? NAME[o] : NAME[rng.pick(ALL.filter(x => x !== o))];
                    return { q: `True or false: ${C(o)} is called <b>${n}</b> time.`, topic: o, ans: HW.tf(t), sol: t ? `Yes — ${o} is ${NAME[o]} time.` : `No — ${o} is ${NAME[o]} time; ${n} time is ${ALL.find(x => NAME[x] === n)}.` };
                },
            },
            {
                id: 'faster', name: 'Which is faster?', level: 1,
                directions: 'For a very large input, which complexity means less work?',
                gen(rng) {
                    if (rng.bool()) {
                        const [a, b] = rng.sample(ALL, 2);
                        const best = ALL.indexOf(a) < ALL.indexOf(b) ? a : b;
                        return { q: `Which is faster for large n: ${C(a)} or ${C(b)}?`, topic: a + b, ans: HW.choice2(best, [a, b]), sol: `${best} grows more slowly, so it does less work as n gets big.` };
                    }
                    const three = rng.sample(ALL, 3);
                    const slow = rng.bool();
                    const pick = three.slice().sort((x, y) => ALL.indexOf(x) - ALL.indexOf(y))[slow ? 2 : 0];
                    return { q: `Of ${three.map(C).join(', ')} — which is the <b>${slow ? 'slowest' : 'fastest'}</b> for large n?`, topic: three.join(''), ans: HW.mc(rng, pick, three.filter(x => x !== pick), { inline: true }), sol: `From fastest to slowest: ${three.slice().sort((x, y) => ALL.indexOf(x) - ALL.indexOf(y)).join(' < ')}.` };
                },
            },
            {
                id: 'rules', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(RULES, ([s, t, why]) => ({ q: s, topic: s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'steps', name: 'Predict the steps', level: 2,
                directions: 'Use the growth rule to predict the work. Write a number.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const n = rng.pick([5, 10, 20, 50, 100]), f = rng.pick([2, 3, 4, 10]);
                    if (kind === 0) {
                        const m = rng.pick([1, 2, 3]);
                        return { q: `An ${C(ON)} algorithm takes ${(m * n).toLocaleString('en-US')} steps on ${n} items. About how many steps does it take on ${(n * f).toLocaleString('en-US')} items?`, topic: `s${n}${f}`, ans: num(m * n * f), sol: `Linear work grows in proportion: ${f} times the items means ${f} times the steps.` };
                    }
                    if (kind === 1) {
                        return { q: `An ${C(ON2)} algorithm takes ${(n * n).toLocaleString('en-US')} steps on ${n} items. About how many steps does it take on ${(n * f).toLocaleString('en-US')} items?`, topic: `q${n}${f}`, ans: num(n * n * f * f), sol: `Quadratic work grows with n²: ${f} times the items means ${f} × ${f} = ${f * f} times the steps.` };
                    }
                    if (kind === 2) {
                        const c = rng.int(2, 9);
                        return { q: `An ${C(O1)} algorithm takes ${c} steps on ${n} items. How many steps does it take on ${(n * f).toLocaleString('en-US')} items?`, topic: `c${c}`, ans: num(c), sol: 'Constant time: the work does not change with the input size.' };
                    }
                    const big = rng.pick([[1000, 10, 1000000, 20], [1000, 10, 8000, 13], [1024, 11, 2048, 12], [16, 5, 32, 6], [1000000, 20, 2000000, 21]]);
                    return { q: `An ${C(OLOG)} algorithm takes about ${big[1]} steps on ${big[0].toLocaleString('en-US')} items. About how many steps does it take on ${big[2].toLocaleString('en-US')} items?`, topic: `l${big[2]}`, ans: HW.mc(rng, String(big[3]), [big[1] * (big[2] / big[0]), Math.round(big[2] / 2), big[1] * 100].map(x => x.toLocaleString('en-US')), { inline: true }), sol: `Logarithmic: each doubling of the input adds only about one more step.` };
                },
            },
            {
                id: 'classify', name: 'What is the Big-O of this code?', level: 2,
                directions: 'Read the code and choose its Big-O (n is the size of the input).',
                gen(rng) {
                    const { o, src, why } = snippet(rng);
                    return { q: CODE(src), topic: src.split('\n')[0], ans: bigO(rng, o), sol: why };
                },
            },
            {
                id: 'simplify', name: 'Simplify the Big-O', level: 2,
                directions: 'Drop constants and smaller terms. Which simplified Big-O is left?',
                gen(rng) {
                    const k = rng.int(2, 9), c = rng.pick([5, 10, 20, 50, 100]);
                    const [expr, o, why] = rng.pick([
                        [`O(${k}n)`, ON, 'Drop the constant: O(kn) is O(n).'],
                        [`O(n² + ${k}n)`, ON2, 'The n² term dominates, so the smaller n term is dropped.'],
                        [`O(${k}n + ${c})`, ON, 'Drop the constant ' + k + ' and the fixed ' + c + ' steps.'],
                        [`O(${c})`, O1, 'A fixed number of steps is constant time, O(1).'],
                        [`O(n + ${c})`, ON, 'The fixed ' + c + ' steps do not matter as n grows.'],
                        [`O(${k}n²)`, ON2, 'Drop the constant ' + k + '.'],
                        [`O(n² + n + ${c})`, ON2, 'Keep only the biggest term, n².'],
                        [`O(n log n + n)`, ONLOG, 'n log n grows faster than n, so n is dropped.'],
                        [`O(n + log n)`, ON, 'n grows faster than log n, so log n is dropped.'],
                        [`O(2ⁿ + n²)`, O2N, '2ⁿ grows far faster than n², so n² is dropped.'],
                        [`O(${k} log n)`, OLOG, 'Drop the constant ' + k + '.'],
                        [`O(${k}n² + ${c}n)`, ON2, 'Drop constants and keep the biggest term, n².'],
                    ]);
                    return { q: `Simplify ${C(expr)}.`, topic: expr.replace(/\d+/g, ''), ans: bigO(rng, o, 4), sol: why };
                },
            },
            {
                id: 'count-steps', name: 'Count the steps', level: 2,
                directions: 'What number does this program print?',
                gen(rng) {
                    const n = rng.int(3, 12), m = rng.int(2, 9);
                    const kind = rng.int(0, 6);
                    let src, v, why;
                    if (kind === 0) { src = `steps = 0\nfor i in range(${n}):\n    steps += 1\nprint(steps)`; v = n; why = `One loop that runs ${n} times — O(n).`; }
                    else if (kind === 1) { src = `steps = 0\nfor i in range(${n}):\n    for j in range(${m}):\n        steps += 1\nprint(steps)`; v = n * m; why = `The inner loop runs ${m} times for each of the ${n} outer turns: ${n} × ${m}.`; }
                    else if (kind === 2) { src = `steps = 0\nfor i in range(${n}):\n    for j in range(${n}):\n        steps += 1\nprint(steps)`; v = n * n; why = `Nested loops: ${n} × ${n} = ${n * n} steps — O(n²).`; }
                    else if (kind === 3) { src = `steps = 0\nfor i in range(${n}):\n    for j in range(i + 1, ${n}):\n        steps += 1\nprint(steps)`; v = n * (n - 1) / 2; why = `The inner loop runs ${n - 1}, ${n - 2}, … 1, 0 times: ${n} × ${n - 1} / 2 = ${v}. Still O(n²).`; }
                    else if (kind === 4) { const N = rng.pick([1, 5, 8, 10, 16, 20, 31, 64, 100, 128, 1000, 1024]); let x = N, s = 0; while (x > 0) { x = Math.floor(x / 2); s++; } src = `n = ${N}\nsteps = 0\nwhile n > 0:\n    n = n // 2\n    steps += 1\nprint(steps)`; v = s; why = `${N} is halved ${s} times before it reaches 0 — O(log n).`; }
                    else if (kind === 5) { src = `steps = 0\nfor i in range(${n}):\n    steps += 1\nfor j in range(${m}):\n    steps += 1\nprint(steps)`; v = n + m; why = `Two loops one after the other: ${n} + ${m} = ${n + m}. That is O(n), not O(n²).`; }
                    else { const a = rng.int(1, 5), b = a + rng.int(2, 9); src = `steps = 0\nfor i in range(${a}, ${b}):\n    steps += 1\nprint(steps)`; v = b - a; why = `range(${a}, ${b}) gives ${b} − ${a} = ${b - a} numbers.`; }
                    return { q: CODE(src), topic: 'k' + kind, ans: num(v), sol: why, py: src, expect: String(v) };
                },
            },
            {
                id: 'cost', name: 'How much does it cost?', level: 1,
                directions: 'Choose the Big-O of the operation, or decide true or false.',
                gen(rng) {
                    const FACTS = [
                        ['getting items[0] from a list', O1], ['checking x in my_list for a list of n items', ON], ['checking x in my_set for a set of n items', O1],
                        ['binary search on a sorted list', OLOG], ['adding up a list with one loop', ON], ['checking every pair of items in a list', ON2],
                        ['merge sort', ONLOG], ["Python's built-in sorted()", ONLOG], ['halving n again and again until it reaches 0', OLOG],
                        ['the formula n * (n + 1) // 2', O1], ['printing every item of a list', ON], ['a multiplication table of n × n', ON2],
                        ['reading items[-1]', O1], ['finding the largest value of an unsorted list', ON],
                    ];
                    const [what, o] = rng.pick(FACTS);
                    if (rng.bool(0.55)) return { q: `What is the Big-O of <b>${what}</b>?`, topic: what, ans: bigO(rng, o), sol: `${HW.cap(what)} is ${o} (${NAME[o]} time).` };
                    const t = rng.bool(0.4), claim = t ? o : rng.pick(ALL.filter(x => x !== o));
                    return { q: `True or false: ${what} is ${C(claim)}.`, topic: what, ans: HW.tf(t), sol: t ? `Yes — it is ${o}.` : `No — it is ${o} (${NAME[o]} time), not ${claim}.` };
                },
            },
            {
                id: 'rank', name: 'Order the complexities', level: 3,
                directions: 'Write the four complexities in order from fastest to slowest (least work first).',
                gen(rng) {
                    const four = rng.sample(ALL, 4);
                    const sorted = four.slice().sort((x, y) => ALL.indexOf(x) - ALL.indexOf(y));
                    return { q: four.map(C).join(' &nbsp; '), topic: sorted.join(''), ans: HW.seq(sorted), sol: `Fastest to slowest overall: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).` };
                },
            },
            {
                id: 'explain', name: 'Explain the growth', level: 3,
                directions: 'Answer in one or two full sentences, with a number where one is asked for.',
                gen(rng) {
                    const n = rng.pick([10, 20, 50, 100]), f = rng.pick([2, 3, 5, 10]);
                    const kind = rng.int(0, 4);
                    if (kind === 0) return { q: `A program is ${C(ON2)}. It takes ${(n * n).toLocaleString('en-US')} steps on ${n} items. Predict the steps for ${n * f} items and explain why.`, topic: `e${n}${f}`,
                        ans: HW.open(`About ${(n * n * f * f).toLocaleString('en-US')} steps. With ${f} times the items, nested loops do ${f} × ${f} = ${f * f} times the work because the steps grow like n².`, ['Gives the number ' + (n * n * f * f).toLocaleString('en-US'), 'Explains that n² work grows by f × f'], { lines: 3 }) };
                    if (kind === 1) return { q: `A program is ${C(ON)}. It takes ${n} steps on ${n} items. Predict the steps for ${n * f} items and explain why.`, topic: `e${n}${f}`,
                        ans: HW.open(`About ${n * f} steps. Linear work grows in direct proportion to the input: ${f} times the items means ${f} times the steps.`, ['Gives the number ' + n * f, 'Says linear work grows in proportion to n'], { lines: 3 }) };
                    if (kind === 2) return { q: `A friend says O(${f}n) and O(n) are different speeds. Are they? Explain in one sentence.`, topic: `const${f}`,
                        ans: HW.open(`No — O(${f}n) simplifies to O(n) because Big-O drops constants; both grow in proportion to n.`, ['Says they are the same Big-O', 'Mentions dropping constants'], { lines: 3 }) };
                    if (kind === 3) return { q: `Why does O(n² + ${f}n) simplify to O(n²)? Use n = ${n * 10} to show the two terms in your answer.`, topic: `drop${n}`,
                        ans: HW.open(`For n = ${n * 10}, n² is ${(n * 10 * n * 10).toLocaleString('en-US')} but ${f}n is only ${(f * n * 10).toLocaleString('en-US')}; the n² term dominates, so the smaller term is dropped.`, ['Compares the two terms with numbers', 'Says the biggest term dominates'], { lines: 3 }) };
                    return { q: `Searching a list of ${(n * 1000).toLocaleString('en-US')} sorted numbers: linear search may need ${(n * 1000).toLocaleString('en-US')} steps. Explain why binary search needs only about ${Math.ceil(Math.log2(n * 1000))} and name its Big-O.`, topic: `bs${n}`,
                        ans: HW.open(`Binary search throws away half the list every step, so it halves ${(n * 1000).toLocaleString('en-US')} down to 1 in about ${Math.ceil(Math.log2(n * 1000))} steps — that is O(log n).`, ['Mentions halving the list each step', 'Names O(log n)'], { lines: 3 }) };
                },
            },
            {
                id: 'write', name: 'Write the function', level: 3,
                directions: 'Write the Python function in the box. Then write its Big-O under the box.',
                gen(rng) {
                    const [sig, does, o, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    return { q: `Write ${C(sig)} that ${does}. ${C(`${fn}(${arg})`)} should return ${C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol) + ` Big-O: ${o}.`, [`${fn}(${arg}) returns ${res}`, `Big-O stated as ${o}`, o === ON2 ? 'Uses a loop inside a loop' : o === O1 ? 'Has no loop' : o === OLOG ? 'Halves n each turn' : 'Uses exactly one loop'], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['name-of', 5], ['faster', 4], ['rules', 3], ['cost', 4], ['steps', 5], ['classify', 8], ['simplify', 5], ['count-steps', 6], ['rank', 3], ['explain', 3], ['write', 4]],
    });
})();
