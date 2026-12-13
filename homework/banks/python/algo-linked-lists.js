/* Homework: Linked Lists — python/algo-linked-lists.html
   Nodes with value and next, following pointers, drawing chains, traversal, push_front/append/delete/reverse,
   the slow/fast middle, cycles, and writing the small linked-list functions. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyList = a => '[' + a.join(', ') + ']';
    const NODE = 'class Node:\n    def __init__(self, value, next_node=None):\n        self.value = value\n        self.next = next_node';
    const NODE_DATA = 'class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None';
    const WALK = 'current = head\nwhile current is not None:\n    print(current.value)\n    current = current.next';
    const chain = vals => vals.reduceRight((inner, v) => `Node(${v}${inner ? ', ' + inner : ''})`, '');
    const draw = vals => vals.map((v, i) => `[ ${v} | ${i === vals.length - 1 ? 'None' : '•'} ]`).join('──>');
    const PUSH_FRONT = 'def push_front(head, value):\n    new_node = Node(value)\n    new_node.next = head\n    return new_node';
    const APPEND = 'def append(head, value):\n    new_node = Node(value)\n    if head is None:\n        return new_node\n    current = head\n    while current.next is not None:\n        current = current.next\n    current.next = new_node\n    return head';
    const DELETE = 'def delete(head, value):\n    if head is not None and head.value == value:\n        return head.next\n    current = head\n    while current is not None and current.next is not None:\n        if current.next.value == value:\n            current.next = current.next.next\n            return head\n        current = current.next\n    return head';
    const REVERSE = 'previous = None\ncurrent = head\nwhile current is not None:\n    upcoming = current.next\n    current.next = previous\n    previous = current\n    current = upcoming\nhead = previous';
    const LENGTH = 'def length(head):\n    count = 0\n    current = head\n    while current is not None:\n        count += 1\n        current = current.next\n    return count';
    const CONTAINS = 'def contains(head, target):\n    current = head\n    while current is not None:\n        if current.value == target:\n            return True\n        current = current.next\n    return False';
    const MIDDLE = 'slow = head\nfast = head\nwhile fast is not None and fast.next is not None:\n    slow = slow.next\n    fast = fast.next.next\nprint(slow.value)';
    const HAS_CYCLE = 'def has_cycle(head):\n    slow = fast = head\n    while fast is not None and fast.next is not None:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast:\n            return True\n    return False';

    function values(rng, n = rng.int(3, 5)) { return rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20, 25, 30, 40, 50, 99], n); }
    const LETTERS = ['a', 'b', 'c', 'd', 'e'];

    const CONCEPTS = [
        ['A linked list is a chain of nodes connected by pointers.', true, 'Each node points to the next one.'],
        ['Each node holds a piece of data and a pointer to the next node.', true, 'Those are the two attributes: data (or value) and next.'],
        ['The last node of a linked list points to None.', true, 'None marks the end of the chain.'],
        ['The first node of a linked list is called the head.', true, 'Traversal starts at the head.'],
        ['The last node of a linked list is called the head.', false, 'The head is the first node; the last node points to None.'],
        ['To visit every node, start at the head and follow .next until you reach None.', true, 'That is traversal.'],
        ['Getting the item at index 500 of a linked list is O(1).', false, 'You must hop 500 times: O(n). Arrays give O(1) index access.'],
        ['Getting an item by index in a Python list (an array) is O(1).', true, 'The list is one solid block of memory, so Python jumps straight there.'],
        ['Inserting at the front of a linked list is O(1).', true, 'Point the new node at the old head — no shifting.'],
        ['Inserting at the front of a Python list is O(n).', true, 'Every other item has to shift over by one.'],
        ['The nodes of a linked list must sit next to each other in memory.', false, 'Nodes can live anywhere; only the pointers connect them.'],
        ['A Python list is stored as one solid block of memory.', true, 'That is why index access is fast.'],
        ["Python's built-in list is a linked list.", false, 'It is an array; linked lists are built by hand with a Node class.'],
        ['a.next = b makes node a point to node b.', true, 'That links the two nodes.'],
        ['After a.next = b, a.next.data is the data stored in b.', true, 'a.next is b, so a.next.data is b.data.'],
        ['A new Node starts with next set to None.', true, 'It points to nothing until you link it.'],
        ['Linked lists shine when you add or remove at the front a lot.', true, 'Those operations are O(1).'],
        ['Arrays win when you need fast access by index.', true, 'Index lookup is O(1) in an array.'],
        ['To delete a node, make the previous node point past it.', true, 'current.next = current.next.next skips the node.'],
        ['Reversing a linked list means flipping every .next pointer to face the other way.', true, 'You track previous, current and the upcoming node.'],
        ['The slow/fast pointer trick moves one pointer 1 step and the other 2 steps.', true, 'When the fast one reaches the end, the slow one is in the middle.'],
        ['If the fast pointer ever catches the slow pointer, the list has a cycle.', true, 'In a normal list the fast pointer reaches None first.'],
        ['A linked list with a cycle has a node that points back to an earlier node.', true, 'Traversal would loop forever.'],
        ['Appending to the end of a linked list (with only a head pointer) means walking to the last node first.', true, 'That walk is O(n).'],
        ['Understanding linked lists helps you understand stacks, queues and trees.', true, 'They are all built from linked nodes.'],
        ['In the traversal loop, forgetting current = current.next makes it loop forever.', true, 'current never moves to the next node.'],
        ['while current is not None stops the traversal at the end of the chain.', true, 'The last node\'s next is None.'],
        ['A linked list with 3 nodes has 3 pointers that are not None.', false, 'Only 2 — the last node points to None.'],
        ['In push_front, the new node\'s next must point at the old head.', true, 'Then the new node becomes the head.'],
        ['head.next.next.value is the value of the third node.', true, 'head is the first, head.next the second, head.next.next the third.'],
    ];

    const TASKS = [
        ['length(head)', 'returns how many nodes are in the chain by walking it', [['Node(10, Node(20, Node(30)))', 3], ['None', 0], ['Node(5)', 1]], LENGTH],
        ['contains(head, target)', 'walks the chain and returns True if some node holds target, otherwise False', [['Node(4, Node(8, Node(15))), 8', 'True'], ['Node(4, Node(8, Node(15))), 9', 'False'], ['None, 1', 'False']], CONTAINS],
        ['push_front(head, value)', 'puts a new node holding value at the front and returns the new head', [['Node(10, Node(20)), 99', 'a chain 99 → 10 → 20'], ['None, 7', 'a chain with just 7'], ['Node(1), 0', 'a chain 0 → 1']], PUSH_FRONT],
        ['append(head, value)', 'walks to the last node, hooks a new node on the end and returns the head (a new node if head is None)', [['Node(1, Node(2)), 3', 'a chain 1 → 2 → 3'], ['None, 5', 'a chain with just 5'], ['Node(9), 8', 'a chain 9 → 8']], APPEND],
        ['delete(head, value)', 'removes the first node holding value by linking the previous node past it, and returns the head', [['Node(1, Node(2, Node(3))), 2', 'a chain 1 → 3'], ['Node(1, Node(2)), 1', 'a chain with just 2'], ['Node(1, Node(2)), 9', 'a chain 1 → 2 (unchanged)']], DELETE],
        ['print_all(head)', 'prints every value in the chain, one per line, by following .next', [['Node(1, Node(2, Node(3)))', 'the lines 1, 2, 3'], ['Node(7)', 'the line 7'], ['None', 'nothing']], 'def print_all(head):\n    current = head\n    while current is not None:\n        print(current.value)\n        current = current.next'],
        ['total(head)', 'returns the sum of all the values in the chain', [['Node(4, Node(8, Node(15)))', 27], ['None', 0], ['Node(5)', 5]], 'def total(head):\n    s = 0\n    current = head\n    while current is not None:\n        s += current.value\n        current = current.next\n    return s'],
        ['biggest(head)', 'returns the largest value in a non-empty chain', [['Node(4, Node(8, Node(15)))', 15], ['Node(9, Node(2))', 9], ['Node(3)', 3]], 'def biggest(head):\n    best = head.value\n    current = head.next\n    while current is not None:\n        if current.value > best:\n            best = current.value\n        current = current.next\n    return best'],
        ['last_value(head)', 'returns the value stored in the last node of a non-empty chain', [['Node(4, Node(8, Node(15)))', 15], ['Node(7)', 7], ['Node(1, Node(2))', 2]], 'def last_value(head):\n    current = head\n    while current.next is not None:\n        current = current.next\n    return current.value'],
        ['to_list(head)', 'returns a Python list of the values in order', [['Node(1, Node(2, Node(3)))', '[1, 2, 3]'], ['None', '[]'], ['Node(8)', '[8]']], 'def to_list(head):\n    out = []\n    current = head\n    while current is not None:\n        out.append(current.value)\n        current = current.next\n    return out'],
        ['count_of(head, target)', 'returns how many nodes hold target', [['Node(3, Node(1, Node(3))), 3', 2], ['Node(1, Node(2)), 5', 0], ['Node(4), 4', 1]], 'def count_of(head, target):\n    count = 0\n    current = head\n    while current is not None:\n        if current.value == target:\n            count += 1\n        current = current.next\n    return count'],
        ['reverse(head)', 'flips every pointer so the chain runs the other way and returns the new head (use previous, current, upcoming)', [['Node(1, Node(2, Node(3, Node(4))))', 'a chain 4 → 3 → 2 → 1'], ['Node(1, Node(2))', 'a chain 2 → 1'], ['Node(5)', 'a chain with just 5']], 'def reverse(head):\n    previous = None\n    current = head\n    while current is not None:\n        upcoming = current.next\n        current.next = previous\n        previous = current\n        current = upcoming\n    return previous'],
        ['index_of(head, target)', 'returns the position of the first node holding target (the head is position 0), or -1', [['Node(4, Node(8, Node(15))), 15', 2], ['Node(4, Node(8)), 9', -1], ['Node(7), 7', 0]], 'def index_of(head, target):\n    i = 0\n    current = head\n    while current is not None:\n        if current.value == target:\n            return i\n        i += 1\n        current = current.next\n    return -1'],
        ['middle(head)', 'returns the middle value using a slow pointer (1 step) and a fast pointer (2 steps)', [['Node(1, Node(2, Node(3, Node(4, Node(5)))))', 3], ['Node(7)', 7], ['Node(1, Node(2, Node(3)))', 2]], 'def middle(head):\n    slow = head\n    fast = head\n    while fast is not None and fast.next is not None:\n        slow = slow.next\n        fast = fast.next.next\n    return slow.value'],
    ];

    HW.register({
        id: 'python/algo-linked-lists',
        subject: 'Python', icon: '🔗', title: 'Linked Lists',
        page: 'python/algo-linked-lists.html',
        color: '#0b7285',
        reminder: 'A node holds a value and a pointer called next; the last node points to None. Walk the chain from the head: current = current.next.',
        practice: [
            {
                id: 'concepts', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(CONCEPTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'read', name: 'Follow the pointers', level: 1,
                directions: 'Three nodes are linked by hand. Read the chain and answer.',
                gen(rng) {
                    const vals = values(rng, 3);
                    const names = LETTERS.slice(0, 3);
                    const src = `${NODE_DATA}\n\n${names.map((n, i) => `${n} = Node(${vals[i]})`).join('\n')}\na.next = b\nb.next = c\nhead = a`;
                    const kind = rng.int(0, 5);
                    const T = 'r' + vals.join('');
                    const ask = (expr, v, why) => ({ q: `${CODE(src)}What does ${C(`print(${expr})`)} print?`, topic: T, ans: HW.text(String(v)), sol: why, py: `${src}\nprint(${expr})`, expect: String(v) });
                    if (kind === 0) return ask('a.next.data', vals[1], `a.next is node b, so a.next.data is ${vals[1]}.`);
                    if (kind === 1) return ask('a.next.next.data', vals[2], `Two hops from a: b, then c, which holds ${vals[2]}.`);
                    if (kind === 2) return ask('c.next', 'None', 'c is the last node; its next was never set, so it is still None.');
                    if (kind === 3) return ask('head.data', vals[0], `head is a, which holds ${vals[0]}.`);
                    if (kind === 4) return { q: `${CODE(src)}Draw the chain: write the values in order from the head.`, topic: T, ans: HW.seq(vals.map(String)), sol: `${draw(vals)}`, py: `${src}\n${WALK.replace('.value', '.data')}`, expect: vals.join('\n') };
                    return { q: `${CODE(src)}Which node is the <b>head</b>, and which node points to ${C('None')}?`, topic: T, ans: HW.seq(['a', 'c']), sol: 'head = a; c is the last node, so its next is None.' };
                },
            },
            {
                id: 'draw', name: 'Draw the chain', level: 1,
                directions: 'Nodes are created and linked. Write the values of the chain in order, starting from head.',
                gen(rng) {
                    const n = rng.int(3, 4);
                    const vals = values(rng, n);
                    const names = LETTERS.slice(0, n);
                    const order = rng.shuffle(names);                        // the chain order by node name
                    if (order.join('') === names.join('')) return this.gen(rng);
                    const links = order.slice(0, -1).map((nm, i) => `${nm}.next = ${order[i + 1]}`);
                    const src = `${NODE_DATA}\n\n${names.map((nm, i) => `${nm} = Node(${vals[i]})`).join('\n')}\n${rng.shuffle(links).join('\n')}\nhead = ${order[0]}`;
                    const chainVals = order.map(nm => vals[names.indexOf(nm)]);
                    const kind = rng.int(0, 1);
                    const T = 'd' + vals.join('');
                    if (kind === 0) return { q: CODE(src), topic: T, ans: HW.seq(chainVals.map(String)), sol: `Start at head (${order[0]}) and follow .next: ${order.join(' → ')} = ${chainVals.join(' → ')}.`, py: `${src}\n${WALK.replace('.value', '.data')}`, expect: chainVals.join('\n') };
                    const last = order[order.length - 1];
                    return { q: `${CODE(src)}Which node is the <b>last</b> in the chain (the one whose next is None)?`, topic: T, ans: HW.text(last), sol: `Following the links from ${order[0]}: ${order.join(' → ')}; ${last} has no outgoing link.` };
                },
            },
            {
                id: 'output', name: 'What does this print?', level: 2,
                directions: 'Write the exact output, one value per line.',
                gen(rng) {
                    const kind = rng.int(0, 5);
                    const vals = values(rng, rng.int(3, 4));
                    let src, out, why;
                    if (kind === 0) { src = `${NODE}\n\nhead = ${chain(vals)}\n${WALK}`; out = vals.join('\n'); why = 'The walk prints each value and hops to the next node until None.'; }
                    else if (kind === 1) { const v = rng.pick([0, 99, 100]); src = `${NODE}\n\n${PUSH_FRONT}\n\nhead = ${chain(vals)}\nhead = push_front(head, ${v})\n${WALK}`; out = [v, ...vals].join('\n'); why = `push_front makes a new node for ${v} that points at the old head, so ${v} comes first.`; }
                    else if (kind === 2) { const v = rng.pick([0, 99, 100]); src = `${NODE}\n\n${APPEND}\n\nhead = ${chain(vals)}\nhead = append(head, ${v})\n${WALK}`; out = [...vals, v].join('\n'); why = `append walks to the last node and hooks ${v} on the end.`; }
                    else if (kind === 3) { const v = rng.pick(vals); src = `${NODE}\n\n${DELETE}\n\nhead = ${chain(vals)}\nhead = delete(head, ${v})\n${WALK}`; out = vals.filter(x => x !== v).join('\n'); why = v === vals[0] ? `${v} is the head, so the second node becomes the new head.` : `The node before ${v} is pointed past it, so ${v} disappears.`; }
                    else if (kind === 4) { src = `${NODE}\n\nhead = ${chain(vals)}\n\n${REVERSE}\n\n${WALK}`; out = vals.slice().reverse().join('\n'); why = 'Every pointer is flipped, so the old last node becomes the head.'; }
                    else { src = `${NODE}\n\nhead = ${chain(vals)}\ncount = 0\ntotal = 0\ncurrent = head\nwhile current is not None:\n    count += 1\n    total += current.value\n    current = current.next\nprint(count)\nprint(total)`; out = `${vals.length}\n${vals.reduce((s, x) => s + x, 0)}`; why = `${vals.length} nodes; ${vals.join(' + ')} = ${vals.reduce((s, x) => s + x, 0)}.`; }
                    return { q: CODE(src), topic: 'o' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'length-contains', name: 'length() and contains()', level: 2,
                directions: 'Use the lesson\'s length(head) and contains(head, target) on this chain.',
                gen(rng) {
                    const vals = values(rng, rng.int(2, 5));
                    const kind = rng.int(0, 2);
                    const head = `head = ${chain(vals)}`;
                    const T = 'lc' + vals.join('');
                    if (kind === 0) return { q: `${CODE(head)}What does ${C('length(head)')} return?`, topic: T, ans: num(vals.length), sol: `The chain is ${vals.join(' → ')}: ${vals.length} nodes.`, py: `${NODE}\n${LENGTH}\n${head}\nprint(length(head))`, expect: String(vals.length) };
                    const present = kind === 1;
                    const t = present ? rng.pick(vals) : rng.pick([11, 13, 14, 16, 17].filter(x => !vals.includes(x)));
                    return { q: `${CODE(head)}What does ${C(`contains(head, ${t})`)} return?`, topic: T, ans: HW.tf(present), sol: present ? `Walking ${vals.join(' → ')}, the node holding ${t} is found.` : `The walk visits ${vals.join(', ')} and reaches None without finding ${t}.`, py: `${NODE}\n${CONTAINS}\n${head}\nprint(contains(head, ${t}))`, expect: present ? 'True' : 'False' };
                },
            },
            {
                id: 'after-op', name: 'The chain after the operation', level: 2,
                directions: 'Start from the chain shown. Write the values in order after the operation runs (use the lesson\'s functions).',
                gen(rng) {
                    const vals = values(rng, rng.int(3, 5));
                    const kind = rng.int(0, 4);
                    const head = `head = ${chain(vals)}`;
                    const T = 'ao' + vals.join('');
                    let op, after, why, fn;
                    if (kind === 0) { const v = rng.pick([0, 99, 100]); op = `head = push_front(head, ${v})`; after = [v, ...vals]; why = `The new node points at the old head and becomes the head.`; fn = PUSH_FRONT; }
                    else if (kind === 1) { const v = rng.pick([0, 99, 100]); op = `head = append(head, ${v})`; after = [...vals, v]; why = `The new node is hooked onto the last node.`; fn = APPEND; }
                    else if (kind === 2) { const v = rng.pick(vals); op = `head = delete(head, ${v})`; after = vals.filter(x => x !== v); why = v === vals[0] ? `${v} is the head, so head.next becomes the new head.` : `The node before ${v} is linked past it.`; fn = DELETE; }
                    else if (kind === 3) { const v = rng.pick([11, 13, 14, 16, 17].filter(x => !vals.includes(x))); op = `head = delete(head, ${v})`; after = vals; why = `${v} is not in the chain, so nothing changes.`; fn = DELETE; }
                    else { op = REVERSE; after = vals.slice().reverse(); why = 'Every pointer is flipped; previous ends up as the new head.'; fn = ''; }
                    return { q: `${CODE(head + '\n' + op)}`, topic: T, ans: HW.seq(after.map(String)), sol: `${vals.join(' → ')} becomes ${after.join(' → ')}. ${why}`, py: `${NODE}\n${fn}\n${head}\n${op}\n${WALK}`, expect: after.join('\n') };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 2,
                directions: 'What is wrong with this code (or is it right)?',
                gen(rng) {
                    const vals = values(rng, 3);
                    const head = `head = ${chain(vals)}`;
                    const BUGS = [
                        [`${head}\ncurrent = head\nwhile current is not None:\n    print(current.value)`, 'It loops forever: current never moves to the next node.', 'Add current = current.next inside the loop.'],
                        [`${head}\ncurrent = head\nwhile current.next is not None:\n    print(current.value)\n    current = current.next`, `It stops one node early and never prints the last value (${vals[2]}).`, 'Loop while current is not None, not current.next.'],
                        [`${head}\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = head.next`, 'After the first hop, current is set to head.next every time, so it never reaches the end.', 'It must be current = current.next.'],
                        [`def push_front(head, value):\n    new_node = Node(value)\n    new_node.next = head\n\n${head}\nhead = push_front(head, 99)`, 'push_front does not return the new node, so head becomes None.', 'Add return new_node at the end.'],
                        [`def push_front(head, value):\n    new_node = Node(value)\n    head.next = new_node\n    return head\n\n${head}\nhead = push_front(head, 99)`, 'It points the head at the new node (losing the rest of the chain) instead of pointing the new node at the head.', 'It should be new_node.next = head, then return new_node.'],
                        [`${head}\n${PUSH_FRONT}\nhead = push_front(head, 99)\n${WALK}`, 'Nothing — it works.', `It prints 99, then ${vals.join(', ')}.`],
                        [`${head}\n${WALK}`, 'Nothing — it works.', `It prints ${vals.join(', ')}, one per line.`],
                        [`${head}\ncurrent = head\nwhile current is not None:\n    print(current.value)\n    current = current.next.next`, 'It skips every other node and crashes when current.next is None.', 'Hop one node at a time: current = current.next.'],
                    ];
                    const [src, answer, why] = rng.pick(BUGS);
                    const opts = [...new Set(BUGS.map(b => b[1]))].filter(o => !/\(\d+\)/.test(o) || o === answer);
                    return { q: CODE(src), topic: answer.slice(0, 22), ans: HW.mc(rng, answer, rng.sample(opts.filter(o => o !== answer), 3)), sol: why };
                },
            },
            {
                id: 'middle', name: 'Slow and fast pointers', level: 2,
                directions: 'slow moves one node at a time, fast moves two. Use the lesson\'s loop: while fast is not None and fast.next is not None.',
                gen(rng) {
                    const vals = values(rng, rng.int(3, 7));
                    let slow = 0, fast = 0, turns = 0;
                    while (fast < vals.length && fast + 1 < vals.length) { slow++; fast += 2; turns++; }
                    const kind = rng.int(0, 1);
                    const head = `head = ${chain(vals)}`;
                    const T = 'mid' + vals.join('');
                    if (kind === 0) return { q: `${CODE(head + '\n\n' + MIDDLE)}What does this print?`, topic: T, ans: num(vals[slow]), sol: `${vals.length} nodes: after ${turns} loop turn${turns === 1 ? '' : 's'} fast ${fast >= vals.length ? 'runs off the end' : 'is on the last node'} and slow is on ${vals[slow]}.`, py: `${NODE}\n${head}\n${MIDDLE}`, expect: String(vals[slow]) };
                    return { q: `${CODE(head)}With the slow/fast loop from the lesson, how many times does the loop body run?`, topic: T, ans: num(turns), sol: `fast moves 2 nodes per turn over ${vals.length} nodes, so the loop runs ${turns} time${turns === 1 ? '' : 's'}.`, py: `${NODE}\n${head}\nslow = fast = head\nturns = 0\nwhile fast is not None and fast.next is not None:\n    slow = slow.next\n    fast = fast.next.next\n    turns += 1\nprint(turns)`, expect: String(turns) };
                },
            },
            {
                id: 'cycle', name: 'Is there a loop?', level: 3,
                directions: 'The slow/fast trick detects a cycle: if fast ever catches slow, the chain loops back on itself.',
                gen(rng) {
                    const vals = values(rng, rng.int(3, 4));
                    const names = ['first', 'second', 'third', 'fourth'].slice(0, vals.length);
                    const loopTo = rng.int(0, vals.length - 1);
                    const cyc = rng.bool(0.55);
                    const build = names.map((nm, i) => `${nm} = Node(${vals[i]}${i < vals.length - 1 ? ', ' + names[i + 1] : ''})`).reverse().join('\n');
                    const src = `${build}${cyc ? `\n${names[names.length - 1]}.next = ${names[loopTo]}` : ''}`;
                    const kind = rng.int(0, 1);
                    const T = 'cy' + vals.join('') + cyc;
                    if (kind === 0) return { q: `${CODE(src)}What does ${C('has_cycle(first)')} return?`, topic: T, ans: HW.tf(cyc), sol: cyc ? `The last node (${vals[vals.length - 1]}) points back to ${vals[loopTo]}, so fast eventually lands on slow.` : `The last node points to None; fast reaches the end and the function returns False.`, py: `${NODE}\n${HAS_CYCLE}\n${src}\nprint(has_cycle(first))`, expect: cyc ? 'True' : 'False' };
                    if (!cyc) return { q: `${CODE(src)}Starting at ${C('first')}, how many values would a traversal print before it reaches ${C('None')}?`, topic: T, ans: num(vals.length), sol: `There is no loop: ${vals.join(' → ')} → None, ${vals.length} values.` };
                    const walk = []; let i = 0; for (let k = 0; k < 6; k++) { walk.push(vals[i]); i = i === vals.length - 1 ? loopTo : i + 1; }
                    return { q: `${CODE(src)}A traversal from ${C('first')} would never stop. Write the <b>first six</b> values it prints.`, topic: T, ans: HW.seq(walk.map(String)), sol: `After ${vals[vals.length - 1]} the pointer jumps back to ${vals[loopTo]} and the values repeat.`, py: `${NODE}\n${src}\ncurrent = first\nfor i in range(6):\n    print(current.value)\n    current = current.next`, expect: walk.join('\n') };
                },
            },
            {
                id: 'reverse-trace', name: 'Reversing, step by step', level: 3,
                directions: 'Trace the lesson\'s reversal loop on this chain. One turn is one run of the four lines in the loop body.',
                gen(rng) {
                    const vals = values(rng, rng.int(4, 5));
                    const k = rng.int(1, vals.length - 1);
                    const prev = vals.slice(0, k).reverse(), rest = vals.slice(k);
                    const kind = rng.int(0, 2);
                    const head = `head = ${chain(vals)}`;
                    const T = 'rv' + vals.join('') + k;
                    const py = (what) => `${NODE}\n${head}\nprevious = None\ncurrent = head\nfor i in range(${k}):\n    upcoming = current.next\n    current.next = previous\n    previous = current\n    current = upcoming\nnode = ${what}\nwhile node is not None:\n    print(node.value)\n    node = node.next`;
                    const loop = REVERSE.split('\n').slice(0, -1).join('\n');
                    if (kind === 0) return { q: `${CODE(head + '\n\n' + loop)}After ${k} turn${k > 1 ? 's' : ''} of the loop, write the chain that starts at ${C('previous')}.`, topic: T, ans: HW.seq(prev.map(String)), sol: `Each turn moves one node from the front of the old chain onto the front of the reversed chain: ${prev.join(' → ')}.`, py: py('previous'), expect: prev.join('\n') };
                    if (kind === 1) return { q: `${CODE(head + '\n\n' + loop)}After ${k} turn${k > 1 ? 's' : ''} of the loop, write the chain that starts at ${C('current')}.`, topic: T, ans: HW.seq(rest.map(String)), sol: `The nodes not yet flipped still hang off current: ${rest.join(' → ')}.`, py: py('current'), expect: rest.join('\n') };
                    return { q: `${CODE(head + '\n\n' + loop)}After ${k} turn${k > 1 ? 's' : ''} of the loop, what does ${C(`${vals[0]}`)}'s node point to (its ${C('.next')})?`, topic: T, ans: HW.text('None'), sol: `The old head was flipped first; its next became previous, which was None at that moment.`, py: `${NODE}\n${head}\nfirst = head\nprevious = None\ncurrent = head\nfor i in range(${k}):\n    upcoming = current.next\n    current.next = previous\n    previous = current\n    current = upcoming\nprint(first.next)`, expect: 'None' };
                },
            },
            {
                id: 'write', name: 'Write the function', level: 3,
                directions: 'The Node class has value and next. Write the function in the box.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    const prints = /^the line|^nothing|^a chain/.test(String(res));
                    return { q: `Write ${C(sig)} that ${does}. With ${C(arg)} it should ${/^a chain/.test(String(res)) ? 'give ' + res : prints ? 'print ' + res : 'return ' + C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), ['Walks the chain with current = current.next', 'Stops at None (checks is not None)', `Gives ${res} for ${arg}`], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['concepts', 3], ['read', 6], ['draw', 6], ['output', 7], ['length-contains', 5], ['after-op', 6], ['fix-bug', 4], ['middle', 3], ['cycle', 3], ['reverse-trace', 3], ['write', 4]],
    });
})();
