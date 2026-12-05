/* Writing · Step 6 · Stay on Topic & Put It in Order (unity, time / space / importance order, transitions). */
(function () {
    'use strict';

    // Several generators share a bank. Each sheet (and each practice session) has its own rng;
    // counting picks per rng keeps one bank entry from turning up twice on the same sheet,
    // where one item could give away another's answer. Deterministic for a given rng.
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
    const LET = 'ABCDEFGH';
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const sent = s => cap(s) + '.';
    const para = sents => `<p style="text-indent:2em;margin:6px 0">${sents.join(' ')}</p>`;

    // ── 1. Unity sets: topic sentence, four details that belong, one that does not ──
    // The "bad" sentence is always about the same general subject but NOT about the topic sentence's idea.
    const U = [
        { t: 'Penguins are built for life in cold water.', good: ['Thick feathers trap warm air next to their skin.', 'A layer of fat under the skin keeps them warm.', 'Their wings work like flippers in the water.', 'They huddle together to stay warm in storms.'], bad: 'Penguins waddle in a funny way when they walk.' },
        { t: 'Dogs make great pets.', good: ['They are loyal to their owners.', 'They love to play fetch and go on walks.', 'Many dogs can be trained to help people.', 'A dog greets you happily when you come home.'], bad: 'Dogs were first tamed thousands of years ago.' },
        { t: 'Our trip to the aquarium was exciting.', good: ['We watched sharks glide over our heads in a glass tunnel.', 'A diver fed the sea turtles while we watched.', 'I touched a starfish in the touch tank.', 'We saw a jellyfish glow blue in the dark.'], bad: 'My little brother has a fish tank in his room.' },
        { t: 'Exercise is good for your body.', good: ['It makes your heart and lungs stronger.', 'It builds strong muscles and bones.', 'It helps you sleep better at night.', 'It gives you more energy during the day.'], bad: 'Our gym teacher’s name is Mr. Park.' },
        { t: 'Fall is my favorite season.', good: ['I love jumping into piles of crunchy leaves.', 'The cool air is perfect for riding my bike.', 'We go apple picking at my uncle’s orchard.', 'I get to wear my cozy sweaters again.'], bad: 'In spring, the tulips in our yard bloom.' },
        { t: 'Bats are helpful animals.', good: ['They eat thousands of mosquitoes every night.', 'Some bats carry pollen from flower to flower.', 'Fruit bats spread seeds that grow into new trees.', 'Farmers like bats because they eat insects that damage crops.'], bad: 'Bats sleep hanging upside down.' },
        { t: 'Our class picnic was a big success.', good: ['Everyone brought a dish to share.', 'We played kickball and tug-of-war.', 'The sun stayed out all afternoon.', 'We cleaned up every bit of trash before we left.'], bad: 'Next year our class will visit the science museum.' },
        { t: 'Volunteering at the animal shelter is rewarding.', good: ['I help walk the dogs every Saturday.', 'Playing with the kittens helps them get used to people.', 'I feel proud when an animal I cared for gets adopted.', 'The staff members thank us for our hard work.'], bad: 'The shelter is next door to a pizza shop.' },
        { t: 'Tomatoes are easy to grow.', good: ['They only need sunlight, water, and good soil.', 'You can grow them in a pot on a porch.', 'One plant can make dozens of tomatoes.', 'The seedlings grow quickly in warm weather.'], bad: 'Ketchup is made from tomatoes.' },
        { t: 'Abraham Lincoln worked hard to get an education.', good: ['He went to school for less than a year in all.', 'He borrowed books from his neighbors.', 'He read by the light of the fireplace at night.', 'He taught himself law by studying on his own.'], bad: 'Lincoln was the tallest president in American history.' },
        { t: 'A healthy lunch has several parts.', good: ['It has a fruit or vegetable for vitamins.', 'It has protein, like turkey, beans, or eggs.', 'It has a whole grain, like brown rice or wheat bread.', 'It has milk or water to drink.'], bad: 'Our cafeteria has long blue tables.' },
        { t: 'Being a good sport matters.', good: ['A good sport shakes hands after the game.', 'A good sport cheers for teammates.', 'A good sport does not brag after winning.', 'A good sport does not blame others after losing.'], bad: 'Basketball was invented in 1891.' },
        { t: 'The desert is a hard place to live.', good: ['The days can be scorching hot.', 'The nights can be freezing cold.', 'There is very little water to drink.', 'Strong winds blow sand everywhere.'], bad: 'Some people like to collect pretty desert rocks.' },
        { t: 'Hummingbirds are amazing fliers.', good: ['They can hover in one spot like a helicopter.', 'They can fly backward.', 'Some hummingbirds beat their wings more than fifty times a second.', 'They can dart away faster than your eye can follow.'], bad: 'Hummingbirds build tiny nests out of spider silk.' },
        { t: 'Moving to a new school can be hard.', good: ['You have to make all new friends.', 'You might get lost in the hallways at first.', 'The rules and schedule may be different.', 'You may miss your old teachers.'], bad: 'My new school has a bright red front door.' },
        { t: 'Libraries offer much more than books.', good: ['You can borrow movies and music.', 'Many libraries have computers you can use for free.', 'Kids can join reading clubs and story times.', 'Some libraries even lend out board games and tools.'], bad: 'My favorite book is about a dragon who loves tacos.' },
        { t: 'Earthworms are good for gardens.', good: ['Their tunnels let air and water into the soil.', 'They break down dead leaves.', 'Their waste makes the soil rich.', 'Healthy soil full of worms helps plants grow.'], bad: 'Robins love to eat earthworms.' },
        { t: 'Our town’s fall festival has something for everyone.', good: ['Little kids can ride the pony carousel.', 'Older kids can try the climbing wall.', 'Grown-ups can shop for crafts.', 'Everyone can enjoy hot cider and a hayride.'], bad: 'Last year it rained on the Fourth of July.' },
        { t: 'Washing your hands keeps you healthy.', good: ['Soap removes germs you cannot see.', 'Clean hands keep germs away from your mouth and nose.', 'Washing before meals keeps germs off your food.', 'It helps stop colds from spreading to others.'], bad: 'Our bathroom at school has green tiles.' },
        { t: 'Saturn is an unusual planet.', good: ['It has wide rings made of ice and rock.', 'It is so light for its size that it could float in a giant bathtub.', 'It has more than one hundred moons.', 'Its winds blow faster than any hurricane on Earth.'], bad: 'Mars is called the Red Planet.' },
        { t: 'My grandpa’s workshop is full of tools.', good: ['Hammers and wrenches hang on the wall.', 'A big saw sits on the workbench.', 'Jars of nails and screws line the shelves.', 'A drill is stored in a red metal box.'], bad: 'Grandpa likes to watch baseball on TV.' },
        { t: 'Sea otters have clever habits.', good: ['They use rocks to crack open shells.', 'They wrap themselves in seaweed so they do not drift away while sleeping.', 'They hold paws while they rest in the water.', 'They keep a favorite rock in a pouch of skin under their arm.'], bad: 'Sea otters live along the Pacific coast.' },
        { t: 'Recess should be longer.', good: ['Kids need time to run and play.', 'Students focus better after a break.', 'Recess gives kids time to make friends.', 'Playing outside helps kids stay healthy.'], bad: 'Our school was built in 1975.' },
        { t: 'My little sister is always curious.', good: ['She asks “Why?” about everything.', 'She takes apart old clocks to see how they work.', 'She studies bugs with a magnifying glass.', 'She wants to try every new fruit at the market.'], bad: 'My sister was born in May.' },
        { t: 'Thunderstorms can be dangerous.', good: ['Lightning can strike tall trees and people.', 'Heavy rain can cause floods.', 'Strong winds can knock down power lines.', 'Hail can damage cars and crops.'], bad: 'Rainbows sometimes appear after a storm.' },
        { t: 'Cooking with my dad is a blast.', good: ['We pick a new recipe every Sunday.', 'Dad lets me crack the eggs and stir the batter.', 'We sing silly songs while the food bakes.', 'We get to eat what we make together.'], bad: 'My mom is a nurse at the hospital.' },
        { t: 'Elephants have amazing trunks.', good: ['They use their trunks to pick up food.', 'They suck up water and squirt it into their mouths.', 'Their trunks are strong enough to lift heavy logs.', 'They use their trunks to hug and greet each other.'], bad: 'Elephants have huge, flapping ears.' },
        { t: 'Bike helmets are important.', good: ['They protect your head if you fall.', 'They can prevent serious injuries.', 'Brightly colored helmets help drivers see you.', 'In many places, kids must wear one by law.'], bad: 'My bike is blue with silver stripes.' },
        { t: 'Spiders build different kinds of webs.', good: ['Orb weavers spin round, wheel-shaped webs.', 'Funnel-web spiders build webs shaped like tubes.', 'Cobweb spiders make messy, tangled webs.', 'Sheet-web spiders weave flat webs over the grass.'], bad: 'Some people are afraid of spiders.' },
        { t: 'The first day of summer vacation is the best.', good: ['I sleep in as late as I want.', 'I eat a big breakfast in my pajamas.', 'I ride my bike to the pool with my friends.', 'I stay up late catching fireflies.'], bad: 'School starts again in late August.' },
        { t: 'Firefighters wear special gear to stay safe.', good: ['Their coats and pants protect them from heat.', 'Their helmets guard their heads from falling objects.', 'Air tanks let them breathe in smoky rooms.', 'Heavy boots protect their feet from sharp objects.'], bad: 'Some fire stations have a pet dog.' },
        { t: 'Camels are well suited to the desert.', good: ['Their humps store fat for energy.', 'Long eyelashes keep sand out of their eyes.', 'Wide feet keep them from sinking into the sand.', 'They can go many days without drinking water.'], bad: 'Camels can be grumpy and spit.' },
        { t: 'Our neighborhood cleanup made a big difference.', good: ['We picked up bags of trash from the park.', 'We painted over the scribbles on the fence.', 'We planted flowers along the sidewalk.', 'The street looked bright and clean when we finished.'], bad: 'My neighbor has three cats.' },
        { t: 'Reading before bed is a healthy habit.', good: ['It helps your mind relax.', 'It builds your vocabulary.', 'It makes you a stronger reader.', 'It takes the place of screens that can keep you awake.'], bad: 'My bed has a blue blanket with stars on it.' },
        { t: 'People make bread in many different ways around the world.', good: ['In Mexico, people make flat corn tortillas.', 'In France, bakers shape long, crusty baguettes.', 'In India, naan is baked in a hot clay oven.', 'In Ethiopia, injera is a spongy, sour flatbread.'], bad: 'Butter tastes great on warm toast.' },
        { t: 'Octopuses are clever animals.', good: ['They can open jars to get food.', 'They squeeze through tiny holes to escape from tanks.', 'Some carry coconut shells to use as shelters.', 'They can solve simple puzzles in labs.'], bad: 'An octopus has three hearts.' },
        { t: 'Our class rabbit, Clover, needs a lot of care.', good: ['We give her fresh hay and water every day.', 'Her cage must be cleaned twice a week.', 'She needs time to hop around outside her cage.', 'We brush her fur so it does not get matted.'], bad: 'Rabbits come in many colors.' },
        { t: 'Riding the bus to school has good points.', good: ['I get to talk with my friends.', 'My parents do not have to drive me.', 'It saves gas because many kids ride together.', 'I can read a book on the way.'], bad: 'Our school has a big parking lot.' },
        { t: 'Making a snowman takes teamwork.', good: ['One person rolls the big bottom ball.', 'Two people lift the middle ball on top.', 'Someone finds sticks for the arms.', 'Another person adds a carrot nose and button eyes.'], bad: 'Snow is made of tiny ice crystals.' },
        { t: 'The ancient Egyptians built the pyramids in amazing ways.', good: ['Workers cut huge blocks of stone.', 'They dragged the blocks on wooden sleds.', 'They built ramps to move the blocks higher.', 'Thousands of people worked together for many years.'], bad: 'Cats were special animals in ancient Egypt.' },
        { t: 'My grandmother tells the best stories.', good: ['She makes funny voices for every character.', 'Her stories about growing up on a farm make us laugh.', 'She always ends with a surprise.', 'She acts out the exciting parts with her hands.'], bad: 'Grandma grows tomatoes in her backyard.' },
        { t: 'A rain forest has layers, like a building.', good: ['The tallest trees poke out at the very top.', 'High above the floor, the canopy forms a thick roof of leaves.', 'Under the canopy, the understory is dark and shady.', 'The forest floor is covered with fallen leaves.'], bad: 'Rain forests get rain almost every day.' },
        { t: 'Giraffes are built to eat from tall trees.', good: ['Their long necks reach leaves high in the branches.', 'Their long legs make them even taller.', 'Their tough tongues can wrap around thorny branches.', 'Their tongues are long enough to grab leaves that are far away.'], bad: 'Giraffes sleep only a few hours a day.' },
        { t: 'Our school garden helps the whole community.', good: ['We give fresh vegetables to the food bank.', 'Neighbors come to learn how to grow herbs.', 'The flowers bring bees and butterflies to the neighborhood.', 'Families visit on weekends to pull weeds together.'], bad: 'Our school also has a big gym with a climbing rope.' },
        { t: 'Winter weather can be dangerous for drivers.', good: ['Ice makes the roads slippery.', 'Snow can hide the lines on the road.', 'Blowing snow makes it hard to see.', 'Cold weather can drain car batteries.'], bad: 'Many kids love to go sledding in winter.' },
        { t: 'My dad is a great cook.', good: ['He makes pancakes shaped like animals.', 'His spaghetti sauce is the best in town.', 'He bakes fresh bread every Sunday.', 'He can cook a whole dinner without a recipe.'], bad: 'My dad works at the bank.' },
        { t: 'Ladybugs are helpful insects in a garden.', good: ['They eat aphids that suck the juice out of plants.', 'One ladybug can eat thousands of aphids in its life.', 'Young ladybugs eat garden pests too.', 'Gardeners sometimes buy ladybugs to protect their plants.'], bad: 'Ladybugs are red with black spots.' },
        { t: 'The Wright brothers worked hard to build the first airplane.', good: ['They studied how birds fly.', 'They built a wind tunnel to test wing shapes.', 'They tested their gliders hundreds of times.', 'They carved their own propellers.'], bad: 'The Wright brothers also owned a bicycle shop.' },
        { t: 'Taking care of a fish tank takes work.', good: ['You have to feed the fish every day.', 'Part of the water must be changed every week or two.', 'The glass needs to be scrubbed when algae grows.', 'You have to check that the water is the right temperature.'], bad: 'Goldfish come in orange, white, and black.' },
        { t: 'Mars would be a hard place for people to live.', good: ['There is almost no air to breathe.', 'It is much colder than Earth.', 'There is no liquid water to drink on the surface.', 'Dust storms can cover the whole planet.'], bad: 'Mars has two small moons.' },
        { t: 'Kids can help at home in many ways.', good: ['They can set the table for dinner.', 'They can fold the laundry.', 'They can feed the pets.', 'They can water the plants.'], bad: 'Some homes have two floors.' },
        { t: 'The Fourth of July is a busy day in our town.', good: ['A parade marches down Main Street in the morning.', 'Families hold picnics in the park all afternoon.', 'A band plays music by the lake.', 'Fireworks light up the sky at night.'], bad: 'Our town was founded more than a hundred years ago.' },
        { t: 'Cactus plants are built to survive in the desert.', good: ['Their thick stems store water for months.', 'Sharp spines keep thirsty animals away.', 'A waxy skin keeps water from drying out.', 'Their roots spread wide to soak up rain quickly.'], bad: 'Some people grow small cactus plants on their windowsills.' },
        { t: 'Learning a second language has many benefits.', good: ['You can talk with more people.', 'It helps when you travel to other countries.', 'It makes your brain work in new ways.', 'You can read books and watch movies in that language.'], bad: 'Spanish is spoken in many countries.' },
        { t: 'Our class field trip to the farm was full of surprises.', good: ['A baby goat climbed onto my lap.', 'We found eggs hidden in the hay.', 'A pig rolled in the mud right in front of us.', 'The farmer let us ride on a tractor.'], bad: 'Next month we will visit the fire station.' },
        { t: 'Polar bears are made for life in the Arctic.', good: ['Thick fur keeps them warm.', 'A layer of fat holds in their body heat.', 'Their big paws spread out their weight on thin ice.', 'Black skin under their fur soaks up the sun’s heat.'], bad: 'Polar bears are the largest bears in the world.' },
        { t: 'A good night’s sleep helps kids in school.', good: ['Rested kids pay better attention in class.', 'Sleep helps your brain remember what you learned.', 'You have more energy for recess and sports.', 'You are less likely to feel grumpy.'], bad: 'My pajamas have rockets on them.' },
        { t: 'Ants are surprisingly strong.', good: ['An ant can carry many times its own weight.', 'Ants can drag leaves much bigger than their bodies.', 'Some ants can hang on tight even upside down.', 'A team of ants can move a whole cracker.'], bad: 'Ants live in large groups called colonies.' },
        { t: 'Our library’s summer reading program is popular.', good: ['Hundreds of kids sign up every June.', 'Readers earn prizes for every five books.', 'A magician visits to celebrate the end of summer.', 'Families come to weekly story times on the lawn.'], bad: 'The library was built of red brick.' },
        { t: 'Sharks have senses that help them hunt.', good: ['They can smell a drop of blood from far away.', 'They feel tiny movements in the water.', 'They can sense the electricity in a fish’s muscles.', 'Their eyes see well in dim water.'], bad: 'Some kinds of sharks have lived on Earth for millions of years.' },
        { t: 'Planting trees helps the planet.', good: ['Trees take in carbon dioxide from the air.', 'They give off the oxygen we breathe.', 'Their roots hold soil in place during storms.', 'They give homes to birds and insects.'], bad: 'Apple trees bloom in the spring.' },
        { t: 'My best friend Jada is very creative.', good: ['She writes her own comic books.', 'She builds castles out of cardboard boxes.', 'She makes up songs on her ukulele.', 'She invents new games for recess.'], bad: 'Jada lives two blocks from my house.' },
        { t: 'Learning to swim has many benefits.', good: ['Swimming keeps you safe near water.', 'It is great exercise for your whole body.', 'You can join a swim team.', 'You can enjoy lakes, pools, and beaches.'], bad: 'Our town pool has a blue slide.' },
    ];

    // ── 2. What order fits the writing job? ──
    const ORDERS = ['time order', 'space order', 'order of importance'];
    const TASKS = [
        ['Explain how to make a peanut butter sandwich.', 0], ['Explain how to plant a bean seed.', 0], ['Tell about your first day at a new school, from morning to afternoon.', 0],
        ['Retell what happened at your birthday party.', 0], ['Explain how a caterpillar becomes a butterfly.', 0], ['Give directions for brushing your teeth.', 0],
        ['Tell the story of a soccer game from kickoff to the final whistle.', 0], ['Explain how to give a dog a bath.', 0], ['Tell what you did on each day of a camping trip.', 0],
        ['Explain how to fold a paper airplane.', 0], ['Tell how a seed grows into a pumpkin.', 0], ['Write the steps of a science experiment.', 0],
        ['Tell what happened during a snowstorm, from the first flake to the cleanup.', 0], ['Explain how to make lemonade.', 0], ['Tell the history of your town, from when it was founded until today.', 0],
        ['Describe your bedroom from the door to the window.', 1], ['Describe a tree from its roots to its top branches.', 1], ['Describe a castle from the moat to the tallest tower.', 1],
        ['Describe your classroom from front to back.', 1], ['Describe a person’s costume from head to toe.', 1], ['Describe the view from a mountaintop, from the nearby rocks to the faraway hills.', 1],
        ['Describe a fish tank from the gravel at the bottom to the top of the water.', 1], ['Describe your backyard from left to right.', 1], ['Describe a tall sandwich layer by layer, from bottom to top.', 1],
        ['Describe the stage set for a play, from left to right.', 1], ['Describe a beach from the parking lot to the water’s edge.', 1], ['Describe a city street from one corner to the next.', 1],
        ['Describe a snowman from bottom to top.', 1], ['Describe the inside of a school bus from the driver’s seat to the back row.', 1], ['Describe a playground from the gate to the far fence.', 1],
        ['Persuade your parents to let you get a pet.', 2], ['Give reasons why your school should have a longer recess.', 2], ['Convince a friend to read your favorite book.', 2],
        ['Explain the most important reasons to wear a bike helmet.', 2], ['Write a letter asking the principal for a school garden.', 2], ['Give reasons why your town needs a new park.', 2],
        ['Explain why recycling matters, saving the biggest reason for last.', 2], ['Persuade your class to choose your idea for the field trip.', 2], ['Tell why your favorite season is the best.', 2],
        ['Convince your family to try your favorite food.', 2], ['Give reasons kids should learn to swim.', 2], ['Argue that there should be no homework on weekends.', 2],
        ['Explain why the library should stay open on Saturdays.', 2], ['Persuade your coach to add an extra practice.', 2], ['Give reasons why everyone should eat breakfast.', 2],
        ['Explain how to wash a car.', 0], ['Tell what happened on the first day of your vacation, from breakfast to bedtime.', 0], ['Explain how a tadpole becomes a frog.', 0],
        ['Retell a story your grandparent told you, from beginning to end.', 0], ['Explain how to bake a cake.', 0], ['Write the steps for planting a tree.', 0],
        ['Describe a kitchen from the stove on the left to the fridge on the right.', 1], ['Describe a lighthouse from the rocks at its base to the lamp at the top.', 1], ['Describe a park from the entrance to the pond in the back.', 1],
        ['Describe a giraffe from its hooves to the top of its head.', 1], ['Describe the view from your window, from what is nearby to what is far away.', 1],
        ['Persuade your teacher to let the class have a pet.', 2], ['Give reasons why kids should help with chores.', 2], ['Convince your friends to join the school band.', 2],
        ['Explain the most important reasons to save water.', 2], ['Persuade your town to build a bike path.', 2],
    ];

    // ── 3. Transition words sorted by the kind of order they show ──
    // Words like "first" and "finally" are left out on purpose: they can begin steps in time OR reasons in order of importance.
    const TRANS = {
        0: ['next', 'then', 'after that', 'later', 'meanwhile', 'before that', 'as soon as', 'at noon', 'the next morning', 'yesterday', 'soon', 'during the game', 'at last', 'two weeks ago', 'in the evening', 'earlier', 'afterward', 'by bedtime', 'the following day', 'at dawn', 'eventually', 'while', 'in the morning', 'before long'],
        1: ['above', 'below', 'beside', 'behind', 'in front of', 'to the left', 'to the right', 'next to', 'across from', 'on top of', 'underneath', 'in the corner', 'at the bottom', 'near the door', 'in the distance', 'between', 'beyond', 'around the corner', 'straight ahead', 'along the wall', 'nearby', 'farther away', 'across the room', 'on the far side'],
        2: ['most important', 'best of all', 'the main reason', 'above all', 'the biggest reason', 'even more important', 'most of all', 'least important', 'another reason', 'a more important reason', 'the strongest reason', 'most importantly', 'the most important reason', 'more importantly'],
    };
    const TRANS_ITEMS = [0, 1, 2].flatMap(k => TRANS[k].map(w => ({ w, k })));
    const TRANS_WHY = {
        0: 'It tells <b>when</b> something happens, so it shows time order.',
        1: 'It tells <b>where</b> something is, so it shows space order.',
        2: 'It tells <b>how important</b> a reason is, so it shows order of importance.',
    };

    // ── 4. Step-by-step procedures (4 steps each; the order is fixed by what has to happen first) ──
    const S = [
        { h: 'make a peanut butter and jelly sandwich', s: ['take out two slices of bread', 'spread peanut butter on one slice', 'add a layer of jelly on top of the peanut butter', 'press the second slice on top and cut the sandwich in half'], end: 'Now your sandwich is ready to eat.' },
        { h: 'plant a bean seed', s: ['fill a paper cup with soil', 'poke a hole about one inch deep', 'drop the seed in and cover it with soil', 'water it and set the cup in a sunny window'], end: 'In about a week, a tiny sprout will poke out.' },
        { h: 'brush your teeth', s: ['squeeze a pea-sized dab of toothpaste onto your brush', 'brush every tooth for two minutes', 'spit out the toothpaste', 'rinse your mouth and your brush'], end: 'Now your teeth are sparkling clean.' },
        { h: 'make lemonade', s: ['squeeze the juice from four lemons', 'pour the juice into a pitcher', 'stir in sugar and cold water', 'add ice and pour yourself a glass'], end: 'Enjoy your cool, sweet lemonade!' },
        { h: 'give a dog a bath', s: ['fill the tub with warm water', 'lift the dog into the tub and wet its fur', 'scrub in the dog shampoo and rinse it out', 'wrap the dog in a towel and dry it off'], end: 'Now you have a clean, fluffy dog.' },
        { h: 'fold a paper airplane', s: ['fold a sheet of paper in half the long way', 'unfold it and fold the top corners to the middle crease', 'fold the new slanted edges to the middle again', 'fold the plane in half and bend down the wings'], end: 'Your airplane is ready to fly.' },
        { h: 'make a banana smoothie', s: ['peel a banana and break it into pieces', 'put the banana and a cup of milk in the blender', 'blend until it is smooth', 'pour the smoothie into a glass'], end: 'Your smoothie is ready to sip.' },
        { h: 'wrap a present', s: ['measure enough paper to cover the box', 'cut the paper', 'fold the paper around the box and tape it', 'stick a bow on top'], end: 'Your present is ready to give.' },
        { h: 'build a sandcastle tower', s: ['fill a bucket with damp sand', 'pack the sand down tightly', 'flip the bucket over and lift it off', 'carve windows and doors with a stick'], end: 'Now you have a castle tower fit for a king.' },
        { h: 'make hot cocoa', s: ['heat a cup of milk in a pan', 'stir in two spoonfuls of cocoa mix', 'pour the cocoa into a mug', 'drop a few marshmallows on top'], end: 'Sip it slowly while it is warm.' },
        { h: 'make instant oatmeal', s: ['pour the oats into a bowl', 'stir in half a cup of water', 'microwave the bowl for one minute', 'let it cool a little and add berries on top'], end: 'Breakfast is served.' },
        { h: 'mail a letter', s: ['write your letter and fold it', 'put it in an envelope and seal it', 'write the address and stick on a stamp', 'drop it in the mailbox'], end: 'In a few days, your letter will arrive.' },
        { h: 'make a pinecone bird feeder', s: ['spread peanut butter all over a pinecone', 'roll the sticky pinecone in birdseed', 'tie a string to the top of the seed-covered pinecone', 'hang it from a tree branch'], end: 'Soon the birds will come to eat.' },
        { h: 'pack for a sleepover', s: ['make a list of what you need', 'gather your pajamas, toothbrush, and pillow', 'pack everything into a bag', 'check the list to be sure nothing is missing'], end: 'Now you are ready for a fun night.' },
        { h: 'make scrambled eggs', s: ['crack two eggs into a bowl', 'whisk them with a fork', 'pour them into a hot, buttered pan', 'stir them until they are fluffy and cooked'], end: 'Your eggs are ready to eat.' },
        { h: 'blow up a balloon', s: ['stretch the balloon a few times', 'blow air into it until it is round', 'pinch the end so the air cannot escape', 'tie a knot in the neck'], end: 'Your balloon is ready for the party.' },
        { h: 'make a sock puppet', s: ['find a clean old sock', 'glue two buttons near the toe for eyes', 'let the glue dry', 'slide the sock over your hand and start the show'], end: 'Your puppet is ready to talk.' },
        { h: 'make your bed', s: ['pull the bottom sheet tight over the mattress', 'spread the top sheet over it', 'lay the blanket on top of the sheet', 'fluff the pillow and set it at the head of the bed'], end: 'Now your bed looks neat and tidy.' },
        { h: 'bake cookies', s: ['mix butter, sugar, eggs, and flour into a dough', 'roll the dough into small balls', 'place the balls on a baking sheet', 'bake them for ten minutes'], end: 'Let them cool, and then enjoy!' },
        { h: 'build a snowman', s: ['roll a big snowball for the bottom', 'roll a medium snowball and set it on top', 'add a small snowball for the head', 'give it stick arms and a carrot nose'], end: 'Say hello to your new snowy friend.' },
        { h: 'set up a tent', s: ['clear the ground of rocks and sticks', 'spread out the tent', 'slide the poles through the sleeves and raise the tent', 'unzip the door and toss in your sleeping bag'], end: 'Your campsite is ready for the night.' },
        { h: 'check out a library book', s: ['find a book you want on the shelf', 'take it to the front desk', 'hand the librarian your library card', 'take the book home and return it by the due date'], end: 'Happy reading!' },
        { h: 'make an ice cream sundae', s: ['put two scoops of ice cream in a bowl', 'pour chocolate sauce over the ice cream', 'add a swirl of whipped cream', 'put a cherry on the very top'], end: 'Grab a spoon and dig in.' },
        { h: 'cross the street safely', s: ['stop at the curb', 'look left, right, and left again', 'wait until no cars are coming', 'walk straight across'], end: 'You made it safely to the other side.' },
        { h: 'make a card for a friend', s: ['fold a piece of paper in half to make a card', 'write a message inside', 'sign your name under the message', 'put the card in an envelope and give it to your friend'], end: 'Your friend will love it.' },
        { h: 'make pancakes', s: ['mix flour, milk, and eggs into a batter', 'pour a scoop of batter onto a hot griddle', 'flip the pancake when bubbles appear', 'cook the other side until it is golden'], end: 'Stack them up and add syrup.' },
        { h: 'tie your shoes', s: ['cross the laces to make an X', 'tuck one lace under the other and pull it tight', 'make a loop with each lace', 'cross the loops, tuck one under, and pull'], end: 'Now your shoes will stay on.' },
        { h: 'make bubble mix and blow bubbles', s: ['pour dish soap into a bowl of water', 'stir the mix gently', 'dip a bubble wand into the mix', 'blow softly through the wand'], end: 'Watch the bubbles float away.' },
        { h: 'make a jar garden', s: ['put a layer of pebbles in a clear jar', 'add a layer of soil on top of the pebbles', 'plant a few small plants in the soil', 'mist the plants with water and close the lid'], end: 'Your tiny garden can now grow.' },
        { h: 'make buttered toast', s: ['put a slice of bread in the toaster', 'push the lever down', 'wait for the toast to pop up', 'spread butter on the warm toast'], end: 'Your toast is ready.' },
    ];
    const START = ['First', 'To begin'], MID = ['Next', 'Then', 'After that'], END = ['Finally', 'Last of all'];
    // Transitions for a 4-step paragraph: a start word, "Next", "Then" or "After that", and an end word.
    function stepWords(rng) { return [rng.pick(START), 'Next', rng.pick(['Then', 'After that']), rng.pick(END)]; }
    const lead = w => (w === 'Then' ? 'Then' : w + ',');   // "Then" usually takes no comma
    const withWords = (steps, words) => steps.map((x, i) => `${lead(words[i])} ${x}.`);

    // ── 5. Transitions that show how two ideas connect ──
    const REL_KIND = {
        However: 'shows a <b>difference</b>', 'On the other hand': 'shows a <b>difference</b>', 'In contrast': 'shows a <b>difference</b>', 'Even so': 'shows a <b>surprise or difference</b>',
        'As a result': 'shows a <b>result</b>', 'Because of this': 'shows a <b>result</b>', Therefore: 'shows a <b>result</b>',
        'For example': 'gives an <b>example</b>', 'For instance': 'gives an <b>example</b>', Also: '<b>adds</b> another idea', 'In addition': '<b>adds</b> another idea',
        Meanwhile: 'shows two things happening at the <b>same time</b>', Afterward: 'shows what happened <b>later</b>', 'At last': 'shows the <b>end of a wait</b>', Finally: 'shows the <b>end of a wait</b>',
    };
    const REL = [
        ['Penguins cannot fly. ___, they are excellent swimmers.', 'However', ['For example', 'As a result']],
        ['It rained all morning. ___, our soccer game was canceled.', 'As a result', ['For example', 'However']],
        ['Many animals sleep through the winter. ___, bears rest in dens for months.', 'For example', ['However', 'As a result']],
        ['Our class collected 200 cans for the food drive. ___, we raised $50 at our bake sale.', 'In addition', ['For example', 'As a result']],
        ['Mia studied her spelling words every night. ___, she got every word right on the test.', 'As a result', ['However', 'For example']],
        ['Cats often like to be alone. ___, most dogs want company all day long.', 'On the other hand', ['As a result', 'For example']],
        ['Some fruits grow on vines. ___, grapes and watermelons grow on vines.', 'For example', ['However', 'Meanwhile']],
        ['Dad put the lasagna in the oven. ___, I set the table.', 'Meanwhile', ['For example', 'However']],
        ['I forgot my umbrella. ___, I got soaked on the way home.', 'As a result', ['For example', 'In addition']],
        ['Riding a bike is great exercise. ___, bikes do not pollute the air.', 'Also', ['However', 'For example']],
        ['The movie was very long. ___, it was so exciting that the time flew by.', 'However', ['As a result', 'For example']],
        ['Our garden needs plenty of sunlight. ___, it needs water every day.', 'In addition', ['As a result', 'However']],
        ['Some dinosaurs ate only plants. ___, Triceratops munched on ferns and shrubs.', 'For example', ['However', 'As a result']],
        ['The bridge was closed for repairs. ___, we had to take a longer road.', 'Because of this', ['For example', 'However']],
        ['Owls hunt at night. ___, hawks hunt during the day.', 'In contrast', ['For example', 'As a result']],
        ['We hiked up the steep trail for three hours. ___, we reached the top.', 'At last', ['For example', 'However']],
        ['Ana brushed her teeth. ___, she climbed into bed.', 'Afterward', ['For example', 'However']],
        ['Plastic bags can hurt sea animals. ___, turtles sometimes mistake them for jellyfish.', 'For example', ['However', 'Meanwhile']],
        ['Kai practiced the piano every day. ___, he still felt nervous at the recital.', 'However', ['As a result', 'For example']],
        ['The store ran out of milk. ___, Mom bought orange juice instead.', 'As a result', ['For example', 'In addition']],
        ['Exercise makes your heart stronger. ___, it helps you sleep better at night.', 'Also', ['However', 'For example']],
        ['The baby was sleeping. ___, we whispered and tiptoed.', 'Because of this', ['However', 'For example']],
        ['Frogs can live in water and on land. ___, fish can live only in water.', 'On the other hand', ['For example', 'As a result']],
        ['Our team lost the first game. ___, we won the next three.', 'However', ['For example', 'Because of this']],
        ['Some insects help farmers. ___, ladybugs eat the aphids that damage crops.', 'For example', ['However', 'Meanwhile']],
        ['The cookie dough must chill for an hour. ___, you can wash the bowls.', 'Meanwhile', ['For example', 'However']],
        ['Sloths move very slowly. ___, cheetahs are the fastest land animals.', 'In contrast', ['As a result', 'For example']],
        ['My brother loves spicy food. ___, he puts hot sauce on his scrambled eggs.', 'For example', ['However', 'Meanwhile']],
        ['The library is calm and quiet. ___, it is a great place to study.', 'Therefore', ['However', 'For example']],
        ['Mom left work late. ___, she still made it to my game on time.', 'Even so', ['As a result', 'For example']],
        ['Our town has a big lake for swimming. ___, it has three parks with playgrounds.', 'Also', ['For example', 'However']],
        ['Snow covered every road in town. ___, school was closed for the day.', 'As a result', ['However', 'For example']],
        ['Bees make honey. ___, they help flowers make seeds by carrying pollen.', 'In addition', ['As a result', 'However']],
        ['The first pancake burned. ___, the rest came out golden brown.', 'However', ['For example', 'As a result']],
        ['Leo finished his homework. ___, he went outside to play.', 'Afterward', ['For example', 'However']],
        ['Some animals change color to hide. ___, an octopus can turn the same color as the rocks around it.', 'For example', ['However', 'As a result']],
        ['The puppy chewed my new shoe. ___, Dad put my shoes on a high shelf.', 'Because of this', ['For example', 'In addition']],
        ['Reading builds your vocabulary. ___, it lets you visit new places in your imagination.', 'Also', ['However', 'As a result']],
        ['The sun was shining brightly. ___, it was freezing cold outside.', 'However', ['As a result', 'For example']],
        ['We waited in line for an hour. ___, it was our turn to ride the roller coaster.', 'Finally', ['For example', 'However']],
        ['Tigers love to swim. ___, most house cats hate getting wet.', 'In contrast', ['For example', 'As a result']],
        ['The wind blew down our fence. ___, our dog ran into the neighbor’s yard.', 'As a result', ['For example', 'However']],
        ['Some birds cannot fly. ___, ostriches run instead of flying.', 'For example', ['However', 'Meanwhile']],
        ['Grandma planted tomatoes in the garden. ___, she planted beans and squash.', 'In addition', ['However', 'As a result']],
        ['The water in the pool was cold. ___, we jumped right in.', 'Even so', ['As a result', 'For example']],
        ['I put the cookies in the oven. ___, my brother washed the mixing bowls.', 'Meanwhile', ['For example', 'However']],
        ['Our team practiced every day for a month. ___, we won the championship.', 'As a result', ['However', 'For example']],
        ['Many sports need a ball. ___, soccer, tennis, and basketball all use one.', 'For example', ['However', 'As a result']],
        ['My sister loves scary movies. ___, I prefer funny ones.', 'On the other hand', ['For example', 'As a result']],
        ['Swimming is good exercise. ___, it is a great way to cool off on a hot day.', 'Also', ['However', 'For example']],
        ['The snow finally stopped falling. ___, we ran outside to build a snowman.', 'Afterward', ['For example', 'However']],
        ['We searched for my lost kitten for two days. ___, we found her asleep in the garage.', 'At last', ['For example', 'In addition']],
        ['Lemons taste sour. ___, strawberries taste sweet.', 'In contrast', ['As a result', 'For example']],
        ['Ravi forgot to water his plant for two weeks. ___, its leaves turned brown.', 'Because of this', ['However', 'For example']],
        ['Some animals sleep all day. ___, owls and bats rest until the sun goes down.', 'For example', ['However', 'As a result']],
        ['Recycling saves energy. ___, it keeps trash out of landfills.', 'In addition', ['However', 'For example']],
        ['The road to the beach was closed. ___, we went to the lake instead.', 'Therefore', ['For example', 'In addition']],
        ['Some plants eat insects. ___, the Venus flytrap snaps shut on flies.', 'For example', ['However', 'Meanwhile']],
        ['Dad was tired after work. ___, he still played catch with me.', 'However', ['As a result', 'For example']],
        ['The baby birds were hungry. ___, their mother flew off to find worms.', 'Because of this', ['However', 'For example']],
        ['Mom read the newspaper. ___, Dad fed the baby.', 'Meanwhile', ['As a result', 'For example']],
        ['Leo finished his science project early. ___, he helped his friends with theirs.', 'Afterward', ['However', 'For example']],
        ['Our town has a great library. ___, it has a swimming pool and a skate park.', 'In addition', ['However', 'For example']],
        ['Hummingbirds are tiny. ___, some fly hundreds of miles without stopping.', 'However', ['As a result', 'For example']],
        ['The museum was too crowded. ___, we decided to come back another day.', 'Therefore', ['However', 'For example']],
        ['Many fruits grow on trees. ___, apples, peaches, and cherries grow on branches.', 'For instance', ['However', 'Meanwhile']],
        ['Sam wanted to play outside. ___, his homework was not done yet.', 'However', ['For example', 'As a result']],
        ['We practiced our play for weeks. ___, opening night arrived.', 'At last', ['For example', 'However']],
        ['Some people like to read paper books. ___, others prefer to read on a tablet.', 'On the other hand', ['For example', 'As a result']],
        ['Our car would not start this morning. ___, we were late for school.', 'As a result', ['For example', 'In addition']],
        ['Bees are important to farmers. ___, they carry the pollen that helps apple trees make fruit.', 'For example', ['However', 'Meanwhile']],
        ['It was pouring rain. ___, the fans stayed until the end of the game.', 'Even so', ['As a result', 'For example']],
        ['My brother is older than me. ___, I am taller than he is.', 'However', ['As a result', 'For example']],
        ['The kids raked the leaves into a big pile. ___, they jumped into it.', 'Afterward', ['However', 'For example']],
        ['The power went out during the storm. ___, we lit candles and told stories.', 'Because of this', ['However', 'For example']],
    ];

    // ── 6. Paragraphs that use space order or order of importance ──
    const ORDERED = [
        { k: 1, p: 'My treehouse is cozy from bottom to top. At the bottom, a rope ladder hangs down to the grass. Halfway up, a little platform holds a bucket on a pulley. At the very top, a roof of old boards keeps out the rain.' },
        { k: 1, p: 'When you walk into our classroom, the first thing you see is a rug with a map of the world. Beyond the rug, our desks sit in four neat rows. At the back of the room, a fish tank bubbles beside the bookshelf.' },
        { k: 1, p: 'Our kitchen table tells the story of breakfast. On the left side, there is a bowl of cereal with a spoon sticking out. In the middle, a jug of orange juice sits next to the butter dish. On the right, my sister’s toast is half eaten.' },
        { k: 1, p: 'The lighthouse rises from the rocks like a candle. At its base, waves crash against gray stones. Its tall middle is painted with red and white stripes. At the top, a glass room holds a giant lamp.' },
        { k: 1, p: 'From head to toe, the knight was ready for the tournament. A shiny helmet covered his head. A heavy chain-mail shirt hung over his chest and arms. Below that, metal boots clanked on his feet.' },
        { k: 1, p: 'From the top of the hill, I could see the whole valley. Right below me, cows grazed in a green pasture. Farther away, a river curled past a red barn. In the distance, blue mountains touched the sky.' },
        { k: 1, p: 'Our fish tank is a little underwater world. Colorful gravel covers the bottom. Just above it, a castle with a tiny door sits among swaying plants. Near the surface, two goldfish nibble flakes of food.' },
        { k: 1, p: 'My backyard is my favorite place. On the left, Mom’s vegetable garden is full of tomatoes. In the center, a big oak tree holds my tire swing. On the right, my dog Biscuit naps in his doghouse.' },
        { k: 1, p: 'Our school stage was ready for the play. On the left side stood a cardboard castle. In the center, a painted moon hung from a string. On the right side, a paper dragon waited for its big scene.' },
        { k: 1, p: 'The giant sandwich was built in layers. On the bottom was a slice of wheat bread. On top of that came turkey, cheese, and lettuce. A second slice of bread with a toothpick sat on the very top.' },
        { k: 1, p: 'As you enter the zoo, the gift shop is right beside the gate. Straight ahead, flamingos stand in a pink crowd around a pond. Past the pond, a path leads up the hill to the elephant barn.' },
        { k: 1, p: 'My little brother’s snowman was a masterpiece. Its bottom ball was as big as a beach ball. The middle ball had three pebble buttons and two stick arms. On top, the head wore Dad’s old hat and a carrot nose.' },
        { k: 2, p: 'Our school should start a garden. One reason is that it would make the schoolyard prettier. Another reason is that we could learn about plants in science class. The most important reason is that we could grow fresh vegetables for our cafeteria.' },
        { k: 2, p: 'Everyone should wear a helmet when riding a bike. A brightly colored helmet helps drivers see you. It also shows younger kids how to be safe. Most important of all, a helmet protects your brain if you fall.' },
        { k: 2, p: 'Our family should adopt a dog. A dog would be fun to play with in the yard. A dog would also get us walking outside more. The biggest reason is that a shelter dog needs a loving home.' },
        { k: 2, p: 'Kids should learn to swim. Swimming is a fun way to spend a summer day. It is also great exercise for the whole body. Above all, knowing how to swim could save your life.' },
        { k: 2, p: 'Our town needs a new park. Families need a place for picnics. Kids need a safe place to play away from busy streets. The most important reason is that a park would bring our whole neighborhood together.' },
        { k: 2, p: 'You should read every day. Reading is a great way to relax. It also teaches you new words. Best of all, books let you travel anywhere in your imagination.' },
        { k: 2, p: 'Our class should visit the science museum for our field trip. The museum has a great gift shop. It also has a planetarium with amazing star shows. Most importantly, its hands-on exhibits connect to what we are learning this year.' },
        { k: 2, p: 'Recess should be longer. A longer recess would give kids more time to finish their games. It would also help kids make new friends. The strongest reason is that kids pay better attention after they have had time to move.' },
        { k: 2, p: 'Everyone should eat breakfast. A good breakfast tastes delicious. It also keeps your stomach from growling in class. Most of all, it gives your brain the energy it needs to learn.' },
        { k: 2, p: 'The library should stay open on Saturdays. Some kids like to read in the quiet reading room. Others need the computers for homework. The biggest reason is that many parents work on weekdays and can only bring their kids on weekends.' },
        { k: 2, p: 'People should recycle. Recycling bins come in bright colors that are easy to spot. Recycling also saves energy. The most important reason is that it keeps tons of trash out of our oceans and land.' },
        { k: 2, p: 'Our soccer team should have an extra practice each week. We could try out new plays. We would get to know each other better. Even more important, we would improve our passing before the big tournament.' },
    ];
    const ORDER_CLUE = {
        0: 'It tells steps in the order they happen, with time words like first, next and finally.',
        1: 'It describes where things are, moving in one direction (left to right, bottom to top, or near to far).',
        2: 'It gives reasons and saves the most important one for last.',
    };

    // ── 7. Writing tasks ──
    const TIME_ORG = `<table class="la-organizer"><tr><th style="width:24%">First</th><td></td></tr><tr><th>Next</th><td></td></tr><tr><th>Then</th><td></td></tr><tr><th>After that</th><td></td></tr><tr><th>Finally</th><td></td></tr></table>`;
    const SPACE_ORG = `<table class="la-organizer"><tr><th>Near / left / bottom</th><th>Middle</th><th>Far / right / top</th></tr><tr><td></td><td></td><td></td></tr></table>`;
    const IMP_ORG = `<table class="la-organizer"><tr><th style="width:30%">My opinion (topic sentence)</th><td></td></tr><tr><th>Good reason</th><td></td></tr><tr><th>Better reason</th><td></td></tr><tr><th>Best reason (save for last!)</th><td></td></tr><tr><th>Closing sentence</th><td></td></tr></table>`;
    const WRITE = [
        { p: 'Tell what happened on a busy morning. Use <b>time order</b> and at least <b>four different</b> time-order words.', org: TIME_ORG, c: ['My events are in the order they happened.', 'I used at least four different time-order words.'],
            s: 'Last Monday was the busiest morning of my life. First, my alarm clock didn’t ring, so I woke up twenty minutes late. As soon as I jumped out of bed, I tripped over my backpack. After that, I gulped down a bowl of cereal while Mom searched for my other shoe. Then the bus pulled up just as I was tying my laces. Finally, I slid into my seat, out of breath but on time.' },
        { p: 'Describe your bedroom (or a room you know well) using <b>space order</b>. Start at the door and move around the room.', org: SPACE_ORG, c: ['I started at the door and moved around the room in one direction.', 'I used space words (next to, to the left, across from…).'],
            s: 'My bedroom is small, but every corner has a job. Right next to the door, a hook holds my backpack and jacket. To the left, my bed sits under a window with yellow curtains. Across from the bed, a bookshelf is crammed with comics and mysteries. In the far corner, my desk holds a lamp and a jar of colored pencils. Everything I need is just a few steps away.' },
        { p: 'Persuade your family to take a trip to a place you choose. Use <b>order of importance</b>: save your strongest reason for last.', org: IMP_ORG, c: ['My strongest reason comes last.', 'I used importance transitions (another reason, most important…).'],
            s: 'Our family should spend a weekend at Lake Pine this summer. First of all, the cabins there are cheap to rent. Another reason is that the lake has a sandy beach where we can swim and fish. The most important reason is that Grandma lives only ten minutes away, and we have not visited her in a year. For all these reasons, Lake Pine is the perfect place for our trip.' },
        { p: 'Explain how to make your favorite snack. Use <b>time order</b> and transition words.', org: TIME_ORG, c: ['My steps are in the order they happen.', 'I used time-order transitions (first, next, then, finally…).'],
            s: 'Making ants on a log is quick and easy. First, wash three stalks of celery and cut them in half. Next, spread peanut butter into the hollow part of each piece. Then press a row of raisins into the peanut butter so they look like ants. Finally, put the logs on a plate and share them with a friend. In just five minutes, you will have a crunchy, sweet snack.' },
        { p: 'Describe a playground or park from the gate to the far end. Use <b>space order</b> words.', org: SPACE_ORG, c: ['I moved from the gate to the far end in one direction.', 'I used space words (inside, straight ahead, beyond…).'],
            s: 'Lincoln Park is packed with things to do. Just inside the gate, a water fountain stands beside a row of benches. Straight ahead, a twisty red slide rises from the sandbox. Beyond the slide, six swings creak back and forth. At the far end, a tall climbing wall stands next to the basketball court. From one end to the other, the park is full of action.' },
        { p: 'Convince your principal that your school needs a new club. Put your reasons in <b>order of importance</b>.', org: IMP_ORG, c: ['My reasons are in order of importance, with the strongest one last.'],
            s: 'Our school needs a chess club. One reason is that chess is a fun way to spend a rainy recess. Another reason is that students from different grades could play together and become friends. Most important, chess teaches kids to plan ahead and think carefully, which helps in every subject. A chess club would be a smart move for our school.' },
        { p: 'Write about a day at a fair, a beach, or a park from morning until evening. Use <b>time order</b>.', org: TIME_ORG, c: ['My events go in order from morning to evening.', 'I used time words (in the morning, at noon, later…).'],
            s: 'Our day at the county fair was packed with adventures. In the morning, we visited the barn and petted a fuzzy lamb. At noon, we shared a giant corn dog and lemonade. After lunch, my brother and I rode the Ferris wheel three times in a row. Later, we watched a pig race and cheered for the spotted one. By evening, we were sticky, sunburned, and very happy.' },
        { p: 'Describe a tree, a building, or a snowman from <b>bottom to top</b>.', org: SPACE_ORG, c: ['I described it from bottom to top without jumping around.', 'I used space words (at the bottom, above, at the very top…).'],
            s: 'The old oak tree in our yard is like a tall apartment building. At the bottom, its thick roots twist above the ground like snakes. Above the roots, the wide trunk is covered in rough gray bark. Halfway up, a squirrel has built a messy nest of leaves. At the very top, the thinnest branches sway in the wind.' },
        { p: 'Give three reasons why kids should have a pet. Go from the least important reason to the most important.', org: IMP_ORG, c: ['My reasons go from least to most important.', 'I used importance transitions (another reason, the biggest reason…).'],
            s: 'Every kid should have a pet. To start with, pets are fun to play with after school. Another reason is that a pet teaches you to be responsible, because it needs food and water every day. The biggest reason is that a pet is a loyal friend who loves you even on your worst day. That is why I think every kid should have a pet.' },
        { p: 'Explain how to get ready for school in the morning. Use at least <b>four</b> transition words.', org: TIME_ORG, c: ['My steps are in order.', 'I used at least four different transition words.'],
            s: 'Getting ready for school takes a plan. First, I get dressed in the clothes I laid out the night before. Next, I eat breakfast and wash my bowl. After that, I brush my teeth and comb my hair. Then I check that my homework is in my backpack. Finally, I put on my shoes and head out the door before the bus comes.' },
        { p: 'Explain how to care for a class pet or a plant. Use <b>time order</b> and at least <b>four</b> different transition words.', org: TIME_ORG, c: ['My steps are in the order they happen.', 'I used at least four different transition words.'],
            s: 'Taking care of our class goldfish is easy if you follow the steps. First, check that the water is clear. Next, sprinkle a small pinch of food on top of the water. After that, watch to make sure Bubbles eats it all. Finally, wash your hands and write your name on the feeding chart. When everyone follows these steps, Bubbles stays healthy.' },
        { p: 'Describe a place at your school (the cafeteria, the gym or the library) using <b>space order</b>. Pick one direction and stick to it.', org: SPACE_ORG, c: ['I moved in one direction (door to back, left to right, or near to far).', 'I used at least three space words (beside, to the left, along the back wall…).'],
            s: 'Our school library is a map of reading adventures. Just inside the door, the front desk holds a stack of new books. To the left, picture books fill low shelves beside a bright rug. In the middle of the room, four round tables wait for readers. Along the back wall, tall shelves hold chapter books and books about science. Every corner of the library has something to explore.' },
        { p: 'Persuade your family to start a new tradition, like a game night. Give three reasons and save the <b>most important</b> one for last.', org: IMP_ORG, c: ['My reasons go from good to best, with the strongest reason last.', 'I used importance transitions (another reason, most important…).'],
            s: 'Our family should start a weekly game night. For one thing, board games cost less than going to the movies. Another reason is that playing games helps my little brother practice counting and reading. The most important reason is that game night would give us time to laugh together without any screens. For all these reasons, Friday should be family game night.' },
    ];

    const UNITY_HINT = 'Read the topic sentence and find its main idea. For each detail, ask: “Does this tell about THAT idea, or just about the same general subject?”';

    LA.register({
        course: 'writing',
        id: 6,
        goals: [
            '<b>Stay on topic</b>: find and cut a sentence that does not support the main idea.',
            'Choose the best order for your details: <b>time</b>, <b>space</b> or <b>importance</b>.',
            'Use <b>transition words</b> that match the order: <i>first, next, finally</i>; <i>above, beside, to the left</i>; <i>most important</i>.',
            'Pick the transition that shows how two ideas connect: <i>however, for example, as a result, also, meanwhile</i>.',
        ],
        reminder: 'Every sentence must fit the topic sentence. Time order → first, next, then, finally. Space order → left to right, top to bottom, near to far. Importance → save the strongest reason for last.',
        tutorial: [
            {
                h: 'Stick to the topic',
                html: `<p>Every sentence in a paragraph must tell about the <b>main idea</b> in the topic sentence. A sentence that
                    wanders off is like a puzzle piece from a different box: it might be the right color, but it does not fit.</p>
                    <div class="la-model"><p style="text-indent:2em"><b>Bats are helpful animals.</b> They eat thousands of mosquitoes every night.
                    Some bats carry pollen from flower to flower. <s>Bats sleep hanging upside down.</s> Fruit bats spread seeds that grow into new trees.</p></div>
                    <p>The crossed-out sentence is about bats — but it does not show that bats are <b>helpful</b>. It does not belong.</p>
                    <div class="la-warn"><b>The tricky part:</b> the sentence that does not belong is usually about the <b>same general subject</b>.
                    Don’t just ask “Is it about bats?” Ask “Does it tell about the <b>main idea</b> — that bats are helpful?”</div>`,
            },
            {
                h: 'How to find the sentence that does not belong',
                html: `<ol><li>Read the topic sentence. Underline the <b>subject</b> and <b>what it says about the subject</b>.</li>
                    <li>Read each detail and ask: <i>Does this tell more about that exact idea?</i></li>
                    <li>Cross out the one that does not.</li></ol>
                    <table><tr><th>Topic: <u>Penguins</u> are <u>built for life in cold water</u>.</th><th>Belongs?</th></tr>
                    <tr><td>Thick feathers trap warm air next to their skin.</td><td>✅ keeps them warm</td></tr>
                    <tr><td>A layer of fat keeps them warm.</td><td>✅ keeps them warm</td></tr>
                    <tr><td>Their wings work like flippers in the water.</td><td>✅ helps in water</td></tr>
                    <tr><td>Penguins waddle in a funny way when they walk.</td><td>❌ about penguins, but not about cold water</td></tr></table>
                    <div class="la-tip">When you revise your own writing, read each sentence and point back at your topic sentence. If you can’t connect them, cut it!</div>`,
            },
            {
                h: 'Three ways to put details in order',
                html: `<p>Once every sentence belongs, put them in an order that makes sense. Pick the order that fits your <b>writing job</b>.</p>
                    <table><tr><th>Order</th><th>Use it when you…</th><th>Signal words</th></tr>
                    <tr><td>⏰ <b>Time order</b></td><td>tell a story or explain steps (how-to)</td><td>first, next, then, after that, later, finally</td></tr>
                    <tr><td>🗺️ <b>Space order</b></td><td>describe a place or a thing</td><td>to the left, beside, above, below, in the distance</td></tr>
                    <tr><td>⭐ <b>Order of importance</b></td><td>give reasons to persuade</td><td>another reason, even more important, most important of all</td></tr></table>
                    <div class="la-key">Story or steps → <b>time</b>. A place or thing → <b>space</b>. Reasons → <b>importance</b>.</div>`,
            },
            {
                h: 'Time order and time-order words',
                html: `<p>In <b>time order</b>, events and steps go in the order they happen. Time-order words are like road signs that
                    tell the reader where they are.</p>
                    <div class="la-chips"><span>First</span><span>To begin</span><span>Next</span><span>Then</span><span>After that</span><span>Later</span><span>Meanwhile</span><span>As soon as</span><span>The next morning</span><span>Finally</span><span>Last of all</span></div>
                    <div class="la-model"><p style="text-indent:2em">Making lemonade is easy. <b>First</b>, squeeze the juice from four lemons. <b>Next</b>, pour the juice into a pitcher.
                    <b>Then</b> stir in sugar and cold water. <b>Finally</b>, add ice and pour yourself a glass.</p></div>
                    <div class="la-warn"><b>Common mistake:</b> “Then… then… then… then.” Using the same word over and over is boring.
                    Mix it up: <i>next, after that, as soon as, later</i>.</div>
                    <div class="la-tip"><i>Meanwhile</i> means “at the same time.” “The cake baked. <b>Meanwhile</b>, we made the frosting.”</div>`,
            },
            {
                h: 'Space order: take the reader on a tour',
                html: `<p>In <b>space order</b>, you describe things in the order a camera would see them as it moves in <b>one direction</b>:</p>
                    <div class="la-cols"><div><h4>↔️</h4><p>left to right</p></div><div><h4>↕️</h4><p>top to bottom or bottom to top</p></div><div><h4>🔭</h4><p>near to far</p></div><div><h4>🚪</h4><p>door to back wall</p></div></div>
                    <div class="la-chips"><span>above</span><span>below</span><span>beside</span><span>next to</span><span>behind</span><span>in front of</span><span>to the left</span><span>across from</span><span>in the distance</span></div>
                    <div class="la-model"><p style="text-indent:2em">From the top of the hill, I could see the whole valley. <b>Right below me</b>, cows grazed in a green pasture.
                    <b>Farther away</b>, a river curled past a red barn. <b>In the distance</b>, blue mountains touched the sky.</p></div>
                    <div class="la-warn">Don’t jump around (“the rug… the ceiling… the doorknob… the lamp”). Pick one direction and stick with it.</div>
                    <div class="la-tip"><b>Next</b> is a time word, but <b>next to</b> is a space word!</div>`,
            },
            {
                h: 'Order of importance: save the best for last',
                html: `<p>When you give <b>reasons</b>, put them in <b>order of importance</b>. Most writers start with a good reason and
                    save the <b>strongest</b> reason for last, so it is the one the reader remembers.</p>
                    <div class="la-model"><p style="text-indent:2em">Kids should learn to swim. Swimming is a fun way to spend a summer day. It is <b>also</b> great exercise for the whole body.
                    <b>Above all</b>, knowing how to swim could save your life.</p></div>
                    <div class="la-chips"><span>One reason</span><span>Another reason</span><span>Even more important</span><span>The biggest reason</span><span>Most important of all</span><span>Above all</span><span>Best of all</span></div>
                    <div class="la-tip"><i>Above all</i> sounds like a space word, but it means “most important of all.”</div>`,
            },
            {
                h: 'Transitions that show how ideas connect',
                html: `<p>Some transitions do not show order. They show <b>how two ideas are connected</b>. Choose the one that fits the connection.</p>
                    <table><tr><th>Connection</th><th>Transitions</th><th>Example</th></tr>
                    <tr><td>Adding another idea</td><td>also, in addition</td><td>Bikes are good exercise. <b>Also</b>, they don’t pollute.</td></tr>
                    <tr><td>Giving an example</td><td>for example, for instance</td><td>Some fruits grow on vines. <b>For example</b>, grapes do.</td></tr>
                    <tr><td>Showing a difference</td><td>however, on the other hand, in contrast</td><td>Penguins can’t fly. <b>However</b>, they swim well.</td></tr>
                    <tr><td>Showing a result</td><td>as a result, because of this, therefore</td><td>It snowed all night. <b>As a result</b>, school was closed.</td></tr>
                    <tr><td>Same time</td><td>meanwhile</td><td>Dad cooked. <b>Meanwhile</b>, I set the table.</td></tr></table>
                    <div class="la-warn"><b>Common mistake:</b> using <i>however</i> when there is no difference. “I like apples. <s>However</s>, I like pears.”
                    ✗ The second idea just adds, so use <i>also</i>.</div>
                    <div class="la-tip"><b>Linking paragraphs</b> (grades 5–6): end one paragraph with a sentence that points ahead, and start the next one with a
                    transition that points back: “<b>Besides</b> keeping you safe, swimming is also great exercise.”</div>`,
            },
            {
                h: 'Putting it together: revise for focus and order',
                html: `<ol><li><b>Check the topic.</b> Underline the main idea of your topic sentence.</li>
                    <li><b>Cut</b> any sentence that does not tell about that main idea.</li>
                    <li><b>Choose the order</b>: time (steps, stories), space (places, things), or importance (reasons).</li>
                    <li><b>Move</b> sentences so they follow that order.</li>
                    <li><b>Add transitions</b> that match the order — and don’t use the same one every time.</li></ol>
                    <div class="la-key"><b>Checklist:</b> ☐ every sentence fits the topic &nbsp; ☐ one clear order &nbsp; ☐ at least three different transitions &nbsp;
                    ☐ transitions match the connection (however = difference, as a result = result, for example = example)</div>`,
            },
        ],
        summary: [
            { topic: 'Stay on topic', points: ['Every sentence supports the main idea', 'The odd one out is often about the same subject but a different idea', 'Ask: does it tell about THIS main idea?'] },
            { topic: 'Choose an order', points: ['Time: stories and steps', 'Space: places and things, in one direction', 'Importance: reasons, strongest last'] },
            { topic: 'Order words', points: ['Time: first, next, then, after that, finally', 'Space: above, beside, to the left, in the distance', 'Importance: another reason, above all, most important'] },
            { topic: 'Connecting words', points: ['also / in addition = add', 'for example = example', 'however = difference; as a result = result; meanwhile = same time'] },
        ],
        examples: [
            {
                title: 'Which sentence does not belong?', q: 'Topic: “Elephants have amazing trunks.” (A) They pick up food with their trunks. (B) Elephants have huge, flapping ears. (C) They suck up water and squirt it into their mouths.',
                steps: ['Main idea: elephants’ <b>trunks</b> are amazing.', 'A and C both tell what trunks can do.', 'B is about elephants, but it is about their ears, not their trunks.'],
                answer: '<b>B</b> does not belong.',
            },
            {
                title: 'Which order fits?', q: 'You are writing: “Describe your classroom from the front to the back.” Which order should you use?',
                steps: ['Ask: is it a story or steps? A place? Reasons?', 'A classroom is a <b>place</b>, and “front to back” is a direction.', 'Places are described in space order.'],
                answer: '<b>space order</b>',
            },
            {
                title: 'Sort the transition', q: 'What kind of order does <i>in the distance</i> show?',
                steps: ['Does it tell <b>when</b>, <b>where</b>, or <b>how important</b>?', '“In the distance” tells <b>where</b> something is: far away.', 'Where-words show space order.'],
                answer: '<b>space order</b>',
            },
            {
                title: 'Fill in the time-order word', q: '“First, crack two eggs into a bowl. ___, whisk them with a fork. Then pour them into a hot pan. Finally, stir until fluffy.” (Next / Finally / First)',
                steps: ['The blank is the <b>second</b> step.', '<i>First</i> is already used, and <i>Finally</i> is for the last step.', '<i>Next</i> fits a middle step.'],
                answer: '<b>Next</b>',
            },
            {
                title: 'Choose the connecting word', q: '“It rained all morning. ___, our soccer game was canceled.” (However / As a result / For example)',
                steps: ['How are the two ideas connected? The rain <b>caused</b> the cancellation.', 'That is a cause and a <b>result</b>.', '<i>However</i> shows a difference and <i>For example</i> gives an example, so they don’t fit.'],
                answer: '<b>As a result</b>',
            },
            {
                title: 'Put the steps in order', q: 'How to make hot cocoa: (A) Pour the cocoa into a mug. (B) Heat a cup of milk in a pan. (C) Drop marshmallows on top. (D) Stir in two spoonfuls of cocoa mix.',
                steps: ['What must happen first? You need hot milk: <b>B</b>.', 'Then the mix goes into the milk: <b>D</b>. Then it goes in the mug: <b>A</b>.', 'Marshmallows go on top last: <b>C</b>.'],
                answer: '<b>B, D, A, C</b>',
            },
        ],
        practice: [
            {
                id: 'odd-one-out', name: 'Which sentence does not belong?', level: 1,
                directions: 'Read the topic sentence. Circle the letter of the detail that does NOT belong.',
                gen(rng) {
                    const u = pickFresh(rng, 'U', U);
                    const good = rng.sample(u.good, 3);
                    return {
                        q: `Topic sentence: <b>“${u.t}”</b> Which detail does <b>not</b> belong?`,
                        ans: LA.mc(rng, u.bad, good),
                        hint: UNITY_HINT,
                        sol: `“${u.bad}” is about the same general subject, but it does not tell about the main idea: “${u.t}”`,
                    };
                },
            },
            {
                id: 'which-order', name: 'Choose the order', level: 1,
                directions: 'Which order would work best for each writing job? Circle the letter.',
                gen(rng) {
                    const [task, k] = pickFresh(rng, 'tasks', TASKS);
                    return {
                        q: `Writing job: <i>${task}</i> Which order fits best?`,
                        ans: LA.mc(null, ORDERS[k], ORDERS, { keepOrder: true, inline: true }),
                        hint: 'Story or steps → time. Describing a place or thing → space. Giving reasons → importance.',
                        sol: ['This job tells events or steps as they happen, so use <b>time order</b>.', 'This job describes a place or thing in one direction, so use <b>space order</b>.', 'This job gives reasons, so use <b>order of importance</b> and save the strongest reason for last.'][k],
                    };
                },
            },
            {
                id: 'transition-type', name: 'Sort the transition', level: 1,
                directions: 'What kind of order does each transition show? Circle the letter.',
                gen(rng) {
                    const t = pickFresh(rng, 'trans', TRANS_ITEMS);
                    const note = t.w === 'next to' ? ' (Careful: <i>next</i> alone is a time word, but <i>next to</i> tells where.)' : t.w === 'above all' ? ' (Careful: <i>above all</i> does not mean “higher up.” It means “most important of all.”)' : '';
                    return {
                        q: `What kind of order does <b>${t.w}</b> show?`,
                        ans: LA.mc(null, ORDERS[t.k], ORDERS, { keepOrder: true, inline: true }),
                        hint: 'Does it tell WHEN something happens, WHERE something is, or HOW IMPORTANT a reason is?',
                        sol: TRANS_WHY[t.k] + note,
                    };
                },
            },
            {
                id: 'fill-transition', name: 'Fill in the time-order word', level: 2,
                directions: 'Choose the time-order word that fits the blank. Circle the letter.',
                gen(rng) {
                    const p = pickFresh(rng, 'S', S);
                    const words = stepWords(rng);
                    const k = rng.int(0, 3);
                    const right = words[k];
                    const wrong = k === 0 ? [rng.pick(MID), rng.pick(END)] : k === 3 ? START.slice() : [rng.pick(START), rng.pick(END)];
                    const lines = withWords(p.s, words).map((x, i) => (i === k ? LA.blank + x.slice(right.length) : x));
                    return {
                        q: `<i>How to ${p.h}:</i> ${lines.join(' ')}`,
                        ans: LA.mc(rng, right, wrong, { inline: true }),
                        hint: k === 0 ? 'The blank is the very first step.' : k === 3 ? 'The blank is the very last step.' : 'The blank is a middle step. Look at which words are already used before and after it.',
                        sol: k === 0 ? `The first step needs a beginning word: <b>${right}</b>.` : k === 3 ? `The last step needs an ending word: <b>${right}</b>. “${wrong.join('” and “')}” begin a list.` : `This is a middle step, so it needs a middle word like <b>${right}</b>. “${wrong[0]}” is for the first step and “${wrong[1]}” is for the last.`,
                    };
                },
            },
            {
                id: 'connect-ideas', name: 'Choose the connecting word', level: 2,
                directions: 'Choose the transition that shows how the two ideas are connected. Circle the letter.',
                gen(rng) {
                    const [s, r, w] = pickFresh(rng, 'rel', REL);
                    return {
                        q: s.replace('___', LA.blank),
                        ans: LA.mc(rng, r, w, { inline: true }),
                        hint: 'How is the second sentence connected to the first? Does it add, give an example, show a difference, show a result, or tell about time?',
                        sol: `<b>${r}</b> ${REL_KIND[r]}, and that is how these two ideas connect. ${w.map(x => `<i>${x}</i> ${REL_KIND[x] || ''}`).join('; ')}.`,
                    };
                },
            },
            {
                id: 'order-steps', name: 'Put the steps in order', level: 2,
                directions: 'Write the letters of the steps in the correct order, separated by commas.',
                gen(rng) {
                    const p = pickFresh(rng, 'S', S);
                    const shuffled = rng.shuffle([0, 1, 2, 3]);
                    // avoid handing out the steps already in order
                    if (shuffled.every((v, i) => v === i)) shuffled.reverse();
                    const order = [0, 1, 2, 3].map(i => LET[shuffled.indexOf(i)]);
                    return {
                        q: `<i>How to ${p.h}:</i><br>${shuffled.map((i, j) => `<b>${LET[j]}</b>. ${sent(p.s[i])}`).join('<br>')}`,
                        ans: LA.seq(order),
                        hint: 'Find the step that must happen before all the others. Then ask, “What has to happen next?”',
                        sol: `${order.join(', ')}: ${p.s.map(sent).join(' ')}`,
                    };
                },
            },
            {
                id: 'name-the-order', name: 'What order is it?', level: 2,
                directions: 'Read each paragraph. What kind of order does it use? Circle the letter.',
                gen(rng) {
                    let text, k;
                    if (rng.bool(0.34)) {
                        const p = pickFresh(rng, 'S', S);
                        text = `Here is how to ${p.h}. ` + withWords(p.s, stepWords(rng)).join(' ');
                        k = 0;
                    } else {
                        const o = pickFresh(rng, 'O', ORDERED);
                        text = o.p; k = o.k;
                    }
                    return {
                        q: `${para([text])}What kind of order does this paragraph use?`,
                        ans: LA.mc(null, ORDERS[k], ORDERS, { keepOrder: true, inline: true }),
                        hint: 'Look at the transition words. Do they tell when, where, or how important?',
                        sol: `<b>${cap(ORDERS[k])}.</b> ${ORDER_CLUE[k]}`,
                    };
                },
            },
            {
                id: 'cut-sentence', name: 'Cut the off-topic sentence', level: 3,
                directions: 'One sentence in each paragraph does not belong. Write its number.',
                gen(rng) {
                    const u = pickFresh(rng, 'U', U);
                    const good = rng.sample(u.good, 3);
                    const all = [u.t, ...good];
                    all.splice(rng.int(1, 4), 0, u.bad);
                    const n = all.indexOf(u.bad) + 1;
                    return {
                        q: para(all.map((x, i) => `<sup><b>${i + 1}</b></sup>${x}`)),
                        ans: LA.text(String(n), [String(n), ['one', 'two', 'three', 'four', 'five'][n - 1]]),
                        hint: UNITY_HINT,
                        sol: `Sentence <b>${n}</b> (“${u.bad}”) is about the same general subject, but it does not support the main idea of sentence 1.`,
                    };
                },
            },
            {
                id: 'unscramble', name: 'Unscramble the paragraph', level: 3,
                directions: 'Put the sentences in order to make a paragraph: topic sentence first, then the steps, then the closing sentence. Write the letters, separated by commas.',
                gen(rng) {
                    const p = pickFresh(rng, 'S', S);
                    // Only the first and last steps get transitions, so the middle steps must be ordered by thinking.
                    const words = [rng.pick(START), '', '', rng.pick(END)];
                    const sents = [`Here is how to ${p.h}.`, ...p.s.map((x, i) => (words[i] ? `${words[i]}, ${x}.` : sent(x))), p.end];
                    const shuffled = rng.shuffle([0, 1, 2, 3, 4, 5]);
                    if (shuffled.every((v, i) => v === i)) shuffled.reverse();
                    const order = [0, 1, 2, 3, 4, 5].map(i => LET[shuffled.indexOf(i)]);
                    return {
                        q: shuffled.map((i, j) => `<b>${LET[j]}</b>. ${sents[i]}`).join('<br>'),
                        ans: LA.seq(order),
                        hint: 'Find the topic sentence and the wrap-up sentence first. Then use the time-order words, and for the steps without one, ask: what has to happen before the next step can happen?',
                        sol: `${order.join(', ')}. Topic sentence, then the steps in the order they must happen (${p.s.map(x => x.split(' ').slice(0, 3).join(' ') + '…').join(' → ')}), then the closing sentence.`,
                    };
                },
            },
            {
                id: 'steps-to-paragraph', name: 'Turn steps into a paragraph', level: 3,
                directions: 'Rewrite the steps as a paragraph. Add a topic sentence and at least three different transition words.',
                gen(rng) {
                    const p = pickFresh(rng, 'S', S);
                    const words = stepWords(rng);
                    return {
                        q: `Steps for how to <b>${p.h}</b>:<br>${p.s.map((x, i) => `${i + 1}. ${cap(x)}`).join('<br>')}`,
                        ans: LA.open(para([`Here is how to ${p.h}.`, ...withWords(p.s, words), p.end]), ['I started with a topic sentence.', 'The steps are in the right order.', 'I used at least three DIFFERENT transition words.', 'I put a comma after transitions like First, Next and Finally.', 'I ended with a closing sentence.'], { lines: 6 }),
                        hint: 'Begin with “Here is how to…” or a sentence of your own. Then start each step with a different time-order word.',
                        sol: 'Answers will vary. The sample uses a topic sentence, four transitions in a row, and a closing sentence.',
                    };
                },
            },
            {
                id: 'order-writing', name: 'Writing task', level: 3,
                directions: 'Writing task. Plan your details in the chart, in order. Then write a paragraph with transition words.',
                gen(rng) {
                    const t = pickFresh(rng, 'write', WRITE);
                    return {
                        q: t.p,
                        ans: LA.open(para([t.s]), ['My topic sentence tells the main idea.', ...t.c, 'Every sentence fits the topic (nothing off topic).', 'I ended with a closing sentence.', 'Every sentence starts with a capital and ends with an end mark.'], { lines: 9, organizer: t.org }),
                        hint: 'Fill in the chart in order first. Then turn each box into a sentence that starts with a transition.',
                        sol: 'Answers will vary. Compare with the sample: one clear order, several different transitions, and no off-topic sentences.',
                    };
                },
            },
        ],
        assignment: [
            ['odd-one-out', 5], ['which-order', 5], ['transition-type', 5],
            ['fill-transition', 5], ['connect-ideas', 6], ['order-steps', 4], ['name-the-order', 4],
            ['cut-sentence', 4], ['unscramble', 3], ['steps-to-paragraph', 1], ['order-writing', 1],
        ],
    });
})();
