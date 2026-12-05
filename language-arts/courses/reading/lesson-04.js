/* Reading · Step 4 · Sequence & Signal Words (grades 3–4). */
(function () {
    'use strict';

    // ── Helpers ──
    // Capitalize the first letter, even when the text starts with a tag like <i>.
    const cap = s => s.replace(/^((?:<[^>]+>)*)([a-z])/, (m, t, ch) => t + ch.toUpperCase());
    const para = ps => ps.map((p, i) => `<p><span class="pn">${i + 1}</span> ${p}</p>`).join('');
    const LETTERS = 'ABCDEFGH';
    const RETELL = ['My steps or events are in the same order as in the text.', 'I used at least three signal words (first, next, then, after that, finally…).', 'I used details from the text, not things I made up.'];
    const EVIDENCE = ['I answered the question that was asked.', 'I used clue words or details from the text.', 'My answer tells the order clearly.'];

    /** Mixed-up events A–D; the student writes the letters in time order. */
    function seqItem(rng, events, intro) {
        let order;                                                    // order[k] = event shown as letter k
        do order = rng.shuffle(events.map((_, i) => i)); while (order.every((v, i) => v === i));   // never already in order
        const lines = order.map((ev, k) => `${LETTERS[k]}. ${events[ev]}`).join('<br>');
        const answer = events.map((_, ev) => LETTERS[order.indexOf(ev)]);
        return {
            q: `${intro || 'Write the letters to show the order in which these events happened, first to last.'}<br>${lines}`,
            ans: LA.seq(answer),
            answerText: answer.join(', '),
        };
    }
    /**
     * A passage question:
     *   [q, right, [wrong…], hint, sol]              multiple choice
     *   {seq: [events in true order], hint, sol}      letters in order
     *   {text: q, ans, accept: [...], hint, sol}      short typed answer
     *   {open: q, sample, check, hint, sol, lines}    written answer, self-checked
     */
    function makeItem(rng, x) {
        if (Array.isArray(x)) {
            const [q, right, wrong, hint, sol] = x;
            return { q, ans: LA.mc(rng, right, wrong), hint, sol };
        }
        if (x.seq) {
            const s = seqItem(rng, x.seq, x.q);
            return { q: s.q, ans: s.ans, hint: x.hint || 'Find each event in the text. Look for signal words and times near it.', sol: (x.sol ? x.sol + ' ' : '') + `Correct order: <b>${s.answerText}</b> (${x.seq.join(' → ')})` };
        }
        if (x.text) return { q: x.text, ans: LA.text(x.ans, x.accept), hint: x.hint, sol: x.sol };
        return { q: x.open, ans: LA.open(x.sample, x.check || EVIDENCE, { lines: x.lines || 3, organizer: x.organizer || null }), hint: x.hint, sol: x.sol };
    }
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        return { title: p.title, passage: (p.tag ? `<p><i>${p.tag}</i></p>` : '') + para(p.paras), items: p.qs.map(x => makeItem(rng, x)) };
    };

    // ── 1. Find the signal word: [sentence, display answer, [accepted…]] ──
    const FIND = [
        ['First, we packed our snacks for the field trip.', 'First'],
        ['Next, the class lined up by the door.', 'Next'],
        ['Finally, the bus pulled into the zoo parking lot.', 'Finally'],
        ['The rain stopped, and then a rainbow appeared.', 'then', ['then', 'and then']],
        ['At last, the baby bird flew out of the nest.', 'At last'],
        ['Meanwhile, Dad was setting up the tent.', 'Meanwhile'],
        ['After lunch, we played kickball on the field.', 'After', ['after', 'after lunch']],
        ['Before the game, the players stretched their legs.', 'Before', ['before', 'before the game']],
        ['Later, the lost puppy curled up on our porch.', 'Later'],
        ['Soon the soup began to bubble.', 'Soon'],
        ['In the end, the tortoise won the race.', 'In the end'],
        ['To begin, fold the paper in half.', 'To begin'],
        ['Once upon a time, a fox lived beside a river.', 'Once upon a time'],
        ['During the storm, the lights flickered.', 'During', ['during', 'during the storm']],
        ['Afterward, we cleaned up the paint.', 'Afterward', ['afterward', 'afterwards']],
        ['Lastly, sprinkle cheese on top.', 'Lastly'],
        ['At first, Kai was afraid of the big slide.', 'At first'],
        ['Second, add two cups of water.', 'Second'],
        ['The next morning, the snow was knee-deep.', 'The next morning', ['the next morning', 'next morning']],
        ['Eventually, the seed grew into a tall sunflower.', 'Eventually'],
        ['While the cookies baked, we washed the bowls.', 'While'],
        ['Then Rosa tied the ribbon around the box.', 'Then'],
        ['After that, the kittens curled up for a nap.', 'After that'],
        ['Earlier that day, Sam had lost his hat.', 'Earlier that day', ['earlier', 'earlier that day']],
        ['Third, glue the feathers onto the mask.', 'Third'],
        ['At the same time, the band began to play.', 'At the same time'],
        ['One morning, a strange box appeared on the porch.', 'One morning'],
        ['By evening, the whole pie was gone.', 'By evening'],
        ['In the beginning, the class hamster was shy.', 'In the beginning'],
        ['Two days later, the eggs hatched.', 'Two days later', ['two days later', 'later']],
        ['Before long, the pond was covered with ice.', 'Before long'],
        ['As soon as the bell rang, the students raced outside.', 'As soon as'],
        ['Long ago, people wrote with feather pens.', 'Long ago'],
        ['Last of all, Grandpa locked the front door.', 'Last of all'],
        ['The following week, our team played again.', 'The following week', ['the following week', 'following week']],
        ['Immediately, the frog leaped into the pond.', 'Immediately'],
        ['In 1903, the Wright brothers flew the first airplane.', 'In 1903', ['in 1903', '1903']],
        ['After a while, the baby stopped crying.', 'After a while'],
        ['Now press the button to start the timer.', 'Now'],
        ['At noon, the whistle at the factory blew.', 'At noon', ['at noon', 'noon']],
        ['Next, pour the batter into the pan.', 'Next'],
        ['First of all, put on your safety goggles.', 'First of all', ['first of all']],
        ['After school, Maya walked her neighbor’s dog.', 'After school', ['after school', 'after']],
        ['In the morning, the garden was covered with frost.', 'In the morning', ['in the morning']],
        ['Last night, a raccoon tipped over our trash can.', 'Last night', ['last night']],
        ['At 3:15, the buses lined up in front of the school.', 'At 3:15', ['at 3:15', '3:15']],
        ['On Saturday, the library held a book sale.', 'On Saturday', ['on saturday', 'saturday']],
        ['Until the rain stopped, we stayed under the bridge.', 'Until', ['until', 'until the rain stopped']],
        ['When the timer beeped, Dad took the bread out of the oven.', 'When', ['when', 'when the timer beeped']],
        ['To finish, tie a bow at the top of the bag.', 'To finish', ['to finish']],
        ['Years ago, this park was a cornfield.', 'Years ago', ['years ago']],
        ['In the spring, the geese flew back to the lake.', 'In the spring', ['in the spring', 'spring']],
        ['By the end of the day, the whole class had finished the puzzle.', 'By the end of the day', ['by the end of the day']],
        ['Fourth, paint the birdhouse bright blue.', 'Fourth'],
        ['Right away, Nora called the vet.', 'Right away', ['right away']],
        ['The day before the trip, we packed our bags.', 'The day before the trip', ['the day before the trip', 'the day before']],
        ['Ten minutes later, the pizza arrived.', 'Ten minutes later', ['ten minutes later', '10 minutes later', 'later']],
        ['As the sun set, the fireflies began to glow.', 'As', ['as', 'as the sun set']],
        ['Once the paint was dry, we hung the poster.', 'Once', ['once', 'once the paint was dry']],
        ['Last week, our class visited the fire station.', 'Last week', ['last week']],
        ['Since 2010, the bakery has sold bagels.', 'Since 2010', ['since 2010', '2010']],
        ['Then Grandpa poured the hot cocoa into four mugs.', 'Then'],
    ];

    // ── 2. Where does the signal word point? ──
    const WHEN_CHOICES = ['the beginning', 'the middle', 'the end', 'the same time as something else'];
    const WHEN = {
        'the beginning': [
            '<b>First</b>, gather your markers and a sheet of paper.', '<b>To begin</b>, read the whole recipe.',
            '<b>Once upon a time</b>, a little mouse lived in a teapot.', '<b>At first</b>, the new kitten hid under the bed.',
            '<b>In the beginning</b>, the class garden was just a patch of dirt.', '<b>First of all</b>, put on your safety goggles.',
            '<b>To start</b>, choose a partner.', '<b>At the start</b> of the hike, everyone was full of energy.',
            '<b>Before anything else</b>, wash your hands.', '<b>One sunny morning</b>, a duck waddled into our classroom.',
            '<b>To start with</b>, read the directions twice.', '<b>Long ago</b>, in a village by the sea, there lived a fisherman.',
            '<b>The first thing</b> to do is find a sunny spot.', '<b>Before you begin</b>, gather all your supplies.',
            '<b>On the first day</b> of camp, everyone was a little shy.', '<b>Step one</b> is to wash the strawberries.',
        ],
        'the middle': [
            '<b>Next</b>, stir in the flour.', '<b>Then</b> the frog leaped onto a lily pad.', '<b>After that</b>, we fed the goats.',
            '<b>Second</b>, cut along the dotted line.', '<b>Later</b>, the puppy found its way home.', '<b>Soon</b>, the water began to boil.',
            '<b>After a while</b>, the rain slowed to a drizzle.', '<b>The next day</b>, Kai tried the trick again.',
            '<b>Third</b>, glue the pieces together.', '<b>Afterward</b>, we walked to the dinosaur room.',
            '<b>Two hours later</b>, the bread dough had doubled in size.', '<b>After lunch</b>, the class went back to the garden.',
            '<b>Before long</b>, the kittens were climbing the curtains.', '<b>The following morning</b>, the snow had melted.',
            '<b>Fourth</b>, tape the edges of the box.', '<b>Next</b>, sprinkle the seeds over the soil.',
        ],
        'the end': [
            '<b>Finally</b>, the bus rolled into the school parking lot.', '<b>At last</b>, the chick broke free of its shell.',
            '<b>In the end</b>, the friends shared the prize.', '<b>Lastly</b>, put the lid on the jar.', '<b>Last of all</b>, turn off the lights.',
            '<b>To finish</b>, sprinkle sugar on top.', '<b>In conclusion</b>, recycling helps our planet.',
            '<b>At the end of the day</b>, the tired campers crawled into their tents.', '<b>The last thing</b> we did was sing the school song.',
            '<b>When it was all over</b>, the team went out for pizza.',
            '<b>Finally</b>, the sleepy bear crawled into its den for the winter.', '<b>At the very end</b>, the whole crowd stood up and cheered.',
            '<b>Last</b>, put away all the paints.', '<b>In the end</b>, the lost kitten came home on its own.',
            '<b>As a final step</b>, sign your name at the bottom.', '<b>By the end of the story</b>, the two rivals were best friends.',
        ],
        'the same time as something else': [
            '<b>Meanwhile</b>, the cat was sneaking toward the fish tank.', '<b>While</b> the cookies baked, we washed the dishes.',
            '<b>At the same time</b>, the drums began to play.', '<b>During</b> the movie, my little brother fell asleep.',
            'Mom read the newspaper <b>as</b> the coffee brewed.', '<b>Meanwhile</b>, back at the farm, the cows were waiting to be fed.',
            'Ava hummed <b>while</b> she painted.', '<b>All the while</b>, the clock kept ticking.',
            '<b>Just as</b> the bell rang, Leo slid into his seat.', 'Grandpa told jokes <b>during</b> the long drive.',
            '<b>While</b> Grandma knitted, the cat batted at the yarn.', '<b>Meanwhile</b>, the soup simmered on the stove.',
            '<b>As</b> the parade passed, the crowd waved flags.', '<b>During</b> the fire drill, the class walked quietly outside.',
            '<b>At that very moment</b>, the phone rang.', 'The baby giggled <b>while</b> her brother made funny faces.',
        ],
    };
    const WHEN_ITEMS = Object.entries(WHEN).flatMap(([k, list]) => list.map(s => [s, k]));
    const WHEN_WHY = {
        'the beginning': 'It is a <b>beginning</b> word: it shows the first step or opens a story.',
        'the middle': 'It is a <b>middle</b> word: it moves us on to the next step, after something has already happened.',
        'the end': 'It is an <b>ending</b> word: it shows the last step or how things turned out.',
        'the same time as something else': 'It is a <b>same-time</b> word: two things are happening together.',
    };

    // ── 3. Step chains (each has only ONE order that makes sense) ──
    // Steps are lower-case clauses so they can follow a signal word ("First, …").
    const CHAINS = [
        ['Making toast', ['put a slice of bread in the toaster', 'push the lever down', 'take out the warm toast when it pops up', 'spread butter on the toast']],
        ['Washing your hands', ['turn on the water and wet your hands', 'rub soap all over your hands for twenty seconds', 'rinse off the soap', 'dry your hands with a towel']],
        ['Sending a letter', ['write the letter', 'sign your name at the bottom of the letter', 'fold the letter and seal it in an envelope', 'drop the envelope in a mailbox']],
        ['Planting a seed', ['fill a cup with soil', 'poke a hole in the soil with your finger', 'drop the seed in the hole and cover it', 'water the soil gently']],
        ['A butterfly grows', ['the egg hatched into a caterpillar', 'the caterpillar ate leaves and grew bigger', 'the caterpillar formed a chrysalis', 'a butterfly crawled out of the chrysalis']],
        ['Baking cookies', ['mix the dough in a bowl', 'scoop balls of dough onto a baking sheet', 'bake the cookies for ten minutes', 'let the cookies cool before you eat them']],
        ['Borrowing a library book', ['find a book on the shelf', 'check the book out at the front desk', 'read the book at home', 'return the book before the due date']],
        ['Brushing your teeth', ['squeeze toothpaste onto your brush', 'brush every tooth for two minutes', 'spit out the toothpaste', 'rinse your toothbrush']],
        ['Building a snowman', ['Lila rolled a big snowball for the bottom', 'she stacked a medium snowball on top of it', 'she added a small snowball for the head', 'she pressed two buttons into the head for eyes']],
        ['A frog grows up', ['the frog laid eggs in the pond', 'tadpoles hatched from the eggs', 'the tadpoles grew legs', 'the young frogs hopped onto land']],
        ['Giving a gift', ['buy a gift at the store', 'wrap the gift in colorful paper', 'tie a ribbon around the box', 'hand the gift to your friend']],
        ['Doing the laundry', ['put the dirty clothes in the washer', 'add soap and start the machine', 'move the wet clothes to the dryer', 'fold the dry clothes']],
        ['A home run', ['the pitcher threw the ball', 'Jamal swung the bat and hit the ball', 'the ball flew over the fence', 'Jamal ran around all the bases']],
        ['Making lemonade', ['cut the lemons in half', 'squeeze the juice out of each half', 'stir the juice, water, and sugar together in a pitcher', 'pour the lemonade into glasses']],
        ['A rainy afternoon', ['dark clouds filled the sky', 'raindrops began to fall', 'puddles formed on the sidewalk', 'the children splashed in the puddles']],
        ['Painting a picture', ['sketch the picture lightly in pencil', 'paint over the sketch with watercolors', 'let the paint dry', 'hang the picture on the wall']],
        ['Making popcorn', ['put the popcorn bag in the microwave', 'listen as the kernels start to pop', 'stop the microwave when the popping slows down', 'open the bag carefully and pour the popcorn into a bowl']],
        ['A robin family', ['the robins built a nest', 'the mother robin laid three blue eggs', 'the eggs hatched into hungry chicks', 'the chicks learned to fly and left the nest']],
        ['Cooking pancakes', ['stir the batter until it is smooth', 'pour some batter onto the hot pan', 'flip the pancake when bubbles appear on top', 'serve the pancake with syrup']],
        ['Ivan’s school morning', ['Ivan woke up when his alarm rang', 'he got dressed and ate breakfast', 'he rode the bus to school', 'he walked into his classroom']],
        ['Making a sandwich', ['take out two slices of bread', 'spread peanut butter on one slice', 'put the second slice on top', 'cut the sandwich in half']],
        ['A fire drill', ['the fire alarm rang', 'the students lined up at the door', 'they walked quietly outside', 'the teacher counted everyone on the field']],
        ['Making ice pops', ['pour juice into the ice pop molds', 'push a stick into each mold', 'freeze the molds overnight', 'pull the ice pops out of the molds']],
        ['A seed sprouts', ['the seed soaked up water', 'a tiny root pushed down into the soil', 'a green shoot poked up through the soil', 'the plant grew leaves and a flower']],
        ['Writing a story', ['brainstorm ideas for your story', 'write a first draft', 'revise and edit the draft', 'share the final copy with the class']],
        ['A trip to the movies', ['the family bought tickets', 'they found seats in the theater', 'the lights dimmed and the movie started', 'everyone clapped when the movie ended']],
        ['Carving a pumpkin', ['cut a circle around the stem and lift off the lid', 'scoop out the seeds', 'carve a face into the pumpkin', 'put a light inside and set the lid back on']],
        ['A new island', ['a volcano erupted on the ocean floor', 'lava cooled and piled up into an underwater mountain', 'the mountain grew until it rose above the water', 'plants began to grow on the new island']],
        ['Doing homework', ['take your homework out of your backpack', 'read the directions carefully', 'answer every question', 'put the finished homework back in your folder']],
        ['A puppy grows', ['the puppy was born', 'the puppy opened its eyes for the first time', 'the puppy learned to walk on wobbly legs', 'the puppy went home with its new family']],
        ['Giving a dog a bath', ['fill the tub with warm water', 'lift the dog into the tub', 'scrub the dog with shampoo and rinse it off', 'dry the dog with a big towel']],
        ['The big race', ['the runners lined up at the starting line', 'the coach blew the whistle', 'the runners raced around the track', 'Priya crossed the finish line first']],
        ['Building a model', ['open the box and lay out the pieces', 'read step one of the instructions', 'snap the first two pieces together', 'show off the finished model']],
        ['Grandma’s apple pie', ['Grandma peeled the apples', 'she sliced them into thin pieces', 'she put the slices into the pie crust', 'she baked the pie until it was golden']],
        ['Filling the bird feeder', ['Dad unscrewed the lid of the bird feeder', 'he poured in the birdseed', 'he screwed the lid back on', 'chickadees came to eat the seeds']],
        ['A sand tower', ['the kids filled a bucket with wet sand', 'they flipped the bucket upside down', 'they lifted the bucket off carefully', 'they carved windows into the sand tower']],
        ['A visit to the doctor', ['Sara checked in at the front desk', 'she waited in the waiting room', 'the nurse called her name', 'the doctor listened to her heart']],
        ['Making a paper chain', ['cut paper into long strips', 'loop one strip into a circle and tape it', 'slide the next strip through the circle', 'tape the second strip into a circle too']],
        ['An apple tree’s year', ['the apple tree bloomed with white flowers', 'bees carried pollen from flower to flower', 'small green apples began to grow', 'the apples turned red and ripe in the fall']],
        ['A can gets recycled', ['Nico dropped the empty can in the recycling bin', 'a truck took the can to a recycling center', 'the can was melted down', 'the metal was made into a new can']],
        ['Building a birdhouse', ['measure and mark the boards', 'cut the boards to size', 'nail the boards together', 'paint the finished birdhouse']],
        ['Riding the city bus', ['Maya waited at the bus stop', 'the bus pulled up and the doors opened', 'she paid her fare and found a seat', 'she pulled the cord when her stop came up']],
        ['Leo’s sunflowers', ['Leo planted sunflower seeds in May', 'small green sprouts appeared', 'the stalks grew taller than Leo', 'huge yellow flowers opened in August']],
        ['Cooking pasta', ['fill a pot with water', 'heat the water until it boils', 'add the pasta and cook it for ten minutes', 'drain the pasta in a strainer']],
        ['Making ice cubes', ['Ana filled the ice tray with water', 'she put the tray in the freezer', 'the water froze into cubes', 'she dropped the ice cubes into her lemonade']],
        ['The class play', ['the teacher chose a play for the class', 'students tried out for the parts', 'the actors practiced their lines for three weeks', 'the class performed the play for their families']],
        ['A haircut', ['Eli sat down in the barber’s chair', 'the barber put a cape around his shoulders', 'the barber trimmed his hair', 'Eli looked in the mirror and smiled']],
        ['Making a card', ['fold a sheet of construction paper in half', 'write a message on the inside', 'sign your name under the message', 'put the card in an envelope']],
    ];
    // All three chain drills draw from every chain; the topic tag keeps a chain from showing up twice on one sheet.
    const chainTopic = title => 'chain-' + title;
    const sentence = s => cap(s) + '.';
    const quote = s => `“${sentence(s)}”`;

    // ── 4. Before / after / while: [name, pronoun, earlier action, later action] ──
    const PAIRS = [
        ['Mia', 'she', 'fed the cat', 'ate breakfast'], ['Jamal', 'he', 'finished his homework', 'watched a movie'],
        ['Grandma', 'she', 'picked the strawberries', 'made strawberry jam'], ['Leo', 'he', 'put on his cleats', 'ran onto the soccer field'],
        ['Priya', 'she', 'wrapped the present', 'went to the party'], ['the twins', 'they', 'brushed their teeth', 'climbed into bed'],
        ['Dad', 'he', 'washed the car', 'took the dog for a walk'], ['Ana', 'she', 'read the directions', 'started the science experiment'],
        ['Mr. Brown', 'he', 'unlocked the door', 'turned on the classroom lights'], ['Kenji', 'he', 'practiced his speech', 'gave his speech to the class'],
        ['Rosa', 'she', 'packed her suitcase', 'hugged her grandparents goodbye'], ['the team', 'they', 'stretched their legs', 'ran three laps'],
        ['Omar', 'he', 'bought a ticket', 'got on the train'], ['Lily', 'she', 'planted the seeds', 'watered the garden'],
        ['Coach Diaz', 'she', 'blew the whistle', 'started the timer'], ['Sam', 'he', 'cleaned his room', 'played video games'],
        ['Zoe', 'she', 'fed the fish', 'left for school'], ['Ben', 'he', 'tied his shoes', 'walked to the bus stop'],
        ['Aunt May', 'she', 'baked a cake', 'called the neighbors'], ['Nadia', 'she', 'visited the museum', 'ate lunch in the park'],
        ['the kids', 'they', 'built a snowman', 'drank hot cocoa'], ['Carlos', 'he', 'checked out a book', 'walked home'],
        ['Eva', 'she', 'sharpened her pencil', 'started the test'], ['Grandpa', 'he', 'lit the campfire', 'roasted marshmallows'],
        ['Ms. Lee', 'she', 'took attendance', 'began the math lesson'], ['Theo', 'he', 'swept the porch', 'raked the leaves'],
        ['Hana', 'she', 'called her friend', 'rode her bike to the park'], ['the class', 'they', 'went on a nature walk', 'wrote in their journals'],
        ['Max', 'he', 'took a shower', 'ate dinner'], ['Amara', 'she', 'did her chores', 'practiced the piano'],
        ['Uncle Ray', 'he', 'fixed the flat tire', 'drove to work'], ['the chef', 'he', 'chopped the onions', 'stirred the soup'],
        ['Maya', 'she', 'set the table', 'called everyone to dinner'], ['Diego', 'he', 'finished his science project', 'went outside to play'],
        ['Mom', 'she', 'paid for the groceries', 'loaded the car'], ['Jada', 'she', 'warmed up her voice', 'sang her solo'],
        ['Ivan', 'he', 'turned off the lights', 'left the room'], ['Kim', 'she', 'opened the window', 'let the bird fly out'],
        ['the players', 'they', 'shook hands', 'left the court'], ['Pilar', 'she', 'found her library card', 'went to the library'],
    ];
    // Things that happen together: [clause 1, clause 2, sentence].
    const SAME = [
        ['Dad cooked dinner', 'Ana set the table', 'While Dad cooked dinner, Ana set the table.'],
        ['Jin read a comic book', 'his sister practiced the violin', 'Jin read a comic book while his sister practiced the violin.'],
        ['the band played', 'the crowd clapped along', 'The crowd clapped along as the band played.'],
        ['Mom drove the car', 'the kids sang songs', 'While Mom drove the car, the kids sang songs.'],
        ['the cookies baked', 'Lena washed the bowls', 'Lena washed the bowls while the cookies baked.'],
        ['Grandpa fished from the dock', 'Noor read her book', 'Grandpa fished from the dock. Meanwhile, Noor read her book.'],
        ['the teacher read a story', 'the class ate their snacks', 'During the story the teacher read, the class ate their snacks.'],
        ['the puppy chewed a bone', 'Eli did his homework', 'The puppy chewed a bone at the same time that Eli did his homework.'],
        ['the rain poured down', 'the kids played a board game', 'While the rain poured down, the kids played a board game.'],
        ['Sofia painted the fence', 'her brother mowed the lawn', 'Sofia painted the fence. Meanwhile, her brother mowed the lawn.'],
        ['the bread toasted', 'Ray poured the juice', 'Ray poured the juice while the bread toasted.'],
        ['the runners raced', 'their families cheered', 'As the runners raced, their families cheered.'],
    ];

    // ── 5. Told order vs. happened order: [text, earlier event, later event, clue] ──
    const FLASH = [
        ['Leo grinned as he crossed the finish line. He had trained all summer for this race.', 'Leo trained for the race.', 'Leo crossed the finish line.', 'had trained'],
        ['The cake was cooling on the counter. Earlier that morning, Nora had mixed the batter by hand.', 'Nora mixed the batter.', 'The cake cooled on the counter.', 'Earlier that morning … had mixed'],
        ['Mr. Green finally opened the big box. Three weeks ago, he had ordered a new telescope.', 'Mr. Green ordered a telescope.', 'Mr. Green opened the box.', 'Three weeks ago … had ordered'],
        ['Aisha waved to the crowd from the stage. The day before, she had been too nervous to eat.', 'Aisha was too nervous to eat.', 'Aisha waved from the stage.', 'The day before … had been'],
        ['The puppy was fast asleep in its basket. It had chased the ball around the yard for an hour.', 'The puppy chased the ball.', 'The puppy slept in its basket.', 'had chased'],
        ['Grandpa showed us a photo of a tiny white house. Long ago, he had lived there with his parents.', 'Grandpa lived in the tiny house.', 'Grandpa showed us the photo.', 'Long ago … had lived'],
        ['Kai pressed the last puzzle piece into place. He had started the puzzle on Monday.', 'Kai started the puzzle.', 'Kai put in the last piece.', 'had started … on Monday'],
        ['The bus pulled away just as Ruby reached the corner. She had stopped to tie her shoe.', 'Ruby stopped to tie her shoe.', 'The bus pulled away.', 'had stopped'],
        ['Sofia’s tomatoes were finally red. Back in April, she had planted tiny seeds in paper cups.', 'Sofia planted tomato seeds.', 'Sofia’s tomatoes turned red.', 'Back in April … had planted'],
        ['The fans cheered as the ball sailed into the net. Seconds before, Malik had stolen the ball from the other team.', 'Malik stole the ball.', 'The ball sailed into the net.', 'Seconds before … had stolen'],
        ['Dev found his lost glove in his coat pocket. He had searched the whole house for it.', 'Dev searched the house.', 'Dev found his glove.', 'had searched'],
        ['The class watched the chicks peck at their food. Twenty-one days earlier, the eggs had gone into the incubator.', 'The eggs went into the incubator.', 'The class watched the chicks eat.', 'Twenty-one days earlier'],
        ['Mom smiled when she saw the clean kitchen. While she was at work, the kids had washed every dish.', 'The kids washed the dishes.', 'Mom smiled at the clean kitchen.', 'While she was at work … had washed'],
        ['Hiro proudly tied on his new orange belt. He had practiced his karate kicks every evening for months.', 'Hiro practiced his kicks.', 'Hiro tied on his new belt.', 'had practiced … for months'],
        ['Ms. Rivera found a fallen branch on the library steps. A storm had blown through the night before.', 'A storm blew through.', 'Ms. Rivera found the branch.', 'had blown … the night before'],
        ['Elena stepped off the plane in Mexico City. Before the trip, she had practiced her Spanish with her grandmother.', 'Elena practiced her Spanish.', 'Elena stepped off the plane.', 'Before the trip … had practiced'],
        ['The bread smelled wonderful when it came out of the oven. Before baking, the dough had risen for two hours.', 'The dough rose.', 'The bread came out of the oven.', 'Before baking … had risen'],
        ['Ty stared at the empty cookie jar. His brother had eaten the last cookie after lunch.', 'Ty’s brother ate the last cookie.', 'Ty stared at the empty jar.', 'had eaten'],
        ['The skaters glided across the pond. The week before, the water had frozen solid.', 'The pond froze.', 'The skaters glided across the pond.', 'The week before … had frozen'],
        ['Jasmine held up the spelling bee trophy. For weeks, her dad had quizzed her every night at dinner.', 'Jasmine’s dad quizzed her.', 'Jasmine held up the trophy.', 'For weeks … had quizzed'],
        ['Our new neighbors carried in the last box. They had driven all the way from Texas.', 'The neighbors drove from Texas.', 'The neighbors carried in the last box.', 'had driven'],
        ['The playground was wet and muddy at recess. It had rained all night.', 'It rained all night.', 'The playground was muddy at recess.', 'had rained … all night'],
        ['Marco opened his lunchbox and found a note. That morning, his sister had slipped it inside.', 'Marco’s sister slipped the note inside.', 'Marco found the note.', 'That morning … had slipped'],
        ['The firefighters rolled up their hoses. They had put out the fire in less than ten minutes.', 'The firefighters put out the fire.', 'The firefighters rolled up their hoses.', 'had put out'],
        ['The baby bird hopped to the edge of the nest. For two weeks, its parents had brought it worms.', 'The parents brought worms.', 'The baby bird hopped to the edge.', 'For two weeks … had brought'],
        ['The audience clapped as the curtain closed. Moments earlier, Jonah had sung the final note.', 'Jonah sang the final note.', 'The curtain closed.', 'Moments earlier … had sung'],
        ['Nate rode his bike without training wheels. Last summer, he had fallen off a dozen times while learning.', 'Nate fell off while learning.', 'Nate rode without training wheels.', 'Last summer … had fallen'],
        ['The beach was covered with shells in the morning. During the night, the tide had washed them ashore.', 'The tide washed the shells ashore.', 'The beach was covered with shells.', 'During the night … had washed'],
        ['The snowman was just a puddle by Sunday. On Friday, the kids had built it in the front yard.', 'The kids built the snowman.', 'The snowman melted into a puddle.', 'On Friday … had built'],
        ['Rana handed in her report on whales. To write it, she had read four books about the ocean.', 'Rana read four books.', 'Rana handed in her report.', 'had read'],
        // Told in the same order they happened:
        ['Ivy planted a bean in a pot. Two weeks later, a green sprout appeared.', 'Ivy planted a bean.', 'A green sprout appeared.', 'Two weeks later'],
        ['The bell rang at three o’clock. After that, the buses pulled away from the school.', 'The bell rang.', 'The buses pulled away.', 'After that'],
        ['Jo spilled juice on the rug. Then she grabbed a towel and blotted the stain.', 'Jo spilled juice.', 'Jo blotted the stain.', 'Then'],
        ['Noah mailed the letter on Monday. On Friday, his pen pal in Canada opened it.', 'Noah mailed the letter.', 'His pen pal opened the letter.', 'on Monday … On Friday'],
        ['The clouds grew dark. Soon, heavy rain began to fall.', 'The clouds grew dark.', 'Heavy rain began to fall.', 'Soon'],
        ['Gabe answered every question on the quiz. Afterward, he checked his work.', 'Gabe answered the questions.', 'Gabe checked his work.', 'Afterward'],
    ];

    // ── 6. Timelines told out of order: [paragraph, [events in true order]] ──
    const TIMELINES = [
        ['Maple Elementary has a long history. The new gym opened in 2015. The school was first built in 1952, with only four classrooms. In 1978, a library was added. Ten years before the gym opened, students planted the big oak tree by the front door.',
            ['The school was built.', 'A library was added.', 'Students planted the oak tree.', 'The new gym opened.']],
        ['Grandma Lucy loves to tell about her life. She became a nurse in 1975. She was born on a farm in Iowa in 1953. Her first grandchild, Ben, was born in 2010. She married Grandpa Joe in 1979, four years after she became a nurse.',
            ['Lucy was born on a farm.', 'Lucy became a nurse.', 'Lucy married Grandpa Joe.', 'Ben was born.']],
        ['The splash pad at Riverside Park opened in 2019, but the park is much older. It first opened in 1924 with a small pond and a bandstand. In 1999, a flood damaged the bandstand. A playground had been added back in 1961.',
            ['The park opened.', 'A playground was added.', 'A flood damaged the bandstand.', 'The splash pad opened.']],
        ['Wen’s family has moved a lot. Wen was born in Seattle. When she was three, the family moved to Denver. Two years after that, they moved to Austin, where Wen started first grade. Before Wen was born, her parents had lived in Chicago.',
            ['Wen’s parents lived in Chicago.', 'Wen was born in Seattle.', 'The family moved to Denver.', 'The family moved to Austin.']],
        ['In 1969, astronauts first walked on the Moon. Twelve years earlier, in 1957, the first satellite was launched into space. In 1961, Yuri Gagarin became the first person to travel around Earth in a spacecraft. The first space shuttle blasted off in 1981.',
            ['The first satellite was launched.', 'Yuri Gagarin traveled around Earth.', 'Astronauts walked on the Moon.', 'The first space shuttle blasted off.']],
        ['The Wright brothers flew the first airplane with an engine in 1903. Alexander Graham Bell received a patent for the telephone in 1876. Thomas Edison’s team made a long-lasting light bulb in 1879. Personal computers for homes went on sale in the 1970s.',
            ['Bell got a patent for the telephone.', 'Edison’s team made a long-lasting light bulb.', 'The Wright brothers flew an airplane.', 'Home computers went on sale.']],
        ['In May, Room 9 put on a play about the ocean. The class pet, a turtle named Speedy, arrived in October. In January, the class wrote letters to a scientist in Antarctica. The school year began in late August with a picnic.',
            ['The class had a picnic.', 'Speedy the turtle arrived.', 'The class wrote to a scientist.', 'The class put on a play.']],
        ['Ella’s soccer season ended with a championship game on November 4. Tryouts were held on August 20. The first game was on September 7. On October 12, Ella scored her first goal.',
            ['Ella went to tryouts.', 'Ella played her first game.', 'Ella scored her first goal.', 'Ella played in the championship game.']],
        ['Grandpa opened his bakery in 1985. Before that, in 1980, he worked as a cook on a ship. In 1992, he added a small café with six tables. Last year, my mom took over the bakery.',
            ['Grandpa cooked on a ship.', 'Grandpa opened his bakery.', 'Grandpa added a café.', 'Mom took over the bakery.']],
        ['At 6:45, Lena’s alarm buzzed. Her soccer practice started at 9:00. At 8:15, she ate a stack of pancakes. By 7:30, she had already walked the dog.',
            ['Lena’s alarm buzzed.', 'Lena walked the dog.', 'Lena ate pancakes.', 'Soccer practice started.']],
        ['The bookmobile, a library on wheels, began visiting farms in 1938. The Lincoln Library itself opened in 1910, in one room above a shoe store. In 1955, it moved into its own brick building. Computers arrived in 1994.',
            ['The library opened above a shoe store.', 'The bookmobile began visiting farms.', 'The library moved into a brick building.', 'Computers arrived at the library.']],
        ['When Jamal was five, he and his dad planted an apple tree. When he was eight, the tree grew its first apple. Now Jamal is twelve, and the tree gives baskets of apples every fall. Last year, when he was eleven, he built a bench under it.',
            ['Jamal and his dad planted the tree.', 'The tree grew its first apple.', 'Jamal built a bench under the tree.', 'Jamal is twelve and picks baskets of apples.']],
        ['The art show was on Friday night. On Monday, Ms. Cruz’s class chose their best paintings. They made frames on Wednesday. On Tuesday, they wrote a label for each painting.',
            ['The class chose their paintings.', 'The class wrote labels.', 'The class made frames.', 'The art show took place.']],
        ['Riley played her first piano concert last June. She had started lessons three years before that concert. Six months after her first lesson, she learned to play a whole song. This year, she is learning to play duets with her teacher.',
            ['Riley started piano lessons.', 'Riley learned a whole song.', 'Riley played her first concert.', 'Riley is learning duets.']],
        ['Mr. Park’s family has run the corner store for a long time. His grandson Danny started working there last summer. The store opened in 1962. In 1990, Mr. Park’s daughter added a small bakery counter. Mr. Park himself began running the store in 1975, when his father retired.',
            ['The store opened.', 'Mr. Park began running the store.', 'A bakery counter was added.', 'Danny started working there.']],
        ['Our class hatched chicks this spring. The chicks hatched on April 22. We set the eggs in the incubator on April 1. On April 8, we shined a flashlight through the shells and saw tiny chicks growing. One week after they hatched, the chicks moved to a farm.',
            ['The eggs went into the incubator.', 'The class saw the chicks growing inside the shells.', 'The chicks hatched.', 'The chicks moved to a farm.']],
        ['Abraham Lincoln became president in 1861. He was born in a log cabin in Kentucky in 1809. When he was seven, his family moved to Indiana. In 1830, when he was twenty-one, the family moved again, to Illinois.',
            ['Lincoln was born in Kentucky.', 'The family moved to Indiana.', 'The family moved to Illinois.', 'Lincoln became president.']],
        ['Carlos’s day at the science museum was full. At 11:30, he ate lunch in the café. The museum opened at 9:00, and his family was first in line. At 2:00, he watched a show in the planetarium. Before lunch, at 10:15, he touched a real meteorite.',
            ['Carlos’s family was first in line.', 'Carlos touched a meteorite.', 'Carlos ate lunch.', 'Carlos watched the planetarium show.']],
        ['Aunt Rosa has had many pets. Her first pet, a goldfish named Sunny, came home when she was six. She got a parrot when she was twenty. When she was ten, she adopted a puppy named Max. Now she is forty and has a cat named Pickles.',
            ['Rosa got a goldfish.', 'Rosa adopted a puppy.', 'Rosa got a parrot.', 'Rosa has a cat named Pickles.']],
        ['The town’s new bridge opened on June 1. Workers poured the concrete supports in March. In January, the old wooden bridge was torn down. The road on top was paved in May.',
            ['The old bridge was torn down.', 'Workers poured the supports.', 'The road was paved.', 'The new bridge opened.']],
        ['Jada’s pumpkin won a ribbon at the fair in September. She planted the seed in May. By July, the vine had spread across half the yard. In June, the first yellow flowers opened.',
            ['Jada planted the seed.', 'The first flowers opened.', 'The vine spread across the yard.', 'The pumpkin won a ribbon.']],
        ['In 1953, two climbers became the first people known to reach the top of Mount Everest and return. Climbers had been trying to reach the top since 1921. In 1975, Junko Tabei became the first woman to reach the top. Today, hundreds of people climb Everest every year.',
            ['Climbers began trying to reach the top.', 'The first climbers reached the top and returned.', 'Junko Tabei reached the top.', 'Hundreds of people climb Everest each year.']],
        ['Leo’s family drove to the beach for vacation. They arrived at 4:00 in the afternoon. They had left home at 8:00 that morning. Halfway there, at noon, they stopped for a picnic. At 2:30, they stopped again to get gas.',
            ['The family left home.', 'The family stopped for a picnic.', 'The family stopped for gas.', 'The family arrived at the beach.']],
        ['Mia’s little brother is learning to read. Now, at age six, he reads short books by himself. When he was four, he learned to write his name. He learned the alphabet song when he was three. Last year, at five, he started to sound out short words like <i>cat</i> and <i>sun</i>.',
            ['He learned the alphabet song.', 'He learned to write his name.', 'He started to sound out short words.', 'He reads short books by himself.']],
    ];

    // ── 7. Write the steps (open) ──
    const STEP_ORG = '<table class="la-organizer"><tr><th style="width:22%">Signal word</th><th>Step</th></tr><tr><td>First,</td><td></td></tr><tr><td>Next,</td><td></td></tr><tr><td>Then</td><td></td></tr><tr><td>Finally,</td><td></td></tr></table>';
    const STEP_CHECK = ['I wrote at least four steps.', 'My steps are in an order that really works.', 'Each step begins with a signal word (First, Next, Then, After that, Finally).', 'Someone could follow my steps without asking me questions.'];
    const WRITE = [
        ['how to make a peanut butter and jelly sandwich', 'First, take out two slices of bread. Next, spread peanut butter on one slice. Then spread jelly on the other slice. Finally, press the two slices together and cut the sandwich in half.'],
        ['how to give a dog a bath', 'First, fill a tub with warm water. Next, gently lift the dog into the tub and wet its fur. Then rub in dog shampoo and rinse it all out. Finally, wrap the dog in a big towel and dry it off.'],
        ['how to plant a seed in a cup', 'First, fill a paper cup with soil. Next, poke a small hole in the soil with your finger. Then drop the seed in and cover it with soil. Finally, water it and set the cup in a sunny window.'],
        ['how you get ready for school in the morning', 'First, I turn off my alarm and get out of bed. Next, I wash my face and get dressed. Then I eat breakfast and brush my teeth. Finally, I grab my backpack and walk to the bus stop.'],
        ['how to make a paper airplane', 'First, fold a sheet of paper in half the long way and open it again. Next, fold the top corners down to the center crease. Then fold the plane in half and fold down each side to make wings. Finally, hold it underneath and toss it gently forward.'],
        ['how to build a snowman', 'First, roll a big snowball for the bottom. Next, roll a medium snowball and lift it on top. Then add a small snowball for the head. Finally, give your snowman eyes, a nose, and a scarf.'],
        ['how to make a fruit salad', 'First, wash all the fruit. Next, ask an adult to help you cut the fruit into small pieces. Then put the pieces in a big bowl and stir them gently. Finally, scoop the fruit salad into bowls and serve it.'],
        ['how to get ready for bed', 'First, put on your pajamas. Next, brush your teeth for two minutes. Then choose a book and read for a while. Finally, turn off the light and close your eyes.'],
        ['how to take care of a class pet over a weekend', 'First, check that the pet has fresh water. Next, give it the right amount of food. Then clean its cage or tank. Finally, write down what you did so the next helper knows.'],
        ['how to wrap a present', 'First, put the gift in a box. Next, cut a piece of wrapping paper big enough to cover the box. Then fold the paper around the box and tape the edges. Finally, add a bow and a tag with the person’s name.'],
        ['how to make hot cocoa', 'First, ask an adult to help you warm a cup of milk. Next, stir in two spoonfuls of cocoa mix until it dissolves. Then drop a few marshmallows on top. Finally, let it cool a little before you sip it.'],
        ['how to wash a bike', 'First, fill a bucket with soapy water. Next, scrub the frame and wheels with a sponge. Then rinse off the soap with a hose. Finally, dry the bike with an old towel.'],
        ['how to pack a lunch', 'First, choose a sandwich or main food and put it in a container. Next, add a fruit or vegetable. Then put in a drink and a napkin. Finally, close the lunchbox and put it in the refrigerator or your backpack.'],
        ['how to play a board game you know', 'First, open the box and set up the board. Next, give each player a game piece. Then roll the die to see who goes first. Finally, take turns moving around the board until someone wins.'],
    ];

    // ── 8. Short paragraphs (one mini-passage + 3 questions) ──
    const SHORT = [
        { title: 'A Paper Airplane', paras: ['First, Eli folded a sheet of paper in half the long way and opened it again. Next, he folded the two top corners down to the middle crease so they made a point. Then he folded the slanted edges to the middle one more time. After that, he folded the plane in half and bent down each side to make wings. Finally, he took it outside and gave it a gentle toss. It glided all the way across the yard.'],
            qs: [
                ['What did Eli do right after he folded the top corners down?', 'He folded the slanted edges to the middle.', ['He folded the paper in half the long way.', 'He bent down each side to make wings.', 'He tossed the plane outside.'], 'Find the corners step. Which sentence comes right after it?', 'The sentence after the corners step begins with <b>Then</b>: he folded the slanted edges to the middle.'],
                ['What was the last thing Eli did?', 'He tossed the plane outside.', ['He made the wings.', 'He folded the paper in half.', 'He made a point at the top.'], 'Look for an ending signal word.', '<b>Finally</b> signals the last step: he gave the plane a toss outside.'],
                { text: 'Write the signal words that begin the step about making wings.', ans: 'After that', accept: ['after that'], hint: 'Find the word "wings." Look at the start of that sentence.', sol: 'The wings sentence begins with <b>After that</b>.' },
            ] },
        { title: 'Snow Day', paras: ['Zoe stared out the window at the snow-covered yard. The night before, she had laid out her snow pants and boots by the door, just in case. Now she ate her oatmeal in three big bites. As soon as she finished, she bundled up and ran outside. Her dog, Biscuit, bounded after her and disappeared into a snowdrift.'],
            qs: [
                ['Which of these happened first?', 'Zoe laid out her snow pants and boots.', ['Zoe stared out the window at the snow.', 'Zoe ate her oatmeal.', 'Biscuit jumped into a snowdrift.'], 'The story does not start at the beginning. Look for a clue that points back in time.', '<b>The night before</b> and <b>had laid out</b> show this happened before the morning events, even though it is told second.'],
                ['What did Zoe do as soon as she finished her oatmeal?', 'She bundled up and ran outside.', ['She laid out her boots.', 'She stared out the window.', 'She looked for Biscuit in the snowdrift.'], 'Find the words "as soon as."', '"As soon as she finished, she bundled up and ran outside."'],
                ['Which words tell you that one event happened earlier than the others?', 'The night before', ['As soon as', 'Now', 'after her'], 'Which words point back to an earlier time?', '<b>The night before</b> takes us back to the evening before the snow day.'],
            ] },
        { title: 'The Bake Sale', paras: ['On Monday, the art club made posters for the bake sale. On Wednesday, members baked cookies, brownies, and muffins at home. On Thursday afternoon, they wrapped each treat in plastic and added price tags. The sale was on Friday morning. By 9:30, every brownie was gone. That afternoon, the club counted $86 to spend on new paintbrushes.'],
            qs: [
                ['On which day did the club wrap the treats?', 'Thursday', ['Monday', 'Wednesday', 'Friday'], 'Find the word "wrapped."', 'The paragraph says "On Thursday afternoon, they wrapped each treat."'],
                ['What did the club do on Wednesday?', 'They baked treats at home.', ['They made posters.', 'They counted the money.', 'They held the sale.'], 'Find "Wednesday" in the paragraph.', '"On Wednesday, members baked cookies, brownies, and muffins at home."'],
                ['What did the club do last?', 'They counted the money.', ['They sold all the brownies.', 'They added price tags.', 'They made posters.'], 'Look for the latest time in the paragraph.', '<b>That afternoon</b> (Friday afternoon) is the latest time, when they counted $86.'],
            ] },
        { title: 'Caring for Bubbles', paras: ['Every morning, Arjun follows the same steps to care for his goldfish, Bubbles. First, he checks that the tank filter is humming. Next, he sprinkles a pinch of fish flakes on the water. While Bubbles eats, Arjun wipes the outside of the tank with a soft cloth. Last, he writes the date on the feeding chart so his family knows Bubbles has been fed.'],
            qs: [
                ['What does Arjun do while Bubbles eats?', 'He wipes the outside of the tank.', ['He checks the filter.', 'He writes on the feeding chart.', 'He sprinkles fish flakes.'], 'Find the word "While."', '"While Bubbles eats, Arjun wipes the outside of the tank." <b>While</b> shows two things at the same time.'],
                ['What does Arjun do first?', 'He checks that the filter is humming.', ['He sprinkles fish flakes on the water.', 'He wipes the tank.', 'He writes the date on the chart.'], 'Look for a beginning signal word.', 'The step that begins with <b>First</b> is checking the filter.'],
                ['What step comes right before Arjun wipes the tank?', 'He sprinkles fish flakes on the water.', ['He checks the filter.', 'He writes the date on the chart.', 'He cleans the filter.'], 'Bubbles has to have food before Bubbles can eat.', 'He feeds Bubbles (Next), and while Bubbles eats, he wipes the tank.'],
            ] },
        { title: 'Moon Watching', paras: ['At sunset, Mia and her dad carried a blanket to the top of the hill. They waited as the sky turned pink, then purple, then dark blue. Before long, the first star appeared. Later, a huge orange moon rose slowly over the trees. By the time they walked home, the moon looked like a small, bright white circle high in the sky.'],
            qs: [
                ['What happened first?', 'Mia and her dad carried a blanket up the hill.', ['The first star appeared.', 'The moon rose over the trees.', 'Mia and her dad walked home.'], 'Look at the first sentence and its time words.', '<b>At sunset</b> they carried the blanket up — before any of the sky changes.'],
                ['What color was the sky just before it turned dark blue?', 'purple', ['pink', 'orange', 'white'], 'The sky changed three times. Find the order.', 'The sky turned pink, <b>then</b> purple, <b>then</b> dark blue.'],
                ['Which did they see first?', 'the first star', ['the orange moon', 'the small white moon', 'a shooting star'], 'Compare "Before long" and "Later."', '<b>Before long</b> the star appeared; <b>later</b> the moon rose.'],
            ] },
        { title: 'A Rainy Recess', paras: ['When rain started pouring at recess, Ms. Jones called her class inside. Ben and Ava set up a board game on the reading rug. Meanwhile, Luis built a tower of blocks taller than his chair. At 12:30, the tower crashed, and everyone jumped. Right after that, the sun came out, and the class lined up to go back outside.'],
            qs: [
                ['What was Luis doing while Ben and Ava set up the game?', 'building a block tower', ['lining up to go outside', 'playing in the rain', 'setting up the game too'], 'Find the word "Meanwhile."', '<b>Meanwhile</b> means at the same time: Luis was building a tower.'],
                ['What happened at 12:30?', 'The tower crashed.', ['The rain started.', 'The sun came out.', 'Ms. Jones called the class inside.'], 'Find the time in the paragraph.', '"At 12:30, the tower crashed."'],
                ['What happened right after the tower crashed?', 'The sun came out.', ['Ms. Jones called the class inside.', 'Luis built a tower.', 'Ben and Ava set up a game.'], 'Look for the words "Right after that."', '"Right after that, the sun came out."'],
            ] },
        { title: 'Brush Like a Pro', paras: ['Dentists say to brush your teeth for two minutes, twice a day. To begin, wet your toothbrush and squeeze on a pea-sized dab of toothpaste. Next, brush the outside of your teeth with small circles. Then brush the insides and the chewing tops. After that, gently brush your tongue. Finally, spit and rinse your brush.'],
            qs: [
                ['What is the first step?', 'Wet your toothbrush and add toothpaste.', ['Brush the outside of your teeth.', 'Brush your tongue.', 'Spit and rinse your brush.'], 'Look for a beginning signal word.', 'The step that starts with <b>To begin</b> is wetting the brush and adding toothpaste.'],
                ['What do you brush right before your tongue?', 'the insides and chewing tops of your teeth', ['the outside of your teeth', 'your toothbrush', 'nothing — the tongue is first'], 'Find the tongue step, then look at the step before it.', 'The step before "After that, gently brush your tongue" is "Then brush the insides and the chewing tops."'],
                { text: 'Write the signal words that begin the very first step.', ans: 'To begin', accept: ['to begin'], hint: 'The first sentence is not a step. Look at the second sentence.', sol: 'The first step begins with <b>To begin</b>.' },
            ] },
        { title: 'The Wiggly Tooth', paras: ['Hana’s front tooth had been wiggly for a week. On Tuesday at lunch, she bit into a crunchy apple, and out it came! She wrapped the tooth in a napkin and showed her friends. After school, she put it in a little envelope under her pillow. The next morning, she found a shiny coin and a tiny note in its place.'],
            qs: [
                ['Which happened first?', 'Hana’s tooth became wiggly.', ['Hana bit into an apple.', 'Hana showed her friends the tooth.', 'Hana found a coin.'], 'Look for "had been" and a length of time.', 'The tooth <b>had been wiggly for a week</b> before Tuesday’s lunch.'],
                ['When did Hana put the tooth under her pillow?', 'after school on Tuesday', ['at lunch on Tuesday', 'the next morning', 'a week before'], 'Find the word "pillow."', '"After school, she put it in a little envelope under her pillow." This was still Tuesday.'],
                ['What did Hana do right after the tooth came out?', 'She wrapped it in a napkin and showed her friends.', ['She put it under her pillow.', 'She found a shiny coin.', 'She bit into an apple.'], 'Find the sentence after "out it came!"', 'The very next sentence says she wrapped it in a napkin and showed her friends.'],
            ] },
        { title: 'Our Arbor Day Tree', paras: ['For Arbor Day, our class planted a maple tree near the playground. First, the park worker dug a hole twice as wide as the tree’s roots. Then we gently set the tree in the hole and filled it back in with soil. Next, each of us poured a small bucket of water around the trunk. Last, we spread wood chips around the base to help the soil stay damp.'],
            qs: [
                ['What happened right after the park worker dug the hole?', 'The class set the tree in the hole.', ['The class poured water around the trunk.', 'The class spread wood chips.', 'The class chose a maple tree.'], 'Look for the word "Then."', '"Then we gently set the tree in the hole."'],
                ['What did the class do last?', 'They spread wood chips around the base.', ['They poured water around the trunk.', 'They filled the hole with soil.', 'They dug a hole.'], 'Find an ending signal word.', '<b>Last</b> signals the final step: spreading wood chips.'],
                ['Why did the hole have to be dug before the class poured water?', 'The tree had to be planted before it could be watered.', ['Water makes digging easier.', 'The worker wanted the water to go first.', 'The paragraph does not show an order.'], 'Think about which step makes the next one possible.', 'You cannot water a tree that is not planted yet, so digging and planting had to come first.'],
            ] },
        { title: 'Cedar Creek', paras: ['The town of Cedar Creek began as a tiny trading post in 1850. In 1872, a railroad line reached the town, and new families arrived every week. Ten years after the railroad came, the town built its first school. A big fire in 1895 burned down Main Street, but the townspeople rebuilt it with brick instead of wood.'],
            qs: [
                { text: 'In what year did Cedar Creek build its first school?', ans: '1882', accept: ['1882'], hint: 'The school came ten years after the railroad. When did the railroad come?', sol: 'The railroad came in 1872. Ten years after that is <b>1882</b>.' },
                ['Which happened last?', 'A fire burned down Main Street.', ['The railroad reached the town.', 'The first school was built.', 'A trading post opened.'], 'Compare all the years.', 'The fire in <b>1895</b> is the latest date in the paragraph.'],
                ['What happened right after the railroad reached the town?', 'New families arrived every week.', ['The town built its first school.', 'A fire burned Main Street.', 'A trading post opened.'], 'Look in the same sentence as the railroad.', 'The same sentence says "and new families arrived every week." The school came ten years later.'],
            ] },
        { title: 'Fixing a Flat', paras: ['When Tomás’s bike tire went flat, his mom showed him how to fix it. First, they took the wheel off the bike. Next, they pulled out the rubber inner tube and pumped a little air into it. Then they held it in a bowl of water and watched closely. A stream of tiny bubbles showed exactly where the hole was! After that, they patched the hole, put the tube back, and pumped up the tire.'],
            qs: [
                ['What did they do right before they held the tube in water?', 'They pumped a little air into the tube.', ['They patched the hole.', 'They pumped up the tire.', 'They put the wheel back on.'], 'Find the water step and look at the step before it.', 'The <b>Next</b> step, pumping a little air into the tube, came just before <b>Then</b> they held it in water.'],
                ['What was the first step?', 'They took the wheel off the bike.', ['They pulled out the inner tube.', 'They patched the hole.', 'They found the bubbles.'], 'Look for "First."', '"First, they took the wheel off the bike."'],
                ['What did they do right after they found the hole?', 'They patched it.', ['They pumped air into the tube.', 'They took the wheel off.', 'They held the tube in water.'], 'Find the sentence after the bubbles.', '<b>After that</b>, they patched the hole.'],
            ] },
        { title: 'Market Day', paras: ['Grandpa wakes up at 4:00 on market days. First, he picks the ripest tomatoes and peppers from his garden while it is still cool outside. Next, he loads the baskets into his truck. By 7:00, he has set up his table under a green umbrella. The market opens at 8:00, and by noon most of his vegetables are sold.'],
            qs: [
                ['What does Grandpa do before he loads the truck?', 'He picks tomatoes and peppers.', ['He sets up his table.', 'He sells his vegetables.', 'He opens a green umbrella.'], 'Look at the step that comes before "Next."', '<b>First</b> he picks the vegetables; <b>next</b> he loads them.'],
                { text: 'At what time does the market open?', ans: '8:00', accept: ['8:00', '8', 'eight', '8 am', '8:00 am', '8 a.m.', '8:00 a.m.', 'eight o’clock', '8 o’clock'], hint: 'Find the word "opens."', sol: '"The market opens at <b>8:00</b>."' },
                ['By what time has Grandpa set up his table?', '7:00', ['4:00', '8:00', 'noon'], 'Find the words "set up."', '"By 7:00, he has set up his table" — an hour before the market opens.'],
            ] },
    ];

    // ── 9. Stories (fiction) ──
    const STORIES = [
        { title: 'The Birthday Pancakes', paras: [
            'On Saturday morning, Nia and her little brother Theo woke up before anyone else. It was Mom’s birthday, and they had a plan: pancakes in bed.',
            'First, Nia read the recipe on the back of the pancake mix box out loud. Theo found the big blue bowl and a measuring cup. Next, Nia measured two cups of mix while Theo cracked an egg. A little piece of shell fell in, so Nia fished it out with a spoon.',
            'Then they poured in the milk and stirred until the lumps were gone. Nia was not allowed to use the stove alone, so she tiptoed down the hall and woke up Dad. He yawned, smiled, and turned on the burner.',
            'While Dad flipped the pancakes, Theo picked three daisies from the yard and put them in a glass of water. Meanwhile, Nia set a tray with a napkin, a fork, and a little jar of syrup.',
            'At last, the pancakes were ready. The three of them carried the tray upstairs and sang “Happy Birthday” as loudly as they could. Mom sat up, laughing. “This is the best birthday breakfast ever,” she said. “But who is going to clean the kitchen?”',
            'Theo pointed at Dad. Dad pointed at Nia. Nia just grinned.'],
          qs: [
            ['What did Nia do first?', 'She read the recipe out loud.', ['She measured the pancake mix.', 'She woke up Dad.', 'She set a tray with a napkin.'], 'Look for the word First in paragraph 2.', 'Paragraph 2 begins "<b>First</b>, Nia read the recipe…" Everything else came after.'],
            ['What happened just after Theo cracked the egg?', 'Nia fished a piece of shell out with a spoon.', ['Nia measured two cups of mix.', 'They poured in the milk.', 'Dad turned on the burner.'], 'Reread the end of paragraph 2. Careful: one choice happened at the same time, not after.', 'A piece of shell fell in, so Nia fished it out. Measuring happened <i>while</i> Theo cracked the egg, and the milk came later (<b>Then</b>, paragraph 3).'],
            ['Which two things happened at the same time?', 'Dad flipped pancakes and Theo picked daisies.', ['Nia read the recipe and Dad turned on the burner.', 'Mom sat up and Theo cracked an egg.', 'They sang and Nia set the tray.'], 'Look for the signal words <i>while</i> and <i>meanwhile</i>.', 'Paragraph 4: "<b>While</b> Dad flipped the pancakes, Theo picked three daisies."'],
            { seq: ['Nia read the recipe.', 'They stirred out the lumps.', 'Dad turned on the burner.', 'They sang “Happy Birthday.”'] },
            ['In paragraph 5, the words "At last" tell you that —', 'the pancakes were finally done after many steps', ['the pancakes were made the night before', 'the pancakes were the first thing they made', 'Mom ate the pancakes slowly'], '"At last" is an ending signal. What does it say about the wait?', '<b>At last</b> signals the end of a sequence: after all the steps, the pancakes were finally ready.'],
            { open: 'Retell how the children made the pancake batter, in order. Use at least three signal words.', sample: 'First, Nia read the recipe out loud. Next, she measured the mix while Theo cracked an egg. Then they poured in the milk and stirred out the lumps. After that, they woke Dad to cook the pancakes.', check: RETELL, hint: 'Paragraphs 2 and 3 tell the batter steps.', sol: 'A good answer keeps the steps in the story’s order: recipe → mix and egg → milk and stirring → Dad cooks.' },
          ] },
        { title: 'The Missing Library Book', paras: [
            '“Library books are due tomorrow,” Mr. Ortiz reminded the class. Jada’s stomach dropped. Where was <i>The Secret of Pine Hollow</i>?',
            'She closed her eyes and thought back. This morning she had eaten breakfast in a hurry, and she was sure the book had not been on the table. Last night, she had read two chapters on the couch. And before that, right after school, she had read in the tree house while she waited for her brother.',
            'At lunch, Jada told her best friend Pilar about the missing book. “Let’s make a plan,” Pilar said. “Start with the last place you remember reading it.”',
            '“The couch,” Jada said. As soon as she got home, she checked under every cushion. She found a sock, two crayons, and a dime, but no book.',
            'Next, she searched the tree house. The book was not there either. Then she remembered something. After reading on the couch last night, she had carried the book upstairs and used it to prop open her window because her room was so hot!',
            'Jada raced up the stairs. There was the book, holding the window open just a crack. She hugged it, then put it straight into her backpack so she would not forget it again.'],
          qs: [
            ['Which of these happened FIRST?', 'Jada read in the tree house.', ['Jada read on the couch.', 'Mr. Ortiz reminded the class about library books.', 'Jada checked under the cushions.'], 'The story does not start at the beginning. Look for "before that" in paragraph 2.', 'Paragraph 2 says that <b>before</b> reading on the couch, right after school the day before, she read in the tree house.'],
            ['The words "thought back" in paragraph 2 tell you that the author is about to —', 'tell about things that happened earlier', ['tell what will happen tomorrow', 'describe a dream', 'skip to the end of the story'], '"Back" points to the past.', 'Jada remembers earlier events, so the author jumps back in time (a flashback).'],
            ['Where did Jada search first after school?', 'under the couch cushions', ['in the tree house', 'by her bedroom window', 'on the kitchen table'], 'Find "As soon as she got home."', 'As soon as she got home, she checked the couch. <b>Next</b> she searched the tree house.'],
            ['When did Jada use the book to prop open her window?', 'after reading on the couch the night before', ['right after school, before she read in the tree house', 'after she searched the tree house', 'at lunch with Pilar'], 'Reread paragraph 5. Look for "After" and "had."', '"After reading on the couch last night, she <b>had</b> carried the book upstairs." This happened before the story’s school day.'],
            { seq: ['Jada read in the tree house.', 'Jada read two chapters on the couch.', 'Mr. Ortiz reminded the class.', 'Jada found the book holding the window open.'], hint: 'Some of these are told as memories. Put them where they really happened in time.' },
            { open: 'List the places Jada read the book, in the order she read in them. Which clue words helped you?', sample: 'First she read in the tree house right after school. Then she read on the couch last night. After that she carried it upstairs to her window. The clue words "before that," "last night," and "after reading on the couch" helped me.', check: EVIDENCE, hint: 'Paragraphs 2 and 5 hold the memories.', sol: 'The real order is tree house → couch → window. The words <i>before that</i>, <i>last night</i>, and <i>had</i> show the past.' },
          ] },
        { title: 'Operation Snow Fort', paras: [
            'The snow started on Thursday night. By Friday morning, it was so deep that school was canceled. Marcus and his neighbor Ivy pulled on their boots and met in the backyard.',
            '“Let’s build the biggest snow fort on Maple Street,” Ivy said. First, they drew a big circle in the snow with a stick to show where the walls would go. Next, they packed snow into a plastic bin, flipped it over, and tapped the bottom. A perfect snow block slid out. They made blocks until their arms ached.',
            'Then they stacked the blocks around the circle, pressing extra snow into the cracks like glue. When the walls were as high as their shoulders, Marcus found an old sled to use as a roof over one corner.',
            'At noon, Marcus’s dad called them in for grilled cheese and hot cocoa. While they ate, their wet mittens dried on the heater.',
            'After lunch, they went back outside to add the finishing touches. Ivy poked two windows in the wall with a stick, and Marcus stuck a flag made from a red scarf on top.',
            'Finally, as the sun went down, they crawled inside and sat in the blue shadow of their fort. “Same time tomorrow?” Marcus asked. Ivy nodded. “We need a tunnel.”'],
          qs: [
            ['What did the friends do right after they drew the circle?', 'They made snow blocks with a plastic bin.', ['They stacked the blocks into walls.', 'They ate grilled cheese.', 'They poked windows in the wall.'], 'Find "Next" in paragraph 2.', 'After the circle (First), <b>Next</b> they packed snow into a bin to make blocks.'],
            ['When did Ivy poke the windows?', 'after lunch', ['before they stacked the blocks', 'on Thursday night', 'while their mittens dried'], 'Find the word "windows."', 'Paragraph 5 begins "<b>After lunch</b>" and tells about the windows.'],
            ['What was happening while the friends ate lunch?', 'Their mittens were drying on the heater.', ['Marcus was putting a flag on top.', 'Snow was starting to fall.', 'Ivy was drawing a circle.'], 'Find the word "While."', '"<b>While</b> they ate, their wet mittens dried on the heater."'],
            { seq: ['Snow began to fall.', 'School was canceled.', 'Marcus put a sled roof on one corner.', 'Marcus added a red scarf flag.'] },
            ['What do Marcus and Ivy plan to do next?', 'add a tunnel to the fort', ['go back to school', 'knock the fort down', 'build a fort on another street'], 'Read the last paragraph.', 'Ivy says "We need a tunnel," and they agree to meet at the same time tomorrow.'],
            { open: 'Explain how Ivy and Marcus built the walls of the fort, in order. Use at least three signal words.', sample: 'First, they drew a circle in the snow to show where the walls would go. Next, they made snow blocks with a plastic bin. Then they stacked the blocks around the circle. Finally, they pressed extra snow into the cracks like glue.', check: RETELL, hint: 'Paragraphs 2 and 3.', sol: 'The wall steps are: draw the circle → make blocks → stack them → fill the cracks.' },
          ] },
        { title: 'Kai’s First Dive', paras: [
            'All summer, Kai had watched the big kids at the town pool. They climbed the ladder, walked to the end of the diving board, and sprang into the deep end. Kai always stayed on the steps of the shallow end.',
            'In June, Kai signed up for swimming lessons. During the first week, Coach Bea taught him to blow bubbles and float on his back. The second week, he learned to kick and paddle across the pool without stopping.',
            'By the end of July, Kai could swim the whole length of the pool. “You’re ready for the diving board,” Coach Bea said. Kai’s knees felt wobbly, but he nodded.',
            'On the last day of lessons, Kai climbed the ladder one step at a time. He walked to the end of the board and looked down. The water seemed very far away. Then he remembered what Coach Bea had told him: “Point your arms, tuck your chin, and lean.”',
            'Kai pointed his arms. He tucked his chin. He leaned… and splash! A second later he popped up, sputtering and grinning.',
            'Everyone cheered. His big sister Lani gave him two thumbs up from the edge of the pool. “Again!” Kai shouted, and he swam straight to the ladder.'],
          qs: [
            ['What did Kai learn during the first week of lessons?', 'to blow bubbles and float on his back', ['to kick and paddle across the pool', 'to dive off the board', 'to swim the whole length of the pool'], 'Find "During the first week."', 'Paragraph 2: "During the first week, Coach Bea taught him to blow bubbles and float." Kicking came the <b>second</b> week.'],
            ['When did Coach Bea say Kai was ready for the diving board?', 'by the end of July', ['during the first week', 'in early June', 'after his first dive'], 'Find the words "You’re ready."', 'Paragraph 3 begins "<b>By the end of July</b>."'],
            ['In paragraph 4, Kai remembers what Coach Bea "had told him." When did she say those words?', 'at some time before Kai climbed the ladder', ['while Kai stood on the end of the board', 'after Kai’s first dive', 'during the next summer'], 'The helping word <i>had</i> points to an earlier time.', '"Had told" means she said it earlier, before this moment on the board. The story does not say exactly when, so the other choices go beyond the text.'],
            { seq: ['Kai pointed his arms.', 'Kai tucked his chin.', 'Kai leaned forward.', 'Kai popped up out of the water.'] },
            ['Which event happened LAST in the story?', 'Kai swam to the ladder to dive again.', ['Kai climbed the ladder one step at a time.', 'Coach Bea said Kai was ready.', 'Kai popped up, sputtering and grinning.'], 'Look at the very end of the story.', 'The last sentence says he shouted "Again!" and swam straight to the ladder.'],
            { open: 'How did Kai get ready to dive? Tell at least three steps in order, from June to his first dive. Use signal words or times.', sample: 'In June, Kai signed up for swimming lessons. During the first week, he learned to blow bubbles and float. Then he learned to kick and paddle. By the end of July, he could swim the whole pool, so Coach Bea said he was ready to dive.', check: RETELL, hint: 'Paragraphs 2 and 3 tell the order with times.', sol: 'The steps go June → first week → second week → end of July → the last day of lessons.' },
          ] },
        { title: 'The Lemonade Stand', paras: [
            'Saturday was going to be the hottest day of the summer, so Rosa and Sam decided to open a lemonade stand.',
            'On Friday afternoon, they made a list of what they needed: lemons, sugar, cups, ice, and a sign. Then they asked Rosa’s grandmother if they could borrow her folding table. “Of course,” she said, “as long as you bring it back.”',
            'Early Saturday morning, Sam squeezed twelve lemons while Rosa stirred sugar into a pitcher of cold water. Next, they poured in the lemon juice and tasted it. “Too sour!” Sam said with a squint, so Rosa added a little more sugar.',
            'After that, they painted a sign: LEMONADE 50¢. They set up the table at the corner by the park, where lots of people walk their dogs.',
            'For the first hour, only one person stopped. Rosa started to worry. Then the soccer game in the park ended, and twenty thirsty players and parents lined up at once! By noon, the pitcher was empty.',
            'Later that afternoon, the friends counted their money: fourteen dollars. They returned the table to Rosa’s grandmother, along with one last cup of lemonade they had saved just for her.'],
          qs: [
            ['What did the friends do first?', 'They made a list of what they needed.', ['They squeezed twelve lemons.', 'They painted a sign.', 'They set up the table by the park.'], 'Which paragraph has the earliest day?', 'The list was made on <b>Friday afternoon</b>, before everything that happened on Saturday.'],
            ['What was Rosa doing while Sam squeezed the lemons?', 'stirring sugar into a pitcher of water', ['painting the sign', 'borrowing a table', 'counting the money'], 'Find the word "while."', '"Sam squeezed twelve lemons <b>while</b> Rosa stirred sugar into a pitcher."'],
            ['What happened right after the soccer game ended?', 'Many players and parents lined up.', ['Only one person stopped.', 'The friends counted fourteen dollars.', 'The friends painted their sign.'], 'Reread paragraph 5.', 'The game ended "and twenty thirsty players and parents lined up at once!"'],
            { seq: ['Rosa and Sam asked to borrow a table.', 'Sam said the lemonade was too sour.', 'The pitcher was empty.', 'The friends counted their money.'] },
            ['Which words tell WHEN the stand ran out of lemonade?', 'By noon', ['Early Saturday morning', 'For the first hour', 'On Friday afternoon'], 'Find the word "empty."', '"<b>By noon</b>, the pitcher was empty."'],
            { open: 'Tell how Rosa and Sam made the lemonade, in order. Use at least three signal words.', sample: 'First, Sam squeezed the lemons while Rosa stirred sugar into cold water. Next, they poured in the lemon juice and tasted it. Then Rosa added more sugar because it was too sour. After that, they painted a sign.', check: RETELL, hint: 'Paragraph 3 has the lemonade steps.', sol: 'Squeeze lemons and stir sugar water (same time) → pour in juice → taste → add more sugar.' },
          ] },
        { title: 'Surprise for Ms. Patel', paras: [
            'Everyone in Room 12 knew that Ms. Patel was moving to a new school. On her last Friday, the class planned a surprise party.',
            'At 1:00, Ms. Patel walked to the office for a meeting. As soon as the door closed behind her, the class sprang into action. Diego and Hana hung a paper banner across the whiteboard. Meanwhile, Leo and Grace set out cups, napkins, and a plate of cookies that Grace’s dad had baked the night before.',
            'Then everyone signed a giant card. Some students drew pictures of Ms. Patel reading to them. Others wrote “We will miss you!” in big bubble letters.',
            'At 1:25, Hana peeked out the door. “She’s coming!” she whispered. The students turned off the lights and crouched behind their desks.',
            'The door opened. Ms. Patel flicked on the lights, and the class jumped up and shouted, “Surprise!” Ms. Patel put her hand over her heart. Her eyes filled with happy tears.',
            'After the party, she read the giant card out loud, one message at a time. Before she left that afternoon, she gave each student a bookmark with a note on it: “Keep reading. I’ll be cheering for you.”'],
          qs: [
            ['When were the cookies baked?', 'the night before the party', ['while the class hung the banner', 'after Ms. Patel came back', 'at 1:25'], 'Look for "had baked."', 'Grace’s dad <b>had baked</b> them <b>the night before</b> — earlier than everything else in the story.'],
            ['What were Leo and Grace doing while Diego and Hana hung the banner?', 'setting out cups, napkins, and cookies', ['signing the giant card', 'peeking out the door', 'turning off the lights'], 'Find the word "Meanwhile."', '<b>Meanwhile</b> means at the same time: Leo and Grace set out the food.'],
            ['What happened just after Hana whispered, "She’s coming!"?', 'The students turned off the lights and hid.', ['Ms. Patel flicked on the lights.', 'Hana peeked out the door.', 'Everyone signed a giant card.'], 'Reread paragraph 4.', 'Right after the whisper, "the students turned off the lights and crouched behind their desks."'],
            { seq: ['Ms. Patel went to a meeting.', 'The class signed a giant card.', 'The students hid behind their desks.', 'Ms. Patel read the card out loud.'] },
            ['Which words in paragraph 2 show that two things happened at the same time?', 'Meanwhile', ['As soon as', 'At 1:00', 'the night before'], 'One of these means "at the same time."', '<b>Meanwhile</b> shows two things happening at once. <i>As soon as</i> means "right after."'],
            { open: 'The class had less than half an hour to get ready. List what they did in order, from 1:00 to 1:25.', sample: 'At 1:00, Ms. Patel left for her meeting. As soon as the door closed, Diego and Hana hung a banner while Leo and Grace set out the food. Then everyone signed a giant card. At 1:25, Hana saw Ms. Patel coming, so they turned off the lights and hid.', check: RETELL, hint: 'Use the times in paragraphs 2 and 4.', sol: 'The order is: Ms. Patel leaves (1:00) → banner and food (same time) → card → lights off and hide (1:25).' },
          ] },
        { title: 'Grandpa’s Dragon Kite', paras: [
            'Every spring, Grandpa and I fly the dragon kite at Seaview Park. Today, while we waited for the wind to pick up, I asked him where the kite came from.',
            'Grandpa smiled and looked out at the water. “When I was about your age,” he said, “my father and I made that kite together. First, we cut thin strips of bamboo for the frame. Then we tied the strips into a cross with strong string. After that, we glued red paper over the frame and painted a dragon face on it.”',
            '“Did it fly the first time?” I asked.',
            '“Not at all!” Grandpa laughed. “It crashed nose-first into the sand. So we added a long tail made of rags, and the next day it flew higher than any kite on the beach.”',
            'Just then, a strong breeze ruffled the grass. Grandpa handed me the spool. I ran along the beach, and the dragon rose into the sky, its long tail snapping behind it.',
            'Someday, I want to build a kite with my own kids, just like Grandpa and his father did.'],
          qs: [
            ['Which of these happened FIRST?', 'Grandpa and his father cut strips of bamboo.', ['The narrator asked where the kite came from.', 'The dragon kite rose into the sky at Seaview Park.', 'The kite crashed into the sand.'], 'Grandpa’s story is about long ago. Which step did he and his father do first?', 'The bamboo strips were cut "when I was about your age" — long before today, and before the crash.'],
            ['Paragraphs 2–4 are mostly about —', 'events from long ago, when Grandpa was a boy', ['what the narrator will do someday', 'what happens at the park today', 'how to buy a kite at a store'], 'Look for "When I was about your age."', 'Grandpa is remembering his childhood, so these paragraphs are a flashback.'],
            ['What did Grandpa and his father do right after the kite crashed?', 'They added a long tail made of rags.', ['They glued red paper over the frame.', 'They tied the strips into a cross.', 'They gave the kite to the narrator.'], 'Reread paragraph 4.', '"It crashed nose-first into the sand. <b>So</b> we added a long tail made of rags."'],
            ['Which words in paragraph 5 bring the story back to today?', 'Just then', ['When I was about your age', 'the next day', 'Someday'], 'Which words connect to the moment when they were waiting for wind?', '<b>Just then</b> returns to today’s moment at the park, when the wind picks up.'],
            { seq: ['They cut bamboo strips.', 'They tied the strips into a cross.', 'They glued red paper on the frame.', 'They added a tail made of rags.'] },
            { open: 'This story does not tell events in the order they happened. Which part happened long ago, and which part happens today? Use clue words from the story.', sample: 'Paragraphs 2 to 4 happened long ago, because Grandpa says "When I was about your age." Paragraphs 1 and 5 happen today, because the narrator says "Today" and "Just then" when the wind comes.', check: EVIDENCE, hint: 'Look for "Today," "When I was about your age," and "Just then."', sol: 'The kite-building is a flashback (long ago). The waiting and flying happen today.' },
          ] },
        { title: 'Omar’s Volcano', paras: [
            'Omar had two weeks until the science fair. He wanted to make a volcano that really erupted.',
            'On Monday, he made a cone out of cardboard and covered it with strips of newspaper dipped in flour paste. The paste took three days to dry, so he had to wait. While he waited, he read about real volcanoes and wrote facts on note cards.',
            'When the cone was hard, Omar painted it brown and gray. He pushed a small plastic cup into the top to be the crater.',
            'The night before the fair, Omar tested his volcano in the backyard. He put two spoonfuls of baking soda in the cup. Next, he added a squirt of dish soap and a few drops of red food coloring. Last, he poured in some vinegar. Fizzy red foam bubbled over the top and ran down the sides.',
            '“It works!” he shouted. Then he noticed that the foam had soaked the bottom of the cardboard. Quickly, he dried it with a towel and set the volcano on a tray.',
            'At the fair, a crowd gathered when Omar poured in the vinegar. The judges gave him a blue ribbon, and Omar’s little sister asked if they could make another volcano at home.'],
          qs: [
            ['What did Omar do while the paste dried?', 'He read about volcanoes and wrote facts on note cards.', ['He painted the cone brown and gray.', 'He tested the volcano in the backyard.', 'He pushed a cup into the top.'], 'Find the word "While."', '"<b>While</b> he waited, he read about real volcanoes." He painted only <i>when the cone was hard</i>.'],
            ['In his test, what did Omar put in the cup LAST?', 'vinegar', ['baking soda', 'dish soap', 'red food coloring'], 'Look for an ending signal word in paragraph 4.', '"<b>Last</b>, he poured in some vinegar."'],
            ['When did Omar test the volcano?', 'the night before the fair', ['on Monday', 'while the paste dried', 'at the fair'], 'Find the word "tested."', 'Paragraph 4 begins "<b>The night before the fair</b>."'],
            { seq: ['Omar made a cardboard cone.', 'Omar painted the cone.', 'Omar tested the volcano in the backyard.', 'The judges gave Omar a blue ribbon.'] },
            ['What did Omar do right after he noticed the soaked cardboard?', 'He dried it with a towel.', ['He poured in more vinegar.', 'He painted it again.', 'He wrote facts on note cards.'], 'Read paragraph 5.', '"<b>Quickly</b>, he dried it with a towel and set the volcano on a tray."'],
            { open: 'Write the steps Omar followed to make his volcano erupt, in order. Use signal words.', sample: 'First, he put two spoonfuls of baking soda in the cup. Next, he added dish soap and red food coloring. Last, he poured in the vinegar, and red foam bubbled over the top.', check: RETELL, hint: 'Paragraph 4 has the eruption steps.', sol: 'Baking soda → soap and food coloring → vinegar → foam.' },
          ] },
        { title: 'Pepper Learns to Sit', paras: [
            'When the Kim family brought home their new puppy, Pepper, she did not know a single trick. She chewed shoes, chased her tail, and barked at the vacuum cleaner.',
            'Ji-woo wanted to teach Pepper to sit. First, she watched a video made by a dog trainer. The trainer said to use small treats and to keep lessons short.',
            'On Monday, Ji-woo held a treat above Pepper’s nose and slowly moved it back over her head. Pepper’s bottom went down to the floor! Ji-woo said “Sit!” and gave her the treat right away. They practiced five times, and then Pepper ran off to play.',
            'On Tuesday and Wednesday, they practiced again. Each day, Pepper sat a little faster.',
            'By Thursday, Ji-woo did not need to hold the treat over Pepper’s head. She just said “Sit!” and Pepper sat. Ji-woo still gave her a treat afterward, of course.',
            'On Saturday, Grandma came to visit. “Watch this,” Ji-woo said proudly. “Pepper, sit!” Pepper sat… and then she rolled over and waited, as if she were hoping for two treats instead of one. Everyone laughed. “I guess that is our next lesson,” said Ji-woo.'],
          qs: [
            ['What did Ji-woo do before she started teaching Pepper?', 'She watched a video made by a dog trainer.', ['She held a treat above Pepper’s nose.', 'She showed Grandma the trick.', 'She practiced with Pepper five times.'], 'Look for the word "First" in paragraph 2.', '"<b>First</b>, she watched a video made by a dog trainer." The lessons began on Monday.'],
            ['On which day did Pepper first sit without a treat held over her head?', 'Thursday', ['Monday', 'Wednesday', 'Saturday'], 'Find the words "did not need to hold the treat."', 'Paragraph 5: "<b>By Thursday</b>, Ji-woo did not need to hold the treat over Pepper’s head."'],
            ['What happened right after Pepper sat for Grandma?', 'Pepper rolled over.', ['Ji-woo watched a video.', 'Pepper barked at the vacuum.', 'Pepper ran off to play.'], 'Reread paragraph 6.', '"Pepper sat… <b>and then</b> she rolled over."'],
            { seq: ['The Kim family brought Pepper home.', 'Ji-woo watched a training video.', 'Pepper sat when she only heard the word.', 'Grandma came to visit.'] },
            ['The words "By Thursday" tell you that —', 'Pepper learned the trick over several days of practice', ['Pepper learned the trick in one afternoon', 'Grandma came to visit on Thursday', 'the lessons stopped on Monday'], 'What had happened on the days before Thursday?', 'Pepper practiced on Monday, Tuesday, and Wednesday. <b>By Thursday</b> she had learned it.'],
            { open: 'How did Pepper’s sitting change from Monday to Thursday? Use the days of the week in your answer.', sample: 'On Monday, Pepper sat only when Ji-woo moved a treat over her head. On Tuesday and Wednesday, she sat a little faster each day. By Thursday, she sat when she just heard the word "Sit!"', check: EVIDENCE, hint: 'Paragraphs 3, 4, and 5 each start with a day.', sol: 'Monday: needs the treat over her head → Tuesday and Wednesday: faster → Thursday: sits on the word alone.' },
          ] },
        { title: 'The Tulip Surprise', paras: [
            'In September, Mr. Lewis’s third graders turned an empty corner of the schoolyard into a garden bed. They pulled weeds, raked the dirt smooth, and mixed in two bags of compost.',
            'In October, they planted tulip bulbs about six inches deep, with the pointy ends facing up. “They will rest all winter,” Mr. Lewis explained. “The cold actually helps them bloom.”',
            'All through December and January, the garden bed was covered with snow. Some students worried that the bulbs had frozen. Mr. Lewis just smiled and said, “Wait and see.”',
            'In March, after the snow melted, tiny green tips poked up through the soil. By April, the stems were as tall as a ruler, and fat buds sat on top of them.',
            'Then, one warm morning in early May, Amara rushed into the classroom. “Come quick!” she shouted. The whole class ran outside. The garden bed was full of red, yellow, and purple tulips.',
            'The students took turns writing about the flowers in their science journals. Before school ended in June, they planned what to plant the next fall.'],
          qs: [
            ['What did the class do first?', 'They pulled weeds and raked the dirt.', ['They planted tulip bulbs.', 'They wrote in their science journals.', 'They saw green tips poke up.'], 'Which month comes first in the story?', 'In <b>September</b> they got the garden bed ready. The bulbs went in during October.'],
            ['When did the green tips first appear?', 'in March, after the snow melted', ['in October', 'in January', 'in early May'], 'Find the words "green tips."', 'Paragraph 4: "<b>In March, after the snow melted</b>, tiny green tips poked up."'],
            { seq: ['The class mixed compost into the dirt.', 'The class planted tulip bulbs.', 'Snow covered the garden bed.', 'Buds formed on top of the stems.'] },
            ['What happened right after Amara shouted, "Come quick!"?', 'The whole class ran outside.', ['Amara rushed into the classroom.', 'The students planted bulbs.', 'The class planned next fall’s garden.'], 'Reread paragraph 5.', 'Right after she shouted, "The whole class ran outside."'],
            ['The months in this story mostly help the reader —', 'follow the order of events through the school year', ['learn how to spell the months', 'know what the weather will be next year', 'find out who planted the bulbs'], 'Why would an author start so many paragraphs with a month?', 'Each month is a time signal, so the reader can follow the garden from September to June.'],
            { open: 'Tell how the tulips changed from October to May. Use at least three months or time words.', sample: 'In October, the bulbs were planted under the soil. In March, after the snow melted, tiny green tips poked up. By April, the stems were as tall as a ruler with buds on top. Then in May, the tulips bloomed in red, yellow, and purple.', check: RETELL, hint: 'Paragraphs 2, 4, and 5.', sol: 'Bulbs (October) → green tips (March) → tall stems and buds (April) → flowers (May).' },
          ] },
        { title: 'Where Is Peanut?', paras: [
            'On Monday morning, the door of the class hamster’s cage was open, and Peanut was gone. Ms. Rivera looked at the empty cage and frowned. “Who fed Peanut last?” she asked.',
            'Owen raised his hand slowly. He thought back to Friday afternoon. He had filled Peanut’s food dish and given her fresh water. Then the bell had rung, and he had hurried to catch his bus. He could not remember closing the little door.',
            '“Let’s search,” said Ms. Rivera. First, the class looked under every desk and behind the bookshelves. Next, they checked the coat closet. Meanwhile, Lena noticed something on the floor: a trail of sunflower-seed shells leading toward the reading corner.',
            'The class followed the trail on tiptoe. It led past the beanbag chairs and stopped at the bottom shelf, where the big dictionary was kept. Behind the dictionary, they heard a tiny rustling sound.',
            'Ms. Rivera slid the dictionary out. There was Peanut, curled up in a nest of shredded paper, with her cheeks stuffed full of seeds. She had been busy all weekend!',
            'After Peanut was safely back in her cage, Owen made a sign and taped it to the cage door: CHECK THE DOOR! From then on, every helper read the sign before leaving.'],
          qs: [
            ['Which of these happened FIRST?', 'Owen filled Peanut’s food dish.', ['Ms. Rivera found the cage door open.', 'Lena noticed the trail of shells.', 'The class checked the coat closet.'], 'Owen “thought back.” What happened on Friday?', 'Owen filled the dish on Friday afternoon. Everything else happened on Monday. The words <b>thought back</b> and <b>had filled</b> point to the earlier time.'],
            ['What did the class do right after they looked under the desks and behind the bookshelves?', 'They checked the coat closet.', ['They followed a trail of shells.', 'They slid out the dictionary.', 'They made a sign.'], 'Find “First” and “Next” in paragraph 3.', '<b>First</b> they looked under desks and behind shelves. <b>Next</b> they checked the coat closet.'],
            ['Which signal word shows that Lena found the shells while the class was searching?', 'Meanwhile', ['First', 'Next', 'From then on'], 'Look for a same-time word in paragraph 3.', '<b>Meanwhile</b> means “at the same time.” While the others searched, Lena spotted the trail.'],
            { seq: ['Owen hurried to catch his bus.', 'Ms. Rivera found the empty cage.', 'The class followed the trail of shells.', 'Owen taped a sign to the cage.'], hint: 'One event is a memory from Friday. Put it where it really happened in time.' },
            ['The words “She had been busy all weekend!” tell you that Peanut —', 'made her nest between Friday and Monday', ['made her nest while the class was searching', 'will make a nest next weekend', 'made her nest a year ago'], '“Had been” and “all weekend” point back in time.', 'Peanut built her nest and stuffed her cheeks over the weekend, before the class found her on Monday.'],
            { open: 'Tell how the class found Peanut, in order. Use at least three signal words.', sample: 'First, the class looked under the desks and behind the bookshelves. Next, they checked the coat closet. Meanwhile, Lena found a trail of seed shells. Then they followed the trail to the bottom shelf. Finally, Ms. Rivera slid out the dictionary and found Peanut.', check: RETELL, hint: 'Paragraphs 3, 4, and 5.', sol: 'Search desks and shelves → coat closet (meanwhile, Lena finds the trail) → follow the trail → move the dictionary → Peanut!' },
          ] },
        { title: 'The Aquarium Scavenger Hunt', paras: [
            'The fourth graders at Hill Street School had been waiting all year for their trip to the aquarium. At 8:00 on Thursday, they climbed onto two yellow buses, each student holding a lunch bag and a clipboard.',
            'The drive took an hour. On the way, Mr. Chen handed out a scavenger hunt list: find a shark, a seahorse, a sea star, and an octopus. Tasha and her partner, Ben, read the list three times.',
            'At 9:00, the buses pulled up to the aquarium. First, the class walked through a glass tunnel. Sharks and rays glided right over their heads! Tasha checked “shark” off the list. Next, they visited the coral reef tank, where Ben spotted a tiny seahorse holding on to a plant with its tail.',
            'At 11:30, the class ate lunch on the benches outside. While they ate, a seagull landed on the railing and stared at Ben’s sandwich. Ben ate faster.',
            'After lunch, the class went to the touch pool. A worker showed them how to touch a sea star gently with two fingers. It felt bumpy and stiff. Then Tasha noticed that they still had not found an octopus, and they had only fifteen minutes left.',
            'Tasha and Ben hurried to the last room. At first, the octopus tank looked empty. Then one of the rocks seemed to move. The octopus had changed its color to match the rocks! Ben checked the last box just as Mr. Chen called, “Time for the buses!”'],
          qs: [
            ['What did the class do first at the aquarium?', 'They walked through a glass tunnel.', ['They visited the coral reef tank.', 'They ate lunch on the benches.', 'They went to the touch pool.'], 'Find “First” in paragraph 3.', '“<b>First</b>, the class walked through a glass tunnel.” The reef tank came <b>next</b>.'],
            ['The buses left school at 8:00. At what time did they reach the aquarium?', '9:00', ['8:00', '11:30', '10:00'], 'The drive took an hour.', 'An hour after 8:00 is 9:00, and paragraph 3 says “<b>At 9:00</b>, the buses pulled up.”'],
            ['What happened while the class ate lunch?', 'A seagull landed and stared at Ben’s sandwich.', ['Tasha found the octopus.', 'Ben spotted a seahorse.', 'Mr. Chen handed out the list.'], 'Find the word “While” in paragraph 4.', '“<b>While</b> they ate, a seagull landed on the railing.”'],
            { seq: ['Mr. Chen handed out the scavenger hunt list.', 'Tasha checked “shark” off the list.', 'The class touched a sea star.', 'Ben checked the last box.'] },
            ['Which animal on the list did Tasha and Ben find LAST?', 'the octopus', ['the seahorse', 'the shark', 'the sea star'], 'Read paragraphs 5 and 6.', 'They still had not found the octopus after the touch pool. They found it in the last room, just before it was time to leave.'],
            { open: 'At first, the octopus tank “looked empty.” Tell what happened next, in order. Use the signal words in paragraph 6.', sample: 'At first, the tank looked empty. Then one of the rocks seemed to move, and Tasha and Ben saw that the octopus had changed color to match the rocks. Ben checked the last box just as Mr. Chen called that it was time for the buses.', check: EVIDENCE, hint: 'Look for “At first,” “Then,” and “just as.”', sol: 'At first: the tank looks empty → Then: a “rock” moves — it is the octopus → Ben checks the box <i>just as</i> it is time to go.' },
          ] },
    ];

    // ── 10. Nonfiction: life cycles, how things are made, history, directions ──
    const NONFIC = [
        { title: 'From Egg to Butterfly', tag: 'Science article', paras: [
            'A monarch butterfly goes through four big changes in its life. Scientists call these changes <b>metamorphosis</b> (met-uh-MOR-fuh-sis).',
            'The first stage is the egg. A female monarch lays each tiny egg on the underside of a milkweed leaf. Milkweed is the only plant that monarch caterpillars can eat.',
            'After about four days, a caterpillar, or larva, hatches. Its first meal is its own eggshell! Next, it begins munching milkweed leaves. The caterpillar grows so quickly that it gets too big for its skin. It sheds, or molts, its skin several times in about two weeks.',
            'When the caterpillar is fully grown, it hangs upside down from a twig in the shape of the letter J. Then its skin splits one last time, and underneath is a green case called a chrysalis. This is the pupa stage. Inside the chrysalis, the caterpillar’s body is changing completely.',
            'About ten days later, the chrysalis turns clear, and you can see orange and black wings folded inside. Finally, the case cracks open and an adult butterfly crawls out. At first its wings are wet and crumpled. The butterfly pumps fluid into them and waits a few hours for them to dry before it can fly.',
            'Soon the new butterfly will find a mate, and the cycle will begin again with a tiny egg.'],
          qs: [
            ['What does the caterpillar eat first?', 'its own eggshell', ['milkweed leaves', 'flower nectar', 'the chrysalis'], 'Look for the words "first meal."', '"Its <b>first</b> meal is its own eggshell! <b>Next</b>, it begins munching milkweed."'],
            ['What happens right after the caterpillar hangs in the shape of a J?', 'Its skin splits and shows a green chrysalis.', ['It molts for the first time.', 'It pumps fluid into its wings.', 'It hatches from the egg.'], 'Reread paragraph 4.', '"<b>Then</b> its skin splits one last time, and underneath is a green case called a chrysalis."'],
            ['What must happen before the new butterfly can fly?', 'Its wings must dry.', ['It must find milkweed.', 'It must lay eggs.', 'It must molt again.'], 'Read the end of paragraph 5.', 'It "waits a few hours for them to dry <b>before</b> it can fly."'],
            { seq: ['A caterpillar hatches.', 'The caterpillar molts as it grows.', 'The chrysalis turns clear.', 'The butterfly pumps fluid into its wings.'] },
            ['Why does the author end with "the cycle will begin again"?', 'to show that the stages repeat over and over', ['to tell that butterflies live forever', 'to explain how to raise a butterfly', 'to show that the egg is the last stage'], 'What is a cycle?', 'A cycle goes around and repeats: the new butterfly lays eggs, and the stages start over.'],
            { open: 'Name the four stages of a monarch’s life in order. Write one detail about each stage.', sample: 'First is the egg, which is laid on a milkweed leaf. Second is the caterpillar (larva), which eats milkweed and molts. Third is the chrysalis (pupa), where its body changes completely. Last is the adult butterfly, which dries its wings and flies.', check: ['I named all four stages.', 'The stages are in the right order: egg, caterpillar, chrysalis, butterfly.', 'I gave one detail from the article for each stage.'], hint: 'Each stage has its own paragraph.', sol: 'Egg → caterpillar (larva) → chrysalis (pupa) → adult butterfly.' },
          ] },
        { title: 'Tadpole to Frog', tag: 'Science article', paras: [
            'A frog starts its life in the water and ends up hopping on land. How does that happen? It changes, step by step.',
            'In spring, a female frog lays hundreds of jelly-covered eggs in a pond. The clump of eggs is called frogspawn. The jelly protects the eggs and keeps them from drying out.',
            'After one to three weeks, tadpoles wiggle out of the eggs. A tadpole looks more like a tiny fish than a frog. It has a long tail for swimming, and it breathes through gills, just as a fish does.',
            'Over the next several weeks, the tadpole begins to change. First, two back legs sprout near its tail. A little later, two front legs pop out. Meanwhile, lungs are forming inside its body so that it will be able to breathe air.',
            'Next, the tadpole’s tail slowly gets shorter. The tail does not fall off. Instead, the tadpole’s body takes it in and uses it for food! Now the young animal is called a froglet. It looks like a small frog with a stubby tail.',
            'Finally, the tail is gone, and the young frog climbs out onto land. In two or three years, it will be grown up and ready to lay eggs of its own.'],
          qs: [
            ['After the tadpole hatches, which change happens first?', 'Two back legs sprout.', ['Two front legs pop out.', 'The tail gets shorter.', 'It climbs onto land.'], 'Look for "First" in paragraph 4.', '"<b>First</b>, two back legs sprout." The front legs come "a little later."'],
            ['What is happening at the same time as the legs are growing?', 'Lungs are forming inside its body.', ['The eggs are hatching.', 'The tail is growing longer.', 'The frog is laying eggs.'], 'Find the word "Meanwhile."', '<b>Meanwhile</b> (at the same time), lungs are forming so it can breathe air.'],
            ['What is a froglet?', 'a young frog that still has a stubby tail', ['a tadpole that just hatched', 'a clump of frog eggs', 'a grown-up frog that lays eggs'], 'Reread the end of paragraph 5.', 'The article says a froglet "looks like a small frog with a stubby tail" — it comes after the legs and before the tail is gone.'],
            { seq: ['A frog lays eggs in a pond.', 'Tadpoles wiggle out of the eggs.', 'Front legs pop out.', 'The tail is completely gone.'] },
            ['In paragraph 6, the word "Finally" tells the reader that —', 'this is the last stage of the change', ['this is the first stage of the change', 'two things happen at the same time', 'the author is going back to the past'], 'Is <i>finally</i> a beginning, middle, or ending word?', '<b>Finally</b> is an ending signal: the change is complete when the tail is gone.'],
            { open: 'Explain what happens to the tadpole’s tail, in order, from hatching to land.', sample: 'When it hatches, the tadpole has a long tail for swimming. After its legs grow, the tail slowly gets shorter because its body takes it in for food. Finally, the tail is gone, and the young frog climbs onto land.', check: RETELL, hint: 'Paragraphs 3, 5, and 6 tell about the tail.', sol: 'Long tail for swimming → tail shrinks (the body uses it) → stubby tail (froglet) → no tail, onto land.' },
          ] },
        { title: 'Sweet Sap: How Maple Syrup Is Made', tag: 'How-it’s-made article', paras: [
            'Pancakes taste better with maple syrup, but did you know that syrup starts out as a watery liquid inside a tree?',
            'Maple syrup is made from the sap of sugar maple trees. The sap flows at only one time of year: late winter or early spring, when the days are above freezing but the nights are still below freezing. These changing temperatures make the sap move inside the tree.',
            'First, farmers drill a small hole, about two inches deep, into the trunk of a maple tree. Next, they tap a spout into the hole. Some farmers hang a bucket from the spout. Others connect the spout to plastic tubes that carry the sap downhill to a big tank.',
            'Fresh sap looks almost like water and tastes only a little sweet, because it is mostly water. To turn it into syrup, farmers pour the sap into a wide pan called an evaporator and boil it over a hot fire. As the sap boils, the water turns into steam and floats away. The sap gets thicker, darker, and sweeter.',
            'It takes about forty gallons of sap to make just one gallon of syrup! When the syrup is thick enough, farmers strain it to remove any grit. Last, they pour it, still hot, into bottles or jugs.',
            'After the season ends, the tree heals the small hole. With good care, a healthy sugar maple can be tapped every spring for many years.'],
          qs: [
            ['When does maple sap flow?', 'in late winter or early spring', ['in the middle of summer', 'only on freezing nights', 'all year long'], 'Reread paragraph 2.', 'Sap flows in late winter or early spring, when days are above freezing and nights are below freezing.'],
            ['What do farmers do right after they drill a hole?', 'They tap a spout into the hole.', ['They boil the sap.', 'They strain the syrup.', 'They pour syrup into bottles.'], 'Find the word "Next" in paragraph 3.', '"<b>Next</b>, they tap a spout into the hole."'],
            ['Which step comes just before the syrup is bottled?', 'Farmers strain the syrup to remove grit.', ['Farmers drill a hole in the tree.', 'The tree heals the hole.', 'The sap flows into a tank.'], 'Look at paragraph 5. Which step comes before "Last"?', 'They strain it "when the syrup is thick enough," and <b>last</b> they bottle it.'],
            { seq: ['Farmers drill a hole in the tree.', 'Sap flows into a bucket or tubes.', 'The sap boils in an evaporator.', 'The hot syrup is poured into bottles.'] },
            ['What happens to the water in the sap while it boils?', 'It turns into steam and floats away.', ['It turns into sugar.', 'It soaks back into the tree.', 'It freezes overnight.'], 'Find the word "As" in paragraph 4.', '"<b>As</b> the sap boils, the water turns into steam and floats away" — so the sap gets thicker and sweeter.'],
            { open: 'Explain, in order, how sap becomes syrup after it leaves the tree. Use at least three signal words.', sample: 'First, the sap is poured into a wide pan called an evaporator. Next, it is boiled until the water turns to steam and floats away. Then the thick syrup is strained to remove grit. Last, it is poured, still hot, into bottles.', check: RETELL, hint: 'Paragraphs 4 and 5.', sol: 'Pour sap into the evaporator → boil → strain → bottle.' },
          ] },
        { title: 'Fly, Wright Brothers, Fly!', tag: 'History article', paras: [
            'Today, airplanes carry millions of people around the world. But just over a hundred years ago, no one had ever flown an airplane with an engine. Two brothers from Dayton, Ohio, changed that.',
            'Wilbur and Orville Wright had always loved building things. As boys, they played with a toy helicopter made of paper, bamboo, and a rubber band. When they grew up, they opened a shop where they built and repaired bicycles.',
            'In 1899, the brothers started studying how birds fly. They noticed that birds twist the tips of their wings to turn and balance. Next, they built a large kite to test this idea.',
            'From 1900 to 1902, they tested gliders at Kitty Hawk, North Carolina. They chose this beach because it had strong, steady winds and soft sand for landing. Between trips, they built a wind tunnel in their shop and tested about two hundred wing shapes.',
            'Then they designed propellers and, with help from their mechanic, built a light engine for a new machine, the Wright Flyer. On December 17, 1903, Orville lay on the lower wing and took off. The flight lasted only twelve seconds and went about 120 feet, but it was the first powered airplane flight in history.',
            'That same day, the brothers took turns making three more flights. The last and longest, flown by Wilbur, lasted almost a minute.'],
          qs: [
            ['Which of these happened first?', 'The brothers played with a toy helicopter.', ['They opened a bicycle shop.', 'They studied how birds fly.', 'They tested gliders at Kitty Hawk.'], 'Look for "As boys."', 'They played with the toy <b>as boys</b>, before the shop, the bird studies (1899), and the gliders (1900).'],
            ['What did the brothers do right after studying how birds fly?', 'They built a large kite to test their idea.', ['They flew the Wright Flyer.', 'They opened a bicycle shop.', 'They built an engine.'], 'Find "Next" in paragraph 3.', '"<b>Next</b>, they built a large kite to test this idea."'],
            { text: 'In what year did Orville make the first powered airplane flight?', ans: '1903', accept: ['1903'], hint: 'Look for a date in paragraph 5.', sol: 'The first powered flight was on December 17, <b>1903</b>.' },
            ['Which words show that the wind tunnel was built in the middle of the glider tests?', 'Between trips', ['In 1899', 'That same day', 'As boys'], 'Reread the end of paragraph 4.', '"<b>Between trips</b>" to Kitty Hawk, they built the wind tunnel in their shop.'],
            { seq: ['The brothers began studying birds.', 'They tested gliders at Kitty Hawk.', 'Orville made the first powered flight.', 'Wilbur flew for almost a minute.'] },
            { open: 'Make a timeline of the Wright brothers’ path to flight. Write at least three events with their dates or signal words, in order.', sample: '1899 – They studied how birds fly and built a kite. 1900–1902 – They tested gliders at Kitty Hawk and built a wind tunnel. December 17, 1903 – Orville made the first powered flight, and later that day Wilbur flew for almost a minute.', check: ['I listed at least three events.', 'My events are in time order.', 'I used dates or signal words from the article.'], lines: 4, organizer: '<table class="la-organizer"><tr><th style="width:28%">Date or signal word</th><th>Event</th></tr><tr><td></td><td></td></tr><tr><td></td><td></td></tr><tr><td></td><td></td></tr></table>', hint: 'Paragraphs 3, 4, and 5 have dates.', sol: '1899 birds and kite → 1900–1902 gliders and wind tunnel → 1903 first powered flight.' },
          ] },
        { title: 'Paper’s Second Life', tag: 'How-it’s-made article', paras: [
            'You drop a used sheet of paper into the blue recycling bin. Then what? Its journey to becoming new paper has many steps.',
            'First, a truck collects the paper and takes it to a recycling center. There, workers and machines sort it. Newspapers, cardboard, and office paper go into separate piles, and anything that is not paper, like plastic, gets pulled out.',
            'Next, the sorted paper travels to a paper mill. At the mill, it is dropped into a giant tank of water and stirred, a bit like a huge blender. The paper breaks apart into tiny fibers and turns into a wet, mushy mix called pulp.',
            'After that, the pulp is cleaned. It is pushed through screens that catch staples and bits of glue. Many mills also wash out the ink with soap, in a step called de-inking.',
            'Then the clean pulp is sprayed onto a long, moving screen. The water drains away, and the fibers begin to stick together into a thin sheet. Heavy rollers squeeze out more water, and hot rollers dry the sheet.',
            'Finally, the new paper is wound onto enormous rolls. Later, these rolls are cut and made into notebooks, cereal boxes, and newspapers, ready to be used and recycled again.'],
          qs: [
            ['What happens at the recycling center?', 'The paper is sorted.', ['The paper is turned into pulp.', 'The ink is washed out.', 'The paper is wound onto rolls.'], 'Find "recycling center" in paragraph 2.', 'At the recycling center, workers and machines <b>sort</b> the paper. The other steps happen later at the mill.'],
            ['What step comes right after the paper turns into pulp?', 'The pulp is cleaned.', ['The paper is sorted.', 'The pulp is sprayed onto a moving screen.', 'The paper is collected by a truck.'], 'Find "After that."', 'Paragraph 4: "<b>After that</b>, the pulp is cleaned."'],
            ['Which step must happen BEFORE the pulp is sprayed onto the moving screen?', 'The pulp must be cleaned.', ['The paper must be wound onto rolls.', 'The sheet must be dried by hot rollers.', 'The rolls must be cut into notebooks.'], 'Spraying is in paragraph 5. Which choice is from an earlier paragraph?', 'Cleaning (paragraph 4) comes before spraying (paragraph 5). The other choices come after.'],
            { seq: ['A truck collects the paper.', 'The paper is sorted.', 'Screens catch staples and glue.', 'Hot rollers dry the sheet.'] },
            ['Which signal word begins the last step at the mill?', 'Finally', ['Next', 'After that', 'First'], 'Look at paragraph 6.', '<b>Finally</b> begins the step when the paper is wound onto rolls.'],
            { open: 'Summarize the journey from the recycling bin to a new notebook in four steps. Use signal words.', sample: 'First, the paper is collected and sorted. Next, it is mixed with water at the mill to make pulp. Then the pulp is cleaned, spread on a screen, and dried into a sheet. Finally, the new paper is rolled up and made into things like notebooks.', check: RETELL, hint: 'Each paragraph from 2 to 6 begins with a signal word.', sol: 'Collect and sort → pulp → clean → make and dry a sheet → roll and cut.' },
          ] },
        { title: 'Around and Around: The Water Cycle', tag: 'Science article', paras: [
            'The water you drank today might once have been part of a cloud, an ocean, or even a puddle where a dinosaur stepped! That is because Earth’s water moves around and around in a never-ending path called the water cycle.',
            'The cycle has no real beginning, but let’s start at the ocean. When the sun warms the water, some of it turns into an invisible gas called water vapor. This step is called <b>evaporation</b>. The vapor rises into the air.',
            'High in the sky, the air is cold. As the water vapor cools, it changes back into tiny drops of liquid water. This is called <b>condensation</b>. Billions of these drops crowd together to make a cloud.',
            'Inside the cloud, the tiny drops bump into each other and join to make bigger, heavier drops. When the drops get too heavy to float, they fall to the ground as rain. If the air is cold enough, they fall as snow, sleet, or hail instead. Water falling from clouds is called <b>precipitation</b>.',
            'Next, the water collects. Some soaks into the ground. Some flows into streams and rivers that carry it back to the ocean. This step is called <b>collection</b>.',
            'Then the sun warms the water again, and the whole cycle repeats. It has been repeating for billions of years.'],
          qs: [
            ['What step happens right after evaporation?', 'condensation', ['precipitation', 'collection', 'the drops fall as rain'], 'Evaporation is in paragraph 2. Read the next paragraph.', 'After the vapor rises, it cools into tiny drops: <b>condensation</b> (paragraph 3).'],
            ['When do the drops fall from the cloud?', 'when they get too heavy to float', ['as soon as the cloud forms', 'when the sun warms them', 'before they join together'], 'Find the word "When" in paragraph 4.', '"<b>When</b> the drops get too heavy to float, they fall to the ground."'],
            { seq: ['Water vapor rises from the ocean.', 'Vapor cools into tiny drops.', 'Drops join to make heavier drops.', 'Rivers carry water back to the ocean.'] },
            ['The author says the cycle "has no real beginning." Why?', 'The steps repeat in a circle, so any step could come first.', ['Scientists do not know where water comes from.', 'The cycle always starts with rain.', 'The ocean was made before the clouds.'], 'Think about the shape of a cycle.', 'In a cycle the last step leads back to the first, so you can start anywhere. The author simply chose the ocean.'],
            { text: 'Write the word that names the step when water falls from clouds.', ans: 'precipitation', accept: ['precipitation'], hint: 'Look at the bold word in paragraph 4.', sol: 'Water falling from clouds is called <b>precipitation</b>.' },
            { open: 'Start with a puddle on the playground on a sunny day. Tell what could happen to its water next, in order. Use words from the article.', sample: 'First, the sun warms the puddle, and some water evaporates into water vapor. Next, the vapor rises and cools into tiny drops, which is condensation, and the drops make a cloud. Then the drops join and fall as rain, which is precipitation. Finally, the rain collects in the ground or a stream.', check: ['I started with evaporation.', 'My steps follow the cycle in order.', 'I used at least two of the bold words from the article.'], hint: 'A puddle is like a little ocean: what does the sun do to it?', sol: 'Evaporation → condensation → precipitation → collection.' },
          ] },
        { title: 'Hatching Day', tag: 'Science article', paras: [
            'A chicken egg needs about 21 days of warmth to hatch. The mother hen sits on her eggs to keep them warm, and she turns them with her beak several times a day. On farms and in classrooms, a machine called an incubator can do the same job.',
            'During the first week, the tiny chick begins to form. By the end of the second week, it has feathers, and its beak and claws are getting hard. In the third week, the chick grows until it fills almost the whole shell.',
            'On about day 20, the chick pokes its beak into the air pocket at the wide end of the egg and takes its first breath. Next, it uses a sharp bump on the tip of its beak, called an egg tooth, to crack a small hole in the shell. This is called <b>pipping</b>.',
            'After pipping, the chick rests for several hours. It needs the energy! Then it turns slowly inside the egg, chipping a line around the shell like someone opening a can. This part is called <b>zipping</b>.',
            'Finally, the chick pushes with its legs, and the top of the shell pops off. The new chick tumbles out, wet and wobbly. Within a few hours, its feathers dry and become soft and fluffy. The egg tooth falls off a few days later, because the chick does not need it anymore.'],
          qs: [
            ['When the chick is ready to hatch, what does it do first?', 'It pokes into the air pocket and takes a breath.', ['It cracks a hole with its egg tooth.', 'It chips a line around the shell.', 'It pushes the top of the shell off.'], 'Reread the beginning of paragraph 3.', 'On about day 20 it pokes into the air pocket and breathes. <b>Next</b> it cracks a hole.'],
            ['What happens right after pipping?', 'The chick rests for several hours.', ['The chick takes its first breath.', 'The egg tooth falls off.', 'The chick’s feathers dry.'], 'Find "After pipping."', '"<b>After pipping</b>, the chick rests for several hours."'],
            { text: 'About how many days does it take a chicken egg to hatch? Write the number.', ans: '21', accept: ['21', 'twenty-one', 'twenty one', 'about 21', '21 days'], hint: 'Look at the first sentence.', sol: 'A chicken egg needs about <b>21</b> days of warmth.' },
            { seq: ['The chick grows feathers.', 'The chick takes its first breath.', 'The chick cracks a small hole in the shell.', 'The chick’s feathers dry and turn fluffy.'] },
            ['Which words from paragraph 5 tell WHEN the egg tooth falls off?', 'a few days later', ['within a few hours', 'on about day 20', 'during the first week'], 'Find "egg tooth" in paragraph 5.', 'It "falls off <b>a few days later</b>."'],
            { open: 'Explain the difference between pipping and zipping, and tell which comes first.', sample: 'Pipping comes first: the chick uses its egg tooth to crack one small hole in the shell. After resting, it does zipping: it turns inside the egg and chips a line all the way around the shell.', check: ['I said that pipping comes first.', 'I explained what happens in pipping and in zipping.', 'I used details from paragraphs 3 and 4.'], hint: 'Paragraphs 3 and 4 each end with one of these words.', sol: 'Pipping (one small hole) → rest → zipping (a line around the shell).' },
          ] },
        { title: 'From Bean to Bar', tag: 'How-it’s-made article', paras: [
            'That chocolate bar in your lunchbox began as seeds inside a fruit growing on a tree in a hot, rainy country near the equator.',
            'Chocolate comes from the cacao (kuh-KOW) tree. Its football-shaped pods grow right on the trunk and the thick branches. When the pods turn yellow or orange, farmers cut them down with long knives.',
            'First, the farmers split open each pod. Inside are about 30 to 50 seeds, called cacao beans, covered in sweet white pulp. Next, the beans and pulp are piled into boxes or covered with banana leaves for about a week. During this time, the beans ferment, which helps the chocolate flavor develop.',
            'After that, the beans are spread out in the sun to dry. Then they are packed into sacks and shipped to chocolate factories around the world.',
            'At the factory, the beans are roasted, which gives them their rich chocolate smell. Machines crack off the thin shells, leaving small pieces called nibs. The nibs are ground into a thick, dark paste.',
            'Finally, the paste is mixed with sugar (and milk, for milk chocolate), stirred for hours until it is smooth, and poured into molds. Once the chocolate cools and hardens, the bars are wrapped and sent to stores.'],
          qs: [
            ['What happens right after the farmers split open the pods?', 'The beans and pulp are piled up to ferment.', ['The beans are dried in the sun.', 'The beans are roasted.', 'The pods are cut from the tree.'], 'Find "Next" in paragraph 3.', '"<b>Next</b>, the beans and pulp are piled into boxes or covered with banana leaves" to ferment.'],
            ['Which step happens at the factory?', 'roasting the beans', ['fermenting the beans', 'drying the beans in the sun', 'cutting down the pods'], 'Find "At the factory."', 'Roasting is in paragraph 5, "<b>At the factory</b>." The other steps happen on the farm.'],
            ['About how long do the beans ferment?', 'about a week', ['a few hours', 'about a month', 'a whole year'], 'Reread paragraph 3.', 'The beans are covered "for <b>about a week</b>."'],
            { seq: ['Farmers cut the pods from the tree.', 'The beans ferment.', 'The beans are shipped to a factory.', 'The nibs are ground into paste.'] },
            ['Which step must happen BEFORE the nibs can be made?', 'The shells must be cracked off the roasted beans.', ['The paste must be mixed with sugar.', 'The chocolate must be poured into molds.', 'The bars must be wrapped.'], 'What is left after the shells come off?', 'Cracking off the shells leaves the nibs, so it must come first. The other steps come after the nibs.'],
            { open: 'Tell what happens to cacao beans on the farm, in order, before they are shipped. Use signal words.', sample: 'First, farmers cut down the ripe pods and split them open. Next, they pile up the beans and pulp, or cover them with banana leaves, so they ferment for about a week. Then they dry the beans in the sun. Finally, they pack the beans into sacks to ship.', check: RETELL, hint: 'Paragraphs 2, 3, and 4 happen on the farm.', sol: 'Cut pods → split open → ferment → dry → pack and ship.' },
          ] },
        { title: 'The Statue of Liberty’s Long Trip', tag: 'History article', paras: [
            'The Statue of Liberty stands on an island in New York Harbor, holding her torch high. But she was not built in America. Her story crosses an ocean.',
            'In 1865, a French professor named Édouard de Laboulaye suggested that France give the United States a gift to celebrate freedom and friendship. A few years later, a young sculptor named Frédéric-Auguste Bartholdi began designing it.',
            'Work on the statue began in France in 1875. Workers hammered thin sheets of copper against wooden molds to shape her robe, face, and arms. Gustave Eiffel, the engineer who later built the Eiffel Tower, designed a strong iron skeleton to hold her up from the inside.',
            'Meanwhile, Americans had to build a pedestal, the tall base she would stand on. Money ran short, so a newspaper owner named Joseph Pulitzer asked readers to donate. Thousands of people, including children, sent in coins.',
            'In 1884, the statue was finished in Paris. Then workers took it apart into 350 pieces, packed them into 214 crates, and loaded them onto a ship. The crates arrived in New York in June 1885.',
            'Finally, the pedestal was finished in 1886, and the statue was put back together on top of it like a giant puzzle. On October 28, 1886, crowds cheered as she was dedicated.'],
          qs: [
            ['Which of these happened first?', 'A professor suggested the gift.', ['Work on the statue began in France.', 'Joseph Pulitzer asked readers for money.', 'The crates arrived in New York.'], 'Find the earliest year.', 'The idea came in <b>1865</b>, ten years before work began in 1875.'],
            ['The word "Meanwhile" in paragraph 4 tells you that —', 'Americans worked on the pedestal while the statue was being built in France', ['the pedestal was built after the statue was dedicated', 'the pedestal was built before anyone thought of the gift', 'Americans helped hammer the copper in France'], '<i>Meanwhile</i> means "during the same time."', 'While French workers built the statue, Americans were raising money for and building the pedestal.'],
            ['What happened right after the statue was finished in Paris?', 'It was taken apart into 350 pieces.', ['It was dedicated in New York.', 'Eiffel designed its iron skeleton.', 'The crates arrived in New York.'], 'Find "Then" in paragraph 5.', '"<b>Then</b> workers took it apart into 350 pieces."'],
            { text: 'In what year was the statue dedicated?', ans: '1886', accept: ['1886', 'october 28 1886'], hint: 'Look in the last paragraph.', sol: 'It was dedicated on October 28, <b>1886</b>.' },
            { seq: ['Work on the statue began in France.', 'The statue was finished in Paris.', 'The crates arrived in New York.', 'The statue was dedicated.'] },
            { open: 'Why couldn’t the statue be put together as soon as it arrived in New York? Use dates from the article.', sample: 'The crates arrived in June 1885, but the pedestal was not finished until 1886. The statue had to wait for its base, so it was put together after that and dedicated on October 28, 1886.', check: ['I explained that the pedestal was not ready.', 'I used at least two dates from the article.', 'My events are in the right order.'], hint: 'Compare the dates in paragraphs 5 and 6.', sol: 'Arrived June 1885 → pedestal finished 1886 → statue assembled → dedicated October 1886.' },
          ] },
        { title: 'Grow a Bean in a Bag', tag: 'How-to directions', paras: [
            'Want to watch a seed wake up? With a plastic bag and a few beans, you can see roots and a stem grow right before your eyes.',
            'You will need: a zip-top plastic bag, a paper towel, three dry beans (lima beans work well), water, and tape.',
            'First, fold the paper towel so it fits flat inside the bag. Next, sprinkle water on the towel until it is damp but not dripping. Then lay the beans on the towel, spaced apart, and zip the bag almost closed so a little air can get in. After that, tape the bag to a sunny window with the beans facing you.',
            'Now be patient. In two or three days, the bean’s skin will wrinkle and split. A tiny root will poke out first and grow downward. A few days later, a stem will push upward and two leaves will unfold. Check the towel every day, and add a little water if it starts to dry out.',
            'After about two weeks, your bean plant will be too big for the bag. When that happens, plant it in a pot of soil so it can keep growing.'],
          qs: [
            ['What should you do right after folding the paper towel?', 'Sprinkle water on it until it is damp.', ['Lay the beans on the towel.', 'Tape the bag to a window.', 'Plant the bean in soil.'], 'Find "Next" in paragraph 3.', '"<b>Next</b>, sprinkle water on the towel until it is damp but not dripping."'],
            ['Which part grows out of the bean first?', 'a tiny root', ['a stem', 'two leaves', 'a flower'], 'Reread paragraph 4.', '"A tiny root will poke out <b>first</b>." The stem comes "a few days later."'],
            ['Why does the article list the materials before the steps?', 'so you can gather everything before you start', ['because the materials are the last step', 'to tell what the bean eats', 'so you know when to plant the bean in soil'], 'Think about what a reader does before following directions.', 'Directions list materials first so you have everything ready before Step 1.'],
            { seq: ['Fold the paper towel.', 'Lay the beans on the damp towel.', 'Tape the bag to a sunny window.', 'Plant the bean in a pot of soil.'] },
            ['When should you move the bean into a pot of soil?', 'after about two weeks, when it is too big for the bag', ['in two or three days', 'as soon as the root appears', 'before you add water'], 'Read the last paragraph.', '"<b>After about two weeks</b>, your bean plant will be too big for the bag. When that happens, plant it."'],
            { open: 'What might happen if you skipped the step of wetting the paper towel? Explain why the order of steps matters.', sample: 'The beans would stay dry, so they would not wake up and no root would grow. Each step gets the bean ready for the next one, so if you skip a step, the steps after it will not work.', check: ['I said what would happen to the beans.', 'I explained why one step needs the step before it.', 'I used a detail from the directions.'], hint: 'What does a seed need to start growing?', sol: 'Without water the bean cannot sprout. Steps depend on the steps before them.' },
          ] },
        { title: 'How a Pencil Is Made', tag: 'How-it’s-made article', paras: [
            'Pencils are everywhere — in backpacks, on desks, even tucked behind ears. But how does the gray writing part get inside a stick of wood? It takes many careful steps.',
            'First, the pencil’s core is made. The “lead” in a pencil is not really lead at all. It is a soft, gray mineral called <b>graphite</b>, mixed with clay and water. The mix is pressed into thin rods, cut to length, and baked in a very hot oven called a kiln. The more clay in the mix, the harder the pencil will be and the lighter it will write.',
            'Next, the wood is prepared. Cedar logs are sawed into thin, flat boards called <b>slats</b>. Each slat is about as long as a pencil and as wide as several pencils side by side. A machine cuts long grooves into each slat.',
            'Then the leads are laid into the grooves of one slat. Glue is spread on top, and a second grooved slat is pressed down over it, like the top piece of bread on a sandwich. The slats are clamped together until the glue dries.',
            'After that, a machine cuts the sandwich into separate pencils and shapes each one so it has six sides or is round. The pencils are sanded smooth and painted with several coats of paint, often bright yellow.',
            'Finally, a metal band is squeezed around one end, and a pink eraser is pressed into it. The pencils are sharpened or left plain, packed into boxes, and shipped to stores, ready for your next spelling test.'],
          qs: [
            ['What is the first big step in making a pencil?', 'making the graphite core', ['cutting grooves in the slats', 'painting the pencils', 'adding the eraser'], 'Find “First” in paragraph 2.', '“<b>First</b>, the pencil’s core is made.” The wood is prepared <b>next</b>.'],
            ['What happens right after the leads are laid in the grooves?', 'Glue is spread on top.', ['A second slat is pressed down.', 'The slats are cut into separate pencils.', 'The graphite rods are baked.'], 'Reread paragraph 4 one sentence at a time.', 'The leads go in, <b>then</b> glue is spread on top, and <b>then</b> the second slat is pressed down.'],
            ['Why must the glue dry before the pencils are cut apart?', 'so the two slats hold together around the leads', ['so the paint will turn yellow', 'so the graphite will get softer', 'so the eraser will fit'], 'What is the glue holding together?', 'The glue holds the two slats tightly around the leads. If the sandwich were cut before the glue dried, the pencils would fall apart. Each step makes the next one possible.'],
            { seq: ['Graphite and clay are baked in a kiln.', 'Grooves are cut into the slats.', 'The sandwich of slats is cut into pencils.', 'An eraser is pressed into a metal band.'] },
            { text: 'What is the real name of the gray material inside a pencil? Write one word.', ans: 'graphite', accept: ['graphite'], hint: 'Look for the bold word in paragraph 2.', sol: 'The “lead” is really <b>graphite</b> mixed with clay.' },
            { open: 'Explain how the wooden part of a pencil is made, in order. Use at least three signal words.', sample: 'First, cedar is cut into thin slats. Next, a machine cuts grooves into each slat. Then the leads are laid in the grooves, and a second slat is glued on top like a sandwich. After that, the sandwich is cut into separate pencils, which are sanded and painted.', check: RETELL, hint: 'Paragraphs 3, 4, and 5.', sol: 'Slats → grooves → leads and glue → second slat on top → cut apart → sand and paint.' },
          ] },
        { title: 'Linking the Nation: The Transcontinental Railroad', tag: 'History article', paras: [
            'In the 1850s, traveling across the United States was slow and dangerous. A family going from Missouri to California by covered wagon could spend five or six months on the trail. Many people dreamed of a railroad that would cross the whole country.',
            'In 1862, President Abraham Lincoln signed a law to build that railroad. Two companies would do the job. The Central Pacific would start in Sacramento, California, and build east. The Union Pacific would start in Omaha, Nebraska, and build west. Someday, the two tracks would meet in the middle.',
            'The Central Pacific began laying track in 1863. Its workers, many of them immigrants from China, faced the hardest part first: the tall, rocky Sierra Nevada mountains. They blasted tunnels through solid granite, sometimes moving forward only a few inches a day. Meanwhile, the Union Pacific crews, including many Irish immigrants and former soldiers, laid track across the flat Great Plains.',
            'As the two lines got closer, the companies raced to see which crew could lay track faster. On one famous day in 1869, Central Pacific workers laid ten miles of track — a record that has never been broken.',
            'Finally, on May 10, 1869, the two tracks met at Promontory Summit in Utah. Leaders tapped a special golden spike into the last wooden tie. Then a telegraph message flashed one word across the country: “DONE.”',
            'After that, a trip from coast to coast took about a week instead of months. Mail, goods, and people moved faster than ever before, and new towns grew up along the tracks.'],
          qs: [
            ['Which of these happened first?', 'President Lincoln signed a law to build the railroad.', ['The Central Pacific began laying track.', 'A crew laid ten miles of track in one day.', 'The two tracks met in Utah.'], 'Compare the years in paragraphs 2 through 5.', 'Lincoln signed the law in <b>1862</b>. Track-laying began in 1863, and the record day and the meeting of the tracks came in 1869.'],
            ['The word “Meanwhile” in paragraph 3 tells you that —', 'the Union Pacific crews worked on the plains during the same time the Central Pacific crews worked in the mountains', ['the Union Pacific started after the tracks met', 'the Central Pacific finished the mountains before the Union Pacific began', 'the two crews worked side by side in the same place'], '<i>Meanwhile</i> means “during the same time.”', 'While one crew blasted tunnels in the mountains, the other crew was laying track across the plains.'],
            { text: 'In what year did the two tracks meet? Write the year.', ans: '1869', accept: ['1869'], hint: 'Look at paragraph 5.', sol: 'The tracks met on May 10, <b>1869</b>.' },
            { seq: ['Families crossed the country by covered wagon.', 'The Central Pacific began laying track.', 'A crew laid ten miles of track in one day.', 'A telegraph sent the message “DONE.”'] },
            ['What happened right after the golden spike was tapped into the last tie?', 'A telegraph message flashed “DONE” across the country.', ['The Central Pacific began building east.', 'Lincoln signed the law.', 'The crews raced to lay track faster.'], 'Find “Then” in paragraph 5.', '“<b>Then</b> a telegraph message flashed one word across the country: ‘DONE.’”'],
            { open: 'How did travel across the country change after 1869? Compare before and after, using details from paragraphs 1 and 6.', sample: 'Before the railroad, a family going west by covered wagon could spend five or six months on the trail. After the tracks met in 1869, a trip from coast to coast took about a week, and mail and goods moved faster too.', check: ['I told what travel was like before the railroad.', 'I told what it was like after 1869.', 'I used details from paragraphs 1 and 6.'], hint: 'Paragraph 1 tells “before.” Paragraph 6 tells “after.”', sol: 'Before: five or six months by wagon. After: about a week by train.' },
          ] },
    ];

    const FIND_HINT = 'Look for a word or phrase that tells WHEN: first, next, then, after, before, finally, a time, or a date.';

    LA.register({
        course: 'reading',
        id: 4,
        goals: [
            'Explain what <b>sequence</b> means and why order matters in stories, directions, and science.',
            'Find <b>time-order signal words</b> and tell whether they point to the beginning, middle, end, or the same time.',
            'Read <b>before</b>, <b>after</b>, and <b>while</b> sentences correctly — even when the second event is told first.',
            'Spot a <b>flashback</b> and put events in the order they really happened, not the order they are told.',
            'Use dates and times to build a <b>timeline</b>, and write your own steps with signal words.',
        ],
        reminder: 'Signal words show order: first, next, then, after that, finally. Before X, Y → Y happened first. After X, Y → X happened first. "Had" + verb and "earlier" point back in time.',
        tutorial: [
            {
                h: 'What is sequence?',
                html: `<p><b>Sequence</b> means the <b>order</b> in which things happen. Stories have a sequence of events. Directions
                    have a sequence of steps. Science has sequences too — a seed sprouts <i>before</i> it grows leaves.</p>
                    <div class="la-key">When you read for sequence, ask: <b>What happened first? What happened next? What happened last?</b></div>
                    <p>Order matters. If you put on your shoes <i>before</i> your socks, something goes wrong! If a recipe says
                    "bake" before "mix," you would get a very strange cake.</p>
                    <table><tr><th>Kind of text</th><th>What is in order</th><th>Example</th></tr>
                    <tr><td>Story</td><td>events</td><td>Kai signed up for lessons, practiced, then dove.</td></tr>
                    <tr><td>Directions / recipe</td><td>steps</td><td>Fold the towel, wet it, add the beans.</td></tr>
                    <tr><td>Science</td><td>stages</td><td>egg → caterpillar → chrysalis → butterfly</td></tr>
                    <tr><td>History</td><td>dates</td><td>1899 birds → 1903 first flight</td></tr></table>`,
            },
            {
                h: 'Signal words: the road signs of reading',
                html: `<p>Writers use <b>signal words</b> (also called time-order words or transition words) to show the order.
                    They are like road signs that tell you where you are in the sequence.</p>
                    <table><tr><th>Beginning</th><th>Middle</th><th>End</th><th>Same time</th></tr>
                    <tr><td>first<br>to begin<br>at first<br>in the beginning<br>once upon a time<br>one morning</td>
                    <td>next<br>then<br>after that<br>second, third<br>later<br>soon<br>afterward<br>the next day</td>
                    <td>finally<br>at last<br>last of all<br>lastly<br>in the end<br>to finish</td>
                    <td>meanwhile<br>while<br>during<br>at the same time<br>as<br>just as</td></tr></table>
                    <p><b>Times and dates are signals too:</b></p>
                    <div class="la-chips"><span>at 7:00</span><span>on Monday</span><span>in June</span><span>in 1903</span><span>by noon</span><span>two days later</span><span>the night before</span></div>
                    <div class="la-tip"><b>Detective trick:</b> before you answer a sequence question, run your finger along the text and
                    circle every signal word. They are your clues.</div>`,
            },
            {
                h: 'Before, after, and while: the tricky ones',
                html: `<p>These three little words can fool you, because the event you read <i>first</i> is not always the one that
                    <i>happened</i> first.</p>
                    <div class="la-rule">The event right after the word <b>after</b> happened FIRST. The event right after the word <b>before</b> happened SECOND.</div>
                    <ul><li><b>Before</b> <span class="hl2">Mia ate breakfast</span>, <span class="hl1">she fed the cat</span>.
                    → <span class="hl1">fed the cat</span> happened first.</li>
                    <li><span class="hl2">Mia ate breakfast</span> <b>after</b> <span class="hl1">she fed the cat</span>.
                    → still <span class="hl1">fed the cat</span> first!</li>
                    <li><b>After</b> <span class="hl1">Mia fed the cat</span>, <span class="hl2">she ate breakfast</span>.
                    → same order again.</li>
                    <li><b>While</b> <span class="hl3">Dad cooked dinner</span>, <span class="hl3">Ana set the table</span>.
                    → both at the <b>same time</b>.</li></ul>
                    <div class="la-warn"><b>Common mistake:</b> picking the event you read first. In "Mia ate breakfast after she fed
                    the cat," you read about breakfast first, but the cat was fed first. Always look at the signal word, not just the order of the words.</div>
                    <div class="la-tip"><b>Make a picture:</b> act it out in your head like a movie. Which scene would the camera show first?</div>`,
            },
            {
                h: 'Told order vs. happened order: flashbacks',
                html: `<p>Sometimes a writer jumps back in time to tell something that happened earlier. This is called a
                    <b>flashback</b>. The events are <i>told</i> in one order but <i>happened</i> in another.</p>
                    <div class="la-model">Leo grinned as he crossed the finish line. He <b>had trained</b> all summer for this race.</div>
                    <p>You read about the finish line first, but the training happened first — all summer long!</p>
                    <div class="la-key">Clues that point <b>back</b> in time: <b>had</b> + a verb (<i>had trained, had eaten</i>),
                    <i>earlier, before that, the day before, last week, long ago, years ago, when I was young, thought back, remembered</i>.</div>
                    <table><tr><th>Told first</th><th>Told second</th><th>Happened first</th></tr>
                    <tr><td>The cake was cooling.</td><td>Earlier, Nora <b>had mixed</b> the batter.</td><td>mixing the batter</td></tr>
                    <tr><td>Grandpa showed us a photo.</td><td><b>Long ago</b>, he <b>had lived</b> in that house.</td><td>living in the house</td></tr></table>
                    <div class="la-warn"><b>Watch out:</b> a story can start in the middle! In a mystery, a character may think back to
                    find a lost thing. Put the memories where they belong in time.</div>`,
            },
            {
                h: 'Steps in directions, science, and how things are made',
                html: `<p>In directions, recipes, and science, <b>each step makes the next step possible</b>. That is why you
                    cannot skip one or mix them up.</p>
                    <ol><li>Read <b>all</b> the steps before you start.</li>
                    <li>Gather the materials (they are usually listed first).</li>
                    <li>Follow the steps in order, one at a time.</li></ol>
                    <div class="la-tip"><b>The "has to happen first" test:</b> if the order is not clear, ask yourself what must happen
                    before something else can happen. You must dig a hole before you plant a tree. A caterpillar must hatch before it can form a chrysalis.</div>
                    <div class="la-warn"><b>Common mistake:</b> skipping a step. If you forget to drain the vegetables, you get a soggy
                    casserole! In a test question, "Which step comes <i>right after</i>…?" means the very next one, not any later one.</div>
                    <p>Science articles often show stages in a <b>cycle</b>, which repeats: egg → caterpillar → chrysalis → butterfly → egg …</p>`,
            },
            {
                h: 'Dates, times, and timelines',
                html: `<p>Nonfiction often gives <b>dates</b> and <b>times</b> instead of signal words. A writer may even tell them out of order.
                    Put them on a <b>timeline</b>, smallest (earliest) to largest (latest).</p>
                    <table class="la-organizer"><tr><th>1899</th><th>1900–1902</th><th>Dec. 17, 1903</th></tr>
                    <tr><td>Wright brothers study how birds fly</td><td>Glider tests at Kitty Hawk</td><td>First powered flight</td></tr></table>
                    <ul><li><b>Years:</b> smaller number = earlier (1876 comes before 1903).</li>
                    <li><b>Clock times:</b> 6:45 comes before 8:15, and morning comes before afternoon.</li>
                    <li><b>Months:</b> remember the school year starts in August or September and ends in May or June.</li>
                    <li><b>Do the math:</b> "Ten years after the railroad came (1872)" means 1882.</li></ul>
                    <div class="la-tip">When dates are mixed up, write each event on its own line with its date, then number them.</div>`,
            },
            {
                h: 'Putting it together: the sequence strategy',
                html: `<ol><li><b>Circle</b> the signal words, times, and dates.</li>
                    <li><b>Check</b> for <i>before / after / while</i> and for flashback clues (<i>had, earlier, long ago</i>).</li>
                    <li><b>List</b> the events in the order they <i>happened</i>. Number them 1, 2, 3, 4.</li>
                    <li><b>Test</b> your list: does each event make sense after the one before it?</li>
                    <li><b>Look back</b> in the text to prove your answer.</li></ol>
                    <div class="la-model">First, Eli folded the paper in half. Next, he folded the corners to the middle. Then he folded the
                    plane in half and made the wings. Finally, he tossed it, and it glided across the yard.</div>
                    <p>When <i>you</i> write steps, use signal words too, so your reader never gets lost.</p>`,
            },
        ],
        summary: [
            { topic: 'Sequence', points: ['The order things happen', 'Ask: first? next? last?', 'Each step makes the next one possible'] },
            { topic: 'Signal words', points: ['Beginning: first, to begin, at first', 'Middle: next, then, after that, later', 'End: finally, at last, in the end', 'Same time: while, meanwhile, during'] },
            { topic: 'Tricky words', points: ['Before X, Y → Y happened first', 'After X, Y → X happened first', 'had + verb, earlier, long ago = flashback'] },
            { topic: 'Dates & times', points: ['Smaller year = earlier', 'Make a timeline when dates are mixed up', 'Do the math for "ten years after…"'] },
        ],
        examples: [
            { title: 'Find the signal words', q: 'Circle the signal words: "<i>At first</i> the puppy hid. <i>After a while</i>, she sniffed my hand. <i>Then</i> she licked it. <i>Finally</i>, she fell asleep in my lap."',
                steps: ['Look for words that tell WHEN.', '"At first" opens the sequence (beginning).', '"After a while" and "Then" move it along (middle).', '"Finally" shows the last event (end).'], answer: '<b>At first, After a while, Then, Finally</b>' },
            { title: 'Before: the trap', q: '"Before Kenji gave his speech to the class, he practiced his speech." Which happened first?',
                steps: ['You read "gave his speech" first — but don’t trust that!', 'The event right after <b>Before</b> happened second.', 'So the other event, practicing, happened first.'], answer: '<b>Kenji practiced his speech.</b>' },
            { title: 'Number the events', q: 'Put these in order: A. The tadpoles grew legs. B. The frog laid eggs in the pond. C. The young frogs hopped onto land. D. Tadpoles hatched from the eggs.',
                steps: ['Ask: what has to happen before anything else? The eggs must be laid (B).', 'Eggs hatch into tadpoles (D).', 'Tadpoles grow legs (A).', 'Then they can hop onto land (C).'], answer: '<b>B, D, A, C</b>' },
            { title: 'Flashback', q: '"Ty stared at the empty cookie jar. His brother had eaten the last cookie after lunch." Which happened first?',
                steps: ['The first sentence tells about Ty staring at the jar.', 'The second sentence uses <b>had eaten</b>, a clue that points back in time.', 'So the brother ate the cookie before Ty looked in the jar.'], answer: '<b>Ty’s brother ate the last cookie.</b>' },
            { title: 'Choose the signal word', q: 'Fill the blank: "First, fill a pot with water. Next, heat the water until it boils. Then add the pasta. ____, drain the pasta in a strainer." (First / Meanwhile / Finally)',
                steps: ['The blank is on the last step.', '"First" is already used, and the pasta is not draining at the same time as something else, so not "Meanwhile."', 'An ending word fits the last step.'], answer: '<b>Finally</b>' },
            { title: 'Dates out of order', q: '"The splash pad opened in 2019. The park first opened in 1924. In 1999, a flood damaged the bandstand. A playground had been added in 1961." Order the events.',
                steps: ['Write each event with its year: splash pad 2019, park 1924, flood 1999, playground 1961.', 'Order the years from smallest to largest: 1924, 1961, 1999, 2019.', 'Read off the events in that order.'], answer: '<b>park opens → playground → flood → splash pad</b>' },
            { title: 'A sequence question about a passage', q: 'What was Ana doing while Marcus painted the sign?',
                passage: '<p>The bake sale opened at noon, so the team got to the gym early. First, Marcus painted a big sign that said "Cookies $1." Meanwhile, Ana stacked the brownies on paper plates. When the paint was dry, they taped the sign to the front of the table.</p>',
                steps: ['The question says "while," so we need something happening at the same time.', 'Find the same-time signal word: <b>Meanwhile</b>.', 'Read the sentence that starts with it.'], answer: '<b>She was stacking the brownies on paper plates.</b>' },
        ],
        practice: [
            {
                id: 'find-signal', name: 'Find the signal word', level: 1,
                directions: 'Write the time-order signal word or phrase in each sentence.',
                gen(rng) {
                    const [s, display, accept] = rng.pick(FIND);
                    return { q: `Write the signal word or phrase: <i>${s}</i>`, ans: LA.text(display, accept || [display]), hint: FIND_HINT, sol: `<b>${display}</b> is the signal: it tells the reader <i>when</i> this happens compared with other events.` };
                },
            },
            {
                id: 'signal-when', name: 'Beginning, middle, end, or same time?', level: 1,
                directions: 'Does the bold signal word point to the beginning, the middle, the end, or the same time as something else? Circle the letter.',
                gen(rng) {
                    const [s, k] = rng.pick(WHEN_ITEMS);
                    return {
                        q: `${s}<br>The bold words point to —`, ans: LA.mc(null, k, WHEN_CHOICES, { keepOrder: true }),
                        hint: 'Would this word open a set of steps, move to the next step, close the steps, or show two things at once?',
                        sol: WHEN_WHY[k],
                    };
                },
            },
            {
                id: 'number-events', name: 'Put the events in order', level: 1,
                directions: 'The events are mixed up. Write the letters in the order the events happen, first to last.',
                gen(rng) {
                    const [title, steps] = rng.pick(CHAINS);
                    const s = seqItem(rng, steps.map(sentence), `<b>${title}:</b> write the letters in order, first to last.`);
                    return { q: s.q, ans: s.ans, hint: 'Which step has to happen before any of the others can happen? Start there.', sol: `Order: <b>${s.answerText}</b> — ${steps.map(sentence).join(' → ')}`, topic: chainTopic(title) };
                },
            },
            {
                id: 'before-after', name: 'Before, after, or while?', level: 2,
                directions: 'Read each sentence. Circle the event that happened first (or second, if the question asks).',
                gen(rng) {
                    const SAME_CHOICE = 'They happened at the same time.';
                    if (rng.bool(0.2)) {
                        const [c1, c2, s] = rng.pick(SAME);
                        return {
                            q: `<i>${s}</i><br>Which happened first?`, ans: LA.mc(rng, SAME_CHOICE, [sentence(c1), sentence(c2)]),
                            hint: 'Look for a same-time word: while, as, meanwhile, during, at the same time.',
                            sol: 'The signal word shows that both things were going on together, so neither happened first.',
                            topic: 'same-' + c1,
                        };
                    }
                    const [n, p, a, b] = rng.pick(PAIRS);
                    const t = rng.int(0, 3);
                    const s = [
                        `Before ${n} ${b}, ${p} ${a}.`, `${cap(n)} ${b} after ${p} ${a}.`,
                        `After ${n} ${a}, ${p} ${b}.`, `${cap(n)} ${a} before ${p} ${b}.`,
                    ][t];
                    const askFirst = rng.bool();
                    const first = `${cap(n)} ${a}.`, second = `${cap(n)} ${b}.`;
                    const right = askFirst ? first : second;
                    return {
                        q: `<i>${s}</i><br>Which happened <b>${askFirst ? 'first' : 'second'}</b>?`,
                        ans: LA.mc(rng, right, [askFirst ? second : first, SAME_CHOICE]),
                        hint: t < 2 ? 'The event right after the word <b>before</b> happened second. The event right after <b>after</b> happened first.' : 'Find the signal word <b>before</b> or <b>after</b>. Which event does it point to?',
                        topic: 'pair-' + n + a,
                        sol: `${cap(n)} ${a} first, then ${b}. ${t === 0 ? '"Before" comes in front of the <i>second</i> event, even though you read it first.' : t === 1 ? 'The event after "after" happened first, even though it is told second.' : t === 2 ? '"After" comes in front of the event that happened first.' : '"Before" comes in front of the event that happened second.'}`,
                    };
                },
            },
            {
                id: 'next-step', name: 'Which step comes next?', level: 2,
                directions: 'Read the step. Circle the step that comes right before or right after it.',
                gen(rng) {
                    const [title, steps] = rng.pick(CHAINS);
                    const after = rng.bool();
                    const k = after ? rng.int(0, 2) : rng.int(1, 3);
                    const right = steps[after ? k + 1 : k - 1];
                    const wrong = steps.filter((_, i) => i !== k && steps[i] !== right);
                    return {
                        q: `<b>${title}.</b> Which step comes <b>right ${after ? 'after' : 'before'}</b> this one?<br>“${sentence(steps[k])}”`,
                        ans: LA.mc(rng, sentence(right), wrong.map(sentence)),
                        hint: after ? 'What has to happen next for the job to keep going? "Right after" means the very next step.' : 'What has to be done already so this step can happen? "Right before" means the step just ahead of it.',
                        sol: `The order is: ${steps.map(sentence).join(' → ')}`,
                        topic: chainTopic(title),
                    };
                },
            },
            {
                id: 'fill-signal', name: 'Choose the signal word', level: 2,
                directions: 'Choose the signal word that fits the blank.',
                gen(rng) {
                    const [title, steps] = rng.pick(CHAINS);
                    // How-to steps start with a verb ("fill a pot…"); story events start with "the", "a" or a name.
                    const story = /^(the |a |[A-Z])/.test(steps[0]);
                    const SETS = story ? [['First', 'Next', 'Then', 'Finally'], ['First', 'After that', 'Then', 'In the end']]
                        : [['First', 'Next', 'Then', 'Finally'], ['To begin', 'After that', 'Then', 'Last'], ['First', 'Second', 'Third', 'Finally']];
                    const set = rng.pick(SETS);
                    const k = rng.int(0, 3);
                    const right = set[k];
                    const wrong = k === 0 ? ['Finally', 'After that'].filter(w => w !== right) : k === 3 ? ['First', 'To begin'] : ['First', 'Finally'];
                    const text = steps.map((st, i) => (i === k ? `${LA.blank}, ${st}.` : `${set[i]}${set[i] === 'Then' ? '' : ','} ${st}.`)).join(' ');
                    return {
                        q: `<b>${title}:</b> ${text}`,
                        ans: LA.mc(rng, right, wrong.filter(w => w !== right), { inline: true }),
                        hint: k === 0 ? 'The blank is on the very first step.' : k === 3 ? 'The blank is on the very last step.' : 'The blank is in the middle: something has already happened, and something still comes after.',
                        sol: `<b>${right}</b> fits because this is ${k === 0 ? 'the first step' : k === 3 ? 'the last step' : 'a middle step'}. ${k === 0 ? 'An ending word cannot start the steps.' : k === 3 ? 'A beginning word cannot come at the end.' : '"First" is already used up, and "Finally" would mean no more steps follow.'}`,
                        topic: chainTopic(title),
                    };
                },
            },
            {
                id: 'short', name: 'Short paragraph: sequence questions', level: 2, passage: true,
                directions: 'Read the paragraph. Then answer the questions.',
                gen: passageGen(SHORT),
            },
            {
                id: 'story', name: 'Story: what happened when?', level: 2, passage: true,
                directions: 'Read the story. Then answer the questions.',
                gen: passageGen(STORIES),
            },
            {
                id: 'flashback', name: 'Told order or happened order?', level: 3,
                directions: 'Read each pair of sentences. Watch for flashback clues like "had," "earlier," and "long ago." Circle the answer.',
                gen(rng) {
                    const [t, a, b, clue] = rng.pick(FLASH);
                    const askFirst = rng.bool(0.7);
                    const right = askFirst ? a : b;
                    const reversed = !FLASH.slice(-6).some(x => x[0] === t);
                    return {
                        q: `<i>${t}</i><br>Which happened <b>${askFirst ? 'first' : 'second'}</b>?`,
                        ans: LA.mc(rng, right, [askFirst ? b : a, 'They happened at the same time.']),
                        hint: 'Look for clue words such as had, earlier, before, ago, later, then, or a day or time.',
                        sol: `The clue <b>${clue}</b> shows the order. First: <i>${a}</i> Then: <i>${b}</i> ${reversed ? 'It was told second but happened first — a flashback.' : 'Here the events are told in the same order they happened.'}`,
                    };
                },
            },
            {
                id: 'timeline', name: 'Make a timeline', level: 3,
                directions: 'Read the paragraph. The events are told out of order. Write the letters in the order they really happened.',
                gen(rng) {
                    const [text, events] = rng.pick(TIMELINES);
                    const s = seqItem(rng, events, `${text}<br><b>Write the letters in the order the events happened, earliest first.</b>`);
                    return { q: s.q, ans: s.ans, hint: 'Write each event with its date, time, or age. Then order them from earliest to latest. Some need a little math!', sol: `Order: <b>${s.answerText}</b> — ${events.join(' → ')}` };
                },
            },
            {
                id: 'nonfiction', name: 'Nonfiction: steps, stages, and dates', level: 3, passage: true,
                directions: 'Read the article. Then answer the questions.',
                gen: passageGen(NONFIC),
            },
            {
                id: 'write-steps', name: 'Write the steps', level: 3,
                directions: 'Write the steps in order. Begin each step with a signal word. Use the chart to plan.',
                gen(rng) {
                    const [topic, sample] = rng.pick(WRITE);
                    return {
                        q: `Write four steps that explain <b>${topic}</b>. Begin each step with a signal word.`,
                        ans: LA.open(sample, STEP_CHECK, { lines: 5, organizer: STEP_ORG }),
                        hint: 'Picture yourself doing it. What do you do first? What has to come before what? End with "Finally."',
                        sol: 'A strong answer has steps in a real working order, and each step starts with a signal word.',
                    };
                },
            },
        ],
        assignment: [
            ['find-signal', 5], ['signal-when', 5], ['number-events', 2],
            ['before-after', 5], ['next-step', 3], ['fill-signal', 3], ['short', 1], ['story', 1],
            ['flashback', 3], ['timeline', 2], ['nonfiction', 1], ['write-steps', 1],
        ],
    });
})();
