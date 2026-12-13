/* Grammar · Step 17 · Tricky Pronouns & Tricky Agreement (grades 5–6). */
(function () {
    'use strict';
    const blankIn = s => s.replace('___', LA.blank);
    const fillIn = (s, w) => s.replace('___', w);

    // ── The three groups of indefinite pronouns ──
    const SING = ['anyone', 'anybody', 'anything', 'everyone', 'everybody', 'everything', 'someone', 'somebody', 'something',
        'no one', 'nobody', 'nothing', 'each', 'either', 'neither', 'one', 'another', 'much'];
    const PLUR = ['both', 'few', 'many', 'several', 'others'];
    const DEP = ['some', 'any', 'none', 'all', 'most'];
    const groupOf = w => (SING.includes(w.toLowerCase()) ? 's' : PLUR.includes(w.toLowerCase()) ? 'p' : 'd');

    // ── Find the indefinite pronoun: one per sentence, always used as a pronoun ──
    const FIND = [
        ['Everyone in the choir wore a red scarf.', 'Everyone'], ['Has anybody seen my library card?', 'anybody'],
        ['Several of the ducklings followed their mother.', 'Several'], ['Nothing in the fridge looked tasty.', 'Nothing'],
        ['Both of the twins play the trumpet.', 'Both'], ["Someone left a note on the teacher's desk.", 'Someone'],
        ['Most of the snow melted by noon.', 'Most'], ['Each of the campers carries a flashlight.', 'Each'],
        ['Nobody guessed the answer to the riddle.', 'Nobody'], ['Many of the hikers stopped to rest.', 'Many'],
        ['Is anything wrong with the printer?', 'anything'], ['Few of the apples were ripe.', 'Few'],
        ['Neither of my sisters likes mushrooms.', 'Neither'], ['All of the muffins disappeared.', 'All'],
        ['Somebody knocked on the classroom door.', 'Somebody'], ['Everything on the menu sounds delicious.', 'Everything'],
        ['Some of the paint spilled on the floor.', 'Some'], ['No one wanted to leave the party early.', 'No one'],
        ['Either of these paths leads to the lake.', 'Either'], ['Everybody cheered when the rocket launched.', 'Everybody'],
        ['Is any of the soup left?', 'any'], ['One of the puppies has a white spot.', 'One'],
        ['None of the milk was spoiled.', 'None'], ['Something is buzzing inside the lamp.', 'Something'],
        ['Others waited outside in the sunshine.', 'Others'], ['Many brought umbrellas to the parade.', 'Many'],
        ['Grandma gave everybody a hug.', 'everybody'], ['We invited everyone in our class.', 'everyone'],
        ['Mom found something shiny in the sand.', 'something'], ['Did you tell anyone about the surprise?', 'anyone'],
        ['The coach gave each of the players a medal.', 'each'], ['I searched the closet but found nothing.', 'nothing'],
        ['Several stayed after school to paint the mural.', 'Several'], ['Leo ate most of the popcorn.', 'most'],
        ['The storm knocked down both of the old trees.', 'both'], ['Can somebody help me carry these boxes?', 'somebody'],
        ['The teacher read all of the poems aloud.', 'all'], ['Ava chose neither of the dresses.', 'neither'],
        ['Much of the forest is protected land.', 'Much'], ['Few remembered the words to the second verse.', 'Few'],
        ['Another of the kittens climbed into the basket.', 'Another'], ['Anything is possible with practice.', 'Anything'],
        ['Some of the guests brought dessert.', 'Some'], ['None of the guests arrived late.', 'None'],
        ['Nobody in my family likes olives.', 'Nobody'], ['Each of the scouts earned a badge.', 'Each'],
        ['The farmer sold most of the pumpkins.', 'most'], ['Everything in the attic was dusty.', 'Everything'],
        ['Many of the fans waved flags.', 'Many'], ["I don't know anybody at this camp yet.", 'anybody'],
        ['Both wanted the window seat.', 'Both'], ['The wind scattered all of the leaves.', 'all'],
        ['Is someone playing the piano?', 'someone'], ['Dad fixed one of the broken chairs.', 'one'],
    ];

    // ── Agreement builders ──
    const PEOPLE = ['the students', 'my classmates', 'the campers', 'the players', 'my cousins', 'my friends', 'the scouts', 'the kids on my street'];
    const P_PRED = [
        ['is', 'are', 'ready for the field trip'], ['has', 'have', 'a library card'], ['wants', 'want', 'a turn on the swing'],
        ['knows', 'know', 'the words to the song'], ['was', 'were', 'excited about the snow day'], ['likes', 'like', 'the new playground'],
        ['needs', 'need', 'a pencil'], ['was', 'were', 'late for the bus'], ['has', 'have', 'finished the quiz'],
        ['seems', 'seem', 'tired today'], ['plays', 'play', 'an instrument'], ['brings', 'bring', 'lunch from home'],
        ['remembers', 'remember', 'the fire drill rules'], ['does', 'do', 'chores after school'], ['is', 'are', 'allergic to peanuts'],
    ];
    const THINGS = [
        ['the puppies', [['is', 'are', 'asleep in the basket'], ['needs', 'need', 'a bath'], ['has', 'have', 'spots']]],
        ['the cookies', [['has', 'have', 'sprinkles on top'], ['was', 'were', 'still warm'], ['tastes', 'taste', 'like peanut butter']]],
        ['the windows', [['is', 'are', 'open'], ['was', 'were', 'cracked'], ['needs', 'need', 'cleaning']]],
        ['the books on the shelf', [['is', 'are', 'about dinosaurs'], ['was', 'were', 'dusty'], ['belongs', 'belong', 'to the library']]],
        ['the bikes', [['has', 'have', 'a flat tire'], ['is', 'are', 'locked'], ['needs', 'need', 'new brakes']]],
        ['the apples', [['is', 'are', 'ripe'], ['was', 'were', 'bruised'], ['tastes', 'taste', 'sour']]],
        ['the trees in the park', [['is', 'are', 'covered in snow'], ['was', 'were', 'planted last spring'], ['needs', 'need', 'water']]],
        ['the crayons', [['is', 'are', 'broken'], ['was', 'were', 'on the floor'], ['needs', 'need', 'sharpening']]],
        ['the eggs', [['is', 'are', 'cracked'], ['was', 'were', 'brown'], ['comes', 'come', 'from our hens']]],
        ['the paintings', [['is', 'are', 'by a fifth grader'], ['hangs', 'hang', 'in the hallway'], ['was', 'were', 'sold at the fair']]],
        ['the kittens', [['is', 'are', 'playing with yarn'], ['has', 'have', 'blue eyes'], ['sleeps', 'sleep', 'in a shoebox']]],
        ['the answers', [['is', 'are', 'correct'], ['was', 'were', 'wrong'], ['needs', 'need', 'more detail']]],
        ['the markers', [['is', 'are', 'dried out'], ['works', 'work', 'well'], ['was', 'were', 'left uncapped']]],
        ['the tomatoes', [['is', 'are', 'still green'], ['was', 'were', 'picked this morning'], ['grows', 'grow', 'in big pots']]],
    ];
    // Noncount nouns: one amount, never "more than one".
    const NC = [
        ['the cake', [['is', 'are', 'gone'], ['has', 'have', 'pink frosting'], ['was', 'were', 'eaten before lunch']]],
        ['the water in the pool', [['is', 'are', 'cold'], ['was', 'were', 'splashed onto the deck']]],
        ['the snow', [['has', 'have', 'melted'], ['is', 'are', 'still on the roof']]],
        ['the pizza', [['was', 'were', 'cold'], ['has', 'have', 'extra cheese']]],
        ['the homework', [['is', 'are', 'finished'], ['was', 'were', 'easy']]],
        ['the sand', [['is', 'are', 'wet'], ['feels', 'feel', 'hot']]],
        ['the juice', [['has', 'have', 'spilled'], ['is', 'are', 'gone']]],
        ['the paint', [['is', 'are', 'still wet'], ['has', 'have', 'dried']]],
        ['the bread', [['is', 'are', 'stale'], ['was', 'were', 'toasted']]],
        ['the popcorn', [['is', 'are', 'burned'], ['was', 'were', 'salty']]],
        ['the garden', [['is', 'are', 'full of weeds'], ['gets', 'get', 'sun all day']]],
        ['the movie', [['was', 'were', 'funny'], ['takes', 'take', 'place on Mars']]],
        ['the story', [['is', 'are', 'true'], ['happens', 'happen', 'at night']]],
        ['the money', [['is', 'are', 'in the bank'], ['was', 'were', 'for the field trip']]],
        ['the soup', [['is', 'are', 'too salty'], ['was', 'were', 'spilled']]],
        ['the milk', [['is', 'are', 'spoiled'], ['was', 'were', 'warm']]],
    ];
    // "None of ___" frames that read naturally (an amount → singular).
    const NONE = [
        ['the milk', 'is', 'are', 'spoiled'], ['the soup', 'was', 'were', 'too salty'], ['the homework', 'was', 'were', 'hard'],
        ['the paint', 'has', 'have', 'dried yet'], ['the snow', 'has', 'have', 'melted yet'], ['the bread', 'is', 'are', 'stale'],
        ['the juice', 'was', 'were', 'spilled'], ['the money', 'is', 'are', 'missing'], ['the popcorn', 'was', 'were', 'burned'],
        ['the water in the pool', 'is', 'are', 'warm'], ['the sand', 'is', 'are', 'dry yet'], ['the cake', 'is', 'are', 'left'],
    ];
    const SING_OF = ['Each', 'One', 'Neither'];
    const PLUR_OF = ['Both', 'Many', 'Several', 'Few'];
    const SING_BARE = ['Everyone', 'Everybody', 'Someone', 'Somebody', 'Nobody', 'No one'];

    /** One agreement frame. kind: 'indef' (singular or plural group) or 'dep' (some/all/most/none). */
    function frame(rng, kind) {
        if (kind === 'indef') {
            const m = rng.pick(['bare', 'bare', 'sing', 'sing', 'sing', 'plur', 'plur', 'plur', 'much']);
            if (m === 'bare') {
                const pron = rng.pick(SING_BARE), [s, p, rest] = rng.pick(P_PRED);
                return { subj: pron, pron, np: null, s, p, rest, num: 's', topic: 'pp-' + rest };
            }
            if (m === 'much') {
                const [np, preds] = rng.pick(NC), [s, p, rest] = rng.pick(preds);
                return { subj: `Much of ${np}`, pron: 'Much', np, s, p, rest, num: 's', topic: 'np-' + np };
            }
            const pron = rng.pick(m === 'sing' ? SING_OF : PLUR_OF);
            if (rng.bool(0.45)) {
                const np = rng.pick(PEOPLE), [s, p, rest] = rng.pick(P_PRED);
                return { subj: `${pron} of ${np}`, pron, np, s, p, rest, num: m === 'sing' ? 's' : 'p', topic: 'pp-' + rest };
            }
            const [np, preds] = rng.pick(THINGS), [s, p, rest] = rng.pick(preds);
            return { subj: `${pron} of ${np}`, pron, np, s, p, rest, num: m === 'sing' ? 's' : 'p', topic: 'np-' + np };
        }
        // some / all / most / none: look inside the phrase
        if (rng.bool(0.12)) {
            const [np, s, p, rest] = rng.pick(NONE);
            return { subj: `None of ${np}`, pron: 'None', np, s, p, rest, num: 's', topic: 'np-' + np };
        }
        if (rng.bool(0.45)) {
            const pron = rng.pick(['All', 'Most', 'Some']), [np, preds] = rng.pick(NC), [s, p, rest] = rng.pick(preds);
            return { subj: `${pron} of ${np}`, pron, np, s, p, rest, num: 's', topic: 'np-' + np };
        }
        const pron = rng.pick(['All', 'Most', 'Some']);
        if (rng.bool(0.45)) {
            const np = rng.pick(PEOPLE), [s, p, rest] = rng.pick(P_PRED);
            return { subj: `${pron} of ${np}`, pron, np, s, p, rest, num: 'p', topic: 'pp-' + rest };
        }
        const [np, preds] = rng.pick(THINGS), [s, p, rest] = rng.pick(preds);
        return { subj: `${pron} of ${np}`, pron, np, s, p, rest, num: 'p', topic: 'np-' + np };
    }
    const right = f => (f.num === 's' ? f.s : f.p);
    const wrongOf = f => (f.num === 's' ? f.p : f.s);
    const whyFrame = f => {
        const P = `<i>${f.pron}</i>`;
        if (DEP.includes(f.pron.toLowerCase())) {
            return f.num === 's'
                ? `${P} is in the "depends" group (some, any, none, all, most). Look inside the phrase: <i>${f.np}</i> is one amount, not a number of separate things → singular → <b>${right(f)}</b>.`
                : `${P} is in the "depends" group (some, any, none, all, most). Look inside the phrase: <i>${f.np}</i> are more than one → plural → <b>${right(f)}</b>.`;
        }
        if (f.num === 's') return `${P} is always singular${f.np ? ` — cross out <i>of ${f.np}</i>; the subject is ${P}, not the noun inside the phrase` : ' (the -one and -body words mean "every single one", "not one"…)'} → <b>${right(f)}</b>.`;
        return `${P} is always plural (both, few, many, several) → <b>${right(f)}</b>.`;
    };

    // ── Pronouns that point back to an indefinite or collective subject: [sentence, right, wrong, why] ──
    const PA = [
        ['Each of the bikes has ___ own lock.', 'its', 'their', '<i>Each</i> is singular, and a bike is a thing → <b>its</b>.'],
        ['One of the trees lost all of ___ leaves.', 'its', 'their', '<i>One</i> is singular → <b>its</b>.'],
        ['Neither of the cars had ___ headlights on.', 'its', 'their', '<i>Neither</i> means "not one" — singular → <b>its</b>.'],
        ['Each of the birdhouses has ___ own tiny door.', 'its', 'their', '<i>Each</i> is singular → <b>its</b>.'],
        ['One of the kites lost ___ tail in the wind.', 'its', 'their', '<i>One</i> is singular → <b>its</b>.'],
        ['Each of the planets travels in ___ own path around the sun.', 'its', 'their', '<i>Each</i> is singular → <b>its</b>.'],
        ['Neither of the robots could find ___ way out of the maze.', 'its', 'their', '<i>Neither</i> is singular → <b>its</b>.'],
        ['Each of the sunflowers turned ___ face toward the sun.', 'its', 'their', '<i>Each</i> is singular → <b>its</b>.'],
        ['One of the turtles pulled ___ head into its shell.', 'its', 'their', '<i>One</i> is singular → <b>its</b>.'],
        ['Either of these backpacks can hold a laptop in ___ big pocket.', 'its', 'their', '<i>Either</i> means "one or the other" — singular → <b>its</b>.'],
        ['Each of the drums has ___ own sound.', 'its', 'their', '<i>Each</i> is singular → <b>its</b>.'],
        ['One of the windows has a crack in ___ glass.', 'its', 'their', '<i>One</i> is singular → <b>its</b>.'],
        ['Both of the girls brought ___ skates.', 'their', 'her', '<i>Both</i> is always plural → <b>their</b>.'],
        ['Several of the players forgot ___ water bottles.', 'their', 'his', '<i>Several</i> is always plural → <b>their</b>.'],
        ['Many of the birds built ___ nests in the oak tree.', 'their', 'its', '<i>Many</i> is always plural → <b>their</b>.'],
        ['Few of the campers remembered ___ flashlights.', 'their', 'his', '<i>Few</i> is always plural → <b>their</b>.'],
        ['Both of my brothers lost ___ mittens.', 'their', 'his', '<i>Both</i> is always plural → <b>their</b>.'],
        ['Many of the students finished ___ projects early.', 'their', 'her', '<i>Many</i> is always plural → <b>their</b>.'],
        ['Several of the ducks dipped ___ heads under the water.', 'their', 'its', '<i>Several</i> is always plural → <b>their</b>.'],
        ['Both of the houses had snow on ___ roofs.', 'their', 'its', '<i>Both</i> is always plural → <b>their</b>.'],
        ['Few of the plants kept ___ leaves all winter.', 'their', 'its', '<i>Few</i> is always plural → <b>their</b>.'],
        ['All of the cookies lost ___ crunch.', 'their', 'its', '<i>All</i> depends: <i>cookies</i> are more than one → <b>their</b>.'],
        ['Most of the paint has lost ___ shine.', 'its', 'their', '<i>Most</i> depends: <i>paint</i> is one amount → <b>its</b>.'],
        ['Most of the apples still have ___ stems.', 'their', 'its', '<i>Most</i> depends: <i>apples</i> are more than one → <b>their</b>.'],
        ['Some of the kids rode ___ bikes to school.', 'their', 'his', '<i>Some</i> depends: <i>kids</i> are more than one → <b>their</b>.'],
        ['All of the milk has lost ___ chill.', 'its', 'their', '<i>All</i> depends: <i>milk</i> is one amount → <b>its</b>.'],
        ['Some of the books have lost ___ covers.', 'their', 'its', '<i>Some</i> depends: <i>books</i> are more than one → <b>their</b>.'],
        ['Most of the soup has lost ___ heat.', 'its', 'their', '<i>Most</i> depends: <i>soup</i> is one amount → <b>its</b>.'],
        ['All of the puppies wagged ___ tails.', 'their', 'its', '<i>All</i> depends: <i>puppies</i> are more than one → <b>their</b>.'],
        ['Some of the bread has mold on ___ crust.', 'its', 'their', '<i>Some</i> depends: <i>bread</i> is one amount → <b>its</b>.'],
        ['The team won ___ first game of the season.', 'its', 'their', 'A team acting as one unit is singular → <b>its</b>.'],
        ['The committee announced ___ decision on Monday.', 'its', 'their', 'The committee decides as one unit → singular → <b>its</b>.'],
        ['The herd moved slowly toward ___ watering hole.', 'its', 'their', 'The herd moves as one unit → singular → <b>its</b>.'],
        ['Our school band played ___ last concert of the year.', 'its', 'their', 'The band plays as one unit → singular → <b>its</b>.'],
        ['The flock of geese changed ___ direction.', 'its', 'their', 'The flock flies as one unit → singular → <b>its</b>.'],
        ['The company moved ___ office to Main Street.', 'its', 'their', 'A company is one unit → singular → <b>its</b>.'],
        ['The swarm of bees found a new home for ___ hive.', 'its', 'their', 'The swarm acts as one unit → singular → <b>its</b>.'],
        ['The club held ___ first meeting in the library.', 'its', 'their', 'The club meets as one unit → singular → <b>its</b>.'],
        ['The twins and their cousin packed ___ suitcases.', 'their', 'his', 'Subjects joined by <i>and</i> are plural → <b>their</b>.'],
        ['Neither the dog nor the cats touched ___ food.', 'their', 'its', 'With <i>nor</i>, match the nearer subject: <i>cats</i> → <b>their</b>.'],
        ['Neither the cats nor the dog touched ___ food.', 'its', 'their', 'With <i>nor</i>, match the nearer subject: <i>dog</i> → <b>its</b>.'],
    ];

    // ── Special subjects: [sentence, right, wrong, kind] ──
    const SPECIAL = [
        ['The team ___ practicing in the gym.', 'is', 'are', 'col'], ['Our class ___ going on a field trip to the aquarium.', 'is', 'are', 'col'],
        ['The herd of cattle ___ grazing by the river.', 'is', 'are', 'col'], ['The band ___ playing in the parade.', 'is', 'are', 'col'],
        ['My family ___ to the lake every summer.', 'goes', 'go', 'col'], ['The flock of geese ___ south every fall.', 'flies', 'fly', 'col'],
        ['The audience ___ clapping for the dancers.', 'is', 'are', 'col'], ['The committee ___ on the first Monday of the month.', 'meets', 'meet', 'col'],
        ['A swarm of bees ___ around the hive.', 'buzzes', 'buzz', 'col'], ['The choir ___ in the spring concert.', 'sings', 'sing', 'col'],
        ['The jury ___ ready to announce its decision.', 'is', 'are', 'col'], ['The crowd ___ cheering loudly.', 'is', 'are', 'col'],
        ['Our school orchestra ___ two concerts a year.', 'gives', 'give', 'col'], ['The pack of wolves ___ through the snow.', 'travels', 'travel', 'col'],
        ['The litter of puppies ___ asleep in one big pile.', 'is', 'are', 'col'], ['The fleet of fishing boats ___ leaving the harbor.', 'is', 'are', 'col'],
        ['The chess club ___ every Thursday after school.', 'meets', 'meet', 'col'], ['The staff at the library ___ very helpful.', 'is', 'are', 'col'],
        ['Ten dollars ___ too much for a sandwich.', 'is', 'are', 'amt'], ['Two hours ___ a long time to wait.', 'is', 'are', 'amt'],
        ['Three miles ___ a long way to walk.', 'is', 'are', 'amt'], ['Fifty cents ___ all I have left.', 'is', 'are', 'amt'],
        ['Twenty minutes ___ enough time to finish the quiz.', 'is', 'are', 'amt'], ['Six weeks ___ a long time to be away from home.', 'is', 'are', 'amt'],
        ['Two cups of flour ___ what the recipe needs.', 'is', 'are', 'amt'], ['Five dollars ___ the price of a ticket.', 'is', 'are', 'amt'],
        ['Three dollar bills ___ lying on the sidewalk.', 'were', 'was', 'cnt'], ['Five shiny pennies ___ jingling in my pocket.', 'were', 'was', 'cnt'],
        ['<i>Hansel and Gretel</i> ___ a fairy tale from Germany.', 'is', 'are', 'title'], ['<i>The Three Billy Goats Gruff</i> ___ a folktale from Norway.', 'is', 'are', 'title'],
        ["<i>The Three Little Pigs</i> ___ my little brother's favorite story.", 'is', 'are', 'title'], ['<i>Goldilocks and the Three Bears</i> ___ a story about a curious girl.', 'is', 'are', 'title'],
        ['<i>Sharks of the Deep</i> ___ the most popular book in our class library.', 'is', 'are', 'title'], ['<i>Planets and Moons</i> ___ a new science video.', 'is', 'are', 'title'],
        ['The news about the storm ___ surprising.', 'is', 'are', 'sn'], ['Mathematics ___ my favorite subject.', 'is', 'are', 'sn'],
        ['Measles ___ a disease that a vaccine can prevent.', 'is', 'are', 'sn'], ['Gymnastics ___ a hard sport to learn.', 'is', 'are', 'sn'],
        ['Checkers ___ an easy game to learn.', 'is', 'are', 'sn'], ['Physics ___ the study of matter, energy, and motion.', 'is', 'are', 'sn'],
        ['The United States ___ fifty states.', 'has', 'have', 'sn'], ['The good news ___ that school starts late tomorrow.', 'is', 'are', 'sn'],
        ['The scissors ___ in the top drawer.', 'are', 'is', 'pair'], ['My glasses ___ on the kitchen table.', 'are', 'is', 'pair'],
        ['These jeans ___ too tight.', 'are', 'is', 'pair'], ["The pliers ___ in Dad's toolbox.", 'are', 'is', 'pair'],
        ['Your shorts ___ in the dryer.', 'are', 'is', 'pair'], ["The binoculars ___ around Grandpa's neck.", 'hang', 'hangs', 'pair'],
        ["A pair of scissors ___ on the teacher's desk.", 'is', 'are', 'apair'], ['This pair of jeans ___ a hole in the knee.', 'has', 'have', 'apair'],
        ['My pajamas ___ covered in stars.', 'are', 'is', 'pair'], ['The tweezers ___ in the first-aid kit.', 'are', 'is', 'pair'],
        ['Your clothes ___ on the floor again!', 'are', 'is', 'pair'], ['A pair of sunglasses ___ in the glove box.', 'is', 'are', 'apair'],
        ['Every boy and girl ___ a seat on the bus.', 'has', 'have', 'each'], ['Each dog and cat at the shelter ___ a name tag.', 'has', 'have', 'each'],
        ['Every teacher and student ___ invited to the picnic.', 'is', 'are', 'each'], ['Each fork and spoon ___ in its place.', 'is', 'are', 'each'],
        ['The number of students in our class ___ twenty-four.', 'is', 'are', 'num'], ['A number of students ___ absent today.', 'are', 'is', 'anum'],
        ['The number of birds at the feeder ___ growing.', 'is', 'are', 'num'], ['A number of owls ___ nesting in the old barn.', 'are', 'is', 'anum'],
    ];
    const SP_WHY = {
        col: 'A collective noun (team, class, band, herd, family…) names one group acting as a unit → singular',
        amt: 'An amount of money, time or distance is thought of as one sum → singular',
        cnt: 'Here the bills or coins are separate things you could count one by one → plural',
        title: 'A title names one story, book or film, even if it has plural words or <i>and</i> in it → singular',
        sn: 'Some nouns end in -s but name one thing (news, mathematics, physics, measles, checkers, the United States) → singular',
        pair: 'Things that come in two matching parts (scissors, glasses, jeans, pliers, shorts, pajamas, clothes) are always plural',
        apair: 'The subject is <i>pair</i> (one pair), not the noun after <i>of</i> → singular',
        each: '<i>Every</i> or <i>each</i> in front of a compound subject means "each one, one at a time" → singular',
        num: '<i>The number of</i> means one number → singular',
        anum: '<i>A number of</i> means "several" → plural',
    };
    const SP_HINT = 'Is the subject a group acting as one, an amount, a title, a word ending in -s that names one thing, or a two-part thing like scissors?';

    // ── Either/or, neither/nor: [sentence, right, wrong, why, pair-topic] ──
    const OR = [
        ['Neither the coach nor the players ___ ready.', 'are', 'is', 'nearer subject: <i>players</i> (plural)', 'o1'],
        ['Neither the players nor the coach ___ ready.', 'is', 'are', 'nearer subject: <i>coach</i> (singular)', 'o1'],
        ['Either my sisters or my brother ___ the dog every night.', 'walks', 'walk', 'nearer subject: <i>brother</i> (singular)', 'o2'],
        ['Either my brother or my sisters ___ the dog every night.', 'walk', 'walks', 'nearer subject: <i>sisters</i> (plural)', 'o2'],
        ['Neither of the answers ___ correct.', 'is', 'are', '<i>Neither of</i> means "neither one" — the pronoun <i>neither</i> is singular', 'o3'],
        ['Neither Ana nor Leo ___ the answer.', 'knows', 'know', 'both subjects are singular, and only one is meant at a time → singular', 'o3'],
        ['Either Mom or Dad ___ us to soccer practice.', 'drives', 'drive', 'both subjects are singular, and only one drives → singular', 'o4'],
        ['Neither the cookies nor the cake ___ gluten-free.', 'is', 'are', 'nearer subject: <i>cake</i> (singular)', 'o5'],
        ['Neither the cake nor the cookies ___ gluten-free.', 'are', 'is', 'nearer subject: <i>cookies</i> (plural)', 'o5'],
        ['Either the teacher or the students ___ the plants on Fridays.', 'water', 'waters', 'nearer subject: <i>students</i> (plural)', 'o6'],
        ['Either the students or the teacher ___ the plants on Fridays.', 'waters', 'water', 'nearer subject: <i>teacher</i> (singular)', 'o6'],
        ['Either of the paths ___ to the lake.', 'leads', 'lead', '<i>Either of</i> means "either one" — singular', 'o7'],
        ['Neither the cat nor the dogs ___ to go out in the rain.', 'want', 'wants', 'nearer subject: <i>dogs</i> (plural)', 'o8'],
        ['Neither the dogs nor the cat ___ to go out in the rain.', 'wants', 'want', 'nearer subject: <i>cat</i> (singular)', 'o8'],
        ['Either you or Maya ___ to feed the fish today.', 'has', 'have', 'nearer subject: <i>Maya</i> (singular)', 'o9'],
        ['Either Maya or you ___ to feed the fish today.', 'have', 'has', 'nearer subject: <i>you</i> (you have)', 'o9'],
        ['Neither my parents nor I ___ ever seen a moose.', 'have', 'has', 'nearer subject: <i>I</i> (I have)', 'o10'],
        ['Either the twins or Grandpa ___ going to pick us up.', 'is', 'are', 'nearer subject: <i>Grandpa</i> (singular)', 'o11'],
        ['Either Grandpa or the twins ___ going to pick us up.', 'are', 'is', 'nearer subject: <i>twins</i> (plural)', 'o11'],
        ['Neither of my shoes ___ me anymore.', 'fits', 'fit', '<i>Neither of</i> means "neither one" — singular', 'o12'],
        ['Neither the map nor the signs ___ helpful.', 'were', 'was', 'nearer subject: <i>signs</i> (plural)', 'o13'],
        ['Neither the signs nor the map ___ helpful.', 'was', 'were', 'nearer subject: <i>map</i> (singular)', 'o13'],
        ['Either of the puppies ___ a good pet.', 'makes', 'make', '<i>Either of</i> means "either one" — singular', 'o14'],
        ['The pencils or the pen ___ in the top drawer.', 'is', 'are', 'nearer subject: <i>pen</i> (singular)', 'o15'],
        ['The pen or the pencils ___ in the top drawer.', 'are', 'is', 'nearer subject: <i>pencils</i> (plural)', 'o15'],
        ['Neither the bus nor the trains ___ running today.', 'are', 'is', 'nearer subject: <i>trains</i> (plural)', 'o16'],
        ['Neither the trains nor the bus ___ running today.', 'is', 'are', 'nearer subject: <i>bus</i> (singular)', 'o16'],
        ['Either the soup or the sandwiches ___ on the lunch menu.', 'are', 'is', 'nearer subject: <i>sandwiches</i> (plural)', 'o17'],
        ['Either the sandwiches or the soup ___ on the lunch menu.', 'is', 'are', 'nearer subject: <i>soup</i> (singular)', 'o17'],
        ['Ben and his brothers ___ the lawn on Saturdays.', 'mow', 'mows', 'subjects joined by <i>and</i> are plural', 'o18'],
        ['Neither Ben nor his brothers ___ the lawn on Saturdays.', 'mow', 'mows', 'nearer subject: <i>brothers</i> (plural)', 'o18'],
        ['Neither his brothers nor Ben ___ the lawn on Saturdays.', 'mows', 'mow', 'nearer subject: <i>Ben</i> (singular)', 'o18'],
        ['Both the kitten and the puppy ___ sleepy.', 'are', 'is', '<i>both…and</i> joins two subjects → plural', 'o19'],
        ['Neither the kitten nor the puppy ___ sleepy.', 'is', 'are', 'both subjects are singular, and <i>nor</i> takes them one at a time → singular', 'o19'],
        ['Either of these sweaters ___ warm enough.', 'is', 'are', '<i>Either of</i> means "either one" — singular', 'o20'],
        ['Neither of the twins ___ to go to bed.', 'wants', 'want', '<i>Neither of</i> means "neither one" — singular', 'o21'],
        ['Neither the twins nor their cousin ___ to go to bed.', 'wants', 'want', 'nearer subject: <i>cousin</i> (singular)', 'o21'],
        ['Either the radio or the speakers ___ broken.', 'are', 'is', 'nearer subject: <i>speakers</i> (plural)', 'o22'],
        ['Either the speakers or the radio ___ broken.', 'is', 'are', 'nearer subject: <i>radio</i> (singular)', 'o22'],
        ['Not only the students but also the principal ___ dancing.', 'is', 'are', '<i>not only…but also</i> works like <i>or</i>: nearer subject <i>principal</i> (singular)', 'o23'],
        ['Not only the principal but also the students ___ dancing.', 'are', 'is', '<i>not only…but also</i> works like <i>or</i>: nearer subject <i>students</i> (plural)', 'o23'],
    ];

    // ── Subjects that hide from their verbs: [sentence, right, wrong, real subject, how it hides] ──
    const HIDE = [
        ['The girl who lives next to the twins ___ a pet lizard.', 'has', 'have', 'girl', 'clause'],
        ['The cookies that Grandma baked ___ already gone.', 'are', 'is', 'cookies', 'clause'],
        ['The teacher, along with her students, ___ planting trees today.', 'is', 'are', 'teacher', 'along'],
        ['My brother, as well as my parents, ___ coming to the concert.', 'is', 'are', 'brother', 'along'],
        ['The kids who sit in the back row ___ the loudest.', 'are', 'is', 'kids', 'clause'],
        ['On the windowsill ___ three sleepy cats.', 'sit', 'sits', 'cats', 'flip'],
        ['Across the street ___ my two best friends.', 'live', 'lives', 'friends', 'flip'],
        ['Under the old bridge ___ a family of ducks.', 'lives', 'live', 'family', 'flipcol'],
        ['The box of old photos in the attic ___ heavy.', 'is', 'are', 'box', 'phrase'],
        ['The noise from the fireworks ___ scaring the dog.', 'is', 'are', 'noise', 'phrase'],
        ['Building sandcastles ___ my favorite beach activity.', 'is', 'are', 'Building sandcastles', 'ing'],
        ['The scientist, together with her two assistants, ___ studying the volcano.', 'is', 'are', 'scientist', 'along'],
        ['The pizza, including all the toppings, ___ twelve dollars.', 'costs', 'cost', 'pizza', 'along'],
        ['The shoes that I left by the door ___ muddy.', 'are', 'is', 'shoes', 'clause'],
        ['The man who sells balloons at the fair ___ a funny hat.', 'wears', 'wear', 'man', 'clause'],
        ['The leader of the hikers, who carries all the maps, ___ at the front.', 'walks', 'walk', 'leader', 'clause'],
        ['In the back of the closet ___ two old sleeping bags.', 'are', 'is', 'sleeping bags', 'flip'],
        ['Here ___ the list of names for the game.', 'is', 'are', 'list', 'flip'],
        ['There ___ a bag of marbles under the bed.', 'is', 'are', 'bag', 'flip'],
        ['There ___ a few crumbs left on the plate.', 'are', 'is', 'crumbs', 'flip'],
        ['The flowers in the window box on our porch ___ blooming.', 'are', 'is', 'flowers', 'phrase'],
        ['Every one of these puzzles ___ a missing piece.', 'has', 'have', 'one', 'phrase'],
        ['The color of the walls in the classrooms ___ pale green.', 'is', 'are', 'color', 'phrase'],
        ['Mr. Kim, with all of his grandchildren, ___ at the beach today.', 'is', 'are', 'Mr. Kim', 'along'],
        ['The students who won the spelling bee ___ getting a prize.', 'are', 'is', 'students', 'clause'],
        ['The dog that chased the squirrels ___ finally asleep.', 'is', 'are', 'dog', 'clause'],
        ['Collecting rocks and shells ___ a fun hobby.', 'is', 'are', 'Collecting rocks and shells', 'ing'],
        ['The map of the hiking trails ___ on the wall.', 'hangs', 'hang', 'map', 'phrase'],
        ['Each of the paintings in the hallway ___ made by a different student.', 'was', 'were', 'Each', 'phrase'],
        ['The bowl of grapes on the counter ___ for everyone.', 'is', 'are', 'bowl', 'phrase'],
        ['At the top of the hill ___ an old lighthouse.', 'stands', 'stand', 'lighthouse', 'flip'],
        ['Where ___ the keys to the shed?', 'are', 'is', 'keys', 'flip'],
        ['The singer, along with the dancers, ___ bowing to the crowd.', 'is', 'are', 'singer', 'along'],
        ['The puppies that we saw at the shelter ___ all adopted.', 'were', 'was', 'puppies', 'clause'],
        ['My aunt, who has three dogs and a parrot, ___ in Ohio.', 'lives', 'live', 'aunt', 'clause'],
        ['The list of chores on the fridge ___ getting longer.', 'is', 'are', 'list', 'phrase'],
        ['The sound of the waves at night ___ me fall asleep.', 'helps', 'help', 'sound', 'phrase'],
        ['Riding roller coasters ___ my sister scream.', 'makes', 'make', 'Riding roller coasters', 'ing'],
        ["The tomatoes from Grandpa's garden ___ sweet.", 'taste', 'tastes', 'tomatoes', 'phrase'],
        ['One of the kids on my soccer team ___ from Brazil.', 'is', 'are', 'One', 'phrase'],
        ['Behind the curtain ___ the actors for the next scene.', 'wait', 'waits', 'actors', 'flip'],
        ['The basket of eggs, along with the milk, ___ on the counter.', 'is', 'are', 'basket', 'along'],
        ['The children who live on our street ___ a lemonade stand every summer.', 'run', 'runs', 'children', 'clause'],
        ['The coach, as well as the players, ___ new uniforms.', 'needs', 'need', 'coach', 'along'],
        ['The nest of baby robins in the tree by our window ___ empty now.', 'is', 'are', 'nest', 'phrase'],
        ['Through the forest ___ a narrow path.', 'winds', 'wind', 'path', 'flip'],
        ['The keys that unlock the gym ___ on a red ring.', 'are', 'is', 'keys', 'clause'],
        ['A stack of books and papers ___ on my desk.', 'is', 'are', 'stack', 'phrase'],
        ['Doing puzzles with Grandma ___ my favorite rainy-day activity.', 'is', 'are', 'Doing puzzles with Grandma', 'ing'],
        ['The bees in the hive behind the barn ___ busy all day.', 'are', 'is', 'bees', 'phrase'],
        ['Out of the magician\'s hat ___ two white rabbits.', 'hop', 'hops', 'rabbits', 'flip'],
        ['Mia, along with her cousins, ___ the bus to school.', 'takes', 'take', 'Mia', 'along'],
    ];
    const HIDE_WHY = {
        clause: 'A who/that clause sits between the subject and the verb. Skip over it',
        along: 'Phrases like <i>along with, as well as, together with, including</i> add extra information but do not join subjects. Skip over them',
        flip: 'The sentence is flipped: the subject comes after the verb. Put it back in order',
        flipcol: 'The sentence is flipped, and the subject <i>family</i> is one group',
        phrase: 'Cross out the phrase between the subject and the verb',
        ing: 'An -ing activity used as the subject is one activity → singular',
    };
    const numWord = (r) => (['is', 'was', 'has', 'does'].includes(r) || /s$/.test(r) ? 'singular' : 'plural');

    // ── I or me in tricky spots: [sentence, right, wrongs, why] ──
    const CASE = [
        ['The coach handed the trophies to Ana and ___.', 'me', ['I', 'myself'], 'After <i>to</i>, use an object pronoun. Cover up "Ana and": "to me."'],
        ["Let's split the cookies between Rosa and ___.", 'me', ['I', 'myself'], '<i>Between</i> is a preposition, so use an object pronoun: <b>me</b>.'],
        ['Everyone except Theo and ___ finished early.', 'me', ['I'], '<i>Except</i> is a preposition, so use an object pronoun: <b>me</b>.'],
        ['Grandpa told a story to my cousins and ___.', 'me', ['I', 'myself'], 'Cover up "my cousins and": "told a story to me."'],
        ['___ and I built a fort in the backyard.', 'He', ['Him'], 'Cover up "and I": "He built a fort." The subject needs <b>He</b>.'],
        ['Mom picked up ___ and me after practice.', 'him', ['he'], 'Cover up "and me": "Mom picked up him." Receiving the action → <b>him</b>.'],
        ['___ and her sister sing in the choir.', 'She', ['Her'], 'Cover up "and her sister": "She sings." Subject → <b>She</b>.'],
        ['Ms. Park asked Leo and ___ to pass out the papers.', 'her', ['she', 'herself'], 'Cover up "Leo and": "asked her." Object → <b>her</b>.'],
        ['My brother is taller than ___.', 'I', ['me', 'myself'], 'Finish the thought: "taller than I <i>am</i>." In school writing, use <b>I</b>.'],
        ['Nobody in our class can run as fast as ___.', 'she', ['her'], 'Finish the thought: "as fast as she <i>can</i>." → <b>she</b>.'],
        ['Jo and ___ are in the same class.', 'I', ['me', 'myself'], 'Cover up "Jo and": "I am in the class." Subject → <b>I</b>.'],
        ['___ fifth graders are running the bake sale.', 'We', ['Us'], 'Drop the noun: "We are running the bake sale." → <b>We</b>.'],
        ['The principal thanked ___ volunteers for helping.', 'us', ['we'], 'Drop the noun: "The principal thanked us." → <b>us</b>.'],
        ['Please send the photos to Grandma or ___.', 'me', ['myself', 'I'], '<i>Myself</i> only points back to <i>I</i> in the same sentence. After <i>to</i>, use <b>me</b>.'],
        ['The secret is just between ___.', 'him and me', ['he and I', 'him and I'], 'After <i>between</i>, both pronouns must be object pronouns: <b>him and me</b>.'],
        ['___ were the last ones on the bus.', 'She and I', ['Her and me', 'Her and I'], 'Both pronouns are part of the subject, so both are subject pronouns: <b>She and I</b>.'],
        ['Did you save seats for Kai and ___?', 'me', ['I', 'myself'], 'Cover up "Kai and": "seats for me." → <b>me</b>.'],
        ['Dad and ___ washed the car together.', 'I', ['me', 'myself'], 'Cover up "Dad and": "I washed the car." → <b>I</b>.'],
        ['You are a better speller than ___.', 'he', ['him'], 'Finish the thought: "better than he <i>is</i>." → <b>he</b>.'],
        ['My cousin is as old as ___.', 'I', ['me'], 'Finish the thought: "as old as I <i>am</i>." → <b>I</b>.'],
        ['Aunt Lucy knitted scarves for my sister and ___.', 'me', ['I', 'myself'], 'Cover up "my sister and": "scarves for me." → <b>me</b>.'],
        ['The librarian showed ___ and Omar where the atlases were.', 'him', ['he'], 'Cover up "and Omar": "showed him." Object → <b>him</b>.'],
        ['Mr. Diaz and ___ will chaperone the field trip.', 'she', ['her'], 'Cover up "Mr. Diaz and": "She will chaperone." Subject → <b>she</b>.'],
        ['Our neighbors invited ___ and our parents to dinner.', 'us', ['we'], 'Cover up "and our parents": "invited us." Object → <b>us</b>.'],
        ['The judges gave first prize to Lena and ___.', 'him', ['he', 'himself'], 'Cover up "Lena and": "to him." Object → <b>him</b>.'],
        ['Will you sit with Maya and ___ at lunch?', 'me', ['I', 'myself'], 'Cover up "Maya and": "sit with me." → <b>me</b>.'],
        ['The ball rolled toward Sam and ___.', 'me', ['I'], '<i>Toward</i> is a preposition: "toward me." → <b>me</b>.'],
        ['Everyone but Zoe and ___ has seen the movie.', 'him', ['he'], '<i>But</i> here means "except" — a preposition: "everyone but him." → <b>him</b>.'],
        ['Grandma made pancakes for ___ kids.', 'us', ['we'], 'Drop the noun: "pancakes for us." → <b>us</b>.'],
        ['___ players need to stretch before the game.', 'We', ['Us'], 'Drop the noun: "We need to stretch." → <b>We</b>.'],
        ['This photo of Dad and ___ was taken at the beach.', 'me', ['I', 'myself'], 'Cover up "Dad and": "a photo of me." → <b>me</b>.'],
        ['Mia plays chess better than ___.', 'he', ['him'], 'Finish the thought: "better than he <i>does</i>." → <b>he</b>.'],
        ['The teacher chose Kim and ___ to read aloud.', 'me', ['I', 'myself'], 'Cover up "Kim and": "chose me." → <b>me</b>.'],
        ['Like you and ___, Ava loves to draw.', 'me', ['I'], '<i>Like</i> is a preposition here: "like me." → <b>me</b>.'],
        ['The postcard was addressed to my parents and ___.', 'me', ['I', 'myself'], 'Cover up "my parents and": "addressed to me." → <b>me</b>.'],
        ['Leo and ___ have been friends since kindergarten.', 'I', ['me', 'myself'], 'Cover up "Leo and": "I have been friends…" → <b>I</b>.'],
        ['Ruby and ___ will feed the class hamster.', 'he', ['him'], 'Cover up "Ruby and": "He will feed the hamster." → <b>he</b>.'],
        ['Our team scored more points than ___.', 'they', ['them'], 'Finish the thought: "more points than they <i>did</i>." → <b>they</b>.'],
        ['Nobody worked harder on the mural than ___.', 'she', ['her'], 'Finish the thought: "harder than she <i>did</i>." → <b>she</b>.'],
        ['Grandpa taught my cousin and ___ how to fish.', 'me', ['I', 'myself'], 'Cover up "my cousin and": "taught me." → <b>me</b>.'],
        ['A package came for Mom and ___.', 'me', ['I', 'myself'], 'Cover up "Mom and": "a package for me." → <b>me</b>.'],
        ['___ set up the tent.', 'My friends and I', ['Me and my friends', 'Myself and my friends'], 'The subject needs <b>I</b> — never <i>me</i> or <i>myself</i> — and you name yourself last.'],
        ['Mom gave ___ a hug.', 'Jada and me', ['Jada and I', 'Jada and myself'], 'Cover up "Jada and": "Mom gave me a hug." → <b>Jada and me</b>.'],
        ['The new student sat between ___ at lunch.', 'Ava and me', ['Ava and I', 'Ava and myself'], 'After <i>between</i>, use an object pronoun → <b>Ava and me</b>.'],
        ['___ cleaned up the art room.', 'Leo and I', ['Leo and me', 'Me and Leo'], 'Cover up "Leo and": "I cleaned up." → <b>Leo and I</b>.'],
        ['Would you like to come to the park with ___?', 'Sam and me', ['Sam and I', 'Sam and myself'], 'Cover up "Sam and": "with me." → <b>Sam and me</b>.'],
        ['Ms. Ito types faster than ___.', 'I', ['me'], 'Finish the thought: "faster than I <i>do</i>." → <b>I</b>.'],
        ['Our cat likes Grandpa more than ___. <i>(Meaning: the cat likes Grandpa more than it likes me.)</i>', 'me', ['I'], 'Finish the thought: "more than <i>it likes</i> me." → <b>me</b>.'],
        ['Our cat likes Grandpa more than ___. <i>(Meaning: the cat likes Grandpa more than I like Grandpa.)</i>', 'I', ['me'], 'Finish the thought: "more than I <i>do</i>." → <b>I</b>.'],
        ['The coach trusts Nadia as much as ___. <i>(Meaning: the coach trusts Nadia as much as he trusts me.)</i>', 'me', ['I'], 'Finish the thought: "as much as <i>he trusts</i> me." → <b>me</b>.'],
    ];

    // ── Clear or unclear pronoun? [sentence, clear?, why] ──
    const CLEAR = [
        ['Mia told Zoe that <u>she</u> had won the contest.', 0, '<i>She</i> could be Mia or Zoe.'],
        ['When Dad called Uncle Raj, <u>he</u> was making dinner.', 0, '<i>He</i> could be Dad or Uncle Raj.'],
        ['Jada put the vase on the glass table and broke <u>it</u>.', 0, '<i>It</i> could be the vase or the table.'],
        ['The dog chased the cat until <u>it</u> was too tired to run.', 0, '<i>It</i> could be the dog or the cat.'],
        ['<u>They</u> say the lake will freeze this week.', 0, 'Who are <i>they</i>? The pronoun points to nobody. Name them: "The forecasters say…"'],
        ['Ava waved to Nora while <u>she</u> was crossing the street.', 0, '<i>She</i> could be Ava or Nora.'],
        ['Take the lid off the jar and wash <u>it</u>.', 0, '<i>It</i> could be the lid or the jar.'],
        ['Grandpa told Dad that <u>his</u> car was ready.', 0, '<i>His</i> could mean Grandpa\'s or Dad\'s.'],
        ['Kim reminded Maya that <u>she</u> had a dentist appointment.', 0, '<i>She</i> could be Kim or Maya.'],
        ['When the bowl hit the glass, <u>it</u> cracked.', 0, '<i>It</i> could be the bowl or the glass.'],
        ['My sister and my aunt went shopping, and <u>she</u> bought a hat.', 0, '<i>She</i> could be my sister or my aunt.'],
        ['Lena put her book in her backpack and lost <u>it</u>.', 0, '<i>It</i> could be the book or the backpack.'],
        ['The twins told their cousins that <u>they</u> were invited to the party.', 0, '<i>They</i> could be the twins or the cousins.'],
        ['Rosa showed Carmen the photo that <u>she</u> took at the beach.', 0, '<i>She</i> could be Rosa or Carmen.'],
        ['I took the cookies out of the boxes and threw <u>them</u> away.', 0, '<i>Them</i> could be the cookies or the boxes.'],
        ['The puppy dropped the ball in the bowl, and Dad picked <u>it</u> up.', 0, '<i>It</i> could be the ball or the bowl.'],
        ['Mr. Lopez told Mr. Chen that <u>his</u> speech was interesting.', 0, '<i>His</i> could mean Mr. Lopez\'s or Mr. Chen\'s.'],
        ['The bird pecked at the feeder until <u>it</u> fell.', 0, '<i>It</i> could be the bird or the feeder.'],
        ['In the newspaper, <u>it</u> says the park will close.', 0, '<i>It</i> points to nothing. Name the source: "An article in the newspaper says…"'],
        ['Kai told his brother that <u>his</u> shoes were untied.', 0, '<i>His</i> could mean Kai\'s or his brother\'s.'],
        ['Sara told her friend Maya that <u>she</u> was moving to Texas.', 0, '<i>She</i> could be Sara or Maya.'],
        ['When the truck hit the mailbox, <u>it</u> was dented.', 0, '<i>It</i> could be the truck or the mailbox.'],
        ['When Dad and Uncle Raj went fishing, <u>he</u> caught three trout.', 0, '<i>He</i> could be Dad or Uncle Raj.'],
        ['Nina asked Lucy whether <u>she</u> could come to the sleepover.', 0, '<i>She</i> could be Nina or Lucy.'],
        ['Max put the plate on the tray and carried <u>it</u> to the table.', 0, '<i>It</i> could be the plate or the tray.'],
        ['At the museum, <u>they</u> let you touch a real meteorite.', 0, 'Who are <i>they</i>? Name them: "the museum guides".'],
        ['When Ava saw Leo, <u>she</u> waved.', 1, 'Only one girl is named, so <i>she</i> can only be Ava.'],
        ['Mia told her brother that <u>she</u> had won the contest.', 1, 'Only one girl is named, so <i>she</i> can only be Mia.'],
        ['Dad called Aunt Rosa while <u>he</u> was making dinner.', 1, '<i>He</i> can only be Dad.'],
        ['Jada dropped the vase, and <u>it</u> broke.', 1, 'The vase is the only thing named, so <i>it</i> is the vase.'],
        ['The dog chased the squirrels until <u>they</u> climbed a tree.', 1, '<i>They</i> is plural, and only the squirrels are more than one.'],
        ['The forecasters say <u>they</u> expect snow this week.', 1, '<i>They</i> points back to <i>the forecasters</i>.'],
        ['Ava waved to her grandfather while <u>he</u> was crossing the street.', 1, '<i>He</i> can only be her grandfather.'],
        ['Lena found her library book and returned <u>it</u>.', 1, 'The book is the only thing named, so <i>it</i> is the book.'],
        ['Grandpa told Mom that <u>his</u> car was ready.', 1, '<i>His</i> can only mean Grandpa\'s.'],
        ['Kim reminded her dad that <u>she</u> had a dentist appointment.', 1, '<i>She</i> can only be Kim.'],
        ['The glass slipped out of my hand, and <u>it</u> shattered.', 1, 'Only the glass could shatter, so <i>it</i> is the glass.'],
        ['Coach Ruiz talked to the players after <u>they</u> won the game.', 1, '<i>They</i> is plural; only the players are more than one.'],
        ['My sister and my uncle went shopping, and <u>he</u> bought a hat.', 1, '<i>He</i> can only be my uncle.'],
        ['Rosa showed her grandpa the photo that <u>she</u> took at the beach.', 1, '<i>She</i> can only be Rosa.'],
        ['The twins told their teacher that <u>they</u> had finished.', 1, '<i>They</i> is plural; only the twins are more than one.'],
        ['Omar fed the cats before <u>he</u> left for school.', 1, '<i>He</i> can only be Omar.'],
        ['The bird pecked at the seeds until <u>they</u> were gone.', 1, '<i>They</i> is plural; only the seeds are more than one.'],
        ['Mr. Lopez told Ms. Chen that <u>her</u> speech was interesting.', 1, '<i>Her</i> can only mean Ms. Chen\'s.'],
        ['Kai told his sister that <u>her</u> shoes were untied.', 1, '<i>Her</i> can only mean his sister\'s.'],
        ['When the girls saw their coach, <u>they</u> cheered.', 1, '<i>They</i> is plural; only the girls are more than one.'],
        ['Leo found a turtle in the yard and carried <u>it</u> to the pond.', 1, 'You cannot carry a yard, so <i>it</i> is the turtle.'],
        ['Priya asked her parents if <u>she</u> could get a hamster.', 1, '<i>She</i> can only be Priya.'],
        ['Uncle Joe told my aunt that <u>he</u> would be late.', 1, '<i>He</i> can only be Uncle Joe.'],
        ['The kittens followed their mother because <u>she</u> had food.', 1, '<i>She</i> is singular; only the mother is one.'],
        ['Sara told her friend Max that <u>she</u> was moving to Texas.', 1, '<i>She</i> can only be Sara.'],
        ['Theo left his jacket at the park, so his mom drove back for <u>it</u>.', 1, 'The jacket is the thing she drove back for.'],
    ];

    const pairKey = s => 'cp-' + s.replace(/<[^>]+>/g, '').split(' ').slice(0, 2).join(' ');

    // ── Fix an unclear pronoun: choose the rewrite that says the meaning clearly ──
    const FIXREF = [
        { s: 'Mia told Zoe that she had won the contest.', m: 'Zoe won the contest.', r: 'Mia told Zoe, "You won the contest!"', w: ['Mia told Zoe that she was the winner of the contest.', 'Mia told Zoe, "I won the contest!"'] },
        { s: 'When Dad called Uncle Raj, he was making dinner.', m: 'Uncle Raj was making dinner.', r: 'Uncle Raj was making dinner when Dad called him.', w: ['When Dad called Uncle Raj, he was busy making dinner.', 'Dad was making dinner when he called Uncle Raj.'] },
        { s: 'Jada put the vase on the glass table and broke it.', m: 'The table broke.', r: 'Jada put the vase on the glass table and broke the table.', w: ['Jada broke it when she put the vase on the glass table.', 'Jada put the vase on the glass table and broke the vase.'] },
        { s: 'The dog chased the cat until it was too tired to run.', m: 'The dog got tired.', r: 'The dog chased the cat until the dog was too tired to run.', w: ['The dog chased the cat until it got too tired to run.', 'The dog chased the cat until the cat was too tired to run.'] },
        { s: 'They say the lake will freeze this week.', m: 'The weather forecasters said it.', r: 'The weather forecasters say the lake will freeze this week.', w: ['They all say the lake will freeze this week.', 'My neighbors say the lake will freeze this week.'] },
        { s: 'Grandpa told Dad that his car was ready.', m: "Dad's car was ready.", r: 'Grandpa told Dad, "Your car is ready."', w: ['Grandpa told Dad that his car was all ready.', 'Grandpa told Dad, "My car is ready."'] },
        { s: 'Kim reminded Maya that she had a dentist appointment.', m: 'Maya had the appointment.', r: 'Kim reminded Maya, "You have a dentist appointment."', w: ['Kim reminded Maya that she had a dentist appointment today.', 'Kim reminded Maya, "I have a dentist appointment."'] },
        { s: 'When the bowl hit the glass, it cracked.', m: 'The glass cracked.', r: 'The glass cracked when the bowl hit it.', w: ['When the bowl hit the glass, it cracked in half.', 'The bowl cracked when it hit the glass.'] },
        { s: 'Ava waved to Nora while she was crossing the street.', m: 'Nora was crossing the street.', r: 'While Nora was crossing the street, Ava waved to her.', w: ['Ava waved to Nora while she was walking across the street.', 'While Ava was crossing the street, she waved to Nora.'] },
        { s: 'Lena put her book in her backpack and lost it.', m: 'She lost the backpack.', r: 'Lena put her book in her backpack and then lost the backpack.', w: ['Lena put her book in her backpack, and then she lost it.', 'Lena put her book in her backpack and then lost the book.'] },
        { s: 'The twins told their cousins that they were invited to the party.', m: 'The cousins were invited.', r: 'The twins told their cousins, "You are invited to the party."', w: ['The twins told their cousins that they had been invited to the party.', 'The twins told their cousins, "We are invited to the party."'] },
        { s: 'Take the lid off the jar and wash it.', m: 'Wash the jar.', r: 'Take the lid off the jar, and then wash the jar.', w: ['Take the lid off the jar, and then wash it well.', 'Take the lid off the jar, and then wash the lid.'] },
        { s: 'Rosa showed Carmen the photo that she took at the beach.', m: 'Carmen took the photo.', r: 'Rosa showed Carmen the photo that Carmen took at the beach.', w: ['Rosa showed Carmen the photo that she had taken at the beach.', 'Rosa showed Carmen the photo that Rosa took at the beach.'] },
        { s: 'Mr. Lopez told Mr. Chen that his speech was interesting.', m: 'Mr. Chen gave the speech.', r: 'Mr. Lopez told Mr. Chen, "Your speech was interesting."', w: ['Mr. Lopez told Mr. Chen that his speech had been interesting.', 'Mr. Lopez told Mr. Chen, "My speech was interesting."'] },
        { s: 'The bird pecked at the feeder until it fell.', m: 'The feeder fell.', r: 'The bird pecked at the feeder until the feeder fell.', w: ['The bird pecked at the feeder until it fell down.', 'The bird pecked at the feeder until the bird fell.'] },
        { s: 'Kai told his brother that his shoes were untied.', m: "The brother's shoes were untied.", r: 'Kai told his brother, "Your shoes are untied."', w: ['Kai told his brother that his shoes had come untied.', 'Kai told his brother, "My shoes are untied."'] },
        { s: 'I took the cookies out of the boxes and threw them away.', m: 'I threw away the boxes.', r: 'I took the cookies out of the boxes and threw the boxes away.', w: ['I took the cookies out of the boxes and then threw them away.', 'I took the cookies out of the boxes and threw the cookies away.'] },
        { s: 'The puppy dropped the ball in the bowl, and Dad picked it up.', m: 'Dad picked up the bowl.', r: 'The puppy dropped the ball in the bowl, and Dad picked up the bowl.', w: ['The puppy dropped the ball in the bowl, and then Dad picked it up.', 'The puppy dropped the ball in the bowl, and Dad picked up the ball.'] },
        { s: 'In the newspaper, it says the park will close.', m: 'A newspaper article says so.', r: 'An article in the newspaper says the park will close.', w: ['It says in the newspaper that the park will close.', 'A reporter on TV says the park will close.'] },
        { s: 'When Dad and Uncle Raj went fishing, he caught three trout.', m: 'Uncle Raj caught the trout.', r: 'When Dad and Uncle Raj went fishing, Uncle Raj caught three trout.', w: ['When Dad and Uncle Raj went fishing, he caught three big trout.', 'When Dad and Uncle Raj went fishing, Dad caught three trout.'] },
        { s: 'Ella called Grandma after she got home from work.', m: 'Grandma got home from work.', r: 'After Grandma got home from work, Ella called her.', w: ['Ella called Grandma after she had gotten home from work.', 'After Ella got home from work, she called Grandma.'] },
        { s: 'Sara told Maya that she was moving to Texas.', m: 'Sara is moving.', r: 'Sara told Maya, "I am moving to Texas."', w: ['Sara told Maya that she would be moving to Texas.', 'Sara told Maya, "You are moving to Texas."'] },
        { s: 'The coach talked to Ben after he scored the goal.', m: 'Ben scored the goal.', r: 'After Ben scored the goal, the coach talked to him.', w: ['The coach talked to Ben after he had scored the goal.', 'After the coach scored the goal, he talked to Ben.'] },
        { s: 'Nina asked Lucy whether she could come to the sleepover.', m: 'Nina wanted to know if Lucy could come.', r: 'Nina asked Lucy, "Can you come to the sleepover?"', w: ['Nina asked Lucy whether she was able to come to the sleepover.', 'Nina asked Lucy, "Can I come to the sleepover?"'] },
        { s: 'When the truck hit the mailbox, it was dented.', m: 'The mailbox was dented.', r: 'The mailbox was dented when the truck hit it.', w: ['When the truck hit the mailbox, it got dented.', 'The truck was dented when it hit the mailbox.'] },
        { s: 'My sister and my aunt went shopping, and she bought a hat.', m: 'My aunt bought the hat.', r: 'My sister and my aunt went shopping, and my aunt bought a hat.', w: ['My sister and my aunt went shopping, and she bought a new hat.', 'My sister and my aunt went shopping, and my sister bought a hat.'] },
        { s: 'Theo told Jamal that his team had won.', m: "Jamal's team won.", r: 'Theo told Jamal, "Your team won!"', w: ['Theo told Jamal that his team was the winner.', 'Theo told Jamal, "My team won!"'] },
        { s: 'The girls told their moms that they needed a ride.', m: 'The girls needed a ride.', r: 'The girls told their moms, "We need a ride."', w: ['The girls told their moms that they would need a ride.', 'The girls told their moms, "You need a ride."'] },
        { s: 'Max put the plate on the tray and carried it to the table.', m: 'Max carried the tray.', r: 'Max put the plate on the tray and carried the tray to the table.', w: ['Max put the plate on the tray and then carried it to the table.', 'Max put the plate on the tray and carried the plate to the table.'] },
        { s: 'Dr. Ito told Mom that she needed more rest.', m: 'Mom needed more rest.', r: 'Dr. Ito told Mom, "You need more rest."', w: ['Dr. Ito told Mom that she really needed more rest.', 'Dr. Ito told Mom, "I need more rest."'] },
        { s: 'Ana texted Grace after she finished her homework.', m: 'Ana finished her homework.', r: 'After Ana finished her homework, she texted Grace.', w: ['Ana texted Grace after she was done with her homework.', 'After Grace finished her homework, Ana texted her.'] },
        { s: 'The kitten followed the puppy until it fell asleep.', m: 'The kitten fell asleep.', r: 'The kitten followed the puppy until the kitten fell asleep.', w: ['The kitten followed the puppy until it was asleep.', 'The kitten followed the puppy until the puppy fell asleep.'] },
        { s: 'Mom told Grandma that her garden looked lovely.', m: "Grandma's garden looked lovely.", r: 'Mom told Grandma, "Your garden looks lovely."', w: ['Mom told Grandma that her garden looked really lovely.', 'Mom told Grandma, "My garden looks lovely."'] },
        { s: 'When the cup fell on the plate, it broke.', m: 'The plate broke.', r: 'The plate broke when the cup fell on it.', w: ['When the cup fell on the plate, it broke into pieces.', 'The cup broke when it fell on the plate.'] },
        { s: 'Omar asked his dad if he could fix the kite.', m: 'Omar wanted his dad to fix the kite.', r: 'Omar asked his dad, "Can you fix the kite?"', w: ['Omar asked his dad if he was able to fix the kite.', 'Omar asked his dad, "Can I fix the kite?"'] },
        { s: 'The squirrel dropped the acorn on the rock and cracked it.', m: 'The acorn cracked.', r: 'The squirrel dropped the acorn on the rock and cracked the acorn.', w: ['The squirrel dropped the acorn on the rock and then cracked it.', 'The squirrel dropped the acorn on the rock and cracked the rock.'] },
        { s: 'At the museum, they let you touch a real meteorite.', m: 'The museum guides let visitors touch it.', r: 'At the museum, the guides let visitors touch a real meteorite.', w: ['At the museum, they let all of us touch a real meteorite.', 'At the museum, the meteorite lets you touch the guides.'] },
    ];

    // ── Proofreading paragraphs: {right|wrong} slots (single words) ──
    const PARAS = [
        { t: 'The Science Fair', s: 'Everyone in our class {has|have} a project for the science fair. Each of the projects {needs|need} a poster. Both of my best friends {are|is} building volcanoes. The judges gave Maya and {me|I} a ribbon last year. Our class {is|are} hoping to win again. Neither the teachers nor the principal {knows|know} who the winners will be.' },
        { t: 'Soccer Season', s: 'Our team {practices|practice} every Tuesday. Coach Ruiz, along with two parents, {runs|run} the drills. Several of the players {have|has} new cleats. My brother is faster than {I|me}. Two hours {is|are} a long practice. Nobody on the team {wants|want} to miss a game.' },
        { t: 'The Class Garden', s: 'Most of the tomatoes {are|is} ripe now. Some of the soil {is|are} too dry. Every student and teacher {takes|take} a turn with the watering can. Ms. Lee asked Omar and {me|I} to pull weeds. The rows of carrots near the fence {look|looks} healthy. One of the sunflowers {is|are} taller than the shed.' },
        { t: 'Family Movie Night', s: 'My family {watches|watch} a movie every Friday. Either my sisters or Dad {chooses|choose} the film. Most of the popcorn {is|are} gone in ten minutes. <i>The Robots of Mars</i> {is|are} our favorite movie. Mom and {I|me} always cry at the sad parts. Neither of my sisters {likes|like} scary movies.' },
        { t: 'The Bake Sale', s: 'Each of the fifth graders {brings|bring} something to sell. The cookies that Grandma baked {are|is} the first to go. Five dollars {is|are} the price of a whole pie. The money, along with the leftover cupcakes, {goes|go} to the animal shelter. Jamal and {I|me} counted the money. Our class {is|are} proud of the total.' },
        { t: 'A Trip to the Museum', s: 'The news about our field trip {is|are} exciting. Everybody {wants|want} to see the dinosaur bones. A group of guides {leads|lead} us through the halls. The guide gave Kenji and {me|I} a map. Neither the map nor the signs {were|was} hard to follow. All of the students {were|was} tired on the bus ride home.' },
        { t: 'Our Pets', s: 'Both of our dogs {sleep|sleeps} on my bed. One of them {snores|snore} loudly. The litter of kittens next door {is|are} ready for new homes. My parents told my brother and {me|I} we could visit them. Nobody in my family {is|are} allergic to cats. Either the dogs or the cat {is|are} going to be surprised!' },
        { t: 'The School Play', s: 'The cast of the play {is|are} practicing every day. Each of the actors {has|have} a script with highlighted lines. The costumes that Mrs. Park sewed {are|is} beautiful. The director chose Lena and {me|I} to open the show. <i>The Three Little Pigs</i> {is|are} the name of our play. Twenty minutes {is|are} all the time we have for each scene.' },
        { t: 'Rainy Day', s: 'Nothing {is|are} more boring than a rainy afternoon. My cousins, as well as my little brother, {are|is} stuck inside with me. Some of the puzzle pieces {are|is} missing. Most of the rain {has|have} stopped by dinner. My cousin and {I|me} play checkers instead. Checkers {is|are} a game my grandpa taught us.' },
        { t: 'The Recycling Club', s: 'The recycling club {meets|meet} every Monday. Few of the students {know|knows} how much paper the school throws away. Each of the classrooms {has|have} a blue bin. The members asked the principal and {me|I} to make posters. There {are|is} a lot of cans in the cafeteria trash. Neither the posters nor the speech {was|were} easy to make.' },
        { t: 'Camping Out', s: 'Everyone in my family {loves|love} camping. My dad, together with my uncles, {sets|set} up the tents. Many of the campsites {have|has} fire pits. The scissors for opening packages {are|is} in the blue bag. My sister and {I|me} gather sticks for the fire. Three miles {is|are} how far we hike each morning.' },
        { t: 'The Library', s: 'Somebody {has|have} returned the book I wanted. The shelves near the window {hold|holds} the mystery books. Neither of the librarians {remembers|remember} my name. Ms. Diaz helped Leo and {me|I} find books about sharks. All of the computers {are|is} busy after school. The number of visitors {grows|grow} every summer.' },
        { t: 'Field Day', s: 'Field Day {is|are} the best day of the year. Each of the teams {wears|wear} a different color. The flock of seagulls by the field {watches|watch} the races. Our team ran faster than {they|them} in the relay. Both of the tug-of-war ropes {were|was} brand new. Some of the water in the balloons {was|were} freezing cold.' },
        { t: 'The Lost Mitten', s: 'One of my mittens {is|are} missing. My mom and dad {have|has} searched the whole house. Either the cat or the puppies {have|has} taken it. Nobody {knows|know} where it is. My sister helped Grandpa and {me|I} look under the porch. A pair of new mittens {costs|cost} too much, so I hope we find it.' },
        { t: 'Our Orchestra', s: 'Our school orchestra {plays|play} three concerts a year. The violins in the front row {sound|sounds} sweet. Each of the musicians {practices|practice} at home. The conductor asked Ruby and {me|I} to play a duet. Mathematics {is|are} part of music, because you count every beat. Everyone in the audience {claps|clap} at the end.' },
        { t: 'The Snow Day', s: 'All of the schools {are|is} closed today. The news on the radio {says|say} more snow is coming. Neither my brother nor my sisters {want|wants} to shovel. Mom handed my brother and {me|I} the shovels anyway. Some of the snow {has|have} drifted higher than the fence. Two hours {is|are} how long it takes to clear the driveway.' },
    ];
    const slotRe = /\{([^|}]+)\|([^}]+)\}/g;

    const OPEN = [
        { q: 'Write three sentences about your class. Begin one with <b>Everyone</b>, one with <b>Both of</b>, and one with <b>Some of</b>. Use present-tense verbs.', sample: 'Everyone in my class likes art on Fridays. Both of my best friends sit near the window. Some of the books in our class library are about space.', check: ['<i>Everyone</i> has a singular verb (likes, is, has)', '<i>Both of</i> has a plural verb (sit, are, have)', 'With <i>Some of</i>, the verb matches the noun after <i>of</i>', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences with collective nouns (team, class, band, family, herd, flock…). Show each group acting as one unit.', sample: 'Our soccer team practices every Tuesday. My family goes to the lake each summer.', check: ['Each sentence has a collective noun as the subject', 'Each verb is singular (practices, goes, is)', 'Any pronoun that points back to the group is <i>its</i>', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences with <b>neither…nor</b>: in one, put the singular subject nearer the verb; in the other, put the plural subject nearer the verb.', sample: 'Neither the puppies nor the cat likes thunder. Neither the cat nor the puppies like thunder.', check: ['Both sentences use neither…nor', 'Each verb agrees with the subject nearer to it', 'The plural-last sentence sounds more natural', 'Capitals and end marks are correct'] },
        { q: 'Write a sentence about something you did with a friend. Use the friend\'s name and <b>I</b> as the subject. Then write a sentence where someone does something for the friend and <b>me</b>.', sample: 'Nadia and I built a birdhouse. Her dad gave Nadia and me a jar of nails.', check: ['The first sentence uses "Name and I" as the subject', 'The second uses "Name and me" after a verb or preposition', 'You named yourself last both times', 'The cover-up trick works on both'] },
        { q: 'This sentence is unclear: <i>"Leo told Sam that he had dropped his lunch."</i> Rewrite it two ways: once so it clearly means Leo dropped his lunch, and once so it clearly means Sam did.', sample: 'Leo told Sam, "I dropped my lunch." / Leo told Sam, "You dropped your lunch."', check: ['Each version can mean only one thing', 'You used a name or a quotation instead of the unclear <i>he</i>', 'Quotation marks and commas are correct', 'The meaning matches the instructions'] },
        { q: 'Write three sentences where a phrase or clause comes between the subject and the verb (for example <i>along with…</i>, <i>who…</i>, <i>of the…</i>). Underline the real subject in each.', sample: 'The <u>girl</u> who sits behind me draws amazing comics. My <u>uncle</u>, along with his two dogs, visits us every summer. The <u>box</u> of old toys is in the garage.', check: ['Each sentence has words between the subject and the verb', 'The underlined subject is the real subject', 'Each verb agrees with the real subject', 'Capitals and end marks are correct'] },
        { q: 'Write three sentences using these special subjects: an <b>amount</b> (like <i>ten dollars</i>), a <b>title</b>, and a word like <b>scissors</b> or <b>glasses</b>.', sample: 'Ten dollars is too much for a key chain. <i>Hansel and Gretel</i> is my sister\'s favorite fairy tale. My glasses are on the kitchen counter.', check: ['The amount has a singular verb', 'The title has a singular verb', 'Scissors, glasses, jeans and the like have a plural verb', 'Titles are in italics or underlined'] },
        { q: 'Write two sentences comparing yourself with someone using <b>than</b> or <b>as</b>. Finish each comparison in your head to choose <b>I</b> or <b>me</b>, <b>he</b> or <b>him</b>.', sample: 'My cousin is older than I. Nobody laughs as loudly as he.', check: ['Each sentence compares using than or as', 'The pronoun is the one you would use if you finished the thought (than I am)', 'You can add the missing verb and it still sounds right', 'Capitals and end marks are correct'] },
        { q: 'Write a short paragraph (4 sentences) about a club or group you belong to. Use at least two indefinite pronouns (each, everyone, both, several, some…). Make every verb agree.', sample: 'Our chess club meets in Room 12. Everyone brings a board on Mondays. Each of the members has a rating on the wall chart. Some of us are getting ready for a tournament.', check: ['At least two indefinite pronouns are used', 'Singular ones (each, everyone) have singular verbs', 'Plural or "depends" ones have the verb that matches', 'The collective noun (club) has a singular verb'] },
        { q: 'This sentence has a vague pronoun: <i>"They say the new pool will open in June."</i> Rewrite it so the reader knows exactly who is speaking.', sample: 'The town council says the new pool will open in June.', check: ['The vague <i>they</i> is replaced by a real noun', 'The verb agrees with the new subject', 'The meaning stays the same', 'Capitals and end marks are correct'] },
        { q: 'Write two "flipped" sentences where the subject comes <b>after</b> the verb. Begin with <b>There</b> or with a place, like <i>On the shelf sit three jars.</i> Underline each subject.', sample: 'Under our porch lives a <u>family</u> of rabbits. In the garden grow six tall <u>sunflowers</u>.', check: ['Each subject comes after its verb', 'You flipped each sentence back to check the verb', 'Each verb agrees with the subject that follows it', 'Capitals and end marks are correct'] },
        { q: 'Write two sentences with <b>everyone</b> and a pronoun that points back to it. Avoid the problem by making the sentence plural in one version.', sample: 'Everyone should bring his or her own lunch. All students should bring their own lunches.', check: ['The <i>everyone</i> sentence has a singular verb', 'The pointing-back pronoun agrees (his or her)', 'The plural version uses a plural subject and <i>their</i>', 'Both sentences mean the same thing'] },
    ];

    LA.register({
        course: 'grammar',
        id: 17,
        goals: [
            'Sort <b>indefinite pronouns</b> into always singular (everyone, each), always plural (both, several) and "depends" (some, all, most) — and make verbs and pronouns agree with them.',
            'Find a subject that <b>hides</b> from its verb behind phrases, clauses, <i>along with</i>, or a flipped sentence — and handle collective nouns, amounts, titles and <i>either/or</i>.',
            'Choose <b>I or me</b> (he or him, we or us) in pairs, after prepositions, and after <i>than</i> and <i>as</i> — and never use <i>myself</i> as a stand-in.',
            'Spot an <b>unclear pronoun</b> that could point to two nouns (or to nobody) and rewrite the sentence so it means only one thing.',
        ],
        reminder: 'Each, everyone, one, neither → singular. Both, few, many, several → plural. Some, all, most, any, none → look inside the "of" phrase. Skip phrases like "along with" to find the real subject. With or/nor, match the nearer subject. Finish the thought after than: taller than I (am).',
        tutorial: [
            {
                h: 'Indefinite pronouns: three groups',
                html: `<p>An <b>indefinite pronoun</b> stands for people or things without naming exactly who or what: <i>Everyone</i> cheered. <i>Several</i> stayed.
                    When one is the subject, the verb has to agree with it — but some of them <b>look</b> plural and are really singular.</p>
                    <table><tr><th>Always singular</th><th>Always plural</th><th>It depends (look inside)</th></tr>
                    <tr><td>anyone, everyone, someone, no one<br>anybody, everybody, somebody, nobody<br>anything, everything, something, nothing<br>each, either, neither, one, another, much</td>
                    <td>both, few, many, several, others</td><td><b>S</b>ome, <b>A</b>ny, <b>N</b>one, <b>A</b>ll, <b>M</b>ost</td></tr></table>
                    <div class="la-key"><b>Trick:</b> the -one, -body and -thing words count <b>one</b> person or thing at a time: every<b>one</b> = every single one. "Every<b>body</b> <span class="hl2">is</span> here," not "are."
                    <i>Each</i> means "each <b>one</b>," and <i>neither</i> means "not either <b>one</b>" — singular too.</div>
                    <ul><li><span class="hl1">Everyone</span> on the bus <span class="hl2">is</span> singing.</li>
                    <li><span class="hl1">Each</span> of the puppies <span class="hl2">has</span> a collar.</li>
                    <li><span class="hl1">Several</span> of the puppies <span class="hl2">have</span> collars.</li></ul>
                    <div class="la-warn"><b>The "of" trap:</b> in "Each of the puppies has a collar," the subject is <i>each</i>, not <i>puppies</i>. Cross out the "of" phrase:
                    "Each <s>of the puppies</s> <b>has</b>…" The same goes for <i>one of, neither of, either of</i>.</div>`,
            },
            {
                h: 'SANAM: some, any, none, all, most',
                html: `<p>Five pronouns can go either way. Remember them as <b>SANAM</b>: <b>S</b>ome, <b>A</b>ny, <b>N</b>one, <b>A</b>ll, <b>M</b>ost.
                    With these, you do <b>not</b> cross out the "of" phrase — you look <b>inside</b> it.</p>
                    <table><tr><th>Noun inside the phrase</th><th>Verb</th><th>Example</th></tr>
                    <tr><td>one amount (pie, water, homework, snow)</td><td>singular</td><td>Some of the <b>pie</b> <span class="hl2">is</span> gone.</td></tr>
                    <tr><td>more than one (pies, cookies, students)</td><td>plural</td><td>Some of the <b>pies</b> <span class="hl2">are</span> gone.</td></tr></table>
                    <div class="la-tip"><b>Ask:</b> "Could I count it — one, two, three?" Cookies: yes → plural. Snow, milk, sand: no, it's an amount → singular.
                    "Most of the <b>sand</b> <span class="hl2">is</span> wet." "Most of the <b>shells</b> <span class="hl2">are</span> broken."</div>
                    <div class="la-warn"><b>None</b> is the slippery one. With an amount it is always singular: "None of the milk <b>is</b> spoiled." With a plural
                    noun, careful writers use either verb ("None of the guests <i>was / were</i> late"), so in this lesson you'll only see <i>none</i> with amounts.</div>`,
            },
            {
                h: 'Pronouns that point back',
                html: `<p>A pronoun later in the sentence must agree with the indefinite pronoun it points back to.</p>
                    <table><tr><th>Subject</th><th>Points back with</th><th>Example</th></tr>
                    <tr><td>singular (each, one, neither) + things</td><td>its</td><td>Each of the bikes has <b>its</b> own lock.</td></tr>
                    <tr><td>plural (both, many, several, few)</td><td>their</td><td>Both of the girls brought <b>their</b> skates.</td></tr>
                    <tr><td>SANAM</td><td>look inside</td><td>Most of the paint lost <b>its</b> shine. Most of the apples kept <b>their</b> stems.</td></tr>
                    <tr><td>a group acting as one (team, band, herd)</td><td>its</td><td>The team won <b>its</b> first game.</td></tr></table>
                    <div class="la-tip"><b>Everyone… his or her? their?</b> People often say "Everyone brought <i>their</i> lunch," and many writers now accept it.
                    In formal school writing, the smoothest fix is to make the whole sentence plural:
                    "<b>All the students</b> brought <b>their</b> lunches." Then nobody can argue!</div>`,
            },
            {
                h: 'Subjects that hide from their verbs',
                html: `<p>The verb agrees with its <b>subject</b> — not with the noun that happens to sit closest. Subjects hide in four ways:</p>
                    <ol><li><b>Behind a phrase:</b> "The <span class="hl1">box</span> <s>of old photos in the attic</s> <span class="hl2">is</span> heavy."</li>
                    <li><b>Behind a who/that clause:</b> "The <span class="hl1">girl</span> <s>who lives next to the twins</s> <span class="hl2">has</span> a lizard."</li>
                    <li><b>Behind "along with," "as well as," "together with," "including":</b> these add information but do <b>not</b> join subjects the way <i>and</i> does.
                    "The <span class="hl1">teacher</span>, <s>along with her students</s>, <span class="hl2">is</span> planting trees."</li>
                    <li><b>In a flipped sentence:</b> the subject comes after the verb. "On the windowsill <span class="hl2">sit</span> three sleepy <span class="hl1">cats</span>."
                    → Flip it back: "Three cats sit on the windowsill."</li></ol>
                    <div class="la-key"><b>Find it fast:</b> cross out everything between the subject and the verb, then read just the two together:
                    "The teacher… is planting." "The cookies… are gone."</div>
                    <div class="la-warn">An <b>-ing activity</b> as a subject is one activity: "Building sandcastles <b>is</b> fun" — not "are," even though <i>sandcastles</i> is plural.</div>`,
            },
            {
                h: 'Special subjects: groups, amounts, titles and -s words',
                html: `<table><tr><th>Kind</th><th>Rule</th><th>Example</th></tr>
                    <tr><td><b>Collective nouns</b>: team, class, band, family, herd, flock, crowd, audience, committee, choir, jury</td><td>one group acting together → singular</td><td>The team <b>is</b> practicing.</td></tr>
                    <tr><td><b>Amounts</b> of money, time, distance</td><td>one sum → singular</td><td>Ten dollars <b>is</b> too much. Two hours <b>is</b> a long wait.</td></tr>
                    <tr><td><b>Titles</b> of books, stories, films</td><td>one work → singular</td><td><i>Hansel and Gretel</i> <b>is</b> a fairy tale.</td></tr>
                    <tr><td><b>-s words that name one thing</b>: news, mathematics, physics, measles, checkers, the United States</td><td>singular</td><td>The news <b>is</b> good.</td></tr>
                    <tr><td><b>Two-part things</b>: scissors, glasses, jeans, pants, shorts, pliers, pajamas, clothes</td><td>always plural</td><td>The scissors <b>are</b> sharp.</td></tr>
                    <tr><td><b>a pair of</b> ___</td><td>the subject is <i>pair</i> → singular</td><td>A pair of scissors <b>is</b> on the desk.</td></tr>
                    <tr><td><b>every / each</b> + ___ and ___</td><td>one at a time → singular</td><td>Every boy and girl <b>has</b> a seat.</td></tr>
                    <tr><td><b>the number of</b> / <b>a number of</b></td><td>the number = one number; a number = several</td><td>The number of birds <b>is</b> growing. A number of birds <b>are</b> nesting.</td></tr></table>
                    <div class="la-tip">Money you count piece by piece is plural: "Three dollar <b>bills were</b> on the sidewalk." Money as one sum is singular: "Three dollars <b>is</b> the price."</div>`,
            },
            {
                h: 'Either/or, neither/nor: the nearer subject wins',
                html: `<p>Subjects joined by <b>and</b> are plural: "The coach <b>and</b> the players <b>are</b> ready." But <b>or</b>, <b>nor</b>, <b>either…or</b>,
                    <b>neither…nor</b> and <b>not only…but also</b> don't add subjects together. The verb agrees with the subject <b>nearer to it</b>.</p>
                    <div class="la-rule">Neither the coach nor the <span class="hl1">players</span> <span class="hl2">are</span> ready. &nbsp;|&nbsp; Neither the players nor the <span class="hl1">coach</span> <span class="hl2">is</span> ready.</div>
                    <div class="la-tip"><b>Sounds odd?</b> Put the plural subject <b>last</b> — the sentence will sound more natural and still be correct.</div>
                    <div class="la-warn"><b>Don't mix up two different "neithers":</b><br>
                    <i>Neither <b>of</b> the answers</i> → the pronoun <i>neither</i> (not one) → singular: "Neither of the answers <b>is</b> right."<br>
                    <i>Neither the answer <b>nor</b> the clues</i> → nearer subject: "…nor the clues <b>are</b> helpful."</div>`,
            },
            {
                h: 'I or me? The hard spots',
                html: `<p>You already know the <b>cover-up trick</b>: hide the other person and read the sentence with just the pronoun. Use it in these harder spots too.</p>
                    <table><tr><th>Spot</th><th>Test</th><th>Correct</th></tr>
                    <tr><td>after a preposition (to, for, with, between, except, like, toward)</td><td>always an object pronoun</td><td>between you and <b>me</b>; everyone except Theo and <b>me</b></td></tr>
                    <tr><td>two pronouns together</td><td>cover each one in turn</td><td><b>She and I</b> left. The secret is between <b>him and me</b>.</td></tr>
                    <tr><td>after <b>than</b> or <b>as</b></td><td>finish the thought in your head</td><td>She is taller than <b>I</b> (am). Nobody runs as fast as <b>he</b> (does).</td></tr>
                    <tr><td>we / us + a noun</td><td>drop the noun</td><td><b>We</b> fifth graders ran the sale. Coach thanked <b>us</b> players.</td></tr></table>
                    <div class="la-key"><b>Than can change the meaning!</b> "Our cat likes Grandpa more than <b>I</b>" = more than I do. "Our cat likes Grandpa more than <b>me</b>" = more than it likes me.</div>
                    <div class="la-warn"><b>Myself is not a polite "me".</b> Use <i>myself</i> only when <i>I</i> is already the subject ("I made it myself").
                    ✗ "Send it to Grandma or myself." ✓ "Send it to Grandma or <b>me</b>." ✗ "Jo and myself went." ✓ "Jo and <b>I</b> went."</div>`,
            },
            {
                h: 'Clear pronouns: one pronoun, one meaning',
                html: `<p>A pronoun must point to <b>exactly one</b> noun, its <b>antecedent</b>. If it could point to two nouns — or to nobody — the reader has to guess.</p>
                    <table><tr><th>Unclear</th><th>Why</th><th>Clear</th></tr>
                    <tr><td>Mia told Zoe that <u>she</u> had won.</td><td>Mia or Zoe?</td><td>Mia told Zoe, "<b>You</b> won!"</td></tr>
                    <tr><td>Take the lid off the jar and wash <u>it</u>.</td><td>the lid or the jar?</td><td>Take the lid off the jar and wash <b>the jar</b>.</td></tr>
                    <tr><td><u>They</u> say it will snow.</td><td>Who are <i>they</i>?</td><td><b>The forecasters</b> say it will snow.</td></tr></table>
                    <p><b>Three ways to fix it:</b> (1) repeat the noun, (2) turn it into a quotation, (3) reorder the sentence so only one noun can fit.</p>
                    <div class="la-key"><b>Putting it together — before you hand it in:</b>
                    <ol><li>Find each verb's <b>real subject</b>: skip phrases, clauses and "along with"; flip flipped sentences.</li>
                    <li>Is the subject an <b>indefinite pronoun</b>? Singular group, plural group, or SANAM (look inside)?</li>
                    <li>Is it a <b>special subject</b> — a group, an amount, a title, an -s word, <i>or/nor</i>?</li>
                    <li>Check every <b>I/me</b> with the cover-up or finish-the-thought trick.</li>
                    <li>Point at every <b>he, she, it, they</b>: could it mean two things? Fix it.</li></ol></div>`,
            },
        ],
        summary: [
            { topic: 'Indefinite pronouns', points: ['-one, -body, -thing, each, either, neither → singular', 'both, few, many, several → plural', 'SANAM (some, any, none, all, most) → look inside the "of" phrase'] },
            { topic: 'Hidden & special subjects', points: ['Skip phrases, who/that clauses, along with / as well as', 'team, class, herd → singular; ten dollars, two hours → singular', 'scissors, glasses, jeans → plural; a pair of → singular'] },
            { topic: 'or / nor', points: ['and → plural', 'or, nor, either…or, neither…nor → nearer subject wins', 'neither of… → singular'] },
            { topic: 'Pronouns', points: ['Cover-up trick: Jo and I went / for Jo and me', 'than / as: finish the thought (taller than I am)', 'Every pronoun points to exactly one noun'] },
        ],
        examples: [
            { title: 'Always singular', q: 'Choose: "Everybody in the stands (is / are) cheering."', steps: ['The subject is <i>Everybody</i>. Ignore <i>in the stands</i>.', '<i>Everybody</i> ends in -body, so it is in the always-singular group (every single one).', 'Singular subject → singular verb.'], answer: 'Everybody in the stands <b>is</b> cheering.' },
            { title: 'Cross out the "of" phrase', q: 'Choose: "One of my neighbors (owns / own) a goat."', steps: ['Cross out <i>of my neighbors</i>: "One… owns."', 'The subject is <i>One</i>, which is singular.', 'So the verb takes -s.'], answer: 'One of my neighbors <b>owns</b> a goat.' },
            { title: 'SANAM: look inside', q: 'Choose for each: "Most of the lemonade (is / are) gone." "Most of the lemons (is / are) gone."', steps: ['<i>Most</i> is a SANAM word, so look inside the phrase.', '<i>lemonade</i> is one amount you can\'t count → singular → <i>is</i>.', '<i>lemons</i> can be counted → plural → <i>are</i>.'], answer: 'Most of the lemonade <b>is</b> gone. Most of the lemons <b>are</b> gone.' },
            { title: 'A hiding subject', q: 'Choose: "My grandma, along with my two uncles, (is / are) visiting us."', steps: ['<i>Along with my two uncles</i> adds information; it does not join subjects.', 'Cross it out: "My grandma… is visiting."', 'The subject <i>grandma</i> is singular.'], answer: 'My grandma, along with my two uncles, <b>is</b> visiting us.' },
            { title: 'Special subjects', q: 'Choose: "The orchestra (tunes / tune) up before every show." and "My new jeans (is / are) too long."', steps: ['<i>Orchestra</i> is a collective noun acting as one group → singular → <i>tunes</i>.', '<i>Jeans</i> has two legs — a two-part thing — always plural.', 'So the second verb is <i>are</i>.'], answer: 'The orchestra <b>tunes</b> up… My new jeans <b>are</b> too long.' },
            { title: 'The nearer subject wins', q: 'Choose: "Either the goalie or the defenders (has / have) to stop the ball."', steps: ['The subjects are joined by <i>either…or</i>, so find the nearer one.', 'The subject nearer the verb is <i>defenders</i> — plural.', 'Plural → <i>have</i>.'], answer: 'Either the goalie or the defenders <b>have</b> to stop the ball.' },
            { title: 'I or me after than', q: 'Choose for school writing: "My little sister reads faster than (I / me)."', steps: ['Finish the thought: "faster than I <i>read</i>" or "faster than me <i>read</i>"?', '"Than I read" sounds right.', 'So the pronoun is <i>I</i>.'], answer: 'My little sister reads faster than <b>I</b> (do).' },
            { title: 'Fix the unclear pronoun', q: '"Jamal told his dad that his bike had a flat tire." Rewrite it so it clearly means Dad\'s bike.', steps: ['<i>His</i> could mean Jamal\'s or Dad\'s, so the sentence is unclear.', 'Use a quotation so the pronoun can point only one way.', 'Jamal is speaking to Dad about Dad\'s bike → "your bike".'], answer: 'Jamal told his dad, <b>"Your bike has a flat tire."</b>' },
        ],
        practice: [
            {
                id: 'find-indefinite', name: 'Find the indefinite pronoun', level: 1,
                directions: 'Write the indefinite pronoun in each sentence.',
                gen: LA.fromBank(FIND, ([s, p]) => {
                    const g = groupOf(p);
                    return {
                        q: s, ans: LA.text(p), topic: 'f-' + s,
                        hint: 'Look for a word like everyone, each, both, several, some, most or nothing — a pronoun that does not name exactly who or what.',
                        sol: `<b>${p}</b> is the indefinite pronoun. It is in the ${g === 's' ? 'always-singular' : g === 'p' ? 'always-plural' : '"depends" (SANAM)'} group.`,
                    };
                }),
            },
            {
                id: 'sing-plural', name: 'Singular or plural?', level: 1,
                directions: 'Is the underlined subject singular or plural in this sentence? Circle the letter.',
                gen(rng) {
                    const f = frame(rng, rng.bool(0.6) ? 'indef' : 'dep');
                    const pr = f.subj.slice(0, f.pron.length), rest = f.subj.slice(f.pron.length);
                    return {
                        q: `<u>${pr}</u>${rest} ${right(f)} ${f.rest}.`,
                        ans: LA.mc(null, f.num === 's' ? 'singular' : 'plural', ['singular', 'plural'], { keepOrder: true }),
                        hint: 'Which group is the pronoun in: always singular, always plural, or SANAM (look inside the "of" phrase)?',
                        sol: whyFrame(f).replace(/ → <b>[^<]+<\/b>\.$/, '.') + ` So the verb is <i>${right(f)}</i>.`,
                        topic: f.topic,
                    };
                },
            },
            {
                id: 'clear-unclear', name: 'Clear or unclear?', level: 1,
                directions: 'Is the underlined pronoun clear (it can point to only one noun) or unclear? Circle the letter.',
                gen: LA.fromBank(CLEAR, ([s, ok, why]) => ({
                    q: s, topic: pairKey(s),
                    ans: LA.mc(null, ok ? 'clear' : 'unclear', ['clear', 'unclear'], { keepOrder: true }),
                    hint: 'List every noun the pronoun could stand for. Does it match more than one (same gender, same number, both make sense)?',
                    sol: `<b>${ok ? 'Clear' : 'Unclear'}.</b> ${why}`,
                })),
            },
            {
                id: 'indef-verb', name: 'Agree with an indefinite pronoun', level: 2,
                directions: 'Choose the verb that agrees with the subject.',
                gen(rng) {
                    const f = frame(rng, 'indef');
                    return {
                        q: `${f.subj} ${LA.blank} ${f.rest}.`, topic: f.topic,
                        ans: LA.mc(rng, right(f), [wrongOf(f)], { inline: true }),
                        hint: 'Find the pronoun at the start. If an "of" phrase follows, cross it out. Is the pronoun always singular or always plural?',
                        sol: whyFrame(f),
                    };
                },
            },
            {
                id: 'sanam', name: 'SANAM: look inside the phrase', level: 2,
                directions: 'Some, any, none, all, most: look inside the "of" phrase. Then choose the verb that agrees.',
                gen(rng) {
                    const f = frame(rng, 'dep');
                    return {
                        q: `${f.subj} ${LA.blank} ${f.rest}.`, topic: f.topic,
                        ans: LA.mc(rng, right(f), [wrongOf(f)], { inline: true }),
                        hint: `Look at the noun after <i>of</i>. Can you count it (one, two, three…), or is it one amount?`,
                        sol: whyFrame(f),
                    };
                },
            },
            {
                id: 'point-back', name: 'Pronouns that point back', level: 2,
                directions: 'Choose the pronoun that agrees with the subject it points back to.',
                gen: LA.fromBank(PA, ([s, r, w, why], rng) => ({
                    q: blankIn(s), topic: 'pa-' + s,
                    ans: LA.mc(rng, r, [w], { inline: true }),
                    hint: 'What does the pronoun point back to? Is that subject singular or plural?',
                    sol: why,
                })),
            },
            {
                id: 'special', name: 'Special subjects', level: 2,
                directions: 'Choose the verb that agrees with the subject.',
                gen: LA.fromBank(SPECIAL, ([s, r, w, k], rng) => ({
                    q: blankIn(s), topic: 'sp-' + s,
                    ans: LA.mc(rng, r, [w], { inline: true }),
                    hint: SP_HINT,
                    sol: `${SP_WHY[k]} → <b>${r}</b>.`,
                })),
            },
            {
                id: 'or-nor', name: 'Either/or, neither/nor', level: 2,
                directions: 'Choose the verb that agrees. With or and nor, look at the subject nearer to the verb.',
                gen: LA.fromBank(OR, ([s, r, w, why, tp], rng) => ({
                    q: blankIn(s), topic: tp,
                    ans: LA.mc(rng, r, [w], { inline: true }),
                    hint: 'Are the subjects joined by and, or by or/nor? Or is it "neither of…" / "either of…"?',
                    sol: `${LA.cap(why)} → <b>${r}</b>.`,
                })),
            },
            {
                id: 'hidden-subject', name: 'Find the hiding subject', level: 2,
                directions: 'Find the real subject. Then choose the verb that agrees with it.',
                gen: LA.fromBank(HIDE, ([s, r, w, subj, how], rng) => ({
                    q: blankIn(s), topic: 'h-' + s,
                    ans: LA.mc(rng, r, [w], { inline: true }),
                    hint: 'Cross out phrases, who/that clauses and words like "along with". If the sentence starts with here, there or a place, flip it.',
                    sol: `${HIDE_WHY[how]}. The real subject is <i>${subj}</i> — ${numWord(r)} → <b>${r}</b>.`,
                })),
            },
            {
                id: 'i-or-me', name: 'I or me? He or him?', level: 2,
                directions: 'Choose the correct pronoun or pronouns for school writing.',
                gen: LA.fromBank(CASE, ([s, r, w, why], rng) => ({
                    q: blankIn(s), topic: 'k-' + s,
                    ans: LA.mc(rng, r, w, { inline: true }),
                    hint: 'Cover up the other person, or finish the thought after than/as. Is the pronoun doing the action, or after a verb or preposition?',
                    sol: why,
                })),
            },
            {
                id: 'fix-unclear', name: 'Make the pronoun clear', level: 3,
                directions: 'The sentence has an unclear pronoun. Choose the rewrite that says the meaning clearly.',
                gen: LA.fromBank(FIXREF, (d, rng) => ({
                    q: `"${d.s}"<br>Meaning: <i>${d.m}</i>`, topic: pairKey(d.s),
                    ans: LA.mc(rng, d.r, d.w),
                    hint: 'A good rewrite can mean only one thing — and it must be the meaning given. Check each choice for both.',
                    sol: `<b>${d.r}</b> can mean only one thing — the meaning given (${d.m.replace(/\.$/, '')}). Of the other choices, one is still unclear and one says something different.`,
                })),
            },
            {
                id: 'fix-agree', name: 'Fix the sentence', level: 3,
                directions: 'Each sentence has one mistake in agreement or in pronoun choice. Rewrite the sentence correctly.',
                gen(rng) {
                    const k = rng.pick(['indef', 'dep', 'special', 'or', 'hide', 'hide', 'case']);
                    if (k === 'indef' || k === 'dep') {
                        const f = frame(rng, k);
                        return { topic: f.topic, q: `"${f.subj} ${wrongOf(f)} ${f.rest}."`, ans: LA.rewrite(`${f.subj} ${right(f)} ${f.rest}.`), hint: 'Find the subject. Is it singular, plural, or a SANAM word?', sol: `${f.subj} <b>${right(f)}</b> ${f.rest}. ${whyFrame(f)}` };
                    }
                    if (k === 'special') {
                        const [s, r, w, kd] = rng.pick(SPECIAL);
                        return { topic: 'sp-' + s, q: `"${fillIn(s, w)}"`, ans: LA.rewrite(LA.tidy(fillIn(s, r))), hint: SP_HINT, sol: `${fillIn(s, `<b>${r}</b>`)} ${SP_WHY[kd]}.` };
                    }
                    if (k === 'or') {
                        const [s, r, w, why, tp] = rng.pick(OR);
                        return { topic: tp, q: `"${fillIn(s, w)}"`, ans: LA.rewrite(fillIn(s, r)), hint: 'With or/nor, match the nearer subject. With "neither of", think "neither one".', sol: `${fillIn(s, `<b>${r}</b>`)} ${LA.cap(why)}.` };
                    }
                    if (k === 'hide') {
                        const [s, r, w, subj, how] = rng.pick(HIDE);
                        return { topic: 'h-' + s, q: `"${fillIn(s, w)}"`, ans: LA.rewrite(fillIn(s, r)), hint: 'Cross out what sits between the subject and the verb, or flip the sentence.', sol: `${fillIn(s, `<b>${r}</b>`)} The real subject is <i>${subj}</i>.` };
                    }
                    let c;
                    do { c = rng.pick(CASE); } while (/Meaning/.test(c[0]));
                    const [s, r, w, why] = c;
                    const wr = rng.pick(w);
                    return { topic: 'k-' + s, q: `"${fillIn(s, wr)}"`, ans: LA.rewrite(fillIn(s, r)), hint: 'Check the pronoun: cover up the other person, or finish the thought after than/as.', sol: `${fillIn(s, `<b>${r}</b>`)} ${why}` };
                },
            },
            {
                id: 'proofread', name: 'Proofread the paragraph', level: 3,
                directions: 'Three of the underlined words are wrong. Write the three correct words, in order, separated by commas.',
                gen(rng) {
                    const P = rng.pick(PARAS);
                    const slots = [...P.s.matchAll(slotRe)];
                    const bad = new Set(rng.sample(slots.map((_, i) => i), 3));
                    let i = 0;
                    const text = P.s.replace(slotRe, (_, r, w) => `<u>${bad.has(i++) ? w : r}</u>`);
                    const fixes = slots.map((m, k) => [k, m[1], m[2]]).filter(([k]) => bad.has(k));
                    return {
                        topic: 'para-' + P.t,
                        q: `<b>${P.t}</b><br>${text}`,
                        ans: LA.seq(fixes.map(f => f[1])),
                        hint: 'For each underlined word, find the real subject (or test the pronoun with the cover-up trick). Watch for groups, amounts, SANAM words and or/nor.',
                        sol: fixes.map(f => `<s>${f[2]}</s> → <b>${f[1]}</b>`).join('; ') + '.',
                    };
                },
            },
            {
                id: 'write', name: 'Write it right', level: 3,
                directions: 'Write your answer on the lines. Then check it with the checklist.',
                gen: LA.fromBank(OPEN, o => ({
                    q: o.q,
                    ans: LA.open(o.sample, o.check, { lines: 4 }),
                    hint: 'Underline each subject and its verb, and point at each pronoun. Do they agree? Is each pronoun clear?',
                    sol: 'Compare your sentences with the sample and the checklist. Many different answers are correct.',
                })),
            },
        ],
        assignment: [
            ['find-indefinite', 4], ['sing-plural', 4], ['clear-unclear', 4],
            ['indef-verb', 4], ['sanam', 4], ['point-back', 3], ['special', 4], ['or-nor', 3], ['hidden-subject', 4], ['i-or-me', 4],
            ['fix-unclear', 3], ['fix-agree', 5], ['proofread', 2], ['write', 1],
        ],
    });
})();
