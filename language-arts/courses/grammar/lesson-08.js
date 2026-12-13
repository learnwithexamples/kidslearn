/* Grammar · Step 8 · Adjectives, Articles & Comparing (grades 3–5). */
(function () {
    'use strict';
    const cap = LA.cap;
    const blankIn = s => s.replace('___', LA.blank);

    // ── Sentences with every adjective tagged [word:kind] (w = what kind, n = how many, o = which one).
    // Articles (a, an, the) are not tagged; no possessive words (my, our) or noun-adjectives appear.
    const TAGGED = [
        '[Three:n] [noisy:w] crows sat on [that:o] fence.', 'The [tiny:w] kitten drank [warm:w] milk.',
        '[Several:n] [brave:w] firefighters climbed the [tall:w] ladder.', '[This:o] soup is [delicious:w].',
        'We saw [two:n] [gray:w] whales near the shore.', 'The [old:w] barn has a [red:w] door.',
        '[Those:o] sneakers look [new:w].', '[Many:n] [hungry:w] ducks swam toward us.',
        'The sky was [dark:w] and [stormy:w].', '[Five:n] [shiny:w] coins fell out of the [torn:w] pocket.',
        '[These:o] [ripe:w] peaches are [juicy:w].', 'A [curious:w] raccoon peeked into [that:o] tent.',
        'The [enormous:w] elephant sprayed [cold:w] water.', 'Grandma knitted a [soft:w], [fuzzy:w] scarf.',
        'The [first:o] runner wore [blue:w] shoes.', '[Ten:n] [little:w] ants carried a [huge:w] crumb.',
        'The [Mexican:w] restaurant serves [spicy:w] tacos.', 'The puppy seems [sleepy:w].',
        '[That:o] [wooden:w] boat is [leaky:w].', 'We hiked up a [steep:w], [rocky:w] trail.',
        '[Twelve:n] [brown:w] eggs were in the carton.', 'The [last:o] cookie tasted [sweet:w].',
        'A [gentle:w] breeze rustled the [dry:w] leaves.', '[Few:n] people came to the [early:w] show.',
        '[This:o] backpack is [heavy:w].', 'The [clever:w] fox tricked the [silly:w] crow.',
        'We ate [Italian:w] pizza with [melted:w] cheese.', 'The [second:o] question was [tricky:w].',
        '[Both:n] teams played a [great:w] game.', 'The [bright:w] moon lit up the [quiet:w] street.',
        '[Four:n] [playful:w] otters slid down the [muddy:w] bank.', 'The water felt [chilly:w].',
        '[Those:o] [purple:w] grapes are [sour:w].', 'The class planted [six:n] [small:w] trees.',
        'A [loud:w] noise woke the [grumpy:w] bear.', '[Twenty:n] students rode the [yellow:w] bus.',
        'The [Canadian:w] flag is [red:w] and [white:w].', '[That:o] movie was [funny:w] and [exciting:w].',
        '[Some:n] [hungry:w] squirrels raided the garden.', 'The [third:o] house on the left has a [green:w] roof.',
        '[Seven:n] [colorful:w] kites flew over the [sandy:w] beach.', '[That:o] [sneaky:w] cat jumped onto the [high:w] shelf.',
        'The [fourth:o] chapter is [long:w] but [exciting:w].', '[Eight:n] [sleepy:w] campers sat around the [warm:w] fire.',
        '[These:o] [fresh:w] strawberries taste [sweet:w].', 'The [Japanese:w] garden has a [tiny:w] bridge.',
        '[Several:n] [fluffy:w] clouds drifted across the [blue:w] sky.', '[This:o] puzzle seems [impossible:w].',
        'We found [three:n] [smooth:w] stones in the [shallow:w] creek.', 'The [busy:w] bees buzzed around the [pink:w] flowers.',
        'A [cold:w] wind blew through the [empty:w] park.', '[Both:n] puppies look [tired:w] and [muddy:w].',
        '[Many:n] [excited:w] fans cheered for the [winning:w] team.', 'The [French:w] baker sold [fresh:w] bread.',
        '[Nine:n] [spotted:w] ladybugs crawled up the [thin:w] stem.', 'The [fifth:o] song on the album is [slow:w] and [peaceful:w].',
    ];
    const parseTagged = s => { const words = []; const plain = s.replace(/\[([\w]+):(\w)\]/g, (_, w, k) => { words.push({ w, k }); return w; }); return { plain, words }; };
    const showTagged = (s, u) => { let i = 0; return s.replace(/\[([\w]+):(\w)\]/g, (_, w) => (i++ === u ? `<u>${w}</u>` : w)); };
    const TELLS = { w: 'what kind', n: 'how many', o: 'which one' };

    // ── a or an: [words after the blank, article, note for tricky ones] ──
    const AAN = [
        ['apple', 'an'], ['egg', 'an'], ['owl', 'an'], ['igloo', 'an'], ['umbrella', 'an'], ['orange', 'an'], ['elephant', 'an'],
        ['astronaut', 'an'], ['eagle', 'an'], ['insect', 'an'], ['octopus', 'an'], ['ostrich', 'an'], ['idea', 'an'], ['iceberg', 'an'],
        ['easy question', 'an'], ['empty box', 'an'], ['old map', 'an'], ['angry bee', 'an'], ['enormous wave', 'an'], ['unusual shell', 'an'],
        ['inch', 'an'], ['envelope', 'an'], ['oven', 'an'], ['island', 'an'], ['alligator', 'an'], ['acorn', 'an'], ['artist', 'an'],
        ['ant', 'an'], ['emu', 'an'], ['iguana', 'an'], ['uncle', 'an'], ['ugly sweater', 'an'], ['amazing trick', 'an'],
        ['hour', 'an', 'The h in <i>hour</i> is silent, so the first sound is the vowel sound "ow."'],
        ['honest answer', 'an', 'The h in <i>honest</i> is silent, so the first sound is a vowel sound.'],
        ['hourglass', 'an', 'The h in <i>hourglass</i> is silent, so the first sound is "ow."'],
        ['X-ray', 'an', '<i>X</i> is said "ex," which starts with a vowel sound.'],
        ['banana', 'a'], ['horse', 'a'], ['house', 'a'], ['hat', 'a'], ['huge dog', 'a'], ['hero', 'a'], ['history book', 'a'],
        ['giraffe', 'a'], ['yellow kite', 'a'], ['kite', 'a'], ['ladder', 'a'], ['magnet', 'a'], ['nest', 'a'], ['pumpkin', 'a'],
        ['robot', 'a'], ['sandwich', 'a'], ['tiger', 'a'], ['volcano', 'a'], ['window', 'a'], ['zebra', 'a'], ['cucumber', 'a'],
        ['big apple', 'a', 'The word right after the blank is <i>big</i>, which starts with a consonant sound. (It doesn\'t matter that <i>apple</i> starts with a vowel.)'],
        ['red umbrella', 'a', 'The word right after the blank is <i>red</i> — a consonant sound.'],
        ['tall igloo', 'a', 'The word right after the blank is <i>tall</i> — a consonant sound.'],
        ['unicorn', 'a', '<i>Unicorn</i> starts with a "yoo" sound, which is a consonant (y) sound.'],
        ['uniform', 'a', '<i>Uniform</i> starts with a "yoo" sound — a consonant (y) sound.'],
        ['ukulele', 'a', '<i>Ukulele</i> starts with a "yoo" sound — a consonant (y) sound.'],
        ['useful tool', 'a', '<i>Useful</i> starts with a "yoo" sound — a consonant (y) sound.'],
        ['used bike', 'a', '<i>Used</i> starts with a "yoo" sound — a consonant (y) sound.'],
        ['one-way street', 'a', '<i>One</i> starts with a "w" sound, which is a consonant sound.'],
        ['one-dollar bill', 'a', '<i>One</i> starts with a "w" sound, which is a consonant sound.'],
        ['European city', 'a', '<i>European</i> starts with a "yoo" sound — a consonant (y) sound.'],
        ['U-turn', 'a', '<i>U</i> is said "yoo" — a consonant (y) sound.'],
        ['young owl', 'a', 'The word right after the blank is <i>young</i>, which starts with a y sound.'],
        ['happy ending', 'a', 'The h in <i>happy</i> is spoken, so it is a consonant sound.'],
    ];

    // ── Comparing: [base, comparative, superlative, rule] ──
    const ADJ = {
        tall: ['taller', 'tallest', 'er'], fast: ['faster', 'fastest', 'er'], cold: ['colder', 'coldest', 'er'], loud: ['louder', 'loudest', 'er'],
        long: ['longer', 'longest', 'er'], young: ['younger', 'youngest', 'er'], old: ['older', 'oldest', 'er'], bright: ['brighter', 'brightest', 'er'],
        strong: ['stronger', 'strongest', 'er'], deep: ['deeper', 'deepest', 'er'], small: ['smaller', 'smallest', 'er'], kind: ['kinder', 'kindest', 'er'],
        soft: ['softer', 'softest', 'er'], sweet: ['sweeter', 'sweetest', 'er'], high: ['higher', 'highest', 'er'], short: ['shorter', 'shortest', 'er'],
        nice: ['nicer', 'nicest', 'e'], large: ['larger', 'largest', 'e'], brave: ['braver', 'bravest', 'e'], wide: ['wider', 'widest', 'e'],
        safe: ['safer', 'safest', 'e'], cute: ['cuter', 'cutest', 'e'], wise: ['wiser', 'wisest', 'e'], strange: ['stranger', 'strangest', 'e'],
        big: ['bigger', 'biggest', 'dbl'], hot: ['hotter', 'hottest', 'dbl'], sad: ['sadder', 'saddest', 'dbl'], thin: ['thinner', 'thinnest', 'dbl'],
        wet: ['wetter', 'wettest', 'dbl'], flat: ['flatter', 'flattest', 'dbl'], red: ['redder', 'reddest', 'dbl'],
        happy: ['happier', 'happiest', 'y'], funny: ['funnier', 'funniest', 'y'], busy: ['busier', 'busiest', 'y'], easy: ['easier', 'easiest', 'y'],
        heavy: ['heavier', 'heaviest', 'y'], tiny: ['tinier', 'tiniest', 'y'], early: ['earlier', 'earliest', 'y'], noisy: ['noisier', 'noisiest', 'y'],
        sunny: ['sunnier', 'sunniest', 'y'], muddy: ['muddier', 'muddiest', 'y'], silly: ['sillier', 'silliest', 'y'], dry: ['drier', 'driest', 'y'],
        hungry: ['hungrier', 'hungriest', 'y'], messy: ['messier', 'messiest', 'y'], juicy: ['juicier', 'juiciest', 'y'], scary: ['scarier', 'scariest', 'y'],
        beautiful: ['more beautiful', 'most beautiful', 'more'], careful: ['more careful', 'most careful', 'more'], colorful: ['more colorful', 'most colorful', 'more'],
        dangerous: ['more dangerous', 'most dangerous', 'more'], delicious: ['more delicious', 'most delicious', 'more'], exciting: ['more exciting', 'most exciting', 'more'],
        important: ['more important', 'most important', 'more'], interesting: ['more interesting', 'most interesting', 'more'], comfortable: ['more comfortable', 'most comfortable', 'more'],
        famous: ['more famous', 'most famous', 'more'], difficult: ['more difficult', 'most difficult', 'more'], helpful: ['more helpful', 'most helpful', 'more'],
        curious: ['more curious', 'most curious', 'more'], wonderful: ['more wonderful', 'most wonderful', 'more'], popular: ['more popular', 'most popular', 'more'],
        peaceful: ['more peaceful', 'most peaceful', 'more'], nervous: ['more nervous', 'most nervous', 'more'],
        good: ['better', 'best', 'irr'], bad: ['worse', 'worst', 'irr'], many: ['more', 'most', 'irr'], much: ['more', 'most', 'irr'],
        little: ['less', 'least', 'irr'], far: ['farther', 'farthest', 'irr'],
    };
    const RULE_WHY = {
        er: a => `<i>${a}</i> is a short word: just add -er / -est.`,
        e: a => `<i>${a}</i> ends in e: just add -r / -st.`,
        dbl: a => `<i>${a}</i> has one short vowel and ends in one consonant: double the last letter, then add -er / -est.`,
        y: a => `<i>${a}</i> ends in a consonant + y: change y to i, then add -er / -est.`,
        more: a => `<i>${a}</i> is a long word (three or more syllables, or two syllables not ending in y): use <i>more</i> / <i>most</i>.`,
        irr: a => `<i>${a}</i> is irregular: ${a} → ${ADJ[a][0]} → ${ADJ[a][1]}.`,
    };
    const NONSTD_C = { good: ['gooder', 'more better'], bad: ['badder', 'more worse'], many: ['manier', 'more many'], much: ['mucher', 'more much'], little: ['littler', 'more less'], far: ['farer', 'more farther'] };
    const NONSTD_S = { good: ['goodest', 'most best'], bad: ['baddest', 'most worst'], many: ['maniest', 'most many'], much: ['muchest', 'most much'], little: ['littlest', 'most least'], far: ['farest', 'most farthest'] };
    const wrongComp = a => {
        const [c, s, r] = ADJ[a];
        if (r === 'irr') return [s, NONSTD_C[a][0], NONSTD_C[a][1]];
        if (r === 'more') return [s, `${a}er`.replace(/eer$/, 'er').replace(/yer$/, 'ier')];
        const out = [s, `more ${c}`];
        if (r === 'dbl') out.push(a + 'er');
        if (r === 'y') out.push(a + 'er');
        return out;
    };
    const wrongSup = a => {
        const [c, s, r] = ADJ[a];
        if (r === 'irr') return [c, NONSTD_S[a][0], NONSTD_S[a][1]];
        if (r === 'more') return [c, `${a}est`.replace(/eest$/, 'est').replace(/yest$/, 'iest')];
        const out = [c, `most ${s}`];
        if (r === 'dbl') out.push(a + 'est');
        if (r === 'y') out.push(a + 'est');
        return out;
    };

    // Comparison sentences: [adjective, sentence comparing two (comparative), sentence about three or more (superlative)].
    const CMP = [
        ['tall', 'A giraffe is ___ than a zebra.', 'The giraffe is the ___ animal at the zoo.'],
        ['fast', 'A cheetah is ___ than a horse.', 'The cheetah is the ___ land animal in the world.'],
        ['cold', 'January is ___ than October in Minnesota.', 'January is the ___ month of the year in Minnesota.'],
        ['loud', 'The drum is ___ than the flute.', 'The drum is the ___ instrument in the band.'],
        ['long', 'A school bus is ___ than a car.', 'The Nile is one of the ___ rivers on Earth.'],
        ['young', 'My sister is two years ___ than my brother.', 'Leo is the ___ player on the team.'],
        ['old', 'Grandpa is ___ than Dad.', 'This oak is the ___ tree in the park.'],
        ['bright', 'The sun is much ___ than the moon.', 'Sirius is the ___ star in the night sky.'],
        ['deep', 'The ocean is ___ than the lake.', 'The Pacific is the ___ ocean on Earth.'],
        ['small', 'A mouse is ___ than a rat.', 'Rhode Island is the ___ state in the United States.'],
        ['kind', 'The second giant in the story was ___ than the first one.', 'Ms. Ortiz is the ___ person on our street.'],
        ['high', 'The diving board is ___ than the pool ladder.', 'Mount Everest is the ___ mountain in the world.'],
        ['nice', 'Today is ___ than yesterday.', 'This is the ___ day of the whole summer.'],
        ['large', 'An elephant is ___ than a hippo.', 'The blue whale is the ___ animal on Earth.'],
        ['brave', 'The little mouse was ___ than the big cat.', 'Sir Leo was the ___ knight in the kingdom.'],
        ['wide', 'The highway is ___ than our street.', 'This is the ___ river in the state.'],
        ['safe', 'Riding with a helmet is ___ than riding without one.', 'During a tornado, the basement is the ___ place in the whole house.'],
        ['big', 'A pumpkin is ___ than an orange.', 'Jupiter is the ___ planet in our solar system.'],
        ['hot', 'July is ___ than May.', 'Venus is the ___ planet in our solar system.'],
        ['sad', 'The second movie was ___ than the first.', 'That was the ___ ending of any book I have read.'],
        ['thin', 'A pencil is ___ than a marker.', 'This is the ___ book on the shelf.'],
        ['flat', 'Kansas is ___ than Colorado.', 'This is the ___ part of the whole trail.'],
        ['happy', 'The puppy looks ___ today than it did yesterday.', 'Winning the game was the ___ moment of my week.'],
        ['funny', 'Your joke was ___ than mine.', 'Uncle Ray tells the ___ stories in our family.'],
        ['busy', 'The store is ___ on Saturday than on Tuesday.', 'December is the ___ month of the year for the post office.'],
        ['easy', 'The first puzzle was ___ than the second.', 'Question 1 was the ___ question on the test.'],
        ['heavy', 'A bowling ball is ___ than a soccer ball.', 'That box is the ___ one in the whole truck.'],
        ['tiny', 'An ant is ___ than a beetle.', 'The bee hummingbird is the ___ bird in the world.'],
        ['early', 'The 7:00 bus is ___ than the 8:00 bus.', 'We caught the ___ train of the day.'],
        ['noisy', 'Our classroom is ___ than the library.', 'The cafeteria is the ___ room in the school.'],
        ['muddy', 'The back yard is ___ than the front yard.', 'Our dog found the ___ puddle in the park.'],
        ['silly', 'Your hat is ___ than mine.', 'That was the ___ joke I have ever heard.'],
        ['dry', 'A desert is ___ than a rain forest.', 'Antarctica is the ___ continent on Earth.'],
        ['beautiful', 'The sunset tonight is ___ than last night\'s.', 'That was the ___ sunset I have ever seen.'],
        ['careful', 'Lena is ___ with the paint than her little brother is.', 'Jamal is the ___ builder on the robot team.'],
        ['colorful', 'A parrot is ___ than a crow.', 'The peacock has the ___ feathers at the zoo.'],
        ['dangerous', 'A shark is ___ than a goldfish.', 'The rocky cliff is the ___ part of the hike.'],
        ['delicious', 'Grandma\'s soup is ___ than soup from a can.', 'This is the ___ pie I have ever tasted.'],
        ['exciting', 'The second half of the game was ___ than the first half.', 'The roller coaster was the ___ ride at the fair.'],
        ['important', 'Safety is ___ than speed.', 'Water is the ___ thing to pack for a desert hike.'],
        ['interesting', 'The museum was ___ than I expected.', 'This is the ___ book in the whole library.'],
        ['comfortable', 'The couch is ___ than the wooden bench.', 'This is the ___ chair in the house.'],
        ['difficult', 'Today\'s spelling list is ___ than last week\'s.', 'That was the ___ puzzle in the whole book.'],
        ['good', 'This pizza is ___ than the one we had last week.', 'This is the ___ pizza in town.'],
        ['bad', 'Today\'s storm was ___ than yesterday\'s.', 'That was the ___ storm of the year.'],
        ['many', 'Ava read ___ books than I did this month.', 'Ava read the ___ books of anyone in the class.'],
        ['much', 'The puppy needs ___ exercise than the old dog.', 'Of all my plants, the fern needs the ___ water.'],
        ['little', 'I have ___ homework today than yesterday.', 'Of all the plants, the cactus needs the ___ water.'],
        ['far', 'The library is ___ from my house than the park is.', 'Of all the planets, Neptune is the ___ from the sun.'],
    ];

    // ── Demonstratives ──
    const DEMO = [
        ['Hand me ___ crayons over there.', 'those', ['them', 'these']], ['___ book in my hand is about sharks.', 'This', ['These', 'That']],
        ['Do you see ___ birds on the roof across the street?', 'those', ['them', 'these']], ['___ cookies on this plate are still warm.', 'These', ['Them', 'Those']],
        ['___ mountain far away has snow on top.', 'That', ['This', 'Those']], ['I picked ___ flowers right here in our yard.', 'these', ['them', 'those']],
        ['Look at ___ huge kite way up in the sky!', 'that', ['this', 'those']], ['___ puppy in my lap is sleepy.', 'This', ['That', 'These']],
        ['Who left ___ boots by the far door?', 'those', ['them', 'these']], ['___ apples in this basket are ripe.', 'These', ['Them', 'This']],
        ['Can I try on ___ hat way over there on the shelf?', 'that', ['this', 'those']], ['___ shells I am holding came from Florida.', 'These', ['Them', 'This']],
        ['We should climb ___ hill in the distance.', 'that', ['this', 'those']], ['___ pencil I am holding needs sharpening.', 'This', ['These', 'Them']],
        ['I can\'t reach ___ jars on the top shelf.', 'those', ['them', 'these']], ['___ stars far above us are very far away.', 'Those', ['Them', 'These']],
        ['Look at ___ tiny bug on my finger!', 'this', ['that', 'these']], ['Did you hear ___ dogs barking down the street?', 'those', ['them', 'these']],
        ['___ socks on my feet don\'t match.', 'These', ['Them', 'Those']], ['Wow, ___ sandwich I am eating is delicious!', 'this', ['that', 'these']],
        ['See ___ boats far out on the lake?', 'those', ['them', 'these']], ['I like ___ song we are listening to right now.', 'this', ['these', 'them']],
        ['___ clouds over the far hills look stormy.', 'Those', ['Them', 'These']], ['Can you read ___ sign way down the road?', 'that', ['this', 'those']],
        ['___ kittens in the box next to me are hungry.', 'These', ['Them', 'Those']], ['Who drew ___ pictures on the far wall?', 'those', ['them', 'these']],
        ['___ scarf around my neck is very warm.', 'This', ['That', 'These']], ['Hand me ___ shovel leaning against the fence over there.', 'that', ['this', 'those']],
        ['___ grapes in my lunch box are sour.', 'These', ['Them', 'This']],
        ['___ backpack on my shoulders is heavy.', 'This', ['That', 'These']], ['Look at ___ sailboats way out on the bay!', 'those', ['them', 'these']],
        ['___ sneakers I am wearing are brand new.', 'These', ['Them', 'Those']], ['Do you see ___ hawk circling high above the far field?', 'that', ['this', 'those']],
        ['___ blueberries in my hand are so sweet.', 'These', ['Them', 'This']], ['Can you pass me ___ napkins at the other end of the table?', 'those', ['them', 'these']],
        ['___ puzzle piece in my hand fits right here.', 'This', ['That', 'These']], ['___ lighthouse across the bay flashes every night.', 'That', ['This', 'Those']],
        ['I love ___ cozy blanket I\'m wrapped in.', 'this', ['that', 'these']], ['Who planted ___ trees on the far side of the field?', 'those', ['them', 'these']],
        ['___ markers on my desk are almost dry.', 'These', ['Them', 'Those']], ['Did you see ___ rainbow over the distant hills?', 'that', ['this', 'those']],
        ['___ ducks across the pond are quacking loudly.', 'Those', ['Them', 'These']], ['Try ___ cookie right here on my plate.', 'this', ['that', 'these']],
        ['___ old cars parked down the block belong to my uncle.', 'Those', ['Them', 'These']], ['Smell ___ roses in the vase next to you!', 'these', ['them', 'those']],
        ['___ fence at the far end of the road is falling down.', 'That', ['This', 'Those']], ['Let\'s take ___ path way over there by the river.', 'that', ['this', 'those']],
        ['___ boots I have on keep my feet dry.', 'These', ['Them', 'Those']], ['Can you see ___ tiny lights on the faraway mountain?', 'those', ['them', 'these']],
        ['I can hear ___ bells ringing in the tower down the street.', 'those', ['them', 'these']], ['___ bracelet on my wrist was a gift from Grandma.', 'This', ['That', 'These']],
        ['Grab ___ two balls from the far corner of the gym.', 'those', ['them', 'these']], ['___ seashell I am holding still smells like the ocean.', 'This', ['That', 'These']],
    ];
    const DEMO_WHY = {
        this: 'one thing, close by → <b>this</b>', these: 'more than one, close by → <b>these</b>',
        that: 'one thing, far away → <b>that</b>', those: 'more than one, far away → <b>those</b>',
    };

    // ── Proper adjectives ──
    const PROPER = [
        ['Mexico', 'Mexican'], ['Japan', 'Japanese'], ['Italy', 'Italian'], ['China', 'Chinese'], ['France', 'French'], ['Canada', 'Canadian'],
        ['India', 'Indian'], ['Brazil', 'Brazilian'], ['Spain', 'Spanish'], ['Greece', 'Greek'], ['Ireland', 'Irish'], ['Egypt', 'Egyptian'],
        ['Kenya', 'Kenyan'], ['Korea', 'Korean'], ['Germany', 'German'], ['Peru', 'Peruvian'], ['Vietnam', 'Vietnamese'], ['Thailand', 'Thai'],
        ['Australia', 'Australian'], ['England', 'English'], ['Scotland', 'Scottish'], ['Sweden', 'Swedish'], ['Norway', 'Norwegian'], ['Poland', 'Polish'],
        ['Cuba', 'Cuban'], ['Hawaii', 'Hawaiian'], ['Alaska', 'Alaskan'], ['Africa', 'African'], ['Europe', 'European'], ['Texas', 'Texan'],
    ];
    const PROPER_NOUNS = ['songs', 'food', 'stamps', 'coins', 'folk tales', 'music', 'artists', 'dancers', 'kites', 'cooking'];

    // ── Coordinate (comma) vs. cumulative (no comma) adjectives ──
    const COMMA = [
        ['a', 'cold', 'rainy', 'day', 1], ['a', 'long', 'boring', 'movie', 1], ['a', 'happy', 'healthy', 'puppy', 1], ['a', 'kind', 'patient', 'teacher', 1],
        ['a', 'dark', 'stormy', 'night', 1], ['a', 'soft', 'fluffy', 'pillow', 1], ['a', 'bright', 'cheerful', 'room', 1], ['a', 'steep', 'rocky', 'trail', 1],
        ['a', 'hot', 'dusty', 'road', 1], ['a', 'sweet', 'juicy', 'peach', 1], ['a', 'quiet', 'peaceful', 'lake', 1], ['a', 'funny', 'clever', 'story', 1],
        ['a', 'loud', 'scary', 'noise', 1], ['a', 'warm', 'cozy', 'blanket', 1], ['a', 'smart', 'brave', 'hero', 1], ['a', 'slimy', 'wiggly', 'worm', 1],
        ['a', 'friendly', 'playful', 'dog', 1], ['a', 'crisp', 'juicy', 'apple', 1],
        ['a', 'big', 'red', 'balloon', 0], ['a', 'tiny', 'green', 'turtle', 0], ['a', 'little', 'brown', 'dog', 0],
        ['a', 'cute', 'little', 'puppy', 0], ['a', 'huge', 'round', 'pumpkin', 0], ['a', 'long', 'red', 'scarf', 0], ['a', 'beautiful', 'old', 'house', 0],
        ['a', 'small', 'square', 'box', 0], ['a', 'large', 'black', 'dog', 0], ['a', 'heavy', 'wooden', 'door', 0], ['a', 'delicious', 'Italian', 'dinner', 0],
        ['an', 'old', 'Mexican', 'song', 0], ['a', 'shiny', 'silver', 'coin', 0], ['a', 'big', 'yellow', 'bus', 0],
        ['a', 'fierce', 'hungry', 'lion', 1], ['a', 'shy', 'gentle', 'horse', 1], ['a', 'long', 'tiring', 'hike', 1], ['a', 'calm', 'sunny', 'morning', 1],
        ['an', 'honest', 'helpful', 'neighbor', 1], ['a', 'cheerful', 'friendly', 'waiter', 1], ['a', 'sticky', 'gooey', 'cookie', 1], ['a', 'cold', 'icy', 'wind', 1],
        ['a', 'strong', 'sturdy', 'bridge', 1], ['a', 'bright', 'sunny', 'kitchen', 1],
        ['a', 'tall', 'green', 'tree', 0], ['a', 'small', 'plastic', 'cup', 0], ['a', 'pretty', 'blue', 'dress', 0], ['two', 'little', 'gray', 'mice', 0],
        ['a', 'fluffy', 'white', 'cloud', 0], ['a', 'big', 'wooden', 'box', 0], ['a', 'new', 'red', 'bike', 0], ['a', 'famous', 'French', 'chef', 0],
        ['a', 'round', 'glass', 'bowl', 0], ['three', 'tiny', 'yellow', 'chicks', 0],
    ];
    const commaPhrase = (e, comma) => e[4] === undefined ? '' : (e[3] ? `${e[0]} ${e[1]}${comma ? ',' : ''} ${e[2]} ${e[3]}` : `${e[0]} ${e[1]}${comma ? ',' : ''} ${e[2]}`);

    // ── Combine sentences: [three sentences, answer, extra accepted answers] ──
    const COMBINE = [
        ['We saw a turtle. It was tiny. It was green.', 'We saw a tiny green turtle.'],
        ['I found a shell. It was small. It was pink.', 'I found a small pink shell.'],
        ['Grandpa has a truck. It is old. It is blue.', 'Grandpa has an old blue truck.'],
        ['Maya wore a sweater. It was soft. It was purple.', 'Maya wore a soft purple sweater.'],
        ['We ate a pizza. It was huge. It was round.', 'We ate a huge round pizza.'],
        ['Dad bought a table. It was wooden. It was round.', 'Dad bought a round wooden table.'],
        ['Ana played a song. It was Mexican. It was old.', 'Ana played an old Mexican song.'],
        ['A balloon floated away. It was red. It was big.', 'A big red balloon floated away.'],
        ['We hiked on a trail. It was steep. It was rocky.', 'We hiked on a steep, rocky trail.', ['We hiked on a rocky, steep trail.']],
        ['It was a night. It was dark. It was stormy.', 'It was a dark, stormy night.', ['It was a stormy, dark night.']],
        ['Kim adopted a kitten. The kitten was tiny. It was gray.', 'Kim adopted a tiny gray kitten.'],
        ['I need a box. It should be large. It should be square.', 'I need a large square box.'],
        ['The baby hugged a bear. It was fuzzy. It was brown.', 'The baby hugged a fuzzy brown bear.'],
        ['We visited a castle. It was old. It was stone.', 'We visited an old stone castle.'],
        ['Lena found a coin. It was shiny. It was silver.', 'Lena found a shiny silver coin.'],
        ['A snake slid by. It was long. It was green.', 'A long green snake slid by.'],
        ['Dad made soup. It was hot. It was spicy.', 'Dad made hot, spicy soup.', ['Dad made spicy, hot soup.']],
        ['The teacher had a voice. It was kind. It was gentle.', 'The teacher had a kind, gentle voice.', ['The teacher had a gentle, kind voice.']],
        ['Rosa owns a bike. It is new. It is yellow.', 'Rosa owns a new yellow bike.'],
        ['A dog barked. It was little. It was white.', 'A little white dog barked.'],
        ['We swam in a lake. It was cold. It was clear.', 'We swam in a cold, clear lake.', ['We swam in a clear, cold lake.']],
        ['Jamal drew a star. It was big. It was gold.', 'Jamal drew a big gold star.'],
        ['The fox had a tail. It was bushy. It was red.', 'The fox had a bushy red tail.'],
        ['I ate an apple. It was crisp. It was juicy.', 'I ate a crisp, juicy apple.', ['I ate a juicy, crisp apple.']],
        ['We saw an elephant. It was gray. It was huge.', 'We saw a huge gray elephant.'],
        ['Grandma gave me a scarf. It was wool. It was warm.', 'Grandma gave me a warm wool scarf.'],
        ['The puppy had ears. They were floppy. They were brown.', 'The puppy had floppy brown ears.'],
        ['We picked apples. There were six. They were red.', 'We picked six red apples.'],
        ['Leo caught a fish. It was slippery. It was silver.', 'Leo caught a slippery silver fish.'],
        ['We built a snowman. It was white. It was tall.', 'We built a tall white snowman.'],
        ['Mia has a cat. It is fluffy. It is orange.', 'Mia has a fluffy orange cat.'],
        ['The chef made a cake. It was chocolate. It was huge.', 'The chef made a huge chocolate cake.'],
        ['Ben wore a jacket. It was warm. It was cozy.', 'Ben wore a warm, cozy jacket.', ['Ben wore a cozy, warm jacket.']],
        ['A frog sat on a lily pad. The frog was little. It was green.', 'A little green frog sat on a lily pad.'],
        ['We walked on a beach. It was quiet. It was sandy.', 'We walked on a quiet, sandy beach.', ['We walked on a sandy, quiet beach.']],
        ['Aunt Jo baked bread. It was warm. It was fresh.', 'Aunt Jo baked warm, fresh bread.', ['Aunt Jo baked fresh, warm bread.']],
        ['Owen has a dog. It is black. It is big.', 'Owen has a big black dog.'],
        ['We sailed in a boat. It was tiny. It was wooden.', 'We sailed in a tiny wooden boat.'],
        ['Nora picked a flower. It was pink. It was pretty.', 'Nora picked a pretty pink flower.'],
        ['The baby has a blanket. It is soft. It is yellow.', 'The baby has a soft yellow blanket.'],
        ['We heard a storm. It was loud. It was wild.', 'We heard a loud, wild storm.', ['We heard a wild, loud storm.']],
        ['Dad found an egg. It was blue. It was small.', 'Dad found a small blue egg.'],
    ];

    // ── Order of adjectives: [determiner ('a' = a/an chosen automatically), adjectives in natural order, noun, categories] ──
    // number → opinion → size → age → shape → color → origin → material → noun
    const ORDER = [
        ['a', ['big', 'red'], 'balloon', 'size → color'], ['a', ['new', 'blue', 'wool'], 'sweater', 'age → color → material'],
        ['two', ['small', 'plastic'], 'cups', 'size → material'], ['a', ['beautiful', 'old', 'stone'], 'bridge', 'opinion → age → material'],
        ['a', ['cute', 'little'], 'puppy', 'opinion → size'], ['a', ['huge', 'round'], 'pumpkin', 'size → shape'],
        ['a', ['tiny', 'green'], 'frog', 'size → color'], ['a', ['old', 'wooden'], 'chair', 'age → material'],
        ['a', ['lovely', 'long', 'silk'], 'scarf', 'opinion → size → material'], ['a', ['small', 'round', 'glass'], 'bowl', 'size → shape → material'],
        ['a', ['old', 'Mexican'], 'song', 'age → origin'], ['a', ['famous', 'French'], 'chef', 'opinion → origin'],
        ['three', ['little', 'gray'], 'mice', 'size → color'], ['a', ['funny', 'little', 'green'], 'alien', 'opinion → size → color'],
        ['a', ['big', 'square', 'cardboard'], 'box', 'size → shape → material'], ['a', ['ugly', 'old', 'brown'], 'boot', 'opinion → age → color'],
        ['a', ['pretty', 'blue', 'silk'], 'dress', 'opinion → color → material'], ['a', ['huge', 'old', 'oak'], 'tree', 'size → age → kind of wood'],
        ['two', ['friendly', 'young'], 'dogs', 'opinion → age'], ['a', ['round', 'metal'], 'tray', 'shape → material'],
        ['some', ['delicious', 'Italian'], 'bread', 'opinion → origin'], ['a', ['wonderful', 'Japanese'], 'garden', 'opinion → origin'],
        ['a', ['thin', 'gold'], 'chain', 'size → material'], ['a', ['dirty', 'old'], 'sneaker', 'opinion → age'],
        ['a', ['tiny', 'black'], 'ant', 'size → color'], ['a', ['large', 'rectangular', 'wooden'], 'table', 'size → shape → material'],
        ['a', ['gorgeous', 'orange'], 'sunset', 'opinion → color'], ['a', ['heavy', 'iron'], 'gate', 'size → material'],
        ['five', ['tall', 'green', 'glass'], 'bottles', 'size → color → material'], ['a', ['interesting', 'old', 'Chinese'], 'map', 'opinion → age → origin'],
        ['a', ['cozy', 'little'], 'cabin', 'opinion → size'], ['a', ['strange', 'purple'], 'mushroom', 'opinion → color'],
        ['a', ['enormous', 'gray'], 'elephant', 'size → color'], ['a', ['young', 'brown'], 'horse', 'age → color'],
        ['a', ['silly', 'pink'], 'hat', 'opinion → color'], ['a', ['small', 'Canadian'], 'town', 'size → origin'],
        ['two', ['big', 'brown'], 'eyes', 'size → color'], ['a', ['new', 'plastic'], 'toy', 'age → material'],
        ['an', ['old', 'round', 'clay'], 'pot', 'age → shape → material'], ['a', ['smart', 'young'], 'scientist', 'opinion → age'],
        ['many', ['tiny', 'silver'], 'stars', 'size → color'], ['a', ['long', 'white', 'cotton'], 'sock', 'size → color → material'],
        ['four', ['shiny', 'red'], 'apples', 'opinion → color'],
        ['a', ['tall', 'African'], 'giraffe', 'size → origin'], ['a', ['comfortable', 'old', 'leather'], 'chair', 'opinion → age → material'],
    ];
    const detFor = (d, adjs) => (d === 'a' || d === 'an') ? LA.an(adjs[0]) : d;
    const phrase = (d, adjs, noun) => `${detFor(d, adjs)} ${adjs.join(' ')} ${noun}`;
    const perms = arr => arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map(p => [x, ...p]));

    // ── -ed (the person feels it) or -ing (the thing causes it): [sentence, right, wrong] ──
    const EDING = [
        ['The roller coaster ride was ___.', 'thrilling', 'thrilled'], ['I was ___ by the magic trick.', 'amazed', 'amazing'],
        ['The long car ride was ___.', 'boring', 'bored'], ['We were ___ after the long hike.', 'tired', 'tiring'],
        ['The directions for the game were ___.', 'confusing', 'confused'], ['I was ___ by the tricky directions.', 'confused', 'confusing'],
        ['The news about the storm was ___.', 'worrying', 'worried'], ['Mom was ___ when we came home late.', 'worried', 'worrying'],
        ['The ending of the movie was ___.', 'surprising', 'surprised'], ['Everyone was ___ by the snow in May.', 'surprised', 'surprising'],
        ['The clown’s tricks were ___.', 'amusing', 'amused'], ['The kids were ___ by the clown’s tricks.', 'amused', 'amusing'],
        ['Our team was ___ about the big game.', 'excited', 'exciting'], ['The last minute of the game was ___.', 'exciting', 'excited'],
        ['The thunder was loud and ___.', 'frightening', 'frightened'], ['The kitten was ___ by the loud thunder.', 'frightened', 'frightening'],
        ['I was ___ with my test score.', 'disappointed', 'disappointing'], ['Our rainy vacation was ___.', 'disappointing', 'disappointed'],
        ['The museum tour was very ___.', 'interesting', 'interested'], ['Leo is ___ in dinosaurs.', 'interested', 'interesting'],
        ['The puppy was ___ after playing all day.', 'exhausted', 'exhausting'], ['Moving all those boxes was ___.', 'exhausting', 'exhausted'],
        ['The warm bath was ___.', 'relaxing', 'relaxed'], ['Grandpa felt ___ on the porch swing.', 'relaxed', 'relaxing'],
        ['I was ___ when I tripped on the stage.', 'embarrassed', 'embarrassing'], ['Tripping on the stage was ___.', 'embarrassing', 'embarrassed'],
        ['The view from the mountain top was ___.', 'amazing', 'amazed'], ['My brother was ___ because there was nothing to do.', 'bored', 'boring'],
        ['Cleaning the whole garage was a ___ job.', 'tiring', 'tired'], ['The crowd was ___ by the fireworks.', 'thrilled', 'thrilling'],
        ['The fireworks show was ___.', 'thrilling', 'thrilled'], ['Ava was ___ to hear that her friend was moving.', 'surprised', 'surprising'],
        ['The puzzle was so ___ that I gave up.', 'frustrating', 'frustrated'], ['Omar felt ___ when his kite kept crashing.', 'frustrated', 'frustrating'],
        ['The baby was ___ by the bubbles.', 'fascinated', 'fascinating'], ['Watching the bees build their hive was ___.', 'fascinating', 'fascinated'],
        ['My grandma’s stories are always ___.', 'entertaining', 'entertained'], ['The audience was ___ by the puppet show.', 'entertained', 'entertaining'],
    ];

    // ── More comparing rules: [correct, incorrect, why] ──
    const OTHER = 'You cannot be bigger, faster or older than yourself — add <b>other</b> (or <b>else</b>) when you compare something with the rest of its own group.';
    const LIKE = 'Compare like with like: a thing with a thing (<b>Sam’s</b> bike), not a thing with a person.';
    const KINDS = '<i>These</i> and <i>those</i> are plural, so they go with <b>kinds</b> or <b>sorts</b>; <i>this</i> and <i>that</i> go with <b>kind</b> or <b>sort</b>.';
    const XCMP = [
        ['Kai is taller than any other boy in his class.', 'Kai is taller than any boy in his class.', OTHER],
        ['Our cat is lazier than any other cat on our street.', 'Our cat is lazier than any cat on our street.', OTHER],
        ['Mia is faster than anyone else on the team.', 'Mia is faster than anyone on the team.', OTHER],
        ['Mount Everest is taller than any other mountain on Earth.', 'Mount Everest is taller than any mountain on Earth.', OTHER],
        ['Grandpa is older than anyone else in our family.', 'Grandpa is older than anyone in our family.', OTHER],
        ['Jupiter is bigger than any other planet in our solar system.', 'Jupiter is bigger than any planet in our solar system.', OTHER],
        ['This book is more exciting than any other book on the shelf.', 'This book is more exciting than any book on the shelf.', OTHER],
        ['My bike is newer than Sam’s.', 'My bike is newer than Sam.', LIKE],
        ['Your drawing is more colorful than Ava’s.', 'Your drawing is more colorful than Ava.', LIKE],
        ['Our garden is bigger than our neighbor’s.', 'Our garden is bigger than our neighbor.', LIKE],
        ['My sandwich is bigger than Leo’s.', 'My sandwich is bigger than Leo.', LIKE],
        ['Sofia’s voice is louder than her brother’s.', 'Sofia’s voice is louder than her brother.', LIKE],
        ['Ben’s backpack is heavier than mine.', 'Ben’s backpack is heavier than me.', LIKE],
        ['A rabbit’s ears are longer than a cat’s.', 'A rabbit’s ears are longer than a cat.', LIKE],
        ['This trail is less steep than that one.', 'This trail is less steeper than that one.', 'Use <b>less</b> with the plain adjective: less steep (never "less steeper").'],
        ['My room is less messy than my brother’s room.', 'My room is less messier than my brother’s room.', 'Use <b>less</b> with the plain adjective: less messy.'],
        ['Today is less windy than yesterday.', 'Today is less windier than yesterday.', 'Use <b>less</b> with the plain adjective: less windy.'],
        ['The blue chair is the least comfortable of the three.', 'The blue chair is the less comfortable of the three.', 'Three or more things → <b>least</b>; two things → less.'],
        ['Of the two puzzles, this one is less difficult.', 'Of the two puzzles, this one is least difficult.', 'Only two puzzles → <b>less</b>; least is for three or more.'],
        ['This is the least crowded beach in town.', 'This is the less crowded beach in town.', 'All the beaches in town (more than two) → <b>least</b>.'],
        ['These kinds of apples are sweet.', 'These kind of apples are sweet.', KINDS],
        ['I like this kind of music.', 'I like these kind of music.', KINDS],
        ['Those sorts of games are fun.', 'Those sort of games are fun.', KINDS],
        ['These kinds of clouds bring rain.', 'These kind of clouds bring rain.', KINDS],
        ['Those kinds of shoes hurt my feet.', 'Those kind of shoes hurt my feet.', KINDS],
        ['That kind of bug is harmless.', 'Those kind of bug is harmless.', KINDS],
        ['Her answer was perfect.', 'Her answer was more perfect than mine.', 'Some adjectives cannot be compared: something is <b>perfect</b> or it is not.'],
        ['Every snowflake is unique.', 'This snowflake is more unique than that one.', '<i>Unique</i> means "the only one of its kind," so it cannot be compared.'],
        ['That was the final question.', 'That was the most final question.', '<i>Final</i> means "last" — nothing can be more last. It cannot be compared.'],
        ['The battery in my flashlight is dead.', 'My flashlight battery is deader than yours.', 'Some adjectives cannot be compared: a battery is <b>dead</b> or it is not.'],
    ];

    // ── One-error sentences (hand bank): [wrong, right, why] ──
    const FIX = [
        ['We saw a owl in the barn.', 'We saw an owl in the barn.', '<i>owl</i> starts with a vowel sound → <b>an</b>.'],
        ['Mom packed an banana for me.', 'Mom packed a banana for me.', '<i>banana</i> starts with a consonant sound → <b>a</b>.'],
        ['It took a hour to get there.', 'It took an hour to get there.', 'The h in <i>hour</i> is silent → <b>an</b>.'],
        ['She wore an uniform to practice.', 'She wore a uniform to practice.', '<i>uniform</i> starts with a "yoo" sound → <b>a</b>.'],
        ['Hand me them crayons.', 'Hand me those crayons.', 'Never use <i>them</i> before a noun. Use <b>those</b>.'],
        ['Them boots are muddy.', 'Those boots are muddy.', 'Never use <i>them</i> before a noun. Use <b>Those</b>.'],
        ['Look at them geese!', 'Look at those geese!', 'Never use <i>them</i> before a noun. Use <b>those</b>.'],
        ['He told an funny joke.', 'He told a funny joke.', '<i>funny</i> starts with a consonant sound → <b>a</b>.'],
        ['That was a easy test.', 'That was an easy test.', '<i>easy</i> starts with a vowel sound → <b>an</b>.'],
        ['We need a umbrella.', 'We need an umbrella.', '<i>umbrella</i> starts with a vowel sound → <b>an</b>.'],
        ['It was an unicorn costume.', 'It was a unicorn costume.', '<i>unicorn</i> starts with a "yoo" sound → <b>a</b>.'],
        ['This is the best of the two drawings.', 'This is the better of the two drawings.', 'Only two drawings → comparative <b>better</b>.'],
        ['Of the two puppies, Max is the smallest.', 'Of the two puppies, Max is the smaller.', 'Only two puppies → comparative <b>smaller</b>.'],
        ['My cold is more worse today.', 'My cold is worse today.', '<i>Worse</i> already compares. Never add <i>more</i>.'],
        ['That was the baddest storm ever.', 'That was the worst storm ever.', '<i>bad → worse → worst</i>. "Baddest" is not standard.'],
        ['Your sandwich looks more gooder than mine.', 'Your sandwich looks better than mine.', '<i>good → better → best</i>.'],
        ['Which of the two kites is highest?', 'Which of the two kites is higher?', 'Only two kites → comparative <b>higher</b>.'],
    ];

    const DLR = [
        { w: 'we saw a owl and a eagle at the zoo on monday', r: 'We saw an owl and an eagle at the zoo on Monday.', f: ['we → We', 'a owl → an owl', 'a eagle → an eagle', 'monday → Monday', 'add a period'] },
        { w: 'this puzzle is more harder than that one', r: 'This puzzle is harder than that one.', f: ['this → This', 'more harder → harder (never use more with -er)', 'add a period'] },
        { w: 'can you hand me them crayons', r: 'Can you hand me those crayons?', f: ['can → Can', 'them → those (before a noun)', 'add a question mark'] },
        { w: 'ms. diaz is the most kindest teacher at lincoln school', r: 'Ms. Diaz is the kindest teacher at Lincoln School.', f: ['ms. diaz → Ms. Diaz', 'most kindest → kindest', 'lincoln school → Lincoln School', 'add a period'] },
        { w: 'of the two movies, the first was best', r: 'Of the two movies, the first was better.', f: ['of → Of', 'best → better (only two movies)', 'add a period'] },
        { w: 'my cold is worser today than it was on friday', r: 'My cold is worse today than it was on Friday.', f: ['my → My', 'worser → worse', 'friday → Friday', 'add a period'] },
        { w: 'we ate delicious mexican tacos for dinner', r: 'We ate delicious Mexican tacos for dinner.', f: ['we → We', 'mexican → Mexican (proper adjective)', 'add a period'] },
        { w: 'that was the baddest storm of the year', r: 'That was the worst storm of the year.', f: ['that → That', 'baddest → worst', 'add a period'] },
        { w: 'jupiter is the bigest planet in our solar system', r: 'Jupiter is the biggest planet in our solar system.', f: ['jupiter → Jupiter', 'bigest → biggest (double the g)', 'add a period'] },
        { w: 'an cheetah is fastest than a horse', r: 'A cheetah is faster than a horse.', f: ['an → A (consonant sound; capital at the start)', 'fastest → faster (two animals)', 'add a period'] },
        { w: 'is this the most delicious soup youve ever tasted', r: "Is this the most delicious soup you've ever tasted?", f: ['is → Is', "youve → you've", 'add a question mark'] },
        { w: 'them geese are noisier than the ducks', r: 'Those geese are noisier than the ducks.', f: ['them → Those (before a noun; capital at the start)', 'add a period'] },
        { w: 'my sister is more taller than my brother', r: 'My sister is taller than my brother.', f: ['my → My', 'more taller → taller', 'add a period'] },
        { w: 'today is the hotest day of july', r: 'Today is the hottest day of July.', f: ['today → Today', 'hotest → hottest (double the t)', 'july → July', 'add a period'] },
        { w: 'the elephant was more bigger than the hippo', r: 'The elephant was bigger than the hippo.', f: ['the → The', 'more bigger → bigger', 'add a period'] },
        { w: 'we found a old map in the attic', r: 'We found an old map in the attic.', f: ['we → We', 'a old → an old', 'add a period'] },
        { w: 'this is the more exciting book in the series', r: 'This is the most exciting book in the series.', f: ['this → This', 'more → most (a whole series of books)', 'add a period'] },
        { w: 'my dog is happyer than ever', r: 'My dog is happier than ever.', f: ['my → My', 'happyer → happier (y → i)', 'add a period'] },
        { w: 'lucas wore a orange hat and a ugly sweater', r: 'Lucas wore an orange hat and an ugly sweater.', f: ['lucas → Lucas', 'a orange → an orange', 'a ugly → an ugly', 'add a period'] },
        { w: 'mount everest is the higher mountain in the world', r: 'Mount Everest is the highest mountain in the world.', f: ['mount everest → Mount Everest', 'higher → highest (all the mountains)', 'add a period'] },
        { w: 'the soup tastes more good than it looks', r: 'The soup tastes better than it looks.', f: ['the → The', 'more good → better', 'add a period'] },
        { w: 'which of the two bikes is fastest', r: 'Which of the two bikes is faster?', f: ['which → Which', 'fastest → faster (two bikes)', 'add a question mark'] },
        { w: 'we had a honest talk about the broken window', r: 'We had an honest talk about the broken window.', f: ['we → We', 'a honest → an honest (silent h)', 'add a period'] },
        { w: 'those cookies are the most sweetest ones', r: 'Those cookies are the sweetest ones.', f: ['those → Those', 'most sweetest → sweetest', 'add a period'] },
        { w: 'grandpa grew the most biggest pumpkin at the fair', r: 'Grandpa grew the biggest pumpkin at the fair.', f: ['grandpa → Grandpa', 'most biggest → biggest', 'add a period'] },
        { w: 'a ostrich is the most large bird', r: 'An ostrich is the largest bird.', f: ['a → An (vowel sound; capital at the start)', 'most large → largest', 'add a period'] },
        { w: 'which is more heavier, a pound of feathers or a pound of rocks', r: 'Which is heavier, a pound of feathers or a pound of rocks?', f: ['which → Which', 'more heavier → heavier', 'add a question mark'] },
        { w: 'yesterday was the most rainiest day in april', r: 'Yesterday was the rainiest day in April.', f: ['yesterday → Yesterday', 'most rainiest → rainiest', 'april → April', 'add a period'] },
        { w: 'my grandma makes the goodest cookies', r: 'My grandma makes the best cookies.', f: ['my → My', 'goodest → best', 'add a period'] },
        { w: 'an unicorn is more famouser than a dragon', r: 'A unicorn is more famous than a dragon.', f: ['an → A (unicorn starts with a "yoo" sound; capital at the start)', 'more famouser → more famous', 'add a period'] },
        { w: 'we ate japanese noodles in a hour', r: 'We ate Japanese noodles in an hour.', f: ['we → We', 'japanese → Japanese (proper adjective)', 'a hour → an hour (silent h)', 'add a period'] },
        { w: 'these shoes are comfortabler than them boots', r: 'These shoes are more comfortable than those boots.', f: ['these → These', 'comfortabler → more comfortable (long word)', 'them → those (before a noun)', 'add a period'] },
        { w: 'of all the planets, mercury is the closer to the sun', r: 'Of all the planets, Mercury is the closest to the sun.', f: ['of → Of', 'mercury → Mercury', 'closer → closest (all the planets)', 'add a period'] },
        { w: 'my uncle has a old canadian canoe', r: 'My uncle has an old Canadian canoe.', f: ['my → My', 'a old → an old', 'canadian → Canadian (proper adjective)', 'add a period'] },
        { w: 'this winter is more colder than last winter', r: 'This winter is colder than last winter.', f: ['this → This', 'more colder → colder', 'add a period'] },
        { w: 'is a hippo more heavier than a rhino', r: 'Is a hippo heavier than a rhino?', f: ['is → Is', 'more heavier → heavier', 'add a question mark'] },
        { w: 'lena is the most tallest girl in her class', r: 'Lena is the tallest girl in her class.', f: ['lena → Lena', 'most tallest → tallest', 'add a period'] },
        { w: 'which of the three puppies is the cuter one', r: 'Which of the three puppies is the cutest one?', f: ['which → Which', 'cuter → cutest (three puppies)', 'add a question mark'] },
        { w: 'we found a eagle feather near lake erie', r: 'We found an eagle feather near Lake Erie.', f: ['we → We', 'a eagle → an eagle', 'lake erie → Lake Erie', 'add a period'] },
        { w: 'we saw a unicorn float in the thanksgiving parade', r: 'We saw a unicorn float in the Thanksgiving parade.', f: ['we → We', 'thanksgiving → Thanksgiving', 'add a period', '(<i>a unicorn</i> is correct — "yoo" sound)'], n: 3 },
    ];

    const OPEN = [
        { q: 'Describe your favorite place in three sentences. Use at least five adjectives — at least one that tells <b>what kind</b>, one that tells <b>how many</b>, and one that tells <b>which one</b>.', sample: 'My favorite place is the old wooden dock at Grandpa\'s lake. Two noisy loons swim past it every morning. That dock is the best spot for watching the orange sunset.', check: ['At least five adjectives', 'At least one tells what kind, one how many, one which one', 'The adjectives paint a clear picture', 'Capitals and end marks are correct'] },
        { q: 'Compare two animals in three sentences. Use at least one <b>-er</b> adjective and one <b>more</b> adjective.', sample: 'A dolphin is faster than a sea turtle. The turtle is more patient, though. It is also older — some sea turtles live longer than people!', check: ['Each comparison is about two things', 'Short adjectives use -er (faster, older)', 'Long adjectives use more (more patient)', 'No double comparisons (more faster)'] },
        { q: 'Write three sentences about the <b>best day ever</b>. Use at least two superlatives (-est or most).', sample: 'Last summer I had the best day ever. We rode the tallest roller coaster at the fair. Then we ate the most delicious peach pie I have ever tasted.', check: ['At least two superlatives', 'Each superlative compares three or more things', 'Spelling is correct (biggest, funniest)', 'No double comparisons (most tallest)'] },
        { q: 'Rank three foods you like. Use <b>good</b>, <b>better</b>, and <b>best</b> in your sentences.', sample: 'Spaghetti is a good dinner. Tacos are better than spaghetti. My grandma\'s dumplings are the best food in the world.', check: ['good, better and best are each used once', 'better compares two foods', 'best compares all three (or more)', 'No "gooder" or "more better"'] },
        { q: 'Describe your backpack (or a bag you use). Use two adjectives <b>before</b> the noun and one adjective <b>after</b> a linking verb (is, looks, feels).', sample: 'I carry a big green backpack to school. It looks old because the zipper is broken. Today it feels heavy.', check: ['Two adjectives come right before a noun', 'At least one adjective comes after a linking verb', 'The articles a/an match the next sound', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences about foods or traditions from two different places. Use a <b>proper adjective</b> in each one.', sample: 'My family eats Korean rice cakes on New Year\'s Day. My best friend taught me a Mexican game called lotería.', check: ['Each sentence has a proper adjective (Korean, Mexican…)', 'Each proper adjective starts with a capital letter', 'The proper adjective comes right before a noun', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences: one with two adjectives that <b>need a comma</b> between them, and one with two adjectives that <b>do not</b>.', sample: 'We walked home on a cold, windy evening. My sister found a small gray kitten under the porch.', check: ['The comma pair passes the "and" test (cold and windy)', 'The no-comma pair sounds wrong with "and" or in reverse (gray small)', 'The adjectives come right before the noun', 'Capitals and end marks are correct'] },
        { q: 'Write a short ad (3–4 sentences) for a made-up toy. Use at least two comparatives and one superlative.', sample: 'Meet the Zoom-Ball 3000! It bounces higher than any other ball and glows brighter in the dark. It is also more durable than a rubber ball. It is the coolest toy you will ever own!', check: ['At least two comparatives (-er or more)', 'At least one superlative (-est or most)', 'No double comparisons', 'The ad uses vivid adjectives'] },
        { q: 'Describe a storm in three sentences. Use at least four vivid adjectives, and do not use <i>nice</i>, <i>good</i> or <i>bad</i>.', sample: 'Dark, heavy clouds rolled over the hills. A cold wind rattled the old windows. Then huge, noisy raindrops pounded on the tin roof.', check: ['At least four adjectives', 'No tired words (nice, good, bad)', 'Commas only between equal adjectives (dark, heavy)', 'Capitals and end marks are correct'] },
        { q: 'Write three sentences about things in your classroom. Use <b>this</b> or <b>these</b> for things near you and <b>that</b> or <b>those</b> for things far away.', sample: 'This pencil on my desk is almost worn out. These books next to me are about volcanoes. Those posters on the back wall show the planets.', check: ['this/that go with one thing; these/those with more than one', 'this/these for near things; that/those for far things', 'No "them" before a noun', 'Capitals and end marks are correct'] },
        { q: 'Compare three sports or games in three sentences. Use a <b>comparative</b> (two things) in one sentence and a <b>superlative</b> (three or more) in another.', sample: 'Soccer is faster than baseball. Basketball is more exciting than both of them. Of all three, basketball is the most fun to watch.', check: ['The comparative compares exactly two things', 'The superlative compares three or more', 'Long words use more/most; short words use -er/-est', 'No double comparisons'] },
        { q: 'Rewrite this note so every adjective and article is correct:<br><i>Them cookies were the most yummiest! I ate a extra one. Your cookies are more better than the store\'s.</i>', sample: 'Those cookies were the yummiest! I ate an extra one. Your cookies are better than the store\'s.', check: ['Them → Those (before a noun)', 'most yummiest → yummiest; more better → better', 'a extra → an extra', 'Nothing else in the note was changed'] },
        { q: 'Use each phrase in a sentence of your own: <b>an hour</b>, <b>a unicorn</b>, <b>an old</b>, <b>a one-way street</b>.', sample: 'We waited an hour for the bus. My sister dressed up as a unicorn. Grandpa gave me an old compass. Our house is on a one-way street.', check: ['Each phrase is used exactly as given', 'Each sentence makes sense', 'You can explain each choice by the first sound (silent h, "yoo," "wun")', 'Capitals and end marks are correct'] },
        { q: 'Describe a pet or animal in three sentences. Include two adjectives that need a comma, and one irregular comparison (better, best, worse, worst, farther…).', sample: 'Our dog Pepper is a friendly, playful terrier. She can jump farther than any dog at the park. Her worst habit is chewing socks!', check: ['One pair of equal adjectives with a comma (friendly, playful)', 'One irregular form (farther, worst, better…)', 'The irregular form is not doubled (no "more better")', 'Capitals and end marks are correct'] },
    ];

    LA.register({
        course: 'grammar',
        id: 8,
        goals: [
            'Find <b>adjectives</b> and tell whether they say <b>what kind</b>, <b>how many</b> or <b>which one</b>.',
            'Choose <b>a</b> or <b>an</b> by the first <b>sound</b>, and use <b>this, that, these, those</b> (never "them books").',
            'Compare with <b>-er/-est</b>, <b>more/most</b> and the irregulars <b>good, bad, many, little, far</b> — and never double-compare.',
            'Capitalize proper adjectives and put a comma between equal adjectives.',
            'Put two or three adjectives in the natural order (opinion, size, age, color, origin, material) and choose -ed or -ing.',
        ],
        reminder: 'Adjectives tell what kind, how many, which one. "an" before a vowel SOUND (an hour, a unicorn). Two things → -er / more; three or more → -est / most. Never "more taller" or "them crayons."',
        tutorial: [
            {
                h: 'What adjectives do',
                html: `<p>An <b>adjective</b> describes a noun. It answers one of three questions:</p>
                    <table><tr><th>Question</th><th>Examples</th></tr>
                    <tr><td><span class="hl1">What kind?</span></td><td>noisy, tiny, red, delicious, wooden, Mexican</td></tr>
                    <tr><td><span class="hl2">How many?</span></td><td>three, twelve, several, many, few, some, both</td></tr>
                    <tr><td><span class="hl3">Which one?</span></td><td>this, that, these, those, first, last, second</td></tr></table>
                    <div class="la-model"><span class="hl2">Three</span> <span class="hl1">noisy</span> crows sat on <span class="hl3">that</span> fence.</div>
                    <p>Most adjectives come <b>right before</b> the noun. Some come <b>after a linking verb</b> (is, seems, looks, tastes) and still describe the subject:</p>
                    <ul><li>The <b>hungry</b> puppy… (before the noun)</li><li>The puppy seems <b>hungry</b>. (after a linking verb — it describes <i>puppy</i>)</li></ul>
                    <div class="la-tip"><b>Adjective test:</b> can the word fit in "the ___ thing" or "It is very ___"? "The <i>tiny</i> thing" ✓ — <i>tiny</i> is an adjective.</div>`,
            },
            {
                h: 'Articles: a, an, the',
                html: `<p><b>A</b>, <b>an</b> and <b>the</b> are special adjectives called <b>articles</b>. Use <b>the</b> for a particular thing. Use <b>a</b> or <b>an</b> for any one thing.</p>
                    <div class="la-rule">a before a consonant <b>sound</b> · an before a vowel <b>sound</b></div>
                    <p>It is the <b>sound</b> that counts, not the letter — and only the sound of the word <b>right after</b> the article.</p>
                    <table><tr><th>an (vowel sound)</th><th>a (consonant sound)</th></tr>
                    <tr><td>an apple, an egg, an owl, an umbrella</td><td>a banana, a kite, a horse</td></tr>
                    <tr><td>an <b>h</b>our, an <b>h</b>onest answer (silent h)</td><td>a <b>u</b>nicorn, a <b>u</b>niform (say "yoo")</td></tr>
                    <tr><td>an <b>X</b>-ray (say "ex")</td><td>a <b>o</b>ne-way street (say "wun")</td></tr>
                    <tr><td>an <b>o</b>ld map</td><td>a <b>b</b>ig apple (the next word is <i>big</i>!)</td></tr></table>
                    <div class="la-tip">Say it both ways. "A apple" makes your mouth stop and bump — <i>an</i> makes it flow.</div>`,
            },
            {
                h: 'This, that, these, those',
                html: `<p>These four adjectives point to <b>which one</b>. Choose by <b>how many</b> and <b>how near</b>.</p>
                    <table><tr><th></th><th>One</th><th>More than one</th></tr>
                    <tr><td><b>Near</b> (here)</td><td>this book</td><td>these books</td></tr>
                    <tr><td><b>Far</b> (there)</td><td>that book</td><td>those books</td></tr></table>
                    <div class="la-warn"><b>Never use "them" before a noun.</b> "<s>Hand me them crayons</s>" → "Hand me <b>those</b> crayons."
                    <i>Them</i> is a pronoun; it can stand alone ("Hand me <i>them</i>"), but it can't describe a noun.</div>
                    <div class="la-tip"><i>Thi<b>s</b></i> and <i>tha<b>t</b></i> are one; <i>the<b>se</b></i> and <i>tho<b>se</b></i> have more letters — for more things.</div>`,
            },
            {
                h: 'Proper adjectives',
                html: `<p>A <b>proper adjective</b> is made from a proper noun — usually a place or a people. Like proper nouns, it starts with a <b>capital letter</b>.</p>
                    <table><tr><th>Proper noun</th><th>Proper adjective</th></tr>
                    <tr><td>Mexico</td><td><b>M</b>exican food</td></tr><tr><td>Japan</td><td><b>J</b>apanese kites</td></tr>
                    <tr><td>Italy</td><td><b>I</b>talian music</td></tr><tr><td>Canada</td><td>the <b>C</b>anadian flag</td></tr>
                    <tr><td>Hawaii</td><td><b>H</b>awaiian shirt</td></tr></table>
                    <div class="la-warn">The capital stays even in the middle of a sentence: "We ate delicious <b>M</b>exican tacos," not "<s>mexican</s>."</div>`,
            },
            {
                h: 'Comparing with -er and -est',
                html: `<p>Adjectives change form to compare.</p>
                    <div class="la-rule">Two things → <b>-er</b> (comparative) · Three or more → <b>-est</b> (superlative)</div>
                    <ul><li>A giraffe is <b>taller</b> than a zebra. (two animals)</li><li>The giraffe is the <b>tallest</b> animal at the zoo. (all the animals)</li></ul>
                    <p>Use the spelling rules you already know:</p>
                    <table><tr><th>Rule</th><th>Examples</th></tr>
                    <tr><td>Just add</td><td>tall → taller → tallest; cold → colder → coldest</td></tr>
                    <tr><td>Ends in e: add -r, -st</td><td>nice → nicer → nicest; large → larger → largest</td></tr>
                    <tr><td>One short vowel + one consonant: double</td><td>big → bigger → biggest; hot → hotter → hottest</td></tr>
                    <tr><td>Consonant + y: y → i</td><td>happy → happier → happiest; dry → drier → driest</td></tr></table>
                    <div class="la-tip"><b>Clue words:</b> <i>than</i> usually means two things → -er. <i>the … of all / in the world / ever</i> means many → -est.</div>`,
            },
            {
                h: 'More and most; irregular adjectives',
                html: `<p>Long adjectives sound clumsy with -er and -est (<s>beautifuller</s>). Use <b>more</b> and <b>most</b> instead:</p>
                    <ul><li>Most words with <b>three or more syllables</b>: beautiful → more beautiful → most beautiful</li>
                    <li>Most <b>two-syllable</b> words that don't end in y: careful → more careful; famous → most famous</li>
                    <li>Two-syllable words ending in <b>y</b> use -ier/-iest: funny → funnier → funniest</li></ul>
                    <p>A few adjectives are <b>irregular</b> — learn them by heart:</p>
                    <table><tr><th>Adjective</th><th>Two things</th><th>Three or more</th></tr>
                    <tr><td>good</td><td>better</td><td>best</td></tr><tr><td>bad</td><td>worse</td><td>worst</td></tr>
                    <tr><td>many / much</td><td>more</td><td>most</td></tr><tr><td>little (amount)</td><td>less</td><td>least</td></tr>
                    <tr><td>far</td><td>farther</td><td>farthest</td></tr></table>
                    <p><b>Comparing downward:</b> use <b>less</b> and <b>least</b> with the plain adjective: less noisy → least noisy (never "<s>less noisier</s>").</p>
                    <div class="la-tip"><b>Three more comparing rules:</b><ul>
                    <li><b>Some adjectives cannot be compared</b> — unique, perfect, final, dead: not "<s>more unique</s>."</li>
                    <li><b>Use <i>other</i> or <i>else</i></b> when you compare with the rest of a group: "Kai is taller than any <b>other</b> boy in his class." (He cannot be taller than himself!)</li>
                    <li><b>Compare like with like:</b> "My bike is newer than <b>Sam’s</b>" (Sam’s bike), not "than Sam."</li></ul>
                    Notes: <i>farther</i> is for real distance (farther down the road); <i>further</i> often means "more" (further questions). <i>Elder/eldest</i> are used for people in a family: my <i>eldest</i> sister.</div>
                    <div class="la-warn"><b>Never double-compare:</b> <s>more taller</s> → taller; <s>most kindest</s> → kindest; <s>more better</s> → better.
                    And never use a superlative for two things: "the <s>best</s> <b>better</b> of the two."</div>`,
            },
            {
                h: 'Two adjectives in a row: comma or no comma?',
                html: `<p>When two adjectives describe a noun <b>equally</b>, separate them with a comma: <i>a cold<b>,</b> rainy day</i>.
                    When they don't, use no comma: <i>a big red balloon</i>.</p>
                    <div class="la-key"><b>Two tests:</b> (1) Put <b>and</b> between them. (2) Switch their order. If <b>both</b> still sound right, use a comma.</div>
                    <table><tr><th>Phrase</th><th>"and" test</th><th>Switch test</th><th>Comma?</th></tr>
                    <tr><td>a cold rainy day</td><td>a cold and rainy day ✓</td><td>a rainy cold day ✓</td><td><b>a cold, rainy day</b></td></tr>
                    <tr><td>a big red balloon</td><td>a big and red balloon ✗</td><td>a red big balloon ✗</td><td><b>a big red balloon</b></td></tr></table>
                    <div class="la-tip"><b>Order tie-in:</b> adjectives from <b>different</b> groups in the order chart (size + color: <i>a big red ball</i>) usually take <b>no</b> comma.
                    Two adjectives from the <b>same</b> group — often two opinions — take a comma: <i>a kind, funny teacher</i>.</div>`,
            },
            {
                h: 'Adjectives in order',
                html: `<p>When two or three adjectives come before a noun, English speakers line them up in a set order. You already hear it: "a red big ball" sounds wrong!</p>
                    <table><tr><th>1 number</th><th>2 opinion</th><th>3 size</th><th>4 age</th><th>5 shape</th><th>6 color</th><th>7 origin</th><th>8 material</th><th>noun</th></tr>
                    <tr><td>three</td><td>lovely</td><td>little</td><td>old</td><td>round</td><td>brown</td><td>French</td><td>wooden</td><td>boxes</td></tr></table>
                    <div class="la-key"><b>Memory trick:</b> "<b>N</b>ine <b>O</b>ld <b>S</b>ailors <b>A</b>te <b>S</b>ix <b>C</b>runchy <b>O</b>range <b>M</b>uffins" — Number, Opinion, Size, Age, Shape, Color, Origin, Material.</div>
                    <ul><li>a <b>big red</b> balloon (size → color), not <s>a red big balloon</s></li>
                    <li>a <b>new blue wool</b> sweater (age → color → material)</li>
                    <li>a <b>beautiful old stone</b> bridge (opinion → age → material)</li></ul>
                    <p>Nobody writes all eight at once — two or three is plenty. Remember to choose <i>a</i> or <i>an</i> for the <b>first</b> adjective: <i>an old stone bridge</i>.</p>
                    <p><b>Nouns as adjectives.</b> A noun can describe another noun and goes right next to it: a <b>school</b> bus, an <b>apple</b> pie, a <b>soccer</b> ball — a <i>big yellow</i> <b>school</b> bus.</p>
                    <div class="la-cols"><div><h4>-ed = how someone FEELS</h4><p>I was <b>bored</b>. The kids were <b>excited</b>.</p></div>
                    <div><h4>-ing = what CAUSES the feeling</h4><p>The movie was <b>boring</b>. The game was <b>exciting</b>.</p></div></div>
                    <div class="la-warn"><b>this kind / these kinds:</b> say <i>this <b>kind</b> of apple</i> or <i>these <b>kinds</b> of apples</i> — never "<s>these kind</s>."</div>`,
            },
            {
                h: 'Putting it together: adjective checklist',
                html: `<ol><li><b>Choose vivid adjectives.</b> <i>Nice</i> and <i>good</i> are tired — try <i>cozy, delicious, brave</i>.</li>
                    <li><b>a or an?</b> Say the next word. Vowel sound → an.</li>
                    <li><b>this/that/these/those?</b> One or more? Near or far? Never "them" + noun.</li>
                    <li><b>Comparing?</b> Count: two → -er/more; three or more → -est/most. Irregular? good/better/best, bad/worse/worst.</li>
                    <li><b>Spelling?</b> Double (bigger), drop e (nicer), y → i (happier).</li>
                    <li><b>Proper adjective?</b> Capital letter. <b>Two adjectives?</b> Use the and/switch tests for a comma.</li></ol>
                    <div class="la-model">Of the two trails, the river trail is <b>longer</b>, but it is also the <b>most beautiful</b> hike in the whole park. We walked it on
                    a <b>cool, breezy</b> morning and saw <b>an</b> eagle, <b>three</b> deer and <b>a</b> huge <b>orange</b> butterfly. <b>That</b> hike was the <b>best</b> part of our trip!</div>`,
            },
        ],
        summary: [
            { topic: 'Adjectives', points: ['Tell what kind, how many, which one', 'Before a noun or after a linking verb', 'Proper adjectives get a capital: Mexican'] },
            { topic: 'Articles & pointers', points: ['an + vowel sound: an hour, an owl', 'a + consonant sound: a unicorn, a one-way street', 'this/these (near), that/those (far); never "them" + noun'] },
            { topic: 'Comparing', points: ['Two → -er / more; three+ → -est / most', 'bigger, nicer, happier (spelling rules)', 'good/better/best, bad/worse/worst, far/farther/farthest'] },
            { topic: 'Watch out', points: ['No double comparing: more taller, most kindest', 'better (not best) of two; taller than any OTHER boy', 'Comma between equal adjectives: a cold, rainy day', 'Order: number, opinion, size, age, shape, color, origin, material — a big red balloon', 'bored (feel) / boring (cause); these kinds'] },
        ],
        examples: [
            { title: 'Find the adjectives', q: 'Find the adjectives and tell what each one tells: "Three noisy crows sat on that fence."', steps: ['Look at each noun and the words describing it: <i>crows</i>, <i>fence</i>.', '<i>Three</i> tells how many crows; <i>noisy</i> tells what kind.', '<i>That</i> tells which fence.'], answer: '<b>Three</b> (how many), <b>noisy</b> (what kind), <b>that</b> (which one)' },
            { title: 'a or an?', q: 'Write a or an: ___ hour, ___ unicorn.', steps: ['Say <i>hour</i>: the h is silent, so it starts with the vowel sound "ow" → <i>an</i>.', 'Say <i>unicorn</i>: it starts with "yoo," a consonant (y) sound → <i>a</i>.', 'Listen to the sound, not the letter.'], answer: '<b>an</b> hour, <b>a</b> unicorn' },
            { title: 'Two or more?', q: 'Choose: "Ana is (taller / tallest) than her brother."', steps: ['How many people are compared? Two: Ana and her brother.', 'The clue word <i>than</i> also means two.', 'Two things → -er.'], answer: 'Ana is <b>taller</b> than her brother.' },
            { title: 'Spelling the -est form', q: 'Write the superlative of <b>big</b> and of <b>happy</b>.', steps: ['<i>big</i>: one short vowel + one consonant → double the g → <i>biggest</i>.', '<i>happy</i>: consonant + y → change y to i → <i>happiest</i>.'], answer: '<b>biggest, happiest</b>' },
            { title: 'Long words', q: 'Fill in <b>beautiful</b>: "That was the ___ sunset I have ever seen."', steps: ['<i>Ever seen</i> means all sunsets → superlative.', '<i>beautiful</i> has three syllables → use <i>most</i>, not -est.'], answer: 'the <b>most beautiful</b> sunset' },
            { title: 'Irregular', q: 'Fix: "That was the baddest storm of the year."', steps: ['<i>bad</i> is irregular: bad → worse → worst.', 'All the storms of the year = three or more → superlative.'], answer: 'That was the <b>worst</b> storm of the year.' },
            { title: 'Adjective order', q: 'Put in order: a (wool, new, blue) sweater', steps: ['Sort the words: <i>new</i> = age, <i>blue</i> = color, <i>wool</i> = material.', 'The order chart says age → color → material.', 'Check the article: <i>new</i> starts with a consonant sound → <i>a</i>.'], answer: '<b>a new blue wool sweater</b>' },
            { title: 'Compare with "other"', q: 'Which is correct? (a) "Jupiter is bigger than any planet." (b) "Jupiter is bigger than any other planet."', steps: ['Jupiter is itself a planet.', 'Sentence (a) says Jupiter is bigger than every planet — including itself, which is impossible.', 'Adding <i>other</i> leaves Jupiter out of the group.'], answer: '(b) <b>Jupiter is bigger than any other planet.</b>' },
            { title: 'Combine with adjectives', q: 'Combine: "We saw a turtle. It was tiny. It was green."', steps: ['Move both adjectives in front of the noun: <i>tiny green turtle</i>.', 'Test for a comma: "tiny and green turtle" sounds odd, "green tiny turtle" is wrong → no comma.'], answer: '<b>We saw a tiny green turtle.</b>' },
        ],
        practice: [
            {
                id: 'find-adj', name: 'Find the adjectives', level: 1,
                directions: 'Write all the adjectives in each sentence, separated by commas. Do not count a, an or the.',
                gen: LA.fromBank(TAGGED, s => {
                    const { plain, words } = parseTagged(s);
                    return {
                        topic: 'tag-' + TAGGED.indexOf(s),
                        q: `${plain} <i>(${words.length} adjective${words.length > 1 ? 's' : ''})</i>`,
                        ans: LA.set(words.map(x => x.w)),
                        hint: 'Find each noun. Then look for words that tell what kind, how many or which one — before the noun or after a linking verb like is, looks, seems.',
                        sol: words.map(x => `<b>${x.w}</b> (${TELLS[x.k]})`).join(', ') + '.',
                    };
                }),
            },
            {
                id: 'adj-tells', name: 'What does it tell?', level: 1,
                directions: 'What does the underlined adjective tell? Circle the letter.',
                gen(rng) {
                    const s = rng.pick(TAGGED);
                    const { words } = parseTagged(s);
                    const i = rng.int(0, words.length - 1);
                    const { w, k } = words[i];
                    return {
                        q: showTagged(s, i), topic: 'tag-' + TAGGED.indexOf(s),
                        ans: LA.mc(null, TELLS[k], ['what kind', 'how many', 'which one'], { keepOrder: true }),
                        hint: 'Ask the three questions: What kind? How many? Which one?',
                        sol: k === 'w' ? `<i>${w}</i> describes what the thing is like → <b>what kind</b>.` : k === 'n' ? `<i>${w}</i> tells a number or amount → <b>how many</b>.` : `<i>${w}</i> points out a particular one → <b>which one</b>.`,
                    };
                },
            },
            {
                id: 'a-an', name: 'a or an?', level: 1,
                directions: 'Write a or an.',
                gen: LA.fromBank(AAN, ([w, art, note]) => ({
                    q: `${LA.blank} ${w}`,
                    ans: LA.text(art),
                    hint: 'Say the word right after the blank out loud. Does it start with a vowel sound or a consonant sound?',
                    sol: note ? `<b>${art} ${w}</b>. ${note}` : `<b>${art} ${w}</b>: <i>${w.split(' ')[0]}</i> starts with a ${art === 'an' ? 'vowel' : 'consonant'} sound.`,
                })),
            },
            {
                id: 'order-choose', name: 'Adjectives in order', level: 1,
                directions: 'Which phrase has the adjectives in the natural English order? Circle the letter.',
                gen(rng) {
                    const e = rng.pick(ORDER);
                    const [d, adjs, noun, cats] = e;
                    const right = phrase(d, adjs, noun);
                    const wrong = rng.sample(perms(adjs).slice(1).map(p => phrase(d, p, noun)), adjs.length === 2 ? 1 : 2);
                    return {
                        topic: 'ord-' + ORDER.indexOf(e),
                        q: 'Which sounds right?', ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'Remember the order: number → opinion → size → age → shape → color → origin → material → noun.',
                        sol: `<b>${right}</b> — ${cats}.`,
                    };
                },
            },
            {
                id: 'ed-ing', name: '-ed or -ing?', level: 1,
                directions: 'Choose the adjective that fits. Does it describe how someone FEELS (-ed) or what CAUSES the feeling (-ing)?',
                gen(rng) {
                    const e = rng.pick(EDING);
                    const [sent, right, wrong] = e;
                    return {
                        q: blankIn(sent), ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Is the word describing a person or animal who has the feeling, or the thing that gives people the feeling?',
                        sol: /ed$/.test(right) ? `<b>${right}</b> — it tells how someone <b>feels</b>, so it ends in -ed.` : `<b>${right}</b> — it describes the thing that <b>causes</b> the feeling, so it ends in -ing.`,
                    };
                },
            },
            {
                id: 'compare-write', name: 'Write the forms', level: 2,
                directions: 'Write the comparative (two things) and the superlative (three or more), separated by a comma.',
                gen(rng) {
                    const a = rng.pick(Object.keys(ADJ));
                    const [c, s, r] = ADJ[a];
                    return {
                        q: `${b(a === 'little' ? 'little (amount)' : a)} → ___ → ___`, topic: 'cmp-' + a,
                        ans: LA.seq([c, s]),
                        hint: r === 'irr' ? 'This one is irregular — it changes completely.' : 'Is it short or long? Does it end in e, in consonant + y, or in one vowel + one consonant?',
                        sol: `${a} → <b>${c}</b> → <b>${s}</b>. ${RULE_WHY[r](a)}`,
                    };
                },
            },
            {
                id: 'compare-choose', name: 'Choose the right form', level: 2,
                directions: 'Choose the correct adjective. Is the sentence comparing two things, or three or more?',
                gen(rng) {
                    const [a, cs, ss] = rng.pick(CMP);
                    const two = rng.bool();
                    const [c, s] = ADJ[a];
                    const right = two ? c : s;
                    const wrong = rng.sample(two ? wrongComp(a) : wrongSup(a), 2);
                    return {
                        q: blankIn(two ? cs : ss), topic: 'cmp-' + a,
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'Count the things being compared. Look for clue words: "than" (two) or "the … in the world / of all / ever" (many).',
                        sol: `${two ? 'Two things are compared' : 'Three or more things are compared'} → <b>${right}</b>. ${RULE_WHY[ADJ[a][2]](a)}`,
                    };
                },
            },
            {
                id: 'compare-fill', name: 'Write the comparing word', level: 2,
                directions: 'Write the correct form of the adjective in ( ).',
                gen(rng) {
                    const [a, cs, ss] = rng.pick(CMP);
                    const two = rng.bool();
                    const right = ADJ[a][two ? 0 : 1];
                    const accept = a === 'far' ? [right, two ? 'further' : 'furthest'] : [right];
                    return {
                        q: (two ? cs : ss).replace('___', `${LA.blank} (${a})`), topic: 'cmp-' + a,
                        ans: LA.text(right, accept),
                        hint: 'Two things or more than two? Then check: -er/-est, more/most, or an irregular form?',
                        sol: `${two ? 'Two things → comparative' : 'Three or more → superlative'}: <b>${right}</b>. ${RULE_WHY[ADJ[a][2]](a)}`,
                    };
                },
            },
            {
                id: 'this-that', name: 'this, that, these, those', level: 2,
                directions: 'Choose the correct word. One or more than one? Near or far?',
                gen: LA.fromBank(DEMO, ([s, right, wrong], rng) => ({
                    q: blankIn(s),
                    ans: LA.mc(rng, right, wrong, { inline: true }),
                    hint: 'Is the noun one thing or more? Is it close (here) or far away (there)? And remember: "them" never goes before a noun.',
                    sol: `${cap(DEMO_WHY[right.toLowerCase()])}.${wrong.some(w => /^them$/i.test(w)) ? ' (<i>Them</i> can never go before a noun.)' : ''}`,
                })),
            },
            {
                id: 'proper-adj', name: 'Proper adjectives', level: 2,
                directions: 'Write the proper adjective. Remember the capital letter!',
                gen(rng) {
                    const [place, adj] = rng.pick(PROPER);
                    const noun = rng.pick(PROPER_NOUNS);
                    return {
                        q: `${noun} from <b>${place}</b> → ${LA.blank} ${noun}`,
                        ans: LA.text(adj, [adj], { exact: true, lines: 1 }),
                        hint: 'Think: what do we call things from this place? A proper adjective keeps the capital letter.',
                        sol: `${cap(noun)} from ${place} ${/^(food|music|cooking)$/.test(noun) ? 'is' : 'are'} <b>${adj}</b> ${noun}. It comes from a proper noun, so it starts with a capital.`,
                    };
                },
            },
            {
                id: 'order-write', name: 'Put the adjectives in order', level: 2,
                directions: 'Write the adjectives in ( ) in the natural order. You may write only the adjectives or the whole phrase.',
                gen(rng) {
                    const e = rng.pick(ORDER.filter(x => x[1].length === 3).concat(rng.bool(0.4) ? ORDER : []));
                    const [d, adjs, noun, cats] = e;
                    const mixed = rng.shuffle(adjs);
                    if (mixed.join() === adjs.join()) mixed.reverse();
                    const det = detFor(d, adjs);
                    const right = adjs.join(' ');
                    return {
                        topic: 'ord-' + ORDER.indexOf(e),
                        q: `(${mixed.join(', ')}) → ${d === 'a' || d === 'an' ? 'a/an' : d} ${LA.blank} ${noun}`,
                        ans: LA.text(`${det} ${right} ${noun}`, [right, `${det} ${right} ${noun}`, `${right} ${noun}`]),
                        hint: 'Sort the words by kind: opinion? size? age? shape? color? where from? made of? Then line them up in that order.',
                        sol: `<b>${det} ${right} ${noun}</b> — ${cats}.${d === 'a' || d === 'an' ? ` (The article fits the first adjective: <i>${det}</i> ${adjs[0]}.)` : ''}`,
                    };
                },
            },
            {
                id: 'fix-adj', name: 'Fix the adjective', level: 3,
                directions: 'Each sentence has one adjective or article mistake. Rewrite the sentence correctly.',
                gen(rng) {
                    if (rng.bool(0.35)) {
                        const [w, r, why] = rng.pick(FIX);
                        return { q: `"${w}"`, ans: LA.rewrite(r), hint: 'Check a/an, this/that/these/those, and every comparing word.', sol: `${r} ${why}` };
                    }
                    const [a, cs, ss] = rng.pick(CMP);
                    const two = rng.bool();
                    const [c, s, r] = ADJ[a];
                    const right = two ? c : s;
                    const bad = rng.pick(two ? wrongComp(a) : wrongSup(a));
                    const sent = two ? cs : ss;
                    const fixd = sent.replace('___', right);
                    return {
                        q: `"${sent.replace('___', bad)}"`, topic: 'cmp-' + a,
                        ans: LA.rewrite(fixd, a === 'far' ? [fixd, sent.replace('___', two ? 'further' : 'furthest')] : [fixd]),
                        hint: 'Is the sentence comparing two things or more? Is the comparing word spelled and formed correctly?',
                        sol: `${fixd} — ${two ? 'two things → comparative' : 'three or more → superlative'} <b>${right}</b>, not <i>${bad}</i>. ${RULE_WHY[r](a)}`,
                    };
                },
            },
            {
                id: 'compare-more', name: 'Comparing: tricky cases', level: 3,
                directions: 'Which sentence is correct? Circle the letter.',
                gen(rng) {
                    const e = rng.pick(XCMP);
                    const [right, wrong, why] = e;
                    return {
                        q: 'Which sentence is correct?', ans: LA.mc(rng, right, [wrong]),
                        hint: 'Check: Is something compared with itself? A thing with a person? less + -er? kind or kinds? Can this adjective be compared at all?',
                        sol: `<b>${right}</b> ${why}`,
                    };
                },
            },
            {
                id: 'comma-adj', name: 'Comma or no comma?', level: 3,
                directions: 'Which phrase is punctuated correctly? Use the "and" test and the switch test.',
                gen(rng) {
                    const e = rng.pick(COMMA);
                    const yes = commaPhrase(e, true), no = commaPhrase(e, false);
                    const right = e[4] ? yes : no, wrong = e[4] ? no : yes;
                    const andT = e[3] ? `${e[0]} ${e[1]} and ${e[2]} ${e[3]}` : `${e[0]} ${e[1]} and ${e[2]}`;
                    const swapT = e[3] ? `${e[0] === 'an' || e[0] === 'a' ? LA.an(e[2]) : e[0]} ${e[2]} ${e[1]} ${e[3]}` : `${e[0]} ${e[2]} ${e[1]}`;
                    return {
                        q: 'Which is correct?',
                        ans: LA.mc(rng, right, [wrong], { inline: true, exact: true }),
                        hint: 'Put "and" between the two adjectives, then switch their order. If both still sound right, the adjectives are equal and need a comma.',
                        sol: e[4] ? `"${andT}" ✓ and "${swapT}" ✓ — the adjectives are equal, so use a comma: <b>${yes}</b>.`
                            : `"${andT}" ✗ and "${swapT}" ✗ sound wrong — the adjectives are not equal, so no comma: <b>${no}</b>.`,
                    };
                },
            },
            {
                id: 'combine', name: 'Combine with adjectives', level: 3,
                directions: 'Combine the sentences into one sentence by putting the adjectives in front of the noun. Use a comma only if the adjectives are equal. Check a/an!',
                gen: LA.fromBank(COMBINE, ([s, r, alt]) => ({
                    q: s,
                    ans: LA.rewrite(r, [r, ...(alt || [])]),
                    hint: 'Move both describing words in front of the noun. Say them in the order that sounds natural (size before color, shape before material). Then check a/an and the comma tests.',
                    sol: `${r}${alt ? ' (Either order works: the adjectives are equal, so they need a comma.)' : ' The adjectives are not equal, so there is no comma.'}`,
                })),
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Rewrite each sentence correctly. The number tells how many errors to fix (capitals, end marks, articles, adjectives). A name like <i>Ms. Diaz</i> counts as one fix.',
                gen: LA.fromBank(DLR, d => {
                    const n = d.n || d.f.length;
                    return {
                        q: `<i>${d.w}</i> <b>(${n} error${n > 1 ? 's' : ''})</b>`,
                        ans: LA.rewrite(d.r, [d.r, ...(d.alt || [])]),
                        hint: 'Check capitals and the end mark, every a/an, and every comparing word (two things or more? no double comparisons?).',
                        sol: d.f.join('; ') + '.',
                    };
                }),
            },
            {
                id: 'write', name: 'Write with adjectives', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 4 }),
                    hint: 'Underline your adjectives. Check every comparing word: two things or more?',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['find-adj', 3], ['adj-tells', 3], ['a-an', 4], ['order-choose', 3], ['ed-ing', 3],
            ['compare-write', 4], ['compare-choose', 4], ['compare-fill', 4], ['this-that', 3], ['proper-adj', 2], ['order-write', 3],
            ['fix-adj', 3], ['compare-more', 2], ['comma-adj', 3], ['combine', 2], ['correct-sentence', 3], ['write', 1],
        ],
    });

    function b(s) { return `<b>${s}</b>`; }
})();
