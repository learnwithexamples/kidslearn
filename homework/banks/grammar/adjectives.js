/* Homework: Adjectives — grammar/parts-of-speech/adjectives.html
   Words that describe nouns; what they tell (size, color, shape, age, number, quality, feeling);
   positive, comparative and superlative forms. */
(function () {
    'use strict';

    const S = s => HW.cap(s);
    const plural = n => /[^aeiou]y$/.test(n) ? n.slice(0, -1) + 'ies' : /(x|s|ch|sh)$/.test(n) ? n + 'es' : n + 's';

    // ── Word banks: noun groups with the adjectives that fit them, by category ──
    const SIZE = ['big', 'small', 'tiny', 'huge', 'large', 'little', 'enormous', 'gigantic'];
    const GROUPS = {
        animal: {
            nouns: ['dog', 'cat', 'horse', 'rabbit', 'fox', 'owl', 'turtle', 'puppy', 'kitten', 'goat', 'parrot', 'pony', 'duck', 'monkey'],
            adjs: { size: SIZE, color: ['brown', 'black', 'white', 'gray', 'golden'], age: ['old', 'young'], feeling: ['happy', 'sad', 'angry', 'excited', 'nervous', 'calm', 'proud', 'sleepy', 'hungry', 'curious', 'gentle', 'playful', 'brave', 'clever', 'friendly'] },
        },
        object: {
            nouns: ['box', 'ball', 'hat', 'kite', 'bag', 'chair', 'book', 'coat', 'boat', 'cup', 'lamp', 'blanket', 'basket', 'table', 'wagon', 'drum', 'mirror', 'rug'],
            adjs: { size: SIZE, color: ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'black', 'white', 'orange', 'brown', 'gray'], shape: ['round', 'square', 'oval', 'flat', 'curved'], age: ['old', 'new', 'ancient', 'modern'], quality: ['beautiful', 'ugly', 'wonderful', 'shiny', 'dusty', 'broken', 'heavy', 'soft', 'wooden', 'fancy', 'plain', 'striped'] },
        },
        food: {
            nouns: ['pizza', 'soup', 'cake', 'apple', 'sandwich', 'pie', 'salad', 'cookie', 'pancake', 'pear', 'muffin', 'taco', 'peach'],
            adjs: { size: SIZE, color: ['red', 'green', 'yellow', 'brown', 'golden'], quality: ['delicious', 'terrible', 'wonderful', 'awful', 'tasty', 'sweet', 'sour', 'crunchy', 'fresh', 'warm', 'cold', 'spicy', 'salty'] },
        },
        person: {
            nouns: ['girl', 'boy', 'prince', 'princess', 'baker', 'teacher', 'king', 'queen', 'farmer', 'pilot', 'clown', 'knight', 'sailor', 'nurse', 'coach', 'singer'],
            adjs: { size: ['tall', 'short', 'little'], age: ['old', 'young', 'elderly', 'youthful'], feeling: ['happy', 'sad', 'angry', 'excited', 'nervous', 'calm', 'worried', 'proud', 'cheerful', 'grumpy', 'sleepy', 'curious', 'brave', 'polite', 'clever', 'shy', 'friendly', 'kind'] },
        },
        place: {
            nouns: ['castle', 'garden', 'forest', 'cave', 'city', 'village', 'beach', 'kitchen', 'barn', 'tower', 'bridge', 'museum', 'meadow', 'harbor'],
            adjs: { size: SIZE, age: ['old', 'new', 'ancient', 'modern'], quality: ['beautiful', 'quiet', 'noisy', 'dark', 'bright', 'cozy', 'muddy', 'spooky', 'peaceful', 'busy', 'empty', 'crowded', 'lovely'] },
        },
    };
    const STORY_ADJS = ['funny', 'long', 'short', 'scary', 'sad', 'silly', 'strange', 'true', 'wonderful', 'exciting'];
    const NUMBERS = ['Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Several', 'Many'];
    const NAMES = ['Maya', 'Omar', 'Lucas', 'Priya', 'Sofia', 'Jamal', 'Elena', 'Noah', 'Aisha', 'Mateo', 'Hana', 'Theo', 'Zara', 'Felix', 'Rosa', 'Kai'];
    const VT = { object: ['carried', 'found', 'lifted', 'bought', 'painted', 'cleaned', 'opened', 'dropped', 'grabbed', 'fixed'], food: ['ate', 'tasted', 'shared', 'smelled', 'bought', 'dropped', 'grabbed', 'wanted', 'carried'] };
    const ADV = ['quietly', 'slowly', 'quickly', 'happily', 'carefully', 'proudly', 'gently', 'calmly'];
    const REST = [['rested', 'quietly'], ['slept', 'peacefully'], ['waited', 'patiently'], ['played', 'happily'], ['sat', 'quietly'], ['napped', 'lazily'], ['hid', 'carefully']];
    const ALL_ADJ = new Set([...STORY_ADJS, ...NUMBERS.map(n => n.toLowerCase())]);
    const ALL_NOUN = new Set(['story']);
    for (const g of Object.values(GROUPS)) { g.nouns.forEach(n => { ALL_NOUN.add(n); ALL_NOUN.add(plural(n)); }); Object.values(g.adjs).forEach(l => l.forEach(a => ALL_ADJ.add(a))); }

    // Two adjectives of different categories from one group (so they never contradict each other).
    const twoAdjs = (rng, g) => {
        const cats = rng.sample(Object.keys(g.adjs), 2);
        return [rng.pick(g.adjs[cats[0]]), rng.pick(g.adjs[cats[1]])];
    };
    const oneAdj = (rng, g) => rng.pick(g.adjs[rng.pick(Object.keys(g.adjs))]);
    const G = k => GROUPS[k];

    /** A sentence with 2–3 adjectives.  Returns { s, adjs: [[adjective, noun it describes], …], verbs, advs, nouns }. */
    function sentence(rng) {
        const name = rng.pick(NAMES), adv = rng.pick(ADV), gbk = rng.pick(['object', 'food']), vt = rng.pick(VT[gbk]), vo = rng.pick(VT.object);
        const ga = G(rng.pick(['animal', 'person'])), gb = G(gbk), gp = G('place'), go = G('object'), gf = G('food');
        const n1 = rng.pick(ga.nouns), n2 = rng.pick(gb.nouns), np = rng.pick(gp.nouns), no = rng.pick(go.nouns);
        const a1 = oneAdj(rng, ga), a2 = oneAdj(rng, gb), ap = oneAdj(rng, gp), ao = oneAdj(rng, go);
        const an = w => HW.an(w);
        switch (rng.int(0, 9)) {
            case 0: return { s: `The ${a1} ${n1} ${vt} the ${a2} ${n2}.`, adjs: [[a1, n1], [a2, n2]], verbs: [vt], advs: [], nouns: [n1, n2] };
            case 1: return { s: `${name} found ${an(ao)} ${ao} ${no} near the ${ap} ${np}.`, adjs: [[ao, no], [ap, np]], verbs: ['found'], advs: [], nouns: [name, no, np] };
            case 2: { const [x, y] = twoAdjs(rng, ga), [rv, ra] = rng.pick(REST); return { s: `${S(an(x))} ${x}, ${y} ${n1} ${rv} ${ra} near the ${ap} ${np}.`, adjs: [[x, n1], [y, n1], [ap, np]], verbs: [rv], advs: [ra], nouns: [n1, np] }; }
            case 3: { const [x, y] = twoAdjs(rng, gb); return { s: `The ${n2} was ${x} and ${y}.`, adjs: [[x, n2], [y, n2]], verbs: ['was'], advs: [], nouns: [n2] }; }
            case 4: { const num = rng.pick(NUMBERS); return { s: `${num} ${a1} ${plural(n1)} ${vt} the ${a2} ${n2}.`, adjs: [[num.toLowerCase(), plural(n1)], [a1, plural(n1)], [a2, n2]], verbs: [vt], advs: [], nouns: [plural(n1), n2] }; }
            case 5: return { s: `The ${n1} looked ${a1} today, and the ${np} seemed ${ap}.`, adjs: [[a1, n1], [ap, np]], verbs: ['looked', 'seemed'], advs: ['today'], nouns: [n1, np] };
            case 6: { const f1 = rng.pick(gf.nouns), f2 = rng.pick(gf.nouns.filter(f => f !== f1)), [x, y] = twoAdjs(rng, gf); return { s: `${name} ate ${an(x)} ${x} ${f1} and ${an(y)} ${y} ${f2}.`, adjs: [[x, f1], [y, f2]], verbs: ['ate'], advs: [], nouns: [name, f1, f2] }; }
            case 7: { const [x, y] = twoAdjs(rng, gp); return { s: `Everyone liked the ${x}, ${y} ${np}.`, adjs: [[x, np], [y, np]], verbs: ['liked'], advs: [], nouns: [np] }; }
            case 8: { const gpers = G('person'), p = rng.pick(gpers.nouns), pa = oneAdj(rng, gpers), st = rng.pick(STORY_ADJS), gan = G('animal'), an1 = rng.pick(gan.nouns), aa = oneAdj(rng, gan); return { s: `The ${pa} ${p} told ${an(st)} ${st} story about ${an(aa)} ${aa} ${an1}.`, adjs: [[pa, p], [st, 'story'], [aa, an1]], verbs: ['told'], advs: [], nouns: [p, 'story', an1] }; }
            default: return { s: `${name} ${adv} carried the ${ao} ${no} into the ${ap} ${np}.`, adjs: [[ao, no], [ap, np]], verbs: ['carried'], advs: [adv], nouns: [name, no, np] };
        }
    }
    const goodSentence = rng => {
        for (;;) {
            const x = sentence(rng);
            const words = x.adjs.map(a => a[0]);
            if (new Set(words).size === words.length) return x;
        }
    };

    // ── Kinds of adjectives (the page's lists), each with frames that fit the word ──
    const KIND_ORDER = ['Size', 'Color', 'Shape', 'Age', 'Number', 'Quality', 'Feeling'];
    const QUESTION = { Size: 'How big?', Color: 'What color?', Shape: 'What shape?', Age: 'How old?', Number: 'How many?', Quality: 'How good or bad?', Feeling: 'What feeling?' };
    const u = w => HW.u(w);
    const KINDS = [
        { kind: 'Size', words: ['big', 'small', 'tiny', 'huge', 'large', 'little', 'enormous', 'gigantic'], frames: [
            (w, r) => `The ${u(w)} ${r.pick(G('animal').nouns)} ran across the yard.`,
            (w, r) => `We carried the ${u(w)} ${r.pick(G('object').nouns)} upstairs.`,
            (w, r) => `They explored ${HW.an(w)} ${u(w)} ${r.pick(G('place').nouns)}.`] },
        { kind: 'Color', words: ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'black', 'white'], frames: [
            (w, r) => `She wore a ${u(w)} ${r.pick(['hat', 'scarf', 'coat', 'jacket', 'sweater'])}.`,
            (w, r) => `A ${u(w)} ${r.pick(['ball', 'car', 'wagon', 'marble'])} rolled down the hill.`,
            (w, r) => `I painted the ${r.pick(['fence', 'door', 'shelf', 'birdhouse'])} ${u(w)}.`] },
        { kind: 'Shape', words: ['round', 'square', 'circular', 'triangular', 'oval', 'flat', 'curved'], frames: [
            (w, r) => `The ${u(w)} ${r.pick(['table', 'window', 'mirror', 'rug', 'sign', 'pool'])} is in the hall.`,
            (w, r) => `He cut out a ${u(w)} piece of ${r.pick(['paper', 'cardboard', 'cloth', 'wood'])}.`,
            (w, r) => `Look at that ${u(w)} ${r.pick(['rock', 'cloud', 'cookie', 'stone', 'tile'])}!`] },
        { kind: 'Age', words: ['old', 'new', 'ancient', 'modern'], frames: [
            (w, r) => `We visited ${HW.an(w)} ${u(w)} ${r.pick(['castle', 'bridge', 'temple', 'museum', 'lighthouse'])}.`,
            (w, r) => `Grandpa showed me ${HW.an(w)} ${u(w)} ${r.pick(['coin', 'map', 'clock', 'camera', 'radio'])}.`] },
        { kind: 'Age', words: ['old', 'young', 'elderly', 'youthful'], frames: [
            (w, r) => `${HW.an(w) === 'an' ? 'An' : 'A'} ${u(w)} ${r.pick(['man', 'woman', 'teacher', 'neighbor', 'farmer'])} waved from the porch.`,
            (w, r) => `The ${u(w)} ${r.pick(['doctor', 'singer', 'coach', 'librarian', 'gardener'])} smiled at us.`] },
        { kind: 'Number', words: ['two', 'three', 'four', 'five', 'six', 'ten', 'several', 'many', 'few'], frames: [
            (w, r) => w === 'few' ? `Only a ${u(w)} ${plural(r.pick(['student', 'bird', 'leaf', 'boat']))} were left.` : `${u(S(w))} ${plural(r.pick(['bird', 'frog', 'student', 'boat', 'cookie']))} ${r.pick(['sat on the branch', 'waited by the gate', 'floated past', 'were left on the plate'])}.`,
            (w, r) => w === 'few' ? `We saw a ${u(w)} ${plural(r.pick(['deer', 'star', 'car', 'shell']))} on the way home.` : `I counted ${u(w)} ${plural(r.pick(['star', 'car', 'shell', 'kite', 'goat']))} on the way home.`] },
        { kind: 'Quality', words: ['good', 'bad', 'beautiful', 'ugly', 'delicious', 'terrible', 'wonderful', 'awful'], frames: [
            (w, r) => `That was ${HW.an(w)} ${u(w)} ${r.pick(['idea', 'movie', 'performance', 'plan', 'surprise'])}.`,
            (w, r) => ['delicious', 'terrible', 'awful', 'wonderful', 'good', 'bad'].includes(w) ? `The ${r.pick(['soup', 'cake', 'dinner', 'pie', 'sandwich'])} tasted ${u(w)}.` : `What ${HW.an(w)} ${u(w)} ${r.pick(['painting', 'sweater', 'garden', 'hat', 'song'])}!`] },
        { kind: 'Feeling', words: ['happy', 'sad', 'angry', 'excited', 'nervous', 'calm', 'worried', 'proud'], frames: [
            (w, r) => `The ${u(w)} ${plural(r.pick(['child', 'student', 'player', 'fan']))} ${r.pick(['opened their presents', 'waited for the bus', 'lined up at the door', 'cheered for the team'])}.`.replace('childs', 'children'),
            (w, r) => `${r.pick(NAMES)} felt ${u(w)} ${r.pick(['before the test', 'after the game', 'on the first day', 'at the party', 'during the storm'])}.`,
            (w, r) => `${HW.an(w) === 'an' ? 'An' : 'A'} ${u(w)} ${r.pick(['puppy', 'kitten', 'boy', 'girl', 'baker'])} ${r.pick(['sat by the window', 'walked into the room', 'looked at the sky'])}.`] },
    ];

    // ── Comparison: [positive, comparative, superlative, rule, nouns it fits] ──
    const RULES = {
        er: 'A short adjective adds -er to compare two things and -est to compare three or more.',
        dbl: 'A short adjective ending in one vowel + one consonant doubles the last letter, then adds -er / -est.',
        e: 'A short adjective ending in -e just adds -r / -st.',
        y: 'A two-syllable adjective ending in -y changes y to i and adds -er / -est.',
        more: 'A long adjective uses "more" (two things) and "most" (three or more) instead of -er / -est.',
        irr: 'This adjective is irregular: you must remember its special forms.',
    };
    const COMP = [
        ['tall', 'taller', 'tallest', 'er', ['boy', 'tree', 'tower', 'giraffe']], ['fast', 'faster', 'fastest', 'er', ['runner', 'car', 'horse', 'train']],
        ['small', 'smaller', 'smallest', 'er', ['box', 'kitten', 'room', 'coin']], ['long', 'longer', 'longest', 'er', ['road', 'river', 'rope', 'movie']],
        ['short', 'shorter', 'shortest', 'er', ['pencil', 'path', 'story', 'nap']], ['old', 'older', 'oldest', 'er', ['tree', 'house', 'bridge', 'coin']],
        ['cold', 'colder', 'coldest', 'er', ['day', 'lake', 'room', 'winter']], ['warm', 'warmer', 'warmest', 'er', ['blanket', 'coat', 'day', 'room']],
        ['high', 'higher', 'highest', 'er', ['mountain', 'shelf', 'wall', 'jump']], ['slow', 'slower', 'slowest', 'er', ['turtle', 'bus', 'snail', 'song']],
        ['bright', 'brighter', 'brightest', 'er', ['star', 'lamp', 'color', 'light']], ['dark', 'darker', 'darkest', 'er', ['room', 'night', 'cave', 'cloud']],
        ['kind', 'kinder', 'kindest', 'er', ['teacher', 'nurse', 'neighbor', 'king']], ['loud', 'louder', 'loudest', 'er', ['drum', 'horn', 'voice', 'dog']],
        ['soft', 'softer', 'softest', 'er', ['pillow', 'blanket', 'kitten', 'voice']], ['quick', 'quicker', 'quickest', 'er', ['rabbit', 'answer', 'route', 'fox']],
        ['young', 'younger', 'youngest', 'er', ['brother', 'sister', 'puppy', 'cousin']], ['strong', 'stronger', 'strongest', 'er', ['rope', 'swimmer', 'wind', 'ox']],
        ['sweet', 'sweeter', 'sweetest', 'er', ['apple', 'peach', 'cake', 'juice']], ['smart', 'smarter', 'smartest', 'er', ['student', 'owl', 'robot', 'dog']],
        ['deep', 'deeper', 'deepest', 'er', ['lake', 'hole', 'pool', 'cave']], ['clean', 'cleaner', 'cleanest', 'er', ['room', 'window', 'plate', 'desk']],
        ['cheap', 'cheaper', 'cheapest', 'er', ['ticket', 'toy', 'hat', 'pencil']], ['thick', 'thicker', 'thickest', 'er', ['book', 'rope', 'wall', 'blanket']],
        ['big', 'bigger', 'biggest', 'dbl', ['dog', 'box', 'pumpkin', 'wave']], ['hot', 'hotter', 'hottest', 'dbl', ['day', 'soup', 'desert', 'pepper']],
        ['thin', 'thinner', 'thinnest', 'dbl', ['pencil', 'branch', 'slice', 'book']], ['sad', 'sadder', 'saddest', 'dbl', ['song', 'story', 'movie', 'ending']],
        ['wet', 'wetter', 'wettest', 'dbl', ['towel', 'dog', 'field', 'day']], ['flat', 'flatter', 'flattest', 'dbl', ['rock', 'field', 'tire', 'road']],
        ['large', 'larger', 'largest', 'e', ['elephant', 'box', 'pizza', 'map']], ['nice', 'nicer', 'nicest', 'e', ['neighbor', 'gift', 'teacher', 'day']],
        ['brave', 'braver', 'bravest', 'e', ['knight', 'firefighter', 'puppy', 'explorer']], ['wise', 'wiser', 'wisest', 'e', ['owl', 'king', 'teacher', 'grandmother']],
        ['safe', 'safer', 'safest', 'e', ['bridge', 'path', 'car', 'harbor']], ['cute', 'cuter', 'cutest', 'e', ['puppy', 'kitten', 'baby', 'duckling']],
        ['wide', 'wider', 'widest', 'e', ['river', 'road', 'door', 'smile']], ['late', 'later', 'latest', 'e', ['bus', 'train', 'show', 'flight']],
        ['happy', 'happier', 'happiest', 'y', ['puppy', 'child', 'baker', 'camper']], ['funny', 'funnier', 'funniest', 'y', ['joke', 'clown', 'story', 'movie']],
        ['easy', 'easier', 'easiest', 'y', ['puzzle', 'question', 'recipe', 'level']], ['busy', 'busier', 'busiest', 'y', ['street', 'bee', 'store', 'day']],
        ['pretty', 'prettier', 'prettiest', 'y', ['garden', 'dress', 'painting', 'flower']], ['heavy', 'heavier', 'heaviest', 'y', ['box', 'backpack', 'rock', 'suitcase']],
        ['tiny', 'tinier', 'tiniest', 'y', ['ant', 'seed', 'kitten', 'pebble']], ['silly', 'sillier', 'silliest', 'y', ['hat', 'joke', 'dance', 'song']],
        ['lucky', 'luckier', 'luckiest', 'y', ['player', 'ticket', 'penny', 'day']], ['early', 'earlier', 'earliest', 'y', ['bus', 'bird', 'train', 'flight']],
        ['dirty', 'dirtier', 'dirtiest', 'y', ['shoe', 'dog', 'window', 'towel']], ['hungry', 'hungrier', 'hungriest', 'y', ['bear', 'puppy', 'camper', 'goat']],
        ['noisy', 'noisier', 'noisiest', 'y', ['street', 'parrot', 'classroom', 'drum']], ['shiny', 'shinier', 'shiniest', 'y', ['coin', 'car', 'apple', 'trophy']],
        ['sunny', 'sunnier', 'sunniest', 'y', ['day', 'beach', 'garden', 'morning']], ['lazy', 'lazier', 'laziest', 'y', ['cat', 'afternoon', 'dog', 'river']],
        ['beautiful', 'more beautiful', 'most beautiful', 'more', ['sunset', 'garden', 'song', 'painting']], ['interesting', 'more interesting', 'most interesting', 'more', ['book', 'museum', 'story', 'lesson']],
        ['important', 'more important', 'most important', 'more', ['rule', 'game', 'message', 'test']], ['delicious', 'more delicious', 'most delicious', 'more', ['pie', 'soup', 'pizza', 'cake']],
        ['wonderful', 'more wonderful', 'most wonderful', 'more', ['trip', 'surprise', 'day', 'gift']], ['careful', 'more careful', 'most careful', 'more', ['driver', 'painter', 'student', 'nurse']],
        ['exciting', 'more exciting', 'most exciting', 'more', ['ride', 'game', 'movie', 'race']], ['expensive', 'more expensive', 'most expensive', 'more', ['bike', 'ticket', 'watch', 'jacket']],
        ['comfortable', 'more comfortable', 'most comfortable', 'more', ['chair', 'bed', 'sofa', 'shoe']], ['difficult', 'more difficult', 'most difficult', 'more', ['puzzle', 'test', 'climb', 'question']],
        ['dangerous', 'more dangerous', 'most dangerous', 'more', ['road', 'storm', 'animal', 'trail']], ['colorful', 'more colorful', 'most colorful', 'more', ['parrot', 'kite', 'garden', 'poster']],
        ['powerful', 'more powerful', 'most powerful', 'more', ['engine', 'wave', 'magnet', 'storm']], ['helpful', 'more helpful', 'most helpful', 'more', ['neighbor', 'map', 'teacher', 'robot']],
        ['peaceful', 'more peaceful', 'most peaceful', 'more', ['lake', 'village', 'garden', 'morning']], ['famous', 'more famous', 'most famous', 'more', ['singer', 'painting', 'bridge', 'athlete']],
        ['nervous', 'more nervous', 'most nervous', 'more', ['player', 'speaker', 'actor', 'student']], ['generous', 'more generous', 'most generous', 'more', ['uncle', 'baker', 'king', 'neighbor']],
        ['curious', 'more curious', 'most curious', 'more', ['kitten', 'scientist', 'monkey', 'child']], ['terrible', 'more terrible', 'most terrible', 'more', ['storm', 'noise', 'smell', 'mess']],
        ['good', 'better', 'best', 'irr', ['player', 'idea', 'cook', 'song']], ['bad', 'worse', 'worst', 'irr', ['storm', 'cold', 'smell', 'day']],
        ['far', 'farther', 'farthest', 'irr', ['planet', 'town', 'hill', 'star']],
    ];
    const ACCEPT = { farther: ['farther', 'further'], farthest: ['farthest', 'furthest'] };
    const DEG = ['Positive', 'Comparative', 'Superlative'];
    // Wrong forms for "fix the sentence": always a form that is really wrong.
    const WRONG_FORM = (e, deg) => {
        const [pos, comp, sup, rule] = e;
        if (rule === 'more') return deg === 1 ? pos + 'er' : pos + 'est';
        if (rule === 'irr') return deg === 1 ? (pos === 'good' ? 'gooder' : pos === 'bad' ? 'badder' : 'more far') : (pos === 'good' ? 'goodest' : pos === 'bad' ? 'baddest' : 'most far');
        if (rule === 'y') return deg === 1 ? pos + 'er' : pos + 'est';           // happyer, happyest
        return deg === 1 ? 'more ' + comp : 'most ' + sup;                     // more taller, most tallest
    };

    HW.register({
        id: 'grammar/adjectives',
        subject: 'Grammar', icon: '🎨', title: 'Adjectives',
        page: 'grammar/parts-of-speech/adjectives.html',
        color: '#e8590c',
        reminder: 'An adjective describes a noun or pronoun. It tells size, color, shape, age, number, quality or feeling. Comparative (-er / more) compares two things; superlative (-est / most) compares three or more.',
        practice: [
            {
                id: 'find-adjectives', name: 'Find the adjectives', level: 1,
                directions: 'Write every adjective in the sentence. Number words like "three" count; a, an and the do not.',
                gen(rng) {
                    const x = goodSentence(rng);
                    const words = x.adjs.map(a => a[0]);
                    return { q: x.s, ans: HW.set(words), sol: `${words.length} adjectives: ${x.adjs.map(([a, n]) => `${a} (describes ${n})`).join(', ')}.` };
                },
            },
            {
                id: 'adj-kind', name: 'What does the adjective tell?', level: 1,
                directions: 'Does the underlined adjective tell size, color, shape, age, number, quality or feeling?',
                gen(rng) {
                    const k = rng.pick(KINDS);
                    const w = rng.pick(k.words), frame = rng.pick(k.frames);
                    const wrong = rng.sample(KIND_ORDER.filter(y => y !== k.kind), 3);
                    const four = KIND_ORDER.filter(x => x === k.kind || wrong.includes(x));
                    return {
                        q: frame(w, rng), topic: w,
                        ans: HW.mc(rng, k.kind, four, { keepOrder: true, inline: true }),
                        sol: `"${S(w)}" answers the question "${QUESTION[k.kind]}", so it tells ${k.kind.toLowerCase()}.`,
                    };
                },
            },
            {
                id: 'is-adjective', name: 'Adjective or not?', level: 1,
                directions: 'Is the bold word an adjective?',
                gen(rng) {
                    const x = goodSentence(rng);
                    const yes = rng.bool();
                    let w, why;
                    if (yes) { const [a, n] = rng.pick(x.adjs); w = a; why = `Yes: "${a}" describes the noun "${n}".`; }
                    else {
                        const pool = [...x.nouns.filter(n => !NAMES.includes(n)).map(n => [n, 'a noun (it names a thing)']), ...x.verbs.map(v => [v, 'a verb (it shows an action or state)']), ...x.advs.map(a => [a, 'an adverb (it tells how or when)'])];
                        const [p, kind] = rng.pick(pool); w = p; why = `No: "${p}" is ${kind}, not an adjective.`;
                    }
                    const q = x.s.replace(new RegExp(`\\b${w}\\b`, 'i'), m => HW.b(m));
                    return { q, topic: w, ans: HW.choice2(yes ? 'Yes' : 'No', ['Yes', 'No']), sol: why };
                },
            },
            {
                id: 'describes', name: 'Which noun does it describe?', level: 2,
                directions: 'Write the noun that the underlined adjective describes.',
                gen(rng) {
                    const x = goodSentence(rng);
                    const [a, n] = rng.pick(x.adjs.filter(p => !NUMBERS.map(z => z.toLowerCase()).includes(p[0])));
                    const q = x.s.replace(new RegExp(`\\b${a}\\b`), m => HW.u(m));
                    const predicate = /(was|looked|seemed) /.test(x.s) && new RegExp(`(was|looked|seemed) (\\w+ and )?${a}\\b`).test(x.s);
                    return { q, topic: n, ans: HW.text(n, [n, 'the ' + n]), sol: predicate ? `"${S(a)}" comes after the verb but still describes the subject, "${n}".` : `"${S(a)}" comes right before "${n}" and tells more about it.` };
                },
            },
            {
                id: 'form', name: 'Comparative and superlative', level: 2,
                directions: 'Write the form of the adjective that is asked for.',
                gen(rng) {
                    const e = rng.pick(COMP), [pos, comp, sup, rule] = e;
                    const deg = rng.int(1, 2), ansW = deg === 1 ? comp : sup;
                    const q = rng.pick([
                        `${pos} → ${deg === 1 ? HW.blank + ' → ' + sup : comp + ' → ' + HW.blank}`,
                        `Write the ${DEG[deg].toLowerCase()} form of <b>${pos}</b>.`,
                        deg === 1 ? `<b>${pos}</b>: compare two things → ${HW.blank}` : `<b>${pos}</b>: compare three or more → ${HW.blank}`,
                    ]);
                    return { q, topic: pos, ans: HW.text(ansW, ACCEPT[ansW] || [ansW]), sol: RULES[rule] };
                },
            },
            {
                id: 'degree', name: 'Positive, comparative or superlative?', level: 2,
                directions: 'Is the underlined adjective positive, comparative or superlative?',
                gen(rng) {
                    const e = rng.pick(COMP), deg = rng.int(0, 2), n = rng.pick(e[4]), name = rng.pick(NAMES), w = e[deg];
                    const frames = [
                        [`What ${HW.an(w)} ${u(w)} ${n}!`, `${name} saw ${HW.an(w)} ${u(w)} ${n}.`, `The ${n} is very ${u(w)}.`],
                        [`The first ${n} was ${u(w)} than the second.`, `Which ${n} is ${u(w)}, this one or that one?`, `This ${n} is ${u(w)} than that one.`],
                        [`This is the ${u(w)} ${n} in the whole town.`, `That was the ${u(w)} ${n} I have ever seen.`, `Of all five, this ${n} is the ${u(w)}.`],
                    ];
                    return {
                        q: rng.pick(frames[deg]), topic: e[0],
                        ans: HW.mc(rng, DEG[deg], DEG, { keepOrder: true, inline: true }),
                        sol: deg === 0 ? `"${S(w)}" is the basic form; it describes one thing without comparing.` : deg === 1 ? `"${S(w)}" compares two things (${/^more /.test(w) ? '"more"' : '-er'} marks the comparative).` : `"${S(w)}" compares three or more (${/^most /.test(w) ? '"most"' : '-est'} marks the superlative).`,
                    };
                },
            },
            {
                id: 'choose-form', name: 'Choose the right form', level: 2,
                directions: 'Choose the form of the adjective that fits the sentence.',
                gen(rng) {
                    const e = rng.pick(COMP), deg = rng.int(0, 2), n = rng.pick(e[4]), name = rng.pick(NAMES);
                    const frames = [
                        [`This ${n} is very ${HW.blank}.`, `${name} saw ${HW.an(e[0])} ${HW.blank} ${n}.`],
                        [`The first ${n} is ${HW.blank} than the second.`, `This ${n} is ${HW.blank} than that one.`, `Which of the two ${plural(n)} is ${HW.blank}?`],
                        [`Of all the ${plural(n)}, this one is the ${HW.blank}.`, `This is the ${HW.blank} ${n} in the whole world.`, `${name} chose the ${HW.blank} ${n} of the three.`],
                    ];
                    return {
                        q: rng.pick(frames[deg]), topic: e[0],
                        ans: HW.mc(rng, e[deg], e.slice(0, 3), { keepOrder: true, inline: true }),
                        sol: deg === 0 ? `Nothing is compared, so the positive form "${e[0]}" fits.` : deg === 1 ? `Two things are compared, so use the comparative "${e[1]}".` : `Three or more are compared, so use the superlative "${e[2]}".`,
                    };
                },
            },
            {
                id: 'tf', name: 'True or false?', level: 2,
                directions: 'Read the sentence, then decide if the statement is true or false.',
                gen(rng) {
                    const x = goodSentence(rng);
                    const [a, n] = rng.pick(x.adjs);
                    const others = [...x.nouns.filter(z => !NAMES.includes(z)), ...x.verbs, ...x.advs];
                    const otherNouns = x.nouns.filter(z => z !== n && !NAMES.includes(z));
                    let t = rng.int(0, 3);
                    if (t === 2 && !otherNouns.length) t = 0;
                    let claim, truth, why;
                    if (t === 0) { claim = `"${a}" is an adjective.`; truth = true; why = `"${S(a)}" describes the noun "${n}".`; }
                    else if (t === 1) { const o = rng.pick(others); claim = `"${o}" is an adjective.`; truth = false; why = `"${S(o)}" is not a describing word; the adjectives are ${x.adjs.map(p => p[0]).join(', ')}.`; }
                    else if (t === 2) { const other = rng.pick(otherNouns); claim = `"${a}" describes "${other}".`; truth = false; why = `"${S(a)}" describes "${n}", not "${other}".`; }
                    else { const k = x.adjs.length; const c = rng.pick([k, k + 1, k - 1].filter(v => v >= 1)); claim = `The sentence has ${c} adjective${c === 1 ? '' : 's'}.`; truth = c === k; why = `The adjectives are ${x.adjs.map(p => p[0]).join(', ')} — ${k} in all.`; }
                    return { q: `<i>${x.s}</i><br>${claim}`, ans: HW.tf(truth), sol: why };
                },
            },
            {
                id: 'fix', name: 'Fix the comparison', level: 3,
                directions: 'The adjective is in the wrong form. Rewrite the sentence correctly.',
                gen(rng) {
                    const e = rng.pick(COMP), deg = rng.int(1, 2), n = rng.pick(e[4]), name = rng.pick(NAMES), right = e[deg], wrong = WRONG_FORM(e, deg);
                    const frames = deg === 1
                        ? [`The first ${n} was % than the second.`, `This ${n} is % than that one.`, `That ${n} is even % than this one.`, `Is the ${rng.pick(e[4].filter(z => z !== n))} % than the ${n}?`]
                        : [`That is the % ${n} I have ever seen.`, `This is the % ${n} in the whole town.`, `Of all the ${plural(n)}, this one is the %.`, `Which ${n} is the % of the three?`];
                    const f = rng.pick(frames);
                    return {
                        q: `<i>${f.replace('%', wrong)}</i>`, topic: e[0],
                        ans: HW.rewrite(f.replace('%', right)),
                        sol: `"${wrong}" is not a correct form. ${RULES[e[3]]}`,
                    };
                },
            },
            {
                id: 'write', name: 'Write your own sentence', level: 3,
                directions: 'Write one complete sentence that uses the adjective to describe the noun. Underline the adjective.',
                gen(rng) {
                    const gk = rng.pick(Object.keys(GROUPS)), g = G(gk), n = rng.pick(g.nouns), a = oneAdj(rng, g);
                    const e = COMP.find(c => c[0] === a);
                    const extra = e && rng.bool(0.5) ? ` Use the ${rng.pick(['comparative', 'superlative'])} form.` : '';
                    return {
                        q: `Adjective: <b>${a}</b> &nbsp; Noun: <b>${n}</b>${extra}`, topic: [a, n],
                        ans: HW.open(/comparative/.test(extra) && e ? `My ${n} is <u>${e[1]}</u> than yours.` : /superlative/.test(extra) && e ? `That is the <u>${e[2]}</u> ${n} of all.` : `The <u>${a}</u> ${n} ${rng.pick(['waited by the door', 'was a surprise', 'belongs to my cousin', 'made everyone smile'])}.`,
                            [`Uses "${a}" (or one of its forms) to describe "${n}"`, 'Starts with a capital letter and ends with an end mark', 'The adjective is underlined'], { lines: 2 }),
                    };
                },
            },
        ],
        assignment: [['find-adjectives', 7], ['adj-kind', 5], ['is-adjective', 4], ['describes', 5], ['form', 7], ['degree', 5], ['choose-form', 5], ['tf', 3], ['fix', 5], ['write', 4]],
    });
})();
