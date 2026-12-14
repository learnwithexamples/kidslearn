/* Grammar · Step 4 · Possessives & Contractions (grades 3–4). */
(function () {
    'use strict';
    const A = '’';   // apostrophe as printed
    const lowerFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
    const ap = s => s.replace(/'/g, A);

    // ── Owners. things: "singular/plural" (plural defaults to +s). preds: "for one thing|for many things". ──
    const OWN = [
        { sg: 'dog', pl: 'dogs', things: ['bowl', 'leash/leashes', 'bed', 'collar'], preds: ['is by the back door|are by the back door', 'is brand new|are brand new'] },
        { sg: 'girl', pl: 'girls', things: ['bike', 'backpack', 'jacket', 'helmet'], preds: ['is red|are red', 'is in the hallway|are in the hallway'] },
        { sg: 'teacher', pl: 'teachers', things: ['desk', 'mug', 'laptop'], preds: ['is by the window|are by the window', 'is brand new|are brand new'] },
        { sg: 'bird', pl: 'birds', things: ['nest', 'egg'], preds: ['is high in the tree|are high in the tree', 'is hidden in the leaves|are hidden in the leaves'] },
        { sg: 'cat', pl: 'cats', things: ['toy', 'bowl', 'bed', 'blanket'], preds: ['is under the couch|are under the couch', 'is blue|are blue'] },
        { sg: 'player', pl: 'players', things: ['helmet', 'jersey', 'water bottle', 'glove'], preds: ['is on the bench|are on the bench', 'is brand new|are brand new'] },
        { sg: 'student', pl: 'students', things: ['notebook', 'folder', 'lunch box/lunch boxes', 'pencil case'], preds: ['is on the desk|are on the desk', 'is purple|are purple'] },
        { sg: 'horse', pl: 'horses', things: ['saddle', 'blanket', 'brush/brushes'], preds: ['is in the barn|are in the barn', 'is hanging on a hook|are hanging on hooks'] },
        { sg: 'sister', pl: 'sisters', things: ['room', 'closet', 'desk'], preds: ['is very tidy|are very tidy', 'is painted green|are painted green'] },
        { sg: 'farmer', pl: 'farmers', things: ['tractor', 'truck', 'barn'], preds: ['is red|are red', 'is next to the field|are next to the field'] },
        { sg: 'baby', pl: 'babies', things: ['bottle', 'blanket', 'rattle'], preds: ['is in the crib|are in the crib', 'is yellow|are yellow'] },
        { sg: 'puppy', pl: 'puppies', things: ['ball', 'bed', 'toy'], preds: ['is under the table|are under the table', 'is chewed up|are chewed up'] },
        { sg: 'coach', pl: 'coaches', things: ['whistle', 'clipboard', 'cap'], preds: ['is on the bench|are on the bench', 'is brand new|are brand new'] },
        { sg: 'fox', pl: 'foxes', things: ['den'], preds: ['is under the old oak tree|are under the old oak trees', 'is hidden by bushes|are hidden by bushes'] },
        { sg: 'friend', pl: 'friends', things: ['house', 'bike', 'dog'], preds: ['is near the park|are near the park'] },
        { sg: 'child', pl: 'children', irr: true, things: ['toy', 'coat', 'book'], preds: ['is on the floor|are on the floor', 'is in the closet|are in the closet'] },
        { sg: 'man', pl: 'men', irr: true, things: ['hat', 'coat', 'boot'], preds: ['is by the door|are by the door', 'is wet from the rain|are wet from the rain'] },
        { sg: 'woman', pl: 'women', irr: true, things: ['umbrella', 'bag', 'scarf/scarves'], preds: ['is on the chair|are on the chair', 'is bright red|are bright red'] },
        { sg: 'mouse', pl: 'mice', irr: true, things: ['nest', 'hole'], preds: ['is behind the wall|are behind the wall'] },
        { sg: 'goose', pl: 'geese', irr: true, things: ['nest', 'egg'], preds: ['is near the pond|are near the pond'] },
    ];
    const NAMES = ['Maya', 'Leo', 'Priya', 'Omar', 'Zoe', 'Kenji', 'Ava', 'Malik', 'Hana', 'Diego'];
    const SNAMES = ['James', 'Chris', 'Lucas', 'Carlos', 'Ms. Ross', 'Gus'];
    const NTHINGS = ['bike', 'backpack', 'jacket', 'kite', 'scooter', 'lunch box/lunch boxes'];
    const NPREDS = ['is red|are red', 'is by the door|are by the door', 'is brand new|are brand new'];
    const thingForms = t => { const [s, p] = t.split('/'); return [s, p || s + 's']; };
    const possSg = o => o.sg + A + 's';
    const possPl = o => (o.irr ? o.pl + A + 's' : o.pl + A);
    const NUM = ['two', 'three', 'four', 'five'];

    /** The possessive form, the wrong forms students write, and the reason. */
    function ownerItem(rng, kind) {
        if (kind === 'name' || kind === 'sname') {
            const n = rng.pick(kind === 'name' ? NAMES : SNAMES);
            const right = n + A + 's';
            return { kind, owner: n, the: n, right, accept: kind === 'sname' ? [n + A + 's', n + A] : [right], one: true,
                wrong: kind === 'sname' ? [n, n + 'es' + A] : [n + 's', n + 's' + A],
                why: kind === 'sname' ? `<i>${n}</i> is one person, so add <b>${A}s</b>: <b>${n}${A}s</b>. (Because the name ends in s, <i>${n}${A}</i> is also accepted.)` : `<i>${n}</i> is one person, so add <b>${A}s</b>: <b>${right}</b>.` };
        }
        const o = rng.pick(kind === 'irr' ? OWN.filter(x => x.irr) : OWN.filter(x => !x.irr));
        if (kind === 'sg') return { kind, o, owner: o.sg, the: 'the ' + o.sg, right: possSg(o), accept: [possSg(o)], one: true, wrong: [o.pl + A, o.pl], why: `One ${o.sg} owns it. Singular owner → add <b>${A}s</b>: <b>${possSg(o)}</b>.` };
        if (kind === 'irr') return { kind, o, owner: o.pl, the: 'the ' + o.pl, right: possPl(o), accept: [possPl(o)], one: false, wrong: [o.pl + 's' + A, o.pl + 's', o.sg + A + 's'], why: `<i>${o.pl}</i> is plural but does not end in s, so add <b>${A}s</b>: <b>${possPl(o)}</b>. (There is no such word as "${o.pl}s.")` };
        return { kind, o, owner: o.pl, the: 'the ' + o.pl, right: possPl(o), accept: [possPl(o)], one: false, wrong: [possSg(o), o.pl], why: `More than one ${o.sg} owns it. The plural <i>${o.pl}</i> already ends in s, so add only an apostrophe after the s: <b>${possPl(o)}</b>.` };
    }
    const KINDS = ['sg', 'sg', 'pl', 'pl', 'pl', 'irr', 'irr', 'name', 'sname'];

    // ── Joint or separate ownership: [sentence with ___, name 1, name 2, shared?, context] ──
    const JOINT = [
        ['___ mother is a vet.', 'Ana', 'Rosa', 1, 'Ana and Rosa are sisters.'], ['___ treehouse is in the backyard.', 'Leo', 'Max', 1, 'Leo and Max built one treehouse together.'],
        ['___ science project won first prize.', 'Kim', 'Omar', 1, 'Kim and Omar did one project together.'], ['___ puppy chewed my shoe.', 'Sam', 'Ella', 1, 'Sam and Ella share one puppy.'],
        ['___ band played at the fair.', 'Jada', 'Eli', 1, 'Jada and Eli are in the same band.'], ['___ apartment is on the third floor.', 'Grandma', 'Grandpa', 1, 'Grandma and Grandpa live together.'],
        ['___ lemonade stand made twenty dollars.', 'Priya', 'Noah', 1, 'Priya and Noah ran one stand together.'], ['___ garden is full of tomatoes.', 'Mom', 'Dad', 1, 'Mom and Dad planted one garden together.'],
        ['___ fort is made of blankets.', 'Zoe', 'Kai', 1, 'Zoe and Kai built one fort together.'], ['___ car is in the shop.', 'Aunt Mei', 'Uncle Raj', 1, 'They share one car.'],
        ['___ comic book has twenty pages.', 'Ava', 'Ben', 1, 'Ava and Ben wrote one comic book together.'], ['___ hamster escaped again!', 'Lily', 'Ivan', 1, 'Lily and Ivan share a hamster.'],
        ['___ video got lots of views.', 'Mia', 'Theo', 1, 'Mia and Theo made one video together.'], ['___ farm has six goats.', 'Uncle Joe', 'Aunt Pam', 1, 'They own one farm together.'],
        ['___ team won the relay.', 'Nora', 'Malik', 1, 'Nora and Malik ran on the same team.'],
        ['___ backpacks are both blue.', 'Mia', 'Leo', 0, 'Mia and Leo each have a backpack.'], ['___ birthdays are both in May.', 'Sam', 'Ella', 0, 'Each of them has a birthday.'],
        ['___ bikes were parked by the gate.', 'Jada', 'Eli', 0, 'Jada and Eli each rode a bike.'], ['___ drawings were hung on the wall.', 'Kim', 'Omar', 0, 'Kim and Omar each made a drawing.'],
        ['___ test scores were the same.', 'Ava', 'Ben', 0, 'Ava and Ben each took the test.'], ['___ lunches were in the fridge.', 'Priya', 'Noah', 0, 'Priya and Noah each packed a lunch.'],
        ['___ jackets were left on the bus.', 'Zoe', 'Kai', 0, 'Zoe and Kai each forgot a jacket.'], ['___ dogs barked at each other.', 'Mia', 'Theo', 0, 'Mia and Theo each own a dog.'],
        ['___ answers were different.', 'Ana', 'Rosa', 0, 'Ana and Rosa each gave an answer.'], ['___ voices sound very different.', 'Mom', 'Dad', 0, 'Mom and Dad each sang a song.'],
        ['___ slippers are by the door.', 'Grandma', 'Grandpa', 0, 'Grandma and Grandpa each have a pair.'], ['___ phones rang at the same time.', 'Lily', 'Ivan', 0, 'Lily and Ivan each have a phone.'],
        ['___ scooters are both red.', 'Leo', 'Max', 0, 'Leo and Max each have a scooter.'], ['___ lockers are next to each other.', 'Nora', 'Malik', 0, 'Nora and Malik each have a locker.'],
        ['___ grandmother lives in Texas.', 'Eli', 'Jada', 1, 'Eli and Jada are brother and sister.'], ['___ snowman has a carrot nose.', 'Ben', 'Ava', 1, 'Ben and Ava built one snowman together.'],
        ['___ boat is tied to the dock.', 'Uncle Joe', 'Aunt Pam', 1, 'They own one boat together.'], ['___ poster won the contest.', 'Theo', 'Mia', 1, 'Theo and Mia made one poster together.'],
        ['___ coats are hanging by the door.', 'Eli', 'Jada', 0, 'Eli and Jada each have a coat.'], ['___ sandcastles were washed away.', 'Ben', 'Ava', 0, 'Ben and Ava each built a sandcastle.'],
        ['___ report cards came home today.', 'Kim', 'Omar', 0, 'Kim and Omar each got a report card.'], ['___ kites got stuck in the same tree.', 'Zoe', 'Kai', 0, 'Zoe and Kai each flew a kite.'],
    ];
    const jointForms = ([, a, b]) => ({ joint: `${a} and ${b}${A}s`, sep: `${a}${A}s and ${b}${A}s`, half: `${a}${A}s and ${b}`, none: `${a} and ${b}` });

    // ── Special possessives: [phrase with ___, answer, other accepted answers, why] ──
    const TIMEWHY = 'Time and amounts can "own" things too. One (a day) → <b>’s</b>; a plural ending in s (two weeks) → just <b>’</b>.';
    const SPECIAL = [
        ['the work of one day → a ___ work', 'day’s', [], TIMEWHY], ['a vacation of one week → a ___ vacation', 'week’s', [], TIMEWHY],
        ['notice of two weeks → two ___ notice', 'weeks’', [], TIMEWHY], ['the worth of one dollar → a ___ worth', 'dollar’s', [], TIMEWHY],
        ['a rest of one moment → a ___ rest', 'moment’s', [], TIMEWHY], ['the pay of three hours → three ___ pay', 'hours’', [], TIMEWHY],
        ['the worth of five dollars → five ___ worth', 'dollars’', [], TIMEWHY], ['the news of today → ___ news', 'today’s', [], TIMEWHY],
        ['the weather for tomorrow → ___ weather', 'tomorrow’s', [], TIMEWHY], ['the sleep of one night → a good ___ sleep', 'night’s', [], TIMEWHY],
        ['a delay of two days → two ___ delay', 'days’', [], TIMEWHY], ['the practice of a year → a ___ practice', 'year’s', [], TIMEWHY],
        ['the car of my sister-in-law → my ___ car', 'sister-in-law’s', [], 'In a compound word, the ’s goes at the very <b>end</b> of the whole word.'],
        ['the bike of my brother-in-law → my ___ bike', 'brother-in-law’s', [], 'In a compound word, the ’s goes at the very <b>end</b> of the whole word.'],
        ['the trophy of the runner-up → the ___ trophy', 'runner-up’s', [], 'In a compound word, the ’s goes at the very <b>end</b> of the whole word.'],
        ['the coat of someone else → ___ coat', 'someone else’s', [], 'The ’s goes at the end of the whole phrase: someone else’s.'],
        ['the idea of somebody else → ___ idea', 'somebody else’s', [], 'The ’s goes at the end of the whole phrase: somebody else’s.'],
        ['the turn of everyone → ___ turn', 'everyone’s', [], 'Words like everyone, someone and nobody DO take ’s (unlike its, hers and theirs).'],
        ['the fault of nobody → ___ fault', 'nobody’s', [], 'Words like everyone, someone and nobody DO take ’s (unlike its, hers and theirs).'],
        ['the backpack of someone → ___ backpack', 'someone’s', [], 'Words like everyone, someone and nobody DO take ’s (unlike its, hers and theirs).'],
        ['the favorite of everybody → ___ favorite', 'everybody’s', [], 'Words like everyone, someone and nobody DO take ’s (unlike its, hers and theirs).'],
        ['the guess of anyone → ___ guess', 'anyone’s', [], 'Words like everyone, someone and nobody DO take ’s (unlike its, hers and theirs).'],
        ['the house of the Joneses (the Jones family) → the ___ house', 'Joneses’', [], 'The plural of the name <i>Jones</i> is <i>Joneses</i>. It ends in s, so add just <b>’</b>.'],
        ['the boat of the Garcias (the Garcia family) → the ___ boat', 'Garcias’', [], 'The plural family name <i>Garcias</i> ends in s, so add just <b>’</b>.'],
        ['the farm of the Smiths (the Smith family) → the ___ farm', 'Smiths’', [], 'The plural family name <i>Smiths</i> ends in s, so add just <b>’</b>.'],
        ['the dog of the Foxes (the Fox family) → the ___ dog', 'Foxes’', [], 'The plural of the name <i>Fox</i> is <i>Foxes</i>. It ends in s, so add just <b>’</b>.'],
        ['the car of Mr. Jones (one man) → Mr. ___ car', 'Jones’s', ['Jones’'], 'Mr. Jones is ONE person: add ’s (Jones’s). Jones’ is also accepted.'],
        ['the desk of the boss → the ___ desk', 'boss’s', [], '<i>boss</i> is one person: add <b>’s</b> even though it ends in s.'],
        ['the toys of the babies → the ___ toys', 'babies’', [], 'The plural <i>babies</i> ends in s, so add just <b>’</b>.'],
        ['the hats of the men → the ___ hats', 'men’s', [], 'The plural <i>men</i> does not end in s, so add <b>’s</b>.'],
        ['the car of Chris → ___ car', 'Chris’s', ['Chris’'], 'Chris is one person: add ’s (Chris’s). Chris’ is also accepted.'],
        ['the den of the foxes → the ___ den', 'foxes’', [], 'The plural <i>foxes</i> ends in s, so add just <b>’</b>.'],
        ['one DVD, three ___ (just the plural — no owner)', 'DVDs', [], 'A plain plural never takes an apostrophe — not even for letters and numbers: DVDs, the 1990s.'],
        ['the years from 1990 to 1999 → the ___ (a plural, not an owner)', '1990s', [], 'A plain plural never takes an apostrophe: the 1990s.'],
        ['one TV, two ___ (just the plural — no owner)', 'TVs', [], 'A plain plural never takes an apostrophe: TVs.'],
        ['the years from 1980 to 1989 → the ___ (a plural, not an owner)', '1980s', [], 'A plain plural never takes an apostrophe: the 1980s.'],
    ];

    // ── Which word is hidden? [sentence, contraction, right, other choice, why] ──
    const HAS = 'When ’s is followed by a past form like <i>been, left, seen, gone</i>, it stands for <b>has</b>.';
    const IS = 'When ’s is followed by a noun, an adjective or an -ing word, it stands for <b>is</b>.';
    const HAD = 'When ’d is followed by a past form like <i>seen, eaten, forgotten</i> (or by <i>better</i>), it stands for <b>had</b>.';
    const WOULD = 'When ’d is followed by a plain verb like <i>like, love, help, be</i>, it stands for <b>would</b>.';
    const HIDDEN = [
        ['She’s late for school.', 'She’s', 'she is', 'she has', IS], ['She’s already left.', 'She’s', 'she has', 'she is', HAS],
        ['He’s been to Mexico twice.', 'He’s', 'he has', 'he is', HAS], ['He’s my cousin.', 'He’s', 'he is', 'he has', IS],
        ['It’s been raining all day.', 'It’s', 'it has', 'it is', HAS], ['It’s snowing again!', 'It’s', 'it is', 'it has', IS],
        ['Who’s seen my pencil?', 'Who’s', 'who has', 'who is', HAS], ['Who’s coming to lunch?', 'Who’s', 'who is', 'who has', IS],
        ['That’s been my favorite song for years.', 'That’s', 'that has', 'that is', HAS], ['That’s a great idea.', 'That’s', 'that is', 'that has', IS],
        ['Where’s the remote?', 'Where’s', 'where is', 'where has', IS], ['Where’s Dad gone?', 'Where’s', 'where has', 'where is', HAS],
        ['What’s happened to the lights?', 'What’s', 'what has', 'what is', HAS], ['What’s your name?', 'What’s', 'what is', 'what has', IS],
        ['There’s been a mistake.', 'There’s', 'there has', 'there is', HAS], ['There’s a bug on your sleeve.', 'There’s', 'there is', 'there has', IS],
        ['I’d like some water, please.', 'I’d', 'I would', 'I had', WOULD], ['I’d already eaten lunch.', 'I’d', 'I had', 'I would', HAD],
        ['She’d never seen snow before.', 'She’d', 'she had', 'she would', HAD], ['She’d love a puppy.', 'She’d', 'she would', 'she had', WOULD],
        ['We’d better hurry.', 'We’d', 'we had', 'we would', HAD], ['They’d finished before noon.', 'They’d', 'they had', 'they would', HAD],
        ['They’d help if you asked.', 'They’d', 'they would', 'they had', WOULD], ['He’d forgotten his lunch.', 'He’d', 'he had', 'he would', HAD],
        ['He’d be happy to help.', 'He’d', 'he would', 'he had', WOULD], ['You’d like this book.', 'You’d', 'you would', 'you had', WOULD],
        ['You’d left the door open.', 'You’d', 'you had', 'you would', HAD], ['We’d love to come to your party.', 'We’d', 'we would', 'we had', WOULD],
    ];
    const LETS = [
        ['___ go to the park!', 'Let’s', 'Lets'], ['Mom ___ us stay up late on Fridays.', 'lets', 'let’s'], ['___ share the cookies.', 'Let’s', 'Lets'],
        ['The teacher ___ us pick our seats.', 'lets', 'let’s'], ['My dad ___ me help him cook.', 'lets', 'let’s'], ['___ play a game of tag.', 'Let’s', 'Lets'],
        ['The gate ___ the cows into the field.', 'lets', 'let’s'], ['___ ask Grandma for her recipe.', 'Let’s', 'Lets'], ['Our coach ___ everyone have a turn.', 'lets', 'let’s'],
        ['It’s sunny, so ___ eat outside.', 'let’s', 'lets'],
    ];

    // ── Contractions ──
    // [two words, contraction, other accepted meaning(s) for the reverse question]
    const CON = [
        ['do not', 'don\'t'], ['does not', 'doesn\'t'], ['did not', 'didn\'t'], ['is not', 'isn\'t'], ['are not', 'aren\'t'], ['was not', 'wasn\'t'],
        ['were not', 'weren\'t'], ['have not', 'haven\'t'], ['has not', 'hasn\'t'], ['had not', 'hadn\'t'], ['cannot', 'can\'t', ['can not']],
        ['could not', 'couldn\'t'], ['should not', 'shouldn\'t'], ['would not', 'wouldn\'t'], ['will not', 'won\'t'], ['must not', 'mustn\'t'],
        ['I am', 'I\'m'], ['you are', 'you\'re'], ['we are', 'we\'re'], ['they are', 'they\'re'], ['he is', 'he\'s', ['he has']], ['she is', 'she\'s', ['she has']],
        ['it is', 'it\'s', ['it has']], ['that is', 'that\'s', ['that has']], ['there is', 'there\'s', ['there has']], ['what is', 'what\'s', ['what has']], ['who is', 'who\'s', ['who has']],
        ['I will', 'I\'ll'], ['you will', 'you\'ll'], ['she will', 'she\'ll'], ['we will', 'we\'ll'], ['they will', 'they\'ll'], ['it will', 'it\'ll'],
        ['I have', 'I\'ve'], ['you have', 'you\'ve'], ['we have', 'we\'ve'], ['they have', 'they\'ve'], ['could have', 'could\'ve'], ['should have', 'should\'ve'],
        ['I would', 'I\'d', ['I had']], ['you would', 'you\'d', ['you had']], ['she would', 'she\'d', ['she had']], ['we would', 'we\'d', ['we had']], ['they would', 'they\'d', ['they had']],
        ['let us', 'let\'s'], ['he will', 'he\'ll'], ['he would', 'he\'d', ['he had']], ['here is', 'here\'s'], ['where is', 'where\'s', ['where has']],
        ['how is', 'how\'s', ['how has']], ['that will', 'that\'ll'], ['who will', 'who\'ll'], ['would have', 'would\'ve'], ['might have', 'might\'ve'],
    ].map(([w, c, alt]) => ({ w, c: ap(c), alt: alt || [] }));
    const conWhy = x => {
        if (x.c === `won${A}t`) return `<b>won${A}t</b> = will not. It is a special one: the spelling changes (not "willn${A}t").`;
        if (x.c === `can${A}t`) return `<b>can${A}t</b> = cannot. The apostrophe takes the place of the missing <b>no</b>.`;
        const miss = missingLetters(x);
        return `<b>${x.c}</b> = ${x.w}${x.alt.length ? ` (or ${x.alt.join(' / ')})` : ''}. The apostrophe takes the place of the missing ${miss.length > 1 ? 'letters' : 'letter'} <b>${miss}</b>.`;
    };
    function missingLetters(x) {
        const full = x.w.replace(' ', '');
        const [pre, post] = x.c.split(A);
        return full.slice(pre.length, full.length - post.length);
    }

    // Sentences with two words to turn into a contraction.
    const CSENT = [
        'I {do not} like spinach.', 'She {does not} want to go outside.', 'We {are not} late for the bus.', 'It {is not} raining anymore.', 'They {were not} home yesterday.',
        'He {was not} hungry at lunch.', 'I {have not} finished my book.', 'Dad {has not} called yet.', 'You {cannot} swim in this lake.', 'We {could not} find the cat.',
        'You {should not} run in the hallway.', 'The baby {would not} stop giggling.', 'I {will not} forget your birthday.', '{I am} so excited about the trip!',
        '{You are} my best friend.', '{We are} going camping this weekend.', '{They are} waiting at the bus stop.', '{She is} my cousin from Texas.', '{It is} cold outside.',
        '{That is} a great idea!', '{I will} call you after dinner.', '{We will} meet at the library.', '{They will} love this present.', '{I have} seen that movie twice.',
        '{We have} been here before.', '{Let us} go to the park.', 'The bus {did not} come on time.', '{Who is} at the door?', '{What is} your favorite color?',
        '{There is} a frog in the pond.', 'I {had not} seen snow before.', 'You {must not} touch the hot stove.', '{You will} need a jacket today.', '{It will} be dark soon.',
        'The store {is not} open on Sundays.', 'My shoes {are not} by the door.', 'Leo {does not} like loud noises.', '{She will} bring the cupcakes.', '{They have} already left.',
        'You {could have} asked for help.', 'Mom said {you would} like this book.',
        '{He will} meet us at the gym.', 'I think {he would} enjoy the show.', '{Here is} the book you wanted.', '{Where is} my other shoe?',
        '{How is} your grandmother feeling?', '{That will} be so much fun!', '{Who will} feed the fish this weekend?', 'You {would have} liked the parade.',
        'We {might have} left the gate open.', 'My sister {is not} feeling well today.', 'The puppies {were not} sleepy at all.', 'Grandpa {did not} hear the doorbell.',
        'Our team {has not} lost a game yet.', 'You {should have} worn your boots.', '{I would} love to come to your party.', '{They would} rather play outside.',
        'The window {will not} open.', 'This puzzle {does not} have all its pieces.', '{He is} the new student in our class.', '{I am} not sure where the keys are.',
    ].map(s => {
        const w = s.match(/\{(.+?)\}/)[1];
        return { s, x: CON.find(c => c.w.toLowerCase() === w.toLowerCase()), topic: 'csent-' + s };
    });

    // its/it's, your/you're, their/they're, whose/who's: [sentence with ___, right word, wrong word].
    const PAIRS = [
        ['The bird flapped ___ wings.', 'its', 'it\'s'], ['___ raining again today.', 'It\'s', 'Its'], ['The puppy wagged ___ tail.', 'its', 'it\'s'],
        ['___ time for lunch.', 'It\'s', 'Its'], ['I think ___ going to snow.', 'it\'s', 'its'], ['The tree lost all of ___ leaves.', 'its', 'it\'s'],
        ['The cat licked ___ paw.', 'its', 'it\'s'], ['___ been a long day.', 'It\'s', 'Its'], ['The school painted ___ front door blue.', 'its', 'it\'s'],
        ['Do you know if ___ too late to sign up?', 'it\'s', 'its'], ['The movie was good, but ___ ending was sad.', 'its', 'it\'s'], ['___ my turn to pick the game.', 'It\'s', 'Its'],
        ['The turtle pulled ___ head inside.', 'its', 'it\'s'], ['I love this book because ___ so funny.', 'it\'s', 'its'],
        ['___ my best friend.', 'You\'re', 'Your'], ['Is this ___ backpack?', 'your', 'you\'re'], ['Don\'t forget ___ lunch box.', 'your', 'you\'re'],
        ['I think ___ going to love this book.', 'you\'re', 'your'], ['Please write ___ name on the paper.', 'your', 'you\'re'], ['___ welcome to come to my party.', 'You\'re', 'Your'],
        ['Is ___ sister coming to the game?', 'your', 'you\'re'], ['Tell me when ___ ready.', 'you\'re', 'your'], ['Thank you for ___ help.', 'your', 'you\'re'],
        ['___ the fastest runner in our class.', 'You\'re', 'Your'], ['Did you finish ___ homework?', 'your', 'you\'re'], ['If ___ cold, wear my sweater.', 'you\'re', 'your'],
        ['The kids hung up ___ coats.', 'their', 'they\'re'], ['___ going to the zoo on Friday.', 'They\'re', 'Their'], ['My neighbors love ___ new puppy.', 'their', 'they\'re'],
        ['I hope ___ not late.', 'they\'re', 'their'], ['The birds built ___ nest in the oak tree.', 'their', 'they\'re'], ['___ the best cookies I have ever tasted.', 'They\'re', 'Their'],
        ['The players cheered for ___ coach.', 'their', 'they\'re'], ['Ask the twins if ___ hungry.', 'they\'re', 'their'], ['The students opened ___ books.', 'their', 'they\'re'],
        ['___ planting tomatoes this year.', 'They\'re', 'Their'], ['My cousins said ___ moving to Ohio.', 'they\'re', 'their'], ['The ducks led ___ babies to the pond.', 'their', 'they\'re'],
        ['___ jacket is this?', 'Whose', 'Who\'s'], ['___ coming to the party?', 'Who\'s', 'Whose'], ['I know ___ hiding behind the door.', 'who\'s', 'whose'],
        ['___ turn is it to feed the fish?', 'Whose', 'Who\'s'], ['Do you know ___ bike this is?', 'whose', 'who\'s'], ['___ ready for recess?', 'Who\'s', 'Whose'],
        ['The girl ___ dog won the prize is my cousin.', 'whose', 'who\'s'], ['___ been eating my cookies?', 'Who\'s', 'Whose'],
        ['The kite lost ___ tail in the wind.', 'its', 'it\'s'], ['___ fun to jump in puddles.', 'It\'s', 'Its'], ['The spider spun ___ web overnight.', 'its', 'it\'s'],
        ['___ been snowing since breakfast.', 'It\'s', 'Its'], ['The tiger licked ___ striped fur.', 'its', 'it\'s'],
        ['Are these ___ mittens?', 'your', 'you\'re'], ['I can tell ___ excited about the trip.', 'you\'re', 'your'],
        ['The bees flew back to ___ hive.', 'their', 'they\'re'], ['When the twins get home, ___ going to be surprised.', 'they\'re', 'their'],
        ['___ lunch box is on the bench?', 'Whose', 'Who\'s'], ['___ going to read first?', 'Who\'s', 'Whose'], ['I wonder ___ knocking on the door.', 'who\'s', 'whose'],
    ].map(([s, r, w]) => ({ s: ap(s), r: ap(r), w: ap(w), topic: 'pair-' + s }));
    const pairWhy = p => {
        const r = p.r.toLowerCase();
        const has = /___ been/.test(p.s);
        const exp = { [`it${A}s`]: has ? 'it has' : 'it is', [`you${A}re`]: 'you are', [`they${A}re`]: 'they are', [`who${A}s`]: has ? 'who has' : 'who is' }[r];
        if (exp) return `Say the long way: "${p.s.replace('___', p.s.startsWith('___') ? LA.cap(exp) : exp)}" It makes sense, so use the contraction <b>${p.r}</b>.`;
        const longWrong = { its: 'it is', your: 'you are', their: 'they are', whose: 'who is' }[r];
        return `"${p.s.replace('___', p.s.startsWith('___') ? LA.cap(longWrong) : longWrong)}" does not make sense. The word shows who owns something, so use <b>${p.r}</b> — possessive pronouns never have an apostrophe.`;
    };

    // Correct-the-sentence bank: written correctly; the generator removes apostrophes and other marks.
    const DLR = [
        'The dog\'s bone isn\'t in its bowl.', 'Leo\'s bike doesn\'t have a bell.', 'We can\'t find Omar\'s backpack.', 'The children\'s books are on Ms. Park\'s desk.',
        'I\'m going to Grandma\'s house on Saturday.', 'Maya\'s cat won\'t eat its food.', 'The teacher\'s keys aren\'t in her bag.', 'Don\'t touch the baby\'s toys while she\'s asleep.',
        'We\'ll visit Aunt Lucy\'s farm next week.', 'The puppy\'s tail wasn\'t wagging.', 'My two brothers\' room isn\'t clean.', 'The three girls\' bikes aren\'t locked.',
        'The men\'s shoes aren\'t by the door.', 'You\'re sitting in Priya\'s seat.', 'The women\'s choir didn\'t sing today.', 'Let\'s play in Zoe\'s tree house.',
        'Dad\'s car wouldn\'t start this morning.', 'We\'re going to Uncle Ray\'s cabin.', 'The kitten\'s eyes haven\'t opened, so it can\'t see yet.', 'I\'ve lost Malik\'s pencil.',
        'That\'s Coach Bell\'s whistle.', 'Mom\'s garden doesn\'t need water today.', 'The hamster can\'t get out of its cage.', 'Where\'s Kenji\'s library book?',
        'The two dogs\' leashes are tangled.', 'The farmer\'s pigs aren\'t in her barn.', 'Ms. Diaz\'s class won\'t have recess today.', 'She\'s wearing Aunt Rosa\'s sweater.',
        'The robin\'s nest fell, but its eggs aren\'t broken.', 'I\'d like to read Ava\'s story.', 'Both cats\' bowls were empty.', 'It\'s time to give the horse its dinner.',
        'They\'re playing in the children\'s park.', 'Hana\'s mom says we\'re late.', 'The baby\'s bottle isn\'t warm.', 'Isn\'t that Diego\'s jacket?',
        'The geese\'s nest is near the pond.', 'Grandpa\'s glasses aren\'t on the table.', 'The robin built its nest, and it\'s full of eggs.', 'We couldn\'t see the mice\'s hole.',
    ].map(ap);

    // Plain plurals that students wrongly write with an apostrophe.
    const PLAIN = [
        'We picked three {apple} from the tree.', 'All the {bird} sang in the morning.', 'My grandma has two {cat}.', 'There are four {cookie} left in the jar.',
        'The farmer sells fresh {egg} every Saturday.', 'We saw five {duck} on the pond.', 'All the {student} lined up for lunch.', 'Six {horse} ran across the field.',
        'Our team won three {game} in a row.', 'The {flower} in the garden are blooming.', 'I need two {pencil} for the test.', 'Two {kite} floated over the beach.',
        'My little brother lost both of his {mitten}.', 'The {tree} in the park are very old.', 'Mom bought a bag of {orange}.', 'Both {puppy} chewed the rug.',
    ].map(s => {
        const w = s.match(/\{(\w+)\}/)[1];
        return { s, w, pl: w === 'puppy' ? 'puppies' : w + 's', topic: 'plain-' + s };
    });

    LA.register({
        course: 'grammar',
        id: 4,
        goals: [
            'Use an apostrophe + s to show that <b>one</b> owner has something (<i>the dog’s bone</i>).',
            'Show that <b>more than one</b> owner has something (<i>the dogs’ bones</i>, <i>the children’s toys</i>).',
            'Tell plurals (<i>dogs</i>) from possessives (<i>dog’s, dogs’</i>) — plurals never get an apostrophe.',
            'Write <b>contractions</b> with the apostrophe exactly where the letters are missing.',
            'Choose between <i>its/it’s, your/you’re, their/they’re, whose/who’s</i>.',
        ],
        reminder: 'One owner: add ’s (the dog’s bone). Plural owner ending in s: add ’ (the dogs’ bones). Plural owner without s: add ’s (the children’s toys). Contractions: the apostrophe stands for missing letters (do not → don’t). Plurals and its/your/their/whose never take an apostrophe.',
        tutorial: [
            {
                h: 'The apostrophe has two jobs',
                html: `<p>The apostrophe ( <b>’</b> ) is a tiny mark with two big jobs.</p>
                    <div class="la-cols"><div><h4>Job 1: Shows an owner</h4><p>the <b>dog’s</b> bone<br>(the bone belongs to the dog)</p></div>
                    <div><h4>Job 2: Shows missing letters</h4><p><b>don’t</b> = do not<br>(the apostrophe replaces the <i>o</i>)</p></div></div>
                    <div class="la-warn"><b>It has no third job!</b> An apostrophe never makes a word plural.<br>
                    ❌ We picked three apple’s. &nbsp; ✅ We picked three apples.<br>❌ Taco’s $2 &nbsp; ✅ Tacos $2</div>`,
            },
            {
                h: 'One owner: add ’s',
                html: `<p>A <b>possessive noun</b> shows who or what owns something. When there is <b>one</b> owner, add <b>’s</b>.</p>
                    <table><tr><th>Owner</th><th>Possessive</th><th>Phrase</th></tr>
                    <tr><td>dog</td><td>dog<b>’s</b></td><td>the dog’s bowl</td></tr>
                    <tr><td>teacher</td><td>teacher<b>’s</b></td><td>the teacher’s desk</td></tr>
                    <tr><td>Maya</td><td>Maya<b>’s</b></td><td>Maya’s kite</td></tr>
                    <tr><td>baby</td><td>baby<b>’s</b></td><td>the baby’s bottle</td></tr></table>
                    <div class="la-tip"><b>Flip test:</b> if you can say "the ___ of the ___" or "the ___ that belongs to ___", you need a possessive.
                    <i>the bone of the dog</i> → <i>the dog’s bone</i>.</div>
                    <p><b>Names that end in s</b> (James, Carlos, Ms. Ross): most writers add ’s — <i>James’s bike</i>. Some add only an
                    apostrophe — <i>James’ bike</i>. Both are correct; just be consistent.</p>`,
            },
            {
                h: 'More than one owner',
                html: `<p>First write the <b>plural</b>. Then look at its last letter.</p>
                    <table><tr><th>Plural ends in s?</th><th>Add</th><th>Examples</th></tr>
                    <tr><td><b>Yes</b> (dogs, girls, babies)</td><td>just <b>’</b></td><td>the dogs<b>’</b> bowls, the girls<b>’</b> team, the babies<b>’</b> blankets</td></tr>
                    <tr><td><b>No</b> (children, men, mice)</td><td><b>’s</b></td><td>the children<b>’s</b> toys, the men<b>’s</b> hats, the mice<b>’s</b> nest</td></tr></table>
                    <div class="la-key"><b>Three steps every time:</b> 1. Who is the owner? 2. One owner or more than one? Write that word. 3. Add the ending:
                    <b>’s</b>, unless the word already ends in s because it is plural — then add only <b>’</b>.</div>
                    <div class="la-warn"><b>Common mistake:</b> ❌ child<b>rens’</b>, ❌ mens’ — there are no such words as <i>childrens</i> or <i>mens</i>.
                    ✅ children’s, men’s.</div>`,
            },
            {
                h: 'dogs, dog’s, or dogs’?',
                html: `<p>These three sound exactly the same, so you must think about the <b>meaning</b>.</p>
                    <table><tr><th>Word</th><th>Meaning</th><th>Example</th></tr>
                    <tr><td>dogs</td><td>more than one dog (no owning)</td><td>Three <b>dogs</b> barked.</td></tr>
                    <tr><td>dog’s</td><td>one dog owns something</td><td>The <b>dog’s</b> tail wagged.</td></tr>
                    <tr><td>dogs’</td><td>more than one dog owns something</td><td>The two <b>dogs’</b> tails wagged.</td></tr></table>
                    <div class="la-tip"><b>Ask two questions:</b> Is it owning something? (If not, no apostrophe.) Is there one owner or more?
                    The words around it give clues: <i>two, three, both, all</i> mean more than one.</div>`,
            },
            {
                h: 'Contractions: squeeze two words into one',
                html: `<p>A <b>contraction</b> joins two words and leaves out some letters. The apostrophe goes <b>exactly where the letters were taken out</b>.</p>
                    <table><tr><th>With not</th><th>With am / is / are</th><th>With will</th><th>With have / would</th></tr>
                    <tr><td>do not → don’t<br>is not → isn’t<br>did not → didn’t<br>could not → couldn’t</td>
                    <td>I am → I’m<br>she is → she’s<br>we are → we’re<br>that is → that’s</td>
                    <td>I will → I’ll<br>they will → they’ll<br>it will → it’ll</td>
                    <td>I have → I’ve<br>we have → we’ve<br>I would → I’d<br>could have → could’ve</td></tr></table>
                    <div class="la-warn"><b>Odd ones:</b> <i>will not → won’t</i> (the spelling changes), <i>cannot → can’t</i>, <i>let us → let’s</i>, <i>of the clock → o’clock</i>.</div>
                    <div class="la-key"><b>Double-duty contractions.</b> ’s can mean <b>is</b> or <b>has</b>; ’d can mean <b>would</b> or <b>had</b>. Look at the next word:
                    <ul><li>She’s <b>late</b> (she <b>is</b>) · She’s <b>left</b> (she <b>has</b> left)</li>
                    <li>I’d <b>like</b> it (I <b>would</b>) · I’d <b>seen</b> it (I <b>had</b> seen)</li></ul>
                    And watch <b>let’s</b> (let us: <i>Let’s go!</i>) versus <b>lets</b> (allows: <i>Mom lets us swim.</i>).</div>
                    <div class="la-warn"><b>Common mistake:</b> ❌ does’nt, ❌ did’nt. The missing letter is the <b>o</b> in <i>not</i>, so the apostrophe goes
                    between <b>n</b> and <b>t</b>: ✅ doesn’t, ✅ didn’t.</div>`,
            },
            {
                h: 'its or it’s? your or you’re?',
                html: `<p>These pairs trip up even grown-ups. The rule is simple: <b>the one with the apostrophe is always a contraction.</b></p>
                    <table><tr><th>Contraction (two words)</th><th>Owner word (no apostrophe!)</th></tr>
                    <tr><td><b>it’s</b> = it is / it has: <i>It’s raining.</i></td><td><b>its</b>: <i>The bird flapped its wings.</i></td></tr>
                    <tr><td><b>you’re</b> = you are: <i>You’re funny.</i></td><td><b>your</b>: <i>Is this your hat?</i></td></tr>
                    <tr><td><b>they’re</b> = they are: <i>They’re late.</i></td><td><b>their</b>: <i>They lost their keys.</i></td></tr>
                    <tr><td><b>who’s</b> = who is / who has: <i>Who’s there?</i></td><td><b>whose</b>: <i>Whose coat is this?</i></td></tr></table>
                    <div class="la-key"><b>The say-it-long test:</b> read the sentence with the two long words (<i>it is, you are</i>). If it makes sense, use the
                    contraction. If it sounds silly — "The bird flapped <i>it is</i> wings" — use the word with no apostrophe.</div>
                    <p>Owner words like <i>his, hers, its, ours, yours, theirs</i> <b>never</b> take an apostrophe.</p>`,
            },
            {
                h: 'Special owners: pairs, time and long names',
                html: `<p><b>Two owners — shared or separate?</b></p>
                    <table><tr><th>Meaning</th><th>Rule</th><th>Example</th></tr>
                    <tr><td>They <b>share one</b> thing</td><td>only the <b>last</b> name gets ’s</td><td><b>Mia and Leo’s</b> dog (one dog, both own it)</td></tr>
                    <tr><td>Each has <b>their own</b></td><td><b>each</b> name gets ’s</td><td><b>Mia’s and Leo’s</b> backpacks (two backpacks)</td></tr></table>
                    <p><b>Time and money can "own" things:</b> a day<b>’s</b> work, a week<b>’s</b> vacation, a dollar<b>’s</b> worth, two weeks<b>’</b> notice, five dollars<b>’</b> worth.
                    Use the same rules: one → ’s; plural ending in s → ’.</p>
                    <p><b>Long names and phrases:</b> the ’s goes at the very end — my sister-in-law<b>’s</b> car, someone else<b>’s</b> coat.</p>
                    <p><b>everyone, someone, nobody</b> DO take ’s: everyone<b>’s</b> turn, nobody<b>’s</b> fault. (Only the pronouns <i>its, hers, ours, yours, theirs</i> never do.)</p>
                    <p><b>Names ending in s:</b> one person → ’s (James<b>’s</b> bike, the boss<b>’s</b> desk, Mr. Jones<b>’s</b> car). A whole family → make the plural first, then add ’:
                    the Joneses<b>’</b> house, the Garcias<b>’</b> boat.</p>
                    <div class="la-warn"><b>No apostrophe for plain plurals</b> — not even with numbers and capital letters: the 1990<b>s</b>, two DVD<b>s</b>, three TV<b>s</b>.</div>`,
            },
            {
                h: 'Putting it together: apostrophe check',
                html: `<p>Every time you write an apostrophe, ask:</p>
                    <ol><li><b>Is it showing an owner?</b> → One owner: <b>’s</b>. Plural with s: <b>’</b>. Plural without s: <b>’s</b>.</li>
                    <li><b>Is it showing missing letters?</b> → Put it exactly where the letters left.</li>
                    <li><b>Neither?</b> → Take it out! Plurals and <i>its, your, their, whose</i> need no apostrophe.</li></ol>
                    <div class="la-model">The children’s garden is behind Ms. Park’s classroom. It’s full of tomatoes, but the plants aren’t ready yet.
                    The two rabbits’ hutch sits next to it, and its door doesn’t latch.</div>`,
            },
        ],
        summary: [
            { topic: 'One owner', points: ['Add ’s: the dog’s bowl, Maya’s kite', 'Names ending in s: James’s (or James’)'] },
            { topic: 'More than one owner', points: ['Plural ends in s → add ’: the girls’ team', 'No s → add ’s: the children’s toys'] },
            { topic: 'Contractions', points: ['Apostrophe = missing letters: don’t, I’m, we’ll', 'won’t = will not; can’t = cannot', 'Not does’nt!'] },
            { topic: 'No apostrophe', points: ['Plain plurals: apples, dogs, the 1990s, DVDs', 'its, your, their, whose (owner words)'] },
            { topic: 'Special owners', points: ['Shared: Mia and Leo’s dog · Separate: Mia’s and Leo’s bikes', 'a day’s work, two weeks’ notice, everyone’s turn, the Joneses’ house', '’s = is or has; ’d = would or had; let’s = let us'] },
        ],
        examples: [
            {
                title: 'One owner', q: 'Write the possessive: <i>the bone that belongs to the puppy</i> → the ___ bone',
                steps: ['The owner is the puppy — just one.', 'One owner: add ’s.', 'puppy + ’s = puppy’s.'],
                answer: 'the <b>puppy’s</b> bone',
            },
            {
                title: 'Plural owner ending in s', q: 'Write the possessive: <i>the nests of the birds</i> → the ___ nests',
                steps: ['The owners are the birds — more than one.', 'The plural <i>birds</i> already ends in s.', 'Add only an apostrophe after the s.'],
                answer: 'the <b>birds’</b> nests',
            },
            {
                title: 'Plural owner without s', q: 'Write the possessive: <i>the coats of the children</i> → the ___ coats',
                steps: ['The owners are the children — more than one.', 'The plural <i>children</i> does not end in s.', 'So add ’s, just like a singular owner.'],
                answer: 'the <b>children’s</b> coats',
            },
            {
                title: 'Plural or possessive?', q: 'Choose: <i>The two (girls / girl’s / girls’) bikes were locked.</i>',
                steps: ['Do the girls own something? Yes — the bikes.', 'How many girls? <i>two</i> → more than one.', 'Plural ending in s + apostrophe.'],
                answer: '<b>girls’</b>',
            },
            {
                title: 'Make a contraction', q: 'Write the contraction for <b>does not</b>.',
                steps: ['Push the words together: doesnot.', 'Take out the letter <b>o</b> in <i>not</i>.', 'Put the apostrophe where the o was: doesn’t (not does’nt).'],
                answer: '<b>doesn’t</b>',
            },
            {
                title: 'its or it’s?', q: 'Choose: <i>The turtle pulled (its / it’s) head inside.</i>',
                steps: ['Say it long: "The turtle pulled <i>it is</i> head inside." That sounds silly.', 'So it is not the contraction.', 'The head belongs to the turtle → owner word <b>its</b>, no apostrophe.'],
                answer: '<b>its</b>',
            },
            { title: 'Shared or separate?', q: 'Choose: "(Ana and Rosa’s / Ana’s and Rosa’s) mother is a vet." (They are sisters.)', steps: ['Sisters have the same mother — they share ONE owner relationship.', 'When two people share one thing, only the last name gets ’s.', 'Separate things would need ’s on each name.'], answer: '<b>Ana and Rosa’s</b> mother' },
            { title: 'is or has?', q: 'What does <b>She’s</b> stand for in "She’s already left"?', steps: ['Look at the word after the contraction: <i>left</i>.', '<i>left</i> is a past form (like <i>been, seen, gone</i>).', '"She is left" makes no sense; "she has left" does.'], answer: '<b>she has</b>' },
            {
                title: 'Correct the sentence', q: 'Fix all 5 mistakes: <i>the dogs bone isnt in it’s bowl</i>',
                steps: ['First word needs a capital: <b>The</b>.', '<i>dogs bone</i>: the bone belongs to the dog, and <i>its bowl</i> tells us there is one dog → <b>dog’s</b>.', '<i>isnt</i> = is not → <b>isn’t</b>.', '<i>it’s bowl</i>: "it is bowl" is silly → <b>its</b>.', 'It is a statement, so it ends with a period.'],
                answer: '<b>The dog’s bone isn’t in its bowl.</b>',
            },
        ],
        practice: [
            {
                id: 'how-many-owners', name: 'One owner or more?', level: 1,
                directions: 'Read each possessive. Is there one owner or more than one owner? Circle one.',
                gen(rng) {
                    const it = ownerItem(rng, rng.pick(['sg', 'sg', 'pl', 'pl', 'irr', 'name']));
                    const [ts, tp] = thingForms(rng.pick(it.o ? it.o.things : NTHINGS));
                    const thing = it.one ? rng.pick([ts, tp]) : tp;
                    const phrase = `${it.kind === 'name' ? '' : 'the '}<b>${it.right}</b> ${thing}`;
                    return {
                        topic: 'own-' + it.right, q: phrase, ans: LA.choice2(it.one ? 'one owner' : 'more than one owner', ['one owner', 'more than one owner']),
                        hint: 'Cover the apostrophe and anything after it. Is the word left singular or plural?',
                        sol: it.why,
                    };
                },
            },
            {
                id: 'make-contraction', name: 'Make the contraction', level: 1,
                directions: 'Write the contraction for each pair of words.',
                gen(rng) {
                    const x = rng.pick(CON);
                    return { topic: 'con-' + x.w, q: `<b>${x.w}</b> →`, ans: LA.text(x.c), hint: 'Push the two words together. Which letters drop out? The apostrophe goes in their place.', sol: conWhy(x) };
                },
            },
            {
                id: 'contraction-words', name: 'Which two words?', level: 1,
                directions: 'Write the two words that make each contraction.',
                gen(rng) {
                    const x = rng.pick(CON);
                    return {
                        topic: 'con-' + x.w, q: `<b>${x.c}</b> =`, ans: LA.text(x.w, [x.w, ...x.alt]),
                        hint: 'Which letters does the apostrophe stand for? Put them back.', sol: conWhy(x),
                    };
                },
            },
            {
                id: 'hidden-word', name: 'Which word is hiding?', level: 1,
                directions: 'Circle the letter of the correct answer.',
                gen(rng) {
                    const r = rng.next();
                    if (r < 0.62) {
                        const e = rng.pick(HIDDEN);
                        const [sent, c, right, other, why] = e;
                        const opts = right < other ? [right, other] : [other, right];
                        return {
                            q: `<i>${sent}</i> — What does <b>${c}</b> stand for here?`, ans: LA.mc(null, right, opts, { keepOrder: true, inline: true }),
                            hint: 'Look at the word right after the contraction. Is it a past form like been, seen or eaten? Or a plain verb, a noun or an adjective?',
                            sol: `<b>${right}</b>. ${why}`,
                        };
                    }
                    if (r < 0.9) {
                        const [sent, right, wrong] = rng.pick(LETS);
                        return {
                            q: `<i>${sent.replace('___', LA.blank)}</i>`, ans: LA.mc(rng, right, [wrong], { inline: true }),
                            hint: 'Can you say "let us" in the blank? Then use the contraction. If it means "allows," use the word without an apostrophe.',
                            sol: /’/.test(right) ? `<b>${right}</b> = let us.` : `<b>${right}</b> means "allows" — no letters are missing, so no apostrophe.`,
                        };
                    }
                    const [c, right, wrong, why] = rng.pick([
                        ['won’t', 'will not', ['would not', 'want not'], 'An odd one: the spelling changes, but <b>won’t</b> means <b>will not</b>.'],
                        ['can’t', 'cannot', ['can it', 'could not'], '<b>can’t</b> = <b>cannot</b>; the apostrophe replaces the missing <i>no</i>.'],
                        ['o’clock', 'of the clock', ['on the clock', 'out of clock'], '<b>o’clock</b> is short for <b>of the clock</b>.'],
                        ['shan’t', 'shall not', ['should not', 'shan not'], '<b>shan’t</b> is an old-fashioned contraction of <b>shall not</b>.'],
                    ]);
                    return {
                        q: `What does <b>${c}</b> stand for?`, ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'This is one of the odd contractions. Which words would make sense in a sentence?',
                        sol: why,
                    };
                },
            },
            {
                id: 'plural-or-possessive', name: 'Plural or possessive?', level: 1,
                directions: 'Does the underlined word name more than one (plural), or show an owner (possessive)? Circle one.',
                gen(rng) {
                    const opts = ['plural', 'possessive'];
                    if (rng.bool(0.45)) {
                        const p = rng.pick(PLAIN);
                        return {
                            topic: p.topic, q: `<i>${p.s.replace(/\{\w+\}/, `<u>${p.pl}</u>`)}</i>`, ans: LA.choice2('plural', opts),
                            hint: 'Does the word own anything? Is there an apostrophe?',
                            sol: `<b>${p.pl}</b> just means more than one ${p.w}. Nothing is owned, so there is no apostrophe — it is <b>plural</b>.`,
                        };
                    }
                    const it = ownerItem(rng, rng.pick(['sg', 'pl', 'irr', 'name']));
                    const [ts, tp] = thingForms(rng.pick(it.o ? it.o.things : NTHINGS));
                    const thing = it.one ? ts : tp;
                    const pred = rng.pick(it.o ? it.o.preds : NPREDS).split('|')[it.one ? 0 : 1];
                    const lead = it.kind === 'name' ? '' : it.one ? 'The ' : `The ${rng.pick(NUM)} `;
                    return {
                        topic: 'own-' + it.right, q: `<i>${lead}<u>${it.right}</u> ${thing} ${pred}.</i>`, ans: LA.choice2('possessive', opts),
                        hint: 'Does the word own anything? Is there an apostrophe?',
                        sol: `The ${thing} ${it.one ? 'belongs' : 'belong'} to ${it.kind === 'name' ? it.owner : 'the ' + it.owner}, so <b>${it.right}</b> is <b>possessive</b>.`,
                    };
                },
            },
            {
                id: 'write-possessive', name: 'Write the possessive', level: 2,
                directions: 'Rewrite each phrase using a possessive noun. Write only the possessive word.',
                gen(rng) {
                    const it = ownerItem(rng, rng.pick(KINDS));
                    const [ts, tp] = thingForms(rng.pick(it.o ? it.o.things : NTHINGS));
                    const thing = it.one ? ts : tp;
                    const own = it.kind === 'name' || it.kind === 'sname' ? it.owner : 'the ' + it.owner;
                    const isName = it.kind === 'name' || it.kind === 'sname';
                    const phr = isName || rng.bool() ? `the ${thing} that ${it.one && thing === ts ? 'belongs' : 'belong'} to ${own}` : `the ${thing} of ${own}`;
                    const start = it.kind === 'name' || it.kind === 'sname' ? '' : 'the ';
                    return {
                        topic: 'own-' + it.right, q: `<i>${phr}</i> → ${start}${LA.blank} ${thing}`,
                        ans: LA.text(it.right, it.accept),
                        hint: 'Who is the owner? Is it one or more than one? Does the owner word already end in s because it is plural?',
                        sol: it.why,
                    };
                },
            },
            {
                id: 'choose-possessive', name: 'Choose the right form', level: 2,
                directions: 'Read both sentences. Circle the word that correctly completes the second sentence.',
                gen(rng) {
                    const o = rng.pick(OWN);
                    const n = rng.pick(NUM);
                    const one = rng.bool();
                    const cue = one ? `There is one ${o.sg} in the picture.` : `There are ${n} ${o.pl} in the picture.`;
                    const choices = o.irr ? [possSg(o), possPl(o), o.pl + 's' + A] : [possSg(o), possPl(o), o.pl];
                    if (rng.bool(0.25) && !one) {
                        return {
                            topic: 'own-' + possPl(o), q: `<i>${cue}</i> All ${n} ${LA.blank} are asleep.`, ans: LA.mc(rng, o.pl, [possSg(o), o.irr ? possPl(o) : possPl(o)].filter(c => c !== o.pl), { inline: true }),
                            hint: 'Does the word in the blank own something? If not, it needs no apostrophe.',
                            sol: `Nothing is owned here — it just means more than one ${o.sg}: <b>${o.pl}</b>. Plurals never get an apostrophe.`,
                        };
                    }
                    const [ts, tp] = thingForms(rng.pick(o.things));
                    const pred = rng.pick(o.preds).split('|')[one ? 0 : 1];
                    const right = one ? possSg(o) : possPl(o);
                    return {
                        topic: 'own-' + right, q: `<i>${cue}</i> The ${LA.blank} ${one ? ts : tp} ${pred}.`,
                        ans: LA.mc(rng, right, choices.filter(c => c !== right), { inline: true }),
                        hint: 'The first sentence tells you how many owners there are. Then: does the owner word end in s because it is plural?',
                        sol: one ? `One ${o.sg} owns it → <b>${right}</b>.` : o.irr ? `More than one owner, and <i>${o.pl}</i> does not end in s → <b>${right}</b>.` : `More than one owner, and <i>${o.pl}</i> already ends in s → add only an apostrophe: <b>${right}</b>.`,
                    };
                },
            },
            {
                id: 'contraction-in-sentence', name: 'Contractions in sentences', level: 2,
                directions: 'Write the contraction for the underlined words.',
                gen(rng) {
                    const x = rng.pick(CSENT);
                    const q = x.s.replace(/\{(.+?)\}/, '<u>$1</u>');
                    const first = /^\{/.test(x.s);
                    const c = first ? LA.cap(x.x.c) : x.x.c;
                    return { topic: [x.topic, 'con-' + x.x.w], q: `<i>${q}</i>`, ans: LA.text(c), hint: 'Which letters will you leave out? Put the apostrophe right where they were.', sol: conWhy(x.x) };
                },
            },
            {
                id: 'its-its', name: 'its or it’s? your or you’re?', level: 2,
                directions: 'Circle the word that correctly completes each sentence.',
                gen(rng) {
                    const p = rng.pick(PAIRS);
                    return {
                        topic: p.topic, q: `<i>${p.s.replace('___', LA.blank)}</i>`, ans: LA.mc(rng, p.r, [p.w], { inline: true }),
                        hint: 'Try the say-it-long test: put in "it is," "you are," "they are," or "who is." Does the sentence still make sense?',
                        sol: pairWhy(p),
                    };
                },
            },
            {
                id: 'where-apostrophe', name: 'Where does the apostrophe go?', level: 2,
                directions: 'Circle the contraction with the apostrophe in the right place.',
                gen(rng) {
                    const x = rng.pick(CON.filter(c => !/^(he|she)'?ll$/.test(c.c.replace(A, "'"))));
                    const plain = x.c.replace(A, '');
                    const at = x.c.indexOf(A);
                    const cands = [plain.slice(0, at - 1) + A + plain.slice(at - 1), plain.slice(0, at + 1) + A + plain.slice(at + 1), plain + A, A + plain];
                    const wrong = [...new Set(cands)].filter(c => c !== x.c && !c.startsWith(A)).slice(0, 2);
                    return {
                        topic: 'con-' + x.w, q: `<b>${x.w}</b>`, ans: LA.mc(rng, x.c, wrong, { inline: true }),
                        hint: `Which letters are missing from "${x.w}"? The apostrophe sits exactly in their place.`,
                        sol: conWhy(x),
                    };
                },
            },
            {
                id: 'joint-separate', name: 'Shared or separate?', level: 2,
                directions: 'Read the clue in ( ). Then choose the possessive that fits.',
                gen(rng) {
                    const e = rng.pick(JOINT);
                    const [sent, a, b, shared, ctx] = e;
                    const f = jointForms(e);
                    const right = shared ? f.joint : f.sep;
                    const wrong = [shared ? f.sep : f.joint, rng.pick([f.half, f.none])];
                    return {
                        q: `<i>${sent.replace('___', LA.blank)}</i> (${ctx})`, ans: LA.mc(rng, right, wrong),
                        hint: 'Do the two people share ONE thing, or does each have his or her OWN?',
                        sol: shared ? `They share one thing, so only the last name gets ’s: <b>${right}</b>.` : `Each one has a separate thing, so each name gets ’s: <b>${right}</b>.`,
                    };
                },
            },
            {
                id: 'special-poss', name: 'Special possessives', level: 2,
                directions: 'Write the word that goes in the blank. Watch the apostrophe!',
                gen(rng) {
                    const e = rng.pick(SPECIAL);
                    const [ph, right, alt, why] = e;
                    return {
                        q: ph.replace('___', LA.blank), ans: LA.text(right, [right, ...alt]),
                        hint: 'Who or what is the owner? Is it one or more than one? Does the plural end in s? (Plain plurals get no apostrophe at all.)',
                        sol: `<b>${right}</b>. ${why}`,
                    };
                },
            },
            {
                id: 'fix-apostrophe', name: 'Fix the apostrophe', level: 3,
                directions: 'One word in each sentence has an apostrophe mistake. Write that word correctly.',
                gen(rng) {
                    const k = rng.pick(['poss', 'poss', 'plain', 'con', 'pair']);
                    if (k === 'plain') {
                        const p = rng.pick(PLAIN);
                        const bad = p.w + A + 's';
                        return { topic: p.topic, q: `<i>${p.s.replace(/\{\w+\}/, bad)}</i>`, ans: LA.text(p.pl), hint: 'Does that word really own anything?', sol: `<i>${bad}</i> → <b>${p.pl}</b>. It just means more than one ${p.w}; plurals never get an apostrophe.` };
                    }
                    if (k === 'con') {
                        const x = rng.pick(CSENT.filter(y => /n't$/.test(y.x.c.replace(A, "'")) && y.x.c !== `won${A}t` && y.x.c !== `can${A}t`));
                        const bad = x.x.c.replace(`n${A}t`, `${A}nt`);
                        return { topic: [x.topic, 'con-' + x.x.w], q: `<i>${x.s.replace(/\{(.+?)\}/, bad)}</i>`, ans: LA.text(x.x.c), hint: 'Which letter is missing in the contraction? Is the apostrophe in its place?', sol: `<i>${bad}</i> → <b>${x.x.c}</b>. ${conWhy(x.x)}` };
                    }
                    if (k === 'pair') {
                        const p = rng.pick(PAIRS);
                        const q = p.s.replace('___', p.w);
                        return { topic: p.topic, q: `<i>${q}</i>`, ans: LA.text(p.r), hint: 'Look for its/it’s, your/you’re, their/they’re, or whose/who’s. Try the say-it-long test.', sol: `<i>${p.w}</i> → <b>${p.r}</b>. ${pairWhy(p)}` };
                    }
                    const o = rng.pick(OWN);
                    const one = rng.bool();
                    const n = rng.pick(NUM);
                    const cue = one ? `There is one ${o.sg} in the picture.` : `There are ${n} ${o.pl} in the picture.`;
                    const [ts, tp] = thingForms(rng.pick(o.things));
                    const pred = rng.pick(o.preds).split('|')[one ? 0 : 1];
                    const right = one ? possSg(o) : possPl(o);
                    const bad = one ? (o.irr ? o.sg : rng.pick([o.pl, possPl(o)])) : o.irr ? rng.pick([o.pl + 's' + A, o.pl]) : rng.pick([o.pl, possSg(o)]);
                    return {
                        topic: 'own-' + right, q: `<i>${cue} The ${bad} ${one ? ts : tp} ${pred}.</i>`, ans: LA.text(right),
                        hint: 'Who owns something in the second sentence? The first sentence tells how many owners there are.',
                        sol: `<i>${bad}</i> → <b>${right}</b>. ${one ? `One ${o.sg} owns it, so add ${A}s.` : o.irr ? `<i>${o.pl}</i> is plural without an s, so add ${A}s.` : `<i>${o.pl}</i> is plural and ends in s, so add only ${A}.`}`,
                    };
                },
            },
            {
                id: 'combine-possessive', name: 'Combine with a possessive', level: 3,
                directions: 'Combine the two sentences into one by using a possessive noun. Write the new sentence.',
                gen(rng) {
                    const it = ownerItem(rng, rng.pick(['sg', 'sg', 'pl', 'irr', 'name', 'sname']));
                    const [ts, tp] = thingForms(rng.pick(it.o ? it.o.things : NTHINGS));
                    const thing = it.one ? ts : tp;
                    const many = thing === tp;
                    const pred = rng.pick(it.o ? it.o.preds : NPREDS).split('|')[many ? 1 : 0];
                    const own = it.kind === 'name' || it.kind === 'sname' ? it.owner : 'the ' + it.owner;
                    const s1 = `The ${thing} ${many ? 'belong' : 'belongs'} to ${own}.`;
                    const s2 = `The ${thing} ${pred}.`;
                    const make = form => `${it.kind === 'name' || it.kind === 'sname' ? form : 'The ' + form} ${thing} ${pred}.`;
                    return {
                        topic: 'own-' + it.right, q: `<i>${s1} ${s2}</i>`, ans: LA.rewrite(make(it.right), it.accept.map(make)),
                        hint: `Start with the owner. Ask: one owner or more? Then add the right ending and the ${thing}.`,
                        sol: `${it.why} → <b>${make(it.right)}</b>`,
                    };
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Each sentence has the number of mistakes shown (apostrophes, capitals, and end marks). Rewrite it correctly.',
                gen(rng) {
                    const s = rng.pick(DLR);
                    const fixes = [];
                    let words = s.split(' ').map((w, i) => {
                        const core = w.replace(/[.?!,]$/, '');
                        if (core.includes(A)) { fixes.push(`<b>${core}</b>`); return w.replace(A, ''); }
                        return w;
                    });
                    const its = words.findIndex(w => /^its[.,]?$/.test(w));
                    if (its >= 0 && rng.bool(0.7)) { words[its] = words[its].replace('its', `it${A}s`); fixes.push(`<b>its</b> (no apostrophe: it owns something)`); }
                    if (!s.split(' ')[0].includes(A) && rng.bool(0.6)) { fixes.push(`<b>${words[0]}</b> (capital)`); words[0] = lowerFirst(words[0]); }
                    let shown = words.join(' ');
                    if (rng.bool(0.5)) { shown = shown.replace(/[.?!]$/, ''); fixes.push('the end mark'); }
                    return {
                        q: `<b>${fixes.length} mistakes:</b> <i>${shown}</i>`, ans: LA.rewrite(s),
                        hint: 'Look for owners that need an apostrophe, contractions missing their apostrophe, its/it’s, the first capital, and the end mark.',
                        sol: `Fixes: ${fixes.join('; ')}.`,
                    };
                },
            },
        ],
        assignment: [
            ['how-many-owners', 3], ['make-contraction', 3], ['contraction-words', 3], ['hidden-word', 3], ['plural-or-possessive', 3],
            ['write-possessive', 4], ['choose-possessive', 4], ['contraction-in-sentence', 3], ['its-its', 4], ['where-apostrophe', 3], ['joint-separate', 3], ['special-poss', 3],
            ['fix-apostrophe', 4], ['combine-possessive', 3], ['correct-sentence', 4],
        ],
    });
})();
