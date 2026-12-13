/* Homework: Logical Operators — logic/logical-operators.html
   AND (∧), OR (∨), NOT (¬); truth tables; inclusive OR; combining operators; De Morgan's laws. */
(function () {
    'use strict';

    // ── Expressions: a tiny syntax tree that is rendered and evaluated from one source ──
    const V = v => ({ t: 'var', v });
    const N = a => ({ t: 'not', a });
    const AND = (a, b) => ({ t: 'and', a, b });
    const OR = (a, b) => ({ t: 'or', a, b });
    const lit = (v, neg) => (neg ? N(V(v)) : V(v));
    const render = e => {
        if (e.t === 'var') return e.v;
        if (e.t === 'not') return e.a.t === 'var' ? `¬${e.a.v}` : `¬(${render(e.a)})`;
        const side = x => (x.t === 'and' || x.t === 'or' ? `(${render(x)})` : render(x));
        return `${side(e.a)} ${e.t === 'and' ? '∧' : '∨'} ${side(e.b)}`;
    };
    const ev = (e, vals) => e.t === 'var' ? vals[e.v] : e.t === 'not' ? !ev(e.a, vals) : e.t === 'and' ? ev(e.a, vals) && ev(e.b, vals) : ev(e.a, vals) || ev(e.b, vals);
    const EX = s => `<b>${s}</b>`;
    const T = v => (v ? 'T' : 'F');
    const TF = v => (v ? 'True' : 'False');
    const tfAns = v => HW.choice2(TF(v), ['True', 'False']);
    const ROWS = [{ p: true, q: true }, { p: true, q: false }, { p: false, q: true }, { p: false, q: false }];
    const ROWS3 = [];
    for (const p of [true, false]) for (const q of [true, false]) for (const r of [true, false]) ROWS3.push({ p, q, r });

    /** Every expression of two literals: (±p op ±q), (±q op ±p), and each negated as a whole — 32. */
    const TWO = [];
    for (const order of [['p', 'q'], ['q', 'p']]) for (const na of [false, true]) for (const nb of [false, true]) for (const op of [AND, OR]) {
        const e = op(lit(order[0], na), lit(order[1], nb));
        TWO.push(e, N(e));
    }
    const SIMPLE = TWO.filter(e => e.t !== 'not');   // the 16 without an outer ¬
    /** Three-literal conjunctions and disjunctions (p, q, r in order): 8 + 8. */
    const THREE_AND = [], THREE_OR = [];
    for (const np of [false, true]) for (const nq of [false, true]) for (const nr of [false, true]) {
        THREE_AND.push(AND(AND(lit('p', np), lit('q', nq)), lit('r', nr)));
        THREE_OR.push(OR(OR(lit('p', np), lit('q', nq)), lit('r', nr)));
    }
    // Render three-literal chains without inner parentheses (∧ and ∨ are associative).
    const render3 = e => render(e).replace(/^\((.*?)\) ([∧∨]) /, '$1 $2 ');

    // ── Statement pairs for word problems: [p, ¬p, q, ¬q] ────────────────
    const PAIRS = [
        ['It is raining', 'It is not raining', 'I have an umbrella', 'I do not have an umbrella'],
        ['The light is on', 'The light is not on', 'The door is open', 'The door is not open'],
        ['The oven is hot', 'The oven is not hot', 'The cake is ready', 'The cake is not ready'],
        ['Sam is at home', 'Sam is not at home', 'The TV is on', 'The TV is not on'],
        ['The sun is shining', 'The sun is not shining', 'The pool is open', 'The pool is not open'],
        ['Mia likes pizza', 'Mia does not like pizza', 'Mia likes soup', 'Mia does not like soup'],
        ['The bus is late', 'The bus is not late', 'Ben is running', 'Ben is not running'],
        ['It is Saturday', 'It is not Saturday', 'The library is open', 'The library is not open'],
        ['The dog is barking', 'The dog is not barking', 'The mail has arrived', 'The mail has not arrived'],
        ['The phone is charged', 'The phone is not charged', 'The alarm is set', 'The alarm is not set'],
        ['The window is closed', 'The window is not closed', 'The room is warm', 'The room is not warm'],
        ['Zoe passed the test', 'Zoe did not pass the test', 'Zoe got a sticker', 'Zoe did not get a sticker'],
        ['The team won', 'The team did not win', 'The crowd cheered', 'The crowd did not cheer'],
        ['The kettle is boiling', 'The kettle is not boiling', 'The toast is done', 'The toast is not done'],
    ];
    const lower = s => (/^(The|It) /.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);   // keep names capitalized
    /** English for a two-literal expression without an outer ¬, e.g. "It is not raining and I have an umbrella." */
    const words = (e, pair) => {
        const txt = l => { const neg = l.t === 'not'; const v = neg ? l.a.v : l.v; return v === 'p' ? pair[neg ? 1 : 0] : pair[neg ? 3 : 2]; };
        return `${txt(e.a)} ${e.t === 'and' ? 'and' : 'or'} ${lower(txt(e.b))}.`;
    };

    // Promises for inclusive OR: "I will X or I will Y."
    const DEEDS = [['go swimming', 'go biking'], ['bake cookies', 'bake a pie'], ['read a book', 'watch a movie'], ['call Grandma', 'write her a letter'], ['clean the garage', 'mow the lawn'], ['play soccer', 'play chess'], ['buy apples', 'buy pears'], ['visit the zoo', 'visit the museum'], ['wear a hat', 'wear sunglasses'], ['feed the fish', 'walk the dog']];
    const KIDS = ['Ava', 'Noah', 'Priya', 'Omar', 'Lena', 'Kai', 'Rosa', 'Theo', 'Hana', 'Jamal'];

    // Number conditions for AND/OR/NOT with real numbers.
    const COND = [
        { s: n => `${n} is even`, f: n => n % 2 === 0 }, { s: n => `${n} is odd`, f: n => n % 2 === 1 },
        { s: (n, k) => `${n} &gt; ${k}`, f: (n, k) => n > k, k: true }, { s: (n, k) => `${n} &lt; ${k}`, f: (n, k) => n < k, k: true },
        { s: n => `${n} is a multiple of 3`, f: n => n % 3 === 0 }, { s: n => `${n} is a multiple of 5`, f: n => n % 5 === 0 },
        { s: n => `${n} is a two-digit number`, f: n => n >= 10 && n <= 99 },
    ];
    const cond = (rng, n) => { const c = rng.pick(COND); const k = c.k ? rng.pick([10, 15, 20, 25, 30, 40]) : null; return { s: c.s(n, k), v: c.f(n, k) }; };

    // [question, answer, wrong choices, why]
    const FACTS = [
        ['Which operator is true only when BOTH statements are true?', 'AND (∧)', ['OR (∨)', 'NOT (¬)'], 'A conjunction needs both parts true.'],
        ['Which operator is true when AT LEAST ONE statement is true?', 'OR (∨)', ['AND (∧)', 'NOT (¬)'], 'A disjunction needs only one true part.'],
        ['Which operator flips a statement’s truth value?', 'NOT (¬)', ['AND (∧)', 'OR (∨)'], 'Negation turns T into F and F into T.'],
        ['Which symbol stands for AND?', '∧', ['∨', '¬'], '∧ is the conjunction symbol (its point is up, like a capital A without the bar).'],
        ['Which symbol stands for OR?', '∨', ['∧', '¬'], '∨ is the disjunction symbol (it looks like a v, as in Latin “vel” = or).'],
        ['Which symbol stands for NOT?', '¬', ['∧', '∨'], '¬ is the negation symbol.'],
        ['What does the symbol ∧ mean?', 'AND', ['OR', 'NOT'], 'p ∧ q is read “p and q”.'],
        ['What does the symbol ∨ mean?', 'OR', ['AND', 'NOT'], 'p ∨ q is read “p or q”.'],
        ['What does the symbol ¬ mean?', 'NOT', ['AND', 'OR'], '¬p is read “not p”.'],
        ['Another name for AND (p ∧ q) is…', 'conjunction', ['disjunction', 'negation'], 'AND joins (conjoins) two statements.'],
        ['Another name for OR (p ∨ q) is…', 'disjunction', ['conjunction', 'negation'], 'OR offers alternatives — a disjunction.'],
        ['Another name for NOT (¬p) is…', 'negation', ['conjunction', 'disjunction'], 'NOT negates a statement.'],
        ['A conjunction p ∧ q is FALSE when…', 'at least one of p, q is false', ['both p and q are true', 'at least one of p, q is true'], 'AND needs both parts true; one false part spoils it.'],
        ['A disjunction p ∨ q is FALSE when…', 'both p and q are false', ['at least one of p, q is false', 'exactly one of p, q is true'], 'OR is true as long as one part is true.'],
        ['In logic, OR is inclusive. So when p and q are BOTH true, p ∨ q is…', 'true', ['false', 'undefined'], 'Inclusive OR means “at least one”, so both is fine.'],
        ['How many rows does a truth table for p and q have?', '4', ['2', '3', '8'], 'Two statements, each T or F: 2 × 2 = 4 combinations.'],
        ['How many rows does a truth table for p, q and r have?', '8', ['3', '4', '6'], 'Three statements: 2 × 2 × 2 = 8 combinations.'],
        ['In how many of the 4 rows of its truth table is p ∧ q true?', '1', ['2', '3', '4'], 'Only the TT row makes an AND true.'],
        ['In how many of the 4 rows of its truth table is p ∨ q true?', '3', ['1', '2', '4'], 'Only the FF row makes an OR false.'],
        ['When combining operators, which part do you evaluate first?', 'the part inside parentheses', ['the part on the left', 'the NOT at the front'], 'Just like in math, parentheses come first.'],
        ['De Morgan’s law says ¬(p ∨ q) is equivalent to…', '¬p ∧ ¬q', ['¬p ∨ ¬q', 'p ∧ q'], '“Not (p or q)” means neither: not p and not q.'],
        ['De Morgan’s law says ¬(p ∧ q) is equivalent to…', '¬p ∨ ¬q', ['¬p ∧ ¬q', 'p ∨ q'], '“Not (p and q)” means at least one fails: not p or not q.'],
        ['“I like pizza AND I like ice cream” is true only if…', 'I like both', ['I like at least one', 'I like neither'], 'AND needs both parts true.'],
        ['“You can have cake OR pie” (logic’s OR) is false only if…', 'you have neither', ['you have both', 'you have exactly one'], 'OR is false only when both parts are false.'],
    ];
    const REPHRASE = ['', 'Choose the correct answer. ', 'Think about the truth tables. '];

    const tableHTML = (cols, rows, hide) => {
        let h = `<table class="hw-tt"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>`;
        rows.forEach((row, i) => { h += '<tr>' + row.map((c, j) => `<td style="text-align:center">${hide && hide[0] === i && hide[1] === j ? '<b>?</b>' : c}</td>`).join('') + '</tr>'; });
        return h + '</table>';
    };

    HW.register({
        id: 'logic/logical-operators',
        subject: 'Logic', icon: '⚙️', title: 'Logical Operators',
        page: 'logic/logical-operators.html',
        color: '#5f3dc4',
        reminder: 'AND (∧) is true only when both parts are true. OR (∨) is true when at least one part is true (both is fine). NOT (¬) flips the truth value. Work inside parentheses first.',
        practice: [
            {
                id: 'and-or-eval', name: 'AND, OR and NOT', level: 1,
                directions: 'Use the truth values given to find the truth value of the expression.',
                gen(rng) {
                    const row = rng.pick(ROWS);
                    const e = rng.pick([AND(V('p'), V('q')), OR(V('p'), V('q')), N(V('p')), N(V('q'))]);
                    const v = ev(e, row);
                    const t = rng.int(0, 2);
                    const why = e.t === 'and' ? (v ? 'both p and q are true, so the AND is true.' : 'AND needs both to be true, and at least one is false.') : e.t === 'or' ? (v ? 'OR needs only one true part.' : 'OR is false only when both parts are false.') : `NOT flips ${e.a.v} = ${T(row[e.a.v])} to ${T(v)}.`;
                    if (t === 0) return { q: `p is ${T(row.p)} and q is ${T(row.q)}. What is ${EX(render(e))}?`, topic: 'sym', ans: tfAns(v), sol: `${render(e)} = ${T(v)}: ${why}` };
                    const pair = rng.pick(PAIRS);
                    if (t === 1) return { q: `Let p = “${pair[0]}.” (${TF(row.p).toUpperCase()}) and q = “${pair[2]}.” (${TF(row.q).toUpperCase()}). What is the truth value of ${EX(render(e))}?`, topic: pair[0], ans: tfAns(v), sol: `${render(e)} = ${T(v)}: ${why}` };
                    if (e.t === 'not') return this.gen(rng);
                    return { q: `“${pair[0]}” is ${TF(row.p).toUpperCase()} and “${pair[2]}” is ${TF(row.q).toUpperCase()}. Is “${words(e, pair)}” (that is, ${EX(render(e))}) true?`, topic: pair[0], ans: tfAns(v), sol: `${render(e)} = ${T(v)}: ${why}` };
                },
            },
            {
                id: 'number-and-or', name: 'AND / OR with numbers', level: 1,
                directions: 'Decide whether each part is true for the given number, then combine with AND or OR.',
                gen(rng) {
                    const n = rng.int(1, 60);
                    let a = cond(rng, n), b = cond(rng, n);
                    if (a.s === b.s) return this.gen(rng);
                    const op = rng.pick(['AND', 'OR']);
                    const v = op === 'AND' ? a.v && b.v : a.v || b.v;
                    return { q: `“(${a.s}) ${op} (${b.s})”`, topic: 'num', ans: tfAns(v), sol: `“${a.s}” is ${T(a.v)} and “${b.s}” is ${T(b.v)}; ${T(a.v)} ${op === 'AND' ? '∧' : '∨'} ${T(b.v)} = ${T(v)}.` };
                },
            },
            {
                id: 'terms', name: 'Operators and symbols', level: 1,
                directions: 'Choose the correct answer.',
                gen(rng) {
                    const [q, a, w, why] = rng.pick(FACTS);
                    return { q: rng.pick(REPHRASE) + q, topic: a, ans: HW.mc(rng, a, w, { inline: true }), sol: why };
                },
            },
            {
                id: 'truth-table', name: 'Complete the truth table', level: 2,
                directions: 'One cell of the table is missing (?). What belongs there?',
                gen(rng) {
                    const e = rng.pick(TWO);
                    const hasNot = /¬/.test(render(e));
                    const inner = []; // intermediate columns: ¬p, ¬q when used as literals
                    if (/¬p/.test(render(e))) inner.push(N(V('p')));
                    if (/¬q/.test(render(e))) inner.push(N(V('q')));
                    if (e.t === 'not') inner.push(e.a);
                    const cols = ['p', 'q', ...inner.map(render), render(e)];
                    const rows = ROWS.map(r => [T(r.p), T(r.q), ...inner.map(x => T(ev(x, r))), T(ev(e, r))]);
                    const hideRow = rng.int(0, 3);
                    const v = ev(e, ROWS[hideRow]);
                    return {
                        q: `Truth table for ${EX(render(e))}:${tableHTML(cols, rows, [hideRow, cols.length - 1])}Row ${hideRow + 1}: p = ${T(ROWS[hideRow].p)}, q = ${T(ROWS[hideRow].q)}.`,
                        ans: HW.choice2(T(v), ['T', 'F']),
                        sol: `${hasNot ? 'Work out the ¬ parts first, then ' : ''}${e.t === 'not' ? `${render(e.a)} is ${T(!v)} in this row, so its negation is ${T(v)}.` : e.t === 'and' ? `AND is true only when both parts are true: ${T(v)}.` : `OR is true when at least one part is true: ${T(v)}.`}`,
                    };
                },
            },
            {
                id: 'expr-eval', name: 'Evaluate the expression', level: 2,
                directions: 'Use the given truth values. Evaluate parentheses first, then ¬, then ∧ / ∨.',
                gen(rng) {
                    const row = rng.pick(ROWS);
                    const e = rng.pick(TWO);
                    const v = ev(e, row);
                    const step = x => `${render(x)} = ${T(ev(x, row))}`;
                    const inner = e.t === 'not' ? e.a : e;
                    const parts = [inner.a, inner.b].filter(x => x.t === 'not').map(step);
                    const iv = ev(inner, row);
                    const reason = inner.t === 'and' ? (iv ? 'both parts true' : 'at least one part false') : (iv ? 'at least one part true' : 'both parts false');
                    const sol = [...parts, `${step(inner)} (${reason})`, ...(e.t === 'not' ? [`so ${render(e)} = ${T(v)}`] : [])].join('; ') + '.';
                    return { q: `p = ${T(row.p)}, q = ${T(row.q)}. Evaluate ${EX(render(e))}.`, ans: tfAns(v), sol };
                },
            },
            {
                id: 'de-morgan', name: "De Morgan's laws", level: 2,
                directions: 'Choose the expression or sentence that means the same thing.',
                gen(rng) {
                    const orLaw = rng.bool();
                    const t = rng.int(0, 3);
                    const [x, y] = rng.pick([['p', 'q'], ['q', 'r'], ['a', 'b'], ['r', 's']]);
                    if (t === 0) {
                        const q = orLaw ? `¬(${x} ∨ ${y})` : `¬(${x} ∧ ${y})`, a = orLaw ? `¬${x} ∧ ¬${y}` : `¬${x} ∨ ¬${y}`;
                        return { q: `Which expression is equivalent to ${EX(q)}?`, topic: 'dm' + orLaw, ans: HW.mc(rng, a, [orLaw ? `¬${x} ∨ ¬${y}` : `¬${x} ∧ ¬${y}`, orLaw ? `¬${x} ∧ ${y}` : `${x} ∨ ¬${y}`, orLaw ? `${x} ∧ ${y}` : `${x} ∨ ${y}`], { inline: true }), sol: `De Morgan: negating ${orLaw ? 'an OR' : 'an AND'} gives ${orLaw ? 'an AND' : 'an OR'} of the negations.` };
                    }
                    if (t === 1) {
                        const q = orLaw ? `¬${x} ∧ ¬${y}` : `¬${x} ∨ ¬${y}`, a = orLaw ? `¬(${x} ∨ ${y})` : `¬(${x} ∧ ${y})`;
                        return { q: `Which expression is equivalent to ${EX(q)}?`, topic: 'dm' + orLaw, ans: HW.mc(rng, a, [orLaw ? `¬(${x} ∧ ${y})` : `¬(${x} ∨ ${y})`, orLaw ? `${x} ∨ ${y}` : `${x} ∧ ${y}`, orLaw ? `¬${x} ∨ ${y}` : `¬${x} ∧ ${y}`], { inline: true }), sol: `De Morgan: ${q} says ${orLaw ? 'neither is true, i.e. not (' + x + ' or ' + y + ')' : 'at least one is false, i.e. not (' + x + ' and ' + y + ')'}.` };
                    }
                    const pair = rng.pick(PAIRS);
                    if (t === 2) {
                        const right = orLaw ? '¬(p ∨ q)' : '¬(p ∧ q)';
                        const sentence = orLaw ? `Neither “${lower(pair[0])}” nor “${lower(pair[2])}” is true.` : `“${pair[0]}” and “${lower(pair[2])}” are not both true.`;
                        return { q: `Let p = “${pair[0]}.” and q = “${pair[2]}.” Which expression says: ${sentence}`, topic: pair[0], ans: HW.mc(rng, right, [orLaw ? '¬(p ∧ q)' : '¬(p ∨ q)', orLaw ? '¬p ∨ q' : 'p ∨ ¬q', orLaw ? 'p ∧ ¬q' : '¬p ∧ q'], { inline: true }), sol: orLaw ? '“Neither” means not (p or q), which is also ¬p ∧ ¬q.' : '“Not both” means not (p and q), which is also ¬p ∨ ¬q.' };
                    }
                    const sentence = `It is NOT the case that (${lower(pair[0])} ${orLaw ? 'or' : 'and'} ${lower(pair[2])}).`;
                    const right = `${pair[1]} ${orLaw ? 'and' : 'or'} ${lower(pair[3])}.`;
                    const wrong = [`${pair[1]} ${orLaw ? 'or' : 'and'} ${lower(pair[3])}.`, `${pair[0]} ${orLaw ? 'and' : 'or'} ${lower(pair[2])}.`, `${pair[1]} ${orLaw ? 'and' : 'or'} ${lower(pair[2])}.`];
                    return { q: `“${sentence}” Which sentence means the same?`, topic: pair[0], ans: HW.mc(rng, right, wrong), sol: `¬(p ${orLaw ? '∨' : '∧'} q) ≡ ¬p ${orLaw ? '∧' : '∨'} ¬q: ${orLaw ? 'neither part is true' : 'at least one part is false'}.` };
                },
            },
            {
                id: 'translate', name: 'Words ↔ symbols', level: 2,
                directions: 'Match the sentence with its logical expression.',
                gen(rng) {
                    const pair = rng.pick(PAIRS);
                    const e = rng.pick(SIMPLE.filter(x => x.a.t === 'var' ? x.a.v === 'p' : x.a.a.v === 'p'));   // p-part first, so the sentence order matches
                    const intro = `Let p = “${pair[0]}.” and q = “${pair[2]}.”`;
                    const swapOp = x => (x.t === 'and' ? OR : AND)(x.a, x.b);
                    const flipA = x => ({ ...x, a: x.a.t === 'not' ? x.a.a : N(x.a) });
                    const flipB = x => ({ ...x, b: x.b.t === 'not' ? x.b.a : N(x.b) });
                    const alts = [swapOp(e), flipA(e), flipB(e)];
                    if (rng.bool()) return { q: `${intro} Which expression says: “${words(e, pair)}”`, topic: pair[0], ans: HW.mc(rng, render(e), alts.map(render), { inline: true }), sol: `“${words(e, pair)}” uses ${e.t === 'and' ? 'AND (∧)' : 'OR (∨)'} to join p and q${/¬/.test(render(e)) ? ', with NOT (¬) on the part that says “not”' : ''}.` };
                    return { q: `${intro} Which sentence says ${EX(render(e))}?`, topic: pair[0], ans: HW.mc(rng, words(e, pair), alts.map(x => words(x, pair))), sol: `${render(e)}: ${e.t === 'and' ? '“and” joins the two parts' : '“or” joins the two parts'}${/¬/.test(render(e)) ? '; a ¬ makes that part negative' : ''}.` };
                },
            },
            {
                id: 'inclusive-or', name: 'Inclusive OR in real life', level: 2,
                directions: 'In logic, OR means “at least one” (both is allowed). AND means both. Was the statement true?',
                gen(rng) {
                    const kid = rng.pick(KIDS), [a, b] = rng.pick(DEEDS);
                    const op = rng.pick(['and', 'or']);
                    const did = rng.int(0, 3);   // 0 both, 1 only a, 2 only b, 3 neither
                    const outcome = ['did both', `only ${a.replace(/^(go|bake|read|watch|call|write|clean|mow|play|buy|visit|wear|feed|walk)\b/, m => ({ go: 'went', bake: 'baked', read: 'read', watch: 'watched', call: 'called', write: 'wrote', clean: 'cleaned', mow: 'mowed', play: 'played', buy: 'bought', visit: 'visited', wear: 'wore', feed: 'fed', walk: 'walked' })[m])}`, `only ${b.replace(/^(go|bake|read|watch|call|write|clean|mow|play|buy|visit|wear|feed|walk)\b/, m => ({ go: 'went', bake: 'baked', read: 'read', watch: 'watched', call: 'called', write: 'wrote', clean: 'cleaned', mow: 'mowed', play: 'played', buy: 'bought', visit: 'visited', wear: 'wore', feed: 'fed', walk: 'walked' })[m])}`, 'did neither'][did];
                    const A = did === 0 || did === 1, B = did === 0 || did === 2;
                    const v = op === 'and' ? A && B : A || B;
                    return { q: `${kid} said: “I will ${a} ${op} I will ${b}.” ${kid} ${outcome}. In logic, was ${kid}’s statement true?`, topic: a, ans: tfAns(v), sol: op === 'and' ? (v ? 'AND is true because both parts happened.' : 'AND needs both parts; at least one did not happen.') : (v ? (did === 0 ? 'Inclusive OR is still true when both happen.' : 'OR only needs one part to happen.') : 'OR is false only when neither part happens.') };
                },
            },
            {
                id: 'number-expr', name: 'NOT with numbers', level: 2,
                directions: 'Decide whether each part is true for the number, apply NOT where shown, then combine.',
                gen(rng) {
                    const n = rng.int(1, 60);
                    let a = cond(rng, n), b = cond(rng, n);
                    if (a.s === b.s) return this.gen(rng);
                    const op = rng.pick(['∧', '∨']);
                    const negA = rng.bool(), negB = negA ? rng.bool(0.3) : true;
                    const av = negA ? !a.v : a.v, bv = negB ? !b.v : b.v;
                    const v = op === '∧' ? av && bv : av || bv;
                    return { q: `${EX(`${negA ? '¬' : ''}(${a.s}) ${op} ${negB ? '¬' : ''}(${b.s})`)}`, topic: 'numexpr', ans: tfAns(v), sol: `“${a.s}” is ${T(a.v)}${negA ? `, so ¬ makes it ${T(av)}` : ''}; “${b.s}” is ${T(b.v)}${negB ? `, so ¬ makes it ${T(bv)}` : ''}; ${T(av)} ${op} ${T(bv)} = ${T(v)}.` };
                },
            },
            {
                id: 'count-rows', name: 'Count the true rows', level: 3,
                directions: 'Think of the whole truth table (TT, TF, FT, FF). In how many rows is the expression true?',
                gen(rng) {
                    const e = rng.pick(TWO);
                    const trueRows = ROWS.filter(r => ev(e, r));
                    const n = trueRows.length;
                    return { q: `${EX(render(e))}`, ans: HW.text(String(n), [String(n), ['zero', 'one', 'two', 'three', 'four'][n]]), sol: n === 0 ? 'It is false in every row.' : `True when (p, q) = ${trueRows.map(r => `(${T(r.p)}, ${T(r.q)})`).join(', ')}: ${n} row${n > 1 ? 's' : ''}.` };
                },
            },
            {
                id: 'find-values', name: 'Find the truth values', level: 3,
                directions: 'Only one combination of truth values works. Write them in order (for example “T, F” or “T, F, T”).',
                gen(rng) {
                    const three = rng.bool();
                    const pool = three ? [...THREE_AND, ...THREE_OR] : TWO;
                    const rows = three ? ROWS3 : ROWS;
                    const e = rng.pick(pool);
                    const trues = rows.filter(r => ev(e, r)), falses = rows.filter(r => !ev(e, r));
                    const askTrue = trues.length === 1 ? true : falses.length === 1 ? false : null;
                    if (askTrue === null) return this.gen(rng);
                    const row = (askTrue ? trues : falses)[0];
                    const letters = three ? ['p', 'q', 'r'] : ['p', 'q'];
                    const vals = letters.map(l => T(row[l]));
                    return {
                        q: `${EX(three ? render3(e) : render(e))} is ${askTrue ? 'TRUE' : 'FALSE'}. What are ${letters.join(', ')}?`,
                        ans: HW.seq(vals), sol: `${letters.map((l, i) => `${l} = ${vals[i]}`).join(', ')} is the only row that makes it ${askTrue ? 'true' : 'false'}${/∧/.test(render(e)) && e.t !== 'not' ? ' (every part of the AND must be true)' : /∨/.test(render(e)) && e.t !== 'not' ? ' (every part of the OR must be false)' : ''}.`,
                    };
                },
            },
            {
                id: 'write-sentence', name: 'Write it in words', level: 3,
                directions: 'Write the expression as an English sentence, then give its truth value using the facts given.',
                gen(rng) {
                    const pair = rng.pick(PAIRS);
                    const row = rng.pick(ROWS);
                    const e = rng.pick(SIMPLE.filter(x => (x.a.t === 'var' ? x.a.v : x.a.a.v) === 'p'));
                    const v = ev(e, row);
                    return {
                        q: `p = “${pair[0]}.” (${TF(row.p).toUpperCase()}) &nbsp; q = “${pair[2]}.” (${TF(row.q).toUpperCase()})<br>Write ${EX(render(e))} as a sentence and give its truth value.`, topic: pair[0],
                        ans: HW.open(`“${words(e, pair)}” — ${TF(v).toUpperCase()}`, ['Sentence uses “and” / “or” to match ∧ / ∨', 'Negated parts say “not”', `Truth value ${TF(v)}`], { lines: 3 }),
                        sol: `${render(e)} = ${T(v)} when p = ${T(row.p)} and q = ${T(row.q)}.`,
                    };
                },
            },
        ],
        assignment: [['and-or-eval', 8], ['number-and-or', 5], ['terms', 2], ['truth-table', 6], ['expr-eval', 6], ['de-morgan', 4], ['translate', 4], ['inclusive-or', 3], ['number-expr', 2], ['count-rows', 3], ['find-values', 3], ['write-sentence', 4]],
    });
})();
