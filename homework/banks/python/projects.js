/* Homework: Capstone Projects — python/projects.html
   Everything together: choosing the right tool, FizzBuzz, tracing small game programs (guessing game, quiz,
   rock-paper-scissors, password checker, dice duel), spotting bugs, completing code, planning and writing programs. */
(function () {
    'use strict';

    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo'];
    const typed = v => `<b>${v}</b>`;
    const fizz = n => (n % 15 === 0 ? 'FizzBuzz' : n % 3 === 0 ? 'Fizz' : n % 5 === 0 ? 'Buzz' : String(n));
    const FIZZ_SRC = 'for n in range(1, 21):\n    if n % 3 == 0 and n % 5 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)';
    const RPS = ['rock', 'paper', 'scissors'];
    const beats = (a, b) => (a === 'rock' && b === 'scissors') || (a === 'paper' && b === 'rock') || (a === 'scissors' && b === 'paper');

    const TOOLS = [
        ['keep asking until the player guesses right', 'a while loop', 'a while loop repeats as long as the guess is wrong'],
        ['let the computer pick a secret number', 'random.randint()', 'random.randint(1, 20) picks a random whole number'],
        ['turn the typed guess into a number', 'int()', 'input() gives text; int() makes it a number you can compare'],
        ['say "too high", "too low" or "correct"', 'if / elif / else', 'three cases need an if chain'],
        ['ask the player a question', 'input()', 'input() shows a prompt and waits for the answer'],
        ['keep a running score', 'a variable with += 1', 'score += 1 adds one each time'],
        ['store several quiz questions', 'a list', 'a list keeps many items in order'],
        ['match each country to its capital', 'a dictionary', 'a dictionary maps keys to values'],
        ['reuse the same check in several places', 'a function', 'write it once with def and call it anywhere'],
        ['print the numbers 1 to 20', 'for n in range(1, 21)', 'range(1, 21) counts 1 through 20'],
        ['find out whether a number divides by 3', 'n % 3 == 0', '% gives the remainder; 0 means it divides evenly'],
        ['count how many characters a password has', 'len()', 'len(password) counts the characters'],
        ['stop a loop early when the player wins', 'break', 'break jumps out of the loop at once'],
        ['pick rock, paper or scissors for the computer', 'random.choice()', 'random.choice(list) picks one item from a list'],
        ['show the balance with two decimals', 'an f-string with :.2f', '{balance:.2f} formats money'],
        ['make the typed answer lowercase before comparing', '.lower()', '"Blue".lower() is "blue", so the comparison works'],
        ['add a new task to the to-do list', '.append()', 'list.append(task) adds it at the end'],
        ['show every task with its number', 'enumerate()', 'for i, task in enumerate(todo, start=1) numbers the items'],
        ['remove task number 2 from the list', '.pop(1)', 'task 2 is at index 1; pop removes and returns it'],
        ['refuse a withdrawal when there is not enough money', 'an if comparing amount and balance', 'if amount > balance: print a warning'],
        ['give the player 3 tries', 'a while loop with a tries counter', 'while tries > 0 with tries -= 1 each wrong guess'],
        ['build a message with the player\'s name and score in it', 'an f-string', 'f"{name}: {score}" drops the values into the text'],
        ['check whether the typed task number is valid', '1 <= number <= len(todo)', 'the number must be between 1 and the list length'],
        ['tell the program to use random numbers', 'import random', 'import random comes first, at the top'],
    ];

    const TF = [
        ['A while True loop needs a break somewhere, or it never ends.', true, 'break is the only way out of while True.'],
        ['input() gives back a string even when the user types a number.', true, 'Convert with int() before comparing to a number.'],
        ['random.randint(1, 20) can give 20.', true, 'Both ends are included.'],
        ['In FizzBuzz you must check "divides by both 3 and 5" first.', true, 'Otherwise 15 prints Fizz and never reaches the FizzBuzz branch.'],
        ['score += 1 and score = score + 1 do the same thing.', true, '+= is the shortcut.'],
        ['A dictionary is a good way to store prices by item name.', true, 'prices["apple"] looks up the price by name.'],
        ['A function can only be called once.', false, 'Call it as many times as you like.'],
        ['if guess = secret: is correct Python.', false, 'Comparison needs ==; a single = is a SyntaxError here.'],
        ['.lower() on the player\'s answer lets "Blue" and "blue" both count.', true, 'Both become "blue".'],
        ['A list can grow while the program runs, with .append().', true, 'That is how a to-do list app stores tasks.'],
        ['for n in range(1, 21) visits the number 21.', false, 'range stops before 21.'],
        ['random.choice(["rock", "paper", "scissors"]) picks one of the three.', true, 'choice picks a random item from a list.'],
        ['len(password) >= 8 is True for an 8-character password.', true, '>= includes 8.'],
        ['Breaking a big program into small functions makes it easier to fix.', true, 'Each function does one job.'],
        ['A program that uses input() can be tested by typing different answers.', true, 'Try several answers to check every branch.'],
        ['while tries > 0: with tries -= 1 inside gives the player a limited number of tries.', true, 'The loop ends when tries reaches 0.'],
        ['You need a different variable for every quiz question\'s score.', false, 'One score variable that grows with += 1 is enough.'],
        ['elif branches are checked only if the branches above were false.', true, 'The first true branch wins.'],
        ['f"Score: {score}/5" prints the score inside the text.', true, 'Braces drop the value into the f-string.'],
        ['A tie in rock-paper-scissors happens when both choose the same move.', true, 'you == computer means a tie.'],
        ['print(f"{balance:.2f}") shows 100.0 as 100.00.', true, ':.2f always shows two decimals.'],
        ['import random must come before you use random.randint().', true, 'The module has to be imported first.'],
        ['A to-do list app can remove a task with .pop(number - 1).', true, 'Task 1 is at index 0.'],
        ['Making a working project better by adding features is how real programmers learn.', true, 'Add questions, rounds or rules once it works.'],
        ['int(input("Guess: ")) crashes if the player types hello.', true, 'int("hello") is a ValueError.'],
        ['A quiz with a3 == "42" works even if the player types 42 with a space after it.', false, '"42 " is not equal to "42"; use .strip() to be safe.'],
        ['One if / elif / else chain can print two messages for the same number.', false, 'Only one branch runs.'],
        ['You can store the computer\'s move in a variable and compare it later.', true, 'computer = random.choice(moves) then if you == computer.'],
        ['A countdown needs a loop variable that gets smaller each round.', true, 'Otherwise the while loop never ends.'],
        ['Comments are a good way to leave TODO notes in a project.', true, '# TODO: add a third question.'],
    ];

    HW.register({
        id: 'python/projects',
        subject: 'Python', icon: '🏆', title: 'Capstone Projects',
        page: 'python/projects.html',
        color: '#d9480f',
        note: 'These questions mix everything from the course. When a program uses random, the question tells you what the computer picked.',
        reminder: 'Plan first: what goes in (input), what is remembered (variables, lists, dictionaries), what is repeated (loops), what is decided (if / elif / else), and what comes out (print). Test every branch.',
        practice: [
            {
                id: 'which-tool', name: 'Pick the right tool', level: 1,
                directions: 'Which Python tool do you need?',
                gen(rng) {
                    const [job, right, why] = rng.pick(TOOLS);
                    const others = rng.sample(TOOLS.filter(t => t[1] !== right), 3);
                    if (rng.bool()) return { q: `To ${job}, you need:`, topic: 'tool:' + right, ans: HW.mc(rng, HW.c(right), others.map(t => HW.c(t[1])), { exact: true }), sol: `${HW.c(right)}: ${why}.` };
                    return { q: `In a project, what would you use ${HW.c(right)} for?`, topic: 'tool:' + right, ans: HW.mc(rng, `To ${job}`, others.map(t => `To ${t[0]}`)), sol: `${HW.cap(why)}.` };
                },
            },
            {
                id: 'fizzbuzz', name: 'FizzBuzz', level: 1,
                directions: 'This is FizzBuzz. Answer the question about it.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    const why = n => { const out = fizz(n); return out === 'FizzBuzz' ? `${n} divides by both 3 and 5, so the first branch runs` : out === 'Fizz' ? `${n} divides by 3 but not 5` : out === 'Buzz' ? `${n} divides by 5 but not 3` : `${n} divides by neither 3 nor 5, so the number itself is printed`; };
                    if (t === 0) {
                        const n = rng.int(1, 20), out = fizz(n);
                        return { q: `${HW.code(FIZZ_SRC)}What is printed for ${HW.c(`n = ${n}`)}?`, topic: 'fb:' + n, py: FIZZ_SRC.replace('range(1, 21)', `[${n}]`), expect: out, ans: HW.text(out, [out], { exact: true }), sol: HW.cap(why(n)) + '.' };
                    }
                    if (t === 1) {
                        const a = rng.int(1, 19), b = a + 1, out = `${fizz(a)}\n${fizz(b)}`;
                        return { q: `${HW.code(FIZZ_SRC)}What two lines are printed for ${HW.c(`n = ${a}`)} and ${HW.c(`n = ${b}`)}?`, topic: 'fb:' + a, py: FIZZ_SRC.replace('range(1, 21)', `[${a}, ${b}]`), expect: out, ans: HW.text(out, [out], { exact: true }), sol: `${HW.cap(why(a))}; ${why(b)}.` };
                    }
                    const N = rng.pick([10, 12, 15, 20, 25, 30]);
                    const src = FIZZ_SRC.replace('21', String(N + 1));
                    const lines = [];
                    for (let n = 1; n <= N; n++) lines.push(fizz(n));
                    const k = rng.pick(['Fizz', 'Buzz', 'FizzBuzz']);
                    const hits = []; for (let n = 1; n <= N; n++) if (fizz(n) === k) hits.push(n);
                    return { q: `${HW.code(src)}How many times does the program print ${HW.c(k)}?`, topic: 'fb:count' + k + N, py: src, expect: lines.join('\n'), ans: HW.text(String(hits.length), [String(hits.length), `${hits.length} times`]), sol: hits.length ? `${k} is printed for ${hits.join(', ')}.` : `No number from 1 to ${N} prints ${k}.` };
                },
            },
            {
                id: 'line-roles', name: 'What does each line do?', level: 1,
                directions: 'Read the program and pick the line that does the job.',
                gen(rng) {
                    const v = rng.pick(['guess', 'answer', 'number', 'pick']), secret = rng.int(1, 20), sc = rng.pick(['score', 'points']);
                    const progs = [
                        [[`secret = ${secret}`, 'remembers the secret number'], [`${v} = int(input("Guess: "))`, 'asks the player and converts the answer to a number'], [`if ${v} == secret:`, 'decides whether the guess is right'], ['    print("Correct!")', 'tells the player they won']],
                        [[`${sc} = 0`, 'starts the score at zero'], ['for q in range(5):', 'repeats five rounds'], [`    ${v} = input("Answer: ")`, 'asks the player a question'], [`    if ${v} == "42":`, 'checks whether the answer is right'], [`        ${sc} += 1`, 'adds one point']],
                        [['todo = []', 'makes an empty list for the tasks'], ['task = input("New task: ")', 'asks for a task'], ['todo.append(task)', 'adds the task to the list'], ['print(len(todo))', 'shows how many tasks there are']],
                        [['import random', 'lets the program use random numbers'], ['moves = ["rock", "paper", "scissors"]', 'stores the three possible moves'], ['computer = random.choice(moves)', 'lets the computer pick a move'], ['print(f"Computer chose: {computer}")', 'shows the computer\'s move']],
                    ];
                    const prog = rng.pick(progs);
                    const [line, role] = rng.pick(prog);
                    const others = prog.filter(p => p[0] !== line);
                    return { q: `${HW.code(prog.map(p => p[0]).join('\n'))}Which line ${role}?`, topic: 'role:' + role, ans: HW.mc(rng, HW.c(line.trim()), others.map(p => HW.c(p[0].trim())), { exact: true }), sol: `${HW.c(line.trim())} ${role}.` };
                },
            },
            {
                id: 'true-false', name: 'True or false', level: 1,
                directions: 'True or false?',
                gen: HW.fromBank(TF, ([s, t, why]) => ({ q: s, topic: 'tf:' + s.slice(0, 30), ans: HW.tf(t), sol: why })),
            },
            {
                id: 'trace-game', name: 'Trace the game', level: 2,
                directions: 'Trace the program with the values given. Write exactly what it prints.',
                gen(rng) {
                    const t = rng.int(0, 4);
                    let src, out, sol, stdin = [], intro = '';
                    if (t === 0) { const secret = rng.int(1, 20); const g1 = rng.pick([1, 20].concat(rng.int(1, 20)).filter(x => x !== secret)); src = `secret = ${secret}\nguess = int(input("Your guess: "))\nif guess == secret:\n    print("Correct!")\nelif guess < secret:\n    print("Too low!")\nelse:\n    print("Too high!")`; intro = `The player types ${typed(g1)}. `; stdin = [String(g1)]; out = g1 === secret ? 'Correct!' : g1 < secret ? 'Too low!' : 'Too high!'; sol = `${g1} ${g1 < secret ? '<' : '>'} ${secret}, so the ${g1 < secret ? 'elif' : 'else'} branch runs.`; }
                    else if (t === 1) { const a1 = rng.pick(['blue', 'Blue', 'green']), a2 = rng.pick(['8', '6', '8']); const s = (a1.toLowerCase() === 'blue' ? 1 : 0) + (a2 === '8' ? 1 : 0); src = `score = 0\na1 = input("Sky color? ")\nif a1.lower() == "blue":\n    score += 1\na2 = input("Spider legs? ")\nif a2 == "8":\n    score += 1\nprint(f"Score: {score}/2")`; intro = `The player types ${typed(a1)} and then ${typed(a2)}. `; stdin = [a1, a2]; out = `Score: ${s}/2`; sol = `${a1.toLowerCase() === 'blue' ? `"${a1}".lower() is "blue": +1` : `"${a1}" is not blue: no point`}; ${a2 === '8' ? '"8" matches: +1' : `"${a2}" is wrong: no point`}.`; }
                    else if (t === 2) { const you = rng.pick(RPS), pc = rng.pick(RPS); src = `you = "${you}"\ncomputer = "${pc}"\nif you == computer:\n    print("Tie!")\nelif (you == "rock" and computer == "scissors") or \\\n     (you == "paper" and computer == "rock") or \\\n     (you == "scissors" and computer == "paper"):\n    print("You win!")\nelse:\n    print("Computer wins!")`; intro = 'The computer picked ' + HW.c(pc) + '. '; out = you === pc ? 'Tie!' : beats(you, pc) ? 'You win!' : 'Computer wins!'; sol = you === pc ? 'Both moves are the same, so it is a tie.' : beats(you, pc) ? `${you} beats ${pc}, so one of the winning pairs is true.` : `${pc} beats ${you}, so no winning pair matches and else runs.`; }
                    else if (t === 3) { const pw = rng.pick(['dragon123', 'cat7', 'sunshine', 'owl', 'blue2024', 'pizza', 'rocket99']); src = `def check(password):\n    if len(password) >= 8:\n        return "Strong"\n    else:\n        return "Too short"\npw = input("Choose a password: ")\nprint(check(pw))\nprint(len(pw))`; intro = `The user types ${typed(pw)}. `; stdin = [pw]; out = `${pw.length >= 8 ? 'Strong' : 'Too short'}\n${pw.length}`; sol = `"${pw}" has ${pw.length} characters, so len >= 8 is ${pw.length >= 8 ? 'True' : 'False'}.`; }
                    else { const r1 = rng.int(2, 12), r2 = rng.int(2, 12), r3 = rng.int(2, 12), r4 = rng.int(2, 12); const you = r1 + r3, pc = r2 + r4; src = `you = 0\ncomputer = 0\nfor my_roll, pc_roll in [(${r1}, ${r2}), (${r3}, ${r4})]:\n    you += my_roll\n    computer += pc_roll\nprint(f"Final: you {you} - computer {computer}")\nif you > computer:\n    print("You win!")\nelif computer > you:\n    print("Computer wins!")\nelse:\n    print("A tie!")`; intro = 'The dice rolls are already filled in. '; out = `Final: you ${you} - computer ${pc}\n${you > pc ? 'You win!' : pc > you ? 'Computer wins!' : 'A tie!'}`; sol = `you = ${r1} + ${r3} = ${you}; computer = ${r2} + ${r4} = ${pc}.`; }
                    return { q: `${intro}${HW.code(src)}`, py: src, stdin, expect: out, topic: `tg:${t}:${out}`, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'spot-bug', name: 'Spot the bug', level: 2,
                directions: 'Each program has one bug. What is it?',
                gen(rng) {
                    const t = rng.int(0, 5);
                    const secret = rng.int(1, 20), name = rng.pick(NAMES), ok = rng.pick(['Correct!', 'You got it!', 'Yes!']), g = rng.pick(['guess', 'number', 'pick']);
                    let src, right, wrong, sol, fails = true, expect;
                    if (t === 0) { src = `secret = ${secret}\n${g} = int(input("Guess: "))\nif ${g} = secret:\n    print("${ok}")`; right = '= should be == in the if line'; wrong = ['int() should be removed', 'The colon is in the wrong place', 'secret must be a string']; sol = 'A single = stores; comparing needs ==.'; }
                    else if (t === 1) { src = `secret = ${secret}\n${g} = input("Guess: ")\nif ${g} == secret:\n    print("${ok}")\nelse:\n    print("Nope")`; right = `${g} is text; it needs int() to ever equal secret`; wrong = ['== should be =', 'else needs a condition', 'print needs quotes']; sol = `input() gives "${secret}" (a string), which is never equal to the number ${secret}.`; fails = false; expect = 'Nope'; }
                    else if (t === 2) { const a = rng.int(2, 9), b = rng.int(2, 9); src = `score = 0\nanswer = input("${a} x ${b}? ")\nif answer == "${a * b}":\n    score + 1\nprint(score)`; right = 'score + 1 does not change score; it needs score += 1'; wrong = [`"${a * b}" should be ${a * b}`, 'The if needs an else', 'print(score) must be indented']; sol = 'score + 1 works out a value and throws it away; += stores it back.'; fails = false; expect = '0'; }
                    else if (t === 3) { src = `for n in range(1, 21):\n    if n % 3 == 0:\n        print("Fizz")\n    elif n % 3 == 0 and n % 5 == 0:\n        print("FizzBuzz")\n    elif n % 5 == 0:\n        print("Buzz")\n    else:\n        print(n)`; right = 'The "both" check must come first, or 15 prints Fizz instead of FizzBuzz'; wrong = ['range(1, 21) should be range(1, 20)', 'The else is not needed', '% should be //']; sol = 'elif branches run only when the earlier ones were false, so FizzBuzz can never be reached.'; fails = false; expect = Array.from({ length: 20 }, (_, i) => (i + 1) % 3 === 0 ? 'Fizz' : (i + 1) % 5 === 0 ? 'Buzz' : String(i + 1)).join('\n'); }
                    else if (t === 4) { const c = rng.int(3, 9); src = `count = ${c}\nwhile count > 0:\n    print(count)\nprint("Blast off!")`; right = 'count never changes, so the loop runs forever'; wrong = ['while needs parentheses', 'print("Blast off!") must be indented', 'count should start at 0']; sol = 'Nothing inside the loop makes count smaller; add count -= 1.'; fails = false; expect = null; }
                    else { const lim = rng.pick([6, 8, 10]); src = `def check(password):\n    if len(password) >= ${lim}:\n        return "Strong"\n    else:\n        return "Too short"\npw = input("Password: ")\nprint(check())`; right = 'check() is called without the password'; wrong = ['return should be print', 'The function must be called before def', 'len needs two values']; sol = 'check has one parameter, so the call needs one value: check(pw).'; }
                    void name;
                    const it = { q: HW.code(src), topic: 'bug:' + t, ans: HW.mc(rng, right, wrong), sol };
                    if (fails) it.pyFails = src;
                    else if (expect !== null) { it.py = src; it.expect = expect; it.stdin = [String(secret), 'wrong']; }
                    return it;
                },
            },
            {
                id: 'fill-blank', name: 'Finish the code', level: 2,
                directions: 'Write what belongs in the blank so the program works.',
                gen(rng) {
                    const t = rng.int(0, 6);
                    const secret = rng.int(1, 20), n = rng.int(2, 9), top = rng.pick([10, 20, 50, 100]);
                    const codeB = src => '<pre class="hw-code">' + src.split('___').map(HW.esc).join(HW.blank) + '</pre>';
                    if (t === 0) return { q: `${codeB(`secret = ${secret}\nwhile True:\n    guess = int(input("Guess: "))\n    if guess == secret:\n        print("Correct!")\n        ___\n    else:\n        print("Try again")`)}The loop should end after a correct guess.`, topic: 'fb:break', py: `secret = ${secret}\nwhile True:\n    guess = int(input("Guess: "))\n    if guess == secret:\n        print("Correct!")\n        break\n    else:\n        print("Try again")`, stdin: ['0', String(secret)], expect: 'Try again\nCorrect!', ans: HW.text('break'), sol: 'break jumps out of the while True loop.' };
                    if (t === 1) return { q: `${codeB(`import random\nsecret = random.___(1, ${top})\nprint("I picked a number from 1 to ${top}")`)}`, topic: 'fb:randint', ans: HW.text('randint'), sol: `random.randint(1, ${top}) picks a whole number from 1 to ${top}.` };
                    if (t === 6) return { q: `${codeB(`todo = ["milk", "homework", "walk the dog"]\n___ i, task in enumerate(todo, start=1):\n    print(f"{i}. {task}")`)}The tasks should be printed as a numbered list.`, topic: 'fb:for', py: `todo = ["milk", "homework", "walk the dog"]\nfor i, task in enumerate(todo, start=1):\n    print(f"{i}. {task}")`, expect: '1. milk\n2. homework\n3. walk the dog', ans: HW.text('for'), sol: 'A for loop visits every task; enumerate adds the number.' };
                    if (t === 2) return { q: `${codeB(`score = 0\nanswer = input("What is ${n} x 7? ")\nif answer == "${n * 7}":\n    score ___ 1\nprint(score)`)}A correct answer should add one point.`, topic: 'fb:+=', py: `score = 0\nanswer = input()\nif answer == "${n * 7}":\n    score += 1\nprint(score)`, stdin: [String(n * 7)], expect: '1', ans: HW.text('+=', ['+=', '+ ='], { exact: true }), sol: 'score += 1 adds one and stores it back.' };
                    if (t === 3) return { q: `${codeB(`for n in range(1, 21):\n    if n % 3 == 0 ___ n % 5 == 0:\n        print("FizzBuzz")\n    elif n % 3 == 0:\n        print("Fizz")`)}FizzBuzz should print only when n divides by <b>both</b> 3 and 5.`, topic: 'fb:and', ans: HW.text('and'), sol: 'and is True only when both conditions are true.' };
                    if (t === 4) return { q: `${codeB(`guess = ___(input("Your guess: "))\nif guess < 10:\n    print("Small")`)}The guess must be compared with the number 10.`, topic: 'fb:int', py: `guess = int(input())\nif guess < 10:\n    print("Small")`, stdin: ['3'], expect: 'Small', ans: HW.text('int'), sol: 'int() turns the typed text into a number so < 10 works.' };
                    const moves = rng.sample(['rock', 'paper', 'scissors', 'lizard', 'spock'], 3); return { q: `${codeB(`moves = [${moves.map(m => `"${m}"`).join(', ')}]\ncomputer = random.___(moves)\nprint(computer)`)}The computer should pick one of the three moves.`, topic: 'fb:choice', ans: HW.text('choice'), sol: 'random.choice(list) picks one item from the list.' };
                },
            },
            {
                id: 'output-count', name: 'Count the output', level: 2,
                directions: 'How many lines does the program print? Write the number.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let src, n, sol, expect;
                    if (t === 0) { const lim = rng.int(10, 30), k = rng.pick([3, 4, 5]); const hits = []; for (let i = 1; i <= lim; i++) if (i % k === 0) hits.push(i); src = `for n in range(1, ${lim + 1}):\n    if n % ${k} == 0:\n        print(n)`; n = hits.length; sol = `The multiples of ${k} from 1 to ${lim}: ${hits.join(', ')}.`; expect = hits.join('\n'); }
                    else if (t === 1) { const tries = rng.int(2, 5); src = `tries = ${tries}\nwhile tries > 0:\n    print("Guess!")\n    tries -= 1\nprint("Game over")`; n = tries + 1; sol = `"Guess!" prints ${tries} times, then "Game over" once.`; expect = Array(tries).fill('Guess!').concat('Game over').join('\n'); }
                    else { const r = rng.int(2, 4), q = rng.int(2, 4); src = `for round in range(${r}):\n    for question in range(${q}):\n        print("Question")\n    print("Round done")`; n = r * q + r; sol = `${q} questions per round × ${r} rounds = ${r * q}, plus ${r} "Round done" lines.`; expect = Array(r).fill(Array(q).fill('Question').concat('Round done').join('\n')).join('\n'); }
                    return { q: HW.code(src), py: src, expect, topic: 'oc:' + t + n, ans: HW.text(String(n), [String(n), `${n} lines`]), sol };
                },
            },
            {
                id: 'plan', name: 'Plan the program', level: 3,
                directions: 'Plan before you code: write the steps of the program in order, one per line, in plain words (not code).',
                gen(rng) {
                    const t = rng.int(0, 4);
                    const PLANS = [
                        ['a number guessing game', '1. Pick a secret number with random. 2. Loop: ask for a guess and turn it into a number. 3. If the guess is right, print Correct and stop. 4. Otherwise say too high or too low. ', ['Mentions picking a secret number', 'A loop that repeats until correct', 'Compares the guess and gives a hint', 'Stops when the guess is right']],
                        ['a three-question quiz with a score', '1. Start score at 0. 2. Ask question 1 with input. 3. If the answer is right, add 1 to score. 4. Repeat for questions 2 and 3. 5. Print the final score.', ['score starts at 0', 'Each question asked with input', 'Right answers add to the score', 'Prints the score at the end']],
                        ['a rock-paper-scissors game', '1. Put the three moves in a list. 2. Computer picks one at random. 3. Ask the player for a move and make it lowercase. 4. If both are the same, tie. 5. Check the winning pairs; otherwise the computer wins. 6. Print the result.', ['Computer picks randomly from a list', 'Player types a move', 'Checks tie first', 'Decides the winner with if / elif / else']],
                        ['a password strength checker', '1. Ask the user for a password. 2. Count its characters with len. 3. If it has 8 or more, print Strong. 4. Otherwise print Too short.', ['Asks with input', 'Uses len()', 'Compares with 8', 'Prints one of two messages']],
                        ['a times-table trainer with 5 random questions', '1. Start score at 0. 2. Loop 5 times. 3. Pick two random numbers and ask for their product. 4. If the answer matches, add 1 to the score. 5. After the loop print the score out of 5.', ['A loop of 5 rounds', 'Random numbers each round', 'Compares the typed answer with a × b', 'Prints the score after the loop']],
                        ['a to-do list with a menu', '1. Start with an empty list. 2. Loop: show the menu and read a choice. 3. Choice 1: append a task. 4. Choice 2: print the tasks numbered. 5. Choice 3: remove a task by number. 6. Choice 4: break out of the loop.', ['An empty list to start', 'A loop that shows the menu', 'Add with append, show with a loop, remove with pop', 'A way to quit']],
                    ];
                    const TWISTS = [
                        ['it should also count how many turns the player took', 'Add a counter that goes up by 1 every round and is printed at the end'],
                        ['it should also print a goodbye message at the very end', 'A final print after everything else'],
                        ['the player should get only 3 tries', 'A tries counter that goes down; the game ends when it reaches 0'],
                        ['it should keep a score and print it at the end', 'A score variable starting at 0, increased when the player does well, printed last'],
                        ['it should ask for the player\'s name first and use it in the messages', 'input() for the name at the start; the name is used in the f-strings'],
                    ];
                    const [what, plan, check] = PLANS[t === 4 ? rng.int(4, 5) : t];
                    const [twist, tcheck] = rng.pick(TWISTS);
                    return { q: `Write the steps for <b>${what}</b>. Extra rule: ${twist}.`, topic: 'plan:' + what, ans: HW.open(plan + ` Extra: ${tcheck.toLowerCase()}.`, [...check, tcheck], { lines: 6 }) };
                },
            },
            {
                id: 'design', name: 'Design decisions', level: 3,
                directions: 'Choose the best design.',
                gen(rng) {
                    const t = rng.int(0, 5);
                    const Q = [
                        ['A quiz has 10 questions and their answers. Which is the best way to store them?', 'A dictionary mapping each question to its answer', ['Ten separate variables named q1 to q10', 'One long string with everything in it', 'A number for each question'], 'A dictionary pairs each question with its answer, and a loop can ask them all.'],
                        ['The player should get exactly 3 tries to guess the word. Which loop fits best?', 'A while loop with a tries counter that goes down', ['A while True loop with no break', 'A for loop over the letters of the word', 'No loop: three copies of the same code'], 'while tries > 0 with tries -= 1 ends after three wrong guesses.'],
                        ['The same "is this a strong password?" check is needed in three places. What should you do?', 'Put it in a function and call it three times', ['Copy and paste the code three times', 'Write it once and hope the other places are not needed', 'Use three different variable names'], 'A function is written once and fixed in one place.'],
                        ['The program must print 1 to 100 with Fizz and Buzz rules. Which tool prints the numbers?', 'for n in range(1, 101)', ['while True', 'print(1, 100)', 'range(100)'], 'range(1, 101) counts 1 through 100; range(100) would start at 0.'],
                        ['The player types Rock, rock or ROCK. How do you make all of them count?', 'Compare answer.lower() with "rock"', ['Write three separate if statements', 'Tell the player to type lowercase only', 'Compare answer.upper() with "rock"'], '.lower() turns every spelling into "rock".'],
                        ['A cash machine must show $12.5 as 12.50. What do you use?', 'An f-string with {balance:.2f}', ['round(balance)', 'str(balance) + "0"', 'int(balance)'], ':.2f always shows exactly two decimals.'],
                        ['Tasks in a to-do app are added and removed while the program runs. What stores them?', 'A list, with .append() and .pop()', ['A string that you keep adding to', 'A fixed number of variables', 'A dictionary of numbers'], 'A list grows and shrinks and keeps the order.'],
                        ['The guessing game should keep going until the guess is right. Which fits?', 'while True: … with break when correct', ['for i in range(1)', 'An if statement by itself', 'A for loop over range(20)'], 'The loop repeats until break ends it on the correct guess.'],
                        ['The dice duel has 3 rounds. How do you repeat the round code?', 'for game_round in range(1, 4)', ['Copy the round code three times', 'while True with no break', 'if game_round == 3'], 'A for loop runs the same round code three times with no copying.'],
                        ['Each player in the team has a level and hp. What stores one player best?', 'A dictionary like {"level": 3, "hp": 50}', ['Two separate lists', 'A single string "3 50"', 'A number'], 'Named keys make the values easy to read and change.'],
                        ['The PIN check must stop after 3 wrong attempts. Which fits?', 'for attempt in range(3) with break on success', ['while True with no break', 'A single if statement', 'for attempt in range(1)'], 'range(3) gives exactly three attempts; break ends early when the PIN is right.'],
                        ['The quiz says "Correct" or shows the right answer. Which structure?', 'if answer is right: … else: …', ['Two separate while loops', 'A for loop over the answer', 'Only a print()'], 'Two outcomes need if and else.'],
                        ['The player must type a whole number for the guess. What do you do with the input?', 'Wrap it in int()', ['Wrap it in str()', 'Leave it as text', 'Wrap it in len()'], 'int() turns the typed text into a number you can compare.'],
                        ['Several places print the balance with 2 decimals. How do you avoid repeating the formatting?', 'Write a function show_balance() and call it', ['Copy the f-string each time', 'Round the balance once at the start', 'Store the text in a list'], 'One function keeps the formatting in one place.'],
                        ['The word scramble should pick a secret word from several. What stores the words?', 'A list, with random.choice()', ['A dictionary of letters', 'One long string', 'Five separate if statements'], 'random.choice(words) picks from the list.'],
                        ['A to-do app must stop when the user types 4. Which tool ends the loop?', 'break', ['continue', 'return', 'pass'], 'break jumps out of the menu loop.'],
                        ['The quiz should accept "42" and "42 " (with a space). What helps?', '.strip() on the answer', ['.upper() on the answer', 'int(42)', 'len(answer)'], '.strip() removes the extra spaces before comparing.'],
                        ['You want FizzBuzz to be easy to change to 1–100 later. What do you do?', 'Put the limit in a variable used by range()', ['Write 100 print lines', 'Use while True', 'Hard-code 20 in three places'], 'Changing one variable changes the whole program.'],
                        ['The password checker must return "strong", "medium" or "weak". Which structure?', 'if / elif / else with return in each branch', ['Three print statements', 'A while loop', 'A list of passwords'], 'Three outcomes need an if chain; return gives the result back.'],
                        ['A program needs the same greeting for the player at the start and the end. What is best?', 'A function greet(name) called twice', ['Two copies of the print line', 'A list of greetings', 'A while loop'], 'Write it once, call it twice.'],
                    ];
                    const [q, right, wrong, why] = rng.pick(Q);
                    void t;
                    return { q, topic: 'design:' + right, ans: HW.mc(rng, right, wrong), sol: why };
                },
            },
            {
                id: 'trace-long', name: 'Trace a whole program', level: 3,
                directions: 'Trace the program carefully with the values given. Write exactly what it prints.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    let src, out, sol, stdin = [], intro;
                    if (t === 0) {
                        const secret = rng.pick(['python', 'rocket', 'puzzle', 'banana']), wrong = rng.sample(['apple', 'robot', 'tiger', 'cloud'], 2);
                        const k = rng.int(0, 3);   // how many wrong guesses before the right one (3 = never right)
                        const guesses = k === 3 ? [wrong[0], wrong[1], 'nope'] : [...wrong.slice(0, k), secret];
                        src = `secret = "${secret}"\ntries = 3\nwhile tries > 0:\n    guess = input("Your guess: ").lower()\n    if guess == secret:\n        print("Correct!")\n        break\n    tries -= 1\n    print(f"Nope! {tries} tries left.")\nif tries == 0:\n    print("The word was", secret)`;
                        const lines = [];
                        let tr = 3;
                        for (const g of guesses) { if (g === secret) { lines.push('Correct!'); break; } tr--; lines.push(`Nope! ${tr} tries left.`); }
                        if (tr === 0) lines.push(`The word was ${secret}`);
                        out = lines.join('\n'); stdin = guesses.map(g => (rng.bool() ? g.toUpperCase() : g));
                        intro = `The player types ${stdin.map(typed).join(', then ')}. `;
                        sol = k === 3 ? 'Three wrong guesses use up the tries; tries is 0, so the secret is revealed.' : `${k} wrong guess${k === 1 ? '' : 'es'} each cost a try and print the tries left; .lower() makes the right guess match, then break ends the loop and tries is not 0.`;
                    } else if (t === 1) {
                        const start = rng.pick([50, 100, 80]), dep = rng.pick([20, 25.5, 10]), wd = rng.pick([30, 200, 75.25]);
                        const bal1 = start + dep, okWd = wd <= bal1, bal2 = okWd ? bal1 - wd : bal1;
                        src = `balance = ${start}.0\nfor choice in ["2", "3", "1"]:\n    if choice == "1":\n        print(f"Balance: {balance:.2f}")\n    elif choice == "2":\n        balance += ${dep}\n    elif choice == "3":\n        amount = ${wd}\n        if amount > balance:\n            print("Not enough money!")\n        else:\n            balance -= amount`;
                        out = `${okWd ? '' : 'Not enough money!\n'}Balance: ${bal2.toFixed(2)}`;
                        intro = 'The menu choices are already filled in: deposit, withdraw, then show the balance. ';
                        sol = `Deposit: ${start} + ${dep} = ${bal1}. Withdraw ${wd}: ${okWd ? `allowed, leaving ${bal2}` : `refused because ${wd} > ${bal1}`}. :.2f shows two decimals.`;
                    } else {
                        const tasks = rng.sample(['milk', 'homework', 'walk dog', 'call Ana', 'read'], 3), rm = rng.int(1, 3);
                        const left = tasks.filter((_, i) => i !== rm - 1);
                        src = `todo = []\nfor task in [${tasks.map(x => `"${x}"`).join(', ')}]:\n    todo.append(task)\nremoved = todo.pop(${rm} - 1)\nprint("Removed", removed)\nfor i, task in enumerate(todo, start=1):\n    print(f"{i}. {task}")\nprint(len(todo), "left")`;
                        out = [`Removed ${tasks[rm - 1]}`, ...left.map((x, i) => `${i + 1}. ${x}`), `${left.length} left`].join('\n');
                        intro = '';
                        sol = `Three tasks are appended; pop(${rm} - 1) removes task ${rm} (${tasks[rm - 1]}); enumerate numbers the two that remain from 1.`;
                    }
                    return { q: `${intro}${HW.code(src)}`, py: src, stdin, expect: out, topic: `tl:${t}:${out.slice(0, 30)}`, ans: HW.text(out, [out], { exact: true }), sol };
                },
            },
            {
                id: 'write', name: 'Write a mini-project', level: 3,
                directions: 'Write the whole program. Keep it short and make sure every branch is covered.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    const secret = rng.int(1, 20), lim = rng.pick([6, 7, 8, 10]), n = rng.pick([10, 12, 15, 20, 25]);
                    if (t === 0) return { q: `Write a guessing game: ${HW.c(`secret = ${secret}`)}. Ask for one guess, convert it to a number, and print ${HW.c('Correct!')}, ${HW.c('Too low!')} or ${HW.c('Too high!')}.`, topic: 'w:guess', ans: HW.open(HW.code(`secret = ${secret}\nguess = int(input("Your guess: "))\nif guess == secret:\n    print("Correct!")\nelif guess < secret:\n    print("Too low!")\nelse:\n    print("Too high!")`), ['int(input(...))', 'if / elif / else with ==, <', 'Three different messages'], { grid: true, lines: 8 }) };
                    if (t === 1) return { q: `Write FizzBuzz for 1 to ${n}: print ${HW.c('Fizz')} for multiples of 3, ${HW.c('Buzz')} for multiples of 5, ${HW.c('FizzBuzz')} for both, otherwise the number.`, topic: 'w:fizz', ans: HW.open(HW.code(FIZZ_SRC.replace('21', String(n + 1))), [`range(1, ${n + 1})`, 'The "both" case first', 'elif for Fizz and Buzz, else for the number'], { grid: true, lines: 9 }) };
                    if (t === 2) return { q: `Write a function ${HW.c('check(password)')} that returns ${HW.c('Strong')} for ${lim} or more characters and ${HW.c('Too short')} otherwise. Ask the user for a password and print the result.`, topic: 'w:pw', ans: HW.open(HW.code(`def check(password):\n    if len(password) >= ${lim}:\n        return "Strong"\n    else:\n        return "Too short"\npw = input("Choose a password: ")\nprint(check(pw))`), ['def with one parameter', `len(password) >= ${lim}`, 'return in both branches', 'input() then print(check(pw))'], { grid: true, lines: 8 }) };
                    return { q: `Write a two-question quiz: ask ${HW.c('What is 6 times 7?')} (answer 42) and ${HW.c('How many legs does a spider have?')} (answer 8). Keep a ${HW.c('score')} and print ${HW.c('Score: X/2')} at the end.`, topic: 'w:quiz', ans: HW.open(HW.code(`score = 0\na1 = input("What is 6 times 7? ")\nif a1 == "42":\n    score += 1\na2 = input("How many legs does a spider have? ")\nif a2 == "8":\n    score += 1\nprint(f"Score: {score}/2")`), ['score = 0 first', 'Two input() questions', 'Compares with the string "42" and "8" (or converts with int)', 'score += 1 and a final f-string'], { grid: true, lines: 9 }) };
                },
            },
        ],
        assignment: [['which-tool', 4], ['fizzbuzz', 5], ['line-roles', 3], ['true-false', 3], ['trace-game', 9], ['spot-bug', 5], ['fill-blank', 5], ['output-count', 6], ['plan', 2], ['design', 2], ['trace-long', 3], ['write', 3]],
    });
})();
