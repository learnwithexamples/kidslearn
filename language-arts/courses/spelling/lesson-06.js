/* Spelling · Step 6 · Adding -ed and -ing (reference lesson: rule-based generators). */
(function () {
    'use strict';
    const b = LA.b;

    // ── Word lists, one per rule. Every word here is checked to follow its rule. ──
    const W = {
        // Rule 1 — just add (two vowels, two final consonants, or ends in w / x)
        add: ['jump', 'help', 'walk', 'talk', 'kick', 'rest', 'paint', 'melt', 'crash', 'wish', 'splash', 'pull', 'fill', 'laugh',
            'look', 'cook', 'rain', 'float', 'shout', 'count', 'print', 'start', 'turn', 'learn', 'mark', 'wait', 'clean', 'rush',
            'pass', 'yell', 'test', 'peel', 'hunt', 'need', 'snow', 'fix', 'mix', 'box', 'row', 'glow', 'relax', 'sail', 'boil',
            'scream', 'dust', 'fold', 'jump', 'pick', 'spell', 'thank', 'twist', 'growl', 'kneel', 'greet'],
        // Rule 2 — drop the silent e
        e: ['bake', 'smile', 'hope', 'skate', 'wave', 'close', 'share', 'dance', 'race', 'hike', 'joke', 'poke', 'rake', 'chase',
            'taste', 'scare', 'stare', 'care', 'move', 'save', 'wipe', 'bounce', 'sneeze', 'tickle', 'giggle', 'juggle', 'trade',
            'score', 'invite', 'decide', 'explore', 'arrive', 'believe', 'complete', 'name', 'blame', 'tape', 'smile', 'glide',
            'erase', 'squeeze', 'whistle', 'settle', 'promise', 'serve', 'type', 'paste', 'nibble'],
        // Rule 3 — 1-1-1: one syllable, one short vowel, one final consonant → double it
        dbl: ['hop', 'stop', 'drop', 'clap', 'grab', 'plan', 'skip', 'trip', 'hug', 'rub', 'nod', 'pat', 'chat', 'beg', 'wag',
            'hum', 'shop', 'tap', 'jog', 'pet', 'slip', 'step', 'scrub', 'snap', 'trot', 'spot', 'drip', 'flip', 'chop', 'stir',
            'tug', 'zip', 'plug', 'drag', 'mop', 'nap', 'sob', 'tip', 'rip', 'pin', 'pop', 'shrug', 'skid', 'trim', 'wrap'],
        // Rule 4 — consonant + y: y → i before -ed, keep y before -ing
        y: ['cry', 'try', 'dry', 'fry', 'spy', 'carry', 'hurry', 'worry', 'copy', 'study', 'empty', 'bury', 'reply', 'apply',
            'multiply', 'tidy', 'supply', 'deny', 'envy', 'pity'],
        // vowel + y: just add
        vy: ['play', 'stay', 'pray', 'spray', 'enjoy', 'obey', 'delay', 'annoy', 'destroy', 'employ', 'sway', 'stray', 'replay'],
        // Two syllables, stress on the LAST syllable → double
        s2: ['admit', 'permit', 'prefer', 'refer', 'occur', 'regret', 'commit', 'control', 'equip', 'submit', 'omit', 'expel', 'patrol', 'propel', 'transmit'],
        // Two syllables, stress on the FIRST syllable → just add
        s1: ['visit', 'open', 'enter', 'offer', 'happen', 'listen', 'limit', 'order', 'answer', 'wonder', 'gallop', 'edit', 'wander', 'gather', 'harvest', 'cover', 'whisper', 'shiver', 'suffer', 'budget'],
    };
    // Words whose past tense is irregular (ran, wrote…): used for -ing only.
    const ING_ONLY = {
        dbl: ['run', 'sit', 'swim', 'dig', 'get', 'win', 'cut', 'hit', 'spin', 'shut', 'set'],
        s2: ['begin', 'forget'],
        e: ['ride', 'write', 'drive', 'bite', 'hide', 'make', 'take', 'shake', 'come', 'give', 'have', 'freeze', 'choose', 'leave', 'smile'],
        y: ['fly'],
    };
    for (const k in W) W[k] = [...new Set(W[k])];

    const RULE = {
        add: 'Just add the ending',
        e: 'Drop the silent e, then add',
        dbl: 'Double the last consonant, then add',
        y: 'Change y to i before -ed (keep y before -ing)',
        vy: 'Just add the ending',
        s2: 'Double the last consonant, then add',
        s1: 'Just add the ending',
    };
    const WHY = {
        add: w => /[wxy]$/.test(w) ? `<i>${w}</i> ends in ${w.slice(-1)} — we never double w, x or y, so just add.`
            : /[aeiou]{2}[^aeiou]$/.test(w) ? `<i>${w}</i> has two vowels together, so the vowel is not short-and-alone: just add.`
                : `<i>${w}</i> ends in two consonants or a vowel team, so nothing changes: just add.`,
        e: w => `<i>${w}</i> ends in a silent e. Drop the e, because the ending already starts with a vowel.`,
        dbl: w => `<i>${w}</i> is 1-1-1: one syllable, one short vowel, one consonant at the end. Double the ${w.slice(-1)} to keep the vowel short.`,
        y: w => `<i>${w}</i> ends in a consonant + y. Change y to i before -ed, but keep the y before -ing (no "ii").`,
        vy: w => `<i>${w}</i> ends in a vowel + y (${w.slice(-2)}), so just add the ending.`,
        s2: w => `In <i>${w}</i> the stress is on the last syllable (${stressShow(w)}), and it ends in one vowel + one consonant, so double.`,
        s1: w => `In <i>${w}</i> the stress is on the first syllable (${stressShow(w)}), so do not double — just add.`,
    };
    const STRESS = { admit: 'ad-MIT', permit: 'per-MIT', prefer: 'pre-FER', refer: 're-FER', occur: 'oc-CUR', regret: 're-GRET', commit: 'com-MIT', control: 'con-TROL', equip: 'e-QUIP', submit: 'sub-MIT', omit: 'o-MIT', expel: 'ex-PEL', patrol: 'pa-TROL', propel: 'pro-PEL', transmit: 'trans-MIT', begin: 'be-GIN', forget: 'for-GET', visit: 'VIS-it', open: 'O-pen', enter: 'EN-ter', offer: 'OF-fer', happen: 'HAP-pen', listen: 'LIS-ten', limit: 'LIM-it', order: 'OR-der', answer: 'AN-swer', wonder: 'WON-der', gallop: 'GAL-lop', edit: 'ED-it', wander: 'WAN-der', gather: 'GATH-er', harvest: 'HAR-vest', cover: 'COV-er', whisper: 'WHIS-per', shiver: 'SHIV-er', suffer: 'SUF-fer', budget: 'BUD-get' };
    const stressShow = w => STRESS[w] || w;

    // ── Spelling the forms ──
    const ed = (w, c) => c === 'e' ? w + 'd' : (c === 'dbl' || c === 's2') ? w + w.slice(-1) + 'ed' : c === 'y' ? w.slice(0, -1) + 'ied' : w + 'ed';
    const ing = (w, c) => c === 'e' ? w.slice(0, -1) + 'ing' : (c === 'dbl' || c === 's2') ? w + w.slice(-1) + 'ing' : w + 'ing';
    const form = (w, c, end) => end === 'ed' ? ed(w, c) : ing(w, c);
    const catOf = w => {
        for (const k in W) if (W[k].includes(w)) return k;
        for (const k in ING_ONLY) if (ING_ONLY[k].includes(w)) return k;
        return null;
    };

    // Real words that a wrong rule would make (hope → "hopped", hop → "hoped"): never offered as a misspelling.
    const REAL = new Set(['hopped', 'hoped', 'hoping', 'tapped', 'taped', 'taping', 'scarred', 'starred', 'planed', 'planing', 'moped', 'moping',
        'pined', 'pining', 'waged', 'waging', 'siting', 'wining', 'robed', 'filed', 'filing', 'cred', 'tred', 'fred', 'pited', 'caned', 'caning',
        'cuter', 'dined', 'dining', 'hopping', 'starring', 'tapping', 'ridding', 'scarring', 'stoped', 'pated', 'suppled', 'griped', 'striped', 'caped', 'bared', 'spited', 'mated', 'rated', 'doted', 'hated']);
    /** The misspellings real students make for this word and ending. */
    function mistakes(w, c, end) {
        const right = form(w, c, end);
        const last = w.slice(-1);
        const out = [];
        // 1-1-1 and stressed-last words: forgetting to double (hoped for hopped, admited).
        if (c === 'dbl' || c === 's2') out.push(w + end);
        // Silent e: keeping the e (bakeing, bakeed) or doubling as if the vowel were short (bakking).
        if (c === 'e') out.push(w + end, w.slice(0, -1) + w.slice(-2, -1) + end);
        // Just add: doubling when you should not (jumpped, visitted); a double letter already there is not doubled again.
        if (c === 'add' || c === 's1') {
            if (/[aeiou][^aeiouwxy]$/.test(w)) out.push(w + last + end);                  // rainned, visitted, opened → openned
            if (/([a-z])\1$/.test(w)) out.push(w.slice(0, -1) + end);                       // yeled, speled
            if (end === 'ed' && /(p|k|sh|ch|x)$/.test(w)) out.push(w + 't');                 // jumpt, kickt, wisht
        }
        // Consonant + y: keeping the y before -ed (cryed, cryied), changing it before -ing (criing).
        if (c === 'y') out.push(end === 'ed' ? w + 'ed' : w.slice(0, -1) + 'iing', end === 'ed' ? w + 'ied' : w.slice(0, -1) + 'ieing');
        // Vowel + y: changing the y when you should not (plaied, plaiing) or dropping it (plaed, plaing).
        if (c === 'vy') out.push(w.slice(0, -1) + (end === 'ed' ? 'ied' : 'iing'), w.slice(0, -1) + end);
        return [...new Set(out.filter(x => x !== right && !REAL.has(x)))];
    }

    // The forms these two lists make by rule must not be real words of a different
    // meaning (hope → hoping vs hop → hopping); that pair is the whole point of rule 3.

    // Long or short vowel? [sentence, right, its base, wrong, its base (null = not a word)]
    const HOPE_HOP = [
        ['The rabbit was ___ through the garden.', 'hopping', 'hop', 'hoping', 'hope'], ['We are ___ for sunny weather.', 'hoping', 'hope', 'hopping', 'hop'],
        ['She ___ that her team would win.', 'hoped', 'hope', 'hopped', 'hop'], ['The frog ___ onto a lily pad.', 'hopped', 'hop', 'hoped', 'hope'],
        ['I\'m ___ to get a puppy for my birthday.', 'hoping', 'hope', 'hopping', 'hop'], ['The kangaroo went ___ away.', 'hopping', 'hop', 'hoping', 'hope'],
        ['Someone was ___ on the window.', 'tapping', 'tap', 'taping', 'tape'], ['She ___ the poster to the wall.', 'taped', 'tape', 'tapped', 'tap'],
        ['He ___ his foot to the music.', 'tapped', 'tap', 'taped', 'tape'], ['Dad was ___ the box shut.', 'taping', 'tape', 'tapping', 'tap'],
        ['They ___ the old plan and started again.', 'scrapped', 'scrap', 'scraped', 'scrape'], ['He ___ his knee on the sidewalk.', 'scraped', 'scrape', 'scrapped', 'scrap'],
        ['The shovel was ___ the ice off the steps.', 'scraping', 'scrape', 'scrapping', 'scrap'],
        ['We ___ a surprise party for Dad.', 'planned', 'plan', 'planed', 'plane'], ['Who is ___ the class picnic?', 'planning', 'plan', 'planing', 'plane'],
        ['The chef ___ the cream until it was fluffy.', 'whipped', 'whip', 'wiped', 'wipe'], ['I ___ the table with a sponge.', 'wiped', 'wipe', 'whipped', 'whip'],
        ['The mosquitoes are ___ tonight!', 'biting', 'bite', 'bitting', null], ['Kids were ___ bikes down the hill.', 'riding', 'ride', 'ridding', 'rid'],
        ['We spent Saturday ___ the garden of weeds.', 'ridding', 'rid', 'riding', 'ride'],
        ['Dad ___ the kitchen floor after dinner.', 'mopped', 'mop', 'moped', 'mope'], ['Stop ___ around and come outside!', 'moping', 'mope', 'mopping', 'mop'],
        ['The sun was ___ brightly.', 'shining', 'shine', 'shinning', 'shin'], ['The cat was ___ at the goldfish.', 'staring', 'stare', 'starring', 'star'],
        ['She is ___ in the school play.', 'starring', 'star', 'staring', 'stare'], ['Mom ___ the badge on my jacket.', 'pinned', 'pin', 'pined', 'pine'],
        ['The puppy ___ under the blanket.', 'napped', 'nap', 'naped', null], ['We ___ at the shooting star.', 'stared', 'stare', 'starred', 'star'],
        ['My cousin ___ in a movie about dogs.', 'starred', 'star', 'stared', 'stare'], ['The thunder ___ the puppy.', 'scared', 'scare', 'scarred', 'scar'],
        ['The old tree was ___ by lightning.', 'scarred', 'scar', 'scared', 'scare'], ['The windows were ___ with iron bars.', 'barred', 'bar', 'bared', 'bare'],
        ['The angry dog ___ its teeth.', 'bared', 'bare', 'barred', 'bar'], ['She ___ her glass with water.', 'filled', 'fill', 'filed', 'file'],
        ['He ___ the papers in a folder.', 'filed', 'file', 'filled', 'fill'], ['The farmer ___ the soil before planting.', 'tilled', 'till', 'tiled', 'tile'],
        ['Dad ___ the bathroom floor with blue squares.', 'tiled', 'tile', 'tilled', 'till'], ['I ___ the rope with both hands.', 'gripped', 'grip', 'griped', 'gripe'],
        ['He ___ about the rain all day long.', 'griped', 'gripe', 'gripped', 'grip'], ['The zebra has a ___ coat.', 'striped', 'stripe', 'stripped', 'strip'],
        ['The wind ___ every leaf off the tree.', 'stripped', 'strip', 'striped', 'stripe'], ['The mountains were snow-___.', 'capped', 'cap', 'caped', 'cape'],
        ['I am ___ a thank-you note to Grandma.', 'writing', 'write', 'writting', null], ['The cat is ___ under the bed.', 'hiding', 'hide', 'hidding', null],
    ];
    const ruleChoices = ['Just add the ending', 'Drop the silent e, then add', 'Double the last consonant, then add', 'Change y to i before -ed (keep y before -ing)'];
    const pickWord = (rng, cats, end) => {
        const c = rng.pick(cats);
        const pool = end === 'ing' && ING_ONLY[c] ? W[c].concat(ING_ONLY[c]) : W[c];
        return [rng.pick(pool), c];
    };
    const hintFor = (w, c) => ({
        add: `Look at the end of <i>${w}</i>. Is there a silent e? A consonant + y? One short vowel + one consonant? If none of these, nothing changes.`,
        e: `Does <i>${w}</i> end with an e you can't hear? The ending starts with a vowel…`,
        dbl: `Count: one syllable? one short vowel? one consonant at the end? That's 1-1-1.`,
        y: `What comes just before the y in <i>${w}</i> — a vowel or a consonant? And which ending is it?`,
        vy: `What comes just before the y in <i>${w}</i> — a vowel or a consonant?`,
        s2: `Say <i>${w}</i> out loud. Which syllable is louder? ${stressShow(w)}`,
        s1: `Say <i>${w}</i> out loud. Which syllable is louder? ${stressShow(w)}`,
    }[c]);

    // Sentences for proofreading and fill-ins: {verb:ed} or {verb:ing}.
    const SENT = [
        'The puppy {wag:ed} its tail and {hop:ed} onto the couch.',
        'We were {hope:ing} the rain would stop so we could go {hike:ing}.',
        'Mom {bake:ed} bread while Dad was {chop:ing} carrots.',
        'The baby {cry:ed} until her brother started {juggle:ing} oranges.',
        'Leo {try:ed} to keep his room tidy, but he kept {drop:ing} his socks.',
        'The audience {clap:ed} and {cheer:ed} when the curtain {close:ed}.',
        'Grandpa {nap:ed} in his chair while the kittens were {play:ing}.',
        'Maya {plan:ed} a party and {invite:ed} the whole class.',
        'The runners were {jog:ing} around the track and {wave:ed} at us.',
        'I {study:ed} my spelling words before {skate:ing} to school.',
        'The rain {stop:ed}, so we {hurry:ed} outside.',
        'We {enjoy:ed} the show and {laugh:ed} at every joke.',
        'The chef was {stir:ing} the soup and {taste:ing} it.',
        'Sam {admit:ed} that he had {eat:en} the last cookie.',
        'The pony {trot:ed} over and {nibble:ed} the apple.',
        'Ava was {smile:ing} as she {wrap:ed} the present.',
        'The children {scrub:ed} the floor until it was {shine:ing}.',
        'Dad {carry:ed} the boxes while I {hold:ing} the door.',
        'The frog {skip:ed} across the pond and {dive:ed} in.',
        'Nobody {notice:ed} that the cat was {spy:ing} on the fish.',
        'We {visit:ed} the farm and {gather:ed} eggs.',
        'The coach {prefer:ed} that we keep {run:ing} laps.',
        'Mia was {copy:ing} the notes when the bell {ring:ed}.',
        'The puppies {tug:ed} on the rope and {roll:ed} in the grass.',
        'The boys were {swim:ing} while the girls were {dig:ing} in the sand.',
        'I {beg:ed} my sister to stop {hum:ing} that song.',
        'The class {vote:ed} and {decide:ed} to plant a garden.',
        'Ben {slip:ed} on the ice and {drop:ed} his mittens.',
        'The plane was {fly:ing} low, so the dogs {bark:ed}.',
        'Snow was {fall:ing} as we {shovel:ed} the driveway.',
        'Lily {dry:ed} the dishes and Omar {stack:ed} them.',
        'The team {celebrate:ed} after {win:ing} the game.',
        'The teacher {reply:ed} while she was {grade:ing} papers.',
        'Kim was {write:ing} a story and {erase:ed} a mistake.',
        'The squirrel {grab:ed} a nut and {bury:ed} it.',
        'The kids {stay:ed} up late {count:ing} stars.',
        'Rosa {shop:ed} for shoes and {pay:ed} with her savings.',
        'Our team {control:ed} the ball and {score:ed} twice.',
        'The wind was {howl:ing} and the shutters {rattle:ed}.',
        'He {regret:ed} {forget:ing} his lunch at home.',
    ];
    // Slot verbs that are not in the rule lists above but are regular for the given ending.
    const EXTRA = { cheer: 'add', eat: null, shine: 'e', hold: null, dive: 'e', ring: null, roll: 'add', fall: 'add', stack: 'add', celebrate: 'e', grade: 'e', bark: 'add', notice: 'e', vote: 'e', howl: 'add', rattle: 'e', pay: null };
    const slotCat = w => catOf(w) || EXTRA[w];
    // Only use slots whose form we can spell by rule (skips eaten, holding with irregular past, etc.).
    const usable = s => [...s.matchAll(/\{(\w+):(\w+)\}/g)].every(m => m[2] === 'en' ? false : slotCat(m[1]) && !(m[2] === 'ed' && ING_ONLY[slotCat(m[1])] && ING_ONLY[slotCat(m[1])].includes(m[1]) && !W[slotCat(m[1])].includes(m[1])));
    const GOOD = SENT.filter(usable);
    const fill = (s, fn) => s.replace(/\{(\w+):(\w+)\}/g, (_, w, end) => fn(w, end));

    LA.register({
        course: 'spelling',
        id: 6,
        goals: [
            'Know the four rules for adding <b>-ed</b> and <b>-ing</b>: just add, drop the e, double, and change y to i.',
            'Spot a <b>1-1-1 word</b> and know why <i>hopping</i> and <i>hoping</i> mean different things.',
            'Use stress to decide about doubling in longer words like <i>beginning</i> and <i>visited</i>.',
            'Find and fix -ed and -ing spelling mistakes in sentences.',
        ],
        reminder: 'Silent e → drop it (bake → baking). 1-1-1 → double (hop → hopping). Consonant + y → change y to i for -ed (cry → cried) but keep y for -ing (crying). Everything else → just add.',
        tutorial: [
            {
                h: 'Why endings need rules',
                html: `<p>We add <b>-ed</b> to show something already happened (<i>I jumped</i>) and <b>-ing</b> to show it is
                    happening (<i>I am jumping</i>). Most of the time you just stick the ending on. But some words change a little
                    first — and the change is not random. It protects the <b>vowel sound</b> of the word.</p>
                    <div class="la-key">Before you add an ending, look at the <b>last two or three letters</b> of the base word. They tell
                    you which of four rules to use.</div>
                    <table><tr><th>Rule</th><th>Base word</th><th>+ ed</th><th>+ ing</th></tr>
                    <tr><td>1. Just add</td><td>jump</td><td>jumped</td><td>jumping</td></tr>
                    <tr><td>2. Drop the silent e</td><td>bake</td><td>baked</td><td>baking</td></tr>
                    <tr><td>3. Double the consonant (1-1-1)</td><td>hop</td><td>hopped</td><td>hopping</td></tr>
                    <tr><td>4. Consonant + y</td><td>cry</td><td>cried</td><td>crying</td></tr></table>`,
            },
            {
                h: 'Rule 1: Just add',
                html: `<p>If the word does not end in a silent e, a consonant + y, or a single short vowel + single consonant, nothing
                    changes. Just add the ending.</p>
                    <div class="la-chips"><span>jump → jumped</span><span>paint → painting</span><span>rain → rained</span><span>play → playing</span><span>fix → fixed</span><span>snow → snowing</span></div>
                    <ul><li>Words that end in <b>two consonants</b>: jump, help, melt, wish.</li>
                    <li>Words with <b>two vowels together</b>: rain, float, cook, shout.</li>
                    <li>Words that end in <b>w, x or y after a vowel</b>: snow, fix, play, enjoy. We never double w, x or y.</li></ul>`,
            },
            {
                h: 'Rule 2: Drop the silent e',
                html: `<p>When a word ends in a <b>silent e</b>, drop the e before an ending that starts with a vowel (-ed, -ing).
                    For -ed, you can think of it as just adding a <b>d</b>.</p>
                    <div class="la-rule">bake → bak + ing = baking &nbsp;&nbsp;|&nbsp;&nbsp; smile → smiled</div>
                    <div class="la-chips"><span>hope → hoping</span><span>skate → skated</span><span>dance → dancing</span><span>giggle → giggled</span><span>ride → riding</span></div>
                    <div class="la-warn"><b>Watch out:</b> words ending in <b>ee</b> keep both e's before -ing: <i>see → seeing</i>,
                    <i>agree → agreeing</i>. The e there is not silent!</div>`,
            },
            {
                h: 'Rule 3: The 1-1-1 doubling rule',
                html: `<p>Double the last consonant when the word has:</p>
                    <ol><li><b>1</b> syllable,</li><li><b>1</b> short vowel,</li><li><b>1</b> consonant at the end.</li></ol>
                    <div class="la-rule">hop → hopped, hopping &nbsp;|&nbsp; clap → clapped &nbsp;|&nbsp; swim → swimming</div>
                    <p><b>Why?</b> A vowel followed by just one consonant and then another vowel usually says its <i>long</i> sound
                    (h<b>o</b>ping). The double consonant is a wall that keeps the vowel <i>short</i> (h<b>o</b>pping).</p>
                    <table><tr><th>Silent e word</th><th>1-1-1 word</th></tr>
                    <tr><td>hope → hoping (long o)</td><td>hop → hopping (short o)</td></tr>
                    <tr><td>tape → taped</td><td>tap → tapped</td></tr>
                    <tr><td>ride → riding</td><td>rid → ridding</td></tr>
                    <tr><td>scrape → scraped</td><td>scrap → scrapped</td></tr></table>
                    <div class="la-tip">Do <b>not</b> double when there are two vowels (<i>rain → raining</i>), two final consonants
                    (<i>jump → jumping</i>), or the last letter is <b>w, x or y</b> (<i>snow → snowing</i>, <i>fix → fixed</i>).</div>`,
            },
            {
                h: 'Rule 4: Words that end in y',
                html: `<p>Look at the letter <b>before</b> the y.</p>
                    <ul><li><b>Consonant + y</b>: change y to <b>i</b> before <b>-ed</b>: <i>cry → cried, carry → carried, study → studied</i>.
                    But <b>keep the y</b> before <b>-ing</b>, because English almost never puts two i's together:
                    <i>crying, carrying, studying</i>.</li>
                    <li><b>Vowel + y</b>: just add: <i>play → played, playing; enjoy → enjoyed</i>.</li></ul>
                    <div class="la-warn"><b>Exceptions to learn by heart:</b> <i>pay → paid, say → said, lay → laid</i>. These are
                    irregular past tenses.</div>`,
            },
            {
                h: 'Bigger words: listen for the stress',
                html: `<p>In words with two syllables, double the last consonant only if the <b>last syllable is stressed</b>
                    (said louder) and it ends in one vowel + one consonant.</p>
                    <table><tr><th>Stress on the LAST syllable → double</th><th>Stress on the FIRST syllable → just add</th></tr>
                    <tr><td>be-GIN → beginning</td><td>VIS-it → visited</td></tr>
                    <tr><td>ad-MIT → admitted</td><td>O-pen → opening</td></tr>
                    <tr><td>pre-FER → preferred</td><td>HAP-pen → happened</td></tr>
                    <tr><td>for-GET → forgetting</td><td>LIS-ten → listening</td></tr></table>
                    <div class="la-tip"><b>Try it:</b> say the word twice, once stressing each syllable. The way that sounds right is the real stress.</div>`,
            },
            {
                h: 'Putting it together: four questions',
                html: `<p>Ask these questions in order every time:</p>
                    <ol><li>Does it end in a <b>silent e</b>? → Drop the e.</li>
                    <li>Does it end in a <b>consonant + y</b>? → y → i for -ed; keep y for -ing.</li>
                    <li>Is it <b>1-1-1</b> (or a longer word stressed on the last syllable)? → Double the last consonant.</li>
                    <li>None of these? → <b>Just add.</b></li></ol>
                    <div class="la-tip"><b>Study routine:</b> Look at the word, Say it, Cover it, Write it, Check it. Then write
                    the base word next to it and circle the part that changed.</div>`,
            },
        ],
        summary: [
            { topic: 'Silent e', points: ['Drop the e: bake → baking, baked', 'ee words keep it: see → seeing'] },
            { topic: '1-1-1 words', points: ['1 syllable, 1 short vowel, 1 consonant → double', 'hop → hopping, but hope → hoping', 'Never double w, x, y'] },
            { topic: 'Ends in y', points: ['Consonant + y: cried, but crying', 'Vowel + y: played, playing'] },
            { topic: 'Longer words', points: ['Stress on last syllable → double: beginning', 'Stress on first → just add: visited'] },
        ],
        examples: [
            { title: 'Which rule?', q: 'Add -ing to <b>skate</b>.', steps: ['Look at the end: <i>skate</i> ends in a silent e.', 'Rule 2: drop the e → <i>skat</i>.', 'Add -ing → <i>skating</i>.'], answer: '<b>skating</b>' },
            { title: '1-1-1', q: 'Add -ed to <b>clap</b>.', steps: ['Count: <i>clap</i> has 1 syllable, 1 short vowel (a), and ends in 1 consonant (p).', 'It is a 1-1-1 word, so double the p → <i>clapp</i>.', 'Add -ed → <i>clapped</i>.'], answer: '<b>clapped</b>' },
            { title: 'Hoping or hopping?', q: '"The bunny is ___ across the yard." Write <i>hop</i> + ing.', steps: ['The base word is <i>hop</i> (short o), not <i>hope</i>.', '<i>hop</i> is 1-1-1, so double the p.', '<i>hopping</i>. (<i>Hoping</i> means wishing!)'], answer: '<b>hopping</b>' },
            { title: 'Words ending in y', q: 'Write <b>carry</b> + ed and <b>carry</b> + ing.', steps: ['The letter before y is r, a consonant.', 'Before -ed, change y to i: <i>carried</i>.', 'Before -ing, keep the y (no double i): <i>carrying</i>.'], answer: '<b>carried, carrying</b>' },
            { title: 'Listen for the stress', q: 'Add -ed to <b>visit</b> and to <b>admit</b>.', steps: ['Say them: VIS-it (stress first), ad-MIT (stress last).', '<i>visit</i>: stress is first, so just add → <i>visited</i>.', '<i>admit</i>: stress is last and it ends in one vowel + one consonant, so double → <i>admitted</i>.'], answer: '<b>visited, admitted</b>' },
            { title: 'Proofread', q: 'Find the misspelled word: "We were <i>tapping</i> our feet and <i>smileing</i> at the band."', steps: ['<i>tapping</i>: tap is 1-1-1, so double — correct.', '<i>smileing</i>: smile ends in silent e, so the e must go.', 'Correct spelling: <i>smiling</i>.'], answer: '<b>smileing → smiling</b>' },
        ],
        practice: [
            {
                id: 'which-rule', name: 'Which rule?', level: 1,
                directions: 'Which rule do you use to add the ending? Circle the letter.',
                gen(rng) {
                    const end = rng.pick(['ed', 'ing']);
                    const [w, c] = pickWord(rng, ['add', 'e', 'dbl', 'y', 'vy'], end);
                    const right = RULE[c];
                    return {
                        q: `Which rule do you use to add <b>-${end}</b> to <b>${w}</b>?`,
                        ans: LA.mc(null, right === 'Just add the ending' || c === 'vy' ? 'Just add the ending' : right, ruleChoices, { keepOrder: true }),
                        hint: hintFor(w, c),
                        sol: `${WHY[c](w)} → <b>${form(w, c, end)}</b>`, topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'add-ed', name: 'Add -ed', level: 1,
                directions: 'Add -ed to each word. Write the new word.',
                gen(rng) {
                    const [w, c] = pickWord(rng, ['add', 'e', 'dbl', 'y', 'vy'], 'ed');
                    return { q: `${b(w)} + ed =`, ans: LA.text(ed(w, c)), hint: hintFor(w, c), sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'add-ing', name: 'Add -ing', level: 1,
                directions: 'Add -ing to each word. Write the new word.',
                gen(rng) {
                    const [w, c] = pickWord(rng, ['add', 'e', 'dbl', 'y', 'vy'], 'ing');
                    const why = c === 'y' ? `<i>${w}</i> ends in consonant + y, but before -ing we keep the y.` : WHY[c](w);
                    return { q: `${b(w)} + ing =`, ans: LA.text(ing(w, c)), hint: hintFor(w, c), sol: why, topic: 'w-' + w };
                },
            },
            {
                id: 'choose', name: 'Choose the correct spelling', level: 2,
                directions: 'Circle the word that is spelled correctly.',
                gen(rng) {
                    const end = rng.pick(['ed', 'ing']);
                    let w, c;
                    do { [w, c] = pickWord(rng, ['add', 'e', 'dbl', 'y', 'vy', 's1', 's2'], end); } while (!mistakes(w, c, end).length);
                    const right = form(w, c, end);
                    const wrong = rng.sample(mistakes(w, c, end), 2);
                    return { q: `Which is the correct way to spell <b>${w}</b> + ${end}?`, ans: LA.mc(rng, right, wrong, { inline: true }), hint: hintFor(w, c), sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'base-word', name: 'Find the base word', level: 2,
                directions: 'Write the base word (the word before the ending was added).',
                gen(rng) {
                    const end = rng.pick(['ed', 'ing']);
                    const [w, c] = pickWord(rng, ['e', 'dbl', 'y', 'add'], end);
                    const f = form(w, c, end);
                    return {
                        q: `What is the base word of <b>${f}</b>?`, ans: LA.text(w),
                        hint: c === 'dbl' ? 'Is the consonant before the ending doubled? Take one away.' : c === 'e' ? 'Did a silent e get dropped? Try putting it back and reading the word.' : c === 'y' ? 'An i before -ed often used to be a y.' : 'Just take the ending off.',
                        sol: `${f} = ${w} + ${end}. ${WHY[c](w)}`, topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'hope-hop', name: 'Long or short vowel?', level: 2,
                directions: 'Choose the word that fits the sentence.',
                gen(rng) {
                    const [s, right, rb, wrong, wb] = rng.pick(HOPE_HOP);
                    const kind = w => /(.)\1(ed|ing)$/.test(w) && !/(ll|ss|ff)(ed|ing)$/.test(w) ? 'the double consonant keeps the vowel short' : /(ll|ss|ff)(ed|ing)$/.test(w) ? 'nothing changed — the word already ends in two consonants' : 'one consonant lets the vowel say its long sound (the silent e was dropped)';
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Read both words out loud. Is the vowel long (says its name) or short? Which base word fits the meaning?',
                        sol: `<b>${right}</b> comes from <i>${rb}</i> — ${kind(right)}. ${wb ? `<i>${wrong}</i> comes from <i>${wb}</i>, which means something different.` : `<i>${wrong}</i> is not a word.`}`,
                        topic: 'hh-' + [right, wrong].sort().join('-'),
                    };
                },
            },
            {
                id: 'sentence', name: 'Complete the sentence', level: 2,
                directions: 'Write the correct form of the word in ( ) to complete the sentence.',
                gen(rng) {
                    const s = rng.pick(GOOD);
                    const slots = [...s.matchAll(/\{(\w+):(\w+)\}/g)];
                    const k = rng.int(0, slots.length - 1);
                    const [, w, end] = slots[k];
                    const c = slotCat(w);
                    let i = 0;
                    const q = fill(s, (vw, e) => (i++ === k ? `${LA.blank} (${vw} + ${e})` : form(vw, slotCat(vw), e)));
                    return { q, ans: LA.text(form(w, c, end)), hint: hintFor(w, c), sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const end = rng.pick(['ed', 'ing']);
                    const [w, c] = pickWord(rng, ['e', 'dbl', 'y', 'add'], end);
                    const f = form(w, c, end);
                    return { q: `🔊 Press <b>Listen</b> and spell the word you hear. (Base word: <b>${w}</b>)`, say: f, ans: LA.text(f), hint: hintFor(w, c), sol: WHY[c](w) };
                },
            },
            {
                id: 'stress', name: 'Two-syllable words', level: 3,
                directions: 'Say each word and listen for the stressed syllable. Then add the ending.',
                gen(rng) {
                    const end = rng.pick(['ed', 'ing']);
                    const c = rng.pick(['s1', 's2']);
                    const pool = end === 'ing' && c === 's2' ? W.s2.concat(ING_ONLY.s2) : W[c];
                    const w = rng.pick(pool);
                    const f = form(w, c === 's2' ? 's2' : 's1', end);
                    return { q: `${b(w)} (${stressShow(w)}) + ${end} =`, ans: LA.text(f), hint: hintFor(w, c), sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One word in each sentence is misspelled. Write it correctly.',
                gen(rng) {
                    const s = rng.pick(GOOD);
                    const slots = [...s.matchAll(/\{(\w+):(\w+)\}/g)];
                    const k = rng.int(0, slots.length - 1);
                    const [, w, end] = slots[k];
                    const c = slotCat(w);
                    const right = form(w, c, end);
                    if (!mistakes(w, c, end).length) return this.gen(rng);
                    const bad = rng.pick(mistakes(w, c, end));
                    let i = 0;
                    const q = fill(s, (vw, e) => (i++ === k ? bad : form(vw, slotCat(vw), e)));
                    return { q: `Find the misspelled word and write it correctly: "${q}"`, ans: LA.text(right), hint: 'Check every word that ends in -ed or -ing. Find its base word and run the four questions.', sol: `<b>${bad}</b> should be <b>${right}</b>. ${WHY[c](w)}`, topic: 'w-' + w };
                },
            },
            {
                id: 'both-forms', name: 'Write both forms', level: 3,
                directions: 'Write the -ed form and the -ing form, separated by a comma.',
                gen(rng) {
                    const [w, c] = pickWord(rng, ['y', 'dbl', 'e', 'vy', 's2'], 'ed');
                    return {
                        q: `Write <b>${w}</b> + ed and <b>${w}</b> + ing.`,
                        ans: LA.seq([ed(w, c), ing(w, c)]),
                        hint: c === 'y' ? 'The two endings do different things to the y!' : hintFor(w, c),
                        sol: WHY[c](w), topic: 'w-' + w,
                    };
                },
            },
        ],
        assignment: [['which-rule', 4], ['add-ed', 6], ['add-ing', 6], ['choose', 5], ['base-word', 4], ['hope-hop', 3], ['sentence', 5], ['stress', 4], ['proofread', 4], ['both-forms', 3]],
    });
})();
