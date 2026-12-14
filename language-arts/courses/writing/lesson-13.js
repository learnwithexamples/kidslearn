/* Writing · Step 13 · From Paragraph to Essay: introduction (hook, background, thesis), body paragraphs, conclusion. */
(function () {
    'use strict';

    // Many generators draw on the same essay bank. Counting picks per rng (one rng per sheet / practice
    // session) spreads the essays evenly, and the facet tags below keep one item from giving away another's
    // answer on the same sheet (T = shows the thesis, H = shows a hook, R = shows the restated thesis,
    // B = shows the body topic sentences in order).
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
    const tags = (e, f) => f.split('').map(ch => `${e.id}:${ch}`);
    const L = 'ABCDEFGHIJ';
    const para = sents => `<p class="la-para" style="text-indent:2em;margin:6px 0">${sents.join(' ')}</p>`;
    const list = sents => `<ul style="margin:4px 0">${sents.map(s => `<li>${s}</li>`).join('')}</ul>`;
    // Quote a sentence in a solution; a sentence that already holds a quotation gets single inner marks.
    const qt = x => `“${x.replace(/“/g, '‘').replace(/”/g, '’')}”`;
    const lettered = sents => sents.map((s, i) => `<b>${L[i]}</b>. ${s}`).join('<br>');

    // ── The essay bank ──
    // Each entry is a complete five-paragraph essay taken apart, plus the "wrong" sentences the drills need.
    // hooks: two hooks [type, sentence]; bg: two background sentences (the second follows from the first);
    // thesis: road-map thesis; pts: the three points as short notes (thesis order); ts: body topic sentences;
    // det: two details per body paragraph; off: a body topic sentence the thesis never promised (offPt: its note);
    // announce / fact / question / broad: four things that are NOT a thesis; narrow: covers only one point;
    // restate, sum, final: the conclusion; newIdea: a new point that does not belong in the conclusion;
    // changed: a "restatement" that changes the meaning; g: group (hooks from the same group are never used
    // as off-topic choices for each other).
    const E = [
        {
            id: 'garden', g: 'food', subj: 'school gardens',
            prompt: 'Should every school have a garden? Write an essay that states your opinion and gives three reasons.',
            hooks: [['question', 'Have you ever pulled a carrot out of the dirt, rinsed it off, and eaten it on the spot?'], ['scene', 'Imagine a science class where the lab is a patch of soil and the experiments grow taller every week.']],
            bg: ['Many schools have a lawn or an empty corner that nobody uses.', 'That space could become a garden where students plant, water, and harvest their own crops.'],
            thesis: 'Every school should have a garden because it teaches science, provides fresh food, and gets students outdoors.',
            pts: ['learning science', 'fresh food', 'time outdoors'],
            ts: ['First of all, a garden turns science lessons into hands-on work.', 'A garden also puts fresh, healthy food on the lunch table.', 'Finally, a garden gets students outside in the fresh air.'],
            det: [['Students can watch seeds sprout, measure how fast plants grow, and test which soil works best.', 'Lessons about roots, sunlight, and insects make more sense when you can see them up close.'],
                ['Kids can pick lettuce, tomatoes, and beans that they grew themselves.', 'Many kids are more willing to taste a vegetable they planted.'],
                ['Weeding, digging, and watering give kids a break from sitting at desks.', 'Time outdoors can help students feel calm and ready to learn.']],
            off: 'In addition, garden paths can be decorated with colorful painted rocks.', offPt: 'painted rocks',
            announce: 'In this essay, I will tell you about school gardens.', fact: 'Some schools have gardens.', question: 'Should every school have a garden?', broad: 'Plants are important to the whole world.', narrow: 'School gardens help students learn about plants.',
            restate: 'In conclusion, a garden is one of the best things a school can grow.',
            sum: 'It brings science to life, fills lunch trays with fresh vegetables, and gives students time in the sun.',
            final: 'If your school has an empty patch of grass, ask your principal about planting a garden there.',
            newIdea: 'Gardens can also raise money for the school through plant sales.',
            changed: 'In conclusion, a few schools might want to try a garden someday.',
        },
        {
            id: 'dogs', g: 'pets', subj: 'dogs as family pets',
            prompt: 'What makes dogs good family pets? Write an essay with three reasons.',
            hooks: [['fact', 'Dogs were the very first animals that people tamed, thousands of years ago.'], ['quote', 'My grandpa likes to say, “A dog is the only friend who is always happy to see you.”']],
            bg: ['Families choose many kinds of pets, from goldfish to guinea pigs.', 'Of all these pets, dogs are among the most popular.'],
            thesis: 'Dogs make wonderful family pets because they are loyal, active, and protective.',
            pts: ['loyalty', 'staying active', 'protecting the family'],
            ts: ['First, dogs are some of the most loyal animals on Earth.', 'Dogs also keep their families active.', 'Most important of all, dogs help protect the people they love.'],
            det: [['Many dogs follow their owners from room to room and wait by the door when they leave.', 'A dog stays a true friend whether you have a good day or a bad one.'],
                ['Most dogs need a walk or a game of fetch every day.', 'Their owners get exercise too, whether they want it or not.'],
                ['A dog often barks when a stranger comes near the house.', 'That warning helps families feel safe, day and night.']],
            off: 'In addition, dogs come in many different colors.', offPt: 'their colors',
            announce: 'This essay is about dogs.', fact: 'Dogs have four legs and a tail.', question: 'Are dogs good pets for families?', broad: 'Animals make life better in every way.', narrow: 'Dogs are loyal.',
            restate: 'As you can see, a dog can be one of the best members of a family.',
            sum: 'A loyal, playful, watchful dog gives back far more than it takes.',
            final: 'If your family is ready for the work, a dog might be waiting for you at the local shelter.',
            newIdea: 'Dogs can also be trained to guide people who cannot see.',
            changed: 'As you can see, dogs are sometimes okay as pets.',
        },
        {
            id: 'swim', g: 'sport', subj: 'learning to swim',
            prompt: 'Should every child learn to swim? Write an essay that states your opinion and gives three reasons.',
            hooks: [['question', 'What would you do if you fell off a dock into deep water?'], ['bold', 'Swimming is not just a sport — it is a skill that can save your life.']],
            bg: ['Lakes, pools, rivers, and beaches are all around us.', 'Each summer, many kids spend hours swimming and playing in these places.'],
            thesis: 'Every child should learn to swim because swimming keeps them safe, gives them great exercise, and offers fun that lasts a lifetime.',
            pts: ['safety', 'exercise', 'lifelong fun'],
            ts: ['To begin with, knowing how to swim keeps kids safe around water.', 'Swimming is also one of the best kinds of exercise.', 'Best of all, swimming is fun that can last a whole lifetime.'],
            det: [['A child who can float and swim to the edge is much safer after a fall into deep water.', 'Strong swimmers can also stay calm when a wave knocks them over.'],
                ['Every stroke works the arms, legs, heart, and lungs at the same time.', 'Because the water holds the body up, swimming is gentle on the joints.'],
                ['People of all ages can swim, from toddlers to great-grandparents.', 'Swimmers can enjoy pool parties, snorkeling, and lake trips for years to come.']],
            off: 'Another reason is that swimsuits come in bright, fun patterns.', offPt: 'colorful swimsuits',
            announce: 'I am going to write about swimming.', fact: 'Swimming pools are filled with water.', question: 'Should all kids learn to swim?', broad: 'Sports are good for people everywhere.', narrow: 'Swimming is good exercise.',
            restate: 'In short, learning to swim is a gift every child deserves.',
            sum: 'It protects kids in the water, builds strong bodies, and opens the door to years of summer fun.',
            final: 'If you have not learned yet, ask about lessons at your local pool this summer.',
            newIdea: 'Strong swimmers can also become lifeguards and earn money.',
            changed: 'In short, swimming is something only a few kids need to learn.',
        },
        {
            id: 'library', g: 'learn', subj: 'public libraries',
            prompt: 'Why is a public library important to a town? Write an essay with three reasons.',
            hooks: [['fact', 'A library card is free, yet it unlocks thousands of books, movies, and magazines.'], ['scene', 'Picture a quiet room filled with books on every subject you can imagine, and all of them are yours to borrow.']],
            bg: ['Almost every town and city has a public library.', 'Anyone who lives in that town can use it, from babies to grandparents.'],
            thesis: 'Public libraries are treasures for a town because they offer free books, quiet places to study, and fun events.',
            pts: ['free books', 'quiet study space', 'fun events'],
            ts: ['First, a library lends books for free.', 'Libraries also give people a quiet place to study.', 'Finally, libraries host fun events for the whole community.'],
            det: [['A family can borrow a stack of books every week without spending a penny.', 'That means every child can read, even if books at the store cost too much.'],
                ['Students can find a table, a computer, and peace and quiet for homework.', 'Librarians are there to help them find what they need.'],
                ['Many libraries hold story times, craft clubs, and summer reading contests.', 'These events bring neighbors together and turn reading into a party.']],
            off: 'Also, some library buildings have very tall windows.', offPt: 'tall windows',
            announce: 'My essay will be about libraries.', fact: 'Libraries keep books on shelves.', question: 'Why should towns have libraries?', broad: 'Learning is important in many ways.', narrow: 'Libraries let people borrow books.',
            restate: 'Clearly, a public library is one of the most valuable places in any town.',
            sum: 'Its free books, peaceful study spaces, and lively events give something to everyone.',
            final: 'If you do not have a library card yet, this is the week to get one.',
            newIdea: 'Libraries also sell old books to raise money.',
            changed: 'Clearly, libraries are nice, but towns could do without them.',
        },
        {
            id: 'recess', g: 'school', subj: 'recess',
            prompt: 'Should recess ever be cut? Write an essay that states your opinion and gives three reasons.',
            hooks: [['question', 'What is the one part of the school day that nobody ever wants to miss?'], ['bold', 'Recess is not a break from learning; it is part of learning.']],
            bg: ['Most elementary schools give students a short break to play outside.', 'Some people think this outdoor playtime should be cut to make room for more lessons.'],
            thesis: 'Recess should never be cut because it gives kids exercise, builds friendships, and helps students focus.',
            pts: ['exercise', 'friendships', 'better focus'],
            ts: ['First of all, recess gets kids moving.', 'Recess also helps kids make and keep friends.', 'Most important, recess helps students focus when they return to class.'],
            det: [['Children run, climb, jump rope, and play tag during this break.', 'That activity keeps their hearts and muscles strong.'],
                ['On the playground, kids invent games and take turns.', 'They learn to share, settle arguments, and include others.'],
                ['After a break, the brain is ready to pay attention again.', 'Many teachers notice that students work better after they have played.']],
            off: 'In addition, the playground has a blue slide and two swings.', offPt: 'the playground equipment',
            announce: 'This essay will tell you about recess.', fact: 'Recess happens during the school day.', question: 'Is recess important?', broad: 'Kids need many things in life.', narrow: 'Recess gives kids exercise.',
            restate: 'For these reasons, recess deserves a safe spot in every school day.',
            sum: 'Time to play makes kids healthier, friendlier, and sharper in class.',
            final: 'Before a school cuts recess, it should think about everything students would lose.',
            newIdea: 'Recess is also a good time to eat a snack.',
            changed: 'For these reasons, recess should be made shorter.',
        },
        {
            id: 'bike', g: 'travel', subj: 'bicycles',
            prompt: 'Why are bicycles a smart way to get around? Write an essay with three reasons.',
            hooks: [['fact', 'On a bicycle, most people can travel three or four times faster than they can walk, without burning a drop of fuel.'], ['scene', 'Imagine zooming past a line of cars stuck in traffic while the wind rushes past your helmet.']],
            bg: ['People get around in cars, buses, trains, and planes.', 'For short trips, though, there is a simpler choice that has been around for about two hundred years.'],
            thesis: 'Bicycles are a smart way to travel because they are cheap, clean, and healthy.',
            pts: ['low cost', 'clean air', 'good health'],
            ts: ['To begin with, bicycles cost very little to use.', 'Bicycles are also clean for the planet.', 'Best of all, riding a bike keeps the rider healthy.'],
            det: [['A bike needs no gas, and simple repairs are not expensive.', 'Many riders can fix a flat tire themselves with a small kit.'],
                ['Bikes do not burn fuel, so they send no smoke into the air.', 'Every car trip replaced by a bike ride means cleaner air for everyone.'],
                ['Pedaling makes the heart, lungs, and legs stronger.', 'Riders get their exercise while they travel, so they save time too.']],
            off: 'In addition, bicycle bells can make many different sounds.', offPt: 'bicycle bells',
            announce: 'Today I will write about bikes.', fact: 'A bicycle has two wheels.', question: 'Are bikes a good way to travel?', broad: 'Transportation matters to everyone on Earth.', narrow: 'Bikes do not use gas.',
            restate: 'All in all, the bicycle is one of the smartest ways to get from place to place.',
            sum: 'It saves money, protects the air, and builds strong bodies.',
            final: 'Next time you need to go somewhere close, try leaving the car at home and riding instead.',
            newIdea: 'Bikes are also easy to park in crowded cities.',
            changed: 'All in all, bicycles are a slow and costly way to travel.',
        },
        {
            id: 'bees', g: 'nature', subj: 'honeybees',
            prompt: 'Why are honeybees amazing? Write an informative essay with three main points.',
            hooks: [['fact', 'A single honeybee makes only about one-twelfth of a teaspoon of honey in its whole life.'], ['question', 'What would your lunch look like without bees?']],
            bg: ['Honeybees are small, fuzzy insects that live together in hives.', 'A healthy hive can hold tens of thousands of these busy workers.'],
            thesis: 'Honeybees are amazing insects because they pollinate crops, make honey, and work together as a team.',
            pts: ['pollinating crops', 'making honey', 'teamwork'],
            ts: ['First, honeybees pollinate many of the crops people eat.', 'Honeybees also make honey.', 'Finally, honeybees are experts at teamwork.'],
            det: [['As a bee gathers nectar, pollen sticks to its fuzzy body and rubs off on the next flower.', 'This helps apples, almonds, blueberries, and many other crops grow.'],
                ['Bees turn flower nectar into honey and store it in wax cells.', 'The honey feeds the hive through the long, cold winter.'],
                ['Every bee in the hive has a job, such as cleaning, guarding, or gathering food.', 'Bees even do a special dance to tell one another where to find flowers.']],
            off: 'Also, some people are afraid of bees.', offPt: 'people’s fear of bees',
            announce: 'I am going to tell you about honeybees.', fact: 'Honeybees are insects.', question: 'Why are honeybees important?', broad: 'Insects are interesting in many ways.', narrow: 'Honeybees make honey.',
            restate: 'To sum up, honeybees are tiny creatures that do giant jobs.',
            sum: 'They help our food grow, fill their hives with honey, and work together like a well-trained team.',
            final: 'Planting flowers in your yard is one easy way to help these hard workers.',
            newIdea: 'Bees can also see some colors that people cannot see.',
            changed: 'To sum up, honeybees are pests that do very little.',
        },
        {
            id: 'camping', g: 'outdoors', subj: 'family camping trips',
            prompt: 'Why is camping a great family trip? Write an essay with three reasons.',
            hooks: [['scene', 'Imagine falling asleep to the sound of crickets while the stars shine through the tent window.'], ['bold', 'The best family vacation does not need a hotel at all.']],
            bg: ['Camping means sleeping outdoors in a tent or a cabin, often in a park or forest.', 'Whether they choose a tent or a cabin, families of all sizes enjoy sleeping close to the outdoors.'],
            thesis: 'Camping is a great family trip because it brings people close to nature, teaches new skills, and creates time together.',
            pts: ['nature', 'new skills', 'family time'],
            ts: ['First, camping brings families close to nature.', 'Camping also teaches useful new skills.', 'Most important of all, camping gives families time together.'],
            det: [['Campers can hike to waterfalls, spot deer, and listen to owls at night.', 'Being outdoors helps people notice the world around them.'],
                ['Kids can learn to set up a tent, read a trail map, and cook on a camp stove.', 'These skills build confidence that lasts long after the trip.'],
                ['With no screens to look at, families tell stories and play games by the campfire.', 'Those shared moments often become favorite memories.']],
            off: 'In addition, sleeping bags come in many sizes.', offPt: 'sleeping bag sizes',
            announce: 'This essay is about camping.', fact: 'People sleep in tents when they camp.', question: 'Is camping a good family trip?', broad: 'Vacations are fun for everyone.', narrow: 'Camping teaches kids to set up a tent.',
            restate: 'In conclusion, few trips can match a family camping adventure.',
            sum: 'Nature, new skills, and time together all fit inside one small tent.',
            final: 'Why not plan a night under the stars this summer, even if it is just in your backyard?',
            newIdea: 'Camping can also cost less than staying in a hotel.',
            changed: 'In conclusion, camping is too much work for most families.',
        },
        {
            id: 'language', g: 'learn', subj: 'learning a second language',
            prompt: 'Is learning a second language worth the effort? Write an essay that states your opinion and gives three reasons.',
            hooks: [['question', 'Have you ever wished you could understand what people around you were saying in another language?'], ['fact', 'People around the world speak thousands of different languages.']],
            bg: ['Many schools offer classes in Spanish, French, Chinese, or other languages.', 'Some students wonder whether these classes are worth the effort.'],
            thesis: 'Learning a second language is worth it because it makes travel easier, helps you make new friends, and exercises your brain.',
            pts: ['travel', 'new friends', 'brain exercise'],
            ts: ['First of all, knowing a second language makes travel easier.', 'A new language also helps you make new friends.', 'Finally, learning a language is great exercise for the brain.'],
            det: [['Travelers can read signs, order food, and ask for directions on their own.', 'They can enjoy a new place instead of feeling lost in it.'],
                ['You can talk with classmates, neighbors, and pen pals who speak that language.', 'People often feel welcome when someone makes the effort to speak their language.'],
                ['Remembering new words and rules makes your memory work hard.', 'Switching between two languages also trains the brain to think in flexible ways.']],
            off: 'Also, some language textbooks are very heavy.', offPt: 'heavy textbooks',
            announce: 'In this essay, I will write about languages.', fact: 'Spanish is a language.', question: 'Should kids learn a second language?', broad: 'Talking is important to everyone.', narrow: 'A second language helps when you travel.',
            restate: 'Clearly, learning a second language is time well spent.',
            sum: 'It opens doors when you travel, connects you to new people, and keeps your mind sharp.',
            final: 'Why not start today by learning to say hello in a new language?',
            newIdea: 'Some jobs also pay more to workers who speak two languages.',
            changed: 'Clearly, learning a second language is a waste of time.',
        },
        {
            id: 'breakfast', g: 'food', subj: 'eating breakfast',
            prompt: 'Why should kids eat breakfast every day? Write an essay with three reasons.',
            hooks: [['question', 'Have you ever had a growling stomach in the middle of a math test?'], ['quote', 'My grandmother always says, “Breakfast is the fuel that starts your engine.”']],
            bg: ['Busy mornings make it easy to skip the first meal of the day.', 'Yet that meal may matter more than people think.'],
            thesis: 'Kids should eat breakfast every day because it gives them energy, helps them focus, and keeps them healthy.',
            pts: ['energy', 'focus', 'health'],
            ts: ['First, breakfast gives the body energy for the morning.', 'Breakfast also helps students focus in class.', 'Most important, a good breakfast helps keep kids healthy.'],
            det: [['After a long night of sleep, the body needs fuel to get moving.', 'A bowl of oatmeal or an egg can power a child until lunch.'],
                ['A hungry student often thinks about food instead of the lesson.', 'With a full stomach, it is easier to listen and remember.'],
                ['Foods like fruit, whole grains, and milk give the body vitamins it needs.', 'A healthy breakfast can also keep kids from grabbing junk food later in the morning.']],
            off: 'In addition, cereal boxes often have games on the back.', offPt: 'games on cereal boxes',
            announce: 'This essay is about breakfast.', fact: 'Breakfast is the first meal of the day.', question: 'Why should kids eat breakfast?', broad: 'Food is important to all living things.', narrow: 'Breakfast gives you energy.',
            restate: 'In short, breakfast is a meal no kid should skip.',
            sum: 'It fuels the body, sharpens the mind, and builds healthy habits.',
            final: 'Tonight, try setting out a bowl and a piece of fruit so breakfast is ready when you wake up.',
            newIdea: 'Breakfast is also a good time to talk with your family.',
            changed: 'In short, breakfast is a meal kids can skip without any problem.',
        },
        {
            id: 'teams', g: 'sport', subj: 'team sports',
            prompt: 'Should kids play a team sport? Write an essay that states your opinion and gives three reasons.',
            hooks: [['quote', 'Our soccer coach always says, “Nobody wins alone.”'], ['bold', 'Some of the most important lessons in life are learned on a playing field.']],
            bg: ['Millions of kids play on teams for sports like soccer, basketball, and baseball.', 'These players spend hours each week at practices and games.'],
            thesis: 'Kids should play a team sport because it builds fitness, teaches cooperation, and helps them learn to handle losing.',
            pts: ['fitness', 'cooperation', 'handling losing'],
            ts: ['To begin with, team sports build fitness.', 'Team sports also teach players to cooperate.', 'Finally, team sports teach kids how to handle losing.'],
            det: [['Running, jumping, and throwing make muscles and hearts stronger.', 'Regular practices turn exercise into a healthy habit.'],
                ['Players must pass, share the ball, and trust each other.', 'They learn that a team works best when everyone does a part.'],
                ['Every team loses sometimes, no matter how hard it tries.', 'Players learn to shake hands, learn from mistakes, and try again next time.']],
            off: 'In addition, team uniforms can be washed in a machine.', offPt: 'washing uniforms',
            announce: 'I will now tell you about team sports.', fact: 'Basketball is played with a ball.', question: 'Are team sports good for kids?', broad: 'Games are fun for people of all ages.', narrow: 'Team sports make kids stronger.',
            restate: 'For these reasons, joining a team is one of the best choices a kid can make.',
            sum: 'Players get fit, learn to work together, and discover how to bounce back from a loss.',
            final: 'Even if you have never played before, give a team a try this season.',
            newIdea: 'Team sports can also lead to college scholarships.',
            changed: 'For these reasons, kids should only play sports by themselves.',
        },
        {
            id: 'reading', g: 'learn', subj: 'reading every day',
            prompt: 'Why should kids read every day? Write an essay with three reasons.',
            hooks: [['bold', 'A book is a ticket to anywhere in the universe.'], ['question', 'Where would you go if you could travel anywhere, even to another time?']],
            bg: ['Kids today can choose from games, videos, and many other activities.', 'Among all these choices, reading can seem old-fashioned.'],
            thesis: 'Kids should read every day because reading builds vocabulary, adds to their knowledge, and sparks their imagination.',
            pts: ['vocabulary', 'knowledge', 'imagination'],
            ts: ['First of all, reading every day builds a strong vocabulary.', 'Reading also adds to what kids know about the world.', 'Best of all, reading sparks the imagination.'],
            det: [['Books are full of words that people do not use in everyday talk.', 'Each time readers meet a new word, they learn a little more about using it.'],
                ['Readers can learn about volcanoes, ancient Egypt, or deep-sea animals.', 'This knowledge helps in school and in conversations.'],
                ['A story lets readers picture dragons, distant planets, and secret gardens.', 'Imagining these worlds helps kids dream up ideas of their own.']],
            off: 'Also, some books have shiny covers.', offPt: 'shiny covers',
            announce: 'This essay will be about reading.', fact: 'Books have pages.', question: 'Should kids read every day?', broad: 'School is important for everyone.', narrow: 'Reading teaches new words.',
            restate: 'As you can see, a little reading each day makes a big difference.',
            sum: 'It grows your word power, fills your mind with facts, and lets your imagination fly.',
            final: 'Tonight, pick a book and read just one chapter. You might not want to stop.',
            newIdea: 'Reading can also help you fall asleep at night.',
            changed: 'As you can see, reading is only useful for grown-ups.',
        },
        {
            id: 'cooking', g: 'food', subj: 'learning to cook',
            prompt: 'Should every child learn to cook? Write an essay that states your opinion and gives three reasons.',
            hooks: [['scene', 'Imagine the smell of warm bread that you baked with your own hands.'], ['question', 'Could you make yourself a healthy dinner tonight if you had to?']],
            bg: ['Many kids eat meals every day without knowing how they were made.', 'Yet cooking is a skill these kids could start learning in elementary school.'],
            thesis: 'Every child should learn to cook because cooking leads to healthier eating, uses math and reading skills, and builds independence.',
            pts: ['healthy eating', 'math and reading', 'independence'],
            ts: ['First, kids who cook tend to eat healthier food.', 'Cooking also puts math and reading skills to work.', 'Most important of all, cooking makes kids more independent.'],
            det: [['When you cook, you choose fresh ingredients and decide how much salt and sugar to add.', 'Kids are also more willing to taste vegetables in a dish they made.'],
                ['A cook reads a recipe step by step and follows the directions carefully.', 'Measuring cups, doubling a recipe, and timing the oven all use math.'],
                ['A child who can make a sandwich or scramble an egg does not need to wait for help.', 'That skill grows into cooking whole meals as they get older.']],
            off: 'In addition, many kitchens have tile floors.', offPt: 'kitchen floors',
            announce: 'My essay is about cooking.', fact: 'Ovens get hot.', question: 'Should kids learn to cook?', broad: 'Everyone should learn things.', narrow: 'Cooking uses math.',
            restate: 'In conclusion, the kitchen is one of the best classrooms a child can have.',
            sum: 'Cooking leads to better food, real-life math and reading practice, and the confidence to take care of yourself.',
            final: 'This weekend, ask a grown-up to help you cook one simple dish from start to finish.',
            newIdea: 'Cooking can also be a way to learn about other countries.',
            changed: 'In conclusion, children should stay out of the kitchen.',
        },
        {
            id: 'sleep', g: 'health', subj: 'why sleep matters',
            prompt: 'Why does sleep matter for kids? Write an informative essay with three main points.',
            hooks: [['fact', 'Kids your age need about nine to twelve hours of sleep every night.'], ['question', 'How do you feel the morning after you stay up too late?']],
            bg: ['Homework, sports, and screens can all push bedtime later and later.', 'As a result, many kids do not get as much sleep as their bodies need.'],
            thesis: 'Sleep matters because it helps kids grow, learn, and stay in a good mood.',
            pts: ['growing', 'learning', 'mood'],
            ts: ['To begin with, sleep helps the body grow.', 'Sleep also helps the brain learn.', 'Finally, a good night’s sleep keeps kids in a good mood.'],
            det: [['The body releases a growth hormone during deep sleep.', 'Sleep is also when muscles and other parts of the body repair themselves.'],
                ['While you sleep, your brain sorts and stores what you learned during the day.', 'That is why a rested student often remembers facts better on a test.'],
                ['Tired kids get grumpy and upset over small problems.', 'After enough sleep, it is easier to stay calm and get along with others.']],
            off: 'Also, some pillows are filled with feathers.', offPt: 'feather pillows',
            announce: 'I am going to explain sleep.', fact: 'Most people sleep at night.', question: 'Why do kids need sleep?', broad: 'Health is important for everyone.', narrow: 'Sleep helps you grow.',
            restate: 'To sum up, sleep is not wasted time; it is when the body and brain do important work.',
            sum: 'Enough rest helps kids grow strong, learn well, and feel cheerful.',
            final: 'Try turning off screens an hour before bed, and see how much better you feel.',
            newIdea: 'Sleep can also help your body fight off colds.',
            changed: 'To sum up, sleep is not very important for kids.',
        },
        {
            id: 'forests', g: 'outdoors', subj: 'forests',
            prompt: 'Why do forests matter? Write an informative essay with three main points.',
            hooks: [['fact', 'A single large tree can be home to hundreds of kinds of insects, birds, and other creatures.'], ['scene', 'Imagine walking under tall trees where the air is cool, the ground is soft, and birds are calling all around you.']],
            bg: ['Forests cover about one-third of the land on Earth.', 'Some of that forest land is hot and steamy, and some is cold and snowy.'],
            thesis: 'Forests matter because they clean the air, give animals homes, and hold the soil in place.',
            pts: ['clean air', 'animal homes', 'holding the soil'],
            ts: ['First, forests help keep the air clean.', 'Forests also give animals a place to live.', 'Most important, forests hold the soil in place.'],
            det: [['Trees take in carbon dioxide and give off oxygen.', 'Their leaves can also trap dust from the air.'],
                ['Owls nest in hollow trunks, squirrels store nuts in branches, and deer rest in the shade.', 'Without forests, many of these animals would have nowhere to go.'],
                ['Tree roots grip the dirt like a net.', 'This keeps heavy rain from washing the soil into rivers.']],
            off: 'Also, some people like to paint pictures of trees.', offPt: 'paintings of trees',
            announce: 'This essay is about forests.', fact: 'Forests have trees.', question: 'Why are forests important?', broad: 'Nature is good in every way.', narrow: 'Trees make oxygen.',
            restate: 'Clearly, forests do work that every living thing depends on.',
            sum: 'They clean the air, shelter wildlife, and protect the ground beneath our feet.',
            final: 'Planting even one tree is a small way to help keep forests growing.',
            newIdea: 'Forests also give us wood for houses and furniture.',
            changed: 'Clearly, forests matter only to the animals that live in them.',
        },
        {
            id: 'firstaid', g: 'health', subj: 'learning first aid',
            prompt: 'Should kids learn first aid? Write an essay that states your opinion and gives three reasons.',
            hooks: [['question', 'Would you know what to do if a friend cut their hand badly on the playground?'], ['bold', 'The first person to help in an emergency is often not a doctor.']],
            bg: ['Accidents can happen anywhere: a fall at home, a scrape at school, or a twisted ankle on a hike.', 'In the first minutes after any of these accidents, someone nearby has to know how to help.'],
            thesis: 'Kids should learn first aid because it helps them act in an emergency, builds confidence, and protects the people they love.',
            pts: ['acting in an emergency', 'confidence', 'protecting loved ones'],
            ts: ['First of all, first aid teaches kids what to do in an emergency.', 'Learning first aid also builds confidence.', 'Most important of all, first aid helps kids protect the people they love.'],
            det: [['Students learn how to clean a scrape, press on a cut to slow bleeding, and call for help.', 'Knowing these steps keeps them from freezing up when something goes wrong.'],
                ['Kids who have practiced feel calmer and braver when someone is hurt.', 'That calm helps them think clearly.'],
                ['Many accidents happen at home, around family members.', 'A child who knows first aid could help a little brother or a grandparent until help arrives.']],
            off: 'In addition, first aid kits are often red.', offPt: 'the color of first aid kits',
            announce: 'In this essay, I will talk about first aid.', fact: 'A first aid kit holds bandages.', question: 'Should kids learn first aid?', broad: 'Safety matters in every part of life.', narrow: 'First aid teaches you to clean a scrape.',
            restate: 'All in all, first aid is a skill no one is too young to learn.',
            sum: 'It prepares kids for emergencies, makes them braver, and lets them keep their families safe.',
            final: 'Ask your school or a community center whether it offers a first aid class for kids.',
            newIdea: 'First aid classes can also be a fun way to meet new people.',
            changed: 'All in all, only doctors need to know first aid.',
        },
        {
            id: 'water', g: 'home', subj: 'saving water at home',
            prompt: 'How can a family save water at home? Write an informative essay that explains three ways.',
            hooks: [['fact', 'A dripping faucet can waste thousands of gallons of water in a single year.'], ['question', 'How many times did you turn on a faucet today?']],
            bg: ['People use clean, fresh water from morning until night.', 'Yet only a small part of the water on Earth is fresh water that people can use.'],
            thesis: 'Families can save water by taking shorter showers, fixing leaks, and watering plants wisely.',
            pts: ['shorter showers', 'fixing leaks', 'watering wisely'],
            ts: ['The first way to save water is to take shorter showers.', 'Another way to save water is to fix leaks quickly.', 'A third way to save water is to water plants wisely.'],
            det: [['Every minute in the shower uses about two gallons of water.', 'Cutting just two minutes from each shower saves a lot over a year.'],
                ['A dripping faucet or a running toilet wastes water all day and night.', 'Fixing it can be as simple as replacing a small worn-out part.'],
                ['Watering early in the morning keeps the sun from drying up the water too fast.', 'Plants that need little water, like cactus and lavender, save even more.']],
            off: 'Another fact is that ocean water is salty.', offPt: 'salty ocean water',
            announce: 'This essay will be about water.', fact: 'Water freezes at 32 degrees Fahrenheit.', question: 'How can families save water?', broad: 'Earth needs to be protected in every way.', narrow: 'Short showers save water.',
            restate: 'In conclusion, saving water at home is easier than most people think.',
            sum: 'Quicker showers, fixed leaks, and smart watering all add up to big savings.',
            final: 'Pick one of these ideas and try it with your family this week.',
            newIdea: 'Water is also used to make electricity at dams.',
            changed: 'In conclusion, saving water at home is too hard to try.',
        },
        {
            id: 'music', g: 'arts', subj: 'learning an instrument',
            prompt: 'Is learning to play an instrument worth the effort? Write an essay that states your opinion and gives three reasons.',
            hooks: [['quote', 'My piano teacher likes to say, “Every expert was once a beginner.”'], ['scene', 'Imagine the moment you finally play a whole song without a single mistake.']],
            bg: ['Many kids take lessons on the piano, violin, guitar, or drums.', 'Learning any of these instruments takes years of practice.'],
            thesis: 'Learning to play an instrument is worth the effort because it teaches patience, trains the brain, and brings joy to the player and others.',
            pts: ['patience', 'brain training', 'joy'],
            ts: ['First, learning an instrument teaches patience.', 'Playing music also trains the brain.', 'Best of all, music brings joy to the player and to others.'],
            det: [['A new song can take weeks of practice before it sounds right.', 'Musicians learn that slow, steady work pays off.'],
                ['Reading notes, counting beats, and moving both hands at once keep the mind busy.', 'Musicians must also remember long pieces of music.'],
                ['Playing a favorite tune can turn a bad day into a good one.', 'Musicians can share that joy at concerts, parties, and family gatherings.']],
            off: 'In addition, some guitars are made of maple wood.', offPt: 'guitar wood',
            announce: 'Now I will tell you about music lessons.', fact: 'A piano has black and white keys.', question: 'Is learning an instrument worth it?', broad: 'Art is wonderful in every form.', narrow: 'Music lessons teach patience.',
            restate: 'As you can see, learning an instrument is worth every minute of practice.',
            sum: 'It builds patience, strengthens the mind, and fills life with music to share.',
            final: 'If you have ever wanted to play, ask whether your school has instruments you can borrow.',
            newIdea: 'Musicians can also earn money by playing at weddings.',
            changed: 'As you can see, learning an instrument takes too much time to be worth it.',
        },
        {
            id: 'cats', g: 'pets', subj: 'cats as apartment pets',
            prompt: 'What is the best pet for an apartment? Write an essay that states your opinion and gives three reasons.',
            hooks: [['bold', 'For people who live in apartments, the perfect pet purrs.'], ['question', 'What pet fits in a small home, stays quiet all day, and never needs a walk in the rain?']],
            bg: ['Many families live in apartments with no yard.', 'With no yard to play in, a pet for that kind of home must be chosen with care.'],
            thesis: 'Cats are the best pets for an apartment because they need little space, stay quiet, and take care of themselves.',
            pts: ['little space', 'quiet', 'independence'],
            ts: ['First of all, cats do not need much space.', 'Cats are also quiet neighbors.', 'Finally, cats are very independent.'],
            det: [['A cat is happy with a sunny window, a scratching post, and a cozy bed.', 'Cats get plenty of exercise chasing toys indoors.'],
                ['They rarely make loud noises that bother the people next door.', 'A cat’s soft meow is much quieter than a dog’s bark.'],
                ['Cats use a litter box, so they do not need to go outside for walks.', 'They even clean their own fur by licking it.']],
            off: 'Also, cats come in many colors and patterns.', offPt: 'cat colors',
            announce: 'My essay is about cats.', fact: 'Cats have whiskers.', question: 'What pet is best for an apartment?', broad: 'Pets are nice to have in many ways.', narrow: 'Cats are quiet.',
            restate: 'For these reasons, a cat is the perfect pet for apartment life.',
            sum: 'Cats fit into small spaces, keep the peace, and mostly look after themselves.',
            final: 'If you live in an apartment and want a pet, visit an animal shelter and meet a few cats.',
            newIdea: 'Cats can also catch mice.',
            changed: 'For these reasons, a cat is the worst pet for apartment life.',
        },
        {
            id: 'friend', g: 'people', subj: 'what makes a good friend',
            prompt: 'What makes a good friend? Write an essay that explains three qualities.',
            hooks: [['quote', 'An old saying goes, “A friend in need is a friend indeed.”'], ['question', 'Who would you call first if you had great news to share?']],
            bg: ['Most people know many classmates, teammates, and neighbors.', 'Only a few of them become true friends.'],
            thesis: 'A good friend is kind, honest, and loyal.',
            pts: ['kindness', 'honesty', 'loyalty'],
            ts: ['First, a good friend is kind.', 'A good friend is also honest.', 'Most important of all, a good friend is loyal.'],
            det: [['Kind friends share, cheer you up, and never make fun of you.', 'They notice when you are sad and ask what is wrong.'],
                ['An honest friend tells the truth, even when it is hard to hear.', 'You can trust what an honest friend says.'],
                ['A loyal friend sticks with you when things go wrong.', 'Loyal friends stand up for you, even when you are not there.']],
            off: 'In addition, many friends like the same movies.', offPt: 'liking the same movies',
            announce: 'I will write about friends.', fact: 'Friends sometimes go to the same school.', question: 'What makes a good friend?', broad: 'People are important in every way.', narrow: 'Good friends are kind.',
            restate: 'In short, a true friend is someone you can count on in many ways.',
            sum: 'Kindness, honesty, and loyalty are what turn a classmate into a true friend.',
            final: 'The best way to find a friend like this is to be one.',
            newIdea: 'A good friend is also funny.',
            changed: 'In short, a true friend is someone who agrees with everything you say.',
        },
        {
            id: 'bulb', g: 'history', subj: 'how the light bulb changed daily life',
            prompt: 'How did an invention change daily life? Write an informative essay about the light bulb (or another invention) with three main points.',
            hooks: [['scene', 'Imagine doing your homework by the flicker of a candle every single night.'], ['fact', 'Before electric lights, many families went to bed soon after the sun went down.']],
            bg: ['For thousands of years, people lit their homes with fire, candles, and oil lamps.', 'Then, in the late 1800s, inventors such as Thomas Edison made electric light bulbs that could glow for many hours.'],
            thesis: 'The electric light bulb changed daily life because it made homes safer, gave people more hours to work and learn, and lit up streets at night.',
            pts: ['safer homes', 'more hours to work and learn', 'lit streets'],
            ts: ['First, light bulbs made homes safer.', 'Light bulbs also gave people more hours to work and learn.', 'Finally, light bulbs lit up streets after dark.'],
            det: [['Candles and oil lamps could tip over and start fires.', 'Electric lights gave off light without an open flame.'],
                ['Families could read, sew, and study long after sunset.', 'Factories and shops could stay open into the evening.'],
                ['Bright streetlights helped people find their way home at night.', 'Cities became busier and livelier after dark.']],
            off: 'Also, light bulbs come in many shapes.', offPt: 'bulb shapes',
            announce: 'This essay is about the light bulb.', fact: 'A light bulb uses electricity.', question: 'How did the light bulb change life?', broad: 'Inventions are important in every way.', narrow: 'Light bulbs made homes safer.',
            restate: 'To sum up, the light bulb is one of the inventions that changed how people live.',
            sum: 'It made homes safer, stretched the useful hours of the day, and brightened the streets.',
            final: 'The next time you flip a switch, think about how dark the world once was.',
            newIdea: 'Light bulbs also helped doctors see better during operations.',
            changed: 'To sum up, the light bulb did not change much in daily life.',
        },
        {
            id: 'volunteer', g: 'people', subj: 'kids volunteering',
            prompt: 'Should kids volunteer? Write an essay that states your opinion and gives three reasons.',
            hooks: [['bold', 'You do not have to be a grown-up to make your town a better place.'], ['scene', 'Imagine the smile on a neighbor’s face when you deliver a basket of fresh vegetables.']],
            bg: ['Volunteers are people who give their time to help others without getting paid.', 'Many people think of this kind of work as something only adults do.'],
            thesis: 'Kids should volunteer because it helps the community, teaches new skills, and makes them feel good.',
            pts: ['helping the community', 'learning skills', 'feeling good'],
            ts: ['First, volunteering helps the whole community.', 'Volunteering also teaches kids useful skills.', 'Best of all, helping others feels good.'],
            det: [['Kids can pick up litter in parks, collect food for a food bank, or read to younger children.', 'Each small job makes the town a cleaner, kinder place.'],
                ['Volunteers learn to plan, work on a team, and talk with new people.', 'These skills help at school and later at work.'],
                ['Seeing someone you helped smile is a great feeling.', 'Many volunteers say they get back more than they give.']],
            off: 'In addition, some volunteers wear matching T-shirts.', offPt: 'matching T-shirts',
            announce: 'In this essay, I will discuss volunteering.', fact: 'Volunteers do not get paid.', question: 'Should kids volunteer?', broad: 'Helping is good in every way.', narrow: 'Volunteering teaches teamwork.',
            restate: 'Clearly, kids have a lot to gain from volunteering.',
            sum: 'Their work improves the community, builds their skills, and lifts their spirits.',
            final: 'Ask your family to choose one volunteer project you can do together this month.',
            newIdea: 'Volunteering can also look good on a job application later.',
            changed: 'Clearly, volunteering is a job only for adults.',
        },
        {
            id: 'chores', g: 'home', subj: 'kids doing chores',
            prompt: 'Should kids do chores at home? Write an essay that states your opinion and gives three reasons.',
            hooks: [['question', 'Who cleans up after dinner at your house?'], ['bold', 'Doing chores is one of the best things that can happen to a kid.']],
            bg: ['Running a home takes a lot of work, from washing dishes to taking out the trash.', 'In some families, the grown-ups do almost all of that work.'],
            thesis: 'Kids should do chores because chores teach responsibility, help the family work as a team, and build skills for life.',
            pts: ['responsibility', 'family teamwork', 'life skills'],
            ts: ['To begin with, chores teach responsibility.', 'Chores also help a family work as a team.', 'Finally, chores build skills kids will use for the rest of their lives.'],
            det: [['When a child must feed the dog every day, the dog depends on that child.', 'Kids learn to keep promises and finish jobs without reminders.'],
                ['When everyone pitches in, the work gets done faster.', 'Then the whole family has more time to relax together.'],
                ['Kids who do laundry, cook, and clean will know how when they live on their own.', 'These everyday skills make growing up a lot easier.']],
            off: 'In addition, brooms come in different sizes.', offPt: 'broom sizes',
            announce: 'My essay is going to be about chores.', fact: 'Washing dishes is a chore.', question: 'Should kids do chores?', broad: 'Work is part of everyone’s life.', narrow: 'Chores teach responsibility.',
            restate: 'For these reasons, every kid should have a few jobs at home.',
            sum: 'Chores build responsible kids, stronger families, and skills that last.',
            final: 'Tonight, offer to help with one job before anyone asks you.',
            newIdea: 'Some kids also earn an allowance for their chores.',
            changed: 'For these reasons, kids should never have to help at home.',
        },
        {
            id: 'chess', g: 'arts', subj: 'chess as a hobby',
            prompt: 'What is a hobby worth trying? Write an essay about chess (or another hobby) with three reasons.',
            hooks: [['fact', 'People have been playing chess for about 1,500 years.'], ['quote', 'My uncle always tells me, “In chess, as in life, think before you move.”']],
            bg: ['Chess is a board game for two players, and each player has sixteen pieces.', 'Each player tries to use those pieces to trap the other player’s king.'],
            thesis: 'Chess is a hobby worth trying because it builds thinking skills, teaches patience, and can be played by almost anyone.',
            pts: ['thinking skills', 'patience', 'anyone can play'],
            ts: ['First of all, chess builds thinking skills.', 'Chess also teaches patience.', 'Best of all, almost anyone can play chess.'],
            det: [['Players must plan ahead and guess what the other player will do next.', 'Every move is a small puzzle to solve.'],
                ['A single game can last a long time.', 'Players learn to slow down and think instead of rushing.'],
                ['Young kids, grandparents, and people around the world all play the same game.', 'All you need is a board, the pieces, and a partner.']],
            off: 'In addition, some chess sets are made of glass.', offPt: 'glass chess sets',
            announce: 'This essay will be about chess.', fact: 'A chessboard has sixty-four squares.', question: 'Is chess a good hobby?', broad: 'Hobbies are fun for everyone.', narrow: 'Chess makes you think.',
            restate: 'All in all, chess is a hobby that is easy to start and fun for a lifetime.',
            sum: 'It sharpens the mind, teaches patience, and welcomes players of every age.',
            final: 'Find a board, ask a friend to play, and make your first move.',
            newIdea: 'Chess players can also win trophies at tournaments.',
            changed: 'All in all, chess is a hobby only for experts.',
        },
        {
            id: 'trips', g: 'school', subj: 'school field trips',
            prompt: 'Should schools take field trips? Write an essay that states your opinion and gives three reasons.',
            hooks: [['scene', 'Imagine standing beneath the giant skeleton of a dinosaur instead of reading about it in a book.'], ['bold', 'Some of the best lessons happen outside the classroom.']],
            bg: ['A field trip is a school visit to a place like a museum, a farm, or a science center.', 'These trips take time and money to plan.'],
            thesis: 'Schools should take field trips because they make learning real, create lasting memories, and spark curiosity.',
            pts: ['real-world learning', 'lasting memories', 'curiosity'],
            ts: ['First, field trips make learning real.', 'Field trips also create memories that last.', 'Most important, field trips spark curiosity.'],
            det: [['At a farm, students can see how milk and eggs are produced instead of just reading about it.', 'Seeing something in person helps the lesson stick.'],
                ['Many adults still remember a class trip from years ago.', 'Sharing the adventure with classmates makes it even more special.'],
                ['A visit to a planetarium might make a student want to study space.', 'One trip can lead to a lifelong interest.']],
            off: 'In addition, school buses are painted yellow.', offPt: 'yellow buses',
            announce: 'I am going to write about field trips.', fact: 'Field trips usually happen during the school day.', question: 'Should schools take field trips?', broad: 'Learning matters in every part of life.', narrow: 'Field trips make learning real.',
            restate: 'In conclusion, field trips are worth every bit of planning they take.',
            sum: 'They bring lessons to life, give students memories to keep, and make them hungry to learn more.',
            final: 'If your class has a chance to take a trip this year, make the most of every minute.',
            newIdea: 'Field trips also let students eat lunch somewhere new.',
            changed: 'In conclusion, field trips are a waste of a school day.',
        },
        {
            id: 'parks', g: 'outdoors', subj: 'visiting a national park',
            prompt: 'What is a place every family should visit? Write an essay with three reasons.',
            hooks: [['question', 'Have you ever seen a geyser shoot hot water high into the sky?'], ['fact', 'The United States has more than sixty national parks.']],
            bg: ['A national park is land that the government protects for everyone to enjoy.', 'Such protected land holds some of the country’s most amazing places.'],
            thesis: 'Every family should visit a national park because the parks offer amazing views, wild animals, and outdoor adventures.',
            pts: ['amazing views', 'wild animals', 'outdoor adventures'],
            ts: ['First, national parks have some of the most amazing views on Earth.', 'National parks are also home to wild animals.', 'Finally, the parks are full of outdoor adventures.'],
            det: [['Visitors can gaze at deep canyons, huge waterfalls, and snowy mountain peaks.', 'Photos never look quite as grand as the real thing.'],
                ['Lucky visitors might spot bison, elk, bears, or bald eagles.', 'Seeing animals in their wild homes is very different from seeing them in a zoo.'],
                ['Families can hike trails, paddle canoes, and camp under the stars.', 'Park rangers lead programs that teach visitors about the land.']],
            off: 'In addition, many parks sell postcards in their gift shops.', offPt: 'gift shop postcards',
            announce: 'This essay is about national parks.', fact: 'National parks are protected land.', question: 'Should families visit national parks?', broad: 'Travel is exciting for everyone.', narrow: 'National parks have waterfalls.',
            restate: 'As you can see, a national park is a trip every family should take.',
            sum: 'Stunning views, wild animals, and exciting adventures are waiting in every park.',
            final: 'Look at a map tonight and find the national park closest to your home.',
            newIdea: 'National parks also bring money to the towns nearby.',
            changed: 'As you can see, national parks are only for expert hikers.',
        },
    ];

    // ── Pieces built from an essay ──
    const intro = (e, h = 0) => [e.hooks[h][1], ...e.bg, e.thesis];
    const conclusion = e => [e.restate, e.sum, e.final];
    const fullEssay = e => [
        para(intro(e)),
        ...e.ts.map((t, k) => para([t, ...e.det[k]])),
        para(conclusion(e)),
    ].join('');

    const HOOK_TYPES = { question: 'a question', fact: 'a surprising fact or number', scene: 'a tiny scene (“Imagine…”)', bold: 'a bold statement', quote: 'a quotation' };
    const HOOK_LIST = Object.values(HOOK_TYPES);
    const HOOK_WHY = {
        question: 'it asks the reader something, so the reader starts thinking of an answer',
        fact: 'it opens with a fact or number that makes the reader say “Really?”',
        scene: 'it puts the reader inside a little picture or moment',
        bold: 'it makes a strong, confident claim that the reader may want to argue with or learn more about',
        quote: 'it opens with someone’s words inside quotation marks',
    };
    const INTRO_PARTS = ['the hook', 'background', 'the thesis statement'];
    const THESIS_KINDS = ['a strong thesis', 'just an announcement', 'just a fact', 'a question', 'too broad'];
    const CONC_JOBS = ['restates the thesis', 'sums up the main points', 'leaves a final thought', 'adds a NEW idea (cut it!)'];

    // ── Essay facts (true/false and "which part of the essay?") ──
    const PARTS = ['the introduction', 'a body paragraph', 'the conclusion'];
    const FACTS = [
        ['An essay’s thesis statement does the same job as a paragraph’s topic sentence.', 'True', 'Both tell the reader the main idea that everything else will support.'],
        ['Each body paragraph should prove one main point.', 'True', 'One point per body paragraph keeps the essay easy to follow.'],
        ['The thesis statement is usually the first sentence of the introduction.', 'False', 'The hook comes first. The thesis is usually the LAST sentence of the introduction, at the narrow end of the funnel.'],
        ['The conclusion is a good place to add a brand-new reason.', 'False', 'A new reason belongs in a body paragraph. The conclusion only wraps up what the essay already proved.'],
        ['“In this essay I will tell you about volcanoes” is a strong thesis statement.', 'False', 'It only announces the topic. A thesis says something ABOUT the topic.'],
        ['The body paragraphs should follow the same order as the points in the thesis.', 'True', 'The thesis is a road map; the body paragraphs follow the road in the same order.'],
        ['A hook should connect to the topic of the essay.', 'True', 'A hook that has nothing to do with the topic confuses the reader.'],
        ['A five-paragraph essay has one introduction, three body paragraphs, and one conclusion.', 'True', '1 + 3 + 1 = 5 paragraphs.'],
        ['You should start a new paragraph when you move to a new main point.', 'True', 'New topic → new paragraph. That is the “To” in TiPToP.'],
        ['The conclusion should copy the thesis word for word.', 'False', 'Restate the thesis in NEW words so the ending feels fresh, not copied.'],
        ['A question can be a good hook.', 'True', 'A question makes the reader think of an answer, which pulls them into the essay.'],
        ['A thesis statement should be written as a question.', 'False', 'A hook may be a question, but the thesis is a statement that gives the writer’s answer.'],
        ['Background sentences tell the reader what the topic is and why it matters.', 'True', 'They sit between the hook and the thesis, in the middle of the funnel.'],
        ['It is fine to put all three main points in one giant body paragraph.', 'False', 'Each main point gets its own body paragraph.'],
        ['Each body paragraph begins with a topic sentence.', 'True', 'The topic sentence names the one point the paragraph will prove.'],
        ['“The End” is a good way to finish an essay.', 'False', 'Essays end with a final thought, not “The End.” That belongs on a storybook.'],
        ['A road-map thesis previews the main points of the body paragraphs.', 'True', 'Like a map, it shows the reader where the essay is going.'],
        ['A plain fact, like “Dogs have four legs,” makes a strong thesis.', 'False', 'There is nothing to prove. A thesis is a main point the essay has to show is true.'],
        ['Transition words like “Another reason” help the reader move from one body paragraph to the next.', 'True', 'They are like bridges between paragraphs.'],
        ['An introduction is shaped like a funnel: it starts wide and ends with the exact main point.', 'True', 'Hook (wide) → background → thesis (narrow).'],
        ['A body paragraph may prove a point that the thesis never mentioned.', 'False', 'Every body paragraph must prove part of the thesis. If it does not, change the paragraph or the thesis.'],
        ['The first line of every paragraph in an essay should be indented.', 'True', 'The indent shows the reader where each new paragraph begins.'],
        ['In a story, each new person speaking gets a new paragraph.', 'True', 'That is the last P in TiPToP: new Person speaking.'],
        ['A good final thought can be a suggestion, a prediction, or a call to action.', 'True', 'Each one gives the reader something to think about or do.'],
        ['Many writers add the title last, after the essay is written.', 'True', 'Once you know what the essay really says, a good title is easier to find.'],
        ['“Science is important” is too broad to be the thesis of a five-paragraph essay.', 'True', 'It could cover a whole library of books. Narrow it to something you can prove in three body paragraphs.'],
        ['Body paragraphs need evidence, such as facts, examples, or reasons.', 'True', 'Evidence is what proves each point.'],
        ['The conclusion should end with “That is all I know about this topic.”', 'False', 'That is a weak ending. Leave the reader with a final thought instead.'],
        ['Every body paragraph should start with exactly the same words.', 'False', 'Vary your transitions: First of all, Another reason, Most important of all.'],
        ['A conclusion has three jobs: restate the thesis, sum up the points, and leave a final thought.', 'True', 'Restate → sum up → final thought.'],
        ['Planning the essay in an organizer before writing makes it easier to keep the points in order.', 'True', 'The five-box plan shows the whole essay at a glance.'],
    ].map(([s, a, why]) => ({ kind: 'tf', s, a, why }));
    const WHICH = [
        ['It hooks the reader and states the thesis.', 0],
        ['It restates the thesis in new words.', 2],
        ['It proves one main point with facts, examples, or reasons.', 1],
        ['It begins with a topic sentence that picks up one part of the thesis.', 1],
        ['It leaves the reader with a final thought.', 2],
        ['It gives background so the reader understands the topic.', 0],
        ['It often begins with words like “In conclusion” or “To sum up.”', 2],
        ['It often begins with words like “First of all” or “Another reason.”', 1],
        ['In the triple-decker burger, it is the bottom bun.', 2],
        ['In the triple-decker burger, it is the top bun.', 0],
        ['A five-paragraph essay has three of these.', 1],
        ['It is shaped like a funnel: wide at the top, narrow at the bottom.', 0],
        ['It sums up the main points without adding any new ones.', 2],
        ['It grew out of one supporting sentence in a paragraph.', 1],
        ['It holds the thesis statement, which grew out of a paragraph’s topic sentence.', 0],
        ['It grew out of the closing sentence of a paragraph.', 2],
        ['This is where the reader meets the hook.', 0],
        ['A call to action, like “Ask your principal about planting a garden,” belongs here.', 2],
        ['It follows the order set by the road map in the thesis.', 1],
        ['It is the first paragraph the reader sees.', 0],
    ].map(([s, i]) => ({ kind: 'part', s, a: PARTS[i] }));
    const FACT_BANK = FACTS.concat(WHICH);

    // ── TiPToP: why does a new paragraph start here? ──
    const TIP = ['a new time', 'a new place', 'a new topic', 'a new person speaking'];
    const TIPTOP = [
        ['We spent the whole morning building a sandcastle at the beach.', 'That evening, the high tide washed it away.', 0],
        ['On Monday, our class planted bean seeds in paper cups.', 'Two weeks later, the first green shoots poked through the soil.', 0],
        ['Grandpa and I fished all morning without a single bite.', 'The next day, we got up before sunrise and tried again.', 0],
        ['In 1903, the Wright brothers made the first powered airplane flight. It lasted only twelve seconds.', 'Sixty-six years later, astronauts landed on the Moon.', 0],
        ['All summer, the pond behind our house was full of croaking frogs.', 'By January, the water had frozen solid.', 0],
        ['Maya practiced her speech every night for a week.', 'On the day of the contest, her hands shook as she walked to the stage.', 0],
        ['The caterpillar munched on milkweed leaves for two weeks.', 'After that, it hung upside down and formed a chrysalis.', 0],
        ['Yesterday our team lost the game by one point.', 'This afternoon, we practiced harder than ever.', 0],
        ['Inside the cabin, the fire crackled and everyone was warm.', 'Out on the frozen lake, the wind howled across the ice.', 1],
        ['The first floor of the museum is filled with dinosaur bones.', 'Upstairs, visitors can explore a room full of gems and crystals.', 1],
        ['In the city, Rosa’s apartment looked out over busy streets.', 'At her grandmother’s farm, she could see nothing but cornfields.', 1],
        ['On the dark rain forest floor, the air is damp and still.', 'High in the treetops, monkeys and parrots move through the sunshine.', 1],
        ['In the kitchen, Dad was frosting the birthday cake.', 'In the backyard, the twins were hanging streamers on the fence.', 1],
        ['Back at camp, the counselors were cooking dinner.', 'Down by the river, Leo and Sam were searching for the trail.', 1],
        ['Deep in the ocean, the water is cold and completely dark.', 'Near the surface, sunlight warms the water and seaweed sways.', 1],
        ['At school, Jamal was the quietest kid in class.', 'On the soccer field across town, he cheered louder than anyone.', 1],
        ['Penguins look clumsy on land as they waddle from side to side.', 'In many kinds of penguins, both parents take turns keeping the egg warm.', 2],
        ['Soccer is played in almost every country in the world.', 'Basketball was invented in 1891 by a teacher who needed an indoor game.', 2],
        ['Our town’s library just opened a new reading room.', 'Another great place in our town is the community pool.', 2],
        ['The first reason I love fall is the colorful leaves.', 'A second reason I love fall is apple picking.', 2],
        ['Mars is called the Red Planet because of its rusty red dust.', 'Jupiter, the largest planet, has a giant storm called the Great Red Spot.', 2],
        ['Bicycles save money because they need no gas.', 'Bicycles also help the planet by keeping the air clean.', 2],
        ['Ancient Egyptians built pyramids as tombs for their kings.', 'The Egyptians also made a kind of paper from papyrus reeds.', 2],
        ['Hummingbirds beat their wings so fast that they hum.', 'Owls, on the other hand, fly almost without a sound.', 2],
        ['“Are we there yet?” asked Leo from the back seat.', '“Ten more minutes,” Mom answered.', 3],
        ['“I can’t find my left sneaker anywhere!” Ava groaned.', '“Did you look under the couch?” her brother asked.', 3],
        ['“Who wants to read first?” asked Ms. Patel.', '“I do!” said Omar, waving his hand.', 3],
        ['“This trail is too steep,” Grandpa puffed.', '“Let’s rest on that log,” Nina suggested.', 3],
        ['“The bus leaves at eight o’clock sharp,” said Coach Rivera.', '“Can we bring snacks?” asked Priya.', 3],
        ['“Look, a shooting star!” cried Mateo.', '“Quick, make a wish!” whispered his sister.', 3],
        ['At noon, the beach was packed with umbrellas and towels.', 'By sunset, only a few seagulls were left on the sand.', 0],
        ['In April, a pair of robins built a nest in our maple tree.', 'A month later, three hungry chicks were peeping for food.', 0],
        ['At the top of the mountain, the air was cold and thin.', 'Down in the valley, farmers were working in warm, sunny fields.', 1],
        ['In the front yard, Grandma was trimming her roses.', 'Behind the garage, Eli was hiding the decorations for the surprise party.', 1],
        ['Elephants use their trunks to drink, smell, and grab food.', 'Elephants are also famous for their excellent memories.', 2],
        ['Volcanoes form where hot melted rock pushes up through Earth’s crust.', 'Earthquakes happen when huge pieces of Earth’s crust suddenly slip.', 2],
        ['“Can I help carry the groceries?” asked Lily.', '“Thank you, that would be great,” said Mr. Okafor.', 3],
        ['“Our team needs a name,” said Ben.', '“How about the Thunderbolts?” Zoe suggested.', 3],
    ].map(([a, b, r]) => ({ a, b, r }));
    const TIP_WHY = [
        'The time changes (a different part of the day, a later day or year), so a new paragraph begins.',
        'The scene moves to a different place, so a new paragraph begins.',
        'The writing moves on to a new main idea, so a new paragraph begins.',
        'A different character starts talking. In dialogue, each new speaker gets a new paragraph.',
    ];

    // ── Organizers ──
    const FIVE_BOX = `<table class="la-organizer">
        <tr><th style="width:26%">1 · Introduction</th><td>Hook:<br><br>Thesis (topic + 3 points):<br><br></td></tr>
        <tr><th>2 · Body: point 1</th><td>Topic sentence:<br><br>Details:<br><br></td></tr>
        <tr><th>3 · Body: point 2</th><td>Topic sentence:<br><br>Details:<br><br></td></tr>
        <tr><th>4 · Body: point 3</th><td>Topic sentence:<br><br>Details:<br><br></td></tr>
        <tr><th>5 · Conclusion</th><td>Thesis in new words:<br><br>Final thought:<br><br></td></tr></table>`;
    const INTRO_ORG = `<table class="la-organizer"><tr><th style="width:26%">Hook</th><td></td></tr><tr><th>Background (1–2 sentences)</th><td></td></tr><tr><th>Thesis</th><td></td></tr></table>`;
    const CONC_ORG = `<table class="la-organizer"><tr><th style="width:26%">Thesis in new words</th><td></td></tr><tr><th>Sum up the 3 points</th><td></td></tr><tr><th>Final thought</th><td></td></tr></table>`;

    const THESIS_HINT = 'A strong thesis names the topic AND says something about it that the essay will prove. It is not an announcement, a plain fact, a question, or a giant topic.';

    LA.register({
        course: 'writing',
        id: 13,
        goals: [
            'See how a paragraph grows into a <b>five-paragraph essay</b>: introduction, three body paragraphs, conclusion.',
            'Write an <b>introduction</b> that moves like a funnel: <b>hook → background → thesis</b>.',
            'Write a <b>thesis statement</b> that gives the topic, the main point and a road map of three reasons — not an announcement, a plain fact or a question.',
            'Build <b>body paragraphs</b> that each prove one point, in the same order as the thesis, and know when to start a new paragraph (TiPToP).',
            'Write a <b>conclusion</b> that restates the thesis in new words, sums up, and leaves a final thought — with no new ideas.',
        ],
        reminder: 'Essay = 🍞 introduction (hook → background → thesis) · 🥩🥩🥩 three body paragraphs (one point each, in thesis order) · 🍞 conclusion (thesis in new words → sum up → final thought). New paragraph for a new Time, Place, Topic or Person (TiPToP).',
        tutorial: [
            {
                h: 'An essay is a paragraph that grew up',
                html: `<p>You already know how to build a paragraph: a <span class="hl1">topic sentence</span>, at least three <span class="hl2">supporting sentences</span>,
                    and a <span class="hl3">closing sentence</span>. An <b>essay</b> is the same plan, only bigger. Each part of the paragraph grows into a whole paragraph of its own.</p>
                    <table><tr><th>In a paragraph…</th><th>…grows into this in an essay</th><th>Its job</th></tr>
                    <tr><td><span class="hl1">Topic sentence</span></td><td><b>Introduction</b> with a <b>thesis statement</b></td><td>Tells the main idea of the whole essay</td></tr>
                    <tr><td><span class="hl2">Supporting sentence 1, 2, 3</span></td><td><b>Body paragraphs</b> 1, 2, 3</td><td>Each one proves ONE point with details</td></tr>
                    <tr><td><span class="hl3">Closing sentence</span></td><td><b>Concluding paragraph</b></td><td>Says the main idea again and wraps up</td></tr></table>
                    <div class="la-key">Think of a <b>triple-decker burger</b>: 🍞 introduction (top bun) · 🥩 body · 🥩 body · 🥩 body · 🍞 conclusion (bottom bun). That is a <b>five-paragraph essay</b>.</div>
                    <p>Why write an essay instead of one paragraph? Because one sentence is not enough room to prove a big point. In an essay, every reason gets a whole paragraph of facts and examples.</p>`,
            },
            {
                h: 'The introduction: a funnel',
                html: `<p>The first paragraph has <b>three jobs, in this order</b>. Picture a funnel: wide and interesting at the top, narrow and exact at the bottom.</p>
                    <table><tr><th>Part</th><th>Job</th><th>Example (essay about class pets)</th></tr>
                    <tr><td>1 · <b>Hook</b></td><td>Grab the reader’s attention</td><td>Have you ever tried to do math while a hamster ran on its wheel beside you?</td></tr>
                    <tr><td>2 · <b>Background</b> (1–3 sentences)</td><td>Tell what the topic is and why it matters</td><td>Many classrooms keep a small animal, such as a fish or a guinea pig. Students take turns feeding it and cleaning its home.</td></tr>
                    <tr><td>3 · <b>Thesis statement</b></td><td>Give the main point of the whole essay</td><td>Every classroom should have a pet because pets teach responsibility, calm students, and bring science lessons to life.</td></tr></table>
                    <p><b>Five kinds of hooks</b> for essays that explain or persuade:</p>
                    <table><tr><th>Hook</th><th>Example</th></tr>
                    <tr><td>A <b>question</b></td><td>What would your lunch look like without farmers?</td></tr>
                    <tr><td>A <b>surprising fact or number</b></td><td>An octopus has three hearts.</td></tr>
                    <tr><td>A <b>tiny scene</b> (“Imagine…”)</td><td>Imagine waking up to find that every screen in your house has gone dark.</td></tr>
                    <tr><td>A <b>bold statement</b></td><td>Homework is the worst way to spend a sunny afternoon.</td></tr>
                    <tr><td>A <b>quotation</b></td><td>My aunt always says, “You never know what you can do until you try.”</td></tr></table>
                    <div class="la-warn"><b>Common mistakes:</b> a hook that has nothing to do with the topic (a joke about pizza in an essay about bees), or skipping the background so the reader jumps straight from the hook to the thesis without knowing what the topic is.</div>`,
            },
            {
                h: 'The thesis statement: your road map',
                html: `<p>The <b>thesis statement</b> is ONE sentence, usually the <b>last sentence of the introduction</b>. It names the topic and says what you will prove about it.
                    A <b>road-map thesis</b> also lists the three points, in the order the body paragraphs will cover them.</p>
                    <div class="la-rule">Thesis formula: <b>topic + main point + because A, B, and C.</b></div>
                    <div class="la-model"><p><span class="hl1">Snow days</span> <span class="hl2">are the best days of winter</span> because of <span class="hl3">sledding</span>, <span class="hl3">snowball fights</span>, and <span class="hl3">hot cocoa</span>.</p></div>
                    <p>More frames you can borrow:</p>
                    <div class="la-chips"><span>___ is the best ___ because ___, ___, and ___.</span><span>Every ___ should ___ for three reasons.</span><span>___ changed ___ in three important ways.</span><span>To ___, a person needs ___, ___, and ___.</span></div>
                    <p><b>Four things a thesis is NOT:</b></p>
                    <table><tr><th>Not a thesis</th><th>Example</th><th>Why it fails</th></tr>
                    <tr><td>❌ An <b>announcement</b></td><td>In this essay, I will tell you about snow days.</td><td>It names the topic but says nothing about it.</td></tr>
                    <tr><td>❌ <b>Just a fact</b></td><td>Snow falls in winter.</td><td>Everyone already agrees. There is nothing to prove.</td></tr>
                    <tr><td>❌ A <b>question</b></td><td>Are snow days fun?</td><td>The reader still does not know YOUR answer.</td></tr>
                    <tr><td>❌ <b>Too broad</b></td><td>Weather is important in every way.</td><td>A whole library could not prove it. It will not fit in five paragraphs.</td></tr>
                    <tr><td>✅ <b>Strong thesis</b></td><td>Snow days are the best days of winter because of sledding, snowball fights, and hot cocoa.</td><td>Topic + main point + three reasons.</td></tr></table>
                    <div class="la-tip">Test your thesis: could a reader ask “Why?” and need a whole essay to get the answer? Good — you have something to prove. If the only reply is “Everybody knows that,” it is just a fact.</div>`,
            },
            {
                h: 'Body paragraphs: one point each',
                html: `<p>Each <b>body paragraph</b> proves <b>one</b> part of the thesis. Follow the road map: the first point in the thesis gets the first body paragraph, and so on.</p>
                    <ol><li><b>Point</b> — a topic sentence that names the point: <i>First of all, pets teach responsibility.</i></li>
                    <li><b>Evidence</b> — facts, examples or reasons: <i>Students must remember to feed the hamster and fill its water bottle every day.</i></li>
                    <li><b>Explain</b> — how the evidence proves the point: <i>If they forget, a living thing goes hungry, so they learn to keep their promises.</i></li></ol>
                    <p>Start each body paragraph with a <b>transition</b> so the reader knows a new point is coming:</p>
                    <div class="la-chips"><span>First of all,</span><span>To begin with,</span><span>Another reason</span><span>In addition,</span><span>Also,</span><span>Most important of all,</span><span>Best of all,</span><span>Finally,</span></div>
                    <div class="la-warn"><b>Common mistakes:</b> putting all three points in one giant paragraph; body paragraphs in a different order from the thesis; a body paragraph that proves something the thesis never promised; starting every paragraph with the same words.</div>`,
            },
            {
                h: 'The conclusion: wrap it up',
                html: `<p>The last paragraph is like the bottom bun. It matches the top bun, but it is not the same slice of bread. It has three jobs:</p>
                    <table><tr><th>Job</th><th>Example (class pets)</th></tr>
                    <tr><td>1 · <b>Restate the thesis in new words</b></td><td>In conclusion, a classroom pet is far more than a cute visitor.</td></tr>
                    <tr><td>2 · <b>Sum up the main points</b></td><td>It teaches students to be responsible, keeps the room calm, and turns science into something you can see.</td></tr>
                    <tr><td>3 · <b>Leave a final thought</b></td><td>If your class does not have a pet yet, ask your teacher whether a goldfish could join the class.</td></tr></table>
                    <p><b>Kinds of final thoughts:</b> a suggestion (<i>Next time you…, try…</i>), a prediction (<i>If more schools…, then…</i>), a call to action (<i>Ask… / Join… / Start…</i>), a question to think about, or an echo of your hook.</p>
                    <div class="la-chips"><span>In conclusion,</span><span>To sum up,</span><span>In short,</span><span>All in all,</span><span>As you can see,</span><span>For these reasons,</span><span>Clearly,</span></div>
                    <div class="la-warn"><b>Never</b> add a brand-new reason in the conclusion — if it matters, it needs its own body paragraph. And never copy the thesis word for word or end with “The End” or “That is all I know.”</div>`,
            },
            {
                h: 'When to start a new paragraph: TiPToP',
                html: `<p>How do you know when one paragraph should end and the next one begin? Remember <b>TiPToP</b>. Start a new paragraph for a new…</p>
                    <table><tr><th></th><th>New…</th><th>Example of the first words of the new paragraph</th></tr>
                    <tr><td><b>Ti</b></td><td><b>Time</b></td><td><i>The next morning, …</i> / <i>Two weeks later, …</i></td></tr>
                    <tr><td><b>P</b></td><td><b>Place</b></td><td><i>Out on the frozen lake, …</i> / <i>Upstairs, …</i></td></tr>
                    <tr><td><b>To</b></td><td><b>Topic</b></td><td><i>Another reason I love fall is …</i></td></tr>
                    <tr><td><b>P</b></td><td><b>Person speaking</b></td><td><i>“Ten more minutes,” Mom answered.</i></td></tr></table>
                    <div class="la-key">In an essay, the big one is <b>To</b>pic: every time you move to the next point of your thesis, start a new paragraph and <b>indent</b> it.</div>
                    <div class="la-tip">Spot a paragraph break in a draft: look for a sentence that starts a new point, often with a transition like <i>Another reason</i> or <i>Finally</i>.</div>`,
            },
            {
                h: 'Plan it, then write it',
                html: `<p>Plan the whole essay in a <b>five-box organizer</b> before you write a single paragraph. Use notes, not full sentences.</p>
                    <table class="la-organizer">
                    <tr><th style="width:24%">1 · Introduction</th><td>Hook: hamster on a wheel during math? · Thesis: every classroom should have a pet — responsibility, calm, science</td></tr>
                    <tr><th>2 · Point 1</th><td>Responsibility — feed, water, clean cage; take turns</td></tr>
                    <tr><th>3 · Point 2</th><td>Calm — watching fish is relaxing; quiet reading buddy</td></tr>
                    <tr><th>4 · Point 3</th><td>Science — life cycles, habitats, observation journal</td></tr>
                    <tr><th>5 · Conclusion</th><td>More than a cute visitor · ask teacher about a goldfish</td></tr></table>
                    <div class="la-model"><p style="text-indent:2em"><span class="hl2">Have you ever tried to do math while a hamster ran on its wheel beside you?</span> Many classrooms keep a small animal, such as a fish or a guinea pig. Students take turns feeding it and cleaning its home. <span class="hl1">Every classroom should have a pet because pets teach responsibility, calm students, and bring science lessons to life.</span></p>
                    <p style="text-indent:2em"><span class="hl3">First of all, a class pet teaches responsibility.</span> Students must remember to feed the hamster and fill its water bottle every day. If they forget, a living thing goes hungry, so they learn to keep their promises.</p>
                    <p style="text-indent:2em"><span class="hl3">A class pet also helps students feel calm.</span> Watching a goldfish glide around its tank is relaxing after a hard test. Some students even read aloud to the class guinea pig, which never laughs at a mistake.</p>
                    <p style="text-indent:2em"><span class="hl3">Most important of all, a pet brings science lessons to life.</span> Students can observe how the animal eats, sleeps, and grows. They can record what they see in a journal, just like real scientists.</p>
                    <p style="text-indent:2em"><span class="hl1">In conclusion, a classroom pet is far more than a cute visitor.</span> It teaches students to be responsible, keeps the room calm, and turns science into something you can see. If your class does not have a pet yet, ask your teacher whether a goldfish could join the class.</p></div>
                    <p>Colors: <span class="hl2">hook</span> · <span class="hl1">thesis and restated thesis</span> · <span class="hl3">body topic sentences</span> (in the same order as the thesis). Add a <b>title</b> last, such as “Our Furry Teacher.”</p>`,
            },
            {
                h: 'Putting it together: an essay checklist',
                html: `<div class="la-key"><b>Essay checklist</b><br>
                    ☐ <b>Introduction:</b> a hook that fits the topic → background → thesis as the last sentence<br>
                    ☐ <b>Thesis:</b> topic + main point + three points (not an announcement, fact, question or giant topic)<br>
                    ☐ <b>Body:</b> three paragraphs, one point each, in the same order as the thesis<br>
                    ☐ Each body paragraph: topic sentence + evidence + explanation<br>
                    ☐ Transitions between paragraphs, not the same words every time<br>
                    ☐ <b>Conclusion:</b> thesis in new words → sum up → final thought · no new reasons · no “The End”<br>
                    ☐ Every paragraph indented; a title added last</div>
                    <div class="la-cols"><div><h4>❌ Weak</h4><p>I am going to write about class pets. Pets are good. The End.</p></div>
                    <div><h4>✅ Strong</h4><p>A hook that pulls the reader in, a road-map thesis, three body paragraphs that keep its promises, and a conclusion that sends the reader off thinking.</p></div></div>`,
            },
        ],
        summary: [
            { topic: 'Introduction', points: ['Funnel: hook → background → thesis', 'Hooks: question, surprising fact, tiny scene, bold statement, quotation', 'The hook must fit the topic'] },
            { topic: 'Thesis statement', points: ['Topic + main point + because A, B, and C', 'Usually the last sentence of the introduction', 'Not an announcement, a plain fact, a question, or too broad'] },
            { topic: 'Body paragraphs', points: ['One point each, in the thesis’s order', 'Topic sentence → evidence → explain', 'New paragraph for a new Time, Place, Topic or Person (TiPToP)'] },
            { topic: 'Conclusion', points: ['Restate the thesis in new words', 'Sum up the points', 'Final thought — never a new reason, never “The End”'] },
        ],
        examples: [
            {
                title: 'Hook, background or thesis?',
                q: 'Name the job of each sentence in this introduction.',
                passage: para(['<b>(1)</b> Have you ever wished summer could last forever?', '<b>(2)</b> Many kids spend part of their vacation at a day camp.', '<b>(3)</b> Camps offer everything from crafts to canoeing.', '<b>(4)</b> Summer camp is worth it because kids learn to swim, make new friends, and try new foods.']),
                steps: ['Sentence 1 asks the reader a question to grab attention: it is the <b>hook</b>.', 'Sentences 2 and 3 explain what summer camp is: they are <b>background</b>.', 'Sentence 4 gives the topic, the main point and three reasons: it is the <b>thesis</b>, at the narrow end of the funnel.'],
                answer: '1 = hook · 2 and 3 = background · 4 = thesis statement',
            },
            {
                title: 'Is it a thesis?',
                q: 'Which is a strong thesis? (A) This essay is about snow days. (B) Snow falls in winter. (C) Snow days are the best days of winter because of sledding, snowball fights, and hot cocoa. (D) Do you like snow days?',
                steps: ['A only announces the topic.', 'B is just a fact; there is nothing to prove.', 'D is a question; it does not give the writer’s answer.', 'C has a topic, a main point and three reasons to prove.'],
                answer: '<b>C</b> is the strong thesis.',
            },
            {
                title: 'Pick the thesis that covers all three',
                q: 'Body topic sentences: “Owls have huge eyes that see in the dark.” “Owls can hear a mouse moving under the snow.” “Owls fly without making a sound.” Which thesis fits? (A) Owls have big eyes. (B) Owls are expert night hunters because of their sharp eyes, keen ears, and silent wings. (C) Birds are interesting. (D) I will tell you about owls.',
                steps: ['A covers only the first body paragraph: too narrow.', 'C is too broad: it is about all birds.', 'D is an announcement.', 'B covers all three points — eyes, ears, wings — in the same order.'],
                answer: '<b>B</b>',
            },
            {
                title: 'Read the road map',
                q: 'Thesis: “Board-game nights are good for families because they bring laughter, build thinking skills, and give everyone a break from screens.” What will body paragraph 2 be about?',
                steps: ['A road-map thesis lists the points in order.', 'Point 1 = laughter, point 2 = thinking skills, point 3 = a break from screens.', 'Body paragraph 2 follows point 2.'],
                answer: '<b>building thinking skills</b>',
            },
            {
                title: 'Choose the best restatement',
                q: 'Thesis: “Our town should plant more trees because they give shade, clean the air, and make streets beautiful.” Best first sentence for the conclusion? (A) Our town should plant more trees because they give shade, clean the air, and make streets beautiful. (B) In short, more trees would make our town a better place to live. (C) Trees also give birds a place to nest. (D) In short, a few trees might be nice.',
                steps: ['A copies the thesis word for word.', 'C adds a brand-new reason — that belongs in a body paragraph, not the conclusion.', 'D changes the meaning: the thesis said the town SHOULD plant more, not that a few “might be nice.”', 'B keeps the same main point in new words.'],
                answer: '<b>B</b>',
            },
            {
                title: 'Where does the new paragraph start?',
                q: 'Which sentences should begin new body paragraphs? (1) First, snow days mean sledding. (2) We race down Hill Street on plastic sleds. (3) Another reason I love snow days is snowball fights. (4) My brother and I build forts behind the hedge. (5) Best of all, snow days end with hot cocoa. (6) Mom adds tiny marshmallows to every mug.',
                steps: ['Sentences 1 and 2 are about sledding.', 'Sentence 3 starts a new topic (snowball fights) with the transition “Another reason.”', 'Sentence 5 starts another new topic (hot cocoa) with “Best of all.”', 'New topic → new paragraph (the “To” in TiPToP).'],
                answer: 'Sentences <b>3</b> and <b>5</b> begin new paragraphs.',
            },
            {
                title: 'Write a road-map thesis',
                q: 'Topic: having a library card. Notes for the three body paragraphs: free books · audiobooks for car trips · summer reading club. Write a thesis.',
                steps: ['Start with the topic: “Every kid should have a library card.”', 'Add “because” and the three notes, in the same order.', 'Make the three points match in form: free books, audiobooks for car trips, and a summer reading club.'],
                answer: '<i>Every kid should have a library card because it gives them free books, audiobooks for car trips, and a summer reading club.</i>',
            },
        ],
        practice: [
            {
                id: 'essay-facts', name: 'Essay facts', level: 1,
                directions: 'Circle the letter of the correct answer.',
                gen(rng) {
                    const f = pickFresh(rng, 'facts', FACT_BANK);
                    if (f.kind === 'tf') {
                        return {
                            q: `True or false? ${f.s}`,
                            ans: LA.choice2(f.a, ['True', 'False']),
                            hint: 'Think of the triple-decker burger: introduction (with the thesis), three body paragraphs, conclusion. What is each part’s job?',
                            sol: `${f.a}. ${f.why}`,
                        };
                    }
                    return {
                        q: `Which part of an essay is this? <i>${f.s}</i>`,
                        ans: LA.mc(null, f.a, PARTS, { keepOrder: true, inline: true }),
                        hint: 'Introduction = hook, background, thesis. Body paragraph = one point with evidence. Conclusion = restate, sum up, final thought.',
                        sol: `This describes <b>${f.a}</b>.`,
                    };
                },
            },
            {
                id: 'intro-part', name: 'Hook, background or thesis?', level: 1,
                directions: 'Read the introduction. What job does the underlined sentence do? Circle the answer.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const h = rng.int(0, 1);
                    const s = intro(e, h);
                    const k = pickFresh(rng, 'ik', [0, 1, 2, 3]);
                    const a = INTRO_PARTS[k === 0 ? 0 : k === 3 ? 2 : 1];
                    const shown = s.map((x, i) => (i === k ? `<u>${x}</u>` : x));
                    const why = [
                        `It is the first sentence, and ${HOOK_WHY[e.hooks[h][0]]}. That grabs the reader’s attention.`,
                        'It tells the reader what the topic is and why it matters. It sits in the middle of the funnel, between the hook and the thesis.',
                        'It tells the reader what the topic is and why it matters. It sits in the middle of the funnel, between the hook and the thesis.',
                        'It gives the topic, the writer’s main point and the three points the essay will prove. It is the last sentence of the introduction.',
                    ][k];
                    return {
                        topic: tags(e, 'TH'),
                        q: `${para(shown)}The underlined sentence is…`,
                        ans: LA.mc(null, a, INTRO_PARTS, { keepOrder: true, inline: true }),
                        hint: 'The introduction is a funnel: the hook grabs attention, background explains the topic, and the thesis (usually last) gives the main point.',
                        sol: why,
                    };
                },
            },
            {
                id: 'thesis-check', name: 'Is it a thesis?', level: 1,
                directions: 'Is the sentence a strong thesis statement? If not, what is wrong with it? Circle the answer.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const kind = pickFresh(rng, 'tk', [0, 1, 2, 3, 4]);
                    const s = [e.thesis, e.announce, e.fact, e.question, e.broad][kind];
                    const why = [
                        'It names the topic, says what the writer will prove, and lists the three points.',
                        'It only announces the topic. It does not say anything ABOUT the topic.',
                        'It is a plain fact that everyone agrees with. There is nothing for an essay to prove.',
                        'It asks a question but does not give the writer’s answer. A question can be a hook, but not a thesis.',
                        'It is so big that no five-paragraph essay could prove it. A thesis must be narrow enough to prove.',
                    ][kind];
                    return {
                        topic: kind === 0 ? tags(e, 'T') : [],
                        q: `<i>${s}</i>`,
                        ans: LA.mc(null, THESIS_KINDS[kind], THESIS_KINDS, { keepOrder: true }),
                        hint: THESIS_HINT,
                        sol: `<b>${LA.cap(THESIS_KINDS[kind])}</b>. ${why}`,
                    };
                },
            },
            {
                id: 'hooks', name: 'Hooks', level: 1,
                directions: 'Read each question about hooks. Circle the letter of the best answer.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const [type, hook] = rng.pick(e.hooks);
                    if (pickFresh(rng, 'hk', [0, 1])) {
                        return {
                            topic: tags(e, 'H'),
                            q: `What kind of hook is this? <i>${hook}</i>`,
                            ans: LA.mc(null, HOOK_TYPES[type], HOOK_LIST, { keepOrder: true }),
                            hint: 'Ask: Does it ask something? Give a fact or number? Paint a little scene? Make a strong claim? Quote someone’s words?',
                            sol: `It is <b>${HOOK_TYPES[type]}</b>: ${HOOK_WHY[type]}.`,
                        };
                    }
                    const other = pickFresh(rng, 'other', E, x => x.g !== e.g);
                    const off = rng.pick(other.hooks)[1];
                    return {
                        topic: tags(e, 'TH'),
                        q: `Thesis: <b>${e.thesis}</b><br>Which sentence is the best <b>hook</b> for this essay?`,
                        ans: LA.mc(rng, hook, [off, e.announce, e.fact]),
                        hint: 'A good hook grabs attention AND fits the topic. Watch out for a sentence about a different topic, an announcement, and a dull fact.',
                        sol: `${qt(hook)} grabs attention and fits the topic. ${qt(off)} is about a different topic, ${qt(e.announce)} only announces, and ${qt(e.fact)} is a dull fact that grabs no one.`,
                    };
                },
            },
            {
                id: 'tiptop', name: 'TiPToP: why a new paragraph?', level: 1,
                directions: 'The second sentence begins a new paragraph. Why? Circle the TiPToP reason.',
                gen(rng) {
                    const t = pickFresh(rng, 'tip', TIPTOP);
                    return {
                        q: `<i>…${t.a}</i><br>¶ <i>${t.b}</i><br>A new paragraph starts because of…`,
                        ans: LA.mc(null, TIP[t.r], TIP, { keepOrder: true, inline: true }),
                        hint: 'TiPToP: new TIme, new Place, new TOpic, or new Person speaking. Compare the two sentences — what changed?',
                        sol: TIP_WHY[t.r],
                    };
                },
            },
            {
                id: 'pick-thesis', name: 'Pick the thesis', level: 2,
                directions: 'Read the plan for the three body paragraphs. Circle the letter of the thesis that covers ALL of them.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const useTs = pickFresh(rng, 'pk', [true, false]);
                    return {
                        topic: tags(e, useTs ? 'TB' : 'T'),
                        q: useTs ? `Topic sentences of the three body paragraphs: ${list(e.ts)}Which thesis fits this essay?`
                            : `Notes for the three body paragraphs about ${e.subj}: <b>${e.pts.join(' · ')}</b><br>Which thesis fits this essay?`,
                        ans: LA.mc(rng, e.thesis, [e.narrow, e.broad, e.announce]),
                        hint: 'The thesis must cover all three body paragraphs. Cross out a choice that covers only one, one that is about something much bigger, and one that only announces.',
                        sol: `“${e.thesis}” covers all three points. “${e.narrow}” covers only one, “${e.broad}” is too broad, and “${e.announce}” is an announcement.`,
                    };
                },
            },
            {
                id: 'off-thesis', name: 'Which body paragraph does not belong?', level: 2,
                directions: 'Read the thesis. Circle the letter of the body topic sentence that does NOT belong in this essay.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    return {
                        topic: tags(e, 'T'),
                        q: `Thesis: <b>${e.thesis}</b><br>Which topic sentence does <b>not</b> belong?`,
                        ans: LA.mc(rng, e.off, e.ts),
                        hint: 'List the three points the thesis promises. Which topic sentence is about the same subject but none of those points?',
                        sol: `The thesis promises ${e.pts.join(', ')}. “${e.off}” is about ${e.offPt}, which the thesis never mentions.`,
                    };
                },
            },
            {
                id: 'road-map', name: 'Read the road map', level: 2,
                directions: 'Read the thesis. Circle what the body paragraph will be about.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const k = rng.int(0, 2);
                    const nth = ['first', 'second', 'third'][k];
                    return {
                        topic: tags(e, 'T'),
                        q: `Thesis: <b>${e.thesis}</b><br>What will the <b>${nth}</b> body paragraph be about?`,
                        ans: LA.mc(rng, e.pts[k], [...e.pts.filter((p, i) => i !== k), e.offPt]),
                        hint: 'The body paragraphs follow the thesis in order. Find the points after “because” (or “by”) and count them.',
                        sol: `The thesis lists ${e.pts.map((p, i) => `(${i + 1}) ${p}`).join(', ')}. The ${nth} body paragraph covers the ${nth} point: <b>${e.pts[k]}</b>.`,
                    };
                },
            },
            {
                id: 'build-funnel', name: 'Build the funnel', level: 2,
                directions: 'The sentences of an introduction are mixed up. Write the letters in funnel order (hook → background → thesis), separated by commas.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const s = intro(e, rng.int(0, 1));
                    const order = rng.shuffle([0, 1, 2, 3]);
                    const ans = [0, 1, 2, 3].map(i => L[order.indexOf(i)]);
                    return {
                        topic: tags(e, 'TH'),
                        q: `${lettered(order.map(i => s[i]))}<br>Funnel order:`,
                        ans: LA.seq(ans),
                        hint: 'Start with the attention-grabber. Then the two background sentences (the second one follows from the first). End with the thesis, the sentence that gives the main point and three reasons.',
                        sol: `${ans[0]} is the hook, ${ans[1]} and ${ans[2]} give background (in that order, because ${ans[2]} builds on ${ans[1]}), and ${ans[3]} is the thesis.`,
                    };
                },
            },
            {
                id: 'conclusion-job', name: 'Conclusion jobs', level: 2,
                directions: 'Read the thesis and the conclusion. Answer the question. Circle the letter.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const ck = pickFresh(rng, 'ck', [0, 1, 2, 3, 4]);
                    if (ck < 4) {
                        const c = [e.restate, e.sum, e.newIdea, e.final];
                        const k = ck;
                        const a = [0, 1, 3, 2][k];
                        const why = [
                            'It says the thesis again in new words, often with a signal like “In conclusion.”',
                            'It names the three main points of the body paragraphs again, briefly.',
                            'It brings up a point that no body paragraph proved. A new idea does not belong in a conclusion, so the writer should cut it.',
                            'It gives the reader something to think about or do after reading.',
                        ][k];
                        return {
                            topic: tags(e, 'TR'),
                            q: `Thesis: <i>${e.thesis}</i><br>Conclusion: ${para(c.map((x, i) => (i === k ? `<u>${x}</u>` : x)))}The underlined sentence…`,
                            ans: LA.mc(null, CONC_JOBS[a], CONC_JOBS, { keepOrder: true }),
                            hint: 'A conclusion restates the thesis, sums up the points, and leaves a final thought. Anything the body paragraphs never covered is a NEW idea.',
                            sol: why,
                        };
                    }
                    return {
                        topic: tags(e, 'TR'),
                        q: `Thesis: <b>${e.thesis}</b><br>Which sentence would best <b>restate</b> this thesis at the start of the conclusion?`,
                        ans: LA.mc(rng, e.restate, [e.thesis, e.changed, e.newIdea]),
                        hint: 'The best restatement keeps the SAME main point but uses NEW words. Watch out for a copy, a changed meaning, and a brand-new reason.',
                        sol: `“${e.restate}” keeps the main point in new words. One choice copies the thesis word for word, “${e.changed}” changes its meaning, and “${e.newIdea}” adds a new idea.`,
                    };
                },
            },
            {
                id: 'find-break', name: 'Where does each body paragraph start?', level: 3,
                directions: 'The three body paragraphs of an essay were written as one block. Sentence 1 begins the first body paragraph. Write the numbers of the TWO sentences that should begin the second and third body paragraphs, separated by a comma.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const sents = [];
                    const starts = [];
                    for (let k = 0; k < 3; k++) {
                        starts.push(sents.length + 1);
                        sents.push(e.ts[k], e.det[k][0]);
                        if (rng.bool(0.5)) sents.push(e.det[k][1]);
                    }
                    const ans = [String(starts[1]), String(starts[2])];
                    return {
                        topic: tags(e, 'B'),
                        q: `<p class="la-para" style="margin:6px 0">${sents.map((s, i) => `<b>(${i + 1})</b> ${s}`).join(' ')}</p>New paragraphs begin at sentences…`,
                        ans: LA.seq(ans),
                        hint: 'Find each sentence that moves to a NEW point (TiPToP: new topic). It often starts with a transition such as “also,” “Another,” “Finally,” or “Most important.”',
                        sol: `Sentence ${ans[0]} moves to the second point (${e.pts[1]}), and sentence ${ans[1]} moves to the third point (${e.pts[2]}). New topic → new paragraph.`,
                    };
                },
            },
            {
                id: 'skeleton', name: 'Put the essay skeleton in order', level: 3,
                directions: 'These five sentences are the thesis, the three body topic sentences and the restated thesis of one essay. Write the letters in the order they appear in the essay, separated by commas.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const s = [e.thesis, ...e.ts, e.restate];
                    const order = rng.shuffle([0, 1, 2, 3, 4]);
                    const ans = [0, 1, 2, 3, 4].map(i => L[order.indexOf(i)]);
                    return {
                        topic: tags(e, 'TBR'),
                        q: `${lettered(order.map(i => s[i]))}<br>Essay order:`,
                        ans: LA.seq(ans),
                        hint: 'The thesis comes first and lists the points in order. The body topic sentences follow that order. The restated thesis, with a signal like “In conclusion,” comes last.',
                        sol: `${ans[0]} is the thesis. ${ans[1]}, ${ans[2]} and ${ans[3]} cover ${e.pts.join(', ')} — the same order as the thesis. ${ans[4]} restates the thesis in the conclusion.`,
                    };
                },
            },
            {
                id: 'write-part', name: 'Write part of an essay', level: 3,
                directions: 'Writing task. Write the part of the essay that each item asks for.',
                gen(rng) {
                    const e = pickFresh(rng, 'E', E);
                    const kind = pickFresh(rng, 'wk', ['thesis', 'intro', 'thesis', 'conclusion']);
                    if (kind === 'thesis') {
                        return {
                            topic: tags(e, 'T'),
                            q: `Topic: <b>${e.subj}</b>. Notes for the three body paragraphs: <b>${e.pts.join(' · ')}</b><br>Write a road-map thesis statement.`,
                            ans: LA.open(e.thesis, ['My thesis is ONE sentence.', 'It names the topic and says what I will prove about it.', 'It lists all three points, in the same order as the notes.', 'It is not an announcement, a plain fact or a question.', 'It starts with a capital and ends with a period.'], { lines: 2 }),
                            hint: 'Use the formula: topic + main point + because A, B, and C. Keep the points in the order of the notes.',
                            sol: `Many theses work. The sample: “${e.thesis}”`,
                        };
                    }
                    if (kind === 'intro') {
                        return {
                            topic: tags(e, 'TH'),
                            q: `Thesis: <b>${e.thesis}</b><br>Write the introduction: a hook, one or two background sentences, and the thesis.`,
                            ans: LA.open(para(intro(e)), ['My first sentence is a hook that fits the topic.', 'I wrote one or two background sentences about the topic.', 'The thesis is the last sentence.', 'My introduction is one paragraph, and the first line is indented.', 'Every sentence starts with a capital and ends with an end mark.'], { lines: 6, organizer: INTRO_ORG }),
                            hint: 'Think funnel: start wide with a question, a surprising fact, a tiny scene, a bold statement or a quotation. Narrow down with background. Land on the thesis.',
                            sol: 'Answers will vary. Compare with the sample: hook → background → thesis.',
                        };
                    }
                    return {
                        topic: tags(e, 'TBR'),
                        q: `Thesis: <b>${e.thesis}</b><br>Body topic sentences: ${list(e.ts)}Write the concluding paragraph.`,
                        ans: LA.open(para(conclusion(e)), ['My first sentence restates the thesis in NEW words.', 'I summed up the three main points.', 'I ended with a final thought: a suggestion, a prediction, a call to action or a question.', 'I did not add a new reason.', 'I did not copy the thesis or write “The End.”'], { lines: 5, organizer: CONC_ORG }),
                        hint: 'Start with a signal such as “In conclusion,” or “All in all,”. Say the main point a new way, sum up the three points, then give the reader something to think about or do.',
                        sol: 'Answers will vary. Compare with the sample: restate → sum up → final thought.',
                    };
                },
            },
            {
                id: 'write-essay', name: 'Writing task: a five-paragraph essay', level: 3,
                directions: 'Writing task. Plan in the five-box organizer, then write your five paragraphs. Continue on another sheet of paper if you need more room.',
                gen(rng) {
                    const e = pickFresh(rng, 'essay', E);
                    return {
                        q: e.prompt,
                        ans: LA.open(fullEssay(e), [
                            'My introduction has a hook, background and a thesis (in that order).',
                            'My thesis names the topic, my main point and three points.',
                            'I wrote three body paragraphs, one point each, in the same order as my thesis.',
                            'Each body paragraph has a topic sentence and at least two details.',
                            'I used transitions such as First of all, Another reason, Finally.',
                            'My conclusion restates the thesis in new words, sums up, and ends with a final thought.',
                            'I did not add a new reason in the conclusion.',
                            'Every paragraph is indented, and every sentence starts with a capital and ends with an end mark.',
                        ], { lines: 11, organizer: FIVE_BOX }),
                        hint: 'Plan first: write your thesis in box 1, one point in each of boxes 2–4 with two details each, and your restated thesis and final thought in box 5.',
                        sol: 'Answers will vary. Compare with the sample: a funnel introduction, three body paragraphs that follow the thesis, and a conclusion that wraps up without anything new.',
                    };
                },
            },
        ],
        assignment: [
            ['essay-facts', 4], ['intro-part', 4], ['thesis-check', 5], ['hooks', 4], ['tiptop', 3],
            ['pick-thesis', 3], ['off-thesis', 2], ['road-map', 4], ['build-funnel', 2], ['conclusion-job', 4],
            ['find-break', 3], ['skeleton', 3], ['write-part', 2], ['write-essay', 1],
        ],
    });
})();
