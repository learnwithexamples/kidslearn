/* Homework: Testing & TDD — python/arch-testing.html
   assert as a promise, red / green / refactor, edge cases (empty, zero, negatives, one item, boundaries),
   finding bugs with tests, testing that errors are raised, testing a small class. */
(function () {
    'use strict';

    // Python literals from JS values
    const py = v => (Array.isArray(v) ? `[${v.map(py).join(', ')}]` : typeof v === 'string' ? JSON.stringify(v) : typeof v === 'boolean' ? (v ? 'True' : 'False') : String(v));
    const pyFloat = x => (Number.isInteger(x) ? x + '.0' : String(x));

    // Functions under test: correct source, a buggy version, JS versions of both, inputs the bug gets wrong
    // ("catch") and inputs it gets right ("safe"), edge cases with their kind, and plain normal inputs.
    const FUNCS = [
        { name: 'double', params: 'n', src: 'def double(n):\n    return n * 2', bug: 'def double(n):\n    return n * n', f: n => n * 2, bf: n => n * n, catch: [5, -3, 10, 7], safe: [0, 2], edges: [[0, 'zero'], [-3, 'a negative number'], [-10, 'a negative number']], normal: [2, 5, 7, 12], desc: 'returns twice the number' },
        { name: 'is_even', params: 'n', src: 'def is_even(n):\n    return n % 2 == 0', bug: 'def is_even(n):\n    return n % 2 == 0 and n > 0', f: n => n % 2 === 0, bf: n => n % 2 === 0 && n > 0, catch: [0, -4, -2, -6], safe: [4, 7, 10, 3], edges: [[0, 'zero'], [-4, 'a negative number']], normal: [4, 7, 10, 3], desc: 'is True for even numbers' },
        { name: 'biggest', params: 'nums', src: 'def biggest(nums):\n    return max(nums)', bug: 'def biggest(nums):\n    return nums[0]', f: a => Math.max(...a), bf: a => a[0], catch: [[3, 9, 2], [1, 2, 3], [4, 8], [2, 7, 5]], safe: [[9, 3, 2], [5], [-1, -9]], edges: [[[5], 'one item'], [[-1, -9], 'negative numbers'], [[-4, -1], 'negative numbers']], normal: [[3, 9, 2], [1, 2, 3], [4, 8, 6]], desc: 'returns the largest number in the list' },
        { name: 'safe_average', params: 'nums', src: 'def safe_average(nums):\n    if len(nums) == 0:\n        return 0\n    return sum(nums) / len(nums)', bug: 'def safe_average(nums):\n    return sum(nums) / len(nums)', f: a => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0), bf: a => a.reduce((s, x) => s + x, 0) / a.length, float: a => a.length > 0, catch: [[]], safe: [[2, 4], [5], [2, 4, 6]], edges: [[[], 'an empty list'], [[10], 'one item']], normal: [[2, 4], [2, 4, 6], [1, 3, 5, 7]], desc: 'returns the average, or 0 for an empty list' },
        { name: 'grade', params: 'score', src: 'def grade(score):\n    if score >= 90:\n        return "A"\n    if score >= 80:\n        return "B"\n    return "F"', bug: 'def grade(score):\n    if score > 90:\n        return "A"\n    if score >= 80:\n        return "B"\n    return "F"', f: s => (s >= 90 ? 'A' : s >= 80 ? 'B' : 'F'), bf: s => (s > 90 ? 'A' : s >= 80 ? 'B' : 'F'), catch: [90], safe: [100, 89, 80, 79, 95], edges: [[90, 'a boundary value'], [80, 'a boundary value'], [89, 'a boundary value'], [79, 'a boundary value'], [100, 'the highest possible score']], normal: [95, 85, 50, 70], desc: 'returns "A" for 90 or more, "B" for 80 or more, otherwise "F"' },
        { name: 'initials', params: 'full_name', src: 'def initials(full_name):\n    return "".join(p[0].upper() + "." for p in full_name.split())', bug: 'def initials(full_name):\n    return "".join(p[0] + "." for p in full_name.split())', f: s => s.split(/\s+/).map(p => p[0].toUpperCase() + '.').join(''), bf: s => s.split(/\s+/).map(p => p[0] + '.').join(''), catch: ['ada lovelace', 'grace hopper', 'kai', 'leo park'], safe: ['Ben Kim', 'Plato', 'Mia Chen'], edges: [['plato', 'a single word'], ['grace brewster hopper', 'three words']], normal: ['ada lovelace', 'mia chen', 'leo park'], desc: 'turns "ada lovelace" into "A.L."' },
        { name: 'count_vowels', params: 'text', src: 'def count_vowels(text):\n    return sum(1 for ch in text if ch in "aeiou")', bug: 'def count_vowels(text):\n    return sum(1 for ch in text if ch in "aeio")', f: s => [...s].filter(c => 'aeiou'.includes(c)).length, bf: s => [...s].filter(c => 'aeio'.includes(c)).length, catch: ['sun', 'blue', 'umbrella', 'cup'], safe: ['cat', 'tree', 'sky', ''], edges: [['', 'an empty string'], ['sky', 'no vowels at all']], normal: ['cat', 'tree', 'banana'], desc: 'counts the vowels a, e, i, o, u in a word' },
        { name: 'absolute', params: 'n', src: 'def absolute(n):\n    if n < 0:\n        return -n\n    return n', bug: 'def absolute(n):\n    if n < 0:\n        return n\n    return n', f: n => Math.abs(n), bf: n => n, catch: [-5, -1, -12, -7], safe: [3, 0, 8], edges: [[0, 'zero'], [-5, 'a negative number']], normal: [3, 8, 12], desc: 'returns the number without its minus sign' },
        { name: 'is_palindrome', params: 'text', src: 'def is_palindrome(text):\n    text = text.lower()\n    return text == text[::-1]', bug: 'def is_palindrome(text):\n    return text == text[::-1]', f: s => s.toLowerCase() === [...s.toLowerCase()].reverse().join(''), bf: s => s === [...s].reverse().join(''), catch: ['Anna', 'Level', 'Noon', 'Kayak'], safe: ['racecar', 'hello', 'a', ''], edges: [['', 'an empty string'], ['a', 'a single letter']], normal: ['racecar', 'hello', 'level'], desc: 'is True when the word reads the same backwards, ignoring capitals' },
    ];
    const out = (fn, v) => (fn.float && fn.float(v) ? pyFloat(fn.f(v)) : py(fn.f(v)));
    const outJS = (fn, impl, v) => { try { const r = impl(v); if (typeof r === 'number' && !Number.isFinite(r)) return 'ERROR'; return fn.float && fn.float(v) ? pyFloat(r) : py(r); } catch (e) { return 'ERROR'; } };

    const TDD = [['1', 'Red', 'Write a failing test for the feature you want.'], ['2', 'Green', 'Write the simplest code that makes the test pass.'], ['3', 'Refactor', 'Clean up the code; the tests keep you safe.']];

    const FACTS = [
        ['A test is code that checks your other code.', true, 'Instead of eyeballing output, tests prove the code works automatically.'],
        ['<code>assert</code> stops the program with an error if its condition is false.', true, 'A broken promise raises an AssertionError.'],
        ['An <code>assert</code> that passes prints a message.', false, 'A passing assert is silent; only a failing one makes noise.'],
        ['In TDD you write the code first and the tests afterwards.', false, 'TDD flips the order: test first, watch it fail, then write just enough code.'],
        ['The Red step of TDD means the test fails.', true, 'Red = a failing test for a feature you want.'],
        ['The Green step means writing the simplest code that makes the test pass.', true, 'Green = make it pass, nothing fancy.'],
        ['Refactoring means cleaning up the code while the tests keep you safe.', true, 'If a clean-up breaks something, a test turns red.'],
        ['Good tests check normal cases only.', false, 'They also check tricky edge cases: empty lists, zero, negatives, first and last items.'],
        ['An empty list is an example of an edge case.', true, 'Careless code often crashes on it.'],
        ['Tests are a safety net that catch bugs before your users do.', true, 'When a test suddenly fails after a change, you have caught a bug early.'],
        ['<code>assert add(2, 3) == 5</code> can be read as "I promise add(2, 3) equals 5".', true, 'That is the lesson\'s way of reading an assert.'],
        ['Once a test passes you can delete it.', false, 'Tests keep proving the code works as you make changes.'],
        ['A function that raises <code>ValueError</code> for bad input can be tested with <code>try</code>/<code>except</code>.', true, 'Catch the error, record that it was raised, then assert that.'],
        ['Boundary values like 89 and 90 for a grade function are worth testing.', true, 'Bugs hide at the edges, such as using <code>&gt;</code> instead of <code>&gt;=</code>.'],
        ['A test that proves a bug exists should fail before the fix and pass after it.', true, 'That is how you squash a bug with a test.'],
        ['Testing a class means checking its methods, including removing something that is not there.', true, 'The cart test checks that removing a missing item does not crash.'],
        ['If all asserts pass, the final <code>print("All tests passed!")</code> line runs.', true, 'Nothing stopped the program, so it reaches the last line.'],
        ['One assert is enough to test any function completely.', false, 'You need normal cases and edge cases to be confident.'],
        ['Seeing the test fail first proves the test can actually detect the problem.', true, 'A test that never fails tests nothing.'],
        ['Edge cases include the very first and very last item of a list.', true, 'The lesson lists them with empty lists, zero and negatives.'],
    ];

    const EDGE_KINDS = ['an empty list', 'one item', 'zero', 'a negative number', 'negative numbers', 'a boundary value', 'an empty string', 'a single word', 'a single letter', 'no vowels at all', 'three words', 'the highest possible score'];

    HW.register({
        id: 'python/arch-testing',
        subject: 'Python', icon: '🏆', title: 'Testing & TDD',
        page: 'python/arch-testing.html',
        color: '#1864ab',
        reminder: 'assert condition means "I promise this is true"; if it is not, the program stops. TDD: Red (write a failing test), Green (simplest code to pass), Refactor (clean up). Test the edges: empty lists, zero, negatives, one item, boundaries.',
        practice: [
            {
                id: 'assert-pass', name: 'Pass or fail?', level: 1,
                directions: 'Does the assert pass silently, or fail with an AssertionError?',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const v = rng.pick([...fn.normal, ...fn.edges.map(e => e[0])]);
                    const right = out(fn, v);
                    const wrongs = [...fn.normal, ...fn.edges.map(e => e[0])].map(x => out(fn, x)).filter(x => x !== right);
                    const pass = rng.bool();
                    let claimed = right;
                    if (!pass) {
                        const alt = typeof fn.f(v) === 'boolean' ? py(!fn.f(v)) : typeof fn.f(v) === 'number' ? (fn.float && fn.float(v) ? pyFloat(fn.f(v) + 1) : py(fn.f(v) + rng.pick([1, -1, 2]))) : (wrongs[0] || py(fn.f(v) + 'x'));
                        claimed = alt;
                    }
                    const line = `assert ${fn.name}(${py(v)}) == ${claimed}`;
                    const src = `${fn.src}\ntry:\n    ${line}\n    print("Passes")\nexcept AssertionError:\n    print("Fails (AssertionError)")`;
                    return {
                        q: HW.code(`${fn.src}\n${line}`), topic: fn.name,
                        ans: HW.choice2(pass ? 'Passes' : 'Fails (AssertionError)', ['Passes', 'Fails (AssertionError)']),
                        sol: pass ? `${fn.name}(${py(v)}) really is ${right}, so the promise holds and nothing happens.` : `${fn.name}(${py(v)}) is ${right}, not ${claimed}, so the promise breaks and Python raises an AssertionError.`,
                        _py: { src, expect: pass ? 'Passes' : 'Fails (AssertionError)', fill: true },
                    };
                },
            },
            {
                id: 'tdd-order', name: 'Red, green, refactor', level: 1,
                directions: 'TDD has three steps. Answer the question about them.',
                gen(rng) {
                    const [n, color, action] = rng.pick(TDD);
                    const others = TDD.filter(t => t[1] !== color);
                    const mode = rng.int(0, 5);
                    if (mode === 4) return { q: rng.pick(['What does TDD stand for?', 'TDD is short for…']), topic: 'tdd', ans: HW.mc(rng, 'Test-Driven Development', ['Totally Done Developing', 'Test Data Design', 'Type, Debug, Deploy']), sol: 'Test-Driven Development: the tests drive the code, because you write them first.' };
                    if (mode === 5) { const shade = { Red: 'red', Green: 'green', Refactor: 'blue' }[color]; return { q: rng.pick([`In the lesson's TDD table, which step is colored ${shade}?`, `The ${shade} circle in the TDD table marks which step?`]), topic: color, ans: HW.mc(rng, color, others.map(o => o[1]), { inline: true }), sol: `${color} is step ${n}: ${action}` }; }
                    if (mode === 0) return { q: rng.pick([`In TDD, what do you do in the <b>${color}</b> step?`, `What happens during the <b>${color}</b> step of test-driven development?`]), topic: color, ans: HW.mc(rng, action, others.map(o => o[2])), sol: `Step ${n}, ${color}: ${action}` };
                    if (mode === 1) return { q: rng.pick([`Which TDD step is this: "${action}"`, `"${action}" This is which step of TDD?`]), topic: color, ans: HW.mc(rng, color, others.map(o => o[1]), { inline: true }), sol: `Step ${n}, ${color}: ${action}` };
                    if (mode === 2) return { q: rng.pick([`Which step comes ${n === '1' ? 'first' : n === '2' ? 'second' : 'last'} in TDD?`, `Step ${n} of TDD is called…`]), topic: color, ans: HW.mc(rng, color, others.map(o => o[1]), { inline: true }), sol: `The order is Red, Green, Refactor; step ${n} is ${color}.` };
                    return { q: 'Put the TDD steps in order: Refactor, Green, Red.', topic: 'order', ans: HW.seq(['Red', 'Green', 'Refactor']), sol: 'Red (failing test) → Green (make it pass) → Refactor (clean up).' };
                },
            },
            {
                id: 'edge-kind', name: 'Which edge case?', level: 1,
                directions: 'Good tests check tricky edge cases. Which edge case does this assert check?',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const [v, kind] = rng.pick(fn.edges);
                    const line = `assert ${fn.name}(${py(v)}) == ${out(fn, v)}`;
                    const q = rng.pick([`${HW.c(fn.name)} ${fn.desc}.${HW.code(line)}`, `For ${HW.c(fn.name + '(' + fn.params + ')')}, which ${fn.desc}, what does this test check?${HW.code(line)}`]);
                    const wrong = rng.sample(EDGE_KINDS.filter(k => k !== kind && !fn.edges.some(e => e[1] === k)), 3);
                    return { q, topic: fn.name + '-edge', ans: HW.mc(rng, HW.cap(kind), wrong.map(HW.cap), { inline: true }), sol: `${py(v)} is ${kind}: the kind of input where careless code goes wrong.` };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.4)) {
                        const fn = rng.pick(FUNCS);
                        const v = rng.pick([...fn.normal, ...fn.edges.map(e => e[0])]);
                        const right = out(fn, v), t = rng.bool();
                        let claimed = right;
                        if (!t) claimed = typeof fn.f(v) === 'boolean' ? py(!fn.f(v)) : typeof fn.f(v) === 'number' ? (fn.float && fn.float(v) ? pyFloat(fn.f(v) + 1) : py(fn.f(v) + 1)) : py(fn.f(v).toLowerCase() === fn.f(v) ? fn.f(v).toUpperCase() : fn.f(v).toLowerCase());
                        if (!t && claimed === right) claimed = py(fn.f(v) + '?');
                        return { q: `${HW.c(fn.name)} ${fn.desc}. The test ${HW.c(`assert ${fn.name}(${py(v)}) == ${claimed}`)} passes.`, topic: fn.name, ans: HW.tf(t), sol: t ? `${fn.name}(${py(v)}) is ${right}, so the assert is silent.` : `${fn.name}(${py(v)}) is ${right}, not ${claimed}, so the assert fails.`, _py: { src: `${fn.src}\ntry:\n    assert ${fn.name}(${py(v)}) == ${claimed}\n    print("True")\nexcept AssertionError:\n    print("False")`, expect: t ? 'True' : 'False', fill: true } };
                    }
                    const [s, t, why] = rng.pick(FACTS);
                    return { q: s, topic: s, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'count-pass', name: 'How many tests pass?', level: 2,
                directions: 'The program runs each test and counts the passes. Write exactly what it prints.',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const buggy = rng.bool(0.6);
                    const impl = buggy ? fn.bf : fn.f;
                    const inputs = rng.sample([...fn.normal, ...fn.catch, ...fn.safe].filter((x, i, a) => a.findIndex(y => py(y) === py(x)) === i), 3);
                    const tests = inputs.map(v => [py(v), out(fn, v)]);
                    const passed = inputs.filter(v => outJS(fn, impl, v) === out(fn, v)).length;
                    const src = `${buggy ? fn.bug : fn.src}\ntests = [${tests.map(([a, b]) => `(${a}, ${b})`).join(', ')}]\npassed = 0\nfor value, want in tests:\n    try:\n        if ${fn.name}(value) == want:\n            passed += 1\n    except Exception:\n        pass\nprint(passed, "of", len(tests), "passed")`;
                    const expect = `${passed} of 3 passed`;
                    const failing = inputs.filter(v => outJS(fn, impl, v) !== out(fn, v));
                    return { q: `What does this program print?${HW.code(src)}`, topic: fn.name, ans: HW.text(expect, null, { exact: true }), sol: buggy ? (failing.length ? `The function is buggy: it gets ${failing.map(v => `${fn.name}(${py(v)})`).join(' and ')} wrong, so only ${passed} of the 3 expected values match.` : 'The bug does not affect these three inputs, so all 3 tests pass; a good edge-case test would catch it.') : 'The function is correct, so every expected value matches.', _py: { src, expect } };
                },
            },
            {
                id: 'catch-bug', name: 'Which test catches the bug?', level: 2,
                directions: 'The function has a bug. Which assert fails on this code (and would pass on a correct version)?',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const c = rng.pick(fn.catch);
                    const safes = rng.sample(fn.safe, Math.min(3, fn.safe.length));
                    const mk = v => `assert ${fn.name}(${py(v)}) == ${out(fn, v)}`;
                    const should = fn.desc.replace(/^(returns|is|counts|turns)/, m => ({ returns: 'return', is: 'be', counts: 'count', turns: 'turn' })[m]);
                    const choices = [mk(c), ...safes.map(mk)];
                    const idx = [...new Set(choices)];
                    const src = `${fn.bug}\nchecks = [${idx.map(a => JSON.stringify(a.replace(/^assert /, ''))).join(', ')}]\nfailing = []\nfor i, check in enumerate(checks):\n    try:\n        if not eval(check):\n            failing.append(i)\n    except Exception:\n        failing.append(i)\nprint(failing)\n${fn.src}\nfailing = []\nfor i, check in enumerate(checks):\n    try:\n        if not eval(check):\n            failing.append(i)\n    except Exception:\n        failing.append(i)\nprint(failing)`;
                    return {
                        q: rng.pick([`This version of ${HW.c(fn.name)} (which should ${should}) is wrong.${HW.code(fn.bug)}`, `${HW.c(fn.name)} should ${should}, but this code has a bug.${HW.code(fn.bug)}`, `Someone wrote ${HW.c(fn.name)} to ${should}. Which test proves it is broken?${HW.code(fn.bug)}`]), topic: fn.name,
                        ans: HW.mc(rng, HW.c(mk(c)), safes.map(v => HW.c(mk(v)))),
                        sol: outJS(fn, fn.bf, c) === 'ERROR' ? `On this code ${fn.name}(${py(c)}) crashes instead of returning ${out(fn, c)}; the other asserts happen to pass even with the bug.` : `On this code ${fn.name}(${py(c)}) gives ${outJS(fn, fn.bf, c)} instead of ${out(fn, c)}; the other asserts happen to pass even with the bug.`,
                        _py: { src, expect: '[0]\n[]', fill: true, noKey: true },
                    };
                },
            },
            {
                id: 'write-assert', name: 'Write the assert', level: 2,
                directions: 'Write one assert statement that checks the fact.',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const v = rng.pick([...fn.normal, ...fn.edges.map(e => e[0])]);
                    const r = out(fn, v);
                    const main = `assert ${fn.name}(${py(v)}) == ${r}`;
                    const accept = [main, `assert ${r} == ${fn.name}(${py(v)})`, main.replace(/ == /, '=='), main.replace(/, /g, ',')];
                    if (r === 'True') accept.push(`assert ${fn.name}(${py(v)})`, `assert ${fn.name}(${py(v)}) is True`);
                    if (r === 'False') accept.push(`assert not ${fn.name}(${py(v)})`, `assert ${fn.name}(${py(v)}) is False`);
                    const q = rng.pick([`${HW.c(fn.name + '(' + fn.params + ')')} ${fn.desc}. Write a test that ${fn.name}(${py(v)}) gives ${HW.c(r)}.`, `Write an assert promising that ${HW.c(`${fn.name}(${py(v)})`)} equals ${HW.c(r)}.`]);
                    return { q, topic: fn.name, ans: HW.text(main, accept, { exact: true, lines: 1 }), sol: `assert, the call, == and the expected value: a promise that ${fn.name}(${py(v)}) is ${r}.`, _py: { src: `${fn.src}\n${main}\nprint("ok")`, expect: 'ok', fill: true, noKey: true } };
                },
            },
            {
                id: 'edge-pick', name: 'Pick the edge case', level: 2,
                directions: 'Which input is the tricky edge case worth a test of its own?',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const [v, kind] = rng.pick(fn.edges);
                    const normals = rng.sample(fn.normal, 3);
                    const q = rng.pick([`${HW.c(fn.name + '(' + fn.params + ')')} ${fn.desc}. Which input is an edge case?`, `You are testing ${HW.c(fn.name)}, which ${fn.desc}. Which of these inputs is the edge case?`]);
                    return { q, topic: fn.name + '-edge', ans: HW.mc(rng, HW.c(py(v)), normals.map(n => HW.c(py(n))), { inline: true }), sol: `${py(v)} is ${kind}; the others are ordinary inputs that almost any version of the code handles.` };
                },
            },
            {
                id: 'fill', name: 'Fill in the blank', level: 2,
                directions: 'Write what belongs in the blank so the program prints the message.',
                gen(rng) {
                    const kind = rng.int(0, 4);
                    const fn = rng.pick(FUNCS);
                    const v = rng.pick([...fn.normal, ...fn.edges.map(e => e[0])]);
                    const fillItem = (shown, filled, blank, expect, sol, topic, accept) => ({ q: `It should print ${HW.c(expect)}.${HW.code(shown)}`, topic, ans: HW.text(blank, accept || null, { exact: true, lines: 1 }), sol, _py: { src: filled, expect, fill: true, noKey: true } });
                    if (kind === 0) { const base = `${fn.src}\nBLANK ${fn.name}(${py(v)}) == ${out(fn, v)}\nprint("All tests passed!")`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'assert'), 'assert', 'All tests passed!', 'assert is the statement that checks a promise and stops the program if it is broken.', 'f-assert'); }
                    if (kind === 1) { const n = rng.pick([-9, -4, -1, -16]); const base = `def square_root(n):\n    if n < 0:\n        raise ValueError("negative")\n    return n ** 0.5\ntry:\n    square_root(${n})\n    raised = False\nexcept BLANK:\n    raised = True\nassert raised\nprint("Errors handled")`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'ValueError'), 'ValueError', 'Errors handled', 'The function raises ValueError for a negative number, so that is the error the test must catch.', 'f-except'); }
                    if (kind === 2) { const base = `def safe_average(nums):\n    if len(nums) == BLANK:\n        return 0\n    return sum(nums) / len(nums)\nassert safe_average([]) == 0\nassert safe_average([2, 4]) == 3\nprint("All edge cases passed!")`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', '0'), '0', 'All edge cases passed!', 'The empty-list guard checks for a length of 0 before dividing.', 'f-zero'); }
                    if (kind === 3) { const base = `def is_even(n):\n    return n % 2 == BLANK\nassert is_even(4) == True\nassert is_even(7) == False\nassert is_even(0) == True\nprint("Tests passed!")`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', '0'), '0', 'Tests passed!', 'An even number leaves a remainder of 0 when divided by 2.', 'f-even'); }
                    const r = out(fn, v);
                    const base = `${fn.src}\nassert ${fn.name}(${py(v)}) == BLANK\nprint("Green!")`;
                    return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', r), r, 'Green!', `${fn.name}(${py(v)}) returns ${r}, so that is the value the assert must promise.`, 'f-value-' + fn.name, r === 'True' || r === 'False' ? [r] : [r, r.replace(/"/g, "'")]);
                },
            },
            {
                id: 'write-tests', name: 'Write the tests', level: 3,
                directions: 'Write three asserts for the function: two normal cases and the edge case named. Then a print line that only runs if they all pass.',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const [ev, kind] = rng.pick(fn.edges);
                    const normals = rng.sample(fn.normal, 2);
                    const lines = [...normals, ev].map(v => `assert ${fn.name}(${py(v)}) == ${out(fn, v)}`);
                    const model = `${lines.join('\n')}\nprint("All tests passed!")`;
                    return {
                        q: `${HW.c(fn.name + '(' + fn.params + ')')} ${fn.desc}. Edge case to include: <b>${kind}</b>.${HW.code(fn.src)}`, topic: fn.name,
                        ans: HW.open(HW.code(model), ['Three asserts with the right expected values', `One of them uses ${kind}`, 'A final print that only runs if nothing failed'], { lines: 5, grid: true }),
                        _py: { src: `${fn.src}\n${model}`, expect: 'All tests passed!', noKey: true },
                    };
                },
            },
            {
                id: 'fix-bug', name: 'Fix the function', level: 3,
                directions: 'The test fails on this function. Fix the function so the test passes, keeping the test unchanged.',
                gen(rng) {
                    const fn = rng.pick(FUNCS);
                    const c = rng.pick(fn.catch);
                    const test = `assert ${fn.name}(${py(c)}) == ${out(fn, c)}`;
                    const should = fn.desc.replace(/^(returns|is|counts|turns)/, m => ({ returns: 'return', is: 'be', counts: 'count', turns: 'turn' })[m]);
                    return {
                        q: rng.pick([`${HW.c(fn.name)} should ${should}, but this test fails:`, `The test below proves a bug in ${HW.c(fn.name)}, which should ${should}. Fix it:`]) + HW.code(`${fn.bug}\n${test}\nprint("Bug squashed")`), topic: fn.name,
                        ans: HW.open(HW.code(`${fn.src}\n${test}\nprint("Bug squashed")`), ['The function now gives the right answer for the test input', 'Normal cases still work', 'The test line is unchanged'], { lines: 6, grid: true }),
                        _py: { src: `${fn.src}\n${test}\nprint("Bug squashed")`, expect: 'Bug squashed', noKey: true },
                    };
                },
            },
            {
                id: 'tdd-write', name: 'Test first (TDD)', level: 3,
                directions: 'TDD: write two asserts for the function before it exists (Red), then the simplest function that makes them pass (Green).',
                gen(rng) {
                    const [name, params, desc, model, cases] = rng.pick([
                        ['is_positive', 'n', 'is True when n is greater than 0', 'def is_positive(n):\n    return n > 0', [[rng.int(1, 9), 'True'], [-rng.int(1, 9), 'False'], [0, 'False']]],
                        ['triple', 'n', 'returns three times n', 'def triple(n):\n    return n * 3', [[rng.int(1, 9), null], [0, '0'], [-2, '-6']]],
                        ['first_letter', 'word', 'returns the first letter of the word in capitals', 'def first_letter(word):\n    return word[0].upper()', [['"apple"', '"A"'], ['"zoo"', '"Z"'], ['"Kiwi"', '"K"']]],
                        ['smallest', 'nums', 'returns the smallest number in a list', 'def smallest(nums):\n    return min(nums)', [['[4, 2, 9]', '2'], ['[7]', '7'], ['[-3, -8]', '-8']]],
                        ['shout', 'text', 'returns the text in capitals with "!" added', 'def shout(text):\n    return text.upper() + "!"', [['"hi"', '"HI!"'], ['"go"', '"GO!"'], ['""', '"!"']]],
                        ['count_words', 'text', 'returns how many words the text has', 'def count_words(text):\n    return len(text.split())', [['"a big cat"', '3'], ['"hello"', '1'], ['""', '0']]],
                        ['is_teen', 'age', 'is True for ages 13 to 19', 'def is_teen(age):\n    return 13 <= age <= 19', [[13, 'True'], [19, 'True'], [20, 'False'], [12, 'False']]],
                        ['half', 'n', 'returns half of n', 'def half(n):\n    return n / 2', [[8, '4.0'], [5, '2.5'], [0, '0.0']]],
                    ]);
                    const picked = rng.sample(cases, 2).map(([a, b]) => [a, b == null ? String(a * 3) : b]);
                    const asserts = picked.map(([a, b]) => `assert ${name}(${a}) == ${b}`).join('\n');
                    return {
                        q: `Feature: ${HW.c(name + '(' + params + ')')} ${desc}. Write the tests first, then the function.`, topic: name,
                        ans: HW.open(HW.code(`${asserts}\n\n${model}\nprint("Green!")`), ['Two asserts with correct expected values (they would fail with no function: Red)', 'The simplest function that makes them pass (Green)', 'Prints Green! at the end'], { lines: 6, grid: true }),
                        _py: { src: `${model}\n${asserts}\nprint("Green!")`, expect: 'Green!', noKey: true },
                    };
                },
            },
        ],
        assignment: [['assert-pass', 6], ['tdd-order', 2], ['edge-kind', 4], ['tf', 3], ['count-pass', 6], ['catch-bug', 4], ['write-assert', 5], ['edge-pick', 4], ['fill', 6], ['write-tests', 4], ['fix-bug', 3], ['tdd-write', 3]],
    });
})();
