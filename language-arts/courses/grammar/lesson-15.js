/* Grammar · Step 15 · Objects & Complements: What Comes After the Verb (grades 4–6). */
(function () {
    'use strict';
    const cap = LA.cap;

    // ── Tagged sentence bank ──
    // [words|TAG]: S subject, V verb, DO direct object, OP object of a preposition, ADV adverb,
    // PN predicate noun, PA predicate adjective. The head word of a phrase is its last word
    // (a capitalized name like "Mr. Diaz" counts as one head).
    const TB = [
        // Action verbs with a direct object
        '[The squirrel|S] [buried|V] [three acorns|DO] under [the oak tree|OP].',
        '[Maya|S] [kicked|V] [the ball|DO] into [the net|OP].',
        '[Our class|S] [planted|V] [a maple tree|DO] [yesterday|ADV].',
        '[The chef|S] [tasted|V] [the sauce|DO] [carefully|ADV].',
        '[Grandpa|S] [fixed|V] [the squeaky gate|DO] with [a screwdriver|OP].',
        '[The puppy|S] [chewed|V] [my sneaker|DO].',
        '[Leo|S] [caught|V] [the ball|DO] with [one hand|OP].',
        '[The scientists|S] [studied|V] [the fossil|DO] for [hours|OP].',
        '[We|S] [visited|V] [the aquarium|DO] on [Saturday|OP].',
        '[Rosa|S] [painted|V] [a mural|DO] on [the gym wall|OP].',
        '[The farmers|S] [grow|V] [corn|DO] in [the valley|OP].',
        '[A hawk|S] [snatched|V] [a mouse|DO] from [the field|OP].',
        '[Dad|S] [washed|V] [the dishes|DO] after [dinner|OP].',
        '[The children|S] [built|V] [a snow fort|DO] in [the yard|OP].',
        '[Kenji|S] [opened|V] [the window|DO] [quietly|ADV].',
        '[The wind|S] [scattered|V] [the leaves|DO] across [the lawn|OP].',
        '[Our team|S] [won|V] [the championship|DO] [again|ADV].',
        '[I|S] [lost|V] [my library card|DO] at [the mall|OP].',
        '[The beavers|S] [built|V] [a dam|DO] across [the stream|OP].',
        '[Ava|S] [read|V] [the whole book|DO] in [one day|OP].',
        '[The detective|S] [found|V] [a clue|DO] under [the rug|OP].',
        '[Mom|S] [carried|V] [the groceries|DO] up [the stairs|OP].',
        '[The goalie|S] [blocked|V] [the shot|DO].',
        '[My sister|S] [writes|V] [poems|DO] in [her notebook|OP].',
        '[The pilot|S] [flew|V] [the plane|DO] through [the clouds|OP].',
        '[Jamal|S] [climbed|V] [the rope|DO] in [gym class|OP].',
        '[The volunteers|S] [cleaned|V] [the beach|DO] on [Saturday|OP].',
        '[Ms. Lopez|S] [rang|V] [the bell|DO] at [noon|OP].',
        '[The baby|S] [dropped|V] [her rattle|DO].',
        '[We|S] [ate|V] [sandwiches|DO] by [the lake|OP].',
        '[The storm|S] [knocked|V] [a branch|DO] onto [our roof|OP].',
        '[Hector|S] [borrowed|V] [a pencil|DO] from [Ana|OP].',
        '[The bees|S] [make|V] [honey|DO] from [nectar|OP].',
        '[Grandma|S] [knits|V] [mittens|DO] for [the whole family|OP].',
        '[Lena|S] [finished|V] [her science project|DO] [early|ADV].',
        '[The mail carrier|S] [delivered|V] [a package|DO] to [our door|OP].',
        '[The kids|S] [watched|V] [the fireworks|DO] from [the hill|OP].',
        '[The bear|S] [smelled|V] [the honey|DO].',
        '[I|S] [felt|V] [the kitten\'s soft fur|DO].',
        '[Nora|S] [grew|V] [sunflowers|DO] by [the fence|OP].',
        '[Dev|S] [smelled|V] [smoke|DO] in [the kitchen|OP].',
        '[Ben|S] [turned|V] [the page|DO] [slowly|ADV].',
        '[The guard|S] [sounded|V] [the alarm|DO].',
        '[We|S] [invited|V] [Sam|DO] and [Priya|DO] to [the party|OP].',
        '[The cook|S] [chopped|V] [onions|DO] and [peppers|DO].',
        '[The choir|S] [sang|V] [a lullaby|DO].',
        '[Mr. Ortiz|S] [runs|V] [a bakery|DO] on [Main Street|OP].',
        '[The driver|S] [stopped|V] [the bus|DO] at [the corner|OP].',
        '[Max|S] [walked|V] [the dog|DO] [twice|ADV].',
        '[The kids|S] [played|V] [checkers|DO] after [school|OP].',
        '[Theo|S] [cracked|V] [two eggs|DO] into [the bowl|OP].',
        '[The coach|S] [blew|V] [her whistle|DO].',
        '[A spider|S] [spun|V] [a web|DO] in [the corner|OP].',
        '[Grandpa|S] [raised|V] [the flag|DO] at [sunrise|OP].',
        '[Ella|S] [set|V] [the vase|DO] on [the shelf|OP].',
        '[Ravi|S] [drew|V] [a dragon|DO] in [art class|OP].',
        '[The tired hikers|S] [reached|V] [the top|DO] by [noon|OP].',
        '[My cat|S] [knocked|V] [a cup|DO] off [the table|OP].',
        // Action verbs with no object
        '[The baby|S] [giggled|V] at [the puppy|OP].',
        '[The crowd|S] [cheered|V] [loudly|ADV].',
        '[The choir|S] [sang|V] [beautifully|ADV].',
        '[The guests|S] [arrived|V] [early|ADV].',
        '[The kitten|S] [slept|V] on [the windowsill|OP].',
        '[The sun|S] [shone|V] [brightly|ADV].',
        '[We|S] [waited|V] for [the bus|OP].',
        '[Maya|S] [ran|V] [home|ADV].',
        '[The rocket|S] [vanished|V] into [the clouds|OP].',
        '[The lion|S] [yawned|V] in [the shade|OP].',
        '[The bell|S] [rang|V] at [noon|OP].',
        '[The plane|S] [flew|V] over [the city|OP].',
        '[The door|S] [opened|V] [slowly|ADV].',
        '[The leaves|S] [fell|V] to [the ground|OP].',
        '[The kids|S] [swam|V] in [the lake|OP].',
        '[Grandpa|S] [smiled|V] at [the baby|OP].',
        '[The car|S] [stopped|V] at [the red light|OP].',
        '[The concert|S] [began|V] [late|ADV].',
        '[The ice|S] [melted|V] [quickly|ADV].',
        '[The tomatoes|S] [grew|V] [quickly|ADV] in [the sun|OP].',
        '[The dog|S] [barked|V] at [the mail carrier|OP].',
        '[Our family|S] [traveled|V] to [Mexico|OP].',
        '[The owl|S] [hooted|V] [softly|ADV].',
        '[Everyone|S] [waited|V] [patiently|ADV].',
        '[The ball|S] [rolled|V] under [the couch|OP].',
        '[Max|S] [walked|V] to [the park|OP].',
        '[The kids|S] [played|V] [outside|ADV].',
        '[Ava|S] [writes|V] [neatly|ADV].',
        '[Dev|S] [looked|V] at [the map|OP].',
        '[The sun|S] [rises|V] in [the east|OP].',
        '[The cat|S] [lay|V] in [the sunshine|OP].',
        '[We|S] [sat|V] in [the front row|OP].',
        '[The frogs|S] [croaked|V] [all night|ADV].',
        '[Hana|S] [laughed|V] at [the joke|OP].',
        '[The puppy|S] [hid|V] under [the bed|OP].',
        '[The geese|S] [flew|V] [south|ADV].',
        '[The baby|S] [sneezed|V] [twice|ADV].',
        // Linking verbs + predicate noun
        '[Mr. Diaz|S] [is|V] [our coach|PN].',
        '[The caterpillar|S] [became|V] [a moth|PN].',
        '[Robins|S] [are|V] [birds|PN].',
        '[My aunt|S] [is|V] [a pilot|PN].',
        '[Kara|S] [became|V] [captain|PN] of [the team|OP].',
        '[The whale|S] [is|V] [a mammal|PN].',
        '[Tokyo|S] [is|V] [a huge city|PN].',
        '[That tadpole|S] [will become|V] [a frog|PN].',
        '[Our dog|S] [is|V] [a beagle|PN].',
        '[Ms. Park|S] [was|V] [my first teacher|PN].',
        '[The tomato|S] [is|V] [a fruit|PN].',
        '[Leo|S] [remained|V] [class president|PN] for [two years|OP].',
        '[Mercury|S] [is|V] [the smallest planet|PN].',
        '[The winners|S] [were|V] [the twins|PN].',
        '[My favorite food|S] [is|V] [pizza|PN].',
        '[The oak|S] [is|V] [the tallest tree|PN] in [the park|OP].',
        '[Abraham Lincoln|S] [was|V] [a president|PN].',
        '[Basketball|S] [is|V] [my favorite sport|PN].',
        '[The shy puppy|S] [became|V] [a champion|PN].',
        '[Our new neighbor|S] [is|V] [a dentist|PN].',
        '[Frogs|S] [are|V] [amphibians|PN].',
        '[My grandpa|S] [was|V] [a firefighter|PN] for [thirty years|OP].',
        '[The Nile|S] [is|V] [a long river|PN].',
        '[Penguins|S] [are|V] [birds|PN] that cannot fly.',
        // Linking verbs + predicate adjective
        '[The soup|S] [smells|V] [delicious|PA].',
        '[The sauce|S] [tasted|V] [salty|PA].',
        '[The kitten\'s fur|S] [felt|V] [soft|PA].',
        '[The sky|S] [grew|V] [dark|PA].',
        '[The leaves|S] [turned|V] [red|PA] in [October|OP].',
        '[Dad|S] [looked|V] [tired|PA].',
        '[The kitchen|S] [smelled|V] [smoky|PA].',
        '[Robins|S] [are|V] [noisy|PA].',
        '[The music|S] [sounds|V] [cheerful|PA].',
        '[The lake|S] [was|V] [calm|PA] in [the morning|OP].',
        '[The twins|S] [seem|V] [happy|PA].',
        '[The water|S] [felt|V] [cold|PA].',
        '[The bread|S] [smells|V] [fresh|PA].',
        '[Our coach|S] [looks|V] [worried|PA].',
        '[The milk|S] [turned|V] [sour|PA].',
        '[The path|S] [appeared|V] [muddy|PA].',
        '[The baby|S] [grew|V] [sleepy|PA] after [lunch|OP].',
        '[The crowd|S] [became|V] [quiet|PA].',
        '[My grandpa|S] [is|V] [very tall|PA].',
        '[The cookies|S] [were|V] [warm|PA].',
        '[These grapes|S] [taste|V] [sweet|PA].',
        '[The thunder|S] [sounded|V] [close|PA].',
        '[The pancakes|S] [look|V] [fluffy|PA] and [golden|PA].',
        '[Everyone|S] [felt|V] [proud|PA] of [the team|OP].',
        '[The ocean|S] [appears|V] [calm|PA] [today|ADV].',
        '[The story|S] [was|V] [funny|PA] and [exciting|PA].',
        '[The puzzle|S] [seemed|V] [easy|PA].',
        '[The classroom|S] [stayed|V] [quiet|PA] during [the test|OP].',
        '[The bell|S] [sounded|V] [loud|PA] in [the empty hall|OP].',
        '[The bananas|S] [turned|V] [brown|PA].',
    ];

    // ── Indirect-object bank: [subject, verb, IO, DO, prepositions (first = usual), tail] ──
    const IOB = [
        ['Grandma', 'knitted', 'Leo', 'a scarf', ['for'], ''],
        ['Dad', 'made', 'us', 'pancakes', ['for'], 'on [Sunday|OP]'],
        ['Aunt Jo', 'sent', 'my cousin', 'a postcard', ['to'], 'from [Peru|OP]'],
        ['Leo', 'handed', 'the clerk', 'a coin', ['to'], ''],
        ['Ms. Park', 'told', 'the class', 'a riddle', ['to'], ''],
        ['Grandpa', 'built', 'the birds', 'a feeder', ['for'], ''],
        ['Ana', 'read', 'her sister', 'a story', ['to', 'for'], 'at [bedtime|OP]'],
        ['The waiter', 'brought', 'us', 'menus', ['to', 'for'], ''],
        ['Jamal', 'threw', 'the dog', 'a stick', ['to'], ''],
        ['Mom', 'bought', 'my brother', 'a sweater', ['for'], ''],
        ['The coach', 'gave', 'each player', 'a medal', ['to'], ''],
        ['Kai', 'saved', 'me', 'a seat', ['for'], 'on [the bus|OP]'],
        ['Our neighbor', 'lent', 'Dad', 'a ladder', ['to'], ''],
        ['Rosa', 'taught', 'the parrot', 'a new word', ['to'], ''],
        ['The guide', 'showed', 'the visitors', 'the cave', ['to'], ''],
        ['I', 'wrote', 'Grandma', 'a letter', ['to', 'for'], ''],
        ['The baker', 'sold', 'Mrs. Lee', 'a cake', ['to'], ''],
        ['Lucas', 'offered', 'the guests', 'lemonade', ['to'], ''],
        ['Mia', 'drew', 'her friend', 'a map', ['for'], ''],
        ['The zookeeper', 'fed', 'the seals', 'fish', ['to'], ''],
        ['Uncle Ray', 'cooked', 'us', 'chili', ['for'], ''],
        ['Ella', 'passed', 'Ben', 'the salt', ['to'], ''],
        ['Hana', 'poured', 'her dad', 'some juice', ['for'], ''],
        ['The mail carrier', 'gave', 'Mom', 'a package', ['to'], ''],
        ['Theo', 'sang', 'the baby', 'a lullaby', ['to', 'for'], ''],
        ['My sister', 'found', 'me', 'a shell', ['for'], 'on [the beach|OP]'],
        ['Grandpa', 'left', 'us', 'a note', ['for'], 'on [the fridge|OP]'],
        ['Nina', 'paid', 'the cashier', 'five dollars', ['to'], ''],
        ['Dev', 'ordered', 'his sister', 'a smoothie', ['for'], ''],
        ['The librarian', 'handed', 'Omar', 'a new card', ['to'], ''],
        ['We', 'sent', 'the soldiers', 'thank-you cards', ['to'], ''],
        ['Mr. Ito', 'showed', 'us', 'his telescope', ['to'], ''],
        ['Ava', 'baked', 'her teacher', 'muffins', ['for'], ''],
        ['The farmer', 'sold', 'the restaurant', 'eggs', ['to'], ''],
        ['Lily', 'promised', 'her brother', 'a turn', ['to'], ''],
        ['Max', 'tossed', 'the goalie', 'a towel', ['to'], ''],
        ['My cousins', 'mailed', 'me', 'a birthday card', ['to'], ''],
        ['The scouts', 'built', 'the ducks', 'a nesting box', ['for'], ''],
        ['Grandma', 'told', 'us', 'a funny story', ['to'], 'after [dinner|OP]'],
        ['Zoe', 'lent', 'her friend', 'an umbrella', ['to'], ''],
        ['Dad', 'bought', 'the twins', 'new sneakers', ['for'], ''],
        ['The nurse', 'gave', 'the patient', 'a blanket', ['to'], ''],
        ['Sam', 'got', 'his mom', 'a card', ['for'], ''],
        ['Our class', 'wrote', 'the mayor', 'a letter', ['to', 'for'], ''],
        ['The magician', 'showed', 'the audience', 'a trick', ['to'], ''],
        ['Priya', 'sent', 'her pen pal', 'a photo', ['to'], ''],
        ['Mom', 'made', 'me', 'a sandwich', ['for'], ''],
        ['The chef', 'cooked', 'the judges', 'a meal', ['for'], ''],
        ['Leo', 'threw', 'his sister', 'the ball', ['to'], ''],
        ['The principal', 'handed', 'each student', 'a certificate', ['to'], ''],
        ['Coach Rivera', 'taught', 'the team', 'a new play', ['to'], ''],
        ['Hugo', 'bought', 'his grandma', 'flowers', ['for'], ''],
        ['Our neighbor', 'brought', 'us', 'tomatoes', ['to', 'for'], 'from [her garden|OP]'],
        ['The ranger', 'showed', 'the campers', 'the trail', ['to'], ''],
        ['Aunt Mae', 'sent', 'them', 'oranges', ['to'], 'from [Florida|OP]'],
        ['Jada', 'gave', 'him', 'a high five', ['to'], ''],
        ['Grandpa', 'taught', 'her', 'chess', ['to'], ''],
        ['The pilot', 'showed', 'the kids', 'the cockpit', ['to'], ''],
        ['Ms. Cho', 'read', 'the class', 'a poem', ['to'], ''],
        ['Omar', 'made', 'his dog', 'a bed', ['for'], ''],
    ];

    // ── Parsing helpers ──
    const TAG = /\[([^\]|]+)\|(\w+)\]/g;
    const isName = t => / /.test(t) && t.split(' ').every(w => /^[A-Z]/.test(w));
    const headOf = t => isName(t) ? t : t.split(' ').pop();
    const strip = s => s.replace(/\[([^\]|]+)\|(\w+)\]/g, '$1');
    const suffixes = t => { const w = t.split(' '); return w.map((_, i) => w.slice(i).join(' ')); };
    const lowFirst = t => /^(The|A|An|My|Our|His|Her|Their|These|That|Every|Everyone|We|They|She|He)\b/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t;

    /** A tagged sentence: { src, plain, parts:[{t,k,i,prep}], topic, io? } */
    function mk(src, topic, extra) {
        const parts = [];
        let m, i = 0;
        const re = /\[([^\]|]+)\|(\w+)\]/g;
        while ((m = re.exec(src))) {
            const before = strip(src.slice(0, m.index)).trim().split(' ').pop();
            parts.push({ t: m[1], k: m[2], i: i++, prep: before });
        }
        return { src, plain: strip(src), parts, topic, ...(extra || {}) };
    }
    const SENT = TB.map((s, n) => mk(s, 'tb' + n));
    const ioForm = (e, tail) => `[${e[0]}|S] [${e[1]}|V] [${e[2]}|IO] [${e[3]}|DO]${tail ? ' ' + tail : ''}.`;
    const prepForm = (e, prep, tail) => `[${e[0]}|S] [${e[1]}|V] [${e[3]}|DO] ${prep} [${e[2]}|OP]${tail ? ' ' + tail : ''}.`;
    const IO_SENT = [], PREP_SENT = [];
    IOB.forEach((e, n) => {
        IO_SENT.push(mk(ioForm(e, e[5]), 'io' + n, { io: e }));
        PREP_SENT.push(mk(prepForm(e, e[4][0], e[5]), 'io' + n, { io: e }));
    });
    const ALL = [...SENT, ...IO_SENT, ...PREP_SENT];

    /** Render a sentence: underline the head of part `u`, bold the verb if `boldV`. */
    function show(S, u, boldV) {
        let i = 0;
        return S.src.replace(TAG, (_, t, k) => {
            const me = i++;
            if (me === u) { const h = headOf(t); return t.slice(0, t.length - h.length) + `<u>${h}</u>`; }
            if (boldV && k === 'V') return `<b>${t}</b>`;
            return t;
        });
    }
    const get = (S, k) => S.parts.find(p => p.k === k);
    const subj = S => get(S, 'S').t;
    const verb = S => get(S, 'V').t;
    const PNAME = { DO: 'direct object', IO: 'indirect object', OP: 'object of a preposition', PN: 'predicate noun', PA: 'predicate adjective' };

    const lv = v => /^(am|is|are|was|were)$/.test(v) ? `The verb <i>${v}</i> is a form of <i>be</i>, a linking verb.` : `The verb <i>${v}</i> is a linking verb here (swap in is/was).`;
    /** Why a tagged part has its job. */
    function why(S, p) {
        const h = headOf(p.t), s = subj(S), v = verb(S);
        switch (p.k) {
            case 'DO': return `Ask "<i>${s} ${v}</i> what (or whom)?" → <b>${h}</b>. It receives the action, so it is a <b>direct object</b>.`;
            case 'IO': {
                const e = S.io, d = headOf(e[3]);
                return `The word <b>${h}</b> sits between the verb and the direct object (<i>${d}</i>) and tells ${e[4][0]} whom: ${s} ${v} ${e[3]} <b>${e[4][0]}</b> ${e[2]}. It is an <b>indirect object</b>.`;
            }
            case 'OP': return `The word <b>${h}</b> comes after the preposition <i>${p.prep.toLowerCase()}</i>. It is the <b>object of a preposition</b>, not an object of the verb.`;
            case 'ADV': return `The word <b>${p.t}</b> tells how, when or where. It is an <b>adverb</b>, not an object.`;
            case 'PN': return `${lv(v)} <b>${h}</b> renames the subject: ${s} = ${p.t}. It is a <b>predicate noun</b>.`;
            case 'PA': return `${lv(v)} <b>${h}</b> describes the subject, <i>${lowFirst(s)}</i>. It is a <b>predicate adjective</b>.`;
            case 'S': return `The word <b>${headOf(p.t)}</b> is in the subject, before the verb. It tells who or what the sentence is about.`;
        }
        return '';
    }
    const has = (S, k) => S.parts.some(p => p.k === k);
    const PATTERNS = ['S–V', 'S–V–DO', 'S–V–IO–DO', 'S–LV–PN', 'S–LV–PA'];
    const patternOf = S => has(S, 'IO') ? 'S–V–IO–DO' : has(S, 'DO') ? 'S–V–DO' : has(S, 'PN') ? 'S–LV–PN' : has(S, 'PA') ? 'S–LV–PA' : 'S–V';
    function labelled(S) {
        const lv = has(S, 'PN') || has(S, 'PA');
        return S.src.replace(TAG, (_, t, k) => ['S', 'V', 'DO', 'IO', 'PN', 'PA'].includes(k) ? `<b>${t}</b><sup>${k === 'V' && lv ? 'LV' : k}</sup>` : t);
    }
    const pickPart = (rng, S, kinds) => rng.pick(S.parts.filter(p => kinds.includes(p.k)));
    const withKinds = kinds => ALL.filter(S => S.parts.some(p => kinds.includes(p.k)));

    // ── Pronouns in object and subject slots: [before, partner, after, role] ──
    const PRO = [['I', 'me'], ['he', 'him'], ['she', 'her'], ['we', 'us'], ['they', 'them']];
    const PFR = [
        ['The guide showed ', 'Tara', ' the cave.', 'IO'], ['Grandma baked ', 'my brother', ' cookies.', 'IO'],
        ['The coach gave ', 'Jamal', ' a high five.', 'IO'], ['Dad read ', 'the twins', ' a bedtime story.', 'IO'],
        ['Ms. Kim handed ', 'Leo', ' the markers.', 'IO'], ['Our neighbor lent ', 'my dad', ' a ladder.', 'IO'],
        ['Aunt Rosa sent ', 'my sister', ' a postcard.', 'IO'], ['The waiter brought ', 'Mom', ' some water.', 'IO'],
        ['Mr. Ortiz taught ', 'Ava', ' a card trick.', 'IO'], ['The ranger showed ', 'the scouts', ' a bald eagle.', 'IO'],
        ['We invited ', 'Sam', ' to the party.', 'DO'], ['The teacher thanked ', 'Jo', ' for helping.', 'DO'],
        ['Did you see ', 'Ava', ' at the park?', 'DO'], ['The loud thunder scared ', 'the dog', '.', 'DO'],
        ['Mom drove ', 'Kai', ' to practice.', 'DO'], ['The principal praised ', 'Rosa', ' at the assembly.', 'DO'],
        ['The puppy followed ', 'Max', ' all the way home.', 'DO'], ['Grandpa took ', 'my cousins', ' fishing.', 'DO'],
        ['The judges picked ', 'Hana', ' for the final round.', 'DO'], ['A big wave splashed ', 'Dad', '.', 'DO'],
        ['Please save a seat for ', 'Lena', '.', 'OP'], ['Jamal threw the ball to ', 'Tom', '.', 'OP'],
        ['Grandma knitted scarves for ', 'my brother', '.', 'OP'], ['The kitten sat between ', 'Mia', ' on the couch.', 'OP'],
        ['The letter is from ', 'Aunt Jo', '.', 'OP'], ['Come to the movies with ', 'Ben', '!', 'OP'],
        ['The coach walked toward ', 'the players', '.', 'OP'], ['The gift was for ', 'Leo', '.', 'OP'],
        ['', 'Tara', ' explored the cave.', 'S'], ['', 'My brother', ' baked cookies.', 'S'],
        ['', 'Jamal', ' won the race.', 'S'], ['', 'Ava', ' painted the fence.', 'S'],
        ['', 'Leo', ' found a turtle by the pond.', 'S'], ['', 'My cousins', ' visited Chicago last summer.', 'S'],
        ['', 'Rosa', ' carried the heavy box.', 'S'], ['', 'Kai', ' fed the goldfish.', 'S'],
    ];
    const ROLE = { IO: 'an indirect object', DO: 'a direct object', OP: 'the object of a preposition', S: 'part of the subject' };

    // ── Adjective after a linking verb, adverb after an action verb: [sentence, right, wrong, L|A, verb] ──
    const AA = [
        ['The soup tasted ___.', 'delicious', 'deliciously', 'L', 'tasted'], ['The baby looked ___ after her nap.', 'happy', 'happily', 'L', 'looked'],
        ['These flowers smell ___.', 'sweet', 'sweetly', 'L', 'smell'], ['Leo felt ___ about the broken vase.', 'bad', 'badly', 'L', 'felt'],
        ['The music sounds ___.', 'beautiful', 'beautifully', 'L', 'sounds'], ['The water felt ___.', 'cold', 'coldly', 'L', 'felt'],
        ['Your plan sounds ___.', 'perfect', 'perfectly', 'L', 'sounds'], ['The kitten seems ___.', 'shy', 'shyly', 'L', 'seems'],
        ['These cookies taste ___.', 'good', 'well', 'L', 'taste'], ['The pizza smells ___.', 'wonderful', 'wonderfully', 'L', 'smells'],
        ['The crowd became ___.', 'quiet', 'quietly', 'L', 'became'], ['The test seemed ___.', 'easy', 'easily', 'L', 'seemed'],
        ['Dad sounded ___ on the phone.', 'tired', 'tiredly', 'L', 'sounded'], ['The towel feels ___.', 'soft', 'softly', 'L', 'feels'],
        ['The puppy looked ___ in the rain.', 'sad', 'sadly', 'L', 'looked'], ['The gym smelled ___ after the game.', 'bad', 'badly', 'L', 'smelled'],
        ['The garden looked ___ in spring.', 'beautiful', 'beautifully', 'L', 'looked'], ['Everyone felt ___ of the team.', 'proud', 'proudly', 'L', 'felt'],
        ['The milk smells ___.', 'sour', 'sourly', 'L', 'smells'], ['The room looks ___ now.', 'neat', 'neatly', 'L', 'looks'],
        ['The road looks ___ tonight.', 'dangerous', 'dangerously', 'L', 'looks'], ['The cake tasted ___.', 'good', 'well', 'L', 'tasted'],
        ['The chef tasted the soup ___.', 'carefully', 'careful', 'A', 'tasted'], ['Maya sings ___.', 'beautifully', 'beautiful', 'A', 'sings'],
        ['Our team played ___ on Saturday.', 'well', 'good', 'A', 'played'], ['The dog sniffed the bag ___.', 'curiously', 'curious', 'A', 'sniffed'],
        ['Leo looked ___ at the map.', 'carefully', 'careful', 'A', 'looked'], ['The baby touched the flower ___.', 'gently', 'gentle', 'A', 'touched'],
        ['The kids played ___ together.', 'happily', 'happy', 'A', 'played'], ['Grandpa felt the melon ___.', 'carefully', 'careful', 'A', 'felt'],
        ['Mom spoke ___ to the baby.', 'gently', 'gentle', 'A', 'spoke'], ['The scientist measured the water ___.', 'exactly', 'exact', 'A', 'measured'],
        ['Hugo did ___ on the test.', 'well', 'good', 'A', 'did'], ['She swims ___.', 'well', 'good', 'A', 'swims'],
        ['The puppy behaved ___ at the vet.', 'badly', 'bad', 'A', 'behaved'], ['The wind howled ___.', 'fiercely', 'fierce', 'A', 'howled'],
        ['The cat crept ___ across the floor.', 'silently', 'silent', 'A', 'crept'], ['The class listened ___.', 'politely', 'polite', 'A', 'listened'],
        ['Jamal answered the question ___.', 'correctly', 'correct', 'A', 'answered'], ['The old car runs ___.', 'smoothly', 'smooth', 'A', 'runs'],
        ['The bird sang ___.', 'cheerfully', 'cheerful', 'A', 'sang'], ['Rosa wrote her name ___.', 'neatly', 'neat', 'A', 'wrote'],
        ['The fans cheered ___.', 'excitedly', 'excited', 'A', 'cheered'], ['The choir sang the song ___.', 'perfectly', 'perfect', 'A', 'sang'],
        ['Ava smelled the roses ___.', 'eagerly', 'eager', 'A', 'smelled'], ['The team worked ___ together.', 'happily', 'happy', 'A', 'worked'],
    ];

    // ── Correct the sentence ──
    const DLR = [
        { w: 'the coach gave jamal and i a high five', r: 'The coach gave Jamal and me a high five.', f: ['the → The', 'jamal → Jamal', 'i → me (indirect object → object pronoun)', 'add a period'] },
        { w: 'the soup smells deliciously', r: 'The soup smells delicious.', f: ['the → The', 'deliciously → delicious (smells is a linking verb → adjective)', 'add a period'] },
        { w: 'our team played good on saturday', r: 'Our team played well on Saturday.', f: ['our → Our', 'good → well (played is an action verb → adverb)', 'saturday → Saturday', 'add a period'] },
        { w: 'ms. kim showed my friend and i her garden', r: 'Ms. Kim showed my friend and me her garden.', f: ['ms. kim → Ms. Kim', 'i → me (indirect object)', 'add a period'] },
        { w: 'leo felt badly about the broken vase', r: 'Leo felt bad about the broken vase.', f: ['leo → Leo', 'badly → bad (felt is a linking verb here → adjective)', 'add a period'] },
        { w: 'please give the tickets to sam and he', r: 'Please give the tickets to Sam and him.', f: ['please → Please', 'sam → Sam', 'he → him (object of the preposition to)', 'add a period'] },
        { w: 'grandma baked my brother and i cookies', r: 'Grandma baked my brother and me cookies.', f: ['grandma → Grandma', 'i → me (indirect object)', 'add a period'] },
        { w: 'the music sounded beautifully in the hall', r: 'The music sounded beautiful in the hall.', f: ['the → The', 'beautifully → beautiful (sounded is linking → adjective)', 'add a period'] },
        { w: 'maya sings beautiful in the choir', r: 'Maya sings beautifully in the choir.', f: ['maya → Maya', 'beautiful → beautifully (sings is an action verb → adverb)', 'add a period'] },
        { w: 'the teacher thanked jo and i for helping', r: 'The teacher thanked Jo and me for helping.', f: ['the → The', 'jo → Jo', 'i → me (direct object)', 'add a period'] },
        { w: 'did you see ava and she at the park', r: 'Did you see Ava and her at the park?', f: ['did → Did', 'ava → Ava', 'she → her (direct object)', 'add a question mark'] },
        { w: 'the bread smells freshly', r: 'The bread smells fresh.', f: ['the → The', 'freshly → fresh (smells is linking → adjective)', 'add a period'] },
        { w: 'dad read the twins and i a story', r: 'Dad read the twins and me a story.', f: ['dad → Dad', 'i → me (indirect object)', 'add a period'] },
        { w: 'the puppy behaved bad at the vet', r: 'The puppy behaved badly at the vet.', f: ['the → The', 'bad → badly (behaved is an action verb → adverb)', 'add a period'] },
        { w: 'aunt rosa sent my sister and i a postcard from peru', r: 'Aunt Rosa sent my sister and me a postcard from Peru.', f: ['aunt rosa → Aunt Rosa', 'i → me (indirect object)', 'peru → Peru', 'add a period'] },
        { w: 'the milk tastes sourly', r: 'The milk tastes sour.', f: ['the → The', 'sourly → sour (tastes is linking → adjective)', 'add a period'] },
        { w: 'mr. ortiz invited lena and i to the party', r: 'Mr. Ortiz invited Lena and me to the party.', f: ['mr. ortiz → Mr. Ortiz', 'lena → Lena', 'i → me (direct object)', 'add a period'] },
        { w: 'we did good on the spelling test', r: 'We did well on the spelling test.', f: ['we → We', 'good → well (did is an action verb → adverb)', 'add a period'] },
        { w: 'the room looks neatly now', r: 'The room looks neat now.', f: ['the → The', 'neatly → neat (looks is linking → adjective)', 'add a period'] },
        { w: 'the cat lays in the sun every afternoon', r: 'The cat lies in the sun every afternoon.', f: ['the → The', 'lays → lies (no direct object, so use lie)', 'add a period'] },
        { w: 'please lie the books on the desk', r: 'Please lay the books on the desk.', f: ['please → Please', 'lie → lay (books is a direct object, so use lay)', 'add a period'] },
        { w: 'the sun raises at six every morning', r: 'The sun rises at six every morning.', f: ['the → The', 'raises → rises (no direct object, so use rise)', 'add a period'] },
        { w: 'can you rise the flag', r: 'Can you raise the flag?', f: ['can → Can', 'rise → raise (flag is a direct object, so use raise)', 'add a question mark'] },
        { w: 'the cake tasted well', r: 'The cake tasted good.', f: ['the → The', 'well → good (tasted is linking → adjective)', 'add a period'] },
        { w: 'coach lee handed ana and i the trophy', r: 'Coach Lee handed Ana and me the trophy.', f: ['coach lee → Coach Lee', 'ana → Ana', 'i → me (indirect object)', 'add a period'] },
        { w: 'my grandma made he and i some soup', r: 'My grandma made him and me some soup.', f: ['my → My', 'he → him (indirect object)', 'i → me (indirect object)', 'add a period'] },
        { w: 'the kids played quiet in the library', r: 'The kids played quietly in the library.', f: ['the → The', 'quiet → quietly (played is an action verb → adverb)', 'add a period'] },
        { w: 'the pancakes look perfectly', r: 'The pancakes look perfect.', f: ['the → The', 'perfectly → perfect (look is linking → adjective)', 'add a period'] },
        { w: 'jamal threw the ball to tom and i', r: 'Jamal threw the ball to Tom and me.', f: ['jamal → Jamal', 'tom → Tom', 'i → me (object of the preposition to)', 'add a period'] },
        { w: 'you sang really good last night', r: 'You sang really well last night.', f: ['you → You', 'good → well (sang is an action verb → adverb)', 'add a period'] },
        { w: 'my brother and me washed the car', r: 'My brother and I washed the car.', f: ['my → My', 'me → I (part of the subject → subject pronoun)', 'add a period'] },
        { w: 'him and i painted the fence', r: 'He and I painted the fence.', f: ['him → He (part of the subject)', 'i → I', 'add a period'] },
        { w: 'the baby seems happily today', r: 'The baby seems happy today.', f: ['the → The', 'happily → happy (seems is linking → adjective)', 'add a period'] },
        { w: 'our neighbor lent dad and i a ladder', r: 'Our neighbor lent Dad and me a ladder.', f: ['our → Our', 'dad → Dad', 'i → me (indirect object)', 'add a period'] },
        { w: 'the flowers smell sweetly in june', r: 'The flowers smell sweet in June.', f: ['the → The', 'sweetly → sweet (smell is linking → adjective)', 'june → June', 'add a period'] },
        { w: 'everyone felt proudly of the team', r: 'Everyone felt proud of the team.', f: ['everyone → Everyone', 'proudly → proud (felt is linking → adjective)', 'add a period'] },
        { w: 'the old radio sounds badly', r: 'The old radio sounds bad.', f: ['the → The', 'badly → bad (sounds is linking → adjective)', 'add a period'] },
        { w: 'the guide showed the campers and we the trail', r: 'The guide showed the campers and us the trail.', f: ['the → The', 'we → us (indirect object)', 'add a period'] },
        { w: 'set down and rest for a minute', r: 'Sit down and rest for a minute.', f: ['set → Sit (no direct object, so use sit; capital at the start)', 'add a period'] },
        { w: 'grandpa sat the pie on the windowsill', r: 'Grandpa set the pie on the windowsill.', f: ['grandpa → Grandpa', 'sat → set (pie is a direct object, so use set)', 'add a period'] },
        { w: 'the hikers felt tiredly after the long climb', r: 'The hikers felt tired after the long climb.', f: ['the → The', 'tiredly → tired (felt is linking → adjective)', 'add a period'] },
        { w: 'ms. diaz asked my partner and i a question', r: 'Ms. Diaz asked my partner and me a question.', f: ['ms. diaz → Ms. Diaz', 'i → me (indirect object)', 'add a period'] },
    ];

    const OPEN = [
        { q: 'Write one sentence about an animal for <b>each</b> of the five patterns: S–V, S–V–DO, S–V–IO–DO, S–LV–PN, S–LV–PA. Label each one.', sample: 'S–V: The otter swam. S–V–DO: The otter cracked a clam. S–V–IO–DO: The keeper tossed the otter a fish. S–LV–PN: Otters are mammals. S–LV–PA: The otter looked sleepy.', check: ['Five sentences, one for each pattern', 'The S–V sentence has no object after the verb', 'The IO comes between the verb and the DO', 'The PN renames the subject; the PA describes it', 'Capitals and end marks are correct'] },
        { q: 'Choose a verb that can work both ways (sing, read, grow, open, play, cook). Write one sentence where it has a <b>direct object</b> and one where it has <b>none</b>. Underline the direct object.', sample: 'My cousin sang <u>a funny song</u> at the party. My cousin sang loudly in the shower.', check: ['The same verb is used in both sentences', 'The first sentence answers "sang what?"', 'The second sentence has no answer to "what?"', 'Words that tell how, when or where are not objects'] },
        { q: 'Write two sentences about birthday presents. Each one must have an <b>indirect object</b> and a <b>direct object</b>. Underline the indirect object.', sample: 'Grandma gave <u>me</u> a book about volcanoes. I bought <u>my brother</u> a yo-yo.', check: ['Each sentence has an action verb', 'The indirect object comes right after the verb', 'The direct object (the present) comes after the indirect object', 'No to or for before the indirect object'] },
        { q: 'Describe your favorite food in three sentences. Use a different linking verb (looks, smells, tastes, feels, is) and a <b>predicate adjective</b> in each.', sample: 'My dad\'s tacos look colorful. They smell smoky and spicy. The tortillas feel warm and soft.', check: ['Each sentence has a linking verb', 'Each linking verb is followed by an adjective, not an adverb', 'The adjective describes the subject', 'Capitals and end marks are correct'] },
        { q: 'Write three sentences that tell who people in your life are. Use a <b>predicate noun</b> in each (My aunt is a nurse).', sample: 'My aunt is a nurse at the children\'s hospital. Mr. Park was my first coach. My best friend is the fastest runner in our class.', check: ['Each sentence has a linking verb (is, was, became)', 'The word after it is a noun that renames the subject', 'You could write subject = noun', 'Capitals and end marks are correct'] },
        { q: 'Pick one of these verbs: <i>taste, smell, feel, look, grow, turn</i>. Write one sentence where it is an <b>action verb with a direct object</b>, and one where it is a <b>linking verb with a predicate adjective</b>.', sample: 'Leo tasted the lemonade. The lemonade tasted sour.', check: ['The same verb appears in both sentences', 'In the action sentence, someone does something to a direct object', 'In the linking sentence, is/was could replace the verb', 'The predicate adjective describes the subject'] },
        { q: 'Write a three-sentence thank-you note to someone who helped you. Use at least <b>two indirect objects</b>.', sample: 'Dear Coach Ali, thank you for teaching me a new swim stroke. You gave our team so much confidence. I will save you a seat at our next meet!', check: ['At least two indirect objects (me, our team, you…)', 'Each indirect object comes before a direct object', 'Object pronouns (me, us, him, her, them) are used for objects', 'The note sounds friendly and polite'] },
        { q: 'Write one sentence with a <b>compound direct object</b> and one with a <b>compound indirect object</b> that includes a pronoun (like "Sam and me").', sample: 'At the farm we fed the goats and the ducks. The farmer handed Sam and me two warm eggs.', check: ['The first sentence has two direct objects joined by and', 'The second has two indirect objects joined by and', 'The pronoun is an object pronoun (me, him, her, us, them)', 'Cover-up test: the sentence still works with just the pronoun'] },
        { q: 'Write one sentence with <b>raise</b> and one with <b>rise</b>. Underline the direct object in the raise sentence.', sample: 'Every morning the scouts raise <u>the flag</u>. The bread dough will rise in a warm spot.', check: ['raise has a direct object (you raise something)', 'rise has no direct object (it goes up by itself)', 'Both verbs are spelled correctly for the tense', 'Capitals and end marks are correct'] },
        { q: 'These sentences stop at the verb: <i>The chef cooked. The girl sent. The robot built.</i> Rewrite each one with a direct object, and give one of them an indirect object too.', sample: 'The chef cooked a vegetable stew. The girl sent her grandpa a drawing. The robot built a tower of blocks.', check: ['Each sentence now answers "what?" after the verb', 'One sentence has an indirect object before the direct object', 'The new sentences make sense', 'Capitals and end marks are correct'] },
        { q: 'Write four sentences about a game or match you watched or played: one S–V, one S–V–DO, one S–LV–PA and one S–V–IO–DO.', sample: 'The crowd roared. Mia kicked the ball. The goalie looked nervous. The coach handed each player a water bottle.', check: ['Four sentences, one for each named pattern', 'The S–V sentence has no object', 'The S–LV–PA sentence uses a linking verb and an adjective', 'The S–V–IO–DO sentence has no to or for'] },
        { q: 'Write a "What am I?" riddle of three sentences. Use at least one <b>predicate noun</b> and two <b>predicate adjectives</b>.', sample: 'I am a fruit with a hard shell. My outside feels hairy and brown. My juice tastes sweet. What am I? (a coconut)', check: ['At least one predicate noun (I am a fruit)', 'At least two predicate adjectives (hairy, sweet)', 'Each follows a linking verb', 'The riddle gives fair clues'] },
    ];

    LA.register({
        course: 'grammar',
        id: 15,
        goals: [
            'Find the <b>direct object</b> by asking "subject + verb + <i>what</i> or <i>whom</i>?" — and tell it apart from adverbs and objects of prepositions.',
            'Find the <b>indirect object</b> (to or for whom?) and move it in and out of a <i>to/for</i> phrase.',
            'Tell <b>transitive</b> verbs (with an object) from <b>intransitive</b> verbs (without one), and both from <b>linking</b> verbs.',
            'Name what follows a linking verb: a <b>predicate noun</b> (renames the subject) or a <b>predicate adjective</b> (describes it).',
            'Use the five sentence patterns to choose the right pronoun and the right adjective or adverb after a verb.',
        ],
        reminder: 'Action verb → ask "what?" or "whom?" to find the direct object; "to/for whom?" with no to/for in the sentence = indirect object. Linking verb → the word after it renames (predicate noun) or describes (predicate adjective) the subject.',
        tutorial: [
            {
                h: 'What comes after the verb?',
                html: `<p>Every sentence has a subject and a verb. Some sentences can stop right there:</p>
                    <div class="la-rule"><span class="hl1">Birds</span> <span class="hl2">sing</span>.</div>
                    <p>But many verbs need a <b>partner</b> after them to finish the idea. "Maya kicked…" kicked <i>what</i>? "Mr. Diaz is…" is <i>what</i>?
                    The words that finish the verb's idea are called <b>objects</b> and <b>complements</b> (a complement <i>completes</i> something).</p>
                    <table><tr><th>After an <b>action</b> verb</th><th>After a <b>linking</b> verb</th></tr>
                    <tr><td><b>Direct object</b>: Maya kicked <span class="hl3">the ball</span>.<br><b>Indirect object</b>: Dad made <span class="hl4">us</span> <span class="hl3">pancakes</span>.</td>
                    <td><b>Predicate noun</b>: Mr. Diaz is <span class="hl4">our coach</span>.<br><b>Predicate adjective</b>: The soup smells <span class="hl4">delicious</span>.</td></tr></table>
                    <div class="la-key">First find the verb and decide: is it an <b>action</b> verb or a <b>linking</b> verb? (Remember the swap test from Step 6:
                    if <i>is, are, was</i> or <i>were</i> can take the verb's place, it is linking.) The answer tells you which kind of word to look for next.</div>`,
            },
            {
                h: 'Direct objects: ask "what?" or "whom?"',
                html: `<p>A <b>direct object (DO)</b> is the noun or pronoun that <b>receives the action</b> of the verb. To find it, say the subject and verb, then ask <b>what?</b> or <b>whom?</b></p>
                    <table><tr><th>Sentence</th><th>Ask</th><th>Direct object</th></tr>
                    <tr><td>The squirrel buried three acorns.</td><td>The squirrel buried <i>what?</i></td><td><span class="hl3">acorns</span></td></tr>
                    <tr><td>We invited Sam and Priya.</td><td>We invited <i>whom?</i></td><td><span class="hl3">Sam</span>, <span class="hl3">Priya</span> (compound DO)</td></tr>
                    <tr><td>Maya laughed.</td><td>Maya laughed <i>what?</i></td><td>nothing — no DO</td></tr></table>
                    <div class="la-warn"><b>Two things that are never direct objects:</b>
                    <ol><li><b>A noun inside a prepositional phrase.</b> Cross the phrase out first! "Maya kicked the ball <s>into the net</s>." <i>Net</i> is the object
                    of the preposition <i>into</i>. And in "Dev looked <s>at the map</s>," there is no DO at all.</li>
                    <li><b>An adverb</b> that tells how, when or where. "Maya ran <i>home</i>." "The choir sang <i>loudly</i>." These answer <i>where?</i> and <i>how?</i>, not <i>what?</i></li></ol></div>
                    <div class="la-tip"><b>In a question,</b> the DO may come first. "<b>What</b> did you find?" → You did find <i>what</i>? The DO is <b>What</b>.</div>`,
            },
            {
                h: 'Transitive and intransitive verbs',
                html: `<p>An action verb that <b>has</b> a direct object is <b>transitive</b> — the action <i>travels</i> (trans-) across to something.
                    An action verb with <b>no</b> direct object is <b>intransitive</b>.</p>
                    <div class="la-cols"><div><h4>Transitive (DO)</h4><p>The pilot <b>flew</b> <span class="hl3">the plane</span>.<br>Kenji <b>opened</b> <span class="hl3">the window</span>.<br>The choir <b>sang</b> <span class="hl3">a lullaby</span>.</p></div>
                    <div><h4>Intransitive (no DO)</h4><p>The plane <b>flew</b> over the city.<br>The door <b>opened</b> slowly.<br>The choir <b>sang</b> beautifully.</p></div></div>
                    <p>Many verbs can go <b>both ways</b> — look at the sentence, not just the verb. A few verbs almost never take an object: <i>arrive, laugh, sleep, sneeze, yawn, vanish</i>.</p>
                    <table><tr><th>Needs a DO (transitive)</th><th>Never has a DO (intransitive)</th></tr>
                    <tr><td><b>lay</b> the book down · <b>set</b> the vase on the shelf · <b>raise</b> the flag</td><td>the cat <b>lies</b> in the sun · we <b>sit</b> in front · the sun <b>rises</b></td></tr></table>
                    <div class="la-tip">That is the secret behind the lie/lay and sit/set rules from Step 7. Add <b>rise / raise</b>: you <b>raise</b> <i>something</i> (DO); bread dough <b>rises</b> by itself.
                    <i>raise, raised, raised</i> · <i>rise, rose, risen</i>.</div>`,
            },
            {
                h: 'Indirect objects: to whom? for whom?',
                html: `<p>Some sentences have <b>two</b> objects. The <b>indirect object (IO)</b> tells <b>to whom</b> or <b>for whom</b> the action is done.
                    It sits <b>between the verb and the direct object</b>.</p>
                    <div class="la-rule"><span class="hl1">Grandma</span> <span class="hl2">knitted</span> <span class="hl4">Leo</span> <span class="hl3">a scarf</span>. &nbsp; knitted what? → scarf (DO) · for whom? → Leo (IO)</div>
                    <p><b>The move test:</b> you can move the IO to the end after <b>to</b> or <b>for</b>, and the sentence means the same thing.</p>
                    <table><tr><th>With an indirect object</th><th>With to / for</th></tr>
                    <tr><td>Dad made <span class="hl4">us</span> <span class="hl3">pancakes</span>.</td><td>Dad made <span class="hl3">pancakes</span> for <i>us</i>.</td></tr>
                    <tr><td>Leo handed <span class="hl4">the clerk</span> <span class="hl3">a coin</span>.</td><td>Leo handed <span class="hl3">a coin</span> to <i>the clerk</i>.</td></tr></table>
                    <div class="la-warn"><b>Once <i>to</i> or <i>for</i> is in the sentence, it is no longer an indirect object.</b> In "Leo handed a coin to the clerk," <i>clerk</i>
                    is the object of the preposition <i>to</i>. An IO never has a preposition in front of it.</div>
                    <div class="la-key"><b>No DO, no IO.</b> A sentence can have a direct object without an indirect object, but never an indirect object without a direct object.
                    Find the DO first; then look between the verb and the DO.</div>
                    <div class="la-chips"><span>give</span><span>send</span><span>show</span><span>tell</span><span>teach</span><span>hand</span><span>lend</span><span>bring</span><span>buy</span><span>make</span><span>bake</span><span>build</span><span>save</span><span>offer</span></div>`,
            },
            {
                h: 'After a linking verb: predicate nouns and predicate adjectives',
                html: `<p>A linking verb has <b>no object</b>, because nothing receives an action. Instead, the word after it points <b>back to the subject</b> — like an equals sign.</p>
                    <div class="la-cols"><div><h4>Predicate noun (PN)</h4><p>A noun that <b>renames</b> the subject.<br>Mr. Diaz is <span class="hl4">our coach</span>. → Mr. Diaz = coach<br>The caterpillar became <span class="hl4">a moth</span>.</p></div>
                    <div><h4>Predicate adjective (PA)</h4><p>An adjective that <b>describes</b> the subject.<br>The soup smells <span class="hl4">delicious</span>. → delicious soup<br>The sky grew <span class="hl4">dark</span>.</p></div></div>
                    <table><tr><th>Linking verbs</th></tr><tr><td>am, is, are, was, were, be, been, become, seem, appear, remain, stay — and the sense verbs look, feel, taste, smell, sound, plus grow and turn</td></tr></table>
                    <div class="la-warn"><b>Predicate noun or direct object?</b> Both are nouns after the verb. Ask: is it the <b>same person or thing</b> as the subject?
                    "Kara became <i>captain</i>" → Kara = captain → <b>PN</b>. "Kara met <i>the captain</i>" → Kara ≠ captain → <b>DO</b>.</div>
                    <div class="la-tip"><b>Same verb, two jobs:</b> "The chef <b>tasted</b> <span class="hl3">the sauce</span>" (action + DO). "The sauce <b>tasted</b> <span class="hl4">salty</span>" (linking + PA).</div>`,
            },
            {
                h: 'The five sentence patterns',
                html: `<p>Almost every English sentence is built on one of five patterns. Prepositional phrases and adverbs can be added to any of them — they don't change the pattern.</p>
                    <table><tr><th>Pattern</th><th>Example</th></tr>
                    <tr><td><b>S–V</b> &nbsp; subject + action verb</td><td>Robins <b>sing</b>.</td></tr>
                    <tr><td><b>S–V–DO</b> &nbsp; + direct object</td><td>Robins <b>eat</b> <span class="hl3">worms</span>.</td></tr>
                    <tr><td><b>S–V–IO–DO</b> &nbsp; + indirect object + direct object</td><td>Robins <b>bring</b> <span class="hl4">their chicks</span> <span class="hl3">worms</span>.</td></tr>
                    <tr><td><b>S–LV–PN</b> &nbsp; + linking verb + predicate noun</td><td>Robins <b>are</b> <span class="hl4">birds</span>.</td></tr>
                    <tr><td><b>S–LV–PA</b> &nbsp; + linking verb + predicate adjective</td><td>Robins <b>are</b> <span class="hl4">noisy</span>.</td></tr></table>
                    <div class="la-key"><b>Find the pattern in four steps:</b> (1) Cross out prepositional phrases. (2) Find the verb. (3) Linking? Look for a PN or PA.
                    (4) Action? Ask "what/whom?" for a DO; if there is one, look between the verb and the DO for an IO.</div>
                    <div class="la-warn">"Robins bring worms <i>to their chicks</i>" is <b>S–V–DO</b>, not S–V–IO–DO: <i>chicks</i> is in a prepositional phrase.</div>`,
            },
            {
                h: 'Why it matters: pronouns, adjectives and adverbs',
                html: `<p>Knowing the job of the word after the verb helps you choose the right word.</p>
                    <p><b>1. Objects take object pronouns</b> — me, him, her, us, them — even in pairs. Cover the other person to check.</p>
                    <ul><li>The guide showed Tara and <b>me</b> the cave. (IO → "showed <i>me</i> the cave")</li>
                    <li>We invited Sam and <b>her</b>. (DO) &nbsp; This secret is between you and <b>me</b>. (object of a preposition)</li></ul>
                    <div class="la-warn">"Between you and <s>I</s>" sounds fancy but is wrong: <i>between</i> is a preposition, and its objects take object pronouns.</div>
                    <p><b>2. Linking verb → adjective. Action verb → adverb.</b></p>
                    <table><tr><th>Linking (describes the subject)</th><th>Action (tells how)</th></tr>
                    <tr><td>The soup tastes <b>good</b>. Leo felt <b>bad</b>.</td><td>Maya cooks <b>well</b>. The puppy behaved <b>badly</b>.</td></tr>
                    <tr><td>The drums sounded <b>loud</b>.</td><td>The chef tasted the soup <b>carefully</b>.</td></tr></table>
                    <div class="la-tip">"I feel <s>badly</s>" is a very common slip. <i>Feel</i> is linking here, so use the adjective: I feel <b>bad</b>.</div>`,
            },
            {
                h: 'Putting it together: the after-the-verb detective',
                html: `<ol><li><b>Cross out</b> prepositional phrases (in the yard, to the clerk, for us).</li>
                    <li><b>Find the verb.</b> Swap test: can <i>is/was</i> replace it? → linking. Otherwise → action.</li>
                    <li><b>Linking verb?</b> The word after it renames the subject (<b>predicate noun</b>) or describes it (<b>predicate adjective</b>).</li>
                    <li><b>Action verb?</b> Ask "subject + verb + what/whom?" An answer = <b>direct object</b> (the verb is transitive). No answer = intransitive.</li>
                    <li><b>Found a DO?</b> Look between the verb and the DO for a person or animal it is done <b>to</b> or <b>for</b> = <b>indirect object</b>.</li></ol>
                    <div class="la-model">Last Saturday my uncle <b>gave</b> <span class="hl4">my sister and me</span> <span class="hl3">a kite</span>. The kite <b>was</b> <span class="hl4">a dragon</span>
                    with a long tail. Its paper wings <b>felt</b> <span class="hl4">thin</span>. We <b>flew</b> <span class="hl3">it</span> at the park, and it <b>soared</b> high above the trees.</div>
                    <p>In the model: <i>gave</i> — IO + DO; <i>was</i> — PN; <i>felt</i> — PA; <i>flew</i> — DO (transitive); <i>soared</i> — no object (intransitive).</p>`,
            },
        ],
        summary: [
            { topic: 'Direct object', points: ['Receives the action', 'Ask: subject + verb + what/whom?', 'Never inside a prepositional phrase; adverbs are not objects'] },
            { topic: 'Indirect object', points: ['To whom / for whom?', 'Sits between the verb and the DO', 'With to/for in front, it is an object of a preposition'] },
            { topic: 'After linking verbs', points: ['Predicate noun renames the subject (S = PN)', 'Predicate adjective describes the subject', 'Linking verb → adjective (tastes good); action verb → adverb (cooks well)'] },
            { topic: 'Five patterns', points: ['S–V · S–V–DO · S–V–IO–DO', 'S–LV–PN · S–LV–PA', 'Transitive = has a DO; intransitive = no DO'] },
        ],
        examples: [
            { title: 'Find the direct object', q: 'Find the direct object: "The squirrel hid five walnuts in the hollow log."', steps: ['Cross out the prepositional phrase <i>in the hollow log</i>.', 'Ask: the squirrel hid <i>what?</i> → walnuts.', '<i>Walnuts</i> receives the action.'], answer: '<b>walnuts</b>' },
            { title: 'Is it a direct object?', q: 'Is <u>park</u> a direct object? "Max jogged to the park."', steps: ['<i>park</i> comes after the preposition <i>to</i>.', 'Ask: Max jogged <i>what?</i> — nothing answers.', 'So <i>park</i> is the object of a preposition, and <i>jogged</i> is intransitive.'], answer: '<b>No</b> — it is the object of the preposition <i>to</i>.' },
            { title: 'Indirect and direct object', q: 'Write the indirect object and the direct object: "Uncle Ray baked my cousin a birthday cake."', steps: ['Ask: baked <i>what?</i> → cake (DO).', 'Look between the verb and the DO: <i>my cousin</i>.', 'Move test: baked a cake <b>for</b> my cousin ✓.'], answer: 'IO: <b>cousin</b>; DO: <b>cake</b>' },
            { title: 'Move the indirect object', q: 'Rewrite with an indirect object: "Nadia showed her drawing to the judges."', steps: ['The person after <i>to</i> is <i>the judges</i>.', 'Move <i>the judges</i> right after the verb and drop <i>to</i>.', 'The DO <i>her drawing</i> moves to the end.'], answer: 'Nadia showed the judges her drawing.' },
            { title: 'Predicate noun or adjective?', q: 'Is the underlined word a predicate noun or a predicate adjective? "The old barn became <u>a museum</u>."', steps: ['Swap test: "The old barn <i>was</i> a museum" ✓ → <i>became</i> is linking.', '<i>Museum</i> is a noun, and barn = museum.', 'A noun that renames the subject is a predicate noun.'], answer: '<b>predicate noun</b>' },
            { title: 'Name the pattern', q: 'Name the pattern: "The firefighter gave the class a tour of the station."', steps: ['<i>gave</i> is an action verb. Gave <i>what?</i> → a tour (DO).', 'Between the verb and the DO: <i>the class</i> (gave a tour to the class) → IO.', '<i>of the station</i> is a prepositional phrase — it does not change the pattern.'], answer: '<b>S–V–IO–DO</b>' },
            { title: 'Adjective or adverb after the verb?', q: 'Choose: "The fresh bread smells (wonderful / wonderfully)." and "Ava hums (soft / softly)."', steps: ['<i>smells</i>: swap test → "The bread is wonderful" ✓ → linking → adjective.', '<i>hums</i>: action verb; the word tells how she hums → adverb.', 'Linking → adjective; action → adverb.'], answer: 'smells <b>wonderful</b>; hums <b>softly</b>' },
        ],
        practice: [
            {
                id: 'find-do', name: 'Find the direct object', level: 1,
                directions: 'Write the direct object in each sentence. (Ask: subject + verb + what or whom?)',
                gen(rng) {
                    const S = rng.pick(ALL.filter(x => x.parts.filter(p => p.k === 'DO').length === 1));
                    const d = get(S, 'DO');
                    return {
                        topic: S.topic,
                        q: S.plain,
                        ans: LA.text(headOf(d.t), isName(d.t) ? [d.t] : suffixes(d.t)),
                        hint: 'Cross out any prepositional phrase. Then say the subject and verb and ask "what?" or "whom?"',
                        sol: why(S, d) + (S.io ? ` Here <i>${S.io[2]}</i> is ${has(S, 'IO') ? 'the indirect object' : 'the object of a preposition'}, not the direct object.` : ''),
                    };
                },
            },
            {
                id: 'do-or-not', name: 'Direct object or not?', level: 1,
                directions: 'Is the underlined word a direct object? Circle Yes or No.',
                gen(rng) {
                    const S = rng.pick(ALL);
                    const kinds = S.parts.filter(p => p.k !== 'V' && (p.k !== 'S' || rng.bool(0.15)));
                    const dos = kinds.filter(p => p.k === 'DO'), others = kinds.filter(p => p.k !== 'DO');
                    const p = dos.length && (rng.bool(0.45) || !others.length) ? rng.pick(dos) : others.length ? rng.pick(others) : get(S, 'S');
                    const yes = p.k === 'DO';
                    return {
                        topic: S.topic,
                        q: show(S, p.i),
                        ans: LA.choice2(yes ? 'Yes' : 'No', ['Yes', 'No']),
                        hint: 'Is the verb an action verb? Ask "subject + verb + what?" Is the word inside a prepositional phrase?',
                        sol: (yes ? 'Yes. ' : 'No. ') + why(S, p),
                    };
                },
            },
            {
                id: 'verb-kind', name: 'Transitive, intransitive or linking?', level: 1,
                directions: 'What kind of verb is in bold? Circle the letter.',
                gen(rng) {
                    const want = rng.pick(['L', 'T', 'I']);
                    const S = rng.pick(ALL.filter(x => (has(x, 'PN') || has(x, 'PA') ? 'L' : has(x, 'DO') ? 'T' : 'I') === want));
                    const lv = has(S, 'PN') || has(S, 'PA');
                    const tr = has(S, 'DO');
                    const right = lv ? 'linking verb' : tr ? 'transitive (action + direct object)' : 'intransitive (action, no direct object)';
                    let sol;
                    if (lv) { const c = S.parts.find(p => p.k === 'PN' || p.k === 'PA'); sol = why(S, c) + ' So the verb is a <b>linking verb</b>.'; }
                    else if (tr) sol = why(S, get(S, 'DO')) + ' The action passes to an object, so the verb is <b>transitive</b>.';
                    else {
                        const extra = S.parts.filter(p => p.k === 'OP' || p.k === 'ADV').map(p => p.k === 'OP' ? `<i>${p.prep.toLowerCase()} ${p.t}</i> is a prepositional phrase` : `<i>${p.t}</i> is an adverb`);
                        sol = `Ask "<i>${subj(S)} ${verb(S)}</i> what?" — nothing answers${extra.length ? ' (' + extra.join('; ') + ')' : ''}. No direct object, so the verb is <b>intransitive</b>.`;
                    }
                    return {
                        topic: S.topic,
                        q: show(S, -1, true),
                        ans: LA.mc(null, right, ['transitive (action + direct object)', 'intransitive (action, no direct object)', 'linking verb'], { keepOrder: true }),
                        hint: 'Swap test first: can is/was replace the verb? If not, ask "subject + verb + what?"',
                        sol,
                    };
                },
            },
            {
                id: 'io-do', name: 'Indirect object, direct object', level: 2,
                directions: 'Write the indirect object, then the direct object, separated by a comma.',
                gen(rng) {
                    const S = rng.pick(IO_SENT);
                    const io = get(S, 'IO'), d = get(S, 'DO');
                    const A = isName(io.t) ? [io.t, headOf(io.t)] : suffixes(io.t), B = suffixes(d.t);
                    const acc = [];
                    A.forEach(a => B.forEach(b => acc.push(`${a}, ${b}`)));
                    return {
                        topic: S.topic,
                        q: S.plain,
                        ans: LA.text(`${headOf(io.t)}, ${headOf(d.t)}`, acc),
                        hint: 'Find the direct object first (verb + what?). The indirect object is between the verb and the direct object.',
                        sol: `${why(S, d)} ${why(S, io)}`,
                    };
                },
            },
            {
                id: 'obj-kind', name: 'Which kind of object?', level: 2,
                directions: 'Is the underlined word a direct object, an indirect object or the object of a preposition? Circle the letter.',
                gen(rng) {
                    const pool = rng.bool(0.6) ? [...IO_SENT, ...PREP_SENT] : SENT.filter(S => has(S, 'DO') && has(S, 'OP'));
                    const S = rng.pick(pool);
                    const p = pickPart(rng, S, ['DO', 'IO', 'OP']);
                    return {
                        topic: S.topic,
                        q: show(S, p.i),
                        ans: LA.mc(null, PNAME[p.k], ['direct object', 'indirect object', 'object of a preposition'], { keepOrder: true }),
                        hint: 'Is there a preposition (to, for, in, on…) right before it? If not, ask "verb + what?" for the DO and "to/for whom?" for the IO.',
                        sol: why(S, p),
                    };
                },
            },
            {
                id: 'pn-pa', name: 'Predicate noun or predicate adjective?', level: 2,
                directions: 'The underlined word follows a linking verb. Is it a predicate noun or a predicate adjective? Circle the letter.',
                gen(rng) {
                    const S = rng.pick(withKinds(['PN', 'PA']));
                    const p = pickPart(rng, S, ['PN', 'PA']);
                    return {
                        topic: S.topic,
                        q: show(S, p.i),
                        ans: LA.mc(null, PNAME[p.k], ['predicate noun', 'predicate adjective'], { keepOrder: true }),
                        hint: 'Is the word a noun that names the same thing as the subject, or an adjective that describes it?',
                        sol: why(S, p),
                    };
                },
            },
            {
                id: 'after-verb', name: 'What comes after the verb?', level: 2,
                directions: 'What is the job of the underlined word? Circle the letter.',
                gen(rng) {
                    const k = rng.pick(['DO', 'IO', 'PN', 'PA']);
                    const S = rng.pick(withKinds([k]));
                    const p = pickPart(rng, S, [k]);
                    return {
                        topic: S.topic,
                        q: show(S, p.i),
                        ans: LA.mc(null, PNAME[p.k], ['direct object', 'indirect object', 'predicate noun', 'predicate adjective'], { keepOrder: true }),
                        hint: 'Action verb or linking verb? Action → object (what? / to whom?). Linking → it renames or describes the subject.',
                        sol: why(S, p),
                    };
                },
            },
            {
                id: 'pronoun-slot', name: 'Choose the pronoun', level: 2,
                directions: 'Choose the correct pronoun. Decide its job first, then use the cover-up trick.',
                gen(rng) {
                    const [pre, partner, post, role] = rng.pick(PFR);
                    const pairs = role === 'S' ? PRO.filter(p => p[0] !== 'we' && p[0] !== 'they') : PRO;
                    const [sp, op] = rng.pick(pairs);
                    const right = role === 'S' ? sp : op, wrong = role === 'S' ? op : sp;
                    const sent = `${pre}${partner} and ${LA.blank}${post}`;
                    const cover = role === 'S' ? `${cap(right === 'I' ? 'I' : right)}${post}` : `${pre}${right}${post}`;
                    return {
                        topic: 'pro-' + partner + post,
                        q: cap(sent),
                        ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Is the pronoun part of the subject, or an object (after the verb or after a preposition)? Cover the other person and read it.',
                        sol: `The pronoun is ${ROLE[role]}, so use the ${role === 'S' ? 'subject' : 'object'} pronoun <b>${right}</b>. ${/between $/.test(pre) ? `<i>Between</i> is a preposition, and both of its objects take object pronouns.` : `Cover-up check: "${cover}"`}`,
                    };
                },
            },
            {
                id: 'adj-adv', name: 'Adjective or adverb after the verb?', level: 2,
                directions: 'Choose the word that completes the sentence. Linking verb → adjective; action verb → adverb.',
                gen: LA.fromBank(AA, ([s, right, wrong, k, v], rng) => ({
                    q: s.replace('___', LA.blank),
                    ans: LA.mc(rng, right, [wrong], { inline: true }),
                    hint: `Swap test: can is/was replace <i>${v}</i>? If yes, it is linking → use an adjective. If no, it is an action → use an adverb.`,
                    sol: k === 'L' ? `<i>${v}</i> is a linking verb here (swap in is/was), so the word describes the subject: adjective <b>${right}</b>.`
                        : `<i>${v}</i> is an action verb here, so the word tells how the action is done: adverb <b>${right}</b>.`,
                })),
            },
            {
                id: 'name-pattern', name: 'Name the pattern', level: 3,
                directions: 'Which pattern does the sentence follow? S = subject, V = action verb, LV = linking verb, DO = direct object, IO = indirect object, PN = predicate noun, PA = predicate adjective.',
                gen(rng) {
                    const want = rng.pick(PATTERNS);
                    const S = rng.pick(ALL.filter(x => patternOf(x) === want));
                    return {
                        topic: S.topic,
                        q: S.plain,
                        ans: LA.mc(null, want, PATTERNS, { keepOrder: true }),
                        hint: 'Cross out prepositional phrases. Linking or action verb? Then look for a DO (what?), an IO (to/for whom?), a PN or a PA.',
                        sol: `${labelled(S)} → <b>${want}</b>.${S.io && !has(S, 'IO') ? ` <i>${S.io[4][0]} ${S.io[2]}</i> is a prepositional phrase, so there is no indirect object.` : ''}`,
                    };
                },
            },
            {
                id: 'move-io', name: 'Move the indirect object', level: 3,
                directions: 'Rewrite each sentence the way the note in ( ) says. Keep all the other words.',
                gen(rng) {
                    const n = rng.int(0, IOB.length - 1), e = IOB[n];
                    const tail = e[5] ? ' ' + strip(e[5]) : '';
                    const ioS = `${e[0]} ${e[1]} ${e[2]} ${e[3]}${tail}.`;
                    const prepS = p => `${e[0]} ${e[1]} ${e[3]} ${p} ${e[2]}${tail}.`;
                    if (rng.bool(0.5)) {
                        return {
                            topic: 'io' + n,
                            q: `${prepS(e[4][0])} <i>(Use an indirect object: drop <b>${e[4][0]}</b>.)</i>`,
                            ans: LA.rewrite(ioS),
                            hint: `Find the words after <i>${e[4][0]}</i>. Move them right after the verb, in front of the direct object.`,
                            sol: `<i>${e[2]}</i> moves between the verb and the direct object and becomes the indirect object: ${ioS}`,
                        };
                    }
                    return {
                        topic: 'io' + n,
                        q: `${ioS} <i>(Move the indirect object after <b>to</b> or <b>for</b>.)</i>`,
                        ans: LA.rewrite(prepS(e[4][0]), e[4].map(prepS)),
                        hint: 'The indirect object is between the verb and the direct object. Move it after the direct object and put to or for in front of it.',
                        sol: `${prepS(e[4][0])} Now <i>${e[2]}</i> is the object of the preposition <i>${e[4][0]}</i>.${e[4].length > 1 ? ` (<i>${e[4][1]}</i> also works.)` : ''}`,
                    };
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Rewrite each sentence correctly. The number tells how many errors to fix (capitals, end marks, pronouns, adjectives and adverbs, verbs). A name like <i>Ms. Kim</i> counts as one fix.',
                gen: LA.fromBank(DLR, d => {
                    const n = d.f.length;
                    return {
                        q: `<i>${d.w}</i> <b>(${n} error${n > 1 ? 's' : ''})</b>`,
                        ans: LA.rewrite(d.r, [d.r, ...(d.alt || [])]),
                        hint: 'Check capitals and the end mark. Then ask: is each pronoun a subject or an object? Is the verb linking (→ adjective) or action (→ adverb)? Does lay/set/raise have an object?',
                        sol: d.f.join('; ') + '.',
                    };
                }),
            },
            {
                id: 'write', name: 'Write your own', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 5 }),
                    hint: 'Find each verb first. Action or linking? Then check what comes after it.',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['find-do', 5], ['do-or-not', 4], ['verb-kind', 4],
            ['io-do', 4], ['obj-kind', 3], ['pn-pa', 3], ['after-verb', 4], ['pronoun-slot', 4], ['adj-adv', 3],
            ['name-pattern', 4], ['move-io', 4], ['correct-sentence', 3], ['write', 1],
        ],
    });
})();
