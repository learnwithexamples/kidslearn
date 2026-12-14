/* Writing · Step 17 · Writing About Reading: Book Reviews & Responses
 * (review parts, spoiler-free summaries, titles, opinion + example, present tense, claim–evidence–explanation). */
(function () {
    'use strict';

    // Several generators share the book bank. Counting picks per rng keeps one book from
    // turning up twice on the same sheet, where one item could give away another's answer.
    const usage = new WeakMap();
    function pickFresh(rng, ns, pool, ok = () => true) {
        let m = usage.get(rng);
        if (!m) { m = {}; usage.set(rng, m); }
        const c = m[ns] || (m[ns] = new Array(pool.length).fill(0));
        const idx = pool.map((x, i) => i).filter(i => ok(pool[i]));
        const min = Math.min(...idx.map(i => c[i]));
        const i = rng.pick(idx.filter(i => c[i] === min));
        c[i]++;
        return pool[i];
    }
    const L = 'ABCDEFGH';
    const T = b => `<i>${b.t}</i>`;
    const q2 = s => `“${String(s).replace(/“/g, '‘').replace(/”/g, '’')}”`;

    // ── The book bank (invented books and authors) ──
    // open = opener sentence, s = summary (present tense, no ending), tease = teaser question,
    // end = the spoiler, op = overall opinion, rs = reasons each with an example from the book,
    // rec = recommendation, ch = a chapter title (lower case; title-cased by rule).
    const B = [
        { id: 'pepper', t: 'Pepper and the Fog Bell', a: 'Rosa Delgado', g: 'adventure',
            open: '<i>Pepper and the Fog Bell</i> by Rosa Delgado is an adventure story about a brave ship’s cat.',
            s: ['Pepper, a cat who lives on a fishing boat, wants to prove she is more than a mouse catcher.', 'When thick fog rolls in and the boat’s bell breaks, she is the only one who hears waves crashing on the rocks ahead.'],
            tease: 'Can one small cat guide the whole crew home?',
            end: 'In the last chapter, Pepper climbs the mast and yowls until the captain steers away from the rocks, and the crew names her First Mate.',
            op: 'This is one of the most exciting animal stories I have ever read.',
            rs: [{ r: 'The fog scenes are full of suspense.', ex: 'For example, when the crew cannot even see the front of their own boat, I held my breath.' },
                { r: 'Pepper is a funny character.', ex: 'She grumbles about the wet deck the whole time and keeps stealing the cook’s sardines.' }],
            rec: 'I recommend it to anyone who loves brave animals and stormy sea adventures.', ch: 'the night of the broken bell' },
        { id: 'violin', t: 'The Case of the Vanishing Violin', a: 'Marcus Bell', g: 'mystery',
            open: '<i>The Case of the Vanishing Violin</i> by Marcus Bell is a mystery set in a busy music school.',
            s: ['When the school’s prize violin disappears the night before the big concert, eleven-year-old Dina Park decides to find it herself.', 'She has three suspects, a page of strange clues, and only one day to solve the case.'],
            tease: 'Will Dina find the violin before the curtain goes up?',
            end: 'The surprise at the end is that the violin was never stolen at all: the music teacher locked it away to keep it safe and then forgot.',
            op: 'This is a clever mystery that kept me guessing until the last page.',
            rs: [{ r: 'The clues are fair and fun to follow.', ex: 'For example, a smudge of blue chalk on a music stand turns out to be important, and I spotted it too.' },
                { r: 'Dina is a smart detective.', ex: 'She notices that one suspect’s shoes are dry on a rainy morning, so she knows he never went outside.' }],
            rec: 'I recommend this book to readers who love puzzles and want to solve the case before the detective does.', ch: 'the clue on the music stand' },
        { id: 'ember', t: 'The Dragon Who Was Afraid of Sparks', a: 'Lena Ortiz', g: 'fantasy',
            open: '<i>The Dragon Who Was Afraid of Sparks</i> by Lena Ortiz is a funny fantasy about a young dragon with a big problem.',
            s: ['Ember is a young dragon who is supposed to breathe fire, but even a tiny spark makes her squeal and hide.', 'When the village below the mountain needs a fire to get through a terrible winter, everyone turns to Ember for help.'],
            tease: 'Can Ember face her fear in time to save her friends?',
            end: 'In the last chapter, Ember lights the village’s great fire by herself and learns that being brave means being scared and doing it anyway.',
            op: 'This is a sweet and funny book about facing your fears.',
            rs: [{ r: 'The story is very funny.', ex: 'For example, Ember practices by breathing on birthday candles and ends up hiding under the table.' },
                { r: 'It has an important message about courage.', ex: 'When Ember’s grandmother admits that she was once scared too, it showed me that everyone feels afraid sometimes.' }],
            rec: 'Readers who have ever been afraid of something will love Ember.', ch: 'the night of a thousand candles' },
        { id: 'table9', t: 'Lunch Table Number Nine', a: 'Priya Shah', g: 'realistic fiction',
            open: '<i>Lunch Table Number Nine</i> by Priya Shah is a realistic story about starting at a new school.',
            s: ['Malik moves to a new town in the middle of fourth grade and has to sit alone at lunch table number nine.', 'He wants to make friends, but his plan to impress the class with magic tricks goes wrong on the very first day.'],
            tease: 'Will Malik find a place where he belongs?',
            end: 'By the end, the kids at table nine have become a club, and Malik’s failed magic trick turns out to be the thing that brought them together.',
            op: 'This book feels true to life, and I could not put it down.',
            rs: [{ r: 'The characters seem like real kids.', ex: 'For example, Malik worries about what to say when someone asks why he moved, just like I did when I changed schools.' },
                { r: 'The author makes the hard parts funny.', ex: 'When Malik’s magic trick fails, a dozen rubber ducks spill out of his sleeve in front of the whole class.' }],
            rec: 'I recommend this book to anyone who has ever been the new kid.', ch: 'a disaster in the cafeteria' },
        { id: 'bolt', t: 'Robot on the Roof', a: 'Kenji Mori', g: 'science fiction',
            open: '<i>Robot on the Roof</i> by Kenji Mori is a science fiction story set in the year 2150.',
            s: ['Twelve-year-old Zara finds a small, broken robot on the roof of her apartment building in a crowded future city.', 'The robot, named Bolt, has lost its memory, and someone powerful is searching for it.'],
            tease: 'Who built Bolt, and why do they want it back so badly?',
            end: 'At the end, Zara learns that Bolt was built by her own grandmother, and together they stop a company from stealing its secret plans.',
            op: 'This is an exciting story with a lot of heart.',
            rs: [{ r: 'The future city is amazing to imagine.', ex: 'For example, the author describes gardens on every rooftop and buses that float above the streets.' },
                { r: 'The friendship between Zara and Bolt is touching.', ex: 'Bolt learns to laugh by copying Zara, and his laugh sounds like a squeaky door.' }],
            rec: 'Readers who enjoy robots, gadgets and the future should read this book.', ch: 'a voice in the wires' },
        { id: 'hattie', t: 'The Lantern Keeper’s Daughter', a: 'Grace Whitfield', g: 'historical fiction',
            open: '<i>The Lantern Keeper’s Daughter</i> by Grace Whitfield is historical fiction set on a rocky island in 1885.',
            s: ['Hattie lives on an island where her father keeps the lighthouse lamp burning every night.', 'When her father falls ill during a winter storm, Hattie must keep the light going alone so ships can pass safely.'],
            tease: 'Can one girl keep the light burning through the worst storm of the year?',
            end: 'In the end, Hattie keeps the lamp lit for three nights, and the crew of a ship she saved rows out to thank her.',
            op: 'This is a moving story that also taught me a lot about history.',
            rs: [{ r: 'I learned what life was like long ago.', ex: 'For example, Hattie has to trim the lamp’s wick and carry oil up ninety stairs every few hours.' },
                { r: 'Hattie is an inspiring hero.', ex: 'Even when the wind shatters a window, she wraps a blanket around her shoulders and keeps working.' }],
            rec: 'I recommend it to readers who like history and brave heroes.', ch: 'ninety stairs to the light' },
        { id: 'biscuit', t: 'Mud Pies and Muddy Paws', a: 'Tess Monroe', g: 'realistic fiction',
            open: '<i>Mud Pies and Muddy Paws</i> by Tess Monroe is a funny realistic story about a girl and her very messy puppy.',
            s: ['Carmen promises her parents that she can take care of a puppy all by herself.', 'But Biscuit the puppy eats a shoe, digs up the garden and rolls in every puddle on the block.'],
            tease: 'Will Carmen prove she is responsible enough to keep him?',
            end: 'At the end, Biscuit wins a ribbon at the town dog show, and Carmen’s parents agree that he can stay forever.',
            op: 'This book made me laugh out loud.',
            rs: [{ r: 'Biscuit is the funniest dog I have ever read about.', ex: 'For example, he barks at his own reflection in the oven door and then hides behind the couch.' },
                { r: 'Carmen grows up during the story.', ex: 'At first she forgets to feed Biscuit, but later she gets up early every day to walk him.' }],
            rec: 'Anyone who loves dogs or has ever made a big promise will enjoy it.', ch: 'a shoe for breakfast' },
        { id: 'willow', t: 'The Secret of Willow Pond', a: 'Daniel Okoye', g: 'mystery',
            open: '<i>The Secret of Willow Pond</i> by Daniel Okoye is a mystery about strange lights at a summer camp.',
            s: ['At Camp Pinecone, Leo and his cousin Ruby see yellow-green lights flickering over Willow Pond every night at midnight.', 'The counselors say it is nothing, but the cousins are sure someone is hiding something.'],
            tease: 'What is really happening at Willow Pond?',
            end: 'The lights turn out to come from a scientist counting rare fireflies, and she lets Leo and Ruby help with her research.',
            op: 'This is a spooky but not too scary mystery.',
            rs: [{ r: 'The setting is perfect for a mystery.', ex: 'For example, the author describes the foggy pond, the creaking dock and the owls hooting in the dark.' },
                { r: 'Leo and Ruby make a great team.', ex: 'Leo is bold and Ruby is careful, so when Leo wants to run straight to the pond, Ruby makes him bring a flashlight and a map.' }],
            rec: 'Readers who like summer camp stories and mysteries that are a little bit spooky will enjoy this one.', ch: 'the dock at midnight' },
        { id: 'noodle', t: 'Captain Noodle and the Space Pickles', a: 'Sam Rivera', g: 'graphic novel',
            open: '<i>Captain Noodle and the Space Pickles</i> by Sam Rivera is a silly graphic novel about a hamster astronaut.',
            s: ['Captain Noodle, a hamster who flies a spaceship made from a soup can, must stop an army of pickles from taking over the moon.', 'The trouble is, his crew is a sleepy goldfish and a robot who only speaks in knock-knock jokes.'],
            tease: 'Can this odd team save the moon?',
            end: 'In the end, Captain Noodle tricks the pickles into a giant jar, screws on the lid, and wins a medal from the Queen of Mars.',
            op: 'This graphic novel is goofy, colorful and great fun.',
            rs: [{ r: 'The pictures are full of jokes.', ex: 'For example, in the background of almost every page, a tiny pickle is trying to sneak away.' },
                { r: 'It is easy to read.', ex: 'The speech bubbles are short, and the pictures show the action so clearly that you could almost follow it without the words.' }],
            rec: 'I recommend it to readers who like silly jokes and comics, especially kids who do not usually enjoy reading.', ch: 'attack of the pickles' },
        { id: 'trees', t: 'The Girl Who Talked to Trees', a: 'Mei Lin Chou', g: 'fantasy',
            open: '<i>The Girl Who Talked to Trees</i> by Mei Lin Chou is a fantasy about a girl with a magical gift.',
            s: ['Willa discovers that she can hear the old trees in her town whispering to one another.', 'When the trees warn her that the town park will soon be cut down, she has to find a way to make the grown-ups listen.'],
            tease: 'Can a girl and a forest change a whole town’s mind?',
            end: 'In the end, the oldest oak speaks to the mayor through Willa, and the town votes to keep the park forever.',
            op: 'This book is magical and meaningful at the same time.',
            rs: [{ r: 'The writing is beautiful.', ex: 'For example, the author says the trees’ voices sound “like rain on a tent,” and I could hear them in my head.' },
                { r: 'The story made me think about nature.', ex: 'After reading how the oak remembers three hundred years of storms, I looked at the trees on my street differently.' }],
            rec: 'Readers who love nature and a little magic will treasure this book.', ch: 'what the old oak said' },
        { id: 'wagon', t: 'Wagon Wheels West', a: 'Clara Benson', g: 'historical fiction',
            open: '<i>Wagon Wheels West</i> by Clara Benson is historical fiction about a family traveling the Oregon Trail in 1848.',
            s: ['Ten-year-old Eli and his family pack everything they own into one covered wagon and set out for Oregon.', 'Along the way they face swollen rivers, a broken wheel and a sickness that spreads through the wagon train.'],
            tease: 'Will the family make it over the mountains before the snow falls?',
            end: 'The family reaches Oregon in the last chapter, and Eli plants the apple seeds he carried all the way from home.',
            op: 'This is an exciting and educational adventure.',
            rs: [{ r: 'It shows how hard the trip really was.', ex: 'For example, the family has to leave their heavy piano beside the trail to save their tired oxen.' },
                { r: 'Eli is easy to cheer for.', ex: 'When the wagon gets stuck in a river, he wades in up to his chest to help push it out.' }],
            rec: 'I recommend it to readers who like history, adventure and stories about families sticking together.', ch: 'crossing the big river' },
        { id: 'seeds', t: 'Star Seeds', a: 'Omar Haddad', g: 'science fiction',
            open: '<i>Star Seeds</i> by Omar Haddad is a science fiction story about kids growing a garden on a spaceship.',
            s: ['Nia and her friends live on a giant spaceship that has been flying toward a new planet for a hundred years.', 'When the ship’s only garden begins to die, the kids must figure out why before the food runs out.'],
            tease: 'Can they save the garden and everyone on board?',
            end: 'The kids discover that a broken water pipe was the problem, and the ship lands on the new planet with a garden greener than ever.',
            op: 'This book is full of cool science and real suspense.',
            rs: [{ r: 'The science feels real.', ex: 'For example, the kids test the soil and measure the light, just like we do in science class.' },
                { r: 'It has a strong message about teamwork.', ex: 'Nia makes no progress until she finally listens to her little brother’s idea.' }],
            rec: 'Readers who like space, science experiments and problem-solving will love it.', ch: 'the day the leaves turned brown' },
        { id: 'bee', t: 'The Great Spelling Bee Mix-Up', a: 'Tasha Greene', g: 'realistic fiction',
            open: '<i>The Great Spelling Bee Mix-Up</i> by Tasha Greene is a funny realistic story about a school contest.',
            s: ['Owen is the best speller in third grade, but he freezes whenever he has to speak in front of a crowd.', 'When his best friend secretly signs him up for the school spelling bee, Owen has one week to get over his stage fright.'],
            tease: 'Will he spell his way to the top or run off the stage?',
            end: 'At the bee, Owen pretends the audience is a room full of sleeping cats, and he wins with the word “chrysanthemum.”',
            op: 'This is a funny and encouraging book.',
            rs: [{ r: 'Owen’s practice plans are hilarious.', ex: 'For example, he practices spelling words to his goldfish, his grandma’s parrot and a row of stuffed animals.' },
                { r: 'It gives good advice about being nervous.', ex: 'Owen’s coach teaches him to take three slow breaths before every word, and I have tried it myself.' }],
            rec: 'I recommend it to anyone who gets nervous before a test, a game or a show.', ch: 'spelling for an audience of one' },
        { id: 'muffins', t: 'The Mystery of the Midnight Muffins', a: 'Hector Diaz', g: 'mystery',
            open: '<i>The Mystery of the Midnight Muffins</i> by Hector Diaz is a lighthearted mystery set in a family bakery.',
            s: ['Every morning, a tray of blueberry muffins is missing from the Garcia family bakery.', 'Twins Lucia and Mateo set up a camera, a flour trap and a secret lookout to catch the muffin thief.'],
            tease: 'Who is sneaking into the bakery at midnight?',
            end: 'The thief turns out to be a raccoon that squeezes in through an old chute, and the twins name him Sir Crumbs.',
            op: 'This mystery is funny, short and full of surprises.',
            rs: [{ r: 'The twins’ traps are clever.', ex: 'For example, they sprinkle flour on the floor so the thief will leave footprints.' },
                { r: 'The bakery setting makes the story cozy.', ex: 'The author describes the smell of cinnamon and warm bread on almost every page.' }],
            rec: 'Readers who like easy mysteries, animals and treats will gobble it up.', ch: 'flour on the floor' },
        { id: 'island', t: 'Island of the Lost Compass', a: 'Ingrid Larsen', g: 'adventure',
            open: '<i>Island of the Lost Compass</i> by Ingrid Larsen is an adventure story about two sisters stranded on a small island.',
            s: ['After a storm tips over their little sailboat, sisters Kai and June wash up on an island where no one lives.', 'They must find fresh water, build a shelter and figure out how to signal for help.'],
            tease: 'Will anyone see their signal before their supplies run out?',
            end: 'On their tenth day, a fishing boat spots the giant SOS the sisters made from white stones, and they are rescued.',
            op: 'This is a thrilling survival story.',
            rs: [{ r: 'I learned real survival skills.', ex: 'For example, June shows how to collect rainwater with a plastic sheet and a few rocks.' },
                { r: 'The sisters’ arguments make the story realistic.', ex: 'They fight about who gets to hold the flashlight, just like real sisters would.' }],
            rec: 'I recommend it to readers who like adventure and wonder what they would do if they were stranded.', ch: 'ten days on the island' },
        { id: 'circus', t: 'The Moonlight Circus', a: 'Bianca Rossi', g: 'fantasy',
            open: '<i>The Moonlight Circus</i> by Bianca Rossi is a fantasy about a circus that appears only on nights with a full moon.',
            s: ['Theo follows a trail of glowing tickets to a circus where the acrobats are foxes and the clowns are made of clouds.', 'But when he tries to leave, he finds that the circus will not let him go home until he discovers its secret.'],
            tease: 'What is the circus hiding, and can Theo get home before sunrise?',
            end: 'Theo learns that the ringmaster is his own great-grandfather, who has been waiting a hundred years for someone to set the circus free.',
            op: 'This is one of the most imaginative books I have ever read.',
            rs: [{ r: 'The magical details are amazing.', ex: 'For example, the popcorn at the circus floats up out of the bag like tiny balloons.' },
                { r: 'Parts of the story are a little creepy.', ex: 'When the cloud clowns start following Theo without making a sound, I got goosebumps.' }],
            rec: 'Readers who love magic and do not mind a few shivers will enjoy it.', ch: 'the ringmaster’s riddle' },
        { id: 'soup', t: 'Grandma’s Secret Recipe', a: 'Ruth Abara', g: 'realistic fiction',
            open: '<i>Grandma’s Secret Recipe</i> by Ruth Abara is a realistic story about a family cooking contest.',
            s: ['Jada wants to win the town cooking contest with her grandmother’s famous pepper soup.', 'The problem is that Grandma never wrote the recipe down, and she is far away visiting family in Nigeria.'],
            tease: 'Can Jada make the soup from memory and a few phone calls?',
            end: 'Jada does not win first prize, but when Grandma comes home and tastes the soup, she says it is even better than hers.',
            op: 'This is a warm, heartfelt book about family.',
            rs: [{ r: 'The cooking scenes are vivid.', ex: 'For example, the author describes the smell of ginger and peppers so well that I got hungry while reading.' },
                { r: 'The family feels real.', ex: 'Jada’s little brothers argue about who gets to stir, and her mom keeps sneaking tastes from the pot.' }],
            rec: 'I recommend it to anyone who loves cooking or has a special family recipe.', ch: 'a call to Nigeria' },
        { id: 'ollie', t: 'Ollie and the Great Aquarium Escape', a: 'Felix Grant', g: 'fantasy',
            open: '<i>Ollie and the Great Aquarium Escape</i> by Felix Grant is a fantasy about a clever octopus who dreams of the open sea.',
            s: ['Ollie is an octopus who lives in a city aquarium and spends his nights studying the visitors’ maps.', 'He plans a daring escape through the pipes, but he does not want to leave his friend, a slow old sea turtle, behind.'],
            tease: 'Can Ollie get both of them to the ocean?',
            end: 'In the end, the aquarium workers find Ollie’s map of the pipes, see how much the turtle misses the sea, and return them both to the ocean.',
            op: 'This is a funny and clever adventure with a big heart.',
            rs: [{ r: 'Ollie is very clever.', ex: 'For example, he holds a flashlight, a map and a snack in three arms while he unscrews a vent with the others.' },
                { r: 'The friendship is the best part.', ex: 'Ollie gives up his first chance to escape because the turtle cannot fit through the pipe.' }],
            rec: 'Readers who love ocean animals and clever escape plans should dive in.', ch: 'eight arms and a plan' },
        { id: 'snowday', t: 'Snow Day Detectives', a: 'Amara Cole', g: 'mystery',
            open: '<i>Snow Day Detectives</i> by Amara Cole is a mystery about three friends on a snowy day.',
            s: ['On the first snow day of the year, Rosa, Jin and Dev find mysterious tracks that lead to the empty house at the end of their street.', 'The prints are too big for a cat and too small for a person.'],
            tease: 'Who, or what, made the strange tracks?',
            end: 'The tracks turn out to belong to a lost goat named Pickles, who escaped from a farm across town.',
            op: 'This is a fun, fast mystery that is perfect for winter.',
            rs: [{ r: 'The clues are easy to follow.', ex: 'For example, the friends find a chewed mitten and a few hairs caught on a fence.' },
                { r: 'The three friends are very different from one another.', ex: 'Rosa makes the plans, Jin draws maps of the tracks, and Dev mostly wants to build a snowman.' }],
            rec: 'I recommend it to younger readers who are just starting to read mysteries.', ch: 'tracks in the snow' },
        { id: 'rainforest', t: 'Rain Forest Rescue', a: 'Lucas Ferreira', g: 'adventure',
            open: '<i>Rain Forest Rescue</i> by Lucas Ferreira is an adventure about a boy who joins his mother’s research trip to the Amazon.',
            s: ['Gabriel travels with his mother, a scientist, deep into the Amazon rain forest to study rare frogs.', 'When their guide is hurt and their boat drifts away, Gabriel must use everything he has learned to get help.'],
            tease: 'Can he find his way through the jungle in time?',
            end: 'Gabriel follows the river for two days, reaches a village, and leads rescuers back to his mother and the guide.',
            op: 'This book is action-packed and full of amazing facts.',
            rs: [{ r: 'I learned a lot about the rain forest.', ex: 'For example, I learned that some poison dart frogs are smaller than a paper clip.' },
                { r: 'The action never stops.', ex: 'In one chapter alone, Gabriel escapes a storm, crosses a rope bridge and spots a jaguar.' }],
            rec: 'Readers who like animals, adventure and true-to-life science will enjoy this book.', ch: 'a bridge of rope and vines' },
        { id: 'max', t: 'My Brother the Superhero', a: 'Dana Price', g: 'realistic fiction',
            open: '<i>My Brother the Superhero</i> by Dana Price is a funny realistic story about a big sister and her little brother.',
            s: ['Six-year-old Max is sure he has superpowers, and he drives his sister Tia crazy by “saving” everything in the house.', 'When Tia has to watch Max for a whole Saturday, his rescue missions turn the day into chaos.'],
            tease: 'Can Tia survive a day with a superhero?',
            end: 'At the end of the day, Max really does save the day by finding the lost house keys, and Tia admits that he is a pretty good superhero.',
            op: 'This is a hilarious book about brothers and sisters.',
            rs: [{ r: 'Max’s superhero missions are so funny.', ex: 'For example, he “rescues” the cat from a nap by carrying it around in a laundry basket.' },
                { r: 'Tia’s feelings are easy to understand.', ex: 'She is annoyed with Max, but she still stands in front of him when the neighbor’s big dog barks.' }],
            rec: 'I recommend it to anyone with a little brother or sister.', ch: 'the day of a thousand rescues' },
        { id: 'timemachine', t: 'The Time Machine in the Garage', a: 'Ravi Kapoor', g: 'science fiction',
            open: '<i>The Time Machine in the Garage</i> by Ravi Kapoor is a science fiction story about a homemade time machine.',
            s: ['Lily and her neighbor Sam build a time machine out of an old washing machine and some parts from the junkyard.', 'On their first trip, they land in the age of dinosaurs, and the machine’s power cord falls off.'],
            tease: 'Can they fix the machine before a hungry dinosaur finds them?',
            end: 'In the last chapter, Sam fixes the cord with a shoelace, and they return home, but a tiny dinosaur egg has come back with them.',
            op: 'This is an exciting, funny time-travel story.',
            rs: [{ r: 'The dinosaur scenes are thrilling.', ex: 'For example, when a giant footprint fills with water right next to their hiding spot, I could almost feel the ground shake.' },
                { r: 'The two friends are funny together.', ex: 'Sam keeps reading the washing machine’s instructions out loud, as if they would explain how to travel through time.' }],
            rec: 'Readers who love dinosaurs and inventions will race through this book.', ch: 'lost in the age of dinosaurs' },
        { id: 'ticket', t: 'A Ticket to America', a: 'Sofia Novak', g: 'historical fiction',
            open: '<i>A Ticket to America</i> by Sofia Novak is historical fiction about a girl who sails to New York in 1907.',
            s: ['Anna and her mother leave their small village in Poland and cross the ocean on a crowded steamship.', 'At Ellis Island, Anna must pass a health inspection, and she is terrified that her cough will keep her out of the country.'],
            tease: 'Will Anna and her mother be allowed to start their new life?',
            end: 'In the end, Anna passes the inspection, and her father, who left two years earlier, is waiting for them with a bunch of flowers.',
            op: 'This book helped me understand what immigrants went through.',
            rs: [{ r: 'It shows how hard the journey was.', ex: 'For example, Anna sleeps in a crowded room below the deck with hundreds of other passengers for twelve days.' },
                { r: 'Anna is a hopeful character.', ex: 'She practices English words every night on the ship so she will be ready for her new school.' }],
            rec: 'I recommend it to readers who like history and stories about new beginnings.', ch: 'the island of hope' },
        { id: 'gus', t: 'The Shy Giant of Pebble Hill', a: 'Erin MacLeod', g: 'fantasy',
            open: '<i>The Shy Giant of Pebble Hill</i> by Erin MacLeod is a gentle fantasy for younger readers.',
            s: ['Gus is a giant who is so shy that he hides behind a hill whenever villagers walk by.', 'When a flood threatens the village, Gus is the only one tall enough to help, but first he has to let people see him.'],
            tease: 'Will Gus be brave enough to step out from behind the hill?',
            end: 'Gus builds a wall of boulders that saves the village, and the villagers throw him a party with a cake the size of a barn.',
            op: 'This is a sweet, gentle book with a big message.',
            rs: [{ r: 'The descriptions are funny and easy to picture.', ex: 'For example, the author says Gus’s sneeze sounds like a thunderstorm and blows the hats off a whole parade.' },
                { r: 'The message about shyness is helpful.', ex: 'Gus learns that a quiet person can still be a helpful one, which made me feel better about being quiet too.' }],
            rec: 'I recommend it to younger readers and to anyone who feels shy sometimes.', ch: 'the night of the flood' },
    ];
    const tagB = b => 'book-' + b.id;

    // ── Titles ──
    const SMALL = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'of', 'in', 'on', 'at', 'to', 'for']);
    const PROPER = new Set(['nigeria', 'america', 'pepper', 'willow', 'pond', 'noodle', 'ollie', 'pebble', 'hill']);
    const titleCase = s => s.split(' ').map((w, i, a) => (i > 0 && i < a.length - 1 && SMALL.has(w)) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
        .replace(/-(\w)/g, (m, c) => '-' + c.toUpperCase());
    // Wrong versions students write: every word capitalized, or only the first word.
    const overCap = s => s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ').replace(/-(\w)/g, (m, c) => '-' + c.toUpperCase());
    const underCap = s => s.charAt(0).toUpperCase() + s.slice(1);
    // [title in lower case, kind]. Books and magazines are underlined (italic when typed); the rest go in quotation marks.
    const TITLES = [
        ...B.map(b => [b.t.toLowerCase(), 'book']),
        ...B.map(b => [b.ch, 'chapter']),
        ['the crow on the fence', 'poem'], ['a song for the rain', 'poem'], ['ode to a sneaker', 'poem'], ['winter at the pond', 'poem'],
        ['my cat and the moon', 'poem'], ['the boy and the paper boat', 'short story'], ['a gift for the queen', 'short story'],
        ['the last day of summer', 'short story'], ['the kite in the oak tree', 'short story'], ['dancing in the kitchen', 'song'],
        ['how bees make honey', 'article'], ['the secret life of ants', 'article'], ['young explorer monthly', 'magazine'],
        ['kids and science today', 'magazine'],
    ];
    const UNDERLINE = new Set(['book', 'magazine']);
    // Proper nouns inside titles stay capitalized even in the "only the first word" wrong version.
    const fixProper = s => s.split(' ').map((w, i) => i > 0 && PROPER.has(w.toLowerCase()) ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w).join(' ');

    // ── Opinion words ── [sentence with ___, best word, wrong words]
    const OPW = [
        ['The ending was so ___ that I never guessed the twin was the thief.', 'surprising', ['predictable', 'boring', 'slow']],
        ['The jokes were so ___ that I laughed until my stomach hurt.', 'hilarious', ['confusing', 'gloomy', 'dull']],
        ['The middle of the book was ___; nothing happened for three whole chapters.', 'slow', ['thrilling', 'suspenseful', 'hilarious']],
        ['The ending was ___. I cried when the girl said goodbye to her old dog.', 'moving', ['hilarious', 'silly', 'confusing']],
        ['The story felt ___, as if it could happen at my own school.', 'realistic', ['magical', 'unbelievable', 'spooky']],
        ['The mystery was ___; I guessed who took the necklace on page ten.', 'predictable', ['surprising', 'suspenseful', 'thrilling']],
        ['The plot was ___; I had to reread chapter two three times to understand who was who.', 'confusing', ['clear', 'hilarious', 'cozy']],
        ['The chase scene was so ___ that I read it with my heart pounding.', 'thrilling', ['dull', 'cozy', 'calm']],
        ['The pictures are ___, full of bright colors and tiny hidden details.', 'gorgeous', ['dull', 'plain', 'gloomy']],
        ['The facts in this book are ___; I learned ten things about sharks I never knew.', 'fascinating', ['boring', 'unbelievable', 'confusing']],
        ['The ending felt ___ because the problem was solved too quickly by luck.', 'rushed', ['satisfying', 'suspenseful', 'believable']],
        ['The ending was ___: every question was answered, and the friends made up.', 'satisfying', ['rushed', 'confusing', 'disappointing']],
        ['The haunted-house chapter was ___ enough that I read it with the lights on.', 'spooky', ['cheerful', 'dull', 'cozy']],
        ['The characters seemed ___, like real kids with real problems.', 'believable', ['unbelievable', 'flat', 'silly']],
        ['Each chapter ends with a ___ cliffhanger that makes you turn the page.', 'gripping', ['dull', 'calm', 'predictable']],
        ['The book is ___; I learned a lot about life in 1850 without feeling like I was studying.', 'informative', ['confusing', 'silly', 'dull']],
        ['The main character is ___; she never gives up, even after losing three races in a row.', 'inspiring', ['boring', 'forgettable', 'annoying']],
        ['The poems are ___ to read aloud because of their bouncy rhythm and rhymes.', 'fun', ['dull', 'confusing', 'sad']],
        ['The dialogue sounds ___, just like my friends talking at lunch.', 'natural', ['stiff', 'confusing', 'fake']],
        ['The book was too ___ for me; there were long, hard words on every page.', 'difficult', ['easy', 'simple', 'short']],
        ['This craft book is perfect for beginners because the steps are ___ and easy to follow.', 'clear', ['confusing', 'messy', 'jumbled']],
        ['The descriptions are so ___ that I could almost smell the bakery.', 'vivid', ['dull', 'vague', 'confusing']],
        ['The story was ___; I wanted it to go on for another hundred pages.', 'delightful', ['tiresome', 'dull', 'confusing']],
        ['The book has a ___ message about being kind to people who are new.', 'meaningful', ['silly', 'confusing', 'pointless']],
        ['The story moves at a ___ pace, with something happening on every page.', 'fast', ['slow', 'sleepy', 'dull']],
        ['The ending is ___; it left me feeling as warm as a cup of cocoa.', 'heartwarming', ['chilling', 'confusing', 'disappointing']],
        ['The book was ___; the same thing happened in every single chapter.', 'repetitive', ['surprising', 'exciting', 'original']],
        ['The magic world in this book is so ___ that it is not like any place I have read about before.', 'original', ['ordinary', 'familiar', 'realistic']],
        ['The instructions in the craft book were ___; I could not tell which step came first.', 'confusing', ['clear', 'helpful', 'simple']],
        ['The science book explains volcanoes in a ___ way, with simple words and helpful diagrams.', 'clear', ['confusing', 'gloomy', 'rushed']],
        ['The big game at the end was ___; the score was tied until the last second.', 'suspenseful', ['dull', 'predictable', 'cozy']],
        ['This book might be too ___ for young readers, because the monster chapters are truly frightening.', 'scary', ['silly', 'cheerful', 'easy']],
        ['The narrator is ___; she makes funny comments about everything, even homework.', 'witty', ['dull', 'serious', 'gloomy']],
        ['Some parts were ___; I did not understand why the brother suddenly moved to the moon.', 'confusing', ['clear', 'believable', 'realistic']],
        ['The biography is ___ because it shows how hard the inventor worked after each failure.', 'inspiring', ['boring', 'silly', 'confusing']],
        ['The ending felt ___ because the author never told us what happened to the lost puppy.', 'unfinished', ['satisfying', 'complete', 'cheerful']],
        ['The characters are ___; the grandmother is my favorite, with her silly songs and big laugh.', 'lovable', ['forgettable', 'dull', 'unpleasant']],
        ['The facts are ___; the author checked each one with real scientists.', 'accurate', ['made-up', 'confusing', 'silly']],
        ['The comic panels are ___, so even my little brother could follow the story.', 'simple', ['cluttered', 'confusing', 'messy']],
        ['The battle between the two robots was ___, with lasers flashing on every page.', 'action-packed', ['peaceful', 'slow', 'dull']],
        ['This book is ___ because it made me think hard about how I treat my friends.', 'thought-provoking', ['shallow', 'pointless', 'silly']],
        ['The story is ___; I learned so much about life on a farm one hundred years ago.', 'educational', ['confusing', 'unrealistic', 'rushed']],
        ['The puzzle in each chapter is ___, so I tried to solve it before the detective did.', 'clever', ['dull', 'pointless', 'silly']],
        ['The setting is described in such ___ detail that I could draw a map of the island.', 'rich', ['vague', 'poor', 'careless']],
        ['The beginning is ___; it starts with a kid falling out of a tree house!', 'exciting', ['slow', 'dull', 'sleepy']],
        ['The book was ___; I yawned all the way through it.', 'boring', ['thrilling', 'hilarious', 'gripping']],
    ];

    // ── Present tense: [past, present] ──
    const TENSE = [
        ['Mina found an old map and followed it to the river.', 'Mina finds an old map and follows it to the river.'],
        ['The twins hid behind the curtain and waited for the thief.', 'The twins hide behind the curtain and wait for the thief.'],
        ['Leo opened the box and gasped.', 'Leo opens the box and gasps.'],
        ['The dragon flew over the village and landed on a roof.', 'The dragon flies over the village and lands on a roof.'],
        ['Grandma told a story while the children ate their soup.', 'Grandma tells a story while the children eat their soup.'],
        ['Ruby climbed the tree and spotted the lost kite.', 'Ruby climbs the tree and spots the lost kite.'],
        ['The puppy chewed the shoe and buried it in the yard.', 'The puppy chews the shoe and buries it in the yard.'],
        ['Carlos tried out for the team, but the coach chose someone else.', 'Carlos tries out for the team, but the coach chooses someone else.'],
        ['The robot beeped twice and rolled toward the door.', 'The robot beeps twice and rolls toward the door.'],
        ['Ana missed the bus, so she ran all the way to school.', 'Ana misses the bus, so she runs all the way to school.'],
        ['The friends built a raft and floated down the stream.', 'The friends build a raft and float down the stream.'],
        ['Max worried about the test all night.', 'Max worries about the test all night.'],
        ['The detective studied the footprints and smiled.', 'The detective studies the footprints and smiles.'],
        ['The king wanted more gold, so he made a foolish wish.', 'The king wants more gold, so he makes a foolish wish.'],
        ['Hattie carried the oil up the stairs and lit the lamp.', 'Hattie carries the oil up the stairs and lights the lamp.'],
        ['The fox watched the crow and thought of a trick.', 'The fox watches the crow and thinks of a trick.'],
        ['The students cheered when the principal announced the winner.', 'The students cheer when the principal announces the winner.'],
        ['Owen took a deep breath and spelled the word.', 'Owen takes a deep breath and spells the word.'],
        ['The giant sneezed, and the villagers’ hats blew away.', 'The giant sneezes, and the villagers’ hats blow away.'],
        ['Theo followed the glowing tickets into the woods.', 'Theo follows the glowing tickets into the woods.'],
        ['Zara fixed the robot’s arm and gave it a name.', 'Zara fixes the robot’s arm and gives it a name.'],
        ['The ants worked all summer while the grasshopper played.', 'The ants work all summer while the grasshopper plays.'],
        ['Jack traded the cow for a handful of magic beans.', 'Jack trades the cow for a handful of magic beans.'],
        ['Nia noticed the brown leaves and called her friends.', 'Nia notices the brown leaves and calls her friends.'],
        ['The girls laughed so hard that they fell off the bench.', 'The girls laugh so hard that they fall off the bench.'],
        ['Eli pushed the wagon while his sister held the reins.', 'Eli pushes the wagon while his sister holds the reins.'],
        ['The storm knocked out the power, and the house went dark.', 'The storm knocks out the power, and the house goes dark.'],
        ['Gabriel caught a fish and cooked it over the fire.', 'Gabriel catches a fish and cooks it over the fire.'],
        ['Pepper heard the waves and warned the captain.', 'Pepper hears the waves and warns the captain.'],
        ['The cousins crept out of the cabin and ran to the dock.', 'The cousins creep out of the cabin and run to the dock.'],
        ['Lucia set a trap and caught the raccoon.', 'Lucia sets a trap and catches the raccoon.'],
        ['The town voted to save the park.', 'The town votes to save the park.'],
        ['Dev kept trying until the robot finally worked.', 'Dev keeps trying until the robot finally works.'],
        ['Malik sat alone at lunch and wished for a friend.', 'Malik sits alone at lunch and wishes for a friend.'],
        ['The hare raced ahead, but then he stopped for a nap.', 'The hare races ahead, but then he stops for a nap.'],
        ['Anna packed her bag and said goodbye to her friends.', 'Anna packs her bag and says goodbye to her friends.'],
        ['The class planted seeds and watched them grow.', 'The class plants seeds and watches them grow.'],
        ['Sam read the instructions and pressed the red button.', 'Sam reads the instructions and presses the red button.'],
        ['The mouse chewed through the ropes and freed the lion.', 'The mouse chews through the ropes and frees the lion.'],
        ['Jada tasted the soup and added more ginger.', 'Jada tastes the soup and adds more ginger.'],
    ];

    // ── Claims about well-known tales (claim, two pieces of evidence, explanation, two true details
    //    that do not prove the claim, and a closing sentence for the model paragraph) ──
    const C = [
        { tale: 'The Tortoise and the Hare', claim: 'The hare loses the race because he is too proud.',
            ev: ['Before the race, the hare laughs at how slowly the tortoise moves.', 'The hare is so sure he will win that he lies down for a nap in the middle of the race.'],
            exp: 'The hare thinks he is so much better than the tortoise that he does not even need to try, and that pride costs him the race.',
            neu: ['A crowd of animals gathers to watch the race.', 'The race follows a path through the fields.'],
            close: 'In the end, the hare’s pride beats him more than the tortoise does.' },
        { tale: 'The Tortoise and the Hare', claim: 'The tortoise wins because he never gives up.',
            ev: ['The tortoise keeps walking even when the hare is far ahead.', 'He does not stop to rest, even though he is slow and tired.'],
            exp: 'The tortoise’s steady effort, step after step, is what carries him past the sleeping hare.',
            neu: ['The hare has long, strong legs.', 'A crowd of animals gathers to watch the race.'],
            close: 'The tortoise shows that never giving up can matter more than speed.' },
        { tale: 'The Lion and the Mouse', claim: 'Even a tiny friend can be a big help.',
            ev: ['When the lion is caught in a hunter’s net, the mouse chews through the ropes and sets him free.', 'The lion, the strongest animal in the forest, cannot escape the net by himself.'],
            exp: 'The mighty lion needed the little mouse, which proves that size does not decide who can help.',
            neu: ['The lion is resting in the shade when the story begins.', 'The mouse has a long, thin tail.'],
            close: 'The mouse shows that small creatures can do great things.' },
        { tale: 'The Lion and the Mouse', claim: 'The lion is wise to let the mouse go.',
            ev: ['The lion lets the mouse go free, even though he could easily eat him.', 'Later, that same mouse frees the lion from the hunter’s net.'],
            exp: 'The lion’s small act of mercy is paid back when the mouse saves his life.',
            neu: ['The lion has a loud, deep roar.', 'The story takes place in a forest.'],
            close: 'Letting the mouse go turns out to be the smartest choice the lion ever makes.' },
        { tale: 'The Ant and the Grasshopper', claim: 'The grasshopper’s troubles are his own fault.',
            ev: ['All summer, the grasshopper sings and plays instead of storing food.', 'He laughs at the ants for working so hard on sunny days.'],
            exp: 'The grasshopper had the same summer as the ants, so his hunger in winter comes from his own choices.',
            neu: ['The ants live together in a large group.', 'In winter, cold winds blow across the fields.'],
            close: 'The grasshopper’s cold, hungry winter is the result of his lazy summer.' },
        { tale: 'The Ant and the Grasshopper', claim: 'The ants are wise planners.',
            ev: ['The ants carry grain to their nest all summer long.', 'When winter comes, the ants have plenty of food stored away.'],
            exp: 'The ants think ahead about the hard months, so they are ready when the snow comes.',
            neu: ['The grasshopper plays music in the summer sun.', 'The ants are very small insects.'],
            close: 'The ants prove that planning ahead pays off.' },
        { tale: 'The Boy Who Cried Wolf', claim: 'The shepherd boy cannot be trusted.',
            ev: ['The boy shouts “Wolf!” when there is no wolf, just to watch the villagers run up the hill.', 'He plays the same trick a second time, even after the villagers warn him.'],
            exp: 'The boy lies on purpose again and again, so the villagers have good reason to stop believing him.',
            neu: ['The boy’s job is to watch the sheep.', 'The sheep eat grass on the hillside.'],
            close: 'By lying so often, the boy throws away the villagers’ trust.' },
        { tale: 'The Three Little Pigs', claim: 'The third little pig is wise, not just lucky.',
            ev: ['The third pig takes the time to build his house out of strong bricks.', 'He keeps working on his house while his brothers hurry off to play.'],
            exp: 'The third pig plans for danger before it comes, so his safety comes from good choices, not chance.',
            neu: ['The three pigs leave home to build houses of their own.', 'The wolf knocks on each door and asks to come in.'],
            close: 'The third pig is safe because he is careful and wise.' },
        { tale: 'Goldilocks and the Three Bears', claim: 'Goldilocks is rude, not just curious.',
            ev: ['Goldilocks walks into the bears’ house when nobody is home and nobody has invited her.', 'She eats Baby Bear’s porridge and breaks his chair without asking.'],
            exp: 'A curious girl might peek through a window, but Goldilocks uses other people’s things without asking, and that is rude.',
            neu: ['The bears go for a walk while their porridge cools.', 'There are three bowls, three chairs and three beds.'],
            close: 'Goldilocks’s actions show bad manners, not just curiosity.' },
        { tale: 'The Little Red Hen', claim: 'The little red hen is right not to share her bread.',
            ev: ['When the hen asks for help planting the wheat, every animal says, “Not I.”', 'Nobody helps cut the wheat or bake the bread, but everybody wants to help eat it.'],
            exp: 'The other animals did none of the work, so it is fair that the hen keeps the reward.',
            neu: ['The hen finds some grains of wheat.', 'The bread smells delicious when it comes out of the oven.'],
            close: 'The hen’s choice teaches that people who help should share the reward.' },
        { tale: 'Jack and the Beanstalk', claim: 'Jack is more of a thief than a hero.',
            ev: ['Jack sneaks into the giant’s castle and carries off a bag of gold.', 'He goes back again and takes the hen that lays golden eggs.'],
            exp: 'Jack takes things from someone’s home without permission, and that is stealing no matter how big the owner is.',
            neu: ['Jack trades the family cow for a handful of beans.', 'The beanstalk grows overnight, all the way up into the clouds.'],
            close: 'Jack may be brave, but his actions are the actions of a thief.' },
        { tale: 'Jack and the Beanstalk', claim: 'Jack is brave.',
            ev: ['Jack climbs a beanstalk so tall that it disappears into the clouds.', 'He goes back to the giant’s castle even after he hears the giant roar.'],
            exp: 'Jack faces the unknown and a dangerous giant, and that takes courage most people do not have.',
            neu: ['Jack lives with his mother in a small cottage.', 'Jack’s mother throws the beans out the window.'],
            close: 'Whatever else he is, Jack is certainly bold.' },
        { tale: 'The Ugly Duckling', claim: 'The other animals are unkind to the duckling.',
            ev: ['The other ducks peck at the duckling and laugh at how he looks.', 'Even the hen and the cat at the cottage make fun of him until he leaves.'],
            exp: 'The animals tease and hurt the duckling only because he looks different, and that is unkind.',
            neu: ['The duckling hatches from the biggest egg.', 'In spring, he sees beautiful swans on the lake.'],
            close: 'The duckling’s sad journey begins with the cruelty of others.' },
        { tale: 'The Fox and the Crow', claim: 'The crow is fooled because she loves praise.',
            ev: ['When the fox says the crow’s feathers are beautiful, she listens happily.', 'When the fox says he would love to hear her sing, she opens her beak to show off, and the cheese falls.'],
            exp: 'The crow cares so much about being admired that she forgets to protect her cheese.',
            neu: ['The crow sits on a high branch.', 'The fox is walking through the woods.'],
            close: 'The crow loses her meal because she wants to be praised.' },
        { tale: 'The Town Mouse and the Country Mouse', claim: 'The country mouse values safety more than fancy food.',
            ev: ['In the city, the two mice have to run and hide each time people or a cat come into the room.', 'The country mouse says he would rather eat plain food in peace than feast in fear.'],
            exp: 'The country mouse gives up the rich food as soon as he sees the danger, which shows that peace matters most to him.',
            neu: ['The town mouse lives in a big house.', 'The city dining room has a long table.'],
            close: 'For the country mouse, a safe home is worth more than any feast.' },
        { tale: 'Stone Soup', claim: 'The hungry travelers are clever.',
            ev: ['The travelers start a soup with nothing but a stone and a pot of water.', 'They get each villager to add “just one” carrot, onion or potato.'],
            exp: 'By making the villagers curious, the travelers get a whole meal from people who said they had no food to share.',
            neu: ['The travelers arrive in the village tired and hungry.', 'The soup is cooked in a big pot in the middle of town.'],
            close: 'The travelers use their wits to turn a stone into a feast.' },
        { tale: 'The Emperor’s New Clothes', claim: 'The emperor cares more about looking good than about the truth.',
            ev: ['The emperor pays the two weavers a fortune for cloth he cannot even see.', 'He pretends to see the cloth because he does not want anyone to think he is foolish.'],
            exp: 'The emperor would rather pretend than admit he sees nothing, so his image matters more to him than the truth.',
            neu: ['The emperor lives in a grand palace.', 'A crowd lines the street for the parade.'],
            close: 'The emperor’s worry about looking foolish makes him look more foolish than ever.' },
        { tale: 'Cinderella', claim: 'Cinderella stays kind even when she is treated badly.',
            ev: ['Cinderella does the hardest chores in the house without complaining.', 'At the end, she forgives her stepsisters.'],
            exp: 'Many people would become bitter, but Cinderella keeps her gentle heart, which shows real kindness.',
            neu: ['The prince holds a ball at the palace.', 'The clock strikes twelve.'],
            close: 'Cinderella’s kindness is stronger than the cruelty around her.' },
        { tale: 'Hansel and Gretel', claim: 'Hansel and Gretel use their wits to survive.',
            ev: ['Hansel drops shiny white pebbles so the children can find their way home.', 'Hansel holds out a thin bone instead of his finger, so the witch thinks he is still too skinny.'],
            exp: 'Hansel and Gretel cannot overpower the danger, so they rely on clever tricks like the pebbles and the bone to stay alive.',
            neu: ['The children live near a large forest.', 'The witch’s house is made of bread, cake and candy.'],
            close: 'Brains, not strength, carry Hansel and Gretel home.' },
    ];
    const tagC = c => 'tale-' + c.claim.slice(0, 24);
    const LC = /^(The|He|She|They|When|Before|All|Even|In|At|Nobody|Later|It|His|Her|By)\b/;
    const lc = s => LC.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s;

    // ── Character traits: [evidence, trait, wrong traits] ──
    const TRAITS = [
        ['Ivy gives half of her lunch to a new student who forgot hers.', 'generous', ['selfish', 'lazy', 'timid']],
        ['Marco practices his piano piece every day for two months until he can play it perfectly.', 'determined', ['careless', 'lazy', 'impatient']],
        ['Even though her knees are shaking, Lena walks onto the stage and sings her solo.', 'brave', ['cowardly', 'lazy', 'rude']],
        ['Tomas finds a wallet on the bus and hands it to the driver right away.', 'honest', ['greedy', 'sly', 'careless']],
        ['The fox tells the crow her voice is lovely just so she will drop her cheese.', 'sly', ['honest', 'generous', 'shy']],
        ['The grasshopper sings all summer instead of storing food for winter.', 'lazy', ['hard-working', 'responsible', 'patient']],
        ['The ants carry grain all summer so they will have food in winter.', 'hard-working', ['lazy', 'careless', 'greedy']],
        ['Goldilocks walks into a house that is not hers and eats the bears’ porridge.', 'rude', ['polite', 'timid', 'generous']],
        ['Priya waits calmly for twenty minutes while her little brother ties his shoes by himself.', 'patient', ['impatient', 'rude', 'lazy']],
        ['Jamal checks the oven every minute and asks, “Is it done yet?” over and over.', 'impatient', ['patient', 'calm', 'lazy']],
        ['Grandpa Joe tells jokes even on rainy days and always whistles while he works.', 'cheerful', ['grumpy', 'gloomy', 'rude']],
        ['Mrs. Pike frowns at everyone and grumbles whenever children laugh near her fence.', 'grumpy', ['cheerful', 'friendly', 'generous']],
        ['Sofia feeds her neighbor’s cat every day while the neighbor is away, just as she promised.', 'responsible', ['careless', 'forgetful', 'lazy']],
        ['Ben leaves his new bike out in the rain and loses his jacket twice in one week.', 'careless', ['careful', 'responsible', 'tidy']],
        ['The king wants more and more gold, even after his whole palace is full of it.', 'greedy', ['generous', 'humble', 'shy']],
        ['After she wins the spelling bee, Ana thanks her teacher and says the other spellers did well too.', 'humble', ['boastful', 'rude', 'jealous']],
        ['Kai tells everyone he meets that he is the fastest runner in the whole school.', 'boastful', ['humble', 'shy', 'quiet']],
        ['Rosa hides behind her mother and whispers when the new neighbors say hello.', 'shy', ['bold', 'rude', 'boastful']],
        ['Leo has so many questions about the old map that he reads every library book about it.', 'curious', ['bored', 'careless', 'lazy']],
        ['Nora stays by her friend’s side even when the other kids laugh at him.', 'loyal', ['disloyal', 'jealous', 'selfish']],
        ['When her sister gets a new bike, Maya stomps off and says it is not fair.', 'jealous', ['generous', 'kind', 'patient']],
        ['The little red hen plants the wheat, cuts it and bakes the bread all by herself.', 'hard-working', ['lazy', 'careless', 'greedy']],
        ['The third little pig takes the time to build his house out of strong bricks.', 'wise', ['foolish', 'lazy', 'careless']],
        ['The first little pig throws together a straw house as fast as he can so he can go play.', 'careless', ['wise', 'hard-working', 'patient']],
        ['The mouse chews through the hunter’s net to set the lion free.', 'helpful', ['selfish', 'lazy', 'cruel']],
        ['The shepherd boy shouts “Wolf!” again and again when there is no wolf at all.', 'dishonest', ['honest', 'responsible', 'shy']],
        ['Ella shares her umbrella with a stranger at the bus stop.', 'kind', ['selfish', 'rude', 'grumpy']],
        ['Owen tastes every new fruit at the market, even the spiky one nobody else will try.', 'adventurous', ['timid', 'lazy', 'grumpy']],
        ['Zoe says sorry right away after she bumps into a classmate.', 'polite', ['rude', 'boastful', 'careless']],
        ['Dev keeps trying to build his robot even after it falls apart six times.', 'determined', ['lazy', 'careless', 'timid']],
        ['Hana tells her coach the truth about the broken window, even though she knows she will be in trouble.', 'honest', ['sly', 'selfish', 'careless']],
        ['Aunt Bea gives the vegetables from her garden to every family on the street.', 'generous', ['greedy', 'selfish', 'lazy']],
        ['Luis cannot wait for his turn and grabs the game controller from his cousin.', 'impatient', ['patient', 'generous', 'shy']],
        ['The emperor marches through town in “clothes” he cannot see, because he does not want to look foolish.', 'proud', ['humble', 'shy', 'wise']],
        ['Sam finishes his chores before anyone asks and then helps his little sister with hers.', 'responsible', ['lazy', 'careless', 'selfish']],
        ['Tia jumps into the cold lake first, while everyone else is still dipping in their toes.', 'bold', ['timid', 'shy', 'lazy']],
        ['Mr. Chen sees the new boy eating alone and invites him to sit with his class.', 'kind', ['rude', 'selfish', 'grumpy']],
        ['Rafi keeps all the art markers for himself and will not let anyone else use them.', 'selfish', ['generous', 'kind', 'helpful']],
        ['Mina solves the riddle in seconds by noticing a clue everyone else missed.', 'clever', ['foolish', 'careless', 'lazy']],
    ];

    // ── Short stories to respond to (original). sum: good (no spoiler) / spoil / detail;
    //    trait: who + trait + the detail that shows it + details that do not;
    //    op: an opinion with an example from the story, one with an example NOT in the story, and a plain fact. ──
    const S = [
        { t: 'The Last Pancake', a: 'June Harlow', g: 'realistic fiction', gw: ['fantasy', 'science fiction'],
            p: ['Every Sunday, Dad made a tall stack of pancakes, and every Sunday, Nate and his sister Bea fought over the last one.',
                'This Sunday, Nate had a plan. He woke up early, tiptoed into the kitchen and hid the last pancake under an upside-down bowl. “No one will find it there,” he whispered.',
                'At breakfast, Bea looked at the empty plate and sighed. “I guess there’s no last pancake today,” she said. Then she slid her own plate toward Nate. “You can have my strawberries. I know they’re your favorite.”',
                'Nate’s ears turned hot. He looked at the bowl on the counter. He looked at his sister, who was trying hard to smile.',
                'Nate stood up, lifted the bowl and set the pancake on a plate. He took a knife and cut it right down the middle. “Half for you,” he said, “and half for me.”',
                'Bea grinned. “Since when do you share?”',
                '“Since today,” Nate said. For the first time in months, Sunday breakfast ended without a single argument.'],
            sum: { good: 'Nate hides the last pancake so he will not have to fight his sister for it, but then Bea does something kind that makes him feel guilty.',
                spoil: 'Nate hides the last pancake, but after Bea offers him her strawberries, he cuts the pancake in half and shares it with her.',
                detail: 'Dad makes pancakes, Nate wakes up early, he tiptoes, he finds a bowl, he whispers, Bea sighs, and Nate’s ears turn hot.' },
            trait: { who: 'Bea', t: 'generous', good: 'She slides her own plate toward Nate and offers him her strawberries.', bad: ['She looks at the empty plate and sighs.', 'She grins and asks a question.', 'She fights with Nate over the last pancake every Sunday.'] },
            op: { good: 'The story feels true to life; for example, Nate and Bea fight over the last pancake just like real brothers and sisters do.',
                fake: 'The story is exciting; for example, Nate has to escape from a burning kitchen.', fact: 'Every Sunday, Dad makes a tall stack of pancakes.' },
            review: '“The Last Pancake” by June Harlow is a realistic story about a brother and sister. Nate hides the last Sunday pancake so he will not have to fight Bea for it, but Bea’s kindness makes him think twice. I liked how real the characters feel; for example, Nate’s ears turn hot when he feels guilty, which is exactly how guilt feels. I recommend this story to anyone who has ever argued with a brother or sister.' },
        { t: 'The Whispering Map', a: 'Tobias Wren', g: 'fantasy', gw: ['realistic fiction', 'historical fiction'],
            p: ['Lucy found the map folded inside an old library book. It was drawn in silver ink, and when she unfolded it, it cleared its throat.',
                '“Finally,” the map whispered. “I have been stuck in that book for fifty years. Take me to the Crooked Oak before the moon is full, or my treasure will vanish forever.”',
                'Lucy wasn’t sure maps were supposed to talk, but she was sure she wanted to see treasure. That night, she packed a flashlight and an apple and followed the map’s directions into the woods behind her house.',
                '“Left at the mossy rock,” the map said. “No, your other left.” Lucy rolled her eyes and turned around.',
                'The trail grew darker. An owl hooted, and Lucy’s flashlight flickered. “Are you sure this is the way?” she asked.',
                '“Trust me,” said the map. “Maps are never wrong.” Then it paused. “Well, almost never.”',
                'At last, Lucy saw a tree bent like a question mark. Something under its roots was glowing.'],
            sum: { good: 'Lucy finds a talking map that begs her to take it to the Crooked Oak before the moon is full, so she sets off into the dark woods to look for its treasure.',
                spoil: 'Lucy finds a talking map, follows it into the woods, and finally reaches the Crooked Oak, where something is glowing under the roots.',
                detail: 'Lucy finds a map in silver ink, it clears its throat, she packs a flashlight and an apple, she turns at a mossy rock, an owl hoots, and her flashlight flickers.' },
            trait: { who: 'Lucy', t: 'adventurous', good: 'She packs a flashlight and heads into the dark woods at night to look for treasure.', bad: ['She rolls her eyes at the map.', 'She found the map inside a library book.', 'She asks the map if it is sure about the way.'] },
            op: { good: 'The map is a funny character; for example, it tells Lucy to turn “your other left” and then admits maps are “almost never” wrong.',
                fake: 'The story is funny; for example, the map sings a song about pirates.', fact: 'Lucy finds the map inside an old library book.' },
            review: '“The Whispering Map” by Tobias Wren is a fantasy about a girl and a magical talking map. Lucy finds a map that begs her to take it to the Crooked Oak before its treasure vanishes, so she follows it into the dark woods. The best part is the bossy map; for example, it tells Lucy to turn “your other left.” I recommend it to readers who like magic, treasure hunts and a few laughs.' },
        { t: 'Who Took Mr. Whiskers?', a: 'Alma Reyes', g: 'mystery', gw: ['science fiction', 'fantasy'],
            p: ['On Monday morning, Mr. Whiskers, the class hamster, was gone. His cage door was open, and a trail of sunflower seeds led across the floor.',
                '“Someone took him!” cried Jayden.',
                'Priya knelt down and studied the trail. The seeds didn’t lead to the classroom door. They led to the bookshelf in the reading corner. She also noticed something strange: the latch on the cage was bent, as if it had been pushed from the inside.',
                '“Nobody took him,” Priya said slowly. “I think he let himself out.”',
                'The class laughed, but Ms. Bell nodded. “Hamsters can be clever escape artists,” she said. “Keep looking, Detective Priya.”',
                'Priya followed the seeds to the bottom shelf. Behind a row of dictionaries, she heard a tiny crunching sound. She moved the books one by one.',
                'There, curled up in a nest of shredded paper, was Mr. Whiskers, his cheeks stuffed so full that he looked like a fuzzy balloon.'],
            sum: { good: 'When the class hamster disappears, Priya studies the clues and becomes sure that nobody stole him, so she sets out to prove it.',
                spoil: 'When the class hamster disappears, Priya follows a trail of seeds and finds him hiding behind the dictionaries with his cheeks full.',
                detail: 'It is Monday, the cage is open, Jayden cries out, Priya kneels, the seeds go to the reading corner, the class laughs, and Ms. Bell nods.' },
            trait: { who: 'Priya', t: 'observant', good: 'She notices that the cage latch is bent as if it was pushed from the inside.', bad: ['She kneels down on the floor.', 'She laughs with the class.', 'She is in Ms. Bell’s class.'] },
            op: { good: 'The clues are fun to follow; for example, the bent latch is a clue that I could have spotted myself.',
                fake: 'The mystery is exciting; for example, a police dog sniffs out the hamster.', fact: 'Mr. Whiskers is the class hamster.' },
            review: '“Who Took Mr. Whiskers?” by Alma Reyes is a short mystery set in a classroom. When the class hamster vanishes, Priya studies the clues and decides that nobody stole him at all. I enjoyed the fair clues; for example, I noticed the bent cage latch right along with Priya. I recommend this story to animal lovers and new mystery fans.' },
        { t: 'Signal from Station Nine', a: 'Kira Vance', g: 'science fiction', gw: ['historical fiction', 'fantasy'],
            p: ['In the year 2240, Rafi lived with his parents at Station Nine, a research base on the moon. His job was easy: check the radio every evening and report any messages from Earth.',
                'One evening, the radio crackled with a message that did not come from Earth. It was a pattern of beeps: three short, three long, three short.',
                'Rafi frowned. He had learned that pattern in his space-safety class. It was SOS, a call for help.',
                'He checked the signal map. The beeps were coming from the dark side of the moon, where Rover Seven had been exploring a crater. The rover’s crew had not checked in for two hours.',
                'Rafi’s hands shook, but he pressed the alarm button anyway. Lights flashed through the station, and his mother’s voice came over the speaker: “Rescue team, suit up!”',
                'Rafi sat by the radio all night, listening to every crackle and beep. He was too worried to sleep, and too stubborn to leave his post.'],
            sum: { good: 'While checking the radio at a moon base in 2240, Rafi hears an SOS from a missing rover crew and has to decide what to do.',
                spoil: 'Rafi hears an SOS, sounds the alarm, and the rescue team sets out while he waits by the radio all night.',
                detail: 'It is 2240, Rafi lives at Station Nine, he checks the radio, it crackles, he frowns, he checks a map, his hands shake, and lights flash.' },
            trait: { who: 'Rafi', t: 'responsible', good: 'Even though his hands shake, he presses the alarm and then stays at his post all night.', bad: ['He lives on the moon with his parents.', 'He frowns when the radio crackles.', 'He took a space-safety class.'] },
            op: { good: 'The story is full of suspense; for example, the rover crew has been silent for two hours, and I worried about them right along with Rafi.',
                fake: 'The story is full of action; for example, Rafi fights a space alien with a laser.', fact: 'Rafi lives at a research base on the moon.' },
            review: '“Signal from Station Nine” by Kira Vance is a science fiction story set on the moon in 2240. While checking the base radio, Rafi hears an SOS from a crew that has gone silent, and he has to act fast. The story is suspenseful; for example, I held my breath when the signal map showed the beeps coming from the dark side of the moon. I recommend it to readers who love space and stories about kids who keep their cool.' },
        { t: 'A Penny for the Fair', a: 'Ruth Calloway', g: 'historical fiction', gw: ['science fiction', 'fantasy'],
            p: ['In the summer of 1934, money was hard to find in Pine Hollow. Many fathers had lost their jobs, and Clara’s family counted every penny.',
                'So when the county fair came to town, Clara didn’t even ask to go. A ticket cost ten cents, and ten cents could buy a loaf of bread.',
                'But Clara had an idea. She picked blackberries along the railroad tracks every morning, filling an old tin pail until her fingers were purple. Then she sold the berries door to door, two cents a cup.',
                'By Friday, she had twelve cents in a knotted handkerchief. She walked to the fair gate, then stopped. Her little brother, Joe, was standing outside the fence, staring at the Ferris wheel.',
                'Clara looked at the twelve cents. She looked at Joe’s dusty bare feet.',
                'She untied the handkerchief.'],
            sum: { good: 'In 1934, when money is scarce, Clara picks and sells blackberries to earn a ticket to the county fair, but then she sees her little brother outside the fence.',
                spoil: 'Clara earns twelve cents selling blackberries, but when she sees her little brother outside the fence, she gives up her own plans for him.',
                detail: 'It is 1934, fathers lost jobs, tickets cost ten cents, Clara picks berries by the tracks, her fingers turn purple, and she knots a handkerchief.' },
            trait: { who: 'Clara', t: 'hard-working', good: 'She picks blackberries every morning and sells them door to door, two cents a cup.', bad: ['She lives in a town called Pine Hollow.', 'She walks to the fair gate and stops.', 'She looks at her brother’s bare feet.'] },
            op: { good: 'The story taught me about life long ago; for example, a fair ticket cost ten cents, which was the price of a loaf of bread.',
                fake: 'The story is educational; for example, it explains how the first cars were built.', fact: 'The county fair comes to Pine Hollow.' },
            review: '“A Penny for the Fair” by Ruth Calloway is historical fiction set in 1934. Clara picks and sells blackberries to earn a fair ticket, but a surprise at the gate gives her a hard choice. I found the story moving; for example, the detail about Clara’s purple fingers showed me how hard she worked. I recommend it to readers who like history and stories about family.' },
        { t: 'The Goalie Who Couldn’t Catch', a: 'Diego Marín', g: 'realistic fiction', gw: ['fantasy', 'science fiction'],
            p: ['Ava had been the goalie for the Lightning for exactly one week, and she had not stopped a single ball.',
                'At practice, the balls slipped through her gloves, bounced off her knees and rolled between her feet. Her teammates groaned. “Maybe someone else should try,” said Marcus.',
                'That night, Ava’s older cousin, Lupe, came over. Lupe had played goalie in high school. She watched Ava dive and miss in the backyard.',
                '“You’re closing your eyes,” Lupe said. “Every time the ball comes, you blink.”',
                'Ava hadn’t even noticed. For the next week, she practiced every evening with Lupe. At first, Lupe tossed the ball gently. Then a little harder. Then harder still. Ava kept her eyes open, even when she wanted to squeeze them shut.',
                'On Saturday, the Lightning played the Hornets, the best team in the league. In the first minute, a Hornet came racing toward the goal.'],
            sum: { good: 'Ava is the new goalie for her soccer team, but she cannot stop a single ball until her cousin spots the problem and helps her practice before a big game.',
                spoil: 'Ava cannot stop a ball until her cousin teaches her to keep her eyes open, and then she makes a great save against the best team in the league.',
                detail: 'Ava is goalie for a week, balls slip, they bounce off her knees, Marcus talks, Lupe comes over, Lupe played in high school, and Ava dives in the backyard.' },
            trait: { who: 'Ava', t: 'determined', good: 'She practices every evening for a week and keeps her eyes open even when she wants to shut them.', bad: ['She is the goalie for a team called the Lightning.', 'Her teammates groan at practice.', 'Her cousin played goalie in high school.'] },
            op: { good: 'The ending of the story is exciting; for example, it stops right as a Hornet races toward the goal, so I had to imagine what happened.',
                fake: 'The story is exciting; for example, Ava scores three goals in the championship game.', fact: 'Ava plays goalie for the Lightning.' },
            review: '“The Goalie Who Couldn’t Catch” by Diego Marín is a realistic sports story. Ava cannot stop a single ball as her team’s new goalie, so her cousin helps her figure out what is wrong before a big game. I liked that the advice was real; for example, Lupe notices that Ava blinks every time the ball comes. I recommend it to anyone who plays a sport or is learning something hard.' },
        { t: 'The Dragon’s Sneeze', a: 'Holly Park', g: 'fantasy', gw: ['realistic fiction', 'historical fiction'],
            p: ['High in the Misty Mountains lived a dragon named Bramble, who had a terrible problem. Whenever he sneezed, he set something on fire.',
                'In spring, when the flowers bloomed, Bramble sneezed all day long. He burned down three trees, a haystack and, once, the mayor’s hat.',
                'The villagers grew angry. “That dragon is dangerous,” they said. “He must leave the mountain!”',
                'Bramble felt awful. He didn’t mean to burn anything. He covered his nose with his wing and flew to the cave of Old Mother Moss, the wisest healer in the land.',
                'Mother Moss listened, then mixed a tea of honey, mint and something that smelled like old socks. “Drink this every morning,” she said, “and stay away from the daisy fields.”',
                'Bramble drank the tea, though it tasted worse than it smelled. Then he had an idea. If his sneezes could start fires, maybe they could also be useful.',
                'That winter, the village ran out of firewood.'],
            sum: { good: 'Bramble the dragon sets things on fire every time he sneezes, and when the angry villagers want him gone, he looks for a cure and a way to make things right.',
                spoil: 'Bramble the dragon sneezes fire, but after he gets a cure from a healer, he uses his fiery sneezes to help the village through a winter without firewood.',
                detail: 'Bramble lives in the Misty Mountains, burns three trees and a haystack and a hat, covers his nose, flies to a cave, and drinks a tea of honey and mint.' },
            trait: { who: 'Bramble', t: 'responsible', good: 'He feels awful about the fires and flies off to find a cure.', bad: ['He lives high in the Misty Mountains.', 'He sneezes all day long in spring.', 'He drinks the tea every morning.'] },
            op: { good: 'The story is funny; for example, one of Bramble’s sneezes burns up the mayor’s hat.',
                fake: 'The story is funny; for example, Bramble sneezes so hard that he flies to the moon.', fact: 'Bramble lives in the Misty Mountains.' },
            review: '“The Dragon’s Sneeze” by Holly Park is a funny fantasy about a dragon with a fiery problem. Every time Bramble sneezes, something catches fire, so the villagers want him gone and he sets out to make things right. The silly details are the best part; for example, the healer’s tea smells like old socks. I recommend it to younger readers who like dragons and happy endings.' },
        { t: 'The Missing Library Book', a: 'Grace Okafor', g: 'mystery', gw: ['science fiction', 'fantasy'],
            p: ['The school library had one rule that Mr. Patel took very seriously: every book comes back. So when a book about volcanoes went missing for three weeks, he asked Mia and Theo to investigate.',
                'The library computer said the last person to check it out was Ellie Brooks in Room 12. But Ellie said she had returned it. “I put it in the return box on Friday,” she insisted.',
                'Mia checked the return box. It was empty. Theo checked the cart where books waited to be put back on the shelves. No volcano book.',
                'Then Mia noticed something. The return box had a long crack along the bottom, just wide enough for a thin book to slip through.',
                '“Theo,” she said, “help me move this box.”',
                'Together they slid the heavy wooden box away from the wall. Dust bunnies rolled out. So did a pencil, two bookmarks and, at the very back, a thin book with a volcano on the cover.'],
            sum: { good: 'A library book about volcanoes has been missing for three weeks, and Mia and Theo must figure out whether the last borrower is telling the truth.',
                spoil: 'Mia and Theo discover that the missing volcano book slipped through a crack in the return box, so the borrower was telling the truth.',
                detail: 'Mr. Patel has a rule, the computer names Ellie Brooks, she is in Room 12, the box is empty, the cart is checked, and dust bunnies roll out.' },
            trait: { who: 'Mia', t: 'observant', good: 'She notices a thin crack along the bottom of the return box.', bad: ['She checks out books from the library.', 'She works with Theo.', 'She talks to Mr. Patel.'] },
            op: { good: 'The story has a clever clue; for example, a crack in the return box made me think about where the book could have gone.',
                fake: 'The story is spooky; for example, a ghost hides books in the library at night.', fact: 'Mr. Patel works in the school library.' },
            review: '“The Missing Library Book” by Grace Okafor is a school mystery. When a volcano book goes missing for three weeks, Mia and Theo have to find out whether the last borrower is telling the truth. I liked how the detectives check one place at a time; for example, they search the return box and then the book cart. I recommend it to readers who enjoy short mysteries they can solve themselves.' },
        { t: 'Moon Garden', a: 'Ayesha Malik', g: 'science fiction', gw: ['historical fiction', 'fantasy'],
            p: ['Every child at Luna Base had one chore that mattered more than any other: tending the dome garden. Without the garden, there would be no fresh air and no fresh food.',
                'Ten-year-old Kiri was in charge of the tomato row. She loved checking the plants under the bright grow-lights and watching the tiny green tomatoes swell.',
                'One morning, the leaves on her plants were curling and yellow. Kiri checked the water tubes. They were fine. She checked the lights. They were fine too.',
                'Then she read the screen on the soil sensor. The soil was missing something called nitrogen, a nutrient plants need to make healthy green leaves.',
                'Kiri remembered a lesson from Earth science: some plants, like beans, put nitrogen back into the soil. She ran to the seed bank and found a packet of bean seeds.',
                '“It could take weeks,” the base gardener warned. Kiri knelt down and pushed the first seed into the soil anyway.'],
            sum: { good: 'On a moon base where the garden gives everyone air and food, Kiri finds her tomato plants turning yellow and has to work out what is wrong.',
                spoil: 'Kiri’s tomato plants turn yellow until she finds out the soil needs nitrogen and plants beans, which save her row of tomatoes.',
                detail: 'Kiri lives at Luna Base, the garden is in a dome, she checks the grow-lights, she checks tubes, she checks lights again, and she runs to the seed bank.' },
            trait: { who: 'Kiri', t: 'resourceful', good: 'She remembers that beans put nitrogen back into soil and goes to find bean seeds.', bad: ['She is ten years old.', 'She lives at Luna Base.', 'She likes watching tomatoes grow.'] },
            op: { good: 'The science in the story feels real; for example, Kiri uses a soil sensor and learns that plants need nitrogen.',
                fake: 'The science is cool; for example, Kiri builds a rocket out of tomato cans.', fact: 'Kiri is in charge of the tomato row.' },
            review: '“Moon Garden” by Ayesha Malik is a science fiction story about a garden on the moon. When Kiri’s tomato plants turn yellow, she has to figure out what is wrong, because the base depends on its garden. I liked that the science is real; for example, the soil sensor shows that the plants need nitrogen. I recommend it to readers who love space, plants or solving problems.' },
        { t: 'The Ice Wagon', a: 'Samuel Brooks', g: 'historical fiction', gw: ['science fiction', 'fantasy'],
            p: ['In 1910, before most families had refrigerators, the ice wagon came down Maple Street every Tuesday. Eight-year-old Walter waited for it on the front steps.',
                'The iceman, Mr. Lund, drove two gray horses and wore a leather apron. He chipped big blocks of ice with a pick and carried them into each house with giant tongs. The ice went into an icebox to keep the milk and butter cold.',
                'On hot days, Mr. Lund tossed the leftover ice chips to the children. Walter thought it was the best treat in the world.',
                'One Tuesday, the wagon did not come. Walter waited all morning. At noon, he saw Mr. Lund walking slowly up the street, leading only one horse.',
                '“Daisy is lame,” Mr. Lund said, rubbing his sore shoulder. “I can’t pull the whole route with one horse.”',
                'Walter looked at his wagon, the red one he used for hauling firewood. Then he ran to get his friends.'],
            sum: { good: 'In 1910, Walter loves Tuesdays when the ice wagon comes, but one week the iceman arrives without his wagon because one of his horses is hurt.',
                spoil: 'When the iceman’s horse is hurt, Walter and his friends use their own wagons to help deliver the ice on Maple Street.',
                detail: 'It is 1910, the wagon comes Tuesdays, Walter waits on the steps, Mr. Lund wears an apron, he uses a pick and tongs, and Daisy is gray.' },
            trait: { who: 'Walter', t: 'helpful', good: 'He looks at his red wagon and runs to get his friends when Mr. Lund needs help.', bad: ['He waits on the front steps every Tuesday.', 'He thinks ice chips are a great treat.', 'He lives on Maple Street.'] },
            op: { good: 'The story taught me about the past; for example, families kept food cold in an icebox with ice delivered by horse and wagon.',
                fake: 'The story teaches about the past; for example, it describes the first trip to the moon.', fact: 'The ice wagon comes every Tuesday.' },
            review: '“The Ice Wagon” by Samuel Brooks is historical fiction set in 1910. Walter loves the weekly visits from the ice wagon, but one Tuesday the iceman shows up on foot with a hurt horse. I liked learning about life before refrigerators; for example, ice was chipped from big blocks and carried in with tongs. I recommend it to readers who like history and stories about helping neighbors.' },
        { t: 'The Bake Sale Disaster', a: 'Nina Torres', g: 'realistic fiction', gw: ['fantasy', 'historical fiction'],
            p: ['The fourth-grade bake sale was in one hour, and Leo had promised to bring three dozen cookies.',
                'He had read the recipe carefully. He had measured the flour, cracked the eggs and set the timer. But when he pulled the first tray out of the oven, the cookies were as flat as pancakes and tasted like the ocean.',
                'Leo checked the jar he had used. It said SALT, not SUGAR.',
                '“Oh no,” he groaned. There was no time to bake another batch, and the store did not open until noon.',
                'His older sister, Gabi, leaned on the counter. “So the cookies are a disaster,” she said. “What else do you have?”',
                'Leo opened the cupboard. He found a box of cereal, a bag of marshmallows and half a jar of peanut butter. Slowly, a smile spread across his face.',
                '“Gabi,” he said, “do we still have that big mixing bowl?”'],
            sum: { good: 'An hour before the class bake sale, Leo discovers that he used salt instead of sugar in his cookies and has to come up with a new plan fast.',
                spoil: 'Leo ruins his cookies by using salt instead of sugar, so he makes marshmallow cereal treats in a big bowl and saves the bake sale.',
                detail: 'The sale is in an hour, Leo reads the recipe, measures the flour, cracks eggs, sets a timer, the cookies are flat, and the store opens at noon.' },
            trait: { who: 'Leo', t: 'creative', good: 'When the cookies are ruined, he looks in the cupboard and thinks of something new to make.', bad: ['He promised to bring three dozen cookies.', 'He groans when he sees the jar.', 'He has an older sister named Gabi.'] },
            op: { good: 'The problem is funny and easy to imagine; for example, Leo’s cookies come out “as flat as pancakes” and taste “like the ocean.”',
                fake: 'The story is funny; for example, the oven explodes and covers the kitchen in frosting.', fact: 'Leo promised to bring three dozen cookies.' },
            review: '“The Bake Sale Disaster” by Nina Torres is a funny realistic story. An hour before the class bake sale, Leo discovers that he used salt instead of sugar, and he has to think fast. The descriptions made me laugh; for example, the cookies taste “like the ocean.” I recommend it to anyone who has ever had a plan go wrong at the last minute.' },
        { t: 'Shadow and the Storm', a: 'Elena Ruiz', g: 'realistic fiction', gw: ['fantasy', 'science fiction'],
            p: ['Shadow was the shyest horse at Hilltop Farm. He stood alone in the corner of the pasture, and if anyone came near, he trotted away.',
                'Everyone gave up on him except Grace. Every afternoon after school, she sat on the fence and read her library book out loud. She never tried to touch Shadow. She just read.',
                'After two weeks, Shadow stopped trotting away. After three weeks, he came close enough to sniff her shoe. Grace kept reading.',
                'Then one evening, a thunderstorm rolled over the hills. Lightning cracked, and the other horses ran into the barn. But Shadow froze in the middle of the field, shaking.',
                'Grace’s mother called her inside. Grace looked at the trembling horse, then at the barn.',
                '“Just one minute,” she called back. She climbed the fence, walked slowly into the rain and started to talk to Shadow in her calm reading voice.'],
            sum: { good: 'Grace slowly earns the trust of a shy horse by reading to him every day, and then a thunderstorm leaves him frozen with fear in the middle of the field.',
                spoil: 'Grace earns a shy horse’s trust by reading to him, and during a storm she walks out and calmly leads the frightened horse into the barn.',
                detail: 'Shadow lives at Hilltop Farm, he stands in a corner, Grace sits on a fence, two weeks pass, he sniffs her shoe, three weeks pass, and lightning cracks.' },
            trait: { who: 'Grace', t: 'patient', good: 'She reads aloud to Shadow every afternoon for weeks without ever trying to touch him.', bad: ['She goes to school in the daytime.', 'Her mother calls her inside.', 'She reads a library book.'] },
            op: { good: 'The story is moving; for example, Shadow slowly comes close enough to sniff Grace’s shoe after weeks of her reading.',
                fake: 'The story is moving; for example, Grace and Shadow win a big race at the end.', fact: 'Shadow lives at Hilltop Farm.' },
            review: '“Shadow and the Storm” by Elena Ruiz is a realistic story about a girl and a shy horse. Grace earns Shadow’s trust by reading to him every afternoon, but a sudden thunderstorm tests that trust. I loved how slowly the friendship grows; for example, after three weeks Shadow comes close enough to sniff her shoe. I recommend it to horse lovers and anyone who has ever had to be patient.' },
    ];

    // ── Shared text ──
    const PARTS = ['opener (title, author, kind of book)', 'summary (what the story is about)', 'opinion (what the reviewer thinks and why)', 'recommendation (who should read it)'];
    const GENERIC = ['I liked this part of the book a lot.', 'It is a really, really good book.', 'Everybody should read it because it is great.', 'My friend said it was good, too.', 'This was the best part of the whole thing.', 'I think it is good because I liked it.'];
    const SPOIL_OK = ['safe — it does not give away the ending', 'spoiler — it gives away the ending'];
    const CEE = ['claim', 'evidence', 'explanation'];
    const REVIEW_ORG = `<table class="la-organizer"><tr><th>Opener: title, author, kind of story</th><td></td></tr>
        <tr><th>Summary: who, wants, but… (stop before the ending)</th><td></td></tr>
        <tr><th>Opinion + an example from the story</th><td></td></tr>
        <tr><th>Recommendation: who would enjoy it?</th><td></td></tr></table>`;
    const CLAIM_ORG = `<table class="la-organizer"><tr><th>Claim</th><td></td></tr>
        <tr><th>Evidence 1 (what a character says or does)</th><td></td></tr><tr><th>Explain: how does it prove the claim?</th><td></td></tr>
        <tr><th>Evidence 2</th><td></td></tr><tr><th>Closing</th><td></td></tr></table>`;
    const storyHTML = s => `<p><i>by ${s.a}</i></p>` + s.p.map((x, i) => `<p><span class="pn">${i + 1}</span> ${x}</p>`).join('');

    LA.register({
        course: 'writing',
        id: 17,
        goals: [
            'Tell a book <b>report</b> from a book <b>review</b>, and name the four parts of a review: <b>opener, summary, opinion, recommendation</b>.',
            'Summarize a story in the <b>present tense</b> and stop before the ending — <b>no spoilers</b>.',
            'Write titles correctly: <u>underline</u> (or <i>italicize</i>) books, put “quotation marks” around chapters, stories and poems, and capitalize the important words.',
            'Back every opinion with a <b>reason</b> and an <b>example from the book</b>, using exact opinion words instead of <i>good</i>.',
            'Prove a <b>claim</b> about a character with <b>evidence</b> from the story and an <b>explanation</b> of how it proves the claim.',
        ],
        reminder: 'Review = Opener (title, author, kind) · Summary (present tense, NO ending) · Opinion + reason + example from the book · Recommendation (who will like it). Underline book titles; “quote” chapter, story and poem titles. Claim → Evidence → Explain.',
        tutorial: [
            {
                h: 'Report or review?',
                html: `<p>When you write about a book, you can <b>report</b> on it or <b>review</b> it. Both tell what the book is about.
                    A review goes one big step further: it <b>judges</b> the book and tells other readers whether to read it.</p>
                    <table><tr><th></th><th>Book report</th><th>Book review</th></tr>
                    <tr><td>Tells the title, author and kind of book</td><td>✅</td><td>✅</td></tr>
                    <tr><td>Tells what the book is about</td><td>✅ (often the whole story)</td><td>✅ (just the beginning and the problem)</td></tr>
                    <tr><td>Gives the writer’s opinion</td><td>sometimes, at the end</td><td>✅ with reasons and examples</td></tr>
                    <tr><td>Tells who should read it</td><td>—</td><td>✅</td></tr></table>
                    <div class="la-key">A review is an <b>opinion piece</b> about a book. Your job is to help a reader decide: <i>Should I read this?</i></div>
                    <p>Reviews are everywhere: on the back of books, on library websites, in newspapers, and on the shelf cards in a bookstore.
                    Kinds of books you might review include <b>realistic fiction</b>, <b>fantasy</b>, <b>mystery</b>, <b>adventure</b>,
                    <b>historical fiction</b>, <b>science fiction</b>, <b>graphic novels</b>, <b>biographies</b> and <b>nonfiction</b>.</p>`,
            },
            {
                h: 'The four parts of a review',
                html: `<p>A good review has four parts. Think <b>O-S-O-R</b>: <b>O</b>pener, <b>S</b>ummary, <b>O</b>pinion, <b>R</b>ecommendation.</p>
                    <table><tr><th>Part</th><th>What it does</th></tr>
                    <tr><td><span class="hl1">1. Opener</span></td><td>Names the <b>title</b>, the <b>author</b> and the <b>kind of book</b>, with a hook.</td></tr>
                    <tr><td><span class="hl2">2. Summary</span></td><td>Tells who the story is about, what they want, and the problem — but <b>not the ending</b>.</td></tr>
                    <tr><td><span class="hl3">3. Opinion</span></td><td>Says what you think, with two or three <b>reasons</b>, each with an <b>example from the book</b>.</td></tr>
                    <tr><td><span class="hl4">4. Recommendation</span></td><td>Tells <b>who</b> would enjoy the book (and maybe gives a rating).</td></tr></table>
                    <div class="la-model"><p style="text-indent:2em"><span class="hl1"><u>The Pumpkin Pirates</u> by Nell Avery is a hilarious adventure about a ship that sails on a pond.</span>
                    <span class="hl2">Sam and his little sister build a raft out of a giant pumpkin and want to cross Mill Pond to find a buried treasure. But a family of grumpy geese has other plans for them.</span>
                    <span class="hl3">The best thing about this book is the humor. For example, the geese steal Sam’s map and honk at him every time he tries to take it back. The pictures are great, too; on every page, a tiny frog is wearing a pirate hat.</span>
                    <span class="hl4">I recommend this book to readers who like silly adventures. I give it five stars out of five!</span></p></div>
                    <div class="la-tip">Use frames to get started: <i>If you like ___, you will enjoy ___.</i> · <i>The best part is when ___.</i> · <i>I recommend this book to readers who ___.</i></div>`,
            },
            {
                h: 'Summarize without spoiling',
                html: `<p>The summary is short — two or three sentences. Use <b>Somebody – Wanted – But</b> and then <b>stop</b>.
                    Don’t tell the <i>So</i> and the <i>Then</i> (how it turns out). That would be a <b>spoiler</b>: it spoils the surprise for the next reader.</p>
                    <table><tr><th>Somebody</th><th>Wanted</th><th>But</th><th class="hl2">STOP ✋</th></tr>
                    <tr><td>Ember, a young dragon,</td><td>wants to breathe fire like a real dragon,</td><td>but even a tiny spark scares her.</td><td><i>Can she face her fear?</i></td></tr></table>
                    <p>A great trick is to end the summary with a <b>teaser question</b>: <i>Will Dina find the violin before the curtain goes up?</i></p>
                    <div class="la-rule">Tell a book’s story in the <b>present tense</b>: Malik <b>moves</b> to a new town and <b>sits</b> alone at lunch. (Not <i>moved… sat</i>.)</div>
                    <p>Why present tense? A story happens again every time someone opens the book, so reviewers write about it as if it is happening now.
                    Your <b>own</b> reading experience can still be in the past: <i>I <b>laughed</b> out loud.</i></p>
                    <div class="la-warn"><b>Common mistakes:</b> retelling the <b>whole plot</b> page by page; giving away the <b>ending</b> or the big surprise;
                    and drifting back and forth between past and present (<i>Pepper climbs the mast and yowled</i> ❌).</div>`,
            },
            {
                h: 'Writing titles correctly',
                html: `<p>The title is the first thing in your review, so get it right.</p>
                    <div class="la-cols"><div><h4>Long works: underline or italics</h4><p>Books, magazines, movies<br>
                    Handwritten: <u>Wagon Wheels West</u><br>Typed: <i>Wagon Wheels West</i></p></div>
                    <div><h4>Short works: “quotation marks”</h4><p>Chapters, short stories, poems, songs, articles<br>
                    Chapter 3 is “Crossing the Big River.”</p></div></div>
                    <div class="la-tip">Trick: a <b>big</b> thing (a whole book) gets a <b>line under it</b>; a <b>small</b> thing that lives inside a big thing (a chapter, a poem) gets <b>quotation marks</b> to hug it.</div>
                    <p><b>Capitals in titles:</b> capitalize the <b>first word</b>, the <b>last word</b> and every <b>important word</b> (nouns, verbs, adjectives, pronouns such as <i>Who</i>).
                    Keep these little words lower case when they are in the middle:</p>
                    <div class="la-chips"><span>a</span><span>an</span><span>the</span><span>and</span><span>but</span><span>or</span><span>of</span><span>in</span><span>on</span><span>at</span><span>to</span><span>for</span></div>
                    <table><tr><th>❌ Wrong</th><th>✅ Right</th></tr>
                    <tr><td>The secret of willow pond</td><td>The Secret of Willow Pond</td></tr>
                    <tr><td>The Case Of The Vanishing Violin</td><td>The Case of the Vanishing Violin</td></tr>
                    <tr><td>the dragon who was afraid of sparks</td><td>The Dragon Who Was Afraid of Sparks</td></tr></table>
                    <div class="la-warn"><b>Watch out:</b> a little word at the <b>start</b> of a title is still capitalized: <u>A Ticket to America</u>, <u>The Moonlight Circus</u>.
                    And short verbs such as <i>Is</i> and <i>Was</i> are important words, so they get capitals.</div>`,
            },
            {
                h: 'Opinions that convince: reason + example',
                html: `<p>“I liked it because it was good” tells the reader nothing. A strong opinion has three pieces:</p>
                    <ol><li>An <b>exact opinion word</b> instead of <i>good, bad, nice</i> or <i>fun</i>.</li>
                    <li>A <b>reason</b>: <i>why</i> do you think so?</li>
                    <li>An <b>example from the book</b> that proves your reason.</li></ol>
                    <div class="la-chips"><span>exciting</span><span>hilarious</span><span>suspenseful</span><span>moving</span><span>surprising</span><span>clever</span><span>realistic</span><span>imaginative</span><span>informative</span><span>slow</span><span>confusing</span><span>predictable</span></div>
                    <table><tr><th>Weak</th><th>Strong</th></tr>
                    <tr><td>The book was good.</td><td><span class="hl3">The book is <b>suspenseful</b>.</span> <span class="hl2">For example, when the crew cannot even see the front of their own boat, I held my breath.</span></td></tr>
                    <tr><td>Pepper is nice.</td><td><span class="hl3">Pepper is a <b>funny</b> character.</span> <span class="hl2">She grumbles about the wet deck and keeps stealing the cook’s sardines.</span></td></tr></table>
                    <div class="la-rule">Reason + <b>For example,</b> + something that really happens in the book.</div>
                    <div class="la-tip">Put your <b>most important reason last</b>, so it is the one the reader remembers. And it is fine to be honest: a review can say a part was <i>slow</i> or <i>confusing</i>, as long as you give an example.</div>
                    <div class="la-warn"><b>Common mistakes:</b> a reason with no example; an “example” that is really just the opinion again (<i>It is a really, really good book</i>); and an example that does not match the reason.</div>`,
            },
            {
                h: 'Prove it: claim, evidence, explanation',
                html: `<p>Sometimes a teacher asks a question about a story: <i>Is Jack a hero or a thief? Was the hen right not to share?</i>
                    Answer with a <b>claim paragraph</b>. (This is the grade 5–6 way to write about reading.)</p>
                    <table><tr><th>Part</th><th>What it is</th><th>Example (“The Tortoise and the Hare”)</th></tr>
                    <tr><td><span class="hl1">Claim</span></td><td>Your answer — an idea someone could disagree with</td><td>The hare loses the race because he is too proud.</td></tr>
                    <tr><td><span class="hl2">Evidence</span></td><td>What a character <b>says, does or thinks</b>, or what others say about them</td><td>Before the race, the hare laughs at how slowly the tortoise moves.</td></tr>
                    <tr><td><span class="hl3">Explanation</span></td><td><b>How</b> the evidence proves the claim</td><td>He thinks he is so much better that he does not even need to try.</td></tr></table>
                    <p>Give two pieces of evidence, explain each one, and finish with a closing sentence.</p>
                    <div class="la-key"><b>The quote sandwich.</b> When you use the author’s exact words: <b>introduce</b> them (<i>When the hen asks for help, the animals answer,</i>), give the <b>quote</b>
                    (<i>“Not I.”</i>), then <b>explain</b> it (<i>Nobody is willing to work, so nobody deserves the bread.</i>).</div>
                    <p>To describe a character, choose an exact <b>trait word</b> and back it up with what the character does:</p>
                    <div class="la-chips"><span>brave</span><span>clever</span><span>generous</span><span>stubborn</span><span>patient</span><span>sly</span><span>loyal</span><span>greedy</span><span>humble</span><span>proud</span><span>determined</span><span>careless</span></div>
                    <div class="la-warn"><b>Common mistakes:</b> a claim with no evidence; evidence with no explanation; and evidence that is true but proves something else
                    (<i>A crowd of animals watches the race</i> is true, but it says nothing about the hare’s pride).</div>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li><b>Read</b> the book or story. Jot down a few page numbers or parts you liked (or didn’t).</li>
                    <li><b>Plan</b> with the O-S-O-R chart below.</li>
                    <li><b>Write</b> the opener with the title written correctly.</li>
                    <li><b>Summarize</b> in the present tense, and stop before the ending.</li>
                    <li><b>Give your opinion</b> with exact words, reasons and examples — best reason last.</li>
                    <li><b>Recommend</b>: who would enjoy it?</li></ol>
                    <table class="la-organizer"><tr><th>Opener</th><td><u>Star Seeds</u> by Omar Haddad · science fiction</td></tr>
                    <tr><th>Summary (no ending!)</th><td>Nia lives on a spaceship · the garden starts dying · can they save it?</td></tr>
                    <tr><th>Opinion + examples</th><td>science feels real (soil tests) · teamwork message (little brother’s idea)</td></tr>
                    <tr><th>Recommendation</th><td>readers who like space and experiments</td></tr></table>
                    <div class="la-key"><b>Review checklist:</b> ☐ title (underlined) and author &nbsp; ☐ kind of book &nbsp; ☐ short summary, present tense &nbsp; ☐ no spoilers &nbsp;
                    ☐ exact opinion words &nbsp; ☐ every reason has an example from the book &nbsp; ☐ a recommendation</div>`,
            },
        ],
        summary: [
            { topic: 'Review parts', points: ['O-S-O-R: Opener, Summary, Opinion, Recommendation', 'Opener = title + author + kind of book', 'A review judges; a report only tells'] },
            { topic: 'Summary', points: ['Somebody – Wanted – But… then STOP', 'Present tense: she finds, he hides', 'No spoilers: end with a teaser question'] },
            { topic: 'Titles', points: ['Books: underline (or italics)', 'Chapters, stories, poems: “quotation marks”', 'Capitalize first, last and important words'] },
            { topic: 'Opinion and proof', points: ['Exact word + reason + example from the book', 'Claim → Evidence → Explanation', 'Evidence = what a character says, does or thinks'] },
        ],
        examples: [
            {
                title: 'Which part of the review?', q: 'Which part of a review is this sentence? “I recommend this book to anyone who has ever moved to a new town.”',
                steps: ['The four parts are opener, summary, opinion and recommendation.', 'The sentence does not tell what happens in the story, and it does not judge the book.', 'It tells WHO should read the book.'],
                answer: 'the <b>recommendation</b>',
            },
            {
                title: 'Spoiler check', q: 'Which sentence would spoil a review of <i>Island of the Lost Compass</i>? (A) Kai and June wash up on an island where no one lives. (B) On the tenth day, a fishing boat rescues the sisters. (C) Will anyone see their signal in time?',
                steps: ['A spoiler tells how the problem turns out.', 'A only sets up the problem. C is a teaser question — it makes the reader curious.', 'B tells that the sisters are rescued: that is the ending.'],
                answer: '<b>B</b> is the spoiler.',
            },
            {
                title: 'Fix the title', q: 'Write this book title with correct capital letters: <i>the mystery of the old stone well</i>',
                steps: ['Capitalize the first word: The.', 'Capitalize the important words: Mystery, Old, Stone, Well.', 'Keep the little words of and the lower case because they are in the middle.'],
                answer: 'The Mystery of the Old Stone Well (underlined in handwriting)',
            },
            {
                title: 'Reason + example', q: 'A review of <u>The Pumpkin Pirates</u> says: “The geese are the funniest characters.” Which sentence is an example from the book? (A) It is a really good book. (B) The geese steal Sam’s map and honk at him every time he tries to take it back. (C) Everybody should read it.',
                steps: ['An example must be something that really happens or appears in the book.', 'A and C are just opinions again — no details from the book.', 'B gives a real event from the book (stealing the map, honking) that shows the geese are funny.'],
                answer: '<b>B</b>',
            },
            {
                title: 'Retell in the present tense', q: 'Rewrite in the present tense: “The puppy dug up the garden and rolled in the mud.”',
                steps: ['Find the verbs: dug, rolled.', 'Change each to the present for one puppy: dig → digs, roll → rolls.', 'Keep everything else the same.'],
                answer: 'The puppy digs up the garden and rolls in the mud.',
            },
            {
                title: 'Claim, evidence, explanation', q: 'Claim: “Goldilocks is rude, not just curious.” Which detail proves it? (A) The bears go for a walk while their porridge cools. (B) She eats Baby Bear’s porridge and breaks his chair without asking. (C) There are three bowls and three chairs.',
                steps: ['Evidence must show the claim is true: here, that Goldilocks is rude.', 'A and C are true details, but they are about the bears and their house, not about Goldilocks’s manners.', 'B shows her using other people’s things without asking. Explain: that is rude, not just curious.'],
                answer: '<b>B</b>',
            },
        ],
        practice: [
            {
                id: 'review-part', name: 'Which part of the review?', level: 1,
                directions: 'Each sentence comes from a book review. Which part of the review is it? Circle the letter.',
                gen(rng) {
                    const b = pickFresh(rng, 'B', B);
                    const k = rng.int(0, 3);
                    const r = rng.pick(b.rs);
                    const s = [b.open, rng.pick(b.s), rng.bool() ? b.op : `${r.r} ${r.ex}`, b.rec][k];
                    return {
                        topic: tagB(b),
                        q: `From a review of ${T(b)}: ${q2(s)}`,
                        ans: LA.mc(null, PARTS[k], PARTS, { keepOrder: true }),
                        hint: 'Opener = names the book and author. Summary = tells what happens. Opinion = judges the book. Recommendation = tells who should read it.',
                        sol: ['It names the title, the author and the kind of book: the <b>opener</b>.', 'It tells what happens in the story, without judging it: the <b>summary</b>.', 'It tells what the reviewer thinks of the book: the <b>opinion</b>.', 'It tells who would enjoy the book: the <b>recommendation</b>.'][k],
                    };
                },
            },
            {
                id: 'spoiler-or-safe', name: 'Safe or spoiler?', level: 1,
                directions: 'Could this sentence go in a review, or does it give away the ending? Circle the letter.',
                gen(rng) {
                    const b = pickFresh(rng, 'B', B);
                    const spoil = rng.bool();
                    const s = spoil ? b.end : rng.pick([...b.s, b.tease]);
                    return {
                        topic: tagB(b),
                        q: `A sentence about ${T(b)}: ${q2(s)}`,
                        ans: LA.mc(null, SPOIL_OK[spoil ? 1 : 0], SPOIL_OK, { keepOrder: true }),
                        hint: 'Does the sentence tell how the problem turns out, or who did it, or what the surprise is? That is the ending.',
                        sol: spoil ? 'It tells how the story turns out, so it would spoil the book for the next reader.' : 'It only sets up the characters and the problem (or asks a teaser question). It does not tell how things turn out.',
                    };
                },
            },
            {
                id: 'titles', name: 'Write titles correctly', level: 1,
                directions: 'Follow the directions for each title.',
                gen(rng) {
                    const [low, kind] = rng.pick(TITLES);
                    const right = fixProper(titleCase(low));
                    const quoted = !UNDERLINE.has(kind);
                    const what = kind === 'article' ? 'an article' : LA.an(kind) + ' ' + kind;
                    if (rng.bool()) {
                        const ans = quoted ? `"${right}"` : right;
                        return {
                            q: `Write this ${kind} title with correct capital letters${quoted ? ' and quotation marks' : ''}: <i>${low}</i>`,
                            ans: LA.rewrite(ans, [ans], { lines: 1 }),
                            hint: `Capitalize the first and last words and every important word. Keep a, an, the, and, but, or, of, in, on, at, to, for small in the middle.${quoted ? ` A ${kind} title goes in quotation marks.` : ''}`,
                            sol: `${quoted ? '“' + right + '”' : right}. ${quoted ? `${LA.cap(what)} is a short work, so it goes in quotation marks. ` : `${LA.cap(what)} title is underlined when handwritten (italic when typed). `}${low.split(' ').slice(1, -1).some(w => SMALL.has(w)) ? 'The little middle words stay lower case.' : 'Every word is important, so every word is capitalized.'}`,
                        };
                    }
                    const mark = t => quoted ? `“${t}”` : `<u>${t}</u>`;
                    const other = t => quoted ? `<u>${t}</u>` : `“${t}”`;
                    const wrong = [other(right), mark(fixProper(underCap(low)))];
                    if (overCap(low) !== right) wrong.push(mark(overCap(low)));
                    return {
                        q: `How should you write the title of ${what} in a handwritten review?`,
                        ans: LA.mc(rng, mark(right), wrong, { exact: true }),
                        hint: 'Big works (books, magazines) are underlined. Small works (chapters, poems, short stories, songs, articles) go in quotation marks. Then check the capitals.',
                        sol: `${quoted ? `${LA.cap(what)} is a short work, so it goes in quotation marks` : `${LA.cap(what)} is a long work, so it is underlined`}, and the first, last and important words are capitalized.`,
                    };
                },
            },
            {
                id: 'opinion-word', name: 'Choose the exact opinion word', level: 2,
                directions: 'Choose the opinion word that fits the sentence best. Circle the letter.',
                gen(rng) {
                    const [s, right, wrong] = rng.pick(OPW);
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, right, wrong),
                        hint: 'Read the rest of the sentence. It gives the example that proves the opinion. Which word matches that example?',
                        sol: `The word <b>${right}</b> matches the example in the sentence. The other words say the opposite or do not fit the detail.`,
                    };
                },
            },
            {
                id: 'present-tense', name: 'Tell it in the present tense', level: 2,
                directions: 'Reviewers tell a story in the present tense. Rewrite each sentence in the present tense.',
                gen(rng) {
                    const [past, pres] = rng.pick(TENSE);
                    return {
                        q: past,
                        ans: LA.rewrite(pres, [pres, pres.replace(/’/g, "'")]),
                        hint: 'Find every verb that tells what happened. Change it to tell what happens now: found → finds, hid → hide. Keep all the other words the same.',
                        sol: 'Every verb that told what happened now tells what happens, as if the story is happening right now.',
                    };
                },
            },
            {
                id: 'reason-example', name: 'Back up the reason', level: 2,
                directions: 'Read the reason from a book review. Circle the letter of the sentence that gives an example from the book to support it.',
                gen(rng) {
                    const b = pickFresh(rng, 'B', B);
                    const r = rng.pick(b.rs);
                    const named = x => /\s[A-Z][a-z]+/.test(x.ex.replace(/^For example, /, ''));
                    const o = pickFresh(rng, 'Bo', B, x => x !== b && x.g !== b.g && x.rs.some(named));
                    const oex = o.rs.find(named).ex;
                    return {
                        topic: [tagB(b), tagB(o)],
                        q: `${b.s[0]} A review of ${T(b)} says: <b>${q2(r.r)}</b> Which sentence is an example from the book that supports this reason?`,
                        ans: LA.mc(rng, r.ex, [...rng.sample(GENERIC, 2), oex]),
                        hint: 'An example names something that really happens or appears in THIS book. Saying “it is good” again is not an example.',
                        sol: `${q2(r.ex)} gives a detail from the book that proves the reason. Two choices only repeat an opinion, and one is about a different book.`,
                    };
                },
            },
            {
                id: 'spoiler-check', name: 'Choose the spoiler-free summary', level: 2,
                directions: 'Circle the letter of the best summary for a review: it tells what the book is about but does NOT give away the ending.',
                gen(rng) {
                    const b = pickFresh(rng, 'B', B);
                    const good = `${b.s.join(' ')} ${b.tease}`;
                    return {
                        topic: tagB(b),
                        q: `Which summary is best for a review of ${T(b)}?`,
                        ans: LA.mc(rng, good, [`${b.s.join(' ')} ${b.end}`, `${b.s[0]} ${b.end}`, `${b.op} ${b.rec}`]),
                        hint: 'Two choices tell how the story turns out. One choice is only opinion and does not tell what the book is about at all.',
                        sol: 'The best summary tells who the story is about and the problem, then stops with a teaser question. The others give away the ending or skip the summary.',
                    };
                },
            },
            {
                id: 'trait-evidence', name: 'Name the character trait', level: 2,
                directions: 'Read what the character does. Circle the letter of the trait word that the evidence shows.',
                gen(rng) {
                    const [ev, t, wrong] = rng.pick(TRAITS);
                    return {
                        q: `${ev} Which word best describes this character?`,
                        ans: LA.mc(rng, t, wrong),
                        hint: 'Actions are evidence. Ask: what kind of person would do this?',
                        sol: `The action shows the character is <b>${t}</b>. The other words describe someone who would act very differently.`,
                    };
                },
            },
            {
                id: 'claim-evidence', name: 'Which evidence proves the claim?', level: 2,
                directions: 'Read the claim about a well-known tale. Circle the letter of the story detail that best supports it.',
                gen(rng) {
                    const c = pickFresh(rng, 'C', C);
                    const k = rng.int(0, 1);
                    return {
                        topic: tagC(c),
                        q: `“${c.tale}.” Claim: <b>${c.claim}</b> Which detail from the story best supports this claim?`,
                        ans: LA.mc(rng, c.ev[k], [...c.neu, `I really like the story “${c.tale}.”`]),
                        hint: 'All of the story details are true. Which one shows the claim is right? Look for what a character says, does or thinks.',
                        sol: `${q2(c.ev[k])} shows the claim is true. The other details are true but do not prove it, and an opinion is not evidence.`,
                    };
                },
            },
            {
                id: 'cee-label', name: 'Claim, evidence or explanation?', level: 2,
                directions: 'Read the paragraph about a tale. Is the underlined sentence the claim, evidence or the explanation? Circle the letter.',
                gen(rng) {
                    const c = pickFresh(rng, 'C', C);
                    const sents = [c.claim, c.ev[0], c.ev[1], c.exp];
                    const k = rng.pick([0, 1, 2, 3, 3]);
                    const label = CEE[k === 0 ? 0 : k === 3 ? 2 : 1];
                    return {
                        topic: tagC(c),
                        q: `<p class="la-para" style="margin:4px 0">${sents.map((s, i) => i === k ? `<u>${s}</u>` : s).join(' ')}</p>About “${c.tale}”: which is the underlined sentence?`,
                        ans: LA.mc(null, label, CEE, { keepOrder: true, inline: true }),
                        hint: 'Claim = the writer’s idea someone could argue with. Evidence = something that happens in the story. Explanation = how the evidence proves the idea.',
                        sol: { claim: 'It states the writer’s idea about the story, which someone could disagree with: the <b>claim</b>.', evidence: 'It tells something a character does or says in the story: <b>evidence</b>.', explanation: 'It tells HOW the story details prove the claim: the <b>explanation</b>.' }[label],
                    };
                },
            },
            {
                id: 'order-review', name: 'Put the review in order', level: 3,
                directions: 'The four parts of a short review are mixed up. Write the letters in the right order: opener, summary, opinion, recommendation.',
                gen(rng) {
                    const b = pickFresh(rng, 'B', B);
                    const r = rng.pick(b.rs);
                    const parts = [b.open, `${b.s.join(' ')} ${b.tease}`, `${b.op} ${r.r} ${r.ex}`, b.rec];
                    const order = rng.shuffle([0, 1, 2, 3]);
                    return {
                        topic: tagB(b),
                        q: order.map((p, i) => `<b>${L[i]}</b>. ${parts[p]}`).join('<br>'),
                        ans: LA.seq([0, 1, 2, 3].map(p => L[order.indexOf(p)])),
                        hint: 'Start with the sentence that names the title and author. Next comes what the book is about, then what the reviewer thinks, and last who should read it.',
                        sol: `Opener (${L[order.indexOf(0)]}), summary (${L[order.indexOf(1)]}), opinion with an example (${L[order.indexOf(2)]}), recommendation (${L[order.indexOf(3)]}).`,
                    };
                },
            },
            {
                id: 'explain-evidence', name: 'Explain the evidence', level: 3,
                directions: 'Read the claim and the evidence. Circle the letter of the sentence that best EXPLAINS how the evidence proves the claim.',
                gen(rng) {
                    const c = pickFresh(rng, 'C', C);
                    const k = rng.int(0, 1);
                    const others = rng.sample(C.filter(x => x.tale !== c.tale), 2).map(x => x.exp);
                    return {
                        topic: tagC(c),
                        q: `“${c.tale}.” Claim: <b>${c.claim}</b><br>Evidence: <i>${c.ev[k]}</i><br>Which sentence explains how this evidence proves the claim?`,
                        ans: LA.mc(rng, c.exp, [...others, rng.pick(c.neu)]),
                        hint: 'An explanation connects the evidence back to the claim, about the SAME characters. A plain story fact is not an explanation.',
                        sol: `${q2(c.exp)} links the evidence to the claim. Two choices explain claims about other tales, and one is only another story detail.`,
                    };
                },
            },
            {
                id: 'story-review', name: 'Read a story, then review it', level: 3, passage: true,
                directions: 'Read the story. Answer the questions. Then write a short review of it.',
                gen(rng) {
                    const s = pickFresh(rng, 'S', S);
                    const tq = q2(s.t);
                    return {
                        title: s.t, passage: storyHTML(s),
                        items: [
                            {
                                q: `What kind of story is ${tq}?`,
                                ans: LA.mc(rng, s.g, s.gw),
                                hint: 'Could it really happen today? Is there magic? Is it set in the future or long ago? Is there a puzzle to solve?',
                                sol: { 'realistic fiction': 'The events could really happen today, so it is realistic fiction.', fantasy: 'It has magic or creatures that could not be real, so it is fantasy.', mystery: 'The characters solve a puzzle using clues, so it is a mystery.', 'science fiction': 'It is set in the future and uses science and technology, so it is science fiction.', 'historical fiction': 'It is a made-up story set at a real time in the past, so it is historical fiction.' }[s.g],
                            },
                            {
                                q: 'Which summary would be best in a review?',
                                ans: LA.mc(rng, s.sum.good, [s.sum.spoil, s.sum.detail]),
                                hint: 'A review summary tells who, what they want and the problem — then stops before the ending, without listing every small detail.',
                                sol: 'The best summary gives the main character and the problem and stops before the ending. One choice gives the ending away; one lists small details.',
                            },
                            {
                                q: `Which detail best shows that ${s.trait.who} is <b>${s.trait.t}</b>?`,
                                ans: LA.mc(rng, s.trait.good, s.trait.bad),
                                hint: `Look for an action or words that only a ${s.trait.t} person would choose.`,
                                sol: `${q2(s.trait.good)} is evidence of being ${s.trait.t}. The other details are true but do not show that trait.`,
                            },
                            {
                                q: 'Which opinion sentence would be strongest in a review of this story?',
                                ans: LA.mc(rng, s.op.good, [s.op.fake, s.op.fact, 'I liked this story because it was good.']),
                                hint: 'A strong opinion has an exact word AND an example that is really in this story. Check the example against the story.',
                                sol: 'The strongest opinion gives an exact reason and a true example from the story. One example is not in the story, one sentence is only a fact, and “good” tells the reader nothing.',
                            },
                            {
                                q: `Write a four-sentence review of ${tq}. Plan in the chart first.`,
                                ans: LA.open(`<p>${s.review}</p>`, ['I named the title (in quotation marks — it is a short story) and the author.', 'I said what kind of story it is.', 'My summary is in the present tense and does not give away the ending.', 'My opinion has an exact word and an example from the story.', 'I said who would enjoy the story.'], { lines: 7, organizer: REVIEW_ORG }),
                                hint: 'Opener, summary, opinion with an example, recommendation. Remember: a short story title goes in quotation marks.',
                                sol: 'Answers will vary. Compare with the sample: all four parts, no spoiler, and an example from the story.',
                            },
                        ],
                    };
                },
            },
            {
                id: 'write-claim', name: 'Write a claim paragraph', level: 3,
                directions: 'Writing task. Write a paragraph that proves the claim (or your own claim about the tale). Use two pieces of evidence, explain them, and end with a closing sentence.',
                gen(rng) {
                    const c = pickFresh(rng, 'C', C);
                    const model = `${c.claim} One piece of evidence is that ${lc(c.ev[0])} Also, ${lc(c.ev[1])} ${c.exp} ${c.close}`;
                    return {
                        topic: tagC(c),
                        q: `“${c.tale}.” Claim: <b>${c.claim}</b> Do you agree? Write a claim paragraph.`,
                        ans: LA.open(`<p style="text-indent:2em">${model}</p>`, ['My first sentence states a clear claim.', 'I gave at least two pieces of evidence from the story (what a character says or does).', 'I explained how the evidence proves my claim.', 'I ended with a closing sentence.', 'I put the tale’s title in quotation marks if I named it.'], { lines: 8, organizer: CLAIM_ORG }),
                        hint: 'Think of two things the character does or says in the tale. After each one, tell how it proves your claim.',
                        sol: 'Answers will vary. You may disagree with the claim, as long as you prove your own claim with evidence and explanation.',
                    };
                },
            },
        ],
        assignment: [
            ['review-part', 5], ['spoiler-or-safe', 4], ['titles', 6],
            ['opinion-word', 3], ['present-tense', 3], ['reason-example', 3], ['spoiler-check', 2], ['trait-evidence', 3], ['claim-evidence', 3], ['cee-label', 3],
            ['order-review', 2], ['explain-evidence', 2], ['story-review', 1], ['write-claim', 1],
        ],
    });
})();
