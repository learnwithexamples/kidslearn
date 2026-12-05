/* Grammar · Step 5 · Pronouns (grades 3–5). */
(function () {
    'use strict';
    const cap = LA.cap;
    const blankIn = s => s.replace('___', LA.blank);

    // ── Pronoun facts ──
    const KIND_NAME = { s: 'subject pronoun', o: 'object pronoun', p: 'possessive pronoun', r: 'reflexive pronoun' };
    const KIND_LIST = ['subject pronoun', 'object pronoun', 'possessive pronoun', 'reflexive pronoun'];
    const KIND_WHY = {
        s: w => `The word <b>${w}</b> is doing the action — it is the subject, so it is a <b>subject pronoun</b>.`,
        o: w => `The word <b>${w}</b> receives the action or comes after a word like <i>to, for, at, with</i>, so it is an <b>object pronoun</b>.`,
        p: w => `The word <b>${w}</b> shows who owns something, so it is a <b>possessive pronoun</b>.`,
        r: w => `The word <b>${w}</b> ends in -self or -selves and points back to the subject, so it is a <b>reflexive pronoun</b>.`,
    };

    // Sentences with every pronoun tagged [word:kind]. No pronoun repeats inside a sentence,
    // and no other pronoun-like words (this, that, who, everyone…) appear.
    const TAGGED = [
        '[She:s] gave [me:o] [her:p] old bike.',
        '[We:s] cheered when the runners passed [us:o].',
        'Grandpa taught [himself:r] to play the banjo.',
        '[They:s] hid the presents in [their:p] closet.',
        'Is the blue lunch box [yours:p]?',
        'Coach Diaz handed [him:o] a water bottle.',
        '[I:s] painted [my:p] bedroom bright blue.',
        'The kitten chased [its:p] tail around the rug.',
        'Can [you:s] help [us:o] carry the boxes?',
        '[He:s] wrote [her:o] a thank-you note.',
        'The twins made [themselves:r] a giant sandwich.',
        'Mom drove [them:o] to the library.',
        'The red scooter is [mine:p].',
        '[We:s] built [ourselves:r] a fort out of blankets.',
        'The puppy licked [me:o] on the nose.',
        '[She:s] smiled at [herself:r] in the mirror.',
        'Are the striped mittens [hers:p] or [his:p]?',
        'The teacher read [us:o] a story about whales.',
        '[I:s] showed [them:o] [my:p] rock collection.',
        '[They:s] cleaned up the park by [themselves:r].',
        'The prize is [ours:p]!',
        'Did [he:s] lose [his:p] glasses again?',
        'Aunt Rosa sent [me:o] a postcard from Peru.',
        'The robot lifted [itself:r] off the floor.',
        '[You:s] should be proud of [yourself:r].',
        '[Our:p] neighbors waved to [us:o] from [their:p] porch.',
        'Lena asked [him:o] to pass the salt.',
        '[She:s] and Omar planted tomatoes.',
        'The geese flapped [their:p] wings and flew south.',
        'Please give the map to [me:o].',
        '[I:s] hurt [myself:r] on the monkey bars.',
        'Is the green umbrella [theirs:p]?',
        'Dad made [us:o] pancakes for breakfast.',
        '[He:s] hummed quietly to [himself:r].',
        'The bird built [its:p] nest in the gutter.',
        '[We:s] invited [her:o] to the party.',
        'The muddy boots are [yours:p], not [mine:p].',
        'The coach reminded [them:o] to stretch.',
        '[They:s] gave [him:o] a standing ovation.',
        'The puppies curled up next to [me:o].',
        '[You:s] left [your:p] jacket on the bus.',
        'Jada saw [herself:r] on the big screen at the game.',
        'Grandma knitted [us:o] warm scarves.',
        '[I:s] lent [her:o] [my:p] markers.',
        'The tiny frog hid [itself:r] under a leaf.',
        'Will [they:s] bring [their:p] guitars?',
        '[He:s] built the shelf by [himself:r].',
        'Grandma gave [us:o] [her:p] secret cookie recipe.',
        '[They:s] asked [me:o] to join [their:p] band.',
        'Is this seat [yours:p] or [ours:p]?',
        '[We:s] packed [our:p] bags the night before the trip.',
        'The goat tried to eat [my:p] homework!',
        'The kittens stretched [themselves:r] out in the sun.',
        'Dad told [them:o] a story about [his:p] first job.',
        '[I:s] made [myself:r] a cup of cocoa.',
        'Mrs. Ito thanked [us:o] for the flowers.',
        'The trophy on the shelf is [theirs:p].',
        'Did [she:s] find [her:p] missing earring?',
        'The pony shook [its:p] mane and trotted off.',
        '[He:s] waved to [her:o] across the street.',
        'The baby saw [herself:r] in the mirror and giggled.',
        '[We:s] watched the robot clean [itself:r].',
    ];
    const parseTagged = s => {
        const words = [];
        const plain = s.replace(/\[(\w+):(\w)\]/g, (_, w, k) => { words.push({ w, k }); return w; });
        return { plain, words };
    };
    const showTagged = (s, uIndex) => { let i = 0; return s.replace(/\[(\w+):(\w)\]/g, (_, w) => (i++ === uIndex ? `<u>${w}</u>` : w)); };

    // Replace the underlined words with a pronoun.
    const REPLACE = [
        ['<u>Lena and Raj</u> went sledding.', 'They'], ['I gave the note to <u>Mr. Kim</u>.', 'him'],
        ['<u>The volcano</u> erupted last spring.', 'It'], ['Please call <u>Grandma</u> after dinner.', 'her'],
        ['<u>My sister and I</u> baked muffins.', 'We'], ['Coach Lee cheered for <u>Maya and me</u>.', 'us'],
        ['<u>Uncle Ben</u> fixed the leaky faucet.', 'He'], ['The bus driver waved at <u>the kids</u>.', 'them'],
        ['<u>Ms. Ortiz</u> teaches fourth grade.', 'She'], ['We watched <u>the fireworks</u> from the hill.', 'them'],
        ['<u>The kittens</u> napped in a sunny spot.', 'They'], ['Dad read <u>Sam and Kira</u> a bedtime story.', 'them'],
        ['<u>The moon</u> glowed above the lake.', 'It'], ['Have you met <u>my cousin Tom</u>?', 'him'],
        ['<u>Aunt Priya</u> grows peppers in her garden.', 'She'], ['Our class wrote letters to <u>Mrs. Park</u>.', 'her'],
        ['<u>The soccer ball</u> rolled into the street.', 'It'], ['Jamal shared his popcorn with <u>Ella</u>.', 'her'],
        ['<u>Grandpa and Grandma</u> live in Ohio.', 'They'], ['The lifeguard told <u>my friends and me</u> to walk.', 'us'],
        ['<u>You and I</u> make a great team.', 'We'], ['The librarian found <u>the book</u> for me.', 'it'],
        ['<u>The boys</u> raced to the finish line.', 'They'], ['The crowd cheered for <u>Carlos</u>.', 'him'],
        ['<u>Mrs. Chen</u> drove the van.', 'She'], ['The baby giggled at <u>the puppy</u>.', 'it', ['it', 'him', 'her']],
        ['<u>My brother</u> lost a tooth.', 'He'], ['Will you help <u>Nora</u> with the puzzle?', 'her'],
        ['<u>The rain</u> stopped at noon.', 'It'], ['Mom hugged <u>my sister and me</u>.', 'us'],
        ['<u>The astronauts</u> floated in the space station.', 'They'], ['The squirrel buried <u>the acorns</u>.', 'them'],
        ['<u>Rosa</u> plays the trumpet.', 'She'], ['The coach gave <u>Leo</u> a medal.', 'him'],
        ['Please put <u>the dishes</u> in the sink.', 'them'], ['<u>Dad and I</u> washed the car.', 'We'],
        ['<u>The bridge</u> was closed for repairs.', 'It'], ['Ava drew a picture of <u>her grandparents</u>.', 'them'],
        ['<u>Mr. Okafor</u> coaches our team.', 'He'], ['The waiter brought <u>Mia and Jo</u> two menus.', 'them'],
        ['<u>The scientists</u> studied the glacier.', 'They'], ['<u>Kenji</u> built a model rocket.', 'He'],
        ['<u>Maria\'s</u> backpack is purple.', 'Her'], ['The dog shook <u>the dog\'s</u> wet fur.', 'its', ['its', 'his', 'her']],
        ['<u>The children\'s</u> paintings hung in the hall.', 'Their'], ['I borrowed <u>Ben\'s</u> pencil.', 'his'],
        ['The bird flapped <u>the bird\'s</u> wings.', 'its'], ['The red sweater is <u>Nadia\'s</u>.', 'hers'],
        ['The tent is <u>Josh and Amir\'s</u>.', 'theirs'], ['<u>Grandpa\'s</u> garden is full of beans.', 'His'],
        ['<u>The lighthouse</u> blinked all night.', 'It'], ['The tour guide led <u>Ana and me</u> into the cave.', 'us'],
        ['<u>Ms. Hall</u> read us a poem.', 'She'], ['I mailed a letter to <u>Uncle Dev</u>.', 'him'],
        ['<u>The waves</u> crashed on the rocks.', 'They'], ['We cheered for <u>the swimmers</u>.', 'them'],
        ['<u>Kayla and I</u> painted the fence.', 'We'], ['The wind knocked over <u>the trash can</u>.', 'it'],
        ['<u>Our neighbors</u> have a pool.', 'They'], ['Grandpa called <u>Mom and me</u> on the phone.', 'us'],
        ['Did you thank <u>Mrs. Ruiz</u>?', 'her'], ['<u>The movie</u> was too long.', 'It'],
        ['I found <u>the keys</u> under the couch.', 'them'], ['<u>Leo\'s</u> drawing won a ribbon.', 'His'],
        ['The kids ate <u>the kids\'</u> lunches outside.', 'their'], ['That blue kite is <u>Omar\'s</u>.', 'his'],
        ['The bikes by the fence are <u>Mia and Zoe\'s</u>.', 'theirs'], ['<u>Aunt Lin\'s</u> garden has a pond.', 'Her'],
    ];
    const PR_WHY = {
        he: 'one boy or man doing the action → subject pronoun <b>he</b>',
        she: 'one girl or woman doing the action → subject pronoun <b>she</b>',
        it: 'one thing or animal → <b>it</b>',
        we: 'a group that includes the speaker (I), doing the action → <b>we</b>',
        they: 'more than one, doing the action → <b>they</b>',
        him: 'one boy or man receiving the action (or after to/for/with) → object pronoun <b>him</b>',
        her: 'one girl or woman — as an object or an owner → <b>her</b>',
        us: 'a group that includes the speaker (me), receiving the action → object pronoun <b>us</b>',
        them: 'more than one, receiving the action (or after to/for/at) → object pronoun <b>them</b>',
        its: 'one thing or animal that owns something → <b>its</b> (no apostrophe)',
        his: 'one boy or man who owns something → <b>his</b>',
        their: 'more than one owner → <b>their</b>',
        hers: 'one girl or woman who owns it; it stands alone at the end → <b>hers</b>',
        theirs: 'more than one owner; it stands alone at the end → <b>theirs</b> (no apostrophe)',
    };

    // Subject / object choice.
    const PAIRS = [['I', 'me'], ['he', 'him'], ['she', 'her'], ['we', 'us'], ['they', 'them']];
    const S_FR = [
        '{} found a tiny frog by the pond.', '{} built a snow fort after school.', 'After lunch, {} played tag on the field.',
        '{} cheered when the home team scored.', 'Last summer {} visited the aquarium.', '{} carried the heavy boxes to the car.',
        '{} planted sunflower seeds in the garden.', 'Yesterday {} rode the train downtown.', '{} laughed at the clown\'s silly hat.',
        '{} will sing in the spring concert.', 'On Saturday, {} washed the dog.', '{} solved the riddle before anyone else.',
        '{} wrote a letter to the newspaper.', 'At the beach, {} collected shells.', '{} won the spelling bee!',
        '{} could hear the thunder from far away.', 'Before dinner, {} set the table.', '{} spotted a rainbow over the lake.',
    ];
    const O_FR = [
        'Coach Rivera passed the ball to {}.', 'The puppy followed {} all the way home.', 'Grandpa told {} a funny story.',
        'The class gave {} a big cheer.', 'Please save a seat for {}.', 'The teacher asked {} to hand out the papers.',
        'A bee buzzed right past {}.', 'Mom made {} a birthday cake.', 'The usher showed {} where to sit.',
        'Everyone clapped for {}.', 'The tour guide gave {} a map.', 'Our neighbor thanked {} for the cookies.',
        'A goose chased {} across the park.', 'Can you sit next to {}?', 'Aunt June sent {} a postcard.',
        'The coach picked {} for the relay team.', 'This letter is from {}.', 'The lifeguard waved at {}.',
    ];
    const WE_US = [
        ['{} kids planted beans in the garden.', 'We', 'Us', 's'], ['Mr. Lee gave {} kids a puzzle to solve.', 'us', 'we', 'o'],
        ['{} students raised money for the animal shelter.', 'We', 'Us', 's'], ['The guide showed {} fans the dinosaur bones.', 'us', 'we', 'o'],
        ['{} players need water after the game.', 'We', 'Us', 's'], ['The principal thanked {} helpers.', 'us', 'we', 'o'],
        ['{} fourth graders put on a play.', 'We', 'Us', 's'], ['The pizza was a surprise for {} campers.', 'us', 'we', 'o'],
    ];
    const capI = w => (w === 'i' ? 'I' : w);
    const fillSlot = (frame, word) => {
        const atStart = frame.startsWith('{}');
        return frame.replace('{}', atStart ? cap(word) : capI(word));
    };

    // Compound subjects and objects: "Mia and I" / "Mia and me".
    const PARTNERS = ['Mia', 'Leo', 'Grandpa', 'my cousin', 'Ms. Ortiz', 'Dad', 'Aunt Rosa', 'Omar', 'Priya', 'Jamal', 'my best friend', 'Kenji', 'Nadia', 'Mateo', 'Grandma', 'Uncle Ray'];
    const compoundForms = (p, which, role, atStart) => {
        // which: 0 = I/me, 1 = he/him, 2 = she/her
        const [S, O] = [['I', 'me'], ['he', 'him'], ['she', 'her']][which];
        const self = ['myself', 'himself', 'herself'][which];
        const P = atStart ? cap(p) : p;
        const pronFirst = atStart ? cap(O) : capI(O);
        if (role === 's') return { right: `${P} and ${S}`, wrong: [`${P} and ${O}`, `${pronFirst} and ${p}`], single: S, bad: O, P };
        return { right: `${P} and ${O}`, wrong: [`${P} and ${S}`, `${P} and ${self}`], single: O, bad: S, P };
    };

    // Possessives.
    const THINGS = ['scooter', 'umbrella', 'sweater', 'drawing', 'kite', 'basketball', 'puzzle', 'backpack', 'tent', 'canoe', 'skateboard', 'hat', 'blanket', 'trophy', 'sandcastle', 'notebook', 'sled', 'bike', 'birdhouse', 'lunch box', 'jacket', 'guitar'];
    const COLORS = ['red', 'green', 'striped', 'new', 'old', 'blue', 'yellow', 'purple', 'tiny', 'huge', 'shiny', 'orange'];
    const OWNERS = [
        ['me', 'mine', ['mines', 'my']], ['you', 'yours', ["your's", 'your']], ['him', 'his', ["he's", "him's"]],
        ['her', 'hers', ["her's", 'her']], ['us', 'ours', ["our's", 'our']], ['them', 'theirs', ["their's", 'their']],
    ];
    const PAIRS_POSS = [['me', 'my', 'mine'], ['you', 'your', 'yours'], ['her', 'her', 'hers'], ['us', 'our', 'ours'], ['them', 'their', 'theirs']];
    const ITS = [
        ['The cat licked ___ paws.', 'its'], ['___ going to snow tonight.', "It's"], ['The tree lost all of ___ leaves.', 'its'],
        ['I think ___ time for lunch.', "it's"], ['The robot raised ___ arm.', 'its'], ['___ been a long, busy day.', "It's"],
        ['The team won ___ first game.', 'its'], ['Do you know if ___ open on Sundays?', "it's"], ['The bird fed ___ babies a worm.', 'its'],
        ['___ too cold to swim today.', "It's"], ['Our town is proud of ___ new library.', 'its'], ['Look at that kite! ___ stuck in the tree.', "It's"],
        ['The river flooded ___ banks.', 'its'], ['The puppy wagged ___ tail.', 'its'], ['___ my turn to choose the game.', "It's"],
        ['The car needs ___ tires checked.', 'its'], ['I can\'t find the puzzle box. ___ lid is missing.', 'Its'], ['The museum opened ___ new dinosaur hall.', 'its'],
        ['When ___ sunny, we eat outside.', "it's"], ['The snail carries ___ shell everywhere.', 'its'], ['The moon changes ___ shape during the month.', 'its'],
        ['Hurry up! ___ almost time for the bus.', "It's"],
    ];

    // Reflexive pronouns.
    const R_SUBJ = [
        ['I', 'myself'], ['We', 'ourselves'], ['My brother', 'himself'], ['Grandpa', 'himself'], ['Uncle Ray', 'himself'],
        ['Aunt Rosa', 'herself'], ['My sister', 'herself'], ['Grandma', 'herself'], ['The twins', 'themselves'],
        ['Maya and Leo', 'themselves'], ['The players', 'themselves'], ['My parents', 'themselves'], ['Mr. Patel', 'himself'], ['Ms. Kim', 'herself'],
    ];
    const R_FR = [
        '{S} made {R} a cheese sandwich.', '{S} taught {R} to juggle.', '{S} looked at {R} in the mirror.',
        '{S} dried {R} off with a big towel.', '{S} cooked dinner all by {R}.', '{S} bought {R} new sneakers.',
        '{S} reminded {R} to bring an umbrella.', '{S} built the birdhouse by {R}.', '{S} poured {R} some milk.',
        '{S} gave {R} a pat on the back.', '{S} enjoyed {R} at the fair.', '{S} wrapped {R} in a warm blanket.',
    ];
    const R_THING = [
        ['The cat licked ___ clean.', 'itself', 'the cat'], ['The kittens licked ___ clean.', 'themselves', 'the kittens'],
        ['The robot switched ___ off.', 'itself', 'the robot'], ['The door closed by ___.', 'itself', 'the door'],
        ['The puppies tired ___ out.', 'themselves', 'the puppies'], ['The parrot looked at ___ in the mirror.', 'itself', 'the parrot'],
        ['The lizards warmed ___ in the sun.', 'themselves', 'the lizards'], ['The oven turns ___ off after an hour.', 'itself', 'the oven'],
    ];
    const R_WHO = { myself: 'I (the speaker)', ourselves: 'we (a group with the speaker)', himself: 'one boy or man', herself: 'one girl or woman', themselves: 'more than one', itself: 'one thing or animal' };

    // Possessive agreement.
    const AG_PEOPLE = [
        ['Uncle Max', 'his'], ['My grandmother', 'her'], ['The students', 'their'], ['Aunt Lucy', 'her'], ['Mr. Patel', 'his'],
        ['The firefighters', 'their'], ['My little brother', 'his'], ['Ms. Garcia', 'her'], ['Leo and Ana', 'their'],
        ['The girl in the red coat', 'her'], ['The boys on the bus', 'their'], ['The scouts', 'their'], ['The man with the dogs', 'his'],
    ];
    const AG_FR = ['{N} shared {P} snacks with everyone.', '{N} tied {P} shoelaces.', '{N} told us about {P} trip to the mountains.',
        '{N} showed us {P} photos.', '{N} raised {P} hands.', '{N} finished {P} homework early.', '{N} read {P} favorite poems aloud.'];
    const AG_THINGS = [
        ['The puppy wagged ___ tail.', 'its', 'The puppy'], ['The kittens drank ___ milk.', 'their', 'The kittens'], ['The oak tree dropped ___ acorns.', 'its', 'The oak tree'],
        ['The geese flapped ___ wings.', 'their', 'The geese'], ['The spider spun ___ web in the corner.', 'its', 'The spider'], ['The bees flew back to ___ hive.', 'their', 'The bees'],
        ['The penguins huddled close to ___ chicks.', 'their', 'The penguins'], ['The school celebrated ___ 100th birthday.', 'its', 'The school'], ['The cars flashed ___ headlights.', 'their', 'The cars'],
        ['The whale slapped ___ tail on the water.', 'its', 'The whale'], ['The ants carried crumbs to ___ nest.', 'their', 'The ants'], ['The rabbit twitched ___ nose.', 'its', 'The rabbit'],
    ];
    const AG_NEXT = [
        ['My aunts called last night. ___ are visiting on Sunday.', 'They'], ['The bus was late. ___ got stuck in traffic.', 'It'],
        ['Mr. Brown is our coach. ___ blows a loud whistle.', 'He'], ['Grandma loves puzzles. ___ finished one with 1,000 pieces.', 'She'],
        ['The cookies smell great. ___ just came out of the oven.', 'They'], ['Our new TV is huge. ___ covers half the wall.', 'It'],
        ['Nina and Jo are twins. ___ have the same birthday.', 'They'], ['My uncle is a pilot. ___ flies to Alaska every week.', 'He'],
        ['The storm passed quickly. ___ left puddles everywhere.', 'It'], ['Ms. Brooks teaches art. ___ showed us how to mix colors.', 'She'],
        ['The tomatoes are ripe. ___ are ready to pick.', 'They'], ['The library got new books. ___ are on the front shelf.', 'They'],
        ['Dad fixed the fence. ___ used a hammer and nails.', 'He'], ['My sister plays the cello. ___ practices every night.', 'She'],
    ];
    const NUM = { his: 'one boy or man', her: 'one girl or woman', its: 'one animal or thing', their: 'more than one', He: 'one boy or man', She: 'one girl or woman', It: 'one animal or thing', They: 'more than one' };

    // Antecedents: [sentence, correct, wrong choices].
    const ANTE = [
        ['Lena found a shell and gave <u>it</u> to Dad.', 'shell', ['Lena', 'Dad']],
        ['The kids made a card for Mrs. Park because <u>she</u> was sick.', 'Mrs. Park', ['kids', 'card']],
        ['When the bell rang, the students grabbed <u>their</u> coats.', 'students', ['bell', 'coats']],
        ['Omar lost his hat, but Kim found <u>it</u> on the bus.', 'hat', ['Omar', 'Kim', 'bus']],
        ['The puppies were muddy, so Dad washed <u>them</u>.', 'puppies', ['Dad']],
        ['Grandma called Leo and asked <u>him</u> to visit.', 'Leo', ['Grandma']],
        ['Ana and Ben built a robot, and <u>they</u> entered it in the science fair.', 'Ana and Ben', ['Ana', 'robot']],
        ['My sister painted a picture of a horse. <u>It</u> is hanging in the hall.', 'picture', ['horse', 'sister']],
        ['Mr. Diaz thanked the volunteers because <u>they</u> cleaned the park.', 'volunteers', ['Mr. Diaz', 'park']],
        ['Kira forgot her lunch, so her mom brought <u>it</u> to school.', 'lunch', ['Kira', 'school']],
        ['The farmer fed the cows before <u>he</u> milked them.', 'farmer', ['cows']],
        ['The farmer fed the cows before he milked <u>them</u>.', 'cows', ['farmer']],
        ['Jada asked her brothers if <u>they</u> wanted popcorn.', 'brothers', ['Jada', 'popcorn']],
        ['The robin built a nest, and then <u>it</u> laid three blue eggs.', 'robin', ['nest', 'eggs']],
        ['Uncle Sam gave Mia a kite, and <u>she</u> flew it at the beach.', 'Mia', ['Uncle Sam', 'kite']],
        ['Uncle Sam gave Mia a kite, and she flew <u>it</u> at the beach.', 'kite', ['Mia', 'beach']],
        ['The scouts set up <u>their</u> tents by the river.', 'scouts', ['tents', 'river']],
        ['When Carlos saw the snake, <u>he</u> stepped back slowly.', 'Carlos', ['snake']],
        ['The flowers look dry, so please give <u>them</u> some water.', 'flowers', ['water']],
        ['Priya read the book twice because <u>she</u> loved the ending.', 'Priya', ['book', 'ending']],
        ['Priya read the book twice because she loved <u>its</u> ending.', 'book', ['Priya']],
        ['The players hugged <u>their</u> coach after the game.', 'players', ['coach', 'game']],
        ['Dad bought new shoes, but <u>they</u> were too small.', 'shoes', ['Dad']],
        ['Ms. Lee showed the class a fossil that <u>she</u> found in Utah.', 'Ms. Lee', ['class', 'fossil']],
        ['The kitten climbed the curtain, and then <u>it</u> couldn\'t get down.', 'kitten', ['curtain']],
        ['Maya and I washed the dog, and then <u>we</u> made lunch.', 'Maya and I', ['Maya', 'dog']],
        ['The astronauts waved to <u>their</u> families.', 'astronauts', ['families']],
        ['Leo gave his old bike to Sam because <u>it</u> was too small for him.', 'bike', ['Leo', 'Sam']],
        ['Grandpa planted carrots, and <u>they</u> grew quickly.', 'carrots', ['Grandpa']],
        ['The pilot spoke to the passengers before <u>she</u> landed the plane.', 'pilot', ['passengers', 'plane']],
        ['When the eggs hatched, the ducklings followed <u>their</u> mother.', 'ducklings', ['eggs', 'mother']],
        ['Rosa wrote a song and sang <u>it</u> for her family.', 'song', ['Rosa', 'family']],
        ['The girls fed the ducks until <u>they</u> ran out of bread.', 'girls', ['ducks', 'bread']],
        ['Mom found the remote after <u>she</u> looked under the couch.', 'Mom', ['remote', 'couch']],
        ['The library is closed because <u>it</u> is getting a new roof.', 'library', ['roof']],
        ['The squirrels ran up the tree when <u>they</u> heard the dog.', 'squirrels', ['tree', 'dog']],
        ['Nadia packed her swimsuit because <u>she</u> was going to the pool.', 'Nadia', ['swimsuit', 'pool']],
        ['The cookies were so good that Dad ate three of <u>them</u>.', 'cookies', ['Dad']],
        ['When the storm hit, <u>it</u> knocked down two trees.', 'storm', ['trees']],
        ['Mr. Ford fixed the old clock, and now <u>it</u> ticks again.', 'clock', ['Mr. Ford']],
        ['The campers sang songs while <u>they</u> roasted marshmallows.', 'campers', ['songs', 'marshmallows']],
        ['Zoe lent Mateo her umbrella, and <u>he</u> returned it the next day.', 'Mateo', ['Zoe', 'umbrella']],
        ['Zoe lent Mateo her umbrella, and he returned <u>it</u> the next day.', 'umbrella', ['Zoe', 'Mateo']],
        ['The bees buzzed around the flowers because <u>they</u> wanted nectar.', 'bees', ['flowers', 'nectar']],
    ];

    // One-error rewrites (hand bank). [wrong, right, why, extra accepted]
    const FIX_BANK = [
        ['Our dog wagged their tail.', 'Our dog wagged its tail.', 'One dog → <b>its</b>.'],
        ['He taught hisself to skateboard.', 'He taught himself to skateboard.', '<i>Hisself</i> is not a word. Use <b>himself</b>.'],
        ['The boys made theirselves a snack.', 'The boys made themselves a snack.', '<i>Theirselves</i> is not a word. Use <b>themselves</b>.'],
        ["Is this jacket your's?", 'Is this jacket yours?', 'Possessive pronouns never have an apostrophe: <b>yours</b>.'],
        ["The cat chased it's shadow.", 'The cat chased its shadow.', "<i>It's</i> means \"it is.\" The owner word is <b>its</b>."],
        ["That puppy is our's.", 'That puppy is ours.', 'Possessive pronouns never have an apostrophe: <b>ours</b>.'],
        ['Myself and Jo set up the tent.', 'Jo and I set up the tent.', 'Use <i>myself</i> only to point back to <i>I</i>. The subject needs <b>I</b>, and you name yourself last.'],
        ['Please give the tickets to Ava or myself.', 'Please give the tickets to Ava or me.', 'After <i>to</i>, use the object pronoun <b>me</b>, not <i>myself</i>.'],
        ['Us kids built a snowman.', 'We kids built a snowman.', 'Cover <i>kids</i>: "We built a snowman." Use <b>We</b>.'],
        ['The coach gave we players a pep talk.', 'The coach gave us players a pep talk.', 'Cover <i>players</i>: "gave us a pep talk." Use <b>us</b>.'],
        ['Between you and I, the soup was too salty.', 'Between you and me, the soup was too salty.', 'After <i>between</i>, use object pronouns: <b>you and me</b>.'],
        ["Those markers are their's.", 'Those markers are theirs.', 'Possessive pronouns never have an apostrophe: <b>theirs</b>.'],
        ["The bear scratched it's back on a tree.", 'The bear scratched its back on a tree.', "<i>It's</i> means \"it is.\" The owner word is <b>its</b>."],
        ['The geese flew to its nests by the lake.', 'The geese flew to their nests by the lake.', 'Geese is plural → <b>their</b>.'],
        ['Grandma knitted herselves a hat.', 'Grandma knitted herself a hat.', 'One person → <b>herself</b>. There is no "herselves".'],
        ['The players cheered for theirself.', 'The players cheered for themselves.', 'More than one player → <b>themselves</b>.'],
        ['Those mittens are mines.', 'Those mittens are mine.', 'The word is <b>mine</b> — there is no s.'],
    ];

    // Daily-language-review sentences: pronouns plus earlier skills.
    const DLR = [
        { w: 'me and kayla walked to the park on saturday', r: 'Kayla and I walked to the park on Saturday.', f: ['me and kayla → Kayla and I (subject pronoun; name yourself last)', 'saturday → Saturday', 'add a period'] },
        { w: "the dog wagged it's tail at grandpa", r: 'The dog wagged its tail at Grandpa.', f: ['the → The', "it's → its", 'grandpa → Grandpa', 'add a period'] },
        { w: 'can you help my brother and i with this puzzle', r: 'Can you help my brother and me with this puzzle?', f: ['can → Can', 'i → me (object pronoun after help)', 'add a question mark'] },
        { w: 'him and his dad built theirselves a treehouse', r: 'He and his dad built themselves a treehouse.', alt: ['His dad and he built themselves a treehouse.'], f: ['Him → He (subject pronoun)', 'theirselves → themselves', 'add a period'] },
        { w: "is this umbrella your's or mine", r: 'Is this umbrella yours or mine?', f: ['is → Is', "your's → yours", 'add a question mark'] },
        { w: 'ms. ortiz gave us kids a new book about whales', r: 'Ms. Ortiz gave us kids a new book about whales.', f: ['ms. ortiz → Ms. Ortiz', 'add a period', '(<i>us kids</i> is already correct — "gave us a book")'], n: 2 },
        { w: 'we kids cleaned the beach in july', r: 'We kids cleaned the beach in July.', f: ['we → We', 'july → July', 'add a period'] },
        { w: 'the twins and me rode our bikes to lake street', r: 'The twins and I rode our bikes to Lake Street.', f: ['the → The', 'me → I (subject pronoun)', 'lake street → Lake Street', 'add a period'] },
        { w: 'dad made hisself a sandwich', r: 'Dad made himself a sandwich.', f: ['dad → Dad', 'hisself → himself', 'add a period'] },
        { w: 'the birds flapped its wings and flew away', r: 'The birds flapped their wings and flew away.', f: ['the → The', 'its → their (birds is plural)', 'add a period'] },
        { w: 'mr. chen asked jamal and i to feed the fish', r: 'Mr. Chen asked Jamal and me to feed the fish.', f: ['mr. chen → Mr. Chen', 'jamal → Jamal', 'i → me (object pronoun)', 'add a period'] },
        { w: 'my sister and i baked muffins for our neighbors', r: 'My sister and I baked muffins for our neighbors.', f: ['my → My', 'i → I', 'add a period'] },
        { w: "the team won it's first game on friday", r: 'The team won its first game on Friday.', f: ['the → The', "it's → its", 'friday → Friday', 'add a period'] },
        { w: 'aunt rosa sent leo and i a postcard from mexico', r: 'Aunt Rosa sent Leo and me a postcard from Mexico.', f: ['aunt rosa → Aunt Rosa', 'leo → Leo', 'i → me (object pronoun)', 'mexico → Mexico', 'add a period'] },
        { w: 'did you make that card all by yourself', r: 'Did you make that card all by yourself?', f: ['did → Did', 'add a question mark', '(<i>yourself</i> is correct)'], n: 2 },
        { w: 'the kittens curled up and washed theirselves', r: 'The kittens curled up and washed themselves.', f: ['the → The', 'theirselves → themselves', 'add a period'] },
        { w: 'between you and i, this puzzle is too easy', r: 'Between you and me, this puzzle is too easy.', f: ['between → Between', 'i → me (object pronoun after between)', 'add a period'] },
        { w: 'her and omar won the science fair', r: 'She and Omar won the science fair.', alt: ['Omar and she won the science fair.'], f: ['Her → She (subject pronoun)', 'omar → Omar', 'add a period'] },
        { w: "that blue backpack is her's, not mine", r: 'That blue backpack is hers, not mine.', f: ['that → That', "her's → hers", 'add a period'] },
        { w: 'coach lee gave the trophy to we players', r: 'Coach Lee gave the trophy to us players.', f: ['coach lee → Coach Lee', 'we → us (object pronoun after to)', 'add a period'] },
        { w: 'did ben and him finish the project', r: 'Did Ben and he finish the project?', alt: ['Did he and Ben finish the project?'], f: ['did → Did', 'ben → Ben', 'him → he (subject pronoun)', 'add a question mark'] },
        { w: "the puppy chewed on it's new toy", r: 'The puppy chewed on its new toy.', f: ['the → The', "it's → its", 'add a period'] },
        { w: 'jo and me cant find our tickets', r: "Jo and I can't find our tickets.", f: ['jo → Jo', 'me → I (subject pronoun)', "cant → can't", 'add a period'] },
        { w: 'the bus driver waved to my friends and i', r: 'The bus driver waved to my friends and me.', f: ['the → The', 'i → me (object pronoun after to)', 'add a period'] },
        { w: 'myself and grandpa planted tulips in april', r: 'Grandpa and I planted tulips in April.', f: ['myself and grandpa → Grandpa and I', 'april → April', 'add a period'] },
        { w: "the rabbit twitched it's nose", r: 'The rabbit twitched its nose.', f: ['the → The', "it's → its", 'add a period'] },
        { w: 'lily and her are the fastest runners in our class', r: 'Lily and she are the fastest runners in our class.', alt: ['She and Lily are the fastest runners in our class.'], f: ['lily → Lily', 'her → she (subject pronoun)', 'add a period'] },
        { w: 'dr. patel showed my dad and i the picture', r: 'Dr. Patel showed my dad and me the picture.', f: ['dr. patel → Dr. Patel', 'i → me (object pronoun)', 'add a period'] },
        { w: 'he wrote the poem hisself', r: 'He wrote the poem himself.', f: ['he → He', 'hisself → himself', 'add a period'] },
        { w: "uncle joe and him fixed the tire on grandmas bike", r: "Uncle Joe and he fixed the tire on Grandma's bike.", alt: ["He and Uncle Joe fixed the tire on Grandma's bike."], f: ['uncle joe → Uncle Joe', 'him → he (subject pronoun)', "grandmas → Grandma's", 'add a period'] },
        { w: 'is the red sled ours or theirs', r: 'Is the red sled ours or theirs?', f: ['is → Is', 'add a question mark', '(<i>ours</i> and <i>theirs</i> are correct — no apostrophes)'], n: 2 },
        { w: 'grandma knitted herselves a scarf in october', r: 'Grandma knitted herself a scarf in October.', f: ['grandma → Grandma', 'herselves → herself', 'october → October', 'add a period'] },
        { w: "is this lunch box their's or yours", r: 'Is this lunch box theirs or yours?', f: ['is → Is', "their's → theirs", 'add a question mark'] },
        { w: 'me and dad went fishing at pine lake', r: 'Dad and I went fishing at Pine Lake.', f: ['me and dad → Dad and I (subject pronoun; name yourself last)', 'pine lake → Pine Lake', 'add a period'] },
        { w: 'ms. park gave the award to priya and i', r: 'Ms. Park gave the award to Priya and me.', f: ['ms. park → Ms. Park', 'priya → Priya', 'i → me (object pronoun after to)', 'add a period'] },
        { w: 'the kittens chased their tails all morning', r: 'The kittens chased their tails all morning.', f: ['the → The', 'add a period', '(<i>their</i> is correct — <i>kittens</i> is plural)'], n: 2 },
        { w: 'us kids made a card for mrs. ito', r: 'We kids made a card for Mrs. Ito.', f: ['Us → We (subject pronoun)', 'mrs. ito → Mrs. Ito', 'add a period'] },
        { w: "the robot raised it's arm and waved at leo and i", r: 'The robot raised its arm and waved at Leo and me.', f: ['the → The', "it's → its", 'leo → Leo', 'i → me (object pronoun after at)', 'add a period'] },
        { w: 'the girls built theirselves a fort in the backyard', r: 'The girls built themselves a fort in the backyard.', f: ['the → The', 'theirselves → themselves', 'add a period'] },
        { w: 'that shiny red bike is mines', r: 'That shiny red bike is mine.', f: ['that → That', 'mines → mine', 'add a period'] },
        { w: 'aunt rosa and her drove to florida', r: 'Aunt Rosa and she drove to Florida.', alt: ['She and Aunt Rosa drove to Florida.'], f: ['aunt rosa → Aunt Rosa', 'her → she (subject pronoun)', 'florida → Florida', 'add a period'] },
        { w: 'can you save seats for my sister and i on monday', r: 'Can you save seats for my sister and me on Monday?', f: ['can → Can', 'i → me (object pronoun after for)', 'monday → Monday', 'add a question mark'] },
    ];

    // Proofreading paragraphs: {right|wrong} slots, each a single word.
    const PARAS = [
        { t: 'At the Fair', s: "Last Saturday, Maya and {I|me} went to the county fair. {We|Us} rode the Ferris wheel twice. Maya's grandpa bought {us|we} a bag of kettle corn. Then Maya entered {her|hers} rabbit in the pet show. The rabbit sat still and licked {its|it's} paws. The judge handed Maya and {me|I} a blue ribbon!" },
        { t: 'Camping Trip', s: 'My cousins and {I|me} went camping at Pine Lake. Uncle Ray helped {us|we} set up the tent. {He|Him} showed us how to build a campfire safely. Later, the twins cooked {themselves|theirselves} some hot dogs. A curious raccoon poked {its|it\'s} nose out of the bushes. The tent next to ours was {theirs|their\'s}, and they shared their marshmallows.' },
        { t: 'The Volcano', s: 'Jamal and {I|me} built a volcano for the science fair. {We|Us} mixed baking soda and vinegar inside it. Ms. Brooks asked {us|we} to explain how it worked. Jamal pointed to our chart, and then {he|him} answered every question. Red foam bubbled down {its|it\'s} sides. The judges gave Jamal and {me|I} first prize!' },
        { t: 'The Big Game', s: 'Coach Kim gathered {us|we} players before the big game. {She|Her} told us to pass the ball and stay calm. Ana and {I|me} played defense. The other team took {its|it\'s} first shot early, but our goalie stopped it. After the game, the fans cheered for Ana and {me|I}. The trophy is {ours|our\'s} now!' },
        { t: 'Baking Day', s: 'Grandma and {I|me} baked bread on Sunday. {She|Her} showed me how to knead the dough. The dough puffed up and doubled {its|it\'s} size. My brothers smelled the bread and helped {themselves|theirselves} to a slice. Grandma laughed at {them|they}. The last slice was {mine|mines}!' },
        { t: 'Library Friday', s: 'Every Friday, my sister and {I|me} walk to the library. The librarian, Mr. Ruiz, always saves new books for {us|we}. {He|Him} knows we love mysteries. Last week my sister checked out a book about a ghost ship, and {she|her} read it in one night. The book had a map on {its|it\'s} cover. The next book in the series is {hers|her\'s} to read first.' },
        { t: 'Zoo Day', s: 'Our class visited the zoo on Tuesday. Mr. Lopez led {us|we} to the penguin house first. The penguins flapped {their|its} flippers and dove in. Priya and {I|me} watched a baby giraffe stretch {its|it\'s} long neck. A zookeeper told {us|we} that the baby was only two weeks old. {We|Us} all agreed it was the best trip ever.' },
        { t: 'Pickles the Puppy', s: 'For my birthday, Mom and Dad surprised {me|I} with a puppy. {He|Him} has floppy ears and a spotted tail. My best friend and {I|me} named him Pickles. Pickles chews on everything, even {his|he\'s} own leash! Dad says Pickles will learn to behave {himself|hisself} soon. Until then, I keep {my|mine} shoes in the closet.' },
        { t: 'The Garden', s: 'This spring, my neighbors and {I|me} planted a garden. Mrs. Ito lent {us|we} her shovels. {She|Her} has grown vegetables for thirty years. The tomato plants grew so fast that {they|them} needed tall stakes. A rabbit kept sneaking in to fill {its|it\'s} belly with lettuce. Now the biggest pumpkin in the garden is {ours|our\'s}!' },
        { t: 'Snow Day', s: 'When school closed for snow, my brother and {I|me} ran outside. {We|Us} built a snowman taller than Dad. Mom brought {us|we} mugs of hot cocoa. My brother wrapped {his|he\'s} scarf around the snowman. Then the snowman lost {its|it\'s} carrot nose in the wind. We laughed until {we|us} fell into the snow.' },
        { t: 'The Class Pet', s: 'Our class has a hamster named Biscuit. Every Friday, Mr. Park lets Leo and {me|I} clean the cage. {We|Us} give Biscuit fresh water and seeds. Biscuit stuffs the seeds into {his|he\'s} cheeks. Then {he|him} runs on his wheel for an hour. Leo says the best class pet in the whole school is {ours|our\'s}.' },
        { t: 'The Birdhouse', s: 'Grandpa and {I|me} built a birdhouse in his workshop. {He|Him} showed me how to hold the hammer safely. My little sister wanted to help {us|we}, so she painted the door. A week later, a wren built {its|it\'s} nest inside. Grandpa took a picture of my sister and {me|I} next to the birdhouse. Now we check on {our|ours} little wren every morning.' },
        { t: 'The Lemonade Stand', s: 'Last summer, Priya and {I|me} opened a lemonade stand. Her dad helped {us|we} paint a sign. {We|Us} sold cups for fifty cents each. A mail carrier bought two cups and said {they|them} were the best ever. By noon the pitcher was empty, and {its|it\'s} ice had melted. We split the money, and half of it was {hers|her\'s}.' },
        { t: 'Lost and Found', s: 'Omar lost {his|he\'s} soccer ball at the park. His sister and {he|him} searched under every bench. A girl walking a dog asked {them|they} what was wrong. {She|Her} had seen a ball near the pond. Sure enough, it was floating there, and a duck was pecking at {its|it\'s} side. Omar thanked the girl and gave {her|she} a high five.' },
        { t: 'Music Night', s: 'My cousins and {I|me} put on a show for our family. Tia played {her|hers} violin, and Max played the drums. {They|Them} had practiced for a whole week. At the end, Max bowed so low that he almost fell off {his|he\'s} stool. Grandpa recorded {us|we} on his phone. The loudest cheer of the night was {ours|our\'s}!' },
        { t: 'The Spelling Bee', s: 'Our school held a spelling bee in March. Kenji and {I|me} were the last two spellers. The judge gave {him|he} the word <i>rhythm</i>. {He|Him} spelled it perfectly. Then the judge gave {me|I} the word <i>necessary</i>, and I spelled it right too. In the end, the trophy was {his|he\'s}, but I was proud of my second-place ribbon.' },
        { t: 'New Neighbors', s: 'The Garcias moved into the house next door on Monday. Dad and {I|me} carried a box of plates into {their|they\'re} kitchen. Mrs. Garcia thanked {us|we} with homemade tortillas. {Her|She} twins are in my class at school. Now the twins and {I|me} walk to school together. Their puppy follows {us|we} to the corner every morning.' },
        { t: 'The Kite Contest', s: 'Every spring, our town holds a kite contest at the beach. This year my sister and {I|me} made a dragon kite. {She|Her} painted green scales on it. The wind lifted the kite, and {its|it\'s} long tail danced in the sky. The judges gave {us|we} a ribbon for the most colorful kite. The ribbon now hangs in {our|ours} kitchen.' },
        { t: 'Helping Grandma', s: 'On Saturday, my brothers and {I|me} helped Grandma clean out her garage. {She|Her} gave each of us a job. Mateo swept the whole floor by {himself|hisself}. Luis and {I|me} stacked the old paint cans. Then Grandma found a box of {her|hers} old photos and showed {us|we} pictures of Mom as a baby.' },
        { t: 'The Science Museum', s: 'Our class took a bus to the science museum. A guide named Mr. Shah showed {us|we} a real meteorite. {He|Him} let Ava and {me|I} touch it. The meteorite felt cold, and {its|it\'s} surface was full of tiny holes. Some students took pictures of {themselves|theirselves} next to the dinosaur skeleton. Ava says the best picture is {hers|her\'s}.' },
        { t: 'The Bake Sale', s: 'The fourth graders held a bake sale on Friday. Jada and {I|me} made banana bread. {We|Us} wrapped each slice in paper. Mr. Ellis bought two slices and said {they|them} were delicious. The class raised enough money for {its|it\'s} field trip. Our teacher thanked Jada and {me|I} for all our hard work.' },
        { t: 'A Rainy Weekend', s: 'It rained all weekend, so my cousin and {I|me} stayed inside. {We|Us} built a fort out of blankets and chairs. My cat crawled in and curled up in {its|it\'s} favorite corner. Mom brought {us|we} popcorn and a flashlight. My cousin said it was the best fort {she|her} had ever seen. On Sunday night, Dad helped {us|we} take it down.' },
        { t: 'The Talent Show', s: 'Mia and {I|me} entered the school talent show. {We|Us} did a juggling act with beanbags. During practice, Mia dropped a beanbag on {her|hers} foot. Ms. Cole told {us|we} to keep practicing. On the big night, the audience cheered for Mia and {me|I}. The ribbon for the funniest act was {ours|our\'s}!' },
        { t: 'Fishing with Uncle Dev', s: 'Uncle Dev took my brother and {me|I} fishing at sunrise. {He|Him} showed us how to bait a hook. My brother caught a fish all by {himself|hisself}. The fish flipped {its|it\'s} tail and splashed us. Uncle Dev and {I|me} laughed so hard that we almost fell in. {We|Us} let the fish go, and it swam away.' },
    ];
    const slotRe = /\{([^|}]+)\|([^}]+)\}/g;

    const OPEN = [
        {
            q: 'Write two sentences about something you and a friend did together. Use <b>my friend and I</b> in one sentence and <b>my friend and me</b> in the other.',
            sample: 'My friend and I built a fort out of couch cushions. Mom took a picture of my friend and me inside it.',
            check: ['"my friend and I" is the subject (it comes before the verb)', '"my friend and me" comes after a verb or a word like to, for, with', 'You named yourself last both times', 'Each sentence starts with a capital and ends with an end mark'],
        },
        {
            q: 'Write two sentences about people who did something by themselves. Use two <b>different</b> reflexive pronouns (myself, himself, herself, ourselves, themselves).',
            sample: 'My little sister tied her shoes by herself for the first time. My brothers and I made ourselves a pizza for dinner.',
            check: ['Two different -self/-selves words are used', 'Each reflexive pronoun matches the subject (one person → -self, more → -selves)', 'No "hisself" or "theirselves"', 'Capitals and end marks are correct'],
        },
        {
            q: 'Write three sentences about things that belong to different people. Use <b>mine</b>, <b>hers</b> or <b>his</b>, and <b>theirs</b>.',
            sample: 'The green bike is mine. The scooter with the stickers is hers. The red wagon by the fence is theirs.',
            check: ['mine, hers/his and theirs are each used once', 'None of them has an apostrophe', 'Each possessive pronoun stands alone (no noun right after it)', 'Capitals and end marks are correct'],
        },
        {
            q: 'This paragraph repeats the same names. Rewrite it, using pronouns so it sounds smooth:<br><i>Lucas has a pet turtle. Lucas named the turtle Speedy. Lucas feeds Speedy lettuce every morning. Speedy eats Speedy\'s lettuce very slowly.</i>',
            sample: 'Lucas has a pet turtle. He named it Speedy. He feeds Speedy lettuce every morning. Speedy eats its lettuce very slowly.',
            check: ['The first sentence still names Lucas and the turtle, so readers know who is who', 'He replaces Lucas; it or its replaces the turtle', '<i>its</i> has no apostrophe', 'Every pronoun clearly points to one noun'],
        },
        {
            q: 'Write a short note (3–4 sentences) to a relative about a trip or outing your family took. Use at least one <b>subject pronoun</b>, one <b>object pronoun</b>, and one <b>possessive pronoun</b>. Underline them.',
            sample: 'Dear Aunt Mei, Last weekend <u>we</u> went to the science museum. A guide showed <u>us</u> a real moon rock. <u>My</u> favorite part was the planetarium. I wish you could have come with <u>us</u>!',
            check: ['At least one subject pronoun (I, we, he, she, they)', 'At least one object pronoun (me, us, him, her, them)', 'At least one possessive pronoun (my, our, his, her, their…)', 'Every pronoun is the right kind for its place in the sentence'],
        },
        {
            q: 'Write one sentence that begins with <b>We</b> + a noun (like "We kids…") and one sentence that ends with <b>us</b> + a noun (like "…for us kids").',
            sample: 'We campers sang songs around the fire. The ranger brought hot cocoa for us campers.',
            check: ['"We ___" is the subject of the first sentence', '"us ___" comes after a verb or a word like for, to, with', 'Cover the noun and check: "We sang…", "…for us"', 'Capitals and end marks are correct'],
        },
        {
            q: 'Write three sentences about an animal you like. Refer to the animal with <b>it</b>, <b>its</b>, and <b>itself</b> (one in each sentence).',
            sample: 'An octopus can change its color in a second. It hides from sharks among the rocks. It can even squeeze itself through a tiny hole.',
            check: ['it, its and itself are each used', '<i>its</i> has no apostrophe', 'Each pronoun clearly means the animal', 'Capitals and end marks are correct'],
        },
        {
            q: 'Rewrite these sentences, replacing the repeated nouns with pronouns:<br><i>Nia and Sam found a lost puppy. Nia and Sam carried the puppy home. The puppy licked Nia\'s hand. Sam\'s mom called the puppy\'s owner.</i>',
            sample: 'Nia and Sam found a lost puppy. They carried it home. It licked her hand. Sam\'s mom called its owner.',
            check: ['They replaces Nia and Sam', 'it / its replaces the puppy', 'her replaces Nia\'s', 'Each pronoun still makes it clear who is meant'],
        },
        {
            q: 'Write two sentences about a family member. Use <b>he</b> or <b>she</b> in the first sentence and <b>him</b> or <b>her</b> in the second.',
            sample: 'My uncle is a firefighter, and he works at the station on Elm Street. Last week I made him a thank-you card.',
            check: ['he/she is the subject (it does the action)', 'him/her receives the action or comes after a word like to, for, with', 'Both pronouns clearly mean the same person', 'Capitals and end marks are correct'],
        },
        {
            q: 'Write one sentence that uses <b>its</b> and one sentence that uses <b>it\'s</b>.',
            sample: 'The puppy chased its own tail around the yard. It\'s the silliest thing I have seen all day!',
            check: ['<i>its</i> shows that something belongs to an animal or thing', '<i>it\'s</i> can be read as "it is" or "it has"', 'Try the say-it-long test on both', 'Capitals and end marks are correct'],
        },
        {
            q: 'Write three sentences about a team, club, or class you belong to. Use <b>we</b>, <b>us</b>, and <b>our</b>.',
            sample: 'Our robotics club meets on Thursdays. We are building a robot that can sort colored blocks. Ms. Patel lets us test it in the gym.',
            check: ['<i>we</i> is a subject (before the verb)', '<i>us</i> receives the action or comes after a word like to, for, with', '<i>our</i> comes right before a noun', 'Capitals and end marks are correct'],
        },
        {
            q: 'Rewrite these sentences, replacing the repeated nouns with pronouns:<br><i>Grandma and Grandpa have a farm. Grandma and Grandpa grow corn and pumpkins. Grandpa drives Grandpa\'s tractor every morning. The tractor is older than Mom!</i>',
            sample: 'Grandma and Grandpa have a farm. They grow corn and pumpkins. Grandpa drives his tractor every morning. It is older than Mom!',
            check: ['They replaces Grandma and Grandpa', 'his replaces Grandpa\'s', 'It replaces the tractor', 'Each pronoun still makes it clear who or what is meant'],
        },
        {
            q: 'Write a short thank-you note (3 sentences) to a teacher or coach. Use <b>you</b>, <b>your</b>, and <b>me</b>.',
            sample: 'Dear Coach Ruiz, Thank you for helping me learn to dive. Your tips made me feel brave on the high board. I hope you have a great summer!',
            check: ['you, your and me are each used', '<i>your</i> comes right before a noun (no apostrophe)', '<i>me</i> receives the action or comes after a word like for, to, with', 'The note starts with a greeting and every sentence has an end mark'],
        },
        {
            q: 'Write two sentences about things that belong to you and your family. Use <b>ours</b> in one sentence and <b>yours</b> in a question.',
            sample: 'The tent with the red flag is ours. Which one is yours?',
            check: ['<i>ours</i> and <i>yours</i> stand alone (no noun right after them)', 'Neither word has an apostrophe', 'The question ends with a question mark', 'Each sentence begins with a capital'],
        },
    ];

    LA.register({
        course: 'grammar',
        id: 5,
        goals: [
            'Use <b>subject pronouns</b> (I, he, she, we, they) and <b>object pronouns</b> (me, him, her, us, them) in the right places — even in pairs like <i>Mia and I</i>.',
            'Show ownership with <b>possessive pronouns</b> (my/mine, your/yours, its, their/theirs) — never with an apostrophe.',
            'Use <b>reflexive pronouns</b> (myself, himself, themselves) correctly, and never say <i>hisself</i> or <i>theirselves</i>.',
            'Make every pronoun <b>agree</b> with the noun it stands for, so the reader always knows who is meant.',
        ],
        reminder: 'Doer → I, he, she, we, they. Receiver (or after to/for/with) → me, him, her, us, them. Cover the other name to test: "Mia and I went" → "I went." Owner words (yours, its, theirs) never take an apostrophe.',
        tutorial: [
            {
                h: 'What is a pronoun?',
                html: `<p>A <b>pronoun</b> is a word that takes the place of a noun. Without pronouns, writing gets boring fast:</p>
                    <div class="la-model">Leo grabbed Leo's skateboard. Leo rode the skateboard to the park, and the skateboard hit a rock.</div>
                    <p>With pronouns it sounds smooth:</p>
                    <div class="la-model">Leo grabbed <b>his</b> skateboard. <b>He</b> rode <b>it</b> to the park, and <b>it</b> hit a rock.</div>
                    <div class="la-key">The noun a pronoun stands for is called its <b>antecedent</b> (an-tuh-SEE-dent — "the one that goes before").
                    In the model, <i>Leo</i> is the antecedent of <i>he</i> and <i>his</i>, and <i>skateboard</i> is the antecedent of <i>it</i>.</div>
                    <p>There are four main kinds of pronouns, and each has its own job:</p>
                    <table><tr><th>Kind</th><th>Job</th><th>Pronouns</th></tr>
                    <tr><td><span class="hl1">Subject</span></td><td>does the action</td><td>I, you, he, she, it, we, they</td></tr>
                    <tr><td><span class="hl2">Object</span></td><td>receives the action</td><td>me, you, him, her, it, us, them</td></tr>
                    <tr><td><span class="hl3">Possessive</span></td><td>shows who owns</td><td>my/mine, your/yours, his, her/hers, its, our/ours, their/theirs</td></tr>
                    <tr><td><span class="hl4">Reflexive</span></td><td>points back to the subject</td><td>myself, yourself, himself, herself, itself, ourselves, yourselves, themselves</td></tr></table>`,
            },
            {
                h: 'Subject pronouns and object pronouns',
                html: `<p>A <span class="hl1">subject pronoun</span> is the <b>doer</b>. It usually comes <b>before</b> the verb.
                    An <span class="hl2">object pronoun</span> is the <b>receiver</b>. It comes <b>after</b> an action verb or after a little
                    word like <i>to, for, with, at, from, between</i>.</p>
                    <table><tr><th>Subject (doer)</th><th>Object (receiver)</th><th>Example</th></tr>
                    <tr><td>I</td><td>me</td><td><span class="hl1">I</span> called Grandma. Grandma called <span class="hl2">me</span>.</td></tr>
                    <tr><td>he</td><td>him</td><td><span class="hl1">He</span> passed the ball. The ball went to <span class="hl2">him</span>.</td></tr>
                    <tr><td>she</td><td>her</td><td><span class="hl1">She</span> waved. We waved at <span class="hl2">her</span>.</td></tr>
                    <tr><td>we</td><td>us</td><td><span class="hl1">We</span> sang. The crowd cheered for <span class="hl2">us</span>.</td></tr>
                    <tr><td>they</td><td>them</td><td><span class="hl1">They</span> laughed. The clown made <span class="hl2">them</span> laugh.</td></tr>
                    <tr><td>you, it</td><td>you, it</td><td>These two are the same in both columns!</td></tr></table>
                    <div class="la-tip"><b>Ear test:</b> you would never say "<i>Me</i> called Grandma" or "Grandma called <i>I</i>."
                    Trust your ear when the pronoun is by itself.</div>`,
            },
            {
                h: 'The cover-up trick for pairs',
                html: `<p>Your ear gets fooled when a pronoun is paired with another person: <i>Mia and me went…?</i> <i>Mia and I went…?</i>
                    Use the <b>cover-up trick</b>: cover the other person and read the sentence with only the pronoun.</p>
                    <table><tr><th>Sentence</th><th>Cover "Mia and"</th><th>Correct</th></tr>
                    <tr><td>Mia and (I / me) went sledding.</td><td><b>I</b> went sledding. ✓ <s>Me went</s></td><td>Mia and <b>I</b> went sledding.</td></tr>
                    <tr><td>Dad drove Mia and (I / me) home.</td><td>Dad drove <b>me</b> home. ✓ <s>drove I</s></td><td>Dad drove Mia and <b>me</b> home.</td></tr>
                    <tr><td>(He / Him) and Omar won.</td><td><b>He</b> won. ✓</td><td><b>He</b> and Omar won.</td></tr></table>
                    <div class="la-rule">Be polite: name the other person first and yourself last — <i>Mia and I</i>, not <i>I and Mia</i>.</div>
                    <div class="la-warn"><b>Common mistakes:</b> "<s>Me and Jake</s> fed the fish" → <b>Jake and I</b> fed the fish.
                    "<s>Between you and I</s>" → <b>between you and me</b> (after <i>between</i>, use object pronouns).</div>
                    <div class="la-tip"><b>We kids or us kids?</b> Cover the noun: "<b>We</b> (kids) planted beans." "Mr. Lee gave <b>us</b> (kids) a puzzle."</div>`,
            },
            {
                h: 'Possessive pronouns: no apostrophes!',
                html: `<p><span class="hl3">Possessive pronouns</span> show who owns something. Each person has <b>two</b> forms: one that goes
                    <b>before a noun</b>, and one that <b>stands alone</b>.</p>
                    <table><tr><th>Before a noun</th><th>Stands alone</th><th>Example</th></tr>
                    <tr><td>my</td><td>mine</td><td>This is <b>my</b> kite. This kite is <b>mine</b>.</td></tr>
                    <tr><td>your</td><td>yours</td><td><b>Your</b> coat is here. Is this coat <b>yours</b>?</td></tr>
                    <tr><td>his</td><td>his</td><td><b>His</b> dog barks. The dog is <b>his</b>.</td></tr>
                    <tr><td>her</td><td>hers</td><td><b>Her</b> bike is red. The red bike is <b>hers</b>.</td></tr>
                    <tr><td>its</td><td>—</td><td>The cat licked <b>its</b> paw.</td></tr>
                    <tr><td>our</td><td>ours</td><td><b>Our</b> team won. The prize is <b>ours</b>.</td></tr>
                    <tr><td>their</td><td>theirs</td><td><b>Their</b> house is blue. The blue house is <b>theirs</b>.</td></tr></table>
                    <div class="la-warn"><b>Never use an apostrophe in a possessive pronoun:</b> <s>your's</s>, <s>her's</s>, <s>our's</s>,
                    <s>their's</s>, <s>mines</s>. Nouns use apostrophes (<i>Lena's</i>); pronouns already show ownership by themselves.</div>
                    <div class="la-key"><b>its or it's?</b> Say "it is" (or "it has") in the blank. If it makes sense, write <b>it's</b>.
                    If not, write <b>its</b>. "<b>It's</b> raining" = it is raining. "The dog wagged <b>its</b> tail" — not "it is tail"!</div>`,
            },
            {
                h: 'Reflexive pronouns: -self and -selves',
                html: `<p>A <span class="hl4">reflexive pronoun</span> ends in <b>-self</b> (one) or <b>-selves</b> (more than one). It points back
                    — like a reflection in a mirror — to the subject of the same sentence.</p>
                    <div class="la-chips"><span>I → myself</span><span>you → yourself / yourselves</span><span>he → himself</span><span>she → herself</span><span>it → itself</span><span>we → ourselves</span><span>they → themselves</span></div>
                    <ul><li><span class="hl1">Grandpa</span> taught <span class="hl4">himself</span> to play the banjo.</li>
                    <li><span class="hl1">The twins</span> made <span class="hl4">themselves</span> a snack.</li>
                    <li><span class="hl1">The cat</span> licked <span class="hl4">itself</span> clean.</li></ul>
                    <div class="la-warn"><b>Not real words:</b> <s>hisself</s> → <b>himself</b>; <s>theirselves</s> → <b>themselves</b>;
                    <s>ourself</s> → <b>ourselves</b>.</div>
                    <div class="la-tip"><b>Myself rule:</b> use <i>myself</i> only when <i>I</i> is already the subject: "<i>I</i> made <b>myself</b> a snack."
                    Don't use it to sound fancy: "Give the papers to Ava or <s>myself</s>" → "to Ava or <b>me</b>."</div>`,
            },
            {
                h: 'Make pronouns agree',
                html: `<p>A pronoun must <b>match</b> its antecedent — the noun it stands for.</p>
                    <ul><li><b>Number:</b> one → one, more than one → more than one.
                    <i>The <span class="hl1">bird</span> flapped <span class="hl3">its</span> wings.</i> / <i>The <span class="hl1">birds</span> flapped <span class="hl3">their</span> wings.</i></li>
                    <li><b>Person or thing:</b> use <i>he/she</i> for people, <i>it</i> for things and most animals.
                    <i>The <span class="hl1">school</span> celebrated <span class="hl3">its</span> birthday.</i></li></ul>
                    <div class="la-warn"><b>Watch for a phrase in the way:</b> "The girl in the red boots lost (her / their) mitten." The owner is
                    <i>the girl</i>, not <i>the boots</i> → <b>her</b>.</div>
                    <div class="la-key"><b>Be clear!</b> "When Jo met Ana, she smiled." Who smiled? If a reader can't tell, use the name:
                    "When Jo met Ana, <b>Ana</b> smiled."</div>
                    <p>Note: when we don't know if a person is a boy or a girl, many writers use <i>they</i> for one person: "Someone left
                    <b>their</b> lunch." That is fine too.</p>`,
            },
            {
                h: 'Putting it together: a pronoun checklist',
                html: `<p>When you check a pronoun, ask these questions in order:</p>
                    <ol><li><b>Who or what does it stand for?</b> Find the antecedent. Does it match in number (one or more)?</li>
                    <li><b>What is its job?</b> Doer → subject pronoun. Receiver or after <i>to/for/with</i> → object pronoun. Owner → possessive. Points back → reflexive.</li>
                    <li><b>Is it in a pair?</b> Cover the other person and listen.</li>
                    <li><b>Does it have an apostrophe?</b> Only <i>it's</i> (it is) does — possessive pronouns never do.</li>
                    <li><b>Is it clear?</b> If the reader could pick two people, use the name instead.</li></ol>
                    <div class="la-model">Last week my cousin and <b>I</b> visited the zoo. A keeper let Rosa and <b>me</b> feed a giraffe.
                    It stretched <b>its</b> long neck down to <b>us</b>. Rosa took a photo of it all by <b>herself</b>. The best photo of the day is <b>hers</b>.</div>
                    <div class="la-tip">Read your writing aloud. Your ear catches most pronoun mistakes — and the cover-up trick catches the rest.</div>`,
            },
        ],
        summary: [
            { topic: 'Subject vs. object', points: ['Doer: I, he, she, we, they', 'Receiver / after to, for, with: me, him, her, us, them', 'Cover-up trick: Mia and I went → I went'] },
            { topic: 'Possessive', points: ['my/mine, your/yours, her/hers, our/ours, their/theirs, its', 'No apostrophes! (it\'s = it is)'] },
            { topic: 'Reflexive', points: ['-self for one, -selves for more', 'Points back to the subject', 'Never hisself, theirselves'] },
            { topic: 'Agreement', points: ['Match the antecedent: one → its/his/her, more → their', 'Make it clear who the pronoun means'] },
        ],
        examples: [
            { title: 'Replace with a pronoun', q: 'Replace the underlined words: "<u>Lena and Raj</u> went sledding."', steps: ['Who is it? Two people — more than one.', 'Are they doing the action (went)? Yes → subject pronoun.', 'More than one + subject → <i>they</i>.'], answer: '<b>They</b> went sledding.' },
            { title: 'Subject or object?', q: 'Choose: "Coach passed the ball to (he / him)."', steps: ['The pronoun comes after the word <i>to</i>.', 'It receives the ball — it is not doing the action.', 'Use the object pronoun.'], answer: 'Coach passed the ball to <b>him</b>.' },
            { title: 'The cover-up trick', q: 'Choose: "Mia and (I / me) built a snow fort."', steps: ['Cover "Mia and".', '"Me built a snow fort" ✗ — "I built a snow fort" ✓.', 'Put the other person first and yourself last.'], answer: 'Mia and <b>I</b> built a snow fort.' },
            { title: 'its or it\'s?', q: 'Choose: "The turtle pulled (its / it\'s) head into its shell."', steps: ['Try "it is": "pulled it is head" — that makes no sense.', 'So we need the owner word.', 'Possessive pronouns have no apostrophe.'], answer: '<b>its</b>' },
            { title: 'Reflexive pronoun', q: 'Fill in: "The twins made ___ a giant sandwich."', steps: ['The word points back to the subject, <i>the twins</i>.', 'The twins are more than one → -selves.', '<i>They</i> → <i>themselves</i> (not "theirselves").'], answer: '<b>themselves</b>' },
            { title: 'Agreement', q: 'Choose: "The geese flapped (its / their) wings."', steps: ['Find the antecedent: <i>geese</i>.', 'Geese is plural — more than one.', 'More than one owner → <i>their</i>.'], answer: '<b>their</b>' },
            { title: 'Correct the sentence (3 errors)', q: 'Correct: "me and kayla walked to the park on saturday"', steps: ['Cover "and kayla": "Me walked" ✗ → "I walked". Name yourself last: <i>Kayla and I</i>.', 'Kayla and Saturday are proper nouns → capitals.', 'It is a statement → add a period.'], answer: '<b>Kayla and I walked to the park on Saturday.</b>' },
        ],
        practice: [
            {
                id: 'find-pronouns', name: 'Find the pronouns', level: 1,
                directions: 'Write all the pronouns in each sentence, separated by commas.',
                gen: LA.fromBank(TAGGED, s => {
                    const { plain, words } = parseTagged(s);
                    return {
                        topic: 'tag-' + s,
                        q: `${plain} <i>(${words.length} pronoun${words.length > 1 ? 's' : ''})</i>`,
                        ans: LA.set(words.map(x => x.w)),
                        hint: 'Look for the small words that stand in for people or things: I, me, my, you, he, him, his, she, her, it, its, we, us, our, they, them, their — and words ending in -self or -selves.',
                        sol: words.map(x => `<b>${x.w}</b> (${KIND_NAME[x.k]})`).join(', ') + '.',
                    };
                }),
            },
            {
                id: 'pronoun-kind', name: 'What kind of pronoun?', level: 1,
                directions: 'What kind of pronoun is the underlined word? Circle the letter.',
                gen(rng) {
                    const s = rng.pick(TAGGED);
                    const { words } = parseTagged(s);
                    const i = rng.int(0, words.length - 1);
                    const { w, k } = words[i];
                    return {
                        topic: 'tag-' + s,
                        q: showTagged(s, i),
                        ans: LA.mc(null, KIND_NAME[k], KIND_LIST, { keepOrder: true }),
                        hint: 'Ask: is it doing the action, receiving it, showing who owns something, or ending in -self/-selves?',
                        sol: KIND_WHY[k](w),
                    };
                },
            },
            {
                id: 'replace', name: 'Replace with a pronoun', level: 1,
                directions: 'Write a pronoun that can take the place of the underlined words.',
                gen: LA.fromBank(REPLACE, ([s, p, acc]) => ({
                    q: s,
                    ans: LA.text(p, acc),
                    hint: 'Is it one or more than one? A boy, a girl, or a thing? Is it doing the action, receiving it, or owning something?',
                    sol: `Use <b>${p}</b>: ${PR_WHY[p.toLowerCase()]}.${acc ? ' (For a pet whose owner calls it he or she, <i>him/his</i> or <i>her</i> is fine too.)' : ''}`,
                })),
            },
            {
                id: 'subject-object', name: 'Subject or object pronoun?', level: 2,
                directions: 'Choose the correct pronoun to complete each sentence.',
                gen(rng) {
                    if (rng.bool(0.15)) {
                        const [fr, right, wrong, role] = rng.pick(WE_US);
                        return {
                            topic: 'fr-' + fr,
                            q: fr.replace('{}', LA.blank),
                            ans: LA.mc(rng, right, [wrong], { inline: true }),
                            hint: 'Cover the noun after the blank and read the sentence again.',
                            sol: role === 's' ? `Cover the noun: "<b>We</b> ${fr.replace('{} ', '').split(' ').slice(1).join(' ')}" — <i>we</i> is the subject.` : `Cover the noun: the pronoun comes after the verb or a word like <i>for</i>, so use the object pronoun <b>us</b>.`,
                        };
                    }
                    const role = rng.bool() ? 's' : 'o';
                    const [S, O] = rng.pick(PAIRS);
                    const fr = rng.pick(role === 's' ? S_FR : O_FR);
                    const right = role === 's' ? S : O;
                    const wrong = role === 's' ? O : S;
                    const atStart = fr.startsWith('{}');
                    const show = w => (atStart ? cap(w) : capI(w));
                    return {
                        topic: 'fr-' + fr,
                        q: fr.replace('{}', LA.blank),
                        ans: LA.mc(rng, show(right), [show(wrong)], { inline: true }),
                        hint: 'Is the pronoun doing the action (before the verb), or receiving it (after the verb or after to, for, at, with)?',
                        sol: role === 's'
                            ? `The pronoun is the <b>subject</b> — it does the action, so use <b>${show(right)}</b>. ("${fillSlot(fr, wrong)}" sounds wrong.)`
                            : `The pronoun <b>receives</b> the action or comes after a word like <i>to, for, at</i>, so use the object pronoun <b>${capI(right)}</b>.`,
                    };
                },
            },
            {
                id: 'pairs', name: 'Pronouns in pairs', level: 2,
                directions: 'Choose the correct words to complete each sentence. Use the cover-up trick.',
                gen(rng) {
                    const role = rng.bool() ? 's' : 'o';
                    const fr = rng.pick(role === 's' ? S_FR : O_FR);
                    const atStart = fr.startsWith('{}');
                    const p = rng.pick(PARTNERS);
                    const which = rng.pick([0, 0, 1, 2]);
                    const f = compoundForms(p, which, role, atStart);
                    const alone = fillSlot(fr, f.single);
                    return {
                        topic: 'fr-' + fr,
                        q: fr.replace('{}', LA.blank),
                        ans: LA.mc(rng, f.right, f.wrong),
                        hint: `Cover up "${f.P} and" and read the sentence with only the pronoun.`,
                        sol: `Cover the other person: "<i>${alone}</i>" ✓ — "<i>${fillSlot(fr, f.bad)}</i>" ✗. So: <b>${f.right}</b>.${which === 0 && role === 's' ? ' Name yourself last.' : ''}`,
                    };
                },
            },
            {
                id: 'possessive', name: 'Possessive pronouns', level: 2,
                directions: 'Choose the correct possessive pronoun.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 0) {
                        const [owner, right, wrong] = rng.pick(OWNERS);
                        const thing = rng.pick(THINGS);
                        return {
                            q: `The ${rng.pick(COLORS)} ${thing} belongs to <b>${owner}</b>. The ${thing} is ${LA.blank}.`,
                            ans: LA.mc(rng, right, wrong, { inline: true }),
                            hint: 'Which owner word can stand alone at the end of a sentence? Remember: possessive pronouns never have an apostrophe.',
                            sol: `<b>${right}</b> stands alone and shows the ${thing} belongs to ${owner}. ${right === 'mine' ? 'There is no s in <i>mine</i>.' : 'No apostrophe!'}`,
                        };
                    }
                    if (t === 1) {
                        const [owner, before, alone] = rng.pick(PAIRS_POSS);
                        const thing = rng.pick(THINGS);
                        const beforeNoun = rng.bool();
                        return {
                            q: beforeNoun ? `(It belongs to ${owner}.) That is ${LA.blank} ${thing}.` : `(It belongs to ${owner}.) That ${thing} is ${LA.blank}.`,
                            ans: LA.mc(rng, beforeNoun ? before : alone, [beforeNoun ? alone : before], { inline: true }),
                            hint: 'Is there a noun right after the blank? One form goes before a noun; the other stands alone.',
                            sol: beforeNoun ? `A noun (<i>${thing}</i>) comes right after the blank, so use the before-a-noun form <b>${before}</b>.` : `Nothing comes after the blank, so use the stand-alone form <b>${alone}</b>.`,
                        };
                    }
                    const [s, right] = rng.pick(ITS);
                    const wrong = right.toLowerCase() === 'its' ? (right[0] === 'I' ? "It's" : "it's") : (right[0] === 'I' ? 'Its' : 'its');
                    const isIs = /'/.test(right);
                    return {
                        q: blankIn(s),
                        ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Try saying "it is" or "it has" in the blank. Does it make sense?',
                        sol: isIs ? `"<i>It is</i>" (or "it has") makes sense here, so use the contraction <b>${right}</b>.` : `"It is" makes no sense here; the word shows ownership, so use <b>${right}</b> — no apostrophe.`,
                    };
                },
            },
            {
                id: 'reflexive', name: 'Reflexive pronouns', level: 2,
                directions: 'Write the reflexive pronoun (myself, himself, herself, itself, ourselves, themselves) that completes each sentence.',
                gen(rng) {
                    if (rng.bool(0.25)) {
                        const [s, r, who] = rng.pick(R_THING);
                        return { topic: 'rfr-' + s, q: blankIn(s), ans: LA.text(r), hint: 'Who or what is the sentence about? Is it one or more than one?', sol: `The pronoun points back to <i>${who}</i> (${R_WHO[r]}) → <b>${r}</b>.` };
                    }
                    const [S, R] = rng.pick(R_SUBJ);
                    const fr = rng.pick(R_FR);
                    return {
                        topic: 'rfr-' + fr,
                        q: fr.replace('{S}', S).replace('{R}', LA.blank),
                        ans: LA.text(R),
                        hint: 'Find the subject. Is it one person or more? A boy/man, a girl/woman, or you? -self is for one, -selves for more.',
                        sol: `The reflexive pronoun points back to the subject <i>${S}</i> (${R_WHO[R]}) → <b>${R}</b>.${R === 'himself' ? ' (Never "hisself".)' : R === 'themselves' ? ' (Never "theirselves".)' : ''}`,
                    };
                },
            },
            {
                id: 'agree', name: 'Make the pronoun agree', level: 2,
                directions: 'Choose the pronoun that agrees with the noun it stands for.',
                gen(rng) {
                    const t = rng.int(0, 2);
                    if (t === 2) {
                        const [s, right] = rng.pick(AG_NEXT);
                        return {
                            q: blankIn(s),
                            ans: LA.mc(null, right, ['He', 'She', 'It', 'They'], { keepOrder: true }),
                            hint: 'Find the noun in the first sentence that the pronoun stands for. One or more? Person or thing?',
                            sol: `The pronoun stands for ${NUM[right]} → <b>${right}</b>.`,
                        };
                    }
                    let s, right, ante, topic;
                    if (t === 0) {
                        const [N, P] = rng.pick(AG_PEOPLE);
                        const fr = rng.pick(AG_FR);
                        s = fr.replace('{N}', N).replace('{P}', '___'); right = P; ante = N; topic = ['agfr-' + fr, 'agn-' + N];
                    } else {
                        [s, right, ante] = rng.pick(AG_THINGS);
                        topic = 'agth-' + s;
                    }
                    const trap = / (in|on|with) the /.test(ante) ? ` (The words after <i>${ante.split(/ (in|on|with) /)[0]}</i> are just describing.)` : '';
                    return {
                        topic,
                        q: blankIn(s),
                        ans: LA.mc(null, right, ['his', 'her', 'its', 'their'], { keepOrder: true }),
                        hint: 'Find the owner (the subject). Is it one or more than one? A boy, a girl, or an animal/thing?',
                        sol: `The owner is <i>${ante.replace(/^The /, 'the ').replace(/^My /, 'my ')}</i> — ${NUM[right]} → <b>${right}</b>.${trap}`,
                    };
                },
            },
            {
                id: 'antecedent', name: 'Find the antecedent', level: 2,
                directions: 'Which noun does the underlined pronoun stand for? Circle the letter.',
                gen: LA.fromBank(ANTE, ([s, right, wrong], rng) => ({
                    topic: 'ante-' + s.replace(/<\/?u>/g, ''),
                    q: s,
                    ans: LA.mc(rng, right, wrong, { inline: true }),
                    hint: 'Put each choice in place of the pronoun. Which one makes sense — and matches in number?',
                    sol: `Put it in place of the pronoun: it means <b>${right}</b>.`,
                })),
            },
            {
                id: 'fix-pronoun', name: 'Fix the pronoun', level: 3,
                directions: 'Each sentence has one pronoun mistake. Rewrite the sentence correctly. (Name yourself last.)',
                gen(rng) {
                    if (rng.bool(0.45)) {
                        const [w, r, why] = rng.pick(FIX_BANK);
                        return { q: `"${w}"`, ans: LA.rewrite(r), hint: 'Check each pronoun: its job, its number, and whether it should have an apostrophe or -self.', sol: `${r} — ${why}` };
                    }
                    const role = rng.bool() ? 's' : 'o';
                    const fr = rng.pick(role === 's' ? S_FR.filter(f => f.startsWith('{}')) : O_FR);
                    const p = rng.pick(PARTNERS);
                    const which = rng.pick([0, 0, 1, 2]);
                    const [S, O] = [['I', 'me'], ['he', 'him'], ['she', 'her']][which];
                    let wrongPhrase, right, alts = [];
                    if (role === 's') {
                        wrongPhrase = which === 0 ? rng.pick([`Me and ${p}`, `${cap(p)} and me`]) : rng.pick([`${cap(O)} and ${p}`, `${cap(p)} and ${O}`]);
                        right = fillSlot(fr, `${p} and ${S}`);
                        if (which) alts = [fillSlot(fr, `${S} and ${p}`)];
                    } else {
                        wrongPhrase = `${p} and ${S}`;
                        right = fillSlot(fr, `${p} and ${O}`);
                        if (which) alts = [fr.replace('{}', `${O} and ${p}`)];
                    }
                    const wrong = fr.startsWith('{}') ? fr.replace('{}', wrongPhrase) : fr.replace('{}', wrongPhrase);
                    return {
                        topic: 'fr-' + fr,
                        q: `"${wrong}"`,
                        ans: LA.rewrite(right, [right, ...alts]),
                        hint: 'Cover the other person and read the sentence with just the pronoun.',
                        sol: `${right} — Cover the other person: "${fillSlot(fr, role === 's' ? S : O)}" ✓.${which === 0 && role === 's' ? ' Name yourself last.' : ''}`,
                    };
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Rewrite each sentence correctly. The number tells how many errors to fix (capitals, end marks, apostrophes and pronouns). A name like <i>Mr. Chen</i> counts as one fix.',
                gen: LA.fromBank(DLR, d => {
                    const n = d.n || d.f.length;
                    return {
                        q: `<i>${d.w}</i> <b>(${n} error${n > 1 ? 's' : ''})</b>`,
                        ans: LA.rewrite(d.r, [d.r, ...(d.alt || [])]),
                        hint: 'Check: a capital at the start and for names, the end mark, apostrophes, and every pronoun (cover-up trick!).',
                        sol: d.f.join('; ') + '.',
                    };
                }),
            },
            {
                id: 'proofread', name: 'Proofread the paragraph', level: 3,
                directions: 'Three of the underlined pronouns are wrong. Write the three correct pronouns, in order, separated by commas.',
                gen(rng) {
                    const P = rng.pick(PARAS);
                    const topic = 'para-' + P.t;
                    const slots = [...P.s.matchAll(slotRe)];
                    const bad = new Set(rng.sample(slots.map((_, i) => i), 3));
                    let i = 0;
                    const text = P.s.replace(slotRe, (_, r, w) => `<u>${bad.has(i++) ? w : r}</u>`);
                    const fixes = slots.map((m, k) => [k, m[1], m[2]]).filter(([k]) => bad.has(k));
                    return {
                        topic,
                        q: `<b>${P.t}</b><br>${text}`,
                        ans: LA.seq(fixes.map(f => f[1])),
                        hint: 'Check each underlined pronoun: doer or receiver? one or more? owner word with no apostrophe? -self word spelled right?',
                        sol: fixes.map(f => `<s>${f[2]}</s> → <b>${f[1]}</b>`).join('; ') + '.',
                    };
                },
            },
            {
                id: 'write', name: 'Write with pronouns', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 4 }),
                    hint: 'Say each sentence aloud and use the cover-up trick on every pronoun pair.',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['find-pronouns', 4], ['pronoun-kind', 5], ['replace', 5],
            ['subject-object', 5], ['pairs', 5], ['possessive', 5], ['reflexive', 4], ['agree', 4], ['antecedent', 3],
            ['fix-pronoun', 4], ['correct-sentence', 3], ['proofread', 2], ['write', 1],
        ],
    });
})();
