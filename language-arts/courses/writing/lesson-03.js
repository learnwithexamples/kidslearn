/* Writing · Step 3 · Sentence Variety & Saying It Clearly */
(function () {
    'use strict';

    // ── Helpers ──
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const PROPER = /^(I|Grandpa|Grandma|Maya|Leo|Omar|Dad|Mom|Ava|Kai|Nora|Sam|Mia|Ben)\b/;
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
    const u = s => `<u>${s}</u>`;

    // ── Sentence cores with four kinds of openers ──
    // time = a when-phrase, place = a where-phrase, ly = an -ly word, cl = a clause (has its own subject and verb)
    const OPEN = [
        { c: 'the puppy chased its tail', time: 'After breakfast', place: 'In the backyard', ly: 'Happily', cl: 'Because it was bored' },
        { c: 'the crowd waited for the parade', time: 'On Saturday morning', place: 'Along Main Street', ly: 'Patiently', cl: 'Although it was cold' },
        { c: 'a deer stepped out of the woods', time: 'At dawn', place: 'Near the creek', ly: 'Slowly', cl: 'Because everything was quiet' },
        { c: 'we built a fort', time: 'Last weekend', place: 'In the living room', ly: 'Carefully', cl: 'Because it was raining' },
        { c: 'the owl hunted for mice', time: 'At midnight', place: 'Over the dark field', ly: 'Silently', cl: 'Because it was hungry' },
        { c: 'Grandpa told us a story', time: 'After dinner', place: 'By the campfire', ly: 'Quietly', cl: 'Although he was tired' },
        { c: 'the team practiced free throws', time: 'Every afternoon', place: 'In the gym', ly: 'Patiently', cl: 'Because the big game was Friday' },
        { c: 'Maya found a smooth white stone', time: 'Yesterday', place: 'On the beach', ly: 'Eagerly', cl: 'Although she was not looking for one' },
        { c: 'the snow piled up', time: 'During the night', place: 'Outside our door', ly: 'Quickly', cl: 'Because the storm lasted for hours' },
        { c: 'the kids cheered', time: 'At the end of the race', place: 'On the sidelines', ly: 'Loudly', cl: 'Because their friend had won' },
        { c: 'a hummingbird sipped nectar', time: 'Early this morning', place: 'In Mom\'s garden', ly: 'Quickly', cl: 'Although the flowers were tiny' },
        { c: 'the scientist studied the cells', time: 'All afternoon', place: 'Under the microscope', ly: 'Carefully', cl: 'Because she wanted to be sure' },
        { c: 'the bus pulled away', time: 'At exactly 8:15', place: 'From the corner', ly: 'Suddenly', cl: 'Although we waved our arms' },
        { c: 'the cat napped', time: 'Every afternoon', place: 'On the sunny windowsill', ly: 'Lazily', cl: 'Because the house was quiet' },
        { c: 'I studied my spelling words', time: 'Before the test', place: 'At the kitchen table', ly: 'Quietly', cl: 'Because I wanted a perfect score' },
        { c: 'the rocket rose into the sky', time: 'At sunrise', place: 'Above the launch pad', ly: 'Slowly', cl: 'Although clouds were rolling in' },
        { c: 'the frogs began to sing', time: 'After the rain', place: 'In the marsh', ly: 'Suddenly', cl: 'Because the night was warm' },
        { c: 'Leo practiced the trumpet', time: 'Every evening', place: 'In the garage', ly: 'Loudly', cl: 'Because the concert was next week' },
        { c: 'we saw a rainbow', time: 'After the storm', place: 'Over the lake', ly: 'Suddenly', cl: 'Because the sun came out' },
        { c: 'the workers climbed the ladder', time: 'In the morning', place: 'On the side of the building', ly: 'Carefully', cl: 'Because the roof needed repairs' },
        { c: 'the squirrels gathered acorns', time: 'In the fall', place: 'Under the oak tree', ly: 'Busily', cl: 'Because winter was coming' },
        { c: 'my sister read her book', time: 'Before bed', place: 'In her bunk', ly: 'Happily', cl: 'Although the light was dim' },
        { c: 'the turtle crossed the road', time: 'This morning', place: 'Near our house', ly: 'Slowly', cl: 'Because it wanted to reach the pond' },
        { c: 'the band played our school song', time: 'At halftime', place: 'On the football field', ly: 'Proudly', cl: 'Because our team was winning' },
        { c: 'the baby fell asleep', time: 'After her bottle', place: 'In the car seat', ly: 'Peacefully', cl: 'Because the ride was so smooth' },
        { c: 'Omar scored the winning goal', time: 'In the last minute', place: 'From the middle of the field', ly: 'Bravely', cl: 'Although his ankle was sore' },
        { c: 'the wind knocked over our trash cans', time: 'Last night', place: 'In the alley', ly: 'Noisily', cl: 'Because the storm was so strong' },
        { c: 'the children planted a tree', time: 'On Earth Day', place: 'Beside the playground', ly: 'Proudly', cl: 'Because the old one had fallen' },
        { c: 'Dad flipped the pancakes', time: 'On Sunday morning', place: 'At the stove', ly: 'Expertly', cl: 'Although he was half asleep' },
        { c: 'the lion stretched and yawned', time: 'In the afternoon', place: 'On a big flat rock', ly: 'Lazily', cl: 'Because the sun was warm' },
    ];
    const KINDS = ['time', 'place', 'ly', 'cl'];
    const KIND_LABEL = { time: 'a time phrase (tells when)', place: 'a place phrase (tells where)', ly: 'an -ly word (tells how)', cl: 'a clause (has its own subject and verb)' };
    const KIND_LIST = KINDS.map(k => KIND_LABEL[k]);

    // ── Main part + clause (the clause can move to the front) ──
    const FLIP = [
        ['the whole class gasped', 'when the magician vanished'], ['you can borrow my bike', 'if you promise to be careful'],
        ['we will start the game', 'as soon as everyone arrives'], ['the plants wilted', 'since nobody watered them'],
        ['the parade will be canceled', 'unless the rain stops'], ['my dog hides under the bed', 'whenever there is a thunderstorm'],
        ['Ava finished the marathon', 'even though her legs ached'], ['the stars came out', 'after the sun went down'],
        ['wipe your feet', 'before you come inside'], ['the phone rang', 'just as the girls were about to leave'],
        ['the audience stayed silent', 'while the pianist played'], ['the dough must rest', 'until it doubles in size'],
        ['we never swim', 'unless a lifeguard is on duty'], ['the river floods', 'whenever the snow melts quickly'],
        ['our garden grew huge pumpkins', 'because we added compost'], ['the kitten purrs', 'whenever someone pets her'],
        ['I will help you clean up', 'if you help me first'], ['the museum was crowded', 'because it was free that day'],
        ['Kai kept practicing', 'although he had already made the team'], ['the lights came back on', 'as soon as the storm passed'],
        ['bats leave the cave', 'when the sun sets'], ['the ice cream truck arrived', 'just as we got home'],
        ['we stayed in the car', 'until the rain stopped'], ['the bread will burn', 'if you leave it in too long'],
        ['Nora smiled', 'even though she was nervous'], ['everyone ducked', 'when the ball flew into the stands'],
        ['the coach blew her whistle', 'as soon as practice ended'], ['we can watch a movie', 'after you finish your chores'],
        ['the pond froze', 'since the temperature dropped below zero'], ['the town built a new bridge', 'because the old one was falling apart'],
        ['you will see the comet', 'if you look toward the north'], ['the geese flew south', 'before the first snow fell'],
        ['I can\'t concentrate', 'while the TV is on'], ['the students cheered', 'when the principal announced a snow day'],
        ['the tomatoes turned red', 'once summer arrived'], ['the puppy will calm down', 'if you speak softly'],
        ['the birds stopped singing', 'when the hawk flew over'], ['we will go to the beach', 'if the weather is nice'],
        ['the baby smiled', 'as soon as she saw her mother'], ['the field was muddy', 'because it had rained all night'],
        ['you cannot ride the roller coaster', 'unless you are tall enough'], ['Mia always hums', 'whenever she paints'],
        ['the hikers kept going', 'even though the trail was steep'], ['the fireflies came out', 'after the sky turned dark'],
        ['brush your teeth', 'before you go to bed'], ['the doorbell rang', 'just as we sat down to eat'],
        ['the crowd held its breath', 'while the gymnast balanced on the beam'], ['keep stirring the soup', 'until it starts to bubble'],
        ['the dog sat by the door', 'until its owner came home'], ['the fans cheered', 'when the home team ran onto the field'],
        ['you may use my markers', 'if you put the caps back on'], ['the bakery smells wonderful', 'whenever fresh bread comes out of the oven'],
        ['the road was closed', 'since a tree had fallen across it'], ['Ben finished his book', 'although it was very long'],
        ['the snowman melted', 'once the sun came out'], ['we always buckle our seat belts', 'before the car starts moving'],
        ['the class went silent', 'when the principal walked in'], ['the squirrels hide nuts', 'because food is hard to find in winter'],
        ['the ice cream will melt', 'unless you put it in the freezer'], ['the owls start hooting', 'as soon as night falls'],
        ['Grandma waved', 'until our car turned the corner'], ['I feel calm', 'whenever I hear the ocean waves'],
        ['the robot stopped', 'when its battery ran out'],
    ];
    const waitWord = cl => cl.match(/^(as soon as|even though|just as|\w+)/i)[0].toLowerCase();
    const mainFirst = e => `${cap(e[0])} ${e[1]}.`;
    const clauseFirst = e => `${cap(e[1])}, ${e[0]}.`;
    const clauseFirstNoComma = e => `${cap(e[1])} ${e[0]}.`;
    // Clause items from both banks: [main, clause]
    const CLAUSES = FLIP.concat(OPEN.map(o => [o.c, lc(o.cl)]));
    const commaOK = cl => /^(although|even though|since)\b/.test(cl); // a comma before these is fine when they come second
    const CLAUSES_FIX = CLAUSES.filter(x => !commaOK(x[1]));

    // ── Wordy phrases → shorter words. [sentence with {phrase}, accepted replacements, wrong choices] ──
    const WORDY = [
        ['We stayed inside {due to the fact that} it was snowing.', ['because'], ['although', 'unless']],
        ['We are not able to go swimming {at this point in time}.', ['now', 'right now'], ['tomorrow', 'yesterday']],
        ['{In the event that} it rains, the picnic will move indoors.', ['if'], ['although', 'because']],
        ['Mia finished the race {in spite of the fact that} her shoe came untied.', ['although', 'even though', 'though'], ['because', 'so']],
        ['Leo saved his allowance {in order to} buy a skateboard.', ['to'], ['but', 'and']],
        ['{A large number of} birds landed on the wire.', ['many', 'lots of'], ['two', 'no']],
        ['A cheetah {has the ability to} run about seventy miles an hour.', ['can'], ['cannot', 'refuses to']],
        ['The baby slept {during the time that} we drove home.', ['while', 'as'], ['before', 'unless']],
        ['Our class will visit the zoo {in the near future}.', ['soon'], ['yesterday', 'last year']],
        ['The coach high-fived {each and every} player.', ['every', 'each'], ['no', 'one']],
        ['I feed my goldfish {on a daily basis}.', ['daily', 'every day'], ['never', 'once']],
        ['The library is closed {at the present time}.', ['now', 'right now'], ['always', 'yesterday']],
        ['Please stay in your seats {until such time as} the bus stops.', ['until'], ['because', 'although']],
        ['Everyone went on the field trip {with the exception of} Sam.', ['except', 'but'], ['including', 'and']],
        ['Our family needs to {make a decision} about the trip.', ['decide'], ['forget', 'argue']],
        ['The fifth graders {gave assistance to} the kindergartners.', ['helped'], ['ignored', 'chased']],
        ['Always {take into consideration} how others feel.', ['consider', 'think about'], ['forget', 'ignore']],
        ['Our school is {in close proximity to} the park.', ['near', 'close to', 'next to'], ['far from', 'inside']],
        ['The game was canceled {on account of} the storm.', ['because of'], ['instead of', 'in spite of']],
        ['The wilted plant {is in need of} water.', ['needs'], ['has', 'hates']],
        ['After a long talk, we {came to the conclusion} that the dog needed a bath.', ['decided', 'agreed'], ['forgot', 'denied']],
        ['The county fair happens {in the month of} July.', ['in'], ['before', 'after']],
        ['I will clean my room {at a later time}.', ['later'], ['never', 'yesterday']],
        ['{Prior to} the game, we stretched our legs.', ['before'], ['after', 'instead of']],
        ['The turtle crawled across the road {in a slow manner}.', ['slowly'], ['quickly', 'loudly']],
        ['Nora wrapped the gift {in a careful way}.', ['carefully'], ['carelessly', 'quickly']],
        ['I have visited the aquarium {on two separate occasions}.', ['twice', 'two times'], ['never', 'once']],
        ['{The majority of} the students voted for pizza.', ['most of', 'most'], ['none of', 'one of']],
        ['A penguin {is not able to} fly.', ['cannot', 'can\'t', 'can not'], ['must', 'can']],
        ['Ben was late {for the reason that} he missed the bus.', ['because'], ['although', 'unless']],
        ['{A small number of} cookies were left on the plate.', ['a few', 'few', 'some'], ['all', 'many']],
        ['Kai {made an attempt} to climb the rope.', ['tried'], ['refused', 'forgot']],
        ['The coach {gave an explanation of} the new rules.', ['explained'], ['forgot', 'broke']],
        ['Our group {had a discussion about} the project.', ['discussed', 'talked about'], ['lost', 'finished']],
        ['{At that point in time}, the lights went out.', ['then', 'at that moment', 'at that point'], ['never', 'tomorrow']],
        ['Please {be in attendance at} the meeting on Monday.', ['attend', 'come to', 'go to'], ['skip', 'cancel']],
        ['The bus will arrive {in a short period of time}.', ['soon', 'shortly'], ['tomorrow', 'never']],
        ['Our dog barks {each and every time} the doorbell rings.', ['every time', 'whenever', 'each time'], ['before', 'unless']],
        ['{In the course of} the storm, the lights flickered.', ['during'], ['before', 'after']],
        ['Sam {is of the opinion that} pizza is the best food.', ['thinks', 'believes', 'feels', 'thinks that', 'believes that'], ['forgets', 'doubts']],
        ['Mia {took a look at} the map.', ['looked at', 'checked', 'read'], ['folded', 'threw away']],
        ['The new student {is in possession of} a pet snake.', ['has', 'owns'], ['wants', 'fears']],
        ['{In light of the fact that} it was raining, we played inside.', ['because', 'since', 'as'], ['although', 'unless']],
        ['The kids waited {for a period of} ten minutes.', ['for', 'about'], ['after', 'until']],
        ['Leo {gave a shout} when he saw the snake.', ['shouted', 'yelled'], ['whispered', 'smiled']],
        ['The vegetable garden is {located in} the backyard.', ['in'], ['under', 'above']],
        ['Our class {conducted an experiment} with magnets.', ['experimented'], ['argued', 'played']],
        ['The players {are in agreement that} the game was fair.', ['agree', 'agree that'], ['doubt', 'deny']],
        ['{It is possible that} it will snow tonight.', ['maybe', 'perhaps'], ['certainly', 'luckily']],
        ['The bakery sells bread {as well as} muffins.', ['and'], ['but not', 'instead of']],
        ['Please {give consideration to} my idea.', ['consider', 'think about'], ['ignore', 'forget']],
        ['The bridge is {in the process of being} repaired.', ['being'], ['never', 'not']],
        ['{Despite the fact that} she was tired, Ava kept dancing.', ['although', 'even though', 'though'], ['because', 'since']],
        ['We {have a need for} more chairs.', ['need'], ['have', 'hate']],
        ['The firefighters {arrived on the scene} quickly.', ['arrived', 'came'], ['left', 'waited']],
        ['Tom {is aware of the fact that} the test is tomorrow.', ['knows', 'knows that'], ['forgot', 'hopes']],
        ['The runners {came to a stop} at the finish line.', ['stopped'], ['started', 'sped up']],
        ['{On the occasion of} her birthday, Rosa got a bike.', ['for', 'on'], ['before', 'after']],
        ['I will call you {at such time as} I get home.', ['when', 'after'], ['unless', 'before']],
        ['Mom {made a purchase of} new shoes.', ['bought'], ['returned', 'lost']],
        ['Our cat sleeps {for the majority of} the day.', ['most of', 'for most of'], ['none of', 'one hour of']],
        ['The plant grew {at a rapid rate}.', ['quickly', 'fast', 'rapidly'], ['slowly', 'sideways']],
        ['Jada spoke {in a loud voice}.', ['loudly'], ['softly', 'slowly']],
        ['{It is my opinion that} our town needs a skate park.', ['I think', 'I believe', 'I feel', 'I think that', 'I believe that'], ['I doubt', 'Nobody thinks']],
    ];
    const wordyParts = e => { const m = e[0].match(/^(.*)\{(.+)\}(.*)$/); return { pre: m[1], phrase: m[2], post: m[3] }; };
    const fitCase = (w, pre) => (pre === '' ? cap(w) : w);

    // ── Repeated ideas. [sentence, words to cut, shorter sentence, other accepted versions, needed words (wrong choices)] ──
    const REDUN = [
        ['I drew a round circle on the board.', 'round', 'I drew a circle on the board.', [], ['drew', 'on the board']],
        ['We returned back to school after lunch.', 'back', 'We returned to school after lunch.', [], ['to school', 'after lunch']],
        ['The elephant was enormous in size.', 'in size', 'The elephant was enormous.', [], ['elephant', 'enormous']],
        ['In my opinion, I think recess should be longer.', 'In my opinion,', 'I think recess should be longer.', ['In my opinion, recess should be longer.'], ['recess', 'longer']],
        ['Can you repeat the question again?', 'again', 'Can you repeat the question?', [], ['repeat', 'question']],
        ['The final end of the movie was sad.', 'final', 'The end of the movie was sad.', [], ['movie', 'sad']],
        ['It was a sunny day with lots of sunshine.', 'with lots of sunshine', 'It was a sunny day.', [], ['sunny', 'day']],
        ['The cookies were free and did not cost anything.', 'and did not cost anything', 'The cookies were free.', [], ['cookies', 'free']],
        ['We will plan ahead for the party.', 'ahead', 'We will plan for the party.', [], ['plan', 'for the party']],
        ['The two twins look exactly alike.', 'two', 'The twins look exactly alike.', ['The twins look alike.'], ['twins', 'alike']],
        ['Mom gave me a free gift for my birthday.', 'free', 'Mom gave me a gift for my birthday.', [], ['gift', 'for my birthday']],
        ['We saw a tall skyscraper downtown.', 'tall', 'We saw a skyscraper downtown.', [], ['skyscraper', 'downtown']],
        ['The soup was hot and steaming and very hot.', 'and very hot', 'The soup was hot and steaming.', [], ['soup', 'steaming']],
        ['Raise your hand up if you know the answer.', 'up', 'Raise your hand if you know the answer.', [], ['hand', 'the answer']],
        ['The frozen ice cracked under my boots.', 'frozen', 'The ice cracked under my boots.', [], ['ice', 'under my boots']],
        ['Each and every student got a pencil.', 'and every', 'Each student got a pencil.', ['Every student got a pencil.'], ['student', 'pencil']],
        ['I personally think dogs are the best pets.', 'personally', 'I think dogs are the best pets.', [], ['dogs', 'best']],
        ['The story was true and really happened.', 'and really happened', 'The story was true.', [], ['story', 'true']],
        ['She whispered quietly to her friend.', 'quietly', 'She whispered to her friend.', [], ['whispered', 'to her friend']],
        ['The past history of our town is interesting.', 'past', 'The history of our town is interesting.', [], ['history', 'interesting']],
        ['We combined the two sentences together.', 'together', 'We combined the two sentences.', [], ['combined', 'two']],
        ['He shouted loudly across the field.', 'loudly', 'He shouted across the field.', [], ['shouted', 'across the field']],
        ['The kitten was tiny and very small.', 'and very small', 'The kitten was tiny.', [], ['kitten', 'tiny']],
        ['My brother is a boy who is ten years old.', 'a boy who is', 'My brother is ten years old.', [], ['brother', 'ten years old']],
        ['We ate a delicious, tasty dinner.', 'tasty', 'We ate a delicious dinner.', ['We ate a tasty dinner.'], ['ate', 'dinner']],
        ['At noon, in the middle of the day, we ate lunch.', 'in the middle of the day', 'At noon, we ate lunch.', ['At noon we ate lunch.'], ['At noon', 'lunch']],
        ['The large, enormous whale swam by.', 'large', 'The enormous whale swam by.', ['The large whale swam by.'], ['whale', 'swam by']],
        ['The puppy ran fast and quickly to the door.', 'and quickly', 'The puppy ran fast to the door.', ['The puppy ran quickly to the door.'], ['puppy', 'to the door']],
        ['The cold ice cubes clinked in my glass.', 'cold', 'The ice cubes clinked in my glass.', [], ['ice cubes', 'clinked']],
        ['Our team finished first, ahead of everyone else.', 'ahead of everyone else', 'Our team finished first.', [], ['team', 'first']],
        ['My favorite pet that I like best is my cat.', 'that I like best', 'My favorite pet is my cat.', [], ['favorite', 'my cat']],
        ['The baby bird was a young chick.', 'young', 'The baby bird was a chick.', [], ['baby bird', 'chick']],
        ['Please write your name on the paper in writing.', 'in writing', 'Please write your name on the paper.', [], ['name', 'on the paper']],
        ['The audience clapped their hands when the play ended.', 'their hands', 'The audience clapped when the play ended.', [], ['audience', 'when the play ended']],
        ['We will meet at 3:00 p.m. in the afternoon.', 'in the afternoon', 'We will meet at 3:00 p.m.', ['We will meet at 3 p.m.', 'We will meet at 3:00 P.M.', 'We will meet at 3:00 pm.'], ['meet', '3:00 p.m.']],
        ['The sweater was blue in color.', 'in color', 'The sweater was blue.', [], ['sweater', 'blue']],
        ['Let\'s meet together after school.', 'together', 'Let\'s meet after school.', [], ['meet', 'after school']],
        ['The tiny little ant carried a crumb.', 'little', 'The tiny ant carried a crumb.', ['The little ant carried a crumb.'], ['ant', 'crumb']],
        ['The end result was a tie.', 'end', 'The result was a tie.', [], ['result', 'tie']],
        ['Mia saw the comet with her own eyes.', 'with her own eyes', 'Mia saw the comet.', [], ['saw', 'comet']],
        ['The giant, huge pumpkin won first prize.', 'huge', 'The giant pumpkin won first prize.', ['The huge pumpkin won first prize.'], ['pumpkin', 'first prize']],
        ['Dad shrugged his shoulders.', 'his shoulders', 'Dad shrugged.', [], ['Dad', 'shrugged']],
        ['The sun rose up over the hills.', 'up', 'The sun rose over the hills.', [], ['sun', 'over the hills']],
        ['The box was empty and had nothing in it.', 'and had nothing in it', 'The box was empty.', [], ['box', 'empty']],
        ['We heard a loud, noisy crash.', 'noisy', 'We heard a loud crash.', ['We heard a noisy crash.'], ['heard', 'crash']],
        ['The wet rain soaked my jacket.', 'wet', 'The rain soaked my jacket.', [], ['rain', 'soaked']],
        ['Please follow behind me.', 'behind', 'Please follow me.', [], ['follow', 'me']],
        ['The two puppies were both sleeping.', 'both', 'The two puppies were sleeping.', ['The puppies were both sleeping.'], ['puppies', 'sleeping']],
        ['The movie was sad and made me feel unhappy.', 'and made me feel unhappy', 'The movie was sad.', [], ['movie', 'sad']],
        ['We gathered together in the gym.', 'together', 'We gathered in the gym.', [], ['gathered', 'in the gym']],
        ['The sky was clear and cloudless.', 'and cloudless', 'The sky was clear.', ['The sky was cloudless.'], ['sky', 'clear']],
        ['Mix the red and blue paint together until it turns purple.', 'together', 'Mix the red and blue paint until it turns purple.', [], ['red and blue', 'purple']],
        ['The two rivers join together near the bridge.', 'together', 'The two rivers join near the bridge.', [], ['rivers', 'near the bridge']],
        ['The party was an unexpected surprise.', 'unexpected', 'The party was a surprise.', [], ['party', 'surprise']],
        ['The bus leaves at 8 a.m. in the morning.', 'in the morning', 'The bus leaves at 8 a.m.', ['The bus leaves at 8:00 a.m.', 'The bus leaves at 8 A.M.', 'The bus leaves at 8 am.'], ['bus', 'leaves']],
        ['The water in the lake was very freezing.', 'very', 'The water in the lake was freezing.', [], ['water', 'lake']],
        ['The blue whale is extremely enormous.', 'extremely', 'The blue whale is enormous.', [], ['blue whale', 'enormous']],
        ['We gave a brief summary of the book.', 'brief', 'We gave a summary of the book.', [], ['summary', 'book']],
    ];

    // ── Choppy paragraphs and smooth revisions ──
    const PARAS = [
        ['I went to the zoo on Saturday. I saw the lions first. I watched the seals next. I ate a pretzel for lunch. I bought a stuffed panda. I was tired at the end of the day.', 'On Saturday, I went to the zoo. The lions were first on my list. Next, I watched the seals splash and bark. After a salty pretzel for lunch, I bought a stuffed panda. By the end of the day, I was exhausted!'],
        ['The storm came at night. The wind blew hard. The rain hit the windows. The lights went out. The house was dark. The storm ended in the morning.', 'The storm came at night. Wind howled around the house, and rain pounded the windows. Suddenly, the lights went out. In the dark, we waited and listened. By morning, the storm was gone.'],
        ['The children liked to swim. The children liked to dive. The children liked to splash. The children were tired at the end of the day.', 'The children loved the pool. They swam, dove, and splashed for hours. By the end of the day, they were worn out.'],
        ['My dog is named Pepper. My dog is black and white. My dog likes to run. My dog sleeps on my bed.', 'My black-and-white dog is named Pepper. She loves to run, and at night she curls up on my bed.'],
        ['We planted a garden. We dug the soil. We planted seeds. We watered them. We waited. Sprouts came up.', 'This spring, we planted a garden. After digging the soil, we pressed seeds into neat rows and watered them. Then we waited. One week later, tiny green sprouts poked through!'],
        ['Yesterday we went to the beach and we swam in the ocean and we built a sandcastle and we ate sandwiches and we watched the sunset.', 'Yesterday we went to the beach. We swam in the ocean and built a sandcastle. After a picnic of sandwiches, we watched the sunset.'],
        ['Bees are insects. Bees live in hives. Bees make honey. Bees help flowers grow. Bees are important.', 'Bees are small insects that live in hives. Besides making honey, they carry pollen from flower to flower. Without bees, many plants could not grow. These tiny workers are very important.'],
        ['I woke up late. I got dressed fast. I ran to the bus stop. I missed the bus. I had to walk.', 'I woke up late. Throwing on my clothes, I raced to the bus stop. The bus was pulling away! With a sigh, I started the long walk to school.'],
        ['The market was busy. The market had fruit stands. The market smelled like bread. The market was noisy.', 'The Saturday market was busy and noisy. Fruit stands lined the street, and the smell of fresh bread drifted from a bakery tent. Everywhere I looked, people were laughing and chatting.'],
        ['Snow fell all night. Snow covered the cars. Snow buried the sidewalks. School was canceled. We went sledding.', 'Snow fell all night long. By morning, it had buried the cars and the sidewalks. School was canceled! We grabbed our sleds and raced to the hill.'],
        ['The game started. Our team was nervous. The other team scored. Our team scored. The game was tied. Our team won at the end.', 'The game started, and our team was nervous. When the other team scored first, we groaned. Then Jada tied it up with a perfect kick. In the final minute, we scored again and won!'],
        ['Grandma makes soup. Grandma uses carrots. Grandma uses noodles. Grandma adds lots of pepper. The soup is delicious.', 'Every winter, Grandma makes a big pot of soup. She fills it with carrots and noodles, then adds plenty of pepper. Nothing tastes better on a cold night!'],
        ['Our class went on a field trip. Our class visited a farm. Our class milked a cow. Our class fed the goats. Our class rode a hay wagon.', 'Last Friday, our class took a field trip to a dairy farm. First, we tried milking a very patient cow. The hungry goats nibbled feed right out of our hands. To end the day, we bumped along on a hay wagon.'],
        ['The volcano rumbled. The volcano shook. The volcano sent up smoke. The volcano erupted. Lava poured out.', 'For days, the volcano rumbled and shook. Gray smoke curled from its top. Then, with a roar, it erupted. Glowing lava poured down its sides.'],
        ['The puppy was hungry. The puppy saw a bone. The puppy ran to the bone. The puppy chewed the bone. The puppy fell asleep.', 'The hungry puppy spotted a bone across the yard. Racing over, he grabbed it and chewed happily. Soon, his eyes grew heavy. He fell asleep with the bone between his paws.'],
        ['We went camping. We set up a tent. We made a fire. We roasted marshmallows. We told stories. We went to sleep.', 'Last weekend, we went camping by the lake. After setting up our tent, we built a crackling fire. Marshmallows bubbled and browned on our sticks while Dad told funny stories. By ten o\'clock, everyone was snoring.'],
        ['My sister baked cookies and she put them on a plate and the dog jumped up and he ate three cookies and my sister was mad.', 'My sister baked a batch of cookies and set them on a plate. Suddenly, the dog jumped up. Before anyone could stop him, he gobbled three cookies! My sister was furious.'],
        ['Owls are birds. Owls hunt at night. Owls have big eyes. Owls can turn their heads. Owls eat mice.', 'Owls are birds that hunt at night. With their huge eyes, they can spot a mouse in the dark. They can even turn their heads almost all the way around. Mice had better watch out!'],
        ['I have a new bike. It is red. It has a bell. I ride it to school. I ride it to the park. I love it.', 'My new bike is bright red, with a silver bell on the handlebars. Every morning, I ride it to school. On weekends, I pedal to the park. I love it!'],
        ['The rain started. It rained hard. The street flooded. The cars drove slowly. The rain stopped at night.', 'The rain started just after lunch. Soon it was pouring so hard that the street flooded. Cars crept through the water with their headlights on. Finally, at night, the storm passed.'],
        ['Maya practiced the piano. Maya practiced every day. Maya played at the recital. Maya did not make a mistake. Maya bowed.', 'Every day for a month, Maya practiced the piano. At the recital, her fingers flew across the keys. She did not miss a single note! Smiling, she stood up and bowed.'],
        ['The leaves turned red. The leaves turned orange. The leaves fell. We raked them. We jumped in the pile.', 'In October, the leaves turned red and orange. One windy night, most of them fell. The next morning, we raked them into a giant pile. Then we jumped right in!'],
        ['We went to the aquarium and we saw sharks and we saw jellyfish and we touched a starfish and we bought a toy whale.', 'At the aquarium, we watched sharks glide through a glass tunnel. Glowing jellyfish drifted in a dark tank. In the touch pool, I gently poked a starfish. Before we left, I bought a toy whale.'],
        ['The class had a bake sale. The class sold cookies. The class sold brownies. The class raised fifty dollars. The class gave the money to the animal shelter.', 'Our class held a bake sale last Friday. Plates of cookies and brownies disappeared in minutes. By the end of the day, we had raised fifty dollars. We gave every penny to the animal shelter.'],
    ];
    // Even-numbered paragraphs for the A/B question, odd-numbered for the rewrite task (so a sheet never shows one twice).
    const PARAS_AB = PARAS.filter((_, k) => k % 2 === 0);
    const PARAS_RW = PARAS.filter((_, k) => k % 2 === 1);

    // ── Sentence patterns to imitate ──
    const PATTERNS = [
        { id: 'when', ask: 'begins with a <b>When</b> clause', check: 'It begins with a clause that starts with When.' },
        { id: 'if', ask: 'begins with an <b>If</b> clause', check: 'It begins with a clause that starts with If.' },
        { id: 'ly', ask: 'begins with an <b>-ly word</b>', check: 'It begins with a word that ends in -ly.' },
        { id: 'place', ask: 'begins with a <b>place phrase</b> (where)', check: 'It begins with a phrase that tells where.' },
    ];
    const IMITATE = {
        'a thunderstorm': { when: 'When the thunder cracked, my dog dove under the bed.', if: 'If the power goes out, we will light the lanterns.', ly: 'Suddenly, a bolt of lightning lit up the sky.', place: 'Outside my window, the trees bent in the wind.' },
        'a soccer game': { when: 'When the whistle blew, both teams raced for the ball.', if: 'If we score one more goal, we will win the trophy.', ly: 'Quickly, Rosa dribbled past two defenders.', place: 'In front of the goal, the keeper crouched and waited.' },
        'a birthday party': { when: 'When I opened the door, everyone jumped out and cheered.', if: 'If the weather is nice, the party will be in the backyard.', ly: 'Carefully, Dad carried the cake with ten candles.', place: 'Under the table, the puppy waited for crumbs.' },
        'the first day of school': { when: 'When the bell rang, I found my new classroom.', if: 'If I get lost, I will ask a teacher for help.', ly: 'Nervously, I took a seat in the front row.', place: 'At the door, my new teacher greeted every student.' },
        'a day at the beach': { when: 'When the waves crashed, we ran back up the sand.', if: 'If you dig deep enough, the hole fills with water.', ly: 'Slowly, the tide crept toward our sandcastle.', place: 'Along the shore, seagulls fought over a cracker.' },
        'a lost pet': { when: 'When our cat did not come home, we searched the whole street.', if: 'If anyone finds a gray cat, please call us.', ly: 'Finally, we heard a tiny meow from the garage.', place: 'Behind the old shed, our kitten was curled up asleep.' },
        'a snow day': { when: 'When I heard school was closed, I cheered.', if: 'If the snow keeps falling, we can build an igloo.', ly: 'Happily, we dragged our sleds to the top of the hill.', place: 'On the frozen pond, the older kids were skating.' },
        'a trip to the zoo': { when: 'When the lion roared, every kid jumped back.', if: 'If you stand very still, the parrots might land on your arm.', ly: 'Lazily, the giant panda chewed on a stalk of bamboo.', place: 'Inside the reptile house, a python was curled around a branch.' },
        'a camping trip': { when: 'When the sun went down, we lit a crackling campfire.', if: 'If it rains tonight, we will play cards in the tent.', ly: 'Quietly, a deer stepped out of the trees.', place: 'Beside the lake, Dad set up our blue tent.' },
        'baking cookies': { when: 'When the timer beeped, I opened the oven door.', if: 'If you add too much flour, the cookies will be dry.', ly: 'Carefully, I cracked two eggs into the bowl.', place: 'On the cooling rack, twelve golden cookies waited for us.' },
        'a rainy day': { when: 'When the rain started, we ran inside.', if: 'If the rain stops by lunch, we can ride our bikes.', ly: 'Slowly, raindrops slid down the window.', place: 'Under the porch roof, the dog watched the puddles grow.' },
        'a field trip': { when: 'When the bus pulled up to the museum, everyone cheered.', if: 'If you get separated from the group, wait by the front desk.', ly: 'Excitedly, we lined up to see the dinosaur bones.', place: 'Inside the planetarium, the ceiling filled with stars.' },
        'the school cafeteria': { when: 'When the lunch bell rang, we lined up for pizza.', if: 'If you finish early, you can read at the back table.', ly: 'Loudly, a tray crashed to the floor.', place: 'At our usual table, my friends saved me a seat.' },
    };
    const IMITATE_TOPICS = Object.keys(IMITATE);

    // ── Writing task: topic + model paragraph (no two sentences start with the same word) ──
    const TASKS = [
        ['a thunderstorm', 'Dark clouds rolled in just after lunch. Suddenly, thunder boomed so loudly that the windows rattled. My sister gasped. When the lights flickered, we found a flashlight and built a blanket fort. Rain drummed on the roof for an hour. Then, as quickly as it came, the storm was gone.'],
        ['your favorite place to relax', 'My favorite place to relax is the hammock in our backyard. Between two tall maple trees, it sways gently all afternoon. Sometimes I read there for hours. If a breeze blows, the leaves above me whisper. It is perfect.'],
        ['a race or a game', 'The starting whistle shrieked. Twelve runners shot forward like rockets. At the first turn, I was in fifth place. When I saw the finish line, I pushed harder than ever. My legs burned. Somehow, I crossed the line in second place.'],
        ['a funny thing a pet did', 'Our cat, Mango, thinks she is a dog. Every morning, she waits by the door for the mail carrier. When the mail drops through the slot, she pounces on it. Yesterday she carried a whole magazine to my room. Dad just laughed.'],
        ['a morning at a market', 'Saturday mornings mean the farmers market. Colorful tents line both sides of the street. At the first stand, a farmer hands out slices of juicy peach. If you are lucky, the bakery still has cinnamon rolls. We never leave without one. Mom carries the bags while I carry the flowers.'],
        ['learning something new', 'Learning to ride a bike took me all summer. At first, I wobbled and fell into the grass. Dad held the back of the seat and jogged beside me. When he let go, I didn\'t even notice. I was riding! Now I ride to the park every day.'],
        ['a snowy morning', 'Snow covered everything when I woke up. Outside, the yard looked like a giant white blanket. My boots crunched as I stepped off the porch. If I stood still, I could hear the flakes landing. It was magical. Later, my brother and I built a lopsided snowman.'],
        ['cooking with someone in your family', 'Every Sunday, Grandpa and I make tortillas together. He measures the flour while I pour the water. Rolling the dough is the hardest part. If it sticks, Grandpa sprinkles on more flour. The first one always tears. Still, the warm tortillas taste amazing.'],
        ['a day at the library', 'Our town library is my favorite building. Inside, it smells like old paper and wood polish. Tall shelves stretch all the way to the ceiling. When I find a new mystery, I curl up in the window seat. Hours fly by. Before I know it, Mom is waving from the door.'],
        ['a visit to the dentist', 'My dentist appointment was at nine o\'clock. Nervously, I climbed into the big chair. Bright lights shone in my eyes. When Dr. Patel started counting my teeth, she hummed a silly song. It tickled! Afterward, I picked a green toothbrush from the basket.'],
        ['building something', 'Last Saturday, Dad and I built a birdhouse. First we measured four boards and marked them with a pencil. Sawing was the hardest part. When the pieces were cut, I hammered them together. My thumb got in the way once. Now a family of wrens lives in our yard.'],
        ['a time you were surprised', 'Nobody told me about the party. When I opened the front door, the lights flicked on. Twenty friends jumped out from behind the couch. “Surprise!” they shouted. I froze. Then I laughed so hard that I cried.'],
        ['a trip to the pool', 'The town pool opened on the first hot day of summer. Grinning, my brother cannonballed into the deep end. If you looked closely, you could see the lifeguard trying not to laugh. I tested the water with one toe. It was freezing! Eventually, I jumped in too.'],
        ['the night sky', 'Last night, Dad and I lay on a blanket in the backyard. Above us, thousands of stars glittered. A shooting star streaked across the sky. If you looked closely, you could see the cloudy band of the Milky Way. We made wishes. Neither of us wanted to go inside.'],
    ];

    // ── Change the kind of sentence. [statement, kind, first word, answer, other accepted versions] ──
    // q = question, x = exclamation, c = command. The first word pins the answer down.
    const TYPES = [
        ['The snow will close the roads.', 'q', 'Will', 'Will the snow close the roads?'],
        ['You can hear the ocean from here.', 'q', 'Can', 'Can you hear the ocean from here?'],
        ['The library is open on Sundays.', 'q', 'Is', 'Is the library open on Sundays?'],
        ['Owls can see in the dark.', 'q', 'Can', 'Can owls see in the dark?'],
        ['The bus is late again.', 'q', 'Is', 'Is the bus late again?'],
        ['Our team will win the trophy.', 'q', 'Will', 'Will our team win the trophy?'],
        ['The puppies are ready for new homes.', 'q', 'Are', 'Are the puppies ready for new homes?'],
        ['The volcano is still active.', 'q', 'Is', 'Is the volcano still active?'],
        ['Penguins can swim faster than people.', 'q', 'Can', 'Can penguins swim faster than people?'],
        ['The cookies are done.', 'q', 'Are', 'Are the cookies done?'],
        ['We should bring umbrellas.', 'q', 'Should', 'Should we bring umbrellas?'],
        ['The river has frozen solid.', 'q', 'Has', 'Has the river frozen solid?'],
        ['This old map was drawn by a pirate.', 'q', 'Was', 'Was this old map drawn by a pirate?'],
        ['The museum will be crowded on Saturday.', 'q', 'Will', 'Will the museum be crowded on Saturday?'],
        ['The baby birds are hungry.', 'q', 'Are', 'Are the baby birds hungry?'],
        ['It is exciting to be snowed in.', 'x', 'How', 'How exciting it is to be snowed in!', ['How exciting to be snowed in!']],
        ['The sunset is beautiful.', 'x', 'How', 'How beautiful the sunset is!'],
        ['That was a huge wave.', 'x', 'What', 'What a huge wave that was!', ['What a huge wave!']],
        ['The cheetah runs fast.', 'x', 'How', 'How fast the cheetah runs!'],
        ['This is a tall tower.', 'x', 'What', 'What a tall tower this is!', ['What a tall tower!']],
        ['The kitten is tiny.', 'x', 'How', 'How tiny the kitten is!'],
        ['It was a long day.', 'x', 'What', 'What a long day it was!', ['What a long day!']],
        ['The crowd was loud.', 'x', 'How', 'How loud the crowd was!'],
        ['That is a clever idea.', 'x', 'What', 'What a clever idea that is!', ['What a clever idea!']],
        ['The water is cold.', 'x', 'How', 'How cold the water is!'],
        ['Those are enormous pumpkins.', 'x', 'What', 'What enormous pumpkins those are!', ['What enormous pumpkins!']],
        ['The stars are bright tonight.', 'x', 'How', 'How bright the stars are tonight!'],
        ['That was a close race.', 'x', 'What', 'What a close race that was!', ['What a close race!']],
        ['You could look for the sled.', 'c', 'Look', 'Look for the sled.'],
        ['You should wear a helmet.', 'c', 'Wear', 'Wear a helmet.'],
        ['You need to close the gate.', 'c', 'Close', 'Close the gate.'],
        ['You should try the mango salsa.', 'c', 'Try', 'Try the mango salsa.'],
        ['You need to water the plants every morning.', 'c', 'Water', 'Water the plants every morning.'],
        ['You should listen to the waves.', 'c', 'Listen', 'Listen to the waves.'],
        ['You can put your boots by the door.', 'c', 'Put', 'Put your boots by the door.'],
        ['You should hold the kite string tightly.', 'c', 'Hold', 'Hold the kite string tightly.'],
        ['You need to stir the soup slowly.', 'c', 'Stir', 'Stir the soup slowly.'],
        ['You should look up at the stars tonight.', 'c', 'Look', 'Look up at the stars tonight.'],
        ['You must keep your hands inside the car.', 'c', 'Keep', 'Keep your hands inside the car.'],
        ['You should taste this soup.', 'c', 'Taste', 'Taste this soup.'],
    ];
    const TYPE_ASK = { q: 'a <b>question</b>', x: 'an <b>exclamation</b>', c: 'a <b>command</b>' };

    // ── Fresh joining words. [sentence with ___, right word, two wrong words] ──
    const CONNECT = [
        ['We kept playing ___ it started to drizzle.', 'although', ['because', 'unless']],
        ['You cannot go on the trip ___ a parent signs the form.', 'unless', ['because', 'although']],
        ['Call me ___ you get home.', 'as soon as', ['although', 'unless']],
        ['The library was quiet. ___, the gym was full of noise.', 'However', ['Since', 'Unless']],
        ['___ it was my birthday, Dad made pancakes.', 'Since', ['Unless', 'However']],
        ['Maya read her book ___ she waited for the bus.', 'while', ['unless', 'however']],
        ['The plants will die ___ someone waters them.', 'unless', ['since', 'as soon as']],
        ['Leo is the shortest player. ___, he scores the most points.', 'However', ['Since', 'Unless']],
        ['___ the bell rang, everyone grabbed their coats.', 'As soon as', ['Unless', 'Although']],
        ['The baby kept sleeping ___ the thunder boomed outside.', 'although', ['because', 'unless']],
        ['We will start the movie ___ the popcorn is ready.', 'as soon as', ['although', 'unless']],
        ['___ we have no milk, I will make toast instead of cereal.', 'Since', ['Unless', 'Although']],
        ['Ava painted the fence ___ her brother washed the car.', 'while', ['unless', 'however']],
        ['Penguins are birds. ___, they cannot fly.', 'However', ['Since', 'Unless']],
        ['The game will go on ___ it starts to thunder.', 'unless', ['since', 'because']],
        ['___ it was freezing outside, Kai wore shorts.', 'Although', ['Since', 'As soon as']],
        ['Grandpa hums ___ he cooks.', 'while', ['unless', 'so']],
        ['___ you finish your homework, you can play outside.', 'As soon as', ['Although', 'Unless']],
        ['The road was icy. ___, the bus arrived on time.', 'However', ['Since', 'Unless']],
        ['We can\'t swim ___ the lifeguard is here.', 'unless', ['since', 'although']],
        ['___ owls hunt at night, they sleep during the day.', 'Since', ['Although', 'Unless']],
        ['Nora practiced every day ___ she wanted to win the spelling bee.', 'since', ['although', 'unless']],
        ['The cat came out from under the bed ___ the visitors left.', 'as soon as', ['although', 'unless']],
        ['Dad whistled ___ he washed the dishes.', 'while', ['unless', 'however']],
        ['I love summer. ___, I do not like mosquitoes.', 'However', ['Since', 'Unless']],
        ['___ the store was closed, we went home.', 'Since', ['Unless', 'Although']],
        ['The fireworks will start ___ it gets dark.', 'as soon as', ['although', 'unless']],
        ['You will miss the bus ___ you hurry.', 'unless', ['since', 'while']],
        ['___ the test was hard, Rosa finished early.', 'Although', ['Since', 'Unless']],
        ['Bats sleep ___ the sun is up.', 'while', ['unless', 'so']],
        ['Snakes have no legs. ___, they can move very quickly.', 'However', ['Since', 'Unless']],
        ['___ it was raining, we had recess in the gym.', 'Since', ['Although', 'Unless']],
        ['The dough will not rise ___ you add yeast.', 'unless', ['since', 'while']],
        ['Jada smiled bravely ___ her knee hurt.', 'although', ['unless', 'so']],
        ['The puppy fell asleep ___ his head touched the pillow.', 'as soon as', ['although', 'unless']],
        ['The phone rang ___ we were eating dinner.', 'while', ['unless', 'so']],
        ['My brother is younger than me. ___, he is taller.', 'However', ['Since', 'Unless']],
        ['___ you bring a jacket, you will be cold.', 'Unless', ['Since', 'As soon as']],
        ['The crowd cheered ___ the runner crossed the finish line.', 'as soon as', ['unless', 'although']],
        ['___ the river was calm, we took the canoe out.', 'Since', ['Unless', 'Although']],
        ['Our garden grew well. ___, the rabbits ate half the lettuce.', 'However', ['Since', 'Unless']],
        ['The cookies will burn ___ you take them out now.', 'unless', ['since', 'while']],
        ['Mom listened to music ___ she jogged.', 'while', ['unless', 'so']],
        ['___ the hike was long, nobody complained.', 'Although', ['Since', 'Unless']],
    ];
    const CONNECT_MEANS = {
        although: 'shows that the second idea is surprising after the first',
        however: 'starts a sentence that goes against the one before it',
        since: 'gives a reason (like <i>because</i>)',
        unless: 'sets a condition: "if not"',
        while: 'shows two things happening at the same time',
        'as soon as': 'shows something happening right after something else',
    };

    // ── Avoid repeating a noun: pronoun or a general word that fits; wrong pronoun or wrong group ──
    const REPEAT = [
        ['Bees are busy.', '{} visit hundreds of flowers a day.', 'Bees', 'They', 'It', 'These insects', 'These birds'],
        ['Owls hunt at night.', '{} can turn their heads almost all the way around.', 'Owls', 'They', 'It', 'These birds', 'These insects'],
        ['The volcano rumbled for days.', '{} finally erupted on Sunday.', 'The volcano', 'It', 'They', 'The mountain', 'The river'],
        ['Dolphins live in groups called pods.', '{} talk to one another with clicks and whistles.', 'Dolphins', 'They', 'It', 'These sea mammals', 'These fish'],
        ['The Grand Canyon is in Arizona.', '{} is more than a mile deep in places.', 'The Grand Canyon', 'It', 'They', 'This canyon', 'This mountain'],
        ['Our new teacher is Mr. Ruiz.', '{} plays the guitar during lunch.', 'Mr. Ruiz', 'He', 'It', 'Our teacher', 'Our principal'],
        ['Spiders spin webs.', '{} use the sticky threads to catch food.', 'Spiders', 'They', 'It', 'These eight-legged hunters', 'These insects'],
        ['The first bicycles were built about two hundred years ago.', '{} had no pedals at all.', 'The first bicycles', 'They', 'It', 'These early machines', 'These early animals'],
        ['Sunflowers turn toward the sun when they are young.', '{} can grow taller than a grown-up.', 'Sunflowers', 'They', 'It', 'These plants', 'These trees'],
        ['Pizza is my favorite food.', '{} tastes best with mushrooms.', 'Pizza', 'It', 'They', 'This dish', 'This drink'],
        ['Elephants have excellent memories.', '{} can remember a water hole for years.', 'Elephants', 'They', 'It', 'These animals', 'These reptiles'],
        ['The Moon has no air.', '{} has no wind or rain either.', 'The Moon', 'It', 'They', 'Our nearest neighbor in space', 'This planet'],
        ['My sister plays the drums.', '{} practices in the garage every evening.', 'My sister', 'She', 'He', 'This young drummer', 'This young singer'],
        ['The storm knocked down three trees.', '{} also flooded our basement.', 'The storm', 'It', 'They', 'The wild weather', 'The earthquake'],
        ['Frogs lay their eggs in ponds.', '{} can breathe through their skin.', 'Frogs', 'They', 'It', 'These amphibians', 'These reptiles'],
        ['The art museum opens at ten.', '{} is free on the first Sunday of every month.', 'The art museum', 'It', 'They', 'This museum', 'This library'],
        ['Sharks have been around for millions of years.', '{} lived on Earth before the dinosaurs.', 'Sharks', 'They', 'It', 'These fish', 'These mammals'],
        ['Leo built a robot.', '{} worked on it for three weekends.', 'Leo', 'He', 'It', 'The young inventor', 'The young chef'],
        ['Our school garden needs volunteers.', '{} has twenty beds of vegetables.', 'Our school garden', 'It', 'They', 'The garden', 'The gym'],
        ['Camels can go for days without water.', '{} store fat in their humps.', 'Camels', 'They', 'It', 'These desert animals', 'These sea animals'],
        ['The Nile is a very long river.', '{} flows north through Egypt.', 'The Nile', 'It', 'They', 'This river', 'This mountain'],
        ['Mia found a stray kitten.', '{} took it home and named it Pepper.', 'Mia', 'She', 'They', 'The kind girl', 'The kind boy'],
        ['Pandas eat bamboo.', '{} spend about half the day eating.', 'Pandas', 'They', 'It', 'These bears', 'These cats'],
        ['The parade starts at noon.', '{} will march down Main Street.', 'The parade', 'It', 'They', 'This big event', 'This big storm'],
        ['Whales breathe air.', '{} come up to the surface to take a breath.', 'Whales', 'They', 'It', 'These mammals', 'These fish'],
        ['The Eiffel Tower is in Paris.', '{} was built for a world\'s fair in 1889.', 'The Eiffel Tower', 'It', 'They', 'This famous tower', 'This famous bridge'],
        ['Bats are the only mammals that can truly fly.', '{} use echoes to find insects.', 'Bats', 'They', 'It', 'These animals', 'These birds'],
        ['Our dog, Rex, loves the snow.', '{} digs tunnels in the drifts.', 'Rex', 'He', 'They', 'The happy dog', 'The happy cat'],
        ['The old lighthouse stands on a cliff.', '{} has guided ships for a hundred years.', 'The old lighthouse', 'It', 'They', 'This tower', 'This ship'],
        ['Ants live in colonies.', '{} work together to carry food.', 'Ants', 'They', 'It', 'These insects', 'These spiders'],
        ['The bake sale raised fifty dollars.', '{} was our best fundraiser this year.', 'The bake sale', 'It', 'They', 'This event', 'This game'],
        ['Octopuses have eight arms.', '{} can change color to hide.', 'Octopuses', 'They', 'It', 'These sea creatures', 'These fish'],
        ['Ms. Okafor coaches our soccer team.', '{} played soccer in college.', 'Ms. Okafor', 'She', 'He', 'Our coach', 'Our principal'],
        ['Cactuses store water in their stems.', '{} can live for months without rain.', 'Cactuses', 'They', 'It', 'These desert plants', 'These desert animals'],
        ['The comet passed close to Earth.', '{} had a long, glowing tail.', 'The comet', 'It', 'They', 'This visitor from space', 'This planet'],
        ['My grandparents live on a farm.', '{} raise sheep and chickens.', 'My grandparents', 'They', 'She', 'Grandma and Grandpa', 'My cousins'],
        ['The roller coaster is the tallest ride in the park.', '{} drops straight down for two hundred feet.', 'The roller coaster', 'It', 'They', 'This ride', 'This train station'],
        ['Hummingbirds can fly backward.', '{} beat their wings very fast.', 'Hummingbirds', 'They', 'It', 'These tiny birds', 'These tiny insects'],
    ];

    // ── Sentence audit: six-sentence paragraphs, each with one main problem (or none) ──
    const AUDIT_PROB = {
        start: 'Too many sentences begin with the same word.',
        length: 'All the sentences are about the same length.',
        and: 'The word <i>and</i> is used again and again.',
        none: 'Nothing big — it already has good variety.',
    };
    const AUDIT_LIST = ['start', 'length', 'and', 'none'].map(k => AUDIT_PROB[k]);
    const AUDIT = [
        ['A day at the lake', 'start', 'I love Saturdays at the lake. I wake up early. I pack a lunch with sandwiches, apples, and a big bottle of lemonade. I ride my bike down the hill. I swim until my fingers wrinkle. I am always sad when it is time to go home.'],
        ['The rock collector', 'start', 'My brother collects rocks. My brother keeps them in an old shoebox under his bed. My brother has a shiny piece of quartz. My brother found a fossil at the beach last summer. My brother wants to be a geologist. My brother labels every single rock with a tiny sticker.'],
        ['The science fair', 'start', 'We went to the science fair. We saw a volcano that really erupted. We tasted ice cream made with frozen gas. We voted for the robot. We learned how batteries work from a boy who built one out of lemons. We left at six.'],
        ['The noon storm', 'start', 'The storm began at noon. The wind bent the trees almost to the ground. The rain came down in sheets. The power went out. The neighbors came over with candles, games, and a thermos of hot cocoa. The storm was over by dinner.'],
        ['The class garden', 'length', 'Our class planted a garden. Tomatoes grew near the fence. Each morning we watered them. Our teacher brought a new hose. Soon the first tomato turned red. Everyone wanted to taste it.'],
        ['Penguin facts', 'length', 'Penguins cannot fly at all. Their wings work like flippers. Underwater they zoom after fish. Thick feathers keep them warm. Most penguins live in cold places. Some live near the equator.'],
        ['A rainy bus stop', 'length', 'The bus was late today. Rain dripped off my hood. My friend shared her umbrella. Finally the bus came around. Its windows were all fogged. We drew faces on them.'],
        ['Learning to knit', 'length', 'Grandma taught me to knit. First she showed me two stitches. My scarf had many holes. She said that was fine. Slowly my rows got neater. Now I knit every night.'],
        ['Camping by the river', 'and', 'Last summer we drove to the mountains and camped by a river. Dad set up the tent and Mom built a fire and I gathered sticks. At night we heard owls and coyotes. The stars were bright and clear and close. Everyone slept well. In the morning we hiked to a waterfall and swam.'],
        ['My friend Rosa', 'and', 'My best friend Rosa is funny and kind and smart. She tells jokes and does magic tricks. On Fridays we bake cookies and watch movies. Her dog Biscuit is fluffy and loud. Sometimes he steals our popcorn and runs away. We laugh and chase him.'],
        ['The museum trip', 'and', 'The museum had dinosaurs and mummies and old coins. Our guide was friendly and answered every question. Upstairs we saw paintings and statues. A giant whale skeleton hung from the ceiling and swayed a little. Lunch was sandwiches and juice. Nobody wanted to leave.'],
        ['Winter fun', 'and', 'Winter is cold and snowy and dark. Kids build snowmen and throw snowballs. After sledding, we drink cocoa and eat cookies. My cheeks get red and my toes get numb. Still, it is my favorite season. Spring and summer cannot compare.'],
        ['Parade day', 'none', 'Saturday was the town parade. Early that morning, we found a spot on the curb. When the drums started, my little brother covered his ears. Marching bands, clowns, and a giant balloon dragon rolled past. Then it rained. Nobody cared.'],
        ['Hermit crabs', 'none', 'Have you ever held a hermit crab? These little creatures carry their homes on their backs. As they grow, they move into bigger shells. Sometimes two crabs fight over the same shell! Mine is named Pinchy. He lives in a tank on my desk.'],
        ['The secret room', 'none', 'Our town library has a secret room. Behind the tall poetry shelf, a small door leads to a reading nook. Only kids are allowed inside. If you whisper the password, the librarian lets you in. I know it. Do you?'],
        ['Pizza day', 'none', 'The lunch bell rang. Racing to the cafeteria, Kai almost tripped over his shoelace. Pizza day was his favorite day of the week. Unfortunately, the line already stretched out the door. He sighed. By the time he got his slice, it was cold.'],
    ];
    const sentencesOf = t => t.match(/[^.!?]+[.!?]+/g).map(s => s.trim());
    const firstWord = s => s.split(/\s+/)[0].replace(/[^A-Za-z']/g, '');

    LA.register({
        course: 'writing',
        id: 3,
        goals: [
            'Begin sentences in different ways: with a time phrase, a place phrase, an <b>-ly</b> word or a clause.',
            'Move a <i>when, if, because</i> clause to the front — and put the <b>comma</b> in the right place.',
            'Mix short, punchy sentences with longer, flowing ones.',
            'Say it clearly: replace wordy phrases and cut words that repeat an idea.',
        ],
        reminder: 'Don\'t start every sentence the same way. Opening clause → comma: "When the bell rang, we ran." Clause second → no comma. Mix short and long sentences. Cut wordy phrases (due to the fact that → because) and repeats (round circle → circle).',
        tutorial: [
            {
                h: 'Why sentence variety matters',
                html: `<p>Read this paragraph out loud:</p>
                    <div class="la-model">I went to the zoo on Saturday. I saw the lions first. I watched the seals next. I ate a pretzel for lunch. I was tired at the end of the day.</div>
                    <p>Every sentence starts with <i>I</i> and is about the same length. It sounds like a drum going <i>thump, thump, thump</i>. Now this one:</p>
                    <div class="la-model">On Saturday, I went to the zoo. The lions were first on my list. Next, I watched the seals splash and bark. After a salty pretzel for lunch, I was exhausted!</div>
                    <div class="la-key"><b>Sentence fluency</b> means your writing flows so smoothly that people want to read it aloud. Two tools make it flow:
                    <b>different beginnings</b> and <b>different lengths</b>.</div>
                    <p>The facts did not change — only the way the sentences are built.</p>`,
            },
            {
                h: 'Begin in different ways',
                html: `<p>Most sentences start with the subject (<i>The dog…, I…, We…</i>). That's fine — but not every time! Try moving another part to the front:</p>
                    <table><tr><th>Opener</th><th>It tells…</th><th>Example</th></tr>
                    <tr><td>Time phrase</td><td>when</td><td><span class="hl1">After breakfast</span>, the puppy chased its tail.</td></tr>
                    <tr><td>Place phrase</td><td>where</td><td><span class="hl3">In the backyard</span>, the puppy chased its tail.</td></tr>
                    <tr><td>-ly word</td><td>how</td><td><span class="hl2">Happily</span>, the puppy chased its tail.</td></tr>
                    <tr><td>Clause</td><td>why, when, if…</td><td><span class="hl4">Because it was bored</span>, the puppy chased its tail.</td></tr></table>
                    <p>A <b>phrase</b> is a group of words without its own subject and verb (<i>in the backyard</i>). A <b>clause</b> has its own
                    subject and verb (<i>because <u>it was</u> bored</i>).</p>
                    <div class="la-tip"><b>Comma tip:</b> put a comma after an opener. After a clause, the comma is a must. After a short phrase or one
                    -ly word, it is usually used, and it helps the reader pause.</div>
                    <div class="la-tip"><b>Grades 5–6:</b> you can also open with an <b>-ing phrase</b>: <i>Grinning, Maya held up the trophy.</i></div>`,
            },
            {
                h: 'Flip the clause — and place the comma',
                html: `<p>In Step 2 you joined ideas with <i>because, when, while</i>. Many more words start a clause:</p>
                    <div class="la-chips"><span>when</span><span>if</span><span>because</span><span>although</span><span>even though</span><span>since</span><span>unless</span><span>as soon as</span><span>whenever</span><span>after</span><span>before</span><span>until</span><span>while</span></div>
                    <p>A clause can usually go at the end <b>or</b> at the front. Flipping it gives you a new way to begin.</p>
                    <div class="la-cols"><div><h4>Clause second → no comma</h4><p>The phone rang <b>just as</b> the girls were about to leave.</p></div>
                    <div><h4>Clause first → comma</h4><p><b>Just as</b> the girls were about to leave<b>,</b> the phone rang.</p></div></div>
                    <div class="la-rule">Opening clause<b>,</b> main sentence.</div>
                    <div class="la-warn"><b>Common mistakes:</b> forgetting the comma after an opening clause (<s>When the bell rang we ran outside.</s>),
                    and adding a comma when the clause comes second (<s>We ran outside, when the bell rang.</s>).</div>
                    <p><b>Fresh joining words.</b> Writers lean on <i>and, so</i> and <i>because</i> until they wear out. Each fresh word below has its own job — pick the one that fits the meaning:</p>
                    <table><tr><th>Word</th><th>Its job</th><th>Example</th></tr>
                    <tr><td>although</td><td>the second idea is a surprise</td><td><i>Although it was freezing, Kai wore shorts.</i></td></tr>
                    <tr><td>while</td><td>at the same time</td><td><i>Grandpa hums while he cooks.</i></td></tr>
                    <tr><td>since</td><td>a reason (like <i>because</i>)</td><td><i>Since we had no milk, I made toast.</i></td></tr>
                    <tr><td>unless</td><td>"if not"</td><td><i>The plants will die unless someone waters them.</i></td></tr>
                    <tr><td>as soon as</td><td>right after</td><td><i>Call me as soon as you get home.</i></td></tr>
                    <tr><td>however</td><td>goes against the sentence before</td><td><i>Penguins are birds. However, they cannot fly.</i></td></tr></table>
                    <div class="la-tip"><i>However</i> is different: it does not join two clauses with a comma. Start a new sentence with it and put a comma after it.</div>`,
            },
            {
                h: 'Mix short and long sentences',
                html: `<p>Too many short sentences sound choppy. Too many long ones run out of breath. A mix keeps readers interested.</p>
                    <div class="la-model">The game was tied in the final minute, and the whole crowd was on its feet, shouting and stomping. Jada kicked. She scored!</div>
                    <ul><li>A <b>short, punchy sentence</b> (2–5 words) makes a moment stand out: <i>She scored! Nobody moved. It was perfect.</i></li>
                    <li>A <b>longer sentence</b> joins related details: <i>Wind howled around the house, and rain pounded the windows.</i></li></ul>
                    <div class="la-tip"><b>Try this:</b> count the words in each sentence of your paragraph. If all the numbers are close, change a few.</div>
                    <div class="la-warn">Don't fix choppy writing by gluing everything together with <i>and… and… and…</i>. That just makes rambling sentences.</div>
                    <p><b>Change the kind of sentence, too.</b> Most sentences are statements. Now and then, turn one into a question, an exclamation or a command — it wakes the reader up.</p>
                    <table><tr><th>Statement</th><th>New kind</th><th>Rewritten</th></tr>
                    <tr><td>We might miss school.</td><td>question</td><td><i>Will we miss school?</i></td></tr>
                    <tr><td>It is exciting to be snowed in.</td><td>exclamation</td><td><i>How exciting it is to be snowed in!</i></td></tr>
                    <tr><td>You could look for the sled.</td><td>command</td><td><i>Look for the sled.</i></td></tr></table>
                    <div class="la-tip"><b>How to flip them:</b> a question moves the helping verb (<i>is, can, will, should</i>) in front of the subject.
                    An exclamation often starts with <b>How</b> or <b>What</b> and ends with <b>!</b>. A command starts with the action verb; <i>you</i> is understood.</div>
                    <div class="la-warn">One question or exclamation in a paragraph is plenty. Five in a row sound like shouting!</div>`,
            },
            {
                h: 'Say it clearly: cut wordy phrases',
                html: `<p>Some phrases use many words to say what one word can say. Clear writers choose the short version.</p>
                    <table><tr><th>Wordy</th><th>Clear</th></tr>
                    <tr><td>due to the fact that</td><td>because</td></tr>
                    <tr><td>at this point in time</td><td>now</td></tr>
                    <tr><td>in the event that</td><td>if</td></tr>
                    <tr><td>in order to</td><td>to</td></tr>
                    <tr><td>a large number of</td><td>many</td></tr>
                    <tr><td>has the ability to</td><td>can</td></tr>
                    <tr><td>in a slow manner</td><td>slowly</td></tr>
                    <tr><td>made a decision</td><td>decided</td></tr></table>
                    <div class="la-key">Ask: <b>Can I say this with fewer words and keep the same meaning?</b> If yes, do it.</div>
                    <div class="la-warn">Shorter is only better if the meaning stays the same. <i>Soon</i> can replace <i>in the near future</i>, but <i>later</i> or <i>never</i> would change it.</div>
                    <div class="la-tip"><b>Empty boosters:</b> <i>very, really, extremely, totally</i> often add nothing. <i>Very freezing</i> and <i>extremely enormous</i>
                    say no more than <i>freezing</i> and <i>enormous</i>. Instead of <i>very big</i>, choose one strong word: <i>huge</i>.</div>`,
            },
            {
                h: 'Cut repeats',
                html: `<p>Some words say something the sentence already said. They are called <b>redundant</b> words. Cut them!</p>
                    <table><tr><th>Redundant</th><th>Why?</th><th>Better</th></tr>
                    <tr><td>a <s>round</s> circle</td><td>All circles are round.</td><td>a circle</td></tr>
                    <tr><td>returned <s>back</s></td><td><i>Return</i> already means "go back."</td><td>returned</td></tr>
                    <tr><td>a <s>free</s> gift</td><td>Gifts are free.</td><td>a gift</td></tr>
                    <tr><td><s>In my opinion,</s> I think…</td><td>Both say it's your opinion.</td><td>I think…</td></tr>
                    <tr><td>whispered <s>quietly</s></td><td>A whisper is always quiet.</td><td>whispered</td></tr></table>
                    <p>Also watch for the same noun at the start of every sentence: <i>The children swam. The children dove. The children splashed.</i>
                    Combine them (<i>The children swam, dove, and splashed.</i>) or use one of the <b>four ways to avoid repeating a noun</b>:</p>
                    <table><tr><th>Way</th><th>Bees are busy. <s>Bees</s> visit flowers.</th></tr>
                    <tr><td>a pronoun</td><td><i>They</i> visit flowers.</td></tr>
                    <tr><td>a synonym</td><td><i>Honeybees</i> visit flowers.</td></tr>
                    <tr><td>a more general word</td><td><i>The insects</i> visit flowers.</td></tr>
                    <tr><td><i>this / these</i> + noun</td><td><i>These busy workers</i> visit flowers.</td></tr></table>
                    <div class="la-warn">The new word must point back to the same thing. <i>It</i> cannot stand for <i>bees</i> (more than one), and
                    <i>these birds</i> is wrong because bees are insects. Check your facts: spiders are not insects, and dolphins are not fish!</div>`,
            },
            {
                h: 'Putting it together: a fluency check',
                html: `<ol><li><b>First-word check:</b> list the first word of every sentence. If most are the same, change some openers.</li>
                    <li><b>Length check:</b> count the words. Do you have some short and some long sentences?</li>
                    <li><b>Comma check:</b> does every opening clause have a comma after it?</li>
                    <li><b>Trim check:</b> can any phrase say the same thing in fewer words? Are any words repeating an idea?</li>
                    <li><b>Read it aloud.</b> If you stumble or get bored, revise that spot.</li></ol>
                    <p><b>Do a sentence audit.</b> Number your sentences and fill in a chart like this one:</p>
                    <table><tr><th>#</th><th>First word</th><th>Number of words</th><th>Kind</th><th>Joining word</th></tr>
                    <tr><td>1</td><td>Saturday</td><td>5</td><td>statement</td><td>—</td></tr>
                    <tr><td>2</td><td>Early</td><td>10</td><td>statement</td><td>—</td></tr>
                    <tr><td>3</td><td>When</td><td>10</td><td>statement</td><td>when</td></tr>
                    <tr><td>4</td><td>Then</td><td>3</td><td>statement</td><td>—</td></tr></table>
                    <p>The chart shows the problem at a glance: the same first word down the column, numbers that are all alike, or <i>and</i> in every row.</p>
                    <div class="la-key">Variety + clarity = writing that flows. Change the <b>start</b>, change the <b>length</b>, change the <b>kind</b>, and <b>cut</b> the extras.</div>`,
            },
        ],
        summary: [
            { topic: 'Different beginnings', points: ['Time: After lunch, …', 'Place: In the gym, …', '-ly word: Slowly, …', 'Clause: Because it rained, …'] },
            { topic: 'Clause comma rule', points: ['Clause first → comma: When the bell rang, we left.', 'Clause second → no comma: We left when the bell rang.'] },
            { topic: 'Different lengths and kinds', points: ['Mix short, punchy sentences with longer ones', 'Don\'t fix choppiness with and… and… and…', 'Now and then: a question, an exclamation or a command', 'Fresh joiners: although, while, since, unless, as soon as, however'] },
            { topic: 'Say it clearly', points: ['due to the fact that → because', 'Cut repeats: round circle → circle, returned back → returned', 'Don\'t repeat a noun: use a pronoun, a synonym, a general word or this/these + noun'] },
        ],
        examples: [
            { title: 'Name the opener', q: 'How does this sentence begin? <i>Along Main Street, the crowd waited for the parade.</i>', steps: ['Look at the words before the comma: <i>Along Main Street</i>.', 'They tell <b>where</b> — a place.', 'There is no subject and verb inside, so it is a phrase, not a clause.'], answer: '<b>A place phrase</b>' },
            { title: 'Move the opener', q: 'Rewrite so it begins with the underlined words: <i>The owl hunted for mice <u>at midnight</u>.</i>', steps: ['Move <i>at midnight</i> to the front and capitalize it: <i>At midnight</i>.', 'Add a comma after the opener.', 'The old first word, <i>The</i>, is no longer first, so make it lowercase.'], answer: '<b>At midnight, the owl hunted for mice.</b>' },
            { title: 'Flip the clause', q: 'Move the clause to the front: <i>The whole class gasped when the magician vanished.</i>', steps: ['Find the clause: <i>when the magician vanished</i> (it has its own subject and verb).', 'Put it first: <i>When the magician vanished</i>.', 'Add a comma, then the rest in lowercase: <i>the whole class gasped</i>.'], answer: '<b>When the magician vanished, the whole class gasped.</b>' },
            { title: 'Comma or no comma?', q: 'Does it need a comma? <i>If you promise to be careful you can borrow my bike.</i>', steps: ['The sentence starts with <i>If</i> — an opening clause.', 'The clause ends after <i>careful</i>.', 'An opening clause needs a comma after it.'], answer: '<b>Needs a comma:</b> If you promise to be careful, you can borrow my bike.' },
            { title: 'Cut a wordy phrase', q: 'Replace the underlined words: <i>We stayed inside <u>due to the fact that</u> it was snowing.</i>', steps: ['What does the phrase mean? It tells <b>why</b>.', 'One word that tells why: <i>because</i>.', 'Check the meaning: <i>We stayed inside because it was snowing.</i> Same meaning, fewer words.'], answer: '<b>because</b>' },
            { title: 'Cut the repeat', q: 'Which words can be cut? <i>We returned back to school after lunch.</i>', steps: ['<i>Returned</i> means "went back."', 'So <i>back</i> says the same thing twice.', 'Cut it.'], answer: '<b>back</b> → We returned to school after lunch.' },
            { title: 'Smooth a choppy paragraph', q: 'Revise: <i>The children liked to swim. The children liked to dive. The children liked to splash. The children were tired.</i>', steps: ['Every sentence starts with <i>The children</i> and is the same length.', 'Combine the three actions into one sentence and use <i>they</i> later.', 'Add a time opener to the last sentence and keep one short sentence for punch.'], answer: '<b>The children loved the pool. They swam, dove, and splashed for hours. By sunset, they were worn out.</b>' },
            { title: 'Change the kind of sentence', q: 'Rewrite as a question that begins with <b>Will</b>: <i>The snow will close the roads.</i>', steps: ['Find the helping verb: <i>will</i>.', 'Move it in front of the subject: <i>Will the snow…</i>', 'Keep the rest and end with a question mark.'], answer: '<b>Will the snow close the roads?</b>' },
            { title: 'Choose a fresh joining word', q: 'Which word fits? <i>The plants will die ___ someone waters them.</i> (since / unless / as soon as)', steps: ['The plants die if nobody waters them.', '"If not" is the job of <i>unless</i>.', '<i>Since</i> gives a reason and <i>as soon as</i> means right after — both make no sense here.'], answer: '<b>unless</b>' },
            { title: 'Don\'t repeat the noun', q: '<i>Dolphins live in pods. Dolphins talk with clicks.</i> Which words could replace the second <i>Dolphins</i>: <i>It</i>, <i>These fish</i> or <i>These sea mammals</i>?', steps: ['<i>It</i> stands for one thing, but dolphins are more than one.', 'Dolphins are mammals, not fish.', '<i>These sea mammals</i> points back to the dolphins and is true.'], answer: '<b>These sea mammals</b> talk with clicks.' },
        ],
        practice: [
            {
                id: 'needs-comma', name: 'Comma or no comma?', level: 1,
                directions: 'Is the sentence punctuated correctly, or does it need a comma? Circle the answer.',
                gen(rng) {
                    const opts = ['Correct', 'Needs a comma'];
                    const e = fresh(rng, CLAUSES, 'CLAUSES');
                    const r = rng.int(1, 3);
                    const hint = 'Find the clause (when, if, because…). Is it at the start or at the end?';
                    if (r === 1) return { q: clauseFirstNoComma(e), ans: LA.choice2('Needs a comma', opts), hint, sol: `The clause comes first, so it needs a comma after it: <i>${clauseFirst(e)}</i>` };
                    if (r === 2) return { q: clauseFirst(e), ans: LA.choice2('Correct', opts), hint, sol: 'The clause comes first and has a comma after it. Correct!' };
                    return { q: mainFirst(e), ans: LA.choice2('Correct', opts), hint, sol: `The <i>${waitWord(e[1])}</i> clause comes second, so no comma is needed.` };
                },
            },
            {
                id: 'opener-type', name: 'How does it begin?', level: 1,
                directions: 'How does each sentence begin? Circle the letter.',
                gen(rng) {
                    const o = fresh(rng, OPEN, 'OPEN');
                    const k = rng.pick(KINDS);
                    const sol = {
                        time: `<i>${o.time}</i> tells <b>when</b>. It has no subject and verb of its own, so it is a phrase.`,
                        place: `<i>${o.place}</i> tells <b>where</b>. It has no subject and verb of its own, so it is a phrase.`,
                        ly: `<i>${o.ly}</i> is one word ending in -ly that tells how.`,
                        cl: `<i>${o.cl}</i> has its own subject and verb, so it is a clause.`,
                    }[k];
                    return {
                        q: `<u>${o[k]}</u>, ${lc(o.c)}.`,
                        ans: LA.mc(null, KIND_LABEL[k], KIND_LIST, { keepOrder: true }),
                        hint: 'Look at the underlined opener. Does it tell when, where or how? Does it have its own subject and verb?',
                        sol,
                    };
                },
            },
            {
                id: 'wordy-swap', name: 'Say it in fewer words', level: 1,
                directions: 'Which shorter word or words could replace the underlined phrase WITHOUT changing the meaning? Circle the letter.',
                gen(rng) {
                    const e = fresh(rng, WORDY, 'WORDY');
                    const { pre, phrase, post } = wordyParts(e);
                    const right = fitCase(e[1][0], pre);
                    return {
                        q: `${pre}${u(phrase)}${post}`,
                        ans: LA.mc(rng, right, e[2].map(w => fitCase(w, pre)), { inline: true }),
                        hint: 'Read the sentence with each choice. Which one keeps the meaning exactly the same?',
                        sol: `<i>${phrase}</i> means <b>${e[1][0]}</b>: <i>${pre}${fitCase(e[1][0], pre)}${post}</i> The other choices change the meaning.`,
                    };
                },
            },
            {
                id: 'move-opener', name: 'Move the opener to the front', level: 2,
                directions: 'Rewrite each sentence so it BEGINS with the underlined words. Add a comma after them.',
                gen(rng) {
                    const o = fresh(rng, OPEN, 'OPEN');
                    // Words like "Eagerly", "Suddenly" and "Bravely" sound odd at the END of a sentence, so they are not used here.
                    const k = rng.pick(/^(Eagerly|Suddenly|Bravely)$/.test(o.ly) ? ['time', 'place', 'cl'] : KINDS);
                    const op = o[k];
                    const ans = `${op}, ${lc(o.c)}.`;
                    const acc = [ans];
                    if (k !== 'cl') acc.push(`${op} ${lc(o.c)}.`);
                    return {
                        q: `${cap(o.c)} ${u(lc(op))}.`,
                        ans: LA.rewrite(ans, acc),
                        hint: 'Move the underlined words to the start and give them a capital letter. Add a comma. Does the old first word still need a capital?',
                        sol: `<i>${ans}</i>${k === 'cl' ? ' The opener is a clause, so the comma is a must.' : ''} The old first word is no longer first, so it is lowercase (unless it is a name or I).`,
                    };
                },
            },
            {
                id: 'flip-clause', name: 'Flip the clause', level: 2,
                directions: 'Rewrite each sentence so the clause comes FIRST. Use a comma.',
                gen(rng) {
                    const e = fresh(rng, FLIP, 'CLAUSES');
                    const w = waitWord(e[1]);
                    return {
                        q: mainFirst(e),
                        ans: LA.rewrite(clauseFirst(e)),
                        hint: `The clause starts with <i>${w}</i>. Move the whole clause to the front, then add a comma.`,
                        sol: `<i>${clauseFirst(e)}</i> — the clause <i>${e[1]}</i> comes first, so a comma follows it.`,
                    };
                },
            },
            {
                id: 'cut-redundant', name: 'Find the repeat', level: 2,
                directions: 'Which word or words repeat an idea and can be cut? Circle the letter.',
                gen(rng) {
                    const [s, cut, short, , keep] = fresh(rng, REDUN, 'REDUN');
                    return {
                        q: s,
                        ans: LA.mc(rng, cut, keep, { inline: true }),
                        hint: 'Which word or words say something the sentence already says?',
                        sol: `Cut <b>${cut}</b>: <i>${short}</i> The meaning stays the same.`,
                    };
                },
            },
            {
                id: 'tighten', name: 'Tighten the sentence', level: 2,
                directions: 'Rewrite each sentence without the words that repeat an idea.',
                gen(rng) {
                    const [s, cut, short, more] = fresh(rng, REDUN, 'REDUN');
                    return {
                        q: s,
                        ans: LA.rewrite(short, [short, ...more]),
                        hint: 'Find the words that say the same thing twice. Take them out and keep everything else.',
                        sol: `<i>${cut}</i> repeats an idea, so cut it: <i>${short}</i>`,
                    };
                },
            },
            {
                id: 'wordy-rewrite', name: 'Rewrite it clearly', level: 2,
                directions: 'Rewrite each sentence. Replace the underlined phrase with a shorter word or words that mean the same thing.',
                gen(rng) {
                    const e = fresh(rng, WORDY, 'WORDY');
                    const { pre, phrase, post } = wordyParts(e);
                    const all = e[1].map(w => `${pre}${fitCase(w, pre)}${post}`);
                    // "At that point in time, …" → "Then …" with or without the comma.
                    if (pre === '' && /^,/.test(post)) e[1].forEach(w => all.push(`${fitCase(w, pre)}${post.slice(1)}`));
                    return {
                        q: `${pre}${u(phrase)}${post}`,
                        ans: LA.rewrite(all[0], all),
                        hint: `What does <i>${phrase}</i> really mean? Say it in one or two words.`,
                        sol: `<i>${phrase}</i> → <b>${e[1][0]}</b>: <i>${all[0]}</i>`,
                    };
                },
            },
            {
                id: 'flows-better', name: 'Which flows better?', level: 2,
                directions: 'Read both paragraphs aloud. Which one flows better? Circle the letter.',
                gen(rng) {
                    const [choppy, smooth] = fresh(rng, PARAS_AB, 'PARAS_AB');
                    return {
                        q: 'Which paragraph has better sentence variety?',
                        ans: LA.mc(rng, smooth, [choppy]),
                        hint: 'Look at the first word of each sentence, and at how long the sentences are.',
                        sol: 'The better paragraph begins its sentences in different ways and mixes short and long sentences. The other one repeats the same start (or runs on with and… and…).',
                    };
                },
            },
            {
                id: 'change-type', name: 'Change the kind of sentence', level: 2,
                directions: 'Rewrite each statement as the kind of sentence the question asks for. Begin with the word given and use the right end mark.',
                gen(rng) {
                    const [st, kind, first, ans, more] = fresh(rng, TYPES, 'TYPES');
                    const acc = [ans, ...(more || [])];
                    if (kind === 'c') acc.push(ans.replace(/\.$/, '!'));
                    const hint = {
                        q: 'Move the helping verb in front of the subject. End with a question mark.',
                        x: `Start with <i>${first}</i>, then the describing word, then the rest. End with an exclamation point.`,
                        c: 'Drop <i>You should / You need to / You can</i> and start with the action verb.',
                    }[kind];
                    const sol = {
                        q: `<i>${ans}</i> — the helping verb <i>${first.toLowerCase()}</i> moved in front of the subject, and a question ends with a question mark.`,
                        x: `<i>${ans}</i> — an exclamation shows strong feeling and ends with an exclamation point.`,
                        c: `<i>${ans}</i> — a command starts with the action verb; <i>you</i> is understood. (An exclamation point is fine too if it is urgent.)`,
                    }[kind];
                    return {
                        q: `<i>${st}</i><br>Rewrite it as ${TYPE_ASK[kind]} that begins with <b>${first}</b>.`,
                        ans: LA.rewrite(ans, acc),
                        hint, sol,
                    };
                },
            },
            {
                id: 'fresh-connector', name: 'Choose a fresh joining word', level: 2,
                directions: 'Choose the joining word that makes sense in the blank. Circle the letter.',
                gen(rng) {
                    const [sent, right, wrong] = fresh(rng, CONNECT, 'CONNECT');
                    return {
                        q: sent.replace('___', LA.blank),
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: 'How are the two ideas connected? A surprise, the same time, a reason, an "if not", right after, or the opposite of the sentence before?',
                        sol: `<b>${right}</b> ${CONNECT_MEANS[right.toLowerCase()]}: <i>${sent.replace('___', right)}</i>`,
                        topic: 'connect-' + sent.slice(0, 20),
                    };
                },
            },
            {
                id: 'avoid-repeat', name: 'Don\'t repeat the noun', level: 2,
                directions: 'The underlined words repeat a noun from the sentence before. Which words could replace them? Circle the letter.',
                gen(rng) {
                    const [a, b, n, p, xp, g, xg] = fresh(rng, REPEAT, 'REPEAT');
                    const usePron = rng.bool();
                    const right = usePron ? p : g;
                    return {
                        q: `${a} ${b.replace('{}', `<u>${n}</u>`)}`,
                        ans: LA.mc(rng, right, [xp, xg], { inline: true }),
                        hint: 'The new words must point back to the same thing: one or more than one? And what kind of thing is it?',
                        sol: usePron
                            ? `<b>${p}</b> stands for <i>${n}</i>. <i>${xp}</i> is the wrong pronoun here, and <i>${xg.toLowerCase()}</i> names the wrong kind of thing.`
                            : `<b>${g}</b> points back to <i>${n}</i> without repeating it. <i>${xp}</i> is the wrong pronoun here, and <i>${xg.toLowerCase()}</i> names the wrong kind of thing.`,
                    };
                },
            },
            {
                id: 'fix-comma', name: 'Fix the comma mistake', level: 3,
                directions: 'Each sentence has one comma mistake: a comma is missing, or a comma does not belong. Write the sentence correctly.',
                gen(rng) {
                    const e = fresh(rng, CLAUSES_FIX, 'CLAUSES');
                    if (rng.bool()) {
                        return { q: clauseFirstNoComma(e), ans: LA.rewrite(clauseFirst(e)), hint: 'Find the clause. Is it at the start or at the end of the sentence?', sol: `The clause <i>${e[1]}</i> comes first, so it needs a comma after it: <i>${clauseFirst(e)}</i>` };
                    }
                    return { q: `${cap(e[0])}, ${e[1]}.`, ans: LA.rewrite(mainFirst(e)), hint: 'Find the clause. Is it at the start or at the end of the sentence?', sol: `The <i>${waitWord(e[1])}</i> clause comes second, so no comma belongs before it: <i>${mainFirst(e)}</i>` };
                },
            },
            {
                id: 'imitate', name: 'Write it this way', level: 3,
                directions: 'Write ONE sentence about the topic that begins the way the question asks. Remember the comma.',
                gen(rng) {
                    const topic = rng.pick(IMITATE_TOPICS);
                    const p = rng.pick(PATTERNS);
                    return {
                        q: `Topic: <b>${topic}</b>. Write a sentence that ${p.ask}.`,
                        ans: LA.open(IMITATE[topic][p.id], [p.check, 'There is a comma right after the opener.', 'It is one complete sentence about the topic.'], { lines: 2 }),
                        hint: p.id === 'when' || p.id === 'if' ? 'Write the clause first (it needs its own subject and verb), then a comma, then the main sentence.' : 'Write the opener, then a comma, then who or what and what happened.',
                        sol: 'Any sentence about the topic works if it begins the right way and has the comma.',
                    };
                },
            },
            {
                id: 'vary-para', name: 'Revise for variety', level: 3,
                directions: 'Writing task. Rewrite the paragraph so the sentences begin in different ways and have different lengths. Keep the facts.',
                gen(rng) {
                    const [choppy, smooth] = fresh(rng, PARAS_RW, 'PARAS_RW');
                    return {
                        q: `<i>${choppy}</i>`,
                        ans: LA.open(smooth, ['No more than two sentences begin with the same word.', 'At least one sentence begins with a time phrase, place phrase, -ly word or clause.', 'There is a mix of short and long sentences.', 'All the facts are still there.', 'Commas follow opening clauses.'], { lines: 5 }),
                        hint: 'Write the first word of each sentence in the margin. Then change some openers and combine a few sentences.',
                        sol: 'Many revisions are possible. Yours should sound smooth when read aloud and keep every fact.',
                    };
                },
            },
            {
                id: 'audit', name: 'Sentence audit', level: 3, passage: true,
                directions: 'Read the paragraph. Audit its sentences, then decide what the writer should change.',
                gen(rng) {
                    const [title, prob, text] = fresh(rng, AUDIT, 'AUDIT');
                    const sents = sentencesOf(text);
                    const firsts = sents.map(firstWord);
                    const ands = (text.match(/\band\b/gi) || []).length;
                    const lens = sents.map(x => x.split(/\s+/).length);
                    const why = {
                        start: `${firsts.filter(w => w === firsts[0]).length} of the 6 sentences begin with <i>${firsts[0]}</i>. Change some openers.`,
                        length: `The sentences have ${lens.join(', ')} words — all about the same. Combine a few and add one short, punchy one.`,
                        and: `<i>And</i> is used ${ands} times. Use fresh joining words, split some sentences, or turn a list into a series with commas.`,
                        none: `The first words are all different, the lengths are mixed (${lens.join(', ')} words), and <i>and</i> is used ${ands} time${ands === 1 ? '' : 's'}.`,
                    }[prob];
                    return {
                        title,
                        passage: `<p>${sents.map((x, k) => `<sup>${k + 1}</sup>${x}`).join(' ')}</p>`,
                        items: [
                            { q: 'Write the first word of each sentence, in order, separated by commas.', ans: LA.seq(firsts, { lines: 2 }), hint: 'Each little number marks the start of a sentence.', sol: `The first words are: ${firsts.join(', ')}.` },
                            { q: 'What should the writer change most?', ans: LA.mc(null, AUDIT_PROB[prob], AUDIT_LIST, { keepOrder: true }), hint: 'Look at your list of first words, count the words in each sentence, and count the <i>and</i>s.', sol: why },
                        ],
                    };
                },
            },
            {
                id: 'writing-task', name: 'Writing task: no two starts alike', level: 3,
                directions: 'Writing task. Plan in the chart, then write your paragraph on the lines.',
                gen(rng) {
                    const [topic, sample] = rng.pick(TASKS);
                    const rows = [1, 2, 3, 4, 5, 6].map(n => `<tr><td>${n}</td><td></td><td></td></tr>`).join('');
                    const org = `<table class="la-organizer"><tr><th style="width:8%">#</th><th>First word of the sentence</th><th>Short or long?</th></tr>${rows}</table>`;
                    return {
                        q: `Write a paragraph of 5 or 6 sentences about <b>${topic}</b>. No two sentences may begin with the same word. Include one short, punchy sentence and one sentence that begins with <i>When</i> or <i>If</i>.`,
                        ans: LA.open(sample, ['No two sentences begin with the same word.', 'At least one short, punchy sentence (2–5 words).', 'At least one sentence begins with a When or If clause, followed by a comma.', 'Some sentences are long and some are short.', 'No wordy phrases or repeated ideas.'], { lines: 8, organizer: org }),
                        hint: 'Plan the first word of each sentence in the chart before you write.',
                        sol: 'Check your first words in the chart: all different? Then read it aloud to hear the mix of lengths.',
                    };
                },
            },
        ],
        assignment: [
            ['needs-comma', 3], ['opener-type', 4], ['wordy-swap', 4],
            ['move-opener', 4], ['flip-clause', 3], ['cut-redundant', 3], ['tighten', 3], ['wordy-rewrite', 3], ['flows-better', 1],
            ['change-type', 3], ['fresh-connector', 3], ['avoid-repeat', 3],
            ['fix-comma', 4], ['imitate', 3], ['audit', 1], ['vary-para', 1], ['writing-task', 1],
        ],
    });
})();
