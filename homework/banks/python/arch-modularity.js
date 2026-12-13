/* Homework: Modules & Structure — python/arch-modularity.html
   Modules (.py files) and packages (folders), the two import styles, the standard library, separation of
   concerns (data / logic / display / main), high cohesion and low coupling, pure functions, the __main__ guard. */
(function () {
    'use strict';

    const NAMES = ['Mia', 'Leo', 'Zoe', 'Ana', 'Ben', 'Ada', 'Omar', 'Priya', 'Noah', 'Sofia', 'Kai', 'Cy', 'Theo', 'Rosa'];

    // ── Standard-library functions: [module, function, example argument lists] ──
    const FUNCS = [
        ['math', 'sqrt', ['16', '25', '81']],
        ['math', 'floor', ['3.7', '9.2', '4.5']],
        ['math', 'ceil', ['3.2', '7.1', '2.5']],
        ['math', 'fabs', ['-5', '-2.5', '-12']],
        ['math', 'gcd', ['12, 18', '8, 20', '9, 6']],
        ['random', 'choice', ['["a", "b"]', 'colors', 'names']],
        ['random', 'randint', ['1, 6', '1, 10', '0, 9']],
        ['random', 'shuffle', ['cards', 'deck', 'players']],
        ['random', 'seed', ['42', '7', '2024']],
        ['statistics', 'mean', ['scores', '[4, 1, 4, 9, 2]', 'heights']],
        ['statistics', 'median', ['scores', '[3, 9, 5]', 'ages']],
        ['statistics', 'mode', ['scores', '[4, 1, 4]', 'votes']],
        ['time', 'sleep', ['1', '0.5', '2']],
    ];
    const MODULES = ['math', 'random', 'statistics', 'time'];
    const MODULE_JOBS = [
        ['the square root of a number', 'math'], ['the value of pi', 'math'], ['rounding a number down', 'math'],
        ['a random dice roll', 'random'], ['picking a random item from a list', 'random'], ['shuffling a deck of cards', 'random'],
        ['the mean of a list of scores', 'statistics'], ['the median of a list', 'statistics'], ['the most common value in a list', 'statistics'],
        ['pausing the program for one second', 'time'],
    ];

    // ── Vocabulary: [term, definition] ───────────────────────────────────
    const TERMS = [
        ['module', 'a single <code>.py</code> file of Python code'],
        ['package', 'a folder of modules'],
        ['import', 'the statement that lets you reuse code from another module'],
        ['standard library', 'the ready-made modules that come with Python, such as <code>math</code> and <code>random</code>'],
        ['separation of concerns', 'each module handles one concern (one topic)'],
        ['high cohesion', 'the things inside one module belong together'],
        ['low coupling', 'modules do not depend on each other\'s inner details; they talk through clean functions'],
        ['tight coupling', 'changing one file forces you to edit many others'],
        ['<code>__main__</code> guard', 'code that runs only when the file is run directly, not when it is imported'],
        ['pure function', 'a function that only computes and returns a value, with no printing'],
        ['display layer', 'the part of the app that prints to the screen'],
        ['data layer', 'the part of the app that loads and saves'],
        ['logic layer', 'the part of the app that holds the rules and calculations'],
        ['<code>main.py</code>', 'the file that ties all the other modules together and starts the program'],
    ];

    // ── Which file does it belong in? ────────────────────────────────────
    const FILES = {
        'data.py': ['reads the high scores from <code>scores.txt</code>', 'saves the player list to a file', 'loads the settings from <code>settings.json</code>', 'writes the finished report to disk', 'reads the list of words from <code>words.txt</code>', 'saves the game progress', 'loads yesterday\'s temperatures from a file', 'stores a new order in the orders file'],
        'logic.py': ['calculates the average score', 'decides whether a password is strong enough', 'works out the total price with tax', 'finds the top student', 'checks whether a chess move is legal', 'converts Celsius to Fahrenheit', 'sorts the players by score', 'counts how many words start with a vowel'],
        'display.py': ['prints the leaderboard as a table', 'prints <code>Total: $33.00</code>', 'shows a welcome banner', 'prints the error message in red', 'formats the report for the screen', 'prints each student on its own line', 'shows the menu of choices', 'prints the final score with stars'],
        'main.py': ['calls the other modules in order: load, calculate, show', 'ties everything together and starts the program', 'is the file you run to start the app', 'holds the <code>if __name__ == "__main__":</code> block that starts everything', 'asks the data module for the scores, hands them to the logic module and passes the result to the display module', 'contains the top-level flow of the program', 'starts the game loop by calling the other modules', 'wires the data, logic and display layers together'],
    };
    const FILE_WHY = { 'data.py': 'Loading and saving is the data concern.', 'logic.py': 'Rules and calculations are the logic concern.', 'display.py': 'Printing to the screen is the display concern.', 'main.py': 'Tying the pieces together is the job of main.py.' };

    // ── Cohesion and coupling scenarios ──────────────────────────────────
    const COUPLING = {
        'High cohesion': [
            'Everything in <code>shapes.py</code> is about shapes: <code>area()</code>, <code>perimeter()</code>, <code>is_square()</code>.',
            '<code>text_tools.py</code> holds only functions that change text: <code>loud()</code>, <code>quiet()</code>, <code>remove_spaces()</code>.',
            'Every function in <code>dates.py</code> works with dates.',
            '<code>money.py</code> contains only money helpers: <code>add_tax()</code>, <code>apply_discount()</code>, <code>format_price()</code>.',
            'All the functions in <code>dice.py</code> are about rolling and scoring dice.',
            '<code>grades.py</code> holds <code>average()</code>, <code>letter_grade()</code> and <code>top_student()</code>: all about grades.',
            'Each function in <code>drawing.py</code> draws one kind of shape on the screen.',
        ],
        'Low cohesion': [
            '<code>helpers.py</code> mixes a dice roller, an email sender and a square-root function.',
            '<code>utils.py</code> holds a function that draws a cat, one that saves files and one that computes tax.',
            '<code>misc.py</code> contains <code>shuffle_deck()</code>, <code>send_text_message()</code> and <code>celsius_to_fahrenheit()</code>.',
            '<code>stuff.py</code> has <code>print_menu()</code>, <code>load_scores()</code> and <code>is_prime()</code> side by side.',
            'One file, <code>things.py</code>, holds the password checker, the weather chart and the dice game.',
            '<code>tools.py</code> keeps a date formatter next to a function that plays a sound.',
            '<code>random_bits.py</code> has nothing in common between its functions except that they are all Python.',
        ],
        'Tight coupling': [
            'Changing one line in <code>display.py</code> forces you to edit <code>data.py</code>, <code>logic.py</code> and <code>main.py</code> too.',
            '<code>logic.py</code> reaches inside <code>data.py</code> and reads its private variable <code>_cache</code> directly.',
            '<code>display.py</code> only works if <code>data.py</code> keeps its list in exactly the same order.',
            'To rename one variable in <code>scores.py</code> you must change five other files.',
            '<code>main.py</code> depends on the exact line numbers of the file that <code>data.py</code> writes.',
            'Every module reads and changes the same global variable in <code>settings.py</code>.',
            'The display code is copied inside the logic functions, so you cannot change one without the other.',
        ],
        'Low coupling': [
            '<code>display.py</code> only calls <code>logic.total(prices)</code> and never looks inside <code>logic.py</code>.',
            'You rewrote <code>data.py</code> completely and no other file had to change.',
            'The modules talk through a few clean functions, not through each other\'s variables.',
            'Swapping the screen display for a web page needed no change to <code>logic.py</code>.',
            '<code>logic.py</code> gets its numbers as function arguments and does not care where they came from.',
            'You can test <code>logic.py</code> on its own, without <code>data.py</code> or <code>display.py</code>.',
            'Each module can be changed independently of the others.',
        ],
    };
    const COUPLING_WHY = {
        'High cohesion': 'The things in the module belong together: one topic, one module.',
        'Low cohesion': 'The module mixes unrelated jobs; its contents do not belong together.',
        'Tight coupling': 'The modules depend on each other\'s inner details, so one change ripples into many files.',
        'Low coupling': 'The modules talk through clean functions and can be changed independently.',
    };

    // ── True / false: [statement, truth, why] ────────────────────────────
    const FACTS = [
        ['In Python, every <code>.py</code> file is a module.', true, 'A module is just a file of Python code.'],
        ['A folder of modules is called a package.', true, 'Package = folder, module = file.'],
        ['The standard library is code you must download before you can use it.', false, 'It comes with Python; <code>math</code> and <code>random</code> are ready to import.'],
        ['One giant file is easier to manage than several small modules as a program grows.', false, 'A huge file becomes impossible to manage; modules split it into tidy pieces.'],
        ['Each module should handle one concern.', true, 'That is separation of concerns: one module, one job.'],
        ['If changing one file forces you to edit five others, the modules are tightly coupled.', true, 'Tight coupling means modules depend heavily on each other\'s details.'],
        ['High cohesion means the things in one module belong together.', true, 'Cohesion is about how well a module\'s contents fit one topic.'],
        ['Low coupling means modules depend heavily on each other\'s inner details.', false, 'Low coupling is the opposite: modules talk through clean functions and can change independently.'],
        ['When the display needs to change, you should only have to touch the display module.', true, 'With separation of concerns the logic stays untouched.'],
        ['Code inside <code>if __name__ == "__main__":</code> runs when another file imports the module.', false, 'It runs only when the file is run directly.'],
        ['When you run a file directly, its <code>__name__</code> is <code>"__main__"</code>.', true, 'Python sets <code>__name__</code> to <code>"__main__"</code> for the file you start.'],
        ['A <code>__main__</code> guard lets a file be both a tool you run and a library you import.', true, 'The demo code runs directly; importers get just the functions.'],
        ['A pure logic function should contain a <code>print()</code> call.', false, 'Logic functions return values; printing belongs in the display layer.'],
        ['Keeping printing out of logic functions makes them easier to test.', true, 'A function that returns a value can be checked with a simple comparison.'],
        ['Seeding <code>random</code> makes its results repeat exactly each run.', true, 'The same seed gives the same sequence, which is what tests need.'],
        ['You should write your own square-root function instead of using <code>math.sqrt</code>.', false, 'Never write code that already exists in the standard library.'],
        ['<code>import math</code> and <code>from math import sqrt</code> are two styles of importing.', true, 'The first uses <code>math.sqrt()</code>, the second <code>sqrt()</code> directly.'],
        ['<code>main.py</code> is the file that ties the other modules together.', true, 'It calls data, logic and display in order.'],
        ['The logic layer is the right place to load and save files.', false, 'Loading and saving belong to the data layer.'],
        ['Modules are like chapters in a book, each focused on one topic.', true, 'Each module covers one concern, so you know where to look.'],
    ];

    // ── Pure or not pure ─────────────────────────────────────────────────
    const PURE = [
        rng => { const n = rng.pick(['prices', 'scores', 'weights']); return [`def total(${n}):\n    return sum(${n})`, true]; },
        rng => { const n = rng.pick(['scores', 'ages', 'marks']); return [`def average(${n}):\n    return sum(${n}) / len(${n})`, true]; },
        () => [`def c_to_f(celsius):\n    return celsius * 9 / 5 + 32`, true],
        rng => { const t = rng.int(10, 30); return [`def describe(celsius):\n    if celsius < ${t}:\n        return "cold"\n    return "warm"`, true]; },
        rng => { const r = rng.pick([1.08, 1.1, 1.2]); return [`def with_tax(price):\n    return price * ${r}`, true]; },
        rng => { const n = rng.pick(['words', 'names', 'items']); return [`def longest(${n}):\n    return max(${n}, key=len)`, true]; },
        rng => { const n = rng.pick(['prices', 'scores', 'weights']); return [`def show_total(${n}):\n    print("Total:", sum(${n}))`, false]; },
        rng => { const n = rng.pick(['scores', 'ages', 'marks']); return [`def average(${n}):\n    result = sum(${n}) / len(${n})\n    print(result)\n    return result`, false]; },
        () => [`def c_to_f(celsius):\n    print(celsius * 9 / 5 + 32)`, false],
        rng => { const n = rng.pick(NAMES); return [`def greet(name):\n    print("Hi, " + name + "!")`, false, n]; },
        rng => { const n = rng.pick(['scores', 'history', 'log']); return [`${n} = []\ndef add_score(score):\n    ${n}.append(score)`, false]; },
        rng => { const n = rng.pick(['total', 'counter', 'balance']); return [`${n} = 0\ndef add(amount):\n    global ${n}\n    ${n} += amount`, false]; },
        rng => { const f = rng.pick(['report.txt', 'log.txt', 'out.txt']); return [`def save(text):\n    with open("${f}", "w") as f:\n        f.write(text)`, false]; },
    ];

    // ── Programs (checked by running python3) ────────────────────────────
    const fmt = x => (/\./.test(String(x)) ? String(x) : String(x) + '.0');
    const outItem = (src, expect, sol, topic) => ({ q: `What does this program print?${HW.code(src)}`, topic, ans: HW.text(expect, null, { exact: true }), sol, _py: { src, expect } });
    const PROGRAMS = [
        rng => {
            const [a, b] = rng.sample([4, 5, 6, 7, 8, 9, 10, 11, 12], 2);
            const src = `import math\nprint(math.sqrt(${a * a}))\nprint(math.sqrt(${b * b}))`;
            return outItem(src, `${a}.0\n${b}.0`, `<code>import math</code> means you call <code>math.sqrt()</code>; sqrt returns a float, so ${a}.0 and ${b}.0.`, 'sqrt');
        },
        rng => {
            const x = rng.int(2, 9) + rng.pick([0.2, 0.5, 0.7, 0.9]);
            const src = `from math import floor, ceil\nprint(floor(${x}))\nprint(ceil(${x}))`;
            return outItem(src, `${Math.floor(x)}\n${Math.ceil(x)}`, `<code>from math import …</code> lets you call <code>floor()</code> and <code>ceil()</code> directly: ${x} rounds down to ${Math.floor(x)} and up to ${Math.ceil(x)}.`, 'floor');
        },
        rng => {
            // five whole numbers with a whole mean and a single mode
            for (;;) {
                const m = rng.int(2, 5);
                const others = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(v => v !== m), 3);
                const data = rng.shuffle([m, m, ...others]);
                const sum = data.reduce((s, v) => s + v, 0);
                if (sum % 5) continue;
                const sorted = data.slice().sort((p, q) => p - q);
                const src = `import statistics\ndata = [${data.join(', ')}]\nprint(statistics.mean(data))\nprint(statistics.median(data))\nprint(statistics.mode(data))`;
                return outItem(src, `${sum / 5}\n${sorted[2]}\n${m}`, `mean = ${sum} ÷ 5 = ${sum / 5}; the median is the middle value of ${sorted.join(', ')}; the mode ${m} appears most often.`, 'statistics');
            }
        },
        rng => {
            const a = rng.int(2, 9), b = rng.int(2, 9);
            const [name, op, val] = rng.pick([['add', '+', a + b], ['multiply', '*', a * b], ['subtract', '-', a - b]]);
            const src = `def ${name}(a, b):\n    return a ${op} b\nprint(__name__)\nif __name__ == "__main__":\n    print(${name}(${a}, ${b}))`;
            return outItem(src, `__main__\n${val}`, `A file that is run directly has <code>__name__</code> equal to <code>"__main__"</code>, so the guarded demo runs too: ${a} ${op} ${b} = ${val}.`, 'main');
        },
        rng => {
            const prices = rng.sample([10, 20, 30, 40, 50, 15, 25], 2);
            const tax = rng.pick([0.1, 0.2, 0.5]);
            const total = prices.reduce((s, v) => s + v, 0) * (1 + tax);
            const src = `def calculate_total(prices, tax_rate):\n    subtotal = sum(prices)\n    return subtotal + subtotal * tax_rate\ndef show_total(total):\n    print(f"Total: {total:.2f}")\nshow_total(calculate_total([${prices.join(', ')}], ${tax}))`;
            return outItem(src, `Total: ${total.toFixed(2)}`, `Logic: ${prices.join(' + ')} = ${prices[0] + prices[1]}, plus ${tax * 100}% tax = ${total.toFixed(2)}; the display function prints it with two decimals.`, 'total');
        },
        rng => {
            const temps = rng.sample([-10, -5, 0, 5, 10, 14, 15, 20, 24, 25, 30, 35], 2);
            const desc = c => (c <= 0 ? 'freezing' : c < 15 ? 'cold' : c < 25 ? 'mild' : 'hot');
            const f = c => (c * 9 / 5 + 32).toFixed(1);
            const src = `def c_to_f(celsius):\n    return celsius * 9 / 5 + 32\ndef describe(celsius):\n    if celsius <= 0:\n        return "freezing"\n    if celsius < 15:\n        return "cold"\n    if celsius < 25:\n        return "mild"\n    return "hot"\nif __name__ == "__main__":\n    for c in [${temps.join(', ')}]:\n        print(f"{c}C = {c_to_f(c):.1f}F ({describe(c)})")`;
            return outItem(src, temps.map(c => `${c}C = ${f(c)}F (${desc(c)})`).join('\n'), `Both functions are pure; the guard runs the demo: ${temps.map(c => `${c} × 9/5 + 32 = ${f(c)}, "${desc(c)}"`).join('; ')}.`, 'temperature');
        },
        rng => {
            const people = rng.sample(NAMES, 3);
            const scores = rng.sample([71, 78, 82, 85, 88, 91, 94, 97], 3);
            const best = scores.indexOf(Math.max(...scores));
            const src = `def get_students():\n    return [${people.map((p, i) => `{"name": "${p}", "score": ${scores[i]}}`).join(', ')}]\ndef top_student(students):\n    return max(students, key=lambda s: s["score"])\ndef show(student):\n    print(f"Top: {student['name']} with {student['score']}")\nshow(top_student(get_students()))`;
            return outItem(src, `Top: ${people[best]} with ${scores[best]}`, `Data gives the list, logic picks the highest score (${scores[best]}), display prints the line.`, 'layers');
        },
        rng => {
            const w = rng.pick(['hello', 'python', 'module', 'quiet', 'loud', 'tidy']);
            const src = `class TextTools:\n    def loud(self, text):\n        return text.upper()\n    def quiet(self, text):\n        return text.lower()\ntools = TextTools()\nprint(tools.loud("${w}"))\nprint(tools.quiet("${w.toUpperCase()}"))`;
            return outItem(src, `${w.toUpperCase()}\n${w}`, 'The two related helpers live together in one toolbox: loud() returns capitals, quiet() returns lowercase.', 'texttools');
        },
        rng => {
            const nums = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
            const t = nums.reduce((s, v) => s + v, 0);
            const src = `def add_all(numbers):\n    return sum(numbers)\ndef show(value):\n    return "Total is: " + str(value)\ntotal = add_all([${nums.join(', ')}])\nprint(total)\nprint(show(total))`;
            return outItem(src, `${t}\nTotal is: ${t}`, `add_all() is the logic (${nums.join(' + ')} = ${t}); show() is the display wording.`, 'addall');
        },
    ];

    // ── Level 3 banks ────────────────────────────────────────────────────
    // [module, function, parameter, expression, demo values, python result of the expression]
    const CONVERSIONS = [
        ['temperature', 'c_to_f', 'celsius', 'celsius * 9 / 5 + 32', [0, 10, 20, 25, 30, 100], c => (c * 9 / 5 + 32).toFixed(1)],
        ['distance', 'km_to_m', 'kilometres', 'kilometres * 1000', [3, 5, 12, 8], k => String(k * 1000)],
        ['time_tools', 'minutes_to_hours', 'minutes', 'minutes / 60', [90, 120, 30, 150], m => (m / 60).toFixed(1)],
        ['length', 'cm_to_m', 'centimetres', 'centimetres / 100', [250, 150, 75, 325], c => String(c / 100)],
        ['weight', 'kg_to_g', 'kilograms', 'kilograms * 1000', [2, 5, 7, 3], k => String(k * 1000)],
        ['calendar_tools', 'days_to_hours', 'days', 'days * 24', [3, 2, 7, 5], d => String(d * 24)],
        ['money', 'dollars_to_cents', 'dollars', 'dollars * 100', [7, 12, 3, 25], d => String(d * 100)],
        ['speed', 'kmh_to_ms', 'kmh', 'kmh * 1000 / 3600', [36, 72, 18, 90], k => (k * 1000 / 3600).toFixed(1)],
    ];
    const APPS = [
        ['a quiz game', 'loads the questions from a file', 'checks each answer and keeps score', 'prints the questions and the final score'],
        ['a to-do list app', 'saves and loads the tasks', 'sorts the tasks by due date', 'shows the list on the screen'],
        ['a weather tracker', 'reads the daily temperatures from a file', 'finds the hottest and coldest day', 'draws the chart'],
        ['a high-score table', 'loads and saves the scores', 'sorts the players and picks the top five', 'prints the leaderboard'],
        ['a spelling trainer', 'loads the word list', 'checks the spelling the user typed', 'prints hints and the result'],
        ['a shop checkout', 'reads the prices from a file', 'adds up the basket with tax and discounts', 'prints the receipt'],
        ['a recipe scaler', 'loads the recipes', 'multiplies the amounts for more people', 'prints the shopping list'],
        ['a library tracker', 'saves which books are borrowed', 'decides whether a book can be borrowed', 'shows the available titles'],
        ['a step counter', 'reads the steps recorded each day', 'works out the weekly average', 'prints a progress bar'],
        ['a class register', 'loads the student list', 'counts who is present and absent', 'prints the attendance sheet'],
        ['a dice game', 'saves each player\'s wins', 'applies the scoring rules', 'prints the dice and the winner'],
        ['a budget helper', 'reads the expenses from a file', 'adds up spending by category', 'prints the monthly summary'],
        ['a word counter', 'opens the text file', 'counts the words and the longest word', 'prints the statistics'],
        ['a pet reminder', 'loads the feeding times', 'decides which pet is due to be fed', 'prints today\'s reminders'],
        ['a bus timetable', 'loads the departure times', 'finds the next bus after the current time', 'prints the next three buses'],
        ['a tournament tracker', 'saves the match results', 'computes the points table', 'prints the standings'],
        ['a plant waterer', 'reads the soil readings', 'decides which plants need water', 'prints the watering list'],
        ['a flash-card app', 'loads the cards from a file', 'picks the cards you got wrong most often', 'shows one card at a time'],
        ['a grade book', 'loads the marks for each test', 'calculates each student\'s average and letter grade', 'prints the report cards'],
        ['a movie night picker', 'loads the list of films', 'filters out films everyone has seen', 'prints tonight\'s choice'],
    ];

    HW.register({
        id: 'python/arch-modularity',
        subject: 'Python', icon: '🗃️', title: 'Modules & Structure',
        page: 'python/arch-modularity.html',
        color: '#2b8a3e',
        reminder: 'Every .py file is a module; a folder of modules is a package. import math → math.sqrt(); from math import sqrt → sqrt(). One module, one concern (data / logic / display / main). Aim for high cohesion and low coupling.',
        practice: [
            {
                id: 'import-style', name: 'Two import styles', level: 1,
                directions: 'Which line calls the function correctly after this import?',
                gen(rng) {
                    const [mod, fn, argsList] = rng.pick(FUNCS);
                    const args = rng.pick(argsList);
                    const dotted = rng.bool();
                    const imp = dotted ? `import ${mod}` : `from ${mod} import ${fn}`;
                    const good = dotted ? `${mod}.${fn}(${args})` : `${fn}(${args})`;
                    const wrong = dotted ? [`${fn}(${args})`, `${mod}(${fn}(${args}))`, `import ${mod}.${fn}(${args})`] : [`${mod}.${fn}(${args})`, `${mod}(${fn}(${args}))`, `from ${fn}(${args})`];
                    return {
                        q: `After ${HW.c(imp)}, which line calls ${HW.c(fn)} correctly?`, topic: fn,
                        ans: HW.mc(rng, HW.c(good), wrong.map(HW.c), { inline: true }),
                        sol: dotted ? `<code>import ${mod}</code> brings in the whole module, so you write the module name first: <code>${mod}.${fn}()</code>.` : `<code>from ${mod} import ${fn}</code> brings in just that name, so you call <code>${fn}()</code> directly; <code>${mod}</code> itself was not imported.`,
                    };
                },
            },
            {
                id: 'term', name: 'Know the words', level: 1,
                directions: 'Choose the matching term or meaning.',
                gen(rng) {
                    const [term, def] = rng.pick(TERMS);
                    const others = rng.sample(TERMS.filter(t => t[0] !== term), 3);
                    if (rng.bool()) {
                        const q = rng.pick([`Which term means: ${def}?`, `What do we call ${def}?`]);
                        return { q, topic: term, ans: HW.mc(rng, HW.cap(term), others.map(o => HW.cap(o[0]))), sol: `${HW.cap(term)}: ${def}.` };
                    }
                    const q = rng.pick([`What is ${/^<code>|^[a-z]/.test(term) && !/^(high|low|tight)/.test(term) ? HW.an(HW.tidy(term)) + ' ' : ''}${term}?`, `Which meaning fits <b>${term}</b>?`]);
                    return { q, topic: term, ans: HW.mc(rng, HW.cap(def), others.map(o => HW.cap(o[1]))), sol: `${HW.cap(term)}: ${def}.` };
                },
            },
            {
                id: 'which-module', name: 'Which module?', level: 1,
                directions: 'Which standard-library module do you import for this?',
                gen(rng) {
                    if (rng.bool()) {
                        const [mod, fn] = rng.pick(FUNCS);
                        return { q: rng.pick([`Which module gives you ${HW.c(fn)}?`, `${HW.c(fn)} lives in which standard-library module?`]), topic: fn, ans: HW.mc(rng, HW.c(mod), MODULES.filter(m => m !== mod).map(HW.c), { inline: true }), sol: `<code>${fn}</code> comes from the <code>${mod}</code> module: <code>import ${mod}</code>, then <code>${mod}.${fn}()</code>.` };
                    }
                    const [job, mod] = rng.pick(MODULE_JOBS);
                    return { q: rng.pick([`You need ${job}. Which module helps?`, `Which module is the right one for ${job}?`]), topic: job, ans: HW.mc(rng, HW.c(mod), MODULES.filter(m => m !== mod).map(HW.c), { inline: true }), sol: `The <code>${mod}</code> module already does this; never write code that already exists in the standard library.` };
                },
            },
            {
                id: 'which-file', name: 'Which file does it belong in?', level: 1,
                directions: 'An app is split into data.py (loading & saving), logic.py (rules & calculations), display.py (printing) and main.py (ties it together). Where does this function belong?',
                gen(rng) {
                    const file = rng.pick(Object.keys(FILES));
                    const desc = rng.pick(FILES[file]);
                    const q = rng.pick([`A function ${desc}.`, `Which file should hold the code that ${desc}?`]);
                    return { q, topic: desc, ans: HW.mc(rng, HW.c(file), Object.keys(FILES).filter(f => f !== file).map(HW.c), { inline: true }), sol: FILE_WHY[file] };
                },
            },
            {
                id: 'output', name: 'What does it print?', level: 2,
                directions: 'Read the program and write exactly what it prints.',
                gen(rng) { return rng.pick(PROGRAMS)(rng); },
            },
            {
                id: 'coupling', name: 'Cohesion or coupling?', level: 2,
                directions: 'Which term best describes the situation?',
                gen(rng) {
                    const kind = rng.pick(Object.keys(COUPLING));
                    const s = rng.pick(COUPLING[kind]);
                    const q = rng.pick([s, `${s} Which term describes this?`]);
                    return { q, topic: s, ans: HW.mc(rng, kind, Object.keys(COUPLING).filter(k => k !== kind), { inline: true }), sol: COUPLING_WHY[kind] };
                },
            },
            {
                id: 'fix-import', name: 'Which import is missing?', level: 2,
                directions: 'The program crashes because an import is missing. Write the one line that must go at the top.',
                gen(rng) {
                    const [mod, fn, argsList] = rng.pick(FUNCS);
                    const args = rng.pick(argsList);
                    const dotted = rng.bool();
                    const call = dotted ? `${mod}.${fn}(${args})` : `${fn}(${args})`;
                    const line = fn === 'shuffle' || fn === 'seed' || fn === 'sleep' ? call : `print(${call})`;
                    const setup = /^(cards|deck|players|colors|names|scores|heights|ages|votes)$/.test(args.split(',')[0]) ? `${args.split(',')[0]} = [3, 1, 2]\n` : '';
                    const fix = dotted ? `import ${mod}` : `from ${mod} import ${fn}`;
                    return {
                        q: HW.code(setup + line), topic: fn,
                        ans: HW.text(fix, null, { exact: true, lines: 1 }),
                        sol: dotted ? `The code writes <code>${mod}.${fn}</code>, so it needs the whole module: <code>import ${mod}</code>.` : `The code calls <code>${fn}()</code> with no module name, so it needs <code>from ${mod} import ${fn}</code>.`,
                    };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.4)) {
                        const [mod, fn, argsList] = rng.pick(FUNCS);
                        const args = rng.pick(argsList);
                        const dotted = rng.bool(), claimDotted = rng.bool();
                        const imp = dotted ? `import ${mod}` : `from ${mod} import ${fn}`;
                        const call = claimDotted ? `${mod}.${fn}(${args})` : `${fn}(${args})`;
                        const right = dotted === claimDotted;
                        return {
                            q: `After ${HW.c(imp)} you can write ${HW.c(call)}.`, topic: fn, ans: HW.tf(right),
                            sol: right ? (dotted ? 'With <code>import module</code> you use the module name as a prefix.' : 'With <code>from module import name</code> you use the name directly.')
                                : (dotted ? `<code>import ${mod}</code> only creates the name <code>${mod}</code>, so you must write <code>${mod}.${fn}()</code>.` : `<code>from ${mod} import ${fn}</code> creates only the name <code>${fn}</code>; <code>${mod}</code> is not defined.`),
                        };
                    }
                    const [s, t, why] = rng.pick(FACTS);
                    return { q: s, topic: s, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'pure', name: 'Pure logic or not?', level: 2,
                directions: 'A pure logic function only computes and returns a value. Is this function pure, or does it print or change something outside itself?',
                gen(rng) {
                    const [src, pure] = rng.pick(PURE)(rng);
                    return {
                        q: HW.code(src), topic: src.split('\n').find(l => /^def /.test(l)),
                        ans: HW.choice2(pure ? 'Pure' : 'Not pure', ['Pure', 'Not pure']),
                        sol: pure ? 'It only uses its inputs and returns a result, so it is easy to test and reuse.' : /print/.test(src) ? 'It prints, which is display work; a logic function should return the value instead.' : /open\(/.test(src) ? 'It writes to a file, which is data-layer work with a side effect.' : 'It changes a variable outside itself (a side effect), so it is not pure.',
                    };
                },
            },
            {
                id: 'split-layers', name: 'Logic layer vs display layer', level: 3,
                directions: 'This function mixes calculation and printing. Split it into a pure logic function that returns a number and a display function that prints it, then call them together. Same output.',
                gen(rng) {
                    const kind = rng.pick(['tax', 'average', 'temp', 'words']);
                    if (kind === 'tax') {
                        const prices = rng.sample([10, 20, 30, 40, 50], 2), tax = rng.pick([0.1, 0.2]);
                        return { q: HW.code(`def checkout(prices):\n    subtotal = sum(prices)\n    print(f"Total: {subtotal + subtotal * ${tax}:.2f}")\ncheckout([${prices.join(', ')}])`), topic: 'split-tax',
                            ans: HW.open(HW.code(`def calculate_total(prices, tax_rate):\n    subtotal = sum(prices)\n    return subtotal + subtotal * tax_rate\ndef show_total(total):\n    print(f"Total: {total:.2f}")\nshow_total(calculate_total([${prices.join(', ')}], ${tax}))`), ['The logic function has no print and returns a number', 'The display function only prints', 'The two are called together with the same result'], { lines: 6, grid: true }) };
                    }
                    if (kind === 'average') {
                        const s = rng.sample([70, 75, 80, 85, 90, 95, 100], 3), name = rng.pick(NAMES);
                        return { q: HW.code(`def report(name, scores):\n    print(f"{name}: {sum(scores) / len(scores):.1f}")\nreport("${name}", [${s.join(', ')}])`), topic: 'split-average',
                            ans: HW.open(HW.code(`def average(scores):\n    return sum(scores) / len(scores)\ndef show_report(name, avg):\n    print(f"{name}: {avg:.1f}")\nshow_report("${name}", average([${s.join(', ')}]))`), ['average() only computes and returns', 'The printing is in its own function', 'Same output as before'], { lines: 6, grid: true }) };
                    }
                    if (kind === 'temp') {
                        const c = rng.pick([0, 10, 20, 25, 30, 100]);
                        return { q: HW.code(`def convert(celsius):\n    print(f"{celsius}C is {celsius * 9 / 5 + 32}F")\nconvert(${c})`), topic: 'split-temp',
                            ans: HW.open(HW.code(`def c_to_f(celsius):\n    return celsius * 9 / 5 + 32\ndef show(celsius, fahrenheit):\n    print(f"{celsius}C is {fahrenheit}F")\nshow(${c}, c_to_f(${c}))`), ['c_to_f() returns a number and prints nothing', 'A separate display function prints the line', 'Same output as before'], { lines: 6, grid: true }) };
                    }
                    const sentence = rng.pick(['the cat sat on the warm mat', 'tidy modules make big programs feel small', 'one module should handle one concern', 'we read the file one line at a time']).split(' ');
                    const start = rng.int(0, 2), words = sentence.slice(start, start + rng.int(3, 4)).join(' ');
                    return { q: HW.code(`def count(text):\n    print("Words:", len(text.split()))\ncount("${words}")`), topic: 'split-words',
                        ans: HW.open(HW.code(`def count_words(text):\n    return len(text.split())\ndef show_count(n):\n    print("Words:", n)\nshow_count(count_words("${words}"))`), ['count_words() returns the number', 'show_count() only prints', 'Same output as before'], { lines: 6, grid: true }) };
                },
            },
            {
                id: 'write-module', name: 'A reusable mini-module', level: 3,
                directions: 'Write the module as described: a pure function (no printing) and a demo under a __main__ guard, so the file works both as a tool and as a library.',
                gen(rng) {
                    const [mod, fn, arg, expr, vals, calc] = rng.pick(CONVERSIONS);
                    const v = rng.pick(vals), out = calc(v);
                    const q = rng.pick([
                        `Write <code>${mod}.py</code>: a pure function <code>${fn}(${arg})</code> that returns <code>${expr}</code>, and under a <code>__main__</code> guard print <code>${fn}(${v})</code>.`,
                        `Module <code>${mod}.py</code> needs <code>${fn}(${arg})</code> (returns <code>${expr}</code>, no printing). Add a <code>__main__</code> guard that prints <code>${fn}(${v})</code> as a demo.`,
                    ]);
                    return { q, topic: fn, ans: HW.open(HW.code(`def ${fn}(${arg}):\n    return ${expr}\n\nif __name__ == "__main__":\n    print(${fn}(${v}))`), [`${fn}() returns a value and never prints`, `The demo is inside <code>if __name__ == "__main__":</code>`, `Run directly it prints ${out}; imported it prints nothing`], { lines: 5, grid: true }) };
                },
            },
            {
                id: 'layout', name: 'Design the modules', level: 3,
                directions: 'Following separation of concerns, name three modules for this app and say in one phrase what each holds.',
                gen(rng) {
                    const [app, data, logic, display] = rng.pick(APPS);
                    const q = rng.pick([`You are building ${app}. It ${data}, ${logic}, and ${display}.`, `${HW.cap(app)}: it ${data}, ${logic}, and ${display}. Split it into modules.`]);
                    return { q, topic: app, ans: HW.open(`<code>data.py</code> — ${data}; <code>logic.py</code> — ${logic}; <code>display.py</code> — ${display} (and <code>main.py</code> ties them together).`, ['Three modules, one concern each (data, logic, display)', 'Loading/saving is separate from the rules', 'Printing is separate from the rules'], { lines: 4 }) };
                },
            },
        ],
        assignment: [['import-style', 4], ['term', 3], ['which-module', 2], ['which-file', 6], ['output', 7], ['coupling', 5], ['fix-import', 5], ['tf', 4], ['pure', 4], ['split-layers', 3], ['write-module', 3], ['layout', 4]],
    });
})();
