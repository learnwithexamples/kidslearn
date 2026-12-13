/* Homework: Stacks & Queues — python/algo-stacks-queues.html
   LIFO vs FIFO, append/pop and deque/popleft, tracing operations, balanced brackets,
   choosing the right structure, hot potato, postfix maths, and writing small stack/queue programs. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyStrList = a => '[' + a.map(w => `'${w}'`).join(', ') + ']';
    const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const NAMES = ['Ana', 'Ben', 'Cy', 'Dee', 'Eli', 'Fay', 'Gus', 'Ida', 'Jo', 'Kim', 'Lev', 'Mia', 'Ned', 'Ola'];
    const ACTIONS = ['circle', 'square', 'line', 'star', 'erase', 'fill', 'text', 'arrow'];
    const WORDS = ['stack', 'queue', 'python', 'code', 'print', 'loop', 'deque', 'list', 'push', 'data'];

    // A random mixed sequence of pushes/pops; returns ops, the final container and what came out.
    function script(rng, kind, n = rng.int(5, 7)) {
        const vals = rng.shuffle(kind === 'letters' ? LETTERS : NAMES).slice(0, 6);
        const ops = []; let k = 0;
        const st = [], qu = [], outS = [], outQ = [];
        for (let i = 0; i < n; i++) {
            const canPop = st.length > 0 && i > 0;
            if (canPop && rng.bool(0.4) && k >= 2) {
                ops.push('pop');
                outS.push(st.pop()); outQ.push(qu.shift());
            } else {
                if (k >= vals.length) break;
                ops.push(vals[k]); st.push(vals[k]); qu.push(vals[k]); k++;
            }
        }
        return { ops, stack: st, queue: qu, outS, outQ, pushes: ops.filter(o => o !== 'pop') };
    }
    const stackCode = (ops, v = 'stack') => ops.map(o => (o === 'pop' ? `${v}.pop()` : `${v}.append("${o}")`)).join('\n');
    const queueCode = (ops, v = 'queue') => ops.map(o => (o === 'pop' ? `${v}.popleft()` : `${v}.append("${o}")`)).join('\n');

    function balanced(text) {
        // Mirrors the lesson's is_balanced; `max` is the deepest the stack gets (scanning the whole text, as the counting program does).
        let depth = 0, max = 0, early = false;
        for (const ch of text) { if (ch === '(') { depth++; max = Math.max(max, depth); } else if (ch === ')') { if (depth === 0) early = true; else depth--; } }
        return { ok: !early && depth === 0, max, early, left: depth };
    }
    const BALANCED_SRC = 'def is_balanced(text):\n    stack = []\n    for ch in text:\n        if ch == "(":\n            stack.append(ch)\n        elif ch == ")":\n            if not stack:\n                return False\n            stack.pop()\n    return len(stack) == 0';
    const BRACKETS = ['(())', '(()())', '()()', '((()))', '(()', '())', ')(', '(()))', '((())', '()(())', '(((', ')))', '()', '(())()', '())(()', '(()(()))', '(a + b)', '((a + b) * c)', '(a + b))', '((a)', 'f(g(x))', 'f(g(x)))'];

    function postfix(tokens) {
        const st = []; const trace = [];
        for (const t of tokens) {
            if ('+-*/'.includes(t)) { const b = st.pop(), a = st.pop(); st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.floor(a / b)); }
            else st.push(Number(t));
            trace.push(st.slice());
        }
        return { value: st[0], trace };
    }
    const POSTFIX_SRC = 'stack = []\nfor token in expression.split():\n    if token in "+-*/":\n        b = stack.pop()\n        a = stack.pop()\n        if token == "+":\n            stack.append(a + b)\n        elif token == "-":\n            stack.append(a - b)\n        elif token == "*":\n            stack.append(a * b)\n        else:\n            stack.append(a // b)\n    else:\n        stack.append(int(token))\nprint(stack.pop())';
    function randomPostfix(rng) {
        // (a op b) op2 c  or  a op (b op2 c), small positive results, integer division only when exact
        const a = rng.int(2, 9), b = rng.int(2, 9), c = rng.int(2, 9);
        const ops = ['+', '-', '*'];
        const o1 = rng.pick(ops), o2 = rng.pick(ops);
        const form = rng.int(0, 1);
        const tokens = form === 0 ? [a, b, o1, c, o2] : [a, b, c, o1, o2];
        const { value, trace } = postfix(tokens.map(String));
        if (value < 0 || value > 200) return randomPostfix(rng);
        return { tokens: tokens.map(String), value, trace, firstOp: form === 0 ? 2 : 3, infix: form === 0 ? `(${a} ${o1} ${b}) ${o2} ${c}` : `${a} ${o2} (${b} ${o1} ${c})` };
    }

    function hotPotato(kids, passes) {
        const q = kids.slice(); const out = [];
        while (q.length > 1) { for (let i = 0; i < passes; i++) q.push(q.shift()); out.push(q.shift()); }
        return { out, winner: q[0] };
    }

    const FACTS = [
        ['A stack is LIFO: the last item in is the first one out.', true, 'Like a pile of plates — you take the top one, which was added last.'],
        ['A queue is FIFO: the first item in is the first one out.', true, 'Like a line at a store — first to arrive, first served.'],
        ['A stack is FIFO.', false, 'A stack is LIFO (last in, first out); a queue is FIFO.'],
        ['A queue is LIFO.', false, 'A queue is FIFO (first in, first out); a stack is LIFO.'],
        ['In Python a plain list works as a stack: append() to push, pop() to remove the top.', true, 'Both work on the end of the list in O(1).'],
        ['pop() with no argument removes the last item of a list.', true, 'That is the top of the stack.'],
        ['For a queue, use deque from the collections module.', true, 'deque gives O(1) popleft().'],
        ['popleft() removes an item from the front of a deque.', true, 'That is how a queue serves the first item.'],
        ['list.pop(0) is O(1).', false, 'Removing from the front of a list is O(n): every other item shifts over.'],
        ['list.pop(0) is O(n) because Python shifts every remaining item.', true, 'That is why deque is used for queues.'],
        ['A deque removes from the front in O(1).', true, 'deque means double-ended queue; both ends are fast.'],
        ['Undo (Ctrl+Z) works like a stack.', true, 'The most recent action is undone first — LIFO.'],
        ["The browser's Back button works like a queue.", false, 'Back returns to the most recent page first — that is a stack.'],
        ['A printer that prints documents in the order they arrived uses a queue.', true, 'First document in, first document printed — FIFO.'],
        ['The function call stack in recursion is a stack.', true, 'The most recent call finishes first.'],
        ['A stack adds and removes at the same end.', true, 'Push and pop both work on the top.'],
        ['A queue adds at the back and removes at the front.', true, 'Enqueue at the back, dequeue at the front.'],
        ['Pushing "a", "b", "c" onto a stack and popping three times prints c, b, a.', true, 'Last in, first out.'],
        ['Adding "a", "b", "c" to a queue and removing three times gives a, b, c.', true, 'First in, first out.'],
        ['Both stacks and queues can add and remove in O(1) when used correctly.', true, 'List for a stack, deque for a queue.'],
        ['You must write from collections import deque before using deque.', true, 'deque lives in the collections module.'],
        ['A queue with deque uses append() to add at the back.', true, 'Same method name as a list.'],
        ['Popping from an empty list raises an error.', true, 'There is nothing to remove — IndexError.'],
        ['Checking balanced brackets with a stack: push every "(" and pop one for every ")".', true, 'Balanced if you never pop an empty stack and the stack ends empty.'],
        ['In the bracket checker, finding ")" when the stack is empty means the text is not balanced.', true, 'There is no matching "(".'],
        ['A ticket line at a cinema is like a stack.', false, 'People are served in arrival order — a queue.'],
        ['Breadth-first search uses a queue.', true, 'The lesson mentions queues power BFS.'],
        ['The item removed by pop() is the one that was added most recently.', true, 'That is LIFO.'],
        ['deque stands for "double-ended queue".', true, 'It is fast at both ends.'],
        ['A stack of pancakes is a picture of LIFO.', true, 'You eat the top pancake, which was put down last.'],
    ];

    const JOBS = [
        ['Undo the most recent edit in a drawing app.', 'Stack', 'The newest action must be undone first — LIFO.'],
        ['Serve customers in the order they lined up.', 'Queue', 'First in line, first served — FIFO.'],
        ['Print documents in the order they were sent to the printer.', 'Queue', 'First sent, first printed.'],
        ['Go back to the page you were on just before this one.', 'Stack', 'The most recently visited page comes back first.'],
        ['Keep track of which function called which, in recursion.', 'Stack', 'The newest call finishes first.'],
        ['Hand out numbered tickets and call people in order.', 'Queue', 'Ticket 1 is served before ticket 2.'],
        ['Reverse the letters of a word.', 'Stack', 'Push each letter, then pop: last in, first out reverses the word.'],
        ['Check whether brackets in an expression are balanced.', 'Stack', 'Each ")" must match the most recent unmatched "(".'],
        ['Hold the tasks a computer will run, in arrival order.', 'Queue', 'A task scheduler serves tasks first-come, first-served.'],
        ['Pass a hot potato around a circle: the front kid moves to the back.', 'Queue', 'Take from the front, add to the back.'],
        ['Redo: put back the last action that was undone.', 'Stack', 'The most recently undone action comes back first.'],
        ['Play songs in the order people requested them.', 'Queue', 'First requested, first played.'],
        ['Pile up plates and take the top one when needed.', 'Stack', 'Top plate = last one added.'],
        ['Visit a tree level by level (breadth-first search).', 'Queue', 'Children go to the back and are visited after the current level.'],
        ['Match each closing bracket with the most recent opening one.', 'Stack', 'The newest "(" is the one a ")" closes.'],
        ['Let people board a bus in the order they arrived at the stop.', 'Queue', 'First to arrive, first to board.'],
        ['Work out "3 4 + 2 *" by pushing numbers and popping two for each operator.', 'Stack', 'Postfix maths pops the two most recent numbers.'],
        ['Remember the pages you visited so "Back" can return to the latest one.', 'Stack', 'Most recent page first — LIFO.'],
        ['Store customer-support chats so the longest-waiting person is helped next.', 'Queue', 'Longest waiting = first in, so first out.'],
        ['Keep the moves of a game so the latest move can be taken back.', 'Stack', 'Take back the newest move first.'],
        ['Send print jobs from a classroom of laptops to one printer.', 'Queue', 'Jobs print in the order they were sent.'],
        ['Reverse the order of a list of numbers using push and pop.', 'Stack', 'Last pushed, first popped.'],
    ];

    const TASKS = [
        ['reverse_word(word)', 'pushes every letter onto a list used as a stack, then pops them into a new string and returns it', [['"stack"', '"kcats"'], ['"abc"', '"cba"'], ['"deque"', '"euqed"']], 'def reverse_word(word):\n    stack = []\n    for letter in word:\n        stack.append(letter)\n    result = ""\n    while stack:\n        result += stack.pop()\n    return result'],
        ['is_balanced(text)', 'uses a stack to check that every "(" has a matching ")" and returns True or False', [['"(())"', 'True'], ['"(()"', 'False'], ['")("', 'False']], BALANCED_SRC],
        ['serve_all(names)', 'puts the names into a deque and prints Serving X for each one in order, using popleft()', [['["Ana", "Ben"]', 'the lines Serving Ana and Serving Ben'], ['["Cy", "Dee", "Eli"]', 'the lines Serving Cy, Serving Dee, Serving Eli'], ['["Jo"]', 'the line Serving Jo']], 'from collections import deque\n\ndef serve_all(names):\n    line = deque(names)\n    while line:\n        print("Serving", line.popleft())'],
        ['undo_twice(history)', 'takes a list of actions used as a stack, pops twice printing Undo: X each time, then prints Left: and the remaining list', [['["circle", "square", "line"]', "the lines Undo: line, Undo: square, Left: ['circle']"], ['["a", "b", "c", "d"]', "the lines Undo: d, Undo: c, Left: ['a', 'b']"], ['["x", "y"]', 'the lines Undo: y, Undo: x, Left: []']], 'def undo_twice(history):\n    print("Undo:", history.pop())\n    print("Undo:", history.pop())\n    print("Left:", history)'],
        ['evaluate(expression)', 'evaluates a postfix expression like "3 4 + 2 *" with a stack (push numbers; on an operator pop two, apply it, push the result) and returns the value', [['"3 4 + 2 *"', 14], ['"5 1 2 + *"', 15], ['"9 3 -"', 6]], 'def evaluate(expression):\n    stack = []\n    for token in expression.split():\n        if token in "+-*":\n            b = stack.pop()\n            a = stack.pop()\n            if token == "+":\n                stack.append(a + b)\n            elif token == "-":\n                stack.append(a - b)\n            else:\n                stack.append(a * b)\n        else:\n            stack.append(int(token))\n    return stack.pop()'],
        ['hot_potato(kids, passes)', 'uses a deque: pass the potato (move the front kid to the back) the given number of times, remove the kid holding it, repeat until one is left, and return the winner', [['["A", "B", "C", "D", "E"], 3', '"A"'], ['["A", "B", "C"], 1', '"C"'], ['["A", "B"], 2', '"B"']], 'from collections import deque\n\ndef hot_potato(kids, passes):\n    kids = deque(kids)\n    while len(kids) > 1:\n        for i in range(passes):\n            kids.append(kids.popleft())\n        kids.popleft()\n    return kids[0]'],
        ['peek(stack)', 'returns the top item of a stack (a list) without removing it, or None if the stack is empty', [['[1, 2, 3]', 3], ['[]', 'None'], ['["a"]', '"a"']], 'def peek(stack):\n    if not stack:\n        return None\n    return stack[-1]'],
        ['count_max_depth(text)', 'uses a counter like a stack size to return the deepest nesting of "(" in the text', [['"(())"', 2], ['"()()"', 1], ['"((()))"', 3]], 'def count_max_depth(text):\n    depth = 0\n    deepest = 0\n    for ch in text:\n        if ch == "(":\n            depth += 1\n            deepest = max(deepest, depth)\n        elif ch == ")":\n            depth -= 1\n    return deepest'],
        ['min_after_pushes(values)', 'pushes each value onto a stack and keeps a second stack of running minimums, printing min is X after every push', [['[5, 3, 7, 2]', 'the lines min is 5, min is 3, min is 3, min is 2'], ['[4, 6]', 'the lines min is 4, min is 4'], ['[9, 1, 1]', 'the lines min is 9, min is 1, min is 1']], 'def min_after_pushes(values):\n    stack = []\n    mins = []\n    for value in values:\n        stack.append(value)\n        if not mins or value <= mins[-1]:\n            mins.append(value)\n        else:\n            mins.append(mins[-1])\n        print("min is", mins[-1])'],
        ['queue_to_list(queue)', 'empties a deque with popleft() and returns the items as a list in the order they were served', [['deque(["a", "b", "c"])', "['a', 'b', 'c']"], ['deque([3, 1])', '[3, 1]'], ['deque([])', '[]']], 'def queue_to_list(queue):\n    served = []\n    while queue:\n        served.append(queue.popleft())\n    return served'],
        ['last_two(stack)', 'pops the top two items of a stack and returns them as a tuple (top first)', [['[1, 2, 3]', '(3, 2)'], ['["a", "b"]', "('b', 'a')"], ['[7, 8, 9, 10]', '(10, 9)']], 'def last_two(stack):\n    top = stack.pop()\n    second = stack.pop()\n    return (top, second)'],
    ];

    HW.register({
        id: 'python/algo-stacks-queues',
        subject: 'Python', icon: '📚', title: 'Stacks & Queues',
        page: 'python/algo-stacks-queues.html',
        color: '#c2255c',
        reminder: 'Stack = LIFO: append() to push, pop() to take the top. Queue = FIFO: deque, append() at the back, popleft() from the front.',
        practice: [
            {
                id: 'facts', name: 'Stack or queue?', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(FACTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'stack-ops', name: 'Trace the stack', level: 1,
                directions: 'A list is used as a stack. Follow the operations in order.',
                gen(rng) {
                    const sc = script(rng, 'letters');
                    if (!sc.outS.length) return this.gen(rng);
                    const kind = rng.int(0, 2);
                    const src = `stack = []\n${stackCode(sc.ops)}`;
                    const T = 'st' + sc.ops.join('');
                    if (kind === 0 && sc.stack.length) return { q: `${CODE(src)}What is in ${C('stack')} now? Write the items from bottom to top.`, topic: T, ans: HW.seq(sc.stack), sol: `Each pop() removes the most recent item (${sc.outS.join(', then ')}); what remains is ${pyStrList(sc.stack)}.`, py: `${src}\nprint(stack)`, expect: pyStrList(sc.stack) };
                    if (kind === 1 || !sc.stack.length) return { q: `${CODE(src)}Which item did the <b>last</b> ${C('pop()')} remove?`, topic: T, ans: HW.text(sc.outS[sc.outS.length - 1]), sol: `pop() takes the top — the item pushed most recently that was still there: "${sc.outS[sc.outS.length - 1]}".`, py: `stack = []\n${stackCode(sc.ops).replace(/stack\.pop\(\)(?![\s\S]*stack\.pop\(\))/, 'print(stack.pop())')}`, expect: sc.outS[sc.outS.length - 1] };
                    return { q: `${CODE(src + '\nprint(stack.pop())')}What does this print?`, topic: T, ans: HW.text(sc.stack[sc.stack.length - 1]), sol: `The top of the stack is the last item still on it: "${sc.stack[sc.stack.length - 1]}".`, py: src + '\nprint(stack.pop())', expect: sc.stack[sc.stack.length - 1] };
                },
            },
            {
                id: 'queue-ops', name: 'Trace the queue', level: 1,
                directions: 'A deque is used as a queue. Follow the operations in order.',
                gen(rng) {
                    const sc = script(rng, 'names');
                    if (!sc.outQ.length) return this.gen(rng);
                    const kind = rng.int(0, 2);
                    const src = `from collections import deque\n\nqueue = deque()\n${queueCode(sc.ops)}`;
                    const T = 'qu' + sc.ops.join('');
                    if (kind === 0 && sc.queue.length) return { q: `${CODE(src)}Who is in ${C('queue')} now? Write the names from front to back.`, topic: T, ans: HW.seq(sc.queue), sol: `popleft() serves the front (${sc.outQ.join(', then ')}); the rest wait in arrival order: ${sc.queue.join(', ')}.`, py: `${src}\nprint(list(queue))`, expect: pyStrList(sc.queue) };
                    if (kind === 1 || !sc.queue.length) return { q: `${CODE(src)}Which name did the <b>last</b> ${C('popleft()')} remove?`, topic: T, ans: HW.text(sc.outQ[sc.outQ.length - 1]), sol: `popleft() takes the front — the earliest name still waiting: ${sc.outQ[sc.outQ.length - 1]}.`, py: `from collections import deque\n\nqueue = deque()\n${queueCode(sc.ops).replace(/queue\.popleft\(\)(?![\s\S]*queue\.popleft\(\))/, 'print(queue.popleft())')}`, expect: sc.outQ[sc.outQ.length - 1] };
                    return { q: `${CODE(src + '\nprint(queue.popleft())')}What does this print?`, topic: T, ans: HW.text(sc.queue[0]), sol: `The front of the queue is the earliest name still waiting: ${sc.queue[0]}.`, py: src + '\nprint(queue.popleft())', expect: sc.queue[0] };
                },
            },
            {
                id: 'output', name: 'What does this print?', level: 2,
                directions: 'Write the exact output, one line per print.',
                gen(rng) {
                    const kind = rng.int(0, 5);
                    let src, out, why;
                    if (kind === 0) { const ls = rng.sample(LETTERS, 3); src = `stack = []\n${ls.map(l => `stack.append("${l}")`).join('\n')}\nprint(stack.pop())\nprint(stack.pop())\nprint(stack.pop())`; out = ls.slice().reverse().join('\n'); why = 'LIFO: the last letter pushed comes out first.'; }
                    else if (kind === 1) { const ns = rng.sample(NAMES, 3); src = `from collections import deque\n\nline = deque()\n${ns.map(n => `line.append("${n}")`).join('\n')}\nwhile line:\n    print("Serving", line.popleft())`; out = ns.map(n => `Serving ${n}`).join('\n'); why = 'FIFO: popleft() serves the names in the order they arrived.'; }
                    else if (kind === 2) { const w = rng.pick(WORDS); src = `stack = []\nfor letter in "${w}":\n    stack.append(letter)\n\nword = ""\nwhile stack:\n    word += stack.pop()\nprint(word)`; out = w.split('').reverse().join(''); why = 'Popping letters off a stack gives them back in reverse order.'; }
                    else if (kind === 3) { const acts = rng.sample(ACTIONS, 3); src = `history = []\n${acts.map(a => `history.append("${a}")`).join('\n')}\nprint("Undo:", history.pop())\nprint("Undo:", history.pop())\nprint("Left:", history)`; out = `Undo: ${acts[2]}\nUndo: ${acts[1]}\nLeft: ['${acts[0]}']`; why = 'Undo removes the most recent actions first; the first action is left.'; }
                    else if (kind === 4) { const vals = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 4); const mins = []; vals.forEach((v, i) => mins.push(i === 0 ? v : Math.min(mins[i - 1], v))); src = `stack = []\nmins = []\n\ndef push(value):\n    stack.append(value)\n    if not mins or value <= mins[-1]:\n        mins.append(value)\n    else:\n        mins.append(mins[-1])\n    print("min is", mins[-1])\n\n${vals.map(v => `push(${v})`).join('\n')}`; out = mins.map(m => `min is ${m}`).join('\n'); why = 'mins keeps the smallest value seen so far on top after each push.'; }
                    else { const ls = rng.sample(LETTERS, 3); src = `from collections import deque\n\nstack = []\nqueue = deque()\nfor item in [${ls.map(l => `"${l}"`).join(', ')}]:\n    stack.append(item)\n    queue.append(item)\nprint(stack.pop(), queue.popleft())\nprint(stack.pop(), queue.popleft())`; out = `${ls[2]} ${ls[0]}\n${ls[1]} ${ls[1]}`; why = 'The stack gives the newest item, the queue the oldest; the second line meets in the middle.'; }
                    return { q: CODE(src), topic: 'o' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'balanced', name: 'Balanced brackets', level: 2,
                directions: 'Use the lesson\'s is_balanced: push every "(", pop one for every ")". Balanced means you never pop an empty stack and the stack ends empty.',
                gen(rng) {
                    const text = rng.pick(BRACKETS);
                    const r = balanced(text);
                    const kind = rng.int(0, 1);
                    const T = 'bal' + text;
                    if (kind === 0) return { q: `What does ${C(`is_balanced(${JSON.stringify(text)})`)} return?`, topic: T, ans: HW.tf(r.ok), sol: r.ok ? 'Every ")" finds a "(" to pop, and the stack is empty at the end.' : r.early ? 'A ")" arrives when the stack is empty — there is nothing to match it.' : `The loop ends with ${r.left} "(" still on the stack, so it is not balanced.`, py: `${BALANCED_SRC}\nprint(is_balanced(${JSON.stringify(text)}))`, expect: r.ok ? 'True' : 'False' };
                    return { q: `While checking ${C(JSON.stringify(text))}, what is the <b>largest</b> number of items the stack holds at any moment?`, topic: T, ans: num(r.max), sol: `The stack grows by one for each "(" and shrinks for each ")"; the deepest nesting is ${r.max}.`, py: `text = ${JSON.stringify(text)}\nstack = []\nbiggest = 0\nfor ch in text:\n    if ch == "(":\n        stack.append(ch)\n        biggest = max(biggest, len(stack))\n    elif ch == ")" and stack:\n        stack.pop()\nprint(biggest)`, expect: String(r.max) };
                },
            },
            {
                id: 'both', name: 'Same operations, two structures', level: 2,
                directions: 'The same items are added in the same order to a stack (list) and to a queue (deque). Compare what comes out.',
                gen(rng) {
                    const items = rng.sample(rng.bool() ? LETTERS : NAMES, rng.int(3, 4));
                    const k = rng.int(1, items.length - 1);
                    const kind = rng.int(0, 2);
                    const T = 'both' + items.join('');
                    const q = `Items added in this order: ${items.map(C).join(', ')}.`;
                    if (kind === 0) return { q: `${q} The stack pops ${k} time${k > 1 ? 's' : ''}. Which items come out, in order?`, topic: T, ans: HW.seq(items.slice().reverse().slice(0, k)), sol: `A stack returns the newest items first: ${items.slice().reverse().slice(0, k).join(', ')}.` };
                    if (kind === 1) return { q: `${q} The queue calls popleft() ${k} time${k > 1 ? 's' : ''}. Which items come out, in order?`, topic: T, ans: HW.seq(items.slice(0, k)), sol: `A queue returns the oldest items first: ${items.slice(0, k).join(', ')}.` };
                    const i = rng.int(0, items.length - 1);
                    const stackPos = items.length - i, queuePos = i + 1;
                    return { q: `${q} How many removals does it take until ${C(items[i])} comes out — from the stack, and from the queue? Write two numbers (stack first).`, topic: T, ans: HW.seq([String(stackPos), String(queuePos)]), sol: `Stack: ${items[i]} is ${stackPos === 1 ? 'on top' : `under ${stackPos - 1} newer item${stackPos > 2 ? 's' : ''}`} → ${stackPos}. Queue: ${items[i]} is number ${queuePos} in line → ${queuePos}.` };
                },
            },
            {
                id: 'which', name: 'Which structure fits the job?', level: 2,
                directions: 'Stack or queue? Choose the structure, or the method, that fits.',
                gen(rng) {
                    const kind = rng.int(0, 2);
                    if (kind === 0) { const [job, a, why] = rng.pick(JOBS); return { q: job, topic: job.slice(0, 24), ans: HW.choice2(a, ['Stack', 'Queue']), sol: why }; }
                    if (kind === 1) {
                        const M = [
                            ['Add an item to the top of a stack (a list).', 'append()', ['pop()', 'popleft()', 'insert(0, x)'], 'Push with append(); the end of the list is the top.'],
                            ['Remove the top item of a stack (a list).', 'pop()', ['pop(0)', 'popleft()', 'remove()'], 'pop() with no argument takes the last item — the top.'],
                            ['Remove the front item of a queue (a deque).', 'popleft()', ['pop()', 'append()', 'pop(-1)'], 'popleft() removes from the front in O(1).'],
                            ['Add an item to the back of a queue (a deque).', 'append()', ['appendleft()', 'popleft()', 'pop()'], 'New items join at the back with append().'],
                            ['Get a fast queue in Python.', 'from collections import deque', ['from collections import stack', 'import queue_list', 'from math import deque'], 'deque lives in the collections module.'],
                            ['Check whether a stack is empty before popping.', 'if not stack:', ['if stack.pop():', 'if stack[0]:', 'if len(stack) > 0:'], 'An empty list is falsy, so "if not stack" means it is empty. (len(stack) > 0 tests the opposite.)'],
                            ['Look at the top of a stack without removing it.', 'stack[-1]', ['stack[0]', 'stack.pop()', 'stack.top()'], 'Index -1 is the last item — the top; pop() would remove it.'],
                            ['Keep serving a queue until it is empty.', 'while queue:', ['while queue.pop():', 'for item in queue.popleft():', 'if queue:'], 'A deque is truthy while it has items, so "while queue" loops until it is empty.'],
                        ];
                        const [qq, a, w, why] = rng.pick(M);
                        return { q: qq, topic: qq.slice(0, 24), ans: HW.mc(rng, C(a), w.map(C), { inline: true }), sol: why };
                    }
                    return { q: rng.pick(['Why does the lesson say not to use list.pop(0) for a queue?', 'A queue built from a plain list uses pop(0). What is the problem?']), topic: 'pop0', ans: HW.mc(rng, 'Removing the front item is O(n) — every other item has to shift over.', ['It removes the wrong item.', 'pop(0) raises an error on lists.', 'It makes the list unsorted.']), sol: 'Shifting all the items makes pop(0) slow; deque.popleft() is O(1).' };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 2,
                directions: 'What is wrong with this code (or is it right)?',
                gen(rng) {
                    const ls = rng.sample(LETTERS, 3), ns = rng.sample(NAMES, 3);
                    const BUGS = [
                        [`stack = []\n${ls.map(l => `stack.append("${l}")`).join('\n')}\nprint(stack.pop(0))`, 'It removes the bottom item, not the top — a stack must pop from the end.', `pop(0) takes "${ls[0]}" from the front; a stack pops the most recent, "${ls[2]}".`],
                        [`from collections import deque\n\nline = deque()\n${ns.map(n => `line.append("${n}")`).join('\n')}\nprint(line.pop())`, 'It serves the back of the line instead of the front — a queue must use popleft().', `pop() takes ${ns[2]}, who arrived last; a queue serves ${ns[0]} first.`],
                        [`line = deque()\n${ns.map(n => `line.append("${n}")`).join('\n')}\nprint(line.popleft())`, 'deque is used without importing it from collections.', 'Add "from collections import deque" at the top.'],
                        [`stack = []\nstack.append("${ls[0]}")\nprint(stack.pop())\nprint(stack.pop())`, 'The second pop() runs on an empty stack and raises an error.', 'Only one item was pushed, so there is nothing left for the second pop.'],
                        [BALANCED_SRC.replace('            if not stack:\n                return False\n', ''), 'A ")" with no matching "(" pops an empty stack instead of returning False.', 'The "if not stack: return False" check is missing, so ")(" crashes.'],
                        [BALANCED_SRC.replace('return len(stack) == 0', 'return True'), 'It returns True even when some "(" were never closed.', 'The end check must be len(stack) == 0.'],
                        [`stack = []\n${ls.map(l => `stack.append("${l}")`).join('\n')}\nprint(stack.pop())\nprint(stack.pop())`, 'Nothing — it works.', `It pushes three letters and pops the top two: ${ls[2]}, then ${ls[1]}.`],
                        [`from collections import deque\n\nline = deque()\n${ns.map(n => `line.append("${n}")`).join('\n')}\nprint(line.popleft())`, 'Nothing — it works.', `It serves ${ns[0]}, the first in line.`],
                    ];
                    const [src, answer, why] = rng.pick(BUGS);
                    const opts = [...new Set(BUGS.map(b => b[1]))];
                    return { q: CODE(src), topic: answer.slice(0, 20), ans: HW.mc(rng, answer, rng.sample(opts.filter(o => o !== answer), 3)), sol: why };
                },
            },
            {
                id: 'min-stack', name: 'A stack that knows its minimum', level: 2,
                directions: 'The lesson\'s push() keeps a second stack, mins, whose top is always the smallest value on the main stack.',
                gen(rng) {
                    const vals = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], rng.int(4, 5));
                    const mins = []; vals.forEach((v, i) => mins.push(i === 0 ? v : Math.min(mins[i - 1], v)));
                    const kind = rng.int(0, 1);
                    const T = 'min' + vals.join('');
                    const py = `stack = []\nmins = []\n\ndef push(value):\n    stack.append(value)\n    if not mins or value <= mins[-1]:\n        mins.append(value)\n    else:\n        mins.append(mins[-1])\n\n${vals.map(v => `push(${v})`).join('\n')}\n`;
                    if (kind === 0) return { q: `We push ${vals.join(', ')} in that order. Write the ${C('mins')} stack from bottom to top.`, topic: T, ans: HW.seq(mins.map(String)), sol: `After each push the top of mins is the smallest value so far: ${mins.join(', ')}.`, py: py + 'print(mins)', expect: '[' + mins.join(', ') + ']' };
                    const k = rng.int(2, vals.length);
                    return { q: `We push ${vals.join(', ')} in that order. What does ${C('mins[-1]')} hold right after the ${['', 'first', 'second', 'third', 'fourth', 'fifth'][k]} push?`, topic: T, ans: num(mins[k - 1]), sol: `The smallest of ${vals.slice(0, k).join(', ')} is ${mins[k - 1]}.`, py: `stack = []\nmins = []\n\ndef push(value):\n    stack.append(value)\n    if not mins or value <= mins[-1]:\n        mins.append(value)\n    else:\n        mins.append(mins[-1])\n\n${vals.slice(0, k).map(v => `push(${v})`).join('\n')}\nprint(mins[-1])`, expect: String(mins[k - 1]) };
                },
            },
            {
                id: 'postfix', name: 'Calculator in reverse', level: 3,
                directions: 'Postfix maths with a stack: push numbers; on an operator pop two numbers (b, then a), apply a op b, push the result.',
                gen(rng) {
                    const e = randomPostfix(rng);
                    const expr = e.tokens.join(' ');
                    const kind = rng.int(0, 1);
                    const T = 'pf' + expr;
                    if (kind === 0) return { q: `What is the value of ${C(`"${expr}"`)}?`, topic: T, ans: num(e.value), sol: `It means ${e.infix} = ${e.value}.`, py: `expression = "${expr}"\n${POSTFIX_SRC}`, expect: String(e.value) };
                    const k = rng.int(e.firstOp + 1, e.tokens.length - 1);   // at least one operator has been applied
                    return { q: `Evaluating ${C(`"${expr}"`)}: what is on the stack (bottom to top) after reading the first ${k} tokens?`, topic: T, ans: HW.seq(e.trace[k - 1].map(String)), sol: `Tokens so far: ${e.tokens.slice(0, k).join(' ')}. Numbers are pushed; each operator replaces the top two numbers with one result.`, py: `expression = "${e.tokens.slice(0, k).join(' ')}"\n${POSTFIX_SRC.replace('print(stack.pop())', 'print(stack)')}`, expect: '[' + e.trace[k - 1].join(', ') + ']' };
                },
            },
            {
                id: 'hot-potato', name: 'Hot potato', level: 3,
                directions: 'Kids stand in a circle (a deque). Each round the potato is passed the given number of times (front kid moves to the back); then the kid at the front is out.',
                gen(rng) {
                    const kids = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].slice(0, rng.int(4, 6));
                    const passes = rng.int(1, 5);
                    const r = hotPotato(kids, passes);
                    const kind = rng.int(0, 2);
                    const T = 'hp' + kids.length + passes;
                    const py = `from collections import deque\n\nkids = deque(${pyStrList(kids)})\nout = []\nwhile len(kids) > 1:\n    for i in range(${passes}):\n        kids.append(kids.popleft())\n    out.append(kids.popleft())\n`;
                    const setup = `Kids ${C(pyStrList(kids))}, ${passes} pass${passes > 1 ? 'es' : ''} per round.`;
                    if (kind === 0) return { q: `${setup} Who is out <b>first</b>?`, topic: T, ans: HW.text(r.out[0]), sol: `After ${passes} pass${passes > 1 ? 'es' : ''} the front of the line is ${r.out[0]}.`, py: py + 'print(out[0])', expect: r.out[0] };
                    if (kind === 1) return { q: `${setup} Who <b>wins</b> (is left last)?`, topic: T, ans: HW.text(r.winner), sol: `Out in order: ${r.out.join(', ')}; ${r.winner} remains.`, py: py + 'print(kids[0])', expect: r.winner };
                    return { q: `${setup} Write the order in which the kids go out.`, topic: T, ans: HW.seq(r.out), sol: `Each round moves ${passes} kid${passes > 1 ? 's' : ''} to the back and removes the next: ${r.out.join(', ')}. Winner: ${r.winner}.`, py: py + 'print(out)', expect: pyStrList(r.out) };
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write the function in the box.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    const prints = /^the line/.test(String(res));
                    return { q: `Write ${C(sig)} that ${does}. ${C(`${fn}(${arg})`)} should ${prints ? 'print ' + res : 'return ' + C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), [`${fn}(${arg}) gives ${res}`, /deque/.test(sol) ? 'Uses deque and popleft()' : 'Uses append() and pop() on a list', 'Handles the empty case'], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['facts', 3], ['stack-ops', 6], ['queue-ops', 6], ['output', 7], ['balanced', 4], ['both', 5], ['which', 3], ['fix-bug', 3], ['min-stack', 3], ['postfix', 4], ['hot-potato', 3], ['write', 3]],
    });
})();
