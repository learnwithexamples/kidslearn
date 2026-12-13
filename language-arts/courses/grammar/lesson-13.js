/* Grammar · Step 13 · Usage: Word Pairs & Expressions That Trip Everyone Up (grades 4–6).
 * Meaning pairs (bring/take, teach/learn, lend/borrow, let/leave, in/into, rise/raise, between/among,
 * can/may, beside/besides, who/whom, many/much, number/amount), one-word/two-word pairs and
 * nonstandard expressions. Homophones, fewer/less, lie/lay, sit/set, good/well, double negatives
 * and "could of" are taught in grammar 7, 9 and 12 and are only referred to here. */
(function () {
    'use strict';

    // ── Pair banks: [sentence with ___, right word, wrong word, pair key] ──
    // Every sentence has exactly one right answer under the rule taught in this lesson.
    const DIRECTION = [
        // bring (toward the speaker) / take (away to another place)
        ['Please ___ these books to the library on your way home.', 'take', 'bring', 'bt'],
        ['When you come to my party, ___ your swimsuit.', 'bring', 'take', 'bt'],
        ['Can you ___ me a glass of water from the kitchen?', 'bring', 'take', 'bt'],
        ['___ the trash out to the curb before the truck comes.', 'take', 'bring', 'bt'],
        ['When you visit Grandma tomorrow, ___ her these flowers.', 'take', 'bring', 'bt'],
        ['The nurse asked me to ___ this note back to my classroom.', 'take', 'bring', 'bt'],
        ['Come over after school and ___ your new puzzle.', 'bring', 'take', 'bt'],
        ['"___ me your homework," said Mr. Lee, holding out his hand.', 'bring', 'take', 'bt'],
        ['Let\'s ___ the dog for a walk to the park.', 'take', 'bring', 'bt'],
        ['Will you ___ your guitar when you come to our house tonight?', 'bring', 'take', 'bt'],
        ['Mom asked me to ___ the empty bottles back to the store.', 'take', 'bring', 'bt'],
        ['___ the leftovers over here so I can put them away.', 'bring', 'take', 'bt'],
        ['"When you come back from the store, please ___ me some milk," Dad called.', 'bring', 'take', 'bt'],
        // teach (give knowledge) / learn (get knowledge)
        ['My grandpa ___ me how to fish last summer.', 'taught', 'learned', 'tl'],
        ['I ___ to ride a bike when I was six.', 'learned', 'taught', 'tl'],
        ['Will you ___ me that card trick?', 'teach', 'learn', 'tl'],
        ['Ms. Kim ___ us a new song every Friday.', 'teaches', 'learns', 'tl'],
        ['Can you ___ my little sister to tie her shoes?', 'teach', 'learn', 'tl'],
        ['The puppy ___ to sit in just two days.', 'learned', 'taught', 'tl'],
        ['Coach Ruiz ___ the team a new play yesterday.', 'taught', 'learned', 'tl'],
        ['I want to ___ how to speak Spanish.', 'learn', 'teach', 'tl'],
        ['My older brother is ___ me to play chess.', 'teaching', 'learning', 'tl'],
        ['Did you ___ anything new at the science museum?', 'learn', 'teach', 'tl'],
        ['Aunt May ___ me to bake bread, so now I can make it myself.', 'taught', 'learned', 'tl'],
        ['Parrots can ___ to copy many words.', 'learn', 'teach', 'tl'],
        ['Who ___ you to draw like that?', 'taught', 'learned', 'tl'],
        ['We ___ our dog to shake hands.', 'taught', 'learned', 'tl'],
        ['Next year our class will ___ about the planets.', 'learn', 'teach', 'tl'],
        // lend (the owner gives for a while) / borrow (you get it for a while)
        ['May I ___ your pencil for a minute?', 'borrow', 'lend', 'lb'],
        ['Could you ___ me a dollar until tomorrow?', 'lend', 'borrow', 'lb'],
        ['Jada ___ me her bike while mine was being fixed.', 'lent', 'borrowed', 'lb'],
        ['I ___ three books from the library.', 'borrowed', 'lent', 'lb'],
        ['Our neighbor ___ us his ladder last weekend.', 'lent', 'borrowed', 'lb'],
        ['Can I ___ your eraser? I will give it right back.', 'borrow', 'lend', 'lb'],
        ['Please ___ me your ruler during math.', 'lend', 'borrow', 'lb'],
        ['Ben ___ my scooter and forgot to return it.', 'borrowed', 'lent', 'lb'],
        ['The library ___ books to anyone with a card.', 'lends', 'borrows', 'lb'],
        ['If you forgot your mittens, you can ___ mine.', 'borrow', 'lend', 'lb'],
        ['Will you ___ me your notes from yesterday?', 'lend', 'borrow', 'lb'],
        ['We ___ folding chairs from the school for the party.', 'borrowed', 'lent', 'lb'],
        ['Grandma ___ me her camera for the trip.', 'lent', 'borrowed', 'lb'],
        ['You may ___ my headphones, but please be careful.', 'borrow', 'lend', 'lb'],
        // let (allow) / leave (go away, or let something stay as it is)
        ['___ me help you carry those bags.', 'let', 'leave', 'll'],
        ['Please ___ the door open for the cat.', 'leave', 'let', 'll'],
        ['Mom will ___ us stay up late on Friday.', 'let', 'leave', 'll'],
        ['Don\'t ___ your coat on the floor.', 'leave', 'let', 'll'],
        ['___ the baby sleep a little longer.', 'let', 'leave', 'll'],
        ['We had to ___ the party early.', 'leave', 'let', 'll'],
        ['Will you ___ me try your skateboard?', 'let', 'leave', 'll'],
        ['___ the cookies on the plate until after dinner.', 'leave', 'let', 'll'],
        ['The teacher ___ us go outside for extra recess.', 'let', 'leave', 'll'],
        ['We always ___ a light on in the hall at night.', 'leave', 'let', 'll'],
        ['___ me see the picture!', 'let', 'leave', 'll'],
        ['Please ___ your muddy boots by the back door.', 'leave', 'let', 'll'],
        ['Dad ___ us choose the movie last night.', 'let', 'left', 'll'],
        ['The bus will ___ at eight o\'clock sharp.', 'leave', 'let', 'll'],
        // in (already inside) / into (moving or changing from outside to inside)
        ['My keys are ___ my backpack.', 'in', 'into', 'ii'],
        ['The frog jumped ___ the pond with a splash.', 'into', 'in', 'ii'],
        ['Fish live ___ the ocean.', 'in', 'into', 'ii'],
        ['The caterpillar turned ___ a butterfly.', 'into', 'in', 'ii'],
        ['Grandpa was sitting ___ his favorite chair.', 'in', 'into', 'ii'],
        ['The bike crashed ___ the fence.', 'into', 'in', 'ii'],
        ['There are twelve eggs ___ the carton.', 'in', 'into', 'ii'],
        ['The kids are playing ___ the backyard.', 'in', 'into', 'ii'],
        ['I bumped ___ my friend at the grocery store.', 'into', 'in', 'ii'],
        ['The snowman melted ___ a puddle.', 'into', 'in', 'ii'],
        ['The baby is asleep ___ her crib.', 'in', 'into', 'ii'],
        ['The magician changed the scarf ___ a dove.', 'into', 'in', 'ii'],
        ['A robin built a nest ___ the maple tree.', 'in', 'into', 'ii'],
    ];

    const MEANING = [
        // between (two) / among (a group of three or more)
        ['The secret stayed ___ the two best friends.', 'between', 'among', 'ba'],
        ['A deer was hiding ___ the trees.', 'among', 'between', 'ba'],
        ['The path runs ___ the barn and the pond.', 'between', 'among', 'ba'],
        ['You can choose ___ soccer and swimming.', 'between', 'among', 'ba'],
        ['There was a quarrel ___ the two brothers.', 'between', 'among', 'ba'],
        ['The teacher walked ___ her students, checking their work.', 'among', 'between', 'ba'],
        ['Our house is ___ the bakery and the bank.', 'between', 'among', 'ba'],
        ['I found my ring ___ the leaves in the yard.', 'among', 'between', 'ba'],
        ['There was great excitement ___ the fans in the stadium.', 'among', 'between', 'ba'],
        ['The kitten curled up ___ the two pillows.', 'between', 'among', 'ba'],
        ['Wildflowers grew ___ the tall grasses.', 'among', 'between', 'ba'],
        ['Saturday\'s game is ___ the Tigers and the Hawks.', 'between', 'among', 'ba'],
        ['Split the orange ___ you and me.', 'between', 'among', 'ba'],
        ['The museum is open ___ nine and five.', 'between', 'among', 'ba'],
        ['A lost penguin wandered ___ the crowd of seals.', 'among', 'between', 'ba'],
        ['Choose a number ___ one and ten.', 'between', 'among', 'ba'],
        ['Mosquitoes buzzed ___ the campers all night.', 'among', 'between', 'ba'],
        ['Is there a difference ___ a frog and a toad?', 'between', 'among', 'ba'],
        ['The cat squeezed ___ the fence and the shed.', 'between', 'among', 'ba'],
        // can (is able to) / may (is allowed to)
        ['___ I please be excused from the table?', 'may', 'can', 'cm'],
        ['___ you lift that heavy box all by yourself?', 'can', 'may', 'cm'],
        ['Cheetahs ___ run faster than any other land animal.', 'can', 'may', 'cm'],
        ['"You ___ go to recess now," said Ms. Ortiz.', 'may', 'can', 'cm'],
        ['My baby brother ___ count to twenty already.', 'can', 'may', 'cm'],
        ['Penguins cannot fly, but they ___ swim very well.', 'can', 'may', 'cm'],
        ['Mom, ___ Jamal stay for dinner tonight?', 'may', 'can', 'cm'],
        ['___ you speak any other languages?', 'can', 'may', 'cm'],
        ['___ I have another slice of pizza, please?', 'may', 'can', 'cm'],
        ['I ___ hold my breath for thirty seconds.', 'can', 'may', 'cm'],
        ['Excuse me, ___ I ask a question?', 'may', 'can', 'cm'],
        ['Our dog ___ open the gate with his nose.', 'can', 'may', 'cm'],
        ['If your parents sign the form, you ___ join the field trip.', 'may', 'can', 'cm'],
        ['Bats ___ find insects in total darkness.', 'can', 'may', 'cm'],
        ['Grandpa ___ whistle any song you name.', 'can', 'may', 'cm'],
        ['"___ I take your coat?" the host asked politely.', 'may', 'can', 'cm'],
        ['Ms. Park, ___ I use the computer when I finish my work?', 'may', 'can', 'cm'],
        // beside (next to) / besides (in addition to, other than)
        ['Come and sit ___ me on the bench.', 'beside', 'besides', 'bb'],
        ['___ soccer, Ana plays the piano and the drums.', 'besides', 'beside', 'bb'],
        ['The lamp is ___ the bed.', 'beside', 'besides', 'bb'],
        ['Who is coming to the party ___ Leo and Mia?', 'besides', 'beside', 'bb'],
        ['A tall oak tree stands ___ our house.', 'beside', 'besides', 'bb'],
        ['I like many fruits ___ apples.', 'besides', 'beside', 'bb'],
        ['The dog trotted ___ me all the way home.', 'beside', 'besides', 'bb'],
        ['Nobody ___ Grandma knows the secret recipe.', 'besides', 'beside', 'bb'],
        ['Lock your bike to the rack ___ the gym door.', 'beside', 'besides', 'bb'],
        ['What else do you need ___ glue and paper?', 'besides', 'beside', 'bb'],
        ['The duck swam ___ her ducklings.', 'beside', 'besides', 'bb'],
        ['___ being fun, swimming is great exercise.', 'besides', 'beside', 'bb'],
        ['Our cabin is right ___ the lake.', 'beside', 'besides', 'bb'],
        ['No one ___ you has a key to the shed.', 'besides', 'beside', 'bb'],
        ['I have two cousins ___ Rosa.', 'besides', 'beside', 'bb'],
    ];

    const ONETWO = [
        // already (before now) / all ready (completely ready)
        ['The bus has ___ left.', 'already', 'all ready', 'ar'],
        ['The campers were ___ for the hike.', 'all ready', 'already', 'ar'],
        ['I have ___ finished my homework.', 'already', 'all ready', 'ar'],
        ['The team was ___ when the whistle blew.', 'all ready', 'already', 'ar'],
        ['It is ___ dark outside, and it is only five o\'clock.', 'already', 'all ready', 'ar'],
        ['The cookies are wrapped and ___ for the bake sale.', 'all ready', 'already', 'ar'],
        ['We ___ saw that movie last week.', 'already', 'all ready', 'ar'],
        ['By noon, the tables were set and ___ for the guests.', 'all ready', 'already', 'ar'],
        ['Has the mail ___ come?', 'already', 'all ready', 'ar'],
        ['"Are we ___? Then let\'s go!" said Mom.', 'all ready', 'already', 'ar'],
        // altogether (completely, in all) / all together (in one group)
        ['Let\'s sing the last verse ___ this time.', 'all together', 'altogether', 'at'],
        ['The movie was ___ too long.', 'altogether', 'all together', 'at'],
        ['Put the crayons ___ in one box.', 'all together', 'altogether', 'at'],
        ['I am not ___ sure that answer is right.', 'altogether', 'all together', 'at'],
        ['Our whole family was ___ for the holidays.', 'all together', 'altogether', 'at'],
        ['The tickets cost forty dollars ___.', 'altogether', 'all together', 'at'],
        ['The puppies slept ___ in a furry heap.', 'all together', 'altogether', 'at'],
        ['The noise stopped ___ when the teacher walked in.', 'altogether', 'all together', 'at'],
        // everyday (adjective: ordinary) / every day (each day)
        ['I walk to school ___.', 'every day', 'everyday', 'ed'],
        ['These are my ___ shoes, not my party shoes.', 'everyday', 'every day', 'ed'],
        ['Brushing your teeth is an ___ habit.', 'everyday', 'every day', 'ed'],
        ['We practice piano ___ after dinner.', 'every day', 'everyday', 'ed'],
        ['It rained ___ of our vacation.', 'every day', 'everyday', 'ed'],
        ['Washing dishes is an ___ chore at our house.', 'everyday', 'every day', 'ed'],
        ['Grandpa reads the newspaper ___.', 'every day', 'everyday', 'ed'],
        ['Our dog needs a long walk ___.', 'every day', 'everyday', 'ed'],
        ['Spilled milk is an ___ problem in a house with a toddler.', 'everyday', 'every day', 'ed'],
        // maybe (perhaps) / may be (might be)
        ['___ we can go to the beach tomorrow.', 'maybe', 'may be', 'mb'],
        ['The store ___ closed on Sunday.', 'may be', 'maybe', 'mb'],
        ['It ___ too late to buy tickets.', 'may be', 'maybe', 'mb'],
        ['___ the cat is hiding under the bed.', 'maybe', 'may be', 'mb'],
        ['This ___ the best pizza I have ever tasted!', 'may be', 'maybe', 'mb'],
        ['"___," said Dad, "if you finish your chores first."', 'maybe', 'may be', 'mb'],
        ['Your answer ___ right, but check it again.', 'may be', 'maybe', 'mb'],
        ['___ next year I will try out for the team.', 'maybe', 'may be', 'mb'],
        ['There ___ a spelling test on Friday.', 'may be', 'maybe', 'mb'],
        // anyway (no matter what) / any way (any method or path)
        ['It was raining, but we played outside ___.', 'anyway', 'any way', 'aw'],
        ['Is there ___ to fix this broken kite?', 'any way', 'anyway', 'aw'],
        ['I didn\'t like the soup, but I ate it ___.', 'anyway', 'any way', 'aw'],
        ['Can I help you in ___?', 'any way', 'anyway', 'aw'],
        ['The test was hard, but she passed it ___.', 'anyway', 'any way', 'aw'],
        ['We could not find ___ across the flooded river.', 'any way', 'anyway', 'aw'],
        ['Mom said I could decorate my room ___ I like.', 'any way', 'anyway', 'aw'],
        ['Nobody asked me to help, but I did ___.', 'anyway', 'any way', 'aw'],
        // everyone (all the people) / every one (each single one)
        ['___ in my class likes recess.', 'everyone', 'every one', 'eo'],
        ['___ of these apples has a worm in it!', 'every one', 'everyone', 'eo'],
        ['Did ___ get a ticket?', 'everyone', 'every one', 'eo'],
        ['I have read ___ of her books.', 'every one', 'everyone', 'eo'],
        ['___ cheered when the team scored.', 'everyone', 'every one', 'eo'],
        ['The baker sold ___ of the muffins by noon.', 'every one', 'everyone', 'eo'],
        ['Thank you, ___, for coming tonight!', 'everyone', 'every one', 'eo'],
        ['___ of the eggs in the carton cracked.', 'every one', 'everyone', 'eo'],
    ];

    // who (does the action: he) / whom (receives the action: him)
    const WHO = [
        ['___ ate the last cookie?', 'who', 'he ate it'],
        ['___ is your best friend?', 'who', 'he is my best friend'],
        ['The girl ___ won the race is my cousin.', 'who', 'she won the race'],
        ['___ knocked on the door?', 'who', 'he knocked'],
        ['Do you know ___ painted this picture?', 'who', 'she painted it'],
        ['The firefighter ___ saved the kitten got a medal.', 'who', 'he saved the kitten'],
        ['___ will be our new teacher?', 'who', 'she will be our teacher'],
        ['I wonder ___ left this note on my desk.', 'who', 'he left it'],
        ['The man ___ fixed our sink was very kind.', 'who', 'he fixed our sink'],
        ['___ wants to go first?', 'who', 'she wants to go first'],
        ['Kids ___ read every day learn many new words.', 'who', 'they read every day'],
        ['Tell me ___ is coming to the sleepover.', 'who', 'she is coming'],
        ['___ taught you to play the violin?', 'who', 'he taught me'],
        ['The author ___ wrote this book lives in Ohio.', 'who', 'she wrote this book'],
        ['We need someone ___ can drive the van.', 'who', 'he can drive the van'],
        ['___ do you think will win the game?', 'who', 'I think he will win'],
        ['The lifeguard ___ watches the pool blew her whistle.', 'who', 'she watches the pool'],
        ['___ has seen my blue sweater?', 'who', 'she has seen it'],
        ['Anyone ___ finishes early may read quietly.', 'who', 'he finishes early'],
        ['___ did you invite to the party?', 'whom', 'you invited him'],
        ['To ___ should I give this letter?', 'whom', 'give it to her'],
        ['The coach ___ we thanked smiled at us.', 'whom', 'we thanked him'],
        ['___ did you see at the zoo?', 'whom', 'you saw him'],
        ['With ___ are you going to the fair?', 'whom', 'with her'],
        ['The boy ___ I met at camp sent me a postcard.', 'whom', 'I met him'],
        ['___ should we ask for directions?', 'whom', 'we should ask her'],
        ['For ___ is this present?', 'whom', 'for him'],
        ['The neighbor ___ we helped baked us a pie.', 'whom', 'we helped her'],
        ['___ did the class choose as captain?', 'whom', 'the class chose him'],
        ['From ___ did you get that cool hat?', 'whom', 'from her'],
        ['The singer ___ everyone loves is coming to town.', 'whom', 'everyone loves her'],
        ['I know the girl about ___ you are talking.', 'whom', 'about her'],
        ['___ will you call first?', 'whom', 'you will call him'],
        ['The doctor ___ we visited gave me a sticker.', 'whom', 'we visited her'],
        ['To ___ did you send the invitation?', 'whom', 'to him'],
        ['___ did Grandma hug first?', 'whom', 'Grandma hugged him'],
        ['The pen pal to ___ I write lives in Japan.', 'whom', 'I write to her'],
        ['By ___ was this poem written?', 'whom', 'by him'],
        ['___ are you waiting for?', 'whom', 'you are waiting for him'],
    ];

    // Hints and reasons for each pair.
    const HINT = {
        bt: 'Where is the speaker? <i>Bring</i> = toward the speaker (here). <i>Take</i> = away to another place (there).',
        tl: 'Who gives the knowledge, and who gets it? The giver teaches; the getter learns.',
        lb: 'Who owns the thing? The owner lends it out; the other person borrows it.',
        ll: 'Does the word mean "allow" or "go away / let it stay as it is"?',
        ii: 'Is the thing already inside, or is it moving or changing from one place or form into another?',
        ba: 'How many things: exactly two, or a whole group?',
        cm: 'Is it about being <b>able</b> to do something, or about getting <b>permission</b>?',
        bb: 'Does the word mean "next to" or "in addition to / other than"?',
        ar: '<i>Already</i> = before now. <i>All ready</i> = completely ready. Which meaning fits?',
        at: '<i>Altogether</i> = completely or in all. <i>All together</i> = everyone or everything in one group.',
        ed: 'Can you say "each day" in the blank? Or does the word describe a noun, like "ordinary"?',
        mb: 'Does the blank mean "perhaps," or is it the verb "might be"?',
        aw: '<i>Anyway</i> = no matter what. <i>Any way</i> = any method or path.',
        eo: '<i>Everyone</i> = all the people. <i>Every one</i> = each single one (often followed by <i>of</i>).',
    };
    const BASE = {
        bring: 'bring', take: 'take', teach: 'teach', taught: 'teach', teaches: 'teach', teaching: 'teach',
        learn: 'learn', learned: 'learn', learns: 'learn', learning: 'learn', lend: 'lend', lent: 'lend', lends: 'lend',
        borrow: 'borrow', borrowed: 'borrow', borrows: 'borrow', let: 'let', leave: 'leave', left: 'leave', in: 'in', into: 'into',
        between: 'between', among: 'among', can: 'can', may: 'may', beside: 'beside', besides: 'besides',
        already: 'already', 'all ready': 'all ready', altogether: 'altogether', 'all together': 'all together',
        everyday: 'everyday', 'every day': 'every day', maybe: 'maybe', 'may be': 'may be', anyway: 'anyway', 'any way': 'any way',
        everyone: 'everyone', 'every one': 'every one',
    };
    const WHY = {
        bring: 'The thing moves <b>toward the speaker</b> (here), so the word is <b>bring</b>',
        take: 'The thing moves <b>away</b> from the speaker to another place (there), so the word is <b>take</b>',
        teach: 'This person <b>gives</b> the knowledge, so the word is a form of <b>teach</b>',
        learn: 'This person or animal <b>gets</b> the knowledge, so the word is a form of <b>learn</b>',
        lend: 'The <b>owner</b> gives the thing out for a while, so the word is a form of <b>lend</b>',
        borrow: 'The person <b>gets</b> something that belongs to someone else, so the word is a form of <b>borrow</b>',
        let: 'It means <b>allow</b>, so the word is <b>let</b>',
        leave: 'It means <b>go away</b> or <b>let something stay where it is</b>, so the word is a form of <b>leave</b>',
        in: 'The thing is <b>already inside</b> (no movement inward), so the word is <b>in</b>',
        into: 'Something <b>moves or changes</b> from outside to inside, or from one form to another, so the word is <b>into</b>',
        between: 'There are exactly <b>two</b> things (or two points), so the word is <b>between</b>',
        among: 'It is a <b>group</b> of three or more, so the word is <b>among</b>',
        can: 'It is about being <b>able</b> to do something, so the word is <b>can</b>',
        may: 'It is about <b>permission</b> (being allowed), so the word is <b>may</b>',
        beside: 'It means <b>next to</b>, so the word is <b>beside</b>',
        besides: 'It means <b>in addition to</b> or <b>other than</b>, so the word is <b>besides</b>',
        already: '<b>already</b> means "before now" or "so soon"',
        'all ready': '<b>all ready</b> means "completely ready" (you could take out <i>all</i> and say "ready")',
        altogether: '<b>altogether</b> means "completely" or "in all"',
        'all together': '<b>all together</b> means "everyone or everything in one group"',
        everyday: '<b>everyday</b> (one word) is an adjective that means "ordinary" and comes before a noun',
        'every day': '<b>every day</b> (two words) means "each day" — and "each day" fits here',
        maybe: '<b>maybe</b> (one word) means "perhaps"',
        'may be': '<b>may be</b> (two words) is a verb that means "might be"',
        anyway: '<b>anyway</b> means "no matter what" or "anyhow"',
        'any way': '<b>any way</b> means "any method" or "any path"',
        everyone: '<b>everyone</b> means "all the people"',
        'every one': '<b>every one</b> means "each single one" (it is followed by <i>of</i> or points to things)',
    };
    const whyOf = w => WHY[BASE[w.toLowerCase()]] || '';
    const capFirst = (s, w) => (s.startsWith('___') || /^"___/.test(s)) ? LA.cap(w) : w;
    const fill = (s, w) => s.replace('___', capFirst(s, w));
    const blankIn = s => s.replace('___', LA.blank);
    const topicOf = s => 's-' + s.slice(0, 32);

    // ── Count or amount ──
    // [noun as it appears after "of", short place or time phrase]
    const COUNT = [
        ['coins', 'in the jar'], ['students', 'in the gym'], ['mistakes', 'on my test'], ['pages', 'in this book'], ['cars', 'on the highway'],
        ['stars', 'in the sky'], ['visitors', 'at the zoo'], ['cookies', 'on the plate'], ['questions', 'on the quiz'], ['apples', 'in the basket'],
        ['players', 'on the field'], ['birds', 'at the feeder'], ['pencils', 'in the box'], ['chairs', 'in the hall'], ['raindrops', 'on the window'],
        ['steps', 'to the top'], ['songs', 'on the playlist'], ['trees', 'in the park'], ['guests', 'at the party'], ['sandwiches', 'on the tray'],
        ['shells', 'in the bucket'], ['miles', 'to Grandma\'s house'], ['goals', 'in the game'], ['books', 'on the shelf'], ['ants', 'on the picnic blanket'],
        ['dishes', 'in the sink'], ['puzzles', 'in the closet'], ['tickets', 'for the show'],
    ];
    const AMOUNT = [
        ['water', 'in the pool'], ['sand', 'on the beach'], ['snow', 'on the roof'], ['rain', 'last night'], ['time', 'left'],
        ['money', 'in my bank'], ['homework', 'for tonight'], ['traffic', 'on the bridge'], ['noise', 'in the hall'], ['sugar', 'in this cake'],
        ['flour', 'in the bag'], ['furniture', 'in the room'], ['luggage', 'on the cart'], ['information', 'in the report'], ['advice', 'from Grandma'],
        ['juice', 'in the jug'], ['rice', 'in the pot'], ['soup', 'in the bowl'], ['paint', 'on the floor'], ['trash', 'in the park'],
        ['mud', 'on my boots'], ['air', 'in the tire'], ['milk', 'in the fridge'], ['space', 'in the closet'], ['cereal', 'in the box'],
        ['laundry', 'in the basket'], ['popcorn', 'in the bowl'], ['garbage', 'in the can'],
    ];

    // ── rise (by itself, no object) / raise (to something) ──
    // [sentence, right form, wrong form, object or null, subject that rises]
    const RISE = [
        ['The sun ___ at six o\'clock this morning.', 'rose', 'raised', null, 'the sun'],
        ['Please ___ your hand before you speak.', 'raise', 'rise', 'your hand'],
        ['Smoke ___ from the chimney every winter evening.', 'rises', 'raises', null, 'smoke'],
        ['The bread dough has ___ in the warm kitchen.', 'risen', 'raised', null, 'the dough'],
        ['The scouts ___ the flag at the start of the game.', 'raised', 'rose', 'the flag'],
        ['Grandpa ___ chickens on his farm.', 'raises', 'rises', 'chickens'],
        ['The hot-air balloon slowly ___ above the trees.', 'rose', 'raised', null, 'the balloon'],
        ['Our class ___ two hundred dollars for the animal shelter.', 'raised', 'rose', 'two hundred dollars'],
        ['The moon has ___ over the hills.', 'risen', 'raised', null, 'the moon'],
        ['Steam ___ from my cup of cocoa.', 'rose', 'raised', null, 'steam'],
        ['Can you ___ the window a little?', 'raise', 'rise', 'the window'],
        ['The river ___ after three days of heavy rain.', 'rose', 'raised', null, 'the river'],
        ['The teacher ___ her voice so the back row could hear.', 'raised', 'rose', 'her voice'],
        ['Everyone ___ from their seats when the judge entered.', 'rose', 'raised', null, 'everyone'],
        ['The sailors ___ the sails and left the harbor.', 'raised', 'rose', 'the sails'],
        ['The temperature has ___ ten degrees since breakfast.', 'risen', 'raised', null, 'the temperature'],
        ['Bubbles ___ to the top of the fish tank.', 'rise', 'raise', null, 'the bubbles'],
        ['The curtain ___, and the play began.', 'rose', 'raised', null, 'the curtain'],
        ['Ella ___ a good question about the moon.', 'raised', 'rose', 'a good question'],
        ['The tide ___ twice a day.', 'rises', 'raises', null, 'the tide'],
        ['Farmers in the valley ___ sheep and goats.', 'raise', 'rise', 'sheep and goats'],
        ['The kite ___ higher and higher in the wind.', 'rose', 'raised', null, 'the kite'],
        ['The crane will ___ the steel beam to the roof.', 'raise', 'rise', 'the steel beam'],
        ['The bread will ___ if you leave it near the oven.', 'rise', 'raise', null, 'the bread'],
        ['The puppy ___ its ears when it heard the bell.', 'raised', 'rose', 'its ears'],
        ['My aunt has ___ three children and two goats.', 'raised', 'risen', 'three children and two goats'],
        ['The full moon is ___ over the lake.', 'rising', 'raising', null, 'the moon'],
        ['Mom is ___ the blinds to let in the sun.', 'raising', 'rising', 'the blinds'],
        ['The rocket ___ into the sky with a roar.', 'rose', 'raised', null, 'the rocket'],
        ['Who ___ the question about dinosaurs?', 'raised', 'rose', 'the question'],
        ['The water in the pool has ___ almost to the top.', 'risen', 'raised', null, 'the water'],
        ['The neighbors ___ the new barn in just one day.', 'raised', 'rose', 'the new barn'],
        ['Early birds ___ before the sun.', 'rise', 'raise', null, 'the birds'],
        ['The store has ___ the price of milk again.', 'raised', 'risen', 'the price of milk'],
        ['The price of milk has ___ again.', 'risen', 'raised', null, 'the price'],
        ['Mist was ___ from the pond at dawn.', 'rising', 'raising', null, 'the mist'],
    ];
    // Typed answers: sentences without a clear time clue accept the present and the past.
    const RISE_ALT = {
        'Smoke': ['rises', 'rose'], 'Steam': ['rose', 'rises'], 'Bubbles': ['rise', 'rose'], 'The tide': ['rises', 'rose'],
        'Grandpa': ['raises', 'raised'], 'Our class': ['raised', 'raises'], 'The hot-air': ['rose', 'rises'], 'Ella': ['raised', 'raises'],
        'Farmers': ['raise', 'raised'], 'The kite': ['rose', 'rises'], 'The rocket': ['rose', 'rises'], 'Who': ['raised', 'raises'],
        'Early birds': ['rise', 'rose'], 'The river': ['rose', 'rises'], 'The scouts': ['raised', 'raise'], 'The neighbors': ['raised', 'raise'],
    };
    const riseAlt = s => { const k = Object.keys(RISE_ALT).find(x => s.startsWith(x + ' ')); return k ? RISE_ALT[k] : null; };
    const RISE_BASE = { rose: 'rise', rise: 'rise', rises: 'rise', risen: 'rise', rising: 'rise', raised: 'raise', raise: 'raise', raises: 'raise', raising: 'raise' };

    // ── Expressions to replace: [sentence with the bold part, standard words, accepted answers, reason] ──
    const EXPR = [
        ['We <b>ain\'t</b> ready yet.', 'aren\'t', ['aren\'t', 'are not'], '<i>Ain\'t</i> is not used in school writing. With <i>we</i>, use <b>aren\'t</b> (are not).'],
        ['That <b>ain\'t</b> my backpack.', 'isn\'t', ['isn\'t', 'is not'], '<i>Ain\'t</i> is not used in school writing. With <i>that</i>, use <b>isn\'t</b> (is not).'],
        ['I <b>ain\'t</b> hungry right now.', 'am not', ['am not'], '<i>Ain\'t</i> is not used in school writing. With <i>I</i>, use <b>am not</b> (or rewrite as "I\'m not").'],
        ['She <b>ain\'t</b> seen the new movie.', 'hasn\'t', ['hasn\'t', 'has not'], 'Here <i>ain\'t</i> stands for <b>hasn\'t</b> (has not seen).'],
        ['They <b>ain\'t</b> finished the puzzle.', 'haven\'t', ['haven\'t', 'have not'], 'Here <i>ain\'t</i> stands for <b>haven\'t</b> (have not finished).'],
        ['The weather <b>ain\'t</b> very nice today.', 'isn\'t', ['isn\'t', 'is not'], 'With one thing (the weather), use <b>isn\'t</b> (is not).'],
        ['I looked everywhere, but my sock was <b>nowheres</b> to be found.', 'nowhere', ['nowhere'], 'There is no s: <b>nowhere</b>.'],
        ['It was cold, but we went swimming <b>anyways</b>.', 'anyway', ['anyway'], 'There is no s: <b>anyway</b>.'],
        ['My keys must be <b>somewheres</b> in this room.', 'somewhere', ['somewhere'], 'There is no s: <b>somewhere</b>.'],
        ['Is there a pencil sharpener <b>anywheres</b>?', 'anywhere', ['anywhere'], 'There is no s: <b>anywhere</b>.'],
        ['Hand me <b>this here</b> hammer.', 'this', ['this'], '<i>This</i> already points to something near. Drop <i>here</i>: <b>this hammer</b>.'],
        ['<b>That there</b> dog belongs to Mr. Lopez.', 'That', ['that'], '<i>That</i> already points to something far away. Drop <i>there</i>: <b>That dog</b>.'],
        ['<b>This here</b> puzzle is really hard.', 'This', ['this'], 'Drop <i>here</i>: <b>This puzzle</b>.'],
        ['Put <b>them</b> books back on the shelf.', 'those', ['those'], '<i>Them</i> is a pronoun; it never comes right before a noun. Use <b>those books</b>.'],
        ['Did you see <b>them</b> geese flying south?', 'those', ['those'], 'Use <b>those</b> before a noun: <b>those geese</b>.'],
        ['<b>Them</b> are my new sneakers.', 'Those', ['those'], 'To point at things, use <b>Those</b>: "Those are my new sneakers."'],
        ['I will <b>try and</b> finish my project tonight.', 'try to', ['try to'], 'You try <b>to</b> do something: <b>try to finish</b>.'],
        ['Please <b>try and</b> be on time tomorrow.', 'try to', ['try to'], 'You try <b>to</b> do something: <b>try to be</b>.'],
        ['The cat jumped <b>off of</b> the counter.', 'off', ['off'], '<i>Of</i> is extra. Write <b>off the counter</b>.'],
        ['Take your feet <b>off of</b> the table, please.', 'off', ['off'], '<i>Of</i> is extra. Write <b>off the table</b>.'],
        ['<b>Where is my jacket at?</b>', 'Where is my jacket?', ['where is my jacket'], '<i>Where</i> already asks about a place, so <i>at</i> is extra.'],
        ['<b>Where did you put the tape at?</b>', 'Where did you put the tape?', ['where did you put the tape'], '<i>Where</i> already asks about a place, so <i>at</i> is extra.'],
        ['You <b>had ought</b> to wear a helmet.', 'ought', ['ought', 'should'], '<i>Had ought</i> is not standard. Write <b>ought</b> (or <b>should</b>).'],
        ['We <b>hadn\'t ought</b> to stay up so late.', 'ought not', ['ought not', 'should not', 'shouldn\'t'], '<i>Hadn\'t ought</i> is not standard. Write <b>ought not</b> (or <b>should not</b>).'],
        ['I <b>use to</b> live in Texas.', 'used to', ['used to'], 'For something in the past, write <b>used to</b> — the d is easy to miss when you say it.'],
        ['We are <b>suppose to</b> be home by six.', 'supposed to', ['supposed to'], 'Write <b>supposed to</b> — the d is hard to hear, but it is there.'],
        ['He <b>use to</b> be afraid of the dark.', 'used to', ['used to'], 'For something in the past, write <b>used to</b>.'],
        ['You were <b>suppose to</b> call me!', 'supposed to', ['supposed to'], 'Write <b>supposed to</b>, with a d.'],
        ['<b>How come you left so early?</b>', 'Why did you leave so early?', ['why did you leave so early'], 'In school writing, ask with <b>why</b>: "Why did you leave so early?"'],
        ['<b>How come the sky is blue?</b>', 'Why is the sky blue?', ['why is the sky blue'], 'In school writing, ask with <b>why</b>: "Why is the sky blue?"'],
        ['The pizza was <b>real</b> good.', 'really', ['really', 'very'], '<i>Real</i> is an adjective (a real diamond). To mean "very," write <b>really</b> or <b>very</b>.'],
        ['She plays the trumpet <b>real</b> well.', 'really', ['really', 'very'], 'To mean "very," write <b>really</b> or <b>very</b>.'],
        ['I\'m <b>gonna</b> visit my aunt this weekend.', 'going to', ['going to'], '<i>Gonna</i> is how it sounds in fast talk. Write <b>going to</b>.'],
        ['It\'s <b>gonna</b> rain this afternoon.', 'going to', ['going to'], 'Write <b>going to</b>.'],
        ['We <b>gotta</b> leave right now.', 'have to', ['have to', 'have got to', 'must', 'need to'], '<i>Gotta</i> is fast talk. Write <b>have to</b> (or <b>must</b>).'],
        ['Do you <b>wanna</b> play tag?', 'want to', ['want to'], '<i>Wanna</i> is fast talk. Write <b>want to</b>.'],
        ['I <b>wanna</b> learn the guitar.', 'want to', ['want to'], 'Write <b>want to</b>.'],
        ['<b>Lemme</b> see your drawing!', 'Let me', ['let me'], '<i>Lemme</i> is fast talk. Write <b>Let me</b>.'],
        ['I <b>dunno</b> where the scissors are.', 'don\'t know', ['don\'t know', 'do not know'], '<i>Dunno</i> is fast talk. Write <b>don\'t know</b>.'],
        ['<b>Being that</b> it was raining, we stayed inside.', 'Because', ['because', 'since'], '<i>Being that</i> is not standard. Write <b>Because</b> (or <b>Since</b>).'],
        ['The game was canceled <b>on account of</b> the storm.', 'because of', ['because of'], 'In school writing, <b>because of</b> is clearer than <i>on account of</i>.'],
        ['<b>On account of</b> the snow, school was closed.', 'Because of', ['because of'], 'Write <b>Because of</b>.'],
        ['The reason I was late <b>is because</b> the bus broke down.', 'is that', ['is that'], '<i>Reason</i> and <i>because</i> say the same thing twice. Write <b>the reason … is that</b>.'],
        ['The reason we won <b>is because</b> we practiced every day.', 'is that', ['is that'], 'Write <b>the reason … is that</b> — not "is because."'],
        ['<b>Irregardless</b> of the weather, the parade will go on.', 'Regardless', ['regardless'], '<i>Irregardless</i> is not standard. The word is <b>regardless</b>.'],
        ['We will finish the game, <b>irregardless</b> of the time.', 'regardless', ['regardless'], 'The standard word is <b>regardless</b>.'],
        ['<b>My brother he</b> plays the drums.', 'My brother', ['my brother'], 'The sentence names the subject twice. Drop <i>he</i>: <b>My brother plays</b>.'],
        ['<b>The coach she</b> blew the whistle.', 'The coach', ['the coach'], 'Drop the extra <i>she</i>: <b>The coach blew</b>.'],
        ['<b>Our teacher he</b> read us a poem.', 'Our teacher', ['our teacher'], 'Drop the extra <i>he</i>: <b>Our teacher read</b>.'],
        ['Dad <b>brung</b> us some snacks.', 'brought', ['brought'], 'The past of <i>bring</i> is <b>brought</b>. "Brung" is not standard.'],
        ['Who <b>drug</b> this muddy blanket inside?', 'dragged', ['dragged'], 'The past of <i>drag</i> is <b>dragged</b>.'],
        ['Who <b>busted</b> the window?', 'broke', ['broke'], '<i>Busted</i> is slang. Write <b>broke</b>.'],
        ['It\'s <b>alright</b> to ask for help.', 'all right', ['all right'], 'In school writing, <b>all right</b> is two words, like <i>all wrong</i>.'],
        ['Are you feeling <b>alright</b>?', 'all right', ['all right'], 'In school writing, <b>all right</b> is two words.'],
    ];

    // ── Scenes: who lends, who learns, who lets ──
    const NAMES = ['Ana', 'Ben', 'Kai', 'Lucy', 'Omar', 'Priya', 'Mateo', 'Zoe', 'Jamal', 'Mei', 'Leo', 'Nora', 'Sam', 'Ava', 'Diego', 'Hana'];
    const THINGS = ['umbrella', 'calculator', 'flashlight', 'ruler', 'sleeping bag', 'soccer ball', 'jump rope', 'library card', 'pair of goggles', 'scooter', 'paintbrush', 'headlamp'];
    const SKILLS = ['juggle', 'knit a scarf', 'do a cartwheel', 'play the ukulele', 'fold a paper crane', 'whistle', 'make pancakes', 'ride a skateboard', 'swim the backstroke', 'speak a little Korean', 'draw a horse', 'tie a square knot'];
    const ACTS = ['stay up until nine', 'feed the goldfish', 'pick the music', 'ride in the front seat', 'paint the fence', 'carry the birthday cake', 'use the new paints', 'sleep in the tent'];
    const GAMES = ['board game', 'puzzle', 'card game', 'chess set', 'robot kit', 'guitar'];
    const GIFTS = [['cookies', 'cookie'], ['tomatoes', 'tomato'], ['muffins', 'muffin'], ['flowers', 'flower'], ['library books', 'book'], ['oranges', 'orange']];
    const an = w => LA.an(w) + ' ' + w;

    // ── Formal and informal ──
    const SITUATIONS = [
        ['You are writing to the principal to ask for a longer recess.', 'Could our class please have a longer recess on Fridays?', ['Can we get, like, more recess or what?', 'Gimme more recess, okay?']],
        ['You are thanking a museum guide in a letter.', 'Thank you for showing our class the dinosaur hall.', ['Thanks a bunch for the dino stuff — it was awesome!', 'The dino tour was super cool, thx!']],
        ['You are writing to the mayor about a broken swing in the park.', 'The swing at Elm Park has been broken for two weeks.', ['The swing at the park is totally busted.', 'Yo, somebody wrecked the swing again.']],
        ['You are telling your teacher in a note why you were absent.', 'I was absent on Monday because I had a fever.', ['I was out Monday, I was super sick lol.', 'Monday? Nah, I was sick.']],
        ['You are writing a report about frogs.', 'Frogs can breathe through their skin.', ['Frogs are kinda weird — they breathe through their skin!', 'Did ya know frogs breathe through their skin? Crazy!']],
        ['You are writing to a librarian to ask about a book.', 'Do you have any books about the solar system?', ['Got any space books?', 'Any good space books in there or nah?']],
        ['You are writing to a coach to say you cannot come to practice.', 'I am sorry, but I cannot come to practice on Thursday.', ['Can\'t make it Thursday, sorry!', 'Gonna skip Thursday, k?']],
        ['You are writing to a store manager about a broken toy.', 'The toy car I bought on Saturday stopped working after one day.', ['This toy car is junk — it died after a day!', 'Ugh, the car I got is busted already.']],
        ['You are introducing a speaker at a school assembly.', 'Please welcome Dr. Lin, who studies ocean animals.', ['Hey everybody, here\'s Dr. Lin, she\'s into fish and stuff.', 'Give it up for Dr. Lin, y\'all!']],
        ['You are writing to a newspaper about litter at the beach.', 'Visitors should take their trash with them when they leave the beach.', ['People gotta stop trashing the beach!', 'The beach is gross \'cause of all the junk people leave.']],
        ['You are writing to a famous author.', 'I enjoyed your book about the lost dragon very much.', ['Your dragon book was sooo good!!!', 'Dude, the dragon book rocks.']],
        ['You are asking a neighbor in a note to water your plants.', 'Would you be willing to water our plants while we are away?', ['Can ya water our plants? Thx!', 'Plants need water while we\'re gone, ok?']],
        ['You are writing a science lab report.', 'The ice melted in twelve minutes.', ['The ice melted super fast, like twelve minutes.', 'Whoa, the ice was gone in twelve minutes!']],
        ['You are declining an invitation in a letter to your aunt.', 'Thank you for the invitation, but I will be at camp that week.', ['Nah, can\'t come, I\'m at camp.', 'Camp that week, so no go.']],
        ['You are reporting to the principal that a window is cracked.', 'The window in Room 12 has a large crack.', ['The window in Room 12 is all messed up.', 'Somebody cracked the window in 12, just saying.']],
        ['You are asking your teacher, in an email, if you may join the chess club.', 'May I join the chess club this year?', ['Can I get in on chess club?', 'Chess club — can I do it?']],
        ['You are writing a book report.', 'The main character learns to be brave.', ['The main kid figures out how to not be such a scaredy-cat.', 'Basically the kid gets brave and stuff.']],
        ['You are writing to a zookeeper to ask a question.', 'How much food does an elephant eat each day?', ['How much grub do elephants chow down on?', 'Elephants eat a ton, right?']],
        ['You are writing to thank a bus driver at the end of the year.', 'Thank you for driving us safely to school all year.', ['Thanks for the rides, you rock!', 'Bus was great, thx!']],
        ['You are writing a speech for student council.', 'If I am elected, I will work to add a recycling bin to every classroom.', ['Vote for me, I\'m gonna get us recycling bins!', 'Pick me \'cause recycling is cool.']],
    ];
    const CLASSIFY_F = [
        'Thank you for visiting our classroom on Tuesday.', 'Please let me know if you have any questions.', 'The experiment shows that plants need sunlight.',
        'I am writing to ask about your summer reading program.', 'Our class would like to invite you to our spring concert.', 'The bridge was built in 1932.',
        'I would appreciate your help with this problem.', 'Sincerely, Maya Torres', 'Could you please send me more information?',
        'Honeybees communicate by dancing.', 'We are grateful for your kind donation.', 'I respectfully disagree with the new rule.',
        'The meeting will begin at four o\'clock.', 'Dear Mr. Okafor,', 'I hope you will consider my request.',
        'The library will be closed on Monday for repairs.', 'In conclusion, recycling helps protect our planet.', 'May I please have permission to leave early?',
    ];
    const CLASSIFY_I = [
        'Wanna come over and hang out?', 'That movie was sooo awesome!', 'Gonna grab a snack, brb.', 'Hey, what\'s up?',
        'No way, that\'s crazy!', 'Gimme a sec.', 'That test was a piece of cake.', 'Ugh, I\'m beat.', 'Cool, see ya later!',
        'Dude, check this out!', 'I dunno where my shoes went.', 'Yeah, totally.', 'We gotta hurry up!', 'Thx for the snacks!',
        'This pizza is legit amazing.', 'Can\'t wait, it\'s gonna be epic!', 'Nope, not happening.', 'Wassup, guys?',
    ];

    // ── Rewrite in standard English: [wrong, right, alternatives, fixes] ──
    const REWRITE = [
        ['Can you learn me how to whistle?', 'Can you teach me how to whistle?', ['Can you teach me to whistle?'], ['learn → teach']],
        ['Leave me help you with that heavy box.', 'Let me help you with that heavy box.', [], ['Leave → Let']],
        ['The sun raises at six and sets at eight.', 'The sun rises at six and sets at eight.', [], ['raises → rises (the sun rises by itself)']],
        ['There was a quarrel among the two puppies.', 'There was a quarrel between the two puppies.', [], ['among → between (two puppies)']],
        ['May I lend your pencil?', 'May I borrow your pencil?', [], ['lend → borrow']],
        ['I\'m already to go, but my sister ain\'t.', 'I\'m all ready to go, but my sister isn\'t.', ['I\'m all ready to go, but my sister is not.', 'I am all ready to go, but my sister isn\'t.', 'I am all ready to go, but my sister is not.'], ['already → all ready', 'ain\'t → isn\'t']],
        ['Can I borrow your markers? I will try and be careful.', 'May I borrow your markers? I will try to be careful.', [], ['Can → May (asking permission)', 'try and → try to']],
        ['The cat jumped off of the shelf and in the laundry basket.', 'The cat jumped off the shelf and into the laundry basket.', [], ['off of → off', 'in → into (movement)']],
        ['A large amount of people came to the fair.', 'A large number of people came to the fair.', [], ['amount → number (people can be counted)']],
        ['How much cookies did you bake?', 'How many cookies did you bake?', [], ['much → many (cookies can be counted)']],
        ['I walk my dog everyday after school.', 'I walk my dog every day after school.', [], ['everyday → every day (each day)']],
        ['It maybe too cold to swim today.', 'It may be too cold to swim today.', [], ['maybe → may be (a verb: might be)']],
        ['Who did you give the note to? Whom wrote it?', 'Whom did you give the note to? Who wrote it?', ['To whom did you give the note? Who wrote it?'], ['Who → Whom (you gave it to him)', 'Whom → Who (he wrote it)']],
        ['Me and Jo ain\'t going nowheres.', 'Jo and I aren\'t going anywhere.', ['Jo and I are not going anywhere.', 'Jo and I are going nowhere.'], ['Me and Jo → Jo and I', 'ain\'t → aren\'t', 'nowheres → anywhere (only one negative)']],
        ['Bring this library book to Mr. Diaz when you go upstairs.', 'Take this library book to Mr. Diaz when you go upstairs.', [], ['Bring → Take (it goes away from the speaker)']],
        ['Mom learned us a new card game, and we played it anyways.', 'Mom taught us a new card game, and we played it anyway.', [], ['learned → taught', 'anyways → anyway']],
        ['Can you lend me your bike? I use to have one.', 'Can you lend me your bike? I used to have one.', ['Will you lend me your bike? I used to have one.', 'Could you lend me your bike? I used to have one.'], ['use to → used to']],
        ['The price of tickets has raised, so we are suppose to pay more.', 'The price of tickets has risen, so we are supposed to pay more.', [], ['raised → risen (prices rise by themselves)', 'suppose → supposed']],
        ['Please rise the flag before the game starts.', 'Please raise the flag before the game starts.', [], ['rise → raise (someone raises the flag)']],
        ['Leave the dog come inside because it\'s gonna rain.', 'Let the dog come inside because it\'s going to rain.', ['Let the dog come inside because it is going to rain.'], ['Leave → Let', 'gonna → going to']],
        ['My sister she borrowed me her skates.', 'My sister lent me her skates.', [], ['My sister she → My sister', 'borrowed → lent (she owns the skates)']],
        ['Besides the window sat a big orange cat.', 'Beside the window sat a big orange cat.', [], ['Besides → Beside (next to)']],
        ['The reason I\'m tired is because I stayed up real late.', 'The reason I\'m tired is that I stayed up really late.', ['The reason I\'m tired is that I stayed up very late.', 'The reason I am tired is that I stayed up really late.', 'The reason I am tired is that I stayed up very late.'], ['is because → is that', 'real → really']],
        ['Put them dishes in the sink and take the trash off of the counter.', 'Put those dishes in the sink and take the trash off the counter.', [], ['them → those', 'off of → off']],
        ['Every one in our class can come, irregardless of the weather.', 'Everyone in our class can come, regardless of the weather.', [], ['Every one → Everyone (all the people)', 'irregardless → regardless']],
        ['The campers were already for the hike, but the bus had all ready left.', 'The campers were all ready for the hike, but the bus had already left.', [], ['already → all ready', 'all ready → already']],
        ['Can I please go to the nurse? I feel real sick.', 'May I please go to the nurse? I feel really sick.', ['May I please go to the nurse? I feel very sick.'], ['Can → May (permission)', 'real → really']],
        ['The water raised over the riverbank, and the frogs jumped in the pond.', 'The water rose over the riverbank, and the frogs jumped into the pond.', [], ['raised → rose', 'in → into (movement)']],
        ['A large amount of ducks swam in the pond, and much frogs sat on the lily pads.', 'A large number of ducks swam in the pond, and many frogs sat on the lily pads.', [], ['amount → number (ducks can be counted)', 'much → many (frogs can be counted)']],
        ['Who did you borrow your book to?', 'Whom did you lend your book to?', ['To whom did you lend your book?'], ['Who → Whom (you lent it to him)', 'borrow → lend (you own the book)']],
        ['Grandma learned me to knit, and now I knit everyday.', 'Grandma taught me to knit, and now I knit every day.', [], ['learned → taught', 'everyday → every day']],
        ['I don\'t know how come the bread didn\'t raise.', 'I don\'t know why the bread didn\'t rise.', ['I do not know why the bread did not rise.', 'I don\'t know why the bread did not rise.'], ['how come → why', 'raise → rise (the bread rises by itself)']],
        ['That there puppy is the cutest of all of them puppies.', 'That puppy is the cutest of all of those puppies.', ['That puppy is the cutest of all those puppies.'], ['That there → That', 'them → those']],
        ['Our class sang altogether, and the song was all together beautiful.', 'Our class sang all together, and the song was altogether beautiful.', [], ['altogether → all together (in one group)', 'all together → altogether (completely)']],
        ['Leave me borrow your scissors because I gotta cut this out.', 'Let me borrow your scissors because I have to cut this out.', ['Let me borrow your scissors because I need to cut this out.', 'Let me borrow your scissors because I must cut this out.', 'Let me borrow your scissors because I have got to cut this out.'], ['Leave → Let', 'gotta → have to']],
        ['Mr. Ito teached us that smoke raises because warm air is lighter than cool air.', 'Mr. Ito taught us that smoke rises because warm air is lighter than cool air.', [], ['teached → taught', 'raises → rises']],
        ['The amount of visitors at the museum has raised this year.', 'The number of visitors at the museum has risen this year.', [], ['amount → number', 'raised → risen']],
        ['Besides my bed is a lamp, and beside the lamp I have a clock and a plant.', 'Beside my bed is a lamp, and besides the lamp I have a clock and a plant.', [], ['Besides → Beside (next to)', 'beside → besides (in addition to)']],
    ];

    // ── Proofread a note: {right|wrong} slots, five per paragraph ──
    const NOTES = [
        { t: 'A Note to Grandpa', s: 'Dear Grandpa, Thank you for {teaching|learning} me to fish. Next time you visit, please {bring|take} your old fishing hat. Mom {let|left} me keep the lure you gave me. I check my tackle box {every day|everyday}. {Maybe|May be} we can go to the lake again soon!' },
        { t: 'The Class Garden', s: 'Our class planted a garden {between|among} the gym and the fence. We {borrowed|lent} shovels from the custodian. Mr. Ruiz {taught|learned} us how deep to plant the seeds. A small {number|amount} of seeds sprouted in the first week. Now we water them {every day|everyday}.' },
        { t: 'Bake Sale Plans', s: 'The bake sale is {already|all ready} planned. {Everyone|Every one} in our class will help. We need a large {amount|number} of flour for the bread. {Besides|Beside} cookies, we will sell lemonade. The money will go to the animal shelter {beside|besides} the library.' },
        { t: 'At the Pool', s: 'The lifeguard {raised|rose} the flag when the pool opened. My cousin dove {into|in} the deep end. I {may|maybe} take swimming lessons next summer. The coach {who|whom} teaches lessons is very patient. My sister {lent|borrowed} me her goggles.' },
        { t: 'Our Science Fair', s: 'For the science fair, I tested how fast bread dough {rises|raises}. I {borrowed|lent} a thermometer from Ms. Chen. The dough {rose|raised} faster in the warm kitchen. There were {many|much} visitors at my table. The judge {whom|who} I spoke to asked great questions.' },
        { t: 'Camping Trip', s: 'Last summer we camped {beside|besides} a mountain lake. My dad {taught|learned} me how to build a campfire. We saw deer {among|between} the pine trees. The sun {rose|raised} over the lake each morning. We were {all ready|already} to go home by Sunday.' },
        { t: 'Library Day', s: 'On Fridays we {borrow|lend} new books from the library. The librarian {lets|leaves} us choose three new books. I usually find something good {among|between} the mystery shelves. A large {number|amount} of students like the comic books. {Everyone|Every one} reads quietly for twenty minutes.' },
        { t: 'My New Puppy', s: 'My puppy is {learning|teaching} to sit. Every morning I {let|leave} him out into the yard. He sleeps {beside|besides} my bed. He has {already|all ready} chewed one of my slippers. {Maybe|May be} he will be calmer when he is older.' },
        { t: 'The Soccer Game', s: 'The game was {between|among} the Hawks and the Bears. Our coach {raised|rose} her hand to call a time-out. {Besides|Beside} Lena, nobody had scored. We played hard {anyway|any way}, even though it was raining. The players were {all together|altogether} on the bench at halftime.' },
        { t: 'A Rainy Saturday', s: 'It rained {every day|everyday} last week. On Saturday Mom {let|left} us build a fort in the living room. My brother {taught|learned} me a new card game. We ate a huge {amount|number} of popcorn. {Who|Whom} wants to play again next weekend?' },
        { t: 'Moving Day', s: 'Our neighbors {lent|borrowed} us their truck for moving day. We packed {every one|everyone} of the dishes in paper. Dad carried the boxes {into|in} the new house. There was not {much|many} space in the kitchen. {May|Can} I have the bedroom with the big window?' },
        { t: 'The School Play', s: 'Our class put on a play {who|that} Ms. Diaz wrote. I was {all ready|already} when the curtain {rose|raised}. My friend {who|whom} played the dragon forgot one line. The audience clapped {anyway|any way}. Afterward, Mom {let|left} us stay up late.' },
    ];

    // ── Use both words ──
    const BOTH = [
        ['lend', 'borrow', 'I will lend you my bike if I may borrow your skates.', 'lend = the owner gives; borrow = you get it for a while'],
        ['teach', 'learn', 'If you teach me how to juggle, I will learn it by Friday.', 'teach = give knowledge; learn = get knowledge'],
        ['bring', 'take', 'Bring your sled to my house, and then we will take it to the big hill.', 'bring = toward the speaker; take = away to another place'],
        ['between', 'among', 'The puppy sat between my two sisters, and the kittens hid among the pillows.', 'between = two; among = a group'],
        ['can', 'may', 'I can reach the top shelf, so may I get the cereal for you?', 'can = able; may = allowed'],
        ['rise', 'raise', 'When the sun starts to rise, the scouts raise the flag.', 'rise = by itself; raise = to something'],
        ['let', 'leave', 'Please let me finish my drawing before we leave.', 'let = allow; leave = go away'],
        ['beside', 'besides', 'Besides my cat, nobody sits beside me on the couch.', 'beside = next to; besides = other than'],
        ['already', 'all ready', 'We were all ready for the race, but the bus had already left.', 'already = before now; all ready = completely ready'],
        ['every day', 'everyday', 'I wear my everyday sneakers to school every day.', 'everyday = ordinary (before a noun); every day = each day'],
        ['many', 'much', 'We picked so many apples that we did not have much room in the car.', 'many = things you count; much = amounts'],
        ['who', 'whom', 'The girl who sits next to me is the friend whom I invited.', 'who = he/she (does it); whom = him/her (receives it)'],
        ['in', 'into', 'The ducks were in the pond until a dog jumped into the water.', 'in = already inside; into = moving inside'],
        ['maybe', 'may be', 'Maybe we should hurry, because the store may be closing soon.', 'maybe = perhaps; may be = might be'],
    ];

    LA.register({
        course: 'grammar',
        id: 13,
        goals: [
            'Know when to use <b>standard English</b> — the careful English of school writing — and when friendly, everyday talk is fine.',
            'Choose between <b>meaning pairs</b>: bring/take, teach/learn, lend/borrow, let/leave, in/into, rise/raise, can/may, beside/besides.',
            'Choose by number: <b>between/among</b>, <b>many/much</b>, <b>number/amount</b> — and use <b>who/whom</b> with the he/him test.',
            'Decide whether it is <b>one word or two</b>: already/all ready, everyday/every day, maybe/may be, altogether/all together, anyway/any way.',
            'Replace expressions like <i>ain\'t, try and, off of, use to, this here</i> and <i>gonna</i> with standard English.',
        ],
        reminder: 'Bring = here, take = there. Teachers teach, students learn. Owners lend, others borrow. Between two, among a group. Many/number = count, much/amount = measure. Things rise by themselves; you raise something. He → who, him → whom.',
        tutorial: [
            {
                h: 'Words for every place: standard English',
                html: `<p>You talk one way with your best friend and another way with the principal. Both are fine — in the right place.
                    <b>Standard English</b> is the careful English we use in school writing, reports, letters and speeches. It follows
                    the rules in this lesson.</p>
                    <table><tr><th>Talking with a friend</th><th>Talking to a teacher</th><th>A letter to the principal</th></tr>
                    <tr><td>"Gimme a pencil, 'kay?"</td><td>"Can I borrow a pencil, please?"</td><td>"May I please borrow a pencil?"</td></tr>
                    <tr><td>"That field trip was awesome!"</td><td>"I really liked the field trip."</td><td>"Thank you for arranging our field trip to the museum."</td></tr>
                    <tr><td>"Nah, can't come."</td><td>"Sorry, I can't come."</td><td>"Thank you for the invitation, but I am not able to attend."</td></tr></table>
                    <div class="la-key"><b>Informal</b> English is relaxed: slang, short cuts, words like <i>gonna</i> and <i>yeah</i>.
                    <b>Formal</b> English is complete and polite, with no slang. When you write for school, choose formal, standard English.</div>
                    <div class="la-tip">Other lessons already taught some tricky words: <i>its/it's, their/there, than/then, fewer/less,
                    could have</i> (grammar 12), <i>good/well</i> and double negatives (grammar 9), <i>lie/lay, sit/set</i> (grammar 7).
                    This lesson adds the pairs that are both real words, both spelled right — but only one fits.</div>`,
            },
            {
                h: 'Which way does it go? bring/take, teach/learn, lend/borrow, let/leave',
                html: `<p>These pairs are like two ends of the same action. Ask: <b>which way is it going?</b></p>
                    <table><tr><th>Pair</th><th>Rule</th><th>Example</th></tr>
                    <tr><td><b>bring</b> / <b>take</b></td><td>bring = <b>toward</b> the speaker (here); take = <b>away</b> to another place (there)</td><td>"<b>Bring</b> your game to my house." "<b>Take</b> this note to the office."</td></tr>
                    <tr><td><b>teach</b> / <b>learn</b></td><td>teach = <b>give</b> knowledge; learn = <b>get</b> knowledge</td><td>Grandpa <b>taught</b> me to fish. I <b>learned</b> to fish.</td></tr>
                    <tr><td><b>lend</b> / <b>borrow</b></td><td>lend = the <b>owner</b> gives it out for a while; borrow = you <b>get</b> it for a while</td><td>"Will you <b>lend</b> me your pen?" "May I <b>borrow</b> your pen?"</td></tr>
                    <tr><td><b>let</b> / <b>leave</b></td><td>let = <b>allow</b>; leave = <b>go away</b>, or let something stay as it is</td><td>"<b>Let</b> me help." "<b>Leave</b> the door open."</td></tr></table>
                    <div class="la-tip"><b>Memory tricks:</b> <i>Bring</i> has an <b>i</b> — "come to <b>I</b>." <i>Take</i> it <b>away</b> (both have an a).
                    You <b>borrow</b> from a friend, but you can't "borrow <i>me</i>" anything — the owner <b>lends</b>.</div>
                    <div class="la-warn"><b>Classic mistakes:</b> "Can you <s>learn</s> me that trick?" → <b>teach</b> me.
                    "Can I <s>lend</s> your pen?" → <b>borrow</b>. "<s>Leave</s> me go!" → <b>Let</b> me go.
                    The past forms count too: teach → <b>taught</b> (never "teached"), lend → <b>lent</b>.</div>`,
            },
            {
                h: 'Moving or staying? in/into and rise/raise',
                html: `<p><b>in</b> tells where something already <b>is</b>. <b>into</b> shows <b>movement</b> from outside to inside,
                    or a <b>change</b> from one thing to another.</p>
                    <div class="la-cols"><div><h4>in = already inside</h4><p>The fish swim <b>in</b> the pond.<br>My keys are <b>in</b> my pocket.</p></div>
                    <div><h4>into = moving or changing</h4><p>The frog jumped <b>into</b> the pond.<br>The caterpillar turned <b>into</b> a butterfly.</p></div></div>
                    <p>In everyday talk people say "jump in the pool," but in careful writing use <b>into</b> for movement.</p>
                    <p><b>rise</b> and <b>raise</b> work like <i>lie/lay</i> and <i>sit/set</i>. Things <b>rise</b> by themselves. Someone
                    <b>raises</b> something — there is always an <b>object</b> right after <i>raise</i>.</p>
                    <table><tr><th>Verb</th><th>Present</th><th>Past</th><th>With has/have</th><th>Example</th></tr>
                    <tr><td>rise (by itself)</td><td>rise, rises</td><td>rose</td><td>risen</td><td>The sun <b>rose</b>. The dough has <b>risen</b>.</td></tr>
                    <tr><td>raise (something)</td><td>raise, raises</td><td>raised</td><td>raised</td><td>She <b>raised</b> <u>her hand</u>. We <b>raised</b> <u>money</u>.</td></tr></table>
                    <div class="la-rule">Object test: after the verb, ask "<b>what?</b>" If there is an answer (raised <i>what?</i> the flag), use raise. If not, use rise.</div>
                    <div class="la-tip">The three "do it <b>to</b> something" verbs all have an <b>a</b>: l<b>a</b>y, set, r<b>a</b>ise — they <b>a</b>ct on something.</div>`,
            },
            {
                h: 'How many? between/among, many/much, number/amount',
                html: `<p><b>between</b> is for <b>two</b> things. <b>among</b> is for a <b>group</b> of three or more.</p>
                    <div class="la-chips"><span>a secret between two friends</span><span>the path between the barn and the pond</span><span>a deer among the trees</span><span>shared among the whole class</span></div>
                    <p>Some nouns name things you can <b>count</b> (one cookie, two cookies). Others name things you <b>measure</b> — you can't
                    say "three sands" or "two homeworks."</p>
                    <table><tr><th></th><th>Things you count (plural)</th><th>Things you measure (no plural)</th></tr>
                    <tr><td>How much?</td><td><b>many</b> cookies, <b>many</b> students</td><td><b>much</b> milk, <b>much</b> homework</td></tr>
                    <tr><td>How big a pile?</td><td>a large <b>number</b> of coins</td><td>a large <b>amount</b> of sand</td></tr>
                    <tr><td>Less of it</td><td><b>fewer</b> mistakes (grammar 12)</td><td><b>less</b> noise</td></tr></table>
                    <div class="la-tip"><b>Count test:</b> can you put a number in front of the word — <i>three coins</i>, <i>ten students</i>? Then use
                    <b>many / number / fewer</b>. If "three water" sounds silly, use <b>much / amount / less</b>.</div>
                    <div class="la-warn"><b>Classic mistakes:</b> "a large <s>amount</s> of students" → <b>number</b>. "How <s>much</s> pages?" → <b>many</b>.
                    "a fight <s>among</s> the two brothers" → <b>between</b>.</div>`,
            },
            {
                h: 'Permission and meaning: can/may, beside/besides, who/whom',
                html: `<table><tr><th>Pair</th><th>Rule</th><th>Example</th></tr>
                    <tr><td><b>can</b> / <b>may</b></td><td>can = is <b>able</b> to; may = is <b>allowed</b> to</td><td>"<b>Can</b> you swim?" "<b>May</b> I swim today?"</td></tr>
                    <tr><td><b>beside</b> / <b>besides</b></td><td>beside = <b>next to</b>; besides = <b>in addition to</b>, other than</td><td>Sit <b>beside</b> me. <b>Besides</b> soccer, I play chess.</td></tr></table>
                    <div class="la-tip"><b>Besides</b> has an extra <b>s</b> — it means something <b>extra</b>. "Can I…?" is fine with friends, but when you ask
                    permission in writing, use <b>May I…?</b></div>
                    <p><b>who</b> and <b>whom</b> both stand for people. <b>who</b> <b>does</b> the action (like <i>he, she, they</i>).
                    <b>whom</b> <b>receives</b> the action or comes after a preposition (like <i>him, her, them</i>).</p>
                    <div class="la-rule">The he/him test: answer the question with <b>he</b> or <b>him</b>. He → <b>who</b>. Him → <b>whom</b>. (Both <i>him</i> and <i>whom</i> end in <b>m</b>!)</div>
                    <table><tr><th>Sentence</th><th>Test</th><th>Answer</th></tr>
                    <tr><td>___ baked this pie?</td><td><b>He</b> baked it.</td><td><b>Who</b></td></tr>
                    <tr><td>___ did you call?</td><td>You called <b>him</b>.</td><td><b>Whom</b></td></tr>
                    <tr><td>To ___ is the letter?</td><td>To <b>him</b>.</td><td><b>whom</b></td></tr>
                    <tr><td>The girl ___ I met is nice.</td><td>I met <b>her</b>.</td><td><b>whom</b></td></tr></table>
                    <div class="la-warn"><b>Watch out:</b> "Who do you think will win?" — the words <i>do you think</i> are just tucked in.
                    Take them out: "___ will win?" → <b>He</b> will win → <b>who</b>.</div>`,
            },
            {
                h: 'One word or two?',
                html: `<p>Some words change meaning when you split them in two.</p>
                    <table><tr><th>One word</th><th>Two words</th><th>Test</th></tr>
                    <tr><td><b>already</b> = before now: The bus has <b>already</b> left.</td><td><b>all ready</b> = completely ready: We are <b>all ready</b> to go.</td><td>Take out <i>all</i>. "We are ready" works → two words.</td></tr>
                    <tr><td><b>altogether</b> = completely, in all: It cost ten dollars <b>altogether</b>.</td><td><b>all together</b> = in one group: Let's sing <b>all together</b>.</td><td>Can you say "in one group"? → two words.</td></tr>
                    <tr><td><b>everyday</b> = ordinary (before a noun): my <b>everyday</b> shoes</td><td><b>every day</b> = each day: I read <b>every day</b>.</td><td>Can you say "each day"? → two words.</td></tr>
                    <tr><td><b>maybe</b> = perhaps: <b>Maybe</b> it will snow.</td><td><b>may be</b> = might be (a verb): It <b>may be</b> late.</td><td>Can you say "might be"? → two words.</td></tr>
                    <tr><td><b>anyway</b> = no matter what: We went <b>anyway</b>.</td><td><b>any way</b> = any method: Is there <b>any way</b> to help?</td><td>Can you say "any method"? → two words.</td></tr>
                    <tr><td><b>everyone</b> = all the people: <b>Everyone</b> clapped.</td><td><b>every one</b> = each single one: <b>every one</b> of the eggs</td><td>Followed by <i>of</i>? → usually two words.</td></tr></table>
                    <div class="la-tip">Always one word: <b>cannot</b>. Always two words: <b>a lot</b>, <b>all right</b> (in school writing).</div>`,
            },
            {
                h: 'Expressions to replace in school writing',
                html: `<p>These expressions are common in talk, but they are <b>not standard English</b>. In writing, swap them out.</p>
                    <table><tr><th>Not in school writing</th><th>Write instead</th></tr>
                    <tr><td>ain't</td><td>isn't, aren't, am not, hasn't, haven't</td></tr>
                    <tr><td>anyways, anywheres, nowheres, somewheres</td><td>anyway, anywhere, nowhere, somewhere</td></tr>
                    <tr><td>this here book, that there dog</td><td>this book, that dog</td></tr>
                    <tr><td>them books</td><td>those books</td></tr>
                    <tr><td>try and finish</td><td>try to finish</td></tr>
                    <tr><td>off of the table</td><td>off the table</td></tr>
                    <tr><td>Where is it at?</td><td>Where is it?</td></tr>
                    <tr><td>had ought, hadn't ought</td><td>ought, ought not (or should, should not)</td></tr>
                    <tr><td>use to, suppose to</td><td>used to, supposed to</td></tr>
                    <tr><td>how come</td><td>why</td></tr>
                    <tr><td>real good</td><td>really good, very good</td></tr>
                    <tr><td>gonna, gotta, wanna, lemme, dunno</td><td>going to, have to, want to, let me, don't know</td></tr>
                    <tr><td>being that, on account of</td><td>because, because of</td></tr>
                    <tr><td>the reason is because</td><td>the reason is that</td></tr>
                    <tr><td>irregardless</td><td>regardless</td></tr>
                    <tr><td>My brother he plays</td><td>My brother plays</td></tr>
                    <tr><td>brung, drug, busted</td><td>brought, dragged, broke</td></tr>
                    <tr><td>alright</td><td>all right</td></tr></table>
                    <div class="la-tip">Read your writing aloud slowly. If a word sounds like something you would only say to a friend, look for the standard version.</div>`,
            },
            {
                h: 'Putting it together: a usage checklist',
                html: `<p>When you proofread, stop at each tricky word and ask:</p>
                    <ol><li><b>Which way?</b> Toward me (bring) or away (take)? Giving (teach, lend) or getting (learn, borrow)? Allow (let)?</li>
                    <li><b>Moving or staying?</b> into or in? Does it act on something (raise) or happen by itself (rise)?</li>
                    <li><b>How many?</b> Two (between) or a group (among)? Count (many, number) or measure (much, amount)?</li>
                    <li><b>Able or allowed?</b> can or may? <b>Next to or in addition?</b> beside or besides?</li>
                    <li><b>He or him?</b> who or whom?</li>
                    <li><b>One word or two?</b> Try "each day," "might be," "in one group," "take out all."</li>
                    <li><b>Talk or writing?</b> Swap out ain't, gonna, try and, off of, this here.</li></ol>
                    <div class="la-model">Dear Ms. Grant,<br>May I borrow the class microscope this weekend? My uncle taught me how to use one, and I would
                    like to look at pond water. I will take it home in its case and bring it back on Monday. Besides the microscope, I need only a
                    few glass slides. Thank you for considering my request.<br>Sincerely,<br>Leo</div>`,
            },
        ],
        summary: [
            { topic: 'Which way?', points: ['bring = here, take = there', 'teach gives, learn gets; lend gives, borrow gets', 'let = allow; leave = go away', 'into = moving in; rise by itself, raise something'] },
            { topic: 'How many?', points: ['between two, among a group', 'many / number / fewer = count', 'much / amount / less = measure'] },
            { topic: 'Meaning pairs', points: ['can = able, may = allowed', 'beside = next to, besides = also', 'he → who, him → whom'] },
            { topic: 'One word or two? Standard English', points: ['already / all ready, every day / everyday, maybe / may be', 'ain\'t → isn\'t; try and → try to; off of → off', 'use to → used to; gonna → going to'] },
        ],
        examples: [
            { title: 'bring or take?', q: 'Choose: "Mom said, \'Please (bring / take) this casserole to Mrs. Ford next door.\'"', steps: ['Where is the speaker? Mom is at home.', 'Where is the casserole going? Next door — away from Mom, to another place.', 'Away = take.'], answer: '<b>take</b>' },
            { title: 'lend or borrow?', q: 'Isaac has two pairs of skates. He gives one pair to Rosa for the weekend. Which sentence is correct? (a) Isaac borrows Rosa his skates. (b) Rosa borrows skates from Isaac.', steps: ['Who owns the skates? Isaac.', 'The owner <i>lends</i>; the person who gets them <i>borrows</i>.', '(a) says Isaac borrows — wrong, he is the owner. (b) Rosa gets them for a while — she borrows.'], answer: '<b>(b) Rosa borrows skates from Isaac.</b>' },
            { title: 'between or among?', q: 'Choose: "The squirrel hid its acorns (between / among) the roots of the old oak."', steps: ['Count: how many roots? A tree has many roots — a group.', 'A group of three or more → among.'], answer: '<b>among</b>' },
            { title: 'Count or measure?', q: 'Choose: "We were surprised by the (number / amount) of fireflies in the field."', steps: ['Can you count fireflies? Yes — one firefly, two fireflies.', 'Things you count use <i>number</i> (and <i>many</i>, <i>fewer</i>).'], answer: '<b>number</b>' },
            { title: 'who or whom?', q: 'Choose: "(Who / Whom) did the coach pick for goalie?"', steps: ['Answer the question with he or him: "The coach picked ___."', '"The coach picked <b>him</b>" — not "picked he."', 'Him → whom (both end in m).'], answer: '<b>Whom</b>' },
            { title: 'rise or raise?', q: 'Write the correct form: "The water in the bathtub has ___ (rise / raise) to the top."', steps: ['Ask "has ___ what?" Nothing comes after the verb — the water goes up by itself.', 'By itself → <i>rise</i>.', 'After <i>has</i>, use the third form: rise, rose, <b>risen</b>.'], answer: '<b>risen</b>' },
            { title: 'One word or two?', q: 'Choose: "I feed the goldfish (everyday / every day) before school."', steps: ['Try "each day": "I feed the goldfish each day" — it works.', 'So it is two words. (<i>Everyday</i> means ordinary, like "everyday clothes.")'], answer: '<b>every day</b>' },
            { title: 'Rewrite in standard English', q: 'Rewrite (2 errors): <i>My cousin learned me to swim, and I go to the pool everyday.</i>', steps: ['<i>learned me</i>: my cousin <b>gave</b> the knowledge → taught.', '<i>everyday</i>: can you say "each day"? Yes → every day.', 'Put the fixes together.'], answer: '<b>My cousin taught me to swim, and I go to the pool every day.</b>' },
        ],
        practice: [
            {
                id: 'direction', name: 'Which way does it go?', level: 1,
                directions: 'Choose the word that correctly completes each sentence.',
                gen: LA.fromBank(DIRECTION, ([s, right, wrong, key], rng) => ({
                    topic: topicOf(s),
                    q: blankIn(s),
                    ans: LA.mc(rng, capFirst(s, right), [capFirst(s, wrong)], { inline: true }),
                    hint: HINT[key],
                    sol: `${whyOf(right)}: "${fill(s, right)}"`,
                })),
            },
            {
                id: 'scene', name: 'Who does what?', level: 1,
                directions: 'Read what happens. Then choose the sentence that tells it correctly.',
                gen(rng) {
                    const [A, B] = rng.sample(NAMES, 2);
                    const k = rng.int(0, 3);
                    if (k === 0) {
                        const t = rng.pick(THINGS);
                        const day = rng.pick(['Friday', 'the weekend', 'tomorrow', 'the end of the week']);
                        const rights = [`${A} lends ${B} ${an(t)}.`, `${B} borrows ${an(t)} from ${A}.`];
                        const r = rng.int(0, 1);
                        const wrongs = r === 0
                            ? [`${A} borrows ${B} ${an(t)}.`, `${B} lends ${an(t)} from ${A}.`, `${B} lends ${A} ${an(t)}.`]
                            : [`${A} borrows ${an(t)} from ${B}.`, `${B} lends ${an(t)} from ${A}.`, `${A} borrows ${B} ${an(t)}.`];
                        return {
                            topic: 'scene-lb-' + A,
                            q: `${A} has an extra ${t}. ${A} gives it to ${B} to use until ${day}.`,
                            ans: LA.mc(rng, rights[r], wrongs),
                            hint: 'Who owns it? The owner lends. The person who gets it for a while borrows.',
                            sol: `${A} owns the ${t}, so ${A} <b>lends</b>; ${B} gets it for a while, so ${B} <b>borrows</b>. Correct: "${rights[r]}"`,
                        };
                    }
                    if (k === 1) {
                        const sk = rng.pick(SKILLS);
                        const rights = [`${A} teaches ${B} to ${sk}.`, `${B} learns to ${sk} from ${A}.`];
                        const r = rng.int(0, 1);
                        const wrongs = r === 0
                            ? [`${A} learns ${B} to ${sk}.`, `${B} teaches ${A} to ${sk}.`, `${B} teaches to ${sk} from ${A}.`]
                            : [`${A} learns to ${sk} from ${B}.`, `${B} teaches to ${sk} from ${A}.`, `${A} learns ${B} to ${sk}.`];
                        return {
                            topic: 'scene-tl-' + A,
                            q: `${A} knows how to ${sk}. ${A} shows ${B} how to do it, step by step.`,
                            ans: LA.mc(rng, rights[r], wrongs),
                            hint: 'Who gives the knowledge? Who gets it?',
                            sol: `${A} gives the knowledge, so ${A} <b>teaches</b>; ${B} gets it, so ${B} <b>learns</b>. Correct: "${rights[r]}"`,
                        };
                    }
                    if (k === 2) {
                        const act = rng.pick(ACTS);
                        const who = rng.pick(['Mom', 'Dad', 'Grandma', 'Grandpa', 'Aunt Rosa', 'Uncle Ray']);
                        return {
                            topic: 'scene-ll-' + A,
                            q: `${who} says that ${A} is allowed to ${act} tonight.`,
                            ans: LA.mc(rng, `${who} lets ${A} ${act}.`, [`${who} leaves ${A} ${act}.`, `${who} lets ${A} to ${act}.`]),
                            hint: 'Which word means "allow"? And does it need <i>to</i> after the name?',
                            sol: `<i>Let</i> means allow, and it is followed by the plain verb (no <i>to</i>): "${who} <b>lets</b> ${A} ${act}."`,
                        };
                    }
                    if (rng.bool()) {
                        const g = rng.pick(GAMES);
                        return {
                            topic: 'scene-bt-' + A,
                            q: `${A} is at home. ${B} is coming over this afternoon and has a new ${g}. What does ${A} say on the phone?`,
                            ans: LA.mc(rng, `"Please bring your ${g}."`, [`"Please take your ${g}."`, `"Please bring your ${g} with you to your house."`]),
                            hint: 'Is the game coming toward the speaker or going away from the speaker?',
                            sol: `The ${g} is coming <b>toward</b> ${A}, the speaker, so ${A} says <b>bring</b>.`,
                        };
                    }
                    const [gp, gs] = rng.pick(GIFTS);
                    return {
                        topic: 'scene-bt-' + A,
                        q: `${A} is going to ${B}'s house. Mom wants ${A} to give ${B}'s family some ${gp}. What does Mom say?`,
                        ans: LA.mc(rng, `"Please take these ${gp} to ${B}'s house."`, [`"Please bring these ${gp} to ${B}'s house."`, `"Please bring me these ${gp} from ${B}'s house."`]),
                        hint: 'Mom is at home. Are the ' + gp + ' coming toward Mom or going away?',
                        sol: `The ${gp} are going <b>away</b> from Mom, the speaker, to another place, so she says <b>take</b>.`,
                    };
                },
            },
            {
                id: 'count-amount', name: 'Count or measure?', level: 1,
                directions: 'Choose the word that correctly completes each sentence.',
                gen(rng) {
                    const isCount = rng.bool();
                    const [n, place] = rng.pick(isCount ? COUNT : AMOUNT);
                    const f = rng.int(0, 3);
                    const why = isCount ? `You can count ${n} (three ${n}, ten ${n}), so use the count word` : `You measure ${n} — you can't say "three ${n}" — so use the amount word`;
                    const hint = 'Can you put a number in front of the noun (three ___)? Count words: many, number. Measure words: much, amount.';
                    if (f === 0) {
                        const right = isCount ? 'number' : 'amount';
                        return { topic: 'ca-' + n, q: `I was surprised by the ${LA.blank} of ${n} ${place}.`, ans: LA.mc(null, right, ['number', 'amount'], { keepOrder: true, inline: true }), hint, sol: `${why}: <b>${right}</b>.` };
                    }
                    if (f === 1) {
                        const right = isCount ? 'number' : 'amount';
                        return { topic: 'ca-' + n, q: `Can you guess the ${LA.blank} of ${n} ${place}?`, ans: LA.mc(null, right, ['number', 'amount'], { keepOrder: true, inline: true }), hint, sol: `${why}: <b>${right}</b>.` };
                    }
                    if (f === 2) {
                        const right = isCount ? 'many' : 'much';
                        return { topic: 'ca-' + n, q: `Is that too ${LA.blank} ${n}?`, ans: LA.mc(null, right, ['many', 'much'], { keepOrder: true, inline: true }), hint, sol: `${why}: <b>too ${right} ${n}</b>.` };
                    }
                    const right = isCount ? 'You count it: <i>many, number, fewer</i>' : 'You measure it: <i>much, amount, less</i>';
                    return {
                        topic: 'ca-' + n,
                        q: `Think about <b>${n}</b>. Which words go with it?`,
                        ans: LA.mc(null, right, ['You count it: <i>many, number, fewer</i>', 'You measure it: <i>much, amount, less</i>'], { keepOrder: true }),
                        hint, sol: `${why}: ${isCount ? `<b>many ${n}</b>, a <b>number</b> of ${n}` : `<b>much ${n}</b>, an <b>amount</b> of ${n}`}.`,
                    };
                },
            },
            {
                id: 'formal', name: 'Formal or informal?', level: 1,
                directions: 'Choose the answer that fits. Formal English is complete and polite, with no slang.',
                gen(rng) {
                    if (rng.bool(0.5)) {
                        const [sit, formal, informal] = rng.pick(SITUATIONS);
                        return {
                            topic: 'fm-' + sit.slice(0, 30),
                            q: `${sit} Which sentence fits best?`,
                            ans: LA.mc(rng, formal, informal),
                            hint: 'Look for complete, polite sentences with no slang words.',
                            sol: `This is formal writing, so choose standard English with no slang: "${formal}"`,
                        };
                    }
                    const isF = rng.bool();
                    const s = rng.pick(isF ? CLASSIFY_F : CLASSIFY_I);
                    return {
                        topic: 'fm-' + s.slice(0, 30),
                        q: `Is this formal or informal? <i>${s}</i>`,
                        ans: LA.mc(null, isF ? 'formal' : 'informal', ['formal', 'informal'], { keepOrder: true, inline: true }),
                        hint: 'Would you write this in a letter to the principal, or say it to a friend?',
                        sol: isF ? 'It is complete and polite, with no slang — <b>formal</b>.' : 'It uses slang or casual short cuts — <b>informal</b>. Fine with friends, not in school writing.',
                    };
                },
            },
            {
                id: 'meaning', name: 'between/among, can/may, beside/besides', level: 2,
                directions: 'Choose the word that correctly completes each sentence in careful, standard English.',
                gen: LA.fromBank(MEANING, ([s, right, wrong, key], rng) => ({
                    topic: topicOf(s),
                    q: blankIn(s),
                    ans: LA.mc(rng, capFirst(s, right), [capFirst(s, wrong)], { inline: true }),
                    hint: HINT[key],
                    sol: `${whyOf(right)}: "${fill(s, right)}"`,
                })),
            },
            {
                id: 'one-two', name: 'One word or two?', level: 2,
                directions: 'Choose the word or words that correctly complete each sentence.',
                gen: LA.fromBank(ONETWO, ([s, right, wrong, key], rng) => ({
                    topic: topicOf(s),
                    q: blankIn(s),
                    ans: LA.mc(rng, capFirst(s, right), [capFirst(s, wrong)], { inline: true }),
                    hint: HINT[key],
                    sol: `${whyOf(right)}: "${fill(s, right)}"`,
                })),
            },
            {
                id: 'who-whom', name: 'who or whom?', level: 2,
                directions: 'Choose who or whom for careful writing. Use the he/him test.',
                gen: LA.fromBank(WHO, ([s, right, test], rng) => {
                    const pron = (test.match(/\b(he|she|they|him|her|them)\b/) || [])[1];
                    return {
                        topic: topicOf(s),
                        q: blankIn(s),
                        ans: LA.mc(null, capFirst(s, right), [capFirst(s, 'who'), capFirst(s, 'whom')], { keepOrder: true, inline: true }),
                        hint: 'Answer the question (or the clause) with he or him. If extra words like "do you think" are tucked in, leave them out.',
                        sol: `Test: "${test}." <b>${pron}</b> → <b>${right}</b>${right === 'whom' ? ` — it receives the action, like <i>${pron}</i> (whom and him both end in m)` : ` — it does the action, like <i>${pron}</i>`}.`,
                    };
                }),
            },
            {
                id: 'rise-raise', name: 'rise or raise?', level: 2,
                directions: 'Answer each question about rise and raise. Use the object test: raise ___ what?',
                gen(rng) {
                    const [s, right, wrong, obj, subj] = rng.pick(RISE);
                    const base = RISE_BASE[right];
                    const why = base === 'raise' ? `Someone raises something: the object is <i>${obj}</i>. So use a form of <b>raise</b>` : `Nothing comes after the verb to receive the action — ${subj} goes up by itself. So use a form of <b>rise</b>`;
                    const f = rng.int(0, 2);
                    if (f === 0) return {
                        topic: 'rr-' + s.slice(0, 30),
                        q: blankIn(s),
                        ans: LA.mc(rng, right, [wrong], { inline: true }),
                        hint: 'Is something being lifted by someone (an object comes right after the verb)? Or does it go up by itself?',
                        sol: `${why}: <b>${right}</b>.`,
                    };
                    if (f === 1) return {
                        topic: 'rr-' + s.slice(0, 30),
                        q: `${blankIn(s)} (rise or raise)`,
                        ans: LA.text(riseAlt(s) ? riseAlt(s)[0] : right, riseAlt(s) || [right]),
                        hint: 'First decide: rise or raise? Then pick the form. Past: rose / raised. With has, have or had: risen / raised.',
                        sol: `${why}. The form that fits is ${riseAlt(s) ? `<b>${riseAlt(s)[0]}</b> (or <b>${riseAlt(s)[1]}</b> — there is no time clue)` : `<b>${right}</b>`}.`,
                    };
                    return {
                        topic: 'rr-' + s.slice(0, 30),
                        q: `"${s.replace('___', `<b>${right}</b>`)}" Does the verb in bold have an object?`,
                        ans: LA.mc(rng, base === 'raise' ? `Yes — ${obj}` : 'No object', [base === 'raise' ? 'No object' : `Yes — ${subj}`]),
                        hint: 'Say the verb and ask "what?" right after it. Remember: the subject is never the object.',
                        sol: base === 'raise' ? `Raised what? <i>${obj}</i>. <b>Raise</b> always acts on an object.` : `${LA.cap(subj)} is the subject, not an object. <b>Rise</b> never has an object.`,
                    };
                },
            },
            {
                id: 'replace', name: 'Replace the expression', level: 2,
                directions: 'The words in bold are not standard English. Write the standard words that should replace them.',
                gen: LA.fromBank(EXPR, ([s, right, accept, why]) => ({
                    topic: 'ex-' + s.slice(0, 30),
                    q: s,
                    ans: LA.text(right, accept),
                    hint: 'How would you say this in a letter to the principal? Check the table of expressions to replace.',
                    sol: why,
                })),
            },
            {
                id: 'right-wrong', name: 'Right or wrong?', level: 3,
                directions: 'Look at the underlined word or words. If they are correct, write C. If not, write the correct word or words.',
                gen(rng) {
                    const bank = rng.pick([DIRECTION, MEANING, ONETWO, ONETWO]);
                    const [s, right, wrong, key] = rng.pick(bank);
                    const ok = rng.bool(0.4);
                    const shown = capFirst(s, ok ? right : wrong);
                    return {
                        topic: topicOf(s),
                        q: s.replace('___', `<u>${shown}</u>`),
                        ans: ok ? LA.text('C', ['C', 'correct']) : LA.text(right),
                        hint: HINT[key],
                        sol: ok ? `Correct as written. ${whyOf(right)}.` : `<s>${wrong}</s> → <b>${right}</b>. ${whyOf(right)}.`,
                    };
                },
            },
            {
                id: 'rewrite', name: 'Rewrite in standard English', level: 3,
                directions: 'Rewrite each sentence in standard English. The number tells how many errors to fix.',
                gen: LA.fromBank(REWRITE, ([w, r, alts, fixes]) => {
                    const n = fixes.length;
                    return {
                        topic: 'rw-' + w.slice(0, 30),
                        q: `<i>${w}</i> <b>(${n} error${n > 1 ? 's' : ''})</b>`,
                        ans: LA.rewrite(r, [r, ...alts]),
                        hint: 'Check every tricky pair: which way, how many, able or allowed, he or him, one word or two — and any expression you would only say to a friend.',
                        sol: fixes.join('; ') + '.',
                    };
                }),
            },
            {
                id: 'proofread', name: 'Proofread the note', level: 3,
                directions: 'Three of the five underlined words are wrong. Write the three correct words, in order, separated by commas.',
                gen(rng) {
                    const P = rng.pick(NOTES);
                    const re = /\{([^|}]+)\|([^}]+)\}/g;
                    const slots = [...P.s.matchAll(re)];
                    const bad = new Set(rng.sample(slots.map((_, i) => i), 3));
                    let i = 0;
                    const text = P.s.replace(re, (_, r, w) => `<u>${bad.has(i++) ? w : r}</u>`);
                    const fixes = slots.map((m, k) => [k, m[1], m[2]]).filter(([k]) => bad.has(k));
                    return {
                        topic: 'note-' + P.t,
                        q: `<b>${P.t}</b><br>${text}`,
                        ans: LA.seq(fixes.map(f => f[1])),
                        hint: 'Test each underlined word with the checklist: which way? how many? one word or two? he or him? by itself or to something?',
                        sol: fixes.map(f => `<s>${f[2]}</s> → <b>${f[1]}</b>`).join('; ') + '.',
                    };
                },
            },
            {
                id: 'use-both', name: 'Use both words', level: 3,
                directions: 'Write one sentence that uses both words correctly. Then check it with the checklist.',
                gen: LA.fromBank(BOTH, ([a, b2, sample, rule]) => ({
                    q: `Write one sentence that uses both <b>${a}</b> and <b>${b2}</b> correctly.`,
                    ans: LA.open(sample, [`Uses both <i>${a}</i> and <i>${b2}</i>`, `Each word fits its meaning (${rule})`, 'It is one complete sentence in standard English', 'Capital at the start and an end mark'], { lines: 3 }),
                    hint: `Remember: ${rule}.`,
                    sol: 'Compare your sentence with the sample and the checklist. Many different sentences are correct.',
                })),
            },
        ],
        assignment: [
            ['direction', 5], ['scene', 3], ['count-amount', 4], ['formal', 3],
            ['meaning', 4], ['one-two', 4], ['who-whom', 3], ['rise-raise', 3], ['replace', 4],
            ['right-wrong', 5], ['rewrite', 3], ['proofread', 2], ['use-both', 1],
        ],
    });
})();
