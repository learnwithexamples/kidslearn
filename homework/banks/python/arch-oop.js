/* Homework: Objects & Classes — python/arch-oop.html
   Class vs object, __init__, self, attributes vs methods, class vs instance variables, @classmethod / @staticmethod,
   @property, inheritance, overriding, super(), polymorphism, dunder methods (__str__, __add__), dataclasses, composition. */
(function () {
    'use strict';

    // ── Animal classes used by most templates ────────────────────────────
    const CLASSES = [
        { cls: 'Dog', obj: 'rex', names: ['Rex', 'Fido', 'Buddy', 'Luna'], attr2: 'age', nums: [2, 9], method: 'bark', says: 'says Woof!', method2: 'sit', does: 'sits down', shared: ['species', '"Canis familiaris"'], child: 'Puppy', childDoes: ['play', 'wags its tail!'] },
        { cls: 'Cat', obj: 'misty', names: ['Misty', 'Tom', 'Pepper', 'Mochi'], attr2: 'lives', nums: [5, 9], method: 'meow', says: 'says Meow!', method2: 'nap', does: 'curls up', shared: ['species', '"Felis catus"'], child: 'Kitten', childDoes: ['pounce', 'leaps at the yarn!'] },
        { cls: 'Robot', obj: 'bot', names: ['Bolt', 'Gizmo', 'Zed', 'Pixel'], attr2: 'battery', nums: [10, 99], method: 'beep', says: 'says Beep!', method2: 'charge', does: 'is charging', shared: ['maker', '"Botworks"'], child: 'Drone', childDoes: ['fly', 'lifts off!'] },
        { cls: 'Parrot', obj: 'polly', names: ['Polly', 'Kiwi', 'Mango', 'Rio'], attr2: 'age', nums: [1, 40], method: 'talk', says: 'says Hello!', method2: 'fly', does: 'flaps away', shared: ['species', '"Psittacus"'], child: 'Chick', childDoes: ['chirp', 'chirps loudly!'] },
        { cls: 'Cow', obj: 'daisy', names: ['Daisy', 'Bella', 'Molly', 'Rosie'], attr2: 'weight', nums: [400, 800], method: 'moo', says: 'says Moo!', method2: 'graze', does: 'eats grass', shared: ['species', '"Bos taurus"'], child: 'Calf', childDoes: ['skip', 'skips about!'] },
        { cls: 'Duck', obj: 'donna', names: ['Donna', 'Puddles', 'Waddles', 'Quackers'], attr2: 'feathers', nums: [100, 999], method: 'quack', says: 'says Quack!', method2: 'swim', does: 'paddles off', shared: ['species', '"Anas"'], child: 'Duckling', childDoes: ['follow', 'waddles after mum!'] },
        { cls: 'Owl', obj: 'hoots', names: ['Hoots', 'Athena', 'Olive', 'Wren'], attr2: 'age', nums: [1, 20], method: 'hoot', says: 'says Hoot!', method2: 'hunt', does: 'swoops down', shared: ['species', '"Strix"'], child: 'Owlet', childDoes: ['blink', 'blinks slowly!'] },
        { cls: 'Frog', obj: 'freddy', names: ['Freddy', 'Pip', 'Lily', 'Hopper'], attr2: 'jumps', nums: [3, 50], method: 'croak', says: 'says Ribbit!', method2: 'hop', does: 'jumps away', shared: ['species', '"Rana"'], child: 'Tadpole', childDoes: ['wiggle', 'wiggles its tail!'] },
    ];
    const animalOf = c => (c.cls === 'Robot' ? CLASSES[0] : c);   // Animal-parent templates should not star a Robot
    const NAMES = ['Mia', 'Leo', 'Zoe', 'Ana', 'Ben', 'Ada', 'Omar', 'Priya', 'Noah', 'Sofia', 'Kai', 'Theo'];
    const TITLES = ['Moon Garden', 'The Lost Kite', 'Robot Summer', 'Sea of Stars', 'Paper Dragons', 'The Quiet Hill'];
    const AUTHORS = ['Ana Reyes', 'Kai Moon', 'Zoe Hart', 'Omar Vale', 'Lena Frost'];

    const basicClass = c => `class ${c.cls}:\n    def __init__(self, name, ${c.attr2}):\n        self.name = name\n        self.${c.attr2} = ${c.attr2}\n    def ${c.method}(self):\n        return self.name + " ${c.says}"`;
    const twoMethods = c => `${basicClass(c)}\n    def ${c.method2}(self):\n        return self.name + " ${c.does}"`;
    const sharedClass = c => `class ${c.cls}:\n    ${c.shared[0]} = ${c.shared[1]}\n    def __init__(self, name):\n        self.name = name`;

    // ── Vocabulary (level 1) ─────────────────────────────────────────────
    const VOCAB = [
        (c, n, rng) => ({ q: `In ${HW.c(`${c.obj} = ${c.cls}("${n}", ${rng.int(...c.nums)})`)}, what is ${HW.c(c.cls)}?`, a: 'the class (the blueprint)', w: ['an object (an instance)', 'a method', 'an attribute'], sol: `${c.cls} is the blueprint; calling it builds an object.` }),
        (c, n, rng) => ({ q: `In ${HW.c(`${c.obj} = ${c.cls}("${n}", ${rng.int(...c.nums)})`)}, what is ${HW.c(c.obj)}?`, a: 'an object (an instance)', w: ['the class (the blueprint)', 'a method', 'an attribute'], sol: `${c.obj} is a real thing built from the ${c.cls} blueprint: an object, also called an instance.` }),
        c => ({ q: `In ${HW.c(`${c.obj}.name`)}, what is ${HW.c('name')}?`, a: 'an attribute (data)', w: ['a method (an action)', 'the class', 'the constructor'], sol: 'Attributes are the data stored on an object; you reach them with a dot and no parentheses.' }),
        c => ({ q: `In ${HW.c(`${c.obj}.${c.method}()`)}, what is ${HW.c(c.method)}?`, a: 'a method (an action)', w: ['an attribute (data)', 'the class', 'an instance'], sol: 'Methods are the actions an object can do; the parentheses call it.' }),
        (c, n) => ({ q: `Which method runs automatically the moment ${HW.c(`${c.cls}("${n}")`)} creates an object?`, a: HW.c('__init__'), w: [HW.c(c.method), HW.c('self'), HW.c('__str__')], sol: '<code>__init__</code> is the constructor: it runs on creation and sets up the starting data.' }),
        c => ({ q: `Inside a method of ${HW.c(c.cls)}, what does ${HW.c('self')} mean?`, a: 'this particular object', w: ['the class itself', 'the parent class', 'a global variable'], sol: `self is "this particular ${c.cls.toLowerCase()}", so each object's data stays tied to itself.` }),
        c => ({ q: `${HW.c(c.cls)} is a class. Which comparison from the lesson fits a class best?`, a: 'a blueprint or house plan', w: ['one real house built from the plan', 'a list of houses', 'the builder'], sol: 'A class is the plan; each object is a real thing built from it.' }),
        c => ({ q: `${HW.c(`${c.obj} = ${c.cls}()`)} and ${HW.c(`${c.obj}2 = ${c.cls}()`)} create two objects. Another word for an object is…`, a: 'an instance', w: ['a class', 'a method', 'a module'], sol: 'Object and instance mean the same thing: one real thing built from the class.' }),
    ];

    // ── Which concept? ───────────────────────────────────────────────────
    const CONCEPTS = {
        Inheritance: 'The child class gets all the parent\'s powers for free by naming the parent in parentheses.',
        'Overriding a method': 'The child class defines a method with the same name to change what it does.',
        Polymorphism: 'Different classes answer the same method call their own way: one loop, many behaviors.',
        Encapsulation: 'The data is kept behind a guard (a leading underscore plus a checked setter), so silly values are rejected.',
        Composition: 'One object is built from another ("has-a"), instead of inheriting from it ("is-a").',
        'Operator overloading': 'A dunder method such as <code>__add__</code> makes <code>+</code> work on your own objects.',
        'A class variable': 'It is defined in the class body, outside <code>__init__</code>, so every object shares it.',
        'A class method': '<code>@classmethod</code> receives the class as <code>cls</code> and is great for building objects in a special way.',
        'A static method': '<code>@staticmethod</code> is a helper that lives in the class but needs no object and no <code>self</code>.',
        'A property': '<code>@property</code> lets a computed or guarded value be used with plain attribute syntax, no parentheses.',
    };
    const CONCEPT_SNIPPETS = {
        Inheritance: c => `class ${c.child}(${c.cls}):\n    pass`,
        'Overriding a method': c0 => { const c = animalOf(c0); return `class ${c.cls}:\n    def speak(self):\n        return "..."\nclass ${c.child}(${c.cls}):\n    def speak(self):\n        return "${c.says.replace('says ', '')}"`; },
        Polymorphism: (c0, d0) => { const c = animalOf(c0), d = animalOf(d0); return `for animal in [${c.cls}(), ${c.cls === d.cls ? CLASSES[1].cls : d.cls}()]:\n    print(animal.speak())`; },
        Encapsulation: c => `class Thermostat:\n    def set_temperature(self, value):\n        if 5 <= value <= 30:\n            self._temperature = value`,
        Composition: c => `class ${c.cls}:\n    def __init__(self):\n        self.heart = Heart()\n        self.brain = Brain()`,
        'Operator overloading': () => `class Money:\n    def __add__(self, other):\n        return Money(self.amt + other.amt)`,
        'A class variable': c => sharedClass(c),
        'A class method': c => `class ${c.cls}:\n    @classmethod\n    def baby(cls):\n        return cls("${c.names[2]}")`,
        'A static method': c => `class ${c.cls}:\n    @staticmethod\n    def is_${c.cls.toLowerCase()}_sound(sound):\n        return sound == "${c.says.split(' ')[1].replace('!', '')}"`,
        'A property': () => `class Rectangle:\n    @property\n    def area(self):\n        return self.width * self.height`,
    };

    // ── Facts for true/false: [statement, truth, why] ────────────────────
    const FACTS = [
        ['<code>__init__</code> runs automatically when an object is created.', true, 'It is the constructor; you never call it yourself.'],
        ['A class variable is unique to each object.', false, 'A class variable is shared by all objects; an instance variable is unique to each one.'],
        ['<code>self</code> refers to the class, not to an object.', false, '<code>self</code> means "this particular object".'],
        ['An object is also called an instance.', true, 'Both words mean one real thing built from the class.'],
        ['A child class can override a method of its parent.', true, 'It defines a method with the same name to change the behavior.'],
        ['A <code>@staticmethod</code> needs <code>self</code> as its first parameter.', false, 'A static method is a helper that needs no object, so no <code>self</code>.'],
        ['<code>__str__</code> controls what <code>print(obj)</code> shows.', true, 'Without it, print shows a memory address like <code>&lt;__main__.Dog object …&gt;</code>.'],
        ['<code>super()</code> calls the parent class\'s version of a method.', true, 'It is how a child extends the parent instead of replacing it completely.'],
        ['You must call <code>__init__</code> yourself after creating an object.', false, 'Python calls it for you the moment the object is created.'],
        ['<code>@dataclass</code> writes <code>__init__</code> and <code>__repr__</code> for you.', true, 'You just list the fields with their types.'],
        ['Composition means a class <em>has</em> another object inside it.', true, 'Has-a: a Car has an Engine, instead of being a kind of Engine.'],
        ['One class can be used to create many objects.', true, 'One Dog blueprint can make a whole street of dogs.'],
        ['Attributes are the actions an object can do.', false, 'Attributes are the data; methods are the actions.'],
        ['<code>@classmethod</code> receives the class as <code>cls</code>.', true, 'That is why it can build a new object with <code>cls(...)</code>.'],
        ['A <code>@property</code> is read with parentheses, like <code>dog.age()</code>.', false, 'A property is used like a plain attribute: <code>dog.age</code>.'],
        ['Polymorphism means different classes answer the same method call in their own way.', true, 'One loop can call <code>speak()</code> on cats and puppies alike.'],
        ['Dunder methods are named with a double underscore on each side.', true, '"Dunder" is short for double underscore, as in <code>__add__</code>.'],
        ['An abstract base class forces its children to implement certain methods.', true, 'ABCs are Python\'s way of saying "every child must provide this".'],
        ['Two objects of the same class always share the same instance variables.', false, 'Each object has its own instance variables; only class variables are shared.'],
        ['A property setter can reject bad values by raising an error.', true, 'That lets you guard an attribute while keeping simple <code>obj.age = 5</code> syntax.'],
        ['Inheritance is the right tool whenever one class uses another.', false, 'If it is "has-a" rather than "is-a", use composition instead.'],
        ['<code>print(Point(1, 2))</code> on a dataclass shows <code>Point(x=1, y=2)</code>.', true, 'The dataclass writes a readable <code>__repr__</code> for you.'],
    ];

    // ── Helpers for program items ────────────────────────────────────────
    const outItem = (src, expect, sol, topic) => ({ q: `What does this program print?${HW.code(src)}`, topic, ans: HW.text(expect, null, { exact: true }), sol, _py: { src, expect } });
    const fillItem = (shown, filled, blank, expect, sol, topic, accept) => ({
        q: `Fill in the blank so the program prints ${HW.c(expect.split('\n')[0])}${expect.includes('\n') ? ' (and the lines after it)' : ''}.${HW.code(shown)}`, topic,
        ans: HW.text(blank, accept || null, { exact: true, lines: 1 }), sol, _py: { src: filled, expect, fill: true, noKey: true },
    });
    const money = `class Money:\n    def __init__(self, amt):\n        self.amt = amt\n    def __str__(self):\n        return "$" + str(self.amt)\n    def __add__(self, other):\n        return Money(self.amt + other.amt)`;

    const PROGRAMS = [
        (c, rng) => { const n = rng.pick(c.names); const src = `${basicClass(c)}\n${c.obj} = ${c.cls}("${n}", ${rng.int(...c.nums)})\nprint(${c.obj}.${c.method}())`; return outItem(src, `${n} ${c.says}`, `__init__ stores the name; ${c.method}() joins it with the sound.`, 'basic'); },
        (c, rng) => { const n = rng.pick(c.names), v = rng.int(...c.nums); const src = `${basicClass(c)}\n${c.obj} = ${c.cls}("${n}", ${v})\nprint(${c.obj}.name)\nprint(${c.obj}.${c.attr2})`; return outItem(src, `${n}\n${v}`, `The constructor stored both attributes on self, so ${c.obj}.name and ${c.obj}.${c.attr2} read them back.`, 'attrs'); },
        (c, rng) => { const [a, b] = rng.sample(c.names, 2); const src = `${sharedClass(c)}\nprint(${c.cls}("${a}").${c.shared[0]})\nprint(${c.cls}("${b}").${c.shared[0]})`; return outItem(src, `${c.shared[1].replace(/"/g, '')}\n${c.shared[1].replace(/"/g, '')}`, `${c.shared[0]} is a class variable, shared by every ${c.cls}, so both objects print the same value.`, 'classvar'); },
        (c, rng) => { const n = rng.pick(c.names); const src = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    def ${c.method}(self):\n        return self.name + " ${c.says}"\nclass ${c.child}(${c.cls}):\n    def ${c.childDoes[0]}(self):\n        return self.name + " ${c.childDoes[1]}"\n${c.obj} = ${c.child}("${n}")\nprint(${c.obj}.${c.method}())\nprint(${c.obj}.${c.childDoes[0]}())`; return outItem(src, `${n} ${c.says}\n${n} ${c.childDoes[1]}`, `${c.child} inherits __init__ and ${c.method}() from ${c.cls} and adds ${c.childDoes[0]}().`, 'inherit'); },
        (c0, rng) => { const c = animalOf(c0); const d = rng.pick(CLASSES.filter(x => x !== c && x.cls !== 'Robot')); const sound = c.says.replace('says ', ''), src = `class Animal:\n    def speak(self):\n        return "..."\nclass ${d.cls}(Animal):\n    def speak(self):\n        return "${d.says.replace('says ', '')}"\nclass ${c.child}(Animal):\n    def speak(self):\n        return super().speak() + " ${sound}"\nprint(${d.cls}().speak())\nprint(${c.child}().speak())`; return outItem(src, `${d.says.replace('says ', '')}\n... ${sound}`, `${d.cls} overrides speak() completely; ${c.child} calls the parent with super() and adds to it.`, 'super'); },
        (c, rng) => { const t = rng.pick(TITLES), a = rng.pick(AUTHORS), y = rng.int(1990, 2024); const src = `class Book:\n    def __init__(self, title, author, year):\n        self.title = title\n        self.author = author\n        self.year = year\n    def __str__(self):\n        return f"'{self.title}' by {self.author} ({self.year})"\nprint(Book("${t}", "${a}", ${y}))`; return outItem(src, `'${t}' by ${a} (${y})`, '__str__ decides what print() shows instead of a memory address.', 'str'); },
        (c, rng) => { const a = rng.int(1, 20), b = rng.int(1, 20); const src = `${money}\nprint(Money(${a}) + Money(${b}))`; return outItem(src, `$${a + b}`, `__add__ makes + build a new Money(${a + b}); __str__ prints it with a dollar sign.`, 'add'); },
        (c, rng) => { const k = rng.int(2, 5); const names = rng.sample(c.names, Math.min(k, 4)); while (names.length < k) names.push(names[0] + '2'); const src = `class ${c.cls}:\n    count = 0\n    def __init__(self, name):\n        self.name = name\n        ${c.cls}.count += 1\n    @classmethod\n    def how_many(cls):\n        return cls.count\n${names.map(n => `${c.cls}("${n}")`).join('\n')}\nprint(${c.cls}.how_many())`; return outItem(src, String(k), `Every __init__ adds 1 to the shared class variable count; ${k} objects were built.`, 'counter'); },
        (c, rng) => { const brand = rng.pick(['Zoom', 'Dart', 'Comet', 'Nova']), sound = rng.pick(['Vroom', 'Purr', 'Roar']); const src = `class Engine:\n    def start(self):\n        return "${sound}"\nclass Car:\n    def __init__(self, brand):\n        self.brand = brand\n        self.engine = Engine()\n    def drive(self):\n        return f"{self.brand}: {self.engine.start()}"\nprint(Car("${brand}").drive())`; return outItem(src, `${brand}: ${sound}`, 'Composition: the Car has an Engine inside it and asks the engine to start.', 'composition'); },
        (c, rng) => { const good = rng.pick([12, 18, 20, 25, 30]), bad = rng.pick([99, -5, 4, 31, 50]); const src = `class Thermostat:\n    def __init__(self):\n        self._temperature = 18\n    def set_temperature(self, value):\n        if 5 <= value <= 30:\n            self._temperature = value\n    def get_temperature(self):\n        return self._temperature\nt = Thermostat()\nt.set_temperature(${good})\nt.set_temperature(${bad})\nprint(t.get_temperature())`; return outItem(src, String(good), `The setter guards the data: ${bad} is outside 5–30 and is ignored, so the value stays ${good}.`, 'guard'); },
        (c, rng) => { const r = rng.int(1, 5), s = rng.int(2, 9), b = rng.int(2, 9), h = rng.int(2, 9); const circ = (3.14159 * r * r).toFixed(2); const src = `class Circle:\n    def __init__(self, r):\n        self.r = r\n    def area(self):\n        return 3.14159 * self.r ** 2\nclass Square:\n    def __init__(self, s):\n        self.s = s\n    def area(self):\n        return self.s ** 2\nfor shape in [Circle(${r}), Square(${s})]:\n    print(f"{type(shape).__name__}: {shape.area():.2f}")`; return outItem(src, `Circle: ${circ}\nSquare: ${(s * s).toFixed(2)}`, `Polymorphism: the loop calls area() on each shape and each class answers its own way (3.14159 × ${r}² and ${s}²).`, 'poly'); },
        (c, rng) => { const x = rng.int(-5, 9), y = rng.int(-5, 9); const src = `from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\np = Point(${x}, ${y})\nprint(p)\nprint(p.x + p.y)`; return outItem(src, `Point(x=${x}, y=${y})\n${x + y}`, 'The dataclass writes __init__ and a readable __repr__ for you; the fields are ordinary attributes.', 'dataclass'); },
        (c, rng) => { const sound = c.says.split(' ')[1].replace('!', ''), other = rng.pick(['Moo', 'Hiss', 'Buzz', 'Squeak'].filter(s => s !== sound)); const src = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    @classmethod\n    def baby(cls):\n        return cls("${c.names[2]}")\n    @staticmethod\n    def is_${c.cls.toLowerCase()}_sound(sound):\n        return sound == "${sound}"\nprint(${c.cls}.baby().name)\nprint(${c.cls}.is_${c.cls.toLowerCase()}_sound("${rng.bool() ? sound : other}"))`; const last = src.match(/sound\("(\w+)"\)\)$/)[1]; return outItem(src, `${c.names[2]}\n${last === sound ? 'True' : 'False'}`, `The class method builds a ${c.cls} named ${c.names[2]}; the static method just compares the sound with "${sound}".`, 'classmethod'); },
        (c, rng) => { const d1 = rng.int(5, 50), d2 = rng.int(5, 50); const src = `class BankAccount:\n    def __init__(self):\n        self.balance = 0\n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\nacc = BankAccount()\nacc.deposit(${d1})\nacc.deposit(-${rng.int(1, 99)})\nacc.deposit(${d2})\nprint(acc.balance)`; return outItem(src, String(d1 + d2), `deposit() only adds positive amounts, so the negative one is ignored: ${d1} + ${d2} = ${d1 + d2}.`, 'bank'); },
    ];

    const TRICKY = [
        (c, rng) => { const [a, b] = rng.sample(c.names, 2); const n1 = rng.int(1, 4), n2 = rng.int(5, 9); const src = `class ${c.cls}:\n    tricks = 0\n${a.toLowerCase()} = ${c.cls}()\n${b.toLowerCase()} = ${c.cls}()\n${a.toLowerCase()}.tricks = ${n1}\nprint(${b.toLowerCase()}.tricks)\n${c.cls}.tricks = ${n2}\nprint(${a.toLowerCase()}.tricks, ${b.toLowerCase()}.tricks)`; return outItem(src, `0\n${n1} ${n2}`, `${a.toLowerCase()}.tricks = ${n1} creates an instance variable on that one object only; ${b.toLowerCase()} still sees the class variable, which later becomes ${n2}.`, 'shadow'); },
        (c, rng) => { const ds = rng.sample(CLASSES.filter(x => x.cls !== 'Robot'), 3); const src = `class Animal:\n    def speak(self):\n        return "..."\n${ds.map(d => `class ${d.cls}(Animal):\n    def speak(self):\n        return "${d.says.replace('says ', '')}"`).slice(0, 2).join('\n')}\nclass ${ds[2].cls}(Animal):\n    pass\nfor a in [${ds.map(d => d.cls + '()').join(', ')}]:\n    print(a.speak())`; return outItem(src, `${ds[0].says.replace('says ', '')}\n${ds[1].says.replace('says ', '')}\n...`, `Each class answers speak() its own way; ${ds[2].cls} does not override it, so it inherits "..." from Animal.`, 'poly3'); },
        (c, rng) => { const a = rng.int(1, 9), b = rng.int(1, 9), d = rng.int(1, 9); const src = `${money}\ntotal = Money(${a}) + Money(${b}) + Money(${d})\nprint(total)\nprint(type(total).__name__)`; return outItem(src, `$${a + b + d}\nMoney`, `Each + returns a new Money, so the chain adds up to ${a + b + d} and the result is still a Money object.`, 'addchain'); },
        (c, rng) => { const w = rng.int(2, 9), h = rng.int(2, 9), w2 = rng.int(2, 9); const src = `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    @property\n    def area(self):\n        return self.width * self.height\nr = Rectangle(${w}, ${h})\nprint(r.area)\nr.width = ${w2}\nprint(r.area)`; return outItem(src, `${w * h}\n${w2 * h}`, `area is a property: it is computed fresh each time you read it, so changing width changes the result (${w}×${h}, then ${w2}×${h}).`, 'property'); },
        (c, rng) => { const n = rng.pick(c.names), m = rng.pick(c.names.filter(x => x !== n)); const src = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    def rename(self, new_name):\n        self.name = new_name\n        return self\n${c.obj} = ${c.cls}("${n}")\nother = ${c.obj}\nother.rename("${m}")\nprint(${c.obj}.name)\nprint(${c.obj} is other)`; return outItem(src, `${m}\nTrue`, `other and ${c.obj} are two names for the same object, so renaming through one changes the other; is confirms they are identical.`, 'alias'); },
        (c, rng) => { const n = rng.pick(c.names), ages = [rng.int(1, 5), -rng.int(1, 9), rng.int(6, 12)]; const src = `class ${c.cls}:\n    def __init__(self, age):\n        self._age = age\n    @property\n    def age(self):\n        return self._age\n    @age.setter\n    def age(self, value):\n        if value >= 0:\n            self._age = value\n${c.obj} = ${c.cls}(${ages[0]})\n${c.obj}.age = ${ages[1]}\n${c.obj}.age = ${ages[2]}\nprint(${c.obj}.age)`; return outItem(src, String(ages[2]), `The setter ignores the negative value and accepts ${ages[2]}; the simple ${c.obj}.age syntax still goes through the guard.`, 'setter'); },
        (c, rng) => { const a = rng.pick(c.names), b = rng.pick(c.names.filter(x => x !== a)); const src = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n        self.friends = []\n    def befriend(self, other):\n        self.friends.append(other.name)\n        other.friends.append(self.name)\n${a.toLowerCase()} = ${c.cls}("${a}")\n${b.toLowerCase()} = ${c.cls}("${b}")\n${a.toLowerCase()}.befriend(${b.toLowerCase()})\nprint(${a.toLowerCase()}.friends, ${b.toLowerCase()}.friends)`; return outItem(src, `['${b}'] ['${a}']`, `Each object has its own friends list (created in __init__); befriend() adds a name to both.`, 'friends'); },
    ];

    const FILLS = [
        (c, rng) => { const n = rng.pick(c.names); const base = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    def ${c.method}(self):\n        return self.name + " ${c.says}"\nclass ${c.child}(BLANK):\n    def ${c.childDoes[0]}(self):\n        return self.name + " ${c.childDoes[1]}"\n${c.obj} = ${c.child}("${n}")\nprint(${c.obj}.${c.method}())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', c.cls), c.cls, `${n} ${c.says}`, `${c.child} must inherit from ${c.cls} to get ${c.method}(); the parent goes in the parentheses.`, 'fill-parent'); },
        (c, rng) => { const n = rng.pick(c.names); const base = `class ${c.cls}:\n    def BLANK(self, name):\n        self.name = name\n${c.obj} = ${c.cls}("${n}")\nprint(${c.obj}.name)`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', '__init__'), '__init__', n, 'The constructor must be named __init__ so Python runs it automatically on creation.', 'fill-init'); },
        (c, rng) => { const n = rng.pick(c.names), v = rng.int(...c.nums); const base = `class ${c.cls}:\n    def __init__(self, name, ${c.attr2}):\n        self.name = name\n        self.${c.attr2} = BLANK\n${c.obj} = ${c.cls}("${n}", ${v})\nprint(${c.obj}.${c.attr2})`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', c.attr2), c.attr2, String(v), `The parameter ${c.attr2} is stored on self so the object keeps it.`, 'fill-store'); },
        (c0, rng) => { const c = animalOf(c0); const sound = c.says.replace('says ', ''); const base = `class Animal:\n    def speak(self):\n        return "..."\nclass ${c.child}(Animal):\n    def speak(self):\n        return BLANK().speak() + " ${sound}"\nprint(${c.child}().speak())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'super'), 'super', `... ${sound}`, 'super() calls the parent\'s speak(), and the child adds its own sound to it.', 'fill-super'); },
        (c, rng) => { const a = rng.int(1, 30); const base = `class Money:\n    def __init__(self, amt):\n        self.amt = amt\n    def BLANK(self):\n        return "$" + str(self.amt)\nprint(Money(${a}))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', '__str__'), '__str__', `$${a}`, '__str__ is the dunder method that controls what print() shows.', 'fill-str'); },
        (c, rng) => { const a = rng.int(1, 20), b = rng.int(1, 20); const base = `class Money:\n    def __init__(self, amt):\n        self.amt = amt\n    def __str__(self):\n        return "$" + str(self.amt)\n    def BLANK(self, other):\n        return Money(self.amt + other.amt)\nprint(Money(${a}) + Money(${b}))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', '__add__'), '__add__', `$${a + b}`, '__add__ is the dunder method that makes + work on your objects.', 'fill-add'); },
        (c, rng) => { const w = rng.int(2, 9), h = rng.int(2, 9); const base = `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    @BLANK\n    def area(self):\n        return self.width * self.height\nr = Rectangle(${w}, ${h})\nprint(r.area)`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'property'), 'property', String(w * h), 'r.area is read without parentheses, so area must be a @property.', 'fill-property'); },
        (c, rng) => { const base = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    @BLANK\n    def baby(cls):\n        return cls("${c.names[2]}")\nprint(${c.cls}.baby().name)`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'classmethod'), 'classmethod', c.names[2], 'A method that receives the class as cls and builds an object is a @classmethod.', 'fill-classmethod'); },
        (c, rng) => { const n = rng.pick(c.names); const base = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    def ${c.method}(BLANK):\n        return self.name + " ${c.says}"\nprint(${c.cls}("${n}").${c.method}())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'self'), 'self', `${n} ${c.says}`, 'Every ordinary method takes self first: the particular object it is working on.', 'fill-self'); },
        (c, rng) => { const n = rng.pick(c.names); const base = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    def ${c.method}(self):\n        return self.name + " ${c.says}"\n${c.obj} = BLANK("${n}")\nprint(${c.obj}.${c.method}())`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', c.cls), c.cls, `${n} ${c.says}`, `Calling the class ${c.cls}(...) builds the object.`, 'fill-class'); },
        (c, rng) => { const sound = c.says.split(' ')[1].replace('!', ''); const base = `class ${c.cls}:\n    @BLANK\n    def is_${c.cls.toLowerCase()}_sound(sound):\n        return sound == "${sound}"\nprint(${c.cls}.is_${c.cls.toLowerCase()}_sound("${sound}"))`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'staticmethod'), 'staticmethod', 'True', 'A helper with no self and no cls that lives in the class is a @staticmethod.', 'fill-static'); },
        (c, rng) => { const x = rng.int(0, 9), y = rng.int(0, 9); const base = `from dataclasses import BLANK\n@BLANK\nclass Point:\n    x: int\n    y: int\nprint(Point(${x}, ${y}))`; return fillItem(base.replace(/BLANK/g, '____'), base.replace(/BLANK/g, 'dataclass'), 'dataclass', `Point(x=${x}, y=${y})`, '@dataclass auto-writes __init__ and __repr__ for a data-heavy class.', 'fill-dataclass'); },
        (c, rng) => { const k = rng.int(2, 4); const base = `class ${c.cls}:\n    count = 0\n    def __init__(self):\n        ${c.cls}.BLANK += 1\n${Array.from({ length: k }, () => `${c.cls}()`).join('\n')}\nprint(${c.cls}.count)`; return fillItem(base.replace('BLANK', '____'), base.replace('BLANK', 'count'), 'count', String(k), 'The shared class variable count is increased through the class name each time an object is built.', 'fill-count'); },
    ];

    // ── Bugs ─────────────────────────────────────────────────────────────
    const BUG_TEXT = {
        self: 'The method is missing <code>self</code> as its first parameter',
        store: 'The value was never stored on <code>self</code> in <code>__init__</code>',
        parens: 'The class was not called with parentheses, so the variable holds the class, not an object',
        args: '<code>__init__</code> needs two values but only one was given',
        spell: 'The constructor is misspelled, so it never runs',
    };
    const BUGS = [
        (c, n) => ['self', `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    def ${c.method}():\n        return "${c.says}"\n${c.obj} = ${c.cls}("${n}")\nprint(${c.obj}.${c.method}())`, 'Python passes the object as the first argument, so a method with no <code>self</code> receives one argument too many.'],
        (c, n) => ['store', `class ${c.cls}:\n    def __init__(self, name):\n        name = name\n${c.obj} = ${c.cls}("${n}")\nprint(${c.obj}.name)`, '<code>name = name</code> only touches the local variable; the object gets no <code>name</code> attribute, so <code>${c.obj}.name</code> fails.'],
        (c, n) => ['parens', `class ${c.cls}:\n    def __init__(self):\n        self.name = "${n}"\n${c.obj} = ${c.cls}\nprint(${c.obj}.name)`, `Without parentheses, <code>${c.obj}</code> is the blueprint itself; <code>__init__</code> never ran, so there is no <code>name</code>.`],
        (c, n) => ['args', `${basicClass(c)}\n${c.obj} = ${c.cls}("${n}")\nprint(${c.obj}.${c.method}())`, `<code>__init__</code> asks for <code>name</code> and <code>${c.attr2}</code>; the call gives only the name.`],
        (c, n) => ['spell', `class ${c.cls}:\n    def __int__(self, name):\n        self.name = name\n${c.obj} = ${c.cls}("${n}")\nprint(${c.obj}.name)`, '<code>__int__</code> is not <code>__init__</code>, so Python never calls it and the object has no <code>name</code> (and the call with an argument fails).'],
    ];

    // ── Level 3 writing tasks ────────────────────────────────────────────
    const WRITE = [
        rng => { const w = rng.int(2, 9), h = rng.int(2, 9); return [`Write a class ${HW.c('Rectangle')} with ${HW.c('__init__(self, width, height)')} that stores both, and a method ${HW.c('area()')} that returns width × height. Create ${HW.c(`Rectangle(${w}, ${h})`)} and print its area (${w * h}).`, `class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\nprint(Rectangle(${w}, ${h}).area())`, 'rectangle']; },
        rng => { const a = rng.int(5, 50), b = rng.int(5, 50); return [`Write a class ${HW.c('BankAccount')} starting with balance 0 and a method ${HW.c('deposit(amount)')} that only adds positive amounts. Deposit ${a}, then −${rng.int(1, 99)} (ignored), then ${b}, and print the balance (${a + b}).`, `class BankAccount:\n    def __init__(self):\n        self.balance = 0\n    def deposit(self, amount):\n        if amount > 0:\n            self.balance += amount\nacc = BankAccount()\nacc.deposit(${a})\nacc.deposit(-10)\nacc.deposit(${b})\nprint(acc.balance)`, 'bank']; },
        rng => { const k = rng.int(2, 5); return [`Write a class ${HW.c('Counter')} with a method ${HW.c('click()')} that adds 1 to ${HW.c('self.count')} (which starts at 0). Click ${k} times and print the count.`, `class Counter:\n    def __init__(self):\n        self.count = 0\n    def click(self):\n        self.count += 1\nc = Counter()\nfor _ in range(${k}):\n    c.click()\nprint(c.count)`, 'counter']; },
        rng => { const n = rng.pick(NAMES), p = rng.int(5, 30); return [`Write a class ${HW.c('Player')} with ${HW.c('__init__(self, name)')} setting ${HW.c('score')} to 0, and ${HW.c('add_points(points)')}. Create ${HW.c(`Player("${n}")`)}, add ${p} points and print ${HW.c(`"${n}: ${p}"`)} using the attributes.`, `class Player:\n    def __init__(self, name):\n        self.name = name\n        self.score = 0\n    def add_points(self, points):\n        self.score += points\np = Player("${n}")\np.add_points(${p})\nprint(f"{p.name}: {p.score}")`, 'player']; },
        rng => { const t = rng.pick(TITLES), pg = rng.int(80, 400); return [`Write a class ${HW.c('Book')} storing ${HW.c('title')} and ${HW.c('pages')}, with a ${HW.c('__str__')} so that ${HW.c(`print(Book("${t}", ${pg}))`)} shows ${HW.c(`${t} (${pg} pages)`)}.`, `class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n    def __str__(self):\n        return f"{self.title} ({self.pages} pages)"\nprint(Book("${t}", ${pg}))`, 'book']; },
        rng => { const a = rng.int(1, 9), b = rng.int(1, 9); return [`Write a class ${HW.c('Vector')} with ${HW.c('x')} and ${HW.c('y')} and an ${HW.c('__add__')} method so that ${HW.c(`Vector(${a}, ${b}) + Vector(1, 1)`)} gives a Vector (${a + 1}, ${b + 1}). Print the result's x and y.`, `class Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\nv = Vector(${a}, ${b}) + Vector(1, 1)\nprint(v.x, v.y)`, 'vector']; },
        rng => { const lo = rng.pick([5, 10]), hi = rng.pick([25, 30]), good = rng.int(lo, hi), bad = hi + rng.int(1, 60); return [`Write a class ${HW.c('Thermostat')} that keeps its value in ${HW.c('self._temperature')} and has ${HW.c('set_temperature(value)')} accepting only ${lo}–${hi}, plus ${HW.c('get_temperature()')}. Set ${good}, then ${bad} (ignored), and print the temperature.`, `class Thermostat:\n    def __init__(self):\n        self._temperature = ${lo}\n    def set_temperature(self, value):\n        if ${lo} <= value <= ${hi}:\n            self._temperature = value\n    def get_temperature(self):\n        return self._temperature\nt = Thermostat()\nt.set_temperature(${good})\nt.set_temperature(${bad})\nprint(t.get_temperature())`, 'thermostat']; },
        rng => { const k = rng.int(2, 4); return [`Give a class ${HW.c('Robot')} a class variable ${HW.c('count')} that goes up in ${HW.c('__init__')}, and a ${HW.c('@classmethod how_many(cls)')} that returns it. Build ${k} robots and print how many exist.`, `class Robot:\n    count = 0\n    def __init__(self):\n        Robot.count += 1\n    @classmethod\n    def how_many(cls):\n        return cls.count\nfor _ in range(${k}):\n    Robot()\nprint(Robot.how_many())`, 'robot']; },
        rng => { const brand = rng.pick(['Zoom', 'Dart', 'Comet', 'Nova']), sound = rng.pick(['Vroom', 'Whirr', 'Roar']); return [`A car is not a kind of engine; it <em>has</em> one. Write ${HW.c('Engine')} with ${HW.c('start()')} returning ${HW.c(`"${sound}"`)}, and ${HW.c('Car')} that creates an Engine in ${HW.c('__init__')} and has ${HW.c('drive()')} returning ${HW.c(`"${brand}: ${sound}"`)}. Print ${HW.c(`Car("${brand}").drive()`)}.`, `class Engine:\n    def start(self):\n        return "${sound}"\nclass Car:\n    def __init__(self, brand):\n        self.brand = brand\n        self.engine = Engine()\n    def drive(self):\n        return f"{self.brand}: {self.engine.start()}"\nprint(Car("${brand}").drive())`, 'car']; },
        rng => { const x = rng.int(0, 9), y = rng.int(0, 9); return [`Use ${HW.c('@dataclass')} to make a ${HW.c('Point')} with integer fields ${HW.c('x')} and ${HW.c('y')} and no hand-written ${HW.c('__init__')}. Print ${HW.c(`Point(${x}, ${y})`)} (shows ${HW.c(`Point(x=${x}, y=${y})`)}).`, `from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int\nprint(Point(${x}, ${y}))`, 'dataclass']; },
    ];

    HW.register({
        id: 'python/arch-oop',
        subject: 'Python', icon: '📦', title: 'Objects & Classes',
        page: 'python/arch-oop.html',
        color: '#e8590c',
        reminder: 'A class is a blueprint; an object (instance) is built from it. __init__ runs on creation and self means "this particular object". Attributes = data, methods = actions. Children inherit, override, and call the parent with super().',
        practice: [
            {
                id: 'vocab', name: 'Class, object, attribute or method?', level: 1,
                directions: 'Choose the right word for each piece of code.',
                gen(rng) {
                    const c = rng.pick(CLASSES), n = rng.pick(c.names);
                    const k = rng.int(0, VOCAB.length - 1);
                    const it = VOCAB[k](c, n, rng);
                    return { q: it.q, topic: 'vocab-' + k, ans: HW.mc(rng, HW.cap(it.a), it.w.map(HW.cap)), sol: it.sol };
                },
            },
            {
                id: 'attr-or-method', name: 'Attribute or method?', level: 1,
                directions: 'Attributes are the object\'s data; methods are its actions. Which is the named item?',
                gen(rng) {
                    const c = rng.pick(CLASSES);
                    const isAttr = rng.bool();
                    const name = isAttr ? rng.pick(['name', c.attr2]) : rng.pick([c.method, c.method2]);
                    const q = rng.pick([`In this class, is ${HW.c(name)} an attribute or a method?`, `Look at ${HW.c(name)}. Attribute or method?`]) + HW.code(twoMethods(c));
                    return { q, topic: `${c.cls}-${name}`, ans: HW.choice2(isAttr ? 'Attribute' : 'Method', ['Attribute', 'Method']), sol: isAttr ? `${name} is data stored with <code>self.${name} = …</code>, so it is an attribute.` : `${name} is defined with <code>def</code> and does something, so it is a method (an action).` };
                },
            },
            {
                id: 'class-or-instance', name: 'Class variable or instance variable?', level: 1,
                directions: 'A class variable is shared by every object; an instance variable belongs to one object. Which is it?',
                gen(rng) {
                    const c = rng.pick(CLASSES);
                    const shared = rng.bool();
                    const name = shared ? c.shared[0] : 'name';
                    const q = rng.pick([`Is ${HW.c(name)} a class variable or an instance variable?`, `${HW.c(name)}: shared by all ${c.cls} objects, or unique to each one?`, `Which kind of variable is ${HW.c(name)}?`]) + HW.code(sharedClass(c));
                    return { q, topic: `${c.cls}-${name}`, ans: HW.choice2(shared ? 'Class variable' : 'Instance variable', ['Class variable', 'Instance variable']), sol: shared ? `${name} is set in the class body, outside __init__, so every ${c.cls} shares the same value.` : `self.name is set inside __init__ on self, so each ${c.cls} has its own.` };
                },
            },
            {
                id: 'output', name: 'What does it print?', level: 2,
                directions: 'Read the class-based program and write exactly what it prints.',
                gen(rng) { return rng.pick(PROGRAMS)(rng.pick(CLASSES), rng); },
            },
            {
                id: 'fill', name: 'Fill in the missing word', level: 2,
                directions: 'Write the one word (or name) that belongs in the blank.',
                gen(rng) { return rng.pick(FILLS)(rng.pick(CLASSES), rng); },
            },
            {
                id: 'which-concept', name: 'Which idea is this?', level: 2,
                directions: 'Which object-oriented idea does the snippet show?',
                gen(rng) {
                    const key = rng.pick(Object.keys(CONCEPTS));
                    const c = rng.pick(CLASSES), d = rng.pick(CLASSES.filter(x => x !== c));
                    const src = CONCEPT_SNIPPETS[key](c, d);
                    return { q: HW.code(src), topic: 'concept-' + key, ans: HW.mc(rng, key, rng.sample(Object.keys(CONCEPTS).filter(k => k !== key), 3)), sol: CONCEPTS[key] };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'True or false?',
                gen(rng) {
                    if (rng.bool(0.35)) {
                        const c = rng.pick(CLASSES), n = rng.pick(c.names);
                        const kind = rng.int(0, 3);
                        if (kind === 0) return { q: `${HW.c(`class ${c.child}(${c.cls}):`)} means ${c.child} inherits from ${c.cls}.`, topic: 'inherit-' + c.cls, ans: HW.tf(true), sol: 'The class in parentheses is the parent; the new class is the child.' };
                        if (kind === 1) return { q: `${HW.c(`class ${c.child}(${c.cls}):`)} means ${c.cls} inherits from ${c.child}.`, topic: 'inherit-' + c.cls, ans: HW.tf(false), sol: `It is the other way round: ${c.child} is the child and ${c.cls} the parent.` };
                        if (kind === 2) return { q: `${HW.c(`${c.obj}.${c.method}()`)} calls a method of the object ${HW.c(c.obj)}.`, topic: 'call-' + c.cls, ans: HW.tf(true), sol: 'The dot picks the method and the parentheses call it.' };
                        return { q: `${HW.c(`${c.obj}.name`)} calls a method.`, topic: 'call-' + c.cls, ans: HW.tf(false), sol: 'No parentheses: this reads the attribute name, it does not call anything.' };
                    }
                    const [s, t, why] = rng.pick(FACTS);
                    return { q: s, topic: s, ans: HW.tf(t), sol: why };
                },
            },
            {
                id: 'bug', name: 'Why does it crash?', level: 2,
                directions: 'Each program crashes. Choose the reason.',
                gen(rng) {
                    const c = rng.pick(CLASSES), n = rng.pick(c.names);
                    const [key, src, why] = rng.pick(BUGS)(c, n);
                    return { q: HW.code(src), topic: 'bug-' + key, ans: HW.mc(rng, BUG_TEXT[key], rng.sample(Object.keys(BUG_TEXT).filter(k => k !== key), 3).map(k => BUG_TEXT[k])), sol: why.replace('${c.obj}', c.obj), _py: { src, expect: 'ERROR', expectError: true, noKey: true } };
                },
            },
            {
                id: 'write-class', name: 'Write the class', level: 3,
                directions: 'Write the class and the lines that use it. Keep attributes in __init__ and actions in methods.',
                gen(rng) {
                    const [q, model, topic] = rng.pick(WRITE)(rng);
                    return { q, topic, ans: HW.open(HW.code(model), ['__init__ stores the starting data on self', 'Each method takes self first', 'The program prints the value asked for'], { lines: 8, grid: true }), _py: { src: model, expect: null, noKey: true, modelOnly: true } };
                },
            },
            {
                id: 'inherit', name: 'Inherit and override', level: 3,
                directions: 'Write the child class as described, then create one and print the result.',
                gen(rng) {
                    const c = rng.pick(CLASSES), n = rng.pick(c.names);
                    const sound = c.says.replace('says ', '');
                    if (rng.bool()) {
                        const parent = `class ${c.cls}:\n    def __init__(self, name):\n        self.name = name\n    def ${c.method}(self):\n        return self.name + " ${c.says}"`;
                        return {
                            q: `Given this parent, write ${HW.c(`${c.child}(${c.cls})`)} that adds a method ${HW.c(`${c.childDoes[0]}()`)} returning the name + ${HW.c(`" ${c.childDoes[1]}"`)}. Create ${HW.c(`${c.child}("${n}")`)} and print both ${HW.c(`${c.method}()`)} and ${HW.c(`${c.childDoes[0]}()`)}.${HW.code(parent)}`, topic: 'add-' + c.cls,
                            ans: HW.open(HW.code(`class ${c.child}(${c.cls}):\n    def ${c.childDoes[0]}(self):\n        return self.name + " ${c.childDoes[1]}"\n${c.obj} = ${c.child}("${n}")\nprint(${c.obj}.${c.method}())\nprint(${c.obj}.${c.childDoes[0]}())`), [`${c.child} names ${c.cls} in parentheses`, `No __init__ or ${c.method}() is rewritten; they are inherited`, `Prints "${n} ${c.says}" then "${n} ${c.childDoes[1]}"`], { lines: 6, grid: true }),
                        };
                    }
                    const a = animalOf(c), asound = a.says.replace('says ', '');
                    const parent = `class Animal:\n    def speak(self):\n        return "..."`;
                    return {
                        q: `Given this parent, write ${HW.c(`${a.child}(Animal)`)} that overrides ${HW.c('speak()')} to return the parent's result plus ${HW.c(`" ${asound}"`)} using ${HW.c('super()')}. Print ${HW.c(`${a.child}().speak()`)}.${HW.code(parent)}`, topic: 'super-' + a.cls,
                        ans: HW.open(HW.code(`class ${a.child}(Animal):\n    def speak(self):\n        return super().speak() + " ${asound}"\nprint(${a.child}().speak())`), ['The child defines speak() again (overriding)', 'super().speak() reuses the parent\'s "..."', `Prints "... ${asound}"`], { lines: 5, grid: true }),
                    };
                },
            },
            {
                id: 'predict', name: 'Tricky objects', level: 3,
                directions: 'These programs test the finer points. Write exactly what each prints.',
                gen(rng) { return rng.pick(TRICKY)(rng.pick(CLASSES), rng); },
            },
        ],
        assignment: [['vocab', 6], ['attr-or-method', 5], ['class-or-instance', 4], ['output', 7], ['fill', 6], ['which-concept', 4], ['tf', 4], ['bug', 4], ['write-class', 3], ['inherit', 3], ['predict', 4]],
    });
})();
