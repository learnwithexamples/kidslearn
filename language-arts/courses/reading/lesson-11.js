/* Reading · Step 11 · Figurative Language. */
(function () {
    'use strict';

    // ── Shared helpers (same shape in every reading lesson) ──
    function makeItem(rng, x) {
        let ans;
        if (x.open) ans = LA.open(x.open, x.check || [], { lines: x.lines || 3 });
        else if (x.text) ans = LA.text(x.text[0], x.text);
        else if (x.fixed) ans = LA.mc(null, x.a, x.fixed, { keepOrder: true, inline: true });
        else ans = LA.mc(rng, x.a, x.w);
        return { q: x.q, ans, hint: x.hint, sol: x.sol };
    }
    const passageGen = bank => rng => { const P = rng.pick(bank); return { title: P.title, passage: P.text, items: P.qs.map(x => makeItem(rng, x)) }; };

    const TYPES = ['Simile', 'Metaphor', 'Personification', 'Hyperbole', 'Idiom'];
    const WHY = {
        Simile: 'compares two different things using <b>like</b> or <b>as</b>, so it is a simile.',
        Metaphor: 'says one thing <b>is</b> another (no like or as), so it is a metaphor.',
        Personification: 'gives a human action or feeling to something that is not a person, so it is personification.',
        Hyperbole: 'is a huge exaggeration that cannot really be true, so it is hyperbole.',
        Idiom: 'is a saying whose meaning is different from its words, so it is an idiom.',
    };
    const TYPE_HINT = 'Look for like/as (simile), "is/was" + a different thing (metaphor), a non-human doing a human action (personification), a well-known saying whose words mean something else (idiom), or a real quality stretched far past the truth (hyperbole).';

    // ── Bank 1: name the type. [sentence, type, the key words] ──
    const NAME = [
        ['The kitten\'s fur was as soft as a cloud.', 'Simile', 'as soft as a cloud'],
        ['Leo swam through the pool like a fish.', 'Simile', 'like a fish'],
        ['The lake was as smooth as glass this morning.', 'Simile', 'as smooth as glass'],
        ['Her smile was like sunshine after the rain.', 'Simile', 'like sunshine'],
        ['The old farmer\'s hands were as rough as sandpaper.', 'Simile', 'as rough as sandpaper'],
        ['The fireflies blinked like tiny lanterns in the dark.', 'Simile', 'like tiny lanterns'],
        ['The baby\'s cheeks were as red as apples.', 'Simile', 'as red as apples'],
        ['The fresh snow sparkled like diamonds in the sun.', 'Simile', 'like diamonds'],
        ['The puppy\'s ears flopped like two wet socks.', 'Simile', 'like two wet socks'],
        ['The crowd buzzed like a hive of bees.', 'Simile', 'like a hive of bees'],
        ['Marco was as quiet as a mouse during the movie.', 'Simile', 'as quiet as a mouse'],
        ['The kite darted across the sky like a hummingbird.', 'Simile', 'like a hummingbird'],
        ['The grass was as green as a lime.', 'Simile', 'as green as a lime'],
        ['Grandpa\'s beard is a fluffy white cloud.', 'Metaphor', 'beard is a fluffy white cloud'],
        ['The stars were diamonds scattered across the sky.', 'Metaphor', 'stars were diamonds'],
        ['The road was a long gray ribbon winding through the hills.', 'Metaphor', 'road was a long gray ribbon'],
        ['Ms. Patel is a walking encyclopedia of bird facts.', 'Metaphor', 'is a walking encyclopedia'],
        ['The frozen pond was a mirror for the tall pines.', 'Metaphor', 'pond was a mirror'],
        ['The moon was a silver coin in the night sky.', 'Metaphor', 'moon was a silver coin'],
        ['The library is a treasure chest of stories.', 'Metaphor', 'library is a treasure chest'],
        ['The garden hose was a green snake curled on the lawn.', 'Metaphor', 'hose was a green snake'],
        ['Coach Rivera is a lion on the sidelines.', 'Metaphor', 'Coach Rivera is a lion'],
        ['Her eyes were two bright blue pools.', 'Metaphor', 'eyes were two bright blue pools'],
        ['The fallen leaves were a crunchy carpet on the sidewalk.', 'Metaphor', 'leaves were a crunchy carpet'],
        ['My baby sister is a little monkey on the jungle gym.', 'Metaphor', 'sister is a little monkey'],
        ['The wind whispered through the pine trees.', 'Personification', 'the wind whispered'],
        ['The old floorboards groaned under our feet.', 'Personification', 'floorboards groaned'],
        ['The sun smiled down on our picnic.', 'Personification', 'the sun smiled'],
        ['My alarm clock yelled at me at six o\'clock.', 'Personification', 'alarm clock yelled'],
        ['The autumn leaves danced across the playground.', 'Personification', 'leaves danced'],
        ['The tulips nodded their heads in the breeze.', 'Personification', 'tulips nodded their heads'],
        ['The old car coughed and complained before it started.', 'Personification', 'car coughed and complained'],
        ['Thunder grumbled in the distance.', 'Personification', 'thunder grumbled'],
        ['The warm cookies called my name from the kitchen.', 'Personification', 'cookies called my name'],
        ['The waves raced each other to the shore.', 'Personification', 'waves raced each other'],
        ['My bike waited patiently in the garage all winter.', 'Personification', 'bike waited patiently'],
        ['The moon peeked shyly from behind the clouds.', 'Personification', 'moon peeked shyly'],
        ['The stubborn jar lid refused to open.', 'Personification', 'lid refused'],
        ['This backpack weighs a ton!', 'Hyperbole', 'weighs a ton'],
        ['I\'ve asked you a million times to close the door.', 'Hyperbole', 'a million times'],
        ['I\'m so hungry I could eat every pancake in the state.', 'Hyperbole', 'could eat every pancake in the state'],
        ['We waited in line forever to ride the roller coaster.', 'Hyperbole', 'waited forever'],
        ['The ice cream cone was taller than a skyscraper.', 'Hyperbole', 'taller than a skyscraper'],
        ['Ben\'s gym socks were so smelly they knocked out the whole class.', 'Hyperbole', 'knocked out the whole class'],
        ['It was so cold that our words froze in the air.', 'Hyperbole', 'words froze in the air'],
        ['The puppy ran faster than the speed of light.', 'Hyperbole', 'faster than the speed of light'],
        ['Today was the longest day in the history of the world.', 'Hyperbole', 'longest day in the history of the world'],
        ['The band was so loud that people could hear it on the moon.', 'Hyperbole', 'could hear it on the moon'],
        ['My cousin has a billion stuffed animals on her bed.', 'Hyperbole', 'a billion stuffed animals'],
        ['It\'s raining cats and dogs out there!', 'Idiom', 'raining cats and dogs'],
        ['Mom said we were moving to the moon, but she was just pulling my leg.', 'Idiom', 'pulling my leg'],
        ['Let\'s hit the books before tomorrow\'s test.', 'Idiom', 'hit the books'],
        ['Kai spilled the beans about the surprise party.', 'Idiom', 'spilled the beans'],
        ['"Break a leg in the play tonight!" said Aunt Rosa.', 'Idiom', 'break a leg'],
        ['Lena was on cloud nine after winning the art contest.', 'Idiom', 'on cloud nine'],
        ['Time to hit the hay; we leave early tomorrow.', 'Idiom', 'hit the hay'],
        ['Zoe let the cat out of the bag about the gift.', 'Idiom', 'let the cat out of the bag'],
        ['Jonah decided to bite the bullet and clean out his messy closet.', 'Idiom', 'bite the bullet'],
        ['You hit the nail on the head with that answer.', 'Idiom', 'hit the nail on the head'],
        ['Sam got cold feet right before his piano recital.', 'Idiom', 'got cold feet'],
        ['Grandma keeps her cool even when the kitchen gets busy.', 'Idiom', 'keeps her cool'],
        ['We missed the bus, so we\'re in hot water with our teacher.', 'Idiom', 'in hot water'],
    ];
    // No exaggerated similes here ("as big as a house" would be simile AND hyperbole).

    // ── Bank 2: is it a simile? [sentence, 'Yes' | 'No', why] ──
    const LIKE = [
        ['The skater glided across the ice like a swan.', 'Yes', 'It compares a skater to a swan, two different things, using <b>like</b>.'],
        ['Her voice was as sweet as honey.', 'Yes', 'It compares a voice to honey using <b>as … as</b>.'],
        ['The clouds looked like cotton balls.', 'Yes', 'It compares clouds to cotton balls using <b>like</b>.'],
        ['The runner shot off the starting line like a rocket.', 'Yes', 'It compares a runner to a rocket using <b>like</b>.'],
        ['Our tent was as cozy as a bird\'s nest.', 'Yes', 'It compares a tent to a nest using <b>as … as</b>.'],
        ['The jellyfish floated like an open umbrella.', 'Yes', 'It compares a jellyfish to an umbrella using <b>like</b>.'],
        ['The cat\'s eyes glowed like two yellow lamps.', 'Yes', 'It compares eyes to lamps using <b>like</b>.'],
        ['My fingers were as cold as ice cubes.', 'Yes', 'It compares fingers to ice cubes using <b>as … as</b>.'],
        ['The sleepy dog was as floppy as a wet noodle.', 'Yes', 'It compares a dog to a noodle using <b>as … as</b>.'],
        ['The hail sounded like popcorn on the roof.', 'Yes', 'It compares the sound of hail to popping popcorn using <b>like</b>.'],
        ['Her long braid swung like a pendulum.', 'Yes', 'It compares a braid to a clock pendulum using <b>like</b>.'],
        ['The fog was as thick as pea soup.', 'Yes', 'It compares fog to soup using <b>as … as</b>.'],
        ['Snowflakes drifted down like feathers.', 'Yes', 'It compares snowflakes to feathers using <b>like</b>.'],
        ['The city lights twinkled like stars.', 'Yes', 'It compares city lights to stars using <b>like</b>.'],
        ['I like peanut butter on my toast.', 'No', 'Here <b>like</b> means "enjoy." Nothing is being compared.'],
        ['Maya would like a glass of water.', 'No', 'Here <b>like</b> means "want." Nothing is being compared.'],
        ['As soon as the bell rang, we ran outside.', 'No', 'Here <b>as</b> tells when something happened. Nothing is being compared.'],
        ['Fruits like apples and pears grow in Washington.', 'No', 'Here <b>like</b> means "such as" — it gives examples, not a comparison.'],
        ['My sister is as tall as my mom.', 'No', 'It compares two people — the same kind of thing. A simile compares two <b>different</b> kinds of things.'],
        ['Do you like the new library?', 'No', 'Here <b>like</b> means "enjoy." Nothing is being compared.'],
        ['Animals like whales and dolphins breathe air.', 'No', 'Here <b>like</b> means "such as" — it gives examples.'],
        ['As we walked home, it started to snow.', 'No', 'Here <b>as</b> means "while." Nothing is being compared.'],
        ['Tom runs as fast as his older brother.', 'No', 'It compares two boys — the same kind of thing. That is a plain, literal comparison.'],
        ['The twins look like their dad.', 'No', 'It compares people to a person. It is a real, literal likeness, not a simile.'],
        ['Nobody likes to wait in long lines.', 'No', 'Here <b>likes</b> means "enjoys." Nothing is being compared.'],
        ['Ravi worked as a helper at the bake sale.', 'No', 'Here <b>as</b> means "in the job of." Nothing is being compared.'],
        ['Sports like soccer and hockey take a lot of running.', 'No', 'Here <b>like</b> means "such as" — it gives examples.'],
        ['My new sneakers are as comfortable as my old ones.', 'No', 'It compares shoes to shoes — the same kind of thing. It is a literal comparison.'],
        ['What does a koala like to eat?', 'No', 'Here <b>like</b> means "enjoy." Nothing is being compared.'],
        ['As usual, Grandpa told a funny story at dinner.', 'No', '<b>As usual</b> means "the way it usually happens." Nothing is being compared.'],
        ['The puppy\'s tail wagged like a windshield wiper.', 'Yes', 'It compares a tail to a windshield wiper, two different things, using <b>like</b>: both swish back and forth.'],
        ['The old wool blanket was as scratchy as a cat\'s tongue.', 'Yes', 'It compares a blanket to a cat\'s tongue using <b>as … as</b>.'],
        ['The soap bubbles floated up like tiny glass balloons.', 'Yes', 'It compares bubbles to glass balloons using <b>like</b>.'],
        ['After the rain, the trail was as slippery as a bar of soap.', 'Yes', 'It compares a muddy trail to a bar of soap using <b>as … as</b>.'],
        ['The full moon hung over the barn like a lantern.', 'Yes', 'It compares the moon to a lantern using <b>like</b>.'],
        ['Grandma\'s pancake was as flat as a frisbee.', 'Yes', 'It compares a pancake to a frisbee, two different kinds of things, using <b>as … as</b>.'],
        ['The goalie stretched like a rubber band to stop the ball.', 'Yes', 'It compares a goalie to a rubber band using <b>like</b>.'],
        ['Dry leaves crunched like potato chips under our boots.', 'Yes', 'It compares the sound of leaves to crunching chips using <b>like</b>.'],
        ['The big bass drums thundered like a storm.', 'Yes', 'It compares the sound of drums to a thunderstorm using <b>like</b>.'],
        ['Her new sneakers were as white as fresh snow.', 'Yes', 'It compares sneakers to snow using <b>as … as</b>.'],
        ['Grandma\'s quilt was as colorful as a box of crayons.', 'Yes', 'It compares a quilt to a box of crayons using <b>as … as</b>.'],
        ['I would like to visit my cousins this summer.', 'No', 'Here <b>like</b> means "want." Nothing is being compared.'],
        ['Birds like robins and blue jays visit our feeder.', 'No', 'Here <b>like</b> means "such as" — it gives examples, not a comparison.'],
        ['As the sun set, the frogs began to croak.', 'No', 'Here <b>as</b> means "while" or "when." Nothing is being compared.'],
        ['Lucas is as old as his cousin Ben.', 'No', 'It compares two boys — the same kind of thing. That is a plain, literal comparison.'],
        ['Dad used an old towel as a bed for the puppy.', 'No', 'Here <b>as</b> means "for the job of." The towel really was used as a bed.'],
        ['What do you like most about summer?', 'No', 'Here <b>like</b> means "enjoy." Nothing is being compared.'],
        ['My new library card looks like my old one.', 'No', 'It compares a card to a card — the same kind of thing. It is a literal likeness.'],
        ['Instruments like drums and tambourines are fun to play.', 'No', 'Here <b>like</b> means "such as" — it gives examples.'],
        ['Please do as the coach says.', 'No', 'Here <b>as</b> means "what" or "the way." Nothing is being compared.'],
        ['My bedroom is as big as my brother\'s bedroom.', 'No', 'It compares a bedroom to a bedroom — the same kind of thing. That is a literal comparison.'],
        ['Kim feels like going for a swim.', 'No', '<b>Feels like</b> here means "wants to." Nothing is being compared.'],
        ['The rain started just as the movie ended.', 'No', 'Here <b>as</b> means "at the same moment that." Nothing is being compared.'],
    ];

    // ── Bank 3: literal or figurative? [sentence, answer, why] ──
    const LIT = [
        ['My heart jumped into my throat when the lights went out.', 'Figurative', 'A heart cannot really jump into your throat. It means "I was suddenly scared."'],
        ['Ella has a heart of gold.', 'Figurative', 'Her heart is not made of gold. It means she is very kind.'],
        ['The words danced on the page.', 'Figurative', 'Words cannot dance. It is personification.'],
        ['The math quiz was a breeze.', 'Figurative', 'A quiz is not wind. It means the quiz was easy.'],
        ['We were packed like sardines on the bus.', 'Figurative', 'People are compared to fish in a can (a simile): the bus was very crowded.'],
        ['Dad\'s old car is a dinosaur.', 'Figurative', 'The car is not really a dinosaur. It means the car is very old.'],
        ['Her bedroom is a pigsty.', 'Figurative', 'It is not a pig pen. It means the room is very messy.'],
        ['Nico has ants in his pants today.', 'Figurative', 'There are no real ants. It is an idiom for "can\'t sit still."'],
        ['The daisies waved hello as we walked by.', 'Figurative', 'Daisies cannot greet people. It is personification.'],
        ['I\'m drowning in homework.', 'Figurative', 'Nobody is in water. It means "I have far too much homework."'],
        ['The kitchen was an oven while Dad was canning tomatoes.', 'Figurative', 'The kitchen was not an oven — it was just very hot.'],
        ['Noah was a statue as he waited for the deer to pass.', 'Figurative', 'Noah did not turn into stone. He stood perfectly still.'],
        ['The bad news hit me like a ton of bricks.', 'Figurative', 'No bricks fell. The news was a big shock.'],
        ['Our old van ate up the miles on the highway.', 'Figurative', 'A van cannot eat. It means the van traveled a long way quickly.'],
        ['The teapot sang on the stove.', 'Figurative', 'A teapot cannot sing. It is personification for the whistling sound.'],
        ['Mom has eyes in the back of her head.', 'Figurative', 'It is an idiom: Mom notices everything, even behind her.'],
        ['That joke is older than the hills.', 'Figurative', 'It is a hyperbole: the joke is very old and told many times.'],
        ['The test results were music to my ears.', 'Figurative', 'There was no real music. It means the news was very pleasing.'],
        ['The tired sun sank behind the mountains.', 'Figurative', 'The sun cannot feel tired. It is personification.'],
        ['My little brother is a chatterbox.', 'Figurative', 'He is not a box. It means he talks a lot.'],
        ['The frog jumped into the pond.', 'Literal', 'Frogs really jump into ponds. The words mean exactly what they say.'],
        ['Ella baked a heart-shaped cake for her mom.', 'Literal', 'This really happened, exactly as the words say.'],
        ['The dancers spun across the stage.', 'Literal', 'Dancers really spin. Nothing is compared or exaggerated.'],
        ['A cool breeze blew in through the window.', 'Literal', 'Wind really blows. The words mean what they say.'],
        ['The workers packed sardines into small tins.', 'Literal', 'Real fish were really packed into cans.'],
        ['We saw a dinosaur skeleton at the museum.', 'Literal', 'Museums really show dinosaur skeletons.'],
        ['The pigs rolled in the mud in their pen.', 'Literal', 'Pigs really do this. Nothing is compared.'],
        ['Ants crawled across our picnic blanket.', 'Literal', 'Real ants really crawl onto picnic blankets.'],
        ['Dad waved hello from the car window.', 'Literal', 'A person really can wave hello.'],
        ['The bread baked in the oven for forty minutes.', 'Literal', 'Bread really bakes in an oven. The words mean exactly what they say.'],
        ['The statue in the town square is made of bronze.', 'Literal', 'This is a real statue, really made of metal. Nothing is compared.'],
        ['The teapot whistled when the water boiled.', 'Literal', 'A teapot really makes a whistling sound. That is a real sound, not a human action.'],
        ['Our car needed gas after the long drive.', 'Literal', 'Cars really run on gas. The words mean exactly what they say.'],
        ['The workers stacked the bricks in a tall pile.', 'Literal', 'Real bricks were really stacked. Nothing is compared.'],
        ['Maple leaves turn red and orange in the fall.', 'Literal', 'This is a true fact about leaves.'],
        ['Jamal fell asleep on the couch after lunch.', 'Literal', 'This really happened, exactly as the words say.'],
        ['The river flows into the ocean.', 'Literal', 'Rivers really flow. This is a fact.'],
        ['The candle melted down to a stub.', 'Literal', 'Candles really melt as they burn. Nothing is compared or exaggerated.'],
        ['The baby giraffe stood up an hour after it was born.', 'Literal', 'This is a real event, told plainly.'],
        ['We heard thunder and saw a flash of lightning.', 'Literal', 'Thunder is really heard and lightning really flashes.'],
        ['The classroom was a zoo after the fire drill.', 'Figurative', 'There were no real zoo animals. It means the room was wild and noisy.'],
        ['My little brother eats like a bird.', 'Figurative', 'It is a simile: he eats only tiny amounts, the way a small bird pecks at seeds.'],
        ['The stars winked at us from the dark sky.', 'Figurative', 'Stars cannot wink. It is personification for twinkling.'],
        ['Time flies when you are having fun.', 'Figurative', 'Time has no wings. It is an idiom meaning time seems to pass quickly.'],
        ['The old car groaned up the steep hill.', 'Figurative', 'A car cannot groan like a person. It is personification for the engine straining.'],
        ['I have a mountain of laundry to fold.', 'Figurative', 'The pile is not really a mountain. It is an exaggeration for "a lot of laundry."'],
        ['A lion roared at the zoo.', 'Literal', 'Lions really roar. The words mean exactly what they say.'],
        ['The little bird ate seeds from the feeder.', 'Literal', 'Birds really eat seeds. Nothing is compared or exaggerated.'],
        ['The stars were bright in the dark sky.', 'Literal', 'Stars really look bright at night. This is a plain description.'],
        ['Mom folded a big pile of laundry.', 'Literal', 'This really happened, exactly as the words say.'],
        ['The fire drill lasted ten minutes.', 'Literal', 'This is a plain fact about time.'],
        ['We pushed our bikes up the steep hill.', 'Literal', 'People really push bikes up hills.'],
    ];

    // ── Bank 4: what does it really mean? (no idioms here) {s, t, m, w[3]} ──
    // Wrong choices: the literal reading, the opposite, and an unrelated "sounds-close" meaning.
    const REAL = [
        { s: 'When Jae saw the pile of dishes, he groaned, "<u>This will take a hundred years!</u>"', t: 'Hyperbole', m: 'It will take a very long time.', w: ['It will take exactly one hundred years.', 'It will be quick and easy.', 'The dishes are one hundred years old.'] },
        { s: 'After soccer practice, <u>my legs were jelly</u>.', t: 'Metaphor', m: 'My legs were weak and wobbly from being tired.', w: ['My legs were sticky and sweet.', 'My legs felt strong and ready to run.', 'I spilled jelly on my legs.'] },
        { s: 'The <u>wind howled</u> around the cabin all night.', t: 'Personification', m: 'The wind blew hard and made a loud, wailing sound.', w: ['A wolf was outside the cabin.', 'The wind was calm and quiet.', 'Someone in the cabin was crying.'] },
        { s: 'In the dark hallway, Mia\'s hands were <u>as cold as ice</u>.', t: 'Simile', m: 'Her hands were very cold.', w: ['Her hands were frozen solid.', 'Her hands were warm.', 'She was holding ice.'] },
        { s: 'Our math teacher <u>is a walking calculator</u>.', t: 'Metaphor', m: 'She can do math in her head very quickly.', w: ['She is a machine with buttons.', 'She has trouble with numbers.', 'She walks to school every day.'] },
        { s: 'The <u>stubborn door refused</u> to open.', t: 'Personification', m: 'The door was stuck and very hard to open.', w: ['The door decided it did not want to open.', 'The door opened easily.', 'The door was locked with a key.'] },
        { s: 'Grandpa\'s <u>snoring could wake the whole town</u>.', t: 'Hyperbole', m: 'Grandpa snores very loudly.', w: ['Grandpa woke up everyone in town.', 'Grandpa snores very quietly.', 'Grandpa cannot sleep at night.'] },
        { s: 'The new puppy was <u>a little tornado</u> in the living room.', t: 'Metaphor', m: 'The puppy ran around wildly and made a mess.', w: ['A real storm hit the living room.', 'The puppy slept quietly all day.', 'The puppy was very small.'] },
        { s: 'The fog <u>crept</u> silently into the harbor.', t: 'Personification', m: 'The fog moved in slowly and quietly.', w: ['The fog was sneaking up on someone.', 'The fog rushed in loudly.', 'The fog was hiding from someone.'] },
        { s: 'The storm was so heavy that <u>fish were swimming down Main Street</u>.', t: 'Hyperbole', m: 'It rained a huge amount.', w: ['Fish really swam down Main Street.', 'It rained only a little.', 'The town has an aquarium on Main Street.'] },
        { s: 'Kendra\'s laugh is <u>like a bubbling brook</u>.', t: 'Simile', m: 'Her laugh is light, happy, and flowing.', w: ['Her laugh sounds wet and watery.', 'Her laugh is loud and harsh.', 'She laughs while standing in a creek.'] },
        { s: 'The <u>classroom was a beehive</u> on the morning of the field trip.', t: 'Metaphor', m: 'The room was busy and full of excited noise.', w: ['Bees flew around the classroom.', 'The room was silent and still.', 'The students were making honey.'] },
        { s: 'Jordan\'s backpack <u>weighs more than an elephant</u>.', t: 'Hyperbole', m: 'The backpack is very heavy.', w: ['There is an elephant in the backpack.', 'The backpack is light and empty.', 'The backpack is gray like an elephant.'] },
        { s: 'The old pickup truck <u>wheezed</u> up the hill.', t: 'Personification', m: 'The truck struggled and made rough, breathy noises.', w: ['The truck had a bad cold.', 'The truck zoomed up the hill easily.', 'The driver was out of breath.'] },
        { s: 'In the morning sun, the frosty field was <u>a sheet of sparkling sugar</u>.', t: 'Metaphor', m: 'The frost covered the field and glittered white.', w: ['Someone spilled sugar on the field.', 'The field was dark and muddy.', 'The field tasted sweet.'] },
        { s: 'After the long hike, Omar <u>drank like a camel</u> at the water fountain.', t: 'Simile', m: 'He drank a very large amount of water.', w: ['He drank slowly and only a little.', 'He looked like a camel.', 'He drank from a bucket on the ground.'] },
        { s: 'The <u>leaves whispered secrets</u> to each other in the breeze.', t: 'Personification', m: 'The leaves made soft rustling sounds.', w: ['The leaves were telling secrets.', 'The leaves were silent.', 'Someone was hiding behind the tree.'] },
        { s: 'I\'ve walked <u>a thousand miles</u> around this mall today!', t: 'Hyperbole', m: 'I have walked a very long way.', w: ['I walked exactly one thousand miles.', 'I hardly walked at all.', 'The mall is one thousand miles away.'] },
        { s: 'Ms. Lee\'s garden is <u>a rainbow</u> in June.', t: 'Metaphor', m: 'Her garden is full of flowers of many colors.', w: ['A rainbow shines over her garden.', 'Her garden is brown and dry.', 'It rains in her garden every day.'] },
        { s: 'The rope bridge <u>swayed like a hammock</u> in the wind.', t: 'Simile', m: 'The bridge swung gently back and forth.', w: ['People were sleeping on the bridge.', 'The bridge stood perfectly still.', 'The bridge was made of cloth.'] },
        { s: 'The <u>hungry flames gobbled</u> the dry branches.', t: 'Personification', m: 'The fire burned the branches quickly.', w: ['The fire was hungry for dinner.', 'The fire went out slowly.', 'Animals ate the branches.'] },
        { s: 'Tia was <u>so embarrassed she wanted to melt into the floor</u>.', t: 'Hyperbole', m: 'She felt extremely embarrassed.', w: ['The floor was very hot.', 'She felt proud and happy.', 'She was melting like ice cream.'] },
        { s: 'Under the blankets, the sleeping cat was <u>a warm, purring loaf of bread</u>.', t: 'Metaphor', m: 'The cat was curled into a soft, round, cozy shape.', w: ['The cat was baking in the oven.', 'The cat was stretched out and cold.', 'The cat was eating bread.'] },
        { s: 'The racing cyclists <u>flew down the hill like a flock of birds</u>.', t: 'Simile', m: 'The cyclists moved fast and close together.', w: ['The cyclists had wings.', 'The cyclists rode slowly and far apart.', 'Birds were chasing the cyclists.'] },
        { s: 'The <u>lazy river crawled</u> past the sleepy town.', t: 'Personification', m: 'The river moved very slowly.', w: ['The river was crawling on hands and knees.', 'The river rushed past in a flood.', 'The town was lazy.'] },
        { s: 'This <u>pizza is bigger than a trampoline</u>!', t: 'Hyperbole', m: 'The pizza is very big.', w: ['People can bounce on the pizza.', 'The pizza is tiny.', 'The pizza was cooked in the backyard.'] },
        { s: 'In the morning, <u>my brother is a grumpy bear</u> until he eats breakfast.', t: 'Metaphor', m: 'My brother is cranky and grouchy before breakfast.', w: ['My brother is covered in fur.', 'My brother is cheerful in the morning.', 'My brother eats honey for breakfast.'] },
        { s: 'The sprinkler <u>spun like a top</u> on the lawn.', t: 'Simile', m: 'The sprinkler turned around and around quickly.', w: ['The sprinkler was a toy.', 'The sprinkler stayed still.', 'The sprinkler fell over.'] },
        { s: 'The <u>sunflowers turned their faces</u> toward the morning light.', t: 'Personification', m: 'The flower heads pointed toward the sun.', w: ['The sunflowers had real faces.', 'The sunflowers faced away from the sun.', 'Children painted faces on the flowers.'] },
        { s: 'Ethan <u>has read every book in the universe</u> about sharks.', t: 'Hyperbole', m: 'Ethan has read a great many books about sharks.', w: ['Ethan has read all the books in the universe.', 'Ethan has never read about sharks.', 'Ethan wrote a book about sharks.'] },
        { s: 'In the cold pool, Mateo\'s teeth <u>chattered like a woodpecker</u>.', t: 'Simile', m: 'His teeth clicked together fast because he was cold.', w: ['A woodpecker was pecking at Mateo.', 'His teeth were warm and still.', 'He was talking very fast.'] },
        { s: 'On test day, <u>my brain was a scrambled egg</u>.', t: 'Metaphor', m: 'I felt mixed up and could not think clearly.', w: ['I ate scrambled eggs for breakfast.', 'I felt calm and clear-headed.', 'I bumped my head.'] },
        { s: 'The <u>moon followed our car</u> all the way home.', t: 'Personification', m: 'The moon seemed to stay with us in the sky as we drove.', w: ['The moon was chasing us.', 'The moon disappeared behind the hills.', 'Another car drove behind us.'] },
        { s: 'When Nina opened the oven, <u>you could smell the cookies in the next town</u>.', t: 'Hyperbole', m: 'The cookies had a very strong, delicious smell.', w: ['People in the next town smelled the cookies.', 'The cookies had no smell at all.', 'Nina carried the cookies to the next town.'] },
        { s: 'The tired hikers <u>moved like snails</u> up the last hill.', t: 'Simile', m: 'The hikers walked very slowly.', w: ['The hikers crawled on their bellies.', 'The hikers raced quickly up the hill.', 'The hikers were looking for snails.'] },
        { s: 'After I lost the game, <u>Dad\'s words were a warm hug</u>.', t: 'Metaphor', m: 'Dad\'s words comforted me and made me feel better.', w: ['Dad hugged me with his arms.', 'Dad\'s words made me feel worse.', 'Dad talked about the warm weather.'] },
        { s: 'The <u>sun played hide-and-seek</u> with the clouds all afternoon.', t: 'Personification', m: 'The sun kept going behind clouds and coming out again.', w: ['The sun played a game with some children.', 'The sun shone all afternoon with no clouds.', 'It was dark all afternoon.'] },
        { s: 'The <u>line for the water slide stretched to the moon</u>.', t: 'Hyperbole', m: 'The line was very long.', w: ['The water slide goes up to the moon.', 'The line was very short.', 'People were waiting to see the moon.'] },
        { s: 'The crowd <u>roared like thunder</u> when the home team scored.', t: 'Simile', m: 'The crowd cheered very loudly.', w: ['A thunderstorm started during the game.', 'The crowd was quiet.', 'The crowd was scared of the storm.'] },
        { s: 'Our new <u>teacher is a ray of sunshine</u>.', t: 'Metaphor', m: 'Our new teacher is cheerful and makes people happy.', w: ['Our teacher glows like a light bulb.', 'Our teacher is grumpy and gloomy.', 'Our teacher teaches outside in the sun.'] },
        { s: 'The <u>wind stole my hat</u> and tossed it into the pond.', t: 'Personification', m: 'A strong gust blew my hat off and into the pond.', w: ['A thief took my hat.', 'My hat stayed on my head.', 'I threw my hat into the pond.'] },
        { s: 'Kenji <u>practiced his trumpet for a million hours</u> before the concert.', t: 'Hyperbole', m: 'Kenji practiced for a very long time.', w: ['Kenji practiced for exactly one million hours.', 'Kenji hardly practiced at all.', 'Kenji\'s trumpet is a million years old.'] },
        { s: 'The newborn baby\'s skin was <u>as soft as velvet</u>.', t: 'Simile', m: 'The baby\'s skin was very smooth and soft.', w: ['The baby\'s skin was made of cloth.', 'The baby\'s skin was rough and dry.', 'The baby was wrapped in velvet.'] },
        { s: 'At the end of the long day, <u>my bed was a cloud</u>.', t: 'Metaphor', m: 'My bed felt very soft and comfortable.', w: ['My bed floated up into the sky.', 'My bed felt hard and lumpy.', 'My bed was wet from the rain.'] },
        { s: 'After the long dry spell, the <u>thirsty flowers drank</u> up the rain.', t: 'Personification', m: 'The dry flowers soaked up the rainwater.', w: ['The flowers drank from cups.', 'The flowers dried up in the rain.', 'Someone watered the flowers with a hose.'] },
        { s: 'Rosa was <u>so tired she could sleep for a year</u>.', t: 'Hyperbole', m: 'Rosa was extremely tired.', w: ['Rosa slept for a whole year.', 'Rosa was full of energy.', 'Rosa had not slept in a year.'] },
        { s: 'When the recess bell rang, the <u>kids scattered like marbles</u>.', t: 'Simile', m: 'The kids quickly ran off in all directions.', w: ['The kids sat down to play marbles.', 'The kids stayed together in one spot.', 'The kids rolled on the ground.'] },
        { s: 'In the breeze, the <u>tall grass was a green ocean</u>.', t: 'Metaphor', m: 'The tall grass swayed in waves across the wide field.', w: ['The field was flooded with seawater.', 'The grass was short and still.', 'Fish swam through the grass.'] },
        { s: 'Our <u>sled zoomed down the hill like a rocket</u>.', t: 'Simile', m: 'The sled went down the hill very fast.', w: ['The sled flew into space.', 'The sled slid down slowly.', 'The sled had an engine.'] },
        { s: 'The <u>snowman stood guard</u> in the front yard all winter.', t: 'Personification', m: 'The snowman stayed standing in the front yard.', w: ['The snowman protected the house from robbers.', 'The snowman melted on the first day.', 'A guard built a snowman.'] },
        // ── Used by "explain it" (level 3) ──
        { s: 'By the end of the field day, our <u>water bottles were deserts</u>.', t: 'Metaphor', m: 'Our water bottles were completely empty and dry.', w: ['There was sand in our bottles.', 'Our bottles were full.', 'We took our bottles to the desert.'] },
        { s: 'The <u>old clock on the wall grumbled</u> every hour.', t: 'Personification', m: 'The clock made a low, rough sound each hour.', w: [] },
        { s: 'Dad\'s homemade chili was <u>hotter than the sun</u>.', t: 'Hyperbole', m: 'The chili was extremely spicy.', w: [] },
        { s: 'The quiet library was <u>as peaceful as a sleeping baby</u>.', t: 'Simile', m: 'The library was calm and silent.', w: [] },
        { s: 'Ava\'s <u>mind was a sponge</u> in science class.', t: 'Metaphor', m: 'Ava learned and remembered new facts easily.', w: [] },
        { s: 'The <u>washing machine danced</u> across the laundry room floor.', t: 'Personification', m: 'The washing machine shook so hard that it moved across the floor.', w: [] },
        { s: 'There were <u>a zillion people</u> at the county fair.', t: 'Hyperbole', m: 'There were a huge number of people at the fair.', w: [] },
        { s: 'The scared rabbit\'s heart <u>beat like a drum</u>.', t: 'Simile', m: 'The rabbit\'s heart beat hard and fast.', w: [] },
        { s: 'When the last bell rang, <u>the hallway was a racetrack</u>.', t: 'Metaphor', m: 'Students rushed through the hallway very fast.', w: [] },
        { s: 'The <u>tired old house sighed</u> in the wind.', t: 'Personification', m: 'The house creaked and made soft sounds in the wind.', w: [] },
        { s: 'Lily\'s <u>smile stretched a mile wide</u> when she saw her new bike.', t: 'Hyperbole', m: 'Lily had a very big, happy smile.', w: [] },
        { s: 'The pebbles on the beach were <u>as smooth as eggs</u>.', t: 'Simile', m: 'The pebbles were rounded and very smooth.', w: [] },
        { s: 'During the storm, the <u>trees bowed to the wind</u>.', t: 'Personification', m: 'The strong wind bent the trees over.', w: [] },
        { s: 'Our <u>car was a refrigerator</u> on that icy morning.', t: 'Metaphor', m: 'The inside of the car was very cold.', w: [] },
        { s: 'Rafael has <u>a million questions</u> every time we visit the zoo.', t: 'Hyperbole', m: 'Rafael asks a very large number of questions.', w: [] },
        { s: 'The sleepy toddler was <u>as limp as a rag doll</u>.', t: 'Simile', m: 'The toddler was completely relaxed and floppy.', w: [] },
        { s: 'The <u>old bicycle complained</u> with a squeak at every turn of the pedals.', t: 'Personification', m: 'The old bike squeaked loudly whenever it was pedaled.', w: [] },
        { s: 'When Grandma laughs, <u>her eyes are two shining stars</u>.', t: 'Metaphor', m: 'Her eyes look bright and full of joy.', w: [] },
        { s: 'The kitten\'s <u>tongue was sandpaper</u> on my hand.', t: 'Metaphor', m: 'The kitten\'s tongue felt rough and scratchy.', w: [] },
        { s: 'The old <u>printer coughed out</u> one wrinkled page.', t: 'Personification', m: 'The printer made rough, clunky noises and slowly pushed out a page.', w: [] },
        { s: 'I\'ve <u>told you a thousand times</u> to wipe your feet!', t: 'Hyperbole', m: 'I have told you many, many times.', w: [] },
        { s: 'In the headlights, the deer <u>froze like a statue</u>.', t: 'Simile', m: 'The deer stood perfectly still.', w: [] },
        { s: 'The <u>storm clouds marched</u> across the sky.', t: 'Personification', m: 'Dark clouds moved steadily across the sky.', w: [] },
        { s: 'At three in the morning, <u>the baby\'s cry was a fire alarm</u>.', t: 'Metaphor', m: 'The baby cried very loudly and woke everyone up.', w: [] },
        { s: 'Nate was <u>so hungry he ate everything in the refrigerator</u>.', t: 'Hyperbole', m: 'Nate was extremely hungry and ate a lot.', w: [] },
        { s: 'The ballerina <u>floated across the stage like a feather</u>.', t: 'Simile', m: 'She danced lightly and gracefully.', w: [] },
        { s: 'Ana\'s <u>pencil danced across the paper</u> as she wrote her story.', t: 'Personification', m: 'Ana wrote quickly and easily.', w: [] },
        { s: 'Ollie\'s <u>room was so messy that we needed a map</u> to find his bed.', t: 'Hyperbole', m: 'Ollie\'s room was extremely messy.', w: [] },
        { s: 'The tired dog\'s <u>tail drooped like a wilted flower</u>.', t: 'Simile', m: 'The dog\'s tail hung down low and limp.', w: [] },
        { s: 'In Grandpa\'s workshop, <u>sawdust was a soft brown snow</u> on the floor.', t: 'Metaphor', m: 'Sawdust covered the floor in a thin, soft layer.', w: [] },
    ];
    const REAL_MC = REAL.filter(r => r.w.length === 3);
    const REAL_EX = REAL.filter(r => r.w.length !== 3);

    // ── Bank 5: idiom meanings [sentence, meaning, wrong×3, why it means that] ──
    const IDIOM = [
        ['The science quiz was <u>a piece of cake</u>.', 'very easy', ['a sweet dessert', 'very hard', 'very long'], 'Eating a piece of cake takes no effort at all, so the saying describes a job that is easy to do.'],
        ['Mom said I had to <u>bite my tongue</u> instead of arguing.', 'stop myself from saying something', ['hurt my mouth', 'speak up loudly', 'eat more slowly'], 'Biting down on your tongue would keep it from moving, so you could not talk. Mom wants the arguing words kept in.'],
        ['Carlos was <u>feeling under the weather</u>, so he stayed home.', 'feeling sick', ['standing in the rain', 'feeling very happy', 'feeling too hot'], 'The clue is that he stayed home. People stay home when they feel ill.'],
        ['We have to <u>hit the road</u> by eight o\'clock.', 'leave and start traveling', ['punch the street', 'stay at home', 'fix the road'], 'Nobody hits a road. "By eight o\'clock" tells you it is about the time to set off on a trip.'],
        ['Learning to skate is hard at first, but you\'ll <u>get the hang of it</u>.', 'learn how to do it well', ['hang it on a hook', 'give up on it', 'fall down a lot'], '"Hard at first, but…" tells you things will get better: with practice, you will learn how.'],
        ['Jasmine and her best friend are <u>two peas in a pod</u>.', 'very much alike', ['both green and small', 'always arguing', 'living far apart'], 'Peas in one pod look almost the same, so the saying means two people who are very alike.'],
        ['Don\'t <u>count your chickens before they hatch</u>; the game isn\'t over.', 'don\'t be sure of something before it happens', ['don\'t count farm animals', 'always plan ahead for chickens', 'don\'t give up too soon'], 'Not every egg hatches, so you cannot be sure how many chicks you will get. "The game isn\'t over" means the win is not certain yet.'],
        ['The lesson about black holes went <u>over our heads</u>.', 'was too hard for us to understand', ['flew above us', 'was very easy for us', 'was written on the ceiling'], 'Ideas that go "over your head" do not get into your mind. The lesson was too hard to follow.'],
        ['After winning the spelling bee, Ana was <u>walking on air</u>.', 'extremely happy', ['floating above the ground', 'very tired', 'nervous and worried'], 'She had just won, so she felt so happy and light it was as if her feet did not touch the ground.'],
        ['Please <u>keep an eye on</u> your little brother at the park.', 'watch carefully', ['put your eye near him', 'ignore', 'take a picture of'], 'A little brother at a park needs someone watching him, so the saying means to watch closely.'],
        ['Our team was <u>neck and neck</u> with the Hawks until the last lap.', 'almost exactly even', ['hugging each other', 'far ahead', 'hurt in the neck'], 'In a close horse race, the horses\' necks are side by side. The teams were tied or almost tied.'],
        ['Grandpa says the repair <u>cost an arm and a leg</u>.', 'cost a lot of money', ['hurt his arm and leg', 'cost nothing', 'took a long time'], 'An arm and a leg would be a huge price to pay, so the saying means very expensive.'],
        ['Stop <u>beating around the bush</u> and tell me what happened.', 'avoiding the main point', ['hitting a plant', 'telling the truth', 'running in circles in the yard'], '"Tell me what happened" shows the speaker wants the person to stop talking around the point and get to it.'],
        ['When Theo saw the spider, he <u>jumped out of his skin</u>.', 'was very startled', ['shed his skin like a snake', 'stayed calm', 'jumped very high on purpose'], 'A sudden spider gives you a big jolt of surprise, as if you could leap right out of your body.'],
        ['The new rules are <u>up in the air</u>.', 'not decided yet', ['floating in the sky', 'already final', 'written on a kite'], 'Something tossed up in the air has not landed yet, so the rules have not been settled.'],
        ['I can\'t go to the movie; I\'m <u>tied up</u> with chores.', 'busy', ['wrapped in rope', 'free', 'bored'], 'Chores keep the speaker from going, as if tied in place: they are busy.'],
        ['That old phone is <u>on its last legs</u>.', 'about to stop working', ['standing on wobbly legs', 'brand new', 'walking away'], 'A tired animal on its last legs can barely keep going. The old phone will soon quit working.'],
        ['Kiara <u>has a green thumb</u>; her tomatoes are huge.', 'is good at growing plants', ['painted her thumb', 'is bad at gardening', 'is sick'], 'The clue is her huge tomatoes: she is a skilled gardener.'],
        ['Let\'s <u>call it a day</u> and finish the puzzle tomorrow.', 'stop working for now', ['name the day', 'work all night', 'phone a friend'], '"Finish the puzzle tomorrow" tells you they are stopping for today.'],
        ['Max <u>put his foot in his mouth</u> when he told Ava her new haircut looked funny.', 'said something he should not have said', ['bit his own toes', 'said something kind', 'ate too fast'], 'Telling a friend her haircut looks funny is an embarrassing, unkind thing to say. That is putting your foot in your mouth.'],
        ['The twins <u>see eye to eye</u> about which movie to watch.', 'agree', ['stare at each other', 'disagree', 'have the same eye color'], 'People who "see" a choice the same way agree about it.'],
        ['Mr. Brooks gave us the <u>green light</u> to start the project.', 'permission', ['a traffic signal', 'a warning to stop', 'a flashlight'], 'A green traffic light means "go," so getting the green light means being allowed to start.'],
        ['The kids were <u>on pins and needles</u> waiting for the results.', 'nervous and anxious', ['sewing a quilt', 'calm and relaxed', 'sitting on something sharp'], 'Waiting for results makes you jumpy, as uncomfortable as sitting on pins.'],
        ['I need to <u>brush up on</u> my multiplication facts.', 'review and practice', ['clean with a brush', 'forget', 'paint'], 'You brush something to make it fresh again. Brushing up on facts means going over them again.'],
        ['Don\'t <u>cry over spilled milk</u>; just try again.', 'don\'t be upset about something that can\'t be changed', ['don\'t drink milk', 'clean up every spill', 'always be careful'], 'Spilled milk cannot go back in the glass. "Just try again" tells you not to stay upset about what already happened.'],
        ['When the coach announced practice was canceled, we were <u>over the moon</u>.', 'thrilled', ['in outer space', 'disappointed', 'very tired'], 'They were so happy they felt they could jump over the moon.'],
        ['Our dog is <u>as old as the hills</u>, but he still loves walks.', 'very old', ['made of dirt', 'a young puppy', 'living in the hills'], 'Hills have been around for a very long time, so the saying means very old. "But he still loves walks" is the clue.'],
        ['Hector <u>took a rain check</u> on the bike ride.', 'said he would do it another time', ['checked the weather', 'went right away', 'forgot about it'], 'A rain check was a ticket for another day when a game got rained out. Hector will ride another time.'],
        ['The answer was <u>right under my nose</u> the whole time.', 'easy to find, very close by', ['on my face', 'hidden far away', 'smelly'], '"The whole time" tells you the answer was close by and easy to see, but the speaker missed it.'],
        ['Paige is <u>the apple of her grandmother\'s eye</u>.', 'someone her grandmother loves very much', ['a fruit Grandma likes', 'someone Grandma dislikes', 'something stuck in Grandma\'s eye'], 'This old saying means the person someone treasures most.'],
        ['My older cousin <u>gave me the cold shoulder</u> at the party.', 'ignored me on purpose', ['handed me ice', 'hugged me warmly', 'bumped into me'], 'Turning your shoulder to someone means turning away from them: ignoring them.'],
        ['We\'re <u>in the same boat</u>; neither of us studied enough.', 'in the same situation', ['sailing together', 'in different situations', 'on a fishing trip'], '"Neither of us studied" shows both people have the same problem.'],
        ['Uncle Raj was <u>sick as a dog</u> with the flu last week.', 'very sick', ['acting like a dog', 'healthy and full of energy', 'hungry'], 'The flu is the clue: Uncle Raj was very ill.'],
        ['Isla <u>broke the ice</u> by telling a joke at the new club.', 'made people feel less shy', ['cracked a frozen pond', 'made people feel awkward', 'broke a glass'], 'At a new club, people are quiet and stiff, like ice. A joke "cracked" that feeling and got people talking.'],
        ['Sofia was <u>all ears</u> when Grandpa started telling stories.', 'listening carefully', ['had very big ears', 'not paying attention', 'covering her ears'], 'Being "all ears" means all of you is busy listening.'],
        ['Don\'t worry about the big move; your friends <u>have your back</u>.', 'will support and help you', ['are standing behind you', 'will not help you', 'are patting your back'], '"Don\'t worry" is the clue: friends who have your back will help and protect you.'],
        ['Jada <u>bit off more than she could chew</u> when she signed up for four clubs.', 'took on more than she could handle', ['took too big a bite of food', 'did not try anything new', 'chewed her food slowly'], 'Four clubs is a lot. Like a bite too big to chew, it was more than she could manage.'],
        ['The bake sale cookies <u>sold like hotcakes</u>.', 'sold very quickly', ['were sold with pancakes', 'did not sell at all', 'were sold while hot'], 'Hot pancakes (hotcakes) are so popular that they disappear fast. So did the cookies.'],
        ['It\'s <u>a long shot</u>, but maybe we can still win the tournament.', 'something not likely to happen', ['a kick from far away', 'something that is sure to happen', 'a very long photo'], 'A shot from very far away rarely hits. "But maybe" tells you winning is possible but unlikely.'],
        ['Ms. Grant <u>let us off the hook</u> and gave us one more day for the project.', 'excused us from trouble', ['unhooked us from a fishing line', 'gave us extra homework', 'hung up our coats'], 'A fish let off the hook gets to swim away free. Ms. Grant freed the class from the deadline, so nobody got in trouble for being late.'],
        ['<u>Hold your horses</u>! We can\'t leave until everyone has a seat belt on.', 'wait and be patient', ['grab the horses', 'hurry up', 'go horseback riding'], 'Riders hold the reins to stop horses from running. "We can\'t leave until…" means wait.'],
        ['<u>Once in a blue moon</u>, our family eats dinner at a restaurant.', 'very rarely', ['every single night', 'when the moon turns blue', 'right after dinner'], 'A "blue moon" (a second full moon in one month) is rare, so the saying means almost never.'],
        ['I\'m <u>in a pickle</u>: I left my lunch and my wallet at home.', 'in a difficult situation', ['inside a jar', 'in a great mood', 'eating pickles'], 'No lunch and no money is a real problem. Being in a pickle means being stuck in a tough spot.'],
        ['Mom told Leo to <u>zip his lip</u> during the movie.', 'stay quiet', ['close his jacket', 'talk louder', 'eat popcorn'], 'If your lips were zipped shut, you could not talk. In a movie, people need to be quiet.'],
        ['Our class <u>went the extra mile</u> to make the new student feel welcome.', 'did more than was expected', ['walked one more mile', 'did as little as possible', 'ran a race'], 'Going farther than you have to means doing extra work. The class did more than just say hello.'],
        ['Lily <u>has a sweet tooth</u>, so she always picks dessert first.', 'loves sweet foods', ['has a tooth made of candy', 'dislikes sugar', 'has a toothache'], '"Always picks dessert first" is the clue: she loves sweets.'],
        ['Let\'s <u>play it by ear</u> and decide what to do when the rain stops.', 'decide as we go instead of planning ahead', ['listen to music', 'make a careful plan now', 'play an instrument'], 'A musician who plays by ear plays without written music. "Decide when the rain stops" means no plan yet.'],
        ['Ruby was <u>in the doghouse</u> after she forgot to feed the fish.', 'in trouble', ['sleeping with the dog', 'being praised', 'building a doghouse'], 'Forgetting a chore gets you in trouble, like a dog sent out to its doghouse.'],
        ['The coach told us to <u>hang in there</u> during the long, hot practice.', 'keep going and don\'t give up', ['hold on to a rope', 'quit and go home', 'hang up our jerseys'], 'During a long, hot practice, the coach wants the team to keep trying until the end.'],
        ['That new video game is <u>all the rage</u> at our school.', 'very popular', ['making people angry', 'not popular', 'very expensive'], 'Something that is "all the rage" is what everyone is excited about right now.'],
        ['My grandparents\' farm is <u>in the middle of nowhere</u>.', 'far away from towns and other people', ['in the center of a town', 'next to a big city', 'hidden underground'], 'The farm is so far from everything that it seems to be nowhere at all.'],
        ['When Kai lost the race, he was <u>a good sport</u> and shook the winner\'s hand.', 'fair and friendly even though he lost', ['good at every sport', 'angry and upset', 'playing a new game'], 'Shaking the winner\'s hand is the clue: Kai lost kindly and fairly.'],
        ['"<u>Better late than never</u>," said Grandma when the package finally arrived.', 'it is better for something to happen late than not at all', ['packages always come late', 'it is better if it never arrives', 'being late is the best way'], '"Finally arrived" means it was late, but Grandma is glad it came at all.'],
    ];

    // ── Bank 6: which idiom fits? [sentence with ___, right idiom, wrong×3, meaning] ──
    const FIT = [
        ['Ana was so nervous before her recital that she had ___.', 'butterflies in her stomach', ['a green thumb', 'a piece of cake', 'the green light'], 'Butterflies in your stomach means a nervous, fluttery feeling.'],
        ['The surprise was ruined because Leo ___.', 'spilled the beans', ['hit the books', 'broke the ice', 'kept his cool'], 'Spilled the beans means told a secret.'],
        ['It\'s late and we\'re tired. Let\'s ___.', 'hit the hay', ['spill the beans', 'break the ice', 'cost an arm and a leg'], 'Hit the hay means go to bed.'],
        ['The test tomorrow is important, so tonight I\'ll ___.', 'hit the books', ['hit the roof', 'let the cat out of the bag', 'go out on a limb'], 'Hit the books means study hard.'],
        ['When Dad saw the paint on the new carpet, he ___.', 'hit the roof', ['hit the hay', 'broke a leg', 'took a rain check'], 'Hit the roof means became very angry.'],
        ['Before the play, the director told us to ___.', 'break a leg', ['hit the roof', 'spill the beans', 'cry over spilled milk'], 'Break a leg is how actors say "good luck."'],
        ['Maya wanted to join the swim team, but at the last minute she ___.', 'got cold feet', ['had a green thumb', 'hit the nail on the head', 'was on cloud nine'], 'Got cold feet means became too nervous to do something.'],
        ['When Ruby won the science fair, she was ___.', 'on cloud nine', ['under the weather', 'in hot water', 'tied up'], 'On cloud nine means extremely happy.'],
        ['Jamal forgot his homework again, so now he\'s ___ with his teacher.', 'in hot water', ['on cloud nine', 'over the moon', 'walking on air'], 'In hot water means in trouble.'],
        ['You guessed exactly why the plant died. You ___!', 'hit the nail on the head', ['got cold feet', 'hit the hay', 'spilled the beans'], 'Hit the nail on the head means got it exactly right.'],
        ['Even when the bus broke down, our driver ___ and calmly helped everyone.', 'kept her cool', ['lost her marbles', 'hit the roof', 'got cold feet'], 'Kept her cool means stayed calm.'],
        ['Grandma told me she was 200 years old, but she was just ___.', 'pulling my leg', ['breaking the ice', 'hitting the books', 'keeping an eye on me'], 'Pulling my leg means joking or teasing.'],
        ['My little sister accidentally ___ about Mom\'s birthday present.', 'let the cat out of the bag', ['hit the hay', 'kept her cool', 'got the hang of it'], 'Let the cat out of the bag means told a secret.'],
        ['I wanted to play outside, but it was ___.', 'raining cats and dogs', ['a piece of cake', 'on its last legs', 'up in the air'], 'Raining cats and dogs means raining very hard.'],
        ['Fixing a flat bike tire is ___ once you know how.', 'a piece of cake', ['under the weather', 'in hot water', 'on pins and needles'], 'A piece of cake means very easy.'],
        ['I couldn\'t go to Ben\'s party, so I asked if I could ___.', 'take a rain check', ['hit the roof', 'break a leg', 'spill the beans'], 'Take a rain check means do it another time.'],
        ['Nobody talked at first, so Ms. Cho ___ with a funny game.', 'broke the ice', ['hit the books', 'got cold feet', 'cost an arm and a leg'], 'Broke the ice means made people feel less shy.'],
        ['Those concert tickets ___; we\'ll have to save up.', 'cost an arm and a leg', ['are a piece of cake', 'are on cloud nine', 'see eye to eye'], 'Cost an arm and a leg means cost a lot.'],
        ['Mr. Diaz always knows who is talking. He must ___.', 'have eyes in the back of his head', ['have a green thumb', 'have cold feet', 'be under the weather'], 'Having eyes in the back of your head means noticing everything.'],
        ['Felix can\'t stop wiggling in his seat. He ___ today!', 'has ants in his pants', ['has a heart of gold', 'is on cloud nine', 'is in the same boat'], 'Ants in your pants means you cannot sit still.'],
        ['Priya gives her lunch to anyone who forgot theirs. She has ___.', 'a heart of gold', ['ants in her pants', 'cold feet', 'a frog in her throat'], 'A heart of gold means very kind and generous.'],
        ['Owen\'s voice cracked during his speech because he had ___.', 'a frog in his throat', ['a heart of gold', 'a green thumb', 'eyes in the back of his head'], 'A frog in your throat means a hoarse, scratchy voice.'],
        ['Don\'t ___ — we can bake another batch of cookies.', 'cry over spilled milk', ['break a leg', 'hit the books', 'get cold feet'], 'Don\'t cry over spilled milk means don\'t be upset about what can\'t be changed.'],
        ['Liam and I both forgot our gym shoes, so we\'re ___.', 'in the same boat', ['on cloud nine', 'over the moon', 'neck and neck'], 'In the same boat means in the same situation.'],
    ];

    // ── Bank 7: what is compared? [sentence, topic, vehicle, wrong×2, how alike] ──
    const CMP = [
        ['The moon was a silver coin in the night sky.', 'the moon', 'a silver coin', ['the night sky', 'a star'], 'Both are round, flat-looking and shiny.'],
        ['Grandpa\'s beard is a fluffy white cloud.', 'Grandpa\'s beard', 'a cloud', ['Grandpa', 'a pillow'], 'Both are white and fluffy.'],
        ['The highway was a river of red taillights.', 'the highway', 'a river', ['a car', 'a parking lot'], 'Both are long and full of things flowing along.'],
        ['Her laugh was like wind chimes on the porch.', 'her laugh', 'wind chimes', ['the porch', 'the wind'], 'Both make light, ringing, happy sounds.'],
        ['The old dog was as slow as a turtle on our walk.', 'the old dog', 'a turtle', ['our walk', 'a rabbit'], 'Both move very slowly.'],
        ['The snowy field was a white blanket.', 'the snowy field', 'a blanket', ['a pillow', 'the sky'], 'Both cover things smoothly and completely.'],
        ['The jellyfish drifted like a floating plastic bag.', 'the jellyfish', 'a plastic bag', ['the ocean', 'a fish'], 'Both are thin, see-through and drift in water or wind.'],
        ['My brother\'s room is a jungle of dirty clothes.', 'my brother\'s room', 'a jungle', ['my brother', 'the clothes'], 'Both are wild, crowded and hard to walk through.'],
        ['The sunset was a painting of orange and pink.', 'the sunset', 'a painting', ['the color orange', 'a painter'], 'Both are full of beautiful colors.'],
        ['The baby\'s hands were as tiny as rose petals.', 'the baby\'s hands', 'rose petals', ['the baby', 'a garden'], 'Both are small, soft and delicate.'],
        ['The basketball player was a giraffe under the hoop.', 'the basketball player', 'a giraffe', ['the hoop', 'the ball'], 'Both are very tall.'],
        ['The ice on the pond was as clear as a window.', 'the ice', 'a window', ['the pond', 'a mirror'], 'Both are smooth and you can see through them.'],
        ['The hot sidewalk was a frying pan.', 'the sidewalk', 'a frying pan', ['the sun', 'an egg'], 'Both are flat and very hot.'],
        ['The ballerina spun like a top.', 'the ballerina', 'a top', ['the stage', 'a dancer'], 'Both turn around and around quickly.'],
        ['Mom\'s voice was music in the quiet house.', 'Mom\'s voice', 'music', ['the house', 'a radio'], 'Both are pleasant to hear.'],
        ['The fireflies were tiny flashlights in the yard.', 'the fireflies', 'flashlights', ['the yard', 'the stars'], 'Both give off small beams of light in the dark.'],
        ['The runner\'s legs moved like pistons.', 'the runner\'s legs', 'pistons', ['the track', 'a car'], 'Both pump up and down fast and steadily.'],
        ['The library was a quiet cave.', 'the library', 'a cave', ['the books', 'a bear'], 'Both are calm, quiet places to be.'],
        ['His temper was a volcano ready to erupt.', 'his temper', 'a volcano', ['his face', 'a mountain'], 'Both can explode suddenly.'],
        ['The sand was as hot as a stove.', 'the sand', 'a stove', ['the beach', 'the sun'], 'Both are very hot to touch.'],
        ['The clouds were sheep grazing across the sky.', 'the clouds', 'sheep', ['the sky', 'grass'], 'Both are white, puffy and move slowly.'],
        ['Raindrops tapped on the roof like a thousand fingers.', 'the raindrops', 'fingers', ['the roof', 'a window'], 'Both tap over and over.'],
        ['The kitten\'s purr was a tiny engine.', 'the kitten\'s purr', 'an engine', ['the kitten\'s fur', 'a car'], 'Both make a steady, rumbling hum.'],
        ['The traffic jam was a parking lot on the highway.', 'the traffic jam', 'a parking lot', ['the highway', 'a car'], 'In both, the cars are not moving.'],
        ['The geese flew in a V like an arrow.', 'the geese', 'an arrow', ['the sky', 'the letter V'], 'Both have a pointed shape and move straight ahead.'],
        ['After the storm, the puddle was a mirror.', 'the puddle', 'a mirror', ['the storm', 'the sky'], 'Both are smooth and show reflections.'],
        ['The old tree\'s branches were bony fingers against the sky.', 'the tree\'s branches', 'bony fingers', ['the sky', 'the tree\'s roots'], 'Both are long, thin and knobby.'],
        ['The dog\'s bark was as sharp as a firecracker.', 'the dog\'s bark', 'a firecracker', ['the dog', 'a cat'], 'Both make a sudden, loud pop.'],
        ['The freshly mowed lawn was a green carpet.', 'the lawn', 'a carpet', ['the mower', 'a garden'], 'Both are smooth, soft and spread flat across the ground.'],
        ['My little sister\'s giggle was like a tinkling bell.', 'my little sister\'s giggle', 'a bell', ['my little sister', 'a whistle'], 'Both make a light, high, ringing sound.'],
        ['The tall sunflowers were soldiers standing in a row.', 'the sunflowers', 'soldiers', ['a row', 'the garden'], 'Both stand tall and straight in lines.'],
        ['The wet dog smelled like an old gym sock.', 'the wet dog', 'an old gym sock', ['a bathtub', 'a cat'], 'Both have a strong, stinky smell.'],
        ['My sleeping bag was a warm cocoon.', 'my sleeping bag', 'a cocoon', ['a tent', 'a pillow'], 'Both wrap snugly all the way around something.'],
        ['Her red hair was as shiny as a new penny.', 'her red hair', 'a new penny', ['her hairbrush', 'a coin purse'], 'Both are bright, coppery and shiny.'],
        ['The new stadium was a giant spaceship parked by the river.', 'the stadium', 'a spaceship', ['the river', 'a parking lot'], 'Both are huge, rounded and shiny.'],
        ['The waves were white horses racing to the beach.', 'the waves', 'horses', ['the beach', 'the wind'], 'Both are fast and powerful, with white "manes" of foam.'],
        ['His backpack was as heavy as a bag of rocks.', 'his backpack', 'a bag of rocks', ['his books', 'a suitcase'], 'Both are very heavy to carry.'],
        ['The kite was a bird dancing in the wind.', 'the kite', 'a bird', ['the wind', 'a string'], 'Both swoop and float high in the air.'],
        ['The curled-up hedgehog was a little pincushion.', 'the hedgehog', 'a pincushion', ['a garden', 'a mouse'], 'Both are small, round and covered with sharp points.'],
        ['Dad\'s snoring was a freight train rumbling through the house.', 'Dad\'s snoring', 'a freight train', ['Dad', 'the house'], 'Both make a loud, steady, rumbling roar.'],
    ];

    // ── Bank 8: imagery — which sense? [sentence, sense, clue] ──
    const SENSES = ['Sight', 'Hearing', 'Touch', 'Taste', 'Smell'];
    const SENSE = [
        ['The pine needles prickled my bare feet.', 'Touch', 'prickled my bare feet'],
        ['The cinnamon rolls filled the house with a warm, spicy scent.', 'Smell', 'warm, spicy scent'],
        ['The lemonade was so sour it made my lips pucker.', 'Taste', 'so sour'],
        ['Crickets chirped and an owl hooted in the dark.', 'Hearing', 'chirped, hooted'],
        ['Orange and purple streaks glowed across the evening sky.', 'Sight', 'orange and purple streaks glowed'],
        ['The kitten\'s fur was silky against my cheek.', 'Touch', 'silky against my cheek'],
        ['The popcorn tasted salty and buttery.', 'Taste', 'tasted salty and buttery'],
        ['Thunder boomed and rattled the windows.', 'Hearing', 'boomed, rattled'],
        ['The air near the lake smelled like wet leaves and mud.', 'Smell', 'smelled like wet leaves'],
        ['Sunlight sparkled on the bright blue waves.', 'Sight', 'sparkled, bright blue'],
        ['The ice-cold water stung my fingers.', 'Touch', 'ice-cold, stung my fingers'],
        ['The garbage truck rumbled and squealed down the street.', 'Hearing', 'rumbled, squealed'],
        ['The fresh-cut grass smelled sweet and green.', 'Smell', 'smelled sweet and green'],
        ['The salsa was spicy and a little sweet.', 'Taste', 'spicy and a little sweet'],
        ['A red cardinal perched on the snowy white branch.', 'Sight', 'red cardinal, snowy white branch'],
        ['The sticky tape clung to my fingertips.', 'Touch', 'sticky, clung to my fingertips'],
        ['The library was silent except for the soft flip of pages.', 'Hearing', 'silent, soft flip of pages'],
        ['Smoke from the campfire drifted into our tent, sharp and woody.', 'Smell', 'sharp and woody (smoke)'],
        ['The ripe peach was juicy and sweet.', 'Taste', 'juicy and sweet'],
        ['Tall gray skyscrapers blocked the view of the sun.', 'Sight', 'tall gray skyscrapers'],
        ['The rough bark scratched my palms as I climbed.', 'Touch', 'rough, scratched my palms'],
        ['The whistle shrieked and the crowd roared.', 'Hearing', 'shrieked, roared'],
        ['The bacon sizzled and popped in the pan.', 'Hearing', 'sizzled and popped'],
        ['Burnt toast filled the kitchen with a sharp, smoky odor.', 'Smell', 'sharp, smoky odor'],
        ['The hot cocoa tasted rich and chocolaty.', 'Taste', 'tasted rich and chocolaty'],
        ['The wet sand squished cold between my toes.', 'Touch', 'squished cold between my toes'],
        ['Bright yellow tulips lined the gray stone path.', 'Sight', 'bright yellow tulips, gray stone path'],
        ['The cough syrup tasted bitter and minty.', 'Taste', 'tasted bitter and minty'],
        ['Church bells rang out across the quiet valley.', 'Hearing', 'bells rang out'],
        ['The sweet smell of roses drifted over the fence.', 'Smell', 'sweet smell of roses'],
        ['The fuzzy blanket felt warm and soft on my legs.', 'Touch', 'fuzzy, felt warm and soft'],
    ];

    // ── Bank 9: find it in a paragraph {p, t, a, w[3]} — exactly one figurative phrase ──
    const FIND = [
        { p: 'Our class planted a garden behind the school. We dug rows in the soil and dropped in bean seeds. Every morning we checked for sprouts. By June, the bean vines were green ropes climbing the fence. We picked enough beans to share with the cafeteria.', t: 'Metaphor', a: 'the bean vines were green ropes', w: ['dug rows in the soil', 'checked for sprouts', 'share with the cafeteria'] },
        { p: 'Malik had never seen the ocean before. When the car reached the top of the hill, he pressed his face to the window. Blue water filled the whole view. Gulls circled over the pier. He was so excited that he talked for a thousand years without stopping.', t: 'Hyperbole', a: 'talked for a thousand years', w: ['pressed his face to the window', 'gulls circled over the pier', 'reached the top of the hill'] },
        { p: 'The storm started after dinner. Rain poured down, and lightning flashed. The wind pounded on the door, demanding to be let in. We lit candles and played cards until the power came back on at nine o\'clock.', t: 'Personification', a: 'the wind pounded on the door, demanding to be let in', w: ['lightning flashed', 'we lit candles', 'the power came back on'] },
        { p: 'Hana practiced her cartwheels every day after school. At first she wobbled and fell. She kept trying, and her arms got stronger. By the end of the month, she moved across the grass like a spinning wheel. Her coach said she was ready for the show.', t: 'Simile', a: 'like a spinning wheel', w: ['practiced her cartwheels', 'her arms got stronger', 'ready for the show'] },
        { p: 'On Saturday, Dad and I cleaned out the garage. We found old paint cans, a broken sled, and three bikes. We swept the floor and hung the tools on hooks. When we finished, the garage was so clean you could eat off the floor for a year.', t: 'Hyperbole', a: 'you could eat off the floor for a year', w: ['found old paint cans', 'hung the tools on hooks', 'swept the floor'] },
        { p: 'Every fall, the maple tree in our yard changes. Its leaves turn bright red and orange. Then they drop, one by one, and cover the grass. Our tree is a fire that burns without smoke. By November, its branches are bare.', t: 'Metaphor', a: 'our tree is a fire that burns without smoke', w: ['its leaves turn bright red and orange', 'they drop, one by one', 'its branches are bare'] },
        { p: 'Nora\'s team was losing by one goal. With ten seconds left, she got the ball. She dribbled past two players and kicked. The ball went into the net. Nora was on cloud nine as her teammates lifted her into the air.', t: 'Idiom', a: 'on cloud nine', w: ['dribbled past two players', 'the ball went into the net', 'losing by one goal'] },
        { p: 'Grandma\'s kitchen is my favorite place on Sunday mornings. She mixes flour and eggs in a big bowl. I stir the batter while she heats the pan. The pancakes sizzle and turn golden. The old kettle sings a happy song when the water is ready.', t: 'Personification', a: 'the old kettle sings a happy song', w: ['she mixes flour and eggs', 'the pancakes sizzle and turn golden', 'I stir the batter'] },
        { p: 'Our hike to the waterfall was two miles long. The trail was steep and rocky. When we finally arrived, cool mist sprayed our faces. The falling water was as white as milk. We ate our sandwiches on a flat rock before heading back.', t: 'Simile', a: 'as white as milk', w: ['the trail was steep and rocky', 'cool mist sprayed our faces', 'we ate our sandwiches'] },
        { p: 'Ms. Ortiz asked who wanted to read the poem aloud. Nobody raised a hand. Then Devon stood up and read it with a funny voice. Everyone laughed, and soon lots of hands were up. Devon had broken the ice.', t: 'Idiom', a: 'Devon had broken the ice', w: ['nobody raised a hand', 'read it with a funny voice', 'lots of hands were up'] },
        { p: 'The city bus was full that morning. People stood in the aisle holding the rails. A baby giggled in the back. At every stop, more people squeezed in. We were packed like crayons in a brand-new box.', t: 'Simile', a: 'packed like crayons in a brand-new box', w: ['people stood in the aisle', 'a baby giggled in the back', 'more people squeezed in'] },
        { p: 'Ella\'s puppy, Biscuit, is three months old. He chews shoes, chases his tail, and barks at the vacuum. When he finally falls asleep, our house becomes a quiet museum. Then he wakes up, and the fun starts again.', t: 'Metaphor', a: 'our house becomes a quiet museum', w: ['he chews shoes', 'barks at the vacuum', 'he wakes up'] },
        { p: 'The science fair was in the gym. Students set up posters about plants, rockets, and magnets. Judges walked from table to table asking questions. Wes was so nervous that his heart was louder than the school band. He took a deep breath and explained his volcano.', t: 'Hyperbole', a: 'his heart was louder than the school band', w: ['set up posters about plants', 'judges walked from table to table', 'took a deep breath'] },
        { p: 'It snowed all night. In the morning, snow covered the cars along the street. Kids built snow forts in the park. The sun came out at noon, and the icicles on the roof wept slowly onto the porch.', t: 'Personification', a: 'the icicles on the roof wept', w: ['snow covered the cars', 'kids built snow forts', 'the sun came out at noon'] },
        { p: 'Mateo saved his allowance for six months. He wanted a telescope to look at the planets. When he finally bought it, he set it up on the porch. Saturn\'s rings appeared in the lens. Mateo grinned from ear to ear.', t: 'Idiom', a: 'grinned from ear to ear', w: ['saved his allowance for six months', 'set it up on the porch', 'Saturn\'s rings appeared'] },
        { p: 'The marching band practiced on the football field. The drums kept the beat while the trumpets played the tune. When the music got loud, the field shook like a bowl of gelatin. The band director smiled and clapped.', t: 'Simile', a: 'the field shook like a bowl of gelatin', w: ['the drums kept the beat', 'the trumpets played the tune', 'the band director smiled'] },
        { p: 'Our neighbor, Mr. Okafor, grows tomatoes, peppers, and squash. He gives vegetables to everyone on the street. When my mom was sick, he brought soup every day. Mr. Okafor has a heart of gold.', t: 'Idiom', a: 'has a heart of gold', w: ['grows tomatoes, peppers, and squash', 'gives vegetables to everyone', 'brought soup every day'] },
        { p: 'The desert at noon was quiet and still. A lizard rested under a rock. No clouds moved in the sky. The sun was a giant spotlight shining on the sand. Only at sunset did the animals come out to look for food.', t: 'Metaphor', a: 'the sun was a giant spotlight', w: ['a lizard rested under a rock', 'no clouds moved in the sky', 'the animals come out to look for food'] },
        { p: 'Lucy\'s family drove to the lake for a picnic. They packed sandwiches, fruit, and lemonade. Lucy ate so many grapes that she thought she might turn purple. Afterward, they swam until the sun went down.', t: 'Hyperbole', a: 'she might turn purple', w: ['packed sandwiches, fruit, and lemonade', 'drove to the lake', 'swam until the sun went down'] },
        { p: 'The school library got new beanbag chairs. Students sit in them to read during free time. The chairs hug you when you sink into them. Mrs. Kim says the library has never been so popular.', t: 'Personification', a: 'the chairs hug you', w: ['got new beanbag chairs', 'read during free time', 'never been so popular'] },
        { p: 'Jayden\'s little sister follows him everywhere. When he goes to the kitchen, she goes too. When he rides his bike, she rides her tricycle behind him. She is his shadow all day long.', t: 'Metaphor', a: 'she is his shadow', w: ['follows him everywhere', 'rides her tricycle behind him', 'goes to the kitchen'] },
        { p: 'The new roller coaster opened on Friday. The line was long, so we waited for an hour. When it was our turn, the cars climbed the first hill slowly. Then we dropped as fast as a falling star.', t: 'Simile', a: 'as fast as a falling star', w: ['we waited for an hour', 'the cars climbed the first hill', 'opened on Friday'] },
        { p: 'Aunt Mei taught me to make dumplings. We folded the dough around the filling and pinched the edges. Mine looked lumpy at first. Aunt Mei said that with practice, I would get the hang of it. By the twentieth one, she was right.', t: 'Idiom', a: 'get the hang of it', w: ['folded the dough around the filling', 'pinched the edges', 'mine looked lumpy at first'] },
        { p: 'Our old washing machine is very loud. When it spins, it shakes and rattles. Yesterday it walked halfway across the floor. Dad says we need a new one soon.', t: 'Personification', a: 'it walked halfway across the floor', w: ['it shakes and rattles', 'our old washing machine is very loud', 'we need a new one'] },
        { p: 'Every Saturday, Rosa helps at the animal shelter. She fills the water bowls and walks the dogs. One small brown dog is shy and hides in the corner. When Rosa sits down, he crawls into her lap and curls up as tight as a ball of yarn. Rosa hopes a family adopts him soon.', t: 'Simile', a: 'curls up as tight as a ball of yarn', w: ['fills the water bowls', 'hides in the corner', 'a family adopts him soon'] },
        { p: 'Every summer, our street has a big yard sale. Neighbors set out old toys, books, lamps, and dishes on tables. My brother and I each bring five dollars to spend. For us, the yard sale is a treasure hunt. This year I found a comic book from 1985 for a quarter.', t: 'Metaphor', a: 'the yard sale is a treasure hunt', w: ['set out old toys, books, lamps, and dishes', 'each bring five dollars to spend', 'found a comic book from 1985'] },
        { p: 'We visited the lighthouse on a foggy morning. A guide led us up 120 steps to the top. Through the window, we could see boats in the harbor. Far out on the water, a foghorn moaned its lonely warning. Then the guide showed us the huge glass lens.', t: 'Personification', a: 'a foghorn moaned its lonely warning', w: ['a guide led us up 120 steps', 'we could see boats in the harbor', 'showed us the huge glass lens'] },
        { p: 'Kayla\'s family adopted a kitten named Pickles. Pickles likes to climb the curtains and chase string. Kayla took so many photos of him that her phone almost exploded. Her grandparents asked for copies of the best ones.', t: 'Hyperbole', a: 'her phone almost exploded', w: ['likes to climb the curtains', 'chase string', 'asked for copies of the best ones'] },
        { p: 'Theo wanted to build a birdhouse by himself. He measured the boards, but he cut one too short. Then he bent three nails. Finally, his mom said, "Let\'s put our heads together." With her help, Theo finished the birdhouse that afternoon.', t: 'Idiom', a: 'put our heads together', w: ['measured the boards', 'bent three nails', 'finished the birdhouse that afternoon'] },
        { p: 'At the aquarium, we watched the sea otters. They floated on their backs and cracked open clams on their bellies. One otter spun through the water like a furry corkscrew. A sign said that sea otters have the thickest fur of any animal.', t: 'Simile', a: 'spun through the water like a furry corkscrew', w: ['floated on their backs', 'cracked open clams on their bellies', 'sea otters have the thickest fur of any animal'] },
        { p: 'Mr. Benson has driven our school bus for twenty years. He knows every student\'s name and birthday. He plays music on Fridays and waits for kids who are late. Mr. Benson is the sunshine of our morning. Next week, the school will give him an award.', t: 'Metaphor', a: 'Mr. Benson is the sunshine of our morning', w: ['knows every student\'s name and birthday', 'waits for kids who are late', 'the school will give him an award'] },
        { p: 'The bakery on Elm Street opens at six. The bakers start work at three in the morning. They mix dough, shape loaves, and fill the ovens. By sunrise, the smell of fresh bread invites everyone inside.', t: 'Personification', a: 'the smell of fresh bread invites everyone inside', w: ['opens at six', 'start work at three in the morning', 'mix dough, shape loaves, and fill the ovens'] },
        { p: 'Owen\'s soccer team practiced in the rain for two hours. They ran drills, passed the ball, and practiced corner kicks. When Owen got home, his cleats held enough mud to fill a swimming pool. His dad made him leave them on the porch.', t: 'Hyperbole', a: 'enough mud to fill a swimming pool', w: ['practiced in the rain for two hours', 'passed the ball', 'leave them on the porch'] },
        { p: 'Priya and Sam both wanted to be line leader on Monday. They argued about it all through recess. Then Ms. Lane said they could flip a coin. Sam won the toss, and Priya agreed to lead on Tuesday. The two friends decided to bury the hatchet and play tag together.', t: 'Idiom', a: 'bury the hatchet', w: ['argued about it all through recess', 'flip a coin', 'play tag together'] },
        { p: 'After the snowstorm, Dad and I shoveled the driveway. The snow was deep and heavy. Our neighbor\'s dog jumped into a drift and disappeared. When he popped back out, his face was as white as a powdered doughnut. We laughed so hard that we had to stop shoveling.', t: 'Simile', a: 'as white as a powdered doughnut', w: ['shoveled the driveway', 'jumped into a drift', 'we had to stop shoveling'] },
        { p: 'Ms. Hale\'s classroom has a reading corner with pillows and a rug. Its shelves are full of books about animals, space, and sports. During free time, kids hurry to get a seat there. That corner is a magic doorway to other worlds. Ms. Hale adds new books every month.', t: 'Metaphor', a: 'that corner is a magic doorway to other worlds', w: ['shelves are full of books about animals, space, and sports', 'kids hurry to get a seat there', 'adds new books every month'] },
        { p: 'Jin left his bike outside during a summer storm. The next morning, the chain was rusty and the seat was soaked. When he tried to ride it, the bike squealed in protest with every turn of the pedals. Jin spent the afternoon cleaning and oiling it.', t: 'Personification', a: 'the bike squealed in protest', w: ['the chain was rusty', 'the seat was soaked', 'spent the afternoon cleaning and oiling it'] },
        { p: 'Lucia saw a poster for the school talent show. She loves to sing, but she had never sung on a stage alone. She thought about it for a whole week. At last, she took the plunge and wrote her name on the sign-up sheet. Her best friend offered to play the piano for her.', t: 'Idiom', a: 'she took the plunge', w: ['saw a poster for the school talent show', 'thought about it for a whole week', 'offered to play the piano for her'] },
    ];

    // ── Bank 10: write your own [topic, simile, metaphor, personification, hyperbole] ──
    const WRITE = [
        ['a thunderstorm', 'The thunder crashed like a giant dropping pots and pans.', 'The thunderstorm was an angry drummer pounding on the sky.', 'The thunder grumbled and the lightning stabbed at the hills.', 'The thunder was so loud it shook the stars out of the sky.'],
        ['a cat', 'My cat stretched like a rubber band on the warm windowsill.', 'My cat is a furry alarm clock that wakes me every morning.', 'My cat glared at the empty food bowl and demanded breakfast.', 'My cat sleeps about twenty-five hours a day.'],
        ['the first day of school', 'My stomach felt like a washing machine on spin.', 'The hallway was a river of backpacks.', 'The school doors opened their arms to greet us.', 'I had about a million butterflies in my stomach.'],
        ['a hot summer day', 'The sidewalk was as hot as a griddle.', 'The playground slide was a toaster.', 'The sun glared down at us without blinking.', 'It was so hot that the birds were sweating.'],
        ['the ocean', 'The waves rolled in like galloping horses.', 'The ocean was a huge blue blanket that never stopped moving.', 'The waves tickled my toes and ran away giggling.', 'The ocean was so big it could swallow every city on Earth.'],
        ['a busy kitchen', 'Mom moved around the kitchen like a busy bee.', 'The kitchen was a factory of pots and pans.', 'The frying pan hissed and spat at the bacon.', 'We had enough food to feed the whole country.'],
        ['a snowy morning', 'The snow was as soft as a pile of feathers.', 'The yard was a giant white blanket.', 'The snowflakes danced their way down to the ground.', 'The snow was so deep we needed a ladder to get out the door.'],
        ['a fast runner', 'Aiden ran like a cheetah chasing its dinner.', 'Aiden was a rocket on the track.', 'The finish line waited eagerly for Aiden.', 'Aiden ran so fast that he got home before he left.'],
        ['an old house', 'The old house was as quiet as a library at night.', 'The old house was a treasure chest of forgotten things.', 'The old stairs groaned every time we stepped on them.', 'The old house had about a thousand cobwebs in every corner.'],
        ['a garden in spring', 'The tulips stood in rows like soldiers in red coats.', 'The garden was a rainbow spread across the yard.', 'The daffodils nodded hello in the breeze.', 'Our garden grew so many tomatoes that we could feed the whole state.'],
    ];
    const WTYPES = ['simile', 'metaphor', 'personification', 'hyperbole'];
    const WCHECK = {
        simile: ['It compares two different things.', 'It uses the word like or as.', 'The comparison helps the reader picture the topic.'],
        metaphor: ['It says one thing IS another thing.', 'It does not use like or as.', 'The two things really share a quality (size, color, sound, feeling…).'],
        personification: ['Something that is not a person does a human action or has a human feeling.', 'The action fits what the thing really does (wind blowing → whispering).', 'It is a complete sentence about the topic.'],
        hyperbole: ['It exaggerates so much that it cannot be true.', 'The exaggeration makes a real point (very hot, very big…).', 'It is a complete sentence about the topic.'],
    };

    // ── Bank 11: mood of a short poem {poem, a, w[3], clue} ──
    const MOOD = [
        { poem: 'The pond is still, the reeds are tall,<br>A dragonfly floats over all.<br>The willow dips her hair to drink,<br>And I lie here and slowly think.', a: 'peaceful', w: ['excited', 'angry', 'frightened'], clue: '<i>still</i>, <i>floats</i>, <i>slowly think</i> — calm, quiet words' },
        { poem: 'Hooray, hooray, the bell has rung!<br>The summer days have just begun!<br>We kick our shoes off, race the street,<br>With popsicles and sandy feet!', a: 'joyful', w: ['lonely', 'gloomy', 'calm'], clue: '<i>Hooray</i>, exclamation marks, <i>race the street</i>' },
        { poem: 'The rain drips down the window glass,<br>The gray clouds hang and will not pass.<br>My best friend moved away today,<br>And no one\'s left with me to play.', a: 'sad', w: ['silly', 'excited', 'proud'], clue: '<i>gray clouds</i>, <i>moved away</i>, <i>no one\'s left</i>' },
        { poem: 'A pig in a wig did a jig on a twig,<br>He sang to a fig that was terribly big.<br>The fig rolled away with a squeak and a squig,<br>So the pig in the wig ate a sprig and a sprig.', a: 'silly', w: ['serious', 'sad', 'peaceful'], clue: 'nonsense rhymes: a pig in a wig doing a jig' },
        { poem: 'The crowd is roaring, the clock ticks down,<br>Three seconds left to win the crown.<br>She leaps, she shoots, the ball flies high—<br>And every fan jumps to the sky!', a: 'exciting', w: ['sleepy', 'gloomy', 'bored'], clue: '<i>roaring</i>, <i>ticks down</i>, <i>leaps, shoots</i>, <i>every fan jumps</i>' },
        { poem: 'The empty swing moves in the breeze,<br>No laughter rises through the trees.<br>The sandbox waits, the slide is cold,<br>The park feels very still and old.', a: 'lonely', w: ['cheerful', 'exciting', 'angry'], clue: '<i>empty swing</i>, <i>no laughter</i>, <i>the sandbox waits</i>' },
        { poem: 'I built a tower ten blocks high,<br>It almost reached up to the sky!<br>I did it all without a hand—<br>The tallest tower in the land!', a: 'proud', w: ['ashamed', 'sleepy', 'frightened'], clue: '<i>I did it all</i>, <i>the tallest tower in the land</i>' },
        { poem: 'The snow falls soft on roof and hill,<br>The world is hushed, the wind is still.<br>The fire glows, the cocoa\'s hot,<br>I\'m cozy in my favorite spot.', a: 'cozy and calm', w: ['wild and noisy', 'angry and upset', 'nervous and jumpy'], clue: '<i>soft</i>, <i>hushed</i>, <i>still</i>, <i>cozy</i>' },
        { poem: 'Creak goes the stair, and tap goes the door,<br>A shadow slides across the floor.<br>Who\'s there? I whisper, hold my breath—<br>It\'s just my cat named Elizabeth!', a: 'spooky, then funny', w: ['peaceful the whole time', 'sad the whole time', 'angry, then calm'], clue: '<i>creak</i>, <i>shadow</i>, <i>hold my breath</i> … then the surprise: it\'s the cat' },
        { poem: 'My brother took my bike again,<br>And left it out there in the rain.<br>The seat is soaked, the chain is brown—<br>I stomp my feet and wear a frown.', a: 'annoyed', w: ['joyful', 'peaceful', 'sleepy'], clue: '<i>took my bike again</i>, <i>stomp my feet</i>, <i>frown</i>' },
        { poem: 'Tomorrow we fly to see Grandma\'s farm,<br>I\'ll ride the tractor, feed the calves in the barn.<br>I\'ve packed my boots, I can hardly sleep—<br>I\'m counting hours instead of sheep!', a: 'eager', w: ['bored', 'gloomy', 'calm'], clue: '<i>can hardly sleep</i>, <i>counting hours</i>' },
        { poem: 'The sun slides down behind the hill,<br>The birds are quiet, the air is still.<br>The sky turns pink, then purple-blue,<br>Goodnight, old day, and thank you too.', a: 'peaceful', w: ['frightened', 'angry', 'excited'], clue: '<i>slides down</i>, <i>quiet</i>, <i>still</i>, <i>Goodnight</i>' },
        { poem: 'The thunder cracks, the shutters bang,<br>The old gate swings with a rusty clang.<br>The lights go out — we huddle near,<br>And wait for morning to be here.', a: 'tense', w: ['silly', 'peaceful', 'proud'], clue: '<i>cracks</i>, <i>bang</i>, <i>lights go out</i>, <i>huddle</i>' },
        { poem: 'I lost the race by just one stride,<br>I tried so hard, I really tried.<br>But Coach said, "Hey, you beat your best!"<br>And that felt better than the rest.', a: 'disappointed, then proud', w: ['angry the whole time', 'silly, then scared', 'bored, then sleepy'], clue: '<i>lost the race</i> … then <i>you beat your best</i>, <i>felt better</i>' },
        { poem: 'I built my castle out of sand,<br>The finest tower in the land.<br>Then Max ran by and knocked it flat—<br>I glared and yelled, "Hey! Why\'d you do that?"', a: 'angry', w: ['peaceful', 'joyful', 'sleepy'], clue: '<i>knocked it flat</i>, <i>glared</i>, <i>yelled</i>' },
        { poem: 'My eyes are heavy, the lamp is low,<br>The pages blur, the clock ticks slow.<br>My pillow\'s soft, my blanket\'s deep—<br>I\'m drifting, drifting off to sleep.', a: 'sleepy', w: ['excited', 'angry', 'frightened'], clue: '<i>eyes are heavy</i>, <i>pages blur</i>, <i>drifting off to sleep</i>' },
        { poem: 'My name is next. My hands are wet.<br>I\'m sure I\'ll mess up every line.<br>My knees are shaking, my mouth is dry—<br>Please, someone, tell me I\'ll be fine!', a: 'nervous', w: ['bored', 'cheerful', 'sleepy'], clue: '<i>hands are wet</i>, <i>knees are shaking</i>, <i>mouth is dry</i>, <i>mess up</i>' },
        { poem: 'A tiny door beneath the stair—<br>I never noticed it was there.<br>A golden key, a glow of light…<br>What could be hiding there tonight?', a: 'curious and mysterious', w: ['angry and loud', 'sad and gloomy', 'bored and sleepy'], clue: '<i>tiny door</i>, <i>never noticed</i>, <i>golden key</i>, and the question at the end' },
        { poem: 'My dog put on Dad\'s pajamas,<br>My cat put on Mom\'s hat,<br>My goldfish wore my sneakers—<br>Now who would think of that?', a: 'silly', w: ['tense', 'lonely', 'serious'], clue: 'pets dressing up in clothes, a goldfish in sneakers' },
        { poem: 'Thank you, sun, for warming the ground,<br>Thank you, rain, for your pattering sound,<br>Thank you, friends, for the games we play—<br>I\'m grateful for this happy day.', a: 'thankful', w: ['angry', 'frightened', 'jealous'], clue: '<i>Thank you</i> again and again, <i>grateful</i>, <i>happy day</i>' },
        { poem: 'A rainy Sunday, nothing to do,<br>I\'ve read my books and played games too.<br>I stare outside at the dripping tree,<br>And the hours crawl by, slow as can be.', a: 'bored', w: ['thrilled', 'frightened', 'proud'], clue: '<i>nothing to do</i>, <i>stare outside</i>, <i>the hours crawl by</i>' },
        { poem: 'The drums go BOOM, the lights flash bright,<br>The acrobats fly through the night!<br>I clap my hands, I stomp my feet—<br>I\'m bouncing right out of my seat!', a: 'thrilled', w: ['gloomy', 'sleepy', 'lonely'], clue: '<i>BOOM</i>, <i>flash bright</i>, <i>clap</i>, <i>stomp</i>, <i>bouncing right out of my seat</i>' },
        { poem: 'At summer camp, the stars are bright,<br>But no one tucks me in tonight.<br>I miss my dog, I miss my bed,<br>I hug my pillow tight instead.', a: 'homesick', w: ['excited', 'angry', 'silly'], clue: '<i>no one tucks me in</i>, <i>I miss my dog, I miss my bed</i>' },
        { poem: 'The forest path is dark and deep,<br>The branches creak, the shadows creep.<br>A twig snaps loud behind my back—<br>I run and never once look back!', a: 'scary', w: ['cozy', 'silly', 'bored'], clue: '<i>dark and deep</i>, <i>shadows creep</i>, <i>twig snaps</i>, <i>I run</i>' },
        { poem: 'The seed I planted, brown and small,<br>Has hardly grown at all, at all.<br>But every day I water it<br>And dream of flowers, bit by bit.', a: 'hopeful', w: ['angry', 'frightened', 'silly'], clue: '<i>every day I water it</i>, <i>dream of flowers</i>' },
        { poem: 'My sister got a brand-new bike,<br>The kind that I would really like.<br>I said, "That\'s nice," but deep inside<br>I wished that it were mine to ride.', a: 'jealous', w: ['peaceful', 'frightened', 'silly'], clue: '<i>the kind that I would really like</i>, <i>deep inside I wished that it were mine</i>' },
    ];

    // ── Passages A: stories and poems (fiction) ──
    const typeHint = 'Look for like/as, an "is/was" comparison, a non-human acting human, an exaggeration, or a common saying.';
    const FIC = [
        {
            title: 'Storm at Pine Lake',
            text: `<p><span class="pn">1</span> Mai and her dad had paddled all afternoon across Pine Lake. By five o'clock, the sky in the west had turned into a bruise of purple and gray. "We'd better make camp," Dad said, steering the canoe toward a small beach.</p>
<p><span class="pn">2</span> They had just staked down the tent when the first gust arrived. The pine trees bent and whispered nervously to each other. Then thunder rolled across the water like a bowling ball down a long, empty alley.</p>
<p><span class="pn">3</span> Mai crawled inside the tent. Rain drummed on the nylon roof, and the tent walls shivered with every gust. "Are we going to blow away?" she asked.</p>
<p><span class="pn">4</span> "Not a chance," Dad said. He switched on the lantern and pulled out a deck of cards. "This tent has been through worse storms than this one. Want to play Go Fish?"</p>
<p><span class="pn">5</span> Mai's heart was still a racing horse, but she picked up her cards. By the third game, the thunder had moved off to grumble somewhere over the hills. The rain softened to a gentle tapping, like fingertips on a desk.</p>
<p><span class="pn">6</span> When Mai unzipped the door the next morning, the lake was a sheet of glass. A loon called from somewhere in the mist. "See?" Dad said, handing her a cup of cocoa. "Storms always run out of steam."</p>`,
            qs: [
                { q: `In paragraph 2, thunder is compared to —`, a: 'a bowling ball rolling down an alley', w: ['a gust of wind', 'the pine trees', 'rain on a tent'], hint: 'Find the word <b>like</b> in paragraph 2. What comes right after it?', sol: '"Thunder rolled … <b>like a bowling ball down a long, empty alley</b>." Both make a long, rumbling, rolling sound.' },
                { q: `"The pine trees bent and whispered nervously to each other" (paragraph 2) really tells you that —`, a: 'the trees swayed and rustled in the rising wind', w: ['the trees were talking about the storm', 'the trees stood perfectly still', 'people were hiding behind the trees'], hint: 'Trees cannot talk. What sound do branches make when the wind starts to blow?', sol: 'This is personification. The soft "whisper" is the rustling of needles as the storm wind arrives.' },
                { q: `"Mai's heart was still a racing horse" (paragraph 5) means that —`, a: 'her heart was still beating fast because she was scared', w: ['Mai was riding a horse', 'Mai felt calm and sleepy', 'Mai wanted to win a race'], hint: 'How does a racing horse move? How would your heart feel during a scary storm?', sol: 'This metaphor compares her heartbeat to a galloping horse: fast and pounding, because she was still frightened.' },
                { q: `In paragraph 6, "the lake was a sheet of glass." Why does the author say this?`, a: 'to show the lake was smooth and calm after the storm', w: ['to show the lake had frozen into ice', 'to show the lake was covered with broken glass', 'to show the waves were still huge'], hint: 'Think about what a sheet of glass looks like: bumpy or flat?', sol: 'Glass is flat and smooth. The metaphor shows the storm was over and the water was perfectly still.' },
                { q: `When Dad says, "Storms always run out of steam," he means that storms —`, a: 'lose their strength and end', w: ['are made of steam', 'get stronger at night', 'only happen near lakes'], hint: 'This is an idiom. What happens to a steam engine when the steam is gone?', sol: '"Run out of steam" is an idiom for losing energy. Dad means every storm eventually weakens and stops.' },
                { open: '"The tent walls <b>shivered</b> with every gust" (paragraph 3). Walls cannot shiver like a cold person, so it is personification. It really means the tent walls shook and flapped in the wind.', check: ['Quotes a phrase from paragraph 3 or 5 where a thing does a human action (shivered, grumble).', 'Names it as personification.', 'Explains what was really happening.'], lines: 3, q: `Find one example of <b>personification</b> in paragraph 3 or paragraph 5. Write the words and explain what they really mean.`, hint: 'Look for something that is not a person doing a human action — shivering, grumbling…', sol: 'Two good answers: "the tent walls shivered" (shook in the wind) or "the thunder had moved off to grumble" (rumbled quietly far away).' },
            ],
        },
        {
            title: 'Morning Kitchen',
            text: `<p class="np"><b>1</b>&nbsp; The kitchen wakes before the sun.<br>The coffee maker starts to hum.<br>The toaster clears its throat, and — pop! —<br>Two golden slices leap on top.</p>
<p class="np"><b>2</b>&nbsp; The kettle sings a steamy song,<br>The frying pan hums right along.<br>The eggs are dancing in the heat,<br>The bacon sizzles to the beat.</p>
<p class="np"><b>3</b>&nbsp; The fridge door yawns, the cold air sighs,<br>The milk jug blinks its sleepy eyes.<br>Then down the stairs, still half at rest,<br>Comes Dad — his hair a robin's nest.</p>
<p class="np"><b>4</b>&nbsp; The whole room cheers, "Hooray! He's here!"<br>The kettle whistles loud and clear.<br>Dad rubs his eyes and says, "I swear,<br>This kitchen sounds just like a fair!"</p>`,
            qs: [
                { q: `Which kind of figurative language does this poem use the MOST?`, a: 'personification', w: ['hyperbole', 'idiom', 'simile'], hint: 'What are the toaster, kettle, eggs and fridge doing in every stanza?', sol: 'Almost every line gives a kitchen object a human action (wakes, clears its throat, sings, yawns, cheers) — personification.' },
                { q: `"The toaster clears its throat" (stanza 1) really describes —`, a: 'the small sound a toaster makes just before the toast pops up', w: ['a toaster that is sick', 'Dad clearing his throat', 'toast that is burning'], hint: 'Read the next words: "and — pop! —". What happens next?', sol: 'A toaster has no throat. The "throat-clearing" is the little click or rattle right before the toast pops.' },
                { q: `In stanza 3, Dad's hair is "a robin's nest." This means his hair is —`, a: 'messy and tangled', w: ['full of birds', 'neatly combed', 'short and brown'], hint: 'Dad just got out of bed. What does a bird\'s nest look like?', sol: 'A nest is a tangle of twigs. The metaphor shows Dad has messy bed-head hair.' },
                { q: `"This kitchen sounds just like a fair!" (stanza 4) is an example of —`, a: 'a simile', w: ['a metaphor', 'personification', 'an idiom'], hint: 'Look for the words <b>like</b> or <b>as</b>.', sol: 'It compares the noisy kitchen to a fair using <b>like</b>, so it is a simile.' },
                { q: `Which words best describe the mood of the poem?`, a: 'cheerful and lively', w: ['sad and lonely', 'scary and dark', 'angry and tense'], hint: 'Notice words like sings, dancing, cheers, Hooray.', sol: 'Singing, dancing and cheering make the kitchen feel happy and full of life.' },
                { open: 'The <b>kettle sings</b> — really it whistles when the water boils. The <b>eggs are dancing</b> — really they bubble and wiggle in the hot pan.', check: ['Names two kitchen objects from the poem.', 'Tells the human action each one does in the poem.', 'Explains what each object is really doing.'], lines: 3, q: `Choose TWO kitchen objects from the poem. For each one, write the human action it does and what it is really doing.`, hint: 'Pick from the toaster, kettle, frying pan, eggs, fridge door or milk jug.', sol: 'Any two pairs that match a human action to the real event (for example, the fridge door "yawns" = it swings open) are correct.' },
            ],
        },
        {
            title: `Grandma's Garden`,
            text: `<p><span class="pn">1</span> Every summer, Ruby spent two weeks with her grandmother in the country. Grandma Josie's garden was the first thing Ruby ran to see. It was a patchwork quilt of green beans, yellow squash and purple eggplant, stitched together by narrow dirt paths.</p>
<p><span class="pn">2</span> "Weeding first," Grandma said, handing Ruby a pair of gloves. Ruby groaned. Weeds were the garden's uninvited guests, and there were dozens of them in every row.</p>
<p><span class="pn">3</span> They worked side by side as the morning grew hotter. The sun was a heavy coat on Ruby's shoulders. Sweat dripped into her eyes. "I'll never finish," she said. "This row is a mile long."</p>
<p><span class="pn">4</span> Grandma laughed. "Slow and steady wins the race. One weed at a time, sugar."</p>
<p><span class="pn">5</span> By lunchtime, the row was clean. Ruby sat in the shade with a glass of lemonade and looked at the tidy rows. A bumblebee buzzed from blossom to blossom like a tiny, fuzzy mail carrier delivering pollen.</p>
<p><span class="pn">6</span> That evening, Grandma let Ruby pick the first ripe tomato. It was warm and heavy in her hand. When she bit into it, juice ran down her chin. "That," said Grandma, "is the taste of hard work."</p>`,
            qs: [
                { q: `In paragraph 1, the garden is compared to —`, a: 'a patchwork quilt', w: ['a dirt path', 'a country road', 'a pair of gloves'], hint: 'Find the word <b>was</b> in the sentence about the garden. What is the garden said to be?', sol: 'The garden "was a patchwork quilt": colorful patches of vegetables joined by paths, like squares joined by stitches.' },
                { q: `"Weeds were the garden's uninvited guests" (paragraph 2) means that —`, a: 'weeds grow where nobody wants them', w: ['people came to the garden without asking', 'weeds are welcome in the garden', 'Ruby invited friends to help weed'], hint: 'What is an uninvited guest? Do people want weeds in a garden?', sol: 'An uninvited guest shows up without being asked. Weeds grow in the garden even though nobody planted or wanted them.' },
                { q: `"The sun was a heavy coat on Ruby's shoulders" (paragraph 3) tells you that —`, a: 'the sun felt very hot on her', w: ['Ruby was wearing a coat', 'the day was cold', 'the sun was behind the clouds'], hint: 'How do you feel wearing a heavy coat? Read the next sentence too.', sol: 'This metaphor shows the heat pressing down on her — "Sweat dripped into her eyes" proves it was hot.' },
                { q: `When Ruby says, "This row is a mile long," she is using —`, a: 'hyperbole', w: ['a simile', 'personification', 'an idiom'], hint: 'Could a garden row really be a mile long? Why would she say it?', sol: 'A garden row is not a mile long. Ruby exaggerates to show how tired she feels — hyperbole.' },
                { q: `Why is the bee in paragraph 5 compared to a mail carrier?`, a: 'Both go from place to place delivering something.', w: ['Both wear uniforms.', 'Both are fuzzy and yellow.', 'Both work only at lunchtime.'], hint: 'What does a mail carrier do all day? What is the bee doing with pollen?', sol: 'A mail carrier delivers letters from house to house; the bee carries pollen from flower to flower.' },
                { open: 'Grandma means the tomato tastes extra good because Ruby worked hard to grow it. Ruby weeded a whole row in the hot sun before she got to pick the tomato.', check: ['Explains that the tomato is a reward for hard work.', 'Uses a detail from the story (weeding, the hot sun, the long row).', 'Writes in complete sentences.'], lines: 3, q: `Grandma says the tomato "is the taste of hard work." What does she mean? Use a detail from the story.`, hint: 'What did Ruby do all morning before she picked the tomato?', sol: 'Hard work does not have a real taste. Grandma means the reward feels sweeter because Ruby earned it by weeding in the heat.' },
            ],
        },
        {
            title: 'The Longest Bus Ride',
            text: `<p><span class="pn">1</span> The field trip to the science museum was only forty miles away, but the bus ride took about a thousand years.</p>
<p><span class="pn">2</span> First, our bus driver, Mr. Kowalski, drove slower than a snail with a sprained ankle. Cars passed us. Bicycles passed us. I'm pretty sure a family of ducks passed us.</p>
<p><span class="pn">3</span> Then Tyler opened his lunch. His tuna sandwich smelled so strong that the windows tried to escape. Everybody groaned. Ms. Ramirez made him zip it back into his bag.</p>
<p><span class="pn">4</span> After that, the whole bus sang "The Wheels on the Bus" about four hundred times. By the end, my ears were begging for mercy.</p>
<p><span class="pn">5</span> Halfway there, we got stuck behind a tractor pulling a wagon full of hay. Mr. Kowalski did not try to pass it. He just hummed and tapped the steering wheel. By the time the tractor finally turned off the road, I had grown a long gray beard.</p>
<p><span class="pn">6</span> Finally, the museum appeared like an island in a sea of parking lots. We cheered so loudly that people in China probably heard us.</p>
<p><span class="pn">7</span> The museum was amazing. We touched a real meteorite and watched a robot draw our portraits. But on the ride home, something strange happened. Nobody sang. Nobody complained. Every single kid on the bus fell asleep in about two seconds — including me.</p>`,
            qs: [
                { q: `The author makes this story funny mostly by using —`, a: 'hyperbole', w: ['idioms', 'similes', 'rhyme'], hint: 'Could a bus ride really take a thousand years? Could ducks pass a bus?', sol: 'Almost every paragraph has an impossible exaggeration — a thousand years, four hundred songs, heard in China. That is hyperbole.' },
                { q: `"The bus ride took about a thousand years" means the ride —`, a: 'felt very long and boring', w: ['really lasted a thousand years', 'was quick and fun', 'went to a very old museum'], hint: 'The museum was only forty miles away. Why would the narrator say a thousand years?', sol: 'It is hyperbole. The ride only felt endless to the bored narrator.' },
                { q: `Which sentence from the story is NOT an exaggeration?`, a: 'We touched a real meteorite.', w: ['His tuna sandwich smelled so strong that the windows tried to escape.', 'We cheered so loudly that people in China probably heard us.', 'Mr. Kowalski drove slower than a snail with a sprained ankle.'], hint: 'Which one could really, truly happen?', sol: 'Museums really have meteorites you can touch. The other three could never be true.' },
                { q: `"The windows tried to escape" (paragraph 3) tells the reader that —`, a: 'the sandwich smelled very strong', w: ['the windows fell out of the bus', 'the sandwich smelled delicious', 'the bus was moving very fast'], hint: 'Why would anything want to run away from a tuna sandwich?', sol: 'Windows cannot escape. This exaggeration shows how strong and unpleasant the smell was.' },
                { q: `"The museum appeared like an island in a sea of parking lots" is —`, a: 'a simile', w: ['an idiom', 'personification', 'a fact'], hint: 'Look for the word <b>like</b>.', sol: 'It compares the museum to an island using <b>like</b>: a single building surrounded by flat parking lots.' },
                { open: 'It is <b>personification</b> (and an exaggeration) — ears cannot beg. It means the song was sung so many times that the narrator was sick of hearing it and wanted it to stop.', check: ['Names the type (personification; it is also an exaggeration).', 'Explains the real meaning: the narrator was tired of the song.', 'Uses a detail (the song was sung about four hundred times).'], lines: 3, q: `In paragraph 4, the narrator says, "my ears were begging for mercy." What kind of figurative language is this, and what does it really mean?`, hint: 'Can ears beg? What had the bus been singing over and over?', sol: 'Ears are given a human action (begging), so it is personification. The narrator really means the singing went on too long.' },
            ],
        },
        {
            title: 'Snow Day',
            text: `<p class="np"><b>1</b>&nbsp; Last night the clouds came tiptoeing in<br>On soft and silent feet,<br>And while we slept they shook their quilts<br>All over every street.</p>
<p class="np"><b>2</b>&nbsp; This morning every car's a hill,<br>Each bush a frosted cake,<br>The pond's a silver dinner plate,<br>Too frozen yet to break.</p>
<p class="np"><b>3</b>&nbsp; We tumble out like puppies, wild,<br>And roll and slide and shout;<br>Our cheeks are red as candy apples,<br>Our breath puffs clouds about.</p>
<p class="np"><b>4</b>&nbsp; And when the radio announced,<br>"All schools are closed today,"<br>We cheered so loud the icicles<br>Fell off and slid away.</p>`,
            qs: [
                { q: `In stanza 1, "the clouds came tiptoeing in / On soft and silent feet." This shows that —`, a: 'the snow clouds arrived quietly during the night', w: ['people walked on tiptoe past the house', 'the clouds made a loud noise', 'the clouds left before morning'], hint: 'How do you move when you tiptoe? When did the clouds come?', sol: 'Clouds have no feet. This personification shows they came in quietly while everyone slept.' },
                { q: `"Each bush a frosted cake" (stanza 2) means the bushes are —`, a: 'covered with white snow', w: ['made of cake', 'green and bare', 'decorated by children'], hint: 'What does frosting on a cake look like? What fell last night?', sol: 'The metaphor compares snow on the bushes to white frosting on a cake.' },
                { q: `In stanza 3, the children are compared to puppies because they are —`, a: 'playful and full of energy', w: ['covered in fur', 'barking at each other', 'small and sleepy'], hint: 'Read what the children do: tumble, roll, slide, shout.', sol: 'Puppies tumble and play wildly; so do the children in the snow.' },
                { q: `"We cheered so loud the icicles / Fell off and slid away" (stanza 4) is an example of —`, a: 'hyperbole', w: ['a simile', 'an idiom', 'a metaphor'], hint: 'Could cheering really knock icicles off a roof?', sol: 'Cheering cannot knock down icicles. The exaggeration shows how thrilled the children were — hyperbole.' },
                { q: `Which words best describe the mood of the poem?`, a: 'joyful and excited', w: ['calm and sleepy', 'lonely and sad', 'angry and annoyed'], hint: 'How do the children feel when school is closed?', sol: 'Tumbling, shouting and cheering create a happy, excited mood.' },
                { open: 'The frozen <b>pond</b> is compared to a <b>silver dinner plate</b>. Both are flat, round and shiny.', check: ['Names the pond as one thing.', 'Names the silver dinner plate as the other.', 'Tells at least one way they are alike (flat, round, shiny, smooth).'], lines: 2, q: `"The pond's a silver dinner plate." Name the two things being compared and tell one way they are alike.`, hint: 'What is the poem talking about, and what does it say that thing is?', sol: 'Pond ↔ silver plate: both are flat, round and shiny. Any of these ways is correct.' },
            ],
        },
        {
            title: 'Cold Feet',
            text: `<p><span class="pn">1</span> Diego had been looking forward to his first swim meet for weeks. But on Saturday morning, as he stood beside the pool in his new goggles, he suddenly got cold feet.</p>
<p><span class="pn">2</span> "I can't do it," he told his sister, Lucía. "I have butterflies in my stomach."</p>
<p><span class="pn">3</span> Lucía, who had been swimming for three years, put her hand on his shoulder. "Everybody gets nervous. Just keep your eyes on the prize."</p>
<p><span class="pn">4</span> Diego looked at the other swimmers. A tall boy in lane four was shaking out his arms. "He looks like he's done this before," Diego said. "I'm going to come in last."</p>
<p><span class="pn">5</span> "Don't throw in the towel before the race even starts," Lucía said. "You've practiced your flip turn every day. You know this stuff like the back of your hand."</p>
<p><span class="pn">6</span> The whistle blew. Diego stepped up and grabbed the edge of the block. When the horn sounded, he dove. The water was cool, and for the first time all morning, he felt calm. He reached, kicked, flipped and pushed off the wall.</p>
<p><span class="pn">7</span> He didn't win. He came in third out of six. But when he climbed out, Lucía was jumping up and down. "Third place in your first race? That's great!"</p>
<p><span class="pn">8</span> Diego grinned. The butterflies were gone.</p>`,
            qs: [
                { q: `In paragraph 1, "he suddenly got cold feet" means Diego —`, a: 'suddenly felt too nervous to swim', w: ['had feet that were cold from the pool', 'felt excited and ready', 'forgot his towel'], hint: 'This is an idiom. Read paragraph 2: what does Diego say right after?', sol: '"Get cold feet" means become too nervous to do something you planned. Diego says, "I can\'t do it."' },
                { q: `When Diego says, "I have butterflies in my stomach," he feels —`, a: 'nervous', w: ['hungry', 'sick from eating bugs', 'bored'], hint: 'Imagine a fluttery feeling inside you before a big event.', sol: 'Butterflies in your stomach is an idiom for a jittery, nervous feeling.' },
                { q: `"Just keep your eyes on the prize" (paragraph 3) means —`, a: 'think about your goal', w: ['stare at the trophy', 'watch the other swimmers', 'close your eyes'], hint: 'Lucía is giving advice to a nervous swimmer. What should he focus on?', sol: 'The idiom means stay focused on what you are trying to achieve, not on your worries.' },
                { q: `"Don't throw in the towel" (paragraph 5) means —`, a: 'don\'t give up', w: ['don\'t lose your towel', 'don\'t get your towel wet', 'don\'t swim too fast'], hint: 'Diego just said he would come in last. What is Lucía telling him not to do?', sol: '"Throw in the towel" is an idiom for quitting. Lucía tells him not to give up before he even tries.' },
                { q: `Why does the author end with "The butterflies were gone"?`, a: 'to show Diego was not nervous anymore', w: ['to show butterflies flew out of the pool', 'to show Diego was hungry after the race', 'to show Diego was upset about third place'], hint: 'Think back to what the butterflies meant in paragraph 2.', sol: 'The idiom comes back at the end to show his nervous feeling had disappeared after he swam.' },
                { open: 'At the beginning, Diego is so nervous that he "got cold feet" and has "butterflies in his stomach." At the end he grins because he swam well and "the butterflies were gone," so he feels proud and calm.', check: ['Tells how Diego feels at the beginning (nervous).', 'Tells how he feels at the end (calm, proud, happy).', 'Quotes at least one idiom from the story as evidence.'], lines: 3, q: `How do Diego's feelings change from the beginning to the end of the story? Use one idiom from the story as evidence.`, hint: 'Compare paragraphs 1–2 with paragraphs 7–8.', sol: 'Nervous → calm and proud. "Got cold feet" / "butterflies in my stomach" show the start; "the butterflies were gone" shows the end.' },
            ],
        },
        {
            title: 'The City at Night',
            text: `<p class="np"><b>1</b>&nbsp; The city is a sleeping giant,<br>Its windows, golden eyes;<br>Its streets are rivers made of light<br>That flow beneath the skies.</p>
<p class="np"><b>2</b>&nbsp; The subway is its rumbling heart<br>That beats beneath the ground;<br>The traffic lights are fireflies<br>That blink without a sound.</p>
<p class="np"><b>3</b>&nbsp; The bridges are its folded arms<br>Across the river wide,<br>And all the people in their beds<br>Are dreams it holds inside.</p>
<p class="np"><b>4</b>&nbsp; Then morning comes: the giant stirs<br>And stretches toward the sun,<br>And cars and buses, bikes and feet<br>Begin their daily run.</p>`,
            qs: [
                { q: `In the whole poem, the city is compared to —`, a: 'a sleeping giant', w: ['a river of light', 'a firefly', 'a bridge'], hint: 'Read the very first line. Then notice the heart, arms and eyes.', sol: '"The city is a sleeping giant" — the poem keeps giving the city a giant\'s body parts. This is an extended metaphor.' },
                { q: `"Its streets are rivers made of light" (stanza 1) describes —`, a: 'streets full of moving car lights at night', w: ['streets flooded with water', 'dark, empty streets', 'streets made of glass'], hint: 'What moves along city streets at night and shines?', sol: 'Headlights and taillights stream along the streets the way water flows in a river.' },
                { q: `Why is the subway called the city's "rumbling heart"?`, a: 'It rumbles underground the way a heart beats inside a body.', w: ['It is shaped like a heart.', 'Everyone in the city loves the subway.', 'It is the quietest part of the city.'], hint: 'Where is a heart, and what does it do? Where is a subway, and what sound does it make?', sol: 'Both are hidden inside (body / ground) and keep a steady, thumping rhythm.' },
                { q: `"The traffic lights are fireflies / That blink without a sound" is —`, a: 'a metaphor', w: ['a simile', 'an idiom', 'a hyperbole'], hint: 'Is there a like or as? Does it say one thing IS another?', sol: 'It says the traffic lights <b>are</b> fireflies, with no like or as — a metaphor.' },
                { q: `In stanza 4, "the giant stirs / And stretches toward the sun" really describes —`, a: 'the city waking up and getting busy in the morning', w: ['a real giant waking up', 'the city going to sleep', 'people stirring their breakfast'], hint: 'What happens to a city when morning comes? Read the last two lines.', sol: 'The giant is the city. "Stirs and stretches" shows it waking up as cars, buses and people start moving.' },
                { open: '"The bridges are its folded arms." The bridges are compared to a giant\'s arms. Both stretch across from one side to the other and lie still.', check: ['Quotes one metaphor from the poem.', 'Names the two things compared.', 'Explains one way they are alike.'], lines: 3, q: `Choose one metaphor from the poem (not the one about the subway). Tell what two things are compared and how they are alike.`, hint: 'Look for lines that say something <b>is</b> or <b>are</b> something else: windows, streets, traffic lights, bridges…', sol: 'Any metaphor works if the explanation fits: windows = golden eyes (they glow), streets = rivers of light, traffic lights = fireflies (they blink), bridges = folded arms.' },
            ],
        },
        {
            title: 'Rosie and Pepper',
            text: `<p><span class="pn">1</span> The Tanaka family's new robot vacuum was named Rosie, and Rosie took her job very seriously.</p>
<p><span class="pn">2</span> Every morning at nine o'clock, she rolled out of her charging dock and got to work. She marched under the couch and swallowed crumbs. She bumped into chair legs and politely backed away. When she found a sock, she chewed on it until Mr. Tanaka rescued it.</p>
<p><span class="pn">3</span> Rosie's greatest enemy was Pepper, the family's gray cat. Pepper liked to sit right in Rosie's path. Rosie would beep angrily and spin in a circle, as if she were stamping her foot. Pepper would yawn, stretch and refuse to move.</p>
<p><span class="pn">4</span> One afternoon, Rosie wandered into the laundry room and got stuck under the dryer. She beeped and beeped for help. Pepper heard her, strolled over and stared at her for a long moment. Then the cat pushed the vacuum out with one paw.</p>
<p><span class="pn">5</span> From that day on, things were different. Rosie still beeped when Pepper blocked her path, but now it sounded more like "Excuse me." And sometimes, when Rosie's battery ran low, Pepper curled up beside her on the charging dock, and the two of them took a nap together.</p>`,
            qs: [
                { q: `In paragraph 2, Rosie "swallowed crumbs." What really happened?`, a: 'The vacuum sucked up the crumbs.', w: ['The vacuum ate the crumbs for lunch.', 'The vacuum spilled crumbs on the floor.', 'The cat ate the crumbs.'], hint: 'A machine cannot swallow. What does a vacuum do with crumbs?', sol: 'This is personification: "swallowed" describes the vacuum sucking the crumbs inside.' },
                { q: `In paragraph 3, Rosie spins "as if she were stamping her foot." Rosie is being compared to —`, a: 'an upset person stamping a foot', w: ['a cat stretching', 'a clothes dryer', 'a sock'], hint: 'Who stamps a foot, and when?', sol: 'People stamp their feet when they are angry or impatient. The comparison makes the beeping vacuum seem upset.' },
                { q: `Which phrase from the story is NOT personification?`, a: 'got stuck under the dryer', w: ['politely backed away', 'took her job very seriously', 'marched under the couch'], hint: 'Which one is something a machine can really do, with no human action or feeling?', sol: 'A vacuum can really get stuck. Being polite, being serious and marching are human actions.' },
                { q: `Why does the author use so much personification in this story?`, a: 'to make the robot seem like a character with feelings, so the story is fun', w: ['to explain how robot vacuums are built', 'to give facts about cleaning a house', 'to teach readers how to care for cats'], hint: 'Is this story mostly giving facts, or telling a story about two "characters"?', sol: 'Giving Rosie human actions and feelings turns a machine into a funny character the reader cares about.' },
                { q: `How do Rosie and Pepper change from the beginning to the end?`, a: 'They go from enemies to friends.', w: ['They go from friends to enemies.', 'They never meet each other.', 'Pepper breaks Rosie.'], hint: 'Compare paragraph 3 with paragraph 5.', sol: 'Paragraph 3 calls Pepper Rosie\'s "greatest enemy." By paragraph 5 they nap together.' },
                { open: 'The beep is the same sound, but now it seems polite instead of angry. It shows that Rosie and Pepper are friends now, ever since Pepper helped Rosie get out from under the dryer.', check: ['Explains that the beep now seems polite, not angry.', 'Tells what it shows: Rosie and Pepper get along now.', 'Uses a detail from the story (Pepper pushed her out, they nap together).'], lines: 3, q: `In paragraph 5, Rosie's beep "sounded more like 'Excuse me.'" What does this tell you, and what does it show about Rosie and Pepper?`, hint: 'How did Rosie\'s beep sound in paragraph 3? What happened in between?', sol: 'The beep is described as polite now, which shows their friendship after Pepper rescued Rosie.' },
            ],
        },
        {
            title: 'A Pond, Not an Ocean',
            text: `<p><span class="pn">1</span> On her first day at Maple Grove Elementary, Aisha felt like a fish out of water. Everyone already had friends. They laughed at jokes she didn't understand and talked about teachers she had never met.</p>
<p><span class="pn">2</span> At lunch, the cafeteria was a roaring ocean of voices. Aisha carried her tray up and down the aisles, looking for an empty seat. Her tray felt as heavy as a stack of bricks.</p>
<p><span class="pn">3</span> Then she heard a voice. "Hey! You can sit here!" A girl with a bright green headband was waving from the end of a table. Her smile was a lighthouse in a storm.</p>
<p><span class="pn">4</span> "I'm Grace," the girl said. "You're new, right? I was new last year. The first week is the hardest."</p>
<p><span class="pn">5</span> Aisha nodded. "It feels like everybody's in a club, and I don't know the password."</p>
<p><span class="pn">6</span> Grace laughed. "Well, the password is 'tater tots.' Want some?" She pushed her tray across the table.</p>
<p><span class="pn">7</span> By the end of lunch, the girls had discovered that they both loved drawing horses and both hated tomatoes. When the bell rang, the cafeteria didn't seem like an ocean anymore. It seemed like a pond, small and friendly — and Aisha knew how to swim.</p>`,
            qs: [
                { q: `In paragraph 1, Aisha "felt like a fish out of water." This means she felt —`, a: 'uncomfortable in a new place', w: ['wet and cold', 'happy and relaxed', 'like going swimming'], hint: 'How would a fish feel out of the water? Read the rest of paragraph 1.', sol: 'This idiom means feeling out of place. Everyone else had friends and knew the school; Aisha did not.' },
                { q: `"The cafeteria was a roaring ocean of voices" (paragraph 2) shows that the cafeteria was —`, a: 'very loud and crowded', w: ['flooded with water', 'quiet and nearly empty', 'decorated like a beach'], hint: 'What does a roaring ocean sound like? What fills the cafeteria?', sol: 'The metaphor compares the noise of many voices to the roar of ocean waves.' },
                { q: `"Her tray felt as heavy as a stack of bricks" is —`, a: 'a simile', w: ['a metaphor', 'personification', 'an idiom'], hint: 'Look for like or as.', sol: 'It compares the tray to bricks using <b>as … as</b>, so it is a simile.' },
                { q: `"Her smile was a lighthouse in a storm" (paragraph 3) means —`, a: 'Grace\'s smile was a welcome sign of help when Aisha felt lost', w: ['Grace was standing near the ocean', 'Grace\'s smile looked scared', 'Grace was shining a flashlight'], hint: 'What does a lighthouse do for a lost ship in a storm?', sol: 'A lighthouse guides lost ships to safety. Grace\'s friendly smile guided lonely Aisha to a seat and a friend.' },
                { q: `At the end, the cafeteria "seemed like a pond, small and friendly — and Aisha knew how to swim." This shows that —`, a: 'Aisha now feels comfortable at her new school', w: ['Aisha is going swimming after school', 'the cafeteria really got smaller', 'Aisha still feels lost'], hint: 'How does Aisha feel now that she has a friend?', sol: 'The cafeteria did not change size — Aisha\'s feelings did. "Knew how to swim" means she can handle it now.' },
                { open: 'At the beginning, the cafeteria is a huge, roaring ocean because Aisha feels lost and alone. At the end it is a small, friendly pond because she has made a friend, Grace, and feels comfortable.', check: ['Explains the ocean comparison (big, loud, scary to Aisha).', 'Explains the pond comparison (small, friendly).', 'Tells the reason for the change: Aisha made a friend.'], lines: 3, q: `The author compares the cafeteria to an ocean at the beginning and to a pond at the end. Explain why the comparison changes.`, hint: 'The room stays the same. What changes for Aisha between paragraph 2 and paragraph 7?', sol: 'The comparison shows Aisha\'s feelings: lost and overwhelmed at first (ocean), comfortable after meeting Grace (pond).' },
            ],
        },
        {
            title: 'The Sea Dog',
            text: `<p class="np"><b>1</b>&nbsp; The sea is a restless dog today,<br>He bounds across the sand,<br>He shakes his wet and silver fur<br>And licks my outstretched hand.</p>
<p class="np"><b>2</b>&nbsp; He growls and tumbles, rolls and leaps,<br>He chases gulls in play,<br>He grabs the castle that I built<br>And drags it far away.</p>
<p class="np"><b>3</b>&nbsp; But when the evening sun goes down<br>And stars come out to peek,<br>He curls up on the quiet shore<br>And lies there, soft and meek.</p>
<p class="np"><b>4</b>&nbsp; He licks the pebbles, sighs, and sleeps,<br>His long gray paws held still,<br>And all night long I hear him breathe<br>Beneath my windowsill.</p>`,
            qs: [
                { q: `In this poem, the sea is compared to —`, a: 'a dog', w: ['a gull', 'a sand castle', 'a star'], hint: 'Read the first line of the poem.', sol: '"The sea is a restless dog today." The whole poem describes the waves as a dog.' },
                { q: `"The sea is a restless dog" is —`, a: 'a metaphor', w: ['a simile', 'an idiom', 'a hyperbole'], hint: 'Is there a like or as?', sol: 'It says the sea <b>is</b> a dog, without like or as — a metaphor.' },
                { q: `"He grabs the castle that I built / And drags it far away" (stanza 2). What really happens?`, a: 'A wave washes the sand castle away.', w: ['A dog runs off with the sand castle.', 'The speaker knocks the castle down.', 'Gulls carry the castle away.'], hint: 'Remember who "he" is in this poem.', sol: '"He" is the sea. A wave rushes up the beach and pulls the sand castle back into the water.' },
                { q: `How does the sea change from stanzas 1–2 to stanzas 3–4?`, a: 'It goes from wild and playful to calm and quiet.', w: ['It goes from calm to wild.', 'It stays stormy all night.', 'It dries up and disappears.'], hint: 'Compare "bounds," "growls," "leaps" with "curls up," "meek," "sleeps."', sol: 'By day the "dog" bounds and leaps (big waves); at night it curls up and sleeps (gentle waves).' },
                { q: `In stanza 3, "stars come out to peek" is an example of —`, a: 'personification', w: ['a simile', 'hyperbole', 'an idiom'], hint: 'Can stars really peek?', sol: 'Peeking is a human action, so giving it to stars is personification.' },
                { open: 'The speaker really hears the soft sound of the waves washing in and out on the shore. The poem says the sea "sighs and sleeps," so its "breathing" is the gentle rhythm of the waves.', check: ['Says the sound is the waves going in and out.', 'Uses a clue from the poem (sighs, sleeps, licks the pebbles, beneath my windowsill).', 'Writes in complete sentences.'], lines: 3, q: `In the last stanza, the speaker hears the sea "breathe" all night. What sound is the speaker really hearing? Use a clue from the poem.`, hint: 'The sea is calm at night. What steady, soft sound does the ocean make?', sol: 'The "breathing" is the waves rolling in and out — a steady rhythm like breath.' },
            ],
        },
        {
            title: 'Free Joke with Every Cup',
            text: `<p><span class="pn">1</span> On the first hot Saturday of summer, Omar and his twin sister, Nadia, set up a lemonade stand on the corner of Birch Street. The sun was a blazing furnace, and the sidewalk shimmered with heat.</p>
<p><span class="pn">2</span> "We're going to make a fortune," Omar said. "People will line up for miles."</p>
<p><span class="pn">3</span> For the first hour, nobody came. A squirrel stopped to stare at them, then scurried up a tree. The pitcher of lemonade sat on the table, sweating in the sun. Nadia sighed. "Maybe this was a bad idea."</p>
<p><span class="pn">4</span> "Hang on," Omar said. "We just need to think outside the box." He grabbed a marker and flipped their sign over. On the back, in big letters, he wrote: FREE JOKE WITH EVERY CUP!</p>
<p><span class="pn">5</span> That did the trick. Mrs. Alvarez from next door bought a cup and laughed so hard at Omar's penguin joke that she bought two more. Soon kids on bikes were stopping, and the mail carrier asked for a refill. Nadia's hands flew like hummingbirds as she poured cup after cup, while Omar told joke after joke.</p>
<p><span class="pn">6</span> By three o'clock, the pitcher was empty and the money jar was full. The twins counted $18.50. "Not exactly a fortune," Nadia said with a grin.</p>
<p><span class="pn">7</span> "No," Omar agreed, "but wait until tomorrow. My new jokes are going to knock everyone's socks off."</p>`,
            qs: [
                { q: `"The sun was a blazing furnace" (paragraph 1) tells you that —`, a: 'the day was extremely hot', w: ['the twins lit a fire', 'the sun was hidden by clouds', 'the stand was inside a factory'], hint: 'What is a furnace like? Read the rest of the sentence about the sidewalk.', sol: 'This metaphor compares the sun to a furnace, a very hot fire. The shimmering sidewalk shows it was a scorching day.' },
                { q: `When Omar says, "People will line up for miles," he is using —`, a: 'hyperbole', w: ['a simile', 'personification', 'an idiom'], hint: 'Would a line for one lemonade stand really stretch for miles?', sol: 'A line miles long is impossible for a small stand. Omar exaggerates because he is excited — hyperbole.' },
                { q: `"The pitcher of lemonade sat on the table, sweating in the sun" (paragraph 3). What was really happening?`, a: 'Drops of water formed on the outside of the cold pitcher.', w: ['The pitcher was working very hard.', 'Someone spilled lemonade on the table.', 'The lemonade was getting colder.'], hint: 'A pitcher cannot sweat. What do you see on the outside of a cold glass on a hot day?', sol: 'This is personification. On a hot day, water drops form on the outside of a cold pitcher, so it looks like it is sweating.' },
                { q: `"We just need to think outside the box" (paragraph 4) means —`, a: 'we need a new, creative idea', w: ['we need to sit outside a cardboard box', 'we need to pack up and go home', 'we need to make the same sign again'], hint: 'This is an idiom. Look at what Omar does right after he says it.', sol: 'To "think outside the box" means to think in a new, creative way. Omar invents a new idea: a free joke with every cup.' },
                { q: `"Nadia's hands flew like hummingbirds" (paragraph 5) means that Nadia —`, a: 'poured very quickly', w: ['grew wings on her hands', 'poured slowly and carefully', 'stopped to feed the birds'], hint: 'How do a hummingbird\'s wings move? Why would Nadia need to hurry?', sol: 'A hummingbird\'s wings move very fast. The simile shows Nadia\'s hands moving fast to keep up with all the customers.' },
                { open: 'Omar means his jokes will be so funny that they will amaze everyone. He is not speaking literally: it is an idiom, and nobody\'s socks will really fly off.', check: ['Explains the real meaning: the jokes will amaze or delight people.', 'Says that socks will not really come off (it is an idiom, not literal).', 'Writes in complete sentences.'], lines: 3, q: `In paragraph 7, Omar says his jokes will "knock everyone's socks off." What does he mean? How do you know he is not speaking literally?`, hint: 'Can a joke really knock off a sock? How did people react to Omar\'s jokes in paragraph 5?', sol: '"Knock your socks off" is an idiom for "amaze you." Jokes cannot move socks, so the words are not meant literally.' },
            ],
        },
        {
            title: 'The Autumn Parade',
            text: `<p class="np"><b>1</b>&nbsp; The maple trees put on their best,<br>In red and gold they all are dressed;<br>They line the street like a marching band<br>And wave their branches, leaf in hand.</p>
<p class="np"><b>2</b>&nbsp; The wind's the leader of the show,<br>He blows his whistle, soft and low;<br>The leaves come tumbling, spin and twirl<br>Like dancers in a dizzy whirl.</p>
<p class="np"><b>3</b>&nbsp; The pumpkins grin from every stair,<br>The squirrels race without a care,<br>And geese call out across the sky,<br>"Goodbye, goodbye, goodbye, goodbye!"</p>
<p class="np"><b>4</b>&nbsp; But when the long parade is done,<br>The trees stand bare in the setting sun;<br>They fold their arms and close their eyes<br>And sleep beneath the winter skies.</p>`,
            qs: [
                { q: `In stanza 1, the trees that line the street are compared to —`, a: 'a marching band', w: ['a row of pumpkins', 'the wind', 'a flock of geese'], hint: 'Find the word <b>like</b> in stanza 1. What comes after it?', sol: 'The trees "line the street like a marching band": they stand in rows along the street, the way a band lines up in a parade.' },
                { q: `"The maple trees put on their best, / In red and gold they all are dressed" really describes —`, a: 'the leaves turning red and gold in the fall', w: ['people hanging decorations on the trees', 'the trees losing all their leaves', 'children dressing up in costumes'], hint: 'Trees do not wear clothes. What happens to maple leaves in the fall?', sol: 'This personification describes the leaves changing color, as if the trees put on their fanciest red-and-gold clothes.' },
                { q: `"The wind's the leader of the show" (stanza 2) is —`, a: 'a metaphor', w: ['a simile', 'hyperbole', 'an idiom'], hint: 'Is there a like or as? Does the line say the wind IS something else?', sol: 'It says the wind <b>is</b> the leader of the show, with no like or as, so it is a metaphor.' },
                { q: `In stanza 2, the falling leaves are compared to —`, a: 'dancers', w: ['a whistle', 'the leader', 'squirrels'], hint: 'Look for the word <b>like</b> near the end of stanza 2.', sol: 'The leaves "spin and twirl / Like dancers in a dizzy whirl." Both turn round and round as they move.' },
                { q: `"They fold their arms and close their eyes / And sleep beneath the winter skies" (stanza 4) tells you that —`, a: 'the trees are bare and resting through the winter', w: ['the trees have been cut down', 'the trees are growing new leaves', 'people are sleeping under the trees'], hint: 'Read the line before: "The trees stand bare." What do trees do in winter?', sol: 'Trees cannot sleep, so this is personification. In winter the bare trees stop growing and rest until spring.' },
                { open: 'The trees line the street like a marching band, the way a band marches in a parade. The wind is the leader blowing a whistle, and the leaves twirl like dancers in the show.', check: ['Gives two details from the poem.', 'Each detail is something you might see in a parade (a band, a leader, dancers, a crowd along the street).', 'Writes in complete sentences.'], lines: 3, q: `The poem's title calls fall a "parade." Give TWO details from the poem that make fall seem like a parade.`, hint: 'What do you see at a parade? Look for a band, a leader and dancers in stanzas 1 and 2.', sol: 'Good details: the trees are a marching band, the wind is the leader with a whistle, and the leaves are dancers.' },
            ],
        },
    ];

    // ── Passages B: nonfiction (authors use figurative language to explain facts) ──
    const NF = [
        {
            title: 'Tiny Flying Powerhouses',
            text: `<p><span class="pn">1</span> Hummingbirds are the smallest birds in North America. A ruby-throated hummingbird weighs about as much as a penny. Yet this little bird is a flying powerhouse.</p>
<p><span class="pn">2</span> A hummingbird's wings beat about 50 times every second. They move so fast that they look like a gray blur. The beating wings make the humming sound that gives the bird its name. Like a tiny helicopter, a hummingbird can hover in one place, fly straight up and even fly backward.</p>
<p><span class="pn">3</span> All that flying takes energy. A hummingbird's heart can beat more than 1,000 times a minute. To keep its engine running, the bird visits hundreds of flowers a day, sipping nectar with its long tongue. It also snaps up tiny insects for protein.</p>
<p><span class="pn">4</span> At night, a hummingbird can save energy by going into a deep sleep called torpor. Its body cools down, and its heartbeat slows to a crawl. In the morning, the bird warms up and zooms off to find breakfast.</p>
<p><span class="pn">5</span> Hummingbirds also travel amazingly far. Every fall, many ruby-throated hummingbirds fly across the Gulf of Mexico — about 500 miles without stopping. For a bird the size of your thumb, that trip is a marathon.</p>`,
            qs: [
                { q: `In paragraph 1, the author calls the hummingbird "a flying powerhouse." This means the bird —`, a: 'has a lot of energy and strength for its size', w: ['makes electricity', 'is weak and slow', 'lives inside a power plant'], hint: 'Read the rest of the passage. What can this tiny bird do?', sol: 'A powerhouse is something full of energy. The passage shows the bird beating its wings 50 times a second and flying 500 miles.' },
                { q: `Why does the author compare a hummingbird to a tiny helicopter?`, a: 'Both can hover in one place and fly straight up.', w: ['Both are loud and made of metal.', 'Both carry passengers.', 'Both are painted green.'], hint: 'Read the rest of the sentence with the word <b>like</b> in paragraph 2.', sol: 'The sentence says it can hover, fly straight up and fly backward — things a helicopter can do.' },
                { q: `Which sentence from the passage is NOT figurative language?`, a: 'A ruby-throated hummingbird weighs about as much as a penny.', w: ['Its heartbeat slows to a crawl.', 'That trip is a marathon.', 'To keep its engine running, the bird visits hundreds of flowers a day.'], hint: 'One sentence uses "as much as" to give a real measurement. Is a penny a different kind of thing being used to paint a picture, or a real weight?', sol: 'The penny sentence is a real, measurable comparison of weight — it is literally true. The others use a crawl, a marathon and an engine as figures of speech.' },
                { q: `In paragraph 4, "its heartbeat slows to a crawl" means —`, a: 'its heart beats much more slowly', w: ['its heart stops completely', 'the bird crawls on the ground', 'its heart beats faster'], hint: 'How fast is a crawl compared with running?', sol: 'Crawling is very slow. During torpor the heartbeat drops far below its daytime speed.' },
                { q: `In paragraph 3, what is the hummingbird's "engine"?`, a: 'its body, which needs fuel (food) for energy', w: ['a real motor inside the bird', 'a helicopter nearby', 'the flowers it visits'], hint: 'What does an engine need to keep running? What does the bird need?', sol: 'This metaphor compares the bird\'s body to an engine: it needs fuel, so the bird keeps eating nectar.' },
                { open: 'A marathon is a very long, hard race. The trip across the Gulf of Mexico is about 500 miles without stopping, which is an enormous distance for a bird the size of a thumb.', check: ['Explains what a marathon is (a very long, tiring race).', 'Uses a fact from paragraph 5 (about 500 miles, without stopping, size of a thumb).', 'Connects the two: the trip is long and exhausting.'], lines: 3, q: `In paragraph 5, the author says the trip across the Gulf of Mexico "is a marathon." Why? Use a fact from the passage.`, hint: 'What is a marathon? How far does the bird fly?', sol: 'The metaphor shows the trip is extremely long and tiring: 500 miles nonstop for a thumb-sized bird.' },
            ],
        },
        {
            title: 'The Mountain That Woke Up',
            text: `<p><span class="pn">1</span> For more than a hundred years, Mount St. Helens in Washington State slept quietly. Its snowy cone looked like a picture on a postcard, surrounded by forests and clear blue lakes.</p>
<p><span class="pn">2</span> In March 1980, the sleeping mountain began to wake up. Small earthquakes shook the ground. Steam puffed from the top. Then a huge bulge swelled on the north side of the mountain, growing like a balloon as melted rock, called magma, pushed up from below.</p>
<p><span class="pn">3</span> On the morning of May 18, 1980, an earthquake shook loose the whole north side. The side of the mountain slid away in the largest landslide ever recorded. With the lid suddenly gone, the trapped gas and magma exploded sideways, like a shaken soda bottle when the cap is twisted off.</p>
<p><span class="pn">4</span> A gray cloud of ash shot about 15 miles into the sky. Winds carried the ash east, and it fell like gray snow on towns hundreds of miles away. Near the volcano, whole forests were knocked flat like matchsticks.</p>
<p><span class="pn">5</span> Many people expected the land to stay a gray wasteland for a very long time. But nature is a stubborn healer. Within a few years, purple lupine and pink fireweed pushed up through the ash, and elk and insects returned. Today the area around the mountain is a living laboratory where scientists study how life comes back after a disaster.</p>`,
            qs: [
                { q: `In paragraph 1, the mountain "slept quietly." This means —`, a: 'the volcano had not erupted for a long time', w: ['the mountain rested at night', 'people slept on the mountain', 'the volcano erupted often'], hint: 'Can a mountain really sleep? What would a "sleeping" volcano NOT be doing?', sol: 'This personification means the volcano was quiet — no eruptions for more than a hundred years.' },
                { q: `In paragraph 2, the bulge on the mountain is compared to —`, a: 'a balloon', w: ['an earthquake', 'a cloud of steam', 'a postcard'], hint: 'Find the word <b>like</b> in paragraph 2.', sol: 'The bulge was "growing like a balloon" — swelling bigger and bigger as magma pushed it out.' },
                { q: `What does the soda-bottle simile in paragraph 3 help you understand?`, a: 'how the trapped gas burst out all at once when the pressure was released', w: ['that the volcano was full of soda', 'that the eruption happened slowly', 'why the mountain was covered in snow'], hint: 'What happens when you shake a soda and then open it?', sol: 'A shaken soda sprays out the moment the cap comes off. The volcano blew out the moment the landslide removed its "lid."' },
                { q: `"Whole forests were knocked flat like matchsticks" (paragraph 4) tells you that the trees —`, a: 'were knocked down as easily as if they were tiny and light', w: ['were turned into matches', 'burned slowly over many weeks', 'grew taller after the eruption'], hint: 'How hard is it to knock over a matchstick?', sol: 'Huge trees fell as easily as matchsticks, which shows how powerful the blast was.' },
                { q: `"Nature is a stubborn healer" (paragraph 5) means —`, a: 'plants and animals came back even though the damage was huge', w: ['nature is a real doctor', 'nature refuses to change', 'the land stayed gray forever'], hint: 'Read the sentences right after it. What came back?', sol: 'Like a healer that will not give up, nature kept growing back: lupine, fireweed, elk and insects returned.' },
                { open: 'A living laboratory is a real place where scientists can study nature as it happens. At Mount St. Helens, scientists study how plants like lupine and animals like elk come back after the eruption.', check: ['Explains that scientists study the area like a lab.', 'Explains "living": plants and animals are returning there.', 'Uses a detail from paragraph 5.'], lines: 3, q: `The author says the area is now "a living laboratory." What does this mean? Use a detail from paragraph 5.`, hint: 'What happens in a laboratory? What is alive there now?', sol: 'The metaphor means the land itself is a place for experiments and study, full of life returning after the disaster.' },
            ],
        },
        {
            title: 'The Busy Factory',
            text: `<p><span class="pn">1</span> A honeybee hive is a busy factory that never closes. Inside, tens of thousands of bees work together, and every bee has a job.</p>
<p><span class="pn">2</span> The queen is the only bee that lays eggs — up to about 2,000 in a single summer day. Young worker bees act as nurses, feeding the growing young. Other workers build honeycomb out of wax. Its six-sided cells fit together like tiles on a bathroom floor.</p>
<p><span class="pn">3</span> Older workers become foragers. They fly from flower to flower collecting nectar and pollen. A forager that finds a good patch of flowers returns to the hive and performs a "waggle dance." The dance is a map: its direction and length tell other bees which way to fly and how far to go.</p>
<p><span class="pn">4</span> Back at the hive, bees turn nectar into honey. They fan their wings to dry the nectar until it is thick and sweet. A single worker bee makes only about one-twelfth of a teaspoon of honey in her whole life. The jar of honey on your table is the life's work of hundreds of bees.</p>
<p><span class="pn">5</span> Bees are also farmers' best friends. As bees visit flowers, pollen sticks to their fuzzy bodies and rubs off on the next flower. This helps plants make fruits and seeds. Apples, almonds and blueberries all depend on these tiny helpers.</p>`,
            qs: [
                { q: `"A honeybee hive is a busy factory that never closes" means that —`, a: 'the hive is full of bees working all the time', w: ['hives are built in factories', 'bees take long breaks', 'people work inside the hive'], hint: 'What happens in a factory? What does "never closes" add?', sol: 'The metaphor compares the hive to a factory where workers make things nonstop — just like bees making honey and wax.' },
                { q: `The honeycomb cells "fit together like tiles on a bathroom floor." This means the cells —`, a: 'fit neatly side by side with no gaps', w: ['are made of stone', 'are slippery and wet', 'are found in bathrooms'], hint: 'Picture floor tiles. How do they fit together?', sol: 'Tiles fit snugly edge to edge. The simile shows the six-sided cells do too.' },
                { q: `"The dance is a map" (paragraph 3) means the dance —`, a: 'tells other bees where to find the flowers', w: ['is drawn on paper', 'is only for fun', 'shows the shape of the hive'], hint: 'What does a map help you do? Read the rest of the sentence.', sol: 'A map gives directions. The dance\'s direction and length tell bees which way and how far to fly.' },
                { q: `Which sentence from the passage does NOT use figurative language?`, a: 'The queen is the only bee that lays eggs.', w: ['Bees are also farmers\' best friends.', 'A honeybee hive is a busy factory that never closes.', 'The dance is a map.'], hint: 'Which sentence states a plain fact with no comparison?', sol: 'The queen sentence is a literal fact. The others compare bees or their hive or dance to something else.' },
                { q: `"Bees are also farmers' best friends" (paragraph 5) means —`, a: 'bees help farmers by pollinating their crops', w: ['bees play games with farmers', 'farmers keep bees as pets', 'bees often sting farmers'], hint: 'Read the rest of paragraph 5. How do bees help farms?', sol: 'Bees carry pollen from flower to flower, which helps fruit and seeds grow — a big help to farmers.' },
                { open: 'One bee makes only about one-twelfth of a teaspoon of honey in her whole life. So it takes hundreds of bees working their whole lives to fill one jar.', check: ['Uses the fact about one-twelfth of a teaspoon.', 'Explains that many bees are needed to fill a jar.', 'Writes in complete sentences.'], lines: 3, q: `Why does the author say a jar of honey is "the life's work of hundreds of bees"? Use a fact from paragraph 4.`, hint: 'How much honey does ONE bee make in her whole life?', sol: 'Because each bee makes only a tiny amount, hundreds of bees must spend their lives working to fill a single jar.' },
            ],
        },
        {
            title: 'Nature\'s Fireworks',
            text: `<p><span class="pn">1</span> A thunderstorm is nature's fireworks show. In a single second, lightning can flash across the sky, light up the clouds and disappear.</p>
<p><span class="pn">2</span> Lightning starts inside tall storm clouds. Tiny bits of ice and water bump into each other as strong winds toss them up and down. All that bumping builds up electric charges. When the charge gets big enough, a giant spark leaps between the cloud and the ground, or between two clouds. That spark is lightning.</p>
<p><span class="pn">3</span> A lightning bolt is hotter than the surface of the sun — about five times hotter. The bolt heats the air around it so fast that the air bursts outward. That burst is thunder. Close by, thunder cracks like a whip. Far away, it grumbles and rolls like a giant clearing its throat.</p>
<p><span class="pn">4</span> Because light travels much faster than sound, you see the flash before you hear the thunder. You can use this to tell how far away the lightning is. Count the seconds between the flash and the boom, then divide by five. The answer is about how many miles away the lightning struck.</p>
<p><span class="pn">5</span> Lightning is beautiful, but it is no laughing matter. If you can hear thunder, you are close enough to be struck. Go indoors and stay there until 30 minutes after the last rumble. Remember the saying: "When thunder roars, go indoors!"</p>`,
            qs: [
                { q: `"A thunderstorm is nature's fireworks show" means —`, a: 'lightning lights up the sky with flashes and booms, like fireworks', w: ['people set off fireworks during storms', 'storms only happen on holidays', 'thunderstorms are quiet and dark'], hint: 'What do fireworks look and sound like?', sol: 'The metaphor compares bright flashes and loud booms of a storm to a fireworks show.' },
                { q: `Far away, thunder "grumbles and rolls like a giant clearing its throat." So distant thunder sounds —`, a: 'low and rumbling', w: ['sharp and cracking', 'high and squeaky', 'completely silent'], hint: 'How does a person sound when clearing a throat? Compare it to the "whip" close by.', sol: 'Throat-clearing is a low, rough rumble — very different from the sharp crack of nearby thunder.' },
                { q: `"A lightning bolt is hotter than the surface of the sun — about five times hotter." This sentence is —`, a: 'a true fact, not an exaggeration', w: ['hyperbole', 'a simile', 'personification'], hint: 'Careful! It sounds like an exaggeration. Is it impossible, or is it a real measured fact?', sol: 'It sounds unbelievable, but it is a scientific fact. Hyperbole must be impossible or not meant to be taken as true.' },
                { q: `"It is no laughing matter" (paragraph 5) means lightning is —`, a: 'serious and dangerous', w: ['funny to watch', 'boring', 'something that makes people laugh'], hint: 'Read the safety rules that follow.', sol: 'This idiom means "it is serious." The next sentences explain the danger of being struck.' },
                { q: `You count 10 seconds between a flash and its thunder. About how far away did the lightning strike?`, a: 'about 2 miles', w: ['about 10 miles', 'about 5 miles', 'about 50 miles'], hint: 'Follow the steps in paragraph 4: count, then divide by five.', sol: '10 ÷ 5 = 2, so the lightning was about 2 miles away.' },
                { open: '"Thunder cracks like a whip." It tells that thunder close by is a sudden, sharp, loud snap — not a long rumble.', check: ['Quotes the simile "cracks like a whip."', 'Explains the sound: sudden, sharp, loud.', 'Writes in a complete sentence.'], lines: 2, q: `Write the simile from paragraph 3 that describes thunder that is CLOSE by. What does it tell you about the sound?`, hint: 'Paragraph 3 has two similes: one for near, one for far away.', sol: '"Cracks like a whip": a whip makes a sudden, sharp crack, so nearby thunder is sharp and loud.' },
            ],
        },
        {
            title: 'The Desert Hotel',
            text: `<p><span class="pn">1</span> In the Sonoran Desert of Arizona stands a plant that is a water tower, a hotel and a living clock all at once: the saguaro (suh-WAH-roh) cactus.</p>
<p><span class="pn">2</span> A saguaro is a champion at storing water. Its skin is pleated like an accordion. When rain falls, the roots soak up water, and the pleats spread out so the cactus can swell. A large saguaro can hold hundreds of gallons. During dry months, the cactus slowly uses its own supply.</p>
<p><span class="pn">3</span> The saguaro is also a busy hotel. Gila woodpeckers peck holes in its trunk to make nests. When the woodpeckers move out, elf owls, one of the smallest owls in the world, often move into the empty holes. Bats sip nectar from its white flowers, and birds feast on its red fruit.</p>
<p><span class="pn">4</span> Saguaros grow at a snail's pace. A ten-year-old saguaro may be only a few inches tall. Many do not grow their first arm until they are 50 to 75 years old. Some live more than 150 years and grow over 40 feet tall.</p>
<p><span class="pn">5</span> Because saguaros grow so slowly, they are protected by law in Arizona. It is against the law to damage one or dig one up without a permit. These desert giants are worth protecting.</p>`,
            qs: [
                { q: `Paragraph 1 says the saguaro "is a water tower, a hotel and a living clock." This is an example of —`, a: 'metaphor', w: ['simile', 'idiom', 'personification'], hint: 'Is there a like or as? Does it say the cactus IS other things?', sol: 'It says the cactus <b>is</b> a water tower, a hotel and a clock — metaphors, with no like or as.' },
                { q: `The skin "is pleated like an accordion." This helps you picture skin that —`, a: 'has folds that can spread out and squeeze in', w: ['makes music in the wind', 'is smooth and flat', 'is soft like cloth'], hint: 'How does an accordion move? Read the next sentence.', sol: 'An accordion has folds that open and close. The pleats spread out so the cactus can swell with water.' },
                { q: `Why does the author call the saguaro a "hotel"?`, a: 'Many animals live in it or use it.', w: ['People can rent rooms inside it.', 'It has a sign out front.', 'It is very old.'], hint: 'Read paragraph 3. Who "checks in"?', sol: 'Woodpeckers and elf owls nest in it, and bats and birds feed on it — like guests at a hotel.' },
                { q: `"Saguaros grow at a snail's pace" means they grow —`, a: 'very slowly', w: ['in the shape of a snail', 'very quickly', 'only when it rains'], hint: 'How fast does a snail move? Read the facts that follow.', sol: 'A snail is slow. The facts prove it: a ten-year-old saguaro may be only a few inches tall.' },
                { q: `Which phrase from the passage is literal (NOT figurative)?`, a: 'Some live more than 150 years.', w: ['a champion at storing water', 'grow at a snail\'s pace', 'a busy hotel'], hint: 'Which one is a plain fact you could measure?', sol: '"Some live more than 150 years" is a real fact. The others compare the cactus to a champion, a snail or a hotel.' },
                { open: 'A clock shows how much time has passed. A saguaro grows so slowly and steadily that its size shows its age: a ten-year-old is only a few inches tall, and arms do not appear until 50 to 75 years.', check: ['Explains what a clock does (shows time passing).', 'Uses at least one growth fact from paragraph 4.', 'Connects size to age.'], lines: 3, q: `Explain why the author calls a saguaro "a living clock." Use at least one fact from the passage.`, hint: 'What does a clock tell you? What do a saguaro\'s height and arms tell you?', sol: 'Because saguaros grow slowly and at a known rate, their height and arms show how many years have passed — like a clock.' },
            ],
        },
        {
            title: 'Master of Disguise',
            text: `<p><span class="pn">1</span> The octopus is the ocean's master of disguise. In the blink of an eye, it can change its color to match sand, rocks or coral.</p>
<p><span class="pn">2</span> How does it do it? An octopus's skin is packed with thousands of tiny sacs of color. Muscles squeeze or stretch the sacs, and the skin can switch from red to white to brown in less than a second. Some octopuses can even change the texture of their skin, raising little bumps to look like seaweed or rough stone.</p>
<p><span class="pn">3</span> An octopus has no bones, so its body is as squishy as a water balloon. It can squeeze through any opening larger than its beak, the only hard part of its body. A large octopus can slip through a hole about the size of a quarter.</p>
<p><span class="pn">4</span> If a disguise doesn't work, the octopus has a backup plan. It squirts a cloud of dark ink into the water. The ink is a smoke screen that hides the octopus while it jets away.</p>
<p><span class="pn">5</span> Octopuses are also brainy. In aquariums, some have learned to unscrew jar lids to get the food inside. Others have slipped out of their tanks at night to explore. With three hearts, blue blood and eight clever arms, the octopus is one of the strangest and smartest animals in the sea.</p>`,
            qs: [
                { q: `"The octopus is the ocean's master of disguise" means the octopus —`, a: 'is very good at hiding by changing how it looks', w: ['wears costumes', 'is bad at hiding', 'is the boss of the other sea animals'], hint: 'What is a disguise? What is a master?', sol: 'A master is an expert, and a disguise changes how you look. The octopus is an expert at blending in.' },
                { q: `"In the blink of an eye" (paragraph 1) means —`, a: 'very quickly', w: ['only when it blinks', 'very slowly', 'only at night'], hint: 'How long does a blink take? Paragraph 2 gives a clue.', sol: 'The idiom means "almost instantly." Paragraph 2 says the color changes in less than a second.' },
                { q: `Why does the author say the octopus's body is "as squishy as a water balloon"?`, a: 'to help you picture a soft body with no bones', w: ['to show the octopus is full of drinking water', 'to show the octopus can pop', 'to show the octopus is round and red'], hint: 'What does the sentence say is missing from an octopus\'s body?', sol: 'A water balloon is soft and changes shape. The simile helps you picture a boneless body that can squeeze through holes.' },
                { q: `"The ink is a smoke screen" (paragraph 4) means —`, a: 'the ink hides the octopus, the way a cloud of smoke blocks the view', w: ['the octopus starts a fire', 'the ink is a TV screen', 'the ink is poisonous smoke'], hint: 'What can you see through thick smoke?', sol: 'A smoke screen blocks the view so something can escape. The dark ink does the same in water.' },
                { q: `Which sentence from the passage is literal (NOT figurative)?`, a: 'In aquariums, some have learned to unscrew jar lids.', w: ['The octopus is the ocean\'s master of disguise.', 'In the blink of an eye, it can change its color.', 'The ink is a smoke screen.'], hint: 'Which sentence tells something that really happened, in plain words?', sol: 'The jar-lid sentence reports a real event plainly. The others use a metaphor or an idiom.' },
                { open: 'The octopus is brainy because some have learned to unscrew jar lids to get food, and others have slipped out of their tanks at night to explore.', check: ['Gives two facts from paragraph 5.', 'Explains how they show intelligence.', 'Writes in complete sentences.'], lines: 3, q: `The author says octopuses are "brainy." Give TWO facts from the passage that support this.`, hint: 'Reread paragraph 5. What have octopuses learned to do?', sol: 'Unscrewing jar lids and escaping their tanks to explore both show problem-solving.' },
            ],
        },
        {
            title: 'Hawks Soar to Victory',
            text: `<p><span class="pn">1</span> The Riverside Hawks beat the Lakeview Lions on Saturday to win the city youth soccer championship, 3 to 2, in a game that came down to the wire.</p>
<p><span class="pn">2</span> The Lions came out roaring. Their striker, Ana Lopez, scored two goals in the first ten minutes, and the Hawks' fans fell as silent as a library. At halftime, Hawks coach Darnell Price told his players to keep their chins up. "We've climbed bigger mountains than this," he said.</p>
<p><span class="pn">3</span> The second half was a different story. Hawks midfielder Sam Okoro was everywhere at once, stealing passes and feeding the ball to his teammates. In the 52nd minute, he scored with a rocket from 25 yards out. Ten minutes later, defender Priya Nair headed in a corner kick to tie the game.</p>
<p><span class="pn">4</span> With one minute left, the score was 2 to 2, and both teams were running on empty. Then Hawks forward Leo Brandt broke free down the left side. He faked out a defender, and his shot curled into the top corner of the net. The Hawks' bench exploded with cheers.</p>
<p><span class="pn">5</span> "My heart was in my throat the whole second half," Brandt said after the game. "But we never gave up. We played as a team."</p>`,
            qs: [
                { q: `In paragraph 1, the game "came down to the wire." This means the game —`, a: 'was not decided until the very end', w: ['was played near electric wires', 'was an easy win', 'was canceled'], hint: 'When was the winning goal scored? Read paragraph 4.', sol: 'The idiom means the result was close until the last moment — the winning goal came with one minute left.' },
                { q: `"The Hawks' fans fell as silent as a library" means the fans —`, a: 'became very quiet', w: ['went to the library', 'cheered loudly', 'started reading books'], hint: 'How quiet is a library? What had just happened to their team?', sol: 'The simile shows the fans went quiet after the Lions scored two quick goals.' },
                { q: `"Sam Okoro was everywhere at once" is an example of —`, a: 'hyperbole', w: ['a simile', 'personification', 'a metaphor'], hint: 'Can a person really be in every place on the field at the same time?', sol: 'It is impossible, so it is an exaggeration (hyperbole). It means he ran all over the field and was involved in many plays.' },
                { q: `"He scored with a rocket from 25 yards out" means he scored with —`, a: 'a very hard, fast kick', w: ['a toy rocket', 'a slow, soft kick', 'a kick that missed the goal'], hint: 'How fast does a rocket go?', sol: 'The metaphor compares the shot to a rocket: it flew very fast and hard.' },
                { q: `"Both teams were running on empty" (paragraph 4) means both teams were —`, a: 'very tired', w: ['out of water bottles', 'full of energy', 'playing in an empty stadium'], hint: 'What happens to a car that is running on an empty gas tank? How long had they been playing?', sol: 'The idiom compares the tired players to a car almost out of gas.' },
                { open: 'Coach Price meant that the team had faced harder challenges before, so being behind 2 to 0 at halftime was a problem they could overcome.', check: ['Explains that "mountains" means challenges or problems.', 'Connects it to the game: the Hawks were losing 2 to 0 at halftime.', 'Writes in complete sentences.'], lines: 3, q: `At halftime, Coach Price said, "We've climbed bigger mountains than this." What did he mean? Use what was happening in the game.`, hint: 'There are no real mountains. What was the "mountain" the team faced at halftime?', sol: 'The "mountain" is the 2–0 deficit. He reminded the team they had beaten harder challenges before.' },
            ],
        },
        {
            title: 'Wilma Rudolph: Born to Run',
            text: `<p><span class="pn">1</span> When Wilma Rudolph was born in Tennessee in 1940, no one would have guessed that she would one day be called the fastest woman in the world. She was tiny and often sick. When she was four, she caught polio, a disease that left her left leg weak and twisted. Doctors said she might never walk normally.</p>
<p><span class="pn">2</span> Wilma's family refused to give up. Every week, her mother rode the bus with her about 50 miles to a hospital in Nashville for treatment. At home, her brothers and sisters took turns rubbing her weak leg. Wilma wore a heavy metal brace, but inside, she had a will of iron.</p>
<p><span class="pn">3</span> By age twelve, Wilma was walking without the brace. She joined her school's basketball team and later ran track. On the track, she was lightning. Her long legs ate up the ground with every stride.</p>
<p><span class="pn">4</span> In 1960, Wilma traveled to the Olympic Games in Rome, Italy. She won three gold medals — in the 100-meter dash, the 200-meter dash and the relay. She was the first American woman to win three gold medals in track and field at a single Olympics. Newspapers around the world sang her praises.</p>
<p><span class="pn">5</span> Wilma used her fame to help others. When her hometown planned a parade for her, she said she would come only if everyone, Black and white, could celebrate together. Later she became a teacher and coach, showing young people that a rough start does not have to decide how the race ends.</p>`,
            qs: [
                { q: `"Inside, she had a will of iron" (paragraph 2) means Wilma —`, a: 'was very determined and did not give up', w: ['had a brace made of iron', 'gave up easily', 'wrote a will'], hint: 'Iron is very strong. What does "will" mean when we talk about wanting to do something?', sol: 'This metaphor means her determination was as strong as iron, even when her body was weak.' },
                { q: `"On the track, she was lightning" means Wilma —`, a: 'ran extremely fast', w: ['ran only during storms', 'was dangerous to touch', 'ran slowly but steadily'], hint: 'How fast is lightning?', sol: 'The metaphor compares her speed to lightning, which is incredibly fast.' },
                { q: `"Her long legs ate up the ground with every stride" means she —`, a: 'covered a lot of distance with each step', w: ['tripped often', 'dug holes in the track', 'took tiny steps'], hint: 'When you "eat up" something, you get through a lot of it quickly.', sol: 'Her long strides covered the track quickly, as if swallowing big pieces of it.' },
                { q: `"Newspapers around the world sang her praises" means newspapers —`, a: 'wrote many good things about her', w: ['sang songs on the radio', 'criticized her', 'ignored her'], hint: 'Praise means saying good things about someone.', sol: 'To "sing someone\'s praises" is an idiom for praising them a lot.' },
                { q: `Which statement from the passage is literal (NOT figurative)?`, a: 'She won three gold medals.', w: ['She was lightning.', 'She had a will of iron.', 'Newspapers sang her praises.'], hint: 'Which one is a plain fact you could check in a record book?', sol: 'Winning three gold medals is a fact. The others are metaphors or idioms.' },
                { open: 'It means that how your life starts does not decide how it turns out. Wilma started out sick and wearing a leg brace, but she became an Olympic champion.', check: ['Explains the figurative meaning ("race" = life, "rough start" = a hard beginning).', 'Uses details from Wilma\'s life (polio, brace → three gold medals).', 'Writes in complete sentences.'], lines: 3, q: `The last sentence says "a rough start does not have to decide how the race ends." What does this mean about Wilma's life? Use details.`, hint: 'The "race" here is not only a track race. How did Wilma\'s life begin, and how did it turn out?', sol: 'The race stands for life. Wilma began weak and sick but ended as a champion, so a hard start does not decide the ending.' },
            ],
        },
        {
            title: 'Four Floors of the Rain Forest',
            text: `<p><span class="pn">1</span> A tropical rain forest is like a green apartment building with four floors. Each floor, or layer, is home to different plants and animals.</p>
<p><span class="pn">2</span> The top floor is the emergent layer. Here, a few giant trees poke their heads above everything else, some reaching 200 feet. Eagles and butterflies live up here, where the sun beats down and the wind blows hard.</p>
<p><span class="pn">3</span> Just below is the canopy. The leaves and branches of most trees knit together into a thick green roof. The canopy is the busiest floor in the building. Monkeys, toucans, tree frogs and sloths spend nearly their whole lives up here.</p>
<p><span class="pn">4</span> Beneath the canopy is the understory. Because the roof above blocks most of the sunlight, the understory is shady and still. Many plants here have huge leaves that work like satellite dishes, catching every bit of light that sneaks through. Jaguars and snakes rest on branches here.</p>
<p><span class="pn">5</span> The bottom floor is the forest floor. Only about two percent of the sunlight reaches it, so it is as dark as dusk even at noon. Fallen leaves rot quickly in the warm, damp air, and an army of ants, termites and fungi turns them into food for the trees.</p>`,
            qs: [
                { q: `The whole passage compares the rain forest to —`, a: 'an apartment building with four floors', w: ['a satellite dish', 'an army', 'a dark cave'], hint: 'Read paragraph 1 and notice the word "floor" in every paragraph.', sol: 'The rain forest is "like a green apartment building with four floors," and each layer is a "floor."' },
                { q: `"A few giant trees poke their heads above everything else" (paragraph 2) is an example of —`, a: 'personification', w: ['a simile', 'hyperbole', 'an idiom'], hint: 'Do trees have heads? Can they poke them up?', sol: 'Giving trees heads and a human action makes it personification.' },
                { q: `The branches "knit together into a thick green roof." This means —`, a: 'the branches grow so close together that they cover the forest like a roof', w: ['animals knit the leaves together', 'there are big gaps between the trees', 'the leaves are made of yarn'], hint: 'Picture knitting: the yarn loops tightly together. What does a roof do?', sol: 'The branches weave together so tightly they block the sky, like a roof over the lower floors.' },
                { q: `Leaves in the understory "work like satellite dishes" because they —`, a: 'are big and catch as much light as they can', w: ['pick up TV signals', 'are made of metal', 'are round and tiny'], hint: 'What does a satellite dish catch? What do these leaves need?', sol: 'A dish is wide so it can catch signals. The huge leaves are wide so they can catch the little light that gets through.' },
                { q: `"As dark as dusk even at noon" tells you that the forest floor —`, a: 'gets very little light', w: ['is dark only at night', 'is bright and sunny', 'has no plants or animals'], hint: 'What fact appears in the same sentence?', sol: 'Only about two percent of the sunlight reaches the floor, so even at midday it is as dim as evening.' },
                { open: 'The word "army" suggests there are huge numbers of ants, termites and fungi, and that they work together like soldiers to break down the fallen leaves.', check: ['Explains that an army is very large.', 'Explains that an army works together on a job.', 'Connects it to breaking down fallen leaves.'], lines: 2, q: `In paragraph 5, the author writes about "an army of ants, termites and fungi." What does the word <b>army</b> suggest about them?`, hint: 'Think about two things that are true of an army.', sol: '"Army" suggests a huge group working together toward one job — recycling the fallen leaves.' },
            ],
        },
        {
            title: 'Small but Mighty',
            text: `<p><span class="pn">1</span> Ants may be tiny, but they are the weightlifting champions of the insect world. Many kinds of ants can carry objects 10 to 50 times heavier than their own bodies. If a kid were that strong, they could lift a small car.</p>
<p><span class="pn">2</span> Ants live in groups called colonies, and a colony works like a well-run city. Some ants dig tunnels and build rooms. Some care for the eggs. Others go out to find food. The queen's job is to lay eggs.</p>
<p><span class="pn">3</span> How do thousands of ants work together without talking? They use chemicals. When a scout ant finds food, it leaves an invisible scent trail on its way home. Other ants follow the trail like hikers following signs on a path. The more ants use the trail, the stronger the scent becomes.</p>
<p><span class="pn">4</span> Some ants are amazing builders. Weaver ants in Asia and Australia make nests by gluing leaves together with silk made by their young. The ants form living chains, holding on to each other to pull the edges of leaves close together.</p>
<p><span class="pn">5</span> Next time you see a line of ants crossing the sidewalk, stop and watch. That little parade is a busy highway of workers, each one doing its part for the colony.</p>`,
            qs: [
                { q: `"They are the weightlifting champions of the insect world" means ants —`, a: 'are very strong for their size', w: ['lift weights at a gym', 'are the biggest insects', 'are weak'], hint: 'Read the fact in the next sentence.', sol: 'This metaphor means ants are amazingly strong: they can carry 10 to 50 times their own weight.' },
                { q: `"A colony works like a well-run city" is an example of —`, a: 'a simile', w: ['a metaphor', 'hyperbole', 'an idiom'], hint: 'Look for like or as.', sol: 'It compares a colony to a city using <b>like</b>, so it is a simile.' },
                { q: `The ants follow the trail "like hikers following signs on a path." What does this comparison help explain?`, a: 'The scent trail shows the ants which way to go.', w: ['Ants carry maps.', 'Ants go hiking on weekends.', 'Ants get lost easily.'], hint: 'What do trail signs do for hikers?', sol: 'Trail signs point hikers the right way; the scent trail guides ants to the food.' },
                { q: `"That little parade is a busy highway of workers" (paragraph 5) means —`, a: 'many ants travel along the same path doing their jobs', w: ['ants march in a real parade with music', 'ants build roads for cars', 'the ants are standing still'], hint: 'What moves along a busy highway?', sol: 'The metaphor compares the line of ants to traffic on a highway — lots of workers moving along one route.' },
                { q: `Which of these is a plain fact from the passage, NOT figurative language?`, a: 'Weaver ants glue leaves together with silk made by their young.', w: ['Ants are the weightlifting champions of the insect world.', 'That little parade is a busy highway of workers.', 'A colony works like a well-run city.'], hint: 'Which one has no comparison at all?', sol: 'The weaver-ant sentence states what really happens. The others compare ants to champions, a highway or a city.' },
                { open: 'The author includes it to help readers understand how strong ants are. Imagining a kid lifting a car makes the fact "10 to 50 times their weight" easy to picture.', check: ['Says the comparison helps readers understand ant strength.', 'Mentions the fact about 10 to 50 times their body weight.', 'Writes in complete sentences.'], lines: 3, q: `Why does the author include the sentence "If a kid were that strong, they could lift a small car"?`, hint: 'Is it easy to picture "50 times your own weight"? How does the car help?', sol: 'Comparing ant strength to a human-sized example makes a hard-to-imagine number easy to picture.' },
            ],
        },
        {
            title: 'Ship of the Desert',
            text: `<p><span class="pn">1</span> For thousands of years, people have called the camel "the ship of the desert." A ship carries cargo across the sea, and a camel carries heavy loads across hundreds of miles of hot, dry sand.</p>
<p><span class="pn">2</span> A camel's body is a toolbox full of desert tricks. Its hump does not hold water, as many people think. It stores fat, which the camel can use for energy when food is hard to find. When a thirsty camel does find water, it can drink about 30 gallons in about 13 minutes.</p>
<p><span class="pn">3</span> Camels are built for sandstorms. They have two rows of long eyelashes that work like windshield wipers, brushing sand away from their eyes. They can close their nostrils to keep sand out. Their wide, padded feet act like snowshoes, spreading out their weight so they do not sink into soft sand.</p>
<p><span class="pn">4</span> A camel also handles heat well. Its thick fur shades its skin from the blazing sun. Its body temperature can rise several degrees during the day before it starts to sweat, which helps it save precious water.</p>
<p><span class="pn">5</span> Camels have a reputation for being grumpy. They groan, grumble and sometimes spit when they are annoyed. (The "spit" is actually mostly juice from their stomachs!) But to the people who travel and trade with them, camels are worth their weight in gold.</p>`,
            qs: [
                { q: `Why do people call the camel "the ship of the desert"?`, a: 'It carries heavy loads across the desert the way a ship carries cargo across the sea.', w: ['It can float on water.', 'It is shaped like a boat.', 'It was brought to the desert on a ship.'], hint: 'Read paragraph 1. What does a ship do? What does a camel do?', sol: 'The metaphor compares the two jobs: a ship carries cargo over water, and a camel carries loads over sand.' },
                { q: `"A camel's body is a toolbox full of desert tricks" (paragraph 2) means —`, a: 'a camel\'s body has many special features that help it survive in the desert', w: ['camels carry tools for people', 'camels can do magic tricks', 'camels cannot live in the desert'], hint: 'What is inside a toolbox? Read the rest of the passage. What helpful "tools" does a camel have?', sol: 'A toolbox holds many useful tools. The camel\'s hump, eyelashes, nostrils and feet are all "tools" for desert life.' },
                { q: `The eyelashes "work like windshield wipers." What does this comparison help you understand?`, a: 'The eyelashes brush sand away so the camel can see.', w: ['The eyelashes are made of rubber.', 'The eyelashes squirt water.', 'The camel blinks only when it rains.'], hint: 'What do windshield wipers do for a driver? Read the rest of the sentence.', sol: 'Wipers sweep rain off a windshield so the driver can see. The eyelashes sweep sand away from the camel\'s eyes.' },
                { q: `Which sentence from the passage is literal (NOT figurative)?`, a: 'It stores fat, which the camel can use for energy when food is hard to find.', w: ['A camel\'s body is a toolbox full of desert tricks.', 'Their wide, padded feet act like snowshoes.', 'Camels are worth their weight in gold.'], hint: 'Which sentence is a plain fact with no comparison?', sol: 'The sentence about fat is a plain science fact. The others compare the camel to a toolbox, snowshoes or gold.' },
                { q: `"Camels are worth their weight in gold" (paragraph 5) means —`, a: 'camels are very valuable and useful', w: ['camels are made of gold', 'camels are cheap and useless', 'people pay camels in gold coins'], hint: 'Think about how much a camel-sized pile of gold would be worth. Is this meant word for word?', sol: 'This idiom means "extremely valuable." Camels are so useful to desert travelers that they are worth a fortune to them.' },
                { open: 'Snowshoes are wide, so they spread out a person\'s weight and keep them from sinking into deep snow. A camel\'s wide, padded feet spread out its weight in the same way, so it does not sink into soft sand.', check: ['Explains what snowshoes do (spread out weight so you do not sink).', 'Uses the detail from paragraph 3 (wide, padded feet; soft sand).', 'Connects the two clearly.'], lines: 3, q: `The author says a camel's feet "act like snowshoes." Explain how they are alike. Use a detail from paragraph 3.`, hint: 'What do snowshoes stop you from doing in deep snow? What could happen to a camel in soft sand?', sol: 'Both are wide and spread out weight, so snowshoes keep you on top of the snow and a camel\'s feet keep it on top of the sand.' },
            ],
        },
        {
            title: 'A Home Among the Stars',
            text: `<p><span class="pn">1</span> About 250 miles above Earth, the International Space Station circles our planet. It travels about 17,500 miles per hour — fast enough to go all the way around Earth in about 90 minutes. That means the astronauts on board see about 16 sunrises and 16 sunsets every day.</p>
<p><span class="pn">2</span> The station is a beehive of science, about as long as a football field. Astronauts from many countries live and work there for months at a time. They do experiments that cannot be done on Earth, such as growing plants and crystals in near-zero gravity.</p>
<p><span class="pn">3</span> Life without gravity turns everyday jobs upside down. Water does not pour from a cup; it floats in wobbly balls like jelly. Astronauts sleep in sleeping bags strapped to the wall so they do not drift around. To brush their teeth, they swallow the toothpaste or spit it into a towel.</p>
<p><span class="pn">4</span> Exercise is a must. In space, muscles and bones do not have to work to hold the body up, so they slowly get weaker. To stay strong, astronauts work out about two hours every day on special treadmills, bikes and lifting machines.</p>
<p><span class="pn">5</span> When astronauts look out the window, many say Earth is a blue marble glowing in the darkness. They say the view changes how they think about our planet. From up there, they cannot see any borders between countries — just one small, beautiful home that everyone shares.</p>`,
            qs: [
                { q: `"The station is a beehive of science" (paragraph 2) means the station is —`, a: 'a busy place where many people do science work', w: ['a home for bees', 'shaped like a beehive', 'a quiet place where nobody works'], hint: 'What is a beehive like inside? Read the rest of paragraph 2.', sol: 'A beehive is crowded with bees busy at their jobs. The metaphor shows the station is full of people busy with experiments.' },
                { q: `"Life without gravity turns everyday jobs upside down" (paragraph 3) means —`, a: 'everyday jobs must be done in new and different ways', w: ['astronauts always stand on their heads', 'everyday jobs are the same as on Earth', 'astronauts do not have any jobs'], hint: 'Read the examples that follow: drinking water, sleeping, brushing teeth.', sol: 'To "turn something upside down" means to change it completely. Drinking, sleeping and brushing teeth all work differently in space.' },
                { q: `"It floats in wobbly balls like jelly" (paragraph 3) is —`, a: 'a simile', w: ['a metaphor', 'an idiom', 'hyperbole'], hint: 'Look for the word <b>like</b> or <b>as</b>.', sol: 'It compares floating water to jelly using <b>like</b>, so it is a simile. Both are wobbly and jiggly.' },
                { q: `"Earth is a blue marble glowing in the darkness" (paragraph 5) helps you picture Earth as —`, a: 'a small, round, shining blue ball', w: ['a toy that astronauts play with', 'a dark and empty place', 'a planet made of marble stone'], hint: 'Picture a glass marble. What shape and size is it? What color is Earth from space?', sol: 'From far away, Earth looks small, round and shiny blue, like a glass marble against black space.' },
                { q: `Which sentence from the passage is literal (NOT figurative)?`, a: 'To stay strong, astronauts work out about two hours every day.', w: ['The station is a beehive of science.', 'Earth is a blue marble glowing in the darkness.', 'Life without gravity turns everyday jobs upside down.'], hint: 'Which sentence is a plain fact with no comparison?', sol: 'The exercise sentence states a plain fact. The others compare the station to a beehive, Earth to a marble, or use an idiom.' },
                { open: 'No, it is not hyperbole. It is a true fact. The station goes around Earth about every 90 minutes, and a day has 24 hours (1,440 minutes). 1,440 ÷ 90 = 16, so the astronauts pass from night into day about 16 times.', check: ['Says it is a true fact, not hyperbole.', 'Uses the fact that the station circles Earth about every 90 minutes.', 'Explains how that adds up to about 16 sunrises in 24 hours.'], lines: 3, q: `"The astronauts see about 16 sunrises every day" sounds like hyperbole. Is it? Explain, using a fact from paragraph 1.`, hint: 'Hyperbole cannot be true. How long does one trip around Earth take? How many of those fit in 24 hours?', sol: 'It is a real fact, not an exaggeration: one orbit takes about 90 minutes, and 24 hours ÷ 90 minutes = 16 orbits, so 16 sunrises.' },
            ],
        },
    ];

    // ── Item builders ──
    const lc = t => t.toLowerCase();
    const be = topic => /(s|geese)$/.test(topic) ? 'are' : 'is';   // the topics that end in s are all plurals
    /** Pick a bank row so every answer (column k) is equally likely, whatever the bank's mix. */
    const pickBy = (rng, bank, k) => { const v = rng.pick([...new Set(bank.map(r => r[k]))]); return rng.pick(bank.filter(r => r[k] === v)); };
    const anT = t => t === 'Personification' ? 'an example of personification' : (/^[aeiou]/i.test(t) ? 'an' : 'a') + ' ' + lc(t);
    const box = html => `<div style="margin:6px 0 4px 14px;padding:4px 10px;border-left:3px solid #ced4da;font-family:Georgia,serif">${html}</div>`;
    const RM_WHY = {
        Simile: 'it compares two different things using like or as',
        Metaphor: 'it says one thing is a different thing',
        Personification: 'it gives a human action or feeling to something that is not a person',
        Hyperbole: 'it exaggerates so much that it could never really be true',
    };
    const MEAN_HINT = {
        Simile: 'Name the two things compared. How are they alike?',
        Metaphor: 'What is being called something else? What do the two things have in common?',
        Personification: 'This thing cannot really act like a person. What is it really doing?',
        Hyperbole: 'This cannot really be true. What point is the speaker making by exaggerating?',
    };

    LA.register({
        course: 'reading',
        id: 11,
        goals: [
            'Tell <b>literal</b> language (it means exactly what it says) from <b>figurative</b> language (it paints a picture).',
            'Spot and name <b>similes, metaphors, personification, hyperbole and idioms</b> — and not be fooled by every "like."',
            'Explain what a figure of speech <b>really means</b>, which two things are compared, and why the author used it.',
            'Notice imagery and mood in poems and stories, and write figures of speech of your own.',
        ],
        reminder: 'Simile = like/as · Metaphor = "is" another thing · Personification = a thing acts human · Hyperbole = huge exaggeration · Idiom = a saying that means something else. Always ask: what does it REALLY mean?',
        tutorial: [
            {
                h: 'Literal or figurative?',
                html: `<p><b>Literal</b> language means exactly what the words say. <b>Figurative</b> language uses words in an unusual way to paint a picture in the reader's mind. It is not meant to be taken word for word.</p>
                    <div class="la-cols"><div><h4>Literal</h4><p>It was very cold outside.</p><p>The frog jumped into the pond.</p></div>
                    <div><h4>Figurative</h4><p>It was so cold our words <span class="hl2">froze in the air</span>.</p><p>My heart <span class="hl2">jumped into my throat</span>.</p></div></div>
                    <div class="la-key">Ask: <b>"Could this really, truly happen the way the words say?"</b> If not, the author is probably using figurative language — and you need to figure out what it <b>really</b> means.</div>
                    <p>Why do authors use it? Figurative language helps readers <b>see, hear and feel</b> things, makes writing fun, and says a lot in a few words. "The kitchen was an oven" tells you more than "the kitchen was hot."</p>`,
            },
            {
                h: 'Similes: comparing with like or as',
                html: `<p>A <b>simile</b> compares two <b>different</b> kinds of things using the word <b>like</b> or <b>as</b>.</p>
                    <div class="la-rule">The lake was <span class="hl1">as smooth as</span> <span class="hl3">glass</span>. &nbsp;|&nbsp; Leo swam <span class="hl1">like</span> <span class="hl3">a fish</span>.</div>
                    <p>To understand a simile, answer three questions:</p>
                    <table><tr><th>Simile</th><th>What is described?</th><th>Compared to…</th><th>How are they alike?</th></tr>
                    <tr><td>Her braid swung like a pendulum.</td><td>her braid</td><td>a pendulum</td><td>both swing back and forth</td></tr>
                    <tr><td>The fog was as thick as pea soup.</td><td>the fog</td><td>pea soup</td><td>both are thick and hard to see through</td></tr></table>
                    <div class="la-warn"><b>The "like" trap!</b> Not every <i>like</i> or <i>as</i> makes a simile.
                    <ul><li><i>I <b>like</b> pizza.</i> — like means "enjoy." No comparison.</li>
                    <li><i>Fruits <b>like</b> apples and pears…</i> — like means "such as." It gives examples.</li>
                    <li><i>My sister is <b>as</b> tall <b>as</b> my mom.</i> — two people, the same kind of thing. That is a plain, literal comparison.</li></ul>
                    A simile must compare two things that are <b>different kinds of things</b> (a voice and honey, a runner and a rocket).</div>`,
            },
            {
                h: 'Metaphors: saying one thing IS another',
                html: `<p>A <b>metaphor</b> also compares two different things, but it does <b>not</b> use like or as. It says one thing <b>is</b> another.</p>
                    <div class="la-rule">The classroom <b>was</b> a beehive. &nbsp;|&nbsp; Ms. Patel <b>is</b> a walking encyclopedia.</div>
                    <table><tr><th>Simile</th><th>Metaphor</th></tr>
                    <tr><td>The moon was <b>like</b> a silver coin.</td><td>The moon <b>was</b> a silver coin.</td></tr>
                    <tr><td>The snow was <b>like</b> a blanket.</td><td>A blanket of snow covered the yard.</td></tr></table>
                    <p>The classroom was not really full of bees! The metaphor means it was <b>busy and buzzing with noise</b>. Always look for the quality the two things share.</p>
                    <div class="la-tip"><b>Extended metaphor:</b> sometimes a whole poem or passage keeps one comparison going — a city that is a sleeping giant with golden eyes, a rumbling heart and folded arms. Find the first comparison, then notice how each detail fits it.</div>
                    <div class="la-warn">A metaphor does not always use <i>is</i>. "He scored with <b>a rocket</b> from 25 yards out" compares a kick to a rocket, and "a <b>blanket</b> of snow" or "a <b>sea</b> of faces" hide the comparison inside a phrase.</div>`,
            },
            {
                h: 'Personification: things that act like people',
                html: `<p><b>Personification</b> gives a human action, feeling or quality to something that is <b>not a person</b> — an object, an animal, the weather, an idea.</p>
                    <div class="la-chips"><span>the wind <b>whispered</b></span><span>the floorboards <b>groaned</b></span><span>the sun <b>smiled</b></span><span>the stubborn jar lid <b>refused</b></span><span>the leaves <b>danced</b></span></div>
                    <p><b>Two questions:</b> (1) Can this thing really do that? (2) What is it <b>really</b> doing?</p>
                    <table><tr><th>Personification</th><th>What really happens</th></tr>
                    <tr><td>The toaster cleared its throat.</td><td>It clicked just before the toast popped up.</td></tr>
                    <tr><td>The waves raced each other to the shore.</td><td>Waves rolled in quickly, one after another.</td></tr>
                    <tr><td>Thunder grumbled in the distance.</td><td>Far-away thunder made a low rumble.</td></tr></table>
                    <div class="la-warn">A real sound is not personification. A teapot really <b>whistles</b> (literal); a teapot that <b>sings</b> is personification.</div>`,
            },
            {
                h: 'Hyperbole: exaggerating to make a point',
                html: `<p><b>Hyperbole</b> (say it: hy-PER-buh-lee) is an exaggeration so big that it <b>cannot be true</b>. Nobody is meant to believe it — it makes a point and is often funny.</p>
                    <table><tr><th>Hyperbole</th><th>What it really means</th></tr>
                    <tr><td>This backpack weighs a ton!</td><td>It is very heavy.</td></tr>
                    <tr><td>I've told you a million times.</td><td>I have told you many times.</td></tr>
                    <tr><td>We waited in line forever.</td><td>We waited a very long time.</td></tr></table>
                    <div class="la-warn"><b>Amazing ≠ exaggerated.</b> "A lightning bolt is about five times hotter than the surface of the sun" sounds impossible, but it is a real <b>fact</b>. Hyperbole is something that could never really be true.</div>
                    <div class="la-tip">Hyperbole and similes can team up: "as big as a house." If a question gives you both choices, look for the clue word: <i>like/as</i> → simile.</div>
                    <p><b>Hyperbole or idiom?</b> Both can sound impossible. Ask what the words are about:</p>
                    <div class="la-cols"><div><h4>Hyperbole</h4><p>The words make sense; they are just <b>far too big</b>. <i>This backpack weighs a ton</i> is about weight, only stretched.</p></div>
                    <div><h4>Idiom</h4><p>The words paint a <b>different picture</b> from the meaning. <i>Raining cats and dogs</i> has nothing to do with pets; you have to know the saying.</p></div></div>`,
            },
            {
                h: 'Idioms: sayings you have to learn',
                html: `<p>An <b>idiom</b> is a saying whose meaning is different from the meanings of its words. You cannot work it out word by word — you learn it, or you use <b>context clues</b>.</p>
                    <table><tr><th>Idiom</th><th>Meaning</th></tr>
                    <tr><td>a piece of cake</td><td>very easy</td></tr>
                    <tr><td>spill the beans</td><td>tell a secret</td></tr>
                    <tr><td>get cold feet</td><td>become too nervous to do something</td></tr>
                    <tr><td>hit the hay</td><td>go to bed</td></tr>
                    <tr><td>under the weather</td><td>sick</td></tr>
                    <tr><td>break the ice</td><td>help people feel less shy</td></tr></table>
                    <div class="la-key">Stuck on an idiom? Read the sentences <b>around</b> it. "Diego got cold feet. 'I can't do it,' he said." The next sentence tells you he is too nervous.</div>
                    <div class="la-warn">The classic mistake is the <b>literal</b> answer. "It's raining cats and dogs" is never about animals falling from the sky — it means raining very hard.</div>`,
            },
            {
                h: 'Imagery and mood',
                html: `<p><b>Imagery</b> is language that appeals to the five senses. Authors use it so you can almost see, hear, touch, taste or smell the scene.</p>
                    <table><tr><th>Sense</th><th>Example</th></tr>
                    <tr><td>Sight</td><td>Orange and purple streaks glowed across the sky.</td></tr>
                    <tr><td>Hearing</td><td>Thunder boomed and rattled the windows.</td></tr>
                    <tr><td>Touch</td><td>The pine needles prickled my bare feet.</td></tr>
                    <tr><td>Taste</td><td>The lemonade was so sour my lips puckered.</td></tr>
                    <tr><td>Smell</td><td>Cinnamon rolls filled the house with a warm, spicy scent.</td></tr></table>
                    <p>The <b>mood</b> is the feeling a poem or story gives you: peaceful, joyful, lonely, tense, silly… Find the mood by collecting the author's word choices: <i>still, hushed, slowly</i> → peaceful; <i>Hooray!, race, shout</i> → joyful.</p>
                    <div class="la-model">The wind howls, the shutters shake,<br>The floorboards creak, I lie awake.</div>
                    <p>Collect the clues: <i>howls</i>, <i>shake</i>, <i>creak</i>, <i>lie awake</i>. Loud, restless sounds and a character who cannot sleep add up to a <b>tense, uneasy</b> mood, not a peaceful one.</p>
                    <div class="la-warn">The mood is the feeling of the <b>whole</b> poem. Don't pick a choice because one word matches; check that most of the clues point the same way. Some poems change mood partway through (spooky, then funny), so read to the very end.</div>`,
            },
            {
                h: 'Putting it together: Spot it · Name it · Explain it',
                html: `<ol><li><b>Spot it.</b> Ask "Could this really be true, word for word?" If not, it is figurative.</li>
                    <li><b>Name it.</b> Check in this order:
                        <ul><li>like / as comparing two different things → <b>simile</b></li>
                        <li>says one thing <b>is</b> another → <b>metaphor</b></li>
                        <li>a non-human doing a human action → <b>personification</b></li>
                        <li>a well-known saying whose words paint a different picture from what it means (<i>raining cats and dogs</i> = raining hard) → <b>idiom</b></li>
                        <li>a real quality stretched far past the truth (<i>weighs a ton</i> = very heavy) → <b>hyperbole</b></li></ul></li>
                    <li><b>Explain it.</b> Say what it <b>really means</b> in plain words, and why the author chose it (to help you picture, feel, or laugh).</li></ol>
                    <div class="la-tip"><b>Memory trick:</b> <i><b>S</b>ome <b>M</b>ice <b>P</b>lay <b>H</b>ide-and-seek <b>I</b>ndoors</i> — Simile, Metaphor, Personification, Hyperbole, Idiom.</div>
                    <div class="la-model">Sample answer: "<i>The cafeteria was a roaring ocean of voices</i>" is a <b>metaphor</b>. It compares the cafeteria to an ocean. It really means the room was very loud and crowded, which helps us feel how lost Aisha felt.</div>`,
            },
        ],
        summary: [
            { topic: 'Comparisons', points: ['Simile: like/as + two different things (swam like a fish)', 'Metaphor: one thing IS another (the moon was a coin)', 'Not every "like" is a simile: I like pizza'] },
            { topic: 'Personification', points: ['A thing, animal or idea acts human (the wind whispered)', 'Ask: what is it REALLY doing?'] },
            { topic: 'Hyperbole & idioms', points: ['Hyperbole: impossible exaggeration (weighs a ton)', 'Amazing facts are not hyperbole', 'Idiom: a saying with a hidden meaning (a piece of cake = easy)'] },
            { topic: 'Explain it', points: ['Say the real meaning in plain words', 'Name the two things compared and how they are alike', 'Imagery = the five senses; mood = the feeling'] },
        ],
        examples: [
            { title: 'Name the type', q: 'What kind of figurative language is this? "My old sneakers sighed with relief when I finally took them off."', steps: ['Could this really happen word for word? Sneakers cannot sigh or feel relief.', 'There is no like or as, and the sneakers are not said to BE something else.', 'A thing (sneakers) is given a human action and feeling (sighing with relief) → personification.'], answer: '<b>Personification</b>. It really means the shoes were worn out after a long day, and taking them off felt good.' },
            { title: 'Is it a simile?', q: 'Is this a simile? "Games like tag and hide-and-seek are fun at recess."', steps: ['It has the word <i>like</i>… but what does <i>like</i> mean here?', 'Try swapping in "such as": "Games <b>such as</b> tag and hide-and-seek…" It still makes sense, so <i>like</i> is giving examples.', 'Nothing is being compared to a different kind of thing.'], answer: '<b>No</b>, it is not a simile. Compare: "Recess was <b>like</b> a three-ring circus" IS a simile.' },
            { title: 'What does it really mean?', q: '"My little brother\'s sneezes could knock over a tree." What does this really mean?', steps: ['Could a sneeze really knock over a tree? No, so it is not meant word for word.', 'It stretches a real quality (how strong his sneezes are) far past the truth → hyperbole.', 'Say the point in plain words.'], answer: 'His sneezes are <b>very loud and strong</b>.' },
            { title: 'What is compared?', q: '"The full moon was a giant night-light over our tent." What two things are compared, and how are they alike?', steps: ['Find what is being described: the full moon.', 'Find what it is said to BE: a night-light (a metaphor, because there is no like or as).', 'Think of the shared quality: both glow softly in the dark so you are not in total darkness.'], answer: '<b>The moon ↔ a night-light</b>: both give a soft glow in the dark.' },
            { title: 'Idiom from context', q: '"Mia studied her spelling words every night, so the test was <u>smooth sailing</u>." What does <i>smooth sailing</i> mean?', steps: ['There is no boat, so the words are not literal. It is an idiom.', 'Use the context: Mia studied <b>every night</b>, and the word <i>so</i> tells you the test went the way studying makes it go.', 'Picture the saying too: a boat on calm water glides along with no trouble.'], answer: '<b>Easy, with no problems</b>.' },
            { title: 'Find it in a paragraph', passage: '<p>Our class took a field trip to the apple orchard. We rode a wagon out to the trees and filled our bags. The farmer showed us how to twist each apple off its branch. By lunchtime, my bag was so heavy that my arms stretched down to my knees. Before the bus came, we each ate a warm cider doughnut.</p>', q: 'Which phrase is a hyperbole?', steps: ['Test each sentence: could it really be true, word for word?', 'A wagon ride, twisting apples off branches, eating a doughnut — all could really happen.', 'Arms stretching down to your knees is impossible → that is the exaggeration.'], answer: '<b>"my arms stretched down to my knees"</b> — it means the bag was very heavy.' },
            { title: 'Write your own', q: 'Write a metaphor about a rainy day.', steps: ['Pick one part to describe: the rain clouds over town.', 'Think of a different thing that shares a quality: clouds cover everything and make it gray, like a heavy blanket.', 'Say the clouds ARE that thing. Leave out like and as, or it becomes a simile.'], answer: '<i>The clouds were <b>a soggy gray blanket</b> over our town.</i>' },
        ],
        practice: [
            {
                id: 'name-type', name: 'Name the figurative language', level: 1,
                directions: 'Which kind of figurative language is in each sentence? Circle the letter.',
                gen: rng => (([s, t, clue]) => ({
                    q: s, ans: LA.mc(null, t, TYPES, { keepOrder: true, inline: true }),
                    hint: TYPE_HINT,
                    sol: `"<i>${clue}</i>" ${WHY[t]}`,
                }))(pickBy(rng, NAME, 1)),
            },
            {
                id: 'simile-check', name: 'Simile or not? (the "like" trap)', level: 1,
                directions: 'Is the sentence a simile? Circle Yes or No.',
                gen: rng => (([s, a, why]) => ({
                    q: `Is this sentence a simile? "${s}"`, ans: LA.choice2(a, ['Yes', 'No']),
                    hint: 'Two tests: Is <i>like</i> or <i>as</i> used to compare? Are the two things DIFFERENT kinds of things?',
                    sol: why,
                }))(pickBy(rng, LIKE, 1)),
            },
            {
                id: 'literal-figurative', name: 'Literal or figurative?', level: 1,
                directions: 'Is each sentence literal (it means exactly what it says) or figurative? Circle one.',
                gen: rng => (([s, a, why]) => ({
                    q: s, ans: LA.choice2(a, ['Literal', 'Figurative']),
                    hint: 'Could this really happen exactly the way the words say?',
                    sol: why,
                }))(pickBy(rng, LIT, 1)),
            },
            {
                id: 'real-meaning', name: 'What does it really mean?', level: 2,
                directions: 'Read the sentence. Choose what the underlined words really mean.',
                gen: LA.fromBank(REAL_MC, (r, rng) => ({
                    q: `${r.s}<br>What do the underlined words really mean?`,
                    ans: LA.mc(rng, r.m, r.w),
                    hint: MEAN_HINT[r.t],
                    sol: `"<i>${r.s.match(/<u>(.*?)<\/u>/)[1]}</i>" is ${anT(r.t)}: ${RM_WHY[r.t]}, so it is not meant word for word. It really means: <b>${r.m}</b>`,
                })),
            },
            {
                id: 'idiom-meaning', name: 'Idiom meanings', level: 2,
                directions: 'Choose the meaning of the underlined idiom. Use the rest of the sentence as a clue.',
                gen: LA.fromBank(IDIOM, ([s, m, w, why], rng) => ({
                    q: `${s}<br>The underlined idiom means —`,
                    ans: LA.mc(rng, m, w),
                    hint: 'Do not read it word for word. What would make sense in this sentence?',
                    sol: `The idiom means "<b>${m}</b>." ${why}`,
                })),
            },
            {
                id: 'compared', name: 'What is being compared?', level: 2,
                directions: 'Each sentence is a simile or a metaphor. Choose what the bold thing is compared to.',
                gen: LA.fromBank(CMP, ([s, topic, veh, w, how], rng) => ({
                    q: `"${s}"<br>What ${be(topic)} <b>${topic}</b> compared to?`,
                    ans: LA.mc(rng, veh, w, { inline: true }),
                    hint: 'Find the thing being described, then find the different thing it is said to be like (or to be).',
                    sol: `${LA.cap(topic)} ${be(topic)} compared to <b>${veh}</b>. ${how}`,
                })),
            },
            {
                id: 'senses', name: 'Imagery: which sense?', level: 2,
                directions: 'Which sense does each sentence appeal to most? Circle one.',
                gen: LA.fromBank(SENSE, ([s, a, clue]) => ({
                    q: s, ans: LA.mc(null, a, SENSES, { keepOrder: true, inline: true }),
                    hint: 'Would you see it, hear it, feel it on your skin, taste it, or smell it?',
                    sol: `The words <i>${clue}</i> help you <b>${{ Sight: 'see', Hearing: 'hear', Touch: 'feel', Taste: 'taste', Smell: 'smell' }[a]}</b> it.`,
                })),
            },
            {
                id: 'fiction', name: 'Read a story or poem', level: 2, passage: true,
                directions: 'Read the story or poem. Then answer the questions.',
                gen: passageGen(FIC),
            },
            {
                id: 'nonfiction', name: 'Read an article', level: 2, passage: true,
                directions: 'Read the article. Then answer the questions.',
                gen: passageGen(NF),
            },
            {
                id: 'find-it', name: 'Find it in a paragraph', level: 3,
                directions: 'Read each paragraph. Choose the phrase that is the kind of figurative language named.',
                gen: LA.fromBank(FIND, (f, rng) => ({
                    q: `${box(f.p)}Which phrase from the paragraph is ${anT(f.t)}?`,
                    ans: LA.mc(rng, f.a, f.w),
                    hint: 'Test each choice: could it really, truly happen? Only one is not meant word for word.',
                    sol: `"<i>${f.a}</i>" ${WHY[f.t]} The other phrases are literal.`,
                })),
            },
            {
                id: 'which-idiom', name: 'Which idiom fits?', level: 3,
                directions: 'Choose the idiom that best completes each sentence.',
                gen: LA.fromBank(FIT, ([s, a, w, why], rng) => ({
                    q: s.replace('___', LA.blank),
                    ans: LA.mc(rng, a, w),
                    hint: 'First decide what the sentence needs to say in plain words. Then find the idiom with that meaning.',
                    sol: `${why} That is exactly what this sentence needs; the other idioms mean something else.`,
                })),
            },
            {
                id: 'explain', name: 'Name it and explain it', level: 3,
                directions: 'Name the kind of figurative language in the underlined words. Then explain what they really mean in your own words.',
                gen: LA.fromBank(REAL_EX, r => ({
                    q: `${r.s}<br>Name the type, then explain the real meaning.`,
                    ans: LA.open(`<b>${r.t}.</b> ${r.m}`, [`Names the type: ${lc(r.t)}.`, 'Explains the real meaning in plain words.', 'Does not just repeat the figurative words.'], { lines: 2 }),
                    hint: `${TYPE_HINT} Then: ${MEAN_HINT[r.t]}`,
                    sol: `It ${WHY[r.t]}`,
                })),
            },
            {
                id: 'mood', name: 'Mood in a short poem', level: 3,
                directions: 'Read each short poem. Choose the words that best describe its mood.',
                gen: LA.fromBank(MOOD, (m, rng) => ({
                    q: `${box(m.poem)}Which best describes the mood of this poem?`,
                    ans: LA.mc(rng, m.a, m.w, { inline: true }),
                    hint: 'Collect the feeling words and actions in the poem. What feeling do they add up to?',
                    sol: `The mood is <b>${m.a}</b>. Clues: ${m.clue}.`,
                })),
            },
            {
                id: 'write-own', name: 'Write your own', level: 3,
                directions: 'Write one sentence that uses the kind of figurative language named.',
                gen(rng) {
                    const row = rng.pick(WRITE);
                    const k = rng.int(0, 3);
                    const type = WTYPES[k];
                    return {
                        q: `Write ${{ simile: 'a <b>simile</b>', metaphor: 'a <b>metaphor</b>', personification: 'a sentence with <b>personification</b>', hyperbole: 'a <b>hyperbole</b>' }[type]} about <b>${row[0]}</b>.`,
                        ans: LA.open(row[k + 1], WCHECK[type], { lines: 2 }),
                        hint: { simile: 'Think of something different that shares a quality with your topic. Join them with like or as.', metaphor: 'Say your topic IS something else that shares one of its qualities. No like or as.', personification: 'Give your topic a human action or feeling that matches what it really does.', hyperbole: 'Exaggerate one quality of your topic so much that it could never be true.' }[type],
                        sol: `Any ${type} that fits the checklist is correct. Sample: <i>${row[k + 1]}</i>`,
                    };
                },
            },
        ],
        assignment: [
            ['name-type', 5], ['simile-check', 4], ['literal-figurative', 4],
            ['fiction', 1], ['nonfiction', 1], ['real-meaning', 4], ['idiom-meaning', 4], ['compared', 3], ['senses', 2],
            ['find-it', 3], ['which-idiom', 2], ['explain', 2], ['mood', 2], ['write-own', 2],
        ],
    });
    // ── Topic tags: some figures of speech appear in more than one bank or passage (name-type,
    // compared, find-it, the idiom drills, the stories…). Each entry is a tag followed by the
    // phrases that signal it; the sheet builder keeps two items about the same figure off one
    // sheet, so one item never explains another's answer. "Which idiom fits?" is matched on its
    // answer (the idiom is not in the question), passages on their text. ──
    const FIG_KEYS = [
        'hang of', 'heart of gold', 'fluffy white cloud', 'silver coin', 'cloud nine', 'refused to open', 'cold as ice',
        'sardines', 'spun like a top', 'pulling my leg', 'deserts', 'danced across', "kitten's fur", 'after winning the',
        'snoring', 'backpack', 'like a rocket', 'mirror', 'statue', 'times to ',
        ['break the ice', 'broke the ice', 'broken the ice', 'breaking the ice'], ['spill the beans', 'the beans'],
        ['old as the hills', 'older than the hills'], ['butterflies', 'butterflies in'], ['ants in pants', 'ants in h'],
        ['keep cool', 'her cool'], 'piece of cake', 'rain check', 'arm and a leg', 'spilled milk', 'same boat',
        'cats and dogs', 'cat out of the bag', 'eyes in the back', 'nail on the head', 'hit the hay', 'hit the books',
        'hit the roof', 'break a leg', 'cold feet', 'hot water', 'frog in', 'under the weather', 'up in the air',
        'green thumb', 'bite the bullet', 'running on empty', 'throw in the towel', "snail's pace",
    ].map(k => Array.isArray(k) ? k : [k, k]);
    const tagsFor = text => FIG_KEYS.filter(([, ...subs]) => subs.some(k => text.includes(k))).map(([t]) => 'fig-' + t);
    const L11 = LA.get('reading', 11);
    for (const g of L11.practice) {
        const make = g.gen;
        g.gen = rng => {
            const it = make(rng);
            if (g.passage) {
                const tags = tagsFor(LA.tidy(it.passage).toLowerCase());
                return tags.length ? { ...it, topic: tags } : it;
            }
            let text = LA.tidy(it.q).toLowerCase();
            if (g.id === 'which-idiom') text += ' ' + LA.tidy(it.ans.canon).toLowerCase();
            const tags = tagsFor(text);
            if (g.id === 'write-own') { const m = it.q.match(/about <b>(.*?)<\/b>/); if (m) tags.push('write-' + m[1]); }
            return tags.length ? { ...it, topic: tags } : it;
        };
    }
})();
