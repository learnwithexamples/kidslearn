/* Writing · Step 1 · Complete Sentences: Fragments & Run-ons */
(function () {
    'use strict';

    // ── Helpers ──
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    // Words that keep their capital letter in the middle of a sentence.
    const PROPER = /^(I|Maya|Leo|Owen|Ana|Ravi|Kim|Jamal|Sofia|Mia|Sam|Rosa|Max|Ella|Lily|Tom|Jada|Dad|Mom|Grandma|Grandpa|Aunt|Uncle|Priya|Hana|Benjamin|Elena|Mr\.|Ms\.|Mrs\.)\b/;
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
    const noDot = s => s.replace(/[.!?]$/, '');
    const i = s => `<i>${s}</i>`;
    const SFR = ['Sentence', 'Fragment'];

    // ── Complete sentences (a few are short, a few begin with a phrase or clause, a few are commands) ──
    const SENT = [
        'Owls hunt at night.', 'Birds sing.', 'The robot cleaned my room.', 'She laughed.', 'It snowed.', 'They cheered.',
        'My grandmother grows peppers on her balcony.', 'The bus was late again.', 'We built a snowman with a carrot nose.',
        'Turtles can live for a very long time.', 'The soup is too hot.', 'Our team won the spelling bee.',
        'Lightning flashed across the sky.', 'Dogs wag their tails when they are happy.', 'I lost my left sneaker.',
        'The museum opens at nine o\'clock.', 'A bee landed on my sandwich.', 'Because it was raining, we played inside.',
        'When the bell rang, the students lined up.', 'After lunch, we went to the library.', 'Under the bed, my cat found a sock.',
        'Mr. Chen teaches music.', 'The tiny seed grew into a giant sunflower.', 'Penguins cannot fly.',
        'My brother and I washed the car.', 'The moon looked like a silver coin.', 'Elena read three books over the weekend.',
        'Pancakes are my favorite breakfast.', 'The puppy chewed my homework.', 'The kids raced to the playground.',
        'A rainbow appeared after the storm.', 'Our neighbor plays the trumpet every evening.', 'The library was quiet.',
        'Thunder rumbled in the distance.', 'Bats are mammals.', 'The squirrel buried an acorn.', 'Grandpa fixed the squeaky door.',
        'Ice melts in the sun.', 'Everyone clapped.', 'Mom found her keys in the freezer.', 'The train arrived on time.',
        'Sharks have several rows of teeth.', 'Ants work together to carry food.', 'The new student smiled at me.',
        'Wash your hands before dinner.', 'Watch out for that puddle!', 'Is it time for recess yet?', 'Please close the door.',
        'If it snows tomorrow, we will go sledding.', 'Although the hill was steep, Max kept pedaling.',
    ];
    const COMMANDS = ['Wash your hands before dinner.', 'Watch out for that puddle!', 'Please close the door.'];

    // ── Fragments: f = the fragment, t = what is missing, fix = one good fix,
    //    still = a "fix" that is still a fragment, ro = a "fix" that became a run-on ──
    const FRAG = [
        // missing a subject (who or what?)
        { t: 'subj', f: 'Planted tomatoes in the garden.', fix: 'Grandma planted tomatoes in the garden.', still: 'Planted tomatoes and peppers in the sunny garden.', ro: 'Grandma planted tomatoes in the garden they grew fast.' },
        { t: 'subj', f: 'Ran all the way to the bus stop.', fix: 'Jamal ran all the way to the bus stop.', still: 'Ran all the way to the bus stop in the rain.', ro: 'Jamal ran all the way to the bus stop the bus was late.' },
        { t: 'subj', f: 'Barked at the mail carrier.', fix: 'Our dog barked at the mail carrier.', still: 'Barked loudly at the mail carrier this morning.', ro: 'Our dog barked at the mail carrier she gave him a treat.' },
        { t: 'subj', f: 'Built a fort out of couch cushions.', fix: 'My cousins built a fort out of couch cushions.', still: 'Built a giant fort out of couch cushions and blankets.', ro: 'My cousins built a fort out of couch cushions it fell down.' },
        { t: 'subj', f: 'Swam across the pond.', fix: 'A family of ducks swam across the pond.', still: 'Swam slowly across the quiet pond.', ro: 'A family of ducks swam across the pond they were looking for bread.' },
        { t: 'subj', f: 'Scored two goals in the second half.', fix: 'Priya scored two goals in the second half.', still: 'Scored two amazing goals in the second half of the game.', ro: 'Priya scored two goals in the second half her team won.' },
        { t: 'subj', f: 'Hopped from one lily pad to another.', fix: 'The green frog hopped from one lily pad to another.', still: 'Hopped quickly from one lily pad to another.', ro: 'The green frog hopped from one lily pad to another it caught a fly.' },
        { t: 'subj', f: 'Sleeps in a basket by the window.', fix: 'My cat sleeps in a basket by the window.', still: 'Sleeps all day in a soft basket by the window.', ro: 'My cat sleeps in a basket by the window the sun keeps her warm.' },
        { t: 'subj', f: 'Carried the heavy boxes up the stairs.', fix: 'Uncle Ray carried the heavy boxes up the stairs.', still: 'Carried the heavy boxes slowly up the stairs.', ro: 'Uncle Ray carried the heavy boxes up the stairs he was tired.' },
        { t: 'subj', f: 'Is the tallest girl in our class.', fix: 'Hana is the tallest girl in our class.', still: 'Is the tallest and fastest girl in our class.', ro: 'Hana is the tallest girl in our class she plays basketball.' },
        { t: 'subj', f: 'Painted a mural on the gym wall.', fix: 'The art club painted a mural on the gym wall.', still: 'Painted a huge, colorful mural on the gym wall.', ro: 'The art club painted a mural on the gym wall it shows a jungle.' },
        { t: 'subj', f: 'Splashed through every puddle on the way home.', fix: 'My little brother splashed through every puddle on the way home.', still: 'Splashed happily through every muddy puddle on the way home.', ro: 'My little brother splashed through every puddle on the way home his boots got soaked.' },
        { t: 'subj', f: 'Fixed the flat tire on my bike.', fix: 'Grandpa fixed the flat tire on my bike.', still: 'Fixed the flat front tire on my old bike.', ro: 'Grandpa fixed the flat tire on my bike it took ten minutes.' },
        { t: 'subj', f: 'Was the first one to finish the puzzle.', fix: 'Ravi was the first one to finish the puzzle.', still: 'Was the very first one to finish the hard puzzle.', ro: 'Ravi was the first one to finish the puzzle he did it in an hour.' },
        { t: 'subj', f: 'Climbed to the top of the jungle gym.', fix: 'The twins climbed to the top of the jungle gym.', still: 'Climbed all the way to the top of the tall jungle gym.', ro: 'The twins climbed to the top of the jungle gym they waved to us.' },
        { t: 'subj', f: 'Will visit the science museum on Friday.', fix: 'Our class will visit the science museum on Friday.', still: 'Will visit the science museum on Friday morning.', ro: 'Our class will visit the science museum on Friday we will see dinosaur bones.' },
        // missing a predicate (what happens? what is it?)
        { t: 'pred', f: 'The tired hikers.', fix: 'The tired hikers rested by the stream.', still: 'The tired hikers on the long, rocky trail.', ro: 'The tired hikers rested by the stream they drank cold water.' },
        { t: 'pred', f: 'My cousin from Ohio.', fix: 'My cousin from Ohio is visiting this week.', still: 'My cousin from Ohio with the curly red hair.', ro: 'My cousin from Ohio is visiting this week she loves to skate.' },
        { t: 'pred', f: 'A huge brown bear with two cubs.', fix: 'A huge brown bear with two cubs crossed the road.', still: 'A huge brown bear with two fuzzy cubs.', ro: 'A huge brown bear with two cubs crossed the road the cars stopped.' },
        { t: 'pred', f: 'The new library on Maple Street.', fix: 'The new library on Maple Street has a reading garden.', still: 'The new library on Maple Street near the bakery.', ro: 'The new library on Maple Street has a reading garden kids love it.' },
        { t: 'pred', f: 'The last slice of pizza.', fix: 'The last slice of pizza disappeared.', still: 'The last cheesy slice of pizza in the box.', ro: 'The last slice of pizza disappeared my brother ate it.' },
        { t: 'pred', f: 'A shiny red bicycle with a bell.', fix: 'A shiny red bicycle with a bell leaned against the fence.', still: 'A shiny red bicycle with a silver bell.', ro: 'A shiny red bicycle with a bell leaned against the fence it was mine.' },
        { t: 'pred', f: 'The girl in the yellow raincoat.', fix: 'The girl in the yellow raincoat jumped in every puddle.', still: 'The girl in the yellow raincoat and green boots.', ro: 'The girl in the yellow raincoat jumped in every puddle she got wet.' },
        { t: 'pred', f: 'The tallest tree in the park.', fix: 'The tallest tree in the park is an old oak.', still: 'The tallest and oldest tree in the whole park.', ro: 'The tallest tree in the park is an old oak owls live in it.' },
        { t: 'pred', f: 'Grandma\'s famous banana bread.', fix: 'Grandma\'s famous banana bread won a blue ribbon.', still: 'Grandma\'s famous banana bread with walnuts.', ro: 'Grandma\'s famous banana bread won a blue ribbon everyone wanted a slice.' },
        { t: 'pred', f: 'The baby goat with floppy ears.', fix: 'The baby goat with floppy ears nibbled my sleeve.', still: 'The baby goat with soft, floppy ears.', ro: 'The baby goat with floppy ears nibbled my sleeve it was hungry.' },
        { t: 'pred', f: 'The noisy crowd at the stadium.', fix: 'The noisy crowd at the stadium cheered for the home team.', still: 'The noisy, excited crowd at the stadium.', ro: 'The noisy crowd at the stadium cheered for the home team the players waved.' },
        { t: 'pred', f: 'A spaceship made of cardboard.', fix: 'A spaceship made of cardboard stood in our living room.', still: 'A spaceship made of cardboard and tape.', ro: 'A spaceship made of cardboard stood in our living room my sister built it.' },
        { t: 'pred', f: 'The old wooden boat at the dock.', fix: 'The old wooden boat at the dock needs a new coat of paint.', still: 'The old wooden boat with the torn sail at the dock.', ro: 'The old wooden boat at the dock needs a new coat of paint it is peeling.' },
        { t: 'pred', f: 'Our class pet, a fuzzy hamster named Nugget.', fix: 'Our class pet, a fuzzy hamster named Nugget, escaped from his cage.', still: 'Our class pet, a fuzzy brown hamster named Nugget.', ro: 'Our class pet, a fuzzy hamster named Nugget, escaped from his cage we found him in the closet.' },
        { t: 'pred', f: 'The smell of fresh popcorn.', fix: 'The smell of fresh popcorn filled the theater.', still: 'The warm, buttery smell of fresh popcorn.', ro: 'The smell of fresh popcorn filled the theater my stomach growled.' },
        { t: 'pred', f: 'Three gray kittens in a basket.', fix: 'Three gray kittens in a basket mewed for their mother.', still: 'Three tiny gray kittens in a soft basket.', ro: 'Three gray kittens in a basket mewed for their mother she came running.' },
        // missing both: a phrase that only tells where, when or how
        { t: 'both', f: 'Under the old bridge.', fix: 'Two turtles sunned themselves under the old bridge.', still: 'Under the old stone bridge by the river.', ro: 'Two turtles sunned themselves under the old bridge they looked sleepy.' },
        { t: 'both', f: 'After lunch on Friday.', fix: 'We will have a spelling bee after lunch on Friday.', still: 'After a quick lunch on Friday afternoon.', ro: 'We will have a spelling bee after lunch on Friday I am ready.' },
        { t: 'both', f: 'In the bottom of my backpack.', fix: 'I found a squashed banana in the bottom of my backpack.', still: 'In the very bottom of my old backpack.', ro: 'I found a squashed banana in the bottom of my backpack it was brown.' },
        { t: 'both', f: 'Across the busy street.', fix: 'The crossing guard helped us across the busy street.', still: 'Across the busy street near the school.', ro: 'The crossing guard helped us across the busy street we said thank you.' },
        { t: 'both', f: 'During the long car ride.', fix: 'We played word games during the long car ride.', still: 'During the long, bumpy car ride to Grandpa\'s house.', ro: 'We played word games during the long car ride my sister won.' },
        { t: 'both', f: 'On top of the refrigerator.', fix: 'The cookie jar sits on top of the refrigerator.', still: 'On top of the tall white refrigerator.', ro: 'The cookie jar sits on top of the refrigerator I can\'t reach it.' },
        { t: 'both', f: 'Through the dark tunnel.', fix: 'The train rumbled through the dark tunnel.', still: 'Through the long, dark tunnel under the mountain.', ro: 'The train rumbled through the dark tunnel the lights flickered.' },
        { t: 'both', f: 'Next to the fire station.', fix: 'Our new bakery is next to the fire station.', still: 'Right next to the big red fire station.', ro: 'Our new bakery is next to the fire station the firefighters buy muffins there.' },
        { t: 'both', f: 'Early in the morning.', fix: 'The birds start singing early in the morning.', still: 'Early in the cold, gray morning.', ro: 'The birds start singing early in the morning they wake me up.' },
        { t: 'both', f: 'Along the sandy beach.', fix: 'We collected shells along the sandy beach.', still: 'Along the warm, sandy beach by the pier.', ro: 'We collected shells along the sandy beach one had a crab inside.' },
        { t: 'both', f: 'Behind the garage.', fix: 'A rabbit is hiding behind the garage.', still: 'Behind the old garage near the fence.', ro: 'A rabbit is hiding behind the garage it has two babies.' },
        { t: 'both', f: 'With a big, goofy smile.', fix: 'Dad answered the door with a big, goofy smile.', still: 'With a big, goofy smile on his face.', ro: 'Dad answered the door with a big, goofy smile he was wearing a costume.' },
        { t: 'both', f: 'Inside the old treehouse.', fix: 'We keep our comic books inside the old treehouse.', still: 'Inside the old treehouse at the edge of the woods.', ro: 'We keep our comic books inside the old treehouse nobody else knows about them.' },
        { t: 'both', f: 'At the end of the long hallway.', fix: 'The art room is at the end of the long hallway.', still: 'At the very end of the long, quiet hallway.', ro: 'The art room is at the end of the long hallway it smells like paint.' },
        { t: 'both', f: 'Without a single sound.', fix: 'The cat crept across the floor without a single sound.', still: 'Without a single sound or a single word.', ro: 'The cat crept across the floor without a single sound the mouse never heard it.' },
        { t: 'both', f: 'Over the fence and into the garden.', fix: 'The soccer ball bounced over the fence and into the garden.', still: 'Over the tall fence and into the vegetable garden.', ro: 'The soccer ball bounced over the fence and into the garden it squashed a tomato.' },
        // not a complete thought: begins with because, when, if… and leaves you hanging
        { t: 'thought', f: 'Because it was raining.', fix: 'We stayed inside because it was raining.', still: 'Because it was raining all day long.', ro: 'Because it was raining, we stayed inside we played board games.' },
        { t: 'thought', f: 'When the bell rang.', fix: 'When the bell rang, everyone lined up.', still: 'When the loud school bell rang.', ro: 'When the bell rang, everyone lined up we went to lunch.' },
        { t: 'thought', f: 'If you finish your homework.', fix: 'If you finish your homework, we can go to the park.', still: 'If you finish all of your homework.', ro: 'If you finish your homework, we can go to the park we can bring the dog.' },
        { t: 'thought', f: 'After we ate dinner.', fix: 'After we ate dinner, we went for a walk.', still: 'After we ate a big spaghetti dinner.', ro: 'After we ate dinner, we went for a walk the moon was full.' },
        { t: 'thought', f: 'Although the water was cold.', fix: 'Although the water was cold, we jumped right in.', still: 'Although the water in the lake was cold.', ro: 'Although the water was cold, we jumped right in we screamed.' },
        { t: 'thought', f: 'Since my sister was sick.', fix: 'Since my sister was sick, she stayed home from school.', still: 'Since my little sister was sick with a cold.', ro: 'Since my sister was sick, she stayed home from school I brought her soup.' },
        { t: 'thought', f: 'Before the movie started.', fix: 'We bought popcorn before the movie started.', still: 'Before the funny movie started.', ro: 'We bought popcorn before the movie started it was buttery.' },
        { t: 'thought', f: 'While Dad cooked breakfast.', fix: 'While Dad cooked breakfast, I set the table.', still: 'While Dad cooked a big breakfast.', ro: 'While Dad cooked breakfast, I set the table my brother poured juice.' },
        { t: 'thought', f: 'Until the snow melted.', fix: 'The sled stayed in the yard until the snow melted.', still: 'Until all of the snow melted.', ro: 'The sled stayed in the yard until the snow melted we put it away.' },
        { t: 'thought', f: 'As soon as the game ended.', fix: 'As soon as the game ended, the fans rushed onto the field.', still: 'As soon as the long game ended.', ro: 'As soon as the game ended, the fans rushed onto the field they were so happy.' },
        { t: 'thought', f: 'Whenever my puppy hears thunder.', fix: 'Whenever my puppy hears thunder, he hides under the bed.', still: 'Whenever my little puppy hears loud thunder.', ro: 'Whenever my puppy hears thunder, he hides under the bed he shakes.' },
        { t: 'thought', f: 'Unless we leave right now.', fix: 'We will miss the bus unless we leave right now.', still: 'Unless we leave the house right now.', ro: 'Unless we leave right now, we will miss the bus it comes at eight.' },
        { t: 'thought', f: 'Once the sun goes down.', fix: 'Once the sun goes down, the bats come out.', still: 'Once the hot summer sun goes down.', ro: 'Once the sun goes down, the bats come out they hunt for mosquitoes.' },
        { t: 'thought', f: 'Even though the test was hard.', fix: 'Even though the test was hard, Elena finished it on time.', still: 'Even though the math test was very hard.', ro: 'Even though the test was hard, Elena finished it on time she checked every answer.' },
        { t: 'thought', f: 'Whenever Grandma visits.', fix: 'Whenever Grandma visits, she brings a jar of homemade jam.', still: 'Whenever Grandma visits on the weekend.', ro: 'Whenever Grandma visits, she brings a jar of homemade jam we eat it on toast.' },
        { t: 'thought', f: 'Because the bus was late.', fix: 'Because the bus was late, we missed the first bell.', still: 'Because the yellow school bus was late.', ro: 'Because the bus was late, we missed the first bell the teacher understood.' },
    ];
    const waitWord = s => s.match(/^(as soon as|even though|\w+)/i)[0];
    const MISSING = {
        subj: 'a subject (who or what)',
        pred: 'a predicate (what happens or what is)',
        both: 'both a subject and a predicate',
        thought: 'a complete thought (it leaves you hanging)',
    };
    const MISSING_LIST = [MISSING.subj, MISSING.pred, MISSING.both, MISSING.thought];
    const whyFrag = e => ({
        subj: `${i(e.f)} tells what happened, but not <b>who or what</b> did it. It is missing a subject.`,
        pred: `${i(e.f)} names who or what, but never tells <b>what happens</b> or what it is. It is missing a predicate.`,
        both: `${i(e.f)} only tells where, when or how. There is no who-or-what and no action: it is missing both a subject and a predicate.`,
        thought: `${i(e.f)} has a subject and a verb, but the word <b>${waitWord(e.f).toLowerCase()}</b> makes us wait for more. It is not a complete thought.`,
    }[e.t]);

    // ── Pairs of complete sentences: a run-on waiting to happen. [first, second, joining word] ──
    const PAIRS = [
        ['Maya plays the drums', 'she practices every day', 'and'], ['The bell rang', 'we ran outside', 'so'],
        ['Leo found a shell', 'it was pink inside', 'and'], ['It started to rain', 'we went inside', 'so'],
        ['I wanted to go swimming', 'the pool was closed', 'but'], ['My dog loves the park', 'he chases squirrels there', 'and'],
        ['The movie was long', 'nobody fell asleep', 'but'], ['We missed the bus', 'Mom drove us to school', 'so'],
        ['Owen likes apples', 'his sister likes pears', 'but'], ['The cake smelled delicious', 'we couldn\'t wait to eat it', 'so'],
        ['Our class planted seeds', 'the sprouts came up a week later', 'and'], ['The snow was deep', 'the plows cleared the roads by noon', 'but'],
        ['Ana studied hard', 'she got an A on the test', 'so'], ['The puppy was tiny', 'it had enormous paws', 'but'],
        ['Grandpa tells funny stories', 'we always laugh', 'and'], ['The lights went out', 'we used flashlights', 'so'],
        ['I knocked on the door', 'nobody answered', 'but'], ['Ravi kicked the ball', 'it flew into the net', 'and'],
        ['The river was too deep to cross', 'we looked for a bridge', 'so'], ['Bats sleep during the day', 'they hunt for insects at night', 'and'],
        ['The museum was closed', 'we went to the zoo instead', 'so'], ['My brother is tall', 'he can reach the top shelf', 'so'],
        ['We set up the tent', 'Dad started the campfire', 'and'], ['The test was hard', 'I finished it on time', 'but'],
        ['Kim forgot her umbrella', 'she got soaked', 'so'], ['Hummingbirds are tiny', 'they can fly backward', 'and'],
        ['The soup was too hot', 'I blew on it', 'so'], ['Jamal wanted a puppy', 'his building did not allow pets', 'but'],
        ['The wind howled all night', 'the windows rattled', 'and'], ['Our team practiced every day', 'we won the championship', 'so'],
        ['The baby was sleeping', 'we whispered', 'so'], ['I like strawberries', 'I don\'t like blueberries', 'but'],
        ['The library has a new computer lab', 'kids can use it after school', 'and'], ['Mia lost her mitten', 'her friend helped her find it', 'but'],
        ['The parrot can say hello', 'it can whistle a song', 'and'], ['The road was icy', 'the bus drove slowly', 'so'],
        ['We looked everywhere for the cat', 'she was asleep in the laundry basket', 'but'], ['The plant needed sunlight', 'we moved it to the window', 'so'],
        ['Dad made pancakes', 'I squeezed fresh orange juice', 'and'], ['The volcano rumbled', 'smoke rose from the top', 'and'],
        ['My shoes were muddy', 'I left them by the door', 'so'], ['Sofia is shy', 'she sang a solo at the concert', 'but'],
        ['The goldfish swam in circles', 'the cat watched it closely', 'and'], ['Our car broke down', 'we waited for the tow truck', 'so'],
        ['Rosa tried to lift the box', 'it was too heavy', 'but'], ['Ella planted a sunflower', 'it grew taller than the fence', 'and'],
        ['The bakery was out of bagels', 'we bought muffins instead', 'so'], ['Max wanted to stay up late', 'his mom said no', 'but'],
        ['The wind grabbed our beach umbrella', 'it rolled down the sand', 'and'], ['The ice cream truck came down our street', 'we ran outside with our coins', 'so'],
        ['Lily is only six', 'she can already read chapter books', 'but'], ['The museum has a dinosaur skeleton', 'it is taller than a giraffe', 'and'],
        ['Our fridge was empty', 'Dad went to the store', 'so'], ['Tom forgot his lines in the play', 'the audience clapped anyway', 'but'],
        ['The kite got stuck in a tree', 'Grandpa used a ladder to get it down', 'so'], ['Jada loves to paint', 'she hangs her pictures in the hallway', 'and'],
        ['The lake was calm', 'we went out in the canoe', 'so'], ['I tried to catch the frog', 'it hopped into the pond', 'but'],
    ];
    const fused = p => `${p[0]} ${lc(p[1])}.`;
    const splice = p => `${p[0]}, ${lc(p[1])}.`;
    const split = p => `${p[0]}. ${cap(p[1])}.`;
    const joined = p => `${p[0]}, ${p[2]} ${lc(p[1])}.`;
    // Long sentences that are NOT run-ons (length is not the test).
    const LONG_OK = [
        'Last Saturday my whole family drove to the lake, rented a canoe, and paddled all the way to the little island.',
        'The tiny brown mouse with the long pink tail scurried across the kitchen floor and disappeared under the stove.',
        'Before the sun came up, the farmer fed the chickens, milked the cows, and checked on the new baby lamb.',
        'My friend Jada and her twin brothers built the tallest sandcastle on the whole beach.',
        'When the fire alarm rang during our spelling test, everyone lined up quietly and walked outside.',
        'The giant sea turtle swam slowly past the coral reef and the schools of bright yellow fish.',
        'Our teacher read us a funny chapter about a pig who wanted to be a famous detective.',
        'Because the storm knocked down a tree on our street, the bus took a different way to school.',
        'The marching band in shiny red uniforms played three loud songs at the start of the parade.',
        'Every summer my grandparents grow tomatoes, peppers, beans, and pumpkins in their backyard garden.',
        'Although the trail was steep and rocky, the hikers reached the top of the mountain before lunch.',
        'The little robot rolled across the floor, beeped twice, and handed me a glass of lemonade.',
    ];

    // ── Fragment + sentence pairs to join: [sentence, clause] ──
    const JOIN = [
        ['We stayed inside', 'because it was raining'], ['The crowd cheered', 'when the runner crossed the finish line'],
        ['I put on my jacket', 'before I went outside'], ['The baby giggled', 'while her brother made funny faces'],
        ['We waited by the door', 'until the storm passed'], ['Ella was proud', 'because she finished the puzzle'],
        ['The dog hid under the bed', 'when the thunder boomed'], ['We can go to the park', 'if it stops raining'],
        ['Our class went to recess', 'after we finished our math'], ['Nobody went in the lake', 'because the water was freezing'],
        ['I brushed my teeth', 'before I went to bed'], ['Dad read the newspaper', 'while the coffee brewed'],
        ['The ducks flew south', 'when the weather turned cold'], ['You will need a coat', 'if you go out tonight'],
        ['My sister practiced piano', 'until her fingers got tired'], ['Max smiled', 'although he had lost the race'],
        ['The plants grew tall', 'because we watered them every day'], ['We cleaned up the mess', 'after the party ended'],
        ['The cat purred', 'whenever I scratched her ears'], ['I can play outside', 'after I clean my room'],
        ['The game was canceled', 'because the field was flooded'], ['Everyone clapped', 'when the magician pulled a rabbit out of a hat'],
        ['We ate lunch in the shade', 'since the sun was so hot'], ['Lily read her book', 'while she waited for the bus'],
        ['The leaves turn red and gold', 'when autumn arrives'], ['I will call you', 'as soon as I get home'],
        ['Tom wore his lucky socks', 'because he had a big game'], ['The kitten fell asleep', 'after it drank its milk'],
        ['We stayed up late', 'because it was New Year\'s Eve'], ['The pond froze solid', 'when the temperature dropped'],
        ['Jada finished her poster', 'before the bell rang'], ['The puppy whined', 'until somebody opened the door'],
        ['The hikers stopped to rest', 'when they reached the waterfall'], ['I wore my rain boots', 'because the yard was muddy'],
        ['We sang songs', 'while we rode the bus to camp'], ['The library will close early', 'if the snowstorm gets worse'],
        ['Sofia practiced her lines', 'until she knew them by heart'], ['The puppy fell asleep', 'as soon as it curled up in its bed'],
        ['Our team kept playing', 'even though it started to drizzle'], ['I washed my hands', 'before I set the table'],
        ['Mom laughed', 'when the parrot said hello'], ['The kids built a snow fort', 'after the storm ended'],
        ['We could hear the ocean', 'before we could see it'], ['The baby claps her hands', 'whenever music plays'],
        ['Grandpa fixed the fence', 'since the goats kept getting out'], ['The bread will rise', 'if you leave it in a warm spot'],
        ['Ravi ate a big breakfast', 'because he had a long race that day'], ['The crowd grew quiet', 'when the pianist sat down'],
        ['I fed the fish', 'while my sister fed the cat'], ['The streetlights turned on', 'when the sky grew dark'],
    ];

    // ── Rambling "and then" stories: events in order ──
    const CHAINS = [
        ['we went to the county fair', 'we rode the Ferris wheel', 'my brother won a goldfish', 'we shared a bag of kettle corn', 'we drove home with the goldfish in a cup'],
        ['I woke up late', 'I couldn\'t find my other shoe', 'the dog had hidden my shoe under the couch', 'I ran to the bus stop', 'the bus pulled up right on time'],
        ['we set up our tent by the lake', 'Dad tried to start a campfire', 'the wood was too wet', 'we ate cold sandwiches', 'we told stories by flashlight'],
        ['Mia mixed the cookie dough', 'she rolled it into little balls', 'her dad put the tray in the oven', 'the kitchen smelled like cinnamon', 'they shared the cookies with the neighbors'],
        ['the class planted bean seeds in cups', 'we watered them every morning', 'tiny green sprouts popped up', 'the plants grew taller than the cups', 'we moved them to the school garden'],
        ['our team was losing by one goal', 'Sam stole the ball', 'he passed it to Rosa', 'Rosa kicked it into the net', 'the whistle blew for a tie game'],
        ['a storm rolled in', 'the lights flickered', 'the power went out', 'we found the flashlights', 'we played cards in the living room'],
        ['Grandma took me to the aquarium', 'we watched the sea otters', 'a diver fed the sharks', 'I touched a sea star', 'we bought a postcard at the gift shop'],
        ['the kitten climbed the curtains', 'she got stuck at the top', 'she meowed for help', 'Mom held the step stool steady', 'my sister lifted the kitten down'],
        ['we packed a picnic lunch', 'we rode our bikes to the park', 'ants marched toward our blanket', 'we moved to a picnic table', 'we ate our sandwiches in peace'],
        ['Leo built a model volcano', 'he poured baking soda inside', 'he added red vinegar', 'foam bubbled over the top', 'the whole class cheered'],
        ['the snow started falling at noon', 'school let out early', 'we built a snow fort', 'we had a snowball fight', 'we warmed up with hot cocoa'],
        ['Aunt Lucy picked us up from school', 'she took us to the library', 'I checked out a book about sharks', 'my brother found a joke book', 'we read on the porch until dinner'],
        ['the parade started at ten', 'a marching band played', 'clowns tossed candy to the crowd', 'a giant balloon floated by', 'the fire trucks came last'],
        ['I practiced my piano piece all week', 'my hands shook at the recital', 'I played the first note', 'I forgot to be nervous', 'everyone clapped at the end'],
        ['the hen sat on her eggs for three weeks', 'one egg began to crack', 'a tiny beak poked out', 'a fluffy yellow chick wiggled free', 'it peeped for its mother'],
    ];

    // ── Fact groups that run together (for "find where each sentence ends") ──
    const GROUPS = [
        ['Frogs are amphibians', 'they can live on land and in water', 'their skin must stay damp', 'most frogs lay their eggs in ponds', 'the eggs hatch into tadpoles'],
        ['Honeybees live in large groups called colonies', 'each colony has one queen', 'worker bees collect nectar from flowers', 'they turn the nectar into honey', 'the honey feeds the colony in winter'],
        ['The moon is our closest neighbor in space', 'it has no air or liquid water', 'its surface is covered with craters', 'astronauts first walked there in 1969', 'their footprints are still there today'],
        ['A volcano is an opening in the crust of the Earth', 'hot melted rock rises from deep underground', 'the melted rock is called magma', 'it is called lava after it reaches the surface', 'the lava cools and hardens into new rock'],
        ['Penguins are birds', 'they cannot fly', 'their wings work like flippers', 'they are excellent swimmers', 'thick feathers keep them warm in icy water'],
        ['Recycling turns old things into new things', 'plastic bottles can become park benches', 'old newspapers can become cardboard boxes', 'aluminum cans can become new cans', 'recycling keeps trash out of landfills'],
        ['An octopus has eight arms', 'each arm is covered with suckers', 'an octopus can change its color', 'it squirts ink to escape from enemies', 'it can squeeze through tiny cracks'],
        ['Trees help people and animals', 'they give us shade on hot days', 'their leaves add oxygen to the air', 'many animals live in their branches', 'wood from trees is used to build houses'],
        ['Benjamin Franklin was a famous inventor', 'he invented a stove for heating homes', 'he also designed special glasses called bifocals', 'he studied electricity and lightning', 'his experiments made him famous around the world'],
        ['Camels live in hot, dry deserts', 'they can go many days without drinking water', 'their humps store fat', 'long eyelashes protect their eyes from sand', 'wide feet keep them from sinking into the sand'],
        ['Soccer is played in almost every country', 'each team has eleven players on the field', 'the players move the ball mostly with their feet', 'only the goalkeepers may catch the ball', 'the team with more goals wins'],
        ['A butterfly begins life as a tiny egg', 'a caterpillar hatches from the egg', 'the caterpillar eats and grows quickly', 'it forms a hard case called a chrysalis', 'later a butterfly comes out of the chrysalis'],
        ['The sun is a star', 'it is the closest star to Earth', 'its light takes about eight minutes to reach us', 'plants need sunlight to make food', 'people should never look straight at the sun'],
        ['Dolphins are mammals', 'they breathe air through a blowhole', 'they live in groups called pods', 'dolphins talk to each other with clicks and whistles', 'they are very smart animals'],
        ['Sloths live in the rain forests of Central and South America', 'they spend most of their lives hanging upside down', 'a sloth moves so slowly that tiny plants grow in its fur', 'the green plants help the sloth hide from enemies', 'sloths climb down from their trees only about once a week'],
        ['The Great Wall of China is thousands of miles long', 'workers built it over hundreds of years', 'its walls were made of stone, brick, and packed earth', 'the guards watched for enemies from its towers', 'millions of people visit the wall every year'],
        ['Hurricanes are giant storms that form over warm ocean water', 'their winds spin around a calm center called the eye', 'some hurricane winds blow faster than 150 miles an hour', 'heavy rain can flood towns near the coast', 'scientists use satellites to track these storms'],
        ['Bicycles were invented about two hundred years ago', 'the first bikes had no pedals', 'riders pushed the first bikes along with their feet', 'later bikes had a giant front wheel', 'modern bikes have two wheels of the same size'],
        ['Owls hunt mostly at night', 'their big eyes help them see in the dark', 'their soft feathers let them fly without a sound', 'an owl can turn its head almost all the way around', 'owls swallow mice and other small animals whole'],
    ];
    const lastWord = s => s.split(' ').pop();

    // ── Writing task topics with model answers ──
    const TOPICS = [
        ['your favorite animal', 'My favorite animal is the sea otter. Sea otters float on their backs in the ocean. Because they like to hold hands while they sleep, they never drift apart. I hope to see one someday.'],
        ['a rainy day', 'Rain tapped on my window all morning. My brother and I built a blanket fort in the living room. When the rain stopped, we jumped in every puddle on our street. Our boots were soaked, but we didn\'t care.'],
        ['lunch at school', 'Lunch is the noisiest part of my day. Everyone talks at once in the cafeteria. When the bell rings, we race to the line. My favorite lunch is tacos with extra cheese.'],
        ['a game you like to play', 'My favorite game is capture the flag. Two teams hide their flags on opposite sides of the field. Because I am fast, I usually guard our flag. Last week my team won three games in a row.'],
        ['your neighborhood', 'I live on a busy street near a park. A bakery on the corner sells warm bagels. When the weather is nice, kids ride bikes on the sidewalk. My neighbor waves to everyone from her porch.'],
        ['the best day of summer', 'The best day of my summer was at the lake. We swam out to the floating dock. When the sun went down, Grandpa grilled corn. We watched fireflies until it was time for bed.'],
        ['your favorite food', 'My favorite food is my dad\'s chicken soup. He makes it with carrots, noodles, and lots of garlic. When I have a cold, he always cooks a big pot. The warm soup makes me feel better right away.'],
        ['a pet you have or would like to have', 'I would love to have a parrot. Parrots can learn to say words. Because they live a long time, a parrot could be my friend for years. I would name it Captain.'],
        ['what you see out your window', 'Outside my window is a tall maple tree. Squirrels chase each other up and down its trunk. When the wind blows, the branches tap on the glass. In the fall, the leaves turn bright red.'],
        ['a trip to the park', 'Last Sunday we went to the park by the river. My little sister fed bread to the ducks. When we got to the playground, I climbed to the top of the rope tower. We ate ice pops on the way home.'],
        ['your bedroom', 'My bedroom is small and cozy. A shelf above my bed holds my favorite books. When I can\'t sleep, I read with a flashlight. My blue beanbag chair is the best spot in the house.'],
        ['a holiday your family celebrates', 'My family celebrates the Lunar New Year. We clean the whole house before the big day. When my grandparents arrive, we eat dumplings together. The kids get red envelopes with money inside.'],
        ['a sport you like', 'I love playing basketball. My friends and I play at the court after school. Because I practice my free throws every day, I hardly ever miss. Next year I want to join a team.'],
        ['a book you enjoyed', 'I just finished a book about a girl who trains a wild horse. The horse is scared of people at first. When the girl is patient, the horse learns to trust her. The ending made me smile.'],
        ['a snow day', 'On a snow day, I sleep late. Then I put on my warmest boots and mittens. When my friends come over, we sled down the big hill. Afterward we drink hot cocoa by the window.'],
        ['your morning routine', 'My alarm rings at seven o\'clock. I wash my face and brush my teeth. When I get to the kitchen, I eat a bowl of oatmeal. Then I grab my backpack and run to the bus.'],
        ['an invention you wish existed', 'I wish someone would invent a room-cleaning robot. It would pick up toys and make my bed. Because it would work while I sleep, my room would always be neat. My parents would love it too.'],
        ['the playground at recess', 'The playground is full of noise at recess. Some kids play tag around the slide. When the whistle blows, everyone lines up by the door. I always wish recess were longer.'],
        ['a helper in your community', 'Our mail carrier is named Mr. Diaz. He walks our street every afternoon. When it snows, he still delivers every letter. He always says hello to my dog.'],
        ['a time you laughed really hard', 'My cousin told a joke at dinner last night. Milk almost came out of my nose. Because I was laughing so hard, I fell off my chair. Even Grandma was giggling.'],
    ];

    const RO_CHOICES = ['Correct', 'Run-on'];
    const SFR3 = ['Sentence', 'Fragment', 'Run-on'];

    // ── Choppy, stringy or just right? ──
    const FLOW_LIST = ['Choppy', 'Stringy', 'Just right'];
    const FLOW = {
        Choppy: ['I have a kite. It is red. It has a tail.', 'We went to the pool. It was hot. The water was cold. We swam.', 'My dog is big. He is brown. He likes balls.',
            'The bus came. We got on. It was full. We stood.', 'Mom made soup. It had carrots. It was hot. I ate it.', 'The cat sat. It saw a bird. It jumped. The bird flew.',
            'It rained. We stayed in. We played cards. I won.', 'Leo has a bike. It is blue. It is new. He rides it.', 'The snow fell. It was deep. We got sleds. We went out.',
            'I read a book. It was long. It was about space. I liked it.', 'The game started. Our team scored. They scored. We won.', 'The frog sat on a log. It was green. It croaked. It hopped away.'],
        Stringy: ['I got my kite and I ran to the hill and the wind was strong so it went up but the string broke.',
            'We went to the pool because it was hot and the water was cold so we screamed but we jumped in anyway.',
            'My dog is big and he is brown and he likes balls so I throw them and he brings them back.',
            'The bus was late so we waited and it was cold and my hands were freezing but Mom had gloves.',
            'I wanted cereal but we had no milk so I made toast and the toast burned so I ate a banana.',
            'Our class went to the zoo and we saw lions and the lions were sleeping so we went to the monkeys and they were loud.',
            'I like summer because it is warm and because there is no school and because we go to the lake.',
            'The storm came and the lights went out so we got candles but the candles were in the garage and it was dark.',
            'Rosa practiced the piano because the recital was soon and she was nervous because her whole family was coming and she wanted to do well.',
            'We built a snowman and it was huge so we gave it a hat but the wind blew the hat away and we chased it.',
            'My brother took my ball so I told Mom and Mom said to share but it was my ball so I was mad.',
            'The puppy chewed a shoe and he chewed a sock and Dad saw him so he put the puppy outside and the puppy cried.'],
        'Just right': ['When the wind picked up, my red kite climbed above the hill.', 'Our big brown dog loves to chase tennis balls.', 'The bus was late, so we waited in the cold.',
            'Because we had no milk, I made toast for breakfast.', 'At the zoo, we watched the noisy monkeys swing from rope to rope.', 'The lights went out during the storm, so we lit candles.',
            'Rosa practiced the piano every day before her recital.', 'We built a huge snowman and gave it Dad\'s old hat.', 'The green frog croaked once and hopped off the log.',
            'After the long game, our tired team celebrated with pizza.', 'My new blue bike has a bell and a basket.', 'Snow fell all night, and by morning it was knee-deep.'],
    };
    const FLOW_ITEMS = Object.entries(FLOW).flatMap(([k, l]) => l.map(x => [x, k]));
    const FLOW_WHY = {
        Choppy: 'Many short sentences in a row, one tiny fact each. Join the ones that belong together.',
        Stringy: 'One long sentence held together by <i>and, so, but, because</i> again and again. Break it up and keep only the joins you need.',
        'Just right': 'Related ideas are joined once, and the sentence is easy to read.',
    };

    LA.register({
        course: 'writing',
        id: 1,
        goals: [
            'Know the three things every sentence needs: a <b>subject</b>, a <b>predicate</b> and a <b>complete thought</b>.',
            'Spot a <b>fragment</b> and tell what is missing — then fix it.',
            'Spot a <b>run-on</b> or a <b>comma splice</b> and fix it two ways: a period, or a comma + <i>and</i>, <i>but</i> or <i>so</i>.',
            'Break a rambling <i>and then… and then…</i> sentence into clear sentences.',
            'Write your own complete sentences and check them like an editor.',
        ],
        reminder: 'A sentence needs WHO or WHAT (subject) + WHAT HAPPENS (predicate) + a complete thought. Fragment → add the missing part. Run-on → split it with a period, or join with a comma + and, but, so.',
        tutorial: [
            {
                h: 'What makes a sentence complete?',
                html: `<p>A sentence is a group of words that tells a <b>complete thought</b>. Every complete sentence has two parts:</p>
                    <table><tr><th>Part</th><th>Question it answers</th><th>Example</th></tr>
                    <tr><td><span class="hl1">Subject</span></td><td>Who or what is the sentence about?</td><td><span class="hl1">The tiny puppy</span></td></tr>
                    <tr><td><span class="hl3">Predicate</span></td><td>What does the subject do, or what is it?</td><td><span class="hl3">chewed my shoe.</span></td></tr></table>
                    <p>Put them together: <span class="hl1">The tiny puppy</span> <span class="hl3">chewed my shoe.</span> It starts with a
                    <b>capital letter</b> and ends with an <b>end mark</b> (. ? !).</p>
                    <div class="la-key"><b>The stand-alone test:</b> Read the words all by themselves. Do they tell <b>who or what</b>?
                    Do they tell <b>what happens</b>? Do they make sense with nothing added? Then it is a sentence.</div>
                    <p>A sentence can be very short. <i><span class="hl1">Birds</span> <span class="hl3">sing.</span></i> is complete!</p>
                    <div class="la-tip"><b>Commands are sneaky.</b> In <i>Close the door.</i> the subject is hidden. It is <b>you</b>:
                    (You) close the door. A command is a complete sentence.</div>`,
            },
            {
                h: 'Fragments: pieces of a sentence',
                html: `<p>A <b>fragment</b> is only a piece of a sentence. It might have a capital letter and a period, but it does
                    not tell a complete thought. The reader is left asking a question.</p>
                    <table><tr><th>Fragment</th><th>What is missing?</th><th>The reader asks…</th><th>Fixed</th></tr>
                    <tr><td>Planted tomatoes in the garden.</td><td>a subject</td><td>Who planted them?</td><td><span class="hl1">Grandma</span> planted tomatoes in the garden.</td></tr>
                    <tr><td>The tired hikers.</td><td>a predicate</td><td>What did they do?</td><td>The tired hikers <span class="hl3">rested by the stream.</span></td></tr>
                    <tr><td>Under the old bridge.</td><td>both</td><td>Who? What happened?</td><td><span class="hl1">Two turtles</span> <span class="hl3">slept</span> under the old bridge.</td></tr>
                    <tr><td>Because it was raining.</td><td>a complete thought</td><td>So what happened?</td><td>We stayed inside because it was raining.</td></tr></table>
                    <div class="la-warn"><b>Common mistake:</b> adding more describing words to a fragment does not fix it.
                    <i>The tired hikers on the long, rocky trail.</i> is still a fragment — it still doesn't tell what the hikers did.</div>`,
            },
            {
                h: 'The "because" trap',
                html: `<p>Words like <b>because, when, whenever, if, unless, once, after, before, while, until, since, although, even though</b> and <b>as soon as</b> are
                    "waiting words." A group of words that starts with one of them makes the reader wait for the rest.</p>
                    <div class="la-rule">Because it was raining. → 😕 So? What happened?</div>
                    <p>Even though <i>it was raining</i> has a subject and a verb, the word <i>because</i> turns it into an unfinished thought.
                    Fix it by joining it to a sentence that tells what happened:</p>
                    <div class="la-cols"><div><h4>Waiting part second</h4><p>We stayed inside <b>because</b> it was raining.</p><p>No comma needed.</p></div>
                    <div><h4>Waiting part first</h4><p><b>Because</b> it was raining<b>,</b> we stayed inside.</p><p>Put a comma after the waiting part.</p></div></div>
                    <div class="la-tip">Starting a sentence with <i>Because</i> is fine — as long as you finish the thought!</div>`,
            },
            {
                h: 'Run-ons and comma splices',
                html: `<p>A <b>run-on</b> is two (or more) sentences crashed together with nothing to separate them.</p>
                    <div class="la-rule"><span class="hl1">The bell rang</span> <span class="hl2">we ran outside.</span> ❌</div>
                    <p>A <b>comma splice</b> is a run-on with only a comma in the crash. A comma is too weak to hold two sentences apart.</p>
                    <div class="la-rule"><span class="hl1">The bell rang</span>, <span class="hl2">we ran outside.</span> ❌</div>
                    <div class="la-key"><b>How to spot one:</b> Look for a second <b>who-or-what + what-happens</b> starting in the middle.
                    Words like <i>he, she, it, we, they, I</i> or a name in the middle of a sentence are often the start of a new sentence.</div>
                    <div class="la-tip"><b>The breath test:</b> read it aloud. If you run out of breath or want to stop in the middle, you may
                    have a run-on.</div>
                    <div class="la-warn"><b>Long is not wrong!</b> <i>The tiny brown mouse with the long pink tail scurried across the kitchen
                    floor and disappeared under the stove.</i> is long, but it has only one subject (the mouse) doing things. It is not a run-on.</div>`,
            },
            {
                h: 'Two ways to fix a run-on',
                html: `<table><tr><th>Fix</th><th>How</th><th>Example</th></tr>
                    <tr><td>1. Split it</td><td>End the first sentence with a period. Start the next one with a capital.</td><td>The bell rang<b>. W</b>e ran outside.</td></tr>
                    <tr><td>2. Join it</td><td>Add a <b>comma</b> and a joining word: <b>and, but, so</b>.</td><td>The bell rang<b>, so</b> we ran outside.</td></tr></table>
                    <p>Pick the joining word that shows how the ideas connect:</p>
                    <ul><li><b>and</b> — adds another idea: <i>Maya plays the drums, and she practices every day.</i></li>
                    <li><b>but</b> — shows a surprise or difference: <i>I wanted to swim, but the pool was closed.</i></li>
                    <li><b>so</b> — shows a result: <i>It started to rain, so we went inside.</i></li></ul>
                    <div class="la-warn"><b>Comma + joining word is a team.</b> A comma alone makes a comma splice. Don't forget the
                    <i>and, but</i> or <i>so</i>!</div>
                    <p>In Step 2 you will learn even more ways to join sentences.</p>`,
            },
            {
                h: 'Rambling sentences: and then… and then…',
                html: `<p>A <b>rambling sentence</b> strings many ideas together with <i>and then… and then… and then…</i>
                    It is hard to read because nothing stops.</p>
                    <div class="la-model">We went to the fair and then we rode the Ferris wheel and then my brother won a goldfish and then we drove home.</div>
                    <p>Fix it by breaking it into separate sentences. Take out the extra <i>and then</i>s. You can keep one
                    <i>Then</i> to start a sentence if it helps show the order.</p>
                    <div class="la-model">We went to the fair. We rode the Ferris wheel. Then my brother won a goldfish. We drove home.</div>
                    <div class="la-tip">In Step 6 you will learn time-order words like <i>first, next</i> and <i>finally</i> to link these sentences smoothly.</div>
                    <p>Writing can go wrong in two opposite ways. Aim for the middle:</p>
                    <table><tr><th>Choppy</th><th>Stringy</th><th>Just right</th></tr>
                    <tr><td>many short sentences in a row</td><td>one long sentence glued with <i>and, so, but, because</i> again and again</td><td>related ideas joined once</td></tr>
                    <tr><td><i>I have a kite. It is red. It has a tail.</i></td><td><i>I got my kite and I ran to the hill and the wind was strong so it went up but the string broke.</i></td><td><i>When the wind picked up, my red kite climbed above the hill.</i></td></tr></table>
                    <div class="la-rule">Rule of thumb: no more than one <i>because</i> in a sentence — and watch out for a long chain of <i>and… so… but…</i>.</div>
                    <p>Step 2 shows you how to fix choppy writing by combining sentences.</p>`,
            },
            {
                h: 'Putting it together: check every sentence',
                html: `<p>When you finish writing, be your own editor. For each sentence, ask:</p>
                    <ol><li><b>Who or what?</b> Point to the subject.</li>
                    <li><b>What happens?</b> Point to the predicate.</li>
                    <li><b>Is it finished?</b> If it starts with a waiting word (<i>because, when, if…</i>), is the thought finished?</li>
                    <li><b>Is there a second sentence hiding inside?</b> If so, split it or join it with a comma + <i>and, but, so</i>.</li>
                    <li><b>Capital and end mark?</b></li></ol>
                    <div class="la-key">Fragment → <b>add</b> what is missing. Run-on → <b>split</b> or <b>join</b>. Rambling → <b>break it up</b>.</div>
                    <div class="la-tip"><b>Read it aloud.</b> Your ears are great editors. Where your voice stops and drops, a period probably belongs.</div>`,
            },
        ],
        summary: [
            { topic: 'Complete sentence', points: ['Subject (who or what) + predicate (what happens)', 'A complete thought that stands alone', 'Capital letter at the start, end mark at the end'] },
            { topic: 'Fragment', points: ['Missing a subject, a predicate, or both', 'Or a "waiting" part: Because it was raining.', 'Fix: add the missing part or join it to a sentence'] },
            { topic: 'Run-on & comma splice', points: ['Two sentences with nothing (or only a comma) between', 'Fix 1: split with a period', 'Fix 2: comma + and, but, so'] },
            { topic: 'Rambling sentence', points: ['and then… and then… and then…', 'Break it into separate sentences'] },
        ],
        examples: [
            { title: 'Sentence or fragment?', q: 'Is this a sentence or a fragment? <i>The noisy crowd at the stadium.</i>', steps: ['Who or what? <i>The noisy crowd at the stadium</i> — that is a subject.', 'What happens? Nothing! There is no action and no "is."', 'It does not tell a complete thought.'], answer: '<b>Fragment</b> — it needs a predicate, such as <i>cheered for the home team</i>.' },
            { title: 'What is missing?', q: 'What is missing from <i>Scored two goals in the second half.</i>?', steps: ['What happens? <i>Scored two goals</i> — that is the predicate.', 'Who scored? The words never say.', 'So the missing part is the subject.'], answer: '<b>A subject.</b> Fixed: <i>Priya scored two goals in the second half.</i>' },
            { title: 'Fix a "because" fragment', q: 'Join the fragment to the sentence: <i>We stayed inside. Because it was raining.</i>', steps: ['<i>Because it was raining</i> starts with a waiting word — it is a fragment.', 'It explains <i>why</i> we stayed inside, so join it to that sentence.', 'The because-part comes second, so no comma is needed.'], answer: '<b>We stayed inside because it was raining.</b> (or: <i>Because it was raining, we stayed inside.</i>)' },
            { title: 'Split a run-on', q: 'Fix the run-on by splitting it: <i>Leo found a shell it was pink inside.</i>', steps: ['Find the subjects: <i>Leo</i> found… and <i>it</i> was… Two who-or-whats means two sentences.', 'Put a period after <i>shell</i>.', 'Capitalize the first word of the new sentence: <i>It</i>.'], answer: '<b>Leo found a shell. It was pink inside.</b>' },
            { title: 'Fix a comma splice', q: 'Fix the comma splice with <b>so</b>: <i>It started to rain, we went inside.</i>', steps: ['Two sentences: <i>It started to rain</i> / <i>we went inside</i>. A comma alone cannot join them.', 'Going inside is the <b>result</b> of the rain, so <i>so</i> fits.', 'Keep the comma and add <i>so</i> right after it.'], answer: '<b>It started to rain, so we went inside.</b>' },
            { title: 'Break up a rambling sentence', q: 'Rewrite: <i>We set up our tent by the lake and then Dad tried to start a campfire and then the wood was too wet.</i>', steps: ['Find each separate event: set up the tent / Dad tried a campfire / the wood was too wet.', 'Take out each <i>and then</i>.', 'Make each event its own sentence with a capital and a period. You may start one with <i>Then</i>.'], answer: '<b>We set up our tent by the lake. Dad tried to start a campfire. The wood was too wet.</b>' },
            { title: 'Where do the sentences end?', q: 'Write the last word of each sentence: <i>Penguins are birds they cannot fly their wings work like flippers</i>', steps: ['Read it aloud and listen for each new who-or-what.', '<i>Penguins are birds</i> | <i>they cannot fly</i> | <i>their wings work like flippers</i>.', 'The last words are birds, fly, flippers.'], answer: '<b>birds, fly, flippers</b> → Penguins are birds. They cannot fly. Their wings work like flippers.' },
        ],
        practice: [
            {
                id: 'sentence-or-fragment', name: 'Sentence or fragment?', level: 1,
                directions: 'Is it a complete sentence or a fragment? Circle the answer.',
                gen(rng) {
                    if (rng.bool(0.5)) {
                        const e = fresh(rng, FRAG, 'FRAG');
                        return { q: e.f, ans: LA.choice2('Fragment', SFR), hint: 'Ask: Who or what? What happens? Does it make sense all by itself?', sol: whyFrag(e) };
                    }
                    const s = rng.pick(SENT);
                    const sol = COMMANDS.includes(s) ? `It is a command. The subject is the hidden <b>you</b>, so it is a complete sentence.`
                        : /^(Because|When|After|Under|If|Although)/.test(s) ? `It begins with an extra part, but then it tells who or what and what happens. It is a complete thought.`
                            : `It tells who or what and what happens, and it makes sense all by itself.`;
                    return { q: s, ans: LA.choice2('Sentence', SFR), hint: 'Ask: Who or what? What happens? Does it make sense all by itself?', sol };
                },
            },
            {
                id: 'whats-missing', name: 'What is missing?', level: 1,
                directions: 'Each group of words is a fragment. What is missing? Circle the letter.',
                gen(rng) {
                    const e = fresh(rng, FRAG, 'FRAG');
                    return {
                        q: `${e.f}`,
                        ans: LA.mc(null, MISSING[e.t], MISSING_LIST, { keepOrder: true }),
                        hint: 'Is there a who-or-what? Is there an action or an "is/was"? Does a waiting word like because or when leave you hanging?',
                        sol: `${whyFrag(e)} One fix: <i>${e.fix}</i>`,
                    };
                },
            },
            {
                id: 'runon-or-correct', name: 'Run-on or correct?', level: 1,
                directions: 'Is it written correctly, or is it a run-on? Circle the answer.',
                gen(rng) {
                    const r = rng.int(1, 9);
                    if (r === 9) {
                        const s = rng.pick(LONG_OK);
                        return { q: s, ans: LA.choice2('Correct', RO_CHOICES), hint: 'Count the who-or-whats that have their own action. Long does not mean wrong!', sol: 'It is long, but it is one sentence with one subject doing things (or a list joined correctly). Length is not the test.' };
                    }
                    const p = fresh(rng, PAIRS, 'PAIRS');
                    const kind = r <= 3 ? 'fused' : r <= 5 ? 'splice' : r <= 7 ? 'joined' : 'split';
                    const q = { fused, splice, joined, split }[kind](p);
                    const right = kind === 'fused' || kind === 'splice' ? 'Run-on' : 'Correct';
                    const sol = {
                        fused: `Two sentences are crashed together with nothing between <i>${lastWord(p[0])}</i> and <i>${lc(p[1]).split(' ')[0]}</i>. Fix: <i>${split(p)}</i>`,
                        splice: `This is a comma splice: a comma alone cannot join two sentences. Fix: <i>${joined(p)}</i>`,
                        joined: `The two sentences are joined the right way: a comma <b>and</b> the joining word <i>${p[2]}</i>.`,
                        split: 'Each sentence has its own capital letter and end mark.',
                    }[kind];
                    return { q, ans: LA.choice2(right, RO_CHOICES), hint: 'Look for a second who-or-what starting in the middle. Is something (a period, or a comma + and/but/so) holding them apart?', sol };
                },
            },
            {
                id: 'best-fix', name: 'Choose the best fix', level: 2,
                directions: 'Which choice fixes the fragment and makes ONE complete sentence? Circle the letter.',
                gen(rng) {
                    const e = fresh(rng, FRAG, 'FRAG');
                    return {
                        q: `Fragment: <i>${e.f}</i>`,
                        ans: LA.mc(rng, e.fix, [e.still, e.ro]),
                        hint: 'One choice is still a fragment. One choice is a run-on. Find the one with a who-or-what, a what-happens, and nothing extra crashed on.',
                        sol: `<i>${e.fix}</i> is one complete thought. <i>${e.still}</i> is still missing a part, and <i>${e.ro}</i> crashes two sentences together.`,
                    };
                },
            },
            {
                id: 'add-missing', name: 'Finish the fragment', level: 2,
                directions: 'Add words to turn each fragment into a complete sentence. Write the whole sentence.',
                gen(rng) {
                    const e = fresh(rng, FRAG, 'FRAG');
                    const need = { subj: 'Add a subject: who or what did this?', pred: 'Add a predicate: what did it do, or what is it?', both: 'Add a who-or-what AND what happens.', thought: 'Finish the thought: what happened?' }[e.t];
                    return {
                        q: `<i>${e.f}</i>`,
                        ans: LA.open(e.fix, ['It has a subject (who or what).', 'It has a predicate (what happens).', 'It is one complete thought, not two crashed together.', 'It starts with a capital letter and ends with an end mark.'], { lines: 2 }),
                        hint: need,
                        sol: `${whyFrag(e)}`,
                    };
                },
            },
            {
                id: 'join-fragment', name: 'Join the fragment', level: 2,
                directions: 'The second group of words is a fragment. Join it to the sentence and write the new sentence.',
                gen(rng) {
                    const [m, d] = fresh(rng, JOIN, 'JOIN');
                    const a1 = `${m} ${d}.`;
                    const a2 = `${cap(d)}, ${lc(m)}.`;
                    const acc = [a1, a2];
                    if (/^(although|even though|since)/.test(d)) acc.push(`${m}, ${d}.`);
                    return {
                        q: `${m}. ${cap(d)}.`,
                        ans: LA.rewrite(a1, acc),
                        hint: `The fragment starts with the waiting word <i>${waitWord(d)}</i>. Take out the period between the two parts. If you put the waiting part first, add a comma after it.`,
                        sol: `<i>${cap(d)}.</i> is not a complete thought, so join it: <i>${a1}</i> If the waiting part goes first, use a comma: <i>${a2}</i>`,
                    };
                },
            },
            {
                id: 'split-runon', name: 'Split the run-on', level: 2,
                directions: 'Each sentence is a run-on. Rewrite it as two sentences.',
                gen(rng) {
                    const p = fresh(rng, PAIRS, 'PAIRS');
                    return {
                        q: fused(p),
                        ans: LA.rewrite(split(p)),
                        hint: 'Find where the second who-or-what begins. Put a period before it and a capital letter at its start.',
                        sol: `The first sentence ends after <i>${lastWord(p[0])}</i>. The second starts with <i>${cap(p[1]).split(' ')[0]}</i>: <i>${split(p)}</i>`,
                    };
                },
            },
            {
                id: 'splice-fix', name: 'Fix the comma splice', level: 2,
                directions: 'Each sentence is a comma splice. Fix it by adding the joining word in ( ) after the comma. Write the new sentence.',
                gen(rng) {
                    const p = fresh(rng, PAIRS, 'PAIRS');
                    const why = { and: 'adds another idea', but: 'shows a surprise or a difference', so: 'shows a result' }[p[2]];
                    return {
                        q: `${splice(p)} (${p[2]})`,
                        ans: LA.rewrite(joined(p)),
                        hint: 'Keep the comma. Put the joining word right after it.',
                        sol: `A comma alone cannot hold two sentences together. Comma + <i>${p[2]}</i> can (<i>${p[2]}</i> ${why}): <i>${joined(p)}</i>`,
                    };
                },
            },
            {
                id: 'which-correct', name: 'Which one is correct?', level: 2,
                directions: 'Which one is written correctly? Circle the letter.',
                gen(rng) {
                    const p = fresh(rng, PAIRS, 'PAIRS');
                    let p2 = fresh(rng, PAIRS, 'PAIRS'), p3 = fresh(rng, PAIRS, 'PAIRS');
                    while (p2 === p) p2 = rng.pick(PAIRS);
                    while (p3 === p || p3 === p2) p3 = rng.pick(PAIRS);
                    const right = rng.bool() ? joined(p) : split(p);
                    return {
                        q: 'Which one is NOT a run-on or a comma splice?',
                        ans: LA.mc(rng, right, [fused(p2), splice(p3)]),
                        hint: 'Two sentences need a period between them, or a comma AND a joining word.',
                        sol: `<i>${right}</i> is correct. <i>${fused(p2)}</i> is a run-on (nothing between the two sentences), and <i>${splice(p3)}</i> is a comma splice (only a comma).`,
                    };
                },
            },
            {
                id: 'sort-three', name: 'Sentence, fragment or run-on?', level: 2,
                directions: 'Is it a complete sentence, a fragment or a run-on? Circle the answer.',
                gen(rng) {
                    const r = rng.int(1, 3);
                    const hint = 'Who or what? What happens? Is there a second sentence crashed into it?';
                    if (r === 1) { const e = fresh(rng, FRAG, 'FRAG'); return { q: e.f, ans: LA.mc(null, 'Fragment', SFR3, { keepOrder: true }), hint, sol: whyFrag(e) }; }
                    if (r === 2) { const p = fresh(rng, PAIRS, 'PAIRS'); return { q: rng.bool() ? fused(p) : splice(p), ans: LA.mc(null, 'Run-on', SFR3, { keepOrder: true }), hint, sol: `Two sentences are crashed together: <i>${p[0]}</i> / <i>${p[1]}</i>. Fix: <i>${joined(p)}</i>` }; }
                    const s = rng.pick(rng.bool(0.7) ? SENT : LONG_OK);
                    return { q: s, ans: LA.mc(null, 'Sentence', SFR3, { keepOrder: true }), hint, sol: 'It has a subject and a predicate, tells one complete thought, and has nothing crashed into it.' };
                },
            },
            {
                id: 'choppy-stringy', name: 'Choppy, stringy or just right?', level: 2,
                directions: 'Is the writing choppy, stringy or just right? Circle the answer.',
                gen(rng) {
                    const [x, k] = rng.pick(FLOW_ITEMS);
                    return {
                        q: x,
                        ans: LA.mc(null, k, FLOW_LIST, { keepOrder: true, inline: true }),
                        hint: 'Count the sentences, then count the joining words (and, so, but, because).',
                        sol: `<b>${k}.</b> ${FLOW_WHY[k]}`,
                    };
                },
            },
            {
                id: 'rambling', name: 'Break up the rambling sentence', level: 3,
                directions: 'Rewrite each rambling sentence as separate sentences. Take out every <i>and then</i>. (You may start a sentence with <i>Then</i>.)',
                gen(rng) {
                    const ch = fresh(rng, CHAINS, 'CHAINS');
                    const k = rng.pick([3, 3, 4]);
                    // Start at the beginning, or at an event that does not begin with a pronoun (so the reader knows who "she" is).
                    const starts = [];
                    for (let t = 0; t <= ch.length - k; t++) if (t === 0 || !/^(it|he|she|they|her|his|their)\b/i.test(ch[t])) starts.push(t);
                    const st = rng.pick(starts);
                    const ev = ch.slice(st, st + k);
                    const q = cap(ev.map((e, j) => (j ? lc(e) : e)).join(' and then ')) + '.';
                    const ans = ev.map(e => cap(e) + '.').join(' ');
                    // Every mix of "Then …" / no "Then" is fine.
                    const acc = [];
                    for (let mask = 0; mask < (1 << (k - 1)); mask++) {
                        acc.push(ev.map((e, j) => (j && (mask >> (j - 1)) & 1 ? 'Then ' + lc(e) : cap(e)) + '.').join(' '));
                    }
                    return {
                        q, ans: LA.rewrite(ans, acc, { lines: 3 }),
                        hint: `There are ${k} separate events. Each one becomes its own sentence with a capital letter and a period.`,
                        sol: `Each <i>and then</i> marks the start of a new event, so each event becomes a sentence: <i>${ans}</i>`,
                    };
                },
            },
            {
                id: 'find-the-ends', name: 'Where does each sentence end?', level: 3,
                directions: 'The sentences below run together. Write the LAST word of each sentence, in order, separated by commas.',
                gen(rng) {
                    const g = fresh(rng, GROUPS, 'GROUPS');
                    const k = rng.pick([3, 4, 4]);
                    // Start at the beginning, or at any sentence that does not begin with a pronoun (so the reader knows who "it" is).
                    const starts = [];
                    for (let t = 0; t <= g.length - k; t++) if (t === 0 || !/^(it|its|they|their|he|his|she|her)\b/i.test(g[t])) starts.push(t);
                    const st = rng.pick(starts);
                    const ss = g.slice(st, st + k);
                    const q = cap(ss.map((s, j) => (j ? lc(s) : s)).join(' '));
                    return {
                        q: `<i>${q}</i>`,
                        ans: LA.seq(ss.map(lastWord)),
                        hint: `Read it aloud. A new sentence starts each time a new who-or-what begins. There are ${k} sentences.`,
                        sol: ss.map(s => cap(s) + '.').join(' '),
                    };
                },
            },
            {
                id: 'fix-paragraph', name: 'Edit the paragraph', level: 3,
                directions: 'Each paragraph has one run-on and one comma splice. Rewrite the paragraph correctly.',
                gen(rng) {
                    const g = fresh(rng, GROUPS, 'GROUPS');
                    const s = g.map(cap);
                    const bad = `${s[0]}. ${s[1]} ${lc(s[2])}. ${s[3]}, ${lc(s[4])}.`;
                    const good = s.map(x => x + '.').join(' ');
                    return {
                        q: `<i>${bad}</i>`,
                        ans: LA.open(good, ['I found the run-on and split it (or joined it with a comma + and, but, so).', 'I found the comma splice and fixed it.', 'Every sentence starts with a capital letter and ends with an end mark.', 'I did not change any other words.'], { lines: 5 }),
                        hint: 'Read it aloud slowly. Find two places where a new who-or-what starts without a period before it.',
                        sol: `The run-on is <i>${s[1]} ${lc(s[2])}</i>. The comma splice is <i>${s[3]}, ${lc(s[4])}</i>. Splitting each with a period works. (Joining with a comma + and/but/so also works.)`,
                    };
                },
            },
            {
                id: 'write-sentences', name: 'Writing task: four strong sentences', level: 3,
                directions: 'Writing task. Plan in the chart, then write on the lines.',
                gen(rng) {
                    const [topic, sample] = rng.pick(TOPICS);
                    const org = `<table class="la-organizer"><tr><th>#</th><th>Who or what? (subject)</th><th>What happens? (predicate)</th></tr>
                        <tr><td>1</td><td></td><td></td></tr><tr><td>2</td><td></td><td></td></tr><tr><td>3</td><td></td><td></td></tr><tr><td>4</td><td></td><td></td></tr></table>`;
                    return {
                        q: `Write <b>four complete sentences</b> about <b>${topic}</b>. Make one sentence begin with <i>Because</i> or <i>When</i> — and finish the thought! Then check every sentence for fragments and run-ons.`,
                        ans: LA.open(sample, ['Every sentence has a subject and a predicate.', 'No fragments: the Because/When sentence tells what happened.', 'No run-ons or comma splices.', 'Every sentence starts with a capital letter and ends with an end mark.', 'All four sentences are about the topic.'], { lines: 6, organizer: org }),
                        hint: 'Fill in the chart first: for each sentence, write who or what it is about and what happens.',
                        sol: 'A strong answer has four complete sentences on the topic, including one that starts with Because or When and has a comma after the waiting part.',
                    };
                },
            },
        ],
        assignment: [
            ['sentence-or-fragment', 6], ['whats-missing', 5], ['runon-or-correct', 5],
            ['best-fix', 4], ['add-missing', 2], ['join-fragment', 4], ['split-runon', 4], ['splice-fix', 4], ['which-correct', 3], ['sort-three', 3],
            ['rambling', 3], ['find-the-ends', 4], ['fix-paragraph', 1], ['write-sentences', 1],
        ],
    });
})();
