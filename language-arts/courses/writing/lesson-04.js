/* Writing · Step 4 · Word Choice & Sensory Details (vivid verbs, precise nouns, fresh words, the five senses, show don't tell). */
(function () {
    'use strict';

    // ── Shared helper: pick from a bank, spreading picks evenly per rng ──
    // Several generators share a bank. Each sheet (and each practice session) gets its own rng,
    // so counting picks per rng keeps one bank entry from turning up twice on the same sheet
    // (where one item could give away another's answer). Deterministic for a given rng.
    const usage = new WeakMap();
    function pickFresh(rng, ns, pool) {
        let m = usage.get(rng);
        if (!m) { m = {}; usage.set(rng, m); }
        const c = m[ns] || (m[ns] = new Array(pool.length).fill(0));
        const min = Math.min(...c);
        const cand = [];
        for (let i = 0; i < pool.length; i++) if (c[i] === min) cand.push(i);
        const i = rng.pick(cand);
        c[i]++;
        return pool[i];
    }
    const quote = s => `“${nestQ(s)}”`;
    const under = s => s.replace(/\[([^\]]+)\]/g, '<u>$1</u>');
    const plain = s => s.replace(/\[([^\]]+)\]/g, '$1');
    // A quoted sentence that holds its own dialogue: inner marks become single quotes.
    const nestQ = s => s.replace(/“/g, "‘").replace(/”/g, "’");

    // The overused ("tired") words this lesson names. Every bank item below avoids the others.
    const TIRED = ['good', 'nice', 'bad', 'big', 'little', 'fun', 'great', 'cool', 'awesome', 'pretty', 'very', 'really', 'went', 'got', 'said', 'thing', 'things', 'stuff', 'happy', 'sad'];

    // ── 1. Sentences with ONE tired word; d = three vivid / precise words from the same sentence ──
    const WEAK = [
        { s: 'We shared a [good] pizza with crispy crust and bubbling cheese.', d: ['crispy', 'bubbling', 'cheese'], fix: 'delicious, cheesy' },
        { s: 'The [nice] lifeguard patiently taught my brother to float.', d: ['lifeguard', 'patiently', 'float'], fix: 'friendly, kind, gentle' },
        { s: 'A [big] humpback whale breached and splashed the whole boat.', d: ['humpback', 'breached', 'splashed'], fix: 'enormous, gigantic' },
        { s: 'My cousin [went] across the icy pond on her new skates.', d: ['cousin', 'icy', 'skates'], fix: 'glided, zoomed' },
        { s: '“Shh, the baby is asleep,” Mom [said] softly.', d: ['baby', 'asleep', 'softly'], fix: 'whispered' },
        { s: 'The [little] hummingbird hovered beside the red feeder.', d: ['hummingbird', 'hovered', 'feeder'], fix: 'tiny, thumb-sized' },
        { s: 'A [bad] storm knocked down three oak trees on our street.', d: ['storm', 'knocked', 'oak'], fix: 'fierce, violent' },
        { s: 'The [happy] puppy wagged its tail in circles.', d: ['puppy', 'wagged', 'circles'], fix: 'overjoyed, playful' },
        { s: 'Our class trip to the aquarium was [fun] from start to finish.', d: ['class', 'aquarium', 'finish'], fix: 'exciting, thrilling' },
        { s: 'Dad [got] a shiny red wagon at the yard sale.', d: ['shiny', 'wagon', 'sale'], fix: 'bought, found' },
        { s: 'The [thing] on the counter beeped and flashed green.', d: ['counter', 'beeped', 'flashed'], fix: 'timer, microwave' },
        { s: 'Jamal shoved all his [stuff] into his backpack.', d: ['Jamal', 'shoved', 'backpack'], fix: 'books, markers, homework' },
        { s: 'The fireworks boomed [really] loudly over the harbor.', d: ['fireworks', 'boomed', 'harbor'], fix: 'cut it, or say “thundered over the harbor”' },
        { s: 'Sofia wore a [pretty] dress covered in tiny yellow daisies.', d: ['Sofia', 'tiny', 'daisies'], fix: 'flowered, swirly' },
        { s: 'The robot at the science fair was [cool] because it could stack blocks.', d: ['robot', 'science', 'stack'], fix: 'clever, amazing' },
        { s: 'The [sad] kitten mewed beside its empty food bowl.', d: ['kitten', 'mewed', 'empty'], fix: 'lonely, hungry' },
        { s: 'Our team played a [great] game and won by two goals.', d: ['team', 'won', 'goals'], fix: 'thrilling, hard-fought' },
        { s: 'The soup was [very] hot, so I blew on each spoonful.', d: ['soup', 'blew', 'spoonful'], fix: 'scalding, steaming' },
        { s: 'A [big] boulder tumbled down the hill and blocked the trail.', d: ['boulder', 'tumbled', 'blocked'], fix: 'massive, enormous' },
        { s: 'Leo [went] up the ladder to rescue his kite from the roof.', d: ['ladder', 'rescue', 'kite'], fix: 'climbed, scrambled' },
        { s: '“We won the championship!” the coach [said] to the cheering crowd.', d: ['championship', 'coach', 'cheering'], fix: 'shouted, announced' },
        { s: 'We had a [nice] picnic under the shady maple tree.', d: ['picnic', 'shady', 'maple'], fix: 'relaxing, peaceful' },
        { s: 'The carton of milk smelled [bad], so we poured it down the drain.', d: ['carton', 'poured', 'drain'], fix: 'sour, rotten' },
        { s: 'Mia [got] a blue ribbon for her giant tomato plant.', d: ['ribbon', 'giant', 'tomato'], fix: 'won, earned' },
        { s: 'A [little] mouse scurried under the old porch.', d: ['mouse', 'scurried', 'porch'], fix: 'tiny' },
        { s: 'Our [good] dog sits and stays every time we ask.', d: ['dog', 'sits', 'stays'], fix: 'obedient, well-trained' },
        { s: 'The [great] waterfall roared and sprayed mist on our faces.', d: ['waterfall', 'roared', 'mist'], fix: 'towering, thundering' },
        { s: 'Ana was [sad] when her best friend moved to Texas.', d: ['Ana', 'friend', 'Texas'], fix: 'heartbroken, lonely' },
        { s: 'Ben built a [cool] fort out of couch cushions and blankets.', d: ['fort', 'cushions', 'blankets'], fix: 'sturdy, cozy' },
        { s: 'The [bad] smell from the swamp made us hold our noses.', d: ['swamp', 'hold', 'noses'], fix: 'rotten, foul' },
        { s: 'A [big] crowd squeezed into the gym for the concert.', d: ['crowd', 'squeezed', 'concert'], fix: 'huge, enormous' },
        { s: 'Grandma [went] slowly down the slippery steps, gripping the rail.', d: ['slippery', 'gripping', 'rail'], fix: 'inched, crept' },
        { s: 'The [nice] smell of cinnamon rolls drifted out of the bakery.', d: ['cinnamon', 'drifted', 'bakery'], fix: 'sweet, warm' },
        { s: 'Priya was [happy] when her drawing won first prize.', d: ['Priya', 'drawing', 'prize'], fix: 'proud, thrilled' },
        { s: 'Everyone laughed at the [very] silly clown juggling rubber chickens.', d: ['laughed', 'clown', 'juggling'], fix: 'cut it, or say “ridiculous” or “goofy”' },
        { s: 'The [pretty] sunset turned the lake orange and pink.', d: ['sunset', 'lake', 'orange'], fix: 'glowing, brilliant' },
        { s: 'I packed the [stuff] for s’mores: marshmallows, chocolate, and crackers.', d: ['packed', 'marshmallows', 'chocolate'], fix: 'supplies, ingredients' },
        { s: 'Dad flips pancakes with a [thing] shaped like a paddle.', d: ['flips', 'pancakes', 'paddle'], fix: 'spatula' },
        { s: 'The hikers [got] to the top of the mountain at noon.', d: ['hikers', 'mountain', 'noon'], fix: 'reached, climbed to' },
        { s: 'Our [nice] neighbor shoveled the snow off our sidewalk.', d: ['neighbor', 'shoveled', 'sidewalk'], fix: 'helpful, generous' },
        { s: 'The [little] seed sprouted into a sunflower taller than me.', d: ['seed', 'sprouted', 'sunflower'], fix: 'tiny' },
        { s: '“I lost my lunch money,” Theo [said] with tears in his eyes.', d: ['lunch', 'Theo', 'tears'], fix: 'sobbed, sniffled' },
        { s: 'Thunder [really] rattled the windows last night.', d: ['Thunder', 'rattled', 'windows'], fix: 'cut it: “Thunder rattled the windows.”' },
        { s: 'The art museum had a [great] statue of a galloping horse.', d: ['museum', 'statue', 'galloping'], fix: 'lifelike, enormous' },
        { s: 'Kai felt [bad] about breaking his sister’s crayon.', d: ['Kai', 'breaking', 'crayon'], fix: 'guilty, sorry' },
        { s: 'A [big] wave crashed over our sandcastle.', d: ['wave', 'crashed', 'sandcastle'], fix: 'towering, giant' },
        { s: 'The skateboard park downtown is [awesome] for practicing jumps.', d: ['skateboard', 'downtown', 'jumps'], fix: 'perfect, thrilling' },
        { s: 'Rosa [got] her brother a kite shaped like a dragon.', d: ['Rosa', 'kite', 'dragon'], fix: 'bought, made' },
    ];

    // ── 2. Noun ladders: [general, more exact, most precise] ──
    const NOUNS = [
        ['animal', 'dog', 'beagle'], ['plant', 'flower', 'sunflower'], ['building', 'house', 'log cabin'], ['vehicle', 'truck', 'fire truck'],
        ['food', 'fruit', 'mango'], ['animal', 'bird', 'robin'], ['person', 'athlete', 'gymnast'], ['drink', 'juice', 'lemonade'],
        ['place', 'store', 'bakery'], ['game', 'board game', 'checkers'], ['clothing', 'shoes', 'sneakers'], ['plant', 'tree', 'oak tree'],
        ['sport', 'team sport', 'soccer'], ['dessert', 'pie', 'apple pie'], ['animal', 'fish', 'goldfish'], ['vehicle', 'boat', 'canoe'],
        ['place', 'room', 'kitchen'], ['animal', 'insect', 'ladybug'], ['food', 'snack', 'popcorn'], ['weather', 'storm', 'blizzard'],
        ['food', 'vegetable', 'carrot'], ['animal', 'cat', 'Siamese cat'], ['vehicle', 'car', 'convertible'], ['food', 'bread', 'bagel'],
        ['toy', 'ball', 'beach ball'], ['clothing', 'jacket', 'raincoat'], ['container', 'bag', 'backpack'], ['furniture', 'chair', 'rocking chair'],
        ['animal', 'reptile', 'iguana'], ['animal', 'snake', 'rattlesnake'], ['food', 'cheese', 'cheddar'], ['fruit', 'berry', 'blueberry'],
        ['plant', 'evergreen tree', 'pine tree'], ['person', 'teacher', 'music teacher'], ['place', 'restaurant', 'pizza shop'], ['clothing', 'hat', 'baseball cap'],
        ['treat', 'candy', 'lollipop'], ['machine', 'computer', 'laptop'], ['animal', 'horse', 'pony'], ['bird', 'owl', 'barn owl'],
        ['plant', 'flower', 'tulip'], ['animal', 'dog', 'poodle'], ['vehicle', 'bus', 'school bus'], ['place', 'farm', 'dairy farm'],
        ['weather', 'rain', 'drizzle'], ['person', 'musician', 'drummer'], ['person', 'relative', 'grandmother'], ['place', 'body of water', 'pond'],
        ['tool', 'saw', 'handsaw'], ['food', 'soup', 'chicken noodle soup'], ['animal', 'sea animal', 'octopus'], ['instrument', 'string instrument', 'violin'],
        ['writing', 'poem', 'haiku'], ['animal', 'bear', 'polar bear'], ['place', 'park', 'water park'], ['dessert', 'frozen treat', 'popsicle'],
    ];

    // ── 3. Sensory details by scene: [sight, hearing, smell, touch, taste] ──
    const SENSES = ['sight', 'hearing', 'smell', 'touch', 'taste'];
    const VERB_OF = { sight: 'see', hearing: 'hear', smell: 'smell', touch: 'feel', taste: 'taste' };
    const SCENES = [
        { t: 'a campfire', d: ['orange sparks floating up into the dark sky', 'the snap and crackle of burning logs', 'the smell of wood smoke clinging to your sweatshirt', 'heat warming your cold fingers', 'a sweet, toasty marshmallow on your tongue'] },
        { t: 'the beach', d: ['white sailboats bobbing far out on the blue water', 'waves crashing and seagulls squawking', 'the smell of salty air and coconut sunscreen', 'hot sand burning the bottoms of your feet', 'the salty taste of seawater on your lips'] },
        { t: 'a bakery', d: ['rows of golden croissants behind the glass', 'the ding of the oven timer and the bell over the door', 'the scent of warm bread and cinnamon', 'a paper bag still warm from fresh rolls', 'a buttery, sugary bite of a doughnut'] },
        { t: 'a thunderstorm', d: ['a jagged flash of lightning across the clouds', 'thunder rumbling like a giant bowling ball', 'the earthy smell of wet pavement', 'cold, fat raindrops splattering your arms', 'sweet hot cocoa you sip while the storm rages'] },
        { t: 'a birthday party', d: ['balloons bobbing against the ceiling', 'everyone singing off-key', 'the smoky smell of blown-out candles', 'sticky frosting on your fingers', 'the sweet strawberry flavor of the cake'] },
        { t: 'a farm', d: ['a red barn with a crooked weather vane', 'roosters crowing and cows mooing', 'the smell of hay and muddy pigpens', 'a fuzzy lamb nuzzling your hand', 'the sweet-tart flavor of an apple picked right off the tree'] },
        { t: 'the school cafeteria', d: ['long tables lined with orange trays', 'the clatter of trays and hundreds of voices', 'the smell of tater tots baking', 'a cold milk carton, damp in your hand', 'tangy ketchup on a salty tater tot'] },
        { t: 'a forest hike', d: ['sunlight poking through tall pine branches', 'a woodpecker drumming on a tree trunk', 'the sharp, fresh scent of pine needles', 'rough bark scratching your palm', 'a mouthful of salty peanuts and sweet raisins'] },
        { t: 'a swimming pool', d: ['sunlight sparkling on the blue water', 'the lifeguard’s whistle and big splashes', 'the strong smell of chlorine', 'the shock of cold water on your skin', 'the bitter, chemical taste of pool water when you swallow some'] },
        { t: 'a winter morning', d: ['frost making feathery patterns on the window', 'snow crunching under your boots', 'the smell of wood smoke from a neighbor’s chimney', 'icy wind stinging your cheeks', 'a sip of rich, chocolaty hot cocoa'] },
        { t: 'the county fair', d: ['the Ferris wheel’s lights blinking red and gold', 'music blaring from the merry-go-round', 'the greasy smell of fried dough', 'sticky cotton candy clinging to your fingers', 'a mouthful of salty, buttery popcorn'] },
        { t: 'a vegetable garden', d: ['bright red tomatoes hanging on green vines', 'bees buzzing around the squash blossoms', 'the sweet perfume of lavender', 'cool, damp soil between your fingers', 'a cherry tomato that tastes sweet and tangy'] },
        { t: 'a movie theater', d: ['a giant screen glowing in the dark', 'the whole audience gasping at once', 'the buttery smell of popcorn', 'a soft, cushy seat that rocks back', 'the sour, tangy flavor of gummy worms'] },
        { t: 'a pancake breakfast', d: ['a tall stack of golden pancakes', 'batter sizzling on the griddle', 'the smell of butter melting in the pan', 'a warm plate in your hands', 'sweet maple syrup on your tongue'] },
        { t: 'a soccer game', d: ['players in red and blue jerseys racing down the field', 'the referee’s whistle and cheering fans', 'the smell of freshly mowed grass', 'scratchy shin guards under your socks', 'the sweet, juicy taste of orange slices at halftime'] },
        { t: 'a city street', d: ['yellow taxis lined up at a red light', 'horns honking and a street drummer pounding a bucket', 'the smell of roasted peanuts from a food cart', 'crowds bumping your shoulders', 'a spicy bite of taco from a food truck'] },
        { t: 'an apple orchard', d: ['rows of trees heavy with red apples', 'apples thudding onto the grass', 'the sweet smell of apple cider simmering', 'a smooth, cool apple in your palm', 'a sour green apple that makes your mouth pucker'] },
        { t: 'a rain forest', d: ['a blue butterfly flitting between giant leaves', 'howler monkeys hooting in the treetops', 'the smell of damp leaves and sweet flowers', 'warm, sticky air on your skin', 'a bite of sweet, ripe banana'] },
        { t: 'a fishing dock', d: ['a red-and-white bobber floating on the water', 'water lapping against the wooden posts', 'the fishy smell of the salty air', 'a slimy, wriggling fish in your hands', 'the salty taste of potato chips from the cooler'] },
        { t: 'a park in autumn', d: ['red and gold leaves twirling down', 'dry leaves crunching under your sneakers', 'the spicy smell of pumpkin bread from a picnic basket', 'a chilly breeze nipping your nose', 'a sip of spicy-sweet apple cider'] },
        { t: 'the zoo', d: ['a giraffe stretching its long neck to the treetops', 'a lion’s deep roar', 'the musty smell of hay and animals', 'a goat’s rough tongue licking your hand', 'a slurp of sweet cherry snow cone'] },
        { t: 'a pizza kitchen', d: ['red sauce swirled over the dough', 'the oven door creaking open', 'the smell of garlic and melting cheese', 'soft, stretchy dough under your knuckles', 'a bite of spicy pepperoni and tangy sauce'] },
        { t: 'a tent at night', d: ['a flashlight beam bouncing on the tent wall', 'crickets chirping and an owl hooting', 'the sharp smell of bug spray and damp canvas', 'a lumpy sleeping bag under your back', 'the honey-sweet taste of a granola bar'] },
        { t: 'a farmers market', d: ['piles of purple eggplants and yellow squash', 'sellers calling out prices', 'the scent of fresh basil and ripe peaches', 'the fuzzy skin of a peach', 'a spoonful of honey, sweet and flowery'] },
        { t: 'a playground at recess', d: ['a bright yellow slide twisting down', 'swings creaking back and forth', 'the rubbery smell of hot playground mats', 'hot metal monkey bars under your hands', 'the sour taste of a lemon ice pop'] },
    ];

    // ── 4. Vivid verbs that fit the context ──
    const VERBS = [
        { s: 'The hungry puppy ___ its dinner in ten seconds flat.', p: 'ate', r: 'gobbled', w: ['nibbled', 'sipped'] },
        { s: 'The mouse ___ a crumb of cheese, one careful bite at a time.', p: 'ate', r: 'nibbled', w: ['gobbled', 'devoured'] },
        { s: 'The tired hikers ___ up the last steep hill, barely lifting their feet.', p: 'walked', r: 'trudged', w: ['skipped', 'raced'] },
        { s: 'The cheerful kindergartners ___ across the playground, swinging their arms.', p: 'went', r: 'skipped', w: ['trudged', 'limped'] },
        { s: 'Grandpa ___ to the mailbox on his sore ankle.', p: 'walked', r: 'limped', w: ['sprinted', 'skipped'] },
        { s: 'The cat ___ low through the grass toward the bird, without a sound.', p: 'moved', r: 'crept', w: ['stomped', 'galloped'] },
        { s: 'The grumpy giant ___ through the village, shaking every house.', p: 'walked', r: 'stomped', w: ['tiptoed', 'crept'] },
        { s: 'I ___ past my sleeping baby brother so I would not wake him.', p: 'walked', r: 'tiptoed', w: ['stomped', 'marched'] },
        { s: 'The runner ___ toward the finish line as fast as she could.', p: 'ran', r: 'sprinted', w: ['strolled', 'wandered'] },
        { s: 'We ___ slowly through the park, enjoying the sunshine.', p: 'walked', r: 'strolled', w: ['dashed', 'raced'] },
        { s: 'The thirsty dog ___ up the water, splashing it everywhere.', p: 'drank', r: 'slurped', w: ['sipped', 'nibbled'] },
        { s: 'The queen politely ___ her tea from a tiny china cup.', p: 'drank', r: 'sipped', w: ['slurped', 'guzzled'] },
        { s: 'The kite ___ high above the beach in the strong wind.', p: 'flew', r: 'soared', w: ['drooped', 'sank'] },
        { s: 'The old balloon slowly ___ to the floor, wrinkled and flat.', p: 'fell', r: 'sank', w: ['soared', 'zoomed'] },
        { s: 'The race car ___ around the track at top speed.', p: 'went', r: 'zoomed', w: ['crawled', 'wandered'] },
        { s: 'Traffic ___ along the highway, moving only an inch at a time.', p: 'moved', r: 'crawled', w: ['zoomed', 'raced'] },
        { s: 'The baby ___ loudly because she dropped her bottle.', p: 'cried', r: 'wailed', w: ['giggled', 'whispered'] },
        { s: 'My little sister ___ when Dad tickled her feet.', p: 'laughed', r: 'giggled', w: ['sobbed', 'groaned'] },
        { s: 'Thunder ___ across the sky and shook the windows.', p: 'sounded', r: 'boomed', w: ['whispered', 'tinkled'] },
        { s: 'The wind chimes ___ softly in the gentle breeze.', p: 'made noise', r: 'tinkled', w: ['boomed', 'roared'] },
        { s: 'The lion ___ so loudly that the whole zoo heard it.', p: 'made a sound', r: 'roared', w: ['squeaked', 'purred'] },
        { s: 'The kitten ___ happily on my lap as I petted her.', p: 'made a sound', r: 'purred', w: ['roared', 'hissed'] },
        { s: 'Maria ___ the ball so hard that it flew over the fence.', p: 'hit', r: 'smashed', w: ['tapped', 'nudged'] },
        { s: 'Jin gently ___ the sleeping puppy on the head.', p: 'touched', r: 'patted', w: ['smacked', 'thumped'] },
        { s: 'The soup ___ gently on the stove for an hour.', p: 'cooked', r: 'simmered', w: ['froze', 'exploded'] },
        { s: 'The firework ___ into a shower of green sparks.', p: 'turned', r: 'burst', w: ['drooped', 'melted'] },
        { s: 'My ice cream ___ down the cone in the hot sun.', p: 'went', r: 'dripped', w: ['froze', 'soared'] },
        { s: 'Startled by the noise, the deer ___ into the woods.', p: 'ran', r: 'bolted', w: ['strolled', 'wandered'] },
        { s: 'Leaves ___ gently to the ground on the breezy fall day.', p: 'fell', r: 'fluttered', w: ['crashed', 'stomped'] },
        { s: 'The heavy rock ___ into the pond with a big splash.', p: 'fell', r: 'plunged', w: ['floated', 'fluttered'] },
        { s: 'Before the test, Kiara ___ her notes, reading every word closely.', p: 'read', r: 'studied', w: ['skimmed', 'glanced at'] },
        { s: 'Dad quickly ___ at the clock before he ran out the door.', p: 'looked', r: 'glanced', w: ['stared', 'gazed'] },
        { s: 'The owl ___ at us with huge, unblinking eyes.', p: 'looked', r: 'stared', w: ['glanced', 'peeked'] },
        { s: 'The proud rooster ___ across the barnyard with his chest puffed out.', p: 'walked', r: 'strutted', w: ['crawled', 'tiptoed'] },
        { s: 'The worn-out toddler ___ onto the couch and fell asleep.', p: 'sat', r: 'flopped', w: ['marched', 'sprang'] },
        { s: 'The frog ___ from lily pad to lily pad.', p: 'moved', r: 'leaped', w: ['crawled', 'slithered'] },
        { s: 'The snake ___ silently through the tall grass.', p: 'moved', r: 'slithered', w: ['hopped', 'galloped'] },
        { s: 'The horse ___ across the field, its mane flying.', p: 'ran', r: 'galloped', w: ['tiptoed', 'crawled'] },
        { s: 'My brother ___ his juice in three big swallows.', p: 'drank', r: 'gulped', w: ['sipped', 'nibbled'] },
        { s: 'The chef ___ the onions into tiny pieces.', p: 'cut', r: 'chopped', w: ['stirred', 'poured'] },
        { s: 'The wind ___ through the trees all night, loud and wild.', p: 'blew', r: 'howled', w: ['whispered', 'tinkled'] },
        { s: 'The glass ___ into a hundred pieces on the tile floor.', p: 'broke', r: 'shattered', w: ['bounced', 'melted'] },
        { s: 'Sam ___ the heavy box up the stairs, puffing and sweating.', p: 'carried', r: 'lugged', w: ['twirled', 'flicked'] },
        { s: 'The children ___ into the pool, sending water everywhere.', p: 'jumped', r: 'cannonballed', w: ['tiptoed', 'crept'] },
        { s: 'A tiny spider ___ slowly up the wall.', p: 'went', r: 'crawled', w: ['galloped', 'zoomed'] },
        { s: 'The shy puppy ___ under the porch when the mail truck rumbled by.', p: 'went', r: 'scurried', w: ['strutted', 'marched'] },
        { s: 'The bored student ___ through the book, barely reading the words.', p: 'read', r: 'skimmed', w: ['studied', 'memorized'] },
        { s: 'The eagle ___ in slow circles high above the canyon.', p: 'flew', r: 'glided', w: ['plunged', 'scurried'] },
        { s: 'The hawk suddenly ___ down toward the field to grab a mouse.', p: 'flew', r: 'swooped', w: ['drifted', 'strolled'] },
        { s: 'Steam ___ up from the mug of hot cocoa.', p: 'came', r: 'curled', w: ['crashed', 'galloped'] },
        { s: 'The toddler ___ the paper into a tiny ball and threw it.', p: 'folded', r: 'crumpled', w: ['smoothed', 'ironed'] },
        { s: 'Noah ___ at the bright sun, shading his eyes with his hand.', p: 'looked', r: 'squinted', w: ['winked', 'giggled'] },
        { s: 'The lost puppy ___ softly outside the door all night.', p: 'cried', r: 'whimpered', w: ['roared', 'cackled'] },
        { s: 'The villain in the play ___ with a wicked laugh.', p: 'laughed', r: 'cackled', w: ['sobbed', 'whispered'] },
        { s: 'The heavy truck ___ over the old wooden bridge, shaking every board.', p: 'drove', r: 'rumbled', w: ['tiptoed', 'fluttered'] },
        { s: 'The puppy ___ the rope toy back and forth, growling playfully.', p: 'pulled', r: 'tugged', w: ['stroked', 'folded'] },
        { s: 'The children ___ the slippery hill on their hands and knees.', p: 'climbed', r: 'scrambled up', w: ['strolled down', 'skipped across'] },
        { s: 'Raindrops ___ softly against the window all night long.', p: 'hit', r: 'pattered', w: ['stomped', 'galloped'] },
        { s: 'The soap bubbles ___ the moment they touched the grass.', p: 'broke', r: 'popped', w: ['grew', 'sank'] },
        { s: 'My little brother ___ his peas around the plate instead of eating them.', p: 'moved', r: 'nudged', w: ['gobbled', 'slurped'] },
        { s: 'The excited puppy ___ up and down when it saw its leash.', p: 'jumped', r: 'bounced', w: ['slouched', 'drooped'] },
        { s: 'The huge waves ___ against the rocks with a thunderous roar.', p: 'hit', r: 'crashed', w: ['lapped', 'trickled'] },
        { s: 'A thin stream of water ___ from the leaky faucet.', p: 'came', r: 'trickled', w: ['gushed', 'roared'] },
        { s: 'Water ___ out of the broken pipe and flooded the basement.', p: 'came', r: 'gushed', w: ['trickled', 'dripped'] },
    ];

    // ── 5. Replace a tired word with the precise word that fits THIS meaning ──
    const REPLACE = [
        { s: 'Use a [good] knife to slice the tomatoes.', r: 'sharp', w: ['delicious', 'obedient', 'cheerful'] },
        { s: 'We had [good] weather for our picnic.', r: 'sunny', w: ['sharp', 'tasty', 'obedient'] },
        { s: 'Our [good] dog never chews the furniture.', r: 'well-behaved', w: ['sharp', 'sunny', 'delicious'] },
        { s: 'The vegetable soup tasted [good].', r: 'delicious', w: ['obedient', 'sharp', 'sunny'] },
        { s: 'Mr. Lee gave us some [good] advice about studying.', r: 'helpful', w: ['tasty', 'sunny', 'furry'] },
        { s: 'Abby is a [good] swimmer who has won three races.', r: 'skilled', w: ['delicious', 'sunny', 'sharp'] },
        { s: 'The [bad] milk had lumps in it.', r: 'sour', w: ['stormy', 'naughty', 'flat'] },
        { s: 'The [bad] weather kept the fishing boats in the harbor.', r: 'stormy', w: ['sour', 'naughty', 'flat'] },
        { s: 'The [bad] puppy chewed my new shoes.', r: 'naughty', w: ['stormy', 'sour', 'flat'] },
        { s: 'I could not ride my bike because it had a [bad] tire with a hole in it.', r: 'flat', w: ['sour', 'stormy', 'naughty'] },
        { s: 'The [bad] banana was brown and mushy.', r: 'rotten', w: ['naughty', 'stormy', 'flat'] },
        { s: 'The [nice] nurse held my hand during the shot.', r: 'gentle', w: ['tasty', 'sunny', 'sharp'] },
        { s: 'We spent a [nice] day at the beach under clear blue skies.', r: 'sunny', w: ['gentle', 'tasty', 'polite'] },
        { s: 'The [nice] boy always says “please” and “thank you.”', r: 'polite', w: ['sunny', 'delicious', 'sharp'] },
        { s: 'My [nice] wool sweater kept me warm all winter.', r: 'cozy', w: ['polite', 'sour', 'sharp'] },
        { s: 'The [big] elephant took up half the barn.', r: 'enormous', w: ['tiny', 'sour', 'polite'] },
        { s: 'Tomorrow is a [big] day because I start at a new school.', r: 'important', w: ['heavy', 'tall', 'wide'] },
        { s: 'A [big] crowd filled every seat in the stadium.', r: 'huge', w: ['tiny', 'sour', 'polite'] },
        { s: 'The [little] kitten fit in the palm of my hand.', r: 'tiny', w: ['enormous', 'sour', 'noisy'] },
        { s: 'We had a [little] problem: one cupcake was missing its sprinkles.', r: 'minor', w: ['enormous', 'polite', 'sour'] },
        { s: 'The [happy] winners jumped up and down and hugged each other.', r: 'overjoyed', w: ['calm', 'gloomy', 'sleepy'] },
        { s: 'Grandma was [happy] with a quiet afternoon of reading.', r: 'content', w: ['furious', 'frightened', 'bored'] },
        { s: 'Eli was [sad] that the game was canceled because of rain.', r: 'disappointed', w: ['thrilled', 'frightened', 'proud'] },
        { s: 'Jada felt [sad] and missed her old friends after she moved away.', r: 'lonely', w: ['thrilled', 'curious', 'proud'] },
        { s: 'The movie was [fun], with car chases and surprises.', r: 'exciting', w: ['boring', 'sour', 'gentle'] },
        { s: 'The [great] view from the mountaintop stretched for miles.', r: 'breathtaking', w: ['delicious', 'polite', 'noisy'] },
        { s: 'The [pretty] butterfly had wings like stained glass.', r: 'dazzling', w: ['sour', 'noisy', 'sharp'] },
        { s: 'The [cool] lemonade was perfect on a hot day.', r: 'icy', w: ['popular', 'clever', 'stylish'] },
        { s: 'Lin knows a [cool] trick: she can juggle four balls at once.', r: 'amazing', w: ['icy', 'chilly', 'frosty'] },
        { s: 'The [thing] on the wall tells us what time it is.', r: 'clock', w: ['map', 'rug', 'oven'] },
        { s: 'Please hand me the [thing] for sweeping the floor.', r: 'broom', w: ['spoon', 'pillow', 'hose'] },
        { s: 'Put your art [stuff] in the bin: crayons, glue, and scissors.', r: 'supplies', w: ['groceries', 'clothes', 'furniture'] },
        { s: 'We [went] down the snowy hill on our sleds.', r: 'zoomed', w: ['climbed', 'tiptoed', 'waded'] },
        { s: 'The ducks [went] across the pond.', r: 'paddled', w: ['galloped', 'climbed', 'crawled'] },
        { s: 'Kim [got] first place in the spelling bee.', r: 'won', w: ['lost', 'bought', 'carried'] },
        { s: 'The wedding cake was [very big].', r: 'enormous', w: ['tiny', 'sour', 'quiet'] },
        { s: 'The pond ice was [very cold].', r: 'freezing', w: ['steaming', 'warm', 'sticky'] },
        { s: 'The classroom was [very quiet] after everyone left.', r: 'silent', w: ['noisy', 'crowded', 'sticky'] },
        { s: 'The puppy was [very tired] after the long walk.', r: 'exhausted', w: ['energetic', 'curious', 'furious'] },
        { s: 'The fresh cookies smelled [really good].', r: 'mouthwatering', w: ['rotten', 'stale', 'smoky'] },
        { s: 'My sneakers were [really dirty] after the muddy hike.', r: 'filthy', w: ['spotless', 'shiny', 'new'] },
        { s: 'The [nice] smell of roses filled the garden.', r: 'sweet', w: ['sour', 'rotten', 'polite'] },
        { s: 'The puzzle with 1,000 pieces was [really hard].', r: 'challenging', w: ['simple', 'soft', 'juicy'] },
        { s: 'Our dog Max is a [really fast] runner.', r: 'speedy', w: ['sluggish', 'sleepy', 'sour'] },
        { s: 'The [good] student finished every assignment on time.', r: 'responsible', w: ['delicious', 'stormy', 'furry'] },
        { s: 'We watched a [good] movie that made everyone laugh.', r: 'hilarious', w: ['sour', 'stormy', 'sharp'] },
        { s: 'I had a [bad] cold and stayed home from school.', r: 'terrible', w: ['naughty', 'stale', 'flat'] },
        { s: 'The [bad] bread was hard and dry.', r: 'stale', w: ['naughty', 'stormy', 'polite'] },
        { s: 'Our [big] dog can rest his chin on the kitchen table.', r: 'tall', w: ['important', 'loud', 'serious'] },
        { s: 'Ben made a [big] mistake when he forgot his lines.', r: 'serious', w: ['tall', 'heavy', 'wide'] },
        { s: 'Wait a [little] while, and the cookies will be ready.', r: 'short', w: ['tiny', 'narrow', 'skinny'] },
        { s: 'The [happy] crowd cheered when the team scored.', r: 'joyful', w: ['sleepy', 'gloomy', 'nervous'] },
        { s: 'The [sad] song made Grandma wipe away a tear.', r: 'touching', w: ['cheerful', 'noisy', 'silly'] },
        { s: 'The roller coaster was [fun] and a little scary.', r: 'thrilling', w: ['boring', 'sleepy', 'gentle'] },
        { s: 'The [awesome] fireworks lit up the whole sky.', r: 'dazzling', w: ['dull', 'tiny', 'quiet'] },
        { s: 'Mia wore a [pretty] necklace made of shiny shells.', r: 'sparkling', w: ['muddy', 'rusty', 'dull'] },
        { s: 'Grandpa [went] up the steep hill, stopping to catch his breath.', r: 'trudged', w: ['skipped', 'zoomed', 'raced'] },
        { s: 'The mouse [went] into a tiny hole in the wall.', r: 'scurried', w: ['stomped', 'galloped', 'waddled'] },
        { s: 'I [got] a cold from my brother.', r: 'caught', w: ['bought', 'won', 'built'] },
        { s: 'Ava [got] an A on her science project.', r: 'earned', w: ['bought', 'caught', 'lost'] },
        { s: '“Watch out!” Dad [said] as the ball flew toward us.', r: 'shouted', w: ['whispered', 'mumbled', 'sighed'] },
        { s: 'The haunted house ride was [very scary].', r: 'terrifying', w: ['hilarious', 'boring', 'peaceful'] },
        { s: 'The hallway was [very dark] after the lights went out.', r: 'pitch-black', w: ['bright', 'sunny', 'sparkling'] },
        { s: 'After the long race, I was [very hungry].', r: 'starving', w: ['full', 'stuffed', 'sleepy'] },
        { s: 'The [thing] in the night sky glowed and had a long, bright tail.', r: 'comet', w: ['rainbow', 'cloud', 'puddle'] },
        { s: 'Pack your camping [stuff]: tent, sleeping bag, and flashlight.', r: 'gear', w: ['groceries', 'homework', 'furniture'] },
    ];

    // ── 6. Words for “said” that fit the speaker ──
    const SAID = [
        { s: '“Shh! The baby is sleeping,” Dad ___.', r: 'whispered', w: ['bellowed', 'cheered'] },
        { s: '“Run! The sprinklers just turned on!” Kai ___ as he raced across the lawn.', r: 'shouted', w: ['whispered', 'mumbled'] },
        { s: '“We won! We won!” the fans ___, jumping up and down.', r: 'cheered', w: ['sobbed', 'grumbled'] },
        { s: '“I don’t want to clean my room,” Ben ___ with a frown.', r: 'grumbled', w: ['cheered', 'giggled'] },
        { s: '“My sandcastle got washed away,” Ella ___, wiping her tears.', r: 'sobbed', w: ['laughed', 'bragged'] },
        { s: '“Please, please, can we keep the kitten?” Omar ___.', r: 'begged', w: ['bragged', 'ordered'] },
        { s: '“I’m the fastest runner in the whole school,” Max ___.', r: 'bragged', w: ['apologized', 'sobbed'] },
        { s: '“I’m sorry I broke your crayon,” Nia ___.', r: 'apologized', w: ['bragged', 'cheered'] },
        { s: '“Don’t touch the stove. It’s hot!” Mom ___.', r: 'warned', w: ['giggled', 'apologized'] },
        { s: '“What time does the movie start?” Lucas ___.', r: 'asked', w: ['answered', 'bragged'] },
        { s: '“It starts at seven,” Mom ___ when Lucas asked her.', r: 'replied', w: ['asked', 'begged'] },
        { s: '“Attention, everyone! The bus leaves in five minutes,” the teacher ___.', r: 'announced', w: ['whispered', 'sobbed'] },
        { s: '“Stop tickling me!” Zoe ___ between squeals of laughter.', r: 'giggled', w: ['groaned', 'sobbed'] },
        { s: '“Ugh, not another rainy day,” Dad ___.', r: 'groaned', w: ['cheered', 'giggled'] },
        { s: '“I-I-I think I saw a g-ghost,” Theo ___.', r: 'stammered', w: ['announced', 'cheered'] },
        { s: '“Maybe we could build the fort by the big tree,” Mira ___.', r: 'suggested', w: ['demanded', 'sobbed'] },
        { s: '“Give that back right now!” Jo ___.', r: 'demanded', w: ['suggested', 'whispered'] },
        { s: '“Okay, okay, I ate the last cookie,” Sam ___ quietly.', r: 'admitted', w: ['cheered', 'announced'] },
        { s: '“Look, a shooting star!” Amara ___.', r: 'exclaimed', w: ['mumbled', 'grumbled'] },
        { s: '“I’ll be home by six. I promise,” Leo ___.', r: 'promised', w: ['complained', 'sobbed'] },
        { s: '“Thish pie ish delishush,” Grandpa ___ with his mouth full.', r: 'mumbled', w: ['announced', 'sang'] },
        { s: '“Hello down there!” Rosa ___ from the top of the hill.', r: 'called', w: ['whispered', 'mumbled'] },
        { s: '“First, fold the paper in half,” Ms. Kim ___ to the class.', r: 'explained', w: ['sobbed', 'bragged'] },
        { s: '“That’s not fair! I wanted the window seat!” Liam ___.', r: 'complained', w: ['cheered', 'apologized'] },
        { s: '“Happy birthday to you…” the whole class ___.', r: 'sang', w: ['grumbled', 'sobbed'] },
        { s: '“Hmm… which flavor should I pick?” Ava ___.', r: 'wondered', w: ['shouted', 'cheered'] },
        { s: '“I can do it all by myself!” the toddler ___, stamping her foot.', r: 'insisted', w: ['apologized', 'whispered'] },
        { s: '“You can’t catch me!” Ty ___ as he ran off.', r: 'teased', w: ['apologized', 'sobbed'] },
        { s: '“Mom, the dog is eating your sandwich!” Kyra ___ from the kitchen.', r: 'yelled', w: ['whispered', 'mumbled'] },
        { s: '“That was the best day ever,” Hana ___, sinking happily into her pillow.', r: 'sighed', w: ['snapped', 'sobbed'] },
        { s: '“Leave me alone!” Ruby ___ when her brother poked her again.', r: 'snapped', w: ['giggled', 'sang'] },
        { s: '“The capital of France is Paris,” Kenji ___ when the teacher called on him.', r: 'answered', w: ['asked', 'begged'] },
        { s: '“Would you please pass the salt?” Dad ___ politely.', r: 'asked', w: ['demanded', 'yelled'] },
        { s: '“Ouch, my knee!” Will ___ after he tripped on the step.', r: 'yelped', w: ['giggled', 'bragged'] },
        { s: '“Good night, sleep tight,” Mom ___ softly as she turned off the light.', r: 'whispered', w: ['shouted', 'complained'] },
        { s: '“You did it! You rode without training wheels!” Grandpa ___, clapping.', r: 'cheered', w: ['grumbled', 'whimpered'] },
        { s: '“I miss Grandma,” Isla ___ in a small, shaky voice.', r: 'whimpered', w: ['bellowed', 'bragged'] },
        { s: '“EVERYBODY OUT OF THE POOL!” the lifeguard ___.', r: 'bellowed', w: ['whispered', 'mumbled'] },
        { s: '“Who ate my sandwich?” Ella ___ angrily.', r: 'demanded', w: ['giggled', 'whispered'] },
        { s: '“I’m not hungry,” Leo ___ under his breath, pushing his plate away.', r: 'muttered', w: ['announced', 'cheered'] },
        { s: '“We’re going to the beach tomorrow!” Mom ___ to the whole family.', r: 'announced', w: ['sobbed', 'grumbled'] },
        { s: '“Is anybody home?” Jada ___ through the open door.', r: 'called', w: ['mumbled', 'sobbed'] },
        { s: '“Fine, you can have the last slice,” Ben ___ with a shrug.', r: 'agreed', w: ['bragged', 'cheered'] },
        { s: '“Don’t forget your lunch,” Dad ___ us as we ran out the door.', r: 'reminded', w: ['bragged', 'giggled'] },
        { s: '“Ow, ow, ow!” Kai ___ as he hopped on one foot.', r: 'howled', w: ['whispered', 'hummed'] },
        { s: '“My tummy hurts,” the little boy ___, holding his stomach.', r: 'moaned', w: ['cheered', 'bragged'] },
        { s: '“A spider! On my arm!” Priya ___.', r: 'shrieked', w: ['murmured', 'yawned'] },
        { s: '“I guess it’s time for bed,” Ty ___, stretching his arms.', r: 'yawned', w: ['shrieked', 'bragged'] },
        { s: '“Pass the ball! I’m open!” Rosa ___ across the field.', r: 'yelled', w: ['whispered', 'sighed'] },
        { s: '“What a beautiful painting,” Ms. Park ___ quietly.', r: 'murmured', w: ['bellowed', 'complained'] },
    ];

    // ── 7. Show, don't tell: feelings with two "show" sentences each ──
    // g = family of similar feelings (never used as wrong choices for each other).
    const FEEL = [
        { f: 'nervous', g: 'worry', n: 'Jonah', show: ['Jonah’s hands shook as he waited for his turn to read aloud, and he kept wiping them on his jeans.', 'Priya bit her lip and tapped her pencil faster and faster as the teacher handed out the test.'] },
        { f: 'scared', g: 'worry', n: 'Owen', show: ['Owen pulled the blanket over his head when the thunder boomed.', 'Lucy’s heart pounded, and she grabbed her brother’s arm as the dark hallway creaked.'] },
        { f: 'shy', g: 'worry', n: 'Elena', show: ['Elena hid behind her mom’s legs and peeked out at the new kids.', 'Ben stared at his shoes and spoke so softly that no one could hear his name.'] },
        { f: 'embarrassed', g: 'worry', n: 'Kai', show: ['Kai’s cheeks burned bright red after he tripped on the stage, and he wished he could hide under the curtain.', 'Nora covered her face with her hands when her dad started dancing in front of her friends.'] },
        { f: 'angry', g: 'mad', n: 'Jake', show: ['Jake stomped up the stairs, slammed his door, and threw his backpack on the floor.', 'Ana’s face turned red, and she crossed her arms and glared at her brother.'] },
        { f: 'frustrated', g: 'mad', n: 'Sara', show: ['Sara erased the math problem for the fourth time, groaned, and tossed her pencil down.', 'Ali tugged at the knotted kite string, growled, and stomped his foot.'] },
        { f: 'jealous', g: 'mad', n: 'Paul', show: ['Paul frowned as his sister unwrapped the shiny new bike and muttered, “It’s not fair.”', 'Lena glared at the sparkly skates on her friend’s feet and kicked at her own scuffed pair.'] },
        { f: 'excited', g: 'up', n: 'Lily', show: ['Lily squealed, clapped her hands, and raced to the door when she heard Grandma’s car.', 'Omar could not sit still; he bounced in his seat and grinned the whole way to the water park.'] },
        { f: 'proud', g: 'up', n: 'Zara', show: ['Zara held her trophy over her head and smiled so wide her cheeks hurt.', 'Carlos stood a little taller as he showed everyone the birdhouse he had built by himself.'] },
        { f: 'relieved', g: 'up', n: 'Ming', show: ['Ming let out a long breath and smiled when she found her lost puppy asleep under the porch.', 'Jack’s shoulders relaxed when the doctor smiled and said, “Nothing is broken.”'] },
        { f: 'grateful', g: 'up', n: 'Ruth', show: ['Ruth hugged her neighbor tightly and said thank you three times for finding her cat.', 'Marco wrote a long thank-you card with drawings for the firefighter who visited his class.'] },
        { f: 'calm', g: 'up', n: 'Mila', show: ['Mila floated on her back in the lake, eyes closed, listening to the gentle lap of the water.', 'Grandpa rocked slowly on the porch, sipping lemonade and humming softly.'] },
        { f: 'determined', g: 'up', n: 'Yusuf', show: ['Yusuf fell off his bike, brushed off his knees, and climbed right back on to try again.', 'Tess practiced the same piano song every night until she could play it without a single mistake.'] },
        { f: 'disappointed', g: 'low', n: 'Noah', show: ['Noah’s shoulders sagged when he saw the “Sold Out” sign on the ice cream truck.', 'Grace stared out at the rain-soaked field and slowly put her soccer cleats back in the closet.'] },
        { f: 'lonely', g: 'low', n: 'Hana', show: ['Hana sat by herself at the end of the lunch table, poking at her sandwich and watching the others laugh.', 'Jamal looked at the empty swing next to him and wished his best friend had not moved away.'] },
        { f: 'tired', g: 'slow', n: 'Ben', show: ['Ben yawned so wide his jaw cracked, and his eyelids kept drooping over his book.', 'Mia dragged her feet up the steps and flopped onto the couch, too worn out to take off her shoes.'] },
        { f: 'bored', g: 'slow', n: 'Luis', show: ['Luis sighed, stared at the clock, and drew circles on his paper for the tenth time.', 'Amy rested her chin on her hand and counted the drips from the leaky faucet.'] },
        { f: 'sick', g: 'slow', n: 'Teo', show: ['Teo pushed away his favorite pancakes, held his stomach, and crawled back into bed.', 'Ivy’s nose was red and runny, and she hugged a box of tissues under her blanket.'] },
        { f: 'cold', g: 'body', n: 'Leo', show: ['Leo’s teeth chattered, and he tucked his hands deep inside his sleeves.', 'Kim stamped her feet and blew on her red fingers while she waited for the bus.'] },
        { f: 'hot', g: 'body', n: 'Ravi', show: ['Sweat dripped down Ravi’s forehead, and he fanned himself with his cap.', 'Ella pressed the icy can to her neck and searched for any spot of shade.'] },
        { f: 'hungry', g: 'body', n: 'Sam', show: ['Sam’s stomach growled so loudly that the whole class turned around.', 'Rosa kept peeking into the oven and sniffing the air. “Is it ready yet?” she asked.'] },
        { f: 'surprised', g: 'mind', n: 'Maya', show: ['Maya’s mouth dropped open, and she nearly spilled her juice when everyone jumped out from behind the couch.', 'Eli’s eyebrows shot up when he opened the box and found a real telescope inside.'] },
        { f: 'confused', g: 'mind', n: 'Tyler', show: ['Tyler scratched his head, frowned at the map, and turned it upside down.', 'Ava read the directions three times, tilted her head, and asked, “Wait, which way do we go?”'] },
        { f: 'curious', g: 'mind', n: 'Dev', show: ['Dev pressed his nose to the glass and leaned closer to watch the strange bug wiggle its antennae.', 'Iris turned the old key over in her hands and wondered what lock it might open.'] },
    ];
    // Every show sentence starts with (or contains) the character's name; pair each with it.
    const SHOWS = FEEL.flatMap(e => e.show.map(s => ({ ...e, s, who: (s.match(/[A-Z][a-z]+(?=’s|\b)/g) || []).find(w => !['Sweat', 'Grandpa'].includes(w)) || e.n })));
    SHOWS.forEach(x => { if (x.s.startsWith('Grandpa')) x.who = 'Grandpa'; });

    // ── 8. Which revision is best? (one revision uses precise words and senses; the others only add tired words) ──
    const REVISE = [
        { o: 'The dog went down the street.', best: 'A scruffy terrier trotted down Maple Street, sniffing every mailbox.', w: ['The dog went down the street really, really fast.', 'The nice dog went down the big street.', 'The dog went down the street, and it was good.'] },
        { o: 'The food was good.', best: 'The spicy noodles dripped with a sweet, sticky sauce.', w: ['The food was very, very good.', 'The food was nice and great.', 'The food was good, and I liked it a lot.'] },
        { o: 'It was a bad storm.', best: 'Wind howled, and hail drummed on the roof like a thousand fingers.', w: ['It was a really bad storm.', 'It was a bad, bad, bad storm.', 'The storm was not good at all.'] },
        { o: 'The girl ate the cookie.', best: 'Lena gobbled the warm oatmeal cookie in two crumbly bites.', w: ['The girl ate the cookie, which was nice.', 'The girl really ate the cookie.', 'The female person consumed the baked item.'] },
        { o: 'The man said hello.', best: 'Mr. Okafor waved from his porch and called, “Good morning!”', w: ['The man said hello very nicely.', 'The nice man said a good hello.', 'The man said hello and stuff.'] },
        { o: 'The flower was pretty.', best: 'The sunflower’s golden petals stretched toward the morning sun.', w: ['The flower was very, very pretty.', 'The flower was pretty and nice.', 'The plant thing was pretty.'] },
        { o: 'We went to the beach.', best: 'We raced across the hot sand and dove into the cold, salty waves.', w: ['We went to the beach, and it was fun.', 'We really went to the beach.', 'We went to the big beach.'] },
        { o: 'My room was messy.', best: 'Dirty socks, crumpled homework, and three cereal bowls covered my floor.', w: ['My room was very messy.', 'My room was really, really messy.', 'My room was messy and bad.'] },
        { o: 'The baby was happy.', best: 'The baby kicked her feet and giggled at the floating bubbles.', w: ['The baby was very happy.', 'The baby was happy and nice.', 'The baby felt really happy.'] },
        { o: 'The car was fast.', best: 'The red sports car zoomed past, its engine roaring.', w: ['The car was really, really fast.', 'The car was very fast and cool.', 'The car was fast and stuff.'] },
        { o: 'The cat sat on the mat.', best: 'The fluffy gray cat curled up on the doormat and purred.', w: ['The cat sat on the mat, which was nice.', 'The animal sat on the thing.', 'The cat really sat on the mat.'] },
        { o: 'The soup was hot.', best: 'Steam curled from the chicken soup, and the first sip burned my tongue.', w: ['The soup was very, very hot.', 'The soup was hot and good.', 'The soup was really hot stuff.'] },
        { o: 'The boy was scared.', best: 'Tomás froze, his heart thumping, as the closet door creaked open.', w: ['The boy was very scared.', 'The boy was scared a lot.', 'The boy felt really, really scared.'] },
        { o: 'The bird made a noise.', best: 'A blue jay screeched from the top of the fence.', w: ['The bird made a big noise.', 'The bird made a really loud noise.', 'The bird made a noise, and it was bad.'] },
        { o: 'The cake was big.', best: 'The three-layer chocolate cake towered over the other desserts.', w: ['The cake was really big.', 'The cake was big and nice.', 'The cake was very, very big.'] },
        { o: 'The kids played outside.', best: 'The kids built a snow fort and pelted each other with snowballs.', w: ['The kids played outside a lot.', 'The kids played outside, and it was fun.', 'The kids really played outside.'] },
        { o: 'The water was cold.', best: 'The icy lake water made my toes ache and took my breath away.', w: ['The water was very cold.', 'The water was cold and bad.', 'The water was really, really cold.'] },
        { o: 'My grandma is nice.', best: 'Grandma saves me the crispy corner of every lasagna and always asks about my day.', w: ['My grandma is very nice.', 'My grandma is nice and great.', 'My grandma is really, really nice.'] },
        { o: 'The truck was loud.', best: 'The garbage truck rumbled and screeched outside my window at dawn.', w: ['The truck was really loud.', 'The truck was loud and bad.', 'The truck was very, very loud.'] },
        { o: 'The puppy ran.', best: 'The puppy dashed across the yard, ears flapping.', w: ['The puppy ran very fast.', 'The little puppy ran a lot.', 'The puppy ran, and it was cute.'] },
        { o: 'The game was exciting.', best: 'With one second left, Maya swished a shot from half-court, and the crowd exploded.', w: ['The game was very exciting.', 'The game was exciting and fun.', 'The game was really, really exciting.'] },
        { o: 'The bread smelled good.', best: 'The smell of warm, buttery bread drifted down the hall.', w: ['The bread smelled very good.', 'The bread smelled good and nice.', 'The bread smelled really good.'] },
        { o: 'The hill was big.', best: 'The hill was so steep that we grabbed tree roots to pull ourselves up.', w: ['The hill was very big.', 'The hill was big and bad.', 'The hill was really, really big.'] },
        { o: 'The music was loud.', best: 'The drums thumped so hard that the windows rattled.', w: ['The music was very loud.', 'The music was really, really loud.', 'The music was loud and cool.'] },
        { o: 'The horse went over the fence.', best: 'The black horse leaped over the fence with its tail streaming.', w: ['The horse went over the fence very well.', 'The big horse went over the fence.', 'The horse really went over the fence.'] },
        { o: 'The kitchen smelled bad.', best: 'The kitchen reeked of burned popcorn and smoky butter.', w: ['The kitchen smelled very bad.', 'The kitchen smelled bad and gross.', 'The kitchen smelled really, really bad.'] },
        { o: 'The teacher was mad.', best: 'Mr. Hill’s voice grew quiet and sharp, and he tapped his pen on the desk.', w: ['The teacher was very mad.', 'The teacher was mad a lot.', 'The teacher was really, really mad.'] },
        { o: 'The flowers were nice.', best: 'Purple lilacs drooped over the fence and filled the air with a sweet smell.', w: ['The flowers were very nice.', 'The flowers were nice and pretty.', 'The flowers were really nice.'] },
        { o: 'The ride was scary.', best: 'The roller coaster climbed, paused at the top, and then plunged straight down.', w: ['The ride was really scary.', 'The ride was very, very scary.', 'The ride was scary and big.'] },
        { o: 'The sky was pretty.', best: 'Streaks of pink and orange spread across the evening sky.', w: ['The sky was very pretty.', 'The sky was pretty and nice.', 'The sky was really, really pretty.'] },
        { o: 'The rain fell.', best: 'Rain drummed on the tin roof and gushed out of the gutters.', w: ['The rain fell a lot.', 'The rain really fell.', 'The bad rain fell down.'] },
        { o: 'The man fixed the bike.', best: 'Mr. Diaz tightened the wobbly wheel and oiled the squeaky chain.', w: ['The man fixed the bike really well.', 'The nice man fixed the bike.', 'The man fixed the bike thing.'] },
        { o: 'The dog was big.', best: 'The Great Dane’s head reached all the way up to the kitchen counter.', w: ['The dog was very big.', 'The dog was really, really big.', 'The dog was big and nice.'] },
        { o: 'The party was fun.', best: 'We danced to loud music, popped balloons, and stuffed ourselves with pizza.', w: ['The party was really fun.', 'The party was very, very fun.', 'The party was fun and great.'] },
        { o: 'The room was quiet.', best: 'The only sound in the library was the soft ticking of the clock.', w: ['The room was very quiet.', 'The room was really, really quiet.', 'The room was quiet and nice.'] },
        { o: 'The boy went up the tree.', best: 'Marco scrambled up the oak tree and perched on the highest branch.', w: ['The boy went up the tree really fast.', 'The little boy went up the big tree.', 'The boy went up the tree, and it was cool.'] },
        { o: 'The snack was good.', best: 'The apple slices were crisp and sweet, and the peanut butter stuck to my teeth.', w: ['The snack was very good.', 'The snack was really, really good.', 'The snack was good and stuff.'] },
        { o: 'The lunchroom was noisy.', best: 'Trays clattered, chairs scraped, and two hundred kids talked at once.', w: ['The lunchroom was very noisy.', 'The lunchroom was noisy and bad.', 'The lunchroom was really, really noisy.'] },
    ];

    // ── 9. Paragraphs with exactly four tired words in [brackets] ──
    const TIRED_PARAS = [
        'Last Saturday we [went] to the lake. The water was [very] cold, but we swam anyway. Dad grilled corn and burgers that tasted [good]. It was a [fun] day.',
        'My cat Pepper is a [nice] pet. She has [big] green eyes and a fluffy tail. She purrs [really] loudly when I scratch her chin. I am [happy] she is mine.',
        'Our class [got] a new fish tank. It is [big] enough for ten fish. The fish have [pretty] stripes of orange and blue. Watching them swim is [cool].',
        'The storm last night was [bad]. Thunder shook the windows, and the lights flickered. My [little] brother hid under a blanket. Mom [said] it was the worst storm in years. In the morning, there was [stuff] all over the yard.',
        'At the fair, I rode a [great] ride that spun in circles. Then I ate a [big] corn dog. The music was [very] loud. I [went] home with sticky fingers.',
        'Grandpa has a [cool] workshop in his garage. He keeps all his [stuff] on long wooden shelves. He made me a [nice] birdhouse. I was so [happy]!',
        'The new playground at our school is [awesome]. It has a [big] slide and [pretty] blue swings. Everyone [said] it was the best playground in town.',
        'I [got] a puppy for my birthday. He is [little] and brown with one white ear. He [really] likes to chew my socks. He is a [good] dog most of the time.',
        'My sister made pancakes for breakfast. They were [great]. She put strawberries on top, which looked [pretty]. Then we [went] outside to play. It was a [nice] morning.',
        'Yesterday was a [bad] day. I lost my lunch box, and it rained during recess. My best friend was home sick, so I was [sad] at lunch. Then I [got] a [very] low score on my spelling test.',
        'The museum had a [cool] dinosaur skeleton. Its teeth were [big] and sharp. Our guide [said] it lived millions of years ago. The whole trip was [fun].',
        'At the beach, we built a [great] sandcastle with four towers. A [big] wave knocked it down. We were [sad] for a minute. Then we [went] to get ice cream.',
        'My room is full of [stuff]. There are books, games, and [things] under the bed. It looks [bad], so today I will clean it. Then my room will be [nice].',
        'Our soccer team played a [good] game on Saturday. I [really] wanted to score. Near the end, I kicked the ball [very] hard, and it flew into the net. Everyone was [happy].',
        'The aquarium was [cool]. We saw a [big] shark swim over our heads. A diver fed the fish, which was [fun] to watch. Then we [went] to the gift shop.',
        'My grandma bakes [good] bread every Sunday. The kitchen smells [really] sweet. She lets me knead the dough, which is [nice]. I am always [happy] when I visit her.',
        'Our hike was [great]. We climbed to the top of a [big] hill and saw a waterfall. Dad [said] it was the tallest one in the park. We [got] home just before dark.',
        'The kitten is [little] and gray. She has [pretty] blue eyes. She likes to chase [stuff] around the floor. When I leave, she looks [sad].',
        'Last night we had a [bad] storm. The wind was [very] loud. A branch fell on our car, and Mom [said] we were lucky. In the morning, the yard was a [big] mess.',
        'I [got] a new book about space. It has [cool] pictures of planets. The chapter about Saturn is [awesome]. I [really] want to be an astronaut.',
        'Field day was [fun]. I ran in a [great] relay race. My team [went] fast and won a ribbon. The ribbon is [pretty], with blue and gold stripes.',
        'Our garden has a [big] pumpkin. It grew from a [little] seed. The vines have [nice] yellow flowers. I [really] hope it wins a prize at the fair.',
        'The science fair was [awesome]. Lin made a volcano that [really] erupted. My project was about [things] that float. The judges [said] it was well done.',
        'We [went] to the beach on Sunday. The waves were [very] high. I found a [pretty] shell with pink stripes. It was a [good] day.',
        'My best friend moved away, and I felt [sad]. Her new home is a [big] apartment in the city. She sent me a [nice] letter with a drawing. I [got] it on Monday.',
        'Kenji has a [cool] robot kit. He built a [little] robot that can roll forward. It beeps when it bumps into [things]. Kenji [said] his next robot will climb stairs.',
    ];

    // ── 10. Writing tasks (organizer + sample) ──
    const SENSE_ORG = `<table class="la-organizer"><tr><th>👀 See</th><th>👂 Hear</th><th>👃 Smell</th><th>✋ Touch</th><th>👅 Taste</th></tr><tr><td></td><td></td><td></td><td></td><td></td></tr></table>`;
    const SHOW_ORG = `<table class="la-organizer"><tr><th>What the character DOES</th><th>Face and body</th><th>Words or thoughts</th></tr><tr><td></td><td></td><td></td></tr></table>`;
    const VERB_ORG = `<table class="la-organizer"><tr><th>Tired words I will NOT use</th><th>Vivid verbs I can use</th><th>Precise nouns I can use</th><th>Sensory details</th></tr><tr><td></td><td></td><td></td><td></td></tr></table>`;
    const TASKS = [
        { p: 'Describe your favorite lunch so well that a reader can almost taste it. Use at least <b>four senses</b>.', org: SENSE_ORG, c: ['I described my lunch with at least four senses.', 'A reader could almost taste it.'],
            s: 'My favorite lunch is Dad’s grilled cheese with tomato soup. The bread sizzles in the pan until it turns golden brown. When I bite into it, the crust crackles, and warm cheddar stretches out in long, gooey strings. The soup smells like sweet tomatoes and a little garlic. I dunk a corner of my sandwich into the red soup, and the salty, tangy taste makes me close my eyes.' },
        { p: 'Describe a rainy afternoon from inside your house. Use at least <b>three senses</b> and <b>two vivid verbs</b>.', org: SENSE_ORG, c: ['I used at least three senses.', 'I used at least two vivid verbs.'],
            s: 'Rain drums on the roof and races down the windows in crooked streams. Outside, the maple tree sways and drips. Inside, I curl up on the couch under a scratchy wool blanket. The kitchen smells like popcorn, and the radiator ticks and hisses. Every few minutes, thunder grumbles far away, and our dog Rocket buries his nose under my arm.' },
        { p: 'Describe a busy playground at recess <b>without</b> using the words <i>fun, good, nice</i> or <i>went</i>.', org: VERB_ORG, c: ['I did not use fun, good, nice or went.', 'I showed the playground with sights and sounds.'],
            s: 'The moment the bell rings, kids burst through the doors. Swings creak higher and higher. Two girls race to the top of the climbing dome, and a boy zips down the twisty yellow slide, shrieking. Near the fence, a kickball thumps against the wall. The rubber mats bake in the sun, and the air smells like sunscreen and cut grass.' },
        { p: 'Write about someone coming into a room. Do <b>not</b> use <i>walk</i> or <i>went</i>. Choose verbs that show how the person feels.', org: SHOW_ORG, c: ['I did not use walk or went.', 'My verbs show how each person feels.'],
            s: 'Marcus shuffled into the kitchen, dragging his backpack behind him like a heavy rock. He slumped into a chair and stared at his cereal without picking up the spoon. Then his little sister skipped in, humming, and twirled around the table. “Guess what? It’s a snow day!” she sang. Marcus sat straight up, and a grin spread across his face.' },
        { p: 'Describe a birthday party using <b>all five senses</b>.', org: SENSE_ORG, c: ['I used all five senses: see, hear, smell, touch and taste.'],
            s: 'Purple and silver balloons bob against the ceiling of our living room. Everyone sings “Happy Birthday” a little off-key while I stare at nine flickering candles. When I blow them out, a thin line of smoke curls up and smells like a campfire. The frosting is so sticky that it glues my fingers together. The first bite of lemon cake is sweet and sour at the same time.' },
        { p: 'Describe the inside of a bakery to someone who has never been to one. Use precise nouns and sensory details.', org: SENSE_ORG, c: ['I named things exactly (croissants, not “stuff”).', 'I used at least three senses.'],
            s: 'When you push open the bakery door, a brass bell jingles over your head. Warm air wraps around you and smells like butter, cinnamon, and fresh bread. Behind the glass, rows of croissants, blueberry muffins, and frosted doughnuts wait on silver trays. The ovens hum in the back, and the baker slides out a tray of golden rolls. A sample of warm banana bread melts on your tongue.' },
        { p: 'SHOW (don’t tell) that a character is nervous before a big game. Do not use the word <i>nervous</i>.', org: SHOW_ORG, c: ['I did not use the word nervous.', 'I showed the feeling with actions, body clues and words.'],
            s: 'Jada tightened her shoelaces for the third time. Her stomach flip-flopped as she watched the other team warm up. When the coach called her name, her mouth turned dry, and she wiped her sweaty hands on her shorts. “What if I miss every shot?” she whispered. She took a deep breath, bounced the ball twice, and jogged onto the court.' },
        { p: 'Describe a snowy day <b>or</b> a scorching summer day using vivid verbs and details for at least three senses.', org: SENSE_ORG, c: ['I used details for at least three senses.', 'I used at least three vivid verbs.'],
            s: 'Snow tumbles from the gray sky and hushes the whole street. My boots crunch with every step, and icy flakes sting my cheeks. Across the yard, my brother hurls a snowball that explodes against the fence. Chimney smoke drifts over the rooftops and smells like a campfire. Later, I wrap my frozen fingers around a mug of hot cocoa and sip the sweet, chocolaty warmth.' },
        { p: 'Describe your kitchen while dinner is being made. Help the reader hear, smell and see it.', org: SENSE_ORG, c: ['A reader can hear, smell and see my kitchen.'],
            s: 'Onions sizzle in the frying pan, and Mom stirs them with a wooden spoon. The kitchen smells like garlic and roasting chicken. Steam fogs up the window above the sink. My brother clatters forks and plates onto the table while the radio plays an old song. When Mom lets me taste the gravy, it is salty, rich, and so hot that I blow on the spoon three times.' },
        { p: 'Describe a thunderstorm as you watch it from your window. Use at least four sensory details.', org: SENSE_ORG, c: ['I used at least four sensory details.'],
            s: 'Dark clouds roll over the hills like a giant gray blanket. Suddenly, lightning cracks the sky, and the thunder booms so loudly that the windows rattle. Rain pounds on the glass and pours from the gutters. I press my hand on the cool window and feel it shake. The air that sneaks under the door smells fresh and earthy, like wet pavement.' },
        { p: 'Describe a walk through a forest or park in autumn. Use at least <b>three senses</b> and <b>three precise nouns</b> (name the exact tree, bird or plant).', org: SENSE_ORG, c: ['I used at least three senses.', 'I named at least three things exactly (maple, blue jay, acorn…).'],
            s: 'Golden maple leaves twirl down around me as I step onto the trail. Dry leaves crunch under my boots, and a blue jay screeches from the top of an oak. The air smells like damp earth and wood smoke from a cabin nearby. I scoop up a smooth brown acorn and rub its cap with my thumb. A chilly breeze nips my ears, so I zip my jacket up to my chin.' },
        { p: 'SHOW (don’t tell) that a character is excited about a trip. Do not use the words <i>excited</i> or <i>happy</i>.', org: SHOW_ORG, c: ['I did not use the words excited or happy.', 'I showed the feeling with actions, body clues and words.'],
            s: 'Mateo zipped and unzipped his suitcase for the tenth time. He had packed his swimsuit, his snorkel, and three comic books two days before. At dinner, he bounced in his chair and could not finish his spaghetti. “How many hours until we leave?” he asked again. That night, he lay in bed grinning at the ceiling, much too wide awake to sleep.' },
        { p: 'Describe your favorite place in your home so a reader can picture it. Use <b>precise nouns</b>, <b>vivid verbs</b> and at least <b>three senses</b>.', org: VERB_ORG, c: ['I used precise nouns and vivid verbs.', 'I used at least three senses.'],
            s: 'My favorite spot is the window seat in our living room. A faded green cushion covers the wooden bench, and two lumpy pillows lean against the wall. In the afternoon, sunlight pours through the glass and warms my toes. I can hear the neighbor’s wind chimes tinkle and the kettle whistle in the kitchen. When I curl up there with a mystery novel, the whole world melts away.' },
        { p: 'Write about a time you tasted a new food. Help the reader see, smell and taste it.', org: SENSE_ORG, c: ['A reader can see, smell and taste the food.', 'I used vivid verbs (dipped, popped, melted…).'],
            s: 'The first time I tried sushi, I stared at the tiny roll on my plate. A strip of shiny black seaweed wrapped around white rice and a bright orange circle of salmon. It smelled salty, like the ocean. I dipped it in soy sauce and popped the whole piece into my mouth. The rice was soft and a little sweet, and the cool fish melted on my tongue. Now I ask for sushi on every birthday.' },
    ];

    const SENSE_HINT = 'Ask yourself: would I use my eyes, ears, nose, skin, or tongue to notice this?';
    const otherFeelings = (rng, e, k) => rng.sample([...new Set(FEEL.filter(x => x.g !== e.g).map(x => x.f))], k);

    LA.register({
        course: 'writing',
        id: 4,
        goals: [
            'Swap tired words (<i>good, nice, went, said</i>) for <b>vivid verbs</b> and fresh, exact words.',
            'Climb down the <b>noun ladder</b> to the most precise noun (animal → dog → beagle).',
            'Add details for all <b>five senses</b> so readers can see, hear, smell, feel and taste your writing.',
            '<b>Show, don’t tell</b>: reveal a feeling through actions, body language and words.',
            'Choose a replacement that fits the <b>meaning</b>, not just any word from a thesaurus.',
        ],
        reminder: 'Use VIVID words: <b>V</b>ivid verbs · <b>I</b>nclude the senses · <b>V</b>ery goes away (very big → enormous) · <b>I</b>nstead of a general noun, name it exactly · <b>D</b>on’t tell — show.',
        tutorial: [
            {
                h: 'Words paint the picture',
                html: `<p>A reader cannot see what is in your head. The only thing they get is your <b>words</b>. Strong words
                    put a clear picture in the reader’s mind. Weak words leave the picture blurry.</p>
                    <table><tr><th>Sentence</th><th>What the reader pictures</th></tr>
                    <tr><td>Grandpa <b>walked</b> to the car.</td><td>Not much. Was he fast? slow? happy?</td></tr>
                    <tr><td>Grandpa <b>shuffled</b> to the car.</td><td>Slow, tired, maybe his feet hurt.</td></tr>
                    <tr><td>Grandpa <b>marched</b> to the car.</td><td>He means business! He is in a hurry.</td></tr>
                    <tr><td>Grandpa <b>strolled</b> to the car.</td><td>Relaxed, no rush, enjoying the day.</td></tr></table>
                    <div class="la-key">Changing <b>one word</b> changed the whole picture. Good writers choose each word on purpose.</div>
                    <p>In this lesson you will learn five tools: vivid verbs, precise nouns, fresh words instead of tired ones,
                    the five senses, and showing instead of telling.</p>`,
            },
            {
                h: 'Vivid verbs: the engine of a sentence',
                html: `<p>The <b>verb</b> is the action word. A vivid verb shows exactly <i>how</i> something happens.
                    Plain verbs like <i>went, got, ate, looked, said, moved</i> work, but they don’t show much.</p>
                    <table><tr><th>Plain verb</th><th>Vivid verbs (pick the one that fits!)</th></tr>
                    <tr><td>went / walked</td><td>trudged, strolled, marched, tiptoed, limped, skipped, stomped, wandered</td></tr>
                    <tr><td>ran</td><td>sprinted, dashed, raced, darted, bolted, jogged, galloped</td></tr>
                    <tr><td>ate</td><td>gobbled, nibbled, munched, devoured, chomped</td></tr>
                    <tr><td>drank</td><td>sipped, gulped, slurped, guzzled</td></tr>
                    <tr><td>looked</td><td>stared, glanced, peeked, gazed, squinted, glared</td></tr>
                    <tr><td>made a noise</td><td>boomed, roared, tinkled, purred, squeaked, rumbled, howled</td></tr></table>
                    <div class="la-tip"><b>One strong verb beats a verb + extra words.</b> “ran very fast” → <i>sprinted</i>.
                    “ate really quickly” → <i>gobbled</i>. “walked quietly” → <i>tiptoed</i>.</div>
                    <div class="la-warn"><b>Common mistake:</b> picking a fancy verb that doesn’t fit. A mouse that <i>gobbles</i> a crumb
                    “one careful bite at a time” makes no sense. It <i>nibbles</i>. Always check the rest of the sentence.</div>`,
            },
            {
                h: 'Precise nouns: climb down the noun ladder',
                html: `<p>A <b>general</b> noun names a big group. A <b>precise</b> noun names exactly which one. Picture a ladder:
                    the higher you are, the blurrier the picture. Climb <b>down</b> to the most exact word.</p>
                    <div class="la-cols"><div><h4>🪜 Top (blurry)</h4><p>animal<br>vehicle<br>food<br>building</p></div>
                    <div><h4>Middle</h4><p>dog<br>truck<br>fruit<br>house</p></div>
                    <div><h4>Bottom (sharp!)</h4><p>beagle<br>fire truck<br>mango<br>log cabin</p></div></div>
                    <p>Compare: “A <i>bird</i> sat on the <i>plant</i>.” → “A <i>robin</i> sat on the <i>sunflower</i>.” Now you can see it!</p>
                    <div class="la-warn"><b>Watch out for <i>thing</i> and <i>stuff</i>.</b> They are the blurriest nouns of all.
                    “Hand me that thing” → “Hand me that <b>spatula</b>.” “Pack your stuff” → “Pack your <b>pajamas and toothbrush</b>.”</div>`,
            },
            {
                h: 'Tired words and how to replace them',
                html: `<p>Some words get used so much that they are <b>tired</b>. They don’t tell the reader much anymore.</p>
                    <div class="la-chips"><span>good</span><span>nice</span><span>bad</span><span>big</span><span>little</span><span>fun</span><span>great</span><span>cool</span><span>awesome</span><span>pretty</span><span>very</span><span>really</span><span>went</span><span>got</span><span>said</span><span>thing / stuff</span><span>happy</span><span>sad</span></div>
                    <p>To replace a tired word, ask: <b>What do I really mean here?</b> The same tired word can mean different things:</p>
                    <table><tr><th>Tired</th><th>What it really means</th></tr>
                    <tr><td>a <b>good</b> knife</td><td>a <i>sharp</i> knife</td></tr>
                    <tr><td><b>good</b> weather</td><td><i>sunny</i> weather</td></tr>
                    <tr><td>a <b>good</b> swimmer</td><td>a <i>skilled</i> swimmer</td></tr>
                    <tr><td><b>bad</b> milk</td><td><i>sour</i> milk</td></tr>
                    <tr><td>a <b>bad</b> puppy</td><td>a <i>naughty</i> puppy</td></tr>
                    <tr><td>a <b>big</b> day</td><td>an <i>important</i> day</td></tr></table>
                    <div class="la-rule">“Very” + a word → one stronger word: very big → <i>enormous</i>, very cold → <i>freezing</i>, very tired → <i>exhausted</i>, very quiet → <i>silent</i>.</div>
                    <div class="la-warn"><b>Don’t stack.</b> “The very, very big, huge dog” is not better. One exact word is stronger than three tired ones.</div>`,
            },
            {
                h: '“Said” has many cousins',
                html: `<p>When characters talk, <i>said</i> is fine some of the time. But a different speaking verb can show <b>how</b>
                    the words were spoken, and how the speaker feels.</p>
                    <table><tr><th>Loud</th><th>Quiet</th><th>Happy</th><th>Upset</th><th>Asking / telling</th></tr>
                    <tr><td>shouted<br>yelled<br>bellowed<br>called</td><td>whispered<br>mumbled<br>murmured</td><td>cheered<br>giggled<br>exclaimed<br>sang</td>
                    <td>sobbed<br>groaned<br>grumbled<br>snapped<br>complained</td><td>asked<br>replied<br>explained<br>announced<br>suggested</td></tr></table>
                    <p>“Shh, the baby is asleep,” Dad <b>whispered</b>. &nbsp; “We won!” the fans <b>cheered</b>.</p>
                    <div class="la-tip">Read the words in the quotation marks. Are they loud or soft? A question or an answer? Happy or upset?
                    The words inside the quotes tell you which speaking verb fits.</div>`,
            },
            {
                h: 'Use all five senses',
                html: `<p>Most writers only tell what things <b>look</b> like. Great writers help the reader hear, smell, feel and taste too.
                    Then the reader feels as if they are <i>there</i>.</p>
                    <table><tr><th>👀 Sight</th><th>👂 Hearing</th><th>👃 Smell</th><th>✋ Touch</th><th>👅 Taste</th></tr>
                    <tr><td>glittering<br>golden<br>jagged<br>shadowy</td><td>crackle<br>buzz<br>clatter<br>whisper</td><td>smoky<br>fishy<br>sweet-smelling<br>musty</td><td>sticky<br>rough<br>icy<br>fuzzy</td><td>salty<br>sour<br>spicy<br>sweet</td></tr></table>
                    <div class="la-model"><p><b>A campfire:</b> Orange sparks float up into the dark sky (sight). Logs snap and crackle (hearing).
                    Smoke clings to my sweatshirt (smell). The heat warms my cold fingers (touch). A toasty marshmallow melts, sweet and gooey, on my tongue (taste).</p></div>
                    <div class="la-tip"><b>Sense check:</b> Ask, “What part of my body would notice this?” Eyes → sight. Ears → hearing.
                    Nose → smell. Skin or hands → touch. Tongue → taste.</div>`,
            },
            {
                h: 'Show, don’t tell',
                html: `<p><b>Telling</b> names a feeling: “Jake was angry.” <b>Showing</b> gives clues so the reader figures it out:
                    “Jake stomped up the stairs and slammed his door.” Showing is more interesting, because the reader becomes a detective.</p>
                    <table><tr><th>Telling 😐</th><th>Showing 🤩</th></tr>
                    <tr><td>Leo was cold.</td><td>Leo’s teeth chattered, and he tucked his hands inside his sleeves.</td></tr>
                    <tr><td>Zara was proud.</td><td>Zara held her trophy over her head and smiled so wide her cheeks hurt.</td></tr>
                    <tr><td>Ben was tired.</td><td>Ben yawned, and his eyelids kept drooping over his book.</td></tr>
                    <tr><td>The pizza was good.</td><td>Cheese stretched in long strings, and I reached for a third slice.</td></tr></table>
                    <p>To show a feeling, write about:</p>
                    <ul><li><b>Actions</b>: what does the character do? (stomps, hides, bounces)</li>
                    <li><b>Face and body</b>: cheeks turn red, hands shake, shoulders sag</li>
                    <li><b>Words and thoughts</b>: “It’s not fair!” he muttered.</li></ul>
                    <div class="la-warn"><b>Adding “very” is still telling.</b> “Jake was very, very angry” tells louder; it doesn’t show.</div>`,
            },
            {
                h: 'Putting it together: make your words VIVID',
                html: `<p>When you revise, read your writing and check each letter of <b>VIVID</b>:</p>
                    <ol><li><b>V</b>ivid verbs: swap <i>went, got, said, ate, looked</i> for verbs that show how.</li>
                    <li><b>I</b>nclude the senses: did you give at least three senses, not just sight?</li>
                    <li><b>V</b>ery goes away: “very big” → <i>enormous</i>; “really fast” → <i>speedy</i> or a vivid verb.</li>
                    <li><b>I</b>nstead of a general noun, name it exactly: <i>bird</i> → <i>blue jay</i>; <i>stuff</i> → <i>markers and glue</i>.</li>
                    <li><b>D</b>on’t tell — show: replace “She was nervous” with what she does and how her body reacts.</li></ol>
                    <div class="la-model"><p><b>Before:</b> We went to a nice farm. There was a big animal. It made a noise. It was fun.</p>
                    <p><b>After:</b> We bounced down a dirt road to Uncle Ray’s dairy farm. A giant black-and-white cow lifted her head
                    from the hay and mooed so loudly that my little sister squealed and grabbed my hand. The barn smelled like hay and mud.</p></div>
                    <div class="la-tip">Don’t replace <i>every</i> word. Plain words like <i>said</i> and <i>walked</i> are fine sometimes.
                    Save your vivid words for the places where they paint the best picture.</div>`,
            },
        ],
        summary: [
            { topic: 'Vivid verbs', points: ['A verb that shows HOW: shuffled, marched, tiptoed', 'One strong verb beats “ran very fast” → sprinted', 'It must fit the rest of the sentence'] },
            { topic: 'Precise nouns & tired words', points: ['Climb down the ladder: animal → dog → beagle', 'Replace good, nice, bad, big, thing, stuff by asking “what do I mean?”', 'very + word → one stronger word (freezing, enormous)'] },
            { topic: 'Five senses', points: ['See, hear, smell, touch, taste', 'Don’t stop at sight', 'Ask: which body part notices it?'] },
            { topic: 'Show, don’t tell', points: ['Telling names the feeling; showing gives clues', 'Use actions, face and body, words and thoughts', '“Very angry” is still telling'] },
        ],
        examples: [
            {
                title: 'Spot the tired word', q: 'Which word is tired and overused? “A <u>big</u> wave crashed over the rocks and drenched our towels.”',
                steps: ['Check each word against the tired list: good, nice, bad, big, little, fun, very, went, got, said…', '<i>wave</i> is a clear noun, and <i>crashed</i> and <i>drenched</i> are vivid verbs.', '<i>big</i> is on the tired list. A better choice: <i>towering</i> or <i>giant</i>.'],
                answer: '<b>big</b> (try “towering”)',
            },
            {
                title: 'Climb down the noun ladder', q: 'Which noun gives the clearest picture: <i>vehicle</i>, <i>truck</i>, or <i>fire truck</i>?',
                steps: ['<i>vehicle</i> could be a car, bus, bike or boat — very blurry.', '<i>truck</i> is closer, but which kind of truck?', '<i>fire truck</i> names exactly one kind. You can see the red paint and the ladder.'],
                answer: '<b>fire truck</b>',
            },
            {
                title: 'Choose a verb that fits', q: 'The tired hikers ___ up the last steep hill, barely lifting their feet. (skipped / trudged / raced)',
                steps: ['Look for clues: <i>tired</i>, <i>steep</i>, <i>barely lifting their feet</i>.', '<i>skipped</i> and <i>raced</i> are vivid, but they show energy and speed. They don’t fit.', '<i>trudged</i> means walked slowly and heavily. It matches every clue.'],
                answer: '<b>trudged</b>',
            },
            {
                title: 'Replace by meaning', q: 'Replace the tired word: “The <u>bad</u> milk had lumps in it.” (sour / stormy / naughty)',
                steps: ['Ask: what does <i>bad</i> mean here? The milk has gone off.', '<i>stormy</i> fits bad weather; <i>naughty</i> fits a bad puppy. Not milk!', '<i>sour</i> is exactly what bad milk is.'],
                answer: '<b>sour</b>',
            },
            {
                title: 'Which sense?', q: 'Which sense does this detail use: “the snap and crackle of burning logs”?',
                steps: ['Ask: which part of my body notices a snap and a crackle?', 'Those are sounds, so I notice them with my ears.', 'The sense is hearing.'],
                answer: '<b>hearing</b>',
            },
            {
                title: 'Show, don’t tell', q: 'Rewrite to SHOW the feeling without naming it: “Leo was cold.”',
                steps: ['Think: what does a cold person <b>do</b>? Shivers, rubs hands, stamps feet.', 'What happens to the <b>body</b>? Teeth chatter, fingers turn red, breath makes clouds.', 'Put two clues in one sentence, and don’t use the word <i>cold</i>.'],
                answer: '<i>Leo’s teeth chattered, and he tucked his hands deep inside his sleeves.</i>',
            },
            {
                title: 'Find all the tired words', q: '“On Sunday we went to the park. The ducks were really noisy. My brother got a kite stuck in a tree. It was a great afternoon.” Find the 4 tired words.',
                steps: ['Read slowly and check every word against the tired list.', 'Sentence 1: <i>went</i>. Sentence 2: <i>really</i>. Sentence 3: <i>got</i>. Sentence 4: <i>great</i>.', 'Better: we <i>biked</i> to the park; the ducks <i>quacked and squabbled</i>; my brother <i>tangled</i> his kite in a tree; a <i>breezy, sunny</i> afternoon.'],
                answer: '<b>went, really, got, great</b>',
            },
        ],
        practice: [
            {
                id: 'tired-word', name: 'Spot the tired word', level: 1,
                directions: 'Circle the letter of the tired, overused word in each sentence.',
                gen(rng) {
                    const e = pickFresh(rng, 'weak', WEAK);
                    const tired = e.s.match(/\[([^\]]+)\]/)[1];
                    return {
                        q: `Which word is tired and overused? “${nestQ(plain(e.s))}”`,
                        ans: LA.mc(rng, tired, e.d, { inline: true }),
                        hint: 'Three of the choices paint a clear picture. One is a word writers use so often that it tells the reader very little.',
                        sol: `<b>${tired}</b> is on the tired-word list. Better: ${e.fix}.`,
                    };
                },
            },
            {
                id: 'precise-noun', name: 'The noun ladder', level: 1,
                directions: 'Circle the letter of the best answer.',
                gen(rng) {
                    const t = pickFresh(rng, 'noun', NOUNS);
                    const most = rng.bool(0.7);
                    return most
                        ? { q: 'Which noun gives the clearest, most <b>precise</b> picture?', ans: LA.mc(rng, t[2], [t[0], t[1]], { inline: true }), hint: 'Which word names exactly one kind of thing, so you can picture it?', sol: `<i>${t[2]}</i> is a kind of ${t[1]}, and a ${t[1]} is a kind of ${t[0]}. The bottom of the ladder, <b>${t[2]}</b>, is the most precise.` }
                        : { q: 'Which noun is the most <b>general</b> (the blurriest picture)?', ans: LA.mc(rng, t[0], [t[1], t[2]], { inline: true }), hint: 'Which word could mean the most different things?', sol: `<b>${t[0]}</b> is at the top of the ladder: ${t[0]} → ${t[1]} → ${t[2]}. It could mean many different things.` };
                },
            },
            {
                id: 'which-sense', name: 'Which sense?', level: 1,
                directions: 'Which sense does each detail use? Circle the letter.',
                gen(rng) {
                    const sc = pickFresh(rng, 'scene', SCENES);
                    const k = rng.int(0, 4);
                    return {
                        q: `Which sense does this detail about <b>${sc.t}</b> use? <i>“${sc.d[k]}”</i>`,
                        ans: LA.mc(null, SENSES[k], SENSES, { keepOrder: true, inline: true }),
                        hint: SENSE_HINT,
                        sol: `You would ${VERB_OF[SENSES[k]]} “${sc.d[k]},” so it is a <b>${SENSES[k]}</b> detail.`,
                    };
                },
            },
            {
                id: 'name-feeling', name: 'What feeling is shown?', level: 1,
                directions: 'Read each sentence. What feeling does it SHOW? Circle the letter.',
                gen(rng) {
                    const x = pickFresh(rng, 'show', SHOWS);
                    return {
                        q: `What feeling does this sentence show? “${nestQ(x.s)}”`,
                        ans: LA.mc(rng, x.f, otherFeelings(rng, x, 3), { inline: true }),
                        hint: 'Look at what the character does and what happens to the face and body. Which feeling makes people act that way?',
                        sol: `The clues show that the character is <b>${x.f}</b>, even though the word “${x.f}” never appears.`,
                    };
                },
            },
            {
                id: 'vivid-verb', name: 'Choose the vivid verb', level: 2,
                directions: 'Choose the vivid verb that fits the meaning of the sentence. Circle the letter.',
                gen(rng) {
                    const v = pickFresh(rng, 'verb', VERBS);
                    return {
                        q: `${v.s.replace('___', LA.blank)}`,
                        ans: LA.mc(rng, v.r, v.w, { inline: true }),
                        hint: 'All three verbs are vivid. Find the clue words in the sentence that tell you HOW the action happened.',
                        sol: `<b>${v.r}</b> fits the clues and is more exact than “${v.p}.” ${v.w.map(w => `<i>${w}</i>`).join(' and ')} would not match the rest of the sentence.`,
                    };
                },
            },
            {
                id: 'replace-tired', name: 'Replace the tired word', level: 2,
                directions: 'Choose the word that could replace the underlined words and keep the meaning. Circle the letter.',
                gen(rng) {
                    const e = pickFresh(rng, 'replace', REPLACE);
                    const tired = e.s.match(/\[([^\]]+)\]/)[1];
                    return {
                        q: `${under(e.s)}`,
                        ans: LA.mc(rng, e.r, e.w, { inline: true }),
                        hint: `Ask: what does “${tired}” really mean in THIS sentence? Read the words around it.`,
                        sol: `Here “${tired}” means <b>${e.r}</b>. The other words are exact, but they describe something else.`,
                    };
                },
            },
            {
                id: 'said-verb', name: 'Better than “said”', level: 2,
                directions: 'Choose the speaking verb that fits best. Circle the letter.',
                gen(rng) {
                    const e = pickFresh(rng, 'said', SAID);
                    return {
                        q: e.s.replace('___', LA.blank),
                        ans: LA.mc(rng, e.r, e.w, { inline: true }),
                        hint: 'Read the words inside the quotation marks. Are they loud or soft? A question or an answer? Happy or upset?',
                        sol: `The speaker’s words and the clues fit <b>${e.r}</b>. ${e.w.map(w => `<i>${w}</i>`).join(' and ')} would not match how these words are spoken.`,
                    };
                },
            },
            {
                id: 'show-tell', name: 'Which sentence shows?', level: 2,
                directions: 'Choose the sentence that SHOWS the feeling instead of just telling it. Circle the letter.',
                gen(rng) {
                    const x = pickFresh(rng, 'show', SHOWS);
                    const who = x.who;
                    const other = rng.pick(SHOWS.filter(y => y.g !== x.g));
                    return {
                        q: `Which sentence <b>shows</b> that ${who} feels <b>${x.f}</b>?`,
                        ans: LA.mc(rng, x.s, [`${who} was very, very ${x.f}.`, `${who} felt really ${x.f} that day.`, other.s]),
                        hint: 'Two choices just name the feeling. One shows a different feeling. Find the clues that fit THIS feeling.',
                        sol: `The right sentence gives clues (actions and body language) for <b>${x.f}</b> without naming it. Adding “very” or “really” is still telling, and “${other.s.slice(0, 40)}…” shows that someone is ${other.f}.`,
                    };
                },
            },
            {
                id: 'sense-detail', name: 'Find the sense detail', level: 2,
                directions: 'Choose the detail that uses the sense in bold. Circle the letter.',
                gen(rng) {
                    const sc = pickFresh(rng, 'scene', SCENES);
                    const k = rng.int(0, 4);
                    const wrong = rng.sample([0, 1, 2, 3, 4].filter(i => i !== k), 3).map(i => sc.d[i]);
                    return {
                        q: `You are describing <b>${sc.t}</b>. Which detail helps the reader <b>${VERB_OF[SENSES[k]]}</b> it?`,
                        ans: LA.mc(rng, sc.d[k], wrong),
                        hint: SENSE_HINT,
                        sol: `“${sc.d[k]}” is something you ${VERB_OF[SENSES[k]]}, so it is a <b>${SENSES[k]}</b> detail.`,
                    };
                },
            },
            {
                id: 'tired-paragraph', name: 'Find the tired words', level: 3,
                directions: 'Each paragraph has exactly 4 tired, overused words. Write them, separated by commas.',
                gen(rng) {
                    const p = pickFresh(rng, 'tparas', TIRED_PARAS);
                    const words = [...p.matchAll(/\[([^\]]+)\]/g)].map(m => m[1]);
                    return {
                        q: `Find the <b>${words.length}</b> tired words: <i>“${plain(p)}”</i>`,
                        ans: LA.set(words),
                        hint: 'Read one sentence at a time. Check each word against the list: good, nice, bad, big, little, fun, great, cool, awesome, pretty, very, really, went, got, said, thing, stuff, happy, sad.',
                        sol: `The tired words are <b>${words.join(', ')}</b>. Each one could be swapped for a vivid verb, a precise noun, or a sensory detail.`,
                    };
                },
            },
            {
                id: 'best-revision', name: 'Which revision is best?', level: 3,
                directions: 'Choose the revision that uses vivid verbs, precise nouns or sensory details. Circle the letter.',
                gen(rng) {
                    const e = pickFresh(rng, 'revise', REVISE);
                    return {
                        q: `Which is the best revision of this sentence? <i>${e.o}</i>`,
                        ans: LA.mc(rng, e.best, e.w),
                        hint: 'Adding “very,” “really,” or other tired words does not paint a clearer picture. Look for exact nouns, strong verbs and senses.',
                        sol: `The best revision paints a picture with precise words: “${e.best}” The others only pile on tired words like <i>very, really, nice, big</i> or <i>stuff</i>.`,
                    };
                },
            },
            {
                id: 'show-rewrite', name: 'Rewrite to show', level: 3,
                directions: 'Rewrite each telling sentence so it SHOWS the feeling. Do not use the feeling word.',
                gen(rng) {
                    const x = pickFresh(rng, 'show', SHOWS);
                    return {
                        q: `Rewrite to show, not tell: <b>“${x.who} was ${x.f}.”</b> Do not use the word <i>${x.f}</i>.`,
                        ans: LA.open(x.s, [`I did not use the word “${x.f}.”`, 'I showed an action, a body clue, or words the character says.', 'A reader could guess the feeling from my clues.', 'My sentence starts with a capital and ends with an end mark.'], { lines: 2 }),
                        hint: `Picture someone who is ${x.f}. What do they DO? What happens to their face, hands or voice?`,
                        sol: `Any sentence that gives clear clues for “${x.f}” without naming it works. The sample uses actions and body language.`,
                    };
                },
            },
            {
                id: 'word-choice-writing', name: 'Writing task', level: 3,
                directions: 'Writing task. Plan in the chart first. Then write a paragraph of at least five sentences. Use the VIVID checklist.',
                gen(rng) {
                    const t = pickFresh(rng, 'tasks', TASKS);
                    return {
                        q: t.p,
                        ans: LA.open(t.s, [...t.c, 'I used vivid verbs and precise nouns (no “thing” or “stuff”).', 'I did not use tired words like good, nice, fun, very or went.', 'I wrote at least five sentences, and each one starts with a capital and ends with an end mark.'], { lines: 9, organizer: t.org }),
                        hint: 'Fill in the chart first. Then turn your best details into sentences, and check each one for tired words.',
                        sol: 'Answers will vary. Compare with the sample: it uses vivid verbs, precise nouns, and several senses.',
                    };
                },
            },
        ],
        assignment: [
            ['tired-word', 4], ['precise-noun', 4], ['which-sense', 4], ['name-feeling', 3],
            ['vivid-verb', 5], ['replace-tired', 5], ['said-verb', 4], ['show-tell', 4], ['sense-detail', 4],
            ['tired-paragraph', 2], ['best-revision', 3], ['show-rewrite', 2], ['word-choice-writing', 1],
        ],
    });
})();
