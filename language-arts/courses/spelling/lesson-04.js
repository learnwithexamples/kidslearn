/* Spelling · Step 4 · Silent Letters & ie/ei. */
(function () {
    'use strict';

    // ── Silent letters. Each word has exactly ONE silent consonant (or silent u/w) besides a final silent e,
    //    so "which letter is silent?" has one answer. Words like knight (k + gh) or wrestle (w + t) are left out. ──
    const FAM = {
        kn: { letter: 'k', where: 'kn at the start of a word', words: ['knee', 'kneel', 'knife', 'knit', 'knock', 'knot', 'know', 'knew', 'known', 'knob', 'knuckle', 'knelt', 'knapsack', 'knead'] },
        wr: { letter: 'w', where: 'wr at the start of a word', words: ['write', 'wrote', 'written', 'wrong', 'wrist', 'wrap', 'wreck', 'wren', 'wrinkle', 'wriggle', 'wreath', 'wrench', 'wrapper', 'writer', 'wring'] },
        gn: { letter: 'g', where: 'g before n', words: ['gnat', 'gnaw', 'gnome', 'gnu', 'sign', 'design', 'resign'] },
        mb: { letter: 'b', where: 'b after m', words: ['lamb', 'climb', 'thumb', 'comb', 'crumb', 'numb', 'tomb', 'limb', 'plumber', 'climber'] },
        bt: { letter: 'b', where: 'b before t', words: ['debt', 'doubt'] },
        mn: { letter: 'n', where: 'n after m at the end', words: ['autumn', 'column', 'hymn'] },
        t: { letter: 't', where: 't after s, as in -stle and -sten', words: ['castle', 'listen', 'fasten', 'glisten', 'hustle', 'bustle', 'rustle', 'thistle', 'nestle', 'moisten'] },
        h: { letter: 'h', where: 'h at the start, or after g or r', words: ['hour', 'honest', 'honor', 'ghost', 'rhyme', 'rhino'] },
        l: { letter: 'l', where: 'l before k, f, m or d', words: ['talk', 'walk', 'chalk', 'stalk', 'half', 'calf', 'could', 'would', 'should', 'folk', 'yolk', 'salmon'] },
        u: { letter: 'u', where: 'u after g keeps the g hard', words: ['guess', 'guest', 'guitar', 'guard', 'guide'] },
        ui: { letter: 'u', where: 'u in build, built and biscuit', words: ['build', 'built', 'biscuit'] },
        w: { letter: 'w', where: 'w in a few words', words: ['answer', 'sword', 'two'] },
        c: { letter: 'c', where: 'c after s', words: ['scissors', 'science', 'scene', 'muscle', 'scent'] },
        s: { letter: 's', where: 's in island', words: ['island'] },
        p: { letter: 'p', where: 'p in a few words', words: ['cupboard', 'raspberry'] },
    };
    const SIL = {};   // word → { fam, letter, i (index of the silent letter) }
    for (const f in FAM) for (const w of FAM[f].words) SIL[w] = { fam: f, letter: FAM[f].letter, i: f === 't' ? w.indexOf('st') + 1 : w.indexOf(FAM[f].letter) };
    const SIL_WORDS = Object.keys(SIL);
    const showSilent = w => { const { i } = SIL[w]; return `${w.slice(0, i)}<u><b>${w[i]}</b></u>${w.slice(i + 1)}`; };

    // ── ie / ei ──
    const IE = {
        ie: ['chief', 'field', 'piece', 'believe', 'niece', 'thief', 'brief', 'grief', 'shield', 'yield', 'shriek', 'priest', 'relief',
            'achieve', 'fierce', 'pierce', 'belief', 'retrieve', 'grieve', 'relieve', 'siege', 'wield', 'pier', 'diesel', 'cashier',
            'masterpiece', 'briefcase', 'retriever', 'achievement', 'outfield'],
        cei: ['receive', 'ceiling', 'receipt', 'deceive', 'perceive', 'deceit', 'conceited', 'receiver'],
        eia: ['eight', 'weigh', 'weight', 'vein', 'neighbor', 'sleigh', 'reindeer', 'beige', 'rein', 'reign', 'freight', 'eighty', 'veil',
            'neigh', 'eighteen', 'eighth', 'neighborhood'],
        odd: ['weird', 'seize', 'either', 'neither', 'protein', 'height', 'their', 'friend', 'science', 'ancient', 'species', 'foreign', 'leisure',
            'caffeine', 'feisty', 'kaleidoscope', 'glacier', 'heir', 'efficient'],
    };
    // ie that says long i (pie, cried) — the i-before-e rhyme is only about the long e sound. Used in "what sound?" items only.
    const IE_LONG_I = ['pie', 'tie', 'lie', 'die', 'cried', 'fried', 'tried', 'dried', 'spied', 'replied', 'necktie', 'untie', 'magpie'];
    const IE_OF = {};
    for (const k in IE) for (const w of IE[k]) IE_OF[w] = k;
    const IE_WORDS = Object.keys(IE_OF);
    const team = w => (w.match(/ie|ei/) || [''])[0];
    const ODD_WHY = {
        weird: 'ei says long e here, and there is no c. Remember: "weird is weird!"', seize: 'ei says long e here, and there is no c.',
        either: 'ei says long e (or long i) here, and there is no c.', neither: 'ei says long e (or long i) here, and there is no c.',
        protein: 'ei says long e here, and there is no c.', height: 'ei says long i, not long e or long a.',
        their: 'ei says /air/. Think: "their heir" — both have ei.', heir: 'ei says /air/, and the h is silent. Think: "their heir" — both have ei.',
        caffeine: 'ei says long e here, and there is no c.', feisty: 'ei says long i here, like height.', kaleidoscope: 'ei says long i here, like height.',
        glacier: 'ie comes right after c here (the c says /sh/).', efficient: 'ie comes right after c here (the c says /sh/).', friend: 'ie says short e here. "I\'ll be your fr<b>ie</b>nd to the <b>end</b>."',
        science: 'ie comes right after c, and the i and e are in different syllables (sci-ence).', ancient: 'ie comes right after c.',
        species: 'ie comes right after c.', foreign: 'ei says short i (or uh) here.', leisure: 'ei says short e (or long e) here, with no c.',
    };
    const IE_WHY = {
        ie: w => `<b>${w}</b> has the long e sound with no c before it, so it is <b>i before e</b>: ie.`,
        cei: w => `In <b>${w}</b> the letters come right after <b>c</b>, so it is <b>e before i</b>: cei.`,
        eia: w => `In <b>${w}</b>, ei says <b>long a</b> — the "sounding like a, as in neighbor and weigh" part of the rhyme — so it is <b>ei</b>.`,
        odd: w => `<b>${w}</b> is a rule-breaker: ${ODD_WHY[w]}`,
    };
    const ieWhy = w => IE_WHY[IE_OF[w]](w);

    // Clues that pin each word down.
    const CLUE = {
        knee: 'the joint in the middle of your leg', knife: 'a tool for cutting food', knock: 'to tap on a door', knot: 'what you tie in a rope',
        knob: 'a round handle on a door', knit: 'to make a scarf with yarn and two needles', kneel: 'to go down on your knees',
        knuckle: 'a bump where your finger bends', knead: 'to press and fold bread dough',
        write: 'to put words on paper', wrong: 'not right', wrist: 'the joint between your hand and your arm', wrap: 'to cover a present with paper',
        wreck: 'what is left after a crash', wren: 'a small brown songbird', wrinkle: 'a little fold in skin or cloth',
        wreath: 'a ring of leaves you hang on a door', wrench: 'a tool for turning bolts',
        gnat: 'a tiny flying bug', gnaw: 'to chew and chew, like a beaver', gnome: 'a small garden statue with a pointy red hat', sign: 'a board with words on it, like STOP',
        lamb: 'a baby sheep', climb: 'to go up a tree or a ladder', thumb: 'the short, thick finger on your hand', comb: 'you use it to fix your hair',
        crumb: 'a tiny bit of bread', numb: 'not able to feel anything, like very cold fingers', limb: 'an arm, a leg, or a big tree branch',
        plumber: 'a person who fixes pipes and sinks', debt: 'money that you owe', doubt: 'to not feel sure',
        autumn: 'the season when leaves fall', column: 'a tall post that holds up a roof',
        castle: 'a king and queen live in it', listen: 'to use your ears carefully', fasten: 'to close or buckle, like a seat belt',
        hour: 'sixty minutes', honest: 'always telling the truth', ghost: 'a spooky spirit in stories', rhyme: 'cat and hat do this', rhino: 'a big gray animal with a horn on its nose',
        talk: 'to speak', walk: 'to move on your feet', chalk: 'you draw on the sidewalk with it', half: 'one of two equal parts', calf: 'a baby cow',
        yolk: 'the yellow part of an egg',
        guess: 'to give an answer when you are not sure', guest: 'a visitor at your house', guitar: 'an instrument with six strings', guard: 'a person who keeps a place safe',
        build: 'to make something, like a fort', answer: 'what you give to a question', sword: 'a long, sharp blade', two: 'the number after one',
        scissors: 'a tool for cutting paper', science: 'the study of nature and how things work', muscle: 'it makes your body move and gets stronger when you exercise',
        scent: 'a smell', island: 'land with water all around it',
        chief: 'the leader or boss', field: 'a big open area of grass', piece: 'one part of something', believe: 'to think something is true',
        niece: 'the daughter of your brother or sister', thief: 'a person who steals', brief: 'short; not long', shield: 'a knight holds it up for protection',
        yield: 'to let others go first; a traffic sign says this', shriek: 'a loud, high scream', priest: 'a leader in a church', fierce: 'wild and scary, like a tiger',
        grief: 'deep sadness', achieve: 'to reach a goal', relief: 'the good feeling when a worry goes away',
        receive: 'to get something', ceiling: 'the top of a room', receipt: 'a slip of paper you get when you buy something', deceive: 'to trick someone',
        eight: 'the number after seven', weigh: 'to find out how heavy something is', weight: 'how heavy something is', vein: 'a tube that carries blood back to your heart',
        neighbor: 'a person who lives next door', sleigh: 'Santa rides in one', reindeer: 'animals that pull Santa\'s sleigh', rein: 'a strap used to steer a horse',
        beige: 'a light tan color', eighty: 'eight times ten', veil: 'a thin cloth a bride may wear over her face', neigh: 'the sound a horse makes',
        friend: 'a person you like and trust', their: 'belonging to them', height: 'how tall something is', weird: 'very strange',
        seize: 'to grab suddenly', ancient: 'very, very old',
        pierce: 'to poke a hole through something', belief: 'something you think is true', retrieve: 'to go get something and bring it back',
        grieve: 'to feel very sad after someone dies', relieve: 'to ease a pain or a worry', siege: 'when an army surrounds a castle for a long time',
        wield: 'to hold and swing a sword or a tool', pier: 'a walkway built out over the water', diesel: 'a fuel that many trucks and buses use',
        cashier: 'the person who takes your money at a store', masterpiece: 'a great work of art', briefcase: 'a flat case for carrying papers',
        retriever: 'a dog that fetches, like a golden ___', achievement: 'something great you worked hard to do',
        perceive: 'to notice or become aware of', deceit: 'tricking or lying to someone', conceited: 'too proud of yourself; stuck-up',
        receiver: 'a football player who catches passes', reign: 'the time when a king or queen rules', freight: 'goods carried by a train, truck or ship',
        eighteen: 'ten plus eight', eighth: 'the one that comes after seventh', neighborhood: 'the streets and houses around your home',
        either: 'one or the other', neither: 'not this one and not that one', protein: 'a nutrient in eggs, beans and meat that builds muscle',
        species: 'one kind of animal or plant', foreign: 'from another country', leisure: 'free time for fun and rest',
        caffeine: 'something in coffee that keeps grown-ups awake', feisty: 'lively and full of fight, like a brave little dog',
        kaleidoscope: 'a tube you turn to see colorful, changing patterns', glacier: 'a huge, slow-moving river of ice',
        heir: 'a person who will get a king\'s crown or a family\'s riches one day', efficient: 'working well without wasting time or energy',
    };
    for (const w in CLUE) if (!SIL[w] && !IE_OF[w]) throw new Error('clue word not in a list: ' + w);
    const SIL_CLUE = SIL_WORDS.filter(w => CLUE[w]);
    const IE_CLUE = IE_WORDS.filter(w => CLUE[w]);

    // Real words that a misspelling could make (never offered as "wrong"), found with a dictionary check.
    const REAL = new Set(['nee', 'nit', 'not', 'nob', 'new', 'now', 'no', 'need', 'rite', 'rote', 'rap', 'rapper', 'ring', 'rest',
        'ren', 'sing', 'sin', 'resin', 'lam', 'lab', 'com', 'tom', 'det', 'him', 'mussel', 'our', 'rime', 'cud', 'cod', 'wood', 'pam',
        'cam', 'to', 'too', 'seen', 'sent', 'cent', 'peace', 'sealing', 'ate', 'way', 'wait', 'vain', 'vane', 'rain', 'slay', 'nay',
        'bait', 'veal', 'vale', 'there', 'heir', 'peer', 'nome', 'reck', 'anser', 'feind', 'fiend', 'deceit', 'hight', 'wield', 'lisen', 'calve', 'fold', 'yoke', 'nock', 'gest']);
    for (const w of [...SIL_WORDS, ...IE_WORDS]) REAL.add(w);

    // Wrong spellings real students write.
    function misspell(w) {
        const out = [];
        if (SIL[w]) {
            const { fam, i } = SIL[w];
            out.push(w.slice(0, i) + w.slice(i + 1));                       // leave the silent letter out
            if (['mb', 'mn', 'bt'].includes(fam) && i === w.length - 1) out.push(w.slice(0, i - 1) + w[i] + w[i - 1] + w.slice(i + 1)); // swap: colunm, thubm
            if (fam === 't') out.push(w.slice(0, i) + 's' + w.slice(i + 1)); // cassle, lissen
        }
        if (IE_OF[w]) {
            const t = team(w), j = w.indexOf(t);
            out.push(w.slice(0, j) + (t === 'ie' ? 'ei' : 'ie') + w.slice(j + 2)); // swap the team: cheif, recieve
            const k = IE_OF[w];
            if (k === 'ie' || k === 'cei') out.push(w.slice(0, j) + 'ee' + w.slice(j + 2));
        }
        return [...new Set(out.filter(x => x && x.length > 2 && x !== w && !REAL.has(x)))];
    }
    const CHOOSABLE = [...SIL_WORDS, ...IE_WORDS].filter(w => misspell(w).length >= 1);
    const whyOf = w => SIL[w] ? `The <b>${SIL[w].letter}</b> in <b>${w}</b> is silent (family: ${FAM[SIL[w].fam].where}). You don't hear it, but you must write it: ${showSilent(w)}.` : ieWhy(w);
    const hintOf = w => SIL[w] ? 'Is there a letter you write but do not say? Say the word in a "spelling voice" that sounds every letter.'
        : IE_OF[w] === 'odd' ? 'This word is an ie/ei rule-breaker. Picture how it looks in a book.' : 'i before e, except after c, or when it sounds like long a, as in neighbor and weigh.';

    // Sentences with target words in { }.
    const SENT = [
        'I {know} how to tie a {knot}.', 'Grandma will {knit} a hat for my {niece}.', 'The {thief} ran across the {field}.',
        'A {lamb} slept in the {field}.', 'Cut the cake into {eight} equal parts.', 'My {neighbor} has a new {calf}.',
        'I don\'t {believe} that {ghost} story.', 'We will {climb} the hill to the {castle}.', 'Please {listen} for the {whistle}.',
        'Did you {receive} my letter?', 'The {knight} held up his {shield}.', 'I hurt my {wrist} and my {thumb}.',
        'Use the {scissors} to cut a {piece} of tape.', 'The fire {chief} gave us a {brief} talk.', 'I {doubt} we will finish in an {hour}.',
        'A {gnat} landed on my {knee}.', 'Eight {reindeer} pulled the {sleigh}.', 'Mom will {weigh} the apples.',
        'Please {fasten} your seat belt and stay {calm}.', 'Our {guest} played a song on the {guitar}.', 'Can you {guess} the {answer}?',
        'Let\'s {build} a sand {castle}.', 'The dog likes to {gnaw} on a bone.', 'My best {friend} is very {honest}.',
        'A spider hung from the {ceiling}.', 'I folded my paper in {half}.', 'We can {talk} while we {walk}.', 'We drew a big {sign} with {chalk}.',
        'The leaves turn red in {autumn}.', 'A {wren} built a nest in our {wreath}.', 'Don\'t drop a {crumb} on the floor.',
        'Write the {answer} in the first {column}.', 'Our {neighbor} heard a {weird} noise.', 'The {fierce} lion let out a roar.',
        'We heard a loud {shriek} in the night.', 'The {plumber} fixed the sink in an {hour}.', 'My fingers felt {numb} in the snow.',
        'Turn the {knob} and open the door.', 'We measured the {height} of the giraffe.', 'Mr. Lee is a great {science} teacher.',
        'The {rhino} has a horn on its nose.', 'Please {knock} before you come in.', 'Keep the {receipt} in case the toy breaks.',
        'The {wrong} {key} is in the lock.', 'I {wrote} a poem that does not {rhyme}.', 'The {yolk} is the yellow part of an egg.',
        'Please {wrap} this {piece} of cake for later.', 'The bride wore a long white {veil}.', 'Use a {wrench} to fix the bike.',
        'We sailed to a tiny {island}.', 'I want to {achieve} my goal this year.',
    ];
    const isSlot = w => (SIL[w] || IE_OF[w]) && misspell(w).length > 0;
    const fillS = (s, fn) => s.replace(/\{(\w+)\}/g, (_, w) => fn(w));
    const SLOTS = [];
    SENT.forEach((s, si) => { [...s.matchAll(/\{(\w+)\}/g)].forEach((m, k) => { if (isSlot(m[1])) SLOTS.push([si, k, m[1]]); }); });

    // Sound-alike pairs made by silent letters and ie/ei.
    const HOMO = [
        ['The ___ rode a white horse.', 'knight', 'night'], ['The stars came out at ___.', 'night', 'knight'],
        ['I ___ the answer!', 'know', 'no'], ['There is ___ milk left.', 'no', 'know'],
        ['I ___ you would come.', 'knew', 'new'], ['I got ___ shoes for school.', 'new', 'knew'],
        ['Tie a ___ in the rope.', 'knot', 'not'], ['I am ___ tired yet.', 'not', 'knot'],
        ['Please ___ your name here.', 'write', 'right'], ['Turn ___ at the corner.', 'right', 'write'],
        ['___ out the wet towel.', 'Wring', 'Ring'], ['She wore a gold ___ on her finger.', 'ring', 'wring'],
        ['I ate the ___ pizza by myself!', 'whole', 'hole'], ['The rabbit hid in a ___.', 'hole', 'whole'],
        ['___ book do you want to read?', 'Which', 'Witch'], ['The ___ flew on a broom.', 'witch', 'which'],
        ['How much does your dog ___?', 'weigh', 'way'], ['Which ___ is the park?', 'way', 'weigh'],
        ['A spider has ___ legs.', 'eight', 'ate'], ['We ___ pizza for dinner.', 'ate', 'eight'],
        ['Pull the ___ to turn the horse.', 'rein', 'rain'], ['We stayed inside because of the ___.', 'rain', 'rein'],
        ['May I have a ___ of cake?', 'piece', 'peace'], ['The two countries made ___ after the war.', 'peace', 'piece'],
        ['The baker will ___ the dough.', 'knead', 'need'], ['I ___ a sharp pencil.', 'need', 'knead'],
        ['This is my favorite ___ in the movie.', 'scene', 'seen'], ['Have you ___ my cat?', 'seen', 'scene'],
        ['The rose had a sweet ___.', 'scent', 'cent'], ['A penny is worth one ___.', 'cent', 'scent'],
        ['___ you like some juice?', 'Would', 'Wood'], ['We put ___ in the fireplace.', 'wood', 'would'],
        ['I have ___ sisters.', 'two', 'to'], ['We walked ___ school.', 'to', 'two'],
        ['Our ___ stayed for dinner.', 'guest', 'guessed'], ['I ___ the right answer.', 'guessed', 'guest'],
        ['She ___ all the words to the song.', 'knows', 'nose'], ['My ___ is cold and red.', 'nose', 'knows'],
        ['The movie lasted one ___.', 'hour', 'our'], ['This is ___ classroom.', 'our', 'hour'],
        ['The queen\'s ___ lasted fifty years.', 'reign', 'rain', 'rein'], ['The rider tugged the left ___ to turn her horse.', 'rein', 'rain', 'reign'],
        ['Dark clouds mean ___ is coming.', 'rain', 'rein', 'reign'],
        ['Please ___ for me by the gate.', 'wait', 'weight'], ['The ___ of the backpack hurt my shoulders.', 'weight', 'wait'],
        ['The nurse found a ___ in my arm.', 'vein', 'vane'], ['The weather ___ on the barn pointed north.', 'vane', 'vein'],
        ['The choir sang a ___ at the wedding.', 'hymn', 'him'], ['I gave ___ a high five.', 'him', 'hymn'],
        ['Lifting weights makes your ___ stronger.', 'muscle', 'mussel'], ['A ___ is a shellfish with a black shell.', 'mussel', 'muscle'],
        ['Walk down the cereal ___ at the store.', 'aisle', 'I\'ll'], ['___ meet you at the library.', 'I\'ll', 'Aisle'],
        ['She ___ out her wet swimsuit.', 'wrung', 'rung'], ['I stood on the bottom ___ of the ladder.', 'rung', 'wrung'],
        ['Let\'s ___ the gifts in shiny paper.', 'wrap', 'rap'], ['We heard a sharp ___ on the door.', 'rap', 'wrap'],
        ['A ___ is a kind of antelope that lives in Africa.', 'gnu', 'new', 'knew'], ['I ___ the answer right away.', 'knew', 'new', 'gnu'],
        ['It is ___ late to go to the park now.', 'too', 'two', 'to'], ['The ___ of fresh bread filled the kitchen.', 'scent', 'cent', 'sent'],
        ['I ___ a letter to my pen pal.', 'sent', 'scent', 'cent'],
    ];

    // What does a word mean? (for sound-alike solutions)
    const MEAN = {
        knight: 'a soldier in armor', night: 'the dark time', know: 'to be sure of', no: 'the opposite of yes', knew: 'was sure of (past of know)',
        new: 'not old', gnu: 'an African antelope', knot: 'a tie in a rope', not: 'a word that makes a sentence negative', write: 'to put words on paper',
        right: 'correct, or the opposite of left', wring: 'to twist water out', ring: 'a band you wear on a finger', wrung: 'twisted water out (past of wring)',
        rung: 'one step of a ladder', whole: 'all of something', hole: 'an opening or a pit', which: 'asks about one out of a group', witch: 'a person in stories who does magic',
        weigh: 'to find how heavy', way: 'a road or a direction', weight: 'how heavy something is', wait: 'to stay until something happens',
        eight: 'the number 8', ate: 'had food (past of eat)', rein: 'a strap for steering a horse', rain: 'water falling from clouds',
        reign: 'the time a king or queen rules', piece: 'a part', peace: 'calm, with no fighting', knead: 'to press and fold dough', need: 'to have to have something',
        scene: 'a part of a play or movie', seen: 'looked at (past of see)', scent: 'a smell', cent: 'a penny', sent: 'mailed (past of send)',
        would: 'a helping word, as in “would you like…?”', wood: 'what trees are made of', two: 'the number 2', to: 'toward', too: 'also, or more than enough',
        guest: 'a visitor', guessed: 'gave an answer without being sure', knows: 'is sure of', nose: 'what you smell with', hour: 'sixty minutes',
        our: 'belonging to us', vein: 'a tube that carries blood', vane: 'a pointer that turns with the wind', hymn: 'a song of praise',
        him: 'that boy or man', muscle: 'body tissue that helps you move', mussel: 'a shellfish', aisle: 'a walkway between rows',
        "I'll": 'I will', wrap: 'to cover with paper', rap: 'a quick knock',
    };
    const IE_SOUND = ['long e (as in <i>tree</i>)', 'long a (as in <i>play</i>)', 'long i (as in <i>kite</i>)', 'short e (as in <i>bed</i>)'];
    const LONG_I_EI = ['height', 'feisty', 'kaleidoscope'];
    const SOUND_OF_IE = w => IE_OF[w] === 'eia' ? 1 : (LONG_I_EI.includes(w) || IE_LONG_I.includes(w)) ? 2 : w === 'friend' ? 3 : 0;
    // Words whose ie/ei sound is clear-cut (either/neither, their/heir, foreign, leisure, science… are left out).
    const IE_SOUND_WORDS = [...IE_WORDS.filter(w => IE_OF[w] !== 'odd' || ['weird', 'seize', 'protein', 'caffeine', 'species', 'friend', ...LONG_I_EI].includes(w)), ...IE_LONG_I];
    const soundWhy = w => IE_LONG_I.includes(w) ? `In short words like <b>pie</b>, <b>tie</b> and <b>cried</b>, the team ie says <b>long i</b>. (The "i before e" rhyme is only about the long e sound.)` : ieWhy(w);
    const WHY_CHOICES = ['i before e — the usual spelling of long e', 'e before i, because it comes after c', 'ei, because it sounds like long a (neighbor, weigh)', 'It is a rule-breaker — learn it by heart'];
    const WHY_IDX = { ie: 0, cei: 1, eia: 2, odd: 3 };
    // Why does a rule-breaker break the rule?
    const BREAK_CHOICES = ['It has ie right after c.', 'It has ei that says long e, with no c before it.', 'It has ei that says long i.', 'It has ei that says /air/ or a short sound.'];
    const BREAK_WHY = w => BREAK_CHOICES[['science', 'ancient', 'species', 'glacier', 'efficient'].includes(w) ? 0
        : ['weird', 'seize', 'protein', 'caffeine'].includes(w) ? 1 : ['height', 'feisty', 'kaleidoscope'].includes(w) ? 2 : 3];

    LA.register({
        course: 'spelling',
        id: 4,
        goals: [
            'Know the silent-letter teams: <b>kn, wr, gn</b> at the start and <b>mb, mn</b> at the end.',
            'Spot other silent letters: the t in <i>castle</i>, the h in <i>hour</i>, the l in <i>talk</i>, the u in <i>guess</i>.',
            'Use the rule <b>"i before e, except after c, or when it sounds like a"</b>.',
            'Learn the ie/ei rule-breakers: <i>weird, their, friend, height, either</i>.',
            'Choose the right sound-alike word: <i>knight/night, write/right, piece/peace</i>.',
        ],
        reminder: 'kn, wr, gn at the start (knife, write, gnat); mb, mn at the end (lamb, autumn). i before e (chief), except after c (receive), or when it says long a (neighbor, weigh).',
        tutorial: [
            {
                h: 'Letters you can\'t hear',
                html: `<p>Some words have a letter you write but do <b>not</b> say. We call it a <b>silent letter</b>.
                    Long ago people did say these letters — <i>knight</i> once sounded like "k-nicht"! The sound went away, but the spelling stayed.</p>
                    <div class="la-key">Silent letters come in <b>families</b>. Learn the family and you can spell many words at once.</div>
                    <div class="la-tip"><b>Spelling voice:</b> when you study, say the word the funny way, sounding every letter:
                    "<b>k</b>-nife", "lam-<b>b</b>", "cas-<b>t</b>le", "Wed-<b>nes</b>-day". Your normal voice is for talking; your spelling voice is for remembering.</div>`,
            },
            {
                h: 'Silent letters at the start: kn, wr, gn',
                html: `<div class="la-cols"><div><h4><b>k</b>n — the k is silent</h4><p>knee, knife, knock, knot, know, knit, knob, knuckle</p></div>
                    <div><h4><b>w</b>r — the w is silent</h4><p>write, wrong, wrist, wrap, wreck, wrinkle, wren</p></div>
                    <div><h4><b>g</b>n — the g is silent</h4><p>gnat, gnaw, gnome, gnu — and at the end: sign, design</p></div></div>
                    <div class="la-rule">If a word starts with an /n/ sound, it might be kn or gn. If it starts with /r/, it might be wr.</div>
                    <div class="la-tip"><b>Many wr words are about twisting:</b> wrap, wring, wrist, wrinkle, wriggle, wrench, wrestle. Picture
                    a twist when you see wr.</div>`,
            },
            {
                h: 'Silent letters at the end: mb and mn',
                html: `<div class="la-cols"><div><h4>m<b>b</b> — the b is silent</h4><p>lamb, climb, thumb, comb, crumb, numb, limb, plumber</p></div>
                    <div><h4>m<b>n</b> — the n is silent</h4><p>autumn, column, hymn</p></div>
                    <div><h4><b>b</b>t — the b is silent</h4><p>debt, doubt</p></div></div>
                    <div class="la-tip"><b>Word families help:</b> the silent letter often <b>speaks</b> in a related word.
                    sign → <i>si<b>g</b>nal</i> · autumn → <i>autum<b>n</b>al</i> · muscle → <i>mus<b>c</b>ular</i>.</div>
                    <div class="la-warn"><b>Common mistake:</b> writing the letters in the wrong order: <i>colunm</i> ✗ → <i>column</i> ✓,
                    <i>thubm</i> ✗ → <i>thumb</i> ✓. The silent letter comes <b>last</b>.</div>`,
            },
            {
                h: 'More silent letters',
                html: `<table><tr><th>Silent letter</th><th>Where</th><th>Examples</th></tr>
                    <tr><td>t</td><td>after s, in stle and sten</td><td>castle, whistle, listen, fasten</td></tr>
                    <tr><td>h</td><td>at the start, or after g, r, w</td><td>hour, honest, ghost, rhyme, rhino, white</td></tr>
                    <tr><td>l</td><td>before k, f, m, d</td><td>talk, walk, half, calf, salmon, could, would</td></tr>
                    <tr><td>u</td><td>after g — and in build, built, biscuit</td><td>guess, guest, guitar, guard, guide, build</td></tr>
                    <tr><td>w</td><td>a few words</td><td>answer, sword, two</td></tr>
                    <tr><td>p</td><td>a few words</td><td>cupboard, raspberry</td></tr>
                    <tr><td>c</td><td>after s</td><td>scissors, science, scene, muscle</td></tr>
                    <tr><td>s</td><td>island</td><td>"Is-land: an <b>is</b>land <b>is</b> land with water around it."</td></tr></table>
                    <div class="la-tip"><b>could, would, should:</b> "<b>O</b>h <b>U</b> <b>L</b>ucky <b>D</b>uck" spells the ould part.</div>
                    <div class="la-tip"><b>The u in guess:</b> without it, g before e or i would say /j/ (like <i>gem</i>). The u keeps the g hard.</div>`,
            },
            {
                h: 'ie or ei?',
                html: `<p>The letters i and e often team up. Which comes first? Learn this famous rhyme:</p>
                    <div class="la-rule">i before e, except after c, or when sounding like "a" as in neighbor and weigh.</div>
                    <table><tr><th>Part of the rhyme</th><th>Spelling</th><th>Examples</th></tr>
                    <tr><td>i before e (says long e)</td><td>ie</td><td>chief, field, piece, believe, niece, thief, shield</td></tr>
                    <tr><td>except after c</td><td>cei</td><td>receive, ceiling, receipt, deceive</td></tr>
                    <tr><td>or when it says long a</td><td>ei</td><td>eight, weigh, neighbor, sleigh, vein, reindeer, beige</td></tr></table>
                    <div class="la-tip"><b>Memory tricks:</b> "a <b>pie</b>ce of <b>pie</b>" · "a <b>thief</b> stole the <b>ch</b>ief's <b>sh</b>ield"
                    · "<b>c</b>eiling and re<b>c</b>eive — <b>c</b> wants e next".</div>
                    <div class="la-warn"><b>The rhyme is about the long e sound.</b> In short words like <i>pie, tie, lie</i> and in
                    <i>cried, tried</i>, the team ie says <b>long i</b> — that is a different job, and those words are spelled ie too.</div>`,
            },
            {
                h: 'ie/ei rule-breakers',
                html: `<p>The rhyme works for most words, but a few famous words break it. Learn them as a group:</p>
                    <div class="la-chips"><span>weird</span><span>seize</span><span>either</span><span>neither</span><span>protein</span><span>height</span><span>their</span><span>friend</span><span>science</span><span>ancient</span><span>species</span><span>foreign</span><span>leisure</span><span>caffeine</span></div>
                    <div class="la-tip"><b>A silly sentence:</b> "<b>Neither</b> <b>weird</b> <b>foreign</b> <b>friend</b> could <b>seize</b> <b>their</b> <b>protein</b> at that <b>height</b>."</div>
                    <ul><li>"<b>Weird</b> is weird" — it does not follow the rule.</li>
                    <li>"I'll be your fr<b>ie</b>nd to the <b>end</b>" — friend ends with end.</li>
                    <li><i>science</i> and <i>ancient</i>: ie after c, but you can hear the i and the e separately (sci-ence).</li></ul>`,
            },
            {
                h: 'Sound-alike words',
                html: `<p>Silent letters make many words sound the same as other words. Spell by <b>meaning</b>:</p>
                    <table><tr><th>With the silent letter</th><th>Without it</th></tr>
                    <tr><td><b>k</b>night — a soldier in armor</td><td>night — when it is dark</td></tr>
                    <tr><td><b>k</b>now — to be sure</td><td>no — the opposite of yes</td></tr>
                    <tr><td><b>w</b>rite — with a pencil</td><td>right — correct; not left</td></tr>
                    <tr><td><b>h</b>our — sixty minutes</td><td>our — belongs to us</td></tr>
                    <tr><td><b>w</b>hole — all of it</td><td>hole — a gap or a pit</td></tr>
                    <tr><td>p<b>ie</b>ce — a part</td><td>peace — calm, no fighting</td></tr></table>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li>Say the word in your <b>spelling voice</b>. Does it have a hidden letter? Think of its family (kn, wr, mb…).</li>
                    <li>Check a <b>related word</b>: sign → signal, muscle → muscular.</li>
                    <li>For ie/ei: is there a <b>c</b> right before it? Does it say <b>long a</b>? If neither, it is usually <b>ie</b>.</li>
                    <li>Is it one of the <b>rule-breakers</b>? (weird, their, friend, height…)</li>
                    <li>Is it a <b>sound-alike</b>? Check the meaning.</li></ol>
                    <div class="la-tip"><b>Study routine:</b> write each word and circle the silent letter or the ie/ei team in color. Then Look, Say (in your spelling voice), Cover, Write, Check.</div>`,
            },
        ],
        summary: [
            { topic: 'Start of a word', points: ['kn: knife · wr: write · gn: gnat'] },
            { topic: 'End of a word', points: ['mb: lamb, climb · mn: autumn, column', 'Related words help: sign → signal'] },
            { topic: 'Other silent letters', points: ['t: castle · h: hour · l: talk, half', 'u: guess · w: answer · c: scissors'] },
            { topic: 'ie / ei', points: ['ie for long e: chief, piece', 'cei after c: receive, ceiling', 'ei for long a: eight, neighbor', 'Breakers: weird, their, friend, height'] },
        ],
        examples: [
            { title: 'Find the silent letter', q: 'Which letter is silent in <b>thumb</b>?', steps: ['Say it: th-u-m. You hear th, u and m.', 'The b at the end makes no sound.', 'mb at the end: the b is silent.'], answer: '<b>b</b>' },
            { title: 'Add the silent letter', q: 'Write the word: <b>_rist</b> (the joint between your hand and your arm)', steps: ['The word starts with an /r/ sound.', 'Words about twisting often start with wr: wrap, wring, wrist.', 'So the word is <i>wrist</i>.'], answer: '<b>wrist</b>' },
            { title: 'ie or ei?', q: 'Fill in ie or ei: <b>rec _ _ ve</b> (to get something)', steps: ['The letters come right after c.', '"…except after c" → e before i.', 'The word is <i>receive</i>.'], answer: '<b>receive</b>' },
            { title: 'ie or ei?', q: 'Fill in ie or ei: <b>n _ _ ghbor</b>', steps: ['Say it: the vowel says long a (nay-bor).', '"…or when sounding like a" → ei.', 'The word is <i>neighbor</i>.'], answer: '<b>neighbor</b>' },
            { title: 'Rule-breaker', q: 'Which word breaks the ie/ei rule: <i>chief, field, weird, piece</i>?', steps: ['chief, field, piece: long e with no c → ie. They follow the rule.', 'weird says long e with no c, so the rule says ie — but it is spelled ei.', '"Weird is weird!"'], answer: '<b>weird</b>' },
            { title: 'Sound-alikes', q: '"The ___ rode a white horse." <b>knight</b> or <b>night</b>?', steps: ['Both words sound the same.', 'A <i>knight</i> is a soldier in armor; <i>night</i> is when it is dark.', 'Someone riding a horse is a knight.'], answer: '<b>knight</b>' },
            { title: 'Proofread', q: 'Find the misspelled word: "The <i>theif</i> ran across the <i>field</i>."', steps: ['field: long e, no c → ie. Correct.', 'theif: long e, no c → it should be ie too.', 'Correct spelling: <i>thief</i>.'], answer: '<b>theif → thief</b>' },
        ],
        practice: [
            {
                id: 'find-silent', name: 'Find the silent letter', level: 1,
                directions: 'Say the word. Write the letter that is silent. (Do not count a silent e at the end.)',
                gen(rng) {
                    const w = rng.pick(SIL_WORDS);
                    return {
                        q: `Which letter is silent in <b>${w}</b>?`,
                        ans: LA.text(SIL[w].letter),
                        hint: 'Say the word slowly and point to each letter as you say its sound. Which letter gets no sound?',
                        sol: whyOf(w), topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'ie-sound', name: 'What sound does ie/ei make?', level: 1,
                directions: 'Say the words out loud and listen to the ie or ei. Circle the letter of the answer.',
                gen(rng) {
                    if (rng.bool(0.45)) {
                        // Which word has the sound? One word with it, three without.
                        const k = rng.pick([0, 0, 1, 1, 2]);
                        const has = IE_SOUND_WORDS.filter(w => SOUND_OF_IE(w) === k);
                        const not = IE_SOUND_WORDS.filter(w => SOUND_OF_IE(w) !== k && SOUND_OF_IE(w) < 3 && !/ee/.test(w));   // no reindeer/eighteen: their ee says long e
                        const w = rng.pick(has);
                        const sound = IE_SOUND[k].replace(/ \(.*\)/, '');
                        return {
                            q: `In which word does <b>ie</b> or <b>ei</b> say <b>${IE_SOUND[k]}</b>?`,
                            ans: LA.mc(rng, w, rng.sample(not, 3), { inline: true }),
                            hint: 'Say each word slowly. Listen to the vowel sound where the ie or ei is.',
                            sol: IE_OF[w] === 'eia' ? ieWhy(w) : `In <b>${w}</b>, ${team(w)} says ${sound}. ${soundWhy(w)}`,
                            topic: 'w-' + w,
                        };
                    }
                    const w = rng.pick(IE_SOUND_WORDS);
                    const k = SOUND_OF_IE(w);
                    return {
                        q: `In <b>${w}</b>, what sound does <b>${team(w)}</b> make?`,
                        ans: LA.mc(null, IE_SOUND[k], IE_SOUND, { keepOrder: true, inline: true }),
                        hint: 'Say the word out loud. Does the vowel say e, a or i — or a short sound?',
                        sol: IE_OF[w] === 'eia' ? ieWhy(w) : `${team(w)} says ${IE_SOUND[k].replace(/ \(.*\)/, '')} in <b>${w}</b>. ${soundWhy(w)}`,
                        topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'add-silent', name: 'Add the silent letter', level: 2,
                directions: 'Read the clue. Add the missing silent letter. Write the whole word (or just the missing letter).',
                gen(rng) {
                    const w = rng.pick(SIL_CLUE);
                    const { i } = SIL[w];
                    return {
                        q: `<b>${w.slice(0, i)}_${w.slice(i + 1)}</b> — ${CLUE[w]}`,
                        ans: LA.text(w, [w, w[i]]),
                        hint: `Think of the silent-letter family: kn, wr, gn, mb, mn, st, gh/rh, al, gu…`,
                        sol: whyOf(w), topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'ie-ei-fill', name: 'ie or ei?', level: 2,
                directions: 'Read the clue. Fill in ie or ei. Write the whole word (or just the two missing letters).',
                gen(rng) {
                    const w = rng.pick(IE_CLUE);
                    const t = team(w), j = w.indexOf(t);
                    return {
                        q: `<b>${w.slice(0, j)} _ _ ${w.slice(j + 2)}</b> — ${CLUE[w]}`,
                        ans: LA.text(w, [w, t]),
                        hint: 'Is there a c just before the blanks? Does the word say long a? If not, try i before e — then check for rule-breakers.',
                        sol: ieWhy(w), topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'ie-ei-why', name: 'Which part of the rule?', level: 2,
                directions: 'Which part of the ie/ei rule explains the spelling? Circle the letter.',
                gen(rng) {
                    const k = rng.pick(['ie', 'ie', 'cei', 'eia', 'eia', 'odd']);
                    const w = rng.pick(IE[k]);
                    return {
                        q: `Why is <b>${w}</b> spelled with <b>${team(w)}</b>?`,
                        ans: LA.mc(null, WHY_CHOICES[WHY_IDX[k]], WHY_CHOICES, { keepOrder: true }),
                        hint: 'Is there a c before it? What vowel sound do you hear?',
                        sol: ieWhy(w), topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    const w = rng.pick(CHOOSABLE);
                    return { q: 'Which word is spelled correctly?', ans: LA.mc(rng, w, rng.sample(misspell(w), 2), { inline: true }), hint: hintOf(w), sol: whyOf(w), topic: 'w-' + w };
                },
            },
            {
                id: 'sentence', name: 'Complete the sentence', level: 2,
                directions: 'Circle the correct spelling to complete the sentence.',
                gen(rng) {
                    const [si, k, w] = rng.pick(SLOTS);
                    let i = 0;
                    const q = fillS(SENT[si], x => (i++ === k ? LA.blank : x));
                    return { q, ans: LA.mc(rng, w, rng.sample(misspell(w), 2), { inline: true }), hint: hintOf(w), sol: whyOf(w), topic: 'w-' + w };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const w = rng.pick(Object.keys(CLUE));
                    return { q: `🔊 Press <b>Listen</b> and spell the word you hear. (Clue: ${CLUE[w]}.)`, say: w, ans: LA.text(w), hint: hintOf(w), sol: whyOf(w) };
                },
            },
            {
                id: 'homophones', name: 'Sound-alike words', level: 3,
                directions: 'The words sound the same. Circle the one that fits the sentence.',
                gen(rng) {
                    const [s, right, ...wrong] = rng.pick(HOMO);
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'The words sound alike. Think about what each one means.',
                        sol: `<b>${right}</b> (${MEAN[right.toLowerCase()] || MEAN[right]}) fits here. ${wrong.map(x => `<i>${x}</i> (${MEAN[x.toLowerCase()] || MEAN[x]})`).join(' and ')} ${wrong.length > 1 ? 'sound' : 'sounds'} the same but ${wrong.length > 1 ? 'do' : 'does'} not fit.`,
                    };
                },
            },
            {
                id: 'rule-breakers', name: 'ie/ei rule-breakers', level: 3,
                directions: 'Some words break the rule "i before e, except after c, or when sounding like a." Circle the letter of the best answer.',
                gen(rng) {
                    const odd = rng.pick(IE.odd);
                    const r = rng.next();
                    if (r < 0.3 && !['friend', 'either', 'neither', 'leisure'].includes(odd)) {
                        // Why is it a rule-breaker?
                        const t = team(odd);
                        const right = BREAK_WHY(odd);
                        return {
                            q: `<b>${odd}</b> breaks the ie/ei rule. Why?`,
                            ans: LA.mc(null, right, BREAK_CHOICES, { keepOrder: true }),
                            hint: `Look at the letter before the ${t}, and say the word to hear what the ${t} says.`,
                            sol: `<b>${odd}</b> is a rule-breaker: ${ODD_WHY[odd]}`,
                            topic: 'w-' + odd,
                        };
                    }
                    if (r < 0.65 || odd === 'friend') {
                        const t = team(odd), j = odd.indexOf(t);
                        const bad = odd.slice(0, j) + (t === 'ie' ? 'ei' : 'ie') + odd.slice(j + 2);
                        return {
                            q: 'This word is a rule-breaker. Which spelling is correct?',
                            ans: LA.mc(rng, odd, [bad], { inline: true }),
                            hint: 'The rule would give one spelling, but this word breaks the rule. Picture it in a book.',
                            sol: `<b>${odd}</b> is a rule-breaker: ${ODD_WHY[odd]}`,
                            topic: 'w-' + odd,
                        };
                    }
                    const three = rng.sample([...IE.ie, ...IE.ie, ...IE.cei, ...IE.eia], 3);
                    return {
                        q: 'Which word breaks the ie/ei rule?',
                        ans: LA.mc(rng, odd, [...new Set(three)], { inline: true }),
                        hint: 'For each word: is there a c before the ie/ei? Does it say long a? Does the spelling match?',
                        sol: `<b>${odd}</b> is a rule-breaker: ${ODD_WHY[odd]} The other words follow the rule.`,
                        topic: 'w-' + odd,
                    };
                },
            },
            {
                id: 'word-sort', name: 'Sort the words', level: 3,
                directions: 'Sort the words. Write them in the order asked, separated by commas.',
                gen(rng) {
                    if (rng.bool()) {
                        const groups = rng.shuffle([['ie', 'ie (long e)'], ['cei', 'ei after c'], ['eia', 'ei (long a)']]);
                        const words = groups.map(([k]) => rng.pick(IE[k]));
                        return {
                            q: `Words: <i>${rng.shuffle(words).join(', ')}</i>. Write them in this order: ${groups.map(g => `<b>${g[1]}</b>`).join(', ')}.`,
                            ans: LA.seq(words), hint: 'Look for a c before the team, and listen for long a.',
                            sol: groups.map(([k, d], j) => `${d}: <b>${words[j]}</b>`).join(' · '),
                        };
                    }
                    const fams = rng.sample(['kn', 'wr', 'gn', 'mb', 't', 'l', 'u', 'h'], 3);
                    const words = fams.map(f => rng.pick(FAM[f].words));
                    const label = f => f.length === 2 ? f : `silent ${f}`;
                    return {
                        q: `Words: <i>${rng.shuffle(words).join(', ')}</i>. Write them in this order: ${fams.map(f => `<b>${label(f)}</b>`).join(', ')}.`,
                        ans: LA.seq(words), hint: 'Find the silent letter in each word, then match it to the order.',
                        sol: fams.map((f, j) => `${label(f)}: <b>${words[j]}</b>`).join(' · '),
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word in each sentence is misspelled. Write it correctly.',
                gen(rng) {
                    const [si, k, w] = rng.pick(SLOTS);
                    const bad = rng.pick(misspell(w));
                    let i = 0;
                    const q = fillS(SENT[si], x => (i++ === k ? bad : x));
                    return { q: `Find the misspelled word and write it correctly: "${q}"`, ans: LA.text(w), hint: 'Look for a missing silent letter or an ie/ei mix-up.', sol: `<b>${bad}</b> should be <b>${w}</b>. ${whyOf(w)}`, topic: 'w-' + w };
                },
            },
        ],
        assignment: [['find-silent', 6], ['ie-sound', 6], ['add-silent', 5], ['ie-ei-fill', 5], ['ie-ei-why', 4], ['choose', 4], ['sentence', 4],
            ['homophones', 4], ['rule-breakers', 3], ['word-sort', 3], ['proofread', 4]],
    });
})();
