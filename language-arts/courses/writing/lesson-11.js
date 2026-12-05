/* Writing · Step 11 · Compare & Contrast, Cause & Effect */
(function () {
    'use strict';
    const LET = 'ABCDEFG';
    // Lower-case the first word only when it is an ordinary word (keeps names like Kai or Mars).
    const COMMON = /^(The|A|An|It|Its|He|She|Her|His|They|Their|We|Our|My|I'm|Water|Spring|Heavy|Warm|Nobody|Ducks|Birds|People|Traffic|Mold|Lava|Rain|Books|Kids|School|Snow|Mom|Dad|Grandpa|Grandma)\b/;
    const lc = s => (COMMON.test(s) && !/^(Mom|Dad|Grandpa|Grandma)\b/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

    // ── Pairs to compare. A/B = sentence-start forms, a/b = mid-sentence forms, pa/pb = pronouns.
    //    diff: [what A is/does, what B is/does] (verb agrees with the subject); both: true of both.
    const PAIRS = [
        { A: 'Frogs', B: 'Toads', a: 'frogs', b: 'toads', pa: 'They', pb: 'They', pl: true,
            diff: [['have smooth, wet skin', 'have dry, bumpy skin'], ['have long back legs for leaping', 'have shorter legs for hopping'], ['usually live in or near water', 'often live farther from water, in gardens and fields'], ['lay their eggs in clumps', 'lay their eggs in long strings']],
            both: ['are amphibians', 'eat insects', 'start life as tadpoles'] },
        { A: 'Alligators', B: 'Crocodiles', a: 'alligators', b: 'crocodiles', pa: 'They', pb: 'They', pl: true,
            diff: [['have wide, U-shaped snouts', 'have narrow, V-shaped snouts'], ['live mostly in fresh water', 'can live in salt water'], ['show mostly their top teeth when their mouths are closed', 'show top and bottom teeth when their mouths are closed']],
            both: ['are reptiles', 'lay eggs', 'have powerful jaws'] },
        { A: 'Butterflies', B: 'Moths', a: 'butterflies', b: 'moths', pa: 'They', pb: 'They', pl: true,
            diff: [['usually fly during the day', 'usually fly at night'], ['have thin antennae with knobs on the ends', 'have feathery or plain antennae with no knobs'], ['usually rest with their wings folded up', 'usually rest with their wings spread flat']],
            both: ['are insects', 'have wings covered with tiny scales', 'start life as caterpillars'] },
        { A: 'The sun', B: 'The moon', a: 'the sun', b: 'the moon', pa: 'It', pb: 'It', pl: false,
            diff: [['is a star that makes its own light', 'shines by reflecting light from the sun'], ['is about 93 million miles from Earth', 'is about 239,000 miles from Earth'], ['is much bigger than Earth', 'is smaller than Earth']],
            both: ['is shaped like a ball', 'can be seen from Earth', 'seems to rise in the east and set in the west'] },
        { A: 'Earth', B: 'Mars', a: 'Earth', b: 'Mars', pa: 'It', pb: 'It', pl: false,
            diff: [['has oceans of liquid water', 'is dry and dusty, with its water frozen as ice'], ['has air that people can breathe', 'has thin air that people cannot breathe'], ['has one moon', 'has two small moons'], ['is the third planet from the sun', 'is the fourth planet from the sun']],
            both: ['is a rocky planet', 'travels around the sun', 'has seasons'] },
        { A: 'Dolphins', B: 'Sharks', a: 'dolphins', b: 'sharks', pa: 'They', pb: 'They', pl: true,
            diff: [['are mammals', 'are fish'], ['breathe air through a blowhole', 'get oxygen from the water through gills'], ['move their tails up and down to swim', 'move their tails from side to side to swim']],
            both: ['live in the ocean', 'have fins', 'use their tails to push through the water'] },
        { A: 'Honeybees', B: 'Wasps', a: 'honeybees', b: 'wasps', pa: 'They', pb: 'They', pl: true,
            diff: [['have fuzzy bodies', 'have smooth, shiny bodies'], ['feed their young pollen and nectar', 'feed their young insects they catch'], ['usually die after they sting', 'can sting again and again']],
            both: ['are insects', 'have six legs', 'have four wings'] },
        { A: 'Soccer', B: 'Basketball', a: 'soccer', b: 'basketball', pa: 'It', pb: 'It', pl: false,
            diff: [['is played on a large grass field', 'is played on a wooden court'], ['is played mostly with the feet', 'is played with the hands'], ['has 11 players on each team on the field', 'has 5 players on each team on the court'], ['gives one point for each goal', 'gives two or three points for most baskets']],
            both: ['is a team sport', 'uses a round ball', 'has a goal at each end'] },
        { A: 'Deserts', B: 'Tropical rain forests', a: 'deserts', b: 'tropical rain forests', pa: 'They', pb: 'They', pl: true,
            diff: [['get very little rain', 'get rain almost every day'], ['have few trees', 'are crowded with tall trees'], ['can be hot by day and cold at night', 'stay warm and wet all year']],
            both: ['are home to plants and animals that are suited to them', 'are found on several continents'] },
        { A: 'Books', B: 'Movies', a: 'books', b: 'movies', pa: 'They', pb: 'They', pl: true,
            diff: [['tell a story with words on a page', 'tell a story with pictures and sound on a screen'], ['let you imagine how the characters look', 'show you how the characters look'], ['can take days to finish', 'usually last about two hours']],
            both: ['tell stories', 'have characters and a plot', 'can be funny, sad, or exciting'] },
        { A: 'Summer', B: 'Winter', a: 'summer', b: 'winter', pa: 'It', pb: 'It', pl: false,
            diff: [['has long days and short nights', 'has short days and long nights'], ['is usually the hottest season', 'is usually the coldest season'], ['comes in June, July, and August in the United States', 'comes in December, January, and February in the United States']],
            both: ['is one of the four seasons', 'lasts about three months'] },
        { A: 'Pencils', B: 'Pens', a: 'pencils', b: 'pens', pa: 'They', pb: 'They', pl: true,
            diff: [['make marks that can be erased', 'make marks that usually cannot be erased'], ['write with graphite', 'write with ink'], ['need to be sharpened', 'never need to be sharpened']],
            both: ['are used for writing', 'fit easily in your hand', 'can be used for drawing'] },
        { A: 'Oceans', B: 'Lakes', a: 'oceans', b: 'lakes', pa: 'They', pb: 'They', pl: true,
            diff: [['are made of salt water', 'are usually made of fresh water'], ['are huge and connected to each other', 'are smaller and surrounded by land'], ['have strong tides caused by the moon', 'have no tides you can notice']],
            both: ['are bodies of water', 'are home to fish and plants'] },
    ];
    const pName = (p, side) => (side === 'a' ? p.A : p.B);
    const sent = (subj, pred) => `${subj} ${pred}.`;

    // ── Signal words in sentences: [sentence with the word in <b>, word, kind] ──
    const CMP = 'Compare (alike)', CON = 'Contrast (different)', CE = 'Cause and effect';
    const SIG = [
        ['Frogs and toads <b>both</b> eat insects.', 'both', CMP],
        ['Maya plays the violin. Her sister <b>also</b> plays the violin.', 'also', CMP],
        ['Owls hunt at night. <b>Similarly</b>, bats look for food after dark.', 'Similarly', CMP],
        ['Dolphins breathe air. <b>Likewise</b>, whales must swim to the surface to breathe.', 'Likewise', CMP],
        ['<b>Just like</b> her mother, Rosa loves to garden.', 'Just like', CMP],
        ['Bees live in large groups. Ants live in large groups, <b>too</b>.', 'too', CMP],
        ['Ana’s bike is red, <b>the same as</b> mine.', 'the same as', CMP],
        ['<b>In the same way</b> that roots hold a plant in place, an anchor holds a boat still.', 'In the same way', CMP],
        ['Penguins have feathers, <b>as do</b> all other birds.', 'as do', CMP],
        ['A tiger hunts alone. <b>Like</b> the tiger, the leopard hunts by itself.', 'Like', CMP],
        ['Mars has seasons, <b>just as</b> Earth does.', 'just as', CMP],
        ['Lemons are sour. <b>However</b>, strawberries are sweet.', 'However', CON],
        ['<b>Unlike</b> frogs, toads have dry, bumpy skin.', 'Unlike', CON],
        ['City streets are noisy. <b>On the other hand</b>, country roads are quiet.', 'On the other hand', CON],
        ['Cats often like to be alone, <b>whereas</b> dogs usually want company.', 'whereas', CON],
        ['Summer days are long. <b>In contrast</b>, winter days are short.', 'In contrast', CON],
        ['We did not take the bus. <b>Instead</b>, we walked to school.', 'Instead', CON],
        ['<b>Although</b> the test was hard, Leo finished it on time.', 'Although', CON],
        ['The puppy is tiny, <b>yet</b> it barks loudly.', 'yet', CON],
        ['Mars is very <b>different from</b> Earth.', 'different from', CON],
        ['My brother loves spicy food, <b>but</b> I like mild food.', 'but', CON],
        ['Sharks have gills, <b>while</b> dolphins have lungs.', 'while', CON],
        ['<b>Even though</b> it was raining, the game went on.', 'Even though', CON],
        ['The road was icy, <b>so</b> school started late.', 'so', CE],
        ['We stayed inside <b>because</b> it was raining.', 'because', CE],
        ['The plant got no water. <b>As a result</b>, its leaves turned brown.', 'As a result', CE],
        ['The bridge was closed. <b>Therefore</b>, we took the long way home.', 'Therefore', CE],
        ['<b>Since</b> the store was out of milk, we bought juice.', 'Since', CE],
        ['The game was canceled <b>due to</b> heavy rain.', 'due to', CE],
        ['The trail is steep. <b>For this reason</b>, hikers should wear good boots.', 'For this reason', CE],
        ['Ben forgot his lunch. <b>Consequently</b>, he was hungry all afternoon.', 'Consequently', CE],
        ['A fallen tree <b>caused</b> the power to go out.', 'caused', CE],
        ['Practicing every day <b>led to</b> a better piano recital.', 'led to', CE],
        ['<b>If</b> you heat ice, <b>then</b> it melts.', 'If … then', CE],
        ['The ice cream melted <b>because of</b> the hot sun.', 'because of', CE],
        ['Water expands when it freezes. <b>That is why</b> frozen pipes can burst.', 'That is why', CE],
        ['Bears eat a lot in the fall. <b>Similarly</b>, squirrels store up food before winter.', 'Similarly', CMP],
        ['Kim is good at math, and her twin is <b>also</b> good at math.', 'also', CMP],
        ['Gold is a metal. <b>However</b>, wood is not.', 'However', CON],
        ['<b>Unlike</b> a pencil, a crayon cannot be sharpened easily.', 'Unlike', CON],
        ['Our team practiced hard, <b>so</b> we were ready for the big game.', 'so', CE],
        ['The baby cried <b>because</b> she was hungry.', 'because', CE],
        ['Robins build nests in trees. Blue jays <b>also</b> nest in trees.', 'also', CMP],
        ['<b>Like</b> spiders, scorpions have eight legs.', 'Like', CMP],
        ['Whales feed milk to their babies. <b>Similarly</b>, bats nurse their young.', 'Similarly', CMP],
        ['<b>Both</b> my dad and my uncle grew up in Texas.', 'Both', CMP],
        ['A violin has strings. A guitar has strings, <b>too</b>.', 'too', CMP],
        ['Snow and hail are <b>alike</b> in one way: both are made of frozen water.', 'alike', CMP],
        ['Cheetahs have spotted coats. <b>In the same way</b>, leopards are covered in spots.', 'In the same way', CMP],
        ['The moon has almost no air. <b>Likewise</b>, Mercury has almost no air.', 'Likewise', CMP],
        ['Lucas has curly hair, <b>just like</b> his grandfather.', 'just like', CMP],
        ['Apples grow on trees. <b>In contrast</b>, strawberries grow on low plants.', 'In contrast', CON],
        ['Toads have dry skin, <b>but</b> frogs have wet skin.', 'but', CON],
        ['<b>Unlike</b> his brother, Omar loves to swim.', 'Unlike', CON],
        ['A turtle moves slowly, <b>while</b> a rabbit runs fast.', 'while', CON],
        ['Many birds fly south for the winter. <b>On the other hand</b>, cardinals stay all year.', 'On the other hand', CON],
        ['Gina likes to read mysteries, <b>whereas</b> Ben prefers comics.', 'whereas', CON],
        ['Ostriches have wings. <b>However</b>, they cannot fly.', 'However', CON],
        ['<b>Although</b> penguins are birds, they cannot fly.', 'Although', CON],
        ['The roads were flooded. <b>As a result</b>, many stores closed early.', 'As a result', CE],
        ['Plants lean toward the window <b>because</b> they grow toward the light.', 'because', CE],
        ['Noah lost his library card, <b>so</b> he had to get a new one.', 'so', CE],
        ['<b>Since</b> the movie started at noon, we ate an early lunch.', 'Since', CE],
        ['The heavy snow <b>caused</b> the roof of the shed to sag.', 'caused', CE],
        ['The puppy chewed through the cord. <b>Therefore</b>, the lamp no longer works.', 'Therefore', CE],
        ['The flight was delayed <b>due to</b> thick fog.', 'due to', CE],
        ['Reading every night <b>led to</b> a bigger vocabulary for Mia.', 'led to', CE],
    ];

    // ── Cause → effect pairs (simple past; lower-case first letter unless a name) ──
    const CEP = [
        ['it rained all night', 'the soccer field was muddy'], ['the power went out', 'we ate dinner by candlelight'],
        ['Maya practiced her lines every day', 'she knew her part perfectly'], ['the puppy chewed my sneaker', 'the sneaker had a hole in it'],
        ['the river flooded', 'the road by the bridge was closed'], ['we forgot to water the plant', 'its leaves drooped'],
        ['the wind blew hard', 'my kite flew high above the trees'], ['Leo left his ice cream in the sun', 'it melted into a puddle'],
        ['the bus had a flat tire', 'we were late for school'], ['the class raised money at the bake sale', 'they bought new books for the library'],
        ['a tree fell across the road', 'traffic stopped for an hour'], ['the oven was too hot', 'the cookies burned'],
        ['Grandma lost her glasses', 'she could not read the recipe'], ['it snowed ten inches', 'school was canceled'],
        ['the baby was tired', 'she fell asleep in her car seat'], ['I stayed up too late', 'I was sleepy in class'],
        ['the lake froze solid', 'we went ice skating'], ['Sam studied his spelling words', 'he spelled every word right on the test'],
        ['the dog heard thunder', 'it hid under the bed'], ['the milk sat out all night', 'it turned sour'],
        ['our car ran out of gas', 'we had to walk to the gas station'], ['the sun came out', 'the snow began to melt'],
        ['Ava spilled juice on the floor', 'the floor was sticky'], ['the alarm clock did not ring', 'Nora overslept'],
        ['the cat knocked over the vase', 'water spilled all over the table'], ['Ella wore rain boots', 'her feet stayed dry'],
        ['the earthquake shook the house', 'books fell off the shelves'], ['the summer was very dry', 'the corn did not grow tall'],
        ['we planted trees along the street', 'the sidewalk was shady'], ['Jamal broke his arm', 'he could not play baseball for a month'],
        ['the boat had a hole in it', 'water leaked inside'], ['the movie was sold out', 'we went to the park instead'],
        ['the coach blew the whistle', 'the players stopped running'], ['the balloon touched the cactus', 'it popped'],
        ['the classroom was noisy', 'Ms. Ortiz could not hear the question'], ['the road was icy', 'the cars drove slowly'],
        ['we left the window open', 'rain soaked the curtains'], ['Rosa trained for months', 'she finished the marathon'],
        ['the bread sat out for a week', 'mold grew on it'], ['the toddler dropped the glass', 'it shattered on the floor'],
        ['the ice cream truck played its song', 'kids lined up at the curb'], ['the volcano erupted', 'lava flowed down the mountain'],
        ['the library got new computers', 'more students came to use them'], ['Dad burned the toast', 'the smoke alarm went off'],
    ];
    const capS = s => s.charAt(0).toUpperCase() + s.slice(1);
    const pronounEffect = e => /^(it|its|she|he|they|her|his|I)\b/.test(e);
    // Ways to write a cause-effect sentence. Each returns the sentence.
    const CE_FORMS = [
        { id: 'because2', ok: e => !pronounEffect(e), f: (c, e) => `${capS(e)} because ${c}.` },
        { id: 'because1', ok: () => true, f: (c, e) => `Because ${c}, ${e}.` },
        { id: 'so', ok: () => true, f: (c, e) => `${capS(c)}, so ${e}.` },
        { id: 'result', ok: () => true, f: (c, e) => `${capS(c)}. As a result, ${e}.` },
        { id: 'since', ok: () => true, f: (c, e) => `Since ${c}, ${e}.` },
    ];

    // ── Cause-and-effect chains (each event causes the next) ──
    const CHAINS = [
        [`A storm knocked down a power line.`, `The lights in our house went out.`, `We could not see to finish our puzzle.`, `Mom found a flashlight so we could see.`],
        [`Kai left the gate open.`, `His dog ran out of the yard.`, `The dog chased a squirrel into the park.`, `Kai had to search the park for his dog.`],
        [`It did not rain for two months.`, `The pond dried up.`, `The frogs moved to the creek.`, `The creek was full of croaking every night.`],
        [`Lily forgot to set her alarm.`, `She woke up late.`, `She missed the school bus.`, `Her dad had to drive her to school.`],
        [`The class planted a vegetable garden.`, `The plants grew lots of tomatoes.`, `The class had more tomatoes than they could eat.`, `They gave the extra tomatoes to a food bank.`],
        [`A beaver built a dam across the stream.`, `Water backed up behind the dam.`, `A pond formed in the meadow.`, `Ducks came to live on the new pond.`],
        [`The spring sun warmed the hills.`, `The snow on the hills melted.`, `The melted snow ran down into the river.`, `The river rose higher than usual.`],
        [`Nia saved her allowance for months.`, `She had enough money to buy a telescope.`, `She looked at the moon through her telescope every night.`, `She decided to join the astronomy club.`],
        [`A bird dropped a sunflower seed in the yard.`, `A sunflower sprouted.`, `The sunflower grew taller than the fence.`, `Birds came to eat the seeds in its flower.`],
        [`Tomas spilled water on the kitchen floor.`, `The floor was slippery.`, `His sister slipped and fell.`, `Tomas said sorry and helped her up.`],
        [`The baker forgot to add sugar.`, `The cake tasted plain.`, `Nobody wanted a second slice.`, `The baker wrote "SUGAR!" at the top of the recipe card.`],
        [`A big wave hit the sandcastle.`, `The tower crumbled.`, `The twins rebuilt it farther from the water.`, `The new castle stayed safe all afternoon.`],
        [`Heavy rain fell on the mountain.`, `The river overflowed its banks.`, `The road beside the river flooded.`, `The town closed the road until the water went down.`],
        [`Ms. Hill read the class a book about sharks.`, `Omar got curious about sharks.`, `He checked out three shark books from the library.`, `He wrote his report about hammerhead sharks.`],
        [`Grandpa's car battery died.`, `The car would not start.`, `A neighbor helped him charge the battery.`, `Grandpa drove to the store.`],
        [`Maria practiced free throws every day.`, `Her shooting got much better.`, `She made the winning shot in the big game.`, `Her team won the championship.`],
        [`The ocean water grew very warm.`, `A storm formed over the warm water.`, `The storm grew into a hurricane.`, `People along the coast moved inland to stay safe.`],
        [`Dad left the bread bag open.`, `The bread dried out.`, `The bread was too hard for sandwiches.`, `We made breadcrumbs out of it instead.`],
        [`Jae's family got a puppy.`, `The puppy needed a walk every morning.`, `Jae started waking up early.`, `Jae was never late for school again.`],
        [`A tree branch fell on the wire fence.`, `The fence bent down to the ground.`, `The goats walked over the bent fence.`, `The farmer had to round up the goats.`],
    ];

    // ── Real cause, or did it just happen first? ──
    const NOT_CAUSE = [
        ['I wore my green socks.', 'Our team won the game.'], ['Mom bought a new lamp.', 'It snowed the next day.'], ['A cat crossed the street.', 'The bus came.'],
        ['I sharpened my pencil.', 'The fire drill started.'], ['The rooster crowed.', 'The sun came up.'], ['Sam sneezed.', 'The lights flickered.'],
        ['We painted the fence.', 'A bird sang in the tree.'], ['Ava tied her shoes.', 'It started to rain.'], ['The mail arrived.', 'The phone rang an hour later.'],
        ['I counted to ten.', 'My brother walked in the door.'], ['Dad whistled a song.', 'The traffic light turned green.'], ['The class lined up for lunch.', 'A plane flew overhead.'],
        ['I made a wish on a star.', 'I found a dollar the next morning.'], ['Jin wore his lucky hat.', 'He caught a fish.'], ['The clock struck noon.', 'A squirrel ran up the tree.'],
        ['We had pancakes for breakfast.', 'The river flooded later that day.'], ['Lena hummed a tune.', 'The bread finished baking.'], ['I put on a blue shirt.', 'My friend called me.'],
        ['The dog barked.', 'The sun went behind a cloud.'], ['I blinked twice.', 'The school bell rang.'], ['Grandpa read the newspaper.', 'The kettle whistled.'],
        ['I stepped on a crack in the sidewalk.', 'I got a cold the next week.'], ['Our teacher wore a red sweater.', 'The test was easy.'], ['A leaf fell from the tree.', 'The ice cream truck drove by.'],
    ];

    const VENN_ORG = (A, B) => `<table class="la-organizer"><tr><th>${A} only</th><th>Both</th><th>${B} only</th></tr><tr><td style="height:1.3in"></td><td></td><td></td></tr></table>`;
    const CHAIN_ORG = `<table class="la-organizer"><tr><th>Cause</th><th>→ Effect / Cause</th><th>→ Effect / Cause</th><th>→ Final effect</th></tr><tr><td></td><td></td><td></td><td></td></tr></table>`;

    function compareSample(p) {
        const [d1, d2] = p.diff;
        const both = p.both[0];
        const bothS = p.pl ? `Both ${p.a} and ${p.b} ${both}.` : `${p.A} ${both}, and ${p.b} ${both}, too.`;
        return `${p.A} and ${p.b} are alike in some ways, but they are different in others. ${bothS} However, ${p.a} ${d1[0]}, while ${p.b} ${d1[1]}. Also, ${p.a} ${d2[0]}, but ${p.b} ${d2[1]}. Even though they share some traits, ${p.a} and ${p.b} are not the same.`;
    }
    function chainSample(c) {
        const links = ['', 'As a result, ', 'Because of this, ', 'In the end, '];
        return c.map((s, i) => links[i] + (i ? lc(s) : s)).join(' ');
    }

    LA.register({
        course: 'writing',
        id: 11,
        goals: [
            'Sort details into a <b>Venn diagram</b> to show how two things are alike and different.',
            'Organize a comparison <b>whole-to-whole</b> or <b>part-to-part</b>.',
            'Use the right <b>signal words</b>: <i>both, similarly</i> for alike; <i>however, unlike</i> for different; <i>because, so, as a result</i> for cause and effect.',
            'Find the <b>cause</b> and the <b>effect</b>, put a cause-and-effect chain in order, and avoid the "it just happened first" trap.',
            'Write a compare-and-contrast paragraph and a cause-and-effect paragraph.',
        ],
        reminder: 'Alike: both, also, similarly, likewise. Different: however, but, unlike, on the other hand, while. Cause (why) → effect (what happened): because, so, since, as a result, therefore.',
        tutorial: [
            {
                h: 'Two ways to explain how ideas connect',
                html: `<p>Writers often explain how two ideas are <b>connected</b>. Two of the most useful patterns are:</p>
                    <div class="la-cols"><div><h4>⚖️ Compare &amp; contrast</h4><p><b>Compare</b> = tell how things are <b>alike</b>.<br><b>Contrast</b> = tell how they are <b>different</b>.</p><p><i>Frogs and toads are both amphibians, but frogs have smooth skin and toads have bumpy skin.</i></p></div>
                    <div><h4>💥 Cause &amp; effect</h4><p><b>Cause</b> = <b>why</b> something happened.<br><b>Effect</b> = <b>what</b> happened.</p><p><i>Because it snowed ten inches, school was canceled.</i></p></div></div>
                    <div class="la-key">Both patterns need <b>signal words</b> — little words that tell the reader exactly how two ideas fit together.</div>`,
            },
            {
                h: 'Plan a comparison with a Venn diagram',
                html: `<p>Draw two overlapping circles. Write what is true of only one thing in its own circle, and what is true of
                    <b>both</b> in the middle, where the circles overlap.</p>
                    <table><tr><th>Frogs only</th><th>Both</th><th>Toads only</th></tr>
                    <tr><td>smooth, wet skin<br>long legs for leaping<br>live in or near water</td><td>amphibians<br>eat insects<br>start life as tadpoles</td><td>dry, bumpy skin<br>short legs for hopping<br>can live far from water</td></tr></table>
                    <div class="la-tip"><b>Compare the same features.</b> If you tell about a frog's <i>skin</i>, tell about a toad's <i>skin</i> too.
                    These shared features (skin, legs, home) are called <b>points of comparison</b>.</div>
                    <div class="la-warn"><b>Common mistake:</b> listing only differences. A good comparison tells how the two are alike
                    <b>and</b> how they are different.</div>`,
            },
            {
                h: 'Two ways to organize: whole-to-whole or part-to-part',
                html: `<table><tr><th>Whole-to-whole (block)</th><th>Part-to-part (point by point)</th></tr>
                    <tr><td>Tell <b>everything</b> about the first thing, <b>then everything</b> about the second.</td><td>Take <b>one feature at a time</b> and tell about both things.</td></tr>
                    <tr><td>Frogs: skin, legs, home.<br>Then toads: skin, legs, home.</td><td>Skin: frogs vs. toads.<br>Legs: frogs vs. toads.<br>Home: frogs vs. toads.</td></tr></table>
                    <div class="la-model"><b>Whole-to-whole:</b> Frogs have smooth, wet skin. They have long back legs for leaping, and they usually live near water.
                    Toads, on the other hand, have dry, bumpy skin. They have shorter legs, and they often live in gardens far from water.</div>
                    <div class="la-model"><b>Part-to-part:</b> Frogs have smooth, wet skin, but toads have dry, bumpy skin. Frogs have long back legs
                    for leaping, while toads have shorter legs for hopping. Also, frogs usually live near water, but toads often live farther away.</div>
                    <div class="la-tip">Part-to-part works well for short paragraphs; whole-to-whole works well when each thing gets its own paragraph.
                    Pick <b>one</b> way and stick with it — mixing them confuses the reader.</div>`,
            },
            {
                h: 'Compare and contrast signal words',
                html: `<table><tr><th>To show things are ALIKE</th><th>To show things are DIFFERENT</th></tr>
                    <tr><td>both, also, too, like, just like, similarly, likewise, in the same way, the same as, as well as</td>
                    <td>but, however, unlike, on the other hand, while, whereas, in contrast, instead, although, yet, different from</td></tr></table>
                    <ul><li><i>Owls hunt at night. <span class="hl1">Similarly</span>, bats look for food after dark.</i></li>
                    <li><i>Lemons are sour. <span class="hl2">However</span>, strawberries are sweet.</i></li>
                    <li><i><span class="hl2">Unlike</span> frogs, toads have dry, bumpy skin.</i></li></ul>
                    <div class="la-rule">When a signal word or phrase starts a sentence (However, Similarly, Unlike frogs), put a comma after it.</div>
                    <div class="la-warn"><b>Don't mix them up:</b> <i>However</i> always shows a <b>difference</b>. "Frogs eat insects. <s>However</s>, toads
                    eat insects." is wrong — that is a <b>likeness</b>, so use <i>Similarly</i> or <i>Likewise</i>.</div>`,
            },
            {
                h: 'Cause and effect',
                html: `<p>To find a cause and its effect, ask two questions:</p>
                    <div class="la-cols"><div><h4>What happened?</h4><p>That is the <span class="hl2">effect</span>.</p></div><div><h4>Why did it happen?</h4><p>That is the <span class="hl3">cause</span>.</p></div></div>
                    <p>The cause can come first or second in the sentence — the signal word tells you which part is which.</p>
                    <ul><li><span class="hl3">The road was icy</span>, <b>so</b> <span class="hl2">school started late</span>. (cause → effect)</li>
                    <li><span class="hl2">We stayed inside</span> <b>because</b> <span class="hl3">it was raining</span>. (effect ← cause)</li>
                    <li><b>Because</b> <span class="hl3">it snowed ten inches</span>, <span class="hl2">school was canceled</span>. (comma after the because-part when it comes first)</li>
                    <li><span class="hl3">The plant got no water.</span> <b>As a result</b>, <span class="hl2">its leaves turned brown</span>.</li></ul>
                    <table><tr><th>Signal words</th><th>What follows</th></tr>
                    <tr><td>because, since, due to, because of</td><td>the <b>cause</b></td></tr>
                    <tr><td>so, as a result, therefore, consequently, for this reason, that is why</td><td>the <b>effect</b></td></tr></table>
                    <div class="la-tip"><b>Trick:</b> <i>because</i> is followed by the <b>cause</b> — the "be-CAUSE." <i>So</i> is followed by what happened.</div>`,
            },
            {
                h: 'Chains — and the "it just happened first" trap',
                html: `<p>Often an effect becomes the <b>cause</b> of something else. That is a <b>cause-and-effect chain</b>:</p>
                    <div class="la-rule">Kai left the gate open → the dog ran out → it chased a squirrel into the park → Kai had to search the park.</div>
                    <p>To put a chain in order, find the event that started everything, then ask, "What did <i>this</i> cause?" again and again.</p>
                    <div class="la-warn"><b>The trap:</b> just because one thing happened <b>before</b> another does not mean it <b>caused</b> it.
                    "I wore my green socks. Then our team won the game." The socks did not make the team win! Ask: <i>Could the first
                    event really make the second one happen?</i> If not, it is only <b>time order</b>, not cause and effect.</div>`,
            },
            {
                h: 'Putting it together: writing the paragraphs',
                html: `<div class="la-cols"><div><h4>Compare-and-contrast paragraph</h4><ol>
                    <li>Fill in a Venn diagram.</li><li>Topic sentence that names <b>both</b> things: <i>Frogs and toads are alike in some ways but different in others.</i></li>
                    <li>Tell at least one likeness and two differences, part-to-part or whole-to-whole.</li><li>Use signal words.</li><li>Close by summing up.</li></ol></div>
                    <div><h4>Cause-and-effect paragraph</h4><ol>
                    <li>Make a chain or a cause → effect chart.</li><li>Topic sentence that tells what happened, or why.</li>
                    <li>Explain each cause and its effect in order.</li><li>Use <i>because, so, as a result, therefore</i>.</li><li>Close with the final result.</li></ol></div></div>
                    <div class="la-model">Frogs and toads are alike in some ways, but they are different in others. Both are amphibians that start
                    life as tadpoles. However, frogs have smooth, wet skin, while toads have dry, bumpy skin. Also, frogs usually live near water, but
                    toads often live in gardens. These cousins share a family, but each has its own style.</div>`,
            },
        ],
        summary: [
            { topic: 'Compare & contrast', points: ['Venn diagram: only A / both / only B', 'Same features for both things', 'Tell likenesses AND differences'] },
            { topic: 'Organize', points: ['Whole-to-whole: all of A, then all of B', 'Part-to-part: one feature at a time', 'Pick one way and stick to it'] },
            { topic: 'Signal words', points: ['Alike: both, also, similarly, likewise', 'Different: however, but, unlike, while', 'Comma after an opening signal word'] },
            { topic: 'Cause & effect', points: ['Cause = why; effect = what happened', 'because/since → cause; so/as a result → effect', 'Happening first ≠ causing'] },
        ],
        examples: [
            {
                title: 'Sort into a Venn diagram', q: 'Frogs and toads: where does <b>are amphibians</b> go? Frogs only, Both, or Toads only?',
                steps: ['Is it true of frogs? Yes, frogs are amphibians.', 'Is it true of toads? Yes, toads are amphibians, too.', 'True of both → the middle of the Venn diagram.'],
                answer: '<b>Both</b>',
            },
            {
                title: 'What kind of signal word?', q: 'City streets are noisy. <b>On the other hand</b>, country roads are quiet.',
                steps: ['Noisy and quiet are opposites.', '<i>On the other hand</i> shows the two places are different.'],
                answer: '<b>Contrast</b> (different)',
            },
            {
                title: 'Whole-to-whole or part-to-part?', q: 'Earth has oceans of liquid water, but Mars is dry and dusty. Earth has air people can breathe, while Mars has thin air. Also, Earth has one moon, but Mars has two.',
                steps: ['Each sentence talks about <b>both</b> planets.', 'Each sentence is about <b>one feature</b>: water, then air, then moons.'],
                answer: '<b>Part-to-part</b>',
            },
            {
                title: 'Find the cause', q: 'We stayed inside because it was raining. Which part is the cause?',
                steps: ['What happened? We stayed inside — the effect.', 'Why? It was raining — the cause.', '<i>because</i> comes right before the cause.'],
                answer: '<b>it was raining</b>',
            },
            {
                title: 'Combine with because', q: 'Combine using <b>because</b>, with the because-part second: "The oven was too hot. The cookies burned."',
                steps: ['Cause: the oven was too hot. Effect: the cookies burned.', 'Effect first, then <i>because</i> + cause.', 'No comma is needed when the because-part comes second.'],
                answer: '<b>The cookies burned because the oven was too hot.</b>',
            },
            {
                title: 'Put a chain in order', q: '(A) The river overflowed its banks. (B) The town closed the road. (C) Heavy rain fell on the mountain. (D) The road beside the river flooded.',
                steps: ['What started it all? Heavy rain → <b>C</b>.', 'The rain made the river overflow → <b>A</b>.', 'The overflowing river flooded the road → <b>D</b>.', 'The flooded road was closed → <b>B</b>.'],
                answer: '<b>C, A, D, B</b>',
            },
            {
                title: 'Cause, or just first?', q: '"The rooster crowed. Then the sun came up." Did the crowing cause the sunrise?',
                steps: ['Could a rooster’s crow make the sun rise? No — the sun rises because Earth turns.', 'The crowing only happened first.'],
                answer: '<b>Just happened first</b> — not cause and effect.',
            },
        ],
        practice: [
            {
                id: 'venn', name: 'Venn diagram sort', level: 1,
                directions: 'Where does each detail go in the Venn diagram? Choose one.',
                gen(rng) {
                    const p = rng.pick(PAIRS);
                    const r = rng.int(0, p.diff.length * 2 + p.both.length - 1);
                    let det, right;
                    if (r < p.diff.length * 2) { const side = r % 2; det = p.diff[r >> 1][side]; right = side ? `${p.B} only` : `${p.A} only`; }
                    else { det = p.both[r - p.diff.length * 2]; right = 'Both'; }
                    return {
                        q: `Comparing <b>${p.a}</b> and <b>${p.b}</b>: where does this detail go?<br><i>${det}</i>`,
                        ans: LA.mc(null, right, [`${p.A} only`, 'Both', `${p.B} only`], { keepOrder: true, inline: true }),
                        hint: `Ask two questions: Is this true of ${p.a}? Is it true of ${p.b}?`,
                        sol: right === 'Both' ? `It is true of both ${p.a} and ${p.b}, so it goes in the middle.` : `It is true only of ${right === `${p.A} only` ? p.a : p.b}. (${right === `${p.A} only` ? `${p.B} ${p.diff[r >> 1][1]}` : `${p.A} ${p.diff[r >> 1][0]}`}.)`,
                    };
                },
            },
            {
                id: 'signal-kind', name: 'What kind of signal word?', level: 1,
                directions: 'What does the bold signal word show? Choose one.',
                gen(rng) {
                    const [s, w, kind] = rng.pick(SIG);
                    return {
                        q: s,
                        ans: LA.mc(null, kind, [CMP, CON, CE], { keepOrder: true, inline: true }),
                        hint: 'Does the word show that two things are the same, that they are different, or that one thing made another happen?',
                        sol: kind === CMP ? `<b>${w}</b> shows the two ideas are alike.` : kind === CON ? `<b>${w}</b> shows the two ideas are different.` : `<b>${w}</b> links a cause (why) to its effect (what happened).`,
                    };
                },
            },
            {
                id: 'cause-part', name: 'Find the cause or the effect', level: 1,
                directions: 'Read the sentence. Choose the part the question asks for.',
                gen(rng) {
                    const [c, e] = rng.pick(CEP);
                    const forms = CE_FORMS.filter(f => f.ok(e));
                    const F = rng.pick(forms);
                    const askCause = rng.bool();
                    return {
                        topic: 'cep-' + c,
                        q: `${F.f(c, e)}<br>Which part is the <b>${askCause ? 'cause' : 'effect'}</b>?`,
                        ans: LA.mc(rng, askCause ? c : e, [askCause ? e : c]),
                        hint: askCause ? 'The cause tells WHY something happened.' : 'The effect tells WHAT happened.',
                        sol: `Cause (why): <i>${c}</i>. Effect (what happened): <i>${e}</i>.`,
                    };
                },
            },
            {
                id: 'signal-fill', name: 'Choose the signal word', level: 2,
                directions: 'Choose the signal word that fits the blank.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const p = rng.pick(PAIRS), d = rng.pick(p.diff), right = rng.pick(['However,', 'On the other hand,', 'In contrast,']);
                        return {
                            q: `${sent(p.A, d[0])} ${LA.blank} ${sent(p.b, d[1])}`,
                            ans: LA.mc(rng, right, [rng.pick(['Similarly,', 'Likewise,']), rng.pick(['As a result,', 'Therefore,'])], { inline: true }),
                            hint: 'Are the two sentences telling a likeness, a difference, or a cause and its effect?',
                            sol: `The sentences show a <b>difference</b> between ${p.a} and ${p.b}, so use a contrast word: <b>${right}</b>`,
                        };
                    }
                    if (t === 1) {
                        const p = rng.pick(PAIRS), x = rng.pick(p.both), right = rng.pick(['Similarly,', 'Likewise,']);
                        return {
                            q: `${sent(p.A, x)} ${LA.blank} ${sent(p.b, x)}`,
                            ans: LA.mc(rng, right, [rng.pick(['However,', 'In contrast,']), rng.pick(['As a result,', 'Therefore,'])], { inline: true }),
                            hint: 'Are the two sentences telling a likeness, a difference, or a cause and its effect?',
                            sol: `Both sentences say the same thing about ${p.a} and ${p.b} — a <b>likeness</b> — so use <b>${right}</b>`,
                        };
                    }
                    const [c, e] = rng.pick(CEP), right = rng.pick(['As a result,', 'Therefore,']);
                    return {
                        topic: 'cep-' + c,
                        q: `${capS(c)}. ${LA.blank} ${e}.`,
                        ans: LA.mc(rng, right, [rng.pick(['However,', 'On the other hand,']), rng.pick(['Similarly,', 'Likewise,'])], { inline: true }),
                        hint: 'Are the two sentences telling a likeness, a difference, or a cause and its effect?',
                        sol: `The first sentence is the cause of the second, so use an effect signal: <b>${right}</b>`,
                    };
                },
            },
            {
                id: 'structure', name: 'Whole-to-whole or part-to-part?', level: 2,
                directions: 'Read the paragraph. Is it organized whole-to-whole or part-to-part?',
                gen(rng) {
                    const p = rng.pick(PAIRS);
                    const d = rng.sample(p.diff, 3);
                    const w2w = rng.bool();
                    const lcp = s => s.charAt(0).toLowerCase() + s.slice(1);
                    const text = w2w
                        ? `${sent(p.A, d[0][0])} ${p.pa} ${d[1][0]}, and ${lcp(p.pa)} ${d[2][0]}. ${p.B}, on the other hand, ${d[0][1]}. ${p.pb} ${d[1][1]}, and ${lcp(p.pb)} ${d[2][1]}.`
                        : `${p.A} ${d[0][0]}, but ${p.b} ${d[0][1]}. ${p.A} ${d[1][0]}, while ${p.b} ${d[1][1]}. Also, ${p.a} ${d[2][0]}, but ${p.b} ${d[2][1]}.`;
                    const right = w2w ? 'Whole-to-whole' : 'Part-to-part';
                    return {
                        q: `<i>${text}</i>`,
                        ans: LA.mc(null, right, ['Whole-to-whole', 'Part-to-part'], { keepOrder: true, inline: true }),
                        hint: 'Does the writer finish ALL of one thing before starting the other? Or does each sentence talk about both things?',
                        sol: w2w ? `The writer tells everything about ${p.a} first, then everything about ${p.b}.` : `Each sentence compares ${p.a} and ${p.b} on one feature at a time.`,
                    };
                },
            },
            {
                id: 'combine-contrast', name: 'Combine to compare or contrast', level: 2,
                directions: 'Combine the two sentences into one, exactly as the directions say. Use correct capitals and punctuation.',
                gen(rng) {
                    const p = rng.pick(PAIRS);
                    const mode = rng.pick(p.pl ? ['but', 'unlike', 'both'] : ['but', 'unlike']);
                    if (mode === 'both') {
                        const x = rng.pick(p.both);
                        const right = `Both ${p.a} and ${p.b} ${x}.`;
                        return {
                            q: `${sent(p.A, x)} ${sent(p.B, x)}<br>Combine into one sentence that begins with <b>Both</b>.`,
                            ans: LA.rewrite(right, [right]),
                            hint: 'Both … and … joins the two subjects. Say the shared part only once.',
                            sol: `Both sentences say the same thing, so join the subjects: <b>${right}</b>`,
                        };
                    }
                    const d = rng.pick(p.diff);
                    if (mode === 'but') {
                        const right = `${p.A} ${d[0]}, but ${p.b} ${d[1]}.`;
                        return {
                            q: `${sent(p.A, d[0])} ${sent(p.B, d[1])}<br>Combine using <b>, but</b>.`,
                            ans: LA.rewrite(right, [right]),
                            hint: 'Put a comma before but, and do not capitalize the second subject.',
                            sol: `Join the two contrasting sentences with a comma + but: <b>${right}</b>`,
                        };
                    }
                    const right = `Unlike ${p.a}, ${p.b} ${d[1]}.`;
                    return {
                        q: `${sent(p.A, d[0])} ${sent(p.B, d[1])}<br>Rewrite as one sentence that begins with <b>Unlike ${p.a},</b> and tells about ${p.b}.`,
                        ans: LA.rewrite(right, [right]),
                        hint: `Start with "Unlike ${p.a}," then tell what is true of ${p.b}.`,
                        sol: `<b>${right}</b> The comma comes after the opening "Unlike" phrase.`,
                    };
                },
            },
            {
                id: 'combine-cause', name: 'Combine cause and effect', level: 2,
                directions: 'Combine the two sentences exactly as the directions say. Use correct capitals and punctuation.',
                gen(rng) {
                    const [c, e] = rng.pick(CEP);
                    const modes = pronounEffect(e) ? ['so', 'because1'] : ['so', 'because1', 'because2'];
                    const m = rng.pick(modes);
                    const F = CE_FORMS.find(f => f.id === m);
                    const right = F.f(c, e);
                    const topic = 'cep-' + c;
                    const how = m === 'so' ? 'using <b>, so</b>' : m === 'because1' ? 'into one sentence that <b>begins with Because</b>' : 'using <b>because</b>, with the because-part <b>second</b>';
                    return {
                        topic,
                        q: `${capS(c)}. ${capS(e)}.<br>Combine ${how}.`,
                        ans: LA.rewrite(right, [right]),
                        hint: m === 'so' ? 'The cause comes first, then a comma, then so + the effect.' : m === 'because1' ? 'Because + the cause, then a comma, then the effect.' : 'The effect comes first, then because + the cause. No comma.',
                        sol: m === 'because2' ? `<b>${right}</b> No comma is needed when the because-part comes second.` : m === 'because1' ? `<b>${right}</b> Put a comma after the because-part when it comes first.` : `<b>${right}</b> Use a comma before so.`,
                    };
                },
            },
            {
                id: 'chain', name: 'Put the chain in order', level: 3,
                directions: 'Each event causes the next one. Write the letters in cause-and-effect order, separated by commas.',
                gen(rng) {
                    const c = rng.pick(CHAINS);
                    const topic = 'chain-' + CHAINS.indexOf(c);
                    let order;
                    do { order = rng.shuffle([0, 1, 2, 3]); } while (order.every((v, i) => v === i));
                    return {
                        topic,
                        q: order.map((si, k) => `(${LET[k]}) ${c[si]}`).join('<br>'),
                        ans: LA.seq(c.map((_, si) => LET[order.indexOf(si)])),
                        hint: 'Find the event that started everything. Then ask: what did THIS cause? Repeat.',
                        sol: c.map((s, i) => `${i + 1}. ${s}`).join(' → '),
                    };
                },
            },
            {
                id: 'cause-or-not', name: 'Cause, or just first?', level: 3,
                directions: 'Did the first event CAUSE the second one, or did it just happen first?',
                gen(rng) {
                    const yes = rng.bool();
                    let a, z, topic;
                    if (yes) { const [c, e] = rng.pick(CEP); a = capS(c) + '.'; z = capS(e) + '.'; topic = 'cep-' + c; }
                    else [a, z] = rng.pick(NOT_CAUSE);
                    const right = yes ? 'Cause and effect' : 'Just happened first';
                    return {
                        ...(topic ? { topic } : {}),
                        q: `First: <i>${a}</i> &nbsp;Next: <i>${z}</i><br>Did the first event cause the second?`,
                        ans: LA.mc(null, right, ['Cause and effect', 'Just happened first'], { keepOrder: true, inline: true }),
                        hint: 'Ask: could the first event really MAKE the second one happen?',
                        sol: yes ? 'The first event really made the second one happen, so it is cause and effect.' : 'The first event could not make the second happen. It only came first in time.',
                    };
                },
            },
            {
                id: 'cc-topic', name: 'Topic sentence for a comparison', level: 3,
                directions: 'Choose the best topic sentence for a compare-and-contrast paragraph.',
                gen(rng) {
                    const p = rng.pick(PAIRS);
                    const right = rng.pick([`${p.A} and ${p.b} are alike in some ways but different in others.`, `${p.A} and ${p.b} have some things in common, but they also have important differences.`, `${p.A} and ${p.b} share a few traits, yet they are different in many ways.`]);
                    const d = rng.pick(p.diff);
                    return {
                        q: `A paragraph will tell how <b>${p.a}</b> and <b>${p.b}</b> are alike and different. Which topic sentence is best?`,
                        ans: LA.mc(rng, right, [sent(p.A, d[0]), `${p.A} are better than ${p.b}.`.replace(/^(The sun|The moon|Earth|Mars|Soccer|Basketball|Summer|Winter) are/, '$1 is'), `I will tell you about ${p.a}.`]),
                        hint: 'The topic sentence must name BOTH things and tell that the paragraph is about how they are alike and different.',
                        sol: `"${right}" names both and promises likenesses and differences. The others name only one thing, give just one detail, or give an opinion.`,
                    };
                },
            },
            {
                id: 'write-compare', name: 'Write a compare-and-contrast paragraph', level: 3,
                directions: 'Fill in the Venn diagram. Then write a compare-and-contrast paragraph.',
                gen(rng) {
                    const p = rng.pick(PAIRS);
                    return {
                        q: `Write a paragraph that compares and contrasts <b>${p.a}</b> and <b>${p.b}</b>. Tell at least one way they are alike and two ways they are different.`,
                        ans: LA.open(compareSample(p), ['A topic sentence that names both things', 'At least one likeness', 'At least two differences, about the same features', 'Signal words (both, however, while, unlike)', 'One organization: part-to-part or whole-to-whole', 'A closing sentence'], { lines: 7, organizer: VENN_ORG(p.A, p.B) }),
                        hint: 'Fill the Venn diagram first. Use the middle for your likeness and the outer circles for differences.',
                        sol: `A strong paragraph names both ${p.a} and ${p.b} in the topic sentence, gives a likeness from the middle of the Venn diagram, contrasts the SAME features for both, and links ideas with signal words. Compare with the sample.`,
                    };
                },
            },
            {
                id: 'write-cause', name: 'Write a cause-and-effect paragraph', level: 3,
                directions: 'Fill in the chain. Then write a cause-and-effect paragraph.',
                gen(rng) {
                    const c = rng.pick(CHAINS);
                    return {
                        topic: 'chain-' + CHAINS.indexOf(c),
                        q: `These events are in order:${c.map(x => `<br>• ${x}`).join('')}<br>Write a paragraph that explains how each event caused the next. Use cause-and-effect signal words.`,
                        ans: LA.open(chainSample(c), ['Tells the events in order', 'Shows how each event caused the next', 'Uses signal words (because, so, as a result, therefore)', 'Ends with the final effect'], { lines: 6, organizer: CHAIN_ORG }),
                        hint: 'Start with the first cause. Then link each event to the next with a signal word.',
                        sol: 'A strong paragraph starts with the first cause, shows how each event led to the next with a signal word (as a result, because of this, so), and ends with the final effect. Compare with the sample.',
                    };
                },
            },
        ],
        assignment: [
            ['venn', 6], ['signal-kind', 5], ['cause-part', 4],
            ['signal-fill', 6], ['structure', 3], ['combine-contrast', 4], ['combine-cause', 4],
            ['chain', 3], ['cause-or-not', 4], ['cc-topic', 2], ['write-compare', 1], ['write-cause', 1],
        ],
    });
})();
