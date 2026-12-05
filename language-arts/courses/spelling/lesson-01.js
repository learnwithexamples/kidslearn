/* Spelling · Step 1 · Long Vowels: Silent e & Vowel Teams. */
(function () {
    'use strict';
    const b = LA.b;

    // ── Word lists, one per spelling pattern. Every word here is checked to use its pattern
    //    for the LONG vowel sound (no exceptions mixed in; those live in TRICKY below). ──
    const W = {
        // long a
        a_e: ['cake', 'cape', 'plane', 'made', 'game', 'lake', 'gate', 'late', 'name', 'same', 'shade', 'skate', 'snake', 'wave',
            'grape', 'plate', 'brave', 'cave', 'flame', 'frame', 'blame', 'shape', 'trade', 'base', 'chase', 'crate', 'flake', 'shake',
            'wake', 'bake', 'tape', 'lane', 'cane', 'gave', 'save', 'safe', 'tale', 'pale', 'whale', 'scale', 'waste', 'paste', 'taste'],
        ai: ['rain', 'paint', 'wait', 'train', 'tail', 'mail', 'nail', 'snail', 'sail', 'pail', 'chain', 'brain', 'drain', 'grain',
            'plain', 'stain', 'faint', 'trail', 'bait', 'claim', 'afraid', 'explain', 'remain', 'aim', 'main', 'gain', 'waist',
            'sprain', 'fail', 'jail', 'hail', 'rail', 'maid', 'raid', 'braid', 'saint', 'paid', 'strain'],
        ay: ['play', 'stay', 'away', 'day', 'say', 'way', 'may', 'pay', 'ray', 'bay', 'gray', 'tray', 'clay', 'spray', 'stray',
            'sway', 'today', 'delay', 'display', 'hay', 'jay', 'lay', 'pray', 'birthday', 'subway', 'hallway', 'runway',
            'holiday', 'decay', 'replay'],
        // long e
        ee: ['seed', 'green', 'sleep', 'tree', 'bee', 'feet', 'sheep', 'wheel', 'cheese', 'queen', 'street', 'sweet', 'teeth',
            'three', 'free', 'week', 'deep', 'keep', 'peel', 'beef', 'cheek', 'feed', 'need', 'seen', 'weed', 'speed', 'steep',
            'sweep', 'greet', 'geese', 'sneeze', 'squeeze', 'freeze', 'breeze', 'jeep', 'creek', 'sheet', 'steel', 'heel', 'meet',
            'beet', 'peek', 'flee', 'screen', 'between', 'agree', 'fleet', 'tweet'],
        ea: ['beach', 'dream', 'team', 'eat', 'seat', 'meat', 'heat', 'leaf', 'clean', 'mean', 'peach', 'teach', 'reach', 'sea',
            'tea', 'pea', 'bean', 'leap', 'east', 'feast', 'beast', 'cream', 'scream', 'stream', 'steam', 'wheat', 'treat', 'deal',
            'meal', 'seal', 'heal', 'peak', 'beak', 'speak', 'weak', 'sneak', 'squeak', 'leash', 'least', 'please', 'tease', 'eagle',
            'cheap', 'neat', 'beat', 'steal', 'each', 'season', 'reason', 'peanut', 'repeat', 'flea', 'plead'],
        e_e: ['these', 'theme', 'scene', 'complete', 'extreme', 'delete', 'compete', 'athlete', 'concrete', 'stampede'],
        // long i
        i_e: ['kite', 'slide', 'bike', 'time', 'ride', 'five', 'hide', 'line', 'mine', 'pine', 'ripe', 'side', 'smile', 'wide',
            'wipe', 'bite', 'dime', 'fine', 'hike', 'life', 'pride', 'prize', 'shine', 'spine', 'stripe', 'tribe', 'vine', 'white',
            'while', 'drive', 'wise', 'nine', 'dive', 'hive', 'slime', 'mile', 'tile', 'pile', 'bride', 'glide', 'invite', 'inside',
            'alive', 'beside'],
        igh: ['light', 'night', 'high', 'bright', 'fight', 'flight', 'right', 'sight', 'tight', 'might', 'sigh', 'thigh', 'fright',
            'slight', 'midnight', 'tonight', 'delight', 'sunlight'],
        y: ['cry', 'fly', 'my', 'sky', 'try', 'by', 'dry', 'fry', 'shy', 'spy', 'why', 'sly', 'reply', 'deny', 'supply', 'apply',
            'rely', 'butterfly'],
        ie: ['pie', 'tie', 'lie', 'die', 'magpie'],
        // long o
        o_e: ['hope', 'note', 'home', 'bone', 'rope', 'nose', 'rose', 'stone', 'smoke', 'joke', 'hole', 'pole', 'code', 'poke',
            'globe', 'stove', 'throne', 'phone', 'those', 'froze', 'chose', 'spoke', 'broke', 'drove', 'slope', 'robe', 'cone',
            'zone', 'mole', 'vote', 'quote', 'alone', 'stole', 'choke', 'hose', 'explode', 'rode'],
        oa: ['boat', 'coat', 'goat', 'road', 'toad', 'soap', 'load', 'coach', 'float', 'roast', 'toast', 'foam', 'loaf', 'cloak',
            'groan', 'moan', 'oak', 'soak', 'throat', 'boast', 'coast', 'goal', 'roam', 'coal', 'croak', 'approach',
            'moat', 'gloat', 'foal'],
        ow: ['snow', 'grow', 'show', 'slow', 'throw', 'blow', 'crow', 'glow', 'low', 'mow', 'tow', 'flow', 'below', 'elbow',
            'window', 'yellow', 'pillow', 'shadow', 'follow', 'borrow', 'arrow', 'tomorrow', 'swallow', 'narrow', 'hollow',
            'meadow', 'minnow', 'sorrow'],
        oe: ['toe', 'hoe', 'doe', 'foe', 'woe', 'tiptoe'],
        // long u (says "you" or "oo")
        u_e: ['cube', 'cute', 'mule', 'huge', 'use', 'fuse', 'tune', 'flute', 'rule', 'prune', 'tube', 'dune', 'mute', 'duke',
            'rude', 'crude', 'plume', 'brute', 'amuse', 'refuse', 'excuse', 'perfume', 'costume', 'confuse', 'include'],
        ue: ['blue', 'glue', 'true', 'clue', 'due', 'cue', 'hue', 'rescue', 'value', 'argue', 'statue', 'avenue', 'continue', 'pursue'],
        ew: ['new', 'few', 'chew', 'grew', 'flew', 'blew', 'drew', 'crew', 'stew', 'threw', 'screw', 'dew', 'jewel', 'news',
            'nephew', 'brew', 'shrew', 'curfew', 'mildew', 'renew', 'cashew'],
    };
    // ow in the middle of a word (before n or l): fine for "which letters?", left out of the position drill.
    const OW_MID = ['own', 'bowl', 'grown', 'shown', 'blown', 'flown', 'thrown', 'owner'];
    for (const k in W) W[k] = [...new Set(W[k])];

    const SOUND = {
        a: { name: 'long a', pats: ['a_e', 'ai', 'ay'] },
        e: { name: 'long e', pats: ['ee', 'ea', 'e_e'] },
        i: { name: 'long i', pats: ['i_e', 'igh', 'y', 'ie'] },
        o: { name: 'long o', pats: ['o_e', 'oa', 'ow', 'oe'] },
        u: { name: 'long u', pats: ['u_e', 'ue', 'ew'] },
    };
    const SOUND_OF = {};
    for (const s in SOUND) for (const p of SOUND[s].pats) SOUND_OF[p] = s;
    const PAT_OF = {};
    for (const p in W) for (const w of W[p]) PAT_OF[w] = p;
    for (const w of OW_MID) PAT_OF[w] = 'ow';
    const ALL = Object.keys(PAT_OF);
    // One-syllable words (one vowel sound), for "which long vowel do you hear?".
    const ONE_SYL = ALL.filter(w => (w.replace(/e$/, '').replace(/(igh|ow|ew|ue|ie|oe)$/, 'V').match(/[aeiouy]+|V/g) || []).length === 1);
    const show = p => p.includes('_') ? `${p} (silent e)` : p;

    // Split a word around its long-vowel spelling: pre + [pattern] + post.
    function parts(w, p) {
        if (p.includes('_')) {
            const m = w.match(new RegExp('^(.*)' + p[0] + '([^aeiouy]{1,2})e$'));
            return m ? { pre: m[1], post: m[2] } : null;
        }
        if (p === 'y') return { pre: w.slice(0, -1), post: '' };
        const i = ['ie', 'oe', 'ue', 'ew', 'ay', 'ow'].includes(p) ? w.lastIndexOf(p) : w.indexOf(p);
        return { pre: w.slice(0, i), post: w.slice(i + p.length) };
    }
    // The word with its pattern letters blanked: tr _ _ n, c _ k _.
    function frame(w, p) {
        const { pre, post } = parts(w, p);
        if (p.includes('_')) return `${pre} _ ${post} _`.trim();
        return `${pre} ${p.split('').map(() => '_').join(' ')} ${post}`.trim();
    }

    // Accept the whole word, or just the missing letters ("ai", or "a e" / "ae" for a silent-e pattern).
    function fillAns(w, p) {
        const letters = p.includes('_') ? [p[0] + 'e', p[0] + ' e'] : [p];
        return LA.text(w, [w, ...letters]);
    }

    // Real words that a respelling might accidentally make (so they are never offered as "wrong").
    const REAL = new Set(['plan', 'man', 'can', 'mad', 'tap', 'cap', 'ran', 'pan', 'tal', 'bat', 'mail', 'tail', 'pail', 'sail', 'main',
        'maid', 'plain', 'pain', 'lain', 'wait', 'waist', 'made', 'tale', 'pale', 'sale', 'plane', 'mane', 'lane', 'cane', 'bale',
        'rate', 'fate', 'gait', 'gate', 'grate', 'mate', 'trait', 'rain', 'rein', 'reign', 'vain', 'vane', 'wade', 'raid', 'rade',
        'brayed', 'braid', 'played', 'staid', 'stayed', 'paid', 'laid', 'pad', 'rad', 'bad', 'ad', 'aid', 'ail', 'ale', 'ate',
        'gale', 'hale', 'nail', 'nale', 'jail', 'rail', 'fail', 'hail', 'gail', 'faint', 'feint', 'paint', 'pant', 'faze',
        'met', 'meet', 'meat', 'beet', 'beat', 'bet', 'feet', 'feat', 'fet', 'heel', 'heal', 'he', 'steel', 'steal', 'peek', 'peak',
        'pek', 'week', 'weak', 'wek', 'see', 'sea', 'tee', 'tea', 'pee', 'pea', 'flee', 'flea', 'bee', 'be', 'beech', 'beach',
        'cheep', 'cheap', 'creek', 'creak', 'reed', 'read', 'red', 'led', 'lead', 'seem', 'seam', 'team', 'teem', 'bed', 'bead',
        'deer', 'dear', 'eat', 'et', 'set', 'seat', 'neat', 'net', 'ten', 'men', 'pet', 'peat', 'peet', 'stem', 'steam', 'mean',
        'men', 'bean', 'been', 'ben', 'clean', 'dream', 'leaf', 'lef', 'lief', 'leap', 'lep', 'sheep', 'shep', 'step', 'steep',
        'slep', 'sleep', 'wheat', 'whet', 'whee', 'deal', 'del', 'meal', 'mel', 'seal', 'sel', 'squeek', 'sneek', 'grene', 'gren',
        'scene', 'seen', 'sen', 'theme', 'them', 'these', 'the', 'eve', 'leash', 'lesh', 'please', 'pleas', 'tease', 'tees', 'teas',
        'bite', 'bight', 'byte', 'bit', 'kit', 'kite', 'kight', 'site', 'sight', 'cite', 'sit', 'rite', 'right', 'write', 'wright',
        'might', 'mite', 'mit', 'night', 'knight', 'nite', 'light', 'lite', 'lit', 'fight', 'fite', 'fit', 'tight', 'tite', 'tit',
        'white', 'whit', 'whight', 'wite', 'spite', 'sprite', 'flight', 'flite', 'flit', 'bright', 'brite', 'brit', 'fright', 'frit',
        'slight', 'sleight', 'slit', 'slite', 'sigh', 'sy', 'si', 'high', 'hi', 'hie', 'thigh', 'thy', 'thi', 'sly', 'slie', 'sli',
        'by', 'bye', 'buy', 'bi', 'die', 'dye', 'di', 'lie', 'lye', 'li', 'pie', 'pi', 'py', 'tie', 'tye', 'ti', 'my', 'mie', 'mi',
        'fly', 'flie', 'fli', 'fry', 'frie', 'fri', 'dry', 'drie', 'dri', 'pry', 'prie', 'pri', 'spy', 'spie', 'shy', 'shie',
        'why', 'whie', 'wy', 'try', 'trie', 'tri', 'cry', 'crie', 'cri', 'sky', 'skie', 'ski', 'rely', 'relie',
        'line', 'lin', 'lyne', 'mine', 'min', 'myne', 'pine', 'pin', 'pyne', 'fine', 'fin', 'fyne', 'dine', 'din', 'nine', 'nin',
        'time', 'tim', 'thyme', 'tyme', 'dime', 'dim', 'rime', 'rim', 'hide', 'hid', 'ride', 'rid', 'side', 'sid', 'slide', 'slid',
        'wide', 'wid', 'pride', 'prid', 'bride', 'brid', 'tribe', 'trib', 'ripe', 'rip', 'wipe', 'wip', 'stripe', 'strip', 'spine',
        'spin', 'shine', 'shin', 'vine', 'vin', 'while', 'whil', 'mile', 'mil', 'tile', 'til', 'pile', 'pil', 'smile', 'dive',
        'div', 'hive', 'hiv', 'five', 'fiv', 'life', 'lif', 'wise', 'wis', 'slime', 'slim', 'prize', 'priz', 'glide', 'glid',
        'hike', 'hik', 'bike', 'bik', 'alive', 'aliv', 'inside', 'insid', 'beside', 'besid', 'invite', 'invit',
        'not', 'note', 'knot', 'hop', 'hope', 'rob', 'robe', 'cod', 'code', 'rod', 'rode', 'road', 'rowed', 'hole', 'whole', 'hol',
        'pol', 'pole', 'poll', 'mol', 'mole', 'cone', 'con', 'stone', 'ston', 'bone', 'bon', 'zone', 'zon', 'hose', 'hos', 'hoes',
        'rose', 'rows', 'roes', 'ros', 'nose', 'knows', 'noes', 'nos', 'home', 'hom', 'rope', 'rop', 'smoke', 'joke', 'poke', 'pok',
        'woke', 'wok', 'broke', 'brok', 'spoke', 'stole', 'stol', 'stoal', 'vote', 'vot', 'quote', 'quot', 'chose', 'chos', 'those',
        'thos', 'throne', 'thrown', 'thron', 'phone', 'phon', 'slope', 'slop', 'globe', 'glob', 'drove', 'drov', 'stove', 'stov',
        'froze', 'froz', 'choke', 'chok', 'alone', 'explode', 'mown', 'moan', 'groan', 'grown', 'loan', 'lone', 'load', 'lode',
        'lowed', 'toad', 'towed', 'toed', 'tod', 'tow', 'toe', 'to', 'two', 'too', 'tote', 'boat', 'bot', 'bote', 'coat', 'cot',
        'cote', 'goat', 'got', 'moat', 'mote', 'mot', 'soap', 'sop', 'soak', 'sock', 'oak', 'ok', 'roam', 'rome', 'rom', 'foam',
        'fom', 'loaf', 'lof', 'coach', 'cloak', 'clock', 'float', 'flot', 'roast', 'rost', 'toast', 'tost', 'coast', 'cost',
        'boast', 'bost', 'throat', 'gloat', 'coal', 'cole', 'col', 'goal', 'gole', 'gol', 'foal', 'fole', 'croak', 'crock',
        'hoe', 'ho', 'how', 'doe', 'do', 'dough', 'dow', 'foe', 'fo', 'fow', 'woe', 'wo', 'wow', 'woa', 'snow', 'sno', 'snoe',
        'grow', 'gro', 'show', 'sho', 'shoe', 'slow', 'slo', 'sloe', 'throw', 'thro', 'throe', 'blow', 'blo', 'crow', 'cro',
        'glow', 'glo', 'low', 'lo', 'loe', 'mow', 'mo', 'moe', 'flow', 'flo', 'floe', 'below', 'belo', 'elbow', 'window',
        'yellow', 'yello', 'pillow', 'shadow', 'follow', 'borrow', 'burro', 'burrow', 'arrow', 'swallow', 'narrow', 'hollow',
        'meadow', 'minnow', 'sorrow', 'tomorrow', 'oboe', 'tiptoe',
        'cub', 'cube', 'cut', 'cute', 'tub', 'tube', 'us', 'use', 'mule', 'mewl', 'tune', 'toon', 'tun', 'rule', 'rool', 'flute',
        'flu', 'flue', 'prune', 'dune', 'dun', 'doon', 'mute', 'mutt', 'moot', 'duke', 'rude', 'rued', 'rood', 'crude', 'crewed',
        'plume', 'plum', 'brute', 'brut', 'brewed', 'fuse', 'fuss', 'huge', 'hug', 'blue', 'blew', 'blu', 'glue', 'glu', 'true',
        'tru', 'clue', 'clew', 'due', 'dew', 'do', 'doo', 'cue', 'queue', 'cu', 'hue', 'hew', 'hugh', 'new', 'knew', 'gnu', 'nu',
        'noo', 'few', 'fu', 'chew', 'choo', 'chu', 'grew', 'gru', 'flew', 'drew', 'dru', 'crew', 'cru', 'crue', 'stew', 'stu',
        'threw', 'through', 'thru', 'screw', 'brew', 'bru', 'brue', 'shrew', 'shrue', 'news', 'noose', 'jewel', 'joule', 'renew',
        'value', 'statue', 'argue', 'rescue', 'avenue', 'continue', 'pursue', 'curfew', 'mildew', 'cashew', 'nephew', 'amuse',
        'refuse', 'excuse', 'perfume', 'costume', 'confuse', 'include', 'stamped', 'compleat',
        // found by checking every respelling against a dictionary
        'am', 'bran', 'best', 'clam', 'coo', 'coot', 'fed', 'fest', 'fowl', 'great', 'grey', 'ha', 'hey', 'howl', 'lest', 'male',
        'past', 'peal', 'plait', 'prey', 'pried', 'sped', 'sweat', 'tech', 'wed', 'sunlit', 'nit', 'flak', 'tonite', 'mete', 'lien',
        'sam', 'sean', 'cain', 'ned', 'mal', 'het', 'sal', 'mon', 'gat', 'wat', 'lat', 'kep', 'stan', 'pled', 'brad', 'shad', 'plat',
        'lan', 'gam', 'pal', 'shi', 'sai', 'bays', 'chows', 'hows', 'thees', 'hied', 'fews', 'nows', 'nus', 'sed',
        'quean', 'bate', 'fete', 'trey', 'wheal', 'wast', 'tode', 'dook', 'nowt']);
    for (const w of ALL) REAL.add(w);

    // Wrong spellings real students write, made by swapping in another spelling of the same sound.
    function misspell(w) {
        const p = PAT_OF[w];
        const pr = parts(w, p);
        if (!pr) return [];
        const { pre, post } = pr;
        const vce = (v) => /^[^aeiouy]{1,2}$/.test(post) ? pre + v + post + 'e' : null;
        const out = {
            a_e: [pre + 'ai' + post, pre + 'ay' + post, pre + 'a' + post],
            ai: [vce('a'), pre + 'ay' + post, pre + 'a' + post],
            ay: [pre + 'ai', pre + 'a', pre + 'ey'],
            ee: [pre + 'ea' + post, vce('e'), pre + 'e' + post],
            ea: [pre + 'ee' + post, vce('e'), pre + 'e' + post],
            e_e: [pre + 'ee' + post, pre + 'ea' + post],
            i_e: [pre + 'y' + post + 'e', pre + 'i' + post, pre + 'ie' + post, post === 't' ? pre + 'igh' + post : null],
            igh: [vce('i'), pre + 'ie' + post, pre + 'i' + post, pre + 'ihg' + post],
            y: [pre + 'ie', pre + 'igh', pre + 'i'],
            ie: [pre + 'y', pre + 'igh', pre + 'i'],
            o_e: [pre + 'oa' + post, pre + 'ow' + post, pre + 'o' + post],
            oa: [vce('o'), pre + 'ow' + post, pre + 'o' + post],
            ow: [pre + 'oa' + post, pre + 'oe' + post, pre + 'o' + post],
            oe: [pre + 'ow', pre + 'oa', pre + 'o'],
            u_e: [pre + 'oo' + post, pre + 'ew' + post, pre + 'u' + post],
            ue: [pre + 'ew' + post, pre + 'oo' + post, pre + 'u' + post],
            ew: [pre + 'ue' + post, pre + 'oo' + post, pre + 'u' + post],
        }[p];
        return [...new Set(out.filter(x => x && x.length > 2 && x !== w && !REAL.has(x) && !/(.)\1\1/.test(x)))];
    }
    // Words that have at least two believable wrong spellings.
    const CHOOSABLE = ALL.filter(w => !OW_MID.includes(w) && misspell(w).length >= 2);

    // ── Why each spelling is right ──
    const WHY = {
        a_e: 'One vowel + one consonant + silent e: the silent e makes the a say its name.',
        ai: 'ai usually spells long a in the <b>middle</b> of a word.',
        ay: 'ay spells long a at the <b>end</b> of a word.',
        ee: 'This word uses the ee team. There is no rule for ee or ea — learn the word.',
        ea: 'This word uses the ea team. There is no rule for ee or ea — learn the word.',
        e_e: 'One vowel + one consonant + silent e: the silent e makes the e say its name.',
        i_e: 'One vowel + one consonant + silent e: the silent e makes the i say its name.',
        igh: 'igh spells long i, usually before a t or at the end of a word.',
        y: 'At the end of a short word, long i is usually spelled y.',
        ie: 'A few short words end in ie for long i (pie, tie, lie, die).',
        o_e: 'One vowel + one consonant + silent e: the silent e makes the o say its name.',
        oa: 'oa usually spells long o in the <b>middle</b> of a word.',
        ow: 'ow spells long o at the <b>end</b> of a word (or before a final n or l, as in grown and bowl).',
        oe: 'A few short words end in oe for long o (toe, hoe, doe).',
        u_e: 'One vowel + one consonant + silent e: the silent e makes the u say its name.',
        ue: 'ue spells long u at the end of a word. Learn which words use ue and which use ew.',
        ew: 'ew spells long u at the end of a word (or before s, as in news). Learn which words use ew.',
    };
    const why = w => `<b>${w}</b> uses <b>${show(PAT_OF[w])}</b>. ${WHY[PAT_OF[w]]}`;

    // Clues that pin down one word (several of these words have sound-alike partners).
    const CLUE = {
        cake: 'a sweet treat with candles on top', plane: 'it flies people across the sky', snake: 'a long animal with no legs',
        gate: 'a door in a fence', skate: 'to glide across the ice', lake: 'water with land all around it', grape: 'a small round fruit that grows in bunches',
        plate: 'you eat your dinner on it', cave: 'a dark hole in the side of a hill', game: 'something you play, like tag',
        tape: 'a sticky strip for wrapping gifts', whale: 'the biggest animal in the ocean', shape: 'a circle, a square or a triangle',
        rain: 'water that falls from the clouds', train: 'it runs on a track and toots its horn', snail: 'a slow animal that carries its shell',
        nail: 'you hit it with a hammer', paint: 'you put it on a wall with a brush', tail: 'the part a happy dog wags',
        chain: 'metal rings joined in a row', sail: 'the cloth that catches the wind on a boat', brain: 'the part of you that thinks',
        mail: 'letters that come to your house', wait: 'to stay until something happens',
        play: 'to have fun with a game or toy', hay: 'dry grass that horses eat', clay: 'soft, sticky earth for making pots',
        tray: 'a flat thing for carrying food and cups', gray: 'the color of a rain cloud', today: 'this very day', day: 'the opposite of night',
        tree: 'a tall plant with a trunk and leaves', bee: 'a buzzing insect that makes honey', sheep: 'a farm animal with a woolly coat',
        feet: 'you stand on them', queen: 'a woman who rules a kingdom', cheese: 'a food made from milk that mice love',
        wheel: 'a bike has two of these', teeth: 'you brush them twice a day', sleep: 'what you do in bed at night',
        green: 'the color of grass', three: 'the number after two', seed: 'a tiny thing you plant to grow a flower', week: 'seven days in a row',
        beach: 'sand by the ocean', leaf: 'a green part of a tree that falls in autumn', peach: 'a soft, fuzzy fruit',
        team: 'a group of players who play together', dream: 'a story your mind makes while you sleep', sea: 'a big body of salty water',
        tea: 'a hot drink made from leaves', teach: 'what a teacher does', eat: 'what you do with food', seal: 'a sea animal that barks and claps its flippers',
        beak: 'a bird\'s hard mouth', cream: 'thick white part of milk', eagle: 'a large bird with sharp eyes',
        kite: 'it flies on a string on a windy day', bike: 'you pedal it to ride', smile: 'what your face does when you are happy',
        five: 'the number after four', nine: 'the number after eight', slide: 'you go down it at the playground', hive: 'the home of a group of bees',
        prize: 'what you win in a contest', dime: 'a coin worth ten cents', vine: 'a plant that climbs and twists', white: 'the color of snow',
        night: 'the dark time when stars come out', light: 'what a lamp gives', high: 'far up, the opposite of low',
        bright: 'shining with lots of light', flight: 'a trip on an airplane', sight: 'the sense you use your eyes for', tight: 'the opposite of loose',
        cry: 'what you do when tears fall', fly: 'what birds and planes do', sky: 'the blue space above you', dry: 'the opposite of wet',
        shy: 'feeling nervous around new people', spy: 'a secret agent', fry: 'to cook in hot oil',
        pie: 'a baked dessert with a crust', tie: 'what you do to your shoelaces',
        nose: 'the part of your face you smell with', bone: 'what a dog likes to chew', rope: 'a thick, strong cord', home: 'the place where you live',
        stone: 'a small rock', smoke: 'the gray cloud that rises from a fire', globe: 'a round map of the Earth', phone: 'you use it to call someone',
        joke: 'something funny you tell', cone: 'the crunchy holder for a scoop of ice cream',
        boat: 'it floats on the water', goat: 'a farm animal with horns and a beard', coat: 'you wear it when it is cold',
        road: 'cars drive on it', soap: 'you wash your hands with it', toad: 'a bumpy animal like a frog', toast: 'bread that is browned in a toaster',
        coach: 'the person who trains a team', oak: 'a big tree that grows acorns', float: 'to stay on top of the water',
        snow: 'white flakes that fall in winter', crow: 'a big black bird that caws', pillow: 'you rest your head on it in bed',
        window: 'a glass opening in a wall', yellow: 'the color of a banana', shadow: 'the dark shape you make in the sun', arrow: 'it is shot from a bow',
        elbow: 'the bend in the middle of your arm', grow: 'to get bigger',
        toe: 'one of the five at the end of your foot', hoe: 'a garden tool for digging up weeds', doe: 'a mother deer',
        cube: 'a shape like a box or a block of ice', mule: 'an animal that is part horse and part donkey', flute: 'a music instrument you blow across',
        tube: 'a long hollow pipe', huge: 'very, very big', cute: 'sweet and pretty, like a kitten', rule: 'something you must follow in a game', tune: 'a song\'s melody',
        blue: 'the color of a clear sky', glue: 'sticky stuff for paper', clue: 'a hint that helps solve a mystery', true: 'not false',
        chew: 'what your teeth do to food', few: 'not many', crew: 'the people who work on a ship', stew: 'a thick soup with meat and vegetables',
        new: 'the opposite of old', dew: 'tiny drops of water on the grass in the morning', jewel: 'a shiny gem in a crown',
    };
    const CLUE_WORDS = Object.keys(CLUE);
    for (const w of CLUE_WORDS) if (!PAT_OF[w]) throw new Error('clue word not in a list: ' + w);

    // Position drill words: ai (middle) vs ay (end); oa (middle) vs ow (end).
    // oa words ending in n or l are left out, because ow can come before a final n or l (grown, bowl).
    const POS = {
        a: [...W.ai.filter(w => w !== 'afraid' && w !== 'explain' && w !== 'remain'), ...W.ay.filter(w => w.length <= 6)],
        o: [...W.oa.filter(w => !/[nl]$/.test(w) && w !== 'oatmeal' && w !== 'approach'), ...W.ow.filter(w => w.length <= 5)],
    };

    // Sentences with long-vowel words in { }.
    const SENT = [
        'We sailed our toy {boat} across the {lake}.', 'The {snail} left a shiny {trail} on the path.', 'Can we {play} outside {today}?',
        'The {queen} wore a long {green} cape.', 'My kite flew {high} into the {sky}.', 'A {goat} tried to {chew} my {coat}!',
        'We ate a ripe {peach} at the {beach}.', 'The {bright} {light} woke me up.', 'Please {wipe} your {feet} on the mat.',
        'The {crew} ate hot {stew} on the ship.', 'Put some {glue} on the {blue} paper.', 'There are seven days in a {week}.',
        'My {nose} was cold from the {snow}.', 'The {train} was {late} because of the {rain}.', 'At {night} the stars {shine}.',
        'We had {cheese} and {toast} for lunch.', 'Our {team} will {meet} at the field.', 'Dad will {bake} a {cake} for my birthday.',
        'The {sheep} ate {wheat} in the field.', 'I {hope} the {rope} is long enough.', 'She rode her {bike} for {five} miles.',
        'The baby began to {cry} when the {tray} fell.', 'We {grow} pumpkins by the {road}.', 'Ten {geese} flew over the {stream}.',
        'Please {chew} your {meal} slowly.', 'Can you {tie} your shoes by yourself?', 'I had apple {pie} with ice {cream}.',
        'Brush your {teeth} before you go to {sleep}.', 'The {mule} carried a {huge} pack up the hill.', 'A {toad} hopped over my {toe}.',
        'We {made} a {snake} out of {clay}.', 'We sat on a big {stone} near the {stream}.', 'Plant each {seed} in a straight {line}.',
        'The {flute} played a happy {tune}.', 'Let\'s not {waste} any more {time}.', 'I found a {clue} under my {pillow}.',
        'A {bee} buzzed around the {tree}.', 'Mom will {paint} the {gate} {white}.', 'A {crow} landed by the {window}.',
        'We {flew} on a {plane} to visit Grandma.', 'Our {coach} told us to {stay} on the field.', 'The {whale} swam far {away}.',
        'I {drew} a big {yellow} sun.', 'Let\'s {float} on our backs in the {lake}.', 'A {few} kids wore {cute} hats.',
        'A {doe} and her fawn ate grass in the {meadow}.', 'The {smoke} rose from the {stove}.', 'Wash with {soap} and {clean} water.',
        'The {wheel} on my wagon is {loose}.', 'My dog likes to {hide} his {bone}.', 'Did you {read} the {note} I left?',
        'The {wind} {blew} the {leaf} off the {tree}.', 'Our class went on a {field} trip to the {coast}.',
    ];
    // Only slots we can respell by rule (loose, read, wind, field are not in the lists, so those slots are skipped).
    const isSlot = w => !!PAT_OF[w] && !OW_MID.includes(w);
    const fillS = (s, fn) => s.replace(/\{(\w+)\}/g, (_, w) => fn(w));
    const SLOTS = [];
    SENT.forEach((s, si) => { [...s.matchAll(/\{(\w+)\}/g)].forEach((m, k) => { if (isSlot(m[1]) && misspell(m[1]).length) SLOTS.push([si, k, m[1]]); }); });

    // Sound-alike pairs: the long-vowel spelling changes the meaning.
    const HOMO = [
        ['The dog wagged its ___.', 'tail', 'tale'], ['Grandma told us a funny ___ about her cat.', 'tale', 'tail'],
        ['The ___ landed at the airport.', 'plane', 'plain'], ['I like ___ toast with nothing on it.', 'plain', 'plane'],
        ['The lion shook its long, shaggy ___.', 'mane', 'main'], ['We walked down ___ Street to the library.', 'Main', 'Mane'],
        ['The boat raised its ___ and caught the wind.', 'sail', 'sale'], ['The shoe store is having a big ___.', 'sale', 'sail'],
        ['Fill the ___ with water from the well.', 'pail', 'pale'], ['Ben looked ___ when he felt sick.', 'pale', 'pail'],
        ['She tied a belt around her ___.', 'waist', 'waste'], ['Turn off the tap so you don\'t ___ water.', 'waste', 'waist'],
        ['I have a ___ in my tummy.', 'pain', 'pane'], ['A ball broke a ___ of glass in the window.', 'pane', 'pain'],
        ['Let\'s ___ at the park at noon.', 'meet', 'meat'], ['The butcher sells ___ and fish.', 'meat', 'meet'],
        ['Can you ___ the boats from here?', 'see', 'sea'], ['Fish and whales live in the ___.', 'sea', 'see'],
        ['School starts next ___.', 'week', 'weak'], ['After being sick, my legs felt ___.', 'weak', 'week'],
        ['A blister grew on the ___ of my foot.', 'heel', 'heal'], ['The cut on my knee will ___ in a few days.', 'heal', 'heel'],
        ['A ___ is a dark red root vegetable.', 'beet', 'beat'], ['Our team ___ the Tigers last night.', 'beat', 'beet'],
        ['No fair — don\'t ___ while I hide!', 'peek', 'peak'], ['The climbers reached the mountain ___.', 'peak', 'peek'],
        ['The bridge is made of strong ___.', 'steel', 'steal'], ['The raccoon tried to ___ our snacks.', 'steal', 'steel'],
        ['The baby chick went "___, ___!"', 'cheep', 'cheap'], ['This toy was ___; it cost only a dollar.', 'cheap', 'cheep'],
        ['The golfer set the ball on a ___.', 'tee', 'tea'], ['Would you like a cup of hot ___?', 'tea', 'tee'],
        ['A tiny ___ jumped onto the dog.', 'flea', 'flee'], ['The deer will ___ if they hear us.', 'flee', 'flea'],
        ['This ___ leads to the farm.', 'road', 'rode'], ['Yesterday I ___ my bike to school.', 'rode', 'road'],
        ['I stubbed my big ___ on the step.', 'toe', 'tow'], ['The truck will ___ our car to the garage.', 'tow', 'toe'],
        ['We heard a ___ when Dad lifted the heavy box.', 'groan', 'grown'], ['My puppy has ___ so big!', 'grown', 'groan'],
        ['The king sat on his golden ___.', 'throne', 'thrown'], ['The ball was ___ over the fence.', 'thrown', 'throne'],
        ['The wind ___ my hat away.', 'blew', 'blue'], ['My favorite color is ___.', 'blue', 'blew'],
        ['The grass was wet with morning ___.', 'dew', 'due'], ['My library book is ___ back on Friday.', 'due', 'dew'],
        ['I ___ my bed before breakfast.', 'made', 'maid'], ['The hotel ___ brought us clean towels.', 'maid', 'made'],
        ['Did the ___ come yet? I am waiting for a letter.', 'mail', 'male'], ['The ___ lion has a big, shaggy mane.', 'male', 'mail'],
        ['Please ___ for me by the front door.', 'wait', 'weight'], ['The scale shows the ___ of the box.', 'weight', 'wait'],
        ['My dog dug a deep ___ in the yard.', 'hole', 'whole'], ['I ate the ___ sandwich by myself!', 'whole', 'hole'],
        ['I smell flowers with my ___.', 'nose', 'knows'], ['She ___ all the words to the song.', 'knows', 'nose'],
        ['Have you ___ my red hat?', 'seen', 'scene'], ['We acted out a funny ___ from the play.', 'scene', 'seen'],
        ['The ___ rode a horse and carried a shield.', 'knight', 'night'], ['The stars shine at ___.', 'night', 'knight'],
        ['Please ___ your name at the top of the page.', 'write', 'right'], ['Turn ___ at the corner.', 'right', 'write'],
        ['The boat was ___ to the dock with a rope.', 'tied', 'tide'], ['At low ___, we found crabs on the beach.', 'tide', 'tied'],
        ['I got a ___ bike for my birthday.', 'new', 'knew'], ['I ___ the answer right away.', 'knew', 'new'],
    ];

    // What each sound-alike means (for the explanations).
    const MEANS = {
        tail: 'the part an animal wags', tale: 'a story', plane: 'an airplane', plain: 'simple, with nothing added',
        mane: 'the long hair on the neck of a lion or horse', main: 'the most important; also part of a street name', sail: 'the cloth that catches wind on a boat',
        sale: 'a time when things cost less', pail: 'a bucket', pale: 'light in color',
        waist: 'the middle of your body', waste: 'to use up carelessly', pain: 'a hurt feeling', pane: 'one sheet of glass in a window',
        meet: 'to get together', meat: 'food from animals', see: 'to look with your eyes', sea: 'a big body of salty water',
        week: 'seven days', weak: 'not strong', heel: 'the back of your foot', heal: 'to get better',
        beet: 'a red root vegetable', beat: 'won against', peek: 'to take a quick look', peak: 'the top of a mountain',
        steel: 'a strong metal', steal: 'to take something that is not yours', cheep: 'the sound a baby bird makes', cheap: 'costing little',
        tee: 'the little peg that holds a golf ball', tea: 'a hot drink', flea: 'a tiny jumping bug', flee: 'to run away',
        road: 'a street', rode: 'the past of ride', toe: 'a part of your foot', tow: 'to pull with a rope or chain',
        groan: 'a low sound of pain or effort', grown: 'got bigger (past of grow)', throne: 'a king or queen\'s chair', thrown: 'the past of throw',
        blew: 'the past of blow', blue: 'a color', dew: 'water drops on grass in the morning', due: 'expected; must be returned',
        made: 'the past of make', maid: 'a person who cleans rooms', mail: 'letters and packages', male: 'a boy or man, or a father animal',
        wait: 'to stay until something happens', weight: 'how heavy something is', hole: 'an opening or a hollow place', whole: 'all of something',
        nose: 'the part of your face you smell with', knows: 'has learned; is sure of', seen: 'the past of see (have seen)', scene: 'one part of a play or story',
        knight: 'a soldier in armor long ago', night: 'the dark time of day', write: 'to put words on paper', right: 'correct; the opposite of left',
        tied: 'the past of tie: fastened with a knot', tide: 'the rise and fall of the sea', new: 'not old', knew: 'the past of know',
    };

    // Words that break the pattern: silent e but no long vowel; ea that does not say long e; ow that says "ow!".
    const TRICKY = {
        e: { words: ['have', 'give', 'come', 'some', 'done', 'love', 'glove', 'above', 'none', 'one', 'gone', 'shove', 'move', 'prove', 'lose'],
            regular: [...W.a_e, ...W.i_e, ...W.o_e].filter(w => w.length <= 5),
            q: 'In which word does the silent e <b>NOT</b> make the vowel say its name?',
            sol: w => `In <b>${w}</b> the vowel does not say its name, even with a silent e. It is a tricky word to learn by heart${/ve$/.test(w) ? ' — the e is there because English words do not end in v' : ''}.` },
        ea: { words: ['head', 'bread', 'dead', 'spread', 'thread', 'breath', 'health', 'sweat', 'ready', 'heavy', 'feather', 'weather', 'sweater', 'instead', 'great', 'break', 'steak'],
            regular: W.ea.filter(w => w.length <= 6),
            q: 'In which word does <b>ea</b> <b>NOT</b> say long e?',
            sol: w => `In <b>${w}</b>, ea says ${['great', 'break', 'steak'].includes(w) ? 'long a' : 'short e'}, not long e. Learn it as a tricky word.` },
        ow: { words: ['cow', 'now', 'how', 'town', 'brown', 'crown', 'owl', 'clown', 'frown', 'gown', 'down', 'howl', 'growl', 'crowd', 'flower', 'tower', 'shower', 'power'],
            regular: W.ow.filter(w => w.length <= 5),
            q: 'In which word does <b>ow</b> <b>NOT</b> say long o?',
            sol: w => `In <b>${w}</b>, ow says "ow" — the sound you make when you get hurt. In the other words it says long o.` },
    };

    const soundHint = 'Say the word slowly. Which vowel says its own name?';

    LA.register({
        course: 'spelling',
        id: 1,
        goals: [
            'Hear the difference between a <b>short</b> vowel (cap) and a <b>long</b> vowel that says its name (cape).',
            'Use a <b>silent e</b> to make a vowel long: a_e, i_e, o_e, u_e.',
            'Spell long vowels with <b>vowel teams</b>: ai/ay, ee/ea, igh/y/ie, oa/ow/oe, ue/ew.',
            'Use <b>where</b> the sound is in the word to choose: ai and oa in the middle, ay and ow at the end.',
            'Spot the tricky words that break the pattern, and fix long-vowel mistakes in sentences.',
        ],
        reminder: 'Silent e makes the vowel say its name (cap → cape). ai and oa go in the middle (rain, boat); ay and ow go at the end (play, snow). Long i at the end is usually y (cry).',
        tutorial: [
            {
                h: 'Short or long?',
                html: `<p>Every vowel (a, e, i, o, u) has two main sounds. The <b>short</b> sound is the one in <i>cat, bed, pig, hot, bug</i>.
                    The <b>long</b> sound is easy to remember: the vowel <b>says its own name</b>.</p>
                    <table><tr><th>Vowel</th><th>Short sound</th><th>Long sound (says its name)</th></tr>
                    <tr><td>a</td><td>c<b>a</b>p</td><td>c<b>a</b>pe, r<b>ai</b>n, pl<b>ay</b></td></tr>
                    <tr><td>e</td><td>b<b>e</b>d</td><td>s<b>ee</b>d, b<b>ea</b>ch, th<b>e</b>s<b>e</b></td></tr>
                    <tr><td>i</td><td>p<b>i</b>n</td><td>p<b>i</b>n<b>e</b>, n<b>igh</b>t, cr<b>y</b>, p<b>ie</b></td></tr>
                    <tr><td>o</td><td>h<b>o</b>p</td><td>h<b>o</b>p<b>e</b>, b<b>oa</b>t, sn<b>ow</b>, t<b>oe</b></td></tr>
                    <tr><td>u</td><td>c<b>u</b>b</td><td>c<b>u</b>b<b>e</b>, bl<b>ue</b>, n<b>ew</b></td></tr></table>
                    <div class="la-key">A vowel on its own in a short word usually says its <b>short</b> sound. To make it <b>long</b>, English uses
                    one of two tools: a <b>silent e</b> at the end, or a <b>vowel team</b> (two letters working together).</div>`,
            },
            {
                h: 'Tool 1: the silent e',
                html: `<p>Add an <b>e</b> to the end of a short word and something magic happens: the e makes no sound itself, but it makes the
                    vowel before it say its name. We call this pattern <b>vowel – consonant – e</b> (a_e, i_e, o_e, u_e, e_e).</p>
                    <div class="la-rule">cap → cap<b>e</b> &nbsp;|&nbsp; kit → kit<b>e</b> &nbsp;|&nbsp; hop → hop<b>e</b> &nbsp;|&nbsp; cub → cub<b>e</b> &nbsp;|&nbsp; them → them<b>e</b></div>
                    <div class="la-chips"><span>mad → made</span><span>pin → pine</span><span>not → note</span><span>tub → tube</span><span>plan → plane</span><span>rid → ride</span></div>
                    <div class="la-tip"><b>Trick:</b> the silent e "reaches over" one consonant and taps the vowel on the shoulder:
                    "Say your name!" That is why it only works with <b>one</b> consonant in between (or sometimes two, as in <i>taste</i>).</div>
                    <div class="la-warn"><b>Tricky words:</b> some words have a silent e but the vowel is <b>not</b> long: <i>have, give, come, some,
                    done, love, one, gone, move</i>. Many end in <b>ve</b> because no English word ends in v, so the e is just there to keep v company.
                    Learn these by heart.</div>`,
            },
            {
                h: 'Tool 2: vowel teams',
                html: `<p>A <b>vowel team</b> is two (or three) letters that work together to make one long vowel sound. A handy saying for many of
                    them: <b>"When two vowels go walking, the first one does the talking."</b> In <i>rain</i> you hear the a; in <i>boat</i> you hear the o.</p>
                    <table><tr><th>Long sound</th><th>Silent e</th><th>Vowel teams</th></tr>
                    <tr><td>long a</td><td>cake</td><td>ai (rain), ay (play)</td></tr>
                    <tr><td>long e</td><td>these</td><td>ee (seed), ea (beach)</td></tr>
                    <tr><td>long i</td><td>kite</td><td>igh (night), y (cry), ie (pie)</td></tr>
                    <tr><td>long o</td><td>hope</td><td>oa (boat), ow (snow), oe (toe)</td></tr>
                    <tr><td>long u</td><td>cube</td><td>ue (blue), ew (new)</td></tr></table>
                    <div class="la-key">One sound, several spellings. Your job is to pick the right one — and <b>where</b> the sound comes in the
                    word is your best clue.</div>`,
            },
            {
                h: 'Long a: a_e, ai, ay',
                html: `<p>Listen for where the long a sound comes.</p>
                    <div class="la-cols"><div><h4>ai — in the middle</h4><p>r<b>ai</b>n, tr<b>ai</b>n, p<b>ai</b>nt, sn<b>ai</b>l, w<b>ai</b>t</p></div>
                    <div><h4>ay — at the end</h4><p>pl<b>ay</b>, d<b>ay</b>, st<b>ay</b>, tr<b>ay</b>, tod<b>ay</b></p></div>
                    <div><h4>a_e — silent e</h4><p>c<b>a</b>k<b>e</b>, g<b>a</b>m<b>e</b>, sn<b>a</b>k<b>e</b>, pl<b>a</b>t<b>e</b></p></div></div>
                    <div class="la-rule">ay is for the end of a word. A word never ends in ai.</div>
                    <div class="la-tip">If the long a is in the middle, it can be ai <b>or</b> a_e (<i>rain</i> but <i>cane</i>). Read lots, and learn which
                    words use which. Words like <i>tail/tale</i> and <i>plain/plane</i> sound the same but mean different things!</div>
                    <p><b>Bonus spellings</b> you will meet: <i>eigh</i> (eight, weigh) and <i>ey</i> (they, grey/gray).</p>`,
            },
            {
                h: 'Long e: ee, ea (and e_e)',
                html: `<p>Long e is usually spelled <b>ee</b> or <b>ea</b>, and both can go anywhere in a word: <i>tree, seed, sea, beach</i>.
                    There is no rule that tells you which one — you have to learn each word.</p>
                    <div class="la-cols"><div><h4>ee</h4><p>tree, sheep, green, sleep, cheese, queen, week</p></div>
                    <div><h4>ea</h4><p>sea, beach, team, leaf, dream, peach, eat</p></div>
                    <div><h4>e_e (rare)</h4><p>these, theme, complete, athlete</p></div></div>
                    <div class="la-tip"><b>Memory tricks:</b> "We <b>eat</b> at the s<b>ea</b> and b<b>ea</b>ch." "Thr<b>ee</b> sh<b>ee</b>p sl<b>ee</b>p und<b>er</b> a tr<b>ee</b>."
                    Make up your own silly sentence for words you keep missing.</div>
                    <div class="la-warn"><b>Watch out:</b> ea does not always say long e. In <i>head, bread, ready</i> it says short e, and in
                    <i>great, break, steak</i> it says long a.</div>
                    <p>Tiny words like <i>be, me, he, we, she</i> use just one e.</p>`,
            },
            {
                h: 'Long i: i_e, igh, y, ie',
                html: `<table><tr><th>Spelling</th><th>Where it goes</th><th>Examples</th></tr>
                    <tr><td>i_e</td><td>middle, with a silent e</td><td>kite, smile, bike, five</td></tr>
                    <tr><td>igh</td><td>before t, or at the end</td><td>night, light, bright, high, sigh</td></tr>
                    <tr><td>y</td><td>end of a short word</td><td>cry, fly, sky, my, try</td></tr>
                    <tr><td>ie</td><td>end of a few short words</td><td>pie, tie, lie, die</td></tr></table>
                    <div class="la-rule">Long i at the very end of a word is usually <b>y</b>: cr<b>y</b>, sk<b>y</b>, repl<b>y</b>.</div>
                    <div class="la-tip">The <b>gh</b> in igh is silent. Picture the word: "<b>i g</b>o <b>h</b>ome at n<b>igh</b>t."</div>
                    <p>A few words use i alone for long i before two consonants: <i>kind, find, mild, child, wild</i>.</p>`,
            },
            {
                h: 'Long o and long u',
                html: `<div class="la-cols"><div><h4>Long o</h4><ul>
                    <li><b>oa</b> in the middle: b<b>oa</b>t, r<b>oa</b>d, s<b>oa</b>p</li>
                    <li><b>ow</b> at the end: sn<b>ow</b>, gr<b>ow</b>, wind<b>ow</b></li>
                    <li><b>o_e</b>: h<b>o</b>p<b>e</b>, b<b>o</b>n<b>e</b>, n<b>o</b>s<b>e</b></li>
                    <li><b>oe</b> at the end of a few words: t<b>oe</b>, h<b>oe</b>, d<b>oe</b></li></ul></div>
                    <div><h4>Long u (says "you" or "oo")</h4><ul>
                    <li><b>u_e</b>: c<b>u</b>b<b>e</b>, fl<b>u</b>t<b>e</b>, h<b>u</b>g<b>e</b></li>
                    <li><b>ue</b> at the end: bl<b>ue</b>, gl<b>ue</b>, tr<b>ue</b></li>
                    <li><b>ew</b> at the end: n<b>ew</b>, ch<b>ew</b>, gr<b>ew</b></li></ul></div></div>
                    <div class="la-rule">oa goes in the middle, ow goes at the end — just like ai and ay!</div>
                    <div class="la-warn"><b>Two jobs for ow:</b> ow says long o in <i>snow</i>, but "ow!" in <i>cow, town, owl</i>. You will learn
                    the "ow!" sound in the next step. ow can also come before a final n or l: <i>grown, bowl</i>.</div>
                    <div class="la-tip">ue and ew both come at the end, so you must learn each word. "The cr<b>ew</b> ch<b>ew</b>ed st<b>ew</b>" — the ew words
                    are the most common.</div>`,
            },
            {
                h: 'Putting it together: four questions',
                html: `<p>When you need to spell a word with a long vowel, ask:</p>
                    <ol><li><b>Which vowel</b> says its name? (a, e, i, o or u)</li>
                    <li><b>Where</b> is the sound? At the <b>end</b> → think ay, ow, y, ue, ew, ie, oe. In the <b>middle</b> → think ai, oa, ee, ea, igh, or a silent e.</li>
                    <li>Is there <b>one consonant</b> after the vowel at the end of the word? → a silent e may be the answer (c<b>a</b>k<b>e</b>).</li>
                    <li>Does it <b>look right</b>? Write it two ways and pick the one you have seen in books.</li></ol>
                    <div class="la-tip"><b>Study routine:</b> Look at the word, Say it, Cover it, Write it, Check it. Then sort your list into
                    columns by spelling pattern (ai / ay / a_e …). Sorting helps your brain notice where each pattern goes.</div>`,
            },
        ],
        summary: [
            { topic: 'Silent e', points: ['Vowel + consonant + e → long vowel: cap → cape', 'Tricky: have, give, come, love, done'] },
            { topic: 'Where it goes', points: ['ai, oa in the middle: rain, boat', 'ay, ow at the end: play, snow', 'Long i at the end → y: cry'] },
            { topic: 'Learn by heart', points: ['ee or ea: tree, sea', 'ue or ew: blue, new', 'Sound-alikes: tail/tale, meet/meat'] },
            { topic: 'Other long spellings', points: ['igh: night, high', 'ie, oe at the end: pie, toe'] },
        ],
        examples: [
            { title: 'Magic e', q: 'Add a silent e to <b>hop</b>. What is the new word, and how does it sound?', steps: ['<i>hop</i> has a short o.', 'Add e at the end → <i>hope</i>.', 'The silent e makes the o say its name: h-ō-p.'], answer: '<b>hope</b> (long o)' },
            { title: 'Which letters?', q: 'Which letters spell the long o sound in <b>boat</b>: o_e, oa, ow or oe?', steps: ['Say it: b-<i>oa</i>-t. The long o is in the middle.', 'Look at the letters between b and t: o and a.', 'They make the vowel team <b>oa</b>.'], answer: '<b>oa</b>' },
            { title: 'ai or ay?', q: 'Long a: <b>pl _ _</b> (a game or fun). Write the word with ai or ay.', steps: ['The long a sound comes at the <b>end</b> of the word.', 'At the end of a word, long a is spelled ay — never ai.', 'So the word is <i>play</i>.'], answer: '<b>play</b>' },
            { title: 'Choose the right spelling', q: 'Which is correct: <b>rane</b>, <b>rayn</b> or <b>rain</b>?', steps: ['The long a is in the middle, so ay is out (ay goes at the end).', 'It could be ai or a_e — which looks right? Think of words you have read: train, rain, brain.', 'The word for water falling from clouds is <i>rain</i>.'], answer: '<b>rain</b>' },
            { title: 'Sort the words', q: 'Sort by the long i spelling, in this order — igh, y, i_e: <i>kite, light, fly</i>.', steps: ['<i>light</i> has igh.', '<i>fly</i> ends in y.', '<i>kite</i> has i + t + silent e.'], answer: '<b>light, fly, kite</b>' },
            { title: 'Sound-alikes', q: '"The dog wagged its ___." <b>tail</b> or <b>tale</b>?', steps: ['Both words sound the same.', '<i>tale</i> means a story; <i>tail</i> is the part an animal wags.', 'The sentence is about a dog\'s body part.'], answer: '<b>tail</b>' },
            { title: 'Proofread', q: 'Find the misspelled word: "The <i>trane</i> went past the <i>lake</i>."', steps: ['<i>lake</i>: a + k + silent e — correct.', '<i>trane</i>: this word is spelled with the ai team, like <i>rain</i>.', 'Correct spelling: <i>train</i>.'], answer: '<b>trane → train</b>' },
        ],
        practice: [
            {
                id: 'magic-e', name: 'Magic e', level: 1,
                directions: 'Add or take away a silent e. Write the new word.',
                gen(rng) {
                    const PAIRS = [['cap', 'cape'], ['tap', 'tape'], ['mad', 'made'], ['hat', 'hate'], ['can', 'cane'], ['man', 'mane'],
                        ['pan', 'pane'], ['plan', 'plane'], ['rat', 'rate'], ['mat', 'mate'], ['pal', 'pale'], ['scrap', 'scrape'],
                        ['fad', 'fade'], ['fat', 'fate'], ['past', 'paste'], ['bit', 'bite'], ['kit', 'kite'], ['hid', 'hide'], ['rid', 'ride'],
                        ['pin', 'pine'], ['fin', 'fine'], ['dim', 'dime'], ['slid', 'slide'], ['spin', 'spine'], ['rip', 'ripe'],
                        ['shin', 'shine'], ['strip', 'stripe'], ['quit', 'quite'], ['sit', 'site'],
                        ['hop', 'hope'], ['not', 'note'], ['rob', 'robe'], ['cod', 'code'], ['rod', 'rode'], ['tub', 'tube'], ['cub', 'cube'], ['cut', 'cute'], ['us', 'use'], ['hug', 'huge'],
                        ['them', 'theme']];
                    const [s, l] = rng.pick(PAIRS);
                    const v = l.match(/[aeiou](?=[^aeiou]+e$)/)[0];
                    if (rng.bool()) {
                        return { q: `Add a silent e to ${b(s)}. Write the new word.`, ans: LA.text(l), hint: 'Put an e on the end. Now say the word — the vowel says its name!', sol: `${s} + e = <b>${l}</b>. The short ${v} in <i>${s}</i> becomes a long ${v} in <i>${l}</i>.` };
                    }
                    return { q: `Take away the silent e from ${b(l)}. Write the new word.`, ans: LA.text(s), hint: 'Drop the e at the end. What happens to the vowel sound?', sol: `${l} − e = <b>${s}</b>. Without the silent e, the ${v} goes back to its short sound.` };
                },
            },
            {
                id: 'which-letters', name: 'Which letters make the sound?', level: 1,
                directions: 'Which letters spell the long vowel sound in the word? Circle the letter.',
                gen(rng) {
                    const w = rng.pick(ALL);
                    const p = PAT_OF[w], s = SOUND_OF[p];
                    return {
                        q: `Which letters spell the <b>${SOUND[s].name}</b> sound in <b>${w}</b>?`,
                        ans: LA.mc(null, show(p), SOUND[s].pats.map(show), { keepOrder: true, inline: true }),
                        hint: 'Find the letters that make the vowel say its name. Is there an e at the end that you cannot hear?',
                        sol: why(w),
                    };
                },
            },
            {
                id: 'vowel-sound', name: 'Which long vowel?', level: 1,
                directions: 'Say the word. Which long vowel sound do you hear? Circle the letter.',
                gen(rng) {
                    const w = rng.pick(ONE_SYL);
                    const s = SOUND_OF[PAT_OF[w]];
                    const names = ['long a', 'long e', 'long i', 'long o', 'long u'];
                    return {
                        q: `Which long vowel sound do you hear in <b>${w}</b>?`,
                        ans: LA.mc(null, SOUND[s].name, names, { keepOrder: true, inline: true }),
                        hint: soundHint,
                        sol: `In <b>${w}</b> you hear <b>${SOUND[s].name}</b>, spelled <b>${show(PAT_OF[w])}</b>.`,
                    };
                },
            },
            {
                id: 'position', name: 'ai or ay? oa or ow?', level: 2,
                directions: 'Fill in the missing vowel team and write the whole word. Remember where each team goes.',
                gen(rng) {
                    const s = rng.pick(['a', 'o']);
                    const w = rng.pick(POS[s]);
                    const p = PAT_OF[w];
                    const pair = s === 'a' ? 'ai or ay' : 'oa or ow';
                    const end = p === 'ay' || p === 'ow';
                    return {
                        q: `${s === 'a' ? 'Long a' : 'Long o'}: <b>${frame(w, p)}</b> &nbsp;(${pair}?) Write the word.`,
                        ans: fillAns(w, p),
                        hint: 'Is the missing sound at the end of the word, or in the middle with letters after it?',
                        sol: `The sound is ${end ? 'at the <b>end</b>' : 'in the <b>middle</b>'}, so use <b>${p}</b>: <b>${w}</b>.`,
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
                        hint: `The word has the ${SOUND[SOUND_OF[p]].name} sound. ${p.includes('_') ? 'One blank is in the middle and one is at the very end.' : (p.length === 1 ? 'One letter is missing.' : `${p.length} letters are missing, side by side.`)}`,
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
                        q: `Which word is spelled correctly?`,
                        ans: LA.mc(rng, w, rng.sample(misspell(w), 2), { inline: true }),
                        hint: 'Where is the long vowel sound — in the middle or at the end? Which one looks like words you have read?',
                        sol: why(w),
                    };
                },
            },
            {
                id: 'odd-one-out', name: 'Odd one out', level: 2,
                directions: 'All four words have the same long vowel sound. Three spell it the same way. Circle the word that is different.',
                gen(rng) {
                    const s = rng.pick(['a', 'e', 'i', 'o', 'u']);
                    const pats = SOUND[s].pats.filter(p => W[p].length >= 10);
                    const [same, diff] = rng.sample(pats, 2);
                    const three = rng.sample(W[same], 3);
                    const odd = rng.pick(W[diff]);
                    return {
                        q: `Which word spells the <b>${SOUND[s].name}</b> sound differently?`,
                        ans: LA.mc(rng, odd, three, { inline: true }),
                        hint: 'Underline the letters that make the long vowel in each word. Which word does not match?',
                        sol: `<i>${three.join(', ')}</i> all use <b>${show(same)}</b>. <b>${odd}</b> uses <b>${show(diff)}</b>.`,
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
                    const wrong = rng.sample(misspell(w), 2);
                    return { q, ans: LA.mc(rng, w, wrong, { inline: true }), hint: `Listen for the ${SOUND[SOUND_OF[PAT_OF[w]]].name} sound. Where is it in the word?`, sol: why(w) };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const w = rng.pick(CLUE_WORDS);
                    return { q: `🔊 Press <b>Listen</b> and spell the word you hear. (Clue: ${CLUE[w]}.)`, say: w, ans: LA.text(w), hint: `It has the ${SOUND[SOUND_OF[PAT_OF[w]]].name} sound.`, sol: why(w) };
                },
            },
            {
                id: 'word-sort', name: 'Sort by spelling', level: 3,
                directions: 'Sort the words by how they spell the long vowel. Write them in the order asked, separated by commas.',
                gen(rng) {
                    const s = rng.pick(['a', 'a', 'e', 'i', 'i', 'o', 'o', 'u']);
                    const pats = rng.shuffle(SOUND[s].pats.filter(p => W[p].length >= 10)).slice(0, 3);
                    const words = pats.map(p => rng.pick(W[p]));
                    const shown = rng.shuffle(words);
                    return {
                        q: `Words: <i>${shown.join(', ')}</i>. Write them in this order: ${pats.map(p => `<b>${p}</b>`).join(', ')}.`,
                        ans: LA.seq(words),
                        hint: `Find the letters that spell the ${SOUND[s].name} sound in each word. Then match them to the order.`,
                        sol: pats.map((p, j) => `${p}: <b>${words[j]}</b>`).join(' · '),
                    };
                },
            },
            {
                id: 'homophones', name: 'Sound-alike words', level: 3,
                directions: 'The two words sound the same. Circle the one that fits the sentence.',
                gen(rng) {
                    const [s, right, wrong] = rng.pick(HOMO);
                    return {
                        q: s.replace(/___(, ___)?/, m => m.includes(',') ? `${LA.blank}, ${LA.blank}` : LA.blank),
                        ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Both words sound alike. Think about what each one means.',
                        sol: `<b>${right}</b> means ${MEANS[right.toLowerCase()]}, which fits here. <i>${wrong}</i> means ${MEANS[wrong.toLowerCase()]}.`,
                    };
                },
            },
            {
                id: 'tricky', name: 'Tricky words', level: 3,
                directions: 'Read each word aloud. Circle the word that breaks the pattern.',
                gen(rng) {
                    const t = TRICKY[rng.pick(['e', 'e', 'ea', 'ow'])];
                    const odd = rng.pick(t.words);
                    return {
                        q: t.q,
                        ans: LA.mc(rng, odd, rng.sample(t.regular, 3), { inline: true }),
                        hint: 'Say each word out loud slowly. Listen to the vowel.',
                        sol: t.sol(odd),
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
                        hint: 'Read slowly. Check each word with a long vowel sound: is it the right team or silent-e pattern?',
                        sol: `<b>${bad}</b> should be <b>${w}</b>. ${why(w)}`,
                    };
                },
            },
        ],
        assignment: [['magic-e', 5], ['which-letters', 5], ['vowel-sound', 3], ['position', 5], ['clue-word', 5], ['choose', 5],
            ['odd-one-out', 3], ['sentence', 4], ['word-sort', 3], ['homophones', 4], ['tricky', 3], ['proofread', 4]],
    });
})();
