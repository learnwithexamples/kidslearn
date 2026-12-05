/* Reading · Step 2 · Main Idea & Supporting Details */
(function () {
    'use strict';

    // ── Shared helpers ──────────────────────────────────────────────────
    function body(parts) {
        let n = 0;
        return parts.map(x => typeof x === 'string' ? `<p><span class="pn">${++n}</span> ${x}</p>` : '').join('');
    }
    function item(rng, x) {
        const [t] = x;
        if (t === 'mc') { const [, q, a, w, hint, sol] = x; return { q, ans: LA.mc(rng, a, w), hint, sol }; }
        if (t === 'open') { const [, q, sample, check, hint, sol, lines] = x; return { q, ans: LA.open(sample, check, { lines: lines || 4 }), hint, sol }; }
        throw new Error('unknown item type ' + t);
    }
    const passageGen = bank => rng => {
        const p = rng.pick(bank);
        return { title: p.title, passage: body(p.parts), items: p.qs.map(x => item(rng, x)) };
    };
    const q = s => `“${s}”`;
    const MAIN_CHECK = ['My main idea is a complete sentence, not just a topic word.', 'It covers the whole paragraph — not just one detail.', 'It is not too broad: it is about this topic only.'];

    // ── Paragraph bank ──────────────────────────────────────────────────
    // [topic-sentence index (-1 = implied), sentences, main idea, too narrow, too broad, not in text, sentence that does not belong, best title, [weak titles]]
    const PARAS = [
        [0, ['Octopuses have many clever ways to stay safe.', 'They can change the color of their skin to match rocks and sand.', 'When an enemy gets close, an octopus can squirt a cloud of dark ink and jet away.', 'Because it has no bones, it can squeeze into cracks smaller than a coin.'], 'Octopuses have several ways to protect themselves.', 'Octopuses can squirt ink.', 'Many animals live in the ocean.', 'Octopuses are the smartest animals on Earth.', 'Some aquariums let visitors touch sea stars.', 'How Octopuses Stay Safe', ['Octopus Ink', 'Life Under the Sea']],
        [0, ['Riding a bike is great exercise.', 'Pedaling makes your leg muscles stronger.', 'A long ride makes your heart and lungs work hard, which keeps them healthy.', 'Biking even helps you improve your balance.'], 'Riding a bike is good for your body.', 'Biking makes leg muscles stronger.', 'There are many kinds of exercise.', 'Everyone should ride a bike to school.', 'My cousin’s new bike is bright red.', 'Pedal Your Way to Health', ['Strong Legs', 'All About Sports']],
        [3, ['Camels can walk for days across hot sand without drinking.', 'Their wide, flat feet keep them from sinking into the sand.', 'Long eyelashes protect their eyes from blowing dust.', 'Camels are built for life in the desert.'], 'Camels have body parts that help them live in the desert.', 'Camels have long eyelashes.', 'Deserts are hot and dry places.', 'Camels carry people in every country.', 'Polar bears have thick fur to stay warm.', 'Made for the Desert', ['Camel Eyelashes', 'Hot Places']],
        [0, ['Benjamin Franklin was a busy inventor.', 'He invented a stove that heated rooms better and used less wood.', 'He made glasses with two kinds of lenses so people could see both near and far.', 'He also invented the lightning rod, which protects buildings during storms.'], 'Benjamin Franklin invented many useful things.', 'Franklin invented a better stove.', 'Many people have invented things.', 'Franklin was the first president of the United States.', 'Thomas Edison made a long-lasting light bulb.', 'Franklin the Inventor', ['Lightning Storms', 'Famous Americans']],
        [0, ['Our school lunchroom found smart ways to waste less food.', 'Students now put unopened milk and fruit on a share table for others to take.', 'Food scraps go into a compost bin for the school garden.', 'Kids can also ask for smaller servings if they are not very hungry.'], 'Our school lunchroom has ways to waste less food.', 'There is a share table for unopened food.', 'Schools have many rules.', 'The lunchroom serves pizza every Friday.', 'The gym has a new climbing wall.', 'Less Waste at Lunch', ['The Share Table', 'A Day at School']],
        [3, ['A hummingbird’s heart can beat more than 1,000 times a minute.', 'Its wings flap so fast that they make a humming sound.', 'It must eat every few minutes to keep up its energy.', 'Everything about a hummingbird happens at top speed.'], 'Hummingbirds do everything very fast.', 'A hummingbird’s wings make a humming sound.', 'Birds are interesting animals.', 'Hummingbirds fly south every winter.', 'Owls hunt quietly at night.', 'A Bird in a Hurry', ['Humming Wings', 'Backyard Birds']],
        [0, ['Soccer is played all over the world.', 'More than 200 countries have national soccer teams.', 'In many places, children play in streets and fields with nothing but a ball.', 'The World Cup is watched by billions of fans.'], 'Soccer is popular around the world.', 'Soccer has a World Cup.', 'People enjoy many different sports.', 'Soccer is the oldest sport ever played.', 'Basketball was invented in 1891.', 'The World’s Game', ['Street Soccer', 'Fun and Games']],
        [0, ['Trees give us much more than shade.', 'Their roots hold soil in place so rain does not wash it away.', 'Their leaves take in carbon dioxide and give off the oxygen we breathe.', 'Birds, squirrels, and insects make their homes in tree branches and bark.'], 'Trees are helpful in many ways.', 'Trees give off oxygen.', 'Plants grow all over the world.', 'Trees should never be cut down.', 'Cactus plants store water in their stems.', 'The Gifts of Trees', ['Tree Roots', 'Nature Walks']],
        [3, ['Before refrigerators, people kept food cold with blocks of ice.', 'Workers cut ice from frozen lakes in winter and stored it in sawdust.', 'An iceman delivered fresh ice to homes by horse and wagon.', 'Keeping food cold was a lot of work in the old days.'], 'Long ago, it took a lot of work to keep food cold.', 'An iceman delivered ice by wagon.', 'Life was different long ago.', 'Refrigerators were invented in 1950.', 'Horses can sleep standing up.', 'Before the Refrigerator', ['The Iceman’s Horse', 'Kitchens']],
        [0, ['Dolphins talk to each other in many ways.', 'They make clicks, whistles, and squeaks.', 'Each dolphin has its own special whistle that works like a name.', 'Dolphins also slap their tails on the water to send messages.'], 'Dolphins have many ways to communicate.', 'Each dolphin has a special whistle.', 'Ocean animals make many sounds.', 'Dolphins can understand human words.', 'Sharks have several rows of teeth.', 'Dolphin Talk', ['Tail Slaps', 'Animals of the Sea']],
        [0, ['Daily life on the space station is very different from life on Earth.', 'Astronauts sleep in sleeping bags tied to the wall so they do not float away.', 'They drink through straws from sealed pouches.', 'Even washing their hair takes a special no-rinse shampoo.'], 'Living on the space station is very different from living on Earth.', 'Astronauts sleep in sleeping bags.', 'Space is very big.', 'Astronauts stay on the space station for ten years.', 'The sun is a star.', 'Home in Space', ['Space Shampoo', 'The Solar System']],
        [3, ['Guide dogs lead their owners safely around poles, holes, and other obstacles.', 'They stop at curbs and stairs.', 'They are trained to ignore distractions like squirrels and dropped food.', 'A guide dog helps a person who is blind travel safely on their own.'], 'Guide dogs help people who are blind get around safely.', 'Guide dogs stop at curbs.', 'Dogs make good pets.', 'Any dog can become a guide dog.', 'Some cats like to sleep in boxes.', 'A Helper on Four Legs', ['Stopping at Curbs', 'All About Dogs']],
        [0, ['A rainbow forms when sunlight and raindrops meet.', 'Sunlight looks white, but it is really made of many colors.', 'When light passes through a raindrop, it bends and splits into those colors.', 'That is why rainbows often appear when the sun comes out during or after rain.'], 'Rainbows form when sunlight passes through raindrops.', 'Sunlight is made of many colors.', 'Weather changes every day.', 'Rainbows only appear in the morning.', 'Snowflakes have six sides.', 'How a Rainbow Forms', ['White Light', 'Rainy Days']],
        [0, ['Ants are amazing at carrying things.', 'Some ants can lift objects many times heavier than their own bodies.', 'They haul leaves, seeds, and crumbs all the way back to their nests.', 'When something is too big for one ant, a group works together to move it.'], 'Ants are amazing at carrying things.', 'Ants carry seeds.', 'Insects are found everywhere.', 'Ants are stronger than elephants.', 'Butterflies taste with their feet.', 'Tiny but Mighty', ['Seeds and Crumbs', 'Bugs']],
        [0, ['Public libraries offer much more than books.', 'Many libraries lend movies, music, and even board games.', 'Most have computers that anyone can use for free.', 'Libraries also hold story times, homework help, and summer reading clubs.'], 'Libraries offer many services besides books.', 'Libraries have story times.', 'There are many buildings in a town.', 'Libraries are the quietest places in town.', 'The post office sells stamps.', 'More Than Books', ['Board Games', 'Places in Town']],
        [3, ['Wind turbines turn moving air into electricity.', 'Wind will never run out the way coal and oil can.', 'Making power from wind also does not pollute the air.', 'Wind is a clean and useful source of energy.'], 'Wind is a clean, useful source of energy.', 'Wind turbines make electricity.', 'People use energy every day.', 'Wind power is the cheapest power everywhere.', 'Solar panels collect energy from sunlight.', 'The Power of Wind', ['Turbine Blades', 'Electricity']],
        [0, ['A firefighter’s gear keeps them safe.', 'Thick coats and pants protect them from heat and flames.', 'A hard helmet guards their head from falling objects.', 'An air tank lets them breathe clean air inside smoky buildings.'], 'Firefighters wear special gear to stay safe.', 'Firefighters wear helmets.', 'Many people have important jobs.', 'Firefighters also teach in schools.', 'Police officers direct traffic.', 'Suited Up for Safety', ['Air Tanks', 'Community Helpers']],
        [0, ['Chocolate has a long history.', 'More than 3,000 years ago, people in Central America made a bitter drink from cacao beans.', 'The Aztecs even used cacao beans as money.', 'Hundreds of years later, people in Europe added sugar and made the sweet chocolate we know today.'], 'People have enjoyed chocolate in different ways for thousands of years.', 'The Aztecs used cacao beans as money.', 'People eat many kinds of food.', 'Chocolate is good for your teeth.', 'Vanilla comes from a kind of orchid flower.', 'The Story of Chocolate', ['Money That Grows on Trees', 'Desserts']],
        [3, ['Bats eat huge numbers of insects, including mosquitoes.', 'Some bats carry pollen from flower to flower, just as bees do.', 'Fruit bats spread seeds that grow into new trees.', 'Bats are important helpers in nature.'], 'Bats help nature in many ways.', 'Bats eat mosquitoes.', 'Animals help each other.', 'Bats are blind.', 'Owls can turn their heads very far.', 'Helpful Bats', ['Mosquito Hunters', 'Night Animals']],
        [0, ['Louis Braille invented a way for blind people to read.', 'As a boy in France, he lost his sight after an accident.', 'At age fifteen, he created an alphabet of raised dots that could be read by touch.', 'Today, people all over the world read braille.'], 'Louis Braille invented a reading system for blind people that is still used today.', 'Louis Braille lived in France.', 'Many people have made up alphabets.', 'Braille is only used in France.', 'Sign language uses hand shapes to share ideas.', 'Reading With Fingertips', ['An Accident in France', 'Famous Inventors']],
        [0, ['Snow is useful for much more than playing.', 'A thick blanket of snow keeps plants and small animals warm underneath, like a cozy quilt.', 'When it melts in spring, it fills rivers and lakes with water.', 'Farmers count on that water to grow their crops.'], 'Snow is helpful to nature and people.', 'Melting snow fills rivers.', 'Weather is different in every season.', 'Snow is the best kind of weather.', 'Hail can dent cars.', 'The Gift of Snow', ['A Cozy Quilt', 'Winter Fun']],
        [3, ['Earthworms dig tunnels that let air and water reach plant roots.', 'As they eat, they leave behind waste that makes soil richer.', 'They also break down dead leaves into food for plants.', 'Earthworms are a gardener’s best friend.'], 'Earthworms help gardens grow.', 'Earthworms dig tunnels.', 'Many creatures live underground.', 'Earthworms have tiny eyes.', 'Ladybugs have black spots.', 'Garden Helpers', ['Worm Tunnels', 'Under the Ground']],
        [0, ['Jackie Robinson changed baseball forever.', 'In 1947, he became the first Black player in modern Major League Baseball.', 'Even when crowds yelled mean things, he stayed calm and played his best.', 'His courage opened the door for many other players.'], 'Jackie Robinson’s courage changed baseball.', 'Robinson joined the major leagues in 1947.', 'Baseball is a team sport.', 'Jackie Robinson hit the most home runs ever.', 'A baseball has 108 stitches.', 'A Hero Who Changed the Game', ['The Year 1947', 'America’s Sports']],
        [0, ['Making maple syrup takes a lot of sap.', 'In early spring, farmers tap maple trees and collect the clear, watery sap.', 'The sap is boiled for hours until most of the water is gone.', 'It takes about 40 gallons of sap to make just one gallon of syrup!'], 'Making maple syrup takes a lot of sap and a lot of work.', 'Sap is collected in early spring.', 'Trees give us many foods.', 'Maple syrup is made in every state.', 'Pancakes are made with flour and eggs.', 'From Tree to Syrup', ['Boiling Sap', 'Breakfast Foods']],
        [3, ['Some people think goldfish can remember things for only a few seconds.', 'But scientists have trained goldfish to push levers and swim through mazes.', 'Goldfish can even learn to swim to one corner of the tank at feeding time.', 'Goldfish are smarter than most people think.'], 'Goldfish are smarter than many people believe.', 'Goldfish can swim through mazes.', 'Fish live in water.', 'Goldfish are the smartest pets.', 'Hamsters store food in their cheeks.', 'Smart Little Fish', ['Feeding Time', 'Pets']],
        [0, ['Children long ago played with some of the same toys kids enjoy today.', 'Children in ancient Egypt played with balls made of leather and stuffed with straw.', 'Kids in ancient Greece spun tops and played with yo-yos.', 'Dolls made of wood and clay have been found from thousands of years ago.'], 'Some toys kids play with today have been around for thousands of years.', 'Greek children played with yo-yos.', 'Children like to play.', 'Video games were invented in ancient Greece.', 'Many kids today have homework every night.', 'Toys From Long Ago', ['Stuffed Leather Balls', 'Having Fun']],
        [0, ['Honeybees share news by dancing.', 'When a bee finds flowers full of nectar, it returns to the hive and does a special waggle dance.', 'The direction of the dance shows the other bees which way to fly.', 'The length of the waggle tells them how far away the flowers are.'], 'Honeybees use a dance to tell other bees where to find food.', 'The waggle dance shows which way to fly.', 'Insects communicate in many ways.', 'Bees dance to music in the hive.', 'Wasps can sting more than once.', 'The Bee Dance', ['Which Way to Fly', 'Insects']],
        [3, ['Thick fur keeps a polar bear warm in freezing wind.', 'Under its fur, a layer of fat up to four inches thick holds in heat.', 'Even its black skin helps by soaking up warmth from the sun.', 'A polar bear’s body is made to stay warm in the Arctic.'], 'A polar bear’s body keeps it warm in the Arctic.', 'Polar bears have black skin.', 'The Arctic is a cold place.', 'Polar bears sleep all winter long.', 'Penguins live near the South Pole.', 'Dressed for the Cold', ['Black Skin', 'Arctic Life']],
        [0, ['Walking to school has many benefits.', 'It gives kids exercise before the school day starts.', 'Walkers often arrive feeling awake and ready to learn.', 'Fewer cars near the school also mean cleaner air and safer streets.'], 'Walking to school is good for kids and the community.', 'Walking gives kids exercise.', 'There are many ways to travel.', 'Every student lives close to school.', 'The school bus is painted yellow.', 'Walk to School!', ['Morning Exercise', 'Getting Around Town']],
        [0, ['Fossils tell scientists a lot about dinosaurs.', 'Fossil bones show how big a dinosaur was and how it stood.', 'Fossil teeth reveal whether it ate plants or meat.', 'Fossil footprints even show how fast some dinosaurs walked.'], 'Fossils help scientists learn many things about dinosaurs.', 'Fossil teeth show what dinosaurs ate.', 'Scientists study many things.', 'Dinosaurs lived at the same time as people.', 'Some museums have gift shops.', 'Clues in Stone', ['Dinosaur Teeth', 'Science']],
        [3, ['Ramón puts away the dishes after dinner without being asked.', 'He helps his little brother practice spelling words.', 'On Saturdays, he mows Mrs. Lee’s lawn because her back hurts.', 'Ramón is always ready to help.'], 'Ramón is a very helpful person.', 'Ramón mows Mrs. Lee’s lawn.', 'Kids have chores.', 'Ramón gets paid for helping.', 'Ramón’s favorite sport is baseball.', 'Ramón the Helper', ['Spelling Words', 'Chores']],
        [0, ['There are important ways to stay safe in a thunderstorm.', 'Go inside a building or a hard-topped car as soon as you hear thunder.', 'Stay away from tall trees, open fields, and water.', 'Wait thirty minutes after the last thunder before going back outside.'], 'You can follow several rules to stay safe in a thunderstorm.', 'Stay away from tall trees.', 'Weather can be dangerous.', 'Lightning never strikes the same place twice.', 'Rainbows sometimes appear after storms.', 'Storm Safety Rules', ['Tall Trees', 'Weather']],
        [0, ['Kites have been used for much more than fun.', 'In ancient China, soldiers flew kites to send signals.', 'Benjamin Franklin used a kite in an experiment about lightning.', 'The Wright brothers tested ideas for their airplane with kites.'], 'People have used kites for important jobs, not just for fun.', 'Franklin used a kite in an experiment.', 'People invent many things.', 'Kites were invented in America.', 'Paper airplanes fly best indoors.', 'Kites at Work', ['Franklin’s Kite', 'Toys']],
        [3, ['A sloth moves so slowly that tiny green algae grow on its fur.', 'It hangs upside down in the trees for most of its life.', 'It climbs down to the ground only about once a week.', 'Sloths live a slow, upside-down life in the treetops.'], 'Sloths spend a slow life hanging in the trees.', 'Algae grow on a sloth’s fur.', 'Many animals live in trees.', 'Sloths sleep in caves.', 'Monkeys swing from branch to branch.', 'Slow and Upside Down', ['Green Fur', 'Rain Forest Animals']],
        [0, ['Recess is an important part of the school day.', 'Running and playing help kids burn off energy.', 'Games teach kids how to take turns and settle arguments.', 'After a break, students can focus better in class.'], 'Recess helps kids in many ways.', 'Recess helps kids burn energy.', 'School has many subjects.', 'Recess should be two hours long.', 'The cafeteria serves tacos on Tuesday.', 'Why Recess Matters', ['Taking Turns', 'A School Day']],
        [0, ['Many inventions made for space travel are now used on Earth.', 'Scientists working for NASA created memory foam to make airplane seats safer.', 'Cordless tools were improved so astronauts could drill for moon rocks.', 'Tiny cameras first designed for spacecraft are now in many cell phones.'], 'Inventions made for space are now part of everyday life.', 'Memory foam came from space research.', 'Inventions are useful.', 'Astronauts invented the cell phone.', 'The moon has no air.', 'From Space to Your Home', ['Memory Foam', 'Science Stuff']],
        [0, ['Spiders use their silk in many ways.', 'They spin sticky webs to trap flies and other insects.', 'Some spiders wrap their eggs in a silk sac to keep them safe.', 'Young spiders let out a silk thread and float away on the wind like tiny kites.'], 'Spiders use silk for many different jobs.', 'Spiders spin sticky webs.', 'Many animals build homes.', 'Spiders spin webs only at night.', 'Ladybugs eat tiny insects called aphids.', 'Silk at Work', ['Sticky Webs', 'Creepy Crawlers']],
        [3, ['Some trains in Japan travel faster than 180 miles an hour.', 'They ride so smoothly that a coin standing on its edge can stay up.', 'They are almost never late, usually arriving within a minute of the schedule.', 'Japan’s bullet trains are fast, smooth, and on time.'], 'Japan’s bullet trains are fast, smooth, and dependable.', 'Bullet trains travel very fast.', 'There are many kinds of trains.', 'Bullet trains are the cheapest way to travel in Japan.', 'Airplanes fly high above the clouds.', 'Riding the Bullet Train', ['A Coin on Its Edge', 'Getting Around']],
        [0, ['Our class rabbit, Clover, needs care every day.', 'Someone must give her fresh hay and water each morning.', 'Her cage has to be cleaned twice a week.', 'She also needs time out of her cage to hop and stretch her legs.'], 'Clover the rabbit needs care every day.', 'Clover needs fresh hay.', 'Many classes have pets.', 'Clover is the friendliest rabbit in the school.', 'Our class also grows bean plants on the windowsill.', 'Taking Care of Clover', ['Fresh Hay', 'Classroom Life']],
        [0, ['Mount Everest is a dangerous mountain to climb.', 'The air near the top has so little oxygen that most climbers carry tanks to breathe.', 'Fierce winds and freezing temperatures can cause frostbite in minutes.', 'Sudden avalanches can send snow and ice crashing down the slopes.'], 'Climbing Mount Everest is very dangerous.', 'Everest has fierce winds.', 'Mountains are found all over the world.', 'Only climbers from Nepal have reached the top.', 'The Amazon is the largest rain forest on Earth.', 'The Dangers of Everest', ['Oxygen Tanks', 'Mountains of the World']],
        [3, ['For hundreds of years, Inuit hunters have built igloos from blocks of hard-packed snow.', 'The blocks are stacked in a spiral that leans inward to form a dome.', 'A low tunnel at the entrance keeps the cold wind out.', 'An igloo is a clever way to stay warm in a snowy land.'], 'Igloos are cleverly built shelters that keep people warm.', 'Igloos have tunnel entrances.', 'People live in many kinds of homes.', 'Igloos are made of ice cubes from the sea.', 'Polar bears can swim for many miles.', 'A Home Made of Snow', ['The Tunnel Door', 'Houses Around the World']],
        [0, ['Pumpkins are useful in many ways.', 'People bake them into pies, breads, and soups.', 'Their seeds can be roasted for a crunchy snack.', 'In the fall, many families carve them into jack-o’-lanterns.'], 'People use pumpkins in many different ways.', 'Pumpkin seeds can be roasted.', 'Many foods grow on farms.', 'Pumpkins grow best in the desert.', 'Apples grow on trees in orchards.', 'So Many Ways to Use a Pumpkin', ['Roasted Seeds', 'Fall Foods']],
        [3, ['At the city zoo, keepers hide food inside cardboard boxes for the tigers.', 'They give the orangutans puzzles that must be solved to get a treat.', 'The elephants get balls stuffed with hay to roll and shake.', 'Zoo keepers find many ways to keep the animals busy and curious.'], 'Zoo keepers keep the animals busy with games and puzzles.', 'Tigers find food in boxes.', 'Zoos have many animals.', 'Zoo animals are happier than wild animals.', 'The zoo gift shop sells stuffed animals.', 'Fun and Games at the Zoo', ['Hay Balls', 'Animals']],
        [0, ['Mail carriers have a busy day.', 'They sort letters and packages early in the morning.', 'Then they drive or walk their route, delivering to hundreds of homes.', 'They keep working in rain, snow, and summer heat.'], 'Mail carriers work hard all day, in every kind of weather.', 'Mail carriers sort letters.', 'Many people have jobs.', 'Mail carriers deliver only on weekdays.', 'Stamps used to cost only a few cents.', 'A Day With the Mail Carrier', ['Sorting Letters', 'Jobs in Town']],
        [3, ['Your bones hold your body up, like the frame of a house.', 'Your skull protects your brain, and your ribs guard your heart and lungs.', 'Bones also work with muscles so you can walk, jump, and wave.', 'Your skeleton does many important jobs.'], 'Your skeleton does many important jobs for your body.', 'Your ribs guard your heart.', 'The human body has many parts.', 'Bones stop growing when you are five.', 'Your stomach helps you digest food.', 'The Busy Skeleton', ['The Skull', 'The Human Body']],
        [0, ['Lunar New Year is celebrated in many exciting ways.', 'Families clean their homes to sweep away bad luck.', 'Adults give children red envelopes with money inside.', 'In many cities, lion dancers and fireworks fill the streets.'], 'People celebrate Lunar New Year with many traditions.', 'Children get red envelopes.', 'People celebrate many holidays.', 'Lunar New Year always falls on January 1.', 'Thanksgiving is celebrated in November.', 'Celebrating Lunar New Year', ['Red Envelopes', 'Holidays']],
        [0, ['Beavers are expert builders.', 'They cut down trees with their strong front teeth.', 'They pile branches, rocks, and mud across streams to build dams.', 'Behind the dam, they build a lodge with an underwater door.'], 'Beavers are skilled builders.', 'Beavers cut down trees.', 'Animals live near rivers.', 'Beavers build dams to catch fish.', 'Otters like to slide down muddy banks.', 'Busy Beaver Builders', ['Strong Teeth', 'River Animals']],
        [3, ['Some bristlecone pine trees in California are more than 4,000 years old.', 'Certain giant tortoises can live for over 150 years.', 'Greenland sharks may live for hundreds of years in the cold, deep sea.', 'Some living things have amazingly long lives.'], 'Some living things live for a very long time.', 'Some tortoises live over 150 years.', 'Living things are all around us.', 'Bigger animals always live longer.', 'Sharks have several rows of teeth.', 'Living a Very Long Time', ['Old Tortoises', 'Nature']],
        // implied main idea (no topic sentence)
        [-1, ['A mother sea turtle crawls onto a beach at night.', 'She digs a hole with her flippers and lays about a hundred eggs.', 'She covers the eggs with sand and returns to the sea.', 'About two months later, tiny turtles hatch and scramble toward the waves.'], 'Sea turtles lay their eggs on a beach, and the babies hatch and head to the sea.', 'Sea turtles dig holes with their flippers.', 'Many animals lay eggs.', 'Sea turtle mothers care for their babies for a year.', 'Crabs have ten legs.', 'From Nest to Sea', ['Turtle Flippers', 'The Beach']],
        [-1, ['Mr. Ortiz’s class planted bean seeds in paper cups.', 'They put some cups in a sunny window and some in a dark closet.', 'Every day they measured the plants and wrote the heights on a chart.', 'After two weeks, they compared the plants from the window with the plants from the closet.'], 'Mr. Ortiz’s class did an experiment to see how light affects plants.', 'The class measured the plants every day.', 'Students learn many things in school.', 'The plants in the closet grew the tallest.', 'The class also has a pet hamster.', 'The Bean Experiment', ['Paper Cups', 'Science Class']],
        [-1, ['Jada’s alarm did not go off.', 'She jumped out of bed, grabbed two socks that did not match, and ran to the bus stop.', 'Halfway to school, she realized she had forgotten her lunch.', 'Then she remembered that her science project was still on the kitchen table.'], 'Many things went wrong during Jada’s morning.', 'Jada forgot her lunch.', 'Mornings can be busy.', 'Jada missed the bus.', 'Jada’s favorite color is green.', 'A Morning of Mistakes', ['Mismatched Socks', 'Going to School']],
        [-1, ['A koala sleeps up to 20 hours a day.', 'It eats eucalyptus leaves, which give it very little energy.', 'It moves slowly and rests in the forks of trees.', 'Even when it is awake, a koala often sits still for hours.'], 'Koalas live a slow, sleepy life.', 'Koalas eat eucalyptus leaves.', 'Australia has many animals.', 'Koalas are a kind of bear.', 'Kangaroos carry their babies in pouches.', 'Slow and Sleepy', ['Eucalyptus Leaves', 'Animals of Australia']],
        [-1, ['The first pencils had no erasers.', 'People rubbed out their mistakes with balls of bread.', 'In 1858, a man named Hymen Lipman got a patent for a pencil with an eraser attached to one end.', 'Today most pencils come with an eraser on top.'], 'The eraser on a pencil was added long after pencils were invented.', 'People once used bread to erase.', 'School supplies are useful.', 'Pencils are made with real lead.', 'Crayons come in many colors.', 'How Pencils Got Erasers', ['Bread Erasers', 'School Supplies']],
        [-1, ['Leo fills the puppy’s water bowl every morning.', 'His sister takes the puppy for walks after school.', 'Their dad is teaching the puppy to sit and stay.', 'Even little Ruby brushes the puppy’s fur on Saturdays.'], 'Everyone in Leo’s family helps take care of the puppy.', 'Leo fills the water bowl.', 'Puppies are fun pets.', 'The puppy sleeps in Leo’s room.', 'Leo’s school has a soccer team.', 'A Family Job', ['The Water Bowl', 'Pets']],
        [-1, ['In fall, some birds fly thousands of miles to warmer places.', 'Bears eat a lot and then sleep through the coldest months.', 'Snowshoe hares grow white fur that hides them in the snow.', 'Many frogs bury themselves in the mud at the bottom of ponds.'], 'Animals have different ways of getting through winter.', 'Some bears sleep all winter.', 'Animals live everywhere.', 'All animals sleep in winter.', 'Tulips bloom in spring.', 'Getting Through Winter', ['White Fur', 'The Four Seasons']],
        [-1, ['Kiara practices her free throws every day after school.', 'On weekends, she watches videos of famous players to learn their moves.', 'She runs laps to build up her speed.', 'Even when it rains, she dribbles in the garage.'], 'Kiara works very hard to get better at basketball.', 'Kiara practices free throws.', 'Basketball is a popular sport.', 'Kiara is the best player on her team.', 'Her brother plays the trumpet.', 'Practice Makes Progress', ['Rainy-Day Dribbling', 'Sports']],
        [-1, ['Workers at the bakery arrive at 3:00 a.m.', 'They mix dough, shape loaves, and fill the ovens.', 'By 6:00 a.m., the shelves are full of warm bread.', 'When the doors open at 7:00, a line of customers is already waiting.'], 'Bakery workers start very early so bread is ready in the morning.', 'Customers wait in line at 7:00.', 'Many people have jobs.', 'The bakery also sells birthday cakes.', 'The hardware store opens at nine.', 'Before the Sun Comes Up', ['Shaping Loaves', 'Stores in Town']],
        [-1, ['Long ago, people sent messages with riders on horseback.', 'Later, the telegraph sent messages over wires in minutes.', 'Then came the telephone, which let people talk across long distances.', 'Today, we can send a text around the world in seconds.'], 'The way people send messages has gotten faster over time.', 'The telegraph sent messages over wires.', 'People like to talk to each other.', 'Texting is better than talking.', 'Bicycles have two wheels.', 'Faster and Faster Messages', ['The Telegraph', 'Inventions']],
        [-1, ['The giant panda’s main food is bamboo.', 'It spends up to 14 hours a day eating.', 'A special bone in its wrist works like a thumb to help it hold the stalks.', 'One panda can eat more than 20 pounds of bamboo in a single day.'], 'Eating bamboo takes up much of a giant panda’s life.', 'Pandas have a bone that works like a thumb.', 'Bears eat many kinds of food.', 'Pandas hunt fish in rivers.', 'Tigers have striped fur.', 'A Bamboo Diet', ['The Panda’s Thumb', 'Animals of China']],
        [-1, ['Maya’s grandfather came to the United States from Vietnam when he was nineteen.', 'He worked two jobs and studied English at night.', 'Years later, he opened his own restaurant.', 'Today, Maya helps him greet customers on Saturdays.'], 'Maya’s grandfather worked hard to build a new life in a new country.', 'He studied English at night.', 'Many people move to new places.', 'His restaurant is the most popular in town.', 'Maya’s school has a talent show in May.', 'A New Life', ['Saturday Mornings', 'Restaurants']],
        [-1, ['When the power went out, Dad found candles and flashlights.', 'Mom pulled out a board game, and we played by candlelight.', 'My brother told silly stories that made everyone laugh.', 'We were almost sorry when the lights came back on.'], 'The family had fun together during a power outage.', 'The family played a board game.', 'Storms can cause problems.', 'The power was out for three days.', 'Our neighbor has a red car.', 'A Bright Night in the Dark', ['Candles', 'Storms']],
        [-1, ['A cheetah can go from standing still to 60 miles an hour in about three seconds.', 'Its long legs and bendy spine let it take huge steps.', 'Its tail works like a rudder, helping it turn quickly.', 'Its claws grip the ground like the spikes on running shoes.'], 'A cheetah’s body is built for speed.', 'A cheetah’s tail helps it turn.', 'Many animals can run.', 'Cheetahs can run fast for hours.', 'Lions live in groups called prides.', 'Built for Speed', ['Running Shoes', 'Big Cats']],
        [-1, ['Maria’s grandmother shows her how to plant tomato seeds in small pots.', 'Every day, Maria waters them and turns the pots toward the sun.', 'In May, they move the little plants outside to the garden.', 'By August, Maria is picking ripe red tomatoes for the family’s salad.'], 'Maria grows tomatoes from seeds with her grandmother’s help.', 'Maria waters the seeds every day.', 'Many people like gardening.', 'Maria sells her tomatoes at a farmers market.', 'Maria’s brother likes to play video games.', 'From Seed to Salad', ['Turning the Pots', 'Gardens']],
        [-1, ['A dentist checks your teeth for cavities.', 'A firefighter puts out fires and rescues people.', 'A librarian helps you find the books you need.', 'A crossing guard helps children cross busy streets.'], 'Many workers in a community have jobs that help people.', 'A librarian helps you find books.', 'People do many things every day.', 'Firefighters have the hardest job of all.', 'Some streets have many potholes.', 'Helpers in Our Town', ['Finding Books', 'People']],
        [-1, ['In April, the class planted milkweed in the school garden.', 'By June, monarch caterpillars were munching on the leaves.', 'A few weeks later, green chrysalises hung from the stems.', 'In July, the students watched orange butterflies flutter away.'], 'The class watched monarch butterflies grow in their milkweed garden.', 'Caterpillars munched milkweed leaves.', 'Insects are interesting.', 'The students caught the butterflies in nets.', 'The school lunch on Friday was pizza.', 'A Butterfly Garden', ['Hungry Caterpillars', 'Insects']],
        [-1, ['Penguins slide across the ice on their bellies.', 'Sea lions ride the waves near the shore.', 'Young bears wrestle and roll in the grass.', 'Crows have even been seen sliding down snowy roofs again and again.'], 'Many animals seem to play just for fun.', 'Sea lions ride waves.', 'Animals live everywhere.', 'Animals play only when they are young.', 'Bears eat berries and fish.', 'Animals at Play', ['Sliding Crows', 'Wildlife']],
        [-1, ['Dad drove slowly through the flooded street.', 'Water splashed up over the tires.', 'Broken branches and leaves were scattered across every yard.', 'Down the block, workers were fixing a power line that had fallen.'], 'A storm caused damage all over the neighborhood.', 'Branches were scattered in yards.', 'Weather changes every day.', 'The storm was the worst in history.', 'Dad likes to listen to music in the car.', 'After the Storm', ['Splashing Tires', 'Weather']],
        [-1, ['Before the game, Coach Liu reminded the team to pass the ball.', 'During the game, Ben passed to Aiden instead of taking a hard shot.', 'Aiden passed to Grace, who was wide open.', 'Grace scored, and the whole team cheered together.'], 'The team scored a goal by working together.', 'Grace scored a goal.', 'Sports are fun to play.', 'Ben is the best player on the team.', 'The team’s jerseys are blue and white.', 'Teamwork Wins', ['Grace Scores', 'Sports']],
        [-1, ['People in Mexico often eat tamales on holidays.', 'In Japan, many families eat long noodles on New Year’s Eve as a wish for a long life.', 'In Ghana, people may serve a rice dish called jollof at parties.', 'In the United States, many families eat turkey on Thanksgiving.'], 'People around the world eat special foods for holidays and celebrations.', 'Many families eat turkey on Thanksgiving.', 'People eat food every day.', 'Tamales are the most popular food in the world.', 'Rice grows in wet fields called paddies.', 'Holiday Foods Around the World', ['Long Noodles', 'Cooking']],
        [-1, ['Ella’s hands shook as she walked to the front of the room.', 'She dropped her note cards and had to pick them up.', 'When she started her report, her voice was very quiet.', 'She kept her eyes on the floor the whole time.'], 'Ella was very nervous about giving her report.', 'Ella dropped her note cards.', 'Students give reports in school.', 'Ella forgot to write her report.', 'The classroom has a fish tank by the window.', 'Nervous in Front of the Class', ['Dropped Cards', 'School']],
        [-1, ['Long ago, people told time by watching shadows on a sundial.', 'Later, water clocks measured time by how fast water dripped from a bowl.', 'Hundreds of years ago, people built clocks with gears and swinging pendulums.', 'Today, many clocks and watches use tiny quartz crystals to keep time.'], 'People have found different ways to measure time throughout history.', 'Sundials use shadows.', 'People have invented many things.', 'Sundials work better than modern clocks.', 'Many people wake up at seven o’clock.', 'Telling Time Through History', ['Water Clocks', 'Inventions']],
        [-1, ['Grandpa saves glass jars to store buttons and nails.', 'He turns old T-shirts into rags for washing the car.', 'He uses empty egg cartons to start seeds in the spring.', 'Even worn-out socks become puppets for his grandchildren.'], 'Grandpa finds new uses for old things instead of throwing them away.', 'Grandpa uses old T-shirts as rags.', 'People have many hobbies.', 'Grandpa never buys anything new.', 'Grandpa’s favorite food is pancakes.', 'Grandpa the Reuser', ['Sock Puppets', 'Families']],
    ].map(([ti, s, main, narrow, broad, off, odd, title, bad]) => ({ ti, s, main, narrow, broad, off, odd, title, bad }));
    // Every paragraph carries a topic tag, so two drills never show the same paragraph on one sheet
    // (e.g. the topic-sentence drill would give away the main-idea drill).
    PARAS.forEach((p, i) => { p.topic = 'para-' + i; });
    const STATED = PARAS.filter(p => p.ti >= 0);
    const IMPLIED = PARAS.filter(p => p.ti < 0);
    const showPara = sents => `<div class="la-passage" style="margin:4px 0">${sents.join(' ')}</div>`;
    const mainChoices = (rng, p) => LA.mc(rng, p.main, [p.narrow, p.broad, p.off]);
    const mainSol = p => `The right answer covers every detail in the paragraph. “${p.narrow}” is only one detail (too narrow), “${p.broad}” is too broad, and “${p.off}” is not what the paragraph says.`;

    // ── Name the group (topic of a list) ──
    // [items, best, too narrow, too broad, wrong]
    const GROUPS = [
        [['Mars', 'Jupiter', 'Venus', 'Neptune'], 'planets', 'giant planets', 'things', 'stars'],
        [['robin', 'eagle', 'parrot', 'penguin'], 'birds', 'birds that fly south', 'living things', 'insects'],
        [['hammer', 'saw', 'screwdriver', 'wrench'], 'tools', 'tools for cutting', 'things in a house', 'toys'],
        [['apple', 'banana', 'grape', 'mango'], 'fruits', 'red fruits', 'foods', 'vegetables'],
        [['carrot', 'broccoli', 'spinach', 'pea'], 'vegetables', 'orange vegetables', 'things that grow', 'fruits'],
        [['violin', 'drum', 'flute', 'trumpet'], 'musical instruments', 'instruments with strings', 'things that make noise', 'kitchen tools'],
        [['Monday', 'Wednesday', 'Friday', 'Sunday'], 'days of the week', 'school days', 'words about time', 'months'],
        [['January', 'April', 'July', 'October'], 'months of the year', 'summer months', 'words about time', 'holidays'],
        [['shark', 'whale', 'octopus', 'jellyfish'], 'sea animals', 'fish with sharp teeth', 'animals', 'pets'],
        [['soccer', 'basketball', 'tennis', 'baseball'], 'sports', 'sports played on ice', 'things people do', 'board games'],
        [['red', 'blue', 'yellow', 'green'], 'colors', 'colors of fire', 'words', 'shapes'],
        [['circle', 'square', 'triangle', 'oval'], 'shapes', 'shapes with corners', 'math words', 'numbers'],
        [['doctor', 'teacher', 'pilot', 'farmer'], 'jobs', 'jobs at a hospital', 'people', 'hobbies'],
        [['oak', 'maple', 'pine', 'birch'], 'trees', 'trees that lose their leaves', 'plants', 'flowers'],
        [['rose', 'tulip', 'daisy', 'sunflower'], 'flowers', 'yellow flowers', 'plants', 'trees'],
        [['car', 'bus', 'train', 'bicycle'], 'ways to travel', 'vehicles with engines', 'things with parts', 'buildings'],
        [['milk', 'juice', 'water', 'lemonade'], 'drinks', 'drinks made from fruit', 'things in a kitchen', 'desserts'],
        [['ant', 'beetle', 'butterfly', 'grasshopper'], 'insects', 'insects that fly', 'animals', 'birds'],
        [['snow', 'rain', 'hail', 'sleet'], 'kinds of weather that fall from the sky', 'frozen weather', 'nature', 'seasons'],
        [['spring', 'summer', 'fall', 'winter'], 'seasons', 'warm seasons', 'times', 'holidays'],
        [['crayon', 'marker', 'pencil', 'chalk'], 'things to write or draw with', 'things made of wax', 'school things', 'toys'],
        [['lion', 'tiger', 'leopard', 'cheetah'], 'big cats', 'cats with stripes', 'animals', 'dogs'],
        [['Pacific', 'Atlantic', 'Indian', 'Arctic'], 'oceans', 'warm oceans', 'bodies of water', 'rivers'],
        [['shirt', 'pants', 'jacket', 'socks'], 'clothes', 'clothes for your feet', 'things you own', 'shoes'],
        [['chair', 'table', 'sofa', 'bed'], 'furniture', 'furniture for sleeping', 'things in a house', 'appliances'],
        [['spoon', 'fork', 'knife', 'chopsticks'], 'things to eat with', 'things with sharp points', 'kitchen things', 'plates'],
        [['eyes', 'ears', 'nose', 'tongue'], 'body parts for senses', 'body parts for hearing', 'body parts', 'bones'],
        [['heart', 'lungs', 'brain', 'stomach'], 'organs inside the body', 'organs for breathing', 'body parts', 'muscles'],
        [['Earth', 'Mercury', 'Saturn', 'Uranus'], 'planets', 'planets with rings', 'things in space', 'moons'],
        [['cake', 'pie', 'cookies', 'ice cream'], 'desserts', 'frozen desserts', 'foods', 'vegetables'],
        [['frog', 'toad', 'salamander', 'newt'], 'amphibians', 'animals that hop', 'animals', 'reptiles'],
        [['snake', 'lizard', 'turtle', 'crocodile'], 'reptiles', 'reptiles with shells', 'animals', 'amphibians'],
        [['nickel', 'dime', 'quarter', 'penny'], 'coins', 'silver-colored coins', 'things in a wallet', 'bills'],
        [['inch', 'foot', 'yard', 'mile'], 'units for measuring length', 'units for measuring short things', 'math words', 'units for measuring weight'],
        [['guitar', 'violin', 'harp', 'cello'], 'string instruments', 'instruments you hold under your chin', 'musical instruments', 'drums'],
        [['mittens', 'scarf', 'boots', 'hat'], 'winter clothes', 'things for your hands', 'clothes', 'beach gear'],
        [['firefighter', 'police officer', 'mail carrier', 'librarian'], 'community helpers', 'helpers who drive trucks', 'people', 'family members'],
        [['puppy', 'kitten', 'calf', 'foal'], 'baby animals', 'baby farm animals', 'animals', 'adult animals'],
        [['bread', 'rice', 'pasta', 'oatmeal'], 'grain foods', 'foods made from wheat', 'foods', 'fruits'],
        [['Nile', 'Amazon', 'Mississippi', 'Yangtze'], 'rivers', 'rivers in Africa', 'places', 'mountains'],
        [['tulip', 'daffodil', 'crocus', 'hyacinth'], 'spring flowers', 'yellow spring flowers', 'plants', 'vegetables'],
        [['crow', 'owl', 'hawk', 'robin'], 'birds', 'birds that hunt at night', 'animals', 'insects'],
        [['Texas', 'Ohio', 'Florida', 'Alaska'], 'states in the United States', 'states on the ocean', 'places', 'countries in Europe'],
        [['Canada', 'Mexico', 'Brazil', 'Japan'], 'countries', 'countries in North America', 'places', 'cities'],
        [['Paris', 'Tokyo', 'Cairo', 'Chicago'], 'cities', 'cities in Asia', 'places', 'rivers'],
        [['pencil', 'eraser', 'ruler', 'glue stick'], 'school supplies', 'things for measuring', 'things', 'toys'],
        [['dentist', 'nurse', 'surgeon', 'pharmacist'], 'health care workers', 'workers who fix teeth', 'people', 'athletes'],
        [['oven', 'refrigerator', 'toaster', 'microwave'], 'kitchen appliances', 'appliances that heat food', 'things in a house', 'furniture'],
        [['cow', 'pig', 'goat', 'chicken'], 'farm animals', 'farm animals that give milk', 'animals', 'wild animals'],
        [['hurricane', 'tornado', 'blizzard', 'thunderstorm'], 'kinds of storms', 'storms with snow', 'weather', 'seasons'],
        [['dollar', 'euro', 'peso', 'yen'], 'kinds of money', 'money used in Asia', 'things you can count', 'stamps'],
        [['tennis racket', 'baseball bat', 'hockey stick', 'golf club'], 'sports equipment for hitting', 'equipment for ice sports', 'things', 'musical instruments'],
        [['oxygen', 'nitrogen', 'helium', 'carbon dioxide'], 'gases', 'gases that make balloons float', 'science words', 'liquids'],
        [['Christmas', 'Hanukkah', 'Diwali', 'Eid'], 'holidays', 'holidays in December', 'days', 'seasons'],
        [['corn', 'wheat', 'rice', 'oats'], 'grains', 'grains that grow in flooded fields', 'plants', 'fruits'],
        [['salmon', 'tuna', 'trout', 'cod'], 'fish', 'fish that live in rivers', 'animals', 'sea mammals'],
        [['whale', 'dolphin', 'seal', 'manatee'], 'sea mammals', 'sea mammals that live in icy water', 'animals', 'fish'],
        [['thumb', 'wrist', 'palm', 'knuckle'], 'parts of the hand', 'parts that bend', 'body parts', 'parts of the foot'],
        [['nose', 'wings', 'tail', 'landing gear'], 'parts of an airplane', 'parts that help an airplane land', 'things with shapes', 'parts of a car'],
        [['roof', 'wall', 'floor', 'door'], 'parts of a house', 'parts you walk on', 'things', 'furniture'],
        [['poem', 'novel', 'fairy tale', 'biography'], 'kinds of writing', 'true stories', 'things to do', 'kinds of music'],
        [['meter', 'centimeter', 'kilometer', 'millimeter'], 'metric units of length', 'units for long distances', 'math words', 'units of time'],
    ];

    // ── Topic or main idea? ──
    const TOPIC_MAIN = [
        ['sharks', 'Sharks have senses that help them hunt in dark water.'],
        ['recycling', 'Recycling saves energy and keeps trash out of landfills.'],
        ['the moon', 'The moon seems to change shape because we see different amounts of its lit side.'],
        ['honeybees', 'Honeybees work together to keep their hive running.'],
        ['volcanoes', 'Volcanoes can build new land over time.'],
        ['the Olympic Games', 'The Olympic Games bring athletes from around the world together.'],
        ['sleep', 'Sleep helps your body grow and your brain remember.'],
        ['penguins', 'Penguins are built for life in the water.'],
        ['the first airplanes', 'The first airplanes could fly for only a few seconds.'],
        ['rain forests', 'Rain forests are home to more kinds of animals than any other land habitat.'],
        ['school uniforms', 'Many schools have students wear uniforms to save time and money.'],
        ['tornadoes', 'Tornadoes are spinning storms that can be very dangerous.'],
        ['dinosaur fossils', 'Fossils help scientists learn what dinosaurs looked like.'],
        ['farm animals', 'Farm animals give us food, wool, and help with work.'],
        ['the Statue of Liberty', 'The Statue of Liberty was a gift from France to the United States.'],
        ['frogs', 'Frogs change a lot as they grow from tadpoles to adults.'],
        ['bicycles', 'Bicycles have changed a lot since the first ones were built.'],
        ['the human heart', 'Your heart pumps blood to every part of your body.'],
        ['spiders', 'Spiders spin silk to catch food and build homes.'],
        ['the desert', 'Desert plants and animals have ways to save water.'],
        ['music class', 'Music class teaches students to read notes and play instruments.'],
        ['snow', 'Snow protects plants and gives water to rivers in spring.'],
        ['pizza', 'Pizza has become a favorite food in many countries.'],
        ['earthquakes', 'Earthquakes happen when huge pieces of Earth’s crust move.'],
        ['sea turtles', 'Sea turtles travel long distances to lay their eggs.'],
        ['libraries', 'Libraries offer many free services besides books.'],
        ['the planet Saturn', 'Saturn’s rings are made of ice and rock.'],
        ['owls', 'Owls have special feathers that let them fly silently.'],
        ['vegetables', 'Eating vegetables helps keep your body healthy.'],
        ['camping', 'Camping takes careful planning and the right gear.'],
        ['lightning', 'Lightning is a giant spark of electricity in the sky.'],
        ['chess', 'Chess teaches players to plan several moves ahead.'],
    ];
    const TM_ITEMS = [];
    TOPIC_MAIN.forEach(([t, m]) => { TM_ITEMS.push([t, 'Topic', m]); TM_ITEMS.push([m, 'Main idea', t]); });

    // ── Which detail supports this main idea? ──
    // [main idea, supporting detail, [details that do not support it]]
    const SUPPORT = [
        ['Cats make good pets for busy families.', 'Cats can be left alone for a workday without needing a walk.', ['Lions are the only cats that live in groups.', 'Some cats have long hair and some have short hair.', 'Cats were kept as pets in ancient Egypt.']],
        ['Exercise helps kids do better in school.', 'Students who are active often pay attention longer in class.', ['Many kids like to play video games.', 'Some schools start at 8:00 a.m.', 'Gym class is held in the gym.']],
        ['The library is a great place to spend a rainy day.', 'You can read, play board games, and join a craft club there.', ['The library was built in 1952.', 'Rain helps plants grow.', 'Some libraries are closed on Sunday.']],
        ['Elephants have amazing trunks.', 'An elephant can use its trunk to pick up a single peanut or lift a heavy log.', ['Elephants live in Africa and Asia.', 'Baby elephants are called calves.', 'Elephants have large ears.']],
        ['Our town needs a new playground.', 'The old slide is cracked, and two swings are broken.', ['Our town has a big parade every July.', 'Playgrounds are fun in other towns too.', 'Many kids in our town like soccer.']],
        ['Sunflowers are useful plants.', 'Their seeds are a healthy snack, and their oil is used for cooking.', ['Sunflowers are yellow.', 'Roses have thorns.', 'Sunflowers grow in summer.']],
        ['Winter can be dangerous for drivers.', 'Ice on the road can make cars slide.', ['Many people enjoy sledding in winter.', 'Winter starts in December.', 'Snowmen are fun to build.']],
        ['Thomas Edison worked very hard on his inventions.', 'He tested thousands of materials before he found one that worked in his light bulb.', ['Edison was born in Ohio.', 'Light bulbs come in many shapes.', 'Many inventors have worked in labs.']],
        ['Owls are skilled night hunters.', 'Their large eyes help them see in very dim light.', ['Owls build nests in trees.', 'Some owls are white.', 'Many birds sing in the morning.']],
        ['Reading every day makes you a better reader.', 'The more you read, the more new words you learn.', ['Some books have pictures.', 'Libraries close at 8:00 p.m.', 'Reading glasses help some adults.']],
        ['Planting a garden takes patience.', 'Some seeds take weeks to sprout, and tomatoes take months to ripen.', ['Gardens can be planted in pots.', 'Many people like fresh tomatoes.', 'Some gardens have fences.']],
        ['Penguins are excellent swimmers.', 'Their wings work like flippers to push them through the water.', ['Penguins cannot fly.', 'Penguins lay eggs.', 'Some penguins live in zoos.']],
        ['The Wright brothers did not give up.', 'After many crashes, they kept fixing their glider and trying again.', ['The Wright brothers owned a bicycle shop.', 'Airplanes are used all over the world.', 'They were born in the 1800s.']],
        ['Volunteering helps a community.', 'Volunteers clean parks, serve meals, and read to younger children.', ['Some people work at night.', 'Parks have benches.', 'Many towns have a mayor.']],
        ['Bamboo grows incredibly fast.', 'Some kinds of bamboo can grow more than two feet in a single day.', ['Pandas eat bamboo.', 'Bamboo is a kind of grass.', 'Bamboo is used to make furniture.']],
        ['Being a good friend takes effort.', 'Good friends listen when you are sad and keep their promises.', ['Some friends live next door.', 'Friends can be different ages.', 'Many kids have a best friend.']],
        ['Lightning can be very dangerous.', 'A bolt of lightning is hotter than the surface of the sun.', ['Lightning often comes with thunder.', 'Storms happen in summer.', 'Lightning makes beautiful photos.']],
        ['The ocean is full of life.', 'Scientists think millions of kinds of living things live in the sea.', ['Ocean water is salty.', 'The ocean covers most of Earth.', 'Beaches have sand.']],
        ['Breakfast gives you energy for the day.', 'A good breakfast fuels your body and brain until lunch.', ['Pancakes are a breakfast food.', 'Some people skip breakfast.', 'Breakfast is eaten in the morning.']],
        ['Rabbits are built to escape danger.', 'Their strong back legs let them zigzag away from foxes.', ['Rabbits eat carrots and hay.', 'Baby rabbits are called kits.', 'Rabbits live in many countries.']],
        ['Helmets keep bike riders safe.', 'A helmet protects your head if you fall off your bike.', ['Helmets come in many colors.', 'Bikes have two wheels.', 'Some people ride bikes to work.']],
        ['The Grand Canyon is huge.', 'It is about 277 miles long and more than a mile deep in places.', ['The Grand Canyon is in Arizona.', 'Many tourists take photos there.', 'The Colorado River is cold.']],
        ['Robots help people do hard jobs.', 'Some robots lift heavy car parts in factories so workers do not get hurt.', ['Robots appear in many movies.', 'Some toys look like robots.', 'Robots need electricity.']],
        ['Snails are slow but clever survivors.', 'When it is too dry, a snail seals itself inside its shell to keep from drying out.', ['Snails have two pairs of feelers on their heads.', 'Some people eat snails.', 'Snails live in gardens.']],
        ['Music can change your mood.', 'A fast, happy song can make you feel more cheerful and full of energy.', ['A piano has 88 keys.', 'Some people play music in a band.', 'Songs can be long or short.']],
        ['Dogs can be trained to do important jobs.', 'Some dogs sniff out lost hikers buried in snow.', ['Puppies are born with their eyes closed.', 'Some dogs have curly fur.', 'Dogs come in many sizes.']],
        ['Rain forests are home to many kinds of animals.', 'One rain forest tree can hold hundreds of kinds of insects.', ['Rain forests get lots of rain.', 'Some rain forest trees are very tall.', 'Rain forests are warm all year.']],
        ['Learning to swim is important for safety.', 'Swimmers know how to float and get to the edge if they fall into water.', ['Some pools have diving boards.', 'Swimsuits come in many colors.', 'Many people swim in summer.']],
        ['The sun is very important to life on Earth.', 'Plants need sunlight to make their food.', ['The sun rises in the east.', 'The sun is a star.', 'Sunsets can be orange and pink.']],
        ['Our school should start a garden.', 'A garden would let students learn science by growing their own food.', ['Some gardens have scarecrows.', 'Our school has a big parking lot.', 'Tomatoes are red.']],
        ['Kangaroos are well suited for hopping.', 'Their powerful back legs can push them more than 25 feet in one jump.', ['Kangaroos live in Australia.', 'A baby kangaroo is called a joey.', 'Kangaroos eat grass.']],
        ['Being a lifeguard is a serious job.', 'Lifeguards must watch the water every minute and be ready to rescue swimmers.', ['Lifeguards often sit in tall chairs.', 'Many beaches have sand.', 'Some lifeguards wear red shirts.']],
        ['Honey is a remarkable food.', 'Honey sealed in a jar can stay good to eat for many years.', ['Bees live in hives.', 'Some people put honey in tea.', 'Honey is sticky.']],
        ['Washing your hands keeps you healthy.', 'Soap and water wash away germs that can make you sick.', ['Some soap smells like flowers.', 'Sinks are in kitchens and bathrooms.', 'Hands have five fingers.']],
        ['The Moon affects life on Earth.', 'The Moon’s pull causes the ocean tides to rise and fall.', ['Astronauts first walked on the Moon in 1969.', 'The Moon has many craters.', 'The Moon looks bright at night.']],
        ['Fire ants work together to survive floods.', 'They link their bodies to form a floating raft.', ['Fire ants have a painful sting.', 'Ants live in many countries.', 'Some ants are black.']],
        ['Playing an instrument takes practice.', 'Beginners often practice for months before they can play a whole song.', ['Pianos have black and white keys.', 'Some bands play in parades.', 'Music can be loud or soft.']],
        ['Camping can teach kids useful skills.', 'At camp, kids learn to set up a tent and read a trail map.', ['Some campgrounds have lakes.', 'Marshmallows are a popular snack.', 'Tents come in many colors.']],
        ['Giraffes are built to eat from tall trees.', 'Their long necks let them reach leaves that other animals cannot.', ['Giraffes have spots.', 'Giraffes live in Africa.', 'Baby giraffes are called calves.']],
        ['Bicycles are good for the environment.', 'Riding a bike instead of driving a car means less air pollution.', ['Bikes have two wheels.', 'Some bikes have baskets.', 'Bike races can be exciting.']],
        ['Octopuses are clever problem solvers.', 'Some octopuses have learned to unscrew jar lids to get food inside.', ['Octopuses have eight arms.', 'Octopuses live in the ocean.', 'Some octopuses are very small.']],
        ['Libraries help people learn new things.', 'Libraries offer free classes on computers, cooking, and languages.', ['Libraries have tall shelves.', 'Some libraries are very old.', 'Many libraries have a front desk.']],
        ['A good night’s sleep helps you learn.', 'Your brain stores what you learned that day while you sleep.', ['Some people snore.', 'Pajamas can have stripes.', 'Bedtime is often at night.']],
        ['Deserts can be very cold.', 'At night, the temperature in some deserts drops below freezing.', ['Deserts have sand dunes.', 'Camels live in deserts.', 'Some cactuses have flowers.']],
        ['Woodpeckers are made for pecking.', 'Their thick skulls protect their brains as they hammer on trees.', ['Woodpeckers eat insects.', 'Some woodpeckers have red heads.', 'Birds build nests.']],
        ['Planting trees helps a city.', 'Trees shade streets and help keep neighborhoods cooler in summer.', ['Some trees have pine needles.', 'Cities have tall buildings.', 'Leaves change color in the fall.']],
        ['Elephants have strong family bonds.', 'Elephant mothers, aunts, and sisters help raise the babies together.', ['Elephants are gray.', 'Elephants eat grass and leaves.', 'Elephants have big ears.']],
        ['Fruits and vegetables help keep you healthy.', 'They are full of vitamins that help your body fight sickness.', ['Bananas are yellow.', 'Some vegetables grow underground.', 'Grocery stores sell fruit.']],
        ['The Pony Express delivered mail very quickly for its time.', 'Riders could carry a letter almost 2,000 miles in about ten days.', ['The Pony Express started in 1860.', 'Riders wore leather boots.', 'Horses eat hay and oats.']],
    ];

    // ── Nonfiction articles (grade 3–5, ~250–330 words) ──
    const ARTICLES = [
        {
            title: 'The Arctic Fox: Ready for the Cold',
            parts: [
                `The Arctic fox lives in one of the coldest places on Earth. Winter temperatures in the Arctic can drop to fifty degrees below zero. Yet this small fox, only about the size of a house cat, has everything it needs to survive.`,
                `First, the Arctic fox has the warmest fur of almost any animal. Its thick coat traps body heat like a puffy jacket. Fur even grows on the bottoms of its paws, so it can walk on ice without getting cold feet.`,
                `Its body shape helps, too. The fox has short legs, short ears, and a short nose. Less of its body sticks out into the cold air, so it loses less heat. When it sleeps, it curls into a ball and wraps its bushy tail over its face like a scarf.`,
                `The Arctic fox also changes color with the seasons. In winter, its coat is white, so it blends in with the snow. In summer, it turns brown or gray to match the rocks and plants. This helps it sneak up on food and hide from polar bears and wolves.`,
                `Finding food in winter is hard, but the fox has tricks. It listens for lemmings moving under the snow, then leaps up and dives headfirst to catch them. Sometimes it follows a polar bear and eats the bear’s leftovers. From its fur to its clever hunting, the Arctic fox is ready for the cold.`,
            ],
            qs: [
                ['mc', 'What is the main idea of the whole article?', 'The Arctic fox has many ways to survive in the cold.', ['The Arctic fox has fur on the bottoms of its paws.', 'The Arctic is a cold place with many animals.', 'Arctic foxes are the same size as house cats.'], 'Which choice is big enough to cover all five paragraphs?', 'Every paragraph tells one way the fox survives the cold: fur, body shape, color, hunting. The paw fur is just one detail; “the Arctic is cold” is too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'how the fox’s body shape helps it keep warm', ['how the fox catches lemmings', 'why the fox’s fur changes color', 'how cold the Arctic gets'], 'Read the first sentence of paragraph 3. What does “too” connect it to?', 'Paragraph 3 begins “Its body shape helps, too” and gives details about short legs, ears, nose and curling up.'],
                ['mc', 'Which detail supports the idea that the fox’s color helps it?', 'In winter, its white coat blends in with the snow.', ['The fox has short legs and short ears.', 'It wraps its tail over its face when it sleeps.', 'It eats a polar bear’s leftovers.'], 'Look in the paragraph about color.', 'Blending in with the snow is how its color helps it hide and hunt. The other details support different ideas.'],
                ['mc', 'Which sentence is the topic sentence of paragraph 2?', 'First, the Arctic fox has the warmest fur of almost any animal.', ['Its thick coat traps body heat like a puffy jacket.', 'Fur even grows on the bottoms of its paws.', 'It can walk on ice without getting cold feet.'], 'The topic sentence tells what the whole paragraph is about.', 'The first sentence names the idea (warm fur); the other sentences give details about that fur.'],
                ['mc', 'Which sentence would best fit in paragraph 5?', 'Arctic foxes also bury extra food in the snow to eat later.', ['Arctic foxes have small, rounded ears.', 'The Arctic has very long summer days.', 'Polar bears are excellent swimmers.'], 'Paragraph 5 is about finding food in winter.', 'Burying extra food is another way the fox gets food in winter, so it supports paragraph 5’s main idea.'],
                ['open', 'Write the main idea of the article in your own words. Then list two supporting details.', 'Main idea: The Arctic fox has special features that help it live in the freezing Arctic. Details: Its thick fur even covers its paws, and its coat turns white in winter so it can hide in the snow.', ['My main idea covers the whole article.', 'I gave two details from different paragraphs.', 'I used my own words.'], 'Use the last sentence of the article to help you, then pick details from two paragraphs.', 'A strong answer says the fox is built to survive the cold and gives two details such as its fur, body shape, color change or hunting tricks.'],
            ],
        },
        {
            title: 'Lighthouses: Lights That Saved Ships',
            parts: [
                `For hundreds of years, sailors had a dangerous job. At night or in fog, they could not see rocks hidden under the waves or tell where the shore began. Many ships crashed. Lighthouses were built to keep sailors safe.`,
                `A lighthouse is a tall tower built on a coast, an island, or a rocky point. At the very top is a powerful light. Long ago, the light came from wood fires or oil lamps. Later, special glass lenses bent the light into a strong beam that could be seen more than twenty miles away.`,
                `Each lighthouse sent its own signal. One might flash every five seconds, while another might stay on for a long time and then blink twice. Many lighthouses were also painted with stripes or checks. Sailors could tell which lighthouse they were seeing and figure out exactly where they were.`,
                `Lighthouse keepers had a hard and lonely job. They climbed the stairs many times a day to trim the wick, refill the oil, and polish the glass. In storms, they stayed awake all night to keep the light burning. Some keepers and their families rowed out to rescue sailors from sinking ships.`,
                `Today, most lighthouses work automatically, and ships use GPS to find their way. But many old lighthouses still stand. People visit them, climb their winding stairs, and remember the keepers who guarded the coast.`,
            ],
            qs: [
                ['mc', 'What is the article mostly about?', 'how lighthouses helped keep ships and sailors safe', ['how keepers polished the glass', 'the history of all kinds of buildings', 'how GPS works on modern ships'], 'Look at the title and the last sentence of paragraph 1.', 'Every paragraph tells about lighthouses and how they protected sailors. Polishing glass is one detail; “all kinds of buildings” is too broad.'],
                ['mc', 'What is the main idea of paragraph 3?', 'Each lighthouse had its own signal so sailors knew where they were.', ['Some lighthouses were painted with stripes.', 'Lighthouses were built on islands.', 'Lighthouse keepers worked at night.'], 'What do all the sentences in paragraph 3 have in common?', 'The flashes, blinks and stripes are all ways each lighthouse was different, which told sailors where they were.'],
                ['mc', 'Which detail supports the idea that keepers had a hard job?', 'In storms, they stayed awake all night to keep the light burning.', ['Many old lighthouses still stand today.', 'The light could be seen more than twenty miles away.', 'One lighthouse might flash every five seconds.'], 'Look in paragraph 4.', 'Staying awake all night in a storm shows how hard the job was.'],
                ['mc', 'Which sentence states the main idea of paragraph 1?', 'Lighthouses were built to keep sailors safe.', ['Many ships crashed.', 'For hundreds of years, sailors had a dangerous job.', 'They could not see rocks hidden under the waves.'], 'This time the topic sentence is not first.', 'The last sentence of paragraph 1 sums up why the details matter. The other sentences explain the danger.'],
                ['mc', 'Which would be the best other title for this article?', 'Guardians of the Coast', ['Polishing Glass Lenses', 'All About the Ocean', 'How to Use GPS'], 'A good title fits the whole article, not just one part.', '“Guardians of the Coast” fits everything: the towers, the signals and the keepers. The others are too narrow, too broad, or off topic.'],
                ['open', 'Write the main idea of paragraph 2 in one sentence. Then give one detail that supports it.', 'Main idea: A lighthouse is a tall tower with a powerful light at the top. Detail: Special glass lenses made the beam visible more than twenty miles away.', ['My main idea is one complete sentence about all of paragraph 2.', 'My detail comes from paragraph 2.'], 'What do all the sentences in paragraph 2 describe?', 'Paragraph 2 describes what a lighthouse is and how its light worked.'],
            ],
        },
        {
            title: 'Sled Dogs: Athletes of the Snow',
            parts: [
                `In the far north, where snow covers the ground for much of the year, dogs have pulled sleds for thousands of years. Before there were snowmobiles and airplanes, sled dogs were the best way to carry people, food, and mail across frozen land.`,
                `Sled dogs are built for the job. Breeds like the Alaskan husky have thick double coats that keep them warm. Their tough paws grip the ice, and their bodies turn food into energy very well. A team of healthy sled dogs can run more than one hundred miles in a single day.`,
                `Every dog on a team has a job. The lead dogs run in front. They are smart and listen for commands like “gee” (turn right) and “haw” (turn left). The strong wheel dogs run closest to the sled and help steer it around curves. The dogs in between pull steadily mile after mile.`,
                `The most famous sled-dog run happened in 1925. Children in Nome, Alaska, were sick with a dangerous illness called diphtheria, and the town needed medicine fast. Teams of dogs and their drivers raced the medicine nearly 700 miles through blizzards in about five and a half days. A dog named Balto led the final team into town.`,
                `Today, sled dogs still race. The Iditarod race in Alaska follows part of the old trail each March. Mushers, the people who drive the sleds, take great care of their dogs, checking their paws and feeding them well. The dogs seem to love to run.`,
            ],
            qs: [
                ['mc', 'What is the main idea of the article?', 'Sled dogs are strong, skilled animals that have helped people in snowy places for a long time.', ['A dog named Balto led a team into Nome.', 'Dogs make good pets for families.', 'The Iditarod is held each March.'], 'Which choice covers all five paragraphs — the past, their bodies, their jobs, and today?', 'Every paragraph is about what sled dogs can do and how they help. Balto and the Iditarod are single details; “dogs make good pets” is off topic.'],
                ['mc', 'What is paragraph 3 mostly about?', 'the different jobs of the dogs on a team', ['the meaning of “gee” and “haw”', 'how sled dogs stay warm', 'the 1925 medicine run'], 'Read the first sentence of paragraph 3.', 'Paragraph 3 begins “Every dog on a team has a job” and describes lead dogs, wheel dogs and the dogs between.'],
                ['mc', 'Which detail supports the idea that sled dogs are “built for the job”?', 'Their thick double coats keep them warm.', ['Mushers check the dogs’ paws.', 'Balto led the final team.', 'The Iditarod follows an old trail.'], 'Look in paragraph 2.', 'A warm double coat is a body feature that makes them good at pulling sleds in the cold.'],
                ['mc', 'Which detail does NOT support the main idea of paragraph 4?', 'The Iditarod race is held each March.', ['Children in Nome were sick.', 'Teams raced the medicine nearly 700 miles.', 'The run took about five and a half days.'], 'Paragraph 4 is about the 1925 medicine run.', 'The Iditarod is from paragraph 5 and is about racing today, not the 1925 run.'],
                ['mc', 'Why is paragraph 4 important to the article?', 'It gives a famous example of sled dogs helping people.', ['It explains how to train a puppy.', 'It tells what mushers feed their dogs.', 'It describes how snowmobiles work.'], 'How does the story of Nome connect to the main idea?', 'The medicine run is a real example that proves sled dogs helped people in snowy places.'],
                ['open', 'Write the main idea of paragraph 5 and two details that support it.', 'Main idea: Sled dogs still race today and are well cared for. Details: The Iditarod race in Alaska is held each March. Mushers check the dogs’ paws and feed them well.', ['My main idea covers all of paragraph 5.', 'I gave two details from paragraph 5.'], 'What two things does paragraph 5 tell about sled dogs today?', 'Paragraph 5 is about sled dogs today: they race in the Iditarod and are cared for by mushers.'],
            ],
        },
        {
            title: 'Coral Reefs: Cities Under the Sea',
            parts: [
                `A coral reef may look like a garden of colorful rocks, but it is actually alive. Reefs are built by tiny animals called coral polyps. Each polyp is soft and about the size of a pencil eraser. It builds a hard cup of limestone around its body for protection.`,
                `When polyps die, their hard cups stay behind, and new polyps grow on top. Over thousands of years, billions of these cups pile up and form a reef. The Great Barrier Reef near Australia is so big that astronauts can see it from space.`,
                `Coral reefs are like busy underwater cities. They cover less than one percent of the ocean floor, yet about one-fourth of all ocean animals live on or near them. Clownfish hide in sea anemones, sea turtles nibble on sponges, and octopuses tuck themselves into cracks in the coral.`,
                `Reefs help people, too. They act like walls that break up big waves before they reach the beach, protecting coastal towns during storms. Many families around the world depend on reef fish for food. Scientists have even found medicines in plants and animals that live on reefs.`,
                `Sadly, many reefs are in trouble. When ocean water gets too warm, corals turn white and can die. Pollution and careless fishing also harm them. People are working to protect reefs by keeping beaches clean, creating safe zones, and even growing new coral in underwater nurseries.`,
            ],
            qs: [
                ['mc', 'What is the article mostly about?', 'what coral reefs are, why they matter, and how they are in danger', ['how clownfish hide in sea anemones', 'animals that live in the ocean', 'how big the Great Barrier Reef is'], 'Pick the answer that covers all five paragraphs.', 'The article explains how reefs form, who lives there, how they help people and the dangers they face. The other choices are a detail, too broad, or one fact.'],
                ['mc', 'What is the main idea of paragraph 3?', 'Coral reefs are home to a huge number of ocean animals.', ['Clownfish hide in sea anemones.', 'Reefs cover less than one percent of the ocean floor.', 'Octopuses hide in cracks.'], 'What do the clownfish, turtles and octopuses have in common?', 'All the details show how many animals live on reefs, which is why the author calls them “busy underwater cities.”'],
                ['mc', 'Which detail supports the idea that reefs help people?', 'Reefs break up big waves before they reach the beach.', ['Coral polyps are the size of a pencil eraser.', 'Warm water can turn coral white.', 'Sea turtles nibble on sponges.'], 'Look in paragraph 4.', 'Breaking up waves protects coastal towns, so it is a way reefs help people.'],
                ['mc', 'What is the topic sentence of paragraph 5?', 'Sadly, many reefs are in trouble.', ['When ocean water gets too warm, corals turn white and can die.', 'Pollution and careless fishing also harm them.', 'People are working to protect reefs.'], 'Which sentence do the others explain?', 'The first sentence states the idea; the next sentences explain the troubles and the solutions.'],
                ['mc', 'Which sentence would best fit in paragraph 2?', 'Some reefs alive today began growing more than 5,000 years ago.', ['Many reef fish are bright yellow.', 'Coral needs clean water to stay healthy.', 'Beaches are fun places to visit.'], 'Paragraph 2 is about how reefs slowly build up over time.', 'A fact about how long reefs take to grow fits paragraph 2’s main idea.'],
                ['open', 'In two or three sentences, tell the main idea of the article and two details that support it.', 'Coral reefs are living underwater cities that are important to animals and people but are in danger. About one-fourth of ocean animals live on or near reefs. Warm water and pollution can kill coral.', ['My main idea covers the whole article.', 'I included two details from different paragraphs.'], 'Think: what are reefs, why do they matter, and what is happening to them?', 'A strong answer names reefs as important, living places that need protection, with two details as proof.'],
            ],
        },
        {
            title: 'Giant Sequoias: Kings of the Forest',
            parts: [
                `In the mountains of California grow some of the largest living things on Earth: giant sequoia trees. The biggest one, called General Sherman, is about 275 feet tall — taller than a 25-story building. Its trunk is so wide that it would take about twenty kids holding hands to reach around it.`,
                `Giant sequoias also live for an amazingly long time. Many are more than 2,000 years old. Some of the trees alive today were already tall when the ancient Romans were building their roads.`,
                `A sequoia’s bark helps it live so long. The bark can be up to two feet thick and feels soft and spongy. It does not burn easily, so it protects the tree during forest fires. It also contains a chemical that keeps insects and diseases away.`,
                `Surprisingly, sequoias need fire. Their seeds are about the size of oatmeal flakes and are locked inside small cones. The heat of a fire helps the cones open and drop seeds. Fire also clears away bushes and leaves, so the seeds can land on bare soil and get plenty of sunlight.`,
                `Long ago, many sequoias were cut down for lumber. Then people decided these giants needed protection. Today, most of them grow in national parks and forests, where visitors can walk among the ancient trees and stand in their enormous shadows.`,
            ],
            qs: [
                ['mc', 'What is the main idea of the article?', 'Giant sequoias are huge, very old trees with special features that help them survive.', ['General Sherman is about 275 feet tall.', 'Many trees grow in California.', 'Sequoia seeds are the size of oatmeal flakes.'], 'Which choice fits every paragraph?', 'The article tells how big, how old and how tough sequoias are, and how they are protected. The other choices are single details or too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'how the sequoia’s bark protects it', ['how fire opens sequoia cones', 'how tall General Sherman is', 'why sequoias need sunlight'], 'Read the first sentence of paragraph 3.', 'Paragraph 3 starts “A sequoia’s bark helps it live so long” and explains how the bark protects the tree.'],
                ['mc', 'Which detail supports the idea that sequoias “need fire”?', 'The heat of a fire helps the cones open and drop seeds.', ['The bark can be two feet thick.', 'Many are more than 2,000 years old.', 'Visitors walk among the trees.'], 'Look in paragraph 4.', 'Fire opening the cones shows why sequoias need fire to make new trees.'],
                ['mc', 'Which detail from paragraph 1 best supports the idea that sequoias are giant?', 'It would take about twenty kids holding hands to reach around the trunk.', ['They grow in the mountains of California.', 'Some were tall when the Romans built roads.', 'Most grow in national parks today.'], 'Which detail shows size?', 'Twenty kids holding hands shows how huge the trunk is.'],
                ['mc', 'Which is the best other title for the article?', 'Ancient Giants of California', ['Thick, Spongy Bark', 'Trees of the World', 'How to Put Out a Forest Fire'], 'A good title fits the whole article.', '“Ancient Giants of California” covers size, age and place. The others are too narrow, too broad, or off topic.'],
                ['open', 'Write the main idea of paragraph 3 in one sentence. Then give two details that support it.', 'Main idea: A sequoia’s thick bark protects it and helps it live a long time. Details: The bark does not burn easily, so it protects the tree in forest fires. It contains a chemical that keeps insects and diseases away.', ['My main idea covers all of paragraph 3.', 'I gave two details from paragraph 3.'], 'What does every sentence in paragraph 3 tell about?', 'Paragraph 3 is about how the bark protects the tree from fire, insects and disease.'],
            ],
        },
        {
            title: 'The Wonderful World of Mushrooms',
            parts: [
                `Mushrooms pop up on lawns after rain and grow on fallen logs in the forest. They may look like plants, but they are not. Mushrooms belong to a separate group of living things called fungi. Unlike plants, fungi cannot make their own food from sunlight.`,
                `The mushroom you see is only a small part of the living thing. Most of it is hidden underground as a web of thin white threads. These threads spread through the soil and take in food. In one forest in Oregon, a single fungus covers more than three square miles underground!`,
                `Fungi are nature’s recyclers. They break down dead leaves, fallen trees, and other dead material. As they do, they return nutrients to the soil so new plants can grow. Without fungi, forests would be buried under piles of dead wood.`,
                `Some mushrooms are delicious and are used in soups, pizza, and stir-fries. Others are very poisonous, and many poisonous mushrooms look almost exactly like safe ones. That is why you should never eat a wild mushroom unless an expert says it is safe.`,
                `Scientists are still learning about fungi. Medicines like penicillin come from a kind of fungus. Some fungi can even break down plastic. These small, quiet living things may help solve some big problems.`,
            ],
            qs: [
                ['mc', 'What is the article mostly about?', 'what fungi are and how they matter to nature and people', ['how to cook mushrooms in soup', 'living things in the forest', 'a giant fungus in Oregon'], 'Which choice covers all five paragraphs?', 'The article explains what mushrooms and fungi are, how they recycle, which are safe, and how they help science. The other choices are one detail or too broad.'],
                ['mc', 'What is the main idea of paragraph 3?', 'Fungi break down dead material and return nutrients to the soil.', ['Forests have many fallen trees.', 'Fungi grow on dead leaves.', 'New plants need sunlight.'], 'Read the topic sentence: “Fungi are nature’s recyclers.” What does it mean?', 'Paragraph 3 explains how fungi recycle dead things into nutrients for new plants.'],
                ['mc', 'Which detail supports the idea that most of a fungus is hidden?', 'Most of it is underground as a web of thin white threads.', ['Mushrooms pop up after rain.', 'Some mushrooms are used on pizza.', 'Penicillin comes from a fungus.'], 'Look in paragraph 2.', 'The underground threads are the hidden part of the fungus.'],
                ['mc', 'What is the main idea of paragraph 4?', 'Some mushrooms are safe to eat, but others are poisonous, so never eat a wild one.', ['Mushrooms are used in soups, pizza, and stir-fries.', 'Mushrooms pop up on lawns after rain.', 'Wild mushrooms are safe once they are cooked.'], 'Which choice covers both the safe and the poisonous mushrooms?', 'Paragraph 4 is about safe and poisonous mushrooms and the warning that follows. Soups and pizza are only one detail; the last choice is never said (and is dangerous!).'],
                ['mc', 'Which sentence would best fit in paragraph 5?', 'Researchers are also testing fungi to make building materials.', ['Mushrooms grow well in the dark.', 'Many mushrooms are brown.', 'Some people do not like mushrooms on pizza.'], 'Paragraph 5 is about scientists finding new uses for fungi.', 'Testing fungi for building materials is another new use, so it supports paragraph 5.'],
                ['open', 'Write the main idea of paragraph 1 in your own words. Then tell one way fungi are different from plants.', 'Main idea: Mushrooms look like plants but belong to a different group called fungi. Difference: Fungi cannot make their own food from sunlight.', ['My main idea covers all of paragraph 1.', 'I named a difference stated in the text.'], 'Read the last two sentences of paragraph 1.', 'Paragraph 1 says mushrooms are fungi, not plants, and that fungi cannot make food from sunlight.'],
            ],
        },
        {
            title: 'Bridges: How They Hold Up',
            parts: [
                `Every day, millions of people cross bridges without thinking about them. But each bridge has to hold up its own heavy weight plus the weight of all the cars, trucks, and people on it. Engineers use a few clever designs to make bridges strong.`,
                `The simplest bridge is a beam bridge. It is like a board laid across a stream, held up at each end. Beam bridges are easy to build, but they cannot be very long. If the beam stretches too far, it bends and sags in the middle, so long beam bridges need many supports underneath.`,
                `An arch bridge uses a curved shape. When weight presses down on the top, the arch pushes the weight outward along its curve and down into the ground at each end. The ancient Romans built stone arch bridges that are still standing after 2,000 years.`,
                `For the longest crossings, engineers build suspension bridges. Two tall towers hold up huge cables, and smaller cables hang down to hold the road. The Golden Gate Bridge in San Francisco is a famous suspension bridge. Its main span is 4,200 feet long.`,
                `You can test bridge shapes at home. Lay a sheet of paper across two books and add pennies until it sags. Then fold the paper like a fan and try again. The folded paper holds many more pennies — proof that shape makes a big difference.`,
            ],
            qs: [
                ['mc', 'What is the main idea of the article?', 'Engineers use different designs to make bridges strong.', ['The Golden Gate Bridge is 4,200 feet long.', 'People use roads, bridges, and tunnels.', 'Paper can hold pennies.'], 'Read the last sentence of paragraph 1.', 'Paragraph 1 ends with the main idea, and paragraphs 2–5 explain different designs and why shape matters.'],
                ['mc', 'What is paragraph 2 mostly about?', 'how beam bridges work and why they cannot be very long', ['how to cross a stream', 'why arches are strong', 'how cables hold up a road'], 'Which kind of bridge does paragraph 2 describe?', 'Paragraph 2 explains beam bridges: what they are and their weakness.'],
                ['mc', 'Which detail supports the idea that arch bridges are strong?', 'Roman stone arch bridges are still standing after 2,000 years.', ['A beam bridge is like a board across a stream.', 'Suspension bridges have tall towers.', 'Folded paper holds more pennies.'], 'Look in paragraph 3.', 'Bridges that last 2,000 years prove how strong arches are.'],
                ['mc', 'Why did the author include paragraph 5?', 'to show with an experiment that shape makes a bridge stronger', ['to tell about the Golden Gate Bridge', 'to explain how to save pennies', 'to describe Roman bridges'], 'What does the last sentence of paragraph 5 say?', 'The penny test supports the main idea that design and shape make bridges strong.'],
                ['mc', 'Which sentence would best fit in paragraph 4?', 'The cables of a suspension bridge are made of thousands of thin steel wires.', ['Stone is a heavy building material.', 'Some bridges are painted green.', 'People like to walk across bridges.'], 'Paragraph 4 is about suspension bridges.', 'A detail about suspension-bridge cables supports paragraph 4.'],
                ['open', 'Choose one kind of bridge from the article. Write a main idea sentence about it and two supporting details.', 'Main idea: Suspension bridges are used for the longest crossings. Details: Two tall towers hold up huge cables. Smaller cables hang down to hold up the road.', ['I wrote a main idea sentence about one kind of bridge.', 'I gave two details from that paragraph.'], 'Paragraphs 2, 3 and 4 each describe one kind of bridge.', 'Any of the three bridges works if the main idea covers that paragraph and the details come from it.'],
            ],
        },
        {
            title: 'The Water Cycle: Earth’s Great Recycler',
            parts: [
                `The water you drank today might once have been part of a cloud, a glacier, or even a puddle a dinosaur stepped in. That is because Earth’s water moves in a never-ending loop called the water cycle. The same water is used again and again.`,
                `The cycle is powered by the sun. When the sun heats oceans, lakes, and rivers, some of the water turns into an invisible gas called water vapor. This is called evaporation. Plants add water vapor to the air, too, through tiny holes in their leaves.`,
                `As water vapor rises, the air around it gets colder. The cold air turns the vapor back into tiny droplets of liquid water. This is called condensation. Billions of these droplets gather together to form clouds.`,
                `When the droplets in a cloud bump together and grow too heavy, they fall back to Earth as rain, snow, sleet, or hail. This is called precipitation. Some of it soaks into the ground, and some runs into rivers that flow back to the ocean.`,
                `Then the sun heats the water again, and the cycle starts over. Because of the water cycle, Earth has never run out of water — even after billions of years.`,
            ],
            qs: [
                ['mc', 'What is the article mostly about?', 'how Earth’s water moves in a loop and is used again and again', ['how clouds form', 'why people should drink water', 'what dinosaurs drank'], 'Which choice covers all the steps described?', 'The article explains the whole loop: evaporation, condensation, precipitation and starting over. Cloud-forming is only one step.'],
                ['mc', 'What is the main idea of paragraph 3?', 'Water vapor cools and turns into droplets that form clouds.', ['Clouds are made of billions of droplets.', 'Air gets colder as you go up.', 'Rain falls from clouds.'], 'Find the special word in paragraph 3 and what it means.', 'Paragraph 3 explains condensation: vapor cools into droplets that make clouds.'],
                ['mc', 'Which detail supports the idea that the sun powers the water cycle?', 'The sun heats oceans and lakes, turning some water into vapor.', ['Some rain soaks into the ground.', 'Droplets bump together in clouds.', 'Snow and hail are kinds of precipitation.'], 'Look in paragraph 2.', 'The sun’s heat causes evaporation, which drives the cycle.'],
                ['mc', 'Which detail does NOT belong with the main idea of paragraph 4?', 'Plants give off water vapor through their leaves.', ['Heavy droplets fall as rain or snow.', 'Some water soaks into the ground.', 'Rivers flow back to the ocean.'], 'Paragraph 4 is about water falling back to Earth.', 'Plants giving off vapor is part of paragraph 2 (water going up), not paragraph 4.'],
                ['mc', 'Which sentence from the article best states the main idea of the whole article?', 'The same water is used again and again.', ['This is called condensation.', 'The cycle is powered by the sun.', 'Some of it soaks into the ground.'], 'Look for the sentence that sums up everything.', 'The idea that water is used again and again in a loop is what the whole article explains.'],
                ['open', 'Write a summary sentence for paragraph 2 and one detail that supports it.', 'Main idea: The sun heats water so it evaporates into water vapor. Detail: When the sun heats oceans, lakes and rivers, some water turns into an invisible gas.', ['My sentence covers all of paragraph 2.', 'My detail comes from paragraph 2.'], 'What is the special word in paragraph 2?', 'Paragraph 2 is about evaporation, powered by the sun.'],
            ],
        },
        {
            title: 'Amazing Animal Journeys',
            parts: [
                `Every year, millions of animals leave their homes and travel long distances, sometimes across whole oceans or continents. This kind of regular, round-trip journey is called migration. Animals migrate to find food, warmer weather, or a safe place to raise their young.`,
                `The champion traveler is a small seabird called the Arctic tern. It spends the northern summer in the Arctic, then flies all the way to Antarctica for the southern summer. Because it zigzags to follow the wind, one tern may fly about 44,000 miles in a single year. Over its lifetime, that adds up to the distance to the moon and back — about three times!`,
                `On land, caribou in Alaska and Canada make one of the longest migrations of any land animal. Huge herds walk hundreds of miles each spring to reach the open tundra, where there is fresh grass and fewer biting insects. The mothers give birth there, and in the fall the herds walk back to the forests.`,
                `Salmon make a different kind of trip. They hatch in freshwater streams, swim down to the ocean, and live there for several years. Then they return to the very stream where they hatched. Scientists believe salmon find their way partly by smell, remembering the special scent of their home stream.`,
                `How do migrating animals know where to go? Scientists are still studying this question. Some birds seem to use the sun and stars like a map. Others can sense Earth’s magnetism, almost as if they carry a built-in compass. Many animals also learn the route by following older members of their group.`,
                `Migration is not easy. Animals must cross storms, roads, dams, and long stretches with little food. Still, these journeys help them survive, and they remain some of the most amazing events in nature.`,
            ],
            qs: [
                ['mc', 'What is the main idea of the whole article?', 'Many animals make long, difficult journeys to survive, and they have special ways to find their way.', ['The Arctic tern flies about 44,000 miles in a year.', 'Animals live in many different places.', 'Salmon are the best travelers in the world.'], 'Which choice covers the terns, caribou, salmon AND how animals find their way?', 'The article describes several migrations, how animals navigate, and why they make the trip. The tern fact is one detail; “animals live in many places” is too broad; salmon are never called the best.'],
                ['mc', 'What is paragraph 4 mostly about?', 'how salmon return to the stream where they hatched', ['how long salmon live in the ocean', 'why the ocean is salty', 'how caribou find grass'], 'What is special about the salmon’s trip?', 'Paragraph 4 explains the salmon’s trip from stream to ocean and back home, and how smell may guide them.'],
                ['mc', 'Which detail supports the idea that animals have different ways of finding their way?', 'Some birds can sense Earth’s magnetism, like a built-in compass.', ['Caribou walk to the tundra in spring.', 'Animals must cross roads and dams.', 'Terns spend the summer in the Arctic.'], 'Look in paragraph 5.', 'Sensing magnetism is one of the ways animals find their route. The other details are about where animals go or what is hard about the trip.'],
                ['mc', 'Which sentence is the topic sentence of paragraph 2?', 'The champion traveler is a small seabird called the Arctic tern.', ['It spends the northern summer in the Arctic.', 'One tern may fly about 44,000 miles in a single year.', 'That adds up to the distance to the moon and back.'], 'Which sentence do the others give details about?', 'The first sentence names the tern as the champion; the rest give the facts that prove it.'],
                ['mc', 'Which sentence would best fit in paragraph 6?', 'Some young animals do not survive their first long trip.', ['Arctic terns have black caps on their heads.', 'Salmon can be pink or red inside.', 'Caribou have wide hooves.'], 'Paragraph 6 is about how hard migration is.', 'A detail about young animals not surviving shows that migration is difficult.'],
                ['open', 'Choose one animal from the article. Write a main idea sentence about its journey and two supporting details.', 'Main idea: Caribou make one of the longest migrations of any land animal. Details: Herds walk hundreds of miles each spring to the tundra for fresh grass. The mothers give birth there, and the herds return to the forests in the fall.', ['My main idea is about one animal’s journey.', 'I gave two details from that paragraph.'], 'Paragraphs 2, 3 and 4 each describe one animal.', 'Any of the three animals works if the details come from its paragraph.'],
            ],
        },
        {
            title: 'The Machine That Spread Ideas',
            parts: [
                `Imagine a world where every book had to be copied by hand. For a long time, that was how books were made in Europe. Workers called scribes wrote each page with a pen dipped in ink. Copying one long book could take a year or more, so books were rare and very expensive. Only rich people, churches, and some schools owned them.`,
                `Around 1440, a German metalworker named Johannes Gutenberg changed all that. He built a printing press that used movable type. Each letter was a small block of metal. Workers lined up the letters to spell out a page, covered them with ink, and pressed paper on top. When a page was finished, the letters could be taken apart and used again for the next page.`,
                `Gutenberg’s press was fast. A team of workers could print hundreds of copies of a page in a single day — far more than a scribe could write in months. His most famous project was a beautiful Bible, printed around 1455. About 180 copies were made, and some still exist today in museums and libraries.`,
                `Within fifty years, printing shops had opened in hundreds of cities across Europe. Millions of books were printed. Because books now cost much less, more people could buy them, and more people learned to read. Printers in Venice, Paris, and London turned out books in many languages, and prices kept falling.`,
                `The printing press also helped ideas travel. Scientists could share their discoveries with others far away. News, maps, poems, and stories spread from city to city. Many historians call the printing press one of the most important inventions in history, because it put knowledge into the hands of ordinary people.`,
            ],
            qs: [
                ['mc', 'What is the article mostly about?', 'how Gutenberg’s printing press made books cheaper and helped knowledge spread', ['how scribes dipped pens in ink', 'the history of all inventions', 'why the Gutenberg Bible is in museums'], 'Which choice covers the problem, the invention, and what it changed?', 'The article explains how books were made before, Gutenberg’s invention, and its huge effects. The other choices are a detail, too broad, or one fact.'],
                ['mc', 'What is the main idea of paragraph 1?', 'Before printing, books were copied by hand, so they were rare and expensive.', ['Scribes used pens dipped in ink.', 'Churches owned books.', 'Some books took a year to copy.'], 'What do all the details in paragraph 1 add up to?', 'Hand copying, slow work, and only rich owners all show that books were rare and costly before printing.'],
                ['mc', 'Which detail best supports the idea that the press was fast?', 'Workers could print hundreds of copies of a page in a single day.', ['Each letter was a small block of metal.', 'Gutenberg was a German metalworker.', 'About 180 Bibles were made.'], 'Look in paragraph 3.', 'Hundreds of copies in one day, compared with months for a scribe, proves the press was fast.'],
                ['mc', 'Which detail does NOT support the main idea of paragraph 2?', 'Some copies of the Bible are in museums today.', ['Each letter was a small block of metal.', 'Workers lined up letters, inked them, and pressed paper on top.', 'The letters could be used again for the next page.'], 'Paragraph 2 is about how movable type worked.', 'The museum detail comes from paragraph 3 and is about the Bible, not how the press worked.'],
                ['mc', 'Which is the best other title for this article?', 'How Printing Changed the World', ['Metal Letters', 'Famous People in History', 'Making Ink'], 'A good title fits the whole article.', '“How Printing Changed the World” covers the invention and its effects. The others are too narrow, too broad, or off topic.'],
                ['open', 'Write the main idea of paragraph 5 and two details that support it.', 'Main idea: The printing press helped ideas travel and spread knowledge to ordinary people. Details: Scientists could share their discoveries with people far away. News, maps, poems and stories spread from city to city.', ['My main idea covers all of paragraph 5.', 'I gave two details from paragraph 5.'], 'What does the first sentence of paragraph 5 say?', 'Paragraph 5 is about the press helping ideas and knowledge spread.'],
            ],
        },
        {
            title: 'Your Hardworking Heart',
            parts: [
                `Make a fist. That is about the size of your heart. This small but powerful muscle sits in your chest, a little to the left of center, and it works every second of your life without ever taking a break.`,
                `The heart’s job is to pump blood through your body. Blood carries oxygen from your lungs and nutrients from your food to every cell. It also picks up waste, like carbon dioxide, and carries it away. Without a steady flow of blood, your cells could not survive.`,
                `Your heart has four rooms, called chambers. The two upper chambers receive blood, and the two lower chambers pump it out. The right side sends blood to the lungs to pick up oxygen. The left side, which is stronger, pumps that fresh blood out to the rest of the body. Little flaps called valves open and close to keep the blood moving in one direction. The “lub-dub” sound of a heartbeat is the sound of these valves snapping shut.`,
                `The blood travels through a huge network of tubes called blood vessels. Arteries carry blood away from the heart, and veins carry it back. If all the blood vessels in one adult were laid end to end, they would stretch around the Earth more than twice!`,
                `You can help your heart stay strong. Exercise such as running, swimming, and biking makes the heart muscle stronger, just like lifting weights builds arm muscles. Eating fruits, vegetables, and whole grains, and getting enough sleep, help too.`,
                `By the time you are an adult, your heart will have beaten more than a billion times. That is a lot of hard work from a muscle the size of your fist.`,
            ],
            qs: [
                ['mc', 'What is the main idea of the whole article?', 'The heart is a hardworking muscle that pumps blood through the body, and we can help keep it strong.', ['The heart has four chambers.', 'The human body has many parts.', 'Arteries carry blood away from the heart.'], 'Which choice covers what the heart is, how it works, and how to care for it?', 'The article explains the heart’s job, its parts, the blood vessels, and how to keep it healthy. The other choices are details or too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'how the heart’s chambers and valves move the blood', ['why the left side is stronger', 'what the lungs do', 'how big the heart is'], 'What parts of the heart does paragraph 3 describe?', 'Paragraph 3 explains the four chambers, the two sides, and the valves that keep blood moving.'],
                ['mc', 'Which detail supports the idea that blood vessels form a huge network?', 'Laid end to end, they would stretch around the Earth more than twice.', ['The heart is about the size of a fist.', 'Valves make a “lub-dub” sound.', 'Exercise makes the heart stronger.'], 'Look in paragraph 4.', 'Stretching around the Earth twice shows how enormous the network is.'],
                ['mc', 'Which sentence states the main idea of paragraph 5?', 'You can help your heart stay strong.', ['Exercise makes the heart muscle stronger.', 'Eating fruits and vegetables helps.', 'Getting enough sleep helps too.'], 'Which sentence do the others explain?', 'The first sentence is the topic sentence; exercise, food and sleep are the details.'],
                ['mc', 'Which sentence would best fit in paragraph 2?', 'Blood also carries cells that help fight germs.', ['Swimming is fun in the summer.', 'The heart is on the left side of the chest.', 'Some people have a fast heartbeat.'], 'Paragraph 2 is about what blood carries and why it matters.', 'Germ-fighting cells are another thing blood carries, so it supports paragraph 2.'],
                ['open', 'In two or three sentences, tell the main idea of the article and two details that support it.', 'The heart is a strong muscle that works nonstop to pump blood around the body. It has four chambers and valves that keep blood moving one way. Exercise and healthy food help keep it strong.', ['My main idea covers the whole article.', 'I gave two details from different paragraphs.'], 'Think: what is the heart, how does it work, and how do we care for it?', 'Strong answers name the heart’s job and two details from different paragraphs.'],
            ],
        },
        {
            title: 'Layers of the Rain Forest',
            parts: [
                `A tropical rain forest is like a tall apartment building for living things. Different plants and animals live on different “floors,” called layers. Each layer has its own amount of light, rain, and food, so each is home to different creatures.`,
                `At the very top is the emergent layer. Here, a few giant trees poke out above the rest of the forest, some more than 200 feet tall. They get the most sunlight but also face strong winds. Eagles build nests in these treetops, and some bats and butterflies live here too.`,
                `Just below is the canopy, a thick roof of leaves and branches. The canopy is the busiest layer of all. It catches most of the sunlight and rain, and it is full of fruit, flowers, and seeds. Monkeys swing through the branches, toucans and parrots eat fruit, and sloths hang upside down for hours.`,
                `Under the canopy is the understory. Very little sunlight reaches it, so the plants here have large leaves to catch whatever light they can. Jaguars rest on the branches, tree frogs cling to leaves, and many insects hide in the shadows.`,
                `The forest floor is at the bottom. It is dark, warm, and damp, because only about two percent of the sunlight makes it all the way down. Few plants grow here. Instead, fallen leaves and fruit rot quickly, helped by insects, worms, and fungi. Giant anteaters and many beetles search for food in the leaf litter.`,
                `From top to bottom, the layers depend on each other. Seeds dropped by canopy animals grow on the forest floor, and nutrients from rotting leaves feed the giant trees. Together, the four layers make the rain forest one of the richest places on Earth.`,
            ],
            qs: [
                ['mc', 'What is the main idea of the article?', 'A rain forest has four layers, each home to different living things, and the layers depend on each other.', ['Monkeys and toucans live in the canopy.', 'Forests grow in many parts of the world.', 'The forest floor is dark and damp.'], 'Which choice covers all four layers and the last paragraph?', 'The article describes each layer and how they work together. The other choices are details or too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'the canopy, the busiest layer', ['how sloths hang upside down', 'why parrots eat fruit', 'the tallest trees in the forest'], 'Which layer does paragraph 3 describe?', 'Paragraph 3 describes the canopy and the many animals that live there.'],
                ['mc', 'Which detail supports the idea that the understory gets little light?', 'Its plants have large leaves to catch whatever light they can.', ['Jaguars rest on the branches.', 'Tree frogs cling to leaves.', 'Eagles build nests in the treetops.'], 'Look in paragraph 4.', 'Big leaves are a way to catch scarce light, which shows that light is limited there.'],
                ['mc', 'Which detail does NOT belong with the main idea of paragraph 5?', 'Eagles build nests in the treetops.', ['Only about two percent of the sunlight reaches the ground.', 'Fallen leaves and fruit rot quickly.', 'Giant anteaters search the leaf litter.'], 'Paragraph 5 is about the forest floor.', 'Eagles nest in the emergent layer at the top (paragraph 2), not on the forest floor.'],
                ['mc', 'Which sentence best states the main idea of paragraph 6?', 'From top to bottom, the layers depend on each other.', ['Seeds dropped by canopy animals grow on the forest floor.', 'Nutrients from rotting leaves feed the giant trees.', 'There are four layers.'], 'Which sentence do the others explain?', 'The first sentence is the main idea; the seeds and nutrients are examples of how the layers depend on each other.'],
                ['open', 'Choose one layer. Write a main idea sentence about it and two supporting details from the article.', 'Main idea: The forest floor is the dark, damp bottom layer of the rain forest. Details: Only about two percent of the sunlight reaches it. Fallen leaves rot quickly with help from insects, worms and fungi.', ['My main idea is about one layer.', 'My two details come from that layer’s paragraph.'], 'Paragraphs 2 through 5 each describe one layer.', 'Any layer works if the details come from its paragraph.'],
            ],
        },
    ];

    // ── Stories (grade 3–5) ──
    const STORIES = [
        {
            title: 'Marisol’s Lemonade Plan',
            parts: [
                `When Marisol visited the animal shelter with her aunt, she met a shy brown dog named Pepper. A volunteer explained that the shelter needed money for blankets, food, and medicine. Marisol decided right then that she would help.`,
                `At home, she made a plan. She would sell lemonade every Saturday for a month and give every penny to the shelter. Her dad helped her build a stand out of an old table and a cardboard sign that said LEMONADE FOR PUPPIES — 50¢.`,
                `The first Saturday was a disaster. It was cloudy and cool, and only three people stopped. Marisol earned just a dollar fifty. “Maybe nobody wants lemonade,” she sighed.`,
                `Instead of quitting, Marisol made changes. She added warm cocoa for chilly days and made a poster with a photo of Pepper. She asked her friends Theo and June to help. They moved the stand to the corner near the park, where more people walked by.`,
                `By the end of the month, the friends had earned $86. Marisol proudly handed the money to the shelter director, who used it to buy new blankets. A week later, Marisol got a letter with good news: Pepper had been adopted by a family with a big backyard.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'A girl works hard and solves problems to raise money for an animal shelter.', ['A girl’s first Saturday selling lemonade goes badly.', 'Kids like to sell things.', 'A dog named Pepper gets adopted by a family.'], 'Which choice tells about the beginning, middle and end?', 'The whole story follows Marisol’s plan to help the shelter, her problems and her success. The bad Saturday and Pepper’s adoption are single parts.'],
                ['mc', 'What is paragraph 4 mostly about?', 'the changes Marisol made to sell more', ['how cold it was that day', 'how Theo and June became friends', 'what the shelter bought'], 'What does Marisol do “instead of quitting”?', 'Paragraph 4 lists her changes: cocoa, a poster, helpers and a better spot.'],
                ['mc', 'Which detail best supports the idea that Marisol did not give up?', 'She added cocoa, made a poster, and moved her stand.', ['Her dad helped her build a stand.', 'She met a dog named Pepper.', 'The shelter director bought blankets.'], 'Look for what she did after the bad first day.', 'Making changes after a bad first day shows she kept trying.'],
                ['mc', 'Which detail does NOT support the main idea of paragraph 3?', 'Her friends Theo and June helped her.', ['It was cloudy and cool.', 'Only three people stopped.', 'She earned just a dollar fifty.'], 'Paragraph 3 is about the disappointing first Saturday.', 'Theo and June helped later, in paragraph 4. The other details explain why the first day went badly.'],
                ['mc', 'Which is the best other title for this story?', 'A Month of Lemonade for Pepper', ['The Cardboard Sign', 'Fun Summer Jobs', 'How to Make Lemonade'], 'A good title fits the whole story.', 'This title covers the month-long plan and the reason for it. The others are too narrow, too broad, or wrong.'],
                ['open', 'In one or two sentences, tell what the story is mostly about. Include two important details.', 'Marisol sells lemonade for a month to raise money for an animal shelter. After a bad first day, she makes changes and earns $86, which buys blankets for the animals.', ['I told the main idea of the whole story.', 'I included two important details, not small ones.'], 'Who is the story about, what does she want, and how does it turn out?', 'The best answers name Marisol’s goal, her problem and how she solved it.'],
            ],
        },
        {
            title: 'The New Goalie',
            parts: [
                `When Coach Patel asked who wanted to try being goalie, the whole soccer team went quiet. Their goalie had moved away, and nobody wanted the job. Finally, Andre raised his hand — mostly because he felt bad for the coach.`,
                `Andre’s first game in the goal was rough. He dove the wrong way twice, and the other team won 4 to 1. On the bus ride home, he stared out the window and wondered why he had ever volunteered.`,
                `That night, his older cousin Rae came over. Rae had been a goalie in high school. “Everyone gets scored on,” she said. “The trick is to watch the ball, not the kicker’s eyes.” She set up two trash cans in the backyard and kicked shot after shot at him until the porch light came on.`,
                `Andre practiced with Rae three nights a week. He learned to stay low, keep his hands ready, and push off fast. Little by little, he started stopping more shots. His teammates noticed, and they started cheering for him at practice.`,
                `In the last game of the season, the score was tied when the other team got a penalty kick. Andre watched the ball, not the kicker. He leaped to his left and knocked it away. His team won in the final minute, and his teammates carried him off the field on their shoulders.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Andre works hard with help from his cousin and becomes a good goalie.', ['Andre dives the wrong way in his first game.', 'Soccer is a popular sport.', 'Rae was a goalie in high school.'], 'Which choice covers the whole story from start to finish?', 'The story follows Andre from a rough start, through practice, to saving a big kick. The other choices are one detail, too broad, or about another character.'],
                ['mc', 'What is paragraph 2 mostly about?', 'Andre’s disappointing first game as goalie', ['the bus ride home', 'how the other team scored', 'why Andre volunteered'], 'How did the first game go, and how did Andre feel?', 'Paragraph 2 tells how badly the first game went and how Andre felt afterward.'],
                ['mc', 'Which detail supports the idea that Andre worked hard to improve?', 'He practiced with Rae three nights a week.', ['He raised his hand to be goalie.', 'The other team won 4 to 1.', 'His team won in the final minute.'], 'Look in paragraph 4.', 'Practicing three nights a week shows hard work.'],
                ['mc', 'Which detail from paragraph 3 helped Andre the most in the last game?', 'Rae told him to watch the ball, not the kicker’s eyes.', ['Rae set up two trash cans.', 'The porch light came on.', 'Rae had played in high school.'], 'What did Andre do during the penalty kick?', 'In paragraph 5 he “watched the ball, not the kicker” — exactly Rae’s advice.'],
                ['mc', 'Which is the best other title for this story?', 'From Nervous to Hero', ['Two Trash Cans', 'Sports Stories', 'The Bus Ride Home'], 'Which title fits the whole story?', 'Andre changes from unsure to a hero over the whole story. The other titles are too narrow or too broad.'],
                ['open', 'Write one sentence that tells the main idea of the story. Then give two details that support it.', 'Main idea: With practice and help from his cousin, Andre goes from a struggling goalie to the hero of the last game. Details: He practiced with Rae three nights a week. He blocked a penalty kick to help his team win.', ['My main idea covers the whole story.', 'My two details support my main idea.'], 'Think about how Andre changes from paragraph 2 to paragraph 5.', 'Strong answers name the change in Andre and the practice that caused it.'],
            ],
        },
        {
            title: 'The Garden Thief',
            parts: [
                `Room 14 had worked on the school garden all spring. They planted lettuce, carrots, and bright orange marigolds. Every morning, someone checked to see what had sprouted.`,
                `One Monday, the class found trouble. The lettuce leaves were nibbled down to stubs, and two carrot tops were missing. Small round droppings were scattered between the rows. “Somebody is eating our garden!” cried Owen.`,
                `Ms. Kim turned the problem into a science lesson. The students studied the clues. They compared the droppings and the tiny tracks in the mud with pictures in a guidebook. The tracks had two long back feet and two small front feet. “It’s a rabbit,” Priya announced.`,
                `Next, the class brainstormed ways to protect the garden without hurting the rabbit. Some students wanted a scarecrow. Others wanted to plant extra lettuce to share. In the end, they voted to build a short wire fence and bury the bottom a few inches deep so the rabbit could not dig under it.`,
                `The fence worked. The lettuce grew back, and the carrots grew fat and long. And just outside the fence, the class planted a small patch of clover just for the rabbit, which they named Sir Nibbles.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'A class figures out what is eating their garden and finds a kind way to protect it.', ['Owen shouts that someone is eating the garden.', 'Gardens need water and sun.', 'The class plants marigolds.'], 'Which choice includes the problem and how it was solved?', 'The story moves from the problem (something eating the garden) to solving it kindly (fence plus clover). The other choices are details or too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'how the students used clues to identify the animal', ['what a guidebook is', 'how rabbits hop', 'why Ms. Kim likes science'], 'What did the students do with the droppings and tracks?', 'Paragraph 3 shows the class studying clues and deciding it was a rabbit.'],
                ['mc', 'Which detail supports the idea that the class wanted to be kind to the rabbit?', 'They planted clover outside the fence just for the rabbit.', ['The lettuce was nibbled down to stubs.', 'They compared tracks with pictures.', 'The carrots grew fat and long.'], 'Look at the end of the story.', 'Planting food for the rabbit shows kindness.'],
                ['mc', 'Which sentence best states the main idea of paragraph 4?', 'The class came up with ideas and chose a fence to protect the garden without hurting the rabbit.', ['Some students wanted a scarecrow.', 'They buried the fence a few inches deep.', 'Others wanted extra lettuce.'], 'Which choice covers the brainstorming AND the decision?', 'This choice sums up the whole paragraph; the others are single ideas from it.'],
                ['mc', 'Which detail does NOT support the main idea of paragraph 2?', 'They planted lettuce, carrots, and marigolds.', ['The lettuce leaves were nibbled to stubs.', 'Two carrot tops were missing.', 'Small round droppings were scattered.'], 'Paragraph 2 is about the damage the class found.', 'Planting the garden happened in paragraph 1. The other details show the damage.'],
                ['open', 'Tell what the story is mostly about in one sentence. Then name two important details that support your sentence.', 'A class discovers a rabbit eating their garden and protects the plants with a fence while still giving the rabbit food. Details: They used tracks and droppings to identify the rabbit. They planted clover just for the rabbit.', ['My sentence tells the problem and the solution.', 'My two details are important, not tiny.'], 'Use the problem in paragraph 2 and the solution in paragraphs 4 and 5.', 'Strong answers include the problem, how they solved it, and that they were kind to the rabbit.'],
            ],
        },
        {
            title: 'Theo’s Volcano',
            parts: [
                `Theo had a big plan for the science fair. He wanted to build the biggest volcano the school had ever seen, taller than his little sister. He drew a design with a tall cardboard tube and a mountain made of newspaper and paste.`,
                `The building took a whole week. Paste dripped on the kitchen floor, and the newspaper strips stuck to everything, including the dog. By Friday, the mountain stood four feet tall. Theo painted it brown and gray and added a red stripe of “lava” down the side.`,
                `Then came the test. Theo poured baking soda into the tube and added a cup of vinegar. He heard a tiny fizz deep inside, but nothing came out of the top. The tube was so tall that the foam never reached the crater.`,
                `Theo was ready to give up until his grandmother asked a question. “Does a volcano need to be tall, or does it need to erupt?” Theo thought about it. He cut the tube shorter, put a narrow bottle inside, and added a squirt of dish soap to make more foam. This time, red foam bubbled out and poured down the sides.`,
                `At the science fair, Theo explained what had gone wrong and how he fixed it. The judges were impressed. They gave him a blue ribbon — not for the biggest volcano, but for the best problem solving.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Theo’s volcano does not work at first, but he fixes it and wins a prize for problem solving.', ['Theo’s volcano is four feet tall.', 'Science fairs are fun.', 'Paste sticks to Theo’s dog.'], 'Which choice tells the problem and how it ended?', 'The story is about Theo’s problem and how he solved it. The other choices are small details or too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'the test that failed because the tube was too tall', ['how to mix baking soda and vinegar', 'how Theo painted the volcano', 'why vinegar fizzes'], 'What happened when Theo tested his volcano?', 'Paragraph 3 explains the failed test and why it failed.'],
                ['mc', 'Which detail supports the idea that building the volcano was messy?', 'Paste dripped on the floor and newspaper strips stuck to the dog.', ['The mountain stood four feet tall.', 'He added a red stripe of lava.', 'He used a cardboard tube.'], 'Look in paragraph 2.', 'Dripping paste and strips stuck to the dog show the mess.'],
                ['mc', 'Which detail best shows why Theo won the blue ribbon?', 'He explained what had gone wrong and how he fixed it.', ['His volcano was taller than his sister.', 'He painted it brown and gray.', 'His grandmother asked him a question.'], 'Read the last paragraph carefully.', 'The ribbon was “for the best problem solving,” and he explained how he fixed his volcano.'],
                ['mc', 'Which is the best other title for this story?', 'Fixing the Volcano That Wouldn’t Erupt', ['The Red Stripe', 'Projects for School', 'Theo’s Grandmother'], 'Which title fits the whole story?', 'This title covers the problem and the fix. The others are too narrow, too broad, or about a side character.'],
                ['open', 'Write the main idea of paragraph 4 and one detail that supports it.', 'Main idea: With a question from his grandmother, Theo figured out how to make his volcano erupt. Detail: He cut the tube shorter and added dish soap, and red foam poured out.', ['My main idea covers all of paragraph 4.', 'My detail comes from paragraph 4.'], 'What changes in paragraph 4?', 'Paragraph 4 is about the solution: Theo rethinks his design and fixes it.'],
            ],
        },
        {
            title: 'Field Day in the Rain',
            parts: [
                `For weeks, the fourth graders had been counting down to Field Day. There would be a sack race, a water-balloon toss, and a giant tug-of-war against the fifth graders. But on the big morning, rain poured down in sheets.`,
                `Everyone groaned when the principal announced that the field was too muddy. “Field Day is canceled,” whispered Lucas. Some kids put their heads on their desks.`,
                `But the gym teacher, Mr. Reyes, had other ideas. He and the teachers pushed back the lunch tables in the cafeteria and set up stations all over the school. There was a hallway sock-skating race, a paper-airplane contest in the library, and a hula-hoop challenge in the gym.`,
                `The best event was the indoor tug-of-war. Mr. Reyes laid a long rope across the gym floor. The fourth graders pulled so hard that their sneakers squeaked. After three tries, they finally dragged the fifth graders over the line.`,
                `When the final bell rang, nobody wanted to leave. “That was better than a regular Field Day,” said Lucas, still out of breath. Outside, the rain was finally stopping, and a rainbow stretched over the soggy field.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'When rain ruins Field Day, the teachers move it indoors and the students have a great time.', ['The fourth graders win the tug-of-war.', 'Rain can spoil outdoor plans.', 'Lucas puts his head on his desk.'], 'Which choice includes the problem and how the day turned out?', 'The story moves from the rain problem to a fun indoor Field Day. The other choices are single details or too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'how the teachers set up indoor activities', ['how to fold a paper airplane', 'what the cafeteria looks like', 'why the field was muddy'], 'What did Mr. Reyes and the teachers do?', 'Paragraph 3 describes the stations the teachers set up around the school.'],
                ['mc', 'Which detail supports the idea that the students were disappointed at first?', 'Some kids put their heads on their desks.', ['There was a hula-hoop challenge.', 'A rainbow stretched over the field.', 'Their sneakers squeaked.'], 'Look in paragraph 2.', 'Putting their heads down shows disappointment.'],
                ['mc', 'Which detail best supports the idea that the indoor Field Day was a success?', 'When the final bell rang, nobody wanted to leave.', ['The principal said the field was too muddy.', 'Rain poured down in sheets.', 'There would be a sack race.'], 'Look at the last paragraph.', 'Not wanting to leave shows the students loved the day.'],
                ['mc', 'Which detail does NOT belong with the main idea of paragraph 4?', 'There was a paper-airplane contest in the library.', ['Mr. Reyes laid a rope across the gym.', 'The fourth graders pulled so hard their sneakers squeaked.', 'They dragged the fifth graders over the line.'], 'Paragraph 4 is about the tug-of-war.', 'The paper-airplane contest is from paragraph 3. The other details are about the tug-of-war.'],
                ['open', 'Write a sentence that tells what the story is mostly about. Then give two details that support it.', 'When rain canceled the outdoor Field Day, the teachers created indoor games and everyone had a great time. Details: There was sock-skating in the hallway and a tug-of-war in the gym. At the end, nobody wanted to leave.', ['My sentence covers the whole story.', 'I gave two important details.'], 'Think: problem, solution, how everyone felt.', 'Strong answers name the rain problem, the indoor solution and the happy ending.'],
            ],
        },
        {
            title: 'Big Brother Week',
            parts: [
                `When Grandma came to stay for a week, Dev’s parents gave him a new job. Every afternoon, he would help take care of his baby sister, Asha, while Grandma rested. Dev was nine, and he thought babies were boring.`,
                `On Monday, Asha cried the whole time. Dev tried making faces and shaking a rattle, but she only cried louder. Grandma showed him how to hold Asha on his shoulder and pat her back. In a few minutes, Asha burped loudly and stopped crying.`,
                `On Wednesday, Dev invented a game. He hid behind the couch and popped up saying, “Boo!” Asha squealed with laughter every time. He played it twenty times in a row, and he started laughing, too.`,
                `On Friday, Dev read his favorite comic book out loud, using silly voices for each character. Asha could not understand the words, but she stared at him and waved her arms. Grandma said babies love hearing the voices of people they trust.`,
                `When the week ended, Dev’s mom asked if he was glad his job was over. Dev shrugged. “Actually,” he said, “can I still read to her before bed?” Asha grabbed his finger and held on tight.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Dev helps care for his baby sister for a week and learns to enjoy being a big brother.', ['Dev plays peekaboo behind the couch.', 'Babies need a lot of care.', 'Grandma comes to visit and rests every afternoon.'], 'Which choice tells how Dev changes over the whole week?', 'The story follows Dev from thinking babies are boring to wanting to keep reading to Asha. The other choices are one event, too broad, or about another character.'],
                ['mc', 'What is paragraph 2 mostly about?', 'Dev learns how to stop Asha from crying', ['Dev’s rattle is broken', 'Grandma’s visit is too short', 'Asha likes funny faces'], 'What happens on Monday?', 'Paragraph 2 shows Dev’s first try failing and Grandma teaching him to burp Asha.'],
                ['mc', 'Which detail supports the idea that Dev began to enjoy his job?', 'He played the game twenty times and started laughing, too.', ['Dev was nine years old.', 'Grandma rested every afternoon.', 'Asha cried the whole time on Monday.'], 'Look at paragraph 3.', 'Laughing along with Asha shows he was having fun.'],
                ['mc', 'Which detail shows how Dev’s feelings changed by the end?', 'He asked if he could still read to Asha before bed.', ['He thought babies were boring.', 'He shook a rattle.', 'He used silly voices.'], 'Compare the first and last paragraphs.', 'At first Dev thought babies were boring; at the end he wants to keep reading to her.'],
                ['mc', 'Which is the best other title for this story?', 'Dev Becomes a Big Brother', ['The Comic Book', 'Families', 'The Loud Burp'], 'Which title fits the whole story?', 'The whole story is about Dev growing into his role as big brother.'],
                ['open', 'Write the main idea of the story in one sentence. Then give two details from different days that support it.', 'Main idea: During one week of helping with his baby sister, Dev learns that being a big brother is fun. Details: On Wednesday he played peekaboo and laughed with Asha. On Friday he read to her with silly voices.', ['My main idea covers the whole story.', 'My details come from two different days.'], 'Think about Dev on the first day and on the last day.', 'Strong answers show Dev’s change and give details from two days.'],
            ],
        },
        {
            title: 'Grandma’s Recipe Card',
            parts: [
                `Every winter, Lina’s grandmother made a pot of chicken soup so good that the whole family called it “Magic Soup.” This year, Grandma had moved to an apartment far away, and Lina missed the soup almost as much as she missed Grandma.`,
                `One snowy Saturday, Lina found an old index card tucked inside a cookbook. In faded handwriting, it said MAGIC SOUP at the top. But half the card was smudged, and some of the amounts were impossible to read.`,
                `Lina and her dad decided to try anyway. They chopped onions, carrots, and celery and simmered the chicken for hours. When they tasted it, something was missing. “It’s good,” Dad said, “but it’s not magic.”`,
                `Lina had an idea. She called Grandma on a video chat and held the card up to the camera. Grandma laughed. “The smudge says a squeeze of lemon and a handful of fresh dill,” she said. “That’s the magic.” She stayed on the call while they added the last ingredients.`,
                `That night, the whole family ate Magic Soup together, with Grandma still on the screen, eating her own bowl miles away. Lina copied the recipe onto a fresh card in her neatest handwriting so it would never fade again.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Lina works to make her grandmother’s special soup and gets help from Grandma to finish it.', ['Lina chops onions, carrots, and celery.', 'Families like to cook together.', 'Grandma moves to a new apartment.'], 'Which choice tells the problem and the solution?', 'The story is about Lina trying to make Magic Soup from a smudged recipe and finishing it with Grandma’s help. The other choices are details or too broad.'],
                ['mc', 'What is paragraph 2 mostly about?', 'Lina finds the recipe, but part of it cannot be read', ['how snow falls on Saturdays', 'how to use an index card', 'where Grandma lives'], 'What did Lina find, and what was wrong with it?', 'Paragraph 2 tells about the recipe card and the smudge that causes the problem.'],
                ['mc', 'Which detail supports the idea that the first try was not quite right?', '“It’s good,” Dad said, “but it’s not magic.”', ['They simmered the chicken for hours.', 'The card said MAGIC SOUP at the top.', 'Grandma laughed on the video chat.'], 'Look at paragraph 3.', 'Dad’s words show the soup was missing something.'],
                ['mc', 'What was the “magic” in the soup?', 'a squeeze of lemon and a handful of fresh dill', ['simmering the chicken for hours', 'onions, carrots, and celery', 'cooking it on a snowy day'], 'Look at what Grandma says in paragraph 4.', 'Grandma says the smudge said lemon and dill — “That’s the magic.”'],
                ['mc', 'Which detail does NOT support the main idea of paragraph 5?', 'Lina found the card inside a cookbook.', ['The family ate the soup together.', 'Grandma ate her own bowl on the screen.', 'Lina copied the recipe onto a fresh card.'], 'Paragraph 5 is about the family enjoying the soup and saving the recipe.', 'Finding the card happened in paragraph 2. The other details are from paragraph 5.'],
                ['open', 'Tell what the story is mostly about in one sentence. Then explain why Lina copied the recipe onto a fresh card.', 'Lina uses a smudged recipe card and a video call with Grandma to make the family’s Magic Soup. She copied the recipe so it would never fade again and the family could always make it.', ['My sentence covers the whole story.', 'I explained Lina’s reason using the text.'], 'Look at the last sentence of the story.', 'She copied it “so it would never fade again” — she wants to keep the family recipe safe.'],
            ],
        },
        {
            title: 'The Quiet Kid in Row Three',
            parts: [
                `Nobody in Mr. Grant’s class knew much about Hiro. He had moved from Japan in January, and he rarely spoke. At recess, he sat on the bench and drew in a small sketchbook.`,
                `One day, Sofia sat down beside him. She peeked at his drawing and gasped. It was a dragon so detailed that every scale seemed to shine. “You drew that?” she asked. Hiro nodded and turned the page to show her a robot, a castle, and a cat wearing a tiny crown.`,
                `Sofia had an idea. The class was making a comic book for the school library, but nobody could draw very well. She asked Hiro if he would be the artist. Hiro was quiet for a moment. Then he smiled and said, “Yes. I would like that.”`,
                `For two weeks, Sofia and the others wrote the story, and Hiro drew the pictures. He taught the class how to draw faces with different feelings, using only a few lines. His English got better as he worked, and the class learned some Japanese words from him.`,
                `When the comic book was finished, the librarian put it on display by the front desk. Kids lined up to read it. And at recess, Hiro was no longer alone on the bench. A small crowd gathered around him, asking him to draw just one more dragon.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'A quiet new student makes friends when his classmates discover his drawing talent.', ['Hiro draws a cat wearing a tiny crown.', 'Moving to a new country is hard.', 'The librarian puts a comic book on display.'], 'Which choice tells how things change for Hiro over the whole story?', 'Hiro goes from alone on the bench to surrounded by friends because of his art. The other choices are details or too broad.'],
                ['mc', 'What is paragraph 4 mostly about?', 'Hiro and the class working together on the comic book', ['how to draw faces', 'Japanese words', 'how long two weeks is'], 'What did everyone do for two weeks?', 'Paragraph 4 describes the class and Hiro working together and learning from each other.'],
                ['mc', 'Which detail supports the idea that Hiro was lonely at first?', 'At recess, he sat on the bench and drew by himself.', ['He drew a robot and a castle.', 'His English got better.', 'Kids lined up to read the comic.'], 'Look at paragraph 1.', 'Sitting alone at recess shows he had not made friends yet.'],
                ['mc', 'Which detail supports the idea that Hiro is a talented artist?', 'His dragon was so detailed that every scale seemed to shine.', ['He moved from Japan in January.', 'Sofia sat down beside him.', 'He said, “Yes. I would like that.”'], 'Look at paragraph 2.', 'The amazing detail in his dragon shows his talent.'],
                ['mc', 'Which is the best other title for this story?', 'Drawing New Friends', ['The Shiny Dragon', 'School Libraries', 'Learning Japanese'], 'Which title fits the whole story?', '“Drawing New Friends” fits Hiro’s art and his new friendships — the whole story.'],
                ['open', 'Write one sentence that tells the main idea of the story. Then give one detail from the beginning and one from the end that show how Hiro’s life changed.', 'A quiet new student makes friends by sharing his art. Beginning: He sat alone on the bench at recess. End: A crowd gathered around him asking for one more dragon.', ['My main idea covers the whole story.', 'I gave a detail from the beginning and one from the end.'], 'Compare paragraph 1 and paragraph 5.', 'Strong answers contrast Hiro alone at first with Hiro surrounded by friends at the end.'],
            ],
        },
        {
            title: 'The Broken Trophy',
            parts: [
                `The glass soccer trophy sat on the top shelf of Coach Martin’s office, and everyone on the Hawks knew not to touch it. It was the trophy the team had won last spring, the first championship in the school’s history.`,
                `One afternoon, Nico was sent to the office to get the ball pump. He stood on a chair to reach the shelf, and his elbow bumped the trophy. It wobbled, tipped, and crashed to the floor. A long crack ran right through the golden soccer ball on top.`,
                `Nico’s heart pounded. Nobody had seen him. He could put the trophy back with the crack facing the wall, and maybe no one would ever notice. He picked it up and turned it around. For a moment, it looked fine. Then he imagined Coach Martin finding the crack weeks later and wondering who had done it.`,
                `But all through practice, Nico could not stop thinking about it. He missed easy passes. He forgot which way to run. When his friend Kemi asked what was wrong, he just shrugged. That night, he barely touched his dinner.`,
                `The next morning, Nico knocked on Coach Martin’s door before school. His voice shook as he explained what had happened. He turned the trophy around to show the crack. “I’m really sorry,” he said. “I can use my birthday money to help fix it.”`,
                `Coach Martin was quiet for a long moment. Then he said, “That trophy reminds us we can win. But what you just did takes more courage than scoring a goal.” The coach found a glass shop that could repair the crack. And at the end-of-season party, he gave Nico a new award he had made up himself: the Honesty Cup.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Nico breaks a trophy, struggles with hiding it, and then honestly admits what he did.', ['Nico misses easy passes at practice.', 'Soccer teams win trophies.', 'Coach Martin finds a glass shop.'], 'Which choice covers the problem, Nico’s struggle, and how it ends?', 'The whole story is about Nico’s choice after breaking the trophy. The other choices are a small detail, too broad, or about another character.'],
                ['mc', 'What is paragraph 4 mostly about?', 'how guilt bothered Nico after he hid the crack', ['how Nico’s team practiced passing', 'what Nico ate for dinner', 'Nico’s friendship with Kemi'], 'Why did Nico miss passes and skip dinner?', 'All the details in paragraph 4 show that Nico could not stop thinking about what he had done.'],
                ['mc', 'Which detail best supports the idea that Nico was tempted to hide the accident?', 'He put the trophy back with the crack facing the wall.', ['He was sent to get the ball pump.', 'He stood on a chair.', 'He offered his birthday money.'], 'Look in paragraph 3.', 'Turning the crack toward the wall is a way of hiding it.'],
                ['mc', 'Which detail shows that Nico took responsibility?', 'He offered to use his birthday money to help fix it.', ['He shrugged when Kemi asked what was wrong.', 'His heart pounded.', 'He missed easy passes.'], 'Look at paragraph 5.', 'Offering his own money to fix the trophy shows he took responsibility.'],
                ['mc', 'Which is the best other title for this story?', 'The Courage to Tell the Truth', ['A Long Crack', 'Sports Stories', 'The Ball Pump'], 'Which title fits the whole story?', 'The story builds to Nico’s brave, honest choice. The others are too narrow, too broad, or about a small detail.'],
                ['open', 'Write one sentence that tells what the story is mostly about. Then explain why Coach Martin gave Nico the Honesty Cup.', 'Nico accidentally breaks the team trophy and, after feeling guilty, tells the coach the truth. Coach Martin gave him the Honesty Cup because admitting the mistake took courage.', ['My sentence covers the whole story.', 'I explained the coach’s reason using the text.'], 'Look at what Coach Martin says in the last paragraph.', 'The coach says what Nico did “takes more courage than scoring a goal.”'],
            ],
        },
        {
            title: 'The Tree House Rules',
            parts: [
                `It took Aunt Rosa, Leila, and her cousin Sam three whole weekends to build the tree house in the old maple. It had a rope ladder, a window with a real shutter, and a trapdoor in the floor. The day they finished, Leila and Sam climbed up and sat with their legs dangling out the door, feeling like kings of the backyard.`,
                `The trouble started the next morning. Sam brought up his comic books and stacked them in one corner. Leila brought up her art supplies and spread them across the floor. Sam wanted the window open; Leila wanted it closed because of the wind. By lunchtime, they were arguing about everything.`,
                `“This is MY tree house,” Sam shouted. “I hammered more nails!” Leila shouted back, “I painted the whole thing!” Sam climbed down and stomped off. Leila sat alone, but the tree house did not feel fun anymore. It just felt empty.`,
                `That evening, Aunt Rosa found them on opposite ends of the porch. Instead of taking sides, she handed them a piece of paper and a marker. “Every good club has rules,” she said. “Why don’t you write some together?”`,
                `At first, they just glared at each other. Then Sam wrote, “Rule 1: The tree house belongs to both of us.” Leila added, “Rule 2: Each person gets half the floor.” They took turns. Rule 3 said the window would be open in the morning and closed in the afternoon. Rule 4 said anyone who got angry had to climb down, count to fifty, and come back up.`,
                `They nailed the rules beside the door. For the rest of the summer, they hardly argued at all. And when they did, Rule 4 worked so well that they usually ended up laughing by the time they reached fifty.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Two cousins fight over their new tree house and solve the problem by making rules together.', ['Leila and Sam build a rope ladder.', 'Tree houses are fun to build.', 'Sam stomps off after an argument.'], 'Which choice tells the problem and the solution?', 'The story moves from the arguments to the rules that fix them. The other choices are details or too broad.'],
                ['mc', 'What is paragraph 2 mostly about?', 'the cousins starting to argue about how to use the tree house', ['the comic books Sam likes', 'the weather that morning', 'how they built the window'], 'What do all the details in paragraph 2 have in common?', 'Comics, art supplies and the window are all things they disagree about.'],
                ['mc', 'Which detail supports the idea that the fight made the tree house less fun?', 'Leila sat alone, and the tree house just felt empty.', ['It had a trapdoor in the floor.', 'Aunt Rosa handed them a marker.', 'They took turns writing rules.'], 'Look at paragraph 3.', 'Feeling empty and alone shows the fight took the fun away.'],
                ['mc', 'Which detail does NOT belong with the main idea of paragraph 5?', 'It took three weekends to build the tree house.', ['Sam wrote that the tree house belongs to both of them.', 'Each person gets half the floor.', 'Anyone who gets angry has to count to fifty.'], 'Paragraph 5 is about writing the rules.', 'The building time comes from paragraph 1. The others are rules from paragraph 5.'],
                ['mc', 'Which is the best other title for this story?', 'Sharing the Tree House', ['The Rope Ladder', 'Summer Fun', 'Counting to Fifty'], 'Which title fits the whole story?', '“Sharing the Tree House” covers the fight and the solution. The others are too narrow or too broad.'],
                ['open', 'Write the main idea of the story in one sentence. Then give two details that show the rules worked.', 'Main idea: Leila and Sam stop fighting over their tree house by writing rules together. Details: For the rest of the summer they hardly argued. When they did, Rule 4 made them laugh by the time they counted to fifty.', ['My main idea covers the whole story.', 'My details come from the end of the story.'], 'Look at paragraph 6.', 'The last paragraph shows the rules worked: little arguing, and Rule 4 ended fights with laughter.'],
            ],
        },
        {
            title: 'Lost Dog, Found Friend',
            parts: [
                `On the way home from the bus stop, Zara saw a small white dog shivering under a bench. It had a red collar but no tag. When she knelt down, the dog crept forward and licked her hand. “You must be lost,” she said softly.`,
                `Zara carried the dog home, and her mom gave it a bowl of water and an old towel to lie on. “We can’t keep him,” Mom said gently. “Somebody is probably very worried. Let’s find his family.”`,
                `Zara made a plan. First, she took a clear photo of the dog. Then she made twenty posters that said FOUND DOG in big letters, with the photo and her mom’s phone number. She and her mom taped them to light poles, the grocery store bulletin board, and the library door. Mom also took the dog to a vet, who checked whether he had a microchip. He did not.`,
                `Two days passed with no calls. Zara started calling the dog Biscuit, and she taught him to sit for a treat. Part of her hoped no one would call. But when she saw how Biscuit stared at the door every evening, she knew he was waiting for someone.`,
                `On the third day, the phone rang. An older man named Mr. Abara had seen a poster at the library. When he arrived, Biscuit — whose real name was Pip — leaped into his arms and wiggled so hard he almost fell. Mr. Abara explained that Pip had slipped out of the yard during a thunderstorm.`,
                `Mr. Abara lived only four blocks away. Before he left, he asked Zara if she would like to walk Pip after school sometimes, because his knees were not as strong as they used to be. Zara grinned. She had lost a dog, but she had found a friend.`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Zara finds a lost dog, works hard to find its owner, and makes a new friend.', ['Zara teaches a dog to sit.', 'Dogs make good pets.', 'Pip slips out of the yard during a storm.'], 'Which choice tells the beginning, middle, and end?', 'The story follows Zara from finding the dog, to searching for the owner, to the new friendship. The other choices are single details or too broad.'],
                ['mc', 'What is paragraph 3 mostly about?', 'the steps Zara and her mom took to find the dog’s owner', ['how to take a good photo', 'what a microchip is', 'where the library is'], 'Look at the first sentence: “Zara made a plan.”', 'Paragraph 3 lists the steps of the plan: photo, posters, and a vet check.'],
                ['mc', 'Which detail best supports the idea that Zara was growing attached to the dog?', 'She started calling him Biscuit and taught him to sit.', ['She made twenty posters.', 'The vet checked for a microchip.', 'Mr. Abara lived four blocks away.'], 'Look in paragraph 4.', 'Giving the dog a name and teaching him a trick show she was starting to love him.'],
                ['mc', 'Which detail shows that Zara put the dog’s needs first?', 'She noticed he stared at the door every evening and knew he was waiting for someone.', ['Part of her hoped no one would call.', 'She found him under a bench.', 'She grinned at the end.'], 'What did Zara realize in paragraph 4?', 'Seeing Pip wait at the door helped her care about getting him home, even though she wanted to keep him.'],
                ['mc', 'Which is the best other title for this story?', 'Bringing Pip Home', ['Twenty Posters', 'All About Dogs', 'The Thunderstorm'], 'Which title fits the whole story?', 'The whole story is about getting the lost dog back to his home. The others are too narrow or too broad.'],
                ['open', 'The last sentence says, “She had lost a dog, but she had found a friend.” Explain what this means, using details from the story.', 'Zara had to give Pip back, so she “lost” the dog she had been caring for. But Mr. Abara asked her to walk Pip after school, so she gained a new friend in Mr. Abara (and could still see Pip).', ['I explained the “lost” part.', 'I explained the “found a friend” part with a detail.'], 'Look at what Mr. Abara asks in paragraph 6.', 'She gave Pip back but became friends with Mr. Abara, who invited her to walk Pip.'],
            ],
        },
        {
            title: 'The Chess Tournament',
            parts: [
                `Ji-woo had been playing chess with her grandfather since she was six. Every Sunday afternoon they sat at the kitchen table with the old wooden board between them, and every Sunday Grandpa won. But Ji-woo kept playing, and slowly her games got longer. After every win, Grandpa asked the same question: “Good game. What did you learn?”`,
                `When the library announced a chess tournament for kids, Grandpa said she should enter. Ji-woo was not sure. “What if I lose every game?” she asked. Grandpa smiled. “Then you will learn from every game,” he said.`,
                `To get ready, Ji-woo practiced every day. She solved chess puzzles in a book from the library. She studied the first moves that strong players use. And every evening, she played Grandpa, writing down each move so they could look at her mistakes afterward.`,
                `The tournament was harder than she expected. In her first game, she rushed and lost her queen in only ten moves. She wanted to go home. Instead, she remembered Grandpa’s words. She thought about what had gone wrong: she had moved too fast without checking what her opponent could do.`,
                `In her next games, Ji-woo slowed down. Before every move she asked herself, “What is my opponent planning?” She won her second game, then her third. In the final round, she played a boy who had won all his games. The match lasted almost an hour, and it ended in a draw.`,
                `Ji-woo finished in second place and carried home a small silver medal. That Sunday, she set up the old wooden board. After a long, careful game, she quietly said, “Checkmate.” Grandpa stared at the board, then laughed and shook her hand. “I told you,” he said. “You learn from every game.”`,
            ],
            qs: [
                ['mc', 'What is the story mostly about?', 'Ji-woo practices hard, learns from her mistakes at a tournament, and finally beats her grandfather.', ['Ji-woo loses her queen in ten moves.', 'Chess is a game for two players.', 'Grandpa plays chess every Sunday.'], 'Which choice covers the beginning, the tournament, and the ending?', 'The story follows Ji-woo’s practice, her lesson at the tournament, and her win against Grandpa. The other choices are a detail, too broad, or about Grandpa.'],
                ['mc', 'What is paragraph 3 mostly about?', 'the ways Ji-woo practiced for the tournament', ['the library’s chess books', 'Grandpa’s favorite moves', 'how the tournament was scored'], 'Read the first sentence of paragraph 3.', 'Puzzles, studying opening moves, and evening games are all ways she practiced.'],
                ['mc', 'Which detail best supports the idea that Ji-woo learned from her mistake?', 'Before every move she asked, “What is my opponent planning?”', ['She wanted to go home.', 'She played a boy who had won all his games.', 'She carried home a silver medal.'], 'Look at what she did differently in paragraph 5.', 'She lost by rushing, so she started checking her opponent’s plans before moving — she learned from the mistake.'],
                ['mc', 'Which sentence best states the main idea of paragraph 4?', 'Ji-woo lost her first game but figured out what went wrong instead of giving up.', ['Ji-woo lost her queen in ten moves.', 'The tournament was hard.', 'Ji-woo wanted to go home.'], 'Which choice covers the whole paragraph, not one part?', 'This choice includes the loss AND how she thought it through. The others are single details.'],
                ['mc', 'Which detail does NOT support the main idea of paragraph 5?', 'Every Sunday Grandpa won.', ['Ji-woo slowed down.', 'She won her second game, then her third.', 'The final match ended in a draw.'], 'Paragraph 5 is about how Ji-woo did better in her next games.', 'Grandpa winning every Sunday comes from paragraph 1, not paragraph 5.'],
                ['open', 'Grandpa says, “You learn from every game.” Write one sentence telling how this idea connects to the whole story, and give two details.', 'Ji-woo got better by learning from her losses. She wrote down her moves to study her mistakes with Grandpa, and after losing her first tournament game by rushing, she slowed down and won her next games.', ['My sentence connects Grandpa’s words to the whole story.', 'I gave two details.'], 'Look at paragraphs 3, 4 and 5.', 'Strong answers show how Ji-woo used her mistakes to improve.'],
            ],
        },
    ];

    LA.register({
        course: 'reading',
        id: 2,
        goals: [
            'Tell the difference between a <b>topic</b> (one or two words) and a <b>main idea</b> (a full sentence about the topic).',
            'Find the <b>main idea</b> of a paragraph or passage — not too narrow, not too broad.',
            'Find the <b>topic sentence</b>, and figure out the main idea when it is <b>not stated</b>.',
            'Pick the <b>supporting details</b> that prove the main idea, and spot a sentence that does not belong.',
        ],
        reminder: 'Topic = who or what (a word or two). Main idea = what the text says about the topic (a full sentence). The main idea is big enough to cover every detail — not too narrow (one detail), not too broad (a whole new topic).',
        tutorial: [
            {
                h: 'What is the main idea?',
                html: `<p>The <b>main idea</b> is the most important point of a paragraph or passage — what it is <i>mostly about</i>.
                    The <b>supporting details</b> are the facts, examples and reasons that tell more about it and prove it.</p>
                    <div class="la-key">Think of a table. The <b>tabletop</b> is the main idea. The <b>legs</b> are the details that hold it
                    up. Take away the legs and the table falls; take away the top and you just have sticks!</div>
                    <table class="la-organizer" style="max-width:520px"><tr><th colspan="3" style="text-align:center">Main idea: Octopuses have many ways to stay safe.</th></tr>
                    <tr><td>Detail: change color</td><td>Detail: squirt ink</td><td>Detail: squeeze into cracks</td></tr></table>
                    <div class="la-tip">It works like math: <b>detail + detail + detail = main idea</b>. Ask: “What do all these details have in common?”</div>`,
            },
            {
                h: 'Topic or main idea?',
                html: `<p>The <b>topic</b> is <i>who or what</i> the text is about. It is usually just a word or two. The <b>main idea</b> tells
                    <i>what the author says about</i> the topic. It is a complete sentence.</p>
                    <table><tr><th>Topic (a word or two)</th><th>Main idea (a full sentence)</th></tr>
                    <tr><td>elephants</td><td>Elephants use their trunks in many different ways.</td></tr>
                    <tr><td>recycling</td><td>Recycling saves energy and keeps trash out of landfills.</td></tr>
                    <tr><td>Benjamin Franklin</td><td>Benjamin Franklin invented many useful things.</td></tr></table>
                    <div class="la-rule">Find the topic (Who or what?) → then ask: What is the author saying about it?</div>
                    <div class="la-warn"><b>Common mistake:</b> answering “What is the main idea?” with just the topic (“elephants”). That is
                    only half the answer. Say <i>what about</i> elephants.</div>`,
            },
            {
                h: 'Not too narrow, not too broad',
                html: `<p>On a test, the wrong answers are usually wrong in the same few ways. Learn them and you can cross them out.</p>
                    <table><tr><th>Choice</th><th>Example (paragraph about how octopuses stay safe)</th><th>Why</th></tr>
                    <tr><td><span class="hl1">Just right ✔</span></td><td>Octopuses have several ways to protect themselves.</td><td>Covers <b>every</b> detail.</td></tr>
                    <tr><td><span class="hl2">Too narrow</span></td><td>Octopuses can squirt ink.</td><td>True, but only <b>one</b> detail.</td></tr>
                    <tr><td><span class="hl3">Too broad</span></td><td>Many animals live in the ocean.</td><td>Too big — it could be the main idea of a whole book.</td></tr>
                    <tr><td><span class="hl4">Not in the text</span></td><td>Octopuses are the smartest animals on Earth.</td><td>Might sound good, but the paragraph never says it.</td></tr></table>
                    <div class="la-key">The main idea is like a <b>net</b>: big enough to catch every detail, but not so big that it catches the
                    whole ocean.</div>
                    <div class="la-warn"><b>Watch out</b> for a choice that is an interesting detail from the <i>end</i> of the passage. It is
                    tempting because you just read it — but is it what the <i>whole</i> passage is about?</div>`,
            },
            {
                h: 'Finding the topic sentence',
                html: `<p>Many paragraphs state the main idea in one sentence called the <b>topic sentence</b>.</p>
                    <ul><li>It is most often the <b>first</b> sentence.</li>
                    <li>Sometimes it is the <b>last</b> sentence, summing everything up.</li>
                    <li>Once in a while it is in the middle.</li></ul>
                    <div class="la-model"><span class="hl3">Camels can walk for days across hot sand without drinking. Their wide, flat feet
                    keep them from sinking. Long eyelashes protect their eyes from blowing dust.</span> <span class="hl1">Camels are built for
                    life in the desert.</span></div>
                    <p>Here the details come first (blue), and the topic sentence comes last (green).</p>
                    <div class="la-tip"><b>Test it:</b> a topic sentence is the one the other sentences <i>explain</i>. Ask of each
                    sentence, “Does this tell more about that one?” If they all tell more about one sentence, it is the topic sentence.</div>`,
            },
            {
                h: 'When the main idea is not stated',
                html: `<p>Sometimes no sentence states the main idea. Then it is <b>implied</b>, and you put it into words yourself.</p>
                    <ol><li>Find the topic: who or what are all the sentences about?</li>
                    <li>List the details.</li>
                    <li>Ask: what do all the details have in common?</li>
                    <li>Write one sentence that covers them all.</li></ol>
                    <div class="la-model">Leo fills the puppy’s water bowl every morning. His sister takes the puppy for walks after
                    school. Their dad is teaching the puppy to sit and stay. Even little Ruby brushes the puppy’s fur on Saturdays.</div>
                    <p>Topic: the puppy’s care. What the details share: every family member does a job.
                    Main idea: <b>Everyone in Leo’s family helps take care of the puppy.</b></p>`,
            },
            {
                h: 'Supporting details and sentences that don’t belong',
                html: `<p>A <b>supporting detail</b> proves or explains the main idea. A sentence that is about something else —
                    even something interesting — does <b>not</b> belong.</p>
                    <div class="la-model">Riding a bike is great exercise. Pedaling makes your leg muscles stronger.
                    <span class="hl2">My cousin’s new bike is bright red.</span> A long ride makes your heart and lungs work hard.</div>
                    <p>The red bike is about bikes, but it does not show that biking is <i>exercise</i>, so it does not belong.</p>
                    <div class="la-warn"><b>Common mistake:</b> keeping a sentence just because it uses the same word (bike). Check it against
                    the <b>main idea</b>, not just the topic.</div>
                    <p><b>Best title:</b> a good title is like a short main idea. It should fit the whole text — not just one detail, and
                    not something much bigger.</p>`,
            },
            {
                h: 'Main idea of a longer passage',
                html: `<p>In a passage with several paragraphs, each paragraph has its own main idea, and the whole passage has one big main
                    idea that they all support.</p>
                    <ol><li>Read the <b>title</b> and the <b>first and last paragraphs</b> — the big idea is often there.</li>
                    <li>Jot the main idea of each paragraph in a few words in the margin.</li>
                    <li>Ask: what idea do all my margin notes support? That is the main idea of the passage.</li></ol>
                    <p>For a <b>story</b>, ask: <i>Who is it about, what problem do they have, and how does it turn out?</i> The answer is
                    what the story is mostly about.</p>
                    <div class="la-key"><b>Checklist for any main-idea answer:</b> Is it a full sentence? Does it cover <b>all</b> the
                    details? Is it about <b>this</b> text only? Can I point to details that prove it?</div>`,
            },
        ],
        summary: [
            { topic: 'Topic vs. main idea', points: ['Topic = who or what (a word or two)', 'Main idea = what the text says about the topic (a sentence)'] },
            { topic: 'Choosing the main idea', points: ['Covers every detail', 'Not too narrow (one detail), not too broad, not something the text never says'] },
            { topic: 'Topic sentence', points: ['Usually first, sometimes last', 'If no sentence states it, put the details together yourself (implied)'] },
            { topic: 'Supporting details', points: ['Prove or explain the main idea', 'A sentence about something else does not belong', 'The best title fits the whole text'] },
        ],
        examples: [
            {
                title: 'Name the group', q: 'What is the best topic for this list: <i>robin, eagle, parrot, penguin</i>?',
                steps: ['Ask what all four have in common: they all have feathers, wings and beaks.', '“Birds that fly south” is too narrow — penguins and parrots do not.', '“Living things” is too broad — it includes trees and people.', 'The best name covers all four and nothing extra: birds.'],
                answer: '<b>birds</b>',
            },
            {
                title: 'Topic or main idea?', q: 'Which is the topic and which is the main idea? <i>(a) penguins (b) Penguins are built for life in the water.</i>',
                steps: ['(a) is one word that tells <i>what</i> the text is about → topic.', '(b) is a full sentence that tells <i>something about</i> penguins → main idea.'],
                answer: '(a) topic, (b) main idea',
            },
            {
                title: 'Pick the main idea', passage: '<p>Octopuses have many clever ways to stay safe. They can change the color of their skin to match rocks and sand. When an enemy gets close, an octopus can squirt a cloud of dark ink and jet away. Because it has no bones, it can squeeze into cracks smaller than a coin.</p>',
                q: 'What is the main idea? (A) Octopuses can squirt ink. (B) Many animals live in the ocean. (C) Octopuses have several ways to protect themselves. (D) Octopuses are the smartest animals.',
                steps: ['List the details: change color, squirt ink, squeeze into cracks.', 'What do they share? They are all ways to stay safe.', '(A) is only one detail — too narrow. (B) is about all ocean animals — too broad. (D) is never said.', '(C) covers every detail.'],
                answer: '<b>(C)</b> Octopuses have several ways to protect themselves.',
            },
            {
                title: 'Topic sentence at the end', passage: '<p>Bats eat huge numbers of insects, including mosquitoes. Some bats carry pollen from flower to flower. Fruit bats spread seeds that grow into new trees. Bats are important helpers in nature.</p>',
                q: 'Which sentence is the topic sentence?',
                steps: ['Test each sentence: do the others tell more about it?', 'Eating insects, carrying pollen and spreading seeds are all ways bats <i>help</i>.', 'So they all explain the last sentence.'],
                answer: '“Bats are important helpers in nature.” (the last sentence)',
            },
            {
                title: 'Implied main idea', passage: '<p>Workers at the bakery arrive at 3:00 a.m. They mix dough, shape loaves, and fill the ovens. By 6:00 a.m., the shelves are full of warm bread. When the doors open at 7:00, a line of customers is already waiting.</p>',
                q: 'No sentence states the main idea. Write it.',
                steps: ['Topic: the bakery workers.', 'Details: they arrive at 3:00, bake, and have bread ready by 6:00 for customers at 7:00.', 'Common thread: they start very early so the bread is ready in the morning.'],
                answer: 'Bakery workers start very early so fresh bread is ready in the morning.',
            },
            {
                title: 'Which sentence does not belong?', q: '“Trees give us much more than shade. Their roots hold soil in place. <i>Cactus plants store water in their stems.</i> Birds and squirrels make homes in tree branches.” Which sentence does not belong?',
                steps: ['Main idea: trees help us in many ways.', 'Roots holding soil — a way trees help. ✔ Homes for animals — a way trees help. ✔', 'Cactus plants storing water — not about trees helping us. ✘'],
                answer: '“Cactus plants store water in their stems.”',
            },
        ],
        practice: [
            {
                id: 'name-group', name: 'Name the group', level: 1,
                directions: 'What is the best name for each group — not too narrow, not too broad? Circle the letter.',
                gen(rng) {
                    const [items, best, narrow, broad, wrong] = rng.pick(GROUPS);
                    return {
                        q: `<i>${items.join(', ')}</i>`,
                        ans: LA.mc(rng, best, [narrow, broad, wrong], { inline: true }),
                        hint: 'What do ALL the words have in common? Check that your choice fits every word, and nothing much bigger.',
                        sol: `All four are ${best}. “${narrow}” does not fit every word (too narrow), and “${broad}” is much bigger than this list (too broad).`,
                    };
                },
            },
            {
                id: 'topic-or-main', name: 'Topic or main idea?', level: 1,
                directions: 'Is it a topic (who or what) or a main idea (a full sentence about the topic)? Circle the letter.',
                gen(rng) {
                    const [text, kind, other] = rng.pick(TM_ITEMS);
                    return {
                        q: `<i>${text}</i>`,
                        ans: LA.mc(null, kind, ['Topic', 'Main idea'], { keepOrder: true, inline: true }),
                        hint: 'Is it just a word or two that names a subject, or a complete sentence that says something about it?',
                        sol: kind === 'Topic' ? `“${text}” only names <i>what</i> the text is about, so it is a topic. A main idea would be a sentence like: <i>${other}</i>` : `It is a complete sentence that says something about the topic (<i>${other}</i>), so it is a main idea.`,
                    };
                },
            },
            {
                id: 'topic-sentence', name: 'Find the topic sentence', level: 1,
                directions: 'Read the paragraph. Which sentence is the topic sentence? Circle the letter.',
                gen(rng) {
                    const p = rng.pick(STATED);
                    const others = p.s.filter((_, i) => i !== p.ti);
                    return {
                        q: showPara(p.s) + 'Which sentence is the topic sentence?',
                        ans: LA.mc(rng, q(p.s[p.ti]), others.map(q)),
                        hint: 'Which sentence do all the other sentences tell more about? Check the first and the last sentence.',
                        sol: `${q(p.s[p.ti])} states the main idea, and the other sentences give details about it. It is the ${p.ti === 0 ? 'first' : 'last'} sentence of the paragraph.`,
                        topic: p.topic,
                    };
                },
            },
            {
                id: 'mostly-about', name: 'What is it mostly about?', level: 2,
                directions: 'Read the paragraph. Choose the main idea. Watch out for choices that are too narrow, too broad, or not in the text.',
                gen(rng) {
                    const p = rng.pick(STATED);
                    return { q: showPara(p.s) + 'What is the main idea of this paragraph?', ans: mainChoices(rng, p), hint: 'Which choice covers EVERY detail? Cross out one-detail choices and choices that are much too big.', sol: mainSol(p), topic: p.topic };
                },
            },
            {
                id: 'not-belong', name: 'Which sentence doesn’t belong?', level: 2,
                directions: 'One sentence in each paragraph does not support the main idea. Circle the letter of that sentence.',
                gen(rng) {
                    const p = rng.pick(PARAS);
                    const s = p.s.slice();
                    // a fixed spot per paragraph (never the topic sentence's place), so a repeat is caught as a repeat
                    const at = p.ti === s.length - 1 ? 1 + (p.s[0].length % 2) : 2 + (p.s[0].length % 2);
                    s.splice(at, 0, p.odd);
                    const wrong = rng.sample(p.s.filter((_, i) => i !== p.ti), 3).map(q);
                    return {
                        q: showPara(s) + 'Which sentence does NOT belong?',
                        ans: LA.mc(rng, q(p.odd), wrong),
                        hint: 'First decide what the paragraph is mostly about. Then check each sentence: does it tell more about THAT?',
                        sol: `The paragraph is about this idea: <i>${p.main}</i> ${q(p.odd)} is about something else, so it does not belong.`,
                        topic: p.topic,
                    };
                },
            },
            {
                id: 'best-title', name: 'Choose the best title', level: 2,
                directions: 'Read the paragraph. Choose the best title — one that fits the whole paragraph. Circle the letter.',
                gen(rng) {
                    const p = rng.pick(PARAS);
                    return {
                        q: showPara(p.s) + 'Which is the best title?',
                        ans: LA.mc(rng, p.title, p.bad, { inline: true }),
                        hint: 'A good title is like a short main idea. Does it fit every sentence, or only one?',
                        sol: `“${p.title}” fits the whole paragraph. “${p.bad[0]}” fits only one detail (too narrow), and “${p.bad[1]}” is much bigger than this paragraph (too broad).`,
                        topic: p.topic,
                    };
                },
            },
            {
                id: 'pick-detail', name: 'Which detail supports it?', level: 2,
                directions: 'Read the main idea. Which detail supports it best? Circle the letter.',
                gen(rng) {
                    const [main, good, bad] = rng.pick(SUPPORT);
                    return {
                        q: `Main idea: <b>${main}</b><br>Which detail supports this main idea?`,
                        ans: LA.mc(rng, good, rng.sample(bad, 3)),
                        hint: 'A detail might be about the same topic and still not PROVE the main idea. Which one gives a reason or example for it?',
                        sol: `This detail is a reason or example that proves the main idea. The other choices may be about the same topic, but they do not give a reason or example for <i>this</i> idea.`,
                    };
                },
            },
            {
                id: 'article', name: 'Read an article', level: 2, passage: true,
                directions: 'Read the article. For each paragraph, think: what is it mostly about? Then answer the questions.',
                gen: passageGen(ARTICLES),
            },
            {
                id: 'implied', name: 'Unstated main idea', level: 3,
                directions: 'No sentence in these paragraphs states the main idea. Put the details together and choose the main idea.',
                gen(rng) {
                    const p = rng.pick(IMPLIED);
                    return { q: showPara(p.s) + 'What is the main idea of this paragraph?', ans: mainChoices(rng, p), hint: 'Ask: who or what is every sentence about, and what do all the details have in common?', sol: mainSol(p), topic: p.topic };
                },
            },
            {
                id: 'write-main', name: 'Write the main idea', level: 3,
                directions: 'Read the paragraph. Write its main idea as one complete sentence in your own words.',
                gen(rng) {
                    const p = rng.pick(PARAS);
                    return {
                        q: showPara(p.s) + 'Write the main idea in one sentence.',
                        ans: LA.open(p.main, MAIN_CHECK, { lines: 2 }),
                        hint: p.ti >= 0 ? 'One sentence states it — say it in your own words.' : 'No sentence states it. What do all the details have in common?',
                        sol: `Your sentence should cover every detail. An answer like “${p.narrow}” would be too narrow — it is only one detail — and a topic alone (a word or two) is not a main idea.`,
                        topic: p.topic,
                    };
                },
            },
            {
                id: 'story', name: 'Read a story', level: 3, passage: true,
                directions: 'Read the story. Think: who is it about, what is the problem, and how does it turn out? Then answer the questions.',
                gen: passageGen(STORIES),
            },
        ],
        assignment: [['name-group', 5], ['topic-or-main', 5], ['topic-sentence', 3], ['mostly-about', 3], ['not-belong', 4], ['best-title', 3], ['pick-detail', 4], ['article', 1], ['implied', 2], ['write-main', 2], ['story', 1]],
    });
})();
