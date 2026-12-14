/* Writing · Step 2 · Combine & Stretch Sentences */
(function () {
    'use strict';

    // ── Helpers ──
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const PROPER = /^(I|Maya|Leo|Sofia|Ben|Aiden|Priya|Carlos|Mei|Zara|Noah|Grace|Omar|Lucy|Ethan|Hana|Jamal|Ruby|Kofi|Maria|Raj|Lena|Liam|Zoe|Ava|Sam|Dad|Mom|Grandma|Grandpa)\b/;
    const lc = s => (PROPER.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

    // Several drills share one bank. To keep the same sentence from showing up twice on one sheet
    // (in two different drills), each pool remembers its recent picks and steers away from them.
    // The sheets stay reproducible: they are always built in the same order from a fresh page.
    const RECENT = {};
    function fresh(rng, bank, pool) {
        const r = RECENT[pool] || (RECENT[pool] = []);
        let e = rng.pick(bank);
        for (let t = 0; t < 12 && r.includes(e); t++) e = rng.pick(bank);
        r.push(e);
        if (r.length > Math.max(6, Math.floor(bank.length / 2))) r.shift();
        return e;
    }
    const i = s => `<i>${s}</i>`;

    // ── Two sentences + the joining word that BEST shows how they connect ──
    // and = adds a similar idea · but = a surprise or difference · so = a result · or = a choice or a warning ("or else")
    const COMPOUND = [
        // so: the second thing happens BECAUSE of the first
        ['The power went out', 'we lit candles', 'so'], ['It was snowing hard', 'school was canceled', 'so'],
        ['I was thirsty', 'I drank a glass of water', 'so'], ['The puppy was covered in mud', 'we gave him a bath', 'so'],
        ['Our car was almost out of gas', 'Dad stopped at the gas station', 'so'], ['The library was about to close', 'we checked out our books quickly', 'so'],
        ['My sister had a sore throat', 'she stayed home from school', 'so'], ['The ice cream was melting', 'we ate it fast', 'so'],
        ['The baby was asleep', 'we tiptoed past her room', 'so'], ['The trail was slippery', 'we walked carefully', 'so'],
        ['Ben forgot his lunch', 'his friend shared a sandwich with him', 'so'], ['The sun was very bright', 'I put on my sunglasses', 'so'],
        ['The road was flooded', 'the bus took a different way', 'so'], ['Maya forgot her library card', 'she could not check out a book', 'so'],
        ['The batteries in the flashlight died', 'we lit a lantern', 'so'], ['The pie was too hot to eat', 'we let it cool on the windowsill', 'so'],
        ['My shoelace broke', 'I tied my shoe with a piece of string', 'so'], ['Our team practiced every afternoon', 'we were ready for the big game', 'so'],
        ['The kitten was hungry', 'she meowed at her empty bowl', 'so'], ['The movie theater was sold out', 'we watched a movie at home', 'so'],
        ['The river was too deep to wade across', 'we walked to the bridge', 'so'],
        // but: a surprise or a difference
        ['I wanted to play outside', 'it was raining', 'but'], ['The puzzle was hard', 'we finished it', 'but'],
        ['Penguins are birds', 'they cannot fly', 'but'], ['Liam likes broccoli', 'his brother won\'t eat it', 'but'],
        ['The dog is old', 'he still loves to play fetch', 'but'], ['We ran to the bus stop', 'the bus had already left', 'but'],
        ['The soup smelled strange', 'it tasted delicious', 'but'], ['Zoe practiced for weeks', 'she still felt nervous', 'but'],
        ['The store sells apples', 'it doesn\'t sell bananas', 'but'], ['The kitten is tiny', 'she is very brave', 'but'],
        ['I looked under my bed', 'my sneaker wasn\'t there', 'but'], ['Whales live in the ocean', 'they are not fish', 'but'],
        ['The test was long', 'I finished it before the bell', 'but'], ['Noah searched the whole house', 'he never found his other sock', 'but'],
        ['Bats can fly', 'they are not birds', 'but'], ['The sun was shining', 'the air was freezing cold', 'but'],
        ['Grandpa is ninety years old', 'he still swims every morning', 'but'], ['The dog looked fierce', 'he was as gentle as a lamb', 'but'],
        ['I set my alarm', 'I slept right through it', 'but'], ['Tomatoes are fruits', 'most people cook them like vegetables', 'but'],
        // and: adds another, similar idea
        ['Our class planted tulips', 'we also planted daisies', 'and'], ['The museum has dinosaur bones', 'it also has a real space capsule', 'and'],
        ['Ava loves to swim', 'she enjoys diving too', 'and'], ['The wind was howling', 'the rain was pounding on the roof', 'and'],
        ['Frogs eat insects', 'they also eat worms', 'and'], ['We washed the car', 'we also cleaned the windows', 'and'],
        ['My grandma knits sweaters', 'she knits hats too', 'and'], ['The kitchen was warm', 'it smelled like fresh bread', 'and'],
        ['Sharks have sharp teeth', 'they also have a great sense of smell', 'and'], ['Our teacher reads us stories', 'she also lets us act them out', 'and'],
        ['Grace plays the violin', 'she also sings in the choir', 'and'], ['The garden had red roses', 'it also had yellow tulips', 'and'],
        ['Camels can carry heavy loads', 'they can walk for days without water', 'and'], ['We packed sandwiches for the hike', 'we brought plenty of water too', 'and'],
        ['The library has thousands of books', 'it also lends out movies', 'and'], ['Owls have sharp eyes', 'they also have excellent hearing', 'and'],
        ['My uncle builds furniture', 'he fixes old clocks too', 'and'], ['The fair had a Ferris wheel', 'it also had a giant slide', 'and'],
        ['Ice cream is cold', 'it is also sweet', 'and'], ['The sky was clear', 'the air was warm', 'and'],
        // or: a warning ("or else")
        ['Wear your coat', 'you will get cold', 'or'], ['Water the plant', 'it will wilt', 'or'],
        ['Hold on to the rail', 'you might slip', 'or'], ['Put the lid on the pot', 'the soup will boil over', 'or'],
        ['We have to leave now', 'we will miss the bus', 'or'], ['Study your spelling words', 'the test will be hard', 'or'],
        ['Close the gate', 'the dog will get out', 'or'], ['Hurry up', 'we will be late for the movie', 'or'],
        ['Put on sunscreen', 'you will get a sunburn', 'or'], ['Tie your shoelaces', 'you might trip', 'or'],
        ['Brush your teeth', 'you might get cavities', 'or'], ['Feed the fish every day', 'they will get sick', 'or'],
        ['Hold the kite string tightly', 'the kite will blow away', 'or'], ['Put the milk back in the fridge', 'it will go sour', 'or'],
        ['Turn off the faucet', 'the sink will overflow', 'or'], ['Wear your helmet', 'you could hurt your head', 'or'],
        ['Finish your chores first', 'you cannot go to the park', 'or'], ['Speak up', 'nobody will hear you', 'or'],
    ];
    // "or" also offers a choice. These are for the "combine with the word given" drill only (and would also fit "and" in a quiz).
    const OR_CHOICE = [
        ['We can walk to the park', 'we can ride our bikes there', 'or'], ['You can have soup', 'you can have a salad', 'or'],
        ['We could play checkers', 'we could do a puzzle', 'or'], ['Grandpa will pick us up', 'we will take the bus', 'or'],
        ['I might read a book tonight', 'I might draw a comic', 'or'], ['We can make pancakes', 'we can make waffles', 'or'],
    ];
    const JOINERS = ['and', 'but', 'or', 'so'];
    const MEANS = { and: 'adds another, similar idea', but: 'shows a surprise or a difference', so: 'shows a result — the second thing happens because of the first', or: 'gives a choice, or a warning (or else)' };
    const compound = e => `${e[0]}, ${e[2]} ${lc(e[1])}.`;

    // ── Sentence + clause + "waiting word" (because, when, while…) ──
    const COMPLEX = [
        ['We stayed inside', 'it was storming', 'because'], ['I read a book', 'I waited for the bus', 'while'],
        ['The dog barked', 'the doorbell rang', 'when'], ['We ate dinner', 'we finished our homework', 'after'],
        ['The crowd cheered', 'the team scored a goal', 'when'], ['Maria wore a sweater', 'it was chilly outside', 'because'],
        ['Dad sang', 'he washed the dishes', 'while'], ['We played outside', 'the streetlights came on', 'until'],
        ['The flowers bloomed', 'the spring rain fell', 'after'], ['Our team kept trying', 'we were losing', 'although'],
        ['The cat hid', 'the vacuum started', 'when'], ['I put on sunscreen', 'I went to the beach', 'before'],
        ['Raj was happy', 'his grandparents were visiting', 'because'], ['The baby napped', 'we drove to the lake', 'while'],
        ['The ice cream melted', 'we left it on the counter', 'because'], ['Nobody talked', 'the teacher read the story', 'while'],
        ['The kids ran inside', 'thunder boomed', 'when'], ['I checked my answers', 'I turned in the test', 'before'],
        ['We cleaned the classroom', 'the party ended', 'after'], ['The hikers kept walking', 'they were tired', 'although'],
        ['My little brother cried', 'his balloon floated away', 'when'], ['The plant grew toward the window', 'it needed sunlight', 'because'],
        ['I practiced the song', 'I knew it by heart', 'until'], ['Lena laughed', 'she read the comic', 'while'],
        ['The owl woke up', 'the sun went down', 'after'], ['Grandma tells stories', 'we visit her', 'whenever'],
        ['The puppy wagged its tail', 'I came home', 'when'], ['The bus stopped', 'the light turned red', 'because'],
        ['We sat by the fire', 'our clothes were dry', 'until'], ['Omar finished the race', 'his ankle hurt', 'although'],
        ['The leaves fell', 'the weather got cold', 'after'], ['The fans waited outside', 'the band arrived', 'until'],
        ['Ruby put on her helmet', 'she rode her bike', 'before'], ['Dad added the pasta', 'the water boiled', 'after'],
        ['I wash my hands', 'I eat', 'before'], ['The garden looked brown', 'it had not rained for weeks', 'because'],
        ['The children cheered', 'the clown appeared', 'when'], ['We packed our bags', 'we left for the airport', 'before'],
        ['Noah read a comic book', 'his dad cooked dinner', 'while'], ['The puppy slept', 'the sun came up', 'until'],
        ['We went outside', 'the rain stopped', 'after'], ['Grace wore her raincoat', 'the sky looked stormy', 'because'],
        ['The kite crashed', 'the wind died down', 'when'], ['Zara kept smiling', 'her team lost the game', 'although'],
        ['I stretched my legs', 'I ran the race', 'before'], ['The baby giggled', 'the puppy licked her toes', 'when'],
        ['Mom hummed', 'she planted the tulips', 'while'], ['We stayed at the beach', 'the sun set', 'until'],
        ['The cat hid under the bed', 'the guests left', 'until'], ['Ethan felt proud', 'he finished the puzzle by himself', 'because'],
        ['The lake froze', 'the temperature dropped below freezing', 'after'], ['Noah kept reading', 'it was past his bedtime', 'although'],
        ['The fans went home', 'the fireworks ended', 'after'],
        ['We will go sledding', 'it snows tomorrow', 'if'], ['You can have dessert', 'you eat your vegetables', 'if'],
        ['We will have the picnic inside', 'it rains', 'if'], ['The puppy will be calm', 'you speak softly', 'if'],
    ];
    const COMBINE = COMPLEX.filter(e => e[2] !== 'if'); // "It rains." alone is an odd sentence, so "if" is used only in the comma drill.
    const SUB_MEANS = { because: 'tells why', when: 'tells when', whenever: 'tells when (every time)', while: 'tells that two things happen at the same time', after: 'tells what came first', before: 'tells what came later', until: 'tells how long', although: 'shows a surprise', if: 'tells what must happen first' };
    const mainFirst = e => `${e[0]} ${e[2]} ${e[1]}.`;
    const subFirst = e => `${cap(e[2])} ${e[1]}, ${lc(e[0])}.`;
    const subFirstNoComma = e => `${cap(e[2])} ${e[1]} ${lc(e[0])}.`;

    // ── Compound subjects: [verb with one subject, verb with two, rest of the predicate] ──
    const NAMES = ['Maya', 'Leo', 'Sofia', 'Ben', 'Aiden', 'Priya', 'Carlos', 'Mei', 'Zara', 'Noah', 'Grace', 'Omar', 'Lucy', 'Ethan', 'Hana', 'Jamal', 'Ruby', 'Kofi', 'My cousin', 'My best friend', 'My little brother', 'Our neighbor'];
    const ACTS = [
        ['plays', 'play', 'chess after school'], ['likes', 'like', 'mint chocolate chip ice cream'], ['walks', 'walk', 'to school every morning'],
        ['sings', 'sing', 'in the school choir'], ['takes', 'take', 'swimming lessons on Saturdays'], ['rides', 'ride', 'the bus home'],
        ['collects', 'collect', 'smooth rocks from the creek'], ['reads', 'read', 'comic books at lunch'], ['feeds', 'feed', 'the class goldfish'],
        ['wants', 'want', 'to visit the aquarium'], ['builds', 'build', 'robots in the after-school club'], ['practices', 'practice', 'the piano every evening'],
        ['draws', 'draw', 'cartoon dragons'], ['knows', 'know', 'all the words to that song'], ['wears', 'wear', 'a red jersey on game day'],
        ['helps', 'help', 'in the school garden'], ['eats', 'eat', 'oatmeal for breakfast'], ['visits', 'visit', 'the library on Tuesdays'],
        ['bakes', 'bake', 'cookies with Grandma'], ['runs', 'run', 'laps around the track'], ['watches', 'watch', 'the stars through a telescope'],
        ['grows', 'grow', 'tomatoes in the backyard'], ['speaks', 'speak', 'Spanish and English'], ['loves', 'love', 'the new playground'],
        ['tells', 'tell', 'the funniest jokes'], ['enjoys', 'enjoy', 'long bike rides'], ['makes', 'make', 'friendship bracelets'],
        ['plants', 'plant', 'sunflower seeds every spring'], ['dislikes', 'dislike', 'loud thunderstorms'], ['uses', 'use', 'the computer lab at lunch'],
    ];
    function subjPair(rng) {
        const [a, b] = rng.sample(NAMES, 2);
        const act = fresh(rng, ACTS, 'ACTS');
        return { a, b, act, s1: `${a} ${act[0]} ${act[2]}.`, s2: `${b} ${act[0]} ${act[2]}.`, ans: `${a} and ${lc(b)} ${act[1]} ${act[2]}.`, alt: `${b} and ${lc(a)} ${act[1]} ${act[2]}.` };
    }

    // ── Compound predicates: one subject doing two things ──
    const DOERS = ['Sam', 'Mei', 'Carlos', 'Grace', 'Kofi', 'Zara', 'Noah', 'Priya', 'The coach', 'My uncle', 'Our teacher', 'The new student', 'My grandmother', 'The chef'];
    const PREDS = [
        ['washed the dishes', 'dried them'], ['opened the box', 'found a kitten inside'], ['put on a swimsuit', 'dove into the pool'],
        ['picked up the ball', 'threw it to first base'], ['climbed the ladder', 'slid down the slide'], ['mixed the batter', 'poured it into the pan'],
        ['found a seat', 'opened a book'], ['brushed the horse', 'fed it an apple'], ['wrote a letter', 'mailed it to Grandpa'],
        ['dug a hole', 'planted a tree'], ['blew out the candles', 'cut the cake'], ['laced up the skates', 'glided onto the ice'],
        ['grabbed an umbrella', 'walked to the bus stop'], ['peeled the orange', 'shared it with a friend'], ['knocked on the door', 'waited'],
        ['read the directions', 'built the model'], ['swept the floor', 'took out the trash'], ['caught a fish', 'let it go'],
        ['painted the fence', 'cleaned the brushes'], ['found an old map', 'followed it to the creek'], ['picked strawberries', 'made jam'],
        ['practiced the song', 'performed it at the concert'], ['watered the plants', 'pulled the weeds'], ['packed a lunch', 'headed to the park'],
        ['jumped over the puddle', 'landed in the mud'], ['closed the window', 'turned on the fan'], ['opened the curtains', 'looked at the snow'],
        ['stretched', 'ran three laps'], ['sharpened a pencil', 'started the test'], ['set the table', 'called everyone to dinner'],
    ];

    // ── Stretching: bare sentence + details that answer What kind? Where? When? How? ──
    const STRETCH = [
        { n: 'puppy', v: 'slept', kind: ['fluffy', 'spotted', 'tiny'], where: ['under the porch', 'on my pillow', 'in a cardboard box'], when: ['after lunch', 'during the storm', 'last night'], how: ['peacefully', 'soundly', 'quietly'] },
        { n: 'dog', v: 'barked', kind: ['scruffy', 'huge', 'nervous'], where: ['behind the fence', 'in the backyard', 'on the porch'], when: ['last night', 'at midnight', 'before breakfast'], how: ['loudly', 'wildly', 'excitedly'] },
        { n: 'children', v: 'laughed', kind: ['excited', 'giggly', 'noisy'], where: ['in the backyard', 'on the bus', 'in the gym'], when: ['after school', 'on Friday', 'during recess'], how: ['loudly', 'happily', 'joyfully'] },
        { n: 'rocket', v: 'blasted off', kind: ['silver', 'giant', 'shiny'], where: ['from the launch pad', 'into the sky', 'over the ocean'], when: ['at dawn', 'on Tuesday morning', 'at exactly noon'], how: ['smoothly', 'noisily', 'with a thunderous roar'] },
        { n: 'kitten', v: 'pounced', kind: ['playful', 'fluffy', 'orange'], where: ['onto the couch', 'behind the door', 'into the laundry basket'], when: ['after breakfast', 'in the morning', 'at bedtime'], how: ['suddenly', 'silently', 'quickly'] },
        { n: 'wind', v: 'howled', kind: ['cold', 'fierce', 'icy'], where: ['through the trees', 'outside my window', 'across the field'], when: ['last night', 'during the storm', 'on Monday'], how: ['loudly', 'wildly', 'angrily'] },
        { n: 'girl', v: 'danced', kind: ['young', 'tall', 'smiling'], where: ['across the stage', 'in the kitchen', 'around the room'], when: ['on Saturday', 'after dinner', 'last night'], how: ['gracefully', 'happily', 'wildly'] },
        { n: 'chef', v: 'chopped the onions', kind: ['busy', 'tall', 'cheerful'], where: ['in the kitchen', 'at the counter', 'on a wooden board'], when: ['before dinner', 'this morning', 'at five o\'clock'], how: ['quickly', 'carefully', 'skillfully'] },
        { n: 'squirrel', v: 'buried an acorn', kind: ['gray', 'bushy-tailed', 'busy'], where: ['under the oak tree', 'in the garden', 'beside the fence'], when: ['in the fall', 'yesterday', 'before winter'], how: ['quickly', 'carefully', 'secretly'] },
        { n: 'team', v: 'cheered', kind: ['tired', 'muddy', 'proud'], where: ['on the field', 'in the locker room', 'on the bus'], when: ['after the game', 'at halftime', 'on Saturday'], how: ['loudly', 'wildly', 'happily'] },
        { n: 'baby', v: 'giggled', kind: ['curious', 'sleepy', 'chubby'], where: ['in her crib', 'on the blanket', 'in the stroller'], when: ['this morning', 'after her bath', 'at lunchtime'], how: ['softly', 'happily', 'sweetly'] },
        { n: 'frog', v: 'jumped', kind: ['green', 'slimy', 'tiny'], where: ['into the pond', 'onto a lily pad', 'over the log'], when: ['at sunset', 'after the rain', 'in the morning'], how: ['suddenly', 'quickly', 'gracefully'] },
        { n: 'snow', v: 'fell', kind: ['fluffy', 'wet', 'soft'], where: ['on the rooftops', 'over the town', 'in the yard'], when: ['on New Year\'s Day', 'last night', 'during the night'], how: ['gently', 'quietly', 'steadily'] },
        { n: 'boy', v: 'whistled', kind: ['tall', 'freckled', 'young'], where: ['on the sidewalk', 'in the hallway', 'at the bus stop'], when: ['after lunch', 'in the morning', 'on Sunday'], how: ['softly', 'cheerfully', 'loudly'] },
        { n: 'bear', v: 'caught a fish', kind: ['hungry', 'huge', 'brown'], where: ['in the river', 'near the waterfall', 'in the rushing stream'], when: ['at dawn', 'in the summer', 'yesterday'], how: ['quickly', 'skillfully', 'easily'] },
        { n: 'bus', v: 'stopped', kind: ['yellow', 'crowded', 'noisy'], where: ['in front of the school', 'at the corner', 'by the park'], when: ['at eight o\'clock', 'this morning', 'at noon'], how: ['suddenly', 'slowly', 'smoothly'] },
        { n: 'owl', v: 'hooted', kind: ['wise', 'sleepy', 'snowy'], where: ['in the old barn', 'from the treetop', 'in the forest'], when: ['at midnight', 'before sunrise', 'late at night'], how: ['softly', 'loudly', 'quietly'] },
        { n: 'artist', v: 'painted a mural', kind: ['talented', 'young', 'patient'], where: ['on the library wall', 'in the hallway', 'beside the playground'], when: ['last summer', 'in June', 'over the weekend'], how: ['carefully', 'slowly', 'beautifully'] },
        { n: 'parrot', v: 'squawked', kind: ['colorful', 'noisy', 'green'], where: ['in its cage', 'on its perch', 'by the window'], when: ['at breakfast', 'every morning', 'during dinner'], how: ['loudly', 'angrily', 'happily'] },
        { n: 'students', v: 'planted seeds', kind: ['eager', 'busy', 'curious'], where: ['in the school garden', 'in paper cups', 'along the fence'], when: ['in April', 'on Earth Day', 'this morning'], how: ['carefully', 'happily', 'gently'] },
        { n: 'horse', v: 'galloped', kind: ['black', 'wild', 'strong'], where: ['across the meadow', 'along the beach', 'through the field'], when: ['at sunrise', 'on Sunday', 'in the morning'], how: ['swiftly', 'proudly', 'gracefully'] },
        { n: 'kids', v: 'built a snowman', kind: ['happy', 'bundled-up', 'rosy-cheeked'], where: ['in the front yard', 'on the hill', 'in the park'], when: ['on Saturday', 'after the storm', 'this morning'], how: ['quickly', 'together', 'carefully'] },
        { n: 'thunder', v: 'rumbled', kind: ['rolling', 'distant', 'deep'], where: ['over the mountains', 'above the town', 'across the valley'], when: ['this afternoon', 'after dinner', 'at midnight'], how: ['loudly', 'softly', 'angrily'] },
        { n: 'dolphin', v: 'leaped', kind: ['playful', 'sleek', 'gray'], where: ['over the waves', 'beside our boat', 'out of the water'], when: ['at sunset', 'this morning', 'during the boat tour'], how: ['gracefully', 'playfully', 'joyfully'] },
        { n: 'firefighters', v: 'raced to the fire', kind: ['brave', 'tired', 'busy'], where: ['across town', 'down Main Street', 'through the traffic'], when: ['at midnight', 'last night', 'after lunch'], how: ['quickly', 'bravely', 'calmly'] },
        { n: 'turtle', v: 'crawled', kind: ['old', 'muddy', 'spotted'], where: ['across the road', 'onto a log', 'along the riverbank'], when: ['at dawn', 'after the rain', 'this morning'], how: ['slowly', 'steadily', 'carefully'] },
        { n: 'band', v: 'played', kind: ['marching', 'loud', 'school'], where: ['in the gym', 'on the football field', 'in the park'], when: ['at halftime', 'on Friday night', 'during the parade'], how: ['loudly', 'proudly', 'cheerfully'] },
        { n: 'grandmother', v: 'knitted a scarf', kind: ['kind', 'smiling', 'patient'], where: ['by the fireplace', 'on the porch', 'in her rocking chair'], when: ['last winter', 'this weekend', 'in the evening'], how: ['slowly', 'carefully', 'skillfully'] },
    ];
    const CATS = ['kind', 'where', 'when', 'how'];
    const CAT_Q = { kind: 'What kind?', where: 'Where?', when: 'When?', how: 'How?' };
    const CAT_LIST = ['What kind?', 'Where?', 'When?', 'How?'];
    const CAT_WORD = { kind: 'what kind', where: 'where', when: 'when', how: 'how' };
    /** Build a sentence from an entry and a choice of details {kind, where, when, how}; mark = category to bold. */
    function build(e, d, mark, whenFirst) {
        const B = (c, s) => (c === mark ? `<b>${s}</b>` : s);
        let core = `the ${d.kind ? B('kind', d.kind) + ' ' : ''}${e.n} ${e.v}${d.how ? ' ' + B('how', d.how) : ''}${d.where ? ' ' + B('where', d.where) : ''}`;
        if (d.when) core = whenFirst ? `${B('when', cap(d.when))}, ${core}` : `${core} ${B('when', d.when)}`;
        return cap(core) + '.';
    }

    // ── Three short facts → one sentence ──
    const THREE = [
        ['kite', 'huge', 'red', 'flew over the park'], ['balloon', 'giant', 'purple', 'floated above the parade'], ['dog', 'little', 'brown', 'chased the ball'],
        ['truck', 'big', 'yellow', 'dumped the dirt'], ['cat', 'fat', 'orange', 'slept on the windowsill'], ['boat', 'small', 'wooden', 'drifted down the river'],
        ['bird', 'tiny', 'blue', 'sang outside my window'], ['car', 'old', 'green', 'rattled down the road'], ['whale', 'enormous', 'gray', 'leaped out of the water'],
        ['spider', 'tiny', 'black', 'spun a web in the corner'], ['pumpkin', 'round', 'orange', 'sat on the porch'], ['bus', 'long', 'yellow', 'pulled up to the school'],
        ['tent', 'large', 'striped', 'stood in the backyard'], ['snake', 'long', 'green', 'slithered under the rock'], ['sweater', 'soft', 'blue', 'kept me warm'],
        ['apple', 'shiny', 'red', 'rolled off the table'], ['bear', 'huge', 'brown', 'wandered into the campsite'], ['frog', 'small', 'green', 'hopped onto the rock'],
        ['castle', 'tall', 'gray', 'stood on the hill'], ['robot', 'small', 'silver', 'rolled across the floor'], ['umbrella', 'big', 'yellow', 'kept us dry'],
        ['butterfly', 'little', 'orange', 'landed on the flower'], ['horse', 'tall', 'black', 'galloped across the field'], ['train', 'long', 'red', 'chugged up the hill'],
    ];

    // ── Choppy paragraphs to combine (open) ──
    const CHOPPY = [
        ['I have a dog. His name is Biscuit. He is brown. He is fluffy. He likes to dig. He digs in the garden. Mom does not like that.', 'I have a fluffy brown dog named Biscuit. He likes to dig in the garden, but Mom does not like that.'],
        ['We went to the beach. It was Saturday. The sun was hot. We swam in the waves. We built a sandcastle. A wave knocked it down.', 'On Saturday, we went to the beach. The sun was hot, so we swam in the waves. We built a sandcastle, but a wave knocked it down.'],
        ['Ostriches are birds. They are huge. They cannot fly. They can run fast. They run faster than horses.', 'Ostriches are huge birds. They cannot fly, but they can run faster than horses.'],
        ['My grandma has a garden. She grows tomatoes. She grows beans. She grows sunflowers. The sunflowers are tall. They are taller than my dad.', 'My grandma grows tomatoes, beans, and sunflowers in her garden. The sunflowers are taller than my dad.'],
        ['The storm started. It was late at night. The thunder was loud. My little brother was scared. He came into my room. We read a book together.', 'The storm started late at night. The thunder was loud, so my little brother was scared. He came into my room, and we read a book together.'],
        ['Our class took a field trip. We went to the science museum. We saw a dinosaur skeleton. It was enormous. We touched a meteorite. It was heavy.', 'Our class took a field trip to the science museum. We saw an enormous dinosaur skeleton, and we touched a heavy meteorite.'],
        ['Koalas live in Australia. They eat eucalyptus leaves. They sleep most of the day. The leaves do not give them much energy.', 'Koalas live in Australia and eat eucalyptus leaves. They sleep most of the day because the leaves do not give them much energy.'],
        ['I wanted a snack. I opened the fridge. It was almost empty. There was one apple. I ate the apple.', 'I wanted a snack, so I opened the fridge. It was almost empty, but there was one apple. I ate it.'],
        ['Lena plays soccer. Her brother plays soccer. They practice every day. They practice in the park. Their team won the championship.', 'Lena and her brother play soccer. They practice in the park every day, and their team won the championship.'],
        ['The volcano erupted. Lava poured down the mountain. The lava was red. It was glowing. The people had already left. They were safe.', 'When the volcano erupted, glowing red lava poured down the mountain. The people had already left, so they were safe.'],
        ['We baked a cake. It was for Dad\'s birthday. It was chocolate. We added sprinkles. Dad was surprised. He loved it.', 'We baked a chocolate cake with sprinkles for Dad\'s birthday. Dad was surprised, and he loved it.'],
        ['My cousin visited us. She came from Texas. She stayed for a week. We went to the zoo. We saw giraffes. The giraffes were tall.', 'My cousin from Texas visited us for a week. We went to the zoo, and we saw the tall giraffes.'],
        ['Mars is a planet. It is red. It is cold. Scientists send rovers there. The rovers take pictures.', 'Mars is a cold red planet. Scientists send rovers there, and the rovers take pictures.'],
        ['I lost my tooth. It was at lunch. I bit an apple. The tooth fell out. I put it in an envelope. I was excited.', 'At lunch, I bit an apple, and my tooth fell out. I was excited, so I put it in an envelope.'],
        ['The wind blew hard. It was a stormy day. My kite flew high. Then the string broke. The kite landed in a tree.', 'On a stormy day, the wind blew hard, and my kite flew high. Then the string broke, so the kite landed in a tree.'],
        ['The library has a new reading room. The room is bright. It has beanbag chairs. Kids read there. They read after school.', 'The library has a bright new reading room with beanbag chairs. Kids read there after school.'],
    ];

    // ── Writing task: topic + model paragraph ──
    const TASKS = [
        ['a picnic', 'On Sunday afternoon, my family had a picnic by the lake. We spread a checkered blanket under a shady oak tree. Dad brought sandwiches, and Mom packed juicy watermelon. Ants marched toward our food, but we didn\'t mind. Because the sun was so warm, we ate ice pops for dessert.'],
        ['a day at the beach', 'Last July, my cousins and I spent the day at the beach. We dug a deep hole near the water. The waves kept filling it, so we built a wall of sand. When the tide came in, our wall washed away. We laughed and started over.'],
        ['an animal at the zoo', 'The playful river otters are my favorite animals at the zoo. They slide down a muddy bank into a cool pool. One otter juggled a pebble, and the crowd clapped. The otters sleep in a pile because they like to stay close. I could watch them all day.'],
        ['a rainy Saturday', 'Last Saturday, rain drummed on our roof all morning. My sister and I wanted to go to the park, but the paths were flooded. We built a cardboard castle in the living room instead. When the rain finally stopped, we splashed in the puddles outside. Our socks got soaked!'],
        ['a birthday party', 'My best friend had a pizza party at the roller rink on Friday night. We skated in circles to loud music. I fell twice, but I got right back up. When the lights dimmed, everyone sang to her. She blew out all ten candles at once.'],
        ['a game at recess', 'Yesterday at recess, we played kickball on the big field. My team was behind, so we changed our plan. Mia kicked the ball over the fence, and two runners scored. We won because everyone worked together. I was out of breath when the bell rang.'],
        ['a trip to the grocery store', 'On Saturday morning, I helped Dad shop at the busy grocery store. I pushed the squeaky cart down every aisle. We needed apples, but the bin was empty. While Dad waited at the deli, I found the cereal. I carried the heavy bags to the car.'],
        ['a time you helped someone', 'Last week, my neighbor dropped a bag of oranges on the icy sidewalk. They rolled everywhere, so I ran to help. I chased one all the way to the corner. She thanked me, and she gave me the biggest orange. I felt proud because I had helped.'],
        ['your favorite season', 'Fall is my favorite season because the air smells like apples and leaves. In October, the maple trees in our yard turn bright orange. My brother rakes the leaves into a pile, and I jump right in. When the evenings get cool, we drink warm cider on the porch. I wish fall lasted all year.'],
        ['a visit to a farm', 'In May, our class visited a dairy farm outside of town. A friendly farmer showed us the barn. The calves were tiny, but they were very loud. I fed one a bottle of milk, and it slurped it up fast. We left when the bus honked.'],
        ['making breakfast', 'On Sunday morning, I made pancakes for my family. I mixed the flour, eggs, and milk in a big bowl. Dad helped at the hot stove because I am still learning. The first pancake was lumpy, but the rest were golden. Everyone asked for seconds.'],
        ['a time you got lost', 'Last spring, I got lost at the crowded county fair. I turned around to look at the goats, and my family was gone. My heart pounded, but I remembered our plan. I walked straight to the bright red information booth. When Mom ran up a few minutes later, she hugged me so hard that my hat fell off.'],
        ['a science experiment', 'In science class on Tuesday, we made a tiny volcano out of clay. We poured baking soda into the hole, and then we added red vinegar. Foam bubbled over the top because the two mixed together. When it spilled onto the table, everyone cheered. Our teacher let us try it three more times.'],
        ['a day at the zoo', 'Last Saturday, my class spent the day at the city zoo. The sleepy lions were napping in the warm sun. We waited by the glass, but they never woke up. When the zookeeper tossed fish into the pool, the seals splashed everyone. My shirt was soaked, so I laughed all the way to the bus.'],
        ['your pet or a pet you would like', 'My fluffy gray cat, Pepper, sleeps on my bed every night. She purrs loudly when I scratch her ears. Pepper loves to chase string, but she hates the vacuum. When I come home from school, she waits by the front window. She is the best friend I could ask for.'],
        ['a walk in the woods', 'Yesterday afternoon, Grandpa and I walked through the quiet woods behind his house. Dry leaves crunched under our boots. A deer stood in the path, so we froze. When it bounded away, we kept walking. We found a smooth stone by the creek.'],
    ];

    // ── Sentence-builder grid: Which one? | What kind? | Who or what? | Did what? | Where or when? ──
    const GRID_HEAD = ['Which one?', 'What kind?', 'Who or what?', 'Did what?', 'Where or when?'];
    const GRID = [
        ['That', 'striped', 'bee', 'buzzed', 'around the roses'], ['A', 'rusty', 'gate', 'creaked', 'all night'],
        ['Our', 'sleepy', 'cat', 'stretched', 'on the windowsill'], ['Two', 'muddy', 'boots', 'waited', 'by the door'],
        ['The', 'tiny', 'hummingbird', 'hovered', 'near the feeder'], ['My', 'old', 'bicycle', 'squeaked', 'down the hill'],
        ['Three', 'hungry', 'raccoons', 'raided the trash cans', 'last night'], ['This', 'brave', 'firefighter', 'climbed the ladder', 'during the storm'],
        ['Her', 'shiny', 'trumpet', 'blared', 'at the parade'], ['Some', 'noisy', 'geese', 'honked', 'over the lake'],
        ['A', 'gentle', 'breeze', 'rustled the leaves', 'after sunset'], ['Every', 'eager', 'student', 'raised a hand', 'in the science lab'],
        ['Those', 'fluffy', 'clouds', 'drifted', 'across the sky'], ['One', 'lonely', 'wolf', 'howled', 'on the ridge'],
        ['The', 'giant', 'pumpkin', 'rolled', 'down the steps'], ['His', 'wrinkled', 'map', 'fluttered', 'in the wind'],
        ['A', 'clever', 'fox', 'slipped', 'under the fence'], ['Our', 'new', 'puppy', 'chewed my sneaker', 'this morning'],
        ['Four', 'tired', 'hikers', 'rested', 'beside the waterfall'], ['That', 'sticky', 'toddler', 'giggled', 'in the high chair'],
        ['The', 'icy', 'river', 'sparkled', 'at dawn'], ['A', 'huge', 'wave', 'crashed', 'onto the rocks'],
        ['My', 'little', 'sister', 'hid', 'behind the curtain'], ['Two', 'spotted', 'fawns', 'napped', 'in the tall grass'],
        ['This', 'old', 'lighthouse', 'glowed', 'every night'], ['Their', 'orange', 'kite', 'soared', 'above the beach'],
        ['Several', 'busy', 'ants', 'marched', 'across the picnic blanket'], ['The', 'silver', 'airplane', 'roared', 'over our house'],
        ['An', 'enormous', 'whale', 'surfaced', 'next to the boat'], ['Our', 'grumpy', 'neighbor', 'shoveled snow', 'before breakfast'],
        ['Five', 'fuzzy', 'ducklings', 'paddled', 'behind their mother'], ['That', 'squeaky', 'door', 'slammed', 'at midnight'],
    ];
    const gridRow = (r, blank) => `<table style="border-collapse:collapse;margin:4px 0;font-size:95%"><tr>${GRID_HEAD.map(h => `<th style="border:1px solid #888;padding:2px 6px;background:#f0f0f0">${h}</th>`).join('')}</tr><tr>${r.map((c, k) => `<td style="border:1px solid #888;padding:2px 6px;min-width:50px">${k === blank ? '&nbsp;' : c}</td>`).join('')}</tr></table>`;
    const gridSentence = r => `${r.join(' ')}.`;

    // ── Tell exactly who or what: [sentence with {vague subject}, exact subject, still-vague subject, exact but wrong] ──
    const EXACT = [
        ['{The animal} hooted from the barn roof at midnight.', 'The barn owl', 'The creature', 'The goldfish'],
        ['{The bird} waddled across the ice and dove into the sea.', 'The penguin', 'The animal', 'The robin'],
        ['{The vehicle} flashed its red lights and raced to the fire.', 'The fire truck', 'The thing', 'The school bus'],
        ['{The food} melted and dripped down the side of my cone.', 'The strawberry ice cream', 'The stuff', 'The pizza'],
        ['{Someone} blew a whistle and stopped the soccer game.', 'The referee', 'A person', 'The librarian'],
        ['{The plant} turned its big yellow face toward the sun.', 'The sunflower', 'The thing', 'The pine tree'],
        ['{The insect} blinked its light in the summer night.', 'The firefly', 'The bug', 'The ant'],
        ['{The tool} pounded the nail into the board.', 'The hammer', 'The thing', 'The paintbrush'],
        ['{The animal} hopped away with a baby in its pouch.', 'The kangaroo', 'The creature', 'The rabbit'],
        ['{The person} checked my teeth for cavities.', 'The dentist', 'Someone', 'The baker'],
        ['{The building} held thousands of books and a cozy reading corner.', 'The library', 'The place', 'The gas station'],
        ['{The fruit} was yellow, curved and easy to peel.', 'The banana', 'The food', 'The grape'],
        ['{Something} twisted across the plains and knocked down a barn.', 'The tornado', 'The weather', 'The drizzle'],
        ['{The animal} slithered silently through the grass.', 'The garter snake', 'The creature', 'The pony'],
        ['{The instrument} boomed with every beat of the march.', 'The bass drum', 'The thing', 'The flute'],
        ['{The worker} dropped letters into every mailbox on our street.', 'The mail carrier', 'A person', 'The chef'],
        ['{The bird} hammered holes in the tree trunk.', 'The woodpecker', 'The animal', 'The duck'],
        ['{The animal} changed color to match the green leaf.', 'The chameleon', 'The creature', 'The elephant'],
        ['{The vehicle} chugged along the tracks, pulling fifty cars.', 'The freight train', 'The thing', 'The sailboat'],
        ['{The shoes} kept my feet dry in the deep puddles.', 'The rubber boots', 'The things', 'The sandals'],
        ['{The animal} spun a sticky web in the corner of the porch.', 'The spider', 'The creature', 'The mouse'],
        ['{The player} hit a home run over the fence.', 'The shortstop', 'Someone', 'The goalie'],
        ['{The machine} sprayed hot water on the dirty dishes.', 'The dishwasher', 'The thing', 'The toaster'],
        ['{The fish} darted in and out of the sea anemone.', 'The clownfish', 'The animal', 'The trout'],
        ['{The tree} dropped acorns on our roof all fall.', 'The oak tree', 'The plant', 'The palm tree'],
        ['{The bird} repeated every word Grandpa said.', 'The parrot', 'The animal', 'The pigeon'],
        ['{The flower} smelled sweet but had sharp thorns on its stem.', 'The rose', 'The plant', 'The daisy'],
        ['{The animal} carried its shell on its back and left a slimy trail.', 'The snail', 'The creature', 'The squirrel'],
        ['{The dessert} wobbled and jiggled on the plate.', 'The cherry gelatin', 'The food', 'The cookie'],
        ['{The animal} built a dam of sticks and mud across the stream.', 'The beaver', 'The creature', 'The rabbit'],
    ];

    // ── Stretch with the 5 Ws: [bare sentence, sample answers, sample sentence] ──
    const FIVE_W = [
        ['The team practiced.', 'Who: the girls\' soccer team · When: every afternoon · Where: on the muddy field · Why: to get ready for the finals', 'Every afternoon, the girls\' soccer team practiced on the muddy field to get ready for the finals.'],
        ['The dog dug.', 'Who: our beagle, Max · When: this morning · Where: under the fence · Why: to hide his bone', 'This morning, our beagle Max dug under the fence to hide his bone.'],
        ['The kids built a fort.', 'Who: my cousins and I · When: on a rainy Saturday · Where: in the living room · Why: to stay dry and have fun', 'On a rainy Saturday, my cousins and I built a blanket fort in the living room.'],
        ['The bird sang.', 'Who: a red cardinal · When: at sunrise · Where: in the maple tree · Why: to call its mate', 'At sunrise, a red cardinal sang in the maple tree to call its mate.'],
        ['The class cheered.', 'Who: Mr. Lee\'s fourth graders · When: on Friday · Where: in the gym · Why: because they won the reading contest', 'On Friday, Mr. Lee\'s fourth graders cheered in the gym because they had won the reading contest.'],
        ['Grandma baked.', 'Who: my grandma · What: three pies · When: on Thanksgiving morning · Where: in her tiny kitchen', 'On Thanksgiving morning, my grandma baked three pies in her tiny kitchen.'],
        ['The squirrel ran.', 'Who: a gray squirrel · When: during recess · Where: across the playground · Why: to escape a barking dog', 'During recess, a gray squirrel raced across the playground to escape a barking dog.'],
        ['We waited.', 'Who: my brother and I · When: for an hour · Where: at the bus stop · Why: because the bus had a flat tire', 'My brother and I waited at the bus stop for an hour because the bus had a flat tire.'],
        ['The firefighters washed the truck.', 'Who: the firefighters · When: on Sunday afternoon · Where: in front of the station · Why: to get it ready for the parade', 'On Sunday afternoon, the firefighters washed their truck in front of the station to get it ready for the parade.'],
        ['The baby laughed.', 'Who: my baby sister · When: during her bath · Where: in the tub · Why: because the dog licked her toes', 'During her bath, my baby sister laughed in the tub because the dog licked her toes.'],
        ['The scientists studied.', 'Who: two scientists · What: a giant squid · When: last summer · Where: deep in the ocean', 'Last summer, two scientists studied a giant squid deep in the ocean.'],
        ['The bear slept.', 'Who: a brown bear · When: all winter · Where: in a cozy den · Why: because food was hard to find', 'A brown bear slept all winter in a cozy den because food was hard to find.'],
        ['The students planted.', 'Who: the third graders · What: twelve tomato plants · When: on Earth Day · Where: in the school garden', 'On Earth Day, the third graders planted twelve tomato plants in the school garden.'],
        ['Dad fixed it.', 'Who: Dad · What: my flat bike tire · When: after dinner · Where: in the garage', 'After dinner, Dad fixed my flat bike tire in the garage.'],
    ];

    LA.register({
        course: 'writing',
        id: 2,
        goals: [
            'Join two choppy sentences that share a subject or a predicate: <i>Maya and Leo play chess.</i> / <i>Sam washed the dishes and dried them.</i>',
            'Join two sentences with a comma and <b>and, but, or, so</b> — and pick the word that fits the meaning.',
            'Join ideas with <b>because, when, while, after, before, until, although</b>, and know when a comma is needed.',
            'Stretch a bare sentence with details that tell <b>what kind, where, when</b> and <b>how</b>.',
        ],
        reminder: 'Same subject or same action? Join them with and. Two sentences? Use a comma + and, but, or, so. A because/when part that comes FIRST gets a comma after it. Stretch with what kind, where, when, how.',
        tutorial: [
            {
                h: 'Why combine sentences?',
                html: `<p>Read these out loud:</p>
                    <div class="la-model">I have a dog. He is brown. He is fluffy. He likes to dig. He digs in the garden.</div>
                    <p>Each sentence is correct, but together they sound choppy — like a car that keeps stopping and starting. Now try this:</p>
                    <div class="la-model">I have a fluffy brown dog who likes to dig in the garden.</div>
                    <div class="la-key"><b>Combining</b> means joining short sentences that belong together so your writing flows.
                    <b>Stretching</b> means adding details so the reader can see it. Good writers do both!</div>
                    <p>Think of ketchup and mustard: two things that go together can share one bun. 🌭</p>`,
            },
            {
                h: 'Join two subjects or two predicates',
                html: `<p>When two sentences tell the <b>same action</b> about different people, join the subjects with <b>and</b>.</p>
                    <table><tr><th>Choppy</th><th>Combined</th></tr>
                    <tr><td><span class="hl1">Maya</span> plays chess. <span class="hl1">Leo</span> plays chess.</td><td><span class="hl1">Maya and Leo</span> pla<b>y</b> chess.</td></tr></table>
                    <div class="la-warn"><b>Watch the verb!</b> Two subjects need the verb that goes with <i>they</i>: <i>Maya plays</i> but
                    <i>Maya and Leo play</i>. And don't add an extra subject: <s>Maya and Leo they play chess.</s></div>
                    <p>When two sentences tell <b>two actions</b> by the same subject, keep the subject once and join the predicates with <b>and</b>.</p>
                    <table><tr><th>Choppy</th><th>Combined</th></tr>
                    <tr><td>Sam <span class="hl3">washed the dishes</span>. Sam <span class="hl3">dried them</span>.</td><td>Sam <span class="hl3">washed the dishes and dried them</span>.</td></tr></table>
                    <p>No comma is needed when you join just two subjects or two predicates.</p>`,
            },
            {
                h: 'Join two sentences: comma + and, but, or, so',
                html: `<p>Two complete sentences can be joined into a <b>compound sentence</b> with a comma and a joining word.
                    Choose the word that shows how the ideas connect:</p>
                    <table><tr><th>Word</th><th>Use it to…</th><th>Example</th></tr>
                    <tr><td><b>and</b></td><td>add a similar idea</td><td>Frogs eat insects, <b>and</b> they also eat worms.</td></tr>
                    <tr><td><b>but</b></td><td>show a surprise or a difference</td><td>Penguins are birds, <b>but</b> they cannot fly.</td></tr>
                    <tr><td><b>or</b></td><td>give a choice — or a warning (or else!)</td><td>Wear your coat, <b>or</b> you will get cold.</td></tr>
                    <tr><td><b>so</b></td><td>show a result</td><td>The power went out, <b>so</b> we lit candles.</td></tr></table>
                    <div class="la-rule">sentence <b>,</b> and / but / or / so  sentence</div>
                    <div class="la-tip"><b>Test it:</b> read the second part and ask, "Is it MORE of the same (and)? A SURPRISE (but)?
                    A RESULT (so)? A CHOICE or WARNING (or)?"</div>
                    <div class="la-warn"><b>Common mistakes:</b> forgetting the comma before the joining word, or using <i>but</i> when there is no surprise.</div>`,
            },
            {
                h: 'Join with because, when, while…',
                html: `<p>Some joining words make one part <b>depend</b> on the other. They tell <b>why, when</b> or <b>how long</b>.</p>
                    <div class="la-chips"><span>because</span><span>when</span><span>while</span><span>after</span><span>before</span><span>until</span><span>although</span><span>if</span><span>whenever</span></div>
                    <table><tr><th>Choppy</th><th>Combined</th></tr>
                    <tr><td>We stayed inside. It was storming.</td><td>We stayed inside <b>because</b> it was storming.</td></tr>
                    <tr><td>I read a book. I waited for the bus.</td><td>I read a book <b>while</b> I waited for the bus.</td></tr>
                    <tr><td>We played outside. The streetlights came on.</td><td>We played outside <b>until</b> the streetlights came on.</td></tr></table>
                    <p>You can put the <i>because</i> part first or second. <b>Here is the comma rule:</b></p>
                    <div class="la-cols"><div><h4>Waiting part FIRST → comma</h4><p><b>Because</b> it was storming<b>,</b> we stayed inside.</p></div>
                    <div><h4>Waiting part SECOND → no comma</h4><p>We stayed inside <b>because</b> it was storming.</p></div></div>
                    <div class="la-warn">Keep the order of events right! <i>Dad added the pasta <b>after</b> the water boiled</i> is not the same as
                    <i>The water boiled after Dad added the pasta</i>.</div>`,
            },
            {
                h: 'Stretch a sentence',
                html: `<p>A bare sentence gives the reader only a blurry picture: <i>The dog barked.</i> Stretch it by answering questions:</p>
                    <table><tr><th>Ask</th><th>Add</th><th>Stretched sentence</th></tr>
                    <tr><td>What kind?</td><td><span class="hl1">scruffy</span></td><td>The <span class="hl1">scruffy</span> dog barked.</td></tr>
                    <tr><td>How?</td><td><span class="hl2">wildly</span></td><td>The scruffy dog barked <span class="hl2">wildly</span>.</td></tr>
                    <tr><td>Where?</td><td><span class="hl3">behind the fence</span></td><td>The scruffy dog barked wildly <span class="hl3">behind the fence</span>.</td></tr>
                    <tr><td>When?</td><td><span class="hl4">at midnight</span></td><td><span class="hl4">At midnight</span>, the scruffy dog barked wildly behind the fence.</td></tr></table>
                    <div class="la-tip">A when-part can go at the start or the end. If it starts the sentence, a comma after it helps the reader.</div>
                    <div class="la-warn"><b>Don't over-stuff!</b> <i>The big, huge, giant, enormous dog barked.</i> says the same thing four times.
                    Choose the one best detail for each question.</div>
                    <p><b>Step 1: tell exactly who or what.</b> Before you add details, swap a blurry subject for an exact one:
                    <i>the animal</i> → <i>the barn owl</i>; <i>someone</i> → <i>the referee</i>; <i>the vehicle</i> → <i>the fire truck</i>.
                    The exact word must fit the clues: a goldfish cannot hoot!</p>
                    <p><b>Step 2: build it in a sentence-builder grid.</b> Each column answers one question:</p>
                    <table><tr><th>Which one?</th><th>What kind?</th><th>Who or what?</th><th>Did what?</th><th>Where or when?</th></tr>
                    <tr><td>That</td><td>striped</td><td>bee</td><td>buzzed</td><td>around the roses</td></tr>
                    <tr><td>A</td><td>rusty</td><td>gate</td><td>creaked</td><td>all night</td></tr>
                    <tr><td>Our</td><td>sleepy</td><td>cat</td><td>stretched</td><td>on the windowsill</td></tr></table>
                    <p>Read a row from left to right and you have a sentence: <i>Our sleepy cat stretched on the windowsill.</i></p>
                    <div class="la-key"><b>Prepositional phrases</b> are the handiest stretchers for <b>where</b> and <b>when</b>. They start with a
                    little word like <i>in, on, under, over, behind, across, near, after, before, during</i>:
                    <i>under the porch, across the sky, after sunset, during the storm</i>.</div>
                    <div class="la-tip"><b>Stretch with the 5 Ws.</b> Ask <b>Who? What? When? Where? Why?</b> about a bare sentence and answer at least three:
                    <i>The team practiced.</i> → <i>Every afternoon, the girls' soccer team practiced on the muddy field to get ready for the finals.</i></div>`,
            },
            {
                h: 'Combine three facts into one',
                html: `<p>Sometimes three choppy sentences can become one smooth one. Keep <b>every fact</b> and drop the repeats.</p>
                    <div class="la-model">The kite was red. The kite was huge. The kite flew over the park.</div>
                    <div class="la-model">The huge red kite flew over the park.</div>
                    <ul><li>Describing words move <b>in front of</b> the noun: <i>huge red kite</i>.</li>
                    <li>Size usually comes before color: <i>huge red</i>, not <i>red huge</i>.</li>
                    <li>Check: Did I keep all three facts? Did I avoid a run-on?</li></ul>
                    <div class="la-warn"><b>Don't</b> just glue them with commas: <s>The kite was huge and red, it flew over the park.</s> That is a comma splice!</div>`,
            },
            {
                h: 'Putting it together: revise for flow',
                html: `<p>When you reread your writing, hunt for choppy spots:</p>
                    <ol><li>Do two sentences have the <b>same subject</b> or the <b>same action</b>? Join them with <b>and</b>.</li>
                    <li>Are two ideas connected by <b>more, surprise, result</b> or <b>choice</b>? Use a comma + <b>and, but, so, or</b>.</li>
                    <li>Does one idea tell <b>why</b> or <b>when</b>? Use <b>because, when, while, after, before, until</b>.</li>
                    <li>Is a sentence bare? <b>Stretch</b> it with what kind, where, when or how.</li></ol>
                    <div class="la-key">Don't combine everything! A mix of short and long sentences sounds best. Only join ideas that belong together.</div>`,
            },
        ],
        summary: [
            { topic: 'Same subject or action', points: ['Maya and Leo play chess. (verb agrees with two)', 'Sam washed the dishes and dried them.', 'No extra comma, no extra subject'] },
            { topic: 'Compound sentence', points: ['sentence, and / but / or / so sentence', 'and = more · but = surprise · so = result · or = choice/warning'] },
            { topic: 'because, when, while…', points: ['Waiting part first → comma: Because it rained, we…', 'Waiting part second → no comma: We… because it rained.'] },
            { topic: 'Stretch it', points: ['Exact subject first: the animal → the barn owl', 'Add what kind, where, when, how — or answer the 5 Ws', 'One strong detail per question — don\'t over-stuff'] },
        ],
        examples: [
            { title: 'Choose the joining word', q: 'The power went out, ___ we lit candles. (and, but, or, so)', steps: ['Read both parts: <i>The power went out</i> / <i>we lit candles</i>.', 'Why did we light candles? <b>Because</b> the power went out. The second part is a result.', 'A result calls for <b>so</b>.'], answer: '<b>so</b> — The power went out, so we lit candles.' },
            { title: 'Join two subjects', q: 'Combine: <i>Maya plays chess after school. Leo plays chess after school.</i>', steps: ['Both sentences have the same predicate: <i>plays chess after school</i>.', 'Join the subjects: <i>Maya and Leo</i>.', 'Two subjects → the verb changes to <i>play</i>.'], answer: '<b>Maya and Leo play chess after school.</b>' },
            { title: 'Join two predicates', q: 'Combine: <i>Sam washed the dishes. Sam dried them.</i>', steps: ['Same subject: <i>Sam</i>.', 'Keep Sam once and join the two actions with <i>and</i>.', 'No comma is needed between two predicates.'], answer: '<b>Sam washed the dishes and dried them.</b>' },
            { title: 'Combine with because', q: 'Combine using <b>because</b>: <i>We stayed inside. It was storming.</i>', steps: ['Which part tells <b>why</b>? <i>It was storming.</i>', 'Put <i>because</i> in front of the why-part: <i>because it was storming</i>.', 'It comes second, so no comma.'], answer: '<b>We stayed inside because it was storming.</b>' },
            { title: 'Put the when-part first', q: 'Combine using <b>when</b>, putting the when-part first: <i>The dog barked. The doorbell rang.</i>', steps: ['When did the dog bark? When the doorbell rang.', 'Start with <i>When the doorbell rang</i>.', 'The waiting part came first, so add a comma, then the rest: <i>the dog barked</i>.'], answer: '<b>When the doorbell rang, the dog barked.</b>' },
            { title: 'Stretch a sentence', q: 'Stretch <i>The owl hooted.</i> so it tells what kind, where and when.', steps: ['What kind of owl? <i>snowy</i>.', 'Where? <i>in the old barn</i>.', 'When? <i>at midnight</i> — put it first with a comma.'], answer: '<b>At midnight, the snowy owl hooted in the old barn.</b>' },
            { title: 'Tell exactly who or what', q: 'Choose an exact subject: <i><u>The animal</u> hopped away with a baby in its pouch.</i> (The creature / The kangaroo / The rabbit)', steps: ['<i>The creature</i> is still blurry — it could be anything.', 'Rabbits do not have pouches, so <i>the rabbit</i> does not fit the clues.', '<i>The kangaroo</i> is exact and fits.'], answer: '<b>The kangaroo</b> hopped away with a baby in its pouch.' },
            { title: 'Read the grid', q: 'Write the row as a sentence: <i>that | striped | bee | buzzed | around the roses</i>', steps: ['Read the boxes left to right.', 'Capitalize the first word: <i>That</i>.', 'End with a period.'], answer: '<b>That striped bee buzzed around the roses.</b>' },
            { title: 'Three facts, one sentence', q: 'Combine: <i>The whale was gray. The whale was enormous. The whale leaped out of the water.</i>', steps: ['The fact sentences give two describing words: <i>gray, enormous</i>.', 'Move them in front of <i>whale</i>, size first: <i>enormous gray whale</i>.', 'Add the action once.'], answer: '<b>The enormous gray whale leaped out of the water.</b>' },
        ],
        practice: [
            {
                id: 'choose-joiner', name: 'Choose the joining word', level: 1,
                directions: 'Choose the joining word that makes the most sense. Circle the letter.',
                gen(rng) {
                    const e = fresh(rng, COMPOUND, 'COMPOUND');
                    return {
                        q: `${e[0]}, ${LA.blank} ${lc(e[1])}.`,
                        ans: LA.mc(null, e[2], JOINERS, { keepOrder: true }),
                        hint: 'Is the second part MORE of the same, a SURPRISE, a RESULT, or a CHOICE/WARNING?',
                        sol: `<b>${e[2]}</b> ${MEANS[e[2]]}: <i>${compound(e)}</i>`,
                    };
                },
            },
            {
                id: 'stretch-question', name: 'What does the detail tell?', level: 1,
                directions: 'Which question do the bold words answer? Circle the letter.',
                gen(rng) {
                    const e = fresh(rng, STRETCH, 'STRETCH');
                    const c = rng.pick(CATS);
                    const d = { [c]: rng.pick(e[c]) };
                    return {
                        q: build(e, d, c, false),
                        ans: LA.mc(null, CAT_Q[c], CAT_LIST, { keepOrder: true }),
                        hint: 'Does it describe the noun (what kind)? Tell a place (where)? A time (when)? The way something is done (how)?',
                        sol: `<b>${d[c]}</b> tells ${CAT_WORD[c]} — ${{ kind: `what kind of ${e.n}`, where: 'the place where it happened', when: 'the time it happened', how: 'the way it happened' }[c]}.`,
                    };
                },
            },
            {
                id: 'comma-check', name: 'Does it need a comma?', level: 1,
                directions: 'Is the sentence punctuated correctly, or does it need a comma? Circle the answer.',
                gen(rng) {
                    const opts = ['Correct', 'Needs a comma'];
                    const r = rng.int(1, 5);
                    if (r <= 2) {
                        const e = fresh(rng, COMPLEX, 'COMPLEX');
                        if (r === 1) return { q: subFirst(e), ans: LA.choice2('Correct', opts), hint: 'Does the sentence START with a waiting word like because, when or if?', sol: `The <i>${e[2]}</i> part comes first, and it has a comma after it. Correct!` };
                        return { q: subFirstNoComma(e), ans: LA.choice2('Needs a comma', opts), hint: 'Does the sentence START with a waiting word like because, when or if?', sol: `The <i>${e[2]}</i> part comes first, so it needs a comma after it: <i>${subFirst(e)}</i>` };
                    }
                    if (r === 3) {
                        const e = fresh(rng, COMPLEX, 'COMPLEX');
                        return { q: mainFirst(e), ans: LA.choice2('Correct', opts), hint: 'Where is the waiting word — at the start or in the middle?', sol: `The <i>${e[2]}</i> part comes second, so no comma is needed.` };
                    }
                    const e = fresh(rng, COMPOUND, 'COMPOUND');
                    if (r === 4) return { q: compound(e), ans: LA.choice2('Correct', opts), hint: 'Are two complete sentences joined by and, but, or, so?', sol: `Two complete sentences are joined with a comma + <i>${e[2]}</i>. Correct!` };
                    return { q: `${e[0]} ${e[2]} ${lc(e[1])}.`, ans: LA.choice2('Needs a comma', opts), hint: 'Are two complete sentences joined by and, but, or, so?', sol: `Two complete sentences are joined, so put a comma before <i>${e[2]}</i>: <i>${compound(e)}</i>` };
                },
            },
            {
                id: 'grid-fill', name: 'Fill the sentence-builder grid', level: 1,
                directions: 'One box in each sentence-builder row is empty. Circle the words that belong in that box.',
                gen(rng) {
                    const k = rng.int(0, GRID.length - 1), r = GRID[k];
                    const col = rng.int(1, 4);
                    const others = rng.sample(GRID.filter((_, j) => j !== k), 2);
                    const otherCols = rng.sample([1, 2, 3, 4].filter(c => c !== col), 2);
                    return {
                        topic: 'grid-' + k,
                        q: `Which words belong in the <b>${GRID_HEAD[col]}</b> box?${gridRow(r, col)}`,
                        ans: LA.mc(rng, r[col], [others[0][otherCols[0]], others[1][otherCols[1]]], { inline: true }),
                        hint: `Read the column heading: <i>${GRID_HEAD[col]}</i>. Which choice answers that question?`,
                        sol: `<b>${r[col]}</b> answers <i>${GRID_HEAD[col]}</i>: <i>${gridSentence(r)}</i>`,
                    };
                },
            },
            {
                id: 'join-subjects', name: 'Join the subjects', level: 2,
                directions: 'Combine the two sentences by joining the subjects with <b>and</b>. Write the new sentence.',
                gen(rng) {
                    const p = subjPair(rng);
                    return {
                        q: `${p.s1} ${p.s2}`,
                        ans: LA.rewrite(p.ans, [p.ans, p.alt]),
                        hint: 'Both people do the same thing. Write both names with and, then the action once. Check the verb!',
                        sol: `Two subjects share one action: <i>${p.ans}</i> With two subjects, <i>${p.act[0]}</i> becomes <i>${p.act[1]}</i>.`,
                    };
                },
            },
            {
                id: 'join-predicates', name: 'Join the predicates', level: 2,
                directions: 'Combine the two sentences by joining the predicates with <b>and</b>. Write the new sentence.',
                gen(rng) {
                    const s = rng.pick(DOERS);
                    const [p1, p2] = rng.pick(PREDS);
                    const ans = `${s} ${p1} and ${p2}.`;
                    return {
                        q: `${s} ${p1}. ${s} ${p2}.`,
                        ans: LA.rewrite(ans),
                        hint: `The subject is the same in both sentences. Write <i>${s}</i> once, then both actions joined by and.`,
                        sol: `One subject doing two things: <i>${ans}</i> No comma is needed between two predicates.`,
                    };
                },
            },
            {
                id: 'combine-conj', name: 'Make a compound sentence', level: 2,
                directions: 'Combine the two sentences with a comma and the joining word in ( ). Write the new sentence.',
                gen(rng) {
                    const e = rng.bool(0.85) ? fresh(rng, COMPOUND, 'COMPOUND') : fresh(rng, OR_CHOICE, 'OR_CHOICE');
                    const ans = compound(e);
                    return {
                        q: `${e[0]}. ${cap(e[1])}. (${e[2]})`,
                        ans: LA.rewrite(ans),
                        hint: 'Change the first period to a comma, add the joining word, and make the next word lowercase (unless it is a name or I).',
                        sol: `<i>${ans}</i> — the comma comes right before <i>${e[2]}</i>, which ${MEANS[e[2]]}.`,
                    };
                },
            },
            {
                id: 'combine-because', name: 'Combine with because, when, while…', level: 2,
                directions: 'Combine the two sentences using the word in ( ). Put that word in the MIDDLE of the new sentence.',
                gen(rng) {
                    const e = fresh(rng, COMBINE, 'COMPLEX');
                    const ans = mainFirst(e);
                    const acc = [ans];
                    if (e[2] === 'although') acc.push(`${e[0]}, ${e[2]} ${e[1]}.`);
                    return {
                        q: `${e[0]}. ${cap(e[1])}. (${e[2]})`,
                        ans: LA.rewrite(ans, acc),
                        hint: `Keep the first sentence first. Take out the period and put <i>${e[2]}</i> in front of the second idea.`,
                        sol: `<i>${ans}</i> — <i>${e[2]}</i> ${SUB_MEANS[e[2]]}. The ${e[2]}-part comes second, so no comma.`,
                    };
                },
            },
            {
                id: 'fix-mistake', name: 'Which combined sentence is right?', level: 2,
                directions: 'Which sentence combines the two sentences correctly? Circle the letter.',
                gen(rng) {
                    const p = subjPair(rng);
                    const agree = `${p.a} and ${lc(p.b)} ${p.act[0]} ${p.act[2]}.`;
                    const extra = `${p.a} and ${lc(p.b)} they ${p.act[1]} ${p.act[2]}.`;
                    const splice = `${p.a} ${p.act[0]} ${p.act[2]}, ${lc(p.b)} ${p.act[0]} ${p.act[2]}.`;
                    return {
                        q: `${p.s1} ${p.s2}`,
                        ans: LA.mc(rng, p.ans, [agree, extra, splice]),
                        hint: 'Check three things: the verb must go with TWO subjects, there is no extra "they," and it is not two sentences glued with a comma.',
                        sol: `<i>${p.ans}</i> is right. <i>${p.act[0]}</i> does not agree with two subjects, the extra <i>they</i> repeats the subject, and the comma version is a comma splice.`,
                    };
                },
            },
            {
                id: 'stretch-match', name: 'Find the stretched sentence', level: 2,
                directions: 'Read the question. Circle the letter of the sentence that answers ALL the questions.',
                gen(rng) {
                    const e = fresh(rng, STRETCH, 'STRETCH');
                    const need = rng.sample(CATS, 3);
                    const missing = CATS.find(c => !need.includes(c));
                    const pickD = cs => Object.fromEntries(cs.map(c => [c, rng.pick(e[c])]));
                    const right = pickD(need);
                    // Each wrong choice leaves out one of the needed details (and adds the unneeded one instead).
                    const drop = rng.sample(need, 2);
                    const wrong = drop.map(x => pickD(need.filter(c => c !== x).concat(missing)));
                    const whenFirst = rng.bool();
                    const askList = need.slice().sort((a, b) => CATS.indexOf(a) - CATS.indexOf(b)).map(c => `<b>${CAT_WORD[c]}</b>`);
                    return {
                        q: `Which sentence tells ${askList[0]}, ${askList[1]} and ${askList[2]}?`,
                        ans: LA.mc(rng, build(e, right, null, whenFirst), wrong.map(d => build(e, d, null, whenFirst))),
                        hint: 'Check each choice for each question. One detail is missing from each wrong choice.',
                        sol: `${build(e, right, null, whenFirst)} — ${need.map(c => `${CAT_WORD[c]}: <i>${right[c]}</i>`).join('; ')}.`,
                    };
                },
            },
            {
                id: 'grid-sentence', name: 'Write the grid row as a sentence', level: 2,
                directions: 'Write each sentence-builder row as one sentence. Keep the words in the order of the columns, and add a capital letter and a period.',
                gen(rng) {
                    const k = rng.int(0, GRID.length - 1), r = GRID[k].map((c, j) => (j === 0 ? c.toLowerCase() : c));
                    const ans = gridSentence(GRID[k]);
                    return {
                        topic: 'grid-' + k,
                        q: gridRow(r, -1),
                        ans: LA.rewrite(ans),
                        hint: 'Read the boxes from left to right. Capitalize the first word and end with a period.',
                        sol: `<i>${ans}</i> — which one, what kind, who or what, did what, and where or when.`,
                    };
                },
            },
            {
                id: 'exact-subject', name: 'Tell exactly who or what', level: 2,
                directions: 'Replace the underlined words with an EXACT subject that fits the sentence. Circle the letter.',
                gen(rng) {
                    const [s, exact, vague, wrong] = rng.pick(EXACT);
                    const m = s.match(/\{(.+)\}/)[1];
                    return {
                        q: s.replace(/\{(.+)\}/, '<u>$1</u>'),
                        ans: LA.mc(rng, exact, [vague, wrong], { inline: true }),
                        hint: 'The best choice names exactly who or what — and it must fit every clue in the sentence.',
                        sol: `<b>${exact}</b> names exactly who or what and fits the clues. <i>${vague}</i> is still as blurry as <i>${m.toLowerCase()}</i>, and <i>${wrong.toLowerCase()}</i> does not fit what the sentence says.`,
                    };
                },
            },
            {
                id: 'flip-because', name: 'Put the waiting part first', level: 3,
                directions: 'Combine the two sentences using the word in ( ). START the new sentence with that word, and remember the comma.',
                gen(rng) {
                    const e = fresh(rng, COMBINE, 'COMPLEX');
                    const ans = subFirst(e);
                    return {
                        q: `${e[0]}. ${cap(e[1])}. (${e[2]})`,
                        ans: LA.rewrite(ans),
                        hint: `Begin with <i>${cap(e[2])} ${e[1]}</i>. Where does the comma go? Is the next word still a capital?`,
                        sol: `<i>${ans}</i> — the ${e[2]}-part comes first, so a comma follows it. The first word of the other part is no longer at the start, so it is lowercase (unless it is a name or I).`,
                    };
                },
            },
            {
                id: 'combine-three', name: 'Three facts, one sentence', level: 3,
                directions: 'Which sentence combines all three sentences best? Circle the letter.',
                gen(rng) {
                    const [n, size, color, pred] = fresh(rng, THREE, 'THREE');
                    const facts = rng.shuffle([`The ${n} was ${size}.`, `The ${n} was ${color}.`]);
                    const right = `The ${size} ${color} ${n} ${pred}.`;
                    const dropped = rng.bool() ? `The ${color} ${n} ${pred}.` : `The ${size} ${n} ${pred}.`;
                    const splice = `The ${n} was ${size} and ${color}, it ${pred}.`;
                    const runon = `The ${n} was ${size} the ${n} was ${color} it ${pred}.`;
                    return {
                        q: `${facts[0]} ${facts[1]} The ${n} ${pred}.`,
                        ans: LA.mc(rng, right, [dropped, splice, runon]),
                        hint: 'The best choice keeps ALL three facts and is one correct sentence — not a run-on or a comma splice.',
                        sol: `<i>${right}</i> keeps every fact in one smooth sentence. One choice leaves out a fact, one is a comma splice, and one is a run-on.`,
                    };
                },
            },
            {
                id: 'stretch-it', name: 'Stretch the sentence', level: 3,
                directions: 'Stretch each sentence. Add details that tell what kind, where, when and how. Write the new sentence.',
                gen(rng) {
                    const e = fresh(rng, STRETCH, 'STRETCH');
                    const d = { kind: e.kind[0], where: e.where[0], when: e.when[0], how: e.how[0] };
                    return {
                        q: `The ${e.n} ${e.v}.`,
                        ans: LA.open(build(e, d, null, true), ['It tells what kind (a describing word before the noun).', 'It tells where.', 'It tells when (with a comma if it comes first).', 'It tells how.', 'It is still ONE complete sentence that makes sense.'], { lines: 2 }),
                        hint: `Ask: What kind of ${e.n}? Where? When? How?`,
                        sol: 'Any details work if they answer all four questions and the sentence still makes sense.',
                    };
                },
            },
            {
                id: 'five-w', name: 'Stretch with the 5 Ws', level: 3,
                directions: 'Ask Who? What? When? Where? Why? about the bare sentence. Answer at least three of them in the chart, then write ONE stretched sentence.',
                gen(rng) {
                    const [bare, notes, sample] = rng.pick(FIVE_W);
                    const org = '<table class="la-organizer"><tr><th>Who?</th><th>What?</th><th>When?</th><th>Where?</th><th>Why?</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>';
                    return {
                        q: `Bare sentence: <b>${bare}</b>`,
                        ans: LA.open(`${sample}<br><small>(${notes})</small>`, ['It answers at least three of the 5 Ws.', 'The subject is exact (not just "the animal" or "someone").', 'It is ONE complete sentence that makes sense.', 'A when-part at the start is followed by a comma.'], { lines: 2, organizer: org }),
                        hint: 'Who exactly? When? Where? Why? Use a phrase like "on the field" or "after dinner" for where and when.',
                        sol: 'Any answers work if the sentence makes sense and answers at least three of the Ws.',
                    };
                },
            },
            {
                id: 'combine-paragraph', name: 'Smooth out a choppy paragraph', level: 3,
                directions: 'Writing task. Rewrite the choppy paragraph so it flows. Combine sentences that belong together, but keep every fact.',
                gen(rng) {
                    const [bad, good] = fresh(rng, CHOPPY, 'CHOPPY');
                    return {
                        q: `<i>${bad}</i>`,
                        ans: LA.open(good, ['I kept every fact.', 'I joined sentences with the same subject or action using and.', 'I used a comma + and, but, or, so — or because, when, while — at least once.', 'I moved describing words in front of the noun.', 'There are no run-ons or comma splices.'], { lines: 5 }),
                        hint: 'Look for repeated subjects (He… He…) and for describing sentences (It was brown.) that can move in front of a noun.',
                        sol: 'There are many good ways to combine these. Your version should be shorter, keep every fact, and read smoothly aloud.',
                    };
                },
            },
            {
                id: 'writing-task', name: 'Writing task: a smooth paragraph', level: 3,
                directions: 'Writing task. Plan in the chart, then write your paragraph on the lines.',
                gen(rng) {
                    const [topic, sample] = rng.pick(TASKS);
                    const org = `<table class="la-organizer"><tr><th style="width:38%">Kind of sentence</th><th>My sentence idea</th></tr>
                        <tr><td>Two ideas joined with <b>, and / , but / , so</b></td><td></td></tr>
                        <tr><td>A sentence with <b>because</b> or <b>when</b></td><td></td></tr>
                        <tr><td>A stretched sentence (what kind + where + when)</td><td></td></tr>
                        <tr><td>Two more sentences</td><td></td></tr></table>`;
                    return {
                        q: `Write a paragraph of 5 or 6 sentences about <b>${topic}</b>. Use at least one compound sentence (comma + and, but or so), one sentence with <i>because</i> or <i>when</i>, and one stretched sentence.`,
                        ans: LA.open(sample, ['At least one sentence joins two ideas with a comma + and, but or so.', 'At least one sentence uses because or when (with a comma if that part comes first).', 'At least one sentence is stretched with what kind, where and when.', 'It mixes short and long sentences.', 'No run-ons or comma splices.'], { lines: 8, organizer: org }),
                        hint: 'Fill in the chart first. Then read your paragraph aloud: does it flow?',
                        sol: 'Your paragraph should use all three kinds of sentences and stay on the topic.',
                    };
                },
            },
        ],
        assignment: [
            ['choose-joiner', 4], ['stretch-question', 4], ['comma-check', 4], ['grid-fill', 3],
            ['join-subjects', 3], ['join-predicates', 3], ['combine-conj', 3], ['combine-because', 3], ['fix-mistake', 3], ['stretch-match', 3], ['grid-sentence', 2], ['exact-subject', 2],
            ['flip-because', 3], ['combine-three', 3], ['stretch-it', 2], ['five-w', 1], ['combine-paragraph', 1], ['writing-task', 1],
        ],
    });
})();
