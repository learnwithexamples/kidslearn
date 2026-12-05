/* Spelling · Step 7 · Compound Words, Contractions & Possessives. */
(function () {
    'use strict';
    const b = LA.b;

    // ── Closed compounds (always one word in US spelling), written as part|part. ──
    const COMPOUNDS = ['sun|flower', 'rain|bow', 'home|work', 'after|noon', 'tooth|brush', 'foot|ball', 'butter|fly', 'water|fall', 'birth|day',
        'note|book', 'grand|mother', 'grand|father', 'pop|corn', 'cup|cake', 'snow|man', 'snow|flake', 'sun|shine', 'sand|box', 'star|fish',
        'jelly|fish', 'gold|fish', 'back|pack', 'bed|room', 'bath|tub', 'class|room', 'play|ground', 'rain|coat', 'mail|box', 'dog|house',
        'fire|fly', 'air|plane', 'base|ball', 'basket|ball', 'cow|boy', 'cook|book', 'day|light', 'door|bell', 'earth|quake', 'eye|brow',
        'finger|nail', 'foot|print', 'hair|cut', 'head|light', 'home|made', 'key|board', 'lady|bug', 'light|house', 'moon|light', 'neck|lace',
        'pan|cake', 'pea|nut', 'rail|road', 'sail|boat', 'sea|shell', 'skate|board', 'snow|ball', 'space|ship', 'sun|set', 'tea|cup',
        'tooth|paste', 'water|melon', 'week|end', 'wind|mill', 'book|case', 'book|shelf', 'camp|fire', 'rattle|snake', 'scare|crow',
        'thunder|storm', 'up|stairs', 'out|side', 'in|side', 'with|out', 'some|one', 'some|thing', 'every|one', 'every|thing', 'any|thing',
        'no|body', 'some|where', 'grass|hopper', 'horse|shoe', 'table|spoon', 'tea|spoon', 'bare|foot', 'bed|time', 'blue|berry',
        'straw|berry', 'side|walk', 'flash|light', 'paint|brush', 'hall|way', 'book|mark', 'snow|storm', 'night|time', 'room|mate',
        'ear|ring', 'bath|room', 'lunch|room', 'dragon|fly', 'bull|dog', 'news|paper', 'cheese|burger'];
    const join = c => c.replace(/\|/g, '');
    const parts = c => c.split('|');
    // Doubled letters at the join: both letters stay.
    const DOUBLE = COMPOUNDS.filter(c => { const [a, z] = parts(c); return a.slice(-1) === z[0]; });

    // Open compounds (two words) and hyphenated compounds.
    const OPEN = ['ice cream', 'living room', 'post office', 'a lot', 'all right', 'high school', 'fire truck', 'bus stop', 'peanut butter',
        'hot dog', 'swimming pool', 'video game', 'dining room', 'fire drill', 'fire station', 'polar bear', 'school bus', 'tree house', 'teddy bear', 'first aid'];
    const HYPH = ['twenty-five', 'thirty-two', 'forty-one', 'ninety-nine', 'fifty-six', 'sixty-eight', 'brother-in-law', 'sister-in-law',
        'mother-in-law', 'merry-go-round', 'jack-in-the-box', 'great-grandmother', 'great-grandfather'];

    // ── Contractions: [full form, contraction, missing letters, other accepted full forms] ──
    const CON = [
        ['is not', "isn't", 'o'], ['are not', "aren't", 'o'], ['was not', "wasn't", 'o'], ['were not', "weren't", 'o'], ['do not', "don't", 'o'],
        ['does not', "doesn't", 'o'], ['did not', "didn't", 'o'], ['has not', "hasn't", 'o'], ['have not', "haven't", 'o'], ['had not', "hadn't", 'o'],
        ['cannot', "can't", 'n and o', ['can not']], ['could not', "couldn't", 'o'], ['would not', "wouldn't", 'o'], ['should not', "shouldn't", 'o'],
        ['will not', "won't", '(it changes!)'], ['must not', "mustn't", 'o'],
        ['I am', "I'm", 'a'], ['you are', "you're", 'a'], ['we are', "we're", 'a'], ['they are', "they're", 'a'],
        ['he is', "he's", 'i', ['he has']], ['she is', "she's", 'i', ['she has']], ['it is', "it's", 'i', ['it has']], ['that is', "that's", 'i', ['that has']],
        ['there is', "there's", 'i', ['there has']], ['what is', "what's", 'i', ['what has']], ['who is', "who's", 'i', ['who has']], ['here is', "here's", 'i'],
        ['let us', "let's", 'u'],
        ['I will', "I'll", 'wi'], ['you will', "you'll", 'wi'], ['he will', "he'll", 'wi'], ['she will', "she'll", 'wi'], ['it will', "it'll", 'wi'],
        ['we will', "we'll", 'wi'], ['they will', "they'll", 'wi'],
        ['I have', "I've", 'ha'], ['you have', "you've", 'ha'], ['we have', "we've", 'ha'], ['they have', "they've", 'ha'],
        ['could have', "could've", 'ha'], ['should have', "should've", 'ha'], ['would have', "would've", 'ha'],
        ['I would', "I'd", 'woul', ['I had']], ['you would', "you'd", 'woul', ['you had']], ['he would', "he'd", 'woul', ['he had']],
        ['she would', "she'd", 'woul', ['she had']], ['we would', "we'd", 'woul', ['we had']], ['they would', "they'd", 'woul', ['they had']],
        ['where is', "where's", 'i', ['where has']], ['how is', "how's", 'i', ['how has']], ['when is', "when's", 'i', ['when has']],
        ['that will', "that'll", 'wi'], ['who will', "who'll", 'wi'], ['there will', "there'll", 'wi'], ['what will', "what'll", 'wi'],
        ['who would', "who'd", 'woul', ['who had']], ['there would', "there'd", 'woul', ['there had']], ['who have', "who've", 'ha'],
        ['must have', "must've", 'ha'], ['might have', "might've", 'ha'],
    ];
    const conWhy = ([full, con, miss]) => full === 'will not' ? '<i>will not</i> is the odd one: it becomes <b>won’t</b>. Learn it by heart.'
        : full === 'cannot' ? '<i>cannot</i> drops the second n and the o: <b>can’t</b>.'
            : `In <b>${con}</b> the apostrophe takes the place of the missing letter${miss.length > 1 ? 's' : ''} <b>${miss}</b> from <i>${full}</i>.`;
    /** Typical misspellings of a contraction. A missing apostrophe that happens to spell another real word
     *  (cant, wont, well, shed, ill…) is left out; only the classic sound-alike mix-ups (its, your, their, were, whose) are kept. */
    const REAL_BARE = ['cant', 'wont', 'well', 'wed', 'shed', 'shell', 'ill', 'id', 'hell'];
    function conMistakes([full, con]) {
        const [w1] = full.split(' ');
        const bare = con.replace("'", '');
        const out = [];
        if (!REAL_BARE.includes(bare.toLowerCase())) out.push(bare);
        if (/n't$/.test(con)) out.push(con.replace("n't", "'nt"));
        if (full === 'will not') out.push("willn't", "wo'nt");
        if (full === 'cannot') out.push("cann't", "ca'nt");
        if (con === "I'm") out.push("I'am", "Im'");
        if (/'re$/.test(con)) out.push({ "you're": 'your', "they're": 'their', "we're": 'were' }[con], w1 + "'r");
        if (/'s$/.test(con)) out.push({ "it's": "its'", "who's": 'whose', "let's": "lets'" }[con] || w1 + "s'");
        if (/'ll$/.test(con)) out.push(w1 + "'l", w1 + "ll'");
        if (/'ve$/.test(con)) out.push(/^(could|should|would|must|might)$/.test(w1) ? w1 + ' of' : w1 + "'v", w1 + "ve'");
        if (/'d$/.test(con)) out.push(w1 + "d'", w1 + "'ld");
        return [...new Set(out.filter(x => x && x !== con && !/^hell/i.test(x)))];
    }

    // ── Possessives ──
    // [singular, plural, things (plural form ends in s)]
    const OWNERS = [
        ['dog', 'dogs', ['bowl', 'leash', 'bone', 'collar']], ['girl', 'girls', ['jacket', 'bike', 'backpack', 'scarf']], ['boy', 'boys', ['sneaker', 'bike', 'kite', 'drawing']],
        ['cat', 'cats', ['bed', 'toy', 'collar', 'dish']], ['teacher', 'teachers', ['desk', 'mug', 'notebook', 'whistle']], ['bird', 'birds', ['nest', 'feather', 'egg', 'song']],
        ['horse', 'horses', ['saddle', 'stall', 'mane', 'blanket']], ['friend', 'friends', ['house', 'idea', 'game', 'pet']], ['farmer', 'farmers', ['tractor', 'barn', 'field', 'cow']],
        ['sister', 'sisters', ['room', 'book', 'puzzle', 'sweater']], ['player', 'players', ['helmet', 'glove', 'jersey', 'shoe']], ['student', 'students', ['pencil', 'desk', 'poster', 'project']],
        ['baby', 'babies', ['blanket', 'bottle', 'rattle', 'crib']], ['puppy', 'puppies', ['toy', 'bed', 'paw', 'ball']], ['lady', 'ladies', ['hat', 'umbrella', 'purse', 'garden']],
        ['fox', 'foxes', ['den', 'tail', 'cub', 'track']], ['class', 'classes', ['garden', 'project', 'trip', 'plant']], ['coach', 'coaches', ['whistle', 'clipboard', 'cap', 'plan']],
        ['princess', 'princesses', ['crown', 'castle', 'horse', 'gown']], ['bus', 'buses', ['wheel', 'mirror', 'seat', 'window']], ['bunny', 'bunnies', ['ear', 'hutch', 'carrot', 'tail']],
        ['neighbor', 'neighbors', ['yard', 'car', 'fence', 'dog']], ['brother', 'brothers', ['bike', 'drum', 'skateboard', 'room']], ['team', 'teams', ['banner', 'flag', 'mascot', 'uniform']],
        ['bee', 'bees', ['hive', 'wing', 'stinger', 'flower']], ['king', 'kings', ['crown', 'castle', 'throne', 'sword']],
    ];
    const IRR_OWNERS = [['child', 'children', ['toy', 'book', 'drawing', 'coat']], ['man', 'men', ['hat', 'shoe', 'tool', 'boot']], ['woman', 'women', ['garden', 'coat', 'bike', 'idea']],
        ['person', 'people', ['ticket', 'idea', 'vote', 'smile']], ['mouse', 'mice', ['tail', 'nest', 'whisker', 'hole']], ['goose', 'geese', ['egg', 'feather', 'nest', 'wing']]];
    const NAMES = ['Maya', 'Leo', 'Ava', 'Omar', 'Kim', 'Sofia', 'Ben', 'Priya', 'Jamal', 'Rosa', 'Ethan', 'Lena'];
    const S_NAMES = ['James', 'Chris', 'Carlos', 'Tess', 'Lucas', 'Iris', 'Marcus', 'Agnes'];
    const plThing = t => t === 'scarf' ? 'scarves' : /(s|x|z|ch|sh)$/.test(t) ? t + 'es' : /[^aeiou]y$/.test(t) ? t.slice(0, -1) + 'ies' : t + 's';

    // ── its / it's and possessive pronouns ──
    const ITS = [
        ['The puppy chased ___ own tail.', 'its'], ['___ raining, so bring an umbrella.', "It's"], ['The tree lost all of ___ leaves.', 'its'],
        ['I think ___ time for lunch.', "it's"], ['The bird built ___ nest in the oak tree.', 'its'], ['___ been a long, busy day.', "It's"],
        ['The robot blinked ___ lights.', 'its'], ['Do you know if ___ cold outside?', "it's"], ['The turtle pulled ___ head into ___ shell.', 'its'],
        ['___ my turn to pick a game.', "It's"], ['Our town is proud of ___ new library.', 'its'], ['The kitten licked ___ paw.', 'its'],
        ['I can tell ___ going to snow.', "it's"], ['The team won ___ first game!', 'its'], ['___ fun to swim in the lake.', "It's"],
        ['The book has a dragon on ___ cover.', 'its'], ['Look! ___ a rainbow!', "It's"], ['The river flooded ___ banks.', 'its'],
        ['___ too dark to read in here.', "It's"], ['The horse shook ___ mane.', 'its'], ['I hope ___ not too late to join.', "it's"],
        ['The class planted ___ own garden.', 'its'], ['The moon was showing ___ bright face.', 'its'], ['___ easy once you know the rule.', "It's"],
        ['The spider spun ___ web between two branches.', 'its'], ['___ been snowing since breakfast.', "It's"], ['The museum opened ___ doors at nine.', 'its'],
        ['Hurry up — ___ almost time for the bus!', "it's"], ['The baby duck followed ___ mother to the pond.', 'its'], ['___ a long walk to the top of the hill.', "It's"],
        ['The phone is dead because ___ battery ran out.', 'its'], ['My sister says ___ her turn on the swing.', "it's"], ['The giraffe stretched ___ long neck.', 'its'],
        ['___ already eight o’clock!', "It's"], ['Every planet travels along ___ own path around the sun.', 'its'], ['Grandpa thinks ___ going to be a hot summer.', "it's"],
        ['The school bus has a stop sign on ___ side.', 'its'], ['___ hard to whistle with a mouth full of crackers.', "It's"],
        ['The kitten purred. ___ fur was soft and warm.', 'Its'], ['Our school has a garden. ___ tomatoes are huge this year.', 'Its'],
        ['I found a shell on the beach. ___ inside was pink and shiny.', 'Its'], ['The old clock still works. ___ hands glow in the dark.', 'Its'],
        ['The owl blinked at us. ___ eyes were big and yellow.', 'Its'], ['Look at that maple tree! ___ leaves are bright red.', 'Its'],
    ];
    const PRON = [
        ['Is this red pencil ___?', 'yours', "your's"], ['The blue house on the corner is ___.', 'ours', "our's"], ['That idea was ___, not mine.', 'hers', "her's"],
        ['The tickets are ___ — they paid for them.', 'theirs', "their's"], ['Which coat is ___, the green one?', 'yours', "your's"], ['The last cookie is ___!', 'hers', "her's"],
        ['The garden behind the school is ___.', 'ours', "our's"], ['The dog that barks all night is ___.', 'theirs', "their's"], ['Is the black bike ___?', 'yours', "your's"],
        ['This seat is ___ because she saved it.', 'hers', "her's"], ['The prize was ___ after we won the game.', 'ours', "our's"], ['The new puppy is ___; they got it yesterday.', 'theirs', "their's"],
        ['___ backpack is this?', 'Whose', "Who's"], ['___ coming to the party?', "Who's", 'Whose'], ['___ turn is it to feed the fish?', 'Whose', "Who's"],
        ['___ ready to go outside?', "Who's", 'Whose'], ['I know ___ hat this is.', 'whose', "who's"], ['Tell me ___ knocking at the door.', "who's", 'whose'],
        ['The idea for the bake sale was ___; we thought of it together.', 'ours', "our's"], ['Those muddy boots must be ___, Leo.', 'yours', "your's"],
        ['Mom said the bigger slice is ___ because it is her birthday.', 'hers', "her's"], ['Our porch is small, but ___ is big enough for a swing.', 'theirs', "their's"],
        ['___ jacket is hanging on the hook?', 'Whose', "Who's"], ['___ bringing the snacks tomorrow?', "Who's", 'Whose'],
        ['Do you know ___ lunch box this is?', 'whose', "who's"], ['I wonder ___ going to win the spelling bee.', "who's", 'whose'],
    ];

    // ── Proofreading: [sentence with one apostrophe/compound mistake, wrong word, right word, why] ──
    const PROOF = [
        ["I bought three apple's at the store.", "apple's", 'apples', 'A plural does not get an apostrophe — nothing is owned.'],
        ["The dog wagged it's tail.", "it's", 'its', '<i>its</i> (no apostrophe) means "belonging to it." <i>it’s</i> means "it is."'],
        ['We dont have school on Monday.', 'dont', "don't", 'A contraction needs an apostrophe where the o of <i>not</i> was.'],
        ["She did'nt see the bus.", "did'nt", "didn't", 'The apostrophe goes where the o is missing: did + n’t.'],
        ["The childrens' books are on the shelf.", "childrens'", "children's", '<i>children</i> is already plural and does not end in s, so add ’s.'],
        ['Im going to the park after lunch.', 'Im', "I'm", '<i>I’m</i> = I am. The apostrophe replaces the a.'],
        ["The taco's were delicious.", "taco's", 'tacos', 'A plural does not get an apostrophe.'],
        ['Leos bike has a flat tire.', 'Leos', "Leo's", 'The bike belongs to Leo, so it needs an apostrophe: <i>Leo’s</i>.'],
        ["Lets go to the beach!", 'Lets', "Let's", '<i>Let’s</i> = let us. The apostrophe replaces the u.'],
        ["The three girls's bikes are new.", "girls's", "girls'", 'For a plural that ends in s, add only an apostrophe: <i>girls’</i>.'],
        ['We ate pop corn at the movies.', 'pop corn', 'popcorn', '<i>popcorn</i> is a compound word — written as one word.'],
        ["They're bikes are in the garage.", "They're", 'Their', '<i>They’re</i> means "they are." To show owning, use <i>their</i>.'],
        ['Avas puppy loves to swim.', 'Avas', "Ava's", 'The puppy belongs to Ava: <i>Ava’s</i>.'],
        ["I wo'nt forget my homework again.", "wo'nt", "won't", '<i>won’t</i> = will not; the apostrophe goes where the o of not was.'],
        ['My grand mother bakes bread every week.', 'grand mother', 'grandmother', '<i>grandmother</i> is one compound word.'],
        ['Mr. Kims desk is by the window.', 'Kims', "Kim's", 'The desk belongs to Mr. Kim: <i>Kim’s</i>.'],
        ['You’re backpack is open.', 'You’re', 'Your', '<i>You’re</i> means "you are." The backpack belongs to you: <i>your</i>.'],
        ["My two cousin's live in Texas.", "cousin's", 'cousins', 'More than one cousin, nothing owned: <i>cousins</i>.'],
        ["We could'of won if it hadn't rained.", "could'of", "could've", 'The contraction of <i>could have</i> is <i>could’ve</i>. There is no "of"!'],
        ['Is this umbrella your’s?', 'your’s', 'yours', 'Possessive pronouns (yours, hers, ours, theirs, its) never take an apostrophe.'],
        ["The mens' room is down the hall.", "mens'", "men's", '<i>men</i> is a plural that does not end in s, so add ’s.'],
        ['We played foot ball in the yard.', 'foot ball', 'football', '<i>football</i> is one compound word.'],
        ["Theres a spider on the wall!", 'Theres', "There's", '<i>There’s</i> = there is. It needs an apostrophe.'],
        ['The bird’s are singing in the tree.', 'bird’s', 'birds', 'More than one bird, nothing owned: <i>birds</i>.'],
        ['I cant reach the top shelf.', 'cant', "can't", '<i>can’t</i> = cannot. It needs an apostrophe.'],
        ["Your going to love this book!", 'Your', "You're", '<i>You’re</i> = you are. Try it: "You are going to love this book."'],
        ["The two horses's saddles are in the barn.", "horses's", "horses'", 'Plural ending in s: add only an apostrophe: <i>horses’</i>.'],
        ['Shes the fastest runner in our class.', 'Shes', "She's", '<i>She’s</i> = she is.'],
        ['I left my back pack on the bus.', 'back pack', 'backpack', '<i>backpack</i> is one compound word.'],
        ["The womens' choir sang beautifully.", "womens'", "women's", '<i>women</i> does not end in s, so add ’s.'],
        ["We have'nt finished the puzzle yet.", "have'nt", "haven't", 'The apostrophe replaces the o of not: have + n’t.'],
        ['Omars room is always messy.', 'Omars', "Omar's", 'The room belongs to Omar: <i>Omar’s</i>.'],
        ["Ill help you carry the boxes.", 'Ill', "I'll", '<i>I’ll</i> = I will. Without the apostrophe, it is the word <i>ill</i> (sick)!'],
        ['They found shells and star fish at the beach.', 'star fish', 'starfish', '<i>starfish</i> is one compound word.'],
        ["The shoe's are by the door.", "shoe's", 'shoes', 'A plural does not get an apostrophe.'],
        ["Who's lunch box is this?", "Who's", 'Whose', '<i>Who’s</i> means "who is." To ask who owns something, use <i>whose</i>.'],
        ["The puppie's are sleeping in a pile.", "puppie's", 'puppies', 'More than one puppy, nothing owned: <i>puppies</i> (change y to i, add es — no apostrophe).'],
        ["We should'nt run near the pool.", "should'nt", "shouldn't", 'The apostrophe takes the place of the o in <i>not</i>: should + n’t.'],
        ['Theyre the best team in the league.', 'Theyre', "They're", '<i>They’re</i> = they are. The apostrophe replaces the a.'],
        ['The bike has a bell on it’s handlebars.', 'it’s', 'its', 'The handlebars belong to the bike: <i>its</i>, no apostrophe. <i>It’s</i> means "it is."'],
        ['My dads truck is parked outside.', 'dads', "dad's", 'The truck belongs to Dad: <i>dad’s</i>.'],
        ['We read a story about a brave lady bug.', 'lady bug', 'ladybug', '<i>ladybug</i> is one compound word.'],
        ["The two babies's blankets were in the wash.", "babies's", "babies'", 'The plural <i>babies</i> already ends in s, so add only an apostrophe: <i>babies’</i>.'],
        ["We could'nt find the remote.", "could'nt", "couldn't", 'The apostrophe takes the place of the o in <i>not</i>: could + n’t.'],
        ['The peoples’ votes were counted twice.', 'peoples’', "people's", '<i>people</i> is already plural and does not end in s, so add ’s: <i>people’s</i>.'],
        ['A family of mice’s ran under the stove.', 'mice’s', 'mice', 'Nothing is owned, so no apostrophe: <i>mice</i> is already the plural.'],
        ['Is that drawing hers’?', 'hers’', 'hers', 'Possessive pronouns (yours, hers, ours, theirs, its) never take an apostrophe.'],
        ['A firefly glowed in the night time sky.', 'night time', 'nighttime', '<i>nighttime</i> is one compound word, and both t’s stay.'],
        ['The cats bowl is empty again.', 'cats', "cat's", 'The bowl belongs to one cat: <i>cat’s</i>.'],
        ["We'v already seen that movie.", "We'v", "We've", '<i>We’ve</i> = we have. The apostrophe replaces the h and a; the v and e stay.'],
        ['Our teacher read us a funny story this after noon.', 'after noon', 'afternoon', '<i>afternoon</i> is one compound word.'],
        ['Hes going to the dentist after school.', 'Hes', "He's", '<i>He’s</i> = he is. It needs an apostrophe.'],
        ["The dog's are barking at the mail carrier.", "dog's", 'dogs', 'More than one dog, nothing owned: <i>dogs</i>.'],
    ];

    // Sentences with a split closed compound to join (hand-written, natural).
    const JOIN = [
        ['We saw a {rain|bow} after the storm.'], ['I finished my {home|work} before dinner.'], ['A {butter|fly} landed on my hand.'],
        ['The {light|house} flashed all night.'], ['Grandpa made {pan|cake}s for breakfast.'], ['The {earth|quake} shook the windows.'],
        ['I brush my teeth at {bed|time}.'], ['We rode our bikes on the {side|walk}.'], ['The {scare|crow} stood in the cornfield.'],
        ['A {thunder|storm} rolled across the sky.'], ['Mom sliced a juicy {water|melon}.'], ['We roasted marshmallows over the {camp|fire}.'],
        ['I put a {book|mark} in my book.'], ['The {grass|hopper} jumped into the weeds.'], ['Bring a {flash|light} on the camping trip.'],
        ['My {class|room} has a pet hamster.'], ['A {lady|bug} crawled up the leaf.'], ['We built a {snow|man} with a carrot nose.'],
        ['The {sail|boat} drifted across the lake.'], ['Please ring the {door|bell}.'], ['We found a {sea|shell} on the beach.'],
        ['The {play|ground} has a new slide.'], ['Dad reads the {news|paper} every morning.'], ['I lost my {tooth|brush} on vacation.'],
        ['The {rattle|snake} shook its tail.'], ['We ate {blue|berry} muffins.'], ['The {space|ship} zoomed past the moon.'],
        ['Our {room|mate} at camp snored all night.'], ['The {wind|mill} turned slowly in the breeze.'], ['Is {every|one} ready to go?'],
        ['I left my {rain|coat} at school.'], ['The {fire|fly} blinked in the dark yard.'], ['My {grand|father} tells funny stories.'],
        ['We walked {bare|foot} in the sand.'], ['The car’s {head|light}s were very bright.'], ['A {jelly|fish} floated near the dock.'],
    ];

    // Sentences with a contraction, for "what is the apostrophe doing?"
    const CON_SENT = [["Don't forget your lunch.", "Don't"], ["The bus isn't here yet.", "isn't"], ["I'm ready for the race.", "I'm"],
        ["We'll meet you at the park.", "We'll"], ["They've already eaten.", "They've"], ["She can't find her shoe.", "can't"],
        ["You're my best friend.", "You're"], ["It's sunny today.", "It's"], ["Let's play a game.", "Let's"], ["He won't eat peas.", "won't"],
        ["The kids weren't sleepy.", "weren't"], ["I'd like some water, please.", "I'd"], ["We didn't hear the bell.", "didn't"],
        ["They're on the swings.", "They're"], ["You could've asked me.", "could've"], ["That's my favorite song!", "That's"],
        ["Who's at the door?", "Who's"], ["The cookies aren't ready.", "aren't"]];
    const APOS_JOBS = ['shows letters are missing (a contraction)', 'shows ONE owner', 'shows MORE THAN ONE owner', 'no apostrophe: just more than one'];

    LA.register({
        course: 'spelling',
        id: 7,
        goals: [
            'Build <b>compound words</b> by joining two whole words — and know which ones stay apart (ice cream) or get a hyphen (twenty-five).',
            'Write <b>contractions</b> with the apostrophe exactly where the letters are missing (don’t, I’m, won’t).',
            'Write <b>possessives</b>: ’s for one owner, s’ for more than one, and ’s for plurals like children’s.',
            'Never put an apostrophe in a plain plural or in <i>its, yours, hers, ours, theirs</i>.',
        ],
        reminder: 'Compound words keep both words whole (night + time = nighttime). Contraction: the apostrophe goes where letters are missing (do not → don’t). One owner: dog’s. Plural owners ending in s: dogs’. Other plurals: children’s. No apostrophe in plurals or in its/yours/hers/ours/theirs.',
        tutorial: [
            {
                h: 'Compound words: word math',
                html: `<p>A <b>compound word</b> is two smaller words joined to make one new word. Each small word keeps
                    <b>every one of its letters</b> — nothing is dropped and nothing is added.</p>
                    <div class="la-rule">sun + flower = sunflower &nbsp;|&nbsp; tooth + brush = toothbrush &nbsp;|&nbsp; after + noon = afternoon</div>
                    <div class="la-chips"><span>rain + bow</span><span>home + work</span><span>pop + corn</span><span>lady + bug</span><span>water + melon</span><span>scare + crow</span><span>every + one</span><span>some + thing</span></div>
                    <div class="la-tip"><b>Why this helps:</b> if you can spell the two small words, you can spell the big one. Draw a line
                    between them: <i>light|house</i>, <i>grass|hopper</i>.</div>
                    <div class="la-warn"><b>Double letters stay double!</b> When the first word ends with the same letter the second word
                    starts with, keep both: <i>night + time = nighttime</i>, <i>room + mate = roommate</i>, <i>ear + ring = earring</i>,
                    <i>book + keeper = bookkeeper</i>.</div>`,
            },
            {
                h: 'One word, two words, or a hyphen?',
                html: `<p>Not every pair of words joins up. There are three kinds of compounds:</p>
                    <table><tr><th>Closed (one word)</th><th>Open (two words)</th><th>Hyphenated</th></tr>
                    <tr><td>sunflower, notebook</td><td>ice cream, living room</td><td>twenty-five, forty-one</td></tr>
                    <tr><td>popcorn, rainbow</td><td>post office, high school</td><td>brother-in-law</td></tr>
                    <tr><td>birthday, homework</td><td>fire truck, bus stop</td><td>merry-go-round</td></tr></table>
                    <div class="la-key">Numbers from <b>twenty-one</b> to <b>ninety-nine</b> always get a hyphen.</div>
                    <div class="la-warn"><b>Two words forever:</b> <i>a lot</i> and <i>all right</i>. "Alot" is not a word! Picture a big
                    sign that says A&nbsp;&nbsp;LOT with a space in the middle.</div>
                    <div class="la-tip">Not sure? Look it up. A dictionary shows whether it is one word, two words or hyphenated.</div>`,
            },
            {
                h: 'Contractions: the apostrophe is a patch',
                html: `<p>A <b>contraction</b> squeezes two words into one by leaving out some letters. The <b>apostrophe</b> (<b>'</b>) is a
                    patch that goes <b>exactly where the letters were taken out</b> — not where the two words join.</p>
                    <div class="la-rule">do n<s>o</s>t → don't &nbsp;|&nbsp; I <s>a</s>m → I'm &nbsp;|&nbsp; we <s>wi</s>ll → we'll &nbsp;|&nbsp; they <s>ha</s>ve → they've</div>
                    <table><tr><th>Word that shrinks</th><th>Becomes</th><th>Examples</th></tr>
                    <tr><td>not</td><td>n't</td><td>isn't, didn't, couldn't, haven't</td></tr>
                    <tr><td>am / are / is</td><td>'m / 're / 's</td><td>I'm, you're, they're, it's, who's</td></tr>
                    <tr><td>will</td><td>'ll</td><td>I'll, she'll, we'll</td></tr>
                    <tr><td>have</td><td>'ve</td><td>I've, we've, could've</td></tr>
                    <tr><td>would / had</td><td>'d</td><td>I'd, she'd, they'd</td></tr></table>
                    <div class="la-tip"><b>Trick:</b> write the two full words, cross out the missing letters, and put the apostrophe
                    right on top of the crossed-out part.</div>`,
            },
            {
                h: 'Contraction troublemakers',
                html: `<ul><li><b>won't</b> = will not. The spelling changes — learn it by heart.</li>
                    <li><b>can't</b> = cannot (one word to start with).</li>
                    <li><b>let's</b> = let us. <i>lets</i> without the apostrophe means "allows."</li>
                    <li><b>could've, should've, would've</b> = could have… They <i>sound</i> like "could of," but <b>"could of" is always wrong</b>.</li></ul>
                    <div class="la-warn"><b>Common mistake:</b> <i>did'nt, does'nt, would'nt</i>. The apostrophe never goes between the two
                    words — it goes where the <b>o</b> of <i>not</i> was: <b>didn't, doesn't, wouldn't</b>.</div>
                    <p>Some contractions sound exactly like other words: <i>it's / its, you're / your, they're / their, who's / whose</i>.
                    Test with the long form: if "it is" fits, write <b>it's</b>.</p>`,
            },
            {
                h: 'Possessives: who owns it?',
                html: `<p>A <b>possessive</b> shows that something <b>belongs</b> to someone. Write the owner first, then decide on the apostrophe.</p>
                    <table><tr><th>Owner</th><th>Rule</th><th>Example</th></tr>
                    <tr><td>One owner</td><td>add <b>'s</b></td><td>the dog's bowl, Maya's kite, the class's garden</td></tr>
                    <tr><td>More than one owner, plural ends in s</td><td>add just <b>'</b></td><td>the dogs' bowls, the girls' team</td></tr>
                    <tr><td>More than one owner, plural does NOT end in s</td><td>add <b>'s</b></td><td>the children's books, the men's room, the mice's nest</td></tr></table>
                    <div class="la-key"><b>Two steps:</b> (1) Write the owner word correctly — singular or plural. (2) If it ends in s
                    <i>because it is plural</i>, add just ' . Otherwise add 's.</div>
                    <div class="la-tip">Names that end in s can take either: <i>James's</i> or <i>James'</i>. Both are correct.</div>`,
            },
            {
                h: 'Where apostrophes do NOT go',
                html: `<div class="la-cols"><div><h4>Plain plurals</h4><p>three apples (not apple's)<br>the tacos (not taco's)<br>my cousins (not cousin's)</p></div>
                    <div><h4>Possessive pronouns</h4><p>its, yours, hers, ours, theirs, whose<br>The dog wagged <b>its</b> tail.<br>Is this pen <b>yours</b>?</p></div></div>
                    <div class="la-warn"><b>its or it's?</b> <i>it's</i> always means <b>it is</b> or <b>it has</b>. If you can't say "it is,"
                    write <b>its</b>. Remember: <i>his</i> and <i>hers</i> have no apostrophe, and neither does <i>its</i>.</div>`,
            },
            {
                h: 'Putting it together: what is the apostrophe doing?',
                html: `<p>Every time you write an apostrophe, it must have a job. Ask:</p>
                    <ol><li>Are letters <b>missing</b>? → contraction (don't, we'll).</li>
                    <li>Does someone <b>own</b> something? → possessive (Leo's, the birds').</li>
                    <li>Neither? → <b>no apostrophe</b> (apples, its, yours).</li></ol>
                    <p>For compound words, ask: do these two words make <b>one idea</b> that the dictionary writes as one word? Then keep every
                    letter of both words and join them.</p>
                    <div class="la-tip"><b>Proofreading tip:</b> circle every apostrophe in your writing and name its job. No job? Erase it.</div>`,
            },
        ],
        summary: [
            { topic: 'Compound words', points: ['Join two whole words: sun + flower = sunflower', 'Keep double letters: nighttime, roommate', 'Two words: ice cream, a lot; hyphen: twenty-five'] },
            { topic: 'Contractions', points: ['Apostrophe where letters are missing: don’t, I’m', 'won’t = will not; can’t = cannot', 'could’ve, never "could of"'] },
            { topic: 'Possessives', points: ['One owner: dog’s', 'Plural ending in s: dogs’', 'Other plurals: children’s, men’s'] },
            { topic: 'No apostrophe', points: ['Plain plurals: apples, tacos', 'its, yours, hers, ours, theirs, whose'] },
        ],
        examples: [
            { title: 'Build a compound', q: 'Join <b>night</b> + <b>time</b>.', steps: ['Keep every letter of both words: night | time.', 'The t at the end of night and the t at the start of time both stay.'], answer: '<b>nighttime</b>' },
            { title: 'Make a contraction', q: 'Write the contraction for <b>does not</b>.', steps: ['Write the words: does not.', 'Cross out the o in not: does n<s>o</s>t.', 'Join them and put the apostrophe where the o was.'], answer: '<b>doesn’t</b>' },
            { title: 'Expand a contraction', q: 'What two words make <b>they’ve</b>?', steps: ['’ve is the short form of <i>have</i> (the h and a are missing).', 'So they’ve = they + have.'], answer: '<b>they have</b>' },
            { title: 'One owner', q: 'Write the possessive: the bike that belongs to my sister → my ___ bike.', steps: ['The owner is one sister.', 'One owner: add ’s.'], answer: '<b>sister’s</b>' },
            { title: 'More than one owner', q: 'Write the possessive: the nests that belong to the birds → the ___ nests.', steps: ['The owner is <i>birds</i> (more than one).', 'The plural already ends in s, so add only an apostrophe.'], answer: '<b>birds’</b>' },
            { title: 'Irregular plural owner', q: 'Write the possessive: the toys that belong to the children → the ___ toys.', steps: ['The owner is <i>children</i> — plural, but it does not end in s.', 'So add ’s, just like a single owner.'], answer: '<b>children’s</b>' },
            { title: 'its or it’s?', q: '"The turtle pulled ___ head into its shell." its or it’s?', steps: ['Try "it is": "The turtle pulled it is head…" — that makes no sense.', 'So we need the possessive, which has no apostrophe.'], answer: '<b>its</b>' },
        ],
        practice: [
            {
                id: 'build-compound', name: 'Build a compound word', level: 1,
                directions: 'Join the two words to make a compound word. Write it.',
                gen(rng) {
                    const c = rng.pick(rng.bool(0.25) ? DOUBLE : COMPOUNDS);
                    const [x, y] = parts(c);
                    return {
                        topic: 'k:' + c, q: `${b(x)} + ${b(y)} =`, ans: LA.text(join(c)),
                        hint: 'Write the first word, then the second word right after it, with no space. Keep every letter.',
                        sol: `${x} + ${y} = <b>${join(c)}</b>. ${x.slice(-1) === y[0] ? `Both ${y[0]}'s stay — nothing is dropped when you join words.` : 'Both words keep all their letters.'}`,
                    };
                },
            },
            {
                id: 'make-contraction', name: 'Make the contraction', level: 1,
                directions: 'Write the contraction for the two words.',
                gen(rng) {
                    const e = rng.pick(CON);
                    return {
                        topic: 'c:' + e[1], q: `${b(e[0])} →`, ans: LA.text(e[1], [e[1]]),
                        hint: e[0] === 'will not' ? 'This one is special: the spelling changes.' : 'Which letters drop out? Put the apostrophe in their place.',
                        sol: conWhy(e),
                    };
                },
            },
            {
                id: 'expand', name: 'What two words?', level: 1,
                directions: 'Write the two words that make up the contraction.',
                gen(rng) {
                    const e = rng.pick(CON);
                    const acc = [e[0], ...(e[3] || [])];
                    return {
                        topic: 'c:' + e[1], q: `${b(e[1])} =`, ans: LA.text(e[0], acc),
                        hint: e[1].endsWith("n't") ? 'n’t is always short for one word.' : `What word does ${e[1].slice(e[1].indexOf("'"))} stand for?`,
                        sol: `${conWhy(e)}${e[3] ? ` (It can also mean <i>${e[3][0]}</i>.)` : ''}`,
                    };
                },
            },
            {
                id: 'compound-kind', name: 'One word, two words, or hyphen?', level: 2,
                directions: 'Circle the correct way to write each compound.',
                gen(rng) {
                    const kind = rng.pick(['closed', 'closed', 'open', 'hyph']);
                    if (kind === 'closed') {
                        // Leave out pairs that are also correct as two words in some sentences ("every one of us", "no body").
                        const c = rng.pick(COMPOUNDS.filter(x => !/^(some|every|any|no|with|in|out)\|/.test(x)));
                        const [x, y] = parts(c);
                        return { topic: 'k:' + c, q: 'Which is written correctly?', ans: LA.mc(rng, join(c), [`${x} ${y}`], { inline: true }), hint: 'Is this one word in the dictionary, two words, or hyphenated?', sol: `<b>${join(c)}</b> is a closed compound: one word.` };
                    }
                    if (kind === 'open') {
                        const o = rng.pick(OPEN);
                        return { q: 'Which is written correctly?', ans: LA.mc(rng, o, [o.replace(/ /g, '')], { inline: true }), hint: 'Is this one word in the dictionary, two words, or hyphenated?', sol: `<b>${o}</b> is written as two separate words.${o === 'a lot' || o === 'all right' ? ' It is ALWAYS two words.' : ''}` };
                    }
                    const h = rng.pick(HYPH);
                    return { q: 'Which is written correctly?', ans: LA.mc(rng, h, [h.replace(/-/g, '')], { inline: true }), hint: 'Is it a number from 21 to 99, or a family word like "in-law"?', sol: `<b>${h}</b> is hyphenated.${/-in-/.test(h) ? '' : /^(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)/.test(h) ? ' Numbers from twenty-one to ninety-nine get a hyphen.' : ''}` };
                },
            },
            {
                id: 'contraction-spelling', name: 'Choose the contraction', level: 2,
                directions: 'Circle the contraction that is spelled correctly.',
                gen(rng) {
                    const e = rng.pick(CON);
                    const wrong = conMistakes(e).slice(0, 3);
                    return { topic: 'c:' + e[1], q: `Which is the contraction for <b>${e[0]}</b>?`, ans: LA.mc(rng, e[1], wrong, { inline: true }), hint: 'Where are letters missing? The apostrophe goes exactly there.', sol: conWhy(e) };
                },
            },
            {
                id: 'write-possessive', name: 'Write the possessive', level: 2,
                directions: 'Write the possessive form of the owner.',
                gen(rng) {
                    const t = rng.pick(['one', 'one', 'many', 'many', 'irr', 'name']);
                    if (t === 'name') {
                        const sName = rng.bool(0.35);
                        const n = rng.pick(sName ? S_NAMES : NAMES);
                        const thing = rng.pick(['kite', 'lunch', 'bike', 'drawing', 'puppy', 'idea', 'notebook', 'scooter']);
                        return {
                            q: `the ${thing} that belongs to ${n} → ${LA.blank} ${thing}`, ans: LA.text(sName ? `${n}'s` : `${n}'s`, sName ? [`${n}'s`, `${n}'`] : [`${n}'s`]),
                            hint: 'One owner. What do you add?', sol: sName ? `${n} is one person, so add ’s: <b>${n}’s</b>. (For names ending in s, <b>${n}’</b> is also correct.)` : `${n} is one person, so add ’s: <b>${n}’s</b>.`,
                        };
                    }
                    const [one, many, things] = rng.pick(t === 'irr' ? IRR_OWNERS : OWNERS);
                    const thing = rng.pick(things);
                    if (t === 'one') return { q: `the ${thing} that belongs to the ${one} → the ${LA.blank} ${thing}`, ans: LA.text(`${one}'s`), hint: 'How many owners? One owner → what do you add?', sol: `One ${one} owns it, so add ’s: <b>${one}’s</b>.` };
                    const pos = many.endsWith('s') ? `${many}'` : `${many}'s`;
                    return {
                        q: `the ${plThing(thing)} that belong to the ${many} → the ${LA.blank} ${plThing(thing)}`, ans: LA.text(pos),
                        hint: 'More than one owner. Does the plural already end in s?',
                        sol: many.endsWith('s') ? `<i>${many}</i> is plural and already ends in s, so add only an apostrophe: <b>${pos}</b>.` : `<i>${many}</i> is plural but does not end in s, so add ’s: <b>${pos}</b>.`,
                    };
                },
            },
            {
                id: 'which-possessive', name: 'One owner or more?', level: 2,
                directions: 'Read how many owners there are. Circle the correct word.',
                gen(rng) {
                    const irr = rng.bool(0.25);
                    const [one, many, things] = rng.pick(irr ? IRR_OWNERS : OWNERS);
                    const thing = rng.pick(things);
                    const multi = irr || rng.bool(0.5);
                    const sing = `${one}'s`, plPos = many.endsWith('s') ? `${many}'` : `${many}'s`;
                    const right = multi ? plPos : sing;
                    const wrong = multi ? (irr ? [sing, `${many}s'`] : [sing, many]) : [plPos, many.endsWith('s') ? many : `${one}s`];
                    const who = multi ? `The ${plThing(thing)} belong to more than one ${one}.` : `The ${thing} belongs to one ${one}.`;
                    return {
                        q: `${who} → the ${LA.blank} ${multi ? plThing(thing) : thing}`,
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: multi ? `Write the plural of ${one} first. Does it end in s?` : 'One owner → add what?',
                        sol: multi ? (many.endsWith('s') ? `The plural <i>${many}</i> ends in s, so add only ’: <b>${plPos}</b>.` : `The plural <i>${many}</i> does not end in s, so add ’s: <b>${plPos}</b>.`) : `One owner: add ’s → <b>${sing}</b>.`,
                    };
                },
            },
            {
                id: 'join-in-sentence', name: 'Join the compound', level: 2,
                directions: 'Two words in each sentence should be one compound word. Write the compound word.',
                gen(rng) {
                    const [s] = rng.pick(JOIN);
                    const m = s.match(/\{(\w+)\|(\w+)\}/);
                    const q = s.replace(/\{(\w+)\|(\w+)\}/, '$1 $2');
                    return { topic: 'k:' + m[1] + '|' + m[2], q: `"${q}"`, ans: LA.text(m[1] + m[2]), hint: 'Look for two short words side by side that make one idea.', sol: `<i>${m[1]} ${m[2]}</i> should be one compound word: <b>${m[1] + m[2]}</b>.` };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    if (rng.bool()) {
                        const e = rng.pick(CON);
                        return { q: `🔊 Press <b>Listen</b> and write the contraction you hear. (It is short for <b>${e[0]}</b>.)`, say: e[1], ans: LA.text(e[1]), hint: 'Put the apostrophe where the letters are missing.', sol: conWhy(e) };
                    }
                    const c = rng.pick(COMPOUNDS);
                    return { q: '🔊 Press <b>Listen</b> and spell the compound word you hear.', say: join(c), ans: LA.text(join(c)), hint: 'Listen for the two small words inside it.', sol: `${parts(c).join(' + ')} = <b>${join(c)}</b>.` };
                },
            },
            {
                id: 'apostrophe-job', name: 'What is the apostrophe doing?', level: 3,
                directions: 'Look at the underlined word. Circle what it shows.',
                gen(rng) {
                    const t = rng.int(0, 3);
                    const [one, many, things] = rng.pick(OWNERS);
                    const thing = rng.pick(things);
                    let q, word;
                    if (t === 0) {
                        [q, word] = rng.pick(CON_SENT);
                        q = q.replace(word, `<u>${word}</u>`);
                    } else if (t === 1) { word = `${one}'s`; q = `Look at the <u>${word}</u> ${thing}.`; }
                    else if (t === 2) { word = many.endsWith('s') ? `${many}'` : `${many}'s`; q = `Look at the <u>${word}</u> ${plThing(thing)}.`; }
                    else { word = many; q = rng.pick([`Look at all the <u>${many}</u>!`, `We counted the <u>${many}</u>.`]); }
                    return {
                        q: `${q}`, ans: LA.mc(null, APOS_JOBS[t], APOS_JOBS, { keepOrder: true }),
                        hint: 'Are letters missing? Does someone own something? Is it one owner or many?',
                        sol: [
                            `<b>${word}</b> is a contraction: the apostrophe stands for missing letters.`,
                            `<b>${word}</b> shows that one ${one} owns the ${thing}: ’s after the singular.`,
                            `<b>${word}</b> shows that more than one ${one} owns the ${plThing(thing)}: the apostrophe comes after the plural.`,
                            `<b>${word}</b> just means more than one ${one}. Nothing is owned, so there is no apostrophe.`,
                        ][t],
                    };
                },
            },
            {
                id: 'its-pronouns', name: 'its, it’s and no-apostrophe pronouns', level: 3,
                directions: 'Circle the word that correctly completes the sentence.',
                gen(rng) {
                    if (rng.bool(0.55)) {
                        const [s, right] = rng.pick(ITS);
                        const cap = /^[A-Z]/.test(right);
                        return {
                            q: s.replace(/___/g, LA.blank), ans: LA.mc(null, right, cap ? ['Its', "It's"] : ['its', "it's"], { keepOrder: true, inline: true }),
                            hint: 'Try saying "it is" in the blank. Does it make sense?',
                            sol: right.toLowerCase() === 'its' ? `"It is" does not fit, so use <b>${right}</b> (belonging to it — no apostrophe).` : `"It is" fits, so use the contraction <b>${right}</b>.`,
                        };
                    }
                    const [s, right, wrong] = rng.pick(PRON);
                    const isWho = /who/i.test(right);
                    return {
                        q: s.replace('___', LA.blank), ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: isWho ? 'Try saying "who is" in the blank. Does it make sense?' : 'Possessive pronouns like these never need an apostrophe.',
                        sol: isWho ? (/'/.test(right) ? `"Who is" fits, so use the contraction <b>${right}</b>.` : `"Who is" does not fit; the sentence asks who owns something, so use <b>${right}</b>.`) : `<b>${right}</b> is a possessive pronoun. Possessive pronouns (yours, hers, ours, theirs, its) never take an apostrophe.`,
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word in each sentence has a mistake with an apostrophe or a compound word. Write the word correctly.',
                gen(rng) {
                    const [s, bad, right, why] = rng.pick(PROOF);
                    return { q: `"${s}"`, ans: LA.text(right, [right]), hint: 'Check every apostrophe: does it have a job? Check for two words that should be one.', sol: `<b>${bad}</b> should be <b>${right}</b>. ${why}` };
                },
            },
        ],
        assignment: [['build-compound', 4], ['make-contraction', 5], ['expand', 4], ['compound-kind', 4], ['contraction-spelling', 4], ['write-possessive', 5], ['which-possessive', 5], ['join-in-sentence', 3], ['apostrophe-job', 4], ['its-pronouns', 4], ['proofread', 4]],
    });
})();
