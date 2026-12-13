/* Homework: Hash Tables & Sets — python/algo-hashing.html
   dict as a hash table, O(1) lookups vs O(n) scans, sets of unique items, counting with .get(key, 0) + 1,
   two-sum with a set, set operations, grouping, and writing small dict/set programs. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyList = a => '[' + a.join(', ') + ']';
    const pyStrList = a => '[' + a.map(w => `'${w}'`).join(', ') + ']';
    const pyDict = pairs => '{' + pairs.map(([k, v]) => `${typeof k === 'string' ? `'${k}'` : k}: ${v}`).join(', ') + '}';
    const WORDS = ['banana', 'apple', 'cocoa', 'mango', 'pepper', 'letter', 'hello', 'balloon', 'coffee', 'noon', 'puppy', 'seed', 'tattoo', 'bubble', 'kitten', 'cheese'];
    const SENTENCES = [
        'the cat and the hat and the bat', 'a dog a cat a bird', 'red blue red green red blue', 'go go go stop go', 'we like to code and code and code',
        'one fish two fish red fish', 'up down up down left right', 'sun moon sun star moon sun', 'big small big big tall', 'yes no yes maybe no yes',
        'hot cold hot warm cold hot', 'tick tock tick tock tick boom', 'ant bee ant cat bee ant', 'rain sun rain rain snow sun', 'jump run jump hop run jump hop',
        'pen ink pen paper ink pen', 'lion tiger lion bear tiger lion bear bear', 'one two three two one two', 'blue sky blue sea green sea blue', 'cake pie cake tea pie cake tea tea',
    ];
    const NAMES = ['Alice', 'Bob', 'Cara', 'Dan', 'Eve', 'Finn', 'Gina', 'Hugo'];
    function counts(seq) { const m = new Map(); for (const x of seq) m.set(x, (m.get(x) || 0) + 1); return [...m.entries()]; }
    function nums(rng, n, hi = 12) { return rng.sample(Array.from({ length: hi }, (_, i) => i + 1), n); }

    const CONCEPTS = [
        ['A Python dict is a hash table.', true, 'It stores key → value pairs and finds them with a hash function.'],
        ['Looking up a value in a dict is O(1) on average.', true, 'The hash function points straight at the right slot.'],
        ['Looking up a value in a dict means scanning every key one by one.', false, 'The hash jumps straight to the slot — no scanning.'],
        ['Checking x in my_list is O(n).', true, 'A list may have to check every item.'],
        ['Checking x in my_set is about O(1).', true, 'Sets are hash tables of keys.'],
        ['A hash function turns a key into a number that points to a slot in memory.', true, 'That is how the dict knows where to look.'],
        ['A set stores unique items only.', true, 'Adding a duplicate is ignored.'],
        ['Adding "apple" to a set twice makes the set hold it twice.', false, 'Duplicates are ignored; len() stays 1.'],
        ['A set is like a dict with keys but no values.', true, 'That is the lesson\'s description.'],
        ['counts.get(letter, 0) returns 0 when letter is not a key yet.', true, 'The second argument is the default.'],
        ['counts.get(letter, 0) + 1 is the pattern for "add one to the tally".', true, 'It works whether or not the key exists yet.'],
        ['counts[letter] += 1 works even when letter is not in the dict yet.', false, 'A missing key raises KeyError; use .get(letter, 0) + 1.'],
        ['Hash tables trade a little extra memory for huge speed gains.', true, 'The table needs spare slots, but lookups become instant.'],
        ['To remove duplicates from a list you can use set().', true, 'sorted(set(nums)) gives the unique values in order.'],
        ['The two-sum trick checks whether target - n is already in a set of seen numbers.', true, 'That makes the problem O(n) instead of O(n²).'],
        ['The two-sum problem with nested loops is O(n²).', true, 'Checking every pair is n × n work.'],
        ['The two-sum problem with a set is O(n).', true, 'One loop with O(1) set lookups.'],
        ['set(a) & set(b) gives the values that are in both sets.', true, '& is intersection.'],
        ['set(a) | set(b) gives the values that are in both sets.', false, '| is union — everything in either set; & gives the common values.'],
        ['set(a) - set(b) gives the values that are only in a.', true, '- is difference.'],
        ['set(a) | set(b) contains every value from a or b with no repeats.', true, 'Union of two sets.'],
        ['A dict keeps its keys in the order they were first added.', true, 'Printing counts for "banana" shows b, a, n in that order.'],
        ['Two words are anagrams if they use exactly the same letters.', true, 'Letter counts match, or sorted letters match.'],
        ['sorted("listen") == sorted("silent") is True.', true, 'Both sort to the same list of letters.'],
        ['Adding an item to a set is O(1).', true, 'Hashing finds the slot directly.'],
        ['len(set([3, 1, 3, 7, 1])) is 5.', false, 'The set keeps only 3, 1 and 7: len is 3.'],
        ['len(set([3, 1, 3, 7, 1])) is 3.', true, 'Duplicates are dropped.'],
        ['To count words in a sentence, loop over text.split() and tally each word in a dict.', true, 'The classic counting pattern.'],
        ['Finding a name in a list of 1,000,000 names can take 1,000,000 steps; a set finds it in about one.', true, 'O(n) versus O(1).'],
        ['When you keep asking "have I seen this before?", a set is the right tool.', true, 'Membership checks are O(1).'],
    ];

    const TASKS = [
        ['count_letters(word)', 'returns a dict mapping each letter to how many times it appears (use .get(letter, 0) + 1)', [['"banana"', "{'b': 1, 'a': 3, 'n': 2}"], ['"noon"', "{'n': 2, 'o': 2}"], ['"abc"', "{'a': 1, 'b': 1, 'c': 1}"]], 'def count_letters(word):\n    counts = {}\n    for letter in word:\n        counts[letter] = counts.get(letter, 0) + 1\n    return counts'],
        ['is_anagram(a, b)', 'returns True when the two words use exactly the same letters', [['"listen", "silent"', 'True'], ['"hello", "world"', 'False'], ['"abc", "cab"', 'True']], 'def is_anagram(a, b):\n    return sorted(a) == sorted(b)'],
        ['unique_sorted(nums)', 'returns a sorted list of the unique values', [['[1, 2, 2, 3, 4, 4]', '[1, 2, 3, 4]'], ['[5, 5, 5]', '[5]'], ['[]', '[]']], 'def unique_sorted(nums):\n    return sorted(set(nums))'],
        ['two_sum(nums, target)', 'returns True if any two numbers add up to target, using a set of seen numbers (one loop)', [['[2, 7, 11], 9', 'True'], ['[2, 7, 11], 20', 'False'], ['[1, 5], 6', 'True']], 'def two_sum(nums, target):\n    seen = set()\n    for n in nums:\n        if (target - n) in seen:\n            return True\n        seen.add(n)\n    return False'],
        ['first_unique(text)', 'returns the first character that appears exactly once (ignore spaces), or None', [['"swiss cheese"', '"w"'], ['"aabb"', 'None'], ['"abcab"', '"c"']], 'def first_unique(text):\n    counts = {}\n    for ch in text:\n        if ch != " ":\n            counts[ch] = counts.get(ch, 0) + 1\n    for ch in text:\n        if ch != " " and counts[ch] == 1:\n            return ch\n    return None'],
        ['group_by_first(words)', 'returns a dict where each first letter maps to the list of words starting with it', [['["ant", "bee", "alpaca"]', "{'a': ['ant', 'alpaca'], 'b': ['bee']}"], ['["cat"]', "{'c': ['cat']}"], ['["dog", "deer"]', "{'d': ['dog', 'deer']}"]], 'def group_by_first(words):\n    groups = {}\n    for word in words:\n        letter = word[0]\n        if letter not in groups:\n            groups[letter] = []\n        groups[letter].append(word)\n    return groups'],
        ['word_counts(text)', 'returns a dict of how many times each word appears in the text', [['"the cat and the hat"', "{'the': 2, 'cat': 1, 'and': 1, 'hat': 1}"], ['"go go go"', "{'go': 3}"], ['"a b"', "{'a': 1, 'b': 1}"]], 'def word_counts(text):\n    counts = {}\n    for word in text.split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts'],
        ['most_common(text)', 'returns the word that appears most often in the text (no ties in the tests)', [['"the cat and the hat and the bat"', '"the"'], ['"go go stop"', '"go"'], ['"a b b"', '"b"']], 'def most_common(text):\n    counts = {}\n    for word in text.split():\n        counts[word] = counts.get(word, 0) + 1\n    best = None\n    for word in counts:\n        if best is None or counts[word] > counts[best]:\n            best = word\n    return best'],
        ['shared(a, b)', 'returns a sorted list of the values that appear in both lists, using sets', [['[1, 2, 3, 4], [3, 4, 5]', '[3, 4]'], ['[1, 2], [3]', '[]'], ['[7, 7], [7]', '[7]']], 'def shared(a, b):\n    return sorted(set(a) & set(b))'],
        ['has_duplicate(items)', 'returns True if any value appears twice, using a set and one loop', [['[1, 2, 3, 2]', 'True'], ['[1, 2, 3]', 'False'], ['[]', 'False']], 'def has_duplicate(items):\n    seen = set()\n    for x in items:\n        if x in seen:\n            return True\n        seen.add(x)\n    return False'],
        ['only_in_first(a, b)', 'returns a sorted list of the values in a that are not in b, using sets', [['[1, 2, 3, 4], [3, 4, 5]', '[1, 2]'], ['[1, 2], [1, 2]', '[]'], ['[9], []', '[9]']], 'def only_in_first(a, b):\n    return sorted(set(a) - set(b))'],
        ['count_above(scores, limit)', 'takes a dict of name → score and returns how many scores are bigger than limit', [['{"Alice": 90, "Bob": 85}, 86', 1], ['{"Cara": 50}, 10', 1], ['{}, 0', 0]], 'def count_above(scores, limit):\n    count = 0\n    for name in scores:\n        if scores[name] > limit:\n            count += 1\n    return count'],
    ];

    HW.register({
        id: 'python/algo-hashing',
        subject: 'Python', icon: '🗂️', title: 'Hash Tables & Sets',
        page: 'python/algo-hashing.html',
        color: '#e67700',
        reminder: 'dict and set are hash tables: lookups and membership checks are O(1). Count with counts[key] = counts.get(key, 0) + 1.',
        practice: [
            {
                id: 'concepts', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(CONCEPTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'sets', name: 'Meet the set', level: 1,
                directions: 'What does this print?',
                gen(rng) {
                    const kind = rng.int(0, 4);
                    let src, out, why;
                    const base = nums(rng, rng.int(2, 4), 9);
                    const list = rng.shuffle([...base, ...rng.sample(base, rng.int(1, 2))]);
                    const uniq = [...new Set(list)].sort((a, b) => a - b);
                    if (kind === 0) { src = `numbers = ${pyList(list)}\nunique = set(numbers)\nprint(len(unique))`; out = String(uniq.length); why = `The set keeps one copy of each value: ${pyList(uniq)}.`; }
                    else if (kind === 1) { src = `numbers = ${pyList(list)}\nprint(sorted(set(numbers)))`; out = pyList(uniq); why = 'set() drops the duplicates; sorted() puts the rest in order.'; }
                    else if (kind === 2) { const t = rng.bool() ? rng.pick(uniq) : 10 + rng.int(0, 5); src = `numbers = ${pyList(list)}\nunique = set(numbers)\nprint(${t} in unique)`; out = uniq.includes(t) ? 'True' : 'False'; why = uniq.includes(t) ? `${t} is one of the values, and the set finds it instantly.` : `${t} was never added, so in gives False.`; }
                    else if (kind === 3) { const w = rng.pick(['apple', 'pear', 'kiwi']), k = rng.int(2, 4); src = `seen = set()\n${Array(k).fill(`seen.add("${w}")`).join('\n')}\nprint(len(seen))`; out = '1'; why = `Adding "${w}" ${k} times still stores it once — duplicates are ignored.`; }
                    else { const w = rng.pick(WORDS); const letters = [...new Set(w)].sort(); src = `print(sorted(set("${w}")))`; out = pyStrList(letters); why = `set("${w}") keeps each letter once: ${letters.length} different letters.`; }
                    const ans = HW.text(out, [out, out.replace(/[\[\]']/g, '')]);
                    return { q: CODE(src), topic: 's' + kind, ans, sol: why, py: src, expect: out };
                },
            },
            {
                id: 'get', name: 'dict lookups and .get()', level: 1,
                directions: 'What does this print?',
                gen(rng) {
                    const names = rng.sample(NAMES, 2), scores = rng.sample([70, 75, 80, 85, 90, 95], 2);
                    const other = rng.pick(NAMES.filter(n => !names.includes(n)));
                    const dict = `scores = {"${names[0]}": ${scores[0]}, "${names[1]}": ${scores[1]}}`;
                    const kind = rng.int(0, 5);
                    let src, out, why;
                    if (kind === 0) { src = `${dict}\nprint(scores["${names[1]}"])`; out = String(scores[1]); why = 'The key jumps straight to its value — O(1).'; }
                    else if (kind === 1) { src = `${dict}\nprint(scores.get("${other}", 0))`; out = '0'; why = `"${other}" is not a key, so .get returns the default 0.`; }
                    else if (kind === 2) { src = `${dict}\nprint(scores.get("${names[0]}", 0))`; out = String(scores[0]); why = `"${names[0]}" is a key, so .get returns its value, not the default.`; }
                    else if (kind === 3) { const d = rng.int(1, 5); src = `${dict}\nscores["${other}"] = scores.get("${other}", 0) + ${d}\nprint(scores["${other}"])`; out = String(d); why = `.get gives 0 for the new key; 0 + ${d} = ${d} is stored.`; }
                    else if (kind === 4) { src = `${dict}\nprint("${other}" in scores)\nprint("${names[0]}" in scores)`; out = 'False\nTrue'; why = 'in checks the keys: ' + `"${other}" is missing, "${names[0]}" is there.`; }
                    else { src = `${dict}\nprint(scores.get("${other}"))\nprint(len(scores))`; out = `None\n2`; why = '.get with no default returns None for a missing key; the dict has 2 keys.'; }
                    return { q: CODE(src), topic: 'g' + kind, ans: HW.text(out, [out], { exact: /\n/.test(out) }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'count', name: 'Counting with a dict', level: 2,
                directions: 'Trace the counting pattern. Dict keys print in the order they were first added.',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    const w = rng.pick(WORDS);
                    const lc = counts(w.split(''));
                    const loop = `counts = {}\nfor letter in "${w}":\n    counts[letter] = counts.get(letter, 0) + 1`;
                    if (kind === 0) { const out = pyDict(lc); return { q: `${CODE(loop + '\nprint(counts)')}What does this print?`, topic: 'c' + w, ans: HW.text(out, [out, out.replace(/[{}']/g, '')]), sol: `Each letter is tallied; keys appear in first-seen order: ${lc.map(([k, v]) => `${k}→${v}`).join(', ')}.`, py: loop + '\nprint(counts)', expect: out }; }
                    if (kind === 1) { const [k, v] = rng.pick(lc); return { q: `${CODE(loop + `\nprint(counts["${k}"])`)}What does this print?`, topic: 'c' + w, ans: num(v), sol: `"${k}" appears ${v} time${v === 1 ? '' : 's'} in "${w}".`, py: loop + `\nprint(counts["${k}"])`, expect: String(v) }; }
                    if (kind === 2) return { q: `${CODE(loop + '\nprint(len(counts))')}What does this print?`, topic: 'c' + w, ans: num(lc.length), sol: `"${w}" has ${lc.length} different letters, so the dict has ${lc.length} keys.`, py: loop + '\nprint(len(counts))', expect: String(lc.length) };
                    const s = rng.pick(SENTENCES), wc = counts(s.split(' '));
                    const [k, v] = rng.pick(wc);
                    const src = `counts = {}\nfor word in "${s}".split():\n    counts[word] = counts.get(word, 0) + 1\nprint(counts["${k}"])\nprint(len(counts))`;
                    const out = `${v}\n${wc.length}`;
                    return { q: `${CODE(src)}What does this print?`, topic: 'w' + s.slice(0, 10), ans: HW.text(out, [out], { exact: true }), sol: `"${k}" appears ${v} time${v === 1 ? '' : 's'}; there are ${wc.length} different words.`, py: src, expect: out };
                },
            },
            {
                id: 'two-sum', name: 'Two-sum with a set', level: 2,
                directions: 'Use the lesson\'s two_sum: for each number, check whether target − number is already in seen; otherwise add the number.',
                gen(rng) {
                    const ns = nums(rng, rng.int(3, 5), 15);
                    const kind = rng.int(0, 2);
                    let target, hit = null, seen = [];
                    if (rng.bool(0.6)) { const [a, b] = rng.sample(ns, 2); target = a + b; } else { target = rng.int(2, 30); }
                    for (const n of ns) { if (seen.includes(target - n)) { hit = n; break; } seen.push(n); }
                    const found = hit !== null;
                    const call = `two_sum(${pyList(ns)}, ${target})`;
                    const src = 'def two_sum(nums, target):\n    seen = set()\n    for n in nums:\n        if (target - n) in seen:\n            return True\n        seen.add(n)\n    return False';
                    const T = 'ts' + ns.join('') + target;
                    if (kind === 0) return { q: `What does ${C(call)} return?`, topic: T, ans: HW.tf(found), sol: found ? `When n = ${hit}, ${target} − ${hit} = ${target - hit} is already in seen.` : `No two of ${ns.join(', ')} add up to ${target}.`, py: `${src}\nprint(${call})`, expect: found ? 'True' : 'False' };
                    if (kind === 1) return { q: `Running ${C(call)}: which numbers are in ${C('seen')} when the loop ends (or returns)? Write them smallest first.`, topic: T, ans: HW.seq(seen.slice().sort((a, b) => a - b).map(String)), sol: found ? `Numbers before ${hit} were added; ${hit} itself is never added because the function returns first.` : `Every number is added since no pair is found.`, py: `${src.replace('            return True', '            print(sorted(seen))\n            return True').replace('    return False', '    print(sorted(seen))\n    return False')}\n${call}`, expect: pyList(seen.slice().sort((a, b) => a - b)) };
                    const n0 = ns[0];
                    return { q: `Running ${C(call)}: on the first loop turn, n = ${n0}. Which value does the code look for in ${C('seen')}?`, topic: T, ans: num(target - n0), sol: `It checks target − n = ${target} − ${n0} = ${target - n0} (seen is still empty, so it is not found).` };
                },
            },
            {
                id: 'set-ops', name: 'Set operations', level: 2,
                directions: 'What does this print? (&, | and − on sets)',
                gen(rng) {
                    const kind = rng.int(0, 3);
                    let a, b, both, all, onlyA, onlyB;
                    do {   // redraw until the chosen operation prints a non-empty list
                        a = nums(rng, rng.int(3, 4), 9).sort((x, y) => x - y); b = nums(rng, rng.int(2, 4), 9).sort((x, y) => x - y);
                        both = a.filter(x => b.includes(x)); all = [...new Set([...a, ...b])].sort((x, y) => x - y); onlyA = a.filter(x => !b.includes(x)); onlyB = b.filter(x => !a.includes(x));
                    } while ([both, all, onlyA, onlyB][kind].length === 0);
                    const head = `a = ${pyList(a)}\nb = ${pyList(b)}\n`;
                    let src, out, why;
                    if (kind === 0) { src = head + 'print(sorted(set(a) & set(b)))'; out = pyList(both); why = '& keeps the values that are in both.'; }
                    else if (kind === 1) { src = head + 'print(sorted(set(a) | set(b)))'; out = pyList(all); why = '| joins everything from both with no repeats.'; }
                    else if (kind === 2) { src = head + 'print(sorted(set(a) - set(b)))'; out = pyList(onlyA); why = '- keeps the values of a that are not in b.'; }
                    else { src = head + 'print(sorted(set(b) - set(a)))'; out = pyList(onlyB); why = 'set(b) - set(a) keeps the values of b that are not in a.'; }
                    return { q: CODE(src), topic: 'so' + a.join('') + b.join(''), ans: HW.text(out, [out, out.replace(/[\[\]]/g, '')].filter(Boolean)), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'list-vs-set', name: 'List, set or dict?', level: 2,
                directions: 'Choose the best answer.',
                gen(rng) {
                    const S = [
                        ['You must check millions of times whether a username is already taken.', 'A set of usernames', 'Membership checks in a set are O(1); a list would scan every name.'],
                        ['You need to remember how many times each word appears in a book.', 'A dict of word → count', 'Count with counts[word] = counts.get(word, 0) + 1.'],
                        ['You want the unique values from a list with duplicates.', 'A set', 'A set keeps one copy of each value.'],
                        ['You need to look up a student\'s score by name instantly.', 'A dict of name → score', 'Keys jump straight to their values.'],
                        ['You must keep items in the exact order they were added and read them by position.', 'A list', 'Lists keep order and give index access; sets and dicts are for lookups.'],
                        ['You keep asking "have I seen this number before?" while looping.', 'A set of seen numbers', 'That is the hash-for-speed pattern.'],
                        ['You want to group words by their first letter.', 'A dict of letter → list of words', 'Each key holds the list of words that start with it.'],
                        ['You need the values that two lists have in common.', 'set(a) & set(b)', '& is intersection.'],
                        ['You need every value that is in list a but not in list b.', 'set(a) - set(b)', '- is difference.'],
                        ['You need all the values from two lists, each listed once.', 'set(a) | set(b)', '| is union.'],
                        ['You want to know whether two words are anagrams.', 'sorted(a) == sorted(b)', 'Same letters sort to the same list.'],
                        ['You must store each player\'s high score and update it when they beat it.', 'A dict of name → score', 'Look up the player by name and store the new value.'],
                        ['You need to find the most common word in a long text.', 'A dict of word → count', 'Count first, then pick the biggest count.'],
                        ['You must check for each number in a list whether target − number has already appeared.', 'A set of seen numbers', 'That is the two-sum trick in O(n).'],
                    ];
                    const kind = rng.int(0, 2);
                    if (kind === 0) { const [sc, a, why] = rng.pick(S); return { q: sc + ' Which fits best?', topic: sc.slice(0, 24), ans: HW.mc(rng, a, rng.sample(S.map(x => x[1]).filter(x => x !== a), 3)), sol: why }; }
                    const OPS = [['x in my_list (n items)', 'O(n)'], ['x in my_set', 'O(1)'], ['my_dict[key]', 'O(1)'], ['my_set.add(x)', 'O(1)'], ['finding a value by scanning a list', 'O(n)'], ['counts.get(key, 0)', 'O(1)'], ['checking every pair of a list for a sum (nested loops)', 'O(n²)'], ['two_sum with a set', 'O(n)'], ['counting the letters of a word of n letters with a dict', 'O(n)'], ['my_dict[key] = value', 'O(1)'], ['key in my_dict', 'O(1)'], ['removing duplicates from a list of n items with set()', 'O(n)']];
                    const [op, o] = rng.pick(OPS);
                    if (kind === 1) return { q: `What is the Big-O of ${C(op)}?`, topic: op, ans: HW.mc(rng, o, ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'].filter(x => x !== o).slice(0, 3), { inline: true }), sol: `${op} is ${o}.` };
                    const n = rng.pick([1000, 10000, 100000, 1000000]);
                    return { q: `A list and a set both hold ${n.toLocaleString('en-US')} numbers. About how many steps can ${C('x in my_list')} take in the worst case, and ${C('x in my_set')}?`, topic: 'n' + n, ans: HW.mc(rng, `about ${n.toLocaleString('en-US')} and about 1`, [`about 1 and about ${n.toLocaleString('en-US')}`, `about ${Math.round(Math.log2(n))} and about 1`, `about ${n.toLocaleString('en-US')} and about ${n.toLocaleString('en-US')}`]), sol: 'A list scan is O(n); a set lookup is O(1) — it hashes straight to the slot.' };
                },
            },
            {
                id: 'output', name: 'What does this print?', level: 2,
                directions: 'Write the exact output.',
                gen(rng) {
                    const kind = rng.int(0, 4);
                    let src, out, why;
                    if (kind === 0) {
                        const pool = ['swiss cheese', 'hello world', 'green apple', 'coffee cup', 'little lamb', 'banana split', 'noon moon', 'sweet tooth'];
                        const text = rng.pick(pool); const cs = new Map(); for (const ch of text) if (ch !== ' ') cs.set(ch, (cs.get(ch) || 0) + 1);
                        const first = [...text].find(ch => ch !== ' ' && cs.get(ch) === 1);
                        if (!first) return this.gen(rng);
                        src = `text = "${text}"\ncounts = {}\nfor ch in text:\n    if ch != " ":\n        counts[ch] = counts.get(ch, 0) + 1\nfor ch in text:\n    if ch != " " and counts[ch] == 1:\n        print(ch)\n        break`; out = first; why = `Counting first, then walking the text again: "${first}" is the first character with a count of 1.`;
                    } else if (kind === 1) {
                        const pool = ['ant', 'bee', 'alpaca', 'bear', 'cat', 'cow', 'bat', 'ape', 'crab'];
                        const words = rng.sample(pool, 4); const groups = new Map(); for (const w of words) { if (!groups.has(w[0])) groups.set(w[0], []); groups.get(w[0]).push(w); }
                        src = `words = [${words.map(w => `"${w}"`).join(', ')}]\ngroups = {}\nfor word in words:\n    letter = word[0]\n    if letter not in groups:\n        groups[letter] = []\n    groups[letter].append(word)\nprint(groups)`;
                        out = '{' + [...groups.entries()].map(([k, v]) => `'${k}': ${pyStrList(v)}`).join(', ') + '}'; why = 'Each first letter becomes a key holding the list of its words, in the order they were seen.';
                    } else if (kind === 2) {
                        const pairs = [['listen', 'silent'], ['hello', 'world'], ['evil', 'vile'], ['night', 'thing'], ['stop', 'post'], ['cat', 'act'], ['apple', 'paper'], ['dog', 'good']];
                        const [a, b] = rng.pick(pairs); const [c, d] = rng.pick(pairs.filter(p => p[0] !== a));
                        const an = (x, y) => x.split('').sort().join('') === y.split('').sort().join('');
                        src = `def is_anagram(a, b):\n    return sorted(a) == sorted(b)\n\nprint(is_anagram("${a}", "${b}"))\nprint(is_anagram("${c}", "${d}"))`; out = `${an(a, b) ? 'True' : 'False'}\n${an(c, d) ? 'True' : 'False'}`; why = `"${a}"/"${b}" ${an(a, b) ? 'use the same letters' : 'use different letters'}; "${c}"/"${d}" ${an(c, d) ? 'do too' : 'do not'}.`;
                    } else if (kind === 3) {
                        const base = nums(rng, 3, 9); const list = rng.shuffle([...base, ...rng.sample(base, 2)]);
                        src = `nums = ${pyList(list)}\nresult = sorted(set(nums))\nprint(result)\nprint(len(nums) - len(result))`; const u = [...new Set(list)].sort((a, b) => a - b); out = `${pyList(u)}\n${list.length - u.length}`; why = `The set drops ${list.length - u.length} duplicate${list.length - u.length === 1 ? '' : 's'}.`;
                    } else {
                        const s = rng.pick(SENTENCES); const wc = counts(s.split(' ')).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1)).slice(0, 2);
                        src = `text = "${s}"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))\nfor word, count in ranked[:2]:\n    print(f"{word}: {count}")`; out = wc.map(([w, c]) => `${w}: ${c}`).join('\n'); why = 'Sort by count (biggest first), ties alphabetically; print the top two.';
                    }
                    return { q: CODE(src), topic: 'o' + kind, ans: HW.text(out, [out, out.replace(/'/g, '"')], { exact: true }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 3,
                directions: 'What is wrong with this code (or is it right)?',
                gen(rng) {
                    const w = rng.pick(WORDS);
                    const BUGS = [
                        [`counts = {}\nfor letter in "${w}":\n    counts[letter] += 1\nprint(counts)`, 'KeyError: the first time a letter appears it is not a key yet.', 'Use counts[letter] = counts.get(letter, 0) + 1.'],
                        [`counts = {}\nfor letter in "${w}":\n    counts[letter] = counts.get(letter, 0)\nprint(counts)`, 'It never adds 1, so every count stays 0.', 'The pattern is .get(letter, 0) + 1.'],
                        [`counts = {}\nfor letter in "${w}":\n    counts[letter] = 1\nprint(counts)`, 'It resets each letter to 1 instead of adding to the tally.', 'Read the old count with .get and add 1.'],
                        [`seen = set()\nfor n in [1, 2, 2, 3]:\n    seen.append(n)\nprint(len(seen))`, 'Sets have no append(); use seen.add(n).', 'Lists append, sets add.'],
                        [`seen = []\nfor n in [1, 2, 2, 3]:\n    if n in seen:\n        print("repeat:", n)\n    seen.append(n)`, 'It works, but n in seen scans a list — O(n) each time, O(n²) in total. A set would be O(1).', 'Correct output, slow method: a set makes the membership check instant.'],
                        [`counts = {}\nfor letter in "${w}":\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts)`, 'Nothing — it works.', 'This is the lesson\'s counting pattern.'],
                        [`nums = [1, 2, 2, 3, 4, 4]\nprint(set(sorted(nums)))`, 'It prints a set, not a sorted list — the order is not guaranteed.', 'Use sorted(set(nums)) so the result is a list in order.'],
                        [`def two_sum(nums, target):\n    seen = set()\n    for n in nums:\n        seen.add(n)\n        if (target - n) in seen:\n            return True\n    return False\n\nprint(two_sum([4, 9], 8))`, 'It adds n before checking, so a number can pair with itself (4 + 4 = 8 → True).', 'Check first, then add n to seen.'],
                    ];
                    const [src, answer, why] = rng.pick(BUGS);
                    const opts = [...new Set(BUGS.map(b => b[1]))];
                    return { q: CODE(src), topic: answer.slice(0, 22), ans: HW.mc(rng, answer, rng.sample(opts.filter(o => o !== answer), 3)), sol: why };
                },
            },
            {
                id: 'top-words', name: 'Top words', level: 3,
                directions: 'Count the words with a dict, then rank them: most common first, ties in alphabetical order.',
                gen(rng) {
                    const s = rng.pick(SENTENCES);
                    const wc = counts(s.split(' ')).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1));
                    const kind = rng.int(0, 2);
                    const T = 'tw' + s.slice(0, 12);
                    const py = `text = "${s}"\ncounts = {}\nfor word in text.split():\n    counts[word] = counts.get(word, 0) + 1\nranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))\n`;
                    if (kind === 0) return { q: `${C(`"${s}"`)} — which word is the most common, and how many times does it appear? Write the word, then the number.`, topic: T, ans: HW.seq([wc[0][0], String(wc[0][1])]), sol: `Counts: ${wc.map(([w, c]) => `${w} ${c}`).join(', ')}.`, py: py + 'print(ranked[0][0])\nprint(ranked[0][1])', expect: `${wc[0][0]}\n${wc[0][1]}` };
                    if (kind === 1) return { q: `${C(`"${s}"`)} — write the top three words in ranked order (most common first; ties alphabetical).`, topic: T, ans: HW.seq(wc.slice(0, 3).map(p => p[0])), sol: `Counts: ${wc.map(([w, c]) => `${w} ${c}`).join(', ')}.`, py: py + 'for word, count in ranked[:3]:\n    print(word)', expect: wc.slice(0, 3).map(p => p[0]).join('\n') };
                    return { q: `${C(`"${s}"`)} — how many <b>different</b> words are there, and how many words in total?`, topic: T, ans: HW.seq([String(wc.length), String(s.split(' ').length)]), sol: `${wc.length} keys in the dict; ${s.split(' ').length} words in text.split().`, py: py + 'print(len(counts))\nprint(len(text.split()))', expect: `${wc.length}\n${s.split(' ').length}` };
                },
            },
            {
                id: 'write', name: 'Write the function', level: 3,
                directions: 'Write the function in the box, using a dict or a set.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    return { q: `Write ${C(sig)} that ${does}. ${C(`${fn}(${arg})`)} should return ${C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), [`${fn}(${arg}) returns ${res}`, /set\(|seen/.test(sol) ? 'Uses a set for O(1) membership checks' : 'Uses a dict with .get(key, 0) or in', 'Handles an empty input'], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['concepts', 3], ['sets', 6], ['get', 6], ['count', 7], ['two-sum', 4], ['set-ops', 5], ['list-vs-set', 3], ['output', 6], ['fix-bug', 3], ['top-words', 4], ['write', 3]],
    });
})();
