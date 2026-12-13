/* Homework: Making Decisions — python/conditions.html
   if / elif / else with a colon and indentation; == != > < >= <=; = vs ==; and / or / not; in; nested ifs. */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo'];
    const CMP = [['==', 'equal to', (a, b) => a === b], ['!=', 'not equal to', (a, b) => a !== b], ['>', 'greater than', (a, b) => a > b], ['<', 'less than', (a, b) => a < b], ['>=', 'greater than or equal to', (a, b) => a >= b], ['<=', 'less than or equal to', (a, b) => a <= b]];
    const TF_ = b => (b ? 'True' : 'False');
    const codeB = src => '<pre class="hw-code">' + String(src).replace(/^\n+|\n+$/g, '').split('___').map(HW.esc).join(HW.blank) + '</pre>';   // code block with a blank

    const TF = [
        ['An if line must end with a colon.', true, 'The colon tells Python the indented block comes next.'],
        ['The code inside an if must be indented.', true, 'Indentation is how Python knows what belongs to the if.'],
        ['x = 5 compares x with 5.', false, '= stores a value; == compares.'],
        ['x == 5 checks whether x is equal to 5.', true, 'Two equals signs compare.'],
        ['!= means "not equal to".', true, 'a != b is True when they differ.'],
        ['>= means "greater than or equal to".', true, '7 >= 7 is True.'],
        ['else needs its own condition.', false, 'else runs when the if (and every elif) was false; it has no condition.'],
        ['elif is short for "else if".', true, 'It checks another condition when the earlier ones were false.'],
        ['In an if / elif / elif chain, Python runs every branch whose condition is true.', false, 'It runs only the first true branch and skips the rest.'],
        ['and is True only when both sides are true.', true, 'True and False is False.'],
        ['or is True when at least one side is true.', true, 'False or True is True.'],
        ['not True is False.', true, 'not flips a Boolean.'],
        ['A comparison like 3 < 7 gives back True or False.', true, 'Conditions are Boolean values.'],
        ['5 > 5 is True.', false, '5 is not greater than 5; 5 >= 5 would be True.'],
        ['"1" in "dragon123" is True.', true, 'in checks whether the text contains "1".'],
        ['An if without an else is allowed.', true, 'If the condition is false, Python simply skips the block.'],
        ['You can put an if inside another if.', true, 'That is a nested if; indent it one more level.'],
        ['The else block runs when the condition is true.', false, 'else is the backup plan for when the condition is false.'],
        ['age >= 10 and has_ticket is True when age is 12 and has_ticket is True.', true, 'Both parts are true.'],
        ['age < 5 or age > 65 is True when age is 30.', false, '30 is not under 5 and not over 65, so both parts are false.'],
        ['Python uses 4 spaces of indentation inside an if by convention.', true, 'Four spaces is the usual style.'],
        ['if score >= 90: and if score > 89: do the same thing for whole-number scores.', true, 'For whole numbers, at least 90 and more than 89 are the same.'],
        ['Mixing up = and == is a common beginner bug.', true, 'if x = 5: is a SyntaxError.'],
        ['not (3 > 1) is True.', false, '3 > 1 is True, and not True is False.'],
        ['An if / elif / else chain can print more than one message.', false, 'Only one branch runs, so only one message.'],
        ['Two separate if statements can both run.', true, 'Each if is checked on its own.'],
        ['Indenting the print under an if by mistake changes when it runs.', true, 'Indented lines belong to the if; unindented ones always run.'],
        ['"a" == "A" is True.', false, 'Capital and small letters are different characters.'],
        ['The condition of an if can be a variable that holds True or False.', true, 'if is_raining: works directly.'],
        ['7 <= 7 is True.', true, '<= includes equal.'],
    ];

    HW.register({
        id: 'python/conditions',
        subject: 'Python', icon: '🤔', title: 'Making Decisions',
        page: 'python/conditions.html',
        color: '#c2255c',
        reminder: 'if condition: runs the indented block only when the condition is true; elif checks another case; else is the backup. == compares, = stores. and needs both; or needs one; not flips.',
        practice: [
            {
                id: 'compare', name: 'True or False?', level: 1,
                directions: 'Does the line print True or False?',
                gen(rng) {
                    const [op, name, fn] = rng.pick(CMP);
                    const a = rng.int(1, 20);
                    const b = rng.bool(0.35) ? a : rng.int(1, 20);
                    const useVar = rng.bool();
                    const src = useVar ? `x = ${a}\nprint(x ${op} ${b})` : `print(${a} ${op} ${b})`;
                    const val = TF_(fn(a, b));
                    return { q: HW.code(src), py: src, expect: val, topic: `cmp:${a}${op}${b}`, ans: HW.choice2(val, ['True', 'False']), sol: `${op} means "${name}": ${a} is ${fn(a, b) ? '' : 'not '}${name} ${b}.` };
                },
            },
            {
                id: 'if-runs', name: 'Does it run?', level: 1,
                directions: 'What does the program print? If the indented line is skipped, choose "Nothing".',
                gen(rng) {
                    const [op, name, fn] = rng.pick(CMP.filter(c => c[0] !== '!='));
                    const v = rng.pick(['age', 'score', 'temperature', 'speed', 'coins', 'height']);
                    const val = rng.int(1, 30), limit = rng.int(1, 30);
                    const msg = rng.pick(['Yes!', 'You can ride', 'Big number', 'Level up', 'Warm enough', 'Go!']);
                    const src = `${v} = ${val}\nif ${v} ${op} ${limit}:\n    print("${msg}")`;
                    const runs = fn(val, limit);
                    return { q: HW.code(src), py: src, expect: runs ? msg : '', topic: `ir:${val}${op}${limit}`, ans: HW.choice2(runs ? msg : 'Nothing', [msg, 'Nothing']), sol: `${val} ${op} ${limit} is ${TF_(runs)} (${op} means ${name}), so the indented print ${runs ? 'runs' : 'is skipped'}.` };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'if-else', name: 'if and else', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { const temp = rng.int(5, 35), lim = rng.int(15, 25); src = `temperature = ${temp}\nif temperature > ${lim}:\n    print("Wear a t-shirt")\nelse:\n    print("Bring a jacket")`; const hot = temp > lim; out = hot ? 'Wear a t-shirt' : 'Bring a jacket'; sol = `${temp} > ${lim} is ${TF_(hot)}, so the ${hot ? 'if' : 'else'} block runs.`; }
                    else if (t === 1) { const n = rng.int(3, 99); src = `n = ${n}\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`; out = n % 2 === 0 ? 'Even' : 'Odd'; sol = `${n} % 2 is ${n % 2}, so n % 2 == 0 is ${TF_(n % 2 === 0)}.`; }
                    else if (t === 2) { const a = rng.int(1, 20), b = rng.int(1, 20); src = `a = ${a}\nb = ${b}\nif a == b:\n    print("Same")\nelse:\n    print("Different")\nprint("Done")`; out = `${a === b ? 'Same' : 'Different'}\nDone`; sol = `a == b is ${TF_(a === b)}; the last print is not indented, so it always runs.`; }
                    else { const h = rng.int(100, 140), lim = 120; src = `height = ${h}\nif height >= ${lim}:\n    print("Enjoy the ride!")\nelse:\n    print("A bit taller, please.")`; const ok = h >= lim; out = ok ? 'Enjoy the ride!' : 'A bit taller, please.'; sol = `${h} >= ${lim} is ${TF_(ok)}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'ie:' + out + t, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'elif', name: 'elif chains', level: 2,
                directions: 'Write exactly what the program prints. Remember: only the first true branch runs.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { const s = rng.int(40, 100); src = `score = ${s}\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelse:\n    print("F")`; out = s >= 90 ? 'A' : s >= 80 ? 'B' : s >= 70 ? 'C' : 'F'; sol = out === 'F' ? `${s} is below 70, so every condition is false and else runs.` : `${s} >= ${out === 'A' ? 90 : out === 'B' ? 80 : 70} is the first true condition${out !== 'A' ? ` (${s} >= ${out === 'B' ? 90 : 80} was false)` : ''}.`; }
                    else if (t === 1) { const n = rng.pick([rng.int(-20, -1), 0, rng.int(1, 20)]); src = `n = ${n}\nif n > 0:\n    print("positive")\nelif n < 0:\n    print("negative")\nelse:\n    print("zero")`; out = n > 0 ? 'positive' : n < 0 ? 'negative' : 'zero'; sol = n === 0 ? '0 is neither > 0 nor < 0, so else runs.' : `${n} ${n > 0 ? '> 0 is true' : '> 0 is false but < 0 is true'}.`; }
                    else if (t === 2) { const age = rng.pick([rng.int(1, 4), rng.int(5, 12), rng.int(13, 64), rng.int(65, 90)]); const price = age < 5 ? 0 : age <= 12 ? 8 : age <= 64 ? 15 : 10; src = `age = ${age}\nif age < 5:\n    price = 0\nelif age <= 12:\n    price = 8\nelif age <= 64:\n    price = 15\nelse:\n    price = 10\nprint(f"Price: {price}")`; out = `Price: ${price}`; sol = `Age ${age}: ${age < 5 ? 'under 5 is free' : age <= 12 ? 'not under 5, but <= 12 → 8' : age <= 64 ? 'not <= 12, but <= 64 → 15' : 'over 64, so else → 10'}.`; }
                    else { const a = rng.int(1, 20), b = rng.int(1, 20); src = `a = ${a}\nb = ${b}\nif a > b:\n    print("a is bigger")\nelif b > a:\n    print("b is bigger")\nelse:\n    print("They are equal")`; out = a > b ? 'a is bigger' : b > a ? 'b is bigger' : 'They are equal'; sol = a === b ? 'Neither is bigger, so else runs.' : `${a > b ? `${a} > ${b}` : `${a} > ${b} is false, but ${b} > ${a}`} is true.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'el:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'and-or-not', name: 'and, or, not', level: 2,
                directions: 'Does the line print True or False?',
                gen(rng) {
                    const t = rng.int(0, 4);
                    let src, val, sol;
                    if (t === 0) { const age = rng.int(5, 15), tk = rng.bool(); src = `age = ${age}\nhas_ticket = ${TF_(tk)}\nprint(age >= 10 and has_ticket)`; const v = age >= 10 && tk; val = TF_(v); sol = `and needs both: age >= 10 is ${TF_(age >= 10)} and has_ticket is ${TF_(tk)}.`; }
                    else if (t === 1) { const age = rng.pick([rng.int(1, 4), rng.int(6, 60), rng.int(66, 90)]); src = `age = ${age}\nprint(age < 5 or age > 65)`; const v = age < 5 || age > 65; val = TF_(v); sol = `or needs one: age < 5 is ${TF_(age < 5)}, age > 65 is ${TF_(age > 65)}.`; }
                    else if (t === 2) { const r = rng.bool(); src = `is_raining = ${TF_(r)}\nprint(not is_raining)`; val = TF_(!r); sol = `not flips ${TF_(r)} to ${TF_(!r)}.`; }
                    else if (t === 3) { const a = rng.int(1, 10), b = rng.int(1, 10); src = `a = ${a}\nb = ${b}\nprint(a > 5 and b > 5)`; val = TF_(a > 5 && b > 5); sol = `a > 5 is ${TF_(a > 5)}, b > 5 is ${TF_(b > 5)}; and is True only if both are.`; }
                    else { const a = rng.int(1, 10), b = rng.int(1, 10); src = `a = ${a}\nb = ${b}\nprint(a == ${a} or b == ${rng.int(1, 10)})`; const bb = Number(src.match(/b == (\d+)/)[1]); val = TF_(true || b === bb); sol = `The first part, a == ${a}, is True, so or is True no matter what the second part says.`; }
                    return { q: HW.code(src), py: src, expect: val, topic: 'aon:' + src.replace(/\s+/g, ' '), ans: HW.choice2(val, ['True', 'False']), sol };
                },
            },
            {
                id: 'fix-bug', name: 'Find the bug', level: 2,
                directions: 'Something is wrong with this if statement. What is it?',
                gen(rng) {
                    const v = rng.pick(['age', 'score', 'n', 'coins', 'temperature']), n = rng.int(1, 50), msg = rng.pick(['Big!', 'Yes', 'Go', 'Winner']);
                    const t = rng.int(0, 3);
                    const choices = ['It uses = instead of == to compare', 'The colon at the end of the if line is missing', 'The print line must be indented', 'Nothing is wrong: it runs fine'];
                    let src, right, sol, fails = true, expect;
                    if (t === 0) { src = `${v} = ${n}\nif ${v} = ${n}:\n    print("${msg}")`; right = choices[0]; sol = '= stores a value; a comparison needs two equals signs.'; }
                    else if (t === 1) { src = `${v} = ${n}\nif ${v} == ${n}\n    print("${msg}")`; right = choices[1]; sol = 'Every if line must end with a colon.'; }
                    else if (t === 2) { src = `${v} = ${n}\nif ${v} == ${n}:\nprint("${msg}")`; right = choices[2]; sol = 'The block that belongs to the if must be indented.'; }
                    else { src = `${v} = ${n}\nif ${v} == ${n}:\n    print("${msg}")`; right = choices[3]; sol = 'Colon, indentation and == are all correct.'; fails = false; expect = msg; }
                    const it = { q: HW.code(src), topic: 'bug:' + right, ans: HW.mc(rng, right, choices, { keepOrder: true }), sol };
                    if (fails) it.pyFails = src; else { it.py = src; it.expect = expect; }
                    return it;
                },
            },
            {
                id: 'fill-operator', name: 'Fill in the operator', level: 2,
                directions: 'Write the comparison operator that belongs in the blank.',
                gen(rng) {
                    const [op, name] = rng.pick(CMP);
                    const v = rng.pick(['age', 'score', 'n', 'coins', 'temperature', 'speed']), n = rng.int(1, 100);
                    const PHRASES = { '==': ['is exactly', 'is equal to'], '!=': ['is not', 'is different from'], '>': ['is more than', 'is greater than'], '<': ['is less than', 'is below'], '>=': ['is at least', 'is greater than or equal to'], '<=': ['is at most', 'is less than or equal to'] };
                    const phrase = rng.pick(PHRASES[op]);
                    const src = `if ${v} ___ ${n}:\n    print("Yes")`;
                    return { q: `The program should print Yes when ${HW.c(v)} <b>${phrase}</b> ${n}.${codeB(src)}`, topic: 'fo:' + op, ans: HW.text(op, [op], { exact: true }), sol: `${op} means "${name}".` };
                },
            },
            {
                id: 'in-check', name: 'Two separate ifs', level: 3,
                directions: 'Write exactly what the program prints. If nothing is printed, write "nothing".',
                gen(rng) {
                    const pw = rng.pick(['dragon123', 'sunshine', 'cat7', 'blue2024', 'pizza', 'rocket99', 'owl', 'tiger1', 'mountain', 'go12345']);
                    const digit = rng.pick(['1', '2', '7', '9']);
                    const src = `password = "${pw}"\nif "${digit}" in password:\n    print("Has a ${digit}")\nif len(password) >= 8:\n    print("Long enough")`;
                    const lines = [];
                    if (pw.includes(digit)) lines.push(`Has a ${digit}`);
                    if (pw.length >= 8) lines.push('Long enough');
                    const out = lines.join('\n');
                    return { q: HW.code(src), py: src, expect: out, topic: 'in:' + pw, ans: out ? HW.text(out, [out], { exact: true }) : HW.text('nothing', ['nothing', 'none', 'no output']), sol: `"${digit}" in "${pw}" is ${TF_(pw.includes(digit))}; the length is ${pw.length}, so >= 8 is ${TF_(pw.length >= 8)}. Both ifs are checked separately.` };
                },
            },
            {
                id: 'nested', name: 'An if inside an if', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 1);
                    let src, out, sol;
                    if (t === 0) { const li = rng.bool(0.7), ad = rng.bool(); src = `logged_in = ${TF_(li)}\nis_admin = ${TF_(ad)}\nif logged_in:\n    if is_admin:\n        print("Welcome, boss!")\n    else:\n        print("Welcome, user!")\nelse:\n    print("Please log in.")`; out = !li ? 'Please log in.' : ad ? 'Welcome, boss!' : 'Welcome, user!'; sol = !li ? 'logged_in is False, so the outer else runs and the inner if is never checked.' : `logged_in is True, so the inner if is checked: is_admin is ${TF_(ad)}.`; }
                    else { const age = rng.int(6, 14), h = rng.int(100, 140); src = `age = ${age}\nheight = ${h}\nif age >= 8:\n    if height >= 120:\n        print("You may ride!")\n    else:\n        print("Too short")\nelse:\n    print("Too young")`; out = age < 8 ? 'Too young' : h >= 120 ? 'You may ride!' : 'Too short'; sol = age < 8 ? `${age} >= 8 is False, so the outer else runs.` : `${age} >= 8 is True; then ${h} >= 120 is ${TF_(h >= 120)}.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'ne:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'count-lines', name: 'How many lines?', level: 3,
                directions: 'How many lines does the program print? Write the number.',
                gen(rng) {
                    const n = rng.int(1, 30);
                    const useElif = rng.bool();
                    const conds = [`n > 5`, `n > 10`, `n > 20`];
                    const truth = [n > 5, n > 10, n > 20];
                    const kw = useElif ? ['if', 'elif', 'elif'] : ['if', 'if', 'if'];
                    const src = `n = ${n}\n` + conds.map((c, i) => `${kw[i]} ${c}:\n    print("${c.replace('n > ', 'more than ')}")`).join('\n');
                    const count = useElif ? (truth.some(Boolean) ? 1 : 0) : truth.filter(Boolean).length;
                    const out = useElif ? (truth.some(Boolean) ? 'more than 5' : '') : conds.filter((c, i) => truth[i]).map(c => c.replace('n > ', 'more than ')).join('\n');
                    return { q: HW.code(src), py: src, expect: out, topic: 'cl:' + n + useElif, ans: HW.text(String(count), [String(count), `${count} lines`, `${count} line`]), sol: useElif ? (count ? 'With elif only the first true branch runs, so at most one line prints.' : `${n} is not more than 5, so no branch is true and nothing prints.`) : `Three separate ifs are each checked; for ${n}, ${truth.filter(Boolean).length === 1 ? 'only n > 5 is true' : truth.filter(Boolean).length === 0 ? 'none of the conditions is true' : `${truth.filter(Boolean).length} of the conditions are true`}.` };
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write a short Python program that does what is asked. Mind your colons and indentation.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    const v = rng.pick(['num', 'score', 'n', 'points']), lim = rng.int(10, 100), a = rng.int(1, 20), b = rng.int(1, 20);
                    if (t === 0) return { q: `${HW.c(`${v} = ${rng.int(1, 200)}`)}. Write an if that prints ${HW.c('Big number!')} when ${HW.c(v)} is greater than ${lim}, and ${HW.c('Small number')} otherwise.`, topic: 'w:ifelse', ans: HW.open(HW.code(`if ${v} > ${lim}:\n    print("Big number!")\nelse:\n    print("Small number")`), ['if line with > and a colon', 'Indented print', 'else: with its own indented print'], { grid: true, lines: 5 }) };
                    if (t === 1) return { q: `${HW.c(`n = ${rng.int(1, 50)}`)}. Print ${HW.c('Even')} if n divides evenly by 2, otherwise ${HW.c('Odd')}. (Hint: ${HW.c('n % 2 == 0')}.)`, topic: 'w:even', ans: HW.open(HW.code(`if n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`), ['Uses n % 2 == 0', 'if and else blocks indented'], { grid: true, lines: 5 }) };
                    if (t === 2) { const hi = rng.pick([80, 85, 90]), mid = hi - rng.pick([10, 20]); return { q: `${HW.c(`score = ${rng.int(40, 100)}`)}. Using if / elif / else, print ${HW.c('Gold')} for ${hi} or more, ${HW.c('Silver')} for ${mid} or more, and ${HW.c('Bronze')} otherwise.`, topic: 'w:elif', ans: HW.open(HW.code(`if score >= ${hi}:\n    print("Gold")\nelif score >= ${mid}:\n    print("Silver")\nelse:\n    print("Bronze")`), [`if score >= ${hi}`, `elif score >= ${mid}`, 'else for the rest', 'The biggest limit is checked first'], { grid: true, lines: 7 }) }; }
                    return { q: `${HW.c(`a = ${a}`)} and ${HW.c(`b = ${b}`)}. Print ${HW.c('a is bigger')}, ${HW.c('b is bigger')} or ${HW.c('They are equal')}, whichever is true.`, topic: 'w:bigger', ans: HW.open(HW.code(`if a > b:\n    print("a is bigger")\nelif b > a:\n    print("b is bigger")\nelse:\n    print("They are equal")`), ['Three branches: if, elif, else', 'Comparisons with > (or <)', `Prints ${a > b ? 'a is bigger' : b > a ? 'b is bigger' : 'They are equal'} for these values`], { grid: true, lines: 7 }) };
                },
            },
        ],
        assignment: [['compare', 6], ['if-runs', 6], ['true-false', 3], ['if-else', 5], ['elif', 6], ['and-or-not', 5], ['fix-bug', 4], ['fill-operator', 5], ['in-check', 2], ['nested', 2], ['count-lines', 3], ['write', 3]],
    });
})();
