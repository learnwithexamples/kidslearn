/* Homework: Recursion — python/algo-recursion.html
   Base case and recursive case, tracing calls and return values, the call stack,
   spotting broken recursion, Tower of Hanoi, and writing small recursive functions. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyStr = s => JSON.stringify(s);          // "abc" in Python spelling
    const pyList = a => '[' + a.join(', ') + ']';
    const pyBool = b => (b ? 'True' : 'False');
    const WORDS = ['hello', 'python', 'code', 'loop', 'stack', 'tree', 'data', 'byte', 'list', 'node'];
    const PALS = ['racecar', 'level', 'noon', 'kayak', 'refer', 'civic', 'deed', 'stats'];
    const NONPALS = ['python', 'apple', 'robot', 'lever', 'noodle', 'stack', 'moon'];

    // ── The recursive functions of the lesson (and a few cousins) ───────
    // Each: python source, base-case line, recursive-case line, the call used in questions,
    // a JS evaluator (returns the value, or the printed lines for print-functions), and the next call.
    const FNS = [
        {
            name: 'factorial', src: 'def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)',
            base: 'if n == 1:', rec: 'return n * factorial(n - 1)', stop: 'n == 1',
            args: rng => [rng.int(2, 7)], call: a => `factorial(${a[0]})`, next: a => `factorial(${a[0] - 1})`, last: () => 'factorial(1)',
            val: a => { let r = 1; for (let i = 2; i <= a[0]; i++) r *= i; return r; }, calls: a => a[0], shrink: 'n goes down by 1 each call',
        },
        {
            name: 'sum_to', src: 'def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)',
            base: 'if n == 0:', rec: 'return n + sum_to(n - 1)', stop: 'n == 0',
            args: rng => [rng.int(3, 12)], call: a => `sum_to(${a[0]})`, next: a => `sum_to(${a[0] - 1})`, last: () => 'sum_to(0)',
            val: a => a[0] * (a[0] + 1) / 2, calls: a => a[0] + 1, shrink: 'n goes down by 1 each call',
        },
        {
            name: 'power', src: 'def power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)',
            base: 'if exp == 0:', rec: 'return base * power(base, exp - 1)', stop: 'exp == 0',
            args: rng => [rng.int(2, 5), rng.int(2, 5)], call: a => `power(${a[0]}, ${a[1]})`, next: a => `power(${a[0]}, ${a[1] - 1})`, last: a => `power(${a[0]}, 0)`,
            val: a => Math.pow(a[0], a[1]), calls: a => a[1] + 1, shrink: 'exp goes down by 1 each call',
        },
        {
            name: 'count_digits', src: 'def count_digits(n):\n    if n < 10:\n        return 1\n    return 1 + count_digits(n // 10)',
            base: 'if n < 10:', rec: 'return 1 + count_digits(n // 10)', stop: 'n < 10',
            args: rng => [rng.int(10, 99999)], call: a => `count_digits(${a[0]})`, next: a => `count_digits(${Math.floor(a[0] / 10)})`, last: a => `count_digits(${Number(String(a[0])[0])})`,
            val: a => String(a[0]).length, calls: a => String(a[0]).length, shrink: 'n loses its last digit (n // 10) each call',
        },
        {
            name: 'reverse', src: 'def reverse(s):\n    if s == "":\n        return ""\n    return reverse(s[1:]) + s[0]',
            base: 'if s == "":', rec: 'return reverse(s[1:]) + s[0]', stop: 's == ""',
            args: rng => [rng.pick(WORDS)], call: a => `reverse(${pyStr(a[0])})`, next: a => `reverse(${pyStr(a[0].slice(1))})`, last: () => 'reverse("")',
            val: a => a[0].split('').reverse().join(''), calls: a => a[0].length + 1, shrink: 's loses its first letter each call', str: true,
        },
        {
            name: 'fib', src: 'def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)',
            base: 'if n < 2:', rec: 'return fib(n - 1) + fib(n - 2)', stop: 'n < 2',
            args: rng => [rng.int(3, 9)], call: a => `fib(${a[0]})`, next: a => `fib(${a[0] - 1})`, last: () => 'fib(1) or fib(0)',
            val: a => { let x = 0, y = 1; for (let i = 0; i < a[0]; i++) [x, y] = [y, x + y]; return x; },
            calls: a => { const f = n => (n < 2 ? 1 : 1 + f(n - 1) + f(n - 2)); return f(a[0]); }, shrink: 'n goes down by 1 and by 2', twoCalls: true,
        },
        {
            name: 'is_palindrome', src: 'def is_palindrome(word):\n    if len(word) <= 1:\n        return True\n    if word[0] != word[-1]:\n        return False\n    return is_palindrome(word[1:-1])',
            base: 'if len(word) <= 1:', rec: 'return is_palindrome(word[1:-1])', stop: 'len(word) <= 1',
            args: rng => [rng.pick([...PALS, ...NONPALS])], call: a => `is_palindrome(${pyStr(a[0])})`, next: a => (a[0][0] === a[0][a[0].length - 1] ? `is_palindrome(${pyStr(a[0].slice(1, -1))})` : null), last: () => null,
            val: a => a[0] === a[0].split('').reverse().join(''), bool: true,
            calls: a => { let w = a[0], c = 1; while (w.length > 1 && w[0] === w[w.length - 1]) { w = w.slice(1, -1); c++; } return c; }, shrink: 'the word loses its first and last letters',
        },
        {
            name: 'sum_list', src: 'def sum_list(items):\n    if items == []:\n        return 0\n    return items[0] + sum_list(items[1:])',
            base: 'if items == []:', rec: 'return items[0] + sum_list(items[1:])', stop: 'items == []',
            args: rng => [Array.from({ length: rng.int(3, 5) }, () => rng.int(1, 9))], call: a => `sum_list(${pyList(a[0])})`, next: a => `sum_list(${pyList(a[0].slice(1))})`, last: () => 'sum_list([])',
            val: a => a[0].reduce((s, x) => s + x, 0), calls: a => a[0].length + 1, shrink: 'the list loses its first item each call',
        },
        {
            name: 'length', src: 'def length(items):\n    if items == []:\n        return 0\n    return 1 + length(items[1:])',
            base: 'if items == []:', rec: 'return 1 + length(items[1:])', stop: 'items == []',
            args: rng => [Array.from({ length: rng.int(2, 6) }, () => rng.int(1, 9))], call: a => `length(${pyList(a[0])})`, next: a => `length(${pyList(a[0].slice(1))})`, last: () => 'length([])',
            val: a => a[0].length, calls: a => a[0].length + 1, shrink: 'the list loses its first item each call',
        },
        {
            name: 'digit_sum', src: 'def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)',
            base: 'if n < 10:', rec: 'return n % 10 + digit_sum(n // 10)', stop: 'n < 10',
            args: rng => [rng.int(10, 9999)], call: a => `digit_sum(${a[0]})`, next: a => `digit_sum(${Math.floor(a[0] / 10)})`, last: a => `digit_sum(${Number(String(a[0])[0])})`,
            val: a => String(a[0]).split('').reduce((s, d) => s + Number(d), 0), calls: a => String(a[0]).length, shrink: 'n loses its last digit (n // 10) each call',
        },
        {
            name: 'multiply', src: 'def multiply(a, b):\n    if b == 0:\n        return 0\n    return a + multiply(a, b - 1)',
            base: 'if b == 0:', rec: 'return a + multiply(a, b - 1)', stop: 'b == 0',
            args: rng => [rng.int(2, 9), rng.int(2, 6)], call: a => `multiply(${a[0]}, ${a[1]})`, next: a => `multiply(${a[0]}, ${a[1] - 1})`, last: a => `multiply(${a[0]}, 0)`,
            val: a => a[0] * a[1], calls: a => a[1] + 1, shrink: 'b goes down by 1 each call',
        },
        {
            name: 'count_a', src: 'def count_a(s):\n    if s == "":\n        return 0\n    if s[0] == "a":\n        return 1 + count_a(s[1:])\n    return count_a(s[1:])',
            base: 'if s == "":', rec: 'return 1 + count_a(s[1:])', stop: 's == ""',
            args: rng => [rng.pick(['banana', 'alpaca', 'data', 'salad', 'canada', 'papaya', 'llama', 'zebra'])], call: a => `count_a(${pyStr(a[0])})`, next: a => `count_a(${pyStr(a[0].slice(1))})`, last: () => 'count_a("")',
            val: a => a[0].split('').filter(c => c === 'a').length, calls: a => a[0].length + 1, shrink: 's loses its first letter each call',
        },
    ];
    const show = f => (f.str ? pyStr(f.val(f.a)) : f.bool ? pyBool(f.val(f.a)) : String(f.val(f.a)));

    // Loop (non-recursive) look-alikes for "is it recursive?"
    const LOOPS = [
        'def factorial(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result',
        'def sum_to(n):\n    total = 0\n    for i in range(n + 1):\n        total += i\n    return total',
        'def countdown(n):\n    while n > 0:\n        print(n)\n        n -= 1\n    print("Liftoff!")',
        'def power(base, exp):\n    result = 1\n    for i in range(exp):\n        result *= base\n    return result',
        'def count_digits(n):\n    count = 0\n    while n > 0:\n        n = n // 10\n        count += 1\n    return count',
        'def reverse(s):\n    out = ""\n    for ch in s:\n        out = ch + out\n    return out',
        'def length(items):\n    count = 0\n    for item in items:\n        count += 1\n    return count',
        'def digit_sum(n):\n    total = 0\n    while n > 0:\n        total += n % 10\n        n = n // 10\n    return total',
        'def first(items):\n    return items[0]',
        'def double(n):\n    return n * 2',
        'def greet(name):\n    print("Hi, " + name)\n    print("Welcome!")',
        'def is_even(n):\n    return n % 2 == 0',
        'def sum_list(items):\n    total = 0\n    for x in items:\n        total += x\n    return total',
        'def multiply(a, b):\n    total = 0\n    for i in range(b):\n        total += a\n    return total',
        'def count_a(s):\n    count = 0\n    for ch in s:\n        if ch == "a":\n            count += 1\n    return count',
        'def fib(n):\n    a, b = 0, 1\n    for i in range(n):\n        a, b = b, a + b\n    return a',
        'def is_palindrome(word):\n    return word == word[::-1]',
        'def stairs(n):\n    for i in range(n, 0, -1):\n        print("*" * i)',
        'def repeat(word, n):\n    return word * n',
        'def last(items):\n    return items[-1]',
    ];

    const CONCEPTS = [
        ['Recursion is when a function calls itself.', true, 'A recursive function solves a problem by calling itself on a smaller version of it.'],
        ['Every recursive function needs a base case.', true, 'The base case is where the function stops calling itself.'],
        ['The base case is the part where the function calls itself.', false, 'The base case is where it stops; the recursive case calls itself.'],
        ['The recursive case must make the problem smaller.', true, 'Each call must get closer to the base case, or it never stops.'],
        ['A recursive function with no base case crashes with a RecursionError.', true, 'Without a stopping point, Python runs out of stack space.'],
        ['A recursive function with no base case just returns None.', false, 'It never stops calling itself and Python raises RecursionError.'],
        ['Each recursive call waits on the call stack until the call inside it finishes.', true, 'The calls pile up like plates and unwind when the base case returns.'],
        ['The call stack unwinds when the base case returns.', true, 'The deepest call returns first, then each waiting call finishes.'],
        ['factorial(5) is the same as 5 * factorial(4).', true, 'That is the recursive case: n * factorial(n - 1).'],
        ['5! equals 5 × 4 × 3 × 2 × 1 = 120.', true, 'The factorial multiplies all the whole numbers from n down to 1.'],
        ['To trust a recursive function, you must trace every call in your head.', false, 'Check the base case and that each call gets closer to it — then trust it.'],
        ['Recursion works well for problems that contain smaller copies of themselves.', true, 'Trees, factorials and Fibonacci numbers are examples.'],
        ['In countdown(n), the base case is n == 0.', true, 'When n reaches 0 it prints "Liftoff!" and returns.'],
        ['The Fibonacci function in the lesson calls itself twice in its recursive case.', true, 'fib(n) = fib(n - 1) + fib(n - 2).'],
        ['fib(0) = 0 and fib(1) = 1 are the base cases of Fibonacci.', true, 'They are the two starting values.'],
        ['Reversing a string recursively: reverse(s) = reverse(s[1:]) + s[0].', true, 'Reverse the rest, then put the first letter at the end.'],
        ['Reversing a string recursively: reverse(s) = s[0] + reverse(s[1:]).', false, 'That puts the first letter first and returns the string unchanged.'],
        ['A recursive call on n + 1 instead of n − 1 gets closer to a base case of n == 0.', false, 'n grows forever, so the base case is never reached.'],
        ['Russian nesting dolls are a picture of recursion: each doll holds a smaller one until the tiniest one.', true, 'The tiniest doll is the base case.'],
        ['A recursive countdown and a while-loop countdown can print the same thing.', true, 'Most recursive functions can also be written with a loop.'],
        ['Python prints "RecursionError" when the base case is reached.', false, 'Reaching the base case is good — the error happens when it is never reached.'],
        ['In sum_to(n) = n + sum_to(n - 1), the base case sum_to(0) returns 0.', true, 'Adding up no numbers gives 0.'],
        ['When the base case is wrong, every answer built on it can be wrong.', true, 'Each call adds to the result of the smaller call.'],
        ['The last call made in factorial(4) is factorial(1).', true, 'factorial(4) → factorial(3) → factorial(2) → factorial(1), the base case.'],
        ['factorial(3) = 3 * (2 * 1) = 6.', true, 'Unwinding: factorial(3) = 3 * factorial(2) = 3 * (2 * factorial(1)).'],
        ['A function that calls a different function is called recursive.', false, 'Recursive means it calls itself.'],
        ['Printing n before the recursive call and printing n after it give the same output.', false, 'Printing after the call reverses the order (the deepest call prints first).'],
        ['count_digits(n) shrinks n with n // 10 until n is below 10.', true, 'n // 10 removes the last digit.'],
        ['The Tower of Hanoi with 3 discs takes exactly 7 moves.', true, 'n discs take 2ⁿ − 1 moves: 2³ − 1 = 7.'],
        ['The Tower of Hanoi with 4 discs takes 8 moves.', false, 'It takes 2⁴ − 1 = 15 moves.'],
        ['Recursion means the problem must get bigger each call.', false, 'The problem must get smaller, toward the base case.'],
        ['A base case can also print something instead of returning a value.', true, 'countdown(0) prints "Liftoff!" and returns.'],
    ];

    const TASKS = [
        ['factorial(n)', 'returns n × (n − 1) × … × 1 recursively; factorial(1) is 1', [['5', 120], ['4', 24], ['6', 720]], 'def factorial(n):\n    if n == 1:\n        return 1\n    return n * factorial(n - 1)'],
        ['sum_to(n)', 'returns 1 + 2 + … + n recursively; sum_to(0) is 0', [['5', 15], ['10', 55], ['3', 6]], 'def sum_to(n):\n    if n == 0:\n        return 0\n    return n + sum_to(n - 1)'],
        ['power(base, exp)', 'returns base to the power exp without using **; anything to the power 0 is 1', [['2, 10', 1024], ['5, 3', 125], ['3, 4', 81]], 'def power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)'],
        ['count_digits(n)', 'returns how many digits n has, without turning it into text; a number below 10 has 1 digit', [['4720', 4], ['7', 1], ['1000000', 7]], 'def count_digits(n):\n    if n < 10:\n        return 1\n    return 1 + count_digits(n // 10)'],
        ['reverse(s)', 'returns the string backwards: the reverse of the rest, then the first letter', [['"hello"', '"olleh"'], ['"abc"', '"cba"'], ['"stack"', '"kcats"']], 'def reverse(s):\n    if s == "":\n        return ""\n    return reverse(s[1:]) + s[0]'],
        ['countdown(n)', 'prints n, n − 1, … 1 one per line and then prints Go! (no loop)', [['3', 'the lines 3, 2, 1, Go!'], ['5', 'the lines 5, 4, 3, 2, 1, Go!'], ['2', 'the lines 2, 1, Go!']], 'def countdown(n):\n    if n == 0:\n        print("Go!")\n        return\n    print(n)\n    countdown(n - 1)'],
        ['fib(n)', 'returns the n-th Fibonacci number; fib(0) = 0, fib(1) = 1, and fib(n) = fib(n − 1) + fib(n − 2)', [['6', 8], ['7', 13], ['10', 55]], 'def fib(n):\n    if n == 0:\n        return 0\n    if n == 1:\n        return 1\n    return fib(n - 1) + fib(n - 2)'],
        ['is_palindrome(word)', 'returns True if the word reads the same backwards (first and last letters match and the middle is a palindrome)', [['"level"', 'True'], ['"python"', 'False'], ['"noon"', 'True']], 'def is_palindrome(word):\n    if len(word) <= 1:\n        return True\n    if word[0] != word[-1]:\n        return False\n    return is_palindrome(word[1:-1])'],
        ['sum_list(items)', 'returns the sum of a list recursively: the first item plus the sum of the rest; an empty list sums to 0', [['[1, 2, 3]', 6], ['[5, 5, 5, 5]', 20], ['[]', 0]], 'def sum_list(items):\n    if items == []:\n        return 0\n    return items[0] + sum_list(items[1:])'],
        ['length(items)', 'returns how many items a list has without using len(): 1 plus the length of the rest', [['[4, 8, 15]', 3], ['[]', 0], ['[1, 1, 1, 1, 1]', 5]], 'def length(items):\n    if items == []:\n        return 0\n    return 1 + length(items[1:])'],
        ['digit_sum(n)', 'returns the sum of the digits of n recursively (use n % 10 and n // 10)', [['472', 13], ['9', 9], ['1005', 6]], 'def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)'],
        ['count_up(n)', 'prints the numbers 1 to n one per line, using recursion and no loop (hint: recurse first, then print)', [['3', 'the lines 1, 2, 3'], ['4', 'the lines 1, 2, 3, 4'], ['2', 'the lines 1, 2']], 'def count_up(n):\n    if n == 0:\n        return\n    count_up(n - 1)\n    print(n)'],
        ['multiply(a, b)', 'returns a × b using only addition: a + multiply(a, b − 1), and multiply(a, 0) is 0', [['3, 4', 12], ['7, 2', 14], ['5, 0', 0]], 'def multiply(a, b):\n    if b == 0:\n        return 0\n    return a + multiply(a, b - 1)'],
        ['repeat(word, n)', 'returns word written n times in a row, recursively; repeat(word, 0) is the empty string', [['"ab", 3', '"ababab"'], ['"x", 4', '"xxxx"'], ['"hi", 1', '"hi"']], 'def repeat(word, n):\n    if n == 0:\n        return ""\n    return word + repeat(word, n - 1)'],
    ];

    // Tower of Hanoi moves for n discs (the lesson's function).
    function hanoi(n, a, b, c, out) { if (n === 0) return; hanoi(n - 1, a, c, b, out); out.push([n, a, c]); hanoi(n - 1, b, a, c, out); return out; }
    const HANOI_SRC = 'def hanoi(n, source, helper, target):\n    if n == 0:\n        return\n    hanoi(n - 1, source, target, helper)\n    print(f"Move disc {n} from {source} to {target}")\n    hanoi(n - 1, helper, source, target)\n';

    HW.register({
        id: 'python/algo-recursion',
        subject: 'Python', icon: '🔁', title: 'Recursion',
        page: 'python/algo-recursion.html',
        color: '#7048e8',
        reminder: 'Every recursive function needs a base case (where it stops) and a recursive case (where it calls itself on a smaller problem).',
        practice: [
            {
                id: 'parts', name: 'Base case and recursive case', level: 1,
                directions: 'Look at the function and answer the question about its parts.',
                gen(rng) {
                    const f = rng.pick(FNS);
                    const kind = f.bool ? rng.int(1, 3) : rng.int(0, 3);   // is_palindrome has two early returns — skip 'which line is the base case'
                    const lines = f.src.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('def'));
                    const line = s => C(s);
                    if (kind === 0) return { q: `${CODE(f.src)}Which line is the <b>base case</b> check?`, topic: f.name, ans: HW.mc(rng, line(f.base), lines.filter(l => l !== f.base && !l.startsWith('return ' + (f.base.includes('== 1') ? '1' : '0')) && l !== 'return True').slice(0, 3).map(line)), sol: `${f.base} is where the function stops calling itself.` };
                    if (kind === 1) return { q: `${CODE(f.src)}Which line is the <b>recursive case</b>?`, topic: f.name, ans: HW.mc(rng, line(f.rec), lines.filter(l => l !== f.rec).slice(0, 3).map(line)), sol: `That line calls ${f.name} again on a smaller problem.` };
                    if (kind === 2) return { q: `${CODE(f.src)}When does ${C(f.name)} <b>stop</b> calling itself?`, topic: f.name, ans: HW.mc(rng, `when ${C(f.stop)}`, rng.sample(FNS.filter(g => g.stop !== f.stop), 3).map(g => `when ${C(g.stop)}`)), sol: `The base case is reached when ${f.stop}.` };
                    return { q: `${CODE(f.src)}How does each call make the problem <b>smaller</b>?`, topic: f.name, ans: HW.mc(rng, f.shrink, rng.sample([...new Set(FNS.filter(g => g.shrink !== f.shrink).map(g => g.shrink))], 3)), sol: `Each call gets closer to the base case because ${f.shrink}.` };
                },
            },
            {
                id: 'is-recursive', name: 'Recursive or not?', level: 1,
                directions: 'Is the function recursive (does it call itself)?',
                gen(rng) {
                    if (rng.bool()) { const f = rng.pick(FNS); return { q: CODE(f.src), topic: f.name, ans: HW.tf(true), sol: `Yes — ${f.name} calls itself in the line ${C(f.rec)}.` }; }
                    const src = rng.pick(LOOPS);
                    const loop = /for |while /.test(src);
                    return { q: CODE(src), topic: src.split('\n')[0], ans: HW.tf(false), sol: loop ? 'No — it uses a loop instead of calling itself.' : 'No — it never calls itself.' };
                },
            },
            {
                id: 'next-call', name: 'The next call', level: 1,
                directions: 'Follow the recursive case one step.',
                gen(rng) {
                    const f = rng.pick(FNS.filter(g => !g.twoCalls && !g.bool));
                    const a = f.args(rng);
                    const N = f.name, S = pyStr, L = pyList;
                    // Tempting wrong calls on the same function: unchanged, shrunk too much, or grown.
                    const wrongNext = {
                        factorial: n => [`${N}(${n})`, `${N}(${n + 1})`, `${N}(${n - 2})`], sum_to: n => [`${N}(${n})`, `${N}(${n + 1})`, `${N}(${n - 2})`],
                        count_digits: n => [`${N}(${n})`, `${N}(${n - 1})`, `${N}(${Math.floor(n / 100)})`], digit_sum: n => [`${N}(${n})`, `${N}(${n - 1})`, `${N}(${n % 10})`],
                        power: (b, e) => [`${N}(${b}, ${e})`, `${N}(${b - 1}, ${e})`, `${N}(${b}, ${e + 1})`], multiply: (x, y) => [`${N}(${x}, ${y})`, `${N}(${x - 1}, ${y})`, `${N}(${x}, ${y + 1})`],
                        reverse: w => [`${N}(${S(w)})`, `${N}(${S(w.slice(0, -1))})`, `${N}(${S(w.slice(2))})`], count_a: w => [`${N}(${S(w)})`, `${N}(${S(w.slice(0, -1))})`, `${N}(${S(w.slice(2))})`],
                        sum_list: l => [`${N}(${L(l)})`, `${N}(${L(l.slice(0, -1))})`, `${N}(${L(l.slice(2))})`], length: l => [`${N}(${L(l)})`, `${N}(${L(l.slice(0, -1))})`, `${N}(${L(l.slice(2))})`],
                    };
                    const wrongLast = {
                        factorial: n => [`${N}(0)`, `${N}(2)`, `${N}(${n})`], sum_to: n => [`${N}(1)`, `${N}(-1)`, `${N}(${n})`],
                        count_digits: n => [`${N}(0)`, `${N}(${n})`, `${N}(${Math.floor(n / 10)})`], digit_sum: n => [`${N}(0)`, `${N}(${n})`, `${N}(${Math.floor(n / 10)})`],
                        power: (b, e) => [`${N}(${b}, 1)`, `${N}(0, 0)`, `${N}(${b}, ${e})`], multiply: (x, y) => [`${N}(${x}, 1)`, `${N}(0, 0)`, `${N}(${x}, ${y})`],
                        reverse: w => [`${N}(${S(w[w.length - 1])})`, `${N}(${S(w[0])})`, `${N}(${S(w)})`], count_a: w => [`${N}(${S(w[w.length - 1])})`, `${N}(${S(w[0])})`, `${N}(${S(w)})`],
                        sum_list: l => [`${N}([${l[l.length - 1]}])`, `${N}([${l[0]}])`, `${N}(${L(l)})`], length: l => [`${N}([${l[l.length - 1]}])`, `${N}([${l[0]}])`, `${N}(${L(l)})`],
                    };
                    if (rng.bool(0.6)) {
                        const right = f.next(a);
                        return { q: `${CODE(f.src)}We call ${C(f.call(a))}. What is the very next recursive call it makes?`, topic: f.name, ans: HW.mc(rng, C(right), wrongNext[N](...a).filter(w => w !== right).map(C)), sol: `${HW.cap(f.shrink)}, so ${f.call(a)} calls ${right}.` };
                    }
                    const right = f.last(a);
                    return { q: `${CODE(f.src)}We call ${C(f.call(a))}. Which call finally hits the <b>base case</b>?`, topic: f.name, ans: HW.mc(rng, C(right), wrongLast[N](...a).filter(w => w !== right).map(C)), sol: `The calls shrink until ${f.stop}: that is ${right}.` };
                },
            },
            {
                id: 'concepts', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(CONCEPTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'trace-value', name: 'What does it return?', level: 2,
                directions: 'Work out the value the call returns. Trust the smaller call: it returns the right answer.',
                gen(rng) {
                    const f = rng.pick(FNS);
                    const a = f.args(rng);
                    const v = f.val(a);
                    const shown = f.str ? v : f.bool ? pyBool(v) : String(v);
                    const sol = f.name === 'factorial' ? `${a[0]}! = ${Array.from({ length: a[0] }, (_, i) => a[0] - i).join(' × ')} = ${v}.`
                        : f.name === 'sum_to' ? `1 + 2 + … + ${a[0]} = ${v}.`
                        : f.name === 'power' ? `${a[0]} multiplied by itself ${a[1]} times is ${v}.`
                        : f.name === 'count_digits' ? `${a[0]} has ${v} digits; each call strips one digit.`
                        : f.name === 'reverse' ? `The reverse of the rest, then the first letter: "${v}".`
                        : f.name === 'fib' ? `The Fibonacci numbers go 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55; fib(${a[0]}) = ${v}.`
                        : f.name === 'is_palindrome' ? (v ? `"${a[0]}" reads the same backwards, so every first/last pair matches.` : `The letters ${a[0][0]} and ${a[0][a[0].length - 1]} do not match, so it returns False.`)
                        : f.name === 'sum_list' ? `${a[0].join(' + ')} = ${v}.`
                        : f.name === 'length' ? `Each call adds 1 for one item: ${v} items.`
                        : f.name === 'digit_sum' ? `${String(a[0]).split('').join(' + ')} = ${v}.`
                        : f.name === 'multiply' ? `${a[0]} added ${a[1]} times is ${v}.`
                        : `"${a[0]}" has ${v} letter a's; each a adds 1.`;
                    return { q: `${CODE(f.src)}What does ${C(f.call(a))} return?`, topic: f.name, ans: HW.text(shown, f.str ? [shown, `"${shown}"`, `'${shown}'`] : [shown]), sol, py: `${f.src}\nprint(${f.call(a)})`, expect: f.str ? v : shown };
                },
            },
            {
                id: 'trace-print', name: 'What does this print?', level: 2,
                directions: 'Write the exact output, one line per print.',
                gen(rng) {
                    const n = rng.int(2, 5), word = rng.pick(['Go!', 'Liftoff!', 'Done!', 'Blast off!']), star = rng.pick(['*', '#', '+']);
                    const kind = rng.int(0, 6);
                    let src, out, why;
                    if (kind === 0) { src = `def countdown(n):\n    if n == 0:\n        print("${word}")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(${n})`; out = [...Array.from({ length: n }, (_, i) => n - i), word]; why = 'Each call prints n before calling itself, and the base case prints the message.'; }
                    else if (kind === 1) { src = `def count_up(n):\n    if n == 0:\n        return\n    count_up(n - 1)\n    print(n)\n\ncount_up(${n})`; out = Array.from({ length: n }, (_, i) => i + 1); why = 'The print comes after the recursive call, so the deepest call (n = 1) prints first.'; }
                    else if (kind === 2) { src = `def stairs(n):\n    if n == 0:\n        return\n    print("${star}" * n)\n    stairs(n - 1)\n\nstairs(${n})`; out = Array.from({ length: n }, (_, i) => star.repeat(n - i)); why = 'Each call prints n symbols and then calls itself with n − 1.'; }
                    else if (kind === 3) { src = `def stairs(n):\n    if n == 0:\n        return\n    stairs(n - 1)\n    print("${star}" * n)\n\nstairs(${n})`; out = Array.from({ length: n }, (_, i) => star.repeat(i + 1)); why = 'Printing after the recursive call reverses the order: the smallest line comes first.'; }
                    else if (kind === 4) { src = `def echo(n):\n    if n == 0:\n        print("middle")\n        return\n    print("in", n)\n    echo(n - 1)\n    print("out", n)\n\necho(${n})`; out = [...Array.from({ length: n }, (_, i) => `in ${n - i}`), 'middle', ...Array.from({ length: n }, (_, i) => `out ${i + 1}`)]; why = 'The "in" lines print going down the stack, then the stack unwinds and the "out" lines print in reverse.'; }
                    else if (kind === 5) { const w = rng.pick(['Hi', 'Hello', 'Hey', 'Yo']); src = `def say(n):\n    if n == 0:\n        return\n    print("${w}", n)\n    say(n - 1)\n\nsay(${n})\nprint("end")`; out = [...Array.from({ length: n }, (_, i) => `${w} ${n - i}`), 'end']; why = 'The function prints n lines counting down; "end" prints after the whole recursion is finished.'; }
                    else { const w = rng.pick(WORDS).slice(0, rng.int(3, 4)); src = `def spell(s):\n    if s == "":\n        return\n    print(s)\n    spell(s[1:])\n\nspell("${w}")`; out = Array.from({ length: w.length }, (_, i) => w.slice(i)); why = 'Each call prints the string, then calls itself without the first letter.'; }
                    const text = out.join('\n');
                    return { q: CODE(src), topic: 'p' + kind, ans: HW.text(text, [text], { exact: true }), sol: why, py: src, expect: text };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 2,
                directions: 'Something is wrong with this recursive function (or maybe nothing is). Choose the best description.',
                gen(rng) {
                    const f = rng.pick(FNS.filter(g => ['factorial', 'sum_to', 'power', 'count_digits', 'reverse', 'multiply', 'length', 'sum_list'].includes(g.name)));
                    const a = f.args(rng);
                    const OPTS = ['There is no base case, so it never stops (RecursionError).', 'The recursive call does not make the problem smaller, so it never stops.', 'The recursive case forgets to return its result.', 'The base case returns the wrong value, so every answer is wrong.', 'Nothing — it works.'];
                    const kind = rng.int(0, 4);
                    let src = f.src, why;
                    if (kind === 0) { const ls = f.src.split('\n'); src = [ls[0], ...ls.slice(3)].join('\n'); why = `Without ${C(f.base)} the function calls itself forever.`; }
                    else if (kind === 1) { src = f.src.replace(f.rec, f.rec.replace(/ - 1\)| \/\/ 10\)|\[1:\]\)/, ')')); if (src === f.src) throw new Error('fix-bug: could not break ' + f.name); why = `The call passes the same argument, so it never gets closer to ${f.stop}.`; }
                    else if (kind === 2) { src = f.src.replace(f.rec, f.rec.replace('return ', '')); why = 'Without return, the recursive case gives back None instead of the value.'; }
                    else if (kind === 3) { src = f.src.replace(/return (1|0|"")\n/, (m, v) => `return ${v === '1' ? '0' : v === '0' ? '1' : '"x"'}\n`); why = 'The base case value is the foundation every other call builds on.'; }
                    else why = `Base case ${C(f.base)} and a shrinking recursive call — it is correct.`;
                    return { q: `${CODE(src)}We call ${C(f.call(a))}.`, topic: f.name, ans: HW.mc(rng, OPTS[kind], OPTS.filter((o, i) => i !== kind)), sol: why };
                },
            },
            {
                id: 'calls', name: 'Count the calls', level: 2,
                directions: 'How many times is the function called in total, counting the first call?',
                gen(rng) {
                    const f = rng.pick(FNS.filter(g => g.name !== 'fib' || true));
                    const a = f.name === 'fib' ? [rng.int(2, 6)] : f.args(rng);
                    const v = f.calls(a);
                    const why = f.twoCalls ? `fib calls itself twice, so the calls branch out: fib(${a[0]}) makes ${v} calls in total.`
                        : f.bool ? (f.val(a) ? `The word shrinks by two letters per call until 0 or 1 letters are left.` : `It stops early as soon as the first and last letters differ.`)
                        : `${f.shrink.charAt(0).toUpperCase() + f.shrink.slice(1)}, from ${f.call(a)} down to the base case: ${v} calls.`;
                    const py = `${f.src}\ncalls = 0\n_orig = ${f.name}\ndef ${f.name}(*args):\n    global calls\n    calls += 1\n    return _orig(*args)\n${f.call(a)}\nprint(calls)`;
                    return { q: `${CODE(f.src)}We run ${C(f.call(a))}.`, topic: f.name, ans: num(v), sol: why, py, expect: String(v) };
                },
            },
            {
                id: 'hanoi', name: 'Tower of Hanoi', level: 3,
                directions: 'The lesson\'s hanoi(n, "A", "B", "C") prints one line per move. Answer about its output.',
                gen(rng) {
                    const n = rng.int(2, 5);
                    const moves = hanoi(n, 'A', 'B', 'C', []);
                    const kind = rng.int(0, 2);
                    const line = m => `Move disc ${m[0]} from ${m[1]} to ${m[2]}`;
                    const py = k => `${HANOI_SRC}\nimport io, contextlib\nbuf = io.StringIO()\nwith contextlib.redirect_stdout(buf):\n    hanoi(${n}, "A", "B", "C")\nlines = buf.getvalue().splitlines()\nprint(${k === null ? 'len(lines)' : `lines[${k}]`})`;
                    if (kind === 0) return { q: `${CODE(HANOI_SRC.trim())}How many moves does ${C(`hanoi(${n}, "A", "B", "C")`)} print?`, topic: `n${n}`, ans: num(moves.length), sol: `n discs need 2ⁿ − 1 moves: 2^${n} − 1 = ${moves.length}.`, py: py(null), expect: String(moves.length) };
                    const k = kind === 1 ? 0 : rng.int(1, moves.length - 1);
                    const m = moves[k];
                    return { q: `${CODE(HANOI_SRC.trim())}What is line ${k + 1} of the output of ${C(`hanoi(${n}, "A", "B", "C")`)}?`, topic: `n${n}m${k}`,
                        ans: HW.text(line(m), [line(m), `disc ${m[0]} from ${m[1]} to ${m[2]}`, `${m[0]} from ${m[1]} to ${m[2]}`, `${m[0]} ${m[1]} ${m[2]}`, `${m[0]}, ${m[1]}, ${m[2]}`], { lines: 1 }),
                        sol: k === 0 ? `The first move is always disc 1; it goes to C when n is odd and to B when n is even.` : `Move ${k + 1}: disc ${m[0]} moves from ${m[1]} to ${m[2]} (every odd move is disc 1).`,
                        py: py(k), expect: line(m) };
                },
            },
            {
                id: 'mystery', name: 'Mystery function', level: 3,
                directions: 'This function was not in the lesson. Trace it carefully and write what the call returns.',
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let src, call, v, why;
                    if (kind === 0) { const n = rng.int(2, 6); src = 'def m(n):\n    if n == 0:\n        return 1\n    return 2 * m(n - 1) + 1'; call = `m(${n})`; v = Math.pow(2, n + 1) - 1; why = `m(0)=1, m(1)=3, m(2)=7, … each step doubles and adds 1: m(${n}) = ${v}.`; }
                    else if (kind === 1) { const n = rng.pick([5, 8, 12, 16, 20, 31, 40, 64, 100]); let x = n, c = 0; while (x > 0) { x = Math.floor(x / 2); c++; } src = 'def m(n):\n    if n == 0:\n        return 0\n    return 1 + m(n // 2)'; call = `m(${n})`; v = c; why = `It counts how many times ${n} can be halved before reaching 0: ${c}.`; }
                    else if (kind === 2) { const a = Array.from({ length: rng.int(3, 5) }, () => rng.int(1, 9)); src = 'def m(items):\n    if len(items) == 1:\n        return items[0]\n    rest = m(items[1:])\n    if items[0] > rest:\n        return items[0]\n    return rest'; call = `m(${pyList(a)})`; v = Math.max(...a); why = `It compares the first item with the biggest of the rest — so it returns the maximum, ${v}.`; }
                    else if (kind === 3) { const n = rng.int(3, 7); src = 'def m(n):\n    if n <= 1:\n        return n\n    return m(n - 1) + n * n'; call = `m(${n})`; v = 0; for (let i = 1; i <= n; i++) v += i * i; why = `It adds the squares 1² + 2² + … + ${n}² = ${v}.`; }
                    else if (kind === 4) { const w = rng.pick(['hello', 'banana', 'noon', 'coffee', 'book', 'little', 'puppy', 'green']); src = 'def m(s):\n    if len(s) < 2:\n        return 0\n    if s[0] == s[1]:\n        return 1 + m(s[1:])\n    return m(s[1:])'; call = `m("${w}")`; v = 0; for (let i = 0; i + 1 < w.length; i++) if (w[i] === w[i + 1]) v++; why = `It counts neighbouring letters that are the same: "${w}" has ${v} such pair${v === 1 ? '' : 's'}.`; }
                    else { const n = rng.int(3, 8); src = 'def m(n):\n    if n == 0:\n        return ""\n    return m(n - 1) + str(n % 2)'; call = `m(${n})`; v = ''; for (let i = 1; i <= n; i++) v += String(i % 2); why = `It builds a string of n % 2 for n = 1 … ${n}: ${v}.`; }
                    const shown = String(v);
                    return { q: `${CODE(src)}What does ${C(call)} return?`, topic: 'm' + kind, ans: HW.text(shown, kind === 5 ? [shown, `"${shown}"`] : [shown]), sol: why, py: `${src}\nprint(${call})`, expect: shown };
                },
            },
            {
                id: 'write', name: 'Write the recursive function', level: 3,
                directions: 'Write the function in the box using recursion (no loops). Mark the base case with a comment.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    const prints = /^the lines/.test(String(res));
                    return { q: `Write ${C(sig)} that ${does}. ${C(`${fn}(${arg})`)} should ${prints ? 'print ' + res : 'return ' + C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), ['Has a base case that stops the recursion', 'The recursive call works on a smaller problem', `${fn}(${arg}) gives ${res}`], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['parts', 4], ['is-recursive', 3], ['next-call', 5], ['concepts', 3], ['trace-value', 8], ['trace-print', 7], ['fix-bug', 5], ['calls', 5], ['hanoi', 3], ['mystery', 3], ['write', 4]],
    });
})();
