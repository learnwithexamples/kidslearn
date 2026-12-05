/* Spelling · Step 2 · R-Controlled Vowels & Diphthongs. */
(function () {
    'use strict';

    // ── Word lists, one per spelling pattern. Words that hold two of these sounds (corner, farmer,
    //    burger, airport, flower) are left out so every question has one clear answer. ──
    const W = {
        ar: ['car', 'star', 'park', 'farm', 'smart', 'garden', 'jar', 'bar', 'far', 'hard', 'card', 'yard', 'dark', 'bark', 'shark',
            'spark', 'cart', 'part', 'art', 'arm', 'harm', 'charm', 'barn', 'yarn', 'march', 'large', 'sharp', 'scarf', 'start',
            'chart', 'party', 'market', 'carpet', 'cartoon', 'marble', 'harvest', 'apart', 'alarm', 'guitar', 'target', 'garlic',
            'arch', 'starve', 'sparkle', 'artist'],
        or: ['horn', 'storm', 'short', 'fork', 'corn', 'born', 'torn', 'north', 'horse', 'sport', 'cord', 'form', 'porch', 'torch',
            'stork', 'thorn', 'morning', 'forty', 'story', 'normal', 'popcorn', 'acorn', 'forest', 'report', 'tornado', 'uniform',
            'orbit', 'organ', 'fort', 'snort', 'sort', 'cork', 'pork'],
        ore: ['more', 'shore', 'store', 'score', 'snore', 'core', 'bore', 'chore', 'wore', 'tore', 'before', 'explore', 'ignore',
            'adore', 'swore', 'sore'],
        oar: ['roar', 'board', 'soar', 'boar', 'oar', 'coarse', 'hoarse', 'keyboard', 'aboard'],
        er: ['her', 'verb', 'fern', 'herd', 'term', 'perch', 'clerk', 'jerk', 'nerve', 'serve', 'person', 'perfect', 'germ', 'stern',
            'mermaid', 'concert', 'expert', 'alert', 'insert', 'herself', 'nervous', 'certain', 'servant'],
        er_end: ['after', 'under', 'sister', 'winter', 'summer', 'butter', 'letter', 'ladder', 'paper', 'river', 'finger', 'monster',
            'spider', 'number', 'silver', 'dinner', 'hammer', 'never', 'other', 'mother', 'father', 'brother', 'water', 'over',
            'better', 'thunder', 'slipper', 'zipper', 'supper', 'chapter'],
        ir: ['bird', 'girl', 'first', 'shirt', 'third', 'dirt', 'skirt', 'stir', 'sir', 'firm', 'birth', 'thirst', 'thirsty',
            'thirty', 'circle', 'circus', 'squirt', 'swirl', 'twirl', 'whirl', 'chirp', 'smirk', 'confirm', 'dirty', 'birch'],
        ur: ['turn', 'nurse', 'burn', 'hurt', 'fur', 'curl', 'church', 'purse', 'purple', 'burst', 'turtle', 'surf', 'curb', 'blur',
            'slurp', 'return', 'turkey', 'curtain', 'hurl', 'spur', 'lurk', 'turnip', 'disturb', 'curly'],
        ear_er: ['earn', 'learn', 'early', 'earth', 'heard', 'pearl', 'search', 'yearn', 'research', 'rehearse', 'earnest'],
        air: ['chair', 'hair', 'fair', 'pair', 'stair', 'air', 'repair', 'dairy', 'fairy', 'haircut', 'upstairs', 'despair'],
        are: ['care', 'share', 'scare', 'stare', 'bare', 'dare', 'rare', 'square', 'glare', 'spare', 'flare', 'hare', 'aware',
            'compare', 'prepare', 'beware', 'fare', 'mare'],
        ear_air: ['bear', 'pear', 'wear', 'swear', 'underwear'],
        eer: ['deer', 'cheer', 'steer', 'sneer', 'peer', 'engineer', 'volunteer', 'pioneer', 'jeer'],
        ear_eer: ['year', 'hear', 'clear', 'near', 'fear', 'dear', 'gear', 'ear', 'spear', 'beard', 'rear', 'smear', 'appear',
            'disappear', 'nearby', 'nearly', 'fearful', 'earring', 'shear'],
        oi: ['coin', 'boil', 'soil', 'oil', 'join', 'point', 'noise', 'voice', 'choice', 'spoil', 'foil', 'coil', 'moist', 'joint',
            'avoid', 'broil', 'toilet', 'poison', 'hoist', 'noisy'],
        oy: ['boy', 'toy', 'joy', 'enjoy', 'soy', 'annoy', 'destroy', 'employ', 'ahoy', 'decoy', 'royal', 'loyal', 'oyster', 'voyage'],
        ou: ['cloud', 'house', 'mouse', 'round', 'sound', 'found', 'ground', 'shout', 'mouth', 'south', 'loud', 'proud', 'count',
            'couch', 'pouch', 'out', 'scout', 'sprout', 'trout', 'bounce', 'pound', 'mount', 'spout', 'sour', 'around', 'about',
            'blouse', 'amount', 'mound', 'hound', 'snout', 'stout', 'grouch', 'slouch', 'outside'],
        ow: ['cow', 'now', 'how', 'wow', 'plow', 'brown', 'town', 'crown', 'down', 'gown', 'clown', 'frown', 'drown', 'owl', 'howl',
            'growl', 'prowl', 'crowd', 'towel', 'vowel', 'allow', 'powder', 'chowder'],
    };
    for (const k in W) W[k] = [...new Set(W[k])];

    const DISP = { er_end: 'er', ear_er: 'ear', ear_air: 'ear', ear_eer: 'ear' };
    const disp = p => DISP[p] || p;
    const SOUND = {
        ar: { name: '/ar/ as in <i>car</i>', ex: 'car', pats: ['ar'] },
        or: { name: '/or/ as in <i>corn</i>', ex: 'corn', pats: ['or', 'ore', 'oar'] },
        er: { name: '/er/ as in <i>her</i>', ex: 'her', pats: ['er', 'er_end', 'ir', 'ur', 'ear_er'] },
        air: { name: '/air/ as in <i>chair</i>', ex: 'chair', pats: ['air', 'are', 'ear_air'] },
        eer: { name: '/eer/ as in <i>deer</i>', ex: 'deer', pats: ['eer', 'ear_eer'] },
        oi: { name: '/oi/ as in <i>coin</i>', ex: 'coin', pats: ['oi', 'oy'] },
        ou: { name: '/ou/ as in <i>cloud</i>', ex: 'cloud', pats: ['ou', 'ow'] },
    };
    const SOUND_OF = {};
    for (const s in SOUND) for (const p of SOUND[s].pats) SOUND_OF[p] = s;
    const PAT_OF = {};
    for (const p in W) for (const w of W[p]) PAT_OF[w] = p;
    const ALL = Object.keys(PAT_OF);
    const choicesFor = s => [...new Set(SOUND[s].pats.map(disp))];
    const plain = s => s.replace(/<[^>]+>/g, '');

    // Split a word around its spelling pattern: pre + [pattern] + post.
    function parts(w, p) {
        const t = disp(p);
        const i = (p === 'er_end' || p === 'ow' || p === 'oy' || p === 'ore' || p === 'are') ? w.lastIndexOf(t) : w.indexOf(t);
        return { pre: w.slice(0, i), post: w.slice(i + t.length) };
    }
    function frame(w, p) {
        const { pre, post } = parts(w, p);
        return `${pre} ${disp(p).split('').map(() => '_').join(' ')} ${post}`.trim();
    }

    // Accept the whole word, or just the missing letters (oi, ear …).
    const fillAns = (w, p) => LA.text(w, [w, disp(p)]);

    // Real words a respelling might make (never offered as "wrong"); the last group was found with a dictionary check.
    const REAL = new Set(['born', 'barn', 'cor', 'bored', 'bord', 'moor', 'mor', 'tor', 'boor', 'poor', 'pour', 'four', 'for', 'fore',
        'your', 'tour', 'sour', 'our', 'hour', 'or', 'ore', 'oar', 'core', 'corps', 'cord', 'chord', 'horse', 'hoarse', 'course',
        'coarse', 'court', 'sort', 'sore', 'soar', 'sword', 'board', 'roar', 'rower', 'boar', 'bore', 'store', 'stork', 'shore',
        'sure', 'fir', 'fur', 'firm', 'term', 'turn', 'tern', 'earn', 'urn', 'heard', 'herd', 'hurd', 'bird', 'burd', 'beard',
        'berth', 'birth', 'pearl', 'purl', 'earl', 'curl', 'girl', 'whirl', 'whorl', 'were', 'wear', 'where', 'ware', 'bare', 'bear',
        'pair', 'pare', 'pear', 'stair', 'stare', 'hair', 'hare', 'here', 'hear', 'heir', 'fair', 'fare', 'air', 'are', 'ere', 'err',
        'dare', 'dear', 'deer', 'rare', 'rear', 'mare', 'mere', 'mayor', 'flair', 'flare', 'glare', 'spare', 'spear', 'sphere',
        'cheer', 'chair', 'cere', 'peer', 'pier', 'tier', 'tear', 'gear', 'jeer', 'steer', 'stair', 'sneer', 'clear', 'near', 'fear',
        'year', 'ear', 'smear', 'sere', 'seer', 'sear', 'coin', 'con', 'boil', 'oil', 'oy', 'boy', 'buoy', 'toy', 'toi', 'joy',
        'soy', 'loyal', 'royal', 'cloud', 'clod', 'moose', 'mouse', 'mows', 'loud', 'lewd', 'allowed', 'aloud', 'foul', 'fowl',
        'found', 'sound', 'round', 'pound', 'how', 'now', 'cow', 'wow', 'plow', 'plough', 'bow', 'bough', 'sow', 'town',
        'down', 'gown', 'owl', 'howl', 'growl', 'crown', 'brown', 'drown', 'frown', 'clown', 'prowl', 'crowd', 'flower', 'flour',
        'tower', 'shower', 'towel', 'vowel', 'scout', 'shout', 'snout', 'out', 'pout', 'spout', 'about', 'stout', 'count', 'mount',
        'house', 'blouse', 'bounce', 'trout', 'proud', 'prod', 'couch', 'pouch', 'mouth', 'south', 'sprout', 'grouch', 'slouch',
        'amount', 'mound', 'hound', 'ground', 'around', 'outside', 'were', 'curd', 'cured', 'pure', 'cure', 'lure', 'fir', 'sir',
        'stir', 'blur', 'spur', 'her', 'purr', 'person', 'parson', 'perch', 'porch', 'purse', 'parse', 'verse', 'worse', 'nurse',
        'nerve', 'serve', 'swerve', 'surf', 'serf', 'smirk', 'jerk', 'jerky', 'clerk', 'lurk', 'lark', 'hurl', 'curb', 'herb',
        'verb', 'germ', 'fern', 'stern', 'learn', 'yearn', 'yarn', 'search', 'birch', 'church', 'chirp', 'third', 'shirt', 'skirt',
        'squirt', 'dirt', 'dirty', 'thirty', 'thirsty', 'first', 'burst', 'thirst', 'worst', 'earth', 'early', 'curly', 'surly',
        'hurt', 'heart', 'burn', 'bern', 'turnip', 'purple', 'turtle', 'certain', 'curtain', 'insert', 'alert', 'expert', 'concert',
        'converse', 'research', 'rehearse', 'hearse', 'herself', 'nervous', 'servant', 'perfect', 'confirm', 'circle', 'circus',
        'return', 'disturb', 'turkey', 'mermaid',
        'otter', 'udder', 'odder', 'litter', 'latter', 'lighter', 'ladder', 'leader', 'liter', 'filter', 'over', 'ever',
        'never', 'river', 'rover', 'liver', 'silver', 'sliver', 'sister', 'mister', 'monster', 'water', 'waiter', 'butter', 'batter',
        'better', 'bitter', 'hammer', 'summer', 'simmer', 'dinner', 'diner', 'supper', 'super', 'slipper', 'zipper', 'paper', 'piper',
        'spider', 'finger', 'number', 'winter', 'under', 'after', 'other', 'mother', 'father', 'brother', 'thunder', 'chapter',
        'feather', 'odor', 'motor', 'lever', 'paper',
        'board', 'bard', 'bored', 'chore', 'shore', 'snore', 'swore', 'tore', 'torn', 'worn', 'wore', 'war', 'warn', 'adore', 'adorn',
        'ignore', 'explore', 'before', 'score', 'scour', 'scar', 'store', 'star', 'more', 'mere', 'core', 'cor', 'fort', 'forte', 'port',
        'sport', 'snort', 'short', 'shorn', 'horn', 'thorn', 'form', 'storm', 'fork', 'cork', 'pork', 'torch', 'stork', 'north',
        'forty', 'story', 'storey', 'normal', 'organ', 'orbit', 'acorn', 'forest', 'report', 'popcorn', 'uniform', 'tornado',
        'morning', 'mourning', 'keyboard', 'aboard', 'abroad', 'soar', 'boor', 'oar', 'roar', 'roor',
        'beer', 'bier', 'pier', 'deer', 'dear', 'here', 'year', 'gear', 'fear', 'rear', 
        'spear', 'smear', 'appear', 'nearby', 'engineer', 'volunteer', 'pioneer', 'cere',
        'air', 'ere', 'aer', 'dairy', 'diary', 'dary', 'fairy', 'ferry', 'fary', 'hare', 'hair', 'haircut', 'repair', 'despair',
        'aware', 'compare', 'prepare', 'beware', 'square', 'swear', 'sware', 'pear', 'pair', 'wear', 'scare', 'share',
        'shear', 'sheer', 'stare', 'stair', 'stear', 'steer', 'cheer', 'chair', 'sneer', 'snare',
        'coy', 'join', 'joy', 'oyl', 'point', 'pint', 'noise', 'noose', 'nose', 'voice', 'vice', 'choice', 'choose', 'spoil', 'spool',
        'foil', 'fool', 'coil', 'cool', 'cowl', 'moist', 'most', 'joint', 'avoid', 'broil', 'toilet', 'poison', 'hoist', 'host', 'noisy',
        'toy', 'boy', 'enjoy', 'annoy', 'destroy', 'employ', 'ahoy', 'decoy', 'royal', 'oyster', 'voyage',
        'wou', 
        'loud',
        'shot', 'shoot', 'sot', 'soot', 'trot', 'pond', 'mound', 'mond', 'cot', 'coat', 'bound', 'pod', 'mont',
        'faery', 'deary', 'borne', 'dier', 'spier', 'rier',
        'chare', 'stere', 'compere', 'employe', 'blear', 'corse', 'bourn', 'stour', 'perse', 'bor', 'glair', 'bourd']);
    for (const w of ALL) REAL.add(w);

    // Wrong spellings real students write: another spelling of the same sound.
    function misspell(w) {
        const p = PAT_OF[w];
        const { pre, post } = parts(w, p);
        const end = post === '';
        const single = /^[^aeiouy]$/.test(post);
        const out = {
            ar: [],
            or: [pre + 'oar' + post, pre + 'our' + post, single ? pre + 'or' + post + 'e' : null],
            ore: [pre + 'or', pre + 'oar', pre + 'our'],
            oar: [pre + 'or' + post, end ? pre + 'ore' : pre + 'or' + post + 'e', pre + 'our' + post],
            er: [pre + 'ir' + post, pre + 'ur' + post, pre + 'ear' + post],
            er_end: [pre + 'ir', pre + 'ur', pre + 'ar'],
            ir: [pre + 'er' + post, pre + 'ur' + post, pre + 'ear' + post],
            ur: [pre + 'er' + post, pre + 'ir' + post, pre + 'ear' + post],
            ear_er: [pre + 'er' + post, pre + 'ir' + post, pre + 'ur' + post],
            air: [end ? pre + 'are' : null, pre + 'ear' + post, end ? pre + 'ere' : null, pre + 'aer' + post],
            are: [pre + 'air', pre + 'ear', pre + 'ere'],
            ear_air: [pre + 'air' + post, end ? pre + 'are' : null],
            eer: [pre + 'ear' + post, end ? pre + 'ere' : null, pre + 'ier' + post],
            ear_eer: [pre + 'eer' + post, end ? pre + 'ere' : null, pre + 'ier' + post],
            oi: [pre + 'oy' + post],
            oy: [pre + 'oi' + post, end ? pre + 'oye' : null],
            ou: [pre + 'ow' + post],
            ow: [pre + 'ou' + post],
        }[p];
        return [...new Set(out.filter(x => x && x.length > 2 && x !== w && !REAL.has(x)))];
    }
    const CHOOSABLE = ALL.filter(w => w.length > 3 && misspell(w).length >= 1);

    // ── Why each spelling is right ──
    const WHY = {
        ar: '/ar/ is almost always spelled ar.',
        or: 'or is the usual spelling of /or/ before another consonant.',
        ore: 'ore spells /or/ at the <b>end</b> of a word.',
        oar: 'A few words spell /or/ with oar (roar, board, oar). Learn them by heart.',
        er: 'This word spells /er/ with er. There is no rule for er, ir and ur — learn the word.',
        er_end: 'At the <b>end</b> of a longer word, /er/ is usually spelled er.',
        ir: 'This word spells /er/ with ir. There is no rule for er, ir and ur — learn the word.',
        ur: 'This word spells /er/ with ur. There is no rule for er, ir and ur — learn the word.',
        ear_er: 'This word spells /er/ with ear, like <i>learn</i> and <i>earth</i>. Learn the ear words by heart.',
        air: 'air spells /air/, usually at the end of a short word or before another letter.',
        are: 'are spells /air/ at the <b>end</b> of a word.',
        ear_air: 'Only a few words spell /air/ with ear: bear, pear, wear, swear.',
        eer: 'This word spells /eer/ with eer. Learn which words use eer and which use ear.',
        ear_eer: 'This word spells /eer/ with ear. Learn which words use ear and which use eer.',
        oi: 'oi spells /oi/ in the <b>middle</b> of a word.',
        oy: 'oy spells /oi/ at the <b>end</b> of a word or syllable.',
        ou: 'ou spells /ou/ in the <b>middle</b> of a word.',
        ow: 'ow spells /ou/ at the <b>end</b> of a word or before a final n or l (town, owl).',
    };
    const why = w => `<b>${w}</b> uses <b>${disp(PAT_OF[w])}</b>. ${WHY[PAT_OF[w]]}`;

    // Clues that pin down one word.
    const CLUE = {
        car: 'you ride in it on the road', star: 'it twinkles in the night sky', farm: 'a place with barns, cows and tractors',
        barn: 'a big farm building for animals', jar: 'a glass container with a lid', shark: 'a big fish with sharp teeth',
        yarn: 'thread for knitting a sweater', scarf: 'you wrap it around your neck when it is cold', park: 'a green place with swings and slides',
        arm: 'the part of your body between your shoulder and your hand', card: 'you send one on a birthday', dark: 'with no light at all',
        garden: 'where flowers and vegetables grow',
        horn: 'a car honks it', fork: 'you eat with it, next to the knife', corn: 'yellow kernels on a cob', storm: 'wind, rain and thunder',
        horse: 'an animal you can ride', north: 'the direction at the top of a map', thorn: 'a sharp point on a rose stem',
        short: 'the opposite of tall', popcorn: 'a snack that pops when you heat it', acorn: 'the nut of an oak tree',
        more: 'the opposite of less', shore: 'the land at the edge of the sea', store: 'a shop', snore: 'a noisy sound some people make while sleeping',
        score: 'the points in a game', chore: 'a job you do at home, like taking out the trash',
        roar: 'the loud sound a lion makes', board: 'a flat piece of wood', oar: 'you row a boat with it', soar: 'to fly high in the sky',
        fern: 'a leafy green plant that grows in the shade', herd: 'a big group of cows', germ: 'a tiny living thing that can make you sick',
        verb: 'an action word, like <i>run</i>', perch: 'the bar a bird sits on',
        bird: 'an animal with feathers and wings', girl: 'a young lady', shirt: 'clothing with sleeves and buttons', dirt: 'soil or mud',
        skirt: 'clothing that hangs from the waist', first: 'number one in a race', third: 'the one after second', circle: 'a round shape',
        thirsty: 'needing a drink',
        turn: 'to go around', nurse: 'a person who cares for sick people', burn: 'what fire can do to your skin', fur: 'the soft hair on a cat',
        church: 'a building where people pray', purse: 'a small bag for money', purple: 'the color of grape juice',
        turtle: 'a slow animal with a shell', hurt: 'to feel pain',
        earth: 'the planet we live on', learn: 'what you do at school', pearl: 'a shiny white gem found in an oyster', early: 'before the usual time',
        sister: 'a girl who has the same parents as you', winter: 'the coldest season', water: 'you drink it when you are thirsty',
        spider: 'it has eight legs and spins a web', paper: 'you write on it', river: 'water that flows to the sea',
        chair: 'you sit on it', hair: 'it grows on your head', pair: 'two of something, like socks', stair: 'one step of a staircase',
        air: 'what you breathe', fairy: 'a tiny magical creature with wings',
        care: 'to look after someone', share: 'to let others have some too', scare: 'to make someone afraid',
        square: 'a shape with four equal sides', hare: 'an animal like a big rabbit',
        bear: 'a big furry animal that sleeps all winter', pear: 'a fruit that is round at the bottom', wear: 'to have clothes on',
        deer: 'an animal with antlers', cheer: 'to shout "Hooray!"', steer: 'to make a car go the right way',
        year: 'twelve months', ear: 'you hear with it', beard: 'hair on a man\'s chin', spear: 'a long pointed stick', near: 'close by',
        clear: 'easy to see through, like glass',
        coin: 'a round piece of money', oil: 'a slippery liquid for cooking', soil: 'dirt that plants grow in', boil: 'to heat water until it bubbles',
        point: 'the sharp end of a pencil', noise: 'a loud sound', voice: 'the sound you make when you talk or sing', toilet: 'you flush it',
        boy: 'a young man', toy: 'something to play with', joy: 'great happiness', oyster: 'a sea animal that can make a pearl',
        cloud: 'white and puffy, up in the sky', house: 'a home', mouse: 'a small animal that squeaks', mouth: 'you eat and talk with it',
        south: 'the opposite of north', round: 'shaped like a ball', couch: 'a long soft seat', shout: 'to yell',
        ground: 'the land you walk on outside',
        cow: 'a farm animal that gives milk', owl: 'a bird that hoots at night', crown: 'a king wears it', clown: 'a funny person at the circus',
        towel: 'you dry off with it after a bath', brown: 'the color of chocolate', town: 'a small city', growl: 'the sound an angry dog makes',
        crowd: 'a big group of people',
    };
    const CLUE_WORDS = Object.keys(CLUE);
    for (const w of CLUE_WORDS) if (!PAT_OF[w]) throw new Error('clue word not in a list: ' + w);

    // Position drill: oi (middle) vs oy (end); ou (middle) vs ow (end, or before a final n or l).
    const POS = {
        oi: [...W.oi, ...W.oy.filter(w => /oy$/.test(w))],
        ou: [...W.ou.filter(w => !/ou[nl]$/.test(w) && w !== 'outside'), ...W.ow.filter(w => /ow[nl]?$/.test(w))],
    };

    // Sentences with target words in { } (words not in the lists are shown as they are).
    const SENT = [
        'A {shark} swam near the {shore}.', 'The {girl} wore a {purple} {shirt}.', 'We saw a {deer} in the {forest}.',
        'Please {share} your {popcorn} with me.', 'The {farm} had a big red {barn}.', 'A {storm} is coming from the {north}.',
        'The {nurse} put a bandage on my {arm}.', 'I {heard} a loud {noise} in the {yard}.', 'The {boy} found a shiny {coin} on the {ground}.',
        'A {mouse} ran into our {house}.', 'The {crowd} began to {cheer}.', 'Dad will {boil} the {corn} for dinner.',
        'The {clown} had a funny {voice}.', 'A {brown} {owl} sat in the old {barn}.', 'We went to the {store} to buy a {pear}.',
        'Take {care} not to {burn} your hand.', 'Can you {hear} the {thunder}?', 'My {sister} has {short} {hair}.',
        'The {first} snow fell in {early} {winter}.', 'Please {turn} off the {water}.', 'We heard a tiger {roar} at the {park}.',
        'I {enjoy} playing my {guitar}.', 'The {cow} stood in the {dirty} {barn}.', 'We ate {popcorn} at the county {fair}.',
        'Put a {fork} next to each {person}\'s plate.', 'A {spider} spun a web on the {porch}.', 'The {turtle} crawled out of the {dirt}.',
        'We {learn} about the {earth} in class.', 'Mom bought a new {purse} at the {market}.', 'The kids sat in a {circle} on the {carpet}.',
        'It is not polite to {stare}.', 'A {bird} built a nest on our {porch}.', 'The puppy has soft, {dark} {fur}.',
        'Wear a {scarf} and a hat in the {storm}.', 'The {horse} trotted around the {yard}.', 'My {mouth} felt {sore} after the dentist.',
        'The {clown} sat {near} me.', 'Can you {point} to the {south}?', 'The {pearl} was {round} and white.',
        'Help me {sort} the {toy} box.', 'The {fern} grew in rich {soil}.', 'A {cloud} hid the {star}.',
        'I {heard} the {thunder} and ran {outside}.', 'Please {shout} if you need {more} help.', 'My {mother} grew a {garden} of herbs.',
        'A {spark} lit the {torch}.', 'The {bear} ate berries in the {forest}.', 'This {year} I want to {learn} to {surf}.',
        'Do not {pour} {oil} on the {floor}.', 'The {third} {girl} in line has {curly} {hair}.', 'We {found} a {round} rock by the {river}.',
        'Sit in the {chair} and {count} to {thirty}.', 'Dad wore a {crown} at the {party}.', 'The {squirrel} ran {down} the tree.',
    ];
    const isSlot = w => !!PAT_OF[w] && misspell(w).length > 0;
    const fillS = (s, fn) => s.replace(/\{(\w+)\}/g, (_, w) => fn(w));
    const SLOTS = [];
    SENT.forEach((s, si) => { [...s.matchAll(/\{(\w+)\}/g)].forEach((m, k) => { if (isSlot(m[1])) SLOTS.push([si, k, m[1]]); }); });

    // Sound-alike pairs.
    const HOMO = [
        ['She brushed her long ___.', 'hair', 'hare'], ['A ___ looks like a big rabbit with long ears.', 'hare', 'hair'],
        ['I need a new ___ of socks.', 'pair', 'pear'], ['I ate a sweet, juicy ___.', 'pear', 'pair'],
        ['Sit on the bottom ___ and tie your shoes.', 'stair', 'stare'], ['It is rude to ___ at people.', 'stare', 'stair'],
        ['We rode the Ferris wheel at the ___.', 'fair', 'fare'], ['The bus ___ is two dollars.', 'fare', 'fair'],
        ['A brown ___ caught a fish in the river.', 'bear', 'bare'], ['Don\'t walk on the hot sand with ___ feet.', 'bare', 'bear'],
        ['Can you ___ the birds singing?', 'hear', 'here'], ['Please put your bag over ___.', 'here', 'hear'],
        ['A ___ ran into the woods.', 'deer', 'dear'], ['She began her letter with "___ Grandma."', 'Dear', 'Deer'],
        ['She rode a ___ at the farm.', 'horse', 'hoarse'], ['After cheering all game, my voice was ___.', 'hoarse', 'horse'],
        ['The teacher wrote on the ___.', 'board', 'bored'], ['I was ___ because it rained all day.', 'bored', 'board'],
        ['This present is ___ you.', 'for', 'four'], ['A dog has ___ legs.', 'four', 'for'],
        ['My legs were ___ after the long race.', 'sore', 'soar'], ['Eagles ___ high above the hills.', 'soar', 'sore'],
        ['A ___ tree stays green all winter.', 'fir', 'fur'], ['The kitten has soft, fluffy ___.', 'fur', 'fir'],
        ['I ___ a strange noise outside.', 'heard', 'herd'], ['A ___ of cows walked across the field.', 'herd', 'heard'],
        ['Mix the ___ and eggs to make bread.', 'flour', 'flower'], ['A bee landed on the red ___.', 'flower', 'flour'],
        ['This is ___ house.', 'our', 'hour'], ['The movie lasted one ___.', 'hour', 'our'],
        ['She ___ her red boots to school.', 'wore', 'war'], ['The two kingdoms finally ended the ___.', 'war', 'wore'],
        ['What will you ___ to the party?', 'wear', 'where'], ['___ did you put my shoes?', 'Where', 'Wear'],
        ['Read the poem ___ to the class.', 'aloud', 'allowed'], ['Dogs are not ___ in the store.', 'allowed', 'aloud'],
        ['Row the boat with an ___.', 'oar', 'or'], ['Do you want milk ___ juice?', 'or', 'oar'],
        ['The referee called a ___ on the player.', 'foul', 'fowl'], ['Chickens, ducks and turkeys are kinds of ___.', 'fowl', 'foul'],
        ['Sandpaper feels rough and ___.', 'coarse', 'course'], ['"Of ___ you can come!" said Mom.', 'course', 'coarse'],
        ['We fished off the end of the wooden ___.', 'pier', 'peer'], ['Please don\'t ___ over my shoulder while I write.', 'peer', 'pier'],
        ['Miners dig iron ___ out of the ground.', 'ore', 'oar'], ['One ___ slipped into the lake as we rowed.', 'oar', 'ore'],
        ['A wild ___ has sharp tusks.', 'boar', 'bore'], ['Long car rides ___ me.', 'bore', 'boar'],
        ['Sparks from the campfire began to ___ up.', 'flare', 'flair'], ['Maya has a real ___ for drawing.', 'flair', 'flare'],
    ];
    const MEANS = {
        hair: 'what grows on your head', hare: 'an animal like a big rabbit', pair: 'two of something', pear: 'a fruit',
        stair: 'one step', stare: 'to look at for a long time', fair: 'a fun event with rides; or being just', fare: 'the price of a ride',
        bear: 'a big furry animal', bare: 'with nothing on', hear: 'to listen with your ears', here: 'in this place',
        deer: 'an animal with antlers', dear: 'loved; how a letter starts', horse: 'an animal you ride', hoarse: 'sounding rough from too much yelling',
        board: 'a flat piece of wood; a chalkboard', bored: 'tired of having nothing to do', for: 'a word that tells who gets something', four: 'the number 4',
        sore: 'hurting', soar: 'to fly high', fir: 'a kind of evergreen tree', fur: 'an animal\'s soft hair',
        heard: 'the past of hear', herd: 'a group of animals', flour: 'powder for baking', flower: 'a blossom on a plant',
        our: 'belonging to us', hour: 'sixty minutes', wore: 'the past of wear', war: 'a big fight between countries',
        wear: 'to have on your body', where: 'a question word about place', aloud: 'out loud', allowed: 'let; given permission',
        oar: 'a paddle for rowing', or: 'a word that gives a choice', foul: 'breaking a rule in a game', fowl: 'birds such as chickens',
        coarse: 'rough', course: 'a path; "of course" means surely', pier: 'a walkway built out over water', peer: 'to look closely',
        ore: 'rock with metal in it', boar: 'a wild pig', bore: 'to make someone feel bored', flare: 'to blaze up suddenly', flair: 'a natural talent',
    };

    // "or" after w says /er/; "ar" after w says /or/.
    const WOR = ['word', 'work', 'world', 'worm', 'worth', 'worse', 'worst', 'worker', 'homework', 'password', 'worry'];
    const WAR = ['war', 'warm', 'warn', 'ward', 'wart', 'swarm', 'dwarf', 'award', 'reward', 'toward', 'warmth', 'warning', 'wardrobe'];
    const WMISS = {
        word: ['werd', 'wurd'], work: ['werk', 'wurk'], world: ['werld', 'wurld'], worm: ['werm', 'wurm'], worth: ['werth', 'wurth'],
        worse: ['wurse', 'werse'], worst: ['werst', 'wirst'], swarm: ['sworm', 'swoarm'], dwarf: ['dworf', 'dwoarf'],
        award: ['aword', 'awoard'], toward: ['toword', 'towoard'], warmth: ['wormth', 'woarmth'], war: ['wor', 'woar'],
        worker: ['werker', 'wurker'], homework: ['homewerk', 'homewurk'], password: ['passwerd', 'passwurd'], worry: ['wurry', 'werry'],
        warning: ['worning', 'woarning'], wardrobe: ['wordrobe', 'woardrobe'],
    };

    const sndHint = 'Say the word slowly and listen for the vowel sound that the r (or the second vowel) changes.';

    LA.register({
        course: 'spelling',
        id: 2,
        goals: [
            'Hear how <b>r</b> changes a vowel: ar, or, er, air and eer.',
            'Spell /or/ with <b>or, ore, oar</b>, and /er/ with <b>er, ir, ur, ear</b>.',
            'Spell /air/ with <b>air, are, ear</b> and /eer/ with <b>eer, ear</b>.',
            'Use position for the diphthongs: <b>oi</b>/<b>ou</b> in the middle, <b>oy</b>/<b>ow</b> at the end.',
            'Choose the right sound-alike word: <i>hair/hare, pair/pear, heard/herd</i>.',
        ],
        reminder: 'Bossy r changes the vowel: car, corn, her/bird/turn. oi and ou go in the middle (coin, cloud); oy and ow go at the end (boy, cow). er, ir and ur all say /er/ — learn each word.',
        tutorial: [
            {
                h: 'Bossy r',
                html: `<p>When the letter <b>r</b> comes right after a vowel, it is <b>bossy</b>: the vowel no longer says its short or long sound.
                    It makes a brand-new sound with the r. Listen: <i>cat → car, hot → horn, bed → her</i>.</p>
                    <table><tr><th>Sound</th><th>Spellings</th><th>Examples</th></tr>
                    <tr><td>/ar/</td><td>ar</td><td>car, star, garden</td></tr>
                    <tr><td>/or/</td><td>or, ore, oar</td><td>corn, more, roar</td></tr>
                    <tr><td>/er/</td><td>er, ir, ur, ear</td><td>her, bird, turn, learn</td></tr>
                    <tr><td>/air/</td><td>air, are, ear</td><td>chair, care, bear</td></tr>
                    <tr><td>/eer/</td><td>eer, ear</td><td>deer, year</td></tr></table>
                    <div class="la-key">When you hear one of these sounds, think "vowel + r" and then choose the spelling.
                    Look at the <b>chunk</b> (the vowel and the r together) when you study a word: g<b>ar</b>den, sh<b>ir</b>t, n<b>ur</b>se.</div>`,
            },
            {
                h: '/ar/ and /or/',
                html: `<p><b>/ar/</b> is easy: it is almost always <b>ar</b> — <i>car, park, shark, garden, party</i>.</p>
                    <p><b>/or/</b> has three common spellings. Where the sound comes helps you choose.</p>
                    <div class="la-cols"><div><h4>or — before a consonant</h4><p>c<b>or</b>n, st<b>or</b>m, h<b>or</b>se, f<b>or</b>k, sh<b>or</b>t</p></div>
                    <div><h4>ore — at the end</h4><p>m<b>ore</b>, st<b>ore</b>, sh<b>ore</b>, sc<b>ore</b>, bef<b>ore</b></p></div>
                    <div><h4>oar — a few words</h4><p>r<b>oar</b>, b<b>oar</b>d, s<b>oar</b>, <b>oar</b></p></div></div>
                    <div class="la-tip"><b>Trick for oar:</b> "A b<b>oa</b>t has an <b>oar</b>." Many oar words come from boats and boards.
                    (Tiny words like <i>for, or, nor</i> end in or.)</div>
                    <div class="la-warn"><b>W changes things!</b> After <b>w</b>, <b>or</b> says /er/: <i>word, work, world, worm, worth</i>.
                    And after <b>w</b>, <b>ar</b> says /or/: <i>war, warm, warn, dwarf, reward</i>.</div>`,
            },
            {
                h: 'The /er/ sound: er, ir, ur, ear',
                html: `<p>This is the trickiest sound in this step: <b>er, ir</b> and <b>ur</b> all sound exactly the same.
                    No rule tells you which one to use, so you need memory tricks.</p>
                    <div class="la-cols"><div><h4>er</h4><p>her, fern, verb, herd, person, perfect</p></div>
                    <div><h4>ir</h4><p>bird, girl, first, shirt, dirt, circle</p></div>
                    <div><h4>ur</h4><p>turn, nurse, fur, purple, turtle, church</p></div>
                    <div><h4>ear</h4><p>learn, earth, early, heard, pearl</p></div></div>
                    <div class="la-tip"><b>Silly sentences help:</b> "The <b>gir</b>l's <b>fir</b>st <b>shir</b>t was <b>dir</b>ty." (ir) ·
                    "The n<b>ur</b>se's p<b>ur</b>se is p<b>ur</b>ple." (ur) · "H<b>er</b> f<b>er</b>n has a g<b>er</b>m." (er) ·
                    "You <b>learn</b> with your <b>ear</b>." (ear)</div>
                    <div class="la-rule">At the end of a longer word, /er/ is almost always <b>er</b>: sist<b>er</b>, wint<b>er</b>, wat<b>er</b>, aft<b>er</b>.</div>
                    <p>(A few people and things end in <b>or</b> or <b>ar</b> instead: <i>doctor, actor, dollar, sugar</i>. Learn those as you meet them.)</p>`,
            },
            {
                h: '/air/ and /eer/ — and the three sounds of ear',
                html: `<div class="la-cols"><div><h4>/air/</h4><ul><li><b>air</b>: ch<b>air</b>, h<b>air</b>, p<b>air</b>, st<b>air</b>s</li>
                    <li><b>are</b> (at the end): c<b>are</b>, sh<b>are</b>, sc<b>are</b>, squ<b>are</b></li>
                    <li><b>ear</b> (only a few!): b<b>ear</b>, p<b>ear</b>, w<b>ear</b>, sw<b>ear</b></li></ul></div>
                    <div><h4>/eer/</h4><ul><li><b>eer</b>: d<b>eer</b>, ch<b>eer</b>, st<b>eer</b>, engin<b>eer</b></li>
                    <li><b>ear</b>: y<b>ear</b>, h<b>ear</b>, n<b>ear</b>, cl<b>ear</b>, b<b>ear</b>d</li></ul></div></div>
                    <div class="la-warn"><b>ear can say three different sounds:</b> /eer/ in <i>hear, year</i> · /air/ in <i>bear, pear</i> ·
                    /er/ in <i>learn, earth</i>. When you see ear, try each sound and pick the one that makes a real word.</div>
                    <div class="la-tip">"You h<b>ear</b> with your <b>ear</b>" — the word <i>hear</i> has an <i>ear</i> inside it!</div>`,
            },
            {
                h: 'oi and oy',
                html: `<p>The /oi/ sound (like a pig: "oink") is spelled two ways. <b>Position</b> tells you which one!</p>
                    <div class="la-cols"><div><h4>oi — in the middle</h4><p>c<b>oi</b>n, b<b>oi</b>l, p<b>oi</b>nt, n<b>oi</b>se, v<b>oi</b>ce, t<b>oi</b>let</p></div>
                    <div><h4>oy — at the end</h4><p>b<b>oy</b>, t<b>oy</b>, j<b>oy</b>, enj<b>oy</b>, destr<b>oy</b></p></div></div>
                    <div class="la-rule">Words do not end in oi. If /oi/ is the last sound, write oy.</div>
                    <p>oy also comes at the end of a syllable before another vowel: <i>r<b>oy</b>-al, l<b>oy</b>-al, <b>oy</b>-ster, v<b>oy</b>-age</i>.</p>`,
            },
            {
                h: 'ou and ow',
                html: `<p>The /ou/ sound (what you say when you stub your toe: "Ow!") works the same way.</p>
                    <div class="la-cols"><div><h4>ou — in the middle</h4><p>cl<b>ou</b>d, h<b>ou</b>se, m<b>ou</b>th, r<b>ou</b>nd, sh<b>ou</b>t</p></div>
                    <div><h4>ow — at the end, or before a final n or l</h4><p>c<b>ow</b>, n<b>ow</b>, all<b>ow</b> · t<b>ow</b>n, br<b>ow</b>n, d<b>ow</b>n · <b>ow</b>l, gr<b>ow</b>l</p></div></div>
                    <div class="la-tip">ou before <b>nd</b> is very common: <i>round, sound, found, ground, pound</i>. But ow before a <b>final n</b>: <i>town, down, clown</i>.</div>
                    <div class="la-warn"><b>Two jobs for ow:</b> remember from Step 1 that ow also says long o (<i>snow, grow</i>). If one sound does not
                    make a real word, try the other. A few words break the pattern too: <i>crowd</i> (ow in the middle) and <i>noun</i> (ou before n).</div>`,
            },
            {
                h: 'Sound-alike words',
                html: `<p>Because several spellings make the same sound, many pairs of words sound alike but mean different things.
                    You must spell them by <b>meaning</b>.</p>
                    <table><tr><th>Word</th><th>Meaning</th><th>Word</th><th>Meaning</th></tr>
                    <tr><td>hair</td><td>grows on your head</td><td>hare</td><td>an animal like a rabbit</td></tr>
                    <tr><td>pair</td><td>two of something</td><td>pear</td><td>a fruit</td></tr>
                    <tr><td>stair</td><td>a step</td><td>stare</td><td>to look hard</td></tr>
                    <tr><td>heard</td><td>listened</td><td>herd</td><td>a group of cows</td></tr>
                    <tr><td>flour</td><td>for baking</td><td>flower</td><td>grows in a garden</td></tr>
                    <tr><td>hear</td><td>with your ear</td><td>here</td><td>this place</td></tr></table>
                    <div class="la-tip">Make a picture in your head: a <b>pear</b> has an <b>ea</b>ting shape; a p<b>air</b> of socks hangs in the <b>air</b>.</div>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li>Say the word slowly. Is the vowel <b>bossed by r</b>, or is it a gliding sound like /oi/ or /ou/?</li>
                    <li>For /oi/ and /ou/: is the sound at the <b>end</b>? Use <b>oy</b> or <b>ow</b>. In the middle? Use <b>oi</b> or <b>ou</b>.</li>
                    <li>For /or/: at the end → <b>ore</b>. Before a consonant → <b>or</b> (or oar in a few words).</li>
                    <li>For /er/: at the end of a long word → <b>er</b>. Otherwise er, ir, ur or ear — <b>picture the word</b> or use your silly sentence.</li>
                    <li>Is it a sound-alike word? Check the <b>meaning</b>.</li></ol>
                    <div class="la-tip"><b>Word sort:</b> make columns er | ir | ur and sort your list every day this week. Highlight the
                    vowel + r chunk in a bright color.</div>`,
            },
        ],
        summary: [
            { topic: 'Bossy r', points: ['ar: car · or/ore/oar: corn, more, roar', 'er/ir/ur/ear all say /er/: her, bird, turn, learn', 'w + or = /er/ (work); w + ar = /or/ (warm)'] },
            { topic: '/air/ and /eer/', points: ['air, are, ear: chair, care, bear', 'eer, ear: deer, year', 'ear has three sounds'] },
            { topic: 'oi/oy and ou/ow', points: ['oi, ou in the middle: coin, cloud', 'oy, ow at the end: boy, cow', 'ow before final n or l: town, owl'] },
            { topic: 'Sound-alikes', points: ['Spell by meaning: hair/hare, pair/pear', 'heard/herd, hear/here, flour/flower'] },
        ],
        examples: [
            { title: 'Which letters?', q: 'Which letters spell the /er/ sound in <b>nurse</b>?', steps: ['Say it: n-<i>ur</i>-s. The /er/ sound is in the middle.', 'Look at the letters between n and s: u and r.', 'So the chunk is <b>ur</b>.'], answer: '<b>ur</b>' },
            { title: 'oi or oy?', q: '<b>t _ _</b> (something to play with). oi or oy?', steps: ['The /oi/ sound comes at the <b>end</b> of the word.', 'Words do not end in oi, so use oy.', 'The word is <i>toy</i>.'], answer: '<b>toy</b>' },
            { title: 'ou or ow?', q: '<b>cl _ _ d</b> (white and puffy, up in the sky). ou or ow?', steps: ['The /ou/ sound is in the <b>middle</b>, with a d after it.', 'In the middle (not before a final n or l), use ou.', 'The word is <i>cloud</i>.'], answer: '<b>cloud</b>' },
            { title: 'er, ir or ur?', q: 'Which is right: <b>berd</b>, <b>bird</b> or <b>burd</b>?', steps: ['All three would sound the same, so a rule cannot help.', 'Picture the word or use the silly sentence: "The <b>gir</b>l\'s <b>fir</b>st <b>shir</b>t…" — bird is an ir word.', 'The correct spelling is <i>bird</i>.'], answer: '<b>bird</b>' },
            { title: 'Three sounds of ear', q: 'Which word has a different ear sound: <i>hear, year, bear, near</i>?', steps: ['hear, year, near: ear says /eer/.', 'bear: ear says /air/.', 'So <i>bear</i> is the odd one out.'], answer: '<b>bear</b>' },
            { title: 'Sound-alikes', q: '"I need a new ___ of socks." <b>pair</b> or <b>pear</b>?', steps: ['Both words sound the same.', '<i>pear</i> is a fruit; <i>pair</i> means two of something.', 'Socks come in twos.'], answer: '<b>pair</b>' },
            { title: 'Proofread', q: 'Find the misspelled word: "The <i>gurl</i> wore a <i>purple</i> shirt."', steps: ['<i>purple</i>: ur — correct (the nurse\'s purse is purple).', '<i>gurl</i>: girl is an ir word.', 'Correct spelling: <i>girl</i>.'], answer: '<b>gurl → girl</b>' },
        ],
        practice: [
            {
                id: 'which-letters', name: 'Which letters make the sound?', level: 1,
                directions: 'Which letters spell the sound in the word? Circle the letter.',
                gen(rng) {
                    const w = rng.pick(ALL.filter(x => PAT_OF[x] !== 'ar'));
                    const s = SOUND_OF[PAT_OF[w]];
                    return {
                        q: `Which letters spell the <b>${plain(SOUND[s].name).split(' ')[0]}</b> sound in <b>${w}</b>?`,
                        ans: LA.mc(null, disp(PAT_OF[w]), choicesFor(s), { keepOrder: true, inline: true }),
                        hint: 'Find the vowel (or vowels) and the r, or the two vowels that glide together.',
                        sol: why(w),
                    };
                },
            },
            {
                id: 'which-sound', name: 'Which sound?', level: 1,
                directions: 'Say the word. Which sound do you hear? Circle the letter.',
                gen(rng) {
                    const w = rng.pick(ALL.filter(x => !Object.values(SOUND).some(S => S.ex === x)));
                    const s = SOUND_OF[PAT_OF[w]];
                    const others = rng.sample(Object.keys(SOUND).filter(k => k !== s), 3).map(k => SOUND[k].name);
                    return {
                        q: `Which sound do you hear in <b>${w}</b>?`,
                        ans: LA.mc(rng, SOUND[s].name, others, { inline: true }),
                        hint: sndHint,
                        sol: `In <b>${w}</b> you hear ${SOUND[s].name}, spelled <b>${disp(PAT_OF[w])}</b>.`,
                    };
                },
            },
            {
                id: 'position', name: 'oi or oy? ou or ow?', level: 2,
                directions: 'Fill in the missing letters (oi or oy, ou or ow) and write the whole word.',
                gen(rng) {
                    const g = rng.pick(['oi', 'ou']);
                    const w = rng.pick(POS[g]);
                    const p = PAT_OF[w];
                    const end = p === 'oy' || p === 'ow';
                    return {
                        q: `<b>${frame(w, p)}</b> &nbsp;(${g === 'oi' ? 'oi or oy' : 'ou or ow'}?) Write the word.`,
                        ans: fillAns(w, p),
                        hint: g === 'oi' ? 'Is the sound at the very end of the word?' : 'Is the sound at the end, or just before a final n or l? Or is it in the middle?',
                        sol: p === 'ow' && !/ow$/.test(w) ? `ow comes before a final ${w.slice(-1)}: <b>${w}</b>.` : `The sound is ${end ? 'at the <b>end</b>' : 'in the <b>middle</b>'}, so use <b>${p}</b>: <b>${w}</b>.`,
                    };
                },
            },
            {
                id: 'clue-word', name: 'Clue words', level: 2,
                directions: 'Read the clue. Fill in the missing letters and write the whole word.',
                gen(rng) {
                    const w = rng.pick(CLUE_WORDS);
                    const p = PAT_OF[w];
                    return {
                        q: `<b>${frame(w, p)}</b> — ${CLUE[w]}`,
                        ans: fillAns(w, p),
                        hint: `The missing letters spell the ${SOUND[SOUND_OF[p]].name} sound.`,
                        sol: why(w),
                    };
                },
            },
            {
                id: 'choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    const w = rng.pick(CHOOSABLE);
                    return {
                        q: 'Which word is spelled correctly?',
                        ans: LA.mc(rng, w, rng.sample(misspell(w), 2), { inline: true }),
                        hint: 'Where is the sound in the word? If no rule helps, picture the word in a book.',
                        sol: why(w),
                    };
                },
            },
            {
                id: 'odd-one-out', name: 'Odd one out', level: 2,
                directions: 'All four words have the same sound. Three spell it the same way. Circle the word that is different.',
                gen(rng) {
                    const s = rng.pick(['or', 'er', 'er', 'air', 'eer', 'oi', 'ou']);
                    const big = SOUND[s].pats.filter(p => W[p].length >= 9);
                    const same = rng.pick(big);
                    const diff = rng.pick(SOUND[s].pats.filter(p => disp(p) !== disp(same)));
                    const three = rng.sample(W[same], 3);
                    const odd = rng.pick(W[diff]);
                    return {
                        q: `Which word spells the <b>${plain(SOUND[s].name).split(' ')[0]}</b> sound differently?`,
                        ans: LA.mc(rng, odd, three, { inline: true }),
                        hint: 'Underline the letters that make the sound in each word. Which one does not match?',
                        sol: `<i>${three.join(', ')}</i> all use <b>${disp(same)}</b>. <b>${odd}</b> uses <b>${disp(diff)}</b>.`,
                    };
                },
            },
            {
                id: 'sentence', name: 'Complete the sentence', level: 2,
                directions: 'Circle the correct spelling to complete the sentence.',
                gen(rng) {
                    const [si, k, w] = rng.pick(SLOTS);
                    let i = 0;
                    const q = fillS(SENT[si], x => (i++ === k ? LA.blank : x));
                    return { q, ans: LA.mc(rng, w, rng.sample(misspell(w), 2), { inline: true }), hint: `Listen for the ${SOUND[SOUND_OF[PAT_OF[w]]].name} sound. Where is it in the word?`, sol: why(w) };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const w = rng.pick(CLUE_WORDS);
                    return { q: `🔊 Press <b>Listen</b> and spell the word you hear. (Clue: ${CLUE[w]}.)`, say: w, ans: LA.text(w), hint: `Listen for the ${SOUND[SOUND_OF[PAT_OF[w]]].name} sound.`, sol: why(w) };
                },
            },
            {
                id: 'w-rule', name: 'After w', level: 3,
                directions: 'Remember what happens to or and ar after the letter w.',
                gen(rng) {
                    if (rng.bool(0.45)) {
                        const w = rng.pick([...WOR, ...WAR]);
                        const isWor = WOR.includes(w);
                        const opts = ['/ar/ as in <i>car</i>', '/or/ as in <i>corn</i>', '/er/ as in <i>her</i>'];
                        return {
                            q: `In <b>${w}</b>, what sound do the letters <b>${isWor ? 'or' : 'ar'}</b> make?`,
                            ans: LA.mc(null, isWor ? opts[2] : opts[1], opts, { keepOrder: true, inline: true }),
                            hint: 'Say the word out loud. Does it rhyme with car, with corn, or with her?',
                            sol: isWor ? `After w, <b>or</b> says /er/: <b>${w}</b> sounds like "w-er-…".` : `After w, <b>ar</b> says /or/: <b>${w}</b> has the same sound as <i>corn</i>.`,
                        };
                    }
                    const w = rng.pick(Object.keys(WMISS));
                    const isWor = WOR.includes(w);
                    return {
                        q: 'Which word is spelled correctly?',
                        ans: LA.mc(rng, w, WMISS[w], { inline: true }),
                        hint: isWor ? 'Say the word. Does it start like <i>work</i> or like <i>warm</i>?' : 'Say the word. Does it have the sound in <i>work</i> or the sound in <i>warm</i>?',
                        sol: isWor ? `After w, the /er/ sound is spelled <b>or</b>: <b>${w}</b> (like word, work, world, worm).` : `After w, the /or/ sound is spelled <b>ar</b>: <b>${w}</b> (like war, warm, reward).`,
                    };
                },
            },
            {
                id: 'ear-sounds', name: 'The three sounds of ear', level: 3,
                directions: 'Say each word and listen to the sound the letters ear make. Then circle the answer.',
                gen(rng) {
                    const groups = { ear_eer: '/eer/ (as in <i>deer</i>)', ear_air: '/air/ (as in <i>chair</i>)', ear_er: '/er/ (as in <i>her</i>)' };
                    if (rng.bool(0.5)) {
                        const target = rng.pick(['ear_eer', 'ear_er', 'ear_air']);
                        const right = rng.pick(W[target]);
                        const others = ['ear_eer', 'ear_er', 'ear_air'].filter(g => g !== target);
                        const two = [rng.pick(W[others[0]]), rng.pick(W[others[1]])];
                        const wrong = rng.shuffle([...two, rng.pick(others.flatMap(g => W[g]).filter(x => !two.includes(x)))]);
                        return {
                            q: `In which word does <b>ear</b> say ${groups[target]}?`,
                            ans: LA.mc(rng, right, wrong, { inline: true }),
                            hint: 'Say each word out loud. Does its ear sound like deer, like chair, or like her?',
                            sol: `In <b>${right}</b>, ear says ${groups[target]}. ${wrong.map(x => `<i>${x}</i>: ${groups[PAT_OF[x]].split(' ')[0]}`).join(', ')}.`,
                        };
                    }
                    const [same, diff] = rng.sample(['ear_eer', 'ear_er', 'ear_air'], 2);
                    const three = rng.sample(W[same], 3);
                    const odd = rng.pick(W[diff]);
                    return {
                        q: 'Which word has a <b>different</b> ear sound?',
                        ans: LA.mc(rng, odd, three, { inline: true }),
                        hint: 'Say each word. Does its ear sound like deer, like chair, or like her?',
                        sol: `In <i>${three.join(', ')}</i>, ear says ${groups[same]}. In <b>${odd}</b>, ear says ${groups[diff]}.`,
                    };
                },
            },
            {
                id: 'homophones', name: 'Sound-alike words', level: 3,
                directions: 'The two words sound the same. Circle the one that fits the sentence.',
                gen(rng) {
                    const [s, right, wrong] = rng.pick(HOMO);
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Both words sound alike. Think about what each one means.',
                        sol: `<b>${right}</b> means ${MEANS[right.toLowerCase()]}, which fits here. <i>${wrong}</i> means ${MEANS[wrong.toLowerCase()]}.`,
                    };
                },
            },
            {
                id: 'word-sort', name: 'Sort by spelling', level: 3,
                directions: 'Sort the words by how they spell the sound. Write them in the order asked, separated by commas.',
                gen(rng) {
                    const s = rng.pick(['or', 'er', 'er', 'air', 'oi', 'ou']);
                    let pats = SOUND[s].pats.filter(p => p !== 'er_end' && W[p].length >= 4);
                    pats = rng.shuffle(pats).slice(0, 3);
                    const words = pats.map(p => rng.pick(W[p]));
                    return {
                        q: `Words: <i>${rng.shuffle(words).join(', ')}</i>. Write them in this order: ${pats.map(p => `<b>${disp(p)}</b>`).join(', ')}.`,
                        ans: LA.seq(words),
                        hint: 'Underline the letters that make the sound in each word. Then match them to the order.',
                        sol: pats.map((p, j) => `${disp(p)}: <b>${words[j]}</b>`).join(' · '),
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
                    return {
                        q: `Find the misspelled word and write it correctly: "${q}"`,
                        ans: LA.text(w),
                        hint: 'Check every word with a vowel + r chunk or an oi/oy/ou/ow sound.',
                        sol: `<b>${bad}</b> should be <b>${w}</b>. ${why(w)}`,
                    };
                },
            },
        ],
        assignment: [['which-letters', 6], ['which-sound', 5], ['position', 6], ['clue-word', 5], ['choose', 4], ['odd-one-out', 3],
            ['sentence', 4], ['w-rule', 3], ['ear-sounds', 3], ['homophones', 4], ['word-sort', 3], ['proofread', 4]],
    });
})();
