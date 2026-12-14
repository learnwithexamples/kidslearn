/* Spelling · Step 9 · Suffixes: -ful, -less, -ness, -ly, -ment, -er, -est. */
(function () {
    'use strict';
    const b = LA.b;

    // ── Consonant suffixes: base words that really take each suffix (US spelling). ──
    const CS = {
        ful: ['care', 'hope', 'use', 'help', 'thank', 'cheer', 'power', 'color', 'pain', 'harm', 'rest', 'fear', 'truth', 'forget', 'skill',
            'peace', 'grace', 'waste', 'taste', 'play', 'joy', 'beauty', 'plenty', 'pity', 'fancy', 'duty', 'wonder', 'hand', 'spoon', 'mouth',
            'cup', 'event', 'success', 'delight', 'respect', 'faith', 'boast', 'mercy', 'shame', 'awe'],
        less: ['care', 'home', 'use', 'fear', 'help', 'hope', 'harm', 'end', 'spot', 'point', 'rest', 'sleep', 'speech', 'tire', 'price', 'time',
            'noise', 'clue', 'penny', 'mercy', 'motion', 'power', 'wire', 'cord', 'color', 'name', 'life', 'thank', 'pain', 'taste', 'shame', 'joy',
            'worth', 'count', 'age', 'hair', 'sense', 'breath', 'weight', 'flaw'],
        ness: ['kind', 'dark', 'sad', 'soft', 'ill', 'fit', 'good', 'weak', 'sick', 'fair', 'cold', 'loud', 'thick', 'bright', 'sweet', 'fresh',
            'still', 'sudden', 'open', 'thin', 'mean', 'even', 'happy', 'lazy', 'empty', 'lonely', 'silly', 'tidy', 'heavy', 'ugly', 'cozy',
            'polite', 'aware', 'rude', 'close', 'late', 'shy', 'dry', 'great', 'quiet', 'calm', 'neat', 'wet', 'sharp'],
        ly: ['slow', 'quick', 'sad', 'bad', 'loud', 'soft', 'quiet', 'kind', 'safe', 'love', 'nice', 'brave', 'wise', 'close', 'rare', 'complete',
            'sincere', 'extreme', 'real', 'final', 'usual', 'careful', 'hopeful', 'cheerful', 'happy', 'easy', 'angry', 'busy', 'lucky', 'noisy',
            'lazy', 'heavy', 'ready', 'gentle', 'simple', 'terrible', 'possible', 'comfortable', 'horrible', 'true', 'whole', 'day', 'shy', 'sly',
            'glad', 'proud', 'sudden', 'brief', 'cool', 'cruel', 'equal', 'natural', 'wonderful', 'thankful',
            'humble', 'noble', 'idle', 'probable', 'sensible', 'visible', 'suitable', 'double', 'incredible', 'reasonable', 'responsible',
            'due', 'full', 'basic', 'fantastic', 'automatic', 'dramatic'],
        ment: ['move', 'excite', 'agree', 'pay', 'enjoy', 'employ', 'amaze', 'amuse', 'state', 'place', 'measure', 'improve', 'achieve', 'encourage',
            'settle', 'retire', 'announce', 'ship', 'equip', 'treat', 'punish', 'develop', 'entertain', 'appoint', 'astonish', 'merry', 'argue',
            'govern', 'manage', 'replace', 'arrange', 'require', 'engage', 'advertise'],
    };
    // Words that break the pattern.
    const EXC = {
        'true+ly': 'truly', 'argue+ment': 'argument', 'awe+ful': 'awful', 'whole+ly': 'wholly', 'day+ly': 'daily',
        'gentle+ly': 'gently', 'simple+ly': 'simply', 'terrible+ly': 'terribly', 'possible+ly': 'possibly', 'comfortable+ly': 'comfortably', 'horrible+ly': 'horribly',
        'shy+ness': 'shyness', 'shy+ly': 'shyly', 'dry+ness': 'dryness', 'sly+ly': 'slyly',
        'humble+ly': 'humbly', 'noble+ly': 'nobly', 'idle+ly': 'idly', 'probable+ly': 'probably', 'sensible+ly': 'sensibly', 'visible+ly': 'visibly',
        'suitable+ly': 'suitably', 'double+ly': 'doubly', 'incredible+ly': 'incredibly', 'reasonable+ly': 'reasonably', 'responsible+ly': 'responsibly',
        'due+ly': 'duly', 'full+ly': 'fully', 'basic+ly': 'basically', 'fantastic+ly': 'fantastically', 'automatic+ly': 'automatically', 'dramatic+ly': 'dramatically',
    };
    const EXC_WHY = {
        truly: '<i>true</i> drops its e before -ly: <b>truly</b>. It is one of the few words that break the keep-the-e rule.',
        argument: '<i>argue</i> drops its e before -ment: <b>argument</b>. A famous exception!',
        awful: '<i>awe</i> drops its e before -ful: <b>awful</b>.',
        wholly: '<i>whole</i> drops its e before -ly: <b>wholly</b>.',
        daily: '<i>day</i> ends in a vowel + y but still changes y to i: <b>daily</b>. Learn this one by heart.',
        shyness: 'Short one-syllable words like <i>shy</i> keep their y: <b>shyness</b>.', shyly: 'Short one-syllable words like <i>shy</i> keep their y: <b>shyly</b>.',
        dryness: 'Short one-syllable words like <i>dry</i> keep their y: <b>dryness</b>.', slyly: 'Short one-syllable words like <i>sly</i> keep their y: <b>slyly</b>.',
        duly: '<i>due</i> drops its e before -ly: <b>duly</b>, just like <i>true → truly</i>.',
        fully: '<i>full</i> drops one l before -ly: <b>fully</b>. (Three l’s in a row never happen in English.)',
        basically: 'Words that end in -ic add <b>-ally</b>, not just -ly: <b>basically</b> (never "basicly").',
        fantastically: 'Words that end in -ic add <b>-ally</b>, not just -ly: <b>fantastically</b>.',
        automatically: 'Words that end in -ic add <b>-ally</b>, not just -ly: <b>automatically</b>.',
        dramatically: 'Words that end in -ic add <b>-ally</b>, not just -ly: <b>dramatically</b>.',
    };
    const leWhy = (base, w) => `<i>${base}</i> ends in -le. For -ly, drop the le and add ly (you can't say "${base}ly"): <b>${w}</b>.`;

    const isCy = w => /[^aeiou]y$/.test(w);
    const isVy = w => /[aeiou]y$/.test(w);
    /** Category of a consonant-suffix word: exc, y, vy, e, add. */
    const catC = (base, suf) => EXC[`${base}+${suf}`] ? 'exc' : isCy(base) ? 'y' : isVy(base) ? 'vy' : /e$/.test(base) ? 'e' : 'add';
    const addC = (base, suf) => {
        const c = catC(base, suf);
        return c === 'exc' ? EXC[`${base}+${suf}`] : c === 'y' ? base.slice(0, -1) + 'i' + suf : base + suf;
    };
    const ITEMS = [];
    for (const suf in CS) for (const base of CS[suf]) ITEMS.push([base, suf]);
    const REG = ITEMS.filter(([base, suf]) => catC(base, suf) !== 'exc');
    const EXCS = ITEMS.filter(([base, suf]) => catC(base, suf) === 'exc');

    function whyC(base, suf) {
        const w = addC(base, suf), c = catC(base, suf);
        if (c === 'exc') return /le$/.test(base) ? leWhy(base, w) : EXC_WHY[w];
        if (c === 'y') return `<i>${base}</i> ends in a consonant + y, so change y to i before adding -${suf}: <b>${w}</b>.`;
        if (c === 'vy') return `<i>${base}</i> ends in a vowel + y (${base.slice(-2)}), so keep the y and just add -${suf}: <b>${w}</b>.`;
        if (c === 'e') return `-${suf} starts with a consonant, so <b>keep</b> the silent e of <i>${base}</i>: <b>${w}</b>.`;
        const extra = suf === 'ful' ? ' Remember: -ful has only one l.'
            : suf === 'ly' && /l$/.test(base) ? ` <i>${base}</i> ends in l and -ly starts with l, so you get two l's.`
                : suf === 'ness' && /n$/.test(base) ? ` <i>${base}</i> ends in n and -ness starts with n, so you get two n's.`
                    : /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(base) ? ' No doubling: the suffix starts with a consonant.' : '';
        return `Just add -${suf} to <i>${base}</i>: <b>${w}</b>.${extra}`;
    }
    const hintC = (base, suf) => {
        const c = catC(base, suf);
        if (c === 'exc') return /le$/.test(base) ? `Say the word. Can you hear "${base}-ly"? ` : 'This word is a rule-breaker. Have you seen it written before?';
        if (c === 'y' || c === 'vy') return `What letter comes just before the y in <i>${base}</i>?`;
        if (c === 'e') return `-${suf} starts with a consonant. What happens to a silent e before a consonant suffix?`;
        return suf === 'ful' ? 'How many l’s does the suffix -ful have?' : 'Does the base word need any change at all? Keep every letter.';
    };
    /** Typical misspellings. */
    function mistakesC(base, suf) {
        const w = addC(base, suf), c = catC(base, suf);
        const out = [];
        const special = { truly: ['truely'], argument: ['arguement'], awful: ['aweful', 'awfull'], wholly: ['wholely', 'wholy'], daily: ['dayly', 'daly'],
            gently: ['gentlely', 'gentley'], simply: ['simplely', 'simpley'], terribly: ['terriblely', 'terribley'], possibly: ['possiblely', 'possibley'],
            comfortably: ['comfortablely', 'comfortabley'], horribly: ['horriblely', 'horribley'], shyness: ['shiness'], shyly: ['shily'], dryness: ['driness'], slyly: ['slily'],
            equipment: ['equiptment'], development: ['developement'], shipment: ['shippment'], government: ['goverment'],
            duly: ['duely', 'duley'], fully: ['fullly', 'fuly'], basically: ['basicly', 'basicaly'], fantastically: ['fantasticly', 'fantasticaly'],
            automatically: ['automaticly', 'automaticaly'], dramatically: ['dramaticly', 'dramaticaly'] };
        if (special[w]) out.push(...special[w]);
        else if (c === 'exc' && /le$/.test(base)) out.push(base + suf, base.slice(0, -1) + 'e' + suf);   // humblely, humbley
        else if (c === 'e') out.push(base.slice(0, -1) + suf);
        else if (c === 'y') out.push(base + suf, suf === 'ful' ? base.slice(0, -1) + 'iful' + 'l' : base.slice(0, -1) + 'y' + suf);
        else if (c === 'vy') out.push(base.slice(0, -1) + 'i' + suf);
        else if (suf === 'ful') out.push(base + 'full');
        else if (suf === 'ly' && /l$/.test(base)) out.push(base + 'y');
        else if (suf === 'ness' && /n$/.test(base)) out.push(base + 'ess');
        else if (suf === 'ness') out.push(base + 'nes');
        else if (suf === 'less') out.push(base + 'les');
        else if (suf === 'ly') out.push(base + 'ley');
        if (suf === 'ful' && c !== 'exc' && !special[w]) out.push(w + 'l');
        if (suf === 'ly' && /ful$/.test(base)) out.push(base + 'y');
        // carless (without a car), carful (a car full) and cooly are listed in dictionaries: never offer them as "wrong".
        return [...new Set(out.filter(x => x && x !== w && !['carless', 'carful', 'cooly'].includes(x)))];
    }

    // ── Vowel suffixes -er / -est (comparing). ──
    const ER = {
        add: ['tall', 'fast', 'small', 'cold', 'old', 'loud', 'quick', 'short', 'long', 'young', 'high', 'dark', 'kind', 'soft', 'smart', 'bright',
            'clean', 'cool', 'deep', 'fresh', 'great', 'neat', 'warm', 'weak', 'strong', 'sweet', 'slow', 'low', 'new', 'few', 'rich', 'thick', 'calm', 'proud', 'light', 'gray'],
        e: ['nice', 'large', 'safe', 'brave', 'wide', 'cute', 'close', 'wise', 'pale', 'rude', 'fine', 'late', 'ripe', 'tame', 'simple', 'gentle', 'pure', 'strange', 'loose'],
        dbl: ['big', 'hot', 'sad', 'wet', 'thin', 'fit', 'flat', 'dim', 'red', 'glad', 'slim', 'mad'],
        y: ['happy', 'easy', 'busy', 'funny', 'silly', 'angry', 'lucky', 'heavy', 'early', 'pretty', 'noisy', 'tiny', 'dirty', 'sunny', 'windy', 'lazy',
            'messy', 'tidy', 'sleepy', 'hungry', 'scary', 'cozy', 'spicy', 'juicy', 'chilly', 'curly', 'fluffy'],
    };
    const er = (w, c, suf) => c === 'e' ? w + suf.slice(1) : c === 'dbl' ? w + w.slice(-1) + suf : c === 'y' ? w.slice(0, -1) + 'i' + suf : w + suf;
    const ER_WHY = {
        add: (w, suf) => `<i>${w}</i> needs no change${/[wxy]$/.test(w) ? ` (we never double w, x or y)` : ''}: just add -${suf} → <b>${er(w, 'add', suf)}</b>.`,
        e: (w, suf) => `-${suf} starts with a vowel, so drop the silent e of <i>${w}</i> (or just add -${suf.slice(1)}): <b>${er(w, 'e', suf)}</b>.`,
        dbl: (w, suf) => `<i>${w}</i> is 1-1-1 (one syllable, one short vowel, one final consonant) and -${suf} starts with a vowel, so double the ${w.slice(-1)}: <b>${er(w, 'dbl', suf)}</b>.`,
        y: (w, suf) => `<i>${w}</i> ends in a consonant + y, so change y to i: <b>${er(w, 'y', suf)}</b>.`,
    };
    const ER_HINT = { add: 'Silent e? Consonant + y? 1-1-1? If none, nothing changes.', e: 'Does it end in a silent e? The suffix starts with a vowel…', dbl: 'Count: one syllable, one short vowel, one final consonant?', y: 'Look at the letter before the y.' };

    const RULES = ['Just add the suffix', 'Change y to i, then add', 'Drop the silent e, then add', 'Double the last consonant, then add'];

    // Sentences with one suffixed word {base+suf}.
    const SENT = [
        'Be {care+ful} when you carry the hot soup.', 'Thank you for being so {help+ful} today!', 'The {dark+ness} made the cave feel spooky.',
        'The puppy wagged its tail {happy+ly}.', 'We watched the {move+ment} of the clouds across the sky.', 'Grandma’s {kind+ness} made everyone smile.',
        'The tiny kitten looked {help+less} in the rain.', 'The baby slept {peace+ful+ly}.', 'The {pay+ment} for the bike was ten dollars a week.',
        'I was {hope+ful} that the rain would stop.', 'It is {use+less} to argue with a cat.', 'The {excite+ment} grew as the race began.',
        'The rainbow was {beauty+ful}.', 'She answered every question {easy+ly}.', 'Our {enjoy+ment} of the show was clear from our cheering.',
        'He felt a {sad+ness} when his friend moved away.', 'The wizard’s cape was {color+ful}.', 'The squirrel ran {quick+ly} up the tree.',
        'Leo was {fear+less} on the high diving board.', 'The {happy+ness} in the room was easy to see.', 'The two teams came to an {agree+ment}.',
        'The bees buzzed {busy+ly} around the flowers.', 'Please walk {safe+ly} across the street.', 'The {lazy+ness} of the sleepy cat made us laugh.',
        'We were {thank+ful} for the warm blankets.', 'The ruby necklace was {price+less}.', 'The teacher spoke {gentle+ly} to the new student.',
        'I {true+ly} believe you can do it.', 'They had an {argue+ment} about whose turn it was.', 'It was {awe+ful} to lose my favorite hat.',
        'The {empty+ness} of the old house felt strange.', 'The {amaze+ment} on her face was priceless.', 'Strawberries are {plenty+ful} in June.',
        'The lion yawned {lazy+ly} in the sun.', 'I {final+ly} finished my book!', 'Mom {usual+ly} drives us to school.',
        'The puppy was {play+ful} and full of energy.', 'The {sudden+ness} of the storm surprised everyone.', 'We need {equip+ment} for the camping trip.',
        'The dog barked {angry+ly} at the mail truck.', 'Our team played {wonder+ful+ly} today.', 'The {still+ness} of the lake was calm and quiet.',
        'Ava was {shame+less} about her love of pickles.', 'The {improve+ment} in his handwriting was huge.', 'The kite flew {grace+ful+ly} over the beach.',
        'The movie was {simple+ly} amazing.', 'Our dog is very {faith+ful}.', 'We {real+ly} enjoyed the museum.',
        'The cat crept {silent+ly} toward the toy mouse.', 'The {shy+ness} of the new puppy faded after a day.', 'I {careful+ly} poured the juice.',
        'The {cold+ness} of the snow made my fingers tingle.', 'The vet gave our dog a {treat+ment} for its sore paw.', 'The tired hiker walked {slow+ly} up the hill.',
        'The {loud+ness} of the thunder woke the baby.', 'Grandpa gave a {cheer+ful} wave from the porch.', 'The old map was {use+less} because the roads had changed.',
        'The scientist {proud+ly} showed us her robot.', 'The {silly+ness} of the clown made everyone laugh.', 'The fox moved {sly+ly} through the tall grass.',
        'The {measure+ment} showed that the table was four feet long.', 'Mia felt {hope+less} when her kite got stuck in the tree.', 'The {bright+ness} of the sun made us squint.',
        'The firefighter {brave+ly} climbed the tall ladder.', 'Our teacher’s {encourage+ment} helped me finish the race.', 'The baby giggled {happy+ly} in the bath.',
        'Please put the dishes away {neat+ly}.', 'The {settle+ment} by the river grew into a town.', 'The robot vacuum turns on {automatic+ly} every morning.',
        'The {quiet+ness} of the library helped me think.', 'You can {probable+ly} finish the puzzle before dinner.', 'The {amuse+ment} park opens in May.',
    ];
    const parse = tok => tok.split('+');
    const build = tok => { const [base, ...sufs] = parse(tok); let w = base; for (const s of sufs) w = addC(w, s); return w; };

    // Two suffixes in a row.
    const TWO = [['care', 'ful', 'ly'], ['hope', 'ful', 'ly'], ['help', 'less', 'ness'], ['hope', 'less', 'ness'], ['care', 'less', 'ly'], ['use', 'ful', 'ness'],
        ['cheer', 'ful', 'ly'], ['peace', 'ful', 'ly'], ['beauty', 'ful', 'ly'], ['mercy', 'less', 'ly'], ['joy', 'ful', 'ly'], ['play', 'ful', 'ness'],
        ['thought', 'ful', 'ness'], ['fear', 'less', 'ly'], ['end', 'less', 'ly'], ['rest', 'less', 'ness'], ['power', 'ful', 'ly'], ['thank', 'ful', 'ly'],
        ['grace', 'ful', 'ly'], ['color', 'ful', 'ly'], ['pity', 'ful', 'ly'], ['plenty', 'ful', 'ly'], ['care', 'less', 'ness'], ['use', 'less', 'ness'],
        ['faith', 'ful', 'ness'], ['truth', 'ful', 'ly'], ['help', 'ful', 'ly'], ['friend', 'ly', 'ness'], ['love', 'ly', 'ness'], ['lone', 'ly', 'ness'],
        ['harm', 'less', 'ly'], ['fear', 'ful', 'ness'], ['wonder', 'ful', 'ly'], ['speech', 'less', 'ness'], ['spot', 'less', 'ly'], ['help', 'less', 'ly']];
    const buildTwo = ([base, s1, s2]) => addC(addC(base, s1), s2);

    // ── Suffixes change a word's job (part of speech). ──
    const JOB = { noun: 'a noun (names a thing or an idea)', adj: 'an adjective (describes a noun)', adv: 'an adverb (tells how)' };
    const JOB_CHOICES = [JOB.noun, JOB.adj, JOB.adv];
    // -ful words that name an amount (a cupful) are nouns; -ly words that are adjectives, or both, are left out of word-only items.
    const FUL_NOUNS = ['cup', 'spoon', 'hand', 'mouth'];
    const LY_SKIP = ['day', 'kind', 'love', 'close'];
    const jobOf = suf => (suf === 'ness' || suf === 'ment' ? 'noun' : suf === 'ly' ? 'adv' : 'adj');
    const JOB_ITEMS = ITEMS.filter(([base, suf]) => !(suf === 'ful' && FUL_NOUNS.includes(base)) && !(suf === 'ly' && LY_SKIP.includes(base)) && !(suf === 'ment' && base === 'merry'));
    const jobWhy = (base, suf) => {
        const w = addC(base, suf);
        return suf === 'ness' ? `-ness turns a describing word into a <b>noun</b>: <i>${w}</i> names a quality (“the ${w} of …”).`
            : suf === 'ment' ? `-ment turns an action into a <b>noun</b>: <i>${w}</i> names the act or its result (“a ${w}”).`
                : suf === 'ly' ? `-ly added to a describing word makes an <b>adverb</b>: <i>${w}</i> tells how something is done.`
                    : `-${suf} makes an <b>adjective</b>: <i>${w}</i> describes a noun (“a ${w} …”).`;
    };
    // -ly words in context: [sentence with {word}, base, adj|adv, the word it describes or the verb it tells about]
    const LY_SENT = [
        ['The {friendly} dog licked my hand.', 'friend', 'adj', 'dog'], ['Our {lovely} garden is full of roses.', 'love', 'adj', 'garden'],
        ['The {lonely} puppy waited by the door.', 'lone', 'adj', 'puppy'], ['It was a {lively} party with lots of dancing.', 'live', 'adj', 'party'],
        ['Losing the ball was a {costly} mistake.', 'cost', 'adj', 'mistake'], ['The {cowardly} lion hid behind a tree.', 'coward', 'adj', 'lion'],
        ['Please form an {orderly} line at the door.', 'order', 'adj', 'line'], ['Our {neighborly} friends brought us soup.', 'neighbor', 'adj', 'friends'],
        ['The {ugly} duckling grew into a swan.', 'ug', 'adj', 'duckling'], ['Grandma gave me a {motherly} hug.', 'mother', 'adj', 'hug'],
        ['We read the {daily} news at breakfast.', 'day', 'adj', 'news'], ['The {weekly} spelling test is on Friday.', 'week', 'adj', 'test'],
        ['The {timely} rain saved the corn.', 'time', 'adj', 'rain'], ['Ana is the most {likely} winner of the race.', 'like', 'adj', 'winner'],
        ['The {elderly} man fed the ducks.', 'elder', 'adj', 'man'], ['My {brotherly} advice is to start your project early.', 'brother', 'adj', 'advice'],
        ['The {kindly} librarian found the book for me.', 'kind', 'adj', 'librarian'], ['The {yearly} fair comes to town in June.', 'year', 'adj', 'fair'],
        ['The turtle crawled {slowly} across the road.', 'slow', 'adv', 'crawled'], ['The baby smiled {happily} at the puppy.', 'happy', 'adv', 'smiled'],
        ['Please speak {quietly} in the library.', 'quiet', 'adv', 'speak'], ['Mo {carefully} carried the eggs.', 'careful', 'adv', 'carried'],
        ['The firefighter {bravely} climbed the ladder.', 'brave', 'adv', 'climbed'], ['The bell rang {loudly} at noon.', 'loud', 'adv', 'rang'],
        ['We crossed the street {safely}.', 'safe', 'adv', 'crossed'], ['The wind blew {gently} through the trees.', 'gentle', 'adv', 'blew'],
        ['We {finally} reached the top of the hill.', 'final', 'adv', 'reached'], ['Leo {quickly} ate his lunch.', 'quick', 'adv', 'ate'],
        ['The cat stretched {lazily} in the sun.', 'lazy', 'adv', 'stretched'], ['The baby slept {peacefully} all night.', 'peaceful', 'adv', 'slept'],
        ['Dad {proudly} hung my drawing on the wall.', 'proud', 'adv', 'hung'], ['The bees worked {busily} all morning.', 'busy', 'adv', 'worked'],
        ['The kite rose {easily} into the sky.', 'easy', 'adv', 'rose'], ['The stars shone {brightly} over the lake.', 'bright', 'adv', 'shone'],
        ['She answered every question {correctly}.', 'correct', 'adv', 'answered'], ['The fox crept {silently} through the grass.', 'silent', 'adv', 'crept'],
        ['He waved {cheerfully} from the bus.', 'cheerful', 'adv', 'waved'], ['The puppy {suddenly} jumped into the pool.', 'sudden', 'adv', 'jumped'],
    ];
    for (const [sent] of LY_SENT) if (!/\{\w+ly\}/.test(sent)) throw new Error('lesson-09: bad -ly sentence ' + sent);

    LA.register({
        course: 'spelling',
        id: 9,
        goals: [
            'Add <b>-ful, -less, -ness, -ly</b> and <b>-ment</b> and <b>keep the silent e</b> (hopeful, safely, movement).',
            'Change <b>y to i</b> after a consonant (happiness, beautiful) and keep it after a vowel (enjoyment, playful).',
            'Remember that <b>-ful has only one l</b>, and that real + ly = really, sudden + ness = suddenness.',
            'Add <b>-er</b> and <b>-est</b> with the vowel-suffix rules (nicer, bigger, happiest), and learn the rule-breakers (truly, argument, gently).',
        ],
        reminder: 'Suffix starts with a consonant (-ful, -less, -ness, -ly, -ment): keep the e (hopeful). Consonant + y → i (happiness). -ful has one l. Suffix starts with a vowel (-er, -est): drop the e (nicer), double 1-1-1 (bigger), y → i (happier).',
        tutorial: [
            {
                h: 'What is a suffix?',
                html: `<p>A <b>suffix</b> is a word part added to the <b>end</b> of a base word. It changes the meaning or the job of the word.</p>
                    <table><tr><th>Suffix</th><th>Means</th><th>Examples</th></tr>
                    <tr><td>-ful</td><td>full of</td><td>hopeful, careful, joyful</td></tr>
                    <tr><td>-less</td><td>without</td><td>hopeless, careless, fearless</td></tr>
                    <tr><td>-ness</td><td>the state of being</td><td>kindness, darkness, happiness</td></tr>
                    <tr><td>-ly</td><td>in a ___ way</td><td>slowly, safely, happily</td></tr>
                    <tr><td>-ment</td><td>the act or result of</td><td>movement, payment, enjoyment</td></tr>
                    <tr><td>-er / -est</td><td>more / most</td><td>taller, tallest; nicer, nicest</td></tr></table>
                    <div class="la-key">The big question is: <b>does the suffix start with a consonant or a vowel?</b> The answer tells you which
                    rules to use.</div>`,
            },
            {
                h: 'Consonant suffixes: keep the e',
                html: `<p>-ful, -less, -ness, -ly and -ment all start with a <b>consonant</b>. Before them, a silent e <b>stays</b>.</p>
                    <div class="la-chips"><span>hope → hopeful</span><span>care → careless</span><span>safe → safely</span><span>move → movement</span><span>polite → politeness</span><span>excite → excitement</span><span>love → lovely</span></div>
                    <div class="la-tip"><b>Why?</b> The e protects the long vowel sound. <i>hopful</i> would look like it rhymes with "hop."
                    Compare: <i>hope + ing = hoping</i> (vowel suffix: drop the e) but <i>hope + ful = hopeful</i> (consonant suffix: keep it).</div>
                    <div class="la-warn"><b>Rule-breakers:</b> <i>true → truly, due → duly, argue → argument, awe → awful, whole → wholly</i>. These drop the e.
                    Learn them by heart.</div>`,
            },
            {
                h: 'Words that end in y',
                html: `<p>Look at the letter <b>before</b> the y — just like with plurals and -ed.</p>
                    <div class="la-cols"><div><h4>Consonant + y → change y to i</h4><p>happy → happ<b>i</b>ness, happ<b>i</b>ly<br>beauty → beaut<b>i</b>ful<br>
                    easy → eas<b>i</b>ly<br>merry → merr<b>i</b>ment<br>penny → penn<b>i</b>less</p></div>
                    <div><h4>Vowel + y → keep the y</h4><p>joy → joyful<br>play → playful<br>enjoy → enjoyment<br>pay → payment<br>employ → employment</p></div></div>
                    <div class="la-warn"><b>Watch out:</b> <i>day → daily</i> changes even though a vowel comes before the y. And short one-syllable words often
                    <b>keep</b> the y: <i>shy → shyness, shyly; dry → dryness; sly → slyly</i>.</div>`,
            },
            {
                h: '-ful has only one l',
                html: `<p>The word <i>full</i> has two l's, but the suffix <b>-ful</b> has only <b>one</b>.</p>
                    <div class="la-rule">care + ful = careful (not carefull) &nbsp;|&nbsp; hope + ful = hopeful &nbsp;|&nbsp; spoon + ful = spoonful</div>
                    <div class="la-tip"><b>Memory trick:</b> "When <i>full</i> joins a word, it is so full it loses an l." Then, when you add -ly, you
                    get two l's again: <i>careful + ly = carefully</i>, <i>hopeful + ly = hopefully</i>.</div>
                    <p>Two letters meeting at the join both stay: <i>real + ly = really</i>, <i>final + ly = finally</i>, <i>sudden + ness = suddenness</i>,
                    <i>thin + ness = thinness</i>, <i>still + ness = stillness</i>.</p>
                    <div class="la-warn"><b>Common mistakes:</b> <i>finaly, realy, usualy</i> → <b>finally, really, usually</b>. The base word keeps its l,
                    and -ly brings its own.</div>`,
            },
            {
                h: '-ly after -le, and other -ly tips',
                html: `<p>When a word ends in a consonant + <b>le</b>, drop the <b>le</b> and add <b>ly</b>. Say them — you never hear "simple-ly."</p>
                    <div class="la-chips"><span>gentle → gently</span><span>simple → simply</span><span>terrible → terribly</span><span>possible → possibly</span><span>comfortable → comfortably</span></div>
                    <p>Most other words just add -ly with no change: <i>slow → slowly, sad → sadly, glad → gladly, brief → briefly</i>.
                    No doubling before a consonant suffix: <i>sad → sadness, sadly</i>; <i>ship → shipment</i>; <i>equip → equipment</i>.</p>
                    <div class="la-cols"><div><h4>-ic words add -ally</h4><p>basic → basic<b>ally</b><br>fantastic → fantastic<b>ally</b><br>automatic → automatic<b>ally</b><br>Never "basicly."</p></div>
                    <div><h4>Two more rule-breakers</h4><p>full → <b>fully</b> (one l drops: never three l’s)<br>due → <b>duly</b> (drops the e, like true → truly)</p></div></div>`,
            },
            {
                h: 'Vowel suffixes -er and -est: the -ed/-ing rules again',
                html: `<p><b>-er</b> (more) and <b>-est</b> (most) start with a <b>vowel</b>, so they follow the same rules you learned for -ed and -ing:</p>
                    <table><tr><th>Rule</th><th>Base</th><th>-er</th><th>-est</th></tr>
                    <tr><td>Just add</td><td>tall</td><td>taller</td><td>tallest</td></tr>
                    <tr><td>Drop the silent e</td><td>nice</td><td>nicer</td><td>nicest</td></tr>
                    <tr><td>Double 1-1-1</td><td>big</td><td>bigger</td><td>biggest</td></tr>
                    <tr><td>Consonant + y → i</td><td>happy</td><td>happier</td><td>happiest</td></tr></table>
                    <div class="la-key">Same base word, different suffix, different rule: <i>sad → sadder</i> (vowel suffix: double) but
                    <i>sad → sadness</i> (consonant suffix: just add). <i>nice → nicest</i> but <i>nice → nicely</i>.</div>`,
            },
            {
                h: 'Putting it together: suffix checklist',
                html: `<ol><li><b>Rule-breaker?</b> truly, duly, argument, awful, wholly, daily, fully, gently/simply (-le words), basically (-ic words).</li>
                    <li><b>Ends in consonant + y?</b> → Change y to i (happiness, happier). Vowel + y → keep it (enjoyment).</li>
                    <li><b>Suffix starts with a consonant?</b> → Just add. Keep the e. Never double. (-ful has one l!)</li>
                    <li><b>Suffix starts with a vowel?</b> → Drop a silent e; double a 1-1-1 word.</li></ol>
                    <div class="la-tip"><b>Two suffixes?</b> Add them one at a time: <i>care → careful → carefully</i>; <i>friend → friendly → friendliness</i>
                    (the y of friendly changes to i).</div>`,
            },
        ],
        summary: [
            { topic: 'Consonant suffixes', points: ['-ful, -less, -ness, -ly, -ment', 'Keep the e: hopeful, safely, movement', 'Never double: sadness, shipment'] },
            { topic: 'y words', points: ['Consonant + y → i: happiness, beautiful', 'Vowel + y → keep: enjoyment, playful', 'Rule-breakers: daily, shyness'] },
            { topic: 'Spelling traps', points: ['-ful has one l: careful', 'really, finally, suddenness (two letters at the join)', 'truly, argument, awful, gently, simply'] },
            { topic: '-er and -est', points: ['Drop e: nicer', 'Double 1-1-1: bigger', 'y → i: happiest'] },
        ],
        examples: [
            { title: 'Keep the e', q: 'Add <b>-ment</b> to <b>excite</b>.', steps: ['-ment starts with a consonant (m).', 'Before a consonant suffix, keep the silent e.', 'excite + ment = <i>excitement</i>.'], answer: '<b>excitement</b>' },
            { title: 'Change y to i', q: 'Add <b>-ness</b> to <b>happy</b>.', steps: ['happy ends in p + y: a consonant + y.', 'Change the y to i: happi-.', 'Add -ness: <i>happiness</i>.'], answer: '<b>happiness</b>' },
            { title: 'Keep the y', q: 'Add <b>-ment</b> to <b>enjoy</b>.', steps: ['enjoy ends in o + y: a vowel + y.', 'Keep the y and just add: <i>enjoyment</i>.'], answer: '<b>enjoyment</b>' },
            { title: 'One l in -ful', q: 'Add <b>-ful</b> to <b>thank</b>, then add <b>-ly</b>.', steps: ['thank + ful = <i>thankful</i> (only one l).', 'thankful + ly: the l of -ful and the l of -ly both stay.', '<i>thankfully</i>.'], answer: '<b>thankful, thankfully</b>' },
            { title: '-er and -est', q: 'Write <b>big</b> + er and <b>big</b> + est.', steps: ['-er and -est start with a vowel.', 'big is 1-1-1, so double the g.', '<i>bigger, biggest</i>.'], answer: '<b>bigger, biggest</b>' },
            { title: 'Rule-breaker', q: 'Add <b>-ly</b> to <b>true</b>.', steps: ['The rule says keep the e before -ly…', '…but <i>true</i> is a rule-breaker: it drops the e.', '<i>truly</i> (never "truely").'], answer: '<b>truly</b>' },
            { title: 'Proofread', q: 'Find the misspelled word: "We <i>finaly</i> got home <i>safely</i>."', steps: ['<i>safely</i>: safe + ly, keep the e. Correct.', '<i>finaly</i>: final + ly. The base word keeps its l and -ly adds another.', 'Correct spelling: <i>finally</i>.'], answer: '<b>finaly → finally</b>' },
        ],
        practice: [
            {
                id: 'which-rule', name: 'Which rule?', level: 1,
                directions: 'Which rule do you use to add the suffix? Circle the letter.',
                gen(rng) {
                    if (rng.bool(0.6)) {
                        const [base, suf] = rng.pick(REG);
                        const c = catC(base, suf);
                        return { topic: base + '+' + suf,
                            q: `${b(base)} + ${suf}`, ans: LA.mc(null, RULES[c === 'y' ? 1 : 0], RULES, { keepOrder: true }),
                            hint: `Does -${suf} start with a vowel or a consonant? Look at the end of <i>${base}</i>, too.`, sol: whyC(base, suf),
                        };
                    }
                    const c = rng.pick(['add', 'e', 'e', 'dbl', 'dbl', 'y']);
                    const w = rng.pick(ER[c]), suf = rng.pick(['er', 'est']);
                    return { topic: 'er:' + w,
                        q: `${b(w)} + ${suf}`, ans: LA.mc(null, RULES[{ add: 0, y: 1, e: 2, dbl: 3 }[c]], RULES, { keepOrder: true }),
                        hint: `Does -${suf} start with a vowel or a consonant? Look at the end of <i>${w}</i>, too.`, sol: ER_WHY[c](w, suf),
                    };
                },
            },
            {
                id: 'add-suffix', name: 'Add the suffix', level: 1,
                directions: 'Add the suffix to the base word. Write the new word.',
                gen(rng) {
                    let base, suf;
                    do { [base, suf] = rng.pick(REG); } while (catC(base, suf) === 'y' && rng.bool(0.6));
                    return { topic: base + '+' + suf, q: `${b(base)} + ${suf} =`, ans: LA.text(addC(base, suf)), hint: hintC(base, suf), sol: whyC(base, suf) };
                },
            },
            {
                id: 'ful-less', name: 'Full of or without?', level: 1,
                directions: 'Write one word that means the same as the words given. Use -ful or -less.',
                gen(rng) {
                    // Only words whose meaning really is "full of ___" / "without ___".
                    const NO = { ful: ['cup', 'spoon', 'hand', 'mouth', 'forget', 'waste', 'pity', 'fancy', 'plenty', 'awe', 'duty', 'use', 'event', 'boast', 'respect', 'taste', 'rest', 'success', 'harm', 'skill'],
                        less: ['tire', 'price', 'thank', 'count', 'rest', 'worth', 'age', 'time', 'sense'] };
                    // Phrases that need a/an or a different form to sound natural.
                    const SAY = { 'ful+thank': 'full of thanks', 'ful+help': 'giving lots of help', 'less+penny': 'without a penny',
                        'less+clue': 'without a clue', 'less+home': 'without a home', 'less+name': 'without a name', 'less+point': 'without a point',
                        'less+cord': 'without a cord', 'less+wire': 'without wires', 'less+spot': 'without a spot', 'less+end': 'without an end',
                        'less+flaw': 'without a flaw', 'less+motion': 'without any motion', 'less+noise': 'without any noise', 'less+hair': 'without any hair' };
                    const suf = rng.pick(['ful', 'less']);
                    const base = rng.pick(CS[suf].filter(x => !NO[suf].includes(x)));
                    const mean = SAY[`${suf}+${base}`] || (suf === 'ful' ? `full of ${base}` : `without ${base}`);
                    return { topic: base + '+' + suf, q: `${mean} =`, ans: LA.text(addC(base, suf)), hint: suf === 'ful' ? '"Full of" → -ful. How many l’s?' : '"Without" → -less.', sol: whyC(base, suf) };
                },
            },
            {
                id: 'y-words', name: 'Words ending in y', level: 2,
                directions: 'Add the suffix. Look at the letter before the y.',
                gen(rng) {
                    const pool = ITEMS.filter(([base, suf]) => /y$/.test(base) && !['shy', 'sly', 'dry', 'day'].includes(base));
                    if (rng.bool(0.3)) {
                        const w = rng.pick(ER.y), suf = rng.pick(['er', 'est']);
                        return { topic: 'er:' + w, q: `${b(w)} + ${suf} =`, ans: LA.text(er(w, 'y', suf)), hint: ER_HINT.y, sol: ER_WHY.y(w, suf) };
                    }
                    const [base, suf] = rng.pick(pool);
                    return { topic: base + '+' + suf, q: `${b(base)} + ${suf} =`, ans: LA.text(addC(base, suf)), hint: hintC(base, suf), sol: whyC(base, suf) };
                },
            },
            {
                id: 'er-est', name: 'Compare with -er and -est', level: 2,
                directions: 'Write the -er form and the -est form, separated by a comma.',
                gen(rng) {
                    const c = rng.pick(['add', 'e', 'dbl', 'dbl', 'y']);
                    const w = rng.pick(ER[c]);
                    return { topic: 'er:' + w, q: `${b(w)} → ___er, ___est`, ans: LA.seq([er(w, c, 'er'), er(w, c, 'est')]), hint: ER_HINT[c], sol: ER_WHY[c](w, 'er').replace(/<b>[^<]+<\/b>\.$/, `<b>${er(w, c, 'er')}, ${er(w, c, 'est')}</b>.`) };
                },
            },
            {
                id: 'choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    let base, suf, wrong;
                    do { [base, suf] = rng.pick(rng.bool(0.2) ? EXCS : REG); wrong = mistakesC(base, suf); } while (!wrong.length);
                    return { topic: base + '+' + suf, q: `${b(base)} + ${suf}`, ans: LA.mc(rng, addC(base, suf), wrong.slice(0, 2), { inline: true }), hint: hintC(base, suf), sol: whyC(base, suf) };
                },
            },
            {
                id: 'sentence', name: 'Complete the sentence', level: 2,
                directions: 'Add the suffix to the word in ( ). Write the new word.',
                gen(rng) {
                    const s = rng.pick(SENT);
                    const tok = s.match(/\{([\w+]+)\}/)[1];
                    const ps = parse(tok);
                    const w = build(tok);
                    const sol = ps.length === 3 ? `${whyC(ps[0], ps[1])} Then add -${ps[2]}: <b>${w}</b>.` : whyC(ps[0], ps[1]);
                    return { q: s.replace(/\{[\w+]+\}/, `${LA.blank} (${ps.join(' + ')})`), ans: LA.text(w), hint: hintC(ps[0], ps[1]), sol, topic: ['sent:' + s, ps[0] + '+' + ps[1]] };
                },
            },
            {
                id: 'base-word', name: 'Find the base word', level: 2,
                directions: 'Write the base word (the word before the suffix was added).',
                gen(rng) {
                    const [base, suf] = rng.pick(rng.bool(0.4) ? ITEMS.filter(([x]) => /[^aeiou]y$|e$/.test(x)) : ITEMS);
                    const w = addC(base, suf);
                    if (['careful', 'hopeful', 'cheerful', 'wonderful', 'thankful'].includes(base)) return this.gen(rng);
                    const c = catC(base, suf);
                    return { topic: base + '+' + suf,
                        q: `${b(w)} →`, ans: LA.text(base, base === 'lonely' ? ['lonely', 'lone'] : [base]),
                        hint: c === 'y' ? 'An i just before the suffix often used to be a y.' : c === 'e' ? 'Take off the suffix. Is the silent e still there?' : c === 'exc' ? 'This one is a rule-breaker. Which letters went missing?' : 'Take off the suffix.',
                        sol: `${w} = ${base} + ${suf}. ${whyC(base, suf)}`,
                    };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const [base, suf] = rng.pick(ITEMS);
                    const w = addC(base, suf);
                    return { topic: base + '+' + suf, q: `🔊 Press <b>Listen</b> and spell the word you hear. (${b(base)} + ${suf})`, say: w, ans: LA.text(w), hint: hintC(base, suf), sol: whyC(base, suf) };
                },
            },
            {
                id: 'rule-breakers', name: 'Rule-breakers', level: 3,
                directions: 'These words are often misspelled, and most of them break a rule. Circle the correct spelling.',
                gen(rng) {
                    const pool = EXCS.concat([['equip', 'ment'], ['develop', 'ment'], ['govern', 'ment'], ['ship', 'ment']]);
                    const [base, suf] = rng.pick(pool);
                    return { topic: base + '+' + suf, q: `${b(base)} + ${suf}`, ans: LA.mc(rng, addC(base, suf), mistakesC(base, suf), { inline: true }), hint: hintC(base, suf), sol: whyC(base, suf) };
                },
            },
            {
                id: 'two-suffixes', name: 'Two suffixes', level: 3,
                directions: 'Add both suffixes, one at a time. Write the new word.',
                gen(rng) {
                    const t = rng.pick(TWO);
                    const mid = addC(t[0], t[1]);
                    const w = buildTwo(t);
                    return {
                        q: `${b(t[0])} + ${t[1]} + ${t[2]} =`, ans: LA.text(w),
                        hint: 'Add the first suffix and write that word. Then add the second suffix to it.',
                        sol: `${t[0]} + ${t[1]} = <i>${mid}</i>; ${mid} + ${t[2]} = <b>${w}</b>.${/y$/.test(mid) && isCy(mid) ? ` The y of ${mid} changes to i.` : ''}${t[1] === 'ful' && t[2] === 'ly' ? ' The l of -ful and the l of -ly both stay.' : ''}`,
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word with a suffix is misspelled in each sentence. Write it correctly.',
                gen(rng) {
                    const s = rng.pick(SENT);
                    const tok = s.match(/\{([\w+]+)\}/)[1];
                    const ps = parse(tok);
                    const w = build(tok);
                    let bads;
                    if (ps.length === 3) bads = [w.replace(/fully$/, 'fuly'), w.replace(/fully$/, 'fullly')].filter(x => x !== w);
                    else bads = mistakesC(ps[0], ps[1]);
                    if (!bads.length) return this.gen(rng);
                    const bad = rng.pick(bads);
                    return {
                        topic: ['sent:' + s, ps[0] + '+' + ps[1]], q: `"${s.replace(/\{[\w+]+\}/, bad)}"`, ans: LA.text(w), hint: 'Find each word with a suffix. Split it into base word + suffix and run the checklist.',
                        sol: `<b>${bad}</b> should be <b>${w}</b>. ${ps.length === 3 ? `${ps.join(' + ')}: -ful has one l, and -ly adds another, so -fully has two.` : whyC(ps[0], ps[1])}`,
                    };
                },
            },
        ],
        assignment: [['which-rule', 4], ['add-suffix', 5], ['ful-less', 4], ['y-words', 5], ['er-est', 4], ['choose', 5], ['sentence', 5], ['base-word', 4], ['rule-breakers', 3], ['two-suffixes', 3], ['proofread', 5]],
    });
})();
