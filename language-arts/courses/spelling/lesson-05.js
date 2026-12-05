/* Spelling · Step 5 · Plurals (-s, -es, -ies, -ves, -o words, irregular plurals). */
(function () {
    'use strict';
    const b = LA.b;

    // ── Word lists, one per rule. Every word has been checked against its rule (US spelling). ──
    const W = {
        // Just add -s: none of these ends in s, ss, sh, ch, x, z, y, f/fe or o.
        s: ['cat', 'book', 'girl', 'tree', 'apple', 'frog', 'pencil', 'bird', 'cake', 'hat', 'shoe', 'river', 'flower', 'planet',
            'teacher', 'window', 'garden', 'rocket', 'cookie', 'star', 'song', 'knight', 'kitten', 'team', 'basket', 'field', 'drum',
            'glove', 'boot', 'hill', 'jar', 'gift', 'duck', 'trip', 'closet', 'night', 'cart', 'dentist', 'ticket', 'brother', 'fence',
            'forest', 'computer', 'cousin', 'zebra', 'visitor', 'carrot', 'snake', 'balloon', 'island', 'lemon', 'kite', 'puzzle',
            'blanket', 'ladder', 'tiger', 'shark', 'whale', 'umbrella', 'robot', 'castle', 'bridge', 'stone', 'cloud'],
        // Hissing endings (s, ss, sh, ch, x, z) → add -es.
        es: ['glass', 'class', 'dress', 'kiss', 'boss', 'guess', 'address', 'cross', 'dish', 'brush', 'wish', 'bush', 'crash', 'flash',
            'lunch', 'bench', 'peach', 'beach', 'inch', 'branch', 'church', 'watch', 'match', 'sandwich', 'couch', 'coach', 'ditch',
            'patch', 'torch', 'box', 'fox', 'tax', 'mailbox', 'lunchbox', 'buzz', 'waltz', 'wrench', 'rash', 'marsh', 'ostrich',
            'sketch', 'stitch', 'compass', 'princess', 'walrus', 'circus', 'bonus', 'lens', 'sandbox', 'paintbrush', 'toothbrush', 'quiz'],
        // Consonant + y → change y to i, add -es.
        ies: ['baby', 'city', 'pony', 'story', 'family', 'berry', 'cherry', 'puppy', 'bunny', 'lady', 'party', 'penny', 'country',
            'library', 'butterfly', 'dragonfly', 'fly', 'spy', 'sky', 'army', 'body', 'daisy', 'diary', 'factory', 'hobby', 'lily',
            'ferry', 'candy', 'enemy', 'strawberry', 'memory', 'mystery', 'battery', 'activity', 'trophy', 'injury', 'buddy', 'bakery',
            'cavity', 'firefly', 'blueberry', 'dictionary', 'kitty', 'jelly', 'country', 'century', 'galaxy', 'canary'],
        // Vowel + y → just add -s.
        ys: ['day', 'key', 'toy', 'boy', 'monkey', 'donkey', 'turkey', 'valley', 'chimney', 'holiday', 'birthday', 'tray', 'ray', 'jay',
            'highway', 'journey', 'alley', 'trolley', 'jockey', 'essay', 'delay', 'display', 'railway', 'subway', 'cowboy', 'jersey',
            'weekday', 'runway', 'hallway', 'doorway', 'stairway', 'pulley', 'replay', 'decoy'],
        // f / fe → v + es.
        ves: ['leaf', 'loaf', 'thief', 'elf', 'self', 'shelf', 'wolf', 'half', 'calf', 'knife', 'wife', 'life', 'bookshelf', 'pocketknife', 'jackknife'],
        // f / ff / fe words that just add -s.
        fs: ['roof', 'chief', 'chef', 'belief', 'cliff', 'giraffe', 'sheriff', 'reef', 'cuff', 'gulf', 'safe', 'earmuff', 'proof', 'puff'],
        // o words that add -es (the "heroes" club).
        oes: ['tomato', 'potato', 'hero', 'echo', 'veto', 'torpedo', 'superhero'],
        // o words that add -s: vowel + o, music words, short forms, and others.
        os: ['piano', 'photo', 'radio', 'zoo', 'video', 'kangaroo', 'rodeo', 'studio', 'patio', 'igloo', 'kazoo', 'cello', 'solo',
            'logo', 'taco', 'burrito', 'memo', 'shampoo', 'cuckoo', 'stereo', 'rhino', 'hippo', 'piccolo', 'poncho', 'kimono', 'silo'],
    };
    for (const k in W) W[k] = [...new Set(W[k])];

    // Irregular plurals and words that stay the same.
    const IRR = {
        child: 'children', man: 'men', woman: 'women', foot: 'feet', tooth: 'teeth', goose: 'geese', mouse: 'mice', person: 'people',
        ox: 'oxen', snowman: 'snowmen', gentleman: 'gentlemen', grandchild: 'grandchildren', fireman: 'firemen', fisherman: 'fishermen',
        policewoman: 'policewomen', mailman: 'mailmen', stepchild: 'stepchildren', businesswoman: 'businesswomen',
    };
    const SAME = ['sheep', 'deer', 'moose', 'aircraft', 'spacecraft', 'series', 'species'];
    // Wrong-looking forms that are really words (verbs like "he leafs through", "she saves", hero sandwiches = "heros"…).
    // They are never offered as a wrong plural.
    const REAL = new Set(['hates', 'stares', 'tripes', 'cartes', 'leafs', 'loafs', 'wolfs', 'knifes', 'believes', 'saves', 'reeves', 'rooves',
        'heros', 'foots', 'mouses', 'gooses', 'chiefes', 'proves', 'puffes', 'safs', 'kites', 'shelfs', 'allies', 'trollies', 'bootes', 'mans']);
    // Words with two accepted plurals (first one is the more common US form).
    const BOTH = {
        scarf: ['scarves', 'scarfs'], hoof: ['hooves', 'hoofs'], dwarf: ['dwarfs', 'dwarves'],
        volcano: ['volcanoes', 'volcanos'], mosquito: ['mosquitoes', 'mosquitos'], tornado: ['tornadoes', 'tornados'],
        domino: ['dominoes', 'dominos'], mango: ['mangoes', 'mangos'], zero: ['zeros', 'zeroes'],
    };

    // ── Spelling the plural ──
    function plural(w, c) {
        if (c === 'irr') return IRR[w];
        if (c === 'same') return w;
        if (c === 'both') return BOTH[w][0];
        if (w === 'quiz') return 'quizzes';
        if (c === 'es' || c === 'oes') return w + 'es';
        if (c === 'ies') return w.slice(0, -1) + 'ies';
        if (c === 'ves') return w.replace(/fe?$/, 'ves');
        return w + 's';
    }
    const accepts = (w, c) => c === 'both' ? BOTH[w] : w === 'person' ? ['people', 'persons'] : [plural(w, c)];
    const catOf = w => {
        for (const k in W) if (W[k].includes(w)) return k;
        if (IRR[w]) return 'irr';
        if (SAME.includes(w)) return 'same';
        if (BOTH[w]) return 'both';
        return null;
    };
    const pickFrom = (rng, cats) => {
        const c = rng.pick(cats);
        const pool = c === 'irr' ? Object.keys(IRR) : c === 'same' ? SAME : c === 'both' ? Object.keys(BOTH) : W[c];
        return [rng.pick(pool), c];
    };

    const vowelBeforeO = w => /[aeiou]o$/.test(w);
    const WHY = {
        s: w => `<i>${w}</i> does not end in a hissing sound, a y, an f or an o, so just add <b>-s</b>: ${plural(w, 's')}.`,
        es: w => w === 'quiz' ? '<i>quiz</i> ends in z, so it takes <b>-es</b> — and it doubles the z first: quizzes (1-1-1 word: one short vowel, one consonant).'
            : `<i>${w}</i> ends in <b>${(w.match(/(ss|sh|ch|s|x|z)$/) || ['', w.slice(-1)])[1]}</b>, a hissing sound. Add <b>-es</b> so you can say the extra syllable: ${plural(w, 'es')}.`,
        ies: w => `<i>${w}</i> ends in a consonant + y (${w.slice(-2)}). Change the y to i and add <b>-es</b>: ${plural(w, 'ies')}.`,
        ys: w => `<i>${w}</i> ends in a vowel + y (${w.slice(-2)}). Keep the y and just add <b>-s</b>: ${plural(w, 'ys')}.`,
        ves: w => `<i>${w}</i> is one of the f/fe words that change: f → v, then add <b>-es</b>: ${plural(w, 'ves')}. You can hear the /v/.`,
        fs: w => `<i>${w}</i> keeps its ${w.endsWith('fe') ? 'fe' : w.endsWith('ff') ? 'ff' : 'f'} and just adds <b>-s</b>: ${plural(w, 'fs')}. You can still hear the /f/.`,
        oes: w => `<i>${w}</i> is in the "heroes" club of o words that add <b>-es</b>: ${plural(w, 'oes')}.`,
        os: w => vowelBeforeO(w) ? `<i>${w}</i> has a vowel before the o (${w.slice(-2)}), so just add <b>-s</b>: ${plural(w, 'os')}.`
            : ['piano', 'cello', 'solo', 'piccolo', 'kazoo', 'stereo', 'radio'].includes(w) ? `<i>${w}</i> is a music word. Music words ending in o just add <b>-s</b>: ${plural(w, 'os')}.`
                : ['photo', 'memo', 'rhino', 'hippo', 'logo'].includes(w) ? `<i>${w}</i> is a short form of a longer word, and short forms just add <b>-s</b>: ${plural(w, 'os')}.`
                    : `Most o words, like <i>${w}</i>, just add <b>-s</b>: ${plural(w, 'os')}. Only a few (hero, tomato, potato, echo…) take -es.`,
        irr: w => `<i>${w}</i> is irregular: the plural changes the word itself. One ${w}, two <b>${IRR[w]}</b>.${w === 'person' ? ' (You may also see <i>persons</i> in rules and signs.)' : ''}`,
        same: w => `<i>${w}</i> stays the same: one ${w}, two <b>${w}</b>.`,
        both: w => `<i>${w}</i> has two accepted plurals: <b>${BOTH[w][0]}</b> and <b>${BOTH[w][1]}</b>.`,
    };
    const HINT = {
        s: 'Look at the last letter. Is it a hissing sound (s, sh, ch, x, z), a y, an f or an o? If not, the plural is easy.',
        es: 'Say the plural out loud. Do you hear an extra syllable at the end?',
        ies: 'Look at the letter just before the y. Is it a vowel or a consonant?',
        ys: 'Look at the letter just before the y. Is it a vowel or a consonant?',
        ves: 'Say the plural out loud. Do you hear /f/ or /v/ at the end?',
        fs: 'Say the plural out loud. Do you hear /f/ or /v/ at the end?',
        oes: 'Is it one of the few o words in the "heroes" club, or one of the many that just add -s?',
        os: 'Is there a vowel before the o? Is it a music word or a short form? Or is it one of the few in the "heroes" club?',
        irr: 'This word does not use -s at all. Say it: "one ___, two ___."',
        same: 'Say it: "one ___, two ___." Does the word change at all?',
        both: 'This word has more than one accepted plural.',
    };

    /** The misspellings students really make. */
    function mistakes(w, c) {
        const p = plural(w, c);
        const out = [w + "'s"];
        if (c === 's') { if (!/e$/.test(w)) out.push(w + 'es'); out.push(w + "s'"); }
        if (c === 'es') out.push(w === 'quiz' ? 'quizes' : w + 's', w + "'es");
        if (c === 'ies') out.push(w + 's', w + 'es');
        if (c === 'ys') out.push((/ey$/.test(w) ? w.slice(0, -2) : w.slice(0, -1)) + 'ies', w + 'es');
        if (c === 'ves') out.push(w + 's', w.replace(/fe?$/, 'fs').replace(/ffs$/, 'fs'), w.replace(/fe?$/, 'vs'));
        if (c === 'fs') out.push(w.replace(/f?fe?$/, 'ves'), w.endsWith('e') ? w.slice(0, -1) + 's' : w + 'es');
        if (c === 'oes') out.push(w + 's', w + "'s");
        if (c === 'os') out.push(w + 'es');
        if (c === 'irr') out.push(...({
            child: ['childs', 'childrens'], man: ['mans', 'mens'], woman: ['womans', 'womens'], foot: ['feets', 'footes'],
            tooth: ['tooths', 'teeths'], goose: ['geeses', 'gooses'], mouse: ['mices', 'mouses'], person: ['peoples', 'peoplez'],
            ox: ['oxes', 'oxs'], snowman: ['snowmans', 'snowmens'], gentleman: ['gentlemans', 'gentlemens'], grandchild: ['grandchilds', 'grandchildrens'],
            fireman: ['firemans', 'firemens'], fisherman: ['fishermans', 'fishermens'], policewoman: ['policewomans', 'policewomens'],
            mailman: ['mailmans', 'mailmens'], stepchild: ['stepchilds', 'stepchildrens'], businesswoman: ['businesswomans', 'businesswomens'],
        }[w]));
        if (c === 'same') out.push(w.endsWith('s') ? w + 'es' : w + 's');
        return [...new Set(out.filter(x => x !== p && !accepts(w, c).includes(x) && !REAL.has(x)))];
    }
    // "persons" is a real plural, so never offer it as a wrong choice; "peoples" (nations) also, so person is MC-free.
    const MC_OK = (w) => w !== 'person';

    // Plural groups for "odd one out": words in a group follow exactly the same rule.
    const GROUP = { s: 'add -s', ys: 'add -s', os: 'add -s', fs: 'add -s', es: 'add -es', oes: 'add -es', ies: 'y → ies', ves: 'f → ves', irr: 'irregular' };

    // Sentences with plural slots {word}. Every slot word is in a list above.
    const SENT = [
        'The {fox} hid in the {bush}.', 'We packed six {sandwich} and two {peach} for the picnic.', 'The {baby} were playing with their {toy}.',
        'Autumn {leaf} piled up on the {roof} of the houses.', 'The {child} brushed their {tooth} before bed.', 'Three {wolf} howled under the {star}.',
        'We picked {cherry} and {strawberry} at the farm.', 'Mom bought {tomato} and {potato} at the market.', 'The {deer} and the {moose} drank from the lake.',
        'The {hero} of the story saved two {city}.', 'Grandma keeps her {photo} on the {shelf}.', 'Two {thief} stole the {key} to the castle.',
        'The {lady} in the choir sang three {song}.', 'The farmer counted his {sheep} and his {goose}.', 'We heard our {echo} bouncing off the {cliff}.',
        'The {mouse} nibbled on the {cookie}.', 'Our class read {story} about brave {knight}.', 'The {chef} sliced the bread with sharp {knife}.',
        'All the {kitten} are sleeping in cardboard {box}.', 'The {monkey} swung through the {branch}.', 'The {puppy} chased the {butterfly}.',
        'Both {team} wore new {jersey}.', 'The {woman} carried {basket} of apples.', 'The {man} fixed the {bench} in the park.',
        'Two {calf} stood quietly in the {field}.', 'The {glass} and {dish} are in the sink.', 'We played {piano} and {drum} at the concert.',
        'I lost both my {glove} and my {boot}.', 'The {family} watched {video} together.', 'The kids built two {igloo} on the {hill}.',
        'We counted the {penny} in our two {jar}.', 'The zookeeper fed the {kangaroo} and the {giraffe}.', 'Tall {chimney} rose above the {roof}.',
        'The {elf} wrapped {gift} for everyone.', 'The {fly} buzzed around our {lunch}.', 'The {coach} handed out shiny {trophy}.',
        'Two {loaf} of bread sat on the {tray}.', 'The {goose} and {duck} swam in the pond.', 'Our {class} took {trip} to the museum.',
        'The {dress} hung in the {closet}.', 'The {firefly} glowed on warm summer {night}.', 'The {ox} pulled the heavy {cart}.',
        'The {dentist} checked everyone’s {tooth}.', 'The campers lit {torch} and told funny {story}.', 'The {valley} were full of {daisy}.',
        'We cut the {apple} into {half}.', 'The {person} in line held their {ticket}.', 'My little {brother} both have loose {tooth}.',
        'The {spacecraft} sent back {photo} of Mars.', 'The {cowboy} rode {pony} across the {valley}.', 'People say cats have nine {life}.',
        'Our teacher gave two {quiz} this week.', 'The {fox} and {wolf} live in the {forest}.', 'Both {library} have new {computer}.',
        'The {holiday} with my {cousin} are the best.', 'We saw {zebra} and {rhino} on the safari.', 'The {turkey} gobbled at the {visitor}.',
        'The {potato} and {carrot} are in the soup.', 'The {walrus} rested on the icy {beach}.', 'We ate {taco} and {burrito} for dinner.',
        'The {sheriff} rode past the {ranch}.', 'The {princess} in the {story} were very clever.', 'My {friend} and I built {sandcastle}.',
        'The {bunny} hopped between the {bush}.', 'Fish swim near coral {reef} in warm {ocean}.', 'The two {chief} shook {hand}.',
        'Put the {knife} back on the {shelf}.', 'The {boy} flew their {kite} on the {beach}.', 'The {mouse} hid behind the {box}.',
    ];
    // Slot words that are not in the lists but are regular -s words.
    const EXTRA = ['ranch', 'friend', 'sandcastle', 'ocean', 'hand'];
    const slotCat = w => w === 'ranch' ? 'es' : catOf(w) || (EXTRA.includes(w) ? 's' : null);
    const GOOD = SENT.filter(s => [...s.matchAll(/\{(\w+)\}/g)].every(m => slotCat(m[1])));
    const slots = s => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]);
    const fill = (s, fn) => { let i = 0; return s.replace(/\{(\w+)\}/g, (_, w) => fn(w, i++)); };

    const RULES = ['Add -s', 'Add -es', 'Change y to i and add -es', 'Change f or fe to v and add -es', 'Irregular: the word changes or stays the same'];
    const ruleOf = c => ({ s: 0, ys: 0, os: 0, fs: 0, es: 1, oes: 1, ies: 2, ves: 3, irr: 4, same: 4 })[c];

    LA.register({
        course: 'spelling',
        id: 5,
        goals: [
            'Add <b>-s</b> or <b>-es</b> by listening for a hissing ending (s, ss, sh, ch, x, z).',
            'Look at the letter before <b>y</b> to choose between <i>-ys</i> and <i>-ies</i>.',
            'Spell <b>f/fe</b> and <b>o</b> plurals, including the exceptions (roofs, chefs, pianos, heroes).',
            'Learn the irregular plurals (children, feet, mice) and words that stay the same (sheep, deer).',
            'Never use an apostrophe to make a plural.',
        ],
        reminder: 'Most words add -s. Hissing ends (s, ss, sh, ch, x, z) add -es. Consonant + y → ies; vowel + y → s. Many f/fe words → ves. Learn the irregulars. NEVER use an apostrophe to make a plural.',
        tutorial: [
            {
                h: 'One or more than one?',
                html: `<p>A <b>singular</b> noun names <b>one</b> thing: <i>a cat</i>. A <b>plural</b> noun names <b>more than one</b>:
                    <i>three cats</i>. To make most plurals, you just add <b>-s</b>.</p>
                    <div class="la-chips"><span>cat → cats</span><span>tree → trees</span><span>apple → apples</span><span>shoe → shoes</span><span>planet → planets</span><span>kite → kites</span></div>
                    <div class="la-key">Before you add anything, look at the <b>end</b> of the word. The last letter or two tell you which
                    plural rule to use.</div>
                    <table><tr><th>The word ends in…</th><th>Do this</th><th>Example</th></tr>
                    <tr><td>most letters</td><td>add -s</td><td>book → books</td></tr>
                    <tr><td>s, ss, sh, ch, x, z</td><td>add -es</td><td>box → boxes</td></tr>
                    <tr><td>consonant + y</td><td>y → i, add -es</td><td>baby → babies</td></tr>
                    <tr><td>vowel + y</td><td>add -s</td><td>toy → toys</td></tr>
                    <tr><td>f or fe (many words)</td><td>f → v, add -es</td><td>leaf → leaves</td></tr>
                    <tr><td>o</td><td>usually -s, a few -es</td><td>piano → pianos, hero → heroes</td></tr>
                    <tr><td>(no pattern)</td><td>learn it</td><td>child → children, sheep → sheep</td></tr></table>`,
            },
            {
                h: 'Hissing endings: add -es',
                html: `<p>Words that end in <b>s, ss, sh, ch, x</b> or <b>z</b> end with a hissing or buzzing sound. Try saying
                    <i>boxs</i> — you can't! So we add <b>-es</b>, which adds a whole extra syllable.</p>
                    <div class="la-rule">box → box-es &nbsp;|&nbsp; dish → dish-es &nbsp;|&nbsp; lunch → lunch-es &nbsp;|&nbsp; glass → glass-es &nbsp;|&nbsp; buzz → buzz-es</div>
                    <div class="la-tip"><b>Listen for it:</b> say the plural out loud and clap the syllables. <i>fox</i> (1 clap) →
                    <i>fox-es</i> (2 claps). If you hear an extra syllable, write <b>-es</b>.</div>
                    <div class="la-warn"><b>Watch out:</b> <i>quiz → quizzes</i> doubles the z. And when <b>ch</b> sounds like /k/, just add -s:
                    <i>stomach → stomachs</i>.</div>`,
            },
            {
                h: 'Words that end in y',
                html: `<p>Look at the letter <b>just before the y</b>.</p>
                    <div class="la-cols"><div><h4>Consonant + y → change y to i, add -es</h4>
                    <p>baby → bab<b>ies</b><br>city → cit<b>ies</b><br>story → stor<b>ies</b><br>butterfly → butterfl<b>ies</b></p></div>
                    <div><h4>Vowel + y → just add -s</h4><p>toy → toy<b>s</b><br>key → key<b>s</b><br>day → day<b>s</b><br>monkey → monkey<b>s</b></p></div></div>
                    <div class="la-tip"><b>Memory trick:</b> a vowel is a strong friend who holds on to the y. A consonant can't hold it, so the y
                    turns into an i.</div>
                    <div class="la-warn"><b>Common mistake:</b> <i>monkies</i> and <i>turkies</i> are wrong. <i>monkey</i> and <i>turkey</i> end in
                    <b>ey</b> — a vowel + y — so they just add -s: <i>monkeys, turkeys</i>.</div>`,
            },
            {
                h: 'Words that end in f or fe',
                html: `<p>Many words that end in <b>f</b> or <b>fe</b> change the f to <b>v</b> and add <b>-es</b>. You can hear the /v/ when you
                    say the plural.</p>
                    <div class="la-chips"><span>leaf → leaves</span><span>half → halves</span><span>knife → knives</span><span>wolf → wolves</span><span>shelf → shelves</span><span>thief → thieves</span><span>life → lives</span><span>loaf → loaves</span><span>calf → calves</span><span>elf → elves</span></div>
                    <p>But some f words keep the f and just add -s. You can still hear the /f/:</p>
                    <div class="la-chips"><span>roof → roofs</span><span>chief → chiefs</span><span>chef → chefs</span><span>belief → beliefs</span><span>cliff → cliffs</span><span>giraffe → giraffes</span><span>reef → reefs</span></div>
                    <div class="la-tip"><b>Trick:</b> say the plural out loud. Hear /v/ → write <b>ves</b>. Hear /f/ → write <b>fs</b>. Words with
                    <b>ff</b> almost always just add -s (cliffs, sheriffs).</div>
                    <p>A few words are fine either way: <i>scarves</i> or <i>scarfs</i>, <i>hooves</i> or <i>hoofs</i>.</p>`,
            },
            {
                h: 'Words that end in o',
                html: `<p>Most words that end in <b>o</b> just add <b>-s</b>, especially:</p>
                    <ul><li><b>Vowel + o</b>: zoo → zoos, radio → radios, kangaroo → kangaroos, video → videos</li>
                    <li><b>Music words</b>: piano → pianos, cello → cellos, solo → solos</li>
                    <li><b>Short forms</b> of longer words: photo (photograph) → photos, hippo (hippopotamus) → hippos</li></ul>
                    <p>A small club of o words adds <b>-es</b>. Learn them with this sentence:</p>
                    <div class="la-rule">The <b>heroes</b> ate <b>tomatoes</b> and <b>potatoes</b> while their <b>echoes</b> filled the cave.</div>
                    <div class="la-tip">Some o words are correct both ways: <i>volcanoes/volcanos, mosquitoes/mosquitos, tornadoes/tornados,
                    mangoes/mangos, zeros/zeroes</i>. If you are not sure, a dictionary will show both.</div>`,
            },
            {
                h: 'Irregular plurals and words that stay the same',
                html: `<p>Some very old English words don't use -s at all. The vowel changes, or the ending is different. You just have to
                    learn them — luckily, you already say most of them!</p>
                    <table><tr><th>One</th><th>More than one</th><th>One</th><th>More than one</th></tr>
                    <tr><td>child</td><td>children</td><td>tooth</td><td>teeth</td></tr>
                    <tr><td>man</td><td>men</td><td>goose</td><td>geese</td></tr>
                    <tr><td>woman</td><td>women</td><td>mouse</td><td>mice</td></tr>
                    <tr><td>foot</td><td>feet</td><td>ox</td><td>oxen</td></tr>
                    <tr><td>person</td><td>people</td><td>snowman</td><td>snowmen</td></tr></table>
                    <p>A few words are the <b>same</b> for one or many: <i>one sheep, ten sheep; a deer, three deer; a moose, two moose;
                    one aircraft, many aircraft.</i></p>
                    <div class="la-warn"><b>Never</b> add another ending to an irregular plural: <i>childrens, feets, mices, sheeps</i> are all wrong.</div>`,
            },
            {
                h: 'No apostrophes in plurals!',
                html: `<p>An apostrophe (<b>'</b>) shows that something <b>belongs</b> to someone (<i>the dog's bone</i>) or that letters are
                    missing (<i>don't</i>). It is <b>never</b> used just to make a word plural.</p>
                    <div class="la-cols"><div><h4>✔ Right</h4><p>I bought three apples.<br>The cats are asleep.<br>We have two tacos.</p></div>
                    <div><h4>✘ Wrong</h4><p>I bought three apple's.<br>The cat's are asleep.<br>We have two taco's.</p></div></div>
                    <div class="la-tip">Ask: does the word <b>own</b> something in this sentence? If not, no apostrophe.</div>`,
            },
            {
                h: 'Putting it together: plural checklist',
                html: `<ol><li>Is it an <b>irregular</b> word (child, foot, mouse, sheep…)? → Use the special plural.</li>
                    <li>Does it end in <b>s, ss, sh, ch, x, z</b>? → Add <b>-es</b>.</li>
                    <li>Does it end in <b>y</b>? → Consonant + y: <b>-ies</b>. Vowel + y: <b>-s</b>.</li>
                    <li>Does it end in <b>f</b> or <b>fe</b>? → Say it: hear /v/ → <b>-ves</b>; hear /f/ → <b>-s</b>.</li>
                    <li>Does it end in <b>o</b>? → Usually <b>-s</b>; the heroes club takes <b>-es</b>.</li>
                    <li>Anything else → just add <b>-s</b>.</li></ol>
                    <div class="la-tip"><b>Study routine:</b> sort your plural words into columns by rule. Then Look, Say, Cover, Write, Check.</div>`,
            },
        ],
        summary: [
            { topic: '-s or -es', points: ['Most words: add -s (cats)', 's, ss, sh, ch, x, z: add -es (boxes, dishes)', 'You hear an extra syllable with -es'] },
            { topic: 'y words', points: ['Consonant + y → ies (babies, cities)', 'Vowel + y → s (toys, monkeys)'] },
            { topic: 'f and o words', points: ['Many f/fe → ves (leaves, knives)', 'Some keep f: roofs, chefs, cliffs, giraffes', 'o: usually -s (pianos, zoos); heroes, tomatoes, potatoes, echoes'] },
            { topic: 'Irregular', points: ['children, men, women, feet, teeth, geese, mice, people', 'Same: sheep, deer, moose', 'No apostrophe for plurals!'] },
        ],
        examples: [
            { title: 'Add -s or -es?', q: 'Write the plural of <b>bench</b>.', steps: ['Look at the end: <i>bench</i> ends in <b>ch</b>, a hissing sound.', 'Say the plural: bench-es — two syllables.', 'Add <b>-es</b>.'], answer: '<b>benches</b>' },
            { title: 'Words ending in y', q: 'Write the plurals of <b>pony</b> and <b>donkey</b>.', steps: ['<i>pony</i>: the letter before y is <b>n</b>, a consonant → change y to i and add -es → <i>ponies</i>.', '<i>donkey</i>: the letter before y is <b>e</b>, a vowel → just add -s → <i>donkeys</i>.'], answer: '<b>ponies, donkeys</b>' },
            { title: 'f or v?', q: 'Write the plurals of <b>wolf</b> and <b>chef</b>.', steps: ['Say them: "two wolves" — you hear /v/, so change f to v and add -es.', '"two chefs" — you hear /f/, so just add -s.'], answer: '<b>wolves, chefs</b>' },
            { title: 'Words ending in o', q: 'Write the plurals of <b>radio</b> and <b>potato</b>.', steps: ['<i>radio</i> has a vowel (i) before the o → just add -s → <i>radios</i>.', '<i>potato</i> is in the heroes club (heroes, tomatoes, potatoes, echoes) → add -es.'], answer: '<b>radios, potatoes</b>' },
            { title: 'Irregular', q: 'Write the plural of <b>goose</b>.', steps: ['<i>goose</i> is irregular — gooses is not a word.', 'Say "one goose, two…" — <i>geese</i>. The vowel changes, like tooth → teeth.'], answer: '<b>geese</b>' },
            { title: 'Singular', q: 'What is the singular of <b>shelves</b>?', steps: ['The ending is <b>-ves</b>, so the word probably changed f to v.', 'Put the f back: <i>shelf</i>.', 'Check: one shelf, two shelves. ✔'], answer: '<b>shelf</b>' },
            { title: 'Proofread', q: 'Find the misspelled plural: "The <i>babys</i> played with their <i>toys</i>."', steps: ['<i>toys</i>: vowel + y → just add -s. Correct.', '<i>babys</i>: <i>baby</i> ends in consonant + y, so the y must change to i.', 'Correct spelling: <i>babies</i>.'], answer: '<b>babys → babies</b>' },
        ],
        practice: [
            {
                id: 'which-rule', name: 'Which plural rule?', level: 1,
                directions: 'Which rule do you use to make the word plural? Circle the letter.',
                gen(rng) {
                    const [w, c] = pickFrom(rng, ['s', 'es', 'ies', 'ys', 'ves', 'irr', 'same']);
                    return {
                        q: `How do you make <b>${w}</b> plural?`,
                        ans: LA.mc(null, RULES[ruleOf(c)], RULES, { keepOrder: true }),
                        hint: HINT[c], sol: `${WHY[c](w)}`, topic: 'w-' + w,
                    };
                },
            },
            {
                id: 's-or-es', name: 'Add -s or -es', level: 1,
                directions: 'Write the plural of each word. Add -s or -es.',
                gen(rng) {
                    const [w, c] = pickFrom(rng, ['s', 'es', 'es']);
                    return { q: `one ${b(w)} → two ${LA.blank}`, ans: LA.text(plural(w, c)), hint: HINT[c === 's' ? 'es' : c], sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'y-words', name: 'Words ending in y', level: 1,
                directions: 'Write the plural. Look at the letter before the y.',
                gen(rng) {
                    const [w, c] = pickFrom(rng, ['ies', 'ys']);
                    return { q: `${b(w)} →`, ans: LA.text(plural(w, c)), hint: HINT[c], sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'f-and-o', name: 'Words ending in f, fe or o', level: 2,
                directions: 'Write the plural of each word.',
                gen(rng) {
                    const [w, c] = pickFrom(rng, ['ves', 'ves', 'fs', 'oes', 'os', 'os', 'both']);
                    return { q: `${b(w)} →`, ans: LA.text(accepts(w, c)[0], accepts(w, c)), hint: c === 'both' ? (/o$/.test(w) ? HINT.os : HINT.ves) : HINT[c], sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'irregular', name: 'Irregular plurals', level: 2,
                directions: 'Write the word that is asked for.',
                gen(rng) {
                    const [w, c] = pickFrom(rng, ['irr', 'irr', 'irr', 'same']);
                    const p = plural(w, c);
                    const r = rng.next();
                    if (r < 0.25 && MC_OK(w)) {
                        const bad = rng.pick(mistakes(w, c).filter(x => !/'/.test(x)));
                        return { q: `A student wrote ${b(bad)} for more than one ${w}. Write the correct plural.`, ans: LA.text(p, accepts(w, c)), hint: HINT[c],
                            sol: `<i>${bad}</i> is not a word. ${WHY[c](w)}`, topic: 'w-' + w };
                    }
                    if (r < 0.65) return { q: `Write the plural of ${b(w)}.`, ans: LA.text(p, accepts(w, c)), hint: HINT[c], sol: WHY[c](w), topic: 'w-' + w };
                    return { q: `Write the singular (one) of ${b(p)}.`, ans: LA.text(w), hint: c === 'same' ? 'Say "one ___, two ___." Does the word change?' : `Say "one ___, two ${p}."`, sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'choose', name: 'Choose the correct plural', level: 2,
                directions: 'Circle the plural that is spelled correctly.',
                gen(rng) {
                    let w, c;
                    do { [w, c] = pickFrom(rng, ['s', 'es', 'ies', 'ys', 'ves', 'fs', 'oes', 'os', 'irr', 'same']); } while (!MC_OK(w));
                    const wrong = rng.sample(mistakes(w, c), 2);
                    return { q: `Which is the correct plural of <b>${w}</b>?`, ans: LA.mc(rng, plural(w, c), wrong, { inline: true }), hint: HINT[c], sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'singular', name: 'Find the singular', level: 2,
                directions: 'Write the singular (one) of each plural.',
                gen(rng) {
                    const [w, c] = pickFrom(rng, ['es', 'ies', 'ies', 'ys', 'ves', 'ves', 'fs', 'oes', 'os']);
                    const p = plural(w, c);
                    const hint = c === 'ves' ? 'A -ves ending often hides an f or fe. Try both: which one is a real word?'
                        : c === 'ies' ? 'An -ies ending often comes from a word that ended in y.'
                            : c === 'es' || c === 'oes' ? 'Did this word add -s or -es? Take off only what was added.'
                                : 'Take off the ending that was added. Check: "one ___, two ' + p + '."';
                    return { q: `${b(p)} →`, ans: LA.text(w), hint, sol: `One ${w}, two ${p}. ${WHY[c](w)}`, topic: 'w-' + w };
                },
            },
            {
                id: 'sentence', name: 'Complete the sentence', level: 2,
                directions: 'Write the plural of the word in ( ) to complete the sentence.',
                gen(rng) {
                    const s = rng.pick(GOOD);
                    const ws = slots(s);
                    const k = rng.int(0, ws.length - 1);
                    const w = ws[k], c = slotCat(w);
                    const q = LA.cap(fill(s, (vw, i) => (i === k ? `${LA.blank} (${vw})` : plural(vw, slotCat(vw)))));
                    return { q, ans: LA.text(plural(w, c), accepts(w, c)), hint: HINT[c], sol: WHY[c](w), topic: 'w-' + w };
                },
            },
            {
                id: 'dictation', name: 'Listen and spell (on screen only)', level: 2,
                gen(rng) {
                    const [w, c] = pickFrom(rng, ['es', 'ies', 'ys', 'ves', 'fs', 'oes', 'os', 'irr']);
                    const p = plural(w, c);
                    return { q: `🔊 Press <b>Listen</b> and spell the plural you hear. (Singular: <b>${w}</b>)`, say: p, ans: LA.text(p), hint: HINT[c], sol: WHY[c](w) };
                },
            },
            {
                id: 'apostrophe', name: 'Plural or apostrophe?', level: 3,
                directions: 'Choose the word that correctly completes the sentence.',
                gen(rng) {
                    const s = rng.pick(GOOD);
                    const ws = slots(s);
                    const k = rng.int(0, ws.length - 1);
                    const w = ws[k], c = slotCat(w);
                    if (c === 'same' || (c === 'irr' && w === 'person')) return this.gen(rng);
                    const p = plural(w, c);
                    const wrong = [w + "'s", /s$/.test(p) ? p + "'" : p + "'s"];
                    const q = LA.cap(fill(s, (vw, i) => (i === k ? LA.blank : plural(vw, slotCat(vw)))));
                    return {
                        q, ans: LA.mc(rng, p, wrong, { inline: true }),
                        hint: 'Does the word own something in this sentence, or is it just more than one?',
                        sol: `The sentence only needs more than one ${w} — nothing is owned — so there is no apostrophe: <b>${p}</b>.`, topic: 'w-' + w,
                    };
                },
            },
            {
                id: 'odd-one', name: 'Odd one out', level: 3,
                directions: 'Three plurals follow the same rule. Circle the one that follows a different rule.',
                gen(rng) {
                    const groups = ['add -s', 'add -es', 'y → ies', 'f → ves', 'irregular'];
                    const g1 = rng.pick(groups);
                    const g2 = rng.pick(groups.filter(g => g !== g1));
                    const cats = g => Object.keys(GROUP).filter(k => GROUP[k] === g);
                    const draw = g => { const c = rng.pick(cats(g)); const pool = c === 'irr' ? Object.keys(IRR) : W[c].filter(x => x !== 'quiz'); const w = rng.pick(pool); return [w, c]; };
                    const same = new Map();
                    while (same.size < 3) { const [w, c] = draw(g1); same.set(w, c); }
                    let odd;
                    do { odd = draw(g2); } while (same.has(odd[0]));
                    const [ow, oc] = odd;
                    const name = { 'add -s': 'just add -s', 'add -es': 'add -es', 'y → ies': 'change y to i and add -es', 'f → ves': 'change f to v and add -es', irregular: 'are irregular' }[g1];
                    return {
                        q: 'Which plural follows a <b>different</b> rule from the other three?',
                        ans: LA.mc(rng, plural(ow, oc), [...same].map(([w, c]) => plural(w, c)), { inline: true }),
                        hint: 'Write the singular next to each plural. What happened to each word?',
                        sol: `${[...same.keys()].map(w => `<i>${w}</i>`).join(', ')} ${name === 'are irregular' ? 'are irregular' : name}. ${WHY[oc](ow)}`,
                    };
                },
            },
            {
                id: 'proofread', name: 'Proofread the sentence', level: 3,
                directions: 'One plural in each sentence is misspelled. Write it correctly.',
                gen(rng) {
                    const s = rng.pick(GOOD);
                    const ws = slots(s);
                    const k = rng.int(0, ws.length - 1);
                    const w = ws[k], c = slotCat(w);
                    if (c === 'both' || !MC_OK(w)) return this.gen(rng);
                    const right = plural(w, c);
                    const bads = mistakes(w, c).filter(x => !/'/.test(x));
                    if (!bads.length) return this.gen(rng);
                    const bad = rng.pick(bads);
                    const q = LA.cap(fill(s, (vw, i) => (i === k ? bad : plural(vw, slotCat(vw)))));
                    return { q: `"${q}"`, ans: LA.text(right), hint: 'Check every plural. Find its singular, then run the plural checklist.', sol: `<b>${bad}</b> should be <b>${right}</b>. ${WHY[c](w)}`, topic: 'w-' + w };
                },
            },
            {
                id: 'sort', name: 'Plurals in a row', level: 3,
                directions: 'Write the plurals of all three words, in order, separated by commas.',
                gen(rng) {
                    const picks = [];
                    const used = new Set();
                    const cats = rng.sample(['s', 'es', 'ies', 'ys', 'ves', 'fs', 'oes', 'os', 'irr', 'same'], 3);
                    for (const c of cats) {
                        let w;
                        do { w = rng.pick(c === 'irr' ? Object.keys(IRR).filter(MC_OK) : c === 'same' ? SAME : W[c]); } while (used.has(w));
                        used.add(w); picks.push([w, c]);
                    }
                    return {
                        q: `${picks.map(([w]) => b(w)).join(', ')}`,
                        ans: LA.seq(picks.map(([w, c]) => plural(w, c))),
                        hint: 'Check the ending of each word on its own and run the plural checklist for it.',
                        sol: picks.map(([w, c]) => WHY[c](w)).join(' '),
                    };
                },
            },
        ],
        assignment: [['which-rule', 4], ['s-or-es', 5], ['y-words', 5], ['f-and-o', 5], ['irregular', 4], ['choose', 5], ['singular', 4], ['sentence', 4], ['apostrophe', 3], ['odd-one', 3], ['proofread', 4], ['sort', 2]],
    });
})();
