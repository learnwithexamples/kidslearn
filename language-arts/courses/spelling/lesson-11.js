/* Spelling · Step 11 · Tricky Endings: -tion/-sion/-ssion/-cian, -ous, -able/-ible (use the base word). */
(function () {
    'use strict';
    const b = LA.b;

    // ── Word families: [base word, finished word]. base null = no base word to lean on. ──
    const F = {
        // base ends in t or te → -tion
        tion: [['act', 'action'], ['invent', 'invention'], ['direct', 'direction'], ['collect', 'collection'], ['protect', 'protection'],
            ['inspect', 'inspection'], ['connect', 'connection'], ['select', 'selection'], ['subtract', 'subtraction'], ['attract', 'attraction'],
            ['construct', 'construction'], ['instruct', 'instruction'], ['predict', 'prediction'], ['adopt', 'adoption'], ['exhibit', 'exhibition'],
            ['interrupt', 'interruption'], ['erupt', 'eruption'], ['suggest', 'suggestion'], ['prevent', 'prevention'], ['reflect', 'reflection'],
            ['correct', 'correction'], ['digest', 'digestion'], ['educate', 'education'], ['celebrate', 'celebration'], ['create', 'creation'],
            ['decorate', 'decoration'], ['operate', 'operation'], ['locate', 'location'], ['pollute', 'pollution'], ['complete', 'completion'],
            ['rotate', 'rotation'], ['translate', 'translation'], ['illustrate', 'illustration'], ['separate', 'separation'], ['hesitate', 'hesitation'],
            ['participate', 'participation'], ['communicate', 'communication'], ['concentrate', 'concentration'], ['imitate', 'imitation'],
            ['migrate', 'migration'], ['vibrate', 'vibration'], ['donate', 'donation'], ['calculate', 'calculation'], ['investigate', 'investigation'],
            ['evaporate', 'evaporation'], ['graduate', 'graduation']],
        // you hear "AY-shun": add -ation (drop a silent e first)
        ation: [['inform', 'information'], ['invite', 'invitation'], ['admire', 'admiration'], ['imagine', 'imagination'], ['prepare', 'preparation'],
            ['combine', 'combination'], ['observe', 'observation'], ['examine', 'examination'], ['inspire', 'inspiration'], ['relax', 'relaxation'],
            ['transport', 'transportation'], ['present', 'presentation'], ['form', 'formation'], ['explore', 'exploration'], ['declare', 'declaration'],
            ['organize', 'organization'], ['consider', 'consideration'], ['expect', 'expectation'], ['limit', 'limitation'], ['reserve', 'reservation'],
            ['conserve', 'conservation'], ['adore', 'adoration'], ['determine', 'determination'], ['quote', 'quotation'], ['tempt', 'temptation'],
            ['recommend', 'recommendation'], ['install', 'installation']],
        // base ends in d, de or se → -sion
        sion: [['decide', 'decision'], ['divide', 'division'], ['explode', 'explosion'], ['confuse', 'confusion'], ['include', 'inclusion'],
            ['conclude', 'conclusion'], ['invade', 'invasion'], ['revise', 'revision'], ['televise', 'television'], ['extend', 'extension'],
            ['expand', 'expansion'], ['comprehend', 'comprehension'], ['collide', 'collision'], ['erode', 'erosion'], ['persuade', 'persuasion'],
            ['supervise', 'supervision'], ['exclude', 'exclusion'], ['fuse', 'fusion'], ['suspend', 'suspension'], ['corrode', 'corrosion'],
            ['precise', 'precision'], ['intrude', 'intrusion'], ['evade', 'evasion'], ['apprehend', 'apprehension'], ['immerse', 'immersion'],
            ['disperse', 'dispersion']],
        // base ends in ss or mit → -ssion
        ssion: [['discuss', 'discussion'], ['express', 'expression'], ['impress', 'impression'], ['possess', 'possession'], ['confess', 'confession'],
            ['progress', 'progression'], ['profess', 'profession'], ['compress', 'compression'], ['depress', 'depression'], ['permit', 'permission'],
            ['admit', 'admission'], ['submit', 'submission'], ['transmit', 'transmission'], ['omit', 'omission'], ['emit', 'emission']],
        // a PERSON with a skill, base ends in c or ics → -cian
        cian: [['magic', 'magician'], ['music', 'musician'], ['electric', 'electrician'], ['politics', 'politician'], ['mathematics', 'mathematician'],
            ['optics', 'optician'], ['clinic', 'clinician'], ['statistics', 'statistician'], ['pediatrics', 'pediatrician'], ['tactics', 'tactician'],
            ['technical', 'technician'], ['logic', 'logician']],
        // -ous
        ous_add: [['danger', 'dangerous'], ['poison', 'poisonous'], ['mountain', 'mountainous'], ['hazard', 'hazardous'], ['joy', 'joyous'],
            ['prosper', 'prosperous'], ['riot', 'riotous'], ['humor', 'humorous'], ['vigor', 'vigorous'], ['odor', 'odorous'], ['peril', 'perilous'],
            ['marvel', 'marvelous'], ['thunder', 'thunderous'], ['venom', 'venomous'], ['cavern', 'cavernous']],
        ous_e: [['fame', 'famous'], ['nerve', 'nervous'], ['adventure', 'adventurous'], ['ridicule', 'ridiculous'], ['continue', 'continuous'],
            ['carnivore', 'carnivorous'], ['herbivore', 'herbivorous'], ['virtue', 'virtuous'], ['pore', 'porous']],
        ous_y: [['fury', 'furious'], ['vary', 'various'], ['mystery', 'mysterious'], ['envy', 'envious'], ['glory', 'glorious'], ['victory', 'victorious'],
            ['harmony', 'harmonious'], ['luxury', 'luxurious'], ['industry', 'industrious'], ['study', 'studious'], ['melody', 'melodious']],
        ous_ge: [['courage', 'courageous'], ['outrage', 'outrageous'], ['advantage', 'advantageous']],
        ous_ious: [['ambition', 'ambitious'], ['caution', 'cautious'], ['infection', 'infectious'], ['nutrition', 'nutritious'],
            ['superstition', 'superstitious'], ['religion', 'religious'], ['rebellion', 'rebellious'], ['suspicion', 'suspicious'],
            ['contagion', 'contagious'], ['space', 'spacious'], ['grace', 'gracious'], ['malice', 'malicious'], ['vice', 'vicious']],
        ous_none: [[null, 'enormous'], [null, 'tremendous'], [null, 'generous'], [null, 'curious'], [null, 'obvious'], [null, 'anxious'],
            [null, 'jealous'], [null, 'previous'], [null, 'serious'], [null, 'gorgeous'], [null, 'delicious'], [null, 'precious'],
            [null, 'conscious'], [null, 'fabulous']],
        // -able / -ible
        able_add: [['comfort', 'comfortable'], ['enjoy', 'enjoyable'], ['break', 'breakable'], ['wash', 'washable'], ['depend', 'dependable'],
            ['accept', 'acceptable'], ['afford', 'affordable'], ['agree', 'agreeable'], ['predict', 'predictable'], ['read', 'readable'],
            ['laugh', 'laughable'], ['remark', 'remarkable'], ['fashion', 'fashionable'], ['avoid', 'avoidable'], ['suit', 'suitable'],
            ['drink', 'drinkable'], ['question', 'questionable'], ['profit', 'profitable'], ['honor', 'honorable'], ['favor', 'favorable'],
            ['reason', 'reasonable'], ['respect', 'respectable'], ['adjust', 'adjustable'], ['allow', 'allowable'], ['understand', 'understandable'],
            ['consider', 'considerable'], ['account', 'accountable'], ['fix', 'fixable'], ['print', 'printable'], ['teach', 'teachable'],
            ['pay', 'payable'], ['work', 'workable'], ['return', 'returnable'], ['perish', 'perishable'], ['punish', 'punishable'], ['pass', 'passable'],
            ['bear', 'bearable'], ['obtain', 'obtainable'], ['sustain', 'sustainable'], ['present', 'presentable'], ['attach', 'attachable'],
            ['climb', 'climbable'], ['stretch', 'stretchable'], ['fold', 'foldable'], ['wear', 'wearable'], ['reach', 'reachable'], ['bend', 'bendable']],
        able_e: [['value', 'valuable'], ['believe', 'believable'], ['adore', 'adorable'], ['excite', 'excitable'], ['imagine', 'imaginable'],
            ['desire', 'desirable'], ['advise', 'advisable'], ['recognize', 'recognizable'], ['cure', 'curable'], ['excuse', 'excusable'],
            ['measure', 'measurable'], ['compare', 'comparable'], ['forgive', 'forgivable'], ['note', 'notable'],
            ['solve', 'solvable'], ['achieve', 'achievable'], ['observe', 'observable'], ['admire', 'admirable']],
        able_y: [['rely', 'reliable'], ['deny', 'deniable'], ['envy', 'enviable'], ['vary', 'variable'], ['justify', 'justifiable'],
            ['identify', 'identifiable'], ['classify', 'classifiable']],
        able_ce: [['notice', 'noticeable'], ['change', 'changeable'], ['manage', 'manageable'], ['replace', 'replaceable'], ['peace', 'peaceable'],
            ['service', 'serviceable'], ['trace', 'traceable'], ['pronounce', 'pronounceable'], ['charge', 'chargeable'],
            ['exchange', 'exchangeable'], ['enforce', 'enforceable']],
        able_dbl: [['forget', 'forgettable'], ['regret', 'regrettable'], ['control', 'controllable'], ['stop', 'stoppable']],
        // (Roots chosen so that what is left is NOT an English word: no "leg"ible, "gull"ible, "tang"ible.)
        ible_root: [[null, 'visible'], [null, 'possible'], [null, 'terrible'], [null, 'horrible'], [null, 'edible'], [null, 'incredible'],
            [null, 'audible'], [null, 'compatible'], [null, 'plausible'], [null, 'feasible'], [null, 'eligible'], [null, 'invincible'],
            [null, 'indelible'], [null, 'invisible'], [null, 'impossible'], [null, 'divisible'], [null, 'permissible'], [null, 'admissible'],
            [null, 'illegible'], [null, 'intelligible'], [null, 'negligible'], [null, 'indestructible'], [null, 'inedible'], [null, 'indivisible'], [null, 'ineligible']],
        ible_word: [['flex', 'flexible'], ['sense', 'sensible'], ['response', 'responsible'], ['reverse', 'reversible'], ['access', 'accessible']],
        able_none: [[null, 'probable'], [null, 'durable'], [null, 'vulnerable'], [null, 'inevitable']],
    };
    // What is left when you cover -ible/-able (not a word) for the root words and the -able exceptions.
    const ROOT_OF = {};
    for (const f of ['ible_root', 'able_none']) for (const [, w] of F[f]) ROOT_OF[w] = w.slice(0, -4);
    const FAM = {}, BASE = {};
    for (const f in F) for (const [base, w] of F[f]) {
        if (FAM[w]) throw new Error('lesson-11: duplicate word ' + w);
        FAM[w] = f; BASE[w] = base;
    }
    const type = f => (/^(tion|ation|sion|ssion|cian)$/.test(f) ? 'shun' : /^ous/.test(f) ? 'ous' : 'able');
    const ending = w => { const f = FAM[w]; return f === 'ation' ? 'ation' : type(f) === 'shun' ? f : type(f) === 'ous' ? 'ous' : /ible$/.test(w) ? 'ible' : 'able'; };

    const RULE = {
        tion: 'The base word ends in <b>t</b> or <b>te</b>, so the ending is <b>-tion</b>.',
        ation: 'You hear “AY-shun” at the end, so add <b>-ation</b> (drop a silent e first).',
        sion: 'The base word ends in <b>d</b>, <b>de</b> or <b>se</b>, so the ending is <b>-sion</b>.',
        ssion: 'The base word ends in <b>ss</b> or <b>mit</b>, so the ending is <b>-ssion</b>.',
        cian: 'It names a <b>person</b> with a skill, and the base word ends in <b>c</b> (or <b>-ics</b>), so the ending is <b>-cian</b>.',
        ous_add: 'Nothing needs to change at the end of the base word: just add <b>-ous</b>.',
        ous_e: 'The base word ends in a silent e: drop the e before <b>-ous</b>, because -ous starts with a vowel.',
        ous_y: 'The base word ends in a consonant + y: change the y to <b>i</b>, then add <b>-ous</b>.',
        ous_ge: 'Keep the <b>e</b> after a soft g, so the g still says /j/.',
        ous_ious: 'The base word ends in <b>-ion</b> or <b>-ce</b>. Drop the <b>-on</b> (cauti<s>on</s> → cautious) or change the <b>e</b> to <b>i</b> (spac<s>e</s> → spacious), then add <b>-ous</b>.',
        ous_none: 'There is no base word to lean on: learn this one by heart.',
        able_add: 'Take off the ending and a <b>whole word</b> is left, so use <b>-able</b>.',
        able_e: 'A whole word is left, so use <b>-able</b>, and drop its silent e first.',
        able_y: 'A whole word ending in consonant + y is left: change y to <b>i</b>, then add <b>-able</b>.',
        able_ce: 'Keep the <b>e</b> after a soft c or g, so it still says /s/ or /j/.',
        able_dbl: 'The last syllable is stressed and ends in one vowel + one consonant: <b>double</b> it, then add -able.',
        ible_root: 'Take off the ending and <b>no whole word</b> is left, so use <b>-ible</b>.',
        ible_word: 'An <b>exception</b>: a whole word is left, but this word takes <b>-ible</b>. Learn it.',
        able_none: 'An <b>exception</b>: no whole word is left, but this word takes <b>-able</b>. Learn it.',
    };
    // Short clues for "explain the spelling" (they explain, without naming the ending).
    const CLUE = {
        tion: 'The base word ends in <b>t</b> or <b>te</b>.',
        ation: 'You hear “<b>AY</b>-shun” at the end.',
        sion: 'The base word ends in <b>d</b>, <b>de</b> or <b>se</b>.',
        ssion: 'The base word ends in <b>ss</b> or <b>mit</b>.',
        cian: 'It names a <b>person</b>, and the base word ends in <b>c</b> or <b>-ics</b>.',
        ous_add: 'Nothing changes at the end of the base word.',
        ous_e: 'The silent e of the base word is dropped before a vowel.',
        ous_y: 'The base word ends in a consonant + y, so the y changes to i.',
        ous_ge: 'The e is kept so the g stays soft.',
        ous_ious: 'The -ion of the base word loses its -on, or the -ce becomes -ci.',
        able_add: 'A whole word is left when you take off the ending.',
        able_e: 'The silent e of the base word is dropped before a vowel.',
        able_y: 'The base word ends in a consonant + y, so the y changes to i.',
        able_ce: 'The e is kept so the c or g stays soft.',
        able_dbl: 'The stressed last syllable has one short vowel + one consonant, so it doubles.',
        ible_root: 'No whole word is left when you take off the ending.',
        ible_word: 'It is an exception: a whole word is left, but it takes -ible.',
        able_none: 'It is an exception: no whole word is left, but it takes -able.',
    };
    const why = w => {
        const f = FAM[w], base = BASE[w];
        if (w === 'technician') return `${b(w)} comes from <i>technical</i> (techni<b>c</b>al). It names a person with a skill and keeps the <b>c</b>, so the ending is <b>-cian</b>.`;
        const start = base ? `${b(w)} comes from <i>${base}</i>. ` : ROOT_OF[w] ? `${b(w)}: take off the ending and you have “${ROOT_OF[w]},” which is not a word. ` : `${b(w)}: `;
        return start + RULE[f];
    };
    const hintFor = w => {
        const t = type(FAM[w]), base = BASE[w];
        if (t === 'shun') return `Look at how <i>${base}</i> ends: t/te? d/de/se? ss/mit? c/ics for a person? Or do you hear “AY-shun”?`;
        if (t === 'ous') return base ? `Look at the end of <i>${base}</i>: silent e? consonant + y? soft g? a “shun” sound?` : 'This one has no base word. Say it slowly and picture it: -ous at the end.';
        return base ? `Take off the ending: is <i>${base}</i> a whole word? Then check its last letters.` : 'Take off the ending. Is a whole word left?';
    };

    // Made-up misspellings that happen to be real (or accepted variant) spellings: never offer them as wrong.
    const REAL_WORDS = new Set(['serous', 'sensable', 'precisian', 'reversable', 'porus', 'enforcible', 'collectible', 'passible', 'bendible']);
    /** Misspellings students really make, by family. */
    function mistakes(w) {
        const f = FAM[w], base = BASE[w];
        const cut = (n, add) => w.slice(0, -n) + add;
        let out = [];
        if (f === 'tion' || f === 'ation') out = [cut(4, 'sion'), cut(4, 'cion'), cut(4, 'ssion')];
        if (f === 'sion') out = [cut(4, 'tion'), /s$/.test(w.slice(0, -4)) ? cut(4, 'cion') : cut(4, 'ssion'), cut(4, 'sian')];
        if (f === 'ssion') out = [cut(5, 'sion'), cut(5, 'tion'), cut(5, 'ssian')];
        if (f === 'cian') out = [cut(4, 'tion'), cut(4, 'sion'), cut(4, 'cion')];
        if (f === 'ous_add') out = [cut(3, 'us'), cut(3, 'ious'), cut(3, 'os')];
        if (f === 'ous_e') out = [base + 'ous', cut(3, 'us')];
        if (f === 'ous_y') out = [base + 'ous', base.slice(0, -1) + 'ous', cut(4, 'eous')];
        if (f === 'ous_ge') out = [base.slice(0, -1) + 'ous', cut(4, 'ious')];
        if (f === 'ous_ious') out = [cut(4, 'ous'), w.replace(/([ct])ious$/, (m, c) => (c === 'c' ? 't' : 'c') + 'ious'), cut(4, 'eous')];
        if (f === 'ous_none') out = [cut(3, 'us'), /ious$/.test(w) ? cut(4, 'ous') : cut(3, 'ious'), /eous$/.test(w) ? cut(4, 'ous') : cut(3, 'ouse')];
        if (f === 'able_add') out = [base + 'ible', cut(3, 'bel')];
        if (f === 'able_e') out = [base + 'able', cut(4, 'ible')];
        if (f === 'able_y') out = [base + 'able', cut(4, 'ible')];
        if (f === 'able_ce') out = [base.slice(0, -1) + 'able', base.slice(0, -1) + 'ible'];
        if (f === 'able_dbl') out = [base + 'able', cut(4, 'ible')];
        if (f === 'ible_root' || f === 'ible_word') out = [cut(4, 'able'), cut(4, 'ibel')];
        if (f === 'able_none') out = [cut(4, 'ible'), cut(4, 'abel')];
        return [...new Set(out.filter(x => x !== w && !FAM[x] && !REAL_WORDS.has(x)))];
    }

    const PERSON = {
        magician: 'a person who does magic tricks', musician: 'a person who plays or writes music', electrician: 'a person who puts in and fixes electric wires',
        politician: 'a person who works in government and runs for office', mathematician: 'an expert in mathematics', optician: 'a person who makes and fits eyeglasses',
        clinician: 'a doctor or nurse who treats patients in a clinic', statistician: 'an expert who studies numbers and data', pediatrician: 'a doctor for children',
        tactician: 'an expert at planning moves in a game or contest', technician: 'a person with technical skill who fixes machines', logician: 'an expert in logic',
    };

    // ── Sentences: {word} marks the target word. ──
    const S = [
        'The {invention} of the light bulb changed how people lived.', 'Mia has a huge {collection} of shells.', 'Which {direction} is north?',
        'Firefighters wear helmets for {protection}.', 'We had a big {celebration} for Grandpa’s birthday.', 'The volcano’s {eruption} sent ash into the sky.',
        'The teacher gave me a {suggestion} for my story.', 'A good {education} opens many doors.', 'We hung paper stars as a {decoration}.',
        'Do you know the {location} of the museum?', 'Water {pollution} can harm fish and birds.', 'The {construction} crew built a new bridge.',
        'Read each {instruction} carefully.', 'My {prediction} is that it will snow tomorrow.', 'I read a {translation} of the poem in Spanish.',
        'The {illustration} shows a dragon flying over a castle.', 'After a moment of {hesitation}, she jumped into the pool.', 'Clear {communication} helps a team win.',
        'Doing math in your head takes {concentration}.', 'The geese began their {migration} south.', 'We made a {donation} to the animal shelter.',
        'Check your {calculation} before you write the answer.', 'The detective began an {investigation}.', 'Puddles disappear because of {evaporation}.',
        'Everyone cheered at her {graduation}.', 'The museum has a new dinosaur {exhibition}.', 'Sorry for the {interruption}.',
        'The {adoption} of our puppy made us so happy.', 'The vet did an {operation} on our cat’s paw.', 'Thanks for the {invitation} to your party!',
        'Can you find more {information} about sharks?', 'Use your {imagination} to draw a new animal.', 'Good {preparation} helps you do well on a test.',
        'Who knows the {combination} to the lock?', 'Write each {observation} in your science notebook.', 'Reading is my favorite form of {relaxation}.',
        'Buses and trains are kinds of public {transportation}.', 'Our group gave a {presentation} about the moon.', 'This rock {formation} looks like an elephant.',
        'Space {exploration} teaches us about other planets.', 'We have a {reservation} for dinner at six.', 'Forest {conservation} protects animal homes.',
        'Her {determination} helped her finish the race.', 'We felt great {admiration} for the brave lifeguard.', 'I fixed one spelling {correction} the teacher marked.',
        'It was a hard {decision} to make.', 'We learned long {division} in math.', 'We heard a loud {explosion} from the fireworks.',
        'There was {confusion} about the time of the game.', 'In {conclusion}, dogs make great pets.', 'An {invasion} of ants ruined our picnic.',
        'We watched the game on {television}.', 'The teacher gave us an {extension} on the project.', 'The {expansion} of the park added a new playground.',
        'This test checks reading {comprehension}.', 'Two bumper cars had a gentle {collision}.', 'Wind and water cause {erosion}.',
        'It took a lot of {persuasion} to get my brother to try sushi.', 'Kids may swim only with adult {supervision}.', 'I made one more {revision} to my story.',
        'The {inclusion} of every student made the game more fun.', 'The Golden Gate Bridge is a {suspension} bridge.', 'Rust is a kind of {corrosion}.',
        'A surgeon works with great {precision}.',
        'Our class had a {discussion} about kindness.', 'She had a surprised {expression} on her face.', 'He made a great first {impression}.',
        'This old watch is Grandpa’s favorite {possession}.', 'Ben made a {confession}: he ate the last cookie.', 'You need {permission} to leave the classroom.',
        '{Admission} to the museum is free on Sundays.', 'The radio {transmission} was full of static.', 'Teaching is a wonderful {profession}.',
        'The {omission} of one word changed the meaning of the sentence.',
        'The {magician} pulled a rabbit out of a hat.', 'The {musician} played the violin beautifully.', 'An {electrician} fixed the lights in our kitchen.',
        'The {politician} gave a speech about new parks.', 'The {optician} helped me choose new glasses.', 'My baby brother goes to a {pediatrician} for checkups.',
        'The chess {tactician} planned ten moves ahead.', 'The {technician} repaired the broken computer.', 'The {mathematician} solved the puzzle in minutes.',
        'The {clinician} checked my blood pressure at the clinic.', 'A {statistician} studied the data from the class survey.', 'The {logician} solved the riddle step by step.',
        'The {famous} singer waved to the crowd.', 'I felt {nervous} before my piano recital.', 'Crossing a busy street without looking is {dangerous}.',
        'Some mushrooms are {poisonous}.', 'Switzerland is a {mountainous} country.', 'The {humorous} story made us laugh.',
        'The {courageous} firefighter saved the kitten.', 'The {adventurous} explorer sailed around the world.', 'That idea is {ridiculous}!',
        'The waterfall makes a {continuous} roar.', 'A lion is {carnivorous}; it eats meat.', 'A cow is {herbivorous}; it eats plants.',
        'The {furious} bull stamped its hooves.', 'We tried {various} flavors of ice cream.', 'A {mysterious} light glowed in the attic.',
        'He was {envious} of his friend’s new bike.', 'What a {glorious} sunny day!', 'The {victorious} team lifted the trophy.',
        'The choir’s {harmonious} voices filled the hall.', 'The hotel had {luxurious} soft beds.', 'Ants are {industrious} little workers.',
        'The {studious} girl read every book on the shelf.', 'The {ambitious} young chef dreamed of her own restaurant.', 'Be {cautious} when you walk on ice.',
        'Her laugh is so {infectious} that everyone joins in.', 'Carrots are a {nutritious} snack.', 'Some people are {superstitious} about black cats.',
        'The dog was {suspicious} of the noise outside.', 'A cold is {contagious}, so cover your cough.', 'Our new classroom is bright and {spacious}.',
        'The queen was {gracious} to her guests.', 'A blue whale is {enormous}.', 'The crowd gave a {tremendous} cheer.',
        'It was {generous} of you to share your lunch.', 'Cats are {curious} animals.', 'The answer to the riddle was {obvious}.',
        'I felt {anxious} waiting for my turn.', 'My cat gets {jealous} when I pet the dog.', 'Read the {previous} page again.',
        'Pollution is a {serious} problem.', 'What a {gorgeous} sunset!', 'This soup is {delicious}!', 'Water is {precious} in the desert.',
        'The {outrageous} costume made everyone giggle.', 'The {joyous} crowd danced in the streets.', 'Hikers must be careful on the {perilous} cliff path.',
        'Some snakes are {venomous}.', 'The {thunderous} applause shook the hall.', 'Our trip to the science museum was {fabulous}.',
        'This chair is very {comfortable}.', 'We had an {enjoyable} day at the zoo.', 'Glass is {breakable}, so pack it carefully.',
        'Is this jacket {washable}?', 'Our old car is very {dependable}.', 'Talking during the movie is not {acceptable}.',
        'The tickets were cheap and {affordable}.', 'The ending of the movie was {predictable}.', 'She made a {remarkable} recovery.',
        'It was a {reasonable} price for a bike.', 'The seat is {adjustable}, so anyone can ride.', 'Grandma’s ring is very {valuable}.',
        'The puppy is so {adorable}!', 'His excuse was not {believable}.', 'It is {advisable} to wear sunscreen at the beach.',
        'Many illnesses are now {curable}.', 'Being late once is {excusable}.', 'The two bikes are {comparable} in price.',
        'Forgetting once is {forgivable}.', 'The puzzle was hard but {solvable}.', 'Make your goal {achievable}.',
        'My best friend is very {reliable}.', 'The weather in spring is {variable}.', 'The stain on my shirt is barely {noticeable}.',
        'Break a big job into {manageable} pieces.', 'Pick a team name that is easy and {pronounceable}.', 'Old bikes are often {serviceable} after a tune-up.',
        'That boring movie was totally {forgettable}.', 'Missing the bus was {regrettable}.', 'The drone was {controllable} even in strong wind.',
        'Stars are {visible} on a clear night.', 'Anything is {possible}!', 'The storm last night was {terrible}.',
        'Are these berries {edible}?', 'The acrobat did an {incredible} flip.', 'Whisper so your voice is barely {audible}.',
        'Is this number {divisible} by three?', 'His story sounded {plausible}, so we believed him.', 'Kids under ten are {eligible} for a free ticket.',
        'Running in the halls is not {permissible}.', 'Our team felt {invincible} after ten wins in a row.', 'A {horrible} smell came from the trash can.',
        'Wearing a helmet is {sensible}.', 'Gymnasts are very {flexible}.', 'You are {responsible} for feeding the fish.',
        'This jacket is {reversible}: red on one side and blue on the other.', 'The library is {accessible} by wheelchair.', 'Climbing that cliff without ropes is {impossible}.',
        'Rain is {probable} this afternoon.', 'These boots are {durable} and will last for years.', 'Baby birds are {vulnerable} to cats.',
        'Building a treehouse this weekend is {feasible} if we all help.', 'The game is {compatible} with my tablet.', 'The ghost in the story was {invisible}.',
        // two or more target words
        'The {famous} {magician} made a coin vanish.', 'The {musician} gave a {tremendous} performance.', 'We had a {serious} {discussion} about recess rules.',
        'The {electrician} was {cautious} around the wires.', 'It was an {enjoyable} {celebration}.', 'Her {decision} was {reasonable}.',
        'The {explosion} was {visible} for miles.', 'The {invention} made life more {comfortable}.', 'Our {conclusion} was {obvious}.',
        'The {politician} made a {generous} {donation}.', 'The {adventurous} hikers asked {permission} to camp.', 'A {poisonous} snake is {dangerous}.',
        'It is {possible} that the {mysterious} noise was an owl.', 'The {gorgeous} {decoration} sparkled.', 'The {nervous} actor gave an {incredible} performance.',
        'There was {confusion} about the {location} of the party.', 'This {valuable} {collection} of coins is a family treasure.', 'A seat belt gives {sensible} {protection}.',
        'The {courageous} firefighter showed real {determination}.', 'The {curious} kitten found a {comfortable} box.', 'The {humorous} {illustration} made us laugh.',
        'The {studious} girl gave a {remarkable} {presentation}.', 'Her {imagination} is {incredible}.', 'The {furious} storm caused {erosion} on the beach.',
        'Our {reliable} {pediatrician} checked my ears.', 'Clean water is {precious}, so stop {pollution}.', 'The {technician} made a {noticeable} {correction}.',
    ];
    const parse = s => ({ s, words: [...s.matchAll(/\{([^}]+)\}/g)].map(m => m[1]) });
    const ALL = S.map(parse);
    for (const x of ALL) for (const w of x.words) if (!FAM[w.toLowerCase()]) throw new Error('lesson-11: sentence word not in a family: ' + w);
    const ONE = ALL.filter(x => x.words.length === 1), MULTI = ALL.filter(x => x.words.length > 1);
    const ONE_A = ONE.filter((_, i) => i % 2 === 0), ONE_B = ONE.filter((_, i) => i % 2 === 1);
    const fill = (x, fn) => { let i = 0; return x.s.replace(/\{([^}]+)\}/g, (_, w) => fn(i++, w)); };
    const keepCap = (src, w) => (/^[A-Z]/.test(src) ? LA.cap(w) : w);
    const lower = w => w.toLowerCase();

    const words = fams => fams.flatMap(f => F[f].map(e => e[1]));
    /** Pick a family first (so the rare rules come up often enough), then a word from it. */
    const pickFam = (rng, fams) => rng.pick(F[rng.pick(fams)])[1];
    const SHUN = ['tion', 'ation', 'sion', 'ssion', 'cian'];
    const OUS = ['ous_add', 'ous_e', 'ous_y', 'ous_ge', 'ous_ious'];
    const ABLE = ['able_add', 'able_e', 'able_y', 'able_ce', 'able_dbl'];
    const STEP_CHOICES = ['Just add the ending', 'Drop the silent e, then add', 'Change y to i, then add', 'Keep the e, then add', 'Double the last consonant, then add'];
    const STEP = { ous_add: 0, able_add: 0, ous_e: 1, able_e: 1, ous_y: 2, able_y: 2, ous_ge: 3, able_ce: 3, able_dbl: 4 };
    const label = w => {
        const t = type(FAM[w]), base = BASE[w];
        if (FAM[w] === 'cian') return `${base} → a person, -ian`;
        if (t === 'shun') return `${base} → a noun, -ion`;
        if (t === 'ous') return `${base} + ous`;
        return `${base} + able or ible`;
    };

    LA.register({
        course: 'spelling',
        id: 11,
        goals: [
            'Choose between <b>-tion, -sion, -ssion</b> and <b>-cian</b> by looking at how the <b>base word</b> ends.',
            'Add <b>-ous</b> correctly: just add, drop the e, change y to i, or keep the e after a soft g.',
            'Use the <b>whole-word test</b> to choose <b>-able</b> or <b>-ible</b>, and know the main exceptions.',
            'Find and fix misspelled endings in sentences.',
        ],
        reminder: 'Use the base word! t/te → -tion (act → action) · d/de/se → -sion (decide → decision) · ss/mit → -ssion (permit → permission) · a person from a c word → -cian (music → musician). Whole word left → -able (comfortable); no whole word → -ible (visible).',
        tutorial: [
            {
                h: 'Endings that sound the same',
                html: `<p>Many long words end with a sound you can spell several ways. Listen to <i>action</i>, <i>decision</i>,
                    <i>discussion</i> and <i>magician</i>: they all end in “shun.” Your ears can’t choose the letters for you, but the
                    <b>base word</b> can.</p>
                    <table><tr><th>Sound at the end</th><th>Ways to spell it</th><th>Examples</th></tr>
                    <tr><td>“shun” / “zhun”</td><td>-tion, -sion, -ssion, -cian</td><td>action, decision, discussion, magician</td></tr>
                    <tr><td>“us”</td><td>-ous</td><td>famous, furious, courageous</td></tr>
                    <tr><td>“uh-bul”</td><td>-able, -ible</td><td>comfortable, visible</td></tr></table>
                    <div class="la-key">Before you write a tricky ending, ask: <b>“What is the base word, and how does it end?”</b>
                    The last letters of the base word almost always tell you which ending to use.</div>`,
            },
            {
                h: 'The “shun” endings: -tion, -sion, -ssion',
                html: `<table><tr><th>Base word ends in…</th><th>Use</th><th>Examples</th></tr>
                    <tr><td><b>t</b> or <b>te</b></td><td><b>-tion</b></td><td>act → ac<b>tion</b>, invent → inven<b>tion</b>, educate → educa<b>tion</b></td></tr>
                    <tr><td><b>d</b>, <b>de</b> or <b>se</b></td><td><b>-sion</b></td><td>extend → exten<b>sion</b>, decide → deci<b>sion</b>, confuse → confu<b>sion</b></td></tr>
                    <tr><td><b>ss</b> or <b>mit</b></td><td><b>-ssion</b></td><td>discuss → discu<b>ssion</b>, permit → permi<b>ssion</b>, admit → admi<b>ssion</b></td></tr></table>
                    <p>When the base word ends in <b>de</b> or <b>se</b>, drop those letters and add -sion: <i>explo<s>de</s> → explosion</i>.
                    When it ends in <b>te</b>, drop the e: <i>creat<s>e</s> → creation</i>.</p>
                    <div class="la-tip"><b>Listen too:</b> the soft buzzy “zhun” sound (vi<b>sion</b>, televi<b>sion</b>, deci<b>sion</b>) is almost always
                    spelled <b>-sion</b>. And if you hear “<b>AY</b>-shun,” it is usually <b>-ation</b>: inform → inform<b>ation</b>, invite → invit<b>ation</b>.</div>
                    <div class="la-warn"><b>Exceptions:</b> <i>attend → attention</i> and <i>intend → intention</i> end in d but take -tion.</div>`,
            },
            {
                h: 'People with skills: -cian',
                html: `<p>When the word names a <b>person</b> who has a skill, and the base word ends in <b>c</b> or <b>-ics</b>, the ending is
                    <b>-cian</b>. The c stays, so you can still see the base word.</p>
                    <table><tr><th>Base word</th><th>Person</th></tr>
                    <tr><td>magi<b>c</b></td><td>magi<b>cian</b></td></tr><tr><td>musi<b>c</b></td><td>musi<b>cian</b></td></tr>
                    <tr><td>electri<b>c</b></td><td>electri<b>cian</b></td></tr><tr><td>politi<b>cs</b></td><td>politi<b>cian</b></td></tr>
                    <tr><td>mathemati<b>cs</b></td><td>mathemati<b>cian</b></td></tr><tr><td>pediatri<b>cs</b></td><td>pediatri<b>cian</b></td></tr></table>
                    <div class="la-warn"><b>Common mistake:</b> <i>musition</i>, <i>magision</i>. A person from a <b>c</b> word keeps the c: musi<b>c</b> → musi<b>c</b>ian.</div>
                    <div class="la-tip">Things and ideas use -tion/-sion (<i>invention</i>, <i>decision</i>). People from c words use -cian.</div>`,
            },
            {
                h: 'Adding -ous',
                html: `<p><b>-ous</b> means “full of” or “having”: <i>dangerous</i> = full of danger. It starts with a vowel, so the
                    suffix rules you already know from -ed and -ing work here too.</p>
                    <table><tr><th>Rule</th><th>Examples</th></tr>
                    <tr><td>Just add</td><td>danger → danger<b>ous</b>, poison → poison<b>ous</b>, joy → joy<b>ous</b></td></tr>
                    <tr><td>Drop the silent e</td><td>fam<s>e</s> → famous, nerv<s>e</s> → nervous, adventur<s>e</s> → adventurous</td></tr>
                    <tr><td>Consonant + y → i</td><td>fury → fur<b>i</b>ous, vary → var<b>i</b>ous, mystery → myster<b>i</b>ous</td></tr>
                    <tr><td>Keep the e after soft g</td><td>courag<b>e</b> → courag<b>e</b>ous, outrage → outrag<b>e</b>ous</td></tr>
                    <tr><td>-tion, -ce, -gion → ti / ci / gi + ous</td><td>caution → cau<b>ti</b>ous, space → spa<b>ci</b>ous, religion → reli<b>gi</b>ous</td></tr></table>
                    <div class="la-warn"><b>Why keep the e in courageous?</b> Without it, g before o says /g/ (like <i>go</i>): “couragous” would
                    sound like “cour-a-GUS.” The e keeps the g soft.</div>
                    <div class="la-chips"><span>enormous</span><span>tremendous</span><span>generous</span><span>curious</span><span>obvious</span><span>anxious</span><span>jealous</span><span>serious</span><span>delicious</span><span>gorgeous</span></div>
                    <p>These -ous words have no simple base word to lean on. Learn them by heart: say them in syllables (<i>e-nor-mous</i>).</p>`,
            },
            {
                h: '-able or -ible? The whole-word test',
                html: `<div class="la-rule">Cover the ending. Is a whole word left? → <b>-able</b>. Not a word? → <b>-ible</b>.</div>
                    <div class="la-cols"><div><h4>Whole word → -able</h4><p>comfort → comfort<b>able</b><br>enjoy → enjoy<b>able</b><br>depend → depend<b>able</b><br>break → break<b>able</b></p></div>
                    <div><h4>Not a word → -ible</h4><p>vis + <b>ible</b> → visible<br>poss + <b>ible</b> → possible<br>terr + <b>ible</b> → terrible<br>ed + <b>ible</b> → edible</p></div></div>
                    <p>A word that ends in <b>silent e</b> or <b>y</b> still counts as a whole word. Use -able and follow the suffix rules:</p>
                    <ul><li><b>Drop the e:</b> valu<s>e</s> → valuable, believ<s>e</s> → believable, ador<s>e</s> → adorable.</li>
                    <li><b>y → i:</b> rely → rel<b>i</b>able, vary → var<b>i</b>able, envy → env<b>i</b>able.</li>
                    <li><b>Keep the e after a soft c or g:</b> notic<b>e</b>able, chang<b>e</b>able, manag<b>e</b>able. (Without the e, “noticable” would say “noti-KAB-le.”)</li>
                    <li><b>Double</b> after a stressed short vowel: for-GET → forge<b>tt</b>able, re-GRET → regre<b>tt</b>able.</li></ul>
                    <div class="la-warn"><b>Exceptions to learn:</b> a whole word but <b>-ible</b>: <i>flexible, sensible, responsible, reversible, accessible</i>.
                    No whole word but <b>-able</b>: <i>probable, durable, vulnerable, inevitable</i>.</div>
                    <div class="la-tip"><b>Extra clue for grade 6:</b> if a related word ends in <b>-ion</b> (not -ation), the adjective usually takes <b>-ible</b>:
                    <i>digestion → digestible, permission → permissible, division → divisible</i>.</div>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li><b>Find the base word.</b> Say it out loud: <i>permission … permit</i>.</li>
                    <li><b>Look at its last letters.</b> t/te → -tion · d/de/se → -sion · ss/mit → -ssion · c/ics person → -cian.</li>
                    <li><b>For -ous and -able,</b> run the suffix checks: silent e? consonant + y? soft c or g? stressed short vowel?</li>
                    <li><b>No base word?</b> Use the whole-word test for -able/-ible, or learn the word by heart.</li></ol>
                    <table><tr><th>✗ Wrong</th><th>✓ Right</th><th>Why</th></tr>
                    <tr><td>musition</td><td>musician</td><td>person from <i>music</i> → -cian</td></tr>
                    <tr><td>decition</td><td>decision</td><td><i>decide</i> ends in de → -sion</td></tr>
                    <tr><td>permition</td><td>permission</td><td><i>permit</i> ends in mit → -ssion</td></tr>
                    <tr><td>famouse, fameous</td><td>famous</td><td>drop the e of <i>fame</i></td></tr>
                    <tr><td>comfortible</td><td>comfortable</td><td><i>comfort</i> is a whole word</td></tr>
                    <tr><td>noticable</td><td>noticeable</td><td>keep e after soft c</td></tr></table>
                    <div class="la-tip"><b>Study routine:</b> write the base word, then an arrow, then the long word, and circle the letters
                    that changed: <i>decide → deci<b>sion</b></i>.</div>`,
            },
        ],
        summary: [
            { topic: '“shun” endings', points: ['t/te → -tion: action, education', 'd/de/se → -sion: decision, confusion', 'ss/mit → -ssion: discussion, permission'] },
            { topic: '-cian', points: ['A person with a skill from a c/ics word', 'magic → magician, music → musician'] },
            { topic: '-ous', points: ['Drop e: famous · y → i: furious', 'Keep e after soft g: courageous', 'Learn: enormous, jealous, serious…'] },
            { topic: '-able / -ible', points: ['Whole word → -able: comfortable', 'No whole word → -ible: visible', 'Keep e after soft c/g: noticeable'] },
        ],
        examples: [
            { title: '-tion or -sion?', q: 'Turn <b>decide</b> into a noun.', steps: ['The base word is <i>decide</i>. It ends in <b>de</b>.', 'Base words ending in d, de or se take <b>-sion</b>.', 'Drop the <i>de</i>: deci + sion.'], answer: '<b>decision</b>' },
            { title: '-ssion', q: 'Turn <b>permit</b> into a noun.', steps: ['<i>permit</i> ends in <b>mit</b>.', 'mit words take <b>-ssion</b>: drop the t and add -ssion.', 'permi + ssion.'], answer: '<b>permission</b>' },
            { title: 'A person: -cian', q: 'Write the word for a person who fixes electric wires (from <b>electric</b>).', steps: ['It names a <b>person</b> with a skill.', 'The base word <i>electric</i> ends in <b>c</b>.', 'Keep the c and add -ian: electri<b>c</b> + ian.'], answer: '<b>electrician</b>' },
            { title: 'Adding -ous', q: 'Add -ous to <b>fury</b> and to <b>courage</b>.', steps: ['<i>fury</i> ends in a consonant + y, so change y to i: furi + ous → <i>furious</i>.', '<i>courage</i> ends in a soft g + e. Keep the e so the g stays soft: <i>courageous</i>.'], answer: '<b>furious, courageous</b>' },
            { title: '-able or -ible?', q: 'Finish the words: <b>depend___</b> and <b>vis___</b>.', steps: ['Cover the ending of <i>depend___</i>: <i>depend</i> is a whole word → <b>-able</b>.', 'Cover the ending of <i>vis___</i>: <i>vis</i> is not a word → <b>-ible</b>.'], answer: '<b>dependable, visible</b>' },
            { title: 'Keep the e', q: 'Add -able to <b>notice</b>.', steps: ['<i>notice</i> is a whole word, so use -able.', 'It ends in <b>ce</b>. If you drop the e, the c before a would say /k/.', 'Keep the e: notic<b>e</b>able.'], answer: '<b>noticeable</b>' },
            { title: 'Proofread', q: 'Find and fix the mistake: “The musition gave a tremendous performance.”', steps: ['<i>tremendous</i> is correct (-ous).', '<i>musition</i> names a person from <i>music</i>, which ends in c.', 'A person from a c word takes <b>-cian</b>.'], answer: '<b>musition → musician</b>' },
        ],
        practice: [
            {
                id: 'shun-ending', name: 'Which “shun” ending?', level: 1,
                directions: 'Look at the base word. Circle the ending that finishes the word.',
                gen(rng) {
                    const w = pickFam(rng, SHUN);
                    const f = FAM[w];
                    const end = f === 'ssion' ? 'ssion' : f === 'cian' ? 'cian' : w.slice(-4);
                    const stem = w.slice(0, -end.length);
                    return {
                        q: `${b(BASE[w])} → ${stem}<b>___</b>`,
                        ans: LA.mc(null, '-' + end, ['-tion', '-sion', '-ssion', '-cian'], { keepOrder: true }),
                        hint: hintFor(w),
                        sol: `${why(w)} → <b>${w}</b>`,
                    };
                },
            },
            {
                id: 'able-ible', name: '-able or -ible?', level: 1,
                directions: 'Cover the ending. Is a whole word left? Circle -able or -ible.',
                gen(rng) {
                    const w = pickFam(rng, ['able_add', 'ible_root']);
                    const stem = w.slice(0, -4);
                    return {
                        q: `${b(stem)}<b>___</b>`,
                        ans: LA.mc(null, '-' + w.slice(-4), ['-able', '-ible'], { keepOrder: true }),
                        hint: `Is <i>${stem}</i> a whole word by itself?`,
                        sol: `${why(w)} → <b>${w}</b>`,
                    };
                },
            },
            {
                id: 'which-rule', name: 'What do you do to the base word?', level: 1,
                directions: 'What do you do to the base word before you add the ending? Circle the letter.',
                gen(rng) {
                    const w = pickFam(rng, ['ous_add', 'able_add', 'ous_e', 'able_e', 'ous_y', 'able_y', 'ous_ge', 'able_ce', 'able_ce', 'able_dbl']);
                    const f = FAM[w];
                    const end = type(f) === 'ous' ? 'ous' : 'able';
                    return {
                        q: `To add <b>-${end}</b> to <b>${BASE[w]}</b>, what do you do?`,
                        ans: LA.mc(null, STEP_CHOICES[STEP[f]], STEP_CHOICES, { keepOrder: true }),
                        hint: hintFor(w),
                        sol: `${why(w)} → <b>${w}</b>`,
                    };
                },
            },
            {
                id: 'make-noun', name: 'Make the noun', level: 2,
                directions: 'Change each word into a noun ending in -tion, -sion or -ssion. Write the noun.',
                gen(rng) {
                    const w = pickFam(rng, ['tion', 'ation', 'sion', 'sion', 'ssion']);
                    return { q: `${b(BASE[w])} →`, ans: LA.text(w), hint: hintFor(w), sol: why(w) };
                },
            },
            {
                id: 'person', name: 'Name the person (-cian)', level: 2,
                directions: 'Write the word for the person. It ends in -cian.',
                gen(rng) {
                    const w = rng.pick(words(['cian']));
                    const hint = `Keep the <b>c</b> from <i>${BASE[w]}</i> and add the person ending.`;
                    // Two kinds of item: from a definition, or in a sentence.
                    const x = ONE.find(y => lower(y.words[0]) === w);
                    if (x && rng.bool()) {
                        return { q: `${fill(x, () => LA.blank)} (a person, from <b>${BASE[w]}</b>)`, ans: LA.text(keepCap(x.words[0], w)), hint, sol: why(w), topic: 'cian-' + w };
                    }
                    return { q: `${LA.cap(PERSON[w])} (from <b>${BASE[w]}</b>):`, ans: LA.text(w), hint, sol: why(w), topic: 'cian-' + w };
                },
            },
            {
                id: 'add-ous', name: 'Add -ous', level: 2,
                directions: 'Add -ous to each word. Write the new word.',
                gen(rng) {
                    const w = pickFam(rng, OUS);
                    return { q: `${b(BASE[w])} + ous =`, ans: LA.text(w), hint: hintFor(w), sol: why(w) };
                },
            },
            {
                id: 'add-able', name: 'Add -able', level: 2,
                directions: 'Add -able to each word. Write the new word.',
                gen(rng) {
                    const w = pickFam(rng, ABLE);
                    return { q: `${b(BASE[w])} + able =`, ans: LA.text(w), hint: hintFor(w), sol: why(w) };
                },
            },
            {
                id: 'choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    const w = rng.pick(Object.keys(FAM));
                    const wrong = rng.sample(mistakes(w), 2);
                    return {
                        q: BASE[w] ? `Which spelling is correct? (base word: <i>${BASE[w]}</i>)` : 'Which spelling is correct?',
                        ans: LA.mc(rng, w, wrong, { inline: true }),
                        hint: hintFor(w),
                        sol: why(w),
                    };
                },
            },
            {
                id: 'sentence', name: 'Complete the sentence', level: 2,
                directions: 'Change the word in ( ) as shown, and write it to complete the sentence.',
                gen(rng) {
                    const x = rng.pick(ONE_A.filter(y => BASE[lower(y.words[0])]));
                    const w = lower(x.words[0]);
                    return {
                        q: `${fill(x, () => LA.blank)} (${label(w)})`,
                        ans: LA.text(keepCap(x.words[0], w)),
                        hint: hintFor(w),
                        sol: why(w),
                    };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const w = rng.pick(Object.keys(FAM));
                    return {
                        q: `🔊 Press <b>Listen</b> and spell the word you hear.${BASE[w] ? ` (Base word: <b>${BASE[w]}</b>)` : ''}`,
                        say: w, ans: LA.text(w), hint: hintFor(w), sol: why(w),
                    };
                },
            },
            {
                id: 'explain', name: 'Explain the spelling', level: 3,
                directions: 'Which clue explains the spelling? Circle the letter.',
                gen(rng) {
                    const w = rng.pick(Object.keys(FAM).filter(k => FAM[k] !== 'ous_none'));
                    const f = FAM[w], t = type(f);
                    // Leave out clues that are also partly true for this word (an -ate word like "creation" also says "AY-shun").
                    const clash = { tion: ['ation'], ation: ['tion'], ssion: ['tion'], able_e: ['able_add'], able_y: ['able_add'], able_ce: ['able_add'], able_dbl: ['able_add'], ible_word: ['able_add'], able_none: ['ible_root'] }[f] || [];
                    const pool = Object.keys(CLUE).filter(k => k !== f && k !== 'ous_none' && type(k) === t && !clash.includes(k));
                    const q = t === 'shun' ? `Why does ${b(w)} end in <b>-${ending(w)}</b>?`
                        : BASE[w] ? `Why is ${b(w)} spelled this way? (${BASE[w]} + ${ending(w)})` : `Why does ${b(w)} end in <b>-${ending(w)}</b>?`;
                    return {
                        q,
                        ans: LA.mc(rng, CLUE[f], rng.sample(pool, 2).map(k => CLUE[k])),
                        hint: hintFor(w),
                        sol: why(w),
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word in each sentence is misspelled. Find it and write it correctly.',
                gen(rng) {
                    const x = rng.pick(ONE_B);
                    const w = lower(x.words[0]);
                    const bad = keepCap(x.words[0], rng.pick(mistakes(w)));
                    return {
                        q: `“${fill(x, () => bad)}”`,
                        ans: LA.text(keepCap(x.words[0], w)),
                        hint: 'Look closely at the long words with tricky endings. Find each base word.',
                        sol: `<b>${bad}</b> should be <b>${keepCap(x.words[0], w)}</b>. ${why(w)}`,
                    };
                },
            },
            {
                id: 'fix-two', name: 'Fix two mistakes', level: 3,
                directions: 'Two words in each sentence are misspelled. Write them correctly, in order, separated by a comma.',
                gen(rng) {
                    const x = rng.pick(MULTI);
                    const pick = rng.sample(x.words.map((_, i) => i), 2).sort((a, c) => a - c);
                    const bad = {};
                    for (const k of pick) bad[k] = keepCap(x.words[k], rng.pick(mistakes(lower(x.words[k]))));
                    return {
                        q: `“${fill(x, (k, w) => (k in bad ? bad[k] : w))}”`,
                        ans: LA.seq(pick.map(k => x.words[k])),
                        hint: 'Check every long word with a -tion/-sion/-cian, -ous or -able/-ible ending.',
                        sol: pick.map(k => `<b>${bad[k]}</b> → <b>${x.words[k]}</b>: ${RULE[FAM[lower(x.words[k])]]}`).join(' '),
                    };
                },
            },
        ],
        assignment: [['shun-ending', 5], ['able-ible', 5], ['which-rule', 4], ['make-noun', 5], ['person', 2], ['add-ous', 4], ['add-able', 4], ['choose', 4], ['sentence', 4], ['explain', 4], ['proofread', 5], ['fix-two', 3]],
    });
})();
