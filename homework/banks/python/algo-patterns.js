/* Homework: Problem-Solving Patterns — python/algo-patterns.html
   Two pointers, sliding window, hash for speed, prefix sums, fast and slow pointers:
   naming the pattern, tracing each one, turning O(n²) into O(n), and writing the functions. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyList = a => '[' + a.join(', ') + ']';
    const PATTERNS = ['Two pointers', 'Sliding window', 'Hash for speed', 'Prefix sums', 'Fast and slow pointers'];
    const PAL_SRC = 'def is_palindrome(s):\n    left, right = 0, len(s) - 1\n    while left < right:\n        if s[left] != s[right]:\n            return False\n        left += 1\n        right -= 1\n    return True';
    const WIN_SRC = 'def max_sum(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]\n        best = max(best, window)\n    return best';
    const REP_SRC = 'def first_repeat(nums):\n    seen = set()\n    for n in nums:\n        if n in seen:\n            return n\n        seen.add(n)\n    return None';
    const PAIR_SRC = (nums, target) => `numbers = ${pyList(nums)}\ntarget = ${target}\nleft, right = 0, len(numbers) - 1\nwhile left < right:\n    total = numbers[left] + numbers[right]\n    if total == target:\n        print(numbers[left], numbers[right])\n        break\n    elif total < target:\n        left += 1\n    else:\n        right -= 1`;
    const PREFIX_SRC = nums => `numbers = ${pyList(nums)}\nprefix = [0]\nfor n in numbers:\n    prefix.append(prefix[-1] + n)`;
    const RUN_SRC = text => `text = "${text}"\nlast_seen = {}\nstart = 0\nbest = 0\nfor i, ch in enumerate(text):\n    if ch in last_seen and last_seen[ch] >= start:\n        start = last_seen[ch] + 1\n    last_seen[ch] = i\n    best = max(best, i - start + 1)\nprint(best)`;
    const PALS = ['racecar', 'level', 'noon', 'kayak', 'refer', 'civic', 'deed', 'stats', 'madam', 'rotor'];
    const NONPALS = ['hello', 'python', 'apple', 'robot', 'lever', 'stack', 'moon', 'radar2', 'leveled', 'racecars'];

    function palTrace(s) { let l = 0, r = s.length - 1, comps = 0; while (l < r) { comps++; if (s[l] !== s[r]) return { ok: false, comps, l, r }; l++; r--; } return { ok: true, comps, l, r }; }
    function pairTrace(nums, target) { let l = 0, r = nums.length - 1, turns = 0; const moves = []; while (l < r) { turns++; const t = nums[l] + nums[r]; if (t === target) return { found: [nums[l], nums[r]], turns, moves }; if (t < target) { moves.push('left'); l++; } else { moves.push('right'); r--; } } return { found: null, turns, moves }; }
    function windows(nums, k) { const out = []; let w = nums.slice(0, k).reduce((s, x) => s + x, 0); out.push(w); for (let i = k; i < nums.length; i++) { w += nums[i] - nums[i - k]; out.push(w); } return out; }
    function longestRun(text) { const last = {}; let start = 0, best = 0, bestStart = 0; for (let i = 0; i < text.length; i++) { const ch = text[i]; if (ch in last && last[ch] >= start) start = last[ch] + 1; last[ch] = i; if (i - start + 1 > best) { best = i - start + 1; bestStart = start; } } return { best, sub: text.slice(bestStart, bestStart + best) }; }
    function sortedNums(rng, n = rng.int(5, 7)) { return rng.sample(Array.from({ length: 20 }, (_, i) => i + 1), n).sort((a, b) => a - b); }
    function randomText(rng) { const alpha = rng.pick(['abc', 'abcd', 'pwke', 'xyz', 'abcde']); return Array.from({ length: rng.int(5, 8) }, () => rng.pick(alpha.split(''))).join(''); }

    const SCENARIOS = [
        ['Check whether a word reads the same backwards by comparing letters from both ends.', 'Two pointers'],
        ['In a sorted list, find two numbers that add up to a target, moving one index from each end.', 'Two pointers'],
        ['Find the biggest sum of any 3 neighbouring numbers without re-adding them every time.', 'Sliding window'],
        ['Find the highest average of any k days in a row of temperatures.', 'Sliding window'],
        ['Find the longest stretch of a string with no repeated letter.', 'Sliding window'],
        ['Find the first number that appears twice in a list, in one pass.', 'Hash for speed'],
        ['Check whether two lists contain the same numbers the same number of times.', 'Hash for speed'],
        ['Answer many questions of the form "what is the sum from index i to j?" instantly.', 'Prefix sums'],
        ['Build a running-total list so range sums take one subtraction.', 'Prefix sums'],
        ['Find the middle item by moving one index 1 step and another 2 steps.', 'Fast and slow pointers'],
        ['Detect whether a linked list loops back on itself.', 'Fast and slow pointers'],
        ['Reverse a list in place by swapping items from the two ends inward.', 'Two pointers'],
        ['Count how often each word appears, then compare two texts.', 'Hash for speed'],
        ['Check "have I seen this before?" for every item of a list in O(1).', 'Hash for speed'],
        ['Keep a running total of the last k items as you move along a list.', 'Sliding window'],
        ['Precompute totals once so that sum(nums[i:j]) never has to be recomputed.', 'Prefix sums'],
        ['Walk a list with two indexes that meet in the middle.', 'Two pointers'],
        ['Find the middle of a chain of nodes in one pass without counting first.', 'Fast and slow pointers'],
        ['Merge two sorted lists into one by walking both with an index each.', 'Two pointers'],
        ['Find the best 7-day stretch of sales without re-adding the 7 numbers every time.', 'Sliding window'],
        ['Check whether a list has any duplicates in one pass.', 'Hash for speed'],
        ['Find the first letter of a word that appears only once, using counts.', 'Hash for speed'],
        ['Given daily rainfall, answer "how much rain fell from day a to day b?" for hundreds of pairs.', 'Prefix sums'],
        ['Compare a[0] with a[-1], then a[1] with a[-2], and so on.', 'Two pointers'],
        ['Find the smallest sum of any 4 neighbouring numbers.', 'Sliding window'],
        ['Decide if two words are anagrams by counting their letters.', 'Hash for speed'],
        ['Check whether a linked list has a cycle by racing two pointers.', 'Fast and slow pointers'],
        ['Jump the start of a window forward when a letter you already have inside it appears again.', 'Sliding window'],
    ];
    const SNIPPETS = [
        ['left, right = 0, len(s) - 1\nwhile left < right:\n    if s[left] != s[right]:\n        return False\n    left += 1\n    right -= 1', 'Two pointers'],
        ['window = sum(nums[:k])\nfor i in range(k, len(nums)):\n    window += nums[i] - nums[i - k]', 'Sliding window'],
        ['seen = set()\nfor n in nums:\n    if n in seen:\n        return n\n    seen.add(n)', 'Hash for speed'],
        ['prefix = [0]\nfor n in numbers:\n    prefix.append(prefix[-1] + n)', 'Prefix sums'],
        ['slow = 0\nfast = 0\nwhile fast + 1 < len(items):\n    slow += 1\n    fast += 2', 'Fast and slow pointers'],
        ['counts = {}\nfor item in items:\n    counts[item] = counts.get(item, 0) + 1', 'Hash for speed'],
        ['total = numbers[left] + numbers[right]\nif total < target:\n    left += 1\nelse:\n    right -= 1', 'Two pointers'],
        ['if ch in last_seen and last_seen[ch] >= start:\n    start = last_seen[ch] + 1', 'Sliding window'],
        ['items[left], items[right] = items[right], items[left]\nleft += 1\nright -= 1', 'Two pointers'],
        ['if n in seen:\n    return True\nseen.add(n)', 'Hash for speed'],
        ['return prefix[j + 1] - prefix[i]', 'Prefix sums'],
        ['if slow is fast:\n    return True', 'Fast and slow pointers'],
    ];

    const CONCEPTS = [
        ['Most coding problems can be solved with a handful of patterns.', true, 'Learn the pattern and you can solve a whole family of problems.'],
        ['Two pointers means using two indexes that move toward each other or in the same direction.', true, 'Great for sorted lists and reversing.'],
        ['Two pointers can turn many O(n²) "check every pair" problems into O(n).', true, 'Each pointer moves at most n times.'],
        ['A sliding window recomputes the whole sum from scratch at every step.', false, 'It updates a running total: add the new item, remove the one that left.'],
        ['A sliding window adds the item that enters and subtracts the item that leaves.', true, 'window += nums[i] - nums[i - k].'],
        ['Checking "have I seen this before?" with a set is O(1).', true, 'That is the hash-for-speed pattern.'],
        ['Checking "have I seen this before?" with a list is O(n) each time.', true, 'A list scan may look at every item.'],
        ['first_repeat([5, 1, 4, 4, 2, 1]) returns 4.', true, '4 is the first number seen a second time.'],
        ['first_repeat([5, 1, 4, 4, 2, 1]) returns 1.', false, '1 repeats too, but 4 repeats first.'],
        ['max_sum([1, 4, 2, 10, 2], 2) is 12.', true, '10 + 2 is the best pair of neighbours.'],
        ['is_palindrome("racecar") returns True.', true, 'It reads the same from both ends.'],
        ['In the two-pointer palindrome check, the loop runs while left < right.', true, 'When the pointers meet or cross, every pair has matched.'],
        ['In the pair-sum trick on a sorted list, if the total is too small you move the right pointer left.', false, 'Too small → move left pointer right (to a bigger number).'],
        ['In the pair-sum trick on a sorted list, if the total is too big you move the right pointer left.', true, 'That makes the total smaller.'],
        ['The pair-sum two-pointer trick needs the list to be sorted.', true, 'Otherwise moving a pointer does not predictably change the total.'],
        ['A prefix-sum list has one more item than the original list.', true, 'It starts with 0.'],
        ['With prefix sums, the sum from index i to j (inclusive) is prefix[j + 1] - prefix[i].', true, 'One subtraction instead of a loop.'],
        ['Building the prefix list is O(n), and every range sum after that is O(1).', true, 'Pay once, then answer instantly.'],
        ['The fast pointer moves two steps for every one step of the slow pointer.', true, 'When fast reaches the end, slow is in the middle.'],
        ['The fast/slow trick finds the middle of [10, 20, 30, 40, 50] → 30.', true, 'slow ends at index 2.'],
        ['The longest run of different letters in "abcabcbb" is 3.', true, '"abc" is the longest stretch with no repeat.'],
        ['The sliding-window longest-run solution remembers where each letter was last seen in a dict.', true, 'That lets it jump the start of the window forward.'],
        ['Comparing two lists with count dictionaries is faster than nested loops.', true, 'O(n) instead of O(n²).'],
        ['Hash for speed means using a set or dict to make lookups O(1).', true, 'It replaces slow scans.'],
        ['Patterns are a replacement for understanding the problem.', false, 'You still need to understand the problem — patterns are tools.'],
        ['The two pointers in is_palindrome start at the two ends of the string.', true, 'left = 0, right = len(s) - 1.'],
        ['A window of size k over n items has n - k + 1 positions.', true, 'The first window plus one slide for each remaining item.'],
        ['Sliding window problems usually mention "neighbouring", "in a row" or "consecutive".', true, 'That is the clue to reach for a window.'],
        ['A pattern that uses a set to detect repeats needs O(n) extra memory.', true, 'The set may hold every item — a small price for O(1) lookups.'],
        ['Fast and slow pointers are useful for finding the middle of a linked list in one pass.', true, 'No need to count the nodes first.'],
    ];

    const TASKS = [
        ['is_palindrome(s)', 'uses two pointers moving inward and returns True if s reads the same backwards', [['"racecar"', 'True'], ['"hello"', 'False'], ['"noon"', 'True']], PAL_SRC],
        ['max_sum(nums, k)', 'returns the biggest sum of any k neighbouring numbers using a sliding window', [['[1, 4, 2, 10, 2], 2', 12], ['[1, 9, 2, 8], 3', 19], ['[5, 5, 5], 1', 5]], WIN_SRC],
        ['first_repeat(nums)', 'returns the first number that appears twice, using a set, or None', [['[5, 1, 4, 4, 2, 1]', 4], ['[1, 2, 3]', 'None'], ['[7, 7]', 7]], REP_SRC],
        ['pair_sum(numbers, target)', 'uses one pointer at each end of a sorted list and returns the two numbers adding up to target as a tuple, or None', [['[1, 3, 5, 8, 11], 14', '(3, 11)'], ['[1, 2, 3], 10', 'None'], ['[2, 4, 6], 8', '(2, 6)']], 'def pair_sum(numbers, target):\n    left, right = 0, len(numbers) - 1\n    while left < right:\n        total = numbers[left] + numbers[right]\n        if total == target:\n            return (numbers[left], numbers[right])\n        elif total < target:\n            left += 1\n        else:\n            right -= 1\n    return None'],
        ['prefix_sums(numbers)', 'returns the running-total list starting with 0', [['[2, 4, 6, 8]', '[0, 2, 6, 12, 20]'], ['[5]', '[0, 5]'], ['[]', '[0]']], 'def prefix_sums(numbers):\n    prefix = [0]\n    for n in numbers:\n        prefix.append(prefix[-1] + n)\n    return prefix'],
        ['range_sum(prefix, i, j)', 'returns the sum of the original items from index i to j inclusive, using a prefix list', [['[0, 2, 6, 12, 20], 1, 3', 18], ['[0, 2, 6, 12, 20], 0, 0', 2], ['[0, 2, 6, 12, 20], 0, 3', 20]], 'def range_sum(prefix, i, j):\n    return prefix[j + 1] - prefix[i]'],
        ['same_contents(a, b)', 'returns True if the two lists hold the same numbers the same number of times, using count dictionaries', [['[1, 2, 3, 2], [2, 1, 2, 3]', 'True'], ['[1, 2, 3, 2], [1, 2, 3, 3]', 'False'], ['[], []', 'True']], 'def counts(items):\n    result = {}\n    for item in items:\n        result[item] = result.get(item, 0) + 1\n    return result\n\ndef same_contents(a, b):\n    return counts(a) == counts(b)'],
        ['middle(items)', 'returns the middle item using a slow index (1 step) and a fast index (2 steps)', [['[10, 20, 30, 40, 50]', 30], ['[1, 2, 3]', 2], ['[7]', 7]], 'def middle(items):\n    slow = 0\n    fast = 0\n    while fast < len(items) and fast + 1 < len(items):\n        slow += 1\n        fast += 2\n    return items[slow]'],
        ['longest_run(text)', 'returns the length of the longest stretch with no repeated letter (sliding window with a last-seen dict)', [['"abcabcbb"', 3], ['"aaaa"', 1], ['"abcd"', 4]], 'def longest_run(text):\n    last_seen = {}\n    start = 0\n    best = 0\n    for i, ch in enumerate(text):\n        if ch in last_seen and last_seen[ch] >= start:\n            start = last_seen[ch] + 1\n        last_seen[ch] = i\n        best = max(best, i - start + 1)\n    return best'],
        ['reverse_in_place(items)', 'reverses the list using two pointers that swap items from the ends inward, and returns it', [['[1, 2, 3, 4]', '[4, 3, 2, 1]'], ['[1]', '[1]'], ['[5, 6, 7]', '[7, 6, 5]']], 'def reverse_in_place(items):\n    left, right = 0, len(items) - 1\n    while left < right:\n        items[left], items[right] = items[right], items[left]\n        left += 1\n        right -= 1\n    return items'],
        ['best_average(numbers, k)', 'returns the highest average of any k neighbouring numbers, rounded to 2 decimals, using a sliding window', [['[1, 9, 2, 8, 3, 7], 3', 6.33], ['[4, 4, 4], 2', 4.0], ['[1, 2, 3, 4], 2', 3.5]], 'def best_average(numbers, k):\n    window = sum(numbers[:k])\n    best = window\n    for i in range(k, len(numbers)):\n        window += numbers[i] - numbers[i - k]\n        if window > best:\n            best = window\n    return round(best / k, 2)'],
        ['has_pair(nums, target)', 'returns True if two numbers in the (unsorted) list add up to target, using a set in one pass', [['[2, 7, 11], 9', 'True'], ['[2, 7, 11], 20', 'False'], ['[3, 3], 6', 'True']], 'def has_pair(nums, target):\n    seen = set()\n    for n in nums:\n        if target - n in seen:\n            return True\n        seen.add(n)\n    return False'],
    ];

    HW.register({
        id: 'python/algo-patterns',
        subject: 'Python', icon: '🏆', title: 'Problem-Solving Patterns',
        page: 'python/algo-patterns.html',
        color: '#862e9c',
        reminder: 'Two pointers: indexes from both ends. Sliding window: add what enters, subtract what leaves. Hash for speed: a set or dict makes "seen before?" O(1).',
        practice: [
            {
                id: 'name', name: 'Name the pattern', level: 1,
                directions: 'Which pattern is this?',
                gen(rng) {
                    if (rng.bool(0.65)) { const [sc, p] = rng.pick(SCENARIOS); return { q: sc, topic: sc.slice(0, 24), ans: HW.mc(rng, p, rng.sample(PATTERNS.filter(x => x !== p), 3), { inline: true }), sol: `That is the ${p.toLowerCase()} pattern.` }; }
                    const [src, p] = rng.pick(SNIPPETS);
                    return { q: CODE(src), topic: src.slice(0, 24), ans: HW.mc(rng, p, rng.sample(PATTERNS.filter(x => x !== p), 3), { inline: true }), sol: `That code is the heart of the ${p.toLowerCase()} pattern.` };
                },
            },
            {
                id: 'concepts', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(CONCEPTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'first-step', name: 'The first step', level: 1,
                directions: 'Take just the first step of the pattern.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    if (kind === 0) { const w = rng.pick([...PALS, ...NONPALS]); return { q: `${C(`is_palindrome("${w}")`)}: which two letters does the loop compare <b>first</b>? Write them in order (left, right).`, topic: 'fs' + w, ans: HW.seq([w[0], w[w.length - 1]]), sol: `left = 0 and right = ${w.length - 1}: "${w[0]}" and "${w[w.length - 1]}".` }; }
                    if (kind === 1) { const w = rng.pick(PALS); return { q: `${C(`is_palindrome("${w}")`)}: after one turn of the loop, what are ${C('left')} and ${C('right')}?`, topic: 'fs' + w, ans: HW.seq(['1', String(w.length - 2)]), sol: `They start at 0 and ${w.length - 1} and move inward by one each: 1 and ${w.length - 2}.`, py: `s = "${w}"\nleft, right = 0, len(s) - 1\nleft += 1\nright -= 1\nprint(left)\nprint(right)`, expect: `1\n${w.length - 2}` }; }
                    const nums = sortedNums(rng); const target = rng.int(nums[0] + nums[1], nums[nums.length - 1] + nums[nums.length - 2]);
                    const first = nums[0] + nums[nums.length - 1];
                    if (kind === 2) return { q: `Pair sum with two pointers on ${C(pyList(nums))}, target ${target}. What is the <b>first</b> total the loop computes?`, topic: 'ps' + nums.join(''), ans: num(first), sol: `numbers[0] + numbers[${nums.length - 1}] = ${nums[0]} + ${nums[nums.length - 1]} = ${first}.`, py: `numbers = ${pyList(nums)}\nprint(numbers[0] + numbers[-1])`, expect: String(first) };
                    if (first === target) return this.gen(rng);
                    return { q: `Pair sum with two pointers on ${C(pyList(nums))}, target ${target}. The first total is ${first}. Which pointer moves next?`, topic: 'ps' + nums.join(''), ans: HW.choice2(first < target ? 'left moves right (left += 1)' : 'right moves left (right -= 1)', ['left moves right (left += 1)', 'right moves left (right -= 1)']), sol: first < target ? `${first} is too small, so we need a bigger number: left += 1.` : `${first} is too big, so we need a smaller number: right -= 1.` };
                },
            },
            {
                id: 'palindrome', name: 'Two pointers: palindrome', level: 2,
                directions: 'Use the lesson\'s is_palindrome with two pointers.',
                gen(rng) {
                    const w = rng.pick([...PALS, ...NONPALS]);
                    const tr = palTrace(w);
                    const kind = rng.int(0, 1);
                    const T = 'pal' + w;
                    if (kind === 0) return { q: `What does ${C(`is_palindrome("${w}")`)} return?`, topic: T, ans: HW.tf(tr.ok), sol: tr.ok ? `Every pair matches as the pointers move inward.` : `"${w[tr.l]}" (index ${tr.l}) and "${w[tr.r]}" (index ${tr.r}) differ, so it returns False.`, py: `${PAL_SRC}\nprint(is_palindrome("${w}"))`, expect: tr.ok ? 'True' : 'False' };
                    return { q: `How many letter comparisons (${C('s[left] != s[right]')}) does ${C(`is_palindrome("${w}")`)} make before it returns?`, topic: T, ans: num(tr.comps), sol: tr.ok ? `The pointers meet after ${tr.comps} comparisons (half the ${w.length} letters).` : `It stops at the first mismatch, after ${tr.comps} comparison${tr.comps === 1 ? '' : 's'}.`, py: `${PAL_SRC.replace('        if s[left] != s[right]:', '        global comps\n        comps += 1\n        if s[left] != s[right]:')}\ncomps = 0\nis_palindrome("${w}")\nprint(comps)`, expect: String(tr.comps) };
                },
            },
            {
                id: 'window', name: 'Sliding window', level: 2,
                directions: 'Use the lesson\'s max_sum(nums, k): start with the first k items, then slide one step at a time.',
                gen(rng) {
                    const nums = Array.from({ length: rng.int(5, 7) }, () => rng.int(1, 10)), k = rng.int(2, 3);
                    const ws = windows(nums, k);
                    const best = Math.max(...ws);
                    const kind = rng.int(0, 3);
                    const T = 'w' + nums.join('') + k;
                    const call = `max_sum(${pyList(nums)}, ${k})`;
                    if (kind === 0) return { q: `What does ${C(call)} return?`, topic: T, ans: num(best), sol: `Window sums: ${ws.join(', ')}; the biggest is ${best}.`, py: `${WIN_SRC}\nprint(${call})`, expect: String(best) };
                    if (kind === 1) return { q: `In ${C(call)}, write every value ${C('window')} takes, in order.`, topic: T, ans: HW.seq(ws.map(String)), sol: `Start with ${nums.slice(0, k).join(' + ')} = ${ws[0]}; each slide adds the new item and subtracts the one that left.`, py: `${WIN_SRC.replace('    best = window\n', '    best = window\n    print(window)\n').replace('        best = max(best, window)', '        print(window)\n        best = max(best, window)')}\n${call}`, expect: ws.join('\n') };
                    if (kind === 2) return { q: `In ${C(call)}, the first window is ${nums.slice(0, k).join(' + ')} = ${ws[0]}. On the first slide (i = ${k}), which number is added and which is removed?`, topic: T, ans: HW.seq([String(nums[k]), String(nums[0])]), sol: `window += nums[${k}] - nums[0]: add ${nums[k]}, remove ${nums[0]} → ${ws[1]}.` };
                    return { q: `In ${C(call)}, how many times does the loop body (the slide) run?`, topic: T, ans: num(nums.length - k), sol: `range(${k}, ${nums.length}) has ${nums.length - k} values — one slide for each item after the first window.`, py: `nums = ${pyList(nums)}\nk = ${k}\nprint(len(range(k, len(nums))))`, expect: String(nums.length - k) };
                },
            },
            {
                id: 'pair', name: 'Two pointers: pair sum', level: 2,
                directions: 'One pointer at each end of the sorted list. Too small → move left right; too big → move right left.',
                gen(rng) {
                    const nums = sortedNums(rng);
                    const want = rng.bool(0.7);
                    let target;
                    if (want) { const [a, b] = rng.sample(nums, 2); target = a + b; } else { target = nums[nums.length - 1] + nums[nums.length - 2] + rng.int(1, 5); }
                    const tr = pairTrace(nums, target);
                    const kind = rng.int(0, 2);
                    const T = 'pair' + nums.join('') + target;
                    const src = PAIR_SRC(nums, target);
                    if (kind === 0 && tr.found) return { q: `${CODE(src)}What does this print?`, topic: T, ans: HW.text(tr.found.join(' '), [tr.found.join(' '), tr.found.join(', ')]), sol: `Totals tried: ${tr.moves.length ? tr.moves.length + ' move' + (tr.moves.length > 1 ? 's' : '') + ', then ' : ''}${tr.found[0]} + ${tr.found[1]} = ${target}.`, py: src, expect: tr.found.join(' ') };
                    if (kind === 1 || !tr.found) return { q: `${CODE(src)}How many times does the loop body run?${tr.found ? '' : ' (Nothing is printed.)'}`, topic: T, ans: num(tr.turns), sol: tr.found ? `${tr.turns} turn${tr.turns > 1 ? 's' : ''}: the pointers move ${tr.moves.length} time${tr.moves.length === 1 ? '' : 's'} and then the pair is found.` : `No pair adds up to ${target}; the pointers move until they meet after ${tr.turns} turns.`, py: src.replace('while left < right:\n', 'turns = 0\nwhile left < right:\n    turns += 1\n').replace('        print(numbers[left], numbers[right])\n', '') + '\nprint(turns)', expect: String(tr.turns) };
                    return { q: `${CODE(src)}Which pointer moves on the <b>first</b> loop turn?`, topic: T, ans: HW.choice2(tr.moves[0] === 'left' ? 'left' : 'right', ['left', 'right']), sol: `${nums[0]} + ${nums[nums.length - 1]} = ${nums[0] + nums[nums.length - 1]} is too ${tr.moves[0] === 'left' ? 'small, so left += 1' : 'big, so right -= 1'}.` };
                },
            },
            {
                id: 'repeat', name: 'Hash for speed: first repeat', level: 2,
                directions: 'Use the lesson\'s first_repeat(nums) with a set called seen.',
                gen(rng) {
                    const base = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], rng.int(3, 5));
                    const nums = base.slice(); if (rng.bool(0.75)) { const dup = rng.pick(base); nums.splice(rng.int(base.indexOf(dup) + 1, base.length), 0, dup); if (rng.bool(0.5)) nums.push(rng.pick(base)); }
                    const seen = []; let hit = null;
                    for (const n of nums) { if (seen.includes(n)) { hit = n; break; } seen.push(n); }
                    const kind = rng.int(0, 2);
                    const T = 'rep' + nums.join('');
                    const call = `first_repeat(${pyList(nums)})`;
                    if (kind === 0) return { q: `What does ${C(call)} return?`, topic: T, ans: HW.text(hit === null ? 'None' : String(hit)), sol: hit === null ? 'No number appears twice, so the loop ends and None is returned.' : `${hit} is the first number that is already in seen when we reach it.`, py: `${REP_SRC}\nprint(${call})`, expect: hit === null ? 'None' : String(hit) };
                    if (kind === 1) return { q: `Running ${C(call)}: what is in ${C('seen')} when the function returns? Write the values smallest first.`, topic: T, ans: HW.seq(seen.slice().sort((a, b) => a - b).map(String)), sol: hit === null ? 'Every number was added.' : `Only the numbers before the repeat were added; ${hit} is found in seen and returned before being added again.`, py: `${REP_SRC.replace('            return n', '            print(sorted(seen))\n            return n').replace('    return None', '    print(sorted(seen))\n    return None')}\n${call}`, expect: pyList(seen.slice().sort((a, b) => a - b)) };
                    return { q: `Running ${C(call)}: how many loop turns happen before the function returns?`, topic: T, ans: num(hit === null ? nums.length : seen.length + 1), sol: hit === null ? `All ${nums.length} numbers are checked.` : `${seen.length} numbers are added, and the ${seen.length + 1}${['', 'st', 'nd', 'rd'][seen.length + 1] || 'th'} turn finds ${hit} in seen.`, py: `${REP_SRC.replace('    for n in nums:\n', '    global turns\n    for n in nums:\n        turns += 1\n')}\nturns = 0\n${call}\nprint(turns)`, expect: String(hit === null ? nums.length : seen.length + 1) };
                },
            },
            {
                id: 'prefix', name: 'Prefix sums', level: 2,
                directions: 'prefix[i] is the sum of the first i items (prefix[0] = 0). A range sum is one subtraction.',
                gen(rng) {
                    const nums = Array.from({ length: rng.int(4, 6) }, () => rng.int(1, 9));
                    const prefix = [0]; for (const n of nums) prefix.push(prefix[prefix.length - 1] + n);
                    const kind = rng.int(0, 2);
                    const T = 'pre' + nums.join('');
                    const src = PREFIX_SRC(nums);
                    if (kind === 0) return { q: `${CODE(src + '\nprint(prefix)')}What does this print?`, topic: T, ans: HW.seq(prefix.map(String)), sol: `Running totals: ${prefix.join(', ')} (start at 0, add each number).`, py: src + '\nprint(prefix)', expect: pyList(prefix) };
                    const i = rng.int(0, nums.length - 2), j = rng.int(i + 1, nums.length - 1);
                    const s = prefix[j + 1] - prefix[i];
                    if (kind === 1) return { q: `${CODE(src)}Using the prefix list, what is the sum of ${C('numbers')} from index ${i} to ${j} (inclusive)?`, topic: T, ans: num(s), sol: `prefix[${j + 1}] - prefix[${i}] = ${prefix[j + 1]} - ${prefix[i]} = ${s} (that is ${nums.slice(i, j + 1).join(' + ')}).`, py: src + `\nprint(prefix[${j + 1}] - prefix[${i}])`, expect: String(s) };
                    return { q: `${CODE(src)}Which expression gives the sum of ${C('numbers')} from index ${i} to ${j} (inclusive)?`, topic: T, ans: HW.mc(rng, C(`prefix[${j + 1}] - prefix[${i}]`), [C(`prefix[${j}] - prefix[${i}]`), C(`prefix[${j + 1}] - prefix[${i + 1}]`), C(`prefix[${j}] - prefix[${i - 1}]`)], { inline: true }), sol: `prefix[${j + 1}] holds items 0…${j}; subtract prefix[${i}] (items 0…${i - 1}) to leave ${i}…${j}: ${s}.` };
                },
            },
            {
                id: 'output', name: 'What does this print?', level: 2,
                directions: 'Write the exact output.',
                gen(rng) {
                    const kind = rng.int(0, 2);
                    let src, out, why;
                    if (kind === 0) { const a = rng.sample([1, 2, 3, 4, 5], 3); const b = rng.shuffle(a); const c = a.slice(); c[rng.int(0, 2)] = rng.pick([6, 7, 8]); src = `def counts(items):\n    result = {}\n    for item in items:\n        result[item] = result.get(item, 0) + 1\n    return result\n\ndef same_contents(a, b):\n    return counts(a) == counts(b)\n\nprint(same_contents(${pyList(a)}, ${pyList(b)}))\nprint(same_contents(${pyList(a)}, ${pyList(c)}))`; out = 'True\nFalse'; why = `${pyList(b)} is a reshuffle of ${pyList(a)}; ${pyList(c)} has a different number in it.`; }
                    else if (kind === 1) { const n = rng.int(3, 7); const items = Array.from({ length: n }, (_, i) => (i + 1) * 10); let slow = 0, fast = 0; while (fast < n && fast + 1 < n) { slow++; fast += 2; } src = `items = ${pyList(items)}\nslow = 0\nfast = 0\nwhile fast < len(items) and fast + 1 < len(items):\n    slow += 1\n    fast += 2\nprint(items[slow])`; out = String(items[slow]); why = `fast moves 2 for every 1 of slow; when fast runs out, slow is at index ${slow}.`; }
                    else { const text = randomText(rng); const r = longestRun(text); src = RUN_SRC(text); out = String(r.best); why = `The longest stretch with no repeated letter is "${r.sub}" (${r.best} letters).`; }
                    return { q: CODE(src), topic: 'o' + kind, ans: HW.text(out, [out], { exact: /\n/.test(out) }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'longest', name: 'Longest run of different letters', level: 3,
                directions: 'Find the longest stretch of the text with no repeated letter (the lesson\'s sliding-window boss problem).',
                gen(rng) {
                    const text = randomText(rng);
                    const r = longestRun(text);
                    const kind = rng.int(0, 1);
                    const T = 'lr' + text;
                    if (kind === 0) return { q: `Text ${C(`"${text}"`)}. What is the length of the longest stretch with no repeated letter?`, topic: T, ans: num(r.best), sol: `"${r.sub}" has ${r.best} different letters in a row; any longer stretch repeats a letter.`, py: RUN_SRC(text), expect: String(r.best) };
                    return { q: `Text ${C(`"${text}"`)}. Write the <b>first</b> longest stretch with no repeated letter.`, topic: T, ans: HW.text(r.sub, [r.sub, `"${r.sub}"`]), sol: `Scanning left to right, "${r.sub}" is the first window of length ${r.best} without a repeat.`, py: RUN_SRC(text).replace('    best = max(best, i - start + 1)\nprint(best)', '    if i - start + 1 > best:\n        best = i - start + 1\n        answer = text[start:i + 1]\nprint(answer)'), expect: r.sub };
                },
            },
            {
                id: 'speed-up', name: 'Make it fast', level: 3,
                directions: 'This code works but is slow. Which pattern makes it O(n), and what is its Big-O now?',
                gen(rng) {
                    const SLOW = [
                        ['def has_repeat(nums):\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            if nums[i] == nums[j]:\n                return True\n    return False', 'Hash for speed', 'Remember seen values in a set: one loop with O(1) lookups.'],
                        ['def max_sum(nums, k):\n    best = 0\n    for i in range(len(nums) - k + 1):\n        best = max(best, sum(nums[i:i + k]))\n    return best', 'Sliding window', 'Keep a running total: add the item that enters, subtract the one that leaves.'],
                        ['def pair_sum(numbers, target):   # numbers is sorted\n    for a in numbers:\n        for b in numbers:\n            if a + b == target:\n                return (a, b)\n    return None', 'Two pointers', 'Start at both ends of the sorted list and move inward.'],
                        ['def range_sums(numbers, queries):\n    answers = []\n    for i, j in queries:\n        answers.append(sum(numbers[i:j + 1]))\n    return answers', 'Prefix sums', 'Build the prefix list once; each query becomes prefix[j + 1] - prefix[i].'],
                        ['def same_contents(a, b):\n    for x in a:\n        if a.count(x) != b.count(x):\n            return False\n    return len(a) == len(b)', 'Hash for speed', 'Count both lists in dictionaries and compare the dictionaries.'],
                        ['def is_palindrome(s):\n    for i in range(len(s)):\n        if s[i] != s[len(s) - 1 - i]:\n            return False\n    return True', 'Two pointers', 'This one is already O(n), but two pointers stop at the middle and halve the comparisons.'],
                        ['def first_repeat(nums):\n    for i in range(len(nums)):\n        for j in range(i):\n            if nums[i] == nums[j]:\n                return nums[i]\n    return None', 'Hash for speed', 'A set of seen values answers "seen before?" in O(1).'],
                        ['def best_average(numbers, k):\n    best = 0\n    for i in range(len(numbers) - k + 1):\n        best = max(best, sum(numbers[i:i + k]) / k)\n    return round(best, 2)', 'Sliding window', 'Slide the window: add the new number, subtract the one that left.'],
                        ['def longest_run(text):\n    best = 0\n    for i in range(len(text)):\n        for j in range(i, len(text)):\n            piece = text[i:j + 1]\n            if len(set(piece)) == len(piece):\n                best = max(best, len(piece))\n    return best', 'Sliding window', 'Keep a window with no repeats and a dict of where each letter was last seen.'],
                        ['def count_pairs(nums, target):\n    count = 0\n    for a in nums:\n        for b in nums:\n            if a + b == target:\n                count += 1\n    return count', 'Hash for speed', 'Count the numbers in a dict; for each n look up target - n instantly.'],
                    ];
                    const [src, p, why] = rng.pick(SLOW);
                    const kind = rng.int(0, 1);
                    if (kind === 0) return { q: `${CODE(src)}Which pattern speeds this up?`, topic: src.slice(0, 20), ans: HW.mc(rng, p, rng.sample(PATTERNS.filter(x => x !== p), 3), { inline: true }), sol: why };
                    const slowO = /for .*\n.*for |count\(|sum\(nums\[i|sum\(numbers\[i/.test(src) ? 'O(n²)' : 'O(n)';
                    return { q: `${CODE(src)}What is the Big-O of this slow version${slowO === 'O(n²)' ? ', before any speed-up' : ''}?`, topic: src.slice(0, 20), ans: HW.mc(rng, slowO, ['O(1)', 'O(log n)', slowO === 'O(n²)' ? 'O(n)' : 'O(n²)'], { inline: true }), sol: slowO === 'O(n²)' ? 'A loop inside a loop (or a scan inside a loop) makes n × n work.' : 'One loop over the string: O(n).' };
                },
            },
            {
                id: 'write', name: 'Write the function', level: 3,
                directions: 'Write the function in the box using the pattern named in the task.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    return { q: `Write ${C(sig)} that ${does}. ${C(`${fn}(${arg})`)} should return ${C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), [`${fn}(${arg}) returns ${res}`, /left|right|slow|fast/.test(sol) ? 'Moves the pointers correctly' : /window|prefix/.test(sol) ? 'Updates a running total instead of recomputing' : 'Uses a set or dict for O(1) lookups', 'Handles the edge case (empty or one item)'], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['name', 4], ['concepts', 3], ['first-step', 8], ['palindrome', 4], ['window', 7], ['pair', 4], ['repeat', 4], ['prefix', 4], ['output', 3], ['longest', 4], ['speed-up', 2], ['write', 3]],
    });
})();
