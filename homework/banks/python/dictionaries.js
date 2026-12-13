/* Homework: Dictionaries — python/dictionaries.html
   { key: value } pairs; d["key"]; adding and changing; .get() with a default; looping with for k in d and .items();
   .keys() .values() in len del; sum(values); counting with a dictionary; nested dictionaries; dict(zip()). */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Rex', 'Nova', 'Ace'];
    const FRUITS = ['apple', 'banana', 'cherry', 'mango', 'kiwi', 'pear', 'plum', 'grape', 'lemon', 'peach'];
    const POWERS = ['flight', 'speed', 'strength', 'invisibility', 'magic', 'stealth'];
    const CAPITALS = [['France', 'Paris'], ['Japan', 'Tokyo'], ['Peru', 'Lima'], ['Italy', 'Rome'], ['Egypt', 'Cairo'], ['Kenya', 'Nairobi'], ['Spain', 'Madrid'], ['Norway', 'Oslo'], ['Chile', 'Santiago'], ['Ghana', 'Accra']];
    const COUNT_WORDS = ['banana', 'pepper', 'coffee', 'bubble', 'puppy', 'mama', 'noon', 'eel', 'moon', 'bobo', 'tattoo', 'kayak', 'abba', 'seeds'];
    const pv = x => (typeof x === 'string' ? `'${x}'` : typeof x === 'boolean' ? (x ? 'True' : 'False') : String(x));
    const sv = x => (typeof x === 'string' ? `"${x}"` : typeof x === 'boolean' ? (x ? 'True' : 'False') : String(x));
    const pyDict = pairs => `{${pairs.map(([k, v]) => `${pv(k)}: ${pv(v)}`).join(', ')}}`;
    const srcDict = pairs => `{${pairs.map(([k, v]) => `${sv(k)}: ${sv(v)}`).join(', ')}}`;

    // a player dictionary with 2–3 pairs
    const player = rng => {
        const name = rng.pick(NAMES), level = rng.int(1, 9), health = rng.pick([50, 80, 100, 75, 90]);
        const pairs = [['name', name], ['level', level]];
        if (rng.bool()) pairs.push(['health', health]);
        return pairs;
    };
    const prices = rng => rng.sample(FRUITS, 3).map(f => [f, rng.int(1, 6)]);

    const TF = [
        ['A dictionary stores pairs of keys and values.', true, 'Each key points to its value, like a word and its meaning.'],
        ['Dictionaries are written with curly braces { }.', true, 'Lists use [ ]; dictionaries use { }.'],
        ['You look up a value in a dictionary by its position number.', false, 'You look it up by its key: player["name"].'],
        ['player["level"] = 8 changes the level if the key exists.', true, 'Assigning to an existing key replaces its value.'],
        ['player["score"] = 250 adds a new pair if "score" is not there yet.', true, 'Assigning to a new key adds it.'],
        ['Asking for a key that does not exist with [ ] crashes the program.', true, 'That is a KeyError.'],
        ['.get("age") returns None instead of crashing when the key is missing.', true, '.get() is the safe lookup.'],
        ['.get("age", 0) gives 0 when "age" is missing.', true, 'The second value is the default.'],
        ['for k in d loops over the values of d.', false, 'It loops over the keys.'],
        ['.items() gives each key and value together.', true, 'for k, v in d.items() unpacks both.'],
        ['len(d) counts the pairs in d.', true, 'Each key-value pair counts once.'],
        ['"apple" in prices checks whether "apple" is a key.', true, 'in looks at the keys, not the values.'],
        ['del d["cheats"] removes the pair with key "cheats".', true, 'del deletes a pair.'],
        ['sum(d.values()) adds up all the values.', true, '.values() gives the values to sum().'],
        ['A dictionary can have two identical keys.', false, 'Keys are unique; assigning again replaces the value.'],
        ['A value in a dictionary can be another dictionary.', true, 'That is a nested dictionary.'],
        ['Values must all be the same type.', false, 'A dictionary can mix strings, numbers and Booleans.'],
        ['dict(zip(a, b)) pairs the items of list a with the items of list b.', true, 'The first list becomes the keys.'],
        ['counts[letter] = counts.get(letter, 0) + 1 counts letters.', true, 'get(…, 0) starts a new letter at 0.'],
        ['{} is an empty dictionary.', true, 'You can add pairs to it later.'],
        ['.keys() gives the keys of a dictionary.', true, '.values() gives the values.'],
        ['Printing a dictionary shows the pairs inside { }.', true, "{'name': 'Maya', 'level': 7}."],
        ['The key comes after the colon and the value before it.', false, 'It is key: value, key first.'],
        ['Dictionaries keep the pairs in the order they were added.', true, 'Printing shows them in insertion order.'],
        ['You can use a number as a key.', true, 'Keys can be strings or numbers.'],
        ['max(scores, key=scores.get) gives the key with the biggest value.', true, 'That is how you find the winner.'],
        ['d["x"] and d.get("x") give the same value when "x" exists.', true, 'They differ only when the key is missing.'],
        ['A list is better than a dictionary when you look things up by name.', false, 'Looking up by name is exactly what dictionaries are for.'],
        ['You need a loop to read one value from a dictionary.', false, 'd["key"] reads it directly.'],
        ['team["Ana"]["hp"] reads a value inside a nested dictionary.', true, 'The first key picks the inner dictionary, the second its value.'],
    ];

    HW.register({
        id: 'python/dictionaries',
        subject: 'Python', icon: '📒', title: 'Dictionaries',
        page: 'python/dictionaries.html',
        color: '#862e9c',
        reminder: 'A dictionary holds key: value pairs inside { }. d["key"] looks up a value (KeyError if missing); d.get("key", default) is safe. d["key"] = value adds or changes a pair. Loop with for k in d or for k, v in d.items().',
        practice: [
            {
                id: 'lookup', name: 'Look it up', level: 1,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    let src, out, sol;
                    if (t <= 1) { const p = player(rng); const [k, v] = rng.pick(p); src = `player = ${srcDict(p)}\nprint(player["${k}"])`; out = String(v); sol = `The key "${k}" points to the value ${pv(v)}.`; }
                    else if (t === 2) { const pr = prices(rng); const [k, v] = rng.pick(pr); src = `prices = ${srcDict(pr)}\nprint(prices["${k}"] * 2)`; out = String(v * 2); sol = `prices["${k}"] is ${v}; times 2 is ${out}.`; }
                    else { const pr = prices(rng); src = `prices = ${srcDict(pr)}\nprint(prices["${pr[0][0]}"] + prices["${pr[1][0]}"])`; out = String(pr[0][1] + pr[1][1]); sol = `${pr[0][1]} + ${pr[1][1]} = ${out}: the two values are added.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'lk:' + src.split('\n')[1], ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'vocab', name: 'Keys and values', level: 1,
                directions: 'Choose the answer.',
                gen(rng) {
                    const p = player(rng);
                    const d = HW.c(srcDict(p));
                    const t = rng.int(0, 3);
                    if (t === 0) { const [k, v] = rng.pick(p); return { q: `In ${d}, what is the <b>value</b> for the key ${HW.c(`"${k}"`)}?`, topic: 'vk:' + k, ans: HW.mc(rng, HW.c(sv(v)), p.filter(x => x[0] !== k).map(x => HW.c(sv(x[1]))).concat(HW.c(`"${k}"`)), { inline: true, exact: true }), sol: 'The value is what comes after the colon for that key.' }; }
                    if (t === 1) { const [k, v] = rng.pick(p); return { q: `In ${d}, which <b>key</b> has the value ${HW.c(sv(v))}?`, topic: 'vk:' + k, ans: HW.mc(rng, HW.c(`"${k}"`), p.filter(x => x[0] !== k).map(x => HW.c(`"${x[0]}"`)).concat(HW.c(sv(v))), { inline: true, exact: true }), sol: 'The key is the word before the colon.' }; }
                    if (t === 2) return { q: `How many pairs does ${d} have?`, topic: 'vk:len', py: `d = ${srcDict(p)}\nprint(len(d))`, expect: String(p.length), ans: HW.text(String(p.length), [String(p.length), `${p.length} pairs`]), sol: `Each key: value is one pair; there are ${p.length}.` };
                    const [k] = rng.pick(p);
                    return { q: `Which line reads the ${k} from ${d}?`, topic: 'vk:read' + k, ans: HW.mc(rng, HW.c(`player["${k}"]`), [HW.c(`player[${p.findIndex(x => x[0] === k)}]`), HW.c(`player.${k}`), HW.c(`player("${k}")`)], { inline: true, exact: true }), sol: 'Use the key in square brackets, not a position or parentheses.' };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'add-change', name: 'Adding and changing', level: 2,
                directions: 'Write exactly what the program prints (braces and quotes included).',
                gen(rng) {
                    const p = player(rng);
                    const t = rng.int(0, 3);
                    const d = p.map(x => x.slice());
                    let ops, sol;
                    if (t === 0) { const nl = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== p[1][1])); d[1][1] = nl; ops = [`player["level"] = ${nl}`]; sol = `"level" already exists, so its value is replaced by ${nl}.`; }
                    else if (t === 1) { const sc = rng.int(1, 9) * 50; d.push(['score', sc]); ops = [`player["score"] = ${sc}`]; sol = '"score" is a new key, so a new pair is added at the end.'; }
                    else if (t === 2) { const nl = d[1][1] + 1, pw = rng.pick(POWERS); d[1][1] = nl; d.push(['power', pw]); ops = [`player["level"] += 1`, `player["power"] = "${pw}"`]; sol = `+= 1 raises the level to ${nl}; "power" is a brand-new pair.`; }
                    else { const pw = rng.pick(POWERS); d.push(['power', pw]); d.splice(1, 1); ops = [`player["power"] = "${pw}"`, `del player["level"]`]; sol = 'The new pair is added, then del removes the level pair.'; }
                    const src = `player = ${srcDict(p)}\n${ops.join('\n')}\nprint(player)`;
                    const out = pyDict(d);
                    return { q: HW.code(src), py: src, expect: out, topic: 'ac:' + t + p[0][1], ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'get', name: 'Safe lookups with .get()', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const p = player(rng);
                    const missing = rng.pick(['age', 'pet', 'city', 'team'].filter(k => !p.some(x => x[0] === k)));
                    const dflt = rng.pick(['unknown', 'none yet', 'no pet', '?']);
                    const t = rng.int(0, 3);
                    let line, out, sol;
                    if (t === 0) { line = `print(hero.get("${missing}"))`; out = 'None'; sol = `There is no key "${missing}", so .get() returns None instead of crashing.`; }
                    else if (t === 1) { line = `print(hero.get("${missing}", "${dflt}"))`; out = dflt; sol = `The key is missing, so .get() gives the default "${dflt}".`; }
                    else if (t === 2) { const [k, v] = rng.pick(p); line = `print(hero.get("${k}", "${dflt}"))`; out = String(v); sol = `"${k}" exists, so .get() returns its real value and ignores the default.`; }
                    else { const [k, v] = p[0]; line = `print(hero["${k}"])\nprint(hero.get("${missing}"))\nprint(hero.get("${missing}", "${dflt}"))`; out = `${v}\nNone\n${dflt}`; sol = `The name exists; "${missing}" does not, so .get() gives None, or the default when one is given.`; }
                    const src = `hero = ${srcDict(p)}\n${line}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'get:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'loop-dict', name: 'Looping through a dictionary', level: 2,
                directions: 'Write exactly what the program prints, one line per print().',
                gen(rng) {
                    const pr = prices(rng);
                    const t = rng.int(0, 3);
                    let line, out, sol;
                    if (t === 0) { line = 'for fruit in prices:\n    print(fruit)'; out = pr.map(x => x[0]).join('\n'); sol = 'for k in d loops over the keys, in order.'; }
                    else if (t === 1) { line = 'for fruit in prices:\n    print(f"{fruit} costs {prices[fruit]} coins")'; out = pr.map(x => `${x[0]} costs ${x[1]} coins`).join('\n'); sol = 'Each key is used to look up its value inside the loop.'; }
                    else if (t === 2) { line = 'for fruit, price in prices.items():\n    print(f"{fruit}: {price}")'; out = pr.map(x => `${x[0]}: ${x[1]}`).join('\n'); sol = '.items() gives the key and the value together each round.'; }
                    else { line = 'for price in prices.values():\n    print(price * 10)'; out = pr.map(x => x[1] * 10).join('\n'); sol = '.values() loops over the values only; each is multiplied by 10.'; }
                    const src = `prices = ${srcDict(pr)}\n${line}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'ld:' + t + pr.map(x => x[0]).join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'tools', name: 'len, in, values', level: 2,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const pr = prices(rng);
                    const t = rng.int(0, 4);
                    let line, out, sol;
                    if (t === 0) { line = 'print(len(prices))'; out = '3'; sol = 'len() counts the pairs.'; }
                    else if (t === 1) { const k = rng.bool() ? pr[1][0] : rng.pick(FRUITS.filter(f => !pr.some(x => x[0] === f))); const has = pr.some(x => x[0] === k); line = `print("${k}" in prices)`; out = has ? 'True' : 'False'; sol = `in checks the keys: "${k}" is ${has ? '' : 'not '}a key.`; }
                    else if (t === 2) { line = 'print(sum(prices.values()))'; out = String(pr.reduce((s, x) => s + x[1], 0)); sol = `.values() gives ${pr.map(x => x[1]).join(', ')}; sum adds them.`; }
                    else if (t === 3) { line = 'print(max(prices.values()))'; out = String(Math.max(...pr.map(x => x[1]))); sol = 'max() of the values is the highest price.'; }
                    else { const v = pr[0][1]; const has = pr.some(x => x[0] === String(v)); line = `print(${v} in prices)`; out = has ? 'True' : 'False'; sol = `in looks at the keys, not the values, and ${v} is not a key.`; }
                    const src = `prices = ${srcDict(pr)}\n${line}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'tl:' + t + pr.map(x => x[0]).join(), ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'settings', name: 'Change, add, delete', level: 2,
                directions: 'Write exactly what the program prints (braces and quotes included).',
                gen(rng) {
                    const snd = rng.bool(), lvl = rng.int(1, 5), nick = rng.pick(NAMES);
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { src = `settings = {"sound": ${snd ? 'True' : 'False'}, "level": ${lvl}}\nsettings["sound"] = ${snd ? 'False' : 'True'}\nsettings["level"] = ${lvl + 1}\nprint(settings)`; out = pyDict([['sound', !snd], ['level', lvl + 1]]); sol = 'Both keys exist, so both values are replaced.'; }
                    else if (t === 1) { src = `settings = {"sound": ${snd ? 'True' : 'False'}, "level": ${lvl}, "cheats": True}\nsettings["nickname"] = "${nick}"\ndel settings["cheats"]\nprint(settings)`; out = pyDict([['sound', snd], ['level', lvl], ['nickname', nick]]); sol = '"nickname" is added at the end and del removes the "cheats" pair.'; }
                    else { src = `stock = {"pens": ${lvl}, "books": 0}\nstock["pens"] -= 1\nstock["rulers"] = 10\nprint(stock)\nprint(len(stock))`; out = `${pyDict([['pens', lvl - 1], ['books', 0], ['rulers', 10]])}\n3`; sol = 'pens goes down by one, rulers is added, so there are 3 pairs.'; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'st:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'error', name: 'Error or answer?', level: 3,
                directions: 'What happens when the program runs?',
                gen(rng) {
                    const p = player(rng);
                    const missing = rng.pick(['age', 'pet', 'city'].filter(k => !p.some(x => x[0] === k)));
                    const t = rng.int(0, 3);
                    let line, right, wrong, expect, sol;
                    if (t === 0) { line = `print(player["${missing}"])`; right = `KeyError: there is no key "${missing}"`; wrong = ['It prints None', `It prints ${missing}`, 'It prints 0']; expect = 'ERROR:KeyError'; sol = 'Square brackets with a missing key crash the program.'; }
                    else if (t === 1) { line = `print(player.get("${missing}"))`; right = 'It prints None'; wrong = [`KeyError: there is no key "${missing}"`, `It prints ${missing}`, 'It prints 0']; expect = 'None'; sol = '.get() never crashes; with no default it gives None.'; }
                    else if (t === 2) { line = `print(player[0])`; right = 'KeyError: 0 is not a key'; wrong = [`It prints ${p[0][1]}`, 'It prints name', 'It prints None']; expect = 'ERROR:KeyError'; sol = 'Dictionaries are not numbered; you must use a key.'; }
                    else { line = `print(player["${p[1][0]}"] + 1)`; right = `It prints ${p[1][1] + 1}`; wrong = ['KeyError: there is no key "level"', `It prints ${p[1][1]}1`, 'It prints None']; expect = String(p[1][1] + 1); sol = `"level" exists and holds the number ${p[1][1]}, so + 1 works.`; }
                    const src = `player = ${srcDict(p)}\n${line}`;
                    return { q: HW.code(src), py: src, expect, topic: 'er:' + right, ans: HW.mc(rng, right, wrong), sol };
                },
            },
            {
                id: 'count-letters', name: 'Counting with a dictionary', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const w = rng.pick(COUNT_WORDS);
                    const counts = [];
                    for (const ch of w) { const e = counts.find(x => x[0] === ch); if (e) e[1]++; else counts.push([ch, 1]); }
                    const t = rng.int(0, 1);
                    const src = `word = "${w}"\ncounts = {}\nfor letter in word:\n    counts[letter] = counts.get(letter, 0) + 1\n${t === 0 ? 'print(counts)' : `print(counts["${w[0]}"])\nprint(len(counts))`}`;
                    const out = t === 0 ? pyDict(counts) : `${counts[0][1]}\n${counts.length}`;
                    return { q: HW.code(src), py: src, expect: out, topic: 'cl:' + w, ans: HW.text(out, [out], { exact: true }), sol: t === 0 ? `Each letter becomes a key the first time it appears (get gives 0 then), and its count grows: ${counts.map(x => `${x[0]}=${x[1]}`).join(', ')}.` : `The letter ${w[0]} appears ${counts[0][1]} time${counts[0][1] === 1 ? '' : 's'}, and there are ${counts.length} different letters.` };
                },
            },
            {
                id: 'nested-zip', name: 'Nested dictionaries and zip', level: 3,
                directions: 'Write exactly what the program prints.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let src, out, sol;
                    if (t === 0) { const [a, b] = rng.sample(NAMES, 2), la = rng.int(1, 9), lb = rng.int(1, 9), ha = rng.pick([50, 80, 100]), hb = rng.pick([60, 90, 70]); src = `team = {\n    "${a}": {"level": ${la}, "hp": ${ha}},\n    "${b}": {"level": ${lb}, "hp": ${hb}},\n}\nprint(team["${b}"]["level"])\nfor name, info in team.items():\n    print(f"{name} has {info['hp']} hp")`; out = `${lb}\n${a} has ${ha} hp\n${b} has ${hb} hp`; sol = `team["${b}"] is the inner dictionary; ["level"] picks ${lb} from it. The loop reads hp from each inner dictionary.`; }
                    else if (t === 1) { const pairs = rng.sample(CAPITALS, 3); src = `countries = [${pairs.map(p => `"${p[0]}"`).join(', ')}]\ncapitals = [${pairs.map(p => `"${p[1]}"`).join(', ')}]\natlas = dict(zip(countries, capitals))\nprint(atlas)`; out = pyDict(pairs); sol = 'zip pairs the lists item by item; dict() turns the pairs into keys and values.'; }
                    else { const pairs = rng.sample(CAPITALS, 3); src = `countries = [${pairs.map(p => `"${p[0]}"`).join(', ')}]\ncapitals = [${pairs.map(p => `"${p[1]}"`).join(', ')}]\natlas = dict(zip(countries, capitals))\nprint(atlas["${pairs[1][0]}"])\nprint(len(atlas))`; out = `${pairs[1][1]}\n3`; sol = `The country is the key and the capital its value; three pairs were made.`; }
                    return { q: HW.code(src), py: src, expect: out, topic: 'nz:' + t + out, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'write', name: 'Write the program', level: 3,
                directions: 'Write a short Python program that does what is asked.',
                gen(rng) {
                    const name = rng.pick(NAMES), age = rng.int(2, 12), pr = prices(rng), pw = rng.pick(POWERS);
                    const t = rng.int(0, 3);
                    if (t === 0) return { q: `Make a dictionary ${HW.c('dog')} with the name ${HW.c(`"${name}"`)} and the age ${HW.c(age)}. Print just the dog's name, then add a key ${HW.c('"trick"')} with any value and print the whole dictionary.`, topic: 'w:dog', ans: HW.open(HW.code(`dog = {"name": "${name}", "age": ${age}}\nprint(dog["name"])\ndog["trick"] = "sit"\nprint(dog)`), ['Curly braces with key: value pairs', 'dog["name"] to read', 'dog["trick"] = … to add'], { grid: true, lines: 5 }) };
                    if (t === 1) return { q: `${HW.c(`stock = ${srcDict(pr)}`)}. Loop with ${HW.c('.items()')} and print each pair as ${HW.c(`${pr[0][0]}: ${pr[0][1]}`)}, one per line. Then print the total of all the values.`, topic: 'w:items', ans: HW.open(HW.code(`for fruit, count in stock.items():\n    print(f"{fruit}: {count}")\nprint(sum(stock.values()))`), ['for k, v in stock.items()', 'f-string with both', 'sum(stock.values())'], { grid: true, lines: 4 }) };
                    if (t === 2) return { q: `${HW.c(`hero = {"name": "${name}", "power": "${pw}"}`)}. Print the hero's power. Then use ${HW.c('.get()')} to print the hero's pet with the backup answer ${HW.c('"none yet"')} (there is no pet key).`, topic: 'w:get', ans: HW.open(HW.code(`print(hero["power"])\nprint(hero.get("pet", "none yet"))`), ['hero["power"]', 'hero.get("pet", "none yet") so it does not crash'], { grid: true, lines: 3 }) };
                    const w = rng.pick(COUNT_WORDS);
                    return { q: `Count how many times each letter appears in ${HW.c(`word = "${w}"`)} using a dictionary, then print the dictionary. (Hint: ${HW.c('counts.get(letter, 0) + 1')}.)`, topic: 'w:count', ans: HW.open(HW.code(`word = "${w}"\ncounts = {}\nfor letter in word:\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts)`), ['counts = {} first', 'Loop over the letters', 'counts[letter] = counts.get(letter, 0) + 1'], { grid: true, lines: 6 }) };
                },
            },
        ],
        assignment: [['lookup', 6], ['vocab', 6], ['true-false', 3], ['add-change', 5], ['get', 5], ['loop-dict', 5], ['tools', 5], ['settings', 5], ['error', 3], ['count-letters', 2], ['nested-zip', 2], ['write', 3]],
    });
})();
