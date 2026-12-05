/* Writing · Step 5 · Build a Paragraph (topic sentence, three or more supporting sentences, closing sentence). */
(function () {
    'use strict';

    // Several generators share the paragraph bank. Each sheet (and each practice session) has its
    // own rng; counting picks per rng keeps one paragraph from turning up twice on the same sheet,
    // where one item could give away another's answer. Deterministic for a given rng.
    const usage = new WeakMap();
    function pickFresh(rng, ns, pool, ok = () => true) {
        let m = usage.get(rng);
        if (!m) { m = {}; usage.set(rng, m); }
        const c = m[ns] || (m[ns] = new Array(pool.length).fill(0));
        const idx = pool.map((x, i) => i).filter(i => ok(pool[i]));
        const min = Math.min(...idx.map(i => c[i]));
        const cand = idx.filter(i => c[i] === min);
        const i = rng.pick(cand);
        c[i]++;
        return pool[i];
    }
    const L5 = 'ABCDEFGH';
    const para = sents => `<p class="la-para" style="text-indent:2em;margin:6px 0">${sents.join(' ')}</p>`;
    const list = sents => `<ul style="margin:4px 0">${sents.map(s => `<li>${s}</li>`).join('')}</ul>`;

    // ── The paragraph bank ──
    // t = topic sentence, d = three supporting sentences, c = closing sentence,
    // broad = a sentence too broad to be the topic, narrow = one small new fact (too narrow to be the topic,
    // and not a wrap-up), subj = what it is about, k = kind (wrong choices come from a different kind).
    const P = [
        { k: 'animal', subj: 'hamsters', t: 'Hamsters have some surprising habits.', d: ['They stuff food into their cheek pouches to carry it home.', 'They sleep during the day and run on their wheels at night.', 'They chew on wood to keep their teeth from growing too long.'], c: 'As you can see, these little pets act in ways that might surprise you.', broad: 'Many animals make good pets.', narrow: 'A hamster’s cheek pouches can stretch all the way back to its shoulders.' },
        { k: 'school', subj: 'recess', t: 'Recess is the best part of my school day.', d: ['I get to run around after sitting still all morning.', 'I play tag and four square with my friends.', 'I come back to class feeling calm and ready to learn.'], c: 'That is why recess is my favorite time at school.', broad: 'A school day has many different parts.', narrow: 'Our recess starts at 11:30.' },
        { k: 'animal', subj: 'honeybees', t: 'Honeybees are hard workers.', d: ['They visit hundreds of flowers every day to collect nectar.', 'They turn the nectar into honey and store it in wax cells.', 'Some bees spend all day fanning their wings to keep the hive cool.'], c: 'Clearly, every bee in a hive has an important job to do.', broad: 'Insects live all over the world.', narrow: 'A honeybee has five eyes.' },
        { k: 'outdoors', subj: 'snow days', t: 'A snow day is a chance for winter adventures.', d: ['My sister and I build a snow fort in the front yard.', 'We zoom down the big hill behind our house on sleds.', 'When our fingers get cold, we sip hot cocoa by the window.'], c: 'All in all, a day off in the snow is packed with outdoor fun.', broad: 'The weather changes from season to season.', narrow: 'Last winter we got eighteen inches of snow in one night.' },
        { k: 'animal', subj: 'owls', t: 'Owls are built for hunting at night.', d: ['Their huge eyes help them see in the dark.', 'Their soft feathers let them fly without making a sound.', 'They can hear a mouse moving under the leaves.'], c: 'Thanks to its amazing body, an owl is an expert night hunter.', broad: 'Birds come in many shapes and sizes.', narrow: 'Some owls can turn their heads almost all the way around.' },
        { k: 'science', subj: 'bicycles', t: 'Bikes are useful in many ways.', d: ['You can ride a bike to school or to a friend’s house.', 'Riding a bike is great exercise for your heart and legs.', 'Bikes do not burn gas, so they keep the air clean.'], c: 'In short, a bicycle helps you get around, stay healthy, and protect the planet.', broad: 'People travel in many different ways.', narrow: 'My bike has a silver bell on the handlebars.' },
        { k: 'animal', subj: 'penguins', t: 'Penguins are made for life in cold water.', d: ['Thick, oily feathers keep the water off their skin.', 'A layer of fat under the skin keeps them warm.', 'Their flipper-like wings help them swim quickly.'], c: 'From feathers to flippers, a penguin’s body is ready for icy seas.', broad: 'Many animals live near the ocean.', narrow: 'Emperor penguins can be almost four feet tall.' },
        { k: 'school', subj: 'our school library', t: 'Our school library is a wonderful place to spend time.', d: ['Its shelves are full of mysteries, comics, and books about animals.', 'There are soft beanbag chairs in the reading corner.', 'Ms. Rivera always helps us find the perfect book.'], c: 'No wonder the library is one of the most popular spots in our school.', broad: 'Buildings have many different rooms.', narrow: 'The library has a poster of a dragon reading a book.' },
        { k: 'science', subj: 'the moon', t: 'The moon seems to change shape during the month.', d: ['Sometimes we see a full, round circle.', 'A week later, we see only half of it.', 'At other times, it is just a thin sliver, or we cannot see it at all.'], c: 'So, over about four weeks, the moon’s shape in our sky keeps changing.', broad: 'Space is full of amazing objects.', narrow: 'The moon is about 239,000 miles from Earth.' },
        { k: 'home', subj: 'Grandma’s kitchen', t: 'My grandma’s kitchen is the coziest room I know.', d: ['It always smells like fresh bread or cinnamon.', 'A big wooden table sits in the middle, where we play cards.', 'Grandma hums old songs while she cooks.'], c: 'There is no warmer, friendlier place than Grandma’s kitchen.', broad: 'Every house has a kitchen.', narrow: 'Grandma’s oven is painted bright yellow.' },
        { k: 'science', subj: 'recycling', t: 'Recycling helps our planet in important ways.', d: ['It keeps trash out of landfills.', 'Old cans can be melted down and made into new cans.', 'Recycling paper means fewer trees need to be cut down.'], c: 'That is why recycling is one easy way to take care of the Earth.', broad: 'People can help in many ways.', narrow: 'Our town picks up recycling every Tuesday.' },
        { k: 'animal', subj: 'dolphins', t: 'Dolphins are very smart animals.', d: ['They talk to each other with clicks and whistles.', 'They work together to catch fish.', 'They can learn tricks and remember them for years.'], c: 'Clearly, dolphins are some of the cleverest creatures in the sea.', broad: 'The ocean is full of life.', narrow: 'A baby dolphin is called a calf.' },
        { k: 'science', subj: 'volcanoes', t: 'Volcanoes can change the land around them.', d: ['Hot lava flows down the sides and hardens into new rock.', 'Ash from an eruption can cover fields and towns.', 'Over many years, eruptions can build whole new islands.'], c: 'As you can see, volcanoes are powerful enough to reshape the land.', broad: 'The Earth has many kinds of landforms.', narrow: 'Mount St. Helens erupted in 1980.' },
        { k: 'food', subj: 'apples', t: 'Apples are a healthy snack.', d: ['They are full of fiber, which helps your body digest food.', 'They have vitamins that help you stay well.', 'They taste sweet without any added sugar.'], c: 'All in all, crunching an apple is a smart way to fuel your body.', broad: 'There are many kinds of food.', narrow: 'Granny Smith apples are green and sour.' },
        { k: 'people', subj: 'firefighters', t: 'Firefighters do much more than put out fires.', d: ['They help people who are hurt in car accidents.', 'They rescue people and animals that are trapped.', 'They visit schools to teach kids about fire safety.'], c: 'In short, firefighters help their communities in many different ways.', broad: 'There are many kinds of jobs.', narrow: 'Many fire trucks are painted red.' },
        { k: 'animal', subj: 'butterflies', t: 'A butterfly goes through four stages as it grows.', d: ['It starts as a tiny egg on a leaf.', 'The egg hatches into a hungry caterpillar.', 'The caterpillar forms a chrysalis, and later a butterfly comes out.'], c: 'So, from egg to adult, a butterfly completely changes its shape.', broad: 'Insects are interesting.', narrow: 'Monarch butterflies have orange and black wings.' },
        { k: 'home', subj: 'my dog Pepper', t: 'My dog Pepper is the silliest pet on our street.', d: ['She chases her tail until she falls over.', 'She sleeps on her back with all four legs in the air.', 'She barks at her own reflection in the oven door.'], c: 'No one on our block has a goofier dog than Pepper.', broad: 'Dogs are popular pets.', narrow: 'Pepper weighs twenty pounds.' },
        { k: 'sports', subj: 'soccer', t: 'Soccer is a great sport for kids.', d: ['You only need a ball and some open space to play.', 'Running up and down the field makes you strong and fast.', 'Being on a team teaches you to work with others.'], c: 'For all these reasons, kids should give soccer a try.', broad: 'There are many sports in the world.', narrow: 'A soccer field has two goals.' },
        { k: 'animal', subj: 'frogs', t: 'Frogs have bodies that help them live in and out of water.', d: ['Their strong back legs help them jump and swim.', 'Their webbed feet push them through the water like flippers.', 'Frogs can even take in air through their skin.'], c: 'As you can see, a frog’s body works well both on land and in a pond.', broad: 'Many animals live in ponds.', narrow: 'A group of frogs is called an army.' },
        { k: 'outdoors', subj: 'camping', t: 'Camping is a wonderful way to enjoy nature.', d: ['You sleep in a tent and hear crickets chirping at night.', 'You can hike on trails and look for animals.', 'At night, you sit by the campfire and gaze at the stars.'], c: 'All in all, a few nights outdoors is a great way to explore the natural world.', broad: 'Families do many things on vacation.', narrow: 'Our tent has a green zipper door.' },
        { k: 'school', subj: 'our class garden', t: 'Our class garden teaches us a lot.', d: ['We learn how seeds sprout and grow into plants.', 'We find out which bugs help plants and which ones hurt them.', 'We measure our bean plants every week for math.'], c: 'In a way, the garden is our outdoor classroom.', broad: 'Plants grow all over the world.', narrow: 'Our tallest sunflower is six feet high.' },
        { k: 'science', subj: 'trains', t: 'Trains are an important way to move people and goods.', d: ['Long freight trains carry coal, grain, and cars across the country.', 'Commuter trains take people to work in busy cities.', 'One train can carry as much as hundreds of trucks.'], c: 'Clearly, trains help people and goods get where they need to go.', broad: 'Machines help people in many ways.', narrow: 'The first trains were powered by steam.' },
        { k: 'science', subj: 'lighthouses', t: 'Lighthouses keep ships safe.', d: ['Their bright lights warn sailors about rocks near the shore.', 'Each lighthouse flashes in its own pattern, so sailors know where they are.', 'In fog, many lighthouses sound a loud horn.'], c: 'Without lighthouses, sailing near the coast would be much more dangerous.', broad: 'There are many kinds of buildings.', narrow: 'Some lighthouses are painted with red and white stripes.' },
        { k: 'food', subj: 'pizza', t: 'Pizza is the perfect food for a party.', d: ['Almost everyone likes at least one kind of pizza.', 'You can eat it with your hands, so you do not need forks.', 'One big pizza can feed a lot of hungry guests.'], c: 'That is why pizza is the best choice when it is time to celebrate.', broad: 'People eat many different foods.', narrow: 'Pepperoni is the most popular topping in our class.' },
        { k: 'animal', subj: 'spiders', t: 'Spiders are helpful to people.', d: ['They eat flies and mosquitoes that bother us.', 'They catch insects that damage garden plants.', 'Scientists study spider silk to make strong new materials.'], c: 'Spiders may look creepy, but they do people many favors.', broad: 'There are thousands of kinds of animals.', narrow: 'A spider has eight legs.' },
        { k: 'outdoors', subj: 'autumn', t: 'Autumn is a season of changes.', d: ['The leaves turn red, orange, and yellow and then fall.', 'The air gets cooler, so we start wearing jackets.', 'Many birds fly south, and squirrels gather nuts for winter.'], c: 'So, in the fall, the world around us looks and feels different.', broad: 'There are four seasons in a year.', narrow: 'Maple leaves often turn bright red.' },
        { k: 'people', subj: 'astronauts', t: 'Astronauts must train hard before they go to space.', d: ['They practice in a giant pool to feel what floating is like.', 'They study science, math, and how their spacecraft works.', 'They exercise every day to keep their bodies strong.'], c: 'As you can see, getting ready for space takes a lot of hard work.', broad: 'Many people have exciting jobs.', narrow: 'The first American woman in space was Sally Ride.' },
        { k: 'outdoors', subj: 'flying a kite', t: 'Flying a kite takes some skill.', d: ['You need to find an open spot away from trees and wires.', 'You have to run into the wind to lift the kite.', 'You must let out the string slowly as it climbs.'], c: 'In the end, getting a kite into the sky is harder than it looks.', broad: 'Kids play many games outside.', narrow: 'My kite is shaped like a dragon.' },
        { k: 'animal', subj: 'ants', t: 'Ants work together as a team.', d: ['Some ants gather food for the whole colony.', 'Others take care of the eggs and the young.', 'Some guard the nest from enemies.'], c: 'In an ant colony, everyone shares the work.', broad: 'Bugs live almost everywhere.', narrow: 'Some ants can lift fifty times their own weight.' },
        { k: 'home', subj: 'my bedroom', t: 'My bedroom is my favorite place to relax.', d: ['My bed has a soft blue quilt that Grandma made.', 'A shelf by the window holds all my favorite books.', 'I can listen to music and draw at my little desk.'], c: 'That is why, when I want to unwind, I head straight to my room.', broad: 'Houses have many rooms.', narrow: 'My bedroom walls are painted green.' },
        { k: 'people', subj: 'zookeepers', t: 'Zookeepers have busy days.', d: ['In the morning, they clean the animals’ homes.', 'They prepare special meals for each animal.', 'They watch the animals closely to make sure they are healthy.'], c: 'Clearly, a zookeeper’s day is full of important jobs.', broad: 'People work at many different places.', narrow: 'Our zoo’s giraffe eats about 75 pounds of food a day.' },
        { k: 'outdoors', subj: 'rain forests', t: 'Rain forests are home to many living things.', d: ['Colorful birds and monkeys live high in the treetops.', 'Frogs, snakes, and insects crawl among the leaves.', 'Huge trees and flowering plants grow everywhere you look.'], c: 'In fact, more kinds of plants and animals live in rain forests than almost anywhere else.', broad: 'The world has many different places.', narrow: 'Some rain forest frogs are bright blue.' },
        { k: 'science', subj: 'clouds', t: 'Clouds can tell us about the weather.', d: ['Puffy white clouds usually mean fair weather.', 'Tall, dark clouds often bring thunderstorms.', 'A gray sheet of clouds can mean a long, steady rain.'], c: 'So, by looking at the clouds, you can often guess what weather is coming.', broad: 'The sky is always changing.', narrow: 'Clouds are made of tiny drops of water.' },
        { k: 'school', subj: 'our class turtle', t: 'Taking care of our class turtle is a big job.', d: ['Someone has to feed Shelly every morning.', 'Her tank needs to be cleaned each week.', 'We check the water temperature every day to keep her warm.'], c: 'Caring for Shelly takes a lot of work, but our class does it together.', broad: 'Many classrooms have pets.', narrow: 'Shelly is eight years old.' },
        { k: 'outdoors', subj: 'the beach', t: 'There is so much to do at the beach.', d: ['You can build sandcastles with towers and moats.', 'You can splash in the waves or swim.', 'You can search for shells and crabs along the shore.'], c: 'No wonder a day at the beach is never boring.', broad: 'Summer is a great time for trips.', narrow: 'The water at our beach is cold in June.' },
        { k: 'food', subj: 'baking bread', t: 'Baking bread is like doing a science experiment.', d: ['Yeast is a tiny living thing that makes the dough rise.', 'Kneading the dough makes it stretchy.', 'The heat of the oven turns the soft dough into a crusty loaf.'], c: 'In other words, every loaf of bread is a little bit of kitchen science.', broad: 'People cook many kinds of food.', narrow: 'Our bread pan is made of glass.' },
        { k: 'home', subj: 'chores', t: 'Doing chores helps kids in many ways.', d: ['Kids learn how to take care of a home.', 'They feel proud when they finish a job.', 'They also learn to keep their promises to the family.'], c: 'All in all, helping around the house is good for kids.', broad: 'Families spend time together in many ways.', narrow: 'My chore is feeding the cat.' },
        { k: 'school', subj: 'our field trip', t: 'Our field trip to the science museum was amazing.', d: ['We stood inside a giant model of a human heart.', 'We touched a real meteorite from outer space.', 'We watched a show about stars in the planetarium.'], c: 'I will remember our museum trip for a long time.', broad: 'Schools take many trips.', narrow: 'The bus ride took forty minutes.' },
        { k: 'animal', subj: 'sharks', t: 'Sharks have amazing senses.', d: ['They can smell a tiny drop of blood from far away.', 'They can feel the movements of fish in the water.', 'Some sharks can see well even in dark water.'], c: 'Thanks to these super senses, a shark can find food almost anywhere in the ocean.', broad: 'Many animals live in the sea.', narrow: 'Whale sharks are the biggest fish in the world.' },
        { k: 'people', subj: 'my friend Maya', t: 'Maya is a true friend.', d: ['She shares her markers when I forget mine.', 'She listens when I have a rough day.', 'She cheers for me at every soccer game.'], c: 'I am lucky to have a friend like Maya.', broad: 'Everyone needs friends.', narrow: 'Maya has two little brothers.' },
        { k: 'science', subj: 'robots', t: 'Robots help people do hard jobs.', d: ['Some robots build cars in factories.', 'Others explore places that are too dangerous for people, like the bottom of the ocean.', 'Robot vacuums even clean floors in people’s homes.'], c: 'From factories to the deep sea, robots make hard work easier.', broad: 'Machines are everywhere.', narrow: 'One famous robot rover on Mars is named Curiosity.' },
        { k: 'outdoors', subj: 'sunflowers', t: 'Sunflowers are useful plants.', d: ['Their seeds are a tasty snack for people and birds.', 'Sunflower oil is used for cooking.', 'Their bright flowers attract bees to gardens.'], c: 'So, sunflowers are not just pretty; they are helpful too.', broad: 'Gardens have many plants.', narrow: 'Some sunflowers grow taller than a basketball hoop.' },
        { k: 'people', subj: 'learning the piano', t: 'Learning to play the piano takes patience.', d: ['At first, my fingers felt clumsy on the keys.', 'I had to practice the same song again and again.', 'After many weeks, I could finally play it smoothly.'], c: 'In the end, I learned that becoming a good piano player does not happen overnight.', broad: 'Music is part of many people’s lives.', narrow: 'Our piano has 88 keys.' },
        { k: 'school', subj: 'our new playground', t: 'Our new playground has something for everyone.', d: ['Little kids love the low slide and the sandbox.', 'Older kids race across the monkey bars and the climbing wall.', 'There are shady benches for grown-ups.'], c: 'Kids and grown-ups of every age can enjoy our playground.', broad: 'Parks are important to towns.', narrow: 'The slide is bright orange.' },
        { k: 'animal', subj: 'blue whales', t: 'Blue whales are giants of the sea.', d: ['A blue whale can be longer than two school buses.', 'Its heart is about the size of a small car.', 'It can weigh more than 30 elephants.'], c: 'No other animal on Earth comes close to the size of a blue whale.', broad: 'Whales live in every ocean.', narrow: 'Blue whales eat tiny shrimp-like animals called krill.' },
        { k: 'home', subj: 'cats', t: 'Cats are easy pets to care for.', d: ['They clean themselves by licking their fur.', 'They can stay home alone during the day.', 'They learn to use a litter box quickly.'], c: 'That is why a cat can be the perfect pet for a busy family.', broad: 'People keep many kinds of animals.', narrow: 'My cat’s name is Mittens.' },
        { k: 'science', subj: 'thunderstorm safety', t: 'There are smart ways to stay safe in a thunderstorm.', d: ['Go inside a building or a car as soon as you hear thunder.', 'Stay away from tall trees and open fields.', 'Wait thirty minutes after the last thunder before going back outside.'], c: 'Following these safety rules can protect you when a storm rolls in.', broad: 'Weather can be wild.', narrow: 'Lightning is hotter than the surface of the sun.' },
        { k: 'food', subj: 'the farmers market', t: 'Our town’s farmers market is a busy, colorful place.', d: ['Tables are piled with red tomatoes, green peppers, and purple plums.', 'Musicians play guitar near the entrance.', 'Crowds of shoppers fill the street every Saturday morning.'], c: 'On market day, our town bursts with color and noise.', broad: 'There are many places to shop.', narrow: 'Peaches cost two dollars a pound.' },
        { k: 'food', subj: 'breakfast', t: 'Eating breakfast helps you have a better school day.', d: ['It gives your body energy for the morning.', 'It helps you pay attention in class.', 'You will not have a growling stomach before lunch.'], c: 'So, a healthy breakfast gets your school day off to a strong start.', broad: 'Food is important.', narrow: 'I like blueberries on my oatmeal.' },
        { k: 'home', subj: 'moving to a new town', t: 'Moving to a new town was hard for me at first.', d: ['I missed my old friends and my old school.', 'I did not know where anything was.', 'Our new house felt big and strange.'], c: 'Those first weeks in a new place were not easy.', broad: 'Many families move.', narrow: 'The moving truck was white.' },
        { k: 'outdoors', subj: 'trees', t: 'Trees help people and animals in many ways.', d: ['They give birds and squirrels places to live.', 'Their leaves make oxygen that we breathe.', 'Their shade keeps us cool on hot days.'], c: 'Our world would be much harder to live in without trees.', broad: 'Plants come in all shapes and sizes.', narrow: 'Oak trees grow from acorns.' },
        { k: 'school', subj: 'art class', t: 'Art class lets me try new things.', d: ['Last month we made clay pots by hand.', 'This week we are painting with watercolors.', 'Next, we will make puppets out of paper bags.'], c: 'Every art class brings a brand-new project to try.', broad: 'School has many subjects.', narrow: 'Our art room has a big sink.' },
        { k: 'animal', subj: 'sea turtles', t: 'Sea turtles face many dangers.', d: ['They can get tangled in fishing nets.', 'They sometimes eat plastic bags because the bags look like jellyfish.', 'Bright lights on beaches can confuse baby turtles.'], c: 'As you can see, sea turtles must survive many threats.', broad: 'The ocean has many animals.', narrow: 'Sea turtles can live for more than 50 years.' },
        { k: 'school', subj: 'our class play', t: 'Putting on our class play took teamwork.', d: ['Some students painted the scenery.', 'Others learned their lines and practiced on stage.', 'A few kids worked the lights and the curtain.'], c: 'In the end, everyone had a part in making our play a success.', broad: 'Plays are fun to watch.', narrow: 'Our play was about a lost dragon.' },
        { k: 'science', subj: 'maps', t: 'Maps help us find our way.', d: ['A map shows where streets, rivers, and towns are.', 'A compass rose tells you which way is north.', 'The map key explains what each symbol means.'], c: 'With a map, it is much easier to get where you are going.', broad: 'People use many different tools.', narrow: 'Our classroom map hangs on the back wall.' },
        { k: 'animal', subj: 'animals in winter', t: 'Animals have clever ways to survive the winter.', d: ['Bears sleep through the coldest months.', 'Many birds fly south to warmer places.', 'Squirrels store nuts to eat when food is hard to find.'], c: 'Each animal has its own plan for getting through winter.', broad: 'Animals live in many places.', narrow: 'A chipmunk’s cheeks can hold many seeds.' },
        { k: 'people', subj: 'the town parade', t: 'The Fourth of July parade is the highlight of summer in our town.', d: ['Marching bands play loud, cheerful songs.', 'Colorful floats roll down Main Street.', 'Kids scramble to catch candy tossed from fire trucks.'], c: 'Nothing else in our town’s summer is as exciting as the parade.', broad: 'Many towns celebrate holidays.', narrow: 'The parade starts at ten o’clock.' },
        { k: 'science', subj: 'healthy teeth', t: 'Taking care of your teeth is important.', d: ['Brushing twice a day removes germs and bits of food.', 'Flossing cleans the spaces your brush cannot reach.', 'Visiting the dentist helps catch problems early.'], c: 'A little care each day keeps your smile healthy.', broad: 'Your body has many parts.', narrow: 'Most adults have 32 teeth.' },
        { k: 'science', subj: 'rainbows', t: 'A rainbow forms when sunlight meets raindrops.', d: ['Sunlight looks white, but it is really made of many colors.', 'When light passes through a raindrop, it bends.', 'The bending spreads the light into red, orange, yellow, green, blue, and violet.'], c: 'So, rain and sunshine together make the colorful arc we call a rainbow.', broad: 'The sky can be beautiful.', narrow: 'You can see a rainbow only when the sun is behind you.' },
        { k: 'home', subj: 'gardening with Grandpa', t: 'Gardening with Grandpa taught me to be patient.', d: ['We planted carrot seeds and then waited weeks to see them sprout.', 'We watered the garden every evening, even when nothing seemed to happen.', 'Finally, in August, we pulled up the first orange carrots.'], c: 'Working with Grandpa showed me that good things take time.', broad: 'Many people like gardening.', narrow: 'Grandpa’s garden hose is green.' },
    ];
    // For the mixed-up-paragraph task, use only paragraphs whose closing sentence opens with a clear wrap-up
    // phrase, so the topic and closing sentences cannot be mistaken for each other.
    const CLOSER = /^(That is why|As you can see|All in all|In short|No wonder|For all these reasons|Clearly|So,|In the end|Thanks to|In other words|In fact|From )/;
    const announce = p => `I am going to tell you about ${p.subj}.`;
    const theEnd = p => `That is the end of my paragraph about ${p.subj}.`;
    // Topic tags: the sheet builder keeps two items that show the same bank paragraph off one sheet.
    const tag = p => `p:${p.subj}`;
    // Facts that quote or echo a bank paragraph share its tag.
    const FACT_TOPICS = [[/\bfrogs?\b/i, 'frogs'], [/\bdogs?\b/i, 'my dog Pepper'], [/hamster/i, 'hamsters'], [/\bbikes?\b/i, 'bicycles'], [/\brecess\b/i, 'recess'], [/\bbeach\b/i, 'the beach']];
    const factTopic = text => {
        const t = FACT_TOPICS.filter(([re]) => re.test(text)).map(([, subj]) => `p:${subj}`);
        return t.length ? t : undefined;
    };
    const others = (rng, p, n, field) => rng.sample(P.filter(x => x.k !== p.k), n).map(x => (field === 'd' ? rng.pick(x.d) : x[field]));

    // ── Facts about paragraphs ──
    const PARTS = ['topic sentence', 'supporting sentence', 'closing sentence'];
    const FACTS = [
        ['The topic sentence tells what the whole paragraph is about.', 'True'],
        ['A good paragraph has at least three supporting sentences.', 'True'],
        ['The closing sentence should copy the topic sentence word for word.', 'False', 'A closing sentence retells the main idea in NEW words. Copying it word for word sounds dull.'],
        ['The first line of a paragraph is indented.', 'True'],
        ['Supporting sentences give details, facts, reasons, or examples about the topic.', 'True'],
        ['A closing sentence should start a brand-new topic.', 'False', 'A closing sentence wraps up the SAME main idea. A new topic needs a new paragraph.'],
        ['“I am going to tell you about frogs” is a strong topic sentence.', 'False', 'It only announces the subject. A strong topic sentence says something about frogs, like “Frogs have bodies built for land and water.”'],
        ['Every sentence in a paragraph should be about the same main idea.', 'True'],
        ['The topic sentence is usually the first sentence of a paragraph.', 'True'],
        ['The closing sentence is usually the last sentence of a paragraph.', 'True'],
        ['Supporting sentences come between the topic sentence and the closing sentence.', 'True'],
        ['A tiny detail, like “My dog weighs twenty pounds,” makes a strong topic sentence.', 'False', 'One small detail is too narrow. It cannot cover all the other details in the paragraph.'],
        ['A closing sentence retells the main idea in a new way.', 'True'],
        ['You indent the last line of a paragraph instead of the first.', 'False', 'You indent the FIRST line, so the reader can see where the paragraph begins.'],
        ['In the hamburger paragraph, the fillings stand for the supporting details.', 'True'],
        ['In the hamburger paragraph, the top bun stands for the closing sentence.', 'False', 'The top bun is the topic sentence. The bottom bun is the closing sentence.'],
        ['“Animals are interesting” is a good topic sentence for a paragraph about hamster habits.', 'False', 'It is too broad. It could start a million paragraphs and does not even mention hamsters.'],
        ['“That is the end of my paragraph” is a strong closing sentence.', 'False', 'It only announces the end. A closing sentence retells the main idea in new words.'],
        ['A paragraph is a group of sentences about one main idea.', 'True'],
        ['Each supporting sentence should start on a new line, like a list.', 'False', 'In a paragraph, the sentences run one after another. Only the first line is indented.'],
        ['A good closing sentence uses different words but keeps the same main idea as the topic sentence.', 'True'],
        ['A paragraph with only one detail has enough support.', 'False', 'One detail is not enough. A good paragraph has at least three supporting sentences.'],
        ['You should start a new paragraph when you move on to a new main idea.', 'True'],
        ['A topic sentence should be so broad that it could fit almost any paragraph.', 'False', 'A topic sentence that fits any paragraph is too broad. It should fit THIS paragraph.'],
        ['Words like <i>first</i>, <i>also</i> and <i>for example</i> can begin supporting sentences.', 'True'],
        ['Words like <i>as you can see</i> and <i>all in all</i> can begin a closing sentence.', 'True'],
        ['Supporting sentences can give reasons that explain the topic sentence.', 'True'],
        ['A paragraph can have two topic sentences about two different main ideas.', 'False', 'A paragraph has ONE main idea. A second main idea needs its own paragraph.'],
        ['“This paragraph is about dogs” is a strong topic sentence.', 'False', 'It only announces the subject. A strong topic sentence says something about dogs, like “Dogs make loyal pets.”'],
        ['A sentence about cats does not belong in a paragraph about how bikes are useful.', 'True', 'Cats are a different topic, so the sentence does not fit under the umbrella of the main idea.'],
        ['The supporting sentences should all come after the closing sentence.', 'False', 'The supporting sentences come in the middle, between the topic sentence and the closing sentence.'],
        ['A good topic sentence names the subject and tells something about it.', 'True', 'Subject + what you will say about it: “Hamsters (subject) have some surprising habits.”'],
        ['A closing sentence should add an exciting new fact the reader has not heard yet.', 'False', 'A closing sentence wraps up. New facts belong in the supporting sentences.'],
        ['A paragraph can have more than three supporting sentences.', 'True', 'Three is the least you need. Four or five good details are fine.'],
        ['Facts, examples, and reasons are all kinds of supporting details.', 'True'],
        ['A hamburger organizer can help you plan a paragraph before you write it.', 'True'],
        ['The topic sentence should be the smallest detail in the paragraph.', 'False', 'The topic sentence is the BIG idea that covers every detail, not the smallest one.'],
        ['“Many animals make good pets” is too broad to be the topic sentence of a paragraph about hamsters.', 'True', 'It is about many animals, not hamsters. It could fit hundreds of paragraphs.'],
        ['In the hamburger paragraph, the bottom bun stands for the closing sentence.', 'True'],
        ['A paragraph is just one long sentence.', 'False', 'A paragraph is a GROUP of sentences about one main idea.'],
        ['A reader should be able to tell the main idea after reading the topic sentence.', 'True'],
        ['Supporting sentences can be about anything, even if they do not match the topic.', 'False', 'Every supporting sentence must tell more about the main idea in the topic sentence.'],
        ['The topic sentence “Bikes are useful in many ways” tells the reader what the details will show.', 'True', 'The reader now expects details about the ways bikes are useful.'],
        ['A paragraph with a topic sentence and a closing sentence but no supporting sentences is complete.', 'False', 'Without supporting sentences, the burger has buns and no filling. It needs at least three details.'],
        ['A closing sentence and a topic sentence share the same main idea.', 'True', 'Both buns hold the same main idea; the closing sentence just uses new words.'],
        ['“Our recess starts at 11:30” would be a good closing sentence for a paragraph about why recess is the best part of the day.', 'False', 'It adds a small new fact instead of wrapping up the main idea.'],
        ['It helps to plan your details before you write the paragraph.', 'True'],
        ['The first word of every sentence in a paragraph should begin with a capital letter.', 'True'],
        ['A detail about the same subject but a different idea still belongs in the paragraph.', 'False', 'A detail must fit the main idea, not just the subject. “Hamsters are brown” does not show that hamsters have surprising habits.'],
        ['When you start writing about a new main idea, you keep going in the same paragraph.', 'False', 'A new main idea gets a new paragraph.'],
        ['A paragraph that ends right after the last detail is missing its closing sentence.', 'True'],
        ['The closing sentence must be the longest sentence in the paragraph.', 'False', 'Length does not matter. The closing sentence just needs to retell the main idea in new words.'],
        ['“All in all, a day at the beach is never boring” could close a paragraph about things to do at the beach.', 'True', 'It retells the main idea in new words and starts with a closing phrase.'],
        ['A topic sentence must always be a question.', 'False', 'Most topic sentences are statements. A question is allowed, but it is never required.'],
    ].map(([s, a, why]) => ({ kind: 'tf', s, a, why, topic: factTopic(`${s} ${why || ''}`) }));
    const WHICH = [
        ['This sentence tells the main idea of the whole paragraph.', 0],
        ['This sentence gives one fact, example, or detail about the main idea.', 1],
        ['This sentence wraps up the paragraph by retelling the main idea in a new way.', 2],
        ['In the hamburger paragraph, this sentence is the top bun.', 0],
        ['In the hamburger paragraph, this sentence is the bottom bun.', 2],
        ['In the hamburger paragraph, these sentences are the fillings: the meat, lettuce, and tomato.', 1],
        ['This sentence usually comes first and starts with an indent.', 0],
        ['A good paragraph needs at least three of these.', 1],
        ['This sentence comes last and lets the reader know the paragraph is finished.', 2],
        ['This sentence answers the question, “What is this paragraph mostly about?”', 0],
        ['Phrases like “That is why” or “As you can see” often begin this sentence.', 2],
        ['Each of these sentences must fit under the “umbrella” of the main idea.', 1],
        ['This sentence gives a reason or an example that proves the main idea.', 1],
        ['This sentence often starts with words like “In short” or “All in all.”', 2],
        ['This sentence is like an umbrella that covers all the details.', 0],
        ['A reader should know the main idea right after reading this sentence.', 0],
        ['This sentence matches the top bun but uses different words.', 2],
        ['If this sentence is missing, the paragraph stops suddenly after the last detail.', 2],
        ['Words like “First,” “Also,” and “For example” often begin these sentences.', 1],
        ['This sentence names the subject and tells what the paragraph will say about it.', 0],
        ['A paragraph with only one of these does not have enough support.', 1],
        ['This sentence should not copy the topic sentence or add a new fact.', 2],
        ['This sentence usually starts right after the indent.', 0],
    ].map(([s, i]) => ({ kind: 'part', s, a: PARTS[i], topic: factTopic(s) }));
    const FACT_BANK = FACTS.concat(WHICH);

    // ── Writing prompts with sample paragraphs ──
    const BURGER = `<table class="la-organizer"><tr><th style="width:28%">🍞 Topic sentence</th><td></td></tr><tr><th>🥬 Detail 1</th><td></td></tr><tr><th>🍅 Detail 2</th><td></td></tr><tr><th>🧀 Detail 3</th><td></td></tr><tr><th>🍞 Closing sentence</th><td></td></tr></table>`;
    const BURGER_FILL = `<table class="la-organizer"><tr><th style="width:28%">🥬 Detail 1</th><td></td></tr><tr><th>🍅 Detail 2</th><td></td></tr><tr><th>🧀 Detail 3</th><td></td></tr><tr><th>🍞 Closing sentence</th><td></td></tr></table>`;
    const PROMPTS = [
        { p: 'Write a paragraph about your favorite place to read.', c: 'My details tell what makes my reading spot special.', s: 'The beanbag chair in the corner of my room is my favorite place to read. It is squishy and soft, so I can sink right into it. A lamp next to it gives me just the right amount of light, even at night. My cat Mango usually curls up on my lap and purrs while I turn the pages. That cozy corner is where all my best reading happens.' },
        { p: 'Write a paragraph about three things that drive you a little crazy at home.', c: 'I described three different things that bug me.', s: 'A few things at home drive me a little bit crazy. First, my little brother always sings the same song over and over. Also, our kitchen faucet drips all night long. Worst of all, someone always eats the last cookie and leaves the empty bag in the jar. My home is wonderful, but these small things really bug me.' },
        { p: 'Write a paragraph telling why your favorite season is the best.', c: 'I gave at least three reasons my season is the best.', s: 'Summer is the best season of the year. The days are long, so I can play outside until almost nine o’clock. We go swimming at the lake and eat watermelon on the porch. Best of all, there is no homework for ten whole weeks. For all these reasons, nothing beats summer.' },
        { p: 'Write a paragraph about a person who taught you something important.', c: 'My details show how the person taught me.', s: 'My uncle Ray taught me how to ride a bike. He held the back of my seat and ran beside me up and down the street. When I fell, he helped me up and told me to try again. After a week, he let go, and I pedaled all the way to the corner by myself. I will always be thankful that Uncle Ray never gave up on me.' },
        { p: 'Write a paragraph about what makes a good friend.', c: 'I named at least three qualities of a good friend.', s: 'A good friend has three important qualities. First, a good friend is kind and never makes fun of you. Second, a good friend is honest, even when the truth is hard to hear. Third, a good friend sticks with you when things go wrong. Kindness, honesty, and loyalty are what make a friend worth keeping.' },
        { p: 'Write a paragraph about a holiday or celebration your family enjoys.', c: 'My details tell what my family does to celebrate.', s: 'Lunar New Year is my family’s favorite celebration. A few days before, we clean the whole house to sweep away bad luck. On New Year’s Eve, we share a big dinner of dumplings, noodles, and fish with my grandparents. In the morning, the kids get red envelopes with money inside. All in all, Lunar New Year fills our home with food, family, and good wishes.' },
        { p: 'Write a paragraph about something you are good at and how you learned it.', c: 'My details explain how I learned the skill.', s: 'I am good at drawing animals. When I was little, I copied pictures from my animal books. Later, my art teacher showed me how to start with simple shapes like circles and ovals. Now I practice every day in a sketchbook that I keep in my backpack. Lots of practice has turned me into a pretty good animal artist.' },
        { p: 'Write a paragraph explaining why kids should play outside every day.', c: 'I gave at least three reasons kids should play outside.', s: 'Kids should play outside every day. Running, climbing, and jumping keep their bodies strong and healthy. Fresh air and sunshine help them feel calm and happy. Playing outdoors also gives kids a chance to make up games and explore nature. That is why time outside should be part of every kid’s day.' },
        { p: 'Write a paragraph about what you would do on a perfect Saturday.', c: 'My details describe what I would do during the day.', s: 'My perfect Saturday would be full of my favorite things. I would start the morning with chocolate-chip pancakes in my pajamas. After that, I would ride bikes to the park with my best friend, Leo. In the evening, my family would build a blanket fort and watch a movie inside it. A day like that would be my idea of perfect.' },
        { p: 'Write a paragraph about an animal that would (or would not) make a good class pet.', c: 'I gave reasons the animal would (or would not) make a good class pet.', s: 'A guinea pig would make a great class pet. Guinea pigs are gentle and almost never bite, so kids can hold them safely. They are awake during the day, when students are at school. They also make funny squeaking sounds when they are happy. A guinea pig would be a friendly, fun addition to any classroom.' },
        { p: 'Write a paragraph about a place in nature you love.', c: 'My details help the reader see and hear the place.', s: 'The creek behind my grandparents’ farm is my favorite place in nature. Cold, clear water splashes over smooth gray rocks. Tiny minnows dart through the shallow pools, and frogs plop into the water when I come near. In the summer, I sit on a flat rock with my feet in the stream. That peaceful creek is where I feel happiest.' },
        { p: 'Write a paragraph explaining how to be a good teammate.', c: 'I explained at least three things a good teammate does.', s: 'Being a good teammate takes more than being a good player. First, a good teammate cheers for others, even from the bench. Second, a good teammate passes the ball instead of trying to score every time. Third, a good teammate stays positive after a loss. When everyone acts this way, the whole team plays better and has more fun.' },
        { p: 'Write a paragraph about a job you would like to have when you grow up.', c: 'I gave reasons I want this job.', s: 'When I grow up, I want to be a veterinarian. I love animals, and I want to help them feel better when they are sick. Vets get to work with all kinds of creatures, from kittens to horses. I already help care for our dog and our class guinea pig. Someday, I hope to run my own animal hospital.' },
        { p: 'Write a paragraph about the best gift you ever gave or got.', c: 'My details explain what made the gift special.', s: 'The best gift I ever gave was a scrapbook for my grandmother. I filled it with photos from our summer trips. Next to each photo, I wrote a funny memory about that day. I even pressed a flower from her garden onto the last page. When she opened it, she hugged me and said it was the nicest present she had ever received.' },
    ];

    const TOPIC_HINT = 'The topic sentence is the “umbrella.” It is big enough to cover every detail, but it is not about everything in the world.';
    const CLOSE_HINT = 'A closing sentence retells the main idea in NEW words. It does not copy, add a new fact, or announce “the end.”';

    LA.register({
        course: 'writing',
        id: 5,
        goals: [
            'Know the three parts of a paragraph: <b>topic sentence</b>, <b>supporting sentences</b> and <b>closing sentence</b>.',
            'Write a topic sentence that is not too broad, not too narrow, and does not just announce the topic.',
            'Give at least <b>three</b> supporting sentences that all fit under the main idea.',
            'Write a closing sentence that <b>retells the main idea in a new way</b>.',
            'Plan a paragraph with a hamburger organizer and indent the first line.',
        ],
        reminder: 'Hamburger paragraph: 🍞 topic sentence (main idea) · 🥬🍅🧀 at least three supporting sentences (details) · 🍞 closing sentence (the main idea in new words). Indent the first line.',
        tutorial: [
            {
                h: 'What is a paragraph?',
                html: `<p>A <b>paragraph</b> is a group of sentences that all tell about <b>one main idea</b>. Paragraphs are like rooms in a house:
                    each room has its own job, and each paragraph has its own idea.</p>
                    <div class="la-key">One paragraph = one main idea. When you move to a new main idea, start a new paragraph.</div>
                    <p>You can spot a paragraph on the page because its first line is <b>indented</b> — it starts a little to the right,
                    about the width of two fingers. The sentences then run one after another, not as a list.</p>
                    <div class="la-model"><p style="text-indent:2em">Owls are built for hunting at night. Their huge eyes help them see in the dark. Their soft feathers let them fly without making a sound.
                    They can hear a mouse moving under the leaves. Thanks to its amazing body, an owl is an expert night hunter.</p></div>`,
            },
            {
                h: 'The hamburger paragraph',
                html: `<p>A paragraph is built like a hamburger. The buns hold everything together, and the fillings are the good stuff in the middle.</p>
                    <table><tr><th>Part of the burger</th><th>Part of the paragraph</th><th>Its job</th></tr>
                    <tr><td>🍞 Top bun</td><td><span class="hl1">Topic sentence</span></td><td>Tells the main idea</td></tr>
                    <tr><td>🥬🍅🧀 Fillings</td><td><span class="hl2">Supporting sentences</span> (3 or more)</td><td>Give details, facts, reasons or examples</td></tr>
                    <tr><td>🍞 Bottom bun</td><td><span class="hl3">Closing sentence</span></td><td>Retells the main idea in a new way</td></tr></table>
                    <div class="la-model"><p style="text-indent:2em"><span class="hl1">Penguins are made for life in cold water.</span>
                    <span class="hl2">Thick, oily feathers keep the water off their skin.</span> <span class="hl2">A layer of fat under the skin keeps them warm.</span>
                    <span class="hl2">Their flipper-like wings help them swim quickly.</span> <span class="hl3">From feathers to flippers, a penguin’s body is ready for icy seas.</span></p></div>
                    <div class="la-tip">A burger with no buns falls apart. A burger that is only buns is no fun to eat. A paragraph needs <b>both</b>!</div>`,
            },
            {
                h: 'The topic sentence: the umbrella',
                html: `<p>The <b>topic sentence</b> tells what the whole paragraph is mostly about. Think of it as an <b>umbrella</b>:
                    every detail in the paragraph must fit underneath it.</p>
                    <table><tr><th>Topic sentence</th><th>Is it a good umbrella?</th></tr>
                    <tr><td>“Animals are interesting.”</td><td>❌ <b>Too broad.</b> It could cover a million paragraphs.</td></tr>
                    <tr><td>“Hamsters can stretch their cheek pouches to their shoulders.”</td><td>❌ <b>Too narrow.</b> It is just one small detail.</td></tr>
                    <tr><td>“I am going to tell you about hamsters.”</td><td>❌ <b>Just an announcement.</b> It names the subject but says nothing about it.</td></tr>
                    <tr><td>“Hamsters have some surprising habits.”</td><td>✅ <b>Just right.</b> It covers all the details: cheek pouches, night running, chewing.</td></tr></table>
                    <div class="la-rule">A good topic sentence = the <b>subject</b> + what you will say <b>about</b> it. (Hamsters + have surprising habits.)</div>
                    <div class="la-warn"><b>Common mistake:</b> starting with “I am going to tell you about…” or “This paragraph is about…”.
                    Skip the announcement and say something about your topic right away.</div>`,
            },
            {
                h: 'Supporting sentences: at least three',
                html: `<p><b>Supporting sentences</b> tell more about the topic sentence. They can be <b>details</b>, <b>facts</b>,
                    <b>reasons</b> or <b>examples</b>. A good paragraph has <b>at least three</b>.</p>
                    <p>Each one must fit under the umbrella. Ask: <i>Does this sentence tell more about my main idea?</i></p>
                    <div class="la-cols"><div><h4>Topic: Bikes are useful in many ways.</h4><ul>
                    <li>✅ You can ride a bike to school.</li><li>✅ Riding is great exercise.</li><li>✅ Bikes keep the air clean.</li>
                    <li>❌ Cats are easy pets to care for. <i>(a different topic!)</i></li></ul></div>
                    <div><h4>Starter words for supporting sentences</h4><div class="la-chips"><span>First,</span><span>Also,</span><span>Another reason</span><span>For example,</span><span>In addition,</span><span>Second,</span><span>Best of all,</span></div></div></div>
                    <div class="la-warn"><b>Common mistake:</b> stopping after one or two details. One detail is not enough to prove your main idea. Aim for three (or more).</div>`,
            },
            {
                h: 'The closing sentence: say it again, a new way',
                html: `<p>The <b>closing sentence</b> wraps up the paragraph. It <b>retells the main idea in new words</b>, so the reader
                    remembers it. It is like the bottom bun: it matches the top bun, but it is not the same piece of bread.</p>
                    <table><tr><th>Topic sentence: “Recess is the best part of my school day.”</th><th></th></tr>
                    <tr><td>“Recess is the best part of my school day.”</td><td>❌ Copied word for word</td></tr>
                    <tr><td>“Our recess starts at 11:30.”</td><td>❌ Adds a new detail instead of wrapping up</td></tr>
                    <tr><td>“That is the end of my paragraph about recess.”</td><td>❌ Announces the end</td></tr>
                    <tr><td>“That is why recess is my favorite time at school.”</td><td>✅ Same idea, new words</td></tr></table>
                    <div class="la-chips"><span>That is why…</span><span>As you can see,…</span><span>All in all,…</span><span>In short,…</span><span>No wonder…</span><span>For all these reasons,…</span><span>Clearly,…</span></div>
                    <div class="la-tip">To write a closing sentence, cover your topic sentence and say the same idea as if you were telling a friend.</div>`,
            },
            {
                h: 'Make it look like a paragraph',
                html: `<ul><li><b>Indent</b> the first line (about two fingers in from the margin).</li>
                    <li>Keep writing <b>on the same line</b> after each sentence. Don’t start every sentence on a new line.</li>
                    <li>Begin every sentence with a <b>capital letter</b> and end it with an <b>end mark</b> (. ? !).</li>
                    <li>Keep every sentence about the <b>same main idea</b>.</li></ul>
                    <div class="la-cols"><div><h4>❌ Looks like a list</h4><p>Apples are a healthy snack.<br>They are full of fiber.<br>They have vitamins.<br>They taste sweet.</p></div>
                    <div><h4>✅ Looks like a paragraph</h4><p style="text-indent:2em">Apples are a healthy snack. They are full of fiber, which helps your body digest food. They have vitamins that help you stay well. They taste sweet without any added sugar. All in all, crunching an apple is a smart way to fuel your body.</p></div></div>`,
            },
            {
                h: 'Putting it together: plan, write, check',
                html: `<ol><li><b>Choose a topic</b> you know about (your pet, a sport, a place).</li>
                    <li><b>Brainstorm</b> at least three details, reasons or examples. Write them in the hamburger chart.</li>
                    <li><b>Write the topic sentence</b>: subject + what you will say about it.</li>
                    <li><b>Turn each detail into a sentence.</b> Use starters like <i>First, Also, For example</i>.</li>
                    <li><b>Write the closing sentence</b>: the main idea in new words.</li></ol>
                    <table class="la-organizer"><tr><th>🍞 Topic sentence</th><td>Snow days are a chance for winter adventures.</td></tr>
                    <tr><th>🥬 Detail 1</th><td>build a snow fort</td></tr><tr><th>🍅 Detail 2</th><td>sled down the big hill</td></tr>
                    <tr><th>🧀 Detail 3</th><td>hot cocoa by the window</td></tr><tr><th>🍞 Closing sentence</th><td>A day off in the snow is packed with outdoor fun.</td></tr></table>
                    <div class="la-key"><b>Paragraph checklist:</b> ☐ indented &nbsp; ☐ topic sentence tells the main idea &nbsp; ☐ at least 3 supporting sentences &nbsp;
                    ☐ every sentence fits the main idea &nbsp; ☐ closing sentence in new words &nbsp; ☐ capitals and end marks</div>`,
            },
        ],
        summary: [
            { topic: 'Topic sentence', points: ['Tells the main idea (the umbrella)', 'Not too broad, not too narrow', 'No “I am going to tell you about…”'] },
            { topic: 'Supporting sentences', points: ['At least three', 'Details, facts, reasons or examples', 'Every one fits under the umbrella'] },
            { topic: 'Closing sentence', points: ['Retells the main idea in new words', 'No copying, no new facts, no “the end”', 'Starters: That is why, As you can see, All in all'] },
            { topic: 'Looks like a paragraph', points: ['Indent the first line', 'Sentences run on, not as a list', 'Plan with the hamburger chart'] },
        ],
        examples: [
            {
                title: 'Find the topic sentence', q: 'Which sentence is the topic sentence? (A) They eat flies and mosquitoes. (B) Spiders are helpful to people. (C) They catch insects that hurt garden plants.',
                steps: ['Ask: which sentence is the umbrella that covers the others?', 'A and C are single details: two ways spiders help.', 'B names the subject (spiders) and the main idea (they are helpful). It covers both details.'],
                answer: '<b>B</b>: Spiders are helpful to people.',
            },
            {
                title: 'Choose the best topic sentence', q: 'Details: Some ants gather food. Others care for the young. Some guard the nest. Best topic sentence? (A) Bugs live almost everywhere. (B) I am going to tell you about ants. (C) Ants work together as a team. (D) Some ants can lift fifty times their weight.',
                steps: ['A is too broad: it is about all bugs, everywhere.', 'B only announces the subject. D is one small new fact: too narrow.', 'C covers all three details: gathering, caring, guarding are all teamwork.'],
                answer: '<b>C</b>: Ants work together as a team.',
            },
            {
                title: 'Does it support the topic?', q: 'Topic sentence: “Lighthouses keep ships safe.” Does “Their bright lights warn sailors about rocks” support it?',
                steps: ['Ask: does this sentence tell more about how lighthouses keep ships safe?', 'Warning sailors about rocks is one way lighthouses keep ships safe.', 'So it fits under the umbrella.'],
                answer: '<b>Yes</b>, it is a supporting sentence.',
            },
            {
                title: 'Choose the best closing sentence', q: 'Topic: “Recess is the best part of my school day.” Best closing? (A) Recess is the best part of my school day. (B) Our recess starts at 11:30. (C) That is why recess is my favorite time at school.',
                steps: ['A copies the topic sentence word for word.', 'B adds a new detail instead of wrapping up.', 'C says the same main idea in new words, with the starter “That is why.”'],
                answer: '<b>C</b>',
            },
            {
                title: 'What is missing?', q: '“They talk with clicks and whistles. They work together to catch fish. They can learn tricks. Clearly, dolphins are some of the cleverest creatures in the sea.” What is missing?',
                steps: ['Is there a sentence that tells the main idea first? No — the paragraph starts with a detail.', 'There are three supporting sentences and a closing sentence.', 'It needs a topic sentence such as “Dolphins are very smart animals.”'],
                answer: 'a <b>topic sentence</b>',
            },
            {
                title: 'Write a closing sentence', q: 'Topic sentence: “Bikes are useful in many ways.” Details: ride to school; good exercise; keep the air clean. Write a closing sentence.',
                steps: ['Cover the topic sentence and think: what is the big idea? Bikes help in lots of ways.', 'Say it in new words, maybe naming the ways briefly.', 'Start with a closing starter such as “In short.”'],
                answer: '<i>In short, a bicycle helps you get around, stay healthy, and protect the planet.</i>',
            },
        ],
        practice: [
            {
                id: 'find-topic', name: 'Find the topic sentence', level: 1,
                directions: 'These sentences come from one paragraph. Circle the letter of the topic sentence.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    return {
                        topic: tag(p),
                        q: `Which sentence is the <b>topic sentence</b> of a paragraph about ${p.subj}?`,
                        ans: LA.mc(rng, p.t, p.d),
                        hint: TOPIC_HINT,
                        sol: `“${p.t}” tells the main idea. The other three sentences are details that fit under it.`,
                    };
                },
            },
            {
                id: 'match-closing', name: 'Match the closing sentence', level: 1,
                directions: 'Circle the letter of the closing sentence that goes with the topic sentence.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    const o1 = pickFresh(rng, 'P', P, x => x.k !== p.k);
                    const o2 = pickFresh(rng, 'P', P, x => x.k !== p.k && x !== o1);
                    return {
                        q: `Topic sentence: <b>“${p.t}”</b> Which closing sentence goes with it?`,
                        // The wrong closings give away other paragraphs' endings, so they share those tags too.
                        topic: [p, o1, o2].map(tag),
                        ans: LA.mc(rng, p.c, [o1.c, o2.c]),
                        hint: 'The closing sentence has the same main idea as the topic sentence, but in different words.',
                        sol: `“${p.c}” retells the same idea in new words. The other closings belong to paragraphs about different topics.`,
                    };
                },
            },
            {
                id: 'paragraph-facts', name: 'Paragraph facts', level: 1,
                directions: 'Circle the letter of the correct answer.',
                gen(rng) {
                    const f = pickFresh(rng, 'facts', FACT_BANK);
                    if (f.kind === 'tf') {
                        return {
                            q: `True or false? ${f.s}`,
                        topic: f.topic,
                            ans: LA.choice2(f.a, ['True', 'False']),
                            hint: 'Think about the hamburger: top bun, fillings, bottom bun. What is each part’s job?',
                            sol: f.why ? `${f.a}. ${f.why}` : f.a === 'True' ? 'This is true. It is one of the rules of a well-built paragraph.' : 'This is false. A good paragraph has a topic sentence, at least three supporting sentences, and a closing sentence that retells the main idea in new words.',
                        };
                    }
                    return {
                        q: `Which part of a paragraph is this? <i>${f.s}</i>`,
                        topic: f.topic,
                        ans: LA.mc(null, f.a, PARTS, { keepOrder: true, inline: true }),
                        hint: 'Topic sentence = top bun (main idea). Supporting sentences = fillings (details). Closing sentence = bottom bun (wrap-up).',
                        sol: `This describes a <b>${f.a}</b>.`,
                    };
                },
            },
            {
                id: 'best-topic', name: 'Choose the best topic sentence', level: 2,
                directions: 'Read the details. Circle the letter of the best topic sentence for them.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    return {
                        topic: tag(p),
                        q: `Details: ${list(p.d)}Which is the best topic sentence?`,
                        ans: LA.mc(rng, p.t, [p.broad, announce(p), p.narrow]),
                        hint: 'One choice is too broad, one is just one small fact, and one only announces the subject. Which one covers all three details?',
                        sol: `“${p.t}” covers every detail. “${p.broad}” is too broad, “${p.narrow}” is too narrow, and “${announce(p)}” only announces.`,
                    };
                },
            },
            {
                id: 'support', name: 'Find the supporting sentence', level: 2,
                directions: 'Circle the letter of the sentence that supports the topic sentence.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    const right = rng.pick(p.d);
                    return {
                        topic: tag(p),
                        q: `Topic sentence: <b>“${p.t}”</b> Which sentence would be a good <b>supporting</b> sentence?`,
                        ans: LA.mc(rng, right, [p.broad, ...others(rng, p, 2, 'narrow')]),
                        hint: 'A supporting sentence gives a detail, fact or example about THIS topic. Is the sentence about the same subject and the same idea?',
                        sol: `“${right}” tells more about the main idea. “${p.broad}” is too general, and the other two sentences are facts about different topics.`,
                    };
                },
            },
            {
                id: 'best-closing', name: 'Choose the best closing sentence', level: 2,
                directions: 'Read the paragraph. Circle the letter of the best closing sentence.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    return {
                        topic: tag(p),
                        q: `${para([p.t, ...p.d])}Which is the best closing sentence?`,
                        ans: LA.mc(rng, p.c, [p.t, p.narrow, theEnd(p)]),
                        hint: CLOSE_HINT,
                        sol: `“${p.c}” retells the main idea in new words. One choice copies the topic sentence, one adds a new fact, and one just announces the end.`,
                    };
                },
            },
            {
                id: 'missing-part', name: 'What is missing?', level: 2,
                directions: 'Read each paragraph. What is it missing? Circle the letter.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    const choices = ['a topic sentence', 'enough supporting sentences', 'a closing sentence', 'nothing — it has every part'];
                    const kind = rng.int(0, 3);
                    const sents = kind === 0 ? [...p.d, p.c] : kind === 1 ? [p.t, p.d[0], p.c] : kind === 2 ? [p.t, ...p.d] : [p.t, ...p.d, p.c];
                    const why = [
                        `It starts with a detail. It needs a topic sentence like “${p.t}”`,
                        'It has only one supporting sentence. A good paragraph needs at least three.',
                        `It stops after the last detail. It needs a closing sentence like “${p.c}”`,
                        'It has a topic sentence, three supporting sentences, and a closing sentence.',
                    ][kind];
                    return {
                        topic: tag(p),
                        q: `${para(sents)}What is this paragraph missing?`,
                        ans: LA.mc(null, choices[kind], choices, { keepOrder: true }),
                        hint: 'Check the parts in order: Is there a top bun (main idea)? At least three fillings (details)? A bottom bun (wrap-up)?',
                        sol: why,
                    };
                },
            },
            {
                id: 'top-and-bottom', name: 'Find the top and bottom bun', level: 2,
                directions: 'The sentences of a paragraph are mixed up. Write the letter of the topic sentence, then the letter of the closing sentence, separated by a comma.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P, x => CLOSER.test(x.c));
                    const sents = rng.shuffle([p.t, ...p.d, p.c]);
                    const tl = L5[sents.indexOf(p.t)], cl = L5[sents.indexOf(p.c)];
                    return {
                        topic: tag(p),
                        q: `${sents.map((s, i) => `<b>${L5[i]}</b>. ${s}`).join('<br>')}<br>Topic sentence, closing sentence:`,
                        ans: LA.seq([tl, cl]),
                        hint: 'Both buns tell the main idea. The topic sentence introduces it. The closing sentence wraps it up, often with words like “That is why” or “As you can see.”',
                        sol: `<b>${tl}</b> is the topic sentence (it introduces the main idea). <b>${cl}</b> is the closing sentence (it retells the idea in new words). The other three are supporting details.`,
                    };
                },
            },
            {
                id: 'write-topic', name: 'Write a topic sentence', level: 3,
                directions: 'Read the details. Write a topic sentence that tells the main idea of all of them.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    return {
                        topic: tag(p),
                        q: `Details about ${p.subj}: ${list(p.d)}Write a topic sentence for these details.`,
                        ans: LA.open(p.t, ['My sentence names the subject.', 'It tells one main idea that covers ALL the details.', 'It is not just one small detail.', 'It does not say “I am going to tell you about…”', 'It starts with a capital and ends with an end mark.'], { lines: 2 }),
                        hint: 'Ask: what do all three details have in common? Name the subject, then say that big idea about it.',
                        sol: `Any sentence that covers all three details works. The sample tells the main idea: “${p.t}”`,
                    };
                },
            },
            {
                id: 'write-closing', name: 'Write a closing sentence', level: 3,
                directions: 'Read the paragraph. Write a closing sentence that retells the main idea in new words.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    return {
                        topic: tag(p),
                        q: `${para([p.t, ...p.d])}Write a closing sentence for this paragraph.`,
                        ans: LA.open(p.c, ['My sentence has the same main idea as the topic sentence.', 'I used new words; I did not copy the topic sentence.', 'I did not add a new detail.', 'I did not write “The end” or “That is the end of my paragraph.”', 'It starts with a capital and ends with an end mark.'], { lines: 2 }),
                        hint: 'Cover the topic sentence and say its idea in your own words. Try a starter: That is why…, As you can see…, All in all…',
                        sol: 'Any sentence that retells the main idea in new words works. Compare with the sample.',
                    };
                },
            },
            {
                id: 'fill-frame', name: 'Finish the paragraph', level: 3,
                directions: 'Use the topic sentence. Write three supporting sentences and a closing sentence. Plan in the chart first.',
                gen(rng) {
                    const p = pickFresh(rng, 'P', P);
                    return {
                        topic: tag(p),
                        q: `Topic sentence: <b>“${p.t}”</b> Finish the paragraph.`,
                        ans: LA.open(para([p.t, ...p.d, p.c]), ['I copied the topic sentence first and indented it.', 'I wrote at least three supporting sentences.', 'Every supporting sentence tells more about the topic sentence.', 'My closing sentence retells the main idea in new words.', 'Every sentence starts with a capital and ends with an end mark.'], { lines: 7, organizer: BURGER_FILL }),
                        hint: 'Brainstorm three details, facts or examples that prove the topic sentence. Put one in each row of the chart.',
                        sol: 'Answers will vary. The sample shows three details that fit the topic sentence and a closing sentence in new words.',
                    };
                },
            },
            {
                id: 'write-paragraph', name: 'Write a paragraph', level: 3,
                directions: 'Writing task. Plan your hamburger paragraph in the chart. Then write the paragraph on the lines. Remember to indent!',
                gen(rng) {
                    const t = pickFresh(rng, 'prompts', PROMPTS);
                    return {
                        q: t.p,
                        ans: LA.open(para([t.s]), ['My first line is indented.', 'My topic sentence tells the main idea.', 'I wrote at least three supporting sentences.', t.c, 'Every sentence is about the main idea.', 'My closing sentence retells the main idea in new words.', 'Every sentence starts with a capital and ends with an end mark.'], { lines: 9, organizer: BURGER }),
                        hint: 'Fill in the hamburger chart first: top bun, three fillings, bottom bun. Then turn each box into a sentence.',
                        sol: 'Answers will vary. Compare with the sample: topic sentence, three or more supporting sentences, closing sentence.',
                    };
                },
            },
        ],
        assignment: [
            ['find-topic', 4], ['match-closing', 4], ['paragraph-facts', 6],
            ['best-topic', 4], ['support', 4], ['best-closing', 4], ['missing-part', 4], ['top-and-bottom', 3],
            ['write-topic', 3], ['write-closing', 3], ['fill-frame', 1], ['write-paragraph', 1],
        ],
    });
})();
