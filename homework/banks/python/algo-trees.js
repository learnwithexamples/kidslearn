/* Homework: Trees & BSTs — python/algo-trees.html
   Root, children, leaves, height; the BST rule; inserting; in-order / pre-order / post-order / level order;
   find(); count and total; is it a BST?; which insertion order; writing the small tree functions. */
(function () {
    'use strict';

    const C = HW.c, CODE = HW.code;
    const num = v => HW.text(String(v));
    const pyList = a => '[' + a.join(', ') + ']';
    const NODE = 'class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value = value\n        self.left = left\n        self.right = right';
    const INSERT = 'def insert(root, value):\n    if root is None:\n        return Node(value)\n    if value < root.value:\n        root.left = insert(root.left, value)\n    else:\n        root.right = insert(root.right, value)\n    return root';
    const BUILD = vals => `root = None\nfor v in ${pyList(vals)}:\n    root = insert(root, v)`;
    const PRE = `${NODE}\n\n${INSERT}\n`;

    // ── Tree model ───────────────────────────────────────────────────────
    const node = (v, l = null, r = null) => ({ v, l, r });
    function insert(root, v) { if (!root) return node(v); if (v < root.v) root.l = insert(root.l, v); else root.r = insert(root.r, v); return root; }
    const build = vals => vals.reduce((t, v) => insert(t, v), null);
    const height = t => (t ? 1 + Math.max(height(t.l), height(t.r)) : 0);
    const count = t => (t ? 1 + count(t.l) + count(t.r) : 0);
    const total = t => (t ? t.v + total(t.l) + total(t.r) : 0);
    const inorder = t => (t ? [...inorder(t.l), t.v, ...inorder(t.r)] : []);
    const preorder = t => (t ? [t.v, ...preorder(t.l), ...preorder(t.r)] : []);
    const postorder = t => (t ? [...postorder(t.l), ...postorder(t.r), t.v] : []);
    function levelorder(t) { const out = [], q = [t]; while (q.length) { const n = q.shift(); if (!n) continue; out.push(n.v); if (n.l) q.push(n.l); if (n.r) q.push(n.r); } return out; }
    const leaves = t => (!t ? [] : !t.l && !t.r ? [t.v] : [...leaves(t.l), ...leaves(t.r)]);
    const nodes = t => (t ? [t, ...nodes(t.l), ...nodes(t.r)] : []);
    function parentOf(t, v, p = null) { if (!t) return null; if (t.v === v) return p; return parentOf(t.l, v, t) || parentOf(t.r, v, t); }
    function findPath(t, target) { const path = []; while (t) { path.push(t.v); if (t.v === target) return { path, found: true }; t = target < t.v ? t.l : t.r; } return { path, found: false }; }
    function isBst(t, lo = null, hi = null) { if (!t) return true; if (lo !== null && t.v <= lo) return false; if (hi !== null && t.v >= hi) return false; return isBst(t.l, lo, t.v) && isBst(t.r, t.v, hi); }
    const ctor = t => (t ? `Node(${t.v}${t.l || t.r ? `, ${t.l ? ctor(t.l) : 'None'}, ${t.r ? ctor(t.r) : 'None'}` : ''})` : 'None');
    const sameShape = (a, b) => (!a && !b) || (a && b && a.v === b.v && sameShape(a.l, b.l) && sameShape(a.r, b.r));

    // A random BST of height ≤ 3 with 5–7 distinct values (so it can be drawn).
    function randomVals(rng, n = rng.int(5, 7)) {
        for (;;) {
            const vals = rng.sample(Array.from({ length: 40 }, (_, i) => i + 1), n);
            const t = build(vals);
            if (height(t) === 3 || (n <= 5 && height(t) <= 3)) return vals;
        }
    }
    // Draw a tree of height ≤ 3 as fixed-column ASCII art.
    function draw(t) {
        const W = 26, rows = Array.from({ length: 5 }, () => Array(W).fill(' '));
        const put = (r, c, s) => { const str = String(s); const start = c - Math.floor((str.length - 1) / 2); for (let i = 0; i < str.length; i++) rows[r][start + i] = str[i]; };
        const COL = { root: 12, l: 6, r: 18, ll: 2, lr: 10, rl: 14, rr: 22 };
        put(0, COL.root, t.v);
        if (t.l) { put(1, COL.root - 3, '/'); put(2, COL.l, t.l.v); if (t.l.l) { put(3, COL.l - 2, '/'); put(4, COL.ll, t.l.l.v); } if (t.l.r) { put(3, COL.l + 2, '\\'); put(4, COL.lr, t.l.r.v); } }
        if (t.r) { put(1, COL.root + 3, '\\'); put(2, COL.r, t.r.v); if (t.r.l) { put(3, COL.r - 2, '/'); put(4, COL.rl, t.r.l.v); } if (t.r.r) { put(3, COL.r + 2, '\\'); put(4, COL.rr, t.r.r.v); } }
        return rows.map(r => r.join('').replace(/\s+$/, '')).filter((r, i) => i < 1 + 2 * (height(t) - 1)).join('\n');
    }
    const PIC = t => `<pre class="hw-code">${HW.esc(draw(t))}</pre>`;
    const ORDERS = { 'in-order': ['left, node, right', inorder], 'pre-order': ['node, left, right', preorder], 'post-order': ['left, right, node', postorder], 'level order': ['top to bottom, left to right, using a queue', levelorder] };
    const PY_WALK = { 'in-order': 'def walk(node):\n    if node is None:\n        return\n    walk(node.left)\n    print(node.value)\n    walk(node.right)', 'pre-order': 'def walk(node):\n    if node is None:\n        return\n    print(node.value)\n    walk(node.left)\n    walk(node.right)', 'post-order': 'def walk(node):\n    if node is None:\n        return\n    walk(node.left)\n    walk(node.right)\n    print(node.value)', 'level order': 'from collections import deque\ndef walk(root):\n    queue = deque([root])\n    while queue:\n        node = queue.popleft()\n        print(node.value)\n        if node.left:\n            queue.append(node.left)\n        if node.right:\n            queue.append(node.right)' };

    const CONCEPTS = [
        ['A tree starts at the root and branches out to children.', true, 'Like a family tree or a folder structure.'],
        ['Nodes with no children are called leaves.', true, 'They are at the ends of the branches.'],
        ['The root is the node at the very top of a tree.', true, 'Everything else hangs below it.'],
        ['In a binary tree each node has at most two children.', true, 'A left child and a right child.'],
        ['In a binary tree a node can have three children.', false, 'Binary means at most two: left and right.'],
        ['In a BST, smaller values go left and larger values go right.', true, 'That is the golden rule at every node.'],
        ['In a BST, smaller values go right and larger values go left.', false, 'It is the other way round: smaller left, larger right.'],
        ['Searching a balanced BST is O(log n).', true, 'Each step goes down one level and throws away half the tree — like binary search.'],
        ['In-order traversal of a BST prints the values in sorted order.', true, 'Left (smaller), node, right (larger).'],
        ['Pre-order traversal visits the node before its children.', true, 'Node, left, right — good for copying a tree.'],
        ['Post-order traversal visits the node after both children.', true, 'Left, right, node — good for deleting a tree safely.'],
        ['In-order traversal visits the node first, then left, then right.', false, 'That is pre-order; in-order is left, node, right.'],
        ['The height of an empty tree is 0.', true, 'That is the base case of the height function.'],
        ['The height of a tree with just a root is 1.', true, '1 + max(0, 0).'],
        ['height = 1 + the taller of the two children.', true, '1 + max(height(left), height(right)).'],
        ['Tree traversals are usually written with recursion.', true, 'Each subtree is a smaller tree.'],
        ['Level-order traversal uses a queue instead of recursion.', true, 'Take from the front, add children to the back.'],
        ['The HTML of a web page (the DOM) is a tree.', true, 'Elements nest inside elements.'],
        ['A file system of folders is a tree.', true, 'Folders contain folders and files.'],
        ['Inserting into a BST compares the new value with the root and goes left or right.', true, 'Then it repeats at the child until it finds an empty spot.'],
        ['A new value always becomes the root of a BST.', false, 'It becomes a new leaf; the root stays.'],
        ['In a BST, the smallest value is found by going left as far as possible.', true, 'Smaller values are always to the left.'],
        ['In a BST, the largest value is found by going left as far as possible.', false, 'Largest is to the right.'],
        ['The in-order traversal of the lesson\'s tree from [8, 3, 10, 1, 6, 14] is 1 3 6 8 10 14.', true, 'In-order on a BST is sorted.'],
        ['find(node, target) in a BST never needs to check both children.', true, 'The rule tells it which side the target must be on.'],
        ['A tree with 5 nodes always has height 5.', false, 'Height depends on the shape; a balanced 5-node tree has height 3.'],
        ['count(node) = 1 + count(left) + count(right) counts the nodes.', true, 'Base case: None counts 0.'],
        ['total(node) adds up every value in the tree.', true, 'node.value + total(left) + total(right).'],
        ['Inserting the same values in a different order can build a different tree.', true, 'The first value becomes the root, so the shape changes.'],
        ['Every node in a tree except the root has exactly one parent.', true, 'That is what makes it a tree.'],
    ];

    const TASKS = [
        ['insert(node, value)', 'inserts a value into a BST recursively (smaller left, bigger right) and returns the (possibly new) node', [['None, 8', 'a tree with root 8'], ['the tree from [8, 3], 10', 'root 8 with children 3 and 10'], ['the tree from [8, 3, 10], 6', '6 as the right child of 3']], INSERT],
        ['find(node, target)', 'returns True or False, going left when the target is smaller and right when it is bigger', [['tree [8, 3, 10, 1, 6], 6', 'True'], ['tree [8, 3, 10, 1, 6], 5', 'False'], ['None, 1', 'False']], 'def find(node, target):\n    if node is None:\n        return False\n    if node.value == target:\n        return True\n    if target < node.value:\n        return find(node.left, target)\n    return find(node.right, target)'],
        ['in_order(node)', 'prints the values in order: left subtree, this node, right subtree', [['tree [8, 3, 10, 1, 6]', 'the lines 1, 3, 6, 8, 10'], ['tree [5, 2, 9]', 'the lines 2, 5, 9'], ['None', 'nothing']], 'def in_order(node):\n    if node is None:\n        return\n    in_order(node.left)\n    print(node.value)\n    in_order(node.right)'],
        ['height(node)', 'returns the height: 0 for an empty tree, otherwise 1 + the taller child', [['tree [8, 3, 10, 1]', 3], ['None', 0], ['tree [5]', 1]], 'def height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))'],
        ['count(node)', 'returns how many nodes the tree has', [['tree [8, 3, 10, 1, 6]', 5], ['None', 0], ['tree [4, 2]', 2]], 'def count(node):\n    if node is None:\n        return 0\n    return 1 + count(node.left) + count(node.right)'],
        ['total(node)', 'returns the sum of all the values in the tree', [['tree [8, 3, 10, 1, 6]', 28], ['None', 0], ['tree [4, 2]', 6]], 'def total(node):\n    if node is None:\n        return 0\n    return node.value + total(node.left) + total(node.right)'],
        ['count_leaves(node)', 'returns how many nodes have no children', [['tree [8, 3, 10, 1, 6]', 3], ['tree [5]', 1], ['None', 0]], 'def count_leaves(node):\n    if node is None:\n        return 0\n    if node.left is None and node.right is None:\n        return 1\n    return count_leaves(node.left) + count_leaves(node.right)'],
        ['smallest(node)', 'returns the smallest value in a non-empty BST (keep going left)', [['tree [8, 3, 10, 1, 6]', 1], ['tree [5, 9]', 5], ['tree [7, 4, 6]', 4]], 'def smallest(node):\n    while node.left is not None:\n        node = node.left\n    return node.value'],
        ['largest(node)', 'returns the largest value in a non-empty BST (keep going right)', [['tree [8, 3, 10, 1, 6]', 10], ['tree [5, 9]', 9], ['tree [7, 4, 6]', 7]], 'def largest(node):\n    while node.right is not None:\n        node = node.right\n    return node.value'],
        ['pre_order(node)', 'prints the values node first, then the left subtree, then the right subtree', [['tree [8, 3, 10, 1, 6]', 'the lines 8, 3, 1, 6, 10'], ['tree [5, 2, 9]', 'the lines 5, 2, 9'], ['None', 'nothing']], 'def pre_order(node):\n    if node is None:\n        return\n    print(node.value)\n    pre_order(node.left)\n    pre_order(node.right)'],
        ['post_order(node)', 'prints the left subtree, then the right subtree, then the node', [['tree [8, 3, 10, 1, 6]', 'the lines 1, 6, 3, 10, 8'], ['tree [5, 2, 9]', 'the lines 2, 9, 5'], ['None', 'nothing']], 'def post_order(node):\n    if node is None:\n        return\n    post_order(node.left)\n    post_order(node.right)\n    print(node.value)'],
        ['level_order(root)', 'prints the values level by level using a deque as a queue', [['tree [8, 3, 10, 1, 6]', 'the lines 8, 3, 10, 1, 6'], ['tree [5, 2, 9]', 'the lines 5, 2, 9'], ['tree [4]', 'the line 4']], 'from collections import deque\n\ndef level_order(root):\n    queue = deque([root])\n    while queue:\n        node = queue.popleft()\n        print(node.value)\n        if node.left:\n            queue.append(node.left)\n        if node.right:\n            queue.append(node.right)'],
        ['is_bst(node, low, high)', 'returns True only if every value sits inside its allowed range (start with None for both limits)', [['a proper BST', 'True'], ['a tree with 9 hidden in the left branch of 8', 'False'], ['None', 'True']], 'def is_bst(node, low=None, high=None):\n    if node is None:\n        return True\n    if low is not None and node.value <= low:\n        return False\n    if high is not None and node.value >= high:\n        return False\n    return is_bst(node.left, low, node.value) and is_bst(node.right, node.value, high)'],
        ['count_bigger(node, limit)', 'returns how many values in the tree are bigger than limit', [['tree [8, 3, 10, 1, 6], 5', 3], ['tree [8, 3, 10, 1, 6], 20', 0], ['None, 0', 0]], 'def count_bigger(node, limit):\n    if node is None:\n        return 0\n    me = 1 if node.value > limit else 0\n    return me + count_bigger(node.left, limit) + count_bigger(node.right, limit)'],
    ];

    HW.register({
        id: 'python/algo-trees',
        subject: 'Python', icon: '🌳', title: 'Trees & BSTs',
        page: 'python/algo-trees.html',
        color: '#2f9e44',
        reminder: 'BST rule: smaller values go left, larger go right. In-order (left, node, right) prints a BST in sorted order; pre-order is node first; post-order is node last.',
        practice: [
            {
                id: 'vocab', name: 'Read the tree', level: 1,
                directions: 'Look at the tree and answer.',
                gen(rng) {
                    const vals = randomVals(rng); const t = build(vals);
                    const kind = rng.int(0, 6);
                    const T = 'v' + vals.join('');
                    const all = nodes(t);
                    if (kind === 0) return { q: `${PIC(t)}What is the <b>root</b>?`, topic: T, ans: num(t.v), sol: `The root is the node at the top: ${t.v}.` };
                    if (kind === 1) return { q: `${PIC(t)}Write every <b>leaf</b> (node with no children).`, topic: T, ans: HW.set(leaves(t).map(String)), sol: `Leaves have no children: ${leaves(t).join(', ')}.` };
                    if (kind === 2) return { q: `${PIC(t)}How many <b>leaves</b> does the tree have?`, topic: T, ans: num(leaves(t).length), sol: `The leaves are ${leaves(t).join(', ')}: ${leaves(t).length}.` };
                    if (kind === 3) { const n = rng.pick(all.filter(x => x.l || x.r)); const side = n.l && n.r ? rng.pick(['left', 'right']) : n.l ? 'left' : 'right'; const ch = side === 'left' ? n.l : n.r; return { q: `${PIC(t)}What is the <b>${side} child</b> of ${C(String(n.v))}?`, topic: T, ans: num(ch.v), sol: `${ch.v} hangs ${side === 'left' ? 'down-left' : 'down-right'} from ${n.v}${side === 'left' ? ' (it is smaller)' : ' (it is bigger)'}.` }; }
                    if (kind === 4) { const n = rng.pick(all.filter(x => x !== t)); return { q: `${PIC(t)}What is the <b>parent</b> of ${C(String(n.v))}?`, topic: T, ans: num(parentOf(t, n.v).v), sol: `${n.v} hangs directly below ${parentOf(t, n.v).v}.` }; }
                    if (kind === 5) return { q: `${PIC(t)}What is the <b>height</b> of the tree (number of levels; a lone root has height 1)?`, topic: T, ans: num(height(t)), sol: `The longest path from the root down to a leaf passes through ${height(t)} nodes.` };
                    return { q: `${PIC(t)}How many <b>nodes</b> does the tree have?`, topic: T, ans: num(count(t)), sol: `Count every circle: ${count(t)}.` };
                },
            },
            {
                id: 'concepts', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(CONCEPTS, ([s, t, why]) => ({ q: s, topic: s.slice(0, 32), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'bst-rule', name: 'Where does it go?', level: 1,
                directions: 'Use the BST rule: smaller goes left, larger goes right. Insert the new value into the tree shown.',
                gen(rng) {
                    for (;;) {
                        const vals = randomVals(rng, rng.int(3, 5)); const t = build(vals);
                        if (height(t) > 2) continue;
                        const v = rng.pick(Array.from({ length: 40 }, (_, i) => i + 1).filter(x => !vals.includes(x)));
                        const t2 = build([...vals, v]);
                        if (height(t2) > 3) continue;
                        const kind = rng.int(0, 1);
                        const T = 'br' + vals.join('') + v;
                        if (kind === 0) return { q: `${PIC(t)}We insert ${C(String(v))}. At the root, does it go <b>left</b> or <b>right</b>?`, topic: T, ans: HW.choice2(v < t.v ? 'Left' : 'Right', ['Left', 'Right']), sol: `${v} is ${v < t.v ? 'smaller' : 'bigger'} than the root ${t.v}, so it goes ${v < t.v ? 'left' : 'right'}.` };
                        const p = parentOf(t2, v); const side = p.l && p.l.v === v ? 'left' : 'right';
                        const others = nodes(t).filter(n => n.v !== p.v);
                        const wrong = [`the ${side === 'left' ? 'right' : 'left'} child of ${p.v}`, ...rng.sample(others, Math.min(2, others.length)).map(n => `the ${rng.pick(['left', 'right'])} child of ${n.v}`)];
                        return { q: `${PIC(t)}We insert ${C(String(v))}. Where does it end up?`, topic: T, ans: HW.mc(rng, `the ${side} child of ${p.v}`, wrong, { inline: true }), sol: `${findPath(t2, v).path.slice(0, -1).map((x, i, arr) => `${v} ${v < x ? '<' : '>'} ${x} → ${v < x ? 'left' : 'right'}`).join('; ')}. It becomes the ${side} child of ${p.v}.` };
                    }
                },
            },
            {
                id: 'insert-build', name: 'Build the tree', level: 2,
                directions: 'Values are inserted into an empty BST in the order shown, using the lesson\'s insert().',
                gen(rng) {
                    const vals = randomVals(rng); const t = build(vals);
                    const kind = rng.int(0, 4);
                    const T = 'ib' + vals.join('');
                    const code = BUILD(vals);
                    const ask = (expr, v, why) => ({ q: `${CODE(code)}What does ${C(`print(${expr})`)} print?`, topic: T, ans: num(v), sol: why, py: `${PRE}\n${code}\nprint(${expr})`, expect: String(v) });
                    if (kind === 0 && t.l) return ask('root.left.value', t.l.v, `${vals[0]} is the root; ${t.l.v} is the first value smaller than it, so it becomes the left child.`);
                    if (kind === 1 && t.r) return ask('root.right.value', t.r.v, `${vals[0]} is the root; ${t.r.v} is the first value bigger than it, so it becomes the right child.`);
                    if (kind === 2) { const g = [['root.left.left', t.l && t.l.l], ['root.left.right', t.l && t.l.r], ['root.right.left', t.r && t.r.l], ['root.right.right', t.r && t.r.r]].filter(x => x[1]); if (g.length) { const [e, n] = rng.pick(g); return ask(e + '.value', n.v, `Follow the rule twice from the root ${t.v}: ${findPath(t, n.v).path.join(' → ')}.`); } }
                    if (kind === 3) return { q: `${CODE(code)}Which values are the <b>leaves</b> of the finished tree?`, topic: T, ans: HW.set(leaves(t).map(String)), sol: `Tree: ${preorder(t).join(' ')} (pre-order). Leaves: ${leaves(t).join(', ')}.` };
                    return { q: `${CODE(code)}Draw the tree on scrap paper. What is its <b>height</b>?`, topic: T, ans: num(height(t)), sol: `The deepest value is ${height(t)} levels down.`, py: `${PRE}\ndef height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))\n${code}\nprint(height(root))`, expect: String(height(t)) };
                },
            },
            {
                id: 'traversal', name: 'Walk the tree', level: 2,
                directions: 'Write the values in the order the traversal visits them.',
                gen(rng) {
                    const vals = randomVals(rng); const t = build(vals);
                    const name = rng.pick(Object.keys(ORDERS));
                    const [rule, fn] = ORDERS[name];
                    const out = fn(t);
                    return { q: `${PIC(t)}<b>${HW.cap(name)}</b> traversal (${rule}):`, topic: 'tr' + vals.join(''), ans: HW.seq(out.map(String)), sol: name === 'in-order' ? 'In-order on a BST gives the values in sorted order.' : name === 'pre-order' ? 'Each node is printed before its left and right subtrees.' : name === 'post-order' ? 'Each node is printed after both of its subtrees.' : 'The queue visits the root, then level 2 left to right, then level 3.', py: `${PRE}\n${PY_WALK[name]}\n${BUILD(vals)}\nwalk(root)`, expect: out.join('\n') };
                },
            },
            {
                id: 'measure', name: 'height(), count() and total()', level: 2,
                directions: 'Use the lesson\'s recursive functions on this tree.',
                gen(rng) {
                    const vals = randomVals(rng, rng.int(4, 7)); const t = build(vals);
                    const kind = rng.int(0, 2);
                    const T = 'me' + vals.join('');
                    const FN = { height: 'def height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))', count: 'def count(node):\n    if node is None:\n        return 0\n    return 1 + count(node.left) + count(node.right)', total: 'def total(node):\n    if node is None:\n        return 0\n    return node.value + total(node.left) + total(node.right)' };
                    const name = ['height', 'count', 'total'][kind], v = [height(t), count(t), total(t)][kind];
                    const why = kind === 0 ? `The longest root-to-leaf path has ${v} nodes: 1 + max of the children's heights at each step.` : kind === 1 ? `Every node adds 1: ${v} nodes.` : `${inorder(t).join(' + ')} = ${v}.`;
                    return { q: `${PIC(t)}${CODE(FN[name])}What does ${C(`${name}(root)`)} return?`, topic: T, ans: num(v), sol: why, py: `${PRE}\n${FN[name]}\n${BUILD(vals)}\nprint(${name}(root))`, expect: String(v) };
                },
            },
            {
                id: 'find', name: 'Search the tree', level: 2,
                directions: 'find(node, target) goes left when the target is smaller and right when it is bigger, never checking the other side.',
                gen(rng) {
                    const vals = randomVals(rng); const t = build(vals);
                    const present = rng.bool(0.5);
                    const target = present ? rng.pick(vals) : rng.pick(Array.from({ length: 40 }, (_, i) => i + 1).filter(x => !vals.includes(x)));
                    const { path, found } = findPath(t, target);
                    const kind = rng.int(0, 1);
                    const T = 'f' + vals.join('') + target;
                    const FIND = 'def find(node, target):\n    if node is None:\n        return False\n    print("visit", node.value)\n    if node.value == target:\n        return True\n    if target < node.value:\n        return find(node.left, target)\n    return find(node.right, target)';
                    if (kind === 0) return { q: `${PIC(t)}Which values does ${C(`find(root, ${target})`)} visit, in order?`, topic: T, ans: HW.seq(path.map(String)), sol: `${path.map((x, i) => (i === path.length - 1 ? String(x) : `${x} (${target < x ? 'go left' : 'go right'})`)).join(' → ')}${found ? ' — found.' : ' — then None: not found.'}`, py: `${PRE}\n${FIND}\n${BUILD(vals)}\nfind(root, ${target})`, expect: path.map(x => `visit ${x}`).join('\n') };
                    return { q: `${PIC(t)}What does ${C(`find(root, ${target})`)} return, and how many nodes does it look at?`, topic: T, ans: HW.seq([found ? 'True' : 'False', String(path.length)]), sol: `It visits ${path.join(', ')}: ${path.length} node${path.length === 1 ? '' : 's'}, ${found ? 'ending on the target' : 'then falls off the tree'}.` };
                },
            },
            {
                id: 'output', name: 'What does this print?', level: 2,
                directions: 'Write the exact output, one value per line.',
                gen(rng) {
                    const kind = rng.int(0, 4);
                    let src, out, why;
                    if (kind === 0) { const vals = randomVals(rng, 3); const t = build(vals); if (!t.l || !t.r) return this.gen(rng); src = `${NODE}\n\nroot = Node(${t.v})\nroot.left = Node(${t.l.v})\nroot.right = Node(${t.r.v})\nprint(root.value)\nprint(root.left.value)\nprint(root.right.value)`; out = `${t.v}\n${t.l.v}\n${t.r.v}`; why = 'The three prints read the root, its left child and its right child.'; }
                    else if (kind === 1) { const vals = randomVals(rng, rng.int(4, 5)); const t = build(vals); src = `${NODE}\n\n${PY_WALK['in-order'].replace(/walk/g, 'in_order')}\n\nroot = ${ctor(t)}\nin_order(root)`; out = inorder(t).join('\n'); why = 'In-order on a BST prints the values in sorted order.'; }
                    else if (kind === 2) { const vals = randomVals(rng, rng.int(4, 5)); const t = build(vals); src = `${NODE}\n\n${PY_WALK['pre-order'].replace(/walk/g, 'pre_order')}\n\nroot = ${ctor(t)}\npre_order(root)`; out = preorder(t).join('\n'); why = 'Pre-order prints each node before its children.'; }
                    else if (kind === 3) { const vals = randomVals(rng, rng.int(4, 6)); const t = build(vals); src = `${NODE}\n\ndef height(node):\n    if node is None:\n        return 0\n    return 1 + max(height(node.left), height(node.right))\n\nroot = ${ctor(t)}\nprint(height(root))\nprint(height(root.left))`; out = `${height(t)}\n${height(t.l)}`; why = `The whole tree has height ${height(t)}; the left subtree has height ${height(t.l)}${t.l ? '' : ' (it is None)'}.`; }
                    else { const vals = randomVals(rng, rng.int(4, 5)); const t = build(vals); src = `${NODE}\n\n${INSERT}\n\n${BUILD(vals)}\nprint(root.value)\nprint(root.left is None)\nprint(root.right is None)`; out = `${t.v}\n${t.l ? 'False' : 'True'}\n${t.r ? 'False' : 'True'}`; why = `${vals[0]} becomes the root; ${t.l ? `${t.l.v} is on the left` : 'nothing is smaller, so left is None'}; ${t.r ? `${t.r.v} is on the right` : 'nothing is bigger, so right is None'}.`; }
                    return { q: CODE(src), topic: 'o' + kind, ans: HW.text(out, [out], { exact: true }), sol: why, py: src, expect: out };
                },
            },
            {
                id: 'is-bst', name: 'Is it really a search tree?', level: 3,
                directions: 'Every value must be bigger than everything in its left subtree and smaller than everything in its right subtree.',
                gen(rng) {
                    const vals = randomVals(rng, rng.int(5, 7)); let t = build(vals);
                    const broken = rng.bool(0.55);
                    let culprit = null;
                    if (broken) {
                        // Replace a leaf's value with one that breaks the rule somewhere above it (but not at its own parent).
                        const ls = nodes(t).filter(n => !n.l && !n.r && parentOf(t, n.v) !== t);
                        if (!ls.length) return this.gen(rng);
                        const leaf = rng.pick(ls), p = parentOf(t, leaf.v);
                        const inLeftOfRoot = leaf.v < t.v;
                        const cand = Array.from({ length: 45 }, (_, i) => i + 1).filter(x => !vals.includes(x) && (inLeftOfRoot ? x > t.v : x < t.v) && (p.l === leaf ? x < p.v : x > p.v));
                        if (!cand.length) return this.gen(rng);
                        leaf.v = rng.pick(cand); culprit = leaf.v;
                        if (isBst(t)) return this.gen(rng);
                    }
                    const kind = rng.int(0, 1);
                    const T = 'bst' + inorder(t).join('');
                    const src = `${NODE}\n\n${TASKS[12][3]}\n\nroot = ${ctor(t)}\nprint(is_bst(root))`;
                    if (kind === 0 || !broken) return { q: `${PIC(t)}Is this a valid binary search tree?`, topic: T, ans: HW.tf(!broken), sol: broken ? `${culprit} sits in the ${culprit > t.v ? 'left' : 'right'} branch of ${t.v} but is ${culprit > t.v ? 'bigger' : 'smaller'} than ${t.v}.` : 'At every node the left side is smaller and the right side is bigger.', py: src, expect: broken ? 'False' : 'True' };
                    return { q: `${PIC(t)}This tree breaks the BST rule. Which value is in the wrong place?`, topic: T, ans: num(culprit), sol: `${culprit} is in the ${culprit > t.v ? 'left' : 'right'} branch of ${t.v}, so it should be ${culprit > t.v ? 'smaller' : 'bigger'} than ${t.v}.` };
                },
            },
            {
                id: 'order', name: 'Which order built it?', level: 3,
                directions: 'Think about how insertion builds a BST: the first value becomes the root.',
                gen(rng) {
                    const vals = randomVals(rng, rng.int(5, 6)); const t = build(vals);
                    const kind = rng.int(0, 2);
                    const T = 'or' + vals.join('');
                    if (kind === 0) {
                        // Wrong orders build a different tree.
                        const wrong = [];
                        for (let tries = 0; tries < 50 && wrong.length < 3; tries++) { const p = rng.shuffle(vals); if (p[0] === vals[0]) continue; const s = pyList(p); if (!sameShape(build(p), t) && !wrong.includes(s)) wrong.push(s); }
                        if (wrong.length < 3) return this.gen(rng);
                        return { q: `${PIC(t)}Which insertion order builds exactly this tree?`, topic: T, ans: HW.mc(rng, C(pyList(vals)), wrong.map(C)), sol: `The first value inserted becomes the root, so the order must start with ${t.v}; the rest then fall into place.` };
                    }
                    if (kind === 1) return { q: `A BST was built and its pre-order traversal is ${C(pyList(preorder(t)))}. What is its in-order traversal?`, topic: T, ans: HW.seq(inorder(t).map(String)), sol: 'In-order on a BST is always the sorted order — no drawing needed.', py: `${PRE}\n${PY_WALK['in-order']}\n${BUILD(preorder(t))}\nwalk(root)`, expect: inorder(t).join('\n') };
                    const other = rng.shuffle(vals);
                    if (other[0] === vals[0]) return this.gen(rng);
                    const t2 = build(other);
                    return { q: `Values ${C(pyList(vals))} are inserted in that order. Then the <b>same</b> values are inserted in the order ${C(pyList(other))}. Do the two trees have the same shape, and what is the root of the second tree?`, topic: T, ans: HW.seq([sameShape(t, t2) ? 'Yes' : 'No', String(t2.v)]), sol: `The root is always the first value inserted, so the second tree's root is ${other[0]}${sameShape(t, t2) ? '; the shapes happen to match' : ' and the shape differs'}.` };
                },
            },
            {
                id: 'write', name: 'Write the function', level: 3,
                directions: 'Node has value, left and right. Write the function in the box using recursion where it helps.',
                gen(rng) {
                    const [sig, does, examples, sol] = rng.pick(TASKS);
                    const [arg, res] = rng.pick(examples);
                    const fn = sig.split('(')[0];
                    const prints = /^the line|^nothing/.test(String(res));
                    const gives = /^a tree|^root|^\d+ as/.test(String(res));
                    return { q: `Write ${C(sig)} that ${does}. With ${C(arg)} it should ${gives ? 'give ' + res : prints ? 'print ' + res : 'return ' + C(String(res))}.`, topic: fn,
                        ans: HW.open(CODE(sol), ['Handles node is None (the base case)', /left|right/.test(sol) ? 'Uses node.left and node.right correctly' : 'Walks the tree', `Gives ${res} for ${arg}`], { grid: true, lines: sol.split('\n').length + 2 }) };
                },
            },
        ],
        assignment: [['vocab', 6], ['concepts', 3], ['bst-rule', 6], ['insert-build', 5], ['traversal', 7], ['measure', 4], ['find', 4], ['output', 5], ['is-bst', 3], ['order', 3], ['write', 4]],
    });
})();
