/* Grammar · Step 3 · Nouns: Common, Proper & Plural (grade 3). */
(function () {
    'use strict';
    const lowerFirst = s => s.charAt(0).toLowerCase() + s.slice(1);

    // ── Plural word lists, one per rule. Every word is checked to follow its rule. ──
    const W = {
        s: ['cow', 'book', 'apple', 'girl', 'tree', 'bird', 'desk', 'cup', 'hat', 'pencil', 'flower', 'game', 'shoe', 'river', 'house',
            'friend', 'window', 'garden', 'rabbit', 'star', 'bike', 'cloud', 'chair', 'ticket', 'tiger', 'lamp', 'crayon', 'sock', 'kite',
            'rock', 'door', 'cake', 'ship', 'snake', 'farmer', 'planet', 'robot', 'horse', 'bug', 'shell'],
        es: ['bus', 'box', 'fox', 'dish', 'brush', 'bench', 'lunch', 'beach', 'glass', 'class', 'dress', 'wish', 'peach', 'watch', 'match',
            'inch', 'church', 'tax', 'kiss', 'bush', 'sandwich', 'wrench', 'guess', 'branch', 'coach', 'patch', 'sketch', 'couch', 'torch', 'ax'],
        y: ['baby', 'city', 'party', 'puppy', 'story', 'berry', 'bunny', 'family', 'lady', 'penny', 'cherry', 'pony', 'fly', 'spy', 'country',
            'library', 'body', 'butterfly', 'diary', 'daisy', 'army', 'hobby', 'sky', 'candy', 'strawberry', 'battery', 'mystery', 'enemy'],
        vy: ['boy', 'key', 'toy', 'day', 'monkey', 'turkey', 'donkey', 'valley', 'chimney', 'tray', 'ray', 'jay', 'highway', 'holiday',
            'birthday', 'journey', 'alley', 'essay', 'cowboy', 'jersey'],
        f: ['leaf', 'knife', 'wolf', 'half', 'life', 'shelf', 'calf', 'loaf', 'wife', 'thief', 'elf'],
        fs: ['roof', 'chief', 'belief', 'chef', 'cliff', 'giraffe', 'reef', 'safe'],
        oes: ['potato', 'tomato', 'hero', 'echo'],
        os: ['piano', 'photo', 'radio', 'zoo', 'video', 'kangaroo', 'rodeo', 'studio', 'igloo', 'solo', 'cello', 'hippo', 'taco', 'patio', 'rhino', 'burrito'],
        irr: ['man', 'woman', 'child', 'tooth', 'foot', 'goose', 'mouse', 'ox', 'grandchild'],
        same: ['sheep', 'deer', 'moose', 'fish', 'trout', 'salmon', 'bison', 'aircraft', 'spacecraft'],
    };
    const IRR = { man: 'men', woman: 'women', child: 'children', person: 'people', tooth: 'teeth', foot: 'feet', goose: 'geese', mouse: 'mice', ox: 'oxen', grandchild: 'grandchildren' };
    // Words with two accepted plurals (used only where both are accepted).
    const BOTH = { scarf: ['scarves', 'scarfs'], hoof: ['hooves', 'hoofs'], volcano: ['volcanoes', 'volcanos'], mosquito: ['mosquitoes', 'mosquitos'], tornado: ['tornadoes', 'tornados'], cactus: ['cacti', 'cactuses'] };
    const catOf = w => Object.keys(W).find(k => W[k].includes(w));
    const plural = w => {
        const c = catOf(w);
        if (c === 's' || c === 'vy' || c === 'fs' || c === 'os') return w + 's';
        if (c === 'es' || c === 'oes') return w === 'quiz' ? 'quizzes' : w + 'es';
        if (c === 'y') return w.slice(0, -1) + 'ies';
        if (c === 'f') return w.endsWith('fe') ? w.slice(0, -2) + 'ves' : w.slice(0, -1) + 'ves';
        if (c === 'irr') return IRR[w];
        if (c === 'same') return w;
        if (BOTH[w]) return BOTH[w][0];
        throw new Error('no plural rule for ' + w);
    };
    const accepts = w => (BOTH[w] ? BOTH[w] : [plural(w)]);
    const RULES = ['add -s', 'add -es', 'change y to i and add -es', 'change f or fe to v and add -es', 'change the spelling inside the word', 'keep the same word'];
    const ruleOf = c => ({ s: 0, vy: 0, fs: 0, os: 0, es: 1, oes: 1, y: 2, f: 3, irr: 4, same: 5 })[c];
    const WHY = (w, c) => ({
        s: () => `Most nouns just add <b>-s</b>: ${w} → <b>${plural(w)}</b>.`,
        es: () => `<i>${w}</i> ends in ${w.match(/(ss|sh|ch|s|x|z)$/)[0]}. Add <b>-es</b> (it adds a syllable you can hear): <b>${plural(w)}</b>.`,
        y: () => `<i>${w}</i> ends in a <b>consonant + y</b> (${w.slice(-2)}). Change y to i and add -es: <b>${plural(w)}</b>.`,
        vy: () => `<i>${w}</i> ends in a <b>vowel + y</b> (${w.slice(-2)}). Just add -s: <b>${plural(w)}</b>.`,
        f: () => `<i>${w}</i> is one of the f/fe words that change to <b>v</b> + es: <b>${plural(w)}</b>.`,
        fs: () => `<i>${w}</i> is an exception — it keeps its f and just adds -s: <b>${plural(w)}</b>.`,
        oes: () => `<i>${w}</i> is one of the o-words that add <b>-es</b>: <b>${plural(w)}</b>.`,
        os: () => `<i>${w}</i> ends in o, but it is not one of the few o-words that add -es (heroes, potatoes, tomatoes, echoes), so it just adds <b>-s</b>: <b>${plural(w)}</b>.`,
        irr: () => `<i>${w}</i> is irregular: the word itself changes. ${w} → <b>${plural(w)}</b>.`,
        same: () => `<i>${w}</i> is the same for one or many: one ${w}, two <b>${w}</b>.`,
    })[c]();
    const HINT = (w, c) => ({
        s: `Look at the last letters of <i>${w}</i>. Is there anything special about them?`,
        es: `Say the plural aloud. Does it add a whole new syllable ("-iz")? Look at the last letters.`,
        y: `What letter comes just before the y in <i>${w}</i>: a vowel or a consonant?`,
        vy: `What letter comes just before the y in <i>${w}</i>: a vowel or a consonant?`,
        f: `Many words ending in f or fe change the f to a v. Say the plural aloud: do you hear a v?`,
        fs: `Say the plural aloud: do you hear an f or a v at the end?`,
        oes: `Only a few o-words add -es. Remember: "The heroes ate potatoes and tomatoes and heard echoes." Is this word in that sentence?`,
        os: `Only a few o-words add -es. Remember: "The heroes ate potatoes and tomatoes and heard echoes." Is this word in that sentence?`,
        irr: `This noun does not follow a rule. Think of how you say it: one ${w}, two …?`,
        same: `Some animal nouns do not change at all. One ${w}, three …?`,
    })[c];
    /** Plurals students really write by mistake. */
    function mistakes(w, c) {
        const p = plural(w);
        const out = [];
        if (c === 'es') out.push(w + 's', w + '’s');
        if (c === 's') out.push(w + 'es', w + '’s');
        if (c === 'y') out.push(w + 's', w + 'es', w.slice(0, -1) + 'ys');
        if (c === 'vy') out.push(w.slice(0, -1) + 'ies', w + 'es');
        if (c === 'f') out.push(w + 's', w.replace(/fe?$/, 'fes'), w.replace(/fe?$/, 'vs'));
        if (c === 'fs') out.push(w === 'roof' ? w + '\u2019s' : w.replace(/f+e?$/, 'ves'), w + 'es');
        if (c === 'oes') out.push(w + 's', w + '’s');
        if (c === 'os') out.push(w + 'es', w + '’s');
        if (c === 'irr') out.push(w + 's', p + 's');
        if (c === 'same') out.push(w + 's', w + '\u2019s');
        return [...new Set(out.filter(x => x !== p && x !== 'fishes'))];
    }
    const pickWord = (rng, cats) => { const c = rng.pick(cats); return [rng.pick(W[c]), c]; };
    const ALLCATS = ['s', 'es', 'y', 'vy', 'f', 'fs', 'oes', 'os', 'irr', 'same'];
    const RULECATS = ['s', 'es', 'es', 'y', 'y', 'vy', 'f', 'f', 'fs', 'oes', 'os', 'irr', 'irr', 'same'];

    // ── Noun sentences: [common noun], {Proper Noun}. Every noun is marked; unmarked words are not nouns. ──
    const NS = [
        '{Maya} fed her [goldfish] before [school].', 'The tiny [kitten] slept on a soft [pillow].', 'Our [class] visited the [museum] on {Friday}.',
        '{Dr. Lee} gave my [brother] a shiny [sticker].', 'The hungry [bear] caught a [fish] in the [river].', 'My [aunt] lives in {Chicago}.',
        'A noisy [truck] rumbled down {Oak Street}.', 'The [students] planted [tulips] near the [fence].', '{Grandpa} told us a funny [story] about his [dog].',
        'We swam in {Lake Michigan} last [summer].', 'The [baker] sold warm [muffins] and fresh [bread].', '{Carlos} kicked the [ball] over the [net].',
        'Three [ducks] paddled across the [pond].', 'The [astronaut] floated inside the [rocket].', '{Priya} read a [book] about [volcanoes].',
        'Our [team] won the [game] in {May}.', 'The [farmer] fed the [pigs] and the [goats].', '{Mount Rainier} is covered with [snow].',
        'A [bee] buzzed around the yellow [flowers].', 'The [librarian] found a [map] of {Texas}.', '{Leo} and his [sister] built a [snowman].',
        'The [wind] blew the [leaves] across the [yard].', 'My [cousin] plays the [violin] in the [orchestra].', '{Hana} visited {Japan} with her [grandmother].',
        'The [squirrel] hid an [acorn] under the [bush].', 'Our [teacher], {Ms. Rivera}, loves [science].', 'The [pilot] landed the [plane] safely.',
        '{Omar} painted a [picture] of a [horse].', 'The [children] laughed at the silly [clown].', 'We ate [pancakes] on {Sunday} [morning].',
        'A [spider] spun a [web] in the [corner].', 'The [doctor] checked my [throat].', '{Zoe} carried a heavy [backpack] up the [hill].',
        'The {Nile River} flows through {Egypt}.', 'My [dad] fixed the broken [chair].', 'The [chef] chopped [carrots] and [onions].',
        '{Kenji} won a [medal] at the [race].', 'A [dolphin] jumped over the [waves].', 'The [nurse] smiled at the nervous [boy].',
        '{Ava} mailed a [letter] to her [friend] in {Canada}.', 'The [puppy] chewed my new [slippers].', 'Our [family] drove to {Florida} in {July}.',
        'The [owl] hooted from the tall [tree].', '{Mr. Brown} washed his [car] in the [driveway].', 'A [rainbow] appeared after the [storm].',
        'The [scientist] looked through a [microscope].', '{Sofia} brought [cupcakes] for her [birthday].', 'The [monkeys] swung from the [vines].',
        'The [firefighters] rescued a [kitten].', '{Diego} lives near the {Golden Gate Bridge}.', 'The [frogs] croaked all [night].',
        '{Grace} wrote a [poem] about the [ocean].',
    ].map(s => ({
        raw: s,
        text: s.replace(/[[\]{}]/g, ''),
        nouns: [...s.matchAll(/\[([^\]]+)\]|\{([^}]+)\}/g)].map(m => ({ w: m[1] || m[2], proper: !!m[2] })),
    }));
    // Words never offered as wrong choices: tiny words, pronouns, and number words.
    const STOP = new Set(['the', 'and', 'but', 'its', 'she', 'they', 'are', 'was', 'were', 'all', 'three', 'two', 'him', 'them']);
    const nonNouns = x => {
        const marked = x.raw.replace(/\[[^\]]+\]|\{[^}]+\}/g, ' ').split(/\s+/).map(w => w.replace(/[.,]/g, '')).filter(Boolean);
        return [...new Set(marked.filter(w => !STOP.has(w.toLowerCase()) && w.length > 2))];
    };

    // Kinds of nouns.
    const KIND = {
        person: ['teacher', 'doctor', 'farmer', 'baby', 'sister', 'pilot', 'chef', 'nurse', 'firefighter', 'uncle', 'coach', 'artist', 'neighbor', 'student', 'grandmother', 'dentist', 'librarian', 'cousin', 'baker', 'scientist'],
        place: ['park', 'school', 'kitchen', 'library', 'beach', 'city', 'farm', 'museum', 'zoo', 'playground', 'forest', 'desert', 'bakery', 'hospital', 'island', 'classroom', 'garden', 'airport', 'backyard', 'country'],
        thing: ['pencil', 'apple', 'bicycle', 'chair', 'book', 'shoe', 'rock', 'lamp', 'drum', 'kite', 'sandwich', 'umbrella', 'blanket', 'spoon', 'clock', 'ball', 'backpack', 'cup', 'hammer', 'crayon'],
        idea: ['kindness', 'courage', 'friendship', 'honesty', 'happiness', 'freedom', 'joy', 'peace', 'patience', 'bravery', 'sadness', 'curiosity', 'fairness', 'loyalty'],
    };
    const KINDS = ['person', 'place', 'thing', 'idea'];

    // Proper nouns and the common noun that names their kind.
    const PROPER = {
        city: ['Chicago', 'Denver', 'Miami', 'Seattle', 'Boston', 'Houston', 'Phoenix', 'Atlanta'],
        state: ['Texas', 'Ohio', 'Florida', 'Alaska', 'Oregon', 'Maine'],
        country: ['Mexico', 'Canada', 'Japan', 'Brazil', 'Kenya', 'India', 'France'],
        river: ['Mississippi River', 'Nile River', 'Amazon River', 'Hudson River'],
        ocean: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean'],
        mountain: ['Mount Everest', 'Mount Rainier', 'Pikes Peak'],
        day: ['Monday', 'Wednesday', 'Saturday', 'Friday'],
        month: ['January', 'April', 'October', 'August'],
        holiday: ['Thanksgiving', 'Independence Day', 'New Year’s Day', 'Valentine’s Day'],
        planet: ['Mars', 'Jupiter', 'Saturn', 'Venus'],
        continent: ['Africa', 'Asia', 'Europe', 'South America'],
        lake: ['Lake Erie', 'Lake Tahoe', 'Lake Superior'],
        street: ['Main Street', 'Elm Street', 'Park Avenue'],
    };

    // Sentences that need a plural: {singular} is the slot. Each sentence makes it clear that more than one is meant.
    const PS = [
        'Three {wolf} howled at the moon.', 'Mom bought a bag of {potato} at the market.', 'Both {child} wore red hats.', 'Two {mouse} hid behind the stove.',
        'The farmer counted twelve {sheep} in the field.', 'We saw four {deer} near the road.', 'I lost two baby {tooth} this year.',
        'All the {city} on the map are marked with stars.', 'Grandma baked three {loaf} of bread.', 'Six {goose} waddled to the pond.',
        'Put all the {dish} in the sink.', 'Two {bus} waited at the corner.', 'Many {leaf} fell from the oak tree.', 'The chef sharpened all of her {knife}.',
        'Five {puppy} slept in a basket.', 'We packed two {lunch} for the trip.', 'The library has many {story} about dragons.', 'Three {boy} raced to the swings.',
        'The music room has two {piano}.', 'Two strong {ox} pulled the cart.', 'All the {woman} in the choir sang beautifully.',
        'Both of my {foot} are cold.', 'Firefighters are real-life {hero}.', 'We heard loud {echo} in the cave.', 'The hardware store makes copies of {key}.',
        'There are seven {day} in a week.', 'The two {monkey} swung from branch to branch.', 'Dad hung three {shelf} in my room.', 'Both {thief} ran away from the castle.',
        'Grandpa took ten {photo} of the sunset.', 'The zoo has two {kangaroo}.', 'We picked a basket of {cherry}.', 'I have three {brush} for painting.',
        'Two {fly} buzzed around the picnic.', 'Four {glass} of milk sat on the table.', 'Mom cut the sandwich into two {half}.', 'Snow covered the {roof} of all the houses.',
        'The two {chef} cooked side by side.', 'We climbed two rocky {cliff}.', 'Many {family} came to the picnic.', 'All the {fish} in our tank are orange.',
        'We need six {box} for the move.', 'All the {tomato} in the garden are ripe.', 'Two {toy} were under the bed.', 'Our town has three {library}.',
        'Two {calf} followed their mothers across the field.', 'Seven {moose} drank from the lake.', 'The two {elf} in the story made shoes.', 'Grandma gave me two {penny}.',
        'All the {bench} in the park were wet.', 'Four {turkey} strutted around the barn.', 'We watched two {video} about sharks.', 'I saw three {butterfly} in the garden.',
        'The store had ten {watch} in the window.', 'There were many {dress} at the costume shop.', 'Five {fox} live in the woods behind our school.',
        'The {giraffe} stretched their long necks.', 'We visited three {zoo} last summer.', 'Both {man} carried heavy boxes.',
    ].map(s => ({ s, w: s.match(/\{(\w+)\}/)[1] }));

    // Sentences for "capitalize the proper nouns": written correctly here; the generator lowercases them.
    const CAPS = [
        'Our dog, Biscuit, was born in April.', 'We celebrate Thanksgiving in November.', 'My cousin lives on Maple Avenue in Denver.',
        'Last summer we drove to Yellowstone National Park.', 'The Amazon River is in South America.', 'Aunt Rosa gave me a book on Tuesday.',
        'My best friend, Jamal, moved to Ohio.', 'Mrs. Chen teaches music at Lincoln Elementary School.', 'We visited the Statue of Liberty in New York.',
        'The Pacific Ocean is the largest ocean on Earth.', 'Uncle Max took us to Central Park on Saturday.', 'Grandma was born in Puerto Rico.',
        'Our neighbor, Mr. Okafor, has a cat named Whiskers.', 'The Rocky Mountains stretch across Colorado.', 'School starts on the first Monday in September.',
        'Coach Bell took the team to Riverside Park.', 'Our town has a parade on the Fourth of July.', 'Lucy and her dog, Max, walked along Elm Street.',
        'The Mississippi River flows into the Gulf of Mexico.', 'Dr. Gupta works at Mercy Hospital in Boston.', 'We saw the Grand Canyon on our trip to Arizona.',
        'My pen pal, Amara, lives in Kenya.', 'Valentine’s Day is in February.', 'The Great Lakes are between Canada and the United States.',
        'Ben and Lily went to Pine Lake on Sunday.', 'Our teacher, Ms. Park, grew up in Seattle.', 'The first day of spring is in March.',
        'In winter, we go sledding at Hilltop Park.', 'My grandpa fixes bikes on Friday afternoons.', 'Every October, our school has a book fair.',
        'The Hudson River runs past New York City.', 'Carlos and Mei planted a garden behind Oak Hill School.',
        'My aunt flew from Dallas to Chicago on Thursday.', 'We swam in Lake Michigan in July.', 'Grandpa Joe grew up on a farm in Iowa.',
        'The Brooklyn Bridge crosses the East River.', 'Our dog, Pepper, loves Riverside Park.', 'Ms. Lopez read us a story about Mexico.',
        'Halloween is on the last day of October.', 'My cousin Ana lives on Cedar Lane in Portland.',
    ];
    // Correct-the-sentence: {singular} = a plural to misspell.
    const DLR = [
        'Grandma planted {tomato} in her garden in May.', 'Two {wolf} howled near Pine Lake.', 'Leo lost two {tooth} on Monday.',
        'The {child} sang songs for Mr. Ford.', 'Dad bought six {peach} in Georgia.', 'Our class saw three {deer} in Texas.',
        'Maya fed the {sheep} on Saturday.', 'Carlos picked two {cherry} for Grandpa.', 'We saw {monkey} at the Bronx Zoo.',
        'Omar has three {box} of books for Ms. Lee.', 'Many {leaf} fell in October.', 'Priya drew two {butterfly} for Mom.',
        'The {woman} from Ohio ran in the race.', 'Six {goose} landed on Lake Erie.', 'Hana bought {potato} in Boston.',
        'Both {puppy} followed Zoe home.', 'Uncle Ray caught two {fish} in July.', 'Three {fox} ran across Elm Street.',
        'Kenji packed two {lunch} on Friday.', 'Grandpa cut the apple into {half} for Ben.', 'Two {mouse} lived under a porch in Maine.',
        'Mom sliced three {loaf} of bread for Thanksgiving.', 'Sofia saw four {kangaroo} in Australia.', 'Malik took {photo} of the Grand Canyon.',
        'The {man} from Chicago fixed our roof.', 'Two {bus} took our class to Dallas.', 'Ava found three {shelf} of comics at Mom\u2019s store.',
    ].map(s => ({ s, w: s.match(/\{(\w+)\}/)[1] }));
    const fillPS = (x, form) => x.s.replace(/\{\w+\}/, form);
    // Tricky pairs for the challenge: two words that look alike but follow different rules.
    const PAIRS = [['leaf', 'roof'], ['potato', 'piano'], ['wolf', 'chef'], ['baby', 'boy'], ['monkey', 'pony'], ['knife', 'giraffe'], ['tooth', 'booth'],
        ['mouse', 'house'], ['goose', 'moose'], ['hero', 'zoo'], ['tomato', 'photo'], ['city', 'key'], ['shelf', 'cliff'], ['calf', 'chief'],
        ['man', 'pan'], ['foot', 'boot'], ['fox', 'ox'], ['echo', 'video'], ['half', 'safe'], ['berry', 'turkey'], ['life', 'reef'], ['deer', 'deck'],
        ['loaf', 'belief'], ['story', 'day'], ['child', 'chair'], ['thief', 'chef'], ['tomato', 'taco'], ['fish', 'dish'], ['sheep', 'ship']];
    const EXTRA = { booth: 'booths', house: 'houses', pan: 'pans', boot: 'boots', deck: 'decks' };
    const pl2 = w => EXTRA[w] || plural(w);
    const why2 = w => (EXTRA[w] ? `<i>${w}</i> follows the regular rule: add -s → <b>${EXTRA[w]}</b>.` : WHY(w, catOf(w)));

    // ── Topic tags: the sheet builder never puts two items built on the same sentence (or word) on one sheet. ──
    const sentKey = s => String(s).replace(/<[^>]+>/g, ' ').replace(/^\s*\d+ mistakes:/, '').replace(/\([^)]*\)/g, ' ')
        .toLowerCase().replace(/[^a-z ]+/g, '').split(/\s+/).filter(Boolean).sort().join(' ');
    const byQ = it => 's-' + sentKey(it.q);
    const byAns = it => 's-' + sentKey(it.ans.canon);
    const pTopic = w => 'p-' + LA.loose(w);
    const boldWord = it => it.q.match(/<b>([^<]+)<\/b>/)[1];
    const TOPIC = {
        'is-noun': byQ, 'common-proper': byQ, 'capitalize-proper': byAns, 'find-all-nouns': byQ,
        's-or-es': it => pTopic(plural(boldWord(it))), 'write-plural': it => pTopic(it.ans.canon), 'choose-plural': it => pTopic(it.ans.canon),
        'plural-in-sentence': it => [pTopic(it.ans.canon), byQ(it)], 'fix-plural': it => pTopic(it.ans.canon),
        'tricky-pairs': it => it.ans.items.map(pTopic),
    };
    const withTopics = L => {
        for (const g of L.practice) {
            const f = TOPIC[g.id];
            if (!f) continue;
            const gen = g.gen;
            g.gen = rng => { const it = gen(rng); it.topic = f(it); return it; };
        }
        return L;
    };

    LA.register(withTopics({
        course: 'grammar',
        id: 3,
        goals: [
            'Find the <b>nouns</b> in a sentence: words that name a person, place, thing, or idea.',
            'Tell <b>common</b> nouns from <b>proper</b> nouns, and capitalize every proper noun.',
            'Spell <b>plural</b> nouns with -s, -es, -ies, and -ves.',
            'Learn the <b>irregular</b> plurals (children, mice, teeth) and nouns that never change (sheep, deer).',
        ],
        reminder: 'A noun names a person, place, thing, or idea. Proper nouns name a special one and start with a capital. Plurals: add -s; -es after s, x, z, ch, sh; consonant + y → ies; many f/fe → ves; some words change (child → children) or stay the same (sheep).',
        tutorial: [
            {
                h: 'What is a noun?',
                html: `<p>A <b>noun</b> is a naming word. It names a <b>person</b>, a <b>place</b>, a <b>thing</b>, or an <b>idea</b>.</p>
                    <table><tr><th>Person</th><th>Place</th><th>Thing</th><th>Idea</th></tr>
                    <tr><td>teacher, baby, pilot</td><td>park, kitchen, city</td><td>pencil, kite, dog</td><td>kindness, courage, joy</td></tr></table>
                    <p>Animals are nouns too: <i>owl, puppy, shark</i>. Ideas are things you cannot touch or see, like <i>friendship</i> or <i>freedom</i>.</p>
                    <div class="la-tip"><b>Noun tests:</b> Can you put <i>a</i>, <i>an</i>, or <i>the</i> in front of it? (<i>the pillow</i> ✓, <i>the soft</i> ✗)
                    Can you make it plural? (<i>pillows</i> ✓, <i>softs</i> ✗) If yes, it is probably a noun.</div>
                    <div class="la-rule">The tiny <span class="hl3">kitten</span> slept on a soft <span class="hl3">pillow</span> in the <span class="hl3">kitchen</span>.</div>
                    <p><i>Tiny</i> and <i>soft</i> describe; <i>slept</i> is an action. The nouns are <b>kitten, pillow, kitchen</b>.</p>`,
            },
            {
                h: 'Common and proper nouns',
                html: `<p>A <b>common noun</b> names <i>any</i> person, place, or thing. A <b>proper noun</b> names <i>one special</i> person, place, or
                    thing — and it always begins with a <b>capital letter</b>.</p>
                    <table><tr><th>Common noun</th><th>Proper noun</th></tr>
                    <tr><td>girl</td><td>Maya</td></tr><tr><td>teacher</td><td>Ms. Rivera</td></tr><tr><td>city</td><td>Chicago</td></tr>
                    <tr><td>river</td><td>Nile River</td></tr><tr><td>day</td><td>Friday</td></tr><tr><td>holiday</td><td>Thanksgiving</td></tr>
                    <tr><td>dog</td><td>Biscuit</td></tr><tr><td>street</td><td>Oak Street</td></tr></table>
                    <p>Capitalize: names of people and pets, titles with names (<i>Dr. Lee, Aunt Rosa</i>), days, months, holidays, streets, cities,
                    states, countries, rivers, lakes, mountains, and planets.</p>
                    <div class="la-warn"><b>Common mistakes:</b><br>❌ my <i>Teacher</i> → ✅ my teacher (common)<br>❌ in the <i>Summer</i> → ✅ in the summer
                    (seasons are <b>not</b> capitalized)<br>❌ lake erie → ✅ Lake Erie (every important word in a name gets a capital)</div>`,
            },
            {
                h: 'Plurals: add -s or -es',
                html: `<p>A <b>singular</b> noun names one. A <b>plural</b> noun names more than one. Most nouns just add <b>-s</b>.</p>
                    <div class="la-chips"><span>cow → cows</span><span>book → books</span><span>tree → trees</span><span>shoe → shoes</span></div>
                    <p>Nouns that end in <b>s, ss, x, z, ch, sh</b> add <b>-es</b>:</p>
                    <div class="la-chips"><span>bus → buses</span><span>glass → glasses</span><span>box → boxes</span><span>lunch → lunches</span><span>dish → dishes</span></div>
                    <div class="la-tip"><b>Listen!</b> When the plural has an extra syllable you can hear — box-<b>es</b>, lunch-<b>es</b>, dish-<b>es</b> — write <b>-es</b>.
                    Try saying "boxs": you can't! The -es gives your mouth room for the extra sound.</div>`,
            },
            {
                h: 'Nouns that end in y',
                html: `<p>Look at the letter <b>just before</b> the y.</p>
                    <div class="la-cols"><div><h4>Consonant + y → ies</h4><p>baby → bab<b>ies</b><br>city → cit<b>ies</b><br>puppy → pupp<b>ies</b><br>story → stor<b>ies</b></p></div>
                    <div><h4>Vowel + y → just add s</h4><p>boy → boy<b>s</b><br>key → key<b>s</b><br>monkey → monkey<b>s</b><br>day → day<b>s</b></p></div></div>
                    <div class="la-warn"><b>Common mistake:</b> <i>babys</i>, <i>citys</i>, <i>monkies</i>. Always check the letter before the y.</div>`,
            },
            {
                h: 'Nouns that end in f, fe, or o',
                html: `<p>Many nouns ending in <b>f</b> or <b>fe</b> change to <b>v</b> and add <b>-es</b>. You can <i>hear</i> the v:</p>
                    <div class="la-chips"><span>leaf → leaves</span><span>knife → knives</span><span>wolf → wolves</span><span>half → halves</span><span>shelf → shelves</span><span>life → lives</span><span>loaf → loaves</span><span>calf → calves</span><span>thief → thieves</span><span>elf → elves</span></div>
                    <p>But some keep the f — you hear an f in the plural: <i>roofs, chiefs, chefs, cliffs, giraffes, beliefs</i>.</p>
                    <p>Nouns ending in <b>o</b>: a few add <b>-es</b>; many just add <b>-s</b>.</p>
                    <table><tr><th>Add -es</th><th>Add -s</th></tr>
                    <tr><td>potatoes, tomatoes, heroes, echoes</td><td>pianos, photos, radios, videos, zoos, kangaroos</td></tr></table>
                    <div class="la-tip"><b>Memory sentence:</b> "The <b>heroes</b> ate <b>potatoes</b> and <b>tomatoes</b> and heard <b>echoes</b>." Most other o-words just add -s.</div>`,
            },
            {
                h: 'Irregular plurals and nouns that never change',
                html: `<p>Some plurals don't follow any rule. The word itself changes. You have to learn these by heart:</p>
                    <table><tr><th>One</th><th>Many</th><th>One</th><th>Many</th></tr>
                    <tr><td>man</td><td>men</td><td>tooth</td><td>teeth</td></tr><tr><td>woman</td><td>women</td><td>foot</td><td>feet</td></tr>
                    <tr><td>child</td><td>children</td><td>goose</td><td>geese</td></tr><tr><td>person</td><td>people</td><td>mouse</td><td>mice</td></tr>
                    <tr><td>ox</td><td>oxen</td><td>grandchild</td><td>grandchildren</td></tr></table>
                    <p>Some nouns are the <b>same</b> for one or many: one <i>sheep</i>, ten <i>sheep</i>. Also <i>deer, moose, fish, trout, salmon, bison, aircraft</i>.</p>
                    <div class="la-warn">❌ <i>childrens, mouses, sheeps, deers, foots, teeths</i> — these are never right.</div>
                    <div class="la-warn"><b>No apostrophes in plurals!</b> ❌ <i>Apple's for sale</i> → ✅ <i>Apples for sale</i>. An apostrophe shows ownership
                    (Step 4), not "more than one."</div>`,
            },
            {
                h: 'Putting it together: the plural path',
                html: `<p>When you need a plural, ask these questions in order:</p>
                    <ol><li>Is it an <b>irregular</b> or <b>same</b> word (child, mouse, sheep)? → Use the special form.</li>
                    <li>Does it end in <b>s, ss, x, z, ch, sh</b>? → Add <b>-es</b>.</li>
                    <li>Does it end in a <b>consonant + y</b>? → Change y to i, add <b>-es</b>.</li>
                    <li>Does it end in <b>f</b> or <b>fe</b>? → Say it: hear a v? → <b>-ves</b>. Hear an f? → <b>-s</b>.</li>
                    <li>Does it end in <b>o</b>? → potatoes, tomatoes, heroes, echoes; most others add <b>-s</b>.</li>
                    <li>None of these? → Just add <b>-s</b>.</li></ol>
                    <div class="la-model">Last Saturday, Grandma and I visited Pine Lake. We saw three geese, two deer, and many butterflies. The children
                    near us were feeding the ducks loaves of bread.</div>`,
            },
        ],
        summary: [
            { topic: 'Nouns', points: ['Name a person, place, thing, or idea', 'Test: a/the in front? Can it be plural?'] },
            { topic: 'Proper nouns', points: ['Name one special one: Maya, Chicago, Friday', 'Always capitalized', 'Seasons are not: summer'] },
            { topic: 'Regular plurals', points: ['Most: -s', 's, x, z, ch, sh: -es', 'consonant + y: -ies; vowel + y: -s'] },
            { topic: 'Special plurals', points: ['leaf → leaves, but roof → roofs', 'potatoes, but pianos', 'children, mice, teeth; sheep, deer'] },
        ],
        examples: [
            {
                title: 'Find the nouns', q: 'Find the nouns: <i>The baker sold warm muffins and fresh bread.</i>',
                steps: ['Test each word: can you put <i>the</i> in front?', '<i>the baker</i> ✓, <i>the muffins</i> ✓, <i>the bread</i> ✓.', '<i>sold</i> is an action, and <i>warm</i> and <i>fresh</i> describe.'],
                answer: 'Nouns: <b>baker, muffins, bread</b>',
            },
            {
                title: 'Common or proper?', q: 'Which nouns are proper? <i>Our teacher, Ms. Rivera, visited Chicago in July.</i>',
                steps: ['<i>teacher</i> could be any teacher → common.', '<i>Ms. Rivera</i>, <i>Chicago</i>, and <i>July</i> each name one special person, place, or month.', 'They all start with capital letters.'],
                answer: 'Proper: <b>Ms. Rivera, Chicago, July</b>. Common: teacher.',
            },
            {
                title: '-s or -es?', q: 'Write the plural of <b>lunch</b> and <b>lamp</b>.',
                steps: ['<i>lunch</i> ends in ch. Say it: lunch-<b>es</b> — an extra syllable → add -es.', '<i>lamp</i> ends in p. Nothing special → add -s.'],
                answer: '<b>lunches, lamps</b>',
            },
            {
                title: 'Words ending in y', q: 'Write the plural of <b>puppy</b> and <b>monkey</b>.',
                steps: ['<i>puppy</i>: the letter before y is p, a consonant → change y to i, add -es → <i>puppies</i>.', '<i>monkey</i>: the letter before y is e, a vowel → just add -s → <i>monkeys</i>.'],
                answer: '<b>puppies, monkeys</b>',
            },
            {
                title: 'f or v?', q: 'Write the plural of <b>wolf</b> and <b>roof</b>.',
                steps: ['Say them: "wolves" — you hear a v → change f to v, add -es.', '"roofs" — you hear an f → just add -s.'],
                answer: '<b>wolves, roofs</b>',
            },
            {
                title: 'Correct the sentence', q: 'Fix all 5 mistakes: <i>two wolfs howled near pine lake</i>',
                steps: ['First word: <b>Two</b>.', '<i>wolfs</i> → <b>wolves</b> (you hear a v, so f changes to v + es).', '<i>Pine Lake</i> is the name of one special lake → <b>Pine</b> and <b>Lake</b> both need capitals.', 'It is a statement → add a period. Count: Two, wolves, Pine, Lake, period = 5 fixes.'],
                answer: '<b>Two wolves howled near Pine Lake.</b>',
            },
        ],
        practice: [
            {
                id: 'is-noun', name: 'Find the noun', level: 1,
                directions: 'Circle the word that is a noun.',
                gen(rng) {
                    const x = rng.pick(NS.filter(y => nonNouns(y).length >= 2));
                    const n = rng.pick(x.nouns.filter(y => !y.w.includes(' ')));
                    const wrong = rng.sample(nonNouns(x), 3);
                    return {
                        q: `<i>${x.text}</i>`, ans: LA.mc(rng, n.w, wrong, { inline: true }),
                        hint: 'Can you put "the" in front of it? Does it name a person, place, thing, or idea?',
                        sol: `<b>${n.w}</b> is a naming word${n.proper ? ' — the name of one special person, place, or thing.' : `: you can say "the ${n.w}."`} ${wrong.map(w => `<i>${w}</i>`).join(', ')} ${wrong.length > 1 ? 'are' : 'is'} not ${wrong.length > 1 ? 'nouns' : 'a noun'}.`,
                    };
                },
            },
            {
                id: 'person-place-thing', name: 'Person, place, thing, or idea?', level: 1,
                directions: 'Does each noun name a person, a place, a thing, or an idea? Circle one.',
                gen(rng) {
                    const k = rng.pick(['person', 'place', 'thing', 'thing', 'idea', 'person', 'place']);
                    const w = rng.pick(KIND[k]);
                    return {
                        q: `<b>${w}</b>`, ans: LA.mc(null, k, KINDS, { keepOrder: true, inline: true }),
                        hint: 'Is it someone, somewhere, something you can touch, or a feeling or idea you cannot touch?',
                        sol: { person: `A ${w} is someone — a <b>person</b>.`, place: `A ${w} is somewhere you can go — a <b>place</b>.`, thing: `A ${w} is something you can see and touch — a <b>thing</b>.`, idea: `You cannot see or touch ${w}; it is a feeling or quality — an <b>idea</b>.` }[k],
                    };
                },
            },
            {
                id: 'common-proper', name: 'Common or proper?', level: 1,
                directions: 'Is the underlined noun common or proper? Circle one.',
                gen(rng) {
                    const x = rng.pick(NS);
                    const want = x.nouns.every(y => y.proper) || (rng.bool(0.5) && x.nouns.some(y => y.proper));
                    const n = rng.pick(x.nouns.filter(y => y.proper === want));
                    let done = false;
                    const q = x.raw.replace(/\[([^\]]+)\]|\{([^}]+)\}/g, (m, a, p) => {
                        const w = a || p;
                        if (!done && w === n.w) { done = true; return `<u>${w}</u>`; }
                        return w;
                    });
                    return {
                        q: `<i>${q}</i>`, ans: LA.choice2(n.proper ? 'proper' : 'common', ['common', 'proper']),
                        hint: 'Does it name ANY person, place, or thing, or ONE special one with its own name?',
                        sol: n.proper ? `<b>${n.w}</b> is the name of one special ${/Street|Bridge|River|Lake|Mount|Japan|Egypt|Canada|Florida|Texas|Chicago/.test(n.w) ? 'place' : /^(Friday|Sunday|May|July)$/.test(n.w) ? 'day or month' : 'person'}, so it is <b>proper</b> and starts with a capital.` : `<b>${n.w}</b> could be any ${n.w}, so it is <b>common</b>.`,
                    };
                },
            },
            {
                id: 's-or-es', name: '-s or -es?', level: 1,
                directions: 'Do you add -s or -es to make each noun plural? Circle one.',
                gen(rng) {
                    const [w, c] = pickWord(rng, ['s', 'es', 'vy', 'oes', 'os']);
                    const r = ['es', 'oes'].includes(c) ? 'add -es' : 'add -s';
                    return { q: `<b>${w}</b>`, ans: LA.choice2(r, ['add -s', 'add -es']), hint: HINT(w, c), sol: WHY(w, c) };
                },
            },
            {
                id: 'write-plural', name: 'Write the plural', level: 2,
                directions: 'Write the plural of each noun.',
                gen(rng) {
                    const [w, c] = pickWord(rng, RULECATS);
                    return { q: `one <b>${w}</b> → two ${LA.blank}`, ans: LA.text(plural(w), accepts(w)), hint: HINT(w, c), sol: WHY(w, c) };
                },
            },
            {
                id: 'choose-plural', name: 'Choose the correct plural', level: 2,
                directions: 'Circle the correct plural.',
                gen(rng) {
                    const [w, c] = pickWord(rng, ['es', 'y', 'vy', 'f', 'fs', 'oes', 'os', 'irr', 'same']);
                    const wrong = rng.sample(mistakes(w, c), 2);
                    return { q: `The plural of <b>${w}</b> is…`, ans: LA.mc(rng, plural(w), wrong, { inline: true }), hint: HINT(w, c), sol: WHY(w, c) };
                },
            },
            {
                id: 'plural-in-sentence', name: 'Plurals in sentences', level: 2,
                directions: 'Write the plural of the noun in ( ) to complete each sentence.',
                gen(rng) {
                    const x = rng.pick(PS);
                    const c = catOf(x.w);
                    return { q: fillPS(x, `${LA.blank} (${x.w})`), ans: LA.text(plural(x.w), accepts(x.w)), hint: HINT(x.w, c), sol: WHY(x.w, c) };
                },
            },
            {
                id: 'match-common', name: 'Proper noun, common noun', level: 2,
                directions: 'Each proper noun names one special thing. Circle the common noun that tells what kind of thing it is.',
                gen(rng) {
                    const k = rng.pick(Object.keys(PROPER));
                    const p = rng.pick(PROPER[k]);
                    const clash = { state: 'country', country: 'state', holiday: 'day', day: 'holiday' };
                    const wrong = rng.sample(Object.keys(PROPER).filter(x => x !== k && clash[k] !== x), 3);
                    return {
                        q: `<b>${p}</b> is the name of one special…`, ans: LA.mc(rng, k, wrong, { inline: true }),
                        hint: 'Ask: what kind of thing is it? A place you can visit on a map, a time on the calendar, or something in space?',
                        sol: `<b>${p}</b> is the name of one special ${k}. The common noun is <b>${k}</b>; the proper noun is ${p}.`,
                    };
                },
            },
            {
                id: 'capitalize-proper', name: 'Capitalize the proper nouns', level: 2,
                directions: 'Rewrite each sentence. Give every proper noun a capital letter.',
                gen(rng) {
                    // Only sentences with a proper noun after the first word (otherwise there is nothing to fix).
                    const s = rng.pick(CAPS.concat(NS.map(x => x.text)).filter(t => t.split(' ').some((w, i) => i > 0 && /^[A-Z]/.test(w))));
                    const words = s.split(' ');
                    const fix = [];
                    const low = words.map((w, i) => {
                        if (i > 0 && /^[A-Z]/.test(w)) { fix.push(w.replace(i === words.length - 1 ? /[.,]$/ : /,$/, '')); return lowerFirst(w); }
                        return w;
                    }).join(' ');
                    return {
                        q: `<i>${low}</i> <span class="la-small">(${fix.length} ${fix.length === 1 ? 'word needs' : 'words need'} a capital)</span>`,
                        ans: LA.rewrite(s),
                        hint: 'Look for names of people, pets, places, days, months, and holidays. Every important word in a name gets a capital.',
                        sol: `Capitalize: ${fix.map(w => `<b>${w}</b>`).join(', ')}.${/spring|summer|winter|fall|autumn/.test(s) ? ' Seasons stay lowercase.' : ''}`,
                    };
                },
            },
            {
                id: 'find-all-nouns', name: 'Write all the nouns', level: 3,
                directions: 'Write all the nouns in each sentence, separated by commas. The number tells how many to find.',
                gen(rng) {
                    const x = rng.pick(NS);
                    return {
                        q: `<i>${x.text}</i> <span class="la-small">(${x.nouns.length} nouns)</span>`,
                        ans: LA.set(x.nouns.map(n => n.w)),
                        hint: 'Check every word: can you put "the" in front of it? Names of people and places count too. A name with two words counts as one noun.',
                        sol: `Nouns: ${x.nouns.map(n => `<b>${n.w}</b>${n.proper ? ' (proper)' : ''}`).join(', ')}.`,
                    };
                },
            },
            {
                id: 'fix-plural', name: 'Fix the plural', level: 3,
                directions: 'One plural noun in each sentence is misspelled. Write it correctly.',
                gen(rng) {
                    const x = rng.pick(PS);
                    const c = catOf(x.w);
                    const bad = rng.pick(mistakes(x.w, c));
                    return {
                        q: `<i>${fillPS(x, bad)}</i>`, ans: LA.text(plural(x.w), accepts(x.w)),
                        hint: 'Find the noun that names more than one. Run the plural path: special word? -es ending? y? f? o?',
                        sol: `<i>${bad}</i> should be <b>${plural(x.w)}</b>. ${WHY(x.w, c)}`,
                    };
                },
            },
            {
                id: 'tricky-pairs', name: 'Look-alike words', level: 3,
                directions: 'These words look alike but follow different rules. Write both plurals, separated by a comma.',
                gen(rng) {
                    const [a, b2] = rng.pick(PAIRS);
                    const [x, y] = rng.bool() ? [a, b2] : [b2, a];
                    return {
                        q: `<b>${x}</b> and <b>${y}</b>`, ans: LA.seq([pl2(x), pl2(y)]),
                        hint: 'Do not trust the look-alike! Check each word on its own.',
                        sol: `${why2(x)} ${why2(y)}`,
                    };
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Each sentence has the number of mistakes shown (capital letters, plurals, and end marks). Rewrite it correctly.',
                gen(rng) {
                    const x = rng.pick(DLR);
                    const c = catOf(x.w);
                    const right = fillPS(x, plural(x.w));
                    const bad = rng.pick(mistakes(x.w, c).filter(m => !m.includes('’')));
                    const fixes = [];
                    const words = fillPS(x, bad).split(' ').map((w, i) => {
                        if (i === 0 || /^[A-Z]/.test(w)) { fixes.push(`<b>${w.replace(/[.,]$/, '')}</b> (${i === 0 ? 'first word' : 'proper noun'})`); return lowerFirst(w); }
                        return w;
                    });
                    fixes.push(`<i>${bad}</i> → <b>${plural(x.w)}</b>`);
                    let shown = words.join(' ');
                    if (rng.bool(0.7)) { shown = shown.replace(/\.$/, ''); fixes.push('a period at the end'); }
                    return {
                        q: `<b>${fixes.length} mistakes:</b> <i>${shown}</i>`, ans: LA.rewrite(right),
                        hint: 'Check the first word, every proper noun, every plural, and the end mark.',
                        sol: `Fixes: ${fixes.join('; ')}.`,
                    };
                },
            },
        ],
        assignment: [
            ['is-noun', 5], ['person-place-thing', 4], ['common-proper', 4], ['s-or-es', 3],
            ['write-plural', 6], ['choose-plural', 4], ['plural-in-sentence', 4], ['match-common', 3], ['capitalize-proper', 4],
            ['find-all-nouns', 3], ['fix-plural', 3], ['tricky-pairs', 3], ['correct-sentence', 3],
        ],
    }));
})();
