/* Grammar · Step 1 · Sentences & the Four Types (grade 3). */
(function () {
    'use strict';
    const b = LA.b;
    const lowerFirst = s => s.charAt(0).toLowerCase() + s.slice(1);
    const body = s => s.replace(/[.?!]$/, '');

    // ── Sentence banks. Every sentence is checked to be one clear type. ──
    // Statements: calm sentences that tell something. Those marked * TELL about a question (indirect questions).
    const S = [
        'The library opens at nine o’clock.', 'Maya feeds her goldfish every morning.', 'Our class planted tomatoes in the school garden.',
        'A spider has eight legs.', 'The bus was late this morning.', 'Grandpa makes pancakes on Sundays.', 'Leo left his jacket on the playground.',
        'Penguins cannot fly.', 'My little brother is learning to ride a bike.', 'The museum has a real dinosaur skeleton.',
        'Priya wrote a poem about the ocean.', 'It rained for three days in a row.', 'Bees make honey from the nectar of flowers.',
        'We are going to the beach on Saturday.', 'Carlos plays the drums in the school band.', 'The puppy chewed one of my sneakers.',
        'Our teacher read us a funny story.', 'Water freezes at 32 degrees Fahrenheit.', 'Mei found a smooth gray stone by the river.',
        'The soup is too hot to eat.', 'My aunt lives in a tall apartment building.', 'Owls hunt for food at night.',
        'The grocery store is closed on holidays.', 'Omar built a birdhouse with his dad.', 'The leaves turn orange and red in the fall.',
        'Ava keeps her crayons in a blue box.', 'The baby giraffe was taller than my dad.', 'Camels can go a long time without water.',
        'Jamal scored two goals in the soccer game.', 'The art room smells like paint.', 'Our town has a parade every summer.',
        'Sofia’s grandmother teaches piano lessons.', 'A rainbow has seven colors.', 'The kitten fell asleep in a laundry basket.',
        'Noah and I walked to school together.', 'The fire truck drove slowly down the street.', 'Some frogs can change color.',
        'Lena reads a chapter of her book every night.', 'The farmer collects eggs from the hens.', 'My shoes are covered in mud.',
        'The sun is a star.', 'Hana painted a picture of her cat.', 'We ate sandwiches under a big oak tree.',
        'The clock in the hallway stopped at noon.', 'Diego is the tallest boy in our class.', 'The squirrel buried an acorn in the yard.',
        'A whale is a mammal, not a fish.', 'Grace lost her first tooth yesterday.', 'The library has a reading corner with beanbag chairs.',
        'Our dog barks at the mail carrier.', 'The pond freezes every winter.', 'Mr. Lee coaches the basketball team.',
        'The pizza came at six o’clock.', 'Malik keeps a journal about the birds he sees.', 'The snow melted by lunchtime.',
        'My cousin is visiting us next week.', 'Theo has a collection of seashells.', 'The bakery sells bread and muffins.',
        'Amara is learning to speak Spanish.', 'Ants carry food back to their nest.',
        '*I wonder where my other sock went.', '*She asked if the pool was open.', '*Zoe wants to know when the movie starts.',
        '*Nobody knows why the cat hides under the bed.', '*I wonder if it will snow tomorrow.', '*Kenji asked me what time it was.',
        '*Dad wondered who ate the last muffin.', '*The teacher asked who had finished the test.', '*I asked Mom if we could get a puppy.',
        '*Ben wonders how airplanes stay in the air.',
    ];
    const Q = [
        'Where is my red sock?', 'Did the bus leave already?', 'What time does the library open?', 'How many boxes are in the closet?',
        'Why do cats purr?', 'How many legs does an insect have?', 'Is the soup ready yet?', 'Who left the door open?',
        'Are we going to the park after lunch?', 'When does the movie start?', 'Do penguins live at the North Pole?', 'Which book did you choose?',
        'Have you ever seen a shooting star?', 'Will it rain on Saturday?', 'What is your favorite color?', 'Where did you find that glue?',
        'Where do bats sleep during the day?', 'Did Maya finish her science project?', 'How does a caterpillar turn into a butterfly?',
        'Why is the sky blue?', 'Can Leo come to my party?', 'Whose backpack is this?', 'What did you eat for breakfast?',
        'Is Grandma coming for dinner?', 'How far is the moon from Earth?', 'Do you like spicy food?', 'Who invented the telephone?',
        'Are the cookies done?', 'May I borrow your pencil?', 'Where did Omar put the scissors?', 'How tall is that giraffe?',
        'What kind of bird is that?', 'Should we bring umbrellas?', 'Does your dog know any tricks?', 'Was the museum crowded?',
        'How do you spell your name?', 'Can fish sleep with their eyes open?', 'Who is your best friend?', 'What happened to the lamp?',
        'Have the ducks flown south yet?', 'Where does Priya take swimming lessons?', 'Is it your turn to feed the hamster?',
        'Did you hear that thunder?', 'How much does a baby elephant weigh?', 'Would you like some lemonade?', 'Why are the leaves falling?',
        'Which planet is closest to the sun?', 'Were you at the game last night?', 'How old is your little sister?',
        'Does the store sell fresh bread?', 'What does a koala eat?', 'Can you whistle?', 'Who will water the plants while we are away?',
        'Is the swimming pool open today?', 'When did the dinosaurs live?', 'How fast can a cheetah run?',
    ];
    // Commands: polite or everyday orders. Marked * look like questions but tell someone to do something.
    const C = [
        'Please close the gate.', 'Feed the fish before school.', 'Turn off the light when you leave.', 'Put your boots by the door.',
        'Please pass the salt.', 'Write your name at the top of the page.', 'Hang up your coat.', 'Wash your hands before dinner.',
        'Take out the trash after lunch.', 'Please hand me the glue.', 'Line up at the door.', 'Read the directions carefully.',
        'Water the plants on Monday.', 'Bring your library book tomorrow.', 'Please be quiet in the hallway.', 'Brush your teeth before bed.',
        'Stir the soup slowly.', 'Make your bed every morning.', 'Please share the markers with Zoe.', 'Walk the dog after school.',
        'Raise your hand to answer.', 'Fold the towels and put them away.', 'Please hold the door for Grandpa.', 'Add two cups of flour to the bowl.',
        'Close the window before it rains.', 'Look both ways before you cross the street.', 'Set the table for dinner.',
        'Please return the books to the shelf.', 'Sharpen your pencil before the test.', 'Clean up the paint when you finish.',
        'Call me when you get home.', 'Turn to page twelve.', 'Pick up your toys, please.', 'Wear your helmet when you ride your bike.',
        'Count the apples in the basket.', 'Please lock the back door.', 'Sweep the kitchen floor.', 'Tie your shoelaces.',
        'Put the milk back in the fridge.', 'Please tell Dad that dinner is ready.', 'Draw a circle around the right answer.',
        'Plant the seeds in rows.', 'Take an umbrella with you.', 'Please feed the cat at six o’clock.', 'Save me a seat on the bus.',
        'Measure the table with a ruler.', 'Ask Ms. Diaz for a new worksheet.', 'Turn the music down a little.',
        'Please sign this card for Ms. Park.', 'Keep your eyes on the ball.',
        '*Tell me where you found the shell.', '*Please tell us what happened.', '*Show me how to fold a paper crane.',
        '*Ask Grandma if she wants tea.', '*Find out when the library closes.', '*Tell Leo why you are late.',
    ];
    // Exclamations: each shows strong feeling with clue words (What a…, How…, Wow, Oh no…).
    const E = [
        'What a huge wave that was!', 'How tall that giraffe is!', 'Wow, you won first prize!', 'Hooray, school is closed for snow!',
        'Oh no, I dropped my ice cream!', 'What a beautiful sunset!', 'Yikes, there is a bee in the car!', 'How fast that cheetah runs!',
        'Wow, the fireworks are so bright!', 'What a funny joke that was!', 'Ouch, I stubbed my toe!', 'Hooray, we won the championship!',
        'What a mess this room is!', 'How delicious this pie tastes!', 'Oh no, the milk spilled everywhere!', 'Wow, that roller coaster was amazing!',
        'What a cute puppy you have!', 'Yay, Grandma is here!', 'How cold the water is!', 'Whoa, that was a close call!',
        'What a long line this is!', 'Wow, it is snowing in April!', 'How quickly the summer went by!', 'Hooray, the package finally came!',
        'What an amazing magic trick!', 'Oh no, we missed the bus!', 'How bright the moon is tonight!', 'Wow, you built that all by yourself!',
        'What a great idea that is!', 'Yikes, the pot is boiling over!', 'How proud we are of you!', 'Whoa, that dog is as big as a pony!',
        'What a strange noise that was!', 'Hooray, it is my birthday!', 'Oh no, my kite is stuck in the tree!', 'How loud that thunder was!',
        'Wow, Leo can juggle five balls!', 'What a wonderful surprise!', 'Ouch, that pan is hot!', 'How happy the puppy looks!',
        'Yay, we get pizza for lunch!', 'What a lucky day this is!', 'Wow, the baby took her first steps!', 'How beautifully Mei sings!',
        'Hooray, the rain finally stopped!', 'Whoa, that lightning was bright!', 'What a brave firefighter she is!', 'Oh no, I forgot my lunch!',
        'How enormous that whale is!', 'Wow, the cake is taller than I am!',
    ];
    const parse = (arr, t) => arr.map(x => ({ t, tricky: x[0] === '*', s: x.replace(/^\*/, '') }));
    const BANK = { S: parse(S, 'S'), Q: parse(Q, 'Q'), C: parse(C, 'C'), E: parse(E, 'E') };
    const ALL = [...BANK.S, ...BANK.Q, ...BANK.C, ...BANK.E];
    const extraCaps = y => y.s.split(' ').filter((w, i) => i > 0 && /^[A-Z]/.test(w)).length;
    const WITHCAPS = ALL.filter(y => extraCaps(y) >= 1 && extraCaps(y) <= 2);
    const NAME = { S: 'statement', Q: 'question', C: 'command', E: 'exclamation' };
    const FORMAL = { S: 'declarative', Q: 'interrogative', C: 'imperative', E: 'exclamatory' };
    const MARKNAME = { '.': 'period ( . )', '?': 'question mark ( ? )', '!': 'exclamation point ( ! )' };
    const MARKS = ['period ( . )', 'question mark ( ? )', 'exclamation point ( ! )'];
    const TYPES = ['statement', 'question', 'command', 'exclamation'];
    const FORMALS = ['declarative', 'interrogative', 'imperative', 'exclamatory'];
    const markOf = t => ({ S: '.', Q: '?', C: '.', E: '!' })[t];
    const politeCmd = x => /please/i.test(x.s);

    const WHY = x => {
        if (x.t === 'S' && x.tricky) return `It <b>tells</b> us that someone wondered or asked something — it does not ask <i>you</i> a question. So it is a <b>statement</b> and ends with a period.`;
        if (x.t === 'C' && x.tricky) return `It starts by telling someone to do something (the hidden subject is <i>you</i>). The question word inside does not make it a question. It is a <b>command</b>.`;
        return {
            S: 'It <b>tells</b> something in a calm voice, so it is a <b>statement</b>. Statements end with a period.',
            Q: 'It <b>asks</b> something and wants an answer, so it is a <b>question</b>. Questions end with a question mark.',
            C: 'It tells someone <b>to do</b> something. The subject <i>you</i> is hidden. It is a <b>command</b>; a calm command ends with a period.',
            E: 'It shows <b>strong feeling</b> (surprise, joy, fear, or pain), so it is an <b>exclamation</b>. Exclamations end with an exclamation point.',
        }[x.t];
    };
    const capWhy = w => {
        const c = w.replace(/[.?!,]$/, '').replace(/(’s|'s|s)$/, '');
        if (/^I('|’|$)/.test(w)) return 'the word I is always a capital';
        if (/^(Mr|Ms|Mrs|Dr)\.$/.test(w)) return 'a title before a name gets a capital';
        if (/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|April)$/.test(c)) return 'days and months always get a capital';
        if (/^(Mom|Dad|Grandma|Grandpa)$/.test(c)) return 'it is used as a name here, so it gets a capital';
        if (/^(Spanish|Fahrenheit|Earth|North|Pole)$/.test(c)) return 'it is a proper noun (a name), so it gets a capital';
        return 'names always get a capital';
    };
    const typeHint = 'Ask yourself: does it TELL, ASK, BOSS (tell someone to do something), or SHOUT a strong feeling?';

    // Fragments for "sentence or not" (fragments are taught fully in Step 2).
    const FRAG = [
        'The big yellow bus.', 'Ran all the way home.', 'In the morning.', 'My best friend and I.', 'Under the kitchen table.',
        'Because it was cold.', 'A box of crayons.', 'Jumped into the pool.', 'After the game.', 'The tall man with the hat.',
        'Behind the old red barn.', 'Ate three slices of pizza.', 'When the bell rang.', 'Our new teacher.', 'Played with the kitten.',
        'At the end of the street.', 'Sleeping on the couch.', 'The funny clown at the party.', 'Before school on Monday.',
        'Built a sandcastle at the beach.', 'Two little ducks.', 'If it rains tomorrow.', 'Over the rainbow.', 'The smell of fresh bread.',
        'Laughed at the joke.', 'During the long car ride.', 'My grandma’s garden.', 'Swam across the lake.', 'Since last summer.',
        'The noisy crowd at the game.', 'Painted a picture of a horse.', 'Next to the library.', 'A cold glass of milk.',
        'Climbed to the top of the hill.', 'Until the movie ended.', 'Every Saturday morning.',
    ];
    const SHORT = ['Sit down.', 'Birds sing.', 'Stop here.', 'Dogs bark.', 'Come in.', 'It snowed.', 'We won.', 'Listen carefully.', 'Fish swim.', 'She laughed.'];

    // Statement ↔ question by moving the helping verb or the verb be. [subject as it appears mid-sentence, verb, rest]
    const FLIP = [
        ['the library', 'is', 'open today'], ['Maya', 'can', 'swim across the pool'], ['the cookies', 'are', 'ready'],
        ['Leo', 'will', 'be at the party'], ['your sister', 'was', 'at the game'], ['the train', 'has', 'left the station'],
        ['we', 'are', 'going to the zoo'], ['the puppy', 'is', 'sleeping'], ['Grandpa', 'can', 'fix the bike'],
        ['the store', 'will', 'be open on Sunday'], ['they', 'were', 'late for school'], ['the soup', 'is', 'too salty'],
        ['Omar', 'has', 'finished his homework'], ['the twins', 'are', 'in the same class'], ['Priya', 'was', 'the first one here'],
        ['the bus', 'will', 'stop at the corner'], ['the movie', 'is', 'starting now'], ['Carlos', 'can', 'play the guitar'],
        ['the birds', 'have', 'built a nest'], ['it', 'is', 'going to rain'], ['the water', 'was', 'cold'],
        ['Ms. Park', 'will', 'read us a story'], ['the kittens', 'are', 'hungry'], ['Zoe', 'has', 'seen this movie'],
        ['the pool', 'is', 'closed today'], ['you', 'can', 'come with us'], ['the ice', 'was', 'thick enough to skate on'],
        ['the game', 'will', 'start at noon'], ['Mei', 'is', 'your partner'], ['the stars', 'are', 'out tonight'],
        ['the baby', 'was', 'crying'], ['Dad', 'has', 'packed the car'], ['the museum', 'is', 'free on Mondays'],
        ['Kenji', 'will', 'bring the snacks'], ['the plants', 'have', 'grown taller'], ['the cake', 'is', 'in the oven'],
        ['your brother', 'can', 'ride a bike'], ['the roads', 'were', 'icy this morning'], ['Ava', 'was', 'in the school play'],
        ['the dog', 'can', 'catch a flying disc'], ['the bakery', 'will', 'open early tomorrow'], ['the ducks', 'are', 'swimming in the pond'],
    ];
    // "You …" statements that become commands when "You" is dropped.
    const YOU = [
        'feed the fish before school', 'walk the dog after school', 'water the plants on Monday', 'make your bed every morning',
        'set the table for dinner', 'wear your helmet on your bike', 'take out the trash after lunch', 'brush your teeth before bed',
        'sweep the kitchen floor', 'wash your hands before you eat', 'read for twenty minutes every night', 'clean your room on Saturday',
        'hang your backpack on the hook', 'put the dishes in the sink', 'help your sister with her puzzle', 'close the door quietly',
        'carry the groceries inside', 'practice the piano after dinner', 'pack your lunch the night before', 'turn off the water while you brush',
    ];

    // ── Write the question for the answer: [answer with {asked-about part}, first word, question] ──
    const ASKQ = [
        ['The bus leaves {at eight}.', 'When', 'When does the bus leave?'], ['{Yes}, the kitten is asleep.', 'Is', 'Is the kitten asleep?'],
        ['{Maya} found the key.', 'Who', 'Who found the key?'], ['{Yes}, she likes plums.', 'Does', 'Does she like plums?'],
        ['Leo lives {on Pine Street}.', 'Where', 'Where does Leo live?'], ['The twins ate {tacos} for dinner.', 'What', 'What did the twins eat for dinner?'],
        ['{Yes}, Omar can whistle.', 'Can', 'Can Omar whistle?'], ['The game starts {at noon}.', 'When', 'When does the game start?'],
        ['{Yes}, the store was open.', 'Was', 'Was the store open?'], ['{Grandma} baked the pie.', 'Who', 'Who baked the pie?'],
        ['The cat is hiding {under the bed}.', 'Where', 'Where is the cat hiding?'], ['{Yes}, Dad fixed the sink.', 'Did', 'Did Dad fix the sink?'],
        ['Ava chose {the blue} paint.', 'Which', 'Which paint did Ava choose?'], ['The baby is crying {because she is hungry}.', 'Why', 'Why is the baby crying?'],
        ['{Yes}, they will come to the party.', 'Will', 'Will they come to the party?'], ['The puppy weighs {ten pounds}.', 'How much', 'How much does the puppy weigh?'],
        ['Jamal has {three} sisters.', 'How many', 'How many sisters does Jamal have?'], ['{Yes}, the twins are in fourth grade.', 'Are', 'Are the twins in fourth grade?'],
        ['That is {Mia’s} backpack.', 'Whose', 'Whose backpack is that?'], ['{Yes}, Ben plays the drums.', 'Does', 'Does Ben play the drums?'],
        ['The movie ended {at nine}.', 'When', 'When did the movie end?'], ['{Priya} won the spelling bee.', 'Who', 'Who won the spelling bee?'],
        ['The fish live {in the pond}.', 'Where', 'Where do the fish live?'], ['{Yes}, the kids finished their project.', 'Did', 'Did the kids finish their project?'],
        ['Leo is reading {a mystery book}.', 'What', 'What is Leo reading?'], ['The bell rang {at three}.', 'When', 'When did the bell ring?'],
        ['{Yes}, the water is cold.', 'Is', 'Is the water cold?'], ['Mr. Ruiz teaches {music}.', 'What', 'What does Mr. Ruiz teach?'],
        ['The kite got stuck {in the tree}.', 'Where', 'Where did the kite get stuck?'], ['{Yes}, Grandpa has a boat.', 'Does', 'Does Grandpa have a boat?'],
        ['{Sofia} sings in the choir.', 'Who', 'Who sings in the choir?'], ['The bus was late {because of the snow}.', 'Why', 'Why was the bus late?'],
        ['{Yes}, the owls hunt at night.', 'Do', 'Do the owls hunt at night?'], ['The library closes {at six}.', 'When', 'When does the library close?'],
    ];
    // ── Tag questions: [statement, right tag, wrong tags] ──
    const TAGS = [
        ['It’s cold today', 'isn’t it', ['is it', 'doesn’t it']], ['You can swim', 'can’t you', ['can you', 'don’t you']], ['Sam likes pizza', 'doesn’t he', ['does he', 'isn’t he']],
        ['They aren’t home yet', 'are they', ['aren’t they', 'do they']], ['We won the game', 'didn’t we', ['did we', 'weren’t we']], ['The movie was fun', 'wasn’t it', ['was it', 'didn’t it']],
        ['You don’t like spiders', 'do you', ['don’t you', 'are you']], ['Mia has a new bike', 'doesn’t she', ['does she', 'isn’t she']], ['The bus will come soon', 'won’t it', ['will it', 'doesn’t it']],
        ['Leo isn’t sick', 'is he', ['isn’t he', 'does he']], ['You finished your homework', 'didn’t you', ['did you', 'aren’t you']], ['Dogs can’t climb trees', 'can they', ['can’t they', 'do they']],
        ['The cookies smell good', 'don’t they', ['do they', 'aren’t they']], ['Your mom is a nurse', 'isn’t she', ['is she', 'doesn’t she']], ['We should go now', 'shouldn’t we', ['should we', 'don’t we']],
        ['It rained all night', 'didn’t it', ['did it', 'wasn’t it']], ['You’re coming with us', 'aren’t you', ['are you', 'don’t you']], ['Kim wasn’t at school', 'was she', ['wasn’t she', 'did she']],
        ['Grandpa can fix it', 'can’t he', ['can he', 'doesn’t he']], ['The twins live next door', 'don’t they', ['do they', 'aren’t they']], ['That was easy', 'wasn’t it', ['was it', 'isn’t it']],
        ['You haven’t seen my keys', 'have you', ['haven’t you', 'did you']], ['Ava will be there', 'won’t she', ['will she', 'isn’t she']], ['Owls hunt at night', 'don’t they', ['do they', 'aren’t they']],
        ['The pool isn’t open', 'is it', ['isn’t it', 'does it']], ['We need more glue', 'don’t we', ['do we', 'aren’t we']], ['Your brother plays soccer', 'doesn’t he', ['does he', 'isn’t he']],
        ['The store closes at nine', 'doesn’t it', ['does it', 'isn’t it']], ['You didn’t forget', 'did you', ['didn’t you', 'do you']], ['It’s going to snow', 'isn’t it', ['is it', 'won’t it']],
    ];
    // ── Unscramble: correct sentences; the first word keeps its capital and the end mark is its own tile ──
    const SCRAMBLE = [
        'Sunflowers grew in the garden.', 'Where did you put my shoes?', 'The puppy chased its tail.', 'Please close the back door.', 'Can you help me carry this?',
        'What a beautiful rainbow that is!', 'My brother plays the drums.', 'Is the library open today?', 'Hang your coat on the hook.', 'How fast the cheetah runs!',
        'Our class planted six trees.', 'Did Grandma bake these cookies?', 'The baby fell asleep.', 'Who ate the last apple?', 'Wash your hands before lunch.',
        'Bees make sweet honey.', 'Why is the sky blue?', 'Do you like green apples?', 'Feed the cat after school.', 'My grandma lives in Texas.',
        'What a funny joke that was!', 'Are your cousins coming over?', 'The frog jumped into the pond.', 'How did the dog get out?', 'Leo found a shiny penny.',
        'How tall that tree is!', 'Will the store be open?', 'Bring your lunch on Friday.',
    ];

    // Paragraphs for the proofreading passage: [sentence without end mark, type].
    const PARAS = [
        { title: 'The Runaway Hamster', s: [['Our hamster, Peanut, got out of his cage last night', 'S'], ['Where could he be', 'Q'], ['Look under every bed', 'C'], ['We searched the whole house for an hour', 'S'], ['Wow, he was asleep inside my slipper', 'E']] },
        { title: 'Pancake Morning', s: [['Dad makes pancakes every Sunday', 'S'], ['Do you want blueberries in yours', 'Q'], ['Please pass the syrup', 'C'], ['How fluffy these pancakes are', 'E'], ['I ate four of them', 'S']] },
        { title: 'The Science Fair', s: [['Our class had a science fair on Friday', 'S'], ['What did you build for it', 'Q'], ['Priya made a model of a volcano', 'S'], ['Stand back when it erupts', 'C'], ['What a mess the red foam made', 'E']] },
        { title: 'A Snowy Day', s: [['Snow fell all night long', 'S'], ['Is school closed today', 'Q'], ['Hooray, we get a snow day', 'E'], ['Put on your boots and mittens', 'C'], ['We built a snowman with a carrot nose', 'S']] },
        { title: 'Planting Seeds', s: [['Our class is planting a garden', 'S'], ['Which seeds should we use', 'Q'], ['Dig a small hole for each seed', 'C'], ['Water the seeds every morning', 'C'], ['Wow, the first sprouts came up in a week', 'E']] },
        { title: 'The Lost Ball', s: [['Jamal kicked the ball over the fence', 'S'], ['Who lives in that yellow house', 'Q'], ['Please knock on the door', 'C'], ['A kind woman tossed the ball back', 'S'], ['What a relief that was', 'E']] },
        { title: 'At the Aquarium', s: [['We visited the aquarium on Saturday', 'S'], ['Have you ever seen a real shark', 'Q'], ['How huge that shark was', 'E'], ['Stay behind the yellow line', 'C'], ['The jellyfish glowed in the dark tank', 'S']] },
        { title: 'Birthday Surprise', s: [['Today is Mom’s birthday', 'S'], ['Can you keep a secret', 'Q'], ['Hide the cake in the garage', 'C'], ['Mom walked in and saw the balloons', 'S'], ['Oh my, what a wonderful surprise', 'E']] },
        { title: 'The Thunderstorm', s: [['Dark clouds rolled over the hills', 'S'], ['Did you hear that thunder', 'Q'], ['Close all the windows', 'C'], ['How loud the rain is on the roof', 'E'], ['The storm was over by dinner', 'S']] },
        { title: 'Library Day', s: [['Every Tuesday our class goes to the library', 'S'], ['Which book will you choose this week', 'Q'], ['Please return your old books first', 'C'], ['Mei found a book about space', 'S'], ['Wow, it has pictures of every planet', 'E']] },
        { title: 'Camping Trip', s: [['My family went camping by the lake', 'S'], ['Where should we put the tent', 'Q'], ['Hand me the tent poles', 'C'], ['What a bright sky full of stars we saw', 'E'], ['We roasted marshmallows before bed', 'S']] },
        { title: 'The New Puppy', s: [['We brought home a puppy named Biscuit', 'S'], ['What should we feed him', 'Q'], ['Fill his water bowl, please', 'C'], ['Oh no, he chewed my shoelace', 'E'], ['Biscuit fell asleep on my lap', 'S']] },
        { title: 'Field Day', s: [['Field day was on the last week of school', 'S'], ['Did your team win the sack race', 'Q'], ['Grab a sack and hop to the line', 'C'], ['Yikes, Leo fell into the grass', 'E'], ['Everyone laughed, and Leo laughed too', 'S']] },
        { title: 'Baking Bread', s: [['Grandma taught me how to bake bread', 'S'], ['How long does the dough need to rise', 'Q'], ['Knead the dough for ten minutes', 'C'], ['How good the kitchen smells', 'E'], ['We shared the warm bread with our neighbors', 'S']] },
    ];

    // Topics with a model answer (one sentence of each type) for the open writing task.
    const TOPICS = [
        ['a snowy day', ['Snow covered our whole yard this morning.', 'Do you want to build a snowman with me?', 'Grab your mittens and boots.', 'What a perfect day for sledding!']],
        ['a trip to the zoo', ['We went to the zoo on Saturday.', 'Have you ever seen a real tiger?', 'Stay close to the group.', 'Wow, that elephant is enormous!']],
        ['your favorite food', ['My favorite food is spaghetti with meatballs.', 'What is your favorite food?', 'Please pass the cheese.', 'How delicious this sauce is!']],
        ['a pet', ['My cat, Pepper, sleeps on my bed every night.', 'Does your pet do any tricks?', 'Fill the water bowl every morning.', 'What a cute little nose she has!']],
        ['the first day of school', ['I met my new teacher on the first day of school.', 'Which class are you in?', 'Put your name on your folder.', 'Wow, our classroom has a fish tank!']],
        ['a birthday party', ['My sister turned eight on Sunday.', 'Did you bring a present?', 'Light the candles on the cake.', 'Hooray, it is time for cake!']],
        ['a rainy day', ['It rained all afternoon.', 'Where is my umbrella?', 'Wipe your wet shoes on the mat.', 'Oh no, my socks are soaked!']],
        ['the beach', ['We built a sandcastle at the beach.', 'Can you see the dolphins?', 'Put on your sunscreen.', 'What a giant wave that was!']],
        ['a soccer game', ['Our team played soccer after school.', 'Who scored the first goal?', 'Pass the ball to Maya.', 'Hooray, we won the game!']],
        ['a camping trip', ['My family set up a tent by the lake.', 'Did you bring the flashlight?', 'Gather some sticks for the fire.', 'How bright the stars are tonight!']],
        ['a garden', ['Grandma grows tomatoes in her garden.', 'When will the strawberries be ripe?', 'Water the plants every morning.', 'Wow, that pumpkin is huge!']],
        ['outer space', ['The moon goes around Earth.', 'Which planet has rings?', 'Look through the telescope.', 'What a bright full moon!']],
        ['a library visit', ['Our class visits the library on Tuesdays.', 'Can I borrow two books this week?', 'Please return your books on time.', 'Wow, this book has a pop-up dragon!']],
        ['cooking with family', ['Dad and I made tacos for dinner.', 'Do you like spicy salsa?', 'Chop the tomatoes into small pieces.', 'How good the kitchen smells!']],
        ['a windy day', ['The wind blew leaves all over the yard.', 'Can we fly our kite today?', 'Hold the string tightly.', 'Whoa, the kite is so high!']],
        ['a field trip', ['Our class took a bus to the science museum.', 'Did you see the dinosaur bones?', 'Stay with your buddy.', 'What an amazing trip that was!']],
    ];

    const cmdAccept = s => [s, body(s) + '!'];
    const accepts = x => (x.t === 'C' ? cmdAccept(x.s) : [x.s]);

    // ── Topic tags: the sheet builder never puts two items built on the same sentence (or word) on one sheet. ──
    const sentKey = s => String(s).replace(/<[^>]+>/g, ' ').replace(/^\s*\d+ mistakes:/, '').replace(/\([^)]*\)/g, ' ')
        .toLowerCase().replace(/[^a-z ]+/g, '').split(/\s+/).filter(Boolean).sort().join(' ');
    const byQ = it => 's-' + sentKey(it.q);
    const byAns = it => 's-' + sentKey(it.ans.canon);
    const TOPIC = {
        'name-type': byQ, 'end-mark': byQ, 'sentence-or-not': byQ, 'capital-end': byQ, 'fix-end-mark': byQ,
        'type-formal': byQ, 'find-type': byAns, 'correct-sentence': byQ,
    };
    const withTopics = L => {
        for (const g of L.practice) {
            const f = TOPIC[g.id];
            if (!f) continue;
            const gen = g.gen;
            g.gen = rng => { const it = gen(rng); it.topic = f(it); return it; };
        }
        return L;
    };

    LA.register(withTopics({
        course: 'grammar',
        id: 1,
        goals: [
            'Tell a <b>complete sentence</b> from a group of words that is not one.',
            'Name the four kinds of sentences: <b>statement, question, command, exclamation</b>.',
            'Choose the right <b>end mark</b> (. ? !) and begin every sentence with a <b>capital letter</b>.',
            'Change a sentence from one type to another, and write each type yourself.',
        ],
        reminder: 'Statement tells (.) · Question asks (?) · Command bosses (. — the subject "you" is hidden) · Exclamation shouts a strong feeling (!). Every sentence starts with a capital letter.',
        tutorial: [
            {
                h: 'What is a sentence?',
                html: `<p>A <b>sentence</b> is a group of words that tells a <b>complete thought</b>. When you read it, you are not left
                    wondering "Who?" or "What happened?"</p>
                    <div class="la-key">Every sentence <b>begins with a capital letter</b> and <b>ends with an end mark</b>: a period ( . ),
                    a question mark ( ? ), or an exclamation point ( ! ).</div>
                    <div class="la-cols"><div><h4>✅ Sentences</h4><p>The puppy chewed my shoe.<br>Birds sing.<br>Sit down.</p></div>
                    <div><h4>❌ Not sentences</h4><p>The big yellow bus. <i>(What about it?)</i><br>Ran all the way home. <i>(Who ran?)</i><br>Under the table. <i>(What is there?)</i></p></div></div>
                    <p>A sentence can be very short. <i>Birds sing.</i> is only two words, but it is a complete thought. A group of words
                    that is <i>not</i> a complete thought is called a <b>fragment</b>. You will learn to fix fragments in Step 2.</p>`,
            },
            {
                h: 'The four kinds of sentences',
                html: `<p>Sentences do four different jobs. Each job has its own end mark.</p>
                    <table><tr><th>Kind</th><th>Its job</th><th>End mark</th><th>Example</th></tr>
                    <tr><td><b>Statement</b></td><td>tells something</td><td>period .</td><td>The library opens at nine.</td></tr>
                    <tr><td><b>Question</b></td><td>asks something</td><td>question mark ?</td><td>When does the library open?</td></tr>
                    <tr><td><b>Command</b></td><td>tells someone to do something</td><td>period . (or ! if it is urgent)</td><td>Please return your books.</td></tr>
                    <tr><td><b>Exclamation</b></td><td>shows strong feeling</td><td>exclamation point !</td><td>What a huge library this is!</td></tr></table>
                    <div class="la-tip"><b>Memory trick: Tell · Ask · Boss · Shout.</b> A statement <b>tells</b>, a question <b>asks</b>, a command
                    <b>bosses</b> someone around, and an exclamation <b>shouts</b> a feeling.</div>
                    <p>In grades 4 and up, you will also hear the formal names:</p>
                    <table><tr><th>Everyday name</th><th>Formal name</th><th>Memory hook</th></tr>
                    <tr><td>statement</td><td><b>declarative</b></td><td>it <i>declares</i> (tells) a fact</td></tr>
                    <tr><td>question</td><td><b>interrogative</b></td><td>detectives <i>interrogate</i> (ask questions)</td></tr>
                    <tr><td>command</td><td><b>imperative</b></td><td>an <i>emperor</i> gives orders</td></tr>
                    <tr><td>exclamation</td><td><b>exclamatory</b></td><td>it <i>exclaims</i> (cries out)</td></tr></table>`,
            },
            {
                h: 'Statements and questions',
                html: `<p>A <b>statement</b> tells a fact, an idea, or what happened. It ends with a period.</p>
                    <p>A <b>question</b> asks for an answer. Many questions begin with a <b>question word</b> or with a <b>verb</b>:</p>
                    <div class="la-chips"><span>who</span><span>what</span><span>where</span><span>when</span><span>why</span><span>how</span><span>which</span><span>is / are</span><span>do / does / did</span><span>can / will</span><span>have / has</span></div>
                    <p><span class="hl3">Is</span> the soup ready? &nbsp; <span class="hl3">Where</span> do bats sleep? &nbsp; <span class="hl3">Can</span> you whistle?</p>
                    <div class="la-warn"><b>Common mistake:</b> a sentence that only <b>tells about</b> a question is a statement.
                    <br>❌ I wonder if it will snow tomorrow<b>?</b><br>✅ I wonder if it will snow tomorrow<b>.</b>
                    <br>Nobody is being asked anything — the sentence <i>tells</i> what I wonder. The same goes for
                    <i>She asked if the pool was open.</i> and <i>Zoe wants to know when the movie starts.</i></div>
                    <div class="la-tip"><b>Test:</b> Could someone answer it with "yes," "no," or a fact? Then it is a question.</div>`,
            },
            {
                h: 'Two kinds of questions — and some look-alikes',
                html: `<table><tr><th>Kind</th><th>Starts with</th><th>Answer</th><th>Example</th></tr>
                    <tr><td><b>Yes/no question</b></td><td>a helping verb: is, are, was, do, does, did, can, will</td><td>yes or no</td><td><b>Is</b> the kitten asleep?</td></tr>
                    <tr><td><b>Information question</b></td><td>a question word: who, what, when, where, why, how, which, whose</td><td>a fact</td><td><b>When</b> does the bus leave?</td></tr></table>
                    <p><b>Making a question by moving one word.</b> With <i>is, are, was, can, will</i>, swap the helper and the subject: The cat <b>is</b> asleep. → <b>Is</b> the cat asleep?
                    With any other verb, add <b>do, does</b> or <b>did</b> — and put the main verb back in its <b>plain form</b>:</p>
                    <div class="la-rule">She like<b>s</b> plums. → <b>Does</b> she <b>like</b> plums? &nbsp; (not <s>Does she likes plums?</s>)</div>
                    <p><b>Tag questions</b> add a tiny question to the end of a statement. A comma goes before the tag, and the sentence ends with ?:
                    <i>It's cold<b>,</b> isn't it?</i> · <i>You can swim<b>,</b> can't you?</i> A yes statement gets a no tag; a no statement gets a yes tag.</p>
                    <div class="la-warn"><b>Indirect questions end with a period.</b> <i>I wonder where the key is.</i> · <i>She asked whether we were ready.</i>
                    These sentences <b>tell</b> about a question; nobody is being asked, so they are statements.</div>`,
            },
            {
                h: 'Commands: the hidden "you"',
                html: `<p>A <b>command</b> (also called a request) tells someone to do something. It usually starts with a verb, an action word.</p>
                    <div class="la-rule">(You) Feed the fish. &nbsp;|&nbsp; (You) Please pass the salt. &nbsp;|&nbsp; (You) Line up at the door.</div>
                    <p>Where is the subject? It is <b>hidden</b>! The subject of every command is <b>you</b>, the person being told.
                    That is why <i>Sit down.</i> is a complete sentence even though it is only two words.</p>
                    <ul><li>Most commands end with a <b>period</b>: <i>Hang up your coat.</i></li>
                    <li>A command said with strong feeling or danger can end with <b>!</b>: <i>Watch out for that car!</i></li>
                    <li>Adding <i>please</i> makes a polite command, and it still ends with a period: <i>Please sit down.</i></li>
                    <li>Commands can start with <b>Let's</b> (let us) when you include yourself: <i>Let's clean up together.</i></li></ul>
                    <div class="la-warn"><b>Tricky ones:</b> <i>Tell me where you found the shell.</i> has the word <i>where</i>, but it
                    is <b>not</b> a question. It starts with the verb <i>Tell</i> and tells someone to do something, so it is a command
                    with a period.</div>`,
            },
            {
                h: 'Exclamations: strong feelings',
                html: `<p>An <b>exclamation</b> shows strong feeling: surprise, joy, excitement, fear, or pain. It ends with an
                    <b>exclamation point</b>.</p>
                    <p>Clue words often give it away:</p>
                    <div class="la-chips"><span>What a …!</span><span>How …!</span><span>Wow,</span><span>Hooray,</span><span>Oh no,</span><span>Yikes,</span><span>Ouch,</span><span>Whoa,</span></div>
                    <p><i>What a huge wave that was!</i> &nbsp; <i>Oh no, I dropped my ice cream!</i> &nbsp; <i>Ouch, that pan is hot!</i></p>
                    <div class="la-cols"><div><h4>Question</h4><p><span class="hl3">How tall is</span> that giraffe?</p><p>The verb <i>is</i> comes <b>before</b> the subject. It asks.</p></div>
                    <div><h4>Exclamation</h4><p><span class="hl2">How tall</span> that giraffe <span class="hl2">is</span>!</p><p>The verb <i>is</i> comes <b>at the end</b>. It shouts amazement.</p></div></div>
                    <div class="la-warn"><b>Don't overdo it!</b> If every sentence ends with !, none of them feels exciting. Save the
                    exclamation point for real feelings, and use only one: <i>Wow!</i> not <i>Wow!!!</i></div>`,
            },
            {
                h: 'Changing one kind into another',
                html: `<p>You can turn one kind of sentence into another by moving or adding words.</p>
                    <table><tr><th>Change</th><th>How</th><th>Example</th></tr>
                    <tr><td>statement → question</td><td>Move the verb (<i>is, are, was, can, will, has</i>) to the front. Change . to ?</td><td>The pool <b>is</b> open. → <b>Is</b> the pool open?</td></tr>
                    <tr><td>question → statement</td><td>Move the verb back after the subject. Change ? to .</td><td><b>Can</b> Maya swim? → Maya <b>can</b> swim.</td></tr>
                    <tr><td>statement → command</td><td>Take away the subject <i>You</i>. Start with the verb.</td><td>You feed the fish. → Feed the fish.</td></tr>
                    <tr><td>statement → exclamation</td><td>Add <i>What a…</i>, <i>How…</i>, or a feeling word. Use !</td><td>The wave was huge. → What a huge wave that was!</td></tr></table>
                    <div class="la-tip">When the subject moves away from the front, it loses its capital letter (unless it is a name):
                    <i>The pool is open.</i> → <i>Is <b>t</b>he pool open?</i> but <i>Maya can swim.</i> → <i>Can <b>M</b>aya swim?</i></div>`,
            },
            {
                h: 'Putting it together: check every sentence',
                html: `<p>When you write or proofread, check each sentence with these four questions:</p>
                    <ol><li><b>Is it a complete thought?</b> Does it tell who or what, and what happens?</li>
                    <li><b>Does it start with a capital letter?</b> (And is the word <i>I</i> always a capital?)</li>
                    <li><b>What is its job?</b> Tell, ask, boss, or shout?</li>
                    <li><b>Does it have the matching end mark?</b> . ? or !</li></ol>
                    <div class="la-model">Our class went to the aquarium. Have you ever seen a real shark? Stay behind the yellow line.
                    Wow, that shark was huge!</div>
                    <p>This little paragraph uses all four kinds. Mixing kinds of sentences makes your writing more lively.</p>
                    <div class="la-tip"><b>Read it aloud.</b> Your voice goes <i>up</i> at the end of most questions, stays calm for
                    statements and commands, and gets loud and excited for exclamations.</div>`,
            },
        ],
        summary: [
            { topic: 'A sentence', points: ['A complete thought', 'Starts with a capital letter', 'Ends with . ? or !'] },
            { topic: 'Statement & question', points: ['Statement tells → .', 'Question asks → ? (yes/no or who/what/when…)', 'Does she like… (not likes); tag: It’s cold, isn’t it?', '"I wonder if…" only tells → .'] },
            { topic: 'Command', points: ['Tells someone to do something', 'Hidden subject: you', 'Usually . (! if urgent)'] },
            { topic: 'Exclamation', points: ['Strong feeling → !', 'Clues: What a…, How…, Wow, Oh no', 'How tall that is! vs. How tall is that?'] },
        ],
        examples: [
            {
                title: 'Name the kind of sentence', q: 'What kind of sentence is this? <i>Please hand me the glue.</i>',
                steps: ['Does it tell, ask, boss, or shout?', 'It tells someone to <b>do</b> something: hand me the glue.', 'The subject is the hidden <i>you</i> — (You) please hand me the glue.'],
                answer: 'A <b>command</b>.',
            },
            {
                title: 'Choose the end mark', q: 'Which end mark does this sentence need? <i>What a huge wave that was</i>',
                steps: ['Look for clue words: it begins with <b>What a</b>.', 'It is not asking anything — it shouts amazement.', 'Strong feeling = exclamation = exclamation point.'],
                answer: '<b>What a huge wave that was!</b>',
            },
            {
                title: 'A tricky "question"', q: 'Is the end mark right? <i>I wonder if it will snow tomorrow?</i>',
                steps: ['Is anybody being asked something? No — the sentence tells what I wonder.', 'A sentence that tells about a question is a statement.', 'Statements end with a period.'],
                answer: '<b>I wonder if it will snow tomorrow.</b>',
            },
            {
                title: 'Capital and end mark', q: 'Rewrite with a capital letter and the correct end mark: <i>where did Omar put the scissors</i>',
                steps: ['The first word needs a capital: <b>W</b>here.', '<i>Omar</i> is a name, so it keeps its capital.', 'It starts with the question word <i>Where</i> and asks something → question mark.'],
                answer: '<b>Where did Omar put the scissors?</b>',
            },
            {
                title: 'Statement → question', q: 'Change into a question by moving the verb <b>can</b> to the front: <i>Carlos can play the guitar.</i>',
                steps: ['Find the verb to move: <b>can</b>.', 'Put it first and give it the capital: <b>Can</b> Carlos…', '<i>Carlos</i> is a name, so he keeps his capital. End with a question mark.'],
                answer: '<b>Can Carlos play the guitar?</b>',
            },
            {
                title: 'Write the question', q: 'Write the question this sentence answers, starting with <b>When</b>: <i>The bus leaves <b>at eight</b>.</i>',
                steps: ['The bold part (<i>at eight</i>) is a time, so the question word is <b>When</b>.', 'There is no is/can/will to move, so add <b>does</b> (one bus, present time).', 'With <i>does</i>, the verb goes back to its plain form: <i>leave</i>, not <i>leaves</i>.'],
                answer: '<b>When does the bus leave?</b>',
            },
            {
                title: 'Correct the sentence (3 mistakes)', q: 'Fix all 3 mistakes: <i>noah and i walked to school together?</i>',
                steps: ['First word: <i>noah</i> → <b>Noah</b> (first word, and a name).', 'The word <i>i</i> is always a capital: <b>I</b>.', 'It tells something, so it is a statement → period, not a question mark.'],
                answer: '<b>Noah and I walked to school together.</b>',
            },
        ],
        practice: [
            {
                id: 'name-type', name: 'What kind of sentence?', level: 1,
                directions: 'Read each sentence. Circle the kind of sentence it is.',
                gen(rng) {
                    const t = rng.pick(['S', 'Q', 'C', 'E']);
                    const x = rng.pick(BANK[t]);
                    return { q: `<i>${x.s}</i>`, ans: LA.mc(null, NAME[t], TYPES, { keepOrder: true }), hint: typeHint, sol: WHY(x) };
                },
            },
            {
                id: 'end-mark', name: 'Choose the end mark', level: 1,
                directions: 'Which end mark does each sentence need? Circle it.',
                gen(rng) {
                    const t = rng.pick(['S', 'Q', 'C', 'E', 'S', 'Q']);
                    const pool = t === 'C' ? BANK.C.filter(politeCmd) : BANK[t];
                    const x = rng.pick(pool);
                    return {
                        q: `<i>${body(x.s)}</i> ${LA.blank}`,
                        ans: LA.mc(null, MARKNAME[markOf(t)], MARKS, { keepOrder: true, inline: true }),
                        hint: 'First decide the job: does it tell, ask, give an order, or show strong feeling?',
                        sol: `${WHY(x)}<br>→ <b>${x.s}</b>`,
                    };
                },
            },
            {
                id: 'sentence-or-not', name: 'Sentence or not?', level: 1,
                directions: 'Is each group of words a complete sentence? Circle Sentence or Not a sentence.',
                gen(rng) {
                    if (rng.bool(0.5)) {
                        const f = rng.pick(FRAG);
                        return {
                            q: `<i>${f}</i>`, ans: LA.choice2('Not a sentence', ['Sentence', 'Not a sentence']),
                            hint: 'Ask: Who or what is it about? What happens? Does it make sense all by itself?',
                            sol: `"${f}" is not a complete thought — ${/^(Because|When|If|After|Before|Since|Until|During|In|Under|Behind|At|Over|Next|Every)/.test(f) ? 'it only tells when, where, or why. We still do not know who did what.' : /^[A-Z][a-z]+ed |^(Ran|Ate|Swam|Built|Climbed|Laughed|Played|Painted|Jumped|Sleeping)/.test(f) ? 'we do not know <b>who</b> did it.' : 'it names someone or something but never tells what they do or are.'} It is a fragment.`,
                        };
                    }
                    const pool = rng.bool(0.3) ? SHORT : [...S, ...Q, ...C].map(s => s.replace(/^\*/, ''));
                    const s = rng.pick(pool);
                    const cmd = C.map(c => c.replace(/^\*/, '')).includes(s) || /^(Sit|Stop|Come|Listen)/.test(s);
                    return {
                        q: `<i>${s}</i>`, ans: LA.choice2('Sentence', ['Sentence', 'Not a sentence']),
                        hint: 'Ask: Who or what is it about? What happens? Does it make sense all by itself?',
                        sol: cmd ? `It is a complete command. The subject is the hidden <i>you</i>: (You) ${lowerFirst(s)}` : `It tells who or what and what happens (or asks about it), so it is a complete thought.`,
                    };
                },
            },
            {
                id: 'unscramble', name: 'Unscramble the sentence', level: 1,
                directions: 'Put the words in order to make a sentence. The word with the capital letter goes first; the end mark goes last.',
                gen(rng) {
                    const sent = rng.pick(SCRAMBLE);
                    const end = sent.slice(-1), words = sent.slice(0, -1).split(' ');
                    let mixed = rng.shuffle(words);
                    if (mixed.join(' ') === words.join(' ')) mixed = mixed.slice(1).concat(mixed[0]);
                    const kind = end === '?' ? 'a question' : end === '!' ? 'an exclamation' : /^(Please|Hang|Wash|Feed|Bring)$/.test(words[0]) ? 'a command' : 'a statement';
                    return {
                        topic: 's-' + sentKey(sent),
                        q: [...mixed, end].map(w => `<b>${w}</b>`).join(' / '), ans: LA.rewrite(sent),
                        hint: 'Start with the capitalized word. Who or what is it about? What happens? Put the end mark last.',
                        sol: `<b>${sent}</b> It is ${kind}.`,
                    };
                },
            },
            {
                id: 'capital-end', name: 'Add the capital and end mark', level: 2,
                directions: 'Rewrite each sentence. Begin with a capital letter and add the correct end mark.',
                gen(rng) {
                    const t = rng.pick(['S', 'Q', 'C', 'E']);
                    const x = rng.pick(BANK[t]);
                    return {
                        q: `<i>${lowerFirst(body(x.s))}</i>`,
                        ans: LA.rewrite(x.s, accepts(x)),
                        hint: 'Capital letter first. Then decide: tell, ask, boss, or shout?',
                        sol: `${WHY(x)}${t === 'C' ? ' (An exclamation point is also OK if it is said with strong feeling.)' : ''}`,
                    };
                },
            },
            {
                id: 'fix-end-mark', name: 'Fix the end mark', level: 2,
                directions: 'The end mark is wrong. Rewrite each sentence with the correct end mark.',
                gen(rng) {
                    const tricky = rng.bool(0.4);
                    const t = tricky ? rng.pick(['S', 'C']) : rng.pick(['S', 'Q', 'C', 'E']);
                    const x = rng.pick(BANK[t].filter(y => y.tricky === tricky || (!tricky && !y.tricky)));
                    const wrong = { S: tricky ? '?' : rng.pick(['?', '!']), Q: rng.pick(['.', '!']), C: '?', E: '.' }[t];
                    return {
                        q: `<i>${body(x.s)}${wrong}</i>`,
                        ans: LA.rewrite(x.s, accepts(x)),
                        hint: x.tricky ? 'Read it carefully. Is anybody really being asked something?' : 'What is the job of this sentence: tell, ask, boss, or shout?',
                        sol: WHY(x),
                    };
                },
            },
            {
                id: 'type-formal', name: 'Formal names', level: 2,
                directions: 'Circle the formal name of each kind of sentence: declarative, interrogative, imperative, or exclamatory.',
                gen(rng) {
                    const t = rng.pick(['S', 'Q', 'C', 'E']);
                    const x = rng.pick(BANK[t]);
                    return {
                        q: `<i>${x.s}</i>`, ans: LA.mc(null, FORMAL[t], FORMALS, { keepOrder: true }),
                        hint: 'declarative = declares (tells) · interrogative = interrogates (asks) · imperative = gives orders like an emperor · exclamatory = exclaims',
                        sol: `${WHY(x)} The formal name for a ${NAME[t]} is <b>${FORMAL[t]}</b>.`,
                    };
                },
            },
            {
                id: 'find-type', name: 'Find the sentence', level: 2,
                directions: 'Read the question. Circle the sentence that answers it.',
                gen(rng) {
                    const t = rng.pick(['S', 'Q', 'C', 'E']);
                    const pick = k => rng.pick(BANK[k].filter(y => k === t || !y.tricky));
                    const right = rng.bool(0.5) && BANK[t].some(y => y.tricky) ? rng.pick(BANK[t].filter(y => y.tricky)) : pick(t);
                    const others = ['S', 'Q', 'C', 'E'].filter(k => k !== t).map(k => pick(k).s);
                    return {
                        q: `Which sentence is ${LA.an(NAME[t])} <b>${NAME[t]}</b>?`,
                        ans: LA.mc(rng, right.s, others),
                        hint: { S: 'A statement tells something calmly.', Q: 'A question asks something and wants an answer.', C: 'A command tells someone to do something; its subject (you) is hidden.', E: 'An exclamation shows a strong feeling.' }[t],
                        sol: `"${right.s}" — ${WHY(right)}`,
                    };
                },
            },
            {
                id: 'tag-question', name: 'Tag questions', level: 2,
                directions: 'Choose the tag that finishes each question.',
                gen(rng) {
                    const [st, right, wrong] = rng.pick(TAGS);
                    const neg = /n’t\b/.test(st);
                    return {
                        q: `${st}, ${LA.blank}?`, ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'A yes statement gets a no tag, and a no statement gets a yes tag. Use the same helper verb (or do, does, did).',
                        sol: `<b>${st}, ${right}?</b> The statement is ${neg ? 'negative, so the tag is positive' : 'positive, so the tag is negative'}, and it uses the matching helper. A comma comes before the tag, and the whole sentence is a question.`,
                    };
                },
            },
            {
                id: 'change-type', name: 'Change the kind of sentence', level: 3,
                directions: 'Change each sentence into the kind asked for. Use a capital letter and the correct end mark.',
                gen(rng) {
                    const mode = rng.pick(['SQ', 'SQ', 'QS', 'QS', 'YC']);
                    if (mode === 'YC') {
                        const v = rng.pick(YOU);
                        const cmd = LA.cap(v) + '.';
                        return {
                            q: `Change this statement into a <b>command</b> by taking away the subject <i>You</i>: <i>You ${v}.</i>`,
                            ans: LA.rewrite(cmd, [cmd, LA.cap(v) + '!']),
                            hint: 'In a command, the subject "you" is hidden. Start with the verb.',
                            sol: `Drop <i>You</i> and start with the verb: <b>${cmd}</b> The subject (you) is now hidden.`,
                        };
                    }
                    const [subj, verb, rest] = rng.pick(FLIP);
                    const st = `${LA.cap(subj)} ${verb} ${rest}.`;
                    const qu = `${LA.cap(verb)} ${subj} ${rest}?`;
                    const keepCap = /^[A-Z]/.test(subj);
                    if (mode === 'SQ') {
                        return {
                            q: `Change this statement into a <b>question</b> by moving the verb <b>${verb}</b> to the front: <i>${st}</i>`,
                            ans: LA.rewrite(qu),
                            hint: `Start with ${LA.cap(verb)}. Does the next word still need a capital letter? What end mark does a question need?`,
                            sol: `Move <b>${verb}</b> to the front and end with a question mark: <b>${qu}</b> ${keepCap ? `<i>${subj}</i> keeps its capital because it is a name.` : `<i>${subj.split(' ')[0]}</i> is no longer the first word, so it does not need a capital.`}`,
                        };
                    }
                    return {
                        q: `Change this question into a <b>statement</b> by moving <b>${LA.cap(verb)}</b> after the subject: <i>${qu}</i>`,
                        ans: LA.rewrite(st),
                        hint: 'Start with the subject (who or what). Put the verb after it. What end mark does a statement need?',
                        sol: `Put the subject first, then <b>${verb}</b>, and end with a period: <b>${st}</b>`,
                    };
                },
            },
            {
                id: 'ask-question', name: 'Write the question', level: 3,
                directions: 'Each sentence is an answer. Write the question it answers, starting with the word in ( ). The bold part is what the question asks about.',
                gen(rng) {
                    const e = rng.pick(ASKQ);
                    const [a, w, qn] = e;
                    const yn = /^(Is|Are|Was|Do|Does|Did|Can|Will)$/.test(w);
                    return {
                        topic: 's-' + sentKey(qn),
                        q: `<i>${a.replace(/\{(.+?)\}/, '<b>$1</b>')}</i> (${w})`, ans: LA.rewrite(qn),
                        hint: yn ? 'A yes/no question starts with a helping verb. With do/does/did, the main verb goes back to its plain form (like, not likes).' : 'Start with the question word. If there is no is/are/was/can/will to move, add do, does or did — and use the plain form of the main verb.',
                        sol: `<b>${qn}</b> ${/^(Do|Does|Did)\b/.test(qn) || /\b(do|does|did)\b/.test(qn) ? 'With do/does/did, the main verb is in its plain form.' : w === 'Who' ? 'When <i>who</i> is the subject, the rest stays in statement order.' : 'The helper verb moves in front of the subject.'}`,
                    };
                },
            },
            {
                id: 'correct-sentence', name: 'Correct the sentence', level: 3,
                directions: 'Each sentence has the number of mistakes shown (capital letters and end marks). Rewrite it correctly.',
                gen(rng) {
                    const x = rng.pick(rng.bool(0.6) ? WITHCAPS : ALL.filter(y => !WITHCAPS.includes(y)));
                    const words = x.s.split(' ');
                    const fixes = [`<i>${words[0].toLowerCase().replace(/[.?!,]$/, '')}</i> → <b>${words[0].replace(/[.?!,]$/, '')}</b> (first word)`];
                    const bad = words.map((w, i) => {
                        if (i === 0) return w.charAt(0).toLowerCase() + w.slice(1);
                        if (/^[A-Z]/.test(w)) {
                            fixes.push(`<i>${w.toLowerCase().replace(/[.?!,]$/, '')}</i> → <b>${w.replace(/[.?!,]$/, '')}</b> (${capWhy(w)})`);
                            return w.charAt(0).toLowerCase() + w.slice(1);
                        }
                        return w;
                    }).join(' ');
                    const right = markOf(x.t);
                    const wrongMark = rng.pick(['', ...['.', '?', '!'].filter(m => m !== right && !(x.t === 'C' && m === '!'))]);
                    fixes.push(`${wrongMark ? `the ${MARKNAME[wrongMark].replace(/ \(.*/, '')}` : 'missing end mark'} → <b>${x.t === 'C' ? 'a period' : MARKNAME[right].replace(/ \(.*/, '')}</b> (it is ${LA.an(NAME[x.t])} ${NAME[x.t]})`);
                    const shown = body(bad) + wrongMark;
                    return {
                        q: `<b>${fixes.length} mistakes:</b> <i>${shown}</i>`,
                        ans: LA.rewrite(x.s, accepts(x)),
                        hint: 'Check the first word, the word I, the names of people and places, and the end mark.',
                        sol: fixes.join('; ') + '.',
                    };
                },
            },
            {
                id: 'paragraph', name: 'Proofread a paragraph', level: 3, passage: true,
                directions: 'Read the paragraph. The end marks are missing. Answer the questions.',
                gen(rng) {
                    const P = rng.pick(PARAS);
                    const passage = '<p>' + P.s.map(([s], i) => `<b>(${i + 1})</b> ${s} ___`).join(' ') + '</p>';
                    const items = P.s.map(([s, t], i) => {
                        const x = { s: s + markOf(t), t, tricky: false };
                        if (t === 'C' || rng.bool(0.3)) {
                            return { q: `What kind of sentence is sentence ${i + 1}?`, ans: LA.mc(null, NAME[t], TYPES, { keepOrder: true }), hint: typeHint, sol: WHY(x) };
                        }
                        return { q: `Which end mark belongs at the end of sentence ${i + 1}?`, ans: LA.mc(null, MARKNAME[markOf(t)], MARKS, { keepOrder: true, inline: true }), hint: 'Read the sentence aloud. Does it tell, ask, or shout?', sol: `${WHY(x)} → <i>${x.s}</i>` };
                    });
                    return { title: P.title, passage, items };
                },
            },
            {
                id: 'write-own', name: 'Write all four kinds', level: 3,
                directions: 'Write four sentences about the topic: one statement, one question, one command, and one exclamation.',
                gen(rng) {
                    const [topic, model] = rng.pick(TOPICS);
                    return {
                        q: `Topic: <b>${topic}</b>. Write one statement, one question, one command, and one exclamation about it.`,
                        ans: LA.open(`<ol><li>${model[0]} <i>(statement)</i></li><li>${model[1]} <i>(question)</i></li><li>${model[2]} <i>(command)</i></li><li>${model[3]} <i>(exclamation)</i></li></ol>`,
                            ['Every sentence begins with a capital letter.', 'The statement tells something and ends with a period.', 'The question asks something and ends with a question mark.', 'The command tells someone to do something (hidden "you").', 'The exclamation shows strong feeling and ends with an exclamation point.', 'All four sentences are about the topic.'],
                            { lines: 6 }),
                        hint: 'Remember: Tell · Ask · Boss · Shout. Start your command with a verb, and try "What a…" or "Wow," for the exclamation.',
                        sol: 'Check each sentence’s job and end mark against the checklist. Your sentences will be different from the sample, and that is fine.',
                    };
                },
            },
        ],
        assignment: [
            ['name-type', 5], ['end-mark', 5], ['sentence-or-not', 3], ['unscramble', 3],
            ['capital-end', 4], ['fix-end-mark', 3], ['type-formal', 4], ['find-type', 4], ['tag-question', 2],
            ['change-type', 4], ['ask-question', 3], ['correct-sentence', 4], ['paragraph', 1], ['write-own', 1],
        ],
    }));
})();
