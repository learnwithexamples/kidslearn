/* Homework: Working with Text — python/strings.html
   Joining with +, f-strings, len(), indexing from 0 and [-1], slicing [start:end], .upper() .lower() .strip()
   .replace() .split() .title(), repeating with *, in / .find() / .count(). */
(function () {
    'use strict';

    const WORDS = ['python', 'banana', 'rocket', 'puzzle', 'dragon', 'kitten', 'window', 'garden', 'planet', 'castle', 'orange', 'silver', 'jungle', 'pencil', 'monkey', 'bridge', 'cookie', 'flower', 'guitar', 'island', 'camera', 'laptop', 'turtle', 'wizard', 'elephant', 'computer', 'sandwich', 'rainbow', 'dinosaur', 'mountain', 'pumpkin', 'chocolate', 'cat', 'dog', 'sun', 'star', 'frog', 'ship'];
    const LONG = WORDS.filter(w => w.length >= 6);
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const LASTS = ['Walker', 'Rivera', 'Stone', 'Park', 'Lopez', 'Reed', 'Brooks', 'Chen', 'Hill', 'Novak', 'Patel', 'Grant'];
    const PHRASES = ['the quick brown fox', 'i love python', 'rain on the roof', 'blue sky today', 'cats and dogs', 'one small step', 'hello world', 'code is fun'];
    const SUBJECTS = ['math', 'art', 'science', 'music', 'history', 'reading'];
    const FOODS = ['pizza', 'tacos', 'noodles', 'mango', 'soup', 'rice', 'pancakes', 'curry'];
    const S = s => `"${s}"`;
    const count = (s, ch) => s.split(ch).length - 1;
    const title = s => s.toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase());

    const TF = [
        ['In Python, counting positions in a string starts at 0.', true, 'The first character has index 0.'],
        ['word[-1] gives the last character of word.', true, 'Negative indexes count from the end.'],
        ['len("hello world") is 10.', false, 'The space counts too, so it is 11.'],
        ['"Sky" + "Walker" gives "Sky Walker".', false, '+ adds no space: you get SkyWalker.'],
        ['An f-string starts with the letter f before the quotes.', true, 'f"Hi {name}" drops the variable into the text.'],
        ['In a slice [start:end], the end position is included.', false, 'The start is included, the end is not.'],
        ['"hello".upper() gives "HELLO".', true, '.upper() makes every letter a capital.'],
        ['.strip() removes the spaces at the ends of a string.', true, 'It takes off outside spaces only.'],
        ['"cat".replace("c", "b") gives "bat".', true, '.replace(old, new) swaps every old for new.'],
        ['"ha" * 3 gives "hahaha".', true, '* repeats a string.'],
        ['"a,b,c".split(",") gives the list [\'a\', \'b\', \'c\'].', true, '.split() cuts a string into a list of pieces.'],
        ['"PYTHON"[0] is "N".', false, 'Index 0 is the first character, P.'],
        ['word[0:3] gives the first three characters of word.', true, 'Positions 0, 1 and 2 are included; 3 is not.'],
        ['word[2:] gives everything from position 2 to the end.', true, 'Leaving out the end means "to the end".'],
        ['word[:4] gives the first four characters.', true, 'Leaving out the start means "from the beginning".'],
        ['Methods like .upper() change the original variable.', false, 'They give back a new string; the variable stays the same unless you store the result.'],
        ['"quick" in "the quick brown fox" is True.', true, 'in checks whether one string is inside another.'],
        ['.lower() turns "LOUD" into "loud".', true, '.lower() makes every letter small.'],
        ['You can glue a string and a number with + without converting.', false, 'Use str() or an f-string; "age " + 11 is an error.'],
        ['len() counts letters only, not spaces.', false, 'Every character counts, spaces included.'],
        ['.title() turns "hello world" into "Hello World".', true, '.title() capitalizes the first letter of each word.'],
        ['word[::-1] gives the word reversed.', true, 'A step of -1 walks backwards through the string.'],
        ['"-".join("abc") gives "a-b-c".', true, '.join() puts the separator between the characters.'],
        ['.count("o") tells you how many times o appears.', true, '.count() counts the occurrences.'],
        ['.find("x") gives -1 when x is not in the string.', true, '-1 means "not found".'],
        ['In f"{name}", the curly braces are printed on the screen.', false, 'The braces are replaced by the value of name.'],
        ['"PYTHON"[1] is "Y".', true, 'P is 0, so Y is 1.'],
        ['A string can be empty, with zero characters.', true, '"" is an empty string and len("") is 0.'],
        ['"abc"[3] is "c".', false, 'The positions are 0, 1 and 2; there is no position 3, so that is an error.'],
        ['"Hello" + " " + "World" gives "Hello World".', true, 'The " " in the middle adds the space.'],
        ['f"{2 + 3}" prints 2 + 3.', false, 'Math inside the braces is worked out: it prints 5.'],
        ['"banana".count("a") is 3.', true, 'There are three a letters in banana.'],
        ['.split() with nothing inside cuts a string at the spaces.', true, 'The default separator is whitespace.'],
        ['.replace() changes only the first match it finds.', false, 'It replaces every match.'],
    ];

    HW.register({
        id: 'python/strings',
        subject: 'Python', icon: '🔤', title: 'Working with Text',
        page: 'python/strings.html',
        color: '#e8590c',
        reminder: 'Positions start at 0 and [-1] is the last character. A slice [start:end] includes start but not end. f"Hi {name}" drops a variable into text. .upper() .lower() .strip() .replace() give back a new string.',
        practice: [
            {
                id: 'concat', name: 'Joining strings', level: 1,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const first = rng.pick(NAMES), last = rng.pick(LASTS), w = rng.pick(WORDS), n = rng.int(2, 4);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { src = `first = "${first}"\nlast = "${last}"\nprint(first + last)`; out = first + last; sol = '+ glues the two strings together with nothing in between.'; }
                    else if (t === 1) { src = `first = "${first}"\nlast = "${last}"\nprint(first + " " + last)`; out = `${first} ${last}`; sol = 'The " " in the middle adds the space.'; }
                    else if (t === 2) { src = `word = "${w}"\nprint(word + "s")\nprint(word * ${n})`; out = `${w}s\n${w.repeat(n)}`; sol = `+ adds the letter s; * ${n} repeats the word ${n} times.`; }
                    else { src = `a = "${first}"\nb = "${last}"\nprint(b + ", " + a)`; out = `${last}, ${first}`; sol = 'The pieces are joined in the order written: b, then a comma and space, then a.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'cc:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'len', name: 'How long is it?', level: 1,
                directions: 'What number does the program print?',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let s;
                    if (t === 0) s = rng.pick(WORDS);
                    else if (t === 1) s = rng.pick(PHRASES);
                    else s = rng.pick(NAMES) + ' ' + rng.pick(LASTS);
                    const src = rng.bool() ? `print(len("${s}"))` : `text = "${s}"\nprint(len(text))`;
                    const n = s.length;
                    return { q: HW.code(src), py: src, expect: String(n), topic: 'len:' + s, ans: HW.text(String(n)), sol: /\s/.test(s) ? `len() counts every character, spaces included: ${n}.` : `"${s}" has ${n} characters.` };
                },
            },
            {
                id: 'index', name: 'Pick a character', level: 1,
                directions: 'Which single character does the program print? (Positions start at 0.)',
                gen(rng) {
                    let w = rng.pick(WORDS);
                    if (rng.bool(0.4)) w = w.toUpperCase();
                    const t = rng.int(0, 3);
                    let idx;
                    if (t === 0) idx = 0;
                    else if (t === 1) idx = -1;
                    else if (t === 2) idx = rng.int(1, w.length - 1);
                    else idx = -rng.int(2, Math.min(3, w.length - 1));
                    const ch = idx >= 0 ? w[idx] : w[w.length + idx];
                    const src = `word = "${w}"\nprint(word[${idx}])`;
                    const sol = idx === 0 ? 'Position 0 is the first character.' : idx === -1 ? '[-1] is the last character.' : idx < 0 ? `Negative positions count from the end: -1 is ${w[w.length - 1]}, -2 is ${w[w.length - 2]}${idx === -3 ? `, -3 is ${w[w.length - 3]}` : ''}.` : `Counting from 0: ${w.slice(0, idx + 1).split('').map((c, i) => `${c}=${i}`).join(', ')}.`;
                    return { q: HW.code(src), py: src, expect: ch, topic: 'ix:' + w, ans: HW.text(ch, [ch], { exact: true }), sol };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'fstring', name: 'f-strings', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const name = rng.pick(NAMES), age = rng.int(8, 15), subj = rng.pick(SUBJECTS), score = rng.int(60, 100), food = rng.pick(FOODS), w = rng.pick(WORDS);
                    const t = rng.int(0, 4);
                    let src, out, sol;
                    if (t === 0) { src = `name = "${name}"\nage = ${age}\nprint(f"Hi {name}, you are {age}!")`; out = `Hi ${name}, you are ${age}!`; sol = 'Each {…} is replaced by the value of the variable.'; }
                    else if (t === 1) { src = `name = "${name}"\nsubject = "${subj}"\nscore = ${score}\nprint(f"{name} scored {score}% in {subject}!")`; out = `${name} scored ${score}% in ${subj}!`; sol = 'The text stays as written; only the parts in braces change.'; }
                    else if (t === 2) { src = `name = "${name}"\nfood = "${food}"\nprint(f"{name} loves {food}")\nprint("{name} loves {food}")`; out = `${name} loves ${food}\n{name} loves {food}`; sol = 'The second line has no f before the quotes, so the braces are printed as they are.'; }
                    else if (t === 3) { const a = rng.int(2, 9), b = rng.int(2, 9); src = `a = ${a}\nb = ${b}\nprint(f"{a} + {b} = {a + b}")`; out = `${a} + ${b} = ${a + b}`; sol = 'Math inside the braces is worked out first.'; }
                    else { src = `word = "${w}"\nprint(f"{word.upper()} has {len(word)} letters")`; out = `${w.toUpperCase()} has ${w.length} letters`; sol = 'You can call methods and len() inside the braces.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'fs:' + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'slice', name: 'Slicing', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const w = rng.pick(LONG);
                    const t = rng.int(0, 4);
                    let sl, out, sol;
                    if (t === 0) { const b = rng.int(2, 4); sl = `0:${b}`; out = w.slice(0, b); sol = `Positions 0 to ${b - 1} are included; position ${b} is not.`; }
                    else if (t === 1) { const b = rng.int(2, 4); sl = `:${b}`; out = w.slice(0, b); sol = `No start means from the beginning: the first ${b} characters.`; }
                    else if (t === 2) { const a = rng.int(2, w.length - 2); sl = `${a}:`; out = w.slice(a); sol = `No end means to the end: everything from position ${a}.`; }
                    else if (t === 3) { const a = rng.int(1, 2), b = a + rng.int(2, 3); sl = `${a}:${b}`; out = w.slice(a, b); sol = `Positions ${a} to ${b - 1}: the end position ${b} is left out.`; }
                    else { const k = rng.int(2, 4); sl = `-${k}:`; out = w.slice(-k); sol = `-${k} is ${k} from the end, so this is the last ${k} characters.`; }
                    const src = `word = "${w}"\nprint(word[${sl}])`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'sl:' + w, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'methods', name: 'String methods', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const w = rng.pick(WORDS), name = rng.pick(NAMES), last = rng.pick(LASTS);
                    const t = rng.int(0, 5);
                    let src, out, sol;
                    if (t === 0) { src = `word = "${w}"\nprint(word.upper())\nprint(len(word))`; out = `${w.toUpperCase()}\n${w.length}`; sol = '.upper() makes capitals; len() counts the characters.'; }
                    else if (t === 1) { const W = rng.pick(['LOUD', 'WHISPER', 'SHOUT', 'QUIET', 'HELLO THERE', 'STOP IT']); src = `print("${W}".lower())\nprint("${w}".upper())`; out = `${W.toLowerCase()}\n${w.toUpperCase()}`; sol = '.lower() makes every letter small; .upper() makes every letter a capital.'; }
                    else if (t === 2) { const pad = ' '.repeat(rng.int(2, 3)); src = `messy = "${pad}${name}${pad}"\nprint("|" + messy + "|")\nprint("|" + messy.strip() + "|")`; out = `|${pad}${name}${pad}|\n|${name}|`; sol = '.strip() removes the spaces at both ends but keeps the letters.'; }
                    else if (t === 3) { const [a, b] = rng.pick([['cats', 'dogs'], ['rain', 'sun'], ['red', 'blue'], ['tea', 'milk'], ['bus', 'bike']]); const frames = ['I like X', 'X are great', 'We saw the X', 'No more X']; const sent = rng.pick(frames).replace('X', a); src = `text = "${sent}"\nprint(text.replace("${a}", "${b}"))`; out = sent.replace(a, b); sol = `.replace("${a}", "${b}") swaps ${a} for ${b} and leaves the rest alone.`; }
                    else if (t === 4) { const messy = (name + ' ' + last).split('').map((c, i) => (i % 2 ? c.toUpperCase() : c.toLowerCase())).join(''); src = `name = "${messy}"\nprint(name.title())`; out = title(messy); sol = '.title() makes the first letter of each word a capital and the rest small.'; }
                    else { src = `word = "${w}"\nprint(word.replace("${w[0]}", "${w[0].toUpperCase()}"))`; out = w.split(w[0]).join(w[0].toUpperCase()); sol = `.replace() swaps every ${w[0]} in the word, not just the first one.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'me:' + out.split('\n')[0], ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'which-method', name: 'Which line does it?', level: 2,
                directions: 'Choose the line of code that does the job.',
                gen(rng) {
                    const w = rng.pick(WORDS), v = rng.pick(['word', 'text', 'name', 's']);
                    const JOBS = [
                        [`turns ${HW.c(S(w))} into ${HW.c(S(w.toUpperCase()))}`, `${v}.upper()`, '.upper() makes every letter a capital'],
                        [`turns ${HW.c(S(w.toUpperCase()))} into ${HW.c(S(w))}`, `${v}.lower()`, '.lower() makes every letter small'],
                        [`removes the spaces at the ends of ${HW.c(S('  ' + w + '  '))}`, `${v}.strip()`, '.strip() removes outside spaces'],
                        [`counts the characters in ${HW.c(v)}`, `len(${v})`, 'len() counts characters'],
                        [`gives the first character of ${HW.c(v)}`, `${v}[0]`, 'positions start at 0'],
                        [`gives the last character of ${HW.c(v)}`, `${v}[-1]`, '[-1] counts one from the end'],
                        [`gives the first three characters of ${HW.c(v)}`, `${v}[0:3]`, 'a slice from 0 up to (not including) 3'],
                        [`gives ${HW.c(v)} without its first character`, `${v}[1:]`, 'start at 1 and go to the end'],
                        [`swaps every ${HW.c(S('a'))} in ${HW.c(v)} for ${HW.c(S('o'))}`, `${v}.replace("a", "o")`, '.replace(old, new)'],
                        [`checks whether ${HW.c(S('an'))} is somewhere inside ${HW.c(v)}`, `"an" in ${v}`, 'in gives True or False'],
                        [`cuts ${HW.c(S('a,b,c'))} into a list at the commas`, `${v}.split(",")`, '.split() cuts at the separator'],
                        [`repeats ${HW.c(v)} three times`, `${v} * 3`, '* repeats a string'],
                        [`gives ${HW.c(v)} spelled backwards`, `${v}[::-1]`, 'a step of -1 walks backwards'],
                        [`counts how many times ${HW.c(S('e'))} appears in ${HW.c(v)}`, `${v}.count("e")`, '.count() counts occurrences'],
                        [`finds the position of ${HW.c(S('e'))} in ${HW.c(v)}`, `${v}.find("e")`, '.find() gives the position (or -1)'],
                        [`capitalizes the first letter of each word in ${HW.c(v)}`, `${v}.title()`, '.title() capitalizes each word'],
                    ];
                    const [job, right, why] = rng.pick(JOBS);
                    const wrong = rng.sample(JOBS.filter(j => j[1] !== right).map(j => j[1]), 3);
                    return { q: `Which line ${job}?`, topic: 'wm:' + right, ans: HW.mc(rng, HW.c(right), wrong.map(HW.c), { exact: true }), sol: `${HW.c(right)}: ${why}.` };
                },
            },
            {
                id: 'repeat-in-count', name: 'in, find and count', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const ph = rng.pick(PHRASES), words = ph.split(' ');
                    const t = rng.int(0, 4);
                    let src, out, sol;
                    if (t === 0) { const w = rng.pick(words); src = `sentence = "${ph}"\nprint("${w}" in sentence)`; out = 'True'; sol = `"${w}" is part of the sentence, so in gives True.`; }
                    else if (t === 1) { const w = rng.pick(['zebra', 'moon', 'pizza', 'xyz', 'jump']); src = `sentence = "${ph}"\nprint("${w}" in sentence)`; out = 'False'; sol = `"${w}" is not in the sentence, so in gives False.`; }
                    else if (t === 2) { const w = rng.pick(words.slice(1)); src = `sentence = "${ph}"\nprint(sentence.find("${w}"))`; out = String(ph.indexOf(w)); sol = `.find() gives the position where "${w}" starts, counting from 0 (spaces count).`; }
                    else if (t === 3) { const all = [...new Set(ph.replace(/ /g, ''))]; const twice = all.filter(c => count(ph, c) >= 2); const ch = rng.pick(twice.length ? twice : all); src = `sentence = "${ph}"\nprint(sentence.count("${ch}"))`; out = String(count(ph, ch)); sol = `The letter ${ch} appears ${out} time${out === '1' ? '' : 's'} in the sentence.`; }
                    else { const w = rng.pick(['ha', 'yo', 'no', 'go', 'la']), n = rng.int(2, 4); src = `print("${w}" * ${n})\nprint("${w}-" * ${n})`; out = `${w.repeat(n)}\n${(w + '-').repeat(n)}`; sol = `* ${n} repeats the string ${n} times, dash included.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'ric:' + src.split('\n')[0], ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'fill-slice', name: 'Fill in the slice', level: 3,
                directions: 'Fill in the blank so the program prints the output shown. Write only what goes inside the brackets.',
                gen(rng) {
                    const w = rng.pick(LONG), n = w.length;
                    const t = rng.int(0, 3);
                    let a, b, acc, show;
                    if (t === 0) { a = 0; b = rng.int(2, 4); show = `0:${b}`; acc = [`0:${b}`, `:${b}`, `0:${b - n}`, `:${b - n}`]; }
                    else if (t === 1) { a = rng.int(2, n - 2); b = n; show = `${a}:`; acc = [`${a}:`, `${a}:${n}`, `${a - n}:`, `${a - n}:${n}`]; }
                    else if (t === 2) { a = rng.int(1, 2); b = a + rng.int(2, 3); show = `${a}:${b}`; acc = [`${a}:${b}`, `${a}:${b - n}`, `${a - n}:${b}`, `${a - n}:${b - n}`]; }
                    else { a = n - rng.int(2, 4); b = n; show = `${a - n}:`; acc = [`${a - n}:`, `${a}:`, `${a}:${n}`, `${a - n}:${n}`]; }
                    const out = w.slice(a, b);
                    return {
                        q: `${HW.code(`word = "${w}"`)}${HW.c('print(word[')}${HW.blank}${HW.c('])')} &nbsp;→ prints ${HW.c(out)}`, py: `word = "${w}"\nprint(word[${show}])`, expect: out, topic: 'fsl:' + w,
                        ans: HW.text(show, acc, { exact: true }), sol: `${out} is positions ${a} to ${b - 1} of ${w}, so the slice is [${show}] (the end position is not included).`,
                    };
                },
            },
            {
                id: 'trace-multi', name: 'Trace the program', level: 3,
                directions: 'Write exactly what the program prints, one line per print().',
                gen(rng) {
                    const w = rng.pick(LONG), name = rng.pick(NAMES), last = rng.pick(LASTS);
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t === 0) { src = `word = "${w}"\nprint(word[0] + word[-1])\nprint(word[:3].upper())\nprint(len(word) * 2)`; out = `${w[0]}${w[n(w) - 1]}\n${w.slice(0, 3).toUpperCase()}\n${w.length * 2}`; sol = `First and last letter joined; the first three letters in capitals; ${w.length} characters times 2.`; }
                    else if (t === 1) { src = `full = "${name} ${last}"\nparts = full.split(" ")\nprint(parts[0])\nprint(parts[1][0] + parts[0][0])\nprint(len(parts))`; out = `${name}\n${last[0]}${name[0]}\n2`; sol = '.split(" ") makes a list of the two words; [1][0] is the first letter of the second word.'; }
                    else if (t === 2) { src = `secret = "${w}"\nprint(secret[::-1])\nprint(secret.replace("${w[1]}", "_"))\nprint("-".join(secret[:3]))`; out = `${w.split('').reverse().join('')}\n${w.split(w[1]).join('_')}\n${w.slice(0, 3).split('').join('-')}`; sol = `[::-1] reverses; .replace swaps every ${w[1]}; "-".join puts dashes between the first three letters.`; }
                    else { const sp = rng.int(2, 3); src = `text = "${' '.repeat(sp)}${w}${' '.repeat(sp)}"\nclean = text.strip()\nprint(len(text))\nprint(len(clean))\nprint(clean.title())`; out = `${w.length + 2 * sp}\n${w.length}\n${title(w)}`; sol = `The messy text has ${2 * sp} extra spaces; .strip() removes them; .title() capitalizes the first letter.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'tm:' + w + name, ans: HW.text(out, [out], { exact: true }), sol };
                    function n(s) { return s.length; }
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write a short Python program that does what is asked.',
                gen(rng) {
                    const name = rng.pick(NAMES), last = rng.pick(LASTS), w = rng.pick(LONG), food = rng.pick(FOODS);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `A variable ${HW.c('name')} holds ${HW.c(S(name))} and ${HW.c('food')} holds ${HW.c(S(food))}. Use an f-string to print exactly: ${HW.c(`${name} loves ${food}!`)}`, topic: 'w:f', ans: HW.open(HW.code(`name = "${name}"\nfood = "${food}"\nprint(f"{name} loves ${food}!")`.replace(`${food}!`, '{food}!')), ['Uses f before the quotes', 'Variables in curly braces', 'Ends with !'], { grid: true, lines: 4 }) };
                    if (t === 1) return { q: `Store ${HW.c(S(name + ' ' + last))} in ${HW.c('full_name')}. Print the first initial, the last character, and the first three letters, each on its own line.`, topic: 'w:idx', ans: HW.open(HW.code(`full_name = "${name} ${last}"\nprint(full_name[0])\nprint(full_name[-1])\nprint(full_name[0:3])`), ['Uses [0] for the first letter', 'Uses [-1] for the last character', 'Uses a slice such as [0:3] or [:3]'], { grid: true, lines: 5 }) };
                    if (t === 2) return { q: `Store ${HW.c(S(w))} in ${HW.c('word')}. Print it in ALL CAPS, then print how many characters it has, then print it with every ${HW.c(S(w[0]))} replaced by ${HW.c(S('*'))}.`, topic: 'w:meth', ans: HW.open(HW.code(`word = "${w}"\nprint(word.upper())\nprint(len(word))\nprint(word.replace("${w[0]}", "*"))`), ['.upper()', 'len(word)', `.replace("${w[0]}", "*")`], { grid: true, lines: 5 }) };
                    return { q: `Store ${HW.c(S('   ' + w + '   '))} (with spaces) in ${HW.c('messy')}. Print the cleaned-up word between two ${HW.c('|')} signs, like ${HW.c(`|${w}|`)}, then print the cleaned word reversed.`, topic: 'w:strip', ans: HW.open(HW.code(`messy = "   ${w}   "\nclean = messy.strip()\nprint("|" + clean + "|")\nprint(clean[::-1])`), ['Uses .strip()', 'Joins the | signs with + or an f-string', 'Reverses with [::-1]'], { grid: true, lines: 5 }) };
                },
            },
        ],
        assignment: [['concat', 4], ['len', 4], ['index', 4], ['true-false', 3], ['fstring', 5], ['slice', 5], ['methods', 5], ['which-method', 5], ['repeat-in-count', 5], ['fill-slice', 4], ['trace-multi', 3], ['write', 3]],
    });
})();
