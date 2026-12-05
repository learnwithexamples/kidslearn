/* Reading · Step 6 · Compare & Contrast (grades 4–6). */
(function () {
    'use strict';
    const cap = LA.cap;

    // ── Topic bank: two things, three matched differences (same feature), three likenesses. ──
    // Every subject is plural, so every predicate fits "Both …", "Unlike …" and "X …, but Y …".
    const T = [
        { a: 'frogs', b: 'toads', d: [['have smooth, moist skin', 'have dry, bumpy skin'], ['have long back legs for big leaps', 'have shorter back legs for small hops'], ['usually stay close to water', 'can live farther away from water']], s: ['are amphibians', 'lay their eggs in water', 'begin life as tadpoles'] },
        { a: 'alligators', b: 'crocodiles', d: [['have wide, U-shaped snouts', 'have narrow, V-shaped snouts'], ['hide most of their lower teeth when their mouths are closed', 'show many lower teeth even when their mouths are closed'], ['are usually dark gray or black', 'are usually a lighter olive or tan color']], s: ['are reptiles', 'lay eggs', 'are powerful swimmers'] },
        { a: 'honeybees', b: 'wasps', d: [['have fuzzy, hairy bodies', 'have smooth, shiny bodies'], ['feed their young pollen and nectar from flowers', 'often feed their young other insects'], ['die after stinging a person', 'can sting more than once']], s: ['are insects', 'have six legs', 'have two pairs of wings'] },
        { a: 'butterflies', b: 'moths', d: [['usually fly during the day', 'usually fly at night'], ['have thin antennae with little knobs on the ends', 'have feathery or thread-like antennae'], ['usually rest with their wings folded up', 'usually rest with their wings spread flat']], s: ['are insects', 'begin life as caterpillars', 'have wings covered with tiny scales'] },
        { a: 'dolphins', b: 'sharks', d: [['are mammals', 'are fish'], ['breathe air through a blowhole', 'get oxygen from the water through gills'], ['move their tails up and down to swim', 'move their tails from side to side to swim']], s: ['live in the ocean', 'have fins', 'eat fish'] },
        { a: 'pianos', b: 'guitars', d: [['make sound when little hammers strike the strings inside', 'make sound when you pluck or strum the strings'], ['are too heavy to carry around', 'can be carried on a strap'], ['usually have 88 keys', 'usually have six strings']], s: ['are musical instruments', 'use strings to make sound', 'can play more than one note at a time'] },
        { a: 'pencils', b: 'pens', d: [['write with a core of graphite', 'write with ink'], ['make marks that erase easily', 'make marks that are hard to erase'], ['usually need to be sharpened', 'never need to be sharpened']], s: ['are tools for writing', 'are held in one hand', 'can be used on paper'] },
        { a: 'deserts', b: 'rain forests', d: [['get very little rain', 'get rain on most days of the year'], ['have plants such as cactuses that store water', 'have tall trees whose leaves form a thick roof called a canopy'], ['have dry, sandy or rocky ground', 'have damp ground covered with fallen leaves']], s: ['are habitats for plants and animals', 'have living things that are adapted to their weather', 'are found on several continents'] },
        { a: 'bicycles', b: 'cars', d: [['are powered by pedaling', 'are powered by engines'], ['usually have two wheels', 'usually have four wheels'], ['can be ridden by kids', 'can be driven only by people with a driver’s license']], s: ['have wheels', 'have brakes', 'carry people from place to place'] },
        { a: 'letters', b: 'emails', d: [['are written on paper', 'are typed on a computer or phone'], ['need a stamp to be mailed', 'do not need a stamp'], ['take days to arrive', 'arrive in seconds']], s: ['carry messages to people', 'need an address', 'can be saved and read again later'] },
        { a: 'hurricanes', b: 'tornadoes', d: [['form over warm ocean water', 'usually form over land'], ['can be hundreds of miles wide', 'are usually less than a mile wide'], ['can last for many days', 'usually last only a few minutes']], s: ['are storms with spinning winds', 'can damage buildings', 'are studied by weather scientists'] },
        { a: 'penguins', b: 'ostriches', d: [['are excellent swimmers', 'are very fast runners'], ['stand at most about four feet tall', 'are the tallest birds in the world'], ['live mostly in cold places south of the equator', 'live in the dry grasslands of Africa']], s: ['are birds that cannot fly', 'have feathers', 'lay eggs'] },
        { a: 'apples', b: 'oranges', d: [['have thin skin that you can eat', 'have thick peels that most people do not eat'], ['grow well in places with cold winters', 'grow best in warm places'], ['have crisp, white flesh', 'have juicy flesh divided into sections']], s: ['are fruits', 'grow on trees', 'have seeds inside'] },
        { a: 'cats', b: 'dogs', d: [['usually use a litter box', 'usually need to go outside several times a day'], ['purr when they are content', 'bark to warn their owners'], ['have claws they can pull in', 'have claws that always stick out']], s: ['are mammals', 'have fur', 'are popular pets'] },
        { a: 'libraries', b: 'bookstores', d: [['let you borrow books for free', 'charge money for books'], ['are usually run by a town or city', 'are usually owned by a company or a shop owner'], ['ask you to return books by a due date', 'let you keep the books you buy']], s: ['have many books', 'sort their books into sections', 'help people find books to read'] },
        { a: 'lakes', b: 'oceans', d: [['usually hold fresh water', 'hold salt water'], ['usually have small waves and almost no tides', 'have tides that make the water rise and fall every day'], ['are usually small enough to see across', 'are so wide that you cannot see across them']], s: ['are bodies of water', 'have fish living in them', 'are used for swimming and boating'] },
        { a: 'trains', b: 'airplanes', d: [['travel on tracks', 'fly through the sky'], ['stop at train stations', 'take off and land at airports'], ['are slower on long trips', 'are the fastest way to travel long distances']], s: ['carry many passengers', 'need a trained driver or pilot', 'need tickets to ride'] },
        { a: 'paper books', b: 'e-readers', d: [['are made of paper', 'have a screen'], ['never need charging', 'need to be charged'], ['each hold just one book', 'can hold thousands of books']], s: ['let you read stories', 'can be carried in a backpack', 'show words that you read page by page'] },
        { a: 'soccer players', b: 'basketball players', d: [['kick the ball', 'dribble the ball with their hands'], ['play on a large grass field', 'play on an indoor court'], ['play on teams of 11', 'play on teams of 5']], s: ['play on teams', 'try to score points', 'wear uniforms'] },
        { a: 'turtles', b: 'tortoises', d: [['live mostly in water', 'live on land'], ['have flatter, smoother shells', 'have tall, domed shells'], ['have webbed feet or flippers', 'have thick, stumpy legs']], s: ['are reptiles', 'have shells', 'lay eggs on land'] },
        { a: 'rabbits', b: 'hares', d: [['are born without fur and with their eyes closed', 'are born with fur and with their eyes open'], ['often live in underground burrows', 'make simple nests above ground'], ['have shorter ears and legs', 'have longer ears and legs']], s: ['are mammals', 'eat plants', 'have strong back legs'] },
    ];

    // Put an adverb in the right place: "are reptiles" → "are also reptiles"; "lay eggs" → "also lay eggs".
    const ins = (p, adv) => { const m = p.match(/^(are|can|need to)\s(.*)$/); return m ? `${m[1]} ${adv} ${m[2]}` : `${adv} ${p}`; };
    // A topic, maybe flipped so either thing can come first.
    let lastTopic = null;   // the pair the current item uses: tagged as item.topic so a sheet uses each pair once
    function topic(rng) {
        const t = rng.pick(T);
        lastTopic = t.a;
        return rng.bool() ? t : { a: t.b, b: t.a, d: t.d.map(([x, y]) => [y, x]), s: t.s };
    }
    // Render [[word]] markers: bold, plain or blank.
    const show = (s, how) => s.replace(/\[\[(.+?)\]\]/g, (_, w) => how === 'bold' ? `<b>${w}</b>` : how === 'blank' ? LA.blank : w);

    const ALIKE = [
        { w: 'Both', f: (t, s) => `[[Both]] ${t.a} and ${t.b} ${s}.` },
        { w: 'also', f: (t, s) => `${cap(t.a)} ${s}. ${cap(t.b)} ${ins(s, '[[also]]')}.` },
        { w: 'Similarly', f: (t, s) => `${cap(t.a)} ${s}. [[Similarly]], ${t.b} ${s}.`, alt: ['However', 'On the other hand'] },
        { w: 'Like', f: (t, s) => `[[Like]] ${t.a}, ${t.b} ${s}.` },
        { w: 'Likewise', f: (t, s) => `${cap(t.a)} ${s}. [[Likewise]], ${t.b} ${s}.`, alt: ['However', 'In contrast'] },
        { w: 'too', f: (t, s) => `${cap(t.a)} ${s}, and ${t.b} ${s} [[too]].` },
    ];
    const DIFF = [
        { w: 'but', f: (t, x, y) => `${cap(t.a)} ${x}, [[but]] ${t.b} ${y}.`, alt: ['so', 'because'] },
        { w: 'However', f: (t, x, y) => `${cap(t.a)} ${x}. [[However]], ${t.b} ${y}.`, alt: ['Similarly', 'Likewise'] },
        { w: 'Unlike', f: (t, x) => `[[Unlike]] ${t.b}, ${t.a} ${x}.` },
        { w: 'while', f: (t, x, y) => `${cap(t.a)} ${x}, [[while]] ${t.b} ${y}.` },
        { w: 'whereas', f: (t, x, y) => `${cap(t.a)} ${x}, [[whereas]] ${t.b} ${y}.` },
        { w: 'On the other hand', f: (t, x, y) => `${cap(t.a)} ${x}. [[On the other hand]], ${t.b} ${y}.`, alt: ['Likewise', 'In the same way'] },
        { w: 'In contrast', f: (t, x, y) => `${cap(t.a)} ${x}. [[In contrast]], ${t.b} ${y}.`, alt: ['Similarly', 'In the same way'] },
    ];
    const ALIKE_WORDS = 'both, also, too, like, similarly, likewise, in the same way';
    const DIFF_WORDS = 'but, however, unlike, while, whereas, on the other hand, in contrast';

    // A 50–80-word compare/contrast paragraph from a topic, with the facts it used.
    function para(t, rng) {
        const [s1, s2] = rng.sample(t.s, 2);
        const [[x1, y1], [x2, y2]] = rng.sample(t.d, 2);
        const A = cap(t.a), B = cap(t.b);
        const text = rng.bool()
            ? `${A} and ${t.b} have a lot in common. Both ${s1}, and both ${s2}. However, they are different in some ways. ${A} ${x1}, while ${t.b} ${y1}. Also, ${t.a} ${x2}. ${B}, on the other hand, ${y2}.`
            : `How are ${t.a} and ${t.b} alike, and how are they different? ${A} ${x1}, but ${t.b} ${y1}. ${A} ${x2}, whereas ${t.b} ${y2}. Still, the two have things in common. Like ${t.a}, ${t.b} ${s1}. They ${ins(s2, 'also')}.`;
        return { text, s1, s2, x1, y1, x2, y2 };
    }
    const box = s => `<div class="la-passage" style="margin:4px 0"><p class="np">${s}</p></div>`;

    const VENN = (a, b) => `<table class="la-organizer"><tr><th style="width:34%">${a} only</th><th style="width:32%">Both</th><th style="width:34%">${b} only</th></tr><tr><td style="height:1.1in"></td><td></td><td></td></tr></table>`;

    // ── Passages ──
    const P = (paras) => paras.map((t, i) => `<p><span class="pn">${i + 1}</span> ${t}</p>`).join('');
    const PAIR = (ta, a, tb, b) => `<h4>Passage A: ${ta}</h4>${a.map(t => `<p>${t}</p>`).join('')}<h4>Passage B: ${tb}</h4>${b.map(t => `<p>${t}</p>`).join('')}`;
    const OPEN_SOL = 'Compare your answer with the sample. A strong answer names both things and backs each point with a detail from the text.';

    function mkItem(x, rng) {
        if (x.open) return { q: x.q, ans: LA.open(x.open, x.check || ['Answers the question in a complete sentence', 'Uses a detail from the text for each point'], { lines: x.lines || 3, organizer: x.org }), hint: x.h, sol: x.s || OPEN_SOL };
        if (x.text) return { q: x.q, ans: LA.text(x.text, x.acc), hint: x.h, sol: x.s };
        return { q: x.q, ans: LA.mc(rng, x.a, x.w), hint: x.h, sol: x.s };
    }
    const mkGroup = (p, rng) => ({ title: p.title, passage: p.html, items: p.qs.map(x => mkItem(x, rng)) });

    const STORIES = [
        {
            title: 'Two Ways to Pack', html: P([
                `Nia and Noor are twins. They have the same curly hair, the same birthday, and the same favorite food, which is their dad’s spicy noodles. But when it was time to pack for the family camping trip, anyone could see that they were not the same at all.`,
                `Nia started packing a whole week early. She wrote a list on an index card: flashlight, rain jacket, two sweatshirts, bug spray, and her sketchbook. Each night she checked off one or two things and folded them neatly into her purple duffel bag. "If I pack a little at a time, I won’t forget anything," she explained.`,
                `Noor, on the other hand, waited until the morning they left. She raced around the house, grabbing whatever she saw: a soccer ball, three comic books, a bag of marshmallows, and one sock. She stuffed everything into her backpack and sat on it to zip it closed.`,
                `At the campsite, the differences showed. When rain began to fall, Nia pulled on her rain jacket. Noor had forgotten hers, so she shivered under a picnic table. However, when the rain stopped, Noor’s soccer ball gave the whole family something fun to do, and Nia was glad her sister had brought it.`,
                `That night, both girls sat by the fire and roasted Noor’s marshmallows. Nia drew the glowing flames in her sketchbook. "Next time," Noor said, "can I borrow your list?" Nia grinned. "Only if you bring the soccer ball again."`]),
            qs: [
                { q: 'How are Nia and Noor alike?', a: 'They have the same birthday and favorite food.', w: ['They both pack a week early.', 'They both forget their rain jackets.', 'They both bring a sketchbook.'], h: 'Reread paragraph 1. What do the twins share?', s: 'Paragraph 1 says they have the same hair, birthday and favorite food. Each other choice is true of only one twin.' },
                { q: 'What is the biggest difference in how the twins pack?', a: 'Nia packs slowly and carefully; Noor packs quickly at the last minute.', w: ['Noor packs slowly and carefully; Nia packs quickly at the last minute.', 'Nia packs a backpack; Noor packs a suitcase.', 'Nia packs only food; Noor packs only clothes.'], h: 'Compare paragraph 2 with paragraph 3. When does each girl start?', s: 'Nia packs a little each night for a week (paragraph 2); Noor grabs things the morning they leave (paragraph 3). One choice reverses the twins.' },
                { q: 'Write the signal phrase in paragraph 3 that shows Noor is different from Nia.', text: 'on the other hand', h: 'Look for a contrast phrase right after Noor’s name.', s: '<i>On the other hand</i> is a contrast signal: it tells you a difference is coming.' },
                { q: 'Unlike Noor, Nia ___.', a: 'stays dry when it rains', w: ['roasts marshmallows by the fire', 'brings a soccer ball', 'goes on the camping trip'], h: 'Find something that is true of Nia but NOT of Noor.', s: 'Nia wears her rain jacket, but Noor forgot hers and shivers. Both roast marshmallows and both go on the trip, and the soccer ball is Noor’s.' },
                { q: 'How does each twin’s way of packing help the family?', a: 'Nia’s planning keeps her dry, and Noor’s soccer ball gives everyone fun.', w: ['Only Nia’s way of packing helps.', 'Only Noor’s way of packing helps.', 'Neither way of packing helps.'], h: 'Reread paragraph 4. Look at what happens during AND after the rain.', s: 'Paragraph 4 shows a good side to each: the rain jacket and the soccer ball. Answers that say only one twin helped leave out half the paragraph.' },
                { q: 'How are the twins alike at the END of the story? Use a detail from paragraph 5.', open: 'At the end, both twins sit by the fire and roast marshmallows. Each one also wants something the other brought: Noor wants to borrow Nia’s list, and Nia wants Noor to bring the soccer ball again.', check: ['Tells one way the twins are alike at the end', 'Uses a detail from paragraph 5'], h: 'Look for the word <i>both</i> in paragraph 5, and for what each girl asks for.' },
            ],
        },
        {
            title: 'Biscuit or Pepper?', html: P([
                `The Okafor family had talked about getting a dog for a whole year. On Saturday they finally drove to the Maple Street Animal Shelter, where a volunteer named Mr. Lee led them to two dogs who needed homes.`,
                `The first dog was Biscuit, a young yellow mix with ears that flopped when he bounced. The moment he saw the family, he leaped against the fence and barked a happy hello. When Ayo, who was nine, tossed a ball, Biscuit chased it in circles until he was panting. "He has energy to spare," Mr. Lee said. "He’ll need a long run every day."`,
                `The second dog was Pepper, a gray-muzzled terrier who was seven years old. Pepper did not bounce at all. Instead, she walked slowly to the fence, sniffed Ayo’s fingers, and leaned her head against his knee. When he sat on the floor, she curled up in his lap and sighed. "Pepper loves to be petted," Mr. Lee said. "A short walk in the morning is plenty for her."`,
                `Both dogs were friendly, and both had been trained to sit and to come when called. Ayo’s mom worked at home and wanted a quiet companion. His dad, however, pointed out that nobody in the family liked to go jogging.`,
                `Ayo thought about it on the drive home. He loved Biscuit’s silly bounce, but he kept remembering the warm weight of Pepper in his lap. The next morning, the family went back and brought Pepper home.`]),
            qs: [
                { q: 'How are Biscuit and Pepper alike?', a: 'Both are friendly and trained to sit and come.', w: ['Both are young and full of energy.', 'Both have gray muzzles.', 'Both need a long run every day.'], h: 'Look for the word <i>both</i> in paragraph 4.', s: 'Paragraph 4 says both dogs were friendly and trained. The other choices describe only one dog.' },
                { q: 'Which detail shows a difference between the dogs?', a: 'Biscuit needs a long run, but Pepper needs only a short walk.', w: ['Pepper needs a long run, but Biscuit needs only a short walk.', 'Biscuit is friendly, but Pepper is not.', 'Biscuit is at the shelter, but Pepper is not.'], h: 'What does Mr. Lee say each dog needs?', s: 'Mr. Lee says Biscuit needs a long run (paragraph 2) and a short walk is plenty for Pepper (paragraph 3). One choice reverses them; the text says both are friendly and both are at the shelter.' },
                { q: 'In paragraph 3, which word signals that Pepper acts differently from Biscuit? Write the word.', text: 'Instead', h: 'Find the word just after "Pepper did not bounce at all."', s: '<i>Instead</i> tells you Pepper does something different from bouncing.' },
                { q: 'Why does the family most likely choose Pepper?', a: 'A calm dog fits a family that works at home and does not jog.', w: ['Pepper was the only friendly dog.', 'Biscuit did not know how to sit.', 'Pepper was younger than Biscuit.'], h: 'Reread paragraph 4: what do Mom and Dad say?', s: 'Mom wants a quiet companion and nobody likes to jog, so a calm dog that needs a short walk fits. The text says both dogs were friendly and trained, and Pepper is older.' },
                { q: 'Which words best describe how each dog greets Ayo?', a: 'Biscuit is bouncy and loud; Pepper is gentle and slow.', w: ['Biscuit is shy; Pepper is noisy.', 'Both dogs are shy at first.', 'Both dogs bark and leap.'], h: 'Compare the first thing each dog does in paragraphs 2 and 3.', s: 'Biscuit leaps and barks; Pepper walks slowly, sniffs and leans on Ayo.' },
                { q: 'Complete the chart: write at least one detail for Biscuit only, for both dogs, and for Pepper only.', open: '<b>Biscuit only:</b> young; very energetic; needs a long run every day. <b>Both:</b> friendly; trained to sit and come; need a home. <b>Pepper only:</b> seven years old; calm; loves to be petted; needs only a short walk.', check: ['Biscuit-only detail is not true of Pepper', 'Both detail is true of BOTH dogs', 'Pepper-only detail is not true of Biscuit'], lines: 1, org: VENN('Biscuit', 'Pepper'), h: 'Check every "both" detail: is it really true of Biscuit AND Pepper?' },
            ],
        },
        {
            title: 'Morning Sounds', html: P([
                `Leo lives on the ninth floor of an apartment building in the city. Every summer he spends two weeks with his cousin Rosa on her family’s farm. The first morning is always the strangest.`,
                `At home, Leo wakes up to the hum of buses, the beep of a delivery truck backing up, and Mr. Santos downstairs sweeping the sidewalk in front of his bakery. On the farm, a rooster crowed outside his window before the sun was even up. Leo pulled the pillow over his head. "Does that bird have a snooze button?" he groaned.`,
                `Breakfast was different, too. In the city, Leo’s dad buys warm rolls from Mr. Santos’s bakery. At the farm, Rosa handed Leo a basket and led him to the henhouse to collect eggs. One hen pecked at his hand, and Rosa laughed. "She does that to everyone," she said.`,
                `Still, some things were the same. Rosa had chores, just as Leo did at home. He took out the recycling and fed his goldfish; she fed the chickens and watered the tomato plants. Both cousins loved comic books, and both were saving their allowance — Leo for a skateboard, Rosa for a telescope.`,
                `By the end of the first week, Leo barely noticed the rooster. One morning he even woke up before it and was the first one to the henhouse. "Who’s the farm kid now?" he asked. Rosa just grinned and handed him the basket.`]),
            qs: [
                { q: 'How is Leo’s morning in the city different from his first morning on the farm?', a: 'In the city traffic sounds wake him; on the farm a rooster does.', w: ['In the city a rooster wakes him; on the farm buses do.', 'In the city he collects eggs; on the farm he buys rolls.', 'He sleeps late in both places.'], h: 'Reread paragraph 2. What does Leo hear in each place?', s: 'Buses and a delivery truck wake him at home; a rooster crows on the farm. Two choices reverse the places.' },
                { q: 'Which is true of BOTH cousins?', a: 'They are saving their allowance.', w: ['They live on a farm.', 'They are saving for a skateboard.', 'They take out the recycling.'], h: 'Find the word <i>both</i> in paragraph 4.', s: 'Both are saving allowance — but for different things. Only Rosa lives on the farm, only Leo wants a skateboard, and only Leo takes out the recycling.' },
                { q: 'In paragraph 4, the words "just as" tell the reader that the author is—', a: 'showing how two things are alike', w: ['showing how two things are different', 'telling what happened first', 'telling why something happened'], h: '"Rosa had chores, just as Leo did." Is that a likeness or a difference?', s: '<i>Just as</i> is a compare signal, like <i>similarly</i>: both cousins have chores.' },
                { q: 'Unlike Rosa, Leo ___.', a: 'gets breakfast rolls from a bakery at home', w: ['likes comic books', 'has chores to do', 'is saving money'], h: 'Pick something that is true of Leo but not of Rosa.', s: 'Leo’s dad buys rolls from the bakery; Rosa collects eggs. The other three are true of both cousins.' },
                { q: 'How does Leo change from the beginning of the story to the end?', a: 'He goes from being bothered by the rooster to waking up before it.', w: ['He goes from loving the farm to wanting to go home.', 'He goes from reading comics to collecting stamps.', 'He does not change at all.'], h: 'Compare paragraph 2 with paragraph 5.', s: 'At first he hides under his pillow; by the end he wakes before the rooster and calls himself a farm kid.' },
                { q: 'Name one chore Leo does at home and one chore Rosa does on the farm. How are their chores alike?', open: 'Leo takes out the recycling (or feeds his goldfish), and Rosa feeds the chickens (or waters the tomato plants). Their chores are alike because both cousins help at home, and both take care of animals.', check: ['Names a chore for Leo and a chore for Rosa', 'Tells one way the chores are alike'], h: 'Reread paragraph 4.' },
            ],
        },
        {
            title: 'Two Kitchens', html: P([
                `Sam has two grandmothers, and both of them are famous in the family for their cooking. Every Sunday Sam spends the morning with Grandma June and the afternoon with Abuela Carmen. By dinnertime, his stomach is very happy.`,
                `Grandma June bakes. Her kitchen is spotless, and her recipes are written on cards in a tin box. She measures everything exactly — level cups of flour, a teaspoon of salt scraped flat with a knife. "Baking is like science," she tells Sam. "If you change the amounts, the bread won’t rise."`,
                `Abuela Carmen cooks soups and stews, and she never uses a recipe card. She tosses in a handful of rice, a pinch of cumin, and "a little more garlic, always." Instead of measuring, she tastes. She hands Sam a wooden spoon and asks, "What does it need?" Sometimes he says salt; sometimes he says lime.`,
                `Their kitchens sound different, too. Grandma June likes quiet so she can count. Abuela Carmen plays music on the radio and sings along, loudly and a little off key.`,
                `Yet the two grandmothers agree on the most important things. Both make Sam wash his hands before he touches any food. Both send him home with leftovers wrapped in foil. And both say the same thing whenever he thanks them: "Cooking is how I say I love you."`]),
            qs: [
                { q: 'How do the grandmothers cook differently?', a: 'Grandma June measures exactly, but Abuela Carmen cooks by tasting.', w: ['Abuela Carmen measures exactly, but Grandma June cooks by tasting.', 'Grandma June makes soup, but Abuela Carmen bakes bread.', 'Grandma June cooks on Sundays, but Abuela Carmen never does.'], h: 'Compare paragraph 2 with paragraph 3.', s: 'Grandma June uses level cups and recipe cards; Abuela Carmen tastes instead of measuring. Two choices mix up the grandmothers, and both cook on Sundays.' },
                { q: 'Which detail is true of BOTH grandmothers?', a: 'They send Sam home with leftovers.', w: ['They write recipes on cards.', 'They sing along to the radio.', 'They like a quiet kitchen.'], h: 'Paragraph 5 lists what they agree on.', s: 'Paragraph 5: "Both send him home with leftovers." Each wrong choice fits only one grandmother.' },
                { q: 'Why does Grandma June measure so carefully?', a: 'She thinks changing the amounts will keep the bread from rising.', w: ['She does not like to taste food.', 'Abuela Carmen told her to.', 'She is running out of flour.'], h: 'Read what Grandma June says in paragraph 2.', s: 'She says, "If you change the amounts, the bread won’t rise." The other reasons are not in the story.' },
                { q: 'Paragraph 5 is mostly about—', a: 'how the grandmothers are alike', w: ['how the grandmothers are different', 'how Sam learns to bake', 'what Sam eats for dinner'], h: 'Count the times the word <i>both</i> appears in paragraph 5.', s: 'Paragraph 5 starts with "Yet," turns away from the differences, and lists three things both grandmothers do.' },
                { q: 'Which sentence shows a difference in how the kitchens SOUND?', a: '"Abuela Carmen plays music on the radio and sings along."', w: ['"Her kitchen is spotless."', '"She tosses in a handful of rice."', '"Both make Sam wash his hands."'], h: 'Paragraph 4 is about sounds.', s: 'Paragraph 4 contrasts Grandma June’s quiet kitchen with Abuela Carmen’s music. The other sentences are not about sound.' },
                { q: 'What do both grandmothers believe about cooking? Explain, and quote the evidence.', open: 'Both grandmothers believe cooking is a way to show love. In paragraph 5, both say, "Cooking is how I say I love you."', check: ['States the shared belief', 'Quotes or points to the words in paragraph 5'], h: 'Find what they both SAY in paragraph 5.' },
            ],
        },
        {
            title: 'The Old House and the New One', html: P([
                `Kai’s family moved from a farmhouse in Vermont to an apartment in Phoenix, Arizona, the summer before fifth grade. Kai kept a notebook so he could remember the old house and figure out the new one.`,
                `The old house was big and creaky. It had a wood stove, a tire swing on a maple tree, and a porch where Kai and his sister watched snow pile up all winter. In the fall, the hills around it turned red and gold.`,
                `The new apartment is smaller and quieter. It has no stairs and no stove that needs wood, but it has a pool on the roof that everyone in the building shares. Outside, there are no maple trees. Instead, tall saguaro cactuses stand along the street like people waving hello. In July it is so hot that Kai’s family takes walks after the sun goes down.`,
                `Kai wrote two lists in his notebook. Under "Same," he wrote: my bunk bed, Mom’s pancakes on Saturday, my sister snoring, the dog. Under "Different," he wrote: snow → sunshine, maple trees → cactuses, porch → rooftop pool.`,
                `At first the "Different" list made him homesick. But when he looked at the "Same" list, he realized that the most important things had moved with him. That night he wrote one more word on the "Same" side: home.`]),
            qs: [
                { q: 'Which detail tells how the old house and the new apartment are different?', a: 'The old house had a wood stove; the apartment has a rooftop pool.', w: ['Both places have a tire swing.', 'The apartment has snow; the old house had cactuses.', 'Kai sleeps in a bunk bed in both places.'], h: 'Look at paragraphs 2 and 3, or at the "Different" list.', s: 'The wood stove belonged to the old house and the pool belongs to the apartment. One choice reverses the places; the bunk bed is on the "Same" list.' },
                { q: 'Which item is on Kai’s "Same" list?', a: 'Mom’s pancakes on Saturday', w: ['the rooftop pool', 'the maple trees', 'the snow'], h: 'Reread paragraph 4.', s: 'The "Same" list has the bunk bed, Mom’s pancakes, his sister snoring and the dog.' },
                { q: 'The author compares the saguaro cactuses to—', a: 'people waving hello', w: ['a tire swing', 'maple trees in the fall', 'a rooftop pool'], h: 'Find the word <i>like</i> in paragraph 3.', s: '"Tall saguaro cactuses stand along the street like people waving hello."' },
                { q: 'Why does Kai sort his notebook into "Same" and "Different" lists?', a: 'to figure out how his new home compares with his old one', w: ['to make a shopping list for the move', 'to keep track of his homework', 'to tell his sister what to pack'], h: 'Paragraph 1 tells why he keeps the notebook.', s: 'He keeps it "so he could remember the old house and figure out the new one" — that is comparing.' },
                { q: 'What does Kai realize at the end?', a: 'The things that matter most came with him, so the apartment is home.', w: ['He likes snow better than sunshine.', 'The new apartment is bigger than the old house.', 'He wants to move back to Vermont right away.'], h: 'Reread paragraph 5.', s: 'Looking at the "Same" list, he sees the most important things moved with him, and he writes "home." The apartment is smaller, not bigger.' },
                { q: 'Choose ONE pair from Kai’s "Different" list. Explain what it shows about the two places.', open: 'snow → sunshine: in Vermont the winters were cold and snowy, but Phoenix is sunny and hot — so hot in July that the family walks after sunset.', check: ['Names one pair from the list', 'Explains how the two places differ, using a story detail'], h: 'The list is in paragraph 4. Look back at paragraphs 2 and 3 for details.' },
            ],
        },
        {
            title: 'The Fun Run', html: P([
                `Jamal and Priya were the two fastest runners in the fourth grade, and everyone at Lincoln Elementary wanted to see who would win the one-mile Fun Run.`,
                `Jamal believed in starting strong. When the whistle blew, he exploded off the line and sprinted to the front. By the first turn he was twenty steps ahead, and the crowd cheered.`,
                `Priya had a different plan. Her coach had taught her to run at an even pace, like a clock ticking. She started in the middle of the pack, breathing steadily, and she did not try to catch Jamal. "Save something for the end," she reminded herself.`,
                `Halfway through, Jamal’s legs began to feel heavy, and his breath came in gasps. He slowed down. Priya kept the same steady rhythm she had used from the start. Little by little, she passed one runner, then another. On the last stretch, she pulled even with Jamal.`,
                `The two crossed the finish line side by side. The judges studied the photo and called it a tie. Panting, Jamal laughed. "Next time, teach me that clock trick," he said. Priya shook his hand. "Only if you teach me how to start that fast."`]),
            qs: [
                { q: 'How were Jamal’s and Priya’s race plans different?', a: 'Jamal started fast; Priya kept an even pace.', w: ['Priya started fast; Jamal kept an even pace.', 'Jamal ran one mile; Priya ran half a mile.', 'Jamal had a coach; Priya did not.'], h: 'Compare paragraph 2 with paragraph 3.', s: 'Jamal "exploded off the line"; Priya ran "at an even pace." One choice reverses them, and the story says Priya has a coach.' },
                { q: 'How were the two runners alike?', a: 'Both were among the fastest runners in fourth grade.', w: ['Both started at the front.', 'Both felt tired halfway through.', 'Both ran at an even pace.'], h: 'Reread paragraph 1.', s: 'Paragraph 1 says they were the two fastest runners. The other choices are true of only one runner.' },
                { q: 'The author compares Priya’s running to "a clock ticking" to show that she—', a: 'ran at a steady, even speed', w: ['kept checking the time', 'ran very slowly', 'made a loud noise'], h: 'How does a clock tick — fast, then slow? Or always the same?', s: 'A clock ticks at the same speed every second, just like Priya’s steady pace.' },
                { q: 'What happened to Jamal halfway through the race?', a: 'He got tired and slowed down.', w: ['He sped up.', 'He passed Priya.', 'He stopped to tie his shoe.'], h: 'Reread the start of paragraph 4.', s: 'His legs felt heavy, he gasped, and he slowed down.' },
                { q: 'At the end, what does each runner want to learn from the other?', a: 'Jamal wants Priya’s steady pace; Priya wants Jamal’s fast start.', w: ['Both want to learn how to start fast.', 'Jamal wants a new coach; Priya wants new shoes.', 'Neither wants to learn anything.'], h: 'Read what each one says in paragraph 5.', s: 'Jamal asks for the "clock trick," and Priya asks how to "start that fast" — each admires the other’s strength.' },
                { q: 'How are Jamal and Priya alike at the END of the story? Use evidence.', open: 'They end up alike: they cross the finish line side by side and tie, and each respects the other. Jamal asks Priya to teach him her "clock trick," and Priya asks him to teach her how to start fast.', check: ['Tells how they are alike at the end', 'Uses a detail or quotation from paragraph 5'], h: 'Look at the finish and at what they say to each other.' },
            ],
        },
        {
            title: 'Choosing a Camp', html: P([
                `Ava had saved her birthday money, and her parents said she could choose one summer camp. Two brochures sat on the kitchen table: Camp Bluewater and Riverside Science Camp.`,
                `Camp Bluewater was on a lake two hours north. Campers slept in cabins for a whole week, swam every morning, and paddled canoes to an island in the afternoon. At night they sang songs around a campfire. Ava had never slept away from home before, and her stomach did a flip just thinking about it.`,
                `Riverside Science Camp was at the university across town. Ava would ride the bus there each morning and come home each afternoon. Campers built robots, launched water rockets, and looked at pond water under microscopes. On Friday, everyone showed their projects to their families.`,
                `Ava made a chart. Both camps lasted one week, and both cost the same amount. Both had counselors who were college students. But one camp was mostly outdoors and one was mostly inside a lab; one meant a week of sleeping away, and the other meant sleeping in her own bed.`,
                `In the end, Ava picked the science camp — for now. "Next summer," she told her mom, "I’ll be ready for the cabins." She taped the Camp Bluewater brochure to her wall so she wouldn’t forget.`]),
            qs: [
                { q: 'Which is true of BOTH camps?', a: 'They last one week and cost the same.', w: ['Campers sleep in cabins.', 'Campers build robots.', 'Campers ride a bus each morning.'], h: 'Paragraph 4 begins with what the camps share.', s: 'Paragraph 4: "Both camps lasted one week, and both cost the same amount." The other details belong to one camp.' },
                { q: 'How are the camps different?', a: 'Bluewater is an overnight camp outdoors; Riverside is a day camp in a lab.', w: ['Bluewater is a day camp; Riverside is an overnight camp.', 'Bluewater has counselors; Riverside does not.', 'Riverside costs more than Bluewater.'], h: 'Read the end of paragraph 4.', s: 'Bluewater means cabins and the outdoors; Riverside means a lab and sleeping at home. Both have counselors and cost the same.' },
                { q: 'Which detail from paragraph 2 helps explain why Ava does not choose Camp Bluewater this year?', a: 'She had never slept away from home before.', w: ['Campers swam every morning.', 'They sang songs around a campfire.', 'The camp was on a lake.'], h: 'Which detail makes her stomach "do a flip"?', s: 'Being nervous about sleeping away explains her choice and her promise to be "ready for the cabins" next year.' },
                { q: 'Write the word in paragraph 4 that signals the switch from how the camps are alike to how they are different.', text: 'But', h: 'The likenesses come first. Find the contrast word that starts the next sentence.', s: '<i>But</i> is a contrast signal. After it, Ava lists the differences.' },
                { q: 'Why does Ava tape the Bluewater brochure to her wall?', a: 'She plans to choose that camp next summer.', w: ['She thinks it is the worse camp.', 'Her mom asked her to throw it away.', 'She wants to go to both camps this summer.'], h: 'Read what Ava tells her mom in paragraph 5.', s: 'She says, "Next summer I’ll be ready for the cabins," and tapes it up "so she wouldn’t forget."' },
                { q: 'Complete the chart: write at least one detail for Bluewater only, for both camps, and for Riverside only.', open: '<b>Bluewater only:</b> on a lake; sleep in cabins; swimming, canoes, campfire songs. <b>Both:</b> one week long; same cost; college-student counselors. <b>Riverside only:</b> at a university across town; ride the bus home each day; robots, rockets, microscopes; projects shown on Friday.', check: ['Bluewater-only detail is not true of Riverside', 'Both detail is true of BOTH camps', 'Riverside-only detail is not true of Bluewater'], lines: 1, org: VENN('Bluewater', 'Riverside'), h: 'Paragraph 4 gives the "both" details.' },
            ],
        },
        {
            title: 'Rocks and Stamps', html: P([
                `Omar and Ben have been best friends since kindergarten, and both of them are collectors. That is where the likeness ends — at least according to Ben’s big sister.`,
                `Omar collects rocks. He finds most of them himself, on hikes, at the beach, even in the school parking lot. He keeps them in an egg carton, one rock per cup, with a tiny label in each: quartz, granite, a piece of shiny black obsidian from a trip to Oregon. His favorite is a plain gray stone that sparkles inside when it is split open.`,
                `Ben collects stamps. He gets them from letters his grandfather sends from Kenya and from a stamp club that meets at the library. He keeps them in an album with clear plastic pockets and picks them up with special tweezers so his fingers won’t smudge them. His favorite shows a giraffe standing on the grasslands.`,
                `Ben’s sister says a rock and a stamp have nothing in common. The boys disagree. Each collection is organized carefully, each item has a story, and each boy can tell you facts about every piece. Both of them are always looking for "the next one."`,
                `Last Saturday, they swapped for an afternoon. Omar learned how to slide a stamp into a pocket without bending its corners. Ben learned how to tap a rock with a small hammer to see inside. "Okay," Ben’s sister admitted, "maybe you two are more alike than I thought."`]),
            qs: [
                { q: 'How are the boys’ collections different?', a: 'Omar collects rocks he finds; Ben collects stamps from letters and a club.', w: ['Omar collects stamps; Ben collects rocks.', 'Omar keeps his in an album; Ben uses an egg carton.', 'Omar’s collection is organized, but Ben’s is messy.'], h: 'Compare paragraph 2 with paragraph 3.', s: 'Two choices swap the boys, and paragraph 4 says each collection is organized carefully.' },
                { q: 'Which does the passage say is true of BOTH collections?', a: 'Each item has a story.', w: ['Each item came from Kenya.', 'Each item is kept in an egg carton.', 'Each item was bought at a store.'], h: 'Paragraph 4 lists what the collections share.', s: 'Paragraph 4: "each item has a story." Only the stamps come from Kenya, only the rocks are in an egg carton, and nothing is said about buying.' },
                { q: 'What does Ben’s sister think at the beginning of the story?', a: 'A rock and a stamp have nothing in common.', w: ['The two collections are exactly the same.', 'Both collections are about animals.', 'The boys should sell their collections.'], h: 'Reread the first sentence of paragraph 4.', s: 'She says they have "nothing in common" — until the end, when she changes her mind.' },
                { q: 'Why does Ben use tweezers?', a: 'so his fingers will not smudge the stamps', w: ['to split rocks open', 'because the stamps are hot', 'to label the egg carton'], h: 'Find the word <i>tweezers</i> in paragraph 3.', s: 'He uses them "so his fingers won’t smudge them."' },
                { q: 'What most likely changes the sister’s mind?', a: 'seeing how the boys enjoy and learn each other’s hobby when they swap', w: ['finding a rock of her own', 'a letter from Kenya', 'a stamp club meeting'], h: 'What happens just before she says "maybe you two are more alike"?', s: 'She speaks right after the swap, when each boy learns the other’s careful way of handling his collection.' },
                { q: 'Find TWO details in paragraph 4 that show how the boys are alike.', open: 'Each collection is organized carefully, and each boy can tell you facts about every piece. (Also correct: each item has a story; both are always looking for "the next one.")', check: ['Gives two different details', 'Both details come from paragraph 4 and fit BOTH boys'], h: 'Look for <i>each</i> and <i>both</i>.' },
            ],
        },
        {
            title: 'Hazel and Pip', html: P([
                `In a tall oak at the edge of a meadow lived two squirrels, Hazel and Pip. They were sisters, born in the same nest the spring before, and they had the same bushy red tails.`,
                `When the leaves began to turn, Hazel got busy. Every morning she gathered acorns and buried them in dozens of hiding places around the meadow — some under the fence post, some beside the big rock, and some near the creek. "Winter is coming," she said. "I want to be ready."`,
                `Pip had other ideas. She spent the bright fall days chasing leaves, leaping between branches, and napping in the sun. "There are acorns everywhere," she said with a yawn. "Why worry?"`,
                `Then the first snow came. It covered the meadow in a thick white blanket, and the acorns on the ground disappeared. Hazel sniffed her way to the fence post and dug out a meal. Pip searched and searched but found nothing. Her stomach rumbled.`,
                `Hazel could have said, "I told you so." Instead, she shared her acorns with her sister. When spring came, the two squirrels gathered food side by side, and Pip buried twice as many acorns as she ate.`]),
            qs: [
                { q: 'How were Hazel and Pip alike?', a: 'They were sisters with the same bushy red tails.', w: ['They both buried acorns in the fall.', 'They both found food after the snow.', 'They both napped all fall.'], h: 'Reread paragraph 1.', s: 'Paragraph 1 says they were sisters with the same tails. Each wrong choice is true of only one squirrel.' },
                { q: 'How did the sisters spend the fall differently?', a: 'Hazel stored acorns, while Pip played and rested.', w: ['Pip stored acorns, while Hazel played and rested.', 'Hazel lived in the oak, while Pip lived by the creek.', 'Hazel ate acorns, while Pip ate berries.'], h: 'Compare paragraphs 2 and 3.', s: 'Hazel buried acorns; Pip chased leaves and napped. One choice reverses them, and both lived in the oak.' },
                { q: 'What happened when the snow came?', a: 'Hazel found her buried acorns, but Pip found nothing.', w: ['Both squirrels found plenty of acorns.', 'Pip found acorns, but Hazel found nothing.', 'Both squirrels moved to a new tree.'], h: 'Reread paragraph 4.', s: 'Hazel dug out a meal at the fence post; Pip "searched and searched but found nothing."' },
                { q: 'In paragraph 5, the word "Instead" shows that Hazel—', a: 'did something different from what she could have done', w: ['did the same thing as Pip had done', 'went to sleep for the winter', 'moved away from the meadow'], h: 'What could Hazel have said? What did she do?', s: '<i>Instead</i> signals a contrast: rather than saying "I told you so," she shared.' },
                { q: 'How was Pip different in the spring than she had been in the fall?', a: 'She worked to store food instead of only playing.', w: ['She napped even more.', 'She stopped speaking to Hazel.', 'She moved to the creek.'], h: 'Read the last sentence of the story.', s: 'In spring she gathered food beside Hazel and buried more than she ate.' },
                { q: 'Compare how each squirrel felt when the snow came. Give a detail for each.', open: 'Hazel felt calm and ready: she sniffed her way to the fence post and dug out a meal. Pip felt worried and hungry: she searched and searched, found nothing, and her stomach rumbled.', check: ['Tells a feeling for Hazel AND for Pip', 'Backs each feeling with a detail from paragraph 4'], h: 'Look at what each squirrel does in paragraph 4.' },
            ],
        },
        {
            title: 'The Quiet Room and the Loud Room', html: P([
                `Lena has two favorite rooms at Oak Hill Elementary, and they could not be more different. One is the library. The other is the music room, right across the hall.`,
                `The library is the quietest place in the school. Its carpet swallows the sound of footsteps, and the only noises are the whisper of turning pages and the beep of the scanner at the checkout desk. Ms. Park, the librarian, keeps the lights soft and the beanbag chairs in a cozy corner. Lena goes there when she wants to disappear into a story.`,
                `The music room, in contrast, is the loudest place in the school. Drums thump, xylophones ping, and twenty-five voices practice the same song until the windows seem to hum. Mr. Diaz, the music teacher, claps out rhythms and stomps his foot to keep the beat. Lena goes there when she wants to make noise with her friends.`,
                `Still, the two rooms have more in common than you might think. In both rooms, students learn to listen carefully — to a story’s words in one and to a song’s notes in the other. Both rooms have shelves full of things to borrow: books in the library and instruments in the music room. And both teachers give the same rule on the first day of school: "Treat everything here like it belongs to your best friend."`,
                `Lena thinks that is exactly why she loves them both.`]),
            qs: [
                { q: 'How is the library different from the music room?', a: 'The library is quiet, but the music room is loud.', w: ['The library is loud, but the music room is quiet.', 'The library has a teacher, but the music room does not.', 'The library has shelves, but the music room does not.'], h: 'Compare the first sentences of paragraphs 2 and 3.', s: 'The library is "the quietest place," the music room "the loudest." Both rooms have a teacher and shelves.' },
                { q: 'Which is true of BOTH rooms?', a: 'They have shelves of things students can borrow.', w: ['They have beanbag chairs.', 'They are full of drums.', 'They are the quietest place in the school.'], h: 'Paragraph 4 is about what the rooms share.', s: 'Paragraph 4: "Both rooms have shelves full of things to borrow." The other choices fit one room only.' },
                { q: 'Write the signal phrase in paragraph 3 that shows the music room is being contrasted with the library.', text: 'in contrast', h: 'Look in the first sentence of paragraph 3.', s: '<i>In contrast</i> tells the reader a difference is coming.' },
                { q: 'Paragraph 4 is mostly about—', a: 'how the two rooms are alike', w: ['how the two rooms are different', 'how to check out a book', 'why Lena likes drums'], h: 'Read its first sentence.', s: '"The two rooms have more in common than you might think" — then it lists likenesses.' },
                { q: 'What rule do both teachers give?', a: 'Treat everything here like it belongs to your best friend.', w: ['Always whisper in this room.', 'Keep the beat with your foot.', 'Return everything in one week.'], h: 'Find the quotation in paragraph 4.', s: 'Both teachers give the same rule, quoted at the end of paragraph 4.' },
                { q: 'Why does Lena go to each room? Explain how her reasons are different.', open: 'Lena goes to the library when she wants to disappear into a story, and to the music room when she wants to make noise with her friends. One room is for quiet time alone with a book; the other is for loud fun with others.', check: ['Gives Lena’s reason for each room', 'Explains how the two reasons differ'], h: 'Read the last sentence of paragraphs 2 and 3.' },
            ],
        },
        {
            title: 'Two Markets', html: P([
                `Mei lives in a small town in Ohio. Every Saturday morning she helps her dad at the farmers market in the town square, where he sells honey from his beehives. This summer, Mei and her mom flew to Taiwan to visit Auntie Lin, who runs a food stall at a night market in the city of Taipei.`,
                `The farmers market opens at seven in the morning, while the air is still cool. Farmers set up white tents in neat rows and fill their tables with sweet corn, tomatoes, and jars of jam. Shoppers stroll slowly with cloth bags, chatting with the farmers about the weather. By noon the tents come down, and the square is empty again.`,
                `The night market, in contrast, does not even start until the sun goes down. Mei followed Auntie Lin down a narrow street glowing with red and yellow lights. Hundreds of people squeezed past stalls selling grilled corn, bubble tea, and steaming buns. Sizzling woks, music, and sellers calling out prices made the air buzz. The crowd kept growing until almost midnight.`,
                `Still, Mei noticed that the two markets had a lot in common. At both, people sold food they had grown or made themselves. At both, sellers knew their regular customers by name. And at both, a free sample was the best way to make a sale. Auntie Lin handed out tiny cups of her peanut soup, just as Dad hands out honey on wooden sticks.`,
                `On her last night in Taipei, Mei helped at the stall. She smiled at every customer and handed out samples. "You’re a natural," Auntie Lin said. Mei laughed. "I’ve had a lot of practice," she said. "Just on a different schedule."`]),
            qs: [
                { q: 'How are the two markets different in WHEN they happen?', a: 'The farmers market is in the morning; the night market starts after dark.', w: ['The farmers market starts after dark; the night market is in the morning.', 'Both markets are open all day and all night.', 'The farmers market is on Sundays; the night market is on Saturdays.'], h: 'Compare the first sentences of paragraphs 2 and 3.', s: 'The farmers market opens at seven in the morning and closes by noon; the night market starts when the sun goes down. One choice swaps the markets, and the story never says the markets are open all the time.' },
                { q: 'Which is true of BOTH markets?', a: 'Sellers know their regular customers by name.', w: ['Sellers set up white tents in neat rows.', 'The crowd keeps growing until almost midnight.', 'The stalls glow with red and yellow lights.'], h: 'Paragraph 4 lists what the markets share. Look for the word <i>both</i>.', s: 'Paragraph 4 says, "At both, sellers knew their regular customers by name." The tents belong to the farmers market; the midnight crowd and the lights belong to the night market.' },
                { q: 'Write the signal phrase in paragraph 3 that shows the night market is being contrasted with the farmers market.', text: 'in contrast', h: 'Look in the first sentence of paragraph 3.', s: '<i>In contrast</i> tells the reader that a difference is coming: the night market starts at sundown, not in the morning.' },
                { q: 'In paragraph 4, the words "just as" show that Auntie Lin and Dad—', a: 'use the same trick to make sales', w: ['sell the same kind of food', 'live in the same town', 'do not get along'], h: 'What do Auntie Lin and Dad both hand out?', s: '<i>Just as</i> is a compare signal. Both give free samples (peanut soup and honey). They sell different foods and live in different countries.' },
                { q: 'Which words best describe the SOUNDS of each market?', a: 'The farmers market is calm and chatty; the night market is loud and busy.', w: ['The farmers market is loud and busy; the night market is calm and chatty.', 'Both markets are completely silent.', 'Both markets are full of sizzling woks and music.'], h: 'Compare what people hear in paragraph 2 with what they hear in paragraph 3.', s: 'Shoppers stroll and chat at the farmers market. At the night market, woks sizzle, music plays and sellers call out prices, so "the air buzz[es]."' },
                { q: 'What does Mei mean when she says, "Just on a different schedule"? Use details from the story.', open: 'Mei means that selling at Auntie Lin’s stall is like helping Dad at the farmers market: she already knows how to greet customers and hand out samples. The only big difference is the time. The farmers market is in the morning, but the night market is at night.', check: ['Explains how the work at both markets is alike', 'Names the difference in time, with a detail from the story'], lines: 4, h: 'Where did Mei get her "practice"? When does each market happen?' },
            ],
        },
        {
            title: 'Captain and Co-Captain', html: P([
                `When Ms. Ortiz announced that Diego and Hannah would lead the Robotics Club this year, half the club groaned. Everyone knew they were both brilliant builders. And everyone knew they could not agree on anything.`,
                `Diego was a talker. In meetings he jumped up to sketch ideas on the whiteboard, his marker squeaking as fast as he spoke. He loved to try things right away. "Let’s just build it and see what happens!" he would say, already reaching for a screwdriver.`,
                `Hannah was a listener. She sat at the back table with her notebook, writing down every idea, even the ones that sounded silly. Before she touched a single part, she drew careful plans with measurements. "If we test it on paper first," she said, "we won’t waste our parts."`,
                `Two weeks before the regional contest, their robot kept tipping over on the ramp. Diego wanted to rebuild the whole base that afternoon. Hannah wanted to study the problem first. They argued until Ms. Ortiz asked each of them to try their own way for one day.`,
                `The next morning, Hannah had found the problem in her notes: the battery was mounted too high, which made the robot top-heavy. But it was Diego’s quick hands that moved it lower in ten minutes. The robot rolled up the ramp without a wobble. At the contest the team won second place, and the two captains shared the stage, Hannah holding the notebook and Diego holding the robot.`]),
            qs: [
                { q: 'How are Diego and Hannah alike?', a: 'Both are brilliant builders who lead the club.', w: ['Both like to try ideas right away.', 'Both sit at the back table and take notes.', 'Both want to rebuild the whole base.'], h: 'Reread paragraph 1.', s: 'Paragraph 1 says they were both brilliant builders, and both are the club’s leaders. Each wrong choice is true of only one of them.' },
                { q: 'How do Diego and Hannah work differently?', a: 'Diego builds right away; Hannah plans carefully first.', w: ['Hannah builds right away; Diego plans carefully first.', 'Diego writes in a notebook; Hannah sketches on the whiteboard.', 'Diego works alone; Hannah works with Ms. Ortiz.'], h: 'Compare paragraph 2 with paragraph 3.', s: 'Diego says, "Let’s just build it," while Hannah draws plans "before she touched a single part." Two choices swap the captains, and the last one is not in the story.' },
                { q: 'In paragraph 1, which word shows a LIKENESS between Diego and Hannah? Write the word.', text: 'both', h: 'Find the compare signal word in the second sentence.', s: '"They were <i>both</i> brilliant builders." <i>Both</i> tells you the same thing is true of each of them.' },
                { q: 'How did each captain help fix the ramp problem?', a: 'Hannah found the cause in her notes, and Diego fixed it quickly.', w: ['Diego found the cause in his notes, and Hannah fixed it quickly.', 'Ms. Ortiz fixed the robot by herself.', 'Diego rebuilt the whole base, and Hannah watched.'], h: 'Reread paragraph 5. Who found the problem? Who moved the battery?', s: 'Hannah found that the battery was too high; Diego’s quick hands moved it lower. Each captain’s strength was needed.' },
                { q: 'What does the ending show about the two captains?', a: 'Their different strengths work best together.', w: ['Hannah’s way is always better than Diego’s.', 'They decide to stop working together.', 'Diego wins the contest by himself.'], h: 'Think about who holds what on the stage.', s: 'They share the stage, one with the notebook (planning) and one with the robot (building), which shows that the team needed both ways of working.' },
                { q: 'Complete the chart: write at least one detail for Diego only, for both captains, and for Hannah only.', open: '<b>Diego only:</b> a talker; sketches on the whiteboard; tries things right away; moved the battery with quick hands. <b>Both:</b> brilliant builders; lead the Robotics Club; shared the stage at the contest. <b>Hannah only:</b> a listener; writes every idea in a notebook; draws plans with measurements; found the battery problem.', check: ['Diego-only detail is not true of Hannah', 'Both detail is true of BOTH captains', 'Hannah-only detail is not true of Diego'], lines: 1, org: VENN('Diego', 'Hannah'), h: 'Paragraphs 2 and 3 describe each captain. Paragraphs 1 and 5 tell what they share.' },
            ],
        },
    ];

    const PAIRS = [
        {
            title: 'Two Kinds of Bees', html: PAIR('Honeybees', [
                `Honeybees live in large groups called colonies. One hive can hold 20,000 to 60,000 bees, and almost all of them are female worker bees. Each colony has one queen, whose job is to lay eggs. Worker bees visit flowers to collect nectar and pollen. As they travel from flower to flower, they carry pollen that helps plants make seeds and fruit.`,
                `Back at the hive, the workers turn nectar into honey and store it in wax combs. The honey is the colony’s food for winter. When cold weather comes, the bees huddle together in a tight ball and shiver their muscles to make heat. A strong honeybee colony can survive for many years.`],
                'Bumblebees', [
                `Bumblebees are larger and fuzzier than honeybees, and their colonies are much smaller, usually a few hundred bees or fewer. Like honeybees, each colony has a queen, and the workers gather nectar and pollen from flowers, helping plants make seeds and fruit.`,
                `Bumblebees store only a little food, though — just enough for a few days. When winter comes, the whole colony dies except for the new young queens. Each queen digs into the soil and sleeps until spring, when she starts a brand-new colony on her own. Bumblebees can also do something honeybees cannot: they grab a flower and buzz their wing muscles hard to shake the pollen loose. Tomato plants need this "buzz pollination."`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'Each colony has a queen, and workers collect nectar and pollen.', w: ['The whole colony survives the winter together.', 'The queen sleeps in the soil all winter.', 'The bees make honey for people to sell.'], h: 'Look for the word <i>Like</i> in Passage B — it points back to Passage A.', s: 'Both passages say there is a queen and that workers gather nectar and pollen. Surviving together is only in A, sleeping in the soil is only in B, and selling honey is in neither.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'The bees shiver their muscles to make heat in winter.', w: ['The bees help plants make seeds and fruit.', 'Young queens dig into the soil.', 'Each colony has a queen.'], h: 'Check each choice against Passage B. If B says it too, it is not "only A."', s: 'Shivering to stay warm is only in Passage A. Helping plants and having a queen are in both; digging queens are in B.' },
                { q: 'How are bumblebee colonies different from honeybee colonies?', a: 'They are much smaller, and most of the colony dies in winter.', w: ['They are much larger and live for many years.', 'They have no queen at all.', 'They store lots of honey in wax combs.'], h: 'Read the first sentence of each paragraph in Passage B.', s: 'Passage B says bumblebee colonies are much smaller and only new queens survive winter. The other choices describe honeybees or are false.' },
                { q: 'What can bumblebees do that honeybees cannot?', a: 'shake pollen loose by buzzing their wing muscles', w: ['collect nectar from flowers', 'live in a colony with a queen', 'make honey'], h: 'Find the words "something honeybees cannot."', s: 'Passage B: buzz pollination. Honeybees also collect nectar, have a queen and make honey.' },
                { q: 'In Passage B, the word <i>though</i> in "Bumblebees store only a little food, though" signals—', a: 'a difference from honeybees', w: ['a likeness to honeybees', 'the order of events', 'an example'], h: 'Honeybees store a lot of food. Bumblebees store only a little.', s: '<i>Though</i> works like <i>however</i>: it signals a contrast.' },
                { q: 'Explain how honeybees and bumblebees get through the winter differently. Use a detail from EACH passage.', open: 'Honeybees stay together: the whole colony huddles in a ball, shivers to make heat and eats stored honey (Passage A). Bumblebees do not: the colony dies except for the new queens, who sleep in the soil until spring (Passage B).', check: ['Tells what honeybees do in winter (Passage A)', 'Tells what bumblebees do in winter (Passage B)', 'Makes the difference clear (but, however, unlike…)'], h: 'Look at the second paragraph of each passage.' },
            ],
        },
        {
            title: 'Camels and Llamas', html: PAIR('Ships of the Desert', [
                `Camels live in the deserts of northern Africa and Asia. They are famous for their humps. A camel’s hump does not hold water, as many people think. It holds fat, which the camel’s body can use for energy when food is hard to find.`,
                `Camels can go many days without drinking and then gulp down a huge amount of water at once. Their wide, padded feet keep them from sinking into the sand, and long eyelashes protect their eyes from blowing dust. For thousands of years, people have used camels to carry heavy loads across the desert.`],
                'Mountain Helpers', [
                `Llamas live high in the Andes Mountains of South America. They are relatives of camels, but they have no humps and are much smaller. Llamas have thick, woolly coats that keep them warm in the cold mountain air, and people weave their wool into blankets and rope.`,
                `Like camels, llamas are strong, sure-footed pack animals, and people in the Andes have used them to carry loads for thousands of years. Llamas are also known for spitting when they are annoyed — usually at other llamas, not at people. Today, some farmers in North America keep llamas to guard their sheep from coyotes.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'People have used the animals to carry loads for thousands of years.', w: ['The animals store fat in their humps.', 'The animals have thick wool for cold weather.', 'The animals guard sheep from coyotes.'], h: 'Find the sentence in Passage B that starts with "Like camels."', s: 'Both passages say people have used the animals as pack animals for thousands of years. Humps are only in A; wool and guarding sheep are only in B.' },
                { q: 'How are the HOMES of camels and llamas different?', a: 'Camels live in deserts; llamas live in mountains.', w: ['Camels live in mountains; llamas live in deserts.', 'Both live in the Andes Mountains.', 'Camels live in South America; llamas live in Asia.'], h: 'Read the first sentence of each passage.', s: 'Camels: deserts of Africa and Asia. Llamas: the Andes Mountains of South America.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'A camel’s hump holds fat, not water.', w: ['Camels and llamas are related.', 'The animals carry loads for people.', 'People weave the animal’s wool.'], h: 'Check each choice against Passage B.', s: 'Only Passage A explains the hump. That the animals are related and that wool is woven come from B; carrying loads is in both.' },
                { q: 'Which body features help each animal live in its home?', a: 'Camels have wide, padded feet for sand; llamas have woolly coats for the cold.', w: ['Camels have woolly coats for the cold; llamas have padded feet for sand.', 'Both have humps for storing water.', 'Both have long eyelashes for the snow.'], h: 'Look for body parts in each passage and what they are for.', s: 'Padded feet keep camels from sinking in sand; wool keeps llamas warm. One choice swaps them, and humps hold fat, not water.' },
                { q: 'Passage B says, "Like camels, llamas are strong, sure-footed pack animals." The word <i>Like</i> signals—', a: 'a likeness', w: ['a difference', 'a cause', 'a time order'], h: 'Is the sentence telling how llamas are the same as camels or different from them?', s: '<i>Like</i> is a compare signal: both animals are pack animals.' },
                { q: 'Complete the chart: write at least one fact for camels only, for both animals, and for llamas only.', open: '<b>Camels only:</b> live in deserts of Africa and Asia; have humps that hold fat; padded feet; long eyelashes. <b>Both:</b> related to each other; pack animals that carry loads for people; used for thousands of years. <b>Llamas only:</b> live in the Andes Mountains; no hump; woolly coats; spit at other llamas; guard sheep.', check: ['Camels-only fact comes from Passage A and is not true of llamas', 'Both fact is in BOTH passages', 'Llamas-only fact comes from Passage B and is not true of camels'], lines: 1, org: VENN('Camels', 'Llamas'), h: 'For "Both," look for the sentence that starts with "Like camels."' },
            ],
        },
        {
            title: 'Space Rocks and Dirty Snowballs', html: PAIR('Asteroids', [
                `Asteroids are rocky or metal objects that orbit the Sun. Most of them travel in a wide ring called the asteroid belt, between the orbits of Mars and Jupiter. Some asteroids are as small as a car. The largest, Ceres, is about 590 miles across — so big that scientists also call it a dwarf planet.`,
                `Asteroids do not glow or grow tails. Through a telescope they look like tiny points of light, which is why their name means "starlike." Scientists study asteroids because they are leftovers from the time, about 4.6 billion years ago, when the planets formed.`],
                'Comets', [
                `Comets are often called "dirty snowballs" because they are made of ice mixed with dust and rock. Like asteroids, they orbit the Sun and are left over from the birth of the solar system. But most comets spend their time far beyond the planets, in the cold outer edges of the solar system.`,
                `When a comet’s path brings it close to the Sun, its ice begins to turn into gas. The gas and dust form a glowing cloud and a long tail that can stretch for millions of miles and points away from the Sun. Some comets, like Halley’s Comet, return again and again. Halley’s Comet can be seen from Earth about every 76 years.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'Both orbit the Sun and are left over from when the solar system formed.', w: ['Both grow long, glowing tails.', 'Both travel mostly in the asteroid belt.', 'Both are made mostly of ice.'], h: 'Passage B has a sentence that begins "Like asteroids."', s: 'Both passages say they orbit the Sun and are leftovers from the solar system’s birth. Tails and ice belong to comets; the asteroid belt to asteroids.' },
                { q: 'How are comets different from asteroids?', a: 'Comets are made of ice and dust and grow tails near the Sun.', w: ['Comets are made of rock and metal and never glow.', 'Comets travel mostly between Mars and Jupiter.', 'Comets are always larger than dwarf planets.'], h: 'Compare what each is made of and what happens near the Sun.', s: 'Passage B: comets are icy "dirty snowballs" that grow glowing tails. The first two choices describe asteroids, and the last is not in either passage.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'The name <i>asteroid</i> means "starlike."', w: ['Halley’s Comet returns about every 76 years.', 'The objects orbit the Sun.', 'The tail points away from the Sun.'], h: 'Check each choice against Passage B.', s: 'Only Passage A explains the name. Orbiting the Sun is in both; Halley’s Comet and tails are only in B.' },
                { q: 'Which sentence from Passage B uses a signal word to show a DIFFERENCE?', a: '"But most comets spend their time far beyond the planets."', w: ['"Like asteroids, they orbit the Sun."', '"When a comet’s path brings it close to the Sun, its ice begins to turn into gas."', '"Some comets, like Halley’s Comet, return again and again."'], h: 'Look for a contrast word: but, however, unlike…', s: '<i>But</i> signals a contrast with asteroids, which stay in the asteroid belt. <i>Like asteroids</i> signals a likeness; <i>when</i> signals time; and <i>like Halley’s Comet</i> gives an example.' },
                { q: 'Through a telescope, how might a comet near the Sun look different from an asteroid?', a: 'The comet has a glowing cloud and tail; the asteroid looks like a point of light.', w: ['The comet looks like a point of light; the asteroid has a tail.', 'Both look exactly the same.', 'The asteroid glows brighter because it is made of ice.'], h: 'Find how each one LOOKS in its passage.', s: 'A says asteroids look like tiny points of light and do not grow tails; B says comets near the Sun grow a glowing cloud and tail.' },
                { q: 'Tell one way asteroids and comets are alike and one way they are different. Name the passage each fact comes from.', open: 'Asteroids and comets are alike because both orbit the Sun and are leftovers from when the planets formed (both passages). They are different because asteroids are made of rock or metal and do not grow tails (Passage A), but comets are made of ice and dust and grow glowing tails near the Sun (Passage B).', check: ['Gives one likeness found in both passages', 'Gives one difference with a fact from each passage', 'Names the passages'], lines: 4, h: 'Use the "Like asteroids" sentence for the likeness.' },
            ],
        },
        {
            title: 'Life in the Cold', html: PAIR('Polar Bears', [
                `Polar bears live in the Arctic, the icy region around the North Pole. They are the largest meat-eating animals that live on land. Under their thick, white-looking fur, their skin is black, which helps soak up the Sun’s warmth. A thick layer of fat, called blubber, keeps them warm in freezing water.`,
                `Polar bears are strong swimmers, but they hunt mostly from the sea ice, waiting beside holes where seals come up to breathe. As the Arctic gets warmer, the sea ice melts earlier each spring, and polar bears have less time to hunt.`],
                'Emperor Penguins', [
                `Emperor penguins live in Antarctica, the icy land around the South Pole. They are the largest of all penguins. Penguins are birds, but they cannot fly. Instead, their wings work like flippers, and they "fly" through the water to catch fish, squid, and tiny shrimplike animals called krill.`,
                `Like polar bears, emperor penguins have a layer of blubber to hold in heat. They also have tightly packed feathers that keep cold water away from their skin. During winter storms, thousands of emperor penguins huddle together in a huge group to share their warmth.`]),
            qs: [
                { q: 'Both passages tell that the animals—', a: 'have a layer of blubber to stay warm', w: ['have black skin', 'cannot fly', 'hunt seals beside holes in the ice'], h: 'Find the sentence in Passage B that starts with "Like polar bears."', s: 'Both passages mention blubber. Black skin and hunting seals are only in A; not flying is only in B.' },
                { q: 'How are the places where the animals live different?', a: 'Polar bears live near the North Pole; emperor penguins live near the South Pole.', w: ['Both live near the North Pole.', 'Polar bears live in Antarctica; penguins live in the Arctic.', 'Both live in warm places.'], h: 'Read the first sentence of each passage.', s: 'A: the Arctic, around the North Pole. B: Antarctica, around the South Pole. One choice swaps them.' },
                { q: 'Which detail is found ONLY in Passage B?', a: 'The animals huddle in a huge group to share warmth.', w: ['The animals have blubber.', 'The sea ice is melting earlier.', 'The animals have black skin.'], h: 'Check each choice against Passage A.', s: 'Huddling is only in B. Blubber is in both; melting ice and black skin are only in A.' },
                { q: 'How do the two animals get food differently?', a: 'Polar bears wait by holes in the ice for seals; penguins swim to catch fish and krill.', w: ['Polar bears swim to catch krill; penguins wait by holes for seals.', 'Both eat mostly plants.', 'Both hunt seals from the ice.'], h: 'Find the hunting details in each passage.', s: 'A: polar bears hunt seals from the sea ice. B: penguins "fly" through the water for fish, squid and krill.' },
                { q: 'In Passage B, the word <i>Instead</i> tells you that penguins—', a: 'use their wings differently from birds that fly', w: ['fly just like other birds', 'live in the same place as polar bears', 'eat the same food as polar bears'], h: 'Read the sentence just before "Instead."', s: 'Penguins cannot fly; <i>instead</i> their wings work like flippers. The word signals a contrast.' },
                { q: 'Both animals live in very cold places. Explain one way EACH animal stays warm, using a detail from each passage.', open: 'Polar bears stay warm with blubber and black skin that soaks up the Sun’s warmth (Passage A). Emperor penguins stay warm with blubber, tightly packed feathers, and by huddling together in storms (Passage B).', check: ['Gives a way polar bears stay warm (Passage A)', 'Gives a way penguins stay warm (Passage B)'], h: 'Look for the words <i>warm</i> and <i>heat</i> in each passage.' },
            ],
        },
        {
            title: 'Homes Made from What Is Near', html: PAIR('Adobe Homes', [
                `In the dry Southwest of the United States, people have built homes from adobe for hundreds of years. Adobe bricks are made from mud, sand, and straw. Builders press the mix into wooden forms and leave the bricks to bake in the hot sun.`,
                `Thick adobe walls work like a sponge for heat. During the day they soak up warmth slowly, so the inside stays cool. At night, when the desert air turns chilly, the walls give the warmth back. The Pueblo people of New Mexico built adobe villages several stories tall, and some, like Taos Pueblo, are still lived in today.`],
                'Igloos', [
                `In the far North, Inuit hunters have built igloos as winter shelters while traveling across the ice. An igloo is made from blocks of hard, packed snow, cut with a long knife and stacked in a spiral that leans inward to form a dome.`,
                `It might seem strange to build a warm shelter out of snow, but snow is full of tiny air pockets that keep heat from escaping. With a small lamp and the warmth of people’s bodies, the inside of an igloo can be much warmer than the freezing air outside. Like adobe builders, igloo builders use a material that is all around them and costs nothing.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'Builders use a material that is found all around them.', w: ['The homes are built from snow.', 'The walls keep the inside cool during the day.', 'Some homes are several stories tall.'], h: 'Read the last sentence of Passage B.', s: '"Like adobe builders, igloo builders use a material that is all around them." Snow is only in B; staying cool and tall villages are only in A.' },
                { q: 'How is an igloo different from an adobe home?', a: 'An igloo is made of snow blocks and keeps people warm in freezing cold.', w: ['An igloo is made of mud bricks baked in the sun.', 'An igloo is a village several stories tall.', 'An igloo keeps people cool in the desert.'], h: 'Compare what each home is made of and what weather it is for.', s: 'Igloos are snow and keep out the cold; the other choices describe adobe homes.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'Some of these homes are still lived in today.', w: ['The homes use material that costs nothing.', 'The blocks are stacked in a spiral.', 'The homes are warmed by a small lamp.'], h: 'Check each choice. Where did you read it?', s: 'Taos Pueblo is "still lived in today" (A). Costing nothing, spirals and lamps are all in B.' },
                { q: 'The author says adobe walls "work like a sponge for heat." This means the walls—', a: 'soak up heat and give it back later', w: ['are soft and wet', 'let rain soak through', 'stay cold all the time'], h: 'Read the two sentences after this comparison.', s: 'A sponge soaks up water and lets it out later; the walls soak up warmth by day and give it back at night.' },
                { q: 'Why does each home suit its climate?', a: 'Adobe stays cool on hot days; snow traps warm air in a freezing place.', w: ['Adobe traps cold air; snow melts to cool people off.', 'Both homes are built to stay cold inside.', 'Both homes are made from straw.'], h: 'What does each passage say about heat?', s: 'A: walls soak up the day’s heat so it stays cool inside. B: air pockets in snow keep heat in.' },
                { q: 'How are adobe homes and igloos alike AND different? Write two sentences, using a detail from each passage.', open: 'Adobe homes and igloos are alike because both are built from a material that is all around and costs nothing. They are different because adobe is mud baked into bricks to stay cool in the hot desert, while an igloo is made of snow blocks to stay warm in the freezing North.', check: ['One sentence tells a likeness', 'One sentence tells a difference, with a detail from each passage', 'Uses a signal word (both, but, while, unlike…)'], lines: 4, h: 'For the likeness, read the last sentence of Passage B.' },
            ],
        },
        {
            title: 'Sending News Across America', html: PAIR('The Pony Express', [
                `In April 1860, the Pony Express began carrying mail between St. Joseph, Missouri, and Sacramento, California — a trip of about 1,900 miles. Riders on fast horses raced in a relay. Every 10 to 15 miles, a rider jumped onto a fresh horse at a station, and after about 75 to 100 miles, a new rider took the mail bag.`,
                `Galloping day and night through deserts and mountains, the riders could deliver a letter in about 10 days. That was much faster than a stagecoach. But the service was expensive, and it lasted only about 18 months.`],
                'The Telegraph', [
                `The telegraph sent messages as electric signals along metal wires. An operator tapped out each letter in Morse code, a system of short and long signals called dots and dashes. At the other end, another operator turned the signals back into words.`,
                `In October 1861, workers finished a telegraph line that stretched all the way across the United States. Now a message could cross the country in minutes instead of days. Just two days later, the Pony Express announced that it would close. Like the Pony Express riders, telegraph workers connected the East and the West — but they did it with wire instead of horses.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'Both carried messages between the East and the West.', w: ['Both used riders on fast horses.', 'Both used Morse code.', 'Both delivered messages in about 10 days.'], h: 'Read the last sentence of Passage B.', s: 'Both connected the East and the West. Horses and the 10-day trip are only the Pony Express; Morse code is only the telegraph.' },
                { q: 'How was the telegraph different from the Pony Express?', a: 'It sent messages over wires in minutes instead of by horse in days.', w: ['It sent messages by horse in days instead of over wires.', 'It was slower than the Pony Express.', 'It carried mail only inside California.'], h: 'Find "minutes instead of days" in Passage B.', s: 'The telegraph used electric signals over wire and took minutes. One choice reverses the two.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'Riders changed to fresh horses every 10 to 15 miles.', w: ['The telegraph line was finished in 1861.', 'Operators used dots and dashes.', 'The Pony Express closed soon after the telegraph line was finished.'], h: 'Check each choice against Passage B.', s: 'Changing horses is only in A. The other three facts come from Passage B.' },
                { q: 'What most likely caused the Pony Express to close?', a: 'The telegraph could send messages much faster.', w: ['The horses became too tired.', 'Nobody needed to send messages anymore.', 'Stagecoaches had become faster.'], h: 'What happened just two days before it closed?', s: 'The cross-country telegraph line was finished, and messages took minutes instead of days. Passage A also says the Pony Express was expensive.' },
                { q: 'In Passage B, the words <i>instead of</i> in "with wire instead of horses" signal—', a: 'a difference', w: ['a likeness', 'an example', 'a time order'], h: 'Did the telegraph use horses?', s: '<i>Instead of</i> signals a contrast: wire, not horses.' },
                { q: 'Was the Pony Express fast or slow? Answer by comparing it with something from EACH passage.', open: 'It depends on what you compare it with. Passage A says it was much faster than a stagecoach, delivering a letter in about 10 days. But Passage B shows the telegraph was far faster: a message crossed the country in minutes instead of days.', check: ['Compares the Pony Express with the stagecoach (Passage A)', 'Compares it with the telegraph (Passage B)', 'Gives a clear answer'], lines: 4, h: 'Passage A compares it with one thing; Passage B with another.' },
            ],
        },
        {
            title: 'Two Games Called Hockey', html: PAIR('Ice Hockey', [
                `Ice hockey is played on an ice rink by two teams of six players each, including a goalie. Players wear skates and use long sticks with a curved blade to pass and shoot a hard rubber disk called a puck. Players try to send the puck into the other team’s net to score a goal.`,
                `Because players move so fast and the puck can fly through the air, they wear helmets and lots of padding. Ice hockey grew up in Canada in the 1800s and is now popular in many cold countries.`],
                'Field Hockey', [
                `Field hockey is played on grass or artificial turf by two teams of eleven players each, including a goalie. Instead of a puck, players hit a small, hard ball. Their sticks have a hook at the bottom that is rounded on one side and flat on the other, and players may hit the ball only with the flat side.`,
                `Like ice hockey players, field hockey players try to send the ball into the other team’s net to score a goal. Field hockey is one of the most popular sports in countries such as India, the Netherlands, and Australia.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'Each team has a goalie and tries to score in the other team’s net.', w: ['Players wear skates.', 'Players hit a small ball.', 'Each team has eleven players.'], h: 'Look for the sentence that starts with "Like ice hockey players."', s: 'Both games have goalies and score goals in a net. Skates are only ice hockey; the ball and eleven players are only field hockey.' },
                { q: 'How is the playing surface different?', a: 'Ice hockey is played on ice; field hockey is played on grass or turf.', w: ['Ice hockey is played on grass; field hockey is played on ice.', 'Both are played on ice.', 'Both are played on grass.'], h: 'Read the first sentence of each passage.', s: 'An ice rink versus grass or artificial turf.' },
                { q: 'Which detail is found ONLY in Passage B?', a: 'Players may hit the ball only with the flat side of the stick.', w: ['Players use a hard rubber puck.', 'Players wear skates.', 'Each team has a goalie.'], h: 'Check each choice against Passage A.', s: 'The flat-side rule is only in B. The puck and skates are only in A; goalies are in both.' },
                { q: 'How many MORE players are on a field hockey team than on an ice hockey team? Write the number.', text: '5', acc: ['5', 'five'], h: 'Find the number of players in each passage, then subtract.', s: 'Field hockey has 11 players and ice hockey has 6: 11 − 6 = 5.' },
                { q: 'Which word in Passage B signals a DIFFERENCE from ice hockey?', a: 'Instead', w: ['Like', 'including', 'popular'], h: 'Which word means "in place of"?', s: '"<i>Instead</i> of a puck, players hit a small, hard ball" — a contrast. <i>Like</i> signals a likeness.' },
                { q: 'Complete the chart: write at least one fact for ice hockey only, for both games, and for field hockey only.', open: '<b>Ice hockey only:</b> played on ice; six players; skates; a puck; started in Canada. <b>Both:</b> two teams with goalies; sticks; score goals in a net. <b>Field hockey only:</b> grass or turf; eleven players; a small ball; hit only with the flat side; popular in India, the Netherlands and Australia.', check: ['Ice-hockey-only fact is not true of field hockey', 'Both fact is true of BOTH games', 'Field-hockey-only fact is not true of ice hockey'], lines: 1, org: VENN('Ice hockey', 'Field hockey'), h: 'Sticks, goals and goalies are in both passages.' },
            ],
        },
        {
            title: 'Earth’s Twin?', html: PAIR('Earth', [
                `Earth is the third planet from the Sun and the only place we know of that has life. About 70 percent of its surface is covered by oceans of liquid water. Its air, or atmosphere, is mostly nitrogen and oxygen. The atmosphere works like a blanket, keeping temperatures comfortable for plants and animals.`,
                `Earth is a rocky planet with mountains, valleys, and volcanoes. It spins around once every 24 hours, which gives us day and night, and it travels around the Sun once a year.`],
                'Venus', [
                `Venus is the second planet from the Sun, and it is sometimes called Earth’s twin. The two planets are nearly the same size, and both are rocky worlds with mountains and volcanoes. But that is where the likeness stops.`,
                `Venus is wrapped in thick clouds, and its atmosphere is mostly carbon dioxide. This heavy blanket traps so much heat that the surface reaches about 870 degrees Fahrenheit — hot enough to melt lead. There is no liquid water at all. Venus also spins very slowly. It takes longer to spin around once than it takes to travel all the way around the Sun!`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'The planet is rocky and has mountains and volcanoes.', w: ['The planet is covered by oceans.', 'The air is mostly carbon dioxide.', 'The planet spins once every 24 hours.'], h: 'Look at the first paragraph of Passage B.', s: 'Both passages say the planets are rocky with mountains and volcanoes. Oceans and the 24-hour spin are only Earth; carbon dioxide only Venus.' },
                { q: 'Why is Venus sometimes called Earth’s twin?', a: 'It is nearly the same size and is also rocky.', w: ['It has oceans and life.', 'It is the same temperature as Earth.', 'It is the third planet from the Sun.'], h: 'Read the sentence right after "Earth’s twin."', s: 'Passage B: nearly the same size, and both rocky. Venus has no water, is far hotter, and is the second planet.' },
                { q: 'In Passage B, the sentence "But that is where the likeness stops" tells the reader that—', a: 'the author is about to describe differences', w: ['the author is about to list more likenesses', 'the passage is about to end', 'Venus and Earth are exactly alike'], h: 'What does the paragraph after this sentence describe?', s: '<i>But</i> plus "the likeness stops" signals a switch to contrast — the next paragraph is all differences.' },
                { q: 'How are the two atmospheres different?', a: 'Earth’s keeps temperatures comfortable; Venus’s traps extreme heat.', w: ['Venus’s keeps temperatures comfortable; Earth’s traps extreme heat.', 'Both atmospheres are mostly oxygen.', 'Neither planet has an atmosphere.'], h: 'Both passages call the atmosphere a blanket. What does each blanket do?', s: 'Earth’s nitrogen-and-oxygen air keeps things comfortable; Venus’s carbon dioxide traps heat hot enough to melt lead.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'About 70 percent of the surface is covered by water.', w: ['The planet is rocky.', 'The surface is hot enough to melt lead.', 'The planet is second from the Sun.'], h: 'Check each choice against Passage B.', s: 'The oceans fact is only about Earth. Rocky is in both; melting lead and second from the Sun are about Venus.' },
                { q: 'Is "Earth’s twin" a good nickname for Venus? Use one likeness and one difference from the passages to explain.', open: 'Only partly. Venus is like Earth because it is nearly the same size and rocky, with mountains and volcanoes. But it is very different: its carbon dioxide air makes it hot enough to melt lead, and it has no liquid water, so it is not a true twin.', check: ['Gives a clear opinion', 'Uses one likeness from the passages', 'Uses one difference from the passages'], lines: 4, h: 'A twin should be alike in most ways. Is Venus?' },
            ],
        },
        {
            title: 'Our Class Project: Two Ideas', html: PAIR('We Need a Class Pet (by Marcus)', [
                `Our class should get a guinea pig. Taking care of a pet teaches responsibility, because someone has to feed it, give it fresh water, and clean its cage every day. We could make a job chart so everyone gets a turn.`,
                `A guinea pig is also calm and friendly, so it would comfort kids who feel nervous or sad. Some people worry about weekends, but families could take turns bringing it home. A pet would make our classroom feel like a family.`],
                'Let’s Plant a Garden (by Hana)', [
                `Our class should plant a vegetable garden outside our window. A garden teaches responsibility, because the plants need water, weeding, and care, or they will die. Everyone could have a job, from planting seeds to measuring how tall the sunflowers grow.`,
                `A garden is also a science lesson we can watch every day. Unlike a pet, a garden does not need anyone to take it home on weekends, and nobody in our class is allergic to tomatoes. At the end of the year, we could share our vegetables at a class picnic.`]),
            qs: [
                { q: 'Which reason do BOTH writers give?', a: 'Their project would teach responsibility.', w: ['Their project would comfort nervous kids.', 'Their project would be a science lesson.', 'Their project would end with a class picnic.'], h: 'Look at the second sentence of each passage.', s: 'Marcus and Hana both say their project "teaches responsibility." The other reasons are each given by only one writer.' },
                { q: 'Which problem does Hana say a garden avoids?', a: 'No one has to take it home on weekends.', w: ['It costs no money at all.', 'It never needs water.', 'It is calm and friendly.'], h: 'Find the word <i>Unlike</i> in Passage B.', s: '"Unlike a pet, a garden does not need anyone to take it home on weekends." Hana says plants DO need water.' },
                { q: 'How do the writers’ ideas about jobs compare?', a: 'Both want every student to have a job.', w: ['Only Marcus wants students to have jobs.', 'Only Hana wants students to have jobs.', 'Neither writer mentions jobs.'], h: 'Search both passages for the word <i>job</i>.', s: 'Marcus suggests a job chart so everyone gets a turn; Hana says everyone could have a job.' },
                { q: 'Hana writes that "nobody in our class is allergic to tomatoes." What is she suggesting?', a: 'A garden may be safer than a pet for kids with allergies.', w: ['Tomatoes are her favorite food.', 'Marcus is allergic to tomatoes.', 'Pets cost less than gardens.'], h: 'Why mention allergies in an argument against a pet?', s: 'Some people are allergic to animals. By saying no one is allergic to tomatoes, Hana hints a garden avoids that problem.' },
                { q: 'Both passages were written mainly to—', a: 'persuade the class to choose a project', w: ['tell a funny story about a guinea pig', 'explain how to grow tomatoes', 'describe what happened at a picnic'], h: 'Look at the first sentence of each passage: "Our class should…"', s: 'Each writer argues for an idea with reasons, so both are trying to persuade.' },
                { q: 'Which writer makes the stronger case? Use one reason from EACH passage in your answer.', open: 'I think Hana makes the stronger case. Marcus says a guinea pig teaches responsibility and comforts nervous kids, but someone would have to take it home every weekend. Hana’s garden also teaches responsibility, and unlike a pet it does not need to go home on weekends and is a science lesson too.', check: ['Gives a clear choice', 'Uses one reason from Passage A', 'Uses one reason from Passage B', 'Uses a signal word (but, unlike, both, also…)'], lines: 5, h: 'Either choice is fine if you use a reason from each passage.' },
            ],
        },
        {
            title: 'When the Ground Erupts', html: PAIR('Volcanoes', [
                `A volcano is an opening in Earth’s surface where melted rock, called magma, pushes up from deep underground. When magma reaches the surface, it is called lava.`,
                `During an eruption, a volcano may pour out rivers of glowing lava or blast ash and rock high into the sky. Over many eruptions, cooled lava and ash pile up and can build a mountain. Some volcanoes, like Mauna Loa in Hawaii, have erupted many times in the last two hundred years, while others have been quiet for thousands of years.`],
                'Geysers', [
                `A geyser is a hot spring that shoots water and steam into the air. Deep underground, rainwater trickles down through cracks and collects near hot rock. Like a volcano, a geyser is powered by heat from inside Earth. But a geyser erupts hot water, not melted rock.`,
                `When the water underground gets hot enough, some of it turns to steam and bursts out of the ground, pushing the water above it into the air. Then the geyser refills, and the process starts again. Old Faithful in Yellowstone National Park erupts so often that visitors can watch it many times in a single day.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'Both are powered by heat from deep inside Earth.', w: ['Both shoot out water and steam.', 'Both build mountains out of lava.', 'Both erupt many times a day.'], h: 'Find the sentence that starts with "Like a volcano."', s: 'Heat from inside Earth powers both. Water and steam are geysers only; mountains of lava are volcanoes only; many times a day fits Old Faithful only.' },
                { q: 'What is the biggest difference between what volcanoes and geysers erupt?', a: 'Volcanoes erupt melted rock and ash; geysers erupt hot water and steam.', w: ['Volcanoes erupt hot water; geysers erupt lava.', 'Both erupt only ash.', 'Volcanoes erupt steam; geysers erupt ash.'], h: 'Read the sentence that starts with "But" in Passage B.', s: '"A geyser erupts hot water, not melted rock." One choice swaps them.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'Cooled lava and ash can build a mountain.', w: ['Old Faithful erupts many times a day.', 'Rainwater collects near hot rock.', 'Heat from inside Earth causes eruptions.'], h: 'Check each choice against Passage B.', s: 'Building a mountain is only in A. Old Faithful and rainwater are in B; heat from inside Earth is in both.' },
                { q: 'Which sentence from Passage B shows a LIKENESS?', a: '"Like a volcano, a geyser is powered by heat from inside Earth."', w: ['"But a geyser erupts hot water, not melted rock."', '"Then the geyser refills, and the process starts again."', '"A geyser is a hot spring that shoots water and steam into the air."'], h: 'Look for a compare signal word such as <i>like</i>, <i>both</i> or <i>also</i>.', s: '<i>Like a volcano</i> signals a likeness. <i>But</i> signals a difference, <i>Then</i> signals time order, and the last sentence only defines a geyser.' },
                { q: 'Based on both passages, which is easier for visitors to plan to see erupting?', a: 'Old Faithful, because it erupts many times in a single day', w: ['Mauna Loa, because it erupts every day', 'any volcano, because volcanoes never stop erupting', 'neither, because both erupt only once'], h: 'Compare how often each passage says eruptions happen.', s: 'Passage B says visitors can watch Old Faithful many times a day. Passage A says some volcanoes have been quiet for thousands of years.' },
                { q: 'Complete the chart: write at least one fact for volcanoes only, for both, and for geysers only.', open: '<b>Volcanoes only:</b> erupt magma/lava, ash and rock; can build mountains; some quiet for thousands of years. <b>Both:</b> erupt from the ground; powered by heat from inside Earth. <b>Geysers only:</b> hot springs; erupt hot water and steam; fed by rainwater; refill and erupt again (Old Faithful many times a day).', check: ['Volcano-only fact is not true of geysers', 'Both fact is true of BOTH', 'Geyser-only fact is not true of volcanoes'], lines: 1, org: VENN('Volcanoes', 'Geysers'), h: 'For "Both," find the sentence that starts with "Like a volcano."' },
            ],
        },
        {
            title: 'Coming Home to Lay Eggs', html: PAIR('Sea Turtles', [
                `Female sea turtles spend almost their whole lives in the ocean. But when it is time to lay eggs, they swim back to the same beach where they hatched, sometimes 20 or 30 years later and from hundreds or even thousands of miles away. Scientists think the turtles find their way by sensing Earth’s magnetic field, which works like an invisible map.`,
                `At night, the mother turtle crawls onto the sand, digs a hole with her back flippers, and lays about 100 eggs. Then she covers the nest and returns to the sea. About two months later, the tiny hatchlings dig their way out and scramble toward the water on their own.`],
                'Salmon', [
                `Salmon hatch from eggs in cold, freshwater streams. While they are still young, they swim downstream to the salty ocean, where they grow big and strong. A few years later, they make an amazing trip back to the very stream where they hatched. Like sea turtles, salmon may use Earth’s magnetic field to find their way across the ocean. Near home, they follow their sense of smell, because every stream has its own scent.`,
                `The trip upstream is hard. Salmon swim against strong currents and even leap up waterfalls. When a female reaches her home stream, she digs a nest in the gravel with her tail and lays thousands of eggs. Unlike sea turtles, most kinds of salmon die soon after laying their eggs.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'The animals return to the place where they hatched to lay their eggs.', w: ['The animals leap up waterfalls.', 'The mothers lay about 100 eggs in the sand.', 'The animals die soon after laying their eggs.'], h: 'Check each choice. Can you find it in Passage A AND in Passage B?', s: 'Both passages say the animals go back to where they hatched. Leaping waterfalls and dying after laying eggs are only in Passage B; laying about 100 eggs in the sand is only in Passage A.' },
                { q: 'Which detail is found ONLY in Passage B?', a: 'Every stream has its own scent.', w: ['The animals may sense Earth’s magnetic field.', 'The babies scramble to the water on their own.', 'The mother turtle covers her nest.'], h: 'Check each choice against Passage A. If A says it too, it is not "only B."', s: 'Only Passage B talks about smell and scent. The magnetic field is in both passages (look for "Like sea turtles"); the hatchlings and the covered nest are in Passage A.' },
                { q: 'How are the places where the eggs are laid different?', a: 'Sea turtles lay eggs in the sand on a beach; salmon lay eggs in the gravel of a stream.', w: ['Sea turtles lay eggs in the gravel of a stream; salmon lay eggs in the sand on a beach.', 'Both lay their eggs in the open ocean.', 'Both lay their eggs on a sandy beach.'], h: 'Find where each mother digs her nest.', s: 'Passage A: the turtle digs a hole in the sand. Passage B: the salmon digs a nest in the gravel of her home stream. One choice swaps them.' },
                { q: 'How does the number of eggs compare?', a: 'A salmon lays thousands of eggs, but a sea turtle lays about 100.', w: ['A sea turtle lays thousands of eggs, but a salmon lays about 100.', 'Both lay about 100 eggs.', 'Both lay thousands of eggs.'], h: 'Find a number of eggs in each passage.', s: 'Passage A says about 100 eggs; Passage B says thousands. The first wrong choice swaps the two animals.' },
                { q: 'Which word in the last paragraph of Passage B signals a DIFFERENCE between the two animals?', a: 'Unlike', w: ['Like', 'When', 'even'], h: 'Which word means "not the same as"?', s: '"<i>Unlike</i> sea turtles, most kinds of salmon die soon after laying their eggs" tells how salmon are different. <i>Like</i> signals a likeness, and <i>when</i> signals time.' },
                { q: 'How do sea turtles and salmon find their way home? Tell one way they are alike and one way they are different, using both passages.', open: 'They are alike because both may use Earth’s magnetic field like a map to find their way across the ocean (both passages). They are different because salmon also follow their sense of smell near home, since every stream has its own scent (Passage B). Passage A does not say that sea turtles use smell.', check: ['Gives one likeness found in both passages', 'Gives one difference, with a detail from a passage', 'Uses a signal word (both, like, but, unlike…)'], lines: 4, h: 'Look for "magnetic field" in both passages, and for "smell" in Passage B.' },
            ],
        },
        {
            title: 'Telling Time Long Ago', html: PAIR('Sundials', [
                `Long before clocks had batteries or gears, people told time with the Sun. A sundial is a flat dial with an upright piece called a gnomon (say NO-mon). As the Sun moves across the sky, the gnomon casts a shadow that slowly moves around the dial and points to the hour. The ancient Egyptians used shadow clocks more than 3,000 years ago.`,
                `A sundial is simple and never needs winding. It has one big problem, though: it works only when the Sun is shining. On cloudy days and at night, a sundial cannot tell you the time at all. It must also be set up to face the right direction, or its shadow will point to the wrong hour.`],
                'Hourglasses', [
                `An hourglass is made of two glass bulbs joined by a narrow neck. Sand trickles from the top bulb into the bottom one at a steady speed. When all the sand has fallen, a set amount of time has passed, perhaps three minutes or perhaps an hour. Then you flip the hourglass over to start again.`,
                `Like a sundial, an hourglass needs no batteries or electricity. However, it cannot tell you what time of day it is. It only measures how much time has passed. Because it works in any weather and in the dark, sailors long ago used hourglasses on their ships to keep track of time, day and night.`]),
            qs: [
                { q: 'Which idea is found in BOTH passages?', a: 'These timekeepers work without batteries or electricity.', w: ['They use a shadow to point to the hour.', 'They must be flipped over to start again.', 'They work only when the Sun is shining.'], h: 'Find the sentence in Passage B that begins with "Like a sundial."', s: 'Passage A says sundials were used "long before clocks had batteries," and Passage B says an hourglass, like a sundial, needs no batteries or electricity. The shadow and needing sunshine are only sundials; flipping is only hourglasses.' },
                { q: 'How is an hourglass different from a sundial?', a: 'It measures how much time has passed, not the time of day.', w: ['It tells the time of day, not how much time has passed.', 'It works only on sunny days.', 'It needs batteries to run.'], h: 'Read the sentences after "However" in Passage B.', s: 'Passage B says an hourglass "cannot tell you what time of day it is. It only measures how much time has passed." A sundial points to the hour. The other choices are wrong for an hourglass.' },
                { q: 'Which detail is found ONLY in Passage A?', a: 'The ancient Egyptians used shadow clocks.', w: ['Sailors used them on ships.', 'Sand falls at a steady speed.', 'They need no electricity.'], h: 'Check each choice against Passage B.', s: 'Only Passage A mentions the Egyptians. Sailors and falling sand are in Passage B; needing no electricity is in both.' },
                { q: 'Why was an hourglass more useful than a sundial on a ship at night?', a: 'An hourglass works in the dark, but a sundial needs sunshine.', w: ['A sundial is too heavy to carry on a ship.', 'An hourglass tells the time of day.', 'Sailors did not know how to read sundials.'], h: 'What does each passage say about darkness?', s: 'Passage A: a sundial cannot tell time at night. Passage B: an hourglass works in any weather and in the dark. The other choices are not in the passages, or are false.' },
                { q: 'In Passage B, which word signals a DIFFERENCE between hourglasses and sundials? Write the word.', text: 'However', acc: ['However', 'however'], h: 'Look in the second paragraph of Passage B for a contrast word.', s: '<i>However</i> tells you a difference is coming: an hourglass cannot tell the time of day.' },
                { q: 'Complete the chart: write at least one fact for sundials only, for both, and for hourglasses only.', open: '<b>Sundials only:</b> use the Sun’s shadow; a gnomon points to the hour; tell the time of day; do not work at night or on cloudy days; used by the ancient Egyptians. <b>Both:</b> ways to keep track of time long ago; need no batteries or electricity. <b>Hourglasses only:</b> sand falls through a narrow neck; measure how much time has passed; must be flipped over; work in the dark; used by sailors.', check: ['Sundials-only fact is not true of hourglasses', 'Both fact is true of BOTH', 'Hourglasses-only fact is not true of sundials'], lines: 1, org: VENN('Sundials', 'Hourglasses'), h: 'For "Both," find the sentence that starts with "Like a sundial."' },
            ],
        },
    ];

    LA.register({
        course: 'reading',
        id: 6,
        goals: [
            'Tell the difference between <b>comparing</b> (how things are alike) and <b>contrasting</b> (how they are different).',
            'Spot the <b>signal words</b> that show a likeness (<i>both, also, like, similarly</i>) or a difference (<i>but, however, unlike, while</i>).',
            'Compare the <b>same feature</b> of two things and sort details on a <b>Venn diagram</b>.',
            'Compare two characters, two settings, or two passages, and find the idea that is in <b>both</b>.',
            'Write your own compare-and-contrast sentences and paragraph.',
        ],
        reminder: 'Compare = alike (both, also, like, similarly). Contrast = different (but, however, unlike, while). Compare the SAME feature, and check that a "both" detail is really true of both.',
        tutorial: [
            {
                h: 'Alike and different',
                html: `<p>When you <b>compare</b>, you tell how two things are <b>alike</b>. When you <b>contrast</b>, you tell how they are
                    <b>different</b>. Authors do both all the time: two characters, two places, two animals, two inventions, two ideas.</p>
                    <div class="la-key"><b>Compare</b> = how things are the <b>same</b>. <b>Contrast</b> = how they are <b>different</b>.<br>Memory trick: com-<b>PAIR</b> — a matching pair. <b>CONTRA</b>-st — <i>contra</i> means “against,” like two sides that do not match.</div>
                    <div class="la-cols"><div><h4>Compare (alike)</h4><p>Frogs and toads <b>both</b> begin life as tadpoles.</p></div>
                    <div><h4>Contrast (different)</h4><p>Frogs have smooth, moist skin, <b>but</b> toads have dry, bumpy skin.</p></div></div>
                    <p>Why bother? Putting two things side by side helps you <b>notice</b> details you would miss if you looked at each one alone.
                    A toad’s bumpy skin only seems special once you know a frog’s skin is smooth!</p>`,
            },
            {
                h: 'Signal words: the road signs of comparing',
                html: `<p>Writers use <b>signal words</b> to tell you whether a likeness or a difference is coming. When you see one, slow down —
                    the answer to a question is often right there.</p>
                    <table><tr><th>Alike (compare)</th><th>Different (contrast)</th></tr>
                    <tr><td>both, also, too</td><td>but, however, yet</td></tr>
                    <tr><td>like, just as, the same as</td><td>unlike, instead, instead of</td></tr>
                    <tr><td>similarly, likewise, in the same way</td><td>while, whereas, in contrast, on the other hand</td></tr></table>
                    <div class="la-chips"><span><b>Like</b> camels, llamas carry loads.</span><span><b>Unlike</b> camels, llamas have no hump.</span><span>Ice is cold. <b>However</b>, an igloo is warm.</span></div>
                    <div class="la-warn"><b>Careful with <i>like</i>.</b> "I <i>like</i> pizza" is not a comparison. <i>Like</i> is a compare signal only when it means
                    "the same as": "<i>Like</i> her sister, Nia has curly hair."</div>`,
            },
            {
                h: 'Compare the SAME feature',
                html: `<p>A good comparison lines up details about the <b>same feature</b> — size with size, home with home, food with food.
                    Think of it like comparing apples to apples.</p>
                    <table><tr><th>Feature</th><th>Frogs</th><th>Toads</th></tr>
                    <tr><td>Skin</td><td>smooth, moist</td><td>dry, bumpy</td></tr>
                    <tr><td>Back legs</td><td>long, for big leaps</td><td>shorter, for small hops</td></tr>
                    <tr><td>Home</td><td>close to water</td><td>can live farther from water</td></tr></table>
                    <div class="la-warn"><b>Common mistake:</b> "Frogs have smooth skin, but toads have shorter legs." That sentence mixes two
                    features, so it does not really show a difference. Match skin with skin: "Frogs have smooth skin, but toads have bumpy skin."</div>
                    <div class="la-tip">Ask: <i>What is this detail about?</i> (skin? size? food? how it moves?) Then look for the detail about the
                    same thing in the other subject.</div>`,
            },
            {
                h: 'The Venn diagram and the T-chart',
                html: `<p>A <b>Venn diagram</b> is two circles that overlap. Each circle holds what is true of only one thing; the middle holds
                    what is true of <b>both</b>. On paper we can draw it as three columns:</p>
                    <table class="la-organizer"><tr><th>Camels only</th><th>Both</th><th>Llamas only</th></tr>
                    <tr><td>humps that store fat<br>live in deserts</td><td>related to each other<br>carry loads for people</td><td>no hump<br>woolly coats<br>live in mountains</td></tr></table>
                    <div class="la-rule">Before you write in the middle, test it: is this detail true of thing A? Is it true of thing B? Only "yes + yes" goes in <b>Both</b>.</div>
                    <div class="la-warn"><b>Common mistake:</b> putting something in the middle because it is true and interesting — but only for
                    one thing. "Have humps" is true of camels, not llamas.</div>
                    <p>A <b>T-chart</b> (two columns, A and B) works well when you mostly want differences.</p>`,
            },
            {
                h: 'Comparing characters and settings in stories',
                html: `<p>Stories often put two characters side by side — twins, friends, rivals, two pets. Compare them by what they
                    <b>say</b>, <b>do</b>, <b>think</b> and <b>feel</b>. Compare settings by <b>where</b>, <b>when</b>, and what you would see and hear there.</p>
                    <div class="la-model">Jamal believed in starting strong. He exploded off the line. Priya <span class="hl2">had a different plan</span>. She
                    ran at an even pace, like a clock ticking.</div>
                    <ul><li><span class="hl1">Alike:</span> both are fast runners; both want to win.</li>
                    <li><span class="hl2">Different:</span> Jamal starts fast; Priya keeps a steady pace.</li></ul>
                    <div class="la-tip">Characters often <b>start</b> different and become more alike by the end (or the other way round). Check the
                    beginning AND the ending.</div>`,
            },
            {
                h: 'Paired passages: what is in BOTH?',
                html: `<p>Tests often give you two short passages on one topic and ask, "Which idea is found in <b>both</b> passages?" Wrong
                    choices are built from the same few traps:</p>
                    <table><tr><th>Trap</th><th>Example (bees)</th></tr>
                    <tr><td>True of only ONE passage</td><td>"Young queens dig into the soil" (only Passage B)</td></tr>
                    <tr><td>In NEITHER passage</td><td>"Bees make honey for people to sell"</td></tr>
                    <tr><td>Reversed (A’s fact given to B)</td><td>"Bumblebee colonies live for many years"</td></tr></table>
                    <div class="la-rule">For every choice, put a finger on the sentence in Passage A AND the sentence in Passage B that say it. No
                    sentence in one of them? Cross it out.</div>
                    <div class="la-tip">Look for compare signals inside Passage B, like "<i>Like</i> honeybees, …" — they point straight to an idea both passages share.</div>`,
            },
            {
                h: 'Putting it together',
                html: `<ol><li><b>Name the two things</b> being compared.</li>
                    <li><b>Hunt the signal words</b>: alike words and different words.</li>
                    <li><b>Line up features</b>: same feature, two details.</li>
                    <li><b>Sort</b> on a Venn diagram: A only / Both / B only — and test every "both."</li>
                    <li><b>Answer with evidence</b>: point to the sentence that proves it.</li></ol>
                    <p>When you write your own comparison, use the signal words:</p>
                    <div class="la-model">Frogs and toads are alike in some ways and different in others. <b>Both</b> are amphibians, and <b>both</b> begin life as
                    tadpoles. <b>However</b>, frogs have smooth, moist skin, <b>but</b> toads have dry, bumpy skin. <b>Unlike</b> toads, frogs usually stay close to water.
                    They may look alike, but they are not the same.</div>`,
            },
        ],
        summary: [
            { topic: 'Compare vs. contrast', points: ['Compare = how things are alike', 'Contrast = how things are different', 'Good readers look for both'] },
            { topic: 'Signal words', points: ['Alike: both, also, too, like, similarly, likewise', 'Different: but, however, unlike, while, whereas, instead, on the other hand'] },
            { topic: 'Venn diagram', points: ['A only / Both / B only', 'Test every "both": true of A AND true of B?', 'Compare the same feature: skin with skin'] },
            { topic: 'Paired passages', points: ['"In both" means you can find it in A AND in B', 'Traps: only one passage, neither passage, reversed'] },
        ],
        examples: [
            {
                title: 'Alike or different?', q: 'Does the bold word show how things are alike or different? "Penguins cannot fly. <b>Instead</b>, they swim with their wings."',
                steps: ['Find the signal word: <i>Instead</i>.', 'It means "in place of that," so something different is coming.', 'Penguins do not fly like other birds — they swim. That is a difference.'], answer: '<b>Different (contrast)</b>',
            },
            {
                title: 'Sort a detail', q: 'Read: "Alligators have wide snouts, but crocodiles have narrow snouts. Both are reptiles." Where does <i>are reptiles</i> go: Alligators only, Both, or Crocodiles only?',
                steps: ['Find the detail in the text: "Both are reptiles."', 'The signal word <i>Both</i> tells you it is true of alligators AND crocodiles.', 'So it goes in the middle of the Venn diagram.'], answer: '<b>Both</b>',
            },
            {
                title: 'Same feature', q: '"Pianos are too heavy to carry around." Which detail about guitars compares the SAME feature? (a) usually have six strings (b) can be carried on a strap (c) make sound when you pluck the strings',
                steps: ['What is the piano detail about? Whether you can carry it.', 'Find the guitar detail about carrying: (b) "can be carried on a strap."', 'Now the contrast makes sense: pianos are too heavy to carry, but guitars can be carried on a strap.'], answer: '<b>(b)</b>',
            },
            {
                title: 'Read a short paragraph', q: '"Butterflies and moths have a lot in common. Both are insects, and both begin life as caterpillars. However, butterflies usually fly during the day, while moths usually fly at night." How are butterflies and moths different?',
                steps: ['Look after the contrast signals <i>However</i> and <i>while</i>.', 'Butterflies fly during the day; moths fly at night.', 'Check: "are insects" and "begin as caterpillars" come after <i>Both</i>, so they are likenesses, not differences.'], answer: '<b>Butterflies usually fly during the day, but moths usually fly at night.</b>',
            },
            {
                title: 'Paired passages', q: 'Passage A says the Pony Express carried mail by horse in about 10 days. Passage B says the telegraph sent messages over wire in minutes and, "like the Pony Express riders," connected the East and the West. Which idea is in BOTH?',
                steps: ['Test each idea in both passages.', '"Used horses" — only Passage A. "Used Morse code" — only Passage B.', '"Connected the East and the West" — Passage B says the telegraph did it <i>like</i> the Pony Express, and Passage A describes mail from Missouri to California.'], answer: '<b>Both carried messages between the East and the West.</b>',
            },
            {
                title: 'Write a contrast with Unlike', q: 'Facts: Dolphins breathe air through a blowhole. Sharks get oxygen from the water through gills. Both live in the ocean. Write a sentence that begins with <b>Unlike</b>.',
                steps: ['<i>Unlike</i> must be followed by a real difference — not "live in the ocean," which is true of both.', 'Pick the breathing difference.', 'Put the OTHER animal right after Unlike, then a comma, then your subject and its detail.'], answer: '<b>Unlike sharks, dolphins breathe air through a blowhole.</b>',
            },
        ],
        practice: [
            {
                id: 'signal', name: 'Alike or different?', level: 1,
                directions: 'Read each sentence. Does the bold signal word show how things are ALIKE or how they are DIFFERENT? Circle the letter.',
                gen(rng) {
                    const t = topic(rng);
                    const alike = rng.bool();
                    let s;
                    if (alike) { const tp = rng.pick(ALIKE); s = tp.f(t, rng.pick(t.s)); } else { const tp = rng.pick(DIFF); const [x, y] = rng.pick(t.d); s = tp.f(t, x, y); }
                    return {
                        q: show(s, 'bold'),
                        ans: LA.mc(null, alike ? 'Alike (compare)' : 'Different (contrast)', ['Alike (compare)', 'Different (contrast)'], { keepOrder: true, inline: true }),
                        hint: 'Is the bold word on the "alike" list (both, also, like, similarly…) or the "different" list (but, however, unlike, while…)?',
                        sol: alike ? `The signal word shows a likeness: the same detail is true of both ${t.a} and ${t.b}.` : `The signal word shows a contrast: ${t.a} and ${t.b} are different in this way.`,
                    };
                },
            },
            {
                id: 'find-signal', name: 'Find the signal word', level: 1,
                directions: 'Write the signal word or phrase that shows a comparison or a contrast.',
                gen(rng) {
                    const t = topic(rng);
                    let tp, s;
                    if (rng.bool()) { tp = rng.pick(ALIKE); s = tp.f(t, rng.pick(t.s)); } else { tp = rng.pick(DIFF); const [x, y] = rng.pick(t.d); s = tp.f(t, x, y); }
                    const w = tp.w.toLowerCase();
                    return {
                        q: show(s, 'plain'), ans: LA.text(w),
                        hint: `Alike words: ${ALIKE_WORDS}. Different words: ${DIFF_WORDS}.`,
                        sol: `<b>${w}</b> is a signal word that shows ${ALIKE.includes(tp) ? 'how things are alike' : 'how things are different'}.`,
                    };
                },
            },
            {
                id: 'sort', name: 'Sort the detail (Venn)', level: 1,
                directions: 'Read the sentences. Where does the underlined detail belong on a Venn diagram? Circle the letter.',
                gen(rng) {
                    const t = topic(rng);
                    const [[x1, y1], [x2]] = rng.sample(t.d, 2);
                    const s = rng.pick(t.s);
                    const text = `${cap(t.a)} ${x1}, but ${t.b} ${y1}. Both ${s}. Unlike ${t.b}, ${t.a} ${x2}.`;
                    const opts = [[x1, 'a'], [y1, 'b'], [s, 'both'], [x2, 'a']];
                    const [det, where] = rng.pick(opts);
                    const labels = [`${cap(t.a)} only`, 'Both', `${cap(t.b)} only`];
                    const right = where === 'a' ? labels[0] : where === 'b' ? labels[2] : labels[1];
                    return {
                        q: `${box(text)}Where does this detail go? <u>${det}</u>`,
                        ans: LA.mc(null, right, labels, { keepOrder: true, inline: true }),
                        hint: 'Find the detail in the sentences. Which signal word is near it: but, both, or unlike? Whom is it about?',
                        sol: where === 'both' ? `The text says "Both ${s}," so it is true of ${t.a} and ${t.b}.` : `The text gives this detail for ${where === 'a' ? t.a : t.b} only (look at the signal word near it), so it is a difference and goes in "${right}."`,
                    };
                },
            },
            {
                id: 'fill-signal', name: 'Choose the signal word', level: 2,
                directions: 'Choose the signal word that makes sense in the blank. Circle the letter.',
                gen(rng) {
                    const t = topic(rng);
                    const pool = ALIKE.filter(x => x.alt).concat(DIFF.filter(x => x.alt));
                    const tp = rng.pick(pool);
                    const alike = ALIKE.includes(tp);
                    const s = alike ? tp.f(t, rng.pick(t.s)) : (([x, y]) => tp.f(t, x, y))(rng.pick(t.d));
                    return {
                        q: show(s, 'blank'),
                        ans: LA.mc(rng, tp.w, tp.alt, { inline: true }),
                        hint: 'Read both parts. Do they say the SAME thing about the two subjects, or DIFFERENT things?',
                        sol: alike ? `Both parts say the same thing, so you need an "alike" word: <b>${tp.w}</b>.` : `The two parts tell different things, so you need a contrast word: <b>${tp.w}</b>.`,
                    };
                },
            },
            {
                id: 'same-feature', name: 'Compare the same feature', level: 2,
                directions: 'Choose the detail that compares the SAME feature as the first sentence. Circle the letter.',
                gen(rng) {
                    const t = topic(rng);
                    const i = rng.int(0, 2);
                    const [x, y] = t.d[i];
                    return {
                        q: `${cap(t.a)} ${x}. Which detail about <b>${t.b}</b> compares the same feature?`,
                        ans: LA.mc(rng, `${cap(t.b)} ${y}.`, t.d.filter((_, k) => k !== i).map(r => `${cap(t.b)} ${r[1]}.`)),
                        hint: 'First ask: what is the first sentence about? Then find the detail about that same thing.',
                        sol: `Both details are about the same feature, so they make a fair contrast: ${t.a} ${x}, but ${t.b} ${y}.`,
                    };
                },
            },
            {
                id: 'para', name: 'Read and compare', level: 2,
                directions: 'Read each paragraph. Answer the question. Circle the letter.',
                gen(rng) {
                    const t = topic(rng);
                    const p = para(t, rng);
                    const A = cap(t.a);
                    if (rng.bool()) {
                        return {
                            q: `${box(p.text)}According to the paragraph, how are ${t.a} and ${t.b} different?`,
                            ans: LA.mc(rng, `${A} ${p.x1}, but ${t.b} ${p.y1}.`, [`${A} ${p.y1}, but ${t.b} ${p.x1}.`, `Only ${t.a} ${p.s1}.`, `${A} ${p.y2}, but ${t.b} ${p.x2}.`]),
                            hint: 'Look right after the contrast signals (however, but, while, whereas, on the other hand). Match the same feature.',
                            sol: `The paragraph says ${t.a} ${p.x1}, but ${t.b} ${p.y1}. Watch the traps: two choices swap the details between ${t.a} and ${t.b}, and one turns a shared trait into a difference.`,
                        };
                    }
                    return {
                        q: `${box(p.text)}According to the paragraph, how are ${t.a} and ${t.b} alike?`,
                        ans: LA.mc(rng, `Both ${p.s1}.`, [`Both ${p.x1}.`, `Both ${p.y2}.`]),
                        hint: 'Look for the compare signals: both, like, also.',
                        sol: `The paragraph uses a compare signal (both, like or also) to say that ${t.a} and ${t.b} ${p.s1}. The other two choices are each true of only one of them.`,
                    };
                },
            },
            {
                id: 'story', name: 'Compare characters and settings (story)', level: 2, passage: true,
                directions: 'Read the story. Then answer the questions.',
                gen(rng) { return mkGroup(rng.pick(STORIES), rng); },
            },
            {
                id: 'unlike', name: 'Use "Unlike" correctly', level: 3,
                directions: 'Read the paragraph. Choose the sentence that uses <b>Unlike</b> correctly. Circle the letter.',
                gen(rng) {
                    const t = topic(rng);
                    const p = para(t, rng);
                    return {
                        q: `${box(p.text)}Which sentence uses <b>Unlike</b> correctly?`,
                        ans: LA.mc(rng, `Unlike ${t.b}, ${t.a} ${p.x1}.`, [`Unlike ${t.b}, ${t.a} ${p.s1}.`, `Unlike ${t.a}, ${t.b} ${p.x1}.`, `Unlike ${t.b}, ${t.a} ${p.y1}.`]),
                        hint: '"Unlike B, A …" must name something true of A but NOT true of B.',
                        sol: `Only ${t.a} ${p.x1}, so "Unlike ${t.b}, ${t.a} ${p.x1}" is right. A "both" detail cannot follow Unlike, and the other choices give a detail to the wrong one.`,
                    };
                },
            },
            {
                id: 'combine', name: 'Combine to compare or contrast', level: 3,
                directions: 'Combine the two sentences into one, following the directions. Write the new sentence.',
                gen(rng) {
                    const t = topic(rng);
                    if (rng.bool()) {
                        const [x, y] = rng.pick(t.d);
                        const right = `${cap(t.a)} ${x}, but ${t.b} ${y}.`;
                        return {
                            q: `Combine using <b>but</b>, with a comma before <b>but</b>.<br>${cap(t.a)} ${x}. ${cap(t.b)} ${y}.`,
                            ans: LA.rewrite(right, [right, `${cap(t.a)} ${x} but ${t.b} ${y}.`]),
                            hint: 'Change the first period to a comma, add "but," and make the next word lowercase.',
                            sol: `The details are different, so join them with the contrast word <i>but</i>: ${right}`,
                        };
                    }
                    const s = rng.pick(t.s);
                    const right = `Both ${t.a} and ${t.b} ${s}.`;
                    return {
                        q: `Combine into one sentence that begins with <b>Both</b>.<br>${cap(t.a)} ${s}. ${cap(t.b)} ${s}.`,
                        ans: LA.rewrite(right, [right, `Both ${t.b} and ${t.a} ${s}.`]),
                        hint: 'Both + the first thing + and + the second thing + what they share.',
                        sol: `The same detail is true of each, so say it once with <i>Both … and</i>: ${right}`,
                    };
                },
            },
            {
                id: 'write', name: 'Write a compare-and-contrast paragraph', level: 3,
                directions: 'Use the facts to write a compare-and-contrast paragraph of 4–6 sentences.',
                gen(rng) {
                    const t = rng.pick(T);
                    const A = cap(t.a), B = cap(t.b);
                    const rows = t.d.map(([x, y]) => `<tr><td>${x}</td><td>${y}</td></tr>`).join('');
                    const q = `Write a paragraph that compares and contrasts <b>${t.a}</b> and <b>${t.b}</b>. Use these facts.
                        <table class="la-organizer"><tr><th>${A}</th><th>${B}</th></tr>${rows}<tr><th colspan="2">Both: ${t.s.join('; ')}</th></tr></table>`;
                    const [[x1, y1], [x2, y2]] = t.d;
                    const sample = `${A} and ${t.b} are alike in some ways and different in others. Both ${t.s[0]}, and both ${t.s[1]}. However, they are not the same. ${A} ${x1}, but ${t.b} ${y1}. Also, ${t.a} ${x2}, while ${t.b} ${y2}. Even though they share some things, ${t.a} and ${t.b} are easy to tell apart.`;
                    return {
                        q,
                        ans: LA.open(sample, ['A topic sentence names both things', 'At least two likenesses', 'At least two differences, each comparing the same feature', 'Signal words such as both, but, however, unlike, while', 'A closing sentence'], { lines: 7 }),
                        hint: 'Start with a topic sentence. Tell the likenesses (use "both"), then the differences (use "but," "however," "unlike"). Finish with a closing sentence.',
                        sol: OPEN_SOL,
                    };
                },
            },
            {
                id: 'paired', name: 'Paired passages', level: 3, passage: true,
                directions: 'Read both passages. Then answer the questions.',
                gen(rng) { return mkGroup(rng.pick(PAIRS), rng); },
            },
        ],
        assignment: [['signal', 5], ['find-signal', 3], ['sort', 5], ['fill-signal', 5], ['same-feature', 3], ['para', 4], ['story', 1], ['unlike', 3], ['combine', 3], ['write', 1], ['paired', 1]],
    });
    // Tag every short drill with its topic pair (see `topic`), so one sheet never shows the same pair twice.
    LA.get('reading', 6).practice.forEach(g => {
        if (g.passage) return;
        const gen = g.gen;
        g.gen = rng => { lastTopic = null; const it = gen(rng); if (lastTopic && !it.topic) it.topic = 'pair:' + lastTopic; return it; };
    });
})();
