/* Homework: Design Patterns — python/arch-patterns.html
   Factory, Strategy, Observer (the lesson's three), plus Singleton, Decorator, Adapter, Command and Template Method
   from the practice tasks. A pattern is a reusable design idea, not copy-paste code. */
(function () {
    'use strict';

    const NAMES = ['Mia', 'Leo', 'Zoe', 'Ana', 'Ben', 'Ada', 'Omar', 'Priya', 'Noah', 'Sofia', 'Kai', 'Theo'];
    const ANIMALS = [['Dog', 'Woof'], ['Cat', 'Meow'], ['Cow', 'Moo'], ['Duck', 'Quack'], ['Owl', 'Hoot'], ['Frog', 'Ribbit'], ['Sheep', 'Baa'], ['Lion', 'Roar']];

    const PATTERNS = {
        Factory: 'a helper function or method that creates objects for you, so the rest of the code never worries about which class to build',
        Strategy: 'swapping behavior by passing in different functions or objects: same code, different strategy',
        Observer: 'many objects subscribe to an event and every one of them is notified when it happens',
        Singleton: 'a class that allows exactly one instance; creating it again returns the same object',
        Decorator: 'wrapping a function to add behavior around it without touching its code',
        Adapter: 'wrapping an old object so it fits the method names the new code expects',
        Command: 'storing actions as objects so they can be queued, logged or undone',
        'Template Method': 'a base class fixes the skeleton of steps and subclasses fill in the details',
    };
    const PNAMES = Object.keys(PATTERNS);
    const SITUATIONS = {
        Factory: [
            'Your game must create a Goblin, a Dragon or a Troll depending on a word read from the level file.',
            'A function <code>make_shape("circle")</code> decides which shape class to build.',
            'One helper builds the right kind of notification (email, text or pop-up) from a settings string.',
            'Callers should write <code>make_animal("cat")</code> and never need to know the class name.',
            'A helper turns a file extension like <code>.csv</code> or <code>.json</code> into the right Reader object.',
            'A function returns a Car, Truck or Bike object based on the number of wheels.',
        ],
        Strategy: [
            'Sort a list of words by length one time and alphabetically another time, using the same sorting code.',
            'A calculator receives <code>add</code>, <code>subtract</code> or <code>multiply</code> as a function argument.',
            'A game enemy can be handed a different attack-style object at any moment.',
            'You pass <code>key=</code> to <code>sorted()</code> to say how items should be compared.',
            'A discount is sometimes 10% off and sometimes buy-one-get-one, chosen by passing in a function.',
            'A route planner accepts a "fastest" or "shortest" scoring function.',
        ],
        Observer: [
            'When a video is uploaded, every subscriber of the channel gets a message.',
            'Several screens must update whenever the score changes.',
            'A weather station notifies every display when the temperature changes.',
            'People follow a post and are all told when a comment is added.',
            'Many parts of the program register to be told when a button is clicked.',
            'An alarm tells every listener when the time is up.',
        ],
        Singleton: [
            'The game settings must exist exactly once, and every part of the program must see the same copy.',
            'There should be only one connection to the printer, shared by everyone.',
            'A logger that every module writes to; creating it twice must give the same object.',
            'A high-score board shared by all screens, with no duplicate boards allowed.',
            'Calling <code>Settings()</code> twice must return the very same object.',
            'A single sound-mixer object for the whole app.',
        ],
        Decorator: [
            'Add timing around a function without changing the function itself.',
            'Make any text-returning function SHOUT by wrapping it with <code>@shout</code>.',
            'Log every call to a function by wrapping it.',
            'Check that the user is logged in before a function runs, by wrapping it.',
            'Remember the results of a slow function without editing it.',
            'Add a retry to a function with <code>@retry</code>.',
        ],
        Adapter: [
            'Your app calls <code>.area()</code> but the old library only offers <code>compute_surface()</code>.',
            'A new printer class expects <code>print_page()</code> while the old code calls <code>output()</code>.',
            'Make an old sensor that reports Fahrenheit fit code that expects Celsius.',
            'Wrap a borrowed class so it answers the method names your code already uses.',
            'Like a plug converter: the same device, a different socket.',
            'Your code expects <code>speak()</code> but the imported class offers <code>make_sound()</code>.',
        ],
        Command: [
            'Store every edit in a text editor so the user can press Undo.',
            'Queue up actions for a robot and run them later one by one.',
            'Each menu click becomes an object with <code>run()</code> and <code>undo()</code>.',
            'A macro records keystrokes as objects and replays them.',
            'Keep a history list of moves in a board game so you can take one back.',
            'Buttons each hold an action object to run when pressed.',
        ],
        'Template Method': [
            'Every game runs start, play, finish, but each game fills in its own turn.',
            'A base Report class fixes the steps header, body, footer; subclasses write only their own body.',
            'All exports do open, write, close; the CSV and JSON subclasses only change write.',
            'A recipe base class with prepare, cook, serve; each dish overrides cook.',
            'A base class <code>play_game()</code> calls <code>start()</code>, <code>turn()</code> and <code>end()</code> in order.',
            'The skeleton of a test (setup, run, teardown) where subclasses provide run.',
        ],
    };
    const WHY = {
        Factory: 'One helper decides which class to build, so callers never need to know.',
        Strategy: 'The behavior is passed in, so the same code can run with different strategies.',
        Observer: 'Many subscribers are notified when one event happens.',
        Singleton: 'Exactly one instance exists and everyone shares it.',
        Decorator: 'Behavior is added around the function without changing its code.',
        Adapter: 'A wrapper translates the old method names into the ones the new code expects.',
        Command: 'Actions become objects, so they can be stored, replayed or undone.',
        'Template Method': 'The base class fixes the order of steps and subclasses fill in the details.',
    };

    const FACTS = [
        ['A design pattern is a tested, reusable solution to a problem programmers face again and again.', true, 'That is the definition: a known recipe other developers recognize.'],
        ['Patterns are code you copy and paste into every project.', false, 'They are ideas for how to structure classes, not code to copy.'],
        ['A factory is a function or method whose job is to create objects.', true, 'The rest of the code asks the factory and never worries about which class to build.'],
        ['The strategy pattern swaps behavior by passing in different functions or objects.', true, 'Same code, different strategy.'],
        ['Passing <code>key=</code> to <code>sorted()</code> is an example of the observer pattern.', false, 'It is the strategy pattern: you hand sorted() a strategy for comparing items.'],
        ['In the observer pattern, many objects subscribe and all get notified when something happens.', true, 'Like followers getting a post update.'],
        ['A singleton class can be created as many times as you like, giving different objects.', false, 'A singleton always returns the same single instance.'],
        ['A decorator adds behavior around a function without touching the function\'s own code.', true, 'The wrapper runs before and after the original function.'],
        ['An adapter changes the old class\'s code so it matches the new names.', false, 'An adapter wraps the old class; its code stays untouched.'],
        ['The command pattern stores actions as objects so they can be undone.', true, 'A history list of command objects makes Undo possible.'],
        ['In the template method pattern, the subclass decides the order of the steps.', false, 'The base class fixes the order; subclasses fill in the individual steps.'],
        ['Other developers instantly recognize a pattern when they see one.', true, 'Patterns are a shared language for designers.'],
        ['A factory means the caller must know exactly which class it is getting.', false, 'The whole point is that the caller does not need to know.'],
        ['A strategy can be a plain function, not only a class.', true, 'The lesson passes functions like add and multiply as strategies.'],
        ['The observer pattern needs the subscribers to be stored somewhere, such as a list.', true, 'The channel keeps a list so it can notify everyone.'],
        ['Two patterns can be combined in one program.', true, 'The boss task uses a factory that builds monsters holding strategy objects.'],
        ['<code>@shout</code> written above a function applies a decorator to it.', true, 'The @ syntax wraps the function with the decorator.'],
        ['A singleton is useful for something that should exist exactly once, like the game settings.', true, 'Everyone shares the one instance.'],
        ['An adapter is like a plug converter between two shapes of socket.', true, 'It lets two things that do not fit work together.'],
        ['A template method lets you change the skeleton by editing the base class only once.', true, 'All subclasses follow the same steps automatically.'],
    ];

    // ── Programs (checked by running python3) ────────────────────────────
    const outItem = (src, expect, sol, topic) => ({ q: `What does this program print?${HW.code(src)}`, topic, ans: HW.text(expect, null, { exact: true }), sol, _py: { src, expect } });
    const STRATS = { add: ['a + b', (a, b) => a + b], multiply: ['a * b', (a, b) => a * b], subtract: ['a - b', (a, b) => a - b], bigger: ['max(a, b)', (a, b) => Math.max(a, b)], smaller: ['min(a, b)', (a, b) => Math.min(a, b)], power: ['a ** b', (a, b) => a ** b] };
    const PROGRAMS = [
        rng => { const [[A, sa], [B, sb]] = rng.sample(ANIMALS, 2); const order = rng.bool() ? [[A, sa], [B, sb]] : [[B, sb], [A, sa]]; const src = `class ${A}:\n    def speak(self):\n        return "${sa}"\nclass ${B}:\n    def speak(self):\n        return "${sb}"\ndef make_animal(kind):\n    if kind == "${A.toLowerCase()}":\n        return ${A}()\n    return ${B}()\nprint(make_animal("${order[0][0].toLowerCase()}").speak())\nprint(make_animal("${order[1][0].toLowerCase()}").speak())`; return outItem(src, `${order[0][1]}\n${order[1][1]}`, `The factory decides which class to build from the word; "${A.toLowerCase()}" gives a ${A}, anything else a ${B}.`, 'factory'); },
        rng => { const a = rng.int(2, 9), b = rng.int(2, 9); const [s1, s2] = rng.sample(['add', 'multiply', 'subtract', 'bigger'], 2); const src = `def ${s1}(a, b):\n    return ${STRATS[s1][0]}\ndef ${s2}(a, b):\n    return ${STRATS[s2][0]}\ndef calculate(a, b, strategy):\n    return strategy(a, b)\nprint(calculate(${a}, ${b}, ${s1}))\nprint(calculate(${a}, ${b}, ${s2}))`; return outItem(src, `${STRATS[s1][1](a, b)}\n${STRATS[s2][1](a, b)}`, `calculate() runs whichever strategy it is handed: ${s1} gives ${STRATS[s1][1](a, b)}, ${s2} gives ${STRATS[s2][1](a, b)}.`, 'strategy'); },
        rng => { const subs = rng.sample(NAMES, rng.pick([2, 3])); const src = `class Channel:\n    def __init__(self):\n        self.subscribers = []\n    def subscribe(self, name):\n        self.subscribers.append(name)\n    def upload(self):\n        return [name + " notified" for name in self.subscribers]\nchannel = Channel()\n${subs.map(n => `channel.subscribe("${n}")`).join('\n')}\nprint(channel.upload())`; return outItem(src, `[${subs.map(n => `'${n} notified'`).join(', ')}]`, 'Observer: every subscriber in the list is notified when the upload happens.', 'observer'); },
        rng => { const v0 = rng.int(1, 5), v1 = rng.int(6, 10); const src = `class Settings:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n            cls._instance.volume = ${v0}\n        return cls._instance\na = Settings()\nb = Settings()\na.volume = ${v1}\nprint(b.volume)\nprint(a is b)`; return outItem(src, `${v1}\nTrue`, 'Singleton: both calls return the same instance, so a change through a is seen through b.', 'singleton'); },
        rng => { const g = rng.pick(['hello', 'welcome', 'good morning', 'hi']), n = rng.pick(NAMES).toLowerCase(); const src = `def shout(func):\n    def wrapper(*args):\n        return func(*args).upper() + "!"\n    return wrapper\n@shout\ndef greet(name):\n    return f"${g} {name}"\nprint(greet("${n}"))`; return outItem(src, `${g.toUpperCase()} ${n.toUpperCase()}!`, 'The decorator wraps greet(): the wrapper calls the original, then uppercases the result and adds "!".', 'decorator'); },
        rng => { const v = rng.int(10, 99); const src = `class OldShape:\n    def compute_surface(self):\n        return ${v}\nclass ShapeAdapter:\n    def __init__(self, old_shape):\n        self.old_shape = old_shape\n    def area(self):\n        return self.old_shape.compute_surface()\nprint(ShapeAdapter(OldShape()).area())`; return outItem(src, String(v), 'The adapter offers area() and passes the call on to the old compute_surface().', 'adapter'); },
        rng => { const [w1, w2] = rng.pick([['Hello', ' World'], ['Good', ' Day'], ['Big', ' Cat'], ['Blue', ' Sky']]); const src = `class AddText:\n    def __init__(self, text):\n        self.text = text\n    def run(self, doc):\n        return doc + self.text\n    def undo(self, doc):\n        return doc[:-len(self.text)]\ndoc, history = "", []\nfor command in [AddText("${w1}"), AddText("${w2}")]:\n    doc = command.run(doc)\n    history.append(command)\ndoc = history.pop().undo(doc)\nprint(doc)`; return outItem(src, w1, `Both commands run ("${w1}${w2}"), then the last command is popped from the history and undone, removing "${w2.trim()}".`, 'command'); },
        rng => { const games = rng.sample([['Chess', 'Move a knight'], ['Tag', 'Run away!'], ['Cards', 'Draw a card'], ['Darts', 'Throw a dart']], 2); const src = `class Game:\n    def play_game(self):\n        print(type(self).__name__ + " starting")\n        self.turn()\n        print(type(self).__name__ + " over")\n${games.map(([g, t]) => `class ${g}(Game):\n    def turn(self): print("${t}")`).join('\n')}\n${games.map(([g]) => `${g}().play_game()`).join('\n')}`; return outItem(src, games.map(([g, t]) => `${g} starting\n${t}\n${g} over`).join('\n'), 'Template method: play_game() fixes the three steps and each subclass fills in its own turn().', 'template'); },
        rng => { const words = rng.sample(['fig', 'apple', 'kiwi', 'banana', 'pear', 'cherry', 'plum', 'melon', 'date'], 3); const byLen = words.slice().sort((a, b) => a.length - b.length); const src = `words = [${words.map(w => `"${w}"`).join(', ')}]\nprint(sorted(words, key=len))\nprint(sorted(words))`; return outItem(src, `[${byLen.map(w => `'${w}'`).join(', ')}]\n[${words.slice().sort().map(w => `'${w}'`).join(', ')}]`, 'key=len is a strategy for comparing: the first sort orders by length, the second alphabetically.', 'sortedkey'); },
    ];

    const fillItem = (shown, filled, blank, expect, sol, topic, accept) => ({
        q: `Fill in the blank so the program prints ${HW.c(expect.split('\n')[0])}${expect.includes('\n') ? ' (and the lines after it)' : ''}.${HW.code(shown)}`, topic,
        ans: HW.text(blank, accept || null, { exact: true, lines: 1 }), sol, _py: { src: filled, expect, fill: true, noKey: true },
    });
    const FILLS = [
        rng => { const a = rng.int(2, 9), b = rng.int(2, 9); const s = rng.pick(['add', 'multiply', 'subtract']); const base = `def ${s}(a, b):\n    return ${STRATS[s][0]}\ndef calculate(a, b, strategy):\n    return BLANK(a, b)\nprint(calculate(${a}, ${b}, ${s}))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'strategy'), 'strategy', String(STRATS[s][1](a, b)), 'calculate() must call the strategy it was handed, not any particular function.', 'fill-strategy'); },
        rng => { const [[A, sa], [B, sb]] = rng.sample(ANIMALS, 2); const base = `class ${A}:\n    def speak(self):\n        return "${sa}"\nclass ${B}:\n    def speak(self):\n        return "${sb}"\ndef make_animal(kind):\n    if kind == "${A.toLowerCase()}":\n        return BLANK()\n    return ${B}()\nprint(make_animal("${A.toLowerCase()}").speak())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', A), A, sa, `For "${A.toLowerCase()}" the factory must build a ${A}, which says ${sa}.`, 'fill-factory'); },
        rng => { const subs = rng.sample(NAMES, 2); const base = `class Channel:\n    def __init__(self):\n        self.subscribers = []\n    def subscribe(self, name):\n        self.subscribers.BLANK(name)\n    def upload(self):\n        return [n + " notified" for n in self.subscribers]\nc = Channel()\n${subs.map(n => `c.subscribe("${n}")`).join('\n')}\nprint(c.upload())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'append'), 'append', `[${subs.map(n => `'${n} notified'`).join(', ')}]`, 'subscribe() adds the name to the list of subscribers with append().', 'fill-observer'); },
        rng => { const n = rng.pick(NAMES).toLowerCase(); const base = `def shout(func):\n    def wrapper(name):\n        return func(name).upper() + "!"\n    return BLANK\n@shout\ndef greet(name):\n    return "hi " + name\nprint(greet("${n}"))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'wrapper'), 'wrapper', `HI ${n.toUpperCase()}!`, 'A decorator returns the wrapper function, which replaces the original.', 'fill-decorator'); },
        rng => { const v = rng.int(1, 9); const base = `class Settings:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is BLANK:\n            cls._instance = super().__new__(cls)\n            cls._instance.volume = ${v}\n        return cls._instance\nprint(Settings() is Settings())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'None'), 'None', 'True', 'The instance is created only the first time, while _instance is still None.', 'fill-singleton'); },
        rng => { const v = rng.int(10, 99); const base = `class OldShape:\n    def compute_surface(self):\n        return ${v}\nclass ShapeAdapter:\n    def __init__(self, old):\n        self.old = old\n    def area(self):\n        return self.old.BLANK()\nprint(ShapeAdapter(OldShape()).area())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'compute_surface'), 'compute_surface', String(v), 'The adapter\'s area() must call the old object\'s real method, compute_surface().', 'fill-adapter'); },
        rng => { const [w1, w2] = rng.pick([['Hello', ' World'], ['Good', ' Day'], ['Big', ' Cat']]); const base = `class AddText:\n    def __init__(self, text):\n        self.text = text\n    def run(self, doc):\n        return doc + self.text\n    def undo(self, doc):\n        return doc[:-len(self.text)]\nhistory = [AddText("${w1}"), AddText("${w2}")]\ndoc = "${w1}${w2}"\ndoc = history.BLANK().undo(doc)\nprint(doc)`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'pop'), 'pop', w1, 'pop() takes the most recent command off the history so it can be undone.', 'fill-command'); },
        rng => { const [g, t] = rng.pick([['Chess', 'Move a knight'], ['Tag', 'Run away!'], ['Cards', 'Draw a card']]); const base = `class Game:\n    def play_game(self):\n        print("start")\n        self.BLANK()\n        print("over")\nclass ${g}(Game):\n    def turn(self):\n        print("${t}")\n${g}().play_game()`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'turn'), 'turn', `start\n${t}\nover`, 'The base class calls turn(), the step that each subclass fills in.', 'fill-template'); },
        rng => { const words = rng.sample(['fig', 'apple', 'kiwi', 'banana', 'pear', 'cherry'], 3); const byLen = words.slice().sort((a, b) => a.length - b.length); const base = `words = [${words.map(w => `"${w}"`).join(', ')}]\nprint(sorted(words, key=BLANK))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'len'), 'len', `[${byLen.map(w => `'${w}'`).join(', ')}]`, 'key=len tells sorted() to compare the words by their length: the strategy pattern.', 'fill-len'); },
        rng => { const a = rng.int(2, 9), b = rng.int(2, 9); const [s1, s2] = rng.sample(['add', 'multiply', 'subtract'], 2); const base = `def ${s1}(a, b):\n    return ${STRATS[s1][0]}\ndef ${s2}(a, b):\n    return ${STRATS[s2][0]}\ndef calculate(a, b, strategy):\n    return strategy(a, b)\nprint(calculate(${a}, ${b}, BLANK))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', s2), s2, String(STRATS[s2][1](a, b)), `Only ${s2} turns ${a} and ${b} into ${STRATS[s2][1](a, b)}, so that strategy is passed in.`, 'fill-which'); },
    ];

    // ── Code → pattern ───────────────────────────────────────────────────
    const CODE = {
        Factory: [
            rng => { const [[A], [B]] = rng.sample(ANIMALS, 2); return `def make_pet(kind):\n    if kind == "${A.toLowerCase()}":\n        return ${A}()\n    return ${B}()`; },
            rng => { const [a, b] = rng.sample(['Circle', 'Square', 'Triangle', 'Star'], 2); return `def make_shape(name):\n    shapes = {"${a.toLowerCase()}": ${a}, "${b.toLowerCase()}": ${b}}\n    return shapes[name]()`; },
        ],
        Strategy: [
            rng => { const s = rng.pick(['add', 'multiply', 'subtract']); return `def calculate(a, b, strategy):\n    return strategy(a, b)\nprint(calculate(${rng.int(2, 9)}, ${rng.int(2, 9)}, ${s}))`; },
            rng => { const k = rng.pick(['len', 'str.lower', 'abs']); return `items = ${k === 'abs' ? '[-3, 1, -2]' : '["Pear", "fig", "Apple"]'}\nprint(sorted(items, key=${k}))`; },
        ],
        Observer: [
            rng => { const e = rng.pick(['upload', 'post', 'ring', 'update']); return `class ${rng.pick(['Channel', 'Blog', 'Bell', 'Score'])}:\n    def subscribe(self, name):\n        self.subscribers.append(name)\n    def ${e}(self):\n        return [n + " notified" for n in self.subscribers]`; },
            rng => `class Button:\n    def on_click(self, listener):\n        self.listeners.append(listener)\n    def click(self):\n        for listener in self.listeners:\n            listener()`,
        ],
        Singleton: [
            rng => `class ${rng.pick(['Settings', 'Logger', 'Mixer', 'Printer'])}:\n    _instance = None\n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n        return cls._instance`,
            rng => { const c = rng.pick(['Settings', 'Logger', 'Mixer']); return `a = ${c}()\nb = ${c}()\nprint(a is b)   # True: always the same object`; },
        ],
        Decorator: [
            rng => { const d = rng.pick(['shout', 'log_call', 'timed', 'retry']); return `def ${d}(func):\n    def wrapper(*args):\n        print("calling", func.__name__)\n        return func(*args)\n    return wrapper`; },
            rng => { const d = rng.pick(['shout', 'log_call', 'timed']); return `@${d}\ndef greet(name):\n    return "hello " + name`; },
        ],
        Adapter: [
            rng => { const o = rng.pick(['compute_surface', 'output', 'make_sound']); const n = { compute_surface: 'area', output: 'print_page', make_sound: 'speak' }[o]; return `class Adapter:\n    def __init__(self, old):\n        self.old = old\n    def ${n}(self):\n        return self.old.${o}()`; },
            rng => `class CelsiusAdapter:\n    def __init__(self, sensor):\n        self.sensor = sensor\n    def read(self):\n        return (self.sensor.read_f() - 32) * 5 / 9`,
        ],
        Command: [
            rng => { const t = rng.pick(['AddText', 'MovePiece', 'PaintPixel']); return `class ${t}:\n    def run(self, doc):\n        ...\n    def undo(self, doc):\n        ...\nhistory.append(${t}(...))`; },
            rng => `for command in queue:\n    command.run()\nlast = history.pop()\nlast.undo()`,
        ],
        'Template Method': [
            rng => { const s = rng.pick([['start', 'turn', 'end'], ['header', 'body', 'footer'], ['prepare', 'cook', 'serve']]); return `class Base:\n    def run(self):\n        self.${s[0]}()\n        self.${s[1]}()\n        self.${s[2]}()\n    def ${s[1]}(self):\n        raise NotImplementedError`; },
            rng => { const [g, t] = rng.pick([['Chess', 'Move a knight'], ['Tag', 'Run away!'], ['CsvExport', 'write rows']]); return `class ${g}(Base):\n    def ${g === 'CsvExport' ? 'write' : 'turn'}(self):\n        print("${t}")   # only this step differs`; },
        ],
    };

    // ── Level 3 ──────────────────────────────────────────────────────────
    const FACTORY_SETS = [
        ['make_animal', 'speak', rng => rng.sample(ANIMALS, 2).map(([c, s]) => [c, `"${s}"`])],
        ['make_shape', 'sides', rng => rng.sample([['Triangle', 3], ['Square', 4], ['Pentagon', 5], ['Hexagon', 6]], 2)],
        ['make_vehicle', 'wheels', rng => rng.sample([['Bike', 2], ['Car', 4], ['Truck', 6], ['Trike', 3]], 2)],
    ];

    HW.register({
        id: 'python/arch-patterns',
        subject: 'Python', icon: '🎨', title: 'Design Patterns',
        page: 'python/arch-patterns.html',
        color: '#862e9c',
        reminder: 'A pattern is a reusable design idea, not copy-paste code. Factory: a helper that creates objects for you. Strategy: swap behavior by passing in functions or objects. Observer: notify every subscriber when an event happens.',
        practice: [
            {
                id: 'match', name: 'Match the pattern to the situation', level: 1,
                directions: 'Which design pattern fits the situation?',
                gen(rng) {
                    const p = rng.pick(PNAMES), s = rng.pick(SITUATIONS[p]);
                    const q = rng.pick([s, `${s} Which pattern is this?`]);
                    return { q, topic: s, ans: HW.mc(rng, p, rng.sample(PNAMES.filter(x => x !== p), 3), { inline: true }), sol: WHY[p] };
                },
            },
            {
                id: 'define', name: 'What does the pattern do?', level: 1,
                directions: 'Match each pattern with what it does.',
                gen(rng) {
                    const p = rng.pick(PNAMES), others = rng.sample(PNAMES.filter(x => x !== p), 3);
                    if (rng.bool()) {
                        const q = rng.pick([`Which pattern means ${PATTERNS[p]}?`, `Name the pattern: ${PATTERNS[p]}.`, `${HW.cap(PATTERNS[p])}. Which pattern is being described?`]);
                        return { q, topic: 'def-' + p, ans: HW.mc(rng, p, others, { inline: true }), sol: `${p}: ${PATTERNS[p]}.` };
                    }
                    const q = rng.pick([`What does the <b>${p}</b> pattern do?`, `Which description fits the <b>${p}</b> pattern?`, `<b>${p}</b> means…`]);
                    return { q, topic: 'def-' + p, ans: HW.mc(rng, HW.cap(PATTERNS[p]), others.map(o => HW.cap(PATTERNS[o]))), sol: WHY[p] };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 1,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.4)) {
                        const [ex, right] = rng.pick([['passing <code>key=len</code> to <code>sorted()</code>', 'Strategy'], ['a <code>make_animal(kind)</code> helper that returns a Dog or a Cat', 'Factory'], ['a channel that notifies every subscriber on upload', 'Observer'], ['<code>Settings()</code> always returning the same object', 'Singleton'], ['wrapping a function with <code>@shout</code>', 'Decorator'], ['a wrapper that offers <code>area()</code> by calling the old <code>compute_surface()</code>', 'Adapter'], ['keeping a history of action objects so you can undo', 'Command'], ['a base class that runs start, turn and end in order', 'Template Method']]);
                        const claim = rng.bool() ? right : rng.pick(PNAMES.filter(p => p !== right));
                        return { q: `${HW.cap(ex)} is an example of the ${claim} pattern.`, topic: 'ex-' + right, ans: HW.tf(claim === right), sol: claim === right ? WHY[right] : `This is the ${right} pattern: ${WHY[right].charAt(0).toLowerCase()}${WHY[right].slice(1)}` };
                    }
                    const [s, t, why] = rng.pick(FACTS);
                    return { q: s, topic: s, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'output', name: 'What does it print?', level: 2,
                directions: 'Read the program and write exactly what it prints.',
                gen(rng) { return rng.pick(PROGRAMS)(rng); },
            },
            {
                id: 'fill', name: 'Fill in the missing piece', level: 2,
                directions: 'Write the word that belongs in the blank.',
                gen(rng) { return rng.pick(FILLS)(rng); },
            },
            {
                id: 'which-pattern', name: 'Name the pattern in the code', level: 2,
                directions: 'Which design pattern does the code show?',
                gen(rng) {
                    const p = rng.pick(PNAMES);
                    const src = rng.pick(CODE[p])(rng);
                    return { q: HW.code(src), topic: 'code-' + p, ans: HW.mc(rng, p, rng.sample(PNAMES.filter(x => x !== p), 3), { inline: true }), sol: WHY[p] };
                },
            },
            {
                id: 'strategy-call', name: 'Run the strategy', level: 2,
                directions: 'Using these strategy functions, what does the call return?',
                gen(rng) {
                    const names = rng.sample(Object.keys(STRATS), 3);
                    const a = rng.int(2, 9), b = rng.int(2, 5);
                    const use = rng.pick(names);
                    const val = STRATS[use][1](a, b);
                    const src = `${names.map(n => `def ${n}(a, b):\n    return ${STRATS[n][0]}`).join('\n')}\ndef calculate(a, b, strategy):\n    return strategy(a, b)`;
                    return { q: `${HW.code(src)}What does ${HW.c(`calculate(${a}, ${b}, ${use})`)} return?`, topic: use, ans: HW.text(String(val)), sol: `The strategy ${use} is applied to ${a} and ${b}: ${STRATS[use][0].replace(/a/g, a).replace(/b/g, b)} = ${val}.`, _py: { src: `${src}\nprint(calculate(${a}, ${b}, ${use}))`, expect: String(val), fill: true } };
                },
            },
            {
                id: 'sorted-key', name: 'A strategy for sorted()', level: 2,
                directions: 'key= hands sorted() a strategy for comparing items. Write exactly what is printed.',
                gen(rng) {
                    const kind = rng.pick(['len', 'lower', 'abs', 'maxlen']);
                    if (kind === 'len' || kind === 'maxlen') {
                        const pool = ['fig', 'kiwi', 'apple', 'banana', 'pear', 'cherry', 'plum', 'melon', 'date', 'grape', 'lime'];
                        let words;
                        do { words = rng.sample(pool, 3); } while (new Set(words.map(w => w.length)).size < 3);
                        const byLen = words.slice().sort((a, b) => a.length - b.length);
                        if (kind === 'len') { const src = `words = [${words.map(w => `"${w}"`).join(', ')}]\nprint(sorted(words, key=len))`; const exp = `[${byLen.map(w => `'${w}'`).join(', ')}]`; return { q: `What does this print?${HW.code(src)}`, topic: 'len', ans: HW.text(exp, null, { exact: true }), sol: 'key=len compares the words by length, shortest first.', _py: { src, expect: exp } }; }
                        const src = `words = [${words.map(w => `"${w}"`).join(', ')}]\nprint(max(words, key=len))`; const exp = byLen[2];
                        return { q: `What does this print?${HW.code(src)}`, topic: 'maxlen', ans: HW.text(exp, null, { exact: true }), sol: 'max() with key=len picks the longest word; the strategy says how to compare.', _py: { src, expect: exp } };
                    }
                    if (kind === 'lower') {
                        const words = rng.sample(['Pear', 'fig', 'Apple', 'kiwi', 'Mango', 'date', 'Lime'], 3);
                        const sorted = words.slice().sort((a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : 1));
                        const src = `words = [${words.map(w => `"${w}"`).join(', ')}]\nprint(sorted(words, key=str.lower))`; const exp = `[${sorted.map(w => `'${w}'`).join(', ')}]`;
                        return { q: `What does this print?${HW.code(src)}`, topic: 'lower', ans: HW.text(exp, null, { exact: true }), sol: 'key=str.lower compares lowercase copies, so capitals do not jump to the front.', _py: { src, expect: exp } };
                    }
                    let nums; do { nums = rng.sample([-9, -7, -5, -4, -2, 1, 3, 6, 8], 4); } while (new Set(nums.map(Math.abs)).size < 4);
                    const sorted = nums.slice().sort((a, b) => Math.abs(a) - Math.abs(b));
                    const src = `nums = [${nums.join(', ')}]\nprint(sorted(nums, key=abs))`; const exp = `[${sorted.join(', ')}]`;
                    return { q: `What does this print?${HW.code(src)}`, topic: 'abs', ans: HW.text(exp, null, { exact: true }), sol: 'key=abs compares the numbers by distance from zero, ignoring the sign.', _py: { src, expect: exp } };
                },
            },
            {
                id: 'write-factory', name: 'Write a factory', level: 3,
                directions: 'Write the classes and the factory function, then use the factory so the caller never names a class.',
                gen(rng) {
                    const [fn, m, pick] = rng.pick(FACTORY_SETS);
                    const [[A, va], [B, vb]] = pick(rng);
                    const kindA = A.toLowerCase(), kindB = B.toLowerCase();
                    return {
                        q: `Write classes ${HW.c(A)} and ${HW.c(B)}, each with a method ${HW.c(m + '()')} returning ${HW.c(String(va))} and ${HW.c(String(vb))}. Then write ${HW.c(`${fn}(kind)`)} that returns the right object for ${HW.c(`"${kindA}"`)} or ${HW.c(`"${kindB}"`)}, and print ${HW.c(`${fn}("${kindB}").${m}()`)}.`,
                        topic: fn + A + B,
                        ans: HW.open(HW.code(`class ${A}:\n    def ${m}(self):\n        return ${va}\nclass ${B}:\n    def ${m}(self):\n        return ${vb}\ndef ${fn}(kind):\n    if kind == "${kindA}":\n        return ${A}()\n    if kind == "${kindB}":\n        return ${B}()\nprint(${fn}("${kindB}").${m}())`), ['Both classes have the same method name', 'The factory chooses the class from the word', `The last line prints ${String(vb).replace(/"/g, '')}`], { lines: 9, grid: true }),
                        _py: { src: `class ${A}:\n    def ${m}(self):\n        return ${va}\nclass ${B}:\n    def ${m}(self):\n        return ${vb}\ndef ${fn}(kind):\n    if kind == "${kindA}":\n        return ${A}()\n    if kind == "${kindB}":\n        return ${B}()\nprint(${fn}("${kindB}").${m}())`, expect: String(vb).replace(/"/g, '') },
                    };
                },
            },
            {
                id: 'write-pattern', name: 'Build the pattern', level: 3,
                directions: 'Write the small program described. Keep it short and clear.',
                gen(rng) {
                    const kind = rng.pick(['strategy', 'observer', 'decorator']);
                    if (kind === 'strategy') {
                        const [s1, s2] = rng.sample(['add', 'multiply', 'subtract', 'bigger'], 2), a = rng.int(2, 9), b = rng.int(2, 9);
                        const model = `def ${s1}(a, b):\n    return ${STRATS[s1][0]}\ndef ${s2}(a, b):\n    return ${STRATS[s2][0]}\ndef calculate(a, b, strategy):\n    return strategy(a, b)\nprint(calculate(${a}, ${b}, ${s1}))\nprint(calculate(${a}, ${b}, ${s2}))`;
                        return { q: `Strategy: write ${HW.c(`${s1}(a, b)`)} and ${HW.c(`${s2}(a, b)`)}, then ${HW.c('calculate(a, b, strategy)')} that runs whichever function it is handed. Call it with ${a} and ${b} both ways and print the results (${STRATS[s1][1](a, b)} then ${STRATS[s2][1](a, b)}).`, topic: 'w-strategy', ans: HW.open(HW.code(model), ['calculate() calls the strategy parameter', 'Each strategy is passed in by name, without parentheses', 'Two different results from the same calculate()'], { lines: 8, grid: true }), _py: { src: model, expect: `${STRATS[s1][1](a, b)}\n${STRATS[s2][1](a, b)}`, noKey: true } };
                    }
                    if (kind === 'observer') {
                        const subs = rng.sample(NAMES, 2), cls = rng.pick(['VideoChannel', 'NewsFeed', 'GameLobby']), ev = rng.pick(['upload', 'post', 'start']);
                        const model = `class ${cls}:\n    def __init__(self):\n        self.subscribers = []\n    def subscribe(self, name):\n        self.subscribers.append(name)\n    def ${ev}(self):\n        return [n + " notified" for n in self.subscribers]\nc = ${cls}()\nc.subscribe("${subs[0]}")\nc.subscribe("${subs[1]}")\nprint(c.${ev}())`;
                        return { q: `Observer: write ${HW.c(cls)} with a list of subscribers, ${HW.c('subscribe(name)')} and ${HW.c(`${ev}()`)} that returns a list like ${HW.c(`['${subs[0]} notified', '${subs[1]} notified']`)}. Subscribe ${subs[0]} and ${subs[1]}, then print ${HW.c(`${ev}()`)}.`, topic: 'w-observer', ans: HW.open(HW.code(model), ['Subscribers are kept in a list', 'subscribe() appends; the event loops over every subscriber', 'Prints both names with " notified"'], { lines: 9, grid: true }), _py: { src: model, expect: `['${subs[0]} notified', '${subs[1]} notified']`, noKey: true } };
                    }
                    const n = rng.pick(NAMES).toLowerCase(), g = rng.pick(['hello', 'welcome', 'hi']);
                    const model = `def shout(func):\n    def wrapper(name):\n        return func(name).upper() + "!"\n    return wrapper\n@shout\ndef greet(name):\n    return "${g} " + name\nprint(greet("${n}"))`;
                    return { q: `Decorator: write ${HW.c('@shout')} that makes any text-returning function give its result in CAPITALS with ${HW.c('!')} added. Decorate ${HW.c('greet(name)')} (which returns ${HW.c(`"${g} " + name`)}) and print ${HW.c(`greet("${n}")`)} → ${HW.c(`${g.toUpperCase()} ${n.toUpperCase()}!`)}.`, topic: 'w-decorator', ans: HW.open(HW.code(model), ['shout(func) defines and returns a wrapper', 'The wrapper calls func, then changes the result', 'greet() itself is not edited'], { lines: 8, grid: true }), _py: { src: model, expect: `${g.toUpperCase()} ${n.toUpperCase()}!`, noKey: true } };
                },
            },
            {
                id: 'design', name: 'Choose a pattern and explain', level: 3,
                directions: 'Name the pattern you would use and explain in one or two sentences why it fits.',
                gen(rng) {
                    const p = rng.pick(PNAMES), s = rng.pick(SITUATIONS[p]);
                    return { q: s, topic: s, ans: HW.open(`${p} — ${WHY[p]}`, [`Names the ${p} pattern`, 'Says what problem the pattern solves here', 'Mentions how the code would be structured (function, class or list involved)'], { lines: 3 }) };
                },
            },
        ],
        assignment: [['match', 7], ['define', 4], ['tf', 4], ['output', 7], ['fill', 5], ['which-pattern', 5], ['strategy-call', 4], ['sorted-key', 4], ['write-factory', 3], ['write-pattern', 3], ['design', 4]],
    });
})();
