/* Homework: Clean Code — python/arch-clean-code.html
   Good names (snake_case, UPPER_CASE constants, verbs for functions, nouns for variables, booleans like
   questions), small functions that do one job, DRY, comments that explain WHY, no magic numbers, guard clauses. */
(function () {
    'use strict';

    const NAMES = ['Mia', 'Leo', 'Zoe', 'Ana', 'Ben', 'Ada', 'Omar', 'Priya', 'Noah', 'Sofia', 'Kai', 'Elena', 'Theo', 'Rosa'];
    const RULES = {
        names: 'Good names (say what it is or does)',
        job: 'Small functions that do one job',
        dry: "Don't Repeat Yourself (DRY)",
        why: 'Comments explain WHY, not WHAT',
        magic: 'No magic numbers (name your constants)',
    };
    const RULE_KEYS = Object.keys(RULES);

    // ── Which name is best? ──────────────────────────────────────────────
    // [what it holds, best name, three worse names]
    const VAR_NAMES = [
        ['the number of students in a class', 'student_count', ['n', 'data', 'StudentCount']],
        ['the total price of a shopping cart', 'total_price', ['tp', 'totalPrice', 'x']],
        ['how many seconds are in a day (never changes)', 'SECONDS_PER_DAY', ['spd', 'secondsPerDay', 'd']],
        ['the highest score so far', 'highest_score', ['hs', 'value', 'HighestScore']],
        ['the temperature outside in Celsius', 'temperature_celsius', ['t', 'tmp', 'TempC']],
        ['a list of the names of all players', 'player_names', ['list1', 'pn', 'PlayerNames']],
        ['the speed limit on a road (a fixed rule)', 'MAX_SPEED', ['ms', 'maxSpeed', 'speed2']],
        ['the number of lives a player has left', 'lives_left', ['l', 'data2', 'LivesLeft']],
        ["a person's age in years", 'age_in_years', ['a', 'num', 'AgeInYears']],
        ['the width of a rectangle', 'rectangle_width', ['w', 'thing', 'RectangleWidth']],
        ['how many minutes are in an hour (never changes)', 'MINUTES_PER_HOUR', ['mph', 'minutesPerHour', 'm']],
        ['the file name to save into', 'file_name', ['fn', 'stuff', 'FileName']],
        ['the average of the test scores', 'average_score', ['avg', 'result2', 'AverageScore']],
        ['the number of words in an essay', 'word_count', ['wc', 'var1', 'WordCount']],
        ['the sales-tax rate used by the whole program (never changes)', 'TAX_RATE', ['tr', 'taxRate', 'rate2']],
        ['the balance of a bank account', 'account_balance', ['ab', 'money_stuff', 'AccountBalance']],
        ['the distance to the finish line in metres', 'distance_to_finish', ['d', 'dist2', 'DistanceToFinish']],
        ['the colour of the background', 'background_color', ['bg', 'c', 'BackgroundColor']],
        ['the number of days in a week (never changes)', 'DAYS_PER_WEEK', ['dpw', 'daysPerWeek', 'd7']],
        ['the email address of the user', 'user_email', ['ue', 'string1', 'UserEmail']],
        ['the password the user typed in', 'typed_password', ['p', 'input2', 'TypedPassword']],
        ['the number of pizza slices left', 'slices_left', ['sl', 'tmp', 'SlicesLeft']],
    ];
    // [what it does, best name, three worse names]
    const FUNC_NAMES = [
        ['adds up every price in a list', 'calculate_total', ['total', 'calc', 'calculateTotal']],
        ['sends an email to a user', 'send_email', ['email', 'se', 'SendEmail']],
        ['loads the scores from a file', 'load_scores', ['scores', 'ls', 'loadScores']],
        ['prints a report on the screen', 'print_report', ['report', 'pr', 'PrintReport']],
        ['finds the largest number in a list', 'find_largest', ['largest', 'fl', 'findLargest']],
        ['counts the words in a sentence', 'count_words', ['words', 'cw', 'countWords']],
        ['saves the game to a file', 'save_game', ['game', 'sg', 'saveGame']],
        ['checks whether a password is long enough', 'check_password', ['password', 'cp', 'checkPassword']],
        ['sorts a list of names alphabetically', 'sort_names', ['names', 'sn', 'sortNames']],
        ['removes the spaces from a string', 'remove_spaces', ['spaces', 'rs', 'removeSpaces']],
        ['draws a circle on the screen', 'draw_circle', ['circle', 'dc', 'drawCircle']],
        ['converts minutes to hours', 'minutes_to_hours', ['hours', 'mth', 'minutesToHours']],
        ['greets a player by name', 'greet_player', ['player', 'gp', 'greetPlayer']],
        ['updates the high score', 'update_high_score', ['high_score', 'uhs', 'updateHighScore']],
    ];

    // ── Fix the style ────────────────────────────────────────────────────
    const NOUN_PAIRS = [['max', 'speed'], ['total', 'price'], ['user', 'name'], ['high', 'score'], ['page', 'count'], ['start', 'time'], ['item', 'list'], ['tax', 'rate'], ['player', 'lives'], ['file', 'path'], ['box', 'width'], ['room', 'temperature'], ['first', 'name'], ['word', 'count'], ['battery', 'level'], ['ticket', 'price'], ['default', 'color'], ['seconds', 'per_day'], ['max', 'players'], ['min', 'length']];
    const VERB_PAIRS = [['calculate', 'total'], ['send', 'email'], ['load', 'scores'], ['print', 'report'], ['find', 'largest'], ['count', 'words'], ['save', 'file'], ['check', 'password'], ['sort', 'names'], ['read', 'input'], ['update', 'score'], ['draw', 'circle'], ['remove', 'spaces'], ['open', 'door'], ['reset', 'game'], ['convert', 'temperature']];
    const snake = (a, b) => `${a}_${b}`;
    const upper = (a, b) => `${a}_${b}`.toUpperCase();
    const camel = (a, b) => a + b.split('_').map(HW.cap).join('');
    const pascal = (a, b) => HW.cap(a) + b.split('_').map(HW.cap).join('');

    // ── Verb (function) or noun (variable)? ──────────────────────────────
    const VERB_NAMES = ['calculate_total', 'send_email', 'load_scores', 'print_report', 'find_largest', 'count_words', 'save_game', 'check_password', 'sort_names', 'remove_spaces', 'draw_circle', 'greet_player', 'update_score', 'read_file', 'open_door', 'reset_game', 'convert_temperature', 'roll_dice', 'shuffle_deck', 'play_sound'];
    const NOUN_NAMES = ['total_price', 'user_email', 'score_list', 'report_title', 'largest_number', 'word_count', 'saved_game', 'typed_password', 'sorted_names', 'clean_text', 'circle_radius', 'player_name', 'current_score', 'file_contents', 'door_state', 'game_level', 'temperature_celsius', 'dice_value', 'deck_size', 'sound_volume'];

    // ── Boolean names ────────────────────────────────────────────────────
    // [true when…, best name, worse names]
    const BOOLS = [
        ['the user is logged in', 'is_logged_in', ['logged', 'flag', 'login']],
        ['the player has a key', 'has_key', ['key', 'k', 'flag2']],
        ['the door is open', 'is_open', ['door', 'open_state', 'd']],
        ['the file can be downloaded', 'can_download', ['download', 'dl', 'ok']],
        ['the account has premium access', 'has_premium', ['premium', 'p', 'status']],
        ['the game is over', 'is_game_over', ['game', 'over', 'g']],
        ['the list is empty', 'is_empty', ['empty_list', 'e', 'check']],
        ['the user may vote', 'can_vote', ['vote', 'v', 'voter']],
        ['the answer is correct', 'is_correct', ['correct_answer', 'c', 'result']],
        ['the robot has a battery', 'has_battery', ['battery', 'b', 'power']],
        ['the light is on', 'is_on', ['light', 'state', 'l']],
        ['the student has finished the test', 'has_finished', ['finish', 'done_flag', 'f']],
        ['the car can turn left', 'can_turn_left', ['left', 'turn', 'tl']],
        ['the number is even', 'is_even', ['even_number', 'n', 'parity']],
        ['the password is valid', 'is_valid_password', ['password', 'valid', 'pw']],
        ['the shop is open today', 'is_open_today', ['shop', 'today', 'open2']],
        ['the player has enough coins', 'has_enough_coins', ['coins', 'enough', 'money']],
        ['the robot can fly', 'can_fly', ['fly', 'flight', 'wings']],
        ['the kettle is boiling', 'is_boiling', ['kettle', 'boil', 'hot']],
        ['the user has accepted the rules', 'has_accepted_rules', ['rules', 'accept', 'ok2']],
    ];

    // ── Comments ─────────────────────────────────────────────────────────
    const WHY_COMMENTS = [
        '# Tax is applied only after the discount, per store policy',
        '# Retry once: the sensor sometimes misses the very first reading',
        '# Dates arrive as text, so convert them before comparing',
        '# Zero players would crash the division below, so stop early',
        '# The game saves every 30 seconds so a crash loses little progress',
        '# Names are compared in lowercase so "Mia" and "mia" match',
        '# Sorting first makes the duplicate check much faster',
        '# The API counts pages from 1, not 0, so add one here',
        '# Round down on purpose: you cannot buy half a ticket',
        '# Keep the old file until the new one is fully written, in case of a power cut',
        '# Negative ages mean the form was filled in wrongly, so reject them',
        '# This list is huge, so we read it one line at a time to save memory',
        '# The printer needs a pause between jobs or it drops pages',
        '# Prices are stored in cents to avoid rounding errors',
        '# Players under 13 need a parent code, by the rules of the club',
        '# Timeout is short because this check runs on every key press',
        '# Careful: the list is changed in place, so make a copy first',
        '# We skip the header row because it holds titles, not scores',
        '# Monday is 0 in Python, so the weekend is 5 and 6',
        '# Shuffle before dealing so the same hand never repeats',
    ];
    const WHAT_TEMPLATES = [
        (v, n) => `${v} += 1  # add 1 to ${v}`,
        (v, n) => `${v} = ${v} * ${n}  # multiply ${v} by ${n}`,
        (v, n) => `print(${v})  # print ${v}`,
        (v, n) => `${v} = ${n}  # set ${v} to ${n}`,
        (v, n) => `if ${v} > ${n}:  # check if ${v} is greater than ${n}`,
        (v, n) => `${v}s.append(${v})  # add ${v} to the list`,
        (v, n) => `${v} -= ${n}  # subtract ${n} from ${v}`,
        (v, n) => `for ${v} in ${v}s:  # loop over the ${v}s`,
        (v, n) => `return ${v}  # return ${v}`,
        (v, n) => `${v} = len(${v}s)  # ${v} is the length of ${v}s`,
    ];
    const WHAT_VARS = ['count', 'total', 'score', 'price', 'level', 'speed', 'balance', 'width'];

    // ── Split the function ───────────────────────────────────────────────
    const THEMES = [
        { name: 'process', jobs: [['loads the scores from a file', 'load_scores'], ['computes the average', 'compute_average'], ['prints the report', 'print_report'], ['saves the result', 'save_result']] },
        { name: 'handle', jobs: [['reads the order', 'read_order'], ['adds the tax', 'add_tax'], ['prints the receipt', 'print_receipt'], ['emails the customer', 'email_customer']] },
        { name: 'run', jobs: [['shuffles the deck', 'shuffle_deck'], ['deals the cards', 'deal_cards'], ['scores each hand', 'score_hands'], ['shows the winner', 'show_winner']] },
        { name: 'do_stuff', jobs: [['cleans the name', 'clean_name'], ['checks the password', 'check_password'], ['creates the account', 'create_account'], ['sends a welcome message', 'send_welcome']] },
        { name: 'go', jobs: [['reads the temperatures', 'read_temperatures'], ['finds the hottest day', 'find_hottest_day'], ['draws the chart', 'draw_chart'], ['saves the chart', 'save_chart']] },
        { name: 'update', jobs: [['moves the player', 'move_player'], ['checks for collisions', 'check_collisions'], ['updates the score', 'update_score'], ['redraws the screen', 'redraw_screen']] },
    ];

    // ── True / false ─────────────────────────────────────────────────────
    const FACTS = [
        ['Code is read far more often than it is written.', true, 'You or a teammate will come back months later and need to understand it.'],
        ['Clean code means writing for humans, not just for computers.', true, 'The computer runs messy code just as well; clean code is for the people who read it.'],
        ['A function should do one job.', true, 'Small single-job functions are easier to read, test and reuse.'],
        ['If you need the word "and" to describe a function, you should split it up.', true, '"And" means two jobs, and one function should do one job.'],
        ['DRY stands for "Don\'t Repeat Yourself".', true, 'Copy-pasted code should become one function.'],
        ['If you copy-paste the same code three times, you should turn it into a function.', true, 'That is the DRY rule: one place to fix bugs, one place to improve.'],
        ['A good comment explains WHY something is done.', true, 'The code already shows what happens; the reason is what a reader cannot see.'],
        ['A comment like <code># add 1 to x</code> is useful because it explains the line.', false, 'It only repeats what the code says; comments should explain why, not what.'],
        ['Constants should be written in UPPER_CASE.', true, 'The naming guide: constants UPPER_CASE, variables and functions snake_case.'],
        ['Variables and functions should be written in snake_case.', true, 'Lowercase words joined by underscores, like total_price or calculate_total.'],
        ['Function names should be verbs and variable names should be nouns.', true, 'A function does something (calculate_total); a variable is something (total_price).'],
        ['<code>x</code>, <code>data2</code> and <code>tmp</code> are examples of good names.', false, 'They say nothing about what the value is; the lesson lists them as names to avoid.'],
        ['Two programs that do exactly the same thing can differ a lot in how easy they are to read.', true, 'One can be a joy to read and the other a headache, with identical output.'],
        ['A magic number is a raw number in the code whose meaning is not explained.', true, 'Giving it a name such as SECONDS_PER_DAY removes the mystery.'],
        ['Giving a number a name like <code>SECONDS_PER_DAY</code> makes the code clearer.', true, 'The name tells the reader what 86400 means.'],
        ['A boolean variable should be named like a question, for example <code>is_logged_in</code>.', true, 'Then <code>if is_logged_in:</code> reads like English.'],
        ['Deeply nested <code>if</code> statements are easier to read than guard clauses.', false, 'Guard clauses return early and keep the main path flat and readable.'],
        ['A guard clause returns early when something is wrong, so the rest of the function stays simple.', true, 'Each bad case is handled in one line at the top instead of a deeper level of nesting.'],
        ['A docstring describes what a function does.', true, 'It is the string right under <code>def</code> that explains the function to its readers.'],
        ['The more comments a program has, the cleaner it is.', false, 'Comments that repeat the code add noise; good names need fewer comments.'],
        ['Repeating code is fine because fixing a bug in one copy fixes it everywhere.', false, 'A fix in one copy does not reach the others; that is exactly why DRY matters.'],
        ['With DRY, there is one place to fix bugs and one place to improve.', true, 'The shared code lives in one function instead of several copies.'],
        ['A long function that does five things is a sign of clean code.', false, 'Clean code keeps functions small, with one job each.'],
        ['Clean code changes what the program outputs.', false, 'Refactoring changes how the code reads; the output must stay exactly the same.'],
        ['Clean code is a habit you practise, not a talent you are born with.', true, 'Every drill of cleaning messy code builds the habit.'],
        ['<code>flag = True</code> is a clearer name than <code>is_logged_in = True</code>.', false, '<code>flag</code> says nothing; <code>is_logged_in</code> reads like a question.'],
    ];

    // ── Programs with output (checked by running python3) ────────────────
    const UNITS = [
        ['minutes', 'hours', 'MINUTES_PER_HOUR', 60, [30, 45, 90, 120, 150, 180, 210, 240, 75]],
        ['seconds', 'minutes', 'SECONDS_PER_MINUTE', 60, [30, 90, 120, 150, 180, 240, 300, 45]],
        ['hours', 'days', 'HOURS_PER_DAY', 24, [12, 36, 48, 60, 72, 96, 6]],
        ['days', 'weeks', 'DAYS_PER_WEEK', 7, [14, 21, 28, 35, 42, 49, 56]],
        ['centimetres', 'metres', 'CM_PER_METRE', 100, [250, 150, 75, 325, 50, 400, 125]],
        ['cents', 'dollars', 'CENTS_PER_DOLLAR', 100, [250, 125, 75, 350, 1050, 50, 475]],
        ['months', 'years', 'MONTHS_PER_YEAR', 12, [18, 24, 30, 36, 6, 42, 48]],
        ['grams', 'kilograms', 'GRAMS_PER_KILOGRAM', 1000, [2500, 1500, 750, 250, 3000, 125]],
    ];
    const fmt = x => {
        const s = String(x);
        return /\./.test(s) ? s : s + '.0';   // Python prints a true division as a float
    };
    const outItem = (src, expect, sol, extra = {}) => ({
        q: `What does this program print?${HW.code(src)}`, ans: HW.text(expect, null, { exact: true }), sol, _py: { src, expect }, ...extra,
    });
    const PROGRAMS = [
        rng => {   // named constant conversion
            const [from, to, CONST, per, vals] = rng.pick(UNITS);
            const v = rng.pick(vals);
            const src = `${CONST} = ${per}\n${from} = ${v}\n${to} = ${from} / ${CONST}\nprint(${to})`;
            return outItem(src, fmt(v / per), `${v} ${from} ÷ ${per} = ${fmt(v / per)} ${to}; the named constant makes the division easy to follow.`, { topic: 'units' });
        },
        rng => {   // guard clauses
            const a = rng.pick(NAMES), b = rng.pick(NAMES.filter(n => n !== a));
            const cases = [[`{"name": "${a}", "age": ${rng.int(18, 40)}, "registered": True}`, 'May vote'], [`{"name": "${b}", "age": ${rng.int(8, 17)}, "registered": True}`, 'Too young'], [`{"name": "${b}", "age": ${rng.int(18, 50)}, "registered": False}`, 'Not registered'], [`{"name": "", "age": ${rng.int(18, 50)}, "registered": True}`, 'No name given']];
            const [c1, c2] = rng.sample(cases, 2);
            const src = `def can_vote(person):\n    if not person["name"]:\n        return "No name given"\n    if person["age"] < 18:\n        return "Too young"\n    if not person["registered"]:\n        return "Not registered"\n    return "May vote"\nprint(can_vote(${c1[0]}))\nprint(can_vote(${c2[0]}))`;
            return outItem(src, `${c1[1]}\n${c2[1]}`, 'Each guard clause returns early as soon as one check fails; only a person who passes every check reaches "May vote".', { topic: 'guard' });
        },
        rng => {   // DRY greeting
            const greeting = rng.pick(['Hello', 'Welcome', 'Good morning', 'Hi there', 'Goodbye']);
            const people = rng.sample(NAMES, 3);
            const src = `def greet(name):\n    return "${greeting}, " + name + "!"\nfor person in [${people.map(p => `"${p}"`).join(', ')}]:\n    print(greet(person))`;
            return outItem(src, people.map(p => `${greeting}, ${p}!`).join('\n'), 'One greet() function is called three times in the loop, so the greeting is written only once.', { topic: 'greet' });
        },
        rng => {   // DRY discount
            const pct = rng.pick([10, 20, 25, 50]);
            const factor = (100 - pct) / 100;
            const prices = rng.sample([10, 20, 25, 40, 50, 60, 80, 100, 12, 36], 3);
            const src = `DISCOUNT = ${factor}\ndef apply_discount(price):\n    return price * DISCOUNT\nfor price in [${prices.join(', ')}]:\n    print(f"{apply_discount(price):.2f}")`;
            return outItem(src, prices.map(p => (p * factor).toFixed(2)).join('\n'), `Each price is multiplied by ${factor} (${pct}% off) and printed with two decimals; the constant is the one place to change the sale.`, { topic: 'discount' });
        },
        rng => {   // clean / score / report
            const name = rng.pick(NAMES);
            const messy = `  ${[...name].map((ch, i) => (i % 2 ? ch.toUpperCase() : ch.toLowerCase())).join('')} `;
            const src = `def clean(name):\n    return name.strip().title()\ndef score(name):\n    return len(name) * 10\ndef report(name):\n    tidy = clean(name)\n    print(f"{tidy} scores {score(tidy)}")\nreport("${messy}")`;
            return outItem(src, `${name} scores ${name.length * 10}`, `clean() strips the spaces and fixes the capitals to "${name}", then score() gives ${name.length} letters × 10.`, { topic: 'report' });
        },
        rng => {   // area and perimeter
            const w = rng.int(2, 12), h = rng.int(2, 12);
            const src = `def area(width, height):\n    return width * height\ndef perimeter(width, height):\n    return 2 * (width + height)\nprint(area(${w}, ${h}))\nprint(perimeter(${w}, ${h}))`;
            return outItem(src, `${w * h}\n${2 * (w + h)}`, `Two small functions, one job each: area ${w} × ${h} = ${w * h}; perimeter 2 × (${w} + ${h}) = ${2 * (w + h)}.`, { topic: 'area' });
        },
        rng => {   // booleans that read like English
            const a = rng.bool(), b = rng.bool(), op = rng.pick(['and', 'or']);
            const [x, y, z] = rng.pick([['is_logged_in', 'has_premium', 'can_download'], ['has_ticket', 'is_old_enough', 'can_enter'], ['is_raining', 'has_umbrella', 'stays_dry'], ['has_key', 'is_unlocked', 'can_open']]);
            const r = op === 'and' ? a && b : a || b;
            const src = `${x} = ${a ? 'True' : 'False'}\n${y} = ${b ? 'True' : 'False'}\n${z} = ${x} ${op} ${y}\nprint(${z})`;
            return outItem(src, r ? 'True' : 'False', `${a ? 'True' : 'False'} ${op} ${b ? 'True' : 'False'} is ${r ? 'True' : 'False'}; the question-like names make the last line read like English.`, { topic: 'bool' });
        },
        rng => {   // average with a guard for the empty list
            const n = rng.pick([2, 3, 4]);             // positive numbers; one negative is added, so the list has n + 1 items
            const avg = rng.int(2, 9);
            const pos = [];
            let left = avg * (n + 1);
            for (let i = 0; i < n - 1; i++) { const p = rng.int(1, Math.max(1, left - (n - 1 - i) - 1)); pos.push(p); left -= p; }
            pos.push(left);
            const nums = rng.shuffle([...pos, -rng.int(1, 9)]);
            const total = pos.reduce((s, x) => s + x, 0);
            const src = `def average_of_positives(numbers):\n    """Average of the positive numbers, or 0 for an empty list."""\n    if not numbers:\n        return 0\n    total = 0\n    for number in numbers:\n        if number > 0:\n            total += number\n    return total / len(numbers)\nprint(average_of_positives([${nums.join(', ')}]))\nprint(average_of_positives([]))`;
            return outItem(src, `${fmt(total / nums.length)}\n0`, `Only the positive numbers are added (${pos.join(' + ')} = ${total}), divided by all ${nums.length} items; the guard returns 0 for [].`, { topic: 'average' });
        },
    ];

    HW.register({
        id: 'python/arch-clean-code',
        subject: 'Python', icon: '🧼', title: 'Clean Code',
        page: 'python/arch-clean-code.html',
        color: '#0b7285',
        reminder: 'Write code for humans. Names say what things are or do (snake_case for variables and functions, UPPER_CASE for constants; functions are verbs, variables are nouns). One job per function. Don\'t repeat yourself. Comments explain why, not what.',
        practice: [
            {
                id: 'best-name', name: 'Which name is best?', level: 1,
                directions: 'Choose the clearest name. Remember the naming guide: snake_case for variables and functions, UPPER_CASE for constants.',
                gen(rng) {
                    const isFunc = rng.bool(0.4);
                    const [what, good, bad] = rng.pick(isFunc ? FUNC_NAMES : VAR_NAMES);
                    const constant = /^[A-Z_]+$/.test(good);
                    const q = isFunc
                        ? rng.pick([`A function ${what}. Which name is best?`, `You are writing a function that ${what}. Choose the best name.`])
                        : rng.pick([`A variable stores ${what}. Which name is best?`, `You need a name for ${what}. Choose the clearest one.`]);
                    const reason = isFunc ? `${HW.c(good)} is a verb in snake_case and says exactly what the function does.`
                        : constant ? `It is a constant, so UPPER_CASE ${HW.c(good)} is right; the others are cryptic or in the wrong style.`
                            : `${HW.c(good)} is a noun in snake_case that says what the value is; the others are cryptic or in the wrong style.`;
                    return { q, topic: good, ans: HW.mc(rng, HW.c(good), bad.map(HW.c), { inline: true }), sol: reason };
                },
            },
            {
                id: 'name-style', name: 'Fix the style', level: 1,
                directions: 'Rewrite the name in the style the naming guide recommends (snake_case for variables and functions, UPPER_CASE for constants).',
                gen(rng) {
                    const kind = rng.pick(['variable', 'variable', 'constant', 'function', 'function']);
                    if (kind === 'function') {
                        const [a, b] = rng.pick(VERB_PAIRS);
                        const shown = rng.pick([camel(a, b), pascal(a, b), upper(a, b)]);
                        return { q: `${HW.c(shown)} is a function. Write its name in the recommended style.`, topic: snake(a, b), ans: HW.text(snake(a, b), null, { exact: true, lines: 1 }), sol: 'Functions use snake_case: lowercase words joined by underscores.' };
                    }
                    const [a, b] = rng.pick(NOUN_PAIRS);
                    if (kind === 'constant') {
                        const shown = rng.pick([camel(a, b), pascal(a, b), snake(a, b)]);
                        return { q: `${HW.c(shown)} is a constant that never changes. Write its name in the recommended style.`, topic: snake(a, b), ans: HW.text(upper(a, b), null, { exact: true, lines: 1 }), sol: 'Constants use UPPER_CASE with underscores between the words.' };
                    }
                    const shown = rng.pick([camel(a, b), pascal(a, b), upper(a, b)]);
                    return { q: `${HW.c(shown)} is an ordinary variable (not a constant). Write its name in the recommended style.`, topic: snake(a, b), ans: HW.text(snake(a, b), null, { exact: true, lines: 1 }), sol: 'Variables use snake_case: lowercase words joined by underscores.' };
                },
            },
            {
                id: 'verb-or-noun', name: 'Function or variable?', level: 1,
                directions: 'Functions are verbs, variables are nouns. Is this name better for a function or for a variable?',
                gen(rng) {
                    const isVerb = rng.bool();
                    const w = rng.pick(isVerb ? VERB_NAMES : NOUN_NAMES);
                    return { q: HW.c(w), topic: w, ans: HW.choice2(isVerb ? 'Function' : 'Variable', ['Function', 'Variable']), sol: isVerb ? `${HW.c(w)} starts with the verb "${w.split('_')[0]}", so it names an action: a function.` : `${HW.c(w)} is a noun phrase that names a thing, so it suits a variable.` };
                },
            },
            {
                id: 'boolean-name', name: 'Name the boolean', level: 1,
                directions: 'A boolean should read like a yes/no question (is_…, has_…, can_…). Choose the best name.',
                gen(rng) {
                    const [when, good, bad] = rng.pick(BOOLS);
                    const q = rng.pick([`A variable is <code>True</code> when ${when}. Which name is best?`, `Which name is best for a <code>True</code>/<code>False</code> value that tells whether ${when}?`]);
                    return { q, topic: good, ans: HW.mc(rng, HW.c(good), bad.map(HW.c), { inline: true }), sol: `${HW.c(good)} reads like a question, so <code>if ${good}:</code> reads like English.` };
                },
            },
            {
                id: 'which-rule', name: 'Which rule does it break?', level: 2,
                directions: 'Each snippet works but breaks one clean-code rule. Which one?',
                gen(rng) {
                    const key = rng.pick(RULE_KEYS);
                    const v = rng.pick(WHAT_VARS), n = rng.int(2, 9);
                    let src, sol;
                    if (key === 'names') {
                        const [from, to, CONST, per, vals] = rng.pick(UNITS);
                        src = rng.pick([
                            `d = ${per}\nt = s / d`,
                            `x = ${rng.pick(vals)}\ny = x / ${per}\nprint(y)`,
                            `def f(a, b):\n    return a * b\nprint(f(${rng.int(2, 9)}, ${rng.int(2, 9)}))`,
                            `tmp = ${rng.pick(vals)}\ndata2 = tmp / ${per}\nprint(data2)`,
                        ]);
                        sol = 'Names like these say nothing about what the values mean; a reader has to guess. Descriptive snake_case names would tell the story.';
                    } else if (key === 'job') {
                        const t = rng.pick(THEMES);
                        const [j1, j2] = rng.sample(t.jobs, 2);
                        src = rng.pick([
                            `def ${j1[1]}_and_${j2[1]}(data):\n    # ${j1[0]}\n    ...\n    # ${j2[0]}\n    ...`,
                            `def ${t.name}(items):\n    total = sum(items)\n    print("Total:", total)\n    with open("out.txt", "w") as f:\n        f.write(str(total))`,
                            `def ${t.name}(data):\n    data.sort()\n    print(data)\n    return len(data)`,
                        ]);
                        sol = 'This function does more than one job (you need "and" to describe it), so it should be split into small functions.';
                    } else if (key === 'dry') {
                        const people = rng.sample(NAMES, 3), g = rng.pick(['Hello', 'Welcome', 'Goodbye', 'Hi']);
                        const rooms = rng.sample(['kitchen', 'garage', 'bedroom', 'office', 'hall'], 2);
                        src = rng.pick([
                            people.map(p => `print("${g}, ${p}!")`).join('\n'),
                            rooms.map(r => `${r}_area = ${r}_width * ${r}_height\nprint("${HW.cap(r)}:", ${r}_area)`).join('\n'),
                            people.map(p => `${p.toLowerCase()}_total = ${p.toLowerCase()}_price * TAX_RATE\nprint(${p.toLowerCase()}_total)`).join('\n'),
                        ]);
                        sol = 'The same code is copied several times; one function (or loop) would give one place to fix bugs and improve.';
                    } else if (key === 'why') {
                        src = rng.pick(WHAT_TEMPLATES)(v, n);
                        sol = 'The comment only repeats what the code already says; comments should explain why, or warn about a tricky case.';
                    } else {
                        src = rng.pick([
                            `price = ${rng.int(10, 90)}\ntotal = price * 1.08\nprint(total)`,
                            `radius = ${rng.int(2, 9)}\ncircumference = 2 * 3.14159 * radius`,
                            `total_seconds = ${rng.pick([172800, 259200, 86400, 345600])}\ndays = total_seconds / 86400`,
                            `pay = hours_worked * ${rng.pick([15.5, 12.75, 18.25, 9.5])}`,
                            `if speed > ${rng.pick([50, 70, 80, 100, 120])}:\n    print("Too fast!")`,
                        ]);
                        sol = 'A raw number with no name is a magic number; give it a name like <code>TAX_RATE</code> or <code>SECONDS_PER_DAY</code> so its meaning is clear.';
                    }
                    return { q: HW.code(src), topic: 'rule-' + key, ans: HW.mc(rng, RULES[key], RULE_KEYS.filter(k => k !== key).map(k => RULES[k])), sol };
                },
            },
            {
                id: 'comment-good', name: 'Useful comment?', level: 2,
                directions: 'Is this comment useful (it explains WHY or warns about a tricky case) or useless (it only repeats WHAT the code says)?',
                gen(rng) {
                    const useful = rng.bool();
                    if (useful) {
                        const c = rng.pick(WHY_COMMENTS);
                        return { q: HW.code(c), topic: c, ans: HW.choice2('Useful', ['Useful', 'Useless']), sol: 'It tells the reader something the code cannot: the reason, a rule or a warning.' };
                    }
                    const src = rng.pick(WHAT_TEMPLATES)(rng.pick(WHAT_VARS), rng.int(2, 12));
                    return { q: HW.code(src), topic: src, ans: HW.choice2('Useless', ['Useful', 'Useless']), sol: 'It just restates the code in words; the code already says that.' };
                },
            },
            {
                id: 'output', name: 'What does the clean version print?', level: 2,
                directions: 'Read the program carefully and write exactly what it prints.',
                gen(rng) { return rng.pick(PROGRAMS)(rng); },
            },
            {
                id: 'split-function', name: 'One function, one job', level: 2,
                directions: 'One function does several jobs. Which set of functions should replace it?',
                gen(rng) {
                    const t = rng.pick(THEMES);
                    const jobs = rng.sample(t.jobs, rng.pick([2, 3]));
                    const sorted = t.jobs.filter(j => jobs.includes(j));
                    const desc = sorted.map(j => j[0]).join(' and ');
                    const fn = j => `${j[1]}()`;
                    const good = sorted.map(fn).join(', ');
                    const giant = `${t.name}_everything()`;
                    const andSplit = sorted.length === 2 ? `${sorted[0][1]}_and_${sorted[1][1]}()` : `${sorted[0][1]}_and_${sorted[1][1]}(), ${fn(sorted[2])}`;
                    const camelSet = sorted.map(j => camel(...j[1].split(/_(.+)/).filter(Boolean)) + '()').join(', ');
                    return {
                        q: `The function ${HW.c(t.name + '()')} ${desc}. Following "one function, one job", which set of functions should replace it?`,
                        topic: 'theme-' + t.name,
                        ans: HW.mc(rng, HW.c(good), [HW.c(giant), HW.c(andSplit), HW.c(camelSet)]),
                        sol: `${sorted.length} jobs → ${sorted.length} small functions, each a verb in snake_case; a name with "and" still does two jobs.`,
                    };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.4)) {
                        const kind = rng.pick(['constant', 'variable', 'function']);
                        const [a, b] = rng.pick(kind === 'function' ? VERB_PAIRS : NOUN_PAIRS);
                        const styles = { snake: snake(a, b), upper: upper(a, b), camel: camel(a, b), pascal: pascal(a, b) };
                        const style = rng.pick(Object.keys(styles));
                        const right = kind === 'constant' ? style === 'upper' : style === 'snake';
                        return {
                            q: `${HW.c(styles[style])} follows the naming guide for a ${kind}.`, topic: styles[style],
                            ans: HW.tf(right),
                            sol: kind === 'constant' ? `Constants are UPPER_CASE, like ${HW.c(styles.upper)}.` : `${HW.cap(kind)}s are snake_case, like ${HW.c(styles.snake)}.`,
                        };
                    }
                    const [s, t, why] = rng.pick(FACTS);
                    return { q: s, topic: s, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'rename', name: 'Rename for clarity', level: 3,
                directions: 'This code works but is unreadable. Rewrite it with clear names (a named constant and descriptive variables). The output must stay the same.',
                gen(rng) {
                    const [from, to, CONST, per, vals] = rng.pick(UNITS);
                    const v = rng.pick(vals);
                    const [a, b, c] = rng.pick([['a', 'b', 'c'], ['x', 'y', 'z'], ['n', 'd', 'r'], ['tmp', 'data', 'out']]);
                    return {
                        q: `It converts ${v} ${from} to ${to}.${HW.code(`${a} = ${v}\n${b} = ${per}\n${c} = ${a} / ${b}\nprint(${c})`)}`,
                        topic: CONST,
                        ans: HW.open(HW.code(`${from} = ${v}\n${CONST} = ${per}\n${to} = ${from} / ${CONST}\nprint(${to})`), [`A constant in UPPER_CASE such as ${HW.c(CONST)}`, `Variables are nouns in snake_case (${from}, ${to})`, `Still prints ${fmt(v / per)}`], { lines: 4, grid: true }),
                    };
                },
            },
            {
                id: 'refactor-dry', name: 'Apply DRY', level: 3,
                directions: 'The same code is repeated. Rewrite it with one function (and a loop if that helps) so nothing is repeated. The output must stay the same.',
                gen(rng) {
                    const kind = rng.pick(['greet', 'discount', 'area']);
                    if (kind === 'greet') {
                        const people = rng.sample(NAMES, 3), g = rng.pick(['Hello', 'Welcome', 'Good morning', 'Goodbye', 'Hi']);
                        return {
                            q: HW.code(people.map(p => `print("${g}, ${p}!")`).join('\n')), topic: 'dry-greet',
                            ans: HW.open(HW.code(`def greet(name):\n    return "${g}, " + name + "!"\nfor person in [${people.map(p => `"${p}"`).join(', ')}]:\n    print(greet(person))`), ['The greeting text appears only once', 'A function with a verb name, e.g. greet(name)', 'Prints the same three lines'], { lines: 5, grid: true }),
                        };
                    }
                    if (kind === 'discount') {
                        const pct = rng.pick([10, 20, 25, 50]), f = (100 - pct) / 100;
                        const prices = rng.sample([10, 20, 25, 40, 50, 60, 80, 100], 3);
                        return {
                            q: `All three lines apply the same ${pct}% discount.${HW.code(prices.map(p => `print(${p} * ${f})`).join('\n'))}`, topic: 'dry-discount',
                            ans: HW.open(HW.code(`DISCOUNT = ${f}\ndef apply_discount(price):\n    return price * DISCOUNT\nfor price in [${prices.join(', ')}]:\n    print(apply_discount(price))`), [`A named constant such as ${HW.c('DISCOUNT')}`, 'One function that applies it', 'Changing the sale later means changing one line'], { lines: 5, grid: true }),
                        };
                    }
                    const rooms = rng.sample(['kitchen', 'garage', 'bedroom', 'office', 'hall', 'attic'], 2);
                    const dims = rooms.map(() => [rng.int(2, 9), rng.int(2, 9)]);
                    return {
                        q: HW.code(rooms.map((r, i) => `${r}_area = ${dims[i][0]} * ${dims[i][1]}\nprint("${HW.cap(r)}:", ${r}_area)`).join('\n')), topic: 'dry-area',
                        ans: HW.open(HW.code(`def area(width, height):\n    return width * height\n${rooms.map((r, i) => `print("${HW.cap(r)}:", area(${dims[i][0]}, ${dims[i][1]}))`).join('\n')}`), ['The multiplication is written once, in a function', 'Each room just calls the function', 'Prints the same lines'], { lines: 5, grid: true }),
                    };
                },
            },
            {
                id: 'magic', name: 'Kill the magic numbers', level: 3,
                directions: 'Rewrite the line with named constants and variables so a stranger understands it instantly. Print the same value.',
                gen(rng) {
                    const r = rng.int(2, 9), p = rng.pick([20, 45, 60, 80, 120]), h = rng.int(10, 40), d = rng.int(2, 9);
                    const [line, model, names] = rng.pick([
                        [`print(2 * 3.14159 * ${r})`, `PI = 3.14159\nradius = ${r}\ncircumference = 2 * PI * radius\nprint(circumference)`, 'PI, radius, circumference'],
                        [`print(3.14159 * ${r} * ${r})`, `PI = 3.14159\nradius = ${r}\narea = PI * radius * radius\nprint(area)`, 'PI, radius, area'],
                        [`print(${p} * 1.08)`, `TAX_RATE = 1.08\nprice = ${p}\ntotal = price * TAX_RATE\nprint(total)`, 'TAX_RATE, price, total'],
                        [`print(${d} * 86400)`, `SECONDS_PER_DAY = 86400\ndays = ${d}\nseconds = days * SECONDS_PER_DAY\nprint(seconds)`, 'SECONDS_PER_DAY, days, seconds'],
                        [`print(${h} * 15.5)`, `HOURLY_RATE = 15.5\nhours_worked = ${h}\npay = hours_worked * HOURLY_RATE\nprint(pay)`, 'HOURLY_RATE, hours_worked, pay'],
                        [`print(${p} * 0.8)`, `DISCOUNT = 0.8\nprice = ${p}\nsale_price = price * DISCOUNT\nprint(sale_price)`, 'DISCOUNT, price, sale_price'],
                        [`print(${d} * 7 * 24)`, `DAYS_PER_WEEK = 7\nHOURS_PER_DAY = 24\nweeks = ${d}\nhours = weeks * DAYS_PER_WEEK * HOURS_PER_DAY\nprint(hours)`, 'DAYS_PER_WEEK, HOURS_PER_DAY, weeks, hours'],
                    ]);
                    return {
                        q: `This line is a mystery: ${HW.c(line)}`, topic: 'magic-' + line.replace(/\d/g, ''),
                        ans: HW.open(HW.code(model), [`Constants in UPPER_CASE (for example ${names.split(', ')[0]})`, 'Descriptive snake_case variables', 'Prints the same value as before'], { lines: 5, grid: true }),
                    };
                },
            },
        ],
        assignment: [['best-name', 5], ['name-style', 4], ['verb-or-noun', 3], ['boolean-name', 3], ['which-rule', 7], ['comment-good', 4], ['output', 6], ['split-function', 4], ['tf', 4], ['rename', 4], ['refactor-dry', 3], ['magic', 3]],
    });
})();
