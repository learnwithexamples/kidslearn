/* Homework: SOLID Principles — python/arch-solid.html
   S single responsibility, O open/closed, L Liskov substitution, I interface segregation, D dependency inversion:
   name them, spot which one a design breaks or follows, predict the lesson's programs, fix and extend designs. */
(function () {
    'use strict';

    const NAMES = ['Mia', 'Leo', 'Zoe', 'Ana', 'Ben', 'Ada', 'Omar', 'Priya', 'Noah', 'Sofia', 'Kai', 'Theo'];
    const P = {
        S: { name: 'Single Responsibility', plain: 'One class, one job.', rules: ['A class should have one reason to change.', 'Do not mix saving files with calculating math in one class.', 'One class, one job.'] },
        O: { name: 'Open/Closed', plain: 'Add features without editing old code.', rules: ['Code should be open to extension but closed to modification.', 'Add a new shape by writing a new class, never by rewriting the old ones.', 'Add features without editing old code.'] },
        L: { name: 'Liskov Substitution', plain: 'A subclass should work anywhere its parent does.', rules: ['A subclass must behave like its parent wherever the parent is used.', 'If Penguin is a Bird, it must not break code written for birds.', 'A subclass should work anywhere its parent does.'] },
        I: { name: 'Interface Segregation', plain: 'Many small interfaces beat one giant one.', rules: ['Do not force a class to implement methods it does not use.', 'Keep interfaces small: several focused ones instead of one fat one.', 'Many small interfaces beat one giant one.'] },
        D: { name: 'Dependency Inversion', plain: 'Depend on ideas, not exact details.', rules: ['Depend on a general "sender", not specifically on EmailSender.', 'High-level code should depend on abstractions, not on concrete details.', 'Depend on ideas, not exact details.'] },
    };
    const LETTERS = Object.keys(P);
    const NAME_OF = {}; LETTERS.forEach(l => { NAME_OF[P[l].name] = l; });

    // ── Broken designs: [principle, scenario] built from templates ───────
    const S_THINGS = [['Report', 'calculates the totals', 'saves them to a file'], ['Student', 'stores the grades', 'prints the report card'], ['Order', 'adds up the prices', 'sends the confirmation email'], ['Game', 'runs the rules', 'draws the screen'], ['Invoice', 'computes the tax', 'formats the PDF'], ['Player', 'tracks the score', 'plays the sound effects'], ['Weather', 'downloads the forecast', 'draws the chart']];
    const O_THINGS = [['ticket type', 'price_for', 'adult', 'child'], ['shape', 'area_of', 'circle', 'square'], ['payment method', 'pay', 'card', 'cash'], ['animal', 'sound_of', 'dog', 'cat'], ['discount', 'discount_for', 'student', 'senior'], ['file format', 'export', 'csv', 'json'], ['enemy', 'attack_of', 'goblin', 'dragon']];
    const L_THINGS = [['Penguin', 'Bird', 'fly'], ['Ostrich', 'Bird', 'fly'], ['ToyCar', 'Car', 'refuel'], ['ElectricCar', 'Car', 'fill_tank'], ['ReadOnlyList', 'List', 'append'], ['StuffedBear', 'Bear', 'eat'], ['PaperPlane', 'Plane', 'land_with_wheels']];
    const I_THINGS = [['Machine', 'print, scan and fax', 'SimplePrinter', 'fax'], ['Worker', 'work and eat', 'Robot', 'eat'], ['Shape', 'area and volume', 'Circle', 'volume'], ['Vehicle', 'drive and fly', 'Car', 'fly'], ['Animal', 'swim, fly and run', 'Dog', 'fly'], ['Device', 'play and record', 'Speaker', 'record'], ['Account', 'deposit and trade_shares', 'PiggyBank', 'trade_shares']];
    const D_THINGS = [['Notifier', 'EmailSender', 'SMS'], ['Checkout', 'CardPayment', 'cash'], ['Game', 'KeyboardInput', 'touch controls'], ['ReportApp', 'PdfWriter', 'HTML output'], ['WeatherApp', 'CitySensor', 'online data'], ['Logger', 'FileStorage', 'cloud storage'], ['Alarm', 'Buzzer', 'a flashing light']];
    const BROKEN = {
        S: rng => { const [t, a, b] = rng.pick(S_THINGS); return rng.pick([`The <code>${t}</code> class both ${a} and ${b}.`, `One class, <code>${t}</code>, ${a} and also ${b}, so it has two reasons to change.`, `<code>${t}</code> has methods for how it ${a} right next to methods for how it ${b}.`]); },
        O: rng => { const [k, f] = rng.pick(O_THINGS); return rng.pick([`To add a new ${k}, you must edit the big if/elif chain inside <code>${f}()</code>.`, `Every new ${k} means opening <code>${f}()</code> and adding another <code>elif</code>.`, `<code>${f}()</code> lists every ${k} in one long chain, and it grows with each new one.`]); },
        L: rng => { const [c, p, m] = rng.pick(L_THINGS); return rng.pick([`<code>${c}</code> inherits from <code>${p}</code>, but calling <code>${m}()</code> on a ${c} raises an error.`, `Code written for any <code>${p}</code> crashes when it is handed ${HW.an(c)} <code>${c}</code>, because <code>${m}()</code> does not work for it.`, `<code>${c}(${p})</code> overrides <code>${m}()</code> to raise an exception.`]); },
        I: rng => { const [i, ms, c, m] = rng.pick(I_THINGS); return rng.pick([`The <code>${i}</code> interface demands ${ms}, so <code>${c}</code> is forced to write a <code>${m}()</code> it cannot use.`, `<code>${c}</code> has an empty <code>${m}()</code> method only because the fat <code>${i}</code> interface requires it.`, `One giant <code>${i}</code> interface (${ms}) is forced on every class, even <code>${c}</code>.`]); },
        D: rng => { const [c, d, alt] = rng.pick(D_THINGS); return rng.pick([`<code>${c}</code> creates an <code>${d}</code> inside itself, so switching to ${alt} means editing <code>${c}</code>.`, `<code>${c}</code> is hard-wired to the exact class <code>${d}</code> instead of a general idea.`, `To use ${alt}, you would have to rewrite <code>${c}</code>, because it depends directly on <code>${d}</code>.`]); },
    };
    const GOOD = {
        S: rng => { const [t, a, b] = rng.pick(S_THINGS); return rng.pick([`<code>${t}</code> only ${a}; a separate <code>${t}Saver</code> ${b}.`, `The job of how it ${b} was moved out of <code>${t}</code> into its own class.`, `<code>${t}</code> now has exactly one reason to change: the way it ${a}.`]); },
        O: rng => { const [k, f] = rng.pick(O_THINGS); return rng.pick([`A new ${k} is added by writing a new class; <code>${f}()</code> and the old classes are untouched.`, `New ${k}s are registered in a dictionary, so <code>${f}()</code> never has to be edited.`, `Adding a ${k} means adding code, not changing code that already works.`]); },
        L: rng => { const [c, p, m] = rng.pick(L_THINGS); return rng.pick([`<code>${p}</code> has a <code>move()</code> that every child, including <code>${c}</code>, answers sensibly, so a loop over ${p.toLowerCase()}s never crashes.`, `<code>${m}()</code> was taken out of <code>${p}</code>, so <code>${c}</code> can be used anywhere a <code>${p}</code> is expected.`, `Any <code>${c}</code> works wherever a <code>${p}</code> is used, with no special cases.`]); },
        I: rng => { const [i, ms, c, m] = rng.pick(I_THINGS); return rng.pick([`The fat <code>${i}</code> interface was split into small ones, so <code>${c}</code> no longer needs <code>${m}()</code>.`, `<code>${c}</code> implements only the small interface it really uses.`, `Instead of one giant <code>${i}</code> (${ms}), there are several small interfaces to pick from.`]); },
        D: rng => { const [c, d, alt] = rng.pick(D_THINGS); return rng.pick([`<code>${c}</code> receives any sender-like object in <code>__init__</code>, so swapping <code>${d}</code> for ${alt} changes nothing inside it.`, `<code>${c}</code> depends on the general idea of a sender, not on the exact class <code>${d}</code>.`, `You can hand <code>${c}</code> a <code>${d}</code> or ${alt}; it does not care which.`]); },
    };
    const FIX = {
        S: 'Move the second job into its own class, so each class has one reason to change.',
        O: 'Make the behaviour pluggable (a new subclass or a dictionary entry), so new kinds need no edits to old code.',
        L: 'Move the method the child cannot support out of the parent, so any child works wherever the parent does.',
        I: 'Split the fat interface into small ones, so each class implements only what it really uses.',
        D: 'Pass the dependency in (for example through __init__) and depend on the general idea, not the exact class.',
    };
    const WHY_BROKEN = {
        S: 'The class has more than one job, so it has more than one reason to change: Single Responsibility.',
        O: 'Adding a feature means editing working code: the design is not open for extension and closed to modification.',
        L: 'The subclass cannot be substituted for its parent without breaking things: Liskov Substitution.',
        I: 'A class is forced to implement methods it does not use: the interface is too fat.',
        D: 'High-level code depends on an exact low-level class instead of an idea: Dependency Inversion.',
    };
    const WHY_GOOD = {
        S: 'Each class has one job and one reason to change.',
        O: 'The feature was added by writing new code, not by editing old code.',
        L: 'The subclass behaves like its parent, so it can be used anywhere the parent is.',
        I: 'Small, focused interfaces mean no class is forced to implement what it does not use.',
        D: 'The class depends on a general idea passed in, so the detail can be swapped freely.',
    };

    // Code snippets that break a principle
    const BROKEN_CODE = {
        S: rng => { const [t, a, b] = rng.pick(S_THINGS); const m1 = a.split(' ')[0] === 'stores' ? 'average' : a.split(' ')[0] === 'runs' ? 'update' : 'calculate', m2 = /save|file/.test(b) ? 'save_to_file' : /print|draw|format/.test(b) ? 'print_report' : /email/.test(b) ? 'send_email' : 'play_sound'; return `class ${t}:\n    def ${m1}(self): ...\n    def ${m2}(self): ...   # a different job!`; },
        O: rng => { const [k, f, x, y] = rng.pick(O_THINGS); return `def ${f}(kind):\n    if kind == "${x}":\n        return ...\n    elif kind == "${y}":\n        return ...\n    # every new ${k} is another elif`; },
        L: rng => { const [c, p, m] = rng.pick(L_THINGS); return `class ${p}:\n    def ${m}(self):\n        return "ok"\nclass ${c}(${p}):\n    def ${m}(self):\n        raise Exception("a ${c} can't do that")`; },
        I: rng => { const [i, ms, c, m] = rng.pick(I_THINGS); return `class ${c}(${i}):\n    def ${m}(self):\n        pass   # forced to exist, never used`; },
        D: rng => { const [c, d, alt] = rng.pick(D_THINGS); return `class ${c}:\n    def __init__(self):\n        self.helper = ${d}()   # hard-wired`; },
    };

    const FACTS = [
        ['SOLID is five principles that keep object-oriented code easy to read and change.', true, 'Each letter is one rule.'],
        ['You must apply all five SOLID principles on day one of every project.', false, 'The lesson says you do not need them on day one, but knowing them makes you a stronger designer.'],
        ['Single Responsibility means a class should have one reason to change.', true, 'One class, one job.'],
        ['Open/Closed means you should edit old classes whenever you add a feature.', false, 'It is the opposite: open to extension, closed to modification.'],
        ['Adding a Triangle class without touching Circle or Square follows Open/Closed.', true, 'You extend by writing new code, and the working code stays safe.'],
        ['Liskov Substitution says a subclass should work anywhere its parent does.', true, 'If Penguin is a Bird, it must not break code written for birds.'],
        ['Interface Segregation says one giant interface is better than many small ones.', false, 'Many small interfaces beat one giant one.'],
        ['Dependency Inversion says to depend on ideas rather than on exact details.', true, 'A Notifier should depend on a general sender, not specifically on EmailSender.'],
        ['A NotificationService that depends on a general sender can swap in SMS later without changes.', true, 'That is the win of Dependency Inversion.'],
        ['Forcing a class to implement a method it never uses breaks Interface Segregation.', true, 'Do not force a class to implement methods it does not use.'],
        ['A class that calculates and also saves to a file follows Single Responsibility.', false, 'Saving is a different job; it belongs in its own class.'],
        ['If a Penguin subclass crashes on bird.fly(), Liskov Substitution is broken.', true, 'The subclass does not behave like its parent, so maybe not every bird should have fly().'],
        ['A dictionary of prices plus a register() function lets you add a ticket type without editing the lookup code.', true, 'That is Open/Closed in action.'],
        ['SOLID code bends instead of breaking.', true, 'That is the closing line of the lesson: flexible code survives change.'],
        ['The "S" in SOLID stands for Strategy.', false, 'S is Single Responsibility; Strategy is a design pattern.'],
        ['Passing the sender into Notifier\'s __init__ is an example of Dependency Inversion.', true, 'Notifier depends on the idea of a sender, not a specific class.'],
        ['Liskov Substitution is only about naming subclasses properly.', false, 'It is about behaviour: a subclass must work wherever the parent does.'],
        ['Splitting Student into Student (data) and StudentReport (printing) follows Single Responsibility.', true, 'Each class now has one reason to change.'],
        ['A base class method that raises NotImplementedError is a way to say "every child must provide this".', true, 'The lesson\'s Shape.area() does exactly that.'],
        ['AllInOne(Printer, Scanner) inheriting from two small classes follows Interface Segregation.', true, 'A SimplePrinter can take just Printer; nobody is forced to fax.'],
    ];

    // ── Programs (checked by running python3) ────────────────────────────
    const outItem = (src, expect, sol, topic) => ({ q: `What does this program print?${HW.code(src)}`, topic, ans: HW.text(expect, null, { exact: true }), sol, _py: { src, expect } });
    const PROGRAMS = [
        rng => { const msg = rng.pick(['Hi!', 'Dinner is ready', 'Meeting at 3', 'Happy birthday']); const src = `class EmailSender:\n    def send(self, msg):\n        return "Email: " + msg\nclass SmsSender:\n    def send(self, msg):\n        return "SMS: " + msg\nclass Notifier:\n    def __init__(self, sender):\n        self.sender = sender\n    def notify(self, msg):\n        return self.sender.send(msg)\nprint(Notifier(EmailSender()).notify("${msg}"))\nprint(Notifier(SmsSender()).notify("${msg}"))`; return outItem(src, `Email: ${msg}\nSMS: ${msg}`, 'Dependency Inversion: Notifier calls send() on whatever sender it was given, so both work without changing Notifier.', 'notifier'); },
        rng => { const r = rng.int(1, 6), s = rng.int(2, 9); const src = `class Shape:\n    def area(self):\n        raise NotImplementedError\nclass Circle(Shape):\n    def __init__(self, r): self.r = r\n    def area(self): return 3.14 * self.r * self.r\nclass Square(Shape):\n    def __init__(self, s): self.s = s\n    def area(self): return self.s * self.s\nfor shape in [Circle(${r}), Square(${s})]:\n    print(shape.area())`; return outItem(src, `${3.14 * r * r}\n${s * s}`, `Open/Closed: each shape answers area() itself; 3.14 × ${r} × ${r} = ${3.14 * r * r} and ${s} × ${s} = ${s * s}.`, 'shapes'); },
        rng => { const birds = rng.sample([['Sparrow', 'flying'], ['Penguin', 'swimming'], ['Ostrich', 'running'], ['Duck', 'paddling'], ['Hawk', 'soaring']], 2); const src = `class Bird:\n    def move(self):\n        return "moving"\n${birds.map(([b, m]) => `class ${b}(Bird):\n    def move(self):\n        return "${m}"`).join('\n')}\nfor bird in [${birds.map(b => b[0] + '()').join(', ')}]:\n    print(f"{type(bird).__name__} is {bird.move()}")`; return outItem(src, birds.map(([b, m]) => `${b} is ${m}`).join('\n'), 'Liskov: every Bird answers move() in its own honest way, so the loop needs no special cases.', 'birds'); },
        rng => { const src = `class Printer:\n    def print_page(self):\n        return "printing"\nclass Scanner:\n    def scan(self):\n        return "scanning"\nclass AllInOne(Printer, Scanner):\n    pass\nmachine = AllInOne()\nprint(machine.${rng.bool() ? 'scan()' : 'print_page()'})\nprint(Printer().print_page())\nprint(hasattr(Printer(), "scan"))`; const first = /machine\.scan/.test(src) ? 'scanning' : 'printing'; return outItem(src, `${first}\nprinting\nFalse`, 'Interface Segregation: AllInOne inherits both small classes, while a plain Printer only prints and has no scan() at all.', 'printer'); },
        rng => { const a = rng.int(10, 20), c = rng.int(4, 9), s = rng.int(8, 14); const src = `PRICES = {"adult": ${a}, "child": ${c}}\ndef register(kind, price):\n    PRICES[kind] = price\ndef price_for(kind):\n    return PRICES.get(kind, 0)\nprint(price_for("adult"))\nregister("student", ${s})\nprint(price_for("student"))\nprint(price_for("robot"))`; return outItem(src, `${a}\n${s}\n0`, `Open/Closed: the student price is registered without editing price_for(); an unknown kind gets the default 0.`, 'prices'); },
        rng => { const n = rng.pick(NAMES), g = rng.sample([70, 75, 80, 85, 90, 95, 100], 3); const avg = (g.reduce((x, y) => x + y, 0) / 3); const src = `class Student:\n    def __init__(self, name, grades):\n        self.name = name\n        self.grades = grades\n    def average(self):\n        return sum(self.grades) / len(self.grades)\nclass StudentReport:\n    def __init__(self, student):\n        self.student = student\n    def line(self):\n        return f"{self.student.name}: {self.student.average():.1f}"\nprint(StudentReport(Student("${n}", [${g.join(', ')}])).line())`; return outItem(src, `${n}: ${avg.toFixed(1)}`, `Single Responsibility: Student computes the average (${g.join(' + ')}) ÷ 3 = ${avg.toFixed(1)}; StudentReport only formats the line.`, 'student'); },
        rng => { const p1 = rng.pick([10, 12.5, 20, 7.5]), p2 = rng.pick([5, 15.5, 8, 2.5]); const total = (p1 + p2).toFixed(2); const src = `class Card:\n    def pay(self, amount):\n        return f"Charged {amount:.2f} to card"\nclass Cash:\n    def pay(self, amount):\n        return f"Took {amount:.2f} in cash"\nclass Checkout:\n    def __init__(self, method):\n        self.method = method\n    def buy(self, prices):\n        return self.method.pay(sum(prices))\nprint(Checkout(Card()).buy([${p1}, ${p2}]))\nprint(Checkout(Cash()).buy([${p1}, ${p2}]))`; return outItem(src, `Charged ${total} to card\nTook ${total} in cash`, `Checkout only handles totals (${p1} + ${p2} = ${total}) and asks whichever payment method it was given to pay.`, 'checkout'); },
        rng => { const nums = rng.sample([10, 12, 15, 20, 22, 25, 30], 2); const t = nums[0] + nums[1]; const src = `class Report:\n    def __init__(self, numbers):\n        self.numbers = numbers\n    def total(self):\n        return sum(self.numbers)\nclass ReportSaver:\n    def save(self, value):\n        return "Saved: " + str(value)\nreport = Report([${nums.join(', ')}])\nprint(report.total())\nprint(ReportSaver().save(report.total()))`; return outItem(src, `${t}\nSaved: ${t}`, `Single Responsibility: Report adds up ${nums.join(' + ')} = ${t}; a separate ReportSaver does the saving.`, 'report'); },
    ];

    const fillItem = (shown, filled, blank, expect, sol, topic) => ({
        q: `Fill in the blank so the program prints ${HW.c(expect.split('\n')[0])}${expect.includes('\n') ? ' (and the lines after it)' : ''}.${HW.code(shown)}`, topic,
        ans: HW.text(blank, null, { exact: true, lines: 1 }), sol, _py: { src: filled, expect, fill: true, noKey: true },
    });
    const FILLS = [
        rng => { const s = rng.int(2, 9); const base = `class Shape:\n    def area(self):\n        raise NotImplementedError\nclass Square(BLANK):\n    def __init__(self, s):\n        self.s = s\n    def area(self):\n        return self.s * self.s\nprint(Square(${s}).area())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'Shape'), 'Shape', String(s * s), 'Square extends the Shape base class; the parent goes in the parentheses.', 'f-shape'); },
        rng => { const msg = rng.pick(['Hi!', 'Lunch?', 'Go!']); const base = `class SmsSender:\n    def send(self, msg):\n        return "SMS: " + msg\nclass Notifier:\n    def __init__(self, sender):\n        self.sender = sender\n    def notify(self, msg):\n        return self.BLANK.send(msg)\nprint(Notifier(SmsSender()).notify("${msg}"))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'sender'), 'sender', `SMS: ${msg}`, 'Notifier uses whatever sender it was given: self.sender.send().', 'f-sender'); },
        rng => { const r = rng.int(1, 5); const base = `class Shape:\n    def area(self):\n        raise BLANK\nclass Circle(Shape):\n    def __init__(self, r):\n        self.r = r\n    def area(self):\n        return 3.14 * self.r * self.r\nprint(Circle(${r}).area())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'NotImplementedError'), 'NotImplementedError', String(3.14 * r * r), 'The base class raises NotImplementedError to say "every child must provide area()".', 'f-notimpl'); },
        rng => { const base = `class Printer:\n    def print_page(self):\n        return "printing"\nclass Scanner:\n    def scan(self):\n        return "scanning"\nclass AllInOne(Printer, BLANK):\n    pass\nprint(AllInOne().scan())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'Scanner'), 'Scanner', 'scanning', 'AllInOne gets scan() by inheriting from the small Scanner class too.', 'f-scanner'); },
        rng => { const a = rng.int(10, 20), s = rng.int(5, 12); const base = `PRICES = {"adult": ${a}, "child": 8}\ndef register(kind, price):\n    PRICES[kind] = BLANK\ndef price_for(kind):\n    return PRICES.get(kind, 0)\nregister("student", ${s})\nprint(price_for("student"))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'price'), 'price', String(s), 'register() stores the new price in the dictionary, so price_for() needs no editing.', 'f-register'); },
        rng => { const msg = rng.pick(['Hi!', 'Lunch?', 'Go!']); const base = `class EmailSender:\n    def send(self, msg):\n        return "Email: " + msg\nclass Notifier:\n    def __init__(self, BLANK):\n        self.sender = sender\n    def notify(self, msg):\n        return self.sender.send(msg)\nprint(Notifier(EmailSender()).notify("${msg}"))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'sender'), 'sender', `Email: ${msg}`, 'The sender is passed into __init__ (dependency inversion) and stored on self.', 'f-init'); },
        rng => { const p = rng.pick([10, 20, 25, 40]); const base = `class Cash:\n    def pay(self, amount):\n        return f"Took {amount} in cash"\nclass Checkout:\n    def __init__(self, method):\n        self.method = method\n    def buy(self, prices):\n        return self.method.BLANK(sum(prices))\nprint(Checkout(Cash()).buy([${p}, 5]))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'pay'), 'pay', `Took ${p + 5} in cash`, 'Checkout only knows that every payment method has pay(); it calls that.', 'f-pay'); },
        rng => { const birds = rng.sample([['Sparrow', 'flying'], ['Penguin', 'swimming'], ['Ostrich', 'running']], 2); const base = `class Bird:\n    def move(self):\n        return "moving"\n${birds.map(([b, m]) => `class ${b}(Bird):\n    def move(self):\n        return "${m}"`).join('\n')}\nfor bird in [${birds.map(b => b[0] + '()').join(', ')}]:\n    print(bird.BLANK())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'move'), 'move', birds.map(b => b[1]).join('\n'), 'Every Bird answers move(), so the loop calls move() on each without special cases.', 'f-move'); },
    ];

    // ── Level 3 ──────────────────────────────────────────────────────────
    const S_SPLITS = [['Report', 'calculate', 'numbers', 'sum(self.numbers)', 'ReportSaver', 'save', '"Saved: " + str(value)'], ['Student', 'average', 'grades', 'sum(self.grades) / len(self.grades)', 'StudentReport', 'line', 'f"Average: {value}"'], ['Order', 'total', 'prices', 'sum(self.prices)', 'OrderMailer', 'send', '"Emailing total " + str(value)'], ['Invoice', 'with_tax', 'amounts', 'sum(self.amounts) * 1.1', 'InvoicePrinter', 'show', 'f"Invoice: {value:.2f}"']];

    HW.register({
        id: 'python/arch-solid',
        subject: 'Python', icon: '🧱', title: 'SOLID Principles',
        page: 'python/arch-solid.html',
        color: '#c92a2a',
        reminder: 'S Single Responsibility: one class, one job. O Open/Closed: add features without editing old code. L Liskov: a subclass works anywhere its parent does. I Interface Segregation: many small interfaces beat one giant one. D Dependency Inversion: depend on ideas, not exact details.',
        practice: [
            {
                id: 'name-it', name: 'Letters, names and rules', level: 1,
                directions: 'Match the SOLID letter, its principle and its plain-English rule.',
                gen(rng) {
                    const l = rng.pick(LETTERS), p = P[l];
                    const others = rng.sample(LETTERS.filter(x => x !== l), 3);
                    const mode = rng.int(0, 4);
                    if (mode === 0) return { q: rng.pick([`In SOLID, what does the letter <b>${l}</b> stand for?`, `Which principle is the <b>${l}</b> in SOLID?`]), topic: 'letter-' + l, ans: HW.mc(rng, p.name, others.map(o => P[o].name), { inline: true }), sol: `${l} = ${p.name}: ${p.plain}` };
                    if (mode === 1) return { q: rng.pick([`Which letter of SOLID is <b>${p.name}</b>?`, `<b>${p.name}</b> is which letter in SOLID?`]), topic: 'letter-' + l, ans: HW.text(l, [l, l.toLowerCase()], { exact: false }), sol: `${p.name} starts with ${l}: ${p.plain}` };
                    if (mode === 2) { const r = rng.pick(p.rules); return { q: rng.pick([`"${r}" Which principle is this?`, `Which SOLID principle says: ${r.charAt(0).toLowerCase()}${r.slice(1)}`]), topic: 'rule-' + l, ans: HW.mc(rng, p.name, others.map(o => P[o].name), { inline: true }), sol: `${p.name} (${l}): ${p.plain}` }; }
                    if (mode === 3) return { q: rng.pick([`In plain English, what does <b>${p.name}</b> mean?`, `Which rule belongs to <b>${p.name}</b>?`]), topic: 'rule-' + l, ans: HW.mc(rng, p.plain, others.map(o => P[o].plain)), sol: `${p.name} (${l}): ${p.plain}` };
                    const r = rng.pick(p.rules);
                    return { q: `Which letter of SOLID says: "${r}"`, topic: 'rule-' + l, ans: HW.text(l, [l, l.toLowerCase()], { exact: false }), sol: `That is ${p.name}, the ${l}.` };
                },
            },
            {
                id: 'which-broken', name: 'Which principle is broken?', level: 1,
                directions: 'Each design breaks one SOLID principle. Which one?',
                gen(rng) {
                    const l = rng.pick(LETTERS);
                    const s = BROKEN[l](rng);
                    return { q: s, topic: s, ans: HW.mc(rng, P[l].name, rng.sample(LETTERS.filter(x => x !== l), 3).map(o => P[o].name), { inline: true }), sol: WHY_BROKEN[l] };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.35)) {
                        const l = rng.pick(LETTERS), claim = rng.bool() ? l : rng.pick(LETTERS.filter(x => x !== l));
                        return { q: `The <b>${l}</b> in SOLID stands for ${P[claim].name}.`, topic: 'letter-' + l, ans: HW.tf(claim === l), sol: claim === l ? `${l} = ${P[l].name}: ${P[l].plain}` : `${l} is ${P[l].name}; ${P[claim].name} is the ${claim}.` };
                    }
                    const [s, t, why] = rng.pick(FACTS);
                    return { q: s, topic: s, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'which-followed', name: 'Which principle does it follow?', level: 2,
                directions: 'Each design does something right. Which SOLID principle does it show?',
                gen(rng) {
                    const l = rng.pick(LETTERS);
                    const s = GOOD[l](rng);
                    return { q: s, topic: s, ans: HW.mc(rng, P[l].name, rng.sample(LETTERS.filter(x => x !== l), 3).map(o => P[o].name), { inline: true }), sol: WHY_GOOD[l] };
                },
            },
            {
                id: 'output', name: 'What does it print?', level: 2,
                directions: 'Read the program and write exactly what it prints.',
                gen(rng) { return rng.pick(PROGRAMS)(rng); },
            },
            {
                id: 'fill', name: 'Fill in the blank', level: 2,
                directions: 'Write the word that belongs in the blank.',
                gen(rng) { return rng.pick(FILLS)(rng); },
            },
            {
                id: 'fix', name: 'How would you fix it?', level: 2,
                directions: 'The design breaks a SOLID principle. Choose the fix that follows the principle.',
                gen(rng) {
                    const l = rng.pick(LETTERS);
                    const s = BROKEN[l](rng);
                    const avoid = { L: 'I', I: 'L' }[l];   // the L and I fixes are cousins; never offer one against the other
                    return { q: `${s} What is the right fix?`, topic: s, ans: HW.mc(rng, FIX[l], rng.sample(LETTERS.filter(x => x !== l && x !== avoid), 3).map(o => FIX[o])), sol: `${P[l].name} is broken; ${FIX[l].charAt(0).toLowerCase()}${FIX[l].slice(1)}` };
                },
            },
            {
                id: 'broken-code', name: 'Spot it in the code', level: 2,
                directions: 'Which SOLID principle does this code break?',
                gen(rng) {
                    const l = rng.pick(LETTERS);
                    const src = BROKEN_CODE[l](rng);
                    return { q: HW.code(src), topic: 'code-' + l, ans: HW.mc(rng, P[l].name, rng.sample(LETTERS.filter(x => x !== l), 3).map(o => P[o].name), { inline: true }), sol: WHY_BROKEN[l] };
                },
            },
            {
                id: 'refactor', name: 'Refactor toward SOLID', level: 3,
                directions: 'Rewrite the design so it follows the principle named. Keep the program short and make it print the value shown.',
                gen(rng) {
                    const kind = rng.pick(['S', 'D', 'I']);
                    if (kind === 'S') {
                        const [cls, m, field, expr, cls2, m2, expr2] = rng.pick(S_SPLITS);
                        const nums = rng.sample([10, 20, 30, 40, 50, 60], 2);
                        const bad = `class ${cls}:\n    def __init__(self, ${field}):\n        self.${field} = ${field}\n    def ${m}(self):\n        return ${expr}\n    def ${m2}(self):\n        return ${expr2.replace(/value/g, `self.${m}()`)}`;
                        const model = `class ${cls}:\n    def __init__(self, ${field}):\n        self.${field} = ${field}\n    def ${m}(self):\n        return ${expr}\nclass ${cls2}:\n    def ${m2}(self, value):\n        return ${expr2}\nr = ${cls}([${nums.join(', ')}])\nprint(${cls2}().${m2}(r.${m}()))`;
                        return { q: `<b>S</b> — ${HW.c(cls)} does two jobs. Keep ${HW.c(cls)} only for ${HW.c(m + '()')} and move ${HW.c(m2 + '()')} into a separate ${HW.c(cls2)} that takes the value. Use ${HW.c(`[${nums.join(', ')}]`)} and print the ${m2} result.${HW.code(bad)}`, topic: 'S-' + cls, ans: HW.open(HW.code(model), [`${cls} has only the ${m}() job`, `${cls2} does the second job and receives the value`, 'The two classes are used together at the end'], { lines: 9, grid: true }), _py: { src: model, expect: null, modelOnly: true, noKey: true } };
                    }
                    if (kind === 'D') {
                        const [cls, dep, alt] = rng.pick([['Notifier', 'EmailSender', 'SmsSender'], ['Alarm', 'Buzzer', 'Flasher'], ['Logger', 'FileStorage', 'CloudStorage']]);
                        const [m, dm, w1, w2] = { Notifier: ['notify', 'send', 'Email', 'SMS'], Alarm: ['ring', 'alert', 'Buzz', 'Flash'], Logger: ['log', 'store', 'File', 'Cloud'] }[cls];
                        const msg = rng.pick(['Hi!', 'Wake up', 'Saved', 'Door open']);
                        const bad = `class ${dep}:\n    def ${dm}(self, msg):\n        return "${w1}: " + msg\nclass ${cls}:\n    def __init__(self):\n        self.helper = ${dep}()\n    def ${m}(self, msg):\n        return self.helper.${dm}(msg)`;
                        const model = `class ${dep}:\n    def ${dm}(self, msg):\n        return "${w1}: " + msg\nclass ${alt}:\n    def ${dm}(self, msg):\n        return "${w2}: " + msg\nclass ${cls}:\n    def __init__(self, helper):\n        self.helper = helper\n    def ${m}(self, msg):\n        return self.helper.${dm}(msg)\nprint(${cls}(${dep}()).${m}("${msg}"))\nprint(${cls}(${alt}()).${m}("${msg}"))`;
                        return { q: `<b>D</b> — ${HW.c(cls)} is hard-wired to ${HW.c(dep)}. Add a second helper ${HW.c(alt)} with the same ${HW.c(dm + '()')} (returning ${HW.c(`"${w2}: " + msg`)}) and change ${HW.c(cls)} to receive any helper in ${HW.c('__init__')}. Print ${HW.c(`"${msg}"`)} through both.${HW.code(bad)}`, topic: 'D-' + cls, ans: HW.open(HW.code(model), [`${cls} no longer creates ${dep} itself`, 'The helper is passed into __init__', `${w1}: ${msg} then ${w2}: ${msg}`], { lines: 10, grid: true }), _py: { src: model, expect: `${w1}: ${msg}\n${w2}: ${msg}`, noKey: true } };
                    }
                    const [i, ms, c, m] = rng.pick(I_THINGS.filter(x => x[0] === 'Machine' || x[0] === 'Device' || x[0] === 'Worker'));
                    const [a, am, aw, b, bm, bw] = { Machine: ['Printer', 'print_page', 'printing', 'Scanner', 'scan', 'scanning'], Device: ['Player', 'play', 'playing', 'Recorder', 'record', 'recording'], Worker: ['Worker', 'work', 'working', 'Eater', 'eat', 'eating'] }[i];
                    const model = `class ${a}:\n    def ${am}(self):\n        return "${aw}"\nclass ${b}:\n    def ${bm}(self):\n        return "${bw}"\nclass Both(${a}, ${b}):\n    pass\nprint(${a}().${am}())\nprint(Both().${bm}())`;
                    return { q: `<b>I</b> — One fat ${HW.c(i)} class forces ${HW.c(c)} to have a useless ${HW.c(m + '()')}. Write two small classes, ${HW.c(a)} with ${HW.c(am + '()')} returning ${HW.c(`"${aw}"`)} and ${HW.c(b)} with ${HW.c(bm + '()')} returning ${HW.c(`"${bw}"`)}, plus ${HW.c(`Both(${a}, ${b})`)}. Print ${HW.c(`${a}().${am}()`)} and ${HW.c(`Both().${bm}()`)}.`, topic: 'I-' + i, ans: HW.open(HW.code(model), ['Two small classes, one job each', 'Both inherits from both small classes', `Prints ${aw} then ${bw}`], { lines: 9, grid: true }), _py: { src: model, expect: `${aw}\n${bw}`, noKey: true } };
                },
            },
            {
                id: 'extend', name: 'Extend without editing', level: 3,
                directions: 'Add the new class without changing the existing classes, then print the value shown.',
                gen(rng) {
                    if (rng.bool()) {
                        const [n, m, expr, calc] = rng.pick([['Triangle', 'base, height', 'self.base * self.height / 2', (a, b) => (Number.isInteger(a * b / 2) ? a * b / 2 + '.0' : String(a * b / 2))], ['Rectangle', 'w, h', 'self.w * self.h', (a, b) => a * b]]);
                        const a = rng.int(2, 9), b = rng.int(2, 9);
                        const base = `class Shape:\n    def area(self):\n        raise NotImplementedError\nclass Square(Shape):\n    def __init__(self, s): self.s = s\n    def area(self): return self.s * self.s`;
                        const fields = m.split(', ');
                        const model = `class ${n}(Shape):\n    def __init__(self, ${m}):\n        self.${fields[0]} = ${fields[0]}\n        self.${fields[1]} = ${fields[1]}\n    def area(self):\n        return ${expr}\nprint(${n}(${a}, ${b}).area())`;
                        return { q: `<b>O</b> — Add a ${HW.c(n)} shape with ${HW.c(`__init__(self, ${m})`)} and ${HW.c('area()')} returning ${HW.c(expr)}, without touching ${HW.c('Shape')} or ${HW.c('Square')}. Print ${HW.c(`${n}(${a}, ${b}).area()`)}.${HW.code(base)}`, topic: 'O-' + n, ans: HW.open(HW.code(model), [`${n} extends Shape`, 'Square and Shape are not edited', `Prints ${calc(a, b)}`], { lines: 8, grid: true }), _py: { src: `${base}\n${model}`, expect: String(calc(a, b)), noKey: true } };
                    }
                    const [c, p, m, good] = rng.pick([['Penguin', 'Bird', 'swimming', 'Sparrow'], ['Ostrich', 'Bird', 'running', 'Hawk'], ['ToyCar', 'Vehicle', 'rolling', 'Truck']]);
                    const gm = { Sparrow: 'flying', Hawk: 'flying', Truck: 'driving' }[good];
                    const bad = `class ${p}:\n    def fly(self):\n        return "flying"\nclass ${c}(${p}):\n    def fly(self):\n        raise Exception("cannot fly")`;
                    const model = `class ${p}:\n    def move(self):\n        return "moving"\nclass ${good}(${p}):\n    def move(self):\n        return "${gm}"\nclass ${c}(${p}):\n    def move(self):\n        return "${m}"\nfor x in [${good}(), ${c}()]:\n    print(x.move())`;
                    return { q: `<b>L</b> — A ${HW.c(c)} crashes code written for any ${HW.c(p)}. Redesign it: give ${HW.c(p)} a ${HW.c('move()')}, let ${HW.c(good)} return ${HW.c(`"${gm}"`)} and ${HW.c(c)} return ${HW.c(`"${m}"`)}, then loop over both calling ${HW.c('move()')} with no special cases.${HW.code(bad)}`, topic: 'L-' + c, ans: HW.open(HW.code(model), [`${p} no longer promises fly()`, `Every child answers move() honestly`, `Prints ${gm} then ${m}`], { lines: 10, grid: true }), _py: { src: model, expect: `${gm}\n${m}`, noKey: true } };
                },
            },
            {
                id: 'explain', name: 'Explain the problem', level: 3,
                directions: 'In one or two sentences: name the principle that is broken and say how you would fix the design.',
                gen(rng) {
                    const l = rng.pick(LETTERS);
                    const s = BROKEN[l](rng);
                    return { q: s, topic: s, ans: HW.open(`${P[l].name} (${l}). ${FIX[l]}`, [`Names ${P[l].name}`, 'Says why the current design is a problem', 'Gives a concrete fix'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['name-it', 6], ['which-broken', 5], ['tf', 4], ['which-followed', 6], ['output', 7], ['fill', 5], ['fix', 5], ['broken-code', 2], ['refactor', 4], ['extend', 3], ['explain', 3]],
    });
})();
